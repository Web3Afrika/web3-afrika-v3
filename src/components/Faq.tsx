import { useState } from "react";
import { faqs } from "../data/faqs";
import { AnimatedText } from "./animated-text";
import { FadeIn, FadeInStagger } from "./FadeIn";

const INITIAL_FAQS = 5;

/**
 * Frequently asked questions. Uses native <details>/<summary> for clean
 * accessibility and pairs with the complete FAQPage JSON-LD for SEO/AEO.
 */
const Faq = () => {
	const [showAll, setShowAll] = useState(false);
	const visibleFaqs = showAll ? faqs : faqs.slice(0, INITIAL_FAQS);
	const remaining = Math.max(0, faqs.length - visibleFaqs.length);

	return (
		<section className="container mx-auto w-11/12 py-10 md:py-20">
			<div className="mb-8 text-start md:mb-10">
				<p className="mb-2 text-sm font-medium text-[#0C6E5F] dark:text-[#4FD1B5]">
					Frequently Asked Questions
				</p>
				<AnimatedText
					el="h2"
					text={["What People Ask About", "Web3 Afrika"]}
					once
					className="text-2xl font-semibold text-[#1F1F1F] dark:text-white md:text-4xl"
				/>
			</div>

			<FadeInStagger className="max-w-4xl space-y-3.5">
				{visibleFaqs.map(faq => (
					<FadeIn key={faq.question}>
						<details className="group rounded-xl border border-[#ECECEC] bg-[#FAFAFA] p-5 transition-colors open:border-[#0C6E5F]/40 dark:border-[#222222] dark:bg-[#0B0B0B] dark:open:border-[#4FD1B5]/40 md:p-6">
							<summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[#1F1F1F] dark:text-white">
								<h3 className="text-base font-medium leading-snug md:text-lg">
									{faq.question}
								</h3>
								<span
									aria-hidden="true"
									className="shrink-0 text-2xl leading-none text-[#0C6E5F] transition-transform duration-200 group-open:rotate-45 dark:text-[#4FD1B5]"
								>
									+
								</span>
							</summary>
							<p className="mt-3.5 text-sm leading-relaxed text-[#525252] dark:text-[#C4C4C4] md:text-base">
								{faq.answer}
							</p>
						</details>
					</FadeIn>
				))}
			</FadeInStagger>

			{faqs.length > INITIAL_FAQS && (
				<div className="mt-6 flex max-w-4xl justify-center sm:justify-start">
					<button
						type="button"
						onClick={() => setShowAll(prev => !prev)}
						className="inline-flex w-full items-center justify-center rounded-full border border-[#0C6E5F] px-6 py-2.5 text-sm font-medium text-[#0C6E5F] transition-colors hover:bg-[#0C6E5F] hover:text-white dark:border-[#4FD1B5] dark:text-[#4FD1B5] dark:hover:bg-[#4FD1B5] dark:hover:text-black sm:w-auto"
					>
						{showAll ? "Show Fewer FAQs" : `Load More FAQs (${remaining} more)`}
					</button>
				</div>
			)}
		</section>
	);
};

export default Faq;
