// WORX Shop — card payments with Geidea
// ------------------------------------------------------------
// A small Cloudflare Worker. The shop page sends it the cart; it works out the
// total from the shop's own product list (so nobody can change the price),
// asks Geidea for a payment session, and returns the session id. The shop page
// then opens Geidea's secure card window with that id.
//
// Settings (Cloudflare dashboard → the Worker → Settings → Variables and Secrets):
//   GEIDEA_PUBLIC_KEY    Merchant Public Key from the Geidea merchant portal (type: Text)
//   GEIDEA_API_PASSWORD  API Password from the Geidea merchant portal (type: Secret)
// Optional:
//   SITE_URL             default https://worxegypt.com
//   GEIDEA_API_BASE      default https://api.merchant.geidea.net (Geidea Egypt)
//
// The card details never pass through this Worker or the website: customers type
// them into Geidea's own payment window.

const DEFAULTS = {
  SITE_URL: 'https://worxegypt.com',
  GEIDEA_API_BASE: 'https://api.merchant.geidea.net',
};
const ALLOWED_ORIGINS = ['https://worxegypt.com', 'https://www.worxegypt.com'];
const CURRENCY = 'EGP';
const MAX_QTY = 50;

const setting = (env, name) => (env && env[name]) || DEFAULTS[name] || '';

const cors = origin => ({
  'Access-Control-Allow-Origin': ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0],
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Max-Age': '86400',
  Vary: 'Origin',
});
const json = (data, status, origin) => new Response(JSON.stringify(data), {
  status,
  headers: { 'Content-Type': 'application/json', ...cors(origin) },
});

// Read products and the Cairo delivery fee from the live shop-products.js.
// PRODUCTS there sits between PRODUCTS-JSON-START / PRODUCTS-JSON-END markers and must stay valid JSON.
export async function loadCatalog(siteUrl, fetchImpl = fetch) {
  const res = await fetchImpl(`${siteUrl.replace(/\/$/, '')}/shop-products.js?v=${Date.now()}`, { cf: { cacheTtl: 60 } });
  if (!res.ok) throw new Error(`Could not load the product list (${res.status})`);
  const src = await res.text();
  const m = src.match(/\/\*\s*PRODUCTS-JSON-START\s*\*\/([\s\S]*?)\/\*\s*PRODUCTS-JSON-END\s*\*\//);
  if (!m) throw new Error('Product list markers not found');
  const products = JSON.parse(m[1]);
  const fee = src.match(/deliveryCairo:\s*(\d+(?:\.\d+)?|null)/);
  const hide = src.match(/hidePrices:\s*(true|false)/);
  return {
    products: Object.fromEntries(products.map(p => [p.id, p])),
    deliveryCairo: fee && fee[1] !== 'null' ? Number(fee[1]) : null,
    hidePrices: !!(hide && hide[1] === 'true'),
  };
}

// The amount to charge: products, plus the Cairo delivery fee when it is a fixed number.
// Delivery outside Cairo is confirmed and paid on WhatsApp, so it is not charged here.
export function priceOrder(catalog, items, zone) {
  if (!Array.isArray(items) || !items.length || items.length > 100) throw new Error('Your cart is empty');
  let total = 0;
  for (const it of items) {
    const p = catalog.products[it && it.id];
    const qty = Number(it && it.qty);
    if (!p || typeof p.price !== 'number') throw new Error('A product in your cart is no longer available');
    if (catalog.hidePrices && !p.showPrice) throw new Error('This product needs a price confirmation on WhatsApp');
    if (!Number.isInteger(qty) || qty < 1 || qty > MAX_QTY) throw new Error('Invalid quantity');
    total += p.price * qty;
  }
  if (zone === 'cairo' && typeof catalog.deliveryCairo === 'number') total += catalog.deliveryCairo;
  if (!(total > 0)) throw new Error('Invalid total');
  return Math.round(total * 100) / 100;
}

const pad = n => String(n).padStart(2, '0');
export const geideaTimestamp = (d = new Date()) =>
  `${d.getUTCFullYear()}/${pad(d.getUTCMonth() + 1)}/${pad(d.getUTCDate())} ${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())}`;

// Geidea session signature: HMAC-SHA256 (key = API password) of
// publicKey + amount (2 decimals) + currency + merchantReferenceId + timestamp, Base64-encoded
export async function sessionSignature(publicKey, apiPassword, amount, currency, reference, timestamp) {
  const data = `${publicKey}${Number(amount).toFixed(2)}${currency}${reference}${timestamp}`;
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', enc.encode(apiPassword), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = new Uint8Array(await crypto.subtle.sign('HMAC', key, enc.encode(data)));
  let bin = '';
  sig.forEach(b => { bin += String.fromCharCode(b); });
  return btoa(bin);
}

async function createSession(request, env, origin) {
  const publicKey = setting(env, 'GEIDEA_PUBLIC_KEY');
  const apiPassword = setting(env, 'GEIDEA_API_PASSWORD');
  if (!publicKey || !apiPassword) return json({ error: 'Card payments are not set up yet' }, 503, origin);

  let body;
  try { body = await request.json(); } catch { return json({ error: 'Bad request' }, 400, origin); }

  let amount;
  try {
    const catalog = await loadCatalog(setting(env, 'SITE_URL'));
    amount = priceOrder(catalog, body.items, body.zone === 'outside' ? 'outside' : 'cairo');
  } catch (e) {
    return json({ error: e.message }, 400, origin);
  }

  const reference = /^WX-[A-Z0-9]{4,12}$/.test(body.reference || '') ? body.reference : `WX-${Date.now().toString(36).toUpperCase()}`;
  const timestamp = geideaTimestamp();
  const payload = {
    amount: Number(amount.toFixed(2)),
    currency: CURRENCY,
    timestamp,
    merchantReferenceId: reference,
    signature: await sessionSignature(publicKey, apiPassword, amount, CURRENCY, reference, timestamp),
    paymentOperation: 'Pay',
    language: body.lang === 'ar' ? 'ar' : 'en',
  };
  const res = await fetch(`${setting(env, 'GEIDEA_API_BASE').replace(/\/$/, '')}/payment-intent/api/v2/direct/session`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Basic ${btoa(`${publicKey}:${apiPassword}`)}`,
    },
    body: JSON.stringify(payload),
  });
  let data = {};
  try { data = await res.json(); } catch { /* not JSON */ }
  const sessionId = data && data.session && data.session.id;
  if (!res.ok || !sessionId) {
    console.log('Geidea session failed', res.status, JSON.stringify(data).slice(0, 500));
    return json({ error: 'The payment could not be started. Please try again or choose InstaPay.', code: data.responseCode || res.status }, 502, origin);
  }
  return json({ sessionId, reference, amount }, 200, origin);
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const url = new URL(request.url);
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors(origin) });
    if (url.pathname === '/session' && request.method === 'POST') {
      if (!ALLOWED_ORIGINS.includes(origin)) return json({ error: 'Not allowed' }, 403, origin);
      try { return await createSession(request, env, origin); } catch (e) {
        console.log('Unexpected error', e && e.stack);
        return json({ error: 'The payment could not be started. Please try again.' }, 500, origin);
      }
    }
    return json({ ok: true, service: 'WORX card payments' }, 200, origin);
  },
};
