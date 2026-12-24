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
				<p className="max-w-4xl text-base text-[#525252] dark:text-[#BDBDBD] md:text-xl">
					Hear from the builders, creators, and pioneers across Africa and the
					diaspora who are driving change, breaking barriers, and shaping the
					future of Web3 with Web3 Afrika
				</p>

				<CommunityReview />
			</FadeIn>
		</FadeInStagger>
	);
};

export default CommunityVoice;
