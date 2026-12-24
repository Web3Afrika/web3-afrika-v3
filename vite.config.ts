// vite.config.js (or .ts)
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig(({ isSsrBuild }) => ({
	plugins: [react()],
	build: {
		rollupOptions: isSsrBuild
			? {}
			: {
					output: {
						manualChunks(id) {
							if (!id.includes("node_modules")) return;
							if (id.includes("framer-motion")) return "vendor-motion";
							if (id.includes("swiper")) return "vendor-swiper";
							if (
								id.includes("react-dom") ||
								id.includes("react-router") ||
								id.includes("/react/")
							) {
								return "vendor-react";
							}
						},
					},
				},
	},
	server: {
		proxy: {
			// /api/rss is a Netlify Function, so local dev reads it from the live site.
			"/api": {
				target: "https://www.web3afrika.com",
				changeOrigin: true,
			},
		},
	},
}));
