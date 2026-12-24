// vite.config.js (or .ts)
import react from "@vitejs/plugin-react"; // Assuming you're using React
import { defineConfig } from "vite";

export default defineConfig({
	plugins: [react()], // Include other plugins you use
	server: {
		proxy: {
			// /api/rss is a Netlify Function, so local dev reads it from the live site.
			"/api": {
				target: "https://www.web3afrika.com",
				changeOrigin: true,
			},
		},
	},
});
