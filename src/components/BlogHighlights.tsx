import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import blogFeed from "../data/blog-feed.json"; // Build-time RSS snapshot (SSR/SEO)
import { NEWSLETTER_URL } from "../lib/site";
import { cn, formatDate } from "../util"; // Assuming cn and formatDate are in util.ts
import { AnimatedText } from "./animated-text"; // Assuming AnimatedText component
import { FadeIn, FadeInStagger } from "./FadeIn"; // Assuming FadeIn/FadeInStagger components
import { ChevronRight } from "./icons"; // Assuming ChevronRight icon component
import { SkeletonImage } from "./SkeletonImage";

interface RSSItem {
	id: string;
	title: string;
	link: string;
	date: string;
	content: string;
	author?: string;
	imageUrl?: string;
}

// Posts captured at build time (scripts/fetch-blog-feed.mjs). These are rendered
// into the prerendered HTML so crawlers and AI bots see real blog content; the
// client-side fetch below then refreshes them with the latest.
const snapshotArticles: RSSItem[] = blogFeed.items.map(item => ({
	id: item.link,
	title: item.title,
	link: item.link,
	date: item.pubDate,
	content: item.description,
	author: item.author || "Web3 Afrika",
	imageUrl: item.image || undefined,
}));

// The site's RSS API currently returns posts without cover images, so fall back
// to the build-time snapshot's images (pulled directly from Hashnode) keyed by
// post link.
const snapshotImageByLink = new Map(
	snapshotArticles
		.filter(a => a.imageUrl)
		.map(a => [a.link, a.imageUrl as string]),
);

const INITIAL_BLOG_COUNT = 7;
const BLOG_LOAD_STEP = 6;

const BlogHighlights = ({
	noDescription,
	partial,
}: {
	noDescription?: boolean;
	partial?: boolean;
}) => {
	const [articles, setArticles] = useState<RSSItem[]>(snapshotArticles);
	const [visibleCount, setVisibleCount] = useState(INITIAL_BLOG_COUNT);
	const [isLoading, setIsLoading] = useState(snapshotArticles.length === 0);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		async function fetchRSS() {
			// Keep showing the snapshot while refreshing; only spin if we have
			// nothing to show yet.
			setError(null);

			const apiUrl = "/api/rss";

			try {
				const response = await fetch(apiUrl, {
					headers: {
						Accept: "application/json",
					},
					signal: AbortSignal.timeout(15000),
				});

				if (!response.ok) {
					let errorData;
					try {
						errorData = await response.json();
					} catch {
						errorData = { message: response.statusText };
					}
					throw new Error(
						`API route error! Status: ${response.status}. Message: ${errorData.message || "Unknown API error"}`,
					);
				}

				const fetched: RSSItem[] = await response.json();

				if (fetched.length > 0) {
					// Backfill cover images from the snapshot when the API omits them.
					const withImages = fetched.map(a => ({
						...a,
						imageUrl: a.imageUrl || snapshotImageByLink.get(a.link),
					}));
					setArticles(withImages);
				} else if (snapshotArticles.length === 0) {
					setError("No articles found in the RSS feed.");
				}
			} catch (error) {
				console.error(`Error fetching or parsing RSS via API route: ${error}`); // Keep error log for fetch failures
				// Only surface an error if we have no snapshot to fall back on.
				if (snapshotArticles.length === 0) {
					setError(
						error instanceof Error ? error.message : "Failed to fetch RSS feed",
					);
				}
			} finally {
				setIsLoading(false);
			}
		}

		fetchRSS();
	}, []);

	// Show empty skeleton frames while articles load so layout stays instant and smooth
	if (isLoading) {
		return (
			<section
				aria-busy="true"
				aria-label="Loading blog articles"
				className={cn(
					"container mx-auto w-11/12",
					noDescription ? "pb-8 pt-6 md:pb-12 md:pt-8" : "py-8 md:py-12",
				)}
			>
				{!noDescription && (
					<div className="mb-8 space-y-3 text-start">
						<div className="h-8 w-64 animate-pulse rounded-lg bg-[#EAEAEA] dark:bg-[#1A1A1A]" />
						<div className="h-4 w-full max-w-xl animate-pulse rounded bg-[#EAEAEA] dark:bg-[#1A1A1A]" />
					</div>
				)}
				<div className="grid gap-6 md:gap-8">
					<div className="grid grid-cols-1 gap-6 rounded-lg bg-[#FAFAFA] p-6 dark:bg-[#121212] md:grid-cols-9 md:gap-8 md:p-8">
						<div className="aspect-video animate-pulse rounded-lg bg-[#EAEAEA] dark:bg-[#1C1C1C] md:col-span-5" />
						<div className="flex flex-col justify-center space-y-3 md:col-span-4">
							<div className="h-4 w-24 animate-pulse rounded bg-[#EAEAEA] dark:bg-[#1C1C1C]" />
							<div className="h-6 w-5/6 animate-pulse rounded bg-[#EAEAEA] dark:bg-[#1C1C1C]" />
							<div className="h-4 w-full animate-pulse rounded bg-[#EAEAEA] dark:bg-[#1C1C1C]" />
							<div className="h-4 w-4/5 animate-pulse rounded bg-[#EAEAEA] dark:bg-[#1C1C1C]" />
							<div className="mt-2 h-9 w-32 animate-pulse rounded-full bg-[#EAEAEA] dark:bg-[#1C1C1C]" />
						</div>
					</div>
					<div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
						{[0, 1].map(idx => (
							<div
								key={idx}
								className="space-y-3 rounded-lg bg-[#FAFAFA] p-6 dark:bg-[#121212] md:p-8"
							>
								<div className="aspect-video animate-pulse rounded-lg bg-[#EAEAEA] dark:bg-[#1C1C1C]" />
								<div className="h-4 w-24 animate-pulse rounded bg-[#EAEAEA] dark:bg-[#1C1C1C]" />
								<div className="h-5 w-4/5 animate-pulse rounded bg-[#EAEAEA] dark:bg-[#1C1C1C]" />
								<div className="h-4 w-full animate-pulse rounded bg-[#EAEAEA] dark:bg-[#1C1C1C]" />
							</div>
						))}
					</div>
				</div>
			</section>
		);
	}

	// Show error state
	if (error) {
		return (
			<section className="container mx-auto w-11/12 py-8">
				{!noDescription && (
					<div className="mb-8 text-start">
						<AnimatedText
							text={["Insights and Updates"]}
							once
							className="text-4xl font-semibold text-[#292929] dark:text-white"
						/>
						<p className="mt-4 max-w-3xl text-xl text-[#9E9E9E]">
							Stay informed with the latest news, trends, and stories shaping
							Web3 innovation across Africa and the diaspora.
						</p>
						<Link
							to="/blog"
							className="mt-4 inline-flex items-center gap-2 text-[#141414] transition-colors hover:text-[#0C6E5F] dark:text-white dark:hover:text-[#469F92]"
						>
							<span>Enter Blog</span>
							<ChevronRight className="h-5 w-5" />
						</Link>
					</div>
				)}
				<div className="space-y-4 rounded-lg bg-red-50 p-6 py-16 text-center dark:bg-red-900/20">
					<p className="text-lg text-red-600 dark:text-red-400">
						Unable to load articles
					</p>
					<p className="text-gray-600 dark:text-gray-400">
						<span>Please try again later or </span>{" "}
						<a
							href="https://blog.web3afrika.com"
							target="_blank"
							rel="noopener noreferrer"
							className="underline"
						>
							check the blog
						</a>{" "}
						<span>directly.</span>
					</p>
				</div>
			</section>
		);
	}

	// Show empty state
	if (!articles.length) {
		return (
			<section className="w-11/11 container mx-auto py-8">
				{!noDescription && (
					<div className="mb-8 text-start">
						<AnimatedText
							text={["Insights and Updates"]}
							once
							className="text-4xl font-semibold text-[#292929] dark:text-white"
						/>
						<p className="mt-4 max-w-3xl text-xl text-[#9E9E9E]">
							Stay informed with the latest news, trends, and stories shaping
							Web3 innovation across Africa and the diaspora.
						</p>
						<Link
							to="/blog"
							className="mt-4 inline-flex items-center gap-2 text-[#141414] transition-colors hover:text-[#0C6E5F] dark:text-white dark:hover:text-[#469F92]"
						>
							<span>Enter Blog</span>
							<ChevronRight className="h-5 w-5" />{" "}
						</Link>
					</div>
				)}
				<div className="rounded-lg bg-[#FAFAFA] p-6 text-center dark:bg-[#121212]">
					<p className="text-[#9E9E9E]">No recent articles found.</p>
					<Link
						to="/blog" // Link to the full blog page
						className="mt-4 inline-block text-[#0C6E5F] hover:underline"
					>
						Visit the Blog
					</Link>
				</div>
			</section>
		);
	}

	// --- Render Articles ---
	const displayArticles = partial
		? articles.slice(0, 3)
		: articles.slice(0, visibleCount);
	const featuredArticle =
		displayArticles.length > 0 ? displayArticles[0] : null;
	const otherArticles = displayArticles.slice(1);
	const hasMoreBlog = !partial && visibleCount < articles.length;
	const remainingBlog = Math.max(0, articles.length - displayArticles.length);

	return (
		<section
			className={cn(
				"container mx-auto w-11/12",
				noDescription ? "pb-8 pt-6 md:pb-12 md:pt-8" : "py-8 md:py-12",
			)}
		>
			{!noDescription && (
				<div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
					<div>
						<AnimatedText
							el="h2"
							text={["Blog and newsletter"]}
							once
							className="text-2xl font-semibold text-[#1F1F1F] dark:text-white sm:text-3xl md:text-4xl"
						/>
						<p className="mt-1.5 text-sm leading-relaxed text-[#525252] dark:text-[#BDBDBD] sm:text-base">
							Stories, tutorials, and Web3 updates from Africa and the diaspora.
						</p>
					</div>
					<div className="flex flex-wrap items-center gap-3 sm:gap-4">
						<Link
							to="/blog"
							className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-medium text-[#0C6E5F] transition-colors hover:underline dark:text-[#4FD1B5]"
						>
							<span>Read all articles</span>
							<ChevronRight className="size-4" />
						</Link>
						<a
							href={NEWSLETTER_URL}
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex items-center justify-center whitespace-nowrap rounded-full border border-[#D4D4D4] px-4 py-2 text-sm font-medium text-[#1F1F1F] transition-colors hover:border-[#0C6E5F] hover:text-[#0C6E5F] dark:border-[#333333] dark:text-white dark:hover:border-[#4FD1B5] dark:hover:text-[#4FD1B5]"
						>
							Read newsletter &rarr;
						</a>
					</div>
				</div>
			)}

			<FadeInStagger className="grid gap-6 md:gap-8">
				{featuredArticle && (
					<FadeIn className="md:col-span-3">
						<a
							target="_blank"
							rel="noopener noreferrer"
							href={featuredArticle.link}
							className="group grid grid-cols-1 gap-5 rounded-xl border border-[#ECECEC] bg-[#FAFAFA] p-5 transition-colors hover:border-[#0C6E5F] dark:border-[#222222] dark:bg-[#121212] dark:hover:border-[#4FD1B5] md:grid-cols-9 md:gap-8 md:p-7"
						>
							<SkeletonImage
								src={featuredArticle.imageUrl || "/og-image-v4.jpg"}
								fallbackSrc="/og-image-v4.jpg"
								alt={featuredArticle.title}
								wrapperClassName="aspect-video w-full rounded-lg md:col-span-5 md:h-full md:aspect-auto"
								className="h-full w-full object-cover"
							/>
							<div className="flex flex-col justify-center md:col-span-4">
								<span className="mb-2 text-xs text-[#757575] dark:text-[#9E9E9E] sm:text-sm">
									{formatDate(featuredArticle.date)}
								</span>
								<h3 className="mb-2.5 text-xl font-semibold leading-tight text-[#1F1F1F] transition-colors group-hover:text-[#0C6E5F] dark:text-white dark:group-hover:text-[#4FD1B5] md:text-2xl">
									{featuredArticle.title}
								</h3>
								<p
									className={cn(
										"mb-3 text-sm text-[#525252] dark:text-[#BDBDBD]",
										partial ? "line-clamp-2" : "line-clamp-3",
									)}
								>
									{featuredArticle.content}
								</p>
								<span className="mb-4 block text-xs text-[#757575] dark:text-[#9E9E9E] sm:text-sm">
									By {featuredArticle.author}
								</span>
								<span className="inline-flex w-fit items-center gap-1 text-sm font-medium text-[#0C6E5F] dark:text-[#4FD1B5]">
									<span>Read article</span>
									<span aria-hidden="true">&rarr;</span>
								</span>
							</div>
						</a>
					</FadeIn>
				)}
				{otherArticles.length > 0 && (
					<div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:col-span-3 md:gap-6">
						{otherArticles.map(article => (
							<FadeIn key={article.id}>
								<a
									target="_blank"
									rel="noopener noreferrer"
									href={article.link}
									className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#ECECEC] bg-[#FAFAFA] p-5 transition-colors hover:border-[#0C6E5F] dark:border-[#222222] dark:bg-[#121212] dark:hover:border-[#4FD1B5] md:p-6"
								>
									<SkeletonImage
										src={article.imageUrl || "/og-image-v4.jpg"}
										fallbackSrc="/og-image-v4.jpg"
										alt={article.title}
										wrapperClassName={cn("mb-4 aspect-video w-full rounded-lg")}
										className="h-full w-full object-cover"
									/>

									<span className="mb-1.5 text-xs text-[#757575] dark:text-[#9E9E9E] sm:text-sm">
										{formatDate(article.date)}
									</span>

									<div className="flex flex-grow flex-col">
										<div className="flex-grow">
											<h3 className="mb-2 line-clamp-3 text-lg font-semibold leading-tight text-[#1F1F1F] transition-colors group-hover:text-[#0C6E5F] dark:text-white dark:group-hover:text-[#4FD1B5] md:text-xl">
												{article.title}
											</h3>
											{!partial && (
												<p className="mb-3 line-clamp-2 text-xs text-[#525252] dark:text-[#BDBDBD] md:text-sm">
													{article.content}
												</p>
											)}
										</div>

										<div className="mt-4 flex items-center justify-between border-t border-[#EAEAEA] pt-3 text-xs dark:border-[#1E1E1E]">
											<span className="text-[#525252] dark:text-[#9E9E9E]">
												By {article.author}
											</span>
											<span className="font-medium text-[#0C6E5F] dark:text-[#4FD1B5]">
												Read article &rarr;
											</span>
										</div>
									</div>
								</a>
							</FadeIn>
						))}
					</div>
				)}
			</FadeInStagger>

			{!partial && articles.length > INITIAL_BLOG_COUNT && (
				<div className="mt-8 flex justify-center">
					{hasMoreBlog ? (
						<button
							type="button"
							onClick={() => setVisibleCount(prev => prev + BLOG_LOAD_STEP)}
							className="inline-flex w-full items-center justify-center rounded-full border border-[#D4D4D4] px-6 py-2.5 text-sm font-medium text-[#1F1F1F] transition-colors hover:border-[#0C6E5F] hover:text-[#0C6E5F] dark:border-[#333333] dark:text-white dark:hover:border-[#4FD1B5] dark:hover:text-[#4FD1B5] sm:w-auto"
						>
							Show more articles ({remainingBlog} left)
						</button>
					) : (
						<button
							type="button"
							onClick={() => setVisibleCount(INITIAL_BLOG_COUNT)}
							className="inline-flex items-center justify-center rounded-full border border-[#DCDCDC] px-5 py-2 text-xs font-medium text-[#525252] transition-colors hover:border-[#0C6E5F] hover:text-[#0C6E5F] dark:border-[#2E2E2E] dark:text-[#BDBDBD] dark:hover:border-[#4FD1B5] dark:hover:text-[#4FD1B5]"
						>
							Show fewer
						</button>
					)}
				</div>
			)}
		</section>
	);
};

export default BlogHighlights;
