طريقة التشغيل (حوالي 5 دقايق)

أولاً: ربط غوغل شيت
1. افتح sheets.new لتعمل ملف جديد.
2. من القائمة: الإضافات (Extensions) ثم Apps Script.
3. امسح الموجود، والصق محتوى ملف Code.gs، واضغط حفظ.
4. اضغط Deploy ثم New deployment، واختر النوع Web app.
5. Execute as: Me
   Who has access: Anyone
6. اضغط Deploy ووافق على الصلاحيات. (إذا طلع تحذير إن التطبيق غير موثّق:
   Advanced ثم Go to project، لأنه كودك إنت.)
7. انسخ رابط Web app (بينتهي بـ /exec).

ثانياً: حط الرابط بالموقع
افتح script.js وبدّل PASTE_YOUR_URL_HERE بالرابط، وخلي علامتي التنصيص.

ثالثاً: انشر الموقع
افتح app.netlify.com/drop واسحب عليه مجلد الموقع (فيه index.html و style.css و script.js)،
وبعدين ابعت الرابط يلي بيطلعلك لأخوك.

ملاحظة: إذا عدّلت Code.gs بعدين: Deploy ثم Manage deployments ثم Edit ثم New version.
