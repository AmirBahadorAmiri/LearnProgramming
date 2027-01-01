(function () {
    const add = jsGroup("41. JavaScript Code Quality and Best Practices");

    add(1416,
        "JavaScript Style Guide",
        "این درس به موضوع «JavaScript Style Guide» در بخش کیفیت کد و بهترین شیوه‌ها می‌پردازد. سبک کدنویسی، نام‌گذاری، اصول DRY/KISS/SOLID، مستندسازی، ESLint/Prettier و بازبینی کد را یاد می‌گیرید.",
        ["JavaScript Style Guide: اصول یا ابزار کیفیت موردنظر را روی یک قطعه کد اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "JavaScript Style Guide: خوانایی و سادگی را بر ترفندهای کوتاه‌نویسی ترجیح دهید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع تکراری را بازآرایی و با ESLint/Prettier بررسی کنید."],
        "const items = ['a', 'b'];\nconsole.log(items);\n// JavaScript lesson 1416: JavaScript Style Guide",
        "خروجی نمونه:\n[ 'a', 'b' ]\nنکته: از یک سبک‌نامه ثابت برای نام‌گذاری، فاصله‌گذاری و نقل‌قول‌ها استفاده کنید.",
        "قواعد را در ابزار خودکار اعمال کنید تا بازبینی کد روی منطق و طراحی تمرکز کند.",
        "javascript");

    add(1417,
        "Naming Conventions",
        "این درس به موضوع «Naming Conventions» در بخش کیفیت کد و بهترین شیوه‌ها می‌پردازد. سبک کدنویسی، نام‌گذاری، اصول DRY/KISS/SOLID، مستندسازی، ESLint/Prettier و بازبینی کد را یاد می‌گیرید.",
        ["Naming Conventions: اصول یا ابزار کیفیت موردنظر را روی یک قطعه کد اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Naming Conventions: خوانایی و سادگی را بر ترفندهای کوتاه‌نویسی ترجیح دهید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع تکراری را بازآرایی و با ESLint/Prettier بررسی کنید."],
        "const userName = 'Sara';\nfunction calculateTotal() { return 100; }\nclass UserProfile {}\nconsole.log(userName, calculateTotal(), new UserProfile().constructor.name);\n// JavaScript lesson 1417: Naming Conventions",
        "خروجی نمونه:\nSara 100 UserProfile\nنکته: متغیرها camelCase، کلاس‌ها PascalCase و ثابت‌ها UPPER_SNAKE_CASE.",
        "قواعد را در ابزار خودکار اعمال کنید تا بازبینی کد روی منطق و طراحی تمرکز کند.",
        "javascript");

    add(1418,
        "Code Formatting",
        "این درس به موضوع «Code Formatting» در بخش کیفیت کد و بهترین شیوه‌ها می‌پردازد. سبک کدنویسی، نام‌گذاری، اصول DRY/KISS/SOLID، مستندسازی، ESLint/Prettier و بازبینی کد را یاد می‌گیرید.",
        ["Code Formatting: اصول یا ابزار کیفیت موردنظر را روی یک قطعه کد اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Code Formatting: خوانایی و سادگی را بر ترفندهای کوتاه‌نویسی ترجیح دهید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع تکراری را بازآرایی و با ESLint/Prettier بررسی کنید."],
        "function total(price, tax) {\n  return price + tax;\n}\nconsole.log(total(100, 9));\n// JavaScript lesson 1418: Code Formatting",
        "خروجی نمونه:\n109\nنکته: قالب‌بندی خودکار با Prettier اختلاف سلیقه‌ای را حذف می‌کند.",
        "قواعد را در ابزار خودکار اعمال کنید تا بازبینی کد روی منطق و طراحی تمرکز کند.",
        "javascript");

    add(1419,
        "Code Readability",
        "این درس به موضوع «Code Readability» در بخش کیفیت کد و بهترین شیوه‌ها می‌پردازد. سبک کدنویسی، نام‌گذاری، اصول DRY/KISS/SOLID، مستندسازی، ESLint/Prettier و بازبینی کد را یاد می‌گیرید.",
        ["Code Readability: اصول یا ابزار کیفیت موردنظر را روی یک قطعه کد اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Code Readability: خوانایی و سادگی را بر ترفندهای کوتاه‌نویسی ترجیح دهید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع تکراری را بازآرایی و با ESLint/Prettier بررسی کنید."],
        "function calculateDiscountPrice(price, discountPercent) {\n  const discount = price * discountPercent / 100;\n  return price - discount;\n}\nconsole.log(calculateDiscountPrice(200, 10));\n// JavaScript lesson 1419: Code Readability",
        "خروجی نمونه:\n180\nنکته: نام‌های گویا و مراحل ساده، خوانایی را بالا می‌برند.",
        "قواعد را در ابزار خودکار اعمال کنید تا بازبینی کد روی منطق و طراحی تمرکز کند.",
        "javascript");

    add(1420,
        "Clean Code Principles",
        "این درس به موضوع «Clean Code Principles» در بخش کیفیت کد و بهترین شیوه‌ها می‌پردازد. سبک کدنویسی، نام‌گذاری، اصول DRY/KISS/SOLID، مستندسازی، ESLint/Prettier و بازبینی کد را یاد می‌گیرید.",
        ["Clean Code Principles: اصول یا ابزار کیفیت موردنظر را روی یک قطعه کد اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Clean Code Principles: خوانایی و سادگی را بر ترفندهای کوتاه‌نویسی ترجیح دهید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع تکراری را بازآرایی و با ESLint/Prettier بررسی کنید."],
        "const isValidEmail = (email) => email.includes('@') && email.includes('.');\nconsole.log(isValidEmail('sara@example.com'));\n// JavaScript lesson 1420: Clean Code Principles",
        "خروجی نمونه:\ntrue\nنکته: خروجی مثال درس «Clean Code Principles» را با مفهوم آن مقایسه کنید.",
        "قواعد را در ابزار خودکار اعمال کنید تا بازبینی کد روی منطق و طراحی تمرکز کند.",
        "javascript");

    add(1421,
        "DRY Principle",
        "این درس به موضوع «DRY Principle» در بخش کیفیت کد و بهترین شیوه‌ها می‌پردازد. سبک کدنویسی، نام‌گذاری، اصول DRY/KISS/SOLID، مستندسازی، ESLint/Prettier و بازبینی کد را یاد می‌گیرید.",
        ["DRY Principle: اصول یا ابزار کیفیت موردنظر را روی یک قطعه کد اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "DRY Principle: خوانایی و سادگی را بر ترفندهای کوتاه‌نویسی ترجیح دهید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع تکراری را بازآرایی و با ESLint/Prettier بررسی کنید."],
        "function formatName(first, last) {\n  return (first + ' ' + last).trim();\n}\nconsole.log(formatName('Sara', 'Ahmadi'));\nconsole.log(formatName('Ali', 'Rezaei'));\n// JavaScript lesson 1421: DRY Principle",
        "خروجی نمونه:\nSara Ahmadi\nAli Rezaei\nنکته: منطق تکراری را در یک تابع مشترک قرار دهید.",
        "قواعد را در ابزار خودکار اعمال کنید تا بازبینی کد روی منطق و طراحی تمرکز کند.",
        "javascript");

    add(1422,
        "KISS Principle",
        "این درس به موضوع «KISS Principle» در بخش کیفیت کد و بهترین شیوه‌ها می‌پردازد. سبک کدنویسی، نام‌گذاری، اصول DRY/KISS/SOLID، مستندسازی، ESLint/Prettier و بازبینی کد را یاد می‌گیرید.",
        ["KISS Principle: اصول یا ابزار کیفیت موردنظر را روی یک قطعه کد اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "KISS Principle: خوانایی و سادگی را بر ترفندهای کوتاه‌نویسی ترجیح دهید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع تکراری را بازآرایی و با ESLint/Prettier بررسی کنید."],
        "function isEven(n) {\n  return n % 2 === 0;\n}\nconsole.log(isEven(8), isEven(7));\n// JavaScript lesson 1422: KISS Principle",
        "خروجی نمونه:\ntrue false\nنکته: خروجی مثال درس «KISS Principle» را با مفهوم آن مقایسه کنید.",
        "قواعد را در ابزار خودکار اعمال کنید تا بازبینی کد روی منطق و طراحی تمرکز کند.",
        "javascript");

    add(1423,
        "Separation of Concerns",
        "این درس به موضوع «Separation of Concerns» در بخش کیفیت کد و بهترین شیوه‌ها می‌پردازد. سبک کدنویسی، نام‌گذاری، اصول DRY/KISS/SOLID، مستندسازی، ESLint/Prettier و بازبینی کد را یاد می‌گیرید.",
        ["Separation of Concerns: اصول یا ابزار کیفیت موردنظر را روی یک قطعه کد اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Separation of Concerns: خوانایی و سادگی را بر ترفندهای کوتاه‌نویسی ترجیح دهید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع تکراری را بازآرایی و با ESLint/Prettier بررسی کنید."],
        "function validateUser(user) { return Boolean(user.name); }\nfunction saveUser(user) { return { ...user, saved: true }; }\nfunction notify(user) { return 'Saved ' + user.name; }\nconst user = { name: 'Sara' };\nconsole.log(notify(saveUser(user)));\n// JavaScript lesson 1423: Separation of Concerns",
        "خروجی نمونه:\nSaved Sara\nنکته: خروجی مثال درس «Separation of Concerns» را با مفهوم آن مقایسه کنید.",
        "قواعد را در ابزار خودکار اعمال کنید تا بازبینی کد روی منطق و طراحی تمرکز کند.",
        "javascript");

    add(1424,
        "Single Responsibility Principle",
        "این درس به موضوع «Single Responsibility Principle» در بخش کیفیت کد و بهترین شیوه‌ها می‌پردازد. سبک کدنویسی، نام‌گذاری، اصول DRY/KISS/SOLID، مستندسازی، ESLint/Prettier و بازبینی کد را یاد می‌گیرید.",
        ["Single Responsibility Principle: اصول یا ابزار کیفیت موردنظر را روی یک قطعه کد اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Single Responsibility Principle: خوانایی و سادگی را بر ترفندهای کوتاه‌نویسی ترجیح دهید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع تکراری را بازآرایی و با ESLint/Prettier بررسی کنید."],
        "class UserValidator {\n  validate(user) { return Boolean(user.email); }\n}\nclass UserRepository {\n  save(user) { return 'saved ' + user.email; }\n}\nconst user = { email: 's@example.com' };\nconsole.log(new UserValidator().validate(user), new UserRepository().save(user));\n// JavaScript lesson 1424: Single Responsibility Principle",
        "خروجی نمونه:\ntrue saved s@example.com\nنکته: خروجی مثال درس «Single Responsibility Principle» را با مفهوم آن مقایسه کنید.",
        "قواعد را در ابزار خودکار اعمال کنید تا بازبینی کد روی منطق و طراحی تمرکز کند.",
        "javascript");

    add(1425,
        "Error Handling Best Practices",
        "این درس به موضوع «Error Handling Best Practices» در بخش کیفیت کد و بهترین شیوه‌ها می‌پردازد. سبک کدنویسی، نام‌گذاری، اصول DRY/KISS/SOLID، مستندسازی، ESLint/Prettier و بازبینی کد را یاد می‌گیرید.",
        ["Error Handling Best Practices: اصول یا ابزار کیفیت موردنظر را روی یک قطعه کد اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Error Handling Best Practices: خوانایی و سادگی را بر ترفندهای کوتاه‌نویسی ترجیح دهید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع تکراری را بازآرایی و با ESLint/Prettier بررسی کنید."],
        "function parseConfig(text) {\n  try {\n    return JSON.parse(text);\n  } catch (error) {\n    console.error('Invalid config:', error.message);\n    return null;\n  }\n}\nconsole.log(parseConfig('{\\\"debug\\\":true}'));\nconsole.log(parseConfig('not-json'));\n// JavaScript lesson 1425: Error Handling Best Practices",
        "خروجی نمونه:\n{ debug: true }\nInvalid config: Unexpected token 'o', \"not-json\" is not valid JSON\nnull\nنکته: خروجی مثال درس «Error Handling Best Practices» را با مفهوم آن مقایسه کنید.",
        "قواعد را در ابزار خودکار اعمال کنید تا بازبینی کد روی منطق و طراحی تمرکز کند.",
        "javascript");

    add(1426,
        "Avoiding Global Variables",
        "این درس به موضوع «Avoiding Global Variables» در بخش کیفیت کد و بهترین شیوه‌ها می‌پردازد. سبک کدنویسی، نام‌گذاری، اصول DRY/KISS/SOLID، مستندسازی، ESLint/Prettier و بازبینی کد را یاد می‌گیرید.",
        ["Avoiding Global Variables: اصول یا ابزار کیفیت موردنظر را روی یک قطعه کد اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Avoiding Global Variables: خوانایی و سادگی را بر ترفندهای کوتاه‌نویسی ترجیح دهید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع تکراری را بازآرایی و با ESLint/Prettier بررسی کنید."],
        "(() => {\n  const appName = 'MyApp';\n  function start() { return appName + ' started'; }\n  console.log(start());\n})();\n// JavaScript lesson 1426: Avoiding Global Variables",
        "خروجی نمونه:\nMyApp started\nنکته: خروجی مثال درس «Avoiding Global Variables» را با مفهوم آن مقایسه کنید.",
        "قواعد را در ابزار خودکار اعمال کنید تا بازبینی کد روی منطق و طراحی تمرکز کند.",
        "javascript");

    add(1427,
        "Avoiding Implicit Type Coercion",
        "این درس به موضوع «Avoiding Implicit Type Coercion» در بخش کیفیت کد و بهترین شیوه‌ها می‌پردازد. سبک کدنویسی، نام‌گذاری، اصول DRY/KISS/SOLID، مستندسازی، ESLint/Prettier و بازبینی کد را یاد می‌گیرید.",
        ["Avoiding Implicit Type Coercion: اصول یا ابزار کیفیت موردنظر را روی یک قطعه کد اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Avoiding Implicit Type Coercion: خوانایی و سادگی را بر ترفندهای کوتاه‌نویسی ترجیح دهید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع تکراری را بازآرایی و با ESLint/Prettier بررسی کنید."],
        "const a = Number('5');\nconst b = 2;\nconsole.log(a + b);\nconsole.log('5' === 5);\n// JavaScript lesson 1427: Avoiding Implicit Type Coercion",
        "خروجی نمونه:\n7\nfalse\nنکته: خروجی مثال درس «Avoiding Implicit Type Coercion» را با مفهوم آن مقایسه کنید.",
        "قواعد را در ابزار خودکار اعمال کنید تا بازبینی کد روی منطق و طراحی تمرکز کند.",
        "javascript");

    add(1428,
        "Avoiding Callback Hell",
        "این درس به موضوع «Avoiding Callback Hell» در بخش کیفیت کد و بهترین شیوه‌ها می‌پردازد. سبک کدنویسی، نام‌گذاری، اصول DRY/KISS/SOLID، مستندسازی، ESLint/Prettier و بازبینی کد را یاد می‌گیرید.",
        ["Avoiding Callback Hell: اصول یا ابزار کیفیت موردنظر را روی یک قطعه کد اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Avoiding Callback Hell: خوانایی و سادگی را بر ترفندهای کوتاه‌نویسی ترجیح دهید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع تکراری را بازآرایی و با ESLint/Prettier بررسی کنید."],
        "function delay(ms) { return new Promise(resolve => setTimeout(resolve, ms)); }\nasync function run() {\n  await delay(5);\n  console.log('step 1');\n  await delay(5);\n  console.log('step 2');\n}\nconsole.log(typeof run);\n// JavaScript lesson 1428: Avoiding Callback Hell",
        "خروجی نمونه:\nfunction\nنکته: خروجی مثال درس «Avoiding Callback Hell» را با مفهوم آن مقایسه کنید.",
        "قواعد را در ابزار خودکار اعمال کنید تا بازبینی کد روی منطق و طراحی تمرکز کند.",
        "javascript");

    add(1429,
        "Avoiding Unnecessary DOM Updates",
        "این درس به موضوع «Avoiding Unnecessary DOM Updates» در بخش کیفیت کد و بهترین شیوه‌ها می‌پردازد. سبک کدنویسی، نام‌گذاری، اصول DRY/KISS/SOLID، مستندسازی، ESLint/Prettier و بازبینی کد را یاد می‌گیرید.",
        ["Avoiding Unnecessary DOM Updates: اصول یا ابزار کیفیت موردنظر را روی یک قطعه کد اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Avoiding Unnecessary DOM Updates: خوانایی و سادگی را بر ترفندهای کوتاه‌نویسی ترجیح دهید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع تکراری را بازآرایی و با ESLint/Prettier بررسی کنید."],
        "const list = document.querySelector('#list');\nlet html = '';\nfor (let i = 1; i <= 3; i++) html += '<li>' + i + '</li>';\nlist.innerHTML = html;\nconsole.log('Updated once');\n// JavaScript lesson 1429: Avoiding Unnecessary DOM Updates",
        "خروجی نمونه:\nUpdated once\nنکته: خروجی مثال درس «Avoiding Unnecessary DOM Updates» را با مفهوم آن مقایسه کنید.",
        "قواعد را در ابزار خودکار اعمال کنید تا بازبینی کد روی منطق و طراحی تمرکز کند.",
        "javascript");

    add(1430,
        "Immutability Best Practices",
        "این درس به موضوع «Immutability Best Practices» در بخش کیفیت کد و بهترین شیوه‌ها می‌پردازد. سبک کدنویسی، نام‌گذاری، اصول DRY/KISS/SOLID، مستندسازی، ESLint/Prettier و بازبینی کد را یاد می‌گیرید.",
        ["Immutability Best Practices: اصول یا ابزار کیفیت موردنظر را روی یک قطعه کد اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Immutability Best Practices: خوانایی و سادگی را بر ترفندهای کوتاه‌نویسی ترجیح دهید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع تکراری را بازآرایی و با ESLint/Prettier بررسی کنید."],
        "const original = { name: 'Sara', skills: ['js'] };\nconst updated = { ...original, name: 'Ali' };\nconst skills = [...original.skills, 'css'];\nconsole.log(original.name, updated.name, skills);\n// JavaScript lesson 1430: Immutability Best Practices",
        "خروجی نمونه:\nSara Ali [ 'js', 'css' ]\nنکته: خروجی مثال درس «Immutability Best Practices» را با مفهوم آن مقایسه کنید.",
        "قواعد را در ابزار خودکار اعمال کنید تا بازبینی کد روی منطق و طراحی تمرکز کند.",
        "javascript");

    add(1431,
        "Functional Programming Practices",
        "این درس به موضوع «Functional Programming Practices» در بخش کیفیت کد و بهترین شیوه‌ها می‌پردازد. سبک کدنویسی، نام‌گذاری، اصول DRY/KISS/SOLID، مستندسازی، ESLint/Prettier و بازبینی کد را یاد می‌گیرید.",
        ["Functional Programming Practices: اصول یا ابزار کیفیت موردنظر را روی یک قطعه کد اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Functional Programming Practices: خوانایی و سادگی را بر ترفندهای کوتاه‌نویسی ترجیح دهید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع تکراری را بازآرایی و با ESLint/Prettier بررسی کنید."],
        "const numbers = [1, 2, 3, 4];\nconst total = numbers.filter(n => n % 2 === 0).map(n => n * 10).reduce((a, b) => a + b, 0);\nconsole.log(total);\n// JavaScript lesson 1431: Functional Programming Practices",
        "خروجی نمونه:\n60\nنکته: خروجی مثال درس «Functional Programming Practices» را با مفهوم آن مقایسه کنید.",
        "قواعد را در ابزار خودکار اعمال کنید تا بازبینی کد روی منطق و طراحی تمرکز کند.",
        "javascript");

    add(1432,
        "Object-Oriented Design Practices",
        "این درس به موضوع «Object-Oriented Design Practices» در بخش کیفیت کد و بهترین شیوه‌ها می‌پردازد. سبک کدنویسی، نام‌گذاری، اصول DRY/KISS/SOLID، مستندسازی، ESLint/Prettier و بازبینی کد را یاد می‌گیرید.",
        ["Object-Oriented Design Practices: اصول یا ابزار کیفیت موردنظر را روی یک قطعه کد اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Object-Oriented Design Practices: خوانایی و سادگی را بر ترفندهای کوتاه‌نویسی ترجیح دهید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع تکراری را بازآرایی و با ESLint/Prettier بررسی کنید."],
        "class Account {\n  #balance = 0;\n  deposit(amount) { this.#balance += amount; return this; }\n  get balance() { return this.#balance; }\n}\nconsole.log(new Account().deposit(50).deposit(25).balance);\n// JavaScript lesson 1432: Object-Oriented Design Practices",
        "خروجی نمونه:\n75\nنکته: خروجی مثال درس «Object-Oriented Design Practices» را با مفهوم آن مقایسه کنید.",
        "قواعد را در ابزار خودکار اعمال کنید تا بازبینی کد روی منطق و طراحی تمرکز کند.",
        "javascript");

    add(1433,
        "Defensive Programming",
        "این درس به موضوع «Defensive Programming» در بخش کیفیت کد و بهترین شیوه‌ها می‌پردازد. سبک کدنویسی، نام‌گذاری، اصول DRY/KISS/SOLID، مستندسازی، ESLint/Prettier و بازبینی کد را یاد می‌گیرید.",
        ["Defensive Programming: اصول یا ابزار کیفیت موردنظر را روی یک قطعه کد اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Defensive Programming: خوانایی و سادگی را بر ترفندهای کوتاه‌نویسی ترجیح دهید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع تکراری را بازآرایی و با ESLint/Prettier بررسی کنید."],
        "function divide(a, b) {\n  if (!Number.isFinite(a) || !Number.isFinite(b)) throw new TypeError('Numbers required');\n  if (b === 0) throw new RangeError('b cannot be zero');\n  return a / b;\n}\nconsole.log(divide(10, 2));\ntry { divide(10, 0); } catch (e) { console.log(e.name); }\n// JavaScript lesson 1433: Defensive Programming",
        "خروجی نمونه:\n5\nRangeError\nنکته: خروجی مثال درس «Defensive Programming» را با مفهوم آن مقایسه کنید.",
        "قواعد را در ابزار خودکار اعمال کنید تا بازبینی کد روی منطق و طراحی تمرکز کند.",
        "javascript");

    add(1434,
        "Input Validation",
        "این درس به موضوع «Input Validation» در بخش کیفیت کد و بهترین شیوه‌ها می‌پردازد. سبک کدنویسی، نام‌گذاری، اصول DRY/KISS/SOLID، مستندسازی، ESLint/Prettier و بازبینی کد را یاد می‌گیرید.",
        ["Input Validation: اصول یا ابزار کیفیت موردنظر را روی یک قطعه کد اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Input Validation: خوانایی و سادگی را بر ترفندهای کوتاه‌نویسی ترجیح دهید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع تکراری را بازآرایی و با ESLint/Prettier بررسی کنید."],
        "function validateSignup({ email, password }) {\n  return email?.includes('@') && password?.length >= 8;\n}\nconsole.log(validateSignup({ email: 's@example.com', password: '12345678' }));\nconsole.log(validateSignup({ email: 'bad', password: '123' }));\n// JavaScript lesson 1434: Input Validation",
        "خروجی نمونه:\ntrue\nfalse\nنکته: خروجی مثال درس «Input Validation» را با مفهوم آن مقایسه کنید.",
        "قواعد را در ابزار خودکار اعمال کنید تا بازبینی کد روی منطق و طراحی تمرکز کند.",
        "javascript");

    add(1435,
        "Code Reusability",
        "این درس به موضوع «Code Reusability» در بخش کیفیت کد و بهترین شیوه‌ها می‌پردازد. سبک کدنویسی، نام‌گذاری، اصول DRY/KISS/SOLID، مستندسازی، ESLint/Prettier و بازبینی کد را یاد می‌گیرید.",
        ["Code Reusability: اصول یا ابزار کیفیت موردنظر را روی یک قطعه کد اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Code Reusability: خوانایی و سادگی را بر ترفندهای کوتاه‌نویسی ترجیح دهید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع تکراری را بازآرایی و با ESLint/Prettier بررسی کنید."],
        "function logger(prefix) {\n  return msg => console.log(prefix + ': ' + msg);\n}\nconst apiLog = logger('API');\napiLog('request finished');\n// JavaScript lesson 1435: Code Reusability",
        "خروجی نمونه:\nAPI: request finished\nنکته: خروجی مثال درس «Code Reusability» را با مفهوم آن مقایسه کنید.",
        "قواعد را در ابزار خودکار اعمال کنید تا بازبینی کد روی منطق و طراحی تمرکز کند.",
        "javascript");

    add(1436,
        "Code Documentation",
        "این درس به موضوع «Code Documentation» در بخش کیفیت کد و بهترین شیوه‌ها می‌پردازد. سبک کدنویسی، نام‌گذاری، اصول DRY/KISS/SOLID، مستندسازی، ESLint/Prettier و بازبینی کد را یاد می‌گیرید.",
        ["Code Documentation: اصول یا ابزار کیفیت موردنظر را روی یک قطعه کد اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Code Documentation: خوانایی و سادگی را بر ترفندهای کوتاه‌نویسی ترجیح دهید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع تکراری را بازآرایی و با ESLint/Prettier بررسی کنید."],
        "/**\n * Adds two numbers.\n * @param {number} a\n * @param {number} b\n * @returns {number}\n */\nfunction add(a, b) {\n  return a + b;\n}\nconsole.log(add(2, 3));\n// JavaScript lesson 1436: Code Documentation",
        "خروجی نمونه:\n5\nنکته: خروجی مثال درس «Code Documentation» را با مفهوم آن مقایسه کنید.",
        "قواعد را در ابزار خودکار اعمال کنید تا بازبینی کد روی منطق و طراحی تمرکز کند.",
        "javascript");

    add(1437,
        "JSDoc",
        "این درس به موضوع «JSDoc» در بخش کیفیت کد و بهترین شیوه‌ها می‌پردازد. سبک کدنویسی، نام‌گذاری، اصول DRY/KISS/SOLID، مستندسازی، ESLint/Prettier و بازبینی کد را یاد می‌گیرید.",
        ["JSDoc: اصول یا ابزار کیفیت موردنظر را روی یک قطعه کد اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "JSDoc: خوانایی و سادگی را بر ترفندهای کوتاه‌نویسی ترجیح دهید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع تکراری را بازآرایی و با ESLint/Prettier بررسی کنید."],
        "/**\n * Adds two numbers.\n * @param {number} a\n * @param {number} b\n * @returns {number}\n */\nfunction add(a, b) {\n  return a + b;\n}\nconsole.log(add(2, 3));\n// JavaScript lesson 1437: JSDoc",
        "خروجی نمونه:\n5\nنکته: خروجی مثال درس «JSDoc» را با مفهوم آن مقایسه کنید.",
        "قواعد را در ابزار خودکار اعمال کنید تا بازبینی کد روی منطق و طراحی تمرکز کند.",
        "javascript");

    add(1438,
        "ESLint",
        "این درس به موضوع «ESLint» در بخش کیفیت کد و بهترین شیوه‌ها می‌پردازد. سبک کدنویسی، نام‌گذاری، اصول DRY/KISS/SOLID، مستندسازی، ESLint/Prettier و بازبینی کد را یاد می‌گیرید.",
        ["ESLint: اصول یا ابزار کیفیت موردنظر را روی یک قطعه کد اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "ESLint: خوانایی و سادگی را بر ترفندهای کوتاه‌نویسی ترجیح دهید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع تکراری را بازآرایی و با ESLint/Prettier بررسی کنید."],
        "# Run ESLint on the project\nnpx eslint .\n# Fix simple issues automatically\nnpx eslint . --fix\n# JavaScript lesson 1438: ESLint",
        "خروجی نمونه:\n0 problems\nنکته: ESLint قواعد کیفیت و باگ‌های رایج را به‌صورت خودکار بررسی می‌کند.",
        "قواعد را در ابزار خودکار اعمال کنید تا بازبینی کد روی منطق و طراحی تمرکز کند.",
        "bash");

    add(1439,
        "Prettier",
        "این درس به موضوع «Prettier» در بخش کیفیت کد و بهترین شیوه‌ها می‌پردازد. سبک کدنویسی، نام‌گذاری، اصول DRY/KISS/SOLID، مستندسازی، ESLint/Prettier و بازبینی کد را یاد می‌گیرید.",
        ["Prettier: اصول یا ابزار کیفیت موردنظر را روی یک قطعه کد اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Prettier: خوانایی و سادگی را بر ترفندهای کوتاه‌نویسی ترجیح دهید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع تکراری را بازآرایی و با ESLint/Prettier بررسی کنید."],
        "# Format all project files\nnpx prettier --write \"src/**/*.js\"\n# Check formatting in CI\nnpx prettier --check .\n# JavaScript lesson 1439: Prettier",
        "خروجی نمونه:\nAll matched files use Prettier code style!\nنکته: Prettier فقط قالب‌بندی را یکدست می‌کند و منطق را تغییر نمی‌دهد.",
        "قواعد را در ابزار خودکار اعمال کنید تا بازبینی کد روی منطق و طراحی تمرکز کند.",
        "bash");

    add(1440,
        "Static Code Analysis",
        "این درس به موضوع «Static Code Analysis» در بخش کیفیت کد و بهترین شیوه‌ها می‌پردازد. سبک کدنویسی، نام‌گذاری، اصول DRY/KISS/SOLID، مستندسازی، ESLint/Prettier و بازبینی کد را یاد می‌گیرید.",
        ["Static Code Analysis: اصول یا ابزار کیفیت موردنظر را روی یک قطعه کد اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Static Code Analysis: خوانایی و سادگی را بر ترفندهای کوتاه‌نویسی ترجیح دهید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع تکراری را بازآرایی و با ESLint/Prettier بررسی کنید."],
        "# Run a linter and type checker\nnpx eslint .\nnpx tsc --noEmit\n# JavaScript lesson 1440: Static Code Analysis",
        "خروجی نمونه:\nNo static analysis errors\nنکته: تحلیل ایستا قبل از اجرا خطاهای منطقی و نوعی را پیدا می‌کند.",
        "قواعد را در ابزار خودکار اعمال کنید تا بازبینی کد روی منطق و طراحی تمرکز کند.",
        "bash");

    add(1441,
        "Refactoring",
        "این درس به موضوع «Refactoring» در بخش کیفیت کد و بهترین شیوه‌ها می‌پردازد. سبک کدنویسی، نام‌گذاری، اصول DRY/KISS/SOLID، مستندسازی، ESLint/Prettier و بازبینی کد را یاد می‌گیرید.",
        ["Refactoring: اصول یا ابزار کیفیت موردنظر را روی یک قطعه کد اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Refactoring: خوانایی و سادگی را بر ترفندهای کوتاه‌نویسی ترجیح دهید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع تکراری را بازآرایی و با ESLint/Prettier بررسی کنید."],
        "// Before: repeated calculation\nfunction area(w, h) { return w * h; }\nfunction cost(w, h, price) { return area(w, h) * price; }\nconsole.log(cost(2, 3, 10));\n// JavaScript lesson 1441: Refactoring",
        "خروجی نمونه:\n60\nنکته: خروجی مثال درس «Refactoring» را با مفهوم آن مقایسه کنید.",
        "قواعد را در ابزار خودکار اعمال کنید تا بازبینی کد روی منطق و طراحی تمرکز کند.",
        "javascript");

    add(1442,
        "Technical Debt",
        "این درس به موضوع «Technical Debt» در بخش کیفیت کد و بهترین شیوه‌ها می‌پردازد. سبک کدنویسی، نام‌گذاری، اصول DRY/KISS/SOLID، مستندسازی، ESLint/Prettier و بازبینی کد را یاد می‌گیرید.",
        ["Technical Debt: اصول یا ابزار کیفیت موردنظر را روی یک قطعه کد اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Technical Debt: خوانایی و سادگی را بر ترفندهای کوتاه‌نویسی ترجیح دهید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع تکراری را بازآرایی و با ESLint/Prettier بررسی کنید."],
        "const todo = [\n  { task: 'Extract validation helper', priority: 'high' },\n  { task: 'Add tests for payment module', priority: 'medium' }\n];\ntodo.forEach(item => console.log(item.priority + ': ' + item.task));\n// JavaScript lesson 1442: Technical Debt",
        "خروجی نمونه:\nhigh: Extract validation helper\nmedium: Add tests for payment module\nنکته: خروجی مثال درس «Technical Debt» را با مفهوم آن مقایسه کنید.",
        "قواعد را در ابزار خودکار اعمال کنید تا بازبینی کد روی منطق و طراحی تمرکز کند.",
        "javascript");

    add(1443,
        "Code Review",
        "این درس به موضوع «Code Review» در بخش کیفیت کد و بهترین شیوه‌ها می‌پردازد. سبک کدنویسی، نام‌گذاری، اصول DRY/KISS/SOLID، مستندسازی، ESLint/Prettier و بازبینی کد را یاد می‌گیرید.",
        ["Code Review: اصول یا ابزار کیفیت موردنظر را روی یک قطعه کد اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Code Review: خوانایی و سادگی را بر ترفندهای کوتاه‌نویسی ترجیح دهید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع تکراری را بازآرایی و با ESLint/Prettier بررسی کنید."],
        "const checklist = ['Correctness', 'Readability', 'Edge cases', 'Security', 'Tests'];\nchecklist.forEach(item => console.log('Check:', item));\n// JavaScript lesson 1443: Code Review",
        "خروجی نمونه:\nCheck: Correctness\nCheck: Readability\nCheck: Edge cases\nCheck: Security\nCheck: Tests\nنکته: خروجی مثال درس «Code Review» را با مفهوم آن مقایسه کنید.",
        "قواعد را در ابزار خودکار اعمال کنید تا بازبینی کد روی منطق و طراحی تمرکز کند.",
        "javascript");

    add(1444,
        "JavaScript Anti-Patterns",
        "این درس به موضوع «JavaScript Anti-Patterns» در بخش کیفیت کد و بهترین شیوه‌ها می‌پردازد. سبک کدنویسی، نام‌گذاری، اصول DRY/KISS/SOLID، مستندسازی، ESLint/Prettier و بازبینی کد را یاد می‌گیرید.",
        ["JavaScript Anti-Patterns: اصول یا ابزار کیفیت موردنظر را روی یک قطعه کد اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "JavaScript Anti-Patterns: خوانایی و سادگی را بر ترفندهای کوتاه‌نویسی ترجیح دهید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع تکراری را بازآرایی و با ESLint/Prettier بررسی کنید."],
        "// Anti-pattern: blocking the event loop with sync work\nconst start = Date.now();\nfor (let i = 0; i < 10000; i++) {}\nconsole.log('Loop finished in', Date.now() - start >= 0, 'ms');\n// JavaScript lesson 1444: JavaScript Anti-Patterns",
        "خروجی نمونه:\nLoop finished in true ms\nنکته: خروجی مثال درس «JavaScript Anti-Patterns» را با مفهوم آن مقایسه کنید.",
        "قواعد را در ابزار خودکار اعمال کنید تا بازبینی کد روی منطق و طراحی تمرکز کند.",
        "javascript");

})();
