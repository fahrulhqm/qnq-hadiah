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
  // Social links shown at the bottom of every page (leave "" to hide one)
  instagram: "https://www.instagram.com/qnqhadiah/",
  instagramName: "@qnqhadiah",
  facebook: "https://www.facebook.com/qnqhadiah/",
  facebookName: "Qnq Hadiah",
  // Photos that fade one after another at the top of the Home page (3 works best).
  // "category" makes the caption under the photo (e.g. "Fruit Baskets, from RM 50")
  // and makes it link to that category.
  heroSlides: [
    { image: "images/products/money-red-blossom.jpg", category: "money" },
    { image: "images/products/mix-chocolate-a.jpg", category: "bouquet" },
    { image: "images/products/fruit-basket-a.jpg", category: "fruit" }
  ],
  // Orders must be placed at least this many days before the delivery date
  minNoticeDays: 3,
  // Most inspo photos a customer can upload with one order
  maxInspoPhotos: 3,
  // Paste your Google Apps Script "Web app URL" here (see README, part 2).
  // While this is empty the site runs in PREVIEW mode: orders are NOT saved anywhere.
  orderEndpoint: "https://script.google.com/macros/s/AKfycbyMizR-44nZ8uQwCdGNHCQNDJ4VnhEf7LB7xtUt4T1PK_DR3TkowfV5MWcLsMD6SaO6/exec"
};

/* Categories shown as tabs and rows. `id` is used by products below. */
window.CATEGORIES = [
  { id: "hamper",  name: { en: "Hampers",                    ms: "Hamper" },                     image: "images/products/snack-hamper-c.jpg" },
  { id: "money",   name: { en: "Money Bouquets",             ms: "Bouquet Duit" },               image: "images/products/money-red-blossom.jpg" },
  { id: "fruit",   name: { en: "Fruit Baskets",              ms: "Bakul Buah" },                 image: "images/products/fruit-basket-a.jpg" },
  { id: "bouquet", name: { en: "Chocolate & Other Bouquets", ms: "Bouquet Coklat & Lain-lain" }, image: "images/products/mix-chocolate-a.jpg" }
];

/* Occasions used for the filter and the order form. */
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
   - price: the price in RM, e.g. 10.90. Use null to show "Price on request".
     For money bouquets this is the fee (upah + bouquet + deco); the cash is added in the cart.
   - cash: true for money bouquets. The customer must type a cash amount in the cart,
     and the estimated total adds it to the price.
   - cashShown: the cash value in the photo (shows "Shown with RM 400")
   - notesPerFlower: how many notes make one flower (shows "5 notes per flower")
   - photos: image files in the images folder. The first one is the main photo.
   - designs: true when each photo is a different design the customer can choose
     (they must pick "Design 1", "Design 2", … in the cart)
   - occasions: list of occasion ids above
   - name, description, inside: English (en) and Malay (ms) text
   Descriptions and "inside" lists were written from the photos: please check them. */
window.PRODUCTS = [
  /* ---------- Hampers ---------- */
  {
    id: "stationery-hamper", category: "hamper", price: 10.90, designs: true,
    photos: ["images/products/stationery-hamper-1.jpg", "images/products/stationery-hamper-2.jpg"],
    occasions: ["birthday", "graduation", "congrats"],
    name: { en: "Stationery Hamper (Shrink Wrap)", ms: "Hamper Alat Tulis (Shrink Wrap)" },
    description: {
      en: "A shrink-wrapped set of cute stationery, finished with a satin bow. A sweet door gift or small treat for students.",
      ms: "Set alat tulis comel yang dibalut shrink wrap, dihias reben satin. Sesuai sebagai cenderahati atau hadiah kecil untuk pelajar."
    },
    inside: {
      en: ["Notebook", "Pens and pencil", "Ruler, eraser and small stationery", "Shrink wrap and satin bow"],
      ms: ["Buku nota", "Pen dan pensel", "Pembaris, pemadam dan alat tulis kecil", "Balutan shrink wrap dan reben satin"]
    }
  },
  {
    id: "snack-stationery-hamper", category: "hamper", price: 5.90,
    photos: ["images/products/snack-stationery-hamper.jpg"],
    occasions: ["birthday", "graduation", "congrats"],
    name: { en: "Snack & Stationery Hamper", ms: "Hamper Makanan dan Alat Tulis" },
    description: {
      en: "A small notebook, a pen and a biscuit treat, wrapped with a ribbon. Popular for bulk orders and door gifts.",
      ms: "Buku nota kecil, pen dan biskut, dibalut bersama reben. Pilihan popular untuk tempahan pukal dan cenderahati."
    },
    inside: {
      en: ["Small notebook", "Pen", "Biscuit snack", "Clear wrap and ribbon"],
      ms: ["Buku nota kecil", "Pen", "Snek biskut", "Balutan jernih dan reben"]
    }
  },
  {
    id: "snack-hamper-a", category: "hamper", price: 20,
    photos: ["images/products/snack-hamper-a.jpg"],
    occasions: ["raya", "birthday", "getwell", "congrats"],
    name: { en: "Snack Hamper A (Shrink Wrap)", ms: "Hamper Snack A (Shrink Wrap)" },
    description: {
      en: "A neat stack of biscuits, cookies and wafer rolls, shrink-wrapped with a bow.",
      ms: "Susunan kemas biskut, kuki dan wafer gulung, dibalut shrink wrap bersama reben."
    },
    inside: {
      en: ["Biscuits and cookies", "Wafer rolls", "Shrink wrap and bow"],
      ms: ["Biskut dan kuki", "Wafer gulung", "Balutan shrink wrap dan reben"]
    }
  },
  {
    id: "snack-hamper-b", category: "hamper", price: 60,
    photos: ["images/products/snack-hamper-b.jpg"],
    occasions: ["raya", "birthday", "anniversary", "congrats"],
    name: { en: "Snack Hamper B (Shrink Wrap)", ms: "Hamper Snack B (Shrink Wrap)" },
    description: {
      en: "A basket filled with assorted snacks, biscuits and sweets, shrink-wrapped with a big bow.",
      ms: "Bakul berisi pelbagai snek, biskut dan gula-gula, dibalut shrink wrap dengan reben besar."
    },
    inside: {
      en: ["Assorted snacks and biscuits", "Sweets and chocolates", "Basket, shrink wrap and bow"],
      ms: ["Pelbagai snek dan biskut", "Gula-gula dan coklat", "Bakul, balutan shrink wrap dan reben"]
    }
  },
  {
    id: "snack-hamper-c", category: "hamper", price: 100,
    photos: ["images/products/snack-hamper-c.jpg"],
    occasions: ["raya", "birthday", "anniversary", "getwell", "congrats"],
    name: { en: "Snack Hamper C (Shrink Wrap)", ms: "Hamper Snack C (Shrink Wrap)" },
    description: {
      en: "Our biggest snack hamper: a tall basket of crisps, cakes, biscuits and treats to share.",
      ms: "Hamper snek terbesar kami: bakul tinggi berisi kerepek, kek, biskut dan pelbagai juadah untuk dikongsi."
    },
    inside: {
      en: ["Crisps", "Swiss rolls and cakes", "Biscuits and chocolates", "Large basket, shrink wrap and bow"],
      ms: ["Kerepek", "Kek gulung dan kek", "Biskut dan coklat", "Bakul besar, balutan shrink wrap dan reben"]
    }
  },

  /* ---------- Money bouquets (price = fee; cash is added in the cart) ---------- */
  {
    id: "money-red-blossom", category: "money", price: 40, cash: true, cashShown: 400, notesPerFlower: 5,
    photos: ["images/products/money-red-blossom.jpg"],
    occasions: ["graduation", "wedding", "engagement", "congrats"],
    name: { en: "Red Blossom Money Bouquet", ms: "Bouquet Duit Mekar Merah" },
    description: {
      en: "Folded notes shaped into full blooms with white accents, wrapped in red and gold.",
      ms: "Duit dilipat menjadi bunga mekar dengan hiasan putih, dibalut merah dan emas."
    },
    inside: {
      en: ["Cash notes folded into flowers (your amount)", "Filler flowers and leaves", "Red and gold wrapping", "Satin ribbon"],
      ms: ["Duit dilipat menjadi bunga (jumlah pilihan anda)", "Bunga dan daun hiasan", "Balutan merah dan emas", "Reben satin"]
    }
  },
  {
    id: "money-grand-rose", category: "money", price: 50, cash: true, cashShown: 350,
    photos: ["images/products/money-grand-rose.jpg"],
    occasions: ["wedding", "engagement", "anniversary", "graduation"],
    name: { en: "Grand Rose Money Bouquet", ms: "Bouquet Duit Ros Besar" },
    description: {
      en: "One large rose made entirely from folded notes, set in baby's breath and wrapped in black and gold.",
      ms: "Sekuntum ros besar yang dibuat sepenuhnya daripada duit, dikelilingi bunga baby's breath dan dibalut hitam dan emas."
    },
    inside: {
      en: ["One large rose made of cash notes (your amount)", "Baby's breath", "Black and gold wrapping", "Satin ribbon"],
      ms: ["Sekuntum ros besar daripada duit (jumlah pilihan anda)", "Bunga baby's breath", "Balutan hitam dan emas", "Reben satin"]
    }
  },
  {
    id: "money-blue-coral", category: "money", price: 45, cash: true, cashShown: 100, notesPerFlower: 5,
    photos: ["images/products/money-blue-coral.jpg"],
    occasions: ["birthday", "graduation", "congrats"],
    name: { en: "Blue & Coral Money Bouquet", ms: "Bouquet Duit Biru & Jingga" },
    description: {
      en: "Blue note flowers around a coral centre bloom, with small red accents and a cream wrap.",
      ms: "Bunga duit biru mengelilingi bunga jingga di tengah, dengan hiasan merah kecil dan balutan krim."
    },
    inside: {
      en: ["Cash notes folded into flowers (your amount)", "Small accent flowers", "Cream and gold wrapping", "Satin ribbon"],
      ms: ["Duit dilipat menjadi bunga (jumlah pilihan anda)", "Bunga hiasan kecil", "Balutan krim dan emas", "Reben satin"]
    }
  },
  {
    id: "money-blue-roses", category: "money", price: 50, cash: true, cashShown: 150, notesPerFlower: 6,
    photos: ["images/products/money-blue-roses.jpg"],
    occasions: ["birthday", "graduation", "anniversary", "congrats"],
    name: { en: "Blue Roses Money Bouquet", ms: "Bouquet Duit Ros Biru" },
    description: {
      en: "A cluster of blue roses folded from notes, in a cream wrap with a navy ribbon.",
      ms: "Gugusan ros biru yang dilipat daripada duit, dalam balutan krim dengan reben biru gelap."
    },
    inside: {
      en: ["Cash notes folded into roses (your amount)", "Cream and gold wrapping", "Navy satin ribbon"],
      ms: ["Duit dilipat menjadi ros (jumlah pilihan anda)", "Balutan krim dan emas", "Reben satin biru gelap"]
    }
  },
  {
    id: "money-green-roses-large", category: "money", price: 40, cash: true, cashShown: 130, notesPerFlower: 6,
    photos: ["images/products/money-green-roses-large.jpg"],
    occasions: ["graduation", "birthday", "raya", "congrats"],
    name: { en: "Green Roses Money Bouquet (Large)", ms: "Bouquet Duit Ros Hijau (Besar)" },
    description: {
      en: "Green note roses with golden wheat sprigs, wrapped in green and cream.",
      ms: "Ros duit hijau dengan hiasan gandum keemasan, dibalut hijau dan krim."
    },
    inside: {
      en: ["Cash notes folded into roses (your amount)", "Golden wheat sprigs", "Green and cream wrapping", "Satin ribbon"],
      ms: ["Duit dilipat menjadi ros (jumlah pilihan anda)", "Hiasan gandum keemasan", "Balutan hijau dan krim", "Reben satin"]
    }
  },
  {
    id: "money-green-roses", category: "money", price: 35, cash: true, cashShown: 100, notesPerFlower: 6,
    photos: ["images/products/money-green-roses.jpg"],
    occasions: ["graduation", "birthday", "raya", "congrats"],
    name: { en: "Green Roses Money Bouquet", ms: "Bouquet Duit Ros Hijau" },
    description: {
      en: "A smaller bouquet of green note roses with golden wheat sprigs and a green ribbon.",
      ms: "Bouquet lebih kecil berisi ros duit hijau dengan hiasan gandum keemasan dan reben hijau."
    },
    inside: {
      en: ["Cash notes folded into roses (your amount)", "Golden wheat sprigs", "Green and cream wrapping", "Satin ribbon"],
      ms: ["Duit dilipat menjadi ros (jumlah pilihan anda)", "Hiasan gandum keemasan", "Balutan hijau dan krim", "Reben satin"]
    }
  },
  {
    id: "money-blue-dome", category: "money", price: 65, cash: true, cashShown: 120, notesPerFlower: 6,
    photos: ["images/products/money-blue-dome.jpg"],
    occasions: ["wedding", "engagement", "birthday", "congrats"],
    name: { en: "Blue Dome Money Bouquet", ms: "Bouquet Duit Kubah Biru" },
    description: {
      en: "A full, rounded dome of blue note flowers dotted with pink blooms.",
      ms: "Kubah bulat yang penuh dengan bunga duit biru, dihiasi bunga merah jambu."
    },
    inside: {
      en: ["Cash notes folded into flowers (your amount)", "Pink accent flowers", "Wrapping and satin ribbon"],
      ms: ["Duit dilipat menjadi bunga (jumlah pilihan anda)", "Bunga hiasan merah jambu", "Balutan dan reben satin"]
    }
  },

  /* ---------- Fruit baskets ---------- */
  {
    id: "mini-fruit-basket", category: "fruit", price: 50, designs: true,
    photos: ["images/products/mini-fruit-basket-1.jpg", "images/products/mini-fruit-basket-2.jpg"],
    occasions: ["getwell", "birthday", "anniversary", "congrats"],
    name: { en: "Mini Fruit Basket", ms: "Bakul Buah Mini" },
    description: {
      en: "A small woven basket of fresh fruit under tulle, topped with flowers and a ribbon.",
      ms: "Bakul anyaman kecil berisi buah-buahan segar berbalut tulle, dihias bunga dan reben."
    },
    inside: {
      en: ["Fresh seasonal fruit (may vary)", "Decorative flowers", "Woven basket, tulle and ribbon"],
      ms: ["Buah-buahan segar bermusim (mungkin berbeza)", "Bunga hiasan", "Bakul anyaman, tulle dan reben"]
    }
  },
  {
    id: "fruit-basket-a", category: "fruit", price: 120,
    photos: ["images/products/fruit-basket-a.jpg"],
    occasions: ["getwell", "raya", "anniversary", "congrats"],
    name: { en: "Fruit Basket A (Large)", ms: "Bakul Buah A (Besar)" },
    description: {
      en: "A large basket with a generous mix of fresh fruit, a bunch of purple flowers and a pink bow.",
      ms: "Bakul besar dengan pelbagai buah-buahan segar, sejambak bunga ungu dan reben merah jambu."
    },
    inside: {
      en: ["Fresh seasonal fruit (may vary)", "Purple decorative flowers", "Large basket, tulle and ribbon"],
      ms: ["Buah-buahan segar bermusim (mungkin berbeza)", "Bunga hiasan ungu", "Bakul besar, tulle dan reben"]
    }
  },
  {
    id: "fruit-basket-b", category: "fruit", price: 80,
    photos: ["images/products/fruit-basket-b.jpg"],
    occasions: ["getwell", "birthday", "congrats"],
    name: { en: "Fruit Basket B (Medium)", ms: "Bakul Buah B (Sederhana)" },
    description: {
      en: "A green basket of fresh fruit with sunflowers and a bright yellow bow.",
      ms: "Bakul hijau berisi buah-buahan segar dengan bunga matahari dan reben kuning terang."
    },
    inside: {
      en: ["Fresh seasonal fruit (may vary)", "Sunflower decoration", "Green basket, tulle and ribbon"],
      ms: ["Buah-buahan segar bermusim (mungkin berbeza)", "Hiasan bunga matahari", "Bakul hijau, tulle dan reben"]
    }
  },
  {
    id: "fruit-basket-c", category: "fruit", price: 80,
    photos: ["images/products/fruit-basket-c.jpg"],
    occasions: ["getwell", "anniversary", "congrats"],
    name: { en: "Fruit Basket C (Medium)", ms: "Bakul Buah C (Sederhana)" },
    description: {
      en: "A purple basket of fresh fruit, including dragon fruit, finished with orchids and a pink ribbon.",
      ms: "Bakul ungu berisi buah-buahan segar termasuk buah naga, dihias bunga orkid dan reben merah jambu."
    },
    inside: {
      en: ["Fresh seasonal fruit (may vary)", "Orchid decoration", "Purple basket, tulle and ribbon"],
      ms: ["Buah-buahan segar bermusim (mungkin berbeza)", "Hiasan bunga orkid", "Bakul ungu, tulle dan reben"]
    }
  },
  {
    id: "fruit-basket-d", category: "fruit", price: 55,
    photos: ["images/products/fruit-basket-d.jpg"],
    occasions: ["getwell", "birthday", "congrats"],
    name: { en: "Fruit Basket D (Mini)", ms: "Bakul Buah D (Mini)" },
    description: {
      en: "A small handled basket of fresh fruit with leafy greens, flowers and a magenta bow.",
      ms: "Bakul kecil bertangkai berisi buah-buahan segar, dedaun hijau, bunga dan reben magenta."
    },
    inside: {
      en: ["Fresh seasonal fruit (may vary)", "Leaves and flowers", "Handled basket, tulle and ribbon"],
      ms: ["Buah-buahan segar bermusim (mungkin berbeza)", "Dedaun dan bunga hiasan", "Bakul bertangkai, tulle dan reben"]
    }
  },

  /* ---------- Chocolate and other bouquets ---------- */
  {
    id: "mix-chocolate-a", category: "bouquet", price: 90,
    photos: ["images/products/mix-chocolate-a.jpg"],
    occasions: ["birthday", "anniversary", "graduation", "congrats"],
    name: { en: "Mix Chocolate Bouquet A", ms: "Bouquet Coklat Campur A" },
    description: {
      en: "A big bouquet of assorted chocolate bars and gold-wrapped pralines in pink and gold.",
      ms: "Bouquet besar berisi pelbagai coklat bar dan praline berbalut emas, dalam warna merah jambu dan emas."
    },
    inside: {
      en: ["Assorted chocolate bars", "Gold-wrapped chocolates", "Pink and gold wrapping", "Ribbon"],
      ms: ["Pelbagai coklat bar", "Coklat berbalut emas", "Balutan merah jambu dan emas", "Reben"]
    }
  },
  {
    id: "mix-chocolate-b", category: "bouquet", price: 48,
    photos: ["images/products/mix-chocolate-b.jpg"],
    occasions: ["birthday", "graduation", "congrats"],
    name: { en: "Mix Chocolate Bouquet B", ms: "Bouquet Coklat Campur B" },
    description: {
      en: "Assorted chocolate bars arranged in purple and silver wrap with a red bow.",
      ms: "Pelbagai coklat bar disusun dalam balutan ungu dan perak dengan reben merah."
    },
    inside: {
      en: ["Assorted chocolate bars", "Purple and silver wrapping", "Ribbon"],
      ms: ["Pelbagai coklat bar", "Balutan ungu dan perak", "Reben"]
    }
  },
  {
    id: "mix-chocolate-c", category: "bouquet", price: 30,
    photos: ["images/products/mix-chocolate-c.jpg"],
    occasions: ["birthday", "anniversary", "congrats"],
    name: { en: "Mix Chocolate Bouquet C", ms: "Bouquet Coklat Campur C" },
    description: {
      en: "A compact chocolate bouquet in red wrap with flowers and a pink ribbon.",
      ms: "Bouquet coklat yang padat dalam balutan merah dengan bunga dan reben merah jambu."
    },
    inside: {
      en: ["Assorted chocolates", "Decorative flowers", "Red wrapping and ribbon"],
      ms: ["Pelbagai coklat", "Bunga hiasan", "Balutan merah dan reben"]
    }
  },
  {
    id: "matahari-a", category: "bouquet", price: 40,
    photos: ["images/products/matahari-a.jpg"],
    occasions: ["birthday", "graduation", "anniversary", "getwell", "congrats"],
    name: { en: "Matahari A Chenille Bouquet", ms: "Bouquet Bunga Chenille Matahari A" },
    description: {
      en: "Handmade sunflowers and daisies twisted from soft chenille wire. They never wilt, so they can be kept for years.",
      ms: "Bunga matahari dan daisi buatan tangan daripada wayar chenille yang lembut. Tidak layu, jadi boleh disimpan bertahun-tahun."
    },
    inside: {
      en: ["Handmade chenille sunflowers and daisies", "White and gold wrapping", "Ribbon"],
      ms: ["Bunga matahari dan daisi chenille buatan tangan", "Balutan putih dan emas", "Reben"]
    }
  },
  {
    id: "mini-stationery-bouquet", category: "bouquet", price: 10,
    photos: ["images/products/mini-stationery-bouquet.jpg"],
    occasions: ["graduation", "birthday", "congrats"],
    name: { en: "Mini Stationery Bouquet", ms: "Bouquet Alat Tulis (Mini)" },
    description: {
      en: "A small bouquet of coloured pens and flowers. A cheerful gift for students and teachers.",
      ms: "Bouquet kecil berisi pen berwarna dan bunga. Hadiah ceria untuk pelajar dan guru."
    },
    inside: {
      en: ["Coloured pens or highlighters", "Decorative flowers", "Wrapping and ribbon"],
      ms: ["Pen berwarna atau penanda", "Bunga hiasan", "Balutan dan reben"]
    }
  }
];

/* PAST ORDERS & REVIEWS (shown on the Home page)
   placeholder: true shows a "placeholder" label. Set it to false (or delete the line)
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
