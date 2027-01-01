(function () {
    const add = jsGroup("06. JavaScript Data Types");

    add(101,
        "Introduction to Data Types",
        "این درس به موضوع «Introduction to Data Types» در بخش انواع داده می‌پردازد. انواع اولیه و مرجع، typeof، تبدیل‌های صریح و ضمنی، هم‌ارزی مقدار و ارجاع و مقادیر truthy/falsy را می‌آموزید.",
        ["Introduction to Data Types: نوع داده موردنظر را تعریف و با typeof یا عملیات مناسب بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Introduction to Data Types: تفاوت کپی مقدار اولیه با کپی ارجاع شیء را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک مقدار را به رشته، عدد و بولین تبدیل کنید و نتیجه را ببینید."],
        "const samples = [42, 'text', true, undefined, null, 10n, Symbol('id'), {}, []];\nfor (const value of samples) {\n  console.log(typeof value, value);\n}\n// JavaScript lesson 101: Introduction to Data Types",
        "خروجی نمونه:\nnumber 42\nstring text\nboolean true\nundefined undefined\nobject null\nbigint 10\nsymbol Symbol(id)\nobject [object Object]\nobject \nنکته: خروجی مثال درس «Introduction to Data Types» را با مفهوم آن مقایسه کنید.",
        "برای تبدیل امن، از Number()، String() و Boolean() استفاده کنید و از coercion پنهانی پرهیز کنید.",
        "javascript");

    add(102,
        "Primitive Data Types",
        "این درس به موضوع «Primitive Data Types» در بخش انواع داده می‌پردازد. انواع اولیه و مرجع، typeof، تبدیل‌های صریح و ضمنی، هم‌ارزی مقدار و ارجاع و مقادیر truthy/falsy را می‌آموزید.",
        ["Primitive Data Types: نوع داده موردنظر را تعریف و با typeof یا عملیات مناسب بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Primitive Data Types: تفاوت کپی مقدار اولیه با کپی ارجاع شیء را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک مقدار را به رشته، عدد و بولین تبدیل کنید و نتیجه را ببینید."],
        "const primitives = [42, 'hello', true, undefined, null, 10n, Symbol('x')];\nconsole.log('Primitive count:', primitives.length);\n// JavaScript lesson 102: Primitive Data Types",
        "خروجی نمونه:\nPrimitive count: 7\nنکته: خروجی مثال درس «Primitive Data Types» را با مفهوم آن مقایسه کنید.",
        "برای تبدیل امن، از Number()، String() و Boolean() استفاده کنید و از coercion پنهانی پرهیز کنید.",
        "javascript");

    add(103,
        "Number",
        "این درس به موضوع «Number» در بخش انواع داده می‌پردازد. انواع اولیه و مرجع، typeof، تبدیل‌های صریح و ضمنی، هم‌ارزی مقدار و ارجاع و مقادیر truthy/falsy را می‌آموزید.",
        ["Number: نوع داده موردنظر را تعریف و با typeof یا عملیات مناسب بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Number: تفاوت کپی مقدار اولیه با کپی ارجاع شیء را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک مقدار را به رشته، عدد و بولین تبدیل کنید و نتیجه را ببینید."],
        "const integer = 42;\nconst decimal = 3.14;\nconst negative = -7;\nconsole.log(typeof integer, typeof decimal, typeof negative);\n// JavaScript lesson 103: Number",
        "خروجی نمونه:\nnumber number number\nنکته: خروجی مثال درس «Number» را با مفهوم آن مقایسه کنید.",
        "برای تبدیل امن، از Number()، String() و Boolean() استفاده کنید و از coercion پنهانی پرهیز کنید.",
        "javascript");

    add(104,
        "String",
        "این درس به موضوع «String» در بخش انواع داده می‌پردازد. انواع اولیه و مرجع، typeof، تبدیل‌های صریح و ضمنی، هم‌ارزی مقدار و ارجاع و مقادیر truthy/falsy را می‌آموزید.",
        ["String: نوع داده موردنظر را تعریف و با typeof یا عملیات مناسب بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "String: تفاوت کپی مقدار اولیه با کپی ارجاع شیء را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک مقدار را به رشته، عدد و بولین تبدیل کنید و نتیجه را ببینید."],
        "const single = 'single quoted';\nconst double = \"double quoted\";\nconst template = 'template ' + 'literal';\nconsole.log(typeof single, typeof double, typeof template);\n// JavaScript lesson 104: String",
        "خروجی نمونه:\nstring string string\nنکته: خروجی مثال درس «String» را با مفهوم آن مقایسه کنید.",
        "برای تبدیل امن، از Number()، String() و Boolean() استفاده کنید و از coercion پنهانی پرهیز کنید.",
        "javascript");

    add(105,
        "Boolean",
        "این درس به موضوع «Boolean» در بخش انواع داده می‌پردازد. انواع اولیه و مرجع، typeof، تبدیل‌های صریح و ضمنی، هم‌ارزی مقدار و ارجاع و مقادیر truthy/falsy را می‌آموزید.",
        ["Boolean: نوع داده موردنظر را تعریف و با typeof یا عملیات مناسب بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Boolean: تفاوت کپی مقدار اولیه با کپی ارجاع شیء را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک مقدار را به رشته، عدد و بولین تبدیل کنید و نتیجه را ببینید."],
        "const isActive = true;\nconst isDeleted = false;\nconsole.log(typeof isActive, isActive, isDeleted);\n// JavaScript lesson 105: Boolean",
        "خروجی نمونه:\nboolean true false\nنکته: خروجی مثال درس «Boolean» را با مفهوم آن مقایسه کنید.",
        "برای تبدیل امن، از Number()، String() و Boolean() استفاده کنید و از coercion پنهانی پرهیز کنید.",
        "javascript");

    add(106,
        "Undefined",
        "این درس به موضوع «Undefined» در بخش انواع داده می‌پردازد. انواع اولیه و مرجع، typeof، تبدیل‌های صریح و ضمنی، هم‌ارزی مقدار و ارجاع و مقادیر truthy/falsy را می‌آموزید.",
        ["Undefined: نوع داده موردنظر را تعریف و با typeof یا عملیات مناسب بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Undefined: تفاوت کپی مقدار اولیه با کپی ارجاع شیء را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک مقدار را به رشته، عدد و بولین تبدیل کنید و نتیجه را ببینید."],
        "let value;\nconsole.log(value);\nconsole.log(typeof value);\n// JavaScript lesson 106: Undefined",
        "خروجی نمونه:\nundefined\nundefined\nنکته: خروجی مثال درس «Undefined» را با مفهوم آن مقایسه کنید.",
        "برای تبدیل امن، از Number()، String() و Boolean() استفاده کنید و از coercion پنهانی پرهیز کنید.",
        "javascript");

    add(107,
        "Null",
        "این درس به موضوع «Null» در بخش انواع داده می‌پردازد. انواع اولیه و مرجع، typeof، تبدیل‌های صریح و ضمنی، هم‌ارزی مقدار و ارجاع و مقادیر truthy/falsy را می‌آموزید.",
        ["Null: نوع داده موردنظر را تعریف و با typeof یا عملیات مناسب بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Null: تفاوت کپی مقدار اولیه با کپی ارجاع شیء را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک مقدار را به رشته، عدد و بولین تبدیل کنید و نتیجه را ببینید."],
        "const empty = null;\nconsole.log(empty);\nconsole.log(typeof empty);\nconsole.log(empty === null);\n// JavaScript lesson 107: Null",
        "خروجی نمونه:\nnull\nobject\ntrue\nنکته: typeof null در JavaScript تاریخی object است اما null یک مقدار اولیه است.",
        "برای تبدیل امن، از Number()، String() و Boolean() استفاده کنید و از coercion پنهانی پرهیز کنید.",
        "javascript");

    add(108,
        "BigInt",
        "این درس به موضوع «BigInt» در بخش انواع داده می‌پردازد. انواع اولیه و مرجع، typeof، تبدیل‌های صریح و ضمنی، هم‌ارزی مقدار و ارجاع و مقادیر truthy/falsy را می‌آموزید.",
        ["BigInt: نوع داده موردنظر را تعریف و با typeof یا عملیات مناسب بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "BigInt: تفاوت کپی مقدار اولیه با کپی ارجاع شیء را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک مقدار را به رشته، عدد و بولین تبدیل کنید و نتیجه را ببینید."],
        "const big = 9007199254740993n;\nconst sum = big + 10n;\nconsole.log(sum);\nconsole.log(typeof big);\n// JavaScript lesson 108: BigInt",
        "خروجی نمونه:\n9007199254741003n\nbigint\nنکته: خروجی مثال درس «BigInt» را با مفهوم آن مقایسه کنید.",
        "برای تبدیل امن، از Number()، String() و Boolean() استفاده کنید و از coercion پنهانی پرهیز کنید.",
        "javascript");

    add(109,
        "Symbol",
        "این درس به موضوع «Symbol» در بخش انواع داده می‌پردازد. انواع اولیه و مرجع، typeof، تبدیل‌های صریح و ضمنی، هم‌ارزی مقدار و ارجاع و مقادیر truthy/falsy را می‌آموزید.",
        ["Symbol: نوع داده موردنظر را تعریف و با typeof یا عملیات مناسب بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Symbol: تفاوت کپی مقدار اولیه با کپی ارجاع شیء را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک مقدار را به رشته، عدد و بولین تبدیل کنید و نتیجه را ببینید."],
        "const id = Symbol('user-id');\nconst obj = { [id]: 101 };\nconsole.log(obj[id]);\nconsole.log(id.toString());\n// JavaScript lesson 109: Symbol",
        "خروجی نمونه:\n101\nSymbol(user-id)\nنکته: خروجی مثال درس «Symbol» را با مفهوم آن مقایسه کنید.",
        "برای تبدیل امن، از Number()، String() و Boolean() استفاده کنید و از coercion پنهانی پرهیز کنید.",
        "javascript");

    add(110,
        "Non-Primitive Data Types",
        "این درس به موضوع «Non-Primitive Data Types» در بخش انواع داده می‌پردازد. انواع اولیه و مرجع، typeof، تبدیل‌های صریح و ضمنی، هم‌ارزی مقدار و ارجاع و مقادیر truthy/falsy را می‌آموزید.",
        ["Non-Primitive Data Types: نوع داده موردنظر را تعریف و با typeof یا عملیات مناسب بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Non-Primitive Data Types: تفاوت کپی مقدار اولیه با کپی ارجاع شیء را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک مقدار را به رشته، عدد و بولین تبدیل کنید و نتیجه را ببینید."],
        "const primitives = [42, 'hello', true, undefined, null, 10n, Symbol('x')];\nconsole.log('Primitive count:', primitives.length);\n// JavaScript lesson 110: Non-Primitive Data Types",
        "خروجی نمونه:\nPrimitive count: 7\nنکته: خروجی مثال درس «Non-Primitive Data Types» را با مفهوم آن مقایسه کنید.",
        "برای تبدیل امن، از Number()، String() و Boolean() استفاده کنید و از coercion پنهانی پرهیز کنید.",
        "javascript");

    add(111,
        "Object",
        "این درس به موضوع «Object» در بخش انواع داده می‌پردازد. انواع اولیه و مرجع، typeof، تبدیل‌های صریح و ضمنی، هم‌ارزی مقدار و ارجاع و مقادیر truthy/falsy را می‌آموزید.",
        ["Object: نوع داده موردنظر را تعریف و با typeof یا عملیات مناسب بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Object: تفاوت کپی مقدار اولیه با کپی ارجاع شیء را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک مقدار را به رشته، عدد و بولین تبدیل کنید و نتیجه را ببینید."],
        "const obj = { a: 1 };\nconst arr = [1, 2];\nfunction fn() {}\nconsole.log(typeof obj, typeof arr, typeof fn);\n// JavaScript lesson 111: Object",
        "خروجی نمونه:\nobject object function\nنکته: خروجی مثال درس «Object» را با مفهوم آن مقایسه کنید.",
        "برای تبدیل امن، از Number()، String() و Boolean() استفاده کنید و از coercion پنهانی پرهیز کنید.",
        "javascript");

    add(112,
        "Array",
        "این درس به موضوع «Array» در بخش انواع داده می‌پردازد. انواع اولیه و مرجع، typeof، تبدیل‌های صریح و ضمنی، هم‌ارزی مقدار و ارجاع و مقادیر truthy/falsy را می‌آموزید.",
        ["Array: نوع داده موردنظر را تعریف و با typeof یا عملیات مناسب بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Array: تفاوت کپی مقدار اولیه با کپی ارجاع شیء را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک مقدار را به رشته، عدد و بولین تبدیل کنید و نتیجه را ببینید."],
        "const obj = { a: 1 };\nconst arr = [1, 2];\nfunction fn() {}\nconsole.log(typeof obj, typeof arr, typeof fn);\n// JavaScript lesson 112: Array",
        "خروجی نمونه:\nobject object function\nنکته: خروجی مثال درس «Array» را با مفهوم آن مقایسه کنید.",
        "برای تبدیل امن، از Number()، String() و Boolean() استفاده کنید و از coercion پنهانی پرهیز کنید.",
        "javascript");

    add(113,
        "Function",
        "این درس به موضوع «Function» در بخش انواع داده می‌پردازد. انواع اولیه و مرجع، typeof، تبدیل‌های صریح و ضمنی، هم‌ارزی مقدار و ارجاع و مقادیر truthy/falsy را می‌آموزید.",
        ["Function: نوع داده موردنظر را تعریف و با typeof یا عملیات مناسب بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Function: تفاوت کپی مقدار اولیه با کپی ارجاع شیء را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک مقدار را به رشته، عدد و بولین تبدیل کنید و نتیجه را ببینید."],
        "const obj = { a: 1 };\nconst arr = [1, 2];\nfunction fn() {}\nconsole.log(typeof obj, typeof arr, typeof fn);\n// JavaScript lesson 113: Function",
        "خروجی نمونه:\nobject object function\nنکته: خروجی مثال درس «Function» را با مفهوم آن مقایسه کنید.",
        "برای تبدیل امن، از Number()، String() و Boolean() استفاده کنید و از coercion پنهانی پرهیز کنید.",
        "javascript");

    add(114,
        "Primitive vs Reference Types",
        "این درس به موضوع «Primitive vs Reference Types» در بخش انواع داده می‌پردازد. انواع اولیه و مرجع، typeof، تبدیل‌های صریح و ضمنی، هم‌ارزی مقدار و ارجاع و مقادیر truthy/falsy را می‌آموزید.",
        ["Primitive vs Reference Types: نوع داده موردنظر را تعریف و با typeof یا عملیات مناسب بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Primitive vs Reference Types: تفاوت کپی مقدار اولیه با کپی ارجاع شیء را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک مقدار را به رشته، عدد و بولین تبدیل کنید و نتیجه را ببینید."],
        "let a = 10;\nlet b = a;\nb = 20;\nconst obj1 = { count: 1 };\nconst obj2 = obj1;\nobj2.count = 2;\nconsole.log(a, b, obj1.count, obj2.count);\n// JavaScript lesson 114: Primitive vs Reference Types",
        "خروجی نمونه:\n10 20 2 2\nنکته: خروجی مثال درس «Primitive vs Reference Types» را با مفهوم آن مقایسه کنید.",
        "برای تبدیل امن، از Number()، String() و Boolean() استفاده کنید و از coercion پنهانی پرهیز کنید.",
        "javascript");

    add(115,
        "Dynamic Typing",
        "این درس به موضوع «Dynamic Typing» در بخش انواع داده می‌پردازد. انواع اولیه و مرجع، typeof، تبدیل‌های صریح و ضمنی، هم‌ارزی مقدار و ارجاع و مقادیر truthy/falsy را می‌آموزید.",
        ["Dynamic Typing: نوع داده موردنظر را تعریف و با typeof یا عملیات مناسب بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Dynamic Typing: تفاوت کپی مقدار اولیه با کپی ارجاع شیء را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک مقدار را به رشته، عدد و بولین تبدیل کنید و نتیجه را ببینید."],
        "let value = 'text';\nconsole.log(typeof value);\nvalue = 42;\nconsole.log(typeof value);\nvalue = true;\nconsole.log(typeof value);\n// JavaScript lesson 115: Dynamic Typing",
        "خروجی نمونه:\nstring\nnumber\nboolean\nنکته: خروجی مثال درس «Dynamic Typing» را با مفهوم آن مقایسه کنید.",
        "برای تبدیل امن، از Number()، String() و Boolean() استفاده کنید و از coercion پنهانی پرهیز کنید.",
        "javascript");

    add(116,
        "typeof Operator",
        "این درس به موضوع «typeof Operator» در بخش انواع داده می‌پردازد. انواع اولیه و مرجع، typeof، تبدیل‌های صریح و ضمنی، هم‌ارزی مقدار و ارجاع و مقادیر truthy/falsy را می‌آموزید.",
        ["typeof Operator: نوع داده موردنظر را تعریف و با typeof یا عملیات مناسب بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "typeof Operator: تفاوت کپی مقدار اولیه با کپی ارجاع شیء را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک مقدار را به رشته، عدد و بولین تبدیل کنید و نتیجه را ببینید."],
        "const samples = [42, 'text', true, undefined, null, 10n, Symbol('id'), {}, []];\nfor (const value of samples) {\n  console.log(typeof value, value);\n}\n// JavaScript lesson 116: typeof Operator",
        "خروجی نمونه:\nnumber 42\nstring text\nboolean true\nundefined undefined\nobject null\nbigint 10\nsymbol Symbol(id)\nobject [object Object]\nobject \nنکته: خروجی مثال درس «typeof Operator» را با مفهوم آن مقایسه کنید.",
        "برای تبدیل امن، از Number()، String() و Boolean() استفاده کنید و از coercion پنهانی پرهیز کنید.",
        "javascript");

    add(117,
        "typeof null",
        "این درس به موضوع «typeof null» در بخش انواع داده می‌پردازد. انواع اولیه و مرجع، typeof، تبدیل‌های صریح و ضمنی، هم‌ارزی مقدار و ارجاع و مقادیر truthy/falsy را می‌آموزید.",
        ["typeof null: نوع داده موردنظر را تعریف و با typeof یا عملیات مناسب بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "typeof null: تفاوت کپی مقدار اولیه با کپی ارجاع شیء را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک مقدار را به رشته، عدد و بولین تبدیل کنید و نتیجه را ببینید."],
        "const empty = null;\nconsole.log(empty);\nconsole.log(typeof empty);\nconsole.log(empty === null);\n// JavaScript lesson 117: typeof null",
        "خروجی نمونه:\nnull\nobject\ntrue\nنکته: typeof null در JavaScript تاریخی object است اما null یک مقدار اولیه است.",
        "برای تبدیل امن، از Number()، String() و Boolean() استفاده کنید و از coercion پنهانی پرهیز کنید.",
        "javascript");

    add(118,
        "typeof undefined",
        "این درس به موضوع «typeof undefined» در بخش انواع داده می‌پردازد. انواع اولیه و مرجع، typeof، تبدیل‌های صریح و ضمنی، هم‌ارزی مقدار و ارجاع و مقادیر truthy/falsy را می‌آموزید.",
        ["typeof undefined: نوع داده موردنظر را تعریف و با typeof یا عملیات مناسب بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "typeof undefined: تفاوت کپی مقدار اولیه با کپی ارجاع شیء را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک مقدار را به رشته، عدد و بولین تبدیل کنید و نتیجه را ببینید."],
        "let value;\nconsole.log(value);\nconsole.log(typeof value);\n// JavaScript lesson 118: typeof undefined",
        "خروجی نمونه:\nundefined\nundefined\nنکته: خروجی مثال درس «typeof undefined» را با مفهوم آن مقایسه کنید.",
        "برای تبدیل امن، از Number()، String() و Boolean() استفاده کنید و از coercion پنهانی پرهیز کنید.",
        "javascript");

    add(119,
        "Checking Data Types",
        "این درس به موضوع «Checking Data Types» در بخش انواع داده می‌پردازد. انواع اولیه و مرجع، typeof، تبدیل‌های صریح و ضمنی، هم‌ارزی مقدار و ارجاع و مقادیر truthy/falsy را می‌آموزید.",
        ["Checking Data Types: نوع داده موردنظر را تعریف و با typeof یا عملیات مناسب بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Checking Data Types: تفاوت کپی مقدار اولیه با کپی ارجاع شیء را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک مقدار را به رشته، عدد و بولین تبدیل کنید و نتیجه را ببینید."],
        "const samples = [42, 'text', true, undefined, null, 10n, Symbol('id'), {}, []];\nfor (const value of samples) {\n  console.log(typeof value, value);\n}\n// JavaScript lesson 119: Checking Data Types",
        "خروجی نمونه:\nnumber 42\nstring text\nboolean true\nundefined undefined\nobject null\nbigint 10\nsymbol Symbol(id)\nobject [object Object]\nobject \nنکته: خروجی مثال درس «Checking Data Types» را با مفهوم آن مقایسه کنید.",
        "برای تبدیل امن، از Number()، String() و Boolean() استفاده کنید و از coercion پنهانی پرهیز کنید.",
        "javascript");

    add(120,
        "Data Type Conversion",
        "این درس به موضوع «Data Type Conversion» در بخش انواع داده می‌پردازد. انواع اولیه و مرجع، typeof، تبدیل‌های صریح و ضمنی، هم‌ارزی مقدار و ارجاع و مقادیر truthy/falsy را می‌آموزید.",
        ["Data Type Conversion: نوع داده موردنظر را تعریف و با typeof یا عملیات مناسب بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Data Type Conversion: تفاوت کپی مقدار اولیه با کپی ارجاع شیء را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک مقدار را به رشته، عدد و بولین تبدیل کنید و نتیجه را ببینید."],
        "console.log(Number('42') + 1);\nconsole.log('5' * 2);\nconsole.log(String(100) + ' units');\nconsole.log(Boolean(0), Boolean('JS'));\n// JavaScript lesson 120: Data Type Conversion",
        "خروجی نمونه:\n43\n10\n100 units\nfalse true\nنکته: خروجی مثال درس «Data Type Conversion» را با مفهوم آن مقایسه کنید.",
        "برای تبدیل امن، از Number()، String() و Boolean() استفاده کنید و از coercion پنهانی پرهیز کنید.",
        "javascript");

    add(121,
        "Explicit Type Conversion",
        "این درس به موضوع «Explicit Type Conversion» در بخش انواع داده می‌پردازد. انواع اولیه و مرجع، typeof، تبدیل‌های صریح و ضمنی، هم‌ارزی مقدار و ارجاع و مقادیر truthy/falsy را می‌آموزید.",
        ["Explicit Type Conversion: نوع داده موردنظر را تعریف و با typeof یا عملیات مناسب بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Explicit Type Conversion: تفاوت کپی مقدار اولیه با کپی ارجاع شیء را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک مقدار را به رشته، عدد و بولین تبدیل کنید و نتیجه را ببینید."],
        "console.log(Number('42') + 1);\nconsole.log('5' * 2);\nconsole.log(String(100) + ' units');\nconsole.log(Boolean(0), Boolean('JS'));\n// JavaScript lesson 121: Explicit Type Conversion",
        "خروجی نمونه:\n43\n10\n100 units\nfalse true\nنکته: خروجی مثال درس «Explicit Type Conversion» را با مفهوم آن مقایسه کنید.",
        "برای تبدیل امن، از Number()، String() و Boolean() استفاده کنید و از coercion پنهانی پرهیز کنید.",
        "javascript");

    add(122,
        "Implicit Type Conversion",
        "این درس به موضوع «Implicit Type Conversion» در بخش انواع داده می‌پردازد. انواع اولیه و مرجع، typeof، تبدیل‌های صریح و ضمنی، هم‌ارزی مقدار و ارجاع و مقادیر truthy/falsy را می‌آموزید.",
        ["Implicit Type Conversion: نوع داده موردنظر را تعریف و با typeof یا عملیات مناسب بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Implicit Type Conversion: تفاوت کپی مقدار اولیه با کپی ارجاع شیء را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک مقدار را به رشته، عدد و بولین تبدیل کنید و نتیجه را ببینید."],
        "console.log(Number('42') + 1);\nconsole.log('5' * 2);\nconsole.log(String(100) + ' units');\nconsole.log(Boolean(0), Boolean('JS'));\n// JavaScript lesson 122: Implicit Type Conversion",
        "خروجی نمونه:\n43\n10\n100 units\nfalse true\nنکته: خروجی مثال درس «Implicit Type Conversion» را با مفهوم آن مقایسه کنید.",
        "برای تبدیل امن، از Number()، String() و Boolean() استفاده کنید و از coercion پنهانی پرهیز کنید.",
        "javascript");

    add(123,
        "Type Coercion",
        "این درس به موضوع «Type Coercion» در بخش انواع داده می‌پردازد. انواع اولیه و مرجع، typeof، تبدیل‌های صریح و ضمنی، هم‌ارزی مقدار و ارجاع و مقادیر truthy/falsy را می‌آموزید.",
        ["Type Coercion: نوع داده موردنظر را تعریف و با typeof یا عملیات مناسب بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Type Coercion: تفاوت کپی مقدار اولیه با کپی ارجاع شیء را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک مقدار را به رشته، عدد و بولین تبدیل کنید و نتیجه را ببینید."],
        "console.log(Number('42') + 1);\nconsole.log('5' * 2);\nconsole.log(String(100) + ' units');\nconsole.log(Boolean(0), Boolean('JS'));\n// JavaScript lesson 123: Type Coercion",
        "خروجی نمونه:\n43\n10\n100 units\nfalse true\nنکته: خروجی مثال درس «Type Coercion» را با مفهوم آن مقایسه کنید.",
        "برای تبدیل امن، از Number()، String() و Boolean() استفاده کنید و از coercion پنهانی پرهیز کنید.",
        "javascript");

    add(124,
        "String Conversion",
        "این درس به موضوع «String Conversion» در بخش انواع داده می‌پردازد. انواع اولیه و مرجع، typeof، تبدیل‌های صریح و ضمنی، هم‌ارزی مقدار و ارجاع و مقادیر truthy/falsy را می‌آموزید.",
        ["String Conversion: نوع داده موردنظر را تعریف و با typeof یا عملیات مناسب بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "String Conversion: تفاوت کپی مقدار اولیه با کپی ارجاع شیء را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک مقدار را به رشته، عدد و بولین تبدیل کنید و نتیجه را ببینید."],
        "const value = 2026;\nconsole.log(String(value));\nconsole.log(typeof String(value));\n// JavaScript lesson 124: String Conversion",
        "خروجی نمونه:\n2026\nstring\nنکته: خروجی مثال درس «String Conversion» را با مفهوم آن مقایسه کنید.",
        "برای تبدیل امن، از Number()، String() و Boolean() استفاده کنید و از coercion پنهانی پرهیز کنید.",
        "javascript");

    add(125,
        "Number Conversion",
        "این درس به موضوع «Number Conversion» در بخش انواع داده می‌پردازد. انواع اولیه و مرجع، typeof، تبدیل‌های صریح و ضمنی، هم‌ارزی مقدار و ارجاع و مقادیر truthy/falsy را می‌آموزید.",
        ["Number Conversion: نوع داده موردنظر را تعریف و با typeof یا عملیات مناسب بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Number Conversion: تفاوت کپی مقدار اولیه با کپی ارجاع شیء را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک مقدار را به رشته، عدد و بولین تبدیل کنید و نتیجه را ببینید."],
        "console.log(Number('123'));\nconsole.log(Number(''));\nconsole.log(Number('abc'));\n// JavaScript lesson 125: Number Conversion",
        "خروجی نمونه:\n123\n0\nNaN\nنکته: خروجی مثال درس «Number Conversion» را با مفهوم آن مقایسه کنید.",
        "برای تبدیل امن، از Number()، String() و Boolean() استفاده کنید و از coercion پنهانی پرهیز کنید.",
        "javascript");

    add(126,
        "Boolean Conversion",
        "این درس به موضوع «Boolean Conversion» در بخش انواع داده می‌پردازد. انواع اولیه و مرجع، typeof، تبدیل‌های صریح و ضمنی، هم‌ارزی مقدار و ارجاع و مقادیر truthy/falsy را می‌آموزید.",
        ["Boolean Conversion: نوع داده موردنظر را تعریف و با typeof یا عملیات مناسب بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Boolean Conversion: تفاوت کپی مقدار اولیه با کپی ارجاع شیء را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک مقدار را به رشته، عدد و بولین تبدیل کنید و نتیجه را ببینید."],
        "console.log(Boolean(0));\nconsole.log(Boolean(''));\nconsole.log(Boolean('false'));\nconsole.log(Boolean([]));\n// JavaScript lesson 126: Boolean Conversion",
        "خروجی نمونه:\nfalse\nfalse\ntrue\ntrue\nنکته: خروجی مثال درس «Boolean Conversion» را با مفهوم آن مقایسه کنید.",
        "برای تبدیل امن، از Number()، String() و Boolean() استفاده کنید و از coercion پنهانی پرهیز کنید.",
        "javascript");

    add(127,
        "parseInt()",
        "این درس به موضوع «parseInt()» در بخش انواع داده می‌پردازد. انواع اولیه و مرجع، typeof، تبدیل‌های صریح و ضمنی، هم‌ارزی مقدار و ارجاع و مقادیر truthy/falsy را می‌آموزید.",
        ["parseInt(): نوع داده موردنظر را تعریف و با typeof یا عملیات مناسب بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "parseInt(): تفاوت کپی مقدار اولیه با کپی ارجاع شیء را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک مقدار را به رشته، عدد و بولین تبدیل کنید و نتیجه را ببینید."],
        "console.log(parseInt('42px', 10));\nconsole.log(parseInt('ff', 16));\nconsole.log(parseInt('3.14', 10));\n// JavaScript lesson 127: parseInt()",
        "خروجی نمونه:\n42\n255\n3\nنکته: خروجی مثال درس «parseInt()» را با مفهوم آن مقایسه کنید.",
        "برای تبدیل امن، از Number()، String() و Boolean() استفاده کنید و از coercion پنهانی پرهیز کنید.",
        "javascript");

    add(128,
        "parseFloat()",
        "این درس به موضوع «parseFloat()» در بخش انواع داده می‌پردازد. انواع اولیه و مرجع، typeof، تبدیل‌های صریح و ضمنی، هم‌ارزی مقدار و ارجاع و مقادیر truthy/falsy را می‌آموزید.",
        ["parseFloat(): نوع داده موردنظر را تعریف و با typeof یا عملیات مناسب بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "parseFloat(): تفاوت کپی مقدار اولیه با کپی ارجاع شیء را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک مقدار را به رشته، عدد و بولین تبدیل کنید و نتیجه را ببینید."],
        "console.log(parseFloat('3.14rem'));\nconsole.log(parseFloat('12.5'));\nconsole.log(parseFloat('abc'));\n// JavaScript lesson 128: parseFloat()",
        "خروجی نمونه:\n3.14\n12.5\nNaN\nنکته: خروجی مثال درس «parseFloat()» را با مفهوم آن مقایسه کنید.",
        "برای تبدیل امن، از Number()، String() و Boolean() استفاده کنید و از coercion پنهانی پرهیز کنید.",
        "javascript");

    add(129,
        "Number()",
        "این درس به موضوع «Number()» در بخش انواع داده می‌پردازد. انواع اولیه و مرجع، typeof، تبدیل‌های صریح و ضمنی، هم‌ارزی مقدار و ارجاع و مقادیر truthy/falsy را می‌آموزید.",
        ["Number(): نوع داده موردنظر را تعریف و با typeof یا عملیات مناسب بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Number(): تفاوت کپی مقدار اولیه با کپی ارجاع شیء را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک مقدار را به رشته، عدد و بولین تبدیل کنید و نتیجه را ببینید."],
        "console.log(Number('123'));\nconsole.log(Number(''));\nconsole.log(Number('abc'));\n// JavaScript lesson 129: Number()",
        "خروجی نمونه:\n123\n0\nNaN\nنکته: خروجی مثال درس «Number()» را با مفهوم آن مقایسه کنید.",
        "برای تبدیل امن، از Number()، String() و Boolean() استفاده کنید و از coercion پنهانی پرهیز کنید.",
        "javascript");

    add(130,
        "String()",
        "این درس به موضوع «String()» در بخش انواع داده می‌پردازد. انواع اولیه و مرجع، typeof، تبدیل‌های صریح و ضمنی، هم‌ارزی مقدار و ارجاع و مقادیر truthy/falsy را می‌آموزید.",
        ["String(): نوع داده موردنظر را تعریف و با typeof یا عملیات مناسب بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "String(): تفاوت کپی مقدار اولیه با کپی ارجاع شیء را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک مقدار را به رشته، عدد و بولین تبدیل کنید و نتیجه را ببینید."],
        "const value = 2026;\nconsole.log(String(value));\nconsole.log(typeof String(value));\n// JavaScript lesson 130: String()",
        "خروجی نمونه:\n2026\nstring\nنکته: خروجی مثال درس «String()» را با مفهوم آن مقایسه کنید.",
        "برای تبدیل امن، از Number()، String() و Boolean() استفاده کنید و از coercion پنهانی پرهیز کنید.",
        "javascript");

    add(131,
        "Boolean()",
        "این درس به موضوع «Boolean()» در بخش انواع داده می‌پردازد. انواع اولیه و مرجع، typeof، تبدیل‌های صریح و ضمنی، هم‌ارزی مقدار و ارجاع و مقادیر truthy/falsy را می‌آموزید.",
        ["Boolean(): نوع داده موردنظر را تعریف و با typeof یا عملیات مناسب بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Boolean(): تفاوت کپی مقدار اولیه با کپی ارجاع شیء را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک مقدار را به رشته، عدد و بولین تبدیل کنید و نتیجه را ببینید."],
        "const isActive = true;\nconst isDeleted = false;\nconsole.log(typeof isActive, isActive, isDeleted);\n// JavaScript lesson 131: Boolean()",
        "خروجی نمونه:\nboolean true false\nنکته: خروجی مثال درس «Boolean()» را با مفهوم آن مقایسه کنید.",
        "برای تبدیل امن، از Number()، String() و Boolean() استفاده کنید و از coercion پنهانی پرهیز کنید.",
        "javascript");

    add(132,
        "Object Wrappers",
        "این درس به موضوع «Object Wrappers» در بخش انواع داده می‌پردازد. انواع اولیه و مرجع، typeof، تبدیل‌های صریح و ضمنی، هم‌ارزی مقدار و ارجاع و مقادیر truthy/falsy را می‌آموزید.",
        ["Object Wrappers: نوع داده موردنظر را تعریف و با typeof یا عملیات مناسب بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Object Wrappers: تفاوت کپی مقدار اولیه با کپی ارجاع شیء را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک مقدار را به رشته، عدد و بولین تبدیل کنید و نتیجه را ببینید."],
        "const wrapped = new Number(5);\nconsole.log(typeof wrapped, wrapped.valueOf());\nconsole.log(typeof Number('5'));\n// JavaScript lesson 132: Object Wrappers",
        "خروجی نمونه:\nobject 5\nnumber\nنکته: خروجی مثال درس «Object Wrappers» را با مفهوم آن مقایسه کنید.",
        "برای تبدیل امن، از Number()، String() و Boolean() استفاده کنید و از coercion پنهانی پرهیز کنید.",
        "javascript");

    add(133,
        "Truthy Values",
        "این درس به موضوع «Truthy Values» در بخش انواع داده می‌پردازد. انواع اولیه و مرجع، typeof، تبدیل‌های صریح و ضمنی، هم‌ارزی مقدار و ارجاع و مقادیر truthy/falsy را می‌آموزید.",
        ["Truthy Values: نوع داده موردنظر را تعریف و با typeof یا عملیات مناسب بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Truthy Values: تفاوت کپی مقدار اولیه با کپی ارجاع شیء را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک مقدار را به رشته، عدد و بولین تبدیل کنید و نتیجه را ببینید."],
        "const truthy = [1, 'text', true, [], {}, '0', 'false'];\ntruthy.forEach(v => console.log(v, Boolean(v)));\n// JavaScript lesson 133: Truthy Values",
        "خروجی نمونه:\n1 true\ntext true\ntrue true\n[] true\n{} true\n0 true\nfalse true\nنکته: خروجی مثال درس «Truthy Values» را با مفهوم آن مقایسه کنید.",
        "برای تبدیل امن، از Number()، String() و Boolean() استفاده کنید و از coercion پنهانی پرهیز کنید.",
        "javascript");

    add(134,
        "Falsy Values",
        "این درس به موضوع «Falsy Values» در بخش انواع داده می‌پردازد. انواع اولیه و مرجع، typeof، تبدیل‌های صریح و ضمنی، هم‌ارزی مقدار و ارجاع و مقادیر truthy/falsy را می‌آموزید.",
        ["Falsy Values: نوع داده موردنظر را تعریف و با typeof یا عملیات مناسب بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Falsy Values: تفاوت کپی مقدار اولیه با کپی ارجاع شیء را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک مقدار را به رشته، عدد و بولین تبدیل کنید و نتیجه را ببینید."],
        "const falsy = [false, 0, -0, 0n, '', null, undefined, NaN];\nfalsy.forEach(v => console.log(String(v), Boolean(v)));\n// JavaScript lesson 134: Falsy Values",
        "خروجی نمونه:\nfalse false\n0 false\n0 false\n0 false\n false\nnull false\nundefined false\nNaN false\nنکته: خروجی مثال درس «Falsy Values» را با مفهوم آن مقایسه کنید.",
        "برای تبدیل امن، از Number()، String() و Boolean() استفاده کنید و از coercion پنهانی پرهیز کنید.",
        "javascript");

    add(135,
        "Nullish Values",
        "این درس به موضوع «Nullish Values» در بخش انواع داده می‌پردازد. انواع اولیه و مرجع، typeof، تبدیل‌های صریح و ضمنی، هم‌ارزی مقدار و ارجاع و مقادیر truthy/falsy را می‌آموزید.",
        ["Nullish Values: نوع داده موردنظر را تعریف و با typeof یا عملیات مناسب بررسی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Nullish Values: تفاوت کپی مقدار اولیه با کپی ارجاع شیء را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک مقدار را به رشته، عدد و بولین تبدیل کنید و نتیجه را ببینید."],
        "const a = null;\nconst b = undefined;\nconsole.log(a ?? 'default for null');\nconsole.log(b ?? 'default for undefined');\nconsole.log(0 ?? 'kept because 0 is not nullish');\n// JavaScript lesson 135: Nullish Values",
        "خروجی نمونه:\ndefault for null\ndefault for undefined\n0\nنکته: خروجی مثال درس «Nullish Values» را با مفهوم آن مقایسه کنید.",
        "برای تبدیل امن، از Number()، String() و Boolean() استفاده کنید و از coercion پنهانی پرهیز کنید.",
        "javascript");

})();
