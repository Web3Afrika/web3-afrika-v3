import { useEffect, useRef, useState } from "react";

const CountUp = ({ limit }: { limit: number; format?: string }) => {
	// Render the real target value in SSR and initial paint so crawlers, AI bots,
	// and non-JS visitors always read the accurate community metrics.
	const [displayValue, setDisplayValue] = useState(limit);
	const ref = useRef<HTMLDivElement>(null);
	const hasAnimated = useRef(false);

	useEffect(() => {
		const el = ref.current;
		if (!el || hasAnimated.current) return;

		const prefersReducedMotion = window.matchMedia(
			"(prefers-reduced-motion: reduce)",
		).matches;
		if (prefersReducedMotion) return;

		let rafId = 0;

		const observer = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting || hasAnimated.current) return;
				hasAnimated.current = true;
				observer.disconnect();

				const duration = 900;
				const start = performance.now();
				const from = Math.max(1, Math.floor(limit * 0.25));

				const tick = (now: number) => {
					const progress = Math.min(1, (now - start) / duration);
					const eased = 1 - Math.pow(1 - progress, 3);
					setDisplayValue(Math.round(from + (limit - from) * eased));
					if (progress < 1) {
						rafId = requestAnimationFrame(tick);
					}
				};

				rafId = requestAnimationFrame(tick);
			},
			{ threshold: 0.3 },
		);

		observer.observe(el);

		return () => {
			observer.disconnect();
			cancelAnimationFrame(rafId);
		};
	}, [limit]);

	return <div ref={ref}>{displayValue.toLocaleString("en-US")}</div>;
};

export default CountUp;
