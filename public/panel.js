(function(){'use strict';
const CSS=`
:host{all:initial}*{box-sizing:border-box}[hidden]{display:none!important}
.pn{--bg:#0e1416;--sf:#141d20;--s2:#1b272b;--ln:#27373d;--tx:#e8f0ef;--mu:#93a8a6;--ac:#e0a526;--ai:#1a1405;--ok:#6cc197;--bd:#e5806f;font:15px/1.8 Vazirmatn,Tahoma,sans-serif;background:var(--bg);color:var(--tx);min-height:100vh}
button,input,select,textarea{font:inherit;color:inherit}
input,select,textarea{width:100%;background:var(--sf);border:1px solid var(--ln);border-radius:8px;padding:8px 12px}
input[type=checkbox]{width:auto;accent-color:var(--ac)}textarea{resize:vertical}
:focus-visible{outline:2px solid var(--ac);outline-offset:2px}
input[type=password],input[name=u],input[name=t][autocomplete=off],input[name=code],input[name=cur],input[name=nw],input[name=tr],input[name=wa],input[name=phone],input[name=tg],input[name=rp],input[name=tk]{direction:ltr;text-align:end}
.big9{display:block;width:100%;margin:10px 0;padding:14px;font-size:16px;text-align:center;box-sizing:border-box}.ad9{border:1px solid var(--ln);border-radius:14px;padding:12px;margin:10px 0}.ad9 textarea{width:100%;box-sizing:border-box;margin:8px 0}.th9p{display:flex;flex-wrap:wrap;gap:8px}.th9p span{position:relative}.th9p img{width:72px;height:72px;object-fit:cover;border-radius:10px}.th9p button{position:absolute;top:2px;left:2px;padding:2px 7px}.md9{display:flex;gap:8px;margin:8px 0}.md9 label{flex:1;text-align:center;cursor:pointer}.chip{display:inline-block;border:1px solid var(--ac);border-radius:20px;padding:2px 10px;margin:0 0 6px 4px;font-size:13px}.chip.miss{border-style:dashed;border-color:var(--ln);color:var(--mu)}.st3{display:flex;gap:6px;list-style:none;padding:0}.st3 li{flex:1;border-top:4px solid var(--ln);padding-top:4px;font-size:13px;color:var(--mu)}.st3 li.on{border-color:var(--ac);color:var(--tx)}#hm{max-height:70vh;overflow:auto;width:min(90vw,360px)}#hm details{border-bottom:1px solid var(--ln);padding:8px 0}#hm summary{cursor:pointer;font-weight:700}
.bt{background:var(--ac);color:var(--ai);border:0;border-radius:8px;padding:8px 18px;cursor:pointer;font-weight:700}
.bt.g{background:none;color:var(--tx);border:1px solid var(--ln);font-weight:400}.bt.d{background:none;color:var(--bd);border:1px solid #5a3a35;font-weight:400}
.bt.s{padding:2px 12px;font-size:14px}label.bt{display:inline-block}
.mu{color:var(--mu)}.sm{font-size:13px}.wn{color:var(--ac)}.ok{color:var(--ok)}.err{color:var(--bd)}
h1{font-size:22px;line-height:1.4;margin:0}h2{font-size:18px;line-height:1.4;margin:22px 0 10px}h3{font-size:16px;line-height:1.4;margin:0 0 10px}p{margin:0 0 10px}
.box{max-width:400px;margin:12vh auto;padding:24px;background:var(--sf);border:1px solid var(--ln);border-radius:12px}form{display:grid;gap:10px}
#app{display:grid;grid-template-columns:230px 1fr;min-height:100vh}
nav{display:flex;flex-direction:column;gap:2px}
aside{background:var(--sf);border-inline-end:1px solid var(--ln);padding:18px 12px;display:flex;flex-direction:column;gap:4px;position:sticky;top:0;height:100vh;overflow:auto}
.br{font-size:20px;font-weight:700;padding:0 10px 14px}.br small{display:block;font-size:13px;font-weight:400;color:var(--mu)}
.nv{display:block;width:100%;background:none;border:0;border-inline-start:3px solid transparent;text-align:start;padding:6px 12px;border-radius:6px;cursor:pointer;color:var(--mu)}
.nv{transition:background-color 120ms,color 120ms}.nv:hover{background:var(--s2);color:var(--tx)}.nv.on{background:var(--s2);color:var(--tx);border-inline-start-color:var(--ac);font-weight:700}
.ft{margin-top:auto;display:grid;gap:6px;padding-top:14px;border-top:1px solid var(--ln)}
main{padding:28px 32px;max-width:1120px;width:100%}.hd{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:14px;flex-wrap:wrap}
.fs{border:1px solid var(--ln);border-radius:10px;padding:16px;margin:0 0 14px;background:var(--sf)}
.fg{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:12px;align-items:end}
label{display:grid;gap:4px;font-size:13px;color:var(--mu)}label.ck{display:flex;gap:8px;align-items:center;color:var(--tx);font-size:15px}
.am{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px;margin-top:12px}
.kv{display:grid;grid-template-columns:auto 1fr;gap:6px 24px;margin:0}.kv dt{color:var(--mu)}.kv dd{margin:0;font-weight:700}
.ro{display:flex;gap:12px;align-items:flex-start;padding:10px 0;border-bottom:1px solid var(--ln)}.ro:last-child{border:0}.ro>div{flex:1}.ro p{margin:0}.ro>span{min-width:54px;font-size:13px;padding-top:3px}
.tw{overflow-x:auto}table{width:100%;border-collapse:collapse}td{padding:10px;border-bottom:1px solid var(--ln);vertical-align:middle}td.ac{white-space:nowrap}
.th img,.th i{display:block;width:64px;height:48px;object-fit:cover;border-radius:6px;background:var(--s2)}
.li{border:1px solid var(--ln);border-radius:10px;padding:10px 14px;margin-bottom:8px;background:var(--sf)}.li p{margin:2px 0}
.ed{display:grid;grid-template-columns:1fr 290px;gap:20px;align-items:start}.pvw{position:sticky;top:20px}
.mg{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:10px;align-items:flex-start}.mt{position:relative;width:112px}.mt img{width:112px;height:84px;object-fit:cover;border-radius:8px;display:block}
.cv{position:absolute;top:4px;inset-inline-start:4px;background:var(--ac);color:var(--ai);font-size:12px;padding:0 8px;border-radius:4px}
.mb{display:flex;gap:4px;margin-top:4px}.mb button{flex:1;background:var(--s2);border:1px solid var(--ln);border-radius:6px;cursor:pointer;padding:0}
.vp{max-width:100%;width:340px;border-radius:8px;background:#000;display:block;margin-bottom:8px}
.sv2{display:flex;gap:10px;position:sticky;bottom:0;background:var(--bg);padding:12px 0;border-top:1px solid var(--ln)}
.pc{background:#f3f6f5;color:#12262b;border-radius:12px;overflow:hidden}.pc .ph{height:150px;background:#cfe3e1;position:relative;border-radius:50% 50% 0 0/46% 46% 0 0;margin:0 14px}
.pc .ph img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:inherit}.pc .ph b{position:absolute;bottom:8px;inset-inline-start:10px;background:#e0a526;color:#12262b;font-size:12px;padding:0 8px;border-radius:5px}
.pt{padding:10px 14px 14px}.pt h4{margin:0;font-size:16px}.pt small{color:#46605f}.pp{color:#0f5a62;font-weight:700}
.hb{position:fixed;inset-inline-end:18px;bottom:18px;width:42px;height:42px;border-radius:50%;background:var(--s2);border:2px solid var(--ac);color:var(--ac);font-size:20px;font-weight:700;cursor:pointer;z-index:50}
.hm{position:fixed;inset-inline-end:18px;bottom:72px;width:250px;background:var(--s2);border:1px solid var(--ln);border-radius:12px;padding:14px;display:grid;gap:8px;z-index:50}.hm p{margin:0}
#ts{position:fixed;bottom:16px;inset-inline:16px;max-width:460px;margin:auto;background:#fff;color:#0b2a30;border-radius:10px;padding:10px 16px;display:none;z-index:400;font-weight:700}
#tr{position:fixed;inset:0;z-index:300}.sh{position:absolute;inset:0;background:rgba(6,10,12,.62);backdrop-filter:blur(5px);-webkit-backdrop-filter:blur(5px)}
.rg{position:absolute;border:2px solid var(--ac);border-radius:12px;pointer-events:none;transition:all .25s}.sv{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.tc{position:absolute;left:0;top:0;width:min(330px,calc(100vw - 32px));background:#f3f6f5;color:#0b2a30;border-radius:12px;padding:16px;box-shadow:0 0 0 2px var(--ac)}
.tc .tt{font-weight:700;font-size:16px;margin-bottom:4px}.tc p{margin:0 0 12px}.tc .bt.g{color:#0b2a30;border-color:#b9c9c7}.tc .mu{color:#46605f}.tf{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}
@media(max-width:860px){#app{grid-template-columns:1fr}aside{position:static;height:auto;flex-direction:row;flex-wrap:wrap;align-items:center}nav{flex-direction:row;flex-wrap:wrap;flex:1 1 100%}.nv{width:auto;padding:4px 12px}.br{padding:0 10px}.ft{margin:0;border:0;display:flex;padding:0}main{padding:18px}.ed{grid-template-columns:1fr}.pvw{position:static}}
@media(pointer:coarse){.bt,.nv{min-height:44px}.bt.s{padding:6px 16px}.mb button{min-height:36px}input[type=checkbox]{width:22px;height:22px}label.ck{min-height:44px}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
:host(.lite) .sh{backdrop-filter:none;-webkit-backdrop-filter:none;background:rgba(6,10,12,.86)}:host(.lite) *{transition:none!important}
#pg0{position:fixed;top:calc(10px + env(safe-area-inset-top));inset-inline:12px;max-width:540px;margin:auto;z-index:350;background:var(--s2);border:1px solid var(--ac);border-radius:14px;padding:12px 16px;box-shadow:0 8px 30px #0008;font-variant-numeric:tabular-nums}
.ps{display:flex;gap:6px;margin:6px 0}.ps span{flex:1;font-size:12px;color:var(--mu);border-top:3px solid var(--ln);padding-top:2px}.ps .on{color:var(--tx);border-color:var(--ac);font-weight:700}.ps .dn{color:var(--ok);border-color:var(--ok)}
.pb{height:10px;border-radius:9px;background:var(--bg);overflow:hidden}.pb i{display:block;height:100%;width:0;background:var(--ac);transition:width .2s linear}
.pm{display:flex;flex-wrap:wrap;justify-content:space-between;gap:2px 14px;font-size:13px;margin-top:6px}`;
const HTML=`<div class="pn" dir="rtl"><div id="lg" class="box" hidden></div>
<div id="app" hidden><aside data-tour="nav"><div class="br">نیکاد<small>پنل مدیریت</small></div><nav id="tb"></nav><div class="ft"><span id="me" class="mu"></span><button id="pcl" class="bt g s">بازگشت به سایت</button><button id="lo" class="bt g s">خروج</button></div></aside><main id="mn"></main></div>
<button id="hb" class="hb" aria-label="راهنما" data-tour="help" hidden>؟</button><div id="hm" class="hm" hidden></div><div id="tr" hidden></div><div id="ts" role="status"></div><div id="pg0" hidden></div></div>`;
const host=document.createElement('div');host.id='pn';host.style.cssText='position:fixed;inset:0;z-index:100;overflow:auto;background:#0e1416;display:none';document.body.append(host);
if(document.documentElement.classList.contains('lite'))host.classList.add('lite');
const R=host.attachShadow({mode:'open'});R.innerHTML='<style>'+CSS+'</style>'+HTML;
const $=s=>R.querySelector(s),E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fa=n=>(+n).toLocaleString('fa-IR'),pr=m=>m>=1000?fa(m/1000)+' میلیارد':fa(m)+' میلیون';
const AM={balcony:'بالکن',terrace:'تراس',yard:'حیاط',lobby:'لابی',intercom:'آیفون تصویری',cabinet:'کابینت',heating:'پکیج و رادیاتور',cooling:'کولر یا اسپلیت',security:'نگهبانی',pool:'استخر',gym:'سالن ورزش',remote:'درب ریموت‌دار'};
const TY={apartment:'آپارتمان',villa:'ویلا',land:'زمین',shop:'مغازه',office:'دفتر'},ST={active:'فعال',reserved:'رزرو شده',sold:'معامله شد'},DR={north:'شمالی',south:'جنوبی',east:'شرقی',west:'غربی'},DC={single:'تک‌برگ',agreement:'قولنامه‌ای',cooperative:'تعاونی',other:'سایر'};
const opt=(o,v,ph)=>(ph?`<option value="">${ph}</option>`:'')+Object.entries(o).map(([k,l])=>`<option value="${k}"${k==v?' selected':''}>${l}</option>`).join('');
const lb=(t,h)=>`<label>${t}${h}</label>`;
let MODE='server',S={},tab='o',mode='list',ed=null,M={imgs:[],plan:null,vid:null},PRE=null,NS=false,tt,T=null;
const newM=()=>({imgs:[],plan:null,vid:null});
const TABS=[['o','نمای کلی'],['l','ملک‌ها'],['a','دستیار'],['i','ملک‌های پیشنهادی'],['d','درخواست‌ها'],['s','تنظیمات','a'],['u','کاربران','a'],['m','حساب من'],['g','گزارش امنیتی','a']];
// ---------- نوار پیشرفت و سرعت آپلود ----------
let BUSY=false,DIRTY=false;
const mbs=n=>(n/1048576).toLocaleString('fa-IR',{minimumFractionDigits:2,maximumFractionDigits:2}),sec=s=>s<60?fa(Math.ceil(s))+' ثانیه':fa(Math.floor(s/60))+' دقیقه و '+fa(Math.ceil(s%60))+' ثانیه';
const PG={start(){const e=$('#pg0');e.hidden=false;e.innerHTML='<b id="pt" role="status"></b><div class="ps"><span>۱. ارسال</span><span>۲. ربات</span><span>۳. انتشار</span></div><div class="pb" id="pbb" role="progressbar" aria-valuemin="0" aria-valuemax="100"><i></i></div><div class="pm"><span id="p1"></span><span id="p2"></span></div><div class="pm mu"><span id="p3"></span><span id="p4"></span></div>';
this.t0=this.st=Date.now();this.done=0;this.total=0;this.up=null;this.step(1,'آماده‌سازی فایل‌ها…');clearInterval(this.iv);this.iv=setInterval(()=>this.draw(),500)},
step(n,t){this.n=n;this.st=Date.now();$('#pt').textContent=t;R.querySelectorAll('.ps span').forEach((s,i)=>s.className=i+1<n?'dn':i+1==n?'on':'');$('#pbb').hidden=n>1;this.draw()},
file(name,len,size){this.up={name,len,size,at:0,s:[[Date.now(),0]],last:Date.now()};$('#pt').textContent='در حال ارسال '+name},
prog(e){const u=this.up;if(!u||!e.lengthComputable)return;const now=Date.now();u.len=e.total;if(e.loaded<u.at)u.s=[[now,e.loaded]];u.at=e.loaded;u.last=now;u.s.push([now,e.loaded]);while(u.s.length>2&&now-u.s[0][0]>3000)u.s.shift();this.draw()},
end(){if(this.up){this.done+=this.up.len;this.up=null;this.draw()}},
draw(){if(!$('#p1'))return;const u=this.up,now=Date.now(),all=sec((now-this.t0)/1000);if(BUSY&&GH)ghIdle();
if(this.n>1){$('#p1').textContent='این مرحله: '+sec((now-this.st)/1000);$('#p2').textContent=this.n==2?'معمولاً ۱ تا ۳ دقیقه':'در انتظار دیده‌شدن در سایت';$('#p3').textContent='کل زمان: '+all;$('#p4').textContent=this.done?'ارسال‌شده: '+mbs(this.done)+' مگابایت':'';return}
const sent=this.done+(u?u.at:0),tot=Math.max(this.total,this.done+(u?u.len:0)),pc=tot?Math.min(100,sent/tot*100):0;$('#pbb i').style.width=pc+'%';$('#pbb').setAttribute('aria-valuenow',Math.floor(pc));
let sp=0;if(u&&now-u.last<2500){const a=u.s[0],b=u.s[u.s.length-1];if(b[0]>a[0])sp=(b[1]-a[1])/(b[0]-a[0])*1000}
$('#p1').textContent=fa(Math.floor(pc))+'٪ | '+mbs(sent)+' از '+mbs(tot)+' مگابایت';
$('#p2').textContent=!u?'':u.at>=u.len?'ارسال شد؛ منتظر تأیید گیت‌هاب…':sp?'سرعت: '+mbs(sp)+' مگابایت بر ثانیه':now-u.last>=2500?'ارسال متوقف مانده؛ اینترنت را بررسی کنید':'اندازه‌گیری سرعت…';
$('#p3').textContent=u?'این فایل: '+mbs(u.at)+' از '+mbs(u.len)+' (اصل فایل '+mbs(u.size)+') مگابایت':'';$('#p4').textContent=sp&&tot>sent?'باقی‌مانده‌ی ارسال: حدود '+sec((tot-sent)/sp):'زمان: '+all},
finish(t,bad){clearInterval(this.iv);this.up=null;$('#pt').textContent=t;$('#pt').className=bad?'err':'ok';if(!bad)R.querySelectorAll('.ps span').forEach(s=>s.className='dn');$('#pbb').hidden=true;['#p1','#p2','#p4'].forEach(i=>$(i).textContent='');$('#p3').textContent='کل زمان: '+sec((Date.now()-this.t0)/1000);$('#p4').innerHTML='<button class="bt g s" data-a="px">بستن</button>';clearTimeout(this.hide);if(!bad)this.hide=setTimeout(()=>{if(!BUSY)$('#pg0').hidden=true},6000)}};
addEventListener('beforeunload',e=>{if(BUSY){e.preventDefault();e.returnValue=''}});
// ---------- ارتباط با ربات ----------
const api=(m,p,b)=>MODE=='local'?lapi(m,p,b):MODE=='gh'?gapi(m,p,b):sapi(m,p,b);
async function sapi(m,p,b){const r=await fetch('/api'+p,{method:m,headers:{'Content-Type':'application/json','X-Requested-With':'nikad'},body:b?JSON.stringify(b):undefined});const j=await r.json().catch(()=>({}));
if(!r.ok){if(r.status===401&&!['/login','/login2','/setup'].includes(p))show(false);throw new Error(j.e||'خطا')}return j}
const upVideo=f=>MODE=='gh'?ghVideo(f):upVideoS(f);
function upVideoS(f){return new Promise((ok,no)=>{const x=new XMLHttpRequest();x.open('POST','/api/admin/upload-video');x.setRequestHeader('X-Requested-With','nikad');x.setRequestHeader('Content-Type',f.type||'video/mp4');
x.upload.onprogress=e=>{if(e.lengthComputable)toast('بارگذاری ویدیو: '+fa(Math.round(e.loaded/e.total*100))+'٪')};
x.onload=()=>{let j={};try{j=JSON.parse(x.responseText)}catch(e){}x.status==200?ok(j.url):no(new Error(j.e||'بارگذاری ویدیو ناموفق بود'))};x.onerror=()=>no(new Error('ارتباط با ربات قطع شد. حجم ویدیو را بررسی کنید.'));x.send(f)})}
const toast=(t,bad,ms)=>{const e=$('#ts');e.textContent=t;e.style.background=bad?'#e5806f':'';e.style.display='block';clearTimeout(tt);tt=setTimeout(()=>e.style.display='none',ms||3800)};
async function verify(chk,r){try{return !!chk(await(await fetch('/api/public',{cache:'no-store'})).json(),r)}catch(e){return false}}
const run=async(f,ok,chk)=>{if(BUSY){toast('کار قبلی هنوز تمام نشده است.',1);return false}BUSY=true;DIRTY=false;try{
if(MODE=='gh'&&ok&&chk){PG.start();const r=await f();PG.step(2,'ربات پایتون در گیت‌هاب کار می‌کند…');await waitBot(r&&r._cmd);PG.step(3,'ربات اجرا کرد؛ منتظر انتشار سایت…');await refresh();
PG.finish(ok+' ✓ تا حدود یک دقیقه‌ی دیگر در سایت دیده می‌شود.');waitLive(chk,r).then(v=>{const m=v?ok+' و در سایت قرار گرفت ✓':'ربات اجرا کرد، ولی هنوز در سایت دیده نمی‌شود. چند دقیقه بعد صفحه را تازه کنید.';if(!BUSY&&!$('#pg0').hidden)PG.finish(m,!v);else toast(m,!v)});return true}
if(!ok||!chk||MODE!='server'){const r=await f();if(ok)toast(ok);await refresh();return r}
toast('۱ از ۳: ارسال فرمان به ربات…');const r=await f();toast('۲ از ۳: ربات اجرا کرد ✓');await new Promise(x=>setTimeout(x,450));await refresh();
const v=await verify(chk,r);if(v&&!(r&&r._published===false))toast('۳ از ۳: '+ok+' و در سایت قرار گرفت ✓');else toast('اجرا شد ولی در سایت تأیید نشد. صفحه‌ی سایت را تازه کنید و دوباره بررسی کنید.',1);return true}catch(e){if(MODE=='gh'&&!$('#pg0').hidden)PG.finish(e.message,1);else toast(e.message,1,9000);return false}finally{BUSY=false}};
async function refresh(){S=await api('GET','/admin/data');S.audit=S.audit||[];S.unanswered=S.unanswered||[];S.leads=S.leads||[];S.users=S.users||[];if(!(BUSY&&DIRTY))render()}
// ---------- نسخه‌ی نمایشی بدون سرور ----------
const DEFS={botName:'دستیار نیکاد',welcome:'سلام، چه ملکی می‌خواهید؟',fallback:'این مورد را مطمئن نیستم و حدس نمی‌زنم. بهتر است مشاور نیکاد پاسخ دقیق بدهد؛ فرم مشاوره را پر کنید.',phone:'',wa:'',tg:''};
let L;const lsv=()=>{try{localStorage.setItem('nk_local',JSON.stringify(L))}catch(e){throw new Error('حافظه‌ی مرورگر پر است. تعداد یا حجم عکس‌ها را کم کنید.')}};
const dl=(n,o)=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(o,null,1)],{type:'application/json'}));a.download=n;a.click()};
const BN=`<div class="li" style="border-color:var(--ac)"><b>حالت نمایشی (بدون سرور)</b><p class="mu">تغییرات فقط در همین مرورگر ذخیره می‌شود و برای بازدیدکنندگان دیگر دیده نمی‌شود. ورود با رمز، ویدیو، کاربران و درخواست‌ها فقط با ربات روی سرور فعال است. برای انتشار روی گیت‌هاب، فایل‌ها را بگیرید و در مخزن جایگزین کنید.</p><button class="bt g s" data-a="xp">دریافت فایل‌های انتشار</button> <button class="bt d s" data-a="xr">پاک‌کردن تغییرات این مرورگر</button></div>`;
async function lgo(){if(L)return;try{L=JSON.parse(localStorage.getItem('nk_local'))}catch(e){}
if(!L){const j=u=>fetch(u).then(r=>r.json()).catch(()=>null),a=(await j('listings.json'))||{},f=(await j('faq.json'))||[];L={listings:a.listings||[],faq:f,settings:{...DEFS,...a.settings},unanswered:[],leads:[]}}}
const LS=['t','ty','d','st','s','h','ad','tr','dr','dc'],LN=['p','r','a','b','ba','pk','fl','fs','yr'],LB=['sr','el','ng','ft'];
function lnorm(b,id){const l={id};LS.forEach(k=>l[k]=String(b[k]||'').trim());LN.forEach(k=>l[k]=+b[k]||0);LB.forEach(k=>l[k]=!!b[k]);l.am=(b.am||[]).filter(x=>AM[x]);l.img=b.img||[];l.pl=b.pl||'';l.vd='';return l}
async function lapi(m,p,b){await lgo();const id=()=>Math.random().toString(16).slice(2,14);let x;
if(p=='/admin/data')return{me:{u:'نمایشی',role:'admin'},cfg:{maxVideoMB:0},...L,users:[],audit:[]};
if(p=='/admin/upload')return{url:b.data};
if(p=='/admin/listing'){const i=L.listings.findIndex(y=>y.id==b.id),l=lnorm(b,i<0?id():L.listings[i].id);if(!l.t||!l.h)throw new Error('عنوان و محله الزامی است.');if(i<0)L.listings.unshift(l);else L.listings[i]=l;lsv();return l}
if(x=p.match(/^\/admin\/listing\/(.+)$/)){L.listings=L.listings.filter(y=>y.id!=x[1]);lsv();return{ok:1}}
if(p=='/admin/faq'){const q=(b.q||[]).map(s=>String(s).trim()).filter(Boolean),a=String(b.a||'').trim();if(!q.length||!a)throw new Error('سؤال و پاسخ الزامی است.');const i=L.faq.findIndex(y=>y.id==b.id),f={id:i<0?id():L.faq[i].id,q,a,c:b.c||''};if(i<0)L.faq.unshift(f);else L.faq[i]=f;lsv();return f}
if(x=p.match(/^\/admin\/faq\/(.+)$/)){L.faq=L.faq.filter(y=>y.id!=x[1]);lsv();return{ok:1}}
if(x=p.match(/^\/admin\/unanswered\/(.+)$/)){L.unanswered=L.unanswered.filter(y=>y.id!=x[1]);lsv();return{ok:1}}
if(p=='/admin/settings'){L.settings={...L.settings,...b};lsv();return L.settings}
throw new Error('در حالت نمایشی پشتیبانی نمی‌شود.')}
// ---------- حالت گیت‌هاب: ربات پایتون در GitHub Actions ----------
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b64=u=>{let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(s)};
const unb64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const hex=n=>[...crypto.getRandomValues(new Uint8Array(n))].map(x=>x.toString(16).padStart(2,'0')).join('');
let GH=null,AUTH=null,CFG={},KEYM=null,GQ=Promise.resolve(),GIDLE;
const GAPI=()=>CFG.api||window.NK_GH_API||'https://api.github.com';
async function kdf(u,p,salt,iter){const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(u+'\n'+p),'PBKDF2',false,['deriveBits']);const b=new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt,iterations:iter},k,512));return{key:b.slice(0,32),chk:b.slice(32)}}
const aes=(raw,use)=>crypto.subtle.importKey('raw',raw,'AES-GCM',false,[use]);
function detectRepo(){const m=location.hostname.match(/^([^.]+)\.github\.io$/);if(!m)return CFG.repo||'';const seg=location.pathname.split('/').filter(Boolean)[0];return seg&&!seg.includes('.')?m[1]+'/'+seg:m[1]+'/'+m[1]+'.github.io'}
function ghReq(method,url,body,onprog,accept){return new Promise((ok,no)=>{const x=new XMLHttpRequest();x.open(method,url);x.setRequestHeader('Authorization','Bearer '+GH.token);x.setRequestHeader('Accept',accept||'application/vnd.github+json');x.setRequestHeader('X-GitHub-Api-Version','2022-11-28');if(body)x.setRequestHeader('Content-Type','application/json');if(onprog)x.upload.onprogress=onprog;
x.onload=()=>{let j=null;try{j=JSON.parse(x.responseText)}catch(e){}ok({s:x.status,j,t:x.responseText})};x.onerror=()=>no(new Error('ارتباط با گیت‌هاب برقرار نشد. اینترنت و دسترسی به api.github.com را بررسی کنید.'));x.send(body||null)})}
const ghURL=p=>GAPI()+'/repos/'+GH.repo+'/contents/'+p+'?ref='+encodeURIComponent(GH.branch)+'&t='+Date.now();
async function ghRaw(p){const r=await ghReq('GET',ghURL(p),null,null,'application/vnd.github.raw+json');if(r.s==404)return null;if(r.s==401)throw new Error('توکن گیت‌هاب نامعتبر یا منقضی شده است. دوباره وارد شوید و توکن جدید بدهید.');if(r.s!=200)throw new Error('خواندن از گیت‌هاب ناموفق بود ('+r.s+').');return r.t}
function ghPut(path,content,msg,onprog){const p=GQ.catch(()=>{}).then(()=>putRetry(path,content,msg,onprog));GQ=p;return p}
async function putRetry(path,content,msg,onprog){let sha;for(let i=0;i<5;i++){const r=await ghReq('PUT',GAPI()+'/repos/'+GH.repo+'/contents/'+path,JSON.stringify({message:msg,content,branch:GH.branch,...(sha?{sha}:{})}),onprog);
if(r.s==200||r.s==201)return r.j;
if(r.s==401)throw new Error('توکن گیت‌هاب نامعتبر یا منقضی شده است.');
if(r.s==404)throw new Error('مخزن پیدا نشد یا توکن به آن دسترسی ندارد.');
if(r.s==403||r.s==429)throw new Error('گیت‌هاب موقتاً درخواست را نپذیرفت (محدودیت یا دسترسی توکن). چند دقیقه بعد دوباره امتحان کنید.');
if(r.s==409||r.s==422){const g=await ghReq('GET',ghURL(path));if(g.s==200&&g.j&&g.j.sha&&path=='public/vault.json')sha=g.j.sha;await sleep(1200*(i+1));continue}
await sleep(1500*(i+1))}
throw new Error('ذخیره در گیت‌هاب ناموفق بود. دوباره امتحان کنید.')}
const ghText=(path,s,msg)=>ghPut(path,b64(new TextEncoder().encode(s)),msg);
async function ghCmd(op,data){const id=hex(6),c=b64(new TextEncoder().encode(JSON.stringify({id,op,data})));PG.file('فرمان',c.length,c.length*.75);await ghPut('inbox/'+Date.now()+'-'+id+'.json',c,'فرمان پنل: '+op,e=>PG.prog(e));PG.end();return id}
const toB64File=f=>new Promise((ok,no)=>{const r=new FileReader();r.onerror=()=>no(new Error('خواندن فایل ناموفق بود'));r.onload=()=>ok(String(r.result).split(',')[1]);r.readAsDataURL(f)});
async function ghVideo(f){const h=new Uint8Array(await f.slice(0,12).arrayBuffer()),mp4=String.fromCharCode(...h.slice(4,8))=='ftyp',webm=h[0]==0x1a&&h[1]==0x45&&h[2]==0xdf&&h[3]==0xa3;
if(!mp4&&!webm)throw new Error('فقط ویدیوی کامل MP4 یا WebM پذیرفته می‌شود.');const name=hex(12)+'.'+(mp4?'mp4':'webm');
const data=await toB64File(f);PG.file('ویدیو',data.length,f.size);await ghPut('inbox/media/'+name,data,'ویدیو',e=>PG.prog(e));PG.end();return 'uploads/'+name}
async function gapi(m,p,b){let x;
if(p=='/admin/data'){const[l,f,sg,rp,of]=await Promise.all([ghRaw('public/listings.json'),ghRaw('public/faq.json'),ghRaw('public/suggestions.json'),ghRaw('public/collector-report.json'),ghRaw('public/office-report.json')]);let OF=null;try{OF=JSON.parse(of)}catch(e){}let RP=null;try{RP=JSON.parse(rp)}catch(e){}let G=[];try{G=JSON.parse(sg||'{}').items||[]}catch(e){}
let L={},F=[];try{L=JSON.parse(l||'{}')}catch(e){}try{F=JSON.parse(f||'[]')}catch(e){}
return{sug:G,rep:RP,office:OF,me:{u:'مدیر',role:'admin'},cfg:{maxVideoMB:25},settings:{...DEFS,...(L.settings||{})},listings:L.listings||[],faq:Array.isArray(F)?F:[],unanswered:[],leads:[],users:[],audit:[]}}
if(p=='/admin/upload'){const mm=/^data:image\/(jpeg|png|webp);base64,(.+)$/.exec(b.data||'');if(!mm)throw new Error('تصویر نامعتبر');const name=hex(12)+'.'+(mm[1]=='jpeg'?'jpg':mm[1]);PG.file(b.label||'عکس',mm[2].length,mm[2].length*.75);await ghPut('inbox/media/'+name,mm[2],'عکس',e=>PG.prog(e));PG.end();return{url:'uploads/'+name}}
if(p=='/admin/listing'){const id=b.id||hex(6),c=await ghCmd('listing.save',{...b,id});return{id,t:String(b.t||'').trim(),p:b.p,h:String(b.h||'').trim(),img:(b.img||[]).map(u=>u.replace(/^\//,'')),pl:b.pl||'',vd:b.vd||'',_cmd:c}}
if(x=p.match(/^\/admin\/listing\/(.+)$/))return{ok:1,_cmd:await ghCmd('listing.delete',{id:x[1]})};
if(p=='/admin/batch')return{_cmd:await ghCmd('batch',b)};
if(p=='/admin/faq'){const id=b.id||hex(6),q=(b.q||[]).map(s=>String(s).trim()).filter(Boolean).slice(0,12),a=String(b.a||'').trim();if(!q.length||!a)throw new Error('سؤال و پاسخ الزامی است.');return{id,q,a,_cmd:await ghCmd('faq.save',{id,q,a,c:b.c||''})}}
if(x=p.match(/^\/admin\/faq\/(.+)$/))return{ok:1,_cmd:await ghCmd('faq.delete',{id:x[1]})};
if(p=='/admin/suggest-bulk')return{ok:1,_cmd:await ghCmd('suggest.bulk',b)};
if(x=p.match(/^\/admin\/suggest\/(.+)$/))return{ok:1,_cmd:await ghCmd('suggest.dismiss',{id:x[1]})};
if(p=='/admin/settings')return{...b,_cmd:await ghCmd('settings.save',b)};
throw new Error('این کار در حالت گیت‌هاب پشتیبانی نمی‌شود.')}
async function waitBot(cid){const t0=Date.now();for(;;){let st=null;try{st=JSON.parse(await ghRaw('public/status.json')||'null')}catch(e){}const r=st&&st.results&&st.results[cid];if(r){if(!r.ok)throw new Error('ربات این فرمان را نپذیرفت: '+r.msg);return r}
if(Date.now()-t0>420000)throw new Error('ربات در زمان انتظار جواب نداد. تب Actions مخزن را در گیت‌هاب نگاه کنید.');await sleep(CFG.poll||2000)}}
async function waitLive(chk,r){const t0=Date.now();for(;;){try{const[a,c]=await Promise.all([fetch('listings.json?t='+Date.now(),{cache:'no-store'}).then(x=>x.json()),fetch('faq.json?t='+Date.now(),{cache:'no-store'}).then(x=>x.json())]);if(chk({listings:a.listings||[],settings:a.settings||{},faq:c||[]},r))return true}catch(e){}
if(Date.now()-t0>360000)return false;await sleep(CFG.poll||5000)}}
const ghIdle=()=>{clearTimeout(GIDLE);if(GH)GIDLE=setTimeout(ghOut,1800000)};
function ghOut(m){GH=null;KEYM=null;clearTimeout(GIDLE);show(false);if(m)toast(m)}
async function ghStart(){PRE=null;tab='o';mode='list';await refresh();show(true);ghIdle()}
const BG='<div class="li" style="border-color:var(--ac)"><b>ربات پایتون گیت‌هاب</b><p class="mu">هر تغییر به‌صورت فرمان به مخزن می‌رسد، ربات پایتون در GitHub Actions آن را بررسی و اعمال و سایت را منتشر می‌کند. معمولاً ۱ تا ۳ دقیقه طول می‌کشد؛ پنل خودش تأیید می‌کند که تغییر روی سایت آمده.</p></div>';
// ---------- ورود ----------
const show=a=>{$('#lg').hidden=a;$('#app').hidden=!a;$('#hb').hidden=!a;if(!a){endTour();lgv(MODE=='gh'?'ghlogin':NS?'setup':'login')}};
const GA='ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789-_#@!';
function gen(){for(;;){const a=crypto.getRandomValues(new Uint32Array(22)),p=[...a].map(x=>GA[x%GA.length]).join('');if(!/test|login|admin|nikad|salam|qwerty/i.test(p))return p}}
const PT='<button type="button" class="bt g s" data-a="gp">ساخت رمز قوی</button>';
function lgv(st,d){PRE=st=='login'||st=='setup'?null:PRE;const h=t=>`<h1 style="margin-bottom:12px">${t}</h1>`,e='<small id="le" class="err" role="alert"></small>';
$('#lg').innerHTML={
ghlogin:h('ورود به پنل نیکاد')+`<p class="mu">با نام کاربری و رمز ۳۲ نویسه‌ای که به شما داده شده وارد شوید.</p><form id="gl"><input name="u" placeholder="نام کاربری (۳۲ نویسه)" autocomplete="username" autocapitalize="none" spellcheck="false" required maxlength="40"><input name="p" type="password" placeholder="رمز عبور (۳۲ نویسه)" autocomplete="current-password" required maxlength="40"><button class="bt">ورود</button>${e}</form>`,
ghsetup:h('اتصال به گیت‌هاب (فقط بار اول)')+`<p class="mu">ربات پایتون برای اعمال تغییرها به یک «توکن» گیت‌هاب نیاز دارد. این توکن با رمز شما رمزنگاری و در مخزن نگه‌داری می‌شود تا از هر دستگاه با همین ورود کار کند. راهنمای ساخت توکن در README.md است.</p><form id="gs"><input name="rp" placeholder="مخزن (نام‌کاربری/نام‌مخزن)" value="${E(detectRepo())}" required><input name="tk" type="password" placeholder="توکن گیت‌هاب (github_pat_...)" autocomplete="off" required><button class="bt">اتصال و ورود</button>${e}</form>`,
login:h('ورود به پنل نیکاد')+`<form id="lf"><input name="u" placeholder="نام کاربری" autocomplete="username" autocapitalize="none" spellcheck="false" required><input name="p" type="password" placeholder="رمز عبور" autocomplete="current-password" required><button class="bt">ادامه</button>${e}</form>`,
setup:h('راه‌اندازی اولیه')+`<p class="mu">«کد راه‌اندازی» در پنجره‌ی اجرای ربات (یا فایل data/setup.token) است. نام کاربری قابل حدس (مثل admin) مجاز نیست و رمز حداقل ۱۵ نویسه باشد.</p><form id="sf0"><input name="t" placeholder="کد راه‌اندازی" autocomplete="off" required><input name="u" placeholder="نام کاربری دلخواه (حروف کوچک انگلیسی)" autocomplete="username" autocapitalize="none" required><input name="p" type="password" placeholder="رمز (حداقل ۱۵ نویسه)" autocomplete="new-password" required>${PT}<button class="bt">ساخت حساب مدیر</button>${e}</form>`,
enroll:h('فعال‌سازی ورود دومرحله‌ای')+`<p class="mu">در برنامه‌ی Google Authenticator، Microsoft Authenticator یا Aegis گزینه‌ی «افزودن با کلید» را بزنید، نوع «مبتنی بر زمان» را انتخاب و این کلید را وارد کنید. سپس کد ۶ رقمی را بنویسید. این کلید فقط همین یک بار نشان داده می‌شود.</p><code dir="ltr" style="display:block;word-break:break-all;background:var(--s2);border-radius:8px;padding:8px 12px;margin-bottom:10px;user-select:all">${E(d&&d.secret)}</code><form id="tf"><input name="code" inputmode="numeric" maxlength="7" placeholder="کد ۶ رقمی" autocomplete="one-time-code" required><button class="bt">تأیید و ورود</button>${e}</form>`,
totp:h('کد ورود دومرحله‌ای')+`<form id="tf"><input name="code" inputmode="numeric" maxlength="7" placeholder="کد ۶ رقمی برنامه‌ی احراز هویت" autocomplete="one-time-code" required><button class="bt">ورود</button>${e}</form>`}[st];
const f=$('#lg input');if(f)f.focus()}
// ---------- نماها ----------
const prl=l=>l.d=='rent'?'ودیعه '+pr(l.p)+(l.r?' + '+pr(l.r):''):pr(l.p);
const hd=(t,x='')=>`<div class="hd"><h1>${t}</h1>${x}</div>`;
function vO(){const L=S.listings,c=s=>L.filter(l=>(l.st||'active')==s).length,demo=L.filter(l=>l.demo).length,adm=S.me.role=='admin';
const ck=[[!!(S.settings.phone||S.settings.wa||S.settings.tg),'راه ارتباطی ثبت شود','شماره تماس، واتساپ یا تلگرام را بدهید تا مشتری راه تماس داشته باشد.','s',1],
[L.some(l=>!l.demo),'اولین ملک واقعی اضافه شود','ملک با عکس، پلان و ویدیو برای مشتری قانع‌کننده‌تر است.','l'],
[demo==0,'ملک‌های نمونه حذف شوند',demo?fa(demo)+' ملک نمونه هنوز روی سایت دیده می‌شود.':'ملک نمونه‌ای نمانده.','l'],
[S.faq.length>=10,'حداقل ۱۰ سؤال برای دستیار بنویسید','الان '+fa(S.faq.length)+' سؤال آماده دارید. هر چه بیشتر، دستیار دقیق‌تر جواب می‌دهد.','a'],
[L.some(l=>l.vd),'برای یک ملک ویدیو بگذارید','ویدیوی کوتاه از داخل ملک، تصمیم مشتری را سریع‌تر می‌کند.','l']].filter(x=>adm||!x[4]);
return hd('سلام '+E(S.me.u))+`<p class="mu">خلاصه‌ی وضعیت سایت و کارهایی که ربات می‌بیند هنوز مانده.</p>
<section class="fs"><h3>وضعیت سایت</h3><dl class="kv"><dt>ملک‌های فعال</dt><dd>${fa(c('active'))}</dd><dt>رزرو شده</dt><dd>${fa(c('reserved'))}</dd><dt>معامله‌شده</dt><dd>${fa(c('sold'))}</dd>${MODE=='server'?`<dt>درخواست‌های مشتری</dt><dd>${fa(S.leads.length)}</dd><dt>سؤال‌های بی‌پاسخ دستیار</dt><dd>${fa(S.unanswered.length)}</dd>`:''}</dl></section>
<section class="fs" data-tour="check"><h3>شروع کار</h3>${ck.map(x=>`<div class="ro"><span class="${x[0]?'ok':'wn'}">${x[0]?'انجام شد':'مانده'}</span><div><b>${x[1]}</b><p class="mu">${x[2]}</p></div>${x[0]?'':`<button class="bt g s" data-t="${x[3]}">برو</button>`}</div>`).join('')}</section>
${adm&&S.audit.length?`<h2>فعالیت‌های اخیر</h2>`+S.audit.slice(0,5).map(x=>`<div class="li sm"><span class="mu">${new Date(x.t).toLocaleString('fa-IR')}</span> | <b>${E(x.u)}</b> | ${E(x.a)} ${E(x.d)}</div>`).join(''):''}`}
const miss=l=>{const m=[];if(!(l.img||[]).length)m.push('عکس');if((l.s||'').length<30)m.push('توضیحات');return m};
// ---------- ورود گروهی از متن، فقط با رضایت مالک ----------
let IMP=[''],IMM=[],IMO=false;
const adM=i=>IMM[i]||(IMM[i]=newM());
const TYF={apartment:'آپارتمان',villa:'ویلا',shop:'مغازه',office:'دفتر',land:'زمین'};
function readAd(text){const{other,...o}=parseAd(text);if(other)return null;const b={t:'',ty:'apartment',d:'sale',st:'active',h:'',ad:'',s:'',tr:'',dr:'',dc:'',p:'0',r:'0',a:'',b:'',ba:'',pk:'',fl:'',fs:'',yr:'',am:[],...o};b.t=b.t||text.split('\n')[0].slice(0,60);b.h=b.h||'مشهد';return b}
function chips(text){if(text.trim().length<10)return'<span class="mu">متن آگهی را بچسبانید تا همین‌جا بخوانمش.</span>';const b=readAd(text);if(!b)return'<span class="chip miss">این ملک در مشهد نیست و اضافه نمی‌شود</span>';
return[[b.d=='rent'?'رهن و اجاره':'خرید و فروش'],[TYF[b.ty]],[b.h!='مشهد'?b.h:'','محله پیدا نشد'],[+b.a?fa(+b.a)+' متر':'','متراژ ندارد'],[+b.b?fa(+b.b)+' خواب':''],[+b.fl?'طبقه '+fa(+b.fl):''],[+b.yr?'ساخت '+fa(+b.yr).replace(/٬/g,''):''],[+b.pk?'پارکینگ':''],[b.el?'آسانسور':''],[b.sr?'انباری':''],[+b.p?(b.d=='rent'?'ودیعه ':'قیمت ')+fa(+b.p)+' میلیون':'','قیمت ندارد'],[+b.r?'اجاره '+fa(+b.r)+' میلیون':'']].map(([x,miss])=>x?`<span class="chip">${E(x)}</span>`:miss?`<span class="chip miss">${miss}</span>`:'').join('')}
function putAd(i,v){const parts=v.split(/^\s*[-—=ـ]{3,}\s*$/m).map(x=>x.trim()).filter(Boolean);if(parts.length>1){const m=adM(i);IMP.splice(i,1,...parts);IMM.splice(i,1,m,...parts.slice(1).map(()=>newM()));IMP.length=Math.min(IMP.length,20);return true}IMP[i]=v;return false}
function importBox(){if(MODE!='gh')return'';if(!IMO)return'<button type="button" class="bt g big9" data-a="io" data-tour="imp">📋 ساخت فایل از متن آگهی (واتساپ، پیامک، تلگرام)</button>';
return`<section class="fs" id="imp" data-tour="imp"><h3>ساخت فایل از متن آگهی</h3><ol class="st3"><li class="on">۱. متن آگهی</li><li>۲. بررسی و عکس</li><li>۳. انتشار</li></ol>${IMP.map((t,i)=>`<div class="ad9"><b>آگهی ${fa(i+1)}</b><textarea data-im="${i}" rows="4" aria-label="متن آگهی ${fa(i+1)}" placeholder="مثلاً: آپارتمان ۹۵ متری دو خوابه در معلم، قیمت ۶ میلیارد، آسانسور و پارکینگ">${E(t)}</textarea><div class="ch9" aria-live="polite">${chips(t)}</div><div class="th9p">${adM(i).imgs.map((x,k)=>`<span><img src="${x.tmp}" alt="عکس ${fa(k+1)}"><button type="button" class="bt d s" data-a="ir" data-i="${i}" data-d="${k}" aria-label="برداشتن عکس">✕</button></span>`).join('')}</div>${adM(i).vid?`<p>🎬 ${E(adM(i).vid.file.name)} <button type="button" class="bt d s" data-a="iw" data-i="${i}">برداشتن ویدیو</button></p>`:''}<div class="md9"><label class="bt g">📷 عکس‌ها<input type="file" accept="image/*" multiple hidden data-imf="${i}"></label><label class="bt g">🎬 ویدیو<input type="file" accept="video/*" hidden data-imv="${i}"></label></div><button type="button" class="bt g" data-a="ip" data-i="${i}">📋 چسباندن متن کپی‌شده</button> ${IMP.length>1?`<button type="button" class="bt d" data-a="ix" data-i="${i}">برداشتن</button>`:''}</div>`).join('')}<button type="button" class="bt g big9" data-a="ia">➕ یک آگهی دیگر</button><label class="ck big9"><input type="checkbox" id="imok"> صاحب ملک اجازه داده فایلش در سایت بیاید</label><button type="button" class="bt big9" data-a="im">ادامه: بررسی فایل‌ها ←</button><button type="button" class="bt g big9" data-a="ic">انصراف</button></section>`}
function importAds(){const texts=IMP.map((t,i)=>[t,adM(i)]).filter(x=>x[0].trim().length>=10);if(!texts.length)return toast('اول متن آگهی را در کادر بچسبانید.',1);if(!R.querySelector('#imok').checked)return toast('تیک «صاحب ملک اجازه داده» را بزنید.',1);
let n=0,skip=0;for(const[t,m]of texts){if(Q.length>=20)break;const b=readAd(t);if(!b){skip++;continue}Q.push({b,m});n++}IMP=[''];IMM=[];IMO=false;render();host.scrollTo(0,0);toast(fa(n)+' فایل آماده شد. «ویرایش» را بزنید تا نگاهش کنید، بعد «انتشار» را بزنید.'+(skip?' '+fa(skip)+' آگهی خارج از مشهد بود.':''),0,8000)}
// ---------- راهنمای کار به کار ----------
const HELP=[['یک ملک اضافه کنم','l','newl',['دکمه‌ی «ملک جدید» را بزنید.','فرم را پر کنید و عکس بگذارید.','«ذخیره و انتشار» را بزنید و صبر کنید تا ✓ بیاید.']],
['از متن واتساپ یا تلگرام فایل بسازم','l','imp',['متن آگهی را کپی کنید.','«ساخت فایل از متن آگهی» را بزنید و «چسباندن» را بزنید.','همان‌جا «عکس‌ها» و «ویدیو» را اضافه کنید.','تیک اجازه‌ی صاحب ملک را بزنید، «ادامه» و بعد «انتشار».']],
['چند ملک را با هم ثبت کنم','l','newl',['فرم اولین ملک را پر کنید.','«➕ یک ملک دیگر هم اضافه کن» را بزنید.','آخر سر «انتشار همه» را بزنید.']],
['ملک را فروخته‌شده کنم یا حذف کنم','l','tbl',['کادر کنار هر ملک را تیک بزنید.','«معامله شد»، «رزرو شد» یا «حذف انتخاب‌شده‌ها» را بزنید.']],
['شماره‌های تماس سایت را عوض کنم','s','phones',['هر خط یک تماس است، مثل «آقای رضایی: ۰۹۱۵۱۲۳۴۵۶۷».','خط را اضافه یا پاک کنید و ذخیره کنید.','مشتری این شماره‌ها را با «درخواست بازدید» می‌بیند.']],
['به دستیار سؤال یاد بدهم','a','faqform',['دسته را انتخاب کنید.','سؤال و پاسخ را بنویسید و ذخیره کنید.']],
['فایل‌های ربات را تأیید کنم','i','nav-i',['ربات هر ۶ ساعت فقط از سایت‌هایی که اجازه داده‌اند فایل می‌آورد.','هر فایل را ببینید و «انتشار» یا «رد» را بزنید.','«منتظر اجازه» یعنی آن سایت هنوز موافقت نکرده است.']],
['تغییرم کی روی سایت می‌آید؟','l','tbl',['معمولاً حدود ۲۰ تا ۴۰ ثانیه.','اگر ندیدید، صفحه‌ی سایت را تازه کنید.']]];
const helpMenu=()=>'<b>چطور…؟</b>'+HELP.map((h,i)=>`<details><summary>${h[0]}</summary><ol>${h[3].map(x=>'<li>'+x+'</li>').join('')}</ol><button type="button" class="bt s" data-a="hs" data-i="${i}">نشانم بده</button></details>`).join('')+'<button class="bt g s" data-a="th">راهنمای همین صفحه</button> <button class="bt g s" data-a="tg">راهنمای کلی از اول</button>';
function vL(){const L=S.listings;return hd('ملک‌ها',`<button class="bt" data-a="nl" data-tour="newl">ملک جدید</button>`)+qbox()+importBox()+(L.length?`<div class="tw" data-tour="tbl"><table>${L.map(l=>{const m=miss(l);return `<tr><td class="th">${(l.img||[])[0]?`<img src="${E(l.img[0])}" alt="">`:'<i></i>'}</td><td><b>${E(l.t)}</b>${l.demo?' <small class="mu">(نمونه)</small>':''}<div class="mu sm">${E(TY[l.ty]||'')}${l.ty?'، ':''}${E(l.h)}${m.length?` | <span class="wn">کم دارد: ${m.join('، ')}</span>`:''}</div></td><td>${l.d=='rent'?'رهن و اجاره':'خرید و فروش'}<div class="mu sm">${ST[l.st||'active']}</div></td><td>${prl(l)}</td><td class="ac"><button class="bt g s" data-a="el" data-i="${E(l.id)}">ویرایش</button> <button class="bt d s" data-a="dl" data-i="${E(l.id)}">حذف</button></td></tr>`}).join('')}</table></div>`:`<p class="mu" data-tour="tbl">هنوز ملکی ثبت نشده. با «ملک جدید» شروع کنید.</p>`)}
function vE(){const l=ed||{},n=(k,t,x='')=>lb(t,`<input name="${k}" type="number" min="0" value="${l[k]||''}" ${x}>`),ck=(k,t)=>`<label class="ck"><input type="checkbox" name="${k}" ${l[k]?'checked':''}> ${t}</label>`;
return hd(l.id?'ویرایش ملک':'ملک جدید',`<button class="bt g" data-a="bk">بازگشت به فهرست</button>`)+qbox()+`<form id="lfm" class="ed"><datalist id="nkz">${window.NK_HOODS.map(h=>`<option value="${h}">`).join('')}</datalist><div>
<section class="fs" data-tour="basic"><h3>مشخصات اصلی</h3><div class="fg">${lb('عنوان آگهی',`<input name="t" value="${E(l.t)}" required placeholder="مثلاً آپارتمان دو‌خوابه نوساز">`)}${lb('نوع ملک',`<select name="ty">${opt(TY,l.ty||'apartment')}</select>`)}${lb('نوع معامله',`<select name="d">${opt({sale:'خرید و فروش',rent:'رهن و اجاره'},l.d||'sale')}</select>`)}${lb('وضعیت',`<select name="st">${opt(ST,l.st||'active')}</select>`)}</div></section>
<section class="fs" data-tour="price"><h3>قیمت</h3><div class="fg">${n('p','قیمت یا ودیعه (میلیون تومان)','required')}${n('r','اجاره‌ی ماهانه (میلیون تومان)')}${ck('ng','قابل مذاکره')}</div></section>
<section class="fs" data-tour="facts"><h3>مشخصات ساختمان</h3><div class="fg">${n('a','متراژ')}${n('b','تعداد خواب')}${n('ba','تعداد سرویس بهداشتی')}${n('pk','تعداد پارکینگ')}${n('fl','طبقه')}${n('fs','تعداد کل طبقات')}${n('yr','سال ساخت (شمسی)','min="1300" max="1500"')}${lb('جهت',`<select name="dr">${opt(DR,l.dr,'نامشخص')}</select>`)}${lb('نوع سند',`<select name="dc">${opt(DC,l.dc,'نامشخص')}</select>`)}${ck('sr','انباری دارد')}${ck('el','آسانسور دارد')}</div>
<div class="am">${Object.entries(AM).map(([k,t])=>`<label class="ck"><input type="checkbox" name="am" value="${k}" ${(l.am||[]).includes(k)?'checked':''}> ${t}</label>`).join('')}</div></section>
<section class="fs"><h3>موقعیت و توضیحات</h3><div class="fg">${lb('محله یا موقعیت',`<input name="h" list="nkz" autocomplete="off" value="${E(l.h)}" required placeholder="مثلاً بلوار معلم">`)}${lb('آدرس تقریبی',`<input name="ad" value="${E(l.ad)}">`)}</div>${lb('توضیحات',`<textarea name="s" rows="4" placeholder="از نور، همسایه‌ها، فاصله تا مدرسه و بازار بنویسید">${E(l.s)}</textarea>`)}</section>
<section class="fs" data-tour="media"><h3>عکس‌ها</h3><p class="mu">اولین عکس «شاخص» است و روی کارت ملک در سایت دیده می‌شود. تا ۱۲ عکس.</p><div id="mg" class="mg"></div><label class="bt g s">افزودن عکس<input id="im" type="file" accept="image/*" multiple hidden></label></section>
<section class="fs" data-tour="plan"><h3>پلان ساختمان</h3><div id="pg" class="mg"></div><label class="bt g s">انتخاب تصویر پلان<input id="ip" type="file" accept="image/*" hidden></label></section>
<section class="fs" data-tour="video"><h3>ویدیو و تور مجازی</h3><div id="vg"></div>${lb('لینک تور مجازی یا ویدیوی آپارات (اختیاری، فقط https)',`<input name="tr" type="url" value="${E(l.tr)}" placeholder="https://">`)}</section>
<div class="sv2" data-tour="save" style="flex-wrap:wrap"><button class="bt">${Q.length&&!l.id?'انتشار همه ('+fa(Q.length+1)+' ملک)':'ذخیره و انتشار در سایت'}</button>${MODE=='gh'&&!l.id?'<button type="button" class="bt" data-a="qa">➕ یک ملک دیگر هم اضافه کن</button>':''}<button type="button" class="bt g" data-a="bk">انصراف</button></div></div>
<div class="pvw" data-tour="preview"><h3>پیش‌نمایش روی سایت</h3><div id="pv"></div><p class="mu sm" style="margin-top:8px">با تغییر فرم، همین کارت زنده عوض می‌شود.</p></div></form>`}
function media(){const mg=$('#mg');if(!mg)return;
mg.innerHTML=M.imgs.map((x,i)=>`<div class="mt"><img src="${E(x.tmp||x)}" alt="">${i==0?'<b class="cv">شاخص</b>':''}<div class="mb"><button type="button" data-a="mv" data-i="${i}" data-d="-1" aria-label="یک جا جلوتر">→</button><button type="button" data-a="mv" data-i="${i}" data-d="1" aria-label="یک جا عقب‌تر">←</button><button type="button" data-a="ri" data-i="${i}" aria-label="حذف عکس">×</button></div></div>`).join('')||'<p class="mu">هنوز عکسی نیست.</p>';
$('#pg').innerHTML=M.plan?`<div class="mt"><img src="${E(M.plan.tmp||M.plan)}" alt="پلان"><div class="mb"><button type="button" data-a="rp" aria-label="حذف پلان">×</button></div></div>`:'<p class="mu">پلان اضافه نشده.</p>';
const mb=S.cfg&&S.cfg.maxVideoMB||40,v=M.vid;
const vk=MODE+'|'+(v&&v.file?v.file.name+v.file.size:(v||''));if($('#vg').dataset.k!==vk){$('#vg').dataset.k=vk;$('#vg').innerHTML=MODE=='local'?'<p class="mu">بارگذاری ویدیو فقط وقتی ربات روی سرور باشد فعال است.</p>':v&&v.file?`<p>${E(v.file.name)} (${fa((v.file.size/1048576).toFixed(1))} مگابایت)؛ بعد از «ذخیره» بارگذاری می‌شود.</p><button type="button" class="bt d s" data-a="rv">حذف ویدیو</button>`:v?`<video class="vp" controls preload="metadata" src="${E(v)}"></video><button type="button" class="bt d s" data-a="rv">حذف ویدیو</button>`:`<p class="mu">ویدیوی MP4 یا WebM تا ${fa(mb)} مگابایت. ویدیوی کوتاه از داخل ملک بهتر است.</p><label class="bt g s">انتخاب ویدیو<input id="iv" type="file" accept="video/mp4,video/webm" hidden></label>`;}pvUpdate()}
function pvUpdate(){const f=$('#lfm'),b=$('#pv');if(!f||!b)return;const v=Object.fromEntries(new FormData(f)),im=M.imgs[0],price=v.d=='rent'?'ودیعه '+pr(+v.p||0)+(+v.r?' + '+pr(+v.r):''):pr(+v.p||0);
b.innerHTML=`<div class="pc"><div class="ph">${im?`<img src="${E(im.tmp||im)}" alt="">`:''}${v.st&&v.st!='active'?`<b>${ST[v.st]}</b>`:''}</div><div class="pt"><h4>${E(v.t||'عنوان ملک')}</h4><small>${E(v.h||'محله')} | ${fa(+v.a||0)} متر | ${fa(+v.b||0)} خواب</small><div class="pp">${price}</div></div></div>`}
function vA(){return hd('دستیار سایت')+`<p class="mu">دستیار فقط با سؤال‌هایی که شما یاد می‌دهید جواب می‌دهد و چیزی از خودش نمی‌سازد.</p>
<section class="fs" data-tour="faqform"><h3>${ed&&ed.id?'ویرایش سؤال':'سؤال آماده'}</h3><form id="ffm">${lb('دسته',`<select name="c">${['دفتر','خرید','فروش','رهن و اجاره','قرارداد و سند','کمیسیون و هزینه','کار با سایت','سایر'].map(c=>`<option ${c==((ed&&ed.c)||'سایر')?'selected':''}>${c}</option>`).join('')}</select>`)}${lb('چند شکل از همان سؤال، هر کدام در یک خط',`<textarea name="q" rows="4" required>${E(((ed&&ed.q)||[]).join('\n'))}</textarea>`)}${lb('پاسخ دستیار',`<textarea name="a" rows="3" required>${E(ed&&ed.a)}</textarea>`)}<div><button class="bt">ذخیره</button> ${ed?'<button type="button" class="bt g" data-a="cx">انصراف</button>':''}</div></form></section>
${MODE=='server'?`<section class="fs" data-tour="unans"><h3>سؤال‌هایی که دستیار جواب نداد (${fa(S.unanswered.length)})</h3>${S.unanswered.map(x=>`<div class="ro"><div>${E(x.q)} <span class="mu sm">(${fa(x.n)} بار)</span></div><button class="bt g s" data-a="uq" data-i="${x.id}">تبدیل به سؤال آماده</button><button class="bt d s" data-a="ud" data-i="${x.id}">حذف</button></div>`).join('')||'<p class="mu">موردی نیست.</p>'}</section>`:''}
<h2>سؤال‌های آماده (${fa(S.faq.length)})</h2>${S.faq.map(x=>`<div class="li"><b>${E(x.q[0])}</b><p class="mu">${E(x.a)}</p><button class="bt g s" data-a="ef" data-i="${E(x.id)}">ویرایش</button> <button class="bt d s" data-a="df" data-i="${E(x.id)}">حذف</button></div>`).join('')}`}
function vS(){const s=S.settings;return hd('تنظیمات دستیار و سایت')+`<form id="sfm"><section class="fs" data-tour="phones"><h3>شماره‌های تماس مشاوران</h3>${lb('هر خط یک تماس؛ برای کم و زیاد کردن، خط را اضافه یا پاک کنید',`<textarea name="phones" rows="5" maxlength="600" placeholder="آقای رضایی: 09151234567">${E(s.phones||'')}</textarea>`)}</section><section class="fs" data-tour="bot"><h3>دستیار</h3><div class="fg">${lb('نام دستیار',`<input name="botName" value="${E(s.botName)}">`)}</div>${lb('پیام خوش‌آمدگویی',`<textarea name="welcome" rows="3">${E(s.welcome)}</textarea>`)}${lb('پیام وقتی پاسخ را نمی‌داند',`<textarea name="fallback" rows="3">${E(s.fallback)}</textarea>`)}</section>
<section class="fs" data-tour="contact"><h3>راه‌های ارتباطی</h3><div class="fg">${lb('شماره تماس',`<input name="phone" value="${E(s.phone)}" inputmode="tel">`)}${lb('واتساپ (با کد کشور، بدون +)',`<input name="wa" value="${E(s.wa)}" inputmode="numeric">`)}${lb('آیدی تلگرام (بدون @)',`<input name="tg" value="${E(s.tg)}">`)}</div></section><button class="bt">ذخیره</button></form>`}
const vD=()=>hd('درخواست‌های مشتری ('+fa(S.leads.length)+')')+`<div data-tour="leads">${S.leads.map(x=>`<div class="li"><b>${E(x.n)}</b> | <span dir="ltr">${E(x.p)}</span> <span class="mu sm">${new Date(x.at).toLocaleString('fa-IR')}</span><p class="mu">${E(x.t)}</p><button class="bt d s" data-a="dd" data-i="${x.id}">حذف</button></div>`).join('')||'<p class="mu">هنوز درخواستی نیست.</p>'}</div>`;
const vU=()=>hd('کاربران')+`<section class="fs" data-tour="users"><h3>ساخت کاربر یا تغییر رمز</h3><p class="mu">اگر نام کاربری از قبل باشد، رمز و نقش او عوض می‌شود و ورود دومرحله‌ی او دوباره ساخته می‌شود. رمز را فقط خودتان به او بدهید و او باید همان لحظه‌ی اول عوضش کند. ویرایشگر فقط ملک‌ها و سؤالات را مدیریت می‌کند.</p>
<form id="ufm" class="fg"><input name="u" placeholder="نام کاربری (حروف کوچک انگلیسی)" required pattern="[a-z][a-z0-9_.]{3,19}" autocapitalize="none"><input name="p" type="password" placeholder="رمز (حداقل ۱۵ نویسه)" minlength="15" required autocomplete="new-password"><select name="role"><option value="editor">ویرایشگر</option><option value="admin">مدیر</option></select>${PT}<button class="bt">ذخیره</button></form></section>
${S.users.map(x=>`<div class="li">${E(x.u)} <span class="mu sm">(${x.role=='admin'?'مدیر':'ویرایشگر'}، ${x.tfa?'ورود دومرحله‌ای فعال':'هنوز ورود دومرحله‌ای نساخته'})</span> ${x.u==S.me.u?'':`<button class="bt d s" data-a="du" data-i="${E(x.u)}">حذف</button>`}</div>`).join('')}`;
const vM=()=>hd('حساب من ('+E(S.me.u)+')')+`<section class="fs" data-tour="acct"><p class="mu">رمز جدید باید حداقل ۱۵ نویسه باشد و شامل نام کاربری یا کلمات رایج نباشد. با عوض‌کردن رمز، نشست‌های دیگر شما بسته می‌شود.</p><form id="pfm" class="fg"><input name="cur" type="password" placeholder="رمز فعلی" autocomplete="current-password" required><input name="nw" type="password" placeholder="رمز جدید" minlength="15" autocomplete="new-password" required>${PT}<button class="bt">عوض‌کردن رمز</button></form></section>`;
const vG=()=>hd('گزارش امنیتی (۱۰۰ رویداد آخر)')+`<div data-tour="audit">${S.audit.map(x=>`<div class="li sm"><span class="mu">${new Date(x.t).toLocaleString('fa-IR')}</span> | <b>${E(x.u)}</b> | ${E(x.a)} ${E(x.d)} <span dir="ltr" class="mu">${E(x.ip)}</span></div>`).join('')||'<p class="mu">رویدادی نیست.</p>'}</div>`;
// ---------- ملک‌های پیشنهادی و متن آگهی ----------
/*AD-START*/
const AD_HOODS=[...window.NK_HOODS].sort((a,b)=>b.length-a.length);
function adNorm(raw){let t=String(raw).replace(/[۰-۹]/g,c=>c.charCodeAt(0)-1776).replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632).replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[\u200c\u200f\u200e]/g,' ').replace(/[*_~•]+/g,' ').replace(/ملیارد/g,'میلیارد').replace(/ملیون/g,'میلیون').replace(/(\d)[,٬](?=\d{3})/g,'$1').replace(/(\d)\.(?=\d{3}\.\d{3})/g,'$1').replace(/(\d{1,3})\.(\d{3})\.(?=000)/g,'$1$2').replace(/(\d)[/٫](?=\d(?!\d\d))/g,'$1.');
const W={یک:1,دو:2,سه:3,چهار:4,پنج:5,شش:6,شیش:6,هفت:7,هشت:8,نه:9,ده:10,یازده:11,دوازده:12,پانزده:15,بیست:20,سی:30,چهل:40,پنجاه:50,شصت:60,هفتاد:70,هشتاد:80,نود:90,صد:100,یکصد:100,دویست:200,سیصد:300,چهارصد:400,پانصد:500,پونصد:500,ششصد:600,هفتصد:700,هشتصد:800,نهصد:900,نیم:.5},w=Object.keys(W).sort((a,b)=>b.length-a.length).join('|');
t=t.replace(new RegExp(`(?<![^\\s،:(])(?:${w})(?: و (?:${w}))*(?=\\s*(?:میلیارد|میلیون|متر|خواب|سال|تومن|تومان|هزار))`,'g'),m=>m.split(' و ').reduce((s,x)=>s+W[x],0));
return t.replace(/(\d+) و نیم/g,(m,a)=>+a+.5).replace(/(?<![^\s])نیم(?= میلیارد)/g,'0.5').replace(/تک\s*خواب/g,'1 خواب')}
const AD_PHONE=/(?:(?:\+|00)?98[\s-]?|0)(?:9\d{2}|51)(?:[\s-]?\d){7,8}/g;
function parseAd(raw){const t=adNorm(raw).replace(AD_PHONE,' '),mt=t.replace(/[\u0621-\u06cc]+رهن[\u0621-\u06cc]*|رهن[\u0621-\u06cc]+/g,w=>'-'.repeat(w.length)); // «فرهنگ» رهن نیست
const has=w=>new RegExp(w).test(t)&&!new RegExp(`(?:بدون|فاقد)\\s*(?:${w})|(?:${w})\\s*(?:ندارد|نداره)`).test(t),num=r=>{const m=t.match(r);return m?+m[1]:0};
const ty=/ویلا|خانه حیاط دار|دربستی ویلایی/.test(t)?'villa':/مغازه|تجاری|دکان/.test(t)?'shop':/دفتر کار|اداری|مطب/.test(t)?'office':/آپارتمان|اپارتمان|واحد|سوئیت|سویت/.test(t)?'apartment':/(?<!زیر ?)زمین|کلنگی/.test(t)?'land':'apartment';
const rent=/رهن|ودیعه|کرایه|ماهانه|ماهی(?!ت)|اجاره(?!\s*دار)|پیش(?!\s*فروش)\s*\d/.test(mt)&&!(/فروشی|برای فروش|جهت فروش/.test(mt)&&!/رهن|ودیعه/.test(mt));
let a=num(/(?:زیربنا|زیر بنا|بنا(?:ی)?|متراژ)\s*:?\s*(\d{2,5})/)||num(/(\d{2,5})\s*متر(?:ی)?\s*(?:زیربنا|زیر بنا|بنا)/);
if(ty=='land')a=num(/(\d{2,6})\s*متر/)||a;a=a||num(/(\d{2,5})\s*(?:متر(?!و| بر| طول| تا | فاصله| عرض)|مترمربع)/);
const b=num(/(\d)\s*(?:خوابه|خواب|اتاق)/)||num(/(?:تعداد )?(?:اتاق )?خواب\s*:\s*(\d)/);
const ORD={اول:1,دوم:2,سوم:3,چهارم:4,پنجم:5,ششم:6,هفتم:7,هشتم:8,نهم:9,دهم:10},fm=t.match(/طبقه(?: ی)?\s*:?\s*(\d{1,2}|اول|دوم|سوم|چهارم|پنجم|ششم|هفتم|هشتم|نهم|دهم)/)||t.match(/(\d{1,2}|اول|دوم|سوم|چهارم|پنجم)\s+طبقه(?! )/),fl=fm?+fm[1]||ORD[fm[1]]||0:0;
let yr=num(/(?:سال ساخت|ساخت سال|ساخت)\s*:?\s*(1[34]\d\d)/),m;if(!yr&&(m=t.match(/(?:سال ساخت|ساخت سال|ساخت)\s*:?\s*([789]\d)(?!\d)/)))yr=1300+ +m[1];if(!yr&&(m=t.match(/(\d{1,2})\s*سال(?:ه)?\s*(?:ساخت|ساز)/)))yr=1405-+m[1];
// ---------- مبلغ‌ها ----------
const KEY=/رهن|ودیعه|پیش|اجاره|کرایه|ماهانه|ماهیانه|ماهی|قیمت|فروش|مبلغ|(?<!\d\s?)متری/g,AMT=/(\d+(?:\.\d+)?)\s*(?:(میلیارد)(?:\s*و\s*(\d+(?:\.\d+)?)\s*(?:میلیون)?(?![\d.]|\s*(?:متر|خواب|میلیارد)))?|(میلیون|هزار))?\s*(تومان|تومن)?/g,list=[];
for(const x of mt.matchAll(AMT)){const before=mt.slice(Math.max(0,x.index-22),x.index),after=mt.slice(x.index+x[0].length,x.index+x[0].length+14),unit=x[2]||x[4]||x[5];
if(/^\s*(?:متر|خواب|طبقه|واحد|سال|اتاق|کله)/.test(after)||/(?:طبقه|کد|سال|ساخت|پلاک|متراژ|خواب\s*:)\s*:?\s*$/.test(before))continue;
if(!unit&&!(+x[1]>=1e6)&&!/(?:رهن|ودیعه|پیش|اجاره|کرایه|ماهانه|ماهی|قیمت|فروش|مبلغ|کامل)[^\d\n]{0,10}$/.test(before)&&!(list.length&&/^\s*(?:و|\/|-)\s*$/.test(mt.slice(list.at(-1).end,x.index)))&&!/^\s*(?:رهن|اجاره|ودیعه|پیش)/.test(after))continue;
list.push({x,i:x.index,end:x.index+x[0].length,after})}
const role=k=>/رهن|ودیعه|پیش/.test(k)?'p':/اجاره|کرایه|ماه/.test(k)?'r':k=='متری'?'m':'s';
let queue=[],suffix=list.length&&!/رهن|ودیعه|پیش/.test(mt.slice(Math.max(0,list[0].i-22),list[0].i))&&/^\s*(?:تومان|تومن)?\s*(?:رهن|ودیعه|پیش)/.test(list[0].after);const got={};
list.forEach((c,n)=>{const seg=mt.slice(n?list[n-1].end:Math.max(0,c.i-30),c.i),keys=(seg.match(KEY)||[]).map(role),ahead=(c.after.match(/^\s*(?:تومان|تومن)?\s*(رهن|ودیعه|پیش|اجاره|کرایه)/)||[])[1];let k;
if(suffix&&ahead)k=role(ahead);else if(keys.includes('p')&&keys.includes('r')){k='p';queue=['r']}else if(keys.length)k=keys.at(-1);else if(queue.length)k=queue.shift();else if(ahead)k=role(ahead);else k=rent?(got.p==null?'p':'r'):'s';
if(!rent&&(k=='p'||k=='r'))k='s';const[,v,bn,extra,mu]=c.x,u=bn||mu;let val=+v;if(u=='میلیارد')val=val*1000+(+extra||0);else if(u=='هزار')val/=1000;else if(val>=1e5)val/=1e6;else if(!u&&!rent&&k=='s'&&val<100)val*=1000;
if(got[k]==null)got[k]=Math.round(val*10)/10});
let p=rent?got.p??got.s??0:got.s??got.p??0;const r=rent&&!(/رهن کامل/.test(mt)&&got.r==null)?got.r??0:0;if(!rent&&!p&&got.m&&a)p=got.m*a;
// ---------- محله ----------
let h='';for(const n of AD_HOODS){const q=t.match(new RegExp((window.NK_COMMON.has(n)?'(?:محله|منطقه|سمت|شهرک)\\s*:?\\s*':'(?<![\\u0621-\\u06cc])')+n.replace(/آ/g,'[آا]').replace(/ /g,' ?')+'(?![\\u0621-\\u06cc])'+'(?:\\s*(\\d{1,3})(?!\\d|\\s*(?:متر|خواب|میلیارد|میلیون|سال)))?'));if(q){h=n+(q[1]?' '+q[1]:'');break}}
if(!h)h=((t.match(/(?:محله|منطقه)\s*:?\s*([^\n،,.\-|]{2,25})/)||t.match(/((?:بلوار|خیابان|شهرک)\s+[^\n،,.\-|]{2,20})/)||[])[1]||'').trim();
const TN={apartment:'آپارتمان',villa:'ویلا',shop:'مغازه',office:'دفتر کار',land:'زمین'};
return{t:[TN[ty],a?a+' متری':'',b?b+' خوابه':'',h?'در '+h:''].filter(Boolean).join(' '),d:rent?'rent':'sale',ty,p,r,a,b,fl,yr,h,
el:has('آسانسور|اسانسور|آسانسر'),sr:has('انباری'),pk:has('پارکینگ|پارکنگ')?1:0,ng:has('توافقی|قابل مذاکره|جای تخفیف|تخفیف پای'),
am:[['balcony','بالکن'],['terrace','تراس'],['yard','حیاط'],['lobby','لابی'],['intercom','آیفون|ایفون'],['cabinet','کابینت'],['security','نگهبان|سرایدار'],['pool','استخر'],['gym','باشگاه|سالن ورزش'],['remote','ریموت']].filter(x=>has(x[1])).map(x=>x[0]),
dc:/تک ?برگ|سند شش ?دانگ/.test(t)?'single':/قولنامه/.test(t)?'agreement':/تعاونی/.test(t)?'cooperative':'',dr:(t.match(/(?:جهت|موقعیت|ملک|واحد|نما)\s*:?\s*(شمالی|جنوبی|شرقی|غربی)/)||[])[1]?{شمالی:'north',جنوبی:'south',شرقی:'east',غربی:'west'}[t.match(/(?:جهت|موقعیت|ملک|واحد|نما)\s*:?\s*(شمالی|جنوبی|شرقی|غربی)/)[1]]:'',
s:String(raw).replace(/[۰-۹0-9+][۰-۹0-9\s-]{8,}[۰-۹0-9]/g,x=>new RegExp(AD_PHONE.source).test(adNorm(x))?'':x).replace(/(?:تلفن|تماس|شماره|موبایل)\s*(?:تماس)?\s*[:：]?\s*$/gm,'').trim().slice(0,1500),
other:!/مشهد/.test(t)&&/تهران|اصفهان|شیراز|تبریز|کرج|نیشابور/.test(t)}}
/*AD-END*/
const rep=()=>{const R0=S.rep;if(!R0)return'<section class="fs"><h3>گزارش ربات</h3><p>ربات هنوز هیچ‌وقت اجرا نشده است.</p></section>';
const h=Math.floor((Date.now()/1000-R0.time)/3600),bad=R0.sources.filter(x=>x.problem).length;
const head=h>8?'⚠️ ربات مدتی است کار نکرده. به سازنده‌ی سایت خبر دهید.':!R0.sources.length?'هنوز هیچ سایتی به ربات معرفی نشده است.':bad?'⚠️ بعضی سایت‌ها مشکل داشتند.':'✅ همه چیز خوب کار کرد.';
return`<section class="fs"><h3>گزارش ربات</h3><p><b>${head}</b></p><p class="mu">آخرین بار: ${h<1?'کمتر از یک ساعت پیش':fa(h)+' ساعت پیش'} | ${R0.test?'این فقط یک آزمایش بود و ملکی اضافه نشد.':fa(R0.added)+' ملک تازه برای بررسی شما آمد.'}</p>${R0.sources.map(x=>`<p><b>${x.problem?'❌':'✅'} ${E(x.name)}</b>: ${x.problem?E(x.problem):x.found?fa(x.found)+' ملک خوانده شد.':'ملک تازه‌ای نبود.'}${x.other_city?' ('+fa(x.other_city)+' آگهی خارج از مشهد کنار گذاشته شد.)':''}</p>${x.sample.map(a=>`<p class="mu">نمونه: ${E(a.t)} | محله: ${E(a.h)} | قیمت یا ودیعه: ${fa(a.p)} م | اجاره: ${fa(a.r)} م | ${fa(a.a)} متر | ${fa(a.b)} خواب | ${fa(a.photos)} عکس</p>`).join('')}`).join('')}</section>`};
const fp=x=>[x.d,x.ty,x.p,x.r,x.a].join('|'),twin=x=>x.a&&x.p&&(S.listings||[]).concat(S.sug||[]).some(y=>y!==x&&y.id!==x.id&&fp(y)==fp(x));
const vI=()=>hd('ملک‌های پیشنهادی (آزمایشی)')+rep()+(S.office?`<section class="fs"><h3>دفتر کار ربات‌ها</h3>${S.office.staff.map(x=>`<p>${x[1]?'✅':'⚠️'} <b>${E(x[0])}</b>: ${E(x[2])}</p>`).join('')}</section>`:'')+`<section class="fs"><h3>ساخت ملک از متن آگهی</h3><p class="mu">متن آگهی‌ای را که اجازه‌ی انتشارش را دارید بچسبانید. فرم پر می‌شود؛ پیش از ذخیره بررسی کنید و عکس‌ها را اضافه کنید.</p><textarea id="ad" rows="6" aria-label="متن آگهی"></textarea><button class="bt" data-a="pa" style="margin-top:8px">پر کردن فرم</button></section>
<h2>پیدا‌شده توسط ربات (${fa((S.sug||[]).length)})</h2>${(S.sug||[]).length?'<p><button class="bt g s" data-a="all">انتخاب همه</button> <button class="bt s" data-a="bp">انتشار انتخاب‌شده‌ها</button> <button class="bt d s" data-a="bx">رد انتخاب‌شده‌ها</button></p>':''}${(S.sug||[]).map(x=>`<div class="li"><label><input type="checkbox" class="sk" value="${E(x.id)}"> <b>${E(x.t)}</b></label>${twin(x)?' <span class="err">شاید تکراری است</span>':''}<p class="mu">${E(TY[x.ty]||'')}، ${E(x.h)} | ${fa(x.a||0)} متر | ${prl(x)} | ${fa((x.img||[]).length)} عکس | منبع: ${E(x.src)}</p><button class="bt s" data-a="sa" data-i="${E(x.id)}">بررسی و انتشار</button> <button class="bt d s" data-a="sx" data-i="${E(x.id)}">رد</button></div>`).join('')||'<p class="mu">موردی نیست. منبع‌ها در فایل collector.json تعریف می‌شوند (docs/COLLECTOR.md).</p>'}`;
const openEd=(o,imgs)=>{tab='l';mode='edit';ed=o;M={imgs,plan:null,vid:null};render();DIRTY=true;host.scrollTo(0,0)};
// ---------- صف افزودن چندتایی و کار گروهی ----------
let Q=[];
addEventListener('beforeunload',e=>{if(Q.length){e.preventDefault();e.returnValue=''}});
const readF=f=>{const fd=new FormData(f),b={};for(const k of['t','ty','d','st','h','ad','s','tr','dr','dc','p','r','a','b','ba','pk','fl','fs','yr'])b[k]=fd.get(k)||'';for(const k of['sr','el','ng'])b[k]=fd.has(k);b.am=fd.getAll('am');return b};
const b64n=d=>d.length-d.indexOf(',')-1,size=m=>m.imgs.concat(m.plan||[]).reduce((t,x)=>t+(x.tmp?b64n(x.tmp):0),0)+(m.vid&&m.vid.file?Math.ceil(m.vid.file.size/3)*4:0);
async function upM(m,tag=''){const up=async(x,label)=>x&&x.tmp?(await api('POST','/admin/upload',{data:x.tmp,label:label+tag})).url:x,img=[],n=m.imgs.filter(x=>x.tmp).length;let k=0;
for(const x of m.imgs)img.push(await up(x,x.tmp?'عکس '+fa(++k)+' از '+fa(n):''));const pl=await up(m.plan,'پلان');let vd=m.vid;if(vd&&vd.file)vd=await upVideo(vd.file);return{img,pl:pl||'',vd:vd||''}}
const qbox=()=>Q.length?`<section class="fs" id="qbox"><h3>صف انتشار: ${fa(Q.length)} ملک (هنوز منتشر نشده)</h3><p class="mu">برای گذاشتن عکس «ویرایش» را بزنید. وقتی آماده بود «انتشار» را بزنید.</p>${Q.map((q,i)=>`<p>${fa(i+1)}. <b>${E(q.b.t)}</b> <span class="mu">${E(q.b.h)}</span> <button type="button" class="bt g s" data-a="qe" data-i="${i}">ویرایش</button> <button type="button" class="bt d s" data-a="qd" data-i="${i}">برداشتن</button></p>`).join('')}<button type="button" class="bt" data-a="qp">انتشار همین ${fa(Q.length)} ملک</button></section>`:'';
function addQ(){const f=R.querySelector('#lfm');if(!f.reportValidity())return false;if(Q.length>=19){toast('هر بار حداکثر ۲۰ ملک. اول صف را منتشر کنید.',1);return false}Q.push({b:readF(f),m:M});ed=null;M=newM();render();host.scrollTo(0,0);return true}
function pubQ(items){const ids=[];return run(async()=>{PG.total=items.reduce((t,q)=>t+size(q.m),0);const ops=[];
for(const[i,q]of items.entries()){const media=await upM(q.m,' (ملک '+fa(i+1)+')');q.id=q.id||hex(6);ids.push(q.id);ops.push({op:'listing.save',d:{...q.b,...media,img:media.img.map(u=>u.replace(/^\//,'')),id:q.id}})}
const r=await api('POST','/admin/batch',{ops});mode='list';ed=null;M=newM();return r},fa(items.length)+' ملک ثبت شد',p=>{Q=[];return ids.every(i=>p.listings.some(l=>l.id==i))})}
function bulk(ops,msg,chk){return run(()=>api('POST','/admin/batch',{ops}),msg,chk)}
function bulkUI(){const rows=[...R.querySelectorAll('[data-a=dl],[data-a=df]')];if(!rows.length)return;
for(const x of rows){const c=document.createElement('input');c.type='checkbox';c.dataset.ck=x.dataset.i;c.dataset.k=x.dataset.a=='dl'?'listing':'faq';c.setAttribute('aria-label','انتخاب');c.style.cssText='width:22px;height:22px;margin-inline-end:8px;vertical-align:middle';const tr=x.closest('tr');(tr?tr.cells[0]:x.parentNode).prepend(c)}R.querySelector('#mn').style.minWidth='0';
const bar=document.createElement('div');bar.id='bulk';bar.style.cssText='display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:12px';
bar.innerHTML='<label class="ck"><input type="checkbox" data-all> انتخاب همه</label><b data-n></b><button type="button" class="bt d s" data-a="bd" disabled>حذف انتخاب‌شده‌ها</button>'+(tab=='l'?[['active','فعال شد'],['reserved','رزرو شد'],['sold','معامله شد']].map(x=>`<button type="button" class="bt g s" data-a="bs" data-d="${x[0]}" disabled>${x[1]}</button>`).join(''):'');
const first=rows[0].closest('table,.tw,section,div');(first.closest('.tw')||first).before(bar)}
const picked=()=>[...R.querySelectorAll('[data-ck]:checked')];
function render(){const adm=S.me.role=='admin',loc=MODE=='local',lim=MODE!='server';
$('#me').textContent=S.me.u;$('#lo').style.display=loc?'none':'';
$('#tb').innerHTML=TABS.filter(t=>(!t[2]||adm)&&!(lim&&'dumg'.includes(t[0]))).map(t=>`<button class="nv${t[0]==tab?' on':''}" data-t="${t[0]}" data-tour="nav-${t[0]}">${t[1]}</button>`).join('');
$('#mn').innerHTML=(loc?BN:MODE=='gh'?BG:'')+({o:vO,l:mode=='edit'?vE:vL,a:vA,s:vS,d:vD,u:vU,m:vM,g:vG,i:vI}[tab])();
if(tab=='l'&&mode=='edit')media();if(MODE=='gh')bulkUI();$('#hb').hidden=false;setTimeout(autoTour,400)}
const go=t=>{DIRTY=BUSY;tab=t;mode='list';ed=null;M=newM();$('#hm').hidden=true;render();host.scrollTo(0,0)};
// ---------- راهنمای تعاملی (تار + فلش + توضیح) ----------
const TOURS={
o:[['nav','منوی بخش‌ها','همه‌ی کارهای پنل از این منو شروع می‌شود: ملک‌ها، دستیار، درخواست‌های مشتری و تنظیمات.'],['nav-l','ملک‌ها','اینجا ملک‌های سایت را با عکس، پلان و ویدیو اضافه، ویرایش یا حذف می‌کنید.'],['nav-a','دستیار سایت','سؤال‌های آماده‌ی دستیار را اینجا می‌نویسید. هر چه بیشتر، دستیار دقیق‌تر جواب می‌دهد.'],['nav-d','درخواست‌ها','وقتی مشتری فرم مشاوره یا بازدید را پر کند، اینجا می‌آید.'],['check','شروع کار','ربات خودش می‌بیند چه کارهایی مانده. هر مورد را که «برو» بزنید به بخشش می‌رسید.'],['help','دکمه‌ی راهنما','هر وقت خواستید، این دکمه توضیح همین صفحه را دوباره نشان می‌دهد.']],
l:[['newl','ملک جدید','با این دکمه ملک تازه می‌سازید.'],['tbl','فهرست ملک‌ها','هر ردیف یک ملک است. زیر نام، آنچه هنوز کم دارد نوشته شده تا کامل‌ترش کنید.']],
e:[['basic','مشخصات اصلی','عنوان، نوع ملک، نوع معامله و وضعیت. اگر ملک رزرو یا معامله شد، فقط وضعیتش را عوض کنید.'],['price','قیمت','برای خرید، قیمت و برای رهن و اجاره، ودیعه و اجاره‌ی ماهانه را به میلیون تومان بنویسید.'],['facts','مشخصات ساختمان','هر چه بیشتر پر شود، مشتری سؤال کمتری دارد. تیک امکانات هم همین‌جاست.'],['media','عکس‌ها','اولین عکس روی کارت ملک دیده می‌شود. با دکمه‌های کنار هر عکس، ترتیب را عوض یا حذفش کنید.'],['plan','پلان','تصویر پلان ساختمان را اینجا بگذارید تا در صفحه‌ی ملک نشان داده شود.'],['video','ویدیو و تور','ویدیوی کوتاه را بارگذاری کنید یا لینک تور مجازی و ویدیوی آپارات بدهید.'],['preview','پیش‌نمایش زنده','همین‌جا می‌بینید ملک روی سایت چطور دیده می‌شود.'],['save','ذخیره و انتشار','ربات فرمان را اجرا می‌کند و پنل تأیید می‌کند که تغییر در سایت قرار گرفته.']],
a:[['faqform','سؤال آماده','یک سؤال را به چند شکل بنویسید (هر کدام در یک خط) و پاسخش را بدهید.'],['unans','سؤال‌های بی‌پاسخ','هر سؤالی که دستیار نتوانست جواب بدهد اینجا جمع می‌شود. با یک کلیک تبدیلش کنید به سؤال آماده.']],
s:[['bot','دستیار','نام دستیار و پیام‌هایش را اینجا عوض می‌کنید.'],['contact','راه‌های ارتباطی','شماره تماس، واتساپ و تلگرام روی سایت و دکمه‌ها استفاده می‌شود.']],
d:[['leads','درخواست‌های مشتری','هر درخواستی که از سایت ثبت شود اینجا می‌آید.']],u:[['users','کاربران','برای هر کارمند حساب جدا بسازید. ویرایشگر فقط ملک‌ها و سؤالات را می‌بیند.']],m:[['acct','حساب من','رمزتان را اینجا عوض کنید.']],g:[['audit','گزارش امنیتی','هر ورود و تغییر در این فهرست ثبت می‌شود.']]};
const SEEN=()=>{try{return JSON.parse(localStorage.getItem('nk_tour')||'{}')}catch(e){return{}}};
const mark=k=>{const s=SEEN();s[k]=1;try{localStorage.setItem('nk_tour',JSON.stringify(s))}catch(e){}};
const tkey=()=>tab=='l'&&mode=='edit'?'e':tab;
function autoTour(){if(T||$('#app').hidden)return;const k=tkey(),s=SEEN();if(s.all||s[k]||!TOURS[k])return;startTour(k)}
function startTour(k){const steps=(TOURS[k]||[]).filter(s=>$('[data-tour="'+s[0]+'"]'));if(!steps.length)return;T={k,i:0,steps};mark(k);$('#hm').hidden=true;$('#tr').hidden=false;
$('#tr').innerHTML='<div id="kh" class="sh"></div><div id="kr" class="rg"></div><svg id="ks" class="sv"><defs><marker id="ah" markerWidth="12" markerHeight="12" refX="9" refY="6" orient="auto"><path d="M1 1L11 6L1 11Z" fill="#e0a526"/></marker></defs><path id="kp" d="" fill="none" stroke="#e0a526" stroke-width="2.5" stroke-linecap="round" marker-end="url(#ah)"/></svg><div id="kc" class="tc" role="dialog" aria-live="polite"><div id="kt" class="tt"></div><p id="kb"></p><div class="tf"><span id="kn" class="mu"></span><span id="kk"></span></div></div>';showStep()}
function showStep(){const st=T.steps[T.i],last=T.i==T.steps.length-1;$('#kt').textContent=st[1];$('#kb').textContent=st[2];$('#kn').textContent=fa(T.i+1)+' از '+fa(T.steps.length);
$('#kk').innerHTML=(T.i==0?'<button class="bt g s" data-a="tn">دیگر نشان نده</button> ':'')+'<button class="bt g s" data-a="tk">رد کردن</button> '+(T.i?'<button class="bt g s" data-a="tp">قبلی</button> ':'')+`<button class="bt s" data-a="tx" id="kx">${last?'تمام':'بعدی'}</button>`;
const el=R.querySelector('[data-tour="'+st[0]+'"]');if(el)el.scrollIntoView({block:'center',inline:'nearest'});setTimeout(()=>{place();const b=$('#kx');if(b)b.focus()},130)}
function endTour(){T=null;const t=$('#tr');if(t){t.hidden=true;t.innerHTML=''}}
function place(){if(!T)return;const st=T.steps[T.i],el=R.querySelector('[data-tour="'+st[0]+'"]');if(!el)return;
const r=el.getBoundingClientRect(),W=innerWidth,H=innerHeight,pd=8,x=Math.max(4,r.left-pd),y=Math.max(4,r.top-pd),w=Math.min(W-4-x,r.width+2*pd),h=Math.min(H-4-y,r.height+2*pd),q=10;
const d=`M0 0H${W}V${H}H0Z M${x+q} ${y}H${x+w-q}Q${x+w} ${y} ${x+w} ${y+q}V${y+h-q}Q${x+w} ${y+h} ${x+w-q} ${y+h}H${x+q}Q${x} ${y+h} ${x} ${y+h-q}V${y+q}Q${x} ${y} ${x+q} ${y}Z`;
const sh=$('#kh');sh.style.clipPath=sh.style.webkitClipPath='path(evenodd,"'+d+'")';Object.assign($('#kr').style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'});
const c=$('#kc'),cw=c.offsetWidth,ch=c.offsetHeight,cl=(v,a,b)=>Math.max(a,Math.min(b,v));let cx,cy,sx,sy,ex,ey,ar=true;
if(H-(y+h)>ch+80){cy=y+h+64;cx=cl(x+w/2-cw/2,16,W-cw-16);sx=cl(x+w/2,cx+28,cx+cw-28);sy=cy;ex=cl(x+w/2,x+14,x+w-14);ey=y+h+6}
else if(y>ch+80){cy=y-64-ch;cx=cl(x+w/2-cw/2,16,W-cw-16);sx=cl(x+w/2,cx+28,cx+cw-28);sy=cy+ch;ex=cl(x+w/2,x+14,x+w-14);ey=y-6}
else if(x>cw+90){cx=x-70-cw;cy=cl(y+h/2-ch/2,16,H-ch-16);sx=cx+cw;sy=cy+ch/2;ex=x-6;ey=cl(y+h/2,y+14,y+h-14)}
else if(W-(x+w)>cw+90){cx=x+w+70;cy=cl(y+h/2-ch/2,16,H-ch-16);sx=cx;sy=cy+ch/2;ex=x+w+6;ey=cl(y+h/2,y+14,y+h-14)}
else{cx=(W-cw)/2;cy=H-ch-20;ar=false}
c.style.left=cx+'px';c.style.top=cy+'px';const v=Math.abs(ey-sy)>=Math.abs(ex-sx);$('#kp').setAttribute('d',ar?`M${sx} ${sy}Q${(sx+ex)/2+(v?40:0)} ${(sy+ey)/2+(v?0:40)} ${ex} ${ey}`:'')}
addEventListener('resize',place);host.addEventListener('scroll',place);
R.addEventListener('keydown',e=>{if(!T)return;if(e.key=='Escape')endTour();else if(e.key=='ArrowLeft'){e.preventDefault();step(1)}else if(e.key=='ArrowRight'){e.preventDefault();step(-1)}});
function step(d){if(!T)return;const i=T.i+d;if(i<0)return;if(i>=T.steps.length)return endTour();T.i=i;showStep()}
$('#hb').onclick=()=>{const m=$('#hm');m.hidden=!m.hidden;if(!m.hidden)m.innerHTML=helpMenu()};
// ---------- رویدادها ----------
const chkL=(p,r)=>p.listings.some(l=>l.id==r.id&&l.t==r.t&&l.p==r.p&&l.h==r.h&&JSON.stringify(l.img)==JSON.stringify(r.img)&&(l.vd||'')==(r.vd||'')&&(l.pl||'')==(r.pl||''));
R.addEventListener('keydown',()=>{if(GH)ghIdle()});
R.addEventListener('click',e=>{if(GH)ghIdle();const el=e.target.closest('[data-a],[data-t]');if(!el)return;const t=el.dataset,i=t.i,id=x=>String(x.id)==String(i);
if(t.t)return go(t.t);
switch(t.a){
case 'im':importAds();break;
case 'io':IMO=true;render();break;case 'ic':IMO=false;IMP=[''];IMM=[];render();break;
case 'ir':adM(+i).imgs.splice(+t.d,1);render();break;case 'iw':adM(+i).vid=null;render();break;
case 'ia':if(IMP.length<20){IMP.push('');render();const x=R.querySelectorAll('[data-im]');x[x.length-1].focus()}break;case 'ix':IMP.splice(+i,1);IMM.splice(+i,1);render();break;
case 'ip':{const k=+i;(navigator.clipboard?.readText()??Promise.reject()).then(v=>{putAd(k,v);render()}).catch(()=>{toast('داخل کادر انگشتتان را نگه دارید و «چسباندن» را بزنید.',1);R.querySelector('[data-im="'+k+'"]').focus()});break}
case 'hs':{const h=HELP[+i];$('#hm').hidden=true;go(h[1]);setTimeout(()=>{TOURS._h=[[h[2],h[0],h[3].join(' ')]];endTour();startTour('_h')},700);break}
case 'qa':if(addQ())toast('به صف اضافه شد؛ ملک بعدی را پر کنید ✓');break;
case 'qd':Q.splice(+i,1);render();break;
case 'qe':{const f=R.querySelector('#lfm'),q=Q[+i];if(f&&f.elements.t.value.trim()&&!addQ())break;Q.splice(Q.indexOf(q),1);ed={...q.b};M=q.m;mode='edit';render();host.scrollTo(0,0);break}
case 'qp':if(!BUSY){const f=R.querySelector('#lfm');if(f&&!(ed&&ed.id)&&f.elements.t.value.trim()&&!addQ())break;pubQ([...Q])}break;
case 'bd':{const c=picked(),ids=c.map(x=>x.dataset.ck),k=c[0]?.dataset.k;if(ids.length&&confirm(fa(ids.length)+' مورد حذف شود؟'))bulk(ids.map(id=>({op:k+'.delete',d:{id}})),fa(ids.length)+' مورد حذف شد',p=>ids.every(id=>!(k=='faq'?p.faq:p.listings).some(l=>String(l.id)==id)));break}
case 'bs':{const st=t.d,ids=picked().map(x=>x.dataset.ck),ls=S.listings.filter(l=>ids.includes(String(l.id)));bulk(ls.map(l=>({op:'listing.save',d:{...l,st}})),fa(ls.length)+' ملک به‌روز شد',p=>ids.every(id=>p.listings.some(l=>String(l.id)==id&&l.st==st)));break}
case 'nl':ed={};M=newM();mode='edit';render();host.scrollTo(0,0);break;
case 'el':ed=S.listings.find(id);M={imgs:[...(ed.img||[])],plan:ed.pl||null,vid:ed.vd||null};mode='edit';render();host.scrollTo(0,0);break;
case 'bk':mode='list';ed=null;M=newM();render();break;
case 'dl':if(confirm('این ملک حذف شود؟'))run(()=>api('DELETE','/admin/listing/'+i),'حذف شد',p=>!p.listings.some(l=>String(l.id)==String(i)));break;
case 'mv':{const a=+i,b=a+(+t.d);if(b>=0&&b<M.imgs.length){[M.imgs[a],M.imgs[b]]=[M.imgs[b],M.imgs[a]];media()}break}
case 'ri':M.imgs.splice(+i,1);media();break;case 'rp':M.plan=null;media();break;case 'rv':M.vid=null;media();break;
case 'ef':ed=S.faq.find(id);render();host.scrollTo(0,0);break;case 'cx':ed=null;render();break;
case 'df':if(confirm('این سؤال حذف شود؟'))run(()=>api('DELETE','/admin/faq/'+i),'حذف شد',p=>!p.faq.some(x=>String(x.id)==String(i)));break;
case 'uq':{const x=S.unanswered.find(id);ed={q:[x.q],a:''};render();host.scrollTo(0,0);break}
case 'ud':run(()=>api('DELETE','/admin/unanswered/'+i));break;
case 'dd':if(confirm('این درخواست حذف شود؟'))run(()=>api('DELETE','/admin/lead/'+i),'حذف شد');break;
case 'du':if(confirm('این کاربر حذف شود؟'))run(()=>api('DELETE','/admin/user/'+i),'کاربر حذف شد');break;
case 'gp':{const f=el.closest('form'),x=f.querySelector('[name=p],[name=nw]');x.type='text';x.value=gen();break}
case 'xp':dl('listings.json',{settings:L.settings,listings:L.listings});setTimeout(()=>dl('faq.json',L.faq),500);break;
case 'xr':if(confirm('تغییرات این مرورگر پاک شود و داده‌ی اصلی سایت برگردد؟')){localStorage.removeItem('nk_local');L=null;refresh()}break;
case 'tx':step(1);break;case 'tp':step(-1);break;case 'tk':endTour();break;
case 'tn':{const s=SEEN();s.all=1;try{localStorage.setItem('nk_tour',JSON.stringify(s))}catch(x){}endTour();break}
case 'pa':{const x=$('#ad').value;if(!x.trim())return toast('متن آگهی را بچسبانید.',1);const o=parseAd(x);openEd(o,[]);toast(o.other?'به نظر می‌رسد این ملک در مشهد نیست؛ سایت فقط ملک‌های مشهد را دارد.':'فرم پر شد؛ همه‌ی فیلدها را بررسی کنید.',o.other,7000);break}
case 'sa':{const{src,...o}=S.sug.find(id);openEd(o,[...(o.img||[])]);break}
case 'sx':if(confirm('این پیشنهاد رد شود؟'))run(()=>api('DELETE','/admin/suggest/'+i),'رد شد',()=>true);break;
case 'all':R.querySelectorAll('.sk').forEach(c=>c.checked=true);break;
case 'bp':case 'bx':{const ids=[...R.querySelectorAll('.sk:checked')].map(c=>c.value),pub=a=='bp';if(!ids.length)return toast('اول چند ملک را تیک بزنید.',1);if(confirm(fa(ids.length)+' ملک '+(pub?'بدون بررسی تک‌تک روی سایت منتشر شود؟':'رد شود؟')))run(()=>api('POST','/admin/suggest-bulk',{ids,publish:pub}),pub?'منتشر شد':'رد شد',()=>true);break}
case 'px':$('#pg0').hidden=true;break;
case 'th':startTour(tkey());break;
case 'tg':go('o');setTimeout(()=>startTour('o'),150);break}});
R.addEventListener('change',async e=>{const inp=e.target;if(!['im','ip','iv'].includes(inp.id))return;const fl=[...inp.files];
try{if(inp.id=='im'){for(const f of fl){if(M.imgs.length>=12)break;M.imgs.push({tmp:await rz(f)})}}
else if(inp.id=='ip'&&fl[0])M.plan={tmp:await rz(fl[0])};
else if(inp.id=='iv'&&fl[0]){const mb=S.cfg&&S.cfg.maxVideoMB||40;if(fl[0].size>mb*1048576)throw new Error('حجم ویدیو بیشتر از '+fa(mb)+' مگابایت است. ویدیوی کوتاه‌تر یا فشرده‌تر انتخاب کنید.');M.vid={file:fl[0]}}
media()}catch(x){toast(x.message,1)}inp.value=''});
R.addEventListener('input',e=>{if(e.target.closest&&e.target.closest('#mn form'))DIRTY=true;
if(e.target.closest&&e.target.closest('#lfm'))pvUpdate()});
const rz=f=>new Promise((ok,no)=>{const fr=new FileReader();fr.onerror=()=>no(new Error('تصویر نامعتبر'));fr.onload=()=>{const i=new Image();i.onload=()=>{const k=Math.min(1,1280/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(i,0,0,c.width,c.height);ok(c.toDataURL('image/jpeg',.82))};i.onerror=()=>no(new Error('تصویر نامعتبر'));i.src=fr.result};fr.readAsDataURL(f)});
R.addEventListener('change',e=>{const x=e.target;if(x.dataset.all!==undefined)R.querySelectorAll('[data-ck]').forEach(c=>c.checked=x.checked);else if(!x.dataset.ck)return;const n=picked().length;R.querySelector('#bulk [data-n]').textContent=n?fa(n)+' مورد':'';R.querySelectorAll('#bulk button').forEach(b=>b.disabled=!n)});
R.addEventListener('input',e=>{const x=e.target;if(x.dataset.im===undefined)return;if(putAd(+x.dataset.im,x.value))render();else x.parentNode.querySelector('.ch9').innerHTML=chips(x.value)});
R.addEventListener('change',async e=>{const x=e.target,f=x.dataset.imf,v=x.dataset.imv;if(f===undefined&&v===undefined)return;const files=[...x.files];
try{if(f!==undefined){const m=adM(+f);for(const file of files){if(m.imgs.length>=12)break;m.imgs.push({tmp:await rz(file)})}}else if(files[0]){const mb=S.cfg&&S.cfg.maxVideoMB||40;if(files[0].size>mb*1048576)throw new Error('حجم ویدیو بیشتر از '+fa(mb)+' مگابایت است.');adM(+v).vid={file:files[0]}}render()}catch(err){toast(err.message,1)}});
R.addEventListener('submit',e=>{e.preventDefault();const f=e.target,v=Object.fromEntries(new FormData(f));
if(f.id=='lf'||f.id=='sf0'){const b=f.id=='lf'?['/login',{u:v.u.trim().toLowerCase(),p:v.p}]:['/setup',{t:v.t.trim(),u:v.u.trim().toLowerCase(),p:v.p}];
return api('POST',b[0],b[1]).then(r=>{if(f.id=='sf0')NS=false;PRE=r.pre;lgv(r.step,r)}).catch(x=>$('#le').textContent=x.message)}
if(f.id=='gl')return(async()=>{try{const u=v.u.trim(),pw=v.p;if(u.length!=32||pw.length!=32)throw new Error('نام کاربری و رمز هر کدام باید ۳۲ نویسه باشند.');
const{key,chk}=await kdf(u,pw,unb64(AUTH.salt),AUTH.iter);if(b64(new Uint8Array(await crypto.subtle.digest('SHA-256',chk)))!==AUTH.check){await sleep(700);throw new Error('نام کاربری یا رمز اشتباه است.')}
KEYM=key;let vj=null;try{const r=await fetch('vault.json?t='+Date.now(),{cache:'no-store'});if(r.ok)vj=await r.json()}catch(e){}
if(!vj)return lgv('ghsetup');
try{const pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:unb64(vj.iv)},await aes(key,'decrypt'),unb64(vj.ct));GH=JSON.parse(new TextDecoder().decode(pt))}catch(e){return lgv('ghsetup')}
try{await ghStart()}catch(x){if(/توکن/.test(x.message)){GH=null;lgv('ghsetup');$('#le').textContent='توکن قبلی کار نمی‌کند ('+x.message+') توکن جدید را وارد کنید.';return}throw x}}catch(x){$('#le').textContent=x.message}})();
if(f.id=='gs')return(async()=>{try{GH={token:v.tk.trim(),repo:v.rp.trim().replace(/^https?:\/\/github\.com\//,'').replace(/\/+$/,''),branch:'main'};if(!/^[\w.-]+\/[\w.-]+$/.test(GH.repo))throw new Error('مخزن را به شکل نام‌کاربری/نام‌مخزن بنویسید.');
const r=await ghReq('GET',GAPI()+'/repos/'+GH.repo);if(r.s==401)throw new Error('توکن نامعتبر یا منقضی است.');if(r.s==404)throw new Error('مخزن پیدا نشد یا توکن به آن دسترسی ندارد.');if(r.s!=200)throw new Error('گیت‌هاب پاسخ نداد ('+r.s+').');
if(r.j.permissions&&r.j.permissions.push===false)throw new Error('این توکن اجازه‌ی نوشتن ندارد. دسترسی Contents باید Read and write باشد.');GH.branch=r.j.default_branch||'main';
const iv=crypto.getRandomValues(new Uint8Array(12)),ct=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},await aes(KEYM,'encrypt'),new TextEncoder().encode(JSON.stringify({token:GH.token,repo:GH.repo,branch:GH.branch}))));
await ghPut('public/vault.json',b64(new TextEncoder().encode(JSON.stringify({v:1,iv:b64(iv),ct:b64(ct)}))),'اتصال پنل به گیت‌هاب');await ghStart();toast('اتصال ساخته شد. بعد از انتشار سایت (چند دقیقه) از هر دستگاه با همان نام کاربری و رمز وارد شوید.',0,9000)}catch(x){GH=null;$('#le').textContent=x.message}})();
if(f.id=='tf')return api('POST','/login2',{pre:PRE,code:v.code}).then(()=>{PRE=null;show(true);return refresh()}).catch(x=>{$('#le').textContent=x.message;if(/مهلت/.test(x.message))setTimeout(()=>lgv('login'),1500)});
if(f.id=='pfm')return run(async()=>{await api('POST','/admin/password',v);f.reset()},'رمز عوض شد. سایر نشست‌های شما بسته شد.');
if(f.id=='lfm'){const b=readF(f);
if(BUSY)return toast('کار قبلی هنوز تمام نشده است.',1);
if(MODE=='gh'&&Q.length&&!(ed&&ed.id))return pubQ([...Q,{b,m:M}]);
const cur=ed||(ed={}),m=M,els=[...f.querySelectorAll('input,select,textarea,button')];if(MODE=='gh'&&!cur.id)cur.id=hex(6);els.forEach(x=>x.disabled=true);
return run(async()=>{PG.total=size(m);const{img:urls,pl,vd}=await upM(m);
const r=await api('POST','/admin/listing',{...b,img:urls,pl,vd,id:cur.id,ft:!!cur.ft});if(ed===cur){mode='list';ed=null;M=newM()}return r},'ملک ذخیره شد',chkL).finally(()=>els.forEach(x=>x.disabled=false))}
if(f.id=='ffm'){if(BUSY)return toast('کار قبلی هنوز تمام نشده است.',1);const cur=ed||(ed={});if(MODE=='gh'&&!cur.id)cur.id=hex(6);return run(async()=>{const r=await api('POST','/admin/faq',{id:cur.id,q:v.q.split('\n'),a:v.a,c:v.c});if(ed===cur)ed=null;return r},'سؤال ذخیره شد',(p,r)=>p.faq.some(x=>x.id==r.id&&x.a==r.a&&JSON.stringify(x.q)==JSON.stringify(r.q)))}
if(f.id=='sfm'&&v.wa)v.wa=v.wa.replace(/[۰-۹]/g,c=>c.charCodeAt(0)-1776).replace(/\D/g,'').replace(/^00/,'').replace(/^0/,'98');
if(f.id=='sfm')return run(()=>api('POST','/admin/settings',v),'تنظیمات ذخیره شد',(p,r)=>Object.keys(v).every(k=>(p.settings[k]||'')==(k=='tg'?String(v[k]).trim().replace(/^@/,''):String(v[k]).trim()).slice(0,{phone:30,wa:20,tg:40,botName:40,welcome:600,fallback:600}[k])));
if(f.id=='ufm')return run(async()=>{await api('POST','/admin/user',v);f.reset()},'کاربر ذخیره شد')});
$('#lo').onclick=async()=>{if(MODE=='gh'){ghOut();return}try{await api('POST','/logout',{})}catch(e){}show(false)};
$('#pcl').onclick=()=>{if(window.NK_STANDALONE){const u=window.NK_PUBLIC;location.href=u&&u.indexOf('__')!==0?u:'./'}else location.hash=''};
async function boot(){try{const r=await fetch('/api/public',{cache:'no-store'});MODE=r.ok?'server':'local'}catch(e){MODE='local'}
if(MODE!='server'){try{CFG=await(await fetch('config.json',{cache:'no-store'})).json()}catch(e){CFG={}}try{const a=await fetch('auth.json',{cache:'no-store'});if(a.ok){AUTH=await a.json();MODE='gh'}}catch(e){}}
if(MODE=='gh'){if(!(window.crypto&&crypto.subtle)){show(false);$('#le').textContent='این بخش فقط روی نشانی امن (https) کار می‌کند.';return}if(GH){try{tab='o';mode='list';await refresh();show(true);ghIdle()}catch(e){show(false)}return}return show(false)}
if(MODE=='local')await lgo();else{try{NS=(await(await fetch('/api/status')).json()).setup}catch(e){}if(NS)return show(false)}
try{tab='o';mode='list';await refresh();show(true)}catch(e){show(false)}}
window.NKP={on:false,open(){this.on=true;host.style.display='block';document.documentElement.style.overflow='hidden';boot()},close(){this.on=false;host.style.display='none';document.documentElement.style.overflow='';endTour()}};
})();
