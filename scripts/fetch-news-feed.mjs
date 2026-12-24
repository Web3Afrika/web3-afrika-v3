// Build-time Blockchain, AI & Tech News RSS snapshot.
// Fetches open RSS/Atom feeds in parallel and writes src/data/news-feed.json
// so /news and the homepage News Pulse prerender real headlines for SEO/AEO.
// Safe by design: falls back to the existing snapshot if all feeds fail.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = join(
	dirname(fileURLToPath(import.meta.url)),
	"..",
	"src",
	"data",
	"news-feed.json",
);

const FEEDS = [
	{
		source: "CoinDesk",
		category: "Blockchain",
		url: "https://www.coindesk.com/arc/outboundfeeds/rss/",
		limit: 8,
	},
	{
		source: "Decrypt",
		category: "Blockchain",
		url: "https://decrypt.co/feed",
		limit: 8,
	},
	{
		source: "Cointelegraph",
		category: "Blockchain",
		url: "https://cointelegraph.com/rss",
		limit: 6,
	},
	{
		source: "TechCrunch AI",
		category: "AI",
		url: "https://techcrunch.com/category/artificial-intelligence/feed/",
		limit: 8,
	},
	{
		source: "The Verge AI",
		category: "AI",
		url: "https://www.theverge.com/rss/ai-artificial-intelligence/index.xml",
		limit: 6,
	},
	{
		source: "TechCabal",
		category: "Tech",
		url: "https://techcabal.com/feed/",
		limit: 8,
	},
	{
		source: "MIT Tech Review",
		category: "Tech",
		url: "https://www.technologyreview.com/feed/",
		limit: 6,
	},
];

function decode(value = "") {
	return value
		.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
		.replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
		.replace(/&#x([0-9a-f]+);/gi, (_, hex) =>
			String.fromCharCode(parseInt(hex, 16)),
		)
		.replace(/&lt;/g, "<")
		.replace(/&gt;/g, ">")
		.replace(/&quot;/g, '"')
		.replace(/&apos;/g, "'")
		.replace(/&nbsp;/g, " ")
		.replace(/&amp;/g, "&")
		.trim();
}

function tag(block, name) {
	const match = block.match(
		new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`, "i"),
	);
	return match ? decode(match[1]) : "";
}

function stripHtml(value = "") {
	return decode(value)
		.replace(/<[^>]+>/g, " ")
		.replace(/\s+/g, " ")
		.trim();
}

function extractImage(block, rawHtml = "") {
	const direct =
		block.match(/<media:(?:content|thumbnail)[^>]*url=["']([^"']+)["']/i) ||
		block.match(/<enclosure[^>]*url=["']([^"']+)["']/i);
	if (direct?.[1] && /^https?:\/\//i.test(direct[1])) return direct[1];

	const img = rawHtml.match(/<img[^>]*src=["']([^"']+)["']/i);
	if (img?.[1] && /^https?:\/\//i.test(img[1])) return img[1];
	return "";
}

function parseXmlFeed(xml, feedMeta) {
	const isAtom = /<entry\b/i.test(xml) && !/<item\b/i.test(xml);
	const blocks = isAtom
		? xml.match(/<entry\b[\s\S]*?<\/entry>/gi) || []
		: xml.match(/<item\b[\s\S]*?<\/item>/gi) || [];

	return blocks
		.slice(0, feedMeta.limit)
		.map(block => {
			const title = stripHtml(tag(block, "title"));
			let link = "";
			if (isAtom) {
				link =
					block.match(
						/<link[^>]*rel=["']alternate["'][^>]*href=["']([^"']+)["']/i,
					)?.[1] ||
					block.match(/<link[^>]*href=["']([^"']+)["']/i)?.[1] ||
					"";
			} else {
				link = tag(block, "link");
			}
			const pubDate =
				tag(block, "pubDate") ||
				tag(block, "published") ||
				tag(block, "updated");
			const rawSummary =
				tag(block, "description") ||
				tag(block, "summary") ||
				tag(block, "content");
			const summary = stripHtml(rawSummary).slice(0, 200);
			const image = extractImage(block, rawSummary);
			const ts = Date.parse(pubDate);

			return {
				id: link || `${feedMeta.source}-${title}`,
				title,
				link: decode(link),
				source: feedMeta.source,
				category: feedMeta.category,
				pubDate: Number.isNaN(ts)
					? new Date().toISOString()
					: new Date(ts).toISOString(),
				summary,
				image,
			};
		})
		.filter(item => item.title && /^https?:\/\//i.test(item.link));
}

async function main() {
	const results = await Promise.allSettled(
		FEEDS.map(async feed => {
			const res = await fetch(feed.url, {
				headers: {
					Accept:
						"application/rss+xml, application/atom+xml, application/xml, text/xml",
					"User-Agent": "Web3Afrika-News-Aggregator/1.0",
				},
				signal: AbortSignal.timeout(10000),
			});
			if (!res.ok) throw new Error(`${feed.source} HTTP ${res.status}`);
			return parseXmlFeed(await res.text(), feed);
		}),
	);

	const seen = new Set();
	const items = [];
	for (const r of results) {
		if (r.status === "fulfilled") {
			for (const item of r.value) {
				const key = item.link.replace(/\/+$/, "").toLowerCase();
				if (!seen.has(key)) {
					seen.add(key);
					items.push(item);
				}
			}
		} else {
			console.warn(`[fetch-news-feed] ${r.reason?.message || r.reason}`);
		}
	}

	items.sort((a, b) => Date.parse(b.pubDate) - Date.parse(a.pubDate));
	const trimmed = items.slice(0, 36);

	if (trimmed.length === 0) {
		try {
			const existing = JSON.parse(await readFile(OUT, "utf8"));
			if (existing.items?.length) {
				console.log(
					`[fetch-news-feed] keeping existing snapshot (${existing.items.length} stories)`,
				);
				return;
			}
		} catch {
			// fall through
		}
	}

	await mkdir(dirname(OUT), { recursive: true });
	await writeFile(
		OUT,
		`${JSON.stringify({ fetchedAt: new Date().toISOString(), items: trimmed }, null, 2)}\n`,
	);
	console.log(`[fetch-news-feed] wrote ${trimmed.length} stories to ${OUT}`);
}

main();
