import React from "react";
import { CommunityReview } from "./CommunityReview";
import { FadeIn, FadeInStagger } from "./FadeIn";

const CommunityVoice: React.FC = () => {
	return (
		<FadeInStagger className="container mx-auto w-11/12 py-8 md:py-12">
			<FadeIn>
				<h2 className="mb-1.5 text-2xl font-semibold text-[#1F1F1F] dark:text-white md:text-3xl">
					From the community
				</h2>
				<p className="text-sm text-[#525252] dark:text-[#BDBDBD] sm:text-base">
					Stories from African builders, creators, and alumni shipping in Web3.
				</p>

				<CommunityReview />
			</FadeIn>
		</FadeInStagger>
	);
};

export default CommunityVoice;
