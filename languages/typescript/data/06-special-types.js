(function () {
    const add = typescriptGroup("06. Special Types");

    add(91,
        "any",
        "any: انواع ویژه مانند any، unknown، never، void و object رفتارهای خاصی در سیستم نوع TypeScript دارند.",
        ["any: any بررسی نوع را غیرفعال می‌کند، unknown ورودی نامعلوم را امن نگه می‌دارد و never نتیجه‌ای می‌سازد که هرگز رخ نمی‌دهد.", "any: void برای توابع بدون خروجی، object برای مقادیر غیرپایه و چک‌های exhaustive با never برای کنترل جریان استفاده می‌شوند.", "این درس بخشی از «06. Special Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// any\nlet value: any = \"text\";\nvalue = 42;\nconsole.log(value);",
        "42",
        "از any دوری کن، برای دادهٔ ناشناخته unknown را ترجیح بده و پیش از استفاده نوع آن را narrow کن. (تمرین «any» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(92,
        "unknown",
        "unknown: انواع ویژه مانند any، unknown، never، void و object رفتارهای خاصی در سیستم نوع TypeScript دارند.",
        ["unknown: any بررسی نوع را غیرفعال می‌کند، unknown ورودی نامعلوم را امن نگه می‌دارد و never نتیجه‌ای می‌سازد که هرگز رخ نمی‌دهد.", "unknown: void برای توابع بدون خروجی، object برای مقادیر غیرپایه و چک‌های exhaustive با never برای کنترل جریان استفاده می‌شوند.", "این درس بخشی از «06. Special Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// unknown\nconst input: unknown = \"TypeScript\";\nif (typeof input === \"string\") {\n  console.log(input.length);\n}",
        "10",
        "از any دوری کن، برای دادهٔ ناشناخته unknown را ترجیح بده و پیش از استفاده نوع آن را narrow کن. (تمرین «unknown» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(93,
        "never",
        "never: انواع ویژه مانند any، unknown، never، void و object رفتارهای خاصی در سیستم نوع TypeScript دارند.",
        ["never: any بررسی نوع را غیرفعال می‌کند، unknown ورودی نامعلوم را امن نگه می‌دارد و never نتیجه‌ای می‌سازد که هرگز رخ نمی‌دهد.", "never: void برای توابع بدون خروجی، object برای مقادیر غیرپایه و چک‌های exhaustive با never برای کنترل جریان استفاده می‌شوند.", "این درس بخشی از «06. Special Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// never\ntype Shape = \"circle\" | \"square\";\nfunction assertNever(value: never): never {\n  throw new Error(\"Unexpected: \" + value);\n}\nfunction area(shape: Shape): number {\n  if (shape === \"circle\") return 3;\n  if (shape === \"square\") return 4;\n  return assertNever(shape);\n}\nconsole.log(area(\"square\"));",
        "4",
        "از any دوری کن، برای دادهٔ ناشناخته unknown را ترجیح بده و پیش از استفاده نوع آن را narrow کن. (تمرین «never» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(94,
        "void",
        "void: انواع ویژه مانند any، unknown، never، void و object رفتارهای خاصی در سیستم نوع TypeScript دارند.",
        ["void: any بررسی نوع را غیرفعال می‌کند، unknown ورودی نامعلوم را امن نگه می‌دارد و never نتیجه‌ای می‌سازد که هرگز رخ نمی‌دهد.", "void: void برای توابع بدون خروجی، object برای مقادیر غیرپایه و چک‌های exhaustive با never برای کنترل جریان استفاده می‌شوند.", "این درس بخشی از «06. Special Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// void\nfunction logMessage(message: string): void {\n  console.log(message);\n}\nlogMessage(\"void function finished\");",
        "void function finished",
        "از any دوری کن، برای دادهٔ ناشناخته unknown را ترجیح بده و پیش از استفاده نوع آن را narrow کن. (تمرین «void» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(95,
        "object",
        "object: انواع ویژه مانند any، unknown، never، void و object رفتارهای خاصی در سیستم نوع TypeScript دارند.",
        ["object: any بررسی نوع را غیرفعال می‌کند، unknown ورودی نامعلوم را امن نگه می‌دارد و never نتیجه‌ای می‌سازد که هرگز رخ نمی‌دهد.", "object: void برای توابع بدون خروجی، object برای مقادیر غیرپایه و چک‌های exhaustive با never برای کنترل جریان استفاده می‌شوند.", "این درس بخشی از «06. Special Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// object\nfunction acceptObject(value: object): void {\n  console.log(typeof value);\n}\nacceptObject({ ready: true });",
        "object",
        "از any دوری کن، برای دادهٔ ناشناخته unknown را ترجیح بده و پیش از استفاده نوع آن را narrow کن. (تمرین «object» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(96,
        "null Type",
        "null Type: انواع ویژه مانند any، unknown، never، void و object رفتارهای خاصی در سیستم نوع TypeScript دارند.",
        ["null Type: any بررسی نوع را غیرفعال می‌کند، unknown ورودی نامعلوم را امن نگه می‌دارد و never نتیجه‌ای می‌سازد که هرگز رخ نمی‌دهد.", "null Type: void برای توابع بدون خروجی، object برای مقادیر غیرپایه و چک‌های exhaustive با never برای کنترل جریان استفاده می‌شوند.", "این درس بخشی از «06. Special Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// null Type\nconst empty: null = null;\nconst missing: undefined = undefined;\nconsole.log(empty === null, missing === undefined);",
        "true true",
        "از any دوری کن، برای دادهٔ ناشناخته unknown را ترجیح بده و پیش از استفاده نوع آن را narrow کن. (تمرین «null Type» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(97,
        "undefined Type",
        "undefined Type: انواع ویژه مانند any، unknown، never، void و object رفتارهای خاصی در سیستم نوع TypeScript دارند.",
        ["undefined Type: any بررسی نوع را غیرفعال می‌کند، unknown ورودی نامعلوم را امن نگه می‌دارد و never نتیجه‌ای می‌سازد که هرگز رخ نمی‌دهد.", "undefined Type: void برای توابع بدون خروجی، object برای مقادیر غیرپایه و چک‌های exhaustive با never برای کنترل جریان استفاده می‌شوند.", "این درس بخشی از «06. Special Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// undefined Type\nconst empty: null = null;\nconst missing: undefined = undefined;\nconsole.log(empty === null, missing === undefined);",
        "true true",
        "از any دوری کن، برای دادهٔ ناشناخته unknown را ترجیح بده و پیش از استفاده نوع آن را narrow کن. (تمرین «undefined Type» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(98,
        "Function Return Types",
        "Function Return Types: انواع ویژه مانند any، unknown، never، void و object رفتارهای خاصی در سیستم نوع TypeScript دارند.",
        ["Function Return Types: any بررسی نوع را غیرفعال می‌کند، unknown ورودی نامعلوم را امن نگه می‌دارد و never نتیجه‌ای می‌سازد که هرگز رخ نمی‌دهد.", "Function Return Types: void برای توابع بدون خروجی، object برای مقادیر غیرپایه و چک‌های exhaustive با never برای کنترل جریان استفاده می‌شوند.", "این درس بخشی از «06. Special Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Function Return Types\nfunction logMessage(message: string): void {\n  console.log(message);\n}\nlogMessage(\"void function finished\");",
        "void function finished",
        "از any دوری کن، برای دادهٔ ناشناخته unknown را ترجیح بده و پیش از استفاده نوع آن را narrow کن. (تمرین «Function Return Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(99,
        "The Difference Between any and unknown",
        "The Difference Between any and unknown: انواع ویژه مانند any، unknown، never، void و object رفتارهای خاصی در سیستم نوع TypeScript دارند.",
        ["The Difference Between any and unknown: any بررسی نوع را غیرفعال می‌کند، unknown ورودی نامعلوم را امن نگه می‌دارد و never نتیجه‌ای می‌سازد که هرگز رخ نمی‌دهد.", "The Difference Between any and unknown: void برای توابع بدون خروجی، object برای مقادیر غیرپایه و چک‌های exhaustive با never برای کنترل جریان استفاده می‌شوند.", "این درس بخشی از «06. Special Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// The Difference Between any and unknown\nconst input: unknown = \"TypeScript\";\nif (typeof input === \"string\") {\n  console.log(input.length);\n}",
        "10",
        "از any دوری کن، برای دادهٔ ناشناخته unknown را ترجیح بده و پیش از استفاده نوع آن را narrow کن. (تمرین «The Difference Between any and unknown» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(100,
        "The Difference Between void and never",
        "The Difference Between void and never: انواع ویژه مانند any، unknown، never، void و object رفتارهای خاصی در سیستم نوع TypeScript دارند.",
        ["The Difference Between void and never: any بررسی نوع را غیرفعال می‌کند، unknown ورودی نامعلوم را امن نگه می‌دارد و never نتیجه‌ای می‌سازد که هرگز رخ نمی‌دهد.", "The Difference Between void and never: void برای توابع بدون خروجی، object برای مقادیر غیرپایه و چک‌های exhaustive با never برای کنترل جریان استفاده می‌شوند.", "این درس بخشی از «06. Special Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// The Difference Between void and never\ntype Shape = \"circle\" | \"square\";\nfunction assertNever(value: never): never {\n  throw new Error(\"Unexpected: \" + value);\n}\nfunction area(shape: Shape): number {\n  if (shape === \"circle\") return 3;\n  if (shape === \"square\") return 4;\n  return assertNever(shape);\n}\nconsole.log(area(\"square\"));",
        "4",
        "از any دوری کن، برای دادهٔ ناشناخته unknown را ترجیح بده و پیش از استفاده نوع آن را narrow کن. (تمرین «The Difference Between void and never» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(101,
        "Using never for Exhaustive Checks",
        "Using never for Exhaustive Checks: انواع ویژه مانند any، unknown، never، void و object رفتارهای خاصی در سیستم نوع TypeScript دارند.",
        ["Using never for Exhaustive Checks: any بررسی نوع را غیرفعال می‌کند، unknown ورودی نامعلوم را امن نگه می‌دارد و never نتیجه‌ای می‌سازد که هرگز رخ نمی‌دهد.", "Using never for Exhaustive Checks: void برای توابع بدون خروجی، object برای مقادیر غیرپایه و چک‌های exhaustive با never برای کنترل جریان استفاده می‌شوند.", "این درس بخشی از «06. Special Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Using never for Exhaustive Checks\ntype Shape = \"circle\" | \"square\";\nfunction assertNever(value: never): never {\n  throw new Error(\"Unexpected: \" + value);\n}\nfunction area(shape: Shape): number {\n  if (shape === \"circle\") return 3;\n  if (shape === \"square\") return 4;\n  return assertNever(shape);\n}\nconsole.log(area(\"square\"));",
        "4",
        "از any دوری کن، برای دادهٔ ناشناخته unknown را ترجیح بده و پیش از استفاده نوع آن را narrow کن. (تمرین «Using never for Exhaustive Checks» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(102,
        "Safe Use of Special Types",
        "Safe Use of Special Types: انواع ویژه مانند any، unknown، never، void و object رفتارهای خاصی در سیستم نوع TypeScript دارند.",
        ["Safe Use of Special Types: any بررسی نوع را غیرفعال می‌کند، unknown ورودی نامعلوم را امن نگه می‌دارد و never نتیجه‌ای می‌سازد که هرگز رخ نمی‌دهد.", "Safe Use of Special Types: void برای توابع بدون خروجی، object برای مقادیر غیرپایه و چک‌های exhaustive با never برای کنترل جریان استفاده می‌شوند.", "این درس بخشی از «06. Special Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Safe Use of Special Types\nconst input: unknown = \"TypeScript\";\nif (typeof input === \"string\") {\n  console.log(input.length);\n}",
        "10",
        "از any دوری کن، برای دادهٔ ناشناخته unknown را ترجیح بده و پیش از استفاده نوع آن را narrow کن. (تمرین «Safe Use of Special Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(103,
        "Avoiding any",
        "Avoiding any: انواع ویژه مانند any، unknown، never، void و object رفتارهای خاصی در سیستم نوع TypeScript دارند.",
        ["Avoiding any: any بررسی نوع را غیرفعال می‌کند، unknown ورودی نامعلوم را امن نگه می‌دارد و never نتیجه‌ای می‌سازد که هرگز رخ نمی‌دهد.", "Avoiding any: void برای توابع بدون خروجی، object برای مقادیر غیرپایه و چک‌های exhaustive با never برای کنترل جریان استفاده می‌شوند.", "این درس بخشی از «06. Special Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Avoiding any\nlet value: any = \"text\";\nvalue = 42;\nconsole.log(value);",
        "42",
        "از any دوری کن، برای دادهٔ ناشناخته unknown را ترجیح بده و پیش از استفاده نوع آن را narrow کن. (تمرین «Avoiding any» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(104,
        "Special Types Best Practices",
        "Special Types Best Practices: انواع ویژه مانند any، unknown، never، void و object رفتارهای خاصی در سیستم نوع TypeScript دارند.",
        ["Special Types Best Practices: any بررسی نوع را غیرفعال می‌کند، unknown ورودی نامعلوم را امن نگه می‌دارد و never نتیجه‌ای می‌سازد که هرگز رخ نمی‌دهد.", "Special Types Best Practices: void برای توابع بدون خروجی، object برای مقادیر غیرپایه و چک‌های exhaustive با never برای کنترل جریان استفاده می‌شوند.", "این درس بخشی از «06. Special Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Special Types Best Practices\nlet value: any = \"text\";\nvalue = 42;\nconsole.log(value);",
        "42",
        "از any دوری کن، برای دادهٔ ناشناخته unknown را ترجیح بده و پیش از استفاده نوع آن را narrow کن. (تمرین «Special Types Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
