# WORX | Kitchen & Dressing — website

Live at https://worxegypt.com (GitHub Pages, branch `claude/chat-session-vm7rph`; the `CNAME` file sets the domain).

Static site (HTML/CSS/JS, no build step). The home page `index.html` is the WORX shop; `about.html` is the main WORX page (Why WORX, services, gallery, videos, team, reviews, contact), opened from "About WORX" in the shop. Open `index.html` in a browser, or host the folder on any static host (GitHub Pages, Netlify, Vercel).

- `about.html` — About WORX page content
- `styles.css` — styling
- `script.js` — mobile menu, gallery lightbox, scroll effects, WhatsApp quote form (`WHATSAPP_NUMBER` at the top)
- `assets/img/` — logo and photos

Project photos and video live in `assets/img/work/` (each photo has a full-size `name.jpg` and a `name-sm.jpg` thumbnail).

## Arabic version

`about-ar.html` is the Arabic (right-to-left) About page. It is generated from `about.html` — don't edit it by hand. After changing the English page, update the matching English/Arabic pair in `tools/build_ar.py` and run:

    python3 tools/build_ar.py

The script stops with an error if any English text it expects is missing, so nothing is left untranslated by accident.

## Shop

`index.html` / `ar.html` are the WORX online store (the home page), laid out like the WORX Kids store (search, round category icons, cart, checkout sent on WhatsApp). Customers pay by InstaPay, or by card through Geidea once it is switched on (see `payments/README.md`), (EBank account in `shop-products.js`). Edit sections, products, prices and payment details in `shop-products.js`; styles are in `shop.css` and behaviour in `shop.js`. `ar.html` is generated from `index.html`: after changing the English page, update the pair in `tools/build_shop_ar.py` and run `python3 tools/build_shop_ar.py`. Product photos go in `assets/img/products/`. The Shop button on the About page opens the store. `shop.html` / `shop-ar.html` only redirect old links to the store. Card payment is paused: `paymentsUrl` in `shop-products.js` is empty.
