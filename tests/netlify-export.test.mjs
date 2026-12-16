import assert from "node:assert/strict";
import { readdir, readFile, stat } from "node:fs/promises";
import test from "node:test";
import { projectSlugs } from "../data/project-order.mjs";
import { isIndexableContext } from "../lib/deployment.mjs";

const deployment = JSON.parse(
  await readFile(new URL("../config/deployment.json", import.meta.url), "utf8"),
);
const isIndexable = isIndexableContext(process.env.CONTEXT, deployment.nonIndexableContexts);

const pages = [
  ["../netlify-dist/index.html", /<h1 id="hero-title">Preston <span>Wimberly<\/span><\/h1>/, "https://work.prestonwimberly.com/", "home", "Preston Wimberly | Creative Director and Producer"],
  ["../netlify-dist/work/texas-aviation-partners/index.html", /What if the city already runs its airport\?/, "https://work.prestonwimberly.com/work/texas-aviation-partners/", "texas-aviation-partners", "Texas Aviation Partners Creative Direction | Preston Wimberly"],
  ["../netlify-dist/work/wild-feathers/index.html", /I was there\. I still checked the dates\./, "https://work.prestonwimberly.com/work/wild-feathers/", "wild-feathers", "The Wild Feathers Archive Creative Direction | Preston Wimberly"],
  ["../netlify-dist/work/wimberly-guitars/index.html", /Building a guitar brand/, "https://work.prestonwimberly.com/work/wimberly-guitars/", "wimberly-guitars", "Wimberly Custom Guitars Creative Direction | Preston Wimberly"],
  ["../netlify-dist/work/preston-session-site/index.html", /Put the recordings before the résumé/, "https://work.prestonwimberly.com/work/preston-session-site/", "preston-session-site", "prestonwimberly.com Creative Direction | Preston Wimberly"],
  ["../netlify-dist/writing/becoming-sir/index.html", /We meet our fathers somewhere in the middle of their lives/, "https://work.prestonwimberly.com/writing/becoming-sir/", "becoming-sir", "Becoming Sir | Preston Wimberly"],
  ["../netlify-dist/films/workprint/index.html", /<h1>Workprint<\/h1>/, "https://work.prestonwimberly.com/films/workprint/", "workprint", "Workprint | Preston Wimberly"],
  ["../netlify-dist/films/passing/index.html", /<h1>Passing<\/h1>/, "https://work.prestonwimberly.com/films/passing/", "passing", "Passing | Preston Wimberly"],
];

const exportRoot = new URL("../netlify-dist/", import.meta.url);
const filmUrl = "https://work.prestonwimberly.com/frontier-silence/";

async function exportedFiles(extension, directory = exportRoot) {
  const files = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const entryUrl = new URL(`${entry.name}${entry.isDirectory() ? "/" : ""}`, directory);
    if (entry.isDirectory()) files.push(...(await exportedFiles(extension, entryUrl)));
    else if (entry.name.endsWith(extension)) files.push(entryUrl);
  }
  return files;
}

function structuredData(html) {
  return [...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)]
    .map((match) => JSON.parse(match[1]));
}

test("exports every portfolio route as standalone Netlify HTML", async () => {
  for (const [relativePath, expectedCopy, canonicalUrl, socialSlug, title] of pages) {
    const html = await readFile(new URL(relativePath, import.meta.url), "utf8");
    assert.match(html, expectedCopy);
    assert.doesNotMatch(
      html,
      /<script\b(?![^>]*\btype=["']application\/ld\+json["'])/i,
    );
    assert.doesNotMatch(html, /\/_next\/image\?/i);
    assert.match(html, /\/_next\/static\/css\//i);
    assert.ok(html.includes(`<title>${title}</title>`));
    assert.ok(html.includes(`rel="canonical" href="${canonicalUrl}"`));
    assert.ok(html.includes(`property="og:url" content="${canonicalUrl}"`));
    const robots = [...html.matchAll(/<meta\b[^>]*name="robots"[^>]*>/gi)];
    assert.equal(robots.length, 1, `${relativePath} must have one robots directive`);
    assert.match(
      robots[0][0],
      isIndexable ? /content="index, follow"/i : /content="noindex, nofollow, noarchive"/i,
    );
    assert.match(html, /name="twitter:card" content="summary_large_image"/i);
    assert.match(html, /rel="icon" href="\/favicon\.svg"/i);
    if (socialSlug === "home" || projectSlugs.includes(socialSlug)) {
      assert.match(html, /<picture class="responsive-picture">/i);
      assert.match(html, /srcset="\/optimized\/[^"']+\.avif [0-9]+w/i);
    }
    assert.ok(html.includes(`/social/${socialSlug}.jpg`));
    const [jsonLd] = structuredData(html);
    assert.equal(jsonLd["@context"], "https://schema.org");
    const person = jsonLd["@graph"].find((node) => node["@type"] === "Person");
    assert.equal(person?.email, "preston.wimberly@gmail.com");
    assert.ok(jsonLd["@graph"].some((node) => node["@type"] === "WebSite"));
    if (socialSlug === "home") {
      assert.match(html, /mailto:preston\.wimberly@gmail\.com/);
      assert.match(html, /href="#contact">Contact/);
    } else {
      assert.match(html, /href="\/#contact">Contact/);
      if (projectSlugs.includes(socialSlug)) {
        const footer = html.match(/<footer\b[^>]*>[\s\S]*?<\/footer>/)?.[0];
        assert.ok(footer, socialSlug);
        assert.match(footer, /href="\/#work">All selected work<\/a>/);
        assert.match(footer, /href="\/downloads\/preston-wimberly-resume\.pdf">Résumé/);
        assert.match(footer, /href="mailto:preston\.wimberly@gmail\.com">preston\.wimberly@gmail\.com<\/a>/);
        assert.equal(html.match(/href="mailto:/gi)?.length, 1, socialSlug);
      } else {
        assert.doesNotMatch(html, /href="mailto:/);
      }
    }
    assert.doesNotMatch(html, /preston@prestonwimberly\.com/);
    assert.doesNotMatch(JSON.stringify(jsonLd), /sameAs/);
    if (socialSlug === "home") {
      assert.ok(jsonLd["@graph"].some((node) => node["@type"] === "ProfilePage"));
      assert.equal(
        jsonLd["@graph"].filter((node) => node["@type"] === "CreativeWork").length,
        3,
      );
    } else if (socialSlug === "becoming-sir") {
      const essay = jsonLd["@graph"].find((node) => node["@type"] === "Article");
      assert.equal(essay?.headline, "Becoming Sir");
      assert.equal(essay.url, canonicalUrl);
      assert.equal(essay.author["@id"], person["@id"]);
      assert.match(html, /property="og:type" content="article"/);
    } else if (canonicalUrl.includes("/films/")) {
      const video = jsonLd["@graph"].find((node) => node["@type"] === "VideoObject");
      assert.equal(video?.url, canonicalUrl);
      assert.equal(new URL(video.contentUrl).pathname, "/video/" + socialSlug + ".mp4");
      assert.match(html, /property="og:type" content="video\.other"/);
    } else {
      assert.equal(
        jsonLd["@graph"].filter((node) => node["@type"] === "CreativeWork").length,
        1,
      );
    }
  }
});

test("keeps the interactive film separate with on-demand playback and a direct MP4 fallback", async () => {
  const directory = new URL("frontier-silence/", exportRoot);
  const html = await readFile(new URL("index.html", directory), "utf8");
  assert.ok(html.includes(`rel="canonical" href="${filmUrl}"`));
  assert.ok(html.includes(`property="og:url" content="${filmUrl}"`));
  assert.ok(html.includes("/social/frontier-silence.jpg"));
  assert.match(html, /<title>Frontier Silence \| Preston Wimberly<\/title>/);
  assert.match(html, isIndexable ? /name="robots" content="index, follow"/ : /name="robots" content="noindex, nofollow, noarchive"/);
  assert.equal(html.match(/<script\b/gi)?.length, 1);
  assert.doesNotMatch(html, /modulepreload|\/_next\/|\{\{(origin|robots|player)\}\}/);
  assert.match(html, /<audio id="track" preload="none">/);
  assert.match(html, /<video id="film" preload="none" playsinline/);
  const opening = html.match(/<section id="opening"[\s\S]*?<\/section>/)?.[0];
  assert.ok(opening);
  assert.ok(opening.includes('id="enter" href="/frontier-silence/media/film.mp4"'));
  assert.match(opening, /<a id="portfolio" href="\/#frontier-silence">[\s\S]*?portfolio<\/a>/i);
  const media = [
    "Air.jpg", "Atlas.png", "Dirt.png", "Valley.jpg", "music.bin", "recording.mp3",
    "take-0.bin", "take-1.bin", "take-2.bin", "film.mp4", "wide.jpg", "square.jpg",
    "tall.jpg", "lettering.png", "archivo-latin-400-normal.woff2", "LICENSE",
  ];
  for (const file of ["style.css", ...media.map((name) => `media/${name}`)]) {
    assert.ok((await stat(new URL(file, directory))).size > 0, file);
  }
});

test("keeps page metadata in <head> on every exported page", async () => {
  // Static pages ship without runtime JavaScript, so metadata streamed into
  // <body> would never be hoisted for crawlers or link-preview scrapers.
  const htmlFiles = await exportedFiles(".html");
  assert.equal(htmlFiles.length, pages.length + 2 + 3); // Frontier Silence, 404 and three Workprint cues
  for (const file of htmlFiles) {
    const html = await readFile(file, "utf8");
    const head = html.slice(0, html.search(/<\/head>/i));
    const body = html.slice(head.length);
    const patterns = [/<title>/i, /name="description"/i, /name="robots"/i];
    if (!file.pathname.endsWith("/404.html")) {
      patterns.push(/property="og:title"/i, /name="twitter:card"/i);
    }
    for (const pattern of patterns) {
      assert.match(head, pattern, `${file.pathname} is missing ${pattern} in <head>`);
      assert.doesNotMatch(body, pattern, `${file.pathname} renders ${pattern} in <body>`);
    }
  }
});

test("exports all linked assets and leaves unused photos and videos out", async () => {
  const references = new Set();
  for (const file of await exportedFiles(".html")) {
    const html = await readFile(file, "utf8");
    for (const [, attribute, value] of html.matchAll(/\b(src|srcset|href|content|poster)="([^"]+)"/g)) {
      const candidates = attribute === "srcset" ? value.split(",").map((part) => part.trim().split(/\s+/)[0]) : [value];
      for (const candidate of candidates) {
        const localPath = candidate.replace(/^https:\/\/work\.prestonwimberly\.com(?=\/)/, "");
        if (/^\/(?:_next|optimized|images|social|video|downloads)\/|^\/favicon\./.test(localPath)) {
          references.add(decodeURI(localPath.split(/[?#]/)[0]));
        }
      }
    }
  }
  for (const file of await exportedFiles(".css")) {
    const css = await readFile(file, "utf8");
    for (const [, value] of css.matchAll(/url\(["']?(\/[^"')]+)["']?\)/g)) {
      references.add(decodeURI(value.split(/[?#]/)[0]));
    }
  }
  assert.ok(references.size > 20);
  for (const reference of references) {
    await assert.doesNotReject(stat(new URL(`.${reference}`, exportRoot)), `${reference} is referenced but not exported`);
  }
  for (const directory of ["images/", "video/"]) {
    for (const file of await exportedFiles("", new URL(directory, exportRoot))) {
      const reference = decodeURI(file.pathname.slice(exportRoot.pathname.length - 1));
      assert.ok(references.has(reference), `${reference} was published without a page or CSS reference`);
    }
  }
});

test("publishes no unreferenced framework runtime files", async () => {
  assert.deepEqual((await readdir(new URL("_next/static/", exportRoot))).sort(), ["css", "media"]);
  assert.equal((await exportedFiles(".js")).length, 0);
});

test("exports crawl files for every canonical route", async () => {
  const robots = await readFile(
    new URL("../netlify-dist/robots.txt", import.meta.url),
    "utf8",
  );
  const sitemap = await readFile(
    new URL("../netlify-dist/sitemap.xml", import.meta.url),
    "utf8",
  );

  assert.equal(
    robots,
    isIndexable
      ? "User-agent: *\nAllow: /\n\nSitemap: https://work.prestonwimberly.com/sitemap.xml\n"
      : "User-agent: *\nDisallow: /\n",
  );
  const locations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url);
  assert.deepEqual(locations.sort(), [...pages.map(([, , url]) => url), filmUrl].sort());
});

test("every case-study project has a matching exported route and sitemap entry", async () => {
  const sitemap = await readFile(
    new URL("../netlify-dist/sitemap.xml", import.meta.url),
    "utf8",
  );

  for (const slug of projectSlugs) {
    await assert.doesNotReject(
      readFile(
        new URL(`../netlify-dist/work/${slug}/index.html`, import.meta.url),
        "utf8",
      ),
      `data/project-order.mjs declares "${slug}" but netlify-dist/work/${slug}/index.html was not exported`,
    );
    assert.ok(
      sitemap.includes(`<loc>https://work.prestonwimberly.com/work/${slug}/</loc>`),
      `data/project-order.mjs declares "${slug}" but it is missing from sitemap.xml`,
    );
  }

  const sitemapWorkEntries = [...sitemap.matchAll(/<loc>[^<]*\/work\/[^<]+<\/loc>/g)];
  assert.equal(
    sitemapWorkEntries.length,
    projectSlugs.length,
    "sitemap.xml has a different number of /work/ entries than data/project-order.mjs has slugs — check for a stale or orphaned route",
  );
});

test("exports the selected project photography", async () => {
  const html = await readFile(
    new URL("../netlify-dist/index.html", import.meta.url),
    "utf8",
  );
  assert.match(html, /\/images\/wimberly-jack-antique-bronze-knobs\.jpeg/);
  assert.match(html, /alt="The Jack’s walnut body, leather pickguard with a tooled floral pattern, and two antique bronze knobs\."/);
  assert.match(html, /\/images\/wild-feathers-laugh.jpg/);
  assert.match(html, /alt="Black-and-white portrait of the five members of The Wild Feathers seated together by a stone wall\."/);
});

test("exports a branded, non-indexable 404 page", async () => {
  const html = await readFile(
    new URL("../netlify-dist/404.html", import.meta.url),
    "utf8",
  );

  assert.match(html, /Page not found \| Preston Wimberly/);
  assert.match(html, /404 \/ Page not found/);
  assert.match(html, /Return to selected work/);
  assert.match(html, /mailto:preston\.wimberly@gmail\.com/);
  assert.doesNotMatch(html, /preston@prestonwimberly\.com/);
  const robots = [...html.matchAll(/<meta\b[^>]*name="robots"[^>]*>/gi)];
  assert.equal(robots.length, 1, "404 must have one unambiguous robots directive");
  assert.match(robots[0][0], /content="noindex, nofollow"/i);
  assert.doesNotMatch(html, /rel="canonical"/i);
  assert.doesNotMatch(html, /(?:property|name)=["'](?:og|twitter):/i);
  assert.doesNotMatch(
    html,
    /<script\b(?![^>]*\btype=["']application\/ld\+json["'])/i,
  );
});
