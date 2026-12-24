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
 * Surfaces @web3afrika X (Twitter) updates and Spaces directly on the site.
 * Renders fast, zero-blocking native cards immediately and offers an optional
 * click-to-load live X timeline widget so third-party scripts never slow down
 * initial page loads.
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
		<section className="container mx-auto w-11/12 py-10 md:py-16">
			<FadeIn className="rounded-2xl border border-[#ECECEC] bg-[#FAFAFA] p-5 dark:border-[#222222] dark:bg-[#0B0B0B] md:p-8">
				<div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
					<div>
						<p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-[#0C6E5F] dark:text-[#4FD1B5]">
							Live from @web3afrika on X
						</p>
						<h2 className="text-xl font-semibold text-[#1F1F1F] dark:text-white sm:text-2xl md:text-3xl">
							X Spaces &amp; Real-Time Community Updates
						</h2>
					</div>
					<div className="grid grid-cols-1 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
						<button
							type="button"
							onClick={() => setShowLiveEmbed(prev => !prev)}
							className="inline-flex w-full items-center justify-center whitespace-nowrap rounded-full border border-[#0C6E5F] px-4 py-2.5 text-sm font-medium text-[#0C6E5F] transition-colors hover:bg-[#0C6E5F] hover:text-white dark:border-[#4FD1B5] dark:text-[#4FD1B5] dark:hover:bg-[#4FD1B5] dark:hover:text-black sm:w-auto"
						>
							{showLiveEmbed
								? "Hide Live X Timeline"
								: "Load Live @web3afrika Feed"}
						</button>
						<a
							href="https://x.com/web3afrika"
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex w-full items-center justify-center whitespace-nowrap rounded-full bg-[#1F1F1F] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-black dark:bg-white dark:text-black dark:hover:bg-[#E5E5E5] sm:w-auto"
						>
							Follow @web3afrika &rarr;
						</a>
					</div>
				</div>

				<div className="grid grid-cols-1 gap-4 md:grid-cols-3">
					{xCommunityUpdates.map(post => (
						<a
							key={post.id}
							href={post.url}
							target="_blank"
							rel="noopener noreferrer"
							className="group flex flex-col justify-between rounded-xl border border-[#E8E8E8] bg-white p-5 transition-colors hover:border-[#0C6E5F] dark:border-[#1E1E1E] dark:bg-[#121212] dark:hover:border-[#4FD1B5]"
						>
							<div className="space-y-2.5">
								<div className="flex items-center justify-between gap-2">
									<span className="shrink-0 whitespace-nowrap rounded-full border border-[#0C6E5F]/30 bg-[#0C6E5F]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#0C6E5F] dark:border-[#4FD1B5]/30 dark:bg-[#4FD1B5]/10 dark:text-[#4FD1B5]">
										{post.tag}
									</span>
									<span className="text-xs text-[#757575] dark:text-[#8E8E8E]">
										{post.date}
									</span>
								</div>
								<h3 className="text-base font-semibold leading-snug text-[#1F1F1F] transition-colors group-hover:text-[#0C6E5F] dark:text-white dark:group-hover:text-[#4FD1B5]">
									{post.title}
								</h3>
								<p className="text-xs leading-relaxed text-[#525252] dark:text-[#BDBDBD] sm:text-sm">
									{post.body}
								</p>
							</div>
							<div className="mt-4 flex items-center justify-between pt-2 text-xs font-medium text-[#0C6E5F] dark:text-[#4FD1B5]">
								<span>@web3afrika</span>
								<span>Open on X &rarr;</span>
							</div>
						</a>
					))}
				</div>

				{showLiveEmbed && (
					<div
						ref={embedContainerRef}
						className="mt-6 overflow-hidden rounded-xl border border-[#E5E5E5] bg-white p-4 dark:border-[#222222] dark:bg-[#121212]"
					>
						<a
							className="twitter-timeline"
							data-theme={darkMode ? "dark" : "light"}
							data-height="460"
							data-dnt="true"
							href="https://twitter.com/web3afrika"
						>
							Loading live posts from @web3afrika on X...
						</a>
					</div>
				)}
			</FadeIn>
		</section>
	);
};

export default XUpdatesSection;
