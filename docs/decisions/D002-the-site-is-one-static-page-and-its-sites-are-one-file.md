# D2. The site is one static page, and its sites are one file

Status: Decided.

On 2026-12-11 the maintainers asked for a simple page at `https://xoxo.sh` that
links to the documentation sites of all the projects. It is built with Astro,
as `chromedp/chromedp-site` is, but without Starlight.

## Why one page

The page is a directory, not a documentation site. Two flagship language models
and the maintainers' request agree: a reader should see every site at once and
leave. A sidebar, search, a table of contents and pagination would only be in the
way. Starlight is a good base for pages of documentation, and it puts that
chrome on every page. Removing it would mean working against the framework. So
the site uses Astro alone, and keeps the rest of the shape of `chromedp-site`: pnpm,
prettier, `astro check`, a workflow that checks and publishes, and the same
documents and decisions.

## Why one file

The sites are in `src/data/sites.json`. The page, the structured data,
`llms.txt` and the picture for social networks read it. A site is added in one
place. There is no editor on the web (Sveltia CMS) because one file of a few
lines does not need one.
