// Makes public/og.png, the picture that a link to the site shows on social
// networks. The file is committed, so a build does not need these fonts. Make
// it again after a change to src/data/sites.json:
//
//   pnpm run og

import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = new URL("..", import.meta.url);
const data = JSON.parse(await readFile(new URL("src/data/sites.json", root), "utf8"));
// One tile for each logo owner: the icon of usql on the card of dburl is the usql logo again.
const withLogo = [];
for (const site of data.groups.flatMap((group) => group.sites)) {
  const owner = site.logoName ?? site.name;
  if (site.logo && !withLogo.some((other) => (other.logoName ?? other.name) === owner))
    withLogo.push(site);
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#0b1220"/>
  <text x="80" y="170" font-family="DejaVu Sans Mono, monospace" font-size="92" font-weight="700" fill="#e7ecf5">xoxo<tspan fill="#6fa3f7">.sh</tspan></text>
  <text x="80" y="250" font-family="DejaVu Sans, sans-serif" font-size="38" font-weight="700" fill="#e7ecf5">${data.title}</text>
  <text x="80" y="310" font-family="DejaVu Sans, sans-serif" font-size="28" fill="#9aa7bf">Documentation for tools, libraries and containers</text>
  ${withLogo
    .map((_, i) => {
      const x = 80 + i * 176;
      return `<rect x="${x}" y="380" width="160" height="160" rx="16" fill="#121b2e" stroke="#25324d" stroke-width="2"/>`;
    })
    .join("")}
</svg>`;

// The logos are drawn on the tiles. Each one is made to fit inside its tile.
const layers = [];
for (const [i, site] of withLogo.entries()) {
  const logo = await sharp(fileURLToPath(new URL(`public/logos/${site.logo}`, root)), {
    density: 144,
  })
    .resize({ width: 128, height: 128, fit: "inside" })
    .png()
    .toBuffer();
  const { width, height } = await sharp(logo).metadata();
  layers.push({
    input: logo,
    left: 80 + i * 176 + Math.round((160 - width) / 2),
    top: 380 + Math.round((160 - height) / 2),
  });
}

await writeFile(
  new URL("public/og.png", root),
  await sharp(Buffer.from(svg)).composite(layers).png().toBuffer()
);
console.log("wrote public/og.png");
