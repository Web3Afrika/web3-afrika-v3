import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AnimatedText } from "../components/animated-text";
import { FadeIn } from "../components/FadeIn";
import JsonLd from "../components/JsonLd";
import Seo from "../components/Seo";
import newsFeed from "../data/news-feed.json";
import { breadcrumbSchema, webPageSchema } from "../lib/schema";
import { cn, formatDate } from "../util";

export type NewsTopic =
	| "Blockchain"
	| "Stablecoins"
	| "AI"
	| "Tech"
	| "Finance";

type NewsFilter = "All" | NewsTopic;

export interface NewsItem {
	id: string;
	title: string;
	link: string;
	source: string;
	category: NewsTopic;
	pubDate: string;
	summary: string;
	image: string;
}

const CATEGORIES: NewsFilter[] = [
	"All",
	"Blockchain",
	"Stablecoins",
	"AI",
	"Tech",
	"Finance",
];

const VALID_CATEGORIES = new Set<string>(CATEGORIES);
const INITIAL_VISIBLE = 19;
const LOAD_MORE_STEP = 18;

const NEWS_TITLE = "Web3 Afrika News | Blockchain, Stablecoins, AI & Finance";
const NEWS_DESCRIPTION =
	"Read live blockchain, stablecoin, AI, tech, and finance headlines curated for African Web3 builders from open news feeds.";

function NewsCover({
	image,
	title,
	source,
	category,
	wrapperClassName,
	eager = false,
}: {
	image?: string;
	title: string;
	source: string;
	category: NewsTopic;
	wrapperClassName?: string;
	eager?: boolean;
}) {
	const imgRef = useRef<HTMLImageElement>(null);
	const validImage = image && /^https?:\/\//i.test(image) ? image : "";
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
			if (img.naturalWidth > 0) {
				setLoaded(true);
			} else {
				setFailed(true);
			}
		} else {
			setLoaded(false);
		}
	}, [validImage]);

	if (failed || !validImage) {
		return (
			<div
				className={cn(
					"relative flex flex-col justify-between overflow-hidden bg-[#141414] p-5 text-white",
					wrapperClassName,
				)}
			>
				<div className="flex items-center justify-between gap-2 text-xs text-[#A8A8A8]">
					<span>{category}</span>
					<span>{source}</span>
				</div>
				<p className="line-clamp-3 text-sm font-semibold leading-snug text-white sm:text-base">
					{title}
				</p>
			</div>
		);
	}

	return (
		<div
			className={cn(
				"relative overflow-hidden bg-[#ECECEC] dark:bg-[#171717]",
				wrapperClassName,
			)}
		>
			{!loaded && (
				<div
					aria-hidden="true"
					className="absolute inset-0 bg-[#ECECEC] dark:bg-[#171717]"
				/>
			)}
			<img
				ref={imgRef}
				src={validImage}
				alt={title}
				loading={eager ? "eager" : "lazy"}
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

const snapshotNews = newsFeed.items as NewsItem[];

export default function News() {
	const [searchParams, setSearchParams] = useSearchParams();
	const [activeCategory, setActiveCategory] = useState<NewsFilter>("All");

	// Sync from URL search params after hydration so SSR HTML always matches cleanly.
	useEffect(() => {
		const urlTopic = searchParams.get("topic") || "All";
		if (VALID_CATEGORIES.has(urlTopic)) {
			setActiveCategory(urlTopic as NewsFilter);
		}
	}, [searchParams]);

	const [items, setItems] = useState<NewsItem[]>(snapshotNews);
	const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE);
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

	const handleCategoryChange = (category: NewsFilter) => {
		setActiveCategory(category);
		setSearchParams(
			prev => {
				const next = new URLSearchParams(prev);
				if (category === "All") next.delete("topic");
				else next.set("topic", category);
				return next;
			},
			{ replace: true, preventScrollReset: true },
		);
		setVisibleCount(INITIAL_VISIBLE);
	};

	const visibleItems = filtered.slice(0, visibleCount);
	const featured = visibleItems[0] ?? null;
	const rest = visibleItems.slice(1);
	const hasMore = visibleCount < filtered.length;
	const remaining = Math.max(0, filtered.length - visibleItems.length);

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

			<section className="container mx-auto mt-6 w-11/12 pb-8 md:mt-10 md:pb-12">
				<div className="mb-8 space-y-4">
					<AnimatedText
						el="h1"
						text={["Ecosystem news"]}
						once
						className="text-2xl font-semibold leading-tight text-[#1F1F1F] dark:text-white sm:text-4xl md:text-5xl"
					/>

					<p className="max-w-3xl text-sm leading-relaxed text-[#525252] dark:text-[#BDBDBD] sm:text-base md:text-lg">
						Curated headlines across blockchain, stablecoins, AI, technology,
						and finance from open feeds.
					</p>

					<div className="flex flex-wrap items-center justify-between gap-3 pt-1">
						<div
							role="tablist"
							aria-label="Filter news by topic"
							className="flex flex-wrap gap-2"
						>
							{CATEGORIES.map(category => {
								const isActive = activeCategory === category;
								return (
									<button
										key={category}
										type="button"
										role="tab"
										aria-selected={isActive}
										onClick={() => handleCategoryChange(category)}
										className={cn(
											"inline-flex items-center rounded-full border px-4 py-1.5 text-xs font-medium transition-colors sm:text-sm",
											isActive
												? "border-[#0C6E5F] bg-[#0C6E5F] text-white dark:border-[#4FD1B5] dark:bg-[#0C6E5F]"
												: "border-[#E5E5E5] bg-white text-[#525252] hover:border-[#0C6E5F] hover:text-[#0C6E5F] dark:border-[#262626] dark:bg-[#111111] dark:text-[#BDBDBD] dark:hover:border-[#4FD1B5] dark:hover:text-[#4FD1B5]",
										)}
									>
										{category}
									</button>
								);
							})}
						</div>
						{isRefreshing && (
							<span className="text-xs text-[#757575] dark:text-[#8E8E8E]">
								Updating feeds...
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
							<NewsCover
								image={featured.image}
								title={featured.title}
								source={featured.source}
								category={featured.category}
								eager
								wrapperClassName="aspect-video w-full rounded-xl md:col-span-6 md:h-full md:aspect-auto"
							/>
							<div className="flex flex-col justify-center space-y-3 md:col-span-6">
								<div className="flex flex-wrap items-center gap-3 text-xs">
									<span className="font-medium text-[#0C6E5F] dark:text-[#4FD1B5]">
										{featured.category}
									</span>
									<span className="text-[#525252] dark:text-[#BDBDBD]">
										{featured.source}
									</span>
									<span className="text-[#757575] dark:text-[#8E8E8E]">
										{formatDate(featured.pubDate)}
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
									Read full story &rarr;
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
							<NewsCover
								image={article.image}
								title={article.title}
								source={article.source}
								category={article.category}
								wrapperClassName="aspect-[16/9] w-full"
							/>
							<div className="flex flex-1 flex-col justify-between p-5">
								<div className="space-y-2">
									<div className="flex items-center justify-between gap-2 text-xs">
										<span className="font-medium text-[#0C6E5F] dark:text-[#4FD1B5]">
											{article.category}
										</span>
										<span className="text-[#757575] dark:text-[#8E8E8E]">
											{formatDate(article.pubDate)}
										</span>
									</div>
									<h3 className="line-clamp-2 text-base font-semibold leading-snug text-[#1F1F1F] transition-colors group-hover:text-[#0C6E5F] dark:text-white dark:group-hover:text-[#4FD1B5]">
										{article.title}
									</h3>
									{article.summary && (
										<p className="line-clamp-2 text-xs leading-relaxed text-[#525252] dark:text-[#BDBDBD] sm:text-sm">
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

				{filtered.length > INITIAL_VISIBLE && (
					<div className="mt-8 flex justify-center">
						{hasMore ? (
							<button
								type="button"
								onClick={() => setVisibleCount(prev => prev + LOAD_MORE_STEP)}
								className="inline-flex w-full items-center justify-center rounded-full border border-[#D4D4D4] px-6 py-2.5 text-sm font-medium text-[#1F1F1F] transition-colors hover:border-[#0C6E5F] hover:text-[#0C6E5F] dark:border-[#333333] dark:text-white dark:hover:border-[#4FD1B5] dark:hover:text-[#4FD1B5] sm:w-auto"
							>
								Show more news ({remaining} more)
							</button>
						) : (
							<button
								type="button"
								onClick={() => setVisibleCount(INITIAL_VISIBLE)}
								className="inline-flex items-center justify-center rounded-full border border-[#DCDCDC] px-5 py-2 text-xs font-medium text-[#525252] transition-colors hover:border-[#0C6E5F] hover:text-[#0C6E5F] dark:border-[#2E2E2E] dark:text-[#BDBDBD] dark:hover:border-[#4FD1B5] dark:hover:text-[#4FD1B5]"
							>
								Show fewer
							</button>
						)}
					</div>
				)}
			</section>
		</>
	);
}
