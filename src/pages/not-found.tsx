import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import Layout from "../layout";

export default function NotFound() {
	return (
		<Layout>
			<Seo
				title="Page Not Found — Web3 Afrika"
				description="The page you are looking for could not be found on Web3 Afrika."
				path="/404"
				noindex
			/>
			<section className="container mx-auto flex min-h-[60vh] w-11/12 flex-col items-center justify-center py-24 text-center">
				<p className="mb-3 text-sm font-medium uppercase tracking-widest text-[#0C6E5F] dark:text-[#4FD1B5]">
					404 Error
				</p>
				<h1 className="mb-4 text-3xl font-semibold text-[#292929] dark:text-white md:text-5xl">
					Page Not Found
				</h1>
				<p className="mb-8 max-w-md text-base text-[#757575] dark:text-[#BDBDBD]">
					The page you&apos;re looking for doesn&apos;t exist or may have moved.
					Explore our community pages below.
				</p>
				<div className="flex flex-wrap justify-center gap-4">
					<Link
						to="/"
						className="rounded-full bg-[#0C6E5F] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0A5A4E]"
					>
						Go Home
					</Link>
					<Link
						to="/about"
						className="rounded-full border border-[#0C6E5F] px-6 py-2.5 text-sm font-medium text-[#0C6E5F] transition-colors hover:bg-[#0C6E5F] hover:text-white dark:text-[#4FD1B5]"
					>
						About Us
					</Link>
					<Link
						to="/events"
						className="rounded-full border border-[#0C6E5F] px-6 py-2.5 text-sm font-medium text-[#0C6E5F] transition-colors hover:bg-[#0C6E5F] hover:text-white dark:text-[#4FD1B5]"
					>
						Events
					</Link>
					<Link
						to="/blog"
						className="rounded-full border border-[#0C6E5F] px-6 py-2.5 text-sm font-medium text-[#0C6E5F] transition-colors hover:bg-[#0C6E5F] hover:text-white dark:text-[#4FD1B5]"
					>
						Blog
					</Link>
				</div>
			</section>
		</Layout>
	);
}
