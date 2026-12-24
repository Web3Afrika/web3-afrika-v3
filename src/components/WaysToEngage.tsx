import { Link } from "react-router-dom";
import { DISCORD_URL } from "../lib/site";
import CollabButton from "./CollabButton";
import DonateButton from "./DonateButton";
import { FadeIn, FadeInStagger } from "./FadeIn";

/**
 * Audience router placed directly after the Hero & Impact Stats so first-time
 * visitors immediately see their path whether they want to join as a builder,
 * partner on events, sponsor programs, or donate to African public goods.
 */
const WaysToEngage = () => {
	return (
		<section
			aria-labelledby="ways-to-engage-heading"
			className="container mx-auto w-11/12 py-10 md:py-16"
		>
			<FadeIn className="mb-8 max-w-3xl">
				<p className="mb-2 text-sm font-medium text-[#0C6E5F] dark:text-[#4FD1B5]">
					Start Your Journey with Web3 Afrika
				</p>
				<h2
					id="ways-to-engage-heading"
					className="text-2xl font-semibold text-[#1F1F1F] dark:text-white sm:text-3xl md:text-4xl"
				>
					How You Can Build, Partner, or Support Us
				</h2>
				<p className="mt-2.5 text-sm leading-relaxed text-[#525252] dark:text-[#BDBDBD] sm:text-base">
					Whether you are an African developer ready to ship, a protocol team
					launching regional events, a brand sponsoring education, or a public
					goods donor, pick your path below.
				</p>
			</FadeIn>

			<FadeInStagger className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
				{/* 1. Join the Community */}
				<FadeIn className="flex h-full flex-col justify-between rounded-2xl border border-[#ECECEC] bg-[#FAFAFA] p-6 transition-colors hover:border-[#0C6E5F] dark:border-[#222222] dark:bg-[#111111] dark:hover:border-[#4FD1B5]">
					<div className="space-y-3">
						<span className="inline-flex w-fit items-center rounded-full border border-[#0C6E5F]/30 bg-[#0C6E5F]/10 px-3 py-1 text-xs font-semibold text-[#0C6E5F] dark:border-[#4FD1B5]/30 dark:bg-[#4FD1B5]/10 dark:text-[#4FD1B5]">
							For Builders &amp; Creators
						</span>
						<h3 className="text-lg font-semibold text-[#1F1F1F] dark:text-white">
							Join the Community
						</h3>
						<p className="text-sm leading-relaxed text-[#525252] dark:text-[#BDBDBD]">
							Get free Solidity and Web3 training, daily code support,
							mentorship, hackathons, bounties, and global job leads alongside
							12,500+ African builders.
						</p>
					</div>
					<div className="mt-6 space-y-2.5 pt-2">
						<a
							href={DISCORD_URL}
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex w-full items-center justify-center whitespace-nowrap rounded-full border border-transparent bg-[#0C6E5F] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0A5A4E]"
						>
							Join Discord Free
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
				<FadeIn className="flex h-full flex-col justify-between rounded-2xl border border-[#ECECEC] bg-[#FAFAFA] p-6 transition-colors hover:border-[#EE3C22] dark:border-[#222222] dark:bg-[#111111] dark:hover:border-[#FF4D33]">
					<div className="space-y-3">
						<span className="inline-flex w-fit items-center rounded-full border border-[#E4212A]/30 bg-[#E4212A]/10 px-3 py-1 text-xs font-semibold text-[#C81B23] dark:border-[#FF5B62]/35 dark:bg-[#E4212A]/15 dark:text-[#FF7A80]">
							For Protocols &amp; Ecosystems
						</span>
						<h3 className="text-lg font-semibold text-[#1F1F1F] dark:text-white">
							Partner on Events
						</h3>
						<p className="text-sm leading-relaxed text-[#525252] dark:text-[#BDBDBD]">
							Co-host high-energy developer blitzes, hackathons, technical
							workshops, X Spaces, and campus activations directly with 2,100+
							active African developers.
						</p>
					</div>
					<div className="mt-6 space-y-2.5 pt-2">
						<CollabButton
							label="Partner on an Event"
							className="w-full px-5 py-2.5 shadow-none"
						/>
						<a
							href="/workshop-interest"
							target="_blank"
							rel="noopener noreferrer"
							className="block text-center text-xs font-medium text-[#525252] transition-colors hover:text-[#0C6E5F] dark:text-[#A8A8A8] dark:hover:text-[#4FD1B5]"
						>
							Submit a workshop proposal &rarr;
						</a>
					</div>
				</FadeIn>

				{/* 3. Sponsor Programs & Scholarships */}
				<FadeIn className="flex h-full flex-col justify-between rounded-2xl border border-[#ECECEC] bg-[#FAFAFA] p-6 transition-colors hover:border-[#EB9122] dark:border-[#222222] dark:bg-[#111111] dark:hover:border-[#F6B254]">
					<div className="space-y-3">
						<span className="inline-flex w-fit items-center rounded-full border border-[#EB9122]/35 bg-[#EB9122]/10 px-3 py-1 text-xs font-semibold text-[#B86A08] dark:border-[#EB9122]/35 dark:bg-[#EB9122]/15 dark:text-[#F6B254]">
							For Sponsors &amp; Grants
						</span>
						<h3 className="text-lg font-semibold text-[#1F1F1F] dark:text-white">
							Sponsor Programs
						</h3>
						<p className="text-sm leading-relaxed text-[#525252] dark:text-[#BDBDBD]">
							Fund flagship hackathons, developer fellowships, scholarships, and
							regional builder tracks through our registered non-profit arm with
							transparent impact reporting.
						</p>
					</div>
					<div className="mt-6 space-y-2.5 pt-2">
						<CollabButton
							label="Sponsor a Program"
							className="w-full border-[#B86A08] px-5 py-2.5 text-[#B86A08] shadow-none hover:bg-[#B86A08] hover:text-white dark:border-[#F6B254] dark:text-[#F6B254] dark:hover:bg-[#F6B254] dark:hover:text-black"
						/>
						<Link
							to="/about"
							className="block text-center text-xs font-medium text-[#525252] transition-colors hover:text-[#0C6E5F] dark:text-[#A8A8A8] dark:hover:text-[#4FD1B5]"
						>
							Explore our NGO track record &rarr;
						</Link>
					</div>
				</FadeIn>

				{/* 4. Donate to African Public Goods */}
				<FadeIn className="flex h-full flex-col justify-between rounded-2xl border border-[#ECECEC] bg-[#FAFAFA] p-6 transition-colors hover:border-[#0C6E5F] dark:border-[#222222] dark:bg-[#111111] dark:hover:border-[#4FD1B5]">
					<div className="space-y-3">
						<span className="inline-flex w-fit items-center rounded-full border border-[#0E7490]/30 bg-[#0E7490]/10 px-3 py-1 text-xs font-semibold text-[#0E7490] dark:border-[#38BDF8]/35 dark:bg-[#0E7490]/20 dark:text-[#38BDF8]">
							For Public Goods Supporters
						</span>
						<h3 className="text-lg font-semibold text-[#1F1F1F] dark:text-white">
							Donate to the Mission
						</h3>
						<p className="text-sm leading-relaxed text-[#525252] dark:text-[#BDBDBD]">
							Help keep Web3 education, workshops, and community access 100%
							free across Africa via transparent on-chain donations on Ethereum,
							Arbitrum, Optimism, and Scroll.
						</p>
					</div>
					<div className="mt-6 space-y-2.5 pt-2">
						<DonateButton
							label="Donate Now"
							className="w-full px-5 py-2.5 text-sm shadow-none sm:w-full sm:px-5 sm:py-2.5 sm:text-sm"
						/>
						<span className="block text-center text-xs text-[#757575] dark:text-[#8E8E8E]">
							Transparent on-chain giving
						</span>
					</div>
				</FadeIn>
			</FadeInStagger>
		</section>
	);
};

export default WaysToEngage;
