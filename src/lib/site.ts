// Single source of truth for site-wide SEO / entity facts.
// Used by the <Seo> component and the JSON-LD schema builders.

export const SITE_URL = "https://www.web3afrika.com";
export const SITE_NAME = "Web3 Afrika";
export const TWITTER_HANDLE = "@web3afrika";
export const LOCALE = "en_US";

export const DEFAULT_DESCRIPTION =
	"Web3 Afrika (web3afrika.eth) is one of Africa's largest and most active non-profit Web3 developer communities—empowering 12,500+ builders through free education, hackathons, mentorship, and events. Founded in April 2022 by Idris Olubisi.";

export const FOUNDING_DATE = "2022-04";
export const CONTACT_EMAIL = "web3afrika@gmail.com";
export const CALENDAR_URL = "https://calendar.app.google/ymuHJ6sbBrQt8xHj8";
export const NEWSLETTER_URL = "https://web3afrika.substack.com";

// Verified community Discord invite fallback in case VITE_DISCORD_URL is unset
// or truncated in the hosting environment.
export const DEFAULT_DISCORD_URL = "https://discord.com/invite/YMJ49PDTym";
const rawDiscordUrl = import.meta.env.VITE_DISCORD_URL as string | undefined;
export const DISCORD_URL =
	rawDiscordUrl &&
	/^https:\/\/(discord\.gg|discord\.com\/invite)\/[A-Za-z0-9-]+/.test(
		rawDiscordUrl.trim(),
	)
		? rawDiscordUrl.trim()
		: DEFAULT_DISCORD_URL;

// 1200x630 social share image (see public/og-image.png).
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;

// Canonical outbound profiles — reused as schema.org `sameAs` links.
export const ORG_SAME_AS = [
	"https://x.com/web3afrika",
	"https://www.linkedin.com/company/web3afrika",
	"https://www.youtube.com/@web3afrika",
	"https://www.instagram.com/web3afrika",
	"https://blog.web3afrika.com",
	NEWSLETTER_URL,
	DEFAULT_DISCORD_URL,
];

export const FOUNDER = {
	name: "Idris Olubisi",
	jobTitle: "Founder",
	sameAs: [
		"https://x.com/olanetsoft",
		"https://www.linkedin.com/in/idrisolubisi",
		"https://github.com/olanetsoft",
		"https://blog.idrisolubisi.com",
		"https://www.showwcase.com/olanetsoft",
	],
	knowsAbout: [
		"Web3",
		"Blockchain",
		"Smart Contracts",
		"Developer Relations",
		"Solidity",
		"Ethereum",
		"Decentralization",
	],
};

/** Build an absolute URL from a site-relative path. */
export function absoluteUrl(path = "/"): string {
	if (/^https?:\/\//.test(path)) return path;
	return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
