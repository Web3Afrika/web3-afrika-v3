import { useEffect, useState } from "react";
import { featuredUpcomingEvent } from "../constants";

const EVENT_END_MS = Date.parse(featuredUpcomingEvent.endDate);
const DISMISS_STORAGE_KEY = `web3afrika-dismissed-event:${featuredUpcomingEvent.startDate}`;

/**
 * Highlights the next scheduled community X Space / event, lets visitors
 * dismiss/cancel it cleanly, and automatically hides once the end time passes.
 */
const UpcomingEventBanner = ({
	variant = "compact",
}: {
	variant?: "compact" | "card";
}) => {
	// Keep initial render deterministic across SSR & hydration; retire cleanly on
	// the client if the event has passed or the visitor dismissed it.
	const [isActive, setIsActive] = useState(true);

	useEffect(() => {
		if (!Number.isNaN(EVENT_END_MS) && Date.now() > EVENT_END_MS) {
			setIsActive(false);
			return;
		}
		try {
			if (sessionStorage.getItem(DISMISS_STORAGE_KEY) === "1") {
				setIsActive(false);
			}
		} catch {
			// Ignore storage restrictions in private contexts.
		}
	}, []);

	const handleDismiss = () => {
		setIsActive(false);
		try {
			sessionStorage.setItem(DISMISS_STORAGE_KEY, "1");
		} catch {
			// Ignore storage restrictions.
		}
	};

	if (!isActive) return null;

	if (variant === "card") {
		return (
			<div className="relative rounded-2xl border border-[#0C6E5F]/40 bg-gradient-to-br from-[#0C6E5F]/10 via-[#FAFAFA] to-[#FAFAFA] p-5 dark:border-[#4FD1B5]/35 dark:from-[#0C6E5F]/20 dark:via-[#0D0D0D] dark:to-[#0D0D0D] md:p-8">
				<button
					type="button"
					onClick={handleDismiss}
					aria-label="Dismiss upcoming event banner"
					title="Dismiss"
					className="absolute right-3.5 top-3.5 inline-flex size-8 items-center justify-center rounded-full text-[#525252] transition-colors hover:bg-black/10 hover:text-[#1F1F1F] dark:text-[#BDBDBD] dark:hover:bg-white/10 dark:hover:text-white"
				>
					<span aria-hidden="true" className="text-lg leading-none">
						&times;
					</span>
				</button>

				<div className="flex flex-col justify-between gap-5 md:flex-row md:items-center md:gap-6">
					<div className="space-y-2.5 pr-8 md:pr-0">
						<div className="flex flex-wrap items-center gap-2">
							<span className="inline-flex items-center gap-1.5 rounded-full bg-[#0C6E5F] px-3 py-1 text-xs font-medium text-white">
								<span
									className="size-1.5 animate-pulse rounded-full bg-[#4FD1B5]"
									aria-hidden="true"
								/>
								<span>Upcoming {featuredUpcomingEvent.platform}</span>
							</span>
							<span className="text-xs font-medium text-[#0C6E5F] dark:text-[#4FD1B5]">
								{featuredUpcomingEvent.dateLabel}
							</span>
						</div>
						<h2 className="text-lg font-semibold leading-snug text-[#1F1F1F] dark:text-white sm:text-xl md:text-3xl">
							{featuredUpcomingEvent.title}
						</h2>
						<p className="max-w-2xl text-sm leading-relaxed text-[#525252] dark:text-[#C4C4C4] md:text-base">
							{featuredUpcomingEvent.summary}
						</p>
					</div>

					<a
						href={featuredUpcomingEvent.link}
						target="_blank"
						rel="noopener noreferrer"
						className="inline-flex w-full shrink-0 items-center justify-center rounded-full bg-[#0C6E5F] px-6 py-3 text-sm font-medium text-white shadow-md transition-colors hover:bg-[#0A5A4E] sm:w-fit md:text-base"
					>
						Set Reminder on X Spaces &rarr;
					</a>
				</div>
			</div>
		);
	}

	return (
		<div className="container mx-auto mt-1 w-11/12 md:mt-2">
			<div className="relative flex flex-col gap-2.5 rounded-xl border border-[#0C6E5F]/30 bg-[#0C6E5F]/10 px-4 py-3 pr-10 text-sm dark:border-[#4FD1B5]/25 dark:bg-[#0C6E5F]/15 sm:flex-row sm:items-center sm:justify-between sm:px-5 sm:pr-12">
				<div className="flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-2.5">
					<div className="flex flex-wrap items-center gap-2">
						<span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#0C6E5F] px-2.5 py-0.5 text-[11px] font-medium text-white sm:text-xs">
							<span
								className="size-1.5 animate-pulse rounded-full bg-[#4FD1B5]"
								aria-hidden="true"
							/>
							Upcoming X Space
						</span>
						<span className="text-xs text-[#525252] dark:text-[#C4C4C4] sm:hidden">
							{featuredUpcomingEvent.dateLabel}
						</span>
					</div>
					<span className="font-semibold leading-snug text-[#1F1F1F] dark:text-white">
						{featuredUpcomingEvent.title}
					</span>
					<span className="hidden text-[#525252] dark:text-[#C4C4C4] sm:inline">
						&middot; {featuredUpcomingEvent.dateLabel}
					</span>
				</div>

				<a
					href={featuredUpcomingEvent.link}
					target="_blank"
					rel="noopener noreferrer"
					className="inline-flex w-fit shrink-0 items-center gap-1 text-xs font-semibold text-[#0C6E5F] hover:underline dark:text-[#4FD1B5] sm:text-sm"
				>
					<span>Set Reminder</span>
					<span aria-hidden="true">&rarr;</span>
				</a>

				<button
					type="button"
					onClick={handleDismiss}
					aria-label="Dismiss upcoming event banner"
					title="Dismiss"
					className="absolute right-2.5 top-2.5 inline-flex size-7 items-center justify-center rounded-full text-[#525252] transition-colors hover:bg-black/10 hover:text-[#1F1F1F] dark:text-[#C4C4C4] dark:hover:bg-white/10 dark:hover:text-white sm:top-1/2 sm:-translate-y-1/2"
				>
					<span aria-hidden="true" className="text-lg leading-none">
						&times;
					</span>
				</button>
			</div>
		</div>
	);
};

export default UpcomingEventBanner;
