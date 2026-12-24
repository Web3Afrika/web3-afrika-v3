import { Outlet } from "react-router-dom";
import type { RouteRecord } from "vite-react-ssg";
import JsonLd from "./components/JsonLd";
import { RedirectToDiscord } from "./components/redirect-to-discord";
import ScrollToTop from "./components/scroll-to-top";
import { ThemeProvider } from "./components/ThemeToggle";
import Layout from "./layout";
import { founderSchema, organizationSchema, websiteSchema } from "./lib/schema";
import About from "./pages/about";
import Blog from "./pages/blog";
import Events from "./pages/events";
import Home from "./pages/home";
import News from "./pages/news";
import NotFound from "./pages/not-found";
import Videos from "./pages/videos";

// Root route keeps ThemeProvider, site-wide JSON-LD, and ScrollToTop mounted.
// Standard site pages share a persistent <Layout> (Navbar + Footer) so menu
// navigation never unmounts/remounts the navbar or footer.
export const routes: RouteRecord[] = [
	{
		path: "/",
		element: (
			<ThemeProvider>
				{/* Site-wide entity graph, baked into every prerendered page. The
				    founder Person is emitted here (not per-page) so the
				    Organization.founder @id reference always resolves. */}
				<JsonLd
					data={[organizationSchema(), websiteSchema(), founderSchema()]}
				/>
				<ScrollToTop />
				<Outlet />
			</ThemeProvider>
		),
		children: [
			{
				element: (
					<Layout>
						<Outlet />
					</Layout>
				),
				children: [
					{ index: true, Component: Home },
					{ path: "about", Component: About },
					{ path: "events", Component: Events },
					{ path: "videos", Component: Videos },
					{ path: "news", Component: News },
					{ path: "blog", Component: Blog },
					{ path: "404", Component: NotFound },
					{ path: "*", Component: NotFound },
				],
			},
			{ path: "discord", Component: RedirectToDiscord },
		],
	},
];

export default routes;
