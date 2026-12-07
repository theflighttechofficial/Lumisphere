// Generates the crawlable SEO files from src/data/profile.js so they never drift from the app:
//   public/varun-vaibhav.html  static, JS-free profile page (served at /varun-vaibhav)
//   public/sitemap.xml
//   public/robots.txt
// Runs automatically before `npm run build` (see "prebuild" in package.json).

import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import {
    profile,
    socials,
    education,
    impactStats,
    experience,
    leadership,
    projects,
    skillGroups,
    certifications,
    achievements,
    research,
} from "../src/data/profile.js";

const SITE = (process.env.SITE_URL || profile.portfolio || "https://lumisphere-nine.vercel.app").replace(/\/$/, "");
const PROFILE_PATH = "/varun-vaibhav";
const today = new Date().toISOString().slice(0, 10);
const publicDir = join(dirname(fileURLToPath(import.meta.url)), "..", "public");

const esc = (s = "") =>
    String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const sameAs = socials.map((s) => s.url);

const title = `Varun Vaibhav (S. Varun Vaibhav) — ${profile.role}, Chennai`;
const description = `Varun Vaibhav is an AI and data analytics engineer and a B.Tech CSE student at SRIHER, Chennai. Varun was a Data Analyst Intern at L&T Construction, led a team at SIH 2026 and took part in the IBM Z Datathon 2026. This page covers projects, experience, skills and contact details.`;

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "ProfilePage",
            "@id": `${SITE}${PROFILE_PATH}#page`,
            url: `${SITE}${PROFILE_PATH}`,
            name: title,
            description,
            dateModified: today,
            isPartOf: { "@id": `${SITE}/#website` },
            mainEntity: { "@id": `${SITE}/#person` },
        },
        {
            "@type": "Person",
            "@id": `${SITE}/#person`,
            name: profile.name,
            alternateName: ["Varun Vaibhav", "Varun Vaibhav S", "S Varun Vaibhav", "Varun"],
            jobTitle: profile.role,
            description: profile.summary,
            url: `${SITE}/`,
            image: `${SITE}/og-image.png`,
            address: { "@type": "PostalAddress", addressLocality: "Chennai", addressRegion: "Tamil Nadu", addressCountry: "IN" },
            alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
            knowsAbout: [...new Set(skillGroups.flatMap((g) => g.core).concat(["Data Analytics", "Machine Learning", "Retrieval-Augmented Generation", "Data Engineering"]))],
            knowsLanguage: ["English", "German"],
            sameAs,
        },
    ],
};

const statusLabel = { production: "In production", live: "Live", research: "Research", hackathon: "Hackathon", building: "In development", archived: "Completed" };

const projectLinks = (links = {}) => {
    const out = [];
    if (links.live) out.push(`<a href="${esc(links.live)}" rel="noopener">Live site</a>`);
    if (links.repo) out.push(`<a href="${esc(links.repo)}" rel="noopener">Source code</a>`);
    if (links.video) out.push(`<a href="${esc(links.video)}" rel="noopener">Video</a>`);
    if (links.extra) out.push(`<a href="${esc(links.extra.url)}" rel="noopener">${esc(links.extra.label)}</a>`);
    return out.length ? `<p class="links">${out.join(" · ")}</p>` : "";
};

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="author" content="${esc(profile.name)}">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
<link rel="canonical" href="${SITE}${PROFILE_PATH}">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="icon" type="image/png" sizes="48x48" href="/favicon-48.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta name="theme-color" content="#050505">
<meta property="og:type" content="profile">
<meta property="profile:first_name" content="Varun">
<meta property="profile:last_name" content="Vaibhav">
<meta property="og:url" content="${SITE}${PROFILE_PATH}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:site_name" content="Varun Vaibhav">
<meta property="og:image" content="${SITE}/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Varun Vaibhav — ${esc(profile.role)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${SITE}/og-image.png">
<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
<style>
:root{--bg:#050505;--fg:#e7e5e4;--muted:#a8a29e;--accent:#fbbf24;--line:#27272a;--card:#0f0f10}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--fg);font:16px/1.65 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;overflow-wrap:break-word}
a{color:var(--accent)}
.wrap{max-width:860px;margin:0 auto;padding:48px 16px 80px}
header{border-bottom:1px solid var(--line);padding-bottom:28px;margin-bottom:8px}
h1{font-size:clamp(30px,6vw,46px);line-height:1.1;margin:0 0 8px;color:#fff}
.role{color:var(--accent);font-weight:600;margin:0 0 14px}
h2{font-size:22px;margin:44px 0 14px;color:#fff;border-left:3px solid var(--accent);padding-left:10px}
h3{font-size:17px;margin:0 0 4px;color:#fff}
.meta{color:var(--muted);font-size:14px;margin:0 0 8px}
.card{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:18px;margin:0 0 14px}
ul{padding-left:20px;margin:8px 0}
.cta{display:inline-block;margin-top:10px;background:var(--accent);color:#111;padding:10px 18px;border-radius:999px;font-weight:700;text-decoration:none}
.links{font-size:14px;margin:8px 0 0}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px}
.stats div{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:12px}
.stats b{display:block;color:var(--accent);font-size:18px}
.chips{color:var(--muted);font-size:14px}
footer{margin-top:56px;border-top:1px solid var(--line);padding-top:18px;color:var(--muted);font-size:13px}
</style>
</head>
<body>
<div class="wrap">
<header>
<h1>Varun Vaibhav</h1>
<p class="role">${esc(profile.name)} · ${esc(profile.role)} · ${esc(profile.location)}</p>
<p>${esc(profile.summary)}</p>
<p>${esc(profile.availability)}.</p>
<a class="cta" href="/">Open the interactive portfolio →</a>
</header>

<main>
<section aria-labelledby="impact">
<h2 id="impact">Impact</h2>
<div class="stats">
${impactStats.map((s) => `<div><b>${esc(s.value)}</b>${esc(s.label)}</div>`).join("\n")}
</div>
</section>

<section aria-labelledby="experience">
<h2 id="experience">Experience</h2>
${experience
    .map(
        (e) => `<article class="card">
<h3>${esc(e.role)} — ${esc(e.company)}</h3>
<p class="meta">${esc(e.period)} · ${esc(e.location)}</p>
<p>${esc(e.summary)}</p>
<ul>${e.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
<p class="chips">${esc(e.stack.join(" · "))}</p>
</article>`
    )
    .join("\n")}
</section>

<section aria-labelledby="leadership">
<h2 id="leadership">Leadership</h2>
<ul>${leadership.map((l) => `<li><strong>${esc(l.title)}</strong> — ${esc(l.detail)}</li>`).join("")}</ul>
</section>

<section aria-labelledby="projects">
<h2 id="projects">Projects</h2>
${projects
    .map(
        (p) => `<article class="card">
<h3>${esc(p.title)}</h3>
<p class="meta">${esc(statusLabel[p.status] || p.status)} · ${esc(p.year)}</p>
<p><strong>${esc(p.tagline)}</strong> ${esc(p.description)}</p>
<p class="chips">${esc(p.stack.join(" · "))}</p>
${projectLinks(p.links)}
</article>`
    )
    .join("\n")}
</section>

<section aria-labelledby="achievements">
<h2 id="achievements">Achievements</h2>
<ul>${achievements.map((a) => `<li><strong>${esc(a.title)}</strong> (${esc(a.org)}) — ${esc(a.detail)}</li>`).join("")}</ul>
</section>

<section aria-labelledby="research">
<h2 id="research">Research</h2>
<ul>${research.map((r) => `<li><a href="${esc(r.link)}" rel="noopener">${esc(r.title)}</a> — ${esc(r.venue)}. ${esc(r.detail)}</li>`).join("")}</ul>
</section>

<section aria-labelledby="skills">
<h2 id="skills">Skills</h2>
${skillGroups.map((g) => `<p><strong>${esc(g.label)}:</strong> ${esc(g.items.join(", "))}</p>`).join("\n")}
</section>

<section aria-labelledby="education">
<h2 id="education">Education</h2>
<p><strong>${esc(education.degree)}</strong><br>${esc(education.school)} · ${esc(education.period)} · CGPA ${esc(education.cgpa)}</p>
</section>

<section aria-labelledby="certifications">
<h2 id="certifications">Certifications</h2>
<ul>${certifications.map((c) => `<li>${esc(c.title)} — ${esc(c.issuer)} (${esc(c.date)})</li>`).join("")}</ul>
</section>

<section aria-labelledby="contact">
<h2 id="contact">Contact</h2>
<p>Email: <a href="mailto:${esc(profile.email)}">${esc(profile.email)}</a></p>
<ul>${socials.map((s) => `<li><a href="${esc(s.url)}" rel="me noopener">${esc(s.label)}</a> (${esc(s.handle)})</li>`).join("")}</ul>
</section>
</main>

<footer>© ${new Date().getFullYear()} ${esc(profile.name)} · <a href="/">Interactive portfolio</a> · Last updated ${today}</footer>
</div>
</body>
</html>
`;

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${SITE}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
    <image:image><image:loc>${SITE}/og-image.png</image:loc></image:image>
  </url>
  <url>
    <loc>${SITE}${PROFILE_PATH}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
</urlset>
`;

const robots = `# ${SITE}
User-agent: *
Allow: /

Sitemap: ${SITE}/sitemap.xml
`;

writeFileSync(join(publicDir, "varun-vaibhav.html"), html);
writeFileSync(join(publicDir, "sitemap.xml"), sitemap);
writeFileSync(join(publicDir, "robots.txt"), robots);
console.log(`SEO files generated for ${SITE} (${today})`);
