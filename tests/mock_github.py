"""شبیه‌ساز API گیت‌هاب + GitHub Actions + Pages برای آزمایش محلی پنل و ربات (بدون اینترنت).
مسیرهای Contents API با همان رفتار مستند: GET (raw/JSON)، PUT (۲۰۱/۲۰۰، ۴۲۲ بدون sha، ۴۰۹ با sha اشتباه)، CORS، توکن Bearer.
با هر push روی مسیرهای ورک‌فلو، «اجرا» می‌کند: صف (حداکثر یک در حال اجرا + یک منتظر)، tools/csp.py، bot/bot.py واقعی، و «انتشار» با تأخیر."""
import os,sys,json,base64,hashlib,shutil,threading,time,subprocess,re,tempfile
from http.server import ThreadingHTTPServer,BaseHTTPRequestHandler,SimpleHTTPRequestHandler
from functools import partial
TRIG=[re.compile(p) for p in(r'^inbox/[^/]*\.json$',r'^public/.*',r'^bot/.*',r'^core\.py$',r'^tools/.*',r'^\.github/workflows/.*')]
class Mock:
    def __init__(s,pkg,token='github_pat_MOCKTOKEN_1234567890',queue=0.6,deploy=1.2,hang_bot=False):
        s.token=token;s.queue=queue;s.deploy=deploy;s.lock=threading.Lock();s.running=False;s.pending=False;s.runs=[];s.fail409=0;s.puts=[]
        s.base=tempfile.mkdtemp(prefix='ghmock');s.repo=s.base+'/repo';s.site=s.base+'/site';shutil.copytree(pkg,s.repo,ignore=shutil.ignore_patterns('__pycache__','.git','*.pyc'))
        s.api=ThreadingHTTPServer(('127.0.0.1',0),s._api_handler());s.sitesrv=ThreadingHTTPServer(('127.0.0.1',0),s._site_handler())
        s.api_url='http://localhost:%d'%s.api.server_address[1];s.site_url='http://localhost:%d'%s.sitesrv.server_address[1]
        json.dump({'api':s.api_url,'repo':'owner/repo','poll':600},open(s.repo+'/public/config.json','w'))
        s._pipeline(initial=True)
        for srv in(s.api,s.sitesrv):threading.Thread(target=srv.serve_forever,daemon=True).start()
    def _pipeline(s,initial=False):
        env={**os.environ,'NIKAD_ROOT':s.repo};log=[]
        r=subprocess.run([sys.executable,'tools/csp.py','public','--connect',s.api_url],cwd=s.repo,capture_output=True,text=True);log.append(r.stdout+r.stderr)
        r=subprocess.run([sys.executable,'bot/bot.py'],cwd=s.repo,env=env,capture_output=True,text=True);log.append(r.stdout+r.stderr)
        if not initial:time.sleep(s.deploy)
        shutil.rmtree(s.site,ignore_errors=True);shutil.copytree(s.repo+'/public',s.site);s.runs.append({'t':time.time(),'bot':r.returncode,'log':'\n'.join(log)})
    def trigger(s):
        with s.lock:
            if s.running:s.pending=True;return          # حداکثر یک منتظر
            s.running=True
        def loop():
            while True:
                time.sleep(s.queue)
                try:s._pipeline()
                except Exception as e:s.runs.append({'t':time.time(),'bot':-1,'log':repr(e)})
                with s.lock:
                    if s.pending:s.pending=False;continue
                    s.running=False;return
        threading.Thread(target=loop,daemon=True).start()
    def wait_idle(s,timeout=60):
        t0=time.time()
        while time.time()-t0<timeout:
            with s.lock:
                if not s.running and not s.pending:return True
            time.sleep(.2)
        return False
    def path(s,p):return os.path.join(s.repo,p)
    def _api_handler(s):
        M=s
        class H(BaseHTTPRequestHandler):
            def log_message(self,*a):pass
            def _send(self,code,obj=None,raw=None,ctype='application/json'):
                b=raw if raw is not None else json.dumps(obj).encode();self.send_response(code)
                for k,v in(('Access-Control-Allow-Origin','*'),('Access-Control-Allow-Headers','authorization,content-type,accept,x-github-api-version'),('Access-Control-Allow-Methods','GET,PUT,DELETE,OPTIONS'),('Content-Type',ctype),('Content-Length',str(len(b))),('Cache-Control','private, max-age=60')):self.send_header(k,v)
                self.end_headers();self.wfile.write(b)
            def do_OPTIONS(self):self._send(204,raw=b'')
            def _auth(self):
                if self.headers.get('Authorization')!='Bearer '+M.token:self._send(401,{'message':'Bad credentials'});return False
                return True
            def do_GET(self):
                if not self._auth():return
                u=self.path.split('?')[0]
                if u=='/repos/owner/repo':return self._send(200,{'default_branch':'main','permissions':{'admin':True,'push':True,'pull':True}})
                m=re.match(r'^/repos/owner/repo/contents/(.+)$',u)
                if not m:return self._send(404,{'message':'Not Found'})
                f=M.path(m.group(1))
                if not os.path.isfile(f):return self._send(404,{'message':'Not Found'})
                b=open(f,'rb').read()
                if 'raw' in (self.headers.get('Accept') or ''):return self._send(200,raw=b,ctype='text/plain')
                self._send(200,{'name':os.path.basename(f),'path':m.group(1),'sha':hashlib.sha1(b).hexdigest(),'size':len(b),'encoding':'base64','content':base64.encodebytes(b).decode()})
            def do_PUT(self):
                if not self._auth():return
                m=re.match(r'^/repos/owner/repo/contents/(.+?)(\?.*)?$',self.path)
                if not m:return self._send(404,{'message':'Not Found'})
                try:j=json.loads(self.rfile.read(int(self.headers.get('Content-Length') or 0)))
                except Exception:return self._send(400,{'message':'Problems parsing JSON'})
                if M.fail409>0:M.fail409-=1;return self._send(409,{'message':'is at abc but expected def'})
                rel=m.group(1)
                if '..' in rel or rel.startswith('/'):return self._send(422,{'message':'Invalid path'})
                f=M.path(rel);new=not os.path.exists(f)
                if not new:
                    cur=hashlib.sha1(open(f,'rb').read()).hexdigest()
                    if not j.get('sha'):return self._send(422,{'message':'Invalid request.\n\n"sha" wasn\'t supplied.'})
                    if j['sha']!=cur:return self._send(409,{'message':'%s does not match %s'%(rel,j['sha'])})
                try:b=base64.b64decode(j['content'],validate=True)
                except Exception:return self._send(422,{'message':'content is not valid Base64'})
                os.makedirs(os.path.dirname(f),exist_ok=True);open(f,'wb').write(b);M.puts.append(rel)
                self._send(201 if new else 200,{'content':{'path':rel,'sha':hashlib.sha1(b).hexdigest()},'commit':{'sha':hashlib.sha1(os.urandom(8)).hexdigest()}})
                if any(r.match(rel) for r in TRIG):M.trigger()
        return H
    def _site_handler(s):
        class H(SimpleHTTPRequestHandler):
            def __init__(self,*a,**k):super().__init__(*a,directory=s.site,**k)
            def log_message(self,*a):pass
            def end_headers(self):self.send_header('Cache-Control','max-age=0');super().end_headers()
        return H
    def close(s):
        for x in(s.api,s.sitesrv):x.shutdown()
        shutil.rmtree(s.base,ignore_errors=True)
if __name__=='__main__':
    m=Mock(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));print('site:',m.site_url,'api:',m.api_url);time.sleep(3600)
