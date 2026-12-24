import { motion, useAnimation, useInView, Variant } from "framer-motion";
import { useEffect, useRef } from "react";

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

const defaultAnimations = {
	hidden: {
		opacity: 0,
		y: 12,
	},
	visible: {
		opacity: 1,
		y: 0,
		transition: {
			duration: 0.22,
			ease: "easeOut",
		},
	},
};

export const AnimatedText = ({
	text,
	el: Wrapper = "p",
	className,
	once = true,
	repeatDelay,
	animation = defaultAnimations,
}: AnimatedTextProps) => {
	const controls = useAnimation();
	const textArray = Array.isArray(text) ? text : [text];
	const ref = useRef(null);
	const isInView = useInView(ref, { amount: "some", once });

	useEffect(() => {
		let timeout: NodeJS.Timeout;
		const show = () => {
			controls.start("visible");
			if (repeatDelay) {
				timeout = setTimeout(async () => {
					await controls.start("hidden");
					controls.start("visible");
				}, repeatDelay);
			}
		};

		if (isInView) {
			show();
		} else {
			controls.start("hidden");
		}

		return () => clearTimeout(timeout);
	}, [controls, isInView, repeatDelay]);

	return (
		<Wrapper className={className}>
			<span className="sr-only">{textArray.join(" ")}</span>
			<motion.span
				ref={ref}
				initial="hidden"
				animate={controls}
				variants={{
					visible: { transition: { staggerChildren: 0.035 } },
					hidden: {},
				}}
				aria-hidden
			>
				{textArray.map((line, lineIndex) => (
					<span className="block" key={`${line}-${lineIndex}`}>
						{line.split(" ").map((word, wordIndex) => (
							<motion.span
								className="inline-block"
								key={`${word}-${wordIndex}`}
								variants={animation}
							>
								{word}&nbsp;
							</motion.span>
						))}
					</span>
				))}
			</motion.span>
		</Wrapper>
	);
};
