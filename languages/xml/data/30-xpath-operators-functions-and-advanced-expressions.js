(function () {
    const add = xmlGroup("30. XPath Operators, Functions and Advanced Expressions");

    add(557,
        "XPath Arithmetic Operators",
        "XPath Arithmetic Operators: XPath با عملگرها، مقایسه‌ها، توالی‌ها، تابع‌ها و ساختارهای XPath 3.1 محاسبات و انتخاب پیچیده را ممکن می‌کند.",
        ["XPath Arithmetic Operators: عملگرهای حسابی، مقایسه‌ای، بولی، اتحاد و هویت گره، همراه با تابع‌های رشته‌ای، عددی، بولی، گره و توالی، XPath را قدرتمند می‌سازند.", "XPath Arithmetic Operators: نسخه‌های 2.0 و 3.1 توالی، type، expressionهای کمّی و شرطی، map/array و تابع‌های inline را اضافه کردند.", "این درس بخشی از «30. XPath Operators, Functions and Advanced Expressions» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "(10 + 5) * 2 - 4 div 2",
        "28",
        "تفاوت مقایسه‌های عمومی (general) و مقداری (value) را بدان و برای نتیجه‌های چندگانه از توالی‌ها استفاده کن. (تمرین «XPath Arithmetic Operators» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(558,
        "XPath Comparison Operators",
        "XPath Comparison Operators: XPath با عملگرها، مقایسه‌ها، توالی‌ها، تابع‌ها و ساختارهای XPath 3.1 محاسبات و انتخاب پیچیده را ممکن می‌کند.",
        ["XPath Comparison Operators: عملگرهای حسابی، مقایسه‌ای، بولی، اتحاد و هویت گره، همراه با تابع‌های رشته‌ای، عددی، بولی، گره و توالی، XPath را قدرتمند می‌سازند.", "XPath Comparison Operators: نسخه‌های 2.0 و 3.1 توالی، type، expressionهای کمّی و شرطی، map/array و تابع‌های inline را اضافه کردند.", "این درس بخشی از «30. XPath Operators, Functions and Advanced Expressions» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "10 > 5 and 4 = 4",
        "true",
        "تفاوت مقایسه‌های عمومی (general) و مقداری (value) را بدان و برای نتیجه‌های چندگانه از توالی‌ها استفاده کن. (تمرین «XPath Comparison Operators» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(559,
        "General Comparisons",
        "General Comparisons: XPath با عملگرها، مقایسه‌ها، توالی‌ها، تابع‌ها و ساختارهای XPath 3.1 محاسبات و انتخاب پیچیده را ممکن می‌کند.",
        ["General Comparisons: عملگرهای حسابی، مقایسه‌ای، بولی، اتحاد و هویت گره، همراه با تابع‌های رشته‌ای، عددی، بولی، گره و توالی، XPath را قدرتمند می‌سازند.", "General Comparisons: نسخه‌های 2.0 و 3.1 توالی، type، expressionهای کمّی و شرطی، map/array و تابع‌های inline را اضافه کردند.", "این درس بخشی از «30. XPath Operators, Functions and Advanced Expressions» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "//book[price > 20]",
        "Books whose price is greater than 20",
        "تفاوت مقایسه‌های عمومی (general) و مقداری (value) را بدان و برای نتیجه‌های چندگانه از توالی‌ها استفاده کن. (تمرین «General Comparisons» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(560,
        "Value Comparisons",
        "Value Comparisons: XPath با عملگرها، مقایسه‌ها، توالی‌ها، تابع‌ها و ساختارهای XPath 3.1 محاسبات و انتخاب پیچیده را ممکن می‌کند.",
        ["Value Comparisons: عملگرهای حسابی، مقایسه‌ای، بولی، اتحاد و هویت گره، همراه با تابع‌های رشته‌ای، عددی، بولی، گره و توالی، XPath را قدرتمند می‌سازند.", "Value Comparisons: نسخه‌های 2.0 و 3.1 توالی، type، expressionهای کمّی و شرطی، map/array و تابع‌های inline را اضافه کردند.", "این درس بخشی از «30. XPath Operators, Functions and Advanced Expressions» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "'a' eq 'a' and 2 lt 3",
        "true",
        "تفاوت مقایسه‌های عمومی (general) و مقداری (value) را بدان و برای نتیجه‌های چندگانه از توالی‌ها استفاده کن. (تمرین «Value Comparisons» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(561,
        "Node Comparisons",
        "Node Comparisons: XPath با عملگرها، مقایسه‌ها، توالی‌ها، تابع‌ها و ساختارهای XPath 3.1 محاسبات و انتخاب پیچیده را ممکن می‌کند.",
        ["Node Comparisons: عملگرهای حسابی، مقایسه‌ای، بولی، اتحاد و هویت گره، همراه با تابع‌های رشته‌ای، عددی، بولی، گره و توالی، XPath را قدرتمند می‌سازند.", "Node Comparisons: نسخه‌های 2.0 و 3.1 توالی، type، expressionهای کمّی و شرطی، map/array و تابع‌های inline را اضافه کردند.", "این درس بخشی از «30. XPath Operators, Functions and Advanced Expressions» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "//book[1] is //book[1]",
        "true",
        "تفاوت مقایسه‌های عمومی (general) و مقداری (value) را بدان و برای نتیجه‌های چندگانه از توالی‌ها استفاده کن. (تمرین «Node Comparisons» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(562,
        "Boolean Operators",
        "Boolean Operators: XPath با عملگرها، مقایسه‌ها، توالی‌ها، تابع‌ها و ساختارهای XPath 3.1 محاسبات و انتخاب پیچیده را ممکن می‌کند.",
        ["Boolean Operators: عملگرهای حسابی، مقایسه‌ای، بولی، اتحاد و هویت گره، همراه با تابع‌های رشته‌ای، عددی، بولی، گره و توالی، XPath را قدرتمند می‌سازند.", "Boolean Operators: نسخه‌های 2.0 و 3.1 توالی، type، expressionهای کمّی و شرطی، map/array و تابع‌های inline را اضافه کردند.", "این درس بخشی از «30. XPath Operators, Functions and Advanced Expressions» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "true() and not(false())",
        "true",
        "تفاوت مقایسه‌های عمومی (general) و مقداری (value) را بدان و برای نتیجه‌های چندگانه از توالی‌ها استفاده کن. (تمرین «Boolean Operators» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(563,
        "Union Operator",
        "Union Operator: XPath با عملگرها، مقایسه‌ها، توالی‌ها، تابع‌ها و ساختارهای XPath 3.1 محاسبات و انتخاب پیچیده را ممکن می‌کند.",
        ["Union Operator: عملگرهای حسابی، مقایسه‌ای، بولی، اتحاد و هویت گره، همراه با تابع‌های رشته‌ای، عددی، بولی، گره و توالی، XPath را قدرتمند می‌سازند.", "Union Operator: نسخه‌های 2.0 و 3.1 توالی، type، expressionهای کمّی و شرطی، map/array و تابع‌های inline را اضافه کردند.", "این درس بخشی از «30. XPath Operators, Functions and Advanced Expressions» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "//book | //magazine",
        "All book and magazine elements",
        "تفاوت مقایسه‌های عمومی (general) و مقداری (value) را بدان و برای نتیجه‌های چندگانه از توالی‌ها استفاده کن. (تمرین «Union Operator» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(564,
        "Node Identity",
        "Node Identity: XPath با عملگرها، مقایسه‌ها، توالی‌ها، تابع‌ها و ساختارهای XPath 3.1 محاسبات و انتخاب پیچیده را ممکن می‌کند.",
        ["Node Identity: عملگرهای حسابی، مقایسه‌ای، بولی، اتحاد و هویت گره، همراه با تابع‌های رشته‌ای، عددی، بولی، گره و توالی، XPath را قدرتمند می‌سازند.", "Node Identity: نسخه‌های 2.0 و 3.1 توالی، type، expressionهای کمّی و شرطی، map/array و تابع‌های inline را اضافه کردند.", "این درس بخشی از «30. XPath Operators, Functions and Advanced Expressions» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "//book[1] is //book[1]",
        "true (the two expressions select the same node)",
        "تفاوت مقایسه‌های عمومی (general) و مقداری (value) را بدان و برای نتیجه‌های چندگانه از توالی‌ها استفاده کن. (تمرین «Node Identity» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(565,
        "String Functions",
        "String Functions: XPath با عملگرها، مقایسه‌ها، توالی‌ها، تابع‌ها و ساختارهای XPath 3.1 محاسبات و انتخاب پیچیده را ممکن می‌کند.",
        ["String Functions: عملگرهای حسابی، مقایسه‌ای، بولی، اتحاد و هویت گره، همراه با تابع‌های رشته‌ای، عددی، بولی، گره و توالی، XPath را قدرتمند می‌سازند.", "String Functions: نسخه‌های 2.0 و 3.1 توالی، type، expressionهای کمّی و شرطی، map/array و تابع‌های inline را اضافه کردند.", "این درس بخشی از «30. XPath Operators, Functions and Advanced Expressions» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "concat('XML', ' ', 'Guide')",
        "XML Guide",
        "تفاوت مقایسه‌های عمومی (general) و مقداری (value) را بدان و برای نتیجه‌های چندگانه از توالی‌ها استفاده کن. (تمرین «String Functions» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(566,
        "Numeric Functions",
        "Numeric Functions: XPath با عملگرها، مقایسه‌ها، توالی‌ها، تابع‌ها و ساختارهای XPath 3.1 محاسبات و انتخاب پیچیده را ممکن می‌کند.",
        ["Numeric Functions: عملگرهای حسابی، مقایسه‌ای، بولی، اتحاد و هویت گره، همراه با تابع‌های رشته‌ای، عددی، بولی، گره و توالی، XPath را قدرتمند می‌سازند.", "Numeric Functions: نسخه‌های 2.0 و 3.1 توالی، type، expressionهای کمّی و شرطی، map/array و تابع‌های inline را اضافه کردند.", "این درس بخشی از «30. XPath Operators, Functions and Advanced Expressions» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "round(3.14159 * 100) div 100",
        "3.14",
        "تفاوت مقایسه‌های عمومی (general) و مقداری (value) را بدان و برای نتیجه‌های چندگانه از توالی‌ها استفاده کن. (تمرین «Numeric Functions» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(567,
        "Boolean Functions",
        "Boolean Functions: XPath با عملگرها، مقایسه‌ها، توالی‌ها، تابع‌ها و ساختارهای XPath 3.1 محاسبات و انتخاب پیچیده را ممکن می‌کند.",
        ["Boolean Functions: عملگرهای حسابی، مقایسه‌ای، بولی، اتحاد و هویت گره، همراه با تابع‌های رشته‌ای، عددی، بولی، گره و توالی، XPath را قدرتمند می‌سازند.", "Boolean Functions: نسخه‌های 2.0 و 3.1 توالی، type، expressionهای کمّی و شرطی، map/array و تابع‌های inline را اضافه کردند.", "این درس بخشی از «30. XPath Operators, Functions and Advanced Expressions» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "boolean(//book)",
        "true if at least one book exists",
        "تفاوت مقایسه‌های عمومی (general) و مقداری (value) را بدان و برای نتیجه‌های چندگانه از توالی‌ها استفاده کن. (تمرین «Boolean Functions» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(568,
        "Node Functions",
        "Node Functions: XPath با عملگرها، مقایسه‌ها، توالی‌ها، تابع‌ها و ساختارهای XPath 3.1 محاسبات و انتخاب پیچیده را ممکن می‌کند.",
        ["Node Functions: عملگرهای حسابی، مقایسه‌ای، بولی، اتحاد و هویت گره، همراه با تابع‌های رشته‌ای، عددی، بولی، گره و توالی، XPath را قدرتمند می‌سازند.", "Node Functions: نسخه‌های 2.0 و 3.1 توالی، type، expressionهای کمّی و شرطی، map/array و تابع‌های inline را اضافه کردند.", "این درس بخشی از «30. XPath Operators, Functions and Advanced Expressions» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "name(//book[1])",
        "book",
        "تفاوت مقایسه‌های عمومی (general) و مقداری (value) را بدان و برای نتیجه‌های چندگانه از توالی‌ها استفاده کن. (تمرین «Node Functions» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(569,
        "Position and Last Functions",
        "Position and Last Functions: XPath با عملگرها، مقایسه‌ها، توالی‌ها، تابع‌ها و ساختارهای XPath 3.1 محاسبات و انتخاب پیچیده را ممکن می‌کند.",
        ["Position and Last Functions: عملگرهای حسابی، مقایسه‌ای، بولی، اتحاد و هویت گره، همراه با تابع‌های رشته‌ای، عددی، بولی، گره و توالی، XPath را قدرتمند می‌سازند.", "Position and Last Functions: نسخه‌های 2.0 و 3.1 توالی، type، expressionهای کمّی و شرطی، map/array و تابع‌های inline را اضافه کردند.", "این درس بخشی از «30. XPath Operators, Functions and Advanced Expressions» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "//book[position() = last()]",
        "The last book",
        "تفاوت مقایسه‌های عمومی (general) و مقداری (value) را بدان و برای نتیجه‌های چندگانه از توالی‌ها استفاده کن. (تمرین «Position and Last Functions» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(570,
        "Count Function",
        "Count Function: XPath با عملگرها، مقایسه‌ها، توالی‌ها، تابع‌ها و ساختارهای XPath 3.1 محاسبات و انتخاب پیچیده را ممکن می‌کند.",
        ["Count Function: عملگرهای حسابی، مقایسه‌ای، بولی، اتحاد و هویت گره، همراه با تابع‌های رشته‌ای، عددی، بولی، گره و توالی، XPath را قدرتمند می‌سازند.", "Count Function: نسخه‌های 2.0 و 3.1 توالی، type، expressionهای کمّی و شرطی، map/array و تابع‌های inline را اضافه کردند.", "این درس بخشی از «30. XPath Operators, Functions and Advanced Expressions» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "count(//book)",
        "Number of book elements",
        "تفاوت مقایسه‌های عمومی (general) و مقداری (value) را بدان و برای نتیجه‌های چندگانه از توالی‌ها استفاده کن. (تمرین «Count Function» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(571,
        "Name and Namespace Functions",
        "Name and Namespace Functions: XPath با عملگرها، مقایسه‌ها، توالی‌ها، تابع‌ها و ساختارهای XPath 3.1 محاسبات و انتخاب پیچیده را ممکن می‌کند.",
        ["Name and Namespace Functions: عملگرهای حسابی، مقایسه‌ای، بولی، اتحاد و هویت گره، همراه با تابع‌های رشته‌ای، عددی، بولی، گره و توالی، XPath را قدرتمند می‌سازند.", "Name and Namespace Functions: نسخه‌های 2.0 و 3.1 توالی، type، expressionهای کمّی و شرطی، map/array و تابع‌های inline را اضافه کردند.", "این درس بخشی از «30. XPath Operators, Functions and Advanced Expressions» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "local-name(//x:book[1])",
        "book",
        "تفاوت مقایسه‌های عمومی (general) و مقداری (value) را بدان و برای نتیجه‌های چندگانه از توالی‌ها استفاده کن. (تمرین «Name and Namespace Functions» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(572,
        "XPath 2.0 and 3.1 Overview",
        "XPath 2.0 and 3.1 Overview: XPath با عملگرها، مقایسه‌ها، توالی‌ها، تابع‌ها و ساختارهای XPath 3.1 محاسبات و انتخاب پیچیده را ممکن می‌کند.",
        ["XPath 2.0 and 3.1 Overview: عملگرهای حسابی، مقایسه‌ای، بولی، اتحاد و هویت گره، همراه با تابع‌های رشته‌ای، عددی، بولی، گره و توالی، XPath را قدرتمند می‌سازند.", "XPath 2.0 and 3.1 Overview: نسخه‌های 2.0 و 3.1 توالی، type، expressionهای کمّی و شرطی، map/array و تابع‌های inline را اضافه کردند.", "این درس بخشی از «30. XPath Operators, Functions and Advanced Expressions» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "1 to 3",
        "(1, 2, 3)",
        "تفاوت مقایسه‌های عمومی (general) و مقداری (value) را بدان و برای نتیجه‌های چندگانه از توالی‌ها استفاده کن. (تمرین «XPath 2.0 and 3.1 Overview» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(573,
        "Sequences",
        "Sequences: XPath با عملگرها، مقایسه‌ها، توالی‌ها، تابع‌ها و ساختارهای XPath 3.1 محاسبات و انتخاب پیچیده را ممکن می‌کند.",
        ["Sequences: عملگرهای حسابی، مقایسه‌ای، بولی، اتحاد و هویت گره، همراه با تابع‌های رشته‌ای، عددی، بولی، گره و توالی، XPath را قدرتمند می‌سازند.", "Sequences: نسخه‌های 2.0 و 3.1 توالی، type، expressionهای کمّی و شرطی، map/array و تابع‌های inline را اضافه کردند.", "این درس بخشی از «30. XPath Operators, Functions and Advanced Expressions» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "(1, 2, 3)",
        "Sequence of three integers",
        "تفاوت مقایسه‌های عمومی (general) و مقداری (value) را بدان و برای نتیجه‌های چندگانه از توالی‌ها استفاده کن. (تمرین «Sequences» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(574,
        "Sequence Types",
        "Sequence Types: XPath با عملگرها، مقایسه‌ها، توالی‌ها، تابع‌ها و ساختارهای XPath 3.1 محاسبات و انتخاب پیچیده را ممکن می‌کند.",
        ["Sequence Types: عملگرهای حسابی، مقایسه‌ای، بولی، اتحاد و هویت گره، همراه با تابع‌های رشته‌ای، عددی، بولی، گره و توالی، XPath را قدرتمند می‌سازند.", "Sequence Types: نسخه‌های 2.0 و 3.1 توالی، type، expressionهای کمّی و شرطی، map/array و تابع‌های inline را اضافه کردند.", "این درس بخشی از «30. XPath Operators, Functions and Advanced Expressions» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xs:integer('42')",
        "42",
        "تفاوت مقایسه‌های عمومی (general) و مقداری (value) را بدان و برای نتیجه‌های چندگانه از توالی‌ها استفاده کن. (تمرین «Sequence Types» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(575,
        "Sequence Expressions",
        "Sequence Expressions: XPath با عملگرها، مقایسه‌ها، توالی‌ها، تابع‌ها و ساختارهای XPath 3.1 محاسبات و انتخاب پیچیده را ممکن می‌کند.",
        ["Sequence Expressions: عملگرهای حسابی، مقایسه‌ای، بولی، اتحاد و هویت گره، همراه با تابع‌های رشته‌ای، عددی، بولی، گره و توالی، XPath را قدرتمند می‌سازند.", "Sequence Expressions: نسخه‌های 2.0 و 3.1 توالی، type، expressionهای کمّی و شرطی، map/array و تابع‌های inline را اضافه کردند.", "این درس بخشی از «30. XPath Operators, Functions and Advanced Expressions» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "(1 to 5)[. mod 2 = 1]",
        "(1, 3, 5)",
        "تفاوت مقایسه‌های عمومی (general) و مقداری (value) را بدان و برای نتیجه‌های چندگانه از توالی‌ها استفاده کن. (تمرین «Sequence Expressions» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(576,
        "Quantified Expressions",
        "Quantified Expressions: XPath با عملگرها، مقایسه‌ها، توالی‌ها، تابع‌ها و ساختارهای XPath 3.1 محاسبات و انتخاب پیچیده را ممکن می‌کند.",
        ["Quantified Expressions: عملگرهای حسابی، مقایسه‌ای، بولی، اتحاد و هویت گره، همراه با تابع‌های رشته‌ای، عددی، بولی، گره و توالی، XPath را قدرتمند می‌سازند.", "Quantified Expressions: نسخه‌های 2.0 و 3.1 توالی، type، expressionهای کمّی و شرطی، map/array و تابع‌های inline را اضافه کردند.", "این درس بخشی از «30. XPath Operators, Functions and Advanced Expressions» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "some $x in (1, 2, 3) satisfies $x > 2",
        "true",
        "تفاوت مقایسه‌های عمومی (general) و مقداری (value) را بدان و برای نتیجه‌های چندگانه از توالی‌ها استفاده کن. (تمرین «Quantified Expressions» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(577,
        "Conditional Expressions",
        "Conditional Expressions: XPath با عملگرها، مقایسه‌ها، توالی‌ها، تابع‌ها و ساختارهای XPath 3.1 محاسبات و انتخاب پیچیده را ممکن می‌کند.",
        ["Conditional Expressions: عملگرهای حسابی، مقایسه‌ای، بولی، اتحاد و هویت گره، همراه با تابع‌های رشته‌ای، عددی، بولی، گره و توالی، XPath را قدرتمند می‌سازند.", "Conditional Expressions: نسخه‌های 2.0 و 3.1 توالی، type، expressionهای کمّی و شرطی، map/array و تابع‌های inline را اضافه کردند.", "این درس بخشی از «30. XPath Operators, Functions and Advanced Expressions» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "if (2 > 1) then 'yes' else 'no'",
        "yes",
        "تفاوت مقایسه‌های عمومی (general) و مقداری (value) را بدان و برای نتیجه‌های چندگانه از توالی‌ها استفاده کن. (تمرین «Conditional Expressions» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(578,
        "Path and Simple Map Expressions",
        "Path and Simple Map Expressions: XPath با عملگرها، مقایسه‌ها، توالی‌ها، تابع‌ها و ساختارهای XPath 3.1 محاسبات و انتخاب پیچیده را ممکن می‌کند.",
        ["Path and Simple Map Expressions: عملگرهای حسابی، مقایسه‌ای، بولی، اتحاد و هویت گره، همراه با تابع‌های رشته‌ای، عددی، بولی، گره و توالی، XPath را قدرتمند می‌سازند.", "Path and Simple Map Expressions: نسخه‌های 2.0 و 3.1 توالی، type، expressionهای کمّی و شرطی، map/array و تابع‌های inline را اضافه کردند.", "این درس بخشی از «30. XPath Operators, Functions and Advanced Expressions» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "('a', 'b') ! upper-case(.)",
        "('A', 'B')",
        "تفاوت مقایسه‌های عمومی (general) و مقداری (value) را بدان و برای نتیجه‌های چندگانه از توالی‌ها استفاده کن. (تمرین «Path and Simple Map Expressions» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(579,
        "Maps and Arrays in XPath 3.1",
        "Maps and Arrays in XPath 3.1: XPath با عملگرها، مقایسه‌ها، توالی‌ها، تابع‌ها و ساختارهای XPath 3.1 محاسبات و انتخاب پیچیده را ممکن می‌کند.",
        ["Maps and Arrays in XPath 3.1: عملگرهای حسابی، مقایسه‌ای، بولی، اتحاد و هویت گره، همراه با تابع‌های رشته‌ای، عددی، بولی، گره و توالی، XPath را قدرتمند می‌سازند.", "Maps and Arrays in XPath 3.1: نسخه‌های 2.0 و 3.1 توالی، type، expressionهای کمّی و شرطی، map/array و تابع‌های inline را اضافه کردند.", "این درس بخشی از «30. XPath Operators, Functions and Advanced Expressions» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "map { 'name': 'XML' }?name",
        "XML",
        "تفاوت مقایسه‌های عمومی (general) و مقداری (value) را بدان و برای نتیجه‌های چندگانه از توالی‌ها استفاده کن. (تمرین «Maps and Arrays in XPath 3.1» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(580,
        "Function Items",
        "Function Items: XPath با عملگرها، مقایسه‌ها، توالی‌ها، تابع‌ها و ساختارهای XPath 3.1 محاسبات و انتخاب پیچیده را ممکن می‌کند.",
        ["Function Items: عملگرهای حسابی، مقایسه‌ای، بولی، اتحاد و هویت گره، همراه با تابع‌های رشته‌ای، عددی، بولی، گره و توالی، XPath را قدرتمند می‌سازند.", "Function Items: نسخه‌های 2.0 و 3.1 توالی، type، expressionهای کمّی و شرطی، map/array و تابع‌های inline را اضافه کردند.", "این درس بخشی از «30. XPath Operators, Functions and Advanced Expressions» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "let $f := upper-case#1 return $f('xml')",
        "XML",
        "تفاوت مقایسه‌های عمومی (general) و مقداری (value) را بدان و برای نتیجه‌های چندگانه از توالی‌ها استفاده کن. (تمرین «Function Items» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(581,
        "Inline Functions",
        "Inline Functions: XPath با عملگرها، مقایسه‌ها، توالی‌ها، تابع‌ها و ساختارهای XPath 3.1 محاسبات و انتخاب پیچیده را ممکن می‌کند.",
        ["Inline Functions: عملگرهای حسابی، مقایسه‌ای، بولی، اتحاد و هویت گره، همراه با تابع‌های رشته‌ای، عددی، بولی، گره و توالی، XPath را قدرتمند می‌سازند.", "Inline Functions: نسخه‌های 2.0 و 3.1 توالی، type، expressionهای کمّی و شرطی، map/array و تابع‌های inline را اضافه کردند.", "این درس بخشی از «30. XPath Operators, Functions and Advanced Expressions» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "let $double := function($x) { $x * 2 } return $double(21)",
        "42",
        "تفاوت مقایسه‌های عمومی (general) و مقداری (value) را بدان و برای نتیجه‌های چندگانه از توالی‌ها استفاده کن. (تمرین «Inline Functions» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

})();
