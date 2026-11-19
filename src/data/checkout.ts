// Checkout catalogue. This is the single source of truth for what can be bought
// and for how much. The Cloudflare Pages Function in `functions/api/checkout.ts`
// imports this file too, so prices are never taken from the browser.

export type CheckoutKind = 'one-off' | 'recurring';

export interface CheckoutUpsell {
  id: string;
  name: string;
  description: string;
  /** Unit amount in the smallest currency unit (cents). */
  amount: number;
  cadence: string;
}

export interface CheckoutProduct {
  slug: string;
  name: string;
  kind: CheckoutKind;
  /** Unit amount in the smallest currency unit (cents). */
  amount: number;
  cadence: string;
  summary: string;
  includes: readonly string[];
  /** Leave empty to hide the upsell block entirely. */
  upsells: readonly CheckoutUpsell[];
}

export const CURRENCY = 'nzd';

export const checkoutProducts: readonly CheckoutProduct[] = [
  {
    slug: '20-day-seo-boost',
    name: '20 Day SEO Boost',
    kind: 'one-off',
    amount: 49900,
    cadence: 'one-time, 20-day campaign',
    summary: 'A focused 20-day link campaign with a site audit and a Day 20 report.',
    includes: [
      'Full site audit before we touch anything',
      'Anchor text strategy built around your target keywords',
      'Progress check-in at Day 10',
      'Final report at Day 20: every link, URL and DR',
    ],
    upsells: [],
  },
  {
    slug: 'content-that-ranks',
    name: 'Content That Ranks',
    kind: 'one-off',
    amount: 49900,
    cadence: 'one-time content package',
    summary: 'Keyword-led articles built around real search intent, with the on-page work done.',
    includes: [
      'Keyword and intent research for your target topic',
      'Full content brief: title, headers, target length',
      '1-2 SEO optimized articles (1,500-2,000 words each)',
      'On-page pass: title tag, meta description, headers, internal linking',
    ],
    upsells: [],
  },
  {
    slug: 'hard-hitting-guest-posts',
    name: 'Hard Hitting Guest Posts',
    kind: 'one-off',
    amount: 49900,
    cadence: 'one-time, per batch of placements',
    summary: 'Real guest posts on vetted, relevant sites, written for your niche.',
    includes: [
      'Placements on vetted, relevant sites',
      'One unique article written per placement',
      'Niche-match check before publishing',
      'Screenshot and live URL for every post',
    ],
    upsells: [],
  },
  {
    slug: 'keywords-that-rank',
    name: 'Keywords That Rank',
    kind: 'one-off',
    amount: 49900,
    cadence: 'one-time keyword strategy package',
    summary: 'A keyword strategy mapped to real pages, with a competitor gap analysis.',
    includes: [
      'Full keyword research: volume, difficulty, intent',
      '10-20 target keywords mapped to specific pages',
      'Competitor keyword-gap analysis',
      'A tracking spreadsheet you keep and reuse',
    ],
    upsells: [],
  },
  {
    slug: 'easy-seo-quick-wins',
    name: 'Easy SEO Quick Wins',
    kind: 'one-off',
    amount: 49900,
    cadence: 'one-time',
    summary: 'Push the pages already sitting on page 2 or 3 to close the gap.',
    includes: [
      'Full pull of your page 2-3 striking-distance keywords',
      'The best 3-5 targets selected by volume and relevance',
      'On-page optimization applied to those exact pages',
      'Before and after ranking snapshot',
    ],
    upsells: [],
  },
  {
    slug: 'new-links-all-month',
    name: 'New Links All Month',
    kind: 'recurring',
    amount: 49900,
    cadence: 'per month',
    summary: 'A fresh batch of links every month, with rank tracking and a monthly report.',
    includes: [
      'An agreed volume of new links, drip-fed across the month',
      'Rank tracking updated monthly against your target keywords',
      'A monthly report: links built, live URLs, DR, ranking movement',
      'A heads-up the moment any keyword drops',
    ],
    upsells: [],
  },
  {
    slug: 'seo-perfect-storm',
    name: 'SEO Perfect Storm',
    kind: 'recurring',
    amount: 99900,
    cadence: 'per month',
    summary: 'Audit, keyword strategy, content plan and a link build sized to your market.',
    includes: [
      'Full site audit plus a competitor snapshot',
      'Keyword strategy document with reasoning',
      'Light content plan: what to publish, in what order',
      'A larger link build and a strategy roadmap',
    ],
    upsells: [],
  },
];

export function findProduct(slug: string): CheckoutProduct | undefined {
  return checkoutProducts.find((product) => product.slug === slug);
}

export function findUpsell(product: CheckoutProduct, id: string): CheckoutUpsell | undefined {
  return product.upsells.find((upsell) => upsell.id === id);
}

export function formatAmount(amount: number): string {
  return '$' + (amount / 100).toLocaleString('en-NZ', { minimumFractionDigits: 0, maximumFractionDigits: 2 });
}
