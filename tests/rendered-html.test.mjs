import assert from "node:assert/strict";
import test from "node:test";

async function render(path = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    // trailingSlash is enabled, so request the canonical directory form.
    new Request(`http://localhost${path.endsWith("/") ? path : `${path}/`}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("homepage leads with selected work and gives hiring readers direct paths", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  const html = await response.text();
  const opening = html.match(/<section class="hero"[\s\S]*?<\/section>/)[0];
  assert.match(opening, /<h1 id="hero-title">Preston <span>Wimberly<\/span><\/h1>/);
  assert.match(opening, /Photograph by Preston Wimberly/);
  assert.match(opening, /src="\/images\/tap-runway-cover\.jpg"/);
  assert.match(opening, /tap-runway-cover-2000\.avif 2000w/);
  assert.match(opening, /tap-runway-cover-2880\.avif 2880w/);
  assert.match(opening, /tap-runway-cover-2880\.webp 2880w/);
  assert.match(opening, /href="\/work\/texas-aviation-partners\/"/);
  assert.doesNotMatch(opening, /hero-index|hero-summary/);
  const nav = html.match(/<nav class="site-nav"[\s\S]*?<\/nav>/)[0];
  assert.match(nav, /href="#writing"[^>]*>Writing/);
  assert.match(nav, /href="#work"/);
  assert.match(nav, /href="#independent">Films/);
  assert.match(nav, /href="#about">About/);
  assert.match(nav, /href="#contact">Contact/);
  assert.doesNotMatch(nav, /mailto:/);
  assert.match(html, /id="writing"/);
  const rows = [...html.matchAll(/<article class="project-row[\s\S]*?<\/article>/g)].map(match => match[0]);
  assert.equal(rows.length, 3);
  assert.doesNotMatch(rows.join(""), /project-index/);
  assert.deepEqual(rows.map(row => row.match(/<h3><a[^>]*href="([^"]+)"/)[1]), [
    "/work/texas-aviation-partners/",
    "/work/wimberly-guitars/",
    "/work/wild-feathers/",
  ]);
  assert.match(rows[2], /href="https:\/\/thewildfeathersband\.com\/"/);
  assert.match(rows[2], /<blockquote class="project-excerpt">[\s\S]*?craps table\./);
  assert.doesNotMatch(html, /practice-note|Working method|410 performance records/);
  const sectionTitles = [...html.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/g)]
    .map(([, title]) => title.replace(/<[^>]*>/g, "").trim());
  assert.deepEqual(sectionTitles.slice(0, 4), [
    "01 / Selected work", "02 / Writing", "03 / Independent work", "04 / About",
  ]);
  assert.match(rows[0], /Led the website redesign and launch/);
  assert.match(rows[0], /tap-site-2026-12/);
  assert.match(rows[0], /call us for advice/);
  assert.match(rows[0], /Operate\. Develop\. Advise\./);
  assert.doesNotMatch(rows[0], /capabilities\/|storymaps\.arcgis\.com/);
  assert.match(rows[1], /The mark you’d never fix\./);
  assert.match(rows[1], /speculative print ad/);
  assert.doesNotMatch(rows[1], /waitlist|Heirloom/i);
  assert.match(rows[2], /I was there\. I still checked the dates\./);
  assert.match(rows[2], /couldn’t date the photograph.*Willie Nelson/);
  assert.match(rows[0], /href="\/work\/texas-aviation-partners\/#airport-model"/);
  assert.match(rows[0], /href="\/work\/texas-aviation-partners\/#film-direction"/);
  assert.match(rows[1], /href="\/work\/wimberly-guitars\/#print-concept"/);
  for (const [index, title] of ["Texas Aviation Partners", "Wimberly Custom Guitars", "The Wild Feathers"].entries()) {
    assert.ok(rows[index].includes(title));
  }
  assert.match(rows[2], /href="https:\/\/thewildfeathersband\.com\/field-notes\/willie-in-las-vegas\/"/);
  assert.equal(html.match(/<a\b[^>]*href="https:\/\/thewildfeathersband\.com\/field-notes\/willie-in-las-vegas\/"/g)?.length, 1);
  assert.doesNotMatch(html, /san-marcos-regional-airport-expands-with-170-acre-land-purchase|proposed website redesign|Proposed redesign · Review build/);
  assert.match(html, /href="\/downloads\/preston-wimberly-resume\.pdf"/);
  assert.match(nav, /href="\/downloads\/preston-wimberly-resume\.pdf"/);
  assert.match(html, /agency and in-house roles/);
  assert.match(html, /independent projects/);
  const about = html.match(/<section class="about-section"[\s\S]*?<\/section>/)[0];
  assert.equal(about.match(/Texas Monthly/g)?.length, 1);
  assert.match(about, /Texas Aviation Partners[\s\S]*?Wimberly Custom Guitars[\s\S]*?Texas Monthly/);
  assert.match(about, /I have a home studio where I write and record original music for creative projects\./);
  assert.match(about, /For Passing, I wrote the score and played electric guitar and pedal steel\./);
  assert.match(about, /href="\/films\/passing\/"[^>]*>Watch Passing/);
  assert.match(about, /I’m a creative director and producer based in Salt Lake City, Utah\./);
  assert.match(about, /src="\/images\/preston-about-pines\.jpg"/);
  assert.match(about, /preston-about-pines-1254\.avif 1254w/);
  assert.match(about, /preston-about-pines-1254\.webp 1254w/);
  assert.match(about, /alt="Preston Wimberly smiling in front of pine branches\."/);
  assert.doesNotMatch(about, /preston-stage|in performance|stage lights/);
  assert.doesNotMatch(about, /planning a move|planning to relocate/i);
  assert.match(about, /href="\/downloads\/preston-wimberly-resume\.pdf"/);
  assert.match(html, /Warner Bros\./);
  assert.match(html, /Jamestown Revival/);
  assert.doesNotMatch(html, /sandpaper/i);
  const contact = html.match(/<section class="contact-section"[\s\S]*?<\/section>/)[0];
  assert.match(contact, /creative production/);
  assert.match(contact, /independent projects in branding, web design, photography and original music\./);
  assert.match(contact, /<a href="mailto:preston\.wimberly@gmail\.com[^"]*">preston\.wimberly@gmail\.com<\/a>/);
  assert.doesNotMatch(html, /40%|preston@prestonwimberly\.com|Starter Project/);
});

test("Writing leads with the full local essay and keeps the bench essay and TAP profile", async () => {
  const html = await (await render()).text();
  const writing = html.match(/<section\b[^>]*id="writing"[\s\S]*?<\/section>/)[0];
  assert.match(writing, /<h3\b[^>]*>Becoming Sir<\/h3>/);
  assert.deepEqual([...writing.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map(([, href]) => href), [
    "/writing/becoming-sir/",
    "https://wimberlycustomguitars.com/build-journal",
    "https://texasaviationpartners.com/about/jim-wimberly/",
  ]);
  assert.match(writing, /Jim Wimberly[\s\S]*Southwest Airlines/);
  const response = await render("/writing/becoming-sir/");
  assert.equal(response.status, 200);
  const essay = await response.text();
  assert.match(essay, /href="#essay-content"/);
  assert.match(essay, /id="essay-content"/);
  assert.match(essay, /href="\/#writing"/);
  assert.match(essay, /<h1\b[^>]*>Becoming Sir<\/h1>/);
  const article = essay.match(/<article\b[\s\S]*?<\/article>/)[0]
    .replace(/<[^>]*>/g, " ").replace(/\s+/g, " ");
  assert.match(article, /Preston L\. Wimberly/i);
  assert.match(article, /engineering students from Texas State/);
  assert.match(article, /We meet our fathers somewhere in the middle of their lives/);
  assert.match(article, /I shook his hand and thanked him for coming\./);
});

test("Independent work keeps the session case and omits Afterlight and embedded players", async () => {
  const html = await (await render()).text();
  const independent = html.match(/<section\b[^>]*id="independent"[\s\S]*?<\/section>/)[0];
  assert.match(independent, /href="\/work\/preston-session-site\/"/);
  assert.match(independent, /What does he sound like\?/);
  assert.doesNotMatch(html, /afterlight/i);
  assert.doesNotMatch(independent, /<(?:video|audio|iframe)\b/);
});

test("case studies lead with work or a documented story and identify ownership", async () => {
  for (const [slug, title] of [
    ["wimberly-guitars", "Wimberly Custom Guitars"],
    ["texas-aviation-partners", "Texas Aviation Partners"],
    ["wild-feathers", "The Wild Feathers"],
    ["preston-session-site", "prestonwimberly.com"],
  ]) {
    const response = await render(`/work/${slug}`);
    assert.equal(response.status, 200);
    const html = await response.text();
    const hero = html.match(/<header class="case-hero">[\s\S]*?<\/header>/)[0];
    assert.ok(hero.includes(`<h1>${title}</h1>`));
    assert.match(hero, /class="case-role-line"/);
    const main = html.slice(html.indexOf('<main class="case-study'));
    assert.ok(main.indexOf("<img") > 0);
    if (slug !== "preston-session-site") {
      assert.ok(main.indexOf("<img") < main.indexOf('class="case-brief"'));
    }
    assert.match(html, /My role/);
    const credit = slug === "wild-feathers" ? "Sources" : slug === "preston-session-site" ? "Session work" : "Working together";
    assert.ok(html.includes(`<h2>${credit}</h2>`));
    const artifacts = main.indexOf('id="case-artifacts-title"');
    const decision = main.indexOf('id="case-decision-title"');
    assert.ok(artifacts > 0 && decision > 0);
    const storyFirst = slug === "wild-feathers" || slug === "preston-session-site";
    assert.ok(storyFirst ? decision < main.indexOf("<img") : artifacts < decision);
    assert.match(html, /aria-label="Next project"/);
    assert.match(html, /All selected work/);
    assert.match(html, /"@type":"CreativeWork"/);
    assert.match(html, /"email":"preston\.wimberly@gmail\.com"/);
    assert.doesNotMatch(html, /"sameAs"|40%|Direction record/);
  }
});

test("sequential project browsing cycles through the four case studies", async () => {
  const sequence = [
    "/work/texas-aviation-partners",
    "/work/wimberly-guitars",
    "/work/wild-feathers",
    "/work/preston-session-site",
  ];
  for (const [index, path] of sequence.entries()) {
    const html = await (await render(path)).text();
    const navigation = html.match(/<nav class="next-project"[\s\S]*?<\/nav>/)[0];
    assert.match(navigation, /<img\b/);
    assert.ok(navigation.includes(`href="${sequence[(index + 1) % sequence.length]}/"`));
  }
});

function checkRecordingLinks(html, track, desktop, mobile) {
  const lead = html.match(/<section class="case-artifacts case-artifacts-lead"[\s\S]*?<\/section>/)[0];
  const links = [...lead.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map(([, href]) => href);
  const studio = html.includes('class="studio-feature"');
  assert.deepEqual(links, studio ? [track, track, desktop, mobile] : [track, track, track, desktop, mobile]);
  assert.equal(html.split('href="' + track + '"').length - 1, 3);
  assert.match(lead, /class="case-capture-links"[\s\S]*?Enlarge desktop image[\s\S]*?Enlarge phone image/);
}

test("the San Marcos case credits the model work and links each view to its TAP destination", async () => {
  const tap = await (await render("/work/texas-aviation-partners")).text();
  assert.match(tap, /href="#airport-model"/);
  const model = tap.match(/<section\b[^>]*id="airport-model"[^>]*>[\s\S]*?<\/section>/)[0];
  assert.match(model, /Illustrative 3D model by Preston Wimberly/);
  for (const term of ["Blender", "Three.js", "WebGL", "Codex", "Higgsfield", "TxGIO", "USGS"]) {
    assert.ok(model.includes(term), term);
  }
  const viewer = "https://texasaviationpartners.com/experience/#khyi-";
  assert.ok(model.includes('href="' + viewer + '3d" target="_blank" rel="noreferrer">Explore the airfield'));
  assert.ok(model.includes('href="' + viewer + 'tour" target="_blank" rel="noreferrer">Take the six-stop tour'));
  assert.match(model, /<fieldset\b[^>]*aria-label="Choose a view of the airport model"/);
  const choices = [...model.matchAll(/<input\b[^>]*>/g)].map(([input]) => {
    assert.match(input, /type="radio"/);
    assert.match(input, /name="airport-view"/);
    return [input.match(/value="([^"]+)"/)[1], /\bchecked\b/.test(input)];
  });
  assert.deepEqual(choices, [["Tower", true], ["Apron", false], ["Hangar", false]]);
  const figures = [...model.matchAll(/<figure\b[^>]*>\s*<a\b[^>]*href="([^"]+)"[\s\S]*?<img\b[^>]*\bsrc="([^"]+)"/g)];
  assert.deepEqual(figures.map(([, href, src]) => [href, src]), [
    [viewer + "tour", "/images/tap-san-marcos-tower.webp"],
    [viewer + "3d", "/images/tap-san-marcos-apron.webp"],
    [viewer + "50", "/images/tap-san-marcos-caf.webp"],
  ]);
});

test("project status distinguishes launched work from review and speculative work", async () => {
  const tap = await (await render("/work/texas-aviation-partners")).text();
  assert.match(tap, /<span>Website redesign<\/span><strong>Live<\/strong>/);
  assert.doesNotMatch(tap, /Client engagement/);
  assert.doesNotMatch(tap, /proposed|review build|different design/i);
  assert.match(tap, /Visit the live TAP website/);
  assert.match(tap, /tap-site-before/);
  assert.match(tap, /tap-site-live-2026-09/);
  assert.match(tap, /Public website capture · August 2026/);
  assert.match(tap, /Live website capture · September 2026/);
  assert.match(tap, /Website capture · December 14, 2026/);
  const film = tap.match(/<section\b[^>]*id="film-direction"[^>]*>[\s\S]*?<\/section>/)[0];
  assert.match(film, /<fieldset\b[^>]*aria-label="Compare the film titles"/);
  const views = [...film.matchAll(/<input\b[^>]*>/g)].map(([input]) => {
    assert.match(input, /type="radio"/);
    assert.match(input, /name="film-view"/);
    return [input.match(/value="([^"]+)"/)[1], /\bchecked\b/.test(input)];
  });
  assert.deepEqual(views, [["original", false], ["revised", false], ["both", true]]);
  const frames = [...film.matchAll(/<figure\b[^>]*>\s*<a\b[^>]*href="([^"]+)"[\s\S]*?<figcaption>([^<]+)<\/figcaption>/g)];
  assert.deepEqual(frames.map(([, src, caption]) => [src, caption]), [
    ["/images/tap-land-acquisition-original.jpg", "Original cut · November 2, 2026 · 0:12"],
    ["/images/tap-land-acquisition-revised.jpg", "Revised cut · November 30, 2026 · 0:12"],
  ]);
  const evidence = [
    'id="case-artifacts-title"',
    'href="/images/tap-site-before.jpg"',
    'href="/images/tap-site-live-2026-09.jpg"',
    "featured the September redesign · October 2, 2026",
    'href="/images/tap-site-2026-12.jpg"',
    'class="case-brief"',
    'id="case-decision-title"',
    'href="https://texasaviationpartners.com/capabilities/"',
    'id="airport-model"',
    'id="film-direction"',
    "producer Jeff Goldblatt",
    'id="field-title"',
    'class="case-image"',
    "tap-surveyor",
    'class="case-ownership"',
    'id="case-print-title"',
    'id="case-outcome-title"',
  ];
  let last = -1;
  for (const marker of evidence) {
    const position = tap.indexOf(marker);
    assert.ok(position > last, "Missing or misplaced TAP evidence: " + marker);
    last = position;
  }
  assert.match(tap.match(/<header class="case-hero">[\s\S]*?<\/header>/)[0], /href="https:\/\/texasaviationpartners\.com\/"/);
  const collaboration = tap.match(/<section class="case-ownership"[\s\S]*?<\/section>/)[0];
  assert.match(collaboration, /Leadership wanted more of Jim Wimberly/);
  assert.match(collaboration, /Southwest Airlines experience in the 1980s and 1990s/);
  assert.match(collaboration, /href="https:\/\/texasaviationpartners\.com\/about\/jim-wimberly\/"/);
  // The launched site is now a public example of the case-study work.
  const jsonLd = JSON.parse(tap.match(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/s)[1]);
  assert.equal(jsonLd["@graph"].find(node => node["@type"] === "CreativeWork").workExample.url, "https://texasaviationpartners.com/");

  const wild = await (await render("/work/wild-feathers")).text();
  assert.match(wild, /<strong>Live · Independent archive<\/strong>/);
  const archive = wild.match(/<main\b[\s\S]*?<\/main>/)[0];
  assert.equal(archive.match(/410 performance records/g)?.length, 1);
  assert.match(wild, /October 5, 2026/);
  assert.match(wild, /209 archive records/);
  assert.match(wild, /125 source records/);
  assert.match(wild, /href="https:\/\/thewildfeathersband\.com\/"/);
  assert.doesNotMatch(wild, /private archive|Public review archive|Deployment to the owned domain|wildfeathers\.netlify\.app/);
  assert.match(archive, /I was there\. I still checked the dates\./);
  assert.match(archive, /Las Vegas on August 13, 2013/);
  assert.match(archive, /couldn’t date the photograph of us onstage with Willie/);
  assert.match(archive, /href="https:\/\/thewildfeathersband\.com\/story\/coming-full-circle\/"/);
  assert.doesNotMatch(archive, /walked straight to a craps table/);
  assert.match(archive, /Fact, Memory, Inference and Unknown/);
  assert.equal(archive.match(/<img\b[^>]*src="\/images\/wild-feathers-sources-live.png"/g)?.length, 2);

  const guitar = await (await render("/work/wimberly-guitars")).text();
  assert.match(guitar, /Founder \/ Creative Director/);
  assert.match(guitar, /Jim Wimberly/);
  assert.match(guitar, /Speculative · Not launched/);
  assert.match(guitar, /Print advertisement concept/);
  assert.match(guitar, /<header class="case-hero">[\s\S]*?href="#print-concept"/);
  const print = guitar.match(/<div class="campaign-print" id="print-concept">[\s\S]*?<\/details>/)?.[0];
  assert.ok(print, "The homepage print link should land on the spread and its transcript");
  assert.match(print, /Speculative · Not launched[\s\S]*id="campaign-title">The mark you’d never fix\./);
  assert.match(guitar, /Audience hypothesis · Untested/);
  assert.match(guitar, /Proposed test · Not run/);
  assert.match(print, /href="\/images\/wimberly-jack-print-spread\.webp"/);
  assert.match(print, /<img\b[^>]*src="\/images\/wimberly-jack-print-spread\.webp"[^>]*loading="lazy"/);
  assert.match(print, /<figcaption>[^<]*Unpublished Blender mockup/);
  assert.match(print, /<details>[\s\S]*Read the ad[\s\S]*We choose the walnut\.[\s\S]*Join the waitlist\./);
  assert.match(guitar, /Three-frame social sequence concept/);
  assert.match(guitar, /Launch email concept/);
  assert.match(guitar, /join the waitlist/i);
  assert.doesNotMatch(guitar, /wimberly-reference|co-founder|commission|commerce/i);
  assert.match(guitar, /wimberly-mobile-2026-12/);
  assert.match(guitar, /wimberly-site-2026-12/);
  checkRecordingLinks(guitar, "https://wimberlycustomguitars.com/#blue-hour",
    "/images/wimberly-site-2026-12.jpg", "/images/wimberly-mobile-2026-12.jpg");
  assert.match(guitar, /id="case-outcome-title">Players can join[\s\S]*?Speculative · Not launched/);
  assert.ok(guitar.indexOf("Blue Hour") < guitar.indexOf("Speculative · Not launched"));
  const guitarMain = guitar.match(/<main[\s\S]*?<\/main>/)[0];
  assert.equal((guitarMain.match(/<img\b[^>]*\bsrc="\/images\/wimberly-jack-antique-bronze-knobs\.jpeg"/g) ?? []).length, 1);
  assert.doesNotMatch(guitarMain, /class="case-image"/);
  assert.ok(guitar.indexOf('id="case-artifacts-title"') < guitar.indexOf('id="campaign-title"'));
  assert.match(guitar.match(/<header class="case-hero">[\s\S]*?<\/header>/)[0], /href="https:\/\/wimberlycustomguitars\.com\/"/);
});

test("session case leads with listening and keeps mobile context with the capture", async () => {
  const html = await (await render("/work/preston-session-site")).text();
  const hero = html.match(/<header class="case-hero">[\s\S]*?<\/header>/)[0];
  assert.match(hero, /href="https:\/\/prestonwimberly\.com\/"[^>]*>Listen at prestonwimberly\.com/);
  assert.match(html, /Live website capture · December 2026/);
  checkRecordingLinks(html, "https://prestonwimberly.com/#golden-age",
    "/images/preston-session-site-2026-12.jpg", "/images/preston-session-mobile-2026-12.jpg");
  assert.doesNotMatch(html, /case-capture-intro|case-results|case-outcome|case-brief/);
  assert.match(html, /class="studio-listen"[\s\S]*?Listen to “Golden Age”[\s\S]*?class="case-artifacts/);
  assert.match(html, /two decades touring/);
  assert.match(html, /guitar, pedal steel and bass/);
  assert.match(html, /Jamestown Revival’s “Golden Age”/);
  assert.match(html, /<figure class="artifact artifact-landscape case-wide-only"/);
});

test("server-renders unknown and retired routes with the portfolio 404", async () => {
  for (const path of ["/__missing-portfolio-route__", "/sandpaper", "/films/missing", "/films/passing/road", "/films/workprint/missing"]) {
    const response = await render(path);
    assert.equal(response.status, 404, path);

    const html = await response.text();
    assert.match(html, /That page/);
    assert.match(html, /Return to selected work/);
    assert.match(html, /Preston Wimberly/);
    assert.match(html, /mailto:preston\.wimberly@gmail\.com/);
    assert.doesNotMatch(html, /preston@prestonwimberly\.com/);
    assert.match(html, /name="robots" content="noindex/i);
  }
});
