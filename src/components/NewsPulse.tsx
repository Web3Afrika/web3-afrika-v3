import { Link } from "react-router-dom";
import newsFeed from "../data/news-feed.json";
import { cn, formatDate } from "../util";
import { FadeIn } from "./FadeIn";
import { ChevronRight } from "./icons";
import { SkeletonImage } from "./SkeletonImage";

interface NewsItem {
	id: string;
	title: string;
	link: string;
	source: string;
	category: "Blockchain" | "AI" | "Tech";
	pubDate: string;
	summary: string;
	image: string;
}

const BADGE_STYLES: Record<NewsItem["category"], string> = {
	Blockchain:
		"border-[#0C6E5F]/30 bg-[#0C6E5F]/10 text-[#0C6E5F] dark:border-[#4FD1B5]/30 dark:bg-[#4FD1B5]/10 dark:text-[#4FD1B5]",
	AI: "border-[#EB9122]/35 bg-[#EB9122]/10 text-[#B86A08] dark:border-[#EB9122]/35 dark:bg-[#EB9122]/15 dark:text-[#F6B254]",
	Tech: "border-[#E4212A]/30 bg-[#E4212A]/10 text-[#C81B23] dark:border-[#FF5B62]/35 dark:bg-[#E4212A]/15 dark:text-[#FF7A80]",
};

function pickBalancedStories(all: NewsItem[]): NewsItem[] {
	const picks: NewsItem[] = [];
	const used = new Set<string>();
	for (const cat of ["Blockchain", "AI", "Tech"] as const) {
		const match = all.find(item => item.category === cat && !used.has(item.id));
		if (match) {
			picks.push(match);
			used.add(match.id);
		}
	}
	for (const item of all) {
		if (picks.length >= 3) break;
		if (!used.has(item.id)) {
			picks.push(item);
			used.add(item.id);
		}
	}
	return picks;
}

const topStories = pickBalancedStories(newsFeed.items as NewsItem[]);

/**
 * Compact homepage teaser surfacing the latest Blockchain, AI, and Tech
 * headlines with a direct path to the dedicated /news hub.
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
							Latest in Blockchain, AI &amp; Tech
						</h2>
						<p className="mt-2 max-w-2xl text-sm text-[#525252] dark:text-[#BDBDBD] md:text-base">
							Curated real-time updates from CoinDesk, Decrypt, TechCrunch AI,
							TechCabal, and more so African builders stay ahead.
						</p>
					</div>
					<Link
						to="/news"
						className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full bg-[#0C6E5F] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0A5A4E]"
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
							<SkeletonImage
								src={story.image || "/og/news.jpg"}
								fallbackSrc="/og/news.jpg"
								alt={story.title}
								wrapperClassName="aspect-[16/9] w-full"
								className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
							/>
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
