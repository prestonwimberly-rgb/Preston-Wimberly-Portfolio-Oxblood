import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import { copyFile, mkdir, mkdtemp, readdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import sharp from "sharp";

const execute = promisify(execFile);

test("image builds reuse unchanged files and publish only current manifest entries", async (t) => {
  // Keep the fixture below the checkout so the copied optimizer resolves the locked Sharp.
  const tmp = fileURLToPath(new URL("../tmp/", import.meta.url));
  await mkdir(tmp, { recursive: true });
  const root = await mkdtemp(path.join(tmp, "image-cache-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  const file = (name) => path.join(root, name);
  for (const dir of ["scripts", "lib", "config", "public"]) await mkdir(file(dir));
  for (const name of ["scripts/optimize-images.mjs", "scripts/image-cache.mjs", "lib/image-widths.mjs"]) {
    await copyFile(new URL(`../${name}`, import.meta.url), file(name));
  }

  const size = { width: 48, height: 32 };
  const images = { "/a.png": size, "/b.png": size };
  const cards = ["a", "b"].map((slug) => ({
    slug, source: `/${slug}.png`, eyebrow: "PHOTO", title: [slug],
  }));
  const photo = (name, background) =>
    sharp({ create: { ...size, channels: 3, background } }).png().toFile(file(`public/${name}.png`));
  const outputs = (name) => Promise.all([
    readFile(file(`public/optimized/${name}-48.avif`)),
    readFile(file(`public/optimized/${name}-48.webp`)),
    readFile(file(`public/social/${name}.jpg`)),
  ]);
  async function build(generated, generatedCards) {
    await writeFile(file("config/images.json"), JSON.stringify(images));
    await writeFile(file("config/social-cards.json"), JSON.stringify(cards));
    const { stdout } = await execute(process.execPath, ["scripts/optimize-images.mjs"], { cwd: root });
    const reused = Object.keys(images).length * 2 - generated;
    assert.ok(stdout.includes(`Responsive images: ${generated} generated, ${reused} reused`), stdout);
    assert.ok(stdout.includes(`Social cards: ${generatedCards} generated, ${cards.length - generatedCards} reused`), stdout);
  }

  await photo("a", "red");
  await photo("b", "blue");
  await build(4, 2);
  const original = await outputs("a");
  const untouched = await outputs("b");
  await rm(file("public/optimized"), { recursive: true });
  await rm(file("public/social"), { recursive: true });
  await build(0, 0);
  assert.deepEqual(await outputs("a"), original);

  const cache = file(".cache/portfolio-images");
  const checksum = createHash("sha256").update(original[0]).digest("hex");
  const entry = (await readdir(cache)).find((name) => name.endsWith(checksum));
  assert.ok(entry);
  await writeFile(path.join(cache, entry), "truncated");
  await build(1, 0);
  assert.deepEqual(await outputs("a"), original);

  await photo("a", "green");
  await build(2, 1);
  const replaced = await outputs("a");
  replaced.forEach((bytes, i) => assert.notDeepEqual(bytes, original[i]));
  assert.deepEqual(await outputs("b"), untouched);

  cards[0].title = ["New title"];
  await build(0, 1);
  assert.notDeepEqual((await outputs("a"))[2], replaced[2]);
  cards[0].position = "right";
  await build(0, 1);

  delete images["/a.png"];
  cards.shift();
  await build(0, 0);
  assert.deepEqual((await readdir(file("public/optimized"))).sort(), ["b-48.avif", "b-48.webp"]);
  assert.deepEqual(await readdir(file("public/social")), ["b.jpg"]);
  assert.equal((await readdir(cache)).length, 3);
  await rm(cache, { recursive: true });
  await build(2, 1);
  assert.deepEqual(await outputs("b"), untouched);
  images["/b.png"] = { ...size, width: 49 };
  await assert.rejects(build(0, 0), /dimensions changed/);
});
