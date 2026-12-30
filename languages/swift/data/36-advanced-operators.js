(function () {
    const add = swiftGroup("36. Swift Advanced Operators");

    add(1232,
        "Advanced Operators",
        "Advanced Operators: عملگرهای پیشرفتهٔ Swift شامل عملگرهای بیتی، سرریز، سفارشی، اولویت‌دار و overload هستند.",
        ["Advanced Operators: عملگرهای بیتی روی نمایش دودویی کار می‌کنند و عملگرهای &+، &- و &* سرریز را پوشش می‌دهند.", "Advanced Operators: می‌توان عملگر جدید با prefix/infix/postfix و precedencegroup تعریف کرد و برای نوع‌ها operator function نوشت.", "این درس بخشی از «36. Swift Advanced Operators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Advanced Operators\nlet value = 0b1010\\nprint(value, ~value)",
        "10 -11",
        "عملگر سفارشی را فقط برای عملیات ریاضی/دامنه‌ای طبیعی تعریف کن و precedence و associativity را صریح مشخص کن. (تمرین «Advanced Operators» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1233,
        "Bitwise Operators",
        "Bitwise Operators: عملگرهای پیشرفتهٔ Swift شامل عملگرهای بیتی، سرریز، سفارشی، اولویت‌دار و overload هستند.",
        ["Bitwise Operators: عملگرهای بیتی روی نمایش دودویی کار می‌کنند و عملگرهای &+، &- و &* سرریز را پوشش می‌دهند.", "Bitwise Operators: می‌توان عملگر جدید با prefix/infix/postfix و precedencegroup تعریف کرد و برای نوع‌ها operator function نوشت.", "این درس بخشی از «36. Swift Advanced Operators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Bitwise Operators\nlet value = 0b0101\\nprint(~value, String(value, radix: 2))",
        "-6 101",
        "عملگر سفارشی را فقط برای عملیات ریاضی/دامنه‌ای طبیعی تعریف کن و precedence و associativity را صریح مشخص کن. (تمرین «Bitwise Operators» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1234,
        "Bitwise NOT",
        "Bitwise NOT: عملگرهای پیشرفتهٔ Swift شامل عملگرهای بیتی، سرریز، سفارشی، اولویت‌دار و overload هستند.",
        ["Bitwise NOT: عملگرهای بیتی روی نمایش دودویی کار می‌کنند و عملگرهای &+، &- و &* سرریز را پوشش می‌دهند.", "Bitwise NOT: می‌توان عملگر جدید با prefix/infix/postfix و precedencegroup تعریف کرد و برای نوع‌ها operator function نوشت.", "این درس بخشی از «36. Swift Advanced Operators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Bitwise NOT\nlet value = 0b0101\\nprint(~value, String(value, radix: 2))",
        "-6 101",
        "عملگر سفارشی را فقط برای عملیات ریاضی/دامنه‌ای طبیعی تعریف کن و precedence و associativity را صریح مشخص کن. (تمرین «Bitwise NOT» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1235,
        "Bitwise AND",
        "Bitwise AND: عملگرهای پیشرفتهٔ Swift شامل عملگرهای بیتی، سرریز، سفارشی، اولویت‌دار و overload هستند.",
        ["Bitwise AND: عملگرهای بیتی روی نمایش دودویی کار می‌کنند و عملگرهای &+، &- و &* سرریز را پوشش می‌دهند.", "Bitwise AND: می‌توان عملگر جدید با prefix/infix/postfix و precedencegroup تعریف کرد و برای نوع‌ها operator function نوشت.", "این درس بخشی از «36. Swift Advanced Operators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Bitwise AND\nprint(0b1100 & 0b1010)",
        "8",
        "عملگر سفارشی را فقط برای عملیات ریاضی/دامنه‌ای طبیعی تعریف کن و precedence و associativity را صریح مشخص کن. (تمرین «Bitwise AND» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1236,
        "Bitwise OR",
        "Bitwise OR: عملگرهای پیشرفتهٔ Swift شامل عملگرهای بیتی، سرریز، سفارشی، اولویت‌دار و overload هستند.",
        ["Bitwise OR: عملگرهای بیتی روی نمایش دودویی کار می‌کنند و عملگرهای &+، &- و &* سرریز را پوشش می‌دهند.", "Bitwise OR: می‌توان عملگر جدید با prefix/infix/postfix و precedencegroup تعریف کرد و برای نوع‌ها operator function نوشت.", "این درس بخشی از «36. Swift Advanced Operators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Bitwise OR\nprint(0b1100 | 0b1010)",
        "14",
        "عملگر سفارشی را فقط برای عملیات ریاضی/دامنه‌ای طبیعی تعریف کن و precedence و associativity را صریح مشخص کن. (تمرین «Bitwise OR» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1237,
        "Bitwise XOR",
        "Bitwise XOR: عملگرهای پیشرفتهٔ Swift شامل عملگرهای بیتی، سرریز، سفارشی، اولویت‌دار و overload هستند.",
        ["Bitwise XOR: عملگرهای بیتی روی نمایش دودویی کار می‌کنند و عملگرهای &+، &- و &* سرریز را پوشش می‌دهند.", "Bitwise XOR: می‌توان عملگر جدید با prefix/infix/postfix و precedencegroup تعریف کرد و برای نوع‌ها operator function نوشت.", "این درس بخشی از «36. Swift Advanced Operators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Bitwise XOR\nprint(0b1100 ^ 0b1010)",
        "6",
        "عملگر سفارشی را فقط برای عملیات ریاضی/دامنه‌ای طبیعی تعریف کن و precedence و associativity را صریح مشخص کن. (تمرین «Bitwise XOR» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1238,
        "Bitwise Left Shift",
        "Bitwise Left Shift: عملگرهای پیشرفتهٔ Swift شامل عملگرهای بیتی، سرریز، سفارشی، اولویت‌دار و overload هستند.",
        ["Bitwise Left Shift: عملگرهای بیتی روی نمایش دودویی کار می‌کنند و عملگرهای &+، &- و &* سرریز را پوشش می‌دهند.", "Bitwise Left Shift: می‌توان عملگر جدید با prefix/infix/postfix و precedencegroup تعریف کرد و برای نوع‌ها operator function نوشت.", "این درس بخشی از «36. Swift Advanced Operators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Bitwise Left Shift\nprint(0b0011 << 2)",
        "12",
        "عملگر سفارشی را فقط برای عملیات ریاضی/دامنه‌ای طبیعی تعریف کن و precedence و associativity را صریح مشخص کن. (تمرین «Bitwise Left Shift» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1239,
        "Bitwise Right Shift",
        "Bitwise Right Shift: عملگرهای پیشرفتهٔ Swift شامل عملگرهای بیتی، سرریز، سفارشی، اولویت‌دار و overload هستند.",
        ["Bitwise Right Shift: عملگرهای بیتی روی نمایش دودویی کار می‌کنند و عملگرهای &+، &- و &* سرریز را پوشش می‌دهند.", "Bitwise Right Shift: می‌توان عملگر جدید با prefix/infix/postfix و precedencegroup تعریف کرد و برای نوع‌ها operator function نوشت.", "این درس بخشی از «36. Swift Advanced Operators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Bitwise Right Shift\nprint(0b1100 >> 2)",
        "3",
        "عملگر سفارشی را فقط برای عملیات ریاضی/دامنه‌ای طبیعی تعریف کن و precedence و associativity را صریح مشخص کن. (تمرین «Bitwise Right Shift» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1240,
        "Overflow Arithmetic",
        "Overflow Arithmetic: عملگرهای پیشرفتهٔ Swift شامل عملگرهای بیتی، سرریز، سفارشی، اولویت‌دار و overload هستند.",
        ["Overflow Arithmetic: عملگرهای بیتی روی نمایش دودویی کار می‌کنند و عملگرهای &+، &- و &* سرریز را پوشش می‌دهند.", "Overflow Arithmetic: می‌توان عملگر جدید با prefix/infix/postfix و precedencegroup تعریف کرد و برای نوع‌ها operator function نوشت.", "این درس بخشی از «36. Swift Advanced Operators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Overflow Arithmetic\nprint(Int8.max &+ 1)",
        "-128",
        "عملگر سفارشی را فقط برای عملیات ریاضی/دامنه‌ای طبیعی تعریف کن و precedence و associativity را صریح مشخص کن. (تمرین «Overflow Arithmetic» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1241,
        "Overflow Addition",
        "Overflow Addition: عملگرهای پیشرفتهٔ Swift شامل عملگرهای بیتی، سرریز، سفارشی، اولویت‌دار و overload هستند.",
        ["Overflow Addition: عملگرهای بیتی روی نمایش دودویی کار می‌کنند و عملگرهای &+، &- و &* سرریز را پوشش می‌دهند.", "Overflow Addition: می‌توان عملگر جدید با prefix/infix/postfix و precedencegroup تعریف کرد و برای نوع‌ها operator function نوشت.", "این درس بخشی از «36. Swift Advanced Operators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Overflow Addition\nprint(Int8.max &+ 1)",
        "-128",
        "عملگر سفارشی را فقط برای عملیات ریاضی/دامنه‌ای طبیعی تعریف کن و precedence و associativity را صریح مشخص کن. (تمرین «Overflow Addition» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1242,
        "Overflow Subtraction",
        "Overflow Subtraction: عملگرهای پیشرفتهٔ Swift شامل عملگرهای بیتی، سرریز، سفارشی، اولویت‌دار و overload هستند.",
        ["Overflow Subtraction: عملگرهای بیتی روی نمایش دودویی کار می‌کنند و عملگرهای &+، &- و &* سرریز را پوشش می‌دهند.", "Overflow Subtraction: می‌توان عملگر جدید با prefix/infix/postfix و precedencegroup تعریف کرد و برای نوع‌ها operator function نوشت.", "این درس بخشی از «36. Swift Advanced Operators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Overflow Subtraction\nprint(Int8.min &- 1)",
        "127",
        "عملگر سفارشی را فقط برای عملیات ریاضی/دامنه‌ای طبیعی تعریف کن و precedence و associativity را صریح مشخص کن. (تمرین «Overflow Subtraction» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1243,
        "Overflow Multiplication",
        "Overflow Multiplication: عملگرهای پیشرفتهٔ Swift شامل عملگرهای بیتی، سرریز، سفارشی، اولویت‌دار و overload هستند.",
        ["Overflow Multiplication: عملگرهای بیتی روی نمایش دودویی کار می‌کنند و عملگرهای &+، &- و &* سرریز را پوشش می‌دهند.", "Overflow Multiplication: می‌توان عملگر جدید با prefix/infix/postfix و precedencegroup تعریف کرد و برای نوع‌ها operator function نوشت.", "این درس بخشی از «36. Swift Advanced Operators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Overflow Multiplication\nprint(Int8(100) &* 2)",
        "-56",
        "عملگر سفارشی را فقط برای عملیات ریاضی/دامنه‌ای طبیعی تعریف کن و precedence و associativity را صریح مشخص کن. (تمرین «Overflow Multiplication» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1244,
        "Overflow Division",
        "Overflow Division: عملگرهای پیشرفتهٔ Swift شامل عملگرهای بیتی، سرریز، سفارشی، اولویت‌دار و overload هستند.",
        ["Overflow Division: عملگرهای بیتی روی نمایش دودویی کار می‌کنند و عملگرهای &+، &- و &* سرریز را پوشش می‌دهند.", "Overflow Division: می‌توان عملگر جدید با prefix/infix/postfix و precedencegroup تعریف کرد و برای نوع‌ها operator function نوشت.", "این درس بخشی از «36. Swift Advanced Operators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Overflow Division\nlet result = Int.min.dividedReportingOverflow(by: -1)\\nprint(result.overflow, result.partialValue == Int.min)",
        "true true",
        "عملگر سفارشی را فقط برای عملیات ریاضی/دامنه‌ای طبیعی تعریف کن و precedence و associativity را صریح مشخص کن. (تمرین «Overflow Division» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1245,
        "Custom Operators",
        "Custom Operators: عملگرهای پیشرفتهٔ Swift شامل عملگرهای بیتی، سرریز، سفارشی، اولویت‌دار و overload هستند.",
        ["Custom Operators: عملگرهای بیتی روی نمایش دودویی کار می‌کنند و عملگرهای &+، &- و &* سرریز را پوشش می‌دهند.", "Custom Operators: می‌توان عملگر جدید با prefix/infix/postfix و precedencegroup تعریف کرد و برای نوع‌ها operator function نوشت.", "این درس بخشی از «36. Swift Advanced Operators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Custom Operators\ninfix operator **: MultiplicationPrecedence\\nfunc ** (base: Int, power: Int) -> Int {\\n    var result = 1\\n    for _ in 0..<power { result *= base }\\n    return result\\n}\\nprint(2 ** 3)",
        "8",
        "عملگر سفارشی را فقط برای عملیات ریاضی/دامنه‌ای طبیعی تعریف کن و precedence و associativity را صریح مشخص کن. (تمرین «Custom Operators» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1246,
        "Operator Declaration",
        "Operator Declaration: عملگرهای پیشرفتهٔ Swift شامل عملگرهای بیتی، سرریز، سفارشی، اولویت‌دار و overload هستند.",
        ["Operator Declaration: عملگرهای بیتی روی نمایش دودویی کار می‌کنند و عملگرهای &+، &- و &* سرریز را پوشش می‌دهند.", "Operator Declaration: می‌توان عملگر جدید با prefix/infix/postfix و precedencegroup تعریف کرد و برای نوع‌ها operator function نوشت.", "این درس بخشی از «36. Swift Advanced Operators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Operator Declaration\ninfix operator **: MultiplicationPrecedence\\nfunc ** (base: Int, power: Int) -> Int {\\n    var result = 1\\n    for _ in 0..<power { result *= base }\\n    return result\\n}\\nprint(2 ** 3)",
        "8",
        "عملگر سفارشی را فقط برای عملیات ریاضی/دامنه‌ای طبیعی تعریف کن و precedence و associativity را صریح مشخص کن. (تمرین «Operator Declaration» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1247,
        "Prefix Operators",
        "Prefix Operators: عملگرهای پیشرفتهٔ Swift شامل عملگرهای بیتی، سرریز، سفارشی، اولویت‌دار و overload هستند.",
        ["Prefix Operators: عملگرهای بیتی روی نمایش دودویی کار می‌کنند و عملگرهای &+، &- و &* سرریز را پوشش می‌دهند.", "Prefix Operators: می‌توان عملگر جدید با prefix/infix/postfix و precedencegroup تعریف کرد و برای نوع‌ها operator function نوشت.", "این درس بخشی از «36. Swift Advanced Operators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Prefix Operators\nprefix operator +++\\nprefix func +++ (value: Int) -> Int { value + 2 }\\npostfix operator ---\\npostfix func --- (value: Int) -> Int { value - 2 }\\nprint(+++5, 5---)",
        "7 3",
        "عملگر سفارشی را فقط برای عملیات ریاضی/دامنه‌ای طبیعی تعریف کن و precedence و associativity را صریح مشخص کن. (تمرین «Prefix Operators» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1248,
        "Infix Operators",
        "Infix Operators: عملگرهای پیشرفتهٔ Swift شامل عملگرهای بیتی، سرریز، سفارشی، اولویت‌دار و overload هستند.",
        ["Infix Operators: عملگرهای بیتی روی نمایش دودویی کار می‌کنند و عملگرهای &+، &- و &* سرریز را پوشش می‌دهند.", "Infix Operators: می‌توان عملگر جدید با prefix/infix/postfix و precedencegroup تعریف کرد و برای نوع‌ها operator function نوشت.", "این درس بخشی از «36. Swift Advanced Operators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Infix Operators\nprefix operator +++\\nprefix func +++ (value: Int) -> Int { value + 2 }\\npostfix operator ---\\npostfix func --- (value: Int) -> Int { value - 2 }\\nprint(+++5, 5---)",
        "7 3",
        "عملگر سفارشی را فقط برای عملیات ریاضی/دامنه‌ای طبیعی تعریف کن و precedence و associativity را صریح مشخص کن. (تمرین «Infix Operators» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1249,
        "Postfix Operators",
        "Postfix Operators: عملگرهای پیشرفتهٔ Swift شامل عملگرهای بیتی، سرریز، سفارشی، اولویت‌دار و overload هستند.",
        ["Postfix Operators: عملگرهای بیتی روی نمایش دودویی کار می‌کنند و عملگرهای &+، &- و &* سرریز را پوشش می‌دهند.", "Postfix Operators: می‌توان عملگر جدید با prefix/infix/postfix و precedencegroup تعریف کرد و برای نوع‌ها operator function نوشت.", "این درس بخشی از «36. Swift Advanced Operators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Postfix Operators\nprefix operator +++\\nprefix func +++ (value: Int) -> Int { value + 2 }\\npostfix operator ---\\npostfix func --- (value: Int) -> Int { value - 2 }\\nprint(+++5, 5---)",
        "7 3",
        "عملگر سفارشی را فقط برای عملیات ریاضی/دامنه‌ای طبیعی تعریف کن و precedence و associativity را صریح مشخص کن. (تمرین «Postfix Operators» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1250,
        "Operator Functions",
        "Operator Functions: عملگرهای پیشرفتهٔ Swift شامل عملگرهای بیتی، سرریز، سفارشی، اولویت‌دار و overload هستند.",
        ["Operator Functions: عملگرهای بیتی روی نمایش دودویی کار می‌کنند و عملگرهای &+، &- و &* سرریز را پوشش می‌دهند.", "Operator Functions: می‌توان عملگر جدید با prefix/infix/postfix و precedencegroup تعریف کرد و برای نوع‌ها operator function نوشت.", "این درس بخشی از «36. Swift Advanced Operators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Operator Functions\ninfix operator **: MultiplicationPrecedence\\nfunc ** (base: Int, power: Int) -> Int {\\n    var result = 1\\n    for _ in 0..<power { result *= base }\\n    return result\\n}\\nprint(2 ** 3)",
        "8",
        "عملگر سفارشی را فقط برای عملیات ریاضی/دامنه‌ای طبیعی تعریف کن و precedence و associativity را صریح مشخص کن. (تمرین «Operator Functions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1251,
        "Precedence Groups",
        "Precedence Groups: عملگرهای پیشرفتهٔ Swift شامل عملگرهای بیتی، سرریز، سفارشی، اولویت‌دار و overload هستند.",
        ["Precedence Groups: عملگرهای بیتی روی نمایش دودویی کار می‌کنند و عملگرهای &+، &- و &* سرریز را پوشش می‌دهند.", "Precedence Groups: می‌توان عملگر جدید با prefix/infix/postfix و precedencegroup تعریف کرد و برای نوع‌ها operator function نوشت.", "این درس بخشی از «36. Swift Advanced Operators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Precedence Groups\ninfix operator **: MultiplicationPrecedence\\nfunc ** (base: Int, power: Int) -> Int {\\n    var result = 1\\n    for _ in 0..<power { result *= base }\\n    return result\\n}\\nprint(2 ** 3)",
        "8",
        "عملگر سفارشی را فقط برای عملیات ریاضی/دامنه‌ای طبیعی تعریف کن و precedence و associativity را صریح مشخص کن. (تمرین «Precedence Groups» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1252,
        "Associativity",
        "Associativity: عملگرهای پیشرفتهٔ Swift شامل عملگرهای بیتی، سرریز، سفارشی، اولویت‌دار و overload هستند.",
        ["Associativity: عملگرهای بیتی روی نمایش دودویی کار می‌کنند و عملگرهای &+، &- و &* سرریز را پوشش می‌دهند.", "Associativity: می‌توان عملگر جدید با prefix/infix/postfix و precedencegroup تعریف کرد و برای نوع‌ها operator function نوشت.", "این درس بخشی از «36. Swift Advanced Operators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Associativity\ninfix operator **: MultiplicationPrecedence\\nfunc ** (base: Int, power: Int) -> Int {\\n    var result = 1\\n    for _ in 0..<power { result *= base }\\n    return result\\n}\\nprint(2 ** 3)",
        "8",
        "عملگر سفارشی را فقط برای عملیات ریاضی/دامنه‌ای طبیعی تعریف کن و precedence و associativity را صریح مشخص کن. (تمرین «Associativity» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1253,
        "Operator Overloading",
        "Operator Overloading: عملگرهای پیشرفتهٔ Swift شامل عملگرهای بیتی، سرریز، سفارشی، اولویت‌دار و overload هستند.",
        ["Operator Overloading: عملگرهای بیتی روی نمایش دودویی کار می‌کنند و عملگرهای &+، &- و &* سرریز را پوشش می‌دهند.", "Operator Overloading: می‌توان عملگر جدید با prefix/infix/postfix و precedencegroup تعریف کرد و برای نوع‌ها operator function نوشت.", "این درس بخشی از «36. Swift Advanced Operators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Operator Overloading\nstruct Vector { let x: Int; let y: Int }\\nfunc + (lhs: Vector, rhs: Vector) -> Vector {\\n    Vector(x: lhs.x + rhs.x, y: lhs.y + rhs.y)\\n}\\nlet sum = Vector(x: 1, y: 2) + Vector(x: 3, y: 4)\\nprint(sum.x, sum.y)",
        "4 6",
        "عملگر سفارشی را فقط برای عملیات ریاضی/دامنه‌ای طبیعی تعریف کن و precedence و associativity را صریح مشخص کن. (تمرین «Operator Overloading» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1254,
        "Custom Precedence",
        "Custom Precedence: عملگرهای پیشرفتهٔ Swift شامل عملگرهای بیتی، سرریز، سفارشی، اولویت‌دار و overload هستند.",
        ["Custom Precedence: عملگرهای بیتی روی نمایش دودویی کار می‌کنند و عملگرهای &+، &- و &* سرریز را پوشش می‌دهند.", "Custom Precedence: می‌توان عملگر جدید با prefix/infix/postfix و precedencegroup تعریف کرد و برای نوع‌ها operator function نوشت.", "این درس بخشی از «36. Swift Advanced Operators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Custom Precedence\ninfix operator **: MultiplicationPrecedence\\nfunc ** (base: Int, power: Int) -> Int {\\n    var result = 1\\n    for _ in 0..<power { result *= base }\\n    return result\\n}\\nprint(2 ** 3)",
        "8",
        "عملگر سفارشی را فقط برای عملیات ریاضی/دامنه‌ای طبیعی تعریف کن و precedence و associativity را صریح مشخص کن. (تمرین «Custom Precedence» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1255,
        "Advanced Operator Best Practices",
        "Advanced Operator Best Practices: عملگرهای پیشرفتهٔ Swift شامل عملگرهای بیتی، سرریز، سفارشی، اولویت‌دار و overload هستند.",
        ["Advanced Operator Best Practices: عملگرهای بیتی روی نمایش دودویی کار می‌کنند و عملگرهای &+، &- و &* سرریز را پوشش می‌دهند.", "Advanced Operator Best Practices: می‌توان عملگر جدید با prefix/infix/postfix و precedencegroup تعریف کرد و برای نوع‌ها operator function نوشت.", "این درس بخشی از «36. Swift Advanced Operators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Advanced Operator Best Practices\nprint(5 &+ 2, 5 &- 2, 5 &* 2)",
        "7 3 10",
        "عملگر سفارشی را فقط برای عملیات ریاضی/دامنه‌ای طبیعی تعریف کن و precedence و associativity را صریح مشخص کن. (تمرین «Advanced Operator Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
