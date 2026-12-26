<div align="center">

# نیکاد | Nikad

**وب‌سایت املاک مشهد با پنل مدیریت و ربات‌های پایتون، بدون سرور**
**A serverless real estate website for Mashhad, with an admin panel and Python bots**

[فارسی](#فارسی) • [English](#english)

</div>

---

<div dir="rtl">

## فارسی

### امکانات
**سایت:** فهرست و فیلتر ملک‌ها، جستجوی متنی، دستیار پاسخ‌گو، نمایش تمام‌صفحه‌ی عکس و پلان، ویدیو و فرم مشاوره.

**پنل مدیریت:** مدیریت ملک‌ها، دستیار و تنظیمات؛ نوار آپلود با سرعت و زمان باقی‌مانده؛ ساخت ملک از متن آگهی؛ تأیید و رد گروهی پیشنهادها.

**ربات‌ها (آزمایشی):** هر ۶ ساعت ملک‌های مشهد را از منبع‌های دارای اجازه جمع می‌کنند، ملک‌های حذف‌شده را بررسی می‌کنند، فایل‌های اضافه را پاک می‌کنند و به زبان ساده گزارش می‌دهند.

### چطور کار می‌کند
۱. مدیر در `panel.html` تغییری می‌دهد.
۲. پنل فرمان را در `inbox/` می‌گذارد.
۳. ربات در GitHub Actions آن را بررسی، اعمال و منتشر می‌کند (معمولاً ۱ تا ۳ دقیقه).

</div>

### ساختار | Structure

```
core.py                 data rules
bot/bot.py              panel command bot
bot/collect_run.py      collector entry point
bot/collector.py        source adapters
bot/browser.py          Chrome mode
bot/office.py           inspector, cleaner, guard, report
collector.json          source list
public/                 website and admin panel
tools/                  CSP and credential generators
tests/                  automated tests
docs/                   design and collector guides
.github/workflows/      nikad-bot.yml, nikad-collector.yml
```

<div dir="rtl">

### راه‌اندازی اولیه
۱. مخزن **عمومی** بسازید و همه‌ی فایل‌ها را با همین ساختار آپلود کنید.
۲. در Settings ← Pages، مقدار Source را **GitHub Actions** بگذارید.
۳. در Settings ← Actions ← General، گزینه‌ی **Read and write permissions** را فعال کنید.
۴. نام کاربری و رمز بسازید و فایل خروجی را **هرگز** در مخزن نگذارید. فایل `public/auth.json` را commit کنید و اگر `public/vault.json` از قبل هست، پاکش کنید:

</div>

```bash
python3 tools/make_credentials.py --out ../nikad-credentials.txt
```

<div dir="rtl">

۵. یک توکن Fine-grained فقط برای همین مخزن با دسترسی **Contents: Read and write** بسازید.
۶. وارد `panel.html` شوید و توکن را یک بار وارد کنید.

### افزودن منبع
فقط سایتی را در `collector.json` ثبت کنید که صاحبش اجازه داده باشد؛ اجازه باید نمایش و نگهداری نسخه‌ی سبک عکس‌ها را هم شامل شود. راهنما: [`docs/COLLECTOR.md`](docs/COLLECTOR.md). برای آزمایش منبع: Actions ← nikad-collector ← Run workflow با تیک «فقط آزمایش».

ربات خودش را معرفی می‌کند، `robots.txt` را رعایت می‌کند و اگر سایت رد کند یا کپچا بدهد، متوقف می‌شود. هیچ ملکی بدون تأیید مدیر منتشر نمی‌شود.

### امنیت
- توکن با کلید ساخته‌شده از نام کاربری و رمز، رمزنگاری می‌شود (PBKDF2 و AES).
- صفحه‌ها سیاست امنیت محتوا (CSP) دارند و ربات فایل‌ها را اعتبارسنجی می‌کند.
- مخزن عمومی است: داده‌ها، پیشنهادهای تأییدنشده و تاریخچه برای همه قابل دیدن‌اند.
- اگر رمز لو رفت: توکن را فوراً باطل کنید و مرحله‌ی ۴ را دوباره انجام دهید.

### محدودیت‌ها
- سقف حجم GitHub Pages حدود ۱ گیگابایت است و قوانینش استفاده برای کسب‌وکار تجاری را محدود می‌کند. برای بهره‌برداری واقعی، هاست مناسب لازم است.
- فقط یک نام کاربری دارد و درخواست مشتری ذخیره نمی‌شود (ارسال با واتساپ یا تلگرام).
- دسترسی از داخل ایران باید جداگانه آزمایش شود.

</div>

---

## English

### Features
**Website:** property listings with filters, text search, an automated assistant, full-screen photo and floor plan viewer, video, and contact forms.

**Admin panel:** manage listings, assistant answers and settings; upload progress with speed and time left; turn pasted ad text into a listing; bulk approve or reject suggestions.

**Bots (experimental):** every 6 hours they collect Mashhad listings from permitted sources, check for removed listings, clean up unused files and write a plain-language report.

### How it works
1. The manager makes a change in `panel.html`.
2. The panel writes a command to `inbox/`.
3. A GitHub Actions bot validates, applies and deploys it (usually 1–3 minutes).

### Setup
1. Create a **public** repository and upload all files, keeping the folder structure.
2. In Settings → Pages, set Source to **GitHub Actions**.
3. In Settings → Actions → General, enable **Read and write permissions**.
4. Generate login credentials with the command above. **Never** commit the output file. Commit `public/auth.json`, and delete `public/vault.json` if it exists.
5. Create a fine-grained token for this repository only, with **Contents: Read and write**.
6. Sign in at `panel.html` and enter the token once.

### Adding a source
Only add a site to `collector.json` if its owner has given permission, including showing its photos and keeping light copies of them. See [`docs/COLLECTOR.md`](docs/COLLECTOR.md). To test a source: Actions → nikad-collector → Run workflow with the test box ticked.

The collector identifies itself, respects `robots.txt`, and stops when a site refuses it or shows a CAPTCHA. Nothing is published without the manager’s approval.

### Security
- The token is encrypted with a key derived from the username and password (PBKDF2 and AES).
- Pages use a Content Security Policy, and the bot validates uploaded files.
- The repository is public: data, unapproved suggestions and history are visible to anyone.
- If credentials leak, revoke the token immediately and repeat step 4.

### Limitations
- GitHub Pages sites are limited to about 1 GB, and its terms restrict use for commercial business. Production use needs suitable hosting.
- There is a single login, and customer requests are not stored (they go through WhatsApp or Telegram).
- Access from inside Iran must be tested separately.

---

## Tests | آزمایش‌ها

```bash
python3 tests/bot_test.py
python3 tests/collector_test.py                       # needs Playwright
python3 tests/e2e_github.py path/to/credentials.txt   # needs Playwright and ffmpeg
```

## Credits

[unslop](https://github.com/heydamir/unslop) (CC BY 4.0) • [genjutsu](https://github.com/AThevon/genjutsu) • [marketingskills](https://github.com/coreyhaines31/marketingskills) (MIT) • Vazirmatn font (OFL)
