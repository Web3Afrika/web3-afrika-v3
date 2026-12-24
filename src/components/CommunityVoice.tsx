import React from "react";
import { CommunityReview } from "./CommunityReview";
import { FadeIn, FadeInStagger } from "./FadeIn";

const CommunityVoice: React.FC = () => {
	return (
		<FadeInStagger className="container mx-auto w-11/12 py-14 md:py-20">
			<FadeIn className="mb-8">
				<h2 className="mb-2 text-2xl font-semibold text-[#1F1F1F] dark:text-white md:text-3xl">
					Voices of Innovation: What Our Community Says
				</h2>
				<p className="max-w-2xl text-sm text-[#525252] dark:text-[#BDBDBD] sm:text-base">
					Real stories from African builders, creators, and alumni shipping in
					Web3.
				</p>

				<CommunityReview />
			</FadeIn>
		</FadeInStagger>
	);
};

export default CommunityVoice;
