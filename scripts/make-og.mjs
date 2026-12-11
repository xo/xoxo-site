// Makes public/og.png, the picture that a link to the site shows on social
// networks. The file is committed, so a build does not need these fonts. Make
// it again after a change to src/data/sites.json:
//
//   pnpm run og

import { readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";

const root = new URL("..", import.meta.url);
const data = JSON.parse(await readFile(new URL("src/data/sites.json", root), "utf8"));
const names = data.groups.flatMap((group) => group.sites.map((site) => site.name));

// The names go in rows of five.
const rows = [];
for (let i = 0; i < names.length; i += 5) rows.push(names.slice(i, i + 5));
const tiles = rows
  .map((row, r) =>
    row
      .map((name, c) => {
        const x = 80 + c * 214;
        const y = 380 + r * 76;
        return (
          `<rect x="${x}" y="${y}" width="198" height="56" rx="12" fill="#121b2e" stroke="#25324d" stroke-width="2"/>` +
          `<text x="${x + 99}" y="${y + 37}" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="26" font-weight="700" fill="#e7ecf5">${name}</text>`
        );
      })
      .join("")
  )
  .join("");

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#0b1220"/>
  <text x="80" y="170" font-family="DejaVu Sans Mono, monospace" font-size="92" font-weight="700" fill="#e7ecf5">xoxo<tspan fill="#6fa3f7">.sh</tspan></text>
  <text x="80" y="250" font-family="DejaVu Sans, sans-serif" font-size="44" font-weight="700" fill="#e7ecf5">${data.title}</text>
  <text x="80" y="310" font-family="DejaVu Sans, sans-serif" font-size="28" fill="#9aa7bf">Documentation for ${names.length} tools and libraries</text>
  ${tiles}
</svg>`;

await writeFile(new URL("public/og.png", root), await sharp(Buffer.from(svg)).png().toBuffer());
console.log("wrote public/og.png");
