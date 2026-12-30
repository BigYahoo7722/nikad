"""دفتر کار نیکاد: بازرس ← نظافتچی ← نگهبان ← مدیر (گزارش). بعد از ربات جمع‌آور اجرا می‌شود.
فقط ملک‌هایی که ربات آورده حذف یا به‌روز می‌شوند؛ ملک‌های دستی دست‌نخورده می‌مانند."""
import os,sys,re,json,time,urllib.error
sys.dont_write_bytecode=True
from collect_run import ROOT,load,save,git
from collector import Web,items,streamable,copy,hosts_of,full,rights
from core import media,magic_kind
BUDGET=700*1048576;MISS=3
def read(p,d):
    p=os.path.join(ROOT,p)
    if not os.path.exists(p):return d
    with open(p,encoding='utf-8') as f:return json.load(f)
def write(p,o):
    p=os.path.join(ROOT,p);os.makedirs(os.path.dirname(p),exist_ok=True)
    with open(p,'w',encoding='utf-8') as f:json.dump(o,f,ensure_ascii=False,indent=1)
def inspect(origins):
    """{id: (gone, item)} فقط برای ملک‌هایی که وضعیتشان با اطمینان معلوم شد"""
    out={};cfg=read('collector.json',{'sources':[]})
    for src in cfg.get('sources',[]):
        name=str(src.get('name','منبع'))[:40];mine={i:o for i,o in origins.items() if o['src']==name}
        if not mine or not str(src.get('permission','')).strip():continue
        try:
            web=Web(src.get('url') or src.get('list') or src['urls'][0]);rights(web,src)
            if src['type']=='feed':
                now={str(x.get('key') or x.get('title')):x for x in items(web,src) if isinstance(x,dict)}
                if now:out.update({i:(o['key'] not in now,now.get(o['key'])) for i,o in mine.items()})
                continue
            for i,o in sorted(mine.items(),key=lambda x:x[1].get('seen',0))[:100]:
                try:
                    page=web.get(o['key']).decode('utf-8','ignore')
                    out[i]=(bool(src.get('gone_text')) and src['gone_text'] in page,None)
                except urllib.error.HTTPError as e:
                    if e.code in(404,410):out[i]=(True,None)
        except Exception as e:print('بازرس:',name,type(e).__name__)   # منبع در دسترس نیست: چیزی حذف نمی‌شود
    return out
def size(p):return sum(os.path.getsize(os.path.join(d,f)) for d,_,fs in os.walk(p) for f in fs)
def repair():
    """عکس پخشی که دیگر باز نمی‌شود، مستقیم دانلود و جایگزین می‌شود؛ اگر نشد، دفعه‌ی بعد دوباره."""
    hosts=set();may=set()   # may: فقط دامنه‌هایی که ذخیره‌ی عکسشان مجاز است
    for s in read('collector.json',{}).get('sources',[]):
        if not str(s.get('permission','')).strip():continue
        try:r=rights(Web(s.get('url') or s.get('list') or s['urls'][0]),s)
        except Exception:continue
        if r!='none':hosts|=hosts_of(s)
        if r=='copy':may|=hosts_of(s)
    urls={u for l in load('listings.json',{}).get('listings',[])+load('suggestions.json',{}).get('items',[]) for u in media(l) if u.startswith('http')}
    done={};webs={};bad=0;bk=load('backup.json',{})
    for u in sorted(urls)[:600]:
        if streamable(u,hosts):
            if u not in bk and not full(ROOT):
                x=copy(webs,u,may,os.path.join(ROOT,'public','uploads'),(640,62))
                if x:done['bk:'+u]=x
            continue
        x=None if full(ROOT) else copy(webs,u,may,os.path.join(ROOT,'public','uploads'))
        if x:done[u]=x
        else:bad+=1
    return len(urls),done,bad
def apply(checked,photos=(0,{},0)):
    st=read('state/office.json',{'origins':{},'media':{}});O=st['origins']
    data=load('listings.json',{'settings':{},'listings':[]});S=load('suggestions.json',{'items':[],'seen':[]})
    now=time.time();dead=set();changed=0
    for i,(gone,x) in checked.items():
        if i not in O:continue
        O[i]['seen']=now;O[i]['miss']=O[i].get('miss',0)+1 if gone else 0
        if O[i]['miss']>=MISS:dead.add(i)
        if x:
            for l in data['listings']+S['items']:
                if l.get('id')!=i:continue
                for k in('p','r'):
                    v=x.get(k)
                    if isinstance(v,(int,float)) and 0<v<=1e7 and v!=l.get(k):l[k]=v;changed+=1
    held=len(dead)>5 and len(dead)>len(O)/2   # حذف ناگهانیِ بیش از نیمی از ملک‌ها مشکوک است
    if held:dead=set()
    data['listings']=[l for l in data['listings'] if l.get('id') not in dead];S['items']=[l for l in S['items'] if l.get('id') not in dead]
    for i in dead:O.pop(i)
    total,done,bad=photos
    for l in data['listings']+S['items']:
        l['img']=[done.get(u,u) for u in l.get('img') or []]
        if l.get('pl'):l['pl']=done.get(l['pl'],l['pl'])
    # نظافتچی
    refs={m for l in data['listings']+S['items'] for m in media(l)};K=load('backup.json',{})
    K.update({u[3:]:p for u,p in done.items() if u.startswith('bk:')});K={u:p for u,p in K.items() if u in refs};save('backup.json',K)
    used={os.path.basename(m) for m in list(refs)+list(K.values())};removed=0
    up=os.path.join(ROOT,'public','uploads')
    for f in os.listdir(up) if os.path.isdir(up) else []:
        if f not in used and f!='.gitkeep':os.remove(os.path.join(up,f));removed+=1
    inbox=os.path.join(ROOT,'inbox');md=os.path.join(inbox,'media');pending=''
    for f in os.listdir(inbox) if os.path.isdir(inbox) else []:
        if f.endswith('.json'):pending+=open(os.path.join(inbox,f),encoding='utf-8',errors='ignore').read()
    files=os.listdir(md) if os.path.isdir(md) else []
    st['media']={f:st['media'].get(f,now) for f in files}
    for f in files:
        if f not in pending and now-st['media'][f]>2*86400:os.remove(os.path.join(md,f));removed+=1
    # نگهبان
    alerts=[]
    for d,_,fs in os.walk(os.path.join(ROOT,'public')):
        for f in fs:
            p=os.path.join(d,f)
            if d.endswith('uploads') and f!='.gitkeep':
                with open(p,'rb') as h:
                    if not magic_kind(h.read(16)):alerts.append('فایل ناشناس در پوشه‌ی عکس‌ها: '+f)
            elif f.endswith(('.json','.js','.html')):
                t=open(p,encoding='utf-8',errors='ignore').read()
                if re.search(r'gh[pousr]_[A-Za-z0-9]{36}|github_pat_[A-Za-z0-9_]{60}',t):alerts.append('کلید محرمانه‌ی گیت‌هاب در فایل عمومی: '+f)
    save('listings.json',data);save('suggestions.json',S)
    used_b=size(os.path.join(ROOT,'public'));pct=round(used_b*100/1073741824,1)
    staff=[['عکاس',not bad,'%d عکس پخشی بررسی شد، %d عکس دانلود و جایگزین شد'%(total,sum(not u.startswith('bk:') for u in done))+(' و %d عکس هنوز باز نمی‌شود.'%bad if bad else '.')],
        ['بازرس',not held,'حذف خیلی زیاد بود؛ دست نگه داشتم.' if held else '%d ملک بررسی شد، %d حذف و %d قیمت به‌روز شد.'%(len(checked),len(dead),changed)],
        ['نظافتچی',True,'%d فایل اضافه پاک شد.'%removed],['نگهبان',not alerts,'؛ '.join(alerts[:3]) or 'مورد مشکوکی ندیدم.'],
        ['انباردار',used_b<BUDGET,'%s٪ از ظرفیت یک گیگابایت پر است.'%pct+('' if used_b<BUDGET else ' ملک‌های تازه بدون عکس می‌آیند.')]]
    save('office-report.json',{'time':int(now),'staff':staff});write('state/office.json',st)
    return staff
def main():
    checked=inspect(read('state/office.json',{'origins':{}})['origins'])
    photos=repair()
    for attempt in range(4):
        if '--git' in sys.argv:
            br=git('rev-parse','--abbrev-ref','HEAD').stdout.strip();git('fetch','origin',br);git('reset','--hard','origin/'+br)
        print(apply(checked,photos))
        if '--git' not in sys.argv:return
        git('add','-A','--','public','inbox','state')
        if git('commit','-m','دفتر کار نیکاد: بازرسی و نظافت',check=False).returncode!=0:return
        if git('push','origin','HEAD',check=False).returncode==0:return
        time.sleep(5*(attempt+1))
    raise SystemExit('push ناموفق بود')
if __name__=='__main__':
    import urllib.error
    main()
