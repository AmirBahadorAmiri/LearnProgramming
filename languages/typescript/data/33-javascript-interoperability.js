(function () {
    const add = typescriptGroup("33. JavaScript Interoperability");

    add(684,
        "TypeScript and JavaScript Interoperability",
        "TypeScript and JavaScript Interoperability: TypeScript برای همکاری با کد و کتابخانه‌های جاوااسکریپت طراحی شده و مهاجرت تدریجی به نوع‌های ایمن را ممکن می‌کند.",
        ["TypeScript and JavaScript Interoperability: با allowJs و checkJs می‌توان فایل‌های JS را در پروژهٔ TS نگه داشت و با JSDoc نوع‌ها را بدون بازنویسی کامل اضافه کرد.", "TypeScript and JavaScript Interoperability: بسته‌های @types و DefinitelyTyped نوع کتابخانه‌های ثالث را فراهم می‌کنند و می‌توان از فایل JS اعلان .d.ts تولید کرد.", "این درس بخشی از «33. JavaScript Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TypeScript and JavaScript Interoperability\n// legacy.js exports function greet(name)\nimport { greet } from \"./legacy.js\";\nconsole.log(greet(\"Ali\"));",
        "Hi Ali",
        "مهاجرت را از فایل‌های کم‌ریسک شروع کن، checkJs را روشن نگه دار و هر فایل را تدریجاً به .ts تبدیل کن. (تمرین «TypeScript and JavaScript Interoperability» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(685,
        "Using JavaScript Libraries",
        "Using JavaScript Libraries: TypeScript برای همکاری با کد و کتابخانه‌های جاوااسکریپت طراحی شده و مهاجرت تدریجی به نوع‌های ایمن را ممکن می‌کند.",
        ["Using JavaScript Libraries: با allowJs و checkJs می‌توان فایل‌های JS را در پروژهٔ TS نگه داشت و با JSDoc نوع‌ها را بدون بازنویسی کامل اضافه کرد.", "Using JavaScript Libraries: بسته‌های @types و DefinitelyTyped نوع کتابخانه‌های ثالث را فراهم می‌کنند و می‌توان از فایل JS اعلان .d.ts تولید کرد.", "این درس بخشی از «33. JavaScript Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Using JavaScript Libraries\n// legacy.js exports function greet(name)\nimport { greet } from \"./legacy.js\";\nconsole.log(greet(\"Ali\"));",
        "Hi Ali",
        "مهاجرت را از فایل‌های کم‌ریسک شروع کن، checkJs را روشن نگه دار و هر فایل را تدریجاً به .ts تبدیل کن. (تمرین «Using JavaScript Libraries» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(686,
        "Importing JavaScript Modules",
        "Importing JavaScript Modules: TypeScript برای همکاری با کد و کتابخانه‌های جاوااسکریپت طراحی شده و مهاجرت تدریجی به نوع‌های ایمن را ممکن می‌کند.",
        ["Importing JavaScript Modules: با allowJs و checkJs می‌توان فایل‌های JS را در پروژهٔ TS نگه داشت و با JSDoc نوع‌ها را بدون بازنویسی کامل اضافه کرد.", "Importing JavaScript Modules: بسته‌های @types و DefinitelyTyped نوع کتابخانه‌های ثالث را فراهم می‌کنند و می‌توان از فایل JS اعلان .d.ts تولید کرد.", "این درس بخشی از «33. JavaScript Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Importing JavaScript Modules\n// legacy.js exports function greet(name)\nimport { greet } from \"./legacy.js\";\nconsole.log(greet(\"Ali\"));",
        "Hi Ali",
        "مهاجرت را از فایل‌های کم‌ریسک شروع کن، checkJs را روشن نگه دار و هر فایل را تدریجاً به .ts تبدیل کن. (تمرین «Importing JavaScript Modules» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(687,
        "Typing Third-Party Libraries",
        "Typing Third-Party Libraries: TypeScript برای همکاری با کد و کتابخانه‌های جاوااسکریپت طراحی شده و مهاجرت تدریجی به نوع‌های ایمن را ممکن می‌کند.",
        ["Typing Third-Party Libraries: با allowJs و checkJs می‌توان فایل‌های JS را در پروژهٔ TS نگه داشت و با JSDoc نوع‌ها را بدون بازنویسی کامل اضافه کرد.", "Typing Third-Party Libraries: بسته‌های @types و DefinitelyTyped نوع کتابخانه‌های ثالث را فراهم می‌کنند و می‌توان از فایل JS اعلان .d.ts تولید کرد.", "این درس بخشی از «33. JavaScript Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Typing Third-Party Libraries\n// npm install --save-dev @types/lodash\nimport type { Dictionary } from \"lodash\";\nconst value: Dictionary<number> = { a: 1 };\nconsole.log(value.a);",
        "1",
        "مهاجرت را از فایل‌های کم‌ریسک شروع کن، checkJs را روشن نگه دار و هر فایل را تدریجاً به .ts تبدیل کن. (تمرین «Typing Third-Party Libraries» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(688,
        "DefinitelyTyped Packages",
        "DefinitelyTyped Packages: TypeScript برای همکاری با کد و کتابخانه‌های جاوااسکریپت طراحی شده و مهاجرت تدریجی به نوع‌های ایمن را ممکن می‌کند.",
        ["DefinitelyTyped Packages: با allowJs و checkJs می‌توان فایل‌های JS را در پروژهٔ TS نگه داشت و با JSDoc نوع‌ها را بدون بازنویسی کامل اضافه کرد.", "DefinitelyTyped Packages: بسته‌های @types و DefinitelyTyped نوع کتابخانه‌های ثالث را فراهم می‌کنند و می‌توان از فایل JS اعلان .d.ts تولید کرد.", "این درس بخشی از «33. JavaScript Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// DefinitelyTyped Packages\n// npm install --save-dev @types/lodash\nimport type { Dictionary } from \"lodash\";\nconst value: Dictionary<number> = { a: 1 };\nconsole.log(value.a);",
        "1",
        "مهاجرت را از فایل‌های کم‌ریسک شروع کن، checkJs را روشن نگه دار و هر فایل را تدریجاً به .ts تبدیل کن. (تمرین «DefinitelyTyped Packages» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(689,
        "JSDoc in JavaScript",
        "JSDoc in JavaScript: TypeScript برای همکاری با کد و کتابخانه‌های جاوااسکریپت طراحی شده و مهاجرت تدریجی به نوع‌های ایمن را ممکن می‌کند.",
        ["JSDoc in JavaScript: با allowJs و checkJs می‌توان فایل‌های JS را در پروژهٔ TS نگه داشت و با JSDoc نوع‌ها را بدون بازنویسی کامل اضافه کرد.", "JSDoc in JavaScript: بسته‌های @types و DefinitelyTyped نوع کتابخانه‌های ثالث را فراهم می‌کنند و می‌توان از فایل JS اعلان .d.ts تولید کرد.", "این درس بخشی از «33. JavaScript Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// JSDoc in JavaScript\n// @ts-check\n/** @param {string} name */\nfunction greet(name) {\n  return \"Hello \" + name;\n}\nconsole.log(greet(\"Ali\"));",
        "Hello Ali",
        "مهاجرت را از فایل‌های کم‌ریسک شروع کن، checkJs را روشن نگه دار و هر فایل را تدریجاً به .ts تبدیل کن. (تمرین «JSDoc in JavaScript» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(690,
        "Type Checking JavaScript Files",
        "Type Checking JavaScript Files: TypeScript برای همکاری با کد و کتابخانه‌های جاوااسکریپت طراحی شده و مهاجرت تدریجی به نوع‌های ایمن را ممکن می‌کند.",
        ["Type Checking JavaScript Files: با allowJs و checkJs می‌توان فایل‌های JS را در پروژهٔ TS نگه داشت و با JSDoc نوع‌ها را بدون بازنویسی کامل اضافه کرد.", "Type Checking JavaScript Files: بسته‌های @types و DefinitelyTyped نوع کتابخانه‌های ثالث را فراهم می‌کنند و می‌توان از فایل JS اعلان .d.ts تولید کرد.", "این درس بخشی از «33. JavaScript Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Checking JavaScript Files\n// @ts-check\n/** @param {string} name */\nfunction greet(name) {\n  return \"Hello \" + name;\n}\nconsole.log(greet(\"Ali\"));",
        "Hello Ali",
        "مهاجرت را از فایل‌های کم‌ریسک شروع کن، checkJs را روشن نگه دار و هر فایل را تدریجاً به .ts تبدیل کن. (تمرین «Type Checking JavaScript Files» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(691,
        "checkJs",
        "checkJs: TypeScript برای همکاری با کد و کتابخانه‌های جاوااسکریپت طراحی شده و مهاجرت تدریجی به نوع‌های ایمن را ممکن می‌کند.",
        ["checkJs: با allowJs و checkJs می‌توان فایل‌های JS را در پروژهٔ TS نگه داشت و با JSDoc نوع‌ها را بدون بازنویسی کامل اضافه کرد.", "checkJs: بسته‌های @types و DefinitelyTyped نوع کتابخانه‌های ثالث را فراهم می‌کنند و می‌توان از فایل JS اعلان .d.ts تولید کرد.", "این درس بخشی از «33. JavaScript Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// checkJs\n// tsconfig.json: \"allowJs\": true, \"checkJs\": true\nconst message = \"JavaScript checked\";\nconsole.log(message);",
        "JavaScript checked",
        "مهاجرت را از فایل‌های کم‌ریسک شروع کن، checkJs را روشن نگه دار و هر فایل را تدریجاً به .ts تبدیل کن. (تمرین «checkJs» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(692,
        "allowJs",
        "allowJs: TypeScript برای همکاری با کد و کتابخانه‌های جاوااسکریپت طراحی شده و مهاجرت تدریجی به نوع‌های ایمن را ممکن می‌کند.",
        ["allowJs: با allowJs و checkJs می‌توان فایل‌های JS را در پروژهٔ TS نگه داشت و با JSDoc نوع‌ها را بدون بازنویسی کامل اضافه کرد.", "allowJs: بسته‌های @types و DefinitelyTyped نوع کتابخانه‌های ثالث را فراهم می‌کنند و می‌توان از فایل JS اعلان .d.ts تولید کرد.", "این درس بخشی از «33. JavaScript Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// allowJs\n// tsconfig.json: \"allowJs\": true, \"checkJs\": true\nconst message = \"JavaScript checked\";\nconsole.log(message);",
        "JavaScript checked",
        "مهاجرت را از فایل‌های کم‌ریسک شروع کن، checkJs را روشن نگه دار و هر فایل را تدریجاً به .ts تبدیل کن. (تمرین «allowJs» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(693,
        "Creating Declaration Files from JavaScript",
        "Creating Declaration Files from JavaScript: TypeScript برای همکاری با کد و کتابخانه‌های جاوااسکریپت طراحی شده و مهاجرت تدریجی به نوع‌های ایمن را ممکن می‌کند.",
        ["Creating Declaration Files from JavaScript: با allowJs و checkJs می‌توان فایل‌های JS را در پروژهٔ TS نگه داشت و با JSDoc نوع‌ها را بدون بازنویسی کامل اضافه کرد.", "Creating Declaration Files from JavaScript: بسته‌های @types و DefinitelyTyped نوع کتابخانه‌های ثالث را فراهم می‌کنند و می‌توان از فایل JS اعلان .d.ts تولید کرد.", "این درس بخشی از «33. JavaScript Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Creating Declaration Files from JavaScript\n// legacy.js -> legacy.ts\nfunction add(a: number, b: number): number { return a + b; }\nconsole.log(add(2, 3));",
        "5",
        "مهاجرت را از فایل‌های کم‌ریسک شروع کن، checkJs را روشن نگه دار و هر فایل را تدریجاً به .ts تبدیل کن. (تمرین «Creating Declaration Files from JavaScript» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(694,
        "Migrating JavaScript to TypeScript",
        "Migrating JavaScript to TypeScript: TypeScript برای همکاری با کد و کتابخانه‌های جاوااسکریپت طراحی شده و مهاجرت تدریجی به نوع‌های ایمن را ممکن می‌کند.",
        ["Migrating JavaScript to TypeScript: با allowJs و checkJs می‌توان فایل‌های JS را در پروژهٔ TS نگه داشت و با JSDoc نوع‌ها را بدون بازنویسی کامل اضافه کرد.", "Migrating JavaScript to TypeScript: بسته‌های @types و DefinitelyTyped نوع کتابخانه‌های ثالث را فراهم می‌کنند و می‌توان از فایل JS اعلان .d.ts تولید کرد.", "این درس بخشی از «33. JavaScript Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Migrating JavaScript to TypeScript\n// legacy.js -> legacy.ts\nfunction add(a: number, b: number): number { return a + b; }\nconsole.log(add(2, 3));",
        "5",
        "مهاجرت را از فایل‌های کم‌ریسک شروع کن، checkJs را روشن نگه دار و هر فایل را تدریجاً به .ts تبدیل کن. (تمرین «Migrating JavaScript to TypeScript» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(695,
        "Gradual Migration",
        "Gradual Migration: TypeScript برای همکاری با کد و کتابخانه‌های جاوااسکریپت طراحی شده و مهاجرت تدریجی به نوع‌های ایمن را ممکن می‌کند.",
        ["Gradual Migration: با allowJs و checkJs می‌توان فایل‌های JS را در پروژهٔ TS نگه داشت و با JSDoc نوع‌ها را بدون بازنویسی کامل اضافه کرد.", "Gradual Migration: بسته‌های @types و DefinitelyTyped نوع کتابخانه‌های ثالث را فراهم می‌کنند و می‌توان از فایل JS اعلان .d.ts تولید کرد.", "این درس بخشی از «33. JavaScript Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Gradual Migration\n// legacy.js -> legacy.ts\nfunction add(a: number, b: number): number { return a + b; }\nconsole.log(add(2, 3));",
        "5",
        "مهاجرت را از فایل‌های کم‌ریسک شروع کن، checkJs را روشن نگه دار و هر فایل را تدریجاً به .ts تبدیل کن. (تمرین «Gradual Migration» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(696,
        "TypeScript and ECMAScript",
        "TypeScript and ECMAScript: TypeScript برای همکاری با کد و کتابخانه‌های جاوااسکریپت طراحی شده و مهاجرت تدریجی به نوع‌های ایمن را ممکن می‌کند.",
        ["TypeScript and ECMAScript: با allowJs و checkJs می‌توان فایل‌های JS را در پروژهٔ TS نگه داشت و با JSDoc نوع‌ها را بدون بازنویسی کامل اضافه کرد.", "TypeScript and ECMAScript: بسته‌های @types و DefinitelyTyped نوع کتابخانه‌های ثالث را فراهم می‌کنند و می‌توان از فایل JS اعلان .d.ts تولید کرد.", "این درس بخشی از «33. JavaScript Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TypeScript and ECMAScript\nconst values = [1, 2, 3].at(-1);\nconsole.log(values);",
        "3",
        "مهاجرت را از فایل‌های کم‌ریسک شروع کن، checkJs را روشن نگه دار و هر فایل را تدریجاً به .ts تبدیل کن. (تمرین «TypeScript and ECMAScript» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(697,
        "JavaScript Compatibility",
        "JavaScript Compatibility: TypeScript برای همکاری با کد و کتابخانه‌های جاوااسکریپت طراحی شده و مهاجرت تدریجی به نوع‌های ایمن را ممکن می‌کند.",
        ["JavaScript Compatibility: با allowJs و checkJs می‌توان فایل‌های JS را در پروژهٔ TS نگه داشت و با JSDoc نوع‌ها را بدون بازنویسی کامل اضافه کرد.", "JavaScript Compatibility: بسته‌های @types و DefinitelyTyped نوع کتابخانه‌های ثالث را فراهم می‌کنند و می‌توان از فایل JS اعلان .d.ts تولید کرد.", "این درس بخشی از «33. JavaScript Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// JavaScript Compatibility\nconst values = [1, 2, 3].at(-1);\nconsole.log(values);",
        "3",
        "مهاجرت را از فایل‌های کم‌ریسک شروع کن، checkJs را روشن نگه دار و هر فایل را تدریجاً به .ts تبدیل کن. (تمرین «JavaScript Compatibility» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(698,
        "Interoperability Best Practices",
        "Interoperability Best Practices: TypeScript برای همکاری با کد و کتابخانه‌های جاوااسکریپت طراحی شده و مهاجرت تدریجی به نوع‌های ایمن را ممکن می‌کند.",
        ["Interoperability Best Practices: با allowJs و checkJs می‌توان فایل‌های JS را در پروژهٔ TS نگه داشت و با JSDoc نوع‌ها را بدون بازنویسی کامل اضافه کرد.", "Interoperability Best Practices: بسته‌های @types و DefinitelyTyped نوع کتابخانه‌های ثالث را فراهم می‌کنند و می‌توان از فایل JS اعلان .d.ts تولید کرد.", "این درس بخشی از «33. JavaScript Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Interoperability Best Practices\nconsole.log(\"Incremental migration enabled\");",
        "Incremental migration enabled",
        "مهاجرت را از فایل‌های کم‌ریسک شروع کن، checkJs را روشن نگه دار و هر فایل را تدریجاً به .ts تبدیل کن. (تمرین «Interoperability Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
