import AboutOverview from "../components/AboutOverview";
import CommunitySection from "../components/Community";
import Faq from "../components/Faq";
import JsonLd from "../components/JsonLd";
import PressAndMedia from "../components/PressAndMedia";
import PurposeSection from "../components/PurposeSection";
import Seo from "../components/Seo";
import Stats from "../components/Stats";
import TeamSection from "../components/Team";
import { faqs } from "../data/faqs";
import { breadcrumbSchema, faqSchema, webPageSchema } from "../lib/schema";

const ABOUT_TITLE = "About Web3 Afrika — Pan-African Non-Profit Web3 Community";
const ABOUT_DESCRIPTION =
	"Meet the team behind Web3 Afrika (web3afrika.eth), founded in April 2022 by Idris Olubisi. Discover our non-profit mission, 12,500+ member impact, media coverage, and ecosystem partnerships across Africa.";

export default function About() {
	return (
		<>
			<Seo title={ABOUT_TITLE} description={ABOUT_DESCRIPTION} path="/about" />
			<JsonLd
				data={[
					webPageSchema({
						type: "AboutPage",
						title: ABOUT_TITLE,
						description: ABOUT_DESCRIPTION,
						path: "/about",
					}),
					faqSchema(faqs),
					breadcrumbSchema([
						{ name: "Home", path: "/" },
						{ name: "About", path: "/about" },
					]),
				]}
			/>
			<AboutOverview />
			<Stats />
			<PurposeSection />
			<TeamSection />
			<PressAndMedia showPartnerships />
			<Faq />
			<CommunitySection />
		</>
	);
}
