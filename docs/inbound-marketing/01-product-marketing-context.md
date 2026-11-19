# Product Marketing Context - Steady Wins

The section below answers the sales-enablement intake questions using only what
the website already states. Where the site is silent, that is flagged.

## 1. Value Proposition & Differentiators

**What we sell, and who for.**
Steady Wins sells done-for-you SEO packages to business owners and marketing
professionals who want to be found for the searches their buyers already make.
Source: homepage hero ("Target the terms. Own your next move."), `src/pages/index.astro`.

The offer is organised as nine focused packages across four categories
(Core SEO, Strategy, Content, Links). Source: `src/data/packages.ts`.

| Category | Packages                                                            |
| -------- | ------------------------------------------------------------------- |
| Core SEO | 20 Day SEO Boost, SEO Perfect Storm                                 |
| Strategy | Keywords That Rank, Easy SEO Quick Wins                             |
| Content  | Content That Ranks                                                  |
| Links    | Hard Hitting Guest Posts, New Links All Month, The PBN Network Whip |
| Add-on   | Nitrous SEO Add-on                                                  |

**What makes it different (as stated on the site).**

- **One engine, several tactics.** The catalogue is framed around a single
  "Keyword Ranking Engine": the right terms, the right pages, the right
  priorities, and a clear scope. Source: `ValueStack.astro`, homepage section 03. This is positioning; confirm how each package is operationally joined to
  the engine before repeating "every package plugs in" in a proposal.
- **Drip-fed, not batch-dumped.** Links are spread across a window rather than
  dropped in one batch, "engineered to look - and work - like organic growth."
  Source: `20 Day SEO Boost` copy.
- **Package prices are visible.** The nine-package catalogue states a price for
  each package, from $199 per link to $999 per month. The seven checkout
  products carry the same listed prices. Source: `src/data/packages.ts`,
  `src/data/checkout.ts`. The separate pricing page says pricing is confirmed
  with scope, so use "listed price" rather than "no quote ever needed."
- **Qualified guarantees.** Each guarantee names a specific remedy, not an
  unqualified "100% guarantee". Source: `packages.ts` `guarantee` fields and the
  build notes in `../../reference/pages copy/steady-wins-page-copy.md`.
- **Honest about rankings.** The site states plainly that no ranking position or
  revenue outcome is promised. Source: homepage FAQ "Does a package guarantee
  rankings?"

**Outcomes we can prove.**
The site does not publish hard performance numbers. The strongest verifiable
proof today is the review file (`docs/steady-wins-reviews.csv`): 80 rows across
the nine packages, all five-star, with recurring language about reporting,
guidance, and communication. See `08-case-studies-and-proof.md` for how to use
these without overclaiming. "All five-star" describes the marketplace export;
it does not mean every review is uniformly positive. Read the text before using
a quote as proof.

**Open item:** there is no confirmed aggregate results number (e.g. "X
businesses", "Y% lift"). The archived About page explicitly flags the old
"54 NZ businesses double their website sales" line as needing real data behind
it before reuse. Do not repeat it until that data exists.

## 2. Sales Motion

| Question        | Answer                                                                                                                                                         | Source                                                                                            |
| --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| How do we sell? | Self-serve checkout plus a growth-brief path. Seven products are individually priced and buyable online. The growth brief is a local download, not an enquiry. | `src/data/checkout.ts`, `src/pages/contact.astro`, `src/components/widgets/GrowthBriefForm.astro` |
| Deal sizes      | $199 (per link) up to $499 one-time or $499-$999/month recurring.                                                                                              | `packages.ts`                                                                                     |
| Sales cycle     | Not stated on the site. Treat as short for the one-time $499 packages and consultative for Perfect Storm. Hypothesis, confirm with the team.                   | -                                                                                                 |
| Key personas    | Business owners and marketing professionals; technical, economic, and end-user buyers all map onto the package set.                                            | Homepage copy, `packages.ts`                                                                      |

**Buying paths on the site.**

1. **Direct purchase** - checkout catalogue covers seven buyable products
   (20 Day SEO Boost, Content That Ranks, Hard Hitting Guest Posts, Keywords That
   Rank, Easy SEO Quick Wins, New Links All Month, SEO Perfect Storm).
2. **Growth brief** - a downloadable brief that captures website, offer,
   priorities, package interest, budget, and dates. It does **not** send an
   enquiry; the team starts the conversation separately.
   Source: `src/pages/contact.astro`, `src/components/widgets/GrowthBriefForm.astro`,
   `src/data/twentyDayBoostFaqs.ts`.

Note: the growth brief explicitly does not transmit an enquiry, and
`enquiryDestination` is empty in `packages.ts`. Inbound follow-up currently
depends on the user downloading and acting on the brief. Flag this as a funnel
gap in `12-inbound-funnel-plan.md`.

## 3. Collateral Needs

Highest-value inbound assets, in priority order:

1. **One-pagers** per package for post-meeting and trade-show use
   (`05-one-pagers.md`).
2. **Objection handling doc** for the recurring live objections: price, timing,
   "we already rank", "why not a cheaper tool" (`04-objection-handling.md`).
3. **Battle cards** for the real competitive set: DIY/self-managed SEO,
   budget link farms, and incumbent agencies (`06-battle-cards.md`).
4. **Talk tracks** for discovery and package selection
   (`07-demo-and-talk-tracks.md`).
5. **Persona cards** for the buyer roles in a small-business SEO decision
   (`11-persona-cards.md`).

## 4. Current State

**What exists today.**

- A live nine-package catalogue with stated pricing.
- A growth-brief flow that produces a downloadable brief.
- Nine package landing pages with problem cards, timelines, testimonials, FAQs.
- Two blog posts ("Give every page a purpose", "Build a better SEO brief").
- A review corpus in `docs/steady-wins-reviews.csv`.

**What is working (evidence-based).**

- Reviews repeatedly praise reporting and explanation quality, e.g.
  "in depth breakdown of why Barry chose the keywords he did"
  (Thantheman1790, Content That Ranks and Keywords That Rank).
- "Barry is honest seller. your money in safe place" repeats across the link and
  Perfect Storm packages (almuzayanglobal).

**What is not (evidence-based).**

- **Communication speed** is a recurring review theme. Buratese12 in 20 Day SEO
  Boost says "Communicate is very very slow"; the seller reply attributes it to
  weekends and time zones. A second review row, "pagesovernight", appears in
  both New Links All Month and Perfect Storm and also flags a communication or
  status problem. Worth pre-empting in onboarding.
- **Expectation setting on timelines and guarantees** shows up in reviews like
  the `pagesovernight` complaint about a "guaranteed rankings" claim and unclear
  monthly status. This is why the current site copy is deliberately careful about
  guarantees.

**What reps ask for most (hypothesis - confirm):** fast answers to "which package
does this prospect need, and what do I say when they push back on price or
timeline." Those are covered in `04`, `06`, and `07`.

## Constraints to respect everywhere

- Never promise a specific ranking or revenue outcome.
- Keep guarantees qualified and mechanism-based, matching the site.
- Scarcity must be capacity-based and true, not a countdown timer.
- Prefer specific, supportable detail over "best in the world" claims.
