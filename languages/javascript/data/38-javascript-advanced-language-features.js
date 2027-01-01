(function () {
    const add = jsGroup("38. JavaScript Advanced Language Features");

    add(1327,
        "Tagged Template Literals",
        "این درس به موضوع «Tagged Template Literals» در بخش ویژگی‌های پیشرفته زبان می‌پردازد. قالب‌های برچسب‌دار، تکرار سفارشی، eval، توصیف‌گرها، مدیریت منابع using و برابری پیشرفته را می‌آموزید.",
        ["Tagged Template Literals: ویژگی پیشرفته موردنظر را در یک مثال کوچک و کنترل‌شده اجرا کنید. در قالب مثال درس جاری تمرین می‌شود.", "Tagged Template Literals: از eval و ایجاد تابع پویا فقط با ورودی مطمئن استفاده کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک قالب برچسب‌دار یا منبع قابل dispose بسازید."],
        "function tag(strings, ...values) {\n  console.log('strings:', strings);\n  console.log('values:', values);\n  return strings.raw.join('|');\n}\nconst name = 'Sara';\nconsole.log(tag`Hello ${name}\\nWelcome`);\n// JavaScript lesson 1327: Tagged Template Literals",
        "خروجی نمونه:\nstrings: [ 'Hello ', '\\nWelcome' ]\nvalues: [ 'Sara' ]\nHello |\\nWelcome\nنکته: خروجی مثال درس «Tagged Template Literals» را با مفهوم آن مقایسه کنید.",
        "امکانات پیشرفته را وقتی به کار ببرید که ساده‌تر از جایگزین‌ها باشد؛ امنیت و خوانایی را فدا نکنید.",
        "javascript");

    add(1328,
        "Template Literal Processing",
        "این درس به موضوع «Template Literal Processing» در بخش ویژگی‌های پیشرفته زبان می‌پردازد. قالب‌های برچسب‌دار، تکرار سفارشی، eval، توصیف‌گرها، مدیریت منابع using و برابری پیشرفته را می‌آموزید.",
        ["Template Literal Processing: ویژگی پیشرفته موردنظر را در یک مثال کوچک و کنترل‌شده اجرا کنید. در قالب مثال درس جاری تمرین می‌شود.", "Template Literal Processing: از eval و ایجاد تابع پویا فقط با ورودی مطمئن استفاده کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک قالب برچسب‌دار یا منبع قابل dispose بسازید."],
        "function tag(strings, ...values) {\n  console.log('strings:', strings);\n  console.log('values:', values);\n  return strings.raw.join('|');\n}\nconst name = 'Sara';\nconsole.log(tag`Hello ${name}\\nWelcome`);\n// JavaScript lesson 1328: Template Literal Processing",
        "خروجی نمونه:\nstrings: [ 'Hello ', '\\nWelcome' ]\nvalues: [ 'Sara' ]\nHello |\\nWelcome\nنکته: خروجی مثال درس «Template Literal Processing» را با مفهوم آن مقایسه کنید.",
        "امکانات پیشرفته را وقتی به کار ببرید که ساده‌تر از جایگزین‌ها باشد؛ امنیت و خوانایی را فدا نکنید.",
        "javascript");

    add(1329,
        "Custom Iteration",
        "این درس به موضوع «Custom Iteration» در بخش ویژگی‌های پیشرفته زبان می‌پردازد. قالب‌های برچسب‌دار، تکرار سفارشی، eval، توصیف‌گرها، مدیریت منابع using و برابری پیشرفته را می‌آموزید.",
        ["Custom Iteration: ویژگی پیشرفته موردنظر را در یک مثال کوچک و کنترل‌شده اجرا کنید. در قالب مثال درس جاری تمرین می‌شود.", "Custom Iteration: از eval و ایجاد تابع پویا فقط با ورودی مطمئن استفاده کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک قالب برچسب‌دار یا منبع قابل dispose بسازید."],
        "function* gen() { yield* [1, 2]; yield 3; }\nconst iterable = { [Symbol.iterator]: gen };\nconsole.log([...iterable]);\n// JavaScript lesson 1329: Custom Iteration",
        "خروجی نمونه:\n[ 1, 2, 3 ]\nنکته: خروجی مثال درس «Custom Iteration» را با مفهوم آن مقایسه کنید.",
        "امکانات پیشرفته را وقتی به کار ببرید که ساده‌تر از جایگزین‌ها باشد؛ امنیت و خوانایی را فدا نکنید.",
        "javascript");

    add(1330,
        "Generators and Delegation",
        "این درس به موضوع «Generators and Delegation» در بخش ویژگی‌های پیشرفته زبان می‌پردازد. قالب‌های برچسب‌دار، تکرار سفارشی، eval، توصیف‌گرها، مدیریت منابع using و برابری پیشرفته را می‌آموزید.",
        ["Generators and Delegation: ویژگی پیشرفته موردنظر را در یک مثال کوچک و کنترل‌شده اجرا کنید. در قالب مثال درس جاری تمرین می‌شود.", "Generators and Delegation: از eval و ایجاد تابع پویا فقط با ورودی مطمئن استفاده کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک قالب برچسب‌دار یا منبع قابل dispose بسازید."],
        "function* gen() { yield* [1, 2]; yield 3; }\nconst iterable = { [Symbol.iterator]: gen };\nconsole.log([...iterable]);\n// JavaScript lesson 1330: Generators and Delegation",
        "خروجی نمونه:\n[ 1, 2, 3 ]\nنکته: خروجی مثال درس «Generators and Delegation» را با مفهوم آن مقایسه کنید.",
        "امکانات پیشرفته را وقتی به کار ببرید که ساده‌تر از جایگزین‌ها باشد؛ امنیت و خوانایی را فدا نکنید.",
        "javascript");

    add(1331,
        "Async Generators",
        "این درس به موضوع «Async Generators» در بخش ویژگی‌های پیشرفته زبان می‌پردازد. قالب‌های برچسب‌دار، تکرار سفارشی، eval، توصیف‌گرها، مدیریت منابع using و برابری پیشرفته را می‌آموزید.",
        ["Async Generators: ویژگی پیشرفته موردنظر را در یک مثال کوچک و کنترل‌شده اجرا کنید. در قالب مثال درس جاری تمرین می‌شود.", "Async Generators: از eval و ایجاد تابع پویا فقط با ورودی مطمئن استفاده کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک قالب برچسب‌دار یا منبع قابل dispose بسازید."],
        "async function* stream() {\n  yield await Promise.resolve('a');\n  yield await Promise.resolve('b');\n}\nfor await (const value of stream()) console.log(value);\n// JavaScript lesson 1331: Async Generators",
        "خروجی نمونه:\na\nb\nنکته: خروجی مثال درس «Async Generators» را با مفهوم آن مقایسه کنید.",
        "امکانات پیشرفته را وقتی به کار ببرید که ساده‌تر از جایگزین‌ها باشد؛ امنیت و خوانایی را فدا نکنید.",
        "javascript");

    add(1332,
        "Dynamic Function Creation",
        "این درس به موضوع «Dynamic Function Creation» در بخش ویژگی‌های پیشرفته زبان می‌پردازد. قالب‌های برچسب‌دار، تکرار سفارشی، eval، توصیف‌گرها، مدیریت منابع using و برابری پیشرفته را می‌آموزید.",
        ["Dynamic Function Creation: ویژگی پیشرفته موردنظر را در یک مثال کوچک و کنترل‌شده اجرا کنید. در قالب مثال درس جاری تمرین می‌شود.", "Dynamic Function Creation: از eval و ایجاد تابع پویا فقط با ورودی مطمئن استفاده کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک قالب برچسب‌دار یا منبع قابل dispose بسازید."],
        "const multiply = new Function('a', 'b', 'return a * b;');\nconsole.log(multiply(4, 5));\n// JavaScript lesson 1332: Dynamic Function Creation",
        "خروجی نمونه:\n20\nنکته: خروجی مثال درس «Dynamic Function Creation» را با مفهوم آن مقایسه کنید.",
        "امکانات پیشرفته را وقتی به کار ببرید که ساده‌تر از جایگزین‌ها باشد؛ امنیت و خوانایی را فدا نکنید.",
        "javascript");

    add(1333,
        "eval()",
        "این درس به موضوع «eval()» در بخش ویژگی‌های پیشرفته زبان می‌پردازد. قالب‌های برچسب‌دار، تکرار سفارشی، eval، توصیف‌گرها، مدیریت منابع using و برابری پیشرفته را می‌آموزید.",
        ["eval(): ویژگی پیشرفته موردنظر را در یک مثال کوچک و کنترل‌شده اجرا کنید. در قالب مثال درس جاری تمرین می‌شود.", "eval(): از eval و ایجاد تابع پویا فقط با ورودی مطمئن استفاده کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک قالب برچسب‌دار یا منبع قابل dispose بسازید."],
        "const expression = '2 + 3 * 4';\nconsole.log(eval(expression));\nconsole.log('Avoid eval with untrusted input');\n// JavaScript lesson 1333: eval()",
        "خروجی نمونه:\n14\nAvoid eval with untrusted input\nنکته: خروجی مثال درس «eval()» را با مفهوم آن مقایسه کنید.",
        "امکانات پیشرفته را وقتی به کار ببرید که ساده‌تر از جایگزین‌ها باشد؛ امنیت و خوانایی را فدا نکنید.",
        "javascript");

    add(1334,
        "Function Constructor",
        "این درس به موضوع «Function Constructor» در بخش ویژگی‌های پیشرفته زبان می‌پردازد. قالب‌های برچسب‌دار، تکرار سفارشی، eval، توصیف‌گرها، مدیریت منابع using و برابری پیشرفته را می‌آموزید.",
        ["Function Constructor: ویژگی پیشرفته موردنظر را در یک مثال کوچک و کنترل‌شده اجرا کنید. در قالب مثال درس جاری تمرین می‌شود.", "Function Constructor: از eval و ایجاد تابع پویا فقط با ورودی مطمئن استفاده کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک قالب برچسب‌دار یا منبع قابل dispose بسازید."],
        "const multiply = new Function('a', 'b', 'return a * b;');\nconsole.log(multiply(4, 5));\n// JavaScript lesson 1334: Function Constructor",
        "خروجی نمونه:\n20\nنکته: خروجی مثال درس «Function Constructor» را با مفهوم آن مقایسه کنید.",
        "امکانات پیشرفته را وقتی به کار ببرید که ساده‌تر از جایگزین‌ها باشد؛ امنیت و خوانایی را فدا نکنید.",
        "javascript");

    add(1335,
        "Dynamic Code Execution Risks",
        "این درس به موضوع «Dynamic Code Execution Risks» در بخش ویژگی‌های پیشرفته زبان می‌پردازد. قالب‌های برچسب‌دار، تکرار سفارشی، eval، توصیف‌گرها، مدیریت منابع using و برابری پیشرفته را می‌آموزید.",
        ["Dynamic Code Execution Risks: ویژگی پیشرفته موردنظر را در یک مثال کوچک و کنترل‌شده اجرا کنید. در قالب مثال درس جاری تمرین می‌شود.", "Dynamic Code Execution Risks: از eval و ایجاد تابع پویا فقط با ورودی مطمئن استفاده کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک قالب برچسب‌دار یا منبع قابل dispose بسازید."],
        "function safeCalculate(a, b) {\n  if (!Number.isFinite(a) || !Number.isFinite(b)) throw new TypeError('numbers required');\n  return a + b;\n}\nconsole.log(safeCalculate(3, 4));\n// JavaScript lesson 1335: Dynamic Code Execution Risks",
        "خروجی نمونه:\n7\nنکته: اجرای کد پویا با ورودی نامعتبر می‌تواند منجر به اجرای کد دلخواه شود.",
        "امکانات پیشرفته را وقتی به کار ببرید که ساده‌تر از جایگزین‌ها باشد؛ امنیت و خوانایی را فدا نکنید.",
        "javascript");

    add(1336,
        "Property Accessors",
        "این درس به موضوع «Property Accessors» در بخش ویژگی‌های پیشرفته زبان می‌پردازد. قالب‌های برچسب‌دار، تکرار سفارشی، eval، توصیف‌گرها، مدیریت منابع using و برابری پیشرفته را می‌آموزید.",
        ["Property Accessors: ویژگی پیشرفته موردنظر را در یک مثال کوچک و کنترل‌شده اجرا کنید. در قالب مثال درس جاری تمرین می‌شود.", "Property Accessors: از eval و ایجاد تابع پویا فقط با ورودی مطمئن استفاده کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک قالب برچسب‌دار یا منبع قابل dispose بسازید."],
        "const user = {\n  firstName: 'Sara',\n  lastName: 'Ahmadi',\n  get fullName() { return this.firstName + ' ' + this.lastName; },\n  set fullName(value) {\n    [this.firstName, this.lastName] = value.split(' ');\n  }\n};\nuser.fullName = 'Ali Rezaei';\nconsole.log(user.fullName);\n// JavaScript lesson 1336: Property Accessors",
        "خروجی نمونه:\nAli Rezaei\nنکته: خروجی مثال درس «Property Accessors» را با مفهوم آن مقایسه کنید.",
        "امکانات پیشرفته را وقتی به کار ببرید که ساده‌تر از جایگزین‌ها باشد؛ امنیت و خوانایی را فدا نکنید.",
        "javascript");

    add(1337,
        "Property Descriptors",
        "این درس به موضوع «Property Descriptors» در بخش ویژگی‌های پیشرفته زبان می‌پردازد. قالب‌های برچسب‌دار، تکرار سفارشی، eval، توصیف‌گرها، مدیریت منابع using و برابری پیشرفته را می‌آموزید.",
        ["Property Descriptors: ویژگی پیشرفته موردنظر را در یک مثال کوچک و کنترل‌شده اجرا کنید. در قالب مثال درس جاری تمرین می‌شود.", "Property Descriptors: از eval و ایجاد تابع پویا فقط با ورودی مطمئن استفاده کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک قالب برچسب‌دار یا منبع قابل dispose بسازید."],
        "const user = {\n  firstName: 'Sara',\n  lastName: 'Ahmadi',\n  get fullName() { return this.firstName + ' ' + this.lastName; },\n  set fullName(value) {\n    [this.firstName, this.lastName] = value.split(' ');\n  }\n};\nuser.fullName = 'Ali Rezaei';\nconsole.log(user.fullName);\n// JavaScript lesson 1337: Property Descriptors",
        "خروجی نمونه:\nAli Rezaei\nنکته: خروجی مثال درس «Property Descriptors» را با مفهوم آن مقایسه کنید.",
        "امکانات پیشرفته را وقتی به کار ببرید که ساده‌تر از جایگزین‌ها باشد؛ امنیت و خوانایی را فدا نکنید.",
        "javascript");

    add(1338,
        "Symbol-Based Programming",
        "این درس به موضوع «Symbol-Based Programming» در بخش ویژگی‌های پیشرفته زبان می‌پردازد. قالب‌های برچسب‌دار، تکرار سفارشی، eval، توصیف‌گرها، مدیریت منابع using و برابری پیشرفته را می‌آموزید.",
        ["Symbol-Based Programming: ویژگی پیشرفته موردنظر را در یک مثال کوچک و کنترل‌شده اجرا کنید. در قالب مثال درس جاری تمرین می‌شود.", "Symbol-Based Programming: از eval و ایجاد تابع پویا فقط با ورودی مطمئن استفاده کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک قالب برچسب‌دار یا منبع قابل dispose بسازید."],
        "const secret = Symbol('secret');\nconst obj = { [secret]: 'hidden', visible: true };\nconsole.log(obj[secret]);\nconsole.log(Object.keys(obj));\n// JavaScript lesson 1338: Symbol-Based Programming",
        "خروجی نمونه:\nhidden\n[ 'visible' ]\nنکته: خروجی مثال درس «Symbol-Based Programming» را با مفهوم آن مقایسه کنید.",
        "امکانات پیشرفته را وقتی به کار ببرید که ساده‌تر از جایگزین‌ها باشد؛ امنیت و خوانایی را فدا نکنید.",
        "javascript");

    add(1339,
        "Weak References",
        "این درس به موضوع «Weak References» در بخش ویژگی‌های پیشرفته زبان می‌پردازد. قالب‌های برچسب‌دار، تکرار سفارشی، eval، توصیف‌گرها، مدیریت منابع using و برابری پیشرفته را می‌آموزید.",
        ["Weak References: ویژگی پیشرفته موردنظر را در یک مثال کوچک و کنترل‌شده اجرا کنید. در قالب مثال درس جاری تمرین می‌شود.", "Weak References: از eval و ایجاد تابع پویا فقط با ورودی مطمئن استفاده کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک قالب برچسب‌دار یا منبع قابل dispose بسازید."],
        "let obj = { name: 'temporary' };\nconst ref = new WeakRef(obj);\nconsole.log(ref.deref().name);\nobj = null;\nconsole.log(typeof ref.deref);\n// JavaScript lesson 1339: Weak References",
        "خروجی نمونه:\ntemporary\nfunction\nنکته: خروجی مثال درس «Weak References» را با مفهوم آن مقایسه کنید.",
        "امکانات پیشرفته را وقتی به کار ببرید که ساده‌تر از جایگزین‌ها باشد؛ امنیت و خوانایی را فدا نکنید.",
        "javascript");

    add(1340,
        "FinalizationRegistry",
        "این درس به موضوع «FinalizationRegistry» در بخش ویژگی‌های پیشرفته زبان می‌پردازد. قالب‌های برچسب‌دار، تکرار سفارشی، eval، توصیف‌گرها، مدیریت منابع using و برابری پیشرفته را می‌آموزید.",
        ["FinalizationRegistry: ویژگی پیشرفته موردنظر را در یک مثال کوچک و کنترل‌شده اجرا کنید. در قالب مثال درس جاری تمرین می‌شود.", "FinalizationRegistry: از eval و ایجاد تابع پویا فقط با ورودی مطمئن استفاده کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک قالب برچسب‌دار یا منبع قابل dispose بسازید."],
        "const registry = new FinalizationRegistry(name => console.log('finalized', name));\nlet obj = {};\nregistry.register(obj, 'demo');\nobj = null;\nconsole.log('Registry ready');\n// JavaScript lesson 1340: FinalizationRegistry",
        "خروجی نمونه:\nRegistry ready\nنکته: خروجی مثال درس «FinalizationRegistry» را با مفهوم آن مقایسه کنید.",
        "امکانات پیشرفته را وقتی به کار ببرید که ساده‌تر از جایگزین‌ها باشد؛ امنیت و خوانایی را فدا نکنید.",
        "javascript");

    add(1341,
        "Structured Cloning",
        "این درس به موضوع «Structured Cloning» در بخش ویژگی‌های پیشرفته زبان می‌پردازد. قالب‌های برچسب‌دار، تکرار سفارشی، eval، توصیف‌گرها، مدیریت منابع using و برابری پیشرفته را می‌آموزید.",
        ["Structured Cloning: ویژگی پیشرفته موردنظر را در یک مثال کوچک و کنترل‌شده اجرا کنید. در قالب مثال درس جاری تمرین می‌شود.", "Structured Cloning: از eval و ایجاد تابع پویا فقط با ورودی مطمئن استفاده کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک قالب برچسب‌دار یا منبع قابل dispose بسازید."],
        "const original = { date: new Date('2026-01-01'), map: new Map([['a', 1]]) };\nconst clone = structuredClone(original);\nconsole.log(clone.date.toISOString());\nconsole.log(clone.map.get('a'));\n// JavaScript lesson 1341: Structured Cloning",
        "خروجی نمونه:\n2026-01-01T00:00:00.000Z\n1\nنکته: خروجی مثال درس «Structured Cloning» را با مفهوم آن مقایسه کنید.",
        "امکانات پیشرفته را وقتی به کار ببرید که ساده‌تر از جایگزین‌ها باشد؛ امنیت و خوانایی را فدا نکنید.",
        "javascript");

    add(1342,
        "Resource Management",
        "این درس به موضوع «Resource Management» در بخش ویژگی‌های پیشرفته زبان می‌پردازد. قالب‌های برچسب‌دار، تکرار سفارشی، eval، توصیف‌گرها، مدیریت منابع using و برابری پیشرفته را می‌آموزید.",
        ["Resource Management: ویژگی پیشرفته موردنظر را در یک مثال کوچک و کنترل‌شده اجرا کنید. در قالب مثال درس جاری تمرین می‌شود.", "Resource Management: از eval و ایجاد تابع پویا فقط با ورودی مطمئن استفاده کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک قالب برچسب‌دار یا منبع قابل dispose بسازید."],
        "function withResource(fn) {\n  const resource = { open: true };\n  try { return fn(resource); }\n  finally { resource.open = false; }\n}\nconsole.log(withResource(r => r.open));\nconsole.log('Resource closed either way');\n// JavaScript lesson 1342: Resource Management",
        "خروجی نمونه:\ntrue\nResource closed either way\nنکته: خروجی مثال درس «Resource Management» را با مفهوم آن مقایسه کنید.",
        "امکانات پیشرفته را وقتی به کار ببرید که ساده‌تر از جایگزین‌ها باشد؛ امنیت و خوانایی را فدا نکنید.",
        "javascript");

    add(1343,
        "Explicit Resource Management",
        "این درس به موضوع «Explicit Resource Management» در بخش ویژگی‌های پیشرفته زبان می‌پردازد. قالب‌های برچسب‌دار، تکرار سفارشی، eval، توصیف‌گرها، مدیریت منابع using و برابری پیشرفته را می‌آموزید.",
        ["Explicit Resource Management: ویژگی پیشرفته موردنظر را در یک مثال کوچک و کنترل‌شده اجرا کنید. در قالب مثال درس جاری تمرین می‌شود.", "Explicit Resource Management: از eval و ایجاد تابع پویا فقط با ورودی مطمئن استفاده کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک قالب برچسب‌دار یا منبع قابل dispose بسازید."],
        "function withResource(fn) {\n  const resource = { open: true };\n  try { return fn(resource); }\n  finally { resource.open = false; }\n}\nconsole.log(withResource(r => r.open));\nconsole.log('Resource closed either way');\n// JavaScript lesson 1343: Explicit Resource Management",
        "خروجی نمونه:\ntrue\nResource closed either way\nنکته: خروجی مثال درس «Explicit Resource Management» را با مفهوم آن مقایسه کنید.",
        "امکانات پیشرفته را وقتی به کار ببرید که ساده‌تر از جایگزین‌ها باشد؛ امنیت و خوانایی را فدا نکنید.",
        "javascript");

    add(1344,
        "using Declarations",
        "این درس به موضوع «using Declarations» در بخش ویژگی‌های پیشرفته زبان می‌پردازد. قالب‌های برچسب‌دار، تکرار سفارشی، eval، توصیف‌گرها، مدیریت منابع using و برابری پیشرفته را می‌آموزید.",
        ["using Declarations: ویژگی پیشرفته موردنظر را در یک مثال کوچک و کنترل‌شده اجرا کنید. در قالب مثال درس جاری تمرین می‌شود.", "using Declarations: از eval و ایجاد تابع پویا فقط با ورودی مطمئن استفاده کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک قالب برچسب‌دار یا منبع قابل dispose بسازید."],
        "using resource = {\n  [Symbol.dispose]() { console.log('disposed'); }\n};\nconsole.log('working with resource');\n// JavaScript lesson 1344: using Declarations",
        "خروجی نمونه:\nworking with resource\ndisposed\nنکته: خروجی مثال درس «using Declarations» را با مفهوم آن مقایسه کنید.",
        "امکانات پیشرفته را وقتی به کار ببرید که ساده‌تر از جایگزین‌ها باشد؛ امنیت و خوانایی را فدا نکنید.",
        "javascript");

    add(1345,
        "await using Declarations",
        "این درس به موضوع «await using Declarations» در بخش ویژگی‌های پیشرفته زبان می‌پردازد. قالب‌های برچسب‌دار، تکرار سفارشی، eval، توصیف‌گرها، مدیریت منابع using و برابری پیشرفته را می‌آموزید.",
        ["await using Declarations: ویژگی پیشرفته موردنظر را در یک مثال کوچک و کنترل‌شده اجرا کنید. در قالب مثال درس جاری تمرین می‌شود.", "await using Declarations: از eval و ایجاد تابع پویا فقط با ورودی مطمئن استفاده کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک قالب برچسب‌دار یا منبع قابل dispose بسازید."],
        "using resource = {\n  [Symbol.dispose]() { console.log('disposed'); }\n};\nconsole.log('working with resource');\n// JavaScript lesson 1345: await using Declarations",
        "خروجی نمونه:\nworking with resource\ndisposed\nنکته: خروجی مثال درس «await using Declarations» را با مفهوم آن مقایسه کنید.",
        "امکانات پیشرفته را وقتی به کار ببرید که ساده‌تر از جایگزین‌ها باشد؛ امنیت و خوانایی را فدا نکنید.",
        "javascript");

    add(1346,
        "DisposableStack",
        "این درس به موضوع «DisposableStack» در بخش ویژگی‌های پیشرفته زبان می‌پردازد. قالب‌های برچسب‌دار، تکرار سفارشی، eval، توصیف‌گرها، مدیریت منابع using و برابری پیشرفته را می‌آموزید.",
        ["DisposableStack: ویژگی پیشرفته موردنظر را در یک مثال کوچک و کنترل‌شده اجرا کنید. در قالب مثال درس جاری تمرین می‌شود.", "DisposableStack: از eval و ایجاد تابع پویا فقط با ورودی مطمئن استفاده کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک قالب برچسب‌دار یا منبع قابل dispose بسازید."],
        "const stack = new DisposableStack();\nstack.defer(() => console.log('cleanup 1'));\nstack.defer(() => console.log('cleanup 2'));\nstack.dispose();\n// JavaScript lesson 1346: DisposableStack",
        "خروجی نمونه:\ncleanup 2\ncleanup 1\nنکته: خروجی مثال درس «DisposableStack» را با مفهوم آن مقایسه کنید.",
        "امکانات پیشرفته را وقتی به کار ببرید که ساده‌تر از جایگزین‌ها باشد؛ امنیت و خوانایی را فدا نکنید.",
        "javascript");

    add(1347,
        "AsyncDisposableStack",
        "این درس به موضوع «AsyncDisposableStack» در بخش ویژگی‌های پیشرفته زبان می‌پردازد. قالب‌های برچسب‌دار، تکرار سفارشی، eval، توصیف‌گرها، مدیریت منابع using و برابری پیشرفته را می‌آموزید.",
        ["AsyncDisposableStack: ویژگی پیشرفته موردنظر را در یک مثال کوچک و کنترل‌شده اجرا کنید. در قالب مثال درس جاری تمرین می‌شود.", "AsyncDisposableStack: از eval و ایجاد تابع پویا فقط با ورودی مطمئن استفاده کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک قالب برچسب‌دار یا منبع قابل dispose بسازید."],
        "const stack = new DisposableStack();\nstack.defer(() => console.log('cleanup 1'));\nstack.defer(() => console.log('cleanup 2'));\nstack.dispose();\n// JavaScript lesson 1347: AsyncDisposableStack",
        "خروجی نمونه:\ncleanup 2\ncleanup 1\nنکته: خروجی مثال درس «AsyncDisposableStack» را با مفهوم آن مقایسه کنید.",
        "امکانات پیشرفته را وقتی به کار ببرید که ساده‌تر از جایگزین‌ها باشد؛ امنیت و خوانایی را فدا نکنید.",
        "javascript");

    add(1348,
        "Disposable Resources",
        "این درس به موضوع «Disposable Resources» در بخش ویژگی‌های پیشرفته زبان می‌پردازد. قالب‌های برچسب‌دار، تکرار سفارشی، eval، توصیف‌گرها، مدیریت منابع using و برابری پیشرفته را می‌آموزید.",
        ["Disposable Resources: ویژگی پیشرفته موردنظر را در یک مثال کوچک و کنترل‌شده اجرا کنید. در قالب مثال درس جاری تمرین می‌شود.", "Disposable Resources: از eval و ایجاد تابع پویا فقط با ورودی مطمئن استفاده کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک قالب برچسب‌دار یا منبع قابل dispose بسازید."],
        "function withResource(fn) {\n  const resource = { open: true };\n  try { return fn(resource); }\n  finally { resource.open = false; }\n}\nconsole.log(withResource(r => r.open));\nconsole.log('Resource closed either way');\n// JavaScript lesson 1348: Disposable Resources",
        "خروجی نمونه:\ntrue\nResource closed either way\nنکته: خروجی مثال درس «Disposable Resources» را با مفهوم آن مقایسه کنید.",
        "امکانات پیشرفته را وقتی به کار ببرید که ساده‌تر از جایگزین‌ها باشد؛ امنیت و خوانایی را فدا نکنید.",
        "javascript");

    add(1349,
        "Advanced Equality Concepts",
        "این درس به موضوع «Advanced Equality Concepts» در بخش ویژگی‌های پیشرفته زبان می‌پردازد. قالب‌های برچسب‌دار، تکرار سفارشی، eval، توصیف‌گرها، مدیریت منابع using و برابری پیشرفته را می‌آموزید.",
        ["Advanced Equality Concepts: ویژگی پیشرفته موردنظر را در یک مثال کوچک و کنترل‌شده اجرا کنید. در قالب مثال درس جاری تمرین می‌شود.", "Advanced Equality Concepts: از eval و ایجاد تابع پویا فقط با ورودی مطمئن استفاده کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک قالب برچسب‌دار یا منبع قابل dispose بسازید."],
        "console.log(NaN === NaN, Object.is(NaN, NaN));\nconsole.log(0 === -0, Object.is(0, -0));\nconsole.log('5' == 5, '5' === 5);\n// JavaScript lesson 1349: Advanced Equality Concepts",
        "خروجی نمونه:\nfalse true\ntrue false\ntrue false\nنکته: خروجی مثال درس «Advanced Equality Concepts» را با مفهوم آن مقایسه کنید.",
        "امکانات پیشرفته را وقتی به کار ببرید که ساده‌تر از جایگزین‌ها باشد؛ امنیت و خوانایی را فدا نکنید.",
        "javascript");

    add(1350,
        "JavaScript Language Internals",
        "این درس به موضوع «JavaScript Language Internals» در بخش ویژگی‌های پیشرفته زبان می‌پردازد. قالب‌های برچسب‌دار، تکرار سفارشی، eval، توصیف‌گرها، مدیریت منابع using و برابری پیشرفته را می‌آموزید.",
        ["JavaScript Language Internals: ویژگی پیشرفته موردنظر را در یک مثال کوچک و کنترل‌شده اجرا کنید. در قالب مثال درس جاری تمرین می‌شود.", "JavaScript Language Internals: از eval و ایجاد تابع پویا فقط با ورودی مطمئن استفاده کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک قالب برچسب‌دار یا منبع قابل dispose بسازید."],
        "const value = 42;\nconsole.log(typeof value, value.constructor.name);\nconsole.log(Object.getPrototypeOf([]) === Array.prototype);\nconsole.log('single thread + event loop');\n// JavaScript lesson 1350: JavaScript Language Internals",
        "خروجی نمونه:\nnumber Number\ntrue\nsingle thread + event loop\nنکته: خروجی مثال درس «JavaScript Language Internals» را با مفهوم آن مقایسه کنید.",
        "امکانات پیشرفته را وقتی به کار ببرید که ساده‌تر از جایگزین‌ها باشد؛ امنیت و خوانایی را فدا نکنید.",
        "javascript");

})();
