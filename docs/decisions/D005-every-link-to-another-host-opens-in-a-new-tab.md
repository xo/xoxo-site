# D5. Every link to another host opens in a new tab

Status: Decided.

On 2026-12-11 the maintainers asked that the linked sites open in a new tab.
Every link to another host has `target="_blank" rel="noopener noreferrer"`, and
holds the text "(opens in a new tab)" that only a screen reader reads. The icon
for an external link is decoration and is hidden from a screen reader. The page
also says in plain text that every link opens in a new tab.
`scripts/check-dist.mjs` fails on a link that does not.
