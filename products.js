/* =========================================================
   Q & Q Hadiah — shop settings, products and reviews
   This is the ONLY file you need to edit for day-to-day updates.
   See README.md for step-by-step instructions.
   ========================================================= */

window.SHOP = {
  name: "Q & Q Hadiah",
  // WhatsApp number in international format, digits only (60 = Malaysia, no leading 0)
  whatsapp: "60146225104",
  whatsappDisplay: "014-622 5104",
  area: "Ipoh, Perak",
  // Photos that fade one after another at the top of the Home page (3 works best).
  // "category" makes the caption under the photo (e.g. "Money Bouquet, from RM 59")
  // and makes it link to that category.
  heroSlides: [
    { image: "images/money.svg", category: "money" },
    { image: "images/chocolate.svg", category: "chocolate" },
    { image: "images/hamper.svg", category: "hamper" }
  ],
  // Orders must be placed at least this many days before the delivery date
  minNoticeDays: 3,
  // Most inspo photos a customer can upload with one order
  maxInspoPhotos: 3,
  // Paste your Google Apps Script "Web app URL" here (see README, part 2).
  // While this is empty the site runs in PREVIEW mode: orders are NOT saved anywhere.
  orderEndpoint: ""
};

/* Categories shown as tabs and tiles. `id` is used by products below. */
window.CATEGORIES = [
  { id: "money",     name: { en: "Money Bouquet",     ms: "Bouquet Duit" },   image: "images/money.svg" },
  { id: "chocolate", name: { en: "Chocolate Bouquet", ms: "Bouquet Coklat" }, image: "images/chocolate.svg" },
  { id: "hamper",    name: { en: "Hampers",           ms: "Hamper" },         image: "images/hamper.svg" }
];

/* Occasions used for the filter chips and the order form. */
window.OCCASIONS = [
  { id: "graduation",  name: { en: "Graduation",       ms: "Konvokesyen" } },
  { id: "birthday",    name: { en: "Birthday",         ms: "Hari Jadi" } },
  { id: "wedding",     name: { en: "Wedding / Nikah",  ms: "Perkahwinan / Nikah" } },
  { id: "engagement",  name: { en: "Engagement",       ms: "Pertunangan" } },
  { id: "anniversary", name: { en: "Anniversary",      ms: "Ulang Tahun" } },
  { id: "raya",        name: { en: "Hari Raya",        ms: "Hari Raya" } },
  { id: "getwell",     name: { en: "Get Well Soon",    ms: "Semoga Cepat Sembuh" } },
  { id: "congrats",    name: { en: "Congratulations",  ms: "Tahniah" } }
];

/* PRODUCTS
   - id: short unique name, lowercase with dashes (don't change it once customers use the site)
   - category: one of the category ids above
   - price: the price in RM, e.g. 89 shows "RM 89". The prices below are SAMPLES.
     Use null to show "Price on request" instead.
   - priceNote: optional small line under the price (e.g. for money bouquets)
   - photos: list of image files in the images folder. The first one is the main photo.
   - occasions: list of occasion ids above
   - featured: true shows it on the Home page
   The products below are SAMPLES — replace them with your real products. */
window.PRODUCTS = [
  {
    id: "classic-money-bouquet",
    category: "money",
    price: 59,
    priceNote: { en: "+ cash amount of your choice", ms: "+ jumlah duit pilihan anda" },
    featured: true,
    photos: ["images/money.svg"],
    occasions: ["graduation", "birthday", "wedding", "congrats"],
    name: { en: "Classic Money Bouquet", ms: "Bouquet Duit Klasik" },
    description: {
      en: "Sample product. Neatly folded notes arranged into a bouquet, wrapped in black and gold.",
      ms: "Produk contoh. Duit kertas dilipat kemas menjadi jambangan, dibalut hitam dan emas."
    },
    inside: {
      en: ["Cash notes (amount of your choice)", "Black and gold wrapping", "Satin ribbon"],
      ms: ["Duit kertas (jumlah ikut pilihan anda)", "Balutan hitam dan emas", "Reben satin"]
    }
  },
  {
    id: "grand-money-bouquet",
    category: "money",
    price: 99,
    priceNote: { en: "+ cash amount of your choice", ms: "+ jumlah duit pilihan anda" },
    featured: false,
    photos: ["images/money.svg"],
    occasions: ["wedding", "engagement", "graduation"],
    name: { en: "Grand Money Bouquet", ms: "Bouquet Duit Besar" },
    description: {
      en: "Sample product. A larger money bouquet with fresh or artificial flowers mixed in.",
      ms: "Produk contoh. Bouquet duit yang lebih besar, digabungkan dengan bunga segar atau tiruan."
    },
    inside: {
      en: ["Cash notes (amount of your choice)", "Flowers", "Premium wrapping and ribbon"],
      ms: ["Duit kertas (jumlah ikut pilihan anda)", "Bunga", "Balutan premium dan reben"]
    }
  },
  {
    id: "mixed-chocolate-bouquet",
    category: "chocolate",
    price: 79,
    featured: true,
    photos: ["images/chocolate.svg"],
    occasions: ["birthday", "anniversary", "graduation", "congrats"],
    name: { en: "Mixed Chocolate Bouquet", ms: "Bouquet Coklat Campur" },
    description: {
      en: "Sample product. A cheerful bouquet of assorted chocolates.",
      ms: "Produk contoh. Jambangan ceria berisi pelbagai jenis coklat."
    },
    inside: {
      en: ["Assorted chocolates", "Black and gold wrapping", "Ribbon"],
      ms: ["Pelbagai jenis coklat", "Balutan hitam dan emas", "Reben"]
    }
  },
  {
    id: "mini-chocolate-bouquet",
    category: "chocolate",
    price: 25,
    featured: false,
    photos: ["images/chocolate.svg"],
    occasions: ["birthday", "graduation", "getwell"],
    name: { en: "Mini Chocolate Bouquet", ms: "Bouquet Coklat Mini" },
    description: {
      en: "Sample product. A small chocolate bouquet, good for bulk orders and door gifts.",
      ms: "Produk contoh. Bouquet coklat kecil, sesuai untuk tempahan pukal dan cenderahati."
    },
    inside: {
      en: ["Chocolates", "Wrapping and ribbon"],
      ms: ["Coklat", "Balutan dan reben"]
    }
  },
  {
    id: "celebration-hamper",
    category: "hamper",
    price: 149,
    featured: true,
    photos: ["images/hamper.svg"],
    occasions: ["raya", "birthday", "anniversary", "congrats"],
    name: { en: "Celebration Hamper", ms: "Hamper Sambutan" },
    description: {
      en: "Sample product. A basket of snacks and treats for any celebration.",
      ms: "Produk contoh. Bakul berisi snek dan juadah untuk sebarang sambutan."
    },
    inside: {
      en: ["Snacks and biscuits", "Drinks", "Basket and wrapping"],
      ms: ["Snek dan biskut", "Minuman", "Bakul dan balutan"]
    }
  },
  {
    id: "get-well-hamper",
    category: "hamper",
    price: 99,
    featured: false,
    photos: ["images/hamper.svg"],
    occasions: ["getwell"],
    name: { en: "Get Well Hamper", ms: "Hamper Semoga Sembuh" },
    description: {
      en: "Sample product. A caring hamper with healthy treats.",
      ms: "Produk contoh. Hamper penuh perhatian dengan juadah sihat."
    },
    inside: {
      en: ["Fruit juice", "Healthy snacks", "Basket and wrapping"],
      ms: ["Jus buah", "Snek sihat", "Bakul dan balutan"]
    }
  }
];

/* PAST ORDERS & REVIEWS (shown on the Home page)
   placeholder: true shows a "Placeholder" label. Set it to false (or delete the line)
   once you put in a REAL review and REAL photo from a customer. */
window.REVIEWS = [
  {
    placeholder: true,
    photo: "images/gallery.svg",
    name: "Customer name",
    event: { en: "Graduation", ms: "Konvokesyen" },
    text: {
      en: "A real customer review will go here.",
      ms: "Ulasan sebenar pelanggan akan diletakkan di sini."
    }
  },
  {
    placeholder: true,
    photo: "images/gallery.svg",
    name: "Customer name",
    event: { en: "Wedding", ms: "Perkahwinan" },
    text: {
      en: "A real customer review will go here.",
      ms: "Ulasan sebenar pelanggan akan diletakkan di sini."
    }
  },
  {
    placeholder: true,
    photo: "images/gallery.svg",
    name: "Customer name",
    event: { en: "Birthday", ms: "Hari Jadi" },
    text: {
      en: "A real customer review will go here.",
      ms: "Ulasan sebenar pelanggan akan diletakkan di sini."
    }
  }
];
