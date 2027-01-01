# TaskFlow

تطبيق المهام الصغير بتاع سلسلة **Claude Code من الصفر للاحتراف** على قناة [Shendoo Tech](https://www.youtube.com/@ShendooTech).

## شغّله

محتاج [Node.js](https://nodejs.org) إصدار 22.13 أو أحدث. مفيش أي مكتبات تتثبّت.

نزّل المشروع من زرار **Code** فوق، وبعدها **Download ZIP**. فُك الضغط، وافتح التيرمنال جوه الفولدر، واكتب:

```bash
npm start
```

وافتح http://localhost:3000

الاختبارات: `npm test`

عايز تبدأ المهام من جديد؟ اقفل السيرفر وامسح ملف `taskflow.db`.

## نسخة لكل حلقة

| الحلقة | هتعمل إيه | نزّل |
|---|---|---|
| 2 | زرار الحذف بايظ. خلّي Claude Code يلاقي السبب ويصلّحه | [ep02-start](https://github.com/shendootech/taskflow/archive/refs/tags/ep02-start.zip) |

نسخة كل حلقة جديدة بتنزل هنا معاها، كل خميس.

## الملفات

```
server.js        نقطة البداية
server/db.js     قاعدة البيانات SQLite
server/tasks.js  إضافة المهام وحذفها في السيرفر
server/login.js  اسم المستخدم
web/index.html   أول صفحة بتفتح
web/app.js       تشغيل الصفحة
web/tasks.js     المهام في الواجهة
web/style.css    الشكل
test/            الاختبارات
```

المشروع للتعليم: بيشتغل على جهازك بس، ومفيهوش تسجيل دخول حقيقي.
