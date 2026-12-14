# WORX | Kitchen & Dressing — website

Live at https://worxegypt.com (GitHub Pages, branch `claude/chat-session-vm7rph`; the `CNAME` file sets the domain).

Static one-page site (HTML/CSS/JS, no build step). Open `index.html` in a browser, or host the folder on any static host (GitHub Pages, Netlify, Vercel).

- `index.html` — content
- `styles.css` — styling
- `script.js` — mobile menu, gallery lightbox, scroll effects, WhatsApp quote form (`WHATSAPP_NUMBER` at the top)
- `assets/img/` — logo and photos

Project photos and video live in `assets/img/work/` (each photo has a full-size `name.jpg` and a `name-sm.jpg` thumbnail).

## Arabic version

`ar.html` is the Arabic (right-to-left) page. It is generated from `index.html` — don't edit it by hand. After changing the English page, update the matching English/Arabic pair in `tools/build_ar.py` and run:

    python3 tools/build_ar.py

The script stops with an error if any English text it expects is missing, so nothing is left untranslated by accident.

## Shop

`shop.html` / `shop-ar.html` are the WORX online store, laid out like the WORX Kids store (search, round category icons, cart, checkout sent on WhatsApp). Customers pay by card on the page through Geidea (set up in `payments/README.md`) or by InstaPay (EBank account in `shop-products.js`). Edit sections, products, prices and payment details in `shop-products.js`; styles are in `shop.css` and behaviour in `shop.js`. `shop-ar.html` is generated from `shop.html`: after changing the English page, update the pair in `tools/build_shop_ar.py` and run `python3 tools/build_shop_ar.py`. Product photos go in `assets/img/products/`. The pages are marked noindex and not linked yet: the Shop button still shows "Coming soon". To launch, set `shop: 'shop.html'` in `KIDS_LINKS` in `script.js` (and the Arabic page should point to `shop-ar.html`), and remove the noindex tag.
