// Aggregates open Blockchain, Stablecoins, AI, Tech & Finance RSS/Atom feeds
// into a CDN-cached JSON endpoint for /news and the homepage News Pulse teaser.

export type NewsCategory =
	| "Blockchain"
	| "Stablecoins"
	| "AI"
	| "Tech"
	| "Finance";

interface FeedConfig {
	source: string;
	category: NewsCategory;
	url: string;
	limit: number;
}

export interface NewsArticle {
	id: string;
	title: string;
	link: string;
	source: string;
	category: NewsCategory;
	pubDate: string;
	summary: string;
	image: string;
}

const TOTAL_LIMIT = 48;

const FEEDS: FeedConfig[] = [
	{
		source: "CoinDesk",
		category: "Blockchain",
		url: "https://www.coindesk.com/arc/outboundfeeds/rss/",
		limit: 10,
	},
	{
		source: "Decrypt",
		category: "Blockchain",
		url: "https://decrypt.co/feed",
		limit: 10,
	},
	{
		source: "Cointelegraph",
		category: "Blockchain",
		url: "https://cointelegraph.com/rss",
		limit: 10,
	},
	{
		source: "The Defiant",
		category: "Blockchain",
		url: "https://thedefiant.io/api/feed",
		limit: 12,
	},
	{
		source: "DL News",
		category: "Blockchain",
		url: "https://www.dlnews.com/arc/outboundfeeds/rss/",
		limit: 10,
	},
	{
		source: "CryptoSlate",
		category: "Blockchain",
		url: "https://cryptoslate.com/feed/",
		limit: 8,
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
		source: "MIT Tech Review",
		category: "Tech",
		url: "https://www.technologyreview.com/feed/",
		limit: 6,
	},
	{
		source: "The Verge Tech",
		category: "Tech",
		url: "https://www.theverge.com/rss/tech/index.xml",
		limit: 6,
	},
	{
		source: "TechCrunch Fintech",
		category: "Finance",
		url: "https://techcrunch.com/category/fintech/feed/",
		limit: 8,
	},
	{
		source: "CNBC Finance",
		category: "Finance",
		url: "https://search.cnbc.com/rs/search/combinedcms/view.xml?partnerId=wrss01&id=10000664",
		limit: 8,
	},
	{
		source: "Nairametrics",
		category: "Finance",
		url: "https://nairametrics.com/feed/",
		limit: 8,
	},
];

const STABLECOIN_PATTERN =
	/\b(stablecoin|stablecoins|usdt|usdc|tether|circle|rlusd|pyusd|usde|ethena|dai|usds|cbdc|digital dollar|remittance|cross-border payment|fiat-backed|tokenized dollar|treasury bill|rwa)\b/i;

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
	if (direct?.[1] && /^https?:\/\//i.test(direct[1])) return decode(direct[1]);

	const img =
		rawHtml.match(/<img[^>]*src=["']([^"']+)["']/i) ||
		block.match(/<img[^>]*src=["']([^"']+)["']/i);
	if (img?.[1] && /^https?:\/\//i.test(img[1])) return decode(img[1]);
	return "";
}

function classifyCategory(
	defaultCategory: NewsCategory,
	title: string,
	summary: string,
): NewsCategory {
	if (STABLECOIN_PATTERN.test(`${title} ${summary}`)) return "Stablecoins";
	return defaultCategory;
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
			const contentEncoded = tag(block, "content:encoded");
			const rawSummary =
				tag(block, "description") ||
				tag(block, "summary") ||
				tag(block, "content") ||
				contentEncoded;
			const summary = stripHtml(rawSummary).slice(0, 200);
			const image = extractImage(block, `${rawSummary} ${contentEncoded}`);
			const ts = Date.parse(pubDate);
			const category = classifyCategory(feedMeta.category, title, summary);

			return {
				id: decode(link) || `${feedMeta.source}-${title}`,
				title,
				link: decode(link),
				source: feedMeta.source,
				category,
				pubDate: Number.isNaN(ts)
					? new Date().toISOString()
					: new Date(ts).toISOString(),
				summary,
				image,
			};
		})
		.filter(item => item.title && /^https?:\/\//i.test(item.link));
}

async function fetchOgImage(url: string): Promise<string> {
	try {
		const res = await fetch(url, {
			headers: {
				"User-Agent": "Mozilla/5.0 (compatible; Web3AfrikaBot/1.0)",
				Accept: "text/html",
			},
			signal: AbortSignal.timeout(2500),
		});
		if (!res.ok) return "";
		const html = (await res.text()).slice(0, 40000);
		const match =
			html.match(
				/<meta[^>]+(?:property|name)=["'](?:og:image|twitter:image)["'][^>]+content=["']([^"']+)["']/i,
			) ||
			html.match(
				/<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["'](?:og:image|twitter:image)["']/i,
			);
		const img = match?.[1] ? decode(match[1]) : "";
		return /^https?:\/\//i.test(img) ? img : "";
	} catch {
		return "";
	}
}

function selectBalanced(
	items: NewsArticle[],
	totalLimit: number,
): NewsArticle[] {
	const buckets: Record<NewsCategory, NewsArticle[]> = {
		Blockchain: [],
		Stablecoins: [],
		AI: [],
		Tech: [],
		Finance: [],
	};
	for (const item of items) {
		buckets[item.category].push(item);
	}
	const quotas: Record<NewsCategory, number> = {
		Blockchain: 12,
		Stablecoins: 10,
		AI: 10,
		Tech: 8,
		Finance: 10,
	};
	const picked: NewsArticle[] = [];
	const used = new Set<string>();

	(Object.keys(quotas) as NewsCategory[]).forEach(cat => {
		for (const item of buckets[cat].slice(0, quotas[cat])) {
			if (!used.has(item.id)) {
				used.add(item.id);
				picked.push(item);
			}
		}
	});
	for (const item of items) {
		if (picked.length >= totalLimit) break;
		if (!used.has(item.id)) {
			used.add(item.id);
			picked.push(item);
		}
	}
	picked.sort((a, b) => Date.parse(b.pubDate) - Date.parse(a.pubDate));
	return picked.slice(0, totalLimit);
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
				signal: AbortSignal.timeout(6500),
			});
			if (!res.ok) throw new Error(`${feed.source} HTTP ${res.status}`);
			return parseXmlFeed(await res.text(), feed);
		}),
	);

	const seen = new Set<string>();
	const allItems: NewsArticle[] = [];
	for (const r of results) {
		if (r.status === "fulfilled") {
			for (const item of r.value) {
				const key = item.link.replace(/\/+$/, "").toLowerCase();
				if (!seen.has(key)) {
					seen.add(key);
					allItems.push(item);
				}
			}
		}
	}

	allItems.sort((a, b) => Date.parse(b.pubDate) - Date.parse(a.pubDate));
	const selected = selectBalanced(allItems, TOTAL_LIMIT);

	// Enrich articles missing RSS thumbnails in parallel (capped to stay fast)
	const missingImg = selected.filter(item => !item.image).slice(0, 24);
	await Promise.all(
		missingImg.map(async item => {
			const og = await fetchOgImage(item.link);
			if (og) item.image = og;
		}),
	);

	if (selected.length === 0) {
		return Response.json(
			{ message: "Unable to load live news feeds" },
			{ status: 502 },
		);
	}

	return Response.json(selected, {
		headers: {
			"Cache-Control": "public, max-age=0, must-revalidate",
			"Netlify-CDN-Cache-Control":
				"public, durable, s-maxage=900, stale-while-revalidate=1800",
		},
	});
};

export const config = { path: "/api/news" };
