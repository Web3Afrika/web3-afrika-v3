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

function pickBalancedStories(all: NewsItem[]): NewsItem[] {
	const picks: NewsItem[] = [];
	const used = new Set<string>();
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
			<div className="flex aspect-[16/9] w-full flex-col justify-between bg-[#141414] p-4 text-white">
				<span className="text-xs font-medium text-[#A8A8A8]">
					{story.source}
				</span>
				<p className="line-clamp-2 text-sm font-semibold text-white">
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
					className="absolute inset-0 bg-[#ECECEC] dark:bg-[#171717]"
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
 * Tech, and Finance headlines with a direct path to /news.
 */
const NewsPulse = () => {
	if (topStories.length === 0) return null;

	return (
		<section className="container mx-auto w-11/12 py-8 md:py-12">
			<FadeIn>
				<div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
					<div>
						<h2 className="text-2xl font-semibold text-[#1F1F1F] dark:text-white sm:text-3xl md:text-4xl">
							Latest news
						</h2>
						<p className="mt-1.5 text-sm text-[#525252] dark:text-[#BDBDBD] md:text-base">
							Curated stories across blockchain, stablecoins, AI, tech, and
							finance.
						</p>
					</div>
					<Link
						to="/news"
						className="inline-flex w-full shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#D4D4D4] px-5 py-2.5 text-sm font-medium text-[#1F1F1F] transition-colors hover:border-[#0C6E5F] hover:text-[#0C6E5F] dark:border-[#333333] dark:text-white dark:hover:border-[#4FD1B5] dark:hover:text-[#4FD1B5] sm:w-auto"
					>
						<span>View all news</span>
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
									<div className="flex items-center justify-between gap-2 text-xs">
										<span className="font-medium text-[#0C6E5F] dark:text-[#4FD1B5]">
											{story.category}
										</span>
										<span className="text-[#757575] dark:text-[#8E8E8E]">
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
