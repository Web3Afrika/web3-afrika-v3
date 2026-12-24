import DonateButton from "./DonateButton";
import { FadeIn } from "./FadeIn";

const DonateSection = () => {
	return (
		<FadeIn className="partner container relative mx-auto mb-10 w-11/12 rounded-2xl bg-black bg-contain bg-right bg-no-repeat dark:border dark:border-[#1E1E1E] dark:bg-[#0A0A0A] md:top-44 md:mb-0 md:py-12">
			<div className="p-6 md:px-10 md:py-8">
				<div className="col-span-full flex flex-col justify-center space-y-6 md:col-span-1">
					<h2 className="max-w-[250px] text-xl text-white md:max-w-lg md:text-4xl">
						Partner with Us to Shape the Future
					</h2>
					<p className="max-w-md text-base leading-relaxed text-[#E6E6E6]">
						Join us in empowering African innovators and communities. Your
						support drives education, opportunities, and diversity in the Web3
						revolution.
					</p>
					<DonateButton />
				</div>
			</div>
		</FadeIn>
	);
};

export default DonateSection;
