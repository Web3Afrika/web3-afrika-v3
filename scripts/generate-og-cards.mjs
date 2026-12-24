/**
 * Category-driven dynamic Open Graph & Twitter Card generator.
 *
 * Generates 1200x630 (< 280 KB JPEG) social share cards for every site page
 * and category template into public/og/:
 * - brand     (Emerald): Home, About + category fallback
 * - editorial (Amber):   Blog, News  + category fallback
 * - programs  (Crimson): Events, Videos + category fallback
 *
 * Run locally via `npm run generate:og` whenever adding a new page or category.
 */

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const OUT_DIR = path.join(ROOT, "public", "og");

const CHROME_CANDIDATES = [
	"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
	"/Applications/Chromium.app/Contents/MacOS/Chromium",
	"/usr/bin/google-chrome",
	"/usr/bin/chromium",
	"/usr/bin/chromium-browser",
];

const CATEGORY_THEMES = {
	brand: {
		glowPrimary: "rgba(12, 110, 95, 0.36)",
		glowSecondary: "rgba(235, 145, 34, 0.18)",
		accent: "#0C6E5F",
		accentLight: "#4FD1B5",
		pillBg: "rgba(12, 110, 95, 0.24)",
		pillBorder: "rgba(79, 209, 181, 0.4)",
		ctaShadow: "rgba(12, 110, 95, 0.45)",
		photoPath: "src/assets/events/build-afrika4.jpeg",
		photoCaptionTitle: "Build Afrika:",
		photoCaptionText: "Builders across Africa shipping together",
	},
	editorial: {
		glowPrimary: "rgba(235, 145, 34, 0.34)",
		glowSecondary: "rgba(12, 110, 95, 0.2)",
		accent: "#C9750E",
		accentLight: "#F6B254",
		pillBg: "rgba(235, 145, 34, 0.2)",
		pillBorder: "rgba(246, 178, 84, 0.42)",
		ctaShadow: "rgba(235, 145, 34, 0.4)",
		photoPath: "src/assets/events/Monad_2.jpg",
		photoCaptionTitle: "Editorial Desk:",
		photoCaptionText: "Insights, tutorials & live industry updates",
	},
	programs: {
		glowPrimary: "rgba(228, 33, 42, 0.34)",
		glowSecondary: "rgba(235, 145, 34, 0.2)",
		accent: "#D21F28",
		accentLight: "#FF7A80",
		pillBg: "rgba(228, 33, 42, 0.2)",
		pillBorder: "rgba(255, 122, 128, 0.42)",
		ctaShadow: "rgba(228, 33, 42, 0.42)",
		photoPath: "src/assets/events/WEB3AfrikaXMantle-2.jpg",
		photoCaptionTitle: "Live Programs:",
		photoCaptionText: "Hackathons, workshops, talks & X Spaces",
	},
};

const CARDS = [
	// Brand category (Emerald)
	{
		slug: "home",
		category: "brand",
		badge: "Pan-African Non-Profit Community",
		headline: "Empowering African Web3 Builders",
		subtitle:
			"Free Web3 education, hackathons, technical workshops, and ecosystem opportunities across Africa.",
		pillars: ["Open Education", "Hackathons & Sprints", "Developer Mentorship"],
		cta: "Join the Community →",
	},
	{
		slug: "about",
		category: "brand",
		badge: "About Web3 Afrika",
		headline: "Building Africa's Web3 Future Together",
		subtitle:
			"Meet the pan-African non-profit team empowering developers, creators, and founders across the continent.",
		pillars: ["Non-Profit Mission", "Pan-African Team", "Open Access"],
		cta: "Meet the Community →",
	},
	{
		slug: "category-brand",
		category: "brand",
		badge: "Web3 Afrika Community",
		headline: "Empowering African Web3 Builders",
		subtitle:
			"Open-access Web3 education, developer programs, and public goods across Africa.",
		pillars: ["Open Education", "Public Goods", "Ecosystem Partners"],
		cta: "Explore Web3 Afrika →",
	},

	// Editorial category (Amber)
	{
		slug: "blog",
		category: "editorial",
		badge: "Blog & Substack Newsletter",
		headline: "Web3 Guides, Stories & Builder Insights",
		subtitle:
			"Technical tutorials, Solidity deep dives, and newsletter dispatches written for African builders.",
		pillars: ["Developer Guides", "Substack Issues", "Smart Contracts"],
		cta: "Read the Blog →",
	},
	{
		slug: "news",
		category: "editorial",
		badge: "Live News Desk",
		headline: "Blockchain, Stablecoins, AI & Finance",
		subtitle:
			"Real-time curated headlines across Web3, stablecoins, artificial intelligence, tech, and global finance.",
		pillars: ["Blockchain & Stablecoins", "AI & Tech", "Global Finance"],
		cta: "Read Live News →",
	},
	{
		slug: "category-editorial",
		category: "editorial",
		badge: "Web3 Afrika Editorial",
		headline: "Insights, Tutorials & Ecosystem News",
		subtitle:
			"Curated blockchain, AI, and developer knowledge for builders across Africa.",
		pillars: ["Blockchain", "AI & Tech", "Developer Guides"],
		cta: "Start Reading →",
	},

	// Programs category (Crimson)
	{
		slug: "events",
		category: "programs",
		badge: "Events, Hackathons & X Spaces",
		headline: "Building a Decentralized Future Together",
		subtitle:
			"Developer sprints, hackathons, workshops, and IRL builder meetups across Africa.",
		pillars: ["Hackathons", "IRL Meetups", "X Spaces"],
		cta: "Explore Events →",
	},
	{
		slug: "videos",
		category: "programs",
		badge: "YouTube Video Library",
		headline: "Workshops, Talks & Builder Recaps",
		subtitle:
			"Watch recorded technical sessions, smart contract workshops, and community highlights on demand.",
		pillars: ["Live Workshops", "DevRel Talks", "Event Recaps"],
		cta: "Watch Videos →",
	},
	{
		slug: "category-programs",
		category: "programs",
		badge: "Web3 Afrika Programs",
		headline: "Learn, Ship & Build Together",
		subtitle:
			"Hands-on hackathons, recorded workshops, and live community sessions across Africa.",
		pillars: ["Workshops", "Hackathons", "Video Library"],
		cta: "Explore Programs →",
	},
];

function escapeHtml(str) {
	return str
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;");
}

const logoBase64 = fs
	.readFileSync(path.join(ROOT, "public", "logo.svg"))
	.toString("base64");

const photoCache = new Map();
function getPhotoDataUri(relPath) {
	if (!photoCache.has(relPath)) {
		const abs = path.join(ROOT, relPath);
		const ext = path.extname(relPath).toLowerCase();
		const mime = ext === ".png" ? "image/png" : "image/jpeg";
		photoCache.set(
			relPath,
			`data:${mime};base64,${fs.readFileSync(abs).toString("base64")}`,
		);
	}
	return photoCache.get(relPath);
}

function buildHtml(card) {
	const theme = CATEGORY_THEMES[card.category];
	const photoUri = getPhotoDataUri(theme.photoPath);
	const pillarsHtml = card.pillars
		.map(p => `<div class="pillar">${escapeHtml(p)}</div>`)
		.join("");

	return `<!doctype html>
<html>
<head>
<meta charset="UTF-8">
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1200px; height: 630px; overflow: hidden;
    background: #060606;
    font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Arial, sans-serif;
    color: #ffffff;
  }
  .canvas {
    position: relative;
    width: 1200px; height: 630px;
    display: flex;
    background:
      radial-gradient(circle at 12% 18%, ${theme.glowPrimary} 0%, transparent 48%),
      radial-gradient(circle at 86% 88%, ${theme.glowSecondary} 0%, transparent 45%),
      #060606;
  }
  .accent-bar {
    position: absolute; top: 0; left: 0; right: 0; height: 7px;
    display: flex;
  }
  .accent-bar span:nth-child(1) { flex: 1; background: #E4212A; }
  .accent-bar span:nth-child(2) { flex: 1; background: #0C6E5F; }
  .accent-bar span:nth-child(3) { flex: 1; background: #EB9122; }
  .left {
    width: 675px;
    padding: 46px 44px 44px 60px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    z-index: 2;
  }
  .brand { display: flex; align-items: center; gap: 16px; }
  .brand img { height: 42px; width: auto; }
  .brand-text { display: flex; flex-direction: column; }
  .brand-name { font-size: 23px; font-weight: 800; letter-spacing: 0.04em; color: #fff; }
  .brand-ens { font-size: 14px; font-weight: 500; color: ${theme.accentLight}; margin-top: 2px; }
  .pill {
    display: inline-flex; align-items: center; gap: 8px;
    width: fit-content;
    padding: 7px 14px; border-radius: 999px;
    border: 1px solid ${theme.pillBorder};
    background: ${theme.pillBg};
    color: ${theme.accentLight};
    font-size: 13px; font-weight: 600; letter-spacing: 0.04em; text-transform: uppercase;
  }
  .dot { width: 8px; height: 8px; border-radius: 50%; background: ${theme.accentLight}; }
  h1 {
    font-size: 50px; font-weight: 800; line-height: 1.08;
    letter-spacing: -0.025em;
    color: #ffffff;
    margin-top: 18px;
  }
  .subtitle {
    font-size: 20px; line-height: 1.45; color: #C4C4C4;
    margin-top: 16px; max-width: 560px;
  }
  .pillars { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 22px; }
  .pillar {
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.14);
    border-radius: 999px;
    padding: 9px 16px;
    font-size: 14px; font-weight: 600; color: #E5E5E5;
  }
  .footer-row { display: flex; align-items: center; gap: 18px; margin-top: 20px; }
  .cta {
    display: inline-flex; align-items: center;
    padding: 11px 22px; border-radius: 999px;
    background: ${theme.accent}; color: #ffffff;
    font-size: 15px; font-weight: 700; letter-spacing: 0.01em;
    box-shadow: 0 8px 24px ${theme.ctaShadow};
    white-space: nowrap;
  }
  .url { font-size: 15px; font-weight: 600; color: #9A9A9A; white-space: nowrap; }
  .url strong { color: #ffffff; }
  .right {
    position: relative; flex: 1;
    padding: 46px 46px 46px 0;
    display: flex; align-items: center;
  }
  .photo-frame {
    position: relative; width: 100%; height: 100%;
    border-radius: 22px; overflow: hidden;
    border: 1px solid ${theme.pillBorder};
    box-shadow: 0 24px 60px rgba(0, 0, 0, 0.65);
  }
  .photo-frame img {
    width: 100%; height: 100%; object-fit: cover; object-position: center 35%;
  }
  .photo-caption {
    position: absolute; left: 0; right: 0; bottom: 0;
    padding: 36px 20px 16px;
    background: linear-gradient(to top, rgba(0,0,0,0.88), rgba(0,0,0,0));
    font-size: 14px; font-weight: 600; color: #ffffff;
  }
  .photo-caption span { color: ${theme.accentLight}; }
</style>
</head>
<body>
  <div class="canvas">
    <div class="accent-bar"><span></span><span></span><span></span></div>
    <div class="left">
      <div class="brand">
        <img src="data:image/svg+xml;base64,${logoBase64}" alt="Web3 Afrika" />
        <div class="brand-text">
          <span class="brand-name">WEB3 AFRIKA</span>
          <span class="brand-ens">web3afrika.eth &bull; Pan-African Non-Profit</span>
        </div>
      </div>

      <div>
        <div class="pill"><span class="dot"></span>${escapeHtml(card.badge)}</div>
        <h1>${escapeHtml(card.headline)}</h1>
        <p class="subtitle">${escapeHtml(card.subtitle)}</p>
      </div>

      <div>
        <div class="pillars">${pillarsHtml}</div>
        <div class="footer-row">
          <div class="cta">${escapeHtml(card.cta)}</div>
          <div class="url"><strong>www.web3afrika.com</strong> &nbsp;&middot;&nbsp; @web3afrika</div>
        </div>
      </div>
    </div>

    <div class="right">
      <div class="photo-frame">
        <img src="${photoUri}" alt="Web3 Afrika community" />
        <div class="photo-caption"><span>${escapeHtml(theme.photoCaptionTitle)}</span> ${escapeHtml(theme.photoCaptionText)}</div>
      </div>
    </div>
  </div>
</body>
</html>`;
}

const chromeBin = CHROME_CANDIDATES.find(p => fs.existsSync(p));
if (!chromeBin) {
	console.log(
		"[generate-og-cards] Chrome/Chromium not found; keeping existing public/og/*.jpg",
	);
	process.exit(0);
}

fs.mkdirSync(OUT_DIR, { recursive: true });
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "w3a-og-"));

try {
	for (const card of CARDS) {
		const htmlPath = path.join(tmpDir, `${card.slug}.html`);
		const pngPath = path.join(tmpDir, `${card.slug}.png`);
		const jpgPath = path.join(OUT_DIR, `${card.slug}.jpg`);
		fs.writeFileSync(htmlPath, buildHtml(card), "utf8");
		execFileSync(
			chromeBin,
			[
				"--headless",
				"--disable-gpu",
				"--window-size=1200,630",
				"--hide-scrollbars",
				`--screenshot=${pngPath}`,
				`file://${htmlPath}`,
			],
			{ stdio: "pipe" },
		);
		execFileSync(
			"sips",
			[
				"-s",
				"format",
				"jpeg",
				"-s",
				"formatOptions",
				"86",
				pngPath,
				"--out",
				jpgPath,
			],
			{ stdio: "pipe" },
		);
		const sizeKb = Math.round(fs.statSync(jpgPath).size / 1024);
		console.log(
			`[generate-og-cards] ${card.category.padEnd(9)} -> public/og/${card.slug}.jpg (${sizeKb} KB)`,
		);
	}
} finally {
	fs.rmSync(tmpDir, { recursive: true, force: true });
}
