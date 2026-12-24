import { useEffect, useRef, useState } from "react";
import { CALENDAR_URL, CONTACT_EMAIL } from "../lib/site";
import { cn } from "../util";
import { CloseSquare, Copy, Logo } from "./icons";

const CollabButton = ({
	compact = false,
	fullWidthMobile = false,
	label = "Collab with us",
	className,
	onOpen,
}: {
	compact?: boolean;
	fullWidthMobile?: boolean;
	label?: string;
	className?: string;
	onOpen?: () => void;
}) => {
	const [isOpen, setIsOpen] = useState(false);

	const handleOpen = () => {
		onOpen?.();
		setIsOpen(true);
	};

	return (
		<>
			<button
				type="button"
				onClick={handleOpen}
				className={cn(
					"inline-flex cursor-pointer items-center justify-center whitespace-nowrap rounded-full border border-[#EE3C22] bg-transparent font-medium text-[#EE3C22] transition duration-200 hover:bg-[#EE3C22] hover:text-white dark:border-[#FF4D33] dark:bg-black dark:text-[#FF4D33] dark:hover:bg-[#FF4D33] dark:hover:text-white",
					compact
						? "px-4 py-2 text-sm"
						: "px-5 py-2 text-sm shadow-primary md:px-6 md:py-2.5",
					fullWidthMobile && "w-full sm:w-auto",
					className,
				)}
			>
				{label}
			</button>
			{isOpen && <CollabModal onClose={() => setIsOpen(false)} />}
		</>
	);
};

const CollabModal = ({ onClose }: { onClose: () => void }) => {
	const [copied, setCopied] = useState(false);
	const closeBtnRef = useRef<HTMLButtonElement>(null);

	useEffect(() => {
		const handleKeyDown = (e: KeyboardEvent) => {
			if (e.key === "Escape") onClose();
		};
		document.addEventListener("keydown", handleKeyDown);
		closeBtnRef.current?.focus();
		return () => document.removeEventListener("keydown", handleKeyDown);
	}, [onClose]);

	const copyEmail = () => {
		navigator.clipboard?.writeText(CONTACT_EMAIL).then(() => {
			setCopied(true);
			setTimeout(() => setCopied(false), 3000);
		});
	};

	return (
		<div
			role="dialog"
			aria-modal="true"
			aria-labelledby="collab-modal-title"
			className="fixed inset-0 top-0 z-50"
		>
			<div
				className="fixed inset-0 top-0 z-40 !m-0 bg-black/60 backdrop-blur-[1px]"
				onClick={onClose}
				aria-hidden="true"
			/>
			<div className="relative top-12 z-50 mx-auto max-h-[85vh] w-11/12 max-w-2xl space-y-6 overflow-y-auto rounded-2xl border border-[#ECECEC] bg-white p-5 shadow-xl dark:border-[#222222] dark:bg-[#121212] sm:top-20 md:p-8">
				<div className="flex items-center justify-between">
					<Logo className="fill-black dark:fill-white" />
					<button
						type="button"
						ref={closeBtnRef}
						onClick={onClose}
						aria-label="Close collaboration modal"
						className="cursor-pointer"
					>
						<CloseSquare />
					</button>
				</div>

				<div className="space-y-2">
					<h2
						id="collab-modal-title"
						className="text-xl font-semibold text-[#1F1F1F] dark:text-white md:text-2xl"
					>
						Partner &amp; Collaborate with Web3 Afrika
					</h2>
					<p className="text-sm leading-relaxed text-[#525252] dark:text-[#BDBDBD]">
						Reach 12,500+ members and 2,100+ African Web3 developers through
						hackathons, sponsorships, technical workshops, X Spaces, and
						ecosystem campaigns.
					</p>
				</div>

				<div className="grid gap-3 sm:grid-cols-2">
					<a
						href={CALENDAR_URL}
						target="_blank"
						rel="noopener noreferrer"
						className="flex flex-col justify-between rounded-xl border border-[#0C6E5F]/30 bg-[#0C6E5F]/10 p-4 transition-colors hover:bg-[#0C6E5F]/15 dark:border-[#4FD1B5]/30 dark:bg-[#0C6E5F]/20"
					>
						<span className="text-sm font-semibold text-[#0C6E5F] dark:text-[#4FD1B5]">
							Book a Partnership Call &rarr;
						</span>
						<span className="mt-1 text-xs text-[#525252] dark:text-[#C4C4C4]">
							Schedule time directly with the Web3 Afrika team on Google
							Calendar.
						</span>
					</a>

					<a
						href="/workshop-interest"
						target="_blank"
						rel="noopener noreferrer"
						className="flex flex-col justify-between rounded-xl border border-[#ECECEC] bg-[#FAFAFA] p-4 transition-colors hover:border-[#0C6E5F] dark:border-[#272727] dark:bg-[#0A0A0A] dark:hover:border-[#4FD1B5]"
					>
						<span className="text-sm font-semibold text-[#1F1F1F] dark:text-white">
							Host a Workshop &rarr;
						</span>
						<span className="mt-1 text-xs text-[#525252] dark:text-[#C4C4C4]">
							Submit a technical workshop, developer sprint, or ecosystem
							session.
						</span>
					</a>
				</div>

				<div className="space-y-2 rounded-xl border border-[#ECECEC] p-4 dark:border-[#272727]">
					<div className="flex items-center justify-between text-xs">
						<span className="font-medium text-[#525252] dark:text-[#BDBDBD]">
							Prefer email?
						</span>
						<span
							className={cn(
								"text-[#0C6E5F] transition-opacity dark:text-[#4FD1B5]",
								copied ? "opacity-100" : "opacity-0",
							)}
						>
							Email copied!
						</span>
					</div>
					<div className="flex flex-col gap-2 sm:flex-row">
						<a
							href={`mailto:${CONTACT_EMAIL}`}
							className="flex flex-1 items-center rounded-lg border border-[#E5E5E5] px-3 py-2 text-sm text-[#1F1F1F] hover:underline dark:border-[#272727] dark:text-white"
						>
							{CONTACT_EMAIL}
						</a>
						<button
							type="button"
							onClick={copyEmail}
							className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#E5E5E5] px-4 py-2 text-sm font-medium text-[#525252] transition-colors hover:border-[#0C6E5F] hover:text-[#0C6E5F] dark:border-[#272727] dark:text-[#C4C4C4] dark:hover:border-[#4FD1B5] dark:hover:text-[#4FD1B5]"
						>
							<Copy />
							<span>Copy</span>
						</button>
					</div>
				</div>

				<div className="flex justify-end pt-1">
					<button
						type="button"
						onClick={onClose}
						className="w-full rounded-full border border-[#DCDCDC] px-5 py-2 text-sm font-medium text-[#525252] transition-colors hover:border-[#1F1F1F] hover:text-[#1F1F1F] dark:border-[#2E2E2E] dark:text-[#BDBDBD] dark:hover:border-white dark:hover:text-white sm:w-auto"
					>
						Cancel
					</button>
				</div>
			</div>
		</div>
	);
};

export default CollabButton;
