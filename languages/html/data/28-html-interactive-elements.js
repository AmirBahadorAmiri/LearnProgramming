(function () {
    const add = htmlGroup("28. HTML Interactive Elements");

    add(645,
        "Introduction to Interactive HTML",
        "در این درس «Introduction to Interactive HTML» را بررسی می‌کنیم. عناصر تعاملی محتوای جمع‌شونده، دیالوگ و پاپ‌اور را بدون جاوااسکریپت زیاد ممکن می‌کنند.",
        ["Introduction to Interactive HTML: details و summary محتوای بازشو می‌سازند و dialog پنجرهٔ گفتگو را مدیریت می‌کند.", "Introduction to Interactive HTML: Popover API و صفت‌های popover و popovertarget نمایش لایه‌های سبک را ساده می‌کنند.", "کاربرد عملی: ساخت FAQ، مودال، منوی کشویی، راهنما و پاپ‌اور."],
        "<!-- موضوع: Introduction to Interactive HTML -->\n<!-- موضوع: Introduction to Interactive HTML -->\n<details>\n  <summary>جزئیات بیشتر</summary>\n  <p>محتوای بازشونده بدون جاوااسکریپت.</p>\n</details>\n<dialog id=\"dlg\"><p>پنجرهٔ گفتگو</p><button type=\"button\" onclick=\"dlg.close()\">بستن</button></dialog>",
        "نتیجه: عنصر تعاملی بدون کد اضافه محتوای بازشو یا گفتگو را نمایش می‌دهد.",
        "برای عناصر تعاملی حالت فوکوس، بسته شدن با Esc و دسترس‌پذیری با صفحه‌کلید را در نظر بگیرید.",
        "html");

    add(646,
        "<details> Element",
        "در این درس «<details> Element» را بررسی می‌کنیم. عناصر تعاملی محتوای جمع‌شونده، دیالوگ و پاپ‌اور را بدون جاوااسکریپت زیاد ممکن می‌کنند.",
        ["<details> Element: details و summary محتوای بازشو می‌سازند و dialog پنجرهٔ گفتگو را مدیریت می‌کند.", "<details> Element: Popover API و صفت‌های popover و popovertarget نمایش لایه‌های سبک را ساده می‌کنند.", "کاربرد عملی: ساخت FAQ، مودال، منوی کشویی، راهنما و پاپ‌اور."],
        "<!-- موضوع: <details> Element -->\n<details><summary>جزئیات بیشتر</summary><p>محتوای بازشونده.</p></details>",
        "نتیجه: عنصر details در یک مثال کاربردی نمایش داده شد.",
        "برای عناصر تعاملی حالت فوکوس، بسته شدن با Esc و دسترس‌پذیری با صفحه‌کلید را در نظر بگیرید.",
        "html");

    add(647,
        "<summary> Element",
        "در این درس «<summary> Element» را بررسی می‌کنیم. عناصر تعاملی محتوای جمع‌شونده، دیالوگ و پاپ‌اور را بدون جاوااسکریپت زیاد ممکن می‌کنند.",
        ["<summary> Element: details و summary محتوای بازشو می‌سازند و dialog پنجرهٔ گفتگو را مدیریت می‌کند.", "<summary> Element: Popover API و صفت‌های popover و popovertarget نمایش لایه‌های سبک را ساده می‌کنند.", "کاربرد عملی: ساخت FAQ، مودال، منوی کشویی، راهنما و پاپ‌اور."],
        "<!-- موضوع: <summary> Element -->\n<details><summary>روش ارسال چیست؟</summary><p>ارسال توسط پست پیشتاز.</p></details>",
        "نتیجه: عنصر summary در یک مثال کاربردی نمایش داده شد.",
        "برای عناصر تعاملی حالت فوکوس، بسته شدن با Esc و دسترس‌پذیری با صفحه‌کلید را در نظر بگیرید.",
        "html");

    add(648,
        "Expandable Content",
        "در این درس «Expandable Content» را بررسی می‌کنیم. عناصر تعاملی محتوای جمع‌شونده، دیالوگ و پاپ‌اور را بدون جاوااسکریپت زیاد ممکن می‌کنند.",
        ["Expandable Content: details و summary محتوای بازشو می‌سازند و dialog پنجرهٔ گفتگو را مدیریت می‌کند.", "Expandable Content: Popover API و صفت‌های popover و popovertarget نمایش لایه‌های سبک را ساده می‌کنند.", "کاربرد عملی: ساخت FAQ، مودال، منوی کشویی، راهنما و پاپ‌اور."],
        "<!-- موضوع: Expandable Content -->\n<details><summary>نمایش بیشتر</summary><p>محتوای پنهان تا زمان باز شدن.</p></details>",
        "نتیجه: کاربر می‌تواند محتوای بازشو را باز و بسته کند.",
        "برای عناصر تعاملی حالت فوکوس، بسته شدن با Esc و دسترس‌پذیری با صفحه‌کلید را در نظر بگیرید.",
        "html");

    add(649,
        "open Attribute",
        "در این درس «open Attribute» را بررسی می‌کنیم. عناصر تعاملی محتوای جمع‌شونده، دیالوگ و پاپ‌اور را بدون جاوااسکریپت زیاد ممکن می‌کنند.",
        ["open Attribute: details و summary محتوای بازشو می‌سازند و dialog پنجرهٔ گفتگو را مدیریت می‌کند.", "open Attribute: Popover API و صفت‌های popover و popovertarget نمایش لایه‌های سبک را ساده می‌کنند.", "کاربرد عملی: ساخت FAQ، مودال، منوی کشویی، راهنما و پاپ‌اور."],
        "<!-- موضوع: open Attribute -->\n<details open><summary>جزئیات باز</summary><p>محتوا</p></details>",
        "نتیجه: صفت open در این مثال اعمال شد.",
        "برای عناصر تعاملی حالت فوکوس، بسته شدن با Esc و دسترس‌پذیری با صفحه‌کلید را در نظر بگیرید.",
        "html");

    add(650,
        "<dialog> Element",
        "در این درس «<dialog> Element» را بررسی می‌کنیم. عناصر تعاملی محتوای جمع‌شونده، دیالوگ و پاپ‌اور را بدون جاوااسکریپت زیاد ممکن می‌کنند.",
        ["<dialog> Element: details و summary محتوای بازشو می‌سازند و dialog پنجرهٔ گفتگو را مدیریت می‌کند.", "<dialog> Element: Popover API و صفت‌های popover و popovertarget نمایش لایه‌های سبک را ساده می‌کنند.", "کاربرد عملی: ساخت FAQ، مودال، منوی کشویی، راهنما و پاپ‌اور."],
        "<!-- موضوع: <dialog> Element -->\n<dialog id=\"dlg\"><h2>تأیید</h2><p>مطمئن هستید؟</p><button type=\"button\" onclick=\"dlg.close()\">بستن</button></dialog>\n<button type=\"button\" onclick=\"dlg.showModal()\">باز کردن</button>",
        "نتیجه: عنصر dialog پنجرهٔ گفتگو را نمایش می‌دهد.",
        "برای عناصر تعاملی حالت فوکوس، بسته شدن با Esc و دسترس‌پذیری با صفحه‌کلید را در نظر بگیرید.",
        "html");

    add(651,
        "Dialog Modal State",
        "در این درس «Dialog Modal State» را بررسی می‌کنیم. عناصر تعاملی محتوای جمع‌شونده، دیالوگ و پاپ‌اور را بدون جاوااسکریپت زیاد ممکن می‌کنند.",
        ["Dialog Modal State: details و summary محتوای بازشو می‌سازند و dialog پنجرهٔ گفتگو را مدیریت می‌کند.", "Dialog Modal State: Popover API و صفت‌های popover و popovertarget نمایش لایه‌های سبک را ساده می‌کنند.", "کاربرد عملی: ساخت FAQ، مودال، منوی کشویی، راهنما و پاپ‌اور."],
        "<!-- موضوع: Dialog Modal State -->\n<dialog id=\"dlg\" aria-labelledby=\"dlg-title\"><h2 id=\"dlg-title\">تأیید حذف</h2><p>آیا مطمئن هستید؟</p><button onclick=\"dlg.close()\">بستن</button></dialog>",
        "نتیجه: گفتگو نام قابل دسترس دارد و با صفحه‌کلید قابل بستن است.",
        "برای عناصر تعاملی حالت فوکوس، بسته شدن با Esc و دسترس‌پذیری با صفحه‌کلید را در نظر بگیرید.",
        "html");

    add(652,
        "show() Method",
        "در این درس «show() Method» را بررسی می‌کنیم. عناصر تعاملی محتوای جمع‌شونده، دیالوگ و پاپ‌اور را بدون جاوااسکریپت زیاد ممکن می‌کنند.",
        ["show() Method: details و summary محتوای بازشو می‌سازند و dialog پنجرهٔ گفتگو را مدیریت می‌کند.", "show() Method: Popover API و صفت‌های popover و popovertarget نمایش لایه‌های سبک را ساده می‌کنند.", "کاربرد عملی: ساخت FAQ، مودال، منوی کشویی، راهنما و پاپ‌اور."],
        "<!-- موضوع: show() Method -->\n<dialog id=\"dlg\"><p>گفتگوی غیرمودال</p></dialog>\n<button onclick=\"dlg.show()\">نمایش</button>",
        "نتیجه: show گفتگو را بدون حالت مودال باز می‌کند.",
        "برای عناصر تعاملی حالت فوکوس، بسته شدن با Esc و دسترس‌پذیری با صفحه‌کلید را در نظر بگیرید.",
        "html");

    add(653,
        "showModal() Method",
        "در این درس «showModal() Method» را بررسی می‌کنیم. عناصر تعاملی محتوای جمع‌شونده، دیالوگ و پاپ‌اور را بدون جاوااسکریپت زیاد ممکن می‌کنند.",
        ["showModal() Method: details و summary محتوای بازشو می‌سازند و dialog پنجرهٔ گفتگو را مدیریت می‌کند.", "showModal() Method: Popover API و صفت‌های popover و popovertarget نمایش لایه‌های سبک را ساده می‌کنند.", "کاربرد عملی: ساخت FAQ، مودال، منوی کشویی، راهنما و پاپ‌اور."],
        "<!-- موضوع: showModal() Method -->\n<dialog id=\"dlg\"><p>گفتگوی مودال</p><button onclick=\"dlg.close()\">بستن</button></dialog>\n<button onclick=\"dlg.showModal()\">باز کردن</button>",
        "نتیجه: showModal گفتگو را مودال و دارای backdrop نمایش می‌دهد.",
        "برای عناصر تعاملی حالت فوکوس، بسته شدن با Esc و دسترس‌پذیری با صفحه‌کلید را در نظر بگیرید.",
        "html");

    add(654,
        "close() Method",
        "در این درس «close() Method» را بررسی می‌کنیم. عناصر تعاملی محتوای جمع‌شونده، دیالوگ و پاپ‌اور را بدون جاوااسکریپت زیاد ممکن می‌کنند.",
        ["close() Method: details و summary محتوای بازشو می‌سازند و dialog پنجرهٔ گفتگو را مدیریت می‌کند.", "close() Method: Popover API و صفت‌های popover و popovertarget نمایش لایه‌های سبک را ساده می‌کنند.", "کاربرد عملی: ساخت FAQ، مودال، منوی کشویی، راهنما و پاپ‌اور."],
        "<!-- موضوع: close() Method -->\n<dialog id=\"dlg\" open><p>گفتگوی باز</p></dialog>\n<button onclick=\"dlg.close()\">بستن</button>",
        "نتیجه: متد close پنجرهٔ گفتگو را می‌بندد.",
        "برای عناصر تعاملی حالت فوکوس، بسته شدن با Esc و دسترس‌پذیری با صفحه‌کلید را در نظر بگیرید.",
        "html");

    add(655,
        "returnValue Property",
        "در این درس «returnValue Property» را بررسی می‌کنیم. عناصر تعاملی محتوای جمع‌شونده، دیالوگ و پاپ‌اور را بدون جاوااسکریپت زیاد ممکن می‌کنند.",
        ["returnValue Property: details و summary محتوای بازشو می‌سازند و dialog پنجرهٔ گفتگو را مدیریت می‌کند.", "returnValue Property: Popover API و صفت‌های popover و popovertarget نمایش لایه‌های سبک را ساده می‌کنند.", "کاربرد عملی: ساخت FAQ، مودال، منوی کشویی، راهنما و پاپ‌اور."],
        "<!-- موضوع: returnValue Property -->\n<dialog id=\"dlg\"><button onclick=\"dlg.close(&apos;yes&apos;)\">تأیید</button></dialog>\n<script>\n  const dlg = document.getElementById(\"dlg\");\n  dlg.addEventListener(\"close\", () => console.log(dlg.returnValue));\n</script>",
        "نتیجه: مقدار returnValue هنگام بستن گفتگو ذخیره می‌شود.",
        "برای عناصر تعاملی حالت فوکوس، بسته شدن با Esc و دسترس‌پذیری با صفحه‌کلید را در نظر بگیرید.",
        "html");

    add(656,
        "Dialog Events",
        "در این درس «Dialog Events» را بررسی می‌کنیم. عناصر تعاملی محتوای جمع‌شونده، دیالوگ و پاپ‌اور را بدون جاوااسکریپت زیاد ممکن می‌کنند.",
        ["Dialog Events: details و summary محتوای بازشو می‌سازند و dialog پنجرهٔ گفتگو را مدیریت می‌کند.", "Dialog Events: Popover API و صفت‌های popover و popovertarget نمایش لایه‌های سبک را ساده می‌کنند.", "کاربرد عملی: ساخت FAQ، مودال، منوی کشویی، راهنما و پاپ‌اور."],
        "<!-- موضوع: Dialog Events -->\n<dialog id=\"dlg\"><p>گفتگو</p></dialog>\n<script>\n  const dlg = document.getElementById(\"dlg\");\n  dlg.addEventListener(\"close\", () => console.log(\"بسته شد:\" + dlg.returnValue));\n</script>",
        "نتیجه: رویداد close هنگام بستن گفتگو اجرا می‌شود.",
        "برای عناصر تعاملی حالت فوکوس، بسته شدن با Esc و دسترس‌پذیری با صفحه‌کلید را در نظر بگیرید.",
        "html");

    add(657,
        "Dialog Accessibility",
        "در این درس «Dialog Accessibility» را بررسی می‌کنیم. عناصر تعاملی محتوای جمع‌شونده، دیالوگ و پاپ‌اور را بدون جاوااسکریپت زیاد ممکن می‌کنند.",
        ["Dialog Accessibility: details و summary محتوای بازشو می‌سازند و dialog پنجرهٔ گفتگو را مدیریت می‌کند.", "Dialog Accessibility: Popover API و صفت‌های popover و popovertarget نمایش لایه‌های سبک را ساده می‌کنند.", "کاربرد عملی: ساخت FAQ، مودال، منوی کشویی، راهنما و پاپ‌اور."],
        "<!-- موضوع: Dialog Accessibility -->\n<dialog id=\"dlg\" aria-labelledby=\"dlg-title\"><h2 id=\"dlg-title\">تأیید حذف</h2><p>آیا مطمئن هستید؟</p><button onclick=\"dlg.close()\">بستن</button></dialog>",
        "نتیجه: گفتگو نام قابل دسترس دارد و با صفحه‌کلید قابل بستن است.",
        "برای عناصر تعاملی حالت فوکوس، بسته شدن با Esc و دسترس‌پذیری با صفحه‌کلید را در نظر بگیرید.",
        "html");

    add(658,
        "Popover Attribute",
        "در این درس «Popover Attribute» را بررسی می‌کنیم. عناصر تعاملی محتوای جمع‌شونده، دیالوگ و پاپ‌اور را بدون جاوااسکریپت زیاد ممکن می‌کنند.",
        ["Popover Attribute: details و summary محتوای بازشو می‌سازند و dialog پنجرهٔ گفتگو را مدیریت می‌کند.", "Popover Attribute: Popover API و صفت‌های popover و popovertarget نمایش لایه‌های سبک را ساده می‌کنند.", "کاربرد عملی: ساخت FAQ، مودال، منوی کشویی، راهنما و پاپ‌اور."],
        "<!-- موضوع: Popover Attribute -->\n<button popovertarget=\"panel\">نمایش پنل</button>\n<div id=\"panel\" popover>محتوای پاپ‌اور</div>",
        "نتیجه: Popover API لایهٔ سبک را بدون کتابخانه نمایش می‌دهد.",
        "برای عناصر تعاملی حالت فوکوس، بسته شدن با Esc و دسترس‌پذیری با صفحه‌کلید را در نظر بگیرید.",
        "html");

    add(659,
        "Popover API",
        "در این درس «Popover API» را بررسی می‌کنیم. عناصر تعاملی محتوای جمع‌شونده، دیالوگ و پاپ‌اور را بدون جاوااسکریپت زیاد ممکن می‌کنند.",
        ["Popover API: details و summary محتوای بازشو می‌سازند و dialog پنجرهٔ گفتگو را مدیریت می‌کند.", "Popover API: Popover API و صفت‌های popover و popovertarget نمایش لایه‌های سبک را ساده می‌کنند.", "کاربرد عملی: ساخت FAQ، مودال، منوی کشویی، راهنما و پاپ‌اور."],
        "<!-- موضوع: Popover API -->\n<button popovertarget=\"panel\">نمایش پنل</button>\n<div id=\"panel\" popover>محتوای پاپ‌اور</div>",
        "نتیجه: Popover API لایهٔ سبک را بدون کتابخانه نمایش می‌دهد.",
        "برای عناصر تعاملی حالت فوکوس، بسته شدن با Esc و دسترس‌پذیری با صفحه‌کلید را در نظر بگیرید.",
        "html");

    add(660,
        "popover=\"auto\"",
        "در این درس «popover=\"auto\"» را بررسی می‌کنیم. عناصر تعاملی محتوای جمع‌شونده، دیالوگ و پاپ‌اور را بدون جاوااسکریپت زیاد ممکن می‌کنند.",
        ["popover=\"auto\": details و summary محتوای بازشو می‌سازند و dialog پنجرهٔ گفتگو را مدیریت می‌کند.", "popover=\"auto\": Popover API و صفت‌های popover و popovertarget نمایش لایه‌های سبک را ساده می‌کنند.", "کاربرد عملی: ساخت FAQ، مودال، منوی کشویی، راهنما و پاپ‌اور."],
        "<!-- موضوع: popover=\"auto\" -->\n<button popovertarget=\"tip\">راهنما</button>\n<div id=\"tip\" popover=\"auto\">این پاپ‌اور با کلیک بیرون بسته می‌شود.</div>",
        "نتیجه: پاپ‌اور auto با کلیک بیرون یا Esc بسته می‌شود.",
        "برای عناصر تعاملی حالت فوکوس، بسته شدن با Esc و دسترس‌پذیری با صفحه‌کلید را در نظر بگیرید.",
        "html");

    add(661,
        "popover=\"manual\"",
        "در این درس «popover=\"manual\"» را بررسی می‌کنیم. عناصر تعاملی محتوای جمع‌شونده، دیالوگ و پاپ‌اور را بدون جاوااسکریپت زیاد ممکن می‌کنند.",
        ["popover=\"manual\": details و summary محتوای بازشو می‌سازند و dialog پنجرهٔ گفتگو را مدیریت می‌کند.", "popover=\"manual\": Popover API و صفت‌های popover و popovertarget نمایش لایه‌های سبک را ساده می‌کنند.", "کاربرد عملی: ساخت FAQ، مودال، منوی کشویی، راهنما و پاپ‌اور."],
        "<!-- موضوع: popover=\"manual\" -->\n<button popovertarget=\"tip\">راهنما</button>\n<div id=\"tip\" popover=\"manual\">این پاپ‌اور فقط با دکمه بسته می‌شود.</div>",
        "نتیجه: پاپ‌اور manual فقط با فراخوانی دستی بسته می‌شود.",
        "برای عناصر تعاملی حالت فوکوس، بسته شدن با Esc و دسترس‌پذیری با صفحه‌کلید را در نظر بگیرید.",
        "html");

    add(662,
        "popovertarget Attribute",
        "در این درس «popovertarget Attribute» را بررسی می‌کنیم. عناصر تعاملی محتوای جمع‌شونده، دیالوگ و پاپ‌اور را بدون جاوااسکریپت زیاد ممکن می‌کنند.",
        ["popovertarget Attribute: details و summary محتوای بازشو می‌سازند و dialog پنجرهٔ گفتگو را مدیریت می‌کند.", "popovertarget Attribute: Popover API و صفت‌های popover و popovertarget نمایش لایه‌های سبک را ساده می‌کنند.", "کاربرد عملی: ساخت FAQ، مودال، منوی کشویی، راهنما و پاپ‌اور."],
        "<!-- موضوع: popovertarget Attribute -->\n<button popovertarget=\"panel\">نمایش پنل</button>\n<div id=\"panel\" popover>محتوای پاپ‌اور</div>",
        "نتیجه: Popover API لایهٔ سبک را بدون کتابخانه نمایش می‌دهد.",
        "برای عناصر تعاملی حالت فوکوس، بسته شدن با Esc و دسترس‌پذیری با صفحه‌کلید را در نظر بگیرید.",
        "html");

    add(663,
        "popovertargetaction Attribute",
        "در این درس «popovertargetaction Attribute» را بررسی می‌کنیم. عناصر تعاملی محتوای جمع‌شونده، دیالوگ و پاپ‌اور را بدون جاوااسکریپت زیاد ممکن می‌کنند.",
        ["popovertargetaction Attribute: details و summary محتوای بازشو می‌سازند و dialog پنجرهٔ گفتگو را مدیریت می‌کند.", "popovertargetaction Attribute: Popover API و صفت‌های popover و popovertarget نمایش لایه‌های سبک را ساده می‌کنند.", "کاربرد عملی: ساخت FAQ، مودال، منوی کشویی، راهنما و پاپ‌اور."],
        "<!-- موضوع: popovertargetaction Attribute -->\n<button popovertarget=\"panel\">نمایش پنل</button>\n<div id=\"panel\" popover>محتوای پاپ‌اور</div>",
        "نتیجه: Popover API لایهٔ سبک را بدون کتابخانه نمایش می‌دهد.",
        "برای عناصر تعاملی حالت فوکوس، بسته شدن با Esc و دسترس‌پذیری با صفحه‌کلید را در نظر بگیرید.",
        "html");

    add(664,
        "Toggle Popovers",
        "در این درس «Toggle Popovers» را بررسی می‌کنیم. عناصر تعاملی محتوای جمع‌شونده، دیالوگ و پاپ‌اور را بدون جاوااسکریپت زیاد ممکن می‌کنند.",
        ["Toggle Popovers: details و summary محتوای بازشو می‌سازند و dialog پنجرهٔ گفتگو را مدیریت می‌کند.", "Toggle Popovers: Popover API و صفت‌های popover و popovertarget نمایش لایه‌های سبک را ساده می‌کنند.", "کاربرد عملی: ساخت FAQ، مودال، منوی کشویی، راهنما و پاپ‌اور."],
        "<!-- موضوع: Toggle Popovers -->\n<button popovertarget=\"panel\">نمایش پنل</button>\n<div id=\"panel\" popover>محتوای پاپ‌اور</div>",
        "نتیجه: Popover API لایهٔ سبک را بدون کتابخانه نمایش می‌دهد.",
        "برای عناصر تعاملی حالت فوکوس، بسته شدن با Esc و دسترس‌پذیری با صفحه‌کلید را در نظر بگیرید.",
        "html");

    add(665,
        "Popover Events",
        "در این درس «Popover Events» را بررسی می‌کنیم. عناصر تعاملی محتوای جمع‌شونده، دیالوگ و پاپ‌اور را بدون جاوااسکریپت زیاد ممکن می‌کنند.",
        ["Popover Events: details و summary محتوای بازشو می‌سازند و dialog پنجرهٔ گفتگو را مدیریت می‌کند.", "Popover Events: Popover API و صفت‌های popover و popovertarget نمایش لایه‌های سبک را ساده می‌کنند.", "کاربرد عملی: ساخت FAQ، مودال، منوی کشویی، راهنما و پاپ‌اور."],
        "<!-- موضوع: Popover Events -->\n<button popovertarget=\"panel\">نمایش پنل</button>\n<div id=\"panel\" popover>محتوای پاپ‌اور</div>",
        "نتیجه: Popover API لایهٔ سبک را بدون کتابخانه نمایش می‌دهد.",
        "برای عناصر تعاملی حالت فوکوس، بسته شدن با Esc و دسترس‌پذیری با صفحه‌کلید را در نظر بگیرید.",
        "html");

    add(666,
        "Light Dismiss Behavior",
        "در این درس «Light Dismiss Behavior» را بررسی می‌کنیم. عناصر تعاملی محتوای جمع‌شونده، دیالوگ و پاپ‌اور را بدون جاوااسکریپت زیاد ممکن می‌کنند.",
        ["Light Dismiss Behavior: details و summary محتوای بازشو می‌سازند و dialog پنجرهٔ گفتگو را مدیریت می‌کند.", "Light Dismiss Behavior: Popover API و صفت‌های popover و popovertarget نمایش لایه‌های سبک را ساده می‌کنند.", "کاربرد عملی: ساخت FAQ، مودال، منوی کشویی، راهنما و پاپ‌اور."],
        "<!-- موضوع: Light Dismiss Behavior -->\n<button popovertarget=\"panel\">نمایش پنل</button>\n<div id=\"panel\" popover>محتوای پاپ‌اور</div>",
        "نتیجه: Popover API لایهٔ سبک را بدون کتابخانه نمایش می‌دهد.",
        "برای عناصر تعاملی حالت فوکوس، بسته شدن با Esc و دسترس‌پذیری با صفحه‌کلید را در نظر بگیرید.",
        "html");

    add(667,
        "Interactive Element Best Practices",
        "در این درس «Interactive Element Best Practices» را بررسی می‌کنیم. عناصر تعاملی محتوای جمع‌شونده، دیالوگ و پاپ‌اور را بدون جاوااسکریپت زیاد ممکن می‌کنند.",
        ["Interactive Element Best Practices: details و summary محتوای بازشو می‌سازند و dialog پنجرهٔ گفتگو را مدیریت می‌کند.", "Interactive Element Best Practices: Popover API و صفت‌های popover و popovertarget نمایش لایه‌های سبک را ساده می‌کنند.", "کاربرد عملی: ساخت FAQ، مودال، منوی کشویی، راهنما و پاپ‌اور."],
        "<!-- موضوع: Interactive Element Best Practices -->\n<!-- موضوع: Interactive Element Best Practices -->\n<details>\n  <summary>جزئیات بیشتر</summary>\n  <p>محتوای بازشونده بدون جاوااسکریپت.</p>\n</details>\n<dialog id=\"dlg\"><p>پنجرهٔ گفتگو</p><button type=\"button\" onclick=\"dlg.close()\">بستن</button></dialog>",
        "نتیجه: عنصر تعاملی بدون کد اضافه محتوای بازشو یا گفتگو را نمایش می‌دهد.",
        "برای عناصر تعاملی حالت فوکوس، بسته شدن با Esc و دسترس‌پذیری با صفحه‌کلید را در نظر بگیرید.",
        "html");

})();
