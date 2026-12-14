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
  const study = html.slice(motionPosition, treatmentPosition);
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
    "/video/workprint.mp4",
    "/video/workprint.mp4#t=4", "/work/texas-aviation-partners/",
    "/video/workprint.mp4#t=12", "/work/wimberly-guitars/",
    "/video/workprint.mp4#t=20", "/work/wild-feathers/",
  ]);
  assert.equal((reel.match(/loading="lazy"/g) ?? []).length, 4);
  assert.doesNotMatch(home, /<(?:video|audio|iframe|link)\b[^>]*workprint\.mp4/);
  const movie = await stat(new URL("../netlify-dist/video/workprint.mp4", import.meta.url));
  assert.ok(movie.size > 0 && movie.size < 12_000_000);
});

test("Passing follows Afterlight with a responsive still and an on-demand film", async () => {
  const home = await readFile(new URL("../netlify-dist/index.html", import.meta.url), "utf8");
  const independent = home.match(/<section\b[^>]*id="independent"[\s\S]*?<\/section>/)?.[0];
  assert.ok(independent);
  assert.deepEqual([...independent.matchAll(/class="film-feature" id="([^"]+)"/g)].map(m => m[1]), ["afterlight", "passing"]);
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
  assert.ok(film.includes(`href="/video/passing.mp4?v=${version}"`));
});
