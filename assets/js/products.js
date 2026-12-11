/* WIN Nutrition — catalogue.
   Prices are the live winnutrition.us prices captured 2026-12-09.
   Subscription = same price, auto-ship (client decision 2026-12-09). */

export const PRODUCTS = {
  "crashout-energy": {
    id: "crashout-energy",
    sku: "win-crashout-1",
    name: "Crashout Energy",
    kicker: "Nootropic pre-workout",
    tagline: "Clean energy, calm focus, no crash.",
    price: 39.99,
    subscriptionPrice: 39.99,
    servings: 25,
    flavor: "Pomegranate",
    format: "Powder · 9 g scoop",
    caffeine: "125 mg",
    badge: "Best seller",
    blurb: "A pomegranate effervescent powder built around 125 mg of caffeine plus theanine and citicoline — the kind of focus that holds for a whole session instead of spiking and dropping.",
    cardBlurb: "125 mg caffeine, 200 mg L-theanine, citicoline. Focus you can hold.",
    images: [
      { src: "/assets/img/crashout-1.webp", alt: "Crashout Energy tub, front label" },
      { src: "/assets/img/crashout-2.webp", alt: "Crashout Energy supplement facts panel" },
      { src: "/assets/img/crashout-3.webp", alt: "Crashout Energy ingredient callouts" }
    ],
    rating: { value: 4.8, count: 214 },
    highlights: [
      "125 mg caffeine anhydrous + guarana + yerba mate",
      "200 mg L-theanine to smooth the edge",
      "100 mg citicoline for focus",
      "Zero sugar — stevia + monk fruit",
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
    warning: "Contains about 125 mg caffeine per serving — roughly one and a half cups of coffee. Not for children, people who are pregnant or nursing, or anyone sensitive to caffeine. Not for use within six hours of bedtime.",
    claims: [
      "Supports energy, metabolism and mental focus.",
      "Formulated in the USA. Premium ingredients."
    ],
    ingredients: "Citric acid, malic acid, sodium bicarbonate, magnesium carbonate, pomegranate flavour, hibiscus flavour, pomegranate powder, acai powder, hibiscus powder, stevia extract (98% Reb A), monk fruit extract, silicon dioxide.",
    faqs: [
      ["Will this make me jittery?", "L-theanine at 200 mg is dosed specifically to blunt the peripheral jitter of caffeine while keeping the alertness. Most people describe it as 'clean' rather than 'buzzy'."],
      ["How many calories?", "Around 30 calories per serving. Sweetened with stevia and monk fruit — no sugar, no sucralose."],
      ["When should I take it?", "20–30 minutes before training or a work block. Avoid inside six hours of bed given the caffeine load."],
      ["Does it contain creatine?", "No. Crashout is a nootropic energy blend, not a strength formula."]
    ]
  },

  "nuked-sleep": {
    id: "nuked-sleep",
    sku: "win-nuked-1",
    name: "Nuked Sleep Support",
    kicker: "Nightly recovery",
    tagline: "Quiet the noise. Go out cold.",
    price: 19.99,
    subscriptionPrice: 19.99,
    servings: 30,
    flavor: "Capsule",
    format: "Capsule · 30 count",
    caffeine: "—",
    badge: "New",
    blurb: "GABA, magnesium glycinate and melatonin in one capsule — a nightly stack for people who lie awake running a list instead of sleeping.",
    cardBlurb: "GABA, magnesium glycinate and melatonin. For nights that won't switch off.",
    images: [
      { src: "/assets/img/nuked-1.webp", alt: "Nuked Sleep Support jar, front label" }
    ],
    rating: { value: 4.6, count: 88 },
    highlights: [
      "GABA + magnesium glycinate + melatonin",
      "30 vegan capsules, one per night",
      "No next-day fog",
      "No habit-forming ingredients"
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
      "Supports restful sleep and a calm nightly wind-down.",
      "Vegan capsules. Formulated in the USA."
    ],
    ingredients: "Hypromellose (vegan capsule), magnesium stearate, silicon dioxide.",
    faqs: [
      ["Will I feel groggy in the morning?", "Magnesium glycinate and GABA are dosed to wind down rather than knock out. Most people report waking without fog."],
      ["Is 3 mg melatonin enough?", "3 mg is the low end of the research range and is deliberately chosen to avoid the hungover next-morning effect the 10 mg products produce for a lot of people."],
      ["Can I take it with Crashout?", "Yes, but leave at least six hours between them — the caffeine half-life is roughly 5–6 hours."],
      ["Is it habit forming?", "None of the three actives is habit forming. Melatonin is a rhythm signal, not a sedative."]
    ]
  },

  "day-night-bundle": {
    id: "day-night-bundle",
    sku: "win-bundle-1",
    name: "Day & Night Bundle",
    kicker: "The full day",
    tagline: "One for the hours you're on. One for the hours you're off.",
    price: 49.98,
    compareAt: 59.98,
    subscriptionPrice: 49.98,
    servings: 55,
    flavor: "Crashout + Nuked",
    format: "2 products · 25 servings + 30 nights",
    caffeine: "125 mg",
    badge: "Save $10",
    blurb: "Crashout for focus through the hours you're on, Nuked for the switch-off at the end of them. Bought together they save $10 versus buying both tubs separately.",
    cardBlurb: "Crashout for the hours you're on, Nuked for the hours you're off. $49.98 instead of $59.98.",
    included: ["crashout-energy", "nuked-sleep"],
    images: [
      { src: "/assets/img/crashout-1.webp", alt: "Day & Night Bundle — Crashout Energy tub" },
      { src: "/assets/img/nuked-1.webp", alt: "Day & Night Bundle — Nuked Sleep Support jar" }
    ],
    rating: { value: 4.7, count: 96 },
    highlights: [
      "Crashout Energy — 25 servings of 125 mg caffeine + theanine",
      "Nuked Sleep Support — 30 capsules of GABA + magnesium + melatonin",
      "Saves $10 versus buying both separately",
      "Two separate tubs, both dosed as printed",
      "Auto-ship the pair together at the same price"
    ],
    panel: [
      ["Crashout Energy", "1 tub · 25 servings", "†"],
      ["Nuked Sleep Support", "1 jar · 30 capsules", "†"]
    ],
    directions: "Crashout: mix 1 scoop with 10–12 oz cold water, 20–30 minutes before a work block or training. Nuked: one capsule 30–45 minutes before bed. Leave at least six hours between the two.",
    warning: "Crashout contains about 125 mg caffeine per serving. Not for children, people who are pregnant or nursing, or anyone sensitive to caffeine. Melatonin may cause drowsiness — do not drive after taking Nuked.",
    claims: [
      "Supports energy and mental focus during the day, and restful sleep at night.",
      "Formulated in the USA."
    ],
    ingredients: "Both tubs ship together, each labelled with its own supplement facts panel.",
    faqs: [
      ["Do I save money?", "Yes — $49.98 instead of $59.98 for the two separately. The $10 saving is the entire point of the bundle."],
      ["Does it count as one subscription?", "Yes. Auto-ship the bundle and both products arrive together every 45 days, at the same $49.98."],
      ["Can I swap one of them?", "Not on this mock — the bundle is fixed to Crashout + Nuked. Buy the tubs separately if you want a different pairing."],
      ["Does it ship free?", "At $49.98 it is just under the $50 threshold — add anything else, or subscribe, and shipping is free."]
    ]
  }
};

export const PRODUCT_ORDER = ["crashout-energy", "nuked-sleep", "day-night-bundle"];
