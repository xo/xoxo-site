# D11. A title in text is as tall as a wordmark

Status: Decided.

On 2026-12-13 the maintainers decided that the title of a card that has no wordmark
is about as tall as a wordmark (D10), so that the cards look alike in size. Some of
the projects will get a logo later.

- The head of a card is at least 3.25 rem high, the height of a wordmark, and the
  title is in the middle of it.
- A name of 10 characters or fewer is 2 rem. A name of 11 to 14 characters is
  1.5 rem, and a longer name is 1.25 rem, so that it stays on one line where it can.
  `chromedp/headless-shell` is the one name that still wraps.
- The mark of `chromedp` and `ox` is 4 rem, a little smaller than before, so that
  a title of 2 rem fits beside it.
- When a project gets a logo, add `logo` and `logoStyle` to its entry. The title
  in text goes away only for a wordmark.
