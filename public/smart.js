(()=>{const $=i=>document.getElementById(i),el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e},fa=n=>n.toLocaleString('fa-IR');
const N=s=>String(s??'').toLowerCase().replace(/[۰-۹]/g,c=>c.charCodeAt(0)-1776).replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632).replace(/[يى]/g,'ی').replace(/ك/g,'ک').replace(/[أإآ]/g,'ا').replace(/ۀ/g,'ه').replace(/[\u064b-\u065f\u0640]/g,'').replace(/[\u200c\s]+/g,' ').replace(/(\d)[٬,](?=\d{3})/g,'$1').replace(/(\d)[/٫](?=\d)/g,'$1.').replace(/[؟?!،؛()«»"]/g,' ');
const W={یک:1,دو:2,سه:3,چهار:4,پنج:5,شش:6,هفت:7,هشت:8,نه:9,ده:10,بیست:20,سی:30,چهل:40,پنجاه:50,صد:100,دویست:200,سیصد:300,چهارصد:400,پانصد:500,پونصد:500,ششصد:600,هفتصد:700,هشتصد:800,نهصد:900};
const HOODS='معلم|پارک ملت|وکیل اباد|سجاد|احمداباد|هاشمیه|هفت تیر|فرهنگ|صیاد|دانشجو|قاسم اباد|الهیه|فلسطین|کوثر|هنرستان|ازادشهر|کوهسنگی|امام رضا|طبرسی|رضاشهر|پیروزی|اقبال|حجاب|لادن'.split('|');
const TY=[['villa','ویلا','ویلایی|ویلا|خانه حیاط دار'],['shop','مغازه','مغازه|تجاری|دکان'],['office','دفتر','دفتر کار|دفتر|اداری|مطب'],['land','زمین','زمین|کلنگی'],['apartment','آپارتمان','اپارتمان|اپارتمانی|واحد|سوئیت']];
const FL=[['pk','پارکینگ','پارکینگ'],['el','آسانسور','اسانسور|اسانسر'],['sr','انباری','انباری'],['ng','قابل مذاکره','قابل مذاکره|توافقی'],['img','عکس‌دار','عکس دار|عکسدار|با عکس'],['vd','ویدیودار','ویدیو دار|ویدیو|فیلم'],['balcony','بالکن','بالکن'],['terrace','تراس','تراس'],['yard','حیاط','حیاط'],['lobby','لابی','لابی'],['intercom','آیفون تصویری','ایفون'],['cabinet','کابینت','کابینت'],['pool','استخر','استخر'],['gym','سالن ورزشی','باشگاه|سالن ورزشی'],['security','نگهبان','نگهبان|سرایدار'],['remote','درب ریموت','ریموت']];
const OWN=new Set(['pk','el','sr','ng','vd']),has=(l,k)=>k=='img'?!!l.img?.length:OWN.has(k)?!!l[k]:!!l.am?.includes(k);
const VOC=[...new Set(N([HOODS,TY.map(x=>x[2]),FL.map(x=>x[2]),'خرید فروش اجاره رهن ودیعه خواب متر میلیارد میلیون ارزان گران بزرگ جدید نوساز طبقه حدود بدون'].join(' ').replace(/[|,]/g,' ')).split(' '))];
function dist(a,b){const d=[[...Array(b.length+1).keys()]];for(let i=1;i<=a.length;i++){d[i]=[i];for(let j=1;j<=b.length;j++){d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]!=b[j-1]));if(i>1&&j>1&&a[i-1]==b[j-2]&&a[i-2]==b[j-1])d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1)}}return d[a.length][b.length]}
const EN='qwertyuiop[]asdfghjkl;\'zxcvbnm,',KB='ضصثقفغعهخحجچشسیبلاتنمکگظطزرذدپو';
function text(l){return N([l.t,l.h,l.ad,l.s,...FL.filter(f=>has(l,f[0])).map(f=>f[1])].join(' '))}
function parse(q){let s=q;if(/^[a-z\[\];',\s\d]+$/i.test(s)&&!/^\s*nk/i.test(s))s=[...s.toLowerCase()].map(c=>KB[EN.indexOf(c)]||c).join('');
s=' '+N(s)+' ';const C=[],add=(n,f,w=1,key)=>C.push({n,f,w,key});let sort='',m;
const eat=(re,fn)=>{s=s.replace(re,(...a)=>{fn?.(...a);return ' '})};
s=s.replace(/(^| )(یک|تک|دو|سه|چهار|پنج) ?(?=خواب)/g,(x,a,w)=>a+(W[w]||1)+' ').replace(/[^ ]+/g,w=>w.length<4||VOC.includes(w)||/\d/.test(w)?w:VOC.find(v=>v.length>3&&dist(w,v)<=(w.length>6?2:1))||w);
s=s.replace(new RegExp('(?<= )('+Object.keys(W).join('|')+')(?= (و نیم )?(میلیارد|میلیون|متر|خواب))','g'),w=>W[w]).replace(/(\d+) و نیم/g,(x,a)=>+a+.5).replace(/ نیم(?= میلیارد)/g,' 0.5');
eat(/(?:nk ?-? ?|کد(?: فایل)? )(\d{4})/g,(x,c)=>add('کد NK-'+c,l=>code(l.id).endsWith(c),9,'code'));
for(const[re,k,n]of[[/ارزان( ?ترین)?|ارزون( ?ترین)?/g,'cheap','ارزان‌ترین'],[/گران( ?ترین)?|گرون( ?ترین)?|لوکس ترین/g,'dear','گران‌ترین'],[/بزرگ ?ترین/g,'big','بزرگ‌ترین'],[/جدید ?ترین|تازه ترین/g,'new','جدیدترین']])eat(re,()=>sort=[k,n]);
for(const[k,n,a]of FL){eat(new RegExp('(بدون|بی|فاقد) ?('+a+')','g'),()=>add('بدون '+n,l=>!has(l,k)));eat(new RegExp('('+a+')( ?دار)?','g'),()=>add(n,l=>has(l,k)))}
const NOT='(?<= )(?:غیر از|غیر|به ?جز|بجز) (?:در |تو )?',inH=(l,h)=>N([l.h,l.ad,l.t].join(' ')).replace(/ /g,'').includes(h.replace(/ /g,'')),nm=h=>h.replace(/اباد/,'آباد');
for(const h of HOODS){eat(new RegExp(NOT+h,'g'),()=>add('غیر از '+nm(h),l=>!inH(l,h),3));eat(new RegExp(h,'g'),()=>add('محله: '+nm(h),l=>inH(l,h),3,'h'))}
for(const[k,n,a]of TY){let hit=0;eat(new RegExp(NOT+'('+a+')(?= )','g'),()=>add('غیر از '+n,l=>(l.ty||'apartment')!=k,5));eat(new RegExp('(?<= )('+a+')(های|ها|ی)?(?= )','g'),()=>hit=1);if(hit)add(n,l=>(l.ty||'apartment')==k,5,'ty')}
eat(/(\d+) ?(?:تا|یا|الی) ?(\d+) ?(?:خوابه|خواب|اتاق)/g,(x,a,b)=>add(fa(+a)+' تا '+fa(+b)+' خواب',l=>l.b>=+a&&l.b<=+b,3));
eat(/(حداقل )?(\d+) ?(خوابه|خواب|اتاق( خواب)?)( به بالا)?/g,(x,min,b,y,z,up)=>add((min||up?'حداقل ':'')+fa(+b)+' خواب',l=>min||up?l.b>=+b:l.b==+b,3));
const area=(a,b,n)=>add(n,l=>l.a&&l.a>=a&&l.a<=b,2);
eat(/(?:بین )?(\d+) ?(?:تا|الی) ?(\d+) ?متر(ی)?/g,(x,a,b)=>area(+a,+b,fa(+a)+' تا '+fa(+b)+' متر'));
eat(/(تا|زیر|حداکثر|کمتر از|بالای|حداقل|بیشتر از|از|حدود)? ?(\d+) ?متر(ی)?/g,(x,c,v)=>{v=+v;if(/تا|زیر|حداکثر|کمتر/.test(c))area(0,v,'تا '+fa(v)+' متر');else if(/بالا|حداقل|بیشتر|^از/.test(c||''))area(v,1e9,'از '+fa(v)+' متر');else area(v*.88,v*1.12,'حدود '+fa(v)+' متر')});
eat(/طبقه ?(\d+)/g,(x,v)=>add('طبقه '+fa(+v),l=>l.fl==+v));
eat(/نوساز|کلید نخورده/g,()=>add('نوساز',l=>l.yr>=1403||/نوساز/.test(N(l.t+' '+l.s))));
eat(/(?:سال )?ساخت (1[34]\d\d)/g,(x,y)=>add('ساخت '+fa(+y)+' به بعد',l=>l.yr>=+y));
const rent=/اجاره|رهن|ودیعه|کرایه|ماهی|ماهانه/.test(s),sale=/خرید|فروش|بخر/.test(s);
if(rent||sale)add(rent?'رهن و اجاره':'خرید',l=>l.d==(rent?'rent':'sale'),8,'d');if(!rent&&!sale&&/میلیارد|ملیارد/.test(s))add('خرید',l=>l.d=='sale',8,'d');if(/رهن کامل/.test(s))add('رهن کامل',l=>l.d=='rent'&&!l.r,3);
eat(/خرید|فروشی|فروش|بخرم|بخریم/g);
s=s.replace(/(\d+(?:\.\d+)?) ?(?:میلیارد|ملیارد)(?: و (\d+)(?: ?(?:میلیون|ملیون))?)?/g,(x,a,b)=>'#'+(a*1000+ +(b||0))+'#').replace(/(\d+(?:\.\d+)?) ?(?:میلیون|ملیون)/g,'#$1#').replace(/(تومان|تومن)/g,' ');
const fm=v=>v>=1000?fa(v/1000)+' میلیارد':fa(v)+' میلیون';
const val=(t,isR,raw)=>{let v=+t;if(raw){if(v>=1e6)v/=1e6;else if(!isR&&!rent&&v<=100)v*=1000}return v};
const money=(key,lo,hi)=>add((key=='r'?'اجاره ':rent?'ودیعه ':'قیمت ')+(lo&&hi?fm(Math.round(lo))+' تا '+fm(Math.round(hi)):hi?'تا '+fm(hi):'از '+fm(lo)),l=>{const v=key=='r'?l.r:l.p;return v>0&&(!lo||v>=lo)&&(!hi||v<=hi)},3);
eat(/(اجاره|ماهی|ماهانه|کرایه|رهن|ودیعه)?(?: کامل)? ?(بین )?(#?)(\d+(?:\.\d+)?)#? ?(?:تا|الی) ?(#?)(\d+(?:\.\d+)?)#?/g,(x,k,bt,h1,a,h2,b)=>{const r=/اجاره|ماه|کرایه/.test(k||'');let lo=val(a,r,!h1&&!h2);const hi=val(b,r,!h2);if(!h1&&h2&&lo<100&&hi>=1000)lo*=1000;money(r?'r':'p',lo,hi)});
eat(/(اجاره|ماهی|ماهانه|کرایه|رهن|ودیعه)?(?: کامل)? ?(تا|زیر|حداکثر|کمتر از|بالای|حداقل|بیشتر از|از|حدود|بودجه)? ?(#?)(\d+(?:\.\d+)?)#?/g,(x,k,c,hsh,n)=>{if(!hsh&&!k&&!c)return;const r=/اجاره|ماه|کرایه/.test(k||''),v=val(n,r,!hsh);
if(/بالا|حداقل|بیشتر|^از/.test(c||''))money(r?'r':'p',v,0);else if(c=='حدود'||(!c&&!rent))money(r?'r':'p',v*.8,v*1.2);else money(r?'r':'p',0,v)});
eat(/(?<= )(اجاره ای|اجاره|رهن|ودیعه|کرایه|کامل|ماهانه|ماهی|بخوام|میخوام|می خوام|میخواهم|می خواهم|میخواستم|سلام|قیمت|دنبال|هستم|لطفا|برای|یه|یک|در|تو|توی|با|و|یا|که|را|رو|از|تا|دار|خانه|خونه|منزل|ملک|مشهد|محله|منطقه|بلوار|خیابان|نزدیک|حدود|خوب|دارم|باشه|باشد)(?= )/g);
for(const w of s.split(/[\s#.\-]+/).filter(w=>w.length>1))add('«'+w+'»',l=>{const t=text(l);return t.includes(w)||(w.length>3&&t.split(' ').some(x=>dist(x,w)<2))},2);
for(const k of['ty','h']){const G=C.filter(c=>c.key==k);if(G.length>1){const rest=C.filter(c=>c.key!=k);C.length=0;C.push(...rest,{n:G.map(c=>c.n).join(' یا '),f:l=>G.some(c=>c.f(l)),w:G[0].w,key:k})}}
return{C,sort}}
function run(q){const{C,sort}=parse(q),all=D.listings;let L=all.filter(l=>C.every(c=>c.f(l))),near=false;
if(!L.length&&C.length){near=true;const must=C.filter(c=>c.key=='d'||c.key=='code'),pool=all.filter(l=>must.every(c=>c.f(l))),sc=l=>C.reduce((a,c)=>a+(c.f(l)?c.w:0),0);L=pool.filter(l=>C.filter(c=>!must.includes(c)).some(c=>c.f(l))).sort((a,b)=>sc(b)-sc(a)).slice(0,6);if(!L.length)L=pool.slice(0,6)}
const S={cheap:(a,b)=>(a.p||1e12)-(b.p||1e12),dear:(a,b)=>(b.p||0)-(a.p||0),big:(a,b)=>(b.a||0)-(a.a||0),new:(a,b)=>String(b.dt||'').localeCompare(a.dt||'')}[sort?.[0]];
L=[...L].sort((a,b)=>(a.st=='sold')-(b.st=='sold')||(S?S(a,b):0));return{L,near,tags:[...C.map(c=>c.n),...(sort?[sort[1]]:[])]}}
window.NKS=run;
window.NKP=parse;window.NKN=N;window.NKH=HOODS;window.NKD=dist;
const list=$('qk'),say2=(t,w)=>say(t,w);
async function faq(){let F=FAQ;try{const r=await fetch('faq.json',{cache:'no-store'});if(r.ok)F=await r.json()}catch(e){}const seen=new Set;list.replaceChildren();
for(const f of F){if(!f.q?.[0]||seen.has(f.a))continue;seen.add(f.a);const b=el('button','',f.q[0]);b.type='button';b.onclick=()=>{say2(f.q[0],'u');setTimeout(()=>say2(f.a,'b'),300)};list.append(b)}
if(!list.children.length)list.append(el('p','','هنوز سؤالی ثبت نشده است.'))}
$('bt').addEventListener('click',faq)})();
