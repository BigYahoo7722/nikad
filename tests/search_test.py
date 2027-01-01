#!/usr/bin/env python3
"""آزمون سخت‌گیرانه‌ی فهم موتور جستجو: نتیجه‌ی هر پرسش باید دقیقاً همین باشد."""
import functools, http.server, json, os, sys, threading
from playwright.sync_api import sync_playwright
PUB = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'public')
def L(i, d, ty, h, p, a, b=0, r=0, **k):
    return dict(id=i, t=i, d=d, ty=ty, h=h, p=p, r=r, a=a, b=b, s='', img=[], **k)
FX = [L('a','sale','apartment','بلوار معلم',6800,95,2,pk=1,el=True), L('b','sale','apartment','هاشمیه',12000,150,3,pk=1,el=True,sr=True),
      L('c','rent','apartment','معلم',500,80,2,15,el=True), L('d','rent','apartment','سجاد',1000,120,3),
      L('e','sale','villa','وکیل‌آباد',25000,400,4,am=['pool','yard']), L('f','rent','shop','احمدآباد',300,40,0,30),
      L('g','sale','land','قاسم آباد',3000,200), L('h','sale','office','سجاد',5500,70,1,st='sold'), L('i','sale','apartment','الهیه',4200,75,1)]
CASES = """آپارتمان در معلم=ac
خرید آپارتمان=abi
اجاره آپارتمان دو خوابه=c
آپارتمان تا ۷ میلیارد=ai
ویلا=e
ویلای استخردار=e
زمین تا ۴ میلیارد=g
مغازه اجاره‌ای=f
رهن کامل=d
آپارتمان بین ۵ تا ۸ میلیارد=a
خونه سه خوابه=bd
آپارتمان حداقل ۳ خواب خرید=b
۲ تا ۳ خواب آپارتمان=abcd
بیشتر از ۱۰۰ متر آپارتمان=bd
زیر ۸۰ متر=cfhi
۱۰۰ متری=a
آپارتمان بدون پارکینگ خرید=i
آپارتمان با آسانسور و انباری=b
هاشمیه=b
وکیل اباد=e
قیمت ۱۲ میلیارد=b
تا ۵ میلیارد و ۵۰۰ خرید=ghi
۶/۵ میلیارد=ah
رهن تا ۶۰۰ اجاره تا ۲۰=c
اجاره زیر ۲۰ و رهن تا ۵۰۰=c
اجاره تا ۲۰ میلیون=c
ودیعه زیر ۴۰۰=f
ماهی ۱۵ تومن=c
آپارتمان معلم رهن=c
سلام یه آپارتمان دو خوابه تو معلم میخوام برای خرید=a
ویلا یا زمین=eg
آپارتمان در سجاد یا هاشمیه=bd
آپارتمان غیر از معلم=bdi
ملک به جز آپارتمان خرید=egh
دفتر=h
اپارتمن هاشمیه=b
آپارتمان محله سجاد=d
qzxwvk=
<script>alert(1)</script>="""
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=PUB))
threading.Thread(target=srv.serve_forever, daemon=True).start()
with sync_playwright() as p:
    g = p.chromium.launch().new_page()
    g.goto('http://127.0.0.1:%d/#x' % srv.server_port); g.wait_for_timeout(1500)
    g.evaluate('x=>{D.listings=x}', FX)
    ok = 0
    cases = [c.rsplit('=', 1) for c in CASES.split('\n')]
    for q, want in cases:
        got = ''.join(sorted(g.evaluate("q=>NKQ(q).all.filter(r=>r.d.l).map(r=>r.d.l.id)", q)))
        ok += got == want
        if got != want: print('FAIL', q, 'want', want, 'got', got)
    for q, first in (('ارزان‌ترین آپارتمان خرید', 'i'), ('بزرگترین ملک', 'e')):
        got = g.evaluate("q=>NKQ(q).all.filter(r=>r.d.l).map(r=>r.d.l.id)", q)
        ok += got[:1] == [first]; cases.append(0)
        if got[:1] != [first]: print('FAIL', q, got)
    for q, h in (('آپارتمان در شهرک شیرین', 'شهرک شیرین'), ('واحد در فرامرز عباسی', 'فرامرز عباسی'), ('خانه قاسم آباد', 'قاسم آباد'), ('سند و لوله کشی گاز', None)):
        tags = [t for t in g.evaluate("q=>NKQ(q).tags", q) if t.startswith('محله')]
        good = tags == (['محله: ' + h] if h else []); ok += good; cases.append(0)
        if not good: print('FAIL', q, tags)
    print('SEARCH: %d / %d' % (ok, len(cases)))
    sys.exit(ok != len(cases))
