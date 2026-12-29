/* پیک نیکاد — درخواست سایت به گروه تلگرام. هیچ رمزی در این کد نیست و اطلاعات مشتری ذخیره نمی‌شود. */
const P = PropertiesService.getScriptProperties();
const LIM = { bits: 13, minAge: 3000, maxAge: 18e5, perPhone: 3, perHour: 30, perDay: 150, photos: 5, bytes: 15e5 };
const hex = b => b.map(x => ((x + 256) % 256).toString(16).padStart(2, '0')).join('');
const sign = s => hex(Utilities.computeHmacSha256Signature(s, P.getProperty('SECRET')));
const sha = s => hex(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, s, Utilities.Charset.UTF_8));
const no = m => { const e = new Error(m); e.pub = m; throw e; };
const out = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);

function tg(method, payload) {
  const call = () => JSON.parse(UrlFetchApp.fetch('https://api.telegram.org/bot' + P.getProperty('BOT_TOKEN') + '/' + method,
    { method: 'post', payload: payload, muteHttpExceptions: true }).getContentText());
  let r = call();
  const moved = r.parameters && r.parameters.migrate_to_chat_id; // گروه به سوپرگروه تبدیل شده
  if (moved) { P.setProperty('CHAT_ID', String(moved)); payload.chat_id = String(moved); r = call(); }
  if (!r.ok) no('ارسال به مشاوران ناموفق بود. تلفنی تماس بگیرید.');
  return r.result;
}

/* لایه‌ی ۱: چالش امضاشده و یک‌بارمصرف */
function doGet() {
  const c = Date.now() + '.' + Utilities.getUuid().slice(0, 8);
  return out({ c: c + '.' + sign(c), bits: LIM.bits });
}

function doPost(e) {
  try {
    const raw = e.postData.contents;
    if (raw.length > 2.1e6) no('حجم زیاد است.');
    const b = JSON.parse(raw);
    return out(b.type === 'photo' ? photo(b) : request(b));
  } catch (x) { return out({ error: x.pub || 'درخواست پذیرفته نشد.' }); } // متن خطای داخلی هرگز برنمی‌گردد
}

function request(b) {
  if (b.web) return { ok: true, code: 'NK-R000000', ticket: '' }; // لایه‌ی ۲: تله‌ی ربات
  const [ts, rnd, sig] = String(b.c).split('.'), age = Date.now() - ts;
  if (sig !== sign(ts + '.' + rnd)) no('صفحه را تازه کنید.');
  if (!(age >= LIM.minAge && age <= LIM.maxAge)) no('فرم خیلی سریع یا خیلی دیر فرستاده شد. دوباره امتحان کنید.');
  // لایه‌ی ۳: اثبات کار؛ هر ارسال برای مهاجم هزینه دارد
  if (parseInt(sha(b.c + ':' + b.nonce).slice(0, 8), 16) >>> (32 - LIM.bits) !== 0) no('بررسی امنیتی ناموفق بود.');
  // لایه‌ی ۴: پاک‌سازی سخت‌گیرانه و بی‌اثر کردن لینک و منشن
  const clean = (v, n) => String(v || '').replace(/[\u0000-\u0009\u000b-\u001f\u200b\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, '')
    .replace(/(https?:\/\/|www\.|t\.me\/|tg:\/\/)/gi, '[لینک] ').replace(/(\w)\.(?=[a-z]{2,}\b)/gi, '$1[.]').replace(/@/g, '＠').trim().slice(0, n);
  const name = clean(b.name, 60), note = clean(b.note, 800), listing = clean(b.listing, 200);
  const phone = String(b.phone || '').replace(/[۰-۹]/g, c => c.charCodeAt(0) - 1776).replace(/[٠-٩]/g, c => c.charCodeAt(0) - 1632).replace(/[\s()-]/g, '');
  if (name.length < 2 || !/^\+?\d{8,14}$/.test(phone)) no('نام و شماره‌ی تلفن را درست وارد کنید.');
  const count = Math.min(LIM.photos, Math.max(0, b.photos | 0));
  // لایه‌ی ۵: یک‌بارمصرف بودن و سقف ارسال (هر شماره، هر ساعت، هر روز)
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const C = CacheService.getScriptCache(), hour = Math.floor(Date.now() / 36e5), today = Math.floor(Date.now() / 864e5);
    const pk = 'p' + sha(phone) + hour, hk = 'h' + hour, day = (P.getProperty('DAY') || '').split(':');
    const d = +day[0] === today ? +day[1] : 0, h = +C.get(hk) || 0, p = +C.get(pk) || 0;
    if (C.get('c' + sig)) no('این درخواست قبلاً ثبت شده است.');
    if (p >= LIM.perPhone || h >= LIM.perHour || d >= LIM.perDay) no('تعداد درخواست‌ها زیاد است. بعداً امتحان کنید یا تماس بگیرید.');
    C.put('c' + sig, '1', 21600); C.put(pk, String(p + 1), 3600); C.put(hk, String(h + 1), 3600); P.setProperty('DAY', today + ':' + (d + 1));
  } finally { lock.releaseLock(); }
  const code = 'NK-R' + String(parseInt(sha(Utilities.getUuid()).slice(0, 8), 16) % 1e6).padStart(6, '0');
  // لایه‌ی ۶: protect_content جلوی فوروارد و ذخیره‌ی اطلاعات مشتری را می‌گیرد
  const m = tg('sendMessage', {
    chat_id: P.getProperty('CHAT_ID'), protect_content: 'true', disable_web_page_preview: 'true',
    reply_markup: JSON.stringify({ inline_keyboard: [[{ text: '🙋 من پیگیری می‌کنم', callback_data: 'take' }]] }),
    text: '🔔 درخواست تازه  ' + code + '\n\n👤 ' + name + '\n📞 ' + phone + '\n🏠 ' + (listing || 'مشاوره‌ی عمومی') + '\n📝 ' + (note || '—') + '\n🖼 ' + count + ' عکس'
  });
  const t = [code, m.message_id, count, Date.now() + 9e5].join('.');
  return { ok: true, code: code, ticket: count ? t + '.' + sign(t) : '' };
}

/* لایه‌ی ۷: عکس فقط با بلیت امضاشده، در مهلت، هر شماره یک بار، و فقط JPEG واقعی */
function photo(b) {
  const a = String(b.ticket).split('.'), sig = a.pop(), [code, mid, count, until] = a;
  const i = b.i | 0;
  if (sig !== sign(a.join('.')) || Date.now() > +until || i < 1 || i > +count) no('اجازه‌ی ارسال عکس معتبر نیست.');
  const C = CacheService.getScriptCache(), key = 'u' + code + '.' + i;
  if (C.get(key)) no('این عکس قبلاً رسیده است.');
  const bytes = Utilities.base64Decode(String(b.data));
  if (bytes.length > LIM.bytes || (bytes[0] & 255) !== 255 || (bytes[1] & 255) !== 216) no('فقط عکس معتبر پذیرفته می‌شود.');
  C.put(key, '1', 21600);
  tg('sendPhoto', { chat_id: P.getProperty('CHAT_ID'), protect_content: 'true', reply_to_message_id: mid, caption: code + ' — عکس ' + i, photo: Utilities.newBlob(bytes, 'image/jpeg', 'p.jpg') });
  return { ok: true };
}

/* دکمه‌ی «من پیگیری می‌کنم»: هر دقیقه بررسی می‌شود */
function poll() {
  const ups = tg('getUpdates', { offset: P.getProperty('OFF') || '0', allowed_updates: JSON.stringify(['callback_query']) });
  const C = CacheService.getScriptCache();
  ups.forEach(u => {
    P.setProperty('OFF', String(u.update_id + 1));
    const q = u.callback_query;
    if (!q || !q.message || String(q.message.chat.id) !== P.getProperty('CHAT_ID') || q.data !== 'take') return;
    const key = 't' + q.message.message_id;
    try {
      if (!C.get(key)) {
        const who = [q.from.first_name, q.from.last_name].filter(Boolean).join(' ').slice(0, 60);
        tg('editMessageText', { chat_id: P.getProperty('CHAT_ID'), message_id: String(q.message.message_id), text: q.message.text + '\n\n✅ پیگیری: ' + who });
        C.put(key, '1', 21600);
      }
      tg('answerCallbackQuery', { callback_query_id: q.id, text: 'ثبت شد' });
    } catch (x) {} // پاسخ دیرهنگام به دکمه را تلگرام رد می‌کند
  });
}

/* یک بار اجرا کنید: گروه را پیدا می‌کند، رمز امضا می‌سازد و زمان‌بند را می‌گذارد */
function setup() {
  if (!P.getProperty('BOT_TOKEN')) throw new Error('اول BOT_TOKEN را در Script Properties بگذارید.');
  tg('deleteWebhook', {});
  if (!P.getProperty('SECRET')) P.setProperty('SECRET', Utilities.getUuid() + Utilities.getUuid());
  const g = tg('getUpdates', {}).map(u => (u.message || u.my_chat_member || {}).chat).filter(c => c && /group/.test(c.type)).pop();
  if (g) P.setProperty('CHAT_ID', String(g.id));
  if (!P.getProperty('CHAT_ID')) throw new Error('در گروه /start@NikadFileBot بفرستید و setup را دوباره اجرا کنید.');
  ScriptApp.getProjectTriggers().forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('poll').timeBased().everyMinutes(1).create();
  tg('sendMessage', { chat_id: P.getProperty('CHAT_ID'), text: '✅ پیک نیکاد فعال شد. درخواست‌های سایت اینجا می‌آید.' });
}
