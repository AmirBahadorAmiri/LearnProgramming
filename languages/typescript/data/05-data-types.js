(function () {
    const add = typescriptGroup("05. Data Types");

    add(71,
        "Introduction to Types",
        "Introduction to Types: سیستم نوع TypeScript از نوع‌های پایه، اشیاء، literal typeها و قواعد سازگاری ساختاری تشکیل شده است.",
        ["Introduction to Types: string و number و boolean و bigint و symbol و null و undefined نوع‌های پایه‌اند و object مجموعه‌ای از ویژگی‌های نوع‌دار است.", "Introduction to Types: TypeScript ساختاری است: یک شیء وقتی با نوعی سازگار است که شکل ویژگی‌هایش مطابقت داشته باشد، نه فقط نامش.", "این درس بخشی از «05. Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Introduction to Types\nconst name: string = \"Ali\";\nconst age = 20;\nconst active: boolean = true;\nconsole.log(name, age, active);",
        "Ali 20 true",
        "نوع‌ها را از داده‌های واقعی استنتاج کن و فقط در مرزهای ماژول یا API نوع صریح بنویس. (تمرین «Introduction to Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(72,
        "Primitive Types",
        "Primitive Types: سیستم نوع TypeScript از نوع‌های پایه، اشیاء، literal typeها و قواعد سازگاری ساختاری تشکیل شده است.",
        ["Primitive Types: string و number و boolean و bigint و symbol و null و undefined نوع‌های پایه‌اند و object مجموعه‌ای از ویژگی‌های نوع‌دار است.", "Primitive Types: TypeScript ساختاری است: یک شیء وقتی با نوعی سازگار است که شکل ویژگی‌هایش مطابقت داشته باشد، نه فقط نامش.", "این درس بخشی از «05. Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Primitive Types\nconst name: string = \"Ali\";\nconst age = 20;\nconst active: boolean = true;\nconsole.log(name, age, active);",
        "Ali 20 true",
        "نوع‌ها را از داده‌های واقعی استنتاج کن و فقط در مرزهای ماژول یا API نوع صریح بنویس. (تمرین «Primitive Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(73,
        "string",
        "string: سیستم نوع TypeScript از نوع‌های پایه، اشیاء، literal typeها و قواعد سازگاری ساختاری تشکیل شده است.",
        ["string: string و number و boolean و bigint و symbol و null و undefined نوع‌های پایه‌اند و object مجموعه‌ای از ویژگی‌های نوع‌دار است.", "string: TypeScript ساختاری است: یک شیء وقتی با نوعی سازگار است که شکل ویژگی‌هایش مطابقت داشته باشد، نه فقط نامش.", "این درس بخشی از «05. Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// string\nconst language: string = \"TypeScript\";\nconst version: number = 5;\nconst isTyped: boolean = true;\nconsole.log(language, version, isTyped);",
        "TypeScript 5 true",
        "نوع‌ها را از داده‌های واقعی استنتاج کن و فقط در مرزهای ماژول یا API نوع صریح بنویس. (تمرین «string» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(74,
        "number",
        "number: سیستم نوع TypeScript از نوع‌های پایه، اشیاء، literal typeها و قواعد سازگاری ساختاری تشکیل شده است.",
        ["number: string و number و boolean و bigint و symbol و null و undefined نوع‌های پایه‌اند و object مجموعه‌ای از ویژگی‌های نوع‌دار است.", "number: TypeScript ساختاری است: یک شیء وقتی با نوعی سازگار است که شکل ویژگی‌هایش مطابقت داشته باشد، نه فقط نامش.", "این درس بخشی از «05. Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// number\nconst language: string = \"TypeScript\";\nconst version: number = 5;\nconst isTyped: boolean = true;\nconsole.log(language, version, isTyped);",
        "TypeScript 5 true",
        "نوع‌ها را از داده‌های واقعی استنتاج کن و فقط در مرزهای ماژول یا API نوع صریح بنویس. (تمرین «number» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(75,
        "boolean",
        "boolean: سیستم نوع TypeScript از نوع‌های پایه، اشیاء، literal typeها و قواعد سازگاری ساختاری تشکیل شده است.",
        ["boolean: string و number و boolean و bigint و symbol و null و undefined نوع‌های پایه‌اند و object مجموعه‌ای از ویژگی‌های نوع‌دار است.", "boolean: TypeScript ساختاری است: یک شیء وقتی با نوعی سازگار است که شکل ویژگی‌هایش مطابقت داشته باشد، نه فقط نامش.", "این درس بخشی از «05. Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// boolean\nconst language: string = \"TypeScript\";\nconst version: number = 5;\nconst isTyped: boolean = true;\nconsole.log(language, version, isTyped);",
        "TypeScript 5 true",
        "نوع‌ها را از داده‌های واقعی استنتاج کن و فقط در مرزهای ماژول یا API نوع صریح بنویس. (تمرین «boolean» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(76,
        "bigint",
        "bigint: سیستم نوع TypeScript از نوع‌های پایه، اشیاء، literal typeها و قواعد سازگاری ساختاری تشکیل شده است.",
        ["bigint: string و number و boolean و bigint و symbol و null و undefined نوع‌های پایه‌اند و object مجموعه‌ای از ویژگی‌های نوع‌دار است.", "bigint: TypeScript ساختاری است: یک شیء وقتی با نوعی سازگار است که شکل ویژگی‌هایش مطابقت داشته باشد، نه فقط نامش.", "این درس بخشی از «05. Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// bigint\nconst big: bigint = 9007199254740993n;\nconst id: symbol = Symbol(\"id\");\nconsole.log(big, typeof id);",
        "9007199254740993 symbol",
        "نوع‌ها را از داده‌های واقعی استنتاج کن و فقط در مرزهای ماژول یا API نوع صریح بنویس. (تمرین «bigint» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(77,
        "symbol",
        "symbol: سیستم نوع TypeScript از نوع‌های پایه، اشیاء، literal typeها و قواعد سازگاری ساختاری تشکیل شده است.",
        ["symbol: string و number و boolean و bigint و symbol و null و undefined نوع‌های پایه‌اند و object مجموعه‌ای از ویژگی‌های نوع‌دار است.", "symbol: TypeScript ساختاری است: یک شیء وقتی با نوعی سازگار است که شکل ویژگی‌هایش مطابقت داشته باشد، نه فقط نامش.", "این درس بخشی از «05. Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// symbol\nconst big: bigint = 9007199254740993n;\nconst id: symbol = Symbol(\"id\");\nconsole.log(big, typeof id);",
        "9007199254740993 symbol",
        "نوع‌ها را از داده‌های واقعی استنتاج کن و فقط در مرزهای ماژول یا API نوع صریح بنویس. (تمرین «symbol» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(78,
        "null",
        "null: سیستم نوع TypeScript از نوع‌های پایه، اشیاء، literal typeها و قواعد سازگاری ساختاری تشکیل شده است.",
        ["null: string و number و boolean و bigint و symbol و null و undefined نوع‌های پایه‌اند و object مجموعه‌ای از ویژگی‌های نوع‌دار است.", "null: TypeScript ساختاری است: یک شیء وقتی با نوعی سازگار است که شکل ویژگی‌هایش مطابقت داشته باشد، نه فقط نامش.", "این درس بخشی از «05. Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// null\nconst empty: null = null;\nconst missing: undefined = undefined;\nconsole.log(empty, missing);",
        "null undefined",
        "نوع‌ها را از داده‌های واقعی استنتاج کن و فقط در مرزهای ماژول یا API نوع صریح بنویس. (تمرین «null» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(79,
        "undefined",
        "undefined: سیستم نوع TypeScript از نوع‌های پایه، اشیاء، literal typeها و قواعد سازگاری ساختاری تشکیل شده است.",
        ["undefined: string و number و boolean و bigint و symbol و null و undefined نوع‌های پایه‌اند و object مجموعه‌ای از ویژگی‌های نوع‌دار است.", "undefined: TypeScript ساختاری است: یک شیء وقتی با نوعی سازگار است که شکل ویژگی‌هایش مطابقت داشته باشد، نه فقط نامش.", "این درس بخشی از «05. Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// undefined\nconst empty: null = null;\nconst missing: undefined = undefined;\nconsole.log(empty, missing);",
        "null undefined",
        "نوع‌ها را از داده‌های واقعی استنتاج کن و فقط در مرزهای ماژول یا API نوع صریح بنویس. (تمرین «undefined» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(80,
        "Object Types",
        "Object Types: سیستم نوع TypeScript از نوع‌های پایه، اشیاء، literal typeها و قواعد سازگاری ساختاری تشکیل شده است.",
        ["Object Types: string و number و boolean و bigint و symbol و null و undefined نوع‌های پایه‌اند و object مجموعه‌ای از ویژگی‌های نوع‌دار است.", "Object Types: TypeScript ساختاری است: یک شیء وقتی با نوعی سازگار است که شکل ویژگی‌هایش مطابقت داشته باشد، نه فقط نامش.", "این درس بخشی از «05. Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Object Types\nconst point: { x: number; y: number } = { x: 2, y: 3 };\nconsole.log(point.x + point.y);",
        "5",
        "نوع‌ها را از داده‌های واقعی استنتاج کن و فقط در مرزهای ماژول یا API نوع صریح بنویس. (تمرین «Object Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(81,
        "Type Annotations",
        "Type Annotations: سیستم نوع TypeScript از نوع‌های پایه، اشیاء، literal typeها و قواعد سازگاری ساختاری تشکیل شده است.",
        ["Type Annotations: string و number و boolean و bigint و symbol و null و undefined نوع‌های پایه‌اند و object مجموعه‌ای از ویژگی‌های نوع‌دار است.", "Type Annotations: TypeScript ساختاری است: یک شیء وقتی با نوعی سازگار است که شکل ویژگی‌هایش مطابقت داشته باشد، نه فقط نامش.", "این درس بخشی از «05. Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Annotations\nconst name: string = \"Ali\";\nconst age = 20;\nconst active: boolean = true;\nconsole.log(name, age, active);",
        "Ali 20 true",
        "نوع‌ها را از داده‌های واقعی استنتاج کن و فقط در مرزهای ماژول یا API نوع صریح بنویس. (تمرین «Type Annotations» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(82,
        "Type Inference",
        "Type Inference: سیستم نوع TypeScript از نوع‌های پایه، اشیاء، literal typeها و قواعد سازگاری ساختاری تشکیل شده است.",
        ["Type Inference: string و number و boolean و bigint و symbol و null و undefined نوع‌های پایه‌اند و object مجموعه‌ای از ویژگی‌های نوع‌دار است.", "Type Inference: TypeScript ساختاری است: یک شیء وقتی با نوعی سازگار است که شکل ویژگی‌هایش مطابقت داشته باشد، نه فقط نامش.", "این درس بخشی از «05. Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Inference\nconst name: string = \"Ali\";\nconst age = 20;\nconst active: boolean = true;\nconsole.log(name, age, active);",
        "Ali 20 true",
        "نوع‌ها را از داده‌های واقعی استنتاج کن و فقط در مرزهای ماژول یا API نوع صریح بنویس. (تمرین «Type Inference» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(83,
        "Literal Types",
        "Literal Types: سیستم نوع TypeScript از نوع‌های پایه، اشیاء، literal typeها و قواعد سازگاری ساختاری تشکیل شده است.",
        ["Literal Types: string و number و boolean و bigint و symbol و null و undefined نوع‌های پایه‌اند و object مجموعه‌ای از ویژگی‌های نوع‌دار است.", "Literal Types: TypeScript ساختاری است: یک شیء وقتی با نوعی سازگار است که شکل ویژگی‌هایش مطابقت داشته باشد، نه فقط نامش.", "این درس بخشی از «05. Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Literal Types\nconst direction = \"left\" as const;\nlet flexible = \"left\";\nconsole.log(direction, flexible);",
        "left left",
        "نوع‌ها را از داده‌های واقعی استنتاج کن و فقط در مرزهای ماژول یا API نوع صریح بنویس. (تمرین «Literal Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(84,
        "Type Widening",
        "Type Widening: سیستم نوع TypeScript از نوع‌های پایه، اشیاء، literal typeها و قواعد سازگاری ساختاری تشکیل شده است.",
        ["Type Widening: string و number و boolean و bigint و symbol و null و undefined نوع‌های پایه‌اند و object مجموعه‌ای از ویژگی‌های نوع‌دار است.", "Type Widening: TypeScript ساختاری است: یک شیء وقتی با نوعی سازگار است که شکل ویژگی‌هایش مطابقت داشته باشد، نه فقط نامش.", "این درس بخشی از «05. Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Widening\nconst direction = \"left\" as const;\nlet flexible = \"left\";\nconsole.log(direction, flexible);",
        "left left",
        "نوع‌ها را از داده‌های واقعی استنتاج کن و فقط در مرزهای ماژول یا API نوع صریح بنویس. (تمرین «Type Widening» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(85,
        "Type Narrowing",
        "Type Narrowing: سیستم نوع TypeScript از نوع‌های پایه، اشیاء، literal typeها و قواعد سازگاری ساختاری تشکیل شده است.",
        ["Type Narrowing: string و number و boolean و bigint و symbol و null و undefined نوع‌های پایه‌اند و object مجموعه‌ای از ویژگی‌های نوع‌دار است.", "Type Narrowing: TypeScript ساختاری است: یک شیء وقتی با نوعی سازگار است که شکل ویژگی‌هایش مطابقت داشته باشد، نه فقط نامش.", "این درس بخشی از «05. Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Narrowing\nconst direction = \"left\" as const;\nlet flexible = \"left\";\nconsole.log(direction, flexible);",
        "left left",
        "نوع‌ها را از داده‌های واقعی استنتاج کن و فقط در مرزهای ماژول یا API نوع صریح بنویس. (تمرین «Type Narrowing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(86,
        "Type Compatibility",
        "Type Compatibility: سیستم نوع TypeScript از نوع‌های پایه، اشیاء، literal typeها و قواعد سازگاری ساختاری تشکیل شده است.",
        ["Type Compatibility: string و number و boolean و bigint و symbol و null و undefined نوع‌های پایه‌اند و object مجموعه‌ای از ویژگی‌های نوع‌دار است.", "Type Compatibility: TypeScript ساختاری است: یک شیء وقتی با نوعی سازگار است که شکل ویژگی‌هایش مطابقت داشته باشد، نه فقط نامش.", "این درس بخشی از «05. Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Compatibility\ninterface Named { name: string; }\nconst person = { name: \"Sara\", age: 25 };\nconst named: Named = person;\nconsole.log(named.name);",
        "Sara",
        "نوع‌ها را از داده‌های واقعی استنتاج کن و فقط در مرزهای ماژول یا API نوع صریح بنویس. (تمرین «Type Compatibility» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(87,
        "Structural Typing",
        "Structural Typing: سیستم نوع TypeScript از نوع‌های پایه، اشیاء، literal typeها و قواعد سازگاری ساختاری تشکیل شده است.",
        ["Structural Typing: string و number و boolean و bigint و symbol و null و undefined نوع‌های پایه‌اند و object مجموعه‌ای از ویژگی‌های نوع‌دار است.", "Structural Typing: TypeScript ساختاری است: یک شیء وقتی با نوعی سازگار است که شکل ویژگی‌هایش مطابقت داشته باشد، نه فقط نامش.", "این درس بخشی از «05. Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Structural Typing\ninterface Named { name: string; }\nconst person = { name: \"Sara\", age: 25 };\nconst named: Named = person;\nconsole.log(named.name);",
        "Sara",
        "نوع‌ها را از داده‌های واقعی استنتاج کن و فقط در مرزهای ماژول یا API نوع صریح بنویس. (تمرین «Structural Typing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(88,
        "Nominal Typing Concepts",
        "Nominal Typing Concepts: سیستم نوع TypeScript از نوع‌های پایه، اشیاء، literal typeها و قواعد سازگاری ساختاری تشکیل شده است.",
        ["Nominal Typing Concepts: string و number و boolean و bigint و symbol و null و undefined نوع‌های پایه‌اند و object مجموعه‌ای از ویژگی‌های نوع‌دار است.", "Nominal Typing Concepts: TypeScript ساختاری است: یک شیء وقتی با نوعی سازگار است که شکل ویژگی‌هایش مطابقت داشته باشد، نه فقط نامش.", "این درس بخشی از «05. Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Nominal Typing Concepts\ninterface Named { name: string; }\nconst person = { name: \"Sara\", age: 25 };\nconst named: Named = person;\nconsole.log(named.name);",
        "Sara",
        "نوع‌ها را از داده‌های واقعی استنتاج کن و فقط در مرزهای ماژول یا API نوع صریح بنویس. (تمرین «Nominal Typing Concepts» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(89,
        "Type Hierarchy",
        "Type Hierarchy: سیستم نوع TypeScript از نوع‌های پایه، اشیاء، literal typeها و قواعد سازگاری ساختاری تشکیل شده است.",
        ["Type Hierarchy: string و number و boolean و bigint و symbol و null و undefined نوع‌های پایه‌اند و object مجموعه‌ای از ویژگی‌های نوع‌دار است.", "Type Hierarchy: TypeScript ساختاری است: یک شیء وقتی با نوعی سازگار است که شکل ویژگی‌هایش مطابقت داشته باشد، نه فقط نامش.", "این درس بخشی از «05. Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Hierarchy\nlet value: unknown = \"hello\";\nif (typeof value === \"string\") {\n  console.log(value.toUpperCase());\n}",
        "HELLO",
        "نوع‌ها را از داده‌های واقعی استنتاج کن و فقط در مرزهای ماژول یا API نوع صریح بنویس. (تمرین «Type Hierarchy» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(90,
        "Type System Fundamentals",
        "Type System Fundamentals: سیستم نوع TypeScript از نوع‌های پایه، اشیاء، literal typeها و قواعد سازگاری ساختاری تشکیل شده است.",
        ["Type System Fundamentals: string و number و boolean و bigint و symbol و null و undefined نوع‌های پایه‌اند و object مجموعه‌ای از ویژگی‌های نوع‌دار است.", "Type System Fundamentals: TypeScript ساختاری است: یک شیء وقتی با نوعی سازگار است که شکل ویژگی‌هایش مطابقت داشته باشد، نه فقط نامش.", "این درس بخشی از «05. Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type System Fundamentals\nlet value: unknown = \"hello\";\nif (typeof value === \"string\") {\n  console.log(value.toUpperCase());\n}",
        "HELLO",
        "نوع‌ها را از داده‌های واقعی استنتاج کن و فقط در مرزهای ماژول یا API نوع صریح بنویس. (تمرین «Type System Fundamentals» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
