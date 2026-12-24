import { faqs } from "../data/faqs";
import { AnimatedText } from "./animated-text";
import { FadeIn, FadeInStagger } from "./FadeIn";

/**
 * Frequently asked questions. Uses native <details>/<summary> so every answer
 * is present in the prerendered HTML (readable by crawlers and AI without JS)
 * and works with no client-side state. Pairs with the FAQPage JSON-LD.
 */
const Faq = () => {
	return (
		<section className="container mx-auto w-11/12 py-14 md:py-20">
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
				{faqs.map(faq => (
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
		</section>
	);
};

export default Faq;
