#!/usr/bin/env python3
"""سیاست امنیت محتوا (CSP) را به‌صورت <meta> در صفحات public/ می‌گذارد (گیت‌هاب Pages هدر سفارشی نمی‌دهد).
اسکریپت‌های داخلی فقط با هش مجازند. بعد از هر ویرایش HTML اجرا می‌شود (ورک‌فلو خودش اجرا می‌کند).
استفاده: python3 tools/csp.py public [--connect https://مبدأ-اضافه]"""
import re,sys,hashlib,base64,os
def build(html,extra):
    hs=''.join(" 'sha256-%s'"%base64.b64encode(hashlib.sha256(m.encode('utf-8')).digest()).decode() for m in re.findall(r'<script>([\s\S]*?)</script>',html))
    return ("default-src 'none'; script-src 'self'%s; style-src 'self' 'unsafe-inline'; img-src 'self' data:; media-src 'self'; font-src 'self'; connect-src 'self' https://api.github.com%s; object-src 'none'; base-uri 'none'; form-action 'self'"%(hs,(' '+extra) if extra else ''))
def inject(path,extra=''):
    h=open(path,encoding='utf-8').read();h=re.sub(r'<meta http-equiv="Content-Security-Policy"[^>]*>\n?','',h)
    tag='<meta http-equiv="Content-Security-Policy" content="%s">\n'%build(h,extra)
    m=re.search(r'<meta charset="utf-8">',h,re.I)
    h=h[:m.end()]+'\n'+tag+h[m.end():] if m else h.replace('<head>','<head>\n'+tag,1)
    open(path,'w',encoding='utf-8').write(h)
if __name__=='__main__':
    d=sys.argv[1] if len(sys.argv)>1 else 'public';extra=sys.argv[sys.argv.index('--connect')+1] if '--connect' in sys.argv else ''
    for n in('index.html','panel.html'):
        p=os.path.join(d,n)
        if os.path.exists(p):inject(p,extra);print('CSP meta:',p)
