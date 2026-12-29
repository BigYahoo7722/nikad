#!/usr/bin/env python3
"""سیاست امنیت محتوا (CSP) را به‌صورت <meta> در صفحات public/ می‌گذارد (گیت‌هاب Pages هدر سفارشی نمی‌دهد).
اسکریپت‌های داخلی فقط با هش مجازند. بعد از هر ویرایش HTML اجرا می‌شود (ورک‌فلو خودش اجرا می‌کند).
استفاده: python3 tools/csp.py public [--connect https://مبدأ-اضافه]"""
import re,sys,hashlib,base64,os,json
from urllib.parse import urlsplit
def photo_hosts():
    """دامنه‌ی عکس‌های پخشی: فقط منبع‌های دارای اجازه در collector.json"""
    try:
        with open(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'collector.json'),encoding='utf-8') as f:cfg=json.load(f)
    except (OSError,ValueError):return ''
    hs=set()
    for s in cfg.get('sources',[]):
        if str(s.get('permission','')).strip():
            hs.add(urlsplit(s.get('url') or s.get('list') or (s.get('urls') or [''])[0]).netloc);hs.update(s.get('image_hosts',[]))
    return ''.join(' https://'+h for h in sorted(hs) if re.fullmatch(r'[A-Za-z0-9.\-]+(:\d+)?',h))
def relay():
    """فقط همان نشانی واسط تلگرام در connect-src"""
    try:
        u=json.load(open(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'public','relay.json'),encoding='utf-8'))['url']
        return ' https://script.google.com https://script.googleusercontent.com' if re.fullmatch(r'https://script\.google\.com/macros/s/[\w-]+/exec',u) else ''
    except Exception:return ''
def build(html,extra):
    hs=''.join(" 'sha256-%s'"%base64.b64encode(hashlib.sha256(m.encode('utf-8')).digest()).decode() for m in re.findall(r'<script>([\s\S]*?)</script>',html))
    return ("default-src 'none'; script-src 'self'%s; style-src 'self' 'unsafe-inline'; img-src 'self' data:%s; media-src 'self'; font-src 'self'; connect-src 'self' https://api.github.com%s%s; object-src 'none'; base-uri 'none'; form-action 'self'; upgrade-insecure-requests"%(hs,photo_hosts(),(' '+extra) if extra else '',relay()))
def inject(path,extra=''):
    h=open(path,encoding='utf-8').read();h=re.sub(r'\n*<meta http-equiv="Content-Security-Policy"[^>]*>\n*','\n',h)
    tag='<meta http-equiv="Content-Security-Policy" content="%s">\n'%build(h,extra)
    m=re.search(r'<meta charset="utf-8">',h,re.I)
    h=h[:m.end()]+'\n'+tag.rstrip('\n')+h[m.end():] if m else h.replace('<head>','<head>\n'+tag,1)
    open(path,'w',encoding='utf-8').write(h)
if __name__=='__main__':
    d=sys.argv[1] if len(sys.argv)>1 else 'public';extra=sys.argv[sys.argv.index('--connect')+1] if '--connect' in sys.argv else ''
    for n in('index.html','panel.html'):
        p=os.path.join(d,n)
        if os.path.exists(p):inject(p,extra);print('CSP meta:',p)
