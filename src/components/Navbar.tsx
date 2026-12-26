import { useState } from "react";
import { Link, useLocation, useNavigation } from "react-router-dom";
import { navLinks } from "../constants";
import { DISCORD_URL } from "../lib/site";
import { cn } from "../util";
import CollabButton from "./CollabButton";
import DonateButton from "./DonateButton";
import { ThemeToggle } from "./ThemeToggle";
import { ChevronRight2, CloseSquare, Logo, ModalTrigger } from "./icons";
import { useTheme } from "./theme-context";

function normalizePath(path: string): string {
	if (path === "/") return "/";
	return path.replace(/\/+$/, "") || "/";
}

const Navbar = () => {
	const { darkMode } = useTheme();
	const [isModalOpen, setIsModalOpen] = useState(false);
	const location = useLocation();
	const navigation = useNavigation();

	// Reflect the clicked destination immediately if a transition is pending.
	const activePath = normalizePath(
		navigation.location?.pathname ?? location.pathname,
	);

	const modalOpenHandler = (state: boolean) => {
		setIsModalOpen(state);
	};

	return (
		<nav
			aria-label="Primary navigation"
			className="container mx-auto flex w-11/12 items-center justify-between py-6 transition-colors duration-200"
		>
			<Link
				to="/"
				aria-label="Web3 Afrika home"
				className="flex items-center transition-transform duration-150 active:scale-95"
			>
				<Logo className="fill-black dark:fill-white" />
			</Link>

			<div className="hidden items-center gap-1 rounded-xl border border-[#ECECEC] bg-[#FAFAFA] p-1.5 dark:border-[#1E1E1E] dark:bg-[#111111] lg:flex">
				{navLinks.map(link => {
					const isActive = activePath === normalizePath(link.href);
					return (
						<Link
							key={link.href}
							to={link.href}
							aria-current={isActive ? "page" : undefined}
							className={cn(
								"whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-medium transition-all duration-150 active:scale-95",
								isActive
									? "bg-white text-[#1F1F1F] shadow-sm dark:bg-[#222222] dark:text-white"
									: "text-[#666666] hover:bg-black/5 hover:text-[#1F1F1F] active:bg-[#0C6E5F]/15 dark:text-[#A8A8A8] dark:hover:bg-white/10 dark:hover:text-white",
							)}
						>
							{link.label}
						</Link>
					);
				})}
			</div>

			<div className="hidden items-center lg:flex">
				<div className="flex items-center gap-4">
					<ThemeToggle />
					<DonateButton isText />
				</div>
				<div className="mx-2 h-10 border-l border-[#F2F2F2] dark:border-gray-700"></div>
				<CollabButton />
			</div>
			<button
				type="button"
				aria-label="Open navigation menu"
				aria-expanded={isModalOpen}
				onClick={() => modalOpenHandler(true)}
				className="cursor-pointer rounded-lg p-1.5 transition-transform duration-150 active:scale-90 lg:hidden"
			>
				<ModalTrigger stroke={darkMode ? "#FFFFFF" : "#000000"} />
			</button>
			{isModalOpen && (
				<Modal
					activePath={activePath}
					className="bg-opacity-50"
					modalOpenHandler={() => modalOpenHandler(false)}
				/>
			)}
		</nav>
	);
};

const Modal = ({
	activePath,
	className,
	modalOpenHandler,
}: {
	activePath: string;
	className?: string;
	modalOpenHandler?: () => void;
}) => {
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
			<div className="container relative top-12 z-50 mx-auto max-h-[85vh] w-11/12 max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-lg dark:bg-[#121212] sm:top-20">
				<div className="flex items-center justify-between">
					<Logo className="fill-black dark:fill-white" />
					<div className="flex items-center gap-3">
						<ThemeToggle />
						<button
							type="button"
							aria-label="Close navigation menu"
							onClick={modalOpenHandler}
							className="cursor-pointer transition-transform duration-150 active:scale-90"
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
					className="my-6 block w-full rounded-full bg-[#0C6E5F] py-2.5 text-center font-medium text-white transition-transform duration-150 active:scale-[0.98]"
				>
					Join Us
				</a>
				<div className="flex flex-col items-center">
					{navLinks.map((link, index) => {
						const isActive = activePath === normalizePath(link.href);
						return (
							<Link
								key={link.href}
								to={link.href}
								aria-current={isActive ? "page" : undefined}
								onClick={modalOpenHandler}
								className={cn(
									"flex w-full items-center justify-between border-b border-[#F2F2F2] px-3 py-4 text-center text-base transition-all duration-150 active:scale-[0.99] active:bg-[#0C6E5F]/10 dark:border-gray-800",
									index === 0 && "border-t",
									isActive && "rounded-lg bg-[#0C6E5F]/10 dark:bg-[#4FD1B5]/10",
								)}
							>
								<span
									className={cn(
										"font-medium",
										isActive
											? "text-[#0C6E5F] dark:text-[#4FD1B5]"
											: "text-[#525252] dark:text-[#BDBDBD]",
									)}
								>
									{link.label}
								</span>
								<ChevronRight2
									className={cn(
										isActive
											? "stroke-[#0C6E5F] dark:stroke-[#4FD1B5]"
											: "stroke-[#B8B8B8]",
									)}
								/>
							</Link>
						);
					})}
				</div>
				<div className="mt-6 flex items-center justify-between gap-3 border-t border-[#F2F2F2] pt-5 dark:border-gray-800">
					<DonateButton isText />
					<CollabButton compact />
				</div>
			</div>
		</div>
	);
};

export default Navbar;
