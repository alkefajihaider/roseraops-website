# RoseraOps website

The marketing site for RoseraOps: AI that chases every material and submittal on
a construction job and tells the project manager only what needs a decision.

It is a static Next.js 14 site (App Router, TypeScript, Tailwind CSS 3) with no
backend.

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
- Colors are in `tailwind.config.ts`. Each section is a file in `components/`.
- `public/demo/index.html` is the clickable demo, a single self-contained page.
  The hero and the "materials checked" grid use the same made-up job, so change
  them together.

Keep the copy to what exists today. The demo uses made-up data and simple rules,
not AI, and there are no customers yet.
