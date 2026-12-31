(function () {
    const add = typescriptGroup("12. Loops and Iteration");

    add(185,
        "Introduction to Loops",
        "Introduction to Loops: حلقه‌ها و تکرار در TypeScript با for، while، do...while، for...in، for...of و پروتکل‌های iterator انجام می‌شوند.",
        ["Introduction to Loops: for...of روی مقادیر iterable مانند آرایه، Map و Set حرکت می‌کند، در حالی که for...in کلیدهای شیء را پیمایش می‌کند.", "Introduction to Loops: Generatorها با yield جریان را کنترل می‌کنند و async iteratorها امکان پیمایش داده‌های نامتقارن با for await...of را می‌دهند.", "این درس بخشی از «12. Loops and Iteration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Introduction to Loops\nfor (let i = 1; i <= 3; i++) {\n  console.log(i);\n}",
        "1\n2\n3",
        "برای پیمایش مقادیر از for...of و برای پیمایش کلیدهای شیء از for...in استفاده کن و در حلقه‌ها شرط پایان را دقیق بنویس. (تمرین «Introduction to Loops» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(186,
        "for Loop",
        "for Loop: حلقه‌ها و تکرار در TypeScript با for، while، do...while، for...in، for...of و پروتکل‌های iterator انجام می‌شوند.",
        ["for Loop: for...of روی مقادیر iterable مانند آرایه، Map و Set حرکت می‌کند، در حالی که for...in کلیدهای شیء را پیمایش می‌کند.", "for Loop: Generatorها با yield جریان را کنترل می‌کنند و async iteratorها امکان پیمایش داده‌های نامتقارن با for await...of را می‌دهند.", "این درس بخشی از «12. Loops and Iteration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// for Loop\nfor (let i = 1; i <= 3; i++) {\n  console.log(i);\n}",
        "1\n2\n3",
        "برای پیمایش مقادیر از for...of و برای پیمایش کلیدهای شیء از for...in استفاده کن و در حلقه‌ها شرط پایان را دقیق بنویس. (تمرین «for Loop» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(187,
        "while Loop",
        "while Loop: حلقه‌ها و تکرار در TypeScript با for، while، do...while، for...in، for...of و پروتکل‌های iterator انجام می‌شوند.",
        ["while Loop: for...of روی مقادیر iterable مانند آرایه، Map و Set حرکت می‌کند، در حالی که for...in کلیدهای شیء را پیمایش می‌کند.", "while Loop: Generatorها با yield جریان را کنترل می‌کنند و async iteratorها امکان پیمایش داده‌های نامتقارن با for await...of را می‌دهند.", "این درس بخشی از «12. Loops and Iteration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// while Loop\nlet count = 1;\nwhile (count <= 2) {\n  console.log(count);\n  count++;\n}",
        "1\n2",
        "برای پیمایش مقادیر از for...of و برای پیمایش کلیدهای شیء از for...in استفاده کن و در حلقه‌ها شرط پایان را دقیق بنویس. (تمرین «while Loop» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(188,
        "do...while Loop",
        "do...while Loop: حلقه‌ها و تکرار در TypeScript با for، while، do...while، for...in، for...of و پروتکل‌های iterator انجام می‌شوند.",
        ["do...while Loop: for...of روی مقادیر iterable مانند آرایه، Map و Set حرکت می‌کند، در حالی که for...in کلیدهای شیء را پیمایش می‌کند.", "do...while Loop: Generatorها با yield جریان را کنترل می‌کنند و async iteratorها امکان پیمایش داده‌های نامتقارن با for await...of را می‌دهند.", "این درس بخشی از «12. Loops and Iteration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// do...while Loop\nlet count = 0;\ndo {\n  count++;\n} while (count < 2);\nconsole.log(count);",
        "2",
        "برای پیمایش مقادیر از for...of و برای پیمایش کلیدهای شیء از for...in استفاده کن و در حلقه‌ها شرط پایان را دقیق بنویس. (تمرین «do...while Loop» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(189,
        "for...in Loop",
        "for...in Loop: حلقه‌ها و تکرار در TypeScript با for، while، do...while، for...in، for...of و پروتکل‌های iterator انجام می‌شوند.",
        ["for...in Loop: for...of روی مقادیر iterable مانند آرایه، Map و Set حرکت می‌کند، در حالی که for...in کلیدهای شیء را پیمایش می‌کند.", "for...in Loop: Generatorها با yield جریان را کنترل می‌کنند و async iteratorها امکان پیمایش داده‌های نامتقارن با for await...of را می‌دهند.", "این درس بخشی از «12. Loops and Iteration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// for...in Loop\nconst user = { name: \"Ali\", age: 20 };\nfor (const key in user) {\n  console.log(key);\n}",
        "name\nage",
        "برای پیمایش مقادیر از for...of و برای پیمایش کلیدهای شیء از for...in استفاده کن و در حلقه‌ها شرط پایان را دقیق بنویس. (تمرین «for...in Loop» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(190,
        "for...of Loop",
        "for...of Loop: حلقه‌ها و تکرار در TypeScript با for، while، do...while، for...in، for...of و پروتکل‌های iterator انجام می‌شوند.",
        ["for...of Loop: for...of روی مقادیر iterable مانند آرایه، Map و Set حرکت می‌کند، در حالی که for...in کلیدهای شیء را پیمایش می‌کند.", "for...of Loop: Generatorها با yield جریان را کنترل می‌کنند و async iteratorها امکان پیمایش داده‌های نامتقارن با for await...of را می‌دهند.", "این درس بخشی از «12. Loops and Iteration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// for...of Loop\nfor (const value of [10, 20]) {\n  console.log(value);\n}",
        "10\n20",
        "برای پیمایش مقادیر از for...of و برای پیمایش کلیدهای شیء از for...in استفاده کن و در حلقه‌ها شرط پایان را دقیق بنویس. (تمرین «for...of Loop» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(191,
        "break Statement",
        "break Statement: حلقه‌ها و تکرار در TypeScript با for، while، do...while، for...in، for...of و پروتکل‌های iterator انجام می‌شوند.",
        ["break Statement: for...of روی مقادیر iterable مانند آرایه، Map و Set حرکت می‌کند، در حالی که for...in کلیدهای شیء را پیمایش می‌کند.", "break Statement: Generatorها با yield جریان را کنترل می‌کنند و async iteratorها امکان پیمایش داده‌های نامتقارن با for await...of را می‌دهند.", "این درس بخشی از «12. Loops and Iteration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// break Statement\nfor (let i = 1; i <= 5; i++) {\n  if (i === 2) continue;\n  if (i === 4) break;\n  console.log(i);\n}",
        "1\n3",
        "برای پیمایش مقادیر از for...of و برای پیمایش کلیدهای شیء از for...in استفاده کن و در حلقه‌ها شرط پایان را دقیق بنویس. (تمرین «break Statement» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(192,
        "continue Statement",
        "continue Statement: حلقه‌ها و تکرار در TypeScript با for، while، do...while، for...in، for...of و پروتکل‌های iterator انجام می‌شوند.",
        ["continue Statement: for...of روی مقادیر iterable مانند آرایه، Map و Set حرکت می‌کند، در حالی که for...in کلیدهای شیء را پیمایش می‌کند.", "continue Statement: Generatorها با yield جریان را کنترل می‌کنند و async iteratorها امکان پیمایش داده‌های نامتقارن با for await...of را می‌دهند.", "این درس بخشی از «12. Loops and Iteration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// continue Statement\nfor (let i = 1; i <= 5; i++) {\n  if (i === 2) continue;\n  if (i === 4) break;\n  console.log(i);\n}",
        "1\n3",
        "برای پیمایش مقادیر از for...of و برای پیمایش کلیدهای شیء از for...in استفاده کن و در حلقه‌ها شرط پایان را دقیق بنویس. (تمرین «continue Statement» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(193,
        "Nested Loops",
        "Nested Loops: حلقه‌ها و تکرار در TypeScript با for، while، do...while، for...in، for...of و پروتکل‌های iterator انجام می‌شوند.",
        ["Nested Loops: for...of روی مقادیر iterable مانند آرایه، Map و Set حرکت می‌کند، در حالی که for...in کلیدهای شیء را پیمایش می‌کند.", "Nested Loops: Generatorها با yield جریان را کنترل می‌کنند و async iteratorها امکان پیمایش داده‌های نامتقارن با for await...of را می‌دهند.", "این درس بخشی از «12. Loops and Iteration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Nested Loops\nfor (let row = 1; row <= 2; row++) {\n  for (let col = 1; col <= 2; col++) {\n    console.log(row + \":\" + col);\n  }\n}",
        "1:1\n1:2\n2:1\n2:2",
        "برای پیمایش مقادیر از for...of و برای پیمایش کلیدهای شیء از for...in استفاده کن و در حلقه‌ها شرط پایان را دقیق بنویس. (تمرین «Nested Loops» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(194,
        "Loop Scope",
        "Loop Scope: حلقه‌ها و تکرار در TypeScript با for، while، do...while، for...in، for...of و پروتکل‌های iterator انجام می‌شوند.",
        ["Loop Scope: for...of روی مقادیر iterable مانند آرایه، Map و Set حرکت می‌کند، در حالی که for...in کلیدهای شیء را پیمایش می‌کند.", "Loop Scope: Generatorها با yield جریان را کنترل می‌کنند و async iteratorها امکان پیمایش داده‌های نامتقارن با for await...of را می‌دهند.", "این درس بخشی از «12. Loops and Iteration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Loop Scope\nfor (let row = 1; row <= 2; row++) {\n  for (let col = 1; col <= 2; col++) {\n    console.log(row + \":\" + col);\n  }\n}",
        "1:1\n1:2\n2:1\n2:2",
        "برای پیمایش مقادیر از for...of و برای پیمایش کلیدهای شیء از for...in استفاده کن و در حلقه‌ها شرط پایان را دقیق بنویس. (تمرین «Loop Scope» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(195,
        "Iteration over Arrays",
        "Iteration over Arrays: حلقه‌ها و تکرار در TypeScript با for، while، do...while، for...in، for...of و پروتکل‌های iterator انجام می‌شوند.",
        ["Iteration over Arrays: for...of روی مقادیر iterable مانند آرایه، Map و Set حرکت می‌کند، در حالی که for...in کلیدهای شیء را پیمایش می‌کند.", "Iteration over Arrays: Generatorها با yield جریان را کنترل می‌کنند و async iteratorها امکان پیمایش داده‌های نامتقارن با for await...of را می‌دهند.", "این درس بخشی از «12. Loops and Iteration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Iteration over Arrays\nfor (const value of [10, 20]) {\n  console.log(value);\n}",
        "10\n20",
        "برای پیمایش مقادیر از for...of و برای پیمایش کلیدهای شیء از for...in استفاده کن و در حلقه‌ها شرط پایان را دقیق بنویس. (تمرین «Iteration over Arrays» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(196,
        "Iteration over Objects",
        "Iteration over Objects: حلقه‌ها و تکرار در TypeScript با for، while، do...while، for...in، for...of و پروتکل‌های iterator انجام می‌شوند.",
        ["Iteration over Objects: for...of روی مقادیر iterable مانند آرایه، Map و Set حرکت می‌کند، در حالی که for...in کلیدهای شیء را پیمایش می‌کند.", "Iteration over Objects: Generatorها با yield جریان را کنترل می‌کنند و async iteratorها امکان پیمایش داده‌های نامتقارن با for await...of را می‌دهند.", "این درس بخشی از «12. Loops and Iteration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Iteration over Objects\nconst user = { name: \"Ali\", age: 20 };\nfor (const key in user) {\n  console.log(key);\n}",
        "name\nage",
        "برای پیمایش مقادیر از for...of و برای پیمایش کلیدهای شیء از for...in استفاده کن و در حلقه‌ها شرط پایان را دقیق بنویس. (تمرین «Iteration over Objects» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(197,
        "Iteration over Maps and Sets",
        "Iteration over Maps and Sets: حلقه‌ها و تکرار در TypeScript با for، while، do...while، for...in، for...of و پروتکل‌های iterator انجام می‌شوند.",
        ["Iteration over Maps and Sets: for...of روی مقادیر iterable مانند آرایه، Map و Set حرکت می‌کند، در حالی که for...in کلیدهای شیء را پیمایش می‌کند.", "Iteration over Maps and Sets: Generatorها با yield جریان را کنترل می‌کنند و async iteratorها امکان پیمایش داده‌های نامتقارن با for await...of را می‌دهند.", "این درس بخشی از «12. Loops and Iteration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Iteration over Maps and Sets\nconst map = new Map([[\"a\", 1], [\"b\", 2]]);\nconst set = new Set([3, 4]);\nfor (const [key, value] of map) {\n  console.log(key, value);\n}\nfor (const value of set) {\n  console.log(value);\n}",
        "a 1\nb 2\n3\n4",
        "برای پیمایش مقادیر از for...of و برای پیمایش کلیدهای شیء از for...in استفاده کن و در حلقه‌ها شرط پایان را دقیق بنویس. (تمرین «Iteration over Maps and Sets» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(198,
        "Iterators",
        "Iterators: حلقه‌ها و تکرار در TypeScript با for، while، do...while، for...in، for...of و پروتکل‌های iterator انجام می‌شوند.",
        ["Iterators: for...of روی مقادیر iterable مانند آرایه، Map و Set حرکت می‌کند، در حالی که for...in کلیدهای شیء را پیمایش می‌کند.", "Iterators: Generatorها با yield جریان را کنترل می‌کنند و async iteratorها امکان پیمایش داده‌های نامتقارن با for await...of را می‌دهند.", "این درس بخشی از «12. Loops and Iteration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Iterators\nconst numbers: Iterable<number> = {\n  [Symbol.iterator]() {\n    let current = 0;\n    return {\n      next() {\n        return current < 2\n          ? { value: ++current, done: false }\n          : { value: undefined, done: true };\n      }\n    };\n  }\n};\nfor (const value of numbers) {\n  console.log(value);\n}",
        "1\n2",
        "برای پیمایش مقادیر از for...of و برای پیمایش کلیدهای شیء از for...in استفاده کن و در حلقه‌ها شرط پایان را دقیق بنویس. (تمرین «Iterators» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(199,
        "Iterable Protocol",
        "Iterable Protocol: حلقه‌ها و تکرار در TypeScript با for، while، do...while، for...in، for...of و پروتکل‌های iterator انجام می‌شوند.",
        ["Iterable Protocol: for...of روی مقادیر iterable مانند آرایه، Map و Set حرکت می‌کند، در حالی که for...in کلیدهای شیء را پیمایش می‌کند.", "Iterable Protocol: Generatorها با yield جریان را کنترل می‌کنند و async iteratorها امکان پیمایش داده‌های نامتقارن با for await...of را می‌دهند.", "این درس بخشی از «12. Loops and Iteration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Iterable Protocol\nconst numbers: Iterable<number> = {\n  [Symbol.iterator]() {\n    let current = 0;\n    return {\n      next() {\n        return current < 2\n          ? { value: ++current, done: false }\n          : { value: undefined, done: true };\n      }\n    };\n  }\n};\nfor (const value of numbers) {\n  console.log(value);\n}",
        "1\n2",
        "برای پیمایش مقادیر از for...of و برای پیمایش کلیدهای شیء از for...in استفاده کن و در حلقه‌ها شرط پایان را دقیق بنویس. (تمرین «Iterable Protocol» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(200,
        "Iterator Protocol",
        "Iterator Protocol: حلقه‌ها و تکرار در TypeScript با for، while، do...while، for...in، for...of و پروتکل‌های iterator انجام می‌شوند.",
        ["Iterator Protocol: for...of روی مقادیر iterable مانند آرایه، Map و Set حرکت می‌کند، در حالی که for...in کلیدهای شیء را پیمایش می‌کند.", "Iterator Protocol: Generatorها با yield جریان را کنترل می‌کنند و async iteratorها امکان پیمایش داده‌های نامتقارن با for await...of را می‌دهند.", "این درس بخشی از «12. Loops and Iteration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Iterator Protocol\nconst numbers: Iterable<number> = {\n  [Symbol.iterator]() {\n    let current = 0;\n    return {\n      next() {\n        return current < 2\n          ? { value: ++current, done: false }\n          : { value: undefined, done: true };\n      }\n    };\n  }\n};\nfor (const value of numbers) {\n  console.log(value);\n}",
        "1\n2",
        "برای پیمایش مقادیر از for...of و برای پیمایش کلیدهای شیء از for...in استفاده کن و در حلقه‌ها شرط پایان را دقیق بنویس. (تمرین «Iterator Protocol» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(201,
        "Custom Iterators",
        "Custom Iterators: حلقه‌ها و تکرار در TypeScript با for، while، do...while، for...in، for...of و پروتکل‌های iterator انجام می‌شوند.",
        ["Custom Iterators: for...of روی مقادیر iterable مانند آرایه، Map و Set حرکت می‌کند، در حالی که for...in کلیدهای شیء را پیمایش می‌کند.", "Custom Iterators: Generatorها با yield جریان را کنترل می‌کنند و async iteratorها امکان پیمایش داده‌های نامتقارن با for await...of را می‌دهند.", "این درس بخشی از «12. Loops and Iteration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Custom Iterators\nconst numbers: Iterable<number> = {\n  [Symbol.iterator]() {\n    let current = 0;\n    return {\n      next() {\n        return current < 2\n          ? { value: ++current, done: false }\n          : { value: undefined, done: true };\n      }\n    };\n  }\n};\nfor (const value of numbers) {\n  console.log(value);\n}",
        "1\n2",
        "برای پیمایش مقادیر از for...of و برای پیمایش کلیدهای شیء از for...in استفاده کن و در حلقه‌ها شرط پایان را دقیق بنویس. (تمرین «Custom Iterators» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(202,
        "Generators",
        "Generators: حلقه‌ها و تکرار در TypeScript با for، while، do...while، for...in، for...of و پروتکل‌های iterator انجام می‌شوند.",
        ["Generators: for...of روی مقادیر iterable مانند آرایه، Map و Set حرکت می‌کند، در حالی که for...in کلیدهای شیء را پیمایش می‌کند.", "Generators: Generatorها با yield جریان را کنترل می‌کنند و async iteratorها امکان پیمایش داده‌های نامتقارن با for await...of را می‌دهند.", "این درس بخشی از «12. Loops and Iteration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Generators\nfunction* count() {\n  yield 1;\n  yield 2;\n}\nconsole.log([...count()].join(\",\"));",
        "1,2",
        "برای پیمایش مقادیر از for...of و برای پیمایش کلیدهای شیء از for...in استفاده کن و در حلقه‌ها شرط پایان را دقیق بنویس. (تمرین «Generators» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(203,
        "yield",
        "yield: حلقه‌ها و تکرار در TypeScript با for، while، do...while، for...in، for...of و پروتکل‌های iterator انجام می‌شوند.",
        ["yield: for...of روی مقادیر iterable مانند آرایه، Map و Set حرکت می‌کند، در حالی که for...in کلیدهای شیء را پیمایش می‌کند.", "yield: Generatorها با yield جریان را کنترل می‌کنند و async iteratorها امکان پیمایش داده‌های نامتقارن با for await...of را می‌دهند.", "این درس بخشی از «12. Loops and Iteration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// yield\nfunction* count() {\n  yield 1;\n  yield 2;\n}\nconsole.log([...count()].join(\",\"));",
        "1,2",
        "برای پیمایش مقادیر از for...of و برای پیمایش کلیدهای شیء از for...in استفاده کن و در حلقه‌ها شرط پایان را دقیق بنویس. (تمرین «yield» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(204,
        "Async Iterators",
        "Async Iterators: حلقه‌ها و تکرار در TypeScript با for، while، do...while، for...in، for...of و پروتکل‌های iterator انجام می‌شوند.",
        ["Async Iterators: for...of روی مقادیر iterable مانند آرایه، Map و Set حرکت می‌کند، در حالی که for...in کلیدهای شیء را پیمایش می‌کند.", "Async Iterators: Generatorها با yield جریان را کنترل می‌کنند و async iteratorها امکان پیمایش داده‌های نامتقارن با for await...of را می‌دهند.", "این درس بخشی از «12. Loops and Iteration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Async Iterators\nasync function* values() {\n  yield \"a\";\n  yield \"b\";\n}\nasync function run() {\n  for await (const value of values()) {\n    console.log(value);\n  }\n}\nrun();",
        "a\nb",
        "برای پیمایش مقادیر از for...of و برای پیمایش کلیدهای شیء از for...in استفاده کن و در حلقه‌ها شرط پایان را دقیق بنویس. (تمرین «Async Iterators» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(205,
        "for await...of",
        "for await...of: حلقه‌ها و تکرار در TypeScript با for، while، do...while، for...in، for...of و پروتکل‌های iterator انجام می‌شوند.",
        ["for await...of: for...of روی مقادیر iterable مانند آرایه، Map و Set حرکت می‌کند، در حالی که for...in کلیدهای شیء را پیمایش می‌کند.", "for await...of: Generatorها با yield جریان را کنترل می‌کنند و async iteratorها امکان پیمایش داده‌های نامتقارن با for await...of را می‌دهند.", "این درس بخشی از «12. Loops and Iteration» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// for await...of\nasync function* values() {\n  yield \"a\";\n  yield \"b\";\n}\nasync function run() {\n  for await (const value of values()) {\n    console.log(value);\n  }\n}\nrun();",
        "a\nb",
        "برای پیمایش مقادیر از for...of و برای پیمایش کلیدهای شیء از for...in استفاده کن و در حلقه‌ها شرط پایان را دقیق بنویس. (تمرین «for await...of» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
