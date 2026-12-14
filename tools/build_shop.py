#!/usr/bin/env python3
"""Generate shop.html (English) and shop-ar.html (Arabic) for the WORX store.

Edit the categories or text below, then run:
    python3 tools/build_shop.py
Until the shop launches, the pages carry noindex and the Shop button on the
main site still shows "Coming soon" (see KIDS_LINKS in script.js).
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

# Simple line icons (24x24, drawn with currentColor)
ICONS = {
    'side-tables': '<path d="M5 7h14M7 7v13M17 7v13M7 13h10"/>',
    'tv-units': '<rect x="5" y="3" width="14" height="8" rx="1"/><path d="M2 15h20v5H2zM12 15v5"/>',
    'coffee-tables': '<path d="M3 11h18M5 11l-1 7M19 11l1 7M8 15h8"/>',
    'pot-holders': '<path d="M12 3c-3 2-3 5 0 6 3-1 3-4 0-6zM6 12h12l-2 9H8z"/>',
    'shelves': '<path d="M3 6h18M3 12h18M3 18h18M5 6v14M19 6v14"/>',
    'console': '<path d="M3 8h18M5 8v12M19 8v12M5 13h14"/><circle cx="12" cy="10.5" r=".6"/>',
    'artworx': '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M7 17l4-5 3 3 2-2 2 4zM9 8.5a1.5 1.5 0 1 0 0 .01"/>',
}

CATEGORIES = [
    # id, English name, Arabic name, English blurb, Arabic blurb
    ('side-tables', 'Side Tables', 'طاولات جانبية', 'Compact tables for beside the sofa or bed.', 'طاولات صغيرة بجانب الكنبة أو السرير.'),
    ('tv-units', 'TV Units', 'وحدات تلفزيون', 'Wall and floor units with storage and lighting.', 'وحدات حائط وأرضية بتخزين وإضاءة.'),
    ('coffee-tables', 'Coffee Tables', 'طاولات قهوة', 'Centre tables for your living room.', 'طاولات وسط لغرفة المعيشة.'),
    ('pot-holders', 'Pot Holders', 'حوامل زرع', 'Stands and holders for your plants.', 'حوامل واستاندات لنباتاتك.'),
    ('shelves', 'Shelves', 'أرفف', 'Floating and wall shelves in many finishes.', 'أرفف معلقة وحائطية بتشطيبات متعددة.'),
    ('console', 'Consoles', 'كونسول', 'Entrance and hallway console tables.', 'طاولات كونسول للمدخل والممرات.'),
    ('artworx', 'ArtWORX', 'ArtWORX', 'Wall art and decor pieces, designed by WORX.', 'لوحات وقطع ديكور من تصميم WORX.'),
]

TEXT = {
    'en': dict(
        lang='en', dir='ltr', other='shop-ar.html', other_label='عربي', other_lang='ar', home='index.html',
        title='Shop | WORX Kitchen &amp; Dressing', desc='The WORX online store — side tables, TV units, coffee tables, pot holders, shelves, consoles and ArtWORX.',
        about='About', services='Services', work='Our Work', videos='Videos', team='Team', reviews='Reviews', contact='Contact', shop='Shop',
        eyebrow='WORX Shop', h1='Shop WORX', lead='Furniture and decor pieces, made in our own factory. Our online store is opening soon.',
        soon='Coming soon', browse='Notify me on WhatsApp', back='Back to WORX',
        wa='Hello WORX, please let me know when the shop opens. I am interested in: ',
        open_menu='Open menu', copyright='WORX I Kitchen &amp; Dressing — All rights reserved.',
        topbar='Call for a free quote today', topbar_short='Free quote',
        banner_alt='WORX — Crafted for beautiful moments, made for you. Modern designs, premium quality, timeless comfort.',
    ),
    'ar': dict(
        lang='ar', dir='rtl', other='shop.html', other_label='English', other_lang='en', home='ar.html',
        title='المتجر | WORX للمطابخ وغرف الملابس', desc='متجر WORX الأونلاين — طاولات جانبية، وحدات تلفزيون، طاولات قهوة، حوامل زرع، أرفف، كونسول و ArtWORX.',
        about='من نحن', services='خدماتنا', work='أعمالنا', videos='فيديوهات', team='فريقنا', reviews='آراء العملاء', contact='تواصل معنا', shop='المتجر',
        eyebrow='متجر WORX', h1='متجر WORX', lead='قطع أثاث وديكور مصنوعة في مصنعنا. متجرنا الأونلاين هيفتح قريباً.',
        soon='قريباً', browse='بلّغني على واتساب', back='الرجوع لـ WORX',
        wa='مرحباً WORX، من فضلكم بلّغوني لما المتجر يفتح. أنا مهتم بـ: ',
        open_menu='فتح القائمة', copyright='WORX للمطابخ وغرف الملابس — جميع الحقوق محفوظة.',
        topbar='اتصل الآن لعرض سعر مجاني', topbar_short='عرض سعر مجاني',
        banner_alt='WORX — مصمَّم للحظات جميلة، مصنوع لك. تصميمات عصرية، جودة عالية، وراحة تدوم.',
    ),
}


def page(code):
    t = TEXT[code]
    ar = code == 'ar'
    h = t['home']
    cards = []
    for cid, en, arn, ben, bar in CATEGORIES:
        name, blurb = (arn, bar) if ar else (en, ben)
        cards.append(f'''          <article class="shop-cat" id="{cid}">
            <div class="shop-cat__icon"><svg viewBox="0 0 24 24" aria-hidden="true">{ICONS[cid]}</svg></div>
            <span class="shop-cat__badge">{t['soon']}</span>
            <h2>{name}</h2>
            <p>{blurb}</p>
            <a class="shop-cat__notify" data-cat="{name}" href="https://wa.me/201117776327" target="_blank" rel="noopener">{t['browse']}</a>
          </article>''')
    chips = '\n'.join(f'          <a href="#{cid}">{arn if ar else en}</a>' for cid, en, arn, *_ in CATEGORIES)
    return f'''<!doctype html>
<html lang="{t['lang']}" dir="{t['dir']}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{t['title']}</title>
  <meta name="description" content="{t['desc']}">
  <meta name="robots" content="noindex">
  <link rel="icon" href="assets/img/logo.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600&family=Inter:wght@400;500;600&family=Cairo:wght@400;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="styles.css">
</head>
<body class="shop-page">

  <div class="topbar">
    <a href="tel:+201117776327"><span class="topbar__label">{t['topbar']}</span><span class="topbar__short">{t['topbar_short']}</span> &nbsp;·&nbsp; <strong dir="ltr">+201117776327</strong></a>
  </div>

  <header class="header" id="top">
    <div class="container header__inner">
      <a href="{h}" class="header__logo" aria-label="WORX">
        <img src="assets/img/logo.png" alt="WORX Kitchen and Dressing" width="194" height="57">
      </a>
      <nav class="nav" id="nav" aria-label="Main">
        <a href="{h}#about">{t['about']}</a>
        <a href="{h}#services">{t['services']}</a>
        <a href="{h}#work">{t['work']}</a>
        <a href="{h}#videos">{t['videos']}</a>
        <a href="{h}#team">{t['team']}</a>
        <a href="{h}" class="nav__kids"><img src="assets/img/worx-kids-logo.png" alt="WORX Kids" width="166" height="26"></a>
        <a href="{h}#reviews">{t['reviews']}</a>
        <a href="{h}#contact">{t['contact']}</a>
        <a href="#" class="btn btn--dark nav__cta" aria-current="page">{t['shop']}</a>
      </nav>
      <div class="header__tools">
        <a href="{t['other']}" class="lang-switch" lang="{t['other_lang']}">{t['other_label']}</a>
        <button class="nav-toggle" id="navToggle" aria-label="{t['open_menu']}" aria-expanded="false" aria-controls="nav">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  </header>

  <main>
    <a class="shop-banner" href="#shop-cats">
      <img src="assets/img/shop-banner.jpg" srcset="assets/img/shop-banner-sm.jpg 1000w, assets/img/shop-banner.jpg 2000w" sizes="100vw" width="2000" height="1000" alt="{t['banner_alt']}" fetchpriority="high">
    </a>

    <section class="section section--dark shop-hero" id="shop-cats">
      <div class="container">
        <div class="section__head">
          <p class="eyebrow eyebrow--light">{t['eyebrow']}</p>
          <h1>{t['h1']}</h1>
          <p class="section__lead">{t['lead']}</p>
        </div>
        <nav class="shop-chips" aria-label="{t['shop']}">
{chips}
        </nav>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="shop-grid">
{chr(10).join(cards)}
        </div>
        <p class="shop-back"><a class="btn btn--dark" href="{h}">{t['back']}</a></p>
      </div>
    </section>
  </main>

  <footer class="footer">
    <div class="container footer__inner">
      <img src="assets/img/logo-white.png" alt="WORX Kitchen and Dressing" width="150" height="44">
      <p>© <span id="year">2026</span> {t['copyright']}</p>
    </div>
  </footer>

  <script>
    const nav = document.getElementById('nav'), toggle = document.getElementById('navToggle');
    toggle.addEventListener('click', () => toggle.setAttribute('aria-expanded', nav.classList.toggle('is-open')));
    document.querySelectorAll('.shop-cat__notify').forEach(a => {{
      a.href = 'https://wa.me/201117776327?text=' + encodeURIComponent({t['wa']!r} + a.dataset.cat);
    }});
    document.getElementById('year').textContent = new Date().getFullYear();
  </script>
</body>
</html>
'''


def main():
    (ROOT / 'shop.html').write_text(page('en'), encoding='utf-8')
    (ROOT / 'shop-ar.html').write_text(page('ar'), encoding='utf-8')
    print('Wrote shop.html and shop-ar.html')


if __name__ == '__main__':
    main()
