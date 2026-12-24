"use client";

import { motion, useReducedMotion } from "framer-motion";
import { createContext, useContext } from "react";

const FadeInStaggerContext = createContext(false);

const viewport = {
	once: true,
	amount: "some" as const,
};

export function FadeIn(
	props: React.ComponentPropsWithoutRef<typeof motion.div>,
) {
	const shouldReduceMotion = useReducedMotion();
	const isInStaggerGroup = useContext(FadeInStaggerContext);

	return (
		<motion.div
			variants={{
				hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 10 },
				visible: { opacity: 1, y: 0 },
			}}
			transition={{ duration: 0.22, ease: "easeOut" }}
			{...(isInStaggerGroup
				? {}
				: {
						initial: "hidden",
						whileInView: "visible",
						viewport,
					})}
			{...props}
		/>
	);
}

export function FadeInStagger({
	faster = false,
	...props
}: React.ComponentPropsWithoutRef<typeof motion.div> & { faster?: boolean }) {
	return (
		<FadeInStaggerContext.Provider value={true}>
			<motion.div
				initial="hidden"
				whileInView="visible"
				viewport={viewport}
				transition={{ staggerChildren: faster ? 0.03 : 0.045 }}
				{...props}
			/>
		</FadeInStaggerContext.Provider>
	);
}
