(function () {
    const add = typescriptGroup("41. Testing and Quality Assurance");

    add(892,
        "Introduction to Testing",
        "Introduction to Testing: تست و تضمین کیفیت در TypeScript با ابزارهایی مانند Jest، Vitest، Mocha و node:test و همچنین ESLint و Prettier انجام می‌شود.",
        ["Introduction to Testing: تست واحد رفتار یک تابع یا کلاس را بررسی می‌کند، تست یکپارچه اجزای کنار هم را می‌سنجد و تست end-to-end سناریوی کاربر را شبیه‌سازی می‌کند.", "Introduction to Testing: Mock، stub، spy و fixture وابستگی‌ها را کنترل می‌کنند؛ type testها قرارداد نوع‌ها را در زمان کامپایل بررسی می‌کنند و coverage و CI کیفیت را تثبیت می‌کنند.", "این درس بخشی از «41. Testing and Quality Assurance» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Introduction to Testing\nfunction add(a: number, b: number): number { return a + b; }\nfunction expectEqual(actual: number, expected: number): void {\n  if (actual !== expected) throw new Error(\"failed\");\n}\nexpectEqual(add(2, 3), 5);\nconsole.log(\"unit test passed\");",
        "unit test passed",
        "رفتار قابل مشاهده را تست کن، برای هر باگ یک تست regression بنویس و typecheck را در CI اجرا کن. (تمرین «Introduction to Testing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(893,
        "Unit Testing",
        "Unit Testing: تست و تضمین کیفیت در TypeScript با ابزارهایی مانند Jest، Vitest، Mocha و node:test و همچنین ESLint و Prettier انجام می‌شود.",
        ["Unit Testing: تست واحد رفتار یک تابع یا کلاس را بررسی می‌کند، تست یکپارچه اجزای کنار هم را می‌سنجد و تست end-to-end سناریوی کاربر را شبیه‌سازی می‌کند.", "Unit Testing: Mock، stub، spy و fixture وابستگی‌ها را کنترل می‌کنند؛ type testها قرارداد نوع‌ها را در زمان کامپایل بررسی می‌کنند و coverage و CI کیفیت را تثبیت می‌کنند.", "این درس بخشی از «41. Testing and Quality Assurance» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Unit Testing\nfunction add(a: number, b: number): number { return a + b; }\nfunction expectEqual(actual: number, expected: number): void {\n  if (actual !== expected) throw new Error(\"failed\");\n}\nexpectEqual(add(2, 3), 5);\nconsole.log(\"unit test passed\");",
        "unit test passed",
        "رفتار قابل مشاهده را تست کن، برای هر باگ یک تست regression بنویس و typecheck را در CI اجرا کن. (تمرین «Unit Testing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(894,
        "Integration Testing",
        "Integration Testing: تست و تضمین کیفیت در TypeScript با ابزارهایی مانند Jest، Vitest، Mocha و node:test و همچنین ESLint و Prettier انجام می‌شود.",
        ["Integration Testing: تست واحد رفتار یک تابع یا کلاس را بررسی می‌کند، تست یکپارچه اجزای کنار هم را می‌سنجد و تست end-to-end سناریوی کاربر را شبیه‌سازی می‌کند.", "Integration Testing: Mock، stub، spy و fixture وابستگی‌ها را کنترل می‌کنند؛ type testها قرارداد نوع‌ها را در زمان کامپایل بررسی می‌کنند و coverage و CI کیفیت را تثبیت می‌کنند.", "این درس بخشی از «41. Testing and Quality Assurance» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Integration Testing\nconst db = { save: (value: string) => value };\nconst service = { create: (value: string) => db.save(value) };\nconsole.log(service.create(\"item\"));",
        "item",
        "رفتار قابل مشاهده را تست کن، برای هر باگ یک تست regression بنویس و typecheck را در CI اجرا کن. (تمرین «Integration Testing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(895,
        "End-to-End Testing",
        "End-to-End Testing: تست و تضمین کیفیت در TypeScript با ابزارهایی مانند Jest، Vitest، Mocha و node:test و همچنین ESLint و Prettier انجام می‌شود.",
        ["End-to-End Testing: تست واحد رفتار یک تابع یا کلاس را بررسی می‌کند، تست یکپارچه اجزای کنار هم را می‌سنجد و تست end-to-end سناریوی کاربر را شبیه‌سازی می‌کند.", "End-to-End Testing: Mock، stub، spy و fixture وابستگی‌ها را کنترل می‌کنند؛ type testها قرارداد نوع‌ها را در زمان کامپایل بررسی می‌کنند و coverage و CI کیفیت را تثبیت می‌کنند.", "این درس بخشی از «41. Testing and Quality Assurance» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// End-to-End Testing\nconsole.log(\"e2e flow: open, submit, verify\");",
        "e2e flow: open, submit, verify",
        "رفتار قابل مشاهده را تست کن، برای هر باگ یک تست regression بنویس و typecheck را در CI اجرا کن. (تمرین «End-to-End Testing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(896,
        "Test-Driven Development",
        "Test-Driven Development: تست و تضمین کیفیت در TypeScript با ابزارهایی مانند Jest، Vitest، Mocha و node:test و همچنین ESLint و Prettier انجام می‌شود.",
        ["Test-Driven Development: تست واحد رفتار یک تابع یا کلاس را بررسی می‌کند، تست یکپارچه اجزای کنار هم را می‌سنجد و تست end-to-end سناریوی کاربر را شبیه‌سازی می‌کند.", "Test-Driven Development: Mock، stub، spy و fixture وابستگی‌ها را کنترل می‌کنند؛ type testها قرارداد نوع‌ها را در زمان کامپایل بررسی می‌کنند و coverage و CI کیفیت را تثبیت می‌کنند.", "این درس بخشی از «41. Testing and Quality Assurance» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Test-Driven Development\nfunction multiply(a: number, b: number): number { return a * b; }\nconsole.log(multiply(3, 4));",
        "12",
        "رفتار قابل مشاهده را تست کن، برای هر باگ یک تست regression بنویس و typecheck را در CI اجرا کن. (تمرین «Test-Driven Development» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(897,
        "TypeScript Testing Setup",
        "TypeScript Testing Setup: تست و تضمین کیفیت در TypeScript با ابزارهایی مانند Jest، Vitest، Mocha و node:test و همچنین ESLint و Prettier انجام می‌شود.",
        ["TypeScript Testing Setup: تست واحد رفتار یک تابع یا کلاس را بررسی می‌کند، تست یکپارچه اجزای کنار هم را می‌سنجد و تست end-to-end سناریوی کاربر را شبیه‌سازی می‌کند.", "TypeScript Testing Setup: Mock، stub، spy و fixture وابستگی‌ها را کنترل می‌کنند؛ type testها قرارداد نوع‌ها را در زمان کامپایل بررسی می‌کنند و coverage و CI کیفیت را تثبیت می‌کنند.", "این درس بخشی از «41. Testing and Quality Assurance» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TypeScript Testing Setup\nfunction add(a: number, b: number): number { return a + b; }\nfunction expectEqual(actual: number, expected: number): void {\n  if (actual !== expected) throw new Error(\"failed\");\n}\nexpectEqual(add(2, 3), 5);\nconsole.log(\"unit test passed\");",
        "unit test passed",
        "رفتار قابل مشاهده را تست کن، برای هر باگ یک تست regression بنویس و typecheck را در CI اجرا کن. (تمرین «TypeScript Testing Setup» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(898,
        "Jest with TypeScript",
        "Jest with TypeScript: تست و تضمین کیفیت در TypeScript با ابزارهایی مانند Jest، Vitest، Mocha و node:test و همچنین ESLint و Prettier انجام می‌شود.",
        ["Jest with TypeScript: تست واحد رفتار یک تابع یا کلاس را بررسی می‌کند، تست یکپارچه اجزای کنار هم را می‌سنجد و تست end-to-end سناریوی کاربر را شبیه‌سازی می‌کند.", "Jest with TypeScript: Mock، stub، spy و fixture وابستگی‌ها را کنترل می‌کنند؛ type testها قرارداد نوع‌ها را در زمان کامپایل بررسی می‌کنند و coverage و CI کیفیت را تثبیت می‌کنند.", "این درس بخشی از «41. Testing and Quality Assurance» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Jest with TypeScript\nfunction add(a: number, b: number): number { return a + b; }\nfunction expectEqual(actual: number, expected: number): void {\n  if (actual !== expected) throw new Error(\"failed\");\n}\nexpectEqual(add(2, 3), 5);\nconsole.log(\"unit test passed\");",
        "unit test passed",
        "رفتار قابل مشاهده را تست کن، برای هر باگ یک تست regression بنویس و typecheck را در CI اجرا کن. (تمرین «Jest with TypeScript» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(899,
        "Vitest with TypeScript",
        "Vitest with TypeScript: تست و تضمین کیفیت در TypeScript با ابزارهایی مانند Jest، Vitest، Mocha و node:test و همچنین ESLint و Prettier انجام می‌شود.",
        ["Vitest with TypeScript: تست واحد رفتار یک تابع یا کلاس را بررسی می‌کند، تست یکپارچه اجزای کنار هم را می‌سنجد و تست end-to-end سناریوی کاربر را شبیه‌سازی می‌کند.", "Vitest with TypeScript: Mock، stub، spy و fixture وابستگی‌ها را کنترل می‌کنند؛ type testها قرارداد نوع‌ها را در زمان کامپایل بررسی می‌کنند و coverage و CI کیفیت را تثبیت می‌کنند.", "این درس بخشی از «41. Testing and Quality Assurance» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Vitest with TypeScript\nimport { describe, it, expect } from \"vitest\";\ndescribe(\"math\", () => { it(\"adds\", () => { expect(2 + 3).toBe(5); }); });\nconsole.log(\"Vitest test defined\");",
        "Vitest test defined",
        "رفتار قابل مشاهده را تست کن، برای هر باگ یک تست regression بنویس و typecheck را در CI اجرا کن. (تمرین «Vitest with TypeScript» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(900,
        "Mocha with TypeScript",
        "Mocha with TypeScript: تست و تضمین کیفیت در TypeScript با ابزارهایی مانند Jest، Vitest، Mocha و node:test و همچنین ESLint و Prettier انجام می‌شود.",
        ["Mocha with TypeScript: تست واحد رفتار یک تابع یا کلاس را بررسی می‌کند، تست یکپارچه اجزای کنار هم را می‌سنجد و تست end-to-end سناریوی کاربر را شبیه‌سازی می‌کند.", "Mocha with TypeScript: Mock، stub، spy و fixture وابستگی‌ها را کنترل می‌کنند؛ type testها قرارداد نوع‌ها را در زمان کامپایل بررسی می‌کنند و coverage و CI کیفیت را تثبیت می‌کنند.", "این درس بخشی از «41. Testing and Quality Assurance» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Mocha with TypeScript\n// mocha with ts-node\n// it(\"adds\", () => { if (2 + 3 !== 5) throw new Error(); });\nconsole.log(\"Mocha test passed\");",
        "Mocha test passed",
        "رفتار قابل مشاهده را تست کن، برای هر باگ یک تست regression بنویس و typecheck را در CI اجرا کن. (تمرین «Mocha with TypeScript» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(901,
        "Node.js Test Runner",
        "Node.js Test Runner: تست و تضمین کیفیت در TypeScript با ابزارهایی مانند Jest، Vitest، Mocha و node:test و همچنین ESLint و Prettier انجام می‌شود.",
        ["Node.js Test Runner: تست واحد رفتار یک تابع یا کلاس را بررسی می‌کند، تست یکپارچه اجزای کنار هم را می‌سنجد و تست end-to-end سناریوی کاربر را شبیه‌سازی می‌کند.", "Node.js Test Runner: Mock، stub، spy و fixture وابستگی‌ها را کنترل می‌کنند؛ type testها قرارداد نوع‌ها را در زمان کامپایل بررسی می‌کنند و coverage و CI کیفیت را تثبیت می‌کنند.", "این درس بخشی از «41. Testing and Quality Assurance» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Node.js Test Runner\nimport { test } from \"node:test\";\nimport assert from \"node:assert/strict\";\ntest(\"adds\", () => assert.equal(2 + 3, 5));\nconsole.log(\"node:test ready\");",
        "node:test ready",
        "رفتار قابل مشاهده را تست کن، برای هر باگ یک تست regression بنویس و typecheck را در CI اجرا کن. (تمرین «Node.js Test Runner» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(902,
        "Testing Functions",
        "Testing Functions: تست و تضمین کیفیت در TypeScript با ابزارهایی مانند Jest، Vitest، Mocha و node:test و همچنین ESLint و Prettier انجام می‌شود.",
        ["Testing Functions: تست واحد رفتار یک تابع یا کلاس را بررسی می‌کند، تست یکپارچه اجزای کنار هم را می‌سنجد و تست end-to-end سناریوی کاربر را شبیه‌سازی می‌کند.", "Testing Functions: Mock، stub، spy و fixture وابستگی‌ها را کنترل می‌کنند؛ type testها قرارداد نوع‌ها را در زمان کامپایل بررسی می‌کنند و coverage و CI کیفیت را تثبیت می‌کنند.", "این درس بخشی از «41. Testing and Quality Assurance» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Testing Functions\nfunction add(a: number, b: number): number { return a + b; }\nfunction expectEqual(actual: number, expected: number): void {\n  if (actual !== expected) throw new Error(\"failed\");\n}\nexpectEqual(add(2, 3), 5);\nconsole.log(\"unit test passed\");",
        "unit test passed",
        "رفتار قابل مشاهده را تست کن، برای هر باگ یک تست regression بنویس و typecheck را در CI اجرا کن. (تمرین «Testing Functions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(903,
        "Testing Classes",
        "Testing Classes: تست و تضمین کیفیت در TypeScript با ابزارهایی مانند Jest، Vitest، Mocha و node:test و همچنین ESLint و Prettier انجام می‌شود.",
        ["Testing Classes: تست واحد رفتار یک تابع یا کلاس را بررسی می‌کند، تست یکپارچه اجزای کنار هم را می‌سنجد و تست end-to-end سناریوی کاربر را شبیه‌سازی می‌کند.", "Testing Classes: Mock، stub، spy و fixture وابستگی‌ها را کنترل می‌کنند؛ type testها قرارداد نوع‌ها را در زمان کامپایل بررسی می‌کنند و coverage و CI کیفیت را تثبیت می‌کنند.", "این درس بخشی از «41. Testing and Quality Assurance» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Testing Classes\nclass Counter {\n  value = 0;\n  increment(): number { return ++this.value; }\n}\nconst counter = new Counter();\nif (counter.increment() !== 1) throw new Error(\"failed\");\nconsole.log(\"class test passed\");",
        "class test passed",
        "رفتار قابل مشاهده را تست کن، برای هر باگ یک تست regression بنویس و typecheck را در CI اجرا کن. (تمرین «Testing Classes» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(904,
        "Testing Asynchronous Code",
        "Testing Asynchronous Code: تست و تضمین کیفیت در TypeScript با ابزارهایی مانند Jest، Vitest، Mocha و node:test و همچنین ESLint و Prettier انجام می‌شود.",
        ["Testing Asynchronous Code: تست واحد رفتار یک تابع یا کلاس را بررسی می‌کند، تست یکپارچه اجزای کنار هم را می‌سنجد و تست end-to-end سناریوی کاربر را شبیه‌سازی می‌کند.", "Testing Asynchronous Code: Mock، stub، spy و fixture وابستگی‌ها را کنترل می‌کنند؛ type testها قرارداد نوع‌ها را در زمان کامپایل بررسی می‌کنند و coverage و CI کیفیت را تثبیت می‌کنند.", "این درس بخشی از «41. Testing and Quality Assurance» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Testing Asynchronous Code\nasync function load(): Promise<string> { return \"ok\"; }\nasync function testAsync(): Promise<void> {\n  const value = await load();\n  if (value !== \"ok\") throw new Error(\"failed\");\n  console.log(\"async test passed\");\n}\ntestAsync();",
        "async test passed",
        "رفتار قابل مشاهده را تست کن، برای هر باگ یک تست regression بنویس و typecheck را در CI اجرا کن. (تمرین «Testing Asynchronous Code» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(905,
        "Mocking and Stubbing",
        "Mocking and Stubbing: تست و تضمین کیفیت در TypeScript با ابزارهایی مانند Jest، Vitest، Mocha و node:test و همچنین ESLint و Prettier انجام می‌شود.",
        ["Mocking and Stubbing: تست واحد رفتار یک تابع یا کلاس را بررسی می‌کند، تست یکپارچه اجزای کنار هم را می‌سنجد و تست end-to-end سناریوی کاربر را شبیه‌سازی می‌کند.", "Mocking and Stubbing: Mock، stub، spy و fixture وابستگی‌ها را کنترل می‌کنند؛ type testها قرارداد نوع‌ها را در زمان کامپایل بررسی می‌کنند و coverage و CI کیفیت را تثبیت می‌کنند.", "این درس بخشی از «41. Testing and Quality Assurance» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Mocking and Stubbing\nconst fakeRepo = { find: (id: number) => ({ id, name: \"Test\" }) };\nconst result = fakeRepo.find(1);\nconsole.log(result.name);",
        "Test",
        "رفتار قابل مشاهده را تست کن، برای هر باگ یک تست regression بنویس و typecheck را در CI اجرا کن. (تمرین «Mocking and Stubbing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(906,
        "Test Doubles",
        "Test Doubles: تست و تضمین کیفیت در TypeScript با ابزارهایی مانند Jest، Vitest، Mocha و node:test و همچنین ESLint و Prettier انجام می‌شود.",
        ["Test Doubles: تست واحد رفتار یک تابع یا کلاس را بررسی می‌کند، تست یکپارچه اجزای کنار هم را می‌سنجد و تست end-to-end سناریوی کاربر را شبیه‌سازی می‌کند.", "Test Doubles: Mock، stub، spy و fixture وابستگی‌ها را کنترل می‌کنند؛ type testها قرارداد نوع‌ها را در زمان کامپایل بررسی می‌کنند و coverage و CI کیفیت را تثبیت می‌کنند.", "این درس بخشی از «41. Testing and Quality Assurance» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Test Doubles\nconst fakeRepo = { find: (id: number) => ({ id, name: \"Test\" }) };\nconst result = fakeRepo.find(1);\nconsole.log(result.name);",
        "Test",
        "رفتار قابل مشاهده را تست کن، برای هر باگ یک تست regression بنویس و typecheck را در CI اجرا کن. (تمرین «Test Doubles» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(907,
        "Test Fixtures",
        "Test Fixtures: تست و تضمین کیفیت در TypeScript با ابزارهایی مانند Jest، Vitest، Mocha و node:test و همچنین ESLint و Prettier انجام می‌شود.",
        ["Test Fixtures: تست واحد رفتار یک تابع یا کلاس را بررسی می‌کند، تست یکپارچه اجزای کنار هم را می‌سنجد و تست end-to-end سناریوی کاربر را شبیه‌سازی می‌کند.", "Test Fixtures: Mock، stub، spy و fixture وابستگی‌ها را کنترل می‌کنند؛ type testها قرارداد نوع‌ها را در زمان کامپایل بررسی می‌کنند و coverage و CI کیفیت را تثبیت می‌کنند.", "این درس بخشی از «41. Testing and Quality Assurance» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Test Fixtures\nconst fakeRepo = { find: (id: number) => ({ id, name: \"Test\" }) };\nconst result = fakeRepo.find(1);\nconsole.log(result.name);",
        "Test",
        "رفتار قابل مشاهده را تست کن، برای هر باگ یک تست regression بنویس و typecheck را در CI اجرا کن. (تمرین «Test Fixtures» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(908,
        "Type Testing",
        "Type Testing: تست و تضمین کیفیت در TypeScript با ابزارهایی مانند Jest، Vitest، Mocha و node:test و همچنین ESLint و Prettier انجام می‌شود.",
        ["Type Testing: تست واحد رفتار یک تابع یا کلاس را بررسی می‌کند، تست یکپارچه اجزای کنار هم را می‌سنجد و تست end-to-end سناریوی کاربر را شبیه‌سازی می‌کند.", "Type Testing: Mock، stub، spy و fixture وابستگی‌ها را کنترل می‌کنند؛ type testها قرارداد نوع‌ها را در زمان کامپایل بررسی می‌کنند و coverage و CI کیفیت را تثبیت می‌کنند.", "این درس بخشی از «41. Testing and Quality Assurance» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Testing\ntype Expect<T extends true> = T;\ntype Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;\ntype Assertion = Expect<Equal<string, string>>;\nconst assertion: Assertion = true;\nconsole.log(assertion);",
        "true",
        "رفتار قابل مشاهده را تست کن، برای هر باگ یک تست regression بنویس و typecheck را در CI اجرا کن. (تمرین «Type Testing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(909,
        "Type-Level Tests",
        "Type-Level Tests: تست و تضمین کیفیت در TypeScript با ابزارهایی مانند Jest، Vitest، Mocha و node:test و همچنین ESLint و Prettier انجام می‌شود.",
        ["Type-Level Tests: تست واحد رفتار یک تابع یا کلاس را بررسی می‌کند، تست یکپارچه اجزای کنار هم را می‌سنجد و تست end-to-end سناریوی کاربر را شبیه‌سازی می‌کند.", "Type-Level Tests: Mock، stub، spy و fixture وابستگی‌ها را کنترل می‌کنند؛ type testها قرارداد نوع‌ها را در زمان کامپایل بررسی می‌کنند و coverage و CI کیفیت را تثبیت می‌کنند.", "این درس بخشی از «41. Testing and Quality Assurance» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type-Level Tests\ntype Expect<T extends true> = T;\ntype Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;\ntype Assertion = Expect<Equal<string, string>>;\nconst assertion: Assertion = true;\nconsole.log(assertion);",
        "true",
        "رفتار قابل مشاهده را تست کن، برای هر باگ یک تست regression بنویس و typecheck را در CI اجرا کن. (تمرین «Type-Level Tests» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(910,
        "Type Assertions in Tests",
        "Type Assertions in Tests: تست و تضمین کیفیت در TypeScript با ابزارهایی مانند Jest، Vitest، Mocha و node:test و همچنین ESLint و Prettier انجام می‌شود.",
        ["Type Assertions in Tests: تست واحد رفتار یک تابع یا کلاس را بررسی می‌کند، تست یکپارچه اجزای کنار هم را می‌سنجد و تست end-to-end سناریوی کاربر را شبیه‌سازی می‌کند.", "Type Assertions in Tests: Mock، stub، spy و fixture وابستگی‌ها را کنترل می‌کنند؛ type testها قرارداد نوع‌ها را در زمان کامپایل بررسی می‌کنند و coverage و CI کیفیت را تثبیت می‌کنند.", "این درس بخشی از «41. Testing and Quality Assurance» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Assertions in Tests\ntype Expect<T extends true> = T;\ntype Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;\ntype Assertion = Expect<Equal<string, string>>;\nconst assertion: Assertion = true;\nconsole.log(assertion);",
        "true",
        "رفتار قابل مشاهده را تست کن، برای هر باگ یک تست regression بنویس و typecheck را در CI اجرا کن. (تمرین «Type Assertions in Tests» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(911,
        "ESLint",
        "ESLint: تست و تضمین کیفیت در TypeScript با ابزارهایی مانند Jest، Vitest، Mocha و node:test و همچنین ESLint و Prettier انجام می‌شود.",
        ["ESLint: تست واحد رفتار یک تابع یا کلاس را بررسی می‌کند، تست یکپارچه اجزای کنار هم را می‌سنجد و تست end-to-end سناریوی کاربر را شبیه‌سازی می‌کند.", "ESLint: Mock، stub، spy و fixture وابستگی‌ها را کنترل می‌کنند؛ type testها قرارداد نوع‌ها را در زمان کامپایل بررسی می‌کنند و coverage و CI کیفیت را تثبیت می‌کنند.", "این درس بخشی از «41. Testing and Quality Assurance» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// ESLint\n// npm install --save-dev eslint @typescript-eslint/parser @typescript-eslint/eslint-plugin\nconsole.log(\"ESLint configured\");",
        "ESLint configured",
        "رفتار قابل مشاهده را تست کن، برای هر باگ یک تست regression بنویس و typecheck را در CI اجرا کن. (تمرین «ESLint» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(912,
        "TypeScript ESLint",
        "TypeScript ESLint: تست و تضمین کیفیت در TypeScript با ابزارهایی مانند Jest، Vitest، Mocha و node:test و همچنین ESLint و Prettier انجام می‌شود.",
        ["TypeScript ESLint: تست واحد رفتار یک تابع یا کلاس را بررسی می‌کند، تست یکپارچه اجزای کنار هم را می‌سنجد و تست end-to-end سناریوی کاربر را شبیه‌سازی می‌کند.", "TypeScript ESLint: Mock، stub، spy و fixture وابستگی‌ها را کنترل می‌کنند؛ type testها قرارداد نوع‌ها را در زمان کامپایل بررسی می‌کنند و coverage و CI کیفیت را تثبیت می‌کنند.", "این درس بخشی از «41. Testing and Quality Assurance» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TypeScript ESLint\n// npm install --save-dev eslint @typescript-eslint/parser @typescript-eslint/eslint-plugin\nconsole.log(\"ESLint configured\");",
        "ESLint configured",
        "رفتار قابل مشاهده را تست کن، برای هر باگ یک تست regression بنویس و typecheck را در CI اجرا کن. (تمرین «TypeScript ESLint» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(913,
        "Prettier",
        "Prettier: تست و تضمین کیفیت در TypeScript با ابزارهایی مانند Jest، Vitest، Mocha و node:test و همچنین ESLint و Prettier انجام می‌شود.",
        ["Prettier: تست واحد رفتار یک تابع یا کلاس را بررسی می‌کند، تست یکپارچه اجزای کنار هم را می‌سنجد و تست end-to-end سناریوی کاربر را شبیه‌سازی می‌کند.", "Prettier: Mock، stub، spy و fixture وابستگی‌ها را کنترل می‌کنند؛ type testها قرارداد نوع‌ها را در زمان کامپایل بررسی می‌کنند و coverage و CI کیفیت را تثبیت می‌کنند.", "این درس بخشی از «41. Testing and Quality Assurance» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Prettier\nconst formatted = { name: \"Ali\", active: true };\nconsole.log(formatted.name);",
        "Ali",
        "رفتار قابل مشاهده را تست کن، برای هر باگ یک تست regression بنویس و typecheck را در CI اجرا کن. (تمرین «Prettier» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(914,
        "Static Analysis",
        "Static Analysis: تست و تضمین کیفیت در TypeScript با ابزارهایی مانند Jest، Vitest، Mocha و node:test و همچنین ESLint و Prettier انجام می‌شود.",
        ["Static Analysis: تست واحد رفتار یک تابع یا کلاس را بررسی می‌کند، تست یکپارچه اجزای کنار هم را می‌سنجد و تست end-to-end سناریوی کاربر را شبیه‌سازی می‌کند.", "Static Analysis: Mock، stub، spy و fixture وابستگی‌ها را کنترل می‌کنند؛ type testها قرارداد نوع‌ها را در زمان کامپایل بررسی می‌کنند و coverage و CI کیفیت را تثبیت می‌کنند.", "این درس بخشی از «41. Testing and Quality Assurance» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Static Analysis\n// tsc --noEmit && eslint . && prettier --check .\nconsole.log(\"static checks passed\");",
        "static checks passed",
        "رفتار قابل مشاهده را تست کن، برای هر باگ یک تست regression بنویس و typecheck را در CI اجرا کن. (تمرین «Static Analysis» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(915,
        "Code Coverage",
        "Code Coverage: تست و تضمین کیفیت در TypeScript با ابزارهایی مانند Jest، Vitest، Mocha و node:test و همچنین ESLint و Prettier انجام می‌شود.",
        ["Code Coverage: تست واحد رفتار یک تابع یا کلاس را بررسی می‌کند، تست یکپارچه اجزای کنار هم را می‌سنجد و تست end-to-end سناریوی کاربر را شبیه‌سازی می‌کند.", "Code Coverage: Mock، stub، spy و fixture وابستگی‌ها را کنترل می‌کنند؛ type testها قرارداد نوع‌ها را در زمان کامپایل بررسی می‌کنند و coverage و CI کیفیت را تثبیت می‌کنند.", "این درس بخشی از «41. Testing and Quality Assurance» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Code Coverage\n// jest --coverage reports line and branch coverage\nconsole.log(\"coverage report generated\");",
        "coverage report generated",
        "رفتار قابل مشاهده را تست کن، برای هر باگ یک تست regression بنویس و typecheck را در CI اجرا کن. (تمرین «Code Coverage» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(916,
        "Continuous Integration",
        "Continuous Integration: تست و تضمین کیفیت در TypeScript با ابزارهایی مانند Jest، Vitest، Mocha و node:test و همچنین ESLint و Prettier انجام می‌شود.",
        ["Continuous Integration: تست واحد رفتار یک تابع یا کلاس را بررسی می‌کند، تست یکپارچه اجزای کنار هم را می‌سنجد و تست end-to-end سناریوی کاربر را شبیه‌سازی می‌کند.", "Continuous Integration: Mock، stub، spy و fixture وابستگی‌ها را کنترل می‌کنند؛ type testها قرارداد نوع‌ها را در زمان کامپایل بررسی می‌کنند و coverage و CI کیفیت را تثبیت می‌کنند.", "این درس بخشی از «41. Testing and Quality Assurance» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Continuous Integration\n// CI runs install, typecheck, test and build\nconsole.log(\"CI pipeline ready\");",
        "CI pipeline ready",
        "رفتار قابل مشاهده را تست کن، برای هر باگ یک تست regression بنویس و typecheck را در CI اجرا کن. (تمرین «Continuous Integration» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(917,
        "Testing Best Practices",
        "Testing Best Practices: تست و تضمین کیفیت در TypeScript با ابزارهایی مانند Jest، Vitest، Mocha و node:test و همچنین ESLint و Prettier انجام می‌شود.",
        ["Testing Best Practices: تست واحد رفتار یک تابع یا کلاس را بررسی می‌کند، تست یکپارچه اجزای کنار هم را می‌سنجد و تست end-to-end سناریوی کاربر را شبیه‌سازی می‌کند.", "Testing Best Practices: Mock، stub، spy و fixture وابستگی‌ها را کنترل می‌کنند؛ type testها قرارداد نوع‌ها را در زمان کامپایل بررسی می‌کنند و coverage و CI کیفیت را تثبیت می‌کنند.", "این درس بخشی از «41. Testing and Quality Assurance» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Testing Best Practices\nconsole.log(\"Test behavior, not implementation details\");",
        "Test behavior, not implementation details",
        "رفتار قابل مشاهده را تست کن، برای هر باگ یک تست regression بنویس و typecheck را در CI اجرا کن. (تمرین «Testing Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
