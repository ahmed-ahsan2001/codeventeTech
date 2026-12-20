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

const NAV_LINKS = [
  ["/", "Home"],
  ["/erp-software-pakistan", "ERP Software in Pakistan"],
  ["/erpnext-implementation", "ERPNext Implementation"],
  ["/erp-system-small-business", "ERP System for Small Business"],
  ["/hr-software", "HR & Payroll Software"],
  ["/shopify-development-company", "Shopify Development Company"],
  ["/seo-services-pakistan", "SEO Services Pakistan"],
  ["/digital-marketing-pakistan", "Digital Marketing Pakistan"],
  ["/services", "Services"],
  ["/portfolio", "Portfolio"],
  ["/blog", "Blog"],
  ["/contact", "Contact"],
];

/** Crawler-visible fallback — sibling of #root so React mount does not flash raw text. */
function seoFallbackBlock(route) {
  const h1 = route.ogTitle || route.title;
  const links = NAV_LINKS.filter(([p]) => p !== route.path)
    .map(([p, label]) => `<li><a href="${p}">${escapeHtml(label)}</a></li>`)
    .join("");
  const extra = route.seoExtraHtml ? `\n${route.seoExtraHtml}` : "";
  return `<div id="cv-seo-fallback" class="cv-seo-fallback" aria-hidden="true"><main><h1>${escapeHtml(h1)}</h1><p>${escapeHtml(route.description)}</p>${extra}<nav aria-label="Main"><ul>${links}</ul></nav></main></div>\n    <div id="root"></div>`;
}

const ROOT_PLACEHOLDER = '<div id="root"></div>';

for (const route of PRERENDER_ROUTES) {
  let html = patchHead(template, route);
  if (html.includes('id="cv-seo-fallback"')) {
    html = html.replace(/<div id="cv-seo-fallback"[\s\S]*?<\/div>\s*<div id="root"><\/div>/, seoFallbackBlock(route));
  } else if (html.includes('<div id="root"><main>')) {
    html = html.replace(/<div id="root">[\s\S]*?<\/div>\s*(?=<script|<\/body>)/, seoFallbackBlock(route));
  } else {
    html = html.replace(ROOT_PLACEHOLDER, seoFallbackBlock(route));
  }
  if (route.path === "/") {
    fs.writeFileSync(templatePath, html, "utf-8");
    continue;
  }
  // Write <route>.html (not <route>/index.html) so Netlify serves /route with 200
  // instead of 301-redirecting to /route/, which conflicts with the canonical URL.
  const file = path.join(outDir, `${route.path.replace(/^\//, "")}.html`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html, "utf-8");
}

console.log(`Prerendered HTML for ${PRERENDER_ROUTES.length} routes in ${outDir}`);
