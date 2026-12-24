import BlogHighlights from "../components/BlogHighlights";
import CommunityVoice from "../components/CommunityVoice";
import Hackathon from "../components/Hackathon";
import HeroDetails from "../components/HeroDetails";
import HomeStats from "../components/HomeStats";
import JsonLd from "../components/JsonLd";
import NewsPulse from "../components/NewsPulse";
import Partners from "../components/Partners";
import PressAndMedia from "../components/PressAndMedia";
import Seo from "../components/Seo";
import UpcomingEventBanner from "../components/UpcomingEventBanner";
import VideoShowcase from "../components/VideoShowcase";
import WaysToEngage from "../components/WaysToEngage";
import XUpdatesSection from "../components/XUpdatesSection";
import {
	breadcrumbSchema,
	upcomingEventSchema,
	webPageSchema,
} from "../lib/schema";
import { DEFAULT_DESCRIPTION } from "../lib/site";

const HOME_TITLE = "Web3 Afrika | Leading Pan-African Web3 Builder Community";

export default function Home() {
	return (
		<>
			<Seo
				title={HOME_TITLE}
				description={DEFAULT_DESCRIPTION}
				path="/"
				category="brand"
			/>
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
			{/* 1. Live Pulse & First Impression */}
			<UpcomingEventBanner variant="compact" />
			<HeroDetails />

			{/* 2. Who We Are & Measurable Impact */}
			<HomeStats />

			{/* 3. Choose Your Path: Join, Partner on Events, Sponsor, or Donate */}
			<WaysToEngage />

			{/* 4. Proof of Execution: Flagship Events & Weekly Cadence */}
			<Hackathon />

			{/* 5. Ecosystem & Institutional Credibility */}
			<Partners />
			<PressAndMedia showPartnerships compact />

			{/* 6. Human Social Proof from Real Builders */}
			<CommunityVoice />

			{/* 7. Ongoing Activity & Ecosystem Pulse */}
			<VideoShowcase />
			<XUpdatesSection />
			<BlogHighlights partial />
			<NewsPulse />
		</>
	);
}
