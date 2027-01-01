(function () {
    const add = jsGroup("09. JavaScript Loops and Iteration");

    add(201,
        "Introduction to Loops",
        "این درس به موضوع «Introduction to Loops» در بخش حلقه‌ها و پیمایش می‌پردازد. انواع حلقه‌ها، کنترل حلقه، پیمایش آرایه/رشته/Map/Set و پروتکل‌های تکرار را بررسی می‌کنید.",
        ["Introduction to Loops: حلقه موردنظر را روی مجموعه‌ای از داده‌ها اجرا کنید. در قالب مثال درس جاری تمرین می‌شود.", "Introduction to Loops: از break و continue به‌درستی استفاده کنید و از حلقه بی‌نهایت تصادفی بپرهیزید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: همان پیمایش را با for...of و متدهای تکرار تکرار کنید."],
        "let total = 0;\nfor (let i = 1; i <= 4; i++) total += i;\nconsole.log('Total:', total);\n// JavaScript lesson 201: Introduction to Loops",
        "خروجی نمونه:\nTotal: 10\nنکته: خروجی مثال درس «Introduction to Loops» را با مفهوم آن مقایسه کنید.",
        "برای خوانایی از for...of و متدهای آرایه استفاده کنید و در حلقه‌های سنگین از تخصیص اضافی پرهیز کنید.",
        "javascript");

    add(202,
        "for Loop",
        "این درس به موضوع «for Loop» در بخش حلقه‌ها و پیمایش می‌پردازد. انواع حلقه‌ها، کنترل حلقه، پیمایش آرایه/رشته/Map/Set و پروتکل‌های تکرار را بررسی می‌کنید.",
        ["for Loop: حلقه موردنظر را روی مجموعه‌ای از داده‌ها اجرا کنید. در قالب مثال درس جاری تمرین می‌شود.", "for Loop: از break و continue به‌درستی استفاده کنید و از حلقه بی‌نهایت تصادفی بپرهیزید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: همان پیمایش را با for...of و متدهای تکرار تکرار کنید."],
        "for (let i = 1; i <= 5; i++) {\n  console.log('Number: ' + i);\n}\n// JavaScript lesson 202: for Loop",
        "خروجی نمونه:\nNumber: 1\nNumber: 2\nNumber: 3\nNumber: 4\nNumber: 5\nنکته: خروجی مثال درس «for Loop» را با مفهوم آن مقایسه کنید.",
        "برای خوانایی از for...of و متدهای آرایه استفاده کنید و در حلقه‌های سنگین از تخصیص اضافی پرهیز کنید.",
        "javascript");

    add(203,
        "while Loop",
        "این درس به موضوع «while Loop» در بخش حلقه‌ها و پیمایش می‌پردازد. انواع حلقه‌ها، کنترل حلقه، پیمایش آرایه/رشته/Map/Set و پروتکل‌های تکرار را بررسی می‌کنید.",
        ["while Loop: حلقه موردنظر را روی مجموعه‌ای از داده‌ها اجرا کنید. در قالب مثال درس جاری تمرین می‌شود.", "while Loop: از break و continue به‌درستی استفاده کنید و از حلقه بی‌نهایت تصادفی بپرهیزید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: همان پیمایش را با for...of و متدهای تکرار تکرار کنید."],
        "let count = 1;\nwhile (count <= 3) {\n  console.log(count);\n  count++;\n}\n// JavaScript lesson 203: while Loop",
        "خروجی نمونه:\n1\n2\n3\nنکته: خروجی مثال درس «while Loop» را با مفهوم آن مقایسه کنید.",
        "برای خوانایی از for...of و متدهای آرایه استفاده کنید و در حلقه‌های سنگین از تخصیص اضافی پرهیز کنید.",
        "javascript");

    add(204,
        "do...while Loop",
        "این درس به موضوع «do...while Loop» در بخش حلقه‌ها و پیمایش می‌پردازد. انواع حلقه‌ها، کنترل حلقه، پیمایش آرایه/رشته/Map/Set و پروتکل‌های تکرار را بررسی می‌کنید.",
        ["do...while Loop: حلقه موردنظر را روی مجموعه‌ای از داده‌ها اجرا کنید. در قالب مثال درس جاری تمرین می‌شود.", "do...while Loop: از break و continue به‌درستی استفاده کنید و از حلقه بی‌نهایت تصادفی بپرهیزید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: همان پیمایش را با for...of و متدهای تکرار تکرار کنید."],
        "let i = 1;\ndo {\n  console.log('Run ' + i);\n  i++;\n} while (i <= 3);\n// JavaScript lesson 204: do...while Loop",
        "خروجی نمونه:\nRun 1\nRun 2\nRun 3\nنکته: خروجی مثال درس «do...while Loop» را با مفهوم آن مقایسه کنید.",
        "برای خوانایی از for...of و متدهای آرایه استفاده کنید و در حلقه‌های سنگین از تخصیص اضافی پرهیز کنید.",
        "javascript");

    add(205,
        "for...in Loop",
        "این درس به موضوع «for...in Loop» در بخش حلقه‌ها و پیمایش می‌پردازد. انواع حلقه‌ها، کنترل حلقه، پیمایش آرایه/رشته/Map/Set و پروتکل‌های تکرار را بررسی می‌کنید.",
        ["for...in Loop: حلقه موردنظر را روی مجموعه‌ای از داده‌ها اجرا کنید. در قالب مثال درس جاری تمرین می‌شود.", "for...in Loop: از break و continue به‌درستی استفاده کنید و از حلقه بی‌نهایت تصادفی بپرهیزید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: همان پیمایش را با for...of و متدهای تکرار تکرار کنید."],
        "const user = { name: 'Sara', age: 22, city: 'Tehran' };\nfor (const key in user) {\n  console.log(key + ': ' + user[key]);\n}\n// JavaScript lesson 205: for...in Loop",
        "خروجی نمونه:\nname: Sara\nage: 22\ncity: Tehran\nنکته: خروجی مثال درس «for...in Loop» را با مفهوم آن مقایسه کنید.",
        "برای خوانایی از for...of و متدهای آرایه استفاده کنید و در حلقه‌های سنگین از تخصیص اضافی پرهیز کنید.",
        "javascript");

    add(206,
        "for...of Loop",
        "این درس به موضوع «for...of Loop» در بخش حلقه‌ها و پیمایش می‌پردازد. انواع حلقه‌ها، کنترل حلقه، پیمایش آرایه/رشته/Map/Set و پروتکل‌های تکرار را بررسی می‌کنید.",
        ["for...of Loop: حلقه موردنظر را روی مجموعه‌ای از داده‌ها اجرا کنید. در قالب مثال درس جاری تمرین می‌شود.", "for...of Loop: از break و continue به‌درستی استفاده کنید و از حلقه بی‌نهایت تصادفی بپرهیزید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: همان پیمایش را با for...of و متدهای تکرار تکرار کنید."],
        "for (const value of ['a', 'b', 'c']) {\n  console.log(value);\n}\n// JavaScript lesson 206: for...of Loop",
        "خروجی نمونه:\na\nb\nc\nنکته: خروجی مثال درس «for...of Loop» را با مفهوم آن مقایسه کنید.",
        "برای خوانایی از for...of و متدهای آرایه استفاده کنید و در حلقه‌های سنگین از تخصیص اضافی پرهیز کنید.",
        "javascript");

    add(207,
        "Nested Loops",
        "این درس به موضوع «Nested Loops» در بخش حلقه‌ها و پیمایش می‌پردازد. انواع حلقه‌ها، کنترل حلقه، پیمایش آرایه/رشته/Map/Set و پروتکل‌های تکرار را بررسی می‌کنید.",
        ["Nested Loops: حلقه موردنظر را روی مجموعه‌ای از داده‌ها اجرا کنید. در قالب مثال درس جاری تمرین می‌شود.", "Nested Loops: از break و continue به‌درستی استفاده کنید و از حلقه بی‌نهایت تصادفی بپرهیزید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: همان پیمایش را با for...of و متدهای تکرار تکرار کنید."],
        "for (let row = 1; row <= 2; row++) {\n  let line = '';\n  for (let col = 1; col <= 3; col++) line += row + '-' + col + ' ';\n  console.log(line.trim());\n}\n// JavaScript lesson 207: Nested Loops",
        "خروجی نمونه:\n1-1 1-2 1-3\n2-1 2-2 2-3\nنکته: خروجی مثال درس «Nested Loops» را با مفهوم آن مقایسه کنید.",
        "برای خوانایی از for...of و متدهای آرایه استفاده کنید و در حلقه‌های سنگین از تخصیص اضافی پرهیز کنید.",
        "javascript");

    add(208,
        "Infinite Loops",
        "این درس به موضوع «Infinite Loops» در بخش حلقه‌ها و پیمایش می‌پردازد. انواع حلقه‌ها، کنترل حلقه، پیمایش آرایه/رشته/Map/Set و پروتکل‌های تکرار را بررسی می‌کنید.",
        ["Infinite Loops: حلقه موردنظر را روی مجموعه‌ای از داده‌ها اجرا کنید. در قالب مثال درس جاری تمرین می‌شود.", "Infinite Loops: از break و continue به‌درستی استفاده کنید و از حلقه بی‌نهایت تصادفی بپرهیزید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: همان پیمایش را با for...of و متدهای تکرار تکرار کنید."],
        "let count = 0;\nwhile (true) {\n  count++;\n  if (count === 3) break;\n}\nconsole.log('Stopped after', count, 'iterations');\n// JavaScript lesson 208: Infinite Loops",
        "خروجی نمونه:\nStopped after 3 iterations\nنکته: خروجی مثال درس «Infinite Loops» را با مفهوم آن مقایسه کنید.",
        "برای خوانایی از for...of و متدهای آرایه استفاده کنید و در حلقه‌های سنگین از تخصیص اضافی پرهیز کنید.",
        "javascript");

    add(209,
        "break Statement",
        "این درس به موضوع «break Statement» در بخش حلقه‌ها و پیمایش می‌پردازد. انواع حلقه‌ها، کنترل حلقه، پیمایش آرایه/رشته/Map/Set و پروتکل‌های تکرار را بررسی می‌کنید.",
        ["break Statement: حلقه موردنظر را روی مجموعه‌ای از داده‌ها اجرا کنید. در قالب مثال درس جاری تمرین می‌شود.", "break Statement: از break و continue به‌درستی استفاده کنید و از حلقه بی‌نهایت تصادفی بپرهیزید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: همان پیمایش را با for...of و متدهای تکرار تکرار کنید."],
        "for (let i = 1; i <= 5; i++) {\n  if (i === 3) break;\n  console.log(i);\n}\n// JavaScript lesson 209: break Statement",
        "خروجی نمونه:\n1\n2\nنکته: خروجی مثال درس «break Statement» را با مفهوم آن مقایسه کنید.",
        "برای خوانایی از for...of و متدهای آرایه استفاده کنید و در حلقه‌های سنگین از تخصیص اضافی پرهیز کنید.",
        "javascript");

    add(210,
        "continue Statement",
        "این درس به موضوع «continue Statement» در بخش حلقه‌ها و پیمایش می‌پردازد. انواع حلقه‌ها، کنترل حلقه، پیمایش آرایه/رشته/Map/Set و پروتکل‌های تکرار را بررسی می‌کنید.",
        ["continue Statement: حلقه موردنظر را روی مجموعه‌ای از داده‌ها اجرا کنید. در قالب مثال درس جاری تمرین می‌شود.", "continue Statement: از break و continue به‌درستی استفاده کنید و از حلقه بی‌نهایت تصادفی بپرهیزید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: همان پیمایش را با for...of و متدهای تکرار تکرار کنید."],
        "for (let i = 1; i <= 5; i++) {\n  if (i % 2 === 0) continue;\n  console.log(i);\n}\n// JavaScript lesson 210: continue Statement",
        "خروجی نمونه:\n1\n3\n5\nنکته: خروجی مثال درس «continue Statement» را با مفهوم آن مقایسه کنید.",
        "برای خوانایی از for...of و متدهای آرایه استفاده کنید و در حلقه‌های سنگین از تخصیص اضافی پرهیز کنید.",
        "javascript");

    add(211,
        "Labeled Statements",
        "این درس به موضوع «Labeled Statements» در بخش حلقه‌ها و پیمایش می‌پردازد. انواع حلقه‌ها، کنترل حلقه، پیمایش آرایه/رشته/Map/Set و پروتکل‌های تکرار را بررسی می‌کنید.",
        ["Labeled Statements: حلقه موردنظر را روی مجموعه‌ای از داده‌ها اجرا کنید. در قالب مثال درس جاری تمرین می‌شود.", "Labeled Statements: از break و continue به‌درستی استفاده کنید و از حلقه بی‌نهایت تصادفی بپرهیزید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: همان پیمایش را با for...of و متدهای تکرار تکرار کنید."],
        "outer: for (let i = 1; i <= 3; i++) {\n  for (let j = 1; j <= 3; j++) {\n    if (i === 2 && j === 2) continue outer;\n    console.log(i, j);\n  }\n}\n// JavaScript lesson 211: Labeled Statements",
        "خروجی نمونه:\n1 1\n1 2\n1 3\n2 1\n3 1\n3 2\n3 3\nنکته: خروجی مثال درس «Labeled Statements» را با مفهوم آن مقایسه کنید.",
        "برای خوانایی از for...of و متدهای آرایه استفاده کنید و در حلقه‌های سنگین از تخصیص اضافی پرهیز کنید.",
        "javascript");

    add(212,
        "Loop Control",
        "این درس به موضوع «Loop Control» در بخش حلقه‌ها و پیمایش می‌پردازد. انواع حلقه‌ها، کنترل حلقه، پیمایش آرایه/رشته/Map/Set و پروتکل‌های تکرار را بررسی می‌کنید.",
        ["Loop Control: حلقه موردنظر را روی مجموعه‌ای از داده‌ها اجرا کنید. در قالب مثال درس جاری تمرین می‌شود.", "Loop Control: از break و continue به‌درستی استفاده کنید و از حلقه بی‌نهایت تصادفی بپرهیزید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: همان پیمایش را با for...of و متدهای تکرار تکرار کنید."],
        "const items = Array.from({ length: 5 }, (_, i) => i + 1);\nfor (const item of items) {\n  if (item === 4) break;\n  console.log(item);\n}\n// JavaScript lesson 212: Loop Control",
        "خروجی نمونه:\n1\n2\n3\nنکته: خروجی مثال درس «Loop Control» را با مفهوم آن مقایسه کنید.",
        "برای خوانایی از for...of و متدهای آرایه استفاده کنید و در حلقه‌های سنگین از تخصیص اضافی پرهیز کنید.",
        "javascript");

    add(213,
        "Iterating over Arrays",
        "این درس به موضوع «Iterating over Arrays» در بخش حلقه‌ها و پیمایش می‌پردازد. انواع حلقه‌ها، کنترل حلقه، پیمایش آرایه/رشته/Map/Set و پروتکل‌های تکرار را بررسی می‌کنید.",
        ["Iterating over Arrays: حلقه موردنظر را روی مجموعه‌ای از داده‌ها اجرا کنید. در قالب مثال درس جاری تمرین می‌شود.", "Iterating over Arrays: از break و continue به‌درستی استفاده کنید و از حلقه بی‌نهایت تصادفی بپرهیزید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: همان پیمایش را با for...of و متدهای تکرار تکرار کنید."],
        "const fruits = ['apple', 'banana', 'orange'];\nfor (let i = 0; i < fruits.length; i++) console.log(i, fruits[i]);\nfruits.forEach(fruit => console.log(fruit));\n// JavaScript lesson 213: Iterating over Arrays",
        "خروجی نمونه:\n0 apple\n1 banana\n2 orange\napple\nbanana\norange\nنکته: خروجی مثال درس «Iterating over Arrays» را با مفهوم آن مقایسه کنید.",
        "برای خوانایی از for...of و متدهای آرایه استفاده کنید و در حلقه‌های سنگین از تخصیص اضافی پرهیز کنید.",
        "javascript");

    add(214,
        "Iterating over Objects",
        "این درس به موضوع «Iterating over Objects» در بخش حلقه‌ها و پیمایش می‌پردازد. انواع حلقه‌ها، کنترل حلقه، پیمایش آرایه/رشته/Map/Set و پروتکل‌های تکرار را بررسی می‌کنید.",
        ["Iterating over Objects: حلقه موردنظر را روی مجموعه‌ای از داده‌ها اجرا کنید. در قالب مثال درس جاری تمرین می‌شود.", "Iterating over Objects: از break و continue به‌درستی استفاده کنید و از حلقه بی‌نهایت تصادفی بپرهیزید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: همان پیمایش را با for...of و متدهای تکرار تکرار کنید."],
        "const product = { id: 1, name: 'Book', price: 25 };\nfor (const [key, value] of Object.entries(product)) {\n  console.log(key + ': ' + value);\n}\n// JavaScript lesson 214: Iterating over Objects",
        "خروجی نمونه:\nid: 1\nname: Book\nprice: 25\nنکته: خروجی مثال درس «Iterating over Objects» را با مفهوم آن مقایسه کنید.",
        "برای خوانایی از for...of و متدهای آرایه استفاده کنید و در حلقه‌های سنگین از تخصیص اضافی پرهیز کنید.",
        "javascript");

    add(215,
        "Iterating over Strings",
        "این درس به موضوع «Iterating over Strings» در بخش حلقه‌ها و پیمایش می‌پردازد. انواع حلقه‌ها، کنترل حلقه، پیمایش آرایه/رشته/Map/Set و پروتکل‌های تکرار را بررسی می‌کنید.",
        ["Iterating over Strings: حلقه موردنظر را روی مجموعه‌ای از داده‌ها اجرا کنید. در قالب مثال درس جاری تمرین می‌شود.", "Iterating over Strings: از break و continue به‌درستی استفاده کنید و از حلقه بی‌نهایت تصادفی بپرهیزید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: همان پیمایش را با for...of و متدهای تکرار تکرار کنید."],
        "const word = 'سلام';\nfor (const char of word) console.log(char);\n// JavaScript lesson 215: Iterating over Strings",
        "خروجی نمونه:\nس\nل\nا\nم\nنکته: خروجی مثال درس «Iterating over Strings» را با مفهوم آن مقایسه کنید.",
        "برای خوانایی از for...of و متدهای آرایه استفاده کنید و در حلقه‌های سنگین از تخصیص اضافی پرهیز کنید.",
        "javascript");

    add(216,
        "Looping through Maps",
        "این درس به موضوع «Looping through Maps» در بخش حلقه‌ها و پیمایش می‌پردازد. انواع حلقه‌ها، کنترل حلقه، پیمایش آرایه/رشته/Map/Set و پروتکل‌های تکرار را بررسی می‌کنید.",
        ["Looping through Maps: حلقه موردنظر را روی مجموعه‌ای از داده‌ها اجرا کنید. در قالب مثال درس جاری تمرین می‌شود.", "Looping through Maps: از break و continue به‌درستی استفاده کنید و از حلقه بی‌نهایت تصادفی بپرهیزید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: همان پیمایش را با for...of و متدهای تکرار تکرار کنید."],
        "const capitals = new Map([['Iran', 'Tehran'], ['France', 'Paris']]);\nfor (const [country, city] of capitals) {\n  console.log(country + ' -> ' + city);\n}\n// JavaScript lesson 216: Looping through Maps",
        "خروجی نمونه:\nIran -> Tehran\nFrance -> Paris\nنکته: خروجی مثال درس «Looping through Maps» را با مفهوم آن مقایسه کنید.",
        "برای خوانایی از for...of و متدهای آرایه استفاده کنید و در حلقه‌های سنگین از تخصیص اضافی پرهیز کنید.",
        "javascript");

    add(217,
        "Looping through Sets",
        "این درس به موضوع «Looping through Sets» در بخش حلقه‌ها و پیمایش می‌پردازد. انواع حلقه‌ها، کنترل حلقه، پیمایش آرایه/رشته/Map/Set و پروتکل‌های تکرار را بررسی می‌کنید.",
        ["Looping through Sets: حلقه موردنظر را روی مجموعه‌ای از داده‌ها اجرا کنید. در قالب مثال درس جاری تمرین می‌شود.", "Looping through Sets: از break و continue به‌درستی استفاده کنید و از حلقه بی‌نهایت تصادفی بپرهیزید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: همان پیمایش را با for...of و متدهای تکرار تکرار کنید."],
        "const unique = new Set([1, 2, 2, 3]);\nfor (const value of unique) console.log(value);\n// JavaScript lesson 217: Looping through Sets",
        "خروجی نمونه:\n1\n2\n3\nنکته: خروجی مثال درس «Looping through Sets» را با مفهوم آن مقایسه کنید.",
        "برای خوانایی از for...of و متدهای آرایه استفاده کنید و در حلقه‌های سنگین از تخصیص اضافی پرهیز کنید.",
        "javascript");

    add(218,
        "Loop Performance",
        "این درس به موضوع «Loop Performance» در بخش حلقه‌ها و پیمایش می‌پردازد. انواع حلقه‌ها، کنترل حلقه، پیمایش آرایه/رشته/Map/Set و پروتکل‌های تکرار را بررسی می‌کنید.",
        ["Loop Performance: حلقه موردنظر را روی مجموعه‌ای از داده‌ها اجرا کنید. در قالب مثال درس جاری تمرین می‌شود.", "Loop Performance: از break و continue به‌درستی استفاده کنید و از حلقه بی‌نهایت تصادفی بپرهیزید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: همان پیمایش را با for...of و متدهای تکرار تکرار کنید."],
        "const items = Array.from({ length: 5 }, (_, i) => i + 1);\nfor (const item of items) {\n  if (item === 4) break;\n  console.log(item);\n}\n// JavaScript lesson 218: Loop Performance",
        "خروجی نمونه:\n1\n2\n3\nنکته: خروجی مثال درس «Loop Performance» را با مفهوم آن مقایسه کنید.",
        "برای خوانایی از for...of و متدهای آرایه استفاده کنید و در حلقه‌های سنگین از تخصیص اضافی پرهیز کنید.",
        "javascript");

    add(219,
        "Iteration Protocol",
        "این درس به موضوع «Iteration Protocol» در بخش حلقه‌ها و پیمایش می‌پردازد. انواع حلقه‌ها، کنترل حلقه، پیمایش آرایه/رشته/Map/Set و پروتکل‌های تکرار را بررسی می‌کنید.",
        ["Iteration Protocol: حلقه موردنظر را روی مجموعه‌ای از داده‌ها اجرا کنید. در قالب مثال درس جاری تمرین می‌شود.", "Iteration Protocol: از break و continue به‌درستی استفاده کنید و از حلقه بی‌نهایت تصادفی بپرهیزید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: همان پیمایش را با for...of و متدهای تکرار تکرار کنید."],
        "const iterator = ['a', 'b'][Symbol.iterator]();\nconsole.log(iterator.next());\nconsole.log(iterator.next());\nconsole.log(iterator.next());\n// JavaScript lesson 219: Iteration Protocol",
        "خروجی نمونه:\n{ value: 'a', done: false }\n{ value: 'b', done: false }\n{ value: undefined, done: true }\nنکته: خروجی مثال درس «Iteration Protocol» را با مفهوم آن مقایسه کنید.",
        "برای خوانایی از for...of و متدهای آرایه استفاده کنید و در حلقه‌های سنگین از تخصیص اضافی پرهیز کنید.",
        "javascript");

    add(220,
        "Iterable Objects",
        "این درس به موضوع «Iterable Objects» در بخش حلقه‌ها و پیمایش می‌پردازد. انواع حلقه‌ها، کنترل حلقه، پیمایش آرایه/رشته/Map/Set و پروتکل‌های تکرار را بررسی می‌کنید.",
        ["Iterable Objects: حلقه موردنظر را روی مجموعه‌ای از داده‌ها اجرا کنید. در قالب مثال درس جاری تمرین می‌شود.", "Iterable Objects: از break و continue به‌درستی استفاده کنید و از حلقه بی‌نهایت تصادفی بپرهیزید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: همان پیمایش را با for...of و متدهای تکرار تکرار کنید."],
        "const iterable = {\n  *[Symbol.iterator]() {\n    yield 1;\n    yield 2;\n    yield 3;\n  }\n};\nconsole.log([...iterable]);\n// JavaScript lesson 220: Iterable Objects",
        "خروجی نمونه:\n[1, 2, 3]\nنکته: خروجی مثال درس «Iterable Objects» را با مفهوم آن مقایسه کنید.",
        "برای خوانایی از for...of و متدهای آرایه استفاده کنید و در حلقه‌های سنگین از تخصیص اضافی پرهیز کنید.",
        "javascript");

    add(221,
        "Iterator Objects",
        "این درس به موضوع «Iterator Objects» در بخش حلقه‌ها و پیمایش می‌پردازد. انواع حلقه‌ها، کنترل حلقه، پیمایش آرایه/رشته/Map/Set و پروتکل‌های تکرار را بررسی می‌کنید.",
        ["Iterator Objects: حلقه موردنظر را روی مجموعه‌ای از داده‌ها اجرا کنید. در قالب مثال درس جاری تمرین می‌شود.", "Iterator Objects: از break و continue به‌درستی استفاده کنید و از حلقه بی‌نهایت تصادفی بپرهیزید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: همان پیمایش را با for...of و متدهای تکرار تکرار کنید."],
        "const values = [10, 20];\nconst it = values.values();\nconsole.log(it.next());\nconsole.log(it.next());\n// JavaScript lesson 221: Iterator Objects",
        "خروجی نمونه:\n{ value: 10, done: false }\n{ value: 20, done: false }\nنکته: خروجی مثال درس «Iterator Objects» را با مفهوم آن مقایسه کنید.",
        "برای خوانایی از for...of و متدهای آرایه استفاده کنید و در حلقه‌های سنگین از تخصیص اضافی پرهیز کنید.",
        "javascript");

    add(222,
        "Iterator Protocol",
        "این درس به موضوع «Iterator Protocol» در بخش حلقه‌ها و پیمایش می‌پردازد. انواع حلقه‌ها، کنترل حلقه، پیمایش آرایه/رشته/Map/Set و پروتکل‌های تکرار را بررسی می‌کنید.",
        ["Iterator Protocol: حلقه موردنظر را روی مجموعه‌ای از داده‌ها اجرا کنید. در قالب مثال درس جاری تمرین می‌شود.", "Iterator Protocol: از break و continue به‌درستی استفاده کنید و از حلقه بی‌نهایت تصادفی بپرهیزید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: همان پیمایش را با for...of و متدهای تکرار تکرار کنید."],
        "const iterator = ['a', 'b'][Symbol.iterator]();\nconsole.log(iterator.next());\nconsole.log(iterator.next());\nconsole.log(iterator.next());\n// JavaScript lesson 222: Iterator Protocol",
        "خروجی نمونه:\n{ value: 'a', done: false }\n{ value: 'b', done: false }\n{ value: undefined, done: true }\nنکته: خروجی مثال درس «Iterator Protocol» را با مفهوم آن مقایسه کنید.",
        "برای خوانایی از for...of و متدهای آرایه استفاده کنید و در حلقه‌های سنگین از تخصیص اضافی پرهیز کنید.",
        "javascript");

    add(223,
        "Custom Iterators",
        "این درس به موضوع «Custom Iterators» در بخش حلقه‌ها و پیمایش می‌پردازد. انواع حلقه‌ها، کنترل حلقه، پیمایش آرایه/رشته/Map/Set و پروتکل‌های تکرار را بررسی می‌کنید.",
        ["Custom Iterators: حلقه موردنظر را روی مجموعه‌ای از داده‌ها اجرا کنید. در قالب مثال درس جاری تمرین می‌شود.", "Custom Iterators: از break و continue به‌درستی استفاده کنید و از حلقه بی‌نهایت تصادفی بپرهیزید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: همان پیمایش را با for...of و متدهای تکرار تکرار کنید."],
        "function createRange(start, end) {\n  return {\n    current: start,\n    next() {\n      return this.current <= end\n        ? { value: this.current++, done: false }\n        : { value: undefined, done: true };\n    }\n  };\n}\nconst range = createRange(1, 3);\nfor (const value of { [Symbol.iterator]: () => range }) console.log(value);\n// JavaScript lesson 223: Custom Iterators",
        "خروجی نمونه:\n1\n2\n3\nنکته: خروجی مثال درس «Custom Iterators» را با مفهوم آن مقایسه کنید.",
        "برای خوانایی از for...of و متدهای آرایه استفاده کنید و در حلقه‌های سنگین از تخصیص اضافی پرهیز کنید.",
        "javascript");

    add(224,
        "Symbol.iterator",
        "این درس به موضوع «Symbol.iterator» در بخش حلقه‌ها و پیمایش می‌پردازد. انواع حلقه‌ها، کنترل حلقه، پیمایش آرایه/رشته/Map/Set و پروتکل‌های تکرار را بررسی می‌کنید.",
        ["Symbol.iterator: حلقه موردنظر را روی مجموعه‌ای از داده‌ها اجرا کنید. در قالب مثال درس جاری تمرین می‌شود.", "Symbol.iterator: از break و continue به‌درستی استفاده کنید و از حلقه بی‌نهایت تصادفی بپرهیزید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: همان پیمایش را با for...of و متدهای تکرار تکرار کنید."],
        "const collection = {\n  items: ['x', 'y'],\n  [Symbol.iterator]() {\n    return this.items[Symbol.iterator]();\n  }\n};\nconsole.log([...collection]);\n// JavaScript lesson 224: Symbol.iterator",
        "خروجی نمونه:\n['x', 'y']\nنکته: خروجی مثال درس «Symbol.iterator» را با مفهوم آن مقایسه کنید.",
        "برای خوانایی از for...of و متدهای آرایه استفاده کنید و در حلقه‌های سنگین از تخصیص اضافی پرهیز کنید.",
        "javascript");

    add(225,
        "Asynchronous Iteration",
        "این درس به موضوع «Asynchronous Iteration» در بخش حلقه‌ها و پیمایش می‌پردازد. انواع حلقه‌ها، کنترل حلقه، پیمایش آرایه/رشته/Map/Set و پروتکل‌های تکرار را بررسی می‌کنید.",
        ["Asynchronous Iteration: حلقه موردنظر را روی مجموعه‌ای از داده‌ها اجرا کنید. در قالب مثال درس جاری تمرین می‌شود.", "Asynchronous Iteration: از break و continue به‌درستی استفاده کنید و از حلقه بی‌نهایت تصادفی بپرهیزید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: همان پیمایش را با for...of و متدهای تکرار تکرار کنید."],
        "async function* numbers() {\n  yield 1;\n  yield 2;\n}\nconst iterator = numbers();\nconsole.log(await iterator.next());\nconsole.log(await iterator.next());\n// JavaScript lesson 225: Asynchronous Iteration",
        "خروجی نمونه:\n{ value: 1, done: false }\n{ value: 2, done: false }\nنکته: خروجی مثال درس «Asynchronous Iteration» را با مفهوم آن مقایسه کنید.",
        "برای خوانایی از for...of و متدهای آرایه استفاده کنید و در حلقه‌های سنگین از تخصیص اضافی پرهیز کنید.",
        "javascript");

    add(226,
        "Async Iterator Protocol",
        "این درس به موضوع «Async Iterator Protocol» در بخش حلقه‌ها و پیمایش می‌پردازد. انواع حلقه‌ها، کنترل حلقه، پیمایش آرایه/رشته/Map/Set و پروتکل‌های تکرار را بررسی می‌کنید.",
        ["Async Iterator Protocol: حلقه موردنظر را روی مجموعه‌ای از داده‌ها اجرا کنید. در قالب مثال درس جاری تمرین می‌شود.", "Async Iterator Protocol: از break و continue به‌درستی استفاده کنید و از حلقه بی‌نهایت تصادفی بپرهیزید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: همان پیمایش را با for...of و متدهای تکرار تکرار کنید."],
        "const iterator = ['a', 'b'][Symbol.iterator]();\nconsole.log(iterator.next());\nconsole.log(iterator.next());\nconsole.log(iterator.next());\n// JavaScript lesson 226: Async Iterator Protocol",
        "خروجی نمونه:\n{ value: 'a', done: false }\n{ value: 'b', done: false }\n{ value: undefined, done: true }\nنکته: خروجی مثال درس «Async Iterator Protocol» را با مفهوم آن مقایسه کنید.",
        "برای خوانایی از for...of و متدهای آرایه استفاده کنید و در حلقه‌های سنگین از تخصیص اضافی پرهیز کنید.",
        "javascript");

    add(227,
        "for await...of Loop",
        "این درس به موضوع «for await...of Loop» در بخش حلقه‌ها و پیمایش می‌پردازد. انواع حلقه‌ها، کنترل حلقه، پیمایش آرایه/رشته/Map/Set و پروتکل‌های تکرار را بررسی می‌کنید.",
        ["for await...of Loop: حلقه موردنظر را روی مجموعه‌ای از داده‌ها اجرا کنید. در قالب مثال درس جاری تمرین می‌شود.", "for await...of Loop: از break و continue به‌درستی استفاده کنید و از حلقه بی‌نهایت تصادفی بپرهیزید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: همان پیمایش را با for...of و متدهای تکرار تکرار کنید."],
        "async function* generate() {\n  yield 'first';\n  yield 'second';\n}\nfor await (const item of generate()) {\n  console.log(item);\n}\n// JavaScript lesson 227: for await...of Loop",
        "خروجی نمونه:\nfirst\nsecond\nنکته: خروجی مثال درس «for await...of Loop» را با مفهوم آن مقایسه کنید.",
        "برای خوانایی از for...of و متدهای آرایه استفاده کنید و در حلقه‌های سنگین از تخصیص اضافی پرهیز کنید.",
        "javascript");

})();
