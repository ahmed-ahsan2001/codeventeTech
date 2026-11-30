/**
 * After `vite build`, writes route-specific index.html files with correct
 * title, description, canonical, and Open Graph tags for crawlers.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { PRERENDER_ROUTES } from "./prerender-routes.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const outDir = path.resolve(root, "dist/public");
const siteUrl = (process.env.VITE_SITE_URL || "https://codevente.com").replace(/\/$/, "");

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/"/g, "&quot;");
}

function patchHead(html, route) {
  const canonical = `${siteUrl}${route.path === "/" ? "/" : route.path}`;
  const ogImage = route.ogImage || `${siteUrl}/og-image.png`;
  const ogTitle = route.ogTitle || route.title;
  let out = html;

  const setMeta = (pattern, replacement) => {
    if (pattern.test(out)) {
      out = out.replace(pattern, replacement);
    } else {
      out = out.replace("</head>", `${replacement}\n  </head>`);
    }
  };

  out = out.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(route.title)}</title>`);

  setMeta(
    /<meta name="description" content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${escapeHtml(route.description)}" />`,
  );
  setMeta(
    /<meta name="keywords" content="[^"]*"\s*\/?>/,
    `<meta name="keywords" content="${escapeHtml(route.keywords || "")}" />`,
  );
  setMeta(
    /<link rel="canonical" href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${escapeHtml(canonical)}" />`,
  );
  setMeta(
    /<meta property="og:title" content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${escapeHtml(ogTitle)}" />`,
  );
  setMeta(
    /<meta property="og:description" content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${escapeHtml(route.description)}" />`,
  );
  setMeta(
    /<meta property="og:url" content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${escapeHtml(canonical)}" />`,
  );
  setMeta(
    /<meta property="og:image" content="[^"]*"\s*\/?>/,
    `<meta property="og:image" content="${escapeHtml(ogImage)}" />`,
  );
  setMeta(
    /<meta name="twitter:title" content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${escapeHtml(ogTitle)}" />`,
  );
  setMeta(
    /<meta name="twitter:description" content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${escapeHtml(route.description)}" />`,
  );
  setMeta(
    /<meta name="twitter:image" content="[^"]*"\s*\/?>/,
    `<meta name="twitter:image" content="${escapeHtml(ogImage)}" />`,
  );

  return out;
}

const templatePath = path.join(outDir, "index.html");
if (!fs.existsSync(templatePath)) {
  console.error("prerender-html: dist/public/index.html not found. Run vite build first.");
  process.exit(1);
}

const template = fs.readFileSync(templatePath, "utf-8");

for (const route of PRERENDER_ROUTES) {
  const html = patchHead(template, route);
  if (route.path === "/") {
    fs.writeFileSync(templatePath, html, "utf-8");
    continue;
  }
  const dir = path.join(outDir, route.path.replace(/^\//, ""));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), html, "utf-8");
}

console.log(`Prerendered HTML head for ${PRERENDER_ROUTES.length} routes in ${outDir}`);