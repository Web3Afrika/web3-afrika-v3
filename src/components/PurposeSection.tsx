import { AnimatedText } from "./animated-text";
import { FadeIn, FadeInStagger } from "./FadeIn";

const PurposeSection = () => {
	return (
		<section className="container mx-auto w-11/12 py-8 md:py-12">
			<div className="mb-6 text-start md:mb-8">
				<AnimatedText
					el="h2"
					text={["Mission and vision"]}
					once
					className="mb-3 text-2xl font-semibold text-[#1F1F1F] dark:text-white md:text-4xl"
				/>
				<p className="max-w-4xl text-sm leading-relaxed text-[#525252] dark:text-[#C4C4C4] sm:text-base md:text-lg">
					We empower African builders and communities through free education,
					opportunities, and open participation in Web3.
				</p>
			</div>

			<FadeInStagger className="grid gap-6 md:grid-cols-2 md:gap-8">
				<FadeIn className="rounded-2xl border border-[#ECECEC] bg-[#FAFAFA] p-6 dark:border-[#222222] dark:bg-[#0B0B0B] md:p-8">
					<h3 className="text-xl font-semibold text-[#1F1F1F] dark:text-white md:text-2xl">
						Mission
					</h3>
					<div className="mt-6 divide-y divide-[#EAEAEA] dark:divide-[#1E1E1E]">
						<Detail
							title="Access to Education"
							description="Provides resources and training to help individuals understand and excel in Web3 technologies like blockchain, NFTs, DeFi, and DAOs."
						/>
						<Detail
							title="Skill Development"
							description="Equips participants with technical and entrepreneurial skills needed to succeed in the decentralized digital economy."
						/>
						<Detail
							title="Career Opportunities"
							description="Opens doors to exclusive jobs, internships, and collaborations in the Web3 space, tailored to African talent."
						/>
						<Detail
							title="Global Networking"
							description="Connects innovators, creators, and entrepreneurs with a worldwide network of Web3 leaders, partners, and investors."
						/>
						<Detail
							title="Empowering Communities"
							description="Builds inclusive and diverse communities that amplify African voices in global Web3 conversations."
						/>
					</div>
				</FadeIn>

				<FadeIn className="rounded-2xl border border-[#ECECEC] bg-[#FAFAFA] p-6 dark:border-[#222222] dark:bg-[#0B0B0B] md:p-8">
					<h3 className="text-xl font-semibold text-[#1F1F1F] dark:text-white md:text-2xl">
						Vision
					</h3>
					<div className="mt-6 divide-y divide-[#EAEAEA] dark:divide-[#1E1E1E]">
						<Detail
							title="Global Leadership"
							description="Envisions Africa and its diaspora leading innovations in Web3 technologies on the global stage."
						/>
						<Detail
							title="Diversity and Inclusion"
							description="Aims to create a decentralized ecosystem where African voices and perspectives are central to the conversation."
						/>
						<Detail
							title="Technological Advancement"
							description="Aspires to drive groundbreaking advancements in blockchain, DeFi, NFTs, and other Web3 sectors."
						/>
						<Detail
							title="Community Growth"
							description="Seeks to build a thriving network of innovators, creators, and leaders who collaborate to shape the future."
						/>
						<Detail
							title="Economic Transformation"
							description="Strives to unlock new economic opportunities for African communities through participation in the decentralized economy."
						/>
					</div>
				</FadeIn>
			</FadeInStagger>
		</section>
	);
};

const Detail = ({
	title,
	description,
}: {
	title: string;
	description: string;
}) => {
	return (
		<div className="py-4 first:pt-0 last:pb-0">
			<h4 className="mb-1.5 text-base font-semibold text-[#1F1F1F] dark:text-[#F0F0F0] md:text-lg">
				{title}
			</h4>
			<p className="text-sm leading-relaxed text-[#525252] dark:text-[#BDBDBD] md:text-base">
				{description}
			</p>
		</div>
	);
};

export default PurposeSection;
