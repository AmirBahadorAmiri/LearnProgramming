(function () {
    const add = cssGroup("45. CSS Nesting and Modern Layout Features");

    add(1240,
        "Introduction to CSS Nesting",
        "در این درس «Introduction to CSS Nesting» را بررسی می‌کنیم. قابلیت‌های مدرن CSS مانند nesting، anchor positioning و view transitions استایل‌نویسی و تجربهٔ تعامل را ساده‌تر می‌کنند.",
        ["Introduction to CSS Nesting: Nesting قواعد را به‌صورت تودرتو با انتخابگر & ممکن می‌کند و specificity آن بر پایهٔ قواعد بازشده محاسبه می‌شود.", "Introduction to CSS Nesting: Anchor positioning عناصر مانند popoverها را به لنگرها متصل می‌کند و View Transitions تغییر نما بین وضعیت‌ها یا صفحات را انیمیت می‌کند.", "کاربرد عملی: برای کامپوننت‌های امروزی از nesting برای خوانایی، از anchor positioning برای منوها و از view transitions برای جابه‌جایی نما استفاده کنید."],
        "/* Introduction to CSS Nesting */\n.menu {\n  position: relative;\n  & > a {\n    color: #1d4ed8;\n  }\n}\n.trigger {\n  anchor-name: --menu;\n}",
        "نتیجه: Introduction to CSS Nesting با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "قابلیت‌های مدرن را با @supports و fallback بررسی کنید و به پشتیبانی مرورگر هدف پروژه توجه نمایید.",
        "css");

    add(1241,
        "Nested Style Rules",
        "در این درس «Nested Style Rules» را بررسی می‌کنیم. قابلیت‌های مدرن CSS مانند nesting، anchor positioning و view transitions استایل‌نویسی و تجربهٔ تعامل را ساده‌تر می‌کنند.",
        ["Nested Style Rules: Nesting قواعد را به‌صورت تودرتو با انتخابگر & ممکن می‌کند و specificity آن بر پایهٔ قواعد بازشده محاسبه می‌شود.", "Nested Style Rules: Anchor positioning عناصر مانند popoverها را به لنگرها متصل می‌کند و View Transitions تغییر نما بین وضعیت‌ها یا صفحات را انیمیت می‌کند.", "کاربرد عملی: برای کامپوننت‌های امروزی از nesting برای خوانایی، از anchor positioning برای منوها و از view transitions برای جابه‌جایی نما استفاده کنید."],
        "/* Nested Style Rules */\n.menu {\n  position: relative;\n  & > a {\n    color: #1d4ed8;\n  }\n}\n.trigger {\n  anchor-name: --menu;\n}",
        "نتیجه: Nested Style Rules با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "قابلیت‌های مدرن را با @supports و fallback بررسی کنید و به پشتیبانی مرورگر هدف پروژه توجه نمایید.",
        "css");

    add(1242,
        "Nesting Selector (&)",
        "در این درس «Nesting Selector (&)» را بررسی می‌کنیم. قابلیت‌های مدرن CSS مانند nesting، anchor positioning و view transitions استایل‌نویسی و تجربهٔ تعامل را ساده‌تر می‌کنند.",
        ["Nesting Selector (&): Nesting قواعد را به‌صورت تودرتو با انتخابگر & ممکن می‌کند و specificity آن بر پایهٔ قواعد بازشده محاسبه می‌شود.", "Nesting Selector (&): Anchor positioning عناصر مانند popoverها را به لنگرها متصل می‌کند و View Transitions تغییر نما بین وضعیت‌ها یا صفحات را انیمیت می‌کند.", "کاربرد عملی: برای کامپوننت‌های امروزی از nesting برای خوانایی، از anchor positioning برای منوها و از view transitions برای جابه‌جایی نما استفاده کنید."],
        "/* Nesting Selector (&) */\n.menu {\n  position: relative;\n  & > a {\n    color: #1d4ed8;\n  }\n}\n.trigger {\n  anchor-name: --menu;\n}",
        "نتیجه: Nesting Selector (&) با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "قابلیت‌های مدرن را با @supports و fallback بررسی کنید و به پشتیبانی مرورگر هدف پروژه توجه نمایید.",
        "css");

    add(1243,
        "Nested Selectors",
        "در این درس «Nested Selectors» را بررسی می‌کنیم. قابلیت‌های مدرن CSS مانند nesting، anchor positioning و view transitions استایل‌نویسی و تجربهٔ تعامل را ساده‌تر می‌کنند.",
        ["Nested Selectors: Nesting قواعد را به‌صورت تودرتو با انتخابگر & ممکن می‌کند و specificity آن بر پایهٔ قواعد بازشده محاسبه می‌شود.", "Nested Selectors: Anchor positioning عناصر مانند popoverها را به لنگرها متصل می‌کند و View Transitions تغییر نما بین وضعیت‌ها یا صفحات را انیمیت می‌کند.", "کاربرد عملی: برای کامپوننت‌های امروزی از nesting برای خوانایی، از anchor positioning برای منوها و از view transitions برای جابه‌جایی نما استفاده کنید."],
        "/* Nested Selectors */\n.menu {\n  position: relative;\n  & > a {\n    color: #1d4ed8;\n  }\n}\n.trigger {\n  anchor-name: --menu;\n}",
        "نتیجه: Nested Selectors با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "قابلیت‌های مدرن را با @supports و fallback بررسی کنید و به پشتیبانی مرورگر هدف پروژه توجه نمایید.",
        "css");

    add(1244,
        "Nesting Declarations",
        "در این درس «Nesting Declarations» را بررسی می‌کنیم. قابلیت‌های مدرن CSS مانند nesting، anchor positioning و view transitions استایل‌نویسی و تجربهٔ تعامل را ساده‌تر می‌کنند.",
        ["Nesting Declarations: Nesting قواعد را به‌صورت تودرتو با انتخابگر & ممکن می‌کند و specificity آن بر پایهٔ قواعد بازشده محاسبه می‌شود.", "Nesting Declarations: Anchor positioning عناصر مانند popoverها را به لنگرها متصل می‌کند و View Transitions تغییر نما بین وضعیت‌ها یا صفحات را انیمیت می‌کند.", "کاربرد عملی: برای کامپوننت‌های امروزی از nesting برای خوانایی، از anchor positioning برای منوها و از view transitions برای جابه‌جایی نما استفاده کنید."],
        "/* Nesting Declarations */\n.menu {\n  position: relative;\n  & > a {\n    color: #1d4ed8;\n  }\n}\n.trigger {\n  anchor-name: --menu;\n}",
        "نتیجه: Nesting Declarations با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "قابلیت‌های مدرن را با @supports و fallback بررسی کنید و به پشتیبانی مرورگر هدف پروژه توجه نمایید.",
        "css");

    add(1245,
        "Nesting Specificity",
        "در این درس «Nesting Specificity» را بررسی می‌کنیم. قابلیت‌های مدرن CSS مانند nesting، anchor positioning و view transitions استایل‌نویسی و تجربهٔ تعامل را ساده‌تر می‌کنند.",
        ["Nesting Specificity: Nesting قواعد را به‌صورت تودرتو با انتخابگر & ممکن می‌کند و specificity آن بر پایهٔ قواعد بازشده محاسبه می‌شود.", "Nesting Specificity: Anchor positioning عناصر مانند popoverها را به لنگرها متصل می‌کند و View Transitions تغییر نما بین وضعیت‌ها یا صفحات را انیمیت می‌کند.", "کاربرد عملی: برای کامپوننت‌های امروزی از nesting برای خوانایی، از anchor positioning برای منوها و از view transitions برای جابه‌جایی نما استفاده کنید."],
        "/* Nesting Specificity */\n.menu {\n  position: relative;\n  & > a {\n    color: #1d4ed8;\n  }\n}\n.trigger {\n  anchor-name: --menu;\n}",
        "نتیجه: Nesting Specificity با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "قابلیت‌های مدرن را با @supports و fallback بررسی کنید و به پشتیبانی مرورگر هدف پروژه توجه نمایید.",
        "css");

    add(1246,
        "Nested At-Rules",
        "در این درس «Nested At-Rules» را بررسی می‌کنیم. قابلیت‌های مدرن CSS مانند nesting، anchor positioning و view transitions استایل‌نویسی و تجربهٔ تعامل را ساده‌تر می‌کنند.",
        ["Nested At-Rules: Nesting قواعد را به‌صورت تودرتو با انتخابگر & ممکن می‌کند و specificity آن بر پایهٔ قواعد بازشده محاسبه می‌شود.", "Nested At-Rules: Anchor positioning عناصر مانند popoverها را به لنگرها متصل می‌کند و View Transitions تغییر نما بین وضعیت‌ها یا صفحات را انیمیت می‌کند.", "کاربرد عملی: برای کامپوننت‌های امروزی از nesting برای خوانایی، از anchor positioning برای منوها و از view transitions برای جابه‌جایی نما استفاده کنید."],
        "/* Focus: #1246 Nested At-Rules */\n@layer components {\n  @media (min-width: 48rem) {\n    .card {\n      display: grid;\n    }\n  }\n}",
        "نتیجه: at-ruleها می‌توانند داخل یکدیگر قرار بگیرند.",
        "قابلیت‌های مدرن را با @supports و fallback بررسی کنید و به پشتیبانی مرورگر هدف پروژه توجه نمایید.",
        "css");

    add(1247,
        "CSS Nesting Best Practices",
        "در این درس «CSS Nesting Best Practices» را بررسی می‌کنیم. قابلیت‌های مدرن CSS مانند nesting، anchor positioning و view transitions استایل‌نویسی و تجربهٔ تعامل را ساده‌تر می‌کنند.",
        ["CSS Nesting Best Practices: Nesting قواعد را به‌صورت تودرتو با انتخابگر & ممکن می‌کند و specificity آن بر پایهٔ قواعد بازشده محاسبه می‌شود.", "CSS Nesting Best Practices: Anchor positioning عناصر مانند popoverها را به لنگرها متصل می‌کند و View Transitions تغییر نما بین وضعیت‌ها یا صفحات را انیمیت می‌کند.", "کاربرد عملی: برای کامپوننت‌های امروزی از nesting برای خوانایی، از anchor positioning برای منوها و از view transitions برای جابه‌جایی نما استفاده کنید."],
        "/* CSS Nesting Best Practices */\n.menu {\n  position: relative;\n  & > a {\n    color: #1d4ed8;\n  }\n}\n.trigger {\n  anchor-name: --menu;\n}",
        "نتیجه: CSS Nesting Best Practices با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "قابلیت‌های مدرن را با @supports و fallback بررسی کنید و به پشتیبانی مرورگر هدف پروژه توجه نمایید.",
        "css");

    add(1248,
        "CSS Anchor Positioning",
        "در این درس «CSS Anchor Positioning» را بررسی می‌کنیم. قابلیت‌های مدرن CSS مانند nesting، anchor positioning و view transitions استایل‌نویسی و تجربهٔ تعامل را ساده‌تر می‌کنند.",
        ["CSS Anchor Positioning: Nesting قواعد را به‌صورت تودرتو با انتخابگر & ممکن می‌کند و specificity آن بر پایهٔ قواعد بازشده محاسبه می‌شود.", "CSS Anchor Positioning: Anchor positioning عناصر مانند popoverها را به لنگرها متصل می‌کند و View Transitions تغییر نما بین وضعیت‌ها یا صفحات را انیمیت می‌کند.", "کاربرد عملی: برای کامپوننت‌های امروزی از nesting برای خوانایی، از anchor positioning برای منوها و از view transitions برای جابه‌جایی نما استفاده کنید."],
        "/* CSS Anchor Positioning */\n.menu {\n  position: relative;\n  & > a {\n    color: #1d4ed8;\n  }\n}\n.trigger {\n  anchor-name: --menu;\n}",
        "نتیجه: CSS Anchor Positioning با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "قابلیت‌های مدرن را با @supports و fallback بررسی کنید و به پشتیبانی مرورگر هدف پروژه توجه نمایید.",
        "css");

    add(1249,
        "Anchor Elements",
        "در این درس «Anchor Elements» را بررسی می‌کنیم. قابلیت‌های مدرن CSS مانند nesting، anchor positioning و view transitions استایل‌نویسی و تجربهٔ تعامل را ساده‌تر می‌کنند.",
        ["Anchor Elements: Nesting قواعد را به‌صورت تودرتو با انتخابگر & ممکن می‌کند و specificity آن بر پایهٔ قواعد بازشده محاسبه می‌شود.", "Anchor Elements: Anchor positioning عناصر مانند popoverها را به لنگرها متصل می‌کند و View Transitions تغییر نما بین وضعیت‌ها یا صفحات را انیمیت می‌کند.", "کاربرد عملی: برای کامپوننت‌های امروزی از nesting برای خوانایی، از anchor positioning برای منوها و از view transitions برای جابه‌جایی نما استفاده کنید."],
        "/* Anchor Elements */\n.menu {\n  position: relative;\n  & > a {\n    color: #1d4ed8;\n  }\n}\n.trigger {\n  anchor-name: --menu;\n}",
        "نتیجه: Anchor Elements با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "قابلیت‌های مدرن را با @supports و fallback بررسی کنید و به پشتیبانی مرورگر هدف پروژه توجه نمایید.",
        "css");

    add(1250,
        "anchor-name",
        "در این درس «anchor-name» را بررسی می‌کنیم. قابلیت‌های مدرن CSS مانند nesting، anchor positioning و view transitions استایل‌نویسی و تجربهٔ تعامل را ساده‌تر می‌کنند.",
        ["anchor-name: Nesting قواعد را به‌صورت تودرتو با انتخابگر & ممکن می‌کند و specificity آن بر پایهٔ قواعد بازشده محاسبه می‌شود.", "anchor-name: Anchor positioning عناصر مانند popoverها را به لنگرها متصل می‌کند و View Transitions تغییر نما بین وضعیت‌ها یا صفحات را انیمیت می‌کند.", "کاربرد عملی: برای کامپوننت‌های امروزی از nesting برای خوانایی، از anchor positioning برای منوها و از view transitions برای جابه‌جایی نما استفاده کنید."],
        ".box {\n  anchor-name: --menu-anchor;\n}",
        "نتیجه: ویژگی anchor-name روی عنصر نمونه اعمال می‌شود.",
        "قابلیت‌های مدرن را با @supports و fallback بررسی کنید و به پشتیبانی مرورگر هدف پروژه توجه نمایید.",
        "css");

    add(1251,
        "position-anchor",
        "در این درس «position-anchor» را بررسی می‌کنیم. قابلیت‌های مدرن CSS مانند nesting، anchor positioning و view transitions استایل‌نویسی و تجربهٔ تعامل را ساده‌تر می‌کنند.",
        ["position-anchor: Nesting قواعد را به‌صورت تودرتو با انتخابگر & ممکن می‌کند و specificity آن بر پایهٔ قواعد بازشده محاسبه می‌شود.", "position-anchor: Anchor positioning عناصر مانند popoverها را به لنگرها متصل می‌کند و View Transitions تغییر نما بین وضعیت‌ها یا صفحات را انیمیت می‌کند.", "کاربرد عملی: برای کامپوننت‌های امروزی از nesting برای خوانایی، از anchor positioning برای منوها و از view transitions برای جابه‌جایی نما استفاده کنید."],
        ".box {\n  position-anchor: --menu-anchor;\n}",
        "نتیجه: ویژگی position-anchor روی عنصر نمونه اعمال می‌شود.",
        "قابلیت‌های مدرن را با @supports و fallback بررسی کنید و به پشتیبانی مرورگر هدف پروژه توجه نمایید.",
        "css");

    add(1252,
        "position-area",
        "در این درس «position-area» را بررسی می‌کنیم. قابلیت‌های مدرن CSS مانند nesting، anchor positioning و view transitions استایل‌نویسی و تجربهٔ تعامل را ساده‌تر می‌کنند.",
        ["position-area: Nesting قواعد را به‌صورت تودرتو با انتخابگر & ممکن می‌کند و specificity آن بر پایهٔ قواعد بازشده محاسبه می‌شود.", "position-area: Anchor positioning عناصر مانند popoverها را به لنگرها متصل می‌کند و View Transitions تغییر نما بین وضعیت‌ها یا صفحات را انیمیت می‌کند.", "کاربرد عملی: برای کامپوننت‌های امروزی از nesting برای خوانایی، از anchor positioning برای منوها و از view transitions برای جابه‌جایی نما استفاده کنید."],
        ".box {\n  position-area: bottom span-right;\n}",
        "نتیجه: ویژگی position-area روی عنصر نمونه اعمال می‌شود.",
        "قابلیت‌های مدرن را با @supports و fallback بررسی کنید و به پشتیبانی مرورگر هدف پروژه توجه نمایید.",
        "css");

    add(1253,
        "position-try",
        "در این درس «position-try» را بررسی می‌کنیم. قابلیت‌های مدرن CSS مانند nesting، anchor positioning و view transitions استایل‌نویسی و تجربهٔ تعامل را ساده‌تر می‌کنند.",
        ["position-try: Nesting قواعد را به‌صورت تودرتو با انتخابگر & ممکن می‌کند و specificity آن بر پایهٔ قواعد بازشده محاسبه می‌شود.", "position-try: Anchor positioning عناصر مانند popoverها را به لنگرها متصل می‌کند و View Transitions تغییر نما بین وضعیت‌ها یا صفحات را انیمیت می‌کند.", "کاربرد عملی: برای کامپوننت‌های امروزی از nesting برای خوانایی، از anchor positioning برای منوها و از view transitions برای جابه‌جایی نما استفاده کنید."],
        ".box {\n  position-try: --flip-block;\n}",
        "نتیجه: ویژگی position-try روی عنصر نمونه اعمال می‌شود.",
        "قابلیت‌های مدرن را با @supports و fallback بررسی کنید و به پشتیبانی مرورگر هدف پروژه توجه نمایید.",
        "css");

    add(1254,
        "position-try-fallbacks",
        "در این درس «position-try-fallbacks» را بررسی می‌کنیم. قابلیت‌های مدرن CSS مانند nesting، anchor positioning و view transitions استایل‌نویسی و تجربهٔ تعامل را ساده‌تر می‌کنند.",
        ["position-try-fallbacks: Nesting قواعد را به‌صورت تودرتو با انتخابگر & ممکن می‌کند و specificity آن بر پایهٔ قواعد بازشده محاسبه می‌شود.", "position-try-fallbacks: Anchor positioning عناصر مانند popoverها را به لنگرها متصل می‌کند و View Transitions تغییر نما بین وضعیت‌ها یا صفحات را انیمیت می‌کند.", "کاربرد عملی: برای کامپوننت‌های امروزی از nesting برای خوانایی، از anchor positioning برای منوها و از view transitions برای جابه‌جایی نما استفاده کنید."],
        ".box {\n  position-try-fallbacks: flip-block, flip-inline;\n}",
        "نتیجه: ویژگی position-try-fallbacks روی عنصر نمونه اعمال می‌شود.",
        "قابلیت‌های مدرن را با @supports و fallback بررسی کنید و به پشتیبانی مرورگر هدف پروژه توجه نمایید.",
        "css");

    add(1255,
        "position-visibility",
        "در این درس «position-visibility» را بررسی می‌کنیم. قابلیت‌های مدرن CSS مانند nesting، anchor positioning و view transitions استایل‌نویسی و تجربهٔ تعامل را ساده‌تر می‌کنند.",
        ["position-visibility: Nesting قواعد را به‌صورت تودرتو با انتخابگر & ممکن می‌کند و specificity آن بر پایهٔ قواعد بازشده محاسبه می‌شود.", "position-visibility: Anchor positioning عناصر مانند popoverها را به لنگرها متصل می‌کند و View Transitions تغییر نما بین وضعیت‌ها یا صفحات را انیمیت می‌کند.", "کاربرد عملی: برای کامپوننت‌های امروزی از nesting برای خوانایی، از anchor positioning برای منوها و از view transitions برای جابه‌جایی نما استفاده کنید."],
        ".box {\n  position-visibility: anchors-visible;\n}",
        "نتیجه: ویژگی position-visibility روی عنصر نمونه اعمال می‌شود.",
        "قابلیت‌های مدرن را با @supports و fallback بررسی کنید و به پشتیبانی مرورگر هدف پروژه توجه نمایید.",
        "css");

    add(1256,
        "Anchor Functions",
        "در این درس «Anchor Functions» را بررسی می‌کنیم. قابلیت‌های مدرن CSS مانند nesting، anchor positioning و view transitions استایل‌نویسی و تجربهٔ تعامل را ساده‌تر می‌کنند.",
        ["Anchor Functions: Nesting قواعد را به‌صورت تودرتو با انتخابگر & ممکن می‌کند و specificity آن بر پایهٔ قواعد بازشده محاسبه می‌شود.", "Anchor Functions: Anchor positioning عناصر مانند popoverها را به لنگرها متصل می‌کند و View Transitions تغییر نما بین وضعیت‌ها یا صفحات را انیمیت می‌کند.", "کاربرد عملی: برای کامپوننت‌های امروزی از nesting برای خوانایی، از anchor positioning برای منوها و از view transitions برای جابه‌جایی نما استفاده کنید."],
        "/* Anchor Functions */\n.menu {\n  position: relative;\n  & > a {\n    color: #1d4ed8;\n  }\n}\n.trigger {\n  anchor-name: --menu;\n}",
        "نتیجه: Anchor Functions با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "قابلیت‌های مدرن را با @supports و fallback بررسی کنید و به پشتیبانی مرورگر هدف پروژه توجه نمایید.",
        "css");

    add(1257,
        "Anchor Positioning Fallbacks",
        "در این درس «Anchor Positioning Fallbacks» را بررسی می‌کنیم. قابلیت‌های مدرن CSS مانند nesting، anchor positioning و view transitions استایل‌نویسی و تجربهٔ تعامل را ساده‌تر می‌کنند.",
        ["Anchor Positioning Fallbacks: Nesting قواعد را به‌صورت تودرتو با انتخابگر & ممکن می‌کند و specificity آن بر پایهٔ قواعد بازشده محاسبه می‌شود.", "Anchor Positioning Fallbacks: Anchor positioning عناصر مانند popoverها را به لنگرها متصل می‌کند و View Transitions تغییر نما بین وضعیت‌ها یا صفحات را انیمیت می‌کند.", "کاربرد عملی: برای کامپوننت‌های امروزی از nesting برای خوانایی، از anchor positioning برای منوها و از view transitions برای جابه‌جایی نما استفاده کنید."],
        "/* Anchor Positioning Fallbacks */\n.menu {\n  position: relative;\n  & > a {\n    color: #1d4ed8;\n  }\n}\n.trigger {\n  anchor-name: --menu;\n}",
        "نتیجه: Anchor Positioning Fallbacks با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "قابلیت‌های مدرن را با @supports و fallback بررسی کنید و به پشتیبانی مرورگر هدف پروژه توجه نمایید.",
        "css");

    add(1258,
        "Popover and Anchor Positioning",
        "در این درس «Popover and Anchor Positioning» را بررسی می‌کنیم. قابلیت‌های مدرن CSS مانند nesting، anchor positioning و view transitions استایل‌نویسی و تجربهٔ تعامل را ساده‌تر می‌کنند.",
        ["Popover and Anchor Positioning: Nesting قواعد را به‌صورت تودرتو با انتخابگر & ممکن می‌کند و specificity آن بر پایهٔ قواعد بازشده محاسبه می‌شود.", "Popover and Anchor Positioning: Anchor positioning عناصر مانند popoverها را به لنگرها متصل می‌کند و View Transitions تغییر نما بین وضعیت‌ها یا صفحات را انیمیت می‌کند.", "کاربرد عملی: برای کامپوننت‌های امروزی از nesting برای خوانایی، از anchor positioning برای منوها و از view transitions برای جابه‌جایی نما استفاده کنید."],
        "/* Popover and Anchor Positioning */\n.menu {\n  position: relative;\n  & > a {\n    color: #1d4ed8;\n  }\n}\n.trigger {\n  anchor-name: --menu;\n}",
        "نتیجه: Popover and Anchor Positioning با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "قابلیت‌های مدرن را با @supports و fallback بررسی کنید و به پشتیبانی مرورگر هدف پروژه توجه نمایید.",
        "css");

    add(1259,
        "CSS View Transitions",
        "در این درس «CSS View Transitions» را بررسی می‌کنیم. قابلیت‌های مدرن CSS مانند nesting، anchor positioning و view transitions استایل‌نویسی و تجربهٔ تعامل را ساده‌تر می‌کنند.",
        ["CSS View Transitions: Nesting قواعد را به‌صورت تودرتو با انتخابگر & ممکن می‌کند و specificity آن بر پایهٔ قواعد بازشده محاسبه می‌شود.", "CSS View Transitions: Anchor positioning عناصر مانند popoverها را به لنگرها متصل می‌کند و View Transitions تغییر نما بین وضعیت‌ها یا صفحات را انیمیت می‌کند.", "کاربرد عملی: برای کامپوننت‌های امروزی از nesting برای خوانایی، از anchor positioning برای منوها و از view transitions برای جابه‌جایی نما استفاده کنید."],
        "/* CSS View Transitions */\n.menu {\n  position: relative;\n  & > a {\n    color: #1d4ed8;\n  }\n}\n.trigger {\n  anchor-name: --menu;\n}",
        "نتیجه: CSS View Transitions با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "قابلیت‌های مدرن را با @supports و fallback بررسی کنید و به پشتیبانی مرورگر هدف پروژه توجه نمایید.",
        "css");

    add(1260,
        "View Transition Names",
        "در این درس «View Transition Names» را بررسی می‌کنیم. قابلیت‌های مدرن CSS مانند nesting، anchor positioning و view transitions استایل‌نویسی و تجربهٔ تعامل را ساده‌تر می‌کنند.",
        ["View Transition Names: Nesting قواعد را به‌صورت تودرتو با انتخابگر & ممکن می‌کند و specificity آن بر پایهٔ قواعد بازشده محاسبه می‌شود.", "View Transition Names: Anchor positioning عناصر مانند popoverها را به لنگرها متصل می‌کند و View Transitions تغییر نما بین وضعیت‌ها یا صفحات را انیمیت می‌کند.", "کاربرد عملی: برای کامپوننت‌های امروزی از nesting برای خوانایی، از anchor positioning برای منوها و از view transitions برای جابه‌جایی نما استفاده کنید."],
        "/* View Transition Names */\n.menu {\n  position: relative;\n  & > a {\n    color: #1d4ed8;\n  }\n}\n.trigger {\n  anchor-name: --menu;\n}",
        "نتیجه: View Transition Names با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "قابلیت‌های مدرن را با @supports و fallback بررسی کنید و به پشتیبانی مرورگر هدف پروژه توجه نمایید.",
        "css");

    add(1261,
        "View Transition Pseudo-Elements",
        "در این درس «View Transition Pseudo-Elements» را بررسی می‌کنیم. قابلیت‌های مدرن CSS مانند nesting، anchor positioning و view transitions استایل‌نویسی و تجربهٔ تعامل را ساده‌تر می‌کنند.",
        ["View Transition Pseudo-Elements: Nesting قواعد را به‌صورت تودرتو با انتخابگر & ممکن می‌کند و specificity آن بر پایهٔ قواعد بازشده محاسبه می‌شود.", "View Transition Pseudo-Elements: Anchor positioning عناصر مانند popoverها را به لنگرها متصل می‌کند و View Transitions تغییر نما بین وضعیت‌ها یا صفحات را انیمیت می‌کند.", "کاربرد عملی: برای کامپوننت‌های امروزی از nesting برای خوانایی، از anchor positioning برای منوها و از view transitions برای جابه‌جایی نما استفاده کنید."],
        "/* View Transition Pseudo-Elements */\n.menu {\n  position: relative;\n  & > a {\n    color: #1d4ed8;\n  }\n}\n.trigger {\n  anchor-name: --menu;\n}",
        "نتیجه: View Transition Pseudo-Elements با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "قابلیت‌های مدرن را با @supports و fallback بررسی کنید و به پشتیبانی مرورگر هدف پروژه توجه نمایید.",
        "css");

    add(1262,
        "Cross-Document View Transitions",
        "در این درس «Cross-Document View Transitions» را بررسی می‌کنیم. قابلیت‌های مدرن CSS مانند nesting، anchor positioning و view transitions استایل‌نویسی و تجربهٔ تعامل را ساده‌تر می‌کنند.",
        ["Cross-Document View Transitions: Nesting قواعد را به‌صورت تودرتو با انتخابگر & ممکن می‌کند و specificity آن بر پایهٔ قواعد بازشده محاسبه می‌شود.", "Cross-Document View Transitions: Anchor positioning عناصر مانند popoverها را به لنگرها متصل می‌کند و View Transitions تغییر نما بین وضعیت‌ها یا صفحات را انیمیت می‌کند.", "کاربرد عملی: برای کامپوننت‌های امروزی از nesting برای خوانایی، از anchor positioning برای منوها و از view transitions برای جابه‌جایی نما استفاده کنید."],
        "/* Cross-Document View Transitions */\n.menu {\n  position: relative;\n  & > a {\n    color: #1d4ed8;\n  }\n}\n.trigger {\n  anchor-name: --menu;\n}",
        "نتیجه: Cross-Document View Transitions با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "قابلیت‌های مدرن را با @supports و fallback بررسی کنید و به پشتیبانی مرورگر هدف پروژه توجه نمایید.",
        "css");

    add(1263,
        "Same-Document View Transitions",
        "در این درس «Same-Document View Transitions» را بررسی می‌کنیم. قابلیت‌های مدرن CSS مانند nesting، anchor positioning و view transitions استایل‌نویسی و تجربهٔ تعامل را ساده‌تر می‌کنند.",
        ["Same-Document View Transitions: Nesting قواعد را به‌صورت تودرتو با انتخابگر & ممکن می‌کند و specificity آن بر پایهٔ قواعد بازشده محاسبه می‌شود.", "Same-Document View Transitions: Anchor positioning عناصر مانند popoverها را به لنگرها متصل می‌کند و View Transitions تغییر نما بین وضعیت‌ها یا صفحات را انیمیت می‌کند.", "کاربرد عملی: برای کامپوننت‌های امروزی از nesting برای خوانایی، از anchor positioning برای منوها و از view transitions برای جابه‌جایی نما استفاده کنید."],
        "/* Same-Document View Transitions */\n.menu {\n  position: relative;\n  & > a {\n    color: #1d4ed8;\n  }\n}\n.trigger {\n  anchor-name: --menu;\n}",
        "نتیجه: Same-Document View Transitions با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "قابلیت‌های مدرن را با @supports و fallback بررسی کنید و به پشتیبانی مرورگر هدف پروژه توجه نمایید.",
        "css");

    add(1264,
        "CSS Modern Layout Best Practices",
        "در این درس «CSS Modern Layout Best Practices» را بررسی می‌کنیم. قابلیت‌های مدرن CSS مانند nesting، anchor positioning و view transitions استایل‌نویسی و تجربهٔ تعامل را ساده‌تر می‌کنند.",
        ["CSS Modern Layout Best Practices: Nesting قواعد را به‌صورت تودرتو با انتخابگر & ممکن می‌کند و specificity آن بر پایهٔ قواعد بازشده محاسبه می‌شود.", "CSS Modern Layout Best Practices: Anchor positioning عناصر مانند popoverها را به لنگرها متصل می‌کند و View Transitions تغییر نما بین وضعیت‌ها یا صفحات را انیمیت می‌کند.", "کاربرد عملی: برای کامپوننت‌های امروزی از nesting برای خوانایی، از anchor positioning برای منوها و از view transitions برای جابه‌جایی نما استفاده کنید."],
        "/* CSS Modern Layout Best Practices */\n.card {\n  padding: 1rem;\n  & > h2 {\n    color: #1d4ed8;\n  }\n  &:hover {\n    box-shadow: 0 8px 24px rgba(15, 23, 42, 0.15);\n  }\n}",
        "نتیجه: nesting قواعد فرزند و حالت را داخل والد گروه‌بندی می‌کند.",
        "قابلیت‌های مدرن را با @supports و fallback بررسی کنید و به پشتیبانی مرورگر هدف پروژه توجه نمایید.",
        "css");

})();
