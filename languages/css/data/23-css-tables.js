(function () {
    const add = cssGroup("23. CSS Tables");

    add(584,
        "Introduction to CSS Tables",
        "در این درس «Introduction to CSS Tables» را بررسی می‌کنیم. جداول HTML با ویژگی‌های CSS برای حاشیه، فاصله، تراز، رنگ و واکنش‌گرایی استایل می‌شوند.",
        ["Introduction to CSS Tables: border-collapse و border-spacing فاصلهٔ سلول‌ها را کنترل می‌کنند و table-layout نحوهٔ محاسبهٔ عرض جدول را تعیین می‌کند.", "Introduction to CSS Tables: پس‌زمینه‌ها، ردیف‌های راه‌راه، حالت هاور، عنوان و تراز عمودی خوانایی جدول را افزایش می‌دهند.", "کاربرد عملی: برای جدول‌های داده در صفحات باریک از پوشش اسکرول‌پذیر یا تغییر چیدمان به کارت‌های واکنش‌گرا استفاده کنید."],
        "/* Introduction to CSS Tables */\ntable {\n  border-collapse: collapse;\n  width: 100%;\n}\ntbody tr:nth-child(even) {\n  background: #f8fafc;\n}\ntbody tr:hover {\n  background: #eff6ff;\n}",
        "نتیجه: Introduction to CSS Tables با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "از جدول فقط برای داده‌های جدولی استفاده کنید و برای دسترس‌پذیری سرستون‌ها را با th و caption معنادار تعریف نمایید.",
        "css");

    add(585,
        "Table Borders",
        "در این درس «Table Borders» را بررسی می‌کنیم. جداول HTML با ویژگی‌های CSS برای حاشیه، فاصله، تراز، رنگ و واکنش‌گرایی استایل می‌شوند.",
        ["Table Borders: border-collapse و border-spacing فاصلهٔ سلول‌ها را کنترل می‌کنند و table-layout نحوهٔ محاسبهٔ عرض جدول را تعیین می‌کند.", "Table Borders: پس‌زمینه‌ها، ردیف‌های راه‌راه، حالت هاور، عنوان و تراز عمودی خوانایی جدول را افزایش می‌دهند.", "کاربرد عملی: برای جدول‌های داده در صفحات باریک از پوشش اسکرول‌پذیر یا تغییر چیدمان به کارت‌های واکنش‌گرا استفاده کنید."],
        "/* Table Borders */\ntable {\n  border-collapse: collapse;\n  width: 100%;\n}\ntbody tr:nth-child(even) {\n  background: #f8fafc;\n}\ntbody tr:hover {\n  background: #eff6ff;\n}",
        "نتیجه: Table Borders با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "از جدول فقط برای داده‌های جدولی استفاده کنید و برای دسترس‌پذیری سرستون‌ها را با th و caption معنادار تعریف نمایید.",
        "css");

    add(586,
        "border-collapse",
        "در این درس «border-collapse» را بررسی می‌کنیم. جداول HTML با ویژگی‌های CSS برای حاشیه، فاصله، تراز، رنگ و واکنش‌گرایی استایل می‌شوند.",
        ["border-collapse: border-collapse و border-spacing فاصلهٔ سلول‌ها را کنترل می‌کنند و table-layout نحوهٔ محاسبهٔ عرض جدول را تعیین می‌کند.", "border-collapse: پس‌زمینه‌ها، ردیف‌های راه‌راه، حالت هاور، عنوان و تراز عمودی خوانایی جدول را افزایش می‌دهند.", "کاربرد عملی: برای جدول‌های داده در صفحات باریک از پوشش اسکرول‌پذیر یا تغییر چیدمان به کارت‌های واکنش‌گرا استفاده کنید."],
        "table {\n  border-collapse: collapse;\n}",
        "نتیجه: ویژگی border-collapse روی عنصر نمونه اعمال می‌شود.",
        "از جدول فقط برای داده‌های جدولی استفاده کنید و برای دسترس‌پذیری سرستون‌ها را با th و caption معنادار تعریف نمایید.",
        "css");

    add(587,
        "border-spacing",
        "در این درس «border-spacing» را بررسی می‌کنیم. جداول HTML با ویژگی‌های CSS برای حاشیه، فاصله، تراز، رنگ و واکنش‌گرایی استایل می‌شوند.",
        ["border-spacing: border-collapse و border-spacing فاصلهٔ سلول‌ها را کنترل می‌کنند و table-layout نحوهٔ محاسبهٔ عرض جدول را تعیین می‌کند.", "border-spacing: پس‌زمینه‌ها، ردیف‌های راه‌راه، حالت هاور، عنوان و تراز عمودی خوانایی جدول را افزایش می‌دهند.", "کاربرد عملی: برای جدول‌های داده در صفحات باریک از پوشش اسکرول‌پذیر یا تغییر چیدمان به کارت‌های واکنش‌گرا استفاده کنید."],
        "table {\n  border-spacing: 0 8px;\n}",
        "نتیجه: ویژگی border-spacing روی عنصر نمونه اعمال می‌شود.",
        "از جدول فقط برای داده‌های جدولی استفاده کنید و برای دسترس‌پذیری سرستون‌ها را با th و caption معنادار تعریف نمایید.",
        "css");

    add(588,
        "Table Width",
        "در این درس «Table Width» را بررسی می‌کنیم. جداول HTML با ویژگی‌های CSS برای حاشیه، فاصله، تراز، رنگ و واکنش‌گرایی استایل می‌شوند.",
        ["Table Width: border-collapse و border-spacing فاصلهٔ سلول‌ها را کنترل می‌کنند و table-layout نحوهٔ محاسبهٔ عرض جدول را تعیین می‌کند.", "Table Width: پس‌زمینه‌ها، ردیف‌های راه‌راه، حالت هاور، عنوان و تراز عمودی خوانایی جدول را افزایش می‌دهند.", "کاربرد عملی: برای جدول‌های داده در صفحات باریک از پوشش اسکرول‌پذیر یا تغییر چیدمان به کارت‌های واکنش‌گرا استفاده کنید."],
        "/* Table Width */\ntable {\n  border-collapse: collapse;\n  width: 100%;\n}\ntbody tr:nth-child(even) {\n  background: #f8fafc;\n}\ntbody tr:hover {\n  background: #eff6ff;\n}",
        "نتیجه: Table Width با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "از جدول فقط برای داده‌های جدولی استفاده کنید و برای دسترس‌پذیری سرستون‌ها را با th و caption معنادار تعریف نمایید.",
        "css");

    add(589,
        "Table Height",
        "در این درس «Table Height» را بررسی می‌کنیم. جداول HTML با ویژگی‌های CSS برای حاشیه، فاصله، تراز، رنگ و واکنش‌گرایی استایل می‌شوند.",
        ["Table Height: border-collapse و border-spacing فاصلهٔ سلول‌ها را کنترل می‌کنند و table-layout نحوهٔ محاسبهٔ عرض جدول را تعیین می‌کند.", "Table Height: پس‌زمینه‌ها، ردیف‌های راه‌راه، حالت هاور، عنوان و تراز عمودی خوانایی جدول را افزایش می‌دهند.", "کاربرد عملی: برای جدول‌های داده در صفحات باریک از پوشش اسکرول‌پذیر یا تغییر چیدمان به کارت‌های واکنش‌گرا استفاده کنید."],
        "/* Table Height */\ntable {\n  border-collapse: collapse;\n  width: 100%;\n}\ntbody tr:nth-child(even) {\n  background: #f8fafc;\n}\ntbody tr:hover {\n  background: #eff6ff;\n}",
        "نتیجه: Table Height با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "از جدول فقط برای داده‌های جدولی استفاده کنید و برای دسترس‌پذیری سرستون‌ها را با th و caption معنادار تعریف نمایید.",
        "css");

    add(590,
        "Table Alignment",
        "در این درس «Table Alignment» را بررسی می‌کنیم. جداول HTML با ویژگی‌های CSS برای حاشیه، فاصله، تراز، رنگ و واکنش‌گرایی استایل می‌شوند.",
        ["Table Alignment: border-collapse و border-spacing فاصلهٔ سلول‌ها را کنترل می‌کنند و table-layout نحوهٔ محاسبهٔ عرض جدول را تعیین می‌کند.", "Table Alignment: پس‌زمینه‌ها، ردیف‌های راه‌راه، حالت هاور، عنوان و تراز عمودی خوانایی جدول را افزایش می‌دهند.", "کاربرد عملی: برای جدول‌های داده در صفحات باریک از پوشش اسکرول‌پذیر یا تغییر چیدمان به کارت‌های واکنش‌گرا استفاده کنید."],
        "/* Table Alignment */\ntable {\n  border-collapse: collapse;\n  width: 100%;\n}\ntbody tr:nth-child(even) {\n  background: #f8fafc;\n}\ntbody tr:hover {\n  background: #eff6ff;\n}",
        "نتیجه: Table Alignment با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "از جدول فقط برای داده‌های جدولی استفاده کنید و برای دسترس‌پذیری سرستون‌ها را با th و caption معنادار تعریف نمایید.",
        "css");

    add(591,
        "Table Padding",
        "در این درس «Table Padding» را بررسی می‌کنیم. جداول HTML با ویژگی‌های CSS برای حاشیه، فاصله، تراز، رنگ و واکنش‌گرایی استایل می‌شوند.",
        ["Table Padding: border-collapse و border-spacing فاصلهٔ سلول‌ها را کنترل می‌کنند و table-layout نحوهٔ محاسبهٔ عرض جدول را تعیین می‌کند.", "Table Padding: پس‌زمینه‌ها، ردیف‌های راه‌راه، حالت هاور، عنوان و تراز عمودی خوانایی جدول را افزایش می‌دهند.", "کاربرد عملی: برای جدول‌های داده در صفحات باریک از پوشش اسکرول‌پذیر یا تغییر چیدمان به کارت‌های واکنش‌گرا استفاده کنید."],
        "/* Table Padding */\ntable {\n  border-collapse: collapse;\n  width: 100%;\n}\ntbody tr:nth-child(even) {\n  background: #f8fafc;\n}\ntbody tr:hover {\n  background: #eff6ff;\n}",
        "نتیجه: Table Padding با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "از جدول فقط برای داده‌های جدولی استفاده کنید و برای دسترس‌پذیری سرستون‌ها را با th و caption معنادار تعریف نمایید.",
        "css");

    add(592,
        "Table Text Alignment",
        "در این درس «Table Text Alignment» را بررسی می‌کنیم. جداول HTML با ویژگی‌های CSS برای حاشیه، فاصله، تراز، رنگ و واکنش‌گرایی استایل می‌شوند.",
        ["Table Text Alignment: border-collapse و border-spacing فاصلهٔ سلول‌ها را کنترل می‌کنند و table-layout نحوهٔ محاسبهٔ عرض جدول را تعیین می‌کند.", "Table Text Alignment: پس‌زمینه‌ها، ردیف‌های راه‌راه، حالت هاور، عنوان و تراز عمودی خوانایی جدول را افزایش می‌دهند.", "کاربرد عملی: برای جدول‌های داده در صفحات باریک از پوشش اسکرول‌پذیر یا تغییر چیدمان به کارت‌های واکنش‌گرا استفاده کنید."],
        "/* Table Text Alignment */\ntable {\n  border-collapse: collapse;\n  width: 100%;\n}\ntbody tr:nth-child(even) {\n  background: #f8fafc;\n}\ntbody tr:hover {\n  background: #eff6ff;\n}",
        "نتیجه: Table Text Alignment با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "از جدول فقط برای داده‌های جدولی استفاده کنید و برای دسترس‌پذیری سرستون‌ها را با th و caption معنادار تعریف نمایید.",
        "css");

    add(593,
        "Table Backgrounds",
        "در این درس «Table Backgrounds» را بررسی می‌کنیم. جداول HTML با ویژگی‌های CSS برای حاشیه، فاصله، تراز، رنگ و واکنش‌گرایی استایل می‌شوند.",
        ["Table Backgrounds: border-collapse و border-spacing فاصلهٔ سلول‌ها را کنترل می‌کنند و table-layout نحوهٔ محاسبهٔ عرض جدول را تعیین می‌کند.", "Table Backgrounds: پس‌زمینه‌ها، ردیف‌های راه‌راه، حالت هاور، عنوان و تراز عمودی خوانایی جدول را افزایش می‌دهند.", "کاربرد عملی: برای جدول‌های داده در صفحات باریک از پوشش اسکرول‌پذیر یا تغییر چیدمان به کارت‌های واکنش‌گرا استفاده کنید."],
        "/* Table Backgrounds */\ntable {\n  border-collapse: collapse;\n  width: 100%;\n}\ntbody tr:nth-child(even) {\n  background: #f8fafc;\n}\ntbody tr:hover {\n  background: #eff6ff;\n}",
        "نتیجه: Table Backgrounds با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "از جدول فقط برای داده‌های جدولی استفاده کنید و برای دسترس‌پذیری سرستون‌ها را با th و caption معنادار تعریف نمایید.",
        "css");

    add(594,
        "Table Colors",
        "در این درس «Table Colors» را بررسی می‌کنیم. جداول HTML با ویژگی‌های CSS برای حاشیه، فاصله، تراز، رنگ و واکنش‌گرایی استایل می‌شوند.",
        ["Table Colors: border-collapse و border-spacing فاصلهٔ سلول‌ها را کنترل می‌کنند و table-layout نحوهٔ محاسبهٔ عرض جدول را تعیین می‌کند.", "Table Colors: پس‌زمینه‌ها، ردیف‌های راه‌راه، حالت هاور، عنوان و تراز عمودی خوانایی جدول را افزایش می‌دهند.", "کاربرد عملی: برای جدول‌های داده در صفحات باریک از پوشش اسکرول‌پذیر یا تغییر چیدمان به کارت‌های واکنش‌گرا استفاده کنید."],
        "/* Table Colors */\ntable {\n  border-collapse: collapse;\n  width: 100%;\n}\ntbody tr:nth-child(even) {\n  background: #f8fafc;\n}\ntbody tr:hover {\n  background: #eff6ff;\n}",
        "نتیجه: Table Colors با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "از جدول فقط برای داده‌های جدولی استفاده کنید و برای دسترس‌پذیری سرستون‌ها را با th و caption معنادار تعریف نمایید.",
        "css");

    add(595,
        "Table Hover Effects",
        "در این درس «Table Hover Effects» را بررسی می‌کنیم. جداول HTML با ویژگی‌های CSS برای حاشیه، فاصله، تراز، رنگ و واکنش‌گرایی استایل می‌شوند.",
        ["Table Hover Effects: border-collapse و border-spacing فاصلهٔ سلول‌ها را کنترل می‌کنند و table-layout نحوهٔ محاسبهٔ عرض جدول را تعیین می‌کند.", "Table Hover Effects: پس‌زمینه‌ها، ردیف‌های راه‌راه، حالت هاور، عنوان و تراز عمودی خوانایی جدول را افزایش می‌دهند.", "کاربرد عملی: برای جدول‌های داده در صفحات باریک از پوشش اسکرول‌پذیر یا تغییر چیدمان به کارت‌های واکنش‌گرا استفاده کنید."],
        "/* Table Hover Effects */\ntable {\n  border-collapse: collapse;\n  width: 100%;\n}\ntbody tr:nth-child(even) {\n  background: #f8fafc;\n}\ntbody tr:hover {\n  background: #eff6ff;\n}",
        "نتیجه: Table Hover Effects با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "از جدول فقط برای داده‌های جدولی استفاده کنید و برای دسترس‌پذیری سرستون‌ها را با th و caption معنادار تعریف نمایید.",
        "css");

    add(596,
        "Table Striped Rows",
        "در این درس «Table Striped Rows» را بررسی می‌کنیم. جداول HTML با ویژگی‌های CSS برای حاشیه، فاصله، تراز، رنگ و واکنش‌گرایی استایل می‌شوند.",
        ["Table Striped Rows: border-collapse و border-spacing فاصلهٔ سلول‌ها را کنترل می‌کنند و table-layout نحوهٔ محاسبهٔ عرض جدول را تعیین می‌کند.", "Table Striped Rows: پس‌زمینه‌ها، ردیف‌های راه‌راه، حالت هاور، عنوان و تراز عمودی خوانایی جدول را افزایش می‌دهند.", "کاربرد عملی: برای جدول‌های داده در صفحات باریک از پوشش اسکرول‌پذیر یا تغییر چیدمان به کارت‌های واکنش‌گرا استفاده کنید."],
        "/* Table Striped Rows */\ntable {\n  border-collapse: collapse;\n  width: 100%;\n}\ntbody tr:nth-child(even) {\n  background: #f8fafc;\n}\ntbody tr:hover {\n  background: #eff6ff;\n}",
        "نتیجه: Table Striped Rows با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "از جدول فقط برای داده‌های جدولی استفاده کنید و برای دسترس‌پذیری سرستون‌ها را با th و caption معنادار تعریف نمایید.",
        "css");

    add(597,
        "Table Header Styling",
        "در این درس «Table Header Styling» را بررسی می‌کنیم. جداول HTML با ویژگی‌های CSS برای حاشیه، فاصله، تراز، رنگ و واکنش‌گرایی استایل می‌شوند.",
        ["Table Header Styling: border-collapse و border-spacing فاصلهٔ سلول‌ها را کنترل می‌کنند و table-layout نحوهٔ محاسبهٔ عرض جدول را تعیین می‌کند.", "Table Header Styling: پس‌زمینه‌ها، ردیف‌های راه‌راه، حالت هاور، عنوان و تراز عمودی خوانایی جدول را افزایش می‌دهند.", "کاربرد عملی: برای جدول‌های داده در صفحات باریک از پوشش اسکرول‌پذیر یا تغییر چیدمان به کارت‌های واکنش‌گرا استفاده کنید."],
        "/* Table Header Styling */\ntable {\n  border-collapse: collapse;\n  width: 100%;\n}\ntbody tr:nth-child(even) {\n  background: #f8fafc;\n}\ntbody tr:hover {\n  background: #eff6ff;\n}",
        "نتیجه: Table Header Styling با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "از جدول فقط برای داده‌های جدولی استفاده کنید و برای دسترس‌پذیری سرستون‌ها را با th و caption معنادار تعریف نمایید.",
        "css");

    add(598,
        "Table Captions",
        "در این درس «Table Captions» را بررسی می‌کنیم. جداول HTML با ویژگی‌های CSS برای حاشیه، فاصله، تراز، رنگ و واکنش‌گرایی استایل می‌شوند.",
        ["Table Captions: border-collapse و border-spacing فاصلهٔ سلول‌ها را کنترل می‌کنند و table-layout نحوهٔ محاسبهٔ عرض جدول را تعیین می‌کند.", "Table Captions: پس‌زمینه‌ها، ردیف‌های راه‌راه، حالت هاور، عنوان و تراز عمودی خوانایی جدول را افزایش می‌دهند.", "کاربرد عملی: برای جدول‌های داده در صفحات باریک از پوشش اسکرول‌پذیر یا تغییر چیدمان به کارت‌های واکنش‌گرا استفاده کنید."],
        "/* Table Captions */\ntable {\n  border-collapse: collapse;\n  width: 100%;\n}\ntbody tr:nth-child(even) {\n  background: #f8fafc;\n}\ntbody tr:hover {\n  background: #eff6ff;\n}",
        "نتیجه: Table Captions با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "از جدول فقط برای داده‌های جدولی استفاده کنید و برای دسترس‌پذیری سرستون‌ها را با th و caption معنادار تعریف نمایید.",
        "css");

    add(599,
        "table-layout",
        "در این درس «table-layout» را بررسی می‌کنیم. جداول HTML با ویژگی‌های CSS برای حاشیه، فاصله، تراز، رنگ و واکنش‌گرایی استایل می‌شوند.",
        ["table-layout: border-collapse و border-spacing فاصلهٔ سلول‌ها را کنترل می‌کنند و table-layout نحوهٔ محاسبهٔ عرض جدول را تعیین می‌کند.", "table-layout: پس‌زمینه‌ها، ردیف‌های راه‌راه، حالت هاور، عنوان و تراز عمودی خوانایی جدول را افزایش می‌دهند.", "کاربرد عملی: برای جدول‌های داده در صفحات باریک از پوشش اسکرول‌پذیر یا تغییر چیدمان به کارت‌های واکنش‌گرا استفاده کنید."],
        "table {\n  table-layout: fixed;\n}",
        "نتیجه: ویژگی table-layout روی عنصر نمونه اعمال می‌شود.",
        "از جدول فقط برای داده‌های جدولی استفاده کنید و برای دسترس‌پذیری سرستون‌ها را با th و caption معنادار تعریف نمایید.",
        "css");

    add(600,
        "empty-cells",
        "در این درس «empty-cells» را بررسی می‌کنیم. جداول HTML با ویژگی‌های CSS برای حاشیه، فاصله، تراز، رنگ و واکنش‌گرایی استایل می‌شوند.",
        ["empty-cells: border-collapse و border-spacing فاصلهٔ سلول‌ها را کنترل می‌کنند و table-layout نحوهٔ محاسبهٔ عرض جدول را تعیین می‌کند.", "empty-cells: پس‌زمینه‌ها، ردیف‌های راه‌راه، حالت هاور، عنوان و تراز عمودی خوانایی جدول را افزایش می‌دهند.", "کاربرد عملی: برای جدول‌های داده در صفحات باریک از پوشش اسکرول‌پذیر یا تغییر چیدمان به کارت‌های واکنش‌گرا استفاده کنید."],
        "table {\n  empty-cells: hide;\n}",
        "نتیجه: ویژگی empty-cells روی عنصر نمونه اعمال می‌شود.",
        "از جدول فقط برای داده‌های جدولی استفاده کنید و برای دسترس‌پذیری سرستون‌ها را با th و caption معنادار تعریف نمایید.",
        "css");

    add(601,
        "Vertical Alignment",
        "در این درس «Vertical Alignment» را بررسی می‌کنیم. جداول HTML با ویژگی‌های CSS برای حاشیه، فاصله، تراز، رنگ و واکنش‌گرایی استایل می‌شوند.",
        ["Vertical Alignment: border-collapse و border-spacing فاصلهٔ سلول‌ها را کنترل می‌کنند و table-layout نحوهٔ محاسبهٔ عرض جدول را تعیین می‌کند.", "Vertical Alignment: پس‌زمینه‌ها، ردیف‌های راه‌راه، حالت هاور، عنوان و تراز عمودی خوانایی جدول را افزایش می‌دهند.", "کاربرد عملی: برای جدول‌های داده در صفحات باریک از پوشش اسکرول‌پذیر یا تغییر چیدمان به کارت‌های واکنش‌گرا استفاده کنید."],
        "/* Vertical Alignment */\ntable {\n  width: 100%;\n  border-collapse: collapse;\n}\nth, td {\n  padding: 0.6rem 0.75rem;\n  border-bottom: 1px solid #e2e8f0;\n  text-align: start;\n}\nthead {\n  background: #f8fafc;\n}",
        "نتیجه: جدول با حاشیه‌های جمع‌شده و سرستون متمایز نمایش داده می‌شود.",
        "از جدول فقط برای داده‌های جدولی استفاده کنید و برای دسترس‌پذیری سرستون‌ها را با th و caption معنادار تعریف نمایید.",
        "css");

    add(602,
        "Responsive Tables",
        "در این درس «Responsive Tables» را بررسی می‌کنیم. جداول HTML با ویژگی‌های CSS برای حاشیه، فاصله، تراز، رنگ و واکنش‌گرایی استایل می‌شوند.",
        ["Responsive Tables: border-collapse و border-spacing فاصلهٔ سلول‌ها را کنترل می‌کنند و table-layout نحوهٔ محاسبهٔ عرض جدول را تعیین می‌کند.", "Responsive Tables: پس‌زمینه‌ها، ردیف‌های راه‌راه، حالت هاور، عنوان و تراز عمودی خوانایی جدول را افزایش می‌دهند.", "کاربرد عملی: برای جدول‌های داده در صفحات باریک از پوشش اسکرول‌پذیر یا تغییر چیدمان به کارت‌های واکنش‌گرا استفاده کنید."],
        ".table-wrap {\n  overflow-x: auto;\n}\ntable {\n  min-width: 640px;\n  border-collapse: collapse;\n}",
        "نتیجه: Responsive Tables در یک نمونهٔ کوتاه CSS نمایش داده می‌شود.",
        "از جدول فقط برای داده‌های جدولی استفاده کنید و برای دسترس‌پذیری سرستون‌ها را با th و caption معنادار تعریف نمایید.",
        "css");

    add(603,
        "Scrollable Tables",
        "در این درس «Scrollable Tables» را بررسی می‌کنیم. جداول HTML با ویژگی‌های CSS برای حاشیه، فاصله، تراز، رنگ و واکنش‌گرایی استایل می‌شوند.",
        ["Scrollable Tables: border-collapse و border-spacing فاصلهٔ سلول‌ها را کنترل می‌کنند و table-layout نحوهٔ محاسبهٔ عرض جدول را تعیین می‌کند.", "Scrollable Tables: پس‌زمینه‌ها، ردیف‌های راه‌راه، حالت هاور، عنوان و تراز عمودی خوانایی جدول را افزایش می‌دهند.", "کاربرد عملی: برای جدول‌های داده در صفحات باریک از پوشش اسکرول‌پذیر یا تغییر چیدمان به کارت‌های واکنش‌گرا استفاده کنید."],
        "/* Scrollable Tables */\ntable {\n  border-collapse: collapse;\n  width: 100%;\n}\ntbody tr:nth-child(even) {\n  background: #f8fafc;\n}\ntbody tr:hover {\n  background: #eff6ff;\n}",
        "نتیجه: Scrollable Tables با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "از جدول فقط برای داده‌های جدولی استفاده کنید و برای دسترس‌پذیری سرستون‌ها را با th و caption معنادار تعریف نمایید.",
        "css");

    add(604,
        "Table Display Values",
        "در این درس «Table Display Values» را بررسی می‌کنیم. جداول HTML با ویژگی‌های CSS برای حاشیه، فاصله، تراز، رنگ و واکنش‌گرایی استایل می‌شوند.",
        ["Table Display Values: border-collapse و border-spacing فاصلهٔ سلول‌ها را کنترل می‌کنند و table-layout نحوهٔ محاسبهٔ عرض جدول را تعیین می‌کند.", "Table Display Values: پس‌زمینه‌ها، ردیف‌های راه‌راه، حالت هاور، عنوان و تراز عمودی خوانایی جدول را افزایش می‌دهند.", "کاربرد عملی: برای جدول‌های داده در صفحات باریک از پوشش اسکرول‌پذیر یا تغییر چیدمان به کارت‌های واکنش‌گرا استفاده کنید."],
        "/* Table Display Values */\ntable {\n  border-collapse: collapse;\n  width: 100%;\n}\ntbody tr:nth-child(even) {\n  background: #f8fafc;\n}\ntbody tr:hover {\n  background: #eff6ff;\n}",
        "نتیجه: Table Display Values با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "از جدول فقط برای داده‌های جدولی استفاده کنید و برای دسترس‌پذیری سرستون‌ها را با th و caption معنادار تعریف نمایید.",
        "css");

    add(605,
        "Table Best Practices",
        "در این درس «Table Best Practices» را بررسی می‌کنیم. جداول HTML با ویژگی‌های CSS برای حاشیه، فاصله، تراز، رنگ و واکنش‌گرایی استایل می‌شوند.",
        ["Table Best Practices: border-collapse و border-spacing فاصلهٔ سلول‌ها را کنترل می‌کنند و table-layout نحوهٔ محاسبهٔ عرض جدول را تعیین می‌کند.", "Table Best Practices: پس‌زمینه‌ها، ردیف‌های راه‌راه، حالت هاور، عنوان و تراز عمودی خوانایی جدول را افزایش می‌دهند.", "کاربرد عملی: برای جدول‌های داده در صفحات باریک از پوشش اسکرول‌پذیر یا تغییر چیدمان به کارت‌های واکنش‌گرا استفاده کنید."],
        "/* Table Best Practices */\ntable {\n  border-collapse: collapse;\n  width: 100%;\n}\ntbody tr:nth-child(even) {\n  background: #f8fafc;\n}\ntbody tr:hover {\n  background: #eff6ff;\n}",
        "نتیجه: Table Best Practices با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "از جدول فقط برای داده‌های جدولی استفاده کنید و برای دسترس‌پذیری سرستون‌ها را با th و caption معنادار تعریف نمایید.",
        "css");

})();
