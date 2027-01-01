(function () {
    const add = jsGroup("24. JavaScript JSON");

    add(788,
        "Introduction to JSON",
        "این درس به موضوع «Introduction to JSON» در بخش JSON می‌پردازد. نحو JSON، تبدیل با JSON.stringify/parse، replacer/reviver، قالب‌بندی، خطاها و تعامل با API را بررسی می‌کنید.",
        ["Introduction to JSON: عملیات JSON موردنظر را روی یک شیء یا متن JSON انجام دهید. در قالب مثال درس جاری تمرین می‌شود.", "Introduction to JSON: به موردهای پشتیبانی‌نشده مانند undefined، توابع و BigInt در stringify دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء را به JSON تبدیل، قالب‌بندی و دوباره تجزیه کنید."],
        "const text = '{\"name\":\"Sara\",\"age\":22}';\nconst user = JSON.parse(text);\nconsole.log(user.name, user.age);\n// JavaScript lesson 788: Introduction to JSON",
        "خروجی نمونه:\nSara 22\nنکته: خروجی مثال درس «Introduction to JSON» را با مفهوم آن مقایسه کنید.",
        "متن JSON را همیشه در try/catch تجزیه و اعتبارسنجی کنید و از حلقه‌های ارجاعی در stringify جلوگیری کنید.",
        "javascript");

    add(789,
        "JSON Syntax",
        "این درس به موضوع «JSON Syntax» در بخش JSON می‌پردازد. نحو JSON، تبدیل با JSON.stringify/parse، replacer/reviver، قالب‌بندی، خطاها و تعامل با API را بررسی می‌کنید.",
        ["JSON Syntax: عملیات JSON موردنظر را روی یک شیء یا متن JSON انجام دهید. در قالب مثال درس جاری تمرین می‌شود.", "JSON Syntax: به موردهای پشتیبانی‌نشده مانند undefined، توابع و BigInt در stringify دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء را به JSON تبدیل، قالب‌بندی و دوباره تجزیه کنید."],
        "const text = '{\"name\":\"Sara\",\"age\":22}';\nconst user = JSON.parse(text);\nconsole.log(user.name, user.age);\n// JavaScript lesson 789: JSON Syntax",
        "خروجی نمونه:\nSara 22\nنکته: خروجی مثال درس «JSON Syntax» را با مفهوم آن مقایسه کنید.",
        "متن JSON را همیشه در try/catch تجزیه و اعتبارسنجی کنید و از حلقه‌های ارجاعی در stringify جلوگیری کنید.",
        "javascript");

    add(790,
        "JSON Data Types",
        "این درس به موضوع «JSON Data Types» در بخش JSON می‌پردازد. نحو JSON، تبدیل با JSON.stringify/parse، replacer/reviver، قالب‌بندی، خطاها و تعامل با API را بررسی می‌کنید.",
        ["JSON Data Types: عملیات JSON موردنظر را روی یک شیء یا متن JSON انجام دهید. در قالب مثال درس جاری تمرین می‌شود.", "JSON Data Types: به موردهای پشتیبانی‌نشده مانند undefined، توابع و BigInt در stringify دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء را به JSON تبدیل، قالب‌بندی و دوباره تجزیه کنید."],
        "const data = JSON.parse('{\"str\":\"text\",\"num\":1.5,\"bool\":true,\"nil\":null,\"arr\":[1],\"obj\":{}}');\nObject.entries(data).forEach(([k, v]) => console.log(k, typeof v));\n// JavaScript lesson 790: JSON Data Types",
        "خروجی نمونه:\nstr string\nnum number\nbool boolean\nnil object\narr object\nobj object\nنکته: خروجی مثال درس «JSON Data Types» را با مفهوم آن مقایسه کنید.",
        "متن JSON را همیشه در try/catch تجزیه و اعتبارسنجی کنید و از حلقه‌های ارجاعی در stringify جلوگیری کنید.",
        "javascript");

    add(791,
        "JSON Objects",
        "این درس به موضوع «JSON Objects» در بخش JSON می‌پردازد. نحو JSON، تبدیل با JSON.stringify/parse، replacer/reviver، قالب‌بندی، خطاها و تعامل با API را بررسی می‌کنید.",
        ["JSON Objects: عملیات JSON موردنظر را روی یک شیء یا متن JSON انجام دهید. در قالب مثال درس جاری تمرین می‌شود.", "JSON Objects: به موردهای پشتیبانی‌نشده مانند undefined، توابع و BigInt در stringify دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء را به JSON تبدیل، قالب‌بندی و دوباره تجزیه کنید."],
        "const json = '{\"name\":\"Sara\",\"tags\":[\"js\",\"web\"],\"score\":95,\"active\":true,\"note\":null}';\nconsole.log(JSON.parse(json));\n// JavaScript lesson 791: JSON Objects",
        "خروجی نمونه:\n{ name: 'Sara', tags: [ 'js', 'web' ], score: 95, active: true, note: null }\nنکته: خروجی مثال درس «JSON Objects» را با مفهوم آن مقایسه کنید.",
        "متن JSON را همیشه در try/catch تجزیه و اعتبارسنجی کنید و از حلقه‌های ارجاعی در stringify جلوگیری کنید.",
        "javascript");

    add(792,
        "JSON Arrays",
        "این درس به موضوع «JSON Arrays» در بخش JSON می‌پردازد. نحو JSON، تبدیل با JSON.stringify/parse، replacer/reviver، قالب‌بندی، خطاها و تعامل با API را بررسی می‌کنید.",
        ["JSON Arrays: عملیات JSON موردنظر را روی یک شیء یا متن JSON انجام دهید. در قالب مثال درس جاری تمرین می‌شود.", "JSON Arrays: به موردهای پشتیبانی‌نشده مانند undefined، توابع و BigInt در stringify دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء را به JSON تبدیل، قالب‌بندی و دوباره تجزیه کنید."],
        "const json = '{\"name\":\"Sara\",\"tags\":[\"js\",\"web\"],\"score\":95,\"active\":true,\"note\":null}';\nconsole.log(JSON.parse(json));\n// JavaScript lesson 792: JSON Arrays",
        "خروجی نمونه:\n{ name: 'Sara', tags: [ 'js', 'web' ], score: 95, active: true, note: null }\nنکته: خروجی مثال درس «JSON Arrays» را با مفهوم آن مقایسه کنید.",
        "متن JSON را همیشه در try/catch تجزیه و اعتبارسنجی کنید و از حلقه‌های ارجاعی در stringify جلوگیری کنید.",
        "javascript");

    add(793,
        "JSON Strings",
        "این درس به موضوع «JSON Strings» در بخش JSON می‌پردازد. نحو JSON، تبدیل با JSON.stringify/parse، replacer/reviver، قالب‌بندی، خطاها و تعامل با API را بررسی می‌کنید.",
        ["JSON Strings: عملیات JSON موردنظر را روی یک شیء یا متن JSON انجام دهید. در قالب مثال درس جاری تمرین می‌شود.", "JSON Strings: به موردهای پشتیبانی‌نشده مانند undefined، توابع و BigInt در stringify دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء را به JSON تبدیل، قالب‌بندی و دوباره تجزیه کنید."],
        "const json = '{\"name\":\"Sara\",\"tags\":[\"js\",\"web\"],\"score\":95,\"active\":true,\"note\":null}';\nconsole.log(JSON.parse(json));\n// JavaScript lesson 793: JSON Strings",
        "خروجی نمونه:\n{ name: 'Sara', tags: [ 'js', 'web' ], score: 95, active: true, note: null }\nنکته: خروجی مثال درس «JSON Strings» را با مفهوم آن مقایسه کنید.",
        "متن JSON را همیشه در try/catch تجزیه و اعتبارسنجی کنید و از حلقه‌های ارجاعی در stringify جلوگیری کنید.",
        "javascript");

    add(794,
        "JSON Numbers",
        "این درس به موضوع «JSON Numbers» در بخش JSON می‌پردازد. نحو JSON، تبدیل با JSON.stringify/parse، replacer/reviver، قالب‌بندی، خطاها و تعامل با API را بررسی می‌کنید.",
        ["JSON Numbers: عملیات JSON موردنظر را روی یک شیء یا متن JSON انجام دهید. در قالب مثال درس جاری تمرین می‌شود.", "JSON Numbers: به موردهای پشتیبانی‌نشده مانند undefined، توابع و BigInt در stringify دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء را به JSON تبدیل، قالب‌بندی و دوباره تجزیه کنید."],
        "const json = '{\"name\":\"Sara\",\"tags\":[\"js\",\"web\"],\"score\":95,\"active\":true,\"note\":null}';\nconsole.log(JSON.parse(json));\n// JavaScript lesson 794: JSON Numbers",
        "خروجی نمونه:\n{ name: 'Sara', tags: [ 'js', 'web' ], score: 95, active: true, note: null }\nنکته: خروجی مثال درس «JSON Numbers» را با مفهوم آن مقایسه کنید.",
        "متن JSON را همیشه در try/catch تجزیه و اعتبارسنجی کنید و از حلقه‌های ارجاعی در stringify جلوگیری کنید.",
        "javascript");

    add(795,
        "JSON Boolean Values",
        "این درس به موضوع «JSON Boolean Values» در بخش JSON می‌پردازد. نحو JSON، تبدیل با JSON.stringify/parse، replacer/reviver، قالب‌بندی، خطاها و تعامل با API را بررسی می‌کنید.",
        ["JSON Boolean Values: عملیات JSON موردنظر را روی یک شیء یا متن JSON انجام دهید. در قالب مثال درس جاری تمرین می‌شود.", "JSON Boolean Values: به موردهای پشتیبانی‌نشده مانند undefined، توابع و BigInt در stringify دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء را به JSON تبدیل، قالب‌بندی و دوباره تجزیه کنید."],
        "const json = '{\"name\":\"Sara\",\"tags\":[\"js\",\"web\"],\"score\":95,\"active\":true,\"note\":null}';\nconsole.log(JSON.parse(json));\n// JavaScript lesson 795: JSON Boolean Values",
        "خروجی نمونه:\n{ name: 'Sara', tags: [ 'js', 'web' ], score: 95, active: true, note: null }\nنکته: خروجی مثال درس «JSON Boolean Values» را با مفهوم آن مقایسه کنید.",
        "متن JSON را همیشه در try/catch تجزیه و اعتبارسنجی کنید و از حلقه‌های ارجاعی در stringify جلوگیری کنید.",
        "javascript");

    add(796,
        "JSON null",
        "این درس به موضوع «JSON null» در بخش JSON می‌پردازد. نحو JSON، تبدیل با JSON.stringify/parse، replacer/reviver، قالب‌بندی، خطاها و تعامل با API را بررسی می‌کنید.",
        ["JSON null: عملیات JSON موردنظر را روی یک شیء یا متن JSON انجام دهید. در قالب مثال درس جاری تمرین می‌شود.", "JSON null: به موردهای پشتیبانی‌نشده مانند undefined، توابع و BigInt در stringify دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء را به JSON تبدیل، قالب‌بندی و دوباره تجزیه کنید."],
        "const json = '{\"name\":\"Sara\",\"tags\":[\"js\",\"web\"],\"score\":95,\"active\":true,\"note\":null}';\nconsole.log(JSON.parse(json));\n// JavaScript lesson 796: JSON null",
        "خروجی نمونه:\n{ name: 'Sara', tags: [ 'js', 'web' ], score: 95, active: true, note: null }\nنکته: خروجی مثال درس «JSON null» را با مفهوم آن مقایسه کنید.",
        "متن JSON را همیشه در try/catch تجزیه و اعتبارسنجی کنید و از حلقه‌های ارجاعی در stringify جلوگیری کنید.",
        "javascript");

    add(797,
        "JSON.stringify()",
        "این درس به موضوع «JSON.stringify()» در بخش JSON می‌پردازد. نحو JSON، تبدیل با JSON.stringify/parse، replacer/reviver، قالب‌بندی، خطاها و تعامل با API را بررسی می‌کنید.",
        ["JSON.stringify(): عملیات JSON موردنظر را روی یک شیء یا متن JSON انجام دهید. در قالب مثال درس جاری تمرین می‌شود.", "JSON.stringify(): به موردهای پشتیبانی‌نشده مانند undefined، توابع و BigInt در stringify دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء را به JSON تبدیل، قالب‌بندی و دوباره تجزیه کنید."],
        "const user = { name: 'Sara', age: 22, tags: ['js'] };\nconsole.log(JSON.stringify(user));\nconsole.log(JSON.stringify(user, null, 2));\n// JavaScript lesson 797: JSON.stringify()",
        "خروجی نمونه:\n{\"name\":\"Sara\",\"age\":22,\"tags\":[\"js\"]}\n{\n  \"name\": \"Sara\",\n  \"age\": 22,\n  \"tags\": [\n    \"js\"\n  ]\n}\nنکته: خروجی مثال درس «JSON.stringify()» را با مفهوم آن مقایسه کنید.",
        "متن JSON را همیشه در try/catch تجزیه و اعتبارسنجی کنید و از حلقه‌های ارجاعی در stringify جلوگیری کنید.",
        "javascript");

    add(798,
        "JSON.parse()",
        "این درس به موضوع «JSON.parse()» در بخش JSON می‌پردازد. نحو JSON، تبدیل با JSON.stringify/parse، replacer/reviver، قالب‌بندی، خطاها و تعامل با API را بررسی می‌کنید.",
        ["JSON.parse(): عملیات JSON موردنظر را روی یک شیء یا متن JSON انجام دهید. در قالب مثال درس جاری تمرین می‌شود.", "JSON.parse(): به موردهای پشتیبانی‌نشده مانند undefined، توابع و BigInt در stringify دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء را به JSON تبدیل، قالب‌بندی و دوباره تجزیه کنید."],
        "const parsed = JSON.parse('{\"a\":1,\"b\":[true,null]}');\nconsole.log(parsed.a, parsed.b);\n// JavaScript lesson 798: JSON.parse()",
        "خروجی نمونه:\n1 [ true, null ]\nنکته: خروجی مثال درس «JSON.parse()» را با مفهوم آن مقایسه کنید.",
        "متن JSON را همیشه در try/catch تجزیه و اعتبارسنجی کنید و از حلقه‌های ارجاعی در stringify جلوگیری کنید.",
        "javascript");

    add(799,
        "JSON Serialization",
        "این درس به موضوع «JSON Serialization» در بخش JSON می‌پردازد. نحو JSON، تبدیل با JSON.stringify/parse، replacer/reviver، قالب‌بندی، خطاها و تعامل با API را بررسی می‌کنید.",
        ["JSON Serialization: عملیات JSON موردنظر را روی یک شیء یا متن JSON انجام دهید. در قالب مثال درس جاری تمرین می‌شود.", "JSON Serialization: به موردهای پشتیبانی‌نشده مانند undefined، توابع و BigInt در stringify دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء را به JSON تبدیل، قالب‌بندی و دوباره تجزیه کنید."],
        "const data = { id: 1, title: 'JS', done: false };\nconst serialized = JSON.stringify(data);\nconsole.log(serialized);\nconsole.log(typeof serialized);\n// JavaScript lesson 799: JSON Serialization",
        "خروجی نمونه:\n{\"id\":1,\"title\":\"JS\",\"done\":false}\nstring\nنکته: خروجی مثال درس «JSON Serialization» را با مفهوم آن مقایسه کنید.",
        "متن JSON را همیشه در try/catch تجزیه و اعتبارسنجی کنید و از حلقه‌های ارجاعی در stringify جلوگیری کنید.",
        "javascript");

    add(800,
        "JSON Deserialization",
        "این درس به موضوع «JSON Deserialization» در بخش JSON می‌پردازد. نحو JSON، تبدیل با JSON.stringify/parse، replacer/reviver، قالب‌بندی، خطاها و تعامل با API را بررسی می‌کنید.",
        ["JSON Deserialization: عملیات JSON موردنظر را روی یک شیء یا متن JSON انجام دهید. در قالب مثال درس جاری تمرین می‌شود.", "JSON Deserialization: به موردهای پشتیبانی‌نشده مانند undefined، توابع و BigInt در stringify دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء را به JSON تبدیل، قالب‌بندی و دوباره تجزیه کنید."],
        "const text = '{\"id\":1,\"title\":\"JS\",\"done\":false}';\nconst value = JSON.parse(text);\nconsole.log(value.title, value.done);\n// JavaScript lesson 800: JSON Deserialization",
        "خروجی نمونه:\nJS false\nنکته: خروجی مثال درس «JSON Deserialization» را با مفهوم آن مقایسه کنید.",
        "متن JSON را همیشه در try/catch تجزیه و اعتبارسنجی کنید و از حلقه‌های ارجاعی در stringify جلوگیری کنید.",
        "javascript");

    add(801,
        "JSON Replacer Function",
        "این درس به موضوع «JSON Replacer Function» در بخش JSON می‌پردازد. نحو JSON، تبدیل با JSON.stringify/parse، replacer/reviver، قالب‌بندی، خطاها و تعامل با API را بررسی می‌کنید.",
        ["JSON Replacer Function: عملیات JSON موردنظر را روی یک شیء یا متن JSON انجام دهید. در قالب مثال درس جاری تمرین می‌شود.", "JSON Replacer Function: به موردهای پشتیبانی‌نشده مانند undefined، توابع و BigInt در stringify دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء را به JSON تبدیل، قالب‌بندی و دوباره تجزیه کنید."],
        "const user = { name: 'Sara', password: 'secret', age: 22 };\nconst json = JSON.stringify(user, (key, value) => key === 'password' ? undefined : value);\nconsole.log(json);\n// JavaScript lesson 801: JSON Replacer Function",
        "خروجی نمونه:\n{\"name\":\"Sara\",\"age\":22}\nنکته: خروجی مثال درس «JSON Replacer Function» را با مفهوم آن مقایسه کنید.",
        "متن JSON را همیشه در try/catch تجزیه و اعتبارسنجی کنید و از حلقه‌های ارجاعی در stringify جلوگیری کنید.",
        "javascript");

    add(802,
        "JSON Reviver Function",
        "این درس به موضوع «JSON Reviver Function» در بخش JSON می‌پردازد. نحو JSON، تبدیل با JSON.stringify/parse، replacer/reviver، قالب‌بندی، خطاها و تعامل با API را بررسی می‌کنید.",
        ["JSON Reviver Function: عملیات JSON موردنظر را روی یک شیء یا متن JSON انجام دهید. در قالب مثال درس جاری تمرین می‌شود.", "JSON Reviver Function: به موردهای پشتیبانی‌نشده مانند undefined، توابع و BigInt در stringify دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء را به JSON تبدیل، قالب‌بندی و دوباره تجزیه کنید."],
        "const json = '{\"date\":\"2026-03-15\",\"name\":\"Sara\"}';\nconst data = JSON.parse(json, (key, value) => key === 'date' ? new Date(value) : value);\nconsole.log(data.date.getUTCFullYear());\n// JavaScript lesson 802: JSON Reviver Function",
        "خروجی نمونه:\n2026\nنکته: خروجی مثال درس «JSON Reviver Function» را با مفهوم آن مقایسه کنید.",
        "متن JSON را همیشه در try/catch تجزیه و اعتبارسنجی کنید و از حلقه‌های ارجاعی در stringify جلوگیری کنید.",
        "javascript");

    add(803,
        "JSON Formatting",
        "این درس به موضوع «JSON Formatting» در بخش JSON می‌پردازد. نحو JSON، تبدیل با JSON.stringify/parse، replacer/reviver، قالب‌بندی، خطاها و تعامل با API را بررسی می‌کنید.",
        ["JSON Formatting: عملیات JSON موردنظر را روی یک شیء یا متن JSON انجام دهید. در قالب مثال درس جاری تمرین می‌شود.", "JSON Formatting: به موردهای پشتیبانی‌نشده مانند undefined، توابع و BigInt در stringify دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء را به JSON تبدیل، قالب‌بندی و دوباره تجزیه کنید."],
        "const data = { name: 'Sara', skills: ['JS', 'HTML'] };\nconsole.log(JSON.stringify(data, null, 2));\n// JavaScript lesson 803: JSON Formatting",
        "خروجی نمونه:\n{\n  \"name\": \"Sara\",\n  \"skills\": [\n    \"JS\",\n    \"HTML\"\n  ]\n}\nنکته: خروجی مثال درس «JSON Formatting» را با مفهوم آن مقایسه کنید.",
        "متن JSON را همیشه در try/catch تجزیه و اعتبارسنجی کنید و از حلقه‌های ارجاعی در stringify جلوگیری کنید.",
        "javascript");

    add(804,
        "JSON Validation",
        "این درس به موضوع «JSON Validation» در بخش JSON می‌پردازد. نحو JSON، تبدیل با JSON.stringify/parse، replacer/reviver، قالب‌بندی، خطاها و تعامل با API را بررسی می‌کنید.",
        ["JSON Validation: عملیات JSON موردنظر را روی یک شیء یا متن JSON انجام دهید. در قالب مثال درس جاری تمرین می‌شود.", "JSON Validation: به موردهای پشتیبانی‌نشده مانند undefined، توابع و BigInt در stringify دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء را به JSON تبدیل، قالب‌بندی و دوباره تجزیه کنید."],
        "function isValidJson(text) {\n  try { JSON.parse(text); return true; }\n  catch { return false; }\n}\nconsole.log(isValidJson('{\"ok\":true}'));\nconsole.log(isValidJson('{bad}'));\n// JavaScript lesson 804: JSON Validation",
        "خروجی نمونه:\ntrue\nfalse\nنکته: خروجی مثال درس «JSON Validation» را با مفهوم آن مقایسه کنید.",
        "متن JSON را همیشه در try/catch تجزیه و اعتبارسنجی کنید و از حلقه‌های ارجاعی در stringify جلوگیری کنید.",
        "javascript");

    add(805,
        "JSON Schema Concepts",
        "این درس به موضوع «JSON Schema Concepts» در بخش JSON می‌پردازد. نحو JSON، تبدیل با JSON.stringify/parse، replacer/reviver، قالب‌بندی، خطاها و تعامل با API را بررسی می‌کنید.",
        ["JSON Schema Concepts: عملیات JSON موردنظر را روی یک شیء یا متن JSON انجام دهید. در قالب مثال درس جاری تمرین می‌شود.", "JSON Schema Concepts: به موردهای پشتیبانی‌نشده مانند undefined، توابع و BigInt در stringify دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء را به JSON تبدیل، قالب‌بندی و دوباره تجزیه کنید."],
        "const schema = {\n  type: 'object',\n  required: ['name'],\n  properties: { name: { type: 'string' } }\n};\nconst data = { name: 'Sara' };\nconst valid = typeof data.name === 'string' && schema.required.every(k => k in data);\nconsole.log(valid);\n// JavaScript lesson 805: JSON Schema Concepts",
        "خروجی نمونه:\ntrue\nنکته: خروجی مثال درس «JSON Schema Concepts» را با مفهوم آن مقایسه کنید.",
        "متن JSON را همیشه در try/catch تجزیه و اعتبارسنجی کنید و از حلقه‌های ارجاعی در stringify جلوگیری کنید.",
        "javascript");

    add(806,
        "JSON and JavaScript Objects",
        "این درس به موضوع «JSON and JavaScript Objects» در بخش JSON می‌پردازد. نحو JSON، تبدیل با JSON.stringify/parse، replacer/reviver، قالب‌بندی، خطاها و تعامل با API را بررسی می‌کنید.",
        ["JSON and JavaScript Objects: عملیات JSON موردنظر را روی یک شیء یا متن JSON انجام دهید. در قالب مثال درس جاری تمرین می‌شود.", "JSON and JavaScript Objects: به موردهای پشتیبانی‌نشده مانند undefined، توابع و BigInt در stringify دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء را به JSON تبدیل، قالب‌بندی و دوباره تجزیه کنید."],
        "const obj = { name: 'Sara', active: true };\nconst roundTrip = JSON.parse(JSON.stringify(obj));\nconsole.log(roundTrip);\nconsole.log(obj === roundTrip);\n// JavaScript lesson 806: JSON and JavaScript Objects",
        "خروجی نمونه:\n{ name: 'Sara', active: true }\nfalse\nنکته: خروجی مثال درس «JSON and JavaScript Objects» را با مفهوم آن مقایسه کنید.",
        "متن JSON را همیشه در try/catch تجزیه و اعتبارسنجی کنید و از حلقه‌های ارجاعی در stringify جلوگیری کنید.",
        "javascript");

    add(807,
        "JSON Limitations",
        "این درس به موضوع «JSON Limitations» در بخش JSON می‌پردازد. نحو JSON، تبدیل با JSON.stringify/parse، replacer/reviver، قالب‌بندی، خطاها و تعامل با API را بررسی می‌کنید.",
        ["JSON Limitations: عملیات JSON موردنظر را روی یک شیء یا متن JSON انجام دهید. در قالب مثال درس جاری تمرین می‌شود.", "JSON Limitations: به موردهای پشتیبانی‌نشده مانند undefined، توابع و BigInt در stringify دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء را به JSON تبدیل، قالب‌بندی و دوباره تجزیه کنید."],
        "const data = { fn: () => {}, value: undefined, big: 10n };\nconst json = JSON.stringify(data, (key, value) => typeof value === 'bigint' ? value.toString() : value);\nconsole.log(json);\n// JavaScript lesson 807: JSON Limitations",
        "خروجی نمونه:\n{\"big\":\"10\"}\nنکته: توابع، undefined و BigInt به‌طور مستقیم در JSON ذخیره نمی‌شوند.",
        "متن JSON را همیشه در try/catch تجزیه و اعتبارسنجی کنید و از حلقه‌های ارجاعی در stringify جلوگیری کنید.",
        "javascript");

    add(808,
        "Handling JSON Errors",
        "این درس به موضوع «Handling JSON Errors» در بخش JSON می‌پردازد. نحو JSON، تبدیل با JSON.stringify/parse، replacer/reviver، قالب‌بندی، خطاها و تعامل با API را بررسی می‌کنید.",
        ["Handling JSON Errors: عملیات JSON موردنظر را روی یک شیء یا متن JSON انجام دهید. در قالب مثال درس جاری تمرین می‌شود.", "Handling JSON Errors: به موردهای پشتیبانی‌نشده مانند undefined، توابع و BigInt در stringify دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء را به JSON تبدیل، قالب‌بندی و دوباره تجزیه کنید."],
        "try {\n  JSON.parse('{\"name\": }');\n} catch (error) {\n  console.log(error.name);\n  console.log('Invalid JSON input');\n}\n// JavaScript lesson 808: Handling JSON Errors",
        "خروجی نمونه:\nSyntaxError\nInvalid JSON input\nنکته: خروجی مثال درس «Handling JSON Errors» را با مفهوم آن مقایسه کنید.",
        "متن JSON را همیشه در try/catch تجزیه و اعتبارسنجی کنید و از حلقه‌های ارجاعی در stringify جلوگیری کنید.",
        "javascript");

    add(809,
        "Working with JSON APIs",
        "این درس به موضوع «Working with JSON APIs» در بخش JSON می‌پردازد. نحو JSON، تبدیل با JSON.stringify/parse، replacer/reviver، قالب‌بندی، خطاها و تعامل با API را بررسی می‌کنید.",
        ["Working with JSON APIs: عملیات JSON موردنظر را روی یک شیء یا متن JSON انجام دهید. در قالب مثال درس جاری تمرین می‌شود.", "Working with JSON APIs: به موردهای پشتیبانی‌نشده مانند undefined، توابع و BigInt در stringify دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء را به JSON تبدیل، قالب‌بندی و دوباره تجزیه کنید."],
        "async function fetchUser() {\n  const response = await fetch('/api/user');\n  if (!response.ok) throw new Error('HTTP ' + response.status);\n  return response.json();\n}\nconsole.log(typeof fetchUser);\n// JavaScript lesson 809: Working with JSON APIs",
        "خروجی نمونه:\nfunction\nنکته: خروجی مثال درس «Working with JSON APIs» را با مفهوم آن مقایسه کنید.",
        "متن JSON را همیشه در try/catch تجزیه و اعتبارسنجی کنید و از حلقه‌های ارجاعی در stringify جلوگیری کنید.",
        "javascript");

})();
