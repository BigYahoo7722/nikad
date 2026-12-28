(()=>{const R=document.documentElement;try{if(sessionStorage.nki)return;sessionStorage.nki=1}catch(e){}
if(R.classList.contains('lite')||matchMedia('(prefers-reduced-motion:reduce)').matches||location.hash)return;
const o=document.createElement('div');o.id='nki';o.setAttribute('aria-hidden','true');
const b=(x,y,w,d)=>`<g class="b" style="animation-delay:${d}s"><path d="M${x} 200V${y}h${w}V200z"/><path class="wn" d="M${x+9} ${y+12}h8v9h-8zM${x+w-17} ${y+12}h8v9h-8zM${x+9} ${y+32}h8v9h-8z"/></g>`;
o.innerHTML=`<svg viewBox="0 0 240 220"><circle class="sn" cx="120" cy="80" r="24"/>${b(52,140,40,.55)}${b(98,112,46,.7)}${b(150,150,38,.85)}<path class="ar" pathLength="1" d="M30 200V110C30 55 85 30 120 10c35 20 90 45 90 100v90"/><path class="ar" pathLength="1" d="M14 201h212"/></svg><strong>نیکاد</strong><span>مشاور املاک مشهد</span><small>برای ورود لمس کنید</small>`;
const end=()=>o.remove();o.onclick=end;addEventListener('keydown',end,{once:true});document.body.appendChild(o);setTimeout(end,3300)})();
