/* WIN Nutrition — catalogue.
   Prices are the live winnutrition.us prices captured 2026-12-09.
   Wix Stores sells one-time purchases only (Wix subscription plans are not configured on the products).
   TODO(Owen): the rating counts below are demo figures. Replace them with real
   review counts from the live store before launch; Product schema omits
   aggregateRating until they are confirmed. */

export const PRODUCTS = {
  "crashout-energy": {
    id: "crashout-energy",
    sku: "win-crashout-1",
    name: "Crashout Energy",
    kicker: "Pre-workout powder",
    tagline: "Fizzy pomegranate pre-workout",
    price: 39.99,
    subscriptionPrice: 33.99,
    servings: 25,
    flavor: "Pomegranate",
    format: "Powder · 9 g scoop",
    caffeine: "125 mg",
    caffeineTotal: "~200 mg",
    badge: "Best seller",
    blurb: "Stir a scoop into cold water and it fizzes. You’ll taste pomegranate and hibiscus, with a little sweetness from stevia and monk fruit.",
    cardBlurb: "Each scoop has 125 mg of caffeine anhydrous, 200 mg of L-theanine and 100 mg of citicoline.",
    images: [
      { src: "/assets/img/crashout-1.webp", alt: "Crashout Energy tub, front label" },
      { src: "/assets/img/crashout-2.webp", alt: "Crashout Energy supplement facts panel" },
      { src: "/assets/img/crashout-3.webp", alt: "Crashout Energy ingredient callouts" }
    ],
    rating: { value: 4.8, count: 214 },
    highlights: [
      "125 mg of caffeine anhydrous, plus guarana and yerba mate",
      "200 mg of L-theanine",
      "100 mg of citicoline",
      "Sugar-free, sweetened with stevia and monk fruit",
      "25 servings per tub"
    ],
    panel: [
      ["Vitamin B6 (Pyridoxine HCl)", "2 mg", "118%"],
      ["Vitamin B12 (Methylcobalamin)", "100 mcg", "4,167%"],
      ["Taurine", "1,500 mg", "†"],
      ["L-Carnitine L-Tartrate", "1,000 mg", "†"],
      ["Agmatine Sulfate", "500 mg", "†"],
      ["L-Leucine", "500 mg", "†"],
      ["L-Theanine", "200 mg", "†"],
      ["Citicoline (CDP-Choline)", "100 mg", "†"],
      ["Yerba Mate Extract", "75 mg", "†"],
      ["Guarana Extract", "80 mg", "†"],
      ["Green Tea Extract (50% EGCG)", "125 mg", "†"],
      ["Organic Matcha Powder", "25 mg", "†"],
      ["Black Pepper Extract", "5 mg", "†"],
      ["Huperzine A", "75 mcg", "†"],
      ["Caffeine Anhydrous", "125 mg", "†"]
    ],
    directions: "Mix 1 scoop (9 g) with 10–12 oz of cold water. One scoop is a full serving; do not exceed two in 24 hours.",
    warning: "The facts panel lists 125 mg of caffeine anhydrous; the guarana, yerba mate and green tea extracts bring total caffeine to about 200 mg per serving. Check your tub before use. Not for children, people who are pregnant or nursing, or anyone sensitive to caffeine. Not for use within six hours of bedtime.",
    claims: [
      "Supports energy, metabolism and focus.",
      "We developed Crashout in the USA."
    ],
    ingredients: "Citric acid, malic acid, sodium bicarbonate, magnesium carbonate, pomegranate flavour, hibiscus flavour, pomegranate powder, acai powder, hibiscus powder, stevia extract (98% Reb A), monk fruit extract, silicon dioxide.",
    faqs: [
      ["Will I feel jittery?", "You might. Each scoop has 200 mg of L-theanine alongside the caffeine. If you’re sensitive to caffeine, don’t take Crashout."],
      ["How many calories are in a scoop?", "About 30. We use stevia and monk fruit instead of sugar or sucralose."],
      ["When should I drink it?", "Allow 20–30 minutes before your workout or work session. Avoid Crashout within six hours of bedtime."],
      ["Does Crashout contain creatine?", "No. We leave creatine out of Crashout."]
    ]
  },

  "nuked-sleep": {
    id: "nuked-sleep",
    sku: "win-nuked-1",
    name: "Nuked Sleep Support",
    kicker: "Sleep support",
    tagline: "One capsule before bed",
    price: 19.99,
    subscriptionPrice: 16.99,
    servings: 30,
    flavor: "Capsule",
    format: "Capsule · 30 count",
    caffeine: "—",
    badge: "New",
    blurb: "Nuked combines 3 mg of melatonin with GABA, magnesium glycinate and L-theanine in one vegan capsule. A bottle lasts 30 nights.",
    cardBlurb: "Each vegan capsule contains 3 mg of melatonin, GABA, L-theanine and magnesium glycinate.",
    images: [
      { src: "/assets/img/nuked-1.webp", alt: "Nuked Sleep Support jar, front label" }
    ],
    rating: { value: 4.6, count: 88 },
    highlights: [
      "3 mg of melatonin per capsule",
      "500 mg of GABA and 100 mg of L-theanine",
      "200 mg of magnesium as glycinate",
      "30 vegan capsules per bottle"
    ],
    panel: [
      ["GABA", "500 mg", "†"],
      ["Magnesium (Glycinate)", "200 mg", "48%"],
      ["L-Theanine", "100 mg", "†"],
      ["Melatonin", "3 mg", "†"]
    ],
    directions: "Take one capsule 30–45 minutes before bed. Do not exceed one capsule in 24 hours.",
    warning: "Melatonin may cause drowsiness. Do not drive or operate machinery after taking. Not for children, or people who are pregnant or nursing.",
    claims: [
      "Supports restful sleep.",
      "We developed Nuked in the USA and use vegan capsules."
    ],
    ingredients: "Hypromellose (vegan capsule), magnesium stearate, silicon dioxide.",
    faqs: [
      ["Could I feel groggy the next morning?", "You might. Melatonin can cause drowsiness. Don’t drive or operate machinery after taking Nuked."],
      ["Why 3 mg of melatonin?", "We wanted a lower dose than 10 mg because we worried about morning grogginess. Stick to one capsule in 24 hours."],
      ["Can I use Crashout and Nuked on the same day?", "Keep them at least six hours apart. Avoid Crashout within six hours of bedtime. If you’re unsure about using both, ask your healthcare provider."],
      ["Can I take a second capsule if I’m still awake?", "No. The limit is one capsule in 24 hours."]
    ]
  },

  "day-night-bundle": {
    id: "day-night-bundle",
    sku: "win-bundle-1",
    name: "Day & Night Bundle",
    kicker: "Energy and sleep support",
    tagline: "Save $10 when you buy both.",
    price: 49.98,
    compareAt: 59.98,
    subscriptionPrice: 42.48,
    servings: 55,
    flavor: "Crashout + Nuked",
    format: "2 products · 25 servings + 30 nights",
    caffeine: "125 mg",
    caffeineTotal: "~200 mg",
    badge: "Save $10",
    blurb: "The bundle includes a tub of Crashout Energy and a bottle of Nuked Sleep Support. You save $10 compared with buying them separately.",
    cardBlurb: "Get both products for $49.98 instead of $59.98.",
    included: ["crashout-energy", "nuked-sleep"],
    images: [
      { src: "/assets/img/bundle-day-night.webp", alt: "Crashout Energy tub beside Nuked Sleep Support jar" },
      { src: "/assets/img/crashout-1.webp", alt: "Crashout Energy tub" },
      { src: "/assets/img/nuked-1.webp", alt: "Nuked Sleep Support jar" }
    ],
    rating: { value: 4.7, count: 96 },
    highlights: [
      "Crashout Energy — 25 servings with caffeine and L-theanine",
      "Nuked Sleep Support — 30 capsules of GABA + magnesium + melatonin",
      "Saves $10 versus buying both separately",
      "Each product has its own supplement facts label",
      "Sold as two products in the WIN Nutrition shop"
    ],
    panel: [
      ["Crashout Energy", "1 tub · 25 servings", "†"],
      ["Nuked Sleep Support", "1 jar · 30 capsules", "†"]
    ],
    directions: "Crashout: mix 1 scoop with 10–12 oz cold water, 20–30 minutes before a work block or training. Nuked: one capsule 30–45 minutes before bed. Leave at least six hours between the two.",
    warning: "Crashout: The facts panel lists 125 mg of caffeine anhydrous; the guarana, yerba mate and green tea extracts bring total caffeine to about 200 mg per serving. Check your tub before use. Not for children, people who are pregnant or nursing, or anyone sensitive to caffeine. Melatonin may cause drowsiness — do not drive after taking Nuked.",
    claims: [
      "Supports energy and mental focus during the day, and restful sleep at night.",
      "Formulated in the USA."
    ],
    ingredients: "Both tubs ship together, each labelled with its own supplement facts panel.",
    faqs: [
      ["Do I save money?", "Yes. The pair costs $49.98 instead of $59.98, so you save $10."],
      ["How do I order the bundle?", "Add both Crashout Energy and Nuked Sleep Support to your cart from the WIN Nutrition shop. Free US shipping applies to orders of $49 or more."],
      ["Can I swap one of them?", "The bundle always includes one of each. To order a different combination, add the products separately."],
      ["Does it ship free?", "Yes. The bundle is $49.98 and free US shipping starts at $49, so the bundle always ships free."]
    ]
  }
};

export const PRODUCT_ORDER = ["crashout-energy", "nuked-sleep", "day-night-bundle"];

/* Wix Stores handoff — the live shop stays on winnutrition.us (Wix Stores).
   Every Buy button sends the shopper to the matching Wix product page, where
   Wix's own cart + checkout takes over. `day-night-bundle` has no Wix product,
   so its button lands on the Wix shop page (both products visible there). */
export const WIX = {
  store: "https://shop.winnutrition.us/",
  shop:  "https://shop.winnutrition.us/shop-products",
  cart:  "https://shop.winnutrition.us/cart-page",
  buy: {
    "crashout-energy":  "https://shop.winnutrition.us/product-page/crashout-energy",
    "nuked-sleep":      "https://shop.winnutrition.us/product-page/nuked-sleep-support",
    "day-night-bundle": "https://shop.winnutrition.us/shop-products"
  }
};
export function buyUrl(id) { return WIX.buy[id] || WIX.shop; }

