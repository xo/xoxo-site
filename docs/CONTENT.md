# Content

The page lists the documentation of the projects: a site where there is one, and
the package page where there is not. Everything it shows is in
`src/data/sites.json`. The page (`src/pages/index.astro`), the structured data,
`public/llms.txt` (built from `src/pages/llms.txt.ts`) and the picture for social
networks all read that file (D2). `src/data/sites.ts` only gives the file its types.

## The file

```json
{
  "title": "...",
  "lead": "...",
  "groups": [
    {
      "id": "command-line-tools",
      "title": "Command Line Tools",
      "kind": "cards",
      "sites": [
        { "name": "usql", "url": "https://usql.app", "description": "...", "logo": "usql.svg" }
      ]
    }
  ],
  "pending": []
}
```

- `kind` is `cards` (a card for each site) or `chips` (a short list of names, for
  the database drivers). A chip has only a `name` and a `url`.
- `name` is the name of the project, in lowercase. It is the title of the card.
  A project of an organization, such as a container image, has the organization
  first: `usql/postgres`.
- `url` is where the card goes, with `https`. Use the first of these that the
  project has (D8):
  1. its own site, such as `https://ox.xoxo.sh` or `https://usql.app`;
  2. for a Go package, its page on `https://pkg.go.dev/github.com/<owner>/<name>`;
  3. for a container image, its page on `https://hub.docker.com/r/<owner>/<name>`;
  4. for a Rust crate that is not published, its repository.

  The card shows the host and the path, so a package page reads
  `pkg.go.dev/github.com/xo/dburl`.

- `title` is optional: the title of the card, when it is shorter than the name (`examples` for `chromedp/examples`). `logoName` is optional: whose logo it is, when it is not this project's (D12). The `alt` text of the image is `<logoName or name> logo`.
- `logoStyle` is `wordmark` (the logo has the name in it, and takes the place of the title) or `mark` (a symbol that floats at the top right), see D10.
- `logo` is optional: the name of a file in `public/logos/`, from the site of the
  project. Use an SVG that works on a dark and on a light background. The card
  shows it above the name. Add the file, then run `pnpm run og`: the picture for
  social networks shows the logos.
- `description` is one or two short sentences, taken from the description of the
  project and written in plain English. It holds no count of stars, no date and
  no version.
- A group has an `id` (lowercase, hyphens) and a `title`. A group with one site
  is fine. Order the groups by what a reader looks for first.

## The database drivers

The group "Database Drivers" has a chip for each driver of
[dbimp](https://dbimp.xoxo.sh): the drivers at `https://dbimp.xoxo.sh/drivers/<name>/`
and the sister drivers at `https://dbimp.xoxo.sh/sisters/<name>/`, in one list
in alphabetical order. The pages of the site are listed in
`https://dbimp.xoxo.sh/sitemap-0.xml`. When dbimp gets a driver, add its chip.

## Add a site

1. Add the entry to the right group in `src/data/sites.json`.
2. Run `pnpm run og`. It makes `public/og.png` again, with the logos.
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
