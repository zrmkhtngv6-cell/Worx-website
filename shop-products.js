// ============================================================
//  WORX Shop settings and product list
//  Edit this file to add products, change prices or update
//  payment details. Both index.html and ar.html (the shop pages) use it.
// ============================================================

const STORE = {
  // true = show "xxxx EGP" instead of prices, except for products marked showPrice: true
  hidePrices: false,
  // WhatsApp number that receives orders (international format, digits only)
  whatsapp: '201117776327',
  // Bank account customers transfer to with InstaPay. Leave accountNumber empty to send the details on WhatsApp instead.
  bank: 'EBank (Export Development Bank of Egypt)',
  accountName: 'WORX',
  accountNumber: '2020302314501016',
  // Optional InstaPay payment link (starts with https://ipn.eg/...). Leave empty if you don't have one.
  instapayLink: '',
  // Delivery fees in EGP: 0 = free, null = confirmed on WhatsApp
  deliveryCairo: 0,
  deliveryOutsideCairo: null,
  // Card payments: the address of the WORX payments Worker (see payments/README.md). Empty = card payment off.
  // Promo codes: a fixed discount in EGP, one code per order. Only a hash of each code is stored here
  // (make one with: python3 tools/promo_hash.py CODE). Optional expires: 'YYYY-MM-DD' = last day it works.
  // The site can't tell if a code was already used: the code is written in the WhatsApp order, so check it there.
  promoCodes: [
    { amount: 2000, hash: 'fd7639f2d42a015aa3880b2261a666a3a49696ee1114803874c5c3e0e6e1b069' },
    { amount: 3000, hash: '7f0d04801a3d2f81fa9894e13ce3c92fc7bb41bc14d2458c0932790a8b7dd720' },
    { amount: 4000, hash: 'ccaa5076f8447612e6d3da9560605b8d98b8217d4bf1a516b74ead95eb692ef6' },
    { amount: 5000, hash: '968f15f1b1061fa82d8d4e7267267cb2be61e20634009af23fc4b1961a35ad36' },
    { amount: 6000, hash: 'df07e1834d985509e19f4d1032cdaf26f094760cc3bae008d187129cc209cdcf' },
    { amount: 7000, hash: '45e7de1bd708b38365a5733d7a60ee0f8a7e381794297e7af3de289aafaf3875' },
    { amount: 8000, hash: '9a4b49a55049efa1506a7574aae744e1edb609ac63ef20116c0e305d90ccd816' },
    { amount: 16000, hash: '645acbde0040c8088e3eaff8a5a8f3e5db6f74b4e7456eedd5b543b06ab50d18' },
  ],
  paymentsUrl: '', // paused; to switch card payments back on: 'https://worx-payment.worx-eg.workers.dev'
};

// Shop sections, in the order they appear.
//   short: the name under the round icon at the top of the page
//   icon: a simple line drawing (24x24 SVG paths) used until the section has a photo
//   photo: optional picture for the round icon and the section tile (in assets/img/products/, or a path under assets/img/)
//   kind: 'quote' = no products, the section shows the free-quote form instead
//         'kids'  = the WORX Kids section; set link to the WORX Kids website to send customers there
const SECTIONS = [
  { id: 'kitchens', kind: 'quote', photo: 'kitchens.jpg', short: { en: 'Kitchens', ar: 'مطابخ' }, name: { en: 'Kitchens', ar: 'مطابخ' },
    blurb: { en: 'Custom kitchens made in our factory. Get your free quote.', ar: 'مطابخ حسب الطلب من مصنعنا. اطلب عرض سعر مجاني.' },
    icon: '<path d="M3 10h18v10H3zM3 14h18M8 10v10M16 10v10M6 6h4M14 6h4M5 3h14v3H5z"/>' },
  { id: 'side-tables', photo: 'cube-side-table.jpg', short: { en: 'Side Tables', ar: 'طاولات جانبية' }, name: { en: 'Side Tables', ar: 'طاولات جانبية' },
    blurb: { en: 'Compact tables for beside the sofa or bed.', ar: 'طاولات صغيرة بجانب الكنبة أو السرير.' },
    icon: '<path d="M5 7h14M7 7v13M17 7v13M7 13h10"/>' },
  { id: 'tv-units', photo: 'black-walnut-tv-unit.jpg', short: { en: 'TV Units', ar: 'وحدات تلفزيون' }, name: { en: 'TV Units', ar: 'وحدات تلفزيون' },
    blurb: { en: 'Wall and floor units with storage and lighting.', ar: 'وحدات حائط وأرضية بتخزين وإضاءة.' },
    icon: '<rect x="5" y="3" width="14" height="8" rx="1"/><path d="M2 15h20v5H2zM12 15v5"/>' },
  { id: 'coffee-tables', photo: 'lattice-glass-coffee-table.jpg', short: { en: 'Coffee Tables', ar: 'طاولات قهوة' }, name: { en: 'Coffee Tables', ar: 'طاولات قهوة' },
    blurb: { en: 'Centre tables for your living room.', ar: 'طاولات وسط لغرفة المعيشة.' },
    icon: '<path d="M3 11h18M5 11l-1 7M19 11l1 7M8 15h8"/>' },
  { id: 'pot-holders', photo: 'walnut-plant-stand.jpg', short: { en: 'Pot Holders', ar: 'حوامل زرع' }, name: { en: 'Pot Holders', ar: 'حوامل زرع' },
    blurb: { en: 'Stands and holders for your plants.', ar: 'حوامل واستاندات لنباتاتك.' },
    icon: '<path d="M12 3c-3 2-3 5 0 6 3-1 3-4 0-6zM6 12h12l-2 9H8z"/>' },
  { id: 'shelves', photo: 'wooden-ladder-shelf.jpg', short: { en: 'Shelves', ar: 'أرفف' }, name: { en: 'Shelves', ar: 'أرفف' },
    blurb: { en: 'Floating and wall shelves in many finishes.', ar: 'أرفف معلقة وحائطية بتشطيبات متعددة.' },
    icon: '<path d="M3 6h18M3 12h18M3 18h18M5 6v14M19 6v14"/>' },
  { id: 'console', photo: 'checkerboard-console-2.jpg', short: { en: 'Consoles', ar: 'كونسول' }, name: { en: 'Consoles', ar: 'كونسول' },
    blurb: { en: 'Entrance and hallway console tables.', ar: 'طاولات كونسول للمدخل والممرات.' },
    icon: '<path d="M3 8h18M5 8v12M19 8v12M5 13h14"/><circle cx="12" cy="10.5" r=".6"/>' },
  { id: 'artworx', short: { en: 'ArtWORX', ar: 'ArtWORX' }, name: { en: 'ArtWORX', ar: 'ArtWORX' },
    blurb: { en: 'Wall art and decor pieces, designed by WORX.', ar: 'لوحات وقطع ديكور من تصميم WORX.' },
    icon: '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M7 17l4-5 3 3 2-2 2 4zM9 8.5a1.5 1.5 0 1 0 0 .01"/>' },
  { id: 'worx-kids', kind: 'kids', link: { en: 'https://worxkids.com/', ar: 'https://worxkids.com/ar.html' }, short: { en: 'WORX Kids', ar: 'WORX Kids' }, name: { en: 'WORX Kids', ar: 'WORX Kids' },
    blurb: { en: "Wooden toys, kids' furniture and play areas by WORX.", ar: 'ألعاب خشبية وأثاث أطفال وأماكن لعب من WORX.' },
    icon: '<path d="M4 13h7v7H4zM13 13h7v7h-7zM8.5 4h7v7h-7z"/>' },
];

// One entry per product. Sections without products show "Coming soon".
// The list between the PRODUCTS-JSON markers must stay valid JSON (double quotes, no comments,
// no comma after the last item), because the card-payment Worker reads prices from it.
// Photos go in assets/img/products/ (square works best): first = main photo, second = hover photo.
// "size": { "w", "d", "h" } in cm (or { "dia", "h" } for round pieces); "per": "each" (one piece of a set) or "set" (all pieces together).
// "price": null shows the "xxxx EGP" placeholder with an "Ask on WhatsApp" button instead of "Add to cart".
// "oldPrice" shows a crossed-out price. "badge" shows a small label on the photo.
//
// Example:
//   {
//     "id": "oak-side-table", "section": "side-tables", "price": 4500,
//     "images": ["oak-side-table.jpg", "oak-side-table-2.jpg"],
//     "name": { "en": "Oak Side Table", "ar": "طاولة جانبية خشب بلوط" },
//     "desc": { "en": "Solid oak top with a hidden drawer.", "ar": "سطح خشب بلوط مع درج مخفي." },
//     "details": { "en": ["50 × 50 × 55 cm"], "ar": ["٥٠ × ٥٠ × ٥٥ سم"] }
//   }
const PRODUCTS = /* PRODUCTS-JSON-START */ [
  {
    "id": "cube-side-table", "section": "side-tables", "price": 5000,
    "size": {"w": 45, "d": 45, "h": 50},
    "images": ["cube-side-table.jpg", "cube-side-table-2.jpg", "cube-side-table-3.jpg"],
    "name": { "en": "Cube Side Table", "ar": "طاولة جانبية مكعب" },
    "desc": { "en": "A wooden cube with round cut-outs and a smoked glass top.", "ar": "مكعب خشب بفتحات دائرية وسطح زجاج مدخن." }
  },
  {
    "id": "round-glass-side-table", "section": "side-tables", "price": 6000,
    "size": {"dia": 50, "h": 55},
    "images": ["round-glass-side-table.jpg", "round-glass-side-table-2.jpg"],
    "name": { "en": "Round Glass Side Table", "ar": "طاولة جانبية دائرية بزجاج" },
    "desc": { "en": "A round wooden frame on three rounded legs, with a tinted glass top.", "ar": "إطار خشب دائري على ثلاث أرجل مستديرة، بسطح زجاج ملوّن." }
  },
  {
    "id": "square-glass-side-table", "section": "side-tables", "price": 10000,
    "size": {"w": 50, "d": 50, "h": 55},
    "images": ["square-glass-side-table.jpg", "square-glass-side-table-2.jpg"],
    "name": { "en": "Square Glass Side Table", "ar": "طاولة جانبية مربعة بزجاج" },
    "desc": { "en": "A wooden frame with flat panel legs and a smoked glass top.", "ar": "إطار خشب بأرجل عريضة وسطح زجاج مدخن." }
  },
  {
    "id": "patchwork-oak-console", "section": "console", "price": 14500,
    "size": {"w": 100, "d": 40, "h": 80},
    "images": ["patchwork-oak-console-3.jpg", "patchwork-oak-console-2.jpg", "patchwork-oak-console.jpg"],
    "name": { "en": "Patchwork Wood Console", "ar": "كونسول خشب باتشورك" },
    "desc": { "en": "A two-door wooden console with light and dark wood panels, on wide wooden feet.", "ar": "كونسول خشب بضلفتين، بألواح خشب فاتح وغامق، على أرجل خشب عريضة." }
  },
  {
    "id": "checkerboard-console", "section": "console", "price": 22500,
    "size": {"w": 160, "d": 40, "h": 80},
    "images": ["checkerboard-console-2.jpg", "checkerboard-console-3.jpg", "checkerboard-console.jpg"],
    "name": { "en": "Checkerboard Console", "ar": "كونسول شطرنج" },
    "desc": { "en": "A four-door console in a checkerboard of natural, dark and black wood.", "ar": "كونسول بأربع ضلف بتصميم شطرنج من الخشب الطبيعي والغامق والأسود." }
  },
  {
    "id": "marquetry-cabinet", "section": "console", "price": 18500,
    "size": {"w": 70, "d": 40, "h": 110},
    "images": ["marquetry-cabinet-2.jpg", "marquetry-cabinet-3.jpg", "marquetry-cabinet.jpg"],
    "name": { "en": "Marquetry Cabinet on Legs", "ar": "دولاب ماركتري على أرجل" },
    "desc": { "en": "A one-door cabinet with a mixed-wood marquetry front, on a solid wood stand.", "ar": "دولاب بضلفة واحدة بواجهة ماركتري من أنواع خشب مختلفة، على حامل خشب طبيعي." }
  },
  {
    "id": "fluted-walnut-console", "section": "console", "price": 15000,
    "size": {"w": 120, "d": 35, "h": 80},
    "images": ["fluted-walnut-console.jpg", "fluted-walnut-console-2.jpg", "fluted-walnut-console-3.jpg"],
    "name": { "en": "Fluted Wood Console", "ar": "كونسول خشب مضلع" },
    "desc": { "en": "A wooden console with a fluted front band and an open shelf below.", "ar": "كونسول خشب بواجهة مضلعة من فوق ورف مفتوح من تحت." }
  },
  {
    "id": "waterfall-console", "section": "console", "price": 15500,
    "size": {"w": 120, "d": 35, "h": 80},
    "images": ["waterfall-console.jpg", "waterfall-console-2.jpg", "waterfall-console-3.jpg"],
    "name": { "en": "Waterfall Wood Console", "ar": "كونسول خشب ووترفول" },
    "desc": { "en": "A simple, chunky wooden console where the top flows down into wide side panels.", "ar": "كونسول خشب بسيط وتقيل، السطح بينزل على جنبين عريضين." }
  },
  {
    "id": "wooden-ladder-shelf", "section": "shelves", "price": 5000,
    "size": {"w": 40, "d": 20, "h": 180, "per": "each"},
    "images": ["wooden-ladder-shelf.jpg", "wooden-ladder-shelf-2.jpg", "wooden-ladder-shelf-3.jpg"],
    "name": { "en": "Wooden Ladder Shelf", "ar": "رف حائط خشب سلم" },
    "desc": { "en": "A tall wooden wall shelf with an open frame and seven shelves. Shown here as a set of three.", "ar": "رف حائط خشب طويل بإطار مفتوح وسبع رفوف. معروض هنا كمجموعة من ثلاثة." }
  },
  {
    "id": "swivel-shelf", "section": "shelves", "price": 11500,
    "size": {"w": 40, "d": 40, "h": 160},
    "images": ["swivel-shelf.jpg", "swivel-shelf-2.jpg", "swivel-shelf-3.jpg"],
    "name": { "en": "Red Swivel Shelf", "ar": "رف أحمر دوّار" },
    "desc": { "en": "A free-standing shelf with seven shelves that turn around a black centre pole, so you can arrange it your way.", "ar": "رف أرضي بسبع رفوف بتلف حوالين عمود أسود في النص، علشان ترتبه بالشكل اللي يعجبك." }
  },
  {
    "id": "black-walnut-tv-unit", "section": "tv-units", "price": 14500,
    "size": {"w": 180, "d": 40, "h": 45},
    "images": ["black-walnut-tv-unit.jpg", "black-walnut-tv-unit-2.jpg", "black-walnut-tv-unit-3.jpg"],
    "name": { "en": "Black & Wood TV Unit", "ar": "وحدة تلفزيون أسود وخشب" },
    "desc": { "en": "A long, low TV unit with a black frame and three wooden doors, on a hidden base so it looks like it floats.", "ar": "وحدة تلفزيون طويلة وواطية بإطار أسود وتلات ضلف خشب، على قاعدة مخفية فبتبان كأنها طايرة." }
  },
  {
    "id": "chevron-walnut-tv-unit", "section": "tv-units", "price": 20000,
    "size": {"w": 160, "d": 40, "h": 60},
    "images": ["chevron-walnut-tv-unit.jpg", "chevron-walnut-tv-unit-2.jpg", "chevron-walnut-tv-unit-3.jpg"],
    "name": { "en": "Chevron Wood TV Unit", "ar": "وحدة تلفزيون خشب شيفرون" },
    "desc": { "en": "A wooden TV unit with four chevron-pattern doors, brass knobs and slim tapered legs.", "ar": "وحدة تلفزيون خشب بأربع ضلف بنقشة شيفرون، ومقابض نحاس، وأرجل رفيعة مايلة." }
  },
  {
    "id": "niche-walnut-tv-unit", "section": "tv-units", "price": 13500,
    "size": {"w": 160, "d": 40, "h": 55},
    "images": ["niche-walnut-tv-unit.jpg", "niche-walnut-tv-unit-2.jpg", "niche-walnut-tv-unit-3.jpg"],
    "name": { "en": "Open Niche TV Unit", "ar": "وحدة تلفزيون بفتحة مفتوحة" },
    "desc": { "en": "A wooden TV unit with two doors, a centre drawer and an open niche for your devices.", "ar": "وحدة تلفزيون خشب بضلفتين ودرج في النص وفتحة مفتوحة للأجهزة." }
  },
  {
    "id": "long-walnut-tv-unit", "section": "tv-units", "price": 17000,
    "size": {"w": 200, "d": 40, "h": 45},
    "images": ["long-walnut-tv-unit.jpg", "long-walnut-tv-unit-2.jpg", "long-walnut-tv-unit-3.jpg"],
    "name": { "en": "Long Low Wood TV Unit", "ar": "وحدة تلفزيون خشب طويلة وواطية" },
    "desc": { "en": "A long, low wooden TV unit with three doors, standing on wide side panels.", "ar": "وحدة تلفزيون خشب طويلة وواطية بتلات ضلف، واقفة على جنبين عريضين." }
  },
  {
    "id": "platform-walnut-tv-unit", "section": "tv-units", "price": 18000,
    "size": {"w": 220, "d": 40, "h": 45},
    "images": ["platform-walnut-tv-unit.jpg", "platform-walnut-tv-unit-2.jpg", "platform-walnut-tv-unit-3.jpg"],
    "name": { "en": "Wood TV Unit with Side Platform", "ar": "وحدة تلفزيون خشب بقاعدة جانبية" },
    "desc": { "en": "Three wooden drawers on a dark grey base that runs out into an open display shelf on one side.", "ar": "تلات أدراج خشب على قاعدة رمادي غامق بتمتد على جنب وتعمل رف مفتوح للديكور." }
  },
  {
    "id": "split-black-walnut-tv-unit", "section": "tv-units", "price": 18000,
    "size": {"w": 200, "d": 40, "h": 50},
    "images": ["split-black-walnut-tv-unit.jpg", "split-black-walnut-tv-unit-2.jpg", "split-black-walnut-tv-unit-3.jpg"],
    "name": { "en": "Black & Wood Split TV Unit", "ar": "وحدة تلفزيون أسود وخشب متداخلة" },
    "desc": { "en": "Three black drawers paired with an open wooden shelf on the side.", "ar": "تلات أدراج سودا متداخلة مع رف خشب مفتوح على الجنب." }
  },
  {
    "id": "leaning-ladder-shelf",
    "section": "shelves",
    "price": 5000,
    "size": {"w": 60, "d": 30, "h": 150},
    "images": ["leaning-ladder-shelf.jpg", "leaning-ladder-shelf-2.jpg", "leaning-ladder-shelf-3.jpg"],
    "name": {"en": "Leaning Ladder Shelf", "ar": "رف سلم مايل"},
    "desc": { "en": "A wooden wall shelf shaped like a leaning ladder, with four shelves that get deeper towards the bottom.", "ar": "رف حائط من الخشب على شكل سلم مايل، فيه أربع رفوف بتعمق كل ما تنزل لتحت." }
  },
  {
    "id": "frame-wall-shelf",
    "section": "shelves",
    "price": 10500,
    "size": {"w": 60, "d": 20, "h": 120},
    "images": ["frame-wall-shelf.jpg", "frame-wall-shelf-2.jpg", "frame-wall-shelf-3.jpg"],
    "name": {"en": "Frame-in-Frame Wall Shelf", "ar": "رف حائط إطار جوه إطار"},
    "desc": { "en": "Three open wooden boxes set inside one big frame, for books, plants and decor.", "ar": "تلات صناديق مفتوحة من الخشب جوه إطار كبير واحد، للكتب والزرع والديكور." }
  },
  {
    "id": "slatted-bookcase",
    "section": "shelves",
    "price": 14500,
    "size": {"w": 90, "d": 35, "h": 180},
    "images": ["slatted-bookcase.jpg", "slatted-bookcase-2.jpg", "slatted-bookcase-3.jpg"],
    "name": {"en": "Slatted Wood Bookcase", "ar": "مكتبة خشب بشرائح"},
    "desc": {"en": "A light-wood standing bookcase with six shelves and slatted panels that alternate from side to side.", "ar": "مكتبة واقفة من الخشب الفاتح بست رفوف، وألواح شرائح متبادلة من جنب للتاني."}
  },
  {
    "id": "geometric-wall-shelf",
    "section": "shelves",
    "price": 5000,
    "size": {"w": 100, "d": 20, "h": 120},
    "images": ["geometric-wall-shelf.jpg", "geometric-wall-shelf-2.jpg", "geometric-wall-shelf-3.jpg"],
    "name": { "en": "Geometric Wood Wall Shelf", "ar": "رف حائط خشب هندسي" },
    "desc": { "en": "Wooden boxes and shelves joined in one zig-zag shape, for books and decor.", "ar": "صناديق ورفوف من الخشب متوصلة في شكل زجزاج واحد، للكتب والديكور." }
  },
  {
    "id": "cane-magazine-side-table",
    "section": "side-tables",
    "price": 8000,
    "size": {"w": 55, "d": 40, "h": 55},
    "images": ["cane-magazine-side-table.jpg", "cane-magazine-side-table-2.jpg", "cane-magazine-side-table-3.jpg"],
    "name": {"en": "Cane Magazine Side Table", "ar": "ترابيزة جانبية بخوص ومكان للمجلات"},
    "desc": {"en": "A solid wood side table with a glass top and a woven cane rack underneath for books and magazines.", "ar": "ترابيزة جانبية من الخشب الطبيعي بسطح زجاج، وتحتها رف من الخوص المجدول للكتب والمجلات."}
  },
  {
    "id": "capsule-glass-coffee-table",
    "section": "coffee-tables",
    "price": 12500,
    "size": {"w": 100, "d": 100, "h": 40},
    "images": ["capsule-glass-coffee-table.jpg", "capsule-glass-coffee-table-2.jpg", "capsule-glass-coffee-table-3.jpg"],
    "name": {"en": "Capsule Glass Coffee Table", "ar": "ترابيزة قهوة زجاج بقاعدة كبسولة"},
    "desc": {"en": "A smoked glass top with rounded corners on a base of stacked capsule-shaped wood pieces.", "ar": "سطح زجاج فاميه بأركان مدورة على قاعدة من قطع خشب على شكل كبسولات فوق بعض."}
  },
  {
    "id": "z-leg-walnut-coffee-table",
    "section": "coffee-tables",
    "price": 11500,
    "size": {"w": 120, "d": 60, "h": 40},
    "images": ["z-leg-walnut-coffee-table.jpg", "z-leg-walnut-coffee-table-2.jpg", "z-leg-walnut-coffee-table-3.jpg"],
    "name": { "en": "Z-Leg Wood Coffee Table", "ar": "ترابيزة قهوة خشب برجل Z" },
    "desc": { "en": "A clear glass top held by two wooden frames with Z-shaped legs.", "ar": "سطح زجاج شفاف ماسكينه إطارين من الخشب برجول على شكل حرف Z." }
  },
  {
    "id": "lattice-glass-coffee-table",
    "section": "coffee-tables",
    "price": 13500,
    "size": {"w": 100, "d": 100, "h": 40},
    "images": ["lattice-glass-coffee-table.jpg", "lattice-glass-coffee-table-2.jpg", "lattice-glass-coffee-table-3.jpg"],
    "name": {"en": "Lattice Glass Coffee Table", "ar": "ترابيزة قهوة زجاج بشبكة خشب"},
    "desc": { "en": "A square glass top over a wooden lattice grid, standing on four solid wood block legs.", "ar": "سطح زجاج مربع فوق شبكة من الخشب، على أربع رجول خشب مصمت." }
  },
  {
    "id": "panel-walnut-coffee-table",
    "section": "coffee-tables",
    "price": 8000,
    "size": {"w": 120, "d": 70, "h": 40},
    "images": ["panel-walnut-coffee-table.jpg", "panel-walnut-coffee-table-2.jpg", "panel-walnut-coffee-table-3.jpg"],
    "name": { "en": "Panel Wood Coffee Table", "ar": "ترابيزة قهوة خشب بألواح" },
    "desc": { "en": "A clear glass top resting on crossed wooden panels with soft rounded corners.", "ar": "سطح زجاج شفاف على ألواح خشب متقاطعة بأركان مدورة ناعمة." }
  },
  {
    "id": "walnut-plant-stand",
    "section": "pot-holders",
    "price": 4800,
    "size": {"w": 35, "d": 35, "h": 75},
    "images": ["walnut-plant-stand.jpg", "walnut-plant-stand-2.jpg"],
    "name": { "en": "Wooden Plant Stand", "ar": "حامل زرع خشب" },
    "desc": { "en": "A tall wooden stand with three tapered legs that holds a plant pot off the floor.", "ar": "حامل طويل من الخشب بتلات رجول مدببة، بيرفع قصرية الزرع من على الأرض." }
  },
  {
    "id": "grid-walnut-coffee-table",
    "section": "coffee-tables",
    "price": 12000,
    "size": {"w": 140, "d": 70, "h": 35},
    "images": ["grid-walnut-coffee-table.jpg", "grid-walnut-coffee-table-2.jpg", "grid-walnut-coffee-table-3.jpg"],
    "name": { "en": "Grid Wood Coffee Table", "ar": "ترابيزة قهوة خشب شبكة" },
    "desc": { "en": "A long, low coffee table made entirely of an open wooden grid.", "ar": "ترابيزة قهوة طويلة وواطية معمولة كلها من شبكة خشب مفتوحة." }
  },
  {
    "id": "curved-walnut-plant-stand",
    "section": "pot-holders",
    "price": 5200,
    "size": {"w": 35, "d": 35, "h": 70},
    "images": ["curved-walnut-plant-stand.jpg", "curved-walnut-plant-stand-2.jpg"],
    "name": { "en": "Curved Wood Plant Stand", "ar": "حامل زرع خشب برجول مقوسة" },
    "desc": { "en": "A wooden plant stand with three curved legs and a round shelf for the pot.", "ar": "حامل زرع من الخشب بتلات رجول مقوسة ورف مدور للقصرية." }
  },
  {
    "id": "interlocking-walnut-coffee-table",
    "section": "coffee-tables",
    "price": 10000,
    "size": {"w": 130, "d": 60, "h": 38, "per": "set"},
    "images": ["interlocking-walnut-coffee-table.jpg", "interlocking-walnut-coffee-table-2.jpg", "interlocking-walnut-coffee-table-3.jpg"],
    "name": { "en": "Interlocking Wood Coffee Table", "ar": "ترابيزة قهوة خشب متداخلة" },
    "desc": { "en": "Two L-shaped wooden tables on panel legs that fit together into one coffee table.", "ar": "ترابيزتين من الخشب على شكل حرف L برجول ألواح، بيتركبوا في بعض ويبقوا ترابيزة قهوة واحدة." }
  },
  {
    "id": "round-glass-diamond-coffee-table",
    "section": "coffee-tables",
    "price": 12000,
    "size": {"dia": 100, "h": 40},
    "images": ["round-glass-diamond-coffee-table.jpg", "round-glass-diamond-coffee-table-2.jpg"],
    "name": {"en": "Round Glass Diamond Coffee Table", "ar": "ترابيزة قهوة زجاج مدورة بقاعدة معينات"},
    "desc": { "en": "A round clear glass top on a base of open wooden boxes set at an angle, with space for books and magazines.", "ar": "سطح زجاج شفاف مدور على قاعدة من صناديق خشب مفتوحة ومايلة، فيها مكان للكتب والمجلات." }
  }
] /* PRODUCTS-JSON-END */;
