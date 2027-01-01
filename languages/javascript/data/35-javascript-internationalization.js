(function () {
    const add = jsGroup("35. JavaScript Internationalization");

    add(1251,
        "Introduction to Internationalization",
        "این درس به موضوع «Introduction to Internationalization» در بخش بین‌المللی‌سازی می‌پردازد. Unicode، locale، Intl برای تاریخ، عدد، ارز، جمع، ارتباط و مرتب‌سازی زبان‌محور را می‌آموزید.",
        ["Introduction to Internationalization: فرمت‌دهی یا مقایسه موردنظر را با Intl و locale مناسب آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Introduction to Internationalization: locale پیش‌فرض محیط را مبنا قرار دهید و امکان انتخاب زبان را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عدد و تاریخ را برای دو locale مختلف قالب‌بندی کنید."],
        "const text = 'سلام';\nconsole.log(text.length, [...text].length);\nconsole.log('\\u{1F600}');\n// JavaScript lesson 1251: Introduction to Internationalization",
        "خروجی نمونه:\n4 4\n😀\nنکته: خروجی مثال درس «Introduction to Internationalization» را با مفهوم آن مقایسه کنید.",
        "برای متن‌های چندزبانه و راست‌به‌چپ از Intl.DateTimeFormat/NumberFormat و ویژگی‌های CSS منطقی استفاده کنید.",
        "javascript");

    add(1252,
        "Unicode",
        "این درس به موضوع «Unicode» در بخش بین‌المللی‌سازی می‌پردازد. Unicode، locale، Intl برای تاریخ، عدد، ارز، جمع، ارتباط و مرتب‌سازی زبان‌محور را می‌آموزید.",
        ["Unicode: فرمت‌دهی یا مقایسه موردنظر را با Intl و locale مناسب آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Unicode: locale پیش‌فرض محیط را مبنا قرار دهید و امکان انتخاب زبان را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عدد و تاریخ را برای دو locale مختلف قالب‌بندی کنید."],
        "const text = 'سلام';\nconsole.log(text.length, [...text].length);\nconsole.log('\\u{1F600}');\n// JavaScript lesson 1252: Unicode",
        "خروجی نمونه:\n4 4\n😀\nنکته: خروجی مثال درس «Unicode» را با مفهوم آن مقایسه کنید.",
        "برای متن‌های چندزبانه و راست‌به‌چپ از Intl.DateTimeFormat/NumberFormat و ویژگی‌های CSS منطقی استفاده کنید.",
        "javascript");

    add(1253,
        "UTF-8 and UTF-16",
        "این درس به موضوع «UTF-8 and UTF-16» در بخش بین‌المللی‌سازی می‌پردازد. Unicode، locale، Intl برای تاریخ، عدد، ارز، جمع، ارتباط و مرتب‌سازی زبان‌محور را می‌آموزید.",
        ["UTF-8 and UTF-16: فرمت‌دهی یا مقایسه موردنظر را با Intl و locale مناسب آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "UTF-8 and UTF-16: locale پیش‌فرض محیط را مبنا قرار دهید و امکان انتخاب زبان را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عدد و تاریخ را برای دو locale مختلف قالب‌بندی کنید."],
        "const encoder = new TextEncoder();\nconst bytes = encoder.encode('سلام');\nconsole.log(bytes.length);\nconsole.log(new TextDecoder().decode(bytes));\n// JavaScript lesson 1253: UTF-8 and UTF-16",
        "خروجی نمونه:\n8\nسلام\nنکته: خروجی مثال درس «UTF-8 and UTF-16» را با مفهوم آن مقایسه کنید.",
        "برای متن‌های چندزبانه و راست‌به‌چپ از Intl.DateTimeFormat/NumberFormat و ویژگی‌های CSS منطقی استفاده کنید.",
        "javascript");

    add(1254,
        "Locale Concepts",
        "این درس به موضوع «Locale Concepts» در بخش بین‌المللی‌سازی می‌پردازد. Unicode، locale، Intl برای تاریخ، عدد، ارز، جمع، ارتباط و مرتب‌سازی زبان‌محور را می‌آموزید.",
        ["Locale Concepts: فرمت‌دهی یا مقایسه موردنظر را با Intl و locale مناسب آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Locale Concepts: locale پیش‌فرض محیط را مبنا قرار دهید و امکان انتخاب زبان را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عدد و تاریخ را برای دو locale مختلف قالب‌بندی کنید."],
        "console.log(Intl.DateTimeFormat().resolvedOptions().locale);\nconsole.log(typeof Intl.NumberFormat, typeof Intl.DateTimeFormat);\n// JavaScript lesson 1254: Locale Concepts",
        "خروجی نمونه:\nfa-IR\nfunction function\nنکته: خروجی مثال درس «Locale Concepts» را با مفهوم آن مقایسه کنید.",
        "برای متن‌های چندزبانه و راست‌به‌چپ از Intl.DateTimeFormat/NumberFormat و ویژگی‌های CSS منطقی استفاده کنید.",
        "javascript");

    add(1255,
        "Intl Object",
        "این درس به موضوع «Intl Object» در بخش بین‌المللی‌سازی می‌پردازد. Unicode، locale، Intl برای تاریخ، عدد، ارز، جمع، ارتباط و مرتب‌سازی زبان‌محور را می‌آموزید.",
        ["Intl Object: فرمت‌دهی یا مقایسه موردنظر را با Intl و locale مناسب آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Intl Object: locale پیش‌فرض محیط را مبنا قرار دهید و امکان انتخاب زبان را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عدد و تاریخ را برای دو locale مختلف قالب‌بندی کنید."],
        "console.log(Intl.DateTimeFormat().resolvedOptions().locale);\nconsole.log(typeof Intl.NumberFormat, typeof Intl.DateTimeFormat);\n// JavaScript lesson 1255: Intl Object",
        "خروجی نمونه:\nfa-IR\nfunction function\nنکته: خروجی مثال درس «Intl Object» را با مفهوم آن مقایسه کنید.",
        "برای متن‌های چندزبانه و راست‌به‌چپ از Intl.DateTimeFormat/NumberFormat و ویژگی‌های CSS منطقی استفاده کنید.",
        "javascript");

    add(1256,
        "Intl.DateTimeFormat",
        "این درس به موضوع «Intl.DateTimeFormat» در بخش بین‌المللی‌سازی می‌پردازد. Unicode، locale، Intl برای تاریخ، عدد، ارز، جمع، ارتباط و مرتب‌سازی زبان‌محور را می‌آموزید.",
        ["Intl.DateTimeFormat: فرمت‌دهی یا مقایسه موردنظر را با Intl و locale مناسب آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Intl.DateTimeFormat: locale پیش‌فرض محیط را مبنا قرار دهید و امکان انتخاب زبان را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عدد و تاریخ را برای دو locale مختلف قالب‌بندی کنید."],
        "const date = new Date('2026-03-15T10:30:00Z');\nconst formatter = new Intl.DateTimeFormat('fa-IR', { dateStyle: 'full', timeStyle: 'short' });\nconsole.log(formatter.format(date));\n// JavaScript lesson 1256: Intl.DateTimeFormat",
        "خروجی نمونه:\n۲۴ اسف ۱۴۰۴، ۱۴:۰۰\nنکته: خروجی مثال درس «Intl.DateTimeFormat» را با مفهوم آن مقایسه کنید.",
        "برای متن‌های چندزبانه و راست‌به‌چپ از Intl.DateTimeFormat/NumberFormat و ویژگی‌های CSS منطقی استفاده کنید.",
        "javascript");

    add(1257,
        "Intl.NumberFormat",
        "این درس به موضوع «Intl.NumberFormat» در بخش بین‌المللی‌سازی می‌پردازد. Unicode، locale، Intl برای تاریخ، عدد، ارز، جمع، ارتباط و مرتب‌سازی زبان‌محور را می‌آموزید.",
        ["Intl.NumberFormat: فرمت‌دهی یا مقایسه موردنظر را با Intl و locale مناسب آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Intl.NumberFormat: locale پیش‌فرض محیط را مبنا قرار دهید و امکان انتخاب زبان را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عدد و تاریخ را برای دو locale مختلف قالب‌بندی کنید."],
        "const number = 1234567.89;\nconsole.log(new Intl.NumberFormat('fa-IR').format(number));\nconsole.log(new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(number));\n// JavaScript lesson 1257: Intl.NumberFormat",
        "خروجی نمونه:\n۱٬۲۳۴٬۵۶۷٫۸۹\n$1,234,567.89\nنکته: خروجی مثال درس «Intl.NumberFormat» را با مفهوم آن مقایسه کنید.",
        "برای متن‌های چندزبانه و راست‌به‌چپ از Intl.DateTimeFormat/NumberFormat و ویژگی‌های CSS منطقی استفاده کنید.",
        "javascript");

    add(1258,
        "Intl.Collator",
        "این درس به موضوع «Intl.Collator» در بخش بین‌المللی‌سازی می‌پردازد. Unicode، locale، Intl برای تاریخ، عدد، ارز، جمع، ارتباط و مرتب‌سازی زبان‌محور را می‌آموزید.",
        ["Intl.Collator: فرمت‌دهی یا مقایسه موردنظر را با Intl و locale مناسب آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Intl.Collator: locale پیش‌فرض محیط را مبنا قرار دهید و امکان انتخاب زبان را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عدد و تاریخ را برای دو locale مختلف قالب‌بندی کنید."],
        "const words = ['zebra', 'äpfel', 'apple'];\nconst collator = new Intl.Collator('de');\nconsole.log(words.sort(collator.compare));\n// JavaScript lesson 1258: Intl.Collator",
        "خروجی نمونه:\n[ 'äpfel', 'apple', 'zebra' ]\nنکته: خروجی مثال درس «Intl.Collator» را با مفهوم آن مقایسه کنید.",
        "برای متن‌های چندزبانه و راست‌به‌چپ از Intl.DateTimeFormat/NumberFormat و ویژگی‌های CSS منطقی استفاده کنید.",
        "javascript");

    add(1259,
        "Intl.PluralRules",
        "این درس به موضوع «Intl.PluralRules» در بخش بین‌المللی‌سازی می‌پردازد. Unicode، locale، Intl برای تاریخ، عدد، ارز، جمع، ارتباط و مرتب‌سازی زبان‌محور را می‌آموزید.",
        ["Intl.PluralRules: فرمت‌دهی یا مقایسه موردنظر را با Intl و locale مناسب آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Intl.PluralRules: locale پیش‌فرض محیط را مبنا قرار دهید و امکان انتخاب زبان را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عدد و تاریخ را برای دو locale مختلف قالب‌بندی کنید."],
        "const pr = new Intl.PluralRules('en-US');\nconsole.log(pr.select(1), pr.select(2));\n// JavaScript lesson 1259: Intl.PluralRules",
        "خروجی نمونه:\none other\nنکته: خروجی مثال درس «Intl.PluralRules» را با مفهوم آن مقایسه کنید.",
        "برای متن‌های چندزبانه و راست‌به‌چپ از Intl.DateTimeFormat/NumberFormat و ویژگی‌های CSS منطقی استفاده کنید.",
        "javascript");

    add(1260,
        "Intl.RelativeTimeFormat",
        "این درس به موضوع «Intl.RelativeTimeFormat» در بخش بین‌المللی‌سازی می‌پردازد. Unicode، locale، Intl برای تاریخ، عدد، ارز، جمع، ارتباط و مرتب‌سازی زبان‌محور را می‌آموزید.",
        ["Intl.RelativeTimeFormat: فرمت‌دهی یا مقایسه موردنظر را با Intl و locale مناسب آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Intl.RelativeTimeFormat: locale پیش‌فرض محیط را مبنا قرار دهید و امکان انتخاب زبان را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عدد و تاریخ را برای دو locale مختلف قالب‌بندی کنید."],
        "const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });\nconsole.log(rtf.format(-1, 'day'));\nconsole.log(rtf.format(2, 'hour'));\n// JavaScript lesson 1260: Intl.RelativeTimeFormat",
        "خروجی نمونه:\nyesterday\nin 2 hours\nنکته: خروجی مثال درس «Intl.RelativeTimeFormat» را با مفهوم آن مقایسه کنید.",
        "برای متن‌های چندزبانه و راست‌به‌چپ از Intl.DateTimeFormat/NumberFormat و ویژگی‌های CSS منطقی استفاده کنید.",
        "javascript");

    add(1261,
        "Intl.ListFormat",
        "این درس به موضوع «Intl.ListFormat» در بخش بین‌المللی‌سازی می‌پردازد. Unicode، locale، Intl برای تاریخ، عدد، ارز، جمع، ارتباط و مرتب‌سازی زبان‌محور را می‌آموزید.",
        ["Intl.ListFormat: فرمت‌دهی یا مقایسه موردنظر را با Intl و locale مناسب آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Intl.ListFormat: locale پیش‌فرض محیط را مبنا قرار دهید و امکان انتخاب زبان را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عدد و تاریخ را برای دو locale مختلف قالب‌بندی کنید."],
        "const lf = new Intl.ListFormat('en', { style: 'long', type: 'conjunction' });\nconsole.log(lf.format(['HTML', 'CSS', 'JavaScript']));\n// JavaScript lesson 1261: Intl.ListFormat",
        "خروجی نمونه:\nHTML, CSS, and JavaScript\nنکته: خروجی مثال درس «Intl.ListFormat» را با مفهوم آن مقایسه کنید.",
        "برای متن‌های چندزبانه و راست‌به‌چپ از Intl.DateTimeFormat/NumberFormat و ویژگی‌های CSS منطقی استفاده کنید.",
        "javascript");

    add(1262,
        "Intl.DisplayNames",
        "این درس به موضوع «Intl.DisplayNames» در بخش بین‌المللی‌سازی می‌پردازد. Unicode، locale، Intl برای تاریخ، عدد، ارز، جمع، ارتباط و مرتب‌سازی زبان‌محور را می‌آموزید.",
        ["Intl.DisplayNames: فرمت‌دهی یا مقایسه موردنظر را با Intl و locale مناسب آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Intl.DisplayNames: locale پیش‌فرض محیط را مبنا قرار دهید و امکان انتخاب زبان را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عدد و تاریخ را برای دو locale مختلف قالب‌بندی کنید."],
        "const dn = new Intl.DisplayNames(['en'], { type: 'language' });\nconsole.log(dn.of('fa'));\n// JavaScript lesson 1262: Intl.DisplayNames",
        "خروجی نمونه:\nPersian\nنکته: خروجی مثال درس «Intl.DisplayNames» را با مفهوم آن مقایسه کنید.",
        "برای متن‌های چندزبانه و راست‌به‌چپ از Intl.DateTimeFormat/NumberFormat و ویژگی‌های CSS منطقی استفاده کنید.",
        "javascript");

    add(1263,
        "Intl.Locale",
        "این درس به موضوع «Intl.Locale» در بخش بین‌المللی‌سازی می‌پردازد. Unicode، locale، Intl برای تاریخ، عدد، ارز، جمع، ارتباط و مرتب‌سازی زبان‌محور را می‌آموزید.",
        ["Intl.Locale: فرمت‌دهی یا مقایسه موردنظر را با Intl و locale مناسب آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Intl.Locale: locale پیش‌فرض محیط را مبنا قرار دهید و امکان انتخاب زبان را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عدد و تاریخ را برای دو locale مختلف قالب‌بندی کنید."],
        "const locale = new Intl.Locale('fa-IR-u-ca-persian');\nconsole.log(locale.language, locale.region, locale.calendar);\n// JavaScript lesson 1263: Intl.Locale",
        "خروجی نمونه:\nfa IR persian\nنکته: خروجی مثال درس «Intl.Locale» را با مفهوم آن مقایسه کنید.",
        "برای متن‌های چندزبانه و راست‌به‌چپ از Intl.DateTimeFormat/NumberFormat و ویژگی‌های CSS منطقی استفاده کنید.",
        "javascript");

    add(1264,
        "Intl.Segmenter",
        "این درس به موضوع «Intl.Segmenter» در بخش بین‌المللی‌سازی می‌پردازد. Unicode، locale، Intl برای تاریخ، عدد، ارز، جمع، ارتباط و مرتب‌سازی زبان‌محور را می‌آموزید.",
        ["Intl.Segmenter: فرمت‌دهی یا مقایسه موردنظر را با Intl و locale مناسب آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Intl.Segmenter: locale پیش‌فرض محیط را مبنا قرار دهید و امکان انتخاب زبان را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عدد و تاریخ را برای دو locale مختلف قالب‌بندی کنید."],
        "const segmenter = new Intl.Segmenter('en', { granularity: 'word' });\nconsole.log([...segmenter.segment('Hello world')].map(s => s.segment));\n// JavaScript lesson 1264: Intl.Segmenter",
        "خروجی نمونه:\n[ 'Hello', ' ', 'world' ]\nنکته: خروجی مثال درس «Intl.Segmenter» را با مفهوم آن مقایسه کنید.",
        "برای متن‌های چندزبانه و راست‌به‌چپ از Intl.DateTimeFormat/NumberFormat و ویژگی‌های CSS منطقی استفاده کنید.",
        "javascript");

    add(1265,
        "Number Localization",
        "این درس به موضوع «Number Localization» در بخش بین‌المللی‌سازی می‌پردازد. Unicode، locale، Intl برای تاریخ، عدد، ارز، جمع، ارتباط و مرتب‌سازی زبان‌محور را می‌آموزید.",
        ["Number Localization: فرمت‌دهی یا مقایسه موردنظر را با Intl و locale مناسب آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Number Localization: locale پیش‌فرض محیط را مبنا قرار دهید و امکان انتخاب زبان را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عدد و تاریخ را برای دو locale مختلف قالب‌بندی کنید."],
        "const number = 1234567.89;\nconsole.log(new Intl.NumberFormat('fa-IR').format(number));\nconsole.log(new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(number));\n// JavaScript lesson 1265: Number Localization",
        "خروجی نمونه:\n۱٬۲۳۴٬۵۶۷٫۸۹\n$1,234,567.89\nنکته: خروجی مثال درس «Number Localization» را با مفهوم آن مقایسه کنید.",
        "برای متن‌های چندزبانه و راست‌به‌چپ از Intl.DateTimeFormat/NumberFormat و ویژگی‌های CSS منطقی استفاده کنید.",
        "javascript");

    add(1266,
        "Currency Formatting",
        "این درس به موضوع «Currency Formatting» در بخش بین‌المللی‌سازی می‌پردازد. Unicode، locale، Intl برای تاریخ، عدد، ارز، جمع، ارتباط و مرتب‌سازی زبان‌محور را می‌آموزید.",
        ["Currency Formatting: فرمت‌دهی یا مقایسه موردنظر را با Intl و locale مناسب آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Currency Formatting: locale پیش‌فرض محیط را مبنا قرار دهید و امکان انتخاب زبان را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عدد و تاریخ را برای دو locale مختلف قالب‌بندی کنید."],
        "const number = 1234567.89;\nconsole.log(new Intl.NumberFormat('fa-IR').format(number));\nconsole.log(new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(number));\n// JavaScript lesson 1266: Currency Formatting",
        "خروجی نمونه:\n۱٬۲۳۴٬۵۶۷٫۸۹\n$1,234,567.89\nنکته: خروجی مثال درس «Currency Formatting» را با مفهوم آن مقایسه کنید.",
        "برای متن‌های چندزبانه و راست‌به‌چپ از Intl.DateTimeFormat/NumberFormat و ویژگی‌های CSS منطقی استفاده کنید.",
        "javascript");

    add(1267,
        "Date and Time Localization",
        "این درس به موضوع «Date and Time Localization» در بخش بین‌المللی‌سازی می‌پردازد. Unicode، locale، Intl برای تاریخ، عدد، ارز، جمع، ارتباط و مرتب‌سازی زبان‌محور را می‌آموزید.",
        ["Date and Time Localization: فرمت‌دهی یا مقایسه موردنظر را با Intl و locale مناسب آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Date and Time Localization: locale پیش‌فرض محیط را مبنا قرار دهید و امکان انتخاب زبان را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عدد و تاریخ را برای دو locale مختلف قالب‌بندی کنید."],
        "const date = new Date('2026-03-15T10:30:00Z');\nconsole.log(date.toLocaleString('de-DE'));\nconsole.log(date.toLocaleString('ja-JP'));\n// JavaScript lesson 1267: Date and Time Localization",
        "خروجی نمونه:\n15.3.2026, 10:30:00\n2026/3/15 10:30:00\nنکته: خروجی مثال درس «Date and Time Localization» را با مفهوم آن مقایسه کنید.",
        "برای متن‌های چندزبانه و راست‌به‌چپ از Intl.DateTimeFormat/NumberFormat و ویژگی‌های CSS منطقی استفاده کنید.",
        "javascript");

    add(1268,
        "Text Collation",
        "این درس به موضوع «Text Collation» در بخش بین‌المللی‌سازی می‌پردازد. Unicode، locale، Intl برای تاریخ، عدد، ارز، جمع، ارتباط و مرتب‌سازی زبان‌محور را می‌آموزید.",
        ["Text Collation: فرمت‌دهی یا مقایسه موردنظر را با Intl و locale مناسب آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Text Collation: locale پیش‌فرض محیط را مبنا قرار دهید و امکان انتخاب زبان را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عدد و تاریخ را برای دو locale مختلف قالب‌بندی کنید."],
        "const words = ['zebra', 'äpfel', 'apple'];\nconst collator = new Intl.Collator('de');\nconsole.log(words.sort(collator.compare));\n// JavaScript lesson 1268: Text Collation",
        "خروجی نمونه:\n[ 'äpfel', 'apple', 'zebra' ]\nنکته: خروجی مثال درس «Text Collation» را با مفهوم آن مقایسه کنید.",
        "برای متن‌های چندزبانه و راست‌به‌چپ از Intl.DateTimeFormat/NumberFormat و ویژگی‌های CSS منطقی استفاده کنید.",
        "javascript");

    add(1269,
        "Language-Sensitive Sorting",
        "این درس به موضوع «Language-Sensitive Sorting» در بخش بین‌المللی‌سازی می‌پردازد. Unicode، locale، Intl برای تاریخ، عدد، ارز، جمع، ارتباط و مرتب‌سازی زبان‌محور را می‌آموزید.",
        ["Language-Sensitive Sorting: فرمت‌دهی یا مقایسه موردنظر را با Intl و locale مناسب آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Language-Sensitive Sorting: locale پیش‌فرض محیط را مبنا قرار دهید و امکان انتخاب زبان را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عدد و تاریخ را برای دو locale مختلف قالب‌بندی کنید."],
        "const words = ['zebra', 'äpfel', 'apple'];\nconst collator = new Intl.Collator('de');\nconsole.log(words.sort(collator.compare));\n// JavaScript lesson 1269: Language-Sensitive Sorting",
        "خروجی نمونه:\n[ 'äpfel', 'apple', 'zebra' ]\nنکته: خروجی مثال درس «Language-Sensitive Sorting» را با مفهوم آن مقایسه کنید.",
        "برای متن‌های چندزبانه و راست‌به‌چپ از Intl.DateTimeFormat/NumberFormat و ویژگی‌های CSS منطقی استفاده کنید.",
        "javascript");

    add(1270,
        "Right-to-Left Text Handling",
        "این درس به موضوع «Right-to-Left Text Handling» در بخش بین‌المللی‌سازی می‌پردازد. Unicode، locale، Intl برای تاریخ، عدد، ارز، جمع، ارتباط و مرتب‌سازی زبان‌محور را می‌آموزید.",
        ["Right-to-Left Text Handling: فرمت‌دهی یا مقایسه موردنظر را با Intl و locale مناسب آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Right-to-Left Text Handling: locale پیش‌فرض محیط را مبنا قرار دهید و امکان انتخاب زبان را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عدد و تاریخ را برای دو locale مختلف قالب‌بندی کنید."],
        "<p dir=\"rtl\" lang=\"fa\">سلام دنیا</p>\n<p dir=\"ltr\" lang=\"en\">Hello world</p>\n<!-- JavaScript lesson 1270: Right-to-Left Text Handling -->",
        "خروجی نمونه:\nRight-to-left and left-to-right paragraphs render correctly\nنکته: خروجی مثال درس «Right-to-Left Text Handling» را با مفهوم آن مقایسه کنید.",
        "برای متن‌های چندزبانه و راست‌به‌چپ از Intl.DateTimeFormat/NumberFormat و ویژگی‌های CSS منطقی استفاده کنید.",
        "html");

})();
