import { useEffect, useMemo, useState } from "react";
import { AnimatedText } from "../components/animated-text";
import { FadeIn } from "../components/FadeIn";
import JsonLd from "../components/JsonLd";
import Seo from "../components/Seo";
import { SkeletonImage } from "../components/SkeletonImage";
import newsFeed from "../data/news-feed.json";
import { breadcrumbSchema, webPageSchema } from "../lib/schema";
import { cn, formatDate } from "../util";

type NewsCategory = "All" | "Blockchain" | "AI" | "Tech";

export interface NewsItem {
	id: string;
	title: string;
	link: string;
	source: string;
	category: "Blockchain" | "AI" | "Tech";
	pubDate: string;
	summary: string;
	image: string;
}

const CATEGORIES: NewsCategory[] = ["All", "Blockchain", "AI", "Tech"];
const NEWS_TITLE = "Web3 Afrika News | Blockchain, AI & Tech Updates";
const NEWS_DESCRIPTION =
	"Read the latest blockchain, AI, and African tech headlines curated for Web3 Afrika builders from leading open news feeds.";

const CATEGORY_BADGE_STYLES: Record<NewsItem["category"], string> = {
	Blockchain:
		"border-[#0C6E5F]/30 bg-[#0C6E5F]/10 text-[#0C6E5F] dark:border-[#4FD1B5]/30 dark:bg-[#4FD1B5]/10 dark:text-[#4FD1B5]",
	AI: "border-[#EB9122]/35 bg-[#EB9122]/10 text-[#B86A08] dark:border-[#EB9122]/35 dark:bg-[#EB9122]/15 dark:text-[#F6B254]",
	Tech: "border-[#E4212A]/30 bg-[#E4212A]/10 text-[#C81B23] dark:border-[#FF5B62]/35 dark:bg-[#E4212A]/15 dark:text-[#FF7A80]",
};

const snapshotNews = newsFeed.items as NewsItem[];

export default function News() {
	const [items, setItems] = useState<NewsItem[]>(snapshotNews);
	const [activeCategory, setActiveCategory] = useState<NewsCategory>("All");
	const [isRefreshing, setIsRefreshing] = useState(false);

	useEffect(() => {
		let cancelled = false;
		async function refreshNews() {
			setIsRefreshing(true);
			try {
				const res = await fetch("/api/news", {
					headers: { Accept: "application/json" },
					signal: AbortSignal.timeout(12000),
				});
				if (!res.ok) return;
				const fresh: NewsItem[] = await res.json();
				if (!cancelled && Array.isArray(fresh) && fresh.length > 0) {
					setItems(fresh);
				}
			} catch {
				// Keep build-time snapshot when offline or during static preview.
			} finally {
				if (!cancelled) setIsRefreshing(false);
			}
		}
		refreshNews();
		return () => {
			cancelled = true;
		};
	}, []);

	const filtered = useMemo(() => {
		if (activeCategory === "All") return items;
		return items.filter(item => item.category === activeCategory);
	}, [items, activeCategory]);

	const featured = filtered[0] ?? null;
	const rest = filtered.slice(1);

	return (
		<>
			<Seo
				title={NEWS_TITLE}
				description={NEWS_DESCRIPTION}
				path="/news"
				category="editorial"
			/>
			<JsonLd
				data={[
					webPageSchema({
						type: "CollectionPage",
						title: NEWS_TITLE,
						description: NEWS_DESCRIPTION,
						path: "/news",
					}),
					breadcrumbSchema([
						{ name: "Home", path: "/" },
						{ name: "News", path: "/news" },
					]),
				]}
			/>

			<section className="container mx-auto mt-6 w-11/12 pb-14 md:mt-20 md:pb-20">
				<div className="mb-8 space-y-4 md:mb-10">
					<div className="inline-flex items-center gap-2 rounded-full border border-[#EB9122]/35 bg-[#EB9122]/10 px-3.5 py-1 text-xs font-medium text-[#B86A08] dark:border-[#EB9122]/35 dark:bg-[#EB9122]/15 dark:text-[#F6B254]">
						<span
							className="size-1.5 animate-pulse rounded-full bg-[#EB9122]"
							aria-hidden="true"
						/>
						<span>Live Ecosystem News Desk</span>
					</div>

					<AnimatedText
						el="h1"
						text={["Latest Blockchain, AI", "& Tech News"]}
						once
						className="text-2xl font-semibold leading-tight text-[#1F1F1F] dark:text-white sm:text-4xl md:max-w-3xl md:text-5xl"
					/>

					<p className="max-w-3xl text-sm leading-relaxed text-[#525252] dark:text-[#BDBDBD] sm:text-base md:text-lg">
						Stay ahead with live headlines across Web3, artificial intelligence,
						and African technology aggregated directly from CoinDesk, Decrypt,
						Cointelegraph, TechCrunch AI, The Verge, TechCabal, and MIT
						Technology Review.
					</p>

					<div className="flex flex-wrap items-center justify-between gap-3 pt-2">
						<div
							role="tablist"
							aria-label="Filter news by topic"
							className="flex flex-wrap gap-2"
						>
							{CATEGORIES.map(category => {
								const isActive = activeCategory === category;
								const count =
									category === "All"
										? items.length
										: items.filter(i => i.category === category).length;
								return (
									<button
										key={category}
										type="button"
										role="tab"
										aria-selected={isActive}
										onClick={() => setActiveCategory(category)}
										className={cn(
											"inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-medium transition-colors sm:text-sm",
											isActive
												? "border-[#0C6E5F] bg-[#0C6E5F] text-white dark:border-[#4FD1B5] dark:bg-[#0C6E5F]"
												: "border-[#E5E5E5] bg-white text-[#525252] hover:border-[#0C6E5F] hover:text-[#0C6E5F] dark:border-[#262626] dark:bg-[#111111] dark:text-[#BDBDBD] dark:hover:border-[#4FD1B5] dark:hover:text-[#4FD1B5]",
										)}
									>
										<span>{category}</span>
										<span
											className={cn(
												"text-[11px]",
												isActive
													? "text-white/80"
													: "text-[#8A8A8A] dark:text-[#757575]",
											)}
										>
											{count}
										</span>
									</button>
								);
							})}
						</div>
						{isRefreshing && (
							<span className="text-xs text-[#757575] dark:text-[#8E8E8E]">
								Updating live feeds...
							</span>
						)}
					</div>
				</div>

				{featured && (
					<FadeIn className="mb-8">
						<a
							href={featured.link}
							target="_blank"
							rel="noopener noreferrer"
							className="group grid grid-cols-1 gap-6 overflow-hidden rounded-2xl border border-[#ECECEC] bg-[#FAFAFA] p-5 transition-colors hover:border-[#0C6E5F] dark:border-[#222222] dark:bg-[#101010] dark:hover:border-[#4FD1B5] md:grid-cols-12 md:p-7"
						>
							<SkeletonImage
								src={featured.image || "/og/news.jpg"}
								fallbackSrc="/og/news.jpg"
								alt={featured.title}
								loading="eager"
								wrapperClassName="aspect-video w-full rounded-xl md:col-span-6 md:h-full md:aspect-auto"
								className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
							/>
							<div className="flex flex-col justify-center space-y-3 md:col-span-6">
								<div className="flex flex-wrap items-center gap-2">
									<span
										className={cn(
											"rounded-full border px-2.5 py-0.5 text-[11px] font-semibold",
											CATEGORY_BADGE_STYLES[featured.category],
										)}
									>
										{featured.category}
									</span>
									<span className="text-xs font-medium text-[#525252] dark:text-[#BDBDBD]">
										{featured.source}
									</span>
									<span className="text-xs text-[#757575] dark:text-[#8E8E8E]">
										&middot; {formatDate(featured.pubDate)}
									</span>
								</div>
								<h2 className="text-xl font-semibold leading-snug text-[#1F1F1F] transition-colors group-hover:text-[#0C6E5F] dark:text-white dark:group-hover:text-[#4FD1B5] md:text-2xl">
									{featured.title}
								</h2>
								{featured.summary && (
									<p className="line-clamp-3 text-sm leading-relaxed text-[#525252] dark:text-[#BDBDBD] md:text-base">
										{featured.summary}
									</p>
								)}
								<span className="inline-flex w-fit items-center gap-1 pt-1 text-sm font-medium text-[#0C6E5F] dark:text-[#4FD1B5]">
									Read Full Story &rarr;
								</span>
							</div>
						</a>
					</FadeIn>
				)}

				<div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
					{rest.map(article => (
						<a
							key={article.id}
							href={article.link}
							target="_blank"
							rel="noopener noreferrer"
							className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#ECECEC] bg-[#FAFAFA] transition-colors hover:border-[#0C6E5F] dark:border-[#222222] dark:bg-[#101010] dark:hover:border-[#4FD1B5]"
						>
							<SkeletonImage
								src={article.image || "/og/news.jpg"}
								fallbackSrc="/og/news.jpg"
								alt={article.title}
								wrapperClassName="aspect-[16/9] w-full"
								className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
							/>
							<div className="flex flex-1 flex-col justify-between p-5">
								<div className="space-y-2.5">
									<div className="flex flex-wrap items-center justify-between gap-2">
										<span
											className={cn(
												"shrink-0 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[11px] font-semibold",
												CATEGORY_BADGE_STYLES[article.category],
											)}
										>
											{article.category}
										</span>
										<span className="text-xs text-[#757575] dark:text-[#8E8E8E]">
											{formatDate(article.pubDate)}
										</span>
									</div>
									<h3 className="line-clamp-2 text-base font-semibold leading-snug text-[#1F1F1F] transition-colors group-hover:text-[#0C6E5F] dark:text-white dark:group-hover:text-[#4FD1B5]">
										{article.title}
									</h3>
									{article.summary && (
										<p className="line-clamp-3 text-xs leading-relaxed text-[#525252] dark:text-[#BDBDBD] sm:text-sm">
											{article.summary}
										</p>
									)}
								</div>
								<div className="mt-4 flex items-center justify-between border-t border-[#EAEAEA] pt-3 text-xs dark:border-[#1E1E1E]">
									<span className="font-medium text-[#525252] dark:text-[#A8A8A8]">
										{article.source}
									</span>
									<span className="font-medium text-[#0C6E5F] dark:text-[#4FD1B5]">
										Read &rarr;
									</span>
								</div>
							</div>
						</a>
					))}
				</div>
			</section>
		</>
	);
}
