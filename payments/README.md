# WORX Shop — card payments (Geidea)

Customers pay by card on the shop page in Geidea's secure payment window. `worker.js` is a small
helper that runs on Cloudflare (free plan). It keeps the Geidea API password hidden, works out the
total from the live `shop-products.js` (so the price can't be changed in the browser), and asks
Geidea for a payment session.

Card payment stays switched off on the website until `paymentsUrl` in `shop-products.js` is set.

## Set it up (once)

1. **Geidea**: in the Geidea merchant portal, open the payment gateway settings and find the
   **Merchant Public Key** and **API Password**. Online (e-commerce) payments must be enabled on the
   account; if you can't see these, ask Geidea support. If Geidea asks for your website domain,
   give `worxegypt.com`.
2. **Cloudflare**: sign in at dash.cloudflare.com → **Workers & Pages** → **Create** →
   **Create Worker** → name it `worx-payments` → **Deploy**.
3. Click **Edit code**, delete everything in the editor, paste the whole of `worker.js`
   (it's also at https://worxegypt.com/payments/worker.js) and click **Deploy**.
4. In the Worker, open **Settings → Variables and Secrets** and add:
   - `GEIDEA_PUBLIC_KEY`: type **Text**, value = Merchant Public Key
   - `GEIDEA_API_PASSWORD`: type **Secret**, value = API Password
5. Copy the Worker's address (it looks like `https://worx-payments.<your-name>.workers.dev`) and put it
   in `shop-products.js`: `paymentsUrl: 'https://worx-payments.<your-name>.workers.dev'`.

Opening the Worker's address in a browser shows `{"ok":true,"service":"WORX card payments"}`.

## After a card payment

The customer sees "Payment successful" and sends the order details on WhatsApp (marked PAID, with the
WX- reference). **Before delivering, check the payment in the Geidea app or portal** using that
reference: a WhatsApp message on its own is not proof of payment.

## Notes

- Delivery in Cairo uses `deliveryCairo` (0 = free). Outside Cairo, the card pays for the products
  only and the delivery fee is arranged on WhatsApp.
- Products with hidden prices can't be paid by card; the checkout then offers InstaPay only.
- The PRODUCTS list in `shop-products.js` must stay valid JSON between its markers, because the
  Worker reads prices from it.
