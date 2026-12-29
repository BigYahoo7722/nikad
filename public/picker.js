/* پنجره‌ی انتخاب نیکاد: طاق پیچک‌پوش به‌جای منوهای پیش‌فرض مرورگر */
(()=>{const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e},NS='http://www.w3.org/2000/svg';
const calm=()=>document.documentElement.classList.contains('lite')||matchMedia('(prefers-reduced-motion:reduce)').matches;
const dlg=el('dialog');dlg.id='pk';dlg.innerHTML='<div class="sh"><div class="in"><h3></h3><input type="text" class="sr9" autocomplete="off" enterkeyhint="done"><div class="ls"></div><button type="button" class="cl">بستن</button></div></div>';document.body.append(dlg);
const sh=dlg.firstChild,title=sh.querySelector('h3'),search=sh.querySelector('.sr9'),ls=sh.querySelector('.ls');let back;
const LEAF='M0 0C-3-4-11-2-11-8C-17-12-9-18-5-16C-5-22-1-25 0-28C1-25 5-22 5-16C9-18 17-12 11-8C11-2 3-4 0 0Z',GREEN=['#24563a','#2f6b3a','#3f8a4a','#66a35b','#8fb870'];
const IMG=new Map,img=c=>IMG.get(c)||IMG.set(c,`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="${NS}" viewBox="-18 -30 36 32" width="108" height="96"><path d="${LEAF}" fill="${c}"/><path d="M0-1V-22M0-10L-7-13M0-10L7-13" fill="none" stroke="#e6f0d6" stroke-width=".8" opacity=".55"/></svg>`)}")`).get(c);
function vines(){sh.querySelectorAll('svg,.lv').forEach(e=>e.remove());const leaves=el('div','lv');leaves.setAttribute('aria-hidden','true');const W=sh.offsetWidth,H=sh.offsetHeight;if(!W)return;
let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
const svg=document.createElementNS(NS,'svg');svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.setAttribute('aria-hidden','true');let html='';
const r=Math.min(W*.42,130);
for(const side of[0,1]){const X=x=>side?W-x:x,guide=document.createElementNS(NS,'path');
guide.setAttribute('d',`M${X(9)} ${H}L${X(9)} ${r}C${X(9)} ${r*.3} ${X(W*.25)} 8 ${X(W*(side?.4:.56))} 8`);svg.append(guide);
const len=guide.getTotalLength(),at=d=>guide.getPointAtLength(d);
for(const[amp,freq,phase,width]of[[5,26,side,3],[8,41,2+side,1.4]]){let d='';for(let s=0;s<=len;s+=7){const p=at(s),q=at(Math.min(len,s+2)),a=Math.atan2(q.y-p.y,q.x-p.x)+1.5708,o=Math.sin(s/freq+phase)*amp;d+=(s?'L':'M')+(p.x+Math.cos(a)*o).toFixed(1)+' '+(p.y+Math.sin(a)*o).toFixed(1)}
html+=`<path class="st" pathLength="1" d="${d}" stroke-width="${width}"/>`}
for(let s=10,i=0;s<len;s+=11+rnd()*9,i++){const p=at(s),q=at(Math.min(len,s+2)),t=Math.atan2(q.y-p.y,q.x-p.x)*57.3+90,turn=t+(i%2?70:-70)+rnd()*40-20,k=(.42+rnd()*.55)*(s>len-40?.7:1),col=rnd()<.07?'#c0672f':GREEN[rnd()*GREEN.length|0];
const w=el('b'),leaf=el('i','lf');w.style.cssText=`left:${(p.x-18).toFixed(1)}px;top:${(p.y-30).toFixed(1)}px;transform:rotate(${turn.toFixed(0)}deg) scale(${k.toFixed(2)})`;leaf.style.cssText=`background-image:${img(col)};animation-delay:${(.45+s/len*.75).toFixed(2)}s`;w.append(leaf);leaves.append(w)}
const tip=at(len);html+=`<path class="st curl" pathLength="1" d="M${tip.x} ${tip.y}q${side?-16:16} 4 ${side?-12:12} 18t${side?10:-10} 6"/>`;guide.remove()}
svg.innerHTML=html;sh.append(svg,leaves)}
function close(){if(!dlg.open||dlg.classList.contains('out'))return;dlg.classList.add('out');setTimeout(()=>{dlg.close();dlg.classList.remove('out');back?.focus({preventScroll:true})},calm()?0:330)}
dlg.addEventListener('cancel',e=>{e.preventDefault();close()});dlg.addEventListener('click',e=>{if(e.target==dlg||e.target.className=='cl')close()});
function open(from,label,items,value,done,free){back=from;title.textContent=label;search.hidden=!free;search.value='';search.placeholder='بنویسید: نام محله یا خیابان';
const draw=()=>{const q=search.value.trim(),norm=s=>s.replace(/[\u200c\s]/g,'').replace(/آ/g,'ا'),list=items.filter(o=>norm(o[1]).includes(norm(q)));
if(free&&q&&!items.some(o=>o[1]==q))list.unshift([q,`جستجوی «${q}»`]);ls.className='ls'+(free?' two':'');
ls.replaceChildren(...list.map(([v,t],i)=>{const b=el('button',v===value?'on':'',t);b.type='button';b.setAttribute('aria-pressed',v===value);b.style.animationDelay=Math.min(i,10)*.03+.15+'s';b.onclick=()=>{done(v);close()};return b}))};
search.oninput=draw;search.onkeydown=e=>{if(e.key=='Enter'){e.preventDefault();done(search.value.trim());close()}};draw();
dlg.classList.toggle('calm',calm());dlg.showModal();vines();ls.querySelector('.on')?.scrollIntoView({block:'nearest'});(ls.querySelector('.on')||ls.firstChild)?.focus({preventScroll:true})}
const fire=e=>{e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))};
const nameOf=s=>({ty:'چه نوع ملکی؟',d:'خرید یا اجاره؟',b:'چند خوابه؟',days:'فایل‌های کدام بازه؟',sort:'به چه ترتیبی؟'})[s.name]||s.getAttribute('aria-label')||'انتخاب کنید';
// هر <select> یک دکمه می‌شود؛ مقدار همچنان در خود select می‌ماند تا فرم‌ها تغییری نکنند
for(const s of document.querySelectorAll('select')){const b=el('button','pkb');b.type='button';b.setAttribute('aria-haspopup','dialog');
const sync=()=>b.textContent=s.selectedOptions[0]?.text||'انتخاب کنید';
for(const prop of['value','selectedIndex']){const d=Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,prop);Object.defineProperty(s,prop,{configurable:true,get(){return d.get.call(this)},set(v){d.set.call(this,v);sync()}})}
s.addEventListener('change',sync);s.form?.addEventListener('reset',()=>setTimeout(sync));new MutationObserver(sync).observe(s,{childList:true,subtree:true});
b.onclick=()=>open(b,nameOf(s),[...s.options].map(o=>[o.value,o.text]),s.value,v=>{s.value=v;fire(s)});
s.after(b);s.classList.add('pkh');s.tabIndex=-1;s.setAttribute('aria-hidden','true');sync()}
// کادر محله: لمس هر جای آن همان پنجره را باز می‌کند (datalist روی گوشی باز نمی‌شد)
const hood=document.querySelector('input[list="nkh"]');if(hood){hood.removeAttribute('list');hood.readOnly=true;hood.inputMode='none';hood.classList.add('pkb','pki');hood.setAttribute('aria-haspopup','dialog');
const go=()=>{const all=[...document.querySelectorAll('#nkh option')].map(o=>o.value);open(hood,'کدام محله؟',[['','همه‌ی محله‌ها'],...all.map(v=>[v,v])],hood.value,v=>{hood.value=v;fire(hood)},true)};
hood.onclick=go;hood.onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();go()}}}})();
