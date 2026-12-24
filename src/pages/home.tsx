import BlogHighlights from "../components/BlogHighlights";
import CommunityVoice from "../components/CommunityVoice";
import Hackathon from "../components/Hackathon";
import HeroDetails from "../components/HeroDetails";
import HomeStats from "../components/HomeStats";
import JsonLd from "../components/JsonLd";
import Partners from "../components/Partners";
import PressAndMedia from "../components/PressAndMedia";
import Seo from "../components/Seo";
import UpcomingEventBanner from "../components/UpcomingEventBanner";
import {
	breadcrumbSchema,
	upcomingEventSchema,
	webPageSchema,
} from "../lib/schema";
import { DEFAULT_DESCRIPTION } from "../lib/site";

const HOME_TITLE =
	"Web3 Afrika — Africa's Leading Non-Profit Web3 Builder Community";

export default function Home() {
	return (
		<>
			<Seo title={HOME_TITLE} description={DEFAULT_DESCRIPTION} path="/" />
			<JsonLd
				data={[
					webPageSchema({
						type: "WebPage",
						title: HOME_TITLE,
						description: DEFAULT_DESCRIPTION,
						path: "/",
					}),
					upcomingEventSchema(),
					breadcrumbSchema([{ name: "Home", path: "/" }]),
				]}
			/>
			<UpcomingEventBanner variant="compact" />
			<HeroDetails />
			<HomeStats />
			<Hackathon />
			<Partners />
			<PressAndMedia showPartnerships />
			<CommunityVoice />
			<BlogHighlights partial />
		</>
	);
}
