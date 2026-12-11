# D3. The page loads nothing from another host and has no script

Status: Proposed.

The page loads no font, script, style, image or analytics from another host, as
in `chromedp/chromedp-site` and `xo/ivy-site`. It uses the fonts of the system and
has no JavaScript of its own, so it works with scripts off and when another host
is down. A reader is not tracked. The one script in the built page is the
structured data (`application/ld+json`), which is data and does not run.
`scripts/check-dist.mjs` checks the built page.
