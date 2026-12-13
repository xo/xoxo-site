# D13. dbtpl shows the usql icon

Status: Decided.

On 2026-12-13 the maintainers decided that the card of `dbtpl` shows the icon of usql,
the `*>` (`public/logos/usql-icon.svg`), as a mark, like the cards of the Database group (D12).

- `dbtpl` stays in Command Line Tools. Only its logo changes.
- The card uses `logo`, `logoStyle` and `logoName` in `src/data/sites.json`, with the
  same values as the Database cards. The `alt` text and the `title` of the image say "usql logo".
- This replaces the last line of D12, which said that `dbtpl` has no logo yet.
