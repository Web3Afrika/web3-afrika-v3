import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import newsFeed from "../data/news-feed.json";
import { cn, formatDate } from "../util";
import { FadeIn } from "./FadeIn";
import { ChevronRight } from "./icons";

type NewsTopic = "Blockchain" | "Stablecoins" | "AI" | "Tech" | "Finance";

interface NewsItem {
	id: string;
	title: string;
	link: string;
	source: string;
	category: NewsTopic;
	pubDate: string;
	summary: string;
	image: string;
}

const BADGE_STYLES: Record<NewsTopic, string> = {
	Blockchain:
		"border-[#0C6E5F]/30 bg-[#0C6E5F]/10 text-[#0C6E5F] dark:border-[#4FD1B5]/30 dark:bg-[#4FD1B5]/10 dark:text-[#4FD1B5]",
	Stablecoins:
		"border-[#0E7490]/30 bg-[#0E7490]/10 text-[#0E7490] dark:border-[#38BDF8]/35 dark:bg-[#0E7490]/20 dark:text-[#38BDF8]",
	AI: "border-[#EB9122]/35 bg-[#EB9122]/10 text-[#B86A08] dark:border-[#EB9122]/35 dark:bg-[#EB9122]/15 dark:text-[#F6B254]",
	Tech: "border-[#E4212A]/30 bg-[#E4212A]/10 text-[#C81B23] dark:border-[#FF5B62]/35 dark:bg-[#E4212A]/15 dark:text-[#FF7A80]",
	Finance:
		"border-[#6D28D9]/30 bg-[#6D28D9]/10 text-[#6D28D9] dark:border-[#A78BFA]/35 dark:bg-[#6D28D9]/20 dark:text-[#C4B5FD]",
};

const FALLBACK_GRADIENTS: Record<NewsTopic, string> = {
	Blockchain: "from-[#0C6E5F]/30 via-[#0B1F1C] to-[#080808]",
	Stablecoins: "from-[#0E7490]/30 via-[#0B1B24] to-[#080808]",
	AI: "from-[#EB9122]/30 via-[#22180A] to-[#080808]",
	Tech: "from-[#E4212A]/30 via-[#220B0D] to-[#080808]",
	Finance: "from-[#6D28D9]/30 via-[#181028] to-[#080808]",
};

function pickBalancedStories(all: NewsItem[]): NewsItem[] {
	const picks: NewsItem[] = [];
	const used = new Set<string>();
	// Prefer stories with real cover photos across diverse categories
	const withImages = all.filter(item => Boolean(item.image));
	const pool = withImages.length >= 3 ? withImages : all;

	for (const cat of ["Stablecoins", "Blockchain", "AI", "Finance"] as const) {
		if (picks.length >= 3) break;
		const match = pool.find(
			item => item.category === cat && !used.has(item.id),
		);
		if (match) {
			picks.push(match);
			used.add(match.id);
		}
	}
	for (const item of pool) {
		if (picks.length >= 3) break;
		if (!used.has(item.id)) {
			picks.push(item);
			used.add(item.id);
		}
	}
	return picks;
}

const topStories = pickBalancedStories(newsFeed.items as NewsItem[]);

function TeaserCover({ story }: { story: NewsItem }) {
	const imgRef = useRef<HTMLImageElement>(null);
	const validImage =
		story.image && /^https?:\/\//i.test(story.image) ? story.image : "";
	const [loaded, setLoaded] = useState(false);
	const [failed, setFailed] = useState(!validImage);

	useEffect(() => {
		if (!validImage) {
			setFailed(true);
			setLoaded(false);
			return;
		}
		setFailed(false);
		const img = imgRef.current;
		if (img && img.complete) {
			if (img.naturalWidth > 0) setLoaded(true);
			else setFailed(true);
		}
	}, [validImage]);

	if (failed || !validImage) {
		return (
			<div
				className={cn(
					"flex aspect-[16/9] w-full flex-col justify-between bg-gradient-to-br p-4 text-white",
					FALLBACK_GRADIENTS[story.category],
				)}
			>
				<span className="w-fit rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider">
					{story.source}
				</span>
				<p className="line-clamp-2 text-sm font-semibold text-white/90">
					{story.title}
				</p>
			</div>
		);
	}

	return (
		<div className="relative aspect-[16/9] w-full overflow-hidden bg-[#ECECEC] dark:bg-[#171717]">
			{!loaded && (
				<div
					aria-hidden="true"
					className="absolute inset-0 animate-pulse bg-gradient-to-r from-[#E8E8E8] via-[#F3F3F3] to-[#E8E8E8] dark:from-[#161616] dark:via-[#222222] dark:to-[#161616]"
				/>
			)}
			<img
				ref={imgRef}
				src={validImage}
				alt={story.title}
				loading="lazy"
				decoding="async"
				onLoad={() => setLoaded(true)}
				onError={() => setFailed(true)}
				className={cn(
					"h-full w-full object-cover transition-all duration-500 group-hover:scale-105",
					loaded ? "opacity-100" : "opacity-0",
				)}
			/>
		</div>
	);
}

/**
 * Compact homepage teaser surfacing the latest Blockchain, Stablecoins, AI,
 * Tech, and Finance headlines with a direct path to the dedicated /news hub.
 */
const NewsPulse = () => {
	if (topStories.length === 0) return null;

	return (
		<section className="container mx-auto w-11/12 py-10 md:py-16">
			<FadeIn>
				<div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
					<div>
						<p className="mb-2 text-sm font-medium text-[#B86A08] dark:text-[#F6B254]">
							Live News Desk
						</p>
						<h2 className="text-2xl font-semibold text-[#1F1F1F] dark:text-white sm:text-3xl md:text-4xl">
							Latest in Blockchain, Stablecoins, AI &amp; Finance
						</h2>
						<p className="mt-2 max-w-2xl text-sm text-[#525252] dark:text-[#BDBDBD] md:text-base">
							Curated real-time updates across Web3, stablecoins, AI, tech, and
							global finance so African builders stay ahead.
						</p>
					</div>
					<Link
						to="/news"
						className="inline-flex w-full shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#0C6E5F] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0A5A4E] sm:w-auto"
					>
						<span>Explore All News</span>
						<ChevronRight className="size-4" />
					</Link>
				</div>

				<div className="grid grid-cols-1 gap-5 md:grid-cols-3">
					{topStories.map(story => (
						<a
							key={story.id}
							href={story.link}
							target="_blank"
							rel="noopener noreferrer"
							className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#ECECEC] bg-[#FAFAFA] transition-colors hover:border-[#0C6E5F] dark:border-[#222222] dark:bg-[#101010] dark:hover:border-[#4FD1B5]"
						>
							<TeaserCover story={story} />
							<div className="flex flex-1 flex-col justify-between p-5">
								<div className="space-y-2">
									<div className="flex items-center justify-between gap-2">
										<span
											className={cn(
												"shrink-0 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[11px] font-semibold",
												BADGE_STYLES[story.category],
											)}
										>
											{story.category}
										</span>
										<span className="text-xs text-[#757575] dark:text-[#8E8E8E]">
											{formatDate(story.pubDate)}
										</span>
									</div>
									<h3 className="line-clamp-2 text-base font-semibold leading-snug text-[#1F1F1F] transition-colors group-hover:text-[#0C6E5F] dark:text-white dark:group-hover:text-[#4FD1B5]">
										{story.title}
									</h3>
								</div>
								<div className="mt-4 flex items-center justify-between border-t border-[#EAEAEA] pt-3 text-xs dark:border-[#1E1E1E]">
									<span className="font-medium text-[#525252] dark:text-[#A8A8A8]">
										{story.source}
									</span>
									<span className="font-medium text-[#0C6E5F] dark:text-[#4FD1B5]">
										Read &rarr;
									</span>
								</div>
							</div>
						</a>
					))}
				</div>
			</FadeIn>
		</section>
	);
};

export default NewsPulse;
