import { useState } from "react";
import { Link } from "react-router-dom";
import { QuickLinks } from "../constants";
import { NEWSLETTER_URL } from "../lib/site";
import DonateSection from "./Donate";
import { Logo } from "./icons";

const SocialLinks = [
	{
		label: (
			<span>
				X <span className="hidden md:inline-block">(formerly Twitter)</span>
			</span>
		),
		href: "https://x.com/web3afrika",
		external: true,
	},
	{
		label: "LinkedIn",
		href: "https://www.linkedin.com/company/web3afrika/",
		external: true,
	},
	{
		label: "YouTube",
		href: "https://www.youtube.com/@web3afrika",
		external: true,
	},
	{
		label: "Instagram",
		href: "https://www.instagram.com/web3afrika",
		external: true,
	},
];

const Footer = () => {
	const [email, setEmail] = useState("");
	const currentYear = new Date().getFullYear();

	const handleSubscribe = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		const trimmed = email.trim();
		if (!trimmed) return;
		window.open(
			`${NEWSLETTER_URL}/subscribe?&email=${encodeURIComponent(trimmed)}`,
			"_blank",
			"noopener,noreferrer",
		);
		setEmail("");
	};

	const renderLinkUrl = (link: {
		label: string | JSX.Element;
		href: string;
		external?: boolean;
	}) => (
		<li key={link.href}>
			{link.external ? (
				<a
					href={link.href}
					className="text-sm text-[#525252] transition-colors hover:text-[#EE3C22] dark:text-[#BDBDBD] dark:hover:text-[#FF4D33] md:text-base"
					target="_blank"
					rel="noopener noreferrer"
				>
					{link.label}
				</a>
			) : (
				<Link
					to={link.href}
					className="text-sm text-[#525252] transition-colors hover:text-[#EE3C22] dark:text-[#BDBDBD] dark:hover:text-[#FF4D33] md:text-base"
				>
					{link.label}
				</Link>
			)}
		</li>
	);

	return (
		<div className="relative">
			<DonateSection />
			<div className="border-t border-[#ECECEC] bg-[#FBFBFB] dark:border-[#1A1A1A] dark:bg-black md:border-t-0 md:pt-56">
				<footer className="container mx-auto w-11/12 py-12 md:py-16">
					<div className="grid grid-cols-1 gap-10 md:grid-cols-7 md:gap-12">
						<div className="space-y-6 md:col-span-4 lg:col-span-5">
							<Logo className="fill-black dark:fill-white" />
							<p className="max-w-md text-sm leading-relaxed text-[#525252] dark:text-[#BDBDBD] md:text-base">
								Empowering African Web3 builders through open education,
								hackathons, mentorship, and community across Africa and its
								diaspora.
							</p>

							<div className="w-full max-w-md space-y-2.5">
								<div className="flex items-center justify-between gap-2 text-xs font-medium">
									<span className="text-[#1F1F1F] dark:text-white">
										Web3 Afrika Newsletter
									</span>
									<a
										href={NEWSLETTER_URL}
										target="_blank"
										rel="noopener noreferrer"
										className="text-[#0C6E5F] hover:underline dark:text-[#4FD1B5]"
									>
										Read past issues &rarr;
									</a>
								</div>
								<form onSubmit={handleSubscribe} className="relative w-full">
									<div className="relative">
										<input
											type="email"
											aria-label="Email address for newsletter subscription"
											value={email}
											onChange={e => setEmail(e.target.value)}
											placeholder="Enter your email"
											className="w-full rounded-lg border border-[#DCDCDC] bg-white px-4 py-3.5 pr-[112px] text-sm text-[#1F1F1F] placeholder:text-[#757575] focus:border-[#0C6E5F] focus:outline-none focus:ring-1 focus:ring-[#0C6E5F] dark:border-[#272727] dark:bg-[#0A0A0A] dark:text-white dark:placeholder:text-[#9E9E9E] dark:focus:border-[#4FD1B5] dark:focus:ring-[#4FD1B5]"
											required
										/>
										<button
											type="submit"
											className="absolute right-1.5 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-[#0C6E5F] px-3.5 py-2 text-xs font-medium text-white transition duration-300 hover:bg-[#0A5A4E] sm:px-4 sm:text-sm"
										>
											Subscribe
										</button>
									</div>
								</form>
							</div>
						</div>

						<div className="grid grid-cols-2 gap-8 md:col-span-3 md:flex md:justify-between lg:col-span-2">
							<div className="space-y-4">
								<h4 className="font-semibold text-[#1F1F1F] dark:text-white">
									Quick Links
								</h4>
								<ul className="space-y-3">{QuickLinks.map(renderLinkUrl)}</ul>
							</div>
							<div className="space-y-4">
								<h4 className="font-semibold text-[#1F1F1F] dark:text-white">
									Social Media
								</h4>
								<ul className="space-y-3">{SocialLinks.map(renderLinkUrl)}</ul>
							</div>
						</div>
					</div>

					<div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[#ECECEC] pt-6 text-sm text-[#666666] dark:border-[#1E1E1E] dark:text-[#9E9E9E] md:mt-12 md:flex-row">
						<div className="space-y-1 text-center md:text-left">
							<p>
								Copyright &copy; {currentYear} Web3 Afrika. All rights reserved.
							</p>
							<p className="text-xs text-[#757575] dark:text-[#8E8E8E]">
								Web3Afrika&trade; is a trademark of Web3Afrika Community,
								powered by{" "}
								<strong className="font-medium text-[#525252] dark:text-[#C4C4C4]">
									Innovanza Empowerment Foundation
								</strong>
								.
							</p>
						</div>
						<span>
							Designed by <u>On Visual Matters</u>
						</span>
					</div>
				</footer>
			</div>
		</div>
	);
};

export default Footer;
