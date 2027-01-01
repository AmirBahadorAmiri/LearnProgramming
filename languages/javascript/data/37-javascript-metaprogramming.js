(function () {
    const add = jsGroup("37. JavaScript Metaprogramming");

    add(1293,
        "Introduction to Metaprogramming",
        "این درس به موضوع «Introduction to Metaprogramming» در بخش فرابرنامه‌نویسی می‌پردازد. Reflect، Proxy و Symbolها شامل تله‌های get/set/apply/construct و Symbolهای شناخته‌شده را یاد می‌گیرید.",
        ["Introduction to Metaprogramming: قابلیت فرابرنامه‌نویسی موردنظر را روی یک شیء یا کلاس نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Introduction to Metaprogramming: به قانون‌های invariants در Proxy traps و رفتار Symbolها توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک Proxy برای لاگ دسترسی به خصوصیات بسازید و Reflect را صدا بزنید."],
        "const obj = { a: 1 };\nconsole.log(Reflect.has(obj, 'a'));\nconsole.log(Reflect.ownKeys(obj));\n// JavaScript lesson 1293: Introduction to Metaprogramming",
        "خروجی نمونه:\ntrue [ 'a' ]\nنکته: خروجی مثال درس «Introduction to Metaprogramming» را با مفهوم آن مقایسه کنید.",
        "از Proxy فقط در صورت نیاز واقعی استفاده کنید چون می‌تواند خوانایی و کارایی را کاهش دهد.",
        "javascript");

    add(1294,
        "Reflection",
        "این درس به موضوع «Reflection» در بخش فرابرنامه‌نویسی می‌پردازد. Reflect، Proxy و Symbolها شامل تله‌های get/set/apply/construct و Symbolهای شناخته‌شده را یاد می‌گیرید.",
        ["Reflection: قابلیت فرابرنامه‌نویسی موردنظر را روی یک شیء یا کلاس نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Reflection: به قانون‌های invariants در Proxy traps و رفتار Symbolها توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک Proxy برای لاگ دسترسی به خصوصیات بسازید و Reflect را صدا بزنید."],
        "const obj = { a: 1 };\nconsole.log(Reflect.has(obj, 'a'));\nconsole.log(Reflect.ownKeys(obj));\n// JavaScript lesson 1294: Reflection",
        "خروجی نمونه:\ntrue [ 'a' ]\nنکته: خروجی مثال درس «Reflection» را با مفهوم آن مقایسه کنید.",
        "از Proxy فقط در صورت نیاز واقعی استفاده کنید چون می‌تواند خوانایی و کارایی را کاهش دهد.",
        "javascript");

    add(1295,
        "Reflect Object",
        "این درس به موضوع «Reflect Object» در بخش فرابرنامه‌نویسی می‌پردازد. Reflect، Proxy و Symbolها شامل تله‌های get/set/apply/construct و Symbolهای شناخته‌شده را یاد می‌گیرید.",
        ["Reflect Object: قابلیت فرابرنامه‌نویسی موردنظر را روی یک شیء یا کلاس نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Reflect Object: به قانون‌های invariants در Proxy traps و رفتار Symbolها توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک Proxy برای لاگ دسترسی به خصوصیات بسازید و Reflect را صدا بزنید."],
        "const obj = { a: 1, b: 2 };\nconsole.log(Reflect.has(obj, 'a'));\nconsole.log(Reflect.get(obj, 'b'));\nconsole.log(Reflect.ownKeys(obj));\n// JavaScript lesson 1295: Reflect Object",
        "خروجی نمونه:\ntrue\n2\n[ 'a', 'b' ]\nنکته: خروجی مثال درس «Reflect Object» را با مفهوم آن مقایسه کنید.",
        "از Proxy فقط در صورت نیاز واقعی استفاده کنید چون می‌تواند خوانایی و کارایی را کاهش دهد.",
        "javascript");

    add(1296,
        "Reflect.apply()",
        "این درس به موضوع «Reflect.apply()» در بخش فرابرنامه‌نویسی می‌پردازد. Reflect، Proxy و Symbolها شامل تله‌های get/set/apply/construct و Symbolهای شناخته‌شده را یاد می‌گیرید.",
        ["Reflect.apply(): قابلیت فرابرنامه‌نویسی موردنظر را روی یک شیء یا کلاس نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Reflect.apply(): به قانون‌های invariants در Proxy traps و رفتار Symbolها توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک Proxy برای لاگ دسترسی به خصوصیات بسازید و Reflect را صدا بزنید."],
        "function sum(a, b) { return a + b; }\nconsole.log(Reflect.apply(sum, null, [3, 4]));\n// JavaScript lesson 1296: Reflect.apply()",
        "خروجی نمونه:\n7\nنکته: خروجی مثال درس «Reflect.apply()» را با مفهوم آن مقایسه کنید.",
        "از Proxy فقط در صورت نیاز واقعی استفاده کنید چون می‌تواند خوانایی و کارایی را کاهش دهد.",
        "javascript");

    add(1297,
        "Reflect.construct()",
        "این درس به موضوع «Reflect.construct()» در بخش فرابرنامه‌نویسی می‌پردازد. Reflect، Proxy و Symbolها شامل تله‌های get/set/apply/construct و Symbolهای شناخته‌شده را یاد می‌گیرید.",
        ["Reflect.construct(): قابلیت فرابرنامه‌نویسی موردنظر را روی یک شیء یا کلاس نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Reflect.construct(): به قانون‌های invariants در Proxy traps و رفتار Symbolها توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک Proxy برای لاگ دسترسی به خصوصیات بسازید و Reflect را صدا بزنید."],
        "class Point {\n  constructor(x, y) { this.x = x; this.y = y; }\n}\nconst point = Reflect.construct(Point, [2, 3]);\nconsole.log(point);\n// JavaScript lesson 1297: Reflect.construct()",
        "خروجی نمونه:\nPoint { x: 2, y: 3 }\nنکته: خروجی مثال درس «Reflect.construct()» را با مفهوم آن مقایسه کنید.",
        "از Proxy فقط در صورت نیاز واقعی استفاده کنید چون می‌تواند خوانایی و کارایی را کاهش دهد.",
        "javascript");

    add(1298,
        "Reflect.defineProperty()",
        "این درس به موضوع «Reflect.defineProperty()» در بخش فرابرنامه‌نویسی می‌پردازد. Reflect، Proxy و Symbolها شامل تله‌های get/set/apply/construct و Symbolهای شناخته‌شده را یاد می‌گیرید.",
        ["Reflect.defineProperty(): قابلیت فرابرنامه‌نویسی موردنظر را روی یک شیء یا کلاس نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Reflect.defineProperty(): به قانون‌های invariants در Proxy traps و رفتار Symbolها توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک Proxy برای لاگ دسترسی به خصوصیات بسازید و Reflect را صدا بزنید."],
        "const obj = {};\nReflect.defineProperty(obj, 'x', { value: 10, enumerable: true });\nconsole.log(obj.x);\n// JavaScript lesson 1298: Reflect.defineProperty()",
        "خروجی نمونه:\n10\nنکته: خروجی مثال درس «Reflect.defineProperty()» را با مفهوم آن مقایسه کنید.",
        "از Proxy فقط در صورت نیاز واقعی استفاده کنید چون می‌تواند خوانایی و کارایی را کاهش دهد.",
        "javascript");

    add(1299,
        "Reflect.deleteProperty()",
        "این درس به موضوع «Reflect.deleteProperty()» در بخش فرابرنامه‌نویسی می‌پردازد. Reflect، Proxy و Symbolها شامل تله‌های get/set/apply/construct و Symbolهای شناخته‌شده را یاد می‌گیرید.",
        ["Reflect.deleteProperty(): قابلیت فرابرنامه‌نویسی موردنظر را روی یک شیء یا کلاس نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Reflect.deleteProperty(): به قانون‌های invariants در Proxy traps و رفتار Symbolها توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک Proxy برای لاگ دسترسی به خصوصیات بسازید و Reflect را صدا بزنید."],
        "const obj = { temp: 1 };\nconsole.log(Reflect.deleteProperty(obj, 'temp'));\nconsole.log('temp' in obj);\n// JavaScript lesson 1299: Reflect.deleteProperty()",
        "خروجی نمونه:\ntrue\nfalse\nنکته: خروجی مثال درس «Reflect.deleteProperty()» را با مفهوم آن مقایسه کنید.",
        "از Proxy فقط در صورت نیاز واقعی استفاده کنید چون می‌تواند خوانایی و کارایی را کاهش دهد.",
        "javascript");

    add(1300,
        "Reflect.get()",
        "این درس به موضوع «Reflect.get()» در بخش فرابرنامه‌نویسی می‌پردازد. Reflect، Proxy و Symbolها شامل تله‌های get/set/apply/construct و Symbolهای شناخته‌شده را یاد می‌گیرید.",
        ["Reflect.get(): قابلیت فرابرنامه‌نویسی موردنظر را روی یک شیء یا کلاس نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Reflect.get(): به قانون‌های invariants در Proxy traps و رفتار Symbolها توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک Proxy برای لاگ دسترسی به خصوصیات بسازید و Reflect را صدا بزنید."],
        "const obj = { name: 'Sara' };\nconsole.log(Reflect.get(obj, 'name'));\n// JavaScript lesson 1300: Reflect.get()",
        "خروجی نمونه:\nSara\nنکته: خروجی مثال درس «Reflect.get()» را با مفهوم آن مقایسه کنید.",
        "از Proxy فقط در صورت نیاز واقعی استفاده کنید چون می‌تواند خوانایی و کارایی را کاهش دهد.",
        "javascript");

    add(1301,
        "Reflect.set()",
        "این درس به موضوع «Reflect.set()» در بخش فرابرنامه‌نویسی می‌پردازد. Reflect، Proxy و Symbolها شامل تله‌های get/set/apply/construct و Symbolهای شناخته‌شده را یاد می‌گیرید.",
        ["Reflect.set(): قابلیت فرابرنامه‌نویسی موردنظر را روی یک شیء یا کلاس نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Reflect.set(): به قانون‌های invariants در Proxy traps و رفتار Symbolها توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک Proxy برای لاگ دسترسی به خصوصیات بسازید و Reflect را صدا بزنید."],
        "const obj = {};\nconsole.log(Reflect.set(obj, 'count', 5));\nconsole.log(obj.count);\n// JavaScript lesson 1301: Reflect.set()",
        "خروجی نمونه:\ntrue\n5\nنکته: خروجی مثال درس «Reflect.set()» را با مفهوم آن مقایسه کنید.",
        "از Proxy فقط در صورت نیاز واقعی استفاده کنید چون می‌تواند خوانایی و کارایی را کاهش دهد.",
        "javascript");

    add(1302,
        "Reflect.has()",
        "این درس به موضوع «Reflect.has()» در بخش فرابرنامه‌نویسی می‌پردازد. Reflect، Proxy و Symbolها شامل تله‌های get/set/apply/construct و Symbolهای شناخته‌شده را یاد می‌گیرید.",
        ["Reflect.has(): قابلیت فرابرنامه‌نویسی موردنظر را روی یک شیء یا کلاس نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Reflect.has(): به قانون‌های invariants در Proxy traps و رفتار Symbolها توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک Proxy برای لاگ دسترسی به خصوصیات بسازید و Reflect را صدا بزنید."],
        "const obj = { a: 1 };\nconsole.log(Reflect.has(obj, 'a'), Reflect.has(obj, 'b'));\n// JavaScript lesson 1302: Reflect.has()",
        "خروجی نمونه:\ntrue false\nنکته: خروجی مثال درس «Reflect.has()» را با مفهوم آن مقایسه کنید.",
        "از Proxy فقط در صورت نیاز واقعی استفاده کنید چون می‌تواند خوانایی و کارایی را کاهش دهد.",
        "javascript");

    add(1303,
        "Reflect.ownKeys()",
        "این درس به موضوع «Reflect.ownKeys()» در بخش فرابرنامه‌نویسی می‌پردازد. Reflect، Proxy و Symbolها شامل تله‌های get/set/apply/construct و Symbolهای شناخته‌شده را یاد می‌گیرید.",
        ["Reflect.ownKeys(): قابلیت فرابرنامه‌نویسی موردنظر را روی یک شیء یا کلاس نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Reflect.ownKeys(): به قانون‌های invariants در Proxy traps و رفتار Symbolها توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک Proxy برای لاگ دسترسی به خصوصیات بسازید و Reflect را صدا بزنید."],
        "const obj = { a: 1, b: 2 };\nconsole.log(Reflect.ownKeys(obj));\n// JavaScript lesson 1303: Reflect.ownKeys()",
        "خروجی نمونه:\n[ 'a', 'b' ]\nنکته: خروجی مثال درس «Reflect.ownKeys()» را با مفهوم آن مقایسه کنید.",
        "از Proxy فقط در صورت نیاز واقعی استفاده کنید چون می‌تواند خوانایی و کارایی را کاهش دهد.",
        "javascript");

    add(1304,
        "Reflect.getPrototypeOf()",
        "این درس به موضوع «Reflect.getPrototypeOf()» در بخش فرابرنامه‌نویسی می‌پردازد. Reflect، Proxy و Symbolها شامل تله‌های get/set/apply/construct و Symbolهای شناخته‌شده را یاد می‌گیرید.",
        ["Reflect.getPrototypeOf(): قابلیت فرابرنامه‌نویسی موردنظر را روی یک شیء یا کلاس نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Reflect.getPrototypeOf(): به قانون‌های invariants در Proxy traps و رفتار Symbolها توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک Proxy برای لاگ دسترسی به خصوصیات بسازید و Reflect را صدا بزنید."],
        "const obj = { name: 'Sara' };\nconsole.log(Reflect.get(obj, 'name'));\n// JavaScript lesson 1304: Reflect.getPrototypeOf()",
        "خروجی نمونه:\nSara\nنکته: خروجی مثال درس «Reflect.getPrototypeOf()» را با مفهوم آن مقایسه کنید.",
        "از Proxy فقط در صورت نیاز واقعی استفاده کنید چون می‌تواند خوانایی و کارایی را کاهش دهد.",
        "javascript");

    add(1305,
        "Reflect.setPrototypeOf()",
        "این درس به موضوع «Reflect.setPrototypeOf()» در بخش فرابرنامه‌نویسی می‌پردازد. Reflect، Proxy و Symbolها شامل تله‌های get/set/apply/construct و Symbolهای شناخته‌شده را یاد می‌گیرید.",
        ["Reflect.setPrototypeOf(): قابلیت فرابرنامه‌نویسی موردنظر را روی یک شیء یا کلاس نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Reflect.setPrototypeOf(): به قانون‌های invariants در Proxy traps و رفتار Symbolها توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک Proxy برای لاگ دسترسی به خصوصیات بسازید و Reflect را صدا بزنید."],
        "const obj = {};\nconsole.log(Reflect.set(obj, 'count', 5));\nconsole.log(obj.count);\n// JavaScript lesson 1305: Reflect.setPrototypeOf()",
        "خروجی نمونه:\ntrue\n5\nنکته: خروجی مثال درس «Reflect.setPrototypeOf()» را با مفهوم آن مقایسه کنید.",
        "از Proxy فقط در صورت نیاز واقعی استفاده کنید چون می‌تواند خوانایی و کارایی را کاهش دهد.",
        "javascript");

    add(1306,
        "Proxy Object",
        "این درس به موضوع «Proxy Object» در بخش فرابرنامه‌نویسی می‌پردازد. Reflect، Proxy و Symbolها شامل تله‌های get/set/apply/construct و Symbolهای شناخته‌شده را یاد می‌گیرید.",
        ["Proxy Object: قابلیت فرابرنامه‌نویسی موردنظر را روی یک شیء یا کلاس نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Proxy Object: به قانون‌های invariants در Proxy traps و رفتار Symbolها توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک Proxy برای لاگ دسترسی به خصوصیات بسازید و Reflect را صدا بزنید."],
        "const target = { name: 'Sara' };\nconst proxy = new Proxy(target, {\n  get(obj, prop) {\n    console.log('Reading', prop);\n    return prop in obj ? obj[prop] : 'not found';\n  }\n});\nconsole.log(proxy.name);\nconsole.log(proxy.age);\n// JavaScript lesson 1306: Proxy Object",
        "خروجی نمونه:\nReading name\nSara\nReading age\nnot found\nنکته: خروجی مثال درس «Proxy Object» را با مفهوم آن مقایسه کنید.",
        "از Proxy فقط در صورت نیاز واقعی استفاده کنید چون می‌تواند خوانایی و کارایی را کاهش دهد.",
        "javascript");

    add(1307,
        "Proxy Constructor",
        "این درس به موضوع «Proxy Constructor» در بخش فرابرنامه‌نویسی می‌پردازد. Reflect، Proxy و Symbolها شامل تله‌های get/set/apply/construct و Symbolهای شناخته‌شده را یاد می‌گیرید.",
        ["Proxy Constructor: قابلیت فرابرنامه‌نویسی موردنظر را روی یک شیء یا کلاس نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Proxy Constructor: به قانون‌های invariants در Proxy traps و رفتار Symbolها توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک Proxy برای لاگ دسترسی به خصوصیات بسازید و Reflect را صدا بزنید."],
        "const target = { name: 'Sara' };\nconst proxy = new Proxy(target, {\n  get(obj, prop) {\n    console.log('Reading', prop);\n    return prop in obj ? obj[prop] : 'not found';\n  }\n});\nconsole.log(proxy.name);\nconsole.log(proxy.age);\n// JavaScript lesson 1307: Proxy Constructor",
        "خروجی نمونه:\nReading name\nSara\nReading age\nnot found\nنکته: خروجی مثال درس «Proxy Constructor» را با مفهوم آن مقایسه کنید.",
        "از Proxy فقط در صورت نیاز واقعی استفاده کنید چون می‌تواند خوانایی و کارایی را کاهش دهد.",
        "javascript");

    add(1308,
        "Proxy Traps",
        "این درس به موضوع «Proxy Traps» در بخش فرابرنامه‌نویسی می‌پردازد. Reflect، Proxy و Symbolها شامل تله‌های get/set/apply/construct و Symbolهای شناخته‌شده را یاد می‌گیرید.",
        ["Proxy Traps: قابلیت فرابرنامه‌نویسی موردنظر را روی یک شیء یا کلاس نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Proxy Traps: به قانون‌های invariants در Proxy traps و رفتار Symbolها توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک Proxy برای لاگ دسترسی به خصوصیات بسازید و Reflect را صدا بزنید."],
        "const target = { name: 'Sara' };\nconst proxy = new Proxy(target, {\n  get(obj, prop) {\n    console.log('Reading', prop);\n    return prop in obj ? obj[prop] : 'not found';\n  }\n});\nconsole.log(proxy.name);\nconsole.log(proxy.age);\n// JavaScript lesson 1308: Proxy Traps",
        "خروجی نمونه:\nReading name\nSara\nReading age\nnot found\nنکته: خروجی مثال درس «Proxy Traps» را با مفهوم آن مقایسه کنید.",
        "از Proxy فقط در صورت نیاز واقعی استفاده کنید چون می‌تواند خوانایی و کارایی را کاهش دهد.",
        "javascript");

    add(1309,
        "get Trap",
        "این درس به موضوع «get Trap» در بخش فرابرنامه‌نویسی می‌پردازد. Reflect، Proxy و Symbolها شامل تله‌های get/set/apply/construct و Symbolهای شناخته‌شده را یاد می‌گیرید.",
        ["get Trap: قابلیت فرابرنامه‌نویسی موردنظر را روی یک شیء یا کلاس نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "get Trap: به قانون‌های invariants در Proxy traps و رفتار Symbolها توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک Proxy برای لاگ دسترسی به خصوصیات بسازید و Reflect را صدا بزنید."],
        "const user = new Proxy({ name: 'Sara' }, {\n  get(target, property, receiver) {\n    return Reflect.get(target, property, receiver) ?? 'default';\n  }\n});\nconsole.log(user.name, user.role);\n// JavaScript lesson 1309: get Trap",
        "خروجی نمونه:\nSara default\nنکته: خروجی مثال درس «get Trap» را با مفهوم آن مقایسه کنید.",
        "از Proxy فقط در صورت نیاز واقعی استفاده کنید چون می‌تواند خوانایی و کارایی را کاهش دهد.",
        "javascript");

    add(1310,
        "set Trap",
        "این درس به موضوع «set Trap» در بخش فرابرنامه‌نویسی می‌پردازد. Reflect، Proxy و Symbolها شامل تله‌های get/set/apply/construct و Symbolهای شناخته‌شده را یاد می‌گیرید.",
        ["set Trap: قابلیت فرابرنامه‌نویسی موردنظر را روی یک شیء یا کلاس نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "set Trap: به قانون‌های invariants در Proxy traps و رفتار Symbolها توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک Proxy برای لاگ دسترسی به خصوصیات بسازید و Reflect را صدا بزنید."],
        "const user = new Proxy({ age: 0 }, {\n  set(target, prop, value) {\n    if (prop === 'age' && value < 0) throw new RangeError('age < 0');\n    target[prop] = value;\n    return true;\n  }\n});\nuser.age = 22;\nconsole.log(user.age);\ntry { user.age = -1; } catch (e) { console.log(e.name); }\n// JavaScript lesson 1310: set Trap",
        "خروجی نمونه:\n22\nRangeError\nنکته: خروجی مثال درس «set Trap» را با مفهوم آن مقایسه کنید.",
        "از Proxy فقط در صورت نیاز واقعی استفاده کنید چون می‌تواند خوانایی و کارایی را کاهش دهد.",
        "javascript");

    add(1311,
        "has Trap",
        "این درس به موضوع «has Trap» در بخش فرابرنامه‌نویسی می‌پردازد. Reflect، Proxy و Symbolها شامل تله‌های get/set/apply/construct و Symbolهای شناخته‌شده را یاد می‌گیرید.",
        ["has Trap: قابلیت فرابرنامه‌نویسی موردنظر را روی یک شیء یا کلاس نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "has Trap: به قانون‌های invariants در Proxy traps و رفتار Symbolها توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک Proxy برای لاگ دسترسی به خصوصیات بسازید و Reflect را صدا بزنید."],
        "const obj = new Proxy({ a: 1 }, {\n  has(target, key) { return key === 'secret' ? false : key in target; }\n});\nconsole.log('a' in obj, 'secret' in obj);\n// JavaScript lesson 1311: has Trap",
        "خروجی نمونه:\ntrue false\nنکته: خروجی مثال درس «has Trap» را با مفهوم آن مقایسه کنید.",
        "از Proxy فقط در صورت نیاز واقعی استفاده کنید چون می‌تواند خوانایی و کارایی را کاهش دهد.",
        "javascript");

    add(1312,
        "deleteProperty Trap",
        "این درس به موضوع «deleteProperty Trap» در بخش فرابرنامه‌نویسی می‌پردازد. Reflect، Proxy و Symbolها شامل تله‌های get/set/apply/construct و Symbolهای شناخته‌شده را یاد می‌گیرید.",
        ["deleteProperty Trap: قابلیت فرابرنامه‌نویسی موردنظر را روی یک شیء یا کلاس نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "deleteProperty Trap: به قانون‌های invariants در Proxy traps و رفتار Symbolها توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک Proxy برای لاگ دسترسی به خصوصیات بسازید و Reflect را صدا بزنید."],
        "const obj = new Proxy({ locked: true }, {\n  deleteProperty(target, prop) {\n    if (prop === 'locked') return false;\n    delete target[prop];\n    return true;\n  }\n});\ndelete obj.locked;\nconsole.log(obj.locked);\n// JavaScript lesson 1312: deleteProperty Trap",
        "خروجی نمونه:\ntrue\nنکته: خروجی مثال درس «deleteProperty Trap» را با مفهوم آن مقایسه کنید.",
        "از Proxy فقط در صورت نیاز واقعی استفاده کنید چون می‌تواند خوانایی و کارایی را کاهش دهد.",
        "javascript");

    add(1313,
        "apply Trap",
        "این درس به موضوع «apply Trap» در بخش فرابرنامه‌نویسی می‌پردازد. Reflect، Proxy و Symbolها شامل تله‌های get/set/apply/construct و Symbolهای شناخته‌شده را یاد می‌گیرید.",
        ["apply Trap: قابلیت فرابرنامه‌نویسی موردنظر را روی یک شیء یا کلاس نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "apply Trap: به قانون‌های invariants در Proxy traps و رفتار Symbolها توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک Proxy برای لاگ دسترسی به خصوصیات بسازید و Reflect را صدا بزنید."],
        "function sum(a, b) { return a + b; }\nconst proxy = new Proxy(sum, {\n  apply(target, thisArg, args) {\n    console.log('called with', args.length, 'args');\n    return Reflect.apply(target, thisArg, args);\n  }\n});\nconsole.log(proxy(3, 4));\n// JavaScript lesson 1313: apply Trap",
        "خروجی نمونه:\ncalled with 2 args\n7\nنکته: خروجی مثال درس «apply Trap» را با مفهوم آن مقایسه کنید.",
        "از Proxy فقط در صورت نیاز واقعی استفاده کنید چون می‌تواند خوانایی و کارایی را کاهش دهد.",
        "javascript");

    add(1314,
        "construct Trap",
        "این درس به موضوع «construct Trap» در بخش فرابرنامه‌نویسی می‌پردازد. Reflect، Proxy و Symbolها شامل تله‌های get/set/apply/construct و Symbolهای شناخته‌شده را یاد می‌گیرید.",
        ["construct Trap: قابلیت فرابرنامه‌نویسی موردنظر را روی یک شیء یا کلاس نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "construct Trap: به قانون‌های invariants در Proxy traps و رفتار Symbolها توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک Proxy برای لاگ دسترسی به خصوصیات بسازید و Reflect را صدا بزنید."],
        "class User { constructor(name) { this.name = name; } }\nconst ProxyUser = new Proxy(User, {\n  construct(target, args) {\n    return new target(args[0].toUpperCase());\n  }\n});\nconsole.log(new ProxyUser('sara').name);\n// JavaScript lesson 1314: construct Trap",
        "خروجی نمونه:\nSARA\nنکته: خروجی مثال درس «construct Trap» را با مفهوم آن مقایسه کنید.",
        "از Proxy فقط در صورت نیاز واقعی استفاده کنید چون می‌تواند خوانایی و کارایی را کاهش دهد.",
        "javascript");

    add(1315,
        "ownKeys Trap",
        "این درس به موضوع «ownKeys Trap» در بخش فرابرنامه‌نویسی می‌پردازد. Reflect، Proxy و Symbolها شامل تله‌های get/set/apply/construct و Symbolهای شناخته‌شده را یاد می‌گیرید.",
        ["ownKeys Trap: قابلیت فرابرنامه‌نویسی موردنظر را روی یک شیء یا کلاس نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "ownKeys Trap: به قانون‌های invariants در Proxy traps و رفتار Symbolها توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک Proxy برای لاگ دسترسی به خصوصیات بسازید و Reflect را صدا بزنید."],
        "const obj = new Proxy({ a: 1, b: 2 }, {\n  ownKeys(target) { return Reflect.ownKeys(target).filter(k => k !== 'b'); }\n});\nconsole.log(Object.keys(obj));\n// JavaScript lesson 1315: ownKeys Trap",
        "خروجی نمونه:\n[ 'a' ]\nنکته: خروجی مثال درس «ownKeys Trap» را با مفهوم آن مقایسه کنید.",
        "از Proxy فقط در صورت نیاز واقعی استفاده کنید چون می‌تواند خوانایی و کارایی را کاهش دهد.",
        "javascript");

    add(1316,
        "Property Descriptor Traps",
        "این درس به موضوع «Property Descriptor Traps» در بخش فرابرنامه‌نویسی می‌پردازد. Reflect، Proxy و Symbolها شامل تله‌های get/set/apply/construct و Symbolهای شناخته‌شده را یاد می‌گیرید.",
        ["Property Descriptor Traps: قابلیت فرابرنامه‌نویسی موردنظر را روی یک شیء یا کلاس نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Property Descriptor Traps: به قانون‌های invariants در Proxy traps و رفتار Symbolها توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک Proxy برای لاگ دسترسی به خصوصیات بسازید و Reflect را صدا بزنید."],
        "const obj = new Proxy({}, {\n  defineProperty(target, prop, descriptor) {\n    console.log('defining', prop);\n    return Reflect.defineProperty(target, prop, descriptor);\n  },\n  getOwnPropertyDescriptor(target, prop) {\n    return Reflect.getOwnPropertyDescriptor(target, prop);\n  }\n});\nObject.defineProperty(obj, 'x', { value: 1, enumerable: true });\nconsole.log(obj.x);\n// JavaScript lesson 1316: Property Descriptor Traps",
        "خروجی نمونه:\ndefining x\n1\nنکته: خروجی مثال درس «Property Descriptor Traps» را با مفهوم آن مقایسه کنید.",
        "از Proxy فقط در صورت نیاز واقعی استفاده کنید چون می‌تواند خوانایی و کارایی را کاهش دهد.",
        "javascript");

    add(1317,
        "Proxy Use Cases",
        "این درس به موضوع «Proxy Use Cases» در بخش فرابرنامه‌نویسی می‌پردازد. Reflect، Proxy و Symbolها شامل تله‌های get/set/apply/construct و Symbolهای شناخته‌شده را یاد می‌گیرید.",
        ["Proxy Use Cases: قابلیت فرابرنامه‌نویسی موردنظر را روی یک شیء یا کلاس نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Proxy Use Cases: به قانون‌های invariants در Proxy traps و رفتار Symbolها توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک Proxy برای لاگ دسترسی به خصوصیات بسازید و Reflect را صدا بزنید."],
        "const target = { name: 'Sara' };\nconst proxy = new Proxy(target, {\n  get(obj, prop) {\n    console.log('Reading', prop);\n    return prop in obj ? obj[prop] : 'not found';\n  }\n});\nconsole.log(proxy.name);\nconsole.log(proxy.age);\n// JavaScript lesson 1317: Proxy Use Cases",
        "خروجی نمونه:\nReading name\nSara\nReading age\nnot found\nنکته: خروجی مثال درس «Proxy Use Cases» را با مفهوم آن مقایسه کنید.",
        "از Proxy فقط در صورت نیاز واقعی استفاده کنید چون می‌تواند خوانایی و کارایی را کاهش دهد.",
        "javascript");

    add(1318,
        "Symbols",
        "این درس به موضوع «Symbols» در بخش فرابرنامه‌نویسی می‌پردازد. Reflect، Proxy و Symbolها شامل تله‌های get/set/apply/construct و Symbolهای شناخته‌شده را یاد می‌گیرید.",
        ["Symbols: قابلیت فرابرنامه‌نویسی موردنظر را روی یک شیء یا کلاس نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Symbols: به قانون‌های invariants در Proxy traps و رفتار Symbolها توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک Proxy برای لاگ دسترسی به خصوصیات بسازید و Reflect را صدا بزنید."],
        "const sym = Symbol('id');\nconst obj = { [sym]: 123 };\nconsole.log(obj[sym]);\nconsole.log(Object.keys(obj));\n// JavaScript lesson 1318: Symbols",
        "خروجی نمونه:\n123\n[]\nنکته: خروجی مثال درس «Symbols» را با مفهوم آن مقایسه کنید.",
        "از Proxy فقط در صورت نیاز واقعی استفاده کنید چون می‌تواند خوانایی و کارایی را کاهش دهد.",
        "javascript");

    add(1319,
        "Well-Known Symbols",
        "این درس به موضوع «Well-Known Symbols» در بخش فرابرنامه‌نویسی می‌پردازد. Reflect، Proxy و Symbolها شامل تله‌های get/set/apply/construct و Symbolهای شناخته‌شده را یاد می‌گیرید.",
        ["Well-Known Symbols: قابلیت فرابرنامه‌نویسی موردنظر را روی یک شیء یا کلاس نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Well-Known Symbols: به قانون‌های invariants در Proxy traps و رفتار Symbolها توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک Proxy برای لاگ دسترسی به خصوصیات بسازید و Reflect را صدا بزنید."],
        "const sym = Symbol('id');\nconst obj = { [sym]: 123 };\nconsole.log(obj[sym]);\nconsole.log(Object.keys(obj));\n// JavaScript lesson 1319: Well-Known Symbols",
        "خروجی نمونه:\n123\n[]\nنکته: خروجی مثال درس «Well-Known Symbols» را با مفهوم آن مقایسه کنید.",
        "از Proxy فقط در صورت نیاز واقعی استفاده کنید چون می‌تواند خوانایی و کارایی را کاهش دهد.",
        "javascript");

    add(1320,
        "Symbol.iterator",
        "این درس به موضوع «Symbol.iterator» در بخش فرابرنامه‌نویسی می‌پردازد. Reflect، Proxy و Symbolها شامل تله‌های get/set/apply/construct و Symbolهای شناخته‌شده را یاد می‌گیرید.",
        ["Symbol.iterator: قابلیت فرابرنامه‌نویسی موردنظر را روی یک شیء یا کلاس نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Symbol.iterator: به قانون‌های invariants در Proxy traps و رفتار Symbolها توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک Proxy برای لاگ دسترسی به خصوصیات بسازید و Reflect را صدا بزنید."],
        "const range = {\n  *[Symbol.iterator]() { yield 1; yield 2; }\n};\nconsole.log([...range]);\n// JavaScript lesson 1320: Symbol.iterator",
        "خروجی نمونه:\n[ 1, 2 ]\nنکته: خروجی مثال درس «Symbol.iterator» را با مفهوم آن مقایسه کنید.",
        "از Proxy فقط در صورت نیاز واقعی استفاده کنید چون می‌تواند خوانایی و کارایی را کاهش دهد.",
        "javascript");

    add(1321,
        "Symbol.toPrimitive",
        "این درس به موضوع «Symbol.toPrimitive» در بخش فرابرنامه‌نویسی می‌پردازد. Reflect، Proxy و Symbolها شامل تله‌های get/set/apply/construct و Symbolهای شناخته‌شده را یاد می‌گیرید.",
        ["Symbol.toPrimitive: قابلیت فرابرنامه‌نویسی موردنظر را روی یک شیء یا کلاس نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Symbol.toPrimitive: به قانون‌های invariants در Proxy traps و رفتار Symbolها توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک Proxy برای لاگ دسترسی به خصوصیات بسازید و Reflect را صدا بزنید."],
        "const obj = {\n  [Symbol.toPrimitive](hint) {\n    return hint === 'number' ? 42 : 'value';\n  }\n};\nconsole.log(Number(obj), String(obj));\n// JavaScript lesson 1321: Symbol.toPrimitive",
        "خروجی نمونه:\n42 value\nنکته: خروجی مثال درس «Symbol.toPrimitive» را با مفهوم آن مقایسه کنید.",
        "از Proxy فقط در صورت نیاز واقعی استفاده کنید چون می‌تواند خوانایی و کارایی را کاهش دهد.",
        "javascript");

    add(1322,
        "Symbol.toStringTag",
        "این درس به موضوع «Symbol.toStringTag» در بخش فرابرنامه‌نویسی می‌پردازد. Reflect، Proxy و Symbolها شامل تله‌های get/set/apply/construct و Symbolهای شناخته‌شده را یاد می‌گیرید.",
        ["Symbol.toStringTag: قابلیت فرابرنامه‌نویسی موردنظر را روی یک شیء یا کلاس نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Symbol.toStringTag: به قانون‌های invariants در Proxy traps و رفتار Symbolها توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک Proxy برای لاگ دسترسی به خصوصیات بسازید و Reflect را صدا بزنید."],
        "const queue = {\n  get [Symbol.toStringTag]() { return 'Queue'; }\n};\nconsole.log(Object.prototype.toString.call(queue));\n// JavaScript lesson 1322: Symbol.toStringTag",
        "خروجی نمونه:\n[object Queue]\nنکته: خروجی مثال درس «Symbol.toStringTag» را با مفهوم آن مقایسه کنید.",
        "از Proxy فقط در صورت نیاز واقعی استفاده کنید چون می‌تواند خوانایی و کارایی را کاهش دهد.",
        "javascript");

    add(1323,
        "Symbol.hasInstance",
        "این درس به موضوع «Symbol.hasInstance» در بخش فرابرنامه‌نویسی می‌پردازد. Reflect، Proxy و Symbolها شامل تله‌های get/set/apply/construct و Symbolهای شناخته‌شده را یاد می‌گیرید.",
        ["Symbol.hasInstance: قابلیت فرابرنامه‌نویسی موردنظر را روی یک شیء یا کلاس نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Symbol.hasInstance: به قانون‌های invariants در Proxy traps و رفتار Symbolها توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک Proxy برای لاگ دسترسی به خصوصیات بسازید و Reflect را صدا بزنید."],
        "class Even { static [Symbol.hasInstance](n) { return n % 2 === 0; } }\nconsole.log(4 instanceof Even, 3 instanceof Even);\n// JavaScript lesson 1323: Symbol.hasInstance",
        "خروجی نمونه:\ntrue false\nنکته: خروجی مثال درس «Symbol.hasInstance» را با مفهوم آن مقایسه کنید.",
        "از Proxy فقط در صورت نیاز واقعی استفاده کنید چون می‌تواند خوانایی و کارایی را کاهش دهد.",
        "javascript");

    add(1324,
        "Symbol.species",
        "این درس به موضوع «Symbol.species» در بخش فرابرنامه‌نویسی می‌پردازد. Reflect، Proxy و Symbolها شامل تله‌های get/set/apply/construct و Symbolهای شناخته‌شده را یاد می‌گیرید.",
        ["Symbol.species: قابلیت فرابرنامه‌نویسی موردنظر را روی یک شیء یا کلاس نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Symbol.species: به قانون‌های invariants در Proxy traps و رفتار Symbolها توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک Proxy برای لاگ دسترسی به خصوصیات بسازید و Reflect را صدا بزنید."],
        "class MyArray extends Array {\n  static get [Symbol.species]() { return Array; }\n}\nconst copy = new MyArray(1, 2).map(n => n * 2);\nconsole.log(copy instanceof MyArray);\n// JavaScript lesson 1324: Symbol.species",
        "خروجی نمونه:\nfalse\nنکته: خروجی مثال درس «Symbol.species» را با مفهوم آن مقایسه کنید.",
        "از Proxy فقط در صورت نیاز واقعی استفاده کنید چون می‌تواند خوانایی و کارایی را کاهش دهد.",
        "javascript");

    add(1325,
        "Symbol.for()",
        "این درس به موضوع «Symbol.for()» در بخش فرابرنامه‌نویسی می‌پردازد. Reflect، Proxy و Symbolها شامل تله‌های get/set/apply/construct و Symbolهای شناخته‌شده را یاد می‌گیرید.",
        ["Symbol.for(): قابلیت فرابرنامه‌نویسی موردنظر را روی یک شیء یا کلاس نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Symbol.for(): به قانون‌های invariants در Proxy traps و رفتار Symbolها توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک Proxy برای لاگ دسترسی به خصوصیات بسازید و Reflect را صدا بزنید."],
        "const a = Symbol.for('shared');\nconst b = Symbol.for('shared');\nconsole.log(a === b);\nconsole.log(Symbol.keyFor(a));\n// JavaScript lesson 1325: Symbol.for()",
        "خروجی نمونه:\ntrue\nshared\nنکته: خروجی مثال درس «Symbol.for()» را با مفهوم آن مقایسه کنید.",
        "از Proxy فقط در صورت نیاز واقعی استفاده کنید چون می‌تواند خوانایی و کارایی را کاهش دهد.",
        "javascript");

    add(1326,
        "Symbol.keyFor()",
        "این درس به موضوع «Symbol.keyFor()» در بخش فرابرنامه‌نویسی می‌پردازد. Reflect، Proxy و Symbolها شامل تله‌های get/set/apply/construct و Symbolهای شناخته‌شده را یاد می‌گیرید.",
        ["Symbol.keyFor(): قابلیت فرابرنامه‌نویسی موردنظر را روی یک شیء یا کلاس نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Symbol.keyFor(): به قانون‌های invariants در Proxy traps و رفتار Symbolها توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک Proxy برای لاگ دسترسی به خصوصیات بسازید و Reflect را صدا بزنید."],
        "const local = Symbol('local');\nconst global = Symbol.for('global');\nconsole.log(Symbol.keyFor(local));\nconsole.log(Symbol.keyFor(global));\n// JavaScript lesson 1326: Symbol.keyFor()",
        "خروجی نمونه:\nundefined\nglobal\nنکته: خروجی مثال درس «Symbol.keyFor()» را با مفهوم آن مقایسه کنید.",
        "از Proxy فقط در صورت نیاز واقعی استفاده کنید چون می‌تواند خوانایی و کارایی را کاهش دهد.",
        "javascript");

})();
