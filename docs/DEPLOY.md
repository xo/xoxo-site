# Deploy

The site is the folder `dist/` that `pnpm run build` makes. It is plain files, and
any static host serves it.

## The build

```bash
pnpm install --frozen-lockfile
pnpm run build
```

| Variable   | What it sets                                                         | Default           |
| ---------- | -------------------------------------------------------------------- | ----------------- |
| `SITE_URL` | the address of the site, for the canonical link and the social cards | `https://xoxo.sh` |

## GitHub Pages

`.github/workflows/site.yml` runs `scripts/precommit.sh` for every push and pull
request. On `main`, it then publishes `dist/` to GitHub Pages, when the variable
`PAGES_ENABLED` of the repository is `true`. Pages uses the build type
"GitHub Actions", as the other sites of `xo` do.

The site is at `https://xoxo.sh` only (D6):

- `public/CNAME` holds `xoxo.sh`, the custom domain of GitHub Pages.
- The DNS is at Cloudflare. The apex has the four A records and the four AAAA
  records of GitHub Pages, and `www` is a CNAME to `xo.github.io`. The records
  are not proxied by Cloudflare, because GitHub must see its own address to make
  the certificate. The records are declared in the infrastructure repository of
  the maintainers.
- GitHub Pages sends `www.xoxo.sh` to `xoxo.sh`, because `www` is a CNAME to the
  Pages host of the account.
- "Enforce HTTPS" in the settings of Pages sends `http` to `https`. GitHub makes
  it available when the certificate of the domain is ready.

## The picture for social networks

`public/og.png` is committed. `pnpm run og` makes it again from
`src/data/sites.json`. It uses the fonts of the computer that runs it, so run it
and look at the picture before you commit.
