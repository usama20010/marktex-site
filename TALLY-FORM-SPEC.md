# سبيك فورم Tally — Marktex

الهدف: فورم واحد بيجمع كل حاجة محتاجها قبل ما تبدأ شغل، من غير سيرفر ولا كود.
الوقت المتوقع: 5–10 دقايق على tally.so.

> الخطة المجانية في Tally (اتأكدت من صفحة الأسعار في 11 ديسمبر 2026): فورمات وردود غير محدودة، رفع ملفات (حد 10 ميجا للملف الواحد على المجاني)، إشعارات إيميل لنفسك، ربط Google Sheets، 45+ لغة ودعم RTL. الترجمة التلقائية للفورم نفسه (نسخة لكل لغة بضغطة) ميزة Pro، فلو عايز نسخة عربية كاملة اعمله فورم تاني بالعربي.

---

## 1) الخطوات السريعة

1. ادخل tally.so → اعمل حساب بـ إيميل الشركة.
2. New form → Blank form.
3. سمّي الفورم: **Marktex — CV request**.
4. ضيف الحقول من الجدول تحت (نفس الترتيب).
5. في Settings: خلّي "Require login" مقفول، وفعّل "Show progress bar" لو حابب.
6. صفحة الشكر (Thank you page): اكتب — "Got it. We'll message you on WhatsApp within [REPLY_TIME]. Send your CV file here if you didn't attach it: [WHATSAPP]".
7. Publish.
8. Share → Copy link → حط اللينك في `content.js` في `FORM_URL` (ده الفورم العربي، لأنه الأساسي في الموقع).
9. لو عملت نسخة إنجليزية: حط لينكها في `FORM_URL_EN`.
10. جرّب الفورم بنفسك مرة واحدة، وشوف الرد وصل فين.

---

## 2) الحقول

| # | النوع في Tally | إلزامي | السؤال (EN) | السؤال (AR) | ملاحظات |
|---|---|---|---|---|---|
| 1 | Short answer | ✅ | Full name (as on your CV) | الاسم الكامل (زي ما هو في السيرة) | |
| 2 | Phone number | ✅ | WhatsApp number | رقم واتساب | فعّل اختيار الدولة، واكتب في الوصف: "International format, e.g. +966 55 000 0000" |
| 3 | Email | ❌ | Email (optional) | الإيميل (اختياري) | |
| 4 | Short answer | ✅ | Target role | الوظيفة اللي بتستهدفها | مثال في الوصف: Procurement Officer |
| 5 | Multiple choice | ✅ | Applying in | بلد التقديم | Saudi Arabia / UAE / Qatar / Kuwait / Bahrain / Oman / Other |
| 6 | Multiple choice | ✅ | CV language | لغة السيرة | English / Arabic / Both |
| 7 | Multiple choice | ✅ | Package | الباقة | CV Rebuild — [CURRENCY] [PRICE_1] / CV + Target Role — [CURRENCY] [PRICE_2] / Gulf Job Pack — [CURRENCY] [PRICE_3] / Not sure yet — tell me what fits |
| 8 | File upload | ✅ | Upload your CV | ارفع سيرتك الذاتية | PDF / DOC / DOCX. اكتب في الوصف: "Max 10 MB. Any format is fine, even a photo of a printed CV." |
| 9 | URL | ❌ | Job ad link | لينك إعلان الوظيفة | |
| 10 | Long answer | ❌ | Or paste the job ad text | أو الصق نص إعلان الوظيفة | لو مفيش لينك |
| 11 | Date | ❌ | Deadline or interview date | آخر ميعاد للتقديم أو تاريخ المقابلة | |
| 12 | Long answer | ❌ | Anything else we should know | أي حاجة تانية نحتاج نعرفها | |
| 13 | Multiple choice | ❌ | How did you find us? | عرفتنا منين؟ | LinkedIn / Snapchat / Google / Friend or colleague / Other — مهم عشان تعرف أي قناة بتجيب ناس |
| 14 | Checkbox (single) | ✅ | I agree to be contacted on WhatsApp about this request. | موافق إننا نكلمك على واتساب بخصوص الطلب. | موافقة صريحة، مفيدة قانونيًا |
| 15 | Checkbox (single) | ❌ | You may use my CV before/after anonymously as an example. | ممكن تستخدموا السيرة قبل/بعد بشكل مجهول كمثال. | سيبها غير مفعّلة افتراضيًا |
| 16 | Hidden field | — | source | المصدر | القيمة: `website` |

**نصيحة على الحقل 8:** لو العميل معندوش ملف، سيبه إلزامي برضه وحط في الوصف: "If you only have a LinkedIn profile, upload a screenshot or paste the link in the next field." عشان مايقفلش الفورم في وش حد.

---

## 3) الردود بتتخزن فين

**المكان الأساسي: لوحة Tally.** كل رد بيظهر في تبويب **Responses** جوه الفورم، وبتقدر تفتح رد واحد وتشوف الملف المرفوع وتنزّله.

**نسخة تلقائية في Google Sheet** (أنصح بيها جدًا):
1. افتح الفورم → **Integrations** → **Google Sheets**.
2. Connect → اختار حساب Google بتاع الشركة.
3. Create new sheet → اسمّه `Marktex — requests`.
4. من ساعتها كل رد جديد بيتضاف كصف جديد لوحده، والملفات بتتحفظ في Tally واللينك بيبقى في الصف.

**الصلاحيات:** خلي الشيت خاص (Private) وشير مع المحرر اللي بيشتغل على السير الذاتية بس، مش مع أي حد تاني.

---

## 4) الإشعارات

- **إيميل فوري لكل رد:** Settings → **Notifications** → فعّل الإشعار على إيميلك. كده أول ما حد يبعت، الإيميل يوصلك على طول.
- **ملخص يومي:** نفس المكان، اختار الـ digest لو مش عايز إيميل لكل رد.
- **واتساب:** Tally مابيبعتش واتساب لوحده. لو عايز إشعار واتساب: Integrations → **Webhook** (أو Zapier / Make) → ابعت الرد على خدمة بتحوّل الويب هوك لرسالة واتساب. ابدأ بالإيميل، وزود الواتساب بعدين لو الإيميل بقى كتير.
- **حد الردود:** الخطة المجانية غير محدودة، فمش محتاج توقف الفورم.

---

## 5) ربط الفورم بالموقع

- في `content.js`:
  - `FORM_URL: "https://tally.so/r/XXXXXX"` → الفورم يظهر مدمج جوه صفحة الطلب، وفيه زرار "Open the form in a new tab".
  - `FORM_URL_EN: "https://tally.so/r/YYYYYY"` (اختياري) → يظهر لما الزائر يبدّل للإنجليزي.
- لو `FORM_URL` فاضي، الموقع بيرجع تلقائيًا للفورم المدمج اللي بيبني رسالة واتساب/إيميل كاملة — يعني الصفحة شغالة من أول يوم حتى قبل ما الفورم يجهز.

---

## 6) قبل ما تنشر

- جرّب الفورم من الموبايل، وارفع سيرة تجريبية (وهمية) وشوف الملف وصل.
- اتأكد إن الإيميل إشعار بيوصل.
- غيّر `[REPLY_TIME]` و `[WHATSAPP]` في `content.js` قبل ما تنشر.
- لو عملت النسخة العربية: اتأكد إن اتجاه الفورم RTL من Settings → Appearance.
