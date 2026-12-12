# D8. The page is grouped by use and links to the best documentation

Status: Decided.

On 2026-12-13 the maintainers changed the page from groups of sites to groups of
projects, and gave it a new title, "Open-source, cross-platform development
tools".

- The groups are: Command Line Tools, Browser Automation (chromedp), Database,
  Documents, Charts, Graphics, Files, Command Line + Terminal, Containers, and
  Database Drivers.
- A project without a site of its own is on the page. Its card goes to its Go
  package page on pkg.go.dev, its image on Docker Hub, or, for a Rust crate that is
  not published (`blitz-c`), its repository. A card that goes to a site of the
  project still goes to the site.
- The projects that have a logo show it: usql, chromedp, ox, zuzu, okage and
  magic. The logos are copied into `public/logos/`, so the page still loads
  nothing from another host (D3).
- The Database Drivers group is a list of names that go to the pages of dbimp.
- `iv` is shown before its site exists. It goes to `https://iv.xoxo.sh`, and the
  link does not work until that site is made. This is an exception to D7, on the
  word of the maintainers. `dbtpl` stays in `pending` (D7) until its site is up.

D7 is not changed: a card is still shown only when what it links to works, except for `iv`.
