// Build-time Substack newsletter snapshot.
// Fetches the Web3 Afrika Substack RSS feed and writes a static JSON file so
// /blog renders recent newsletter issues in prerendered HTML.
//
// Safe by design: on any fetch/parse failure it keeps the existing snapshot.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const FEED_URL = "https://web3afrika.substack.com/feed";
const LIMIT = 6;
const OUT = join(
	dirname(fileURLToPath(import.meta.url)),
	"..",
	"src",
	"data",
	"newsletter-feed.json",
);

function decode(value = "") {
	return value
		.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
		.replace(/&lt;/g, "<")
		.replace(/&gt;/g, ">")
		.replace(/&quot;/g, '"')
		.replace(/&#0?39;/g, "'")
		.replace(/&apos;/g, "'")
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
	return value
		.replace(/<[^>]+>/g, "")
		.replace(/\s+/g, " ")
		.trim();
}

function parse(xml) {
	const blocks = xml.match(/<item[\s\S]*?<\/item>/gi) || [];
	return blocks
		.slice(0, LIMIT)
		.map(block => {
			const rawDescription = tag(block, "description");
			const media =
				block.match(/<enclosure[^>]*url="([^"]+)"/i) ||
				block.match(/<media:(?:content|thumbnail)[^>]*url="([^"]+)"/i);
			return {
				title: tag(block, "title"),
				link: tag(block, "link"),
				pubDate: tag(block, "pubDate"),
				description: stripHtml(rawDescription).slice(0, 180),
				image: media ? media[1] : "",
			};
		})
		.filter(item => item.title && item.link);
}

async function main() {
	let items = [];
	try {
		const res = await fetch(FEED_URL, {
			headers: {
				Accept: "application/rss+xml, application/xml, text/xml",
				"User-Agent": "Web3Afrika-Build-Newsletter/1.0",
			},
			signal: AbortSignal.timeout(15000),
		});
		if (!res.ok) throw new Error(`HTTP ${res.status}`);
		items = parse(await res.text());
	} catch (err) {
		console.warn(`[fetch-newsletter-feed] fetch failed: ${err.message}`);
	}

	if (items.length === 0) {
		try {
			const existing = JSON.parse(await readFile(OUT, "utf8"));
			if (existing.items?.length) {
				console.log(
					`[fetch-newsletter-feed] keeping existing snapshot (${existing.items.length} issues)`,
				);
				return;
			}
		} catch {
			// no existing snapshot; write empty fallback so build does not break
		}
		await mkdir(dirname(OUT), { recursive: true });
		await writeFile(
			OUT,
			`${JSON.stringify({ fetchedAt: new Date().toISOString(), items: [] }, null, 2)}\n`,
		);
		console.warn("[fetch-newsletter-feed] wrote empty fallback snapshot");
		return;
	}

	await mkdir(dirname(OUT), { recursive: true });
	await writeFile(
		OUT,
		`${JSON.stringify({ fetchedAt: new Date().toISOString(), items }, null, 2)}\n`,
	);
	console.log(`[fetch-newsletter-feed] wrote ${items.length} issues to ${OUT}`);
}

main();
