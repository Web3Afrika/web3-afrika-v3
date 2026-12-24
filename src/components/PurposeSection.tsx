import { AnimatedText } from "./animated-text";
import { FadeIn, FadeInStagger } from "./FadeIn";

const PurposeSection = () => {
	return (
		<section className="container mx-auto w-11/12 py-14 md:py-20">
			<div className="mb-10 text-start md:mb-12">
				<p className="mb-2 text-sm font-medium text-[#0C6E5F] dark:text-[#4FD1B5]">
					Mission and Vision Statement
				</p>
				<AnimatedText
					el="h2"
					text={["Our Purpose and Vision"]}
					once
					className="mb-4 text-2xl font-semibold text-[#1F1F1F] dark:text-white md:text-4xl"
				/>
				<p className="max-w-4xl text-base leading-relaxed text-[#525252] dark:text-[#C4C4C4] md:text-xl">
					Our mission at Web3 Afrika is to empower African innovators and
					communities through education, opportunities, and inclusivity in the
					Web3 space. Guided by our vision, we strive to position Africa and its
					diaspora at the forefront of global Web3 innovation, shaping a
					decentralized future that is diverse, equitable, and transformative.
				</p>
			</div>

			<FadeInStagger className="grid gap-6 md:grid-cols-2 md:gap-8">
				<FadeIn className="rounded-2xl border border-[#ECECEC] bg-[#FAFAFA] p-6 dark:border-[#222222] dark:bg-[#0B0B0B] md:p-8">
					<DetailTitle title="Empowerment" supText="Mission" />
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
					<DetailTitle title="Innovation" supText="Vision" />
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

const DetailTitle = ({
	title,
	supText,
}: {
	title: string;
	supText: string;
}) => (
	<h3 className="flex items-center gap-3 text-xl font-semibold text-[#1F1F1F] dark:text-white md:text-3xl">
		<span>{title}</span>
		<span className="rounded-full border border-[#0C6E5F]/30 bg-[#0C6E5F]/10 px-3 py-0.5 text-xs font-medium text-[#0C6E5F] dark:border-[#4FD1B5]/30 dark:bg-[#4FD1B5]/10 dark:text-[#4FD1B5]">
			{supText}
		</span>
	</h3>
);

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
