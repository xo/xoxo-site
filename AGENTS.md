# Rules for agents working on xoxo-site

This repository is the site at `https://xoxo.sh`. It is the front door to the
documentation sites of the Go tools and libraries in `xo` and `chromedp`. It is
one static page, built with Astro, in the shape of `chromedp/chromedp-site`
without Starlight (D2). Every card of the page links to another site, and every
link opens in a new tab (D5). This file holds the rules that an agent can break
without noticing. The reasons are in the documents listed below.

## Standing rules

These hold in every `xo` repository, for every coding agent (D1).

1. Stage changes for review. Commit and push only when a maintainer says so.
2. Load the `simple-english` skill before you write any text that a person
   reads: the page, a document, a code comment, an error message or a commit
   message. Follow it for that text.

`CLAUDE.md` holds one line that imports this file, so that Claude Code and
every other agent read the same rules. Edit this file, not that one.

## Which document to read

| Task                                                | Document                                             |
| --------------------------------------------------- | ---------------------------------------------------- |
| Adding, changing or removing a site on the page     | [docs/CONTENT.md](docs/CONTENT.md)                   |
| Building and publishing the site, and the DNS       | [docs/DEPLOY.md](docs/DEPLOY.md)                     |
| What the page holds, and the questions still open   | [docs/PLAN.md](docs/PLAN.md)                         |
| Planned work, and how to cite it                    | [docs/BACKLOG.md](docs/BACKLOG.md)                   |
| Why something is the way it is                      | [docs/decisions/README.md](docs/decisions/README.md) |
| Setting up, checking a change, and the agent skills | [CONTRIBUTING.md](CONTRIBUTING.md)                   |
| What the repository is, for a person                | [README.md](README.md)                               |

A document that is not in this table does not exist. If you find one, either
add a row for it or delete it.

## Hard rules

1. Do not edit generated files. `public/og.png` is made by `scripts/make-og.mjs`
   from `src/data/sites.json`. Change the source, then run `pnpm run og`.

2. The sites on the page are in one file, `src/data/sites.json`. The page, the
   structured data, `llms.txt` and the picture for social networks all read it.
   Never write a site into a page by hand (D2).

3. The page loads nothing from another host, and it has no script of its own:
   no font, no script, no style, no image and no analytics (D3).
   `scripts/check-dist.mjs` checks the built page.

4. Every link to another host opens in a new tab with
   `target="_blank" rel="noopener noreferrer"`, and says so in text that only a
   screen reader reads (D5). The check fails on a link that does not.

5. A description on the page is true of the project at the address it links to.
   Take it from the description of the project, and keep it to one or two short
   sentences. Never add a count of stars, a date or a version: they go stale.

6. The repository root holds the documents `README.md`, `AGENTS.md`,
   `CLAUDE.md` and `CONTRIBUTING.md`, and the file `LICENSE`. Every other
   document goes under `docs/` (D1).

7. Backlog identifiers are append only. Never reuse a `W` number and never
   renumber one. See the rules at the top of `docs/BACKLOG.md`.

8. The site uses pnpm only. Never run npm or npx in it, and never commit
   `package-lock.json`. Versions are exact (`saveExact` in
   `pnpm-workspace.yaml`), and `pnpm-lock.yaml` is committed.

## Writing

The page and the documents are written in plain English. Short sentences,
active voice, no semicolons, and no em dashes. State the fact rather than its
importance.

Do not name a maintainer in the page, a document or a comment. Write "the
maintainers" for a decision that was made, with its date, and "a maintainer"
for a rule or for something still to decide.

## The local check

```bash
bash scripts/precommit.sh
```

It runs the check of the repository files, prettier, `astro check`, the build,
and the check of the built page, and prints one verdict on its last line.

## Sibling repositories

| Repository               | What it holds                                    |
| ------------------------ | ------------------------------------------------ |
| `xo/<name>-site`         | the site of each project at `<name>.xoxo.sh`     |
| `xo/usql-site`           | the site of usql at `usql.app`                   |
| `chromedp/chromedp-site` | the site of chromedp at `chromedp.dev`, the base |

Do not change a sibling repository from here. If a link or a description must
change, change `src/data/sites.json` here, and tell a maintainer about the
other repository.
