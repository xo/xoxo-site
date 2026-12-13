# Decisions

Every decision of this project is a file in this folder, one for each decision,
named by its number and its title. This table is the index. Find the number
here, then open the file.

Each file opens with its status. "Decided" means a maintainer chose it.
"Proposed" means an agent suggested it and no maintainer has confirmed it.
"Open" means nobody has chosen yet. A decision that changes an earlier one says
so in its status, as "Amends D1", and the earlier one says it back, as "Amended
by D3". Read the status before the decision.

A new decision gets the next number and a file of its own, named
`D<nnn>-<title>.md` with the number in three digits. Add its row here.
`scripts/check-repo.mjs` fails when a decision has no row or a row is wrong.

| #                                                                            | Decision                                                        | Status   |
| ---------------------------------------------------------------------------- | --------------------------------------------------------------- | -------- |
| [D1](D001-every-xo-repository-is-set-up-for-coding-agents-the-same-way.md)   | Every xo repository is set up for coding agents the same way    | Decided  |
| [D2](D002-the-site-is-one-static-page-and-its-sites-are-one-file.md)         | The site is one static page, and its sites are one file         | Decided  |
| [D3](D003-the-page-loads-nothing-from-another-host-and-has-no-script.md)     | The page loads nothing from another host and has no script      | Proposed |
| [D4](D004-the-page-is-made-to-be-found.md)                                   | The page is made to be found                                    | Proposed |
| [D5](D005-every-link-to-another-host-opens-in-a-new-tab.md)                  | Every link to another host opens in a new tab                   | Decided  |
| [D6](D006-the-site-is-at-https-xoxo-sh-on-github-pages.md)                   | The site is at https://xoxo.sh on GitHub Pages                  | Decided  |
| [D7](D007-a-site-has-a-card-only-when-it-answers.md)                         | A site has a card only when it answers                          | Decided  |
| [D8](D008-the-page-is-grouped-by-use-and-links-to-the-best-documentation.md) | The page is grouped by use and links to the best documentation  | Decided  |
| [D9](D009-dbtpl-is-shown-and-transit-is-with-the-terminal-projects.md)       | dbtpl is shown, and transit is with the terminal projects       | Decided  |
| [D10](D010-a-wordmark-replaces-the-title-and-a-symbol-floats-right.md)       | A wordmark replaces the title, and a symbol floats right        | Decided  |
| [D11](D011-a-title-in-text-is-as-tall-as-a-wordmark.md)                      | A title in text is as tall as a wordmark                        | Decided  |
| [D12](D012-the-database-cards-use-the-usql-icon-and-short-titles.md)         | The database cards use the usql icon, and some titles are short | Decided  |
| [D13](D013-dbtpl-shows-the-usql-icon.md)                                     | dbtpl shows the usql icon                                       | Decided  |
