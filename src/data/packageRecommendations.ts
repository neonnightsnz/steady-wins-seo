import { packages } from '~/data/packages';
import { getPermalink } from '~/utils/permalinks';

export type RecommendationIntent = 'complementary' | 'related';

interface RecommendationConfig {
  /** Provisional one-line distinction for cards; replace with approved copy later. */
  blurb: string;
  /** Future badge artwork. The current cards deliberately draw CSS placeholders. */
  badge?: string;
  /** Explicit substitutes. Category matching is only a fallback when this is absent. */
  related?: readonly string[];
  /** Explicit services that can accompany this package. */
  complementary?: readonly string[];
}

// These relationships are placeholders for layout and internal-link review.
// Replace each list when the package groupings are approved.
export const packageRecommendations: Record<string, RecommendationConfig> = {
  '20-day-seo-boost': {
    blurb: 'One-time, 20-day link campaign',
    complementary: ['keywords-that-rank', 'content-that-ranks'],
    related: ['new-links-all-month', 'hard-hitting-guest-posts', 'seo-perfect-storm'],
  },
  'content-that-ranks': {
    blurb: 'One-time content package',
    complementary: ['keywords-that-rank', 'new-links-all-month'],
    related: ['easy-seo-quick-wins', 'seo-perfect-storm', '20-day-seo-boost'],
  },
  'hard-hitting-guest-posts': {
    blurb: 'Guest post placements',
    complementary: ['content-that-ranks', 'keywords-that-rank'],
    related: ['20-day-seo-boost', 'new-links-all-month', 'the-pbn-network-whip'],
  },
  'keywords-that-rank': {
    blurb: 'One-time keyword strategy',
    complementary: ['content-that-ranks', '20-day-seo-boost'],
    related: ['easy-seo-quick-wins', 'seo-perfect-storm', 'hard-hitting-guest-posts'],
  },
  'new-links-all-month': {
    blurb: 'Recurring monthly link building',
    complementary: ['content-that-ranks', 'keywords-that-rank'],
    related: ['20-day-seo-boost', 'hard-hitting-guest-posts', 'seo-perfect-storm'],
  },
  'nitrous-seo-addon': {
    blurb: 'Existing-customer add-on',
    complementary: ['keywords-that-rank', 'content-that-ranks'],
    related: ['new-links-all-month', '20-day-seo-boost', 'seo-perfect-storm'],
  },
  'seo-perfect-storm': {
    blurb: 'Monthly audit, strategy, content and link campaign',
    complementary: ['hard-hitting-guest-posts', 'the-pbn-network-whip'],
    related: ['20-day-seo-boost', 'new-links-all-month', 'easy-seo-quick-wins'],
  },
  'easy-seo-quick-wins': {
    blurb: 'One-time optimization for pages already ranking',
    complementary: ['content-that-ranks', 'new-links-all-month'],
    related: ['keywords-that-rank', 'seo-perfect-storm', '20-day-seo-boost'],
  },
  'the-pbn-network-whip': {
    blurb: 'Private-network links priced per link',
    complementary: ['keywords-that-rank', 'content-that-ranks'],
    related: ['hard-hitting-guest-posts', '20-day-seo-boost', 'new-links-all-month'],
  },
};

export interface RecommendedPackage {
  slug: string;
  name: string;
  href: string;
  blurb: string;
  category: string;
  accent: string;
  price?: string;
  badge?: string;
}

const excludedRecommendationSlugs = new Set(['nitrous-seo-addon']);

export function getPackageRecommendations(slug: string, intent: RecommendationIntent): RecommendedPackage[] {
  const current = packages.find((item) => item.slug === slug);
  if (!current) return [];

  const explicit = packageRecommendations[slug]?.[intent];
  const fallback =
    intent === 'related' ? packages.filter((item) => item.category === current.category).map((item) => item.slug) : [];
  const candidates = explicit ?? fallback;
  const limit = intent === 'complementary' ? 2 : 3;

  return [...new Set(candidates)]
    .filter((candidate) => candidate !== slug && !excludedRecommendationSlugs.has(candidate))
    .map((candidate) => packages.find((item) => item.slug === candidate))
    .filter((item): item is (typeof packages)[number] => Boolean(item))
    .slice(0, limit)
    .map((item) => ({
      slug: item.slug,
      name: item.name,
      href: getPermalink('/packages/' + item.slug),
      blurb: packageRecommendations[item.slug]?.blurb ?? item.name,
      category: item.category,
      accent: item.color,
      price: item.price,
      badge: packageRecommendations[item.slug]?.badge,
    }));
}
