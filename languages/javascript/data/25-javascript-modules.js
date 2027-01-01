(function () {
    const add = jsGroup("25. JavaScript Modules");

    add(810,
        "Introduction to Modules",
        "این درس به موضوع «Introduction to Modules» در بخش ماژول‌ها می‌پردازد. ماژول‌های ES و CommonJS، export/import، نام‌ها، namespace، dynamic import و وابستگی‌های چرخه‌ای را می‌آموزید.",
        ["Introduction to Modules: سینتکس موردنظر را در قالب فایل‌های ماژول جداگانه نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Introduction to Modules: تفاوت export نام‌دار و default و رفتار live binding را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را export و در فایل دیگر import کنید."],
        "// module.js\nconst moduleValue = 'private to this module';\nexport function getValue() { return moduleValue; }\nconsole.log(getValue());\n// JavaScript lesson 810: Introduction to Modules",
        "خروجی نمونه:\nprivate to this module\nنکته: خروجی مثال درس «Introduction to Modules» را با مفهوم آن مقایسه کنید.",
        "مرزهای ماژول را واضح نگه دارید و از وابستگی چرخه‌ای و exportهای بیش از حد خودداری کنید.",
        "javascript");

    add(811,
        "Module Systems",
        "این درس به موضوع «Module Systems» در بخش ماژول‌ها می‌پردازد. ماژول‌های ES و CommonJS، export/import، نام‌ها، namespace، dynamic import و وابستگی‌های چرخه‌ای را می‌آموزید.",
        ["Module Systems: سینتکس موردنظر را در قالب فایل‌های ماژول جداگانه نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Module Systems: تفاوت export نام‌دار و default و رفتار live binding را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را export و در فایل دیگر import کنید."],
        "// CommonJS module\nconst path = require('node:path');\nconst value = path.basename('/tmp/file.txt');\nmodule.exports = { value };\nconsole.log(value);\n// JavaScript lesson 811: Module Systems",
        "خروجی نمونه:\nfile.txt\nنکته: خروجی مثال درس «Module Systems» را با مفهوم آن مقایسه کنید.",
        "مرزهای ماژول را واضح نگه دارید و از وابستگی چرخه‌ای و exportهای بیش از حد خودداری کنید.",
        "javascript");

    add(812,
        "ES Modules",
        "این درس به موضوع «ES Modules» در بخش ماژول‌ها می‌پردازد. ماژول‌های ES و CommonJS، export/import، نام‌ها، namespace، dynamic import و وابستگی‌های چرخه‌ای را می‌آموزید.",
        ["ES Modules: سینتکس موردنظر را در قالب فایل‌های ماژول جداگانه نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "ES Modules: تفاوت export نام‌دار و default و رفتار live binding را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را export و در فایل دیگر import کنید."],
        "// module.js\nconst moduleValue = 'private to this module';\nexport function getValue() { return moduleValue; }\nconsole.log(getValue());\n// JavaScript lesson 812: ES Modules",
        "خروجی نمونه:\nprivate to this module\nنکته: خروجی مثال درس «ES Modules» را با مفهوم آن مقایسه کنید.",
        "مرزهای ماژول را واضح نگه دارید و از وابستگی چرخه‌ای و exportهای بیش از حد خودداری کنید.",
        "javascript");

    add(813,
        "Module Scope",
        "این درس به موضوع «Module Scope» در بخش ماژول‌ها می‌پردازد. ماژول‌های ES و CommonJS، export/import، نام‌ها، namespace، dynamic import و وابستگی‌های چرخه‌ای را می‌آموزید.",
        ["Module Scope: سینتکس موردنظر را در قالب فایل‌های ماژول جداگانه نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Module Scope: تفاوت export نام‌دار و default و رفتار live binding را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را export و در فایل دیگر import کنید."],
        "// module.js\nconst moduleValue = 'private to this module';\nexport function getValue() { return moduleValue; }\nconsole.log(getValue());\n// JavaScript lesson 813: Module Scope",
        "خروجی نمونه:\nprivate to this module\nنکته: خروجی مثال درس «Module Scope» را با مفهوم آن مقایسه کنید.",
        "مرزهای ماژول را واضح نگه دارید و از وابستگی چرخه‌ای و exportهای بیش از حد خودداری کنید.",
        "javascript");

    add(814,
        "Exporting Modules",
        "این درس به موضوع «Exporting Modules» در بخش ماژول‌ها می‌پردازد. ماژول‌های ES و CommonJS، export/import، نام‌ها، namespace، dynamic import و وابستگی‌های چرخه‌ای را می‌آموزید.",
        ["Exporting Modules: سینتکس موردنظر را در قالب فایل‌های ماژول جداگانه نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Exporting Modules: تفاوت export نام‌دار و default و رفتار live binding را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را export و در فایل دیگر import کنید."],
        "// utils.js\nexport const version = '1.0';\nexport function greet(name) { return 'Hello ' + name; }\nconsole.log(greet('Sara'), version);\n// JavaScript lesson 814: Exporting Modules",
        "خروجی نمونه:\nHello Sara 1.0\nنکته: خروجی مثال درس «Exporting Modules» را با مفهوم آن مقایسه کنید.",
        "مرزهای ماژول را واضح نگه دارید و از وابستگی چرخه‌ای و exportهای بیش از حد خودداری کنید.",
        "javascript");

    add(815,
        "Named Exports",
        "این درس به موضوع «Named Exports» در بخش ماژول‌ها می‌پردازد. ماژول‌های ES و CommonJS، export/import، نام‌ها، namespace، dynamic import و وابستگی‌های چرخه‌ای را می‌آموزید.",
        ["Named Exports: سینتکس موردنظر را در قالب فایل‌های ماژول جداگانه نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Named Exports: تفاوت export نام‌دار و default و رفتار live binding را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را export و در فایل دیگر import کنید."],
        "// math.js\nexport const PI = 3.14;\nexport function add(a, b) { return a + b; }\nconsole.log(add(PI, 1));\n// JavaScript lesson 815: Named Exports",
        "خروجی نمونه:\n4.14\nنکته: خروجی مثال درس «Named Exports» را با مفهوم آن مقایسه کنید.",
        "مرزهای ماژول را واضح نگه دارید و از وابستگی چرخه‌ای و exportهای بیش از حد خودداری کنید.",
        "javascript");

    add(816,
        "Default Exports",
        "این درس به موضوع «Default Exports» در بخش ماژول‌ها می‌پردازد. ماژول‌های ES و CommonJS، export/import، نام‌ها، namespace، dynamic import و وابستگی‌های چرخه‌ای را می‌آموزید.",
        ["Default Exports: سینتکس موردنظر را در قالب فایل‌های ماژول جداگانه نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Default Exports: تفاوت export نام‌دار و default و رفتار live binding را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را export و در فایل دیگر import کنید."],
        "// logger.js\nexport default function log(message) {\n  console.log('[LOG] ' + message);\n}\n// JavaScript lesson 816: Default Exports",
        "خروجی نمونه:\n[LOG] app started\nنکته: خروجی مثال درس «Default Exports» را با مفهوم آن مقایسه کنید.",
        "مرزهای ماژول را واضح نگه دارید و از وابستگی چرخه‌ای و exportهای بیش از حد خودداری کنید.",
        "javascript");

    add(817,
        "Export Lists",
        "این درس به موضوع «Export Lists» در بخش ماژول‌ها می‌پردازد. ماژول‌های ES و CommonJS، export/import، نام‌ها، namespace، dynamic import و وابستگی‌های چرخه‌ای را می‌آموزید.",
        ["Export Lists: سینتکس موردنظر را در قالب فایل‌های ماژول جداگانه نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Export Lists: تفاوت export نام‌دار و default و رفتار live binding را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را export و در فایل دیگر import کنید."],
        "const version = '1.0';\nconst name = 'app';\nexport { version, name };\nconsole.log(version, name);\n// JavaScript lesson 817: Export Lists",
        "خروجی نمونه:\n1.0 app\nنکته: خروجی مثال درس «Export Lists» را با مفهوم آن مقایسه کنید.",
        "مرزهای ماژول را واضح نگه دارید و از وابستگی چرخه‌ای و exportهای بیش از حد خودداری کنید.",
        "javascript");

    add(818,
        "Export Renaming",
        "این درس به موضوع «Export Renaming» در بخش ماژول‌ها می‌پردازد. ماژول‌های ES و CommonJS، export/import، نام‌ها، namespace، dynamic import و وابستگی‌های چرخه‌ای را می‌آموزید.",
        ["Export Renaming: سینتکس موردنظر را در قالب فایل‌های ماژول جداگانه نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Export Renaming: تفاوت export نام‌دار و default و رفتار live binding را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را export و در فایل دیگر import کنید."],
        "const internalName = 'value';\nexport { internalName as publicName };\nconsole.log(internalName);\n// JavaScript lesson 818: Export Renaming",
        "خروجی نمونه:\nvalue\nنکته: خروجی مثال درس «Export Renaming» را با مفهوم آن مقایسه کنید.",
        "مرزهای ماژول را واضح نگه دارید و از وابستگی چرخه‌ای و exportهای بیش از حد خودداری کنید.",
        "javascript");

    add(819,
        "Importing Modules",
        "این درس به موضوع «Importing Modules» در بخش ماژول‌ها می‌پردازد. ماژول‌های ES و CommonJS، export/import، نام‌ها، namespace، dynamic import و وابستگی‌های چرخه‌ای را می‌آموزید.",
        ["Importing Modules: سینتکس موردنظر را در قالب فایل‌های ماژول جداگانه نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Importing Modules: تفاوت export نام‌دار و default و رفتار live binding را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را export و در فایل دیگر import کنید."],
        "// app.js\nimport { add, PI } from './math.js';\nconsole.log(add(2, 3), PI);\n// JavaScript lesson 819: Importing Modules",
        "خروجی نمونه:\n5 3.14\nنکته: خروجی مثال درس «Importing Modules» را با مفهوم آن مقایسه کنید.",
        "مرزهای ماژول را واضح نگه دارید و از وابستگی چرخه‌ای و exportهای بیش از حد خودداری کنید.",
        "javascript");

    add(820,
        "Named Imports",
        "این درس به موضوع «Named Imports» در بخش ماژول‌ها می‌پردازد. ماژول‌های ES و CommonJS، export/import، نام‌ها، namespace، dynamic import و وابستگی‌های چرخه‌ای را می‌آموزید.",
        ["Named Imports: سینتکس موردنظر را در قالب فایل‌های ماژول جداگانه نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Named Imports: تفاوت export نام‌دار و default و رفتار live binding را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را export و در فایل دیگر import کنید."],
        "// app.js\nimport { add, PI } from './math.js';\nconsole.log(add(2, 3), PI);\n// JavaScript lesson 820: Named Imports",
        "خروجی نمونه:\n5 3.14\nنکته: خروجی مثال درس «Named Imports» را با مفهوم آن مقایسه کنید.",
        "مرزهای ماژول را واضح نگه دارید و از وابستگی چرخه‌ای و exportهای بیش از حد خودداری کنید.",
        "javascript");

    add(821,
        "Default Imports",
        "این درس به موضوع «Default Imports» در بخش ماژول‌ها می‌پردازد. ماژول‌های ES و CommonJS، export/import، نام‌ها، namespace، dynamic import و وابستگی‌های چرخه‌ای را می‌آموزید.",
        ["Default Imports: سینتکس موردنظر را در قالب فایل‌های ماژول جداگانه نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Default Imports: تفاوت export نام‌دار و default و رفتار live binding را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را export و در فایل دیگر import کنید."],
        "// app.js\nimport log from './logger.js';\nlog('module loaded');\n// JavaScript lesson 821: Default Imports",
        "خروجی نمونه:\n[LOG] module loaded\nنکته: خروجی مثال درس «Default Imports» را با مفهوم آن مقایسه کنید.",
        "مرزهای ماژول را واضح نگه دارید و از وابستگی چرخه‌ای و exportهای بیش از حد خودداری کنید.",
        "javascript");

    add(822,
        "Import Renaming",
        "این درس به موضوع «Import Renaming» در بخش ماژول‌ها می‌پردازد. ماژول‌های ES و CommonJS، export/import، نام‌ها، namespace، dynamic import و وابستگی‌های چرخه‌ای را می‌آموزید.",
        ["Import Renaming: سینتکس موردنظر را در قالب فایل‌های ماژول جداگانه نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Import Renaming: تفاوت export نام‌دار و default و رفتار live binding را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را export و در فایل دیگر import کنید."],
        "// app.js\nimport { add as sum } from './math.js';\nconsole.log(sum(4, 6));\n// JavaScript lesson 822: Import Renaming",
        "خروجی نمونه:\n10\nنکته: خروجی مثال درس «Import Renaming» را با مفهوم آن مقایسه کنید.",
        "مرزهای ماژول را واضح نگه دارید و از وابستگی چرخه‌ای و exportهای بیش از حد خودداری کنید.",
        "javascript");

    add(823,
        "Importing Everything",
        "این درس به موضوع «Importing Everything» در بخش ماژول‌ها می‌پردازد. ماژول‌های ES و CommonJS، export/import، نام‌ها، namespace، dynamic import و وابستگی‌های چرخه‌ای را می‌آموزید.",
        ["Importing Everything: سینتکس موردنظر را در قالب فایل‌های ماژول جداگانه نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Importing Everything: تفاوت export نام‌دار و default و رفتار live binding را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را export و در فایل دیگر import کنید."],
        "// app.js\nimport * as math from './math.js';\nconsole.log(math.add(2, 4));\n// JavaScript lesson 823: Importing Everything",
        "خروجی نمونه:\n6\nنکته: خروجی مثال درس «Importing Everything» را با مفهوم آن مقایسه کنید.",
        "مرزهای ماژول را واضح نگه دارید و از وابستگی چرخه‌ای و exportهای بیش از حد خودداری کنید.",
        "javascript");

    add(824,
        "Namespace Imports",
        "این درس به موضوع «Namespace Imports» در بخش ماژول‌ها می‌پردازد. ماژول‌های ES و CommonJS، export/import، نام‌ها، namespace، dynamic import و وابستگی‌های چرخه‌ای را می‌آموزید.",
        ["Namespace Imports: سینتکس موردنظر را در قالب فایل‌های ماژول جداگانه نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Namespace Imports: تفاوت export نام‌دار و default و رفتار live binding را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را export و در فایل دیگر import کنید."],
        "// app.js\nimport * as math from './math.js';\nconsole.log(math.add(2, 4));\n// JavaScript lesson 824: Namespace Imports",
        "خروجی نمونه:\n6\nنکته: خروجی مثال درس «Namespace Imports» را با مفهوم آن مقایسه کنید.",
        "مرزهای ماژول را واضح نگه دارید و از وابستگی چرخه‌ای و exportهای بیش از حد خودداری کنید.",
        "javascript");

    add(825,
        "Re-Exports",
        "این درس به موضوع «Re-Exports» در بخش ماژول‌ها می‌پردازد. ماژول‌های ES و CommonJS، export/import، نام‌ها، namespace، dynamic import و وابستگی‌های چرخه‌ای را می‌آموزید.",
        ["Re-Exports: سینتکس موردنظر را در قالب فایل‌های ماژول جداگانه نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Re-Exports: تفاوت export نام‌دار و default و رفتار live binding را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را export و در فایل دیگر import کنید."],
        "// index.js\nexport { add } from './math.js';\nexport { default as log } from './logger.js';\nconsole.log('re-export ready');\n// JavaScript lesson 825: Re-Exports",
        "خروجی نمونه:\nre-export ready\nنکته: خروجی مثال درس «Re-Exports» را با مفهوم آن مقایسه کنید.",
        "مرزهای ماژول را واضح نگه دارید و از وابستگی چرخه‌ای و exportهای بیش از حد خودداری کنید.",
        "javascript");

    add(826,
        "Dynamic Imports",
        "این درس به موضوع «Dynamic Imports» در بخش ماژول‌ها می‌پردازد. ماژول‌های ES و CommonJS، export/import، نام‌ها، namespace، dynamic import و وابستگی‌های چرخه‌ای را می‌آموزید.",
        ["Dynamic Imports: سینتکس موردنظر را در قالب فایل‌های ماژول جداگانه نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Dynamic Imports: تفاوت export نام‌دار و default و رفتار live binding را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را export و در فایل دیگر import کنید."],
        "async function loadModule() {\n  const module = await import('./math.js');\n  console.log(module.add(2, 3));\n}\nawait loadModule();\n// JavaScript lesson 826: Dynamic Imports",
        "خروجی نمونه:\n5\nنکته: خروجی مثال درس «Dynamic Imports» را با مفهوم آن مقایسه کنید.",
        "مرزهای ماژول را واضح نگه دارید و از وابستگی چرخه‌ای و exportهای بیش از حد خودداری کنید.",
        "javascript");

    add(827,
        "import()",
        "این درس به موضوع «import()» در بخش ماژول‌ها می‌پردازد. ماژول‌های ES و CommonJS، export/import، نام‌ها، namespace، dynamic import و وابستگی‌های چرخه‌ای را می‌آموزید.",
        ["import(): سینتکس موردنظر را در قالب فایل‌های ماژول جداگانه نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "import(): تفاوت export نام‌دار و default و رفتار live binding را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را export و در فایل دیگر import کنید."],
        "async function loadModule() {\n  const module = await import('./math.js');\n  console.log(module.add(2, 3));\n}\nawait loadModule();\n// JavaScript lesson 827: import()",
        "خروجی نمونه:\n5\nنکته: خروجی مثال درس «import()» را با مفهوم آن مقایسه کنید.",
        "مرزهای ماژول را واضح نگه دارید و از وابستگی چرخه‌ای و exportهای بیش از حد خودداری کنید.",
        "javascript");

    add(828,
        "Top-Level await",
        "این درس به موضوع «Top-Level await» در بخش ماژول‌ها می‌پردازد. ماژول‌های ES و CommonJS، export/import، نام‌ها، namespace، dynamic import و وابستگی‌های چرخه‌ای را می‌آموزید.",
        ["Top-Level await: سینتکس موردنظر را در قالب فایل‌های ماژول جداگانه نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Top-Level await: تفاوت export نام‌دار و default و رفتار live binding را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را export و در فایل دیگر import کنید."],
        "const value = await Promise.resolve('loaded');\nconsole.log(value);\n// JavaScript lesson 828: Top-Level await",
        "خروجی نمونه:\nloaded\nنکته: خروجی مثال درس «Top-Level await» را با مفهوم آن مقایسه کنید.",
        "مرزهای ماژول را واضح نگه دارید و از وابستگی چرخه‌ای و exportهای بیش از حد خودداری کنید.",
        "javascript");

    add(829,
        "Import Attributes",
        "این درس به موضوع «Import Attributes» در بخش ماژول‌ها می‌پردازد. ماژول‌های ES و CommonJS، export/import، نام‌ها، namespace، dynamic import و وابستگی‌های چرخه‌ای را می‌آموزید.",
        ["Import Attributes: سینتکس موردنظر را در قالب فایل‌های ماژول جداگانه نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Import Attributes: تفاوت export نام‌دار و default و رفتار live binding را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را export و در فایل دیگر import کنید."],
        "// app.js\nimport data from './data.json' with { type: 'json' };\nconsole.log(data);\n// JavaScript lesson 829: Import Attributes",
        "خروجی نمونه:\n{ name: 'Sara' }\nنکته: خروجی مثال درس «Import Attributes» را با مفهوم آن مقایسه کنید.",
        "مرزهای ماژول را واضح نگه دارید و از وابستگی چرخه‌ای و exportهای بیش از حد خودداری کنید.",
        "javascript");

    add(830,
        "Module Caching",
        "این درس به موضوع «Module Caching» در بخش ماژول‌ها می‌پردازد. ماژول‌های ES و CommonJS، export/import، نام‌ها، namespace، dynamic import و وابستگی‌های چرخه‌ای را می‌آموزید.",
        ["Module Caching: سینتکس موردنظر را در قالب فایل‌های ماژول جداگانه نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Module Caching: تفاوت export نام‌دار و default و رفتار live binding را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را export و در فایل دیگر import کنید."],
        "import { count } from './counter.js';\nimport { count as countAgain } from './counter.js';\nconsole.log(count, countAgain);\n// Each module is evaluated once and cached\n// JavaScript lesson 830: Module Caching",
        "خروجی نمونه:\n1 1\nنکته: خروجی مثال درس «Module Caching» را با مفهوم آن مقایسه کنید.",
        "مرزهای ماژول را واضح نگه دارید و از وابستگی چرخه‌ای و exportهای بیش از حد خودداری کنید.",
        "javascript");

    add(831,
        "Circular Dependencies",
        "این درس به موضوع «Circular Dependencies» در بخش ماژول‌ها می‌پردازد. ماژول‌های ES و CommonJS، export/import، نام‌ها، namespace، dynamic import و وابستگی‌های چرخه‌ای را می‌آموزید.",
        ["Circular Dependencies: سینتکس موردنظر را در قالب فایل‌های ماژول جداگانه نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Circular Dependencies: تفاوت export نام‌دار و default و رفتار live binding را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را export و در فایل دیگر import کنید."],
        "// a.js exports a function that reads b lazily\nexport function getB() {\n  return 'b is resolved at call time';\n}\nconsole.log(getB());\n// JavaScript lesson 831: Circular Dependencies",
        "خروجی نمونه:\nb is resolved at call time\nنکته: برای جلوگیری از مشکل در وابستگی چرخه‌ای، ارجاع را به زمان فراخوانی موکول کنید.",
        "مرزهای ماژول را واضح نگه دارید و از وابستگی چرخه‌ای و exportهای بیش از حد خودداری کنید.",
        "javascript");

    add(832,
        "Module Resolution",
        "این درس به موضوع «Module Resolution» در بخش ماژول‌ها می‌پردازد. ماژول‌های ES و CommonJS، export/import، نام‌ها، namespace، dynamic import و وابستگی‌های چرخه‌ای را می‌آموزید.",
        ["Module Resolution: سینتکس موردنظر را در قالب فایل‌های ماژول جداگانه نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Module Resolution: تفاوت export نام‌دار و default و رفتار live binding را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را export و در فایل دیگر import کنید."],
        "const graph = {\n  entry: './src/main.js',\n  imports: ['./utils.js', './api.js']\n};\nconsole.log('Entry:', graph.entry);\nconsole.log('Imports:', graph.imports.join(', '));\n// JavaScript lesson 832: Module Resolution",
        "خروجی نمونه:\nEntry: ./src/main.js\nImports: ./utils.js, ./api.js\nنکته: خروجی مثال درس «Module Resolution» را با مفهوم آن مقایسه کنید.",
        "مرزهای ماژول را واضح نگه دارید و از وابستگی چرخه‌ای و exportهای بیش از حد خودداری کنید.",
        "javascript");

    add(833,
        "Module Graph",
        "این درس به موضوع «Module Graph» در بخش ماژول‌ها می‌پردازد. ماژول‌های ES و CommonJS، export/import، نام‌ها، namespace، dynamic import و وابستگی‌های چرخه‌ای را می‌آموزید.",
        ["Module Graph: سینتکس موردنظر را در قالب فایل‌های ماژول جداگانه نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Module Graph: تفاوت export نام‌دار و default و رفتار live binding را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را export و در فایل دیگر import کنید."],
        "const graph = {\n  entry: './src/main.js',\n  imports: ['./utils.js', './api.js']\n};\nconsole.log('Entry:', graph.entry);\nconsole.log('Imports:', graph.imports.join(', '));\n// JavaScript lesson 833: Module Graph",
        "خروجی نمونه:\nEntry: ./src/main.js\nImports: ./utils.js, ./api.js\nنکته: خروجی مثال درس «Module Graph» را با مفهوم آن مقایسه کنید.",
        "مرزهای ماژول را واضح نگه دارید و از وابستگی چرخه‌ای و exportهای بیش از حد خودداری کنید.",
        "javascript");

    add(834,
        "JavaScript Modules in Browsers",
        "این درس به موضوع «JavaScript Modules in Browsers» در بخش ماژول‌ها می‌پردازد. ماژول‌های ES و CommonJS، export/import، نام‌ها، namespace، dynamic import و وابستگی‌های چرخه‌ای را می‌آموزید.",
        ["JavaScript Modules in Browsers: سینتکس موردنظر را در قالب فایل‌های ماژول جداگانه نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "JavaScript Modules in Browsers: تفاوت export نام‌دار و default و رفتار live binding را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را export و در فایل دیگر import کنید."],
        "// index.html\n// <script type=\"module\" src=\"./main.js\"></script>\nconst moduleUrl = new URL('./module.js', import.meta.url);\nconsole.log(moduleUrl.pathname);\n// JavaScript lesson 834: JavaScript Modules in Browsers",
        "خروجی نمونه:\n/module.js\nنکته: خروجی مثال درس «JavaScript Modules in Browsers» را با مفهوم آن مقایسه کنید.",
        "مرزهای ماژول را واضح نگه دارید و از وابستگی چرخه‌ای و exportهای بیش از حد خودداری کنید.",
        "javascript");

    add(835,
        "JavaScript Modules in Node.js",
        "این درس به موضوع «JavaScript Modules in Node.js» در بخش ماژول‌ها می‌پردازد. ماژول‌های ES و CommonJS، export/import، نام‌ها، namespace، dynamic import و وابستگی‌های چرخه‌ای را می‌آموزید.",
        ["JavaScript Modules in Node.js: سینتکس موردنظر را در قالب فایل‌های ماژول جداگانه نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "JavaScript Modules in Node.js: تفاوت export نام‌دار و default و رفتار live binding را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را export و در فایل دیگر import کنید."],
        "// package.json: \"type\": \"module\"\nimport { readFile } from 'node:fs/promises';\nconst text = await readFile(new URL('./data.txt', import.meta.url), 'utf8');\nconsole.log(typeof text);\n// JavaScript lesson 835: JavaScript Modules in Node.js",
        "خروجی نمونه:\nstring\nنکته: خروجی مثال درس «JavaScript Modules in Node.js» را با مفهوم آن مقایسه کنید.",
        "مرزهای ماژول را واضح نگه دارید و از وابستگی چرخه‌ای و exportهای بیش از حد خودداری کنید.",
        "javascript");

    add(836,
        "CommonJS Modules",
        "این درس به موضوع «CommonJS Modules» در بخش ماژول‌ها می‌پردازد. ماژول‌های ES و CommonJS، export/import، نام‌ها، namespace، dynamic import و وابستگی‌های چرخه‌ای را می‌آموزید.",
        ["CommonJS Modules: سینتکس موردنظر را در قالب فایل‌های ماژول جداگانه نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "CommonJS Modules: تفاوت export نام‌دار و default و رفتار live binding را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را export و در فایل دیگر import کنید."],
        "// CommonJS module\nconst path = require('node:path');\nconst value = path.basename('/tmp/file.txt');\nmodule.exports = { value };\nconsole.log(value);\n// JavaScript lesson 836: CommonJS Modules",
        "خروجی نمونه:\nfile.txt\nنکته: خروجی مثال درس «CommonJS Modules» را با مفهوم آن مقایسه کنید.",
        "مرزهای ماژول را واضح نگه دارید و از وابستگی چرخه‌ای و exportهای بیش از حد خودداری کنید.",
        "javascript");

    add(837,
        "CommonJS vs ES Modules",
        "این درس به موضوع «CommonJS vs ES Modules» در بخش ماژول‌ها می‌پردازد. ماژول‌های ES و CommonJS، export/import، نام‌ها، namespace، dynamic import و وابستگی‌های چرخه‌ای را می‌آموزید.",
        ["CommonJS vs ES Modules: سینتکس موردنظر را در قالب فایل‌های ماژول جداگانه نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "CommonJS vs ES Modules: تفاوت export نام‌دار و default و رفتار live binding را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را export و در فایل دیگر import کنید."],
        "// module.js\nconst moduleValue = 'private to this module';\nexport function getValue() { return moduleValue; }\nconsole.log(getValue());\n// JavaScript lesson 837: CommonJS vs ES Modules",
        "خروجی نمونه:\nprivate to this module\nنکته: خروجی مثال درس «CommonJS vs ES Modules» را با مفهوم آن مقایسه کنید.",
        "مرزهای ماژول را واضح نگه دارید و از وابستگی چرخه‌ای و exportهای بیش از حد خودداری کنید.",
        "javascript");

    add(838,
        "Module Bundling Concepts",
        "این درس به موضوع «Module Bundling Concepts» در بخش ماژول‌ها می‌پردازد. ماژول‌های ES و CommonJS، export/import، نام‌ها، namespace، dynamic import و وابستگی‌های چرخه‌ای را می‌آموزید.",
        ["Module Bundling Concepts: سینتکس موردنظر را در قالب فایل‌های ماژول جداگانه نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Module Bundling Concepts: تفاوت export نام‌دار و default و رفتار live binding را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را export و در فایل دیگر import کنید."],
        "const modules = ['math.js', 'ui.js', 'main.js'];\nconst bundle = modules.map(m => m.replace('.js', '')).join(' + ');\nconsole.log('Bundle contains: ' + bundle);\n// JavaScript lesson 838: Module Bundling Concepts",
        "خروجی نمونه:\nBundle contains: math + ui + main\nنکته: خروجی مثال درس «Module Bundling Concepts» را با مفهوم آن مقایسه کنید.",
        "مرزهای ماژول را واضح نگه دارید و از وابستگی چرخه‌ای و exportهای بیش از حد خودداری کنید.",
        "javascript");

    add(839,
        "Module Design Patterns",
        "این درس به موضوع «Module Design Patterns» در بخش ماژول‌ها می‌پردازد. ماژول‌های ES و CommonJS، export/import، نام‌ها، namespace، dynamic import و وابستگی‌های چرخه‌ای را می‌آموزید.",
        ["Module Design Patterns: سینتکس موردنظر را در قالب فایل‌های ماژول جداگانه نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Module Design Patterns: تفاوت export نام‌دار و default و رفتار live binding را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را export و در فایل دیگر import کنید."],
        "export function createLogger(prefix) {\n  return message => console.log(prefix + ': ' + message);\n}\nconst logger = createLogger('APP');\nlogger('started');\n// JavaScript lesson 839: Module Design Patterns",
        "خروجی نمونه:\nAPP: started\nنکته: خروجی مثال درس «Module Design Patterns» را با مفهوم آن مقایسه کنید.",
        "مرزهای ماژول را واضح نگه دارید و از وابستگی چرخه‌ای و exportهای بیش از حد خودداری کنید.",
        "javascript");

})();
