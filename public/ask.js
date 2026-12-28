/* میز پرسش دستیار: موضوع ← سؤال ← پاسخ ← قدم بعدی */
(()=>{const $=i=>document.getElementById(i),box=$('qk'),bt=$('bt');if(!box)return;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e},btn=(c,x,f)=>{const b=el('button',c,x);b.type='button';b.onclick=f;return b};
const ORDER=['دفتر','خرید','فروش','رهن و اجاره','قرارداد و سند','کمیسیون و هزینه','کار با سایت','سایر'];
const NEXT={'دفتر':['راه‌های تماس','ct'],'خرید':['باز کردن طاق‌یاب','list'],'رهن و اجاره':['باز کردن طاق‌یاب','list'],'فروش':['سپردن ملک','fl']};
let all=[],cat='';const seen=new Set;
const go=id=>{$('bx').click();$(id).scrollIntoView({behavior:'smooth'})};
function pick(f){seen.add(f.id);say(f.q[0],'u');draw();setTimeout(()=>{const m=say(f.a,'b'),n=NEXT[f.c];if(n)m.append(btn('nx',n[0],()=>go(n[1])));$('ms').scrollTop=m.offsetTop-$('ms').offsetTop-60},250)}
function draw(){const cats=ORDER.filter(c=>all.some(f=>f.c==c));if(!cats.includes(cat))cat=cats[0]||'';
const tabs=el('div','tabs9');tabs.setAttribute('role','tablist');for(const c of cats){const b=btn('',c,()=>{cat=c;draw()});b.setAttribute('role','tab');b.setAttribute('aria-selected',c==cat);tabs.append(b)}
const list=el('div','list9');for(const f of all.filter(f=>f.c==cat))list.append(btn(seen.has(f.id)?'done':'',f.q[0],()=>pick(f)));
if(!all.length)list.append(el('p','','هنوز سؤالی ثبت نشده است.'));
const left=box.querySelector('.tabs9')?.scrollLeft||0;box.replaceChildren(tabs,list);tabs.scrollLeft=left}
async function load(){let F=[];try{const r=await fetch('faq.json',{cache:'no-store'});if(r.ok)F=await r.json()}catch(e){F=FAQ}
const answers=new Set;all=F.filter(f=>f.q?.[0]&&!answers.has(f.a)&&answers.add(f.a)).map(f=>({...f,c:ORDER.includes(f.c)?f.c:'سایر'}));draw()}
bt.addEventListener('click',load)})();
