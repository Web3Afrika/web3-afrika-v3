"use client";

import { motion, useReducedMotion } from "framer-motion";

const viewport = {
	once: true,
	amount: "some" as const,
};

/**
 * Lightweight scroll-reveal wrapper. Each FadeIn observes its own viewport
 * intersection so items dynamically mounted via "Load More" buttons always
 * reveal immediately instead of staying hidden inside an already-triggered
 * parent stagger container.
 */
export function FadeIn(
	props: React.ComponentPropsWithoutRef<typeof motion.div>,
) {
	const shouldReduceMotion = useReducedMotion();

	return (
		<motion.div
			initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={viewport}
			transition={{ duration: 0.2, ease: "easeOut" }}
			{...props}
		/>
	);
}

export function FadeInStagger({
	faster: _faster,
	...props
}: React.ComponentPropsWithoutRef<typeof motion.div> & { faster?: boolean }) {
	void _faster;
	return <motion.div {...props} />;
}
