import { useMemo, useState } from "react";
import { partners, type PartnerItem } from "../constants";
import { cn } from "../util";
import { AnimatedText } from "./animated-text";
import { FadeIn } from "./FadeIn";

type PartnerFilter = "all" | PartnerItem["category"];

const FILTERS: { id: PartnerFilter; label: string }[] = [
	{ id: "all", label: "All Partners" },
	{ id: "ecosystem", label: "Ecosystem & Protocols" },
	{ id: "community", label: "Communities & Campuses" },
];

const INITIAL_PARTNERS = 12;

const Partners = () => {
	const [activeFilter, setActiveFilter] = useState<PartnerFilter>("all");
	const [visibleCount, setVisibleCount] = useState(INITIAL_PARTNERS);

	const filtered = useMemo(() => {
		if (activeFilter === "all") return partners;
		return partners.filter(p => p.category === activeFilter);
	}, [activeFilter]);

	const handleFilterChange = (filter: PartnerFilter) => {
		setActiveFilter(filter);
		setVisibleCount(INITIAL_PARTNERS);
	};

	const visiblePartners = filtered.slice(0, visibleCount);
	const remaining = Math.max(0, filtered.length - visiblePartners.length);

	return (
		<section className="container mx-auto w-11/12 py-10 md:py-20">
			<FadeIn className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
				<div>
					<p className="mb-2 text-sm font-medium text-[#0C6E5F] dark:text-[#4FD1B5]">
						Ecosystem &amp; Community Network
					</p>
					<AnimatedText
						el="h2"
						text={["Our Partners"]}
						once
						className="mb-2 text-2xl font-semibold text-[#1F1F1F] dark:text-white sm:text-3xl md:text-4xl"
					/>
					<p className="max-w-3xl text-sm leading-relaxed text-[#525252] dark:text-[#BDBDBD] sm:text-base md:text-lg">
						We wouldn&apos;t have gotten this far without{" "}
						<span className="font-medium text-[#1F1F1F] dark:text-white">
							our Partners
						</span>
						. Global blockchain ecosystems, developer communities, and campus
						clubs power our workshops, hackathons, and scholarships across
						Africa.
					</p>
				</div>

				<div
					role="tablist"
					aria-label="Filter partners by category"
					className="flex flex-wrap gap-2"
				>
					{FILTERS.map(tab => {
						const isActive = activeFilter === tab.id;
						const count =
							tab.id === "all"
								? partners.length
								: partners.filter(p => p.category === tab.id).length;
						return (
							<button
								key={tab.id}
								type="button"
								role="tab"
								aria-selected={isActive}
								onClick={() => handleFilterChange(tab.id)}
								className={cn(
									"inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors sm:text-sm",
									isActive
										? "border-[#0C6E5F] bg-[#0C6E5F] text-white dark:border-[#4FD1B5] dark:bg-[#0C6E5F]"
										: "border-[#E5E5E5] bg-white text-[#525252] hover:border-[#0C6E5F] hover:text-[#0C6E5F] dark:border-[#262626] dark:bg-[#111111] dark:text-[#BDBDBD] dark:hover:border-[#4FD1B5] dark:hover:text-[#4FD1B5]",
								)}
							>
								<span>{tab.label}</span>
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
			</FadeIn>

			<div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 md:gap-4 lg:grid-cols-6">
				{visiblePartners.map(partner => (
					<a
						key={partner.id}
						target="_blank"
						rel="noopener noreferrer"
						href={partner.url}
						aria-label={partner.name}
						title={partner.name}
						className="group flex flex-col items-center justify-between gap-2.5 rounded-xl border border-[#ECECEC] bg-[#FAFAFA] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0C6E5F] dark:border-[#222222] dark:bg-[#111111] dark:hover:border-[#4FD1B5]"
					>
						<div
							className={cn(
								"flex h-16 w-full items-center justify-center rounded-lg px-3 py-2",
								partner.darkBg ? "bg-[#111111] dark:bg-[#0A0A0A]" : "bg-white",
							)}
						>
							<img
								src={partner.logo}
								alt={`${partner.name} logo`}
								loading="lazy"
								decoding="async"
								className="max-h-12 w-auto max-w-[110px] rounded object-contain transition-transform duration-200 group-hover:scale-105"
							/>
						</div>
						<span className="line-clamp-1 text-center text-xs font-medium text-[#525252] transition-colors group-hover:text-[#0C6E5F] dark:text-[#BDBDBD] dark:group-hover:text-[#4FD1B5]">
							{partner.name}
						</span>
					</a>
				))}
			</div>

			{filtered.length > INITIAL_PARTNERS && (
				<div className="mt-8 flex flex-col items-center justify-center gap-2 text-center">
					<p className="text-xs text-[#757575] dark:text-[#8E8E8E]">
						Showing {visiblePartners.length} of {filtered.length} partners
					</p>
					{remaining > 0 ? (
						<button
							type="button"
							onClick={() => setVisibleCount(filtered.length)}
							className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#0C6E5F] px-6 py-2.5 text-sm font-medium text-[#0C6E5F] transition-colors hover:bg-[#0C6E5F] hover:text-white dark:border-[#4FD1B5] dark:text-[#4FD1B5] dark:hover:bg-[#4FD1B5] dark:hover:text-black sm:w-auto"
						>
							<span>Load More Partners ({remaining} more)</span>
						</button>
					) : (
						<button
							type="button"
							onClick={() => setVisibleCount(INITIAL_PARTNERS)}
							className="inline-flex items-center justify-center rounded-full border border-[#DCDCDC] px-5 py-2 text-xs font-medium text-[#525252] transition-colors hover:border-[#0C6E5F] hover:text-[#0C6E5F] dark:border-[#2E2E2E] dark:text-[#BDBDBD] dark:hover:border-[#4FD1B5] dark:hover:text-[#4FD1B5]"
						>
							Show Less
						</button>
					)}
				</div>
			)}
		</section>
	);
};

export default Partners;
