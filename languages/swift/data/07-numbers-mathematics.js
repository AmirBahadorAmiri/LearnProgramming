(function () {
    const add = swiftGroup("07. Swift Numbers and Mathematics");

    add(189,
        "Swift Numbers",
        "Swift Numbers: Swift اعداد صحیح و اعشاری را با literalهای گوناگون، عملگرهای سرریز و توابع ریاضی Foundation ارائه می‌کند.",
        ["Swift Numbers: اعداد صحیح با پیشوندهای 0b، 0o و 0x نوشته می‌شوند و جداکنندهٔ _ خوانایی را بالا می‌برد؛ سرریز در Swift به‌طور پیش‌فرض خطاست.", "Swift Numbers: توابعی مانند abs، min، max، pow، sqrt، ceil و floor از Foundation می‌آیند و Swift برای تصادف از random(in:) و RandomNumberGenerator استفاده می‌کند.", "این درس بخشی از «07. Swift Numbers and Mathematics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Swift Numbers\nlet binary = 0b1010\nlet octal = 0o12\nlet hex = 0x0A\nlet decimal = 1_000\nprint(binary, octal, hex, decimal)",
        "10 10 10 1000",
        "برای محاسبات پولی از Decimal و برای محاسبات علمی از Double استفاده کن و سرریز را آگاهانه مدیریت کن. (تمرین «Swift Numbers» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(190,
        "Integer Literals",
        "Integer Literals: Swift اعداد صحیح و اعشاری را با literalهای گوناگون، عملگرهای سرریز و توابع ریاضی Foundation ارائه می‌کند.",
        ["Integer Literals: اعداد صحیح با پیشوندهای 0b، 0o و 0x نوشته می‌شوند و جداکنندهٔ _ خوانایی را بالا می‌برد؛ سرریز در Swift به‌طور پیش‌فرض خطاست.", "Integer Literals: توابعی مانند abs، min، max، pow، sqrt، ceil و floor از Foundation می‌آیند و Swift برای تصادف از random(in:) و RandomNumberGenerator استفاده می‌کند.", "این درس بخشی از «07. Swift Numbers and Mathematics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Integer Literals\nlet binary = 0b1010\nlet octal = 0o12\nlet hex = 0x0A\nlet decimal = 1_000\nprint(binary, octal, hex, decimal)",
        "10 10 10 1000",
        "برای محاسبات پولی از Decimal و برای محاسبات علمی از Double استفاده کن و سرریز را آگاهانه مدیریت کن. (تمرین «Integer Literals» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(191,
        "Binary Integer Literals",
        "Binary Integer Literals: Swift اعداد صحیح و اعشاری را با literalهای گوناگون، عملگرهای سرریز و توابع ریاضی Foundation ارائه می‌کند.",
        ["Binary Integer Literals: اعداد صحیح با پیشوندهای 0b، 0o و 0x نوشته می‌شوند و جداکنندهٔ _ خوانایی را بالا می‌برد؛ سرریز در Swift به‌طور پیش‌فرض خطاست.", "Binary Integer Literals: توابعی مانند abs، min، max، pow، sqrt، ceil و floor از Foundation می‌آیند و Swift برای تصادف از random(in:) و RandomNumberGenerator استفاده می‌کند.", "این درس بخشی از «07. Swift Numbers and Mathematics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Binary Integer Literals\nlet binary = 0b1010\nlet octal = 0o12\nlet hex = 0x0A\nlet decimal = 1_000\nprint(binary, octal, hex, decimal)",
        "10 10 10 1000",
        "برای محاسبات پولی از Decimal و برای محاسبات علمی از Double استفاده کن و سرریز را آگاهانه مدیریت کن. (تمرین «Binary Integer Literals» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(192,
        "Octal Integer Literals",
        "Octal Integer Literals: Swift اعداد صحیح و اعشاری را با literalهای گوناگون، عملگرهای سرریز و توابع ریاضی Foundation ارائه می‌کند.",
        ["Octal Integer Literals: اعداد صحیح با پیشوندهای 0b، 0o و 0x نوشته می‌شوند و جداکنندهٔ _ خوانایی را بالا می‌برد؛ سرریز در Swift به‌طور پیش‌فرض خطاست.", "Octal Integer Literals: توابعی مانند abs، min، max، pow، sqrt، ceil و floor از Foundation می‌آیند و Swift برای تصادف از random(in:) و RandomNumberGenerator استفاده می‌کند.", "این درس بخشی از «07. Swift Numbers and Mathematics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Octal Integer Literals\nlet binary = 0b1010\nlet octal = 0o12\nlet hex = 0x0A\nlet decimal = 1_000\nprint(binary, octal, hex, decimal)",
        "10 10 10 1000",
        "برای محاسبات پولی از Decimal و برای محاسبات علمی از Double استفاده کن و سرریز را آگاهانه مدیریت کن. (تمرین «Octal Integer Literals» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(193,
        "Decimal Integer Literals",
        "Decimal Integer Literals: Swift اعداد صحیح و اعشاری را با literalهای گوناگون، عملگرهای سرریز و توابع ریاضی Foundation ارائه می‌کند.",
        ["Decimal Integer Literals: اعداد صحیح با پیشوندهای 0b، 0o و 0x نوشته می‌شوند و جداکنندهٔ _ خوانایی را بالا می‌برد؛ سرریز در Swift به‌طور پیش‌فرض خطاست.", "Decimal Integer Literals: توابعی مانند abs، min، max، pow، sqrt، ceil و floor از Foundation می‌آیند و Swift برای تصادف از random(in:) و RandomNumberGenerator استفاده می‌کند.", "این درس بخشی از «07. Swift Numbers and Mathematics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Decimal Integer Literals\nlet binary = 0b1010\nlet octal = 0o12\nlet hex = 0x0A\nlet decimal = 1_000\nprint(binary, octal, hex, decimal)",
        "10 10 10 1000",
        "برای محاسبات پولی از Decimal و برای محاسبات علمی از Double استفاده کن و سرریز را آگاهانه مدیریت کن. (تمرین «Decimal Integer Literals» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(194,
        "Hexadecimal Integer Literals",
        "Hexadecimal Integer Literals: Swift اعداد صحیح و اعشاری را با literalهای گوناگون، عملگرهای سرریز و توابع ریاضی Foundation ارائه می‌کند.",
        ["Hexadecimal Integer Literals: اعداد صحیح با پیشوندهای 0b، 0o و 0x نوشته می‌شوند و جداکنندهٔ _ خوانایی را بالا می‌برد؛ سرریز در Swift به‌طور پیش‌فرض خطاست.", "Hexadecimal Integer Literals: توابعی مانند abs، min، max، pow، sqrt، ceil و floor از Foundation می‌آیند و Swift برای تصادف از random(in:) و RandomNumberGenerator استفاده می‌کند.", "این درس بخشی از «07. Swift Numbers and Mathematics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Hexadecimal Integer Literals\nlet binary = 0b1010\nlet octal = 0o12\nlet hex = 0x0A\nlet decimal = 1_000\nprint(binary, octal, hex, decimal)",
        "10 10 10 1000",
        "برای محاسبات پولی از Decimal و برای محاسبات علمی از Double استفاده کن و سرریز را آگاهانه مدیریت کن. (تمرین «Hexadecimal Integer Literals» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(195,
        "Floating-Point Literals",
        "Floating-Point Literals: Swift اعداد صحیح و اعشاری را با literalهای گوناگون، عملگرهای سرریز و توابع ریاضی Foundation ارائه می‌کند.",
        ["Floating-Point Literals: اعداد صحیح با پیشوندهای 0b، 0o و 0x نوشته می‌شوند و جداکنندهٔ _ خوانایی را بالا می‌برد؛ سرریز در Swift به‌طور پیش‌فرض خطاست.", "Floating-Point Literals: توابعی مانند abs، min، max، pow، sqrt، ceil و floor از Foundation می‌آیند و Swift برای تصادف از random(in:) و RandomNumberGenerator استفاده می‌کند.", "این درس بخشی از «07. Swift Numbers and Mathematics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Floating-Point Literals\nlet scientific = 1.5e2\nlet sum = 0.1 + 0.2\nprint(scientific, sum)",
        "150.0 0.30000000000000004",
        "برای محاسبات پولی از Decimal و برای محاسبات علمی از Double استفاده کن و سرریز را آگاهانه مدیریت کن. (تمرین «Floating-Point Literals» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(196,
        "Scientific Notation",
        "Scientific Notation: Swift اعداد صحیح و اعشاری را با literalهای گوناگون، عملگرهای سرریز و توابع ریاضی Foundation ارائه می‌کند.",
        ["Scientific Notation: اعداد صحیح با پیشوندهای 0b، 0o و 0x نوشته می‌شوند و جداکنندهٔ _ خوانایی را بالا می‌برد؛ سرریز در Swift به‌طور پیش‌فرض خطاست.", "Scientific Notation: توابعی مانند abs، min، max، pow، sqrt، ceil و floor از Foundation می‌آیند و Swift برای تصادف از random(in:) و RandomNumberGenerator استفاده می‌کند.", "این درس بخشی از «07. Swift Numbers and Mathematics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Scientific Notation\nlet scientific = 1.5e2\nlet sum = 0.1 + 0.2\nprint(scientific, sum)",
        "150.0 0.30000000000000004",
        "برای محاسبات پولی از Decimal و برای محاسبات علمی از Double استفاده کن و سرریز را آگاهانه مدیریت کن. (تمرین «Scientific Notation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(197,
        "Numeric Separators",
        "Numeric Separators: Swift اعداد صحیح و اعشاری را با literalهای گوناگون، عملگرهای سرریز و توابع ریاضی Foundation ارائه می‌کند.",
        ["Numeric Separators: اعداد صحیح با پیشوندهای 0b، 0o و 0x نوشته می‌شوند و جداکنندهٔ _ خوانایی را بالا می‌برد؛ سرریز در Swift به‌طور پیش‌فرض خطاست.", "Numeric Separators: توابعی مانند abs، min، max، pow، sqrt، ceil و floor از Foundation می‌آیند و Swift برای تصادف از random(in:) و RandomNumberGenerator استفاده می‌کند.", "این درس بخشی از «07. Swift Numbers and Mathematics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Numeric Separators\nlet binary = 0b1010\nlet octal = 0o12\nlet hex = 0x0A\nlet decimal = 1_000\nprint(binary, octal, hex, decimal)",
        "10 10 10 1000",
        "برای محاسبات پولی از Decimal و برای محاسبات علمی از Double استفاده کن و سرریز را آگاهانه مدیریت کن. (تمرین «Numeric Separators» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(198,
        "Integer Overflow",
        "Integer Overflow: Swift اعداد صحیح و اعشاری را با literalهای گوناگون، عملگرهای سرریز و توابع ریاضی Foundation ارائه می‌کند.",
        ["Integer Overflow: اعداد صحیح با پیشوندهای 0b، 0o و 0x نوشته می‌شوند و جداکنندهٔ _ خوانایی را بالا می‌برد؛ سرریز در Swift به‌طور پیش‌فرض خطاست.", "Integer Overflow: توابعی مانند abs، min، max، pow، sqrt، ceil و floor از Foundation می‌آیند و Swift برای تصادف از random(in:) و RandomNumberGenerator استفاده می‌کند.", "این درس بخشی از «07. Swift Numbers and Mathematics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Integer Overflow\nlet max = Int8.max\nlet wrapped = max &+ 1\nprint(wrapped)",
        "-128",
        "برای محاسبات پولی از Decimal و برای محاسبات علمی از Double استفاده کن و سرریز را آگاهانه مدیریت کن. (تمرین «Integer Overflow» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(199,
        "Overflow Operators",
        "Overflow Operators: Swift اعداد صحیح و اعشاری را با literalهای گوناگون، عملگرهای سرریز و توابع ریاضی Foundation ارائه می‌کند.",
        ["Overflow Operators: اعداد صحیح با پیشوندهای 0b، 0o و 0x نوشته می‌شوند و جداکنندهٔ _ خوانایی را بالا می‌برد؛ سرریز در Swift به‌طور پیش‌فرض خطاست.", "Overflow Operators: توابعی مانند abs، min، max، pow، sqrt، ceil و floor از Foundation می‌آیند و Swift برای تصادف از random(in:) و RandomNumberGenerator استفاده می‌کند.", "این درس بخشی از «07. Swift Numbers and Mathematics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Overflow Operators\nlet max = Int8.max\nlet wrapped = max &+ 1\nprint(wrapped)",
        "-128",
        "برای محاسبات پولی از Decimal و برای محاسبات علمی از Double استفاده کن و سرریز را آگاهانه مدیریت کن. (تمرین «Overflow Operators» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(200,
        "Addition with Overflow",
        "Addition with Overflow: Swift اعداد صحیح و اعشاری را با literalهای گوناگون، عملگرهای سرریز و توابع ریاضی Foundation ارائه می‌کند.",
        ["Addition with Overflow: اعداد صحیح با پیشوندهای 0b، 0o و 0x نوشته می‌شوند و جداکنندهٔ _ خوانایی را بالا می‌برد؛ سرریز در Swift به‌طور پیش‌فرض خطاست.", "Addition with Overflow: توابعی مانند abs، min، max، pow، sqrt، ceil و floor از Foundation می‌آیند و Swift برای تصادف از random(in:) و RandomNumberGenerator استفاده می‌کند.", "این درس بخشی از «07. Swift Numbers and Mathematics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Addition with Overflow\nlet max = Int8.max\nlet wrapped = max &+ 1\nprint(wrapped)",
        "-128",
        "برای محاسبات پولی از Decimal و برای محاسبات علمی از Double استفاده کن و سرریز را آگاهانه مدیریت کن. (تمرین «Addition with Overflow» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(201,
        "Subtraction with Overflow",
        "Subtraction with Overflow: Swift اعداد صحیح و اعشاری را با literalهای گوناگون، عملگرهای سرریز و توابع ریاضی Foundation ارائه می‌کند.",
        ["Subtraction with Overflow: اعداد صحیح با پیشوندهای 0b، 0o و 0x نوشته می‌شوند و جداکنندهٔ _ خوانایی را بالا می‌برد؛ سرریز در Swift به‌طور پیش‌فرض خطاست.", "Subtraction with Overflow: توابعی مانند abs، min، max، pow، sqrt، ceil و floor از Foundation می‌آیند و Swift برای تصادف از random(in:) و RandomNumberGenerator استفاده می‌کند.", "این درس بخشی از «07. Swift Numbers and Mathematics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Subtraction with Overflow\nlet min = Int8.min\nprint(min &- 1)",
        "127",
        "برای محاسبات پولی از Decimal و برای محاسبات علمی از Double استفاده کن و سرریز را آگاهانه مدیریت کن. (تمرین «Subtraction with Overflow» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(202,
        "Multiplication with Overflow",
        "Multiplication with Overflow: Swift اعداد صحیح و اعشاری را با literalهای گوناگون، عملگرهای سرریز و توابع ریاضی Foundation ارائه می‌کند.",
        ["Multiplication with Overflow: اعداد صحیح با پیشوندهای 0b، 0o و 0x نوشته می‌شوند و جداکنندهٔ _ خوانایی را بالا می‌برد؛ سرریز در Swift به‌طور پیش‌فرض خطاست.", "Multiplication with Overflow: توابعی مانند abs، min، max، pow، sqrt، ceil و floor از Foundation می‌آیند و Swift برای تصادف از random(in:) و RandomNumberGenerator استفاده می‌کند.", "این درس بخشی از «07. Swift Numbers and Mathematics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Multiplication with Overflow\nprint(Int8(64) &* 2)",
        "-128",
        "برای محاسبات پولی از Decimal و برای محاسبات علمی از Double استفاده کن و سرریز را آگاهانه مدیریت کن. (تمرین «Multiplication with Overflow» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(203,
        "Division with Overflow",
        "Division with Overflow: Swift اعداد صحیح و اعشاری را با literalهای گوناگون، عملگرهای سرریز و توابع ریاضی Foundation ارائه می‌کند.",
        ["Division with Overflow: اعداد صحیح با پیشوندهای 0b، 0o و 0x نوشته می‌شوند و جداکنندهٔ _ خوانایی را بالا می‌برد؛ سرریز در Swift به‌طور پیش‌فرض خطاست.", "Division with Overflow: توابعی مانند abs، min، max، pow، sqrt، ceil و floor از Foundation می‌آیند و Swift برای تصادف از random(in:) و RandomNumberGenerator استفاده می‌کند.", "این درس بخشی از «07. Swift Numbers and Mathematics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Division with Overflow\nlet result = Int.min.dividedReportingOverflow(by: -1)\nprint(result.overflow, result.partialValue == Int.min)",
        "true true",
        "برای محاسبات پولی از Decimal و برای محاسبات علمی از Double استفاده کن و سرریز را آگاهانه مدیریت کن. (تمرین «Division with Overflow» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(204,
        "Floating-Point Arithmetic",
        "Floating-Point Arithmetic: Swift اعداد صحیح و اعشاری را با literalهای گوناگون، عملگرهای سرریز و توابع ریاضی Foundation ارائه می‌کند.",
        ["Floating-Point Arithmetic: اعداد صحیح با پیشوندهای 0b، 0o و 0x نوشته می‌شوند و جداکنندهٔ _ خوانایی را بالا می‌برد؛ سرریز در Swift به‌طور پیش‌فرض خطاست.", "Floating-Point Arithmetic: توابعی مانند abs، min، max، pow، sqrt، ceil و floor از Foundation می‌آیند و Swift برای تصادف از random(in:) و RandomNumberGenerator استفاده می‌کند.", "این درس بخشی از «07. Swift Numbers and Mathematics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Floating-Point Arithmetic\nlet scientific = 1.5e2\nlet sum = 0.1 + 0.2\nprint(scientific, sum)",
        "150.0 0.30000000000000004",
        "برای محاسبات پولی از Decimal و برای محاسبات علمی از Double استفاده کن و سرریز را آگاهانه مدیریت کن. (تمرین «Floating-Point Arithmetic» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(205,
        "Numeric Precision",
        "Numeric Precision: Swift اعداد صحیح و اعشاری را با literalهای گوناگون، عملگرهای سرریز و توابع ریاضی Foundation ارائه می‌کند.",
        ["Numeric Precision: اعداد صحیح با پیشوندهای 0b، 0o و 0x نوشته می‌شوند و جداکنندهٔ _ خوانایی را بالا می‌برد؛ سرریز در Swift به‌طور پیش‌فرض خطاست.", "Numeric Precision: توابعی مانند abs، min، max، pow، sqrt، ceil و floor از Foundation می‌آیند و Swift برای تصادف از random(in:) و RandomNumberGenerator استفاده می‌کند.", "این درس بخشی از «07. Swift Numbers and Mathematics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Numeric Precision\nlet scientific = 1.5e2\nlet sum = 0.1 + 0.2\nprint(scientific, sum)",
        "150.0 0.30000000000000004",
        "برای محاسبات پولی از Decimal و برای محاسبات علمی از Double استفاده کن و سرریز را آگاهانه مدیریت کن. (تمرین «Numeric Precision» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(206,
        "Numeric Ranges",
        "Numeric Ranges: Swift اعداد صحیح و اعشاری را با literalهای گوناگون، عملگرهای سرریز و توابع ریاضی Foundation ارائه می‌کند.",
        ["Numeric Ranges: اعداد صحیح با پیشوندهای 0b، 0o و 0x نوشته می‌شوند و جداکنندهٔ _ خوانایی را بالا می‌برد؛ سرریز در Swift به‌طور پیش‌فرض خطاست.", "Numeric Ranges: توابعی مانند abs، min، max، pow، sqrt، ceil و floor از Foundation می‌آیند و Swift برای تصادف از random(in:) و RandomNumberGenerator استفاده می‌کند.", "این درس بخشی از «07. Swift Numbers and Mathematics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Numeric Ranges\nprint(Int.min < 0, Int.max > 0, Int8.max)",
        "true true 127",
        "برای محاسبات پولی از Decimal و برای محاسبات علمی از Double استفاده کن و سرریز را آگاهانه مدیریت کن. (تمرین «Numeric Ranges» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(207,
        "Int.min",
        "Int.min: Swift اعداد صحیح و اعشاری را با literalهای گوناگون، عملگرهای سرریز و توابع ریاضی Foundation ارائه می‌کند.",
        ["Int.min: اعداد صحیح با پیشوندهای 0b، 0o و 0x نوشته می‌شوند و جداکنندهٔ _ خوانایی را بالا می‌برد؛ سرریز در Swift به‌طور پیش‌فرض خطاست.", "Int.min: توابعی مانند abs، min، max، pow، sqrt، ceil و floor از Foundation می‌آیند و Swift برای تصادف از random(in:) و RandomNumberGenerator استفاده می‌کند.", "این درس بخشی از «07. Swift Numbers and Mathematics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Int.min\nprint(Int.min < 0, Int.max > 0, Int8.max)",
        "true true 127",
        "برای محاسبات پولی از Decimal و برای محاسبات علمی از Double استفاده کن و سرریز را آگاهانه مدیریت کن. (تمرین «Int.min» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(208,
        "Int.max",
        "Int.max: Swift اعداد صحیح و اعشاری را با literalهای گوناگون، عملگرهای سرریز و توابع ریاضی Foundation ارائه می‌کند.",
        ["Int.max: اعداد صحیح با پیشوندهای 0b، 0o و 0x نوشته می‌شوند و جداکنندهٔ _ خوانایی را بالا می‌برد؛ سرریز در Swift به‌طور پیش‌فرض خطاست.", "Int.max: توابعی مانند abs، min، max، pow، sqrt، ceil و floor از Foundation می‌آیند و Swift برای تصادف از random(in:) و RandomNumberGenerator استفاده می‌کند.", "این درس بخشی از «07. Swift Numbers and Mathematics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Int.max\nprint(Int.min < 0, Int.max > 0, Int8.max)",
        "true true 127",
        "برای محاسبات پولی از Decimal و برای محاسبات علمی از Double استفاده کن و سرریز را آگاهانه مدیریت کن. (تمرین «Int.max» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(209,
        "Numeric Conversion",
        "Numeric Conversion: Swift اعداد صحیح و اعشاری را با literalهای گوناگون، عملگرهای سرریز و توابع ریاضی Foundation ارائه می‌کند.",
        ["Numeric Conversion: اعداد صحیح با پیشوندهای 0b، 0o و 0x نوشته می‌شوند و جداکنندهٔ _ خوانایی را بالا می‌برد؛ سرریز در Swift به‌طور پیش‌فرض خطاست.", "Numeric Conversion: توابعی مانند abs، min، max، pow، sqrt، ceil و floor از Foundation می‌آیند و Swift برای تصادف از random(in:) و RandomNumberGenerator استفاده می‌کند.", "این درس بخشی از «07. Swift Numbers and Mathematics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Numeric Conversion\nprint(Int.min < 0, Int.max > 0, Int8.max)",
        "true true 127",
        "برای محاسبات پولی از Decimal و برای محاسبات علمی از Double استفاده کن و سرریز را آگاهانه مدیریت کن. (تمرین «Numeric Conversion» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(210,
        "Mathematical Functions",
        "Mathematical Functions: Swift اعداد صحیح و اعشاری را با literalهای گوناگون، عملگرهای سرریز و توابع ریاضی Foundation ارائه می‌کند.",
        ["Mathematical Functions: اعداد صحیح با پیشوندهای 0b، 0o و 0x نوشته می‌شوند و جداکنندهٔ _ خوانایی را بالا می‌برد؛ سرریز در Swift به‌طور پیش‌فرض خطاست.", "Mathematical Functions: توابعی مانند abs، min، max، pow، sqrt، ceil و floor از Foundation می‌آیند و Swift برای تصادف از random(in:) و RandomNumberGenerator استفاده می‌کند.", "این درس بخشی از «07. Swift Numbers and Mathematics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Mathematical Functions\nprint(abs(-7), min(3, 5), max(3, 5))",
        "7 3 5",
        "برای محاسبات پولی از Decimal و برای محاسبات علمی از Double استفاده کن و سرریز را آگاهانه مدیریت کن. (تمرین «Mathematical Functions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(211,
        "abs()",
        "abs(): Swift اعداد صحیح و اعشاری را با literalهای گوناگون، عملگرهای سرریز و توابع ریاضی Foundation ارائه می‌کند.",
        ["abs(): اعداد صحیح با پیشوندهای 0b، 0o و 0x نوشته می‌شوند و جداکنندهٔ _ خوانایی را بالا می‌برد؛ سرریز در Swift به‌طور پیش‌فرض خطاست.", "abs(): توابعی مانند abs، min، max، pow، sqrt، ceil و floor از Foundation می‌آیند و Swift برای تصادف از random(in:) و RandomNumberGenerator استفاده می‌کند.", "این درس بخشی از «07. Swift Numbers and Mathematics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// abs()\nprint(abs(-7), min(3, 5), max(3, 5))",
        "7 3 5",
        "برای محاسبات پولی از Decimal و برای محاسبات علمی از Double استفاده کن و سرریز را آگاهانه مدیریت کن. (تمرین «abs()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(212,
        "min()",
        "min(): Swift اعداد صحیح و اعشاری را با literalهای گوناگون، عملگرهای سرریز و توابع ریاضی Foundation ارائه می‌کند.",
        ["min(): اعداد صحیح با پیشوندهای 0b، 0o و 0x نوشته می‌شوند و جداکنندهٔ _ خوانایی را بالا می‌برد؛ سرریز در Swift به‌طور پیش‌فرض خطاست.", "min(): توابعی مانند abs، min، max، pow، sqrt، ceil و floor از Foundation می‌آیند و Swift برای تصادف از random(in:) و RandomNumberGenerator استفاده می‌کند.", "این درس بخشی از «07. Swift Numbers and Mathematics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// min()\nprint(abs(-7), min(3, 5), max(3, 5))",
        "7 3 5",
        "برای محاسبات پولی از Decimal و برای محاسبات علمی از Double استفاده کن و سرریز را آگاهانه مدیریت کن. (تمرین «min()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(213,
        "max()",
        "max(): Swift اعداد صحیح و اعشاری را با literalهای گوناگون، عملگرهای سرریز و توابع ریاضی Foundation ارائه می‌کند.",
        ["max(): اعداد صحیح با پیشوندهای 0b، 0o و 0x نوشته می‌شوند و جداکنندهٔ _ خوانایی را بالا می‌برد؛ سرریز در Swift به‌طور پیش‌فرض خطاست.", "max(): توابعی مانند abs، min، max، pow، sqrt، ceil و floor از Foundation می‌آیند و Swift برای تصادف از random(in:) و RandomNumberGenerator استفاده می‌کند.", "این درس بخشی از «07. Swift Numbers and Mathematics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// max()\nprint(abs(-7), min(3, 5), max(3, 5))",
        "7 3 5",
        "برای محاسبات پولی از Decimal و برای محاسبات علمی از Double استفاده کن و سرریز را آگاهانه مدیریت کن. (تمرین «max()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(214,
        "pow()",
        "pow(): Swift اعداد صحیح و اعشاری را با literalهای گوناگون، عملگرهای سرریز و توابع ریاضی Foundation ارائه می‌کند.",
        ["pow(): اعداد صحیح با پیشوندهای 0b، 0o و 0x نوشته می‌شوند و جداکنندهٔ _ خوانایی را بالا می‌برد؛ سرریز در Swift به‌طور پیش‌فرض خطاست.", "pow(): توابعی مانند abs، min، max، pow، sqrt، ceil و floor از Foundation می‌آیند و Swift برای تصادف از random(in:) و RandomNumberGenerator استفاده می‌کند.", "این درس بخشی از «07. Swift Numbers and Mathematics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// pow()\nimport Foundation\nprint(pow(2.0, 3.0), sqrt(9.0))",
        "8.0 3.0",
        "برای محاسبات پولی از Decimal و برای محاسبات علمی از Double استفاده کن و سرریز را آگاهانه مدیریت کن. (تمرین «pow()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(215,
        "sqrt()",
        "sqrt(): Swift اعداد صحیح و اعشاری را با literalهای گوناگون، عملگرهای سرریز و توابع ریاضی Foundation ارائه می‌کند.",
        ["sqrt(): اعداد صحیح با پیشوندهای 0b، 0o و 0x نوشته می‌شوند و جداکنندهٔ _ خوانایی را بالا می‌برد؛ سرریز در Swift به‌طور پیش‌فرض خطاست.", "sqrt(): توابعی مانند abs، min، max، pow، sqrt، ceil و floor از Foundation می‌آیند و Swift برای تصادف از random(in:) و RandomNumberGenerator استفاده می‌کند.", "این درس بخشی از «07. Swift Numbers and Mathematics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// sqrt()\nimport Foundation\nprint(pow(2.0, 3.0), sqrt(9.0))",
        "8.0 3.0",
        "برای محاسبات پولی از Decimal و برای محاسبات علمی از Double استفاده کن و سرریز را آگاهانه مدیریت کن. (تمرین «sqrt()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(216,
        "ceil()",
        "ceil(): Swift اعداد صحیح و اعشاری را با literalهای گوناگون، عملگرهای سرریز و توابع ریاضی Foundation ارائه می‌کند.",
        ["ceil(): اعداد صحیح با پیشوندهای 0b، 0o و 0x نوشته می‌شوند و جداکنندهٔ _ خوانایی را بالا می‌برد؛ سرریز در Swift به‌طور پیش‌فرض خطاست.", "ceil(): توابعی مانند abs، min، max، pow، sqrt، ceil و floor از Foundation می‌آیند و Swift برای تصادف از random(in:) و RandomNumberGenerator استفاده می‌کند.", "این درس بخشی از «07. Swift Numbers and Mathematics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// ceil()\nimport Foundation\nprint(ceil(2.1), floor(2.9), round(2.5), trunc(2.9), fmod(5.5, 2.0))",
        "3.0 2.0 3.0 2.0 1.5",
        "برای محاسبات پولی از Decimal و برای محاسبات علمی از Double استفاده کن و سرریز را آگاهانه مدیریت کن. (تمرین «ceil()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(217,
        "floor()",
        "floor(): Swift اعداد صحیح و اعشاری را با literalهای گوناگون، عملگرهای سرریز و توابع ریاضی Foundation ارائه می‌کند.",
        ["floor(): اعداد صحیح با پیشوندهای 0b، 0o و 0x نوشته می‌شوند و جداکنندهٔ _ خوانایی را بالا می‌برد؛ سرریز در Swift به‌طور پیش‌فرض خطاست.", "floor(): توابعی مانند abs، min، max، pow، sqrt، ceil و floor از Foundation می‌آیند و Swift برای تصادف از random(in:) و RandomNumberGenerator استفاده می‌کند.", "این درس بخشی از «07. Swift Numbers and Mathematics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// floor()\nimport Foundation\nprint(ceil(2.1), floor(2.9), round(2.5), trunc(2.9), fmod(5.5, 2.0))",
        "3.0 2.0 3.0 2.0 1.5",
        "برای محاسبات پولی از Decimal و برای محاسبات علمی از Double استفاده کن و سرریز را آگاهانه مدیریت کن. (تمرین «floor()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(218,
        "round()",
        "round(): Swift اعداد صحیح و اعشاری را با literalهای گوناگون، عملگرهای سرریز و توابع ریاضی Foundation ارائه می‌کند.",
        ["round(): اعداد صحیح با پیشوندهای 0b، 0o و 0x نوشته می‌شوند و جداکنندهٔ _ خوانایی را بالا می‌برد؛ سرریز در Swift به‌طور پیش‌فرض خطاست.", "round(): توابعی مانند abs، min، max، pow، sqrt، ceil و floor از Foundation می‌آیند و Swift برای تصادف از random(in:) و RandomNumberGenerator استفاده می‌کند.", "این درس بخشی از «07. Swift Numbers and Mathematics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// round()\nimport Foundation\nprint(ceil(2.1), floor(2.9), round(2.5), trunc(2.9), fmod(5.5, 2.0))",
        "3.0 2.0 3.0 2.0 1.5",
        "برای محاسبات پولی از Decimal و برای محاسبات علمی از Double استفاده کن و سرریز را آگاهانه مدیریت کن. (تمرین «round()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(219,
        "trunc()",
        "trunc(): Swift اعداد صحیح و اعشاری را با literalهای گوناگون، عملگرهای سرریز و توابع ریاضی Foundation ارائه می‌کند.",
        ["trunc(): اعداد صحیح با پیشوندهای 0b، 0o و 0x نوشته می‌شوند و جداکنندهٔ _ خوانایی را بالا می‌برد؛ سرریز در Swift به‌طور پیش‌فرض خطاست.", "trunc(): توابعی مانند abs، min، max، pow، sqrt، ceil و floor از Foundation می‌آیند و Swift برای تصادف از random(in:) و RandomNumberGenerator استفاده می‌کند.", "این درس بخشی از «07. Swift Numbers and Mathematics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// trunc()\nimport Foundation\nprint(ceil(2.1), floor(2.9), round(2.5), trunc(2.9), fmod(5.5, 2.0))",
        "3.0 2.0 3.0 2.0 1.5",
        "برای محاسبات پولی از Decimal و برای محاسبات علمی از Double استفاده کن و سرریز را آگاهانه مدیریت کن. (تمرین «trunc()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(220,
        "fmod()",
        "fmod(): Swift اعداد صحیح و اعشاری را با literalهای گوناگون، عملگرهای سرریز و توابع ریاضی Foundation ارائه می‌کند.",
        ["fmod(): اعداد صحیح با پیشوندهای 0b، 0o و 0x نوشته می‌شوند و جداکنندهٔ _ خوانایی را بالا می‌برد؛ سرریز در Swift به‌طور پیش‌فرض خطاست.", "fmod(): توابعی مانند abs، min، max، pow، sqrt، ceil و floor از Foundation می‌آیند و Swift برای تصادف از random(in:) و RandomNumberGenerator استفاده می‌کند.", "این درس بخشی از «07. Swift Numbers and Mathematics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// fmod()\nimport Foundation\nprint(ceil(2.1), floor(2.9), round(2.5), trunc(2.9), fmod(5.5, 2.0))",
        "3.0 2.0 3.0 2.0 1.5",
        "برای محاسبات پولی از Decimal و برای محاسبات علمی از Double استفاده کن و سرریز را آگاهانه مدیریت کن. (تمرین «fmod()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(221,
        "Foundation Mathematics",
        "Foundation Mathematics: Swift اعداد صحیح و اعشاری را با literalهای گوناگون، عملگرهای سرریز و توابع ریاضی Foundation ارائه می‌کند.",
        ["Foundation Mathematics: اعداد صحیح با پیشوندهای 0b، 0o و 0x نوشته می‌شوند و جداکنندهٔ _ خوانایی را بالا می‌برد؛ سرریز در Swift به‌طور پیش‌فرض خطاست.", "Foundation Mathematics: توابعی مانند abs، min، max، pow، sqrt، ceil و floor از Foundation می‌آیند و Swift برای تصادف از random(in:) و RandomNumberGenerator استفاده می‌کند.", "این درس بخشی از «07. Swift Numbers and Mathematics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Foundation Mathematics\nimport Foundation\nlet a: Decimal = 1.25\nlet b: Decimal = 2.5\nprint(a + b)",
        "3.75",
        "برای محاسبات پولی از Decimal و برای محاسبات علمی از Double استفاده کن و سرریز را آگاهانه مدیریت کن. (تمرین «Foundation Mathematics» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(222,
        "Decimal Arithmetic",
        "Decimal Arithmetic: Swift اعداد صحیح و اعشاری را با literalهای گوناگون، عملگرهای سرریز و توابع ریاضی Foundation ارائه می‌کند.",
        ["Decimal Arithmetic: اعداد صحیح با پیشوندهای 0b، 0o و 0x نوشته می‌شوند و جداکنندهٔ _ خوانایی را بالا می‌برد؛ سرریز در Swift به‌طور پیش‌فرض خطاست.", "Decimal Arithmetic: توابعی مانند abs، min، max، pow، sqrt، ceil و floor از Foundation می‌آیند و Swift برای تصادف از random(in:) و RandomNumberGenerator استفاده می‌کند.", "این درس بخشی از «07. Swift Numbers and Mathematics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Decimal Arithmetic\nimport Foundation\nlet a: Decimal = 1.25\nlet b: Decimal = 2.5\nprint(a + b)",
        "3.75",
        "برای محاسبات پولی از Decimal و برای محاسبات علمی از Double استفاده کن و سرریز را آگاهانه مدیریت کن. (تمرین «Decimal Arithmetic» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(223,
        "Random Numbers",
        "Random Numbers: Swift اعداد صحیح و اعشاری را با literalهای گوناگون، عملگرهای سرریز و توابع ریاضی Foundation ارائه می‌کند.",
        ["Random Numbers: اعداد صحیح با پیشوندهای 0b، 0o و 0x نوشته می‌شوند و جداکنندهٔ _ خوانایی را بالا می‌برد؛ سرریز در Swift به‌طور پیش‌فرض خطاست.", "Random Numbers: توابعی مانند abs، min، max، pow، sqrt، ceil و floor از Foundation می‌آیند و Swift برای تصادف از random(in:) و RandomNumberGenerator استفاده می‌کند.", "این درس بخشی از «07. Swift Numbers and Mathematics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Random Numbers\nvar rng = SystemRandomNumberGenerator()\nlet roll = Int.random(in: 1...6, using: &rng)\nprint((1...6).contains(roll))",
        "true",
        "برای محاسبات پولی از Decimal و برای محاسبات علمی از Double استفاده کن و سرریز را آگاهانه مدیریت کن. (تمرین «Random Numbers» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(224,
        "Random Number Generation",
        "Random Number Generation: Swift اعداد صحیح و اعشاری را با literalهای گوناگون، عملگرهای سرریز و توابع ریاضی Foundation ارائه می‌کند.",
        ["Random Number Generation: اعداد صحیح با پیشوندهای 0b، 0o و 0x نوشته می‌شوند و جداکنندهٔ _ خوانایی را بالا می‌برد؛ سرریز در Swift به‌طور پیش‌فرض خطاست.", "Random Number Generation: توابعی مانند abs، min، max، pow، sqrt، ceil و floor از Foundation می‌آیند و Swift برای تصادف از random(in:) و RandomNumberGenerator استفاده می‌کند.", "این درس بخشی از «07. Swift Numbers and Mathematics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Random Number Generation\nvar rng = SystemRandomNumberGenerator()\nlet roll = Int.random(in: 1...6, using: &rng)\nprint((1...6).contains(roll))",
        "true",
        "برای محاسبات پولی از Decimal و برای محاسبات علمی از Double استفاده کن و سرریز را آگاهانه مدیریت کن. (تمرین «Random Number Generation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(225,
        "random(in:)",
        "random(in:): Swift اعداد صحیح و اعشاری را با literalهای گوناگون، عملگرهای سرریز و توابع ریاضی Foundation ارائه می‌کند.",
        ["random(in:): اعداد صحیح با پیشوندهای 0b، 0o و 0x نوشته می‌شوند و جداکنندهٔ _ خوانایی را بالا می‌برد؛ سرریز در Swift به‌طور پیش‌فرض خطاست.", "random(in:): توابعی مانند abs، min، max، pow، sqrt، ceil و floor از Foundation می‌آیند و Swift برای تصادف از random(in:) و RandomNumberGenerator استفاده می‌کند.", "این درس بخشی از «07. Swift Numbers and Mathematics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// random(in:)\nvar rng = SystemRandomNumberGenerator()\nlet roll = Int.random(in: 1...6, using: &rng)\nprint((1...6).contains(roll))",
        "true",
        "برای محاسبات پولی از Decimal و برای محاسبات علمی از Double استفاده کن و سرریز را آگاهانه مدیریت کن. (تمرین «random(in:)» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(226,
        "SystemRandomNumberGenerator",
        "SystemRandomNumberGenerator: Swift اعداد صحیح و اعشاری را با literalهای گوناگون، عملگرهای سرریز و توابع ریاضی Foundation ارائه می‌کند.",
        ["SystemRandomNumberGenerator: اعداد صحیح با پیشوندهای 0b، 0o و 0x نوشته می‌شوند و جداکنندهٔ _ خوانایی را بالا می‌برد؛ سرریز در Swift به‌طور پیش‌فرض خطاست.", "SystemRandomNumberGenerator: توابعی مانند abs، min، max، pow، sqrt، ceil و floor از Foundation می‌آیند و Swift برای تصادف از random(in:) و RandomNumberGenerator استفاده می‌کند.", "این درس بخشی از «07. Swift Numbers and Mathematics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// SystemRandomNumberGenerator\nvar rng = SystemRandomNumberGenerator()\nlet roll = Int.random(in: 1...6, using: &rng)\nprint((1...6).contains(roll))",
        "true",
        "برای محاسبات پولی از Decimal و برای محاسبات علمی از Double استفاده کن و سرریز را آگاهانه مدیریت کن. (تمرین «SystemRandomNumberGenerator» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(227,
        "Mathematical Constants",
        "Mathematical Constants: Swift اعداد صحیح و اعشاری را با literalهای گوناگون، عملگرهای سرریز و توابع ریاضی Foundation ارائه می‌کند.",
        ["Mathematical Constants: اعداد صحیح با پیشوندهای 0b، 0o و 0x نوشته می‌شوند و جداکنندهٔ _ خوانایی را بالا می‌برد؛ سرریز در Swift به‌طور پیش‌فرض خطاست.", "Mathematical Constants: توابعی مانند abs، min، max، pow، sqrt، ceil و floor از Foundation می‌آیند و Swift برای تصادف از random(in:) و RandomNumberGenerator استفاده می‌کند.", "این درس بخشی از «07. Swift Numbers and Mathematics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Mathematical Constants\nimport Foundation\nprint(Double.pi > 3.14, Double.pi < 3.15)",
        "true true",
        "برای محاسبات پولی از Decimal و برای محاسبات علمی از Double استفاده کن و سرریز را آگاهانه مدیریت کن. (تمرین «Mathematical Constants» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(228,
        "Numeric Best Practices",
        "Numeric Best Practices: Swift اعداد صحیح و اعشاری را با literalهای گوناگون، عملگرهای سرریز و توابع ریاضی Foundation ارائه می‌کند.",
        ["Numeric Best Practices: اعداد صحیح با پیشوندهای 0b، 0o و 0x نوشته می‌شوند و جداکنندهٔ _ خوانایی را بالا می‌برد؛ سرریز در Swift به‌طور پیش‌فرض خطاست.", "Numeric Best Practices: توابعی مانند abs، min، max، pow، sqrt، ceil و floor از Foundation می‌آیند و Swift برای تصادف از random(in:) و RandomNumberGenerator استفاده می‌کند.", "این درس بخشی از «07. Swift Numbers and Mathematics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Numeric Best Practices\nimport Foundation\nprint(Double.pi > 3.14, Double.pi < 3.15)",
        "true true",
        "برای محاسبات پولی از Decimal و برای محاسبات علمی از Double استفاده کن و سرریز را آگاهانه مدیریت کن. (تمرین «Numeric Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
