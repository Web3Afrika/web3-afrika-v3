// Build-time YouTube channel RSS snapshot for Web3 Afrika (@web3afrika).
// Uses YouTube's official free Atom feed (zero API key) so /videos and the
// homepage Video Showcase prerender real videos for SEO/AEO.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const CHANNEL_ID = "UCr5IiYZ4zUD3k9Cq80TBMkg";
const FEED_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`;
const OUT = join(
	dirname(fileURLToPath(import.meta.url)),
	"..",
	"src",
	"data",
	"youtube-feed.json",
);

function decode(value = "") {
	return value
		.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
		.replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
		.replace(/&lt;/g, "<")
		.replace(/&gt;/g, ">")
		.replace(/&quot;/g, '"')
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

function parse(xml) {
	const entries = xml.match(/<entry\b[\s\S]*?<\/entry>/gi) || [];
	return entries
		.map(entry => {
			const videoId = tag(entry, "yt:videoId");
			const title = tag(entry, "title");
			const published = tag(entry, "published");
			const description = tag(entry, "media:description")
				.replace(/\s+/g, " ")
				.slice(0, 200);
			const viewsMatch = entry.match(
				/<media:statistics[^>]*views=["'](\d+)["']/i,
			);
			const views = viewsMatch ? Number(viewsMatch[1]) : undefined;
			return {
				id: videoId,
				title,
				link: `https://www.youtube.com/watch?v=${videoId}`,
				published,
				thumbnail: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
				description,
				...(views !== undefined ? { views } : {}),
			};
		})
		.filter(v => v.id && v.title);
}

async function main() {
	let items = [];
	try {
		const res = await fetch(FEED_URL, {
			headers: {
				Accept: "application/atom+xml, application/xml, text/xml",
				"User-Agent": "Web3Afrika-YouTube-Fetcher/1.0",
			},
			signal: AbortSignal.timeout(15000),
		});
		if (!res.ok) throw new Error(`HTTP ${res.status}`);
		items = parse(await res.text());
	} catch (err) {
		console.warn(`[fetch-youtube-feed] fetch failed: ${err.message}`);
	}

	if (items.length === 0) {
		try {
			const existing = JSON.parse(await readFile(OUT, "utf8"));
			if (existing.items?.length) {
				console.log(
					`[fetch-youtube-feed] keeping existing snapshot (${existing.items.length} videos)`,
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
		`${JSON.stringify({ fetchedAt: new Date().toISOString(), channelId: CHANNEL_ID, items }, null, 2)}\n`,
	);
	console.log(`[fetch-youtube-feed] wrote ${items.length} videos to ${OUT}`);
}

main();
