/**
 * Post-build HTML <head> normalizer for vite-react-ssg output.
 *
 * vite-react-ssg prepends react-helmet-async tags (including ~9 KB of JSON-LD
 * scripts) before index.html's static <meta charset="UTF-8"> and viewport tags.
 * That pushes <meta charset> past the HTML5 1,024-byte prescan limit and pushes
 * Open Graph / Twitter Card tags deep into <head>, which causes strict social
 * scrapers (X/Twitter, WhatsApp, LinkedIn, Facebook) to fail or drop cards.
 *
 * This script normalizes every prerendered HTML file in dist/ so that:
 * 1. <meta charset="UTF-8"> and <meta name="viewport" ...> appear immediately
 *    after <head> (within the first 100 bytes).
 * 2. All <script type="application/ld+json"> blocks move to the end of <head>,
 *    putting <title>, canonical, Open Graph, and Twitter Card meta tags right
 *    at the top of the document while preserving data-rh="true" for hydration.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, "../dist");

function collectHtmlFiles(dir) {
	const results = [];
	if (!fs.existsSync(dir)) return results;
	for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
		const fullPath = path.join(dir, entry.name);
		if (entry.isDirectory()) {
			results.push(...collectHtmlFiles(fullPath));
		} else if (entry.isFile() && entry.name.endsWith(".html")) {
			results.push(fullPath);
		}
	}
	return results;
}

function normalizeHead(html) {
	const headMatch = html.match(/(<head\b[^>]*>)([\s\S]*?)(<\/head>)/i);
	if (!headMatch) return html;

	const [fullHead, openTag, inner, closeTag] = headMatch;
	let body = inner;

	// 1. Extract <meta charset=...> and <meta name="viewport" ...>
	const charsetRegex = /<meta\s+charset=["'][^"']*["']\s*\/?>/i;
	const viewportRegex = /<meta\s+[^>]*name=["']viewport["'][^>]*\/?>/i;

	const charsetMatch = body.match(charsetRegex);
	if (charsetMatch) {
		body = body.replace(charsetRegex, "");
	}

	const viewportMatch = body.match(viewportRegex);
	if (viewportMatch) {
		body = body.replace(viewportRegex, "");
	}

	// 2. Move JSON-LD scripts to the end of <head> so social meta tags come first
	const jsonLdBlocks = [];
	body = body.replace(
		/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/gi,
		match => {
			jsonLdBlocks.push(match);
			return "";
		},
	);

	const prefix = [charsetMatch?.[0], viewportMatch?.[0]]
		.filter(Boolean)
		.join("");
	const suffix = jsonLdBlocks.join("");

	const rebuilt = `${openTag}${prefix}${body}${suffix}${closeTag}`;
	return html.replace(fullHead, () => rebuilt);
}

const files = collectHtmlFiles(DIST_DIR);
for (const file of files) {
	const original = fs.readFileSync(file, "utf8");
	const updated = normalizeHead(original);
	if (updated !== original) {
		fs.writeFileSync(file, updated, "utf8");
	}
}
console.log(`Normalized <head> in ${files.length} HTML file(s).`);
