(()=>{const $=i=>document.getElementById(i),el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e},btn=(c,x,f)=>{const b=el('button',c,x);b.type='button';b.onclick=f;return b},fa=(n,d=0)=>n.toLocaleString('fa-IR',{maximumFractionDigits:d});
const N=NKN,TN={apartment:'آپارتمان',villa:'ویلا',land:'زمین',shop:'مغازه',office:'دفتر'};
const STOP=new Set('و در به از که را با برای یک این ان است هست هستم می من شما تا یه تو توی رو دنبال خوب لطفا'.split(' '));
const SYN=['اپارتمان واحد سوئیت','ویلا ویلایی','مغازه تجاری دکان','دفتر اداری مطب','اجاره کرایه رهن ودیعه','خرید فروش فروشی','ادرس نشانی موقعیت کجا کجاست لوکیشن','تماس تلفن شماره واتساپ تلگرام','ساعت ساعات زمان','خواب خوابه اتاق','نوساز جدید','ارزان اقتصادی مناسب'].map(g=>N(g).split(' '));
const CAN=new Map(SYN.flatMap(g=>g.map(w=>[w,g[0]])));
const stem=w=>{if(CAN.has(w))return CAN.get(w);const s=w.replace(/(هایی|های|ها|ترین|تر)$/,'');const r=s.length>1?s:w;const t=r.length>4?r.replace(/ی$/,''):r;return CAN.get(t)||t};
const words=t=>N(t).replace(/[^\p{L}\p{N}]+/gu,' ').split(' ').filter(w=>w&&!STOP.has(w));
let docs=[],ix=new Map,raw=new Map,avg=1,sig='',FQ=[];
const store=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k))||null;localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}};
const hist=()=>{const h=store('nk_hist');return Array.isArray(h)?h.filter(x=>typeof x=='string').slice(0,8):[]};
function add(d,fields){d.tf=new Map;d.len=0;d.all=N(fields.map(f=>f[0]).join(' . '));for(const[t,w]of fields)for(const x of words(t)){raw.set(x,(raw.get(x)||0)+1);const s=stem(x);d.tf.set(s,(d.tf.get(s)||0)+w);d.len++}
const n=docs.push(d)-1;for(const[t,f]of d.tf){if(!ix.has(t))ix.set(t,new Map);ix.get(t).set(n,f)}}
function build(){const s=D.listings.length+'|'+FQ.length+'|'+D.listings.map(l=>l.id+l.t+l.p).join();if(s==sig)return;sig=s;docs=[];ix=new Map;raw=new Map;
for(const l of D.listings){const ty=TN[l.ty||'apartment'],deal=l.d=='rent'?'رهن و اجاره':'خرید و فروش';
add({k:'list',l,title:l.t||ty,path:['نیکاد',deal,ty,l.h],body:l.s||''},[[l.t,3],[l.h,2.5],[ty+' '+deal,2],[(l.am||[]).map(a=>AM[a]).join(' ')+(l.pk?' پارکینگ':'')+(l.el?' اسانسور':'')+(l.sr?' انباری':''),1.5],[[l.ad,l.s].join(' '),1],[code(l.id)+(l.b?' '+l.b+' خواب':''),4]])}
for(const f of FQ)add({k:'faq',title:f.q[0],path:['نیکاد','پرسش‌ها'],body:f.a},[[f.q.join(' '),3],[f.a,1]]);
for(const sec of document.querySelectorAll('#fl,#sv,#ct')){const h=sec.querySelector('h2')?.textContent||'',b=[...sec.querySelectorAll('h3,p,address,li,.hours')].map(e=>e.textContent.trim()).filter(Boolean).join(' · ');add({k:'page',sec,title:h,path:['نیکاد',h],body:b},[[h,3],[b,1]])}
avg=docs.reduce((a,d)=>a+d.len,0)/(docs.length||1)}
const near=(w,dict)=>{let best,bd=w.length>5?3:2,bf=0;for(const[v,f]of dict){if(Math.abs(v.length-w.length)>2||v.length<3)continue;const d=NKD(w,v);if(d<bd||(d==bd&&best&&f>bf))best=v,bd=d,bf=f}return best};
function spell(q){q=q.slice(0,160);let ch=0;const o=N(q).split(' ').map(w=>{if(w.length<4||/[\d"-]/.test(w)||raw.has(w)||ix.has(stem(w))||STOP.has(w)||CAN.has(w)||[...raw.keys()].some(v=>v.startsWith(w)))return w;const s=near(w,[...raw,...[...CAN.keys()].map(k=>[k,1])]);if(s)ch=1;return s||w}).join(' ');return ch?o:''}
function bm25(terms){const sc=new Map,hit=new Map;for(const t of terms){const m=new Map;for(const[v,post]of ix){const w=v==t?1:t.length>2&&v.startsWith(t)?.7:t.length>3&&NKD(t,v)<2?.45:0;if(!w)continue;const idf=Math.log(1+(docs.length-post.size+.5)/(post.size+.5));for(const[n,f]of post){const x=w*idf*f*2.2/(f+1.2*(.25+.75*docs[n].len/avg));if(x>(m.get(n)||0))m.set(n,x)}}
for(const[n,x]of m){sc.set(n,(sc.get(n)||0)+x);hit.set(n,(hit.get(n)||0)+1)}}for(const[n,x]of sc)sc.set(n,x*(hit.get(n)/terms.length)**1.5);return sc}
const rank=d=>{const l=d.l;if(!l)return 1;const c=(store('nk_clicks')||{})[l.id]||0;return(1+(l.ft?.15:0)+(l.img?.length?.1:0)+(l.dt&&Date.now()-Date.parse(l.dt)<6048e5?.1:0)+Math.min(c,5)*.03)*(l.st=='sold'?.4:l.st=='reserved'?.8:1)};
function search(q){q=String(q).slice(0,160);build();const ex=[],must=[];let s=N(q.replace(/["«]([^"»]+)["»]/g,(a,p)=>{must.push(N(p));return' '+p+' '})).replace(/(^| )-(\S+)/g,(a,b,w)=>{ex.push(w);return' '});
const{C,sort}=NKP(s),ask=/ادرس|کجا|تماس|تلفن|شماره|ساعت کار|موقعیت/.test(s),hard=ask?[]:C.filter(c=>!c.n.startsWith('«')),terms=[...new Set(words(s).map(stem))].filter(w=>!/^\d{1,3}$/.test(w)),sc=bm25(terms);
const ok=d=>must.every(p=>d.all.includes(p))&&!ex.some(w=>d.all.includes(w));
let approx=false,L=[];const lists=docs.map((d,n)=>[d,n]).filter(([d])=>d.l&&ok(d));
if(hard.length){L=lists.filter(([d])=>hard.every(c=>c.f(d.l)));if(!L.length&&!must.length){const R=NKS(s).L;L=lists.filter(([d])=>R.includes(d.l));approx=L.length>0}}else L=lists.filter(([d,n])=>sc.has(n)||(must.length&&!terms.length)||sort);
if(ask)L=[];
let res=L.map(([d,n])=>({d,s:((sc.get(n)||0)+1)*rank(d)*(s.length>3&&d.all.includes(s.trim())?1.5:1)}));
const info=[...sc].filter(([n,x])=>!docs[n].l&&x>.6&&ok(docs[n])).map(([n,x])=>({d:docs[n],s:x}));
const by={cheap:(a,b)=>(a.d.l.p||1e12)-(b.d.l.p||1e12),dear:(a,b)=>b.d.l.p-a.d.l.p,big:(a,b)=>(b.d.l.a||0)-(a.d.l.a||0),new:(a,b)=>String(b.d.l.dt||'').localeCompare(a.d.l.dt||'')}[sort?.[0]];
res.sort(by||((a,b)=>b.s-a.s));info.sort((a,b)=>b.s-a.s);
return{all:hard.length?[...res,...info]:[...res,...info].sort(by?()=>0:(a,b)=>b.s-a.s),terms:[...words(s),...terms],tags:[...hard.map(c=>c.n),...(sort?[sort[1]]:[])],approx}}
function mark(text,terms){const f=document.createDocumentFragment();for(const p of String(text).split(/([\p{L}\p{N}\u200c]+)/u)){const w=N(p).trim();f.append(w&&!STOP.has(w)&&terms.some(t=>stem(w)==stem(t)||(t.length>2&&w.startsWith(t)))?el('mark','',p):p)}return f}
const snip=(b,t)=>{if(b.length<150)return b;const i=Math.max(0,...[t.map(x=>N(b).indexOf(x)).find(i=>i>0)||0])-40,a=Math.max(0,i);return(a?'… ':'')+b.slice(a,a+150)+' …'};
const serp=el('section');serp.id='serp';serp.hidden=true;document.querySelector('#list').before(serp);
const hs=$('hs'),inp=$('q'),ac=el('div');ac.id='ac';ac.hidden=true;hs.style.position='relative';hs.append(ac);inp.autocomplete='off';inp.maxLength=160;
let R,tab='all',page=1,Q='';
function open(d){if(d.l){const c=store('nk_clicks')||{};c[d.l.id]=(c[d.l.id]||0)+1;store('nk_clicks',c);cur=d.l.id;$('fc').textContent='کد فایل: '+code(cur);paint();showL(d.l)}else if(d.sec)d.sec.scrollIntoView({behavior:'smooth'})}
function item({d}){const a=el('article'),main=el('div'),h=el('h3'),l=d.l;main.append(el('cite','',d.path.filter(Boolean).join(' › ')));h.append(btn('',null,()=>open(d)));h.firstChild.append(mark(d.title,R.terms));main.append(h);
if(l){const v=x=>x>=1000?fa(x/1000,2)+' میلیارد':fa(x)+' میلیون';main.append(el('small','',[l.d=='rent'?'ودیعه '+v(l.p||0)+' · اجاره '+v(l.r||0):l.p?v(l.p)+' تومان':'قیمت توافقی',l.a?fa(l.a)+' متر':'',l.b?fa(l.b)+' خواب':'',code(l.id),l.demo?'نمونه':''].filter(Boolean).join(' · ')))}
if(d.body){const p=el('p');p.append(mark(snip(d.body,R.terms),R.terms));main.append(p)}a.append(main);if(l?.img?.[0]){const i=el('img');i.src=l.img[0];i.alt='';i.loading='lazy';i.onclick=()=>open(d);i.onerror=()=>i.remove();a.append(i)}return a}
function draw(ms){const F=R.all.filter(r=>tab=='all'||r.d.k==tab),P=Math.max(1,Math.ceil(F.length/5));page=Math.min(page,P);const w=el('div','w');
const tabs=el('nav');for(const[k,n]of[['all','همه'],['list','ملک‌ها'],['faq','پرسش‌ها'],['page','صفحه‌ها']]){const c=R.all.filter(r=>k=='all'||r.d.k==k).length,b=btn(k==tab?'on':'',n+' '+fa(c),()=>{tab=k;page=1;draw(ms)});tabs.append(b)}
tabs.append(btn('x','× بستن',()=>{go('');inp.value=''}));w.append(tabs,el('small','',`حدود ${fa(F.length)} نتیجه (${fa(Math.max(ms,1)/1000,3)} ثانیه)`+(R.tags.length?' · برداشت: '+R.tags.join('، '):'')));
if(R.fix){const p=el('p','fix',R.auto?'نتیجه‌ها برای: ':'آیا منظورتان این بود: ');p.append(btn('',R.fix,()=>{inp.value=R.fix;go(R.fix)}));w.append(p)}
if(R.approx)w.append(el('p','fix','دقیقاً با این مشخصات نبود؛ نزدیک‌ترین فایل‌ها:'));
const top=R.all.find(r=>r.d.k=='faq'&&r.s>1.2);if(top&&tab=='all'&&page==1){const b=el('div','snp');b.append(el('small','',top.d.title),el('p','',top.d.body));w.append(b)}
if(!F.length)w.append(el('p','','نتیجه‌ای پیدا نشد. املای کلمه‌ها را بررسی کنید یا عبارت کوتاه‌تر و کلی‌تری بنویسید.'));
w.append(...F.slice((page-1)*5,page*5).map(item));
if(P>1){const g=el('div','pg');g.append(el('span','','نیـ'));for(let i=1;i<=P;i++)g.append(btn(i==page?'on':'',fa(i),()=>{page=i;draw(ms);serp.scrollIntoView({behavior:'smooth'})}));g.append(el('span','','ـکاد'));w.append(g)}
const h=NKH.filter(x=>D.listings.some(l=>N(l.h+' '+l.ad).includes(x))).slice(0,3),rel=[...h.map(x=>'آپارتمان در '+x),'رهن و اجاره','ارزان‌ترین آپارتمان','ویلا'].filter(x=>x!=Q),r=el('div','rel');r.append(el('b','','جستجوهای مرتبط'),...rel.slice(0,6).map(x=>btn('',x,()=>{inp.value=x;go(x)})));w.append(r);serp.replaceChildren(w)}
function show(q){Q=q;ac.hidden=true;if(!q){serp.hidden=true;return}const t=performance.now();R=search(q);const fix=spell(q);if(fix){R.fix=fix;if(!R.all.length){const r=search(fix);R={...r,fix,auto:true}}}
tab='all';page=1;draw(performance.now()-t);serp.hidden=false;serp.scrollIntoView({behavior:'smooth'})}
function go(q){q=q.trim();if(q)store('nk_hist',[q,...hist().filter(x=>x!=q)].slice(0,8));history.pushState(null,'',q?'?q='+encodeURIComponent(q):location.pathname);show(q)}
let sel=-1;
function suggest(){build();const q=N(inp.value).trim(),H=hist(),pool=new Set;
for(const l of D.listings){const t=TN[l.ty||'apartment'],d=l.d=='rent'?'اجاره':'خرید';if(l.h){pool.add(`${d} ${t} در ${l.h}`);pool.add(`${t} در ${l.h}`)}if(l.b)pool.add(`${t} ${fa(l.b)} خوابه`);pool.add(l.t)}FQ.forEach(f=>f.q.forEach(x=>pool.add(x)));
const ws=q.split(' '),m=x=>{const n=N(x);return ws.every(w=>n.includes(w))};const list=[...H.filter(m).slice(0,q?3:5).map(x=>[x,'↺']),...[...pool].filter(x=>x&&m(x)&&!H.includes(x)).sort((a,b)=>N(b).startsWith(q)-N(a).startsWith(q)).map(x=>[x,'⌕'])].slice(0,7);
sel=-1;ac.replaceChildren(...list.map(([x,i])=>{const b=btn('',null,()=>{inp.value=x;go(x)});b.append(el('i','',i),el('span','',x));return b}));ac.hidden=!list.length}
inp.oninput=inp.onfocus=suggest;
inp.onkeydown=e=>{const b=[...ac.children];if(e.key=='Escape')ac.hidden=true;if(!b.length||ac.hidden||!/Arrow(Up|Down)/.test(e.key))return;e.preventDefault();sel=(sel+(e.key=='ArrowDown'?1:-1)+b.length)%b.length;b.forEach((x,i)=>x.className=i==sel?'on':'');inp.value=b[sel].lastChild.textContent};
addEventListener('click',e=>{if(!hs.contains(e.target))ac.hidden=true});
hs.onsubmit=e=>{e.preventDefault();inp.blur();go(inp.value)};
window.NKQ=search;
const fromUrl=()=>{const q=new URLSearchParams(location.search).get('q')||'';inp.value=q;show(q)};addEventListener('popstate',fromUrl);
fetch('faq.json',{cache:'no-store'}).then(r=>r.ok?r.json():[]).catch(()=>[]).then(f=>{FQ=f.filter((x,i)=>x.q?.[0]&&f.findLastIndex(y=>y.a==x.a)==i);setTimeout(()=>{if(location.search)fromUrl()},300)})})();
