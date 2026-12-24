import { useState } from "react";
import { partnershipHighlights, pressMentions } from "../data/press";
import { cn } from "../util";
import CollabButton from "./CollabButton";
import { FadeIn, FadeInStagger } from "./FadeIn";

const INITIAL_PRESS = 3;
const INITIAL_PARTNERSHIPS = 3;

/**
 * Third-party press coverage, community partnership proof, and NGO credibility
 * showcase. Builds trust with grant committees, protocol partners, and sponsors.
 */
const PressAndMedia = ({
	showPartnerships = false,
	compact = false,
}: {
	showPartnerships?: boolean;
	compact?: boolean;
}) => {
	const [showAllPress, setShowAllPress] = useState(false);
	const [showAllPartnerships, setShowAllPartnerships] = useState(false);

	const visiblePress = showAllPress
		? pressMentions
		: pressMentions.slice(0, INITIAL_PRESS);
	const visiblePartnerships = showAllPartnerships
		? partnershipHighlights
		: partnershipHighlights.slice(0, INITIAL_PARTNERSHIPS);
	return (
		<section className="container mx-auto w-11/12 py-8 md:py-12">
			{/* As Featured In logo strip */}
			<div className="mb-8 rounded-2xl border border-[#ECECEC] bg-[#FAFAFA] px-5 py-6 dark:border-[#1E1E1E] dark:bg-[#0B0B0B] md:mb-10 md:px-7 md:py-7">
				<p className="mb-5 text-center text-xs font-semibold uppercase tracking-[0.18em] text-[#666666] dark:text-[#9E9E9E]">
					Recognized &amp; Featured Across Media and Ecosystems
				</p>
				<div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
					{pressMentions.map(item => (
						<a
							key={item.url}
							href={item.url}
							target="_blank"
							rel="noopener noreferrer"
							aria-label={`Read Web3 Afrika feature on ${item.publication}`}
							title={item.publication}
							className="group flex h-16 items-center justify-center rounded-xl border border-[#E8E8E8] bg-white px-4 py-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0C6E5F]/50 hover:shadow-md dark:border-[#222222] dark:bg-white dark:hover:border-[#4FD1B5]"
						>
							<img
								src={item.logo}
								alt={`${item.publication} logo`}
								loading="lazy"
								decoding="async"
								className={cn(
									"object-contain opacity-95 transition-opacity duration-200 group-hover:opacity-100",
									item.logoClassName || "h-9 w-auto max-w-[130px]",
								)}
							/>
						</a>
					))}
				</div>
			</div>

			{/* Press & Media Coverage Grid */}
			<div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
				<div>
					<p className="mb-2 text-sm font-medium text-[#0C6E5F] dark:text-[#4FD1B5]">
						Press, Media &amp; Recognition
					</p>
					<h2 className="text-2xl font-semibold text-[#1F1F1F] dark:text-white md:text-4xl">
						Trusted Impact Across Africa&apos;s Web3 Ecosystem
					</h2>
					<p className="mt-2 max-w-2xl text-sm text-[#525252] dark:text-[#BDBDBD] md:text-base">
						{compact
							? "Featured by leading tech media and global developer ecosystems."
							: "As a pan-African non-profit community operating since April 2022, our work onboarding and educating African builders has been featured by leading technology media and global developer organizations."}
					</p>
				</div>
				<div className="w-full shrink-0 sm:w-auto">
					<CollabButton fullWidthMobile />
				</div>
			</div>

			<FadeInStagger className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
				{visiblePress.map(item => (
					<FadeIn
						key={item.url}
						className="flex h-full flex-col justify-between rounded-xl border border-[#ECECEC] bg-[#FAFAFA] p-6 transition-colors hover:border-[#0C6E5F]/60 dark:border-[#222222] dark:bg-[#111111] dark:hover:border-[#4FD1B5]/50"
					>
						<div>
							<div className="mb-3 flex items-center justify-between gap-2">
								<span className="text-xs font-semibold uppercase tracking-wider text-[#0C6E5F] dark:text-[#4FD1B5]">
									{item.publication}
								</span>
								<span className="shrink-0 whitespace-nowrap rounded-full border border-[#E5E5E5] bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#525252] dark:border-[#2A2A2A] dark:bg-[#1A1A1A] dark:text-[#BDBDBD]">
									{item.category}
								</span>
							</div>
							<h3 className="text-base font-semibold leading-snug text-[#1F1F1F] dark:text-white md:text-lg">
								<a
									href={item.url}
									target="_blank"
									rel="noopener noreferrer"
									className="transition-colors hover:text-[#0C6E5F] dark:hover:text-[#4FD1B5]"
								>
									{item.title}
								</a>
							</h3>
							{!compact && (
								<p className="mt-2.5 text-sm leading-relaxed text-[#525252] dark:text-[#BDBDBD]">
									{item.summary}
								</p>
							)}
						</div>
						<a
							href={item.url}
							target="_blank"
							rel="noopener noreferrer"
							className="mt-5 inline-flex w-fit items-center gap-1 text-sm font-medium text-[#0C6E5F] hover:underline dark:text-[#4FD1B5]"
						>
							<span>Read Feature</span>
							<span aria-hidden="true">&rarr;</span>
						</a>
					</FadeIn>
				))}
			</FadeInStagger>

			{pressMentions.length > INITIAL_PRESS && (
				<div className="mt-6 flex justify-center">
					<button
						type="button"
						onClick={() => setShowAllPress(prev => !prev)}
						className="inline-flex w-full items-center justify-center rounded-full border border-[#0C6E5F] px-6 py-2.5 text-sm font-medium text-[#0C6E5F] transition-colors hover:bg-[#0C6E5F] hover:text-white dark:border-[#4FD1B5] dark:text-[#4FD1B5] dark:hover:bg-[#4FD1B5] dark:hover:text-black sm:w-auto"
					>
						{showAllPress
							? "Show Less Press"
							: `Load More Press (${pressMentions.length - INITIAL_PRESS} more)`}
					</button>
				</div>
			)}

			{/* Community & Ecosystem Partnership Proof */}
			{showPartnerships && (
				<div className="mt-10 md:mt-12">
					<div className="mb-6">
						<p className="mb-2 text-sm font-medium text-[#0C6E5F] dark:text-[#4FD1B5]">
							Proven Delivery &amp; Partnerships
						</p>
						<h3 className="text-xl font-semibold text-[#1F1F1F] dark:text-white md:text-3xl">
							Ecosystem &amp; Community Collaborations
						</h3>
						<p className="mt-2 max-w-2xl text-sm text-[#525252] dark:text-[#BDBDBD] md:text-base">
							{compact
								? "Global protocols and grassroots communities partnering with Web3 Afrika."
								: "From global blockchain foundations to grassroots African developer communities, partners trust Web3 Afrika to execute workshops, hackathons, scholarships, and regional builder programs."}
						</p>
					</div>

					<div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
						{visiblePartnerships.map(item => (
							<a
								key={item.url}
								href={item.url}
								target="_blank"
								rel="noopener noreferrer"
								className="group flex flex-col justify-between rounded-xl border border-[#ECECEC] bg-white p-5 transition-colors hover:border-[#0C6E5F] dark:border-[#222222] dark:bg-[#0C0C0C] dark:hover:border-[#4FD1B5]"
							>
								<div>
									<div className="mb-2 flex flex-wrap items-center justify-between gap-2">
										<span className="text-xs font-semibold text-[#0C6E5F] dark:text-[#4FD1B5]">
											{item.partner}
										</span>
										<span className="text-[11px] text-[#666666] dark:text-[#9E9E9E]">
											{item.role}
										</span>
									</div>
									<h4 className="text-base font-semibold text-[#1F1F1F] transition-colors group-hover:text-[#0C6E5F] dark:text-white dark:group-hover:text-[#4FD1B5]">
										{item.title}
									</h4>
									{!compact && (
										<p className="mt-1.5 text-xs leading-relaxed text-[#525252] dark:text-[#BDBDBD] md:text-sm">
											{item.summary}
										</p>
									)}
								</div>
								<span className="mt-4 inline-block text-xs font-medium text-[#0C6E5F] dark:text-[#4FD1B5]">
									View Announcement &rarr;
								</span>
							</a>
						))}
					</div>

					{partnershipHighlights.length > INITIAL_PARTNERSHIPS && (
						<div className="mt-6 flex justify-center">
							<button
								type="button"
								onClick={() => setShowAllPartnerships(prev => !prev)}
								className="inline-flex w-full items-center justify-center rounded-full border border-[#0C6E5F] px-6 py-2.5 text-sm font-medium text-[#0C6E5F] transition-colors hover:bg-[#0C6E5F] hover:text-white dark:border-[#4FD1B5] dark:text-[#4FD1B5] dark:hover:bg-[#4FD1B5] dark:hover:text-black sm:w-auto"
							>
								{showAllPartnerships
									? "Show Less Partnerships"
									: `Load More Partnerships (${partnershipHighlights.length - INITIAL_PARTNERSHIPS} more)`}
							</button>
						</div>
					)}
				</div>
			)}

			{/* NGO / Public-Good Credibility Bar */}
			<div className="mt-8 rounded-2xl border border-[#0C6E5F]/30 bg-[#0C6E5F]/5 p-5 dark:border-[#4FD1B5]/25 dark:bg-[#0C6E5F]/10 md:mt-10 md:p-7">
				<div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
					<div className="space-y-1.5">
						<p className="text-xs font-semibold uppercase tracking-wider text-[#0C6E5F] dark:text-[#4FD1B5]">
							Pan-African Non-Profit Initiative &bull; Since April 2022
						</p>
						<h3 className="text-lg font-semibold text-[#1F1F1F] dark:text-white md:text-2xl">
							Built for Open Access, Public Goods &amp; Measurable Developer
							Impact
						</h3>
						<p className="max-w-3xl text-sm leading-relaxed text-[#525252] dark:text-[#C4C4C4]">
							Powered by{" "}
							<strong className="font-medium text-[#1F1F1F] dark:text-white">
								Innovanza Empowerment Foundation
							</strong>
							, Web3 Afrika keeps education, hackathons, and mentorship free for
							African builders.
						</p>
					</div>
					<div className="flex w-full shrink-0 flex-wrap gap-3 sm:w-auto">
						<CollabButton fullWidthMobile />
					</div>
				</div>
			</div>
		</section>
	);
};

export default PressAndMedia;
