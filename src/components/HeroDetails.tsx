import { Link } from "react-router-dom";
import HeroBanner from "../assets/banner.svg";
import BuildAfrikaPhoto from "../assets/events/build-afrika.jpeg";
import MonadPhoto from "../assets/events/Monad_1.jpg";
import MantlePhoto from "../assets/events/WEB3AfrikaXMantle-1.jpg";
import ArbitrumPhoto from "../assets/hackathons/hackathon-1.jpeg";
import { DISCORD_URL } from "../lib/site";
import { cn } from "../util";
import { AnimatedText } from "./animated-text";
import { FadeIn } from "./FadeIn";
import { SkeletonImage } from "./SkeletonImage";

const heroMoments = [
	{
		src: BuildAfrikaPhoto,
		alt: "African developers collaborating at the Build Afrika event",
		label: "Build Afrika",
	},
	{
		src: MonadPhoto,
		alt: "Builders hacking together at Monad Blitz x Web3Afrika",
		label: "Monad Blitz",
	},
	{
		src: ArbitrumPhoto,
		alt: "Developers at the Web3 Afrika Builders Event with Arbitrum",
		label: "Arbitrum Builders",
	},
	{
		src: MantlePhoto,
		alt: "Community session at Web3Afrika x Mantle",
		label: "Web3Afrika × Mantle",
	},
];

const HeroDetails = () => {
	return (
		<section className="relative mt-4 transition-all duration-300 md:mt-10">
			<div className="container mx-auto w-11/12">
				{/* Dedicated hero frame so the 3D Web3 Afrika logo background renders completely unobstructed */}
				<div className="relative flex min-h-[280px] items-center py-5 md:min-h-[540px] md:py-16 lg:min-h-[600px]">
					<FadeIn className="relative z-20 max-w-2xl space-y-4 md:space-y-5">
						<div className="inline-flex items-center gap-2 rounded-full border border-[#0C6E5F]/30 bg-[#0C6E5F]/10 px-3.5 py-1.5 text-xs font-medium text-[#0C6E5F] dark:border-[#4FD1B5]/30 dark:bg-[#4FD1B5]/10 dark:text-[#4FD1B5] md:text-sm">
							<span
								className="size-2 animate-pulse rounded-full bg-[#0C6E5F] dark:bg-[#4FD1B5]"
								aria-hidden="true"
							/>
							<span>Active Pan-African Community</span>
						</div>

						<AnimatedText
							el="h1"
							text={[
								"Empowering the next",
								"generation of African Web3",
								"innovators",
							]}
							once
							className="text-[1.75rem] font-semibold leading-[1.2] tracking-tight text-[#1F1F1F] dark:text-white sm:text-4xl md:text-5xl md:leading-tight"
						/>

						<p className="max-w-xl text-[15px] leading-relaxed text-[#525252] dark:text-[#C4C4C4] sm:text-base md:text-lg">
							Equipping African developers, creators, and founders with open
							Web3 education, hands-on hackathons, mentorship, and global
							ecosystem opportunities.
						</p>

						<div className="grid grid-cols-1 gap-3 pt-2 sm:flex sm:flex-wrap sm:items-center">
							<a
								target="_blank"
								rel="noopener noreferrer"
								href={DISCORD_URL}
								className="inline-flex w-full items-center justify-center whitespace-nowrap rounded-full bg-[#0C6E5F] px-6 py-2.5 text-sm font-medium text-white shadow-md transition-colors hover:bg-[#0A5A4E] sm:w-auto md:px-7 md:py-3 md:text-base"
							>
								Join 12,500+ Builders
							</a>
							<Link
								to="/events"
								className="inline-flex w-full items-center justify-center whitespace-nowrap rounded-full border border-[#D4D4D4] bg-white/80 px-6 py-2.5 text-sm font-medium text-[#1F1F1F] transition-colors hover:border-[#0C6E5F] hover:text-[#0C6E5F] dark:border-[#333333] dark:bg-[#111111]/80 dark:text-white dark:hover:border-[#4FD1B5] dark:hover:text-[#4FD1B5] sm:w-auto md:px-7 md:py-3 md:text-base"
							>
								Explore Events
							</Link>
						</div>
					</FadeIn>

					<div
						aria-hidden="true"
						className={cn(
							"pointer-events-none absolute inset-y-0 left-[12%] right-0 z-10 hidden bg-contain bg-right bg-no-repeat md:block",
							"bg-heroLight dark:bg-heroDark",
						)}
					></div>
				</div>

				{/* Community photo strip spaced cleanly below the full hero logo */}
				<div className="relative z-20 mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:mt-20 md:gap-5 lg:grid-cols-4">
					{heroMoments.map(moment => (
						<figure
							key={moment.label}
							className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-[#ECECEC] dark:border-[#222222]"
						>
							<SkeletonImage
								src={moment.src}
								alt={moment.alt}
								loading="eager"
								wrapperClassName="h-full w-full"
								className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
							/>
							<figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent px-3 py-2 text-xs font-medium text-white md:text-sm">
								{moment.label}
							</figcaption>
						</figure>
					))}
				</div>
			</div>

			<div className="relative z-20 mt-12 flex w-full flex-col overflow-hidden md:mt-16">
				<img
					src={HeroBanner}
					alt="Web3 Afrika community banner"
					className="w-full"
				/>
			</div>
		</section>
	);
};

export default HeroDetails;
