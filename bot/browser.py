"""حالت مرورگر ربات جمع‌آور: کروم، اسکرول، مکث تصادفی. خودش را معرفی می‌کند؛ اگر سایت رد کند یا کپچا بدهد، متوقف می‌شود."""
import os,re,time,random,hashlib
from urllib.parse import urljoin,urlsplit
TAG='NikadCollector/1.0 (+https://github.com/BigYahoo7722/nikad)'
DIGITS=str.maketrans('۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩يك','01234567890123456789یک')
def norm(t):return str(t or '').translate(DIGITS).replace('٬','').replace(',','').replace('٫','.')
def money(t):
    """متن قیمت ← میلیون تومان"""
    t=re.sub(r'(\d)/(\d)',r'\1.\2',norm(t));total=0
    for n,u in re.findall(r'([\d.]+)\s*(میلیارد|میلیون)',t):total+=float(n)*(1000 if u=='میلیارد' else 1)
    if total:return total
    m=re.search(r'\d{6,}',t);return int(m.group())/1e6 if m else 0
def first(t):
    m=re.search(r'\d+',norm(t));return int(m.group()) if m else 0
def kind(t):
    for k,rx in(('villa','ویلا'),('land','زمین|کلنگ'),('shop','مغازه|تجاری'),('office','دفتر کار|اداری')):
        if re.search(rx,t):return k
    return 'apartment'
def pause():
    d=os.environ.get('NIKAD_DELAY');time.sleep(float(d) if d else random.uniform(7,15))
def items(src,rp,known,limit,Stop):
    """src: list, link (سلکتور لینک آگهی), fields{title,city,price,rent,area,rooms,hood,desc,category}, images, image_hosts, city"""
    from playwright.sync_api import sync_playwright
    host=urlsplit(src['list']).netloc;hosts={host,*src.get('image_hosts',[])};F=src.get('fields',{})
    def allowed(u):
        if not rp.can_fetch('NikadCollector',u):raise Stop('robots.txt اجازه نمی‌دهد')
    with sync_playwright() as p:
        try:br=p.chromium.launch(channel='chrome')
        except Exception:br=p.chromium.launch()
        try:
            probe=br.new_page();ua=probe.evaluate('navigator.userAgent').replace('Headless','');probe.close()
            ctx=br.new_context(user_agent=ua+' '+TAG,locale='fa-IR',timezone_id='Asia/Tehran');pg=ctx.new_page()
            def visit(u):
                if urlsplit(u).netloc!=host:raise Stop('دامنه‌ی دیگر')
                allowed(u);pause();r=pg.goto(u,wait_until='domcontentloaded',timeout=60000)
                if r and r.status in(401,403,429):raise Stop('سایت درخواست را رد کرد (%s)'%r.status)
                if urlsplit(pg.url).netloc!=host:raise Stop('هدایت به دامنه‌ی دیگر')
                pg.wait_for_timeout(1500)
                if pg.locator('iframe[src*="captcha"], .g-recaptcha, .h-captcha, .cf-turnstile').count():raise Stop('سایت کپچا نشان داد')
                for _ in range(random.randint(3,6)):
                    pg.mouse.wheel(0,random.randint(400,900));pg.wait_for_timeout(random.randint(500,1400))
            def text(k,default=''):
                sel=F.get(k) or default
                if not sel:return ''
                l=pg.locator(sel);return l.first.inner_text(timeout=3000).strip() if l.count() else ''
            def links():
                page=src['list']
                for _ in range(int(src.get('pages') or 10)):
                    visit(page);found=pg.eval_on_selector_all(src['link'],'a=>a.map(x=>x.href)')
                    nx=pg.locator(src['next']) if src.get('next') else None
                    page=urljoin(page,nx.first.get_attribute('href') or '') if nx and nx.count() else ''
                    yield from found
                    if not page:return
            done=0;seen=set();queue=[]
            for u in links():
                if u not in seen:seen.add(u);queue.append(u)
            for u in queue:
                if done>=limit:break
                i='c'+hashlib.sha256((src['name'][:40]+u).encode()).hexdigest()[:11]
                if i in known:continue
                visit(u);done+=1
                title=text('title','h1');cat=text('category')+' '+title
                rent=bool(re.search('رهن|اجاره|ودیعه',cat))
                imgs=pg.eval_on_selector_all(src.get('images','main img'),'a=>a.map(x=>x.currentSrc||x.src)')
                yield {'key':u,'city':text('city') if F.get('city') else src.get('city'),'title':title,'s':text('desc'),'h':text('hood'),
                    'd':'rent' if rent else 'sale','ty':kind(cat),'p':money(text('price')),'r':money(text('rent')),'a':first(text('area')),'b':first(text('rooms')),'images':[urljoin(u,x) for x in dict.fromkeys(imgs) if x]}
        finally:br.close()
