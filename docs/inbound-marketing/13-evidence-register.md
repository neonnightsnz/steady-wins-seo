# Evidence Register

Last checked: 2026-11-19

This register records the source behind the claims used in the collateral. Update
the "Last checked" date whenever a source changes. A claim without a source is a
hypothesis, not a fact.

| Claim                                                                          | Status      | Source                                                                                              |
| ------------------------------------------------------------------------------ | ----------- | --------------------------------------------------------------------------------------------------- |
| Steady Wins sells done-for-you SEO packages.                                   | Verified    | `src/pages/index.astro`; `src/data/packages.ts`                                                     |
| The catalogue contains nine packages.                                          | Verified    | `src/data/packages.ts`                                                                              |
| Seven products are currently in self-serve checkout.                           | Verified    | `src/data/checkout.ts`                                                                              |
| Package prices range from $199 per link to $999 per month.                     | Verified    | `src/data/packages.ts`; `src/data/checkout.ts`                                                      |
| The pricing page says final pricing is confirmed with scope.                   | Verified    | `src/pages/pricing.astro`                                                                           |
| The growth brief downloads locally and does not send an enquiry.               | Verified    | `src/components/GrowthBriefForm.astro`; `src/pages/contact.astro`; `src/data/twentyDayBoostFaqs.ts` |
| The review CSV contains 80 rows, all rated five stars.                         | Verified    | `docs/steady-wins-reviews.csv`                                                                      |
| The review CSV contains nine service names.                                    | Verified    | `docs/steady-wins-reviews.csv`                                                                      |
| 20 Day SEO Boost promises 10-15 links, a Day 10 check-in, and a Day 20 report. | Verified    | `src/data/packages.ts`                                                                              |
| 20 Day SEO Boost spreads links over the 20-day window.                         | Verified    | `src/data/packages.ts`; `src/data/twentyDayBoostFaqs.ts`                                            |
| No ranking or revenue outcome is promised.                                     | Verified    | `src/pages/index.astro` FAQ                                                                         |
| Reporting is promised on every package.                                        | Unsupported | The package deliverables differ; do not use this claim.                                             |
| Every package includes a full audit.                                           | Unsupported | The 20 Day SEO Boost copy names an audit; do not generalize it.                                     |
| Every package's guarantee is the same.                                         | Unsupported | Guarantees are package-specific in `src/data/packages.ts`.                                          |
| The growth brief routes enquiries to the team.                                 | Unsupported | The current form explicitly says it sends nothing.                                                  |
| Steady Wins is cheaper than a typical agency retainer.                         | Hypothesis  | No dated agency benchmark is present in the current source.                                         |
| Steady Wins closes more deals because of its reporting.                        | Hypothesis  | Needs win/loss or buyer-interview evidence.                                                         |
| DIY buyers usually fail because they never execute.                            | Hypothesis  | Needs discovery evidence; the current site only frames the problem.                                 |
| Full-service agencies are slower or less clear.                                | Hypothesis  | Needs a named competitor and dated evidence.                                                        |

## Review-quality notes

- The all-five-star rating is a property of the marketplace export, not proof that
  every review text is positive. Read the text before quoting it.
- "Barry" appears in review text. Use the review's username as attribution unless
  the business confirms a full name and permission.
- The "pagesovernight" review appears in three package rows. Do not count those
  rows as three independent buyers.
- The "Burateses12" review mentions slow communication. Treat it as a service
  signal and a topic to pre-empt in onboarding.

## Source-of-truth order

1. Current page source and package/checkout data.
2. The review CSV, with its original text and row context.
3. The business's confirmed deal notes and named case studies.
4. This collateral set.

If a source conflicts with this collateral, correct the collateral. Do not edit
the source to fit the sales story.
