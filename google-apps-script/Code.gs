/**
 * Q & Q Hadiah — order receiver (Google Apps Script)
 *
 * What it does when a customer presses "Place order" on the website:
 *   1. Gives the order a number (QNQ-0001, QNQ-0002, …)
 *   2. Adds one row to the "Orders" tab and one row per product to the "Order items" tab
 *   3. Saves inspo photos in a Google Drive folder and puts the links in the sheet
 *   4. Sends you a WhatsApp alert through CallMeBot (free)
 *
 * Setup steps are in README.md, part 2. Run setup() once, then deploy as a Web app.
 * Your CallMeBot phone and API key are stored in Project Settings → Script Properties,
 * NOT in this file:  CALLMEBOT_PHONE  (e.g. +60146225104)   CALLMEBOT_APIKEY  (from CallMeBot)
 */

const TZ = 'Asia/Kuala_Lumpur';
const MIN_NOTICE_DAYS = 3;
const MAX_PHOTOS = 3;
const ORDERS = 'Orders';
const ITEMS = 'Order items';
const PHOTO_FOLDER = 'QnQ Hadiah inspo photos';
const STATUSES = ['New', 'Confirmed', 'Paid', 'Delivered', 'Cancelled'];

const ORDER_HEADERS = ['Order no', 'Received', 'Status', 'Customer name', 'Customer WhatsApp', 'Occasion',
  'Delivery date', 'Recipient name', 'Recipient phone', 'Address', 'Items', 'Est. total (RM)', 'Inspo photos', 'Language'];
const ITEM_HEADERS = ['Order no', 'Delivery date', 'Product', 'Qty', 'Unit price (RM)', 'Subtotal incl. cash (RM)', 'Description',
  'Design', 'Cash per bouquet (RM)'];

/* ---------- Run this once from the editor (select "setup" and press Run) ---------- */
function setup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  ss.setSpreadsheetTimeZone(TZ);
  const orders = getSheet_(ss, ORDERS, ORDER_HEADERS);
  getSheet_(ss, ITEMS, ITEM_HEADERS);
  // Status dropdown for the whole Status column
  const rule = SpreadsheetApp.newDataValidation().requireValueInList(STATUSES, true).build();
  orders.getRange(2, 3, orders.getMaxRows() - 1, 1).setDataValidation(rule);
  getFolder_();
  Logger.log('Setup done. Next: Deploy → New deployment → Web app.');
}

/* ---------- Test your WhatsApp alert from the editor (select "testAlert" and press Run) ---------- */
function testAlert() {
  const ok = sendWhatsApp_('✅ Test from Q & Q Hadiah order system. Alerts are working!');
  Logger.log(ok ? 'Sent. Check your WhatsApp.' : 'Not sent. Check CALLMEBOT_PHONE and CALLMEBOT_APIKEY in Script Properties.');
}

/* ---------- Website calls ---------- */
function doGet() {
  return ContentService.createTextOutput('Q & Q Hadiah order receiver is running.');
}

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);

    // Spam protection: bots fill the hidden "website" box or submit instantly
    if (d.website) return json_({ ok: true, orderNo: 'QNQ-0000' });
    if (!(Number(d.elapsedMs) >= 3000)) return json_({ ok: false, error: 'Please try again.' });

    const o = check_(d);
    const orderNo = nextOrderNo_();
    const photoLinks = savePhotos_(orderNo, o.photos);

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const orders = getSheet_(ss, ORDERS, ORDER_HEADERS);
    const items = getSheet_(ss, ITEMS, ITEM_HEADERS);

    const itemsText = o.items.map(i => `${i.name} × ${i.qty}` + (i.design ? ` [${i.design}]` : '') +
      (i.cash ? ` + RM ${i.cash} cash each` : '') + (i.note ? ` — ${i.note}` : '')).join('\n');
    orders.appendRow([
      orderNo, new Date(), 'New', text_(o.name), text_(o.phone), text_(o.occasion),
      o.deliveryDate, text_(o.recipientName), text_(o.recipientPhone), text_(o.address),
      text_(itemsText), o.estimatedTotal, photoLinks.join('\n'), o.lang
    ]);
    const row = orders.getLastRow();
    orders.getRange(row, 2).setNumberFormat('d mmm yyyy, h:mm am/pm');
    orders.getRange(row, 7).setNumberFormat('ddd, d mmm yyyy');
    orders.getRange(row, 3).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(STATUSES, true).build());

    o.items.forEach(i => {
      items.appendRow([orderNo, o.deliveryDate, text_(i.name), i.qty, i.price == null ? '' : i.price,
        i.price == null ? '' : (i.price + (i.cash || 0)) * i.qty, text_(i.note), text_(i.design), i.cash || '']);
      items.getRange(items.getLastRow(), 2).setNumberFormat('ddd, d mmm yyyy');
    });

    try { sendWhatsApp_(alertText_(orderNo, o, photoLinks.length, ss.getUrl())); }
    catch (err) { console.error('WhatsApp alert failed', err); }   // the order is still saved

    return json_({ ok: true, orderNo });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: String(err && err.message || err) });
  }
}

/* ---------- Checks (the website checks too; this stops bad or fake requests) ---------- */
function check_(d) {
  const str = (v, max) => { const s = String(v == null ? '' : v).trim(); if (!s || s.length > max) throw new Error('Missing or too long: ' + max); return s; };
  const phone = v => { const s = str(v, 20); if (!/^(\+?6?0)\d{8,10}$/.test(s.replace(/[\s\-().]/g, ''))) throw new Error('Bad phone'); return s; };

  const dateStr = str(d.deliveryDate, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) throw new Error('Bad date');
  const earliest = Utilities.formatDate(new Date(Date.now() + MIN_NOTICE_DAYS * 864e5), TZ, 'yyyy-MM-dd');
  if (dateStr < earliest) throw new Error('Orders need at least ' + MIN_NOTICE_DAYS + " days' notice.");
  const [y, m, day] = dateStr.split('-').map(Number);

  if (!Array.isArray(d.items) || d.items.length < 1 || d.items.length > 30) throw new Error('No items');
  const items = d.items.map(i => {
    const qty = Math.floor(Number(i.qty));
    if (!(qty >= 1 && qty <= 10000)) throw new Error('Bad quantity');
    const price = i.price == null ? null : Number(i.price);
    // money bouquets send the cash amount per bouquet; two-design products send the chosen design
    let cash = null;
    if (i.cash != null && i.cash !== '') {
      cash = Math.floor(Number(i.cash));
      if (!(cash >= 1 && cash <= 100000)) throw new Error('Bad cash amount');
    }
    const design = String(i.design || '').trim().slice(0, 40);
    return { name: str(i.name, 100), qty, price: isFinite(price) ? price : null, note: str(i.note, 500), cash, design };   // a description is required for every item
  });

  const photos = (Array.isArray(d.photos) ? d.photos : []).slice(0, MAX_PHOTOS)
    .filter(p => p && typeof p.data === 'string' && p.data.length < 6e6);

  return {
    name: str(d.name, 80), phone: phone(d.phone), occasion: str(d.occasion, 120),
    deliveryDate: new Date(y, m - 1, day),
    recipientName: str(d.recipientName, 80), recipientPhone: phone(d.recipientPhone),
    address: str(d.address, 400), items, photos,
    estimatedTotal: Math.round(items.reduce((s, i) => s + (i.price == null ? 0 : (i.price + (i.cash || 0)) * i.qty), 0) * 100) / 100,
    lang: d.lang === 'ms' ? 'BM' : 'EN'
  };
}

/* ---------- Helpers ---------- */
function nextOrderNo_() {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const props = PropertiesService.getScriptProperties();
    const n = Number(props.getProperty('LAST_ORDER_NO') || 0) + 1;
    props.setProperty('LAST_ORDER_NO', String(n));
    return 'QNQ-' + String(n).padStart(4, '0');
  } finally { lock.releaseLock(); }
}

function savePhotos_(orderNo, photos) {
  if (!photos.length) return [];
  const folder = getFolder_();
  return photos.map((p, i) => {
    const blob = Utilities.newBlob(Utilities.base64Decode(p.data), 'image/jpeg', `${orderNo}-inspo-${i + 1}.jpg`);
    return folder.createFile(blob).getUrl();
  });
}

function getFolder_() {
  const it = DriveApp.getFoldersByName(PHOTO_FOLDER);
  return it.hasNext() ? it.next() : DriveApp.createFolder(PHOTO_FOLDER);
}

function getSheet_(ss, name, headers) {
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.getSheetByName('Sheet1') && ss.getSheets().length === 1 && ss.getSheetByName('Sheet1').getLastRow() === 0
      ? ss.getSheetByName('Sheet1').setName(name) : ss.insertSheet(name);
  }
  if (sh.getLastRow() === 0) {
    sh.appendRow(headers);
    sh.getRange(1, 1, 1, headers.length).setFontWeight('bold').setBackground('#111111').setFontColor('#ffffff');
    sh.setFrozenRows(1);
    sh.getRange('A:Z').setWrap(true).setVerticalAlignment('top');
  } else if (sh.getLastColumn() < headers.length) {
    // an older sheet: add any new column headings on the right
    sh.getRange(1, 1, 1, headers.length).setValues([headers])
      .setFontWeight('bold').setBackground('#111111').setFontColor('#ffffff');
  }
  return sh;
}

/* Stops customer text being read as a formula, and keeps phone numbers' leading 0 */
function text_(v) {
  const s = String(v == null ? '' : v);
  return /^[=+\-@0]/.test(s) ? "'" + s : s;
}

function alertText_(orderNo, o, photoCount, sheetUrl) {
  const date = Utilities.formatDate(o.deliveryDate, TZ, 'EEE, d MMM yyyy');
  const lines = [
    `🛍️ New order ${orderNo}`,
    `Delivery: ${date}`,
    '',
    ...o.items.map(i => `• ${i.name} × ${i.qty}` + (i.design ? `\n   ${i.design}` : '') +
      (i.cash ? `\n   Cash: RM ${i.cash} each` : '') + (i.note ? `\n   ${i.note}` : '')),
    `Est. total: RM ${o.estimatedTotal.toFixed(2)}`,
    '',
    `Customer: ${o.name} (${o.phone})`,
    `Occasion: ${o.occasion}`,
    `Recipient: ${o.recipientName} (${o.recipientPhone})`,
    `Address: ${o.address}`
  ];
  if (photoCount) lines.push(`Inspo photos: ${photoCount} (links in the sheet)`);
  lines.push('', `Sheet: ${sheetUrl}`);
  return lines.join('\n');
}

function sendWhatsApp_(message) {
  const props = PropertiesService.getScriptProperties();
  const phone = props.getProperty('CALLMEBOT_PHONE'), key = props.getProperty('CALLMEBOT_APIKEY');
  if (!phone || !key) { console.warn('CallMeBot not set up yet'); return false; }
  const url = 'https://api.callmebot.com/whatsapp.php?phone=' + encodeURIComponent(phone) +
    '&text=' + encodeURIComponent(message) + '&apikey=' + encodeURIComponent(key);
  const res = UrlFetchApp.fetch(url, { muteHttpExceptions: true });
  return res.getResponseCode() === 200;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
