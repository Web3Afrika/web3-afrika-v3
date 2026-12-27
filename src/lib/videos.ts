export interface EvergreenVideoLike {
	id: string;
	title: string;
	published?: string;
}

const SEASONAL_RECAP_PATTERN =
	/\b(end[- ]of[- ]year|year in (review|numbers)|wrapped|party\s*20\d\d)\b/i;

// Curated evergreen technical workshops with clean undated thumbnails to lead
// the featured hero card and homepage showcase until newer non-seasonal
// workshops are published on YouTube.
const EVERGREEN_FEATURED_PRIORITY = [
	"RYGSzNircWg", // Verifying AI Agents on the Blockchain w/ Attest Protocol
	"i6PrSJShmCw", // Introduction to SUI & MOVE
	"CijO5pMsLms", // Accepting stablecoins payment in your app w/ Blockradar
	"vSrC7GenRPY", // Web3 Builders Office Hours
];

/**
 * Orders YouTube videos so seasonal/year-bound wrap-up videos (like
 * "End-of-Year Party 2025") never occupy the featured hero slot or top
 * homepage cards while remaining available in the full archive.
 * Any brand-new non-seasonal upload published after 2025 automatically leads.
 */
export function prioritizeEvergreenVideos<T extends EvergreenVideoLike>(
	videos: T[],
): T[] {
	const freshEvergreen: T[] = [];
	const archiveEvergreen: T[] = [];
	const seasonal: T[] = [];

	for (const video of videos) {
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
