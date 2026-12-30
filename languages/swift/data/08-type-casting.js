(function () {
    const add = swiftGroup("08. Swift Type Casting and Conversion");

    add(229,
        "Swift Type Casting",
        "Swift Type Casting: تبدیل نوع در Swift با initializerها و عملگرهای is، as، as? و as! انجام می‌شود و Casting ایمنی را در زمان اجرا بررسی می‌کند.",
        ["Swift Type Casting: تبدیل عددی صریح است و Swift تبدیل ضمنی میان Int و Double را انجام نمی‌دهد؛ رشته به عدد ممکن است nil برگرداند.", "Swift Type Casting: Upcasting همیشه امن است، Downcasting با as? اختیاری و با as! پرخطر است؛ type(of:) و Mirror اطلاعات نوع را نشان می‌دهند.", "این درس بخشی از «08. Swift Type Casting and Conversion» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Swift Type Casting\nlet integer = 3\nlet double = Double(integer) + 0.5\nprint(double)",
        "3.5",
        "تا جای ممکن از as? و مقداردهی امن استفاده کن و از as! فقط وقتی نوع قطعی است بهره ببر. (تمرین «Swift Type Casting» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(230,
        "Type Conversion",
        "Type Conversion: تبدیل نوع در Swift با initializerها و عملگرهای is، as، as? و as! انجام می‌شود و Casting ایمنی را در زمان اجرا بررسی می‌کند.",
        ["Type Conversion: تبدیل عددی صریح است و Swift تبدیل ضمنی میان Int و Double را انجام نمی‌دهد؛ رشته به عدد ممکن است nil برگرداند.", "Type Conversion: Upcasting همیشه امن است، Downcasting با as? اختیاری و با as! پرخطر است؛ type(of:) و Mirror اطلاعات نوع را نشان می‌دهند.", "این درس بخشی از «08. Swift Type Casting and Conversion» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Conversion\nlet integer = 3\nlet double = Double(integer) + 0.5\nprint(double)",
        "3.5",
        "تا جای ممکن از as? و مقداردهی امن استفاده کن و از as! فقط وقتی نوع قطعی است بهره ببر. (تمرین «Type Conversion» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(231,
        "Explicit Type Conversion",
        "Explicit Type Conversion: تبدیل نوع در Swift با initializerها و عملگرهای is، as، as? و as! انجام می‌شود و Casting ایمنی را در زمان اجرا بررسی می‌کند.",
        ["Explicit Type Conversion: تبدیل عددی صریح است و Swift تبدیل ضمنی میان Int و Double را انجام نمی‌دهد؛ رشته به عدد ممکن است nil برگرداند.", "Explicit Type Conversion: Upcasting همیشه امن است، Downcasting با as? اختیاری و با as! پرخطر است؛ type(of:) و Mirror اطلاعات نوع را نشان می‌دهند.", "این درس بخشی از «08. Swift Type Casting and Conversion» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Explicit Type Conversion\nlet integer = 3\nlet double = Double(integer) + 0.5\nprint(double)",
        "3.5",
        "تا جای ممکن از as? و مقداردهی امن استفاده کن و از as! فقط وقتی نوع قطعی است بهره ببر. (تمرین «Explicit Type Conversion» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(232,
        "Implicit Type Conversion",
        "Implicit Type Conversion: تبدیل نوع در Swift با initializerها و عملگرهای is، as، as? و as! انجام می‌شود و Casting ایمنی را در زمان اجرا بررسی می‌کند.",
        ["Implicit Type Conversion: تبدیل عددی صریح است و Swift تبدیل ضمنی میان Int و Double را انجام نمی‌دهد؛ رشته به عدد ممکن است nil برگرداند.", "Implicit Type Conversion: Upcasting همیشه امن است، Downcasting با as? اختیاری و با as! پرخطر است؛ type(of:) و Mirror اطلاعات نوع را نشان می‌دهند.", "این درس بخشی از «08. Swift Type Casting and Conversion» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Implicit Type Conversion\nlet value = 3.9\nlet truncated = Int(value)\nprint(truncated)",
        "3",
        "تا جای ممکن از as? و مقداردهی امن استفاده کن و از as! فقط وقتی نوع قطعی است بهره ببر. (تمرین «Implicit Type Conversion» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(233,
        "Integer Conversion",
        "Integer Conversion: تبدیل نوع در Swift با initializerها و عملگرهای is، as، as? و as! انجام می‌شود و Casting ایمنی را در زمان اجرا بررسی می‌کند.",
        ["Integer Conversion: تبدیل عددی صریح است و Swift تبدیل ضمنی میان Int و Double را انجام نمی‌دهد؛ رشته به عدد ممکن است nil برگرداند.", "Integer Conversion: Upcasting همیشه امن است، Downcasting با as? اختیاری و با as! پرخطر است؛ type(of:) و Mirror اطلاعات نوع را نشان می‌دهند.", "این درس بخشی از «08. Swift Type Casting and Conversion» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Integer Conversion\nlet integer = 3\nlet double = Double(integer) + 0.5\nprint(double)",
        "3.5",
        "تا جای ممکن از as? و مقداردهی امن استفاده کن و از as! فقط وقتی نوع قطعی است بهره ببر. (تمرین «Integer Conversion» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(234,
        "Floating-Point Conversion",
        "Floating-Point Conversion: تبدیل نوع در Swift با initializerها و عملگرهای is، as، as? و as! انجام می‌شود و Casting ایمنی را در زمان اجرا بررسی می‌کند.",
        ["Floating-Point Conversion: تبدیل عددی صریح است و Swift تبدیل ضمنی میان Int و Double را انجام نمی‌دهد؛ رشته به عدد ممکن است nil برگرداند.", "Floating-Point Conversion: Upcasting همیشه امن است، Downcasting با as? اختیاری و با as! پرخطر است؛ type(of:) و Mirror اطلاعات نوع را نشان می‌دهند.", "این درس بخشی از «08. Swift Type Casting and Conversion» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Floating-Point Conversion\nlet integer = 3\nlet double = Double(integer) + 0.5\nprint(double)",
        "3.5",
        "تا جای ممکن از as? و مقداردهی امن استفاده کن و از as! فقط وقتی نوع قطعی است بهره ببر. (تمرین «Floating-Point Conversion» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(235,
        "Integer to Float",
        "Integer to Float: تبدیل نوع در Swift با initializerها و عملگرهای is، as، as? و as! انجام می‌شود و Casting ایمنی را در زمان اجرا بررسی می‌کند.",
        ["Integer to Float: تبدیل عددی صریح است و Swift تبدیل ضمنی میان Int و Double را انجام نمی‌دهد؛ رشته به عدد ممکن است nil برگرداند.", "Integer to Float: Upcasting همیشه امن است، Downcasting با as? اختیاری و با as! پرخطر است؛ type(of:) و Mirror اطلاعات نوع را نشان می‌دهند.", "این درس بخشی از «08. Swift Type Casting and Conversion» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Integer to Float\nlet value = 3.9\nlet truncated = Int(value)\nprint(truncated)",
        "3",
        "تا جای ممکن از as? و مقداردهی امن استفاده کن و از as! فقط وقتی نوع قطعی است بهره ببر. (تمرین «Integer to Float» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(236,
        "Float to Integer",
        "Float to Integer: تبدیل نوع در Swift با initializerها و عملگرهای is، as، as? و as! انجام می‌شود و Casting ایمنی را در زمان اجرا بررسی می‌کند.",
        ["Float to Integer: تبدیل عددی صریح است و Swift تبدیل ضمنی میان Int و Double را انجام نمی‌دهد؛ رشته به عدد ممکن است nil برگرداند.", "Float to Integer: Upcasting همیشه امن است، Downcasting با as? اختیاری و با as! پرخطر است؛ type(of:) و Mirror اطلاعات نوع را نشان می‌دهند.", "این درس بخشی از «08. Swift Type Casting and Conversion» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Float to Integer\nlet value = 3.9\nlet truncated = Int(value)\nprint(truncated)",
        "3",
        "تا جای ممکن از as? و مقداردهی امن استفاده کن و از as! فقط وقتی نوع قطعی است بهره ببر. (تمرین «Float to Integer» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(237,
        "Numeric Type Conversion",
        "Numeric Type Conversion: تبدیل نوع در Swift با initializerها و عملگرهای is، as، as? و as! انجام می‌شود و Casting ایمنی را در زمان اجرا بررسی می‌کند.",
        ["Numeric Type Conversion: تبدیل عددی صریح است و Swift تبدیل ضمنی میان Int و Double را انجام نمی‌دهد؛ رشته به عدد ممکن است nil برگرداند.", "Numeric Type Conversion: Upcasting همیشه امن است، Downcasting با as? اختیاری و با as! پرخطر است؛ type(of:) و Mirror اطلاعات نوع را نشان می‌دهند.", "این درس بخشی از «08. Swift Type Casting and Conversion» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Numeric Type Conversion\nlet integer = 3\nlet double = Double(integer) + 0.5\nprint(double)",
        "3.5",
        "تا جای ممکن از as? و مقداردهی امن استفاده کن و از as! فقط وقتی نوع قطعی است بهره ببر. (تمرین «Numeric Type Conversion» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(238,
        "String to Number",
        "String to Number: تبدیل نوع در Swift با initializerها و عملگرهای is، as، as? و as! انجام می‌شود و Casting ایمنی را در زمان اجرا بررسی می‌کند.",
        ["String to Number: تبدیل عددی صریح است و Swift تبدیل ضمنی میان Int و Double را انجام نمی‌دهد؛ رشته به عدد ممکن است nil برگرداند.", "String to Number: Upcasting همیشه امن است، Downcasting با as? اختیاری و با as! پرخطر است؛ type(of:) و Mirror اطلاعات نوع را نشان می‌دهند.", "این درس بخشی از «08. Swift Type Casting and Conversion» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// String to Number\nlet number = Int(\"42\") ?? 0\nlet text = String(7)\nlet letter = Character(\"A\")\nlet flag = Bool(\"true\") ?? false\nprint(number, text, letter, flag)",
        "42 7 A true",
        "تا جای ممکن از as? و مقداردهی امن استفاده کن و از as! فقط وقتی نوع قطعی است بهره ببر. (تمرین «String to Number» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(239,
        "Number to String",
        "Number to String: تبدیل نوع در Swift با initializerها و عملگرهای is، as، as? و as! انجام می‌شود و Casting ایمنی را در زمان اجرا بررسی می‌کند.",
        ["Number to String: تبدیل عددی صریح است و Swift تبدیل ضمنی میان Int و Double را انجام نمی‌دهد؛ رشته به عدد ممکن است nil برگرداند.", "Number to String: Upcasting همیشه امن است، Downcasting با as? اختیاری و با as! پرخطر است؛ type(of:) و Mirror اطلاعات نوع را نشان می‌دهند.", "این درس بخشی از «08. Swift Type Casting and Conversion» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Number to String\nlet number = Int(\"42\") ?? 0\nlet text = String(7)\nlet letter = Character(\"A\")\nlet flag = Bool(\"true\") ?? false\nprint(number, text, letter, flag)",
        "42 7 A true",
        "تا جای ممکن از as? و مقداردهی امن استفاده کن و از as! فقط وقتی نوع قطعی است بهره ببر. (تمرین «Number to String» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(240,
        "Character Conversion",
        "Character Conversion: تبدیل نوع در Swift با initializerها و عملگرهای is، as، as? و as! انجام می‌شود و Casting ایمنی را در زمان اجرا بررسی می‌کند.",
        ["Character Conversion: تبدیل عددی صریح است و Swift تبدیل ضمنی میان Int و Double را انجام نمی‌دهد؛ رشته به عدد ممکن است nil برگرداند.", "Character Conversion: Upcasting همیشه امن است، Downcasting با as? اختیاری و با as! پرخطر است؛ type(of:) و Mirror اطلاعات نوع را نشان می‌دهند.", "این درس بخشی از «08. Swift Type Casting and Conversion» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Character Conversion\nlet number = Int(\"42\") ?? 0\nlet text = String(7)\nlet letter = Character(\"A\")\nlet flag = Bool(\"true\") ?? false\nprint(number, text, letter, flag)",
        "42 7 A true",
        "تا جای ممکن از as? و مقداردهی امن استفاده کن و از as! فقط وقتی نوع قطعی است بهره ببر. (تمرین «Character Conversion» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(241,
        "Bool Conversion",
        "Bool Conversion: تبدیل نوع در Swift با initializerها و عملگرهای is، as، as? و as! انجام می‌شود و Casting ایمنی را در زمان اجرا بررسی می‌کند.",
        ["Bool Conversion: تبدیل عددی صریح است و Swift تبدیل ضمنی میان Int و Double را انجام نمی‌دهد؛ رشته به عدد ممکن است nil برگرداند.", "Bool Conversion: Upcasting همیشه امن است، Downcasting با as? اختیاری و با as! پرخطر است؛ type(of:) و Mirror اطلاعات نوع را نشان می‌دهند.", "این درس بخشی از «08. Swift Type Casting and Conversion» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Bool Conversion\nlet number = Int(\"42\") ?? 0\nlet text = String(7)\nlet letter = Character(\"A\")\nlet flag = Bool(\"true\") ?? false\nprint(number, text, letter, flag)",
        "42 7 A true",
        "تا جای ممکن از as? و مقداردهی امن استفاده کن و از as! فقط وقتی نوع قطعی است بهره ببر. (تمرین «Bool Conversion» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(242,
        "Initializer-Based Conversion",
        "Initializer-Based Conversion: تبدیل نوع در Swift با initializerها و عملگرهای is، as، as? و as! انجام می‌شود و Casting ایمنی را در زمان اجرا بررسی می‌کند.",
        ["Initializer-Based Conversion: تبدیل عددی صریح است و Swift تبدیل ضمنی میان Int و Double را انجام نمی‌دهد؛ رشته به عدد ممکن است nil برگرداند.", "Initializer-Based Conversion: Upcasting همیشه امن است، Downcasting با as? اختیاری و با as! پرخطر است؛ type(of:) و Mirror اطلاعات نوع را نشان می‌دهند.", "این درس بخشی از «08. Swift Type Casting and Conversion» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Initializer-Based Conversion\nlet number = Int(\"42\") ?? 0\nlet text = String(7)\nlet letter = Character(\"A\")\nlet flag = Bool(\"true\") ?? false\nprint(number, text, letter, flag)",
        "42 7 A true",
        "تا جای ممکن از as? و مقداردهی امن استفاده کن و از as! فقط وقتی نوع قطعی است بهره ببر. (تمرین «Initializer-Based Conversion» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(243,
        "Type Casting Operators",
        "Type Casting Operators: تبدیل نوع در Swift با initializerها و عملگرهای is، as، as? و as! انجام می‌شود و Casting ایمنی را در زمان اجرا بررسی می‌کند.",
        ["Type Casting Operators: تبدیل عددی صریح است و Swift تبدیل ضمنی میان Int و Double را انجام نمی‌دهد؛ رشته به عدد ممکن است nil برگرداند.", "Type Casting Operators: Upcasting همیشه امن است، Downcasting با as? اختیاری و با as! پرخطر است؛ type(of:) و Mirror اطلاعات نوع را نشان می‌دهند.", "این درس بخشی از «08. Swift Type Casting and Conversion» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Casting Operators\nlet value: Any = \"Swift\"\nprint(value is String, type(of: value))",
        "true String",
        "تا جای ممکن از as? و مقداردهی امن استفاده کن و از as! فقط وقتی نوع قطعی است بهره ببر. (تمرین «Type Casting Operators» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(244,
        "is Operator",
        "is Operator: تبدیل نوع در Swift با initializerها و عملگرهای is، as، as? و as! انجام می‌شود و Casting ایمنی را در زمان اجرا بررسی می‌کند.",
        ["is Operator: تبدیل عددی صریح است و Swift تبدیل ضمنی میان Int و Double را انجام نمی‌دهد؛ رشته به عدد ممکن است nil برگرداند.", "is Operator: Upcasting همیشه امن است، Downcasting با as? اختیاری و با as! پرخطر است؛ type(of:) و Mirror اطلاعات نوع را نشان می‌دهند.", "این درس بخشی از «08. Swift Type Casting and Conversion» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// is Operator\nlet value: Any = \"Swift\"\nprint(value is String, type(of: value))",
        "true String",
        "تا جای ممکن از as? و مقداردهی امن استفاده کن و از as! فقط وقتی نوع قطعی است بهره ببر. (تمرین «is Operator» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(245,
        "as Operator",
        "as Operator: تبدیل نوع در Swift با initializerها و عملگرهای is، as، as? و as! انجام می‌شود و Casting ایمنی را در زمان اجرا بررسی می‌کند.",
        ["as Operator: تبدیل عددی صریح است و Swift تبدیل ضمنی میان Int و Double را انجام نمی‌دهد؛ رشته به عدد ممکن است nil برگرداند.", "as Operator: Upcasting همیشه امن است، Downcasting با as? اختیاری و با as! پرخطر است؛ type(of:) و Mirror اطلاعات نوع را نشان می‌دهند.", "این درس بخشی از «08. Swift Type Casting and Conversion» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// as Operator\nlet value: Any = 42\nlet number = value as! Int\nprint(number)",
        "42",
        "تا جای ممکن از as? و مقداردهی امن استفاده کن و از as! فقط وقتی نوع قطعی است بهره ببر. (تمرین «as Operator» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(246,
        "as? Operator",
        "as? Operator: تبدیل نوع در Swift با initializerها و عملگرهای is، as، as? و as! انجام می‌شود و Casting ایمنی را در زمان اجرا بررسی می‌کند.",
        ["as? Operator: تبدیل عددی صریح است و Swift تبدیل ضمنی میان Int و Double را انجام نمی‌دهد؛ رشته به عدد ممکن است nil برگرداند.", "as? Operator: Upcasting همیشه امن است، Downcasting با as? اختیاری و با as! پرخطر است؛ type(of:) و Mirror اطلاعات نوع را نشان می‌دهند.", "این درس بخشی از «08. Swift Type Casting and Conversion» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// as? Operator\nlet value: Any = 42\nlet number = value as! Int\nprint(number)",
        "42",
        "تا جای ممکن از as? و مقداردهی امن استفاده کن و از as! فقط وقتی نوع قطعی است بهره ببر. (تمرین «as? Operator» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(247,
        "as! Operator",
        "as! Operator: تبدیل نوع در Swift با initializerها و عملگرهای is، as، as? و as! انجام می‌شود و Casting ایمنی را در زمان اجرا بررسی می‌کند.",
        ["as! Operator: تبدیل عددی صریح است و Swift تبدیل ضمنی میان Int و Double را انجام نمی‌دهد؛ رشته به عدد ممکن است nil برگرداند.", "as! Operator: Upcasting همیشه امن است، Downcasting با as? اختیاری و با as! پرخطر است؛ type(of:) و Mirror اطلاعات نوع را نشان می‌دهند.", "این درس بخشی از «08. Swift Type Casting and Conversion» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// as! Operator\nlet value: Any = 42\nlet number = value as! Int\nprint(number)",
        "42",
        "تا جای ممکن از as? و مقداردهی امن استفاده کن و از as! فقط وقتی نوع قطعی است بهره ببر. (تمرین «as! Operator» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(248,
        "Upcasting",
        "Upcasting: تبدیل نوع در Swift با initializerها و عملگرهای is، as، as? و as! انجام می‌شود و Casting ایمنی را در زمان اجرا بررسی می‌کند.",
        ["Upcasting: تبدیل عددی صریح است و Swift تبدیل ضمنی میان Int و Double را انجام نمی‌دهد؛ رشته به عدد ممکن است nil برگرداند.", "Upcasting: Upcasting همیشه امن است، Downcasting با as? اختیاری و با as! پرخطر است؛ type(of:) و Mirror اطلاعات نوع را نشان می‌دهند.", "این درس بخشی از «08. Swift Type Casting and Conversion» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Upcasting\nclass Animal {}\nclass Dog: Animal {}\nlet dog = Dog()\nlet animal = dog as Animal\nprint(type(of: animal))",
        "Dog",
        "تا جای ممکن از as? و مقداردهی امن استفاده کن و از as! فقط وقتی نوع قطعی است بهره ببر. (تمرین «Upcasting» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(249,
        "Downcasting",
        "Downcasting: تبدیل نوع در Swift با initializerها و عملگرهای is، as، as? و as! انجام می‌شود و Casting ایمنی را در زمان اجرا بررسی می‌کند.",
        ["Downcasting: تبدیل عددی صریح است و Swift تبدیل ضمنی میان Int و Double را انجام نمی‌دهد؛ رشته به عدد ممکن است nil برگرداند.", "Downcasting: Upcasting همیشه امن است، Downcasting با as? اختیاری و با as! پرخطر است؛ type(of:) و Mirror اطلاعات نوع را نشان می‌دهند.", "این درس بخشی از «08. Swift Type Casting and Conversion» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Downcasting\nlet values: [Any] = [1, \"two\"]\nif let text = values[1] as? String {\n    print(text)\n}",
        "two",
        "تا جای ممکن از as? و مقداردهی امن استفاده کن و از as! فقط وقتی نوع قطعی است بهره ببر. (تمرین «Downcasting» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(250,
        "Type Checking",
        "Type Checking: تبدیل نوع در Swift با initializerها و عملگرهای is، as، as? و as! انجام می‌شود و Casting ایمنی را در زمان اجرا بررسی می‌کند.",
        ["Type Checking: تبدیل عددی صریح است و Swift تبدیل ضمنی میان Int و Double را انجام نمی‌دهد؛ رشته به عدد ممکن است nil برگرداند.", "Type Checking: Upcasting همیشه امن است، Downcasting با as? اختیاری و با as! پرخطر است؛ type(of:) و Mirror اطلاعات نوع را نشان می‌دهند.", "این درس بخشی از «08. Swift Type Casting and Conversion» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Checking\nlet value: Any = \"Swift\"\nprint(value is String, type(of: value))",
        "true String",
        "تا جای ممکن از as? و مقداردهی امن استفاده کن و از as! فقط وقتی نوع قطعی است بهره ببر. (تمرین «Type Checking» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(251,
        "Type Introspection",
        "Type Introspection: تبدیل نوع در Swift با initializerها و عملگرهای is، as، as? و as! انجام می‌شود و Casting ایمنی را در زمان اجرا بررسی می‌کند.",
        ["Type Introspection: تبدیل عددی صریح است و Swift تبدیل ضمنی میان Int و Double را انجام نمی‌دهد؛ رشته به عدد ممکن است nil برگرداند.", "Type Introspection: Upcasting همیشه امن است، Downcasting با as? اختیاری و با as! پرخطر است؛ type(of:) و Mirror اطلاعات نوع را نشان می‌دهند.", "این درس بخشی از «08. Swift Type Casting and Conversion» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Introspection\nlet value: Any = \"Swift\"\nprint(value is String, type(of: value))",
        "true String",
        "تا جای ممکن از as? و مقداردهی امن استفاده کن و از as! فقط وقتی نوع قطعی است بهره ببر. (تمرین «Type Introspection» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(252,
        "type(of:)",
        "type(of:): تبدیل نوع در Swift با initializerها و عملگرهای is، as، as? و as! انجام می‌شود و Casting ایمنی را در زمان اجرا بررسی می‌کند.",
        ["type(of:): تبدیل عددی صریح است و Swift تبدیل ضمنی میان Int و Double را انجام نمی‌دهد؛ رشته به عدد ممکن است nil برگرداند.", "type(of:): Upcasting همیشه امن است، Downcasting با as? اختیاری و با as! پرخطر است؛ type(of:) و Mirror اطلاعات نوع را نشان می‌دهند.", "این درس بخشی از «08. Swift Type Casting and Conversion» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// type(of:)\nlet value: Any = \"Swift\"\nprint(value is String, type(of: value))",
        "true String",
        "تا جای ممکن از as? و مقداردهی امن استفاده کن و از as! فقط وقتی نوع قطعی است بهره ببر. (تمرین «type(of:)» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(253,
        "Mirror",
        "Mirror: تبدیل نوع در Swift با initializerها و عملگرهای is، as، as? و as! انجام می‌شود و Casting ایمنی را در زمان اجرا بررسی می‌کند.",
        ["Mirror: تبدیل عددی صریح است و Swift تبدیل ضمنی میان Int و Double را انجام نمی‌دهد؛ رشته به عدد ممکن است nil برگرداند.", "Mirror: Upcasting همیشه امن است، Downcasting با as? اختیاری و با as! پرخطر است؛ type(of:) و Mirror اطلاعات نوع را نشان می‌دهند.", "این درس بخشی از «08. Swift Type Casting and Conversion» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Mirror\nstruct User { let name = \"Ali\"; let age = 22 }\nlet mirror = Mirror(reflecting: User())\nprint(mirror.children.count)",
        "2",
        "تا جای ممکن از as? و مقداردهی امن استفاده کن و از as! فقط وقتی نوع قطعی است بهره ببر. (تمرین «Mirror» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(254,
        "Any and AnyObject Casting",
        "Any and AnyObject Casting: تبدیل نوع در Swift با initializerها و عملگرهای is، as، as? و as! انجام می‌شود و Casting ایمنی را در زمان اجرا بررسی می‌کند.",
        ["Any and AnyObject Casting: تبدیل عددی صریح است و Swift تبدیل ضمنی میان Int و Double را انجام نمی‌دهد؛ رشته به عدد ممکن است nil برگرداند.", "Any and AnyObject Casting: Upcasting همیشه امن است، Downcasting با as? اختیاری و با as! پرخطر است؛ type(of:) و Mirror اطلاعات نوع را نشان می‌دهند.", "این درس بخشی از «08. Swift Type Casting and Conversion» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Any and AnyObject Casting\nlet values: [Any] = [1, \"two\"]\nif let text = values[1] as? String {\n    print(text)\n}",
        "two",
        "تا جای ممکن از as? و مقداردهی امن استفاده کن و از as! فقط وقتی نوع قطعی است بهره ببر. (تمرین «Any and AnyObject Casting» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(255,
        "Type Conversion Errors",
        "Type Conversion Errors: تبدیل نوع در Swift با initializerها و عملگرهای is، as، as? و as! انجام می‌شود و Casting ایمنی را در زمان اجرا بررسی می‌کند.",
        ["Type Conversion Errors: تبدیل عددی صریح است و Swift تبدیل ضمنی میان Int و Double را انجام نمی‌دهد؛ رشته به عدد ممکن است nil برگرداند.", "Type Conversion Errors: Upcasting همیشه امن است، Downcasting با as? اختیاری و با as! پرخطر است؛ type(of:) و Mirror اطلاعات نوع را نشان می‌دهند.", "این درس بخشی از «08. Swift Type Casting and Conversion» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Conversion Errors\nstruct User { let name = \"Ali\"; let age = 22 }\nlet mirror = Mirror(reflecting: User())\nprint(mirror.children.count)",
        "2",
        "تا جای ممکن از as? و مقداردهی امن استفاده کن و از as! فقط وقتی نوع قطعی است بهره ببر. (تمرین «Type Conversion Errors» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(256,
        "Lossy Conversion",
        "Lossy Conversion: تبدیل نوع در Swift با initializerها و عملگرهای is، as، as? و as! انجام می‌شود و Casting ایمنی را در زمان اجرا بررسی می‌کند.",
        ["Lossy Conversion: تبدیل عددی صریح است و Swift تبدیل ضمنی میان Int و Double را انجام نمی‌دهد؛ رشته به عدد ممکن است nil برگرداند.", "Lossy Conversion: Upcasting همیشه امن است، Downcasting با as? اختیاری و با as! پرخطر است؛ type(of:) و Mirror اطلاعات نوع را نشان می‌دهند.", "این درس بخشی از «08. Swift Type Casting and Conversion» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Lossy Conversion\nlet value = 3.9\nlet truncated = Int(value)\nprint(truncated)",
        "3",
        "تا جای ممکن از as? و مقداردهی امن استفاده کن و از as! فقط وقتی نوع قطعی است بهره ببر. (تمرین «Lossy Conversion» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(257,
        "Safe Type Conversion",
        "Safe Type Conversion: تبدیل نوع در Swift با initializerها و عملگرهای is، as، as? و as! انجام می‌شود و Casting ایمنی را در زمان اجرا بررسی می‌کند.",
        ["Safe Type Conversion: تبدیل عددی صریح است و Swift تبدیل ضمنی میان Int و Double را انجام نمی‌دهد؛ رشته به عدد ممکن است nil برگرداند.", "Safe Type Conversion: Upcasting همیشه امن است، Downcasting با as? اختیاری و با as! پرخطر است؛ type(of:) و Mirror اطلاعات نوع را نشان می‌دهند.", "این درس بخشی از «08. Swift Type Casting and Conversion» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Safe Type Conversion\nlet values: [Any] = [1, \"two\"]\nif let text = values[1] as? String {\n    print(text)\n}",
        "two",
        "تا جای ممکن از as? و مقداردهی امن استفاده کن و از as! فقط وقتی نوع قطعی است بهره ببر. (تمرین «Safe Type Conversion» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
