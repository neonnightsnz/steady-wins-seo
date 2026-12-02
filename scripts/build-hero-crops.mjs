// Generates the package hero crops that the package template renders.
//
// Source of truth is the current "v2" thumbnail artwork (16:9, the newest
// photo+text export). The baked-in title sits in the left two-thirds, so each
// banner is cropped to the rightmost window that matches the portrait reference
// ratio (900:1467, set by the 20 Day SEO Boost crop): the subject is framed the
// same way on every page and no title artwork survives into the hero.
//
// Do NOT point this at the legacy 1920x1080 banners
// (steady-wins-*-hit-the-button.jpg, *-well-make-it-work.jpg, ...) — those are
// the old 2022 exports and produce out-of-date hero art.
//
// Run: node scripts/build-hero-crops.mjs
import sharp from 'sharp';

const SRC = 'public/images/offers';
const REFERENCE_RATIO = 900 / 1467;

const jobs = [
  { src: 'content-that-ranks-v2.png', out: 'content-that-ranks-hero-crop.jpg' },
  { src: 'guest-posts-v2.png', out: 'hard-hitting-guest-posts-hero-crop.jpg' },
  { src: 'keywords-that-rank-v2.png', out: 'keywords-that-rank-hero-crop.jpg' },
  { src: 'links-all-month-v2.png', out: 'new-links-all-month-hero-crop.jpg' },
  { src: 'nitros-v2.png', out: 'nitrous-seo-addon-hero-crop.jpg' },
  { src: 'seo-perfect-storm-v2.png', out: 'seo-perfect-storm-hero-crop.jpg' },
  { src: 'quick-wins-v2.png', out: 'easy-seo-quick-wins-hero-crop.jpg' },
  { src: 'pbn-network-v2.png', out: 'the-pbn-network-whip-hero-crop.jpg' },
];

for (const job of jobs) {
  const meta = await sharp(`${SRC}/${job.src}`).metadata();
  const width = meta.width;
  const height = meta.height;
  const cropWidth = Math.round(height * REFERENCE_RATIO);
  const left = Math.max(0, width - cropWidth);

  await sharp(`${SRC}/${job.src}`)
    .extract({ left, top: 0, width: cropWidth, height })
    .jpeg({ quality: 92, mozjpeg: true })
    .toFile(`${SRC}/${job.out}`);

  console.log(`${job.out.padEnd(42)} ${cropWidth}x${height}  (from ${width}x${height}, left=${left})`);
}
