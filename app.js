/* Q & Q Hadiah — site logic. You normally don't need to edit this file.
   Products, prices, photos, reviews and settings live in products.js. */
{
  const SHOP = window.SHOP, CATS = window.CATEGORIES, OCCS = window.OCCASIONS;
  const PRODUCTS = window.PRODUCTS, REVIEWS = window.REVIEWS || [];

  /* ---------- Text in both languages ---------- */
  const TEXT = {
    en: {
      nav_home: "Home", nav_products: "Products", nav_cart: "Cart",
      switch_label: "Tukar ke Bahasa Melayu",
      hero_title: "Gifts that make them smile",
      hero_sub: "Money bouquets, chocolate bouquets and hampers, delivered around Ipoh.",
      book_now: "Book now", shop: "Shop gifts",
      categories: "Shop by category", reviews_title: "Past orders & reviews", placeholder: "Placeholder",
      price_request: "Price on request", add_to_cart: "Add to cart", added: "Added to cart", view_cart: "View cart",
      in_cart: "In cart: {n}", all: "All", occasion_filter: "Occasion", no_products: "No products for this occasion yet.",
      whats_inside: "What's inside", occasions: "Suitable for", qty: "Quantity", back: "← Back to products",
      cart_title: "Your cart", items_title: "Your items",
      occ_others: "Others", occ_specify: "Please specify (optional)", occ_specify_ph: "e.g. Retirement, farewell", cart_empty: "Your cart is empty.", browse: "Browse products",
      remove: "Remove", describe: "Describe what you want", required: "*Required", err_note: "Please describe what you want for this item.",
      describe_ph: "e.g. colours, cash amount, wording on the ribbon",
      est_total: "Estimated total",
      price_fine: "Final price is confirmed with you on WhatsApp. Delivery fee not included.",
      continue_book: "Continue to booking",
      book_title: "Book your order", your_order: "Your order", edit_cart: "Edit cart",
      add_desc: "+ Add a description",
      your_details: "Your details", f_name: "Your name", f_phone: "Your WhatsApp number",
      f_occasion: "Occasion", choose: "Choose…",
      delivery: "Delivery", f_date: "Delivery date", date_hint: "Earliest date: {d} (we need {n} days' notice)",
      f_rname: "Recipient name", f_rphone: "Recipient phone number", recipient_me: "Recipient is me",
      f_address: "Delivery address (Ipoh only)", address_ph: "House no., street, area, postcode",
      inspo: "Inspo photos (optional)", inspo_hint: "Up to {n} photos of designs you like.", add_photo: "+ Add photo",
      photo_err: "Sorry, that photo couldn't be read. Please try another one.",
      place_order: "Place order", sending: "Sending your order…",
      privacy: "We only use your details to prepare and deliver this order.",
      questions: "Questions first?", wa_us: "WhatsApp us",
      err_required: "Please fill this in.",
      err_phone: "Please enter a valid Malaysian mobile number, e.g. 012-345 6789.",
      err_rphone: "Please enter a valid Malaysian phone number.",
      err_date: "Please choose a date at least {n} days from today.",
      err_send: "Sorry, your order couldn't be sent. Please try again, or",
      err_send_link: "send it on WhatsApp instead",
      done_title: "Order received!", done_no: "Your order number",
      done_text: "We'll WhatsApp you to confirm the price and payment.",
      done_btn: "Get my confirmation on WhatsApp", done_more: "Continue shopping",
      demo_note: "Preview mode: this order was not saved. Add your Google Apps Script link in products.js to receive real orders.",
      delivery_only: "Delivery only · No self-collection", whatsapp_us: "WhatsApp us",
      wa_after: "Hi {shop}, I just placed order no. {no} on your website. My name is {name}.",
      wa_hello: "Hi {shop}, I would like to place an order:",
      wa_order: "ORDER", wa_details: "DETAILS", wa_name: "Name", wa_wa: "WhatsApp", wa_occasion: "Occasion",
      wa_date: "Delivery date", wa_rname: "Recipient", wa_rphone: "Recipient phone", wa_address: "Address",
      wa_total: "Estimated total", wa_photos: "I will send my inspo photos in this chat."
    },
    ms: {
      nav_home: "Utama", nav_products: "Produk", nav_cart: "Troli",
      switch_label: "Switch to English",
      hero_title: "Hadiah yang buat mereka tersenyum",
      hero_sub: "Bouquet duit, bouquet coklat dan hamper, dihantar di sekitar Ipoh.",
      book_now: "Tempah sekarang", shop: "Lihat hadiah",
      categories: "Pilih kategori", reviews_title: "Tempahan lepas & ulasan", placeholder: "Contoh sementara",
      price_request: "Harga atas permintaan", add_to_cart: "Tambah ke troli", added: "Ditambah ke troli", view_cart: "Lihat troli",
      in_cart: "Dalam troli: {n}", all: "Semua", occasion_filter: "Acara", no_products: "Belum ada produk untuk acara ini.",
      whats_inside: "Kandungan", occasions: "Sesuai untuk", qty: "Kuantiti", back: "← Kembali ke produk",
      cart_title: "Troli anda", items_title: "Item anda",
      occ_others: "Lain-lain", occ_specify: "Nyatakan (pilihan)", occ_specify_ph: "cth. Persaraan, perpisahan", cart_empty: "Troli anda kosong.", browse: "Lihat produk",
      remove: "Buang", describe: "Terangkan apa yang anda mahu", required: "*Wajib", err_note: "Sila terangkan apa yang anda mahu untuk item ini.",
      describe_ph: "cth. warna, jumlah duit, tulisan pada reben",
      est_total: "Anggaran jumlah",
      price_fine: "Harga akhir akan disahkan di WhatsApp. Tidak termasuk caj penghantaran.",
      continue_book: "Teruskan ke tempahan",
      book_title: "Tempah pesanan anda", your_order: "Pesanan anda", edit_cart: "Ubah troli",
      add_desc: "+ Tambah penerangan",
      your_details: "Butiran anda", f_name: "Nama anda", f_phone: "Nombor WhatsApp anda",
      f_occasion: "Acara", choose: "Pilih…",
      delivery: "Penghantaran", f_date: "Tarikh penghantaran", date_hint: "Tarikh paling awal: {d} (perlu notis {n} hari)",
      f_rname: "Nama penerima", f_rphone: "Nombor telefon penerima", recipient_me: "Penerima ialah saya",
      f_address: "Alamat penghantaran (Ipoh sahaja)", address_ph: "No. rumah, jalan, taman, poskod",
      inspo: "Gambar inspirasi (pilihan)", inspo_hint: "Sehingga {n} gambar rekaan yang anda suka.", add_photo: "+ Tambah gambar",
      photo_err: "Maaf, gambar itu tidak dapat dibaca. Sila cuba gambar lain.",
      place_order: "Hantar tempahan", sending: "Sedang menghantar tempahan…",
      privacy: "Butiran anda hanya digunakan untuk menyediakan dan menghantar tempahan ini.",
      questions: "Ada soalan dahulu?", wa_us: "WhatsApp kami",
      err_required: "Sila isi ruangan ini.",
      err_phone: "Sila masukkan nombor telefon bimbit Malaysia yang sah, cth. 012-345 6789.",
      err_rphone: "Sila masukkan nombor telefon Malaysia yang sah.",
      err_date: "Sila pilih tarikh sekurang-kurangnya {n} hari dari hari ini.",
      err_send: "Maaf, tempahan anda tidak dapat dihantar. Sila cuba lagi, atau",
      err_send_link: "hantar melalui WhatsApp",
      done_title: "Tempahan diterima!", done_no: "Nombor tempahan anda",
      done_text: "Kami akan WhatsApp anda untuk mengesahkan harga dan bayaran.",
      done_btn: "Dapatkan pengesahan di WhatsApp", done_more: "Sambung membeli",
      demo_note: "Mod pratonton: tempahan ini tidak disimpan. Masukkan pautan Google Apps Script dalam products.js untuk menerima tempahan sebenar.",
      delivery_only: "Penghantaran sahaja · Tiada ambil sendiri", whatsapp_us: "WhatsApp kami",
      wa_after: "Hai {shop}, saya baru membuat tempahan no. {no} di laman web anda. Nama saya {name}.",
      wa_hello: "Hai {shop}, saya ingin membuat tempahan:",
      wa_order: "TEMPAHAN", wa_details: "BUTIRAN", wa_name: "Nama", wa_wa: "WhatsApp", wa_occasion: "Acara",
      wa_date: "Tarikh penghantaran", wa_rname: "Penerima", wa_rphone: "Telefon penerima", wa_address: "Alamat",
      wa_total: "Anggaran jumlah", wa_photos: "Saya akan hantar gambar inspirasi dalam chat ini."
    }
  };

  /* ---------- Helpers ---------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  let lang = store.get("qnq_lang", "en");
  if (!TEXT[lang]) lang = "en";

  const t = (k, vars) => {
    let s = TEXT[lang][k] ?? TEXT.en[k] ?? k;
    if (vars) for (const v in vars) s = s.split("{" + v + "}").join(vars[v]);
    return s;
  };
  const L = (o, lg) => (o == null ? "" : typeof o === "string" ? o : (o[lg || lang] ?? o.en ?? ""));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const byId = id => PRODUCTS.find(p => p.id === id);
  const catName = id => L((CATS.find(c => c.id === id) || {}).name);
  const occName = (id, lg) => L((OCCS.find(o => o.id === id) || {}).name, lg);
  /* Occasion for the order, including the "Others" text if given */
  const occText = lg => form.occasion === "others"
    ? TEXT[lg || lang].occ_others + ((form.occother || "").trim() ? ": " + form.occother.trim() : "")
    : occName(form.occasion, lg);
  const hasPrice = p => typeof p.price === "number";
  const rm = n => "RM " + (Number.isInteger(n) ? n : n.toFixed(2));
  const priceText = p => (hasPrice(p) ? rm(p.price) : t("price_request"));
  const priceHtml = p => `${esc(priceText(p))}${p.priceNote ? `<small>${esc(L(p.priceNote))}</small>` : ""}`;
  const $ = s => document.querySelector(s);
  const app = $("#app");
  const waLink = text => "https://wa.me/" + SHOP.whatsapp + (text ? "?text=" + encodeURIComponent(text) : "");

  /* Dates use the customer's local day, never UTC */
  const pad = n => String(n).padStart(2, "0");
  const isoDate = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parseDate = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const earliest = () => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + SHOP.minNoticeDays); return d; };
  const niceDate = (d, lg) => d.toLocaleDateString((lg || lang) === "ms" ? "ms-MY" : "en-MY", { weekday: "short", day: "numeric", month: "short", year: "numeric" });

  /* Malaysian numbers: mobile 01x… ; any number 0x… ; spaces, dashes and +60 allowed */
  const cleanPhone = s => s.replace(/[\s\-().]/g, "");
  const isMobile = s => /^(\+?6?0)1\d{8,9}$/.test(cleanPhone(s));
  const isPhone = s => /^(\+?6?0)\d{8,10}$/.test(cleanPhone(s));

  /* ---------- Cart (saved on the customer's phone only) ---------- */
  let cart = store.get("qnq_cart", []);
  if (!Array.isArray(cart)) cart = [];
  cart = cart.filter(i => i && byId(i.id) && i.qty > 0).map(i => ({ id: i.id, qty: Math.floor(i.qty), note: i.note || "" }));
  const saveCart = () => { store.set("qnq_cart", cart); updateBadge(); };
  const cartCount = () => cart.reduce((n, i) => n + i.qty, 0);
  const qtyOf = id => (cart.find(i => i.id === id) || {}).qty || 0;
  const cartTotal = () => cart.reduce((s, i) => s + (hasPrice(byId(i.id)) ? byId(i.id).price * i.qty : 0), 0);
  const allPriced = () => cart.every(i => hasPrice(byId(i.id)));
  const addToCart = (id, qty, quiet) => {
    qty = Math.max(1, Math.floor(qty) || 1);
    const row = cart.find(i => i.id === id);
    if (row) row.qty += qty; else cart.push({ id, qty, note: "" });
    saveCart();
    if (!quiet) toast(id, qty);
  };
  const setQty = (id, qty) => { const r = cart.find(i => i.id === id); if (r) { r.qty = Math.max(1, Math.floor(qty) || 1); saveCart(); } };

  /* Booking form values kept while the customer moves around (photos are kept in memory only) */
  let form = store.get("qnq_form", {});
  if (typeof form !== "object" || !form) form = {};
  let photos = [];          // [{ data: "data:image/jpeg;base64,..." }]
  let occFilter = "all";
  let done = null;          // { no, name, demo } after a successful order
  let sending = false, sendError = false, bookShownAt = Date.now();

  /* ---------- Small UI bits ---------- */
  let toastTimer;
  function toast(id, qty) {
    const el = $("#toast");
    el.innerHTML = `<span><b>${t("added")}</b>${esc(L(byId(id).name))} × ${qty}</span><a href="#cart">${t("view_cart")}</a>`;
    el.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove("show"), 3000);
  }
  function hideToast() { clearTimeout(toastTimer); $("#toast").classList.remove("show"); }
  function updateBadge() {
    const b = $("#cartCount"), n = cartCount();
    b.textContent = n > 999 ? "999+" : n; b.hidden = n === 0;
  }
  const card = p => {
    const n = qtyOf(p.id);
    return `<article class="card">
      <a href="#product-${esc(p.id)}" class="card-img"><img src="${esc(p.photos[0])}" alt="${esc(L(p.name))}" loading="lazy">
        ${n ? `<span class="in-cart">${t("in_cart", { n })}</span>` : ""}</a>
      <a href="#product-${esc(p.id)}" class="card-title">${esc(L(p.name))}</a>
      <p class="price">${priceHtml(p)}</p>
      <button class="btn btn-line btn-sm" type="button" data-add="${esc(p.id)}">${t("add_to_cart")}</button>
    </article>`;
  };
  const stepper = (val, attrs) => `
    <div class="qty">
      <button type="button" data-step="-1" ${attrs} aria-label="−1">−</button>
      <input type="number" inputmode="numeric" min="1" value="${val}" ${attrs} aria-label="${t("qty")}">
      <button type="button" data-step="1" ${attrs} aria-label="+1">+</button>
    </div>`;
  const totalRow = () => `<div class="total"><span>${t("est_total")}</span><span>${rm(cartTotal())}${allPriced() ? "" : "+"}</span></div>`;

  /* ---------- Home ---------- */
  const heroImgs = () => (SHOP.heroImages && SHOP.heroImages.length ? SHOP.heroImages : CATS.map(c => c.image));
  let slideIdx = 0, slideTimer = null;
  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function showSlide(i) {
    const imgs = document.querySelectorAll("#slides img"), dots = document.querySelectorAll("[data-slide]");
    if (!imgs.length) return;
    slideIdx = (i + imgs.length) % imgs.length;
    imgs.forEach((im, k) => im.classList.toggle("on", k === slideIdx));
    dots.forEach((d, k) => d.classList.toggle("on", k === slideIdx));
  }
  function startSlides() {
    clearInterval(slideTimer);
    if (reduceMotion || heroImgs().length < 2) return;
    slideTimer = setInterval(() => showSlide(slideIdx + 1), 4000);
  }
  function setupSlides() {
    slideIdx = 0; startSlides();
    const el = $("#slides");
    if (!el) return;
    let x0 = null;
    el.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
    el.addEventListener("touchend", e => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) { showSlide(slideIdx + (dx < 0 ? 1 : -1)); startSlides(); }
    });
  }

  function renderHome() {
    app.innerHTML = `
      <section class="hero">
        <div class="wrap hero-in">
          <div>
            <div class="slides" id="slides">${heroImgs().map((src, i) => `<img src="${esc(src)}" alt="" class="${i === 0 ? "on" : ""}">`).join("")}</div>
            ${heroImgs().length > 1 ? `<div class="dots">${heroImgs().map((_, i) => `<button type="button" data-slide="${i}" class="${i === 0 ? "on" : ""}" aria-label="Photo ${i + 1}"></button>`).join("")}</div>` : ""}
          </div>
          <div class="hero-text">
            <h1>${t("hero_title")}</h1>
            <p>${t("hero_sub")}</p>
            <div class="hero-btns">
              <a href="#products" class="btn btn-light">${t("shop")}</a>
            </div>
          </div>
        </div>
      </section>

      <section class="sec wrap">
        <div class="sec-head"><h2>${t("categories")}</h2></div>
        <div class="tiles">${CATS.map(c => `
          <a class="tile" href="#products-${esc(c.id)}"><img src="${esc(c.image)}" alt="" loading="lazy"><b>${esc(L(c.name))}</b></a>`).join("")}
        </div>
      </section>

      <section class="sec wrap">
        <div class="sec-head"><h2>${t("reviews_title")}</h2></div>
        <div class="swipe">${REVIEWS.map(r => `
          <article class="review">
            <img src="${esc(r.photo)}" alt="${esc(L(r.event))}" loading="lazy">
            <div>
              ${r.placeholder ? `<span class="ph">${t("placeholder")}</span>` : ""}
              <p>“${esc(L(r.text))}”</p>
              <small>${esc(r.name)} · ${esc(L(r.event))}</small>
            </div>
          </article>`).join("")}
        </div>
      </section>`;
    setupSlides();
  }

  /* ---------- Products ---------- */
  function renderProducts(cat) {
    if (!CATS.some(c => c.id === cat)) cat = "all";
    const list = PRODUCTS.filter(p => (cat === "all" || p.category === cat) && (occFilter === "all" || p.occasions.includes(occFilter)));
    app.innerHTML = `
      <section class="wrap page">
        <h1>${t("nav_products")}</h1>
        <nav class="tabs" aria-label="Categories">
          <a href="#products" class="${cat === "all" ? "on" : ""}">${t("all")}</a>
          ${CATS.map(c => `<a href="#products-${esc(c.id)}" class="${c.id === cat ? "on" : ""}">${esc(L(c.name))}</a>`).join("")}
        </nav>
        <p class="label">${t("occasion_filter")}</p>
        <div class="chips" role="group" aria-label="${t("occasion_filter")}">
          <button type="button" class="chip ${occFilter === "all" ? "on" : ""}" data-occ="all" aria-pressed="${occFilter === "all"}">${t("all")}</button>
          ${OCCS.map(o => `<button type="button" class="chip ${o.id === occFilter ? "on" : ""}" data-occ="${esc(o.id)}" aria-pressed="${o.id === occFilter}">${esc(L(o.name))}</button>`).join("")}
        </div>
        <div class="grid">${list.map(card).join("") || `<p class="empty">${t("no_products")}</p>`}</div>
      </section>`;
  }

  function renderProduct(id) {
    const p = byId(id);
    if (!p) { location.hash = "products"; return; }
    const n = qtyOf(p.id);
    app.innerHTML = `
      <section class="wrap page">
        <a href="#products-${esc(p.category)}" class="back">${t("back")}</a>
        <div class="detail">
          <div>
            <div class="gallery" id="gallery">${p.photos.map((src, i) => `<img src="${esc(src)}" alt="${esc(L(p.name))} ${i + 1}">`).join("")}</div>
            ${p.photos.length > 1 ? `<div class="dots">${p.photos.map((_, i) => `<button type="button" data-photo="${i}" aria-label="Photo ${i + 1}"></button>`).join("")}</div>` : ""}
          </div>
          <div>
            <p class="label">${esc(catName(p.category))}</p>
            <h1>${esc(L(p.name))}</h1>
            <p class="price">${priceHtml(p)}</p>
            <p>${esc(L(p.description))}</p>
            <h3>${t("whats_inside")}</h3>
            <ul>${(p.inside ? L(p.inside) : []).map(x => `<li>${esc(x)}</li>`).join("")}</ul>
            <h3>${t("occasions")}</h3>
            <div class="tags">${p.occasions.map(o => `<span>${esc(occName(o))}</span>`).join("")}</div>
            <div class="buy">
              ${stepper(1, "data-detail-qty")}
              <button type="button" class="btn btn-line" data-add-detail="${esc(p.id)}">${t("add_to_cart")}</button>
              <button type="button" class="btn btn-book" data-book-detail="${esc(p.id)}">${t("book_now")}</button>
            </div>
            ${n ? `<p class="note-in-cart" id="inCartNote">${t("in_cart", { n })} · <a href="#cart">${t("view_cart")}</a></p>` : ""}
          </div>
        </div>
      </section>`;
  }

  /* ---------- Cart + booking (one page) ---------- */
  function field(name, label, input, errKey) {
    return `<div class="field" data-field="${name}">
      <label for="f-${name}">${label}</label>${input}
      <p class="err">${t(errKey || "err_required")}</p></div>`;
  }
  const v = k => esc(form[k] || "");
  const req = label => `${label} <span class="req">${t("required")}</span>`;
  const checkIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg>`;

  function renderCart() {
    if (done) {
      const msg = t("wa_after", { shop: SHOP.name, no: done.no, name: done.name });
      app.innerHTML = `<section class="wrap page narrow"><div class="done">
        <div class="done-mark">${checkIcon}</div>
        <h1>${t("done_title")}</h1>
        <p class="muted" style="margin:0">${t("done_no")}</p>
        <div class="order-no">${esc(done.no)}</div>
        <p>${t("done_text")}</p>
        <a class="btn" href="${esc(waLink(msg))}" target="_blank" rel="noopener">${t("done_btn")}</a>
        <p style="margin-top:14px"><a href="#products" class="link">${t("done_more")}</a></p>
        ${done.demo ? `<p class="demo">${t("demo_note")}</p>` : ""}
      </div></section>`;
      return;
    }
    if (!cart.length) {
      app.innerHTML = `<section class="wrap page narrow"><h1>${t("cart_title")}</h1>
        <div class="empty-box"><p>${t("cart_empty")}</p><a href="#products" class="btn">${t("browse")}</a></div></section>`;
      return;
    }
    const min = earliest(), me = !!form.me, other = form.occasion === "others";
    app.innerHTML = `
      <section class="wrap page narrow">
        <h1>${t("cart_title")}</h1>

        <h2 style="margin-top:18px">${t("items_title")}</h2>
        ${cart.map(i => {
          const p = byId(i.id);
          return `<div class="item" data-item="${esc(p.id)}">
            <a href="#product-${esc(p.id)}"><img src="${esc(p.photos[0])}" alt=""></a>
            <div>
              <span class="item-name">${esc(L(p.name))}</span>
              <span class="price">${priceHtml(p)}</span>
              <div class="item-row">${stepper(i.qty, `data-cart="${esc(p.id)}"`)}
                <span class="item-sub">${hasPrice(p) ? rm(p.price * i.qty) : ""}</span></div>
              <button type="button" class="rm" data-remove="${esc(p.id)}">${t("remove")}</button>
            </div>
            <label for="note-${esc(p.id)}" style="grid-column:1/-1;font-size:14px;font-weight:500;margin-bottom:-8px">${t("describe")} <span class="req">${t("required")}</span></label>
            <textarea id="note-${esc(p.id)}" data-note="${esc(p.id)}" maxlength="500" placeholder="${t("describe_ph")}" required>${esc(i.note)}</textarea>
            <p class="err">${t("err_note")}</p>
          </div>`;
        }).join("")}
        ${totalRow()}
        <p class="fine">${t("price_fine")}</p>

        <form id="orderForm" novalidate>
          <div class="block" id="details"><fieldset>
            <legend>${t("your_details")}</legend>
            ${field("name", req(t("f_name")), `<input id="f-name" name="name" autocomplete="name" maxlength="80" value="${v("name")}" required>`)}
            ${field("phone", req(t("f_phone")), `<input id="f-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" maxlength="20" placeholder="012-345 6789" value="${v("phone")}" required>`, "err_phone")}
            ${field("occasion", t("f_occasion"), `<select id="f-occasion" name="occasion" required>
                <option value="">${t("choose")}</option>
                ${OCCS.map(o => `<option value="${esc(o.id)}" ${form.occasion === o.id ? "selected" : ""}>${esc(L(o.name))}</option>`).join("")}
                <option value="others" ${other ? "selected" : ""}>${t("occ_others")}</option>
              </select>`)}
            <div class="field" id="occOtherBox" ${other ? "" : "hidden"}>
              <label for="f-occother">${t("occ_specify")}</label>
              <input id="f-occother" name="occother" maxlength="60" placeholder="${t("occ_specify_ph")}" value="${v("occother")}">
            </div>
          </fieldset></div>

          <div class="block"><fieldset>
            <legend>${t("delivery")}</legend>
            ${field("date", t("f_date"), `<input id="f-date" name="date" type="date" min="${isoDate(min)}" value="${v("date")}" required>
              <p class="hint">${t("date_hint", { d: niceDate(min), n: SHOP.minNoticeDays })}</p>`, "err_date")}
            <label class="check"><input type="checkbox" id="f-me" name="me" ${me ? "checked" : ""}> ${t("recipient_me")}</label>
            ${field("rname", req(t("f_rname")), `<input id="f-rname" name="rname" autocomplete="off" maxlength="80" value="${me ? v("name") : v("rname")}" ${me ? "readonly" : ""} required>`)}
            ${field("rphone", req(t("f_rphone")), `<input id="f-rphone" name="rphone" type="tel" inputmode="tel" autocomplete="off" maxlength="20" value="${me ? v("phone") : v("rphone")}" ${me ? "readonly" : ""} required>`, "err_rphone")}
            ${field("address", t("f_address"), `<textarea id="f-address" name="address" autocomplete="street-address" maxlength="400" placeholder="${t("address_ph")}" required>${v("address")}</textarea>`)}
          </fieldset></div>

          <div class="block"><fieldset>
            <legend>${t("inspo")}</legend>
            <p class="hint" style="margin:-6px 0 12px">${t("inspo_hint", { n: SHOP.maxInspoPhotos })}</p>
            <div class="upload" id="upload">${photosHtml()}</div>
          </fieldset></div>

          <div class="hp" aria-hidden="true"><label>Website <input name="website" tabindex="-1" autocomplete="off"></label></div>

          <div id="formErr" style="margin-top:22px"></div>
          <button class="btn btn-block" id="placeBtn" type="submit">${t("place_order")}</button>
          <p class="privacy">${t("privacy")}</p>
          <p class="privacy">${t("questions")} <a href="${esc(waLink(""))}" target="_blank" rel="noopener">${t("wa_us")}</a></p>
        </form>
      </section>`;
    if (sendError) showSendError();
  }

  function photosHtml() {
    return photos.map((ph, i) => `<div class="thumb"><img src="${ph.data}" alt="Inspo ${i + 1}"><button type="button" data-unphoto="${i}" aria-label="Remove photo ${i + 1}">×</button></div>`).join("")
      + (photos.length < SHOP.maxInspoPhotos ? `<label class="add-photo">${t("add_photo")}<input type="file" id="photoInput" accept="image/*" multiple></label>` : "");
  }

  /* Shrink photos on the phone before sending (max 1400px, JPEG) so uploads are quick */
  function shrink(file) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file), img = new Image();
      img.onload = () => {
        const k = Math.min(1, 1400 / Math.max(img.naturalWidth, img.naturalHeight));
        const c = document.createElement("canvas");
        c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        resolve(c.toDataURL("image/jpeg", 0.8));
      };
      img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("bad image")); };
      img.src = url;
    });
  }

  function readForm() {
    const f = $("#orderForm");
    if (!f) return;
    for (const k of ["name", "phone", "occasion", "occother", "date", "rname", "rphone", "address"]) form[k] = f.elements[k].value;
    form.me = f.elements.me.checked;
    if (form.me) { form.rname = form.name; form.rphone = form.phone; }
    store.set("qnq_form", form);
  }

  function validate() {
    const f = $("#orderForm"), bad = [];
    // every item needs a description
    cart.forEach(i => {
      const box = app.querySelector(`[data-item="${i.id}"]`), ok = i.note.trim() !== "";
      if (box) { box.classList.toggle("bad", !ok); if (!ok) bad.push(box.querySelector("textarea")); }
    });
    const check = (k, ok, msgKey) => {
      const box = f.querySelector(`[data-field="${k}"]`);
      box.classList.toggle("bad", !ok);
      box.querySelector(".err").textContent = t(msgKey, { n: SHOP.minNoticeDays });
      if (!ok) bad.push(f.elements[k]);
    };
    const has = k => (form[k] || "").trim() !== "";
    check("name", has("name"), "err_required");
    check("phone", has("phone") && isMobile(form.phone), has("phone") ? "err_phone" : "err_required");
    check("occasion", has("occasion"), "err_required");
    check("date", has("date") && parseDate(form.date) >= earliest(), has("date") ? "err_date" : "err_required");
    check("rname", has("rname"), "err_required");
    check("rphone", has("rphone") && isPhone(form.rphone), has("rphone") ? "err_rphone" : "err_required");
    check("address", has("address"), "err_required");
    return bad[0];
  }

  /* The whole order as a WhatsApp message (used only as a backup if sending fails) */
  function orderText() {
    const lines = [t("wa_hello", { shop: SHOP.name }), "", "*" + t("wa_order") + "*"];
    cart.forEach((i, n) => {
      lines.push(`${n + 1}. ${L(byId(i.id).name)} × ${i.qty}`);
      if (i.note) lines.push(`   – ${i.note}`);
    });
    lines.push(`${t("wa_total")}: ${rm(cartTotal())}${allPriced() ? "" : "+"}`, "", "*" + t("wa_details") + "*",
      `${t("wa_name")}: ${form.name.trim()}`, `${t("wa_wa")}: ${form.phone.trim()}`,
      `${t("wa_occasion")}: ${occText()}`, `${t("wa_date")}: ${niceDate(parseDate(form.date))}`,
      `${t("wa_rname")}: ${form.rname.trim()}`, `${t("wa_rphone")}: ${form.rphone.trim()}`,
      `${t("wa_address")}: ${form.address.trim()}`);
    if (photos.length) lines.push("", t("wa_photos"));
    return lines.join("\n");
  }

  function showSendError() {
    const box = $("#formErr");
    if (box) box.innerHTML = `<p class="form-err">${t("err_send")} <a href="${esc(waLink(orderText()))}" target="_blank" rel="noopener">${t("err_send_link")}</a>.</p>`;
  }

  async function placeOrder() {
    if (sending) return;
    readForm();
    const firstBad = validate();
    if (firstBad) { firstBad.scrollIntoView({ behavior: "smooth", block: "center" }); firstBad.focus({ preventScroll: true }); return; }

    const f = $("#orderForm"), btn = $("#placeBtn");
    const payload = {
      website: f.elements.website.value,                       // spam trap: real people leave this empty
      elapsedMs: Date.now() - bookShownAt,
      lang,
      name: form.name.trim(), phone: form.phone.trim(),
      occasion: occText("en"),
      deliveryDate: form.date,
      recipientName: form.rname.trim(), recipientPhone: form.rphone.trim(),
      address: form.address.trim(),
      items: cart.map(i => { const p = byId(i.id); return { id: p.id, name: L(p.name, "en"), qty: i.qty, price: hasPrice(p) ? p.price : null, note: i.note.trim() }; }),
      estimatedTotal: cartTotal(),
      photos: photos.map((ph, i) => ({ name: `inspo-${i + 1}.jpg`, data: ph.data.split(",")[1] }))
    };

    sending = true; sendError = false;
    btn.disabled = true; btn.textContent = t("sending");
    $("#formErr").innerHTML = "";
    try {
      let orderNo, demo = false;
      if (!SHOP.orderEndpoint) {
        await new Promise(r => setTimeout(r, 700));
        orderNo = "QNQ-DEMO"; demo = true;
      } else {
        const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 60000);
        // text/plain keeps this a "simple" request that Google Apps Script accepts
        const res = await fetch(SHOP.orderEndpoint, { method: "POST", body: JSON.stringify(payload), signal: ctl.signal });
        clearTimeout(timer);
        const out = await res.json();
        if (!out.ok) throw new Error(out.error || "failed");
        orderNo = out.orderNo;
      }
      done = { no: orderNo, name: form.name.trim(), demo };
      cart = []; photos = []; saveCart();
      const keepLang = store.get("qnq_lang", "en");
      form = {}; store.set("qnq_form", form); store.set("qnq_lang", keepLang);
      sending = false;
      renderCart(); window.scrollTo(0, 0);
    } catch (err) {
      sending = false; sendError = true;
      btn.disabled = false; btn.textContent = t("place_order");
      showSendError();
      $("#formErr").scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  /* ---------- Events ---------- */
  app.addEventListener("click", e => {
    const el = e.target.closest("button, a");
    if (!el) return;

    if (el.dataset.add) { addToCart(el.dataset.add, 1); rerender(); return; }

    if (el.dataset.addDetail || el.dataset.bookDetail) {
      const q = app.querySelector("input[data-detail-qty]");
      const id = el.dataset.addDetail || el.dataset.bookDetail;
      addToCart(id, q ? Number(q.value) : 1, !!el.dataset.bookDetail);
      if (el.dataset.bookDetail) { done = null; location.hash = "book"; return; }
      rerender(); return;
    }

    if (el.dataset.occ) { occFilter = el.dataset.occ; rerender(); return; }

    if (el.dataset.step) {
      const input = el.parentElement.querySelector("input");
      const nv = Math.max(1, (Number(input.value) || 1) + Number(el.dataset.step));
      input.value = nv;
      if (el.dataset.cart) { setQty(el.dataset.cart, nv); rerender(); }
      return;
    }

    if (el.dataset.remove) { cart = cart.filter(i => i.id !== el.dataset.remove); saveCart(); rerender(); return; }

    if (el.dataset.slide) { showSlide(Number(el.dataset.slide)); startSlides(); return; }

    if (el.dataset.photo) { $("#gallery").children[Number(el.dataset.photo)].scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" }); return; }

    if (el.dataset.unphoto) { photos.splice(Number(el.dataset.unphoto), 1); $("#upload").innerHTML = photosHtml(); return; }
  });

  app.addEventListener("change", async e => {
    const el = e.target;
    if (el.matches("input[data-cart]")) { setQty(el.dataset.cart, Number(el.value)); rerender(); return; }
    if (el.matches("input[data-detail-qty]")) { el.value = Math.max(1, Math.floor(Number(el.value)) || 1); return; }
    if (el.id === "f-occasion") { const box = $("#occOtherBox"); if (box) box.hidden = el.value !== "others"; return; }
    if (el.id === "f-me") { readForm(); if (!form.me) { form.rname = ""; form.rphone = ""; store.set("qnq_form", form); } rerender(); return; }
    if (el.id === "photoInput") {
      const files = [...el.files].slice(0, SHOP.maxInspoPhotos - photos.length);
      for (const file of files) {
        try { photos.push({ data: await shrink(file) }); }
        catch (err) { const box = $("#formErr"); if (box) box.innerHTML = `<p class="form-err">${t("photo_err")}</p>`; }
      }
      const up = $("#upload"); if (up) up.innerHTML = photosHtml();
    }
  });

  app.addEventListener("input", e => {
    const el = e.target;
    if (el.dataset.note) {
      const row = cart.find(i => i.id === el.dataset.note);
      if (row) { row.note = el.value; store.set("qnq_cart", cart); }
      const box = el.closest(".item"); if (box) box.classList.remove("bad");
      return;
    }
    if (!el.closest("#orderForm")) return;
    readForm();
    if (form.me && (el.name === "name" || el.name === "phone")) { $("#f-rname").value = form.name; $("#f-rphone").value = form.phone; }
    const box = el.closest(".field");
    if (box) box.classList.remove("bad");
  });

  app.addEventListener("submit", e => { e.preventDefault(); placeOrder(); });

  $("#langBtn").addEventListener("click", () => {
    readForm();
    lang = lang === "en" ? "ms" : "en";
    store.set("qnq_lang", lang);
    render(false);
  });

  /* ---------- Routing (#home, #products, #products-money, #product-id, #cart)
     #book opens the cart page scrolled to the delivery details ---------- */
  function currentRoute() {
    const h = location.hash.slice(1);
    if (h.startsWith("product-")) return { page: "product", arg: h.slice(8) };
    if (h.startsWith("products-")) return { page: "products", arg: h.slice(9) };
    if (h === "products" || h === "cart") return { page: h };
    if (h === "book") return { page: "cart", details: true };
    return { page: "home" };
  }

  /* Re-draw the current page, keeping the scroll position */
  function rerender() { const y = window.scrollY; readForm(); render(false); window.scrollTo(0, y); }

  function render(scroll) {
    const r = currentRoute();
    document.documentElement.lang = lang === "ms" ? "ms" : "en";
    document.querySelectorAll("[data-t]").forEach(el => { el.textContent = t(el.dataset.t); });
    document.querySelectorAll("[data-nav]").forEach(el => {
      const on = el.dataset.nav === r.page || (el.dataset.nav === "products" && r.page === "product");
      el.classList.toggle("on", on);
      if (on) el.setAttribute("aria-current", "page"); else el.removeAttribute("aria-current");
    });
    const lb = $("#langBtn");
    lb.textContent = lang === "en" ? "BM" : "EN";
    lb.setAttribute("aria-label", t("switch_label"));
    $("#footArea").textContent = SHOP.area;
    const fw = $("#footWa");
    fw.textContent = SHOP.whatsappDisplay; fw.href = waLink("");

    clearInterval(slideTimer);
    if (r.page === "products") renderProducts(r.arg);
    else if (r.page === "product") renderProduct(r.arg);
    else if (r.page === "cart") renderCart();
    else renderHome();
    updateBadge();
    if (scroll) {
      const d = r.details && $("#details");
      if (d) d.scrollIntoView({ block: "start" }); else window.scrollTo(0, 0);
    }
  }

  window.addEventListener("hashchange", () => {
    hideToast();
    if (currentRoute().page !== "cart") { done = null; sendError = false; }
    bookShownAt = Date.now();
    render(true);
  });
  render(false);
}
