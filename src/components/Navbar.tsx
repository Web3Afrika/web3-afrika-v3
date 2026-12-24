import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { navLinks } from "../constants";
import { CONTACT_EMAIL, DISCORD_URL } from "../lib/site";
import { cn } from "../util";
import DonateButton from "./DonateButton";
import { ThemeToggle } from "./ThemeToggle";
import { ChevronRight2, CloseSquare, Logo, ModalTrigger } from "./icons";
import { useTheme } from "./theme-context";

const Navbar = () => {
	const { darkMode } = useTheme();
	const [isModalOpen, setIsModalOpen] = useState(false);
	const location = useLocation();

	const modalOpenHandler = (state: boolean) => {
		setIsModalOpen(state);
	};

	return (
		<nav
			aria-label="Primary navigation"
			className="container mx-auto flex w-11/12 items-center justify-between py-6 transition-colors duration-200"
		>
			<Link to="/" aria-label="Web3 Afrika home" className="flex items-center">
				<Logo className="fill-black dark:fill-white" />
			</Link>

			<div className="hidden space-x-6 rounded-md bg-[#FAFAFA] px-4 py-2 dark:bg-[#111111] md:flex">
				{navLinks.map(link => (
					<Link
						key={link.href}
						to={link.href}
						className={cn(
							"text-sm transition duration-300",
							location.pathname === link.href
								? "text-[#222222] dark:text-white"
								: "text-[#B8B8B8] hover:text-black dark:hover:text-white",
						)}
					>
						{link.label}
					</Link>
				))}
			</div>

			<div className="hidden items-center md:flex">
				<div className="flex items-center gap-4">
					<ThemeToggle />
					<DonateButton isText />
				</div>
				<div className="mx-2 h-10 border-l border-[#F2F2F2] dark:border-gray-700"></div>
				<a
					href={`mailto:${CONTACT_EMAIL}`}
					className="inline-block rounded-3xl border border-[#EE3C22] bg-transparent px-6 py-2 text-[#EE3C22] shadow-primary transition duration-200 hover:bg-[#EE3C22] hover:text-white dark:border-[#FF4D33] dark:bg-black dark:text-[#FF4D33] dark:hover:bg-[#FF4D33] dark:hover:text-white"
				>
					Collab with us
				</a>
			</div>
			<button
				type="button"
				aria-label="Open navigation menu"
				aria-expanded={isModalOpen}
				onClick={() => modalOpenHandler(true)}
				className="cursor-pointer md:hidden"
			>
				<ModalTrigger stroke={darkMode ? "#FFFFFF" : "#000000"} />
			</button>
			{isModalOpen && (
				<Modal
					className="bg-opacity-50"
					modalOpenHandler={() => modalOpenHandler(false)}
				/>
			)}
		</nav>
	);
};

const Modal = ({
	className,
	modalOpenHandler,
}: {
	className?: string;
	modalOpenHandler?: () => void;
}) => {
	const location = useLocation();

	return (
		<div
			role="dialog"
			aria-modal="true"
			aria-label="Navigation menu"
			className={cn("fixed inset-0 top-0 z-30", className)}
		>
			<div
				className={cn(
					"fixed inset-0 top-0 z-30 !m-0 bg-black bg-opacity-50 transition-opacity duration-200",
					className,
				)}
				onClick={modalOpenHandler}
				aria-hidden="true"
			></div>
			<div className="container relative top-24 z-50 mx-auto w-11/12 overflow-hidden rounded-2xl bg-white p-6 shadow-lg dark:bg-[#121212]">
				<div className="flex items-center justify-between">
					<Logo className="fill-black dark:fill-white" />
					<div className="flex items-center gap-3">
						<ThemeToggle />
						<button
							type="button"
							aria-label="Close navigation menu"
							onClick={modalOpenHandler}
							className="cursor-pointer"
						>
							<CloseSquare />
						</button>
					</div>
				</div>
				<a
					href={DISCORD_URL}
					target="_blank"
					rel="noopener noreferrer"
					onClick={modalOpenHandler}
					className="my-6 block w-full rounded-full bg-[#0C6E5F] py-2.5 text-center text-white"
				>
					Join Us
				</a>
				<div className="flex flex-col items-center">
					{navLinks.map((link, index) => (
						<Link
							key={link.href}
							to={link.href}
							onClick={modalOpenHandler}
							className={cn(
								"flex w-full items-center justify-between border-b border-[#F2F2F2] py-4 text-center text-base dark:border-gray-700",
								index === 0 && "border-t",
							)}
						>
							<span
								className={cn(
									location.pathname === link.href
										? "text-[#222222] dark:text-white"
										: "text-[#B8B8B8]",
								)}
							>
								{link.label}
							</span>
							<ChevronRight2
								className={cn(
									location.pathname === link.href
										? "stroke-[#222222] dark:stroke-white"
										: "stroke-[#B8B8B8]",
								)}
							/>
						</Link>
					))}
				</div>
				<div className="mt-6 flex items-center justify-between gap-4">
					<DonateButton isText />
					<a
						href={`mailto:${CONTACT_EMAIL}`}
						onClick={modalOpenHandler}
						className="rounded-3xl border border-[#EE3C22] px-4 py-2 text-sm text-[#EE3C22] dark:border-[#FF4D33] dark:text-[#FF4D33]"
					>
						Collab with us
					</a>
				</div>
			</div>
		</div>
	);
};

export default Navbar;
