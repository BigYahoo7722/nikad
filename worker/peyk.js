// پیک نیکاد: درخواست سایت ← گروه تلگرام. هیچ داده‌ای ذخیره یا ثبت (log) نمی‌شود.
const SITE='https://bigyahoo7722.github.io',hits=new Map();
const H=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const en=s=>String(s).replace(/[۰-۹]/g,c=>c.charCodeAt(0)-1776).replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632);
const isImg=b=>(b[0]==255&&b[1]==216)||(b[0]==137&&b[1]==80)||(b[8]==87&&b[9]==69&&b[10]==66&&b[11]==80);
const hook=async t=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('nk'+t)))].map(x=>x.toString(16).padStart(2,'0')).join('');
async function tg(env,method,body){
  const json=!(body instanceof FormData);
  const r=await(await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/${method}`,{method:'POST',headers:json?{'content-type':'application/json'}:{},body:json?JSON.stringify(body):body})).json();
  if(!r.ok)throw new Error('telegram');return r.result}
export default{async fetch(req,env){
  const url=new URL(req.url),cors={'access-control-allow-origin':SITE,'vary':'origin'};
  const out=(o,s=200)=>new Response(JSON.stringify(o),{status:s,headers:{...cors,'content-type':'application/json'}});
  if(url.pathname=='/tg'){ // دکمه‌ی «من پیگیری می‌کنم»
    if(req.headers.get('x-telegram-bot-api-secret-token')!==await hook(env.BOT_TOKEN))return new Response('',{status:403});
    const q=(await req.json()).callback_query;
    if(q&&String(q.message?.chat?.id)===String(env.CHAT_ID)&&q.data=='take'){
      const who=[q.from.first_name,q.from.last_name].filter(Boolean).join(' ');
      await tg(env,'editMessageText',{chat_id:env.CHAT_ID,message_id:q.message.message_id,parse_mode:'HTML',text:H(q.message.text)+`\n\n✅ <b>پیگیری: ${H(who)}</b>`});
      await tg(env,'answerCallbackQuery',{callback_query_id:q.id,text:'به نام شما ثبت شد'})}
    return new Response('ok')}
  if(req.method=='OPTIONS')return new Response(null,{headers:{...cors,'access-control-allow-methods':'POST'}});
  if(req.method!='POST'||url.pathname!='/request')return out({error:'not found'},404);
  if(req.headers.get('origin')!==SITE)return out({error:'forbidden'},403);
  if(!env.CHAT_ID)return out({error:'گروه هنوز تنظیم نشده است.'},503);
  if(+req.headers.get('content-length')>12e6)return out({error:'حجم عکس‌ها زیاد است.'},413);
  const ip=req.headers.get('cf-connecting-ip')||'?',now=Date.now(),mine=(hits.get(ip)||[]).filter(t=>now-t<6e5);
  if(mine.length>=4)return out({error:'چند درخواست پشت سر هم فرستادید. ده دقیقه دیگر دوباره امتحان کنید.'},429);
  let f;try{f=await req.formData()}catch(e){return out({error:'فرم نامعتبر است.'},400)}
  const v=(k,n)=>String(f.get(k)||'').replace(/[\u0000-\u0009\u000b-\u001f\u202a-\u202e]/g,'').trim().slice(0,n);
  if(v('web',9))return out({ok:true,code:'NK-R000000'}); // تله‌ی ربات
  const name=v('name',60),phone=en(v('phone',20)).replace(/[\s()-]/g,''),note=v('note',800),listing=v('listing',200);
  if(name.length<2||!/^\+?\d{8,14}$/.test(phone))return out({error:'نام و شماره‌ی تلفن را درست وارد کنید.'},400);
  const photos=f.getAll('photo').filter(p=>typeof p!='string');
  if(photos.length>5)return out({error:'حداکثر ۵ عکس.'},400);
  for(const p of photos)if(p.size>2e6||!isImg(new Uint8Array(await p.slice(0,12).arrayBuffer())))return out({error:'فقط عکس تا ۲ مگابایت پذیرفته می‌شود.'},400);
  mine.push(now);hits.set(ip,mine);if(hits.size>500)hits.clear();
  const code='NK-R'+String(crypto.getRandomValues(new Uint32Array(1))[0]%1e6).padStart(6,'0');
  try{
    const m=await tg(env,'sendMessage',{chat_id:env.CHAT_ID,parse_mode:'HTML',reply_markup:{inline_keyboard:[[{text:'🙋 من پیگیری می‌کنم',callback_data:'take'}]]},
      text:`🔔 <b>درخواست تازه</b>  ${code}\n\n👤 ${H(name)}\n📞 ${H(phone)}\n🏠 ${H(listing||'مشاوره‌ی عمومی')}\n📝 ${H(note||'—')}\n🖼 ${photos.length} عکس`});
    let sent=0;for(const p of photos){const d=new FormData();d.set('chat_id',env.CHAT_ID);d.set('reply_parameters',JSON.stringify({message_id:m.message_id}));d.set('caption',`${code} — عکس ${++sent}`);d.set('photo',p,'p.jpg');await tg(env,'sendPhoto',d)}
    return out({ok:true,code})
  }catch(e){return out({error:'ارسال به مشاوران ناموفق بود. کمی بعد دوباره امتحان کنید یا تماس بگیرید.'},502)}
}};
