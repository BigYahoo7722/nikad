"""اجرای ربات جمع‌آور (جدا از ربات پنل). --git: ذخیره در مخزن | --test: فقط گزارش، چیزی اضافه نمی‌شود."""
import os,sys,json,time,subprocess
sys.dont_write_bytecode=True
ROOT=os.environ.get('NIKAD_ROOT') or os.path.dirname(os.path.dirname(os.path.abspath(__file__)));sys.path.insert(0,ROOT)
from collector import collect
P=lambda n:os.path.join(ROOT,'public',n)
def load(n,d):
    if not os.path.exists(P(n)):return d
    with open(P(n),encoding='utf-8') as f:return json.load(f)
def save(n,o):
    with open(P(n),'w',encoding='utf-8') as f:json.dump(o,f,ensure_ascii=False,indent=1)
def git(*a,check=True):return subprocess.run(['git','-c','user.name=nikad-bot','-c','user.email=nikad-bot@users.noreply.github.com',*a],cwd=ROOT,check=check,capture_output=True,text=True)
def main():
    test='--test' in sys.argv;S=load('suggestions.json',{'items':[],'seen':[]})
    new,report=collect(ROOT,S,[str(x.get('id')) for x in load('listings.json',{}).get('listings',[])],test)
    keys={x['id']:x.pop('key') for x in new};bks={x['id']:x.pop('bk',{}) for x in new}
    for attempt in range(4):
        if '--git' in sys.argv:
            br=git('rev-parse','--abbrev-ref','HEAD').stdout.strip();git('fetch','origin',br);git('reset','--hard','origin/'+br)
        # روی آخرین نسخه ادغام می‌شود تا تأیید و ردهای همزمان مدیر از بین نرود
        S=load('suggestions.json',{'items':[],'seen':[]});have=set(S['seen'])|{str(x.get('id')) for x in load('listings.json',{}).get('listings',[])}
        fresh=[x for x in new if x['id'] not in have]
        S['items']=(fresh+S['items'])[:300];S['seen']=(S['seen']+[x['id'] for x in fresh])[-5000:]
        sp=os.path.join(ROOT,'state','office.json');st={'origins':{},'media':{}}
        if os.path.exists(sp):
            with open(sp,encoding='utf-8') as f:st=json.load(f)
        for x in fresh:st['origins'][x['id']]={'src':x['src'],'key':keys[x['id']]}
        if not test:
            save('suggestions.json',S);save('backup.json',{**load('backup.json',{}),**{u:p for x in fresh for u,p in bks[x['id']].items()}})
            os.makedirs(os.path.dirname(sp),exist_ok=True)
            with open(sp,'w',encoding='utf-8') as f:json.dump(st,f,ensure_ascii=False)
        save('collector-report.json',{'time':int(time.time()),'test':test,'added':0 if test else len(fresh),'sources':report})
        if '--git' not in sys.argv:break
        files=['public/collector-report.json']+([] if test else ['public/suggestions.json','state/office.json','public/backup.json']+['public/'+f for f in {p for x in fresh for p in bks[x['id']].values()}|{i for x in fresh for i in x['img']} if not f.startswith('http')])
        git('add','--',*files);git('commit','-m','ربات جمع‌آور: گزارش و پیشنهادها')
        if git('push','origin','HEAD',check=False).returncode==0:break
        time.sleep(5*(attempt+1))
    else:raise SystemExit('push ناموفق بود')
    print(json.dumps(report,ensure_ascii=False,indent=1))
if __name__=='__main__':main()
