# D7. A site has a card only when it answers

Status: Decided.

On 2026-12-11 the maintainers decided to hide the card of `dbtpl` until
`https://dbtpl.xoxo.sh` serves its real site. The address answers, but it holds
only a placeholder page.

- A card is shown only when its site serves real content. This is the rule that
  `docs/CONTENT.md` already gave for a new card. It now holds for a card that is
  already there.
- A site that is not ready waits in `pending` in `src/data/sites.json`. The page,
  `llms.txt`, the structured data, the picture for sharing and the check read only
  `groups`, so a pending site is in none of them.
- A pending entry keeps its text and has a `group` and a `note`. To show it, move
  it back into that group and delete `group` and `note`, then follow
  `docs/CONTENT.md`.
- `dbtpl` is the only pending site.
