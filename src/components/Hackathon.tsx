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
		tag: "2026 · Ecosystem Sprint",
		accent: "bg-[#EB9122] text-white",
		description:
			"High-energy developer blitz accelerating smart-contract adoption and collaboration across the Monad ecosystem.",
		image: MonadPhoto,
		alt: "Participants at the Monad Blitz x Web3Afrika developer event",
	},
	{
		title: "Web3Afrika × Mantle",
		tag: "2025 · L2 Builder Meetup",
		accent: "bg-[#E4212A] text-white",
		description:
			"Onboarding African builders onto Mantle with technical deep dives, builder grants guidance, and live demos.",
		image: MantlePhoto,
		alt: "Community session at the Web3Afrika x Mantle event",
	},
	{
		title: "Build Afrika Event",
		tag: "2025 · Flagship Event",
		accent: "bg-[#0C6E5F] text-white",
		description:
			"Hands-on workshops, mentorship, and networking equipping African developers to ship production Web3 applications.",
		image: BuildAfrikaPhoto,
		alt: "Developers building together at the Build Afrika event",
	},
];

const communityCadence = [
	{
		title: "Discord Builder Channels",
		detail:
			"Daily Solidity/Web3 help, code reviews, bounties, and ecosystem job leads.",
	},
	{
		title: "Technical Workshops",
		detail:
			"Practical sessions covering smart contracts, L2s, ZK, and account abstraction.",
	},
	{
		title: "X (Twitter) Spaces",
		detail:
			"Live conversations with African founders, protocol teams, and DevRel leaders.",
	},
	{
		title: "In-Person Hackathons",
		detail:
			"Hands-on meetups and builder events across Lagos and pan-African hubs.",
	},
];

const Hackathon = () => {
	return (
		<section className="container mx-auto w-11/12 py-14 md:py-20">
			<div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
				<div>
					<p className="mb-2 text-sm font-medium text-[#0C6E5F] dark:text-[#4FD1B5]">
						Community in Action
					</p>
					<h2 className="text-2xl font-semibold text-[#1F1F1F] dark:text-white md:text-4xl">
						Hackathons, Meetups &amp; Builder Programs
					</h2>
				</div>
				<div className="flex flex-wrap items-center gap-3 sm:gap-4">
					<Link
						to="/events"
						className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-medium text-[#0C6E5F] hover:underline dark:text-[#4FD1B5]"
					>
						<span>Explore All Events</span>
						<ChevronRight className="size-4" />
					</Link>
					<a
						href="/workshop-interest"
						target="_blank"
						rel="noopener noreferrer"
						className="inline-flex items-center justify-center whitespace-nowrap rounded-full border border-[#0C6E5F] px-4 py-2 text-xs font-medium text-[#0C6E5F] transition-colors hover:bg-[#0C6E5F] hover:text-white dark:border-[#4FD1B5] dark:text-[#4FD1B5] dark:hover:bg-[#4FD1B5] dark:hover:text-black sm:px-5 sm:text-sm"
					>
						Host a Workshop
					</a>
				</div>
			</div>

			<FadeInStagger className="grid grid-cols-1 gap-6 md:grid-cols-3">
				{featuredPrograms.map(program => (
					<FadeIn
						key={program.title}
						className="flex h-full flex-col overflow-hidden rounded-xl border border-[#ECECEC] bg-[#FAFAFA] dark:border-[#222222] dark:bg-[#111111]"
					>
						<div className="relative aspect-[16/10] w-full overflow-hidden">
							<SkeletonImage
								src={program.image}
								alt={program.alt}
								wrapperClassName="h-full w-full"
								className="h-full w-full object-cover"
							/>
							<span
								className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-medium ${program.accent}`}
							>
								{program.tag}
							</span>
						</div>
						<div className="flex flex-1 flex-col p-6">
							<h3 className="mb-2 text-lg font-semibold text-[#1F1F1F] dark:text-white md:text-xl">
								{program.title}
							</h3>
							<p className="mb-5 flex-1 text-sm leading-relaxed text-[#525252] dark:text-[#BDBDBD]">
								{program.description}
							</p>
							<Link
								to="/events"
								className="inline-flex w-fit items-center gap-1.5 text-sm font-medium text-[#0C6E5F] hover:underline dark:text-[#4FD1B5]"
							>
								<span>View Event Gallery</span>
								<ChevronRight className="size-4" />
							</Link>
						</div>
					</FadeIn>
				))}
			</FadeInStagger>

			<div className="mt-10 rounded-2xl border border-[#ECECEC] bg-[#FAFAFA] p-6 dark:border-[#222222] dark:bg-[#0B0B0B] md:p-8">
				<div className="mb-6 flex flex-col justify-between gap-3 md:flex-row md:items-center">
					<div>
						<h3 className="text-lg font-semibold text-[#1F1F1F] dark:text-white md:text-xl">
							What Happens Every Week in Web3 Afrika
						</h3>
						<p className="text-sm text-[#525252] dark:text-[#BDBDBD]">
							Always-on learning, builder support, and ecosystem opportunities.
						</p>
					</div>
					<a
						href={DISCORD_URL}
						target="_blank"
						rel="noopener noreferrer"
						className="inline-flex w-full items-center justify-center whitespace-nowrap rounded-full bg-[#0C6E5F] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0A5A4E] sm:w-auto"
					>
						Jump Into Discord
					</a>
				</div>
				<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
					{communityCadence.map(item => (
						<div
							key={item.title}
							className="rounded-xl border border-[#EAEAEA] bg-white p-4 dark:border-[#1E1E1E] dark:bg-[#121212]"
						>
							<h4 className="mb-1.5 text-sm font-semibold text-[#1F1F1F] dark:text-white">
								{item.title}
							</h4>
							<p className="text-xs leading-relaxed text-[#525252] dark:text-[#BDBDBD] md:text-sm">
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
