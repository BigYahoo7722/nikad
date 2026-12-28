#!/usr/bin/env python3
"""آزمون لایه‌های امنیتی نیکاد."""
import functools, glob, http.server, os, re, subprocess, sys, threading, urllib.request
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(ROOT)
sys.path[:0] = [ROOT, ROOT + '/bot', ROOT + '/tools']
import core, collector, csp
from playwright.sync_api import sync_playwright
R = []
def ok(name, cond):
    R.append(bool(cond))
    if not cond: print('FAIL', name)
def serve(handler):
    s = http.server.ThreadingHTTPServer(('127.0.0.1', 0), handler)
    threading.Thread(target=s.serve_forever, daemon=True).start()
    return 'http://127.0.0.1:%d/' % s.server_port
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(s, *a): pass

# ۱) پاک‌سازی ورودی سرور
X = '"><img src=x onerror="window.__x=1">'
m = core.mkL({'img': ['../../etc/passwd', 'javascript:alert(1)', 'http://a/b.jpg', 'uploads/../x.jpg'], 'tr': 'javascript:alert(1)',
              'vd': 'https://evil/x.mp4', 'pl': 'file:///etc/passwd', 'ty': X, 'st': X, 'p': 'nan', 'a': 1e99, 't': 'x' * 999}, 'a')
ok('paths', m['img'] == [] and not m['tr'] and not m['vd'] and not m['pl'])
ok('enums', m['ty'] == 'apartment' and m['st'] == 'active' and m['p'] == 0 and m['a'] == 0 and len(m['t']) == 120)

# ۲) سیاست امنیت محتوا
for n in ('index', 'panel'):
    h = open('public/%s.html' % n, encoding='utf-8').read()
    c = re.search(r'Content-Security-Policy" content="([^"]+)"', h)[1]
    sc = re.search(r'script-src([^;]*)', c)[1]
    ok(n + ' csp', "default-src 'none'" in c and "object-src 'none'" in c and "base-uri 'none'" in c and 'unsafe' not in sc and '*' not in sc)
    ok(n + ' hashes', c == csp.build(re.sub(r'<meta http-equiv="Content-Security-Policy"[^>]*>', '', h), ''))
    ok(n + ' guard', 'src="guard.js"' in h and 'no-referrer' in h)

# ۳) ضد SSRF: هدایت به دامنه‌ی دیگر هرگز درخواست نشود
hits = []
class Victim(Quiet):
    def do_GET(s): hits.append(1); s.send_response(200); s.end_headers()
victim = serve(Victim)
class Redir(Quiet):
    def do_GET(s): s.send_response(302); s.send_header('Location', victim); s.end_headers()
try: collector.safe_open(urllib.request.Request(serve(Redir)), timeout=5); blocked = False
except Exception: blocked = True
ok('ssrf', blocked and not hits)

# ۴) رمز لو‌رفته در فایل‌ها، و زنجیره‌ی تأمین
bad = []
for f in subprocess.check_output(['git', 'ls-files', '-co', '--exclude-standard'], text=True).split('\n'):
    if os.path.isfile(f) and os.path.getsize(f) < 2_000_000:
        if re.search(rb'gh[pousr]_[A-Za-z0-9]{36}|github_pat_[A-Za-z0-9_]{60}|BEGIN [A-Z ]*PRIVATE KEY', open(f, 'rb').read()): bad.append(f)
ok('secrets %s' % bad, not bad)
for f in glob.glob('.github/workflows/*.yml'):
    y = open(f, encoding='utf-8').read()
    ok(f + ' pinned', all(re.fullmatch(r'[\w./-]+@[0-9a-f]{40}', u) for u in re.findall(r'uses:\s*(\S+)', y)))
    ok(f + ' perms', 'permissions:' in y and 'pull_request_target' not in y and 'write-all' not in y)

# ۵) تزریق کد در مرورگر
site = serve(functools.partial(Quiet, directory=ROOT + '/public'))
class Frame(Quiet):
    def do_GET(s):
        s.send_response(200); s.send_header('Content-Type', 'text/html'); s.end_headers()
        s.wfile.write(('<iframe sandbox="allow-scripts allow-same-origin" src="%s#x"></iframe>' % site).encode())
with sync_playwright() as p:
    b = p.chromium.launch(); g = b.new_page(); errs = []; g.on('pageerror', lambda e: errs.append(str(e))); g.on('dialog', lambda d: (errs.append('dialog'), d.dismiss()))
    g.add_init_script("localStorage.setItem('nk_hist','{\"a\":1}')")
    g.goto(site + '#x'); g.wait_for_timeout(1500)
    g.evaluate("X=>{D.listings=[{id:'z1',t:X,d:'sale',ty:'apartment',h:X,ad:X,s:X,p:1,a:1,b:1,img:['x\" onerror=\"window.__x=1'],tr:'javascript:window.__x=1',pl:X,vd:X}];cards(D.listings);showL(D.listings[0])}", X)
    g.wait_for_timeout(300); g.keyboard.press('Escape')
    g.evaluate("X=>{const q=document.getElementById('q');q.value=X;q.dispatchEvent(new Event('input'));document.getElementById('hs').requestSubmit()}", X)
    g.wait_for_timeout(800)
    ok('xss', not g.evaluate('window.__x') and not g.locator('img[onerror]').count() and not g.locator('a[href^="javascript"]').count())
    g.goto(site + '?q=' + 'a' * 5000); g.wait_for_timeout(2500)
    ok('long query', g.evaluate('1') == 1)
    ok('no errors %s' % errs, not errs)
    g.goto(serve(Frame)); g.wait_for_timeout(1500)
    f = g.frames[1] if len(g.frames) > 1 else None
    ok('clickjack', f and f.evaluate("getComputedStyle(document.documentElement).display") == 'none')
print('SECURITY: %d / %d' % (sum(R), len(R)))
sys.exit(not all(R))
