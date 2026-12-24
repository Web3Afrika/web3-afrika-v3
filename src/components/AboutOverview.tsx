import ScrollGroupPhoto from "../assets/conferences/conference-1.jpeg";
import BuildAfrikaGroupPhoto from "../assets/events/build-afrika4.jpeg";
import MonadGroupPhoto from "../assets/events/Monad_7.jpg";
import MantleGroupPhoto from "../assets/events/WEB3AfrikaXMantle-10.jpg";
import { AnimatedText } from "./animated-text";
import { FadeIn } from "./FadeIn";
import { SkeletonImage } from "./SkeletonImage";

const communityGroupPhotos = [
	{
		src: MonadGroupPhoto,
		alt: "Web3 Afrika community group photo at Monad Blitz Lagos",
		caption: "Monad Blitz × Web3Afrika",
	},
	{
		src: ScrollGroupPhoto,
		alt: "African builders gathered at the Web3 Afrika and Scroll community meetup",
		caption: "Web3 Afrika × Scroll Community",
	},
	{
		src: MantleGroupPhoto,
		alt: "Speakers and community leads at Web3Afrika x Mantle",
		caption: "Web3Afrika × Mantle",
	},
];

const AboutOverview = () => {
	return (
		<section className="relative mt-6 pb-4 transition-all duration-300 md:mt-10 md:pb-6">
			<FadeIn className="container mx-auto w-11/12 space-y-5 text-start">
				<div className="inline-flex items-center gap-2 rounded-full border border-[#0C6E5F]/30 bg-[#0C6E5F]/10 px-3.5 py-1.5 text-xs font-medium text-[#0C6E5F] dark:border-[#4FD1B5]/30 dark:bg-[#4FD1B5]/10 dark:text-[#4FD1B5] md:text-sm">
					<span>Pan-African Non-Profit &bull; Est. April 2022</span>
				</div>

				<AnimatedText
					el="h1"
					text={["Building Africa’s Web3", "Future Together"]}
					once
					className="max-w-2xl text-3xl font-semibold leading-tight text-[#1F1F1F] dark:text-white md:text-5xl"
				/>

				<div className="border-b border-[#ECECEC] dark:border-[#222222]"></div>

				<p className="max-w-4xl text-base leading-relaxed text-[#525252] dark:text-[#C4C4C4] md:text-xl">
					Web3 Afrika is dedicated to equipping African innovators, builders,
					and creators with access to education, opportunities, and resources in
					the Web3 space. Our platform champions diversity and inclusion,
					ensuring African voices lead the global conversation on blockchain,
					DeFi, NFTs, and beyond.
				</p>
			</FadeIn>

			{/* Community group photo gallery */}
			<div className="container mx-auto mt-6 w-11/12 space-y-4 md:mt-8">
				<figure className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#ECECEC] dark:border-[#222222] md:aspect-[21/10]">
					<SkeletonImage
						src={BuildAfrikaGroupPhoto}
						alt="Hundreds of African Web3 builders smiling together at the Build Afrika community event"
						loading="eager"
						wrapperClassName="h-full w-full"
						className="h-full w-full object-cover object-center"
					/>
					<figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent px-4 py-3 text-xs font-medium text-white md:px-6 md:py-4 md:text-sm">
						Build Afrika: Hundreds of African developers, founders, and creators
						building together in Lagos
					</figcaption>
				</figure>

				<div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
					{communityGroupPhotos.map(photo => (
						<figure
							key={photo.caption}
							className="group relative aspect-[16/10] overflow-hidden rounded-xl border border-[#ECECEC] dark:border-[#222222]"
						>
							<SkeletonImage
								src={photo.src}
								alt={photo.alt}
								wrapperClassName="h-full w-full"
								className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
							/>
							<figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent px-4 py-2.5 text-xs font-medium text-white md:text-sm">
								{photo.caption}
							</figcaption>
						</figure>
					))}
				</div>
			</div>
		</section>
	);
};

export default AboutOverview;
