#!/usr/bin/env python3
"""ربات پایتونی نیکاد برای GitHub Actions: بیدار می‌شود، فرمان‌های پوشه‌ی inbox/ را اعتبارسنجی و اعمال می‌کند، نتیجه را در
public/status.json می‌نویسد، (با --git) تغییرات را commit و push می‌کند و تمام می‌شود. فقط کتابخانه‌ی استاندارد."""
import os,sys,re,json,time,shutil,subprocess
sys.dont_write_bytecode=True
ROOT=os.path.abspath(os.environ.get('NIKAD_ROOT') or os.getcwd());sys.path.insert(0,ROOT)
from core import mkL,media,faq_clean,settings_clean,magic_kind,sstr
PUB=os.path.join(ROOT,'public');INB=os.path.join(ROOT,'inbox');IM=os.path.join(INB,'media');UP=os.path.join(PUB,'uploads')
MAX_IMG=3*1048576;MAX_VID=int(float(os.environ.get('MAX_VIDEO_MB') or 25)*1048576);MAX_CMD=400000;MAX_ITEMS=300
CMD_RE=re.compile(r'^(\d{10,14})-([a-f0-9]{6,16})\.json$');ID_RE=re.compile(r'^[A-Za-z0-9_-]{1,32}$');MEDIA_RE=re.compile(r'^uploads/([a-f0-9]{24})\.(jpg|png|webp|mp4|webm)$')
class Reject(Exception):pass
iso=lambda:time.strftime('%Y-%m-%dT%H:%M:%SZ',time.gmtime())
def jload(p,d):
    # فایل خراب نباید «خالی» فرض شود، وگرنه داده‌ها بازنویسی و پاک می‌شوند
    if not os.path.exists(p):return d
    with open(p,encoding='utf-8') as f:return json.load(f)
def jsave(p,o):
    os.makedirs(os.path.dirname(p),exist_ok=True);t=p+'.tmp';open(t,'w',encoding='utf-8').write(json.dumps(o,ensure_ascii=False,indent=1));os.replace(t,p)
def rm(ref):
    m=MEDIA_RE.match(ref or '')
    if m:
        try:os.unlink(os.path.join(UP,m.group(1)+'.'+m.group(2)))
        except OSError:pass
def adopt(ref):
    """رسانه‌ی ارجاع‌شده را از inbox/media به public/uploads می‌آورد (با بررسی امضا و حجم). اگر نبود None."""
    if str(ref or '').startswith('https://'):return ref   # عکس پخشی از سایت منبع
    m=MEDIA_RE.match(ref or '')
    if not m:return None
    name=m.group(1)+'.'+m.group(2);dst=os.path.join(UP,name);src=os.path.join(IM,name)
    if os.path.isfile(dst):return ref
    if os.path.islink(src) or not os.path.isfile(src):return None
    size=os.path.getsize(src);head=open(src,'rb').read(16);kind=magic_kind(head);ext=m.group(2)
    if kind!=ext:raise Reject('فایل «%s» با پسوندش جور نیست یا معتبر نیست.'%name)
    if size>(MAX_VID if ext in('mp4','webm') else MAX_IMG):raise Reject('حجم فایل «%s» از حد مجاز بیشتر است.'%name)
    os.makedirs(UP,exist_ok=True);os.replace(src,dst);return ref
def handle(op,d,st):
    L,F=st['listings'],st['faq']
    S=st['sug']
    if op=='batch':
        ops=[o for o in (d.get('ops') if isinstance(d.get('ops'),list) else [])[:100] if isinstance(o,dict) and o.get('op') in('listing.save','listing.delete','faq.delete') and isinstance(o.get('d'),dict)]
        if not ops:raise Reject('فرمان گروهی خالی است.')
        bad=[]
        for o in ops:
            try:handle(o['op'],o['d'],st)
            except Reject as e:bad.append(str(e))
        if len(bad)==len(ops):raise Reject(bad[0])
        return '%d مورد انجام شد'%(len(ops)-len(bad))+(' و %d مورد رد شد: %s'%(len(bad),bad[0]) if bad else '')
    if op=='suggest.bulk':
        ids={sstr(x,32) for x in (d.get('ids') or [])[:300]};pick=[x for x in S['items'] if x.get('id') in ids]
        S['items']=[x for x in S['items'] if x.get('id') not in ids]
        if d.get('publish'):
            st['listings'][:0]=[{**{k:v for k,v in x.items() if k!='src'},'dt':str(__import__('datetime').date.today())} for x in pick]
        return '%d پیشنهاد %s'%(len(pick),'منتشر شد' if d.get('publish') else 'رد شد')
    if op=='suggest.dismiss':
        i=sstr(d.get('id'),32);S['items']=[x for x in S['items'] if x.get('id')!=i];return 'پیشنهاد رد شد'
    if op in('listing.save','listing.delete','faq.save','faq.delete'):
        i=sstr(d.get('id'),32)
        if not ID_RE.match(i):raise Reject('شناسه‌ی نامعتبر.')
    if op=='listing.save':
        l=mkL(d,i,norm=lambda u:u.lstrip('/'))
        if not l['t'] or not l['h']:raise Reject('عنوان و محله الزامی است.')
        l['img']=[x for x in (adopt(r) for r in l['img']) if x];l['pl']=adopt(l['pl']) or '' if l['pl'] else '';l['vd']=adopt(l['vd']) or '' if l['vd'] else ''
        k=next((n for n,x in enumerate(L) if str(x.get('id'))==i),-1)
        l['dt']=L[k].get('dt','') if k>=0 else str(__import__('datetime').date.today())
        if k<0:
            if len(L)>=MAX_ITEMS:raise Reject('تعداد ملک‌ها به سقف رسیده است.')
            L.insert(0,l)
        else:
            keep=set(media(l))
            for x in media(L[k]):
                if x not in keep:rm(x)
            L[k]=l
        S['items']=[x for x in S['items'] if x.get('id')!=i]
        return 'ملک «%s» ذخیره شد'%l['t'][:30]
    if op=='listing.delete':
        k=next((n for n,x in enumerate(L) if str(x.get('id'))==i),-1)
        if k<0:raise Reject('این ملک پیدا نشد.')
        x=L.pop(k)
        for r in media(x):rm(r)
        return 'ملک «%s» حذف شد'%str(x.get('t'))[:30]
    if op=='faq.save':
        f=faq_clean(d,i)
        if not f:raise Reject('سؤال و پاسخ الزامی است.')
        k=next((n for n,x in enumerate(F) if str(x.get('id'))==i),-1)
        if k<0:
            if len(F)>=MAX_ITEMS:raise Reject('تعداد سؤال‌ها به سقف رسیده است.')
            F.insert(0,f)
        else:F[k]=f
        return 'سؤال آماده ذخیره شد'
    if op=='faq.delete':
        n0=len(F);st['faq']=[x for x in F if str(x.get('id'))!=i]
        if len(st['faq'])==n0:raise Reject('این سؤال پیدا نشد.')
        return 'سؤال آماده حذف شد'
    if op=='settings.save':st['settings']=settings_clean(d if isinstance(d,dict) else {},st['settings']);return 'تنظیمات ذخیره شد'
    raise Reject('فرمان ناشناخته.')
def run():
    st={'settings':{},'listings':[],'faq':[]};cur=jload(os.path.join(PUB,'listings.json'),{})
    st['settings']=cur.get('settings') if isinstance(cur.get('settings'),dict) else {};st['listings']=cur.get('listings') if isinstance(cur.get('listings'),list) else [];f=jload(os.path.join(PUB,'faq.json'),[]);st['faq']=f if isinstance(f,list) else []
    stat=jload(os.path.join(PUB,'status.json'),{});res=stat.get('results') if isinstance(stat.get('results'),dict) else {}
    sp=os.path.join(PUB,'suggestions.json');S=jload(sp,{'items':[],'seen':[]});before=json.dumps(S);st['sug']=S
    names=sorted(n for n in (os.listdir(INB) if os.path.isdir(INB) else []) if n.endswith('.json'));done=[];changed=False
    for n in names:
        p=os.path.join(INB,n);m=CMD_RE.match(n);cid=m.group(2) if m else None
        try:
            if not m:raise Reject('نام فایل فرمان نامعتبر است.')
            if cid in res:os.unlink(p);continue
            if os.path.getsize(p)>MAX_CMD:raise Reject('فرمان بزرگ‌تر از حد مجاز است.')
            c=json.load(open(p,encoding='utf-8'))
            if not isinstance(c,dict) or not isinstance(c.get('op'),str) or not isinstance(c.get('data'),dict):raise Reject('ساختار فرمان نامعتبر است.')
            msg=handle(c['op'],c['data'],st);res[cid]={'ok':True,'msg':msg,'at':iso()};done.append(msg);changed=True
        except Reject as e:
            res[cid or n[:24]]={'ok':False,'msg':str(e),'at':iso()};done.append('رد شد: '+str(e))
        except Exception as e:
            res[cid or n[:24]]={'ok':False,'msg':'فرمان قابل خواندن نبود.','at':iso()};done.append('خطا: '+type(e).__name__)
        try:os.unlink(p)
        except OSError:pass
    # فایل‌های بی‌صاحب public/uploads پاک می‌شوند
    refs={x for l in st['listings']+S['items'] for x in media(l)};bp=os.path.join(PUB,'backup.json');K=jload(bp,{})
    live={u:p for u,p in K.items() if u in refs}   # نسخه‌ی سبک تا وقتی عکس اصلی استفاده می‌شود می‌ماند
    if live!=K:jsave(bp,live)
    used={os.path.basename(x) for x in list(refs)+list(live.values())}
    if os.path.isdir(UP):
        for fn in os.listdir(UP):
            if fn not in used and fn!='.gitkeep':
                try:os.unlink(os.path.join(UP,fn))
                except OSError:pass
    if changed or not os.path.exists(os.path.join(PUB,'listings.json')):
        jsave(os.path.join(PUB,'listings.json'),{'settings':st['settings'],'listings':st['listings']});jsave(os.path.join(PUB,'faq.json'),st['faq'])
    if json.dumps(S)!=before:jsave(sp,S)
    if done:
        keys=list(res)[-80:];jsave(os.path.join(PUB,'status.json'),{'updated':iso(),'results':{k:res[k] for k in keys}})
    # بررسی: آنچه روی دیسک است همان است که انتظار داریم
    ok=jload(os.path.join(PUB,'listings.json'),None)=={'settings':st['settings'],'listings':st['listings']} and jload(os.path.join(PUB,'faq.json'),None)==st['faq']
    return done,ok
def git_sync():
    """اجرای در صف روی commit قدیمی checkout می‌شود؛ قبل از خواندن فرمان‌ها آخرین نسخه را بگیر."""
    git=lambda *a:subprocess.run(['git',*a],cwd=ROOT,capture_output=True,text=True,check=True,env={**os.environ,'GIT_TERMINAL_PROMPT':'0'})
    br=git('rev-parse','--abbrev-ref','HEAD').stdout.strip()
    git('-c','user.name=nikad-bot','-c','user.email=nikad-bot@users.noreply.github.com','pull','--rebase','--autostash','origin',br)
def git_publish(done):
    env={**os.environ,'GIT_TERMINAL_PROMPT':'0'}
    g=lambda *a,**k:subprocess.run(['git',*a],cwd=ROOT,env=env,check=k.get('check',True),capture_output=True,text=True)
    g('config','user.name','nikad-bot');g('config','user.email','nikad-bot@users.noreply.github.com');g('rm','-r','-q','--cached','--ignore-unmatch','__pycache__');g('add','-A')
    if g('diff','--cached','--quiet',check=False).returncode==0:return 'تغییری نبود'
    g('commit','-m','ربات نیکاد: '+'؛ '.join(done)[:180]);br=g('rev-parse','--abbrev-ref','HEAD').stdout.strip()
    for a in range(4):
        if g('pull','--rebase','--autostash','origin',br,check=False).returncode!=0:
            g('rebase','--abort',check=False);raise SystemExit('تداخل با تغییر جدیدتر؛ چیزی منتشر نشد. Run workflow را دوباره بزنید.')
        if g('push','origin','HEAD:'+br,check=False).returncode==0:return 'push شد'
        time.sleep(2+a*2)
    raise SystemExit('push ناموفق بود')
if __name__=='__main__':
    if '--git' in sys.argv:git_sync()
    done,ok=run();print('ربات نیکاد:',len(done),'فرمان بررسی شد');[print(' -',x) for x in done]
    if not ok:sys.exit('بررسی نهایی: فایل‌های سایت با داده‌ی ربات یکی نیست')
    if '--git' in sys.argv:print('git:',git_publish(done))
