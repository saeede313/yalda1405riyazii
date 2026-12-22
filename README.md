# شبِ ریاضیِ یلدا (Yalda Math Game)

چالش تعاملی شب یلدا با شش معمای کوتاه ریاضی، تصویرسازی‌های هندسی روی Canvas و محاسبه‌ی امتیاز و لقب نهایی.

## اجرای محلی (Local Development)

```bash
npm install
npm run dev
```

ساخت نسخه‌ی نهایی برای انتشار:

```bash
npm run build
```

## انتشار روی GitHub و Netlify

1. پروژه را از طریق دکمه‌ی **GitHub** روی یک مخزن (Repository) جدید در گیت‌هاب ذخیره کنید.
2. وارد [Netlify](https://app.netlify.com) شوید و روی **Add new site → Import an existing project** کلیک کنید.
3. **GitHub** را انتخاب کنید و مخزن همین پروژه را وصل کنید.
4. فایل `netlify.toml` تنظیمات را به‌صورت خودکار انجام می‌دهد:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
   - **Node version:** `22`
5. روی **Deploy site** کلیک کنید تا لینک عمومی بازی آماده شود. از این به بعد هر تغییری که در گیت‌هاب Push کنید، به‌صورت خودکار روی Netlify به‌روزرسانی می‌شود.
