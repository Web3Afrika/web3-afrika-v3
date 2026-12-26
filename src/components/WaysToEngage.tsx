import { Link } from "react-router-dom";
import { DISCORD_URL } from "../lib/site";
import CollabButton from "./CollabButton";
import DonateButton from "./DonateButton";
import { FadeIn, FadeInStagger } from "./FadeIn";

/**
 * Four direct entry points for builders, event partners, sponsors, and donors.
 * Follows restrained hierarchy: one filled primary action, neutral secondary
 * actions, zero decorative pills or eyebrow labels.
 */
const WaysToEngage = () => {
	return (
		<section
			aria-labelledby="ways-to-engage-heading"
			className="container mx-auto w-11/12 py-8 md:py-12"
		>
			<FadeIn className="mb-6">
				<h2
					id="ways-to-engage-heading"
					className="text-2xl font-semibold text-[#1F1F1F] dark:text-white sm:text-3xl md:text-4xl"
				>
					Get involved
				</h2>
			</FadeIn>

			<FadeInStagger className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
				{/* 1. Join the Community (single primary filled CTA) */}
				<FadeIn className="flex h-full flex-col justify-between rounded-2xl border border-[#ECECEC] bg-[#FAFAFA] p-5 transition-colors hover:border-[#0C6E5F] dark:border-[#222222] dark:bg-[#111111] dark:hover:border-[#4FD1B5]">
					<div className="space-y-2">
						<h3 className="text-lg font-semibold text-[#1F1F1F] dark:text-white">
							Join the community
						</h3>
						<p className="text-sm leading-relaxed text-[#525252] dark:text-[#BDBDBD]">
							Free Web3 training, mentorship, bounties, and global jobs with
							African builders.
						</p>
					</div>
					<div className="mt-5 space-y-2.5 pt-1">
						<a
							href={DISCORD_URL}
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex w-full items-center justify-center whitespace-nowrap rounded-full border border-transparent bg-[#0C6E5F] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0A5A4E]"
						>
							Join Discord
						</a>
						<Link
							to="/events"
							className="block text-center text-xs font-medium text-[#525252] transition-colors hover:text-[#0C6E5F] dark:text-[#A8A8A8] dark:hover:text-[#4FD1B5]"
						>
							See upcoming events &rarr;
						</Link>
					</div>
				</FadeIn>

				{/* 2. Partner on Events & Workshops */}
				<FadeIn className="flex h-full flex-col justify-between rounded-2xl border border-[#ECECEC] bg-[#FAFAFA] p-5 transition-colors hover:border-[#0C6E5F] dark:border-[#222222] dark:bg-[#111111] dark:hover:border-[#4FD1B5]">
					<div className="space-y-2">
						<h3 className="text-lg font-semibold text-[#1F1F1F] dark:text-white">
							Partner on events
						</h3>
						<p className="text-sm leading-relaxed text-[#525252] dark:text-[#BDBDBD]">
							Co-host hackathons, developer blitzes, workshops, and X Spaces
							across Africa.
						</p>
					</div>
					<div className="mt-5 space-y-2.5 pt-1">
						<CollabButton
							label="Partner on an event"
							className="w-full border-[#D4D4D4] px-5 py-2.5 text-[#1F1F1F] shadow-none hover:border-[#0C6E5F] hover:bg-[#0C6E5F] hover:text-white dark:border-[#333333] dark:bg-transparent dark:text-white dark:hover:border-[#4FD1B5] dark:hover:bg-[#4FD1B5] dark:hover:text-black"
						/>
						<a
							href="/workshop-interest"
							target="_blank"
							rel="noopener noreferrer"
							className="block text-center text-xs font-medium text-[#525252] transition-colors hover:text-[#0C6E5F] dark:text-[#A8A8A8] dark:hover:text-[#4FD1B5]"
						>
							Submit a workshop &rarr;
						</a>
					</div>
				</FadeIn>

				{/* 3. Sponsor Programs & Scholarships */}
				<FadeIn className="flex h-full flex-col justify-between rounded-2xl border border-[#ECECEC] bg-[#FAFAFA] p-5 transition-colors hover:border-[#0C6E5F] dark:border-[#222222] dark:bg-[#111111] dark:hover:border-[#4FD1B5]">
					<div className="space-y-2">
						<h3 className="text-lg font-semibold text-[#1F1F1F] dark:text-white">
							Sponsor programs
						</h3>
						<p className="text-sm leading-relaxed text-[#525252] dark:text-[#BDBDBD]">
							Fund hackathons, fellowships, and builder tracks with transparent
							impact reporting.
						</p>
					</div>
					<div className="mt-5 space-y-2.5 pt-1">
						<CollabButton
							label="Sponsor a program"
							className="w-full border-[#D4D4D4] px-5 py-2.5 text-[#1F1F1F] shadow-none hover:border-[#0C6E5F] hover:bg-[#0C6E5F] hover:text-white dark:border-[#333333] dark:bg-transparent dark:text-white dark:hover:border-[#4FD1B5] dark:hover:bg-[#4FD1B5] dark:hover:text-black"
						/>
						<Link
							to="/about"
							className="block text-center text-xs font-medium text-[#525252] transition-colors hover:text-[#0C6E5F] dark:text-[#A8A8A8] dark:hover:text-[#4FD1B5]"
						>
							About our non-profit &rarr;
						</Link>
					</div>
				</FadeIn>

				{/* 4. Donate to African Public Goods */}
				<FadeIn className="flex h-full flex-col justify-between rounded-2xl border border-[#ECECEC] bg-[#FAFAFA] p-5 transition-colors hover:border-[#0C6E5F] dark:border-[#222222] dark:bg-[#111111] dark:hover:border-[#4FD1B5]">
					<div className="space-y-2">
						<h3 className="text-lg font-semibold text-[#1F1F1F] dark:text-white">
							Donate
						</h3>
						<p className="text-sm leading-relaxed text-[#525252] dark:text-[#BDBDBD]">
							Keep Web3 education free across Africa via transparent on-chain
							support.
						</p>
					</div>
					<div className="mt-5 space-y-2.5 pt-1">
						<DonateButton
							label="Donate"
							className="w-full border-[#D4D4D4] bg-transparent px-5 py-2.5 text-sm text-[#1F1F1F] shadow-none hover:border-[#0C6E5F] hover:bg-[#0C6E5F] hover:text-white dark:border-[#333333] dark:bg-transparent dark:text-white dark:hover:border-[#4FD1B5] dark:hover:bg-[#4FD1B5] dark:hover:text-black sm:w-full sm:px-5 sm:py-2.5 sm:text-sm"
						/>
						<span className="block text-center text-xs text-[#757575] dark:text-[#8E8E8E]">
							Ethereum, Arbitrum, Optimism, Scroll
						</span>
					</div>
				</FadeIn>
			</FadeInStagger>
		</section>
	);
};

export default WaysToEngage;
