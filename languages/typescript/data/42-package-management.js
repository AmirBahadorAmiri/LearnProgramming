(function () {
    const add = typescriptGroup("42. Package Management and Publishing");

    add(918,
        "JavaScript Package Ecosystem",
        "JavaScript Package Ecosystem: مدیریت بسته در TypeScript با npm، yarn و pnpm، تعریف package.json، نسخه‌بندی معنایی و انتشار کتابخانه‌ها انجام می‌شود.",
        ["JavaScript Package Ecosystem: package.json وابستگی‌ها، scriptها، ورودی‌ها و نوع‌ها را تعیین می‌کند و lockfile نسخه‌های نصب‌شده را تثبیت می‌کند.", "JavaScript Package Ecosystem: کتابخانه‌های TypeScript با تولید JavaScript و فایل‌های .d.ts و تعریف exports منتشر می‌شوند و npm audit امنیت وابستگی‌ها را بررسی می‌کند.", "این درس بخشی از «42. Package Management and Publishing» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// JavaScript Package Ecosystem\n// npm install typescript --save-dev\n// yarn add -D typescript\n// pnpm add -D typescript\nconsole.log(\"package manager ready\");",
        "package manager ready",
        "نسخهٔ TypeScript و @types را هماهنگ نگه دار، از semantic versioning پیروی کن و قبل از انتشار خروجی dist را بررسی کن. (تمرین «JavaScript Package Ecosystem» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(919,
        "npm",
        "npm: مدیریت بسته در TypeScript با npm، yarn و pnpm، تعریف package.json، نسخه‌بندی معنایی و انتشار کتابخانه‌ها انجام می‌شود.",
        ["npm: package.json وابستگی‌ها، scriptها، ورودی‌ها و نوع‌ها را تعیین می‌کند و lockfile نسخه‌های نصب‌شده را تثبیت می‌کند.", "npm: کتابخانه‌های TypeScript با تولید JavaScript و فایل‌های .d.ts و تعریف exports منتشر می‌شوند و npm audit امنیت وابستگی‌ها را بررسی می‌کند.", "این درس بخشی از «42. Package Management and Publishing» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// npm\n// npm install typescript --save-dev\n// yarn add -D typescript\n// pnpm add -D typescript\nconsole.log(\"package manager ready\");",
        "package manager ready",
        "نسخهٔ TypeScript و @types را هماهنگ نگه دار، از semantic versioning پیروی کن و قبل از انتشار خروجی dist را بررسی کن. (تمرین «npm» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(920,
        "yarn",
        "yarn: مدیریت بسته در TypeScript با npm، yarn و pnpm، تعریف package.json، نسخه‌بندی معنایی و انتشار کتابخانه‌ها انجام می‌شود.",
        ["yarn: package.json وابستگی‌ها، scriptها، ورودی‌ها و نوع‌ها را تعیین می‌کند و lockfile نسخه‌های نصب‌شده را تثبیت می‌کند.", "yarn: کتابخانه‌های TypeScript با تولید JavaScript و فایل‌های .d.ts و تعریف exports منتشر می‌شوند و npm audit امنیت وابستگی‌ها را بررسی می‌کند.", "این درس بخشی از «42. Package Management and Publishing» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// yarn\n// npm install typescript --save-dev\n// yarn add -D typescript\n// pnpm add -D typescript\nconsole.log(\"package manager ready\");",
        "package manager ready",
        "نسخهٔ TypeScript و @types را هماهنگ نگه دار، از semantic versioning پیروی کن و قبل از انتشار خروجی dist را بررسی کن. (تمرین «yarn» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(921,
        "pnpm",
        "pnpm: مدیریت بسته در TypeScript با npm، yarn و pnpm، تعریف package.json، نسخه‌بندی معنایی و انتشار کتابخانه‌ها انجام می‌شود.",
        ["pnpm: package.json وابستگی‌ها، scriptها، ورودی‌ها و نوع‌ها را تعیین می‌کند و lockfile نسخه‌های نصب‌شده را تثبیت می‌کند.", "pnpm: کتابخانه‌های TypeScript با تولید JavaScript و فایل‌های .d.ts و تعریف exports منتشر می‌شوند و npm audit امنیت وابستگی‌ها را بررسی می‌کند.", "این درس بخشی از «42. Package Management and Publishing» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// pnpm\n// npm install typescript --save-dev\n// yarn add -D typescript\n// pnpm add -D typescript\nconsole.log(\"package manager ready\");",
        "package manager ready",
        "نسخهٔ TypeScript و @types را هماهنگ نگه دار، از semantic versioning پیروی کن و قبل از انتشار خروجی dist را بررسی کن. (تمرین «pnpm» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(922,
        "package.json",
        "package.json: مدیریت بسته در TypeScript با npm، yarn و pnpm، تعریف package.json، نسخه‌بندی معنایی و انتشار کتابخانه‌ها انجام می‌شود.",
        ["package.json: package.json وابستگی‌ها، scriptها، ورودی‌ها و نوع‌ها را تعیین می‌کند و lockfile نسخه‌های نصب‌شده را تثبیت می‌کند.", "package.json: کتابخانه‌های TypeScript با تولید JavaScript و فایل‌های .d.ts و تعریف exports منتشر می‌شوند و npm audit امنیت وابستگی‌ها را بررسی می‌کند.", "این درس بخشی از «42. Package Management and Publishing» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// package.json\nconst pkg = {\n  name: \"demo\",\n  version: \"1.2.0\",\n  devDependencies: { typescript: \"^5.0.0\" }\n};\nconsole.log(pkg.name, pkg.version, pkg.devDependencies.typescript);",
        "demo 1.2.0 ^5.0.0",
        "نسخهٔ TypeScript و @types را هماهنگ نگه دار، از semantic versioning پیروی کن و قبل از انتشار خروجی dist را بررسی کن. (تمرین «package.json» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(923,
        "package-lock.json",
        "package-lock.json: مدیریت بسته در TypeScript با npm، yarn و pnpm، تعریف package.json، نسخه‌بندی معنایی و انتشار کتابخانه‌ها انجام می‌شود.",
        ["package-lock.json: package.json وابستگی‌ها، scriptها، ورودی‌ها و نوع‌ها را تعیین می‌کند و lockfile نسخه‌های نصب‌شده را تثبیت می‌کند.", "package-lock.json: کتابخانه‌های TypeScript با تولید JavaScript و فایل‌های .d.ts و تعریف exports منتشر می‌شوند و npm audit امنیت وابستگی‌ها را بررسی می‌کند.", "این درس بخشی از «42. Package Management and Publishing» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// package-lock.json\nconst pkg = {\n  name: \"demo\",\n  version: \"1.2.0\",\n  devDependencies: { typescript: \"^5.0.0\" }\n};\nconsole.log(pkg.name, pkg.version, pkg.devDependencies.typescript);",
        "demo 1.2.0 ^5.0.0",
        "نسخهٔ TypeScript و @types را هماهنگ نگه دار، از semantic versioning پیروی کن و قبل از انتشار خروجی dist را بررسی کن. (تمرین «package-lock.json» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(924,
        "Semantic Versioning",
        "Semantic Versioning: مدیریت بسته در TypeScript با npm، yarn و pnpm، تعریف package.json، نسخه‌بندی معنایی و انتشار کتابخانه‌ها انجام می‌شود.",
        ["Semantic Versioning: package.json وابستگی‌ها، scriptها، ورودی‌ها و نوع‌ها را تعیین می‌کند و lockfile نسخه‌های نصب‌شده را تثبیت می‌کند.", "Semantic Versioning: کتابخانه‌های TypeScript با تولید JavaScript و فایل‌های .d.ts و تعریف exports منتشر می‌شوند و npm audit امنیت وابستگی‌ها را بررسی می‌کند.", "این درس بخشی از «42. Package Management and Publishing» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Semantic Versioning\nconst pkg = {\n  name: \"demo\",\n  version: \"1.2.0\",\n  devDependencies: { typescript: \"^5.0.0\" }\n};\nconsole.log(pkg.name, pkg.version, pkg.devDependencies.typescript);",
        "demo 1.2.0 ^5.0.0",
        "نسخهٔ TypeScript و @types را هماهنگ نگه دار، از semantic versioning پیروی کن و قبل از انتشار خروجی dist را بررسی کن. (تمرین «Semantic Versioning» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(925,
        "Dependencies and DevDependencies",
        "Dependencies and DevDependencies: مدیریت بسته در TypeScript با npm، yarn و pnpm، تعریف package.json، نسخه‌بندی معنایی و انتشار کتابخانه‌ها انجام می‌شود.",
        ["Dependencies and DevDependencies: package.json وابستگی‌ها، scriptها، ورودی‌ها و نوع‌ها را تعیین می‌کند و lockfile نسخه‌های نصب‌شده را تثبیت می‌کند.", "Dependencies and DevDependencies: کتابخانه‌های TypeScript با تولید JavaScript و فایل‌های .d.ts و تعریف exports منتشر می‌شوند و npm audit امنیت وابستگی‌ها را بررسی می‌کند.", "این درس بخشی از «42. Package Management and Publishing» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Dependencies and DevDependencies\nconst pkg = {\n  name: \"demo\",\n  version: \"1.2.0\",\n  devDependencies: { typescript: \"^5.0.0\" }\n};\nconsole.log(pkg.name, pkg.version, pkg.devDependencies.typescript);",
        "demo 1.2.0 ^5.0.0",
        "نسخهٔ TypeScript و @types را هماهنگ نگه دار، از semantic versioning پیروی کن و قبل از انتشار خروجی dist را بررسی کن. (تمرین «Dependencies and DevDependencies» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(926,
        "Installing TypeScript Packages",
        "Installing TypeScript Packages: مدیریت بسته در TypeScript با npm، yarn و pnpm، تعریف package.json، نسخه‌بندی معنایی و انتشار کتابخانه‌ها انجام می‌شود.",
        ["Installing TypeScript Packages: package.json وابستگی‌ها، scriptها، ورودی‌ها و نوع‌ها را تعیین می‌کند و lockfile نسخه‌های نصب‌شده را تثبیت می‌کند.", "Installing TypeScript Packages: کتابخانه‌های TypeScript با تولید JavaScript و فایل‌های .d.ts و تعریف exports منتشر می‌شوند و npm audit امنیت وابستگی‌ها را بررسی می‌کند.", "این درس بخشی از «42. Package Management and Publishing» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Installing TypeScript Packages\n// npm install typescript --save-dev\n// yarn add -D typescript\n// pnpm add -D typescript\nconsole.log(\"package manager ready\");",
        "package manager ready",
        "نسخهٔ TypeScript و @types را هماهنگ نگه دار، از semantic versioning پیروی کن و قبل از انتشار خروجی dist را بررسی کن. (تمرین «Installing TypeScript Packages» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(927,
        "Managing Type Definitions",
        "Managing Type Definitions: مدیریت بسته در TypeScript با npm، yarn و pnpm، تعریف package.json، نسخه‌بندی معنایی و انتشار کتابخانه‌ها انجام می‌شود.",
        ["Managing Type Definitions: package.json وابستگی‌ها، scriptها، ورودی‌ها و نوع‌ها را تعیین می‌کند و lockfile نسخه‌های نصب‌شده را تثبیت می‌کند.", "Managing Type Definitions: کتابخانه‌های TypeScript با تولید JavaScript و فایل‌های .d.ts و تعریف exports منتشر می‌شوند و npm audit امنیت وابستگی‌ها را بررسی می‌کند.", "این درس بخشی از «42. Package Management and Publishing» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Managing Type Definitions\nconst types = [\"@types/node\"];\nconsole.log(types[0]);",
        "@types/node",
        "نسخهٔ TypeScript و @types را هماهنگ نگه دار، از semantic versioning پیروی کن و قبل از انتشار خروجی dist را بررسی کن. (تمرین «Managing Type Definitions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(928,
        "Creating TypeScript Libraries",
        "Creating TypeScript Libraries: مدیریت بسته در TypeScript با npm، yarn و pnpm، تعریف package.json، نسخه‌بندی معنایی و انتشار کتابخانه‌ها انجام می‌شود.",
        ["Creating TypeScript Libraries: package.json وابستگی‌ها، scriptها، ورودی‌ها و نوع‌ها را تعیین می‌کند و lockfile نسخه‌های نصب‌شده را تثبیت می‌کند.", "Creating TypeScript Libraries: کتابخانه‌های TypeScript با تولید JavaScript و فایل‌های .d.ts و تعریف exports منتشر می‌شوند و npm audit امنیت وابستگی‌ها را بررسی می‌کند.", "این درس بخشی از «42. Package Management and Publishing» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Creating TypeScript Libraries\n// src/index.ts\nexport function add(a: number, b: number): number { return a + b; }\n// tsconfig: declaration true, outDir dist\nconsole.log(\"library builds to dist/index.js and dist/index.d.ts\");",
        "library builds to dist/index.js and dist/index.d.ts",
        "نسخهٔ TypeScript و @types را هماهنگ نگه دار، از semantic versioning پیروی کن و قبل از انتشار خروجی dist را بررسی کن. (تمرین «Creating TypeScript Libraries» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(929,
        "Library Project Structure",
        "Library Project Structure: مدیریت بسته در TypeScript با npm، yarn و pnpm، تعریف package.json، نسخه‌بندی معنایی و انتشار کتابخانه‌ها انجام می‌شود.",
        ["Library Project Structure: package.json وابستگی‌ها، scriptها، ورودی‌ها و نوع‌ها را تعیین می‌کند و lockfile نسخه‌های نصب‌شده را تثبیت می‌کند.", "Library Project Structure: کتابخانه‌های TypeScript با تولید JavaScript و فایل‌های .d.ts و تعریف exports منتشر می‌شوند و npm audit امنیت وابستگی‌ها را بررسی می‌کند.", "این درس بخشی از «42. Package Management and Publishing» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Library Project Structure\n// src/index.ts\nexport function add(a: number, b: number): number { return a + b; }\n// tsconfig: declaration true, outDir dist\nconsole.log(\"library builds to dist/index.js and dist/index.d.ts\");",
        "library builds to dist/index.js and dist/index.d.ts",
        "نسخهٔ TypeScript و @types را هماهنگ نگه دار، از semantic versioning پیروی کن و قبل از انتشار خروجی dist را بررسی کن. (تمرین «Library Project Structure» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(930,
        "Library Build Configuration",
        "Library Build Configuration: مدیریت بسته در TypeScript با npm، yarn و pnpm، تعریف package.json، نسخه‌بندی معنایی و انتشار کتابخانه‌ها انجام می‌شود.",
        ["Library Build Configuration: package.json وابستگی‌ها، scriptها، ورودی‌ها و نوع‌ها را تعیین می‌کند و lockfile نسخه‌های نصب‌شده را تثبیت می‌کند.", "Library Build Configuration: کتابخانه‌های TypeScript با تولید JavaScript و فایل‌های .d.ts و تعریف exports منتشر می‌شوند و npm audit امنیت وابستگی‌ها را بررسی می‌کند.", "این درس بخشی از «42. Package Management and Publishing» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Library Build Configuration\n// src/index.ts\nexport function add(a: number, b: number): number { return a + b; }\n// tsconfig: declaration true, outDir dist\nconsole.log(\"library builds to dist/index.js and dist/index.d.ts\");",
        "library builds to dist/index.js and dist/index.d.ts",
        "نسخهٔ TypeScript و @types را هماهنگ نگه دار، از semantic versioning پیروی کن و قبل از انتشار خروجی dist را بررسی کن. (تمرین «Library Build Configuration» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(931,
        "Generating JavaScript Output",
        "Generating JavaScript Output: مدیریت بسته در TypeScript با npm، yarn و pnpm، تعریف package.json، نسخه‌بندی معنایی و انتشار کتابخانه‌ها انجام می‌شود.",
        ["Generating JavaScript Output: package.json وابستگی‌ها، scriptها، ورودی‌ها و نوع‌ها را تعیین می‌کند و lockfile نسخه‌های نصب‌شده را تثبیت می‌کند.", "Generating JavaScript Output: کتابخانه‌های TypeScript با تولید JavaScript و فایل‌های .d.ts و تعریف exports منتشر می‌شوند و npm audit امنیت وابستگی‌ها را بررسی می‌کند.", "این درس بخشی از «42. Package Management and Publishing» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Generating JavaScript Output\n// src/index.ts\nexport function add(a: number, b: number): number { return a + b; }\n// tsconfig: declaration true, outDir dist\nconsole.log(\"library builds to dist/index.js and dist/index.d.ts\");",
        "library builds to dist/index.js and dist/index.d.ts",
        "نسخهٔ TypeScript و @types را هماهنگ نگه دار، از semantic versioning پیروی کن و قبل از انتشار خروجی dist را بررسی کن. (تمرین «Generating JavaScript Output» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(932,
        "Generating Declaration Files",
        "Generating Declaration Files: مدیریت بسته در TypeScript با npm، yarn و pnpm، تعریف package.json، نسخه‌بندی معنایی و انتشار کتابخانه‌ها انجام می‌شود.",
        ["Generating Declaration Files: package.json وابستگی‌ها، scriptها، ورودی‌ها و نوع‌ها را تعیین می‌کند و lockfile نسخه‌های نصب‌شده را تثبیت می‌کند.", "Generating Declaration Files: کتابخانه‌های TypeScript با تولید JavaScript و فایل‌های .d.ts و تعریف exports منتشر می‌شوند و npm audit امنیت وابستگی‌ها را بررسی می‌کند.", "این درس بخشی از «42. Package Management and Publishing» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Generating Declaration Files\n// src/index.ts\nexport function add(a: number, b: number): number { return a + b; }\n// tsconfig: declaration true, outDir dist\nconsole.log(\"library builds to dist/index.js and dist/index.d.ts\");",
        "library builds to dist/index.js and dist/index.d.ts",
        "نسخهٔ TypeScript و @types را هماهنگ نگه دار، از semantic versioning پیروی کن و قبل از انتشار خروجی dist را بررسی کن. (تمرین «Generating Declaration Files» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(933,
        "Package Entry Points",
        "Package Entry Points: مدیریت بسته در TypeScript با npm، yarn و pnpm، تعریف package.json، نسخه‌بندی معنایی و انتشار کتابخانه‌ها انجام می‌شود.",
        ["Package Entry Points: package.json وابستگی‌ها، scriptها، ورودی‌ها و نوع‌ها را تعیین می‌کند و lockfile نسخه‌های نصب‌شده را تثبیت می‌کند.", "Package Entry Points: کتابخانه‌های TypeScript با تولید JavaScript و فایل‌های .d.ts و تعریف exports منتشر می‌شوند و npm audit امنیت وابستگی‌ها را بررسی می‌کند.", "این درس بخشی از «42. Package Management and Publishing» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Package Entry Points\nconst entry = \"./dist/index.js\";\nconsole.log(\"entry:\", entry);",
        "entry: ./dist/index.js",
        "نسخهٔ TypeScript و @types را هماهنگ نگه دار، از semantic versioning پیروی کن و قبل از انتشار خروجی dist را بررسی کن. (تمرین «Package Entry Points» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(934,
        "package.json exports",
        "package.json exports: مدیریت بسته در TypeScript با npm، yarn و pnpm، تعریف package.json، نسخه‌بندی معنایی و انتشار کتابخانه‌ها انجام می‌شود.",
        ["package.json exports: package.json وابستگی‌ها، scriptها، ورودی‌ها و نوع‌ها را تعیین می‌کند و lockfile نسخه‌های نصب‌شده را تثبیت می‌کند.", "package.json exports: کتابخانه‌های TypeScript با تولید JavaScript و فایل‌های .d.ts و تعریف exports منتشر می‌شوند و npm audit امنیت وابستگی‌ها را بررسی می‌کند.", "این درس بخشی از «42. Package Management and Publishing» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// package.json exports\nconst entry = \"./dist/index.js\";\nconsole.log(\"entry:\", entry);",
        "entry: ./dist/index.js",
        "نسخهٔ TypeScript و @types را هماهنگ نگه دار، از semantic versioning پیروی کن و قبل از انتشار خروجی dist را بررسی کن. (تمرین «package.json exports» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(935,
        "Publishing to npm",
        "Publishing to npm: مدیریت بسته در TypeScript با npm، yarn و pnpm، تعریف package.json، نسخه‌بندی معنایی و انتشار کتابخانه‌ها انجام می‌شود.",
        ["Publishing to npm: package.json وابستگی‌ها، scriptها، ورودی‌ها و نوع‌ها را تعیین می‌کند و lockfile نسخه‌های نصب‌شده را تثبیت می‌کند.", "Publishing to npm: کتابخانه‌های TypeScript با تولید JavaScript و فایل‌های .d.ts و تعریف exports منتشر می‌شوند و npm audit امنیت وابستگی‌ها را بررسی می‌کند.", "این درس بخشی از «42. Package Management and Publishing» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Publishing to npm\n// npm version patch && npm publish\nconst packageVersion = \"1.2.1\";\nconsole.log(\"published\", packageVersion);",
        "published 1.2.1",
        "نسخهٔ TypeScript و @types را هماهنگ نگه دار، از semantic versioning پیروی کن و قبل از انتشار خروجی dist را بررسی کن. (تمرین «Publishing to npm» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(936,
        "Versioning Packages",
        "Versioning Packages: مدیریت بسته در TypeScript با npm، yarn و pnpm، تعریف package.json، نسخه‌بندی معنایی و انتشار کتابخانه‌ها انجام می‌شود.",
        ["Versioning Packages: package.json وابستگی‌ها، scriptها، ورودی‌ها و نوع‌ها را تعیین می‌کند و lockfile نسخه‌های نصب‌شده را تثبیت می‌کند.", "Versioning Packages: کتابخانه‌های TypeScript با تولید JavaScript و فایل‌های .d.ts و تعریف exports منتشر می‌شوند و npm audit امنیت وابستگی‌ها را بررسی می‌کند.", "این درس بخشی از «42. Package Management and Publishing» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Versioning Packages\n// npm version patch && npm publish\nconst packageVersion = \"1.2.1\";\nconsole.log(\"published\", packageVersion);",
        "published 1.2.1",
        "نسخهٔ TypeScript و @types را هماهنگ نگه دار، از semantic versioning پیروی کن و قبل از انتشار خروجی dist را بررسی کن. (تمرین «Versioning Packages» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(937,
        "Maintaining TypeScript Packages",
        "Maintaining TypeScript Packages: مدیریت بسته در TypeScript با npm، yarn و pnpm، تعریف package.json، نسخه‌بندی معنایی و انتشار کتابخانه‌ها انجام می‌شود.",
        ["Maintaining TypeScript Packages: package.json وابستگی‌ها، scriptها، ورودی‌ها و نوع‌ها را تعیین می‌کند و lockfile نسخه‌های نصب‌شده را تثبیت می‌کند.", "Maintaining TypeScript Packages: کتابخانه‌های TypeScript با تولید JavaScript و فایل‌های .d.ts و تعریف exports منتشر می‌شوند و npm audit امنیت وابستگی‌ها را بررسی می‌کند.", "این درس بخشی از «42. Package Management and Publishing» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Maintaining TypeScript Packages\n// npm version patch && npm publish\nconst packageVersion = \"1.2.1\";\nconsole.log(\"published\", packageVersion);",
        "published 1.2.1",
        "نسخهٔ TypeScript و @types را هماهنگ نگه دار، از semantic versioning پیروی کن و قبل از انتشار خروجی dist را بررسی کن. (تمرین «Maintaining TypeScript Packages» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(938,
        "Package Security",
        "Package Security: مدیریت بسته در TypeScript با npm، yarn و pnpm، تعریف package.json، نسخه‌بندی معنایی و انتشار کتابخانه‌ها انجام می‌شود.",
        ["Package Security: package.json وابستگی‌ها، scriptها، ورودی‌ها و نوع‌ها را تعیین می‌کند و lockfile نسخه‌های نصب‌شده را تثبیت می‌کند.", "Package Security: کتابخانه‌های TypeScript با تولید JavaScript و فایل‌های .d.ts و تعریف exports منتشر می‌شوند و npm audit امنیت وابستگی‌ها را بررسی می‌کند.", "این درس بخشی از «42. Package Management and Publishing» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Package Security\n// npm audit --omit=dev\nconsole.log(\"audit checks known vulnerabilities\");",
        "audit checks known vulnerabilities",
        "نسخهٔ TypeScript و @types را هماهنگ نگه دار، از semantic versioning پیروی کن و قبل از انتشار خروجی dist را بررسی کن. (تمرین «Package Security» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
