import impactByTheNumbersCover from "../assets/videos/impact-by-the-numbers.jpg";

export interface EvergreenVideoLike {
	id: string;
	title: string;
	published?: string;
	thumbnail: string;
}

const SEASONAL_RECAP_PATTERN =
	/\b(end[- ]of[- ]year|wrapped|party\s*20\d\d)\b/i;

// Custom branded 16:9 covers replacing low-res or auto-captured YouTube frames.
const CUSTOM_VIDEO_COVERS: Record<string, string> = {
	iGWjw4KrJ8w: impactByTheNumbersCover,
};

// Curated evergreen featured videos leading /videos and homepage showcase
// until newer non-seasonal uploads are published on YouTube.
const EVERGREEN_FEATURED_PRIORITY = [
	"iGWjw4KrJ8w", // Year in numbers: partnerships, workshops, scholarships
	"RYGSzNircWg", // Verifying AI Agents on the Blockchain w/ Attest Protocol
	"i6PrSJShmCw", // Introduction to SUI & MOVE
	"CijO5pMsLms", // Accepting stablecoins payment in your app w/ Blockradar
	"vSrC7GenRPY", // Web3 Builders Office Hours
];

/**
 * Orders YouTube videos so dated seasonal party videos (like
 * "End-of-Year Party 2025") never occupy the featured hero slot or top
 * homepage cards while remaining available in the full archive, and applies
 * bespoke branded cover artwork where available.
 * Any brand-new non-seasonal upload published in 2026+ automatically leads.
 */
export function prioritizeEvergreenVideos<T extends EvergreenVideoLike>(
	videos: T[],
): T[] {
	const freshEvergreen: T[] = [];
	const archiveEvergreen: T[] = [];
	const seasonal: T[] = [];

	for (const rawVideo of videos) {
		const customCover = CUSTOM_VIDEO_COVERS[rawVideo.id];
		const video = customCover
			? { ...rawVideo, thumbnail: customCover }
			: rawVideo;

		if (SEASONAL_RECAP_PATTERN.test(video.title)) {
			seasonal.push(video);
			continue;
		}
		const year = video.published
			? new Date(video.published).getUTCFullYear()
			: 0;
		if (year >= 2026) {
			freshEvergreen.push(video);
		} else {
			archiveEvergreen.push(video);
		}
	}

	const priorityIndex = (id: string) => {
		const idx = EVERGREEN_FEATURED_PRIORITY.indexOf(id);
		return idx === -1 ? EVERGREEN_FEATURED_PRIORITY.length : idx;
	};

	archiveEvergreen.sort((a, b) => priorityIndex(a.id) - priorityIndex(b.id));

	return [...freshEvergreen, ...archiveEvergreen, ...seasonal];
}
