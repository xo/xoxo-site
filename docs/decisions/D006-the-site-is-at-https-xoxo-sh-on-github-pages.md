# D6. The site is at https://xoxo.sh on GitHub Pages

Status: Decided.

On 2026-12-11 the maintainers decided that the site is at `https://xoxo.sh`, from
the repository `github.com/xo/xoxo-site`, on GitHub Pages.

- `public/CNAME` holds `xoxo.sh`, the custom domain of GitHub Pages.
- `.github/workflows/site.yml` checks the site and publishes `dist/` to GitHub
  Pages from `main`, when the variable `PAGES_ENABLED` of the repository is `true`.
- The apex has the four A records and the four AAAA records of GitHub Pages, and
  `www` is a CNAME to `xo.github.io`. They are declared in the infrastructure
  repository of the maintainers.
- A build uses `https://xoxo.sh` for the canonical link and the social cards. The
  variable `SITE_URL` changes it.
