(function () {
    const add = jsGroup("08. JavaScript Conditional Statements");

    add(186,
        "Conditional Statements",
        "این درس به موضوع «Conditional Statements» در بخش شرط‌ها می‌پردازد. ساختارهای تصمیم‌گیری شامل if، else، else if، switch، عملگر شرطی و ارزیابی کوتاه‌مدار را می‌آموزید.",
        ["Conditional Statements: شرط موردنظر را با داده‌های مختلف آزمایش و شاخه‌های مختلف را بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Conditional Statements: حالت‌های مرزی و شاخه پیش‌فرض را فراموش نکنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تصمیم روزمره را به کد if/else و سپس ternary تبدیل کنید."],
        "const temperature = 30;\nif (temperature > 25) {\n  console.log('It is hot outside');\n}\n// JavaScript lesson 186: Conditional Statements",
        "خروجی نمونه:\nIt is hot outside\nنکته: خروجی مثال درس «Conditional Statements» را با مفهوم آن مقایسه کنید.",
        "شرط‌های پیچیده را ساده کنید و برای چند حالت ثابت از switch یا نگاشت شیء استفاده کنید.",
        "javascript");

    add(187,
        "if Statement",
        "این درس به موضوع «if Statement» در بخش شرط‌ها می‌پردازد. ساختارهای تصمیم‌گیری شامل if، else، else if، switch، عملگر شرطی و ارزیابی کوتاه‌مدار را می‌آموزید.",
        ["if Statement: شرط موردنظر را با داده‌های مختلف آزمایش و شاخه‌های مختلف را بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "if Statement: حالت‌های مرزی و شاخه پیش‌فرض را فراموش نکنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تصمیم روزمره را به کد if/else و سپس ternary تبدیل کنید."],
        "const temperature = 30;\nif (temperature > 25) {\n  console.log('It is hot outside');\n}\n// JavaScript lesson 187: if Statement",
        "خروجی نمونه:\nIt is hot outside\nنکته: خروجی مثال درس «if Statement» را با مفهوم آن مقایسه کنید.",
        "شرط‌های پیچیده را ساده کنید و برای چند حالت ثابت از switch یا نگاشت شیء استفاده کنید.",
        "javascript");

    add(188,
        "else Statement",
        "این درس به موضوع «else Statement» در بخش شرط‌ها می‌پردازد. ساختارهای تصمیم‌گیری شامل if، else، else if، switch، عملگر شرطی و ارزیابی کوتاه‌مدار را می‌آموزید.",
        ["else Statement: شرط موردنظر را با داده‌های مختلف آزمایش و شاخه‌های مختلف را بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "else Statement: حالت‌های مرزی و شاخه پیش‌فرض را فراموش نکنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تصمیم روزمره را به کد if/else و سپس ternary تبدیل کنید."],
        "const isLoggedIn = false;\nif (isLoggedIn) {\n  console.log('Welcome back');\n} else {\n  console.log('Please sign in');\n}\n// JavaScript lesson 188: else Statement",
        "خروجی نمونه:\nPlease sign in\nنکته: خروجی مثال درس «else Statement» را با مفهوم آن مقایسه کنید.",
        "شرط‌های پیچیده را ساده کنید و برای چند حالت ثابت از switch یا نگاشت شیء استفاده کنید.",
        "javascript");

    add(189,
        "else if Statement",
        "این درس به موضوع «else if Statement» در بخش شرط‌ها می‌پردازد. ساختارهای تصمیم‌گیری شامل if، else، else if، switch، عملگر شرطی و ارزیابی کوتاه‌مدار را می‌آموزید.",
        ["else if Statement: شرط موردنظر را با داده‌های مختلف آزمایش و شاخه‌های مختلف را بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "else if Statement: حالت‌های مرزی و شاخه پیش‌فرض را فراموش نکنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تصمیم روزمره را به کد if/else و سپس ternary تبدیل کنید."],
        "const temperature = 30;\nif (temperature > 25) {\n  console.log('It is hot outside');\n}\n// JavaScript lesson 189: else if Statement",
        "خروجی نمونه:\nIt is hot outside\nنکته: خروجی مثال درس «else if Statement» را با مفهوم آن مقایسه کنید.",
        "شرط‌های پیچیده را ساده کنید و برای چند حالت ثابت از switch یا نگاشت شیء استفاده کنید.",
        "javascript");

    add(190,
        "Nested if Statements",
        "این درس به موضوع «Nested if Statements» در بخش شرط‌ها می‌پردازد. ساختارهای تصمیم‌گیری شامل if، else، else if، switch، عملگر شرطی و ارزیابی کوتاه‌مدار را می‌آموزید.",
        ["Nested if Statements: شرط موردنظر را با داده‌های مختلف آزمایش و شاخه‌های مختلف را بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Nested if Statements: حالت‌های مرزی و شاخه پیش‌فرض را فراموش نکنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تصمیم روزمره را به کد if/else و سپس ternary تبدیل کنید."],
        "const hasAccount = true;\nconst isVerified = false;\nif (hasAccount) {\n  if (isVerified) console.log('Access granted');\n  else console.log('Please verify your email');\n}\n// JavaScript lesson 190: Nested if Statements",
        "خروجی نمونه:\nPlease verify your email\nنکته: خروجی مثال درس «Nested if Statements» را با مفهوم آن مقایسه کنید.",
        "شرط‌های پیچیده را ساده کنید و برای چند حالت ثابت از switch یا نگاشت شیء استفاده کنید.",
        "javascript");

    add(191,
        "switch Statement",
        "این درس به موضوع «switch Statement» در بخش شرط‌ها می‌پردازد. ساختارهای تصمیم‌گیری شامل if، else، else if، switch، عملگر شرطی و ارزیابی کوتاه‌مدار را می‌آموزید.",
        ["switch Statement: شرط موردنظر را با داده‌های مختلف آزمایش و شاخه‌های مختلف را بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "switch Statement: حالت‌های مرزی و شاخه پیش‌فرض را فراموش نکنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تصمیم روزمره را به کد if/else و سپس ternary تبدیل کنید."],
        "const day = 'Monday';\nswitch (day) {\n  case 'Saturday':\n  case 'Sunday':\n    console.log('Weekend');\n    break;\n  case 'Monday':\n    console.log('Start of week');\n    break;\n  default:\n    console.log('Regular day');\n}\n// JavaScript lesson 191: switch Statement",
        "خروجی نمونه:\nStart of week\nنکته: خروجی مثال درس «switch Statement» را با مفهوم آن مقایسه کنید.",
        "شرط‌های پیچیده را ساده کنید و برای چند حالت ثابت از switch یا نگاشت شیء استفاده کنید.",
        "javascript");

    add(192,
        "switch Case",
        "این درس به موضوع «switch Case» در بخش شرط‌ها می‌پردازد. ساختارهای تصمیم‌گیری شامل if، else، else if، switch، عملگر شرطی و ارزیابی کوتاه‌مدار را می‌آموزید.",
        ["switch Case: شرط موردنظر را با داده‌های مختلف آزمایش و شاخه‌های مختلف را بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "switch Case: حالت‌های مرزی و شاخه پیش‌فرض را فراموش نکنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تصمیم روزمره را به کد if/else و سپس ternary تبدیل کنید."],
        "const day = 'Monday';\nswitch (day) {\n  case 'Saturday':\n  case 'Sunday':\n    console.log('Weekend');\n    break;\n  case 'Monday':\n    console.log('Start of week');\n    break;\n  default:\n    console.log('Regular day');\n}\n// JavaScript lesson 192: switch Case",
        "خروجی نمونه:\nStart of week\nنکته: خروجی مثال درس «switch Case» را با مفهوم آن مقایسه کنید.",
        "شرط‌های پیچیده را ساده کنید و برای چند حالت ثابت از switch یا نگاشت شیء استفاده کنید.",
        "javascript");

    add(193,
        "default Case",
        "این درس به موضوع «default Case» در بخش شرط‌ها می‌پردازد. ساختارهای تصمیم‌گیری شامل if، else، else if، switch، عملگر شرطی و ارزیابی کوتاه‌مدار را می‌آموزید.",
        ["default Case: شرط موردنظر را با داده‌های مختلف آزمایش و شاخه‌های مختلف را بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "default Case: حالت‌های مرزی و شاخه پیش‌فرض را فراموش نکنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تصمیم روزمره را به کد if/else و سپس ternary تبدیل کنید."],
        "const day = 'Monday';\nswitch (day) {\n  case 'Saturday':\n  case 'Sunday':\n    console.log('Weekend');\n    break;\n  case 'Monday':\n    console.log('Start of week');\n    break;\n  default:\n    console.log('Regular day');\n}\n// JavaScript lesson 193: default Case",
        "خروجی نمونه:\nStart of week\nنکته: خروجی مثال درس «default Case» را با مفهوم آن مقایسه کنید.",
        "شرط‌های پیچیده را ساده کنید و برای چند حالت ثابت از switch یا نگاشت شیء استفاده کنید.",
        "javascript");

    add(194,
        "break in switch",
        "این درس به موضوع «break in switch» در بخش شرط‌ها می‌پردازد. ساختارهای تصمیم‌گیری شامل if، else، else if، switch، عملگر شرطی و ارزیابی کوتاه‌مدار را می‌آموزید.",
        ["break in switch: شرط موردنظر را با داده‌های مختلف آزمایش و شاخه‌های مختلف را بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "break in switch: حالت‌های مرزی و شاخه پیش‌فرض را فراموش نکنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تصمیم روزمره را به کد if/else و سپس ternary تبدیل کنید."],
        "const day = 'Monday';\nswitch (day) {\n  case 'Saturday':\n  case 'Sunday':\n    console.log('Weekend');\n    break;\n  case 'Monday':\n    console.log('Start of week');\n    break;\n  default:\n    console.log('Regular day');\n}\n// JavaScript lesson 194: break in switch",
        "خروجی نمونه:\nStart of week\nنکته: خروجی مثال درس «break in switch» را با مفهوم آن مقایسه کنید.",
        "شرط‌های پیچیده را ساده کنید و برای چند حالت ثابت از switch یا نگاشت شیء استفاده کنید.",
        "javascript");

    add(195,
        "Fall-Through Behavior",
        "این درس به موضوع «Fall-Through Behavior» در بخش شرط‌ها می‌پردازد. ساختارهای تصمیم‌گیری شامل if، else، else if، switch، عملگر شرطی و ارزیابی کوتاه‌مدار را می‌آموزید.",
        ["Fall-Through Behavior: شرط موردنظر را با داده‌های مختلف آزمایش و شاخه‌های مختلف را بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Fall-Through Behavior: حالت‌های مرزی و شاخه پیش‌فرض را فراموش نکنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تصمیم روزمره را به کد if/else و سپس ternary تبدیل کنید."],
        "const level = 2;\nlet message = '';\nswitch (level) {\n  case 1: message += 'basic ';\n  case 2: message += 'standard ';\n  case 3: message += 'premium';\n}\nconsole.log(message.trim());\n// JavaScript lesson 195: Fall-Through Behavior",
        "خروجی نمونه:\nstandard premium\nنکته: خروجی مثال درس «Fall-Through Behavior» را با مفهوم آن مقایسه کنید.",
        "شرط‌های پیچیده را ساده کنید و برای چند حالت ثابت از switch یا نگاشت شیء استفاده کنید.",
        "javascript");

    add(196,
        "Conditional (Ternary) Operator",
        "این درس به موضوع «Conditional (Ternary) Operator» در بخش شرط‌ها می‌پردازد. ساختارهای تصمیم‌گیری شامل if، else، else if، switch، عملگر شرطی و ارزیابی کوتاه‌مدار را می‌آموزید.",
        ["Conditional (Ternary) Operator: شرط موردنظر را با داده‌های مختلف آزمایش و شاخه‌های مختلف را بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Conditional (Ternary) Operator: حالت‌های مرزی و شاخه پیش‌فرض را فراموش نکنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تصمیم روزمره را به کد if/else و سپس ternary تبدیل کنید."],
        "const age = 17;\nconsole.log(age >= 18 ? 'Adult' : 'Minor');\n// JavaScript lesson 196: Conditional (Ternary) Operator",
        "خروجی نمونه:\nMinor\nنکته: خروجی مثال درس «Conditional (Ternary) Operator» را با مفهوم آن مقایسه کنید.",
        "شرط‌های پیچیده را ساده کنید و برای چند حالت ثابت از switch یا نگاشت شیء استفاده کنید.",
        "javascript");

    add(197,
        "Nested Ternary Operators",
        "این درس به موضوع «Nested Ternary Operators» در بخش شرط‌ها می‌پردازد. ساختارهای تصمیم‌گیری شامل if، else، else if، switch، عملگر شرطی و ارزیابی کوتاه‌مدار را می‌آموزید.",
        ["Nested Ternary Operators: شرط موردنظر را با داده‌های مختلف آزمایش و شاخه‌های مختلف را بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Nested Ternary Operators: حالت‌های مرزی و شاخه پیش‌فرض را فراموش نکنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تصمیم روزمره را به کد if/else و سپس ternary تبدیل کنید."],
        "const isMember = true;\nconst total = 120;\nconst price = isMember ? (total > 100 ? total * 0.8 : total * 0.9) : total;\nconsole.log(price);\n// JavaScript lesson 197: Nested Ternary Operators",
        "خروجی نمونه:\n96\nنکته: خروجی مثال درس «Nested Ternary Operators» را با مفهوم آن مقایسه کنید.",
        "شرط‌های پیچیده را ساده کنید و برای چند حالت ثابت از switch یا نگاشت شیء استفاده کنید.",
        "javascript");

    add(198,
        "Short-Circuit Evaluation",
        "این درس به موضوع «Short-Circuit Evaluation» در بخش شرط‌ها می‌پردازد. ساختارهای تصمیم‌گیری شامل if، else، else if، switch، عملگر شرطی و ارزیابی کوتاه‌مدار را می‌آموزید.",
        ["Short-Circuit Evaluation: شرط موردنظر را با داده‌های مختلف آزمایش و شاخه‌های مختلف را بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Short-Circuit Evaluation: حالت‌های مرزی و شاخه پیش‌فرض را فراموش نکنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تصمیم روزمره را به کد if/else و سپس ternary تبدیل کنید."],
        "let count = 0;\nconst value = false && (count = 10);\nconsole.log(value, count);\nconst name = null || 'Default';\nconsole.log(name);\n// JavaScript lesson 198: Short-Circuit Evaluation",
        "خروجی نمونه:\nfalse 0\nDefault\nنکته: خروجی مثال درس «Short-Circuit Evaluation» را با مفهوم آن مقایسه کنید.",
        "شرط‌های پیچیده را ساده کنید و برای چند حالت ثابت از switch یا نگاشت شیء استفاده کنید.",
        "javascript");

    add(199,
        "Logical Conditional Expressions",
        "این درس به موضوع «Logical Conditional Expressions» در بخش شرط‌ها می‌پردازد. ساختارهای تصمیم‌گیری شامل if، else، else if، switch، عملگر شرطی و ارزیابی کوتاه‌مدار را می‌آموزید.",
        ["Logical Conditional Expressions: شرط موردنظر را با داده‌های مختلف آزمایش و شاخه‌های مختلف را بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Logical Conditional Expressions: حالت‌های مرزی و شاخه پیش‌فرض را فراموش نکنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تصمیم روزمره را به کد if/else و سپس ternary تبدیل کنید."],
        "const temperature = 30;\nif (temperature > 25) {\n  console.log('It is hot outside');\n}\n// JavaScript lesson 199: Logical Conditional Expressions",
        "خروجی نمونه:\nIt is hot outside\nنکته: خروجی مثال درس «Logical Conditional Expressions» را با مفهوم آن مقایسه کنید.",
        "شرط‌های پیچیده را ساده کنید و برای چند حالت ثابت از switch یا نگاشت شیء استفاده کنید.",
        "javascript");

    add(200,
        "Modern Switch Expressions",
        "این درس به موضوع «Modern Switch Expressions» در بخش شرط‌ها می‌پردازد. ساختارهای تصمیم‌گیری شامل if، else، else if، switch، عملگر شرطی و ارزیابی کوتاه‌مدار را می‌آموزید.",
        ["Modern Switch Expressions: شرط موردنظر را با داده‌های مختلف آزمایش و شاخه‌های مختلف را بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Modern Switch Expressions: حالت‌های مرزی و شاخه پیش‌فرض را فراموش نکنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تصمیم روزمره را به کد if/else و سپس ternary تبدیل کنید."],
        "function getDayType(day) {\n  const types = { Saturday: 'weekend', Sunday: 'weekend', Monday: 'workday' };\n  return types[day] ?? 'unknown';\n}\nconsole.log(getDayType('Saturday'));\nconsole.log(getDayType('Friday'));\n// JavaScript lesson 200: Modern Switch Expressions",
        "خروجی نمونه:\nweekend\nunknown\nنکته: JavaScript استاندارد switch expression به سبک Java ندارد؛ از نگاشت شیء یا تابع استفاده کنید.",
        "شرط‌های پیچیده را ساده کنید و برای چند حالت ثابت از switch یا نگاشت شیء استفاده کنید.",
        "javascript");

})();
