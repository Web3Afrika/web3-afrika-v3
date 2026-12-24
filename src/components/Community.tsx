import { DISCORD_URL } from "../lib/site";
import { AnimatedText } from "./animated-text";
import { FadeIn, FadeInStagger } from "./FadeIn";
import { Discord, X } from "./icons";

const CommunitySection = () => {
	return (
		<div className="container mx-auto w-11/12 py-14 md:py-20">
			<div className="mb-8 text-left">
				<AnimatedText
					el="h2"
					text={["Join Our Community"]}
					once
					className="mb-4 text-2xl font-semibold text-[#1F1F1F] dark:text-white md:text-4xl"
				/>
				<FadeIn className="max-w-2xl text-[#525252] dark:text-[#BDBDBD]">
					Connect with 12,500+ African developers, designers, and founders
					shipping Web3 products together.
				</FadeIn>
			</div>

			<FadeInStagger className="grid gap-8 md:grid-cols-2">
				<FadeIn className="flex flex-col items-center space-y-3 rounded-xl border border-[#ECECEC] bg-white p-8 text-center shadow-sm dark:border-[#222222] dark:bg-[#0A0A0A]">
					<X className="my-4 size-8 md:size-14" />
					<h3 className="text-lg font-semibold text-[#1F1F1F] dark:text-white md:text-2xl">
						X (Formerly Twitter)
					</h3>
					<p className="max-w-md p-2 text-sm leading-relaxed text-[#525252] dark:text-[#BDBDBD] md:text-base">
						Tune in to weekly X Spaces, live event coverage, ecosystem
						announcements, and spotlights on African Web3 builders.
					</p>
					<a
						target="_blank"
						rel="noopener noreferrer"
						href="https://x.com/web3afrika"
						className="rounded-full border border-[#0C6E5F] px-6 py-2.5 text-sm font-medium text-[#0C6E5F] transition duration-300 hover:bg-[#0C6E5F] hover:text-white dark:border-[#4FD1B5] dark:text-[#4FD1B5] dark:hover:bg-[#4FD1B5] dark:hover:text-black"
					>
						Follow @web3afrika
					</a>
				</FadeIn>

				<FadeIn className="flex flex-col items-center space-y-3 rounded-xl border border-[#ECECEC] bg-white p-8 text-center shadow-sm dark:border-[#222222] dark:bg-[#0A0A0A]">
					<Discord className="my-4 size-8 md:size-14" />
					<h3 className="text-lg font-semibold text-[#1F1F1F] dark:text-white md:text-2xl">
						Discord
					</h3>
					<p className="max-w-md p-2 text-sm leading-relaxed text-[#525252] dark:text-[#BDBDBD] md:text-base">
						Get hands-on developer help, team up for hackathons, access
						bounties, mentorship, and Web3 job opportunities across Africa.
					</p>
					<a
						target="_blank"
						rel="noopener noreferrer"
						href={DISCORD_URL}
						className="rounded-full bg-[#0C6E5F] px-6 py-2.5 text-sm font-medium text-white transition duration-300 hover:bg-[#0A5A4E]"
					>
						Join Discord Server
					</a>
				</FadeIn>
			</FadeInStagger>
		</div>
	);
};

export default CommunitySection;
