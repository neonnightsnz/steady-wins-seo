// Generates the package hero crops that the package template renders.
//
// The 20 Day reference (steady-wins-20-days-seo-boost-hero-crop.jpg, 900x1467)
// is a text-free portrait crop: subject fills the frame, no baked-in title
// graphic. Every other package ships only a 1920x1080 promo banner whose left
// two-thirds is the baked-in title. This script crops each banner to the
// rightmost window that matches the reference aspect ratio, so the subject is
// framed the same way and none of the old title artwork survives into the hero.
//
// Run: node scripts/build-hero-crops.mjs
import sharp from 'sharp';

const SRC = 'public/images/offers';
const REFERENCE_RATIO = 900 / 1467;

const jobs = [
  { src: 'green-light-content-that-ranks-hit-green-to-go-up.jpg', out: 'content-that-ranks-hero-crop.jpg' },
  {
    src: 'straight-up-hard-hitting-guest-posts-that-push-the-needle.jpg',
    out: 'hard-hitting-guest-posts-hero-crop.jpg',
  },
  { src: 'keywords-that-rank-v2.png', out: 'keywords-that-rank-hero-crop.jpg' },
  { src: 'steady-on-new-links-all-month-flip-the-switch.jpg', out: 'new-links-all-month-hero-crop.jpg' },
  { src: 'steady-wins-nitrous-seo-addon-hit-the-nos.jpg', out: 'nitrous-seo-addon-hero-crop.jpg' },
  { src: 'seo-perfect-storm-v2.png', out: 'seo-perfect-storm-hero-crop.jpg' },
  { src: 'steady-wins-easy-seo-quick-wins-hit-the-button.jpg', out: 'easy-seo-quick-wins-hero-crop.jpg' },
  { src: 'the-pbn-network-whip-well-make-it-work.jpg', out: 'the-pbn-network-whip-hero-crop.jpg' },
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
