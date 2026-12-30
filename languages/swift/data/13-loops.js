(function () {
    const add = swiftGroup("13. Swift Loops");

    add(416,
        "Swift Loops",
        "Swift Loops: حلقه‌ها در Swift با for-in، while و repeat-while نوشته می‌شوند و کنترل حلقه با break، continue و برچسب‌ها انجام می‌شود.",
        ["Swift Loops: for-in روی بازه‌ها، مجموعه‌ها و دنباله‌ها پیمایش می‌کند و stride امکان حرکت با گام مشخص را می‌دهد.", "Swift Loops: while برای تکرار شرطی و repeat-while برای اجرای حداقل یک‌بار مناسب‌اند؛ حلقه‌های برچسب‌دار شکستن حلقهٔ بیرونی را ساده می‌کنند.", "این درس بخشی از «13. Swift Loops» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Swift Loops\nfor number in 1...3 {\n    print(number)\n}",
        "1\n2\n3",
        "شرط پایان حلقه را دقیق بنویس و برای جلوگیری از حلقهٔ بی‌نهایت ناخواسته از break استفاده کن. (تمرین «Swift Loops» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(417,
        "for-in Loop",
        "for-in Loop: حلقه‌ها در Swift با for-in، while و repeat-while نوشته می‌شوند و کنترل حلقه با break، continue و برچسب‌ها انجام می‌شود.",
        ["for-in Loop: for-in روی بازه‌ها، مجموعه‌ها و دنباله‌ها پیمایش می‌کند و stride امکان حرکت با گام مشخص را می‌دهد.", "for-in Loop: while برای تکرار شرطی و repeat-while برای اجرای حداقل یک‌بار مناسب‌اند؛ حلقه‌های برچسب‌دار شکستن حلقهٔ بیرونی را ساده می‌کنند.", "این درس بخشی از «13. Swift Loops» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// for-in Loop\nfor number in 1...3 {\n    print(number)\n}",
        "1\n2\n3",
        "شرط پایان حلقه را دقیق بنویس و برای جلوگیری از حلقهٔ بی‌نهایت ناخواسته از break استفاده کن. (تمرین «for-in Loop» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(418,
        "Iterating Over Ranges",
        "Iterating Over Ranges: حلقه‌ها در Swift با for-in، while و repeat-while نوشته می‌شوند و کنترل حلقه با break، continue و برچسب‌ها انجام می‌شود.",
        ["Iterating Over Ranges: for-in روی بازه‌ها، مجموعه‌ها و دنباله‌ها پیمایش می‌کند و stride امکان حرکت با گام مشخص را می‌دهد.", "Iterating Over Ranges: while برای تکرار شرطی و repeat-while برای اجرای حداقل یک‌بار مناسب‌اند؛ حلقه‌های برچسب‌دار شکستن حلقهٔ بیرونی را ساده می‌کنند.", "این درس بخشی از «13. Swift Loops» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Iterating Over Ranges\nfor number in 1...3 {\n    print(number)\n}",
        "1\n2\n3",
        "شرط پایان حلقه را دقیق بنویس و برای جلوگیری از حلقهٔ بی‌نهایت ناخواسته از break استفاده کن. (تمرین «Iterating Over Ranges» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(419,
        "Iterating Over Arrays",
        "Iterating Over Arrays: حلقه‌ها در Swift با for-in، while و repeat-while نوشته می‌شوند و کنترل حلقه با break، continue و برچسب‌ها انجام می‌شود.",
        ["Iterating Over Arrays: for-in روی بازه‌ها، مجموعه‌ها و دنباله‌ها پیمایش می‌کند و stride امکان حرکت با گام مشخص را می‌دهد.", "Iterating Over Arrays: while برای تکرار شرطی و repeat-while برای اجرای حداقل یک‌بار مناسب‌اند؛ حلقه‌های برچسب‌دار شکستن حلقهٔ بیرونی را ساده می‌کنند.", "این درس بخشی از «13. Swift Loops» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Iterating Over Arrays\nfor value in [\"a\", \"b\"] {\n    print(value)\n}",
        "a\nb",
        "شرط پایان حلقه را دقیق بنویس و برای جلوگیری از حلقهٔ بی‌نهایت ناخواسته از break استفاده کن. (تمرین «Iterating Over Arrays» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(420,
        "Iterating Over Dictionaries",
        "Iterating Over Dictionaries: حلقه‌ها در Swift با for-in، while و repeat-while نوشته می‌شوند و کنترل حلقه با break، continue و برچسب‌ها انجام می‌شود.",
        ["Iterating Over Dictionaries: for-in روی بازه‌ها، مجموعه‌ها و دنباله‌ها پیمایش می‌کند و stride امکان حرکت با گام مشخص را می‌دهد.", "Iterating Over Dictionaries: while برای تکرار شرطی و repeat-while برای اجرای حداقل یک‌بار مناسب‌اند؛ حلقه‌های برچسب‌دار شکستن حلقهٔ بیرونی را ساده می‌کنند.", "این درس بخشی از «13. Swift Loops» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Iterating Over Dictionaries\nfor (key, value) in [\"name\": \"Swift\"] {\n    print(key, value)\n}",
        "name Swift",
        "شرط پایان حلقه را دقیق بنویس و برای جلوگیری از حلقهٔ بی‌نهایت ناخواسته از break استفاده کن. (تمرین «Iterating Over Dictionaries» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(421,
        "Iterating Over Sets",
        "Iterating Over Sets: حلقه‌ها در Swift با for-in، while و repeat-while نوشته می‌شوند و کنترل حلقه با break، continue و برچسب‌ها انجام می‌شود.",
        ["Iterating Over Sets: for-in روی بازه‌ها، مجموعه‌ها و دنباله‌ها پیمایش می‌کند و stride امکان حرکت با گام مشخص را می‌دهد.", "Iterating Over Sets: while برای تکرار شرطی و repeat-while برای اجرای حداقل یک‌بار مناسب‌اند؛ حلقه‌های برچسب‌دار شکستن حلقهٔ بیرونی را ساده می‌کنند.", "این درس بخشی از «13. Swift Loops» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Iterating Over Sets\nlet letters: Set<String> = [\"a\"]\nfor letter in letters {\n    print(letter)\n}",
        "a",
        "شرط پایان حلقه را دقیق بنویس و برای جلوگیری از حلقهٔ بی‌نهایت ناخواسته از break استفاده کن. (تمرین «Iterating Over Sets» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(422,
        "Iterating Over Strings",
        "Iterating Over Strings: حلقه‌ها در Swift با for-in، while و repeat-while نوشته می‌شوند و کنترل حلقه با break، continue و برچسب‌ها انجام می‌شود.",
        ["Iterating Over Strings: for-in روی بازه‌ها، مجموعه‌ها و دنباله‌ها پیمایش می‌کند و stride امکان حرکت با گام مشخص را می‌دهد.", "Iterating Over Strings: while برای تکرار شرطی و repeat-while برای اجرای حداقل یک‌بار مناسب‌اند؛ حلقه‌های برچسب‌دار شکستن حلقهٔ بیرونی را ساده می‌کنند.", "این درس بخشی از «13. Swift Loops» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Iterating Over Strings\nfor character in \"hi\" {\n    print(character)\n}",
        "h\ni",
        "شرط پایان حلقه را دقیق بنویس و برای جلوگیری از حلقهٔ بی‌نهایت ناخواسته از break استفاده کن. (تمرین «Iterating Over Strings» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(423,
        "Iterating Over Tuples",
        "Iterating Over Tuples: حلقه‌ها در Swift با for-in، while و repeat-while نوشته می‌شوند و کنترل حلقه با break، continue و برچسب‌ها انجام می‌شود.",
        ["Iterating Over Tuples: for-in روی بازه‌ها، مجموعه‌ها و دنباله‌ها پیمایش می‌کند و stride امکان حرکت با گام مشخص را می‌دهد.", "Iterating Over Tuples: while برای تکرار شرطی و repeat-while برای اجرای حداقل یک‌بار مناسب‌اند؛ حلقه‌های برچسب‌دار شکستن حلقهٔ بیرونی را ساده می‌کنند.", "این درس بخشی از «13. Swift Loops» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Iterating Over Tuples\nfor (index, value) in [\"a\", \"b\"].enumerated() {\n    print(index, value)\n}",
        "0 a\n1 b",
        "شرط پایان حلقه را دقیق بنویس و برای جلوگیری از حلقهٔ بی‌نهایت ناخواسته از break استفاده کن. (تمرین «Iterating Over Tuples» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(424,
        "Iterating with Enumerated Sequences",
        "Iterating with Enumerated Sequences: حلقه‌ها در Swift با for-in، while و repeat-while نوشته می‌شوند و کنترل حلقه با break، continue و برچسب‌ها انجام می‌شود.",
        ["Iterating with Enumerated Sequences: for-in روی بازه‌ها، مجموعه‌ها و دنباله‌ها پیمایش می‌کند و stride امکان حرکت با گام مشخص را می‌دهد.", "Iterating with Enumerated Sequences: while برای تکرار شرطی و repeat-while برای اجرای حداقل یک‌بار مناسب‌اند؛ حلقه‌های برچسب‌دار شکستن حلقهٔ بیرونی را ساده می‌کنند.", "این درس بخشی از «13. Swift Loops» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Iterating with Enumerated Sequences\nfor (index, value) in [\"a\", \"b\"].enumerated() {\n    print(index, value)\n}",
        "0 a\n1 b",
        "شرط پایان حلقه را دقیق بنویس و برای جلوگیری از حلقهٔ بی‌نهایت ناخواسته از break استفاده کن. (تمرین «Iterating with Enumerated Sequences» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(425,
        "enumerated()",
        "enumerated(): حلقه‌ها در Swift با for-in، while و repeat-while نوشته می‌شوند و کنترل حلقه با break، continue و برچسب‌ها انجام می‌شود.",
        ["enumerated(): for-in روی بازه‌ها، مجموعه‌ها و دنباله‌ها پیمایش می‌کند و stride امکان حرکت با گام مشخص را می‌دهد.", "enumerated(): while برای تکرار شرطی و repeat-while برای اجرای حداقل یک‌بار مناسب‌اند؛ حلقه‌های برچسب‌دار شکستن حلقهٔ بیرونی را ساده می‌کنند.", "این درس بخشی از «13. Swift Loops» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// enumerated()\nfor (index, value) in [\"a\", \"b\"].enumerated() {\n    print(index, value)\n}",
        "0 a\n1 b",
        "شرط پایان حلقه را دقیق بنویس و برای جلوگیری از حلقهٔ بی‌نهایت ناخواسته از break استفاده کن. (تمرین «enumerated()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(426,
        "while Loop",
        "while Loop: حلقه‌ها در Swift با for-in، while و repeat-while نوشته می‌شوند و کنترل حلقه با break، continue و برچسب‌ها انجام می‌شود.",
        ["while Loop: for-in روی بازه‌ها، مجموعه‌ها و دنباله‌ها پیمایش می‌کند و stride امکان حرکت با گام مشخص را می‌دهد.", "while Loop: while برای تکرار شرطی و repeat-while برای اجرای حداقل یک‌بار مناسب‌اند؛ حلقه‌های برچسب‌دار شکستن حلقهٔ بیرونی را ساده می‌کنند.", "این درس بخشی از «13. Swift Loops» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// while Loop\nvar count = 3\nwhile count > 0 {\n    print(count)\n    count -= 1\n}",
        "3\n2\n1",
        "شرط پایان حلقه را دقیق بنویس و برای جلوگیری از حلقهٔ بی‌نهایت ناخواسته از break استفاده کن. (تمرین «while Loop» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(427,
        "repeat-while Loop",
        "repeat-while Loop: حلقه‌ها در Swift با for-in، while و repeat-while نوشته می‌شوند و کنترل حلقه با break، continue و برچسب‌ها انجام می‌شود.",
        ["repeat-while Loop: for-in روی بازه‌ها، مجموعه‌ها و دنباله‌ها پیمایش می‌کند و stride امکان حرکت با گام مشخص را می‌دهد.", "repeat-while Loop: while برای تکرار شرطی و repeat-while برای اجرای حداقل یک‌بار مناسب‌اند؛ حلقه‌های برچسب‌دار شکستن حلقهٔ بیرونی را ساده می‌کنند.", "این درس بخشی از «13. Swift Loops» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// repeat-while Loop\nvar number = 0\nrepeat {\n    number += 1\n} while number < 2\nprint(number)",
        "2",
        "شرط پایان حلقه را دقیق بنویس و برای جلوگیری از حلقهٔ بی‌نهایت ناخواسته از break استفاده کن. (تمرین «repeat-while Loop» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(428,
        "Nested Loops",
        "Nested Loops: حلقه‌ها در Swift با for-in، while و repeat-while نوشته می‌شوند و کنترل حلقه با break، continue و برچسب‌ها انجام می‌شود.",
        ["Nested Loops: for-in روی بازه‌ها، مجموعه‌ها و دنباله‌ها پیمایش می‌کند و stride امکان حرکت با گام مشخص را می‌دهد.", "Nested Loops: while برای تکرار شرطی و repeat-while برای اجرای حداقل یک‌بار مناسب‌اند؛ حلقه‌های برچسب‌دار شکستن حلقهٔ بیرونی را ساده می‌کنند.", "این درس بخشی از «13. Swift Loops» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Nested Loops\nouter: for i in 1...3 {\n    for j in 1...3 {\n        if i * j == 4 { break outer }\n        if j > i { continue }\n        print(i, j)\n    }\n}",
        "1 1\n2 1",
        "شرط پایان حلقه را دقیق بنویس و برای جلوگیری از حلقهٔ بی‌نهایت ناخواسته از break استفاده کن. (تمرین «Nested Loops» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(429,
        "Infinite Loops",
        "Infinite Loops: حلقه‌ها در Swift با for-in، while و repeat-while نوشته می‌شوند و کنترل حلقه با break، continue و برچسب‌ها انجام می‌شود.",
        ["Infinite Loops: for-in روی بازه‌ها، مجموعه‌ها و دنباله‌ها پیمایش می‌کند و stride امکان حرکت با گام مشخص را می‌دهد.", "Infinite Loops: while برای تکرار شرطی و repeat-while برای اجرای حداقل یک‌بار مناسب‌اند؛ حلقه‌های برچسب‌دار شکستن حلقهٔ بیرونی را ساده می‌کنند.", "این درس بخشی از «13. Swift Loops» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Infinite Loops\nvar counter = 0\nwhile true {\n    counter += 1\n    if counter == 2 { break }\n}\nprint(counter)",
        "2",
        "شرط پایان حلقه را دقیق بنویس و برای جلوگیری از حلقهٔ بی‌نهایت ناخواسته از break استفاده کن. (تمرین «Infinite Loops» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(430,
        "break Statement",
        "break Statement: حلقه‌ها در Swift با for-in، while و repeat-while نوشته می‌شوند و کنترل حلقه با break، continue و برچسب‌ها انجام می‌شود.",
        ["break Statement: for-in روی بازه‌ها، مجموعه‌ها و دنباله‌ها پیمایش می‌کند و stride امکان حرکت با گام مشخص را می‌دهد.", "break Statement: while برای تکرار شرطی و repeat-while برای اجرای حداقل یک‌بار مناسب‌اند؛ حلقه‌های برچسب‌دار شکستن حلقهٔ بیرونی را ساده می‌کنند.", "این درس بخشی از «13. Swift Loops» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// break Statement\nouter: for i in 1...3 {\n    for j in 1...3 {\n        if i * j == 4 { break outer }\n        if j > i { continue }\n        print(i, j)\n    }\n}",
        "1 1\n2 1",
        "شرط پایان حلقه را دقیق بنویس و برای جلوگیری از حلقهٔ بی‌نهایت ناخواسته از break استفاده کن. (تمرین «break Statement» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(431,
        "continue Statement",
        "continue Statement: حلقه‌ها در Swift با for-in، while و repeat-while نوشته می‌شوند و کنترل حلقه با break، continue و برچسب‌ها انجام می‌شود.",
        ["continue Statement: for-in روی بازه‌ها، مجموعه‌ها و دنباله‌ها پیمایش می‌کند و stride امکان حرکت با گام مشخص را می‌دهد.", "continue Statement: while برای تکرار شرطی و repeat-while برای اجرای حداقل یک‌بار مناسب‌اند؛ حلقه‌های برچسب‌دار شکستن حلقهٔ بیرونی را ساده می‌کنند.", "این درس بخشی از «13. Swift Loops» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// continue Statement\nouter: for i in 1...3 {\n    for j in 1...3 {\n        if i * j == 4 { break outer }\n        if j > i { continue }\n        print(i, j)\n    }\n}",
        "1 1\n2 1",
        "شرط پایان حلقه را دقیق بنویس و برای جلوگیری از حلقهٔ بی‌نهایت ناخواسته از break استفاده کن. (تمرین «continue Statement» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(432,
        "Labeled Statements",
        "Labeled Statements: حلقه‌ها در Swift با for-in، while و repeat-while نوشته می‌شوند و کنترل حلقه با break، continue و برچسب‌ها انجام می‌شود.",
        ["Labeled Statements: for-in روی بازه‌ها، مجموعه‌ها و دنباله‌ها پیمایش می‌کند و stride امکان حرکت با گام مشخص را می‌دهد.", "Labeled Statements: while برای تکرار شرطی و repeat-while برای اجرای حداقل یک‌بار مناسب‌اند؛ حلقه‌های برچسب‌دار شکستن حلقهٔ بیرونی را ساده می‌کنند.", "این درس بخشی از «13. Swift Loops» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Labeled Statements\nouter: for i in 1...3 {\n    for j in 1...3 {\n        if i * j == 4 { break outer }\n        if j > i { continue }\n        print(i, j)\n    }\n}",
        "1 1\n2 1",
        "شرط پایان حلقه را دقیق بنویس و برای جلوگیری از حلقهٔ بی‌نهایت ناخواسته از break استفاده کن. (تمرین «Labeled Statements» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(433,
        "Labeled Loops",
        "Labeled Loops: حلقه‌ها در Swift با for-in، while و repeat-while نوشته می‌شوند و کنترل حلقه با break، continue و برچسب‌ها انجام می‌شود.",
        ["Labeled Loops: for-in روی بازه‌ها، مجموعه‌ها و دنباله‌ها پیمایش می‌کند و stride امکان حرکت با گام مشخص را می‌دهد.", "Labeled Loops: while برای تکرار شرطی و repeat-while برای اجرای حداقل یک‌بار مناسب‌اند؛ حلقه‌های برچسب‌دار شکستن حلقهٔ بیرونی را ساده می‌کنند.", "این درس بخشی از «13. Swift Loops» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Labeled Loops\nouter: for i in 1...3 {\n    for j in 1...3 {\n        if i * j == 4 { break outer }\n        if j > i { continue }\n        print(i, j)\n    }\n}",
        "1 1\n2 1",
        "شرط پایان حلقه را دقیق بنویس و برای جلوگیری از حلقهٔ بی‌نهایت ناخواسته از break استفاده کن. (تمرین «Labeled Loops» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(434,
        "Loop Control",
        "Loop Control: حلقه‌ها در Swift با for-in، while و repeat-while نوشته می‌شوند و کنترل حلقه با break، continue و برچسب‌ها انجام می‌شود.",
        ["Loop Control: for-in روی بازه‌ها، مجموعه‌ها و دنباله‌ها پیمایش می‌کند و stride امکان حرکت با گام مشخص را می‌دهد.", "Loop Control: while برای تکرار شرطی و repeat-while برای اجرای حداقل یک‌بار مناسب‌اند؛ حلقه‌های برچسب‌دار شکستن حلقهٔ بیرونی را ساده می‌کنند.", "این درس بخشی از «13. Swift Loops» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Loop Control\nouter: for i in 1...3 {\n    for j in 1...3 {\n        if i * j == 4 { break outer }\n        if j > i { continue }\n        print(i, j)\n    }\n}",
        "1 1\n2 1",
        "شرط پایان حلقه را دقیق بنویس و برای جلوگیری از حلقهٔ بی‌نهایت ناخواسته از break استفاده کن. (تمرین «Loop Control» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(435,
        "Loop Conditions",
        "Loop Conditions: حلقه‌ها در Swift با for-in، while و repeat-while نوشته می‌شوند و کنترل حلقه با break، continue و برچسب‌ها انجام می‌شود.",
        ["Loop Conditions: for-in روی بازه‌ها، مجموعه‌ها و دنباله‌ها پیمایش می‌کند و stride امکان حرکت با گام مشخص را می‌دهد.", "Loop Conditions: while برای تکرار شرطی و repeat-while برای اجرای حداقل یک‌بار مناسب‌اند؛ حلقه‌های برچسب‌دار شکستن حلقهٔ بیرونی را ساده می‌کنند.", "این درس بخشی از «13. Swift Loops» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Loop Conditions\nvar count = 3\nwhile count > 0 {\n    print(count)\n    count -= 1\n}",
        "3\n2\n1",
        "شرط پایان حلقه را دقیق بنویس و برای جلوگیری از حلقهٔ بی‌نهایت ناخواسته از break استفاده کن. (تمرین «Loop Conditions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(436,
        "stride()",
        "stride(): حلقه‌ها در Swift با for-in، while و repeat-while نوشته می‌شوند و کنترل حلقه با break، continue و برچسب‌ها انجام می‌شود.",
        ["stride(): for-in روی بازه‌ها، مجموعه‌ها و دنباله‌ها پیمایش می‌کند و stride امکان حرکت با گام مشخص را می‌دهد.", "stride(): while برای تکرار شرطی و repeat-while برای اجرای حداقل یک‌بار مناسب‌اند؛ حلقه‌های برچسب‌دار شکستن حلقهٔ بیرونی را ساده می‌کنند.", "این درس بخشی از «13. Swift Loops» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// stride()\nfor value in stride(from: 5, through: 1, by: -2) {\n    print(value)\n}",
        "5\n3\n1",
        "شرط پایان حلقه را دقیق بنویس و برای جلوگیری از حلقهٔ بی‌نهایت ناخواسته از break استفاده کن. (تمرین «stride()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(437,
        "Closed Ranges in Loops",
        "Closed Ranges in Loops: حلقه‌ها در Swift با for-in، while و repeat-while نوشته می‌شوند و کنترل حلقه با break، continue و برچسب‌ها انجام می‌شود.",
        ["Closed Ranges in Loops: for-in روی بازه‌ها، مجموعه‌ها و دنباله‌ها پیمایش می‌کند و stride امکان حرکت با گام مشخص را می‌دهد.", "Closed Ranges in Loops: while برای تکرار شرطی و repeat-while برای اجرای حداقل یک‌بار مناسب‌اند؛ حلقه‌های برچسب‌دار شکستن حلقهٔ بیرونی را ساده می‌کنند.", "این درس بخشی از «13. Swift Loops» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Closed Ranges in Loops\nfor number in 1...3 {\n    print(number)\n}",
        "1\n2\n3",
        "شرط پایان حلقه را دقیق بنویس و برای جلوگیری از حلقهٔ بی‌نهایت ناخواسته از break استفاده کن. (تمرین «Closed Ranges in Loops» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(438,
        "Half-Open Ranges in Loops",
        "Half-Open Ranges in Loops: حلقه‌ها در Swift با for-in، while و repeat-while نوشته می‌شوند و کنترل حلقه با break، continue و برچسب‌ها انجام می‌شود.",
        ["Half-Open Ranges in Loops: for-in روی بازه‌ها، مجموعه‌ها و دنباله‌ها پیمایش می‌کند و stride امکان حرکت با گام مشخص را می‌دهد.", "Half-Open Ranges in Loops: while برای تکرار شرطی و repeat-while برای اجرای حداقل یک‌بار مناسب‌اند؛ حلقه‌های برچسب‌دار شکستن حلقهٔ بیرونی را ساده می‌کنند.", "این درس بخشی از «13. Swift Loops» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Half-Open Ranges in Loops\nfor number in 1...3 {\n    print(number)\n}",
        "1\n2\n3",
        "شرط پایان حلقه را دقیق بنویس و برای جلوگیری از حلقهٔ بی‌نهایت ناخواسته از break استفاده کن. (تمرین «Half-Open Ranges in Loops» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(439,
        "forEach()",
        "forEach(): حلقه‌ها در Swift با for-in، while و repeat-while نوشته می‌شوند و کنترل حلقه با break، continue و برچسب‌ها انجام می‌شود.",
        ["forEach(): for-in روی بازه‌ها، مجموعه‌ها و دنباله‌ها پیمایش می‌کند و stride امکان حرکت با گام مشخص را می‌دهد.", "forEach(): while برای تکرار شرطی و repeat-while برای اجرای حداقل یک‌بار مناسب‌اند؛ حلقه‌های برچسب‌دار شکستن حلقهٔ بیرونی را ساده می‌کنند.", "این درس بخشی از «13. Swift Loops» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// forEach()\n[1, 2, 3].forEach { value in\n    print(value * 2)\n}",
        "2\n4\n6",
        "شرط پایان حلقه را دقیق بنویس و برای جلوگیری از حلقهٔ بی‌نهایت ناخواسته از break استفاده کن. (تمرین «forEach()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(440,
        "Loop vs forEach",
        "Loop vs forEach: حلقه‌ها در Swift با for-in، while و repeat-while نوشته می‌شوند و کنترل حلقه با break، continue و برچسب‌ها انجام می‌شود.",
        ["Loop vs forEach: for-in روی بازه‌ها، مجموعه‌ها و دنباله‌ها پیمایش می‌کند و stride امکان حرکت با گام مشخص را می‌دهد.", "Loop vs forEach: while برای تکرار شرطی و repeat-while برای اجرای حداقل یک‌بار مناسب‌اند؛ حلقه‌های برچسب‌دار شکستن حلقهٔ بیرونی را ساده می‌کنند.", "این درس بخشی از «13. Swift Loops» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Loop vs forEach\n[1, 2, 3].forEach { value in\n    print(value * 2)\n}",
        "2\n4\n6",
        "شرط پایان حلقه را دقیق بنویس و برای جلوگیری از حلقهٔ بی‌نهایت ناخواسته از break استفاده کن. (تمرین «Loop vs forEach» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(441,
        "Loop Performance",
        "Loop Performance: حلقه‌ها در Swift با for-in، while و repeat-while نوشته می‌شوند و کنترل حلقه با break، continue و برچسب‌ها انجام می‌شود.",
        ["Loop Performance: for-in روی بازه‌ها، مجموعه‌ها و دنباله‌ها پیمایش می‌کند و stride امکان حرکت با گام مشخص را می‌دهد.", "Loop Performance: while برای تکرار شرطی و repeat-while برای اجرای حداقل یک‌بار مناسب‌اند؛ حلقه‌های برچسب‌دار شکستن حلقهٔ بیرونی را ساده می‌کنند.", "این درس بخشی از «13. Swift Loops» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Loop Performance\n[1, 2, 3].forEach { value in\n    print(value * 2)\n}",
        "2\n4\n6",
        "شرط پایان حلقه را دقیق بنویس و برای جلوگیری از حلقهٔ بی‌نهایت ناخواسته از break استفاده کن. (تمرین «Loop Performance» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(442,
        "Iteration Best Practices",
        "Iteration Best Practices: حلقه‌ها در Swift با for-in، while و repeat-while نوشته می‌شوند و کنترل حلقه با break، continue و برچسب‌ها انجام می‌شود.",
        ["Iteration Best Practices: for-in روی بازه‌ها، مجموعه‌ها و دنباله‌ها پیمایش می‌کند و stride امکان حرکت با گام مشخص را می‌دهد.", "Iteration Best Practices: while برای تکرار شرطی و repeat-while برای اجرای حداقل یک‌بار مناسب‌اند؛ حلقه‌های برچسب‌دار شکستن حلقهٔ بیرونی را ساده می‌کنند.", "این درس بخشی از «13. Swift Loops» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Iteration Best Practices\n[1, 2, 3].forEach { value in\n    print(value * 2)\n}",
        "2\n4\n6",
        "شرط پایان حلقه را دقیق بنویس و برای جلوگیری از حلقهٔ بی‌نهایت ناخواسته از break استفاده کن. (تمرین «Iteration Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
