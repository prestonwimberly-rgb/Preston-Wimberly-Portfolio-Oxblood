import { mkdir, readFile, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { candidateWidths } from "../lib/image-widths.mjs";
import { createImageCache, digest } from "./image-cache.mjs";

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const projectDirectory = path.resolve(scriptDirectory, "..");
const publicDirectory = path.join(projectDirectory, "public");
const optimizedDirectory = path.join(publicDirectory, "optimized");
const socialDirectory = path.join(publicDirectory, "social");
const imageManifest = JSON.parse(
  await readFile(path.join(projectDirectory, "config", "images.json"), "utf8"),
);
const socialCards = JSON.parse(
  await readFile(path.join(projectDirectory, "config", "social-cards.json"), "utf8"),
);
function outputName(source, width, format) {
  const filename = path.basename(source, path.extname(source));
  return path.join(optimizedDirectory, `${filename}-${width}.${format}`);
}

function escapeXml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function socialOverlay(card) {
  const titleLines = card.title
    .map(
      (line, index) =>
        `<tspan x="60" dy="${index === 0 ? 0 : 70}">${escapeXml(line)}</tspan>`,
    )
    .join("");

  return Buffer.from(`
    <svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
      <rect width="720" height="630" fill="#252624"/>
      <rect x="26" y="26" width="1148" height="578" fill="none" stroke="#e8e1d4" stroke-opacity="0.48"/>
      <text x="60" y="76" fill="#e8e1d4" font-family="Arial, sans-serif" font-size="19" font-weight="700" letter-spacing="2.4">${escapeXml(card.eyebrow)}</text>
      <line x1="60" y1="112" x2="660" y2="112" stroke="#e8e1d4" stroke-opacity="0.6"/>
      <text x="60" y="220" fill="#e8e1d4" font-family="Georgia, serif" font-size="57" letter-spacing="-1.5">${titleLines}</text>
      <text x="60" y="565" fill="#e8e1d4" font-family="Georgia, serif" font-size="26" font-weight="700">Preston Wimberly</text>
    </svg>
  `);
}

await rm(optimizedDirectory, { recursive: true, force: true });
await rm(socialDirectory, { recursive: true, force: true });
await mkdir(optimizedDirectory, { recursive: true });
await mkdir(socialDirectory, { recursive: true });

const cache = await createImageCache(
  path.join(projectDirectory, ".cache", "portfolio-images"),
  [process.platform, process.arch, sharp.versions],
);
const responsive = { generated: 0, reused: 0 };
const social = { generated: 0, reused: 0 };
const formats = { avif: { quality: 56, effort: 4 }, webp: { quality: 78, effort: 4 } };

for (const [source, expected] of Object.entries(imageManifest)) {
  const input = await readFile(path.join(publicDirectory, source.replace(/^\//, "")));
  const hash = digest(input);
  const metadata = await sharp(input).metadata();
  if (metadata.width !== expected.width || metadata.height !== expected.height) {
    throw new Error(
      `${source} dimensions changed: expected ${expected.width}x${expected.height}, received ${metadata.width}x${metadata.height}`,
    );
  }

  for (const width of candidateWidths(expected.width)) {
    const resize = { width, withoutEnlargement: true };
    await Promise.all(Object.entries(formats).map(([format, options]) =>
      cache.write(
        outputName(source, width, format),
        [hash, resize, format, options],
        () => sharp(input).resize(resize).toFormat(format, options).toBuffer(),
        responsive,
      ),
    ));
  }
}

for (const card of socialCards) {
  const input = await readFile(path.join(publicDirectory, card.source.replace(/^\//, "")));
  const overlay = socialOverlay(card);
  const crop = { width: 480, height: 630, fit: "cover", position: card.position ?? "centre" };
  const create = { width: 1200, height: 630, channels: 3, background: "#252624" };
  const placement = { left: 720, top: 0 };
  const jpeg = { quality: 84, progressive: true };
  await cache.write(
    path.join(socialDirectory, `${card.slug}.jpg`),
    [digest(input), digest(overlay), crop, create, placement, jpeg],
    async () => {
      const photograph = await sharp(input).resize(crop).toBuffer();
      return sharp({ create })
        .composite([
          { input: photograph, ...placement },
          { input: overlay, left: 0, top: 0 },
        ])
        .jpeg(jpeg)
        .toBuffer();
    },
    social,
  );
}

await cache.prune();
console.log(`Responsive images: ${responsive.generated} generated, ${responsive.reused} reused`);
console.log(`Social cards: ${social.generated} generated, ${social.reused} reused`);
