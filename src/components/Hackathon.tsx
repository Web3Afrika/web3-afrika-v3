import { Link } from "react-router-dom";
import BuildAfrikaPhoto from "../assets/events/build-afrika2.jpeg";
import MonadPhoto from "../assets/events/Monad_2.jpg";
import MantlePhoto from "../assets/events/WEB3AfrikaXMantle-2.jpg";
import { DISCORD_URL } from "../lib/site";
import { FadeIn, FadeInStagger } from "./FadeIn";
import { ChevronRight } from "./icons";
import { SkeletonImage } from "./SkeletonImage";

const featuredPrograms = [
	{
		title: "Monad Blitz × Web3Afrika",
		year: "2026",
		type: "Ecosystem sprint",
		description: "Smart-contract developer sprint across the Monad ecosystem.",
		image: MonadPhoto,
		alt: "Participants at the Monad Blitz x Web3Afrika developer event",
	},
	{
		title: "Web3Afrika × Mantle",
		year: "2025",
		type: "Builder meetup",
		description: "Technical deep dives, builder grants, and live demos.",
		image: MantlePhoto,
		alt: "Community session at the Web3Afrika x Mantle event",
	},
	{
		title: "Build Afrika Event",
		year: "2025",
		type: "Flagship summit",
		description: "Flagship workshops, mentorship, and live product demos.",
		image: BuildAfrikaPhoto,
		alt: "Developers building together at the Build Afrika event",
	},
];

const communityCadence = [
	{
		title: "Discord channels",
		detail: "Daily Solidity help, code reviews, and bounties.",
	},
	{
		title: "Technical workshops",
		detail: "Hands-on smart contracts, L2s, and ZK sessions.",
	},
	{
		title: "X Spaces",
		detail: "Live talks with founders and DevRel leaders.",
	},
	{
		title: "In-person hackathons",
		detail: "Meetups and hackathons across African hubs.",
	},
];

const Hackathon = () => {
	return (
		<section className="container mx-auto w-11/12 py-8 md:py-12">
			<div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
				<h2 className="text-2xl font-semibold text-[#1F1F1F] dark:text-white md:text-4xl">
					Events and builder programs
				</h2>
				<div className="flex flex-wrap items-center gap-3 sm:gap-4">
					<Link
						to="/events"
						className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-medium text-[#0C6E5F] hover:underline dark:text-[#4FD1B5]"
					>
						<span>Explore all events</span>
						<ChevronRight className="size-4" />
					</Link>
					<a
						href="/workshop-interest"
						target="_blank"
						rel="noopener noreferrer"
						className="inline-flex items-center justify-center whitespace-nowrap rounded-full border border-[#D4D4D4] px-4 py-2 text-xs font-medium text-[#1F1F1F] transition-colors hover:border-[#0C6E5F] hover:text-[#0C6E5F] dark:border-[#333333] dark:text-white dark:hover:border-[#4FD1B5] dark:hover:text-[#4FD1B5] sm:px-5 sm:text-sm"
					>
						Host a workshop
					</a>
				</div>
			</div>

			<FadeInStagger className="grid grid-cols-1 gap-6 md:grid-cols-3">
				{featuredPrograms.map(program => (
					<FadeIn key={program.title}>
						<Link
							to="/events"
							className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#ECECEC] bg-[#FAFAFA] transition-colors hover:border-[#0C6E5F] dark:border-[#222222] dark:bg-[#111111] dark:hover:border-[#4FD1B5]"
						>
							<div className="relative aspect-[16/10] w-full overflow-hidden">
								<SkeletonImage
									src={program.image}
									alt={program.alt}
									wrapperClassName="h-full w-full"
									className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
								/>
							</div>
							<div className="flex flex-1 flex-col p-5">
								<div className="mb-2 flex items-center justify-between gap-2 text-xs text-[#757575] dark:text-[#8E8E8E]">
									<span>{program.type}</span>
									<span>{program.year}</span>
								</div>
								<h3 className="mb-1.5 text-lg font-semibold text-[#1F1F1F] transition-colors group-hover:text-[#0C6E5F] dark:text-white dark:group-hover:text-[#4FD1B5] md:text-xl">
									{program.title}
								</h3>
								<p className="mb-4 flex-1 text-sm leading-relaxed text-[#525252] dark:text-[#BDBDBD]">
									{program.description}
								</p>
								<span className="inline-flex w-fit items-center gap-1 text-sm font-medium text-[#0C6E5F] dark:text-[#4FD1B5]">
									<span>View event gallery</span>
									<span aria-hidden="true">&rarr;</span>
								</span>
							</div>
						</Link>
					</FadeIn>
				))}
			</FadeInStagger>

			{/* Weekly cadence — flat layout without nested borders */}
			<div className="mt-8 border-t border-[#ECECEC] pt-8 dark:border-[#1E1E1E]">
				<div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
					<h3 className="text-lg font-semibold text-[#1F1F1F] dark:text-white md:text-xl">
						Every week in Web3 Afrika
					</h3>
					<a
						href={DISCORD_URL}
						target="_blank"
						rel="noopener noreferrer"
						className="inline-flex w-fit items-center gap-1 text-sm font-medium text-[#0C6E5F] hover:underline dark:text-[#4FD1B5]"
					>
						<span>Open Discord</span>
						<span aria-hidden="true">&rarr;</span>
					</a>
				</div>
				<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
					{communityCadence.map(item => (
						<div
							key={item.title}
							className="rounded-xl border border-[#ECECEC] bg-[#FAFAFA] p-4 dark:border-[#222222] dark:bg-[#111111]"
						>
							<h4 className="mb-1 text-sm font-semibold text-[#1F1F1F] dark:text-white">
								{item.title}
							</h4>
							<p className="text-xs leading-relaxed text-[#525252] dark:text-[#BDBDBD] sm:text-sm">
								{item.detail}
							</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
};

export default Hackathon;
