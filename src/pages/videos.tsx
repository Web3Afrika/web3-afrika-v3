import { useEffect, useState } from "react";
import { AnimatedText } from "../components/animated-text";
import { FadeIn } from "../components/FadeIn";
import JsonLd from "../components/JsonLd";
import Seo from "../components/Seo";
import { SkeletonImage } from "../components/SkeletonImage";
import youtubeFeed from "../data/youtube-feed.json";
import { breadcrumbSchema, webPageSchema } from "../lib/schema";
import { formatDate } from "../util";

export interface YouTubeVideo {
	id: string;
	title: string;
	link: string;
	published: string;
	thumbnail: string;
	description: string;
	views?: number;
}

const YOUTUBE_CHANNEL_URL = "https://www.youtube.com/@web3afrika";
const VIDEOS_TITLE = "Web3 Afrika Videos | Web3 Workshops, Talks & Recaps";
const VIDEOS_DESCRIPTION =
	"Watch Web3 Afrika technical workshops, smart contract talks, and community event recaps directly from our YouTube channel.";

const INITIAL_VIDEOS = 6;
const LOAD_MORE_VIDEOS = 6;

const snapshotVideos = youtubeFeed.items as YouTubeVideo[];

export default function Videos() {
	const [videos, setVideos] = useState<YouTubeVideo[]>(snapshotVideos);
	const [visibleCount, setVisibleCount] = useState(INITIAL_VIDEOS);
	const [activeVideo, setActiveVideo] = useState<YouTubeVideo | null>(
		snapshotVideos[0] ?? null,
	);
	const [isPlaying, setIsPlaying] = useState(false);

	useEffect(() => {
		let cancelled = false;
		async function refreshVideos() {
			try {
				const res = await fetch("/api/youtube", {
					headers: { Accept: "application/json" },
					signal: AbortSignal.timeout(10000),
				});
				if (!res.ok) return;
				const fresh: YouTubeVideo[] = await res.json();
				if (!cancelled && Array.isArray(fresh) && fresh.length > 0) {
					setVideos(fresh);
					setActiveVideo(prev => prev ?? fresh[0]);
				}
			} catch {
				// Keep prerendered build snapshot.
			}
		}
		refreshVideos();
		return () => {
			cancelled = true;
		};
	}, []);

	const handleSelectVideo = (video: YouTubeVideo) => {
		setActiveVideo(video);
		setIsPlaying(true);
		if (typeof window !== "undefined") {
			window.scrollTo({ top: 0, behavior: "smooth" });
		}
	};

	return (
		<>
			<Seo
				title={VIDEOS_TITLE}
				description={VIDEOS_DESCRIPTION}
				path="/videos"
				category="programs"
			/>
			<JsonLd
				data={[
					webPageSchema({
						type: "CollectionPage",
						title: VIDEOS_TITLE,
						description: VIDEOS_DESCRIPTION,
						path: "/videos",
					}),
					breadcrumbSchema([
						{ name: "Home", path: "/" },
						{ name: "Videos", path: "/videos" },
					]),
				]}
			/>

			<section className="container mx-auto mt-6 w-11/12 pb-14 md:mt-20 md:pb-20">
				<div className="mb-8 flex flex-col justify-between gap-4 md:mb-10 md:flex-row md:items-end">
					<div className="space-y-3">
						<div className="inline-flex items-center gap-2 rounded-full border border-[#E4212A]/30 bg-[#E4212A]/10 px-3.5 py-1 text-xs font-medium text-[#C81B23] dark:border-[#FF5B62]/35 dark:bg-[#E4212A]/15 dark:text-[#FF7A80]">
							<span
								className="size-1.5 rounded-full bg-[#E4212A]"
								aria-hidden="true"
							/>
							<span>Web3 Afrika YouTube Library</span>
						</div>

						<AnimatedText
							el="h1"
							text={["Workshops, Developer Talks", "& Community Recaps"]}
							once
							className="text-2xl font-semibold leading-tight text-[#1F1F1F] dark:text-white sm:text-4xl md:max-w-3xl md:text-5xl"
						/>

						<p className="max-w-2xl text-sm leading-relaxed text-[#525252] dark:text-[#BDBDBD] sm:text-base md:text-lg">
							Watch hands-on technical workshops, smart contract sessions,
							builder office hours, and event highlights straight from the Web3
							Afrika YouTube channel.
						</p>
					</div>

					<a
						href={YOUTUBE_CHANNEL_URL}
						target="_blank"
						rel="noopener noreferrer"
						className="inline-flex w-full shrink-0 items-center justify-center rounded-full bg-[#E4212A] px-6 py-3 text-sm font-medium text-white shadow-md transition-colors hover:bg-[#C61A22] sm:w-auto"
					>
						Subscribe on YouTube &rarr;
					</a>
				</div>

				{/* Featured Lite Click-to-Play Player (zero iframe overhead until clicked) */}
				{activeVideo && (
					<FadeIn className="mb-10 overflow-hidden rounded-2xl border border-[#ECECEC] bg-[#FAFAFA] dark:border-[#222222] dark:bg-[#0E0E0E]">
						<div className="grid grid-cols-1 lg:grid-cols-12">
							<div className="relative aspect-video w-full bg-black lg:col-span-8">
								{isPlaying ? (
									<iframe
										src={`https://www.youtube-nocookie.com/embed/${activeVideo.id}?autoplay=1&rel=0`}
										title={activeVideo.title}
										allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
										allowFullScreen
										className="h-full w-full border-0"
									/>
								) : (
									<button
										type="button"
										onClick={() => setIsPlaying(true)}
										aria-label={`Play ${activeVideo.title}`}
										className="group relative block h-full w-full cursor-pointer text-left"
									>
										<SkeletonImage
											src={activeVideo.thumbnail}
											alt={activeVideo.title}
											loading="eager"
											wrapperClassName="h-full w-full"
											className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
										/>
										<span className="absolute inset-0 flex items-center justify-center bg-black/35 transition-colors group-hover:bg-black/25">
											<span className="flex size-16 items-center justify-center rounded-full bg-[#E4212A] text-white shadow-xl transition-transform duration-200 group-hover:scale-110 sm:size-20">
												<svg
													viewBox="0 0 24 24"
													fill="currentColor"
													className="ml-1 size-7 sm:size-8"
													aria-hidden="true"
												>
													<path d="M8 5v14l11-7z" />
												</svg>
											</span>
										</span>
									</button>
								)}
							</div>

							<div className="flex flex-col justify-between p-5 lg:col-span-4 lg:p-7">
								<div className="space-y-3">
									<span className="text-xs font-medium text-[#0C6E5F] dark:text-[#4FD1B5]">
										Featured Session &middot;{" "}
										{formatDate(activeVideo.published)}
									</span>
									<h2 className="text-xl font-semibold leading-snug text-[#1F1F1F] dark:text-white">
										{activeVideo.title}
									</h2>
									{activeVideo.description && (
										<p className="text-sm leading-relaxed text-[#525252] dark:text-[#BDBDBD]">
											{activeVideo.description}
										</p>
									)}
								</div>
								<div className="mt-6 flex flex-wrap gap-3">
									{!isPlaying && (
										<button
											type="button"
											onClick={() => setIsPlaying(true)}
											className="inline-flex items-center justify-center rounded-full bg-[#0C6E5F] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0A5A4E]"
										>
											Play Video
										</button>
									)}
									<a
										href={activeVideo.link}
										target="_blank"
										rel="noopener noreferrer"
										className="inline-flex items-center justify-center rounded-full border border-[#D4D4D4] px-5 py-2.5 text-sm font-medium text-[#1F1F1F] transition-colors hover:border-[#0C6E5F] hover:text-[#0C6E5F] dark:border-[#333333] dark:text-white dark:hover:border-[#4FD1B5] dark:hover:text-[#4FD1B5]"
									>
										Watch on YouTube &rarr;
									</a>
								</div>
							</div>
						</div>
					</FadeIn>
				)}

				<div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
					{videos.slice(0, visibleCount).map(video => {
						const isSelected = activeVideo?.id === video.id;
						return (
							<article
								key={video.id}
								className={`flex h-full flex-col overflow-hidden rounded-xl border bg-[#FAFAFA] transition-colors dark:bg-[#101010] ${
									isSelected
										? "border-[#0C6E5F] dark:border-[#4FD1B5]"
										: "border-[#ECECEC] hover:border-[#0C6E5F] dark:border-[#222222] dark:hover:border-[#4FD1B5]"
								}`}
							>
								<button
									type="button"
									onClick={() => handleSelectVideo(video)}
									aria-label={`Play ${video.title}`}
									className="group relative block aspect-video w-full cursor-pointer overflow-hidden"
								>
									<SkeletonImage
										src={video.thumbnail}
										alt={video.title}
										wrapperClassName="h-full w-full"
										className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
									/>
									<span className="absolute inset-0 flex items-center justify-center bg-black/25 transition-colors group-hover:bg-black/40">
										<span className="flex size-12 items-center justify-center rounded-full bg-black/75 text-white transition-transform group-hover:scale-110 group-hover:bg-[#E4212A]">
											<svg
												viewBox="0 0 24 24"
												fill="currentColor"
												className="ml-0.5 size-5"
												aria-hidden="true"
											>
												<path d="M8 5v14l11-7z" />
											</svg>
										</span>
									</span>
								</button>

								<div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
									<div className="space-y-1.5">
										<span className="text-xs text-[#757575] dark:text-[#8E8E8E]">
											{formatDate(video.published)}
										</span>
										<h3 className="line-clamp-2 text-base font-semibold leading-snug text-[#1F1F1F] dark:text-white">
											<button
												type="button"
												onClick={() => handleSelectVideo(video)}
												className="text-left transition-colors hover:text-[#0C6E5F] dark:hover:text-[#4FD1B5]"
											>
												{video.title}
											</button>
										</h3>
									</div>
									<div className="mt-4 flex items-center justify-between border-t border-[#EAEAEA] pt-3 text-xs dark:border-[#1E1E1E]">
										<button
											type="button"
											onClick={() => handleSelectVideo(video)}
											className="font-medium text-[#0C6E5F] hover:underline dark:text-[#4FD1B5]"
										>
											Play Here
										</button>
										<a
											href={video.link}
											target="_blank"
											rel="noopener noreferrer"
											className="text-[#525252] hover:underline dark:text-[#A8A8A8]"
										>
											Open on YouTube &rarr;
										</a>
									</div>
								</div>
							</article>
						);
					})}
				</div>

				{videos.length > INITIAL_VIDEOS && (
					<div className="mt-10 flex flex-col items-center justify-center gap-3 text-center">
						<p className="text-xs text-[#757575] dark:text-[#8E8E8E] sm:text-sm">
							Showing {Math.min(visibleCount, videos.length)} of {videos.length}{" "}
							videos
						</p>
						{visibleCount < videos.length ? (
							<button
								type="button"
								onClick={() => setVisibleCount(prev => prev + LOAD_MORE_VIDEOS)}
								className="inline-flex w-full items-center justify-center rounded-full bg-[#0C6E5F] px-7 py-3 text-sm font-medium text-white shadow-md transition-colors hover:bg-[#0A5A4E] sm:w-auto"
							>
								Load More Videos ({videos.length - visibleCount} more)
							</button>
						) : (
							<a
								href={YOUTUBE_CHANNEL_URL}
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex w-full items-center justify-center rounded-full border border-[#E4212A] px-6 py-2.5 text-sm font-medium text-[#E4212A] transition-colors hover:bg-[#E4212A] hover:text-white dark:border-[#FF7A80] dark:text-[#FF7A80] dark:hover:bg-[#E4212A] dark:hover:text-white sm:w-auto"
							>
								Watch All Videos on YouTube &rarr;
							</a>
						)}
					</div>
				)}
			</section>
		</>
	);
}
