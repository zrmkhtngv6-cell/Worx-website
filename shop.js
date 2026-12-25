// WORX Shop. Settings, sections and products live in shop-products.js (STORE, SECTIONS, PRODUCTS)

const lang = document.documentElement.lang === 'ar' ? 'ar' : 'en';

// Text set from script, per page language (index.html = en, ar.html = ar)
const STRINGS = {
  en: {
    openMenu: 'Open menu', closeMenu: 'Close menu',
    searchTitle: q => (q ? `Results for “${q}”` : 'All products'),
    backToWorx: 'About WORX', home: 'about.html',
    slide: (n, total) => `Slide ${n} of ${total}`,
    products: n => `${n} product${n === 1 ? '' : 's'}`,
    money: n => `${n.toLocaleString('en-US')} EGP`,
    hidden: 'xxxx EGP',
    priceOnRequest: 'Price on request',
    size: z => `Size: ${z.dia ? `${z.dia} cm diameter × ${z.h} cm high` : `${z.w} × ${z.d} × ${z.h} cm (W × D × H)`}${z.per === 'each' ? ', each piece' : z.per === 'set' ? ', both pieces together' : ''}`,
    customSize: 'Can be made in the size that suits you',
    stepTotal: '<strong>1.</strong> Tap "Send order". We\'ll reply on WhatsApp with your order total.',
    doneTotal: 'Your order <strong class="js-order-id"></strong> is ready in WhatsApp. Send it, and we\'ll reply with the total to transfer.',
    comingSoon: 'Coming soon',
    freeQuote: 'Get your free quote',
    visitKids: 'Visit WORX Kids',
    waQuote: 'Hello WORX, I would like a free quote for a kitchen.', waName: 'Name', waPhone: 'Phone', waAddress: 'Address', waMessage: 'Message',
    waKids: "Hello WORX, I'm interested in WORX Kids. What do you have?",
    waSection: name => `Hello WORX, I'm looking for something from ${name}. What do you have?`,
    addToCart: 'Add to cart',
    viewDetails: name => `View details: ${name}`,
    photo: n => `Photo ${n}`,
    askWhatsApp: 'Ask on WhatsApp',
    added: name => `${name} added to your cart`,
    copied: 'Copied',
    decrease: 'Decrease quantity', increase: 'Increase quantity', remove: 'Remove',
    deliveryLater: 'Confirmed on WhatsApp',
    free: 'Free',
    freeCairo: 'Free in Cairo',
    payNow: total => `Pay ${total} now`,
    starting: 'Opening secure payment…',
    payFailed: 'The payment didn\'t go through. Please try again, or choose InstaPay.',
    payCancelled: 'Payment cancelled. Your cart is still here.',
    plusDelivery: ' + delivery',
    promoOk: amount => `Code applied: ${amount} off`,
    promoBad: "This code isn't valid. Check it and try again.",
    promoExpired: 'This code has expired.',
    promoRemove: 'Remove',
    waIntro: 'Hello WORX, I have a question about the shop.',
    waAsk: name => `Hello WORX, I'm interested in the ${name}. Could you send me the price and details?`,
    order: {
      title: id => `New order ${id}`,
      subtotal: 'Subtotal', delivery: 'Delivery', total: 'Total',
      name: 'Name', phone: 'Phone', zone: 'Delivery to', area: 'Area', address: 'Address', notes: 'Notes',
      payment: bank => `Payment: InstaPay transfer to the ${bank} account (screenshot attached)`,
      paymentAsk: 'Payment: InstaPay (please send me your payment details)',
      paymentAfter: 'Payment: InstaPay, after you confirm the delivery fee',
      paymentTotal: 'Payment: InstaPay, after you confirm the total',
      paymentPaid: (amount, ref) => `Payment: Card — PAID ${amount} online (Geidea, reference ${ref})`,
      discount: 'Discount', promo: 'Promo code',
    },
  },
  ar: {
    openMenu: 'فتح القائمة', closeMenu: 'إغلاق القائمة',
    searchTitle: q => (q ? `نتائج البحث عن «${q}»` : 'كل المنتجات'),
    backToWorx: 'عن WORX', home: 'about-ar.html',
    slide: (n, total) => `الشريحة ${n} من ${total}`,
    products: n => (n === 2 ? 'منتجان' : n >= 3 && n <= 10 ? `${n} منتجات` : `${n} منتج`),
    money: n => `${n.toLocaleString('en-US')} ج.م`,
    hidden: 'xxxx ج.م',
    priceOnRequest: 'السعر عند الطلب',
    size: z => `المقاس: ${z.dia ? `قطر ${z.dia} × ارتفاع ${z.h} سم` : `${z.w} × ${z.d} × ${z.h} سم (عرض × عمق × ارتفاع)`}${z.per === 'each' ? '، للقطعة الواحدة' : z.per === 'set' ? '، القطعتين مع بعض' : ''}`,
    customSize: 'ممكن نعمله بالمقاس اللي يناسبك',
    stepTotal: '<strong>١.</strong> اضغط "أرسل الطلب"، وسنرد عليك على واتساب بإجمالي طلبك.',
    doneTotal: 'طلبك <strong class="js-order-id"></strong> جاهز في واتساب. أرسله وسنرد عليك بالإجمالي المطلوب تحويله.',
    comingSoon: 'قريباً',
    freeQuote: 'اطلب عرض سعر مجاني',
    visitKids: 'زور WORX Kids',
    waQuote: 'مرحباً WORX، أود الحصول على عرض سعر مجاني لمطبخ.', waName: 'الاسم', waPhone: 'الهاتف', waAddress: 'العنوان', waMessage: 'الرسالة',
    waKids: 'مرحباً WORX، أنا مهتم بـ WORX Kids. ماذا لديكم؟',
    waSection: name => `مرحباً WORX، أبحث عن منتج من قسم ${name}. ماذا لديكم؟`,
    addToCart: 'أضف إلى السلة',
    viewDetails: name => `عرض التفاصيل: ${name}`,
    photo: n => `صورة ${n}`,
    askWhatsApp: 'اسأل عبر واتساب',
    added: name => `تمت إضافة ${name} إلى السلة`,
    copied: 'تم النسخ',
    decrease: 'تقليل الكمية', increase: 'زيادة الكمية', remove: 'حذف',
    deliveryLater: 'يُحدد عبر واتساب',
    free: 'مجاني',
    freeCairo: 'مجاني داخل القاهرة',
    payNow: total => `ادفع ${total} الآن`,
    starting: 'جاري فتح صفحة الدفع الآمنة…',
    payFailed: 'لم تتم عملية الدفع. حاول مرة أخرى أو اختر إنستاباي.',
    payCancelled: 'تم إلغاء الدفع. سلتك لسه موجودة.',
    plusDelivery: ' + التوصيل',
    promoOk: amount => `تم تطبيق الكود: خصم ${amount}`,
    promoBad: 'الكود ده مش صحيح. راجعه وجرب تاني.',
    promoExpired: 'الكود ده انتهت صلاحيته.',
    promoRemove: 'إزالة',
    waIntro: 'مرحباً WORX، عندي سؤال عن المتجر.',
    waAsk: name => `مرحباً WORX، أنا مهتم بـ ${name}. هل يمكنكم إرسال السعر والتفاصيل؟`,
    order: {
      title: id => `طلب جديد ${id}`,
      subtotal: 'المجموع', delivery: 'التوصيل', total: 'الإجمالي',
      name: 'الاسم', phone: 'الهاتف', zone: 'التوصيل إلى', area: 'المنطقة', address: 'العنوان', notes: 'ملاحظات',
      payment: bank => `الدفع: تحويل إنستاباي إلى حساب ${bank} (مرفق صورة التحويل)`,
      paymentAsk: 'الدفع: إنستاباي (برجاء إرسال بيانات الدفع)',
      paymentAfter: 'الدفع: إنستاباي، بعد تأكيد رسوم التوصيل',
      paymentTotal: 'الدفع: إنستاباي، بعد تأكيد الإجمالي',
      paymentPaid: (amount, ref) => `الدفع: بالكارت — تم دفع ${amount} أونلاين (Geidea، المرجع ${ref})`,
      discount: 'الخصم', promo: 'كود الخصم',
    },
  },
};
const t = STRINGS[lang];
const waLink = text => `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(text)}`;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $ = id => document.getElementById(id);
// A product's price is shown unless prices are hidden and the product isn't marked showPrice
const priceShown = p => !STORE.hidePrices || !!p.showPrice;
const byId = Object.fromEntries(PRODUCTS.map(p => [p.id, p]));
const forSale = p => p && typeof p.price === 'number';

// Menu button (small screens): opens the menu under the header
const catsNav = $('catsNav');
const navToggle = $('navToggle');
const setMenu = open => {
  catsNav.classList.toggle('is-open', open);
  navToggle.setAttribute('aria-expanded', open);
  navToggle.setAttribute('aria-label', open ? t.closeMenu : t.openMenu);
};
navToggle.addEventListener('click', () => setMenu(!catsNav.classList.contains('is-open')));
catsNav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });

// Header shadow on scroll
const header = document.querySelector('.header');
const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 10);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ---------- Product grid ----------
const priceHtml = p => {
  // Until real prices are added, products without one show the xxxx placeholder
  if (!forSale(p)) return `<span class="price">${t.hidden}</span>`;
  if (!priceShown(p)) return `<span class="price">${t.hidden}</span>`;
  const old = p.oldPrice ? `<s>${t.money(p.oldPrice)}</s> ` : '';
  return `<span class="price">${old}${t.money(p.price)}</span>`;
};
const imgSrc = file => `assets/img/products/${esc(file)}`;
const actionHtml = p => (forSale(p)
  ? `<button class="btn btn--dark product__add" data-id="${esc(p.id)}">${t.addToCart}</button>`
  : `<a class="btn btn--soft" href="${waLink(t.waAsk(p.name[lang]))}" target="_blank" rel="noopener">${t.askWhatsApp}</a>`);
const cardHtml = p => `
  <article class="product">
    <button type="button" class="product__img" data-open="${esc(p.id)}" aria-label="${esc(t.viewDetails(p.name[lang]))}">
      <img src="${imgSrc(p.images[0])}" alt="" width="400" height="400" loading="lazy">
      ${p.images[1] ? `<img class="product__img-alt" src="${imgSrc(p.images[1])}" alt="" width="400" height="400" loading="lazy">` : ''}
      ${p.badge ? `<span class="badge">${esc(p.badge[lang])}</span>` : ''}
    </button>
    <h3><button type="button" class="product__name" data-open="${esc(p.id)}">${esc(p.name[lang])}</button></h3>
    <p>${esc(p.desc[lang])}</p>
    ${p.size ? `<p class="product__size">${esc(t.size(p.size))}<br><span>${t.customSize}</span></p>` : ''}
    <div class="product__foot">
      ${priceHtml(p)}
      ${actionHtml(p)}
    </div>
  </article>`;

// ---------- Shop: section grid and section pages (#shop/<section id>, #search?q=…) ----------
const sectionById = Object.fromEntries(SECTIONS.map(s => [s.id, s]));
const inSection = id => PRODUCTS.filter(p => p.section === id);
// Special sections: kind 'quote' (free-quote form) and kind 'kids' (WORX Kids, linked once its site is live)
const productSections = SECTIONS.filter(s => !s.kind);
// link is one address, or { en, ar } so each language opens its own page
const kidsLink = s => s.kind === 'kids' && s.link && (typeof s.link === 'string' ? s.link : s.link[lang]);
const sectionCount = id => {
  const s = sectionById[id];
  if (s.kind === 'quote') return t.freeQuote;
  if (kidsLink(s)) return t.visitKids;
  const n = inSection(id).length;
  return n ? t.products(n) : t.comingSoon;
};
const sectionHref = s => (kidsLink(s) ? `${esc(kidsLink(s))}" target="_blank" rel="noopener` : `#shop/${esc(s.id)}`);
const showSoon = s => !s.kind ? !inSection(s.id).length : s.kind === 'kids' && !kidsLink(s);
// A section's picture: its photo if it has one, else its line icon
const iconSvg = s => `<svg viewBox="0 0 24 24" aria-hidden="true">${s.icon}</svg>`;
const photoSrc = file => (file.includes('/') ? `assets/img/${esc(file)}` : imgSrc(file));
const sectionPic = (s, size) => (s.photo
  ? `<img src="${photoSrc(s.photo)}" alt="" width="${size}" height="${size}" loading="lazy">`
  : iconSvg(s));

$('sections').innerHTML = SECTIONS.map(s => `
  <li><a href="${sectionHref(s)}" class="sec-tile">
    <span class="sec-tile__pic${s.photo ? ' has-photo' : ''}">${sectionPic(s, 400)}${showSoon(s) ? `<span class="sec-tile__soon">${t.comingSoon}</span>` : ''}</span>
    <span class="sec-tile__name">${esc(s.name[lang])}</span>
    <span class="sec-tile__blurb">${esc(s.blurb[lang])}</span>
    <span class="sec-tile__count">${sectionCount(s.id)}</span>
  </a></li>`).join('');

// Menu under the header: every section, then a link back to the main site
$('catsMenu').insertAdjacentHTML('beforeend', SECTIONS.map(s => `<li><a href="${sectionHref(s)}" data-nav="${esc(s.id)}">${esc((s.short || s.name)[lang])}</a></li>`).join('')
  + `<li><a href="${t.home}" class="cats__back">${esc(t.backToWorx)}</a></li>`);

// Round category icons under the menu
$('circles').innerHTML = SECTIONS.map(s => `<li><a href="${sectionHref(s)}" class="circle"><span class="circle__img${s.photo ? ' has-photo' : ''}">${sectionPic(s, 200)}</span><span class="circle__name">${esc((s.short || s.name)[lang])}</span></a></li>`).join('');

// Search: matches words in English and Arabic names, descriptions and section names
const norm = str => String(str).toLowerCase()
  .replace(/[ً-ْـ]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/['’]/g, '');
const searchText = Object.fromEntries(PRODUCTS.map(p => {
  const sec = sectionById[p.section];
  return [p.id, norm([p.name.en, p.name.ar, p.desc.en, p.desc.ar, sec && sec.name.en, sec && sec.name.ar].join(' '))];
}));
const searchProducts = (q, cat) => {
  const words = norm(q).split(/\s+/).filter(Boolean);
  return PRODUCTS.filter(p => (!cat || p.section === cat) && words.every(w => searchText[p.id].includes(w)));
};
$('searchCat').insertAdjacentHTML('beforeend', productSections.map(s => `<option value="${esc(s.id)}">${esc(s.name[lang])}</option>`).join(''));
$('searchForm').addEventListener('submit', e => {
  e.preventDefault();
  const q = $('searchInput').value.trim();
  const cat = $('searchCat').value;
  const hash = q ? `#search?q=${encodeURIComponent(q)}${cat ? `&c=${cat}` : ''}` : cat ? `#shop/${cat}` : '#shop';
  if (location.hash === hash) { if (renderShop()) showShop(); } else location.hash = hash;
  $('searchInput').blur();
});

// What the shop shows for the current address
const currentView = () => {
  const h = location.hash;
  if (h.startsWith('#search')) {
    const params = new URLSearchParams(h.split('?')[1] || '');
    const q = (params.get('q') || '').trim();
    const cat = sectionById[params.get('c')] ? params.get('c') : '';
    $('searchInput').value = q;
    $('searchCat').value = cat;
    return { id: 'search', name: t.searchTitle(q), items: searchProducts(q, cat), search: true };
  }
  const m = h.match(/^#shop\/([\w-]+)/);
  const s = m && sectionById[m[1]];
  return s ? { id: s.id, name: s.name[lang], section: s, items: inSection(s.id) } : null;
};
const renderShop = () => {
  const v = currentView();
  $('shopHome').hidden = !!v;
  $('shopSection').hidden = !v;
  document.querySelectorAll('[data-nav]').forEach(l => l.classList.toggle('is-active', l.dataset.nav === (v ? v.id : location.hash === '#shop' ? 'home' : '')));
  if (!v) return false;
  $('secIcon').hidden = !v.section;
  if (v.section) $('secIcon').innerHTML = sectionPic(v.section, 200);
  $('secName').textContent = v.name;
  $('productCount').textContent = v.items.length ? t.products(v.items.length) : v.search ? t.products(0) : t.comingSoon;
  $('products').innerHTML = v.items.map(cardHtml).join('');
  const kind = v.section && v.section.kind;
  $('secEmpty').hidden = v.items.length > 0 || !!kind;
  $('secQuote').hidden = kind !== 'quote';
  $('secKids').hidden = kind !== 'kids';
  if (kind === 'quote') $('productCount').textContent = t.freeQuote;
  if (kind === 'kids') {
    $('kidsGo').href = kidsLink(v.section) || waLink(t.waKids);
    $('kidsGo').textContent = kidsLink(v.section) ? t.visitKids : t.askWhatsApp;
  }
  $('secSoon').hidden = !!v.search;
  $('noResults').hidden = !v.search;
  $('secAsk').href = waLink(v.search ? t.waIntro : t.waSection(v.name));
  return true;
};
const showShop = () => {
  $('shop').scrollIntoView();
  $('secName').focus({ preventScroll: true });
};
window.addEventListener('hashchange', () => { if (renderShop()) showShop(); });
// Opening a shared section link (…#shop/shelves) goes straight to that section
if (renderShop()) requestAnimationFrame(() => $('shop').scrollIntoView());

// ---------- Banner slider (arrows and dots appear once there is more than one slide) ----------
(() => {
  const slides = [...document.querySelectorAll('.slide')];
  const box = $('slider');
  if (slides.length < 2) { box.classList.add('is-single'); return; }
  let cur = 0;
  let timer = null;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce), (max-width: 760px)').matches;
  $('slideDots').innerHTML = slides.map((_, i) => `<button type="button" aria-label="${esc(t.slide(i + 1, slides.length))}"></button>`).join('');
  const dots = [...$('slideDots').children];
  const go = i => {
    cur = (i + slides.length) % slides.length;
    slides.forEach((sl, j) => {
      sl.classList.toggle('is-active', j === cur);
      sl.setAttribute('aria-hidden', j !== cur);
      [sl, ...sl.querySelectorAll('a')].filter(el => el.matches('a')).forEach(a => { a.tabIndex = j === cur ? 0 : -1; });
    });
    dots.forEach((d, j) => d.setAttribute('aria-current', j === cur));
  };
  const start = () => { if (!reduce) { clearInterval(timer); timer = setInterval(() => go(cur + 1), 6000); } };
  const stop = () => clearInterval(timer);
  $('slidePrev').addEventListener('click', () => { go(cur - 1); start(); });
  $('slideNext').addEventListener('click', () => { go(cur + 1); start(); });
  dots.forEach((d, j) => d.addEventListener('click', () => { go(j); start(); }));
  box.addEventListener('mouseenter', stop);
  box.addEventListener('mouseleave', start);
  box.addEventListener('focusin', stop);
  box.addEventListener('focusout', start);
  let x0 = null;
  box.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    x0 = null;
    if (Math.abs(dx) < 40) return;
    const forward = lang === 'ar' ? dx > 0 : dx < 0;
    go(cur + (forward ? 1 : -1));
    start();
  });
  go(0);
  start();
})();

// ---------- Product details window ----------
const modal = $('productModal');
let modalReturn = null;
const showPhoto = (p, i) => {
  $('pmImg').src = imgSrc(p.images[i]);
  $('pmThumbs').querySelectorAll('button').forEach((b, j) => b.classList.toggle('is-active', j === i));
};
const openProduct = id => {
  const p = byId[id];
  modalReturn = document.activeElement;
  $('pmCat').textContent = sectionById[p.section].name[lang];
  $('pmName').textContent = p.name[lang];
  $('pmPrice').innerHTML = priceHtml(p);
  $('pmLong').textContent = (p.long || p.desc)[lang];
  // Size lines come first, then any extra details
  const details = [...(p.size ? [t.size(p.size), t.customSize] : []), ...(p.details ? p.details[lang] : [])];
  $('pmDetails').innerHTML = details.map(d => `<li>${esc(d)}</li>`).join('');
  $('pmDetails').hidden = !details.length;
  $('pmAction').innerHTML = actionHtml(p).replace('product__add', 'product__add product__add--modal');
  $('pmThumbs').innerHTML = p.images.length > 1
    ? p.images.map((f, i) => `<button type="button" data-photo="${i}" aria-label="${t.photo(i + 1)}"><img src="${imgSrc(f)}" alt="" width="72" height="72"></button>`).join('')
    : '';
  $('pmThumbs').onclick = e => { const b = e.target.closest('[data-photo]'); if (b) showPhoto(p, Number(b.dataset.photo)); };
  showPhoto(p, 0);
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  modal.querySelector('.modal__close').focus();
};
const closeProduct = () => {
  modal.hidden = true;
  document.body.style.overflow = '';
  if (modalReturn) modalReturn.focus();
};
$('products').addEventListener('click', e => { const b = e.target.closest('[data-open]'); if (b) openProduct(b.dataset.open); });
modal.querySelectorAll('[data-close-modal]').forEach(el => el.addEventListener('click', closeProduct));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !modal.hidden) closeProduct(); });

// ---------- Cart (kept in this browser between visits) ----------
const CART_KEY = 'worx-shop-cart';
let cart = {};
let sentPayMode = null;
// The promo code applied to this order: { code, amount } or null
let promo = null;
// Card payment is offered once the payments Worker is set up (STORE.paymentsUrl) and every price is shown
// (and not with a promo code: the payments Worker charges full prices)
const cardOn = () => !!STORE.paymentsUrl && pricesKnown() && !promo;
const payByCard = () => cardOn() && (views.checkout.querySelector('[name="method"]:checked') || {}).value === 'card';
try { cart = JSON.parse(localStorage.getItem(CART_KEY)) || {}; } catch { cart = {}; }
// Drop anything that is no longer for sale
Object.keys(cart).forEach(id => { if (!forSale(byId[id]) || !(cart[id] > 0)) delete cart[id]; });

const saveCart = () => {
  try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch { /* private mode: cart lasts until the page closes */ }
  renderCart();
};
const cartLines = () => Object.entries(cart).map(([id, qty]) => ({ key: id, p: byId[id], qty }));
const subtotal = () => cartLines().reduce((sum, l) => sum + l.p.price * l.qty, 0);
// Delivery depends on the zone picked at checkout (Cairo until they choose)
const deliveryFee = () => ($('zone').value === 'outside' ? STORE.deliveryOutsideCairo : STORE.deliveryCairo);
const deliveryKnown = () => typeof deliveryFee() === 'number';
const deliveryText = () => (!deliveryKnown() ? t.deliveryLater : deliveryFee() === 0 ? t.free : t.money(deliveryFee()));
// A promo code takes a fixed amount off the products, never more than the products cost
const discount = () => (promo && pricesKnown() ? Math.min(promo.amount, subtotal()) : 0);
const total = () => subtotal() - discount() + (deliveryKnown() ? deliveryFee() : 0);
const pricesKnown = () => cartLines().every(l => priceShown(l.p));
const sumText = n => (pricesKnown() ? t.money(n) : t.hidden);
const totalText = () => (pricesKnown() ? t.money(total()) + (deliveryKnown() ? '' : t.plusDelivery) : t.hidden);
// With prices hidden (or delivery unknown) customers send the order first and pay once we confirm the total
const payLater = () => !pricesKnown() || !deliveryKnown();

const drawer = $('cart');
const views = { cart: $('cartView'), checkout: $('checkoutForm'), done: $('orderDone'), paid: $('paidDone') };
const showView = name => {
  Object.entries(views).forEach(([k, el]) => { el.hidden = k !== name; });
  $('toCheckout').hidden = name !== 'cart';
  $('cartFoot').hidden = name === 'done' || name === 'paid' || !cartLines().length;
  if (name !== 'done' && name !== 'paid') renderCart();
};

const laterStep = document.querySelector('.pay [data-pay="later"]');
const laterDone = document.querySelector('.done [data-pay="later"]');
const laterText = { step: laterStep.innerHTML, done: laterDone.innerHTML };

function renderCart() {
  const lines = cartLines();
  const count = lines.reduce((n, l) => n + l.qty, 0);
  $('cartCount').textContent = count;
  $('cartCount').hidden = !count;
  $('cartEmpty').hidden = !!lines.length;
  $('cartItems').innerHTML = lines.map(({ key, p, qty }) => `
    <li class="cart__item">
      <img src="${imgSrc(p.images[0])}" alt="" width="72" height="72">
      <div>
        <p class="cart__name">${esc(p.name[lang])}</p>
        <p class="cart__price">${priceShown(p) ? t.money(p.price) : t.hidden}</p>
        <div class="qty">
          <button type="button" data-qty="${esc(key)}" data-step="-1" aria-label="${t.decrease}">−</button>
          <span>${qty}</span>
          <button type="button" data-qty="${esc(key)}" data-step="1" aria-label="${t.increase}">+</button>
        </div>
      </div>
      <button type="button" class="cart__remove" data-remove="${esc(key)}" aria-label="${t.remove}">×</button>
    </li>`).join('');
  $('subtotal').textContent = sumText(subtotal());
  $('discountRow').hidden = !discount();
  // The row is labelled Discount; in Arabic (right to left) a minus sign would land on the wrong side
  $('discount').textContent = (lang === 'ar' ? '' : '−') + t.money(discount());
  // In the cart (before a zone is chosen) show the Cairo offer
  $('delivery').textContent = views.checkout.hidden && STORE.deliveryCairo === 0 ? t.freeCairo : deliveryText();
  document.querySelectorAll('.js-total').forEach(el => { el.textContent = totalText(); });
  laterStep.innerHTML = pricesKnown() ? laterText.step : t.stepTotal;
  // After an order is sent the cart is empty, so the thank-you note keeps the sent order's mode
  const payMode = sentPayMode || (payLater() ? 'later' : 'now');
  document.querySelectorAll('[data-pay]').forEach(el => { el.hidden = el.dataset.pay !== payMode; });
  // Card: show the card note and "Pay now" instead of the InstaPay steps
  const card = payByCard();
  $('methodBox').hidden = !cardOn();
  $('payCard').hidden = !card;
  $('payInsta').hidden = card;
  $('cardOutside').hidden = deliveryKnown();
  $('sendOrder').hidden = card;
  $('payNow').hidden = !card;
  if (!paying) $('payNow').textContent = t.payNow(t.money(total()));
  // Emptied the cart while checking out: go back to the (empty) cart
  if (!lines.length && !views.checkout.hidden) showView('cart');
  else if (views.done.hidden && views.paid.hidden) $('cartFoot').hidden = !lines.length;
}

let lastFocus = null;
const openCart = () => {
  sentPayMode = null;
  lastFocus = document.activeElement;
  showView('cart');
  drawer.hidden = false;
  document.body.style.overflow = 'hidden';
  drawer.querySelector('.drawer__close').focus();
};
const closeCart = () => {
  drawer.hidden = true;
  document.body.style.overflow = '';
  if (lastFocus) lastFocus.focus();
};
$('cartOpen').addEventListener('click', openCart);
drawer.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', closeCart));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !drawer.hidden) closeCart(); });

let toastTimer;
const toast = msg => {
  const el = $('toast');
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, 2500);
};

document.addEventListener('click', e => {
  const btn = e.target.closest('.product__add');
  if (!btn) return;
  const p = byId[btn.dataset.id];
  cart[p.id] = (cart[p.id] || 0) + 1;
  saveCart();
  if (!modal.hidden) closeProduct();
  toast(t.added(p.name[lang]));
});

$('cartItems').addEventListener('click', e => {
  const q = e.target.closest('[data-qty]');
  const r = e.target.closest('[data-remove]');
  if (q) {
    const id = q.dataset.qty;
    cart[id] = (cart[id] || 0) + Number(q.dataset.step);
    if (cart[id] <= 0) delete cart[id];
  } else if (r) {
    delete cart[r.dataset.remove];
  } else return;
  saveCart();
});

// ---------- Checkout ----------
if (STORE.accountNumber) {
  $('payBank').textContent = STORE.bank;
  $('payName').textContent = STORE.accountName;
  $('payNumber').textContent = STORE.accountNumber;
  $('payMissing').hidden = true;
} else {
  $('payAccount').hidden = true;
}
if (STORE.instapayLink) {
  $('payLink').href = STORE.instapayLink;
  $('payLink').hidden = false;
}
$('copyNumber').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(STORE.accountNumber); toast(t.copied); } catch { /* clipboard not allowed: number is still visible */ }
});

$('toCheckout').addEventListener('click', () => {
  showView('checkout');
  views.checkout.querySelector('input').focus();
});
$('backToCart').addEventListener('click', () => showView('cart'));
$('zone').addEventListener('change', renderCart);
views.checkout.addEventListener('change', e => { if (e.target.name === 'method') renderCart(); });

// Promo codes: only hashes are stored (STORE.promoCodes); same hashing as tools/promo_hash.py
const promoNorm = code => code.toUpperCase().replace(/[^A-Z0-9]/g, '').replace(/O/g, '0');
const promoHash = async code => {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', enc.encode(promoNorm(code)), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode('worx-promo-v1'), iterations: 150000 }, key, 256);
  return [...new Uint8Array(bits)].map(b => b.toString(16).padStart(2, '0')).join('');
};
const promoMsg = (text, ok) => {
  const el = $('promoMsg');
  el.innerHTML = text;
  el.className = 'promo__msg' + (ok ? ' is-ok' : ' is-bad');
  el.hidden = !text;
};
const clearPromo = () => {
  promo = null;
  $('promoInput').value = '';
  $('promoInput').readOnly = false;
  $('promoApply').hidden = false;
  promoMsg('');
};
const applyPromo = async () => {
  const code = $('promoInput').value.trim();
  if (!promoNorm(code)) return;
  $('promoApply').disabled = true;
  let found;
  try {
    const hash = await promoHash(code);
    found = (STORE.promoCodes || []).find(c => c.hash === hash);
  } catch { found = null; }
  $('promoApply').disabled = false;
  if (!found) { promoMsg(t.promoBad); return; }
  // expires is the last day the code works (Cairo time)
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Africa/Cairo' });
  if (found.expires && today > found.expires) { promoMsg(t.promoExpired); return; }
  promo = { code: code.toUpperCase(), amount: found.amount };
  $('promoInput').value = promo.code;
  $('promoInput').readOnly = true;
  $('promoApply').hidden = true;
  promoMsg(`${t.promoOk(t.money(found.amount))} <button type="button" class="link-btn" id="promoRemove">${t.promoRemove}</button>`, true);
  views.checkout.querySelector('[value="instapay"]').checked = true;
  renderCart();
};
$('promoApply').addEventListener('click', applyPromo);
$('promoInput').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); applyPromo(); } });
$('promoMsg').addEventListener('click', e => { if (e.target.id === 'promoRemove') { clearPromo(); renderCart(); } });

// The order as a WhatsApp message
const orderMessage = (id, data, paymentLine) => [
  t.order.title(id),
  '',
  ...cartLines().map(({ p, qty }) => `${qty} × ${p.name[lang]} — ${priceShown(p) ? t.money(p.price * qty) : t.hidden}`),
  '',
  `${t.order.subtotal}: ${sumText(subtotal())}`,
  discount() ? `${t.order.discount}: ${lang === 'ar' ? '' : '−'}${t.money(discount())} (${t.order.promo}: ${promo.code})` : null,
  `${t.order.delivery}: ${deliveryText()}`,
  `${t.order.total}: ${totalText()}`,
  '',
  `${t.order.name}: ${data.get('name')}`,
  `${t.order.phone}: ${data.get('phone')}`,
  `${t.order.zone}: ${$('zone').selectedOptions[0].text}`,
  `${t.order.area}: ${data.get('area')}`,
  `${t.order.address}: ${data.get('address')}`,
  data.get('notes') ? `${t.order.notes}: ${data.get('notes')}` : null,
  '',
  paymentLine,
].filter(l => l !== null).join('\n');
const newOrderId = () => 'WX-' + Date.now().toString(36).slice(-6).toUpperCase();
const finishOrder = (id, view) => {
  document.querySelectorAll('.js-order-id').forEach(el => { el.textContent = id; });
  cart = {};
  clearPromo();
  saveCart();
  views.checkout.reset();
  showView(view);
};

// InstaPay: the order goes to WhatsApp; the customer pays after
const sendOrder = data => {
  const o = t.order;
  const id = newOrderId();
  const link = waLink(orderMessage(id, data, !pricesKnown() ? o.paymentTotal : !deliveryKnown() ? o.paymentAfter : STORE.accountNumber ? o.payment(STORE.bank) : o.paymentAsk));
  window.open(link, '_blank', 'noopener');
  sentPayMode = payLater() ? 'later' : 'now';
  laterDone.innerHTML = pricesKnown() ? laterText.done : t.doneTotal;
  $('orderResend').href = link;
  finishOrder(id, 'done');
};

// Card: the payments Worker prices the cart and opens a Geidea session; Geidea's window takes the card
const GEIDEA_SCRIPT = 'https://www.merchant.geidea.net/hpp/geideaCheckout.min.js';
let geideaLoading = null;
const loadGeidea = () => {
  if (window.GeideaCheckout) return Promise.resolve();
  if (!geideaLoading) {
    geideaLoading = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = GEIDEA_SCRIPT;
      s.onload = resolve;
      s.onerror = () => { geideaLoading = null; reject(new Error('script')); };
      document.head.appendChild(s);
    });
  }
  return geideaLoading;
};
let paying = false;
const setPaying = on => {
  paying = on;
  $('payNow').disabled = on;
  $('payNow').textContent = on ? t.starting : t.payNow(t.money(total()));
};
const payCard = async data => {
  if (paying) return;
  setPaying(true);
  const id = newOrderId();
  try {
    const [res] = await Promise.all([
      fetch(`${STORE.paymentsUrl.replace(/\/$/, '')}/session`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          reference: id, lang, zone: $('zone').value,
          items: cartLines().map(l => ({ id: l.p.id, qty: l.qty })),
        }),
      }),
      loadGeidea(),
    ]);
    const r = await res.json().catch(() => ({}));
    if (!res.ok || !r.sessionId) throw new Error(r.error || 'session');
    const paidLine = t.order.paymentPaid(t.money(r.amount), r.reference);
    const onSuccess = () => {
      setPaying(false);
      $('paidWa').href = waLink(orderMessage(r.reference, data, paidLine));
      finishOrder(r.reference, 'paid');
    };
    const onError = () => { setPaying(false); toast(t.payFailed); };
    const onCancel = () => { setPaying(false); toast(t.payCancelled); };
    new window.GeideaCheckout(onSuccess, onError, onCancel).startPayment(r.sessionId);
  } catch (err) {
    setPaying(false);
    toast(t.payFailed);
  }
};

views.checkout.addEventListener('submit', e => {
  e.preventDefault();
  const data = new FormData(e.target);
  if (payByCard()) payCard(data); else sendOrder(data);
});
renderCart();

// ---------- Rest of the page ----------

// Fade blocks in as they scroll into view
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.sections li, .section__head').forEach(el => {
  el.classList.add('reveal');
  revealObserver.observe(el);
});

// Kitchen quote form → WhatsApp
$('quoteForm').addEventListener('submit', e => {
  e.preventDefault();
  const data = new FormData(e.target);
  const lines = [
    t.waQuote,
    `${t.waName}: ${data.get('name')}`,
    `${t.waPhone}: ${data.get('phone')}`,
    data.get('address') && `${t.waAddress}: ${data.get('address')}`,
    data.get('message') && `${t.waMessage}: ${data.get('message')}`,
  ].filter(Boolean);
  window.open(waLink(lines.join('\n')), '_blank', 'noopener');
});

// WhatsApp buttons open a chat with a first message ready
document.querySelector('.fab').href = waLink(t.waIntro);
$('contactWa').href = waLink(t.waIntro);

$('year').textContent = new Date().getFullYear();
