// Checks the built site in dist/ (D3, D5):
//   - no page loads a script, a style, a font, an image, a frame or a media file
//     from another host. A link that a reader follows is not a load.
//   - every link to another host opens in a new tab with rel="noopener noreferrer".
//   - every card of the page is in dist/llms.txt, and the page has no script of its own.
//
//   node scripts/check-dist.mjs

import { readdir, readFile } from "node:fs/promises";
import { join, relative } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const dist = join(root, "dist");
const own = new URL(process.env.SITE_URL ?? "https://xoxo.sh").host;

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(path);
    else yield path;
  }
}

function foreign(url) {
  if (!/^(https?:)?\/\//.test(url)) return false;
  return new URL(url, "https://" + own).host !== own;
}

const loads =
  /<(script|img|iframe|source|video|audio|embed|object)\b[^>]*?\s(?:src|data|poster)="([^"]+)"/gi;
const links = /<link\b([^>]*)>/gi;
const loadingRel =
  /\brel="[^"]*\b(stylesheet|preload|modulepreload|prefetch|icon|manifest|apple-touch-icon)\b/i;
const cssURL = /url\(\s*["']?([^"')]+)["']?\s*\)|@import\s+["']([^"']+)["']/gi;
const anchors = /<a\b([^>]*)>/gi;

const problems = [];
let cards = 0;
for await (const path of walk(dist)) {
  const name = relative(root, path);
  if (path.endsWith(".html")) {
    const html = await readFile(path, "utf8");
    for (const [, tag, url] of html.matchAll(loads)) {
      if (foreign(url)) problems.push(`${name}: <${tag}> loads ${url}`);
    }
    for (const [, attrs] of html.matchAll(links)) {
      const href = attrs.match(/\bhref="([^"]+)"/)?.[1];
      if (href && loadingRel.test(attrs) && foreign(href)) {
        problems.push(`${name}: <link> loads ${href}`);
      }
    }
    if (/<script\b(?![^>]*type="application\/ld\+json")/i.test(html)) {
      problems.push(`${name}: the page has a script (D3)`);
    }
    for (const [, attrs] of html.matchAll(anchors)) {
      const href = attrs.match(/\bhref="([^"]+)"/)?.[1];
      if (!href || !foreign(href)) continue;
      cards += 1;
      if (!/\btarget="_blank"/.test(attrs))
        problems.push(`${name}: ${href} does not open in a new tab`);
      if (!/\brel="[^"]*\bnoopener\b[^"]*\bnoreferrer\b/.test(attrs)) {
        problems.push(`${name}: ${href} has no rel="noopener noreferrer"`);
      }
    }
  } else if (path.endsWith(".css")) {
    const css = await readFile(path, "utf8");
    for (const [, a, b] of css.matchAll(cssURL)) {
      const url = a ?? b;
      if (foreign(url)) problems.push(`${name}: loads ${url}`);
    }
  }
}

const data = JSON.parse(await readFile(join(root, "src/data/sites.json"), "utf8"));
const expected = data.groups.flatMap((group) => group.sites.map((site) => site.url));
const llms = await readFile(join(dist, "llms.txt"), "utf8");
const index = await readFile(join(dist, "index.html"), "utf8");
for (const url of expected) {
  if (!llms.includes(`(${url})`)) problems.push(`llms.txt: no link to ${url}`);
  if (!index.includes(`href="${url}"`)) problems.push(`index.html: no link to ${url}`);
}

// Every image is a logo, and has a text for those who do not see it (alt) and a title.
for (const [tag] of index.matchAll(/<img\b[^>]*>/g)) {
  if (!/\balt="[^"]+"/.test(tag))
    problems.push(`index.html: an image has no alt text: ${tag.slice(0, 80)}`);
  if (!/\btitle="[^"]+"/.test(tag))
    problems.push(`index.html: an image has no title: ${tag.slice(0, 80)}`);
}

// Each logo of the data is a file of the site, and the page shows it.
for (const group of data.groups) {
  for (const site of group.sites) {
    if (!site.logo) continue;
    if (!index.includes(`src="/logos/${site.logo}"`))
      problems.push(`index.html: no logo ${site.logo}`);
    try {
      await readFile(join(dist, "logos", site.logo));
    } catch {
      problems.push(`dist/logos/${site.logo} is not there`);
    }
  }
}

if (problems.length > 0) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(
  `ok: ${cards} links to other hosts, all open in a new tab; nothing is loaded from another host`
);
