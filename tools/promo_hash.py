#!/usr/bin/env python3
"""Print the hash of a promo code for STORE.promoCodes in shop-products.js.

The site stores only these hashes, never the codes themselves, so a code
can't be read from the page source. Must match promoHash() in shop.js.

    python3 tools/promo_hash.py WX7K-29QP
"""
import hashlib, re, sys

SALT, ROUNDS = b'worx-promo-v1', 150000

def norm(code):
    # Upper case, letters and digits only, and the letter O counts as zero
    return re.sub(r'[^A-Z0-9]', '', code.upper()).replace('O', '0')

for code in sys.argv[1:]:
    print(hashlib.pbkdf2_hmac('sha256', norm(code).encode(), SALT, ROUNDS).hex())
