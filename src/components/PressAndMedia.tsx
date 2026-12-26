import { useState } from "react";
import { partnershipHighlights, pressMentions } from "../data/press";
import { cn } from "../util";
import CollabButton from "./CollabButton";
import { FadeIn, FadeInStagger } from "./FadeIn";

const INITIAL_PRESS = 3;
const INITIAL_PARTNERSHIPS = 3;

/**
 * Press coverage, community partnership proof, and non-profit attribution.
 * Restrained layout: zero eyebrows, zero ALL CAPS headers, zero nested borders,
 * and full-card clickable targets with visible cues before hover.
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
			{/* Featured In logo strip — clean flat grid, zero nested borders */}
			<div className="mb-8 md:mb-10">
				<p className="mb-4 text-sm font-medium text-[#525252] dark:text-[#9E9E9E]">
					Featured in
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
							className="group flex h-16 items-center justify-center rounded-xl border border-[#ECECEC] bg-white px-4 py-2.5 transition-colors hover:border-[#0C6E5F] dark:border-[#222222] dark:hover:border-[#4FD1B5]"
						>
							<img
								src={item.logo}
								alt={item.publication}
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

			{/* Press Coverage Grid */}
			<div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
				<div>
					<h2 className="text-2xl font-semibold text-[#1F1F1F] dark:text-white md:text-4xl">
						Press and media
					</h2>
					{!compact && (
						<p className="mt-1.5 text-sm text-[#525252] dark:text-[#BDBDBD] md:text-base">
							Coverage of Web3 Afrika across technology publications and global
							developer networks.
						</p>
					)}
				</div>
				<div className="w-full shrink-0 sm:w-auto">
					<CollabButton fullWidthMobile />
				</div>
			</div>

			<FadeInStagger className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
				{visiblePress.map(item => (
					<FadeIn key={item.url}>
						<a
							href={item.url}
							target="_blank"
							rel="noopener noreferrer"
							className="group flex h-full flex-col justify-between rounded-xl border border-[#ECECEC] bg-[#FAFAFA] p-5 transition-colors hover:border-[#0C6E5F] dark:border-[#222222] dark:bg-[#111111] dark:hover:border-[#4FD1B5]"
						>
							<div>
								<p className="mb-2 text-xs font-medium text-[#0C6E5F] dark:text-[#4FD1B5]">
									{item.publication.replace(" · ", ", ")}
								</p>
								<h3 className="text-base font-semibold leading-snug text-[#1F1F1F] transition-colors group-hover:text-[#0C6E5F] dark:text-white dark:group-hover:text-[#4FD1B5] md:text-lg">
									{item.title}
								</h3>
								{!compact && (
									<p className="mt-2 text-sm leading-relaxed text-[#525252] dark:text-[#BDBDBD]">
										{item.summary}
									</p>
								)}
							</div>
							<span className="mt-4 inline-flex w-fit items-center gap-1 text-sm font-medium text-[#0C6E5F] dark:text-[#4FD1B5]">
								<span>Read article</span>
								<span aria-hidden="true">&rarr;</span>
							</span>
						</a>
					</FadeIn>
				))}
			</FadeInStagger>

			{pressMentions.length > INITIAL_PRESS && (
				<div className="mt-6 flex justify-center">
					<button
						type="button"
						onClick={() => setShowAllPress(prev => !prev)}
						className="inline-flex w-full items-center justify-center rounded-full border border-[#D4D4D4] px-6 py-2.5 text-sm font-medium text-[#1F1F1F] transition-colors hover:border-[#0C6E5F] hover:text-[#0C6E5F] dark:border-[#333333] dark:text-white dark:hover:border-[#4FD1B5] dark:hover:text-[#4FD1B5] sm:w-auto"
					>
						{showAllPress ? "Show fewer" : "Show more press"}
					</button>
				</div>
			)}

			{/* Community & Ecosystem Partnership Proof */}
			{showPartnerships && (
				<div className="mt-10 md:mt-12">
					<div className="mb-6">
						<h3 className="text-xl font-semibold text-[#1F1F1F] dark:text-white md:text-3xl">
							Partner highlights
						</h3>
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
									<div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
										<span className="font-medium text-[#0C6E5F] dark:text-[#4FD1B5]">
											{item.partner}
										</span>
										<span className="text-[#666666] dark:text-[#9E9E9E]">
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
									View announcement &rarr;
								</span>
							</a>
						))}
					</div>

					{partnershipHighlights.length > INITIAL_PARTNERSHIPS && (
						<div className="mt-6 flex justify-center">
							<button
								type="button"
								onClick={() => setShowAllPartnerships(prev => !prev)}
								className="inline-flex w-full items-center justify-center rounded-full border border-[#D4D4D4] px-6 py-2.5 text-sm font-medium text-[#1F1F1F] transition-colors hover:border-[#0C6E5F] hover:text-[#0C6E5F] dark:border-[#333333] dark:text-white dark:hover:border-[#4FD1B5] dark:hover:text-[#4FD1B5] sm:w-auto"
							>
								{showAllPartnerships ? "Show fewer" : "Show more partnerships"}
							</button>
						</div>
					)}
				</div>
			)}

			{/* Single clean non-profit attribution bar (no duplicate Collab button or ALL CAPS eyebrow) */}
			<div className="mt-8 rounded-2xl border border-[#ECECEC] bg-[#FAFAFA] p-5 dark:border-[#222222] dark:bg-[#0D0D0D] md:mt-10 md:p-6">
				<h3 className="text-base font-semibold text-[#1F1F1F] dark:text-white md:text-lg">
					Non-profit public goods, free since April 2022
				</h3>
				<p className="mt-1 text-sm leading-relaxed text-[#525252] dark:text-[#BDBDBD]">
					Powered by{" "}
					<strong className="font-medium text-[#1F1F1F] dark:text-white">
						Innovanza Empowerment Foundation
					</strong>
					, Web3 Afrika keeps education, hackathons, and mentorship free for
					African builders.
				</p>
			</div>
		</section>
	);
};

export default PressAndMedia;
