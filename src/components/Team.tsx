import { useState } from "react";
import { teamMembers } from "../constants";
import { AnimatedText } from "./animated-text";
import { FadeIn, FadeInStagger } from "./FadeIn";
import { LinkedIn, X } from "./icons";
import { SkeletonImage } from "./SkeletonImage";

const INITIAL_TEAM = 8;

const TeamMemberCard = ({
	image,
	name,
	role,
	twitterLink,
	linkedinLink,
}: {
	image: string;
	name: string;
	role: string;
	twitterLink: string;
	linkedinLink: string;
}) => {
	return (
		<FadeIn className="flex h-full w-full flex-col justify-between gap-4 rounded-xl border border-[#ECECEC] bg-[#FAFAFA] p-4 text-left transition-colors hover:border-[#0C6E5F]/40 dark:border-[#222222] dark:bg-[#0D0D0D] dark:hover:border-[#4FD1B5]/40 md:p-5">
			<div className="space-y-3.5">
				<SkeletonImage
					src={image}
					alt={name}
					wrapperClassName="size-16 rounded-xl ring-1 ring-black/5 dark:ring-white/10 md:size-20"
					className="h-full w-full object-cover object-top"
				/>
				<div className="space-y-1">
					<h3 className="text-sm font-semibold leading-snug text-[#1F1F1F] dark:text-white md:text-lg">
						{name}
					</h3>
					<p className="text-xs text-[#525252] dark:text-[#A8A8A8] md:text-sm">
						{role}
					</p>
				</div>
			</div>
			<div className="flex items-center gap-2.5 pt-1">
				<a
					href={twitterLink}
					target="_blank"
					rel="noopener noreferrer"
					aria-label={`${name} on X`}
					className="flex size-8 items-center justify-center rounded-lg border border-[#E5E5E5] bg-white transition-colors hover:border-[#0C6E5F] dark:border-[#272727] dark:bg-[#161616] dark:hover:border-[#4FD1B5] md:size-9"
				>
					<X />
				</a>
				<a
					href={linkedinLink}
					target="_blank"
					rel="noopener noreferrer"
					aria-label={`${name} on LinkedIn`}
					className="flex size-8 items-center justify-center rounded-lg border border-[#E5E5E5] bg-white transition-colors hover:border-[#0C6E5F] dark:border-[#272727] dark:bg-[#161616] dark:hover:border-[#4FD1B5] md:size-9"
				>
					<LinkedIn />
				</a>
			</div>
		</FadeIn>
	);
};

const TeamSection = () => {
	const [showAll, setShowAll] = useState(false);
	const visibleTeam = showAll
		? teamMembers
		: teamMembers.slice(0, INITIAL_TEAM);
	const remaining = Math.max(0, teamMembers.length - visibleTeam.length);

	return (
		<section className="container mx-auto w-11/12 space-y-8 py-10 md:space-y-10 md:py-20">
			<div className="space-y-2 text-start">
				<p className="text-sm font-medium text-[#0C6E5F] dark:text-[#4FD1B5]">
					Our Team
				</p>
				<AnimatedText
					el="h2"
					text={["Meet the Visionaries Driving", "Web3 Afrika Forward"]}
					once
					className="max-w-3xl text-2xl font-semibold text-[#1F1F1F] dark:text-white md:text-4xl"
				/>
			</div>
			<FadeInStagger className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 lg:grid-cols-4">
				{visibleTeam.map(member => (
					<TeamMemberCard
						key={member.name}
						name={member.name}
						role={member.role}
						image={member.image}
						twitterLink={member.twitterLink}
						linkedinLink={member.linkedinLink}
					/>
				))}
			</FadeInStagger>
			{teamMembers.length > INITIAL_TEAM && (
				<div className="flex flex-col items-center justify-center gap-2 pt-2 text-center">
					<p className="text-xs text-[#757575] dark:text-[#8E8E8E]">
						Showing {visibleTeam.length} of {teamMembers.length} team members
					</p>
					<button
						type="button"
						onClick={() => setShowAll(prev => !prev)}
						className="inline-flex w-full items-center justify-center rounded-full border border-[#0C6E5F] px-6 py-2.5 text-sm font-medium text-[#0C6E5F] transition-colors hover:bg-[#0C6E5F] hover:text-white dark:border-[#4FD1B5] dark:text-[#4FD1B5] dark:hover:bg-[#4FD1B5] dark:hover:text-black sm:w-auto"
					>
						{showAll ? "Show Less" : `Load More Team (${remaining} more)`}
					</button>
				</div>
			)}
		</section>
	);
};

export default TeamSection;
