import { createHash } from "node:crypto";
import { cp, mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "vite";
import { isIndexableContext } from "../lib/deployment.mjs";
import { projectSlugs } from "../data/project-order.mjs";
import { films, workprintChapters } from "../data/films.mjs";

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const projectDirectory = path.resolve(scriptDirectory, "..");
const clientDirectory = path.join(projectDirectory, "dist", "client");
const outputDirectory = path.join(projectDirectory, "netlify-dist");
const siteConfig = JSON.parse(
  await readFile(path.join(projectDirectory, "config", "site.json"), "utf8"),
);
const deploymentConfig = JSON.parse(
  await readFile(path.join(projectDirectory, "config", "deployment.json"), "utf8"),
);
const siteOrigin = (process.env.SITE_URL ?? siteConfig.defaultOrigin).replace(/\/$/, "");
const deploymentContext = process.env.CONTEXT ?? "local";
const isIndexable = isIndexableContext(
  deploymentContext,
  deploymentConfig.nonIndexableContexts,
);
const workerUrl = pathToFileURL(
  path.join(projectDirectory, "dist", "server", "index.js"),
);
workerUrl.searchParams.set("netlify-export", `${Date.now()}`);

const { default: worker } = await import(workerUrl.href);

// The case-study routes follow the same slug list as data/projects.ts.
const routes = [
  "/",
  ...projectSlugs.map((slug) => `/work/${slug}`),
  "/writing/becoming-sir",
  ...films.map(({ slug }) => `/films/${slug}`),
];
const cueRoutes = workprintChapters.map(({ path }) => path.slice(0, -1));

function makeEnvironment() {
  return {
    ASSETS: {
      fetch: async () => new Response("Not found", { status: 404 }),
    },
  };
}

// The raw SSR output for every route legitimately contains dozens of
// <script>/modulepreload tags — the framework's own hydration and
// navigation runtime — even though this app has zero "use client"
// components. Stripping that scaffolding is expected and necessary here,
// not a sign something went wrong.
function stripRuntime(html) {
  return html
    .replace(
      /<script\b(?![^>]*\btype=["']application\/ld\+json["'])[^>]*>[\s\S]*?<\/script>/gi,
      "",
    )
    .replace(
      /<link\b(?=[^>]*(?:rel=["']modulepreload["']|as=["']script["']|href=["'][^"']+\.js(?:\?[^"']*)?["']))[^>]*>/gi,
      "",
    );
}

async function render(route, expectedStatus = 200) {
  const response = await worker.fetch(
    new Request(`${siteOrigin}${route}`, {
      headers: {
        accept: "text/html",
        // Paired with next.config.ts htmlLimitedBots so metadata renders in <head>.
        "user-agent": "portfolio-static-export",
      },
    }),
    makeEnvironment(),
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );

  if (response.status !== expectedStatus) {
    throw new Error(`Static render failed for ${route}: ${response.status}`);
  }

  const html = stripRuntime(await response.text());
  // This only catches markup the strip regexes above didn't match — it does
  // NOT detect a genuine "use client" component, which would still render
  // its static HTML shell cleanly after stripping and just silently lose
  // its interactivity. That's guarded separately: eslint.config.mjs bans
  // the "use client"/"use server" directives outright in app/ and
  // components/, so this check and that lint rule are deliberately two
  // different layers, not redundant with each other.
  if (
    /<script\b(?![^>]*\btype=["']application\/ld\+json["'])/i.test(html) ||
    /\/_next\/image\?/i.test(html)
  ) {
    throw new Error(`Static render for ${route} still contains runtime-only markup`);
  }

  return html;
}

// Keep the historical originals in public/ without publishing them. Other
// files can be direct downloads even when no portfolio page links to them.
const archivedMedia = new Set([
  "images/afterlight.webp",
  "images/preston-about.jpg",
  "images/preston-about-portrait.webp",
  "images/preston-session-mobile.jpg",
  "images/preston-session-site.jpg",
  "images/tap-projects-live.png",
  "images/tap-san-marcos-live.png",
  "images/tap-san-marcos-model.webp",
  "images/tap-site-after.jpg",
  "images/wild-feathers-mobile.jpg",
  "images/wild-feathers-site.jpg",
  "images/wild-feathers-timeline-live.png",
  "images/wimberly-mobile.jpg",
  "images/wimberly-reference.avif",
  "images/wimberly-site.jpg",
  "images/wimberly-workshop-hero.avif",
  "video/wimberly-material-study.mp4",
  "video/wimberly-material-study-refined.mp4",
].map((file) => path.join(clientDirectory, file)));

await rm(outputDirectory, { recursive: true, force: true });
await cp(clientDirectory, outputDirectory, {
  recursive: true,
  filter: (source) => !archivedMedia.has(source),
});

// stripRuntime removes every script reference, so the framework's client
// chunks, build-id manifests, and Vite metadata are unreachable. Keep only
// the hashed CSS and the fonts it references.
const staticDirectory = path.join(outputDirectory, "_next", "static");
for (const entry of await readdir(staticDirectory)) {
  if (entry !== "css" && entry !== "media") {
    await rm(path.join(staticDirectory, entry), { recursive: true, force: true });
  }
}
for (const entry of [".vite", ".assetsignore", "vinext-client-entry-manifest.json"]) {
  await rm(path.join(outputDirectory, entry), { recursive: true, force: true });
}

for (const route of [...routes, ...cueRoutes]) {
  const targetDirectory =
    route === "/"
      ? outputDirectory
      : path.join(outputDirectory, ...route.slice(1).split("/"));
  await mkdir(targetDirectory, { recursive: true });
  // trailingSlash is enabled, so render the canonical directory form.
  await writeFile(
    path.join(targetDirectory, "index.html"),
    await render(route === "/" ? route : `${route}/`),
  );
}

// The film is a standalone document. Never pass portfolio pages through this step.
const filmDirectory = path.join(projectDirectory, "frontier-silence");
const [bundle] = await build({
  configFile: false,
  publicDir: false,
  logLevel: "silent",
  build: {
    write: false,
    target: "es2022",
    lib: { entry: path.join(filmDirectory, "player.js"), formats: ["iife"], name: "FrontierSilence" },
  },
});
const [player] = bundle.output;
if (bundle.output.length !== 1 || player.type !== "chunk" || /<\/script/i.test(player.code)) {
  throw new Error("Frontier Silence must build as one inline script");
}
const hash = createHash("sha256").update(player.code).digest("base64");
const headers = await readFile(path.join(projectDirectory, "netlify.toml"), "utf8");
if (!headers.includes(`'sha256-${hash}'`)) {
  throw new Error(`Review the Frontier Silence changes and update script-src in netlify.toml to include 'sha256-${hash}'`);
}
const filmTemplate = await readFile(path.join(filmDirectory, "index.html"), "utf8");
const filmPage = filmTemplate
  .replaceAll("{{origin}}", siteOrigin)
  .replace("{{robots}}", isIndexable ? "index, follow" : "noindex, nofollow, noarchive")
  .replace("{{player}}", () => player.code);
await writeFile(path.join(outputDirectory, "frontier-silence", "index.html"), filmPage);

const canonicalRoutes = [...routes, "/frontier-silence"];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${canonicalRoutes
  .map((route) => {
    const canonicalUrl = route === "/" ? `${siteOrigin}/` : `${siteOrigin}${route}/`;
    return `  <url><loc>${canonicalUrl}</loc></url>`;
  })
  .join("\n")}
</urlset>
`;

await writeFile(path.join(outputDirectory, "sitemap.xml"), sitemap);
await writeFile(
  path.join(outputDirectory, "robots.txt"),
  isIndexable
    ? `User-agent: *\nAllow: /\n\nSitemap: ${siteOrigin}/sitemap.xml\n`
    : "User-agent: *\nDisallow: /\n",
);

await writeFile(
  path.join(outputDirectory, "404.html"),
  (await render("/__portfolio-not-found__/", 404))
    .replace(/<link\b(?=[^>]*\brel=["']canonical["'])[^>]*>/gi, "")
    // The layout's homepage card does not describe missing pages.
    .replace(/<meta\b(?=[^>]*\b(?:property|name)=["'](?:og|twitter):)[^>]*>/gi, "")
    // The framework's noindex tag and inherited layout robots can conflict.
    .replace(/<meta\b(?=[^>]*\bname=["']robots["'])[^>]*>/gi, "")
    .replace(/<\/head>/i, '<meta name="robots" content="noindex, nofollow"/></head>'),
);

console.log(`Exported ${canonicalRoutes.length} canonical routes and ${cueRoutes.length} film cues to ${outputDirectory}`);
