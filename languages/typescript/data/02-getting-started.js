(function () {
    const add = typescriptGroup("02. Getting Started");

    add(16,
        "TypeScript Requirements",
        "TypeScript Requirements: این بخش پیش‌نیازها، نصب Node.js و TypeScript، ابزار tsc، Playground، VS Code و ساخت اولین پروژه را پوشش می‌دهد.",
        ["TypeScript Requirements: TypeScript به Node.js و npm برای نصب و اجرا نیاز دارد؛ هرچند کامپایلر را می‌توان به‌صورت سراسری یا محلی در پروژه نصب کرد.", "TypeScript Requirements: فایل‌های .ts با tsc به .js تبدیل می‌شوند یا با ابزارهایی مانند ts-node و tsx مستقیماً اجرا می‌شوند.", "این درس بخشی از «02. Getting Started» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TypeScript Requirements\nconst nodeReady = true;\nconsole.log(\"Node.js ready:\", nodeReady);",
        "Node.js ready: true",
        "برای شروع یک پوشهٔ پروژه بساز، فایل tsconfig.json را اضافه کن و اولین برنامه را با tsc کامپایل کن. (تمرین «TypeScript Requirements» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(17,
        "JavaScript Prerequisites",
        "JavaScript Prerequisites: این بخش پیش‌نیازها، نصب Node.js و TypeScript، ابزار tsc، Playground، VS Code و ساخت اولین پروژه را پوشش می‌دهد.",
        ["JavaScript Prerequisites: TypeScript به Node.js و npm برای نصب و اجرا نیاز دارد؛ هرچند کامپایلر را می‌توان به‌صورت سراسری یا محلی در پروژه نصب کرد.", "JavaScript Prerequisites: فایل‌های .ts با tsc به .js تبدیل می‌شوند یا با ابزارهایی مانند ts-node و tsx مستقیماً اجرا می‌شوند.", "این درس بخشی از «02. Getting Started» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// JavaScript Prerequisites\nconst nodeReady = true;\nconsole.log(\"Node.js ready:\", nodeReady);",
        "Node.js ready: true",
        "برای شروع یک پوشهٔ پروژه بساز، فایل tsconfig.json را اضافه کن و اولین برنامه را با tsc کامپایل کن. (تمرین «JavaScript Prerequisites» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(18,
        "Installing Node.js",
        "Installing Node.js: این بخش پیش‌نیازها، نصب Node.js و TypeScript، ابزار tsc، Playground، VS Code و ساخت اولین پروژه را پوشش می‌دهد.",
        ["Installing Node.js: TypeScript به Node.js و npm برای نصب و اجرا نیاز دارد؛ هرچند کامپایلر را می‌توان به‌صورت سراسری یا محلی در پروژه نصب کرد.", "Installing Node.js: فایل‌های .ts با tsc به .js تبدیل می‌شوند یا با ابزارهایی مانند ts-node و tsx مستقیماً اجرا می‌شوند.", "این درس بخشی از «02. Getting Started» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Installing Node.js\nconst nodeReady = true;\nconsole.log(\"Node.js ready:\", nodeReady);",
        "Node.js ready: true",
        "برای شروع یک پوشهٔ پروژه بساز، فایل tsconfig.json را اضافه کن و اولین برنامه را با tsc کامپایل کن. (تمرین «Installing Node.js» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(19,
        "Installing TypeScript",
        "Installing TypeScript: این بخش پیش‌نیازها، نصب Node.js و TypeScript، ابزار tsc، Playground، VS Code و ساخت اولین پروژه را پوشش می‌دهد.",
        ["Installing TypeScript: TypeScript به Node.js و npm برای نصب و اجرا نیاز دارد؛ هرچند کامپایلر را می‌توان به‌صورت سراسری یا محلی در پروژه نصب کرد.", "Installing TypeScript: فایل‌های .ts با tsc به .js تبدیل می‌شوند یا با ابزارهایی مانند ts-node و tsx مستقیماً اجرا می‌شوند.", "این درس بخشی از «02. Getting Started» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Installing TypeScript\n// npm install -g typescript\n// npm install --save-dev typescript\nconsole.log(\"TypeScript installed\");",
        "TypeScript installed",
        "برای شروع یک پوشهٔ پروژه بساز، فایل tsconfig.json را اضافه کن و اولین برنامه را با tsc کامپایل کن. (تمرین «Installing TypeScript» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(20,
        "Installing TypeScript Globally",
        "Installing TypeScript Globally: این بخش پیش‌نیازها، نصب Node.js و TypeScript، ابزار tsc، Playground، VS Code و ساخت اولین پروژه را پوشش می‌دهد.",
        ["Installing TypeScript Globally: TypeScript به Node.js و npm برای نصب و اجرا نیاز دارد؛ هرچند کامپایلر را می‌توان به‌صورت سراسری یا محلی در پروژه نصب کرد.", "Installing TypeScript Globally: فایل‌های .ts با tsc به .js تبدیل می‌شوند یا با ابزارهایی مانند ts-node و tsx مستقیماً اجرا می‌شوند.", "این درس بخشی از «02. Getting Started» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Installing TypeScript Globally\n// npm install -g typescript\n// npm install --save-dev typescript\nconsole.log(\"TypeScript installed\");",
        "TypeScript installed",
        "برای شروع یک پوشهٔ پروژه بساز، فایل tsconfig.json را اضافه کن و اولین برنامه را با tsc کامپایل کن. (تمرین «Installing TypeScript Globally» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(21,
        "Installing TypeScript Locally",
        "Installing TypeScript Locally: این بخش پیش‌نیازها، نصب Node.js و TypeScript، ابزار tsc، Playground، VS Code و ساخت اولین پروژه را پوشش می‌دهد.",
        ["Installing TypeScript Locally: TypeScript به Node.js و npm برای نصب و اجرا نیاز دارد؛ هرچند کامپایلر را می‌توان به‌صورت سراسری یا محلی در پروژه نصب کرد.", "Installing TypeScript Locally: فایل‌های .ts با tsc به .js تبدیل می‌شوند یا با ابزارهایی مانند ts-node و tsx مستقیماً اجرا می‌شوند.", "این درس بخشی از «02. Getting Started» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Installing TypeScript Locally\n// npm install -g typescript\n// npm install --save-dev typescript\nconsole.log(\"TypeScript installed\");",
        "TypeScript installed",
        "برای شروع یک پوشهٔ پروژه بساز، فایل tsconfig.json را اضافه کن و اولین برنامه را با tsc کامپایل کن. (تمرین «Installing TypeScript Locally» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(22,
        "TypeScript Compiler (tsc)",
        "TypeScript Compiler (tsc): این بخش پیش‌نیازها، نصب Node.js و TypeScript، ابزار tsc، Playground، VS Code و ساخت اولین پروژه را پوشش می‌دهد.",
        ["TypeScript Compiler (tsc): TypeScript به Node.js و npm برای نصب و اجرا نیاز دارد؛ هرچند کامپایلر را می‌توان به‌صورت سراسری یا محلی در پروژه نصب کرد.", "TypeScript Compiler (tsc): فایل‌های .ts با tsc به .js تبدیل می‌شوند یا با ابزارهایی مانند ts-node و tsx مستقیماً اجرا می‌شوند.", "این درس بخشی از «02. Getting Started» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TypeScript Compiler (tsc)\n// tsc index.ts && node index.js\nconst message: string = \"Compiled JavaScript runs\";\nconsole.log(message);",
        "Compiled JavaScript runs",
        "برای شروع یک پوشهٔ پروژه بساز، فایل tsconfig.json را اضافه کن و اولین برنامه را با tsc کامپایل کن. (تمرین «TypeScript Compiler (tsc)» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(23,
        "TypeScript Playground",
        "TypeScript Playground: این بخش پیش‌نیازها، نصب Node.js و TypeScript، ابزار tsc، Playground، VS Code و ساخت اولین پروژه را پوشش می‌دهد.",
        ["TypeScript Playground: TypeScript به Node.js و npm برای نصب و اجرا نیاز دارد؛ هرچند کامپایلر را می‌توان به‌صورت سراسری یا محلی در پروژه نصب کرد.", "TypeScript Playground: فایل‌های .ts با tsc به .js تبدیل می‌شوند یا با ابزارهایی مانند ts-node و tsx مستقیماً اجرا می‌شوند.", "این درس بخشی از «02. Getting Started» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TypeScript Playground\nconst editor: string = \"VS Code\";\nconsole.log(editor, \"with TypeScript support\");",
        "VS Code with TypeScript support",
        "برای شروع یک پوشهٔ پروژه بساز، فایل tsconfig.json را اضافه کن و اولین برنامه را با tsc کامپایل کن. (تمرین «TypeScript Playground» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(24,
        "TypeScript with Visual Studio Code",
        "TypeScript with Visual Studio Code: این بخش پیش‌نیازها، نصب Node.js و TypeScript، ابزار tsc، Playground، VS Code و ساخت اولین پروژه را پوشش می‌دهد.",
        ["TypeScript with Visual Studio Code: TypeScript به Node.js و npm برای نصب و اجرا نیاز دارد؛ هرچند کامپایلر را می‌توان به‌صورت سراسری یا محلی در پروژه نصب کرد.", "TypeScript with Visual Studio Code: فایل‌های .ts با tsc به .js تبدیل می‌شوند یا با ابزارهایی مانند ts-node و tsx مستقیماً اجرا می‌شوند.", "این درس بخشی از «02. Getting Started» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TypeScript with Visual Studio Code\nconst editor: string = \"VS Code\";\nconsole.log(editor, \"with TypeScript support\");",
        "VS Code with TypeScript support",
        "برای شروع یک پوشهٔ پروژه بساز، فایل tsconfig.json را اضافه کن و اولین برنامه را با tsc کامپایل کن. (تمرین «TypeScript with Visual Studio Code» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(25,
        "TypeScript Development Environment",
        "TypeScript Development Environment: این بخش پیش‌نیازها، نصب Node.js و TypeScript، ابزار tsc، Playground، VS Code و ساخت اولین پروژه را پوشش می‌دهد.",
        ["TypeScript Development Environment: TypeScript به Node.js و npm برای نصب و اجرا نیاز دارد؛ هرچند کامپایلر را می‌توان به‌صورت سراسری یا محلی در پروژه نصب کرد.", "TypeScript Development Environment: فایل‌های .ts با tsc به .js تبدیل می‌شوند یا با ابزارهایی مانند ts-node و tsx مستقیماً اجرا می‌شوند.", "این درس بخشی از «02. Getting Started» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TypeScript Development Environment\nconst editor: string = \"VS Code\";\nconsole.log(editor, \"with TypeScript support\");",
        "VS Code with TypeScript support",
        "برای شروع یک پوشهٔ پروژه بساز، فایل tsconfig.json را اضافه کن و اولین برنامه را با tsc کامپایل کن. (تمرین «TypeScript Development Environment» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(26,
        "Creating a TypeScript Project",
        "Creating a TypeScript Project: این بخش پیش‌نیازها، نصب Node.js و TypeScript، ابزار tsc، Playground، VS Code و ساخت اولین پروژه را پوشش می‌دهد.",
        ["Creating a TypeScript Project: TypeScript به Node.js و npm برای نصب و اجرا نیاز دارد؛ هرچند کامپایلر را می‌توان به‌صورت سراسری یا محلی در پروژه نصب کرد.", "Creating a TypeScript Project: فایل‌های .ts با tsc به .js تبدیل می‌شوند یا با ابزارهایی مانند ts-node و tsx مستقیماً اجرا می‌شوند.", "این درس بخشی از «02. Getting Started» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Creating a TypeScript Project\n// src/index.ts\nconst fileName: string = \"index.ts\";\nconsole.log(\"Created\", fileName);",
        "Created index.ts",
        "برای شروع یک پوشهٔ پروژه بساز، فایل tsconfig.json را اضافه کن و اولین برنامه را با tsc کامپایل کن. (تمرین «Creating a TypeScript Project» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(27,
        "Creating TypeScript Files",
        "Creating TypeScript Files: این بخش پیش‌نیازها، نصب Node.js و TypeScript، ابزار tsc، Playground، VS Code و ساخت اولین پروژه را پوشش می‌دهد.",
        ["Creating TypeScript Files: TypeScript به Node.js و npm برای نصب و اجرا نیاز دارد؛ هرچند کامپایلر را می‌توان به‌صورت سراسری یا محلی در پروژه نصب کرد.", "Creating TypeScript Files: فایل‌های .ts با tsc به .js تبدیل می‌شوند یا با ابزارهایی مانند ts-node و tsx مستقیماً اجرا می‌شوند.", "این درس بخشی از «02. Getting Started» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Creating TypeScript Files\n// src/index.ts\nconst fileName: string = \"index.ts\";\nconsole.log(\"Created\", fileName);",
        "Created index.ts",
        "برای شروع یک پوشهٔ پروژه بساز، فایل tsconfig.json را اضافه کن و اولین برنامه را با tsc کامپایل کن. (تمرین «Creating TypeScript Files» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(28,
        "TypeScript File Extensions",
        "TypeScript File Extensions: این بخش پیش‌نیازها، نصب Node.js و TypeScript، ابزار tsc، Playground، VS Code و ساخت اولین پروژه را پوشش می‌دهد.",
        ["TypeScript File Extensions: TypeScript به Node.js و npm برای نصب و اجرا نیاز دارد؛ هرچند کامپایلر را می‌توان به‌صورت سراسری یا محلی در پروژه نصب کرد.", "TypeScript File Extensions: فایل‌های .ts با tsc به .js تبدیل می‌شوند یا با ابزارهایی مانند ts-node و tsx مستقیماً اجرا می‌شوند.", "این درس بخشی از «02. Getting Started» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TypeScript File Extensions\n// src/index.ts\nconst fileName: string = \"index.ts\";\nconsole.log(\"Created\", fileName);",
        "Created index.ts",
        "برای شروع یک پوشهٔ پروژه بساز، فایل tsconfig.json را اضافه کن و اولین برنامه را با tsc کامپایل کن. (تمرین «TypeScript File Extensions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(29,
        "Compiling TypeScript Files",
        "Compiling TypeScript Files: این بخش پیش‌نیازها، نصب Node.js و TypeScript، ابزار tsc، Playground، VS Code و ساخت اولین پروژه را پوشش می‌دهد.",
        ["Compiling TypeScript Files: TypeScript به Node.js و npm برای نصب و اجرا نیاز دارد؛ هرچند کامپایلر را می‌توان به‌صورت سراسری یا محلی در پروژه نصب کرد.", "Compiling TypeScript Files: فایل‌های .ts با tsc به .js تبدیل می‌شوند یا با ابزارهایی مانند ts-node و tsx مستقیماً اجرا می‌شوند.", "این درس بخشی از «02. Getting Started» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Compiling TypeScript Files\n// tsc index.ts && node index.js\nconst message: string = \"Compiled JavaScript runs\";\nconsole.log(message);",
        "Compiled JavaScript runs",
        "برای شروع یک پوشهٔ پروژه بساز، فایل tsconfig.json را اضافه کن و اولین برنامه را با tsc کامپایل کن. (تمرین «Compiling TypeScript Files» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(30,
        "Running Compiled JavaScript",
        "Running Compiled JavaScript: این بخش پیش‌نیازها، نصب Node.js و TypeScript، ابزار tsc، Playground، VS Code و ساخت اولین پروژه را پوشش می‌دهد.",
        ["Running Compiled JavaScript: TypeScript به Node.js و npm برای نصب و اجرا نیاز دارد؛ هرچند کامپایلر را می‌توان به‌صورت سراسری یا محلی در پروژه نصب کرد.", "Running Compiled JavaScript: فایل‌های .ts با tsc به .js تبدیل می‌شوند یا با ابزارهایی مانند ts-node و tsx مستقیماً اجرا می‌شوند.", "این درس بخشی از «02. Getting Started» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Running Compiled JavaScript\n// tsc index.ts && node index.js\nconst message: string = \"Compiled JavaScript runs\";\nconsole.log(message);",
        "Compiled JavaScript runs",
        "برای شروع یک پوشهٔ پروژه بساز، فایل tsconfig.json را اضافه کن و اولین برنامه را با tsc کامپایل کن. (تمرین «Running Compiled JavaScript» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(31,
        "Using ts-node and Runtime Tools",
        "Using ts-node and Runtime Tools: این بخش پیش‌نیازها، نصب Node.js و TypeScript، ابزار tsc، Playground، VS Code و ساخت اولین پروژه را پوشش می‌دهد.",
        ["Using ts-node and Runtime Tools: TypeScript به Node.js و npm برای نصب و اجرا نیاز دارد؛ هرچند کامپایلر را می‌توان به‌صورت سراسری یا محلی در پروژه نصب کرد.", "Using ts-node and Runtime Tools: فایل‌های .ts با tsc به .js تبدیل می‌شوند یا با ابزارهایی مانند ts-node و tsx مستقیماً اجرا می‌شوند.", "این درس بخشی از «02. Getting Started» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Using ts-node and Runtime Tools\n// npx ts-node index.ts\nconst runtime: string = \"ts-node\";\nconsole.log(runtime, \"runs TypeScript directly\");",
        "ts-node runs TypeScript directly",
        "برای شروع یک پوشهٔ پروژه بساز، فایل tsconfig.json را اضافه کن و اولین برنامه را با tsc کامپایل کن. (تمرین «Using ts-node and Runtime Tools» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(32,
        "First TypeScript Program",
        "First TypeScript Program: این بخش پیش‌نیازها، نصب Node.js و TypeScript، ابزار tsc، Playground، VS Code و ساخت اولین پروژه را پوشش می‌دهد.",
        ["First TypeScript Program: TypeScript به Node.js و npm برای نصب و اجرا نیاز دارد؛ هرچند کامپایلر را می‌توان به‌صورت سراسری یا محلی در پروژه نصب کرد.", "First TypeScript Program: فایل‌های .ts با tsc به .js تبدیل می‌شوند یا با ابزارهایی مانند ts-node و tsx مستقیماً اجرا می‌شوند.", "این درس بخشی از «02. Getting Started» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// First TypeScript Program\nconst message: string = \"Hello, TypeScript!\";\nconsole.log(message);",
        "Hello, TypeScript!",
        "برای شروع یک پوشهٔ پروژه بساز، فایل tsconfig.json را اضافه کن و اولین برنامه را با tsc کامپایل کن. (تمرین «First TypeScript Program» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(33,
        "TypeScript Project Structure",
        "TypeScript Project Structure: این بخش پیش‌نیازها، نصب Node.js و TypeScript، ابزار tsc، Playground، VS Code و ساخت اولین پروژه را پوشش می‌دهد.",
        ["TypeScript Project Structure: TypeScript به Node.js و npm برای نصب و اجرا نیاز دارد؛ هرچند کامپایلر را می‌توان به‌صورت سراسری یا محلی در پروژه نصب کرد.", "TypeScript Project Structure: فایل‌های .ts با tsc به .js تبدیل می‌شوند یا با ابزارهایی مانند ts-node و tsx مستقیماً اجرا می‌شوند.", "این درس بخشی از «02. Getting Started» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TypeScript Project Structure\nconst structure: string[] = [\"src/index.ts\", \"tsconfig.json\", \"package.json\"];\nconsole.log(structure.join(\"\\n\"));",
        "src/index.ts\ntsconfig.json\npackage.json",
        "برای شروع یک پوشهٔ پروژه بساز، فایل tsconfig.json را اضافه کن و اولین برنامه را با tsc کامپایل کن. (تمرین «TypeScript Project Structure» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
