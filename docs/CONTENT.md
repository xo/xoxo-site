# Content

The page lists the documentation sites of the Go projects. Everything it shows
is in `src/data/sites.json`. The page (`src/pages/index.astro`), the structured
data, `public/llms.txt` (built from `src/pages/llms.txt.ts`) and the picture for
social networks all read that file (D2).

## The file

```json
{
  "title": "...",
  "lead": "...",
  "groups": [
    {
      "id": "databases",
      "title": "Databases",
      "sites": [{ "name": "usql", "url": "https://usql.app", "description": "..." }]
    }
  ]
}
```

- `name` is the name of the project, in lowercase. It is the title of the card.
- `url` is the address of the documentation site, with `https` and no path. The
  card shows its host.
- `description` is one or two short sentences, taken from the description of the
  project and written in plain English. It holds no count of stars, no date and
  no version.
- A group has an `id` (lowercase, hyphens) and a `title`. A group with one site
  is fine. Order the groups by what a reader looks for first.

## Add a site

1. Add the entry to the right group in `src/data/sites.json`.
2. Run `pnpm run og`. It makes `public/og.png` again, with the new name.
3. Run `bash scripts/precommit.sh`. The check fails when a card does not open in a
   new tab, or when `llms.txt` does not list it.
4. If the site is at `<name>.xoxo.sh`, the repository, GitHub Pages and the DNS
   record come from the infrastructure repository of the maintainers, and the
   site must answer before the card is added.

## A site that is not ready

A card is shown only when its site serves real content ([D7](decisions/D007-a-site-has-a-card-only-when-it-answers.md)).
Keep the entry in `pending` in `src/data/sites.json`, with its `group` and a
`note`. Nothing reads `pending`. When the site is ready, move the entry back into
its group, delete `group` and `note`, and follow "Add a site".

## Change or remove a site

Edit or delete its entry, then run the same three commands. A removed site has no
redirect: the card is gone.

## Writing the text

Follow the `simple-english` skill. Do not use "zero dependencies", "fast",
"perfect" or any claim that the project does not state about itself.
