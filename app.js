// BUSH katalogi: sahifalar shu yerda yig'iladi, keyin StPageFlip kitobga aylantiradi.
// Mahsulot qo'shish/o'zgartirish uchun faqat PRODUCTS ro'yxatini tahrirlang.
const SITE = 'https://buy.bushwater.uz';
const PHONES = ['+998 94 622 44 44', '+998 99 632 44 44'];
// Nostandart o'lcham buyurtmalari uchun alohida raqam (faqat "Nostandart o'lcham" sahifasida)
const CUSTOM_PHONE = '+998 99 807 74 77';
// Aloqa sahifasida katta QR ostida: "Taklif uchun" raqamlari
const OFFER_PHONES = ['+998 93 395 53 55', '+998 99 807 74 77', '+998 93 343 00 08'];
// #aloqa bilan ochilsa — aloqa oynasi chiqadi (kitob keyin manzildagi #raqamni almashtiradi, shuning uchun oldindan eslanadi)
const OPEN_CONTACT = location.hash === '#aloqa';
// Aloqa kontaktlari: [ikonka, nomi, manzil, havola, rang]
const CONTACTS = [
  ['insta', 'Instagram', 'bush_uz', 'https://www.instagram.com/bush_uz', '#d6249f'],
  ['send', 'Telegram', 'bush_uz', 'https://t.me/bush_uz', '#2aabee'],
  ['fb', 'Facebook', 'bush_uz', 'https://www.facebook.com/share/1QmJxfoNWP/', '#1877f2'],
  ['wa', 'WhatsApp', PHONES[0], 'https://wa.me/998946224444', '#25d366'],
  ...PHONES.map((p) => ['phone', 'Telefon', p, 'tel:' + p.replace(/\s/g, ''), '#4a5fa8']),
];
// 39-sahifadagi bitta "Biz bilan bog'laning" QR.
// Aloqa sahifasi manzili (GitHub Pages, aloqa/ papkasi yoqubjonovbilol7-rgb/aloqa repo'siga yuklangan). Yozilsa, QR shu sahifani ochadi.
// Faqat manzil haqiqatan ochilishi tekshirilgach yoziladi. Bo'sh bo'lsa — saytsiz kontakt kartasi (vCard):
// iPhone ham, Android ham ochadi va saqlashni taklif qiladi. Ba'zi telefonlar URL qatorlarini ko'rsatmaydi,
// shuning uchun tarmoq nomi ORG da matn bo'lib ham yozilgan. Faqat ASCII: QR kutubxonasi matnni UTF-8 siz kodlaydi.
// Karta qisqa bo'lsin: matn ko'paysa QR maydalashib skanerlanmay qoladi (hozir 57×57; 69×69 va 97×97 o'qilmagan edi — NOTE qatori shuning uchun yo'q).
// QR aloqa sahifasini ochadi (buy.bushwater.uz emas — u buyurtma QR'ida)
const CONTACT_URL = 'https://yoqubjonovbilol7-rgb.github.io/aloqa/';
const SOCIALS = CONTACTS.filter(([ic]) => ic !== 'phone');
const CONTACT_QR = CONTACT_URL || ['BEGIN:VCARD', 'VERSION:3.0', 'N:;BUSH;;;', 'FN:BUSH',
  'ORG:Instagram / Telegram: bush_uz',
  ...PHONES.map((p) => 'TEL:' + p.replace(/\s/g, '')),
  ...SOCIALS.map(([, , , url]) => 'URL:' + url.replace('://www.', '://')),
  'END:VCARD'].join('\r\n');

const COLORS = {
  'nikel': ['Nikel', 'linear-gradient(135deg,#f4f6f8,#aab1ba 55%,#e9ecef)'],
  'qora': ['Qora', 'linear-gradient(135deg,#3a3a3d,#0f0f10)'],
  'mokriy': ['Mokriy', 'linear-gradient(135deg,#727a7f,#52555a 55%,#35393b)'], // asfalt kulrang — foydalanuvchi surati (photo_2026-12-13_19-02-04)
  'mat-gold': ['Mat Gold', 'linear-gradient(135deg,#efe2bf,#b9a274 55%,#7d6944)'], // champagne gold (2026-12-16)
};
const ALL = ['nikel', 'qora', 'mokriy', 'mat-gold'];
const S7 = ['40', '50', '60', '70', '80', '90', '100'];
const S3 = ['60', '80', '100'];

const PRODUCTS = {
  suvli: [
    { slug: 'dumaloq', name: 'Dumaloq', steel: '304 SUS', alt: { slug: 'dumaloq-201', steel: '201 SUS' }, eni: 46, sizes: S7, colors: ALL, text: 'Klassik dumaloq narvonlar — har qanday vannaxonaga mos keladi.' },
    { slug: 'kvadrat', name: 'Kvadrat', steel: '304 SUS', eni: 46, sizes: S3, colors: ALL, text: 'Qat’iy to‘g‘ri chiziqlar — zamonaviy minimalizm uchun.' },
    { slug: 'tekis', name: 'Tekis', steel: '304 SUS', eni: 46, sizes: S7, colors: ALL, text: 'Tekis narvonlar — sodda, nafis va har doim zamonaviy.' },
    { slug: 'aval', name: 'Aval', steel: '304 SUS', eni: 46, sizes: S7, colors: ALL, text: 'Yoysimon narvonlar — yumshoq chiziqlar vannaxonaga nafislik beradi.' },
    { slug: '8-qirra', name: '8 qirra', steel: '304 SUS', eni: 46, sizes: S7, colors: ALL, text: 'Narvonlari uchidan bukilgan — mustahkam va zamonaviy ko‘rinish.' },
  ],
  elektr: [
    { slug: 'e-dumaloq', name: 'Dumaloq', steel: '304 SUS', eni: 49, sizes: S3, colors: ALL, text: 'Elektr tarmog‘iga ulanadi — isitish o‘chiq paytda ham sochiq doim quruq.' },
    { slug: 'e-kvadrat', name: 'Kvadrat', steel: '304 SUS', eni: 49, sizes: S3, colors: ALL, text: 'Kvadrat narvonli elektr sushilka — yil bo‘yi issiq va quruq.' },
  ],
  duga: [
    { slug: 'd-aval', name: 'Aval', steel: '304 SUS', sizes: ['80×80', '90×90', '100×100', '110×110', '120×120', '130×130', '140×140', '150×150'], colors: ALL, text: 'Burchak vannalar uchun silliq yoysimon duga.' },
    { slug: 'd-ugil', name: 'Burchakli (L)', steel: '304 SUS', sizes: ['80×80', '100×100', '120×120', '110×70', '120×70', '130×70', '140×70', '150×70', '160×70', '170×70', '180×80', '120×90'], colors: ALL, text: 'To‘g‘ri burchakli duga — to‘rtburchak vannalar uchun.' },
    { slug: 'd-parus', name: 'Parus', steel: '304 SUS', sizes: ['120×90', '130×90', '150×100', '160×100', '165×100'], colors: ALL, text: 'Asimmetrik "parus" vannalar shakliga moslangan duga.' },
  ],
};
// Har bir model va rangda bor o'lchamlar (img/p va img/s dagi rasmlar shu ro'yxat bo'yicha)
const AVAIL = {"q1":{"nikel":["40x46","50x46","60x46","70x46","80x46","90x46","100x46"],"qora":["40x46","50x46","60x46","70x46","80x46","90x46","100x46"],"mokriy":["40x46","50x46","60x46","70x46","80x46","90x46","100x46"],"mat-gold":["40x46","50x46","60x46","70x46","80x46","90x46","100x46"]},"q2":{"nikel":["40x46","50x46","60x46","70x46","80x46","90x46","100x46"],"qora":["40x46","50x46","60x46","70x46","80x46","90x46","100x46"],"mokriy":["40x46","50x46","60x46","70x46","80x46","90x46","100x46"],"mat-gold":["40x46","50x46","60x46","70x46","80x46","90x46","100x46"]},"dumaloq":{"nikel":["40x46","50x46","60x46","70x46","80x46","90x46","100x46"],"qora":["40x46","50x46","60x46","70x46","80x46","90x46","100x46"],"mokriy":["40x46","50x46","60x46","70x46","80x46","90x46","100x46"],"mat-gold":["40x46","50x46","60x46","70x46","80x46","90x46","100x46"]},"dumaloq-201":{"nikel":["40x46","50x46","60x46","70x46","80x46","90x46","100x46"],"qora":["60x46","80x46","100x46"],"mokriy":["60x46","80x46","100x46"],"mat-gold":["60x46","80x46","100x46"]},"tekis":{"mat-gold":["40x46","50x46","60x46","70x46","80x46","90x46","100x46"],"mokriy":["40x46","50x46","60x46","70x46","80x46","90x46","100x46"],"nikel":["40x46","50x46","60x46","70x46","80x46","90x46","100x46"],"qora":["40x46","50x46","60x46","70x46","80x46","90x46","100x46"]},"kvadrat":{"nikel":["60x46","80x46","100x46"],"qora":["60x46","80x46","100x46"],"mokriy":["60x46","80x46","100x46"],"mat-gold":["60x46","80x46","100x46"]},"e-dumaloq":{"nikel":["60x49","80x49","100x49"],"qora":["60x49","80x49","100x49"],"mokriy":["60x49","80x49","100x49"],"mat-gold":["60x49","80x49","100x49"]},"e-kvadrat":{"nikel":["60x49","80x49","100x49"],"qora":["60x49","80x49","100x49"],"mokriy":["60x49","80x49","100x49"],"mat-gold":["60x49","80x49","100x49"]},"tortburchak":{"mat-gold":["60x46","80x46","100x46"],"mokriy":["60x46","80x46","100x46"],"nikel":["60x46","80x46","100x46"],"qora":["60x46","80x46","100x46"]},"aval":{"nikel":["40x46","50x46","60x46","70x46","80x46","90x46","100x46"],"qora":["40x46","50x46","60x46","70x46","80x46","90x46","100x46"],"mokriy":["40x46","50x46","60x46","70x46","80x46","90x46","100x46"],"mat-gold":["40x46","50x46","60x46","70x46","80x46","90x46","100x46"]},"8-qirra":{"nikel":["40x46","50x46","60x46","70x46","80x46","90x46","100x46"],"qora":["40x46","50x46","60x46","70x46","80x46","90x46","100x46"],"mokriy":["40x46","50x46","60x46","70x46","80x46","90x46","100x46"],"mat-gold":["40x46","50x46","60x46","70x46","80x46","90x46","100x46"]},"d-aval":{"nikel":["80x80","90x90","100x100","110x110","120x120","130x130","140x140","150x150"]},"d-ugil":{"nikel":["80x80","90x90","100x100","110x70","110x110","120x70","120x90","120x120","130x70","140x60","140x70","150x70","160x70","170x70","180x80"]},"d-parus":{"nikel":["120x90","130x90","150x100","160x100","165x100"]}};
// Rangli variantlar (Qora, Mokriy, Mat Gold) faqat 60, 80, 100 sm da; qolgan o'lchamlar faqat Nikel
const COLOR_SIZES = ['60', '80', '100'];
for (const colors of Object.values(AVAIL)) {
  for (const c of Object.keys(colors)) {
    if (c === 'nikel') continue;
    colors[c] = colors[c].filter((s) => COLOR_SIZES.includes(s.split('x')[0]));
    if (!colors[c].length) delete colors[c];
  }
}
// Dugalar 4 xil rangda (2026-12-16): Qora, Mokriy, Mat Gold rasmlari Nikel bilan bir xil o'lchamlarda
['d-aval', 'd-ugil', 'd-parus'].forEach((d) => ALL.forEach((c) => { AVAIL[d][c] = AVAIL[d].nikel; }));
const CAT = { suvli: 'Suvli sushilka', elektr: 'Elektr sushilka', duga: 'Vanna dugasi' };

const I = {
  shield: '<path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6l7-3z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  heat: '<path d="M8 4c-1.5 2 1.5 4 0 6s1.5 4 0 6M12 4c-1.5 2 1.5 4 0 6s1.5 4 0 6M16 4c-1.5 2 1.5 4 0 6s1.5 4 0 6"/>',
  drop: '<path d="M12 3s6 6.5 6 11a6 6 0 01-12 0c0-4.5 6-11 6-11z"/>',
  gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
  star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>',
  send: '<path d="M21 3L3 10.5l7 2.5 2.5 7z"/><path d="M10 13l4-4"/>',
  fb: '<path d="M14 8h3V4h-3a4 4 0 00-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/>',
  wechat: '<path d="M9.5 4C5.4 4 2 6.8 2 10.2c0 1.9 1 3.6 2.7 4.7L4 17l2.6-1.3c.9.3 1.9.4 2.9.4"/><path d="M15 9.5c-3.6 0-6.5 2.4-6.5 5.3S11.4 20 15 20c.8 0 1.6-.1 2.3-.4L20 21l-.6-2.2c1.6-1 2.6-2.5 2.6-4.1 0-2.9-2.9-5.2-7-5.2z"/><circle cx="6.8" cy="9" r=".5"/><circle cx="11.6" cy="9" r=".5"/><circle cx="13" cy="14.3" r=".4"/><circle cx="17" cy="14.3" r=".4"/>',
  wa: '<path d="M4 20l1.3-4A8 8 0 1112 20a8 8 0 01-4-1z"/><path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1-1.3 2 .8c-.3 1.4-1.4 2-2.5 1.8C11 14.8 9.2 13 8.7 10.5c-.2-1.1.4-2.2 1.8-2.5l.8 2z"/>',
  insta: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/>',
  sun: '<circle cx="12" cy="12" r="3.5"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/>',
  ruler: '<path d="M3 16L16 3l5 5L8 21z"/><path d="M7 12l2 2M10 9l2 2M13 6l2 2"/>',
};
const icon = (n) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
const qr = (text, level = 'M') => { const q = qrcode(0, level); q.addData(text); q.make(); return q.createSvgTag({ cellSize: 4, margin: 0, scalable: true }); };
// Rasmlar yangilanganda IMG_V ni o'zgartiring — brauzer eski nusxani ko'rsatmasin
const IMG_V = '20261217r13';
const img = (src, alt, cls = '') => `<img class="${cls}" src="img/${src}.webp?v=${IMG_V}" alt="${alt}" loading="lazy" draggable="false">`;

// ---- Sahifa shablonlari ----
const pages = [];
const toc = [];
const add = (html, cls = '', hard = false) => { pages.push({ html, cls, hard }); return pages.length - 1; };
// Sahifa raqami odam uchun 1 dan boshlanadi (indeks + 1)
const foot = (label) => `<footer class="pf"><span>${label}</span></footer>`; // sahifa raqamlari chiqarilmaydi

function cover() {
  add(`
    <div class="cv-glow"></div>
    <div class="cv-frame"></div>
    <img class="cv-logo" src="img/logo-light.webp" alt="BUSH Water Resistant">
    <div class="cv-year">Mahsulotlar katalogi</div>
    <h1 class="cv-title">Sochiq<br><span>quritgichlar</span></h1>
    <p class="cv-sub">va vanna dugalari</p>
    <div class="cv-stage">
      <i class="cv-floor"></i>
      ${img('8-qirra-nikel-100', '8 qirra Nikel 100 sm', 'cv-l')}
      ${img('aval-mokriy', 'Aval Mokriy', 'cv-r')}
      ${img('dumaloq-mat-gold', 'Dumaloq Mat Gold', 'cv-c')}
    </div>
    <div class="cv-feats"><span>304 · 201 SUS</span><span>4 xil rang</span><span>14 model</span></div>`, 'cover', true);
}

function about() {
  const f = [['shield', 'Zanglamas po‘lat', '304 va 201 SUS'], ['heat', 'Tez isish', 'Issiqlikni yaxshi o‘tkazadi'], ['drop', 'Suvga chidamli', 'Nam xonaga mo‘ljallangan'], ['gear', 'Uzoq xizmat', 'Yillar davomida yaltiraydi'], ['star', 'Zamonaviy dizayn', '4 xil rang, 14 model']];
  return add(`
    <div class="kick">Biz haqimizda</div>
    <h2 class="h2">BUSH <em>Water Resistant</em></h2>
    <p class="lead">Biz zanglamas po‘latdan suvli va elektr sochiq quritgichlar (sushilkalar) hamda vanna dugalarini ishlab chiqaramiz. Har bir mahsulot nam muhitga chidamli, chiroyli va uzoq yillar xizmat qiladi.</p>
    <div class="stats">
      <div><b>14</b><span>model</span></div>
      <div><b>4</b><span>rang</span></div>
      <div><b>2</b><span>po‘lat turi<br>304 · 201</span></div>
    </div>
    <ul class="feat">${f.map(([i, t, s]) => `<li>${icon(i)}<div><b>${t}</b><span>${s}</span></div></li>`).join('')}</ul>
    ${foot('')}`, 'paper');
}

function contentsPage() {
  // Bo'limlar keyinroq to'ldiriladi (hali qo'shilmagan); sahifa raqamlari yo'q, bosilsa o'sha sahifaga o'tadi
  return add(`
    <div class="kick">Mundarija</div>
    <h2 class="h2">Ichida <em>nimalar bor</em></h2>
    <ol class="toc" id="toc-list"></ol>
    ${foot('BUSH · Katalog')}`, 'paper');
}

function adGold() {
  return add(`
    <div class="ad-tag">Yangi kolleksiya</div>
    <h2 class="ad-h">4 xil <span>rang</span></h2>
    <p class="ad-p">Vannaxonangizga mos rangni tanlang: Qora, Nikel, Mokriy yoki Mat Gold. Barcha suvli va elektr modellar 4 xil rangda.</p>
    <div class="ad-gold-stage">
      ${img('8-qirra-nikel-100', '8 qirra Nikel', 'g1')}
      ${img('dumaloq-qora', 'Dumaloq Qora', 'g2')}
      ${img('aval-mokriy', 'Aval Mokriy', 'g3')}
    </div>
    <div class="ad-colors">${ALL.map((c) => `<span><i style="background:${COLORS[c][1]}"></i>${COLORS[c][0]}</span>`).join('')}</div>
    <a class="ad-btn" href="${SITE}" target="_blank" rel="noopener">Hoziroq buyurtma bering →</a>`, 'ad ad-dark');
}

function divider(key, num, title, sub) {
  const list = PRODUCTS[key];
    return add(`
    <div class="dv-num">${num}</div>
    <div class="kick light">Bo‘lim<b>${num}</b></div>
    <h2 class="dv-h">${title}</h2>
    <p class="dv-p">${sub}</p>
    <div class="dv-grid n${Math.min(list.length, 4)}">${list.slice(0, 4).map((p) => `<figure>${img(`${p.slug}-nikel`, p.name)}<figcaption>${p.name}</figcaption></figure>`).join('')}</div>
    ${foot(CAT[key])}`, 'divider');
}

function product(key, p) {
  p = { ...p, colors: p.colors.filter((c) => AVAIL[p.slug][c]) }; // bu modelda umuman yo'q ranglar ko'rsatilmaydi
  const first = p.colors.includes(p.first) ? p.first : p.colors[0]; // dastlab Nikel (modelda first yozilgan bo'lsa — o'sha); boshqa rang tugma bilan tanlanadi
  const sw = p.colors.length > 1
    ? `<div class="sw" data-for="${p.slug}" role="group" aria-label="Rang tanlash">${p.colors.map((c) => `<button class="${c === first ? 'on' : ''}" data-color="${c}" style="--c:${COLORS[c][1]};--img:url(img/sw/${c}.png?v=${IMG_V})" title="${COLORS[c][0]}"><i></i><span>${COLORS[c][0]}</span></button>`).join('')}</div>`
    : key === 'duga'
      // Dugalar zavodda Nikel, lekin buyurtma bo'yicha istalgan rangga bo'yaladi
      ? `<div class="paint"><span class="paint-dots">${ALL.map((c) => `<i style="background:${COLORS[c][1]}"></i>`).join('')}<i class="more">+</i></span><span><b>Istalgan rangga bo‘yab beramiz</b>Nikel, Qora, Mokriy, Mat Gold yoki o‘zingiz xohlagan rang</span></div>`
      : `<div class="sw one"><span><i style="background:${COLORS.nikel[1]}"></i>Rangi: Nikel</span></div>`;
  // Rang tugmalari juft (chap, mahsulot) sahifada; 50×70 sm eksportda (window.SW_ODD) — toq (o'ng, o'lchamli varaq) sahifada
  const moveSw = !!window.SW_ODD;
  const unit = key === 'duga' ? 'sm' : `× ${p.eni} sm`;
  // Ikki xil po'latli model: 304/201 almashtirgich (ranglar va o'lchamlar AVAIL dan olinadi)
  const steel = p.alt
    ? `<div class="st" role="group" aria-label="Po‘lat turi">${[[p.steel, p.slug], [p.alt.steel, p.alt.slug]].map(([s, slug], k) => `<button class="${k ? '' : 'on'}" data-slug="${slug}">${s}</button>`).join('')}</div>`
    : ''; // bitta po'latli modelda po'lat pastdagi belgilar qatorida ko'rsatiladi
  // Barcha ranglardagi o'lchamlar (ba'zi rang faqat 60/80/100 da bo'ladi — u tugmalar o'chib turadi)
  const all = [...new Set(Object.values(AVAIL[p.slug]).flat())].sort(bySize);
  // Dastlab: sushilkalar 100 sm, dugalar 80 sm (yo'q bo'lsa eng kattasi); modelda size yozilgan bo'lsa — o'sha
  const size = p.size || (key === 'duga' ? all.find((s) => s.startsWith('80x')) : all.find((s) => s.startsWith('100x'))) || all[all.length - 1];
  const label = (s) => (key === 'duga' ? s.replace('x', '×') : s.split('x')[0]);
  // 50×70 versiyada (window.SW_ODD) mahsulot sahifasi yo'q — faqat o'lchamli varaq, rang tugmalari uning ostida
  // har bir rang alohida varaq
  if (moveSw) {
    const last = all[all.length - 1]; // 50×70: har bir modelning eng katta o'lchami
    if (p.colors.length > 1) colorPages(p.slug, p.name, p.colors, last);
    else specPage(`${p.slug}-${first}-${last}`, p.name, p.slug, sw);
    return;
  }
  const chips = [p.alt ? null : p.steel, key === 'duga' ? 'Vanna uchun' : `Eni ${p.eni} sm`, p.colors.length > 1 ? `${p.colors.length} xil rang` : 'Nikel', `${all.length} o‘lcham`, 'Zanglamaydi'].filter(Boolean);
  // Qorong'i reklama uslubi: chapda sarlavha, o'ngda katta mahsulot, pastda bosiladigan o'lcham kartalari
  add(`
    <div class="nx-head"><img class="nx-logo" src="img/logo-light.webp" alt="BUSH"><div class="nx-kick">${CAT[key]}</div></div>
    <div class="nx-num">${String(++productNo).padStart(2, '0')}</div>
    <div class="nx-text">
      <h3 class="nx-title">${p.name}</h3>
      <p class="nx-sub">${p.text}</p>
      ${steel}
    </div>
    <div class="pp-stage nx-stage ${key}" data-base="${p.slug}" data-slug="${p.slug}" data-color="${first}" data-size="${size}">
      ${img(`p/${p.slug}-${first}-${size}`, `${CAT[key]} ${p.name}`, 'pp-img')}
    </div>
    <div class="nx-chips">${chips.map((c) => `<span>${c}</span>`).join('')}</div>
    ${moveSw ? '' : sw}
    <div class="nx-lbl">O‘lchamni tanlang (${unit})</div>
    <div class="pp-sizes nx-sizes${all.length > 8 || key === 'duga' ? ' many' : ''}">${all.map((s) => `<button class="${s === size ? 'on' : ''}" data-size="${s}"><b>${label(s)}</b>${key === 'duga' ? '' : `sm <small>${s.replace('x', '×')}</small>`}</button>`).join('')}</div>
    ${contactFoot()}`, 'prod nx');
  specPage(`${p.slug}-${first}-${size}`, p.name, p.slug, moveSw ? sw : '');
}
let productNo = 0;
// Mahsulot va o'lchamlar sahifalari pastidagi aloqa qatori: har bir telefon yonida unga ulangan tarmoqlar, bush_uz
const PHONE_APPS = [
  [['insta', '#d6249f'], ['send', '#2aabee'], ['fb', '#1877f2'], ['wa', '#25d366']], // +998 94 622 44 44
  [['wechat', '#07c160']], // +998 99 632 44 44
];
const contactFoot = () => `<footer class="nx-foot"><span class="nx-tel">${PHONES.map((p, k) =>
  `<span class="tel-row">${p}<span class="tel-apps">${PHONE_APPS[k].map(([ic, c]) => `<i style="--b:${c}">${icon(ic)}</i>`).join('')}</span></span>`).join('')}</span><span>bush_uz</span></footer>`;
const bySize = (a, b) => parseInt(a, 10) - parseInt(b, 10) || parseInt(a.split('x')[1], 10) - parseInt(b.split('x')[1], 10);

// 50×70: har bir rang uchun alohida o'lchamli varaq; tagidagi tugmalarda shu varaqning rangi belgilangan
function colorPages(slug, name, colors, size) {
  colors.forEach((cur) => {
    const sizes = AVAIL[slug][cur];
    const sz = sizes.includes(size) ? size : sizes.find((s) => s.startsWith('100x')) || sizes[sizes.length - 1];
    const sw = `<div class="sw" style="pointer-events:none" aria-label="Rang">${colors.map((c) => `<button class="${c === cur ? 'on' : ''}" data-color="${c}" style="--c:${COLORS[c][1]};--img:url(img/sw/${c}.png?v=${IMG_V})" title="${COLORS[c][0]}"><i></i><span>${COLORS[c][0]}</span></button>`).join('')}</div>`;
    specPage(`${slug}-${cur}-${sz}`, `${name} ${COLORS[cur][0]}`, slug, sw);
  });
}

// O'ng sahifa: tanlangan model/rang/o'lchamning o'lchamli varag'i (base — chap sahifa bilan bog'lash uchun)
// sw — rang tanlagich (rangli modellarda shu o'ng betda, varaq ostida turadi)
function specPage(file, name, base = '', sw = '') {
  const pic = img(`s/${file}`, `${name} o‘lchamlari`, 'spec-img').replace('<img', `<img data-for="${base}"`);
  // Dugalar va M: "Istalgan rangga bo'yab beramiz" varaq rasmining ichida, M varag'idagi to'q ko'k yo'lak uslubida
  if (window.SW_ODD && /^(d-|m-)/.test(file)) { // faqat 50×70 da, dugalarda va M varag'ida
    const strip = `<div class="spec-paint"><div class="mstrip"><span class="paint-dots">${ALL.map((c) => `<i style="background:${COLORS[c][1]}"></i>`).join('')}</span><span><b>Istalgan rangga bo‘yab beramiz</b><em>Nikel, Qora, Mokriy, Mat Gold yoki o‘zingiz xohlagan rang</em></span></div></div>`;
    return add(`<div class="spec-box"><div class="spec-frame">${pic}${strip}</div></div>
    ${contactFoot()}`, 'spec');
  }
  return add(`<div class="spec-box"><div class="spec-frame">${pic}</div></div>
    ${sw ? `<div class="spec-sw">${sw}</div>` : ''}
    ${contactFoot()}`, 'spec');
}

// Quloq = tepadagi oldinga egilgan narvon (tokcha). Ikki sahifali varaq: chapda 1 ta quloq, o'ngda 2 ta.

// Quloqlar soni: 6–7 betlardagidek ikki sahifali bloklar (mahsulot + o'lchamlar varag'i).
// Ma'lumot (foydalanuvchi): 40–50 sm — 1 ta quloq (devordan 19/20 sm), 60–100 sm — 2 ta quloq (22/22/22/24/24 sm)
function earPages() {
  const base = { steel: '304 SUS', eni: 46, colors: ALL };
  const i = pages.length;
  product('suvli', { ...base, slug: 'q1', name: '1 ta quloq', text: 'Tepada bitta oldinga egilgan narvon. 40 dan 100 sm gacha, devordan 20 sm.' });
  product('suvli', { ...base, slug: 'q2', name: '2 ta quloq', text: 'Tepada ikkita oldinga egilgan narvon. 40 dan 100 sm gacha, devordan 22 sm.' });
  return i;
}

// 304 va 201 po'lat taqqoslash sahifasi + 201 Dumaloqning o'lchamlari
function steelPage() {
  const i = window.SW_ODD ? pages.length : add(`
    <div class="kick">Po‘lat turlari</div>
    <h2 class="h2">304 yoki <em>201?</em></h2>
    <p class="lead">Ikkalasi ham zanglamas po‘lat (SUS). Farqi — tarkibida, chidamliligida va narxida.</p>
    <div class="steel">
      <div class="steel-c prem">
        <span class="steel-tag">Premium</span><b>304 SUS</b>
        <ul><li>Zangga eng yuqori chidamlilik</li><li>Doim nam vannaxona uchun</li><li>Barcha modellar, 4 xil rang</li></ul>
      </div>
      <div class="steel-c">
        <span class="steel-tag">Hamyonbop</span><b>201 SUS</b>
        <ul><li>Yaxshi chidamlilik</li><li>Narxi arzonroq</li><li>Dumaloq model, 4 xil rang</li></ul>
      </div>
    </div>
    <div class="steel-img">
      <figure>${img('dumaloq-nikel', 'Dumaloq 304 SUS')}<figcaption>304 SUS</figcaption></figure>
      <figure>${img('dumaloq-201-nikel', 'Dumaloq 201 SUS')}<figcaption>201 SUS</figcaption></figure>
    </div>
    ${foot('Po‘lat turlari')}`, 'paper');
  // Dumaloq 201 o'lchamlari varag'i olib tashlandi (2026-12-01)
  return i;
}

function adCustom() {
  return add(`
    <div class="ad-tag y">Maxsus buyurtma</div>
    <h2 class="ad-h dark sm">Nostandart o‘lcham? <span>Muammo emas!</span></h2>
    <p class="ad-p dark">Kerakli o‘lchamni yuboring — ustamiz tekshirib, narxini aytadi.</p>
    <!-- O'lcham chiziqlari rasm qutisiga bog'langan: rasm qanday bo'lsa ham bo'yi chapda, eni pastda turadi -->
    <div class="cu-stage"><div class="cu-box">
      ${img('dumaloq-nikel', 'Dumaloq sushilka', 'cu-img')}
      <span class="cu-h" aria-hidden="true"><b>? sm</b></span>
      <span class="cu-w" aria-hidden="true"><b>? sm</b></span>
    </div></div>
    <ol class="steps">
      <li><b>1</b>O‘lchamni ayting</li>
      <li><b>2</b>Narxni tasdiqlang</li>
      <li><b>3</b>Tayyorini oling</li>
    </ol>
    <div class="pt-call cu-call">${icon('phone')}<div><span>O‘lcham va narx uchun qo‘ng‘iroq qiling</span><a href="tel:${CUSTOM_PHONE.replace(/\s/g, '')}">${CUSTOM_PHONE}</a></div></div>`, 'ad ad-yellow');
}

function adPartner() {
  return add(`
    <div class="ad-tag">Hamkorlar uchun</div>
    <h2 class="ad-h sm">Hamkorlarga <span>maxsus narx</span></h2>
    <p class="ad-p">Ustalar va do‘konlarga shaxsiy havola beramiz — unda faqat siz uchun belgilangan narxlar ko‘rinadi.</p>
    <div class="pt-stage">
      ${img('e-kvadrat-qora', 'Elektr kvadrat qora', 'p1')}
      ${img('e-dumaloq-mat-gold', 'Elektr dumaloq mat gold', 'p2')}
      ${img('e-kvadrat-mokriy', 'Elektr kvadrat mokriy', 'p3')}
    </div>
    <div class="pt-call">${icon('phone')}<div><span>Hamkor bo‘lish uchun qo‘ng‘iroq qiling</span>${PHONES.map((p) => `<a href="tel:${p.replace(/\s/g, '')}">${p}</a>`).join('')}</div></div>`, 'ad ad-dark');
}

// M shaklli suvli sushilka: o'lchamlar varag'i (52/67/78 × 46 sm)
// har o'lchamga alohida varaq (img/s/m-nikel-52x46 …): chap betda o'lcham almashsa, bu varaq ham almashadi
const mPage = () => specPage('m-nikel-78x46', 'M shakl', 'm');
// M uchun mahsulot sahifasi (chap) — dugalardagidek: "Istalgan rangga bo'yab beramiz", o'lchamlar 52/67/78 × 46
AVAIL.m = Object.fromEntries(ALL.map((c) => [c, ['52x46', '67x46', '78x46']])); // M ham 4 xil rangda
function mProduct() {
  if (window.SW_ODD) return pages.length;
  const sizes = AVAIL.m.nikel, size = '78x46';
  const paint = `<div class="sw" data-for="m" role="group" aria-label="Rang tanlash">${ALL.map((c) => `<button class="${c === 'nikel' ? 'on' : ''}" data-color="${c}" style="--c:${COLORS[c][1]};--img:url(img/sw/${c}.png?v=${IMG_V})" title="${COLORS[c][0]}"><i></i><span>${COLORS[c][0]}</span></button>`).join('')}</div>`;
  const chips = ['304 SUS', 'Eni 46 sm', '4 xil rang', `${sizes.length} o‘lcham`, 'Zanglamaydi'];
  return add(`
    <div class="nx-head"><img class="nx-logo" src="img/logo-light.webp" alt="BUSH"><div class="nx-kick">${CAT.suvli}</div></div>
    <div class="nx-num">${String(++productNo).padStart(2, '0')}</div>
    <div class="nx-text">
      <h3 class="nx-title">M shakl</h3>
      <p class="nx-sub">M shaklidagi suvli sushilka — ixcham va o‘ziga xos ko‘rinish.</p>
    </div>
    <div class="pp-stage nx-stage" data-base="m" data-slug="m" data-color="nikel" data-size="${size}">
      ${img(`p/m-nikel-${size}`, 'M shaklli sushilka', 'pp-img')}
    </div>
    <div class="nx-chips">${chips.map((c) => `<span>${c}</span>`).join('')}</div>
    ${paint}
    <div class="nx-lbl">O‘lchamni tanlang (× 46 sm)</div>
    <div class="pp-sizes nx-sizes">${sizes.map((z) => `<button class="${z === size ? 'on' : ''}" data-size="${z}"><b>${z.split('x')[0]}</b>sm <small>${z.replace('x', '×')}</small></button>`).join('')}</div>
    ${contactFoot()}`, 'prod nx');
}

function adOrder() {
  return add(`
    <div class="kick">Onlayn buyurtma</div>
    <h2 class="h2">Oson <em>buyurtma</em></h2>
    <!-- Chapda 3 qadam, o'ngda sayt QR -->
    <div class="ord">
      <ol class="how">
        <li><b>1</b><div><strong>Tanlang</strong><span>Saytda model, rang, po‘lat va o‘lchamni tanlab savatga qo‘shing.</span></div></li>
        <li><b>2</b><div><strong>Manzilni belgilang</strong><span>Ism, telefon raqam kiriting va xaritada yetkazib berish manzilini belgilang.</span></div></li>
        <li><b>3</b><div><strong>Zakaz bering</strong><span>Buyurtma raqami darhol chiqadi, menejerimiz siz bilan bog‘lanadi.</span></div></li>
      </ol>
      <a class="qr-box" href="${SITE}" target="_blank" rel="noopener">
        <div class="qr">${qr(SITE)}</div>
        <div><span>Buyurtma berish</span><b>buy.bushwater.uz</b></div>
      </a>
    </div>
    <!-- Aloqa: bitta katta QR — barcha kontaktlar (CONTACT_QR) -->
    <div class="kick ct-kick">Aloqa</div>
    <h2 class="h2 ct-h">Bizni tanlaganingizdan <em>xursandmiz!</em></h2>
    <p class="lead">QR-kod orqali biz bilan bog‘laning va barcha ma’lumotlarga ega bo‘ling.</p>
    <div class="qr ct-one">${qr(CONTACT_QR, CONTACT_URL ? 'M' : 'L')}</div>
    <div class="ct-offer">${icon('phone')}<div><span>Taklif uchun</span><p>${OFFER_PHONES.map((p) => `<a href="tel:${p.replace(/\s/g, '')}">${p.replace('+998 ', '')}</a>`).join('')}</p></div></div>    ${foot('Buyurtma va aloqa')}`, 'paper order');
}

// O'rnatish va parvarish (foydalanuvchi namunasi bo'yicha, 2026-12-18)
function care() {
  const f = [['sun', 'Suvli — usta ulaydi', 'Isitish yoki issiq suv tizimiga santexnik ulashi tavsiya etiladi.'],
    ['heat', 'Elektr — rozetkaga', 'Yerga ulangan rozetkadan foydalaning, suv sachramaydigan joyga o‘rnating.'],
    ['drop', 'Yumshoq mato bilan', 'Iliq sovunli suv va yumshoq mato bilan arting, keyin quruq artib qo‘ying.'],
    ['shield', 'Abraziv vositasiz', 'Kukun, metall cho‘tka, xlor va kislotali vositalar qoplamani buzadi.'],
    ['star', 'Elektrni o‘chirib', 'Elektr sushilkani tozalashdan oldin rozetkadan uzing.']];
  return add(`
    <div class="kick">Foydali maslahatlar</div>
    <h2 class="h2">O‘rnatish va <em>parvarish</em></h2>
    <p class="lead">Bir necha oddiy qoida — sushilka va duga yillar davomida yangidek yaltirab turadi.</p>
    <ul class="feat">${f.map(([i, t, s]) => `<li>${icon(i)}<div><b>${t}</b><span>${s}</span></div></li>`).join('')}</ul>
    <div class="care-call">${icon('phone')}<div><span>Savolingiz bormi? Qo‘ng‘iroq qiling</span><p>${PHONES.map((p) => `<a href="tel:${p.replace(/\s/g, '')}">${p}</a>`).join('')}</p></div></div>
    ${foot('Parvarish')}`, 'paper care');
}

// Shior sahifasi: «Sifat puldan muhim» — muqova ranglarida (to'q ko'k + oltin)
function slogan() {
  return add(`
    <div class="cv-glow"></div>
    <div class="sl-hex" aria-hidden="true"></div>
    <img class="sl-logo" src="img/logo-white.webp" alt="BUSH Water Resistant">
    <i class="sl-gap"></i>
    <h2 class="sl-h"><b class="gold-text">Sifat</b> <em>puldan</em> <b class="gold-text">muhim</b></h2>
    <div class="sl-foot">Sochiq quritgichlar · Dugalar</div>`, 'cover slogan');
}

function back() {
  add(`
    <div class="cv-glow"></div>
    <div class="cv-frame"></div>
    <img class="bk-logo" src="img/logo-light.webp" alt="BUSH Water Resistant">
    <p class="bk-sl">Uy uchun ideal yechim!</p>
    <div class="bk-qr"><div class="qr">${qr('https://yoqubjonovbilol7-rgb.github.io/aloqa/')}</div><b>Biz bilan bog‘laning</b></div>
    <div class="bk-ph">${PHONES.join('<br>')}</div>`, 'cover back', true);
}

// ---- Kitob tartibi (juft sahifalar soni: muqova va orqa muqova alohida turadi) ----
// 50×70 versiyada (window.SW_ODD) muqovalar, biz haqimizda, mundarija, reklama va bo'lim sahifalari yo'q
const full = !window.SW_ODD;
if (full) {
  cover();
  slogan(); // shior sahifasi (2026-12-18)
  toc.push(['Biz haqimizda', about()]);
  contentsPage();
  toc.push(['Suvli sushilkalar', divider('suvli', '01', 'Suvli sushilkalar', 'Isitish tizimiga ulanadi: issiq suv aylanib sochiqni quritadi.')]);
}
PRODUCTS.suvli.forEach((p) => product('suvli', p));
toc.push(['1 ta va 2 ta quloq', earPages()]);
toc.push(['Nostandart o‘lcham', adCustom()]);
if (full) toc.push(['Elektr sushilkalar', divider('elektr', '02', 'Elektr sushilkalar', 'Rozetkaga ulanadi — isitish mavsumidan qat’i nazar yil bo‘yi ishlaydi.')]);
PRODUCTS.elektr.forEach((p) => product('elektr', p));
if (full) {
  toc.push(['Hamkorlar uchun', adPartner()]);
  toc.push(['Vanna dugalari', divider('duga', '03', 'Vanna dugalari', 'Parda uchun mustahkam zanglamas duga — vannaning har qanday shakliga.')]);
}
PRODUCTS.duga.forEach((p) => product('duga', p));
// Bitta sahifali — shu yerda turadi, oldinroq qo'yilsa mahsulot/o'lcham juftliklari surilib ketadi
toc.push(['M shaklli sushilka', mProduct()]);
mPage();
toc.push(['Po‘lat turlari: 304 va 201', steelPage()]);
if (full) {
  toc.push(['O‘rnatish va parvarish', care()]);
}
toc.push(['Buyurtma va aloqa', adOrder()]);
if (full) toc.push(['Yangi kolleksiya: 4 xil rang', adGold()]); // juftliklar surilmasin deb oxirga ko'chirildi (2026-12-18)
// Kitobda sahifalar soni juft bo'lishi kerak (50×70 da mahsulot sahifalari yo'qligi sababli toq bo'lib qolishi mumkin)
if (full) {
  if (pages.length % 2 === 0) add('', 'paper');
  back();
}

// ---- DOM ----
const book = document.getElementById('book');
book.innerHTML = pages.map((p) => `<div class="page ${p.cls}"${p.hard ? ' data-density="hard"' : ''}><div class="pg">${p.html}</div></div>`).join('');
const tocList = document.getElementById('toc-list'); // 50×70 da mundarija sahifasi yo'q
if (tocList) tocList.innerHTML = toc.map(([t, n]) => `<li><button data-go="${n}"><span>${t}</span></button></li>`).join('');

// PageFlip exposes St globally through vendor/page-flip.browser.js.
/** @type {any} */
let St = Reflect.get(globalThis, 'St');

// Telefonda ham ikki bet yonma-yon (kompyuterdagidek) — foydalanuvchi so'radi
const phone = false;
// Telefon tik: 1100px kitobni burib, ekranga sig'adigan qilib kichraytirish koeffitsienti
const tall = matchMedia('(max-width: 640px) and (orientation: portrait)');
function fitPhone() {
  const w = document.querySelector('.book-wrap');
  if (!w) return;
  if (tall.matches) w.style.setProperty('--k', Math.min((innerHeight - 120) / 1100, innerWidth * 1.4141 / 1100));
  else w.style.removeProperty('--k');
}
fitPhone();
addEventListener('resize', fitPhone);
const pf = new St.PageFlip(book, {
  // A4 nisbati: 210 × 297 mm
  width: 420, height: 594, size: 'stretch',
  // telefonda minWidth bir betli rejimga o'tish chegarasi: kitob eni < 2 × minWidth bo'lsa — bitta bet
  minWidth: phone ? 400 : 120, maxWidth: 1000, minHeight: 170, maxHeight: 1414,
  showCover: true, usePortrait: phone, maxShadowOpacity: 0.45,
  mobileScrollSupport: false, flippingTime: 800, drawShadow: true,
  useMouseEvents: false, // sahifani bosib/sudrab varaqlash o'chiq — faqat ← → tugmalari (rang/o'lcham bosilganda varaqlanmasin)
});
pf.loadFromHTML(book.querySelectorAll('.page'));
book.style.minWidth = ''; // PageFlip minWidth'ni CSS min-width qilib ham qo'yadi — telefonda ekrandan chiqib ketmasin

const total = pf.getPageCount();
function update(i) {
  document.body.classList.toggle('at-start', i === 0);
  document.body.classList.toggle('at-end', i >= total - 1);
  const wide = pf.getOrientation() === 'landscape';
  wrap.classList.toggle('front', wide && i === 0);
  wrap.classList.toggle('back', wide && i >= total - 1);
  history.replaceState(null, '', i ? `#${i + 1}` : location.pathname + location.search);
}
const wrap = document.querySelector('.book-wrap');
pf.on('flip', (e) => update(e.data));
pf.on('changeOrientation', () => update(pf.getCurrentPageIndex()));
// Muqovani varaqlay boshlaganda kitob o'rtaga suriladi; varaqlash bekor bo'lsa joyiga qaytadi
pf.on('changeState', (e) => {
  if (e.data === 'read') update(pf.getCurrentPageIndex());
  else wrap.classList.remove('front', 'back');
});
const start = Math.max(0, Math.min(total - 1, (parseInt(location.hash.slice(1), 10) || 1) - 1));
if (start) pf.turnToPage(start);
update(start);

document.getElementById('side-prev').onclick = () => pf.flipPrev();
document.getElementById('side-next').onclick = () => pf.flipNext();
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') pf.flipNext();
  if (e.key === 'ArrowLeft') pf.flipPrev();
});

// Tanlangan po'lat/rang/o'lchamni ko'rsatadi; bu rangda yo'q o'lcham bo'lsa eng yaqiniga o'tadi
function showVariant(page, s) {
  const colors = AVAIL[s.slug];
  if (!colors[s.color]) s.color = Object.keys(colors)[0];
  const sizes = colors[s.color];
  if (!sizes.includes(s.size)) {
    const want = parseInt(s.size, 10);
    s.size = sizes.reduce((a, b) => (Math.abs(parseInt(b, 10) - want) < Math.abs(parseInt(a, 10) - want) ? b : a));
  }
  const file = `${s.slug}-${s.color}-${s.size}`;
  // Suvli sushilka: 40–50 sm — 1 ta quloq, 60–100 sm — 2 ta quloq
  const ear = page.querySelector('.ear-chip');
  if (ear) ear.textContent = `${parseInt(s.size, 10) <= 50 ? 1 : 2} ta quloq`;
  const pic = page.querySelector('.pp-img');
  pic.src = `img/p/${file}.webp?v=${IMG_V}`;
  // Sushilka bo'yi rasmda ham sezilsin: 40 sm pastroq, 100 sm to'liq balandlikda (dugalarda emas)
  // M: 52 sm eng baland, 78 sm eng past (100%, 81%, 67%) — eni hammasida bir xil (46 sm)
  // Kvadrat (suvli va elektr) bo'yiga juda katta ko'rinardi — 15% kichikroq
  const k = /kvadrat$/.test(s.slug) ? 0.85 : 1;
  // Dugalar: o'lcham kattalashsa rasm ham kattalashadi (eng kichigi 62%, eng kattasi 100%)
  if (s.slug.startsWith('d-')) {
    const ws = sizes.map((z) => parseInt(z, 10)), lo = Math.min(...ws), hi = Math.max(...ws), w = parseInt(s.size, 10);
    pic.style.maxWidth = `${hi > lo ? 62 + 38 * (w - lo) / (hi - lo) : 100}%`;
  }
  pic.style.maxHeight = s.slug.startsWith('d-') ? '' : s.slug === 'm' ? `${100 * (130 - parseInt(s.size, 10)) / 78}%` : `${k * (55 + 0.45 * parseInt(s.size, 10))}%`;
  document.querySelectorAll(`.sw[data-for="${s.base}"] button`).forEach((b) => {
    b.disabled = !colors[b.dataset.color];
    b.classList.toggle('on', b.dataset.color === s.color);
  });
  page.querySelectorAll('.pp-sizes button').forEach((b) => {
    b.disabled = !sizes.includes(b.dataset.size);
    b.classList.toggle('on', b.dataset.size === s.size);
  });
  // O'ng sahifadagi o'lchamli varaq ham shu tanlovga o'tadi
  const spec = document.querySelector(`.spec-img[data-for="${s.base}"]`);
  if (spec) spec.src = `img/s/${file}.webp?v=${IMG_V}`;
}
document.querySelectorAll('.pp-stage[data-base]').forEach((st) => showVariant(st.closest('.pg'), st.dataset));

// Sushilka rasmini bosganda — butun ekranga katta rasm bo'lib ochiladi (telefonda burilmagan holda)
const lb = document.createElement('div');
lb.className = 'lb'; lb.hidden = true;
lb.innerHTML = '<button class="lb-x" aria-label="Yopish">&#x2715;</button><img alt="">';
document.body.appendChild(lb);
const lbImg = lb.querySelector('img');
const lbShow = (on, src = '', alt = '', spec = false) => {
  if (on) { lbImg.src = src; lbImg.alt = alt; lb.classList.toggle('spec', spec); }
  lb.hidden = !on;
};
lb.addEventListener('click', () => lbShow(false));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') lbShow(false); });
const ZOOM = '.pp-img, .spec-img'; // faqat sushilka sahifalari (muqova va reklama rasmlari ochilmaydi)

// Kitob ichidagi tugmalar: rang, po'lat, o'lcham va mundarija
document.addEventListener('click', (e) => {
  const z = e.target.closest(ZOOM);
  if (z && !lb.contains(z)) { lbShow(true, z.currentSrc || z.src, z.alt, z.classList.contains('spec-img')); return; }
  // 201 varag'idagi rang tugmasi — faqat shu varaqni almashtiradi
  const sp = e.target.closest('.sw-spec button');
  if (sp) {
    const box = sp.closest('.sw-spec');
    box.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b === sp));
    sp.closest('.pg').querySelector('.spec-img').src = `img/s/${box.dataset.spec}-${sp.dataset.color}-${box.dataset.size}.webp?v=${IMG_V}`;
    return;
  }
  const pick = e.target.closest('.sw button, .st button, .pp-sizes button');
  if (pick) {
    // o'ng betdagi rang tugmasi — chap betdagi mahsulot sahnasiga ulanadi
    const owner = pick.closest('.sw[data-for]');
    const stage = owner ? document.querySelector(`.pp-stage[data-base="${owner.dataset.for}"]`) : pick.closest('.pg').querySelector('.pp-stage');
    const page = stage.closest('.pg');
    const s = stage.dataset;
    if (pick.dataset.color) s.color = pick.dataset.color;
    if (pick.dataset.slug) {
      s.slug = pick.dataset.slug;
      page.querySelectorAll('.st button').forEach((b) => b.classList.toggle('on', b === pick));
    }
    if (pick.dataset.size) s.size = pick.dataset.size;
    showVariant(page, s);
    return;
  }
  const go = e.target.closest('[data-go]');
  if (go) pf.flip(+go.dataset.go);
});

// Aloqa oynasi: #aloqa bilan ochiladi — 39-sahifadagi bitta QR. print.html da bu oyna yo'q.
const ct = document.getElementById('ct');
if (ct) {
  document.getElementById('ct-qr').innerHTML = qr(CONTACT_QR, CONTACT_URL ? 'M' : 'L'); // 39-sahifadagi bilan bir xil QR
  const show = (on) => { ct.hidden = !on; };
  document.getElementById('ct-x').onclick = () => show(false);
  ct.addEventListener('click', (e) => { if (e.target === ct) show(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') show(false); });
  if (OPEN_CONTACT) show(true);
}

// Ochilish animatsiyasi
requestAnimationFrame(() => document.body.classList.add('loaded'));