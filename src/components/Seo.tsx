import { Head } from "vite-react-ssg";
import { type OgCategory, resolveOgImage } from "../lib/og-categories";
import {
	absoluteUrl,
	DEFAULT_DESCRIPTION,
	DEFAULT_OG_IMAGE_ALT,
	LOCALE,
	SITE_DOMAIN,
	SITE_NAME,
	TWITTER_HANDLE,
} from "../lib/site";

interface SeoProps {
	/** Full <title> for the page (brand included). */
	title: string;
	description?: string;
	/** Site-relative path, e.g. "/about". Used for canonical + og:url + dynamic card lookup. */
	path: string;
	/** Visual card category so sibling pages share cohesive social card styling. */
	category?: OgCategory;
	/** Optional explicit image override for social cards. */
	image?: string;
	/** Accessible alt text for Open Graph and Twitter social cards. */
	imageAlt?: string;
	type?: "website" | "article" | "profile";
	/** Keep the page out of search indexes (e.g. redirect stubs). */
	noindex?: boolean;
}

function inferImageMimeType(url: string): string {
	const clean = url.split("?")[0].toLowerCase();
	if (clean.endsWith(".jpg") || clean.endsWith(".jpeg")) return "image/jpeg";
	if (clean.endsWith(".webp")) return "image/webp";
	return "image/png";
}

/**
 * Per-page <head> tags: title, description, canonical, Open Graph and Twitter.
 * Dynamically selects a category-consistent social preview card based on the
 * route and category (`brand`, `editorial`, `programs`).
 */
export default function Seo({
	title,
	description = DEFAULT_DESCRIPTION,
	path,
	category = "brand",
	image,
	imageAlt = DEFAULT_OG_IMAGE_ALT,
	type = "website",
	noindex = false,
}: SeoProps) {
	const url = absoluteUrl(path);
	const ogImage = resolveOgImage({ path, category, image });
	const ogImageType = inferImageMimeType(ogImage);

	return (
		<Head>
			<title>{title}</title>
			<meta name="description" content={description} />
			<link rel="canonical" href={url} />
			{noindex && <meta name="robots" content="noindex, follow" />}

			{/* Open Graph (Facebook, LinkedIn, WhatsApp, Discord, Slack, Telegram) */}
			<meta property="og:type" content={type} />
			<meta property="og:site_name" content={SITE_NAME} />
			<meta property="og:locale" content={LOCALE} />
			<meta property="og:title" content={title} />
			<meta property="og:description" content={description} />
			<meta property="og:url" content={url} />
			<meta property="og:image" content={ogImage} />
			<meta property="og:image:secure_url" content={ogImage} />
			<meta property="og:image:type" content={ogImageType} />
			<meta property="og:image:width" content="1200" />
			<meta property="og:image:height" content="630" />
			<meta property="og:image:alt" content={imageAlt} />

			{/* Twitter / X Cards */}
			<meta name="twitter:card" content="summary_large_image" />
			<meta name="twitter:domain" content={SITE_DOMAIN} />
			<meta name="twitter:url" content={url} />
			<meta name="twitter:site" content={TWITTER_HANDLE} />
			<meta name="twitter:creator" content={TWITTER_HANDLE} />
			<meta name="twitter:title" content={title} />
			<meta name="twitter:description" content={description} />
			<meta name="twitter:image" content={ogImage} />
			<meta name="twitter:image:src" content={ogImage} />
			<meta name="twitter:image:alt" content={imageAlt} />
		</Head>
	);
}
