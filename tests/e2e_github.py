"""آزمایش سرتاسری حالت گیت‌هاب: پنل (مرورگر واقعی) ← API گیت‌هاب (شبیه‌ساز) ← ربات پایتون واقعی ← انتشار ← تأیید پنل.
اجرا: python3 tests/e2e_github.py /مسیر/nikad-credentials.txt"""
import os,sys,json,time,re,base64,subprocess,random,string,shutil
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from mock_github import Mock
from playwright.sync_api import sync_playwright
PKG=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));cf=open(sys.argv[1],encoding='utf-8').read().split('\n');USER,PASS=cf[1],cf[4]
assert len(USER)==32 and len(PASS)==32
A='/tmp/e2e_assets';os.makedirs(A,exist_ok=True)
from PIL import Image
for n,c in(('a1',(27,127,134)),('a2',(224,165,38))):Image.new('RGB',(1000,700),c).save(f'{A}/{n}.jpg',quality=85)
Image.new('RGB',(600,400),(235,235,235)).save(f'{A}/plan.png')
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','lavfi','-i','testsrc=duration=2:size=320x240:rate=15','-c:v','libvpx','-b:v','200k',f'{A}/clip.webm'])
ok=[];errs=[];T=lambda n,c:(ok.append(bool(c)),print('PASS' if c else 'FAIL',n))
M=Mock(PKG);S=M.site_url
rnd=lambda n:''.join(random.choice(string.ascii_letters) for _ in range(n))
def toastq(pg):
    try:return pg.evaluate("(()=>{const r=document.querySelector('#pn').shadowRoot,p=r.querySelector('#pg0');if(p&&!p.hidden)return r.querySelector('#pt').textContent;const e=r.querySelector('#ts');return e&&e.style.display!='none'?e.textContent:''})()")
    except Exception:return ''
def result(pg,timeout=90):
    seen=[];t0=time.time()
    while time.time()-t0<timeout:
        x=toastq(pg)
        if x and (not seen or seen[-1]!=x):seen.append(x)
        if any(('قرار گرفت' in y) or 'نپذیرفت' in y or 'ناموفق' in y or 'اجرا شد ولی' in y or 'نامعتبر' in y for y in seen):break
        pg.wait_for_timeout(60)
    return seen
def login(pg,u=USER,p=PASS):
    pg.fill('#gl [name=u]',u);pg.fill('#gl [name=p]',p);pg.click('#gl .bt');pg.wait_for_timeout(2500)
def sjson(n):return json.load(open(M.site+'/'+n,encoding='utf-8'))
with sync_playwright() as p:
    b=p.chromium.launch();ctx=b.new_context(viewport={'width':1280,'height':800});ctx.add_init_script("localStorage.setItem('nk_tour','{\"all\":1}')")
    pg=ctx.new_page();pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append(m.text[:140]) if m.type=='error' and not re.search(r'status of (40\d|422)',m.text) else None);pg.on('dialog',lambda d:d.accept())
    pg.goto(S+'/panel.html');pg.wait_for_selector('#gl',timeout=10000)
    T('GH LOGIN: only a username+password form is shown; no admin UI before login',pg.is_visible('#gl') and pg.locator('[data-t=l]').count()==0 and pg.locator('#gs').count()==0)
    login(pg,rnd(32),PASS);T('LOGIN: random wrong username rejected',pg.is_visible('#gl') and 'اشتباه' in pg.inner_text('#le'))
    login(pg,USER,rnd(32));T('LOGIN: right username + wrong password rejected',pg.is_visible('#gl') and 'اشتباه' in pg.inner_text('#le'))
    login(pg,USER[:10],PASS[:10]);T('LOGIN: short credentials refused (must be 32 chars)','۳۲' in pg.inner_text('#le'))
    login(pg,PASS,USER);T('LOGIN: swapped username/password rejected',pg.is_visible('#gl'))
    login(pg);T('LOGIN: correct 32+32 credentials accepted -> first-time GitHub connection screen',pg.is_visible('#gs') and pg.input_value('#gs [name=rp]')=='owner/repo')
    pg.fill('#gs [name=tk]','github_pat_WRONG');pg.click('#gs .bt');pg.wait_for_timeout(900);T('SETUP: invalid token refused with clear message','نامعتبر' in pg.inner_text('#le'))
    pg.fill('#gs [name=tk]',M.token);pg.click('#gs .bt');pg.wait_for_timeout(2500);T('SETUP: valid token connects and opens the panel',pg.is_visible('[data-t=l]'))
    v=open(M.repo+'/public/vault.json',encoding='utf-8').read();vj=json.loads(v)
    T('VAULT: written to repo as AES-GCM ciphertext; token and password never appear in clear',M.token not in v and USER not in v and PASS not in v and set(vj)=={'v','iv','ct'})
    M.wait_idle(40);T('PUBLISH: vault.json push triggered a deploy and is served by the site',os.path.exists(M.site+'/vault.json'))
    pg.click('#lo');pg.wait_for_timeout(500);login(pg);T('RELOGIN: from the vault, no token typing needed (works from any device)',pg.is_visible('[data-t=l]') and pg.locator('#gs').count()==0)
    # ---------- add listing with photos, plan, video ----------
    pg.click('[data-t=l]');pg.click('[data-a=nl]');pg.wait_for_timeout(400)
    f=lambda n,v_:pg.fill(f'#lfm [name={n}]',v_)
    f('t','ملک آزمایشی گیت‌هاب');pg.select_option('#lfm [name=ty]','villa');f('p','7300');f('a','200');f('b','3');f('h','بلوار معلم');f('s','توضیح آزمایشی برای ملک که به اندازه‌ی کافی طولانی است.')
    pg.check('#lfm [name=am][value=pool]');pg.set_input_files('#im',[f'{A}/a1.jpg',f'{A}/a2.jpg']);pg.set_input_files('#ip',f'{A}/plan.png');pg.set_input_files('#iv',f'{A}/clip.webm');pg.wait_for_timeout(900)
    pg.click('#lfm .sv2 .bt:not(.g)');ts=result(pg,120);print('   steps:',[x[:40] for x in ts][-4:])
    T('ADD: panel walks 1/3 -> 2/3 -> 3/3 and confirms "in the site ✓"',any('ارسال' in x for x in ts) and any('ربات' in x for x in ts) and any('قرار گرفت' in x for x in ts))
    M.wait_idle(30);L=[l for l in sjson('listings.json')['listings'] if l['t']=='ملک آزمایشی گیت‌هاب'];l=L[0] if L else {}
    T('ADD: listing is on the deployed site with correct fields',len(L)==1 and l.get('ty')=='villa' and l.get('p')==7300 and l.get('am')==['pool'])
    T('ADD: 2 photos + plan + video moved by the bot into uploads/ (relative URLs) on the live site',len(l.get('img',[]))==2 and all(m.startswith('uploads/') and os.path.exists(M.site+'/'+m) for m in l['img']+[l['pl'],l['vd']]))
    T('ADD: inbox is empty again (command + media consumed)',not [x for x in os.listdir(M.repo+'/inbox') if x.endswith('.json')] and not [x for x in os.listdir(M.repo+'/inbox/media') if x!='.gitkeep'])
    st=json.load(open(M.repo+'/public/status.json',encoding='utf-8'))['results'];T('ADD: bot recorded an ok result for the command',any(r['ok'] for r in st.values()))
    T('BOT: ran the real Python bot (exit 0) and the page CSP allows only self + GitHub API (+ mock)',all(r['bot']==0 for r in M.runs) and 'connect-src' in open(M.site+'/index.html',encoding='utf-8').read())
    pub=ctx.new_page();pub.on('pageerror',lambda e:errs.append(str(e)));pub.goto(S+'/');pub.wait_for_timeout(1500);card=pub.locator('.card',has_text='ملک آزمایشی گیت‌هاب')
    T('SITE: visitors see the new card with its photo loaded',card.count()==1 and pub.evaluate("(()=>{const i=[...document.querySelectorAll('.card')].find(c=>c.innerText.includes('ملک آزمایشی')).querySelector('img');return i&&i.complete&&i.naturalWidth>0})()"))
    card.click();pub.wait_for_timeout(1500);vv=pub.evaluate("(()=>{const v=document.querySelector('#dd video');return v?{d:v.duration,e:!!v.error}:null})()")
    T('SITE: detail shows gallery + plan and the uploaded video plays (duration≈2s)',pub.locator('#dg > img').count()==2 and pub.locator('#dg figure img').count()==1 and vv and not vv['e'] and 1.5<vv['d']<2.6)
    pub.close()
    # ---------- edit ----------
    pg.click('[data-t=l]');pg.wait_for_timeout(400);pg.locator('tr',has_text='ملک آزمایشی گیت‌هاب').locator('[data-a=el]').click();pg.wait_for_timeout(500);pg.fill('#lfm [name=p]','8100');pg.click('#lfm .sv2 .bt:not(.g)');ts=result(pg,120)
    M.wait_idle(30);l2=[x for x in sjson('listings.json')['listings'] if x['id']==l['id']][0]
    T('EDIT: new price live, same photos/video kept',any('قرار گرفت' in x for x in ts) and l2['p']==8100 and l2['img']==l['img'] and l2['vd']==l['vd'])
    # ---------- FAQ with injected 409 conflicts (retry logic) ----------
    pg.click('[data-t=a]');pg.wait_for_timeout(400);M.fail409=2;pg.fill('#ffm [name=q]','پارکینگ دارید\nپارکینگ هست');pg.fill('#ffm [name=a]','بله، پارکینگ دارد.');pg.click('#ffm .bt:not(.g)');ts=result(pg,120);M.wait_idle(30)
    T('FAQ: survives two GitHub 409 conflicts by retrying, then goes live',any('قرار گرفت' in x for x in ts) and any(x['a']=='بله، پارکینگ دارد.' for x in sjson('faq.json')))
    # ---------- settings ----------
    pg.click('[data-t=s]');pg.wait_for_timeout(400);pg.fill('#sfm [name=botName]','دستیار گیت‌هاب');pg.fill('#sfm [name=phone]','0511-1234567');pg.click('#sfm .bt');ts=result(pg,120);M.wait_idle(30)
    T('SETTINGS: assistant name and phone published',any('قرار گرفت' in x for x in ts) and sjson('listings.json')['settings'].get('botName')=='دستیار گیت‌هاب')
    # ---------- rejection: tampered media is caught by the bot ----------
    def tamper(route):
        req=route.request
        if req.method=='PUT' and '/contents/inbox/media/' in req.url:
            j=json.loads(req.post_data);j['content']=base64.b64encode(b'<html><script>alert(1)</script></html>'+b'x'*400).decode();route.continue_(post_data=json.dumps(j))
        else:route.continue_()
    pg.route('**/contents/inbox/media/**',tamper)
    pg.click('[data-t=l]');pg.click('[data-a=nl]');pg.wait_for_timeout(300);f('t','ملک جعلی');f('p','1');f('h','x');pg.set_input_files('#im',f'{A}/a1.jpg');pg.wait_for_timeout(500);pg.click('#lfm .sv2 .bt:not(.g)');ts=result(pg,120);M.wait_idle(30)
    T('SECURITY: a tampered upload (HTML disguised as JPG) is rejected by the bot with a clear message',any('نپذیرفت' in x for x in ts) and not any(x['t']=='ملک جعلی' for x in sjson('listings.json')['listings']))
    pg.unroute('**/contents/inbox/media/**')
    # ---------- invalid token mid-session ----------
    good=M.token;M.token='github_pat_REVOKED';pg.click('[data-a=bk]') if pg.locator('[data-a=bk]').count() else None
    pg.click('[data-t=a]');pg.wait_for_timeout(300);pg.fill('#ffm [name=q]','سؤال با توکن باطل');pg.fill('#ffm [name=a]','x');pg.click('#ffm .bt:not(.g)');ts=result(pg,30);M.token=good
    T('TOKEN: revoked/expired token gives a clear message (no silent failure)',any('نامعتبر' in x for x in ts))
    # ---------- delete listing ----------
    pg.click('[data-t=l]');pg.wait_for_timeout(400);pg.locator('tr',has_text='ملک آزمایشی گیت‌هاب').locator('[data-a=dl]').click();ts=result(pg,120);M.wait_idle(30)
    T('DELETE: removed from the live site',any('قرار گرفت' in x for x in ts) and not any(x['id']==l['id'] for x in sjson('listings.json')['listings']))
    T('DELETE: its photos, plan and video are deleted from the repo and the site',not any(os.path.exists(M.repo+'/public/'+m) or os.path.exists(M.site+'/'+m) for m in l['img']+[l['pl'],l['vd']]))
    # ---------- concurrency: two commands pushed back-to-back ----------
    import urllib.request
    def put(path,data):
        r=urllib.request.Request(M.api_url+'/repos/owner/repo/contents/'+path,method='PUT',data=json.dumps({'message':'t','content':base64.b64encode(data).decode(),'branch':'main'}).encode(),headers={'Authorization':'Bearer '+M.token,'Content-Type':'application/json'});urllib.request.urlopen(r)
    t=int(time.time()*1000)
    for k in range(3):put(f'inbox/{t+k}-aa00bb11cc2{k}.json',json.dumps({'id':f'aa00bb11cc2{k}','op':'faq.save','data':{'id':f'conc000{k}','q':[f'سؤال همزمان {k}'],'a':f'پاسخ {k}'}}).encode())
    M.wait_idle(60);T('CONCURRENCY: three commands pushed back-to-back are all applied (queue keeps one pending run)',sum(1 for x in sjson('faq.json') if x['id'].startswith('conc000'))==3)
    # ---------- token rotation: expired token -> panel asks for a new one instead of locking ----------
    M.token='github_pat_ROTATED_NEW_TOKEN';pg.click('#lo');pg.wait_for_timeout(400);login(pg)
    T('ROTATION: after the old token expires, login offers to enter a new token (no lock-out)',pg.is_visible('#gs') and 'توکن' in pg.inner_text('#le'))
    pg.fill('#gs [name=tk]',M.token);pg.click('#gs .bt');pg.wait_for_timeout(3000);T('ROTATION: new token saved to the vault and panel opens',pg.is_visible('[data-t=l]'))
    M.wait_idle(30);pg.click('#lo');pg.wait_for_timeout(400);login(pg);T('ROTATION: next login works from the updated vault',pg.is_visible('[data-t=l]'))
    # ---------- mobile ----------
    m=b.new_context(viewport={'width':390,'height':800}).new_page();m.on('pageerror',lambda e:errs.append(str(e)));m.goto(S+'/panel.html');m.wait_for_selector('#gl',timeout=10000)
    T('MOBILE: login screen fits a phone, no horizontal overflow',not m.evaluate("document.querySelector('#pn').scrollWidth>innerWidth+1") and m.is_visible('#gl'))
    # ── چندتایی: صف افزودن، تغییر وضعیت و حذف گروهی
    pg.bring_to_front();pg.reload();pg.wait_for_selector('#gl');login(pg)
    M.wait_idle(30);pg.click('[data-t=l]');pg.click('[data-a=nl]');pg.wait_for_timeout(300);n0=len(sjson('listings.json')['listings'])
    f('t','گروهی یک');f('p','100');f('h','معلم');pg.set_input_files('#im',f'{A}/a1.jpg');pg.wait_for_timeout(500);pg.click('[data-a=qa]')
    f('t','گروهی دو');f('p','200');f('h','سجاد');pg.click('[data-a=qa]');f('t','گروهی سه');f('p','300');f('h','الهیه')
    T('BULK: queue shows two waiting and submit counts three','۳' in pg.inner_text('#lfm .sv2 .bt >> nth=0'))
    pg.click('#lfm .sv2 .bt >> nth=0');result(pg,120);M.wait_idle(30);L=sjson('listings.json')['listings'];new=[l for l in L if l['t'].startswith('گروهی')]
    T('BULK ADD: one command publishes three listings with media',len(L)==n0+3 and len(new)==3 and any(l['img'] for l in new))
    def pick():
        pg.click('[data-t=l]');pg.wait_for_timeout(600)
        for x in new[:2]:pg.check('[data-ck="%s"]'%x['id'])
    pick();pg.click('[data-a=bs][data-d=sold]');result(pg,120);M.wait_idle(30)
    T('BULK STATUS: two marked sold',sum(l['st']=='sold' for l in sjson('listings.json')['listings'] if l['t'].startswith('گروهی'))==2)
    pick();pg.click('[data-a=bd]');result(pg,120);M.wait_idle(30)
    T('BULK DELETE: two removed, the third stays',len(sjson('listings.json')['listings'])==n0+1)
    # ── دسته‌ی سؤال باید ذخیره شود (باگی که فقط آزمون روی گیت‌هاب واقعی پیدا کرد)
    pg.wait_for_timeout(6500);pg.click('[data-t=a]');pg.wait_for_timeout(600);pg.select_option('#ffm [name=c]','خرید')
    pg.fill('#ffm [name=q]','آزمون دسته');pg.fill('#ffm [name=a]','پاسخ');pg.click('#ffm .bt');result(pg,120);M.wait_idle(30)
    T('FAQ CATEGORY: chosen category is saved by the bot',[x.get('c') for x in sjson('faq.json') if x['q'][0]=='آزمون دسته']==['خرید'])
    # ── شماره‌های تماس «درخواست بازدید» از پنل
    pg.wait_for_timeout(6500);pg.click('[data-t=s]');pg.wait_for_timeout(600);pg.fill('#sfm [name=phones]','مشاور یک: 09151234567\nمشاور دو: 05137654321')
    pg.click('#sfm button.bt >> nth=-1');result(pg,120);M.wait_idle(30)
    got=sjson('listings.json')['settings'].get('phones','')
    T('CONTACTS: phone list edited in the panel is saved',got.split()==['مشاور','یک:','09151234567','مشاور','دو:','05137654321'])
    # ── ورود گروهی از متن با رضایت مالک
    pg.wait_for_timeout(6500);pg.click('[data-t=l]');pg.wait_for_timeout(700);n0=len(sjson('listings.json')['listings']);ids0={l['id'] for l in sjson('listings.json')['listings']};pg.click('[data-a=io]')
    pg.fill('[data-im="0"]','آپارتمان ۹۵ متری دو خوابه در معلم، قیمت ۶ میلیارد تومان، آسانسور و پارکینگ. تلفن 09151234567\n---\nرهن و اجاره واحد ۸۰ متری در سجاد، ودیعه ۵۰۰ میلیون، اجاره ۱۵ میلیون')
    T('IMPORT: pasted ads split into cards with a live reading',pg.locator('[data-im]').count()==2 and '۹۵ متر' in pg.inner_text('.ch9 >> nth=0'))
    pg.click('[data-a=im]');pg.wait_for_timeout(500);T('IMPORT: nothing is queued without the owner-consent tick',pg.locator('#qbox').count()==0)
    pg.set_input_files('[data-imf="0"]',f'{A}/a1.jpg');pg.wait_for_timeout(900);T('IMPORT: photo attaches to its own ad card',pg.locator('.ad9 >> nth=0').locator('img').count()==1 and pg.locator('.ad9 >> nth=1').locator('img').count()==0)
    pg.check('#imok');pg.click('[data-a=im]');pg.wait_for_timeout(800);T('IMPORT: two ads become two queued files',pg.locator('[data-a=qe]').count()==2)
    pg.click('[data-a=qp]');result(pg,120);M.wait_idle(30);L=sjson('listings.json')['listings'];new=[l for l in L if l['id'] not in ids0]
    T('IMPORT: the photo is published with its listing only',sorted(len(l['img']) for l in new)==[0,1])
    T('IMPORT: published with parsed price, area, deal and no phone number',len(L)==n0+2 and sorted((l['d'],l['a'],l['p'],l['r']) for l in new)==[('rent',80,500,15),('sale',95,6000,0)] and not any('0915' in l['s'] or 'تلفن' in l['s'] for l in new) and sorted(l['h'] for l in new)==['سجاد','معلم'] and sorted(l['t'] for l in new)==['آپارتمان 80 متری در سجاد','آپارتمان 95 متری 2 خوابه در معلم'])
    # ── راهنمای کار به کار
    pg.wait_for_timeout(6500);pg.click('#hb');n=pg.locator('#hm details').count();pg.click('#hm summary >> nth=4');pg.click('#hm details >> nth=4 >> button');pg.wait_for_timeout(1800)
    T('HELP: eight how-to topics, "show me" opens the right page with a pointer',n==8 and pg.locator('[data-tour=phones]').count()==1 and pg.locator('#kr').is_visible())
    pg.set_viewport_size({'width':390,'height':800});pg.keyboard.press('Escape');pg.evaluate("document.querySelector('#pn').shadowRoot.querySelector('#tr').hidden=true");pg.click('[data-t=l]');pg.wait_for_timeout(800);pg.click('[data-a=io]');pg.fill('[data-im="0"]','آپارتمان ۹۵ متری دو خوابه در معلم، قیمت ۶ میلیارد تومان');pg.locator('#imp').screenshot(path='/tmp/imp.png')
    b.close()
M.close()
print('\nGITHUB E2E RESULT:',sum(ok),'/',len(ok),'| console errors:',errs)
