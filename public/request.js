/* «این ملک را می‌خواهم»: تماس یا درخواست آنلاین، با نمایش دقیق پیشرفت؛ و طاق چوبی و سنگی */
(()=>{const $=i=>document.getElementById(i),el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e},btn=(c,x,f)=>{const b=el('button',c,x);b.type='button';b.onclick=f;return b},fa=n=>n.toLocaleString('fa-IR',{maximumFractionDigits:1});
// طاق به‌صورت تصویر پس‌زمینه: با پیمایش جابه‌جا نمی‌شود و بار پردازشی ندارد
function arch(d,kind){let size='';const draw=()=>{if(!d.open){size='';return}const W=d.offsetWidth,H=d.offsetHeight,key=W+'x'+H;if(key==size)return;const first=!size;size=key;const r=Math.min(W*.42,150),t=10;
const P=`M${t} ${H}V${r}C${t} ${r*.3} ${W*.25} ${t} ${W/2} ${t}S${W-t} ${r*.3} ${W-t} ${r}V${H}`,s=(c,w,dash='')=>`<path d="${P}" fill="none" stroke="${c}" stroke-width="${w}" ${dash&&`stroke-dasharray="${dash}"`}/>`;
const body=kind=='wood'?s('#4a2c14',20)+s('#8a5a30',16)+s('#a8743f',5,'70 6')+s('#5c3518',1.4,'38 11')+s('#c99458',1,'18 27')+[[t,r],[W-t,r],[W/2,t]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="#2e1a0c"/>`).join('')
:s('#6d675c',21)+s('#c4bba7',18,'27 3')+s('#ded6c4',6,'12 3 9 6')+s('#a89f8c',2,'5 25')+`<path d="M${W/2-15} 0h30l-7 27h-16z" fill="#d3cab6" stroke="#6d675c" stroke-width="2"/>`;
const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><style>.d{stroke-dasharray:1;animation:d 1s .2s ease-out both}@keyframes d{from{stroke-dashoffset:1}}</style>${first?`<mask id="m" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><path class="d" d="${P}" pathLength="1" fill="none" stroke="#fff" stroke-width="44"/></mask><g mask="url(#m)">${body}</g>`:body}</svg>`;
d.style.backgroundImage=`url("data:image/svg+xml,${encodeURIComponent(svg)}")`};
new MutationObserver(draw).observe(d,{attributes:true,attributeFilter:['open']});new ResizeObserver(draw).observe(d)}
const dm=$('dm');dm.classList.add('arched','wood');arch(dm,'wood');
const d=el('dialog','arched stone');d.id='rq9';const box=el('div','sh');d.append(box);document.body.append(d);arch(d,'stone');
let relay='',listing='',busy=false;
fetch('relay.json',{cache:'no-store'}).then(r=>r.json()).then(j=>{if(/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(j.url))relay=j.url}).catch(()=>{});
addEventListener('beforeunload',e=>{if(busy){e.preventDefault();e.returnValue=''}});
d.addEventListener('cancel',e=>{if(busy)e.preventDefault()});
const view=(title,...nodes)=>box.replaceChildren(el('h3','',title),...nodes,btn('cl','بستن',()=>{if(!busy)d.close()}));
function contacts(){const s=D.settings,list=[];for(const line of String(s.phones||'').split('\n')){const m=en(line).match(/^(.*?)[:：]?\s*(\+?[\d\s-]{7,})\s*$/);if(m)list.push([m[1].trim()||'تماس',m[2].replace(/[\s-]/g,'')])}
if(s.phone&&!list.some(x=>x[1]==en(s.phone)))list.unshift(['دفتر نیکاد',en(s.phone).replace(/[\s-]/g,'')]);
return list.map(([n,p])=>{const a=el('a','row9');a.href='tel:'+p;a.append(el('b','',n),el('span','',p));return a})}
function choose(){const c=contacts();if(s9('wa'))c.push(link('https://wa.me/'+waN(D.settings.wa),'واتساپ'));if(s9('tg'))c.push(link('https://t.me/'+encodeURIComponent(D.settings.tg),'تلگرام'));
view(listing?'این ملک را می‌خواهم':'درخواست مشاوره',el('p','mu9',listing||'یکی از راه‌ها را انتخاب کنید.'),...c,relay?btn('go9','درخواست آنلاین (مشاور با شما تماس می‌گیرد)',form):el('p','mu9',c.length?'':'راه تماس هنوز ثبت نشده است؛ حضوری به دفتر بیایید.'))}
const s9=k=>!!D.settings[k],link=(href,t)=>{const a=el('a','row9');a.href=href;a.target='_blank';a.rel='noopener';a.append(el('b','',t),el('span','','گفت‌وگو'));return a};
function form(){const f=el('form');f.innerHTML='<input name="name" placeholder="نام شما" required minlength="2" maxlength="60" autocomplete="name"><input name="phone" placeholder="شماره‌ی تماس" required inputmode="tel" maxlength="20" autocomplete="tel" dir="auto"><textarea name="note" rows="3" maxlength="800" placeholder="درخواست یا توضیح اضافه"></textarea><input name="web" class="hp9" tabindex="-1" autocomplete="off" aria-hidden="true"><label class="file9">افزودن عکس (تا ۵ عکس)<input type="file" accept="image/*" multiple></label><div class="th9"></div><p class="mu9">با ارسال، نام، شماره و عکس‌ها برای مشاوران نیکاد فرستاده می‌شود.</p><button class="go9">ارسال درخواست</button>';
const pick=f.querySelector('[type=file]'),th=f.querySelector('.th9'),files=[];
pick.onchange=()=>{for(const x of pick.files)if(files.length<5&&x.type.startsWith('image/'))files.push(x);pick.value='';show()};
const show=()=>th.replaceChildren(...files.map((x,i)=>btn('',`${x.name.slice(-18)} ×`,()=>{files.splice(i,1);show()})));
chal=challenge();f.onsubmit=e=>{e.preventDefault();send(new FormData(f),files,f)};view('درخواست آنلاین',f)}
const shrink=async file=>{const b=await createImageBitmap(file),k=Math.min(1,1280/Math.max(b.width,b.height)),c=el('canvas');c.width=b.width*k;c.height=b.height*k;c.getContext('2d').drawImage(b,0,0,c.width,c.height);return new Promise(r=>c.toBlob(r,'image/jpeg',.72))};
let chal;
// هر درخواست به گوگل «ساده» است (بدون preflight) و پاسخ ۶۰ ثانیه مهلت دارد
const call=async(body)=>(await fetch(relay+(body?'':'?c=1'),body?{method:'POST',body:JSON.stringify(body),signal:AbortSignal.timeout(60000)}:{signal:AbortSignal.timeout(30000)})).json();
const challenge=()=>call().then(j=>({...j,at:Date.now()})).catch(()=>null);
async function solve({c,bits}){const t=new TextEncoder;for(let n=0;;n++){const h=await crypto.subtle.digest('SHA-256',t.encode(c+':'+n));if(new DataView(h).getUint32(0)>>>(32-bits)===0)return n}}
const b64=blob=>new Promise(r=>{const f=new FileReader;f.onload=()=>r(f.result.split(',')[1]);f.readAsDataURL(blob)});
async function send(data,files,f){if(busy)return;busy=true;const t0=Date.now(),sec=()=>fa((Date.now()-t0)/1000)+' ثانیه';
const steps=['آماده‌سازی عکس‌ها','بررسی امنیتی','ثبت درخواست برای مشاوران','ارسال عکس‌ها'].map(x=>el('li','',x)),ol=el('ol','st9'),bar=el('progress'),info=el('p','mu9'),warn=el('p','warn9','تا پایان کار صفحه را نبندید.');bar.max=100;bar.value=0;ol.append(...steps);view('در حال ارسال…',ol,bar,info,warn);
const step=(i,pc,text)=>{steps.forEach((s,n)=>s.className=n<i?'done':n==i?'now':'');bar.value=pc;info.textContent=`${fa(Math.round(pc))}٪ — ${text}`};
const fail=msg=>{busy=false;info.textContent=msg;info.className='warn9';warn.textContent='';bar.remove();chal=challenge();info.after(btn('go9','برگشت به فرم',()=>view('درخواست آنلاین',f)))};
try{const pics=[];for(const[i,x]of files.entries()){step(0,i/files.length*20,`عکس ${fa(i+1)} از ${fa(files.length)}`);pics.push(await b64(await shrink(x)))}
step(1,25,'در حال تأیید امن بودن ارسال');let ch=await chal;if(!ch||Date.now()-ch.at>15e5)ch=await challenge();if(!ch)throw 0;
const nonce=await solve(ch);if(Date.now()-ch.at<3500)await new Promise(r=>setTimeout(r,3500-(Date.now()-ch.at)));
step(2,40,'در حال ثبت');const r=await call({c:ch.c,nonce,name:data.get('name'),phone:data.get('phone'),note:data.get('note'),web:data.get('web'),listing,photos:pics.length});if(!r.ok)return fail(r.error||'ارسال ناموفق بود.');
let lost=0;for(const[i,p]of pics.entries()){step(3,50+i/pics.length*50,`عکس ${fa(i+1)} از ${fa(pics.length)} — ${fa(p.length*.75/1024)} کیلوبایت — ${sec()}`);try{if(!(await call({type:'photo',ticket:r.ticket,i:i+1,data:p})).ok)lost++}catch(e){lost++}}
busy=false;view('درخواست شما رسید ✓',el('p','',`کد پیگیری: ${r.code}`),el('p','mu9',`در ${sec()} به مشاوران تحویل شد.${lost?` ${fa(lost)} عکس نرسید؛ مشاور از شما می‌گیرد.`:''} حالا می‌توانید صفحه را ببندید؛ با شما تماس می‌گیریم.`))
}catch(e){fail('ارتباط برقرار نشد. فیلترشکن را روشن یا خاموش کنید و دوباره امتحان کنید، یا تلفنی تماس بگیرید.')}}
const open=l=>{listing=l;choose();if(!d.open)d.showModal()};
const want=btn('btn want9','این ملک را می‌خواهم',()=>{const t=$('dt').textContent,c=$('fc')?.textContent||'';open(`${t} — ${c}`)});$('df').before(want);
document.addEventListener('click',e=>{const a=e.target.closest('header a.btn,#ct .want9');if(a){e.preventDefault();e.stopPropagation();open('')}},true);
const cf=$('cf');if(cf){cf.before(btn('btn g want9','درخواست مشاوره',()=>open('')))}})();
