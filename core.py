"""هسته‌ی اعتبارسنجی مشترک بین سرور (app.py) و ربات گیت‌هاب (bot/bot.py). فقط کتابخانه‌ی استاندارد."""
import re
TYPES=('apartment','villa','land','shop','office');STATUS=('active','reserved','sold');DIRS=('north','south','east','west');DOCS=('single','agreement','cooperative','other')
AMEN=('balcony','terrace','yard','lobby','intercom','cabinet','heating','cooling','security','pool','gym','remote')
IMG_RE=r'(?:/?uploads/[a-f0-9]{24}\.(jpg|png|webp)|https://[^\s"\'<>\\`]{4,500})';VID_RE=r'/?uploads/[a-f0-9]{24}\.(mp4|webm)'
SET_LENS={'phones':600,'phone':30,'wa':20,'tg':40,'botName':40,'welcome':600,'fallback':600}
sstr=lambda v,n:v.strip()[:n] if isinstance(v,str) else ''
def num(v):
    try:x=float(v)
    except (TypeError,ValueError):return 0
    return (int(x) if x==int(x) else x) if 0<=x<=1e7 else 0
def mkL(b,i,norm=lambda u:u):
    g=b.get;ok=lambda v,rx:isinstance(v,str) and re.fullmatch(rx,v)
    im=[norm(x) for x in (g('img') if isinstance(g('img'),list) else []) if ok(x,IMG_RE)][:12]
    tr=g('tr').strip() if ok(g('tr') if isinstance(g('tr'),str) else '',r'\s*https://[^\s<>"\']{3,300}\s*') else ''
    yr=num(g('yr'));yr=yr if 1300<=yr<=1500 else 0
    return {'id':i,'t':sstr(g('t'),120),'d':'rent' if g('d')=='rent' else 'sale','ty':g('ty') if g('ty') in TYPES else 'apartment','st':g('st') if g('st') in STATUS else 'active',
    'p':num(g('p')),'r':num(g('r')),'a':num(g('a')),'b':num(g('b')),'ba':num(g('ba')),'pk':num(g('pk')),'fl':num(g('fl')),'fs':num(g('fs')),'yr':yr,
    'sr':bool(g('sr')),'el':bool(g('el')),'ng':bool(g('ng')),'ft':bool(g('ft')),'dr':g('dr') if g('dr') in DIRS else '','dc':g('dc') if g('dc') in DOCS else '',
    'am':[x for x in (g('am') if isinstance(g('am'),list) else []) if x in AMEN],'h':sstr(g('h'),80),'ad':sstr(g('ad'),200),'s':sstr(g('s'),1500),
    'img':im,'pl':norm(g('pl')) if ok(g('pl'),IMG_RE) else '','vd':norm(g('vd')) if ok(g('vd'),VID_RE) else '','tr':tr}
def media(l):return [x for x in (l.get('img') or [])+[l.get('pl'),l.get('vd')] if x]
def faq_clean(b,i):
    q=[sstr(x,150) for x in (b.get('q') if isinstance(b.get('q'),list) else [])];q=[x for x in q if x][:12];a=sstr(b.get('a'),1000)
    c=sstr(b.get('c'),30)
    return {'id':i,'q':q,'a':a,**({'c':c} if c else {})} if q and a else None
def settings_clean(b,cur):
    s=dict(cur)
    for k,l in SET_LENS.items():
        v=b.get(k)
        if isinstance(v,str):s[k]=(v.strip().lstrip('@') if k=='tg' else v.strip())[:l]
    return s
def magic_kind(head):
    """نوع فایل از روی امضا: jpg/png/webp/mp4/webm یا ''"""
    if head[:2]==b'\xff\xd8':return 'jpg'
    if head[:2]==b'\x89P':return 'png'
    if head[:4]==b'RIFF' and head[8:12]==b'WEBP':return 'webp'
    if head[4:8]==b'ftyp':return 'mp4'
    if head[:4]==b'\x1a\x45\xdf\xa3':return 'webm'
    return ''
