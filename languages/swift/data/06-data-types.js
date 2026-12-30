(function () {
    const add = swiftGroup("06. Swift Data Types");

    add(143,
        "Swift Data Types",
        "Swift Data Types: Swift مجموعه‌ای از انواع مقدار و مرجع، عددی، متنی، مجموعه‌ای و اختیاری را با ایمنی نوع ترکیب می‌کند.",
        ["Swift Data Types: Int و UInt خانوادهٔ اعداد صحیح، Float و Double و Decimal اعداد اعشاری، و Bool و Character و String انواع پایه‌اند.", "Swift Data Types: Array، Set و Dictionary مجموعه‌ها هستند؛ Tuple مقدارهای نام‌دار، Optional نبودن مقدار را مدل می‌کند و Any و AnyObject نوع‌های عمومی‌اند.", "این درس بخشی از «06. Swift Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Swift Data Types\nlet count: Int = 3\nlet price: Double = 9.5\nlet active: Bool = true\nprint(count, price, active)",
        "3 9.5 true",
        "نوع مناسب را از روی دامنه و دقت موردنیاز انتخاب کن و از Any فقط در مرزهای عمومی استفاده کن. (تمرین «Swift Data Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(144,
        "Type System",
        "Type System: Swift مجموعه‌ای از انواع مقدار و مرجع، عددی، متنی، مجموعه‌ای و اختیاری را با ایمنی نوع ترکیب می‌کند.",
        ["Type System: Int و UInt خانوادهٔ اعداد صحیح، Float و Double و Decimal اعداد اعشاری، و Bool و Character و String انواع پایه‌اند.", "Type System: Array، Set و Dictionary مجموعه‌ها هستند؛ Tuple مقدارهای نام‌دار، Optional نبودن مقدار را مدل می‌کند و Any و AnyObject نوع‌های عمومی‌اند.", "این درس بخشی از «06. Swift Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type System\nlet count: Int = 3\nlet price: Double = 9.5\nlet active: Bool = true\nprint(count, price, active)",
        "3 9.5 true",
        "نوع مناسب را از روی دامنه و دقت موردنیاز انتخاب کن و از Any فقط در مرزهای عمومی استفاده کن. (تمرین «Type System» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(145,
        "Value Types",
        "Value Types: Swift مجموعه‌ای از انواع مقدار و مرجع، عددی، متنی، مجموعه‌ای و اختیاری را با ایمنی نوع ترکیب می‌کند.",
        ["Value Types: Int و UInt خانوادهٔ اعداد صحیح، Float و Double و Decimal اعداد اعشاری، و Bool و Character و String انواع پایه‌اند.", "Value Types: Array، Set و Dictionary مجموعه‌ها هستند؛ Tuple مقدارهای نام‌دار، Optional نبودن مقدار را مدل می‌کند و Any و AnyObject نوع‌های عمومی‌اند.", "این درس بخشی از «06. Swift Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Value Types\nstruct Point { var x = 1 }\nfinal class Box { var x = 1 }\nvar p1 = Point(); var p2 = p1; p2.x = 5\nlet b1 = Box(); let b2 = b1; b2.x = 5\nprint(p1.x, b1.x)",
        "1 5",
        "نوع مناسب را از روی دامنه و دقت موردنیاز انتخاب کن و از Any فقط در مرزهای عمومی استفاده کن. (تمرین «Value Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(146,
        "Reference Types",
        "Reference Types: Swift مجموعه‌ای از انواع مقدار و مرجع، عددی، متنی، مجموعه‌ای و اختیاری را با ایمنی نوع ترکیب می‌کند.",
        ["Reference Types: Int و UInt خانوادهٔ اعداد صحیح، Float و Double و Decimal اعداد اعشاری، و Bool و Character و String انواع پایه‌اند.", "Reference Types: Array، Set و Dictionary مجموعه‌ها هستند؛ Tuple مقدارهای نام‌دار، Optional نبودن مقدار را مدل می‌کند و Any و AnyObject نوع‌های عمومی‌اند.", "این درس بخشی از «06. Swift Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Reference Types\nstruct Point { var x = 1 }\nfinal class Box { var x = 1 }\nvar p1 = Point(); var p2 = p1; p2.x = 5\nlet b1 = Box(); let b2 = b1; b2.x = 5\nprint(p1.x, b1.x)",
        "1 5",
        "نوع مناسب را از روی دامنه و دقت موردنیاز انتخاب کن و از Any فقط در مرزهای عمومی استفاده کن. (تمرین «Reference Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(147,
        "Primitive Types",
        "Primitive Types: Swift مجموعه‌ای از انواع مقدار و مرجع، عددی، متنی، مجموعه‌ای و اختیاری را با ایمنی نوع ترکیب می‌کند.",
        ["Primitive Types: Int و UInt خانوادهٔ اعداد صحیح، Float و Double و Decimal اعداد اعشاری، و Bool و Character و String انواع پایه‌اند.", "Primitive Types: Array، Set و Dictionary مجموعه‌ها هستند؛ Tuple مقدارهای نام‌دار، Optional نبودن مقدار را مدل می‌کند و Any و AnyObject نوع‌های عمومی‌اند.", "این درس بخشی از «06. Swift Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Primitive Types\nlet count: Int = 3\nlet price: Double = 9.5\nlet active: Bool = true\nprint(count, price, active)",
        "3 9.5 true",
        "نوع مناسب را از روی دامنه و دقت موردنیاز انتخاب کن و از Any فقط در مرزهای عمومی استفاده کن. (تمرین «Primitive Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(148,
        "Integer Types",
        "Integer Types: Swift مجموعه‌ای از انواع مقدار و مرجع، عددی، متنی، مجموعه‌ای و اختیاری را با ایمنی نوع ترکیب می‌کند.",
        ["Integer Types: Int و UInt خانوادهٔ اعداد صحیح، Float و Double و Decimal اعداد اعشاری، و Bool و Character و String انواع پایه‌اند.", "Integer Types: Array، Set و Dictionary مجموعه‌ها هستند؛ Tuple مقدارهای نام‌دار، Optional نبودن مقدار را مدل می‌کند و Any و AnyObject نوع‌های عمومی‌اند.", "این درس بخشی از «06. Swift Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Integer Types\nprint(Int8.max, UInt8.max, Int64.max)",
        "127 255 9223372036854775807",
        "نوع مناسب را از روی دامنه و دقت موردنیاز انتخاب کن و از Any فقط در مرزهای عمومی استفاده کن. (تمرین «Integer Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(149,
        "Int",
        "Int: Swift مجموعه‌ای از انواع مقدار و مرجع، عددی، متنی، مجموعه‌ای و اختیاری را با ایمنی نوع ترکیب می‌کند.",
        ["Int: Int و UInt خانوادهٔ اعداد صحیح، Float و Double و Decimal اعداد اعشاری، و Bool و Character و String انواع پایه‌اند.", "Int: Array، Set و Dictionary مجموعه‌ها هستند؛ Tuple مقدارهای نام‌دار، Optional نبودن مقدار را مدل می‌کند و Any و AnyObject نوع‌های عمومی‌اند.", "این درس بخشی از «06. Swift Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Int\nprint(Int8.max, UInt8.max, Int64.max)",
        "127 255 9223372036854775807",
        "نوع مناسب را از روی دامنه و دقت موردنیاز انتخاب کن و از Any فقط در مرزهای عمومی استفاده کن. (تمرین «Int» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(150,
        "Int8",
        "Int8: Swift مجموعه‌ای از انواع مقدار و مرجع، عددی، متنی، مجموعه‌ای و اختیاری را با ایمنی نوع ترکیب می‌کند.",
        ["Int8: Int و UInt خانوادهٔ اعداد صحیح، Float و Double و Decimal اعداد اعشاری، و Bool و Character و String انواع پایه‌اند.", "Int8: Array، Set و Dictionary مجموعه‌ها هستند؛ Tuple مقدارهای نام‌دار، Optional نبودن مقدار را مدل می‌کند و Any و AnyObject نوع‌های عمومی‌اند.", "این درس بخشی از «06. Swift Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Int8\nprint(Int8.max, UInt8.max, Int64.max)",
        "127 255 9223372036854775807",
        "نوع مناسب را از روی دامنه و دقت موردنیاز انتخاب کن و از Any فقط در مرزهای عمومی استفاده کن. (تمرین «Int8» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(151,
        "Int16",
        "Int16: Swift مجموعه‌ای از انواع مقدار و مرجع، عددی، متنی، مجموعه‌ای و اختیاری را با ایمنی نوع ترکیب می‌کند.",
        ["Int16: Int و UInt خانوادهٔ اعداد صحیح، Float و Double و Decimal اعداد اعشاری، و Bool و Character و String انواع پایه‌اند.", "Int16: Array، Set و Dictionary مجموعه‌ها هستند؛ Tuple مقدارهای نام‌دار، Optional نبودن مقدار را مدل می‌کند و Any و AnyObject نوع‌های عمومی‌اند.", "این درس بخشی از «06. Swift Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Int16\nprint(Int8.max, UInt8.max, Int64.max)",
        "127 255 9223372036854775807",
        "نوع مناسب را از روی دامنه و دقت موردنیاز انتخاب کن و از Any فقط در مرزهای عمومی استفاده کن. (تمرین «Int16» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(152,
        "Int32",
        "Int32: Swift مجموعه‌ای از انواع مقدار و مرجع، عددی، متنی، مجموعه‌ای و اختیاری را با ایمنی نوع ترکیب می‌کند.",
        ["Int32: Int و UInt خانوادهٔ اعداد صحیح، Float و Double و Decimal اعداد اعشاری، و Bool و Character و String انواع پایه‌اند.", "Int32: Array، Set و Dictionary مجموعه‌ها هستند؛ Tuple مقدارهای نام‌دار، Optional نبودن مقدار را مدل می‌کند و Any و AnyObject نوع‌های عمومی‌اند.", "این درس بخشی از «06. Swift Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Int32\nprint(Int8.max, UInt8.max, Int64.max)",
        "127 255 9223372036854775807",
        "نوع مناسب را از روی دامنه و دقت موردنیاز انتخاب کن و از Any فقط در مرزهای عمومی استفاده کن. (تمرین «Int32» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(153,
        "Int64",
        "Int64: Swift مجموعه‌ای از انواع مقدار و مرجع، عددی، متنی، مجموعه‌ای و اختیاری را با ایمنی نوع ترکیب می‌کند.",
        ["Int64: Int و UInt خانوادهٔ اعداد صحیح، Float و Double و Decimal اعداد اعشاری، و Bool و Character و String انواع پایه‌اند.", "Int64: Array، Set و Dictionary مجموعه‌ها هستند؛ Tuple مقدارهای نام‌دار، Optional نبودن مقدار را مدل می‌کند و Any و AnyObject نوع‌های عمومی‌اند.", "این درس بخشی از «06. Swift Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Int64\nprint(Int8.max, UInt8.max, Int64.max)",
        "127 255 9223372036854775807",
        "نوع مناسب را از روی دامنه و دقت موردنیاز انتخاب کن و از Any فقط در مرزهای عمومی استفاده کن. (تمرین «Int64» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(154,
        "UInt",
        "UInt: Swift مجموعه‌ای از انواع مقدار و مرجع، عددی، متنی، مجموعه‌ای و اختیاری را با ایمنی نوع ترکیب می‌کند.",
        ["UInt: Int و UInt خانوادهٔ اعداد صحیح، Float و Double و Decimal اعداد اعشاری، و Bool و Character و String انواع پایه‌اند.", "UInt: Array، Set و Dictionary مجموعه‌ها هستند؛ Tuple مقدارهای نام‌دار، Optional نبودن مقدار را مدل می‌کند و Any و AnyObject نوع‌های عمومی‌اند.", "این درس بخشی از «06. Swift Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// UInt\nprint(Int8.max, UInt8.max, Int64.max)",
        "127 255 9223372036854775807",
        "نوع مناسب را از روی دامنه و دقت موردنیاز انتخاب کن و از Any فقط در مرزهای عمومی استفاده کن. (تمرین «UInt» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(155,
        "UInt8",
        "UInt8: Swift مجموعه‌ای از انواع مقدار و مرجع، عددی، متنی، مجموعه‌ای و اختیاری را با ایمنی نوع ترکیب می‌کند.",
        ["UInt8: Int و UInt خانوادهٔ اعداد صحیح، Float و Double و Decimal اعداد اعشاری، و Bool و Character و String انواع پایه‌اند.", "UInt8: Array، Set و Dictionary مجموعه‌ها هستند؛ Tuple مقدارهای نام‌دار، Optional نبودن مقدار را مدل می‌کند و Any و AnyObject نوع‌های عمومی‌اند.", "این درس بخشی از «06. Swift Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// UInt8\nprint(Int8.max, UInt8.max, Int64.max)",
        "127 255 9223372036854775807",
        "نوع مناسب را از روی دامنه و دقت موردنیاز انتخاب کن و از Any فقط در مرزهای عمومی استفاده کن. (تمرین «UInt8» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(156,
        "UInt16",
        "UInt16: Swift مجموعه‌ای از انواع مقدار و مرجع، عددی، متنی، مجموعه‌ای و اختیاری را با ایمنی نوع ترکیب می‌کند.",
        ["UInt16: Int و UInt خانوادهٔ اعداد صحیح، Float و Double و Decimal اعداد اعشاری، و Bool و Character و String انواع پایه‌اند.", "UInt16: Array، Set و Dictionary مجموعه‌ها هستند؛ Tuple مقدارهای نام‌دار، Optional نبودن مقدار را مدل می‌کند و Any و AnyObject نوع‌های عمومی‌اند.", "این درس بخشی از «06. Swift Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// UInt16\nprint(Int8.max, UInt8.max, Int64.max)",
        "127 255 9223372036854775807",
        "نوع مناسب را از روی دامنه و دقت موردنیاز انتخاب کن و از Any فقط در مرزهای عمومی استفاده کن. (تمرین «UInt16» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(157,
        "UInt32",
        "UInt32: Swift مجموعه‌ای از انواع مقدار و مرجع، عددی، متنی، مجموعه‌ای و اختیاری را با ایمنی نوع ترکیب می‌کند.",
        ["UInt32: Int و UInt خانوادهٔ اعداد صحیح، Float و Double و Decimal اعداد اعشاری، و Bool و Character و String انواع پایه‌اند.", "UInt32: Array، Set و Dictionary مجموعه‌ها هستند؛ Tuple مقدارهای نام‌دار، Optional نبودن مقدار را مدل می‌کند و Any و AnyObject نوع‌های عمومی‌اند.", "این درس بخشی از «06. Swift Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// UInt32\nprint(Int8.max, UInt8.max, Int64.max)",
        "127 255 9223372036854775807",
        "نوع مناسب را از روی دامنه و دقت موردنیاز انتخاب کن و از Any فقط در مرزهای عمومی استفاده کن. (تمرین «UInt32» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(158,
        "UInt64",
        "UInt64: Swift مجموعه‌ای از انواع مقدار و مرجع، عددی، متنی، مجموعه‌ای و اختیاری را با ایمنی نوع ترکیب می‌کند.",
        ["UInt64: Int و UInt خانوادهٔ اعداد صحیح، Float و Double و Decimal اعداد اعشاری، و Bool و Character و String انواع پایه‌اند.", "UInt64: Array، Set و Dictionary مجموعه‌ها هستند؛ Tuple مقدارهای نام‌دار، Optional نبودن مقدار را مدل می‌کند و Any و AnyObject نوع‌های عمومی‌اند.", "این درس بخشی از «06. Swift Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// UInt64\nprint(Int8.max, UInt8.max, Int64.max)",
        "127 255 9223372036854775807",
        "نوع مناسب را از روی دامنه و دقت موردنیاز انتخاب کن و از Any فقط در مرزهای عمومی استفاده کن. (تمرین «UInt64» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(159,
        "Floating-Point Types",
        "Floating-Point Types: Swift مجموعه‌ای از انواع مقدار و مرجع، عددی، متنی، مجموعه‌ای و اختیاری را با ایمنی نوع ترکیب می‌کند.",
        ["Floating-Point Types: Int و UInt خانوادهٔ اعداد صحیح، Float و Double و Decimal اعداد اعشاری، و Bool و Character و String انواع پایه‌اند.", "Floating-Point Types: Array، Set و Dictionary مجموعه‌ها هستند؛ Tuple مقدارهای نام‌دار، Optional نبودن مقدار را مدل می‌کند و Any و AnyObject نوع‌های عمومی‌اند.", "این درس بخشی از «06. Swift Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Floating-Point Types\nimport Foundation\nlet f: Float = 1.5\nlet d: Double = 2.25\nlet dec: Decimal = 3.75\nprint(f, d, dec)",
        "1.5 2.25 3.75",
        "نوع مناسب را از روی دامنه و دقت موردنیاز انتخاب کن و از Any فقط در مرزهای عمومی استفاده کن. (تمرین «Floating-Point Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(160,
        "Float",
        "Float: Swift مجموعه‌ای از انواع مقدار و مرجع، عددی، متنی، مجموعه‌ای و اختیاری را با ایمنی نوع ترکیب می‌کند.",
        ["Float: Int و UInt خانوادهٔ اعداد صحیح، Float و Double و Decimal اعداد اعشاری، و Bool و Character و String انواع پایه‌اند.", "Float: Array، Set و Dictionary مجموعه‌ها هستند؛ Tuple مقدارهای نام‌دار، Optional نبودن مقدار را مدل می‌کند و Any و AnyObject نوع‌های عمومی‌اند.", "این درس بخشی از «06. Swift Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Float\nimport Foundation\nlet f: Float = 1.5\nlet d: Double = 2.25\nlet dec: Decimal = 3.75\nprint(f, d, dec)",
        "1.5 2.25 3.75",
        "نوع مناسب را از روی دامنه و دقت موردنیاز انتخاب کن و از Any فقط در مرزهای عمومی استفاده کن. (تمرین «Float» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(161,
        "Double",
        "Double: Swift مجموعه‌ای از انواع مقدار و مرجع، عددی، متنی، مجموعه‌ای و اختیاری را با ایمنی نوع ترکیب می‌کند.",
        ["Double: Int و UInt خانوادهٔ اعداد صحیح، Float و Double و Decimal اعداد اعشاری، و Bool و Character و String انواع پایه‌اند.", "Double: Array، Set و Dictionary مجموعه‌ها هستند؛ Tuple مقدارهای نام‌دار، Optional نبودن مقدار را مدل می‌کند و Any و AnyObject نوع‌های عمومی‌اند.", "این درس بخشی از «06. Swift Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Double\nimport Foundation\nlet f: Float = 1.5\nlet d: Double = 2.25\nlet dec: Decimal = 3.75\nprint(f, d, dec)",
        "1.5 2.25 3.75",
        "نوع مناسب را از روی دامنه و دقت موردنیاز انتخاب کن و از Any فقط در مرزهای عمومی استفاده کن. (تمرین «Double» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(162,
        "Floating-Point Precision",
        "Floating-Point Precision: Swift مجموعه‌ای از انواع مقدار و مرجع، عددی، متنی، مجموعه‌ای و اختیاری را با ایمنی نوع ترکیب می‌کند.",
        ["Floating-Point Precision: Int و UInt خانوادهٔ اعداد صحیح، Float و Double و Decimal اعداد اعشاری، و Bool و Character و String انواع پایه‌اند.", "Floating-Point Precision: Array، Set و Dictionary مجموعه‌ها هستند؛ Tuple مقدارهای نام‌دار، Optional نبودن مقدار را مدل می‌کند و Any و AnyObject نوع‌های عمومی‌اند.", "این درس بخشی از «06. Swift Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Floating-Point Precision\nimport Foundation\nlet f: Float = 1.5\nlet d: Double = 2.25\nlet dec: Decimal = 3.75\nprint(f, d, dec)",
        "1.5 2.25 3.75",
        "نوع مناسب را از روی دامنه و دقت موردنیاز انتخاب کن و از Any فقط در مرزهای عمومی استفاده کن. (تمرین «Floating-Point Precision» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(163,
        "Decimal",
        "Decimal: Swift مجموعه‌ای از انواع مقدار و مرجع، عددی، متنی، مجموعه‌ای و اختیاری را با ایمنی نوع ترکیب می‌کند.",
        ["Decimal: Int و UInt خانوادهٔ اعداد صحیح، Float و Double و Decimal اعداد اعشاری، و Bool و Character و String انواع پایه‌اند.", "Decimal: Array، Set و Dictionary مجموعه‌ها هستند؛ Tuple مقدارهای نام‌دار، Optional نبودن مقدار را مدل می‌کند و Any و AnyObject نوع‌های عمومی‌اند.", "این درس بخشی از «06. Swift Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Decimal\nimport Foundation\nlet f: Float = 1.5\nlet d: Double = 2.25\nlet dec: Decimal = 3.75\nprint(f, d, dec)",
        "1.5 2.25 3.75",
        "نوع مناسب را از روی دامنه و دقت موردنیاز انتخاب کن و از Any فقط در مرزهای عمومی استفاده کن. (تمرین «Decimal» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(164,
        "Boolean Type",
        "Boolean Type: Swift مجموعه‌ای از انواع مقدار و مرجع، عددی، متنی، مجموعه‌ای و اختیاری را با ایمنی نوع ترکیب می‌کند.",
        ["Boolean Type: Int و UInt خانوادهٔ اعداد صحیح، Float و Double و Decimal اعداد اعشاری، و Bool و Character و String انواع پایه‌اند.", "Boolean Type: Array، Set و Dictionary مجموعه‌ها هستند؛ Tuple مقدارهای نام‌دار، Optional نبودن مقدار را مدل می‌کند و Any و AnyObject نوع‌های عمومی‌اند.", "این درس بخشی از «06. Swift Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Boolean Type\nlet flag: Bool = true\nlet letter: Character = \"A\"\nlet text: String = \"Swift\"\nprint(flag, letter, text.count)",
        "true A 5",
        "نوع مناسب را از روی دامنه و دقت موردنیاز انتخاب کن و از Any فقط در مرزهای عمومی استفاده کن. (تمرین «Boolean Type» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(165,
        "Bool",
        "Bool: Swift مجموعه‌ای از انواع مقدار و مرجع، عددی، متنی، مجموعه‌ای و اختیاری را با ایمنی نوع ترکیب می‌کند.",
        ["Bool: Int و UInt خانوادهٔ اعداد صحیح، Float و Double و Decimal اعداد اعشاری، و Bool و Character و String انواع پایه‌اند.", "Bool: Array، Set و Dictionary مجموعه‌ها هستند؛ Tuple مقدارهای نام‌دار، Optional نبودن مقدار را مدل می‌کند و Any و AnyObject نوع‌های عمومی‌اند.", "این درس بخشی از «06. Swift Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Bool\nlet flag: Bool = true\nlet letter: Character = \"A\"\nlet text: String = \"Swift\"\nprint(flag, letter, text.count)",
        "true A 5",
        "نوع مناسب را از روی دامنه و دقت موردنیاز انتخاب کن و از Any فقط در مرزهای عمومی استفاده کن. (تمرین «Bool» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(166,
        "Character Type",
        "Character Type: Swift مجموعه‌ای از انواع مقدار و مرجع، عددی، متنی، مجموعه‌ای و اختیاری را با ایمنی نوع ترکیب می‌کند.",
        ["Character Type: Int و UInt خانوادهٔ اعداد صحیح، Float و Double و Decimal اعداد اعشاری، و Bool و Character و String انواع پایه‌اند.", "Character Type: Array، Set و Dictionary مجموعه‌ها هستند؛ Tuple مقدارهای نام‌دار، Optional نبودن مقدار را مدل می‌کند و Any و AnyObject نوع‌های عمومی‌اند.", "این درس بخشی از «06. Swift Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Character Type\nlet flag: Bool = true\nlet letter: Character = \"A\"\nlet text: String = \"Swift\"\nprint(flag, letter, text.count)",
        "true A 5",
        "نوع مناسب را از روی دامنه و دقت موردنیاز انتخاب کن و از Any فقط در مرزهای عمومی استفاده کن. (تمرین «Character Type» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(167,
        "Character",
        "Character: Swift مجموعه‌ای از انواع مقدار و مرجع، عددی، متنی، مجموعه‌ای و اختیاری را با ایمنی نوع ترکیب می‌کند.",
        ["Character: Int و UInt خانوادهٔ اعداد صحیح، Float و Double و Decimal اعداد اعشاری، و Bool و Character و String انواع پایه‌اند.", "Character: Array، Set و Dictionary مجموعه‌ها هستند؛ Tuple مقدارهای نام‌دار، Optional نبودن مقدار را مدل می‌کند و Any و AnyObject نوع‌های عمومی‌اند.", "این درس بخشی از «06. Swift Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Character\nlet flag: Bool = true\nlet letter: Character = \"A\"\nlet text: String = \"Swift\"\nprint(flag, letter, text.count)",
        "true A 5",
        "نوع مناسب را از روی دامنه و دقت موردنیاز انتخاب کن و از Any فقط در مرزهای عمومی استفاده کن. (تمرین «Character» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(168,
        "String Type",
        "String Type: Swift مجموعه‌ای از انواع مقدار و مرجع، عددی، متنی، مجموعه‌ای و اختیاری را با ایمنی نوع ترکیب می‌کند.",
        ["String Type: Int و UInt خانوادهٔ اعداد صحیح، Float و Double و Decimal اعداد اعشاری، و Bool و Character و String انواع پایه‌اند.", "String Type: Array، Set و Dictionary مجموعه‌ها هستند؛ Tuple مقدارهای نام‌دار، Optional نبودن مقدار را مدل می‌کند و Any و AnyObject نوع‌های عمومی‌اند.", "این درس بخشی از «06. Swift Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// String Type\nlet flag: Bool = true\nlet letter: Character = \"A\"\nlet text: String = \"Swift\"\nprint(flag, letter, text.count)",
        "true A 5",
        "نوع مناسب را از روی دامنه و دقت موردنیاز انتخاب کن و از Any فقط در مرزهای عمومی استفاده کن. (تمرین «String Type» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(169,
        "String",
        "String: Swift مجموعه‌ای از انواع مقدار و مرجع، عددی، متنی، مجموعه‌ای و اختیاری را با ایمنی نوع ترکیب می‌کند.",
        ["String: Int و UInt خانوادهٔ اعداد صحیح، Float و Double و Decimal اعداد اعشاری، و Bool و Character و String انواع پایه‌اند.", "String: Array، Set و Dictionary مجموعه‌ها هستند؛ Tuple مقدارهای نام‌دار، Optional نبودن مقدار را مدل می‌کند و Any و AnyObject نوع‌های عمومی‌اند.", "این درس بخشی از «06. Swift Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// String\nlet flag: Bool = true\nlet letter: Character = \"A\"\nlet text: String = \"Swift\"\nprint(flag, letter, text.count)",
        "true A 5",
        "نوع مناسب را از روی دامنه و دقت موردنیاز انتخاب کن و از Any فقط در مرزهای عمومی استفاده کن. (تمرین «String» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(170,
        "Unicode",
        "Unicode: Swift مجموعه‌ای از انواع مقدار و مرجع، عددی، متنی، مجموعه‌ای و اختیاری را با ایمنی نوع ترکیب می‌کند.",
        ["Unicode: Int و UInt خانوادهٔ اعداد صحیح، Float و Double و Decimal اعداد اعشاری، و Bool و Character و String انواع پایه‌اند.", "Unicode: Array، Set و Dictionary مجموعه‌ها هستند؛ Tuple مقدارهای نام‌دار، Optional نبودن مقدار را مدل می‌کند و Any و AnyObject نوع‌های عمومی‌اند.", "این درس بخشی از «06. Swift Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Unicode\nlet flag: Bool = true\nlet letter: Character = \"A\"\nlet text: String = \"Swift\"\nprint(flag, letter, text.count)",
        "true A 5",
        "نوع مناسب را از روی دامنه و دقت موردنیاز انتخاب کن و از Any فقط در مرزهای عمومی استفاده کن. (تمرین «Unicode» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(171,
        "Tuple Type",
        "Tuple Type: Swift مجموعه‌ای از انواع مقدار و مرجع، عددی، متنی، مجموعه‌ای و اختیاری را با ایمنی نوع ترکیب می‌کند.",
        ["Tuple Type: Int و UInt خانوادهٔ اعداد صحیح، Float و Double و Decimal اعداد اعشاری، و Bool و Character و String انواع پایه‌اند.", "Tuple Type: Array، Set و Dictionary مجموعه‌ها هستند؛ Tuple مقدارهای نام‌دار، Optional نبودن مقدار را مدل می‌کند و Any و AnyObject نوع‌های عمومی‌اند.", "این درس بخشی از «06. Swift Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Tuple Type\nlet user: (name: String, age: Int) = (\"Ali\", 22)\nprint(user.name, user.age)",
        "Ali 22",
        "نوع مناسب را از روی دامنه و دقت موردنیاز انتخاب کن و از Any فقط در مرزهای عمومی استفاده کن. (تمرین «Tuple Type» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(172,
        "Array Type",
        "Array Type: Swift مجموعه‌ای از انواع مقدار و مرجع، عددی، متنی، مجموعه‌ای و اختیاری را با ایمنی نوع ترکیب می‌کند.",
        ["Array Type: Int و UInt خانوادهٔ اعداد صحیح، Float و Double و Decimal اعداد اعشاری، و Bool و Character و String انواع پایه‌اند.", "Array Type: Array، Set و Dictionary مجموعه‌ها هستند؛ Tuple مقدارهای نام‌دار، Optional نبودن مقدار را مدل می‌کند و Any و AnyObject نوع‌های عمومی‌اند.", "این درس بخشی از «06. Swift Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Array Type\nlet array = [1, 2, 3]\nlet set: Set<Int> = [1, 2, 2]\nlet dict = [\"a\": 1]\nprint(array.count, set.count, dict[\"a\"] ?? 0)",
        "3 2 1",
        "نوع مناسب را از روی دامنه و دقت موردنیاز انتخاب کن و از Any فقط در مرزهای عمومی استفاده کن. (تمرین «Array Type» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(173,
        "Set Type",
        "Set Type: Swift مجموعه‌ای از انواع مقدار و مرجع، عددی، متنی، مجموعه‌ای و اختیاری را با ایمنی نوع ترکیب می‌کند.",
        ["Set Type: Int و UInt خانوادهٔ اعداد صحیح، Float و Double و Decimal اعداد اعشاری، و Bool و Character و String انواع پایه‌اند.", "Set Type: Array، Set و Dictionary مجموعه‌ها هستند؛ Tuple مقدارهای نام‌دار، Optional نبودن مقدار را مدل می‌کند و Any و AnyObject نوع‌های عمومی‌اند.", "این درس بخشی از «06. Swift Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Set Type\nlet array = [1, 2, 3]\nlet set: Set<Int> = [1, 2, 2]\nlet dict = [\"a\": 1]\nprint(array.count, set.count, dict[\"a\"] ?? 0)",
        "3 2 1",
        "نوع مناسب را از روی دامنه و دقت موردنیاز انتخاب کن و از Any فقط در مرزهای عمومی استفاده کن. (تمرین «Set Type» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(174,
        "Dictionary Type",
        "Dictionary Type: Swift مجموعه‌ای از انواع مقدار و مرجع، عددی، متنی، مجموعه‌ای و اختیاری را با ایمنی نوع ترکیب می‌کند.",
        ["Dictionary Type: Int و UInt خانوادهٔ اعداد صحیح، Float و Double و Decimal اعداد اعشاری، و Bool و Character و String انواع پایه‌اند.", "Dictionary Type: Array، Set و Dictionary مجموعه‌ها هستند؛ Tuple مقدارهای نام‌دار، Optional نبودن مقدار را مدل می‌کند و Any و AnyObject نوع‌های عمومی‌اند.", "این درس بخشی از «06. Swift Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Dictionary Type\nlet array = [1, 2, 3]\nlet set: Set<Int> = [1, 2, 2]\nlet dict = [\"a\": 1]\nprint(array.count, set.count, dict[\"a\"] ?? 0)",
        "3 2 1",
        "نوع مناسب را از روی دامنه و دقت موردنیاز انتخاب کن و از Any فقط در مرزهای عمومی استفاده کن. (تمرین «Dictionary Type» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(175,
        "Optional Type",
        "Optional Type: Swift مجموعه‌ای از انواع مقدار و مرجع، عددی، متنی، مجموعه‌ای و اختیاری را با ایمنی نوع ترکیب می‌کند.",
        ["Optional Type: Int و UInt خانوادهٔ اعداد صحیح، Float و Double و Decimal اعداد اعشاری، و Bool و Character و String انواع پایه‌اند.", "Optional Type: Array، Set و Dictionary مجموعه‌ها هستند؛ Tuple مقدارهای نام‌دار، Optional نبودن مقدار را مدل می‌کند و Any و AnyObject نوع‌های عمومی‌اند.", "این درس بخشی از «06. Swift Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Optional Type\nclass User {}\nlet value: Any = 42\nlet object: AnyObject = User()\nprint(value, type(of: object))",
        "42 User",
        "نوع مناسب را از روی دامنه و دقت موردنیاز انتخاب کن و از Any فقط در مرزهای عمومی استفاده کن. (تمرین «Optional Type» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(176,
        "Any Type",
        "Any Type: Swift مجموعه‌ای از انواع مقدار و مرجع، عددی، متنی، مجموعه‌ای و اختیاری را با ایمنی نوع ترکیب می‌کند.",
        ["Any Type: Int و UInt خانوادهٔ اعداد صحیح، Float و Double و Decimal اعداد اعشاری، و Bool و Character و String انواع پایه‌اند.", "Any Type: Array، Set و Dictionary مجموعه‌ها هستند؛ Tuple مقدارهای نام‌دار، Optional نبودن مقدار را مدل می‌کند و Any و AnyObject نوع‌های عمومی‌اند.", "این درس بخشی از «06. Swift Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Any Type\nclass User {}\nlet value: Any = 42\nlet object: AnyObject = User()\nprint(value, type(of: object))",
        "42 User",
        "نوع مناسب را از روی دامنه و دقت موردنیاز انتخاب کن و از Any فقط در مرزهای عمومی استفاده کن. (تمرین «Any Type» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(177,
        "AnyObject Type",
        "AnyObject Type: Swift مجموعه‌ای از انواع مقدار و مرجع، عددی، متنی، مجموعه‌ای و اختیاری را با ایمنی نوع ترکیب می‌کند.",
        ["AnyObject Type: Int و UInt خانوادهٔ اعداد صحیح، Float و Double و Decimal اعداد اعشاری، و Bool و Character و String انواع پایه‌اند.", "AnyObject Type: Array، Set و Dictionary مجموعه‌ها هستند؛ Tuple مقدارهای نام‌دار، Optional نبودن مقدار را مدل می‌کند و Any و AnyObject نوع‌های عمومی‌اند.", "این درس بخشی از «06. Swift Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// AnyObject Type\nclass User {}\nlet value: Any = 42\nlet object: AnyObject = User()\nprint(value, type(of: object))",
        "42 User",
        "نوع مناسب را از روی دامنه و دقت موردنیاز انتخاب کن و از Any فقط در مرزهای عمومی استفاده کن. (تمرین «AnyObject Type» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(178,
        "Void Type",
        "Void Type: Swift مجموعه‌ای از انواع مقدار و مرجع، عددی، متنی، مجموعه‌ای و اختیاری را با ایمنی نوع ترکیب می‌کند.",
        ["Void Type: Int و UInt خانوادهٔ اعداد صحیح، Float و Double و Decimal اعداد اعشاری، و Bool و Character و String انواع پایه‌اند.", "Void Type: Array، Set و Dictionary مجموعه‌ها هستند؛ Tuple مقدارهای نام‌دار، Optional نبودن مقدار را مدل می‌کند و Any و AnyObject نوع‌های عمومی‌اند.", "این درس بخشی از «06. Swift Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Void Type\nfunc stop() -> Never { fatalError(\"stop\") }\nlet nothing: Void = ()\nprint(type(of: nothing), type(of: stop))",
        "() (() -> Never)",
        "نوع مناسب را از روی دامنه و دقت موردنیاز انتخاب کن و از Any فقط در مرزهای عمومی استفاده کن. (تمرین «Void Type» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(179,
        "Never Type",
        "Never Type: Swift مجموعه‌ای از انواع مقدار و مرجع، عددی، متنی، مجموعه‌ای و اختیاری را با ایمنی نوع ترکیب می‌کند.",
        ["Never Type: Int و UInt خانوادهٔ اعداد صحیح، Float و Double و Decimal اعداد اعشاری، و Bool و Character و String انواع پایه‌اند.", "Never Type: Array، Set و Dictionary مجموعه‌ها هستند؛ Tuple مقدارهای نام‌دار، Optional نبودن مقدار را مدل می‌کند و Any و AnyObject نوع‌های عمومی‌اند.", "این درس بخشی از «06. Swift Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Never Type\nfunc stop() -> Never { fatalError(\"stop\") }\nlet nothing: Void = ()\nprint(type(of: nothing), type(of: stop))",
        "() (() -> Never)",
        "نوع مناسب را از روی دامنه و دقت موردنیاز انتخاب کن و از Any فقط در مرزهای عمومی استفاده کن. (تمرین «Never Type» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(180,
        "Metatype",
        "Metatype: Swift مجموعه‌ای از انواع مقدار و مرجع، عددی، متنی، مجموعه‌ای و اختیاری را با ایمنی نوع ترکیب می‌کند.",
        ["Metatype: Int و UInt خانوادهٔ اعداد صحیح، Float و Double و Decimal اعداد اعشاری، و Bool و Character و String انواع پایه‌اند.", "Metatype: Array، Set و Dictionary مجموعه‌ها هستند؛ Tuple مقدارهای نام‌دار، Optional نبودن مقدار را مدل می‌کند و Any و AnyObject نوع‌های عمومی‌اند.", "این درس بخشی از «06. Swift Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Metatype\ntypealias Age = Int\nstruct Person { let age: Age }\nprint(Person(age: 30).age, Int.self)",
        "30 Int",
        "نوع مناسب را از روی دامنه و دقت موردنیاز انتخاب کن و از Any فقط در مرزهای عمومی استفاده کن. (تمرین «Metatype» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(181,
        "Type Aliases",
        "Type Aliases: Swift مجموعه‌ای از انواع مقدار و مرجع، عددی، متنی، مجموعه‌ای و اختیاری را با ایمنی نوع ترکیب می‌کند.",
        ["Type Aliases: Int و UInt خانوادهٔ اعداد صحیح، Float و Double و Decimal اعداد اعشاری، و Bool و Character و String انواع پایه‌اند.", "Type Aliases: Array، Set و Dictionary مجموعه‌ها هستند؛ Tuple مقدارهای نام‌دار، Optional نبودن مقدار را مدل می‌کند و Any و AnyObject نوع‌های عمومی‌اند.", "این درس بخشی از «06. Swift Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Aliases\ntypealias Age = Int\nstruct Person { let age: Age }\nprint(Person(age: 30).age, Int.self)",
        "30 Int",
        "نوع مناسب را از روی دامنه و دقت موردنیاز انتخاب کن و از Any فقط در مرزهای عمومی استفاده کن. (تمرین «Type Aliases» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(182,
        "typealias",
        "typealias: Swift مجموعه‌ای از انواع مقدار و مرجع، عددی، متنی، مجموعه‌ای و اختیاری را با ایمنی نوع ترکیب می‌کند.",
        ["typealias: Int و UInt خانوادهٔ اعداد صحیح، Float و Double و Decimal اعداد اعشاری، و Bool و Character و String انواع پایه‌اند.", "typealias: Array، Set و Dictionary مجموعه‌ها هستند؛ Tuple مقدارهای نام‌دار، Optional نبودن مقدار را مدل می‌کند و Any و AnyObject نوع‌های عمومی‌اند.", "این درس بخشی از «06. Swift Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// typealias\ntypealias Age = Int\nstruct Person { let age: Age }\nprint(Person(age: 30).age, Int.self)",
        "30 Int",
        "نوع مناسب را از روی دامنه و دقت موردنیاز انتخاب کن و از Any فقط در مرزهای عمومی استفاده کن. (تمرین «typealias» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(183,
        "Custom Types",
        "Custom Types: Swift مجموعه‌ای از انواع مقدار و مرجع، عددی، متنی، مجموعه‌ای و اختیاری را با ایمنی نوع ترکیب می‌کند.",
        ["Custom Types: Int و UInt خانوادهٔ اعداد صحیح، Float و Double و Decimal اعداد اعشاری، و Bool و Character و String انواع پایه‌اند.", "Custom Types: Array، Set و Dictionary مجموعه‌ها هستند؛ Tuple مقدارهای نام‌دار، Optional نبودن مقدار را مدل می‌کند و Any و AnyObject نوع‌های عمومی‌اند.", "این درس بخشی از «06. Swift Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Custom Types\ntypealias Age = Int\nstruct Person { let age: Age }\nprint(Person(age: 30).age, Int.self)",
        "30 Int",
        "نوع مناسب را از روی دامنه و دقت موردنیاز انتخاب کن و از Any فقط در مرزهای عمومی استفاده کن. (تمرین «Custom Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(184,
        "Type Compatibility",
        "Type Compatibility: Swift مجموعه‌ای از انواع مقدار و مرجع، عددی، متنی، مجموعه‌ای و اختیاری را با ایمنی نوع ترکیب می‌کند.",
        ["Type Compatibility: Int و UInt خانوادهٔ اعداد صحیح، Float و Double و Decimal اعداد اعشاری، و Bool و Character و String انواع پایه‌اند.", "Type Compatibility: Array، Set و Dictionary مجموعه‌ها هستند؛ Tuple مقدارهای نام‌دار، Optional نبودن مقدار را مدل می‌کند و Any و AnyObject نوع‌های عمومی‌اند.", "این درس بخشی از «06. Swift Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Compatibility\nlet count: Int = 3\nlet price: Double = 9.5\nlet active: Bool = true\nprint(count, price, active)",
        "3 9.5 true",
        "نوع مناسب را از روی دامنه و دقت موردنیاز انتخاب کن و از Any فقط در مرزهای عمومی استفاده کن. (تمرین «Type Compatibility» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(185,
        "Type Identity",
        "Type Identity: Swift مجموعه‌ای از انواع مقدار و مرجع، عددی، متنی، مجموعه‌ای و اختیاری را با ایمنی نوع ترکیب می‌کند.",
        ["Type Identity: Int و UInt خانوادهٔ اعداد صحیح، Float و Double و Decimal اعداد اعشاری، و Bool و Character و String انواع پایه‌اند.", "Type Identity: Array، Set و Dictionary مجموعه‌ها هستند؛ Tuple مقدارهای نام‌دار، Optional نبودن مقدار را مدل می‌کند و Any و AnyObject نوع‌های عمومی‌اند.", "این درس بخشی از «06. Swift Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Identity\nlet count: Int = 3\nlet price: Double = 9.5\nlet active: Bool = true\nprint(count, price, active)",
        "3 9.5 true",
        "نوع مناسب را از روی دامنه و دقت موردنیاز انتخاب کن و از Any فقط در مرزهای عمومی استفاده کن. (تمرین «Type Identity» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(186,
        "Type Inference Rules",
        "Type Inference Rules: Swift مجموعه‌ای از انواع مقدار و مرجع، عددی، متنی، مجموعه‌ای و اختیاری را با ایمنی نوع ترکیب می‌کند.",
        ["Type Inference Rules: Int و UInt خانوادهٔ اعداد صحیح، Float و Double و Decimal اعداد اعشاری، و Bool و Character و String انواع پایه‌اند.", "Type Inference Rules: Array، Set و Dictionary مجموعه‌ها هستند؛ Tuple مقدارهای نام‌دار، Optional نبودن مقدار را مدل می‌کند و Any و AnyObject نوع‌های عمومی‌اند.", "این درس بخشی از «06. Swift Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Inference Rules\nlet count: Int = 3\nlet price: Double = 9.5\nlet active: Bool = true\nprint(count, price, active)",
        "3 9.5 true",
        "نوع مناسب را از روی دامنه و دقت موردنیاز انتخاب کن و از Any فقط در مرزهای عمومی استفاده کن. (تمرین «Type Inference Rules» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(187,
        "Type Annotations",
        "Type Annotations: Swift مجموعه‌ای از انواع مقدار و مرجع، عددی، متنی، مجموعه‌ای و اختیاری را با ایمنی نوع ترکیب می‌کند.",
        ["Type Annotations: Int و UInt خانوادهٔ اعداد صحیح، Float و Double و Decimal اعداد اعشاری، و Bool و Character و String انواع پایه‌اند.", "Type Annotations: Array، Set و Dictionary مجموعه‌ها هستند؛ Tuple مقدارهای نام‌دار، Optional نبودن مقدار را مدل می‌کند و Any و AnyObject نوع‌های عمومی‌اند.", "این درس بخشی از «06. Swift Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Annotations\nlet count: Int = 3\nlet price: Double = 9.5\nlet active: Bool = true\nprint(count, price, active)",
        "3 9.5 true",
        "نوع مناسب را از روی دامنه و دقت موردنیاز انتخاب کن و از Any فقط در مرزهای عمومی استفاده کن. (تمرین «Type Annotations» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(188,
        "Type Conversion",
        "Type Conversion: Swift مجموعه‌ای از انواع مقدار و مرجع، عددی، متنی، مجموعه‌ای و اختیاری را با ایمنی نوع ترکیب می‌کند.",
        ["Type Conversion: Int و UInt خانوادهٔ اعداد صحیح، Float و Double و Decimal اعداد اعشاری، و Bool و Character و String انواع پایه‌اند.", "Type Conversion: Array، Set و Dictionary مجموعه‌ها هستند؛ Tuple مقدارهای نام‌دار، Optional نبودن مقدار را مدل می‌کند و Any و AnyObject نوع‌های عمومی‌اند.", "این درس بخشی از «06. Swift Data Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Conversion\nlet count: Int = 3\nlet price: Double = 9.5\nlet active: Bool = true\nprint(count, price, active)",
        "3 9.5 true",
        "نوع مناسب را از روی دامنه و دقت موردنیاز انتخاب کن و از Any فقط در مرزهای عمومی استفاده کن. (تمرین «Type Conversion» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
