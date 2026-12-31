(function () {
    const add = cssGroup("22. CSS Lists and Counters");

    add(562,
        "Introduction to Lists",
        "در این درس «Introduction to Lists» را بررسی می‌کنیم. فهرست‌ها با ویژگی‌های list-style و شبه‌عنصر ::marker و سیستم شمارنده‌های CSS شماره‌گذاری و نشانه‌گذاری می‌شوند.",
        ["Introduction to Lists: list-style-type، list-style-position و list-style-image نوع، محل و تصویر نشانگر را کنترل می‌کنند.", "Introduction to Lists: شمارنده‌های CSS با counter-reset، counter-increment و توابع counter() و counters() شماره‌گذاری سفارشی می‌سازند.", "کاربرد عملی: برای فهرست‌های ناوبری، مراحل، فهرست‌های تو در تو و شماره‌گذاری بخش‌های محتوا از این امکانات استفاده کنید."],
        "/* Introduction to Lists */\nul {\n  padding-inline-start: 1.25rem;\n  list-style-type: disc;\n}\nol {\n  list-style-type: decimal;\n}\nli + li {\n  margin-block-start: 0.25rem;\n}",
        "نتیجه: فهرست‌ها نشانگر و فاصلهٔ منظم دارند.",
        "برای حفظ معنای فهرست، ساختار ul و ol و li را حفظ کنید و نمایش list-style را فقط در صورت نیاز حذف نمایید.",
        "css");

    add(563,
        "Styling Ordered Lists",
        "در این درس «Styling Ordered Lists» را بررسی می‌کنیم. فهرست‌ها با ویژگی‌های list-style و شبه‌عنصر ::marker و سیستم شمارنده‌های CSS شماره‌گذاری و نشانه‌گذاری می‌شوند.",
        ["Styling Ordered Lists: list-style-type، list-style-position و list-style-image نوع، محل و تصویر نشانگر را کنترل می‌کنند.", "Styling Ordered Lists: شمارنده‌های CSS با counter-reset، counter-increment و توابع counter() و counters() شماره‌گذاری سفارشی می‌سازند.", "کاربرد عملی: برای فهرست‌های ناوبری، مراحل، فهرست‌های تو در تو و شماره‌گذاری بخش‌های محتوا از این امکانات استفاده کنید."],
        "/* Styling Ordered Lists */\nul {\n  padding-inline-start: 1.25rem;\n  list-style-type: disc;\n}\nol {\n  list-style-type: decimal;\n}\nli + li {\n  margin-block-start: 0.25rem;\n}",
        "نتیجه: فهرست‌ها نشانگر و فاصلهٔ منظم دارند.",
        "برای حفظ معنای فهرست، ساختار ul و ol و li را حفظ کنید و نمایش list-style را فقط در صورت نیاز حذف نمایید.",
        "css");

    add(564,
        "Styling Unordered Lists",
        "در این درس «Styling Unordered Lists» را بررسی می‌کنیم. فهرست‌ها با ویژگی‌های list-style و شبه‌عنصر ::marker و سیستم شمارنده‌های CSS شماره‌گذاری و نشانه‌گذاری می‌شوند.",
        ["Styling Unordered Lists: list-style-type، list-style-position و list-style-image نوع، محل و تصویر نشانگر را کنترل می‌کنند.", "Styling Unordered Lists: شمارنده‌های CSS با counter-reset، counter-increment و توابع counter() و counters() شماره‌گذاری سفارشی می‌سازند.", "کاربرد عملی: برای فهرست‌های ناوبری، مراحل، فهرست‌های تو در تو و شماره‌گذاری بخش‌های محتوا از این امکانات استفاده کنید."],
        "/* Styling Unordered Lists */\nul {\n  padding-inline-start: 1.25rem;\n  list-style-type: disc;\n}\nol {\n  list-style-type: decimal;\n}\nli + li {\n  margin-block-start: 0.25rem;\n}",
        "نتیجه: فهرست‌ها نشانگر و فاصلهٔ منظم دارند.",
        "برای حفظ معنای فهرست، ساختار ul و ol و li را حفظ کنید و نمایش list-style را فقط در صورت نیاز حذف نمایید.",
        "css");

    add(565,
        "list-style-type",
        "در این درس «list-style-type» را بررسی می‌کنیم. فهرست‌ها با ویژگی‌های list-style و شبه‌عنصر ::marker و سیستم شمارنده‌های CSS شماره‌گذاری و نشانه‌گذاری می‌شوند.",
        ["list-style-type: list-style-type، list-style-position و list-style-image نوع، محل و تصویر نشانگر را کنترل می‌کنند.", "list-style-type: شمارنده‌های CSS با counter-reset، counter-increment و توابع counter() و counters() شماره‌گذاری سفارشی می‌سازند.", "کاربرد عملی: برای فهرست‌های ناوبری، مراحل، فهرست‌های تو در تو و شماره‌گذاری بخش‌های محتوا از این امکانات استفاده کنید."],
        "ul {\n  list-style-type: square;\n}",
        "نتیجه: ویژگی list-style-type روی عنصر نمونه اعمال می‌شود.",
        "برای حفظ معنای فهرست، ساختار ul و ol و li را حفظ کنید و نمایش list-style را فقط در صورت نیاز حذف نمایید.",
        "css");

    add(566,
        "list-style-position",
        "در این درس «list-style-position» را بررسی می‌کنیم. فهرست‌ها با ویژگی‌های list-style و شبه‌عنصر ::marker و سیستم شمارنده‌های CSS شماره‌گذاری و نشانه‌گذاری می‌شوند.",
        ["list-style-position: list-style-type، list-style-position و list-style-image نوع، محل و تصویر نشانگر را کنترل می‌کنند.", "list-style-position: شمارنده‌های CSS با counter-reset، counter-increment و توابع counter() و counters() شماره‌گذاری سفارشی می‌سازند.", "کاربرد عملی: برای فهرست‌های ناوبری، مراحل، فهرست‌های تو در تو و شماره‌گذاری بخش‌های محتوا از این امکانات استفاده کنید."],
        "ul {\n  list-style-position: inside;\n}",
        "نتیجه: ویژگی list-style-position روی عنصر نمونه اعمال می‌شود.",
        "برای حفظ معنای فهرست، ساختار ul و ol و li را حفظ کنید و نمایش list-style را فقط در صورت نیاز حذف نمایید.",
        "css");

    add(567,
        "list-style-image",
        "در این درس «list-style-image» را بررسی می‌کنیم. فهرست‌ها با ویژگی‌های list-style و شبه‌عنصر ::marker و سیستم شمارنده‌های CSS شماره‌گذاری و نشانه‌گذاری می‌شوند.",
        ["list-style-image: list-style-type، list-style-position و list-style-image نوع، محل و تصویر نشانگر را کنترل می‌کنند.", "list-style-image: شمارنده‌های CSS با counter-reset، counter-increment و توابع counter() و counters() شماره‌گذاری سفارشی می‌سازند.", "کاربرد عملی: برای فهرست‌های ناوبری، مراحل، فهرست‌های تو در تو و شماره‌گذاری بخش‌های محتوا از این امکانات استفاده کنید."],
        "ul {\n  list-style-image: url(\"marker.svg\");\n}",
        "نتیجه: ویژگی list-style-image روی عنصر نمونه اعمال می‌شود.",
        "برای حفظ معنای فهرست، ساختار ul و ol و li را حفظ کنید و نمایش list-style را فقط در صورت نیاز حذف نمایید.",
        "css");

    add(568,
        "list-style Shorthand",
        "در این درس «list-style Shorthand» را بررسی می‌کنیم. فهرست‌ها با ویژگی‌های list-style و شبه‌عنصر ::marker و سیستم شمارنده‌های CSS شماره‌گذاری و نشانه‌گذاری می‌شوند.",
        ["list-style Shorthand: list-style-type، list-style-position و list-style-image نوع، محل و تصویر نشانگر را کنترل می‌کنند.", "list-style Shorthand: شمارنده‌های CSS با counter-reset، counter-increment و توابع counter() و counters() شماره‌گذاری سفارشی می‌سازند.", "کاربرد عملی: برای فهرست‌های ناوبری، مراحل، فهرست‌های تو در تو و شماره‌گذاری بخش‌های محتوا از این امکانات استفاده کنید."],
        "/* list-style Shorthand */\nul {\n  padding-inline-start: 1.25rem;\n  list-style-type: disc;\n}\nol {\n  list-style-type: decimal;\n}\nli + li {\n  margin-block-start: 0.25rem;\n}",
        "نتیجه: فهرست‌ها نشانگر و فاصلهٔ منظم دارند.",
        "برای حفظ معنای فهرست، ساختار ul و ol و li را حفظ کنید و نمایش list-style را فقط در صورت نیاز حذف نمایید.",
        "css");

    add(569,
        "Custom List Markers",
        "در این درس «Custom List Markers» را بررسی می‌کنیم. فهرست‌ها با ویژگی‌های list-style و شبه‌عنصر ::marker و سیستم شمارنده‌های CSS شماره‌گذاری و نشانه‌گذاری می‌شوند.",
        ["Custom List Markers: list-style-type، list-style-position و list-style-image نوع، محل و تصویر نشانگر را کنترل می‌کنند.", "Custom List Markers: شمارنده‌های CSS با counter-reset، counter-increment و توابع counter() و counters() شماره‌گذاری سفارشی می‌سازند.", "کاربرد عملی: برای فهرست‌های ناوبری، مراحل، فهرست‌های تو در تو و شماره‌گذاری بخش‌های محتوا از این امکانات استفاده کنید."],
        "/* Custom List Markers */\nol {\n  counter-reset: step;\n  list-style: none;\n}\nli::before {\n  counter-increment: step;\n  content: counter(step) \". \";\n  font-weight: 700;\n  color: #2563eb;\n}",
        "نتیجه: Custom List Markers با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "برای حفظ معنای فهرست، ساختار ul و ol و li را حفظ کنید و نمایش list-style را فقط در صورت نیاز حذف نمایید.",
        "css");

    add(570,
        "::marker",
        "در این درس «::marker» را بررسی می‌کنیم. فهرست‌ها با ویژگی‌های list-style و شبه‌عنصر ::marker و سیستم شمارنده‌های CSS شماره‌گذاری و نشانه‌گذاری می‌شوند.",
        ["::marker: list-style-type، list-style-position و list-style-image نوع، محل و تصویر نشانگر را کنترل می‌کنند.", "::marker: شمارنده‌های CSS با counter-reset، counter-increment و توابع counter() و counters() شماره‌گذاری سفارشی می‌سازند.", "کاربرد عملی: برای فهرست‌های ناوبری، مراحل، فهرست‌های تو در تو و شماره‌گذاری بخش‌های محتوا از این امکانات استفاده کنید."],
        "/* Focus: #570 ::marker */\nli::marker {\n  color: #2563eb;\n  font-weight: 700;\n}",
        "نتیجه: ::marker در صفحه اعمال می‌شود.",
        "برای حفظ معنای فهرست، ساختار ul و ol و li را حفظ کنید و نمایش list-style را فقط در صورت نیاز حذف نمایید.",
        "css");

    add(571,
        "Nested Lists",
        "در این درس «Nested Lists» را بررسی می‌کنیم. فهرست‌ها با ویژگی‌های list-style و شبه‌عنصر ::marker و سیستم شمارنده‌های CSS شماره‌گذاری و نشانه‌گذاری می‌شوند.",
        ["Nested Lists: list-style-type، list-style-position و list-style-image نوع، محل و تصویر نشانگر را کنترل می‌کنند.", "Nested Lists: شمارنده‌های CSS با counter-reset، counter-increment و توابع counter() و counters() شماره‌گذاری سفارشی می‌سازند.", "کاربرد عملی: برای فهرست‌های ناوبری، مراحل، فهرست‌های تو در تو و شماره‌گذاری بخش‌های محتوا از این امکانات استفاده کنید."],
        "/* Nested Lists */\nul {\n  padding-inline-start: 1.25rem;\n  list-style-type: disc;\n}\nol {\n  list-style-type: decimal;\n}\nli + li {\n  margin-block-start: 0.25rem;\n}",
        "نتیجه: فهرست‌ها نشانگر و فاصلهٔ منظم دارند.",
        "برای حفظ معنای فهرست، ساختار ul و ol و li را حفظ کنید و نمایش list-style را فقط در صورت نیاز حذف نمایید.",
        "css");

    add(572,
        "List Spacing",
        "در این درس «List Spacing» را بررسی می‌کنیم. فهرست‌ها با ویژگی‌های list-style و شبه‌عنصر ::marker و سیستم شمارنده‌های CSS شماره‌گذاری و نشانه‌گذاری می‌شوند.",
        ["List Spacing: list-style-type، list-style-position و list-style-image نوع، محل و تصویر نشانگر را کنترل می‌کنند.", "List Spacing: شمارنده‌های CSS با counter-reset، counter-increment و توابع counter() و counters() شماره‌گذاری سفارشی می‌سازند.", "کاربرد عملی: برای فهرست‌های ناوبری، مراحل، فهرست‌های تو در تو و شماره‌گذاری بخش‌های محتوا از این امکانات استفاده کنید."],
        "/* List Spacing */\nul {\n  padding-inline-start: 1.25rem;\n  list-style-type: disc;\n}\nol {\n  list-style-type: decimal;\n}\nli + li {\n  margin-block-start: 0.25rem;\n}",
        "نتیجه: فهرست‌ها نشانگر و فاصلهٔ منظم دارند.",
        "برای حفظ معنای فهرست، ساختار ul و ol و li را حفظ کنید و نمایش list-style را فقط در صورت نیاز حذف نمایید.",
        "css");

    add(573,
        "List Alignment",
        "در این درس «List Alignment» را بررسی می‌کنیم. فهرست‌ها با ویژگی‌های list-style و شبه‌عنصر ::marker و سیستم شمارنده‌های CSS شماره‌گذاری و نشانه‌گذاری می‌شوند.",
        ["List Alignment: list-style-type، list-style-position و list-style-image نوع، محل و تصویر نشانگر را کنترل می‌کنند.", "List Alignment: شمارنده‌های CSS با counter-reset، counter-increment و توابع counter() و counters() شماره‌گذاری سفارشی می‌سازند.", "کاربرد عملی: برای فهرست‌های ناوبری، مراحل، فهرست‌های تو در تو و شماره‌گذاری بخش‌های محتوا از این امکانات استفاده کنید."],
        "/* List Alignment */\nul {\n  padding-inline-start: 1.25rem;\n  list-style-type: disc;\n}\nol {\n  list-style-type: decimal;\n}\nli + li {\n  margin-block-start: 0.25rem;\n}",
        "نتیجه: فهرست‌ها نشانگر و فاصلهٔ منظم دارند.",
        "برای حفظ معنای فهرست، ساختار ul و ol و li را حفظ کنید و نمایش list-style را فقط در صورت نیاز حذف نمایید.",
        "css");

    add(574,
        "CSS Counters",
        "در این درس «CSS Counters» را بررسی می‌کنیم. فهرست‌ها با ویژگی‌های list-style و شبه‌عنصر ::marker و سیستم شمارنده‌های CSS شماره‌گذاری و نشانه‌گذاری می‌شوند.",
        ["CSS Counters: list-style-type، list-style-position و list-style-image نوع، محل و تصویر نشانگر را کنترل می‌کنند.", "CSS Counters: شمارنده‌های CSS با counter-reset، counter-increment و توابع counter() و counters() شماره‌گذاری سفارشی می‌سازند.", "کاربرد عملی: برای فهرست‌های ناوبری، مراحل، فهرست‌های تو در تو و شماره‌گذاری بخش‌های محتوا از این امکانات استفاده کنید."],
        "/* CSS Counters */\nol {\n  counter-reset: step;\n  list-style: none;\n}\nli::before {\n  counter-increment: step;\n  content: counter(step) \". \";\n  font-weight: 700;\n  color: #2563eb;\n}",
        "نتیجه: CSS Counters با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "برای حفظ معنای فهرست، ساختار ul و ol و li را حفظ کنید و نمایش list-style را فقط در صورت نیاز حذف نمایید.",
        "css");

    add(575,
        "counter-reset",
        "در این درس «counter-reset» را بررسی می‌کنیم. فهرست‌ها با ویژگی‌های list-style و شبه‌عنصر ::marker و سیستم شمارنده‌های CSS شماره‌گذاری و نشانه‌گذاری می‌شوند.",
        ["counter-reset: list-style-type، list-style-position و list-style-image نوع، محل و تصویر نشانگر را کنترل می‌کنند.", "counter-reset: شمارنده‌های CSS با counter-reset، counter-increment و توابع counter() و counters() شماره‌گذاری سفارشی می‌سازند.", "کاربرد عملی: برای فهرست‌های ناوبری، مراحل، فهرست‌های تو در تو و شماره‌گذاری بخش‌های محتوا از این امکانات استفاده کنید."],
        "ul {\n  counter-reset: section;\n}",
        "نتیجه: ویژگی counter-reset روی عنصر نمونه اعمال می‌شود.",
        "برای حفظ معنای فهرست، ساختار ul و ol و li را حفظ کنید و نمایش list-style را فقط در صورت نیاز حذف نمایید.",
        "css");

    add(576,
        "counter-increment",
        "در این درس «counter-increment» را بررسی می‌کنیم. فهرست‌ها با ویژگی‌های list-style و شبه‌عنصر ::marker و سیستم شمارنده‌های CSS شماره‌گذاری و نشانه‌گذاری می‌شوند.",
        ["counter-increment: list-style-type، list-style-position و list-style-image نوع، محل و تصویر نشانگر را کنترل می‌کنند.", "counter-increment: شمارنده‌های CSS با counter-reset، counter-increment و توابع counter() و counters() شماره‌گذاری سفارشی می‌سازند.", "کاربرد عملی: برای فهرست‌های ناوبری، مراحل، فهرست‌های تو در تو و شماره‌گذاری بخش‌های محتوا از این امکانات استفاده کنید."],
        "ul {\n  counter-increment: section;\n}",
        "نتیجه: ویژگی counter-increment روی عنصر نمونه اعمال می‌شود.",
        "برای حفظ معنای فهرست، ساختار ul و ol و li را حفظ کنید و نمایش list-style را فقط در صورت نیاز حذف نمایید.",
        "css");

    add(577,
        "counter-set",
        "در این درس «counter-set» را بررسی می‌کنیم. فهرست‌ها با ویژگی‌های list-style و شبه‌عنصر ::marker و سیستم شمارنده‌های CSS شماره‌گذاری و نشانه‌گذاری می‌شوند.",
        ["counter-set: list-style-type، list-style-position و list-style-image نوع، محل و تصویر نشانگر را کنترل می‌کنند.", "counter-set: شمارنده‌های CSS با counter-reset، counter-increment و توابع counter() و counters() شماره‌گذاری سفارشی می‌سازند.", "کاربرد عملی: برای فهرست‌های ناوبری، مراحل، فهرست‌های تو در تو و شماره‌گذاری بخش‌های محتوا از این امکانات استفاده کنید."],
        "ul {\n  counter-set: section 3;\n}",
        "نتیجه: ویژگی counter-set روی عنصر نمونه اعمال می‌شود.",
        "برای حفظ معنای فهرست، ساختار ul و ol و li را حفظ کنید و نمایش list-style را فقط در صورت نیاز حذف نمایید.",
        "css");

    add(578,
        "counter()",
        "در این درس «counter()» را بررسی می‌کنیم. فهرست‌ها با ویژگی‌های list-style و شبه‌عنصر ::marker و سیستم شمارنده‌های CSS شماره‌گذاری و نشانه‌گذاری می‌شوند.",
        ["counter(): list-style-type، list-style-position و list-style-image نوع، محل و تصویر نشانگر را کنترل می‌کنند.", "counter(): شمارنده‌های CSS با counter-reset، counter-increment و توابع counter() و counters() شماره‌گذاری سفارشی می‌سازند.", "کاربرد عملی: برای فهرست‌های ناوبری، مراحل، فهرست‌های تو در تو و شماره‌گذاری بخش‌های محتوا از این امکانات استفاده کنید."],
        "ol { counter-reset: item; }\nli::before { content: counter(item) \". \"; counter-increment: item; }",
        "نتیجه: تابع counter() در CSS مقدار محاسبه‌شده تولید می‌کند.",
        "برای حفظ معنای فهرست، ساختار ul و ol و li را حفظ کنید و نمایش list-style را فقط در صورت نیاز حذف نمایید.",
        "css");

    add(579,
        "counters()",
        "در این درس «counters()» را بررسی می‌کنیم. فهرست‌ها با ویژگی‌های list-style و شبه‌عنصر ::marker و سیستم شمارنده‌های CSS شماره‌گذاری و نشانه‌گذاری می‌شوند.",
        ["counters(): list-style-type، list-style-position و list-style-image نوع، محل و تصویر نشانگر را کنترل می‌کنند.", "counters(): شمارنده‌های CSS با counter-reset، counter-increment و توابع counter() و counters() شماره‌گذاری سفارشی می‌سازند.", "کاربرد عملی: برای فهرست‌های ناوبری، مراحل، فهرست‌های تو در تو و شماره‌گذاری بخش‌های محتوا از این امکانات استفاده کنید."],
        "ol { counter-reset: section; }\nli::before { content: counters(section, \".\") \" \"; counter-increment: section; }",
        "نتیجه: تابع counters() در CSS مقدار محاسبه‌شده تولید می‌کند.",
        "برای حفظ معنای فهرست، ساختار ul و ol و li را حفظ کنید و نمایش list-style را فقط در صورت نیاز حذف نمایید.",
        "css");

    add(580,
        "Nested Counters",
        "در این درس «Nested Counters» را بررسی می‌کنیم. فهرست‌ها با ویژگی‌های list-style و شبه‌عنصر ::marker و سیستم شمارنده‌های CSS شماره‌گذاری و نشانه‌گذاری می‌شوند.",
        ["Nested Counters: list-style-type، list-style-position و list-style-image نوع، محل و تصویر نشانگر را کنترل می‌کنند.", "Nested Counters: شمارنده‌های CSS با counter-reset، counter-increment و توابع counter() و counters() شماره‌گذاری سفارشی می‌سازند.", "کاربرد عملی: برای فهرست‌های ناوبری، مراحل، فهرست‌های تو در تو و شماره‌گذاری بخش‌های محتوا از این امکانات استفاده کنید."],
        "/* Nested Counters */\nol {\n  counter-reset: step;\n  list-style: none;\n}\nli::before {\n  counter-increment: step;\n  content: counter(step) \". \";\n  font-weight: 700;\n  color: #2563eb;\n}",
        "نتیجه: Nested Counters با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "برای حفظ معنای فهرست، ساختار ul و ol و li را حفظ کنید و نمایش list-style را فقط در صورت نیاز حذف نمایید.",
        "css");

    add(581,
        "Custom Numbering",
        "در این درس «Custom Numbering» را بررسی می‌کنیم. فهرست‌ها با ویژگی‌های list-style و شبه‌عنصر ::marker و سیستم شمارنده‌های CSS شماره‌گذاری و نشانه‌گذاری می‌شوند.",
        ["Custom Numbering: list-style-type، list-style-position و list-style-image نوع، محل و تصویر نشانگر را کنترل می‌کنند.", "Custom Numbering: شمارنده‌های CSS با counter-reset، counter-increment و توابع counter() و counters() شماره‌گذاری سفارشی می‌سازند.", "کاربرد عملی: برای فهرست‌های ناوبری، مراحل، فهرست‌های تو در تو و شماره‌گذاری بخش‌های محتوا از این امکانات استفاده کنید."],
        "/* Custom Numbering */\nol {\n  counter-reset: step;\n  list-style: none;\n}\nli::before {\n  counter-increment: step;\n  content: counter(step) \". \";\n  font-weight: 700;\n  color: #2563eb;\n}",
        "نتیجه: Custom Numbering با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "برای حفظ معنای فهرست، ساختار ul و ol و li را حفظ کنید و نمایش list-style را فقط در صورت نیاز حذف نمایید.",
        "css");

    add(582,
        "List Accessibility",
        "در این درس «List Accessibility» را بررسی می‌کنیم. فهرست‌ها با ویژگی‌های list-style و شبه‌عنصر ::marker و سیستم شمارنده‌های CSS شماره‌گذاری و نشانه‌گذاری می‌شوند.",
        ["List Accessibility: list-style-type، list-style-position و list-style-image نوع، محل و تصویر نشانگر را کنترل می‌کنند.", "List Accessibility: شمارنده‌های CSS با counter-reset، counter-increment و توابع counter() و counters() شماره‌گذاری سفارشی می‌سازند.", "کاربرد عملی: برای فهرست‌های ناوبری، مراحل، فهرست‌های تو در تو و شماره‌گذاری بخش‌های محتوا از این امکانات استفاده کنید."],
        "/* List Accessibility */\nul {\n  padding-inline-start: 1.25rem;\n  list-style-type: disc;\n}\nol {\n  list-style-type: decimal;\n}\nli + li {\n  margin-block-start: 0.25rem;\n}",
        "نتیجه: فهرست‌ها نشانگر و فاصلهٔ منظم دارند.",
        "برای حفظ معنای فهرست، ساختار ul و ol و li را حفظ کنید و نمایش list-style را فقط در صورت نیاز حذف نمایید.",
        "css");

    add(583,
        "List Best Practices",
        "در این درس «List Best Practices» را بررسی می‌کنیم. فهرست‌ها با ویژگی‌های list-style و شبه‌عنصر ::marker و سیستم شمارنده‌های CSS شماره‌گذاری و نشانه‌گذاری می‌شوند.",
        ["List Best Practices: list-style-type، list-style-position و list-style-image نوع، محل و تصویر نشانگر را کنترل می‌کنند.", "List Best Practices: شمارنده‌های CSS با counter-reset، counter-increment و توابع counter() و counters() شماره‌گذاری سفارشی می‌سازند.", "کاربرد عملی: برای فهرست‌های ناوبری، مراحل، فهرست‌های تو در تو و شماره‌گذاری بخش‌های محتوا از این امکانات استفاده کنید."],
        "/* List Best Practices */\nul {\n  padding-inline-start: 1.25rem;\n  list-style-type: disc;\n}\nol {\n  list-style-type: decimal;\n}\nli + li {\n  margin-block-start: 0.25rem;\n}",
        "نتیجه: فهرست‌ها نشانگر و فاصلهٔ منظم دارند.",
        "برای حفظ معنای فهرست، ساختار ul و ol و li را حفظ کنید و نمایش list-style را فقط در صورت نیاز حذف نمایید.",
        "css");

})();
