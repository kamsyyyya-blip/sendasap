# SendAsap Procurement and Logistics

The public website and client portal for **SendAsap Procurement and Logistics**, an
international procurement and logistics company based in Ipaja, Lagos, Nigeria, founded by
**Ajayi Funmilola Ifeoluwa**.

The public site is a premium light-theme experience (white, deep navy, restrained orange).
The authenticated client portal keeps its existing Obsidian & Ember identity. Both live in
one Next.js application.

## What is in the app

### Public marketing site (`app/(site)/`)

- `/` — hero, trust strip, services preview, four-step process, why SendAsap, coaching
  section and final CTA.
- `/about` — company introduction, founder, mission, vision and commitments.
- `/services` — all six services with imagery/illustrations, benefits and per-service CTAs.
- `/how-it-works` — detailed procurement and shipping process, preparation checklist, FAQ.
- `/coaching` — importation and e-commerce coaching topics, audience, approach. No invented
  packages or prices.
- `/contact` — contact details, WhatsApp CTA and a working contact form.
- `/quote` — full quote request form (name, email, phone, service, product description,
  quantity, origin country, additional information).
- `/credits` — photography attribution and licenses.

Quote and contact submissions are validated with Zod on the server and persisted with
Prisma (`QuoteRequest`, `ContactMessage`). A successful quote returns a generated reference
(e.g. `QTE-2026-C38855D9`). Failures show an honest error instead of a fake success state.
No Supabase project is configured in this environment, so the existing Prisma database is
used as the real backend. Swapping the write in `lib/site-actions.ts` for Supabase later is
isolated to those two actions.

### Client portal (`app/(app)/`)

- `/dashboard` — shipments, sourcing requests, stats, debounced search and status filters.
- `/shipments/new`, `/shipments/[id]` — booking and tracking timeline with customs notes.
- `/procurement/new`, `/procurement/[id]` — sourcing briefs, quotes and progress.
- `/settings` — profile, Nigerian phone, notification preferences, password.
- Admin (`role: "admin"`) sees every customer's records and can update statuses; every
  action re-checks authorization server-side.

## Stack

| Layer      | Choice                                                  |
| ---------- | ------------------------------------------------------- |
| Framework  | Next.js 15 App Router, React 19, TypeScript              |
| Styling    | Tailwind CSS 3.4                                        |
| Icons      | Lucide React                                            |
| Animation  | Framer Motion (subtle, reduced-motion aware)             |
| Database   | Prisma ORM (SQLite locally, PostgreSQL-ready schema)     |
| Auth       | Auth.js / NextAuth v5 credentials with JWT sessions      |
| Validation | Zod                                                     |
| Tests      | Node test runner through `tsx`                           |

## Getting started

```bash
npm install
cp .env.example .env      # set AUTH_SECRET and seed passwords
npm run db:migrate
npm run db:seed
npm run dev              # http://localhost:3000
```

On Windows PowerShell, use `npm.cmd` if `npm.ps1` is blocked by execution policy.

### Environment

| Variable               | Purpose                                                          |
| ---------------------- | ---------------------------------------------------------------- |
| `DATABASE_URL`         | Prisma URL. `file:./dev.db` locally; PostgreSQL in production      |
| `AUTH_SECRET`          | Auth.js signing secret                                           |
| `AUTH_TRUST_HOST`      | `true` behind a proxy / on Vercel                                 |
| `NEXT_PUBLIC_SITE_URL`  | Public origin for canonical URLs, sitemap and Open Graph metadata |
| `ADMIN_EMAIL`          | Seed account with the `admin` role                                |
| `ADMIN_PASSWORD`       | Seed password                                                    |
| `DEMO_EMAIL`           | Seed importer account                                            |
| `DEMO_PASSWORD`        | Seed password                                                    |

### Demo accounts (after `npm run db:seed`)

- **Admin:** `admin@sendasap.ng` / `Sendasap#Admin1`
- **Importer:** `importer@sendasap.ng` / `Importer#1`

Change these before any real deployment.

## Scripts

| Command              | What it does                                  |
| -------------------- | --------------------------------------------- |
| `npm run dev`        | Development server                            |
| `npm run build`      | Production build                              |
| `npm run start`      | Serve the production build                    |
| `npm run typecheck`  | `tsc --noEmit`                                |
| `npm run lint`       | Next.js ESLint                                |
| `npm test`           | Validation, status and site unit tests (32)    |
| `npm run db:migrate` | Prisma migrate (dev)                          |
| `npm run db:seed`    | Seed admin/demo data                          |
| `npm run db:studio`  | Prisma Studio                                 |

## Architecture

```
app/
  (site)/          public marketing site + its header/footer layout
  (app)/           authenticated client portal shell and pages
  auth/            sign-in / sign-up
  api/auth/        Auth.js handlers
  sitemap.ts       public sitemap
  robots.ts        crawler rules (portal + api disallowed)
components/
  site/            marketing design system, header/footer, forms, motion
  forms/           portal client forms
  ui.tsx           portal primitives
lib/
  site.ts          central business info, services, nav, WhatsApp config
  site-validation.ts  public form schemas
  site-actions.ts  "use server" quote/contact persistence
  actions/         portal server actions
  validation.ts    portal schemas
  status.ts        shipment/procurement lifecycles
  prisma.ts        Prisma singleton
prisma/            schema, migrations, seed
tests/             node:test suites
auth.ts            Auth.js configuration
```

### Security and correctness

- Every portal mutation calls `requireUser()`; admin-only mutations check `isAdmin()`.
- Reads are scoped by `userId` for customers; admins are the only ones with unscoped reads.
- Notification reads use `updateMany` scoped to the owner.
- Public forms validate on the server and use a hidden honeypot field.
- No secret is exposed to the browser bundle.
- Route protection is enforced in the `(app)` layout and again inside actions.
- A stale JWT whose database user was deleted lands on sign-in with an "expired session"
  message instead of a redirect loop.

### Design system

Marketing tokens in `tailwind.config.ts`: `paper` (#F7F5F0), `navy` (#0A1B2A), `orange`
(#F26A21), `slate` (#5C6770), `line` (#E6E2D9). Headings use Manrope, body copy Inter.
Primary actions are orange with navy text for contrast. Portal tokens remain `bg`, `surface`,
`bone`, `ember`, `muted`, `border`.

Mobile navigation is a native `<dialog>` (focus-trapped, Escape-dismissible). Motion respects
`prefers-reduced-motion`.

### Imagery

Photos are local, served through `next/image` (AVIF/WebP enabled), and credited on `/credits`
with author, license and source. They come from Wikimedia Commons; no stock photo is
presented as SendAsap staff or facilities. The founder is represented by a monogram rather
than a fabricated portrait.

## Verification

Last verified in this workspace:

- `npm run typecheck` — passes.
- `npm run lint` — passes with no warnings or errors from this codebase.
- `npm test` — 32/32 tests pass.
- `npm run build` — passes; all 21 routes compile without warnings.
- Browser QA: every public page renders its H1 with no console errors and no broken images;
  the mobile menu traps focus and closes on Escape; quote/contact invalid states show field
  errors and preserve typed values; valid submissions persist and return a reference.
- Lighthouse (production build): `/`, `/quote`, `/contact`, `/services` — **100
  accessibility, 100 best practices, 100 SEO**. The client portal was also audited at
  100/100/100.

## Assumptions and decisions

1. **Local SQLite, production PostgreSQL.** No PostgreSQL server is available in this
   environment. The schema is PostgreSQL-compatible; switch the datasource `provider`, set
   `DATABASE_URL`, and run `prisma migrate deploy` in production. No model changes needed.
2. **Contact details.** The WhatsApp number (+234 814 437 4266) and email
   (salesatsendasapinternational@gmail.com) are configured in `lib/site.ts`. No phone
   number was supplied, so it shows "Details coming soon" rather than an invented value.
3. **No invented claims.** No customer counts, certifications, delivery guarantees, prices or
   founder achievements are claimed. The founder biography sticks to the supplied facts.
4. **Founder portrait.** None was supplied, so the design uses a typographic monogram instead
   of a generated or stock portrait.
5. **Client portal retained.** The brief asked to inspect the existing repository and avoid
   destroying working functionality, so the prior authenticated portal stays available while
   the public site was rebuilt to this brief.
6. **Nigerian phone formats** are validated for public forms (`0[789][01]…` or `+234…`).
7. **In-app notifications only** in the portal; no email or SMS provider is configured.

## Production hardening ideas

Rate limiting on the public forms and auth, email verification, password reset, real phone
and email contact channels, admin screens for quote/contact triage, file uploads for supplier
photos, pagination for large accounts, monitoring and structured audit logs.
