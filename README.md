# Q & Q Hadiah website

How it works: customers add gifts to the **Cart**. On that same page they add a description for each item, fill in the delivery details, pick the occasion (or "Others" with an optional note), add up to 3 inspo photos, and press **Place order**. The order is then:

1. given an order number (QNQ-0001, QNQ-0002, …)
2. saved as a neat row in your **Google Sheet**, with inspo photos in a **Google Drive** folder
3. sent to you as a **WhatsApp alert** (free, through CallMeBot)

The customer sees their order number and a button to message you on WhatsApp. You then confirm the price and payment with them as usual.

## Files

| File | What it is | Do you edit it? |
|---|---|---|
| `products.js` | Settings, products, prices, occasions, reviews | **Yes. This is the main file you'll edit.** |
| `images/` | Product, banner and review photos | Yes |
| `google-apps-script/Code.gs` | The order receiver that lives in your Google Sheet | Copy and paste once (part 2) |
| `index.html`, `styles.css`, `app.js` | Page frame, look, and how the site works (including all BM/EN wording in `app.js`) | Rarely |

---

## 1. Put the site online for free (GitHub Pages)

1. Create a free account at github.com.
2. Click **+**, then **New repository**. Name it `qnq-hadiah`, choose **Public**, and click **Create repository**.
3. Click **uploading an existing file**. Drag in **everything inside** the `qnq-hadiah` folder, including the `images` and `google-apps-script` folders. Click **Commit changes**.
4. Go to **Settings**, then **Pages**. Under "Branch", choose `main` and `/ (root)`, then click **Save**.
5. After 1–2 minutes, your address appears at the top, e.g. `https://YOURNAME.github.io/qnq-hadiah/`.

Until you finish part 2, the site is in **preview mode**. Orders show "QNQ-DEMO" and are not saved.

## 2. Receive orders in Google Sheets (about 10 minutes, once)

**A. Create the sheet and paste the script**
1. Go to sheets.google.com and create a blank sheet named **QnQ Hadiah Orders**.
2. In the sheet, click **Extensions**, then **Apps Script**.
3. Delete everything in the editor. Open `google-apps-script/Code.gs`, copy all of it, paste it in, and press 💾 Save.
4. Click ⚙️ **Project Settings** (on the left). Set **Time zone** to *(GMT+08:00) Kuala Lumpur*.

**B. Run setup once**
1. Back in the editor (`< >` on the left), choose **setup** from the function dropdown at the top, then press **Run**.
2. Google asks for permission. Choose your account, then **Advanced**, then **Go to … (unsafe)**, then **Allow**. "Unsafe" only means Google hasn't reviewed your own script.
3. Your sheet now has two tabs, **Orders** and **Order items**, and Drive has a folder called **QnQ Hadiah inspo photos**.

**C. Publish it as a web app**
1. Click **Deploy**, then **New deployment**, then the ⚙️ next to "Select type", then **Web app**.
2. Set **Execute as: Me** and **Who has access: Anyone**. Click **Deploy**.
3. Copy the **Web app URL** (it ends in `/exec`).
4. In GitHub, open `products.js`, click ✏️, and paste the URL between the quotes:
   `orderEndpoint: "https://script.google.com/macros/s/……/exec"`
   Then click **Commit changes**.

**If you change `Code.gs` later:** click **Deploy**, then **Manage deployments**, then ✏️, then **Version: New version**, then **Deploy**. Doing it this way keeps the same URL.

## 3. Turn on the WhatsApp alert (CallMeBot, free)

1. Go to **callmebot.com**, open the **WhatsApp** page, and follow the steps to activate. You save their number in your contacts and send them the activation message from your WhatsApp (014-622 5104).
2. They reply with your **API key**.
3. In Apps Script, click ⚙️ **Project Settings**, then **Script Properties**, then **Add script property**, and add two:
   - `CALLMEBOT_PHONE` = `+60146225104`
   - `CALLMEBOT_APIKEY` = the key they sent you
4. In the editor, choose **testAlert** and press **Run**. You should get a WhatsApp test message.

CallMeBot is a free third-party service. If an alert is ever late or missing, the order is **still saved in the sheet**, so it's worth glancing at the sheet daily.

## 4. Managing orders

- **Orders tab:** one row per order. Use the **Status** dropdown (New → Confirmed → Paid → Delivered, or Cancelled) to keep track.
- **Order items tab:** one row per product, including the chosen design and the cash amount per money bouquet. This is handy for counting how many to make, and how much cash to prepare, for a date. You can filter by delivery date.
- **Inspo photos:** the links in the Orders row open them in Drive. Only you can see them.
- Install the Google Sheets app on your phone to check orders anywhere.

## 5. Add or change a product

1. In GitHub, open `products.js` and click ✏️.
2. Each product is one block between `{` and `},` inside `window.PRODUCTS`. Copy a block from the same category to add a product, or delete one to remove it.
   - `id`: a short unique name with dashes, e.g. `"fruit-basket-e"`
   - `category`: `"hamper"`, `"money"`, `"fruit"` or `"bouquet"`
   - `price`: the price in RM, e.g. `10.90`. Use `null` for "Price on request".
   - **Money bouquets:** `price` is your fee (upah + bouquet + deco). Add `cash: true` so the cart asks for the cash amount and adds it to the total. `cashShown: 400` shows "Shown with RM 400", and `notesPerFlower: 5` shows "5 notes per flower".
   - **Products with several designs:** list one photo per design and add `designs: true`. The cart then asks the customer to choose Design 1, Design 2 and so on (or a mix).
   - `occasions`, `name`, `description`, `inside`: as in the other products, with `en` (English) and `ms` (Malay) text. The descriptions were written from your photos, so please check them.
3. Click **Commit changes**. The live site updates in about a minute.

If the site goes blank after an edit, you probably have a missing comma or quote mark `"` in your last change.

## 6. Photos

- **Products:** JPGs about 1000 px tall, under about 200 KB each (squoosh.app can shrink them). Upload them to `images/products/` in GitHub, then set e.g. `photos: ["images/products/fruit-basket-e.jpg"]`. The first photo is the main one.
- **Photo shape:** photos are shown in portrait (4:5), so take them upright with the gift in the middle.
- **Home banner slideshow:** edit `heroSlides` at the top of `products.js`, e.g. `{ image: "images/products/fruit-basket-a.jpg", category: "fruit" }`. Photos fade every 4 seconds. The caption under each photo (e.g. "Fruit Baskets, from RM 50") and its link come from the `category`.
- **Category rows on Home:** the `image` field in `window.CATEGORIES`.
- **Logo:** `images/logo.jpg` (footer), plus `favicon-32.png`, `favicon-48.png` and `apple-touch-icon.png` (the browser tab and phone home-screen icons).
- **Past orders and reviews:** in `window.REVIEWS`, set `photo`, `name`, `event` and `text`, and change `placeholder: true` to `false`. Only use real reviews, with the customer's permission.

## 7. Look and colours

The site uses two fonts (Cormorant Garamond for headings, DM Sans for everything else) and these colours, set at the top of `styles.css`:
- `--paper`: the warm white background
- `--ink`: text and main buttons
- `--gold`: the one accent colour (links, price notes, the selected filter)
- `--gold-logo`: the logo

## 8. Other settings (top of `products.js`)

- `whatsapp` and `whatsappDisplay`: the WhatsApp number used everywhere on the site (footer, "WhatsApp us" links and the order confirmation button). It's set to the testing number 014-622 5104 for now.
- `instagram`, `instagramName`, `facebook`, `facebookName`: the social links at the bottom of every page. Leave a link as `""` to hide it.
- `minNoticeDays`: 3. If you change it, also change `MIN_NOTICE_DAYS` in `Code.gs`.
- `maxInspoPhotos`: 3

## 9. Own domain later

Buy a domain. Then, in GitHub, go to **Settings**, then **Pages**, then **Custom domain**, and follow your domain seller's DNS instructions. Nothing else changes.

## Privacy

- Customer details are saved only in **your** Google Sheet and Drive.
- The form tells customers their details are only used for their order. Don't share the sheet publicly.
- The cart and half-filled form are remembered only on the customer's own phone.
- Your home address is not shown anywhere on the site.
