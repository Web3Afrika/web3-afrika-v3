import { Link } from "react-router-dom";
import youtubeFeed from "../data/youtube-feed.json";
import { formatDate } from "../util";
import { FadeIn } from "./FadeIn";
import { ChevronRight } from "./icons";
import { SkeletonImage } from "./SkeletonImage";

interface VideoItem {
	id: string;
	title: string;
	link: string;
	published: string;
	thumbnail: string;
}

const latestVideos = (youtubeFeed.items as VideoItem[]).slice(0, 3);

/**
 * Homepage YouTube video strip highlighting recent workshops & recaps
 * with a direct link to the dedicated /videos page and YouTube channel.
 */
const VideoShowcase = () => {
	if (latestVideos.length === 0) return null;

	return (
		<section className="container mx-auto w-11/12 py-10 md:py-16">
			<FadeIn>
				<div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
					<div>
						<p className="mb-2 text-sm font-medium text-[#C81B23] dark:text-[#FF7A80]">
							YouTube Workshops &amp; Recaps
						</p>
						<h2 className="text-2xl font-semibold text-[#1F1F1F] dark:text-white sm:text-3xl md:text-4xl">
							Watch Builders Learn &amp; Ship
						</h2>
						<p className="mt-2 max-w-2xl text-sm text-[#525252] dark:text-[#BDBDBD] md:text-base">
							Explore recorded developer workshops, smart contract deep dives,
							and community highlights from our YouTube channel.
						</p>
					</div>
					<div className="flex flex-wrap items-center gap-3">
						<Link
							to="/videos"
							className="inline-flex items-center gap-1.5 rounded-full bg-[#0C6E5F] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0A5A4E]"
						>
							<span>Explore All Videos</span>
							<ChevronRight className="size-4" />
						</Link>
						<a
							href="https://www.youtube.com/@web3afrika"
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex items-center justify-center rounded-full border border-[#D4D4D4] px-4 py-2.5 text-sm font-medium text-[#1F1F1F] transition-colors hover:border-[#E4212A] hover:text-[#E4212A] dark:border-[#333333] dark:text-white dark:hover:border-[#FF7A80] dark:hover:text-[#FF7A80]"
						>
							YouTube Channel &rarr;
						</a>
					</div>
				</div>

				<div className="grid grid-cols-1 gap-5 md:grid-cols-3">
					{latestVideos.map(video => (
						<Link
							key={video.id}
							to="/videos"
							className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#ECECEC] bg-[#FAFAFA] transition-colors hover:border-[#0C6E5F] dark:border-[#222222] dark:bg-[#101010] dark:hover:border-[#4FD1B5]"
						>
							<div className="relative aspect-video w-full overflow-hidden">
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
							</div>
							<div className="flex flex-1 flex-col justify-between p-5">
								<div className="space-y-1.5">
									<span className="text-xs text-[#757575] dark:text-[#8E8E8E]">
										{formatDate(video.published)}
									</span>
									<h3 className="line-clamp-2 text-base font-semibold leading-snug text-[#1F1F1F] transition-colors group-hover:text-[#0C6E5F] dark:text-white dark:group-hover:text-[#4FD1B5]">
										{video.title}
									</h3>
								</div>
								<span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[#0C6E5F] dark:text-[#4FD1B5]">
									Watch Workshop &rarr;
								</span>
							</div>
						</Link>
					))}
				</div>
			</FadeIn>
		</section>
	);
};

export default VideoShowcase;
