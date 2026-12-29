/* طاق پنجره‌ها و «درخواست بازدید»: راه‌های ارتباط که از پنل ویرایش می‌شوند */
(()=>{const $=i=>document.getElementById(i),el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const calm=()=>document.documentElement.classList.contains('lite')||matchMedia('(prefers-reduced-motion:reduce)').matches,RISE=84;
/* تاج (عنوان) ثابت، بدنه پیمایشی، و دکمه‌ی بستن گوهرِ رأس طاق است؛ هیچ‌کدام روی دیگری نمی‌افتد */
function arch(d,kind,title,key){const ap=el('div','ap'),crown=el('div','crown'),sc=el('div','sc');
for(const n of[...d.children])if(n!==key&&n!==title&&!n.matches('.dh'))sc.append(n);d.querySelector('.dh')?.remove();crown.append(title);
const NS='http://www.w3.org/2000/svg',svg=document.createElementNS(NS,'svg'),m='am-'+kind;svg.setAttribute('class','af');svg.setAttribute('aria-hidden','true');
const draw=`<path class="dr" pathLength="1"/><path class="dr" pathLength="1"/>`;
const layers=kind=='wood'?[['#4a2c14',15],['#8a5a30',11],['#a8743f',4,'60 7'],['#c99458',1,'17 29']]:[['#6d675c',15],['#c9c0ac',12,'25 3'],['#e2dac8',4,'11 3 8 6']];
svg.innerHTML=`<mask id="${m}" maskUnits="userSpaceOnUse" x="-20" y="-20" width="3000" height="3000">${draw}</mask><g mask="url(#${m})">${layers.map(([c,w,da])=>`<path class="fr" fill="none" stroke="${c}" stroke-width="${w}"${da?` stroke-dasharray="${da}"`:''}/>`).join('')}</g>`;
ap.append(crown,sc,svg);key.className='ks '+kind;key.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg>';d.classList.add('ad');d.append(ap,key);
new ResizeObserver(()=>{const W=ap.offsetWidth,H=ap.offsetHeight;if(!W)return;const t=7.5,x=W/2,L=`M${x} ${H-t}H24Q${t} ${H-t} ${t} ${H-24}V${RISE}A${x-t} ${RISE-t} 0 0 1 ${x} ${t}`,R=`M${x} ${H-t}H${W-24}Q${W-t} ${H-t} ${W-t} ${H-24}V${RISE}A${x-t} ${RISE-t} 0 0 0 ${x} ${t}`;
svg.querySelectorAll('.fr').forEach(p=>p.setAttribute('d',L+' '+R));svg.querySelectorAll('.dr').forEach((p,i)=>p.setAttribute('d',i?R:L))}).observe(ap);
new MutationObserver(()=>{if(d.open)sc.scrollTop=0}).observe(d,{attributes:true,attributeFilter:['open']});
d.close=function(){if(!this.open||this.classList.contains('out'))return;this.classList.add('out');setTimeout(()=>{this.classList.remove('out');HTMLDialogElement.prototype.close.call(this)},calm()?0:320)};
d.addEventListener('cancel',e=>{e.preventDefault();d.close()});return sc}
arch($('dm'),'wood',$('dt'),$('dc0'));
const d=el('dialog');d.id='rq9';d.setAttribute('aria-labelledby','rt');const title=el('h3');title.id='rt';const key=el('button');key.type='button';key.setAttribute('aria-label','بستن');d.append(title,key);document.body.append(d);
const body=arch(d,'stone',title,key);key.onclick=()=>d.close();d.addEventListener('click',e=>{if(e.target===d)d.close()});
function row(href,name,detail){const a=el('a','row9');a.href=href;if(href.startsWith('https')){a.target='_blank';a.rel='noopener'}a.append(el('b','',name),el('span','',detail));return a}
function open(listing){const s=D.settings,list=[];
for(const line of String(s.phones||'').split('\n')){const m=en(line).match(/^(.*?)[:：]?\s*(\+?\d[\d\s-]{6,})\s*$/);if(m)list.push([m[1].trim()||'تماس',m[2].replace(/[\s-]/g,'')])}
const main=en(s.phone||'').replace(/[^\d+]/g,'');if(main&&!list.some(x=>x[1]==main))list.unshift(['دفتر نیکاد',main]);
const rows=list.map(([n,p])=>row('tel:'+p,n,p)),wa=waN(s.wa),text=encodeURIComponent(listing?`سلام، برای بازدید این ملک پیام می‌دهم: ${listing}`:'سلام، درخواست مشاوره دارم.');
if(wa)rows.push(row(`https://wa.me/${wa}?text=${text}`,'واتساپ','پیام آماده'));
if(s.tg)rows.push(row('https://t.me/'+encodeURIComponent(s.tg),'تلگرام','گفت‌وگو'));
title.textContent=listing?'درخواست بازدید':'درخواست مشاوره';
body.replaceChildren(el('p','mu9',listing.replace(/-/g,'\u2011')||'یکی از راه‌های ارتباط را انتخاب کنید.'),...rows,el('p','mu9',rows.length?'ساعت کاری: ۹ تا ۱۴ و ۱۷ تا ۲۲':'راه تماس هنوز ثبت نشده است؛ حضوری به دفتر بیایید: بلوار معلم، روبه‌روی پارک ملت.'));
if(!d.open)d.showModal()}
const want=el('button','btn want9','درخواست بازدید');want.type='button';want.onclick=()=>open(`${$('dt').textContent} — ${$('fc').textContent}`);$('df').before(want);
document.addEventListener('click',e=>{if(e.target.closest('header a.btn,#ct .want9')){e.preventDefault();e.stopPropagation();open('')}},true);
const cf=$('cf');if(cf){const b=el('button','btn g want9','درخواست مشاوره');b.type='button';cf.before(b)}})();
