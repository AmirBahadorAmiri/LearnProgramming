(function () {
    const add = typescriptGroup("27. Modules and Namespaces");

    add(534,
        "Introduction to Modules",
        "Introduction to Modules: ماژول‌ها کد را به فایل‌های مستقل با دامنهٔ خصوصی تقسیم می‌کنند و export/import قرارداد بین آن‌ها را تعیین می‌کند.",
        ["Introduction to Modules: export نام‌دار، default export، re-export، type-only export و namespace import شکل‌های مختلف به اشتراک‌گذاری کد هستند.", "Introduction to Modules: Import type، dynamic import، import attribute و namespaceها سناریوهای پیشرفتهٔ بارگذاری را پوشش می‌دهند و module resolution مسیرها را حل می‌کند.", "این درس بخشی از «27. Modules and Namespaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Introduction to Modules\n// math.ts\nexport function add(a: number, b: number): number { return a + b; }\n// app.ts\nimport { add } from \"./math\";\nconsole.log(add(2, 3));",
        "5",
        "برای کد جدید از ESM و named export استفاده کن و typeها را با import type جدا نگه دار. (تمرین «Introduction to Modules» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(535,
        "Module Scope",
        "Module Scope: ماژول‌ها کد را به فایل‌های مستقل با دامنهٔ خصوصی تقسیم می‌کنند و export/import قرارداد بین آن‌ها را تعیین می‌کند.",
        ["Module Scope: export نام‌دار، default export، re-export، type-only export و namespace import شکل‌های مختلف به اشتراک‌گذاری کد هستند.", "Module Scope: Import type، dynamic import، import attribute و namespaceها سناریوهای پیشرفتهٔ بارگذاری را پوشش می‌دهند و module resolution مسیرها را حل می‌کند.", "این درس بخشی از «27. Modules and Namespaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Module Scope\n// math.ts\nexport function add(a: number, b: number): number { return a + b; }\n// app.ts\nimport { add } from \"./math\";\nconsole.log(add(2, 3));",
        "5",
        "برای کد جدید از ESM و named export استفاده کن و typeها را با import type جدا نگه دار. (تمرین «Module Scope» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(536,
        "Export",
        "Export: ماژول‌ها کد را به فایل‌های مستقل با دامنهٔ خصوصی تقسیم می‌کنند و export/import قرارداد بین آن‌ها را تعیین می‌کند.",
        ["Export: export نام‌دار، default export، re-export، type-only export و namespace import شکل‌های مختلف به اشتراک‌گذاری کد هستند.", "Export: Import type، dynamic import، import attribute و namespaceها سناریوهای پیشرفتهٔ بارگذاری را پوشش می‌دهند و module resolution مسیرها را حل می‌کند.", "این درس بخشی از «27. Modules and Namespaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Export\n// math.ts\nexport function add(a: number, b: number): number { return a + b; }\n// app.ts\nimport { add } from \"./math\";\nconsole.log(add(2, 3));",
        "5",
        "برای کد جدید از ESM و named export استفاده کن و typeها را با import type جدا نگه دار. (تمرین «Export» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(537,
        "Named Exports",
        "Named Exports: ماژول‌ها کد را به فایل‌های مستقل با دامنهٔ خصوصی تقسیم می‌کنند و export/import قرارداد بین آن‌ها را تعیین می‌کند.",
        ["Named Exports: export نام‌دار، default export، re-export، type-only export و namespace import شکل‌های مختلف به اشتراک‌گذاری کد هستند.", "Named Exports: Import type، dynamic import، import attribute و namespaceها سناریوهای پیشرفتهٔ بارگذاری را پوشش می‌دهند و module resolution مسیرها را حل می‌کند.", "این درس بخشی از «27. Modules and Namespaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Named Exports\n// math.ts\nexport function add(a: number, b: number): number { return a + b; }\n// app.ts\nimport { add } from \"./math\";\nconsole.log(add(2, 3));",
        "5",
        "برای کد جدید از ESM و named export استفاده کن و typeها را با import type جدا نگه دار. (تمرین «Named Exports» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(538,
        "Default Exports",
        "Default Exports: ماژول‌ها کد را به فایل‌های مستقل با دامنهٔ خصوصی تقسیم می‌کنند و export/import قرارداد بین آن‌ها را تعیین می‌کند.",
        ["Default Exports: export نام‌دار، default export، re-export، type-only export و namespace import شکل‌های مختلف به اشتراک‌گذاری کد هستند.", "Default Exports: Import type، dynamic import، import attribute و namespaceها سناریوهای پیشرفتهٔ بارگذاری را پوشش می‌دهند و module resolution مسیرها را حل می‌کند.", "این درس بخشی از «27. Modules and Namespaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Default Exports\n// logger.ts\nexport default function log(message: string): void { console.log(message); }\n// app.ts\nimport log from \"./logger\";\nlog(\"ready\");",
        "ready",
        "برای کد جدید از ESM و named export استفاده کن و typeها را با import type جدا نگه دار. (تمرین «Default Exports» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(539,
        "Export Declarations",
        "Export Declarations: ماژول‌ها کد را به فایل‌های مستقل با دامنهٔ خصوصی تقسیم می‌کنند و export/import قرارداد بین آن‌ها را تعیین می‌کند.",
        ["Export Declarations: export نام‌دار، default export، re-export، type-only export و namespace import شکل‌های مختلف به اشتراک‌گذاری کد هستند.", "Export Declarations: Import type، dynamic import، import attribute و namespaceها سناریوهای پیشرفتهٔ بارگذاری را پوشش می‌دهند و module resolution مسیرها را حل می‌کند.", "این درس بخشی از «27. Modules and Namespaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Export Declarations\nexport const version = 5;\nexport type Id = string;\nconsole.log(\"exports declared\", version);",
        "exports declared 5",
        "برای کد جدید از ESM و named export استفاده کن و typeها را با import type جدا نگه دار. (تمرین «Export Declarations» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(540,
        "Re-Exports",
        "Re-Exports: ماژول‌ها کد را به فایل‌های مستقل با دامنهٔ خصوصی تقسیم می‌کنند و export/import قرارداد بین آن‌ها را تعیین می‌کند.",
        ["Re-Exports: export نام‌دار، default export، re-export، type-only export و namespace import شکل‌های مختلف به اشتراک‌گذاری کد هستند.", "Re-Exports: Import type، dynamic import، import attribute و namespaceها سناریوهای پیشرفتهٔ بارگذاری را پوشش می‌دهند و module resolution مسیرها را حل می‌کند.", "این درس بخشی از «27. Modules and Namespaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Re-Exports\n// index.ts\nexport { add } from \"./math\";\nconsole.log(\"add re-exported\");",
        "add re-exported",
        "برای کد جدید از ESM و named export استفاده کن و typeها را با import type جدا نگه دار. (تمرین «Re-Exports» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(541,
        "Import",
        "Import: ماژول‌ها کد را به فایل‌های مستقل با دامنهٔ خصوصی تقسیم می‌کنند و export/import قرارداد بین آن‌ها را تعیین می‌کند.",
        ["Import: export نام‌دار، default export، re-export، type-only export و namespace import شکل‌های مختلف به اشتراک‌گذاری کد هستند.", "Import: Import type، dynamic import، import attribute و namespaceها سناریوهای پیشرفتهٔ بارگذاری را پوشش می‌دهند و module resolution مسیرها را حل می‌کند.", "این درس بخشی از «27. Modules and Namespaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Import\n// math.ts\nexport function add(a: number, b: number): number { return a + b; }\n// app.ts\nimport { add } from \"./math\";\nconsole.log(add(2, 3));",
        "5",
        "برای کد جدید از ESM و named export استفاده کن و typeها را با import type جدا نگه دار. (تمرین «Import» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(542,
        "Named Imports",
        "Named Imports: ماژول‌ها کد را به فایل‌های مستقل با دامنهٔ خصوصی تقسیم می‌کنند و export/import قرارداد بین آن‌ها را تعیین می‌کند.",
        ["Named Imports: export نام‌دار، default export، re-export، type-only export و namespace import شکل‌های مختلف به اشتراک‌گذاری کد هستند.", "Named Imports: Import type، dynamic import، import attribute و namespaceها سناریوهای پیشرفتهٔ بارگذاری را پوشش می‌دهند و module resolution مسیرها را حل می‌کند.", "این درس بخشی از «27. Modules and Namespaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Named Imports\n// math.ts\nexport function add(a: number, b: number): number { return a + b; }\n// app.ts\nimport { add } from \"./math\";\nconsole.log(add(2, 3));",
        "5",
        "برای کد جدید از ESM و named export استفاده کن و typeها را با import type جدا نگه دار. (تمرین «Named Imports» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(543,
        "Default Imports",
        "Default Imports: ماژول‌ها کد را به فایل‌های مستقل با دامنهٔ خصوصی تقسیم می‌کنند و export/import قرارداد بین آن‌ها را تعیین می‌کند.",
        ["Default Imports: export نام‌دار، default export، re-export، type-only export و namespace import شکل‌های مختلف به اشتراک‌گذاری کد هستند.", "Default Imports: Import type، dynamic import، import attribute و namespaceها سناریوهای پیشرفتهٔ بارگذاری را پوشش می‌دهند و module resolution مسیرها را حل می‌کند.", "این درس بخشی از «27. Modules and Namespaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Default Imports\n// logger.ts\nexport default function log(message: string): void { console.log(message); }\n// app.ts\nimport log from \"./logger\";\nlog(\"ready\");",
        "ready",
        "برای کد جدید از ESM و named export استفاده کن و typeها را با import type جدا نگه دار. (تمرین «Default Imports» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(544,
        "Namespace Imports",
        "Namespace Imports: ماژول‌ها کد را به فایل‌های مستقل با دامنهٔ خصوصی تقسیم می‌کنند و export/import قرارداد بین آن‌ها را تعیین می‌کند.",
        ["Namespace Imports: export نام‌دار، default export، re-export، type-only export و namespace import شکل‌های مختلف به اشتراک‌گذاری کد هستند.", "Namespace Imports: Import type، dynamic import، import attribute و namespaceها سناریوهای پیشرفتهٔ بارگذاری را پوشش می‌دهند و module resolution مسیرها را حل می‌کند.", "این درس بخشی از «27. Modules and Namespaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Namespace Imports\n// app.ts\nimport * as math from \"./math\";\nconsole.log(math.add(2, 3));",
        "5",
        "برای کد جدید از ESM و named export استفاده کن و typeها را با import type جدا نگه دار. (تمرین «Namespace Imports» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(545,
        "Side-Effect Imports",
        "Side-Effect Imports: ماژول‌ها کد را به فایل‌های مستقل با دامنهٔ خصوصی تقسیم می‌کنند و export/import قرارداد بین آن‌ها را تعیین می‌کند.",
        ["Side-Effect Imports: export نام‌دار، default export، re-export، type-only export و namespace import شکل‌های مختلف به اشتراک‌گذاری کد هستند.", "Side-Effect Imports: Import type، dynamic import، import attribute و namespaceها سناریوهای پیشرفتهٔ بارگذاری را پوشش می‌دهند و module resolution مسیرها را حل می‌کند.", "این درس بخشی از «27. Modules and Namespaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Side-Effect Imports\nimport \"./setup\";\nconsole.log(\"app started\");",
        "app started",
        "برای کد جدید از ESM و named export استفاده کن و typeها را با import type جدا نگه دار. (تمرین «Side-Effect Imports» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(546,
        "Type-Only Imports",
        "Type-Only Imports: ماژول‌ها کد را به فایل‌های مستقل با دامنهٔ خصوصی تقسیم می‌کنند و export/import قرارداد بین آن‌ها را تعیین می‌کند.",
        ["Type-Only Imports: export نام‌دار، default export، re-export، type-only export و namespace import شکل‌های مختلف به اشتراک‌گذاری کد هستند.", "Type-Only Imports: Import type، dynamic import، import attribute و namespaceها سناریوهای پیشرفتهٔ بارگذاری را پوشش می‌دهند و module resolution مسیرها را حل می‌کند.", "این درس بخشی از «27. Modules and Namespaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type-Only Imports\n// types.ts\nexport interface User { name: string; }\n// app.ts\nimport type { User } from \"./types\";\nconst user: User = { name: \"Ali\" };\nconsole.log(user.name);",
        "Ali",
        "برای کد جدید از ESM و named export استفاده کن و typeها را با import type جدا نگه دار. (تمرین «Type-Only Imports» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(547,
        "Type-Only Exports",
        "Type-Only Exports: ماژول‌ها کد را به فایل‌های مستقل با دامنهٔ خصوصی تقسیم می‌کنند و export/import قرارداد بین آن‌ها را تعیین می‌کند.",
        ["Type-Only Exports: export نام‌دار، default export، re-export، type-only export و namespace import شکل‌های مختلف به اشتراک‌گذاری کد هستند.", "Type-Only Exports: Import type، dynamic import، import attribute و namespaceها سناریوهای پیشرفتهٔ بارگذاری را پوشش می‌دهند و module resolution مسیرها را حل می‌کند.", "این درس بخشی از «27. Modules and Namespaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type-Only Exports\n// types.ts\nexport interface User { name: string; }\n// app.ts\nimport type { User } from \"./types\";\nconst user: User = { name: \"Ali\" };\nconsole.log(user.name);",
        "Ali",
        "برای کد جدید از ESM و named export استفاده کن و typeها را با import type جدا نگه دار. (تمرین «Type-Only Exports» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(548,
        "Dynamic Imports",
        "Dynamic Imports: ماژول‌ها کد را به فایل‌های مستقل با دامنهٔ خصوصی تقسیم می‌کنند و export/import قرارداد بین آن‌ها را تعیین می‌کند.",
        ["Dynamic Imports: export نام‌دار، default export، re-export، type-only export و namespace import شکل‌های مختلف به اشتراک‌گذاری کد هستند.", "Dynamic Imports: Import type، dynamic import، import attribute و namespaceها سناریوهای پیشرفتهٔ بارگذاری را پوشش می‌دهند و module resolution مسیرها را حل می‌کند.", "این درس بخشی از «27. Modules and Namespaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Dynamic Imports\nasync function load(): Promise<void> {\n  const module = await import(\"./math\");\n  console.log(typeof module.add);\n}\nload();",
        "function",
        "برای کد جدید از ESM و named export استفاده کن و typeها را با import type جدا نگه دار. (تمرین «Dynamic Imports» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(549,
        "Import Types",
        "Import Types: ماژول‌ها کد را به فایل‌های مستقل با دامنهٔ خصوصی تقسیم می‌کنند و export/import قرارداد بین آن‌ها را تعیین می‌کند.",
        ["Import Types: export نام‌دار، default export، re-export، type-only export و namespace import شکل‌های مختلف به اشتراک‌گذاری کد هستند.", "Import Types: Import type، dynamic import، import attribute و namespaceها سناریوهای پیشرفتهٔ بارگذاری را پوشش می‌دهند و module resolution مسیرها را حل می‌کند.", "این درس بخشی از «27. Modules and Namespaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Import Types\ntype User = import(\"./types\").User;\nconst user: User = { name: \"Ali\" };\nconsole.log(user.name);",
        "Ali",
        "برای کد جدید از ESM و named export استفاده کن و typeها را با import type جدا نگه دار. (تمرین «Import Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(550,
        "Import Assertions and Attributes",
        "Import Assertions and Attributes: ماژول‌ها کد را به فایل‌های مستقل با دامنهٔ خصوصی تقسیم می‌کنند و export/import قرارداد بین آن‌ها را تعیین می‌کند.",
        ["Import Assertions and Attributes: export نام‌دار، default export، re-export، type-only export و namespace import شکل‌های مختلف به اشتراک‌گذاری کد هستند.", "Import Assertions and Attributes: Import type، dynamic import، import attribute و namespaceها سناریوهای پیشرفتهٔ بارگذاری را پوشش می‌دهند و module resolution مسیرها را حل می‌کند.", "این درس بخشی از «27. Modules and Namespaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Import Assertions and Attributes\n// app.ts\nimport data from \"./data.json\" with { type: \"json\" };\nconsole.log(data.name);",
        "TypeScript",
        "برای کد جدید از ESM و named export استفاده کن و typeها را با import type جدا نگه دار. (تمرین «Import Assertions and Attributes» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(551,
        "Module Resolution",
        "Module Resolution: ماژول‌ها کد را به فایل‌های مستقل با دامنهٔ خصوصی تقسیم می‌کنند و export/import قرارداد بین آن‌ها را تعیین می‌کند.",
        ["Module Resolution: export نام‌دار، default export، re-export، type-only export و namespace import شکل‌های مختلف به اشتراک‌گذاری کد هستند.", "Module Resolution: Import type، dynamic import، import attribute و namespaceها سناریوهای پیشرفتهٔ بارگذاری را پوشش می‌دهند و module resolution مسیرها را حل می‌کند.", "این درس بخشی از «27. Modules and Namespaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Module Resolution\n// math.ts\nexport function add(a: number, b: number): number { return a + b; }\n// app.ts\nimport { add } from \"./math\";\nconsole.log(add(2, 3));",
        "5",
        "برای کد جدید از ESM و named export استفاده کن و typeها را با import type جدا نگه دار. (تمرین «Module Resolution» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(552,
        "Module Specifiers",
        "Module Specifiers: ماژول‌ها کد را به فایل‌های مستقل با دامنهٔ خصوصی تقسیم می‌کنند و export/import قرارداد بین آن‌ها را تعیین می‌کند.",
        ["Module Specifiers: export نام‌دار، default export، re-export، type-only export و namespace import شکل‌های مختلف به اشتراک‌گذاری کد هستند.", "Module Specifiers: Import type، dynamic import، import attribute و namespaceها سناریوهای پیشرفتهٔ بارگذاری را پوشش می‌دهند و module resolution مسیرها را حل می‌کند.", "این درس بخشی از «27. Modules and Namespaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Module Specifiers\n// math.ts\nexport function add(a: number, b: number): number { return a + b; }\n// app.ts\nimport { add } from \"./math\";\nconsole.log(add(2, 3));",
        "5",
        "برای کد جدید از ESM و named export استفاده کن و typeها را با import type جدا نگه دار. (تمرین «Module Specifiers» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(553,
        "Relative Module Paths",
        "Relative Module Paths: ماژول‌ها کد را به فایل‌های مستقل با دامنهٔ خصوصی تقسیم می‌کنند و export/import قرارداد بین آن‌ها را تعیین می‌کند.",
        ["Relative Module Paths: export نام‌دار، default export، re-export، type-only export و namespace import شکل‌های مختلف به اشتراک‌گذاری کد هستند.", "Relative Module Paths: Import type، dynamic import، import attribute و namespaceها سناریوهای پیشرفتهٔ بارگذاری را پوشش می‌دهند و module resolution مسیرها را حل می‌کند.", "این درس بخشی از «27. Modules and Namespaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Relative Module Paths\n// math.ts\nexport function add(a: number, b: number): number { return a + b; }\n// app.ts\nimport { add } from \"./math\";\nconsole.log(add(2, 3));",
        "5",
        "برای کد جدید از ESM و named export استفاده کن و typeها را با import type جدا نگه دار. (تمرین «Relative Module Paths» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(554,
        "Non-Relative Module Paths",
        "Non-Relative Module Paths: ماژول‌ها کد را به فایل‌های مستقل با دامنهٔ خصوصی تقسیم می‌کنند و export/import قرارداد بین آن‌ها را تعیین می‌کند.",
        ["Non-Relative Module Paths: export نام‌دار، default export، re-export، type-only export و namespace import شکل‌های مختلف به اشتراک‌گذاری کد هستند.", "Non-Relative Module Paths: Import type، dynamic import، import attribute و namespaceها سناریوهای پیشرفتهٔ بارگذاری را پوشش می‌دهند و module resolution مسیرها را حل می‌کند.", "این درس بخشی از «27. Modules and Namespaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Non-Relative Module Paths\n// package import\nimport { readFileSync } from \"node:fs\";\nconsole.log(typeof readFileSync);",
        "function",
        "برای کد جدید از ESM و named export استفاده کن و typeها را با import type جدا نگه دار. (تمرین «Non-Relative Module Paths» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(555,
        "ECMAScript Modules (ESM)",
        "ECMAScript Modules (ESM): ماژول‌ها کد را به فایل‌های مستقل با دامنهٔ خصوصی تقسیم می‌کنند و export/import قرارداد بین آن‌ها را تعیین می‌کند.",
        ["ECMAScript Modules (ESM): export نام‌دار، default export، re-export، type-only export و namespace import شکل‌های مختلف به اشتراک‌گذاری کد هستند.", "ECMAScript Modules (ESM): Import type، dynamic import، import attribute و namespaceها سناریوهای پیشرفتهٔ بارگذاری را پوشش می‌دهند و module resolution مسیرها را حل می‌کند.", "این درس بخشی از «27. Modules and Namespaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// ECMAScript Modules (ESM)\n// math.ts\nexport function add(a: number, b: number): number { return a + b; }\n// app.ts\nimport { add } from \"./math\";\nconsole.log(add(2, 3));",
        "5",
        "برای کد جدید از ESM و named export استفاده کن و typeها را با import type جدا نگه دار. (تمرین «ECMAScript Modules (ESM)» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(556,
        "CommonJS Modules",
        "CommonJS Modules: ماژول‌ها کد را به فایل‌های مستقل با دامنهٔ خصوصی تقسیم می‌کنند و export/import قرارداد بین آن‌ها را تعیین می‌کند.",
        ["CommonJS Modules: export نام‌دار، default export، re-export، type-only export و namespace import شکل‌های مختلف به اشتراک‌گذاری کد هستند.", "CommonJS Modules: Import type، dynamic import، import attribute و namespaceها سناریوهای پیشرفتهٔ بارگذاری را پوشش می‌دهند و module resolution مسیرها را حل می‌کند.", "این درس بخشی از «27. Modules and Namespaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// CommonJS Modules\n// math.ts\nfunction add(a: number, b: number): number { return a + b; }\nexport = add;\n// app.ts\nimport add = require(\"./math\");\nconsole.log(add(2, 3));",
        "5",
        "برای کد جدید از ESM و named export استفاده کن و typeها را با import type جدا نگه دار. (تمرین «CommonJS Modules» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(557,
        "ESM and CommonJS Interoperability",
        "ESM and CommonJS Interoperability: ماژول‌ها کد را به فایل‌های مستقل با دامنهٔ خصوصی تقسیم می‌کنند و export/import قرارداد بین آن‌ها را تعیین می‌کند.",
        ["ESM and CommonJS Interoperability: export نام‌دار، default export، re-export، type-only export و namespace import شکل‌های مختلف به اشتراک‌گذاری کد هستند.", "ESM and CommonJS Interoperability: Import type، dynamic import، import attribute و namespaceها سناریوهای پیشرفتهٔ بارگذاری را پوشش می‌دهند و module resolution مسیرها را حل می‌کند.", "این درس بخشی از «27. Modules and Namespaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// ESM and CommonJS Interoperability\n// package.json: \"type\": \"module\"\nimport fs from \"node:fs\";\nconsole.log(typeof fs.readFileSync);",
        "function",
        "برای کد جدید از ESM و named export استفاده کن و typeها را با import type جدا نگه دار. (تمرین «ESM and CommonJS Interoperability» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(558,
        "Module Detection",
        "Module Detection: ماژول‌ها کد را به فایل‌های مستقل با دامنهٔ خصوصی تقسیم می‌کنند و export/import قرارداد بین آن‌ها را تعیین می‌کند.",
        ["Module Detection: export نام‌دار، default export، re-export، type-only export و namespace import شکل‌های مختلف به اشتراک‌گذاری کد هستند.", "Module Detection: Import type، dynamic import، import attribute و namespaceها سناریوهای پیشرفتهٔ بارگذاری را پوشش می‌دهند و module resolution مسیرها را حل می‌کند.", "این درس بخشی از «27. Modules and Namespaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Module Detection\n// A file with import or export is a module\nexport {};\nconsole.log(\"detected as module\");",
        "detected as module",
        "برای کد جدید از ESM و named export استفاده کن و typeها را با import type جدا نگه دار. (تمرین «Module Detection» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(559,
        "Module Augmentation",
        "Module Augmentation: ماژول‌ها کد را به فایل‌های مستقل با دامنهٔ خصوصی تقسیم می‌کنند و export/import قرارداد بین آن‌ها را تعیین می‌کند.",
        ["Module Augmentation: export نام‌دار، default export، re-export، type-only export و namespace import شکل‌های مختلف به اشتراک‌گذاری کد هستند.", "Module Augmentation: Import type، dynamic import، import attribute و namespaceها سناریوهای پیشرفتهٔ بارگذاری را پوشش می‌دهند و module resolution مسیرها را حل می‌کند.", "این درس بخشی از «27. Modules and Namespaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Module Augmentation\n// types.ts\nexport interface User { name: string; }\n// augment.ts\nimport \"./types\";\ndeclare module \"./types\" {\n  interface User { age: number; }\n}\nconsole.log(\"module augmented\");",
        "module augmented",
        "برای کد جدید از ESM و named export استفاده کن و typeها را با import type جدا نگه دار. (تمرین «Module Augmentation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(560,
        "Ambient Modules",
        "Ambient Modules: ماژول‌ها کد را به فایل‌های مستقل با دامنهٔ خصوصی تقسیم می‌کنند و export/import قرارداد بین آن‌ها را تعیین می‌کند.",
        ["Ambient Modules: export نام‌دار، default export، re-export، type-only export و namespace import شکل‌های مختلف به اشتراک‌گذاری کد هستند.", "Ambient Modules: Import type، dynamic import، import attribute و namespaceها سناریوهای پیشرفتهٔ بارگذاری را پوشش می‌دهند و module resolution مسیرها را حل می‌کند.", "این درس بخشی از «27. Modules and Namespaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Ambient Modules\n// types.d.ts\ndeclare module \"my-lib\" {\n  export function run(): void;\n}\nconsole.log(\"ambient module declared\");",
        "ambient module declared",
        "برای کد جدید از ESM و named export استفاده کن و typeها را با import type جدا نگه دار. (تمرین «Ambient Modules» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(561,
        "Namespaces",
        "Namespaces: ماژول‌ها کد را به فایل‌های مستقل با دامنهٔ خصوصی تقسیم می‌کنند و export/import قرارداد بین آن‌ها را تعیین می‌کند.",
        ["Namespaces: export نام‌دار، default export، re-export، type-only export و namespace import شکل‌های مختلف به اشتراک‌گذاری کد هستند.", "Namespaces: Import type، dynamic import، import attribute و namespaceها سناریوهای پیشرفتهٔ بارگذاری را پوشش می‌دهند و module resolution مسیرها را حل می‌کند.", "این درس بخشی از «27. Modules and Namespaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Namespaces\nnamespace Geometry {\n  export const PI = 3.14;\n  export function area(radius: number): number {\n    return PI * radius * radius;\n  }\n}\nconsole.log(Geometry.area(2));",
        "12.56",
        "برای کد جدید از ESM و named export استفاده کن و typeها را با import type جدا نگه دار. (تمرین «Namespaces» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(562,
        "Namespace Merging",
        "Namespace Merging: ماژول‌ها کد را به فایل‌های مستقل با دامنهٔ خصوصی تقسیم می‌کنند و export/import قرارداد بین آن‌ها را تعیین می‌کند.",
        ["Namespace Merging: export نام‌دار، default export، re-export، type-only export و namespace import شکل‌های مختلف به اشتراک‌گذاری کد هستند.", "Namespace Merging: Import type، dynamic import، import attribute و namespaceها سناریوهای پیشرفتهٔ بارگذاری را پوشش می‌دهند و module resolution مسیرها را حل می‌کند.", "این درس بخشی از «27. Modules and Namespaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Namespace Merging\nnamespace Utils {\n  export const name = \"Utils\";\n}\nnamespace Utils {\n  export function upper(text: string): string { return text.toUpperCase(); }\n}\nconsole.log(Utils.upper(Utils.name));",
        "UTILS",
        "برای کد جدید از ESM و named export استفاده کن و typeها را با import type جدا نگه دار. (تمرین «Namespace Merging» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(563,
        "Namespace Export",
        "Namespace Export: ماژول‌ها کد را به فایل‌های مستقل با دامنهٔ خصوصی تقسیم می‌کنند و export/import قرارداد بین آن‌ها را تعیین می‌کند.",
        ["Namespace Export: export نام‌دار، default export، re-export، type-only export و namespace import شکل‌های مختلف به اشتراک‌گذاری کد هستند.", "Namespace Export: Import type، dynamic import، import attribute و namespaceها سناریوهای پیشرفتهٔ بارگذاری را پوشش می‌دهند و module resolution مسیرها را حل می‌کند.", "این درس بخشی از «27. Modules and Namespaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Namespace Export\nnamespace Models {\n  export interface User { name: string; }\n  export const defaultName = \"Ali\";\n}\nconst user: Models.User = { name: Models.defaultName };\nconsole.log(user.name);",
        "Ali",
        "برای کد جدید از ESM و named export استفاده کن و typeها را با import type جدا نگه دار. (تمرین «Namespace Export» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(564,
        "Namespace vs Module",
        "Namespace vs Module: ماژول‌ها کد را به فایل‌های مستقل با دامنهٔ خصوصی تقسیم می‌کنند و export/import قرارداد بین آن‌ها را تعیین می‌کند.",
        ["Namespace vs Module: export نام‌دار، default export، re-export، type-only export و namespace import شکل‌های مختلف به اشتراک‌گذاری کد هستند.", "Namespace vs Module: Import type، dynamic import، import attribute و namespaceها سناریوهای پیشرفتهٔ بارگذاری را پوشش می‌دهند و module resolution مسیرها را حل می‌کند.", "این درس بخشی از «27. Modules and Namespaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Namespace vs Module\nexport const moduleValue = 1;\nnamespace Legacy {\n  export const value = 2;\n}\nconsole.log(moduleValue, Legacy.value);",
        "1 2",
        "برای کد جدید از ESM و named export استفاده کن و typeها را با import type جدا نگه دار. (تمرین «Namespace vs Module» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(565,
        "Triple-Slash Directives",
        "Triple-Slash Directives: ماژول‌ها کد را به فایل‌های مستقل با دامنهٔ خصوصی تقسیم می‌کنند و export/import قرارداد بین آن‌ها را تعیین می‌کند.",
        ["Triple-Slash Directives: export نام‌دار، default export، re-export، type-only export و namespace import شکل‌های مختلف به اشتراک‌گذاری کد هستند.", "Triple-Slash Directives: Import type، dynamic import، import attribute و namespaceها سناریوهای پیشرفتهٔ بارگذاری را پوشش می‌دهند و module resolution مسیرها را حل می‌کند.", "این درس بخشی از «27. Modules and Namespaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Triple-Slash Directives\n/// <reference types=\"node\" />\nconsole.log(\"triple-slash directive is a comment\");",
        "triple-slash directive is a comment",
        "برای کد جدید از ESM و named export استفاده کن و typeها را با import type جدا نگه دار. (تمرین «Triple-Slash Directives» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(566,
        "Module Best Practices",
        "Module Best Practices: ماژول‌ها کد را به فایل‌های مستقل با دامنهٔ خصوصی تقسیم می‌کنند و export/import قرارداد بین آن‌ها را تعیین می‌کند.",
        ["Module Best Practices: export نام‌دار، default export، re-export، type-only export و namespace import شکل‌های مختلف به اشتراک‌گذاری کد هستند.", "Module Best Practices: Import type، dynamic import، import attribute و namespaceها سناریوهای پیشرفتهٔ بارگذاری را پوشش می‌دهند و module resolution مسیرها را حل می‌کند.", "این درس بخشی از «27. Modules and Namespaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Module Best Practices\nexport interface User { name: string; }\nexport function greet(user: User): string { return \"Hello \" + user.name; }\nconsole.log(greet({ name: \"Ali\" }));",
        "Hello Ali",
        "برای کد جدید از ESM و named export استفاده کن و typeها را با import type جدا نگه دار. (تمرین «Module Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
