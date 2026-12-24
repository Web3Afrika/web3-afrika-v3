import { Link } from "react-router-dom";
import { FadeIn } from "./FadeIn";
import { ChevronRight } from "./icons";
import StatData from "./stat-data";

const HomeStats = () => {
	return (
		<section className="container mx-auto w-11/12 py-10 md:py-20">
			<FadeIn className="mb-10 max-w-4xl text-start md:mb-12">
				<h2 className="mb-4 text-balance text-2xl font-medium leading-snug text-[#1F1F1F] dark:text-white md:text-3xl">
					Web3 Afrika empowers Africans to lead in Web3 through education,
					opportunities, and community.
				</h2>
				<p className="text-sm leading-relaxed text-[#525252] dark:text-[#C4C4C4] sm:text-base md:text-lg">
					Founded in April 2022 as a Developer DAO spin-off, Web3 Afrika is one
					of Africa&apos;s largest and most active non-profit Web3 builder
					communities, uniting 12,500+ members, 2,100+ African developers, and
					22+ global ecosystem partners through free hackathons, workshops,
					bounties, and mentorship.
				</p>
				<Link
					to="/about"
					className="mt-4 inline-flex items-center gap-2 font-medium text-[#0C6E5F] transition-colors hover:underline dark:text-[#4FD1B5]"
				>
					<span>Mission and Vision Statement</span>
					<ChevronRight />
				</Link>
			</FadeIn>
			<StatData />
		</section>
	);
};

export default HomeStats;
