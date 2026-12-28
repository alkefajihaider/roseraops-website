# RoseraOps website

The marketing site for RoseraOps: AI that turns the spreadsheets, invoices and
PDFs a project manager already has into one clear list of what needs a decision.

It is a static Next.js 14 site (App Router, TypeScript, Tailwind CSS 3) with no
backend.

RoseraOps is for every project manager. Construction is the main market, and the
worked example across the site and demo.

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000. `npm run build` writes the static site to `out/`.

## Deployment

Cloudflare Pages is connected to this repository. **Anything merged to `main` is
published to roseraops.com.** Build command `npx next build`, output directory
`out`.

Other branches can get a public preview link. To push a commit without one,
start its message with `[CF-Pages-Skip]`. Do not leave that prefix on a commit
that should go live on `main`.

## Editing

- Site copy, the contact address and the sample data are in `lib/constants.ts`.
- The four pages are in `app/`, and shared parts are in `components/`.
- Colors are in `tailwind.config.ts`.
- The roses are drawn by code in `lib/rose.mjs`. Run `npm run flowers` after a
  change to redraw `public/flowers/`. `components/Bloom.tsx` opens the rose behind
  each page as the visitor scrolls.
- `public/demo/index.html` is the clickable demo, a single page that borrows its roses
  from `public/flowers/`.
  The home page list and the "materials checked" grid use the same made-up project, so change
  them together.

Keep the copy to what exists today. The demo uses made-up data and simple rules,
not AI. It can read Excel and CSV files, but not PDFs. There are no customers yet.
Every statistic needs a link in `SOURCES`.
