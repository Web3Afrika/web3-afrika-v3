// @ts-expect-error eslint doesn't like the import of the font
import "@fontsource-variable/archivo";
import "swiper/swiper-bundle.css";
import { ViteReactSSG } from "vite-react-ssg";
import routes from "./App";
import "./index.css";

// vite-react-ssg drives the app: it calls this on the client (hydrate) and
// during the build (renderToString for each route) to emit static HTML.
export const createRoot = ViteReactSSG({ routes }, ({ isClient, router }) => {
	if (!isClient || !router) return;

	// None of our routes use React Router loaders. Stripping vite-react-ssg's
	// empty static-loader wrappers on the client eliminates blocking network
	// fetches on every menu click, making route transitions instant.
	const stripEmptyLoaders = (list: typeof router.routes) => {
		for (const route of list) {
			route.loader = undefined;
			if (route.children) stripEmptyLoaders(route.children);
		}
	};
	stripEmptyLoaders(router.routes);
});
