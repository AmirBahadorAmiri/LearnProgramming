(function () {
    const add = typescriptGroup("08. Operators");

    add(119,
        "Arithmetic Operators",
        "Arithmetic Operators: عملگرهای TypeScript شامل عملگرهای جاوااسکریپت و عملگرهای ویژهٔ نوع مانند typeof، keyof و instanceof هستند.",
        ["Arithmetic Operators: عملگرهای محاسباتی، منطقی، مقایسه‌ای و بیتی رفتار برنامه را کنترل می‌کنند و optional chaining و nullish coalescing کد ایمن‌تری می‌سازند.", "Arithmetic Operators: عملگرهای نوعی مانند typeof و keyof در زمان کامپایل نوع می‌سازند و بر اجرای برنامه اثر مستقیم ندارند.", "این درس بخشی از «08. Operators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Arithmetic Operators\nconst result = 10 + 2 * 3;\nconsole.log(result);",
        "16",
        "از پرانتز برای روشن‌کردن اولویت عملگرها استفاده کن و از spread و rest به‌جای کپی دستی داده استفاده کن. (تمرین «Arithmetic Operators» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(120,
        "Assignment Operators",
        "Assignment Operators: عملگرهای TypeScript شامل عملگرهای جاوااسکریپت و عملگرهای ویژهٔ نوع مانند typeof، keyof و instanceof هستند.",
        ["Assignment Operators: عملگرهای محاسباتی، منطقی، مقایسه‌ای و بیتی رفتار برنامه را کنترل می‌کنند و optional chaining و nullish coalescing کد ایمن‌تری می‌سازند.", "Assignment Operators: عملگرهای نوعی مانند typeof و keyof در زمان کامپایل نوع می‌سازند و بر اجرای برنامه اثر مستقیم ندارند.", "این درس بخشی از «08. Operators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Assignment Operators\nlet score = 10;\nscore += 5;\nconsole.log(score);",
        "15",
        "از پرانتز برای روشن‌کردن اولویت عملگرها استفاده کن و از spread و rest به‌جای کپی دستی داده استفاده کن. (تمرین «Assignment Operators» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(121,
        "Comparison Operators",
        "Comparison Operators: عملگرهای TypeScript شامل عملگرهای جاوااسکریپت و عملگرهای ویژهٔ نوع مانند typeof، keyof و instanceof هستند.",
        ["Comparison Operators: عملگرهای محاسباتی، منطقی، مقایسه‌ای و بیتی رفتار برنامه را کنترل می‌کنند و optional chaining و nullish coalescing کد ایمن‌تری می‌سازند.", "Comparison Operators: عملگرهای نوعی مانند typeof و keyof در زمان کامپایل نوع می‌سازند و بر اجرای برنامه اثر مستقیم ندارند.", "این درس بخشی از «08. Operators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Comparison Operators\nconsole.log(5 === 5, 5 !== \"5\", 10 > 3);",
        "true true true",
        "از پرانتز برای روشن‌کردن اولویت عملگرها استفاده کن و از spread و rest به‌جای کپی دستی داده استفاده کن. (تمرین «Comparison Operators» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(122,
        "Logical Operators",
        "Logical Operators: عملگرهای TypeScript شامل عملگرهای جاوااسکریپت و عملگرهای ویژهٔ نوع مانند typeof، keyof و instanceof هستند.",
        ["Logical Operators: عملگرهای محاسباتی، منطقی، مقایسه‌ای و بیتی رفتار برنامه را کنترل می‌کنند و optional chaining و nullish coalescing کد ایمن‌تری می‌سازند.", "Logical Operators: عملگرهای نوعی مانند typeof و keyof در زمان کامپایل نوع می‌سازند و بر اجرای برنامه اثر مستقیم ندارند.", "این درس بخشی از «08. Operators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Logical Operators\nconst hasKey = true;\nconst hasAccess = false;\nconsole.log(hasKey && !hasAccess);",
        "true",
        "از پرانتز برای روشن‌کردن اولویت عملگرها استفاده کن و از spread و rest به‌جای کپی دستی داده استفاده کن. (تمرین «Logical Operators» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(123,
        "Bitwise Operators",
        "Bitwise Operators: عملگرهای TypeScript شامل عملگرهای جاوااسکریپت و عملگرهای ویژهٔ نوع مانند typeof، keyof و instanceof هستند.",
        ["Bitwise Operators: عملگرهای محاسباتی، منطقی، مقایسه‌ای و بیتی رفتار برنامه را کنترل می‌کنند و optional chaining و nullish coalescing کد ایمن‌تری می‌سازند.", "Bitwise Operators: عملگرهای نوعی مانند typeof و keyof در زمان کامپایل نوع می‌سازند و بر اجرای برنامه اثر مستقیم ندارند.", "این درس بخشی از «08. Operators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Bitwise Operators\nconsole.log(5 & 3, 5 | 2);",
        "1 7",
        "از پرانتز برای روشن‌کردن اولویت عملگرها استفاده کن و از spread و rest به‌جای کپی دستی داده استفاده کن. (تمرین «Bitwise Operators» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(124,
        "String Operators",
        "String Operators: عملگرهای TypeScript شامل عملگرهای جاوااسکریپت و عملگرهای ویژهٔ نوع مانند typeof، keyof و instanceof هستند.",
        ["String Operators: عملگرهای محاسباتی، منطقی، مقایسه‌ای و بیتی رفتار برنامه را کنترل می‌کنند و optional chaining و nullish coalescing کد ایمن‌تری می‌سازند.", "String Operators: عملگرهای نوعی مانند typeof و keyof در زمان کامپایل نوع می‌سازند و بر اجرای برنامه اثر مستقیم ندارند.", "این درس بخشی از «08. Operators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// String Operators\nconst name = \"Type\" + \"Script\";\nconsole.log(name);",
        "TypeScript",
        "از پرانتز برای روشن‌کردن اولویت عملگرها استفاده کن و از spread و rest به‌جای کپی دستی داده استفاده کن. (تمرین «String Operators» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(125,
        "Conditional (Ternary) Operator",
        "Conditional (Ternary) Operator: عملگرهای TypeScript شامل عملگرهای جاوااسکریپت و عملگرهای ویژهٔ نوع مانند typeof، keyof و instanceof هستند.",
        ["Conditional (Ternary) Operator: عملگرهای محاسباتی، منطقی، مقایسه‌ای و بیتی رفتار برنامه را کنترل می‌کنند و optional chaining و nullish coalescing کد ایمن‌تری می‌سازند.", "Conditional (Ternary) Operator: عملگرهای نوعی مانند typeof و keyof در زمان کامپایل نوع می‌سازند و بر اجرای برنامه اثر مستقیم ندارند.", "این درس بخشی از «08. Operators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Conditional (Ternary) Operator\nconst age = 20;\nconsole.log(age >= 18 ? \"adult\" : \"minor\");",
        "adult",
        "از پرانتز برای روشن‌کردن اولویت عملگرها استفاده کن و از spread و rest به‌جای کپی دستی داده استفاده کن. (تمرین «Conditional (Ternary) Operator» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(126,
        "Nullish Coalescing Operator",
        "Nullish Coalescing Operator: عملگرهای TypeScript شامل عملگرهای جاوااسکریپت و عملگرهای ویژهٔ نوع مانند typeof، keyof و instanceof هستند.",
        ["Nullish Coalescing Operator: عملگرهای محاسباتی، منطقی، مقایسه‌ای و بیتی رفتار برنامه را کنترل می‌کنند و optional chaining و nullish coalescing کد ایمن‌تری می‌سازند.", "Nullish Coalescing Operator: عملگرهای نوعی مانند typeof و keyof در زمان کامپایل نوع می‌سازند و بر اجرای برنامه اثر مستقیم ندارند.", "این درس بخشی از «08. Operators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Nullish Coalescing Operator\nconst nickname: string | null = null;\nconsole.log(nickname ?? \"Guest\");",
        "Guest",
        "از پرانتز برای روشن‌کردن اولویت عملگرها استفاده کن و از spread و rest به‌جای کپی دستی داده استفاده کن. (تمرین «Nullish Coalescing Operator» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(127,
        "Optional Chaining Operator",
        "Optional Chaining Operator: عملگرهای TypeScript شامل عملگرهای جاوااسکریپت و عملگرهای ویژهٔ نوع مانند typeof، keyof و instanceof هستند.",
        ["Optional Chaining Operator: عملگرهای محاسباتی، منطقی، مقایسه‌ای و بیتی رفتار برنامه را کنترل می‌کنند و optional chaining و nullish coalescing کد ایمن‌تری می‌سازند.", "Optional Chaining Operator: عملگرهای نوعی مانند typeof و keyof در زمان کامپایل نوع می‌سازند و بر اجرای برنامه اثر مستقیم ندارند.", "این درس بخشی از «08. Operators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Optional Chaining Operator\nconst user: { profile?: { name: string } } = {};\nconsole.log(user.profile?.name ?? \"anonymous\");",
        "anonymous",
        "از پرانتز برای روشن‌کردن اولویت عملگرها استفاده کن و از spread و rest به‌جای کپی دستی داده استفاده کن. (تمرین «Optional Chaining Operator» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(128,
        "Type Operators",
        "Type Operators: عملگرهای TypeScript شامل عملگرهای جاوااسکریپت و عملگرهای ویژهٔ نوع مانند typeof، keyof و instanceof هستند.",
        ["Type Operators: عملگرهای محاسباتی، منطقی، مقایسه‌ای و بیتی رفتار برنامه را کنترل می‌کنند و optional chaining و nullish coalescing کد ایمن‌تری می‌سازند.", "Type Operators: عملگرهای نوعی مانند typeof و keyof در زمان کامپایل نوع می‌سازند و بر اجرای برنامه اثر مستقیم ندارند.", "این درس بخشی از «08. Operators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Operators\ntype User = { id: number; name: string };\ntype UserKey = keyof User;\nconst key: UserKey = \"name\";\nconsole.log(key, typeof 42);",
        "name number",
        "از پرانتز برای روشن‌کردن اولویت عملگرها استفاده کن و از spread و rest به‌جای کپی دستی داده استفاده کن. (تمرین «Type Operators» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(129,
        "typeof Operator",
        "typeof Operator: عملگرهای TypeScript شامل عملگرهای جاوااسکریپت و عملگرهای ویژهٔ نوع مانند typeof، keyof و instanceof هستند.",
        ["typeof Operator: عملگرهای محاسباتی، منطقی، مقایسه‌ای و بیتی رفتار برنامه را کنترل می‌کنند و optional chaining و nullish coalescing کد ایمن‌تری می‌سازند.", "typeof Operator: عملگرهای نوعی مانند typeof و keyof در زمان کامپایل نوع می‌سازند و بر اجرای برنامه اثر مستقیم ندارند.", "این درس بخشی از «08. Operators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// typeof Operator\ntype User = { id: number; name: string };\ntype UserKey = keyof User;\nconst key: UserKey = \"name\";\nconsole.log(key, typeof 42);",
        "name number",
        "از پرانتز برای روشن‌کردن اولویت عملگرها استفاده کن و از spread و rest به‌جای کپی دستی داده استفاده کن. (تمرین «typeof Operator» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(130,
        "keyof Operator",
        "keyof Operator: عملگرهای TypeScript شامل عملگرهای جاوااسکریپت و عملگرهای ویژهٔ نوع مانند typeof، keyof و instanceof هستند.",
        ["keyof Operator: عملگرهای محاسباتی، منطقی، مقایسه‌ای و بیتی رفتار برنامه را کنترل می‌کنند و optional chaining و nullish coalescing کد ایمن‌تری می‌سازند.", "keyof Operator: عملگرهای نوعی مانند typeof و keyof در زمان کامپایل نوع می‌سازند و بر اجرای برنامه اثر مستقیم ندارند.", "این درس بخشی از «08. Operators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// keyof Operator\ntype User = { id: number; name: string };\ntype UserKey = keyof User;\nconst key: UserKey = \"name\";\nconsole.log(key, typeof 42);",
        "name number",
        "از پرانتز برای روشن‌کردن اولویت عملگرها استفاده کن و از spread و rest به‌جای کپی دستی داده استفاده کن. (تمرین «keyof Operator» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(131,
        "in Operator",
        "in Operator: عملگرهای TypeScript شامل عملگرهای جاوااسکریپت و عملگرهای ویژهٔ نوع مانند typeof، keyof و instanceof هستند.",
        ["in Operator: عملگرهای محاسباتی، منطقی، مقایسه‌ای و بیتی رفتار برنامه را کنترل می‌کنند و optional chaining و nullish coalescing کد ایمن‌تری می‌سازند.", "in Operator: عملگرهای نوعی مانند typeof و keyof در زمان کامپایل نوع می‌سازند و بر اجرای برنامه اثر مستقیم ندارند.", "این درس بخشی از «08. Operators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// in Operator\nclass Box { value = 1; }\nconst box = new Box();\nconsole.log(\"value\" in box, box instanceof Box);\ndelete (box as { value?: number }).value;\nconsole.log(\"value\" in box);",
        "true true\nfalse",
        "از پرانتز برای روشن‌کردن اولویت عملگرها استفاده کن و از spread و rest به‌جای کپی دستی داده استفاده کن. (تمرین «in Operator» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(132,
        "instanceof Operator",
        "instanceof Operator: عملگرهای TypeScript شامل عملگرهای جاوااسکریپت و عملگرهای ویژهٔ نوع مانند typeof، keyof و instanceof هستند.",
        ["instanceof Operator: عملگرهای محاسباتی، منطقی، مقایسه‌ای و بیتی رفتار برنامه را کنترل می‌کنند و optional chaining و nullish coalescing کد ایمن‌تری می‌سازند.", "instanceof Operator: عملگرهای نوعی مانند typeof و keyof در زمان کامپایل نوع می‌سازند و بر اجرای برنامه اثر مستقیم ندارند.", "این درس بخشی از «08. Operators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// instanceof Operator\nclass Box { value = 1; }\nconst box = new Box();\nconsole.log(\"value\" in box, box instanceof Box);\ndelete (box as { value?: number }).value;\nconsole.log(\"value\" in box);",
        "true true\nfalse",
        "از پرانتز برای روشن‌کردن اولویت عملگرها استفاده کن و از spread و rest به‌جای کپی دستی داده استفاده کن. (تمرین «instanceof Operator» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(133,
        "delete Operator",
        "delete Operator: عملگرهای TypeScript شامل عملگرهای جاوااسکریپت و عملگرهای ویژهٔ نوع مانند typeof، keyof و instanceof هستند.",
        ["delete Operator: عملگرهای محاسباتی، منطقی، مقایسه‌ای و بیتی رفتار برنامه را کنترل می‌کنند و optional chaining و nullish coalescing کد ایمن‌تری می‌سازند.", "delete Operator: عملگرهای نوعی مانند typeof و keyof در زمان کامپایل نوع می‌سازند و بر اجرای برنامه اثر مستقیم ندارند.", "این درس بخشی از «08. Operators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// delete Operator\nclass Box { value = 1; }\nconst box = new Box();\nconsole.log(\"value\" in box, box instanceof Box);\ndelete (box as { value?: number }).value;\nconsole.log(\"value\" in box);",
        "true true\nfalse",
        "از پرانتز برای روشن‌کردن اولویت عملگرها استفاده کن و از spread و rest به‌جای کپی دستی داده استفاده کن. (تمرین «delete Operator» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(134,
        "Spread Operator",
        "Spread Operator: عملگرهای TypeScript شامل عملگرهای جاوااسکریپت و عملگرهای ویژهٔ نوع مانند typeof، keyof و instanceof هستند.",
        ["Spread Operator: عملگرهای محاسباتی، منطقی، مقایسه‌ای و بیتی رفتار برنامه را کنترل می‌کنند و optional chaining و nullish coalescing کد ایمن‌تری می‌سازند.", "Spread Operator: عملگرهای نوعی مانند typeof و keyof در زمان کامپایل نوع می‌سازند و بر اجرای برنامه اثر مستقیم ندارند.", "این درس بخشی از «08. Operators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Spread Operator\nconst nums = [1, 2];\nconst all = [...nums, 3];\nfunction sum(...values: number[]): number {\n  return values.reduce((a, b) => a + b, 0);\n}\nconsole.log(all.join(\",\"), sum(...all));",
        "1,2,3 6",
        "از پرانتز برای روشن‌کردن اولویت عملگرها استفاده کن و از spread و rest به‌جای کپی دستی داده استفاده کن. (تمرین «Spread Operator» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(135,
        "Rest Operator",
        "Rest Operator: عملگرهای TypeScript شامل عملگرهای جاوااسکریپت و عملگرهای ویژهٔ نوع مانند typeof، keyof و instanceof هستند.",
        ["Rest Operator: عملگرهای محاسباتی، منطقی، مقایسه‌ای و بیتی رفتار برنامه را کنترل می‌کنند و optional chaining و nullish coalescing کد ایمن‌تری می‌سازند.", "Rest Operator: عملگرهای نوعی مانند typeof و keyof در زمان کامپایل نوع می‌سازند و بر اجرای برنامه اثر مستقیم ندارند.", "این درس بخشی از «08. Operators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Rest Operator\nconst nums = [1, 2];\nconst all = [...nums, 3];\nfunction sum(...values: number[]): number {\n  return values.reduce((a, b) => a + b, 0);\n}\nconsole.log(all.join(\",\"), sum(...all));",
        "1,2,3 6",
        "از پرانتز برای روشن‌کردن اولویت عملگرها استفاده کن و از spread و rest به‌جای کپی دستی داده استفاده کن. (تمرین «Rest Operator» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(136,
        "Operator Precedence",
        "Operator Precedence: عملگرهای TypeScript شامل عملگرهای جاوااسکریپت و عملگرهای ویژهٔ نوع مانند typeof، keyof و instanceof هستند.",
        ["Operator Precedence: عملگرهای محاسباتی، منطقی، مقایسه‌ای و بیتی رفتار برنامه را کنترل می‌کنند و optional chaining و nullish coalescing کد ایمن‌تری می‌سازند.", "Operator Precedence: عملگرهای نوعی مانند typeof و keyof در زمان کامپایل نوع می‌سازند و بر اجرای برنامه اثر مستقیم ندارند.", "این درس بخشی از «08. Operators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Operator Precedence\nconst result = (2 + 3) * 4;\nconsole.log(result);",
        "20",
        "از پرانتز برای روشن‌کردن اولویت عملگرها استفاده کن و از spread و rest به‌جای کپی دستی داده استفاده کن. (تمرین «Operator Precedence» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(137,
        "Operator Best Practices",
        "Operator Best Practices: عملگرهای TypeScript شامل عملگرهای جاوااسکریپت و عملگرهای ویژهٔ نوع مانند typeof، keyof و instanceof هستند.",
        ["Operator Best Practices: عملگرهای محاسباتی، منطقی، مقایسه‌ای و بیتی رفتار برنامه را کنترل می‌کنند و optional chaining و nullish coalescing کد ایمن‌تری می‌سازند.", "Operator Best Practices: عملگرهای نوعی مانند typeof و keyof در زمان کامپایل نوع می‌سازند و بر اجرای برنامه اثر مستقیم ندارند.", "این درس بخشی از «08. Operators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Operator Best Practices\nconst result = (2 + 3) * 4;\nconsole.log(result);",
        "20",
        "از پرانتز برای روشن‌کردن اولویت عملگرها استفاده کن و از spread و rest به‌جای کپی دستی داده استفاده کن. (تمرین «Operator Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
