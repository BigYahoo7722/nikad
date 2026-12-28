(()=>{const cr=document.querySelector('#bt .cr');if(cr)cr.insertAdjacentHTML('beforeend','<b></b><s></s><s></s><s></s>');
const box=document.getElementById('nkf');if(!box)return;
const HOODS=['معلم','پارک ملت','وکیل آباد','سجاد','احمدآباد','هاشمیه','هفت تیر','فرهنگ','صیاد شیرازی','دانشجو','قاسم آباد','الهیه','فلسطین','کوثر','هنرستان','آزادشهر'];
const fa=n=>n.toLocaleString('fa-IR'),k=s=>norm(String(s||'')).replace(/\s/g,''),num=v=>parseFloat(en(v||'').replace(/(\d)\/(\d)/g,'$1.$2').replace(/[,٬]/g,''))||0;
const money=v=>v>=1000?fa(v/1000)+' میلیارد':fa(v)+' میلیون';
const inp=(n,l,h='')=>`<label>${l}<input type="text" name="${n}" ${h}></label>`;
const chip=(n,l)=>`<label><input type="checkbox" name="${n}"><span>${l}</span></label>`;
box.innerHTML=`<form class="tq" autocomplete="off"><div class="say">دنبال <select name="ty" aria-label="نوع ملک">${box.dataset.ty}</select> برای
<div class="seg">${[['','همه'],['sale','خرید'],['rent','رهن و اجاره']].map((x,i)=>`<label><input type="radio" name="d" value="${x[0]}" ${i?'':'checked'}><span>${x[1]}</span></label>`).join('')}</div>
در <input type="text" name="h" list="nkh" placeholder="همه‌ی محله‌ها" aria-label="محله یا منطقه" size="13"> هستم.<datalist id="nkh"></datalist></div>
<div class="g3">${inp('q','خیابان یا کلیدواژه','placeholder="مثلاً: هاشمیه، نوساز"')}${inp('code','کد فایل','placeholder="NK-1234" dir="ltr"')}</div>
<details><summary>دقیق‌ترش کن: متراژ، بودجه و شرایط</summary><div class="g3">${inp('a1','حداقل متراژ','inputmode="decimal"')}${inp('a2','حداکثر متراژ','inputmode="decimal"')}${inp('p','سقف قیمت یا ودیعه (میلیون تومان)','inputmode="decimal"')}${inp('r','سقف اجاره‌ی ماهانه (میلیون)','inputmode="decimal"')}
<label>تعداد خواب<select name="b"><option value="0">فرقی ندارد</option>${[1,2,3,4].map(n=>`<option value="${n}">حداقل ${fa(n)}</option>`).join('')}</select></label>
<label>تاریخ ثبت فایل<select name="days"><option value="0">هر زمان</option><option value="1">امروز و دیروز</option><option value="7">هفته‌ی اخیر</option><option value="30">ماه اخیر</option></select></label></div>
<div class="ch">${chip('act','فقط فعال‌ها')+chip('ng','قابل مذاکره')+chip('pk','پارکینگ')+chip('el','آسانسور')+chip('sr','انباری')+chip('img','عکس‌دار')+chip('vd','ویدیودار')}</div></details>
<div class="ch" id="nkon"></div><div class="res"><output aria-live="polite"></output><select name="sort" aria-label="ترتیب"><option value="">جدیدترین</option><option value="p">ارزان‌ترین</option><option value="a">بزرگ‌ترین</option></select><div class="ch" style="margin:0"><button type="reset">پاک کردن</button></div></div></form>`;
const F=box.firstChild,E=F.elements,out=F.querySelector('output'),on=F.querySelector('#nkon');let last;
const NAMES={ty:'نوع',d:'معامله',h:'محله',q:'کلیدواژه',code:'کد',a1:'از متراژ',a2:'تا متراژ',p:'سقف قیمت',r:'سقف اجاره',b:'خواب',days:'تاریخ',act:'فعال',ng:'مذاکره',pk:'پارکینگ',el:'آسانسور',sr:'انباری',img:'عکس‌دار',vd:'ویدیودار'};
window.NKF=()=>{const v=Object.fromEntries(new FormData(F)),words=norm(v.q||'').split(' ').filter(Boolean),cd=en(v.code||'').replace(/\D/g,'');
const L=D.listings.filter(l=>{const place=k([l.h,l.ad,l.t].join(' ')),all=k([l.t,l.h,l.ad,l.s,...(l.am||[]).map(a=>AM[a])].join(' '));
return(!v.d||l.d==v.d)&&(!v.ty||(l.ty||'apartment')==v.ty)&&(!v.h||place.includes(k(v.h)))&&words.every(w=>all.includes(k(w)))&&(!cd||code(l.id).includes(cd))
&&(!num(v.a1)||l.a>=num(v.a1))&&(!num(v.a2)||(l.a&&l.a<=num(v.a2)))&&(!num(v.p)||l.p<=num(v.p))&&(!num(v.r)||(l.d=='rent'&&l.r<=num(v.r)))&&(!+v.b||l.b>=+v.b)
&&(!+v.days||(l.dt&&Date.now()-Date.parse(l.dt)<(+v.days+1)*864e5))&&(!v.act||!l.st||l.st=='active')&&['ng','pk','el','sr','vd'].every(x=>!v[x]||l[x])&&(!v.img||(l.img&&l.img.length))});
if(v.sort=='p')L.sort((a,b)=>(a.p||1e12)-(b.p||1e12));if(v.sort=='a')L.sort((a,b)=>(b.a||0)-(a.a||0));
cards(L);on.textContent='';for(const[n,x]of Object.entries(v)){if(!x||x=='0'||n=='sort')continue;const t=document.createElement('button');t.type='button';
t.textContent=NAMES[n]+(x=='on'?'':': '+(n=='ty'?E.ty.selectedOptions[0].text:n=='d'?(x=='rent'?'رهن و اجاره':'خرید'):(n=='p'||n=='r')&&num(x)?money(num(x)):x))+' ×';
t.onclick=()=>{const el=E[n];if(el.type=='checkbox')el.checked=false;else el.value=n=='b'||n=='days'?'0':'';NKF()};on.append(t)}
out.textContent=L.length?fa(L.length)+' فایل پیدا شد':'فایلی نبود؛ یک فیلتر را بردارید';if(last!==L.length){out.classList.remove('go');void out.offsetWidth;out.classList.add('go');last=L.length}
F.querySelector('#nkh').replaceChildren(...[...new Set([...D.listings.map(l=>l.h),...HOODS].filter(Boolean))].map(h=>new Option(h)))};
apply=NKF;F.oninput=NKF;F.onsubmit=e=>e.preventDefault();F.onreset=()=>setTimeout(NKF);
NKF()})();
