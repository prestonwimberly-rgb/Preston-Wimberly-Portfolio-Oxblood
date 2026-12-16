import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const css = (await Promise.all(["globals", "case-studies"].map(name =>
  readFile(new URL(`../app/${name}.css`, import.meta.url), "utf8")
))).join("\n");

function colorVariable(name) {
  const match = css.match(new RegExp(`--${name}:\\s*(#[0-9a-f]{6})`, "i"));
  assert.ok(match, `Missing --${name} color token`);
  return match[1];
}

function luminance(hex) {
  const channels = hex
    .slice(1)
    .match(/.{2}/g)
    .map((value) => Number.parseInt(value, 16) / 255)
    .map((value) =>
      value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4,
    );
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

function contrast(first, second) {
  const values = [luminance(first), luminance(second)].sort((a, b) => b - a);
  return (values[0] + 0.05) / (values[1] + 0.05);
}

test("core portfolio color pairings meet WCAG AA", () => {
  const ink = colorVariable("ink");
  const inkSoft = colorVariable("ink-soft");
  const paper = colorVariable("paper");
  const paperDeep = colorVariable("paper-deep");
  const signal = colorVariable("signal");
  const night = colorVariable("night");
  const nightSoft = colorVariable("night-soft");
  const authority = colorVariable("authority");
  const saddle = colorVariable("saddle");
  const white = colorVariable("white");

  assert.ok(contrast(paper, night) >= 7, "The homepage excerpt should meet AAA");
  assert.ok(contrast(ink, paper) >= 7, "Ink on paper should meet AAA");
  assert.ok(contrast(ink, paperDeep) >= 4.5, "Ink on aluminum should meet AA");
  assert.ok(
    contrast(inkSoft, paperDeep) >= 4.5,
    "Walnut supporting text on aluminum should meet AA",
  );
  assert.ok(contrast(inkSoft, paper) >= 7, "Walnut on bone should meet AAA");
  assert.ok(contrast(authority, paper) >= 4.5, "Aviation blue on bone should meet AA");
  assert.ok(contrast(signal, paper) >= 4.5, "Wright brick on bone should meet AA");
  assert.ok(contrast(paper, saddle) >= 4.5, "Prairie bone on saddle should meet AA");
  assert.ok(contrast(white, authority) >= 7, "White on aviation blue should meet AAA");
  assert.ok(contrast(paper, authority) >= 4.5, "Prairie bone on aviation blue should meet AA");
  assert.ok(contrast(white, signal) >= 7, "White on Wright brick should meet AAA");
  assert.ok(contrast(nightSoft, night) >= 4.5, "Aluminum on instrument black should meet AA");
});

test("the Prairie Airframe system keeps its named design tokens", () => {
  assert.equal(colorVariable("ink"), "#252624");
  assert.equal(colorVariable("paper"), "#e8e1d4");
  assert.equal(colorVariable("authority"), "#203747");
  assert.equal(colorVariable("signal"), "#8b3f2f");
  assert.match(css, /--font-display:\s*"Khand"/);
  assert.match(css, /--font-wordmark:\s*var\(--font-display\)/);
  assert.match(css, /--font-body:\s*"Newsreader"/);
  assert.match(css, /--font-interface:\s*"Archivo"/);
  assert.match(css, /--font-metadata:\s*"IBM Plex Mono"/);
  assert.match(css, /--space-base:\s*8px/);
  assert.match(css, /--motion-standard:\s*160ms cubic-bezier\(0.23, 1, 0.32, 1\)/);
  assert.match(css, /\.project-excerpt\s*\{[^}]*background:\s*var\(--night\)[^}]*color:\s*var\(--paper\)/s);
  assert.match(css, /\.project-excerpt \.text-link:hover\s*\{\s*color:\s*var\(--white\)/);
  assert.match(css, /\.project-visual figcaption\s*\{[^}]*border-top:\s*1px solid var\(--line\)/s);
  assert.match(css, /\.contact-section\s*\{[^}]*background:\s*var\(--authority\)/s);
  assert.match(css, /\.next-project\s*\{[^}]*background:\s*var\(--ink\)/s);
  assert.doesNotMatch(css, /letter-spacing:\s*-(?:0\.0[6-9]|0\.[1-9])/);
  assert.doesNotMatch(css, /\.project-index-rail/);
  assert.doesNotMatch(css, /border-radius:\s*(?!0)/);
  assert.doesNotMatch(css, /box-shadow:/);
  assert.doesNotMatch(css, /backdrop-filter:/);
  // Keep the color treatment confined to the homepage photograph.
  assert.match(css, /\.hero-image::after\s*\{[^}]*background:\s*linear-gradient/);
  assert.equal(css.match(/linear-gradient/g)?.length, 1);
  assert.match(css, /\.hero-image img\s*\{[^}]*animation:\s*open-runway 1500ms/);
});

test("the homepage band photo stays full width without a scroll animation", () => {
  assert.match(css, /#wild-feathers \.project-image\s*\{[^}]*width:\s*100cqw/);
  assert.doesNotMatch(css, /#wild-feathers [^{]*\{[^}]*\banimation(?:-timeline)?:/);
});

test("mobile navigation and contact targets preserve the 44-pixel minimum", () => {
  assert.match(css, /\.site-nav a\s*\{[^}]*min-height:\s*44px[^}]*min-width:\s*44px/s);
  assert.match(css, /\.contact-section > a\s*\{[^}]*min-height:\s*44px/s);
  assert.match(css, /\.skip-link\s*\{[^}]*min-height:\s*44px/s);
});
