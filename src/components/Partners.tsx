import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { partners, type PartnerItem } from "../constants";
import { cn } from "../util";
import { AnimatedText } from "./animated-text";
import { FadeIn } from "./FadeIn";

type PartnerFilter = "all" | PartnerItem["category"];

const FILTERS: { id: PartnerFilter; label: string }[] = [
	{ id: "all", label: "All" },
	{ id: "ecosystem", label: "Protocols" },
	{ id: "community", label: "Communities" },
];

const VALID_FILTERS = new Set<string>(FILTERS.map(f => f.id));
const INITIAL_PARTNERS = 12;

const Partners = () => {
	const [searchParams, setSearchParams] = useSearchParams();
	const [activeFilter, setActiveFilter] = useState<PartnerFilter>("all");
	const [visibleCount, setVisibleCount] = useState(INITIAL_PARTNERS);

	// Sync from URL search params after hydration so SSR HTML always matches cleanly.
	useEffect(() => {
		const urlFilter = searchParams.get("partners") || "all";
		if (VALID_FILTERS.has(urlFilter)) {
			setActiveFilter(urlFilter as PartnerFilter);
		}
	}, [searchParams]);

	const filtered = useMemo(() => {
		if (activeFilter === "all") return partners;
		return partners.filter(p => p.category === activeFilter);
	}, [activeFilter]);

	const handleFilterChange = (filter: PartnerFilter) => {
		setActiveFilter(filter);
		setSearchParams(
			prev => {
				const next = new URLSearchParams(prev);
				if (filter === "all") next.delete("partners");
				else next.set("partners", filter);
				return next;
			},
			{ replace: true, preventScrollReset: true },
		);
		setVisibleCount(INITIAL_PARTNERS);
	};

	const visiblePartners = filtered.slice(0, visibleCount);
	const remaining = Math.max(0, filtered.length - visiblePartners.length);

	return (
		<section className="container mx-auto w-11/12 py-8 md:py-12">
			<FadeIn className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
				<div>
					<AnimatedText
						el="h2"
						text={["Partners"]}
						once
						className="mb-1.5 text-2xl font-semibold text-[#1F1F1F] dark:text-white sm:text-3xl md:text-4xl"
					/>
					<p className="text-sm leading-relaxed text-[#525252] dark:text-[#BDBDBD] sm:text-base">
						Protocols, developer communities, and campus clubs powering our
						programs across Africa.
					</p>
				</div>

				<div
					role="tablist"
					aria-label="Filter partners by category"
					className="flex flex-wrap gap-2"
				>
					{FILTERS.map(tab => {
						const isActive = activeFilter === tab.id;
						return (
							<button
								key={tab.id}
								type="button"
								role="tab"
								aria-selected={isActive}
								onClick={() => handleFilterChange(tab.id)}
								className={cn(
									"inline-flex items-center rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors sm:text-sm",
									isActive
										? "border-[#0C6E5F] bg-[#0C6E5F] text-white dark:border-[#4FD1B5] dark:bg-[#0C6E5F]"
										: "border-[#E5E5E5] bg-white text-[#525252] hover:border-[#0C6E5F] hover:text-[#0C6E5F] dark:border-[#262626] dark:bg-[#111111] dark:text-[#BDBDBD] dark:hover:border-[#4FD1B5] dark:hover:text-[#4FD1B5]",
								)}
							>
								{tab.label}
							</button>
						);
					})}
				</div>
			</FadeIn>

			{/* Single clean surface per partner — no nested boxes */}
			<div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 md:gap-4 lg:grid-cols-6">
				{visiblePartners.map(partner => (
					<a
						key={partner.id}
						target="_blank"
						rel="noopener noreferrer"
						href={partner.url}
						aria-label={partner.name}
						title={partner.name}
						className={cn(
							"group flex h-24 flex-col items-center justify-center rounded-xl border border-[#ECECEC] px-4 py-3 transition-colors hover:border-[#0C6E5F] dark:border-[#222222] dark:hover:border-[#4FD1B5]",
							partner.darkBg ? "bg-[#111111]" : "bg-white",
						)}
					>
						<img
							src={partner.logo}
							alt={partner.name}
							loading="lazy"
							decoding="async"
							className="max-h-11 w-auto max-w-[116px] object-contain transition-transform duration-200 group-hover:scale-105"
						/>
					</a>
				))}
			</div>

			{filtered.length > INITIAL_PARTNERS && (
				<div className="mt-6 flex justify-center">
					{remaining > 0 ? (
						<button
							type="button"
							onClick={() => setVisibleCount(filtered.length)}
							className="inline-flex w-full items-center justify-center rounded-full border border-[#D4D4D4] px-6 py-2.5 text-sm font-medium text-[#1F1F1F] transition-colors hover:border-[#0C6E5F] hover:text-[#0C6E5F] dark:border-[#333333] dark:text-white dark:hover:border-[#4FD1B5] dark:hover:text-[#4FD1B5] sm:w-auto"
						>
							Show more partners
						</button>
					) : (
						<button
							type="button"
							onClick={() => setVisibleCount(INITIAL_PARTNERS)}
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

export default Partners;
