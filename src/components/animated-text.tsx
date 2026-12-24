import { motion, useReducedMotion, Variant } from "framer-motion";
import { cn } from "../util";

type AnimatedTextProps = {
	text: string | string[];
	el?: keyof JSX.IntrinsicElements;
	className?: string;
	once?: boolean;
	repeatDelay?: number;
	animation?: {
		hidden: Variant;
		visible: Variant;
	};
};

/**
 * Clean, responsive heading wrapper.
 * - Renders `<h1>` immediately visible (zero opacity-0 flash, optimal LCP).
 * - Uses `inline md:block` for multi-line arrays so mobile text wraps naturally
 *   without awkward orphan words while desktop preserves editorial line breaks.
 * - Animates secondary headings as a single fast unit instead of word-by-word
 *   stagger so mobile scroll never shows half-dim text.
 */
export const AnimatedText = ({
	text,
	el: Wrapper = "p",
	className,
	once = true,
}: AnimatedTextProps) => {
	const shouldReduceMotion = useReducedMotion();
	const textArray = Array.isArray(text) ? text : [text];
	const isHeroHeading = Wrapper === "h1";

	const content = textArray.map((line, lineIndex) => (
		<span
			key={`${line}-${lineIndex}`}
			className={cn(
				"inline md:block",
				lineIndex < textArray.length - 1 &&
					"after:content-['_'] md:after:content-none",
			)}
		>
			{line}
		</span>
	));

	if (isHeroHeading || shouldReduceMotion) {
		return (
			<Wrapper className={cn("text-balance", className)}>{content}</Wrapper>
		);
	}

	return (
		<Wrapper className={cn("text-balance", className)}>
			<motion.span
				className="block"
				initial={{ opacity: 0, y: 10 }}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ once, amount: "some" }}
				transition={{ duration: 0.22, ease: "easeOut" }}
			>
				{content}
			</motion.span>
		</Wrapper>
	);
};
