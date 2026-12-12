# D10. A wordmark replaces the title, and a symbol floats right

Status: Decided.

On 2026-12-13 the maintainers decided how the logos sit on the cards.

- A logo that has the name in it (`usql`, `zuzu`, `okage`, `magic`) is a
  wordmark. It takes the place of the title, so the card does not repeat the name.
  It is 3.25 rem high, a little smaller than before.
- A logo that is a symbol only (`chromedp`, `ox`) is a mark. It floats at the top
  right of the card, next to the title and the address, and the description wraps
  around it.
- `logoStyle` in `src/data/sites.json` says which one a logo is: `wordmark` or `mark`.
- Every logo image has an `alt` text, `<name> logo`, and a `title`, the name. A
  wordmark is the only place where a card shows the name, so its `alt` text is what
  a screen reader reads as the title. `scripts/check-dist.mjs` fails when an image has none.
  The SVG files of `zuzu` and `okage` got a `<title>` too.
- The card of `chromedp/examples` goes to `https://chromedp.dev/guides/examples/`,
  the guide, and not to the package page (changes D8).
