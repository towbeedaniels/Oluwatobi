# Oluwatobi Daniels — portfolio

A single-page executive portfolio for an IT leader: a dark editorial hero with
impact numbers, about, an expandable experience record, grouped expertise,
filterable projects, services, testimonials and a contact footer. "Print
résumé" produces a clean, single-column PDF via the browser's print dialog.

## Run it

```sh
bun install
bun run dev        # http://localhost:5173
bun run build      # dist/client (assets) + dist/portfolio/index.js (Worker)
```

## Editing content

- `src/data/site.ts` holds everything: name, role, contact details, socials,
  stats, about copy, experience, expertise, projects, services and
  testimonials.
- `src/app/sections/*` are the page sections; `src/app/components` holds the
  nav, section masthead and reveal helpers.
- `src/styles.css` holds the tokens: warm paper canvas, ink text, one copper
  accent, Bricolage Grotesque for display and Inter for body. Print rules live
  at the bottom of the file.
- `public/logo.png` is the Daniels wordmark, used in the top bar and footer.
  `public/favicon.png` is cut from the D of the same logo.

`src/worker/index.ts` serves the site assets and a small `/api/contact`
endpoint (validation only — the contact block links to email instead).

## Source and GitHub Pages

https://github.com/towbeedaniels/Oluwatobi

GitHub Pages serves the site from `docs/` on `master` at
https://towbeedaniels.github.io/Oluwatobi/. That folder is generated; do not
edit it by hand. To update GitHub Pages, run `bun run build:pages` (Vite base
`/Oluwatobi/`) and commit `docs/` with the source change. GitHub Actions is
not used because the account is locked for Actions due to a billing issue.

## Deploy with Freebuff Sites

`deploy.json` points at the build output. Freebuff Sites does not deploy on a
GitHub push. After `bun run build`, deploy with the `sites_deploy` tool from
this directory using site ID `3f8c1d2e-7a4b-4c9d-8e2f-1a6b5c4d3e2f`.

- Preview: https://oluwatobi-daniels-portfolio-twyill-preview.freebuff.site
- Production (not published yet): https://oluwatobi-daniels-portfolio-twyill.freebuff.site
