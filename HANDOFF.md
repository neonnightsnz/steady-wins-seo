# HANDOFF — Steady Wins site

_Last updated: end of session (branch `main`). For the original build plan see [PLAN.md](./PLAN.md)._

This is the session-memory document for continuing work. It records the **current truth**, not a transcript.

---

## Session summary (most recent)

Design was signed off this session. Three tasks landed:

1. **Typography reduced (uncommitted -> committed with this handoff).** The display/heading scale was oversized (hero h1 up to `7rem`, section titles `4rem+`). Reduced across the site; body copy left untouched.
   - `src/assets/styles/steadywins.css`: `.sw-section h2`/`.sw-page-title` `clamp(2.4rem,4.5vw,4rem)` -> `clamp(1.7rem,2.6vw,2.4rem)`; `.sw-hero h1` `clamp(3.4rem,7.3vw,7rem)` -> `clamp(2.3rem,4.2vw,3.6rem)` (+ mobile override `clamp(3.45rem,13vw,5.8rem)` -> `clamp(2rem,8vw,3rem)`); `.sw-close h2` -> `clamp(1.6rem,2.4vw,2.2rem)`; `.sw-offer-title`/representative hero title `clamp(2.75rem,5vw,4.6rem)` -> `clamp(1.9rem,3vw,2.7rem)`; split-hero `.sw-offer-title` `clamp(2.6rem,5vw,4.2rem)` -> `clamp(1.8rem,3vw,2.6rem)`.
   - `src/components/widgets/TwentyDayBoostPage.astro`: `.boost-hero h1` -> `clamp(1.9rem,3vw,2.7rem)`; `.boost-section h2` -> `clamp(1.5rem,2.3vw,2.1rem)`.
   - `src/components/widgets/CheckoutPanel.astro`: `.checkout-title` -> `clamp(1.6rem,2.4vw,2.2rem)`.
2. **Package hero images regenerated from the CURRENT artwork (root cause found).**
   - Cause: `scripts/build-hero-crops.mjs` sliced heroes out of the **legacy 2022 banners** (`steady-wins-*-hit-the-button.jpg`, `*-well-make-it-work.jpg`, ...). The newest `*-v2.png` artwork (25 Sep 2026) was only wired to `imageTitle` (the small badge), never to the hero.
   - Fix: repointed the crop script at the `*-v2.png` sources and regenerated all 8 non-reference `*-hero-crop.jpg` files. The 20-day crop was already correct and is untouched.
   - Verified visually: PBN now shows the modern "Put Links to Work" pose; every package shows its correct current subject with nothing clipped. Dev server serves the new bytes (MD5 match).
   - **Resolution caveat:** the `v2` art is `1672x941`, so a portrait crop tops out at `577x941` (old banners gave `663x1080`). Hero still renders up to `~745px`, so it is slightly upscaled. Needs a larger source export, or cap the hero render width, to gain real sharpness.

## Current Project State

### Current architecture (relevant to continuing)

- Astro 7 + Tailwind 4 static site on Cloudflare Pages. Live package data is **hand-authored** in `src/data/packages.ts` (+ `packageExtra.ts`), imported by `PackageGrid.astro` and `packages/[slug].astro`.
- `content-source/` + `manifest.json` exist as the intended future single-source-of-truth, but are a **non-breaking skeleton only** — nothing reads them yet.
- Site serves images from `public/images/offers/`; source artwork lives in `steadywins/SEO Business Images/` (per-package folders) and is manually mirrored.

### Decisions locked in

- **Category taxonomy (approved):** exactly `core`, `content`, `links`, `strategy`; Nitrous SEO Add-on = `core` + an `addOn/eligibility` badge, NOT a fifth category. Do not use `Core SEO` as a category value.
- **Canonical service registry (approved, immutable):** ids = `20-day-seo-boost`, `content-that-ranks`, `hard-hitting-guest-posts`, `keywords-that-rank`, `new-links-all-month`, `nitrous-seo-addon`, `seo-perfect-storm`, `easy-seo-quick-wins`, `the-pbn-network-whip`. `id` is structural + immutable; display name/sub-brand/tagline/CTA are changeable copy.
- **Manifest owns:** structural identity/config + asset references. **Copy lives only in `content-source/packages/{id}.md`.** Never duplicate copy fields into the manifest.
- **Asset slots (approved):** exactly three — `title` (transparent/no-bg title-only), `text` (centered-text), `thumbnail` (16:9 photo+text). Slot describes the VARIANT, not placement. A 4th `grid` slot was added in the scaffold to preserve the current wide card banner — reconsider before finalising. **Hero crops are derived from `thumbnail` (`*-v2.png`), not a separate slot.**
- **Structural vs copy:** copy/images/presentation/CSS apply directly; structural fields (id, displayName, slug/route, price+billing, category, add/remove package) require approval with old->new diff.
- **Iteration contract (representative-first):** REFERENCE -> ONE representative page/package -> user visual review -> approval -> THEN propagate. Applies to the still-open services-page redesign.

---

## NEW WORKSTREAM — Post-purchase fulfilment (designed, NOT built)

User is happy with the design; next milestone is "what happens after a package is purchased". Options floated: hand off to an AI agent, place an order on SEO Clerk/Fiverr, or add the client's URL to a subscription. Goal also stated: be hard to beat vs. the Fiverr/agency wall.

### Current reality (verified this session)

- `functions/api/checkout.ts` creates a Stripe Checkout Session -> redirects to `/checkout/success`.
- `/checkout/success` is a **static page** with generic copy; it never reads the session, so it renders even on direct visits.
- **No Stripe webhook, no order record, no email integration** exist anywhere in the repo. Nothing is captured or handed off on purchase; fulfilment today = manually noticing a Stripe email.
- **BUG:** the package-page brief form posts to `/api/enquiry` (`src/components/widgets/TwentyDayBoostPage.astro:1004`) — **that route does not exist** (only `functions/api/checkout.ts` exists). "Build a brief" is a 404 in production.
- Prices live in **three** places that can drift: `src/data/checkout.ts`, `src/data/packages.ts`, `content-source/service-playbook.md`.

### Recommended model (proposed, awaiting user decision)

Do NOT hardcode one vendor. Insert **Stripe webhook -> order record -> fulfilment router**. Each fulfilment option is a "lane" the router dispatches to; lanes can start manual and gain automation per lane without touching the storefront.

| Package | Proposed lane | Why |
| --- | --- | --- |
| 20 Day SEO Boost, New Links All Month, PBN Whip, Guest Posts | Order on marketplace / VA (SEO Clerk, Fiverr) via saved SOP | Link building is commodity labour; hand-building kills margin |
| Content That Ranks, Keywords That Rank, Easy SEO Quick Wins | AI agent drafts -> human edits | High research/writing volume; AI leverage, human quality gate |
| SEO Perfect Storm (recurring $999) | Human-led, tools assist | Highest-touch, retention-critical |
| Nitrous Add-on | Attach to parent order (no new lane) | It is a booster per the playbook |

Differentiator vs. competitors: the **post-purchase experience** (scope confirmed before work starts, named owner, Day 10 check-in, Day 20 before/after report), not the deliverable. `content-source/service-playbook.md` already defines this per package; it just is not connected to anything.

### Proposed build (needed for every option)

1. Stripe webhook (`/api/stripe-webhook`) verifying signature and writing an order record.
2. Order store on Cloudflare (KV or D1): buyer email, package, intake fields, status.
3. Routing config (one file: package -> lane -> SOP steps) read by the webhook.
4. Fix the broken `/api/enquiry` route so the brief form works.
5. Turn `/checkout/success` into a real confirmation that reads the session and states the exact next step.

### Open decision (blocks the build)

Which lane per package for v1, and does the user have API/order access to SEO Clerk, Fiverr, or the subscription? Default if not: route everything to **"order for human fulfilment"** (email + logged queue) so it works today and automates later.

---

## Known issues

- Package brief form posts to a non-existent `/api/enquiry` route (see above) — 404 in production.
- Post-purchase pipeline absent (no webhook / order record) — see workstream.
- **PBN Network Whip `copy.cta` has a leaked guardrail string** in `src/data/packages.ts`: it ends with "...for you. -- # One more guardrail note for whoever ships these live ... confirm 10-15 links is your actual delivery range". Not affecting build; wrong copy on the live detail page. Auto-fixes only once the generator pipeline replaces hand-authored TS.
- `src/data/packages.ts` still carries stale `image`/`imageThumbnail`/`imageText` refs pointing at old files (e.g. `links-all-month.jpg` is actually the 2022 storm banner). Not rendered (`[slug].astro` uses only `imageHero` + `imageTitle`), so invisible — but a trap.
- `content-source/` is excluded from Prettier (`.prettierignore`) — intentional; `prettier --check .` does not cover it.

## Pending user review

- Hero-crop regeneration and the typography reduction are the two changes shipped this session; **waiting on visual sign-off.**
- The **`/services/` decision-page redesign** (approved brief) is **NOT IMPLEMENTED.** Brief: decision-oriented intro, four repeated category icons (core/content/links/strategy), a "Where is your site right now?" decision section, keep the 9-card grid, no taglines on service cards.

## Next recommended step

Either (a) implement the `/services/` decision page (approved brief) as the representative implementation; or (b) start the post-purchase workstream once the lane decision is made. The fulfilment workstream is now the stated priority.

## After approval

- Propagate the four-category icon system and any card/asset treatment to package detail pages per the iteration contract.
- Reconcile `manifest.json` asset slots (finalise 3 vs the extra `grid`) and wire pipeline scripts + `src/data/generated/` + build hooks; then fix the PBN cta leak automatically and remove hand-authored `packages.ts`.

## Important paths/files

- `src/pages/services.astro`, `src/components/widgets/PackageGrid.astro` — catalogue UI.
- `src/data/packages.ts`, `src/data/packageExtra.ts` — LIVE package data (hand-authored; pipeline not wired).
- `src/data/checkout.ts` — live checkout catalogue / prices.
- `functions/api/checkout.ts` — the only Pages Function that exists.
- `src/pages/checkout/{success,cancel}.astro`, `src/pages/checkout/[slug].astro`, `src/components/widgets/CheckoutPanel.astro` — checkout UI.
- `src/pages/packages/[slug].astro`, `src/components/widgets/TwentyDayBoostPage.astro` — package detail page + hero (`.boost-*` styles are component-scoped here).
- `scripts/build-hero-crops.mjs` — regenerates `*-hero-crop.jpg` from `*-v2.png`; do NOT repoint at legacy banners.
- `src/assets/styles/steadywins.css` — global site tokens + `.sw-*` styles.
- `manifest.json`, `content-source/` — approved pipeline skeleton (not wired).
- `content-source/service-playbook.md` — per-package intake + delivery checklists (the SOP seed for the fulfilment router).
- `docs/steady-wins-reviews.csv` — testimonials source.

## Commands

- `npm run dev` (localhost:4321) · `npm run build` · `npm run preview`
- `npm run check` (astro check + ESLint + Prettier)
- `node scripts/build-hero-crops.mjs` (regenerate hero crops)

## Do not do

- Do not point `scripts/build-hero-crops.mjs` at the legacy 1920x1080 banners; use the `*-v2.png` artwork.
- Do not use `steady-seo` as a conceptual service name; canonical identity is the approved registry id.
- Do not add `add-on`/`Core SEO` as primary categories.
- Do not propagate any layout/card/asset pattern beyond `/services/` until the representative is approved.
- Do not hand-edit the (future) `src/data/generated/` build artifact once the pipeline is wired.
- Do not treat `content-source/` + `manifest.json` as live: no code reads them yet.
