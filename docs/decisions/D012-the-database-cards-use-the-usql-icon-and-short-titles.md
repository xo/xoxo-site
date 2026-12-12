# D12. The database cards use the usql icon, and some titles are short

Status: Decided.

On 2026-12-13 the maintainers decided how the cards of the database projects and the
cards of related projects look.

- The five cards of the Database group (`dburl`, `dbimp`, `dbmeta`, `dbfwd`, `tblfmt`)
  show the icon of usql, the `*>` (`public/logos/usql-icon.svg`), as a mark.
- A card can show a title that is shorter than the name of the project, with
  `title` in `src/data/sites.json`: `examples` for `chromedp/examples`, `cdproto` for
  `chromedp/cdproto`, `headless-shell` for `chromedp/headless-shell` and `postgres`
  for `usql/postgres`. The name stays whole in `llms.txt`, in the structured data and in
  the `alt` text, so that `examples` and `postgres` have no doubt about whose they are.
- A card can show the logo of another project, with `logoName`: the gear of chromedp
  on `headless-shell`, the icon of usql on `postgres`, and the wordmark of usql on
  `usql/usql`, which has no text title. The `alt` text and the `title` of the image
  name the owner of the logo, for example "usql logo".
- The icon is made of paths, taken from the wordmark of usql. The icon file of the
  usql site draws the two signs as text, and the look would change with the fonts of the reader.
- A title is 2 rem when it fits on one line, and 1.5 rem when it does not (D11).
  A mark beside the title leaves less room. An address that is too long breaks after a slash.
- `dbtpl` is in Command Line Tools and has no logo yet.
