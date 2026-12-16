#!/usr/bin/env python3
"""Build ar.html (the Arabic shop home page, right-to-left) from index.html.

Each pair below is (English text in shop.html, Arabic replacement). Every
occurrence is replaced. The script stops with an error if any English text
is missing, so a change to shop.html can't silently leave part of the
Arabic page untranslated. Section names and products are translated in
shop-products.js, and the text the script adds in shop.js.

    python3 tools/build_shop_ar.py
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

PAIRS = [
    # <head>
    ('<html lang="en">', '<html lang="ar" dir="rtl">'),
    ('<title>WORX | Kitchen &amp; Dressing — Shop, New Cairo</title>', '<title>WORX | للمطابخ وغرف الملابس — المتجر، القاهرة الجديدة</title>'),
    ('<meta property="og:title" content="WORX | Kitchen & Dressing — Shop">', '<meta property="og:title" content="WORX | للمطابخ وغرف الملابس — المتجر">'),
    ('<meta property="og:description" content="Furniture and decor pieces made in the WORX factory. Custom kitchens and dressing rooms in New Cairo.">',
     '<meta property="og:description" content="قطع أثاث وديكور مصنوعة في مصنع WORX. مطابخ وغرف ملابس حسب الطلب في القاهرة الجديدة.">'),
    ('<meta property="og:url" content="https://worxegypt.com/">', '<meta property="og:url" content="https://worxegypt.com/ar.html">\n  <meta property="og:locale" content="ar_EG">'),
    ('<link rel="canonical" href="https://worxegypt.com/">', '<link rel="canonical" href="https://worxegypt.com/ar.html">'),
    ('content="The WORX online store — side tables, TV units, coffee tables, pot holders, shelves, consoles and ArtWORX, made in our own factory. Order on WhatsApp."',
     'content="متجر WORX الأونلاين — طاولات جانبية، وحدات تلفزيون، طاولات قهوة، حوامل زرع، أرفف، كونسول و ArtWORX، مصنوعة في مصنعنا. اطلب عبر واتساب."'),

    # Top bar
    ('<span>Call us</span>', '<span>اتصل بنا</span>'),
    ('<span>Find us</span>', '<span>موقعنا</span>'),
    ('<span>WhatsApp</span>', '<span>واتساب</span>'),
    ('<a href="ar.html" class="topbar__lang" lang="ar" hreflang="ar">عربي</a>',
     '<a href="index.html" class="topbar__lang" lang="en" hreflang="en">English</a>'),
    ('<a href="about.html" class="topbar__about"><span>About WORX</span></a>', '<a href="about-ar.html" class="topbar__about"><span>عن WORX</span></a>'),

    # Header
    ('aria-label="WORX Shop — top of the page"', 'aria-label="متجر WORX — أعلى الصفحة"'),
    ('alt="WORX Kitchen and Dressing"', 'alt="WORX للمطابخ وغرف الملابس"'),
    ('aria-label="Search in"', 'aria-label="البحث في"'),
    ('<option value="">All categories</option>', '<option value="">كل الأقسام</option>'),
    ('placeholder="What are you looking for?" aria-label="Search products"', 'placeholder="بتدور على إيه؟" aria-label="ابحث عن المنتجات"'),
    ('aria-label="Search"', 'aria-label="بحث"'),
    ('aria-label="Contact us"', 'aria-label="تواصل معنا"'),
    ('aria-label="Open cart"', 'aria-label="فتح السلة"'),
    ('aria-label="Open menu"', 'aria-label="فتح القائمة"'),
    ('aria-label="Shop"', 'aria-label="المتجر"'),
    ('class="cats__hot">All sections</a>', 'class="cats__hot">كل الأقسام</a>'),
    ('aria-label="Categories"', 'aria-label="الأقسام"'),

    # Moving strip
    ('aria-label="Made in the WORX factory · Free delivery in Cairo · Pay by card or InstaPay · Visit our showroom at Park Mall"',
     'aria-label="مصنوع في مصنع WORX · توصيل مجاني داخل القاهرة · ادفع بالكارت أو بإنستاباي · زورنا في معرضنا ببارك مول"'),
    ('<span>Made in the WORX factory</span>', '<span>مصنوع في مصنع WORX</span>'),
    ('<span>Free delivery in Cairo</span>', '<span>توصيل مجاني داخل القاهرة</span>'),
    ('<span>Pay by card or InstaPay</span>', '<span>ادفع بالكارت أو بإنستاباي</span>'),
    ('<span>Visit our showroom at Park Mall</span>', '<span>زورنا في معرضنا ببارك مول</span>'),

    # Banner
    ('aria-label="Featured"', 'aria-label="مميز"'),
    ('<h1 class="sr-only">WORX Shop — Crafted for beautiful moments, made for you.</h1>',
     '<h1 class="sr-only">متجر WORX — مصمَّم للحظات جميلة، مصنوع لك.</h1>'),
    ('alt="WORX — Crafted for beautiful moments, made for you. Modern designs, premium quality, timeless comfort."',
     'alt="WORX — مصمَّم للحظات جميلة، مصنوع لك. تصميمات عصرية، جودة عالية، وراحة تدوم."'),
    ('alt="WORX — Happy New Year 2027. A dark wood kitchen with a lit island beside a Christmas tree."', 'alt="WORX — سنة جديدة سعيدة 2027. مطبخ خشب داكن بجزيرة مضيئة بجانب شجرة الكريسماس."'),
    ('alt="WORX — Cheers to the new year, warm gatherings. A WORX kitchen with a long island and a Christmas tree."', 'alt="WORX — نخب السنة الجديدة ولمّات دافية. مطبخ WORX بجزيرة طويلة وشجرة الكريسماس."'),
    ('aria-label="Previous slide"', 'aria-label="الشريحة السابقة"'),
    ('aria-label="Next slide"', 'aria-label="الشريحة التالية"'),

    # Shop
    ('<p class="eyebrow">WORX Shop</p>', '<p class="eyebrow">متجر WORX</p>'),
    ('<h2>Shop by section</h2>', '<h2>تسوّق حسب القسم</h2>'),
    ('<p>Furniture and decor pieces, made in our own factory. Pick a section to see its products, add them to your cart, and your order comes straight to us on WhatsApp.</p>',
     '<p>قطع أثاث وديكور مصنوعة في مصنعنا. اختر قسماً لتشاهد منتجاته، أضفها إلى السلة، وطلبك يوصلنا مباشرة على واتساب.</p>'),
    ('‹ All sections', '› كل الأقسام'),
    ("<p id=\"secSoon\">New products are coming to this section soon. Tell us what you're looking for and we'll help you find it.</p>",
     '<p id="secSoon">منتجات جديدة قادمة لهذا القسم قريباً. قولنا بتدور على إيه وهنساعدك تلاقيه.</p>'),
    ("<p id=\"noResults\" hidden>No products match your search. Try another word, or ask us on WhatsApp and we'll help you find it.</p>",
     '<p id="noResults" hidden>لا توجد منتجات تطابق بحثك. جرّب كلمة أخرى، أو اسألنا على واتساب وهنساعدك تلاقيه.</p>'),
    ('target="_blank" rel="noopener">Ask on WhatsApp</a>', 'target="_blank" rel="noopener">اسأل عبر واتساب</a>'),

    # Kitchens: free quote
    ('<h3>Get your free quote</h3>', '<h3>اطلب عرض سعر مجاني</h3>'),
    ("<p>Tell us about your kitchen and we'll get back to you on WhatsApp with a free quote. Every kitchen is designed for your space and made in our own factory.</p>",
     '<p>احكيلنا عن مطبخك وهنرد عليك على واتساب بعرض سعر مجاني. كل مطبخ بيتصمم على مساحتك وبيتصنع في مصنعنا.</p>'),
    ('<li>Made in our factory</li>', '<li>تصنيع في مصنعنا</li>'),
    ('<li>10-year warranty</li>', '<li>ضمان ١٠ سنوات</li>'),
    ('<li>Professional installation</li>', '<li>تركيب احترافي</li>'),
    ('<a href="about.html#work" class="btn btn--line-dark">See our kitchens</a>', '<a href="about-ar.html#work" class="btn btn--line-dark">شوف مطابخنا</a>'),
    ('<label>Address<input name="address" autocomplete="street-address" placeholder="Street, city"></label>', '<label>العنوان<input name="address" autocomplete="street-address" placeholder="الشارع، المدينة"></label>'),
    ('<label>Message<textarea name="message" rows="4" placeholder="Tell us about your kitchen"></textarea></label>', '<label>الرسالة<textarea name="message" rows="4" placeholder="احكيلنا عن مطبخك"></textarea></label>'),
    ('>Get your quote on WhatsApp</button>', '>اطلب عرض السعر على واتساب</button>'),
    ('<p class="quote-form__note">Opens WhatsApp with your message ready to send to 01117776327.</p>', '<p class="quote-form__note">هيفتح واتساب ورسالتك جاهزة للإرسال إلى 01117776327.</p>'),

    # WORX Kids
    ("<p>Wooden toys, kids' furniture, kids' rooms and play areas by WORX. Our WORX Kids store is opening soon.</p>",
     '<p>ألعاب خشبية وأثاث وغرف أطفال وأماكن لعب من WORX. متجر WORX Kids هيفتح قريباً.</p>'),
    ('id="kidsGo" target="_blank" rel="noopener">Ask on WhatsApp</a>', 'id="kidsGo" target="_blank" rel="noopener">اسأل عبر واتساب</a>'),

    # FAQ
    ('<p class="eyebrow">FAQ</p>', '<p class="eyebrow">أسئلة شائعة</p>'),
    ('<h2>Ordering from the shop</h2>', '<h2>الطلب من المتجر</h2>'),
    ('<summary>How do I order a product?</summary><p>Add products to your cart and tap Checkout. Enter your delivery details and choose how to pay: by card, right here on the page, or by InstaPay. We\'ll then confirm your order and delivery on WhatsApp.</p>',
     '<summary>إزاي أطلب منتج؟</summary><p>أضف المنتجات إلى السلة واضغط "إتمام الطلب". اكتب بيانات التوصيل واختار طريقة الدفع: بالكارت هنا على الصفحة، أو بإنستاباي. وبعدها هنأكد طلبك والتوصيل على واتساب.</p>'),
    ("<summary>How much is delivery?</summary><p>Delivery is free anywhere in Cairo. Outside Cairo, the fee depends on the product and your area, and we'll confirm it on WhatsApp.</p>",
     '<summary>التوصيل بكام؟</summary><p>التوصيل مجاني في أي مكان داخل القاهرة. خارج القاهرة، الرسوم حسب المنتج ومنطقتك، وهنأكدها معاك على واتساب.</p>'),
    ("<summary>How do I pay?</summary><p>By card (Visa, Mastercard or Meeza) on a secure Geidea page at checkout, or by InstaPay transfer to our EBank account, shown at checkout.</p>",
     '<summary>إزاي أدفع؟</summary><p>بالكارت (فيزا أو ماستركارد أو ميزة) على صفحة Geidea الآمنة وقت إتمام الطلب، أو بتحويل إنستاباي على حسابنا في EBank اللي بيظهر وقت إتمام الطلب.</p>'),
    ("<summary>Can I see the products before buying?</summary><p>Yes. You're welcome to visit our showroom in Park Mall, New Cairo. Message us first to check what's on display.</p>",
     '<summary>ممكن أشوف المنتجات قبل الشراء؟</summary><p>أكيد. أهلاً بيك في معرضنا في بارك مول، القاهرة الجديدة. ابعتلنا الأول عشان تتأكد من المعروض.</p>'),
    ("<summary>Can you make a piece in a different size or finish?</summary><p>Often, yes. Everything is made in our own factory, so tell us what you need and we'll let you know what's possible.</p>",
     '<summary>ممكن تعملوا قطعة بمقاس أو تشطيب مختلف؟</summary><p>غالباً أيوه. كل حاجة بتتصنع في مصنعنا، فقولنا محتاج إيه وهنقولك الممكن.</p>'),

    # Contact
    ('<p class="eyebrow">Contact</p>', '<p class="eyebrow">تواصل معنا</p>'),
    ('<h2>Questions about a piece?</h2>', '<h2>عندك سؤال عن قطعة؟</h2>'),
    ("<p>Ask about a product, a size or a finish, and we'll get back to you on WhatsApp. You're also welcome to visit our showroom.</p>",
     '<p>اسأل عن منتج أو مقاس أو تشطيب، وهنرد عليك على واتساب. وأهلاً بيك في معرضنا.</p>'),
    ('<dt>Showroom</dt><dd>G 32 AB Park Mall, 90th St, New Cairo</dd>', '<dt>المعرض</dt><dd>G 32 AB بارك مول، شارع التسعين، القاهرة الجديدة</dd>'),
    ('<dt>Phone</dt>', '<dt>الهاتف</dt>'),
    ('<dt>Hours</dt><dd>Sunday – Thursday: 10am – 11pm<br>Friday &amp; Saturday: 3pm – 11pm</dd>',
     '<dt>المواعيد</dt><dd>الأحد – الخميس: ١٠ صباحاً – ١١ مساءً<br>الجمعة والسبت: ٣ عصراً – ١١ مساءً</dd>'),
    ('rel="noopener">Chat on WhatsApp</a>', 'rel="noopener">تواصل عبر واتساب</a>'),
    ('rel="noopener" href="https://www.google.com/maps/dir/?api=1&amp;destination=Park+Mall,+90th+Street,+New+Cairo">Get directions</a>',
     'rel="noopener" href="https://www.google.com/maps/dir/?api=1&amp;destination=Park+Mall,+90th+Street,+New+Cairo">الاتجاهات</a>'),
    ('aria-label="WORX on Facebook"', 'aria-label="WORX على فيسبوك"'),
    ('aria-label="WORX on Instagram"', 'aria-label="WORX على إنستجرام"'),

    # Footer
    ('<a href="about.html" class="footer__logo">', '<a href="about-ar.html" class="footer__logo">'),
    ('<p>Looking for a kitchen or a dressing room? See <a href="about.html">About WORX Kitchen &amp; Dressing</a>.</p>',
     '<p>بتدور على مطبخ أو غرفة ملابس؟ شوف <a href="about-ar.html">عن WORX للمطابخ وغرف الملابس</a>.</p>'),
    ('<p>Copyright © <span id="year">2026</span> WORX I Kitchen &amp; Dressing — All rights reserved.</p>',
     '<p>حقوق النشر © <span id="year">2026</span> WORX للمطابخ وغرف الملابس — جميع الحقوق محفوظة.</p>'),

    # Cart and checkout
    ('<h2 id="cartTitle">Your cart</h2>', '<h2 id="cartTitle">سلة المشتريات</h2>'),
    ('aria-label="Close cart"', 'aria-label="إغلاق السلة"'),
    ('<p class="cart__empty" id="cartEmpty">Your cart is empty.</p>', '<p class="cart__empty" id="cartEmpty">سلتك فارغة.</p>'),
    ('‹ Back to cart', '› الرجوع للسلة'),
    ('<h3>Delivery details</h3>', '<h3>بيانات التوصيل</h3>'),
    ('<label>Name<input', '<label>الاسم<input'),
    ('<label>Phone<input', '<label>الهاتف<input'),
    ('<label>Delivery to', '<label>التوصيل إلى'),
    ('<option value="cairo">Cairo (free delivery)</option>', '<option value="cairo">القاهرة (توصيل مجاني)</option>'),
    ('<option value="outside">Outside Cairo</option>', '<option value="outside">خارج القاهرة</option>'),
    ('<label>Area<input name="area" autocomplete="address-level2" placeholder="e.g. New Cairo, Maadi" required>',
     '<label>المنطقة<input name="area" autocomplete="address-level2" placeholder="مثلاً: القاهرة الجديدة، المعادي" required>'),
    ('<label>Address<textarea', '<label>العنوان<textarea'),
    ('<label>Notes (optional)<input', '<label>ملاحظات (اختياري)<input'),
    ('<legend>Payment method</legend>', '<legend>طريقة الدفع</legend>'),
    ('<strong>Card</strong><small>Visa, Mastercard or Meeza. Pay now on a secure Geidea page.</small>', '<strong>بالكارت</strong><small>فيزا أو ماستركارد أو ميزة. ادفع الآن على صفحة Geidea الآمنة.</small>'),
    ('<strong>InstaPay</strong><small>Bank transfer to our EBank account</small>', '<strong>إنستاباي</strong><small>تحويل بنكي على حسابنا في EBank</small>'),
    ('<h3>Pay by card</h3>', '<h3>الدفع بالكارت</h3>'),
    ('<p>Tap "Pay now" and a secure Geidea window opens. Enter your card details there; we never see your card number.</p>',
     '<p>اضغط "ادفع الآن" وهتفتح نافذة دفع آمنة من Geidea. اكتب بيانات الكارت هناك؛ إحنا مش بنشوف رقم الكارت أبداً.</p>'),
    ("<p id=\"cardOutside\" hidden>Delivery outside Cairo isn't included: we'll confirm the fee on WhatsApp and you pay it separately.</p>",
     '<p id="cardOutside" hidden>التوصيل خارج القاهرة مش محسوب هنا: هنأكدلك الرسوم على واتساب وتدفعها لوحدها.</p>'),
    ('id="payNow" hidden>Pay now</button>', 'id="payNow" hidden>ادفع الآن</button>'),
    ('<h3>Payment successful</h3>', '<h3>تم الدفع بنجاح</h3>'),
    ('<p>Thank you! Your order <strong class="js-order-id"></strong> is paid. Tap below to send us your order details on WhatsApp so we can arrange delivery.</p>',
     '<p>شكراً لك! تم دفع طلبك <strong class="js-order-id"></strong>. اضغط تحت عشان تبعتلنا تفاصيل الطلب على واتساب ونرتب التوصيل.</p>'),
    ('id="paidWa" target="_blank" rel="noopener">Send order details on WhatsApp</a>', 'id="paidWa" target="_blank" rel="noopener">أرسل تفاصيل الطلب على واتساب</a>'),
    ('<h3>Pay with InstaPay</h3>', '<h3>الدفع بإنستاباي</h3>'),
    ('<p data-pay="now"><strong>1.</strong> Open InstaPay and transfer <strong class="js-total"></strong> to this bank account:</p>',
     '<p data-pay="now"><strong>١.</strong> افتح إنستاباي وحوّل <strong class="js-total"></strong> إلى هذا الحساب البنكي:</p>'),
    ('<p data-pay="later"><strong>1.</strong> Tap "Send order". We\'ll reply on WhatsApp with the delivery fee for your area.</p>',
     '<p data-pay="later"><strong>١.</strong> اضغط "أرسل الطلب"، وسنرد عليك على واتساب برسوم التوصيل لمنطقتك.</p>'),
    ('<p data-pay="later"><strong>2.</strong> Then transfer the total with InstaPay to this bank account:</p>',
     '<p data-pay="later"><strong>٢.</strong> ثم حوّل الإجمالي بإنستاباي إلى هذا الحساب البنكي:</p>'),
    ('<dt>Bank</dt>', '<dt>البنك</dt>'),
    ('<dt>Account name</dt>', '<dt>اسم الحساب</dt>'),
    ('<dt>Account number</dt>', '<dt>رقم الحساب</dt>'),
    ('id="copyNumber">Copy</button>', 'id="copyNumber">نسخ</button>'),
    ("<p class=\"pay__missing\" id=\"payMissing\">We'll send you our payment details on WhatsApp.</p>",
     '<p class="pay__missing" id="payMissing">هنبعتلك بيانات الدفع على واتساب.</p>'),
    ('Open InstaPay payment link</a>', 'افتح رابط الدفع بإنستاباي</a>'),
    ('<p data-pay="now"><strong>2.</strong> Tap "Send order" and attach your payment screenshot in WhatsApp.</p>',
     '<p data-pay="now"><strong>٢.</strong> اضغط "أرسل الطلب" وأرفق صورة التحويل في واتساب.</p>'),
    ('<p data-pay="later"><strong>3.</strong> Send us the payment screenshot on WhatsApp.</p>',
     '<p data-pay="later"><strong>٣.</strong> ابعتلنا صورة التحويل على واتساب.</p>'),
    ('>Send order on WhatsApp</button>', '>أرسل الطلب عبر واتساب</button>'),
    ('<h3>Thank you!</h3>', '<h3>شكراً لك!</h3>'),
    ("<p data-pay=\"now\">Your order <strong class=\"js-order-id\"></strong> is ready in WhatsApp. Send the message with your InstaPay screenshot and we'll confirm your order and delivery.</p>",
     '<p data-pay="now">طلبك <strong class="js-order-id"></strong> جاهز في واتساب. أرسل الرسالة مع صورة تحويل إنستاباي وسنؤكد طلبك والتوصيل.</p>'),
    ("<p data-pay=\"later\">Your order <strong class=\"js-order-id\"></strong> is ready in WhatsApp. Send it, and we'll reply with the delivery fee and the total to transfer.</p>",
     '<p data-pay="later">طلبك <strong class="js-order-id"></strong> جاهز في واتساب. أرسله وسنرد عليك برسوم التوصيل والإجمالي المطلوب تحويله.</p>'),
    ("WhatsApp didn't open? Tap here</a>", 'واتساب لم يفتح؟ اضغط هنا</a>'),
    ('<div><dt>Subtotal</dt>', '<div><dt>المجموع</dt>'),
    ('<div><dt>Delivery</dt>', '<div><dt>التوصيل</dt>'),
    ('<dt>Total</dt>', '<dt>الإجمالي</dt>'),
    ('id="toCheckout">Checkout</button>', 'id="toCheckout">إتمام الطلب</button>'),

    # Product window and floating button
    ('aria-label="Close product details"', 'aria-label="إغلاق تفاصيل المنتج"'),
    ('aria-label="Chat with WORX on WhatsApp"', 'aria-label="تواصل مع WORX عبر واتساب"'),
]


def main():
    html = (ROOT / 'index.html').read_text(encoding='utf-8')
    missing = [en for en, _ in PAIRS if en not in html]
    if missing:
        raise SystemExit('English text not found in index.html:\n  ' + '\n  '.join(missing))
    for en, ar in PAIRS:
        html = html.replace(en, ar)
    (ROOT / 'ar.html').write_text(html, encoding='utf-8')
    print(f'ar.html written ({len(PAIRS)} replacements)')


if __name__ == '__main__':
    main()
