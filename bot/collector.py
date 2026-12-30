"""ربات جمع‌آور نیکاد (آزمایشی). فقط از منبع‌هایی که در collector.json با «permission» ثبت شده‌اند.
خودش را معرفی می‌کند، robots.txt را رعایت می‌کند، آرام درخواست می‌دهد و اگر سایت رد کرد، متوقف می‌شود. فقط مشهد.
نتیجه در public/suggestions.json می‌ماند تا مدیر در پنل تأیید کند؛ چیزی خودکار منتشر نمی‌شود."""
import os,re,json,time,hashlib,urllib.request,urllib.robotparser
from urllib.parse import urljoin,urlsplit
from core import mkL,magic_kind
UA='NikadCollector/1.0 (+https://github.com/BigYahoo7722/nikad)'
MINUTES=float(os.environ.get('NIKAD_MINUTES') or 100);DELAY=float(os.environ.get('NIKAD_DELAY') or 8)
MAX_NEW=40
PHONE=re.compile(r'(?:\+?98|0|۰)[\s\-]?[9۹5۵][\d۰-۹\s\-]{8,12}')
class Stop(Exception):pass
_bare=lambda n:n[4:] if n.startswith('www.') else n   # example.com و www.example.com یک سایت‌اند
class _SameHost(urllib.request.HTTPRedirectHandler):
    """ضد SSRF: هدایت فقط روی همان دامنه و بدون افت به http؛ پیش از فرستادن درخواست بررسی می‌شود."""
    def redirect_request(s,req,fp,code,msg,hdrs,new):
        a,b=urlsplit(req.full_url),urlsplit(new)
        if _bare(b.netloc)!=_bare(a.netloc) or b.scheme not in('https',a.scheme):raise urllib.error.URLError('هدایت ناامن')
        return super().redirect_request(req,fp,code,msg,hdrs,new)
safe_open=urllib.request.build_opener(_SameHost).open
class Web:
    def __init__(s,base):
        s.host=urlsplit(base).netloc;s.rp=urllib.robotparser.RobotFileParser()
        try:s.rp.parse(s.raw(urljoin(base,'/robots.txt'),200000).decode('utf-8','ignore').splitlines())
        except urllib.error.HTTPError as e:
            if e.code!=404:raise Stop('robots.txt در دسترس نیست (%s)'%e.code)
            s.rp.parse([])
    def raw(s,url,limit):
        with safe_open(urllib.request.Request(url,headers={'User-Agent':UA}),timeout=30) as r:
            if _bare(urlsplit(r.url).netloc)!=_bare(s.host):raise Stop('هدایت به دامنه‌ی دیگر')
            b=r.read(limit+1)
        if len(b)>limit:raise ValueError('بزرگ‌تر از حد مجاز')
        return b
    def get(s,url,limit=2000000):
        u=urlsplit(url)
        if u.netloc!=s.host or (u.scheme!='https' and not os.environ.get('NIKAD_TEST')):raise ValueError('نشانی غیرمجاز')
        if not s.rp.can_fetch(UA,url):raise Stop('robots.txt اجازه نمی‌دهد')
        time.sleep(max(DELAY,s.rp.crawl_delay(UA) or 0))
        try:return s.raw(url,limit)
        except urllib.error.HTTPError as e:
            if e.code in(401,403,429):raise Stop('سایت درخواست را رد کرد (%s)'%e.code)
            raise
def consent(web,base):
    """در زدن: صاحب سایت باید nikad-allow.txt را روی دامنه‌ی خودش بگذارد و هر لحظه با برداشتنش اجازه را پس می‌گیرد."""
    try:t=web.get(urljoin(base,'/nikad-allow.txt'),20000).decode('utf-8-sig','ignore')
    except ValueError:raise Stop('اجازه داده نشده: به‌جای فایل اجازه یک صفحه‌ی بزرگ برگشت')
    except urllib.error.HTTPError as e:
        if e.code in(404,410):raise Stop('اجازه داده نشده: فایل اجازه روی سایت منبع نیست')
        raise
    d={k.strip().lower():v.strip().lower() for k,_,v in (l.partition(':') for l in t.splitlines() if not l.startswith('#')) if v.strip()}
    if d.get('bot')!='nikadcollector' or d.get('site')!=urlsplit(SITE).netloc:raise Stop('اجازه داده نشده: فایل اجازه برای این ربات و این سایت نیست')
    if d.get('until') and d['until']<time.strftime('%Y-%m-%d'):raise Stop('اجازه داده نشده: مهلت آن تمام شده است')
    return d.get('photos') if d.get('photos') in('hotlink','copy') else 'none'
def rights(web,src):
    """چه کاری با عکس مجاز است: none یا hotlink (فقط نمایش از منبع) یا copy. مدیر فقط می‌تواند سخت‌گیرتر کند."""
    need=src.get('type')!='feed' or src.get('consent')
    r=consent(web,src.get('url') or src.get('list') or src['urls'][0]) if need else 'copy'
    return 'hotlink' if r=='copy' and (src.get('photos')=='hotlink' or src.get('backup') is False) else r
DIGITS=str.maketrans('۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩يك','01234567890123456789یک')
def extras(t):
    """از متن آگهی فیلدهای فایلینگ را درمی‌آورد؛ «بدون» و «فاقد» را می‌فهمد."""
    t=str(t).translate(DIGITS).replace('\u200c',' ')
    for i,w in enumerate(('یک|تک','دو','سه','چهار','پنج'),1):t=re.sub(r'(?<!\S)(?:%s)\s*(?=خواب)'%w,'%d '%i,t)
    has=lambda w:bool(re.search(w,t)) and not re.search(r'(?:بدون|فاقد)\s*(?:%s)'%w,t)
    n=lambda rx:next((int(m) for m in re.findall(rx,t)),0)
    pick=lambda pairs:next((k for k,w in pairs if re.search(w,t)),'')
    return {'el':has('آسانسور|اسانسور'),'sr':has('انباری'),'pk':int(has('پارکینگ')),'ng':has('قابل مذاکره|توافقی'),
        'b':n(r'(\d+)\s*خواب'),'fl':n(r'طبقه\s*(\d+)'),'yr':n(r'ساخت\D{0,4}(1[34]\d\d)'),'a':n(r'(\d{2,5})\s*متر'),
        'dr':pick([(k,r'(?:جهت|موقعیت)\D{0,6}'+w) for k,w in(('north','شمالی'),('south','جنوبی'),('east','شرقی'),('west','غربی'))]),
        'dc':pick((('single','تک ?برگ'),('agreement','قولنامه'),('cooperative','تعاونی'))),
        'am':[k for k,w in(('balcony','بالکن'),('terrace','تراس'),('yard','حیاط'),('lobby','لابی'),('intercom','آیفون'),('cabinet','کابینت'),('security','نگهبان|سرایدار'),('pool','استخر'),('gym','باشگاه|سالن ورزش'),('remote','ریموت')) if has(w)]}
def items(web,src):
    """type=feed: آرایه‌ی JSON با کلیدهای city,key,title,images و فیلدهای سایت. type=jsonld: صفحه‌هایی با داده‌ی schema.org"""
    if src['type']=='feed':
        yield from json.loads(web.get(src['url']));return
    for url in src.get('urls',[])[:MAX_NEW]:
        html=web.get(url).decode('utf-8','ignore')
        for block in re.findall(r'<script[^>]+application/ld\+json[^>]*>([\s\S]*?)</script>',html):
            try:o=json.loads(block)
            except ValueError:continue
            for x in o if isinstance(o,list) else [o]:
                if not isinstance(x,dict) or not x.get('name'):continue
                a=x.get('address') or {};f=x.get('floorSize') or {};im=x.get('image') or []
                if not isinstance(a,dict):a={}
                yield {'key':url,'city':a.get('addressLocality'),'title':x['name'],'s':x.get('description'),'h':a.get('streetAddress') or 'مشهد',
                       'a':f.get('value') if isinstance(f,dict) else 0,'b':x.get('numberOfBedrooms') or x.get('numberOfRooms'),'images':im if isinstance(im,list) else [im]}
def shrink(b,k,px=1280,q=72):
    """عکس را قبل از ذخیره کوچک می‌کند (بدون رد در تاریخچه‌ی مخزن). بدون Pillow همان عکس برمی‌گردد."""
    try:
        import io;from PIL import Image
        im=Image.open(io.BytesIO(b)).convert('RGB');im.thumbnail((px,px));o=io.BytesIO();im.save(o,'JPEG',quality=q,optimize=True)
        return (o.getvalue(),'jpg') if o.tell()<len(b) else (b,k)
    except Exception:return b,k
def full(root):
    return sum(os.path.getsize(os.path.join(d,f)) for d,_,fs in os.walk(os.path.join(root,'public')) for f in fs)>700*1048576
SITE=os.environ.get('NIKAD_SITE') or 'https://%s.github.io/'%(os.environ.get('GITHUB_REPOSITORY_OWNER') or 'bigyahoo7722').lower()
def hosts_of(src):return {urlsplit(src.get('url') or src.get('list') or src['urls'][0]).netloc,*src.get('image_hosts',[])}
def allowed(url,hosts):
    u=urlsplit(url);return u.netloc in hosts and (u.scheme=='https' or bool(os.environ.get('NIKAD_TEST')))
def streamable(url,hosts):
    """آیا عکس وقتی از داخل سایت ما خواسته شود باز می‌شود؟"""
    if not allowed(url,hosts) or re.search(r'[\s"\'<>\\`]',url) or len(url)>500:return False
    try:
        time.sleep(min(DELAY,1))
        with safe_open(urllib.request.Request(url,headers={'User-Agent':UA,'Referer':SITE}),timeout=20) as r:
            if not allowed(r.url,hosts) or r.headers.get('Cross-Origin-Resource-Policy','').lower() in('same-origin','same-site'):return False
            return magic_kind(r.read(16)) in('jpg','png','webp')
    except Exception:return False
def copy(webs,url,hosts,updir,size=(1280,72)):
    if not allowed(url,hosts):return None
    try:
        h=urlsplit(url).netloc
        if h not in webs:webs[h]=Web(url)
        return image(webs[h],url,updir,size)
    except Stop:return None
def image(web,url,updir,size=(1280,72)):
    try:
        b=web.get(url,3*1048576);k=magic_kind(b[:16])
        if k not in('jpg','png','webp'):return None
        b,k=shrink(b,k,*size);n=hashlib.sha256(b).hexdigest()[:24]+'.'+k;os.makedirs(updir,exist_ok=True)
        open(os.path.join(updir,n),'wb').write(b);return 'uploads/'+n
    except Stop:raise
    except Exception:return None
WHY=(('اجازه داده نشده','صاحب سایت هنوز اجازه نداده است (فایل nikad-allow.txt).'),('robots','سایت اجازه‌ی ورود ربات را نداده است.'),('کپچا','سایت از ربات خواست ثابت کند انسان است؛ ربات ایستاد.'),('رد کرد','سایت ربات را راه نداد.'),('Timeout','سایت دیر جواب داد یا باز نشد.'),('URLError','به سایت وصل نشدیم.'),('playwright','مرورگر ربات نصب نشده است.'))
def collect(root,store,have,test=False):
    """خروجی: (ملک‌های تازه، گزارش هر سایت)"""
    try:cfg=json.load(open(os.path.join(root,'collector.json'),encoding='utf-8'))
    except FileNotFoundError:return [],[]
    out=[];report=[];known=set(store['seen'])|set(have);srcs=cfg.get('sources',[]);end=time.time()+MINUTES*60
    for n,src in enumerate(srcs):
        name=str(src.get('name','منبع'))[:40];r={'name':name,'found':0,'other_city':0,'problem':'','sample':[]};report.append(r)
        if not str(src.get('permission','')).strip():r['problem']='اجازه‌ی این سایت ثبت نشده است.';continue
        limit=5 if test else int(src.get('max') or 100);stop=time.time()+max(0,end-time.time())/(len(srcs)-n)
        try:
            base=src.get('url') or src.get('list') or src['urls'][0];web=Web(base)
            mode=rights(web,src)
            if src['type']=='browser':
                import browser
                found=browser.items({**src,'name':name},web.rp,set() if test else known,limit,Stop)
            else:found=items(web,src)
            for it in found:
                if r['found']>=limit or time.time()>stop:break
                if not isinstance(it,dict):continue
                if 'مشهد' not in str(it.get('city') or '').replace('ي','ی'):r['other_city']+=1;continue
                i='c'+hashlib.sha256((name+str(it.get('key') or it.get('title'))).encode()).hexdigest()[:11]
                if i in known and not test:continue
                clean=lambda v:PHONE.sub('',str(v or '')).strip()
                got={k:v for k,v in it.items() if v not in(None,'',0,False,[])}
                l=mkL({**extras('%s %s'%(it.get('title'),it.get('s'))),**got,'t':clean(it.get('title')),'h':clean(it.get('h')) or 'مشهد','ad':clean(it.get('ad')),'s':clean(it.get('s')),'img':[],'pl':'','vd':'','tr':''},i)
                if src.get('type')!='feed' or src.get('consent'):l['s']=(l['s']+'\nمنبع: '+name).strip()
                if not l['t']:continue
                r['found']+=1;up=os.path.join(root,'public','uploads')
                if test:
                    r['sample'].append({'t':l['t'],'h':l['h'],'p':l['p'],'r':l['r'],'a':l['a'],'b':l['b'],'photos':len(it.get('files') or it.get('images') or [])});continue
                hosts=hosts_of(src);webs={web.host:web}
                for u in [] if mode=='none' else (it.get('images') or [])[:6]:
                    u=urljoin(str(it.get('key') if src['type']!='feed' else base),str(u))
                    if src.get('photos')!='copy' and streamable(u,hosts):
                        l['img'].append(u)
                        if mode=='copy' and src.get('backup',True) and not full(root):
                            x=copy(webs,u,hosts,up,(640,62))
                            if x:l.setdefault('bk',{})[u]=x
                    elif mode=='copy' and not full(root):
                        x=copy(webs,u,hosts,up)
                        if x:l['img'].append(x)
                l['src']=name;l['key']=str(it.get('key') or it.get('title'));out.append(l);known.add(i)
        except Exception as e:
            t=type(e).__name__+' '+str(e);r['problem']=next((m for k,m in WHY if k in t),'خطای غیرمنتظره؛ به سازنده‌ی سایت خبر دهید.');r['detail']=t[:150]
    return out,report
