(function () {
    const add = typescriptGroup("15. Objects and Object Types");

    add(263,
        "Introduction to Objects",
        "Introduction to Objects: اشیاء و نوع‌های شیئی ستون مدل‌سازی داده در TypeScript هستند و ویژگی‌ها، متدها و امضاهای مختلف را توصیف می‌کنند.",
        ["Introduction to Objects: ویژگی‌های اختیاری، readonly، index signature و نوع‌های تودرتو شکل شیء را دقیق می‌کنند و excess property check از ویژگی‌های اضافه در literal تازه جلوگیری می‌کند.", "Introduction to Objects: Call signature و construct signature رفتار تابعی و سازنده را مدل می‌کنند و weak typeها نوع‌هایی با همهٔ ویژگی‌های اختیاری هستند.", "این درس بخشی از «15. Objects and Object Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Introduction to Objects\nconst point: { x: number; y: number } = { x: 2, y: 3 };\nconsole.log(point.x + point.y);",
        "5",
        "برای داده‌های بیرونی از interface یا type صریح استفاده کن و از any در تعریف ویژگی‌ها پرهیز کن. (تمرین «Introduction to Objects» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(264,
        "Object Literals",
        "Object Literals: اشیاء و نوع‌های شیئی ستون مدل‌سازی داده در TypeScript هستند و ویژگی‌ها، متدها و امضاهای مختلف را توصیف می‌کنند.",
        ["Object Literals: ویژگی‌های اختیاری، readonly، index signature و نوع‌های تودرتو شکل شیء را دقیق می‌کنند و excess property check از ویژگی‌های اضافه در literal تازه جلوگیری می‌کند.", "Object Literals: Call signature و construct signature رفتار تابعی و سازنده را مدل می‌کنند و weak typeها نوع‌هایی با همهٔ ویژگی‌های اختیاری هستند.", "این درس بخشی از «15. Objects and Object Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Object Literals\nconst point: { x: number; y: number } = { x: 2, y: 3 };\nconsole.log(point.x + point.y);",
        "5",
        "برای داده‌های بیرونی از interface یا type صریح استفاده کن و از any در تعریف ویژگی‌ها پرهیز کن. (تمرین «Object Literals» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(265,
        "Object Type Annotations",
        "Object Type Annotations: اشیاء و نوع‌های شیئی ستون مدل‌سازی داده در TypeScript هستند و ویژگی‌ها، متدها و امضاهای مختلف را توصیف می‌کنند.",
        ["Object Type Annotations: ویژگی‌های اختیاری، readonly، index signature و نوع‌های تودرتو شکل شیء را دقیق می‌کنند و excess property check از ویژگی‌های اضافه در literal تازه جلوگیری می‌کند.", "Object Type Annotations: Call signature و construct signature رفتار تابعی و سازنده را مدل می‌کنند و weak typeها نوع‌هایی با همهٔ ویژگی‌های اختیاری هستند.", "این درس بخشی از «15. Objects and Object Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Object Type Annotations\nconst point: { x: number; y: number } = { x: 2, y: 3 };\nconsole.log(point.x + point.y);",
        "5",
        "برای داده‌های بیرونی از interface یا type صریح استفاده کن و از any در تعریف ویژگی‌ها پرهیز کن. (تمرین «Object Type Annotations» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(266,
        "Object Properties",
        "Object Properties: اشیاء و نوع‌های شیئی ستون مدل‌سازی داده در TypeScript هستند و ویژگی‌ها، متدها و امضاهای مختلف را توصیف می‌کنند.",
        ["Object Properties: ویژگی‌های اختیاری، readonly، index signature و نوع‌های تودرتو شکل شیء را دقیق می‌کنند و excess property check از ویژگی‌های اضافه در literal تازه جلوگیری می‌کند.", "Object Properties: Call signature و construct signature رفتار تابعی و سازنده را مدل می‌کنند و weak typeها نوع‌هایی با همهٔ ویژگی‌های اختیاری هستند.", "این درس بخشی از «15. Objects and Object Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Object Properties\nconst point: { x: number; y: number } = { x: 2, y: 3 };\nconsole.log(point.x + point.y);",
        "5",
        "برای داده‌های بیرونی از interface یا type صریح استفاده کن و از any در تعریف ویژگی‌ها پرهیز کن. (تمرین «Object Properties» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(267,
        "Optional Properties",
        "Optional Properties: اشیاء و نوع‌های شیئی ستون مدل‌سازی داده در TypeScript هستند و ویژگی‌ها، متدها و امضاهای مختلف را توصیف می‌کنند.",
        ["Optional Properties: ویژگی‌های اختیاری، readonly، index signature و نوع‌های تودرتو شکل شیء را دقیق می‌کنند و excess property check از ویژگی‌های اضافه در literal تازه جلوگیری می‌کند.", "Optional Properties: Call signature و construct signature رفتار تابعی و سازنده را مدل می‌کنند و weak typeها نوع‌هایی با همهٔ ویژگی‌های اختیاری هستند.", "این درس بخشی از «15. Objects and Object Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Optional Properties\ninterface User { name: string; nickname?: string; }\nconst user: User = { name: \"Ali\" };\nconsole.log(user.nickname ?? \"none\");",
        "none",
        "برای داده‌های بیرونی از interface یا type صریح استفاده کن و از any در تعریف ویژگی‌ها پرهیز کن. (تمرین «Optional Properties» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(268,
        "Readonly Properties",
        "Readonly Properties: اشیاء و نوع‌های شیئی ستون مدل‌سازی داده در TypeScript هستند و ویژگی‌ها، متدها و امضاهای مختلف را توصیف می‌کنند.",
        ["Readonly Properties: ویژگی‌های اختیاری، readonly، index signature و نوع‌های تودرتو شکل شیء را دقیق می‌کنند و excess property check از ویژگی‌های اضافه در literal تازه جلوگیری می‌کند.", "Readonly Properties: Call signature و construct signature رفتار تابعی و سازنده را مدل می‌کنند و weak typeها نوع‌هایی با همهٔ ویژگی‌های اختیاری هستند.", "این درس بخشی از «15. Objects and Object Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Readonly Properties\ninterface Config { readonly host: string; port?: number; }\nconst config: Config = { host: \"localhost\" };\nconsole.log(config.host);",
        "localhost",
        "برای داده‌های بیرونی از interface یا type صریح استفاده کن و از any در تعریف ویژگی‌ها پرهیز کن. (تمرین «Readonly Properties» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(269,
        "Property Modifiers",
        "Property Modifiers: اشیاء و نوع‌های شیئی ستون مدل‌سازی داده در TypeScript هستند و ویژگی‌ها، متدها و امضاهای مختلف را توصیف می‌کنند.",
        ["Property Modifiers: ویژگی‌های اختیاری، readonly، index signature و نوع‌های تودرتو شکل شیء را دقیق می‌کنند و excess property check از ویژگی‌های اضافه در literal تازه جلوگیری می‌کند.", "Property Modifiers: Call signature و construct signature رفتار تابعی و سازنده را مدل می‌کنند و weak typeها نوع‌هایی با همهٔ ویژگی‌های اختیاری هستند.", "این درس بخشی از «15. Objects and Object Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Property Modifiers\ninterface Config { readonly host: string; port?: number; }\nconst config: Config = { host: \"localhost\" };\nconsole.log(config.host);",
        "localhost",
        "برای داده‌های بیرونی از interface یا type صریح استفاده کن و از any در تعریف ویژگی‌ها پرهیز کن. (تمرین «Property Modifiers» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(270,
        "Index Signatures",
        "Index Signatures: اشیاء و نوع‌های شیئی ستون مدل‌سازی داده در TypeScript هستند و ویژگی‌ها، متدها و امضاهای مختلف را توصیف می‌کنند.",
        ["Index Signatures: ویژگی‌های اختیاری، readonly، index signature و نوع‌های تودرتو شکل شیء را دقیق می‌کنند و excess property check از ویژگی‌های اضافه در literal تازه جلوگیری می‌کند.", "Index Signatures: Call signature و construct signature رفتار تابعی و سازنده را مدل می‌کنند و weak typeها نوع‌هایی با همهٔ ویژگی‌های اختیاری هستند.", "این درس بخشی از «15. Objects and Object Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Index Signatures\ninterface Dictionary { [key: string]: number; }\nconst scores: Dictionary = { math: 20, physics: 18 };\nconsole.log(scores.math);",
        "20",
        "برای داده‌های بیرونی از interface یا type صریح استفاده کن و از any در تعریف ویژگی‌ها پرهیز کن. (تمرین «Index Signatures» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(271,
        "String Index Signatures",
        "String Index Signatures: اشیاء و نوع‌های شیئی ستون مدل‌سازی داده در TypeScript هستند و ویژگی‌ها، متدها و امضاهای مختلف را توصیف می‌کنند.",
        ["String Index Signatures: ویژگی‌های اختیاری، readonly، index signature و نوع‌های تودرتو شکل شیء را دقیق می‌کنند و excess property check از ویژگی‌های اضافه در literal تازه جلوگیری می‌کند.", "String Index Signatures: Call signature و construct signature رفتار تابعی و سازنده را مدل می‌کنند و weak typeها نوع‌هایی با همهٔ ویژگی‌های اختیاری هستند.", "این درس بخشی از «15. Objects and Object Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// String Index Signatures\ninterface Dictionary { [key: string]: number; }\nconst scores: Dictionary = { math: 20, physics: 18 };\nconsole.log(scores.math);",
        "20",
        "برای داده‌های بیرونی از interface یا type صریح استفاده کن و از any در تعریف ویژگی‌ها پرهیز کن. (تمرین «String Index Signatures» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(272,
        "Number Index Signatures",
        "Number Index Signatures: اشیاء و نوع‌های شیئی ستون مدل‌سازی داده در TypeScript هستند و ویژگی‌ها، متدها و امضاهای مختلف را توصیف می‌کنند.",
        ["Number Index Signatures: ویژگی‌های اختیاری، readonly، index signature و نوع‌های تودرتو شکل شیء را دقیق می‌کنند و excess property check از ویژگی‌های اضافه در literal تازه جلوگیری می‌کند.", "Number Index Signatures: Call signature و construct signature رفتار تابعی و سازنده را مدل می‌کنند و weak typeها نوع‌هایی با همهٔ ویژگی‌های اختیاری هستند.", "این درس بخشی از «15. Objects and Object Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Number Index Signatures\ninterface List { [index: number]: string; }\nconst list: List = [\"a\", \"b\"];\nconsole.log(list[1]);",
        "b",
        "برای داده‌های بیرونی از interface یا type صریح استفاده کن و از any در تعریف ویژگی‌ها پرهیز کن. (تمرین «Number Index Signatures» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(273,
        "Symbol Index Signatures",
        "Symbol Index Signatures: اشیاء و نوع‌های شیئی ستون مدل‌سازی داده در TypeScript هستند و ویژگی‌ها، متدها و امضاهای مختلف را توصیف می‌کنند.",
        ["Symbol Index Signatures: ویژگی‌های اختیاری، readonly، index signature و نوع‌های تودرتو شکل شیء را دقیق می‌کنند و excess property check از ویژگی‌های اضافه در literal تازه جلوگیری می‌کند.", "Symbol Index Signatures: Call signature و construct signature رفتار تابعی و سازنده را مدل می‌کنند و weak typeها نوع‌هایی با همهٔ ویژگی‌های اختیاری هستند.", "این درس بخشی از «15. Objects and Object Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Symbol Index Signatures\nconst key: unique symbol = Symbol(\"key\");\ntype Dict = { [k: symbol]: string };\nconst dict: Dict = { [key]: \"ok\" };\nconsole.log(dict[key]);",
        "ok",
        "برای داده‌های بیرونی از interface یا type صریح استفاده کن و از any در تعریف ویژگی‌ها پرهیز کن. (تمرین «Symbol Index Signatures» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(274,
        "Nested Object Types",
        "Nested Object Types: اشیاء و نوع‌های شیئی ستون مدل‌سازی داده در TypeScript هستند و ویژگی‌ها، متدها و امضاهای مختلف را توصیف می‌کنند.",
        ["Nested Object Types: ویژگی‌های اختیاری، readonly، index signature و نوع‌های تودرتو شکل شیء را دقیق می‌کنند و excess property check از ویژگی‌های اضافه در literal تازه جلوگیری می‌کند.", "Nested Object Types: Call signature و construct signature رفتار تابعی و سازنده را مدل می‌کنند و weak typeها نوع‌هایی با همهٔ ویژگی‌های اختیاری هستند.", "این درس بخشی از «15. Objects and Object Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Nested Object Types\ninterface User { name: string; address: { city: string; }; }\nconst user: User = { name: \"Ali\", address: { city: \"Tehran\" } };\nconsole.log(user.address.city);",
        "Tehran",
        "برای داده‌های بیرونی از interface یا type صریح استفاده کن و از any در تعریف ویژگی‌ها پرهیز کن. (تمرین «Nested Object Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(275,
        "Object Type Inference",
        "Object Type Inference: اشیاء و نوع‌های شیئی ستون مدل‌سازی داده در TypeScript هستند و ویژگی‌ها، متدها و امضاهای مختلف را توصیف می‌کنند.",
        ["Object Type Inference: ویژگی‌های اختیاری، readonly، index signature و نوع‌های تودرتو شکل شیء را دقیق می‌کنند و excess property check از ویژگی‌های اضافه در literal تازه جلوگیری می‌کند.", "Object Type Inference: Call signature و construct signature رفتار تابعی و سازنده را مدل می‌کنند و weak typeها نوع‌هایی با همهٔ ویژگی‌های اختیاری هستند.", "این درس بخشی از «15. Objects and Object Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Object Type Inference\nconst point: { x: number; y: number } = { x: 2, y: 3 };\nconsole.log(point.x + point.y);",
        "5",
        "برای داده‌های بیرونی از interface یا type صریح استفاده کن و از any در تعریف ویژگی‌ها پرهیز کن. (تمرین «Object Type Inference» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(276,
        "Excess Property Checks",
        "Excess Property Checks: اشیاء و نوع‌های شیئی ستون مدل‌سازی داده در TypeScript هستند و ویژگی‌ها، متدها و امضاهای مختلف را توصیف می‌کنند.",
        ["Excess Property Checks: ویژگی‌های اختیاری، readonly، index signature و نوع‌های تودرتو شکل شیء را دقیق می‌کنند و excess property check از ویژگی‌های اضافه در literal تازه جلوگیری می‌کند.", "Excess Property Checks: Call signature و construct signature رفتار تابعی و سازنده را مدل می‌کنند و weak typeها نوع‌هایی با همهٔ ویژگی‌های اختیاری هستند.", "این درس بخشی از «15. Objects and Object Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Excess Property Checks\ntype User = { name: string };\nconst user: User = { name: \"Ali\" };\nconsole.log(user.name);",
        "Ali",
        "برای داده‌های بیرونی از interface یا type صریح استفاده کن و از any در تعریف ویژگی‌ها پرهیز کن. (تمرین «Excess Property Checks» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(277,
        "Fresh Object Literals",
        "Fresh Object Literals: اشیاء و نوع‌های شیئی ستون مدل‌سازی داده در TypeScript هستند و ویژگی‌ها، متدها و امضاهای مختلف را توصیف می‌کنند.",
        ["Fresh Object Literals: ویژگی‌های اختیاری، readonly، index signature و نوع‌های تودرتو شکل شیء را دقیق می‌کنند و excess property check از ویژگی‌های اضافه در literal تازه جلوگیری می‌کند.", "Fresh Object Literals: Call signature و construct signature رفتار تابعی و سازنده را مدل می‌کنند و weak typeها نوع‌هایی با همهٔ ویژگی‌های اختیاری هستند.", "این درس بخشی از «15. Objects and Object Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Fresh Object Literals\ntype User = { name: string };\nconst user: User = { name: \"Ali\" };\nconsole.log(user.name);",
        "Ali",
        "برای داده‌های بیرونی از interface یا type صریح استفاده کن و از any در تعریف ویژگی‌ها پرهیز کن. (تمرین «Fresh Object Literals» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(278,
        "Object Destructuring",
        "Object Destructuring: اشیاء و نوع‌های شیئی ستون مدل‌سازی داده در TypeScript هستند و ویژگی‌ها، متدها و امضاهای مختلف را توصیف می‌کنند.",
        ["Object Destructuring: ویژگی‌های اختیاری، readonly، index signature و نوع‌های تودرتو شکل شیء را دقیق می‌کنند و excess property check از ویژگی‌های اضافه در literal تازه جلوگیری می‌کند.", "Object Destructuring: Call signature و construct signature رفتار تابعی و سازنده را مدل می‌کنند و weak typeها نوع‌هایی با همهٔ ویژگی‌های اختیاری هستند.", "این درس بخشی از «15. Objects and Object Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Object Destructuring\nconst user = { name: \"Ali\", age: 20, city: \"Tehran\" };\nconst { name, ...rest } = user;\nconst copy = { ...rest, role: \"student\" };\nconsole.log(name, Object.keys(copy).join(\",\"));",
        "Ali age,city,role",
        "برای داده‌های بیرونی از interface یا type صریح استفاده کن و از any در تعریف ویژگی‌ها پرهیز کن. (تمرین «Object Destructuring» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(279,
        "Object Spread",
        "Object Spread: اشیاء و نوع‌های شیئی ستون مدل‌سازی داده در TypeScript هستند و ویژگی‌ها، متدها و امضاهای مختلف را توصیف می‌کنند.",
        ["Object Spread: ویژگی‌های اختیاری، readonly، index signature و نوع‌های تودرتو شکل شیء را دقیق می‌کنند و excess property check از ویژگی‌های اضافه در literal تازه جلوگیری می‌کند.", "Object Spread: Call signature و construct signature رفتار تابعی و سازنده را مدل می‌کنند و weak typeها نوع‌هایی با همهٔ ویژگی‌های اختیاری هستند.", "این درس بخشی از «15. Objects and Object Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Object Spread\nconst user = { name: \"Ali\", age: 20, city: \"Tehran\" };\nconst { name, ...rest } = user;\nconst copy = { ...rest, role: \"student\" };\nconsole.log(name, Object.keys(copy).join(\",\"));",
        "Ali age,city,role",
        "برای داده‌های بیرونی از interface یا type صریح استفاده کن و از any در تعریف ویژگی‌ها پرهیز کن. (تمرین «Object Spread» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(280,
        "Object Rest Properties",
        "Object Rest Properties: اشیاء و نوع‌های شیئی ستون مدل‌سازی داده در TypeScript هستند و ویژگی‌ها، متدها و امضاهای مختلف را توصیف می‌کنند.",
        ["Object Rest Properties: ویژگی‌های اختیاری، readonly، index signature و نوع‌های تودرتو شکل شیء را دقیق می‌کنند و excess property check از ویژگی‌های اضافه در literal تازه جلوگیری می‌کند.", "Object Rest Properties: Call signature و construct signature رفتار تابعی و سازنده را مدل می‌کنند و weak typeها نوع‌هایی با همهٔ ویژگی‌های اختیاری هستند.", "این درس بخشی از «15. Objects and Object Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Object Rest Properties\nconst user = { name: \"Ali\", age: 20, city: \"Tehran\" };\nconst { name, ...rest } = user;\nconst copy = { ...rest, role: \"student\" };\nconsole.log(name, Object.keys(copy).join(\",\"));",
        "Ali age,city,role",
        "برای داده‌های بیرونی از interface یا type صریح استفاده کن و از any در تعریف ویژگی‌ها پرهیز کن. (تمرین «Object Rest Properties» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(281,
        "Object Methods",
        "Object Methods: اشیاء و نوع‌های شیئی ستون مدل‌سازی داده در TypeScript هستند و ویژگی‌ها، متدها و امضاهای مختلف را توصیف می‌کنند.",
        ["Object Methods: ویژگی‌های اختیاری، readonly، index signature و نوع‌های تودرتو شکل شیء را دقیق می‌کنند و excess property check از ویژگی‌های اضافه در literal تازه جلوگیری می‌کند.", "Object Methods: Call signature و construct signature رفتار تابعی و سازنده را مدل می‌کنند و weak typeها نوع‌هایی با همهٔ ویژگی‌های اختیاری هستند.", "این درس بخشی از «15. Objects and Object Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Object Methods\ninterface Calculator { add(a: number, b: number): number; }\nconst calculator: Calculator = { add(a, b) { return a + b; } };\nconsole.log(calculator.add(2, 3));",
        "5",
        "برای داده‌های بیرونی از interface یا type صریح استفاده کن و از any در تعریف ویژگی‌ها پرهیز کن. (تمرین «Object Methods» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(282,
        "Method Signatures",
        "Method Signatures: اشیاء و نوع‌های شیئی ستون مدل‌سازی داده در TypeScript هستند و ویژگی‌ها، متدها و امضاهای مختلف را توصیف می‌کنند.",
        ["Method Signatures: ویژگی‌های اختیاری، readonly، index signature و نوع‌های تودرتو شکل شیء را دقیق می‌کنند و excess property check از ویژگی‌های اضافه در literal تازه جلوگیری می‌کند.", "Method Signatures: Call signature و construct signature رفتار تابعی و سازنده را مدل می‌کنند و weak typeها نوع‌هایی با همهٔ ویژگی‌های اختیاری هستند.", "این درس بخشی از «15. Objects and Object Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Method Signatures\ninterface Calculator { add(a: number, b: number): number; }\nconst calculator: Calculator = { add(a, b) { return a + b; } };\nconsole.log(calculator.add(2, 3));",
        "5",
        "برای داده‌های بیرونی از interface یا type صریح استفاده کن و از any در تعریف ویژگی‌ها پرهیز کن. (تمرین «Method Signatures» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(283,
        "Call Signatures",
        "Call Signatures: اشیاء و نوع‌های شیئی ستون مدل‌سازی داده در TypeScript هستند و ویژگی‌ها، متدها و امضاهای مختلف را توصیف می‌کنند.",
        ["Call Signatures: ویژگی‌های اختیاری، readonly، index signature و نوع‌های تودرتو شکل شیء را دقیق می‌کنند و excess property check از ویژگی‌های اضافه در literal تازه جلوگیری می‌کند.", "Call Signatures: Call signature و construct signature رفتار تابعی و سازنده را مدل می‌کنند و weak typeها نوع‌هایی با همهٔ ویژگی‌های اختیاری هستند.", "این درس بخشی از «15. Objects and Object Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Call Signatures\ninterface Logger { (message: string): void; }\nconst log: Logger = message => console.log(message);\nlog(\"hello\");",
        "hello",
        "برای داده‌های بیرونی از interface یا type صریح استفاده کن و از any در تعریف ویژگی‌ها پرهیز کن. (تمرین «Call Signatures» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(284,
        "Construct Signatures",
        "Construct Signatures: اشیاء و نوع‌های شیئی ستون مدل‌سازی داده در TypeScript هستند و ویژگی‌ها، متدها و امضاهای مختلف را توصیف می‌کنند.",
        ["Construct Signatures: ویژگی‌های اختیاری، readonly، index signature و نوع‌های تودرتو شکل شیء را دقیق می‌کنند و excess property check از ویژگی‌های اضافه در literal تازه جلوگیری می‌کند.", "Construct Signatures: Call signature و construct signature رفتار تابعی و سازنده را مدل می‌کنند و weak typeها نوع‌هایی با همهٔ ویژگی‌های اختیاری هستند.", "این درس بخشی از «15. Objects and Object Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Construct Signatures\ninterface PointConstructor { new (x: number, y: number): { x: number; y: number }; }\nconst Point: PointConstructor = class { constructor(public x: number, public y: number) {} };\nconst point = new Point(1, 2);\nconsole.log(point.x + point.y);",
        "3",
        "برای داده‌های بیرونی از interface یا type صریح استفاده کن و از any در تعریف ویژگی‌ها پرهیز کن. (تمرین «Construct Signatures» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(285,
        "Object Type Compatibility",
        "Object Type Compatibility: اشیاء و نوع‌های شیئی ستون مدل‌سازی داده در TypeScript هستند و ویژگی‌ها، متدها و امضاهای مختلف را توصیف می‌کنند.",
        ["Object Type Compatibility: ویژگی‌های اختیاری، readonly، index signature و نوع‌های تودرتو شکل شیء را دقیق می‌کنند و excess property check از ویژگی‌های اضافه در literal تازه جلوگیری می‌کند.", "Object Type Compatibility: Call signature و construct signature رفتار تابعی و سازنده را مدل می‌کنند و weak typeها نوع‌هایی با همهٔ ویژگی‌های اختیاری هستند.", "این درس بخشی از «15. Objects and Object Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Object Type Compatibility\ninterface Named { name: string; }\nconst person = { name: \"Sara\", age: 25 };\nconst named: Named = person;\nconsole.log(named.name);",
        "Sara",
        "برای داده‌های بیرونی از interface یا type صریح استفاده کن و از any در تعریف ویژگی‌ها پرهیز کن. (تمرین «Object Type Compatibility» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(286,
        "Weak Types",
        "Weak Types: اشیاء و نوع‌های شیئی ستون مدل‌سازی داده در TypeScript هستند و ویژگی‌ها، متدها و امضاهای مختلف را توصیف می‌کنند.",
        ["Weak Types: ویژگی‌های اختیاری، readonly، index signature و نوع‌های تودرتو شکل شیء را دقیق می‌کنند و excess property check از ویژگی‌های اضافه در literal تازه جلوگیری می‌کند.", "Weak Types: Call signature و construct signature رفتار تابعی و سازنده را مدل می‌کنند و weak typeها نوع‌هایی با همهٔ ویژگی‌های اختیاری هستند.", "این درس بخشی از «15. Objects and Object Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Weak Types\ninterface Options { title?: string; color?: string; }\nconst options: Options = {};\nconsole.log(Object.keys(options).length);",
        "0",
        "برای داده‌های بیرونی از interface یا type صریح استفاده کن و از any در تعریف ویژگی‌ها پرهیز کن. (تمرین «Weak Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(287,
        "Exact Optional Property Types",
        "Exact Optional Property Types: اشیاء و نوع‌های شیئی ستون مدل‌سازی داده در TypeScript هستند و ویژگی‌ها، متدها و امضاهای مختلف را توصیف می‌کنند.",
        ["Exact Optional Property Types: ویژگی‌های اختیاری، readonly، index signature و نوع‌های تودرتو شکل شیء را دقیق می‌کنند و excess property check از ویژگی‌های اضافه در literal تازه جلوگیری می‌کند.", "Exact Optional Property Types: Call signature و construct signature رفتار تابعی و سازنده را مدل می‌کنند و weak typeها نوع‌هایی با همهٔ ویژگی‌های اختیاری هستند.", "این درس بخشی از «15. Objects and Object Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Exact Optional Property Types\ninterface Config { name?: string; }\nconst config: Config = {};\nconsole.log(\"name\" in config);",
        "false",
        "برای داده‌های بیرونی از interface یا type صریح استفاده کن و از any در تعریف ویژگی‌ها پرهیز کن. (تمرین «Exact Optional Property Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(288,
        "Object Best Practices",
        "Object Best Practices: اشیاء و نوع‌های شیئی ستون مدل‌سازی داده در TypeScript هستند و ویژگی‌ها، متدها و امضاهای مختلف را توصیف می‌کنند.",
        ["Object Best Practices: ویژگی‌های اختیاری، readonly، index signature و نوع‌های تودرتو شکل شیء را دقیق می‌کنند و excess property check از ویژگی‌های اضافه در literal تازه جلوگیری می‌کند.", "Object Best Practices: Call signature و construct signature رفتار تابعی و سازنده را مدل می‌کنند و weak typeها نوع‌هایی با همهٔ ویژگی‌های اختیاری هستند.", "این درس بخشی از «15. Objects and Object Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Object Best Practices\ninterface Config { name?: string; }\nconst config: Config = {};\nconsole.log(\"name\" in config);",
        "false",
        "برای داده‌های بیرونی از interface یا type صریح استفاده کن و از any در تعریف ویژگی‌ها پرهیز کن. (تمرین «Object Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
