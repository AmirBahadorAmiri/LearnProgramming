(function () {
    const add = typescriptGroup("10. Numbers, Math and Booleans");

    add(157,
        "Number Type",
        "Number Type: انواع عددی، عملیات ریاضی و مقادیر بولی پایهٔ محاسبات و تصمیم‌گیری در TypeScript هستند.",
        ["Number Type: number اعداد صحیح و اعشاری را پوشش می‌دهد، bigint برای اعداد بسیار بزرگ است و Math و Number متدهای پرکاربرد را فراهم می‌کنند.", "Number Type: boolean فقط true و false است و در شرط‌ها مقدارهای truthy و falsy مانند صفر، رشتهٔ خالی و null رفتار متفاوتی دارند.", "این درس بخشی از «10. Numbers, Math and Booleans» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Number Type\nconst count: number = 3;\nconst price: number = 19.99;\nconst hex: number = 0xff;\nconsole.log(count, price, hex);",
        "3 19.99 255",
        "برای پول یا دقت بالا از محاسبات اعشاری ساده پرهیز کن و برای مقادیر بزرگ bigint را در نظر بگیر. (تمرین «Number Type» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(158,
        "Integer and Floating-Point Numbers",
        "Integer and Floating-Point Numbers: انواع عددی، عملیات ریاضی و مقادیر بولی پایهٔ محاسبات و تصمیم‌گیری در TypeScript هستند.",
        ["Integer and Floating-Point Numbers: number اعداد صحیح و اعشاری را پوشش می‌دهد، bigint برای اعداد بسیار بزرگ است و Math و Number متدهای پرکاربرد را فراهم می‌کنند.", "Integer and Floating-Point Numbers: boolean فقط true و false است و در شرط‌ها مقدارهای truthy و falsy مانند صفر، رشتهٔ خالی و null رفتار متفاوتی دارند.", "این درس بخشی از «10. Numbers, Math and Booleans» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Integer and Floating-Point Numbers\nconst count: number = 3;\nconst price: number = 19.99;\nconst hex: number = 0xff;\nconsole.log(count, price, hex);",
        "3 19.99 255",
        "برای پول یا دقت بالا از محاسبات اعشاری ساده پرهیز کن و برای مقادیر بزرگ bigint را در نظر بگیر. (تمرین «Integer and Floating-Point Numbers» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(159,
        "Numeric Literals",
        "Numeric Literals: انواع عددی، عملیات ریاضی و مقادیر بولی پایهٔ محاسبات و تصمیم‌گیری در TypeScript هستند.",
        ["Numeric Literals: number اعداد صحیح و اعشاری را پوشش می‌دهد، bigint برای اعداد بسیار بزرگ است و Math و Number متدهای پرکاربرد را فراهم می‌کنند.", "Numeric Literals: boolean فقط true و false است و در شرط‌ها مقدارهای truthy و falsy مانند صفر، رشتهٔ خالی و null رفتار متفاوتی دارند.", "این درس بخشی از «10. Numbers, Math and Booleans» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Numeric Literals\nconst count: number = 3;\nconst price: number = 19.99;\nconst hex: number = 0xff;\nconsole.log(count, price, hex);",
        "3 19.99 255",
        "برای پول یا دقت بالا از محاسبات اعشاری ساده پرهیز کن و برای مقادیر بزرگ bigint را در نظر بگیر. (تمرین «Numeric Literals» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(160,
        "BigInt",
        "BigInt: انواع عددی، عملیات ریاضی و مقادیر بولی پایهٔ محاسبات و تصمیم‌گیری در TypeScript هستند.",
        ["BigInt: number اعداد صحیح و اعشاری را پوشش می‌دهد، bigint برای اعداد بسیار بزرگ است و Math و Number متدهای پرکاربرد را فراهم می‌کنند.", "BigInt: boolean فقط true و false است و در شرط‌ها مقدارهای truthy و falsy مانند صفر، رشتهٔ خالی و null رفتار متفاوتی دارند.", "این درس بخشی از «10. Numbers, Math and Booleans» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// BigInt\nconst large: bigint = 12345678901234567890n;\nconsole.log(large + 1n);",
        "12345678901234567891",
        "برای پول یا دقت بالا از محاسبات اعشاری ساده پرهیز کن و برای مقادیر بزرگ bigint را در نظر بگیر. (تمرین «BigInt» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(161,
        "Number Methods",
        "Number Methods: انواع عددی، عملیات ریاضی و مقادیر بولی پایهٔ محاسبات و تصمیم‌گیری در TypeScript هستند.",
        ["Number Methods: number اعداد صحیح و اعشاری را پوشش می‌دهد، bigint برای اعداد بسیار بزرگ است و Math و Number متدهای پرکاربرد را فراهم می‌کنند.", "Number Methods: boolean فقط true و false است و در شرط‌ها مقدارهای truthy و falsy مانند صفر، رشتهٔ خالی و null رفتار متفاوتی دارند.", "این درس بخشی از «10. Numbers, Math and Booleans» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Number Methods\nconst value = 3.14159;\nconsole.log(value.toFixed(2), Number.isInteger(3));",
        "3.14 true",
        "برای پول یا دقت بالا از محاسبات اعشاری ساده پرهیز کن و برای مقادیر بزرگ bigint را در نظر بگیر. (تمرین «Number Methods» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(162,
        "Number Properties",
        "Number Properties: انواع عددی، عملیات ریاضی و مقادیر بولی پایهٔ محاسبات و تصمیم‌گیری در TypeScript هستند.",
        ["Number Properties: number اعداد صحیح و اعشاری را پوشش می‌دهد، bigint برای اعداد بسیار بزرگ است و Math و Number متدهای پرکاربرد را فراهم می‌کنند.", "Number Properties: boolean فقط true و false است و در شرط‌ها مقدارهای truthy و falsy مانند صفر، رشتهٔ خالی و null رفتار متفاوتی دارند.", "این درس بخشی از «10. Numbers, Math and Booleans» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Number Properties\nconsole.log(Number.MAX_SAFE_INTEGER, Number.NaN);",
        "9007199254740991 NaN",
        "برای پول یا دقت بالا از محاسبات اعشاری ساده پرهیز کن و برای مقادیر بزرگ bigint را در نظر بگیر. (تمرین «Number Properties» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(163,
        "Math Object",
        "Math Object: انواع عددی، عملیات ریاضی و مقادیر بولی پایهٔ محاسبات و تصمیم‌گیری در TypeScript هستند.",
        ["Math Object: number اعداد صحیح و اعشاری را پوشش می‌دهد، bigint برای اعداد بسیار بزرگ است و Math و Number متدهای پرکاربرد را فراهم می‌کنند.", "Math Object: boolean فقط true و false است و در شرط‌ها مقدارهای truthy و falsy مانند صفر، رشتهٔ خالی و null رفتار متفاوتی دارند.", "این درس بخشی از «10. Numbers, Math and Booleans» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Math Object\nconsole.log(Math.max(2, 7, 4), Math.round(3.6));",
        "7 4",
        "برای پول یا دقت بالا از محاسبات اعشاری ساده پرهیز کن و برای مقادیر بزرگ bigint را در نظر بگیر. (تمرین «Math Object» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(164,
        "Boolean Type",
        "Boolean Type: انواع عددی، عملیات ریاضی و مقادیر بولی پایهٔ محاسبات و تصمیم‌گیری در TypeScript هستند.",
        ["Boolean Type: number اعداد صحیح و اعشاری را پوشش می‌دهد، bigint برای اعداد بسیار بزرگ است و Math و Number متدهای پرکاربرد را فراهم می‌کنند.", "Boolean Type: boolean فقط true و false است و در شرط‌ها مقدارهای truthy و falsy مانند صفر، رشتهٔ خالی و null رفتار متفاوتی دارند.", "این درس بخشی از «10. Numbers, Math and Booleans» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Boolean Type\nconst isReady: boolean = true;\nconst isDone = 10 > 5;\nconsole.log(isReady && isDone);",
        "true",
        "برای پول یا دقت بالا از محاسبات اعشاری ساده پرهیز کن و برای مقادیر بزرگ bigint را در نظر بگیر. (تمرین «Boolean Type» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(165,
        "Boolean Values",
        "Boolean Values: انواع عددی، عملیات ریاضی و مقادیر بولی پایهٔ محاسبات و تصمیم‌گیری در TypeScript هستند.",
        ["Boolean Values: number اعداد صحیح و اعشاری را پوشش می‌دهد، bigint برای اعداد بسیار بزرگ است و Math و Number متدهای پرکاربرد را فراهم می‌کنند.", "Boolean Values: boolean فقط true و false است و در شرط‌ها مقدارهای truthy و falsy مانند صفر، رشتهٔ خالی و null رفتار متفاوتی دارند.", "این درس بخشی از «10. Numbers, Math and Booleans» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Boolean Values\nconst isReady: boolean = true;\nconst isDone = 10 > 5;\nconsole.log(isReady && isDone);",
        "true",
        "برای پول یا دقت بالا از محاسبات اعشاری ساده پرهیز کن و برای مقادیر بزرگ bigint را در نظر بگیر. (تمرین «Boolean Values» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(166,
        "Truthy and Falsy Values",
        "Truthy and Falsy Values: انواع عددی، عملیات ریاضی و مقادیر بولی پایهٔ محاسبات و تصمیم‌گیری در TypeScript هستند.",
        ["Truthy and Falsy Values: number اعداد صحیح و اعشاری را پوشش می‌دهد، bigint برای اعداد بسیار بزرگ است و Math و Number متدهای پرکاربرد را فراهم می‌کنند.", "Truthy and Falsy Values: boolean فقط true و false است و در شرط‌ها مقدارهای truthy و falsy مانند صفر، رشتهٔ خالی و null رفتار متفاوتی دارند.", "این درس بخشی از «10. Numbers, Math and Booleans» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Truthy and Falsy Values\nconsole.log(Boolean(0), Boolean(\"\"), Boolean(\"ok\"), Boolean([]));",
        "false false true true",
        "برای پول یا دقت بالا از محاسبات اعشاری ساده پرهیز کن و برای مقادیر بزرگ bigint را در نظر بگیر. (تمرین «Truthy and Falsy Values» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(167,
        "Boolean Expressions",
        "Boolean Expressions: انواع عددی، عملیات ریاضی و مقادیر بولی پایهٔ محاسبات و تصمیم‌گیری در TypeScript هستند.",
        ["Boolean Expressions: number اعداد صحیح و اعشاری را پوشش می‌دهد، bigint برای اعداد بسیار بزرگ است و Math و Number متدهای پرکاربرد را فراهم می‌کنند.", "Boolean Expressions: boolean فقط true و false است و در شرط‌ها مقدارهای truthy و falsy مانند صفر، رشتهٔ خالی و null رفتار متفاوتی دارند.", "این درس بخشی از «10. Numbers, Math and Booleans» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Boolean Expressions\nconst isReady: boolean = true;\nconst isDone = 10 > 5;\nconsole.log(isReady && isDone);",
        "true",
        "برای پول یا دقت بالا از محاسبات اعشاری ساده پرهیز کن و برای مقادیر بزرگ bigint را در نظر بگیر. (تمرین «Boolean Expressions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(168,
        "Boolean Type Narrowing",
        "Boolean Type Narrowing: انواع عددی، عملیات ریاضی و مقادیر بولی پایهٔ محاسبات و تصمیم‌گیری در TypeScript هستند.",
        ["Boolean Type Narrowing: number اعداد صحیح و اعشاری را پوشش می‌دهد، bigint برای اعداد بسیار بزرگ است و Math و Number متدهای پرکاربرد را فراهم می‌کنند.", "Boolean Type Narrowing: boolean فقط true و false است و در شرط‌ها مقدارهای truthy و falsy مانند صفر، رشتهٔ خالی و null رفتار متفاوتی دارند.", "این درس بخشی از «10. Numbers, Math and Booleans» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Boolean Type Narrowing\nfunction show(flag: boolean): string {\n  return flag ? \"enabled\" : \"disabled\";\n}\nconsole.log(show(true));",
        "enabled",
        "برای پول یا دقت بالا از محاسبات اعشاری ساده پرهیز کن و برای مقادیر بزرگ bigint را در نظر بگیر. (تمرین «Boolean Type Narrowing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(169,
        "Boolean Best Practices",
        "Boolean Best Practices: انواع عددی، عملیات ریاضی و مقادیر بولی پایهٔ محاسبات و تصمیم‌گیری در TypeScript هستند.",
        ["Boolean Best Practices: number اعداد صحیح و اعشاری را پوشش می‌دهد، bigint برای اعداد بسیار بزرگ است و Math و Number متدهای پرکاربرد را فراهم می‌کنند.", "Boolean Best Practices: boolean فقط true و false است و در شرط‌ها مقدارهای truthy و falsy مانند صفر، رشتهٔ خالی و null رفتار متفاوتی دارند.", "این درس بخشی از «10. Numbers, Math and Booleans» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Boolean Best Practices\nfunction show(flag: boolean): string {\n  return flag ? \"enabled\" : \"disabled\";\n}\nconsole.log(show(true));",
        "enabled",
        "برای پول یا دقت بالا از محاسبات اعشاری ساده پرهیز کن و برای مقادیر بزرگ bigint را در نظر بگیر. (تمرین «Boolean Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
