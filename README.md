# xoxo-site

The site at [xoxo.sh](https://xoxo.sh). It is the front door to the
documentation sites of the open-source Go tools and libraries of `xo` and
`chromedp`: databases, browser automation, graphics and documents, shells and
command lines, and parsing. It is one static page. Each card links to another
site, and every link opens in a new tab.

It is built with [Astro](https://astro.build), in the shape of
[chromedp-site](https://github.com/chromedp/chromedp-site), and published to
GitHub Pages. The page loads nothing from another host and has no script.

## Run it

You need Node.js 22.23.4 or later and pnpm 12.23.0.

```bash
pnpm install
pnpm run dev
```

## Add a site

Add it to `src/data/sites.json`, then run `pnpm run og` and
`bash scripts/precommit.sh`. [docs/CONTENT.md](docs/CONTENT.md) has the steps.

## More

- [CONTRIBUTING.md](CONTRIBUTING.md) says how to set up and check a change.
- [docs/](docs/) holds the plan, the deploy notes and the decisions.
- [AGENTS.md](AGENTS.md) holds the rules for coding agents.

The code is under the [MIT license](LICENSE).
