import { SITE_URL } from "./site";

export type OgCategory = "brand" | "editorial" | "programs";

/**
 * Maps known routes to their dedicated generated 1200x630 social card, grouped
 * by category so sibling pages share a cohesive visual family while different
 * categories have distinct identities:
 * - brand (Emerald): Home (/), About (/about)
 * - editorial (Amber): Blog (/blog), News (/news)
 * - programs (Crimson): Events (/events), Videos (/videos)
 */
const ROUTE_OG_MAP: Record<string, string> = {
	"/": "/og/home.jpg",
	"/about": "/og/about.jpg",
	"/blog": "/og/blog.jpg",
	"/news": "/og/news.jpg",
	"/events": "/og/events.jpg",
	"/videos": "/og/videos.jpg",
};

const CATEGORY_FALLBACK_MAP: Record<OgCategory, string> = {
	brand: "/og/category-brand.jpg",
	editorial: "/og/category-editorial.jpg",
	programs: "/og/category-programs.jpg",
};

function normalizeRoute(path: string): string {
	if (!path || path === "/") return "/";
	return `/${path.replace(/^\/+|\/+$/g, "")}`;
}

/**
 * Resolves the canonical Open Graph / Twitter Card image URL for a page.
 * Pages in the same category automatically inherit that category's card style.
 */
export function resolveOgImage({
	path,
	category = "brand",
	image,
}: {
	path: string;
	category?: OgCategory;
	image?: string;
}): string {
	if (image) {
		return /^https?:\/\//.test(image)
			? image
			: `${SITE_URL}${image.startsWith("/") ? image : `/${image}`}`;
	}
	const normalized = normalizeRoute(path);
	const relative = ROUTE_OG_MAP[normalized] || CATEGORY_FALLBACK_MAP[category];
	return `${SITE_URL}${relative}`;
}
