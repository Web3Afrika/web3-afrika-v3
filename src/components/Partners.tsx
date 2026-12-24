import { useRef } from "react";
import { Autoplay, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { NavigationOptions } from "swiper/types";
import { partners } from "../constants";
import { AnimatedText } from "./animated-text";
import { FadeIn, FadeInStagger } from "./FadeIn";
import { ChevronRight } from "./icons";

const Partners = () => {
	const prevRef = useRef<HTMLButtonElement>(null);
	const nextRef = useRef<HTMLButtonElement>(null);

	return (
		<FadeInStagger className="container mx-auto w-11/12 py-14 md:py-20">
			<FadeIn className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
				<div>
					<AnimatedText
						el="h2"
						text={["Our Partners"]}
						once
						className="mb-2 text-2xl font-semibold text-[#1F1F1F] dark:text-white md:text-3xl"
					/>
					<div className="max-w-3xl">
						<p className="text-base text-[#525252] dark:text-[#BDBDBD] md:text-xl">
							We wouldn&apos;t have gotten this far without{" "}
							<span className="font-medium text-[#1F1F1F] dark:text-white">
								our Partners
							</span>
							. Our partners are our backbone, providing much-needed support to
							continue to empower builders across Africa.
						</p>
					</div>
				</div>

				<div className="flex items-center gap-3 self-start md:self-end">
					<button
						type="button"
						aria-label="Previous partner"
						className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-[#E5E5E5] bg-white text-[#1F1F1F] shadow-sm transition-colors hover:border-[#0C6E5F] dark:border-[#333333] dark:bg-[#141414] dark:text-white dark:hover:border-[#4FD1B5]"
						ref={prevRef}
					>
						<ChevronRight className="rotate-180 transform" />
					</button>
					<button
						type="button"
						aria-label="Next partner"
						className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-[#E5E5E5] bg-white text-[#1F1F1F] shadow-sm transition-colors hover:border-[#0C6E5F] dark:border-[#333333] dark:bg-[#141414] dark:text-white dark:hover:border-[#4FD1B5]"
						ref={nextRef}
					>
						<ChevronRight />
					</button>
				</div>
			</FadeIn>

			<FadeIn className="mt-4 md:mt-6">
				<Swiper
					slidesPerView={"auto"}
					spaceBetween={20}
					autoplay={{
						delay: 2500,
						disableOnInteraction: false,
					}}
					modules={[Navigation, Autoplay]}
					loop={true}
					onInit={swiper => {
						(swiper.params.navigation as NavigationOptions).prevEl =
							prevRef.current;
						(swiper.params.navigation as NavigationOptions).nextEl =
							nextRef.current;
						swiper.navigation.init();
						swiper.navigation.update();
					}}
					className="relative"
				>
					{partners.map(partner => (
						<SwiperSlide key={partner.id} className="w-fit">
							<a
								target="_blank"
								rel="noopener noreferrer"
								href={partner.url}
								aria-label={partner.name}
								className="block flex-shrink-0"
							>
								<div className="flex h-[150px] w-[150px] items-center justify-center rounded-lg border border-[#ECECEC] bg-[#FAFAFA] p-5 transition-transform duration-200 hover:scale-[1.02] sm:h-[180px] sm:w-[180px] md:h-[194px] md:w-[194px]">
									<img
										src={partner.logo}
										alt={`${partner.name} logo`}
										loading="lazy"
										decoding="async"
										className="max-h-[80px] w-3/4 max-w-full object-contain"
									/>
								</div>
							</a>
						</SwiperSlide>
					))}
				</Swiper>
			</FadeIn>
		</FadeInStagger>
	);
};

export default Partners;
