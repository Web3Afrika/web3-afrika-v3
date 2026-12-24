import { useEffect } from "react";
import { DISCORD_URL } from "../lib/site";
import Seo from "./Seo";

export const RedirectToDiscord = () => {
	useEffect(() => {
		// replace() so /discord isn't kept in history (avoids a Back-button loop).
		window.location.replace(DISCORD_URL);
	}, []);

	return (
		<>
			<Seo
				title="Redirecting to Discord | Web3 Afrika"
				description="Join the Web3 Afrika community on Discord."
				path="/discord"
				noindex
			/>
			<main className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center dark:bg-black">
				<h1 className="text-lg text-[#292929] dark:text-white">
					Taking you to the Web3 Afrika Discord…
				</h1>
				<a
					href={DISCORD_URL}
					className="text-[#0C6E5F] underline-offset-4 hover:underline dark:text-[#4FD1B5]"
				>
					Click here if you are not redirected automatically.
				</a>
			</main>
		</>
	);
};
