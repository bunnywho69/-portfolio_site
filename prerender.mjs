import { mkdtemp, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { build } from "vite";

const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL || "portfoliosite-prgshwl.vercel.app";
const origin = new URL("https://" + domain).origin;
const pages = [
  {
    path: "/",
    title: "Parag Shewale | Video Editing, Motion Graphics & VFX",
    description: "Explore Parag Shewale’s portfolio of short films, esports graphics, sound design and colour grading, including work from Falmouth University.",
  },
  {
    path: "/professional-work",
    title: "Professional Work | Parag Shewale",
    description: "Watch Move On and explore Parag Shewale’s Call of Duty: Mobile credits, tournament posters and broadcast graphics for Mutation eSports.",
  },
  {
    path: "/university-work",
    title: "Falmouth University Projects | Parag Shewale",
    description: "Explore Parag Shewale’s title animation, underwater colour grading, Doc Rowe documentary graphics and sound design at Falmouth University.",
  },
  {
    path: "/internships",
    title: "Falmouth Video Editing Internship | Parag Shewale",
    description: "See the animated titles, lower thirds and credits Parag Shewale created in After Effects for Falmouth University’s Employability Team.",
  },
];

function escapeHtml(text) {
  return text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
}

function metadata(page, portrait) {
  const url = origin + page.path;
  const title = escapeHtml(page.title);
  const description = escapeHtml(page.description);
  const person = {
    "@type": "Person",
    name: "Parag Shewale",
    url: origin + "/",
    jobTitle: "Video Editor and Motion Graphics Designer",
    alumniOf: { "@type": "CollegeOrUniversity", name: "Falmouth University" },
  };
  const schema = {
    "@context": "https://schema.org",
    "@type": page.path === "/" ? "ProfilePage" : "CollectionPage",
    url, name: page.title, description: page.description,
    ...(page.path === "/" ? { mainEntity: person } : { author: person }),
  };
  return `<title>${title}</title>
    <meta name="description" content="${description}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Parag Shewale" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:image" content="${portrait}" />
    <meta property="og:image:alt" content="Parag Shewale" />
    <meta name="twitter:card" content="summary" />
    <meta name="twitter:image" content="${portrait}" />
    <script type="application/ld+json">${JSON.stringify(schema).replaceAll("<", "\\u003c")}</script>`;
}

// Render the same React tree used by the browser. Keep server code outside dist.
const temporary = await mkdtemp(".tmp-render-");
try {
  await build({
    build: {
      ssr: "src/app/App.tsx",
      outDir: temporary,
      rollupOptions: { output: { entryFileNames: "app.mjs" } },
    },
  });
  const { default: App } = await import(pathToFileURL(temporary + "/app.mjs").href);
  const template = await readFile("dist/index.html", "utf8");

  const portrait = (await readdir("dist/assets")).find(file => file.startsWith("parag-shewale-"));
  if (!portrait) throw new Error("Missing portfolio portrait");
  for (const page of pages) {
    const html = renderToString(createElement(App, { pathname: page.path }));
    const output = template.replace(/<title>.*?<\/title>/, () => metadata(page, origin + "/assets/" + portrait))
      .replace('<div id="root"></div>', () => `<div id="root">${html}</div>`);
    await writeFile("dist" + (page.path === "/" ? "/index" : page.path) + ".html", output);
  }
  const urls = pages.map(page => `  <url><loc>${origin}${page.path}</loc></url>`).join("\n");
  await writeFile("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>\n`);
  await writeFile("dist/robots.txt", `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
} finally {
  await rm(temporary, { recursive: true, force: true });
}
