import { DISCORD_URL } from "../lib/site";
import CollabButton from "./CollabButton";
import DonateButton from "./DonateButton";
import { FadeIn } from "./FadeIn";

const DonateSection = () => {
	return (
		<FadeIn className="partner container relative mx-auto mb-10 w-11/12 rounded-2xl bg-black bg-contain bg-right bg-no-repeat dark:border dark:border-[#1E1E1E] dark:bg-[#0A0A0A] md:top-44 md:mb-0 md:py-12">
			<div className="p-6 md:px-10 md:py-8">
				<div className="col-span-full flex max-w-2xl flex-col justify-center space-y-5 md:col-span-1">
					<p className="text-xs font-semibold uppercase tracking-wider text-[#4FD1B5]">
						Partner, Sponsor, Donate, or Build With Us
					</p>
					<h2 className="max-w-lg text-2xl font-semibold leading-snug text-white md:text-4xl">
						Ready to Shape Africa&apos;s Web3 Future Together?
					</h2>
					<p className="max-w-lg text-sm leading-relaxed text-[#E6E6E6] sm:text-base">
						Co-host developer events, sponsor free builder programs, donate to
						keep Web3 education accessible, or join 12,500+ African builders in
						our community.
					</p>
					<div className="grid grid-cols-1 gap-3 pt-1 sm:flex sm:flex-wrap sm:items-center">
						<DonateButton label="Donate Now" />
						<CollabButton
							label="Partner or Sponsor"
							fullWidthMobile
							className="border-white/35 bg-white/10 px-6 py-2.5 text-white shadow-none hover:border-white hover:bg-white hover:text-black dark:border-white/35 dark:bg-white/10 dark:text-white dark:hover:bg-white dark:hover:text-black sm:py-3 sm:text-base md:py-3"
						/>
						<a
							href={DISCORD_URL}
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex w-full items-center justify-center whitespace-nowrap rounded-full border border-[#4FD1B5]/40 px-6 py-2.5 text-sm font-medium text-[#4FD1B5] transition-colors hover:bg-[#4FD1B5]/15 sm:w-auto sm:py-3 sm:text-base"
						>
							Join Discord
						</a>
					</div>
				</div>
			</div>
		</FadeIn>
	);
};

export default DonateSection;
