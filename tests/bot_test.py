import os,sys,json,shutil,subprocess,tempfile,time,secrets
SRC=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ok=[];T=lambda n,c:(ok.append(bool(c)),print('PASS' if c else 'FAIL',n))
def fresh():
    d=tempfile.mkdtemp(prefix='bt');shutil.copy(SRC+'/core.py',d);shutil.copytree(SRC+'/bot',d+'/bot');os.makedirs(d+'/public/uploads');os.makedirs(d+'/inbox/media')
    json.dump({'settings':{},'listings':[]},open(d+'/public/listings.json','w'));json.dump([],open(d+'/public/faq.json','w'));return d
def bot(d,*a,env=None):
    return subprocess.run([sys.executable,d+'/bot/bot.py',*a],cwd=d,env={**os.environ,'NIKAD_ROOT':d,**(env or {})},capture_output=True,text=True)
H=lambda d:json.load(open(d+'/public/listings.json',encoding='utf-8'))
def cmd(d,op,data,cid=None,ts=None):
    cid=cid or secrets.token_hex(6);ts=ts or int(time.time()*1000);n=f'{ts}-{cid}.json';json.dump({'id':cid,'op':op,'data':data},open(f'{d}/inbox/{n}','w'));return cid,n
def media(d,kind,size=3000):
    hd={'jpg':b'\xff\xd8\xff\xe0','png':b'\x89PNG\r\n\x1a\n','webp':b'RIFF\x00\x00\x00\x00WEBP','mp4':b'\x00\x00\x00\x18ftypmp42','webm':b'\x1a\x45\xdf\xa3'}[kind]
    n=secrets.token_hex(12);open(f'{d}/inbox/media/{n}.{kind}','wb').write(hd+os.urandom(size));return f'uploads/{n}.{kind}',n
def status(d):return json.load(open(d+'/public/status.json',encoding='utf-8'))['results']
d=fresh()
j,_=media(d,'jpg');p,_=media(d,'png');pl,_=media(d,'webp');v,_=media(d,'mp4')
c1,_=cmd(d,'listing.save',{'id':'lst0001','t':'  آپارتمان <b>تست</b> ','h':'معلم','p':'7300','ty':'villa','st':'reserved','am':['pool','hack'],'img':[j,'/'+p,'uploads/../../etc/passwd','http://evil/x.jpg'],'pl':pl,'vd':v,'tr':'javascript:alert(1)','yr':'1402'})
r=bot(d);L=H(d)['listings'];x=L[0] if L else {}
T('bot runs and exits 0',r.returncode==0)
T('valid listing stored with sanitized fields',x.get('t')=='آپارتمان <b>تست</b>' and x.get('ty')=='villa' and x.get('st')=='reserved' and x.get('am')==['pool'] and x.get('tr')=='' and x.get('yr')==1402 and x.get('p')==7300)
T('media moved from inbox/media into public/uploads (jpg, png, plan, mp4)',len(x.get('img',[]))==2 and all(os.path.exists(d+'/public/'+m) for m in x['img']+[x['pl'],x['vd']]) and not os.listdir(d+'/inbox/media'))
T('image refs normalized to relative "uploads/..." (works on a GitHub project page)',all(m.startswith('uploads/') for m in x['img']+[x['pl'],x['vd']]))
T('traversal path and external URL refs dropped',not any('..' in m or 'evil' in m for m in x['img']))
T('command file removed and result recorded ok',not [f for f in os.listdir(d+'/inbox') if f.endswith('.json')] and status(d)[c1]['ok'] is True)
# invalid media
bad=secrets.token_hex(12);open(f'{d}/inbox/media/{bad}.jpg','wb').write(b'<html><script>alert(1)</script></html>'+b'x'*500)
c2,_=cmd(d,'listing.save',{'id':'lst0002','t':'جعلی','h':'x','img':[f'uploads/{bad}.jpg']});bot(d)
T('fake image (HTML named .jpg) rejected with clear reason, nothing published',status(d)[c2]['ok'] is False and 'معتبر' in status(d)[c2]['msg'] and len(H(d)['listings'])==1)
big=secrets.token_hex(12);open(f'{d}/inbox/media/{big}.png','wb').write(b'\x89PNG\r\n\x1a\n'+os.urandom(3*1048576+10))
c3,_=cmd(d,'listing.save',{'id':'lst0003','t':'بزرگ','h':'x','img':[f'uploads/{big}.png']});bot(d)
T('oversize image (>3MB) rejected',status(d)[c3]['ok'] is False and 'حجم' in status(d)[c3]['msg'])
bigv=secrets.token_hex(12);open(f'{d}/inbox/media/{bigv}.mp4','wb').write(b'\x00\x00\x00\x18ftypmp42'+os.urandom(2*1048576))
c4,_=cmd(d,'listing.save',{'id':'lst0004','t':'ویدیو بزرگ','h':'x','vd':f'uploads/{bigv}.mp4'});bot(d,env={'MAX_VIDEO_MB':'1'})
T('oversize video rejected (limit from MAX_VIDEO_MB)',status(d)[c4]['ok'] is False)
# malformed commands
open(f'{d}/inbox/{int(time.time()*1000)}-aaaaaa111111.json','w').write('{not json')
open(f'{d}/inbox/evil.json','w').write('{}')
open(f'{d}/inbox/{int(time.time()*1000)}-bbbbbb222222.json','w').write(json.dumps({'op':'rm -rf','data':{}}))
open(f'{d}/inbox/{int(time.time()*1000)}-cccccc333333.json','w').write('x'*450000)
cmd(d,'listing.save',{'id':'../../x','t':'a','h':'b'},cid='dddddd444444');cmd(d,'listing.save',{'id':'lst0009','t':'','h':''},cid='eeeeee555555')
r=bot(d);s=status(d)
T('bad JSON, bad filename, unknown op, oversize command, bad id, missing title: all rejected, bot survives',r.returncode==0 and all(s[k]['ok'] is False for k in['aaaaaa111111','bbbbbb222222','cccccc333333','dddddd444444','eeeeee555555']))
T('rejected commands leave the site data untouched',len(H(d)['listings'])==1)
# replay
cmd(d,'listing.delete',{'id':'lst0001'},cid='ffffff666666');open(f'{d}/inbox/{int(time.time()*1000)+1}-ffffff666666.json','w').write(json.dumps({'op':'listing.save','data':{'id':'lst0001','t':'replay','h':'x'}}))
bot(d);T('same command id is never executed twice (replay ignored)',len(H(d)['listings'])==0)
T('deleting a listing removes its photos, plan and video from the repo',os.listdir(d+'/public/uploads')==[])
# replace removes old media
j2,_=media(d,'jpg');cmd(d,'listing.save',{'id':'lst0010','t':'یک','h':'x','img':[j2]});bot(d)
j3,_=media(d,'jpg');cmd(d,'listing.save',{'id':'lst0010','t':'یک','h':'x','img':[j3]});bot(d)
T('replacing a photo deletes the old file',not os.path.exists(d+'/public/'+j2) and os.path.exists(d+'/public/'+j3))
# faq + settings
cmd(d,'faq.save',{'id':'faq00001','q':['ساعت کاری','کی بازید'],'a':'۹ تا ۱۴'});cmd(d,'settings.save',{'phone':'0511','tg':'@nikad','botName':'ب'*80,'evil':'x'});bot(d)
f=json.load(open(d+'/public/faq.json',encoding='utf-8'));s=H(d)['settings']
T('FAQ saved; settings saved with limits, @ stripped, unknown keys ignored',f[0]['q']==['ساعت کاری','کی بازید'] and s['tg']=='nikad' and len(s['botName'])==40 and 'evil' not in s)
cmd(d,'faq.delete',{'id':'faq00001'});bot(d);T('FAQ delete works',json.load(open(d+'/public/faq.json'))==[])
# orphan upload GC
open(d+'/public/uploads/'+'a'*24+'.jpg','wb').write(b'x');bot(d);T('orphan file in public/uploads is garbage-collected',not os.path.exists(d+'/public/uploads/'+'a'*24+'.jpg'))
# ordering
cmd(d,'listing.save',{'id':'ordr0001','t':'اول','h':'x'},ts=1700000000001);cmd(d,'listing.save',{'id':'ordr0001','t':'دوم','h':'x'},ts=1700000000002);bot(d)
T('commands apply in timestamp order (last write wins)',[x['t'] for x in H(d)['listings'] if x['id']=='ordr0001']==['دوم'])
shutil.rmtree(d)
# ---------- real git flow (like Actions): clone -> bot --git -> push to origin ----------
base=tempfile.mkdtemp(prefix='gt');origin=base+'/origin.git';subprocess.run(['git','init','-q','--bare','-b','main',origin],check=True)
w=base+'/w';subprocess.run(['git','clone','-q',origin,w],check=True,capture_output=True)
for f_ in['core.py']:shutil.copy(SRC+'/'+f_,w)
shutil.copytree(SRC+'/bot',w+'/bot');os.makedirs(w+'/public');os.makedirs(w+'/inbox/media');open(w+'/inbox/.gitkeep','w').close();open(w+'/inbox/media/.gitkeep','w').close();json.dump({'settings':{},'listings':[]},open(w+'/public/listings.json','w'));json.dump([],open(w+'/public/faq.json','w'))
g=lambda *a,cwd=w:subprocess.run(['git','-c','user.name=t','-c','user.email=t@t',*a],cwd=cwd,check=True,capture_output=True,text=True)
g('add','-A');g('commit','-qm','init');g('push','-q','origin','HEAD:main')
jj,_=media(w,'jpg');_,n1=cmd(w,'listing.save',{'id':'git00001','t':'ملک گیت','h':'معلم','img':[jj]});g('add','-A');g('commit','-qm','cmd');g('push','-q','origin','HEAD:main')
w2=base+'/w2';subprocess.run(['git','clone','-q',origin,w2],check=True,capture_output=True)   # simulate the Actions checkout
cmd(w,'listing.save',{'id':'git00002','t':'فرمان هم‌زمان در راه','h':'معلم'});g('add','-A');g('commit','-qm','racing cmd');g('push','-q','origin','HEAD:main')  # arrives while bot runs
shutil.copy(SRC+'/core.py',w2);shutil.copytree(SRC+'/bot',w2+'/bot',dirs_exist_ok=True)
r=subprocess.run([sys.executable,'bot/bot.py','--git'],cwd=w2,env={**os.environ,'NIKAD_ROOT':w2,'GIT_AUTHOR_NAME':'x','GIT_COMMITTER_NAME':'x','GIT_AUTHOR_EMAIL':'x@x','GIT_COMMITTER_EMAIL':'x@x'},capture_output=True,text=True)
T('bot --git: commits and pushes the result to origin (exit 0)',r.returncode==0 and 'push شد' in r.stdout)
v=base+'/v';subprocess.run(['git','clone','-q',origin,v],check=True,capture_output=True);Lv=json.load(open(v+'/public/listings.json',encoding='utf-8'))['listings']
T('origin now has the listing + its photo, command file removed',len(Lv)==2 and Lv[-1]['t']=='ملک گیت' and os.path.exists(v+'/public/'+Lv[-1]['img'][0]) and n1 not in os.listdir(v+'/inbox'))
T('a queued run on a stale checkout syncs first and applies the newer command too',not any(f.endswith('.json') for f in os.listdir(v+'/inbox')))
shutil.rmtree(base)
print('\nBOT RESULT:',sum(ok),'/',len(ok))
