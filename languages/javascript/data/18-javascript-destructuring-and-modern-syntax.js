(function () {
    const add = jsGroup("18. JavaScript Destructuring and Modern Syntax");

    add(591,
        "Introduction to Destructuring",
        "این درس به موضوع «Introduction to Destructuring» در بخش تخریب و نحو مدرن می‌پردازد. تخریب آرایه و شیء، spread/rest، optional chaining، عملگرهای nullish و قالب‌های برچسب‌دار را می‌آموزید.",
        ["Introduction to Destructuring: سینتکس موردنظر را روی داده نمونه با مقادیر پیش‌فرض پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Introduction to Destructuring: مقدار پیش‌فرض تخریب فقط برای undefined عمل می‌کند، نه null. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء تودرتو را با optional chaining و تخریب ایمن بخوانید."],
        "const [first, second, third = 'fallback'] = ['a', 'b'];\nconsole.log(first, second, third);\n// JavaScript lesson 591: Introduction to Destructuring",
        "خروجی نمونه:\na b fallback\nنکته: خروجی مثال درس «Introduction to Destructuring» را با مفهوم آن مقایسه کنید.",
        "از optional chaining برای دسترسی امن و از nullish coalescing برای مقدار پیش‌فرض دقیق استفاده کنید.",
        "javascript");

    add(592,
        "Array Destructuring",
        "این درس به موضوع «Array Destructuring» در بخش تخریب و نحو مدرن می‌پردازد. تخریب آرایه و شیء، spread/rest، optional chaining، عملگرهای nullish و قالب‌های برچسب‌دار را می‌آموزید.",
        ["Array Destructuring: سینتکس موردنظر را روی داده نمونه با مقادیر پیش‌فرض پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Array Destructuring: مقدار پیش‌فرض تخریب فقط برای undefined عمل می‌کند، نه null. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء تودرتو را با optional chaining و تخریب ایمن بخوانید."],
        "const [first, second, third = 'fallback'] = ['a', 'b'];\nconsole.log(first, second, third);\n// JavaScript lesson 592: Array Destructuring",
        "خروجی نمونه:\na b fallback\nنکته: خروجی مثال درس «Array Destructuring» را با مفهوم آن مقایسه کنید.",
        "از optional chaining برای دسترسی امن و از nullish coalescing برای مقدار پیش‌فرض دقیق استفاده کنید.",
        "javascript");

    add(593,
        "Object Destructuring",
        "این درس به موضوع «Object Destructuring» در بخش تخریب و نحو مدرن می‌پردازد. تخریب آرایه و شیء، spread/rest، optional chaining، عملگرهای nullish و قالب‌های برچسب‌دار را می‌آموزید.",
        ["Object Destructuring: سینتکس موردنظر را روی داده نمونه با مقادیر پیش‌فرض پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Object Destructuring: مقدار پیش‌فرض تخریب فقط برای undefined عمل می‌کند، نه null. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء تودرتو را با optional chaining و تخریب ایمن بخوانید."],
        "const user = { name: 'Sara', age: 22 };\nconst { name, age } = user;\nconsole.log(name, age);\n// JavaScript lesson 593: Object Destructuring",
        "خروجی نمونه:\nSara 22\nنکته: خروجی مثال درس «Object Destructuring» را با مفهوم آن مقایسه کنید.",
        "از optional chaining برای دسترسی امن و از nullish coalescing برای مقدار پیش‌فرض دقیق استفاده کنید.",
        "javascript");

    add(594,
        "Nested Destructuring",
        "این درس به موضوع «Nested Destructuring» در بخش تخریب و نحو مدرن می‌پردازد. تخریب آرایه و شیء، spread/rest، optional chaining، عملگرهای nullish و قالب‌های برچسب‌دار را می‌آموزید.",
        ["Nested Destructuring: سینتکس موردنظر را روی داده نمونه با مقادیر پیش‌فرض پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Nested Destructuring: مقدار پیش‌فرض تخریب فقط برای undefined عمل می‌کند، نه null. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء تودرتو را با optional chaining و تخریب ایمن بخوانید."],
        "const data = { user: { name: 'Ali', roles: ['admin', 'editor'] } };\nconst { user: { name, roles: [firstRole] } } = data;\nconsole.log(name, firstRole);\n// JavaScript lesson 594: Nested Destructuring",
        "خروجی نمونه:\nAli admin\nنکته: خروجی مثال درس «Nested Destructuring» را با مفهوم آن مقایسه کنید.",
        "از optional chaining برای دسترسی امن و از nullish coalescing برای مقدار پیش‌فرض دقیق استفاده کنید.",
        "javascript");

    add(595,
        "Default Values in Destructuring",
        "این درس به موضوع «Default Values in Destructuring» در بخش تخریب و نحو مدرن می‌پردازد. تخریب آرایه و شیء، spread/rest، optional chaining، عملگرهای nullish و قالب‌های برچسب‌دار را می‌آموزید.",
        ["Default Values in Destructuring: سینتکس موردنظر را روی داده نمونه با مقادیر پیش‌فرض پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Default Values in Destructuring: مقدار پیش‌فرض تخریب فقط برای undefined عمل می‌کند، نه null. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء تودرتو را با optional chaining و تخریب ایمن بخوانید."],
        "const { name = 'Guest', age = 18 } = { name: 'Sara', age: undefined };\nconsole.log(name, age);\n// JavaScript lesson 595: Default Values in Destructuring",
        "خروجی نمونه:\nSara 18\nنکته: خروجی مثال درس «Default Values in Destructuring» را با مفهوم آن مقایسه کنید.",
        "از optional chaining برای دسترسی امن و از nullish coalescing برای مقدار پیش‌فرض دقیق استفاده کنید.",
        "javascript");

    add(596,
        "Renaming Variables",
        "این درس به موضوع «Renaming Variables» در بخش تخریب و نحو مدرن می‌پردازد. تخریب آرایه و شیء، spread/rest، optional chaining، عملگرهای nullish و قالب‌های برچسب‌دار را می‌آموزید.",
        ["Renaming Variables: سینتکس موردنظر را روی داده نمونه با مقادیر پیش‌فرض پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Renaming Variables: مقدار پیش‌فرض تخریب فقط برای undefined عمل می‌کند، نه null. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء تودرتو را با optional chaining و تخریب ایمن بخوانید."],
        "const { name: userName, age: userAge } = { name: 'Sara', age: 22 };\nconsole.log(userName, userAge);\n// JavaScript lesson 596: Renaming Variables",
        "خروجی نمونه:\nSara 22\nنکته: خروجی مثال درس «Renaming Variables» را با مفهوم آن مقایسه کنید.",
        "از optional chaining برای دسترسی امن و از nullish coalescing برای مقدار پیش‌فرض دقیق استفاده کنید.",
        "javascript");

    add(597,
        "Function Parameter Destructuring",
        "این درس به موضوع «Function Parameter Destructuring» در بخش تخریب و نحو مدرن می‌پردازد. تخریب آرایه و شیء، spread/rest، optional chaining، عملگرهای nullish و قالب‌های برچسب‌دار را می‌آموزید.",
        ["Function Parameter Destructuring: سینتکس موردنظر را روی داده نمونه با مقادیر پیش‌فرض پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Function Parameter Destructuring: مقدار پیش‌فرض تخریب فقط برای undefined عمل می‌کند، نه null. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء تودرتو را با optional chaining و تخریب ایمن بخوانید."],
        "function greet({ name, greeting = 'Hello' }) {\n  return greeting + ', ' + name;\n}\nconsole.log(greet({ name: 'Sara' }));\n// JavaScript lesson 597: Function Parameter Destructuring",
        "خروجی نمونه:\nHello, Sara\nنکته: خروجی مثال درس «Function Parameter Destructuring» را با مفهوم آن مقایسه کنید.",
        "از optional chaining برای دسترسی امن و از nullish coalescing برای مقدار پیش‌فرض دقیق استفاده کنید.",
        "javascript");

    add(598,
        "Rest Properties",
        "این درس به موضوع «Rest Properties» در بخش تخریب و نحو مدرن می‌پردازد. تخریب آرایه و شیء، spread/rest، optional chaining، عملگرهای nullish و قالب‌های برچسب‌دار را می‌آموزید.",
        ["Rest Properties: سینتکس موردنظر را روی داده نمونه با مقادیر پیش‌فرض پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Rest Properties: مقدار پیش‌فرض تخریب فقط برای undefined عمل می‌کند، نه null. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء تودرتو را با optional chaining و تخریب ایمن بخوانید."],
        "const { id, ...payload } = { id: 1, name: 'Sara', age: 22 };\nconsole.log(id, payload);\n// JavaScript lesson 598: Rest Properties",
        "خروجی نمونه:\n1 { name: 'Sara', age: 22 }\nنکته: خروجی مثال درس «Rest Properties» را با مفهوم آن مقایسه کنید.",
        "از optional chaining برای دسترسی امن و از nullish coalescing برای مقدار پیش‌فرض دقیق استفاده کنید.",
        "javascript");

    add(599,
        "Spread Syntax",
        "این درس به موضوع «Spread Syntax» در بخش تخریب و نحو مدرن می‌پردازد. تخریب آرایه و شیء، spread/rest، optional chaining، عملگرهای nullish و قالب‌های برچسب‌دار را می‌آموزید.",
        ["Spread Syntax: سینتکس موردنظر را روی داده نمونه با مقادیر پیش‌فرض پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Spread Syntax: مقدار پیش‌فرض تخریب فقط برای undefined عمل می‌کند، نه null. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء تودرتو را با optional chaining و تخریب ایمن بخوانید."],
        "const arr = [1, 2];\nconst obj = { a: 1 };\nconsole.log([...arr, 3], { ...obj, b: 2 });\n// JavaScript lesson 599: Spread Syntax",
        "خروجی نمونه:\n[ 1, 2, 3 ] { a: 1, b: 2 }\nنکته: خروجی مثال درس «Spread Syntax» را با مفهوم آن مقایسه کنید.",
        "از optional chaining برای دسترسی امن و از nullish coalescing برای مقدار پیش‌فرض دقیق استفاده کنید.",
        "javascript");

    add(600,
        "Optional Chaining",
        "این درس به موضوع «Optional Chaining» در بخش تخریب و نحو مدرن می‌پردازد. تخریب آرایه و شیء، spread/rest، optional chaining، عملگرهای nullish و قالب‌های برچسب‌دار را می‌آموزید.",
        ["Optional Chaining: سینتکس موردنظر را روی داده نمونه با مقادیر پیش‌فرض پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Optional Chaining: مقدار پیش‌فرض تخریب فقط برای undefined عمل می‌کند، نه null. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء تودرتو را با optional chaining و تخریب ایمن بخوانید."],
        "const user = { profile: { name: 'Sara' } };\nconsole.log(user?.profile?.name);\nconsole.log(user?.address?.city ?? 'Unknown');\n// JavaScript lesson 600: Optional Chaining",
        "خروجی نمونه:\nSara\nUnknown\nنکته: خروجی مثال درس «Optional Chaining» را با مفهوم آن مقایسه کنید.",
        "از optional chaining برای دسترسی امن و از nullish coalescing برای مقدار پیش‌فرض دقیق استفاده کنید.",
        "javascript");

    add(601,
        "Nullish Coalescing",
        "این درس به موضوع «Nullish Coalescing» در بخش تخریب و نحو مدرن می‌پردازد. تخریب آرایه و شیء، spread/rest، optional chaining، عملگرهای nullish و قالب‌های برچسب‌دار را می‌آموزید.",
        ["Nullish Coalescing: سینتکس موردنظر را روی داده نمونه با مقادیر پیش‌فرض پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Nullish Coalescing: مقدار پیش‌فرض تخریب فقط برای undefined عمل می‌کند، نه null. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء تودرتو را با optional chaining و تخریب ایمن بخوانید."],
        "const input = 0;\nconsole.log(input ?? 10);\nconsole.log(null ?? 'default');\n// JavaScript lesson 601: Nullish Coalescing",
        "خروجی نمونه:\n0\ndefault\nنکته: خروجی مثال درس «Nullish Coalescing» را با مفهوم آن مقایسه کنید.",
        "از optional chaining برای دسترسی امن و از nullish coalescing برای مقدار پیش‌فرض دقیق استفاده کنید.",
        "javascript");

    add(602,
        "Nullish Coalescing Assignment",
        "این درس به موضوع «Nullish Coalescing Assignment» در بخش تخریب و نحو مدرن می‌پردازد. تخریب آرایه و شیء، spread/rest، optional chaining، عملگرهای nullish و قالب‌های برچسب‌دار را می‌آموزید.",
        ["Nullish Coalescing Assignment: سینتکس موردنظر را روی داده نمونه با مقادیر پیش‌فرض پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Nullish Coalescing Assignment: مقدار پیش‌فرض تخریب فقط برای undefined عمل می‌کند، نه null. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء تودرتو را با optional chaining و تخریب ایمن بخوانید."],
        "const settings = { theme: null, fontSize: 0 };\nsettings.theme ??= 'dark';\nsettings.fontSize ??= 16;\nconsole.log(settings);\n// JavaScript lesson 602: Nullish Coalescing Assignment",
        "خروجی نمونه:\n{ theme: 'dark', fontSize: 0 }\nنکته: خروجی مثال درس «Nullish Coalescing Assignment» را با مفهوم آن مقایسه کنید.",
        "از optional chaining برای دسترسی امن و از nullish coalescing برای مقدار پیش‌فرض دقیق استفاده کنید.",
        "javascript");

    add(603,
        "Logical Assignment Operators",
        "این درس به موضوع «Logical Assignment Operators» در بخش تخریب و نحو مدرن می‌پردازد. تخریب آرایه و شیء، spread/rest، optional chaining، عملگرهای nullish و قالب‌های برچسب‌دار را می‌آموزید.",
        ["Logical Assignment Operators: سینتکس موردنظر را روی داده نمونه با مقادیر پیش‌فرض پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Logical Assignment Operators: مقدار پیش‌فرض تخریب فقط برای undefined عمل می‌کند، نه null. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء تودرتو را با optional chaining و تخریب ایمن بخوانید."],
        "let a = 0;\na ||= 5;\nlet b = 1;\nb &&= 7;\nlet c = null;\nc ??= 3;\nconsole.log(a, b, c);\n// JavaScript lesson 603: Logical Assignment Operators",
        "خروجی نمونه:\n5 7 3\nنکته: خروجی مثال درس «Logical Assignment Operators» را با مفهوم آن مقایسه کنید.",
        "از optional chaining برای دسترسی امن و از nullish coalescing برای مقدار پیش‌فرض دقیق استفاده کنید.",
        "javascript");

    add(604,
        "Exponentiation Operator",
        "این درس به موضوع «Exponentiation Operator» در بخش تخریب و نحو مدرن می‌پردازد. تخریب آرایه و شیء، spread/rest، optional chaining، عملگرهای nullish و قالب‌های برچسب‌دار را می‌آموزید.",
        ["Exponentiation Operator: سینتکس موردنظر را روی داده نمونه با مقادیر پیش‌فرض پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Exponentiation Operator: مقدار پیش‌فرض تخریب فقط برای undefined عمل می‌کند، نه null. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء تودرتو را با optional chaining و تخریب ایمن بخوانید."],
        "console.log(3 ** 4);\nconsole.log(2 ** 3 ** 2);\n// JavaScript lesson 604: Exponentiation Operator",
        "خروجی نمونه:\n81\n512\nنکته: خروجی مثال درس «Exponentiation Operator» را با مفهوم آن مقایسه کنید.",
        "از optional chaining برای دسترسی امن و از nullish coalescing برای مقدار پیش‌فرض دقیق استفاده کنید.",
        "javascript");

    add(605,
        "Numeric Separators",
        "این درس به موضوع «Numeric Separators» در بخش تخریب و نحو مدرن می‌پردازد. تخریب آرایه و شیء، spread/rest، optional chaining، عملگرهای nullish و قالب‌های برچسب‌دار را می‌آموزید.",
        ["Numeric Separators: سینتکس موردنظر را روی داده نمونه با مقادیر پیش‌فرض پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Numeric Separators: مقدار پیش‌فرض تخریب فقط برای undefined عمل می‌کند، نه null. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء تودرتو را با optional chaining و تخریب ایمن بخوانید."],
        "const million = 1_000_000;\nconst binary = 0b1010_1010;\nconsole.log(million, binary);\n// JavaScript lesson 605: Numeric Separators",
        "خروجی نمونه:\n1000000 170\nنکته: خروجی مثال درس «Numeric Separators» را با مفهوم آن مقایسه کنید.",
        "از optional chaining برای دسترسی امن و از nullish coalescing برای مقدار پیش‌فرض دقیق استفاده کنید.",
        "javascript");

    add(606,
        "Object Property Shorthand",
        "این درس به موضوع «Object Property Shorthand» در بخش تخریب و نحو مدرن می‌پردازد. تخریب آرایه و شیء، spread/rest، optional chaining، عملگرهای nullish و قالب‌های برچسب‌دار را می‌آموزید.",
        ["Object Property Shorthand: سینتکس موردنظر را روی داده نمونه با مقادیر پیش‌فرض پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Object Property Shorthand: مقدار پیش‌فرض تخریب فقط برای undefined عمل می‌کند، نه null. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء تودرتو را با optional chaining و تخریب ایمن بخوانید."],
        "const name = 'Sara';\nconst age = 22;\nconsole.log({ name, age });\n// JavaScript lesson 606: Object Property Shorthand",
        "خروجی نمونه:\n{ name: 'Sara', age: 22 }\nنکته: خروجی مثال درس «Object Property Shorthand» را با مفهوم آن مقایسه کنید.",
        "از optional chaining برای دسترسی امن و از nullish coalescing برای مقدار پیش‌فرض دقیق استفاده کنید.",
        "javascript");

    add(607,
        "Computed Property Names",
        "این درس به موضوع «Computed Property Names» در بخش تخریب و نحو مدرن می‌پردازد. تخریب آرایه و شیء، spread/rest، optional chaining، عملگرهای nullish و قالب‌های برچسب‌دار را می‌آموزید.",
        ["Computed Property Names: سینتکس موردنظر را روی داده نمونه با مقادیر پیش‌فرض پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Computed Property Names: مقدار پیش‌فرض تخریب فقط برای undefined عمل می‌کند، نه null. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء تودرتو را با optional chaining و تخریب ایمن بخوانید."],
        "const key = 'status';\nconst obj = { [key]: 'active', ['count_' + 1]: 5 };\nconsole.log(obj);\n// JavaScript lesson 607: Computed Property Names",
        "خروجی نمونه:\n{ status: 'active', count_1: 5 }\nنکته: خروجی مثال درس «Computed Property Names» را با مفهوم آن مقایسه کنید.",
        "از optional chaining برای دسترسی امن و از nullish coalescing برای مقدار پیش‌فرض دقیق استفاده کنید.",
        "javascript");

    add(608,
        "Template Literals",
        "این درس به موضوع «Template Literals» در بخش تخریب و نحو مدرن می‌پردازد. تخریب آرایه و شیء، spread/rest، optional chaining، عملگرهای nullish و قالب‌های برچسب‌دار را می‌آموزید.",
        ["Template Literals: سینتکس موردنظر را روی داده نمونه با مقادیر پیش‌فرض پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Template Literals: مقدار پیش‌فرض تخریب فقط برای undefined عمل می‌کند، نه null. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء تودرتو را با optional chaining و تخریب ایمن بخوانید."],
        "const name = 'Sara';\nconst count = 3;\nconsole.log(`${name} has ${count} new messages`);\n// JavaScript lesson 608: Template Literals",
        "خروجی نمونه:\nSara has 3 new messages\nنکته: خروجی مثال درس «Template Literals» را با مفهوم آن مقایسه کنید.",
        "از optional chaining برای دسترسی امن و از nullish coalescing برای مقدار پیش‌فرض دقیق استفاده کنید.",
        "javascript");

    add(609,
        "Tagged Template Literals",
        "این درس به موضوع «Tagged Template Literals» در بخش تخریب و نحو مدرن می‌پردازد. تخریب آرایه و شیء، spread/rest، optional chaining، عملگرهای nullish و قالب‌های برچسب‌دار را می‌آموزید.",
        ["Tagged Template Literals: سینتکس موردنظر را روی داده نمونه با مقادیر پیش‌فرض پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Tagged Template Literals: مقدار پیش‌فرض تخریب فقط برای undefined عمل می‌کند، نه null. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء تودرتو را با optional chaining و تخریب ایمن بخوانید."],
        "function upper(strings, ...values) {\n  return strings.reduce((out, s, i) => out + s + (values[i] ? String(values[i]).toUpperCase() : ''), '');\n}\nconst name = 'sara';\nconsole.log(upper`Hello ${name}!`);\n// JavaScript lesson 609: Tagged Template Literals",
        "خروجی نمونه:\nHello SARA!\nنکته: خروجی مثال درس «Tagged Template Literals» را با مفهوم آن مقایسه کنید.",
        "از optional chaining برای دسترسی امن و از nullish coalescing برای مقدار پیش‌فرض دقیق استفاده کنید.",
        "javascript");

    add(610,
        "Modern JavaScript Syntax",
        "این درس به موضوع «Modern JavaScript Syntax» در بخش تخریب و نحو مدرن می‌پردازد. تخریب آرایه و شیء، spread/rest، optional chaining، عملگرهای nullish و قالب‌های برچسب‌دار را می‌آموزید.",
        ["Modern JavaScript Syntax: سینتکس موردنظر را روی داده نمونه با مقادیر پیش‌فرض پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Modern JavaScript Syntax: مقدار پیش‌فرض تخریب فقط برای undefined عمل می‌کند، نه null. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء تودرتو را با optional chaining و تخریب ایمن بخوانید."],
        "const user = { name: 'Sara', scores: [10, 20] };\nconst total = user.scores?.reduce((a, b) => a + b, 0) ?? 0;\nconsole.log(`${user.name}: ${total}`);\n// JavaScript lesson 610: Modern JavaScript Syntax",
        "خروجی نمونه:\nSara: 30\nنکته: خروجی مثال درس «Modern JavaScript Syntax» را با مفهوم آن مقایسه کنید.",
        "از optional chaining برای دسترسی امن و از nullish coalescing برای مقدار پیش‌فرض دقیق استفاده کنید.",
        "javascript");

})();
