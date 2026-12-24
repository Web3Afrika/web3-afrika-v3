// Verified third-party press features, media interviews, and community/ecosystem
// partnership highlights for Web3 Afrika. Used by PressAndMedia.tsx and schema.ts.
import DeveloperDaoLogo from "../assets/partners/d_d.svg";
import AccrueLogo from "../assets/press/accrue.svg";
import BusinessAfricaOnlineLogo from "../assets/press/business-africa-online.png";
import BusinessInsiderAfricaLogo from "../assets/press/business-insider-africa.svg";
import TechnextLogo from "../assets/press/technext-1.png";
import TechpointAfricaLogo from "../assets/press/techpoint-africa.png";

export interface PressMention {
	publication: string;
	category: string;
	title: string;
	summary: string;
	url: string;
	logo: string;
	/** Optional optical sizing adjustment so wide and square marks feel balanced. */
	logoClassName?: string;
}

export interface PartnershipHighlight {
	partner: string;
	role: string;
	title: string;
	summary: string;
	url: string;
}

export const pressMentions: PressMention[] = [
	{
		publication: "Business Insider Africa",
		category: "Press Feature",
		title:
			"Meet Idris Olubisi, the Nigerian Web3 pioneer building Africa's next generation of tech talent",
		summary:
			"Profiles Web3 Afrika's growth into one of Africa's largest blockchain developer communities empowering thousands of builders across the continent.",
		url: "https://africa.businessinsider.com/local/lifestyle/meet-idris-olubisi-the-nigerian-web3-pioneer-building-africas-next-generation-of-tech/w89mmn5",
		logo: BusinessInsiderAfricaLogo,
		logoClassName: "h-12 w-auto",
	},
	{
		publication: "Techpoint Africa",
		category: "Event Coverage",
		title:
			"The Build Afrika Summit Rallies Africa's Top Tech Talent to Build the Future of Decentralization",
		summary:
			"Covers Web3 Afrika's Build Afrika Summit bringing together African developers, founders, and ecosystem leaders from Morph, Gaia, and beyond.",
		url: "https://techpoint.africa/brandpress/the-build-afrika-summit-rallies-africas-top-tech-talent-to-build-the-future-of-decentralization/",
		logo: TechpointAfricaLogo,
		logoClassName: "h-12 w-12",
	},
	{
		publication: "Technext24",
		category: "Founder Spotlight",
		title:
			"Idris Olubisi is championing Web3 inclusion in Africa beyond limits",
		summary:
			"Spotlights Web3 Afrika's mission to make blockchain education open, practical, and inclusive for developers and creators across Africa.",
		url: "https://technext24.com/founders-spotlight/idris-olubisi-championing-web3-africa/",
		logo: TechnextLogo,
		logoClassName: "h-7 w-auto max-w-[116px] sm:max-w-[130px]",
	},
	{
		publication: "Developer DAO · DevNTell",
		category: "Video Showcase",
		title: "DevNTell — Web3 Afrika: Empowering African Web3 Builders",
		summary:
			"Official Developer DAO showcase highlighting Web3 Afrika's origin as a Developer DAO spin-off and its pan-African developer onboarding programs.",
		url: "https://www.youtube.com/watch?v=CS9BSzfiMLo",
		logo: DeveloperDaoLogo,
		logoClassName: "h-11 w-11",
	},
	{
		publication: "Business Africa Online",
		category: "Media Profile",
		title: "Idris Olubisi: From Code to Catalyst in Africa's Tech Communities",
		summary:
			"Explores how Web3 Afrika bridges African engineering talent with global decentralized protocols, mentorship, and open-source opportunities.",
		url: "https://businessafricaonline.com/idris-olubisi/",
		logo: BusinessAfricaOnlineLogo,
		logoClassName: "h-10 w-auto",
	},
	{
		publication: "Accrue",
		category: "Ecosystem Feature",
		title: "How Idris Olubisi Built A Global Career in Web3 From Nigeria",
		summary:
			"In-depth conversation on Web3 Afrika's educational mission, developer relations, and building global Web3 careers from Africa.",
		url: "https://blog.useaccrue.com/how-idris-olubisi-built-a-global-web3-career-from-nigeria",
		logo: AccrueLogo,
		logoClassName: "h-[20px] w-auto max-w-[128px]",
	},
];

export const partnershipHighlights: PartnershipHighlight[] = [
	{
		partner: "Blockfest Africa 2026",
		role: "Official Community Partner",
		title: "20 Community Ticket Scholarships for African Builders",
		summary:
			"Partnered with Blockfest Africa to sponsor 20 builders into one of the continent's premier Web3 gatherings.",
		url: "https://www.linkedin.com/posts/web3afrika_blockfest-africa-2026-is-calling-and-web3-activity-7514620679070068737-Fvyi",
	},
	{
		partner: "Monad Foundation × GIDA",
		role: "Co-Host & Ecosystem Partner",
		title: "Monad Foundation Blitz Lagos",
		summary:
			"Collaborated with Monad and Ginakev Digital Academy (GIDA) to host an intensive Lagos builder blitz accelerating Monad developer adoption.",
		url: "https://www.linkedin.com/posts/officialgida_were-happy-to-partner-with-web3afrika-for-activity-7448278481588772864-IAr0",
	},
	{
		partner: "Web3Bridge",
		role: "Community Training Partner",
		title: "Cohort XV Developer Onboarding Space",
		summary:
			"Partnered with Web3Bridge to guide aspiring African engineers through Cohort XV admissions, expectations, and career readiness.",
		url: "https://www.linkedin.com/posts/web3afrika_cohort-xv-is-open-if-you-have-been-thinking-activity-7453846892389629952-g3cR",
	},
	{
		partner: "Somnia Network",
		role: "Official Community Partner",
		title: "Somnia DevCircle Lagos Meetup",
		summary:
			"Co-hosted a technical, builder-only Lagos gathering at The Zone helping developers ship real products on Somnia.",
		url: "https://www.linkedin.com/posts/web3afrika_were-excited-to-announce-that-we-are-the-activity-7402692926402678784-clRD",
	},
	{
		partner: "OSCAFest & Hedera",
		role: "Open-Source Ecosystem Partner",
		title: "OSCAFest Scholarships & Hedera Developer Track",
		summary:
			"Provided 100% and 50% OSCAFest tickets to open-source contributors alongside mentor-backed Hedera developer grant tracks.",
		url: "https://www.linkedin.com/posts/web3afrika_web3afrika-africaintech-opensource-activity-7356979823681970176-qUQ9",
	},
	{
		partner: "Arbitrum & Oasis Onchain",
		role: "Builders Event Co-Host",
		title: "Web3 Afrika Builders Event (Lagos)",
		summary:
			"Convened African developers, founders, and ecosystem mentors for hands-on Layer 2 workshops and collaborative hacking.",
		url: "https://luma.com/c1qjbb32",
	},
];
