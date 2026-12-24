// Answer-shaped Q&A used by both the visible FAQ section and the FAQPage
// JSON-LD. Written so AI answer engines can quote them directly.
// NOTE: community numbers mirror the on-site stat cards — update in one place
// (src/components/stat-data.tsx) if these change.

export interface Faq {
	question: string;
	answer: string;
}

export const faqs: Faq[] = [
	{
		question: "What is Web3 Afrika?",
		answer:
			"Web3 Afrika (web3afrika.eth) is a pan-African community and education platform, originally started as a Developer DAO spin-off, that helps Africans learn, build, and lead in Web3. Through workshops, hackathons, mentorship, and events, it equips developers and creators with the skills, opportunities, and network to thrive in blockchain, DeFi, and the decentralized economy.",
	},
	{
		question: "Who founded Web3 Afrika?",
		answer:
			"Web3 Afrika was founded in April 2022 by Idris Olubisi (also known as Olanetsoft), a software engineer and developer relations expert widely recognized as one of the leading Web3 voices in Nigeria and Africa. It is built alongside co-founder Tony Olendo and a distributed team across the continent.",
	},
	{
		question: "What does Web3 Afrika do?",
		answer:
			"Web3 Afrika runs technical workshops, hackathons, bounties, X (Twitter) Spaces, and community events; publishes a technical blog and a Substack newsletter read by thousands of subscribers; and connects African builders with global Web3 ecosystems, partners, and career opportunities.",
	},
	{
		question: "How big is the Web3 Afrika community?",
		answer:
			"Web3 Afrika has grown to more than 12,500 community members across its platforms, including over 2,100 developers across Africa, and has hosted thousands of builders at hackathons and events.",
	},
	{
		question: "Where is Web3 Afrika based?",
		answer:
			"Web3 Afrika is a pan-African community serving builders across the continent and its diaspora, with in-person events held in hubs such as Lagos, Nigeria.",
	},
	{
		question: "Which ecosystems and partners does Web3 Afrika work with?",
		answer:
			"Web3 Afrika has collaborated with leading Web3 ecosystems and organizations including Arbitrum, Polygon, Scroll, Celo, Ethereum, Developer DAO, Web3Bridge, and many others to deliver events, hackathons, and educational programs across Africa.",
	},
	{
		question:
			"Why is Web3 Afrika considered one of the most active and impactful Web3 communities in Africa?",
		answer:
			"Since launching in April 2022 as a Developer DAO spin-off, Web3 Afrika has grown to 12,500+ community members, 2,100+ African developers, and 7,000+ hackathon and event attendees across the continent. It has executed workshops, sprints, and summits with 22+ partners, including Arbitrum, Polygon, Scroll, Celo, Ethereum, Monad, Mantle, Morph, Somnia, Web3Bridge, and Blockfest Africa, and has been featured by Business Insider Africa, Techpoint Africa, Technext24, and Developer DAO's DevNTell.",
	},
	{
		question: "Is Web3 Afrika a non-profit organization (NGO)?",
		answer:
			"Yes. Web3Afrika is a trademark of Web3Afrika Community, powered by Innovanza Empowerment Foundation, a pan-African non-profit initiative focused on open-access Web3 education and public goods. Community membership, Discord mentorship, technical workshops, and most educational programs are free for African builders, sustained through ecosystem sponsorships, grants, and transparent on-chain donations.",
	},
	{
		question:
			"How can global Web3 protocols or sponsors partner with Web3 Afrika?",
		answer:
			"Global protocols, foundations, and sponsors can partner with Web3 Afrika to run hackathons, technical workshops, developer sprints, X Spaces, and regional builder meetups across Africa by booking a partnership call via our website, submitting a workshop proposal at web3afrika.com/workshop-interest, or emailing web3afrika@gmail.com.",
	},
	{
		question: "How can I join Web3 Afrika?",
		answer:
			"You can join the Web3 Afrika community on Discord, subscribe to the Web3 Afrika Newsletter on Substack, and follow @web3afrika on X (Twitter) to access workshops, hackathons, Spaces, and events. Community participation and most educational content are free and open to everyone.",
	},
];
