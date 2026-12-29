/* حالت تیره: پیرو دستگاه، با دکمه‌ی دستی در سربرگ */
(()=>{const R=document.documentElement;let t;try{t=localStorage.nk_theme}catch(e){}
R.dataset.theme=t||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');
addEventListener('DOMContentLoaded',()=>{const w=document.querySelector('header .w');if(!w)return;const b=document.createElement('button');b.type='button';b.id='th';
const name=()=>{const d=R.dataset.theme=='dark';b.textContent=d?'☀':'☾';b.setAttribute('aria-label',d?'حالت روشن':'حالت تیره')};
b.onclick=()=>{R.dataset.theme=R.dataset.theme=='dark'?'light':'dark';try{localStorage.nk_theme=R.dataset.theme}catch(e){}name()};name();w.append(b)})})();
