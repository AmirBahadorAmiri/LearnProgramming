(function () {
    const add = typescriptGroup("09. Strings and Template Literals");

    add(138,
        "String Type",
        "String Type: رشته‌ها، template literalها و نوع‌های رشته‌ای ابزار اصلی کار با متن و ساخت نوع‌های دقیق در TypeScript هستند.",
        ["String Type: رشته‌ها با single quote، double quote یا backtick نوشته می‌شوند و template literal از interpolation و چندخطی پشتیبانی می‌کند.", "String Type: Template literal typeها متن را در سطح نوع ترکیب می‌کنند و Uppercase، Lowercase، Capitalize و Uncapitalize نوع را تغییر می‌دهند.", "این درس بخشی از «09. Strings and Template Literals» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// String Type\nconst single: string = 'TypeScript';\nconst double: string = \"TypeScript\";\nconst literal: \"hello\" = \"hello\";\nconsole.log(single, double, literal);",
        "TypeScript TypeScript hello",
        "برای ساخت متن پویا از template literal و برای محدودکردن مقادیر مجاز از literal type و template literal type استفاده کن. (تمرین «String Type» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(139,
        "String Declaration",
        "String Declaration: رشته‌ها، template literalها و نوع‌های رشته‌ای ابزار اصلی کار با متن و ساخت نوع‌های دقیق در TypeScript هستند.",
        ["String Declaration: رشته‌ها با single quote، double quote یا backtick نوشته می‌شوند و template literal از interpolation و چندخطی پشتیبانی می‌کند.", "String Declaration: Template literal typeها متن را در سطح نوع ترکیب می‌کنند و Uppercase، Lowercase، Capitalize و Uncapitalize نوع را تغییر می‌دهند.", "این درس بخشی از «09. Strings and Template Literals» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// String Declaration\nconst single: string = 'TypeScript';\nconst double: string = \"TypeScript\";\nconst literal: \"hello\" = \"hello\";\nconsole.log(single, double, literal);",
        "TypeScript TypeScript hello",
        "برای ساخت متن پویا از template literal و برای محدودکردن مقادیر مجاز از literal type و template literal type استفاده کن. (تمرین «String Declaration» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(140,
        "Single and Double Quotes",
        "Single and Double Quotes: رشته‌ها، template literalها و نوع‌های رشته‌ای ابزار اصلی کار با متن و ساخت نوع‌های دقیق در TypeScript هستند.",
        ["Single and Double Quotes: رشته‌ها با single quote، double quote یا backtick نوشته می‌شوند و template literal از interpolation و چندخطی پشتیبانی می‌کند.", "Single and Double Quotes: Template literal typeها متن را در سطح نوع ترکیب می‌کنند و Uppercase، Lowercase، Capitalize و Uncapitalize نوع را تغییر می‌دهند.", "این درس بخشی از «09. Strings and Template Literals» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Single and Double Quotes\nconst single: string = 'TypeScript';\nconst double: string = \"TypeScript\";\nconst literal: \"hello\" = \"hello\";\nconsole.log(single, double, literal);",
        "TypeScript TypeScript hello",
        "برای ساخت متن پویا از template literal و برای محدودکردن مقادیر مجاز از literal type و template literal type استفاده کن. (تمرین «Single and Double Quotes» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(141,
        "Template Literals",
        "Template Literals: رشته‌ها، template literalها و نوع‌های رشته‌ای ابزار اصلی کار با متن و ساخت نوع‌های دقیق در TypeScript هستند.",
        ["Template Literals: رشته‌ها با single quote، double quote یا backtick نوشته می‌شوند و template literal از interpolation و چندخطی پشتیبانی می‌کند.", "Template Literals: Template literal typeها متن را در سطح نوع ترکیب می‌کنند و Uppercase، Lowercase، Capitalize و Uncapitalize نوع را تغییر می‌دهند.", "این درس بخشی از «09. Strings and Template Literals» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Template Literals\nconst name: string = \"Ali\";\nconsole.log(`Hello, ${name}!`);",
        "Hello, Ali!",
        "برای ساخت متن پویا از template literal و برای محدودکردن مقادیر مجاز از literal type و template literal type استفاده کن. (تمرین «Template Literals» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(142,
        "String Interpolation",
        "String Interpolation: رشته‌ها، template literalها و نوع‌های رشته‌ای ابزار اصلی کار با متن و ساخت نوع‌های دقیق در TypeScript هستند.",
        ["String Interpolation: رشته‌ها با single quote، double quote یا backtick نوشته می‌شوند و template literal از interpolation و چندخطی پشتیبانی می‌کند.", "String Interpolation: Template literal typeها متن را در سطح نوع ترکیب می‌کنند و Uppercase، Lowercase، Capitalize و Uncapitalize نوع را تغییر می‌دهند.", "این درس بخشی از «09. Strings and Template Literals» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// String Interpolation\nconst name: string = \"Ali\";\nconsole.log(`Hello, ${name}!`);",
        "Hello, Ali!",
        "برای ساخت متن پویا از template literal و برای محدودکردن مقادیر مجاز از literal type و template literal type استفاده کن. (تمرین «String Interpolation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(143,
        "Multiline Strings",
        "Multiline Strings: رشته‌ها، template literalها و نوع‌های رشته‌ای ابزار اصلی کار با متن و ساخت نوع‌های دقیق در TypeScript هستند.",
        ["Multiline Strings: رشته‌ها با single quote، double quote یا backtick نوشته می‌شوند و template literal از interpolation و چندخطی پشتیبانی می‌کند.", "Multiline Strings: Template literal typeها متن را در سطح نوع ترکیب می‌کنند و Uppercase، Lowercase، Capitalize و Uncapitalize نوع را تغییر می‌دهند.", "این درس بخشی از «09. Strings and Template Literals» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Multiline Strings\nconst text = `Line 1\\nLine 2`;\nconsole.log(text);\nconsole.log(\"Tab:\\tDone\");",
        "Line 1\nLine 2\nTab:\tDone",
        "برای ساخت متن پویا از template literal و برای محدودکردن مقادیر مجاز از literal type و template literal type استفاده کن. (تمرین «Multiline Strings» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(144,
        "Escape Characters",
        "Escape Characters: رشته‌ها، template literalها و نوع‌های رشته‌ای ابزار اصلی کار با متن و ساخت نوع‌های دقیق در TypeScript هستند.",
        ["Escape Characters: رشته‌ها با single quote، double quote یا backtick نوشته می‌شوند و template literal از interpolation و چندخطی پشتیبانی می‌کند.", "Escape Characters: Template literal typeها متن را در سطح نوع ترکیب می‌کنند و Uppercase، Lowercase، Capitalize و Uncapitalize نوع را تغییر می‌دهند.", "این درس بخشی از «09. Strings and Template Literals» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Escape Characters\nconst text = `Line 1\\nLine 2`;\nconsole.log(text);\nconsole.log(\"Tab:\\tDone\");",
        "Line 1\nLine 2\nTab:\tDone",
        "برای ساخت متن پویا از template literal و برای محدودکردن مقادیر مجاز از literal type و template literal type استفاده کن. (تمرین «Escape Characters» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(145,
        "String Concatenation",
        "String Concatenation: رشته‌ها، template literalها و نوع‌های رشته‌ای ابزار اصلی کار با متن و ساخت نوع‌های دقیق در TypeScript هستند.",
        ["String Concatenation: رشته‌ها با single quote، double quote یا backtick نوشته می‌شوند و template literal از interpolation و چندخطی پشتیبانی می‌کند.", "String Concatenation: Template literal typeها متن را در سطح نوع ترکیب می‌کنند و Uppercase، Lowercase، Capitalize و Uncapitalize نوع را تغییر می‌دهند.", "این درس بخشی از «09. Strings and Template Literals» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// String Concatenation\nconst first = \"Type\";\nconst second = \"Script\";\nconsole.log(first + second);",
        "TypeScript",
        "برای ساخت متن پویا از template literal و برای محدودکردن مقادیر مجاز از literal type و template literal type استفاده کن. (تمرین «String Concatenation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(146,
        "String Methods",
        "String Methods: رشته‌ها، template literalها و نوع‌های رشته‌ای ابزار اصلی کار با متن و ساخت نوع‌های دقیق در TypeScript هستند.",
        ["String Methods: رشته‌ها با single quote، double quote یا backtick نوشته می‌شوند و template literal از interpolation و چندخطی پشتیبانی می‌کند.", "String Methods: Template literal typeها متن را در سطح نوع ترکیب می‌کنند و Uppercase، Lowercase، Capitalize و Uncapitalize نوع را تغییر می‌دهند.", "این درس بخشی از «09. Strings and Template Literals» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// String Methods\nconst text = \"TypeScript\";\nconsole.log(text.toUpperCase(), text.slice(0, 4));",
        "TYPESCRIPT Type",
        "برای ساخت متن پویا از template literal و برای محدودکردن مقادیر مجاز از literal type و template literal type استفاده کن. (تمرین «String Methods» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(147,
        "String Indexing",
        "String Indexing: رشته‌ها، template literalها و نوع‌های رشته‌ای ابزار اصلی کار با متن و ساخت نوع‌های دقیق در TypeScript هستند.",
        ["String Indexing: رشته‌ها با single quote، double quote یا backtick نوشته می‌شوند و template literal از interpolation و چندخطی پشتیبانی می‌کند.", "String Indexing: Template literal typeها متن را در سطح نوع ترکیب می‌کنند و Uppercase، Lowercase، Capitalize و Uncapitalize نوع را تغییر می‌دهند.", "این درس بخشی از «09. Strings and Template Literals» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// String Indexing\nconst text = \"TypeScript\";\nconsole.log(text[0], text.length);",
        "T 10",
        "برای ساخت متن پویا از template literal و برای محدودکردن مقادیر مجاز از literal type و template literal type استفاده کن. (تمرین «String Indexing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(148,
        "String Length",
        "String Length: رشته‌ها، template literalها و نوع‌های رشته‌ای ابزار اصلی کار با متن و ساخت نوع‌های دقیق در TypeScript هستند.",
        ["String Length: رشته‌ها با single quote، double quote یا backtick نوشته می‌شوند و template literal از interpolation و چندخطی پشتیبانی می‌کند.", "String Length: Template literal typeها متن را در سطح نوع ترکیب می‌کنند و Uppercase، Lowercase، Capitalize و Uncapitalize نوع را تغییر می‌دهند.", "این درس بخشی از «09. Strings and Template Literals» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// String Length\nconst text = \"TypeScript\";\nconsole.log(text[0], text.length);",
        "T 10",
        "برای ساخت متن پویا از template literal و برای محدودکردن مقادیر مجاز از literal type و template literal type استفاده کن. (تمرین «String Length» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(149,
        "String Literal Types",
        "String Literal Types: رشته‌ها، template literalها و نوع‌های رشته‌ای ابزار اصلی کار با متن و ساخت نوع‌های دقیق در TypeScript هستند.",
        ["String Literal Types: رشته‌ها با single quote، double quote یا backtick نوشته می‌شوند و template literal از interpolation و چندخطی پشتیبانی می‌کند.", "String Literal Types: Template literal typeها متن را در سطح نوع ترکیب می‌کنند و Uppercase، Lowercase، Capitalize و Uncapitalize نوع را تغییر می‌دهند.", "این درس بخشی از «09. Strings and Template Literals» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// String Literal Types\nconst single: string = 'TypeScript';\nconst double: string = \"TypeScript\";\nconst literal: \"hello\" = \"hello\";\nconsole.log(single, double, literal);",
        "TypeScript TypeScript hello",
        "برای ساخت متن پویا از template literal و برای محدودکردن مقادیر مجاز از literal type و template literal type استفاده کن. (تمرین «String Literal Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(150,
        "Template Literal Types",
        "Template Literal Types: رشته‌ها، template literalها و نوع‌های رشته‌ای ابزار اصلی کار با متن و ساخت نوع‌های دقیق در TypeScript هستند.",
        ["Template Literal Types: رشته‌ها با single quote، double quote یا backtick نوشته می‌شوند و template literal از interpolation و چندخطی پشتیبانی می‌کند.", "Template Literal Types: Template literal typeها متن را در سطح نوع ترکیب می‌کنند و Uppercase، Lowercase، Capitalize و Uncapitalize نوع را تغییر می‌دهند.", "این درس بخشی از «09. Strings and Template Literals» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Template Literal Types\ntype Role = \"admin\" | \"user\";\ntype EventName = \"on\" + Capitalize<Role>;\nconst event: EventName = \"onAdmin\";\nconsole.log(event);",
        "onAdmin",
        "برای ساخت متن پویا از template literal و برای محدودکردن مقادیر مجاز از literal type و template literal type استفاده کن. (تمرین «Template Literal Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(151,
        "Template Literal Type Expressions",
        "Template Literal Type Expressions: رشته‌ها، template literalها و نوع‌های رشته‌ای ابزار اصلی کار با متن و ساخت نوع‌های دقیق در TypeScript هستند.",
        ["Template Literal Type Expressions: رشته‌ها با single quote، double quote یا backtick نوشته می‌شوند و template literal از interpolation و چندخطی پشتیبانی می‌کند.", "Template Literal Type Expressions: Template literal typeها متن را در سطح نوع ترکیب می‌کنند و Uppercase، Lowercase، Capitalize و Uncapitalize نوع را تغییر می‌دهند.", "این درس بخشی از «09. Strings and Template Literals» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Template Literal Type Expressions\ntype Role = \"admin\" | \"user\";\ntype EventName = \"on\" + Capitalize<Role>;\nconst event: EventName = \"onAdmin\";\nconsole.log(event);",
        "onAdmin",
        "برای ساخت متن پویا از template literal و برای محدودکردن مقادیر مجاز از literal type و template literal type استفاده کن. (تمرین «Template Literal Type Expressions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(152,
        "Intrinsic String Manipulation Types",
        "Intrinsic String Manipulation Types: رشته‌ها، template literalها و نوع‌های رشته‌ای ابزار اصلی کار با متن و ساخت نوع‌های دقیق در TypeScript هستند.",
        ["Intrinsic String Manipulation Types: رشته‌ها با single quote، double quote یا backtick نوشته می‌شوند و template literal از interpolation و چندخطی پشتیبانی می‌کند.", "Intrinsic String Manipulation Types: Template literal typeها متن را در سطح نوع ترکیب می‌کنند و Uppercase، Lowercase، Capitalize و Uncapitalize نوع را تغییر می‌دهند.", "این درس بخشی از «09. Strings and Template Literals» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Intrinsic String Manipulation Types\ntype Upper = Uppercase<\"typescript\">;\ntype Lower = Lowercase<\"TYPESCRIPT\">;\nconsole.log(\"Uppercase\", \"Lowercase\");",
        "Uppercase Lowercase",
        "برای ساخت متن پویا از template literal و برای محدودکردن مقادیر مجاز از literal type و template literal type استفاده کن. (تمرین «Intrinsic String Manipulation Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(153,
        "Uppercase",
        "Uppercase: رشته‌ها، template literalها و نوع‌های رشته‌ای ابزار اصلی کار با متن و ساخت نوع‌های دقیق در TypeScript هستند.",
        ["Uppercase: رشته‌ها با single quote، double quote یا backtick نوشته می‌شوند و template literal از interpolation و چندخطی پشتیبانی می‌کند.", "Uppercase: Template literal typeها متن را در سطح نوع ترکیب می‌کنند و Uppercase، Lowercase، Capitalize و Uncapitalize نوع را تغییر می‌دهند.", "این درس بخشی از «09. Strings and Template Literals» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Uppercase\ntype Loud = Uppercase<\"typescript\">;\nconst value: Loud = \"TYPESCRIPT\";\nconsole.log(value);",
        "TYPESCRIPT",
        "برای ساخت متن پویا از template literal و برای محدودکردن مقادیر مجاز از literal type و template literal type استفاده کن. (تمرین «Uppercase» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(154,
        "Lowercase",
        "Lowercase: رشته‌ها، template literalها و نوع‌های رشته‌ای ابزار اصلی کار با متن و ساخت نوع‌های دقیق در TypeScript هستند.",
        ["Lowercase: رشته‌ها با single quote، double quote یا backtick نوشته می‌شوند و template literal از interpolation و چندخطی پشتیبانی می‌کند.", "Lowercase: Template literal typeها متن را در سطح نوع ترکیب می‌کنند و Uppercase، Lowercase، Capitalize و Uncapitalize نوع را تغییر می‌دهند.", "این درس بخشی از «09. Strings and Template Literals» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Lowercase\ntype Quiet = Lowercase<\"TYPESCRIPT\">;\nconst value: Quiet = \"typescript\";\nconsole.log(value);",
        "typescript",
        "برای ساخت متن پویا از template literal و برای محدودکردن مقادیر مجاز از literal type و template literal type استفاده کن. (تمرین «Lowercase» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(155,
        "Capitalize",
        "Capitalize: رشته‌ها، template literalها و نوع‌های رشته‌ای ابزار اصلی کار با متن و ساخت نوع‌های دقیق در TypeScript هستند.",
        ["Capitalize: رشته‌ها با single quote، double quote یا backtick نوشته می‌شوند و template literal از interpolation و چندخطی پشتیبانی می‌کند.", "Capitalize: Template literal typeها متن را در سطح نوع ترکیب می‌کنند و Uppercase، Lowercase، Capitalize و Uncapitalize نوع را تغییر می‌دهند.", "این درس بخشی از «09. Strings and Template Literals» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Capitalize\ntype Title = Capitalize<\"typescript\">;\nconst value: Title = \"Typescript\";\nconsole.log(value);",
        "Typescript",
        "برای ساخت متن پویا از template literal و برای محدودکردن مقادیر مجاز از literal type و template literal type استفاده کن. (تمرین «Capitalize» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(156,
        "Uncapitalize",
        "Uncapitalize: رشته‌ها، template literalها و نوع‌های رشته‌ای ابزار اصلی کار با متن و ساخت نوع‌های دقیق در TypeScript هستند.",
        ["Uncapitalize: رشته‌ها با single quote، double quote یا backtick نوشته می‌شوند و template literal از interpolation و چندخطی پشتیبانی می‌کند.", "Uncapitalize: Template literal typeها متن را در سطح نوع ترکیب می‌کنند و Uppercase، Lowercase، Capitalize و Uncapitalize نوع را تغییر می‌دهند.", "این درس بخشی از «09. Strings and Template Literals» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Uncapitalize\ntype Small = Uncapitalize<\"TypeScript\">;\nconst value: Small = \"typeScript\";\nconsole.log(value);",
        "typeScript",
        "برای ساخت متن پویا از template literal و برای محدودکردن مقادیر مجاز از literal type و template literal type استفاده کن. (تمرین «Uncapitalize» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
