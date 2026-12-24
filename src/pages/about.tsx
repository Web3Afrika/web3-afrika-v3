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

const ABOUT_TITLE = "About Web3 Afrika | Non-Profit Web3 Builder Community";
const ABOUT_DESCRIPTION =
	"Meet the Web3 Afrika team, founded by Idris Olubisi and powered by Innovanza Empowerment Foundation for African builders.";

export default function About() {
	return (
		<>
			<Seo
				title={ABOUT_TITLE}
				description={ABOUT_DESCRIPTION}
				path="/about"
				category="brand"
			/>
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
