import { useEffect, useRef, useState } from "react";
import { xCommunityUpdates } from "../data/x-updates";
import { FadeIn } from "./FadeIn";
import { useTheme } from "./theme-context";

declare global {
	interface Window {
		twttr?: {
			widgets?: {
				load: (element?: HTMLElement | null) => void;
			};
		};
	}
}

/**
 * Surfaces @web3afrika X updates and Spaces directly on the site.
 * Flat layout (zero nested outer card borders), badge reserved only for the
 * upcoming exception, and optional click-to-load live timeline.
 */
const XUpdatesSection = () => {
	const { darkMode } = useTheme();
	const [showLiveEmbed, setShowLiveEmbed] = useState(false);
	const embedContainerRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (!showLiveEmbed) return;
		const existing = document.querySelector<HTMLScriptElement>(
			'script[src="https://platform.twitter.com/widgets.js"]',
		);
		if (existing) {
			window.twttr?.widgets?.load(embedContainerRef.current);
			return;
		}
		const script = document.createElement("script");
		script.src = "https://platform.twitter.com/widgets.js";
		script.async = true;
		script.charset = "utf-8";
		script.onload = () => {
			window.twttr?.widgets?.load(embedContainerRef.current);
		};
		document.body.appendChild(script);
	}, [showLiveEmbed]);

	return (
		<section className="container mx-auto w-11/12 py-8 md:py-12">
			<FadeIn>
				<div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
					<h2 className="text-2xl font-semibold text-[#1F1F1F] dark:text-white sm:text-3xl md:text-4xl">
						Updates on X
					</h2>
					<div className="grid grid-cols-1 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
						<button
							type="button"
							onClick={() => setShowLiveEmbed(prev => !prev)}
							className="inline-flex w-full items-center justify-center whitespace-nowrap rounded-full border border-[#D4D4D4] px-4 py-2.5 text-sm font-medium text-[#1F1F1F] transition-colors hover:border-[#0C6E5F] hover:text-[#0C6E5F] dark:border-[#333333] dark:text-white dark:hover:border-[#4FD1B5] dark:hover:text-[#4FD1B5] sm:w-auto"
						>
							{showLiveEmbed ? "Hide live X feed" : "Load live X feed"}
						</button>
						<a
							href="https://x.com/web3afrika"
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex w-full items-center justify-center whitespace-nowrap rounded-full border border-[#D4D4D4] px-5 py-2.5 text-sm font-medium text-[#1F1F1F] transition-colors hover:border-[#0C6E5F] hover:text-[#0C6E5F] dark:border-[#333333] dark:text-white dark:hover:border-[#4FD1B5] dark:hover:text-[#4FD1B5] sm:w-auto"
						>
							Follow @web3afrika &rarr;
						</a>
					</div>
				</div>

				<div className="grid grid-cols-1 gap-4 md:grid-cols-3">
					{xCommunityUpdates.map(post => {
						const isUpcoming = post.tag.toLowerCase().includes("upcoming");
						return (
							<a
								key={post.id}
								href={post.url}
								target="_blank"
								rel="noopener noreferrer"
								className="group flex flex-col justify-between rounded-xl border border-[#ECECEC] bg-[#FAFAFA] p-5 transition-colors hover:border-[#0C6E5F] dark:border-[#222222] dark:bg-[#111111] dark:hover:border-[#4FD1B5]"
							>
								<div className="space-y-2.5">
									<div className="flex items-center justify-between gap-2 text-xs">
										{isUpcoming ? (
											<span className="shrink-0 whitespace-nowrap rounded-full bg-[#0C6E5F] px-2.5 py-0.5 font-medium text-white">
												Upcoming
											</span>
										) : (
											<span className="font-medium text-[#525252] dark:text-[#9E9E9E]">
												{post.tag}
											</span>
										)}
										<span className="text-[#757575] dark:text-[#8E8E8E]">
											{post.date}
										</span>
									</div>
									<h3 className="text-base font-semibold leading-snug text-[#1F1F1F] transition-colors group-hover:text-[#0C6E5F] dark:text-white dark:group-hover:text-[#4FD1B5]">
										{post.title}
									</h3>
								</div>
								<div className="mt-5 flex items-center justify-between pt-2 text-xs font-medium text-[#0C6E5F] dark:text-[#4FD1B5]">
									<span>@web3afrika</span>
									<span>Open on X &rarr;</span>
								</div>
							</a>
						);
					})}
				</div>

				{showLiveEmbed && (
					<div
						ref={embedContainerRef}
						className="mt-6 overflow-hidden rounded-xl border border-[#ECECEC] bg-white p-4 dark:border-[#222222] dark:bg-[#121212]"
					>
						<a
							className="twitter-timeline"
							data-theme={darkMode ? "dark" : "light"}
							data-height="460"
							data-dnt="true"
							href="https://twitter.com/web3afrika"
						>
							Loading posts from @web3afrika on X...
						</a>
					</div>
				)}
			</FadeIn>
		</section>
	);
};

export default XUpdatesSection;
