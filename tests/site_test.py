#!/usr/bin/env python3
"""گشت کامل سایت در چند اندازه‌ی صفحه: هر بخش باز و بسته می‌شود و هیچ‌چیز روی هم نمی‌افتد."""
import functools, http.server, os, sys, threading
from playwright.sync_api import sync_playwright
PUB = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'public')
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=PUB))
threading.Thread(target=srv.serve_forever, daemon=True).start()
R = []
import json
# داده‌ی نمونه‌ی خود آزمون؛ پاک‌شدن ملک‌های واقعی نباید آزمون را بشکند
FX = [dict(id='fx%d' % i, t=t, d=d, ty=ty, h=h, p=p, r=0, a=a, b=b, s='', img=[], st='active') for i, (t, d, ty, h, p, a, b) in enumerate((
    ('آپارتمان دو خوابه معلم', 'sale', 'apartment', 'معلم', 6000, 95, 2), ('ویلا در کوهسنگی', 'sale', 'villa', 'کوهسنگی', 25000, 300, 4),
    ('واحد اجاره‌ای سجاد', 'rent', 'apartment', 'سجاد', 500, 80, 1)))]
def feed(ctx, items):
    ctx.route('**/listings.json*', lambda r: r.fulfill(body=json.dumps({'listings': items, 'settings': {}}), content_type='application/json'))
def ok(n, c):
    R.append(bool(c))
    if not c: print('FAIL', n)
GEO = """id=>{const d=document.getElementById(id),b=e=>e.getBoundingClientRect(),k=b(d.querySelector('.ks')),t=b(d.querySelector('.crown h3')),a=b(d.querySelector('.ap')),s=b(d.querySelector('.sc'));
return {key:k.top>=0&&k.bottom<=t.top+1&&Math.abs((k.left+k.right)/2-(a.left+a.right)/2)<2, title:t.left>=a.left+15&&t.right<=a.right-15&&t.bottom<=s.top+1, fit:a.bottom<=innerHeight+1&&a.left>=0&&a.right<=innerWidth, hit:d.querySelector('.ks').contains(document.elementFromPoint((k.left+k.right)/2,(k.top+k.bottom)/2))}}"""
with sync_playwright() as p:
    br = p.chromium.launch()
    for w, h, scheme in ((320, 568, 'light'), (360, 740, 'dark'), (390, 844, 'light'), (768, 1024, 'light'), (1366, 640, 'light'), (1920, 1000, 'dark')):
        tag = '%dx%d %s ' % (w, h, scheme)
        ctx = br.new_context(viewport={'width': w, 'height': h}, color_scheme=scheme); feed(ctx, FX); g = ctx.new_page(); E = []
        g.on('pageerror', lambda e: E.append(str(e))); g.on('console', lambda m: 'Security Policy' in m.text and E.append(m.text[:100]))
        g.goto('http://127.0.0.1:%d/#list' % srv.server_port); g.wait_for_timeout(1200)
        wide = lambda: g.evaluate('document.documentElement.scrollWidth<=innerWidth')
        ok(tag + 'no sideways scroll', wide())
        isopen = lambda i: g.evaluate('i=>document.getElementById(i).open', i)
        def card():
            g.locator('#cards .card').first.click(); g.wait_for_timeout(1500)
        card()
        for k, v in g.evaluate(GEO, 'dm').items(): ok(tag + 'listing ' + k, v)
        g.evaluate("document.querySelector('#dm .sc').scrollTop=9999"); ok(tag + 'keystone stays after scroll', g.evaluate(GEO, 'dm')['hit'])
        g.locator('#dm .ks').click(); g.wait_for_timeout(700); ok(tag + 'keystone closes', not isopen('dm'))
        card(); g.keyboard.press('Escape'); g.wait_for_timeout(700); ok(tag + 'escape closes', not isopen('dm'))
        card(); g.locator('#dx').click(); g.wait_for_timeout(700); ok(tag + 'bottom close', not isopen('dm'))
        g.evaluate("Object.assign(D.settings,{phones:'آقای رضایی: ۰۹۱۵۱۲۳۴۵۶۷\\nدفتر دوم 05137654321\\n<img src=x onerror=alert(1)>: 09120000000',phone:'',wa:'09151234567',tg:'nikad'})")
        card(); g.locator('#dm .want9').click(); g.wait_for_timeout(1500)
        for k, v in g.evaluate(GEO, 'rq9').items(): ok(tag + 'contacts ' + k, v)
        links = g.locator('#rq9 a').evaluate_all('a=>a.map(x=>x.getAttribute("href"))')
        ok(tag + 'phones from panel', links[:3] == ['tel:09151234567', 'tel:05137654321', 'tel:09120000000'])
        ok(tag + 'whatsapp has file code', any(l.startswith('https://wa.me/989151234567?text=') and 'NK-' in l for l in links))
        ok(tag + 'telegram', 'https://t.me/nikad' in links)
        ok(tag + 'no injected html', g.locator('#rq9 img').count() == 0)
        g.locator('#rq9 .ks').click(); g.wait_for_timeout(700); ok(tag + 'back to listing', not isopen('rq9') and isopen('dm'))
        g.keyboard.press('Escape'); g.wait_for_timeout(700)
        g.locator('header a.btn').click(); g.wait_for_timeout(600); ok(tag + 'header consult', isopen('rq9')); g.keyboard.press('Escape'); g.wait_for_timeout(600)
        before = g.evaluate('document.documentElement.dataset.theme'); g.locator('#th').click()
        ok(tag + 'theme toggle', g.evaluate('document.documentElement.dataset.theme') != before)
        g.locator('.say button.pkb').click(); g.wait_for_timeout(600); g.locator('#pk .ls button', has_text='ویلا').click(); g.wait_for_timeout(600)
        ok(tag + 'picker filters', g.locator('#cards .card').count() == g.evaluate("D.listings.filter(l=>l.ty=='villa').length"))
        g.locator('.tq [type=reset]').click(); g.fill('#q', 'آپارتمان معلم'); g.press('#q', 'Enter'); g.wait_for_timeout(600)
        ok(tag + 'search results', g.locator('#serp article').count() > 0 and wide())
        g.locator('#bt').click(); g.wait_for_timeout(700); g.locator('#qk .list9 button').first.click(); g.wait_for_timeout(700)
        ok(tag + 'assistant answers', g.locator('#ms > *').count() >= 3)
        ok(tag + 'no errors %s' % E[:2], not E)
        g.context.close()
    ctx = br.new_context(viewport={'width': 360, 'height': 740}); feed(ctx, []); g = ctx.new_page(); E = []
    g.on('pageerror', lambda e: E.append(str(e))); g.goto('http://127.0.0.1:%d/#list' % srv.server_port); g.wait_for_timeout(1500)
    g.fill('#q', 'آپارتمان معلم'); g.press('#q', 'Enter'); g.wait_for_timeout(600)
    ok('empty site: no errors %s' % E[:2], not E); ok('empty site: says nothing was found', g.locator('#cards .card').count() == 0 and 'نتیجه' in g.inner_text('#serp'))
print('SITE: %d / %d' % (sum(R), len(R)))
sys.exit(not all(R))
