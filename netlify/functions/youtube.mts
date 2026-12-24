// Serves Web3 Afrika's official YouTube channel feed (@web3afrika) as JSON,
// cached at Netlify's CDN edge so new uploads appear automatically.

const CHANNEL_ID = "UCr5IiYZ4zUD3k9Cq80TBMkg";
const FEED_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`;

function decode(value = ""): string {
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

function tag(block: string, name: string): string {
	const match = block.match(
		new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`, "i"),
	);
	return match ? decode(match[1]) : "";
}

export default async () => {
	try {
		const res = await fetch(FEED_URL, {
			headers: {
				Accept: "application/atom+xml, application/xml, text/xml",
				"User-Agent": "Web3Afrika-YouTube-Fetcher/1.0",
			},
			signal: AbortSignal.timeout(8000),
		});
		if (!res.ok) throw new Error(`YouTube RSS HTTP ${res.status}`);
		const xml = await res.text();
		const entries = xml.match(/<entry\b[\s\S]*?<\/entry>/gi) || [];

		const videos = entries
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

		return Response.json(videos, {
			headers: {
				"Cache-Control": "public, max-age=0, must-revalidate",
				"Netlify-CDN-Cache-Control":
					"public, durable, s-maxage=1800, stale-while-revalidate=3600",
			},
		});
	} catch (error) {
		console.error("YouTube feed error:", error);
		return Response.json(
			{ message: "Failed to fetch YouTube feed" },
			{ status: 502 },
		);
	}
};

export const config = { path: "/api/youtube" };
