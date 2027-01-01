(function () {
    const add = jsGroup("01. JavaScript Introduction");

    add(1,
        "What is JavaScript?",
        "این درس به موضوع «What is JavaScript?» در بخش مقدمات JavaScript می‌پردازد. پایه‌های زبان، تاریخچه، استاندارد ECMAScript، موتورهای اجرا و جایگاه JavaScript در وب و سرور را می‌شناسید.",
        ["What is JavaScript?: مفهوم اصلی این بخش را با یک مثال کوچک بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "What is JavaScript?: تفاوت اجرای سمت مرورگر و سمت سرور را در نظر داشته باشید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نام موتور اجرا و نسخه ECMAScript محیط خود را چاپ کنید."],
        "const language = {\n  name: 'JavaScript',\n  standard: 'ECMAScript',\n  runsIn: ['Browser', 'Node.js', 'Deno']\n};\n\nconsole.log(language.name + ' is a ' + language.standard + ' language.');\nconsole.log('Runs in: ' + language.runsIn.join(', '));\n// JavaScript lesson 1: What is JavaScript?",
        "خروجی نمونه:\nJavaScript is a ECMAScript language.\nRuns in: Browser, Node.js, Deno\nنکته: خروجی مثال درس «What is JavaScript?» را با مفهوم آن مقایسه کنید.",
        "JavaScript زبانی است که در مرورگر و Node.js اجرا می‌شود؛ همیشه محیط اجرا را بشناسید.",
        "javascript");

    add(2,
        "History of JavaScript",
        "این درس به موضوع «History of JavaScript» در بخش مقدمات JavaScript می‌پردازد. پایه‌های زبان، تاریخچه، استاندارد ECMAScript، موتورهای اجرا و جایگاه JavaScript در وب و سرور را می‌شناسید.",
        ["History of JavaScript: مفهوم اصلی این بخش را با یک مثال کوچک بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "History of JavaScript: تفاوت اجرای سمت مرورگر و سمت سرور را در نظر داشته باشید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نام موتور اجرا و نسخه ECMAScript محیط خود را چاپ کنید."],
        "const timeline = [\n  { year: 1995, event: 'Created by Brendan Eich at Netscape' },\n  { year: 1997, event: 'ECMAScript 1 standardized' },\n  { year: 2009, event: 'Node.js brought JS to servers' },\n  { year: 2015, event: 'ES6 released with classes and arrow functions' }\n];\n\ntimeline.forEach(item => console.log(item.year + ': ' + item.event));\n// JavaScript lesson 2: History of JavaScript",
        "خروجی نمونه:\n1995: Created by Brendan Eich at Netscape\n1997: ECMAScript 1 standardized\n2009: Node.js brought JS to servers\n2015: ES6 released with classes and arrow functions\nنکته: خروجی مثال درس «History of JavaScript» را با مفهوم آن مقایسه کنید.",
        "JavaScript زبانی است که در مرورگر و Node.js اجرا می‌شود؛ همیشه محیط اجرا را بشناسید.",
        "javascript");

    add(3,
        "JavaScript and ECMAScript",
        "این درس به موضوع «JavaScript and ECMAScript» در بخش مقدمات JavaScript می‌پردازد. پایه‌های زبان، تاریخچه، استاندارد ECMAScript، موتورهای اجرا و جایگاه JavaScript در وب و سرور را می‌شناسید.",
        ["JavaScript and ECMAScript: مفهوم اصلی این بخش را با یک مثال کوچک بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "JavaScript and ECMAScript: تفاوت اجرای سمت مرورگر و سمت سرور را در نظر داشته باشید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نام موتور اجرا و نسخه ECMAScript محیط خود را چاپ کنید."],
        "const relation = {\n  language: 'JavaScript',\n  specification: 'ECMAScript',\n  editions: ['ES5', 'ES6', 'ES2020', 'ES2024']\n};\n\nconsole.log('Specification: ' + relation.specification);\nconsole.log('Editions: ' + relation.editions.join(' / '));\n// JavaScript lesson 3: JavaScript and ECMAScript",
        "خروجی نمونه:\nSpecification: ECMAScript\nEditions: ES5 / ES6 / ES2020 / ES2024\nنکته: خروجی مثال درس «JavaScript and ECMAScript» را با مفهوم آن مقایسه کنید.",
        "JavaScript زبانی است که در مرورگر و Node.js اجرا می‌شود؛ همیشه محیط اجرا را بشناسید.",
        "javascript");

    add(4,
        "JavaScript vs Java",
        "این درس به موضوع «JavaScript vs Java» در بخش مقدمات JavaScript می‌پردازد. پایه‌های زبان، تاریخچه، استاندارد ECMAScript، موتورهای اجرا و جایگاه JavaScript در وب و سرور را می‌شناسید.",
        ["JavaScript vs Java: مفهوم اصلی این بخش را با یک مثال کوچک بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "JavaScript vs Java: تفاوت اجرای سمت مرورگر و سمت سرور را در نظر داشته باشید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نام موتور اجرا و نسخه ECMAScript محیط خود را چاپ کنید."],
        "const comparison = [\n  ['JavaScript', 'Interpreted, dynamic, prototype-based'],\n  ['Java', 'Compiled to bytecode, static, class-based']\n];\n\ncomparison.forEach(([name, info]) => console.log(name + ': ' + info));\n// JavaScript lesson 4: JavaScript vs Java",
        "خروجی نمونه:\nJavaScript: Interpreted, dynamic, prototype-based\nJava: Compiled to bytecode, static, class-based\nنکته: خروجی مثال درس «JavaScript vs Java» را با مفهوم آن مقایسه کنید.",
        "JavaScript زبانی است که در مرورگر و Node.js اجرا می‌شود؛ همیشه محیط اجرا را بشناسید.",
        "javascript");

    add(5,
        "JavaScript Features",
        "این درس به موضوع «JavaScript Features» در بخش مقدمات JavaScript می‌پردازد. پایه‌های زبان، تاریخچه، استاندارد ECMAScript، موتورهای اجرا و جایگاه JavaScript در وب و سرور را می‌شناسید.",
        ["JavaScript Features: مفهوم اصلی این بخش را با یک مثال کوچک بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "JavaScript Features: تفاوت اجرای سمت مرورگر و سمت سرور را در نظر داشته باشید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نام موتور اجرا و نسخه ECMAScript محیط خود را چاپ کنید."],
        "const features = ['first-class functions', 'dynamic typing', 'prototypes', 'async/await'];\nconsole.log('Features: ' + features.join(', '));\nconst show = (fn) => fn();\nconsole.log('Functions are values: ' + show(() => 'yes'));\n// JavaScript lesson 5: JavaScript Features",
        "خروجی نمونه:\nFeatures: first-class functions, dynamic typing, prototypes, async/await\nFunctions are values: yes\nنکته: خروجی مثال درس «JavaScript Features» را با مفهوم آن مقایسه کنید.",
        "JavaScript زبانی است که در مرورگر و Node.js اجرا می‌شود؛ همیشه محیط اجرا را بشناسید.",
        "javascript");

    add(6,
        "JavaScript Use Cases",
        "این درس به موضوع «JavaScript Use Cases» در بخش مقدمات JavaScript می‌پردازد. پایه‌های زبان، تاریخچه، استاندارد ECMAScript، موتورهای اجرا و جایگاه JavaScript در وب و سرور را می‌شناسید.",
        ["JavaScript Use Cases: مفهوم اصلی این بخش را با یک مثال کوچک بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "JavaScript Use Cases: تفاوت اجرای سمت مرورگر و سمت سرور را در نظر داشته باشید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نام موتور اجرا و نسخه ECMAScript محیط خود را چاپ کنید."],
        "const useCases = ['Web frontend', 'Server APIs', 'Mobile apps', 'CLI tools', 'Automation'];\nfor (const item of useCases) console.log('- ' + item);\n// JavaScript lesson 6: JavaScript Use Cases",
        "خروجی نمونه:\n- Web frontend\n- Server APIs\n- Mobile apps\n- CLI tools\n- Automation\nنکته: خروجی مثال درس «JavaScript Use Cases» را با مفهوم آن مقایسه کنید.",
        "JavaScript زبانی است که در مرورگر و Node.js اجرا می‌شود؛ همیشه محیط اجرا را بشناسید.",
        "javascript");

    add(7,
        "JavaScript in Web Development",
        "این درس به موضوع «JavaScript in Web Development» در بخش مقدمات JavaScript می‌پردازد. پایه‌های زبان، تاریخچه، استاندارد ECMAScript، موتورهای اجرا و جایگاه JavaScript در وب و سرور را می‌شناسید.",
        ["JavaScript in Web Development: مفهوم اصلی این بخش را با یک مثال کوچک بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "JavaScript in Web Development: تفاوت اجرای سمت مرورگر و سمت سرور را در نظر داشته باشید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نام موتور اجرا و نسخه ECMAScript محیط خود را چاپ کنید."],
        "const page = document.querySelector('#app');\nif (page) {\n  page.textContent = 'JavaScript makes web pages interactive.';\n}\nconsole.log('DOM ready for interaction');\n// JavaScript lesson 7: JavaScript in Web Development",
        "خروجی نمونه:\nDOM ready for interaction\nنکته: خروجی مثال درس «JavaScript in Web Development» را با مفهوم آن مقایسه کنید.",
        "JavaScript زبانی است که در مرورگر و Node.js اجرا می‌شود؛ همیشه محیط اجرا را بشناسید.",
        "javascript");

    add(8,
        "Client-Side JavaScript",
        "این درس به موضوع «Client-Side JavaScript» در بخش مقدمات JavaScript می‌پردازد. پایه‌های زبان، تاریخچه، استاندارد ECMAScript، موتورهای اجرا و جایگاه JavaScript در وب و سرور را می‌شناسید.",
        ["Client-Side JavaScript: مفهوم اصلی این بخش را با یک مثال کوچک بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Client-Side JavaScript: تفاوت اجرای سمت مرورگر و سمت سرور را در نظر داشته باشید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نام موتور اجرا و نسخه ECMAScript محیط خود را چاپ کنید."],
        "console.log('Environment: ' + (typeof window !== 'undefined' ? 'Browser' : 'Server'));\nconsole.log('Can access document: ' + (typeof document !== 'undefined'));\n// JavaScript lesson 8: Client-Side JavaScript",
        "خروجی نمونه:\nEnvironment: Browser\nCan access document: true\nنکته: خروجی مثال درس «Client-Side JavaScript» را با مفهوم آن مقایسه کنید.",
        "JavaScript زبانی است که در مرورگر و Node.js اجرا می‌شود؛ همیشه محیط اجرا را بشناسید.",
        "javascript");

    add(9,
        "Server-Side JavaScript",
        "این درس به موضوع «Server-Side JavaScript» در بخش مقدمات JavaScript می‌پردازد. پایه‌های زبان، تاریخچه، استاندارد ECMAScript، موتورهای اجرا و جایگاه JavaScript در وب و سرور را می‌شناسید.",
        ["Server-Side JavaScript: مفهوم اصلی این بخش را با یک مثال کوچک بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Server-Side JavaScript: تفاوت اجرای سمت مرورگر و سمت سرور را در نظر داشته باشید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نام موتور اجرا و نسخه ECMAScript محیط خود را چاپ کنید."],
        "const runtime = {\n  hasProcess: typeof process !== 'undefined',\n  nodeVersion: typeof process !== 'undefined' ? process.version : 'not available'\n};\nconsole.log('Has process: ' + runtime.hasProcess);\nconsole.log('Node version: ' + runtime.nodeVersion);\n// JavaScript lesson 9: Server-Side JavaScript",
        "خروجی نمونه:\nHas process: true\nNode version: v26.x\nنکته: خروجی مثال درس «Server-Side JavaScript» را با مفهوم آن مقایسه کنید.",
        "JavaScript زبانی است که در مرورگر و Node.js اجرا می‌شود؛ همیشه محیط اجرا را بشناسید.",
        "javascript");

    add(10,
        "JavaScript Runtime Environments",
        "این درس به موضوع «JavaScript Runtime Environments» در بخش مقدمات JavaScript می‌پردازد. پایه‌های زبان، تاریخچه، استاندارد ECMAScript، موتورهای اجرا و جایگاه JavaScript در وب و سرور را می‌شناسید.",
        ["JavaScript Runtime Environments: مفهوم اصلی این بخش را با یک مثال کوچک بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "JavaScript Runtime Environments: تفاوت اجرای سمت مرورگر و سمت سرور را در نظر داشته باشید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نام موتور اجرا و نسخه ECMAScript محیط خود را چاپ کنید."],
        "const environments = ['Browser', 'Node.js', 'Deno', 'Bun'];\nfor (const env of environments) {\n  console.log(env + ' -> ' + env.toLowerCase() + ' runtime');\n}\n// JavaScript lesson 10: JavaScript Runtime Environments",
        "خروجی نمونه:\nBrowser -> browser runtime\nNode.js -> node.js runtime\nDeno -> deno runtime\nBun -> bun runtime\nنکته: خروجی مثال درس «JavaScript Runtime Environments» را با مفهوم آن مقایسه کنید.",
        "JavaScript زبانی است که در مرورگر و Node.js اجرا می‌شود؛ همیشه محیط اجرا را بشناسید.",
        "javascript");

    add(11,
        "JavaScript Engines",
        "این درس به موضوع «JavaScript Engines» در بخش مقدمات JavaScript می‌پردازد. پایه‌های زبان، تاریخچه، استاندارد ECMAScript، موتورهای اجرا و جایگاه JavaScript در وب و سرور را می‌شناسید.",
        ["JavaScript Engines: مفهوم اصلی این بخش را با یک مثال کوچک بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "JavaScript Engines: تفاوت اجرای سمت مرورگر و سمت سرور را در نظر داشته باشید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نام موتور اجرا و نسخه ECMAScript محیط خود را چاپ کنید."],
        "const engine = {\n  name: \"JavaScript Engine\",\n  role: 'Parses and executes JavaScript',\n  usedBy: ['Browsers', 'Runtimes']\n};\nconsole.log(engine.name + ' - ' + engine.role);\nconsole.log('Used by: ' + engine.usedBy.join(', '));\n// JavaScript lesson 11: JavaScript Engines",
        "خروجی نمونه:\nJavaScript Engine - Parses and executes JavaScript\nUsed by: Browsers, Runtimes\nنکته: خروجی مثال درس «JavaScript Engines» را با مفهوم آن مقایسه کنید.",
        "JavaScript زبانی است که در مرورگر و Node.js اجرا می‌شود؛ همیشه محیط اجرا را بشناسید.",
        "javascript");

    add(12,
        "V8 Engine",
        "این درس به موضوع «V8 Engine» در بخش مقدمات JavaScript می‌پردازد. پایه‌های زبان، تاریخچه، استاندارد ECMAScript، موتورهای اجرا و جایگاه JavaScript در وب و سرور را می‌شناسید.",
        ["V8 Engine: مفهوم اصلی این بخش را با یک مثال کوچک بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "V8 Engine: تفاوت اجرای سمت مرورگر و سمت سرور را در نظر داشته باشید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نام موتور اجرا و نسخه ECMAScript محیط خود را چاپ کنید."],
        "const engine = {\n  name: \"V8\",\n  role: 'Parses and executes JavaScript',\n  usedBy: ['Chrome', 'Edge', 'Node.js']\n};\nconsole.log(engine.name + ' - ' + engine.role);\nconsole.log('Used by: ' + engine.usedBy.join(', '));\n// JavaScript lesson 12: V8 Engine",
        "خروجی نمونه:\nV8 - Parses and executes JavaScript\nUsed by: Chrome, Edge, Node.js\nنکته: خروجی مثال درس «V8 Engine» را با مفهوم آن مقایسه کنید.",
        "JavaScript زبانی است که در مرورگر و Node.js اجرا می‌شود؛ همیشه محیط اجرا را بشناسید.",
        "javascript");

    add(13,
        "SpiderMonkey Engine",
        "این درس به موضوع «SpiderMonkey Engine» در بخش مقدمات JavaScript می‌پردازد. پایه‌های زبان، تاریخچه، استاندارد ECMAScript، موتورهای اجرا و جایگاه JavaScript در وب و سرور را می‌شناسید.",
        ["SpiderMonkey Engine: مفهوم اصلی این بخش را با یک مثال کوچک بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "SpiderMonkey Engine: تفاوت اجرای سمت مرورگر و سمت سرور را در نظر داشته باشید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نام موتور اجرا و نسخه ECMAScript محیط خود را چاپ کنید."],
        "const engine = {\n  name: \"SpiderMonkey\",\n  role: 'Parses and executes JavaScript',\n  usedBy: ['Firefox']\n};\nconsole.log(engine.name + ' - ' + engine.role);\nconsole.log('Used by: ' + engine.usedBy.join(', '));\n// JavaScript lesson 13: SpiderMonkey Engine",
        "خروجی نمونه:\nSpiderMonkey - Parses and executes JavaScript\nUsed by: Firefox\nنکته: خروجی مثال درس «SpiderMonkey Engine» را با مفهوم آن مقایسه کنید.",
        "JavaScript زبانی است که در مرورگر و Node.js اجرا می‌شود؛ همیشه محیط اجرا را بشناسید.",
        "javascript");

    add(14,
        "JavaScript Standards",
        "این درس به موضوع «JavaScript Standards» در بخش مقدمات JavaScript می‌پردازد. پایه‌های زبان، تاریخچه، استاندارد ECMAScript، موتورهای اجرا و جایگاه JavaScript در وب و سرور را می‌شناسید.",
        ["JavaScript Standards: مفهوم اصلی این بخش را با یک مثال کوچک بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "JavaScript Standards: تفاوت اجرای سمت مرورگر و سمت سرور را در نظر داشته باشید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نام موتور اجرا و نسخه ECMAScript محیط خود را چاپ کنید."],
        "const relation = {\n  language: 'JavaScript',\n  specification: 'ECMAScript',\n  editions: ['ES5', 'ES6', 'ES2020', 'ES2024']\n};\n\nconsole.log('Specification: ' + relation.specification);\nconsole.log('Editions: ' + relation.editions.join(' / '));\n// JavaScript lesson 14: JavaScript Standards",
        "خروجی نمونه:\nSpecification: ECMAScript\nEditions: ES5 / ES6 / ES2020 / ES2024\nنکته: خروجی مثال درس «JavaScript Standards» را با مفهوم آن مقایسه کنید.",
        "JavaScript زبانی است که در مرورگر و Node.js اجرا می‌شود؛ همیشه محیط اجرا را بشناسید.",
        "javascript");

    add(15,
        "ECMAScript Specifications",
        "این درس به موضوع «ECMAScript Specifications» در بخش مقدمات JavaScript می‌پردازد. پایه‌های زبان، تاریخچه، استاندارد ECMAScript، موتورهای اجرا و جایگاه JavaScript در وب و سرور را می‌شناسید.",
        ["ECMAScript Specifications: مفهوم اصلی این بخش را با یک مثال کوچک بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "ECMAScript Specifications: تفاوت اجرای سمت مرورگر و سمت سرور را در نظر داشته باشید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نام موتور اجرا و نسخه ECMAScript محیط خود را چاپ کنید."],
        "const relation = {\n  language: 'JavaScript',\n  specification: 'ECMAScript',\n  editions: ['ES5', 'ES6', 'ES2020', 'ES2024']\n};\n\nconsole.log('Specification: ' + relation.specification);\nconsole.log('Editions: ' + relation.editions.join(' / '));\n// JavaScript lesson 15: ECMAScript Specifications",
        "خروجی نمونه:\nSpecification: ECMAScript\nEditions: ES5 / ES6 / ES2020 / ES2024\nنکته: خروجی مثال درس «ECMAScript Specifications» را با مفهوم آن مقایسه کنید.",
        "JavaScript زبانی است که در مرورگر و Node.js اجرا می‌شود؛ همیشه محیط اجرا را بشناسید.",
        "javascript");

    add(16,
        "JavaScript Versions",
        "این درس به موضوع «JavaScript Versions» در بخش مقدمات JavaScript می‌پردازد. پایه‌های زبان، تاریخچه، استاندارد ECMAScript، موتورهای اجرا و جایگاه JavaScript در وب و سرور را می‌شناسید.",
        ["JavaScript Versions: مفهوم اصلی این بخش را با یک مثال کوچک بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "JavaScript Versions: تفاوت اجرای سمت مرورگر و سمت سرور را در نظر داشته باشید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نام موتور اجرا و نسخه ECMAScript محیط خود را چاپ کنید."],
        "const versions = ['ES5 (2009)', 'ES6 (2015)', 'ES2020 (nullish)', 'ES2023 (immutable arrays)'];\nversions.forEach((v, i) => console.log((i + 1) + '. ' + v));\nconst modern = (x = 5) => x ** 2;\nconsole.log('Arrow function + default parameter: ' + modern());\n// JavaScript lesson 16: JavaScript Versions",
        "خروجی نمونه:\n1. ES5 (2009)\n2. ES6 (2015)\n3. ES2020 (nullish)\n4. ES2023 (immutable arrays)\nArrow function + default parameter: 25\nنکته: خروجی مثال درس «JavaScript Versions» را با مفهوم آن مقایسه کنید.",
        "JavaScript زبانی است که در مرورگر و Node.js اجرا می‌شود؛ همیشه محیط اجرا را بشناسید.",
        "javascript");

    add(17,
        "ES5, ES6 and Modern JavaScript",
        "این درس به موضوع «ES5, ES6 and Modern JavaScript» در بخش مقدمات JavaScript می‌پردازد. پایه‌های زبان، تاریخچه، استاندارد ECMAScript، موتورهای اجرا و جایگاه JavaScript در وب و سرور را می‌شناسید.",
        ["ES5, ES6 and Modern JavaScript: مفهوم اصلی این بخش را با یک مثال کوچک بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "ES5, ES6 and Modern JavaScript: تفاوت اجرای سمت مرورگر و سمت سرور را در نظر داشته باشید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نام موتور اجرا و نسخه ECMAScript محیط خود را چاپ کنید."],
        "const versions = ['ES5 (2009)', 'ES6 (2015)', 'ES2020 (nullish)', 'ES2023 (immutable arrays)'];\nversions.forEach((v, i) => console.log((i + 1) + '. ' + v));\nconst modern = (x = 5) => x ** 2;\nconsole.log('Arrow function + default parameter: ' + modern());\n// JavaScript lesson 17: ES5, ES6 and Modern JavaScript",
        "خروجی نمونه:\n1. ES5 (2009)\n2. ES6 (2015)\n3. ES2020 (nullish)\n4. ES2023 (immutable arrays)\nArrow function + default parameter: 25\nنکته: خروجی مثال درس «ES5, ES6 and Modern JavaScript» را با مفهوم آن مقایسه کنید.",
        "JavaScript زبانی است که در مرورگر و Node.js اجرا می‌شود؛ همیشه محیط اجرا را بشناسید.",
        "javascript");

    add(18,
        "JavaScript Execution Model",
        "این درس به موضوع «JavaScript Execution Model» در بخش مقدمات JavaScript می‌پردازد. پایه‌های زبان، تاریخچه، استاندارد ECMAScript، موتورهای اجرا و جایگاه JavaScript در وب و سرور را می‌شناسید.",
        ["JavaScript Execution Model: مفهوم اصلی این بخش را با یک مثال کوچک بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "JavaScript Execution Model: تفاوت اجرای سمت مرورگر و سمت سرور را در نظر داشته باشید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نام موتور اجرا و نسخه ECMAScript محیط خود را چاپ کنید."],
        "console.log('1: synchronous start');\nsetTimeout(() => console.log('3: macrotask'), 0);\nPromise.resolve().then(() => console.log('2: microtask'));\nconsole.log('4: synchronous end');\n// JavaScript lesson 18: JavaScript Execution Model",
        "خروجی نمونه:\n1: synchronous start\n4: synchronous end\n2: microtask\n3: macrotask\nنکته: خروجی مثال درس «JavaScript Execution Model» را با مفهوم آن مقایسه کنید.",
        "JavaScript زبانی است که در مرورگر و Node.js اجرا می‌شود؛ همیشه محیط اجرا را بشناسید.",
        "javascript");

    add(19,
        "JavaScript Limitations",
        "این درس به موضوع «JavaScript Limitations» در بخش مقدمات JavaScript می‌پردازد. پایه‌های زبان، تاریخچه، استاندارد ECMAScript، موتورهای اجرا و جایگاه JavaScript در وب و سرور را می‌شناسید.",
        ["JavaScript Limitations: مفهوم اصلی این بخش را با یک مثال کوچک بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "JavaScript Limitations: تفاوت اجرای سمت مرورگر و سمت سرور را در نظر داشته باشید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نام موتور اجرا و نسخه ECMAScript محیط خود را چاپ کنید."],
        "const limitations = [\n  'Runs in a single main thread',\n  'Floating point precision follows IEEE 754',\n  'Browser APIs matter when writing web code'\n];\nlimitations.forEach((item, i) => console.log((i + 1) + '. ' + item));\nconsole.log('0.1 + 0.2 =', 0.1 + 0.2);\n// JavaScript lesson 19: JavaScript Limitations",
        "خروجی نمونه:\n1. Runs in a single main thread\n2. Floating point precision follows IEEE 754\n3. Browser APIs matter when writing web code\n0.1 + 0.2 = 0.30000000000000004\nنکته: خروجی مثال درس «JavaScript Limitations» را با مفهوم آن مقایسه کنید.",
        "JavaScript زبانی است که در مرورگر و Node.js اجرا می‌شود؛ همیشه محیط اجرا را بشناسید.",
        "javascript");

    add(20,
        "JavaScript Ecosystem",
        "این درس به موضوع «JavaScript Ecosystem» در بخش مقدمات JavaScript می‌پردازد. پایه‌های زبان، تاریخچه، استاندارد ECMAScript، موتورهای اجرا و جایگاه JavaScript در وب و سرور را می‌شناسید.",
        ["JavaScript Ecosystem: مفهوم اصلی این بخش را با یک مثال کوچک بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "JavaScript Ecosystem: تفاوت اجرای سمت مرورگر و سمت سرور را در نظر داشته باشید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: نام موتور اجرا و نسخه ECMAScript محیط خود را چاپ کنید."],
        "const ecosystem = {\n  packageManager: 'npm',\n  runtime: 'Node.js',\n  framework: 'React',\n  languageSuperSet: 'TypeScript'\n};\nObject.entries(ecosystem).forEach(([k, v]) => console.log(k + ': ' + v));\n// JavaScript lesson 20: JavaScript Ecosystem",
        "خروجی نمونه:\npackageManager: npm\nruntime: Node.js\nframework: React\nlanguageSuperSet: TypeScript\nنکته: خروجی مثال درس «JavaScript Ecosystem» را با مفهوم آن مقایسه کنید.",
        "JavaScript زبانی است که در مرورگر و Node.js اجرا می‌شود؛ همیشه محیط اجرا را بشناسید.",
        "javascript");

})();
