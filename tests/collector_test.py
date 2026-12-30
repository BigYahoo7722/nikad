import os,sys,json,shutil,tempfile,threading,subprocess,http.server,functools
SRC=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));d=tempfile.mkdtemp();web=tempfile.mkdtemp()
for x in('core.py','bot'):(shutil.copytree if x=='bot' else shutil.copy)(SRC+'/'+x,d+'/'+x)
os.makedirs(d+'/public/uploads');os.makedirs(d+'/inbox')
open(web+'/a.jpg','wb').write(b'\xff\xd8'+b'0'*50)
json.dump([{'key':'1','city':'مشهد','title':'واحد مشهد','s':'تماس 09151234567','p':5000,'images':['a.jpg']},{'key':'2','city':'تهران','title':'واحد تهران'}],open(web+'/f.json','w'))
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=web));threading.Thread(target=srv.serve_forever,daemon=True).start()
url='http://127.0.0.1:%d/f.json'%srv.server_port
def bot(src):
    json.dump({'sources':[src]},open(d+'/collector.json','w'))
    for s in('collect_run.py','bot.py'):subprocess.run([sys.executable,'bot/'+s],cwd=d,env={**os.environ,'NIKAD_ROOT':d,'NIKAD_TEST':'1','NIKAD_DELAY':'0.01'},check=True,stdout=subprocess.DEVNULL)
    p=d+'/public/suggestions.json';return json.load(open(p))['items'] if os.path.exists(p) else []
ok=[]
def T(n,c):ok.append(bool(c));print('PASS' if c else 'FAIL',n)
src={'name':'t','type':'feed','url':url,'photos':'copy'}
T('source without permission is skipped',bot(src)==[])
src['permission']='test';I=bot(src)
T('only Mashhad item collected',[x['t'] for x in I]==['واحد مشهد'])
T('phone removed, image stored',I and '0915' not in I[0]['s'] and os.path.exists(d+'/public/'+I[0]['img'][0]))
T('no duplicates on next run',len(bot(src))==1)
json.dump({'id':'aaaaaa','op':'suggest.dismiss','data':{'id':I[0]['id']}},open(d+'/inbox/1800000000000-aaaaaa.json','w'))
T('dismissed item stays dismissed, its image removed',bot(src)==[] and os.listdir(d+'/public/uploads')==[])
open(web+'/robots.txt','w').write('User-agent: *\nDisallow: /\n');os.remove(d+'/public/suggestions.json')
T('robots.txt refusal respected',bot(src)==[])
os.remove(web+'/robots.txt')
os.makedirs(web+'/a');open(web+'/list.html','w').write("<meta charset=utf-8><div id=l></div><script>l.innerHTML='<a class=ad href=a/1.html>x</a>'</script>")
open(web+'/a/1.html','w',encoding='utf-8').write('<meta charset=utf-8><main><h1>رهن و اجاره آپارتمان</h1><i id=c>مشهد</i><b id=p>ودیعه ۸۰۰ میلیون</b><b id=r>۱۸ میلیون</b><img src=/a.jpg></main>')
allow=lambda **k:open(web+'/nikad-allow.txt','w').write(''.join('%s: %s\n'%x for x in {'bot':'NikadCollector','site':'bigyahoo7722.github.io','photos':'copy',**k}.items()))
B={'name':'b','type':'browser','permission':'test','list':url.replace('f.json','list.html'),'link':'a.ad','fields':{'city':'#c','price':'#p','rent':'#r'}}
T('no consent file -> the bot does not enter',bot(B)==[])
allow(site='someone-else.example');T('consent for another site is rejected',bot(B)==[])
allow(until='2020-01-01');T('expired consent is rejected',bot(B)==[])
allow(photos='hotlink');I=bot(B);subprocess.run([sys.executable,'bot/office.py'],cwd=d,env={**os.environ,'NIKAD_ROOT':d,'NIKAD_TEST':'1','NIKAD_DELAY':'0.01'},check=True,stdout=subprocess.DEVNULL)
T('hotlink consent: photo streamed, nothing stored even after upkeep',bool(I) and I[0]['img'][0].startswith('http') and os.listdir(d+'/public/uploads')==[])
os.remove(d+'/public/suggestions.json');allow();I=bot(B);x=I[0] if I else {}
T('browser mode: JS list, fields, Persian prices, image',x.get('d')=='rent' and x.get('p')==800 and x.get('r')==18 and len(x.get('img',[]))==1)
json.dump({'id':'bbbbbb','op':'suggest.bulk','data':{'ids':[x.get('id')],'publish':True}},open(d+'/inbox/1800000000001-bbbbbb.json','w'))
I=bot(B);L=json.load(open(d+'/public/listings.json'))['listings'];T('bulk publish moves item to listings and keeps its photo',I==[] and L[0]['id']==x['id'] and L[0]['img']==x['img'])
src['url']=url;json.dump([{'key':'9','city':'مشهد','title':'ملک موقت','p':100}],open(web+'/f.json','w'));bot(src)
def office():subprocess.run([sys.executable,'bot/office.py'],cwd=d,env={**os.environ,'NIKAD_ROOT':d,'NIKAD_TEST':'1','NIKAD_DELAY':'0.01'},check=True,stdout=subprocess.DEVNULL)
sug=lambda:json.load(open(d+'/public/suggestions.json'))['items']
before=len(json.load(open(d+'/public/listings.json'))['listings'])
json.dump([{'key':'9','city':'مشهد','title':'ملک موقت','p':200}],open(web+'/f.json','w'));office();T('inspector updates a changed price',sug()[0]['p']==200)
json.dump([{'key':'zz'}],open(web+'/f.json','w'));office();office();T('not removed before three misses',len(sug())==1)
office();T('removed after three misses; other listings untouched',sug()==[] and len(json.load(open(d+'/public/listings.json'))['listings'])>=before-1)
os.remove(d+'/public/suggestions.json');os.remove(d+'/state/office.json');del src['photos']
json.dump([{'key':'s1','city':'مشهد','title':'پخشی','images':['a.jpg']}],open(web+'/f.json','w'));bot(src)
u=sug()[0]['img'][0];bk=lambda:json.load(open(d+'/public/backup.json'))
T('photo is streamed and a light backup copy is kept',u.startswith('http') and os.path.exists(d+'/public/'+bk()[u]))
H.send_head=(lambda orig:lambda s:s.send_error(403) if s.headers.get('Referer') and s.path=='/a.jpg' else orig(s))(H.send_head)
office();T('hotlink refused -> photo downloaded and replaced on the next run',sug()[0]['img'][0].startswith('uploads/') and os.path.exists(d+'/public/'+sug()[0]['img'][0]))
R='https://img.example.ir/1.jpg'
json.dump({'id':'cccccc','op':'listing.save','data':{'id':'edit1','t':'ویرایش','d':'sale','ty':'apartment','h':'مشهد','p':1,'img':[R]}},open(d+'/inbox/1800000000002-cccccc.json','w'))
bot(src);T('editing a listing in the panel keeps its streamed photo',any(l['id']=='edit1' and l['img']==[R] for l in json.load(open(d+'/public/listings.json'))['listings']))
os.remove(d+'/public/suggestions.json');office();T('backup is removed together with its listing',bk()=={})
sys.path[:0]=[SRC,SRC+'/bot'];from collector import extras
e=extras('آپارتمان دو خوابه ۹۵ متر طبقه ۳ سال ساخت ۱۴۰۰ آسانسور پارکینگ بدون انباری سند تک‌برگ جهت ملک شمالی تراس خیام شمالی')
T('text mapped to filing fields',(e['b'],e['a'],e['fl'],e['yr'],e['el'],e['pk'],e['sr'],e['dc'],e['dr'],e['am'])==(2,95,3,1400,True,1,False,'single','north',['terrace']))
srv.shutdown();print('COLLECTOR:',sum(ok),'/',len(ok))
