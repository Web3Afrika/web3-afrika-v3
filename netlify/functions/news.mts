// Aggregates open Blockchain, AI, and Tech RSS/Atom feeds into a single
// CDN-cached JSON endpoint for /news and the homepage News Pulse teaser.

interface FeedConfig {
	source: string;
	category: "Blockchain" | "AI" | "Tech";
	url: string;
	limit: number;
}

export interface NewsArticle {
	id: string;
	title: string;
	link: string;
	source: string;
	category: "Blockchain" | "AI" | "Tech";
	pubDate: string;
	summary: string;
	image: string;
}

const FEEDS: FeedConfig[] = [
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

function decode(value = ""): string {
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

function tag(block: string, name: string): string {
	const match = block.match(
		new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`, "i"),
	);
	return match ? decode(match[1]) : "";
}

function stripHtml(value = ""): string {
	return decode(value)
		.replace(/<[^>]+>/g, " ")
		.replace(/\s+/g, " ")
		.trim();
}

function extractImage(block: string, rawHtml = ""): string {
	const direct =
		block.match(/<media:(?:content|thumbnail)[^>]*url=["']([^"']+)["']/i) ||
		block.match(/<enclosure[^>]*url=["']([^"']+)["']/i);
	if (direct?.[1] && /^https?:\/\//i.test(direct[1])) return direct[1];

	const img = rawHtml.match(/<img[^>]*src=["']([^"']+)["']/i);
	if (img?.[1] && /^https?:\/\//i.test(img[1])) return img[1];
	return "";
}

function parseXmlFeed(xml: string, feedMeta: FeedConfig): NewsArticle[] {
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

export default async () => {
	const results = await Promise.allSettled(
		FEEDS.map(async feed => {
			const res = await fetch(feed.url, {
				headers: {
					Accept:
						"application/rss+xml, application/atom+xml, application/xml, text/xml",
					"User-Agent": "Web3Afrika-News-Aggregator/1.0",
				},
				signal: AbortSignal.timeout(7000),
			});
			if (!res.ok) throw new Error(`${feed.source} HTTP ${res.status}`);
			return parseXmlFeed(await res.text(), feed);
		}),
	);

	const seen = new Set<string>();
	const items: NewsArticle[] = [];
	for (const r of results) {
		if (r.status === "fulfilled") {
			for (const item of r.value) {
				const key = item.link.replace(/\/+$/, "").toLowerCase();
				if (!seen.has(key)) {
					seen.add(key);
					items.push(item);
				}
			}
		}
	}

	items.sort((a, b) => Date.parse(b.pubDate) - Date.parse(a.pubDate));
	const trimmed = items.slice(0, 36);

	if (trimmed.length === 0) {
		return Response.json(
			{ message: "Unable to load live news feeds" },
			{ status: 502 },
		);
	}

	return Response.json(trimmed, {
		headers: {
			"Cache-Control": "public, max-age=0, must-revalidate",
			"Netlify-CDN-Cache-Control":
				"public, durable, s-maxage=900, stale-while-revalidate=1800",
		},
	});
};

export const config = { path: "/api/news" };
