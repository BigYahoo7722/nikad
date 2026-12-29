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
fetch('relay.json',{cache:'no-store'}).then(r=>r.json()).then(j=>{if(/^https:\/\/[\w.-]+$/.test(j.url))relay=j.url}).catch(()=>{});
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
f.onsubmit=e=>{e.preventDefault();send(new FormData(f),files,f)};view('درخواست آنلاین',f)}
const shrink=async file=>{const b=await createImageBitmap(file),k=Math.min(1,1600/Math.max(b.width,b.height)),c=el('canvas');c.width=b.width*k;c.height=b.height*k;c.getContext('2d').drawImage(b,0,0,c.width,c.height);return new Promise(r=>c.toBlob(r,'image/jpeg',.8))};
async function send(data,files,f){if(busy)return;busy=true;const t0=Date.now();
const steps=['آماده‌سازی عکس‌ها','آپلود','تحویل به مشاوران'].map(x=>el('li','',x)),ol=el('ol','st9'),bar=el('progress'),info=el('p','mu9'),warn=el('p','warn9','تا پایان کار صفحه را نبندید.');bar.max=100;bar.value=0;ol.append(...steps);view('در حال ارسال…',ol,bar,info,warn);
const step=i=>steps.forEach((s,n)=>s.className=n<i?'done':n==i?'now':'');
const fail=msg=>{busy=false;info.textContent=msg;info.className='warn9';warn.textContent='';bar.remove();info.after(btn('go9','برگشت به فرم',()=>view('درخواست آنلاین',f)))};
try{step(0);data.delete('photo');for(const[i,x]of files.entries()){info.textContent=`عکس ${fa(i+1)} از ${fa(files.length)}`;data.append('photo',await shrink(x),'p.jpg')}}catch(e){return fail('یکی از عکس‌ها خوانده نشد.')}
data.set('listing',listing);const x=new XMLHttpRequest;x.open('POST',relay+'/request');x.timeout=90000;step(1);
x.upload.onprogress=e=>{if(!e.lengthComputable)return;bar.value=e.loaded/e.total*100;info.textContent=`${fa(Math.round(bar.value))}٪ — ${fa(e.loaded/1024)} از ${fa(e.total/1024)} کیلوبایت — ${fa((Date.now()-t0)/1000)} ثانیه`};
x.upload.onload=()=>{step(2);bar.removeAttribute('value');info.textContent='آپلود کامل شد؛ در حال فرستادن به گروه مشاوران…'};
x.onerror=x.ontimeout=()=>fail('ارتباط برقرار نشد. اگر فیلترشکن خاموش است روشنش کنید یا تلفنی تماس بگیرید.');
x.onload=()=>{let r={};try{r=JSON.parse(x.responseText)}catch(e){}if(!r.ok)return fail(r.error||'ارسال ناموفق بود.');busy=false;step(3);
view('درخواست شما رسید ✓',el('p','',`کد پیگیری: ${r.code}`),el('p','mu9',`در ${fa((Date.now()-t0)/1000)} ثانیه به مشاوران تحویل شد. حالا می‌توانید صفحه را ببندید؛ با شما تماس می‌گیریم.`))};
x.send(data)}
const open=l=>{listing=l;choose();if(!d.open)d.showModal()};
const want=btn('btn want9','این ملک را می‌خواهم',()=>{const t=$('dt').textContent,c=$('fc')?.textContent||'';open(`${t} — ${c}`)});$('df').before(want);
document.addEventListener('click',e=>{const a=e.target.closest('header a.btn,#ct .want9');if(a){e.preventDefault();e.stopPropagation();open('')}},true);
const cf=$('cf');if(cf){cf.before(btn('btn g want9','درخواست مشاوره',()=>open('')))}})();
