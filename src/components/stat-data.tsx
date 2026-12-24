import React from "react";
import { cn } from "../util";
import { FadeIn, FadeInStagger } from "./FadeIn";
import CountUp from "./count-up";

const descriptionWidths = {
	sm: "max-w-[200px]",
	md: "max-w-[250px]",
} as const;

const StatCard = ({
	value,
	prefix,
	suffix,
	description,
	descriptionWidth,
}: {
	value: React.ReactNode;
	prefix?: string;
	suffix?: string;
	description: string;
	descriptionWidth: keyof typeof descriptionWidths;
}) => (
	<div className="rounded-xl border border-[#ECECEC] bg-[#FAFAFA] px-4 py-10 dark:border-[#222222] dark:bg-[#111111] md:py-12">
		<h3 className="mb-4 flex h-12 items-center justify-center overflow-clip text-5xl font-semibold text-[#1F1F1F] dark:text-white md:h-20 md:text-7xl">
			{prefix}
			{value}
			{suffix}
		</h3>
		<p
			className={cn(
				"mx-auto w-fit max-w-[200px] text-sm text-[#525252] dark:text-[#BDBDBD]",
				descriptionWidths[descriptionWidth],
			)}
		>
			{description}
		</p>
	</div>
);

const StatData = () => {
	return (
		<FadeInStagger>
			<div className="grid w-full grid-cols-1 gap-6 text-center md:grid-cols-3 md:gap-8">
				<FadeIn>
					<StatCard
						// prefix="$"
						suffix="+"
						value={<CountUp limit={2100} format="(,ddd)" />}
						description="Developer community members across Africa"
						descriptionWidth="sm"
					/>
				</FadeIn>
				<FadeIn>
					<StatCard
						// prefix="$"
						suffix="+"
						value={<CountUp limit={12500} format="(,ddd)" />}
						description="Community members across all platforms"
						descriptionWidth="sm"
					/>
				</FadeIn>
				<FadeIn>
					<StatCard
						suffix="K+"
						value={<CountUp limit={7} format="(dd)" />}
						description="Builders in attendance for hackathons and events"
						descriptionWidth="md"
					/>
				</FadeIn>
			</div>
		</FadeInStagger>
	);
};

export default StatData;
