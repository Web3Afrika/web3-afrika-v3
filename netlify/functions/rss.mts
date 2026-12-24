import { parseStringPromise } from "xml2js";

const FEED_URL = "https://blog.web3afrika.com/rss.xml";

interface FeedItem {
	guid?: (string | { _: string })[];
	title?: string[];
	link?: string[];
	pubDate?: string[];
	description?: unknown[];
	"content:encoded"?: string[];
	"dc:creator"?: string[];
	enclosure?: { $?: { url?: string } }[];
	"media:content"?: { $?: { url?: string } }[];
	"media:thumbnail"?: { $?: { url?: string } }[];
	"hashnode:coverImage"?: string[];
}

// xml2js returns a plain string for a <guid> that has no attributes.
const getGuid = ({ guid }: FeedItem) =>
	typeof guid?.[0] === "string" ? guid[0] : guid?.[0]._;

function stripHtml(value = ""): string {
	return value
		.replace(/<[^>]+>/g, "")
		.replace(/\s+/g, " ")
		.trim();
}

function getCoverImage(item: FeedItem): string {
	const direct =
		item.enclosure?.[0]?.$?.url ||
		item["media:content"]?.[0]?.$?.url ||
		item["media:thumbnail"]?.[0]?.$?.url ||
		item["hashnode:coverImage"]?.[0];
	if (direct) return direct;

	const html =
		(typeof item.description?.[0] === "string" ? item.description[0] : "") ||
		item["content:encoded"]?.[0] ||
		"";
	const imgMatch = html.match(/<img[^>]*src="([^"]+)"/i);
	return imgMatch?.[1] ?? "";
}

// Serves the Hashnode feed as JSON for BlogHighlights. Same response shape as
// api/rss.ts, the Vercel version of this endpoint.
export default async () => {
	try {
		const response = await fetch(FEED_URL, {
			headers: {
				Accept: "application/xml, application/rss+xml, text/xml",
				"User-Agent": "Web3Afrika-Website-RSS-Fetcher/1.0",
			},
			signal: AbortSignal.timeout(8000),
		});

		if (!response.ok) {
			throw new Error(`Failed to fetch RSS feed: Status ${response.status}`);
		}

		const feed = await parseStringPromise(await response.text());
		const items: FeedItem[] = feed.rss.channel[0].item ?? [];

		// formatDate in src/util.ts throws on an invalid date, so skip those posts.
		const dated = items.filter(
			item => !Number.isNaN(Date.parse(item.pubDate?.[0] ?? "")),
		);

		const articles = dated.map(item => ({
			id: getGuid(item) || item.link?.[0] || "#",
			title: item.title?.[0] || "Untitled Article",
			link: item.link?.[0] || "#",
			date: item.pubDate?.[0] ?? "",
			content:
				typeof item.description?.[0] === "string"
					? stripHtml(item.description[0]).slice(0, 220)
					: "",
			author: item["dc:creator"]?.[0] ?? "Web3 Afrika",
			imageUrl: getCoverImage(item),
		}));

		return Response.json(articles, {
			headers: {
				"Cache-Control": "public, max-age=0, must-revalidate",
				// Share one cached copy across Netlify's CDN for 10 minutes, so most
				// visits don't run the function.
				"Netlify-CDN-Cache-Control":
					"public, durable, s-maxage=600, stale-while-revalidate=1800",
			},
		});
	} catch (error) {
		console.error("RSS feed error:", error);
		return Response.json(
			{ message: "Failed to fetch RSS feed" },
			{ status: 502 },
		);
	}
};

export const config = { path: "/api/rss" };
