(function () {
    const add = phpGroup("11. PHP Conditional Statements");

    add(236,
        "Introduction to Conditional Statements",
        "این درس به موضوع «Introduction to Conditional Statements» در بخش شرط‌ها در PHP می‌پردازد. if، else، elseif، شرط‌های تودرتو و ترکیبی، switch و match، عملگر سه‌گانه، if کوتاه، null coalescing و انتساب آن را یاد می‌گیرید.",
        ["Introduction to Conditional Statements: شرط و مسیرهای ممکن را قبل از نوشتن کد فهرست کنید.", "Introduction to Conditional Statements: در match نوع و مقدار را دقیق بررسی کنید و شاخهٔ default را آگاهانه بنویسید.", "تمرین کاربردی: یک تصمیم چندحالته را با if و match پیاده‌سازی و حالت نامعتبر را آزمایش کنید."],
        "<?php\n// PHP lesson 236: Introduction to Conditional Statements\n$age = 20;\nif ($age >= 18) {\n    echo 'Adult';\n} else {\n    echo 'Minor';\n}",
        "خروجی نمونه:\nAdult\nنکته: نمونهٔ درس «Introduction to Conditional Statements» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای نگاشت مقدار به نتیجه match خواناتر و ایمن‌تر از switch است، اما در هر دو حالت همهٔ حالت‌ها را پوشش دهید.",
        "php");

    add(237,
        "if Statement",
        "این درس به موضوع «if Statement» در بخش شرط‌ها در PHP می‌پردازد. if، else، elseif، شرط‌های تودرتو و ترکیبی، switch و match، عملگر سه‌گانه، if کوتاه، null coalescing و انتساب آن را یاد می‌گیرید.",
        ["if Statement: شرط و مسیرهای ممکن را قبل از نوشتن کد فهرست کنید.", "if Statement: در match نوع و مقدار را دقیق بررسی کنید و شاخهٔ default را آگاهانه بنویسید.", "تمرین کاربردی: یک تصمیم چندحالته را با if و match پیاده‌سازی و حالت نامعتبر را آزمایش کنید."],
        "<?php\n// PHP lesson 237: if Statement\n$score = 80;\nif ($score >= 50) {\n    echo 'Passed';\n}",
        "خروجی نمونه:\nPassed\nنکته: نمونهٔ درس «if Statement» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای نگاشت مقدار به نتیجه match خواناتر و ایمن‌تر از switch است، اما در هر دو حالت همهٔ حالت‌ها را پوشش دهید.",
        "php");

    add(238,
        "else Statement",
        "این درس به موضوع «else Statement» در بخش شرط‌ها در PHP می‌پردازد. if، else، elseif، شرط‌های تودرتو و ترکیبی، switch و match، عملگر سه‌گانه، if کوتاه، null coalescing و انتساب آن را یاد می‌گیرید.",
        ["else Statement: شرط و مسیرهای ممکن را قبل از نوشتن کد فهرست کنید.", "else Statement: در match نوع و مقدار را دقیق بررسی کنید و شاخهٔ default را آگاهانه بنویسید.", "تمرین کاربردی: یک تصمیم چندحالته را با if و match پیاده‌سازی و حالت نامعتبر را آزمایش کنید."],
        "<?php\n// PHP lesson 238: else Statement\n$score = 40;\nif ($score >= 50) {\n    echo 'Passed';\n} else {\n    echo 'Failed';\n}",
        "خروجی نمونه:\nFailed\nنکته: نمونهٔ درس «else Statement» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای نگاشت مقدار به نتیجه match خواناتر و ایمن‌تر از switch است، اما در هر دو حالت همهٔ حالت‌ها را پوشش دهید.",
        "php");

    add(239,
        "elseif Statement",
        "این درس به موضوع «elseif Statement» در بخش شرط‌ها در PHP می‌پردازد. if، else، elseif، شرط‌های تودرتو و ترکیبی، switch و match، عملگر سه‌گانه، if کوتاه، null coalescing و انتساب آن را یاد می‌گیرید.",
        ["elseif Statement: شرط و مسیرهای ممکن را قبل از نوشتن کد فهرست کنید.", "elseif Statement: در match نوع و مقدار را دقیق بررسی کنید و شاخهٔ default را آگاهانه بنویسید.", "تمرین کاربردی: یک تصمیم چندحالته را با if و match پیاده‌سازی و حالت نامعتبر را آزمایش کنید."],
        "<?php\n// PHP lesson 239: elseif Statement\n$score = 75;\nif ($score >= 90) {\n    echo 'A';\n} elseif ($score >= 70) {\n    echo 'B';\n} else {\n    echo 'C';\n}",
        "خروجی نمونه:\nB\nنکته: نمونهٔ درس «elseif Statement» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای نگاشت مقدار به نتیجه match خواناتر و ایمن‌تر از switch است، اما در هر دو حالت همهٔ حالت‌ها را پوشش دهید.",
        "php");

    add(240,
        "Nested if Statements",
        "این درس به موضوع «Nested if Statements» در بخش شرط‌ها در PHP می‌پردازد. if، else، elseif، شرط‌های تودرتو و ترکیبی، switch و match، عملگر سه‌گانه، if کوتاه، null coalescing و انتساب آن را یاد می‌گیرید.",
        ["Nested if Statements: شرط و مسیرهای ممکن را قبل از نوشتن کد فهرست کنید.", "Nested if Statements: در match نوع و مقدار را دقیق بررسی کنید و شاخهٔ default را آگاهانه بنویسید.", "تمرین کاربردی: یک تصمیم چندحالته را با if و match پیاده‌سازی و حالت نامعتبر را آزمایش کنید."],
        "<?php\n// PHP lesson 240: Nested if Statements\n$loggedIn = true;\n$isAdmin = true;\nif ($loggedIn) {\n    if ($isAdmin) {\n        echo 'Admin dashboard';\n    }\n}",
        "خروجی نمونه:\nAdmin dashboard\nنکته: نمونهٔ درس «Nested if Statements» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای نگاشت مقدار به نتیجه match خواناتر و ایمن‌تر از switch است، اما در هر دو حالت همهٔ حالت‌ها را پوشش دهید.",
        "php");

    add(241,
        "Multiple Conditions",
        "این درس به موضوع «Multiple Conditions» در بخش شرط‌ها در PHP می‌پردازد. if، else، elseif، شرط‌های تودرتو و ترکیبی، switch و match، عملگر سه‌گانه، if کوتاه، null coalescing و انتساب آن را یاد می‌گیرید.",
        ["Multiple Conditions: شرط و مسیرهای ممکن را قبل از نوشتن کد فهرست کنید.", "Multiple Conditions: در match نوع و مقدار را دقیق بررسی کنید و شاخهٔ default را آگاهانه بنویسید.", "تمرین کاربردی: یک تصمیم چندحالته را با if و match پیاده‌سازی و حالت نامعتبر را آزمایش کنید."],
        "<?php\n// PHP lesson 241: Multiple Conditions\n$age = 25;\n$hasTicket = true;\nif ($age >= 18 && $hasTicket) {\n    echo 'Entry allowed';\n}",
        "خروجی نمونه:\nEntry allowed\nنکته: نمونهٔ درس «Multiple Conditions» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای نگاشت مقدار به نتیجه match خواناتر و ایمن‌تر از switch است، اما در هر دو حالت همهٔ حالت‌ها را پوشش دهید.",
        "php");

    add(242,
        "Logical Conditions",
        "این درس به موضوع «Logical Conditions» در بخش شرط‌ها در PHP می‌پردازد. if، else، elseif، شرط‌های تودرتو و ترکیبی، switch و match، عملگر سه‌گانه، if کوتاه، null coalescing و انتساب آن را یاد می‌گیرید.",
        ["Logical Conditions: شرط و مسیرهای ممکن را قبل از نوشتن کد فهرست کنید.", "Logical Conditions: در match نوع و مقدار را دقیق بررسی کنید و شاخهٔ default را آگاهانه بنویسید.", "تمرین کاربردی: یک تصمیم چندحالته را با if و match پیاده‌سازی و حالت نامعتبر را آزمایش کنید."],
        "<?php\n// PHP lesson 242: Logical Conditions\n$isWeekend = false;\n$isHoliday = true;\nif ($isWeekend || $isHoliday) {\n    echo 'Day off';\n}",
        "خروجی نمونه:\nDay off\nنکته: نمونهٔ درس «Logical Conditions» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای نگاشت مقدار به نتیجه match خواناتر و ایمن‌تر از switch است، اما در هر دو حالت همهٔ حالت‌ها را پوشش دهید.",
        "php");

    add(243,
        "Comparison Conditions",
        "این درس به موضوع «Comparison Conditions» در بخش شرط‌ها در PHP می‌پردازد. if، else، elseif، شرط‌های تودرتو و ترکیبی، switch و match، عملگر سه‌گانه، if کوتاه، null coalescing و انتساب آن را یاد می‌گیرید.",
        ["Comparison Conditions: شرط و مسیرهای ممکن را قبل از نوشتن کد فهرست کنید.", "Comparison Conditions: در match نوع و مقدار را دقیق بررسی کنید و شاخهٔ default را آگاهانه بنویسید.", "تمرین کاربردی: یک تصمیم چندحالته را با if و match پیاده‌سازی و حالت نامعتبر را آزمایش کنید."],
        "<?php\n// PHP lesson 243: Comparison Conditions\n$temp = 30;\nif ($temp > 25) {\n    echo 'Hot';\n} elseif ($temp > 15) {\n    echo 'Mild';\n} else {\n    echo 'Cold';\n}",
        "خروجی نمونه:\nHot\nنکته: نمونهٔ درس «Comparison Conditions» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای نگاشت مقدار به نتیجه match خواناتر و ایمن‌تر از switch است، اما در هر دو حالت همهٔ حالت‌ها را پوشش دهید.",
        "php");

    add(244,
        "switch Statement",
        "این درس به موضوع «switch Statement» در بخش شرط‌ها در PHP می‌پردازد. if، else، elseif، شرط‌های تودرتو و ترکیبی، switch و match، عملگر سه‌گانه، if کوتاه، null coalescing و انتساب آن را یاد می‌گیرید.",
        ["switch Statement: شرط و مسیرهای ممکن را قبل از نوشتن کد فهرست کنید.", "switch Statement: در match نوع و مقدار را دقیق بررسی کنید و شاخهٔ default را آگاهانه بنویسید.", "تمرین کاربردی: یک تصمیم چندحالته را با if و match پیاده‌سازی و حالت نامعتبر را آزمایش کنید."],
        "<?php\n// PHP lesson 244: switch Statement\n$option = 2;\nswitch ($option) {\n    case 1:\n        echo 'One';\n        break;\n    case 2:\n        echo 'Two';\n        break;\n}",
        "خروجی نمونه:\nTwo\nنکته: نمونهٔ درس «switch Statement» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای نگاشت مقدار به نتیجه match خواناتر و ایمن‌تر از switch است، اما در هر دو حالت همهٔ حالت‌ها را پوشش دهید.",
        "php");

    add(245,
        "switch Case",
        "این درس به موضوع «switch Case» در بخش شرط‌ها در PHP می‌پردازد. if، else، elseif، شرط‌های تودرتو و ترکیبی، switch و match، عملگر سه‌گانه، if کوتاه، null coalescing و انتساب آن را یاد می‌گیرید.",
        ["switch Case: شرط و مسیرهای ممکن را قبل از نوشتن کد فهرست کنید.", "switch Case: در match نوع و مقدار را دقیق بررسی کنید و شاخهٔ default را آگاهانه بنویسید.", "تمرین کاربردی: یک تصمیم چندحالته را با if و match پیاده‌سازی و حالت نامعتبر را آزمایش کنید."],
        "<?php\n// PHP lesson 245: switch Case\n$role = 'editor';\nswitch ($role) {\n    case 'admin':\n        echo 'Full access';\n        break;\n    case 'editor':\n        echo 'Edit content';\n        break;\n}",
        "خروجی نمونه:\nEdit content\nنکته: نمونهٔ درس «switch Case» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای نگاشت مقدار به نتیجه match خواناتر و ایمن‌تر از switch است، اما در هر دو حالت همهٔ حالت‌ها را پوشش دهید.",
        "php");

    add(246,
        "default Case",
        "این درس به موضوع «default Case» در بخش شرط‌ها در PHP می‌پردازد. if، else، elseif، شرط‌های تودرتو و ترکیبی، switch و match، عملگر سه‌گانه، if کوتاه، null coalescing و انتساب آن را یاد می‌گیرید.",
        ["default Case: شرط و مسیرهای ممکن را قبل از نوشتن کد فهرست کنید.", "default Case: در match نوع و مقدار را دقیق بررسی کنید و شاخهٔ default را آگاهانه بنویسید.", "تمرین کاربردی: یک تصمیم چندحالته را با if و match پیاده‌سازی و حالت نامعتبر را آزمایش کنید."],
        "<?php\n// PHP lesson 246: default Case\n$color = 'purple';\nswitch ($color) {\n    case 'red':\n        echo 'Red';\n        break;\n    default:\n        echo 'Unknown color';\n}",
        "خروجی نمونه:\nUnknown color\nنکته: نمونهٔ درس «default Case» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای نگاشت مقدار به نتیجه match خواناتر و ایمن‌تر از switch است، اما در هر دو حالت همهٔ حالت‌ها را پوشش دهید.",
        "php");

    add(247,
        "break in switch",
        "این درس به موضوع «break in switch» در بخش شرط‌ها در PHP می‌پردازد. if، else، elseif، شرط‌های تودرتو و ترکیبی، switch و match، عملگر سه‌گانه، if کوتاه، null coalescing و انتساب آن را یاد می‌گیرید.",
        ["break in switch: شرط و مسیرهای ممکن را قبل از نوشتن کد فهرست کنید.", "break in switch: در match نوع و مقدار را دقیق بررسی کنید و شاخهٔ default را آگاهانه بنویسید.", "تمرین کاربردی: یک تصمیم چندحالته را با if و match پیاده‌سازی و حالت نامعتبر را آزمایش کنید."],
        "<?php\n// PHP lesson 247: break in switch\n$day = 'Sun';\nswitch ($day) {\n    case 'Sat':\n    case 'Sun':\n        echo 'Weekend';\n        break;\n    default:\n        echo 'Weekday';\n}",
        "خروجی نمونه:\nWeekend\nنکته: نمونهٔ درس «break in switch» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای نگاشت مقدار به نتیجه match خواناتر و ایمن‌تر از switch است، اما در هر دو حالت همهٔ حالت‌ها را پوشش دهید.",
        "php");

    add(248,
        "Match Expression",
        "این درس به موضوع «Match Expression» در بخش شرط‌ها در PHP می‌پردازد. if، else، elseif، شرط‌های تودرتو و ترکیبی، switch و match، عملگر سه‌گانه، if کوتاه، null coalescing و انتساب آن را یاد می‌گیرید.",
        ["Match Expression: شرط و مسیرهای ممکن را قبل از نوشتن کد فهرست کنید.", "Match Expression: در match نوع و مقدار را دقیق بررسی کنید و شاخهٔ default را آگاهانه بنویسید.", "تمرین کاربردی: یک تصمیم چندحالته را با if و match پیاده‌سازی و حالت نامعتبر را آزمایش کنید."],
        "<?php\n// PHP lesson 248: Match Expression\n$status = 2;\necho match ($status) {\n    1 => 'Pending',\n    2 => 'Active',\n    3 => 'Closed',\n    default => 'Unknown',\n};",
        "خروجی نمونه:\nActive\nنکته: نمونهٔ درس «Match Expression» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای نگاشت مقدار به نتیجه match خواناتر و ایمن‌تر از switch است، اما در هر دو حالت همهٔ حالت‌ها را پوشش دهید.",
        "php");

    add(249,
        "match Conditions",
        "این درس به موضوع «match Conditions» در بخش شرط‌ها در PHP می‌پردازد. if، else، elseif، شرط‌های تودرتو و ترکیبی، switch و match، عملگر سه‌گانه، if کوتاه، null coalescing و انتساب آن را یاد می‌گیرید.",
        ["match Conditions: شرط و مسیرهای ممکن را قبل از نوشتن کد فهرست کنید.", "match Conditions: در match نوع و مقدار را دقیق بررسی کنید و شاخهٔ default را آگاهانه بنویسید.", "تمرین کاربردی: یک تصمیم چندحالته را با if و match پیاده‌سازی و حالت نامعتبر را آزمایش کنید."],
        "<?php\n// PHP lesson 249: match Conditions\nfunction grade(int $score): string {\n    return match (true) {\n        $score >= 90 => 'A',\n        $score >= 70 => 'B',\n        default => 'C',\n    };\n}\necho grade(85);",
        "خروجی نمونه:\nB\nنکته: نمونهٔ درس «match Conditions» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای نگاشت مقدار به نتیجه match خواناتر و ایمن‌تر از switch است، اما در هر دو حالت همهٔ حالت‌ها را پوشش دهید.",
        "php");

    add(250,
        "match Default Branch",
        "این درس به موضوع «match Default Branch» در بخش شرط‌ها در PHP می‌پردازد. if، else، elseif، شرط‌های تودرتو و ترکیبی، switch و match، عملگر سه‌گانه، if کوتاه، null coalescing و انتساب آن را یاد می‌گیرید.",
        ["match Default Branch: شرط و مسیرهای ممکن را قبل از نوشتن کد فهرست کنید.", "match Default Branch: در match نوع و مقدار را دقیق بررسی کنید و شاخهٔ default را آگاهانه بنویسید.", "تمرین کاربردی: یک تصمیم چندحالته را با if و match پیاده‌سازی و حالت نامعتبر را آزمایش کنید."],
        "<?php\n// PHP lesson 250: match Default Branch\n$code = 404;\necho match ($code) {\n    200 => 'OK',\n    default => 'Unknown status',\n};",
        "خروجی نمونه:\nUnknown status\nنکته: نمونهٔ درس «match Default Branch» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای نگاشت مقدار به نتیجه match خواناتر و ایمن‌تر از switch است، اما در هر دو حالت همهٔ حالت‌ها را پوشش دهید.",
        "php");

    add(251,
        "Match vs Switch",
        "این درس به موضوع «Match vs Switch» در بخش شرط‌ها در PHP می‌پردازد. if، else، elseif، شرط‌های تودرتو و ترکیبی، switch و match، عملگر سه‌گانه، if کوتاه، null coalescing و انتساب آن را یاد می‌گیرید.",
        ["Match vs Switch: شرط و مسیرهای ممکن را قبل از نوشتن کد فهرست کنید.", "Match vs Switch: در match نوع و مقدار را دقیق بررسی کنید و شاخهٔ default را آگاهانه بنویسید.", "تمرین کاربردی: یک تصمیم چندحالته را با if و match پیاده‌سازی و حالت نامعتبر را آزمایش کنید."],
        "<?php\n// PHP lesson 251: Match vs Switch\n$value = 2;\n$matched = match ($value) {\n    1 => 'one',\n    2 => 'two',\n    default => 'other',\n};\nswitch ($value) {\n    case 2:\n        echo 'switch: ' . $matched;\n        break;\n}",
        "خروجی نمونه:\nswitch: two\nنکته: نمونهٔ درس «Match vs Switch» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای نگاشت مقدار به نتیجه match خواناتر و ایمن‌تر از switch است، اما در هر دو حالت همهٔ حالت‌ها را پوشش دهید.",
        "php");

    add(252,
        "Ternary Operator",
        "این درس به موضوع «Ternary Operator» در بخش شرط‌ها در PHP می‌پردازد. if، else، elseif، شرط‌های تودرتو و ترکیبی، switch و match، عملگر سه‌گانه، if کوتاه، null coalescing و انتساب آن را یاد می‌گیرید.",
        ["Ternary Operator: شرط و مسیرهای ممکن را قبل از نوشتن کد فهرست کنید.", "Ternary Operator: در match نوع و مقدار را دقیق بررسی کنید و شاخهٔ default را آگاهانه بنویسید.", "تمرین کاربردی: یک تصمیم چندحالته را با if و match پیاده‌سازی و حالت نامعتبر را آزمایش کنید."],
        "<?php\n// PHP lesson 252: Ternary Operator\n$age = 20;\necho $age >= 18 ? 'Adult' : 'Minor';",
        "خروجی نمونه:\nAdult\nنکته: نمونهٔ درس «Ternary Operator» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای نگاشت مقدار به نتیجه match خواناتر و ایمن‌تر از switch است، اما در هر دو حالت همهٔ حالت‌ها را پوشش دهید.",
        "php");

    add(253,
        "Shorthand if Statements",
        "این درس به موضوع «Shorthand if Statements» در بخش شرط‌ها در PHP می‌پردازد. if، else، elseif، شرط‌های تودرتو و ترکیبی، switch و match، عملگر سه‌گانه، if کوتاه، null coalescing و انتساب آن را یاد می‌گیرید.",
        ["Shorthand if Statements: شرط و مسیرهای ممکن را قبل از نوشتن کد فهرست کنید.", "Shorthand if Statements: در match نوع و مقدار را دقیق بررسی کنید و شاخهٔ default را آگاهانه بنویسید.", "تمرین کاربردی: یک تصمیم چندحالته را با if و match پیاده‌سازی و حالت نامعتبر را آزمایش کنید."],
        "<?php\n// PHP lesson 253: Shorthand if Statements\n$name = '';\necho $name ?: 'Guest';",
        "خروجی نمونه:\nGuest\nنکته: نمونهٔ درس «Shorthand if Statements» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای نگاشت مقدار به نتیجه match خواناتر و ایمن‌تر از switch است، اما در هر دو حالت همهٔ حالت‌ها را پوشش دهید.",
        "php");

    add(254,
        "Null Coalescing Operator",
        "این درس به موضوع «Null Coalescing Operator» در بخش شرط‌ها در PHP می‌پردازد. if، else، elseif، شرط‌های تودرتو و ترکیبی، switch و match، عملگر سه‌گانه، if کوتاه، null coalescing و انتساب آن را یاد می‌گیرید.",
        ["Null Coalescing Operator: شرط و مسیرهای ممکن را قبل از نوشتن کد فهرست کنید.", "Null Coalescing Operator: در match نوع و مقدار را دقیق بررسی کنید و شاخهٔ default را آگاهانه بنویسید.", "تمرین کاربردی: یک تصمیم چندحالته را با if و match پیاده‌سازی و حالت نامعتبر را آزمایش کنید."],
        "<?php\n// PHP lesson 254: Null Coalescing Operator\n$user = ['name' => null];\necho $user['name'] ?? 'Anonymous';",
        "خروجی نمونه:\nAnonymous\nنکته: نمونهٔ درس «Null Coalescing Operator» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای نگاشت مقدار به نتیجه match خواناتر و ایمن‌تر از switch است، اما در هر دو حالت همهٔ حالت‌ها را پوشش دهید.",
        "php");

    add(255,
        "Null Coalescing Assignment",
        "این درس به موضوع «Null Coalescing Assignment» در بخش شرط‌ها در PHP می‌پردازد. if، else، elseif، شرط‌های تودرتو و ترکیبی، switch و match، عملگر سه‌گانه، if کوتاه، null coalescing و انتساب آن را یاد می‌گیرید.",
        ["Null Coalescing Assignment: شرط و مسیرهای ممکن را قبل از نوشتن کد فهرست کنید.", "Null Coalescing Assignment: در match نوع و مقدار را دقیق بررسی کنید و شاخهٔ default را آگاهانه بنویسید.", "تمرین کاربردی: یک تصمیم چندحالته را با if و match پیاده‌سازی و حالت نامعتبر را آزمایش کنید."],
        "<?php\n// PHP lesson 255: Null Coalescing Assignment\n$settings = ['theme' => 'dark'];\n$settings['theme'] ??= 'light';\n$settings['lang'] ??= 'fa';\necho $settings['theme'] . ' / ' . $settings['lang'];",
        "خروجی نمونه:\ndark / fa\nنکته: نمونهٔ درس «Null Coalescing Assignment» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای نگاشت مقدار به نتیجه match خواناتر و ایمن‌تر از switch است، اما در هر دو حالت همهٔ حالت‌ها را پوشش دهید.",
        "php");

})();
