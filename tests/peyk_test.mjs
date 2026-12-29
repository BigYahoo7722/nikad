// کد گوگل با سرویس‌های شبیه‌سازی‌شده اجرا و به آن حمله می‌شود
import fs from 'fs';import vm from 'vm';import crypto from 'crypto';
const props={BOT_TOKEN:'SECRET-TOKEN'},cache={},sent=[];let updates=[{update_id:1,message:{chat:{id:-100,type:'group'}}}],now=1e12,fail=false;
const signed=b=>[...b].map(x=>x>127?x-256:x);
const g={Date:{now:()=>now},Utilities:{DigestAlgorithm:{},Charset:{},getUuid:()=>crypto.randomUUID(),computeHmacSha256Signature:(s,k)=>signed(crypto.createHmac('sha256',k).update(s).digest()),computeDigest:(_,s)=>signed(crypto.createHash('sha256').update(s).digest()),base64Decode:s=>signed(Buffer.from(s,'base64')),newBlob:b=>b},
PropertiesService:{getScriptProperties:()=>({getProperty:k=>props[k]??null,setProperty:(k,v)=>props[k]=v})},CacheService:{getScriptCache:()=>({get:k=>cache[k]??null,put:(k,v)=>cache[k]=v})},LockService:{getScriptLock:()=>({waitLock(){},releaseLock(){}})},
ContentService:{MimeType:{},createTextOutput:t=>({setMimeType:()=>JSON.parse(t)})},ScriptApp:{getProjectTriggers:()=>[],newTrigger:()=>({timeBased:()=>({everyMinutes:()=>({create(){}})})})},
UrlFetchApp:{fetch:(u,o)=>{if(fail)throw new Error('DNS '+u);const m=u.split('/').pop();sent.push([m,o.payload]);return{getContentText:()=>JSON.stringify({ok:true,result:m=='getUpdates'?updates:{message_id:7}})}}}};
vm.createContext(g);vm.runInContext(fs.readFileSync(new URL('../apps-script/Code.gs',import.meta.url),'utf8'),g);
let n=0,bad=0;const ok=(name,c)=>{n++;if(!c){bad++;console.log('FAIL',name)}};
const post=b=>g.doPost({postData:{contents:JSON.stringify(b)}});
const solve=c=>{let i=0;while(parseInt(crypto.createHash('sha256').update(c+':'+i).digest('hex').slice(0,8),16)>>>19)i++;return i};
const make=(o={})=>{const c=g.doGet().c;now+=5000;return{c,nonce:solve(c),name:'علی',phone:'۰۹۱۵۱۲۳۴۵۶۷',note:'ببینید https://evil.com و @someone',photos:1,...o}};
g.setup();ok('setup finds group',props.CHAT_ID=='-100'&&props.SECRET);
let req=make(),r=post(req);const msg=sent.at(-1)[1];
ok('accepted',r.ok&&r.ticket);ok('links and mentions defused',!/https:|evil\.com|@/.test(msg.text)&&msg.text.includes('09151234567'));ok('protected',msg.protect_content=='true');
ok('replay',!post(req).ok);
ok('forged challenge',!post({...make(),c:now+'.a.deadbeef'}).ok);
ok('wrong work',!post({...make(),nonce:-1}).ok);
const base=make(),fast=g.doGet().c;ok('too fast',!post({...base,c:fast,nonce:solve(fast)}).ok);
const old=make();now+=19e5;ok('expired',!post(old).ok);
sent.length=0;ok('honeypot',post({...make(),web:'x'}).ok&&!sent.length);
ok('bad phone',!post(make({phone:'12'})).ok);
r=post(make({phone:'09350000000'}));const jpg=Buffer.from([255,216,255,0]).toString('base64');
ok('photo ok',post({type:'photo',ticket:r.ticket,i:1,data:jpg}).ok&&sent.at(-1)[0]=='sendPhoto');
ok('photo twice',!post({type:'photo',ticket:r.ticket,i:1,data:jpg}).ok);
ok('photo beyond count',!post({type:'photo',ticket:r.ticket,i:2,data:jpg}).ok);
ok('forged ticket',!post({type:'photo',ticket:r.ticket.replace('.1.','.5.'),i:2,data:jpg}).ok);
r=post(make({phone:'09360000000'}));ok('not a jpeg',!post({type:'photo',ticket:r.ticket,i:1,data:Buffer.from('<script>').toString('base64')}).ok);
for(let i=0;i<3;i++)post(make({phone:'09900000000'}));ok('per phone limit',!post(make({phone:'09900000000'})).ok);
fail=true;const e=post(make({phone:'09120000000'}));fail=false;ok('token never leaks',e.error&&!JSON.stringify(e).includes('SECRET-TOKEN'));
updates=[1,2].map(i=>({update_id:10+i,callback_query:{id:'q'+i,data:'take',from:{first_name:'مشاور'+i},message:{message_id:7,text:'x',chat:{id:-100}}}}));
sent.length=0;g.poll();const edits=sent.filter(s=>s[0]=='editMessageText');ok('first taker wins',edits.length==1&&edits[0][1].text.includes('مشاور1')&&props.OFF=='13');
console.log(`PEYK: ${n-bad} / ${n}`);process.exit(bad?1:0);
