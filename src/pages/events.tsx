import { useState } from "react";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { AnimatedText } from "../components/animated-text";
import { FadeIn } from "../components/FadeIn";
import { ArrowRight } from "../components/icons";
import JsonLd from "../components/JsonLd";
import Seo from "../components/Seo";
import { SkeletonImage } from "../components/SkeletonImage";
import UpcomingEventBanner from "../components/UpcomingEventBanner";
import {
	coOrganizedEvents,
	majorEventsList,
	upcomingEvents,
} from "../constants";
import {
	breadcrumbSchema,
	eventsListSchema,
	upcomingEventSchema,
	webPageSchema,
} from "../lib/schema";
import { DISCORD_URL } from "../lib/site";

const EVENTS_TITLE = "Web3 Afrika Events | Hackathons, Workshops & X Spaces";
const EVENTS_DESCRIPTION =
	"Join Web3 Afrika X Spaces, hackathons, developer sprints (Mantle, Monad, Arbitrum, Scroll), and free workshops in Africa.";

const INITIAL_CO_ORGANIZED = 6;
const INITIAL_SESSIONS = 8;

export default function Events() {
	const [showAllCoOrganized, setShowAllCoOrganized] = useState(false);
	const [visibleSessionsCount, setVisibleSessionsCount] =
		useState(INITIAL_SESSIONS);

	const visibleCoOrganized = showAllCoOrganized
		? coOrganizedEvents
		: coOrganizedEvents.slice(0, INITIAL_CO_ORGANIZED);
	const visibleSessions = upcomingEvents.slice(0, visibleSessionsCount);
	const remainingSessions = Math.max(
		0,
		upcomingEvents.length - visibleSessions.length,
	);

	return (
		<>
			<Seo
				title={EVENTS_TITLE}
				description={EVENTS_DESCRIPTION}
				path="/events"
				category="programs"
			/>
			<JsonLd
				data={[
					webPageSchema({
						type: "CollectionPage",
						title: EVENTS_TITLE,
						description: EVENTS_DESCRIPTION,
						path: "/events",
					}),
					upcomingEventSchema(),
					eventsListSchema(),
					breadcrumbSchema([
						{ name: "Home", path: "/" },
						{ name: "Events", path: "/events" },
					]),
				]}
			/>
			<section className="container mx-auto mt-6 w-11/12 pb-8 md:mt-10 md:pb-12">
				<div className="mb-6 space-y-5 text-start md:mb-8">
					<AnimatedText
						el="h1"
						text={["Building a Decentralized", "Future Together"]}
						once
						className="text-2xl font-semibold leading-tight text-[#1F1F1F] dark:text-white sm:text-4xl md:max-w-3xl md:text-5xl"
					/>

					<UpcomingEventBanner variant="card" />

					<div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#ECECEC] bg-[#FAFAFA] p-6 dark:border-[#222222] dark:bg-[#0D0D0D] md:flex-row md:items-center">
						<div className="space-y-1">
							<p className="text-xs font-medium uppercase tracking-wider text-[#0C6E5F] dark:text-[#4FD1B5]">
								Ongoing Programs &amp; Collaborations
							</p>
							<p className="max-w-2xl text-sm text-[#525252] dark:text-[#C4C4C4] md:text-base">
								We run hackathons, technical workshops, X Spaces, and in-person
								builder meetups across Africa. Join Discord for event
								announcements or partner with us to host a workshop.
							</p>
						</div>
						<div className="grid grid-cols-1 gap-2.5 sm:flex sm:flex-wrap sm:gap-3">
							<a
								href={DISCORD_URL}
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex w-full items-center justify-center whitespace-nowrap rounded-full bg-[#0C6E5F] px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#0A5A4E] sm:w-auto sm:px-5 sm:text-sm"
							>
								Get Event Alerts
							</a>
							<a
								href="/workshop-interest"
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex w-full items-center justify-center whitespace-nowrap rounded-full border border-[#0C6E5F] px-4 py-2.5 text-xs font-medium text-[#0C6E5F] transition-colors hover:bg-[#0C6E5F] hover:text-white dark:border-[#4FD1B5] dark:text-[#4FD1B5] dark:hover:bg-[#4FD1B5] dark:hover:text-black sm:w-auto sm:px-5 sm:text-sm"
							>
								Host a Workshop
							</a>
							<a
								href="https://luma.com/user/usr-mtDoctanOoTM8s7"
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex w-full items-center justify-center whitespace-nowrap rounded-full border border-[#D4D4D4] px-4 py-2.5 text-xs font-medium text-[#1F1F1F] transition-colors hover:border-[#0C6E5F] hover:text-[#0C6E5F] dark:border-[#333333] dark:text-[#E5E4E4] dark:hover:border-[#4FD1B5] dark:hover:text-[#4FD1B5] sm:w-auto sm:px-5 sm:text-sm"
							>
								View Event Archive on Luma
							</a>
						</div>
					</div>

					<AnimatedText
						el="h2"
						text={["Past Events"]}
						once
						className="mb-4 text-base font-medium text-[#292929] dark:text-[#E5E4E4] md:text-3xl"
					/>
				</div>

				{majorEventsList.map(eventItem => (
					<FadeIn
						key={eventItem.id}
						className="mb-8 rounded-xl border border-[#ECECEC] bg-[#FAFAFA] p-4 dark:border-[#1E1E1E] dark:bg-[#0A0A0A] md:mb-10 md:p-7"
					>
						<div className="mb-2 flex items-start justify-between gap-3">
							<h3 className="text-lg font-semibold leading-snug text-[#1F1F1F] dark:text-white md:text-3xl">
								{eventItem.title}
							</h3>
							<span className="shrink-0 rounded-full border border-[#0C6E5F]/30 bg-[#0C6E5F]/10 px-3 py-0.5 text-xs font-medium text-[#0C6E5F] dark:border-[#4FD1B5]/30 dark:bg-[#4FD1B5]/10 dark:text-[#4FD1B5]">
								{eventItem.date}
							</span>
						</div>
						<p className="max-w-4xl text-sm leading-relaxed text-[#525252] dark:text-[#BDBDBD] md:text-lg">
							{eventItem.description}
						</p>
						<p className="mt-3 text-[11px] font-medium uppercase tracking-wider text-[#757575] dark:text-[#8E8E8E] md:hidden">
							Swipe to explore photos &rarr;
						</p>
						<div className="mt-2 md:mt-6">
							<Swiper
								slidesPerView={"auto"}
								spaceBetween={14}
								autoplay={{
									delay: 2500,
									disableOnInteraction: false,
								}}
								modules={[Autoplay]}
								loop={true}
							>
								{eventItem.images.map(img => (
									<SwiperSlide key={img.id} className="w-fit">
										<SkeletonImage
											src={img.src}
											alt={`${eventItem.title} photo ${img.id}`}
											wrapperClassName="size-48 rounded-lg md:size-72 lg:size-[375px]"
											className="h-full w-full object-cover"
										/>
									</SwiperSlide>
								))}
							</Swiper>
						</div>
					</FadeIn>
				))}
				{/* Co-Organized, Satellite & Ecosystem Partner Events */}
				<div className="mb-10 md:mb-12">
					<div className="mb-5 flex flex-col justify-between gap-2 md:mb-6 md:flex-row md:items-end">
						<div>
							<p className="mb-2 text-xs font-medium uppercase tracking-wider text-[#0C6E5F] dark:text-[#4FD1B5]">
								Co-Hosted &amp; Partner Programs
							</p>
							<AnimatedText
								el="h2"
								text={["Co-Organized & Ecosystem Events"]}
								once
								className="text-base font-medium text-[#292929] dark:text-[#E5E4E4] md:text-3xl"
							/>
						</div>
					</div>
					<FadeIn className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
						{visibleCoOrganized.map(event => (
							<a
								key={event.id}
								href={event.link}
								target="_blank"
								rel="noopener noreferrer"
								className="group flex flex-col justify-between rounded-xl border border-[#ECECEC] bg-[#FAFAFA] p-5 transition-all duration-200 hover:border-[#0C6E5F] dark:border-[#222222] dark:bg-[#0E0E0E] dark:hover:border-[#4FD1B5]"
							>
								<div className="space-y-2.5">
									<div className="flex flex-wrap items-center justify-between gap-2">
										<span className="text-xs font-medium text-[#0C6E5F] dark:text-[#4FD1B5]">
											{event.role}
										</span>
										<span className="rounded-full border border-[#0C6E5F]/30 bg-[#0C6E5F]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#0C6E5F] dark:border-[#4FD1B5]/30 dark:bg-[#4FD1B5]/10 dark:text-[#4FD1B5]">
											{event.year}
										</span>
									</div>
									<h3 className="text-base font-semibold leading-snug text-[#1F1F1F] transition-colors group-hover:text-[#0C6E5F] dark:text-white dark:group-hover:text-[#4FD1B5]">
										{event.title}
									</h3>
									<p className="text-xs leading-relaxed text-[#525252] dark:text-[#BDBDBD] md:text-sm">
										{event.description}
									</p>
								</div>
								<span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[#0C6E5F] dark:text-[#4FD1B5]">
									<span>View Event</span>
									<span aria-hidden="true">&rarr;</span>
								</span>
							</a>
						))}
					</FadeIn>
					{coOrganizedEvents.length > INITIAL_CO_ORGANIZED && (
						<div className="mt-6 flex justify-center">
							<button
								type="button"
								onClick={() => setShowAllCoOrganized(prev => !prev)}
								className="inline-flex w-full items-center justify-center rounded-full border border-[#0C6E5F] px-6 py-2.5 text-sm font-medium text-[#0C6E5F] transition-colors hover:bg-[#0C6E5F] hover:text-white dark:border-[#4FD1B5] dark:text-[#4FD1B5] dark:hover:bg-[#4FD1B5] dark:hover:text-black sm:w-auto"
							>
								{showAllCoOrganized
									? "Show Less"
									: `Load More Events (${coOrganizedEvents.length - INITIAL_CO_ORGANIZED} more)`}
							</button>
						</div>
					)}
				</div>

				<div>
					<AnimatedText
						el="h2"
						text={["Workshops, X Spaces & Community Sessions"]}
						once
						className="mb-5 text-base text-[#292929] dark:text-white md:mb-6 md:text-3xl"
					/>
					<FadeIn className="mb-6 divide-y divide-[#F2F2F2] border-b border-t border-[#F2F2F2] dark:divide-[#272727] dark:border-[#272727] md:divide-[#E5E5E5] md:border-[#E5E5E5]">
						{visibleSessions.map(item => (
							<div
								key={item.id}
								className="flex items-center gap-3 px-2 py-4 transition-colors hover:bg-gray-50 dark:hover:bg-[#111111] md:grid md:grid-cols-4"
							>
								<div className="col-span-2 flex-1 text-sm text-[#292929] dark:text-[#E5E5E5] sm:text-base">
									<span>{item.name}</span>
									<span className="mt-0.5 block text-xs text-[#525252] dark:text-[#9E9E9E] md:hidden">
										{item.platform}
									</span>
								</div>
								<div className="hidden text-sm text-[#525252] dark:text-[#BDBDBD] md:block">
									{item.platform}
								</div>
								<div className="flex shrink-0 justify-end">
									<a
										href={item.link}
										target="_blank"
										rel="noopener noreferrer"
										aria-label={`View ${item.name} on ${item.platform}`}
										className="inline-flex items-center text-black dark:text-[#C1C1C1]"
									>
										<ArrowRight className="dark:text-[#C1C1C1]" />
									</a>
								</div>
							</div>
						))}
					</FadeIn>
					{upcomingEvents.length > INITIAL_SESSIONS && (
						<div className="mb-4 flex flex-col items-center justify-center gap-2 text-center">
							<p className="text-xs text-[#757575] dark:text-[#8E8E8E]">
								Showing {visibleSessions.length} of {upcomingEvents.length}{" "}
								sessions
							</p>
							{remainingSessions > 0 ? (
								<button
									type="button"
									onClick={() => setVisibleSessionsCount(prev => prev + 10)}
									className="inline-flex w-full items-center justify-center rounded-full border border-[#0C6E5F] px-6 py-2.5 text-sm font-medium text-[#0C6E5F] transition-colors hover:bg-[#0C6E5F] hover:text-white dark:border-[#4FD1B5] dark:text-[#4FD1B5] dark:hover:bg-[#4FD1B5] dark:hover:text-black sm:w-auto"
								>
									Load More Sessions ({remainingSessions} more)
								</button>
							) : (
								<button
									type="button"
									onClick={() => setVisibleSessionsCount(INITIAL_SESSIONS)}
									className="inline-flex items-center justify-center rounded-full border border-[#DCDCDC] px-5 py-2 text-xs font-medium text-[#525252] transition-colors hover:border-[#0C6E5F] hover:text-[#0C6E5F] dark:border-[#2E2E2E] dark:text-[#BDBDBD] dark:hover:border-[#4FD1B5] dark:hover:text-[#4FD1B5]"
								>
									Show Less
								</button>
							)}
						</div>
					)}
				</div>
			</section>
		</>
	);
}
