// Cloudflare Pages Function: creates a Stripe Checkout Session.
//
// Prices are resolved from the shared catalogue in `src/data/checkout.ts` and
// are never read from the request body, so a client cannot choose its own price.
//
// Required environment variables (Cloudflare Pages > Settings > Environment variables):
//   STRIPE_SECRET_KEY   sk_test_... while testing, sk_live_... in production
//   STRIPE_MODE         "test" (default) or "live"

import { CURRENCY, findProduct, findUpsell } from '../../src/data/checkout';

interface Env {
  STRIPE_SECRET_KEY?: string;
  STRIPE_MODE?: string;
}

interface RequestBody {
  slug?: unknown;
  upsells?: unknown;
}

const json = (body: unknown, status = 200): Response =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8' },
  });

function resolveStripeKey(env: Env): string {
  const key = env.STRIPE_SECRET_KEY?.trim();
  if (!key) throw new Error('Stripe is not configured on this deployment.');

  const mode = (env.STRIPE_MODE?.trim() || 'test') as 'test' | 'live';
  if (mode === 'test' && key.startsWith('sk_live_')) {
    throw new Error('Live Stripe key blocked while STRIPE_MODE=test.');
  }
  if (mode === 'live' && !key.startsWith('sk_live_')) {
    throw new Error('STRIPE_MODE=live requires a live Stripe key.');
  }
  return key;
}

function readUpsellIds(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((entry): entry is string => typeof entry === 'string').slice(0, 5);
}

export const onRequestPost = async (context: { request: Request; env: Env }): Promise<Response> => {
  const { request, env } = context;

  let body: RequestBody;
  try {
    body = (await request.json()) as RequestBody;
  } catch {
    return json({ error: 'Expected a JSON body.' }, 400);
  }

  const slug = typeof body.slug === 'string' ? body.slug : '';
  const product = findProduct(slug);
  if (!product) return json({ error: 'Unknown package.' }, 404);

  let secretKey: string;
  try {
    secretKey = resolveStripeKey(env);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Stripe is not configured.';
    return json({ error: message }, 503);
  }

  const origin = new URL(request.url).origin;
  const params = new URLSearchParams();
  params.set('mode', product.kind === 'recurring' ? 'subscription' : 'payment');
  params.set('success_url', `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`);
  params.set('cancel_url', `${origin}/checkout/cancel?package=${product.slug}`);
  params.set('line_items[0][quantity]', '1');
  params.set('line_items[0][price_data][currency]', CURRENCY);
  params.set('line_items[0][price_data][unit_amount]', String(product.amount));
  params.set('line_items[0][price_data][product_data][name]', product.name);
  params.set('line_items[0][price_data][product_data][description]', product.summary);

  if (product.kind === 'recurring') {
    params.set('line_items[0][price_data][recurring][interval]', 'month');
  }

  readUpsellIds(body.upsells).forEach((id, index) => {
    const upsell = findUpsell(product, id);
    if (!upsell) return;
    const slot = index + 1;
    params.set(`line_items[${slot}][quantity]`, '1');
    params.set(`line_items[${slot}][price_data][currency]`, CURRENCY);
    params.set(`line_items[${slot}][price_data][unit_amount]`, String(upsell.amount));
    params.set(`line_items[${slot}][price_data][product_data][name]`, upsell.name);
    params.set(`line_items[${slot}][price_data][product_data][description]`, upsell.description);
  });

  const response = await fetch('https://api.stripe.com/v1/checkout/sessions', {
    method: 'POST',
    headers: {
      authorization: `Bearer ${secretKey}`,
      'content-type': 'application/x-www-form-urlencoded',
      'stripe-version': '2024-06-20',
    },
    body: params.toString(),
  });

  const payload = (await response.json()) as { url?: string; error?: { message?: string } };
  if (!response.ok || !payload.url) {
    return json({ error: payload.error?.message || 'Stripe rejected the checkout session.' }, 502);
  }

  return json({ url: payload.url });
};
