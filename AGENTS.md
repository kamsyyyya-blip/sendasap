# AGENTS.md

Working agreement for anyone (human or agent) changing this repo.

## Project

SendAsap Procurement and Logistics: a public marketing website plus an authenticated client
portal for a Lagos procurement and logistics company. Next.js App Router + TypeScript,
Tailwind, Prisma, Auth.js credentials. See `README.md` for product context, setup and
assumptions.

## Commands

PowerShell may block `npm.ps1`; use `npm.cmd` on this machine.

```bash
npm.cmd run dev
npm.cmd run typecheck
npm.cmd run lint
npm.cmd test
npm.cmd run build
npm.cmd run db:migrate
npm.cmd run db:seed
```

Run typecheck, lint, tests and a production build after every meaningful change.

## Layout

- `app/(site)/` public marketing pages, wrapped in `app/(site)/layout.tsx`.
- `app/(app)/` authenticated portal pages behind `requireUser()`.
- `app/auth/` sign-in and sign-up.
- `components/site/` marketing UI: header/footer, primitives, forms, motion, service visuals.
- `components/forms/` portal client forms.
- `lib/site.ts` single source for company info, services, nav and WhatsApp config.
- `lib/site-validation.ts` / `lib/site-actions.ts` public form schemas and persistence.
- `lib/actions/` all portal mutations. Every file starts with `"use server"`.
- `lib/validation.ts` portal Zod schemas; `lib/status.ts` lifecycles and labels.
- `prisma/schema.prisma` data model; `prisma/seed.ts` demo data.
- `tests/` node:test suites for pure logic.

## Conventions

- **RSC first.** Add `"use client"` only for state, effects, refs or event handlers.
- **Server Actions for mutations.** Validate with Zod, re-authenticate portal actions with
  `requireUser()`, check ownership or `isAdmin()`, write in a transaction when several rows
  must stay consistent, then revalidate.
- **Never trust the client.** Role checks in UI are affordances; the action re-checks.
- **Scope every portal query.** Non-admins only read their own shipments, procurement
  requests and notifications.
- **Public forms persist for real.** Do not return a success message unless the database
  write succeeded. Show an honest error otherwise.
- **No invented facts.** The marketing copy may only claim what the brief supports: no made-up
  statistics, certifications, customer counts, prices, guarantees, contact details or
  founder achievements. Placeholders must read as placeholders.
- **No secrets in the browser.** Only server env vars; never `NEXT_PUBLIC_` a key.
- **Marketing design tokens only.** `paper`, `navy`, `orange`, `slate`, `line` from
  `tailwind.config.ts`; headings use `font-display` (Manrope). Primary actions are orange
  with navy text. The portal keeps its Obsidian & Ember palette.
- **Content lives in `lib/site.ts`.** Edit services, nav, coaching topics and FAQs there.
- **Contact config is central.** WhatsApp and email are configured in `lib/site.ts`; the
  phone number stays `null` until the company supplies it.
- **Imagery must be credited.** Any new photo needs an entry on `/credits` with author,
  license and source, and must not be presented as SendAsap staff or facilities.
- **Forms:** `useActionState` + `FormState`, controlled inputs so values survive validation
  errors, `SiteSubmitButton`/`SubmitButton` for pending state, inline errors tied with
  `aria-describedby`.
- **Accessibility:** labelled inputs, visible focus, `aria-current` nav, native dialog for
  mobile nav, contrast-safe text, reduced-motion-aware animation. Keep 320px usable.

## Non-negotiables

1. Every private route is protected and every portal action re-authenticates.
2. Users can never read another user's shipment/procurement/notification by URL.
3. Admin status updates create an audit event and a notification.
4. Public submissions either persist or fail visibly.
5. `npm run build` passes without warnings from this codebase.
6. Do not weaken phone, URL or quantity validation to make a form pass.
7. Do not present placeholder contact details as real.

## Database

Local dev uses SQLite (`prisma/dev.db`) because no Postgres server is available here. The
schema is Postgres-portable. For production: change the datasource provider to `postgresql`,
set `DATABASE_URL`, and run migrations. Reset local data with `npx prisma migrate reset`
(re-runs the seed).
