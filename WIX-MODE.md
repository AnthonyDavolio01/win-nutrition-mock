# WIN Nutrition — live site (Wix Stores backend)

Static front end hosted on GitHub Pages. The shop (product pages, cart, checkout,
payments) stays in **Wix Stores on shop.winnutrition.us** — this site hands the shopper
to the matching Wix page.

## How the handoff works
- Every "Buy" button on the static pages points to the matching Wix product page:
  - Crashout Energy  → https://www.winnutrition.us/product-page/crashout-energy
  - Nuked Sleep      → https://www.winnutrition.us/product-page/nuked-sleep-support
  - Day & Night Bundle → https://www.winnutrition.us/shop-products (Wix has no bundle SKU; shopper adds both)
- The nav Cart button → https://www.winnutrition.us/cart-page (Wix's cart)
- `checkout.html` is a redirect to the Wix cart page (kept so old links don't 404).
- Wix sells one-time purchases only: Wix subscription plans are not configured on the
  products (`subscriptionPlans.list = []`). The static subscription UI was removed.
- Mapping lives in `assets/js/products.js` → `WIX` / `buyUrl()`.

## Go-live metadata
- `noindex` removed; canonicals/og/schema point at https://www.winnutrition.us
- `CNAME` = www.winnutrition.us (DNS: apex A → GitHub Pages 185.199.108–111.153;
  www CNAME → anthonydavolio01.github.io; remove Wix A records + cdn3.wixdns.net)

## DNS topology (the important bit)
The Wix site must keep a working address after the domain moves, or every Buy
button breaks. Two domains, one site:

| Address | Serves | DNS |
|---|---|---|
| www.winnutrition.us (apex → www) | static site, GitHub Pages | A @ → 185.199.108–111.153; CNAME www → anthonydavolio01.github.io |
| shop.winnutrition.us | the Wix Stores site (planned; NOT connected yet — buy links currently use www.winnutrition.us Wix paths) | Wix subdomain — pending Owen |

Wix support article: "Connecting a Subdomain to a Site in Your Wix Account" —
if the main domain is on Wix name servers, they add the subdomain CNAME for you.

## Before launch
1. **GA4**: create a property (under founders@fiftypercentoff.com, add
   anthonydavolio01@gmail.com as Editor); put `G-XXXX` in `assets/js/analytics.js`
   (`window.WIN_ANALYTICS.ga4`); add the same GA4 tag in Wix → Settings → Custom Code
   (head) so the shop checkout and orders are tracked on the Wix side too.
2. **Forms**: create one Formspree form routing to range `support@media.win`, put the
   endpoint into `assets/js/forms.js` (`WIN_FORMS.endpoint`). Until set, forms fall
   back to a mailto link (verified MX: media.win → Google; winnutrition.us has NO MX,
   so the old mock's support@winnutrition.us address was a dead end).
3. **Wix custom code** (optional, our analytics): paste the same GA4 snippet +
   `winTrack` listener into Wix Custom Code so begin_checkout/purchase fire from Wix.
4. **Old Wix URLs**: `shop.winnutrition.us/shop-products` and `/product-page/...`
   stay live on the Wix subdomain. If Owen wants old deep links on the main domain to
   redirect into the shop, add Wix 301s / GitHub Pages redirect pages later.
5. **The subdomain must be attached to the Wix site BEFORE DNS moves** — test
   `shop.winnutrition.us` loads the Wix home first, then flip apex/www.

## Known oddities
- `product.html?id=<id>` is a legacy query-string PDP; kept working but not linked.
- `products.js` still carries `subscriptionPrice` fields (unused) for future Wix plans.
