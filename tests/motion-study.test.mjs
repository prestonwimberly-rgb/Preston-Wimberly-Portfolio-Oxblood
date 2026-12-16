import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile, stat } from "node:fs/promises";
import test from "node:test";

test("guitar motion sits with the campaign, is disclosed, and waits for playback", async () => {
  const html = await readFile(new URL("../netlify-dist/work/wimberly-guitars/index.html", import.meta.url), "utf8");
  const videos = [...html.matchAll(/<video\b[^>]*>/g)];
  assert.equal(videos.length, 1);
  const printPosition = html.indexOf('class="campaign-print"');
  const motionPosition = html.indexOf('class="campaign-motion"');
  const treatmentPosition = html.indexOf('<details class="campaign-treatments"');
  assert.ok(printPosition >= 0 && motionPosition > printPosition && treatmentPosition > motionPosition);
  const disclosure = html.indexOf("<details>", printPosition);
  const end = html.indexOf("</details>", disclosure);
  assert.ok(disclosure > printPosition && disclosure < motionPosition && end > motionPosition && end < treatmentPosition);
  assert.match(html.slice(disclosure, motionPosition), /<summary>[^<]*full photograph[^<]*five-second study<\/summary>/);
  const study = html.slice(motionPosition, end);
  assert.match(study, /<video\b/);
  assert.match(study, /id="campaign-motion-title"/);
  assert.doesNotMatch(study, /<details\b/);
  const tag = videos[0][0];
  assert.match(tag, /\bcontrols(?:[\s=>])/);
  assert.match(tag, /preload="none"/);
  assert.match(tag, /plays[Ii]nline/);
  assert.match(tag, /\bmuted(?:[\s=>])/);
  assert.doesNotMatch(tag, /\b(?:autoplay|loop)\b/i);
  assert.match(tag, /aria-describedby="motion-study-caption"/);
  assert.match(html, /AI-generated motion from the still photograph using Higgsfield; not filmed footage/);
  assert.match(html, /src="\/video\/wimberly-material-study-refined\.mp4" type="video\/mp4"/);
  assert.ok((await stat(new URL("../netlify-dist/video/wimberly-material-study-refined.mp4", import.meta.url))).size < 3_000_000);
  await stat(new URL("../netlify-dist/images/wimberly-jack-antique-bronze-knobs.jpeg", import.meta.url));
  const home = await readFile(new URL("../netlify-dist/index.html", import.meta.url), "utf8");
  assert.doesNotMatch(home, /<video\b/);
});

test("Workprint pairs each film cue with its case study and stays on demand", async () => {
  const home = await readFile(new URL("../netlify-dist/index.html", import.meta.url), "utf8");
  const reel = home.match(/<figure class="workprint"[\s\S]*?<\/figure>/)?.[0];
  assert.ok(reel);
  assert.match(reel, /id="reel-title">Workprint</);
  assert.match(reel, /id="reel-time">00:32</);
  assert.match(reel, /Collings D2H acoustic, Telecaster and pedal steel/);
  assert.deepEqual([...reel.matchAll(/href="([^"]+)"/g)].map(match => match[1]), [
    "/films/workprint/",
    "/films/workprint/airfield/", "/work/texas-aviation-partners/",
    "/films/workprint/object/", "/work/wimberly-guitars/",
    "/films/workprint/road/", "/work/wild-feathers/",
  ]);
  assert.equal((reel.match(/loading="lazy"/g) ?? []).length, 4);
  assert.doesNotMatch(home, /<(?:video|audio|iframe|link)\b[^>]*workprint\.mp4/);
  const movie = await stat(new URL("../netlify-dist/video/workprint.mp4", import.meta.url));
  assert.ok(movie.size > 0 && movie.size < 12_000_000);
  for (const [chapter, time] of [["airfield", 4], ["object", 12], ["road", 20]]) {
    const file = new URL("../netlify-dist/films/workprint/" + chapter + "/index.html", import.meta.url);
    const html = await readFile(file, "utf8");
    assert.ok(html.includes('src="/video/workprint.mp4#t=' + time + '"'));
    assert.match(html, /<video\b[^>]*controls[^>]*preload="metadata"/);
    assert.match(html, /rel="canonical" href="https:\/\/work.prestonwimberly.com\/films\/workprint\/"/);
    assert.match(html, /href="\/films\/workprint\/"[^>]*>Watch from the beginning/);
    assert.doesNotMatch(html, /<script\b(?![^>]*type="application\/ld\+json")|autoplay|modulepreload/i);
  }
});

test("both full films have native players, captions, credits and return links", async () => {
  for (const slug of ["workprint", "passing"]) {
    const html = await readFile(new URL("../netlify-dist/films/" + slug + "/index.html", import.meta.url), "utf8");
    const players = [...html.matchAll(/<video\b[^>]*>/gi)];
    assert.equal(players.length, 1);
    const tag = players[0][0];
    assert.match(tag, /controls/);
    assert.match(tag, /preload="none"/);
    assert.match(tag, /playsinline/i);
    assert.doesNotMatch(tag, /autoplay|loop|muted/i);
    assert.ok(tag.includes('src="/video/' + slug + '.mp4'));
    assert.match(html, /<track kind="captions"/);
    assert.ok(html.includes('src="/video/' + slug + '.vtt"'));
    const captions = await readFile(new URL("../netlify-dist/video/" + slug + ".vtt", import.meta.url), "utf8");
    assert.match(captions, /^WEBVTT[\s\S]*?-->/);
    assert.ok(html.includes('href="/#' + slug + '"'));
    assert.match(html, slug === "workprint" ? /Collings D2H acoustic/ : /Score, electric guitar and pedal steel by Preston Wimberly/);
  }
});

test("Passing follows Afterlight with a responsive still and an on-demand film", async () => {
  const home = await readFile(new URL("../netlify-dist/index.html", import.meta.url), "utf8");
  const independent = home.match(/<section\b[^>]*id="independent"[\s\S]*?<\/section>/)?.[0];
  assert.ok(independent);
  const film = independent.match(/<article\b[^>]*id="passing"[\s\S]*?<\/article>/)?.[0];
  assert.ok(film);
  assert.match(film, /aria-labelledby="passing-title passing-action passing-time"/);
  assert.match(film, /aria-describedby="passing-story passing-credit"/);
  assert.match(film, /passing-768\.avif 768w/);
  assert.match(film, /<img\b[^>]*src="\/images\/passing\.jpg"[^>]*loading="lazy"/);
  assert.match(film, /01:00/);
  assert.match(film, /Score, electric guitar and pedal steel by Preston Wimberly/);
  assert.match(film, /AI-generated stills/);
  assert.match(film, /Watch with sound/);
  assert.doesNotMatch(home, /<(?:video|audio|iframe|link)\b[^>]*passing\.mp4/);
  const movie = await readFile(new URL("../netlify-dist/video/passing.mp4", import.meta.url));
  assert.ok(movie.length > 0 && movie.length < 25_000_000);
  const version = createHash("sha256").update(movie).digest("hex").slice(0, 8);
  assert.match(film, /href="\/films\/passing\/"/);
  const player = await readFile(new URL("../netlify-dist/films/passing/index.html", import.meta.url), "utf8");
  assert.ok(player.includes('src="/video/passing.mp4?v=' + version + '"'));
});

test("Frontier Silence follows Passing and links to its standalone player from a still", async () => {
  const home = await readFile(new URL("../netlify-dist/index.html", import.meta.url), "utf8");
  const independent = home.match(/<section\b[^>]*id="independent"[\s\S]*?<\/section>/)?.[0];
  assert.ok(independent);
  assert.deepEqual(
    [...independent.matchAll(/class="film-feature" id="([^"]+)"/g)].map(m => m[1]),
    ["afterlight", "passing", "frontier-silence"],
  );
  const film = independent.match(/<article\b[^>]*id="frontier-silence"[\s\S]*?<\/article>/)?.[0];
  assert.ok(film);
  assert.match(film, /<h3 id="frontier-silence-title">Frontier Silence<\/h3>/);
  assert.match(film, /03:19/);
  assert.match(film, /aria-labelledby="frontier-silence-title frontier-silence-action frontier-silence-time"/);
  assert.match(film, /aria-describedby="frontier-silence-story frontier-silence-credit"/);
  assert.match(film, /href="\/frontier-silence\/"/);
  assert.match(film, /<img\b[^>]*src="\/frontier-silence\/media\/wide\.jpg"[^>]*loading="lazy"/);
  assert.match(film, /wide-768\.avif 768w/);
  assert.match(film, /wide-1600\.webp 1600w/);
  assert.doesNotMatch(home, /\/frontier-silence\/media\/[^"'\s]+\.(?:mp3|mp4|bin)/);
});
