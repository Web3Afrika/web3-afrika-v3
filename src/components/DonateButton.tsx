import { useEffect, useRef, useState } from "react";
import { cn } from "../util";
import { CloseSquare, Copy, Logo } from "./icons";

import Arbitrum from "../assets/brands/arbitrum.svg";
import EthLogo from "../assets/brands/ethereum.png";
import Optimism from "../assets/brands/optimism.svg";
import Scroll from "../assets/brands/scroll.svg";

const DonateButton = ({
	isText,
	label = "Donate",
	className,
}: {
	isText?: boolean;
	label?: string;
	className?: string;
}) => {
	const [isModalOpen, setIsModalOpen] = useState(false);

	const modalOpenHandler = (state: boolean) => {
		setIsModalOpen(state);
	};

	return (
		<>
			{isText ? (
				<button
					type="button"
					className={cn(
						"cursor-pointer bg-transparent text-sm font-medium text-[#525252] transition duration-300 hover:text-[#0C6E5F] dark:text-gray-300 dark:hover:text-[#4FD1B5]",
						className,
					)}
					onClick={() => modalOpenHandler(true)}
				>
					{label}
				</button>
			) : (
				<button
					type="button"
					className={cn(
						"inline-flex w-full items-center justify-center whitespace-nowrap rounded-full border border-[#0C6E5F] bg-[#0C6E5F] px-7 py-2.5 text-sm font-medium text-white shadow-lg transition duration-300 hover:bg-[#0A5A4E] dark:border-[#4FD1B5] dark:bg-[#0C6E5F] dark:text-white dark:hover:bg-[#108B78] sm:w-max sm:px-8 sm:py-3 sm:text-base",
						className,
					)}
					onClick={() => modalOpenHandler(true)}
				>
					{label}
				</button>
			)}
			{isModalOpen && (
				<Modal
					className="bg-opacity-50"
					modalOpenHandler={() => modalOpenHandler(false)}
				/>
			)}
		</>
	);
};

const Modal = ({
	className,
	modalOpenHandler,
}: {
	className?: string;
	modalOpenHandler?: () => void;
}) => {
	const [isAddressCopied, setIsAddressCopied] = useState(false);
	// Add at the top of the Modal component:
	const firstFocusableRef = useRef<HTMLButtonElement>(null);
	const lastFocusableRef = useRef<HTMLButtonElement>(null);

	// Add to the useEffect hook (you'll need to add this):
	useEffect(() => {
		const handleKeyDown = (e: KeyboardEvent) => {
			if (e.key === "Escape") {
				modalOpenHandler?.();
			}
			if (e.key === "Tab") {
				if (e.shiftKey) {
					if (document.activeElement === firstFocusableRef.current) {
						e.preventDefault();
						lastFocusableRef.current?.focus();
					}
				} else {
					if (document.activeElement === lastFocusableRef.current) {
						e.preventDefault();
						firstFocusableRef.current?.focus();
					}
				}
			}
		};

		document.addEventListener("keydown", handleKeyDown);
		firstFocusableRef.current?.focus();

		return () => {
			document.removeEventListener("keydown", handleKeyDown);
		};
	}, [modalOpenHandler]);

	const copyAddress = () => {
		try {
			navigator.clipboard.writeText(
				"0x4BaF3334dF86FB791A6DF6Cf4210C685ab6A1766",
			);
			setIsAddressCopied(true);
			setTimeout(() => {
				setIsAddressCopied(false);
			}, 3000);
		} catch (error) {
			console.log("Failed to copy address to clipboard", error);
		}
	};

	return (
		<div
			role="dialog"
			aria-modal="true"
			aria-labelledby="donate-modal-title"
			className={cn("fixed inset-0 top-0 z-50", className)}
		>
			<div
				className={cn(
					"fixed inset-0 top-0 z-40 !m-0 bg-black/60 backdrop-blur-[1px] transition-opacity duration-200",
					className,
				)}
				onClick={modalOpenHandler}
				aria-hidden="true"
			></div>
			<div className="relative top-12 z-50 mx-auto max-h-[85vh] w-11/12 max-w-2xl space-y-5 overflow-y-auto rounded-2xl border border-[#ECECEC] bg-white p-5 shadow-xl dark:border-[#222222] dark:bg-[#121212] sm:top-20 md:p-8">
				<div className="flex items-center justify-between">
					<Logo className="fill-black dark:fill-white" />
					<button
						type="button"
						ref={firstFocusableRef}
						onClick={modalOpenHandler}
						aria-label="Close donation modal"
						className="cursor-pointer"
					>
						<CloseSquare />
					</button>
				</div>
				<div className="rounded-xl border border-[#E5E5E5] px-4 py-5 dark:border-[#272727] md:px-6 md:py-6">
					<div>
						<h2
							id="donate-modal-title"
							className="text-lg font-semibold text-[#1F1F1F] dark:text-white md:text-xl"
						>
							Donation
						</h2>
						<p className="mt-1 text-sm text-[#525252] dark:text-[#BDBDBD]">
							Donations are to be made to our Ethereum address.
						</p>
					</div>

					<h3 className="mt-5 text-sm font-medium text-[#1F1F1F] dark:text-white">
						Supported Networks
					</h3>
					<div className="my-3 flex flex-wrap gap-3">
						<div className="flex size-11 items-center justify-center rounded-full border border-[#E5E5E5] bg-white p-2 dark:border-[#333333]">
							<img
								src={EthLogo}
								alt="Ethereum"
								className="size-6 object-contain"
							/>
						</div>
						<div className="flex size-11 items-center justify-center rounded-full border border-[#E5E5E5] bg-white p-2 dark:border-[#333333]">
							<img
								src={Scroll}
								alt="Scroll"
								className="size-6 object-contain"
							/>
						</div>
						<div className="flex size-11 items-center justify-center rounded-full border border-[#E5E5E5] bg-white p-2 dark:border-[#333333]">
							<img
								src={Optimism}
								alt="Optimism"
								className="size-6 object-contain"
							/>
						</div>
						<div className="flex size-11 items-center justify-center rounded-full border border-[#E5E5E5] bg-white p-2 dark:border-[#333333]">
							<img
								src={Arbitrum}
								alt="Arbitrum"
								className="size-6 object-contain"
							/>
						</div>
					</div>
					<span
						className={cn(
							"block text-xs font-medium text-[#0C6E5F] transition duration-300 dark:text-[#4FD1B5]",
							isAddressCopied ? "opacity-100" : "opacity-0",
						)}
					>
						Address copied to clipboard.
					</span>
					<div className="mt-1.5 flex flex-col gap-2 sm:flex-row">
						<input
							type="text"
							readOnly
							aria-label="Ethereum donation wallet address"
							value="0x4BaF3334dF86FB791A6DF6Cf4210C685ab6A1766"
							className="min-w-0 flex-1 truncate rounded-lg border border-[#E5E5E5] bg-transparent px-3 py-2 font-mono text-xs text-[#525252] dark:border-[#272727] dark:text-[#C4C4C4] sm:text-sm"
						/>
						<button
							type="button"
							className="flex w-full shrink-0 items-center justify-center gap-2 rounded-lg border border-[#E5E5E5] bg-transparent px-5 py-2 text-sm font-medium text-[#525252] transition duration-200 hover:border-[#0C6E5F] hover:text-[#0C6E5F] dark:border-[#272727] dark:text-[#C4C4C4] dark:hover:border-[#4FD1B5] dark:hover:text-[#4FD1B5] sm:w-fit"
							onClick={copyAddress}
						>
							<Copy />
							<span>Copy</span>
						</button>
					</div>
				</div>
				<div className="flex justify-end">
					<button
						type="button"
						ref={lastFocusableRef}
						onClick={modalOpenHandler}
						className="w-full rounded-full border border-[#DCDCDC] px-5 py-2 text-sm font-medium text-[#525252] transition-colors hover:border-[#1F1F1F] hover:text-[#1F1F1F] dark:border-[#2E2E2E] dark:text-[#BDBDBD] dark:hover:border-white dark:hover:text-white sm:w-auto"
					>
						Cancel
					</button>
				</div>
			</div>
		</div>
	);
};

export default DonateButton;
