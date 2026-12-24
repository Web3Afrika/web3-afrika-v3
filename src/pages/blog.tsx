import { AnimatedText } from "../components/animated-text";
import BlogHighlights from "../components/BlogHighlights";
import JsonLd from "../components/JsonLd";
import Seo from "../components/Seo";
import blogFeed from "../data/blog-feed.json";
import newsletterFeed from "../data/newsletter-feed.json";
import { blogListSchema, breadcrumbSchema, webPageSchema } from "../lib/schema";
import { NEWSLETTER_URL } from "../lib/site";
import { formatDate } from "../util";

const latestIssues = newsletterFeed.items.slice(0, 3);
const BLOG_TITLE = "Web3 Afrika Blog & Newsletter | Web3 Guides for Africa";
const BLOG_DESCRIPTION =
	"Read Web3 Afrika tutorials, Solidity guides, and Substack newsletter issues empowering blockchain builders across Africa.";

export default function Blog() {
	return (
		<>
			<Seo
				title={BLOG_TITLE}
				description={BLOG_DESCRIPTION}
				path="/blog"
				category="editorial"
			/>
			<JsonLd
				data={[
					webPageSchema({
						type: "CollectionPage",
						title: BLOG_TITLE,
						description: BLOG_DESCRIPTION,
						path: "/blog",
					}),
					blogListSchema(blogFeed.items),
					breadcrumbSchema([
						{ name: "Home", path: "/" },
						{ name: "Blog", path: "/blog" },
					]),
				]}
			/>
			<section className="container mx-auto mt-6 w-11/12 space-y-6 transition-all duration-300 md:mt-20">
				<div className="text-start">
					<AnimatedText
						el="h1"
						text={["Learning the Decentralized", "Future One Step at a Time"]}
						once
						className="text-2xl font-semibold leading-tight text-[#1F1F1F] dark:text-white sm:text-4xl md:max-w-3xl md:text-5xl"
					/>
				</div>

				<div className="space-y-6 rounded-2xl border border-[#ECECEC] bg-[#FAFAFA] p-6 dark:border-[#222222] dark:bg-[#0D0D0D] md:p-8">
					<div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
						<div className="space-y-1">
							<p className="text-xs font-medium uppercase tracking-wider text-[#0C6E5F] dark:text-[#4FD1B5]">
								Web3 Afrika Newsletter
							</p>
							<p className="max-w-2xl text-sm text-[#525252] dark:text-[#C4C4C4] md:text-base">
								Join thousands of African Web3 builders subscribed to our
								Substack newsletter for curated ecosystem updates, hackathons,
								grants, and opportunities.
							</p>
						</div>
						<a
							href={NEWSLETTER_URL}
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex w-full shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-[#0C6E5F] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0A5A4E] sm:w-fit"
						>
							Subscribe on Substack
						</a>
					</div>

					{latestIssues.length > 0 && (
						<div className="grid grid-cols-1 gap-4 md:grid-cols-3">
							{latestIssues.map(issue => (
								<a
									key={issue.link}
									href={issue.link}
									target="_blank"
									rel="noopener noreferrer"
									className="group flex flex-col justify-between rounded-xl border border-[#E8E8E8] bg-white p-4 transition-colors hover:border-[#0C6E5F] dark:border-[#1E1E1E] dark:bg-[#121212] dark:hover:border-[#4FD1B5]"
								>
									<div className="space-y-2">
										<span className="block text-xs text-[#666666] dark:text-[#9E9E9E]">
											{formatDate(issue.pubDate)}
										</span>
										<h2 className="line-clamp-2 text-sm font-semibold text-[#1F1F1F] transition-colors group-hover:text-[#0C6E5F] dark:text-white dark:group-hover:text-[#4FD1B5] md:text-base">
											{issue.title}
										</h2>
										{issue.description && (
											<p className="line-clamp-2 text-xs text-[#525252] dark:text-[#BDBDBD]">
												{issue.description}
											</p>
										)}
									</div>
									<span className="mt-4 inline-block text-xs font-medium text-[#0C6E5F] dark:text-[#4FD1B5]">
										Read Issue &rarr;
									</span>
								</a>
							))}
						</div>
					)}
				</div>
			</section>
			<BlogHighlights noDescription />
		</>
	);
}
