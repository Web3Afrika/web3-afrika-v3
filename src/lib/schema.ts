// schema.org JSON-LD builders. Kept data-driven from src/constants.ts so the
// structured data stays in sync with what's rendered on the page.
import {
	coOrganizedEvents,
	featuredUpcomingEvent,
	majorEventsList,
	teamMembers,
	upcomingEvents,
} from "../constants";
import { pressMentions } from "../data/press";
import {
	absoluteUrl,
	CALENDAR_URL,
	CONTACT_EMAIL,
	DEFAULT_DESCRIPTION,
	DEFAULT_OG_IMAGE,
	FOUNDER,
	FOUNDING_DATE,
	ORG_SAME_AS,
	SITE_NAME,
	SITE_URL,
} from "./site";

const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const FOUNDER_ID = `${SITE_URL}/#idris-olubisi`;

/** The organization entity — emitted site-wide. */
export function organizationSchema() {
	return {
		"@context": "https://schema.org",
		"@type": ["Organization", "EducationalOrganization", "NGO"],
		"@id": ORG_ID,
		name: SITE_NAME,
		legalName: "Innovanza Empowerment Foundation",
		alternateName: ["Web3Afrika", "Web3Afrika Community", "web3afrika.eth"],
		brand: {
			"@type": "Brand",
			name: "Web3Afrika",
			description:
				"Web3Afrika is a trademark of Web3Afrika Community, powered by Innovanza Empowerment Foundation.",
		},
		parentOrganization: {
			"@type": "NGO",
			name: "Innovanza Empowerment Foundation",
		},
		url: SITE_URL,
		logo: absoluteUrl("/web3afrika-logo.png"),
		image: DEFAULT_OG_IMAGE,
		description: DEFAULT_DESCRIPTION,
		slogan: "Empowering African Web3 Builders",
		foundingDate: FOUNDING_DATE,
		email: CONTACT_EMAIL,
		contactPoint: [
			{
				"@type": "ContactPoint",
				contactType: "partnerships",
				email: CONTACT_EMAIL,
				url: CALENDAR_URL,
				availableLanguage: "English",
			},
		],
		areaServed: {
			"@type": "Continent",
			name: "Africa",
		},
		knowsAbout: [
			"Web3 in Africa",
			"African Blockchain Developer Community",
			"Web3 Education",
			"Smart Contracts",
			"Solidity",
			"Blockchain",
			"DeFi",
			"Layer 2 Scaling",
			"Web3 Hackathons in Africa",
			"Developer Relations",
			"Open-Source Software",
		],
		sameAs: ORG_SAME_AS,
		subjectOf: pressMentions.map(item => ({
			"@type": "Article",
			headline: item.title,
			url: item.url,
			publisher: {
				"@type": "Organization",
				name: item.publication,
			},
		})),
		founder: { "@id": FOUNDER_ID },
		member: teamMembers.map(m =>
			// Reference the founder's canonical Person node (defined by
			// founderSchema) instead of duplicating it as an anonymous member.
			m.name === FOUNDER.name
				? { "@id": FOUNDER_ID }
				: {
						"@type": "Person",
						name: m.name,
						jobTitle: m.role,
						sameAs: [m.twitterLink, m.linkedinLink].filter(Boolean),
					},
		),
	};
}

/** The website entity — emitted site-wide. */
export function websiteSchema() {
	return {
		"@context": "https://schema.org",
		"@type": "WebSite",
		"@id": WEBSITE_ID,
		name: SITE_NAME,
		url: SITE_URL,
		description: DEFAULT_DESCRIPTION,
		inLanguage: "en",
		publisher: { "@id": ORG_ID },
	};
}

/** Founder (Idris Olubisi) — drives person/knowledge-panel results. */
export function founderSchema() {
	const idris = teamMembers.find(m => m.name === FOUNDER.name);
	return {
		"@context": "https://schema.org",
		"@type": "Person",
		"@id": FOUNDER_ID,
		name: FOUNDER.name,
		jobTitle: FOUNDER.jobTitle,
		description:
			"Founder of Web3 Afrika, software engineer, and developer relations expert championing Web3 education and inclusion across Africa.",
		...(idris ? { image: absoluteUrl(idris.image) } : {}),
		url: "https://blog.idrisolubisi.com",
		worksFor: { "@id": ORG_ID },
		knowsAbout: FOUNDER.knowsAbout,
		sameAs: FOUNDER.sameAs,
	};
}

export function webPageSchema({
	type = "WebPage",
	title,
	description,
	path,
}: {
	type?: "WebPage" | "AboutPage" | "CollectionPage";
	title: string;
	description: string;
	path: string;
}) {
	const url = absoluteUrl(path);
	return {
		"@context": "https://schema.org",
		"@type": type,
		"@id": `${url}#webpage`,
		url,
		name: title,
		description,
		inLanguage: "en",
		isPartOf: { "@id": WEBSITE_ID },
		about: { "@id": ORG_ID },
		mainEntity: { "@id": ORG_ID },
		speakable: {
			"@type": "SpeakableSpecification",
			cssSelector: ["h1", "h2", "summary"],
		},
	};
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
	return {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: items.map((item, i) => ({
			"@type": "ListItem",
			position: i + 1,
			name: item.name,
			item: absoluteUrl(item.path),
		})),
	};
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
	return {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: faqs.map(f => ({
			"@type": "Question",
			name: f.question,
			acceptedAnswer: { "@type": "Answer", text: f.answer },
		})),
	};
}

/** Featured upcoming online event (e.g. Saturday X Space). */
export function upcomingEventSchema() {
	return {
		"@context": "https://schema.org",
		"@type": "Event",
		name: featuredUpcomingEvent.title,
		description: featuredUpcomingEvent.summary,
		startDate: featuredUpcomingEvent.startDate,
		endDate: featuredUpcomingEvent.endDate,
		eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
		eventStatus: "https://schema.org/EventScheduled",
		isAccessibleForFree: true,
		image: DEFAULT_OG_IMAGE,
		url: featuredUpcomingEvent.link,
		location: {
			"@type": "VirtualLocation",
			url: featuredUpcomingEvent.link,
		},
		organizer: { "@id": ORG_ID },
	};
}

/** Events page: ItemList covering flagship community events and recorded workshops/spaces. */
export function eventsListSchema() {
	const flagshipItems = majorEventsList.map(e => ({
		name: e.title,
		description: e.description,
		url: absoluteUrl("/events"),
	}));
	const coOrganizedItems = coOrganizedEvents.map(e => ({
		name: `${e.title} (${e.year})`,
		description: e.description,
		url: e.link,
	}));
	const workshopItems = upcomingEvents.map(e => ({
		name: e.name,
		description: `${e.platform} hosted by Web3 Afrika`,
		url: e.link,
	}));

	return {
		"@context": "https://schema.org",
		"@type": "ItemList",
		name: "Web3 Afrika Events, Workshops & Spaces",
		itemListElement: [
			...flagshipItems,
			...coOrganizedItems,
			...workshopItems,
		].map((e, i) => ({
			"@type": "ListItem",
			position: i + 1,
			name: e.name,
			description: e.description,
			url: e.url,
		})),
	};
}

interface BlogSchemaPost {
	title: string;
	link: string;
	pubDate?: string;
	author?: string;
	description?: string;
	image?: string;
}

/** Blog page: an ItemList of BlogPosting entries linking to Hashnode. */
export function blogListSchema(posts: BlogSchemaPost[]) {
	return {
		"@context": "https://schema.org",
		"@type": "ItemList",
		name: "Web3 Afrika Blog",
		itemListElement: posts.map((p, i) => {
			const parsedDate = p.pubDate ? Date.parse(p.pubDate) : Number.NaN;
			return {
				"@type": "ListItem",
				position: i + 1,
				item: {
					"@type": "BlogPosting",
					headline: p.title,
					url: p.link,
					...(p.description ? { description: p.description } : {}),
					...(p.image ? { image: p.image } : {}),
					...(!Number.isNaN(parsedDate)
						? { datePublished: new Date(parsedDate).toISOString() }
						: {}),
					author: {
						"@type": "Person",
						name: p.author || SITE_NAME,
					},
					publisher: { "@id": ORG_ID },
				},
			};
		}),
	};
}
