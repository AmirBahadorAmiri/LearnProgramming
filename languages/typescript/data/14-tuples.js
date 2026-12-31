(function () {
    const add = typescriptGroup("14. Tuples");

    add(246,
        "Introduction to Tuples",
        "Introduction to Tuples: تاپل‌ها آرایه‌هایی با طول و نوع عناصر مشخص در هر موقعیت هستند و ساختارهای کوچک و دقیق می‌سازند.",
        ["Introduction to Tuples: تاپل می‌تواند عنصر اختیاری، rest element، برچسب نام‌دار و readonly داشته باشد و در destructuring و تابع‌ها پرکاربرد است.", "Introduction to Tuples: تاپل‌های variadic و نوع‌های شرطی امکان دستکاری نوع عناصر را می‌دهند، در حالی که آرایه برای مجموعه‌های هم‌نوع با طول پویا مناسب‌تر است.", "این درس بخشی از «14. Tuples» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Introduction to Tuples\nlet point: [number, number] = [10, 20];\nconsole.log(point[0] + point[1]);",
        "30",
        "برای جفت‌ها و خروجی‌های چندگانه از تاپل و برای فهرست‌های هم‌نوع از آرایه استفاده کن. (تمرین «Introduction to Tuples» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(247,
        "Tuple Types",
        "Tuple Types: تاپل‌ها آرایه‌هایی با طول و نوع عناصر مشخص در هر موقعیت هستند و ساختارهای کوچک و دقیق می‌سازند.",
        ["Tuple Types: تاپل می‌تواند عنصر اختیاری، rest element، برچسب نام‌دار و readonly داشته باشد و در destructuring و تابع‌ها پرکاربرد است.", "Tuple Types: تاپل‌های variadic و نوع‌های شرطی امکان دستکاری نوع عناصر را می‌دهند، در حالی که آرایه برای مجموعه‌های هم‌نوع با طول پویا مناسب‌تر است.", "این درس بخشی از «14. Tuples» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Tuple Types\nlet point: [number, number] = [10, 20];\nconsole.log(point[0] + point[1]);",
        "30",
        "برای جفت‌ها و خروجی‌های چندگانه از تاپل و برای فهرست‌های هم‌نوع از آرایه استفاده کن. (تمرین «Tuple Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(248,
        "Tuple Declaration",
        "Tuple Declaration: تاپل‌ها آرایه‌هایی با طول و نوع عناصر مشخص در هر موقعیت هستند و ساختارهای کوچک و دقیق می‌سازند.",
        ["Tuple Declaration: تاپل می‌تواند عنصر اختیاری، rest element، برچسب نام‌دار و readonly داشته باشد و در destructuring و تابع‌ها پرکاربرد است.", "Tuple Declaration: تاپل‌های variadic و نوع‌های شرطی امکان دستکاری نوع عناصر را می‌دهند، در حالی که آرایه برای مجموعه‌های هم‌نوع با طول پویا مناسب‌تر است.", "این درس بخشی از «14. Tuples» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Tuple Declaration\nlet point: [number, number] = [10, 20];\nconsole.log(point[0] + point[1]);",
        "30",
        "برای جفت‌ها و خروجی‌های چندگانه از تاپل و برای فهرست‌های هم‌نوع از آرایه استفاده کن. (تمرین «Tuple Declaration» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(249,
        "Tuple Initialization",
        "Tuple Initialization: تاپل‌ها آرایه‌هایی با طول و نوع عناصر مشخص در هر موقعیت هستند و ساختارهای کوچک و دقیق می‌سازند.",
        ["Tuple Initialization: تاپل می‌تواند عنصر اختیاری، rest element، برچسب نام‌دار و readonly داشته باشد و در destructuring و تابع‌ها پرکاربرد است.", "Tuple Initialization: تاپل‌های variadic و نوع‌های شرطی امکان دستکاری نوع عناصر را می‌دهند، در حالی که آرایه برای مجموعه‌های هم‌نوع با طول پویا مناسب‌تر است.", "این درس بخشی از «14. Tuples» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Tuple Initialization\nlet point: [number, number] = [10, 20];\nconsole.log(point[0] + point[1]);",
        "30",
        "برای جفت‌ها و خروجی‌های چندگانه از تاپل و برای فهرست‌های هم‌نوع از آرایه استفاده کن. (تمرین «Tuple Initialization» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(250,
        "Tuple Type Annotations",
        "Tuple Type Annotations: تاپل‌ها آرایه‌هایی با طول و نوع عناصر مشخص در هر موقعیت هستند و ساختارهای کوچک و دقیق می‌سازند.",
        ["Tuple Type Annotations: تاپل می‌تواند عنصر اختیاری، rest element، برچسب نام‌دار و readonly داشته باشد و در destructuring و تابع‌ها پرکاربرد است.", "Tuple Type Annotations: تاپل‌های variadic و نوع‌های شرطی امکان دستکاری نوع عناصر را می‌دهند، در حالی که آرایه برای مجموعه‌های هم‌نوع با طول پویا مناسب‌تر است.", "این درس بخشی از «14. Tuples» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Tuple Type Annotations\nlet point: [number, number] = [10, 20];\nconsole.log(point[0] + point[1]);",
        "30",
        "برای جفت‌ها و خروجی‌های چندگانه از تاپل و برای فهرست‌های هم‌نوع از آرایه استفاده کن. (تمرین «Tuple Type Annotations» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(251,
        "Optional Tuple Elements",
        "Optional Tuple Elements: تاپل‌ها آرایه‌هایی با طول و نوع عناصر مشخص در هر موقعیت هستند و ساختارهای کوچک و دقیق می‌سازند.",
        ["Optional Tuple Elements: تاپل می‌تواند عنصر اختیاری، rest element، برچسب نام‌دار و readonly داشته باشد و در destructuring و تابع‌ها پرکاربرد است.", "Optional Tuple Elements: تاپل‌های variadic و نوع‌های شرطی امکان دستکاری نوع عناصر را می‌دهند، در حالی که آرایه برای مجموعه‌های هم‌نوع با طول پویا مناسب‌تر است.", "این درس بخشی از «14. Tuples» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Optional Tuple Elements\ntype Range = [number, number?];\nconst range: Range = [1];\nconsole.log(range.length);",
        "1",
        "برای جفت‌ها و خروجی‌های چندگانه از تاپل و برای فهرست‌های هم‌نوع از آرایه استفاده کن. (تمرین «Optional Tuple Elements» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(252,
        "Rest Elements in Tuples",
        "Rest Elements in Tuples: تاپل‌ها آرایه‌هایی با طول و نوع عناصر مشخص در هر موقعیت هستند و ساختارهای کوچک و دقیق می‌سازند.",
        ["Rest Elements in Tuples: تاپل می‌تواند عنصر اختیاری، rest element، برچسب نام‌دار و readonly داشته باشد و در destructuring و تابع‌ها پرکاربرد است.", "Rest Elements in Tuples: تاپل‌های variadic و نوع‌های شرطی امکان دستکاری نوع عناصر را می‌دهند، در حالی که آرایه برای مجموعه‌های هم‌نوع با طول پویا مناسب‌تر است.", "این درس بخشی از «14. Tuples» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Rest Elements in Tuples\ntype Scores = [string, ...number[]];\nconst scores: Scores = [\"Ali\", 18, 19];\nconsole.log(scores.join(\",\"));",
        "Ali,18,19",
        "برای جفت‌ها و خروجی‌های چندگانه از تاپل و برای فهرست‌های هم‌نوع از آرایه استفاده کن. (تمرین «Rest Elements in Tuples» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(253,
        "Readonly Tuples",
        "Readonly Tuples: تاپل‌ها آرایه‌هایی با طول و نوع عناصر مشخص در هر موقعیت هستند و ساختارهای کوچک و دقیق می‌سازند.",
        ["Readonly Tuples: تاپل می‌تواند عنصر اختیاری، rest element، برچسب نام‌دار و readonly داشته باشد و در destructuring و تابع‌ها پرکاربرد است.", "Readonly Tuples: تاپل‌های variadic و نوع‌های شرطی امکان دستکاری نوع عناصر را می‌دهند، در حالی که آرایه برای مجموعه‌های هم‌نوع با طول پویا مناسب‌تر است.", "این درس بخشی از «14. Tuples» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Readonly Tuples\nconst pair = [1, \"a\"] as const;\nconsole.log(pair.join(\",\"));",
        "1,a",
        "برای جفت‌ها و خروجی‌های چندگانه از تاپل و برای فهرست‌های هم‌نوع از آرایه استفاده کن. (تمرین «Readonly Tuples» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(254,
        "Named Tuple Elements",
        "Named Tuple Elements: تاپل‌ها آرایه‌هایی با طول و نوع عناصر مشخص در هر موقعیت هستند و ساختارهای کوچک و دقیق می‌سازند.",
        ["Named Tuple Elements: تاپل می‌تواند عنصر اختیاری، rest element، برچسب نام‌دار و readonly داشته باشد و در destructuring و تابع‌ها پرکاربرد است.", "Named Tuple Elements: تاپل‌های variadic و نوع‌های شرطی امکان دستکاری نوع عناصر را می‌دهند، در حالی که آرایه برای مجموعه‌های هم‌نوع با طول پویا مناسب‌تر است.", "این درس بخشی از «14. Tuples» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Named Tuple Elements\ntype Point = [x: number, y: number];\nconst point: Point = [2, 3];\nconsole.log(point[0] + point[1]);",
        "5",
        "برای جفت‌ها و خروجی‌های چندگانه از تاپل و برای فهرست‌های هم‌نوع از آرایه استفاده کن. (تمرین «Named Tuple Elements» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(255,
        "Tuple Destructuring",
        "Tuple Destructuring: تاپل‌ها آرایه‌هایی با طول و نوع عناصر مشخص در هر موقعیت هستند و ساختارهای کوچک و دقیق می‌سازند.",
        ["Tuple Destructuring: تاپل می‌تواند عنصر اختیاری، rest element، برچسب نام‌دار و readonly داشته باشد و در destructuring و تابع‌ها پرکاربرد است.", "Tuple Destructuring: تاپل‌های variadic و نوع‌های شرطی امکان دستکاری نوع عناصر را می‌دهند، در حالی که آرایه برای مجموعه‌های هم‌نوع با طول پویا مناسب‌تر است.", "این درس بخشی از «14. Tuples» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Tuple Destructuring\nconst pair: [number, string] = [1, \"Ali\"];\nconst [id, name] = pair;\nconsole.log(id, name);",
        "1 Ali",
        "برای جفت‌ها و خروجی‌های چندگانه از تاپل و برای فهرست‌های هم‌نوع از آرایه استفاده کن. (تمرین «Tuple Destructuring» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(256,
        "Tuple Assignment",
        "Tuple Assignment: تاپل‌ها آرایه‌هایی با طول و نوع عناصر مشخص در هر موقعیت هستند و ساختارهای کوچک و دقیق می‌سازند.",
        ["Tuple Assignment: تاپل می‌تواند عنصر اختیاری، rest element، برچسب نام‌دار و readonly داشته باشد و در destructuring و تابع‌ها پرکاربرد است.", "Tuple Assignment: تاپل‌های variadic و نوع‌های شرطی امکان دستکاری نوع عناصر را می‌دهند، در حالی که آرایه برای مجموعه‌های هم‌نوع با طول پویا مناسب‌تر است.", "این درس بخشی از «14. Tuples» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Tuple Assignment\nconst pair: [number, string] = [1, \"Ali\"];\nconst [id, name] = pair;\nconsole.log(id, name);",
        "1 Ali",
        "برای جفت‌ها و خروجی‌های چندگانه از تاپل و برای فهرست‌های هم‌نوع از آرایه استفاده کن. (تمرین «Tuple Assignment» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(257,
        "Tuple Length",
        "Tuple Length: تاپل‌ها آرایه‌هایی با طول و نوع عناصر مشخص در هر موقعیت هستند و ساختارهای کوچک و دقیق می‌سازند.",
        ["Tuple Length: تاپل می‌تواند عنصر اختیاری، rest element، برچسب نام‌دار و readonly داشته باشد و در destructuring و تابع‌ها پرکاربرد است.", "Tuple Length: تاپل‌های variadic و نوع‌های شرطی امکان دستکاری نوع عناصر را می‌دهند، در حالی که آرایه برای مجموعه‌های هم‌نوع با طول پویا مناسب‌تر است.", "این درس بخشی از «14. Tuples» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Tuple Length\nconst tuple = [1, \"a\"] as const;\nconsole.log(tuple.length, typeof tuple[1]);",
        "2 string",
        "برای جفت‌ها و خروجی‌های چندگانه از تاپل و برای فهرست‌های هم‌نوع از آرایه استفاده کن. (تمرین «Tuple Length» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(258,
        "Tuple Inference",
        "Tuple Inference: تاپل‌ها آرایه‌هایی با طول و نوع عناصر مشخص در هر موقعیت هستند و ساختارهای کوچک و دقیق می‌سازند.",
        ["Tuple Inference: تاپل می‌تواند عنصر اختیاری، rest element، برچسب نام‌دار و readonly داشته باشد و در destructuring و تابع‌ها پرکاربرد است.", "Tuple Inference: تاپل‌های variadic و نوع‌های شرطی امکان دستکاری نوع عناصر را می‌دهند، در حالی که آرایه برای مجموعه‌های هم‌نوع با طول پویا مناسب‌تر است.", "این درس بخشی از «14. Tuples» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Tuple Inference\nconst tuple = [1, \"a\"] as const;\nconsole.log(tuple.length, typeof tuple[1]);",
        "2 string",
        "برای جفت‌ها و خروجی‌های چندگانه از تاپل و برای فهرست‌های هم‌نوع از آرایه استفاده کن. (تمرین «Tuple Inference» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(259,
        "Labeled Tuples",
        "Labeled Tuples: تاپل‌ها آرایه‌هایی با طول و نوع عناصر مشخص در هر موقعیت هستند و ساختارهای کوچک و دقیق می‌سازند.",
        ["Labeled Tuples: تاپل می‌تواند عنصر اختیاری، rest element، برچسب نام‌دار و readonly داشته باشد و در destructuring و تابع‌ها پرکاربرد است.", "Labeled Tuples: تاپل‌های variadic و نوع‌های شرطی امکان دستکاری نوع عناصر را می‌دهند، در حالی که آرایه برای مجموعه‌های هم‌نوع با طول پویا مناسب‌تر است.", "این درس بخشی از «14. Tuples» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Labeled Tuples\ntype Point = [x: number, y: number];\nconst point: Point = [2, 3];\nconsole.log(point[0] + point[1]);",
        "5",
        "برای جفت‌ها و خروجی‌های چندگانه از تاپل و برای فهرست‌های هم‌نوع از آرایه استفاده کن. (تمرین «Labeled Tuples» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(260,
        "Variadic Tuple Types",
        "Variadic Tuple Types: تاپل‌ها آرایه‌هایی با طول و نوع عناصر مشخص در هر موقعیت هستند و ساختارهای کوچک و دقیق می‌سازند.",
        ["Variadic Tuple Types: تاپل می‌تواند عنصر اختیاری، rest element، برچسب نام‌دار و readonly داشته باشد و در destructuring و تابع‌ها پرکاربرد است.", "Variadic Tuple Types: تاپل‌های variadic و نوع‌های شرطی امکان دستکاری نوع عناصر را می‌دهند، در حالی که آرایه برای مجموعه‌های هم‌نوع با طول پویا مناسب‌تر است.", "این درس بخشی از «14. Tuples» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Variadic Tuple Types\ntype Concat<T extends unknown[], U extends unknown[]> = [...T, ...U];\ntype Result = Concat<[number], [string]>;\nconst result: Result = [1, \"a\"];\nconsole.log(result.join(\",\"));",
        "1,a",
        "برای جفت‌ها و خروجی‌های چندگانه از تاپل و برای فهرست‌های هم‌نوع از آرایه استفاده کن. (تمرین «Variadic Tuple Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(261,
        "Tuple Type Manipulation",
        "Tuple Type Manipulation: تاپل‌ها آرایه‌هایی با طول و نوع عناصر مشخص در هر موقعیت هستند و ساختارهای کوچک و دقیق می‌سازند.",
        ["Tuple Type Manipulation: تاپل می‌تواند عنصر اختیاری، rest element، برچسب نام‌دار و readonly داشته باشد و در destructuring و تابع‌ها پرکاربرد است.", "Tuple Type Manipulation: تاپل‌های variadic و نوع‌های شرطی امکان دستکاری نوع عناصر را می‌دهند، در حالی که آرایه برای مجموعه‌های هم‌نوع با طول پویا مناسب‌تر است.", "این درس بخشی از «14. Tuples» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Tuple Type Manipulation\ntype First<T extends unknown[]> = T extends [infer F, ...unknown[]] ? F : never;\ntype Name = First<[string, number]>;\nconst name: Name = \"Ali\";\nconsole.log(name);",
        "Ali",
        "برای جفت‌ها و خروجی‌های چندگانه از تاپل و برای فهرست‌های هم‌نوع از آرایه استفاده کن. (تمرین «Tuple Type Manipulation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(262,
        "Tuples vs Arrays",
        "Tuples vs Arrays: تاپل‌ها آرایه‌هایی با طول و نوع عناصر مشخص در هر موقعیت هستند و ساختارهای کوچک و دقیق می‌سازند.",
        ["Tuples vs Arrays: تاپل می‌تواند عنصر اختیاری، rest element، برچسب نام‌دار و readonly داشته باشد و در destructuring و تابع‌ها پرکاربرد است.", "Tuples vs Arrays: تاپل‌های variadic و نوع‌های شرطی امکان دستکاری نوع عناصر را می‌دهند، در حالی که آرایه برای مجموعه‌های هم‌نوع با طول پویا مناسب‌تر است.", "این درس بخشی از «14. Tuples» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Tuples vs Arrays\nconst tuple: [number, number] = [1, 2];\nconst array: number[] = [1, 2, 3];\nconsole.log(tuple.length, array.length);",
        "2 3",
        "برای جفت‌ها و خروجی‌های چندگانه از تاپل و برای فهرست‌های هم‌نوع از آرایه استفاده کن. (تمرین «Tuples vs Arrays» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
