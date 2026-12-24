import { useEffect, useState } from "react";
import { featuredUpcomingEvent } from "../constants";

const EVENT_END_MS = Date.parse(featuredUpcomingEvent.endDate);

/**
 * Highlights the next scheduled community X Space / event and automatically
 * hides once the event end time passes so the site never advertises a stale date.
 */
const UpcomingEventBanner = ({
	variant = "compact",
}: {
	variant?: "compact" | "card";
}) => {
	// Keep initial render deterministic across SSR & hydration; retire cleanly on
	// the client once the event end time has passed.
	const [isActive, setIsActive] = useState(true);

	useEffect(() => {
		if (!Number.isNaN(EVENT_END_MS) && Date.now() > EVENT_END_MS) {
			setIsActive(false);
		}
	}, []);

	if (!isActive) return null;

	if (variant === "card") {
		return (
			<div className="rounded-2xl border border-[#0C6E5F]/40 bg-gradient-to-br from-[#0C6E5F]/10 via-[#FAFAFA] to-[#FAFAFA] p-6 dark:border-[#4FD1B5]/35 dark:from-[#0C6E5F]/20 dark:via-[#0D0D0D] dark:to-[#0D0D0D] md:p-8">
				<div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
					<div className="space-y-2.5">
						<div className="inline-flex items-center gap-2 rounded-full bg-[#0C6E5F] px-3 py-1 text-xs font-medium text-white">
							<span
								className="size-2 animate-pulse rounded-full bg-[#4FD1B5]"
								aria-hidden="true"
							/>
							<span>
								Upcoming {featuredUpcomingEvent.platform} &bull;{" "}
								{featuredUpcomingEvent.dateLabel}
							</span>
						</div>
						<h2 className="text-xl font-semibold text-[#1F1F1F] dark:text-white md:text-3xl">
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
						className="inline-flex w-fit shrink-0 items-center justify-center rounded-full bg-[#0C6E5F] px-6 py-3 text-sm font-medium text-white shadow-md transition-colors hover:bg-[#0A5A4E] md:text-base"
					>
						Set Reminder on X Spaces &rarr;
					</a>
				</div>
			</div>
		);
	}

	return (
		<div className="container mx-auto mt-2 w-11/12">
			<div className="flex flex-col justify-between gap-3 rounded-xl border border-[#0C6E5F]/30 bg-[#0C6E5F]/10 px-4 py-3 text-sm dark:border-[#4FD1B5]/25 dark:bg-[#0C6E5F]/15 sm:flex-row sm:items-center sm:px-5">
				<div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[#1F1F1F] dark:text-white">
					<span className="inline-flex items-center gap-1.5 rounded-full bg-[#0C6E5F] px-2.5 py-0.5 text-xs font-medium text-white">
						<span
							className="size-1.5 animate-pulse rounded-full bg-[#4FD1B5]"
							aria-hidden="true"
						/>
						Upcoming X Space
					</span>
					<span className="font-semibold">{featuredUpcomingEvent.title}</span>
					<span className="text-[#525252] dark:text-[#C4C4C4]">
						&bull; {featuredUpcomingEvent.dateLabel}
					</span>
				</div>
				<a
					href={featuredUpcomingEvent.link}
					target="_blank"
					rel="noopener noreferrer"
					className="inline-flex w-fit shrink-0 items-center gap-1 font-medium text-[#0C6E5F] hover:underline dark:text-[#4FD1B5]"
				>
					<span>Set Reminder</span>
					<span aria-hidden="true">&rarr;</span>
				</a>
			</div>
		</div>
	);
};

export default UpcomingEventBanner;
