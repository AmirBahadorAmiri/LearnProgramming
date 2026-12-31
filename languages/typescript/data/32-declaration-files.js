(function () {
    const add = typescriptGroup("32. Declaration Files and Type Definitions");

    add(659,
        "Introduction to Declaration Files",
        "Introduction to Declaration Files: فایل‌های اعلان .d.ts نوع‌های کد جاوااسکریپت یا کتابخانه‌های بیرونی را بدون تولید کد اجرایی توصیف می‌کنند.",
        ["Introduction to Declaration Files: اعلان‌های ambient با declare، module و global نوع‌های سراسری و ماژول‌های بدون نوع را تعریف می‌کنند و declaration merging شکل‌ها را گسترش می‌دهد.", "Introduction to Declaration Files: DefinitelyTyped و بسته‌های @types تعریف‌های آماده را فراهم می‌کنند؛ برای کتابخانهٔ خودمان هم می‌توانیم .d.ts منتشر کنیم.", "این درس بخشی از «32. Declaration Files and Type Definitions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Introduction to Declaration Files\n// types.d.ts: declare const APP_NAME: string;\nconst appName: string = \"TypeScript App\";\nconsole.log(appName);",
        "TypeScript App",
        "برای هر API عمومی نوع دقیق بنویس و از declare any برای پنهان‌کردن ناشناخته‌ها استفاده نکن. (تمرین «Introduction to Declaration Files» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(660,
        "What are .d.ts Files?",
        "What are .d.ts Files?: فایل‌های اعلان .d.ts نوع‌های کد جاوااسکریپت یا کتابخانه‌های بیرونی را بدون تولید کد اجرایی توصیف می‌کنند.",
        ["What are .d.ts Files?: اعلان‌های ambient با declare، module و global نوع‌های سراسری و ماژول‌های بدون نوع را تعریف می‌کنند و declaration merging شکل‌ها را گسترش می‌دهد.", "What are .d.ts Files?: DefinitelyTyped و بسته‌های @types تعریف‌های آماده را فراهم می‌کنند؛ برای کتابخانهٔ خودمان هم می‌توانیم .d.ts منتشر کنیم.", "این درس بخشی از «32. Declaration Files and Type Definitions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// What are .d.ts Files?\n// types.d.ts: declare const APP_NAME: string;\nconst appName: string = \"TypeScript App\";\nconsole.log(appName);",
        "TypeScript App",
        "برای هر API عمومی نوع دقیق بنویس و از declare any برای پنهان‌کردن ناشناخته‌ها استفاده نکن. (تمرین «What are .d.ts Files?» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(661,
        "Creating Declaration Files",
        "Creating Declaration Files: فایل‌های اعلان .d.ts نوع‌های کد جاوااسکریپت یا کتابخانه‌های بیرونی را بدون تولید کد اجرایی توصیف می‌کنند.",
        ["Creating Declaration Files: اعلان‌های ambient با declare، module و global نوع‌های سراسری و ماژول‌های بدون نوع را تعریف می‌کنند و declaration merging شکل‌ها را گسترش می‌دهد.", "Creating Declaration Files: DefinitelyTyped و بسته‌های @types تعریف‌های آماده را فراهم می‌کنند؛ برای کتابخانهٔ خودمان هم می‌توانیم .d.ts منتشر کنیم.", "این درس بخشی از «32. Declaration Files and Type Definitions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Creating Declaration Files\n// types.d.ts: declare const APP_NAME: string;\nconst appName: string = \"TypeScript App\";\nconsole.log(appName);",
        "TypeScript App",
        "برای هر API عمومی نوع دقیق بنویس و از declare any برای پنهان‌کردن ناشناخته‌ها استفاده نکن. (تمرین «Creating Declaration Files» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(662,
        "Declaration File Structure",
        "Declaration File Structure: فایل‌های اعلان .d.ts نوع‌های کد جاوااسکریپت یا کتابخانه‌های بیرونی را بدون تولید کد اجرایی توصیف می‌کنند.",
        ["Declaration File Structure: اعلان‌های ambient با declare، module و global نوع‌های سراسری و ماژول‌های بدون نوع را تعریف می‌کنند و declaration merging شکل‌ها را گسترش می‌دهد.", "Declaration File Structure: DefinitelyTyped و بسته‌های @types تعریف‌های آماده را فراهم می‌کنند؛ برای کتابخانهٔ خودمان هم می‌توانیم .d.ts منتشر کنیم.", "این درس بخشی از «32. Declaration Files and Type Definitions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Declaration File Structure\n// types.d.ts: declare const APP_NAME: string;\nconst appName: string = \"TypeScript App\";\nconsole.log(appName);",
        "TypeScript App",
        "برای هر API عمومی نوع دقیق بنویس و از declare any برای پنهان‌کردن ناشناخته‌ها استفاده نکن. (تمرین «Declaration File Structure» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(663,
        "Ambient Declarations",
        "Ambient Declarations: فایل‌های اعلان .d.ts نوع‌های کد جاوااسکریپت یا کتابخانه‌های بیرونی را بدون تولید کد اجرایی توصیف می‌کنند.",
        ["Ambient Declarations: اعلان‌های ambient با declare، module و global نوع‌های سراسری و ماژول‌های بدون نوع را تعریف می‌کنند و declaration merging شکل‌ها را گسترش می‌دهد.", "Ambient Declarations: DefinitelyTyped و بسته‌های @types تعریف‌های آماده را فراهم می‌کنند؛ برای کتابخانهٔ خودمان هم می‌توانیم .d.ts منتشر کنیم.", "این درس بخشی از «32. Declaration Files and Type Definitions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Ambient Declarations\ndeclare const API_KEY: string;\ndeclare var version: number;\nconst label = \"ambient globals\";\nconsole.log(label);",
        "ambient globals",
        "برای هر API عمومی نوع دقیق بنویس و از declare any برای پنهان‌کردن ناشناخته‌ها استفاده نکن. (تمرین «Ambient Declarations» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(664,
        "Global Declarations",
        "Global Declarations: فایل‌های اعلان .d.ts نوع‌های کد جاوااسکریپت یا کتابخانه‌های بیرونی را بدون تولید کد اجرایی توصیف می‌کنند.",
        ["Global Declarations: اعلان‌های ambient با declare، module و global نوع‌های سراسری و ماژول‌های بدون نوع را تعریف می‌کنند و declaration merging شکل‌ها را گسترش می‌دهد.", "Global Declarations: DefinitelyTyped و بسته‌های @types تعریف‌های آماده را فراهم می‌کنند؛ برای کتابخانهٔ خودمان هم می‌توانیم .d.ts منتشر کنیم.", "این درس بخشی از «32. Declaration Files and Type Definitions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Global Declarations\ndeclare const API_KEY: string;\ndeclare var version: number;\nconst label = \"ambient globals\";\nconsole.log(label);",
        "ambient globals",
        "برای هر API عمومی نوع دقیق بنویس و از declare any برای پنهان‌کردن ناشناخته‌ها استفاده نکن. (تمرین «Global Declarations» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(665,
        "Module Declarations",
        "Module Declarations: فایل‌های اعلان .d.ts نوع‌های کد جاوااسکریپت یا کتابخانه‌های بیرونی را بدون تولید کد اجرایی توصیف می‌کنند.",
        ["Module Declarations: اعلان‌های ambient با declare، module و global نوع‌های سراسری و ماژول‌های بدون نوع را تعریف می‌کنند و declaration merging شکل‌ها را گسترش می‌دهد.", "Module Declarations: DefinitelyTyped و بسته‌های @types تعریف‌های آماده را فراهم می‌کنند؛ برای کتابخانهٔ خودمان هم می‌توانیم .d.ts منتشر کنیم.", "این درس بخشی از «32. Declaration Files and Type Definitions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Module Declarations\ndeclare module \"my-library\" {\n  export function run(value: string): string;\n}\nconsole.log(\"my-library declared\");",
        "my-library declared",
        "برای هر API عمومی نوع دقیق بنویس و از declare any برای پنهان‌کردن ناشناخته‌ها استفاده نکن. (تمرین «Module Declarations» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(666,
        "Module Declaration Templates",
        "Module Declaration Templates: فایل‌های اعلان .d.ts نوع‌های کد جاوااسکریپت یا کتابخانه‌های بیرونی را بدون تولید کد اجرایی توصیف می‌کنند.",
        ["Module Declaration Templates: اعلان‌های ambient با declare، module و global نوع‌های سراسری و ماژول‌های بدون نوع را تعریف می‌کنند و declaration merging شکل‌ها را گسترش می‌دهد.", "Module Declaration Templates: DefinitelyTyped و بسته‌های @types تعریف‌های آماده را فراهم می‌کنند؛ برای کتابخانهٔ خودمان هم می‌توانیم .d.ts منتشر کنیم.", "این درس بخشی از «32. Declaration Files and Type Definitions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Module Declaration Templates\ndeclare module \"my-library\" {\n  export function run(value: string): string;\n}\nconsole.log(\"my-library declared\");",
        "my-library declared",
        "برای هر API عمومی نوع دقیق بنویس و از declare any برای پنهان‌کردن ناشناخته‌ها استفاده نکن. (تمرین «Module Declaration Templates» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(667,
        "Global-Modifying Modules",
        "Global-Modifying Modules: فایل‌های اعلان .d.ts نوع‌های کد جاوااسکریپت یا کتابخانه‌های بیرونی را بدون تولید کد اجرایی توصیف می‌کنند.",
        ["Global-Modifying Modules: اعلان‌های ambient با declare، module و global نوع‌های سراسری و ماژول‌های بدون نوع را تعریف می‌کنند و declaration merging شکل‌ها را گسترش می‌دهد.", "Global-Modifying Modules: DefinitelyTyped و بسته‌های @types تعریف‌های آماده را فراهم می‌کنند؛ برای کتابخانهٔ خودمان هم می‌توانیم .d.ts منتشر کنیم.", "این درس بخشی از «32. Declaration Files and Type Definitions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Global-Modifying Modules\ndeclare global {\n  interface Window { appReady: boolean; }\n}\nexport {};\nconsole.log(\"global augmented\");",
        "global augmented",
        "برای هر API عمومی نوع دقیق بنویس و از declare any برای پنهان‌کردن ناشناخته‌ها استفاده نکن. (تمرین «Global-Modifying Modules» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(668,
        "Declaring Classes",
        "Declaring Classes: فایل‌های اعلان .d.ts نوع‌های کد جاوااسکریپت یا کتابخانه‌های بیرونی را بدون تولید کد اجرایی توصیف می‌کنند.",
        ["Declaring Classes: اعلان‌های ambient با declare، module و global نوع‌های سراسری و ماژول‌های بدون نوع را تعریف می‌کنند و declaration merging شکل‌ها را گسترش می‌دهد.", "Declaring Classes: DefinitelyTyped و بسته‌های @types تعریف‌های آماده را فراهم می‌کنند؛ برای کتابخانهٔ خودمان هم می‌توانیم .d.ts منتشر کنیم.", "این درس بخشی از «32. Declaration Files and Type Definitions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Declaring Classes\ndeclare class Logger {\n  log(message: string): void;\n}\ndeclare function createLogger(): Logger;\nconsole.log(\"Logger and createLogger declared\");",
        "Logger and createLogger declared",
        "برای هر API عمومی نوع دقیق بنویس و از declare any برای پنهان‌کردن ناشناخته‌ها استفاده نکن. (تمرین «Declaring Classes» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(669,
        "Declaring Functions",
        "Declaring Functions: فایل‌های اعلان .d.ts نوع‌های کد جاوااسکریپت یا کتابخانه‌های بیرونی را بدون تولید کد اجرایی توصیف می‌کنند.",
        ["Declaring Functions: اعلان‌های ambient با declare، module و global نوع‌های سراسری و ماژول‌های بدون نوع را تعریف می‌کنند و declaration merging شکل‌ها را گسترش می‌دهد.", "Declaring Functions: DefinitelyTyped و بسته‌های @types تعریف‌های آماده را فراهم می‌کنند؛ برای کتابخانهٔ خودمان هم می‌توانیم .d.ts منتشر کنیم.", "این درس بخشی از «32. Declaration Files and Type Definitions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Declaring Functions\ndeclare class Logger {\n  log(message: string): void;\n}\ndeclare function createLogger(): Logger;\nconsole.log(\"Logger and createLogger declared\");",
        "Logger and createLogger declared",
        "برای هر API عمومی نوع دقیق بنویس و از declare any برای پنهان‌کردن ناشناخته‌ها استفاده نکن. (تمرین «Declaring Functions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(670,
        "Declaring Variables",
        "Declaring Variables: فایل‌های اعلان .d.ts نوع‌های کد جاوااسکریپت یا کتابخانه‌های بیرونی را بدون تولید کد اجرایی توصیف می‌کنند.",
        ["Declaring Variables: اعلان‌های ambient با declare، module و global نوع‌های سراسری و ماژول‌های بدون نوع را تعریف می‌کنند و declaration merging شکل‌ها را گسترش می‌دهد.", "Declaring Variables: DefinitelyTyped و بسته‌های @types تعریف‌های آماده را فراهم می‌کنند؛ برای کتابخانهٔ خودمان هم می‌توانیم .d.ts منتشر کنیم.", "این درس بخشی از «32. Declaration Files and Type Definitions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Declaring Variables\ndeclare const API_KEY: string;\ndeclare var version: number;\nconst label = \"ambient globals\";\nconsole.log(label);",
        "ambient globals",
        "برای هر API عمومی نوع دقیق بنویس و از declare any برای پنهان‌کردن ناشناخته‌ها استفاده نکن. (تمرین «Declaring Variables» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(671,
        "Declaring Namespaces",
        "Declaring Namespaces: فایل‌های اعلان .d.ts نوع‌های کد جاوااسکریپت یا کتابخانه‌های بیرونی را بدون تولید کد اجرایی توصیف می‌کنند.",
        ["Declaring Namespaces: اعلان‌های ambient با declare، module و global نوع‌های سراسری و ماژول‌های بدون نوع را تعریف می‌کنند و declaration merging شکل‌ها را گسترش می‌دهد.", "Declaring Namespaces: DefinitelyTyped و بسته‌های @types تعریف‌های آماده را فراهم می‌کنند؛ برای کتابخانهٔ خودمان هم می‌توانیم .d.ts منتشر کنیم.", "این درس بخشی از «32. Declaration Files and Type Definitions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Declaring Namespaces\ndeclare namespace App {\n  interface User { name: string; }\n  type Id = string;\n}\ninterface User { name: string; }\ninterface User { age: number; }\nconst user: User = { name: \"Ali\", age: 20 };\nconsole.log(user.name, user.age);",
        "Ali 20",
        "برای هر API عمومی نوع دقیق بنویس و از declare any برای پنهان‌کردن ناشناخته‌ها استفاده نکن. (تمرین «Declaring Namespaces» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(672,
        "Declaring Interfaces",
        "Declaring Interfaces: فایل‌های اعلان .d.ts نوع‌های کد جاوااسکریپت یا کتابخانه‌های بیرونی را بدون تولید کد اجرایی توصیف می‌کنند.",
        ["Declaring Interfaces: اعلان‌های ambient با declare، module و global نوع‌های سراسری و ماژول‌های بدون نوع را تعریف می‌کنند و declaration merging شکل‌ها را گسترش می‌دهد.", "Declaring Interfaces: DefinitelyTyped و بسته‌های @types تعریف‌های آماده را فراهم می‌کنند؛ برای کتابخانهٔ خودمان هم می‌توانیم .d.ts منتشر کنیم.", "این درس بخشی از «32. Declaration Files and Type Definitions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Declaring Interfaces\ndeclare namespace App {\n  interface User { name: string; }\n  type Id = string;\n}\ninterface User { name: string; }\ninterface User { age: number; }\nconst user: User = { name: \"Ali\", age: 20 };\nconsole.log(user.name, user.age);",
        "Ali 20",
        "برای هر API عمومی نوع دقیق بنویس و از declare any برای پنهان‌کردن ناشناخته‌ها استفاده نکن. (تمرین «Declaring Interfaces» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(673,
        "Declaring Types",
        "Declaring Types: فایل‌های اعلان .d.ts نوع‌های کد جاوااسکریپت یا کتابخانه‌های بیرونی را بدون تولید کد اجرایی توصیف می‌کنند.",
        ["Declaring Types: اعلان‌های ambient با declare، module و global نوع‌های سراسری و ماژول‌های بدون نوع را تعریف می‌کنند و declaration merging شکل‌ها را گسترش می‌دهد.", "Declaring Types: DefinitelyTyped و بسته‌های @types تعریف‌های آماده را فراهم می‌کنند؛ برای کتابخانهٔ خودمان هم می‌توانیم .d.ts منتشر کنیم.", "این درس بخشی از «32. Declaration Files and Type Definitions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Declaring Types\ndeclare namespace App {\n  interface User { name: string; }\n  type Id = string;\n}\ninterface User { name: string; }\ninterface User { age: number; }\nconst user: User = { name: \"Ali\", age: 20 };\nconsole.log(user.name, user.age);",
        "Ali 20",
        "برای هر API عمومی نوع دقیق بنویس و از declare any برای پنهان‌کردن ناشناخته‌ها استفاده نکن. (تمرین «Declaring Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(674,
        "Declaration Merging",
        "Declaration Merging: فایل‌های اعلان .d.ts نوع‌های کد جاوااسکریپت یا کتابخانه‌های بیرونی را بدون تولید کد اجرایی توصیف می‌کنند.",
        ["Declaration Merging: اعلان‌های ambient با declare، module و global نوع‌های سراسری و ماژول‌های بدون نوع را تعریف می‌کنند و declaration merging شکل‌ها را گسترش می‌دهد.", "Declaration Merging: DefinitelyTyped و بسته‌های @types تعریف‌های آماده را فراهم می‌کنند؛ برای کتابخانهٔ خودمان هم می‌توانیم .d.ts منتشر کنیم.", "این درس بخشی از «32. Declaration Files and Type Definitions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Declaration Merging\ndeclare namespace App {\n  interface User { name: string; }\n  type Id = string;\n}\ninterface User { name: string; }\ninterface User { age: number; }\nconst user: User = { name: \"Ali\", age: 20 };\nconsole.log(user.name, user.age);",
        "Ali 20",
        "برای هر API عمومی نوع دقیق بنویس و از declare any برای پنهان‌کردن ناشناخته‌ها استفاده نکن. (تمرین «Declaration Merging» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(675,
        "Module Augmentation",
        "Module Augmentation: فایل‌های اعلان .d.ts نوع‌های کد جاوااسکریپت یا کتابخانه‌های بیرونی را بدون تولید کد اجرایی توصیف می‌کنند.",
        ["Module Augmentation: اعلان‌های ambient با declare، module و global نوع‌های سراسری و ماژول‌های بدون نوع را تعریف می‌کنند و declaration merging شکل‌ها را گسترش می‌دهد.", "Module Augmentation: DefinitelyTyped و بسته‌های @types تعریف‌های آماده را فراهم می‌کنند؛ برای کتابخانهٔ خودمان هم می‌توانیم .d.ts منتشر کنیم.", "این درس بخشی از «32. Declaration Files and Type Definitions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Module Augmentation\n// augment.ts\nexport {};\ndeclare module \"express\" {\n  interface Request { userId?: string; }\n}\nconsole.log(\"module augmentation ready\");",
        "module augmentation ready",
        "برای هر API عمومی نوع دقیق بنویس و از declare any برای پنهان‌کردن ناشناخته‌ها استفاده نکن. (تمرین «Module Augmentation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(676,
        "Global Augmentation",
        "Global Augmentation: فایل‌های اعلان .d.ts نوع‌های کد جاوااسکریپت یا کتابخانه‌های بیرونی را بدون تولید کد اجرایی توصیف می‌کنند.",
        ["Global Augmentation: اعلان‌های ambient با declare، module و global نوع‌های سراسری و ماژول‌های بدون نوع را تعریف می‌کنند و declaration merging شکل‌ها را گسترش می‌دهد.", "Global Augmentation: DefinitelyTyped و بسته‌های @types تعریف‌های آماده را فراهم می‌کنند؛ برای کتابخانهٔ خودمان هم می‌توانیم .d.ts منتشر کنیم.", "این درس بخشی از «32. Declaration Files and Type Definitions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Global Augmentation\ndeclare global {\n  interface Window { appReady: boolean; }\n}\nexport {};\nconsole.log(\"global augmented\");",
        "global augmented",
        "برای هر API عمومی نوع دقیق بنویس و از declare any برای پنهان‌کردن ناشناخته‌ها استفاده نکن. (تمرین «Global Augmentation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(677,
        "Triple-Slash Reference Directives",
        "Triple-Slash Reference Directives: فایل‌های اعلان .d.ts نوع‌های کد جاوااسکریپت یا کتابخانه‌های بیرونی را بدون تولید کد اجرایی توصیف می‌کنند.",
        ["Triple-Slash Reference Directives: اعلان‌های ambient با declare، module و global نوع‌های سراسری و ماژول‌های بدون نوع را تعریف می‌کنند و declaration merging شکل‌ها را گسترش می‌دهد.", "Triple-Slash Reference Directives: DefinitelyTyped و بسته‌های @types تعریف‌های آماده را فراهم می‌کنند؛ برای کتابخانهٔ خودمان هم می‌توانیم .d.ts منتشر کنیم.", "این درس بخشی از «32. Declaration Files and Type Definitions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Triple-Slash Reference Directives\n/// <reference types=\"node\" />\nconsole.log(\"reference directive processed\");",
        "reference directive processed",
        "برای هر API عمومی نوع دقیق بنویس و از declare any برای پنهان‌کردن ناشناخته‌ها استفاده نکن. (تمرین «Triple-Slash Reference Directives» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(678,
        "Type Definition Packages",
        "Type Definition Packages: فایل‌های اعلان .d.ts نوع‌های کد جاوااسکریپت یا کتابخانه‌های بیرونی را بدون تولید کد اجرایی توصیف می‌کنند.",
        ["Type Definition Packages: اعلان‌های ambient با declare، module و global نوع‌های سراسری و ماژول‌های بدون نوع را تعریف می‌کنند و declaration merging شکل‌ها را گسترش می‌دهد.", "Type Definition Packages: DefinitelyTyped و بسته‌های @types تعریف‌های آماده را فراهم می‌کنند؛ برای کتابخانهٔ خودمان هم می‌توانیم .d.ts منتشر کنیم.", "این درس بخشی از «32. Declaration Files and Type Definitions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Definition Packages\n// npm install --save-dev @types/node\nimport type { Buffer } from \"node:buffer\";\nconst label: string = \"Buffer\";\nconsole.log(label);",
        "Buffer",
        "برای هر API عمومی نوع دقیق بنویس و از declare any برای پنهان‌کردن ناشناخته‌ها استفاده نکن. (تمرین «Type Definition Packages» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(679,
        "DefinitelyTyped",
        "DefinitelyTyped: فایل‌های اعلان .d.ts نوع‌های کد جاوااسکریپت یا کتابخانه‌های بیرونی را بدون تولید کد اجرایی توصیف می‌کنند.",
        ["DefinitelyTyped: اعلان‌های ambient با declare، module و global نوع‌های سراسری و ماژول‌های بدون نوع را تعریف می‌کنند و declaration merging شکل‌ها را گسترش می‌دهد.", "DefinitelyTyped: DefinitelyTyped و بسته‌های @types تعریف‌های آماده را فراهم می‌کنند؛ برای کتابخانهٔ خودمان هم می‌توانیم .d.ts منتشر کنیم.", "این درس بخشی از «32. Declaration Files and Type Definitions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// DefinitelyTyped\n// npm install --save-dev @types/node\nimport type { Buffer } from \"node:buffer\";\nconst label: string = \"Buffer\";\nconsole.log(label);",
        "Buffer",
        "برای هر API عمومی نوع دقیق بنویس و از declare any برای پنهان‌کردن ناشناخته‌ها استفاده نکن. (تمرین «DefinitelyTyped» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(680,
        "@types Packages",
        "@types Packages: فایل‌های اعلان .d.ts نوع‌های کد جاوااسکریپت یا کتابخانه‌های بیرونی را بدون تولید کد اجرایی توصیف می‌کنند.",
        ["@types Packages: اعلان‌های ambient با declare، module و global نوع‌های سراسری و ماژول‌های بدون نوع را تعریف می‌کنند و declaration merging شکل‌ها را گسترش می‌دهد.", "@types Packages: DefinitelyTyped و بسته‌های @types تعریف‌های آماده را فراهم می‌کنند؛ برای کتابخانهٔ خودمان هم می‌توانیم .d.ts منتشر کنیم.", "این درس بخشی از «32. Declaration Files and Type Definitions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// @types Packages\n// npm install --save-dev @types/node\nimport type { Buffer } from \"node:buffer\";\nconst label: string = \"Buffer\";\nconsole.log(label);",
        "Buffer",
        "برای هر API عمومی نوع دقیق بنویس و از declare any برای پنهان‌کردن ناشناخته‌ها استفاده نکن. (تمرین «@types Packages» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(681,
        "Publishing Type Definitions",
        "Publishing Type Definitions: فایل‌های اعلان .d.ts نوع‌های کد جاوااسکریپت یا کتابخانه‌های بیرونی را بدون تولید کد اجرایی توصیف می‌کنند.",
        ["Publishing Type Definitions: اعلان‌های ambient با declare، module و global نوع‌های سراسری و ماژول‌های بدون نوع را تعریف می‌کنند و declaration merging شکل‌ها را گسترش می‌دهد.", "Publishing Type Definitions: DefinitelyTyped و بسته‌های @types تعریف‌های آماده را فراهم می‌کنند؛ برای کتابخانهٔ خودمان هم می‌توانیم .d.ts منتشر کنیم.", "این درس بخشی از «32. Declaration Files and Type Definitions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Publishing Type Definitions\n// package.json: { \"types\": \"dist/index.d.ts\" }\nconst packageTypes = \"dist/index.d.ts\";\nconsole.log(packageTypes);",
        "dist/index.d.ts",
        "برای هر API عمومی نوع دقیق بنویس و از declare any برای پنهان‌کردن ناشناخته‌ها استفاده نکن. (تمرین «Publishing Type Definitions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(682,
        "Consuming Type Definitions",
        "Consuming Type Definitions: فایل‌های اعلان .d.ts نوع‌های کد جاوااسکریپت یا کتابخانه‌های بیرونی را بدون تولید کد اجرایی توصیف می‌کنند.",
        ["Consuming Type Definitions: اعلان‌های ambient با declare، module و global نوع‌های سراسری و ماژول‌های بدون نوع را تعریف می‌کنند و declaration merging شکل‌ها را گسترش می‌دهد.", "Consuming Type Definitions: DefinitelyTyped و بسته‌های @types تعریف‌های آماده را فراهم می‌کنند؛ برای کتابخانهٔ خودمان هم می‌توانیم .d.ts منتشر کنیم.", "این درس بخشی از «32. Declaration Files and Type Definitions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Consuming Type Definitions\n// package.json: { \"types\": \"dist/index.d.ts\" }\nconst packageTypes = \"dist/index.d.ts\";\nconsole.log(packageTypes);",
        "dist/index.d.ts",
        "برای هر API عمومی نوع دقیق بنویس و از declare any برای پنهان‌کردن ناشناخته‌ها استفاده نکن. (تمرین «Consuming Type Definitions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(683,
        "Declaration File Best Practices",
        "Declaration File Best Practices: فایل‌های اعلان .d.ts نوع‌های کد جاوااسکریپت یا کتابخانه‌های بیرونی را بدون تولید کد اجرایی توصیف می‌کنند.",
        ["Declaration File Best Practices: اعلان‌های ambient با declare، module و global نوع‌های سراسری و ماژول‌های بدون نوع را تعریف می‌کنند و declaration merging شکل‌ها را گسترش می‌دهد.", "Declaration File Best Practices: DefinitelyTyped و بسته‌های @types تعریف‌های آماده را فراهم می‌کنند؛ برای کتابخانهٔ خودمان هم می‌توانیم .d.ts منتشر کنیم.", "این درس بخشی از «32. Declaration Files and Type Definitions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Declaration File Best Practices\n// package.json: { \"types\": \"dist/index.d.ts\" }\nconst packageTypes = \"dist/index.d.ts\";\nconsole.log(packageTypes);",
        "dist/index.d.ts",
        "برای هر API عمومی نوع دقیق بنویس و از declare any برای پنهان‌کردن ناشناخته‌ها استفاده نکن. (تمرین «Declaration File Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
