import { AnimatedText } from "../components/animated-text";
import BlogHighlights from "../components/BlogHighlights";
import JsonLd from "../components/JsonLd";
import Seo from "../components/Seo";
import blogFeed from "../data/blog-feed.json";
import Layout from "../layout";
import { blogListSchema, breadcrumbSchema } from "../lib/schema";
import { NEWSLETTER_URL } from "../lib/site";

export default function Blog() {
	return (
		<Layout>
			<Seo
				title="Web3 Afrika Blog — Web3 & Blockchain Insights for Africa"
				description="Tutorials, guides, and insights on Web3, blockchain, and smart-contract development from the Web3 Afrika community."
				path="/blog"
			/>
			<JsonLd
				data={[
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
						text={["Learning the Decentralized", "Future One Step at A Time"]}
						once
						className="max-w-xs text-2xl font-semibold text-[#1F1F1F] dark:text-white md:max-w-3xl md:text-5xl"
					/>
				</div>

				<div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#ECECEC] bg-[#FAFAFA] p-6 dark:border-[#222222] dark:bg-[#0D0D0D] md:flex-row md:items-center">
					<div className="space-y-1">
						<p className="text-xs font-medium uppercase tracking-wider text-[#0C6E5F] dark:text-[#4FD1B5]">
							Web3 Afrika Newsletter
						</p>
						<p className="max-w-2xl text-sm text-[#525252] dark:text-[#C4C4C4] md:text-base">
							Join thousands of African Web3 builders subscribed to our Substack
							newsletter for curated ecosystem updates, hackathons, grants, and
							opportunities.
						</p>
					</div>
					<a
						href={NEWSLETTER_URL}
						target="_blank"
						rel="noopener noreferrer"
						className="inline-flex w-fit shrink-0 items-center justify-center rounded-full bg-[#0C6E5F] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0A5A4E]"
					>
						Subscribe on Substack
					</a>
				</div>
			</section>
			<BlogHighlights noDescription />
		</Layout>
	);
}
