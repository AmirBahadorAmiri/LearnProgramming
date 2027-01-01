(function () {
    const add = phpGroup("05. PHP Variables and Constants");

    add(81,
        "PHP Variables",
        "این درس به موضوع «PHP Variables» در بخش متغیرها و ثابت‌ها می‌پردازد. تعریف و مقداردهی متغیر، نام‌گذاری، بازمقداردهی، درون‌یابی در رشته‌ها، دامنه، متغیرهای ایستا و سراسری، constantها و define و const را یاد می‌گیرید.",
        ["PHP Variables: نام متغیر را با پیشوند $ و قواعد معتبر انتخاب کنید.", "PHP Variables: برای مقدارهای ثابت از const یا define و برای متغیرهای محلی از دامنهٔ مناسب استفاده کنید.", "تمرین کاربردی: چند متغیر و ثابت تعریف کنید و تفاوت دامنهٔ محلی، سراسری و ایستا را نشان دهید."],
        "<?php\n// PHP lesson 81: PHP Variables\n$name = \"Ali\";\n$age = 30;\n$height = 1.78;\n$isStudent = true;\n\necho \"Name: $name\\n\";\necho \"Age: $age\\n\";\necho \"Height: $height\\n\";\necho \"Student: \" . ($isStudent ? \"yes\" : \"no\") . \"\\n\";\n\n$age = 31;\necho \"Updated age: $age\\n\";\n\nfunction showLocal()\n{\n    $name = \"Sara\";\n    echo \"Local name: $name\\n\";\n}\n\nshowLocal();\necho \"Global name: $name\\n\";\n?>",
        "Name: Ali\nAge: 30\nHeight: 1.78\nStudent: yes\nUpdated age: 31\nLocal name: Sara\nGlobal name: Ali\nنکته: نمونهٔ درس «PHP Variables» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از متغیرهای سراسری زیاد پرهیز کنید و مقدارهای ثابت پیکربندی را به‌صورت constant نگه دارید.",
        "php");

    add(82,
        "Variable Declaration",
        "این درس به موضوع «Variable Declaration» در بخش متغیرها و ثابت‌ها می‌پردازد. تعریف و مقداردهی متغیر، نام‌گذاری، بازمقداردهی، درون‌یابی در رشته‌ها، دامنه، متغیرهای ایستا و سراسری، constantها و define و const را یاد می‌گیرید.",
        ["Variable Declaration: نام متغیر را با پیشوند $ و قواعد معتبر انتخاب کنید.", "Variable Declaration: برای مقدارهای ثابت از const یا define و برای متغیرهای محلی از دامنهٔ مناسب استفاده کنید.", "تمرین کاربردی: چند متغیر و ثابت تعریف کنید و تفاوت دامنهٔ محلی، سراسری و ایستا را نشان دهید."],
        "<?php\n// PHP lesson 82: Variable Declaration\n$language;\n$language = 'PHP';\necho $language;",
        "خروجی نمونه:\nPHP\nنکته: نمونهٔ درس «Variable Declaration» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از متغیرهای سراسری زیاد پرهیز کنید و مقدارهای ثابت پیکربندی را به‌صورت constant نگه دارید.",
        "php");

    add(83,
        "Variable Initialization",
        "این درس به موضوع «Variable Initialization» در بخش متغیرها و ثابت‌ها می‌پردازد. تعریف و مقداردهی متغیر، نام‌گذاری، بازمقداردهی، درون‌یابی در رشته‌ها، دامنه، متغیرهای ایستا و سراسری، constantها و define و const را یاد می‌گیرید.",
        ["Variable Initialization: نام متغیر را با پیشوند $ و قواعد معتبر انتخاب کنید.", "Variable Initialization: برای مقدارهای ثابت از const یا define و برای متغیرهای محلی از دامنهٔ مناسب استفاده کنید.", "تمرین کاربردی: چند متغیر و ثابت تعریف کنید و تفاوت دامنهٔ محلی، سراسری و ایستا را نشان دهید."],
        "<?php\n// PHP lesson 83: Variable Initialization\n$count = 0;\n$name = 'Sara';\necho \"$name: $count\" . PHP_EOL;",
        "خروجی نمونه:\nSara: 0\nنکته: نمونهٔ درس «Variable Initialization» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از متغیرهای سراسری زیاد پرهیز کنید و مقدارهای ثابت پیکربندی را به‌صورت constant نگه دارید.",
        "php");

    add(84,
        "Variable Assignment",
        "این درس به موضوع «Variable Assignment» در بخش متغیرها و ثابت‌ها می‌پردازد. تعریف و مقداردهی متغیر، نام‌گذاری، بازمقداردهی، درون‌یابی در رشته‌ها، دامنه، متغیرهای ایستا و سراسری، constantها و define و const را یاد می‌گیرید.",
        ["Variable Assignment: نام متغیر را با پیشوند $ و قواعد معتبر انتخاب کنید.", "Variable Assignment: برای مقدارهای ثابت از const یا define و برای متغیرهای محلی از دامنهٔ مناسب استفاده کنید.", "تمرین کاربردی: چند متغیر و ثابت تعریف کنید و تفاوت دامنهٔ محلی، سراسری و ایستا را نشان دهید."],
        "<?php\n// PHP lesson 84: Variable Assignment\n$score = 10;\necho $score . PHP_EOL;",
        "خروجی نمونه:\n10\nنکته: نمونهٔ درس «Variable Assignment» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از متغیرهای سراسری زیاد پرهیز کنید و مقدارهای ثابت پیکربندی را به‌صورت constant نگه دارید.",
        "php");

    add(85,
        "Variable Reassignment",
        "این درس به موضوع «Variable Reassignment» در بخش متغیرها و ثابت‌ها می‌پردازد. تعریف و مقداردهی متغیر، نام‌گذاری، بازمقداردهی، درون‌یابی در رشته‌ها، دامنه، متغیرهای ایستا و سراسری، constantها و define و const را یاد می‌گیرید.",
        ["Variable Reassignment: نام متغیر را با پیشوند $ و قواعد معتبر انتخاب کنید.", "Variable Reassignment: برای مقدارهای ثابت از const یا define و برای متغیرهای محلی از دامنهٔ مناسب استفاده کنید.", "تمرین کاربردی: چند متغیر و ثابت تعریف کنید و تفاوت دامنهٔ محلی، سراسری و ایستا را نشان دهید."],
        "<?php\n// PHP lesson 85: Variable Reassignment\n$score = 10;\n$score = 20;\necho $score . PHP_EOL;",
        "خروجی نمونه:\n20\nنکته: نمونهٔ درس «Variable Reassignment» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از متغیرهای سراسری زیاد پرهیز کنید و مقدارهای ثابت پیکربندی را به‌صورت constant نگه دارید.",
        "php");

    add(86,
        "PHP Variable Naming Rules",
        "این درس به موضوع «PHP Variable Naming Rules» در بخش متغیرها و ثابت‌ها می‌پردازد. تعریف و مقداردهی متغیر، نام‌گذاری، بازمقداردهی، درون‌یابی در رشته‌ها، دامنه، متغیرهای ایستا و سراسری، constantها و define و const را یاد می‌گیرید.",
        ["PHP Variable Naming Rules: نام متغیر را با پیشوند $ و قواعد معتبر انتخاب کنید.", "PHP Variable Naming Rules: برای مقدارهای ثابت از const یا define و برای متغیرهای محلی از دامنهٔ مناسب استفاده کنید.", "تمرین کاربردی: چند متغیر و ثابت تعریف کنید و تفاوت دامنهٔ محلی، سراسری و ایستا را نشان دهید."],
        "<?php\n// PHP lesson 86: PHP Variable Naming Rules\n$valid_name = 'ok';\n$_count = 2;\necho $valid_name . ' ' . $_count;",
        "خروجی نمونه:\nok 2\nنکته: نمونهٔ درس «PHP Variable Naming Rules» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از متغیرهای سراسری زیاد پرهیز کنید و مقدارهای ثابت پیکربندی را به‌صورت constant نگه دارید.",
        "php");

    add(87,
        "Variables and Data Types",
        "این درس به موضوع «Variables and Data Types» در بخش متغیرها و ثابت‌ها می‌پردازد. تعریف و مقداردهی متغیر، نام‌گذاری، بازمقداردهی، درون‌یابی در رشته‌ها، دامنه، متغیرهای ایستا و سراسری، constantها و define و const را یاد می‌گیرید.",
        ["Variables and Data Types: نام متغیر را با پیشوند $ و قواعد معتبر انتخاب کنید.", "Variables and Data Types: برای مقدارهای ثابت از const یا define و برای متغیرهای محلی از دامنهٔ مناسب استفاده کنید.", "تمرین کاربردی: چند متغیر و ثابت تعریف کنید و تفاوت دامنهٔ محلی، سراسری و ایستا را نشان دهید."],
        "<?php\n// PHP lesson 87: Variables and Data Types\n$price = 19.5;\n$quantity = 2;\n$total = $price * $quantity;\necho gettype($total) . ': ' . $total;",
        "خروجی نمونه:\ndouble: 39\nنکته: نمونهٔ درس «Variables and Data Types» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از متغیرهای سراسری زیاد پرهیز کنید و مقدارهای ثابت پیکربندی را به‌صورت constant نگه دارید.",
        "php");

    add(88,
        "Variables in Strings",
        "این درس به موضوع «Variables in Strings» در بخش متغیرها و ثابت‌ها می‌پردازد. تعریف و مقداردهی متغیر، نام‌گذاری، بازمقداردهی، درون‌یابی در رشته‌ها، دامنه، متغیرهای ایستا و سراسری، constantها و define و const را یاد می‌گیرید.",
        ["Variables in Strings: نام متغیر را با پیشوند $ و قواعد معتبر انتخاب کنید.", "Variables in Strings: برای مقدارهای ثابت از const یا define و برای متغیرهای محلی از دامنهٔ مناسب استفاده کنید.", "تمرین کاربردی: چند متغیر و ثابت تعریف کنید و تفاوت دامنهٔ محلی، سراسری و ایستا را نشان دهید."],
        "<?php\n// PHP lesson 88: Variables in Strings\n$name = 'Sara';\necho \"Hello $name\";",
        "خروجی نمونه:\nHello Sara\nنکته: نمونهٔ درس «Variables in Strings» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از متغیرهای سراسری زیاد پرهیز کنید و مقدارهای ثابت پیکربندی را به‌صورت constant نگه دارید.",
        "php");

    add(89,
        "Variable Interpolation",
        "این درس به موضوع «Variable Interpolation» در بخش متغیرها و ثابت‌ها می‌پردازد. تعریف و مقداردهی متغیر، نام‌گذاری، بازمقداردهی، درون‌یابی در رشته‌ها، دامنه، متغیرهای ایستا و سراسری، constantها و define و const را یاد می‌گیرید.",
        ["Variable Interpolation: نام متغیر را با پیشوند $ و قواعد معتبر انتخاب کنید.", "Variable Interpolation: برای مقدارهای ثابت از const یا define و برای متغیرهای محلی از دامنهٔ مناسب استفاده کنید.", "تمرین کاربردی: چند متغیر و ثابت تعریف کنید و تفاوت دامنهٔ محلی، سراسری و ایستا را نشان دهید."],
        "<?php\n// PHP lesson 89: Variable Interpolation\n$item = 'book';\n$count = 3;\necho \"There are $count {$item}s\";",
        "خروجی نمونه:\nThere are 3 books\nنکته: نمونهٔ درس «Variable Interpolation» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از متغیرهای سراسری زیاد پرهیز کنید و مقدارهای ثابت پیکربندی را به‌صورت constant نگه دارید.",
        "php");

    add(90,
        "Multiple Variable Assignments",
        "این درس به موضوع «Multiple Variable Assignments» در بخش متغیرها و ثابت‌ها می‌پردازد. تعریف و مقداردهی متغیر، نام‌گذاری، بازمقداردهی، درون‌یابی در رشته‌ها، دامنه، متغیرهای ایستا و سراسری، constantها و define و const را یاد می‌گیرید.",
        ["Multiple Variable Assignments: نام متغیر را با پیشوند $ و قواعد معتبر انتخاب کنید.", "Multiple Variable Assignments: برای مقدارهای ثابت از const یا define و برای متغیرهای محلی از دامنهٔ مناسب استفاده کنید.", "تمرین کاربردی: چند متغیر و ثابت تعریف کنید و تفاوت دامنهٔ محلی، سراسری و ایستا را نشان دهید."],
        "<?php\n// PHP lesson 90: Multiple Variable Assignments\n$score = 10;\necho $score . PHP_EOL;",
        "خروجی نمونه:\n10\nنکته: نمونهٔ درس «Multiple Variable Assignments» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از متغیرهای سراسری زیاد پرهیز کنید و مقدارهای ثابت پیکربندی را به‌صورت constant نگه دارید.",
        "php");

    add(91,
        "Local Variables",
        "این درس به موضوع «Local Variables» در بخش متغیرها و ثابت‌ها می‌پردازد. تعریف و مقداردهی متغیر، نام‌گذاری، بازمقداردهی، درون‌یابی در رشته‌ها، دامنه، متغیرهای ایستا و سراسری، constantها و define و const را یاد می‌گیرید.",
        ["Local Variables: نام متغیر را با پیشوند $ و قواعد معتبر انتخاب کنید.", "Local Variables: برای مقدارهای ثابت از const یا define و برای متغیرهای محلی از دامنهٔ مناسب استفاده کنید.", "تمرین کاربردی: چند متغیر و ثابت تعریف کنید و تفاوت دامنهٔ محلی، سراسری و ایستا را نشان دهید."],
        "<?php\n// PHP lesson 91: Local Variables\nfunction showLocal(): void {\n    $message = 'local';\n    echo $message;\n}\nshowLocal();",
        "خروجی نمونه:\nlocal\nنکته: نمونهٔ درس «Local Variables» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از متغیرهای سراسری زیاد پرهیز کنید و مقدارهای ثابت پیکربندی را به‌صورت constant نگه دارید.",
        "php");

    add(92,
        "Global Variables",
        "این درس به موضوع «Global Variables» در بخش متغیرها و ثابت‌ها می‌پردازد. تعریف و مقداردهی متغیر، نام‌گذاری، بازمقداردهی، درون‌یابی در رشته‌ها، دامنه، متغیرهای ایستا و سراسری، constantها و define و const را یاد می‌گیرید.",
        ["Global Variables: نام متغیر را با پیشوند $ و قواعد معتبر انتخاب کنید.", "Global Variables: برای مقدارهای ثابت از const یا define و برای متغیرهای محلی از دامنهٔ مناسب استفاده کنید.", "تمرین کاربردی: چند متغیر و ثابت تعریف کنید و تفاوت دامنهٔ محلی، سراسری و ایستا را نشان دهید."],
        "<?php\n// PHP lesson 92: Global Variables\n$site = 'LearnProgramming';\nfunction showSite(): void {\n    global $site;\n    echo $site;\n}\nshowSite();",
        "خروجی نمونه:\nLearnProgramming\nنکته: نمونهٔ درس «Global Variables» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از متغیرهای سراسری زیاد پرهیز کنید و مقدارهای ثابت پیکربندی را به‌صورت constant نگه دارید.",
        "php");

    add(93,
        "Static Variables",
        "این درس به موضوع «Static Variables» در بخش متغیرها و ثابت‌ها می‌پردازد. تعریف و مقداردهی متغیر، نام‌گذاری، بازمقداردهی، درون‌یابی در رشته‌ها، دامنه، متغیرهای ایستا و سراسری، constantها و define و const را یاد می‌گیرید.",
        ["Static Variables: نام متغیر را با پیشوند $ و قواعد معتبر انتخاب کنید.", "Static Variables: برای مقدارهای ثابت از const یا define و برای متغیرهای محلی از دامنهٔ مناسب استفاده کنید.", "تمرین کاربردی: چند متغیر و ثابت تعریف کنید و تفاوت دامنهٔ محلی، سراسری و ایستا را نشان دهید."],
        "<?php\n// PHP lesson 93: Static Variables\nfunction counter(): int {\n    static $count = 0;\n    return ++$count;\n}\necho counter() . ',' . counter();",
        "خروجی نمونه:\n1,2\nنکته: نمونهٔ درس «Static Variables» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از متغیرهای سراسری زیاد پرهیز کنید و مقدارهای ثابت پیکربندی را به‌صورت constant نگه دارید.",
        "php");

    add(94,
        "Global Keyword",
        "این درس به موضوع «Global Keyword» در بخش متغیرها و ثابت‌ها می‌پردازد. تعریف و مقداردهی متغیر، نام‌گذاری، بازمقداردهی، درون‌یابی در رشته‌ها، دامنه، متغیرهای ایستا و سراسری، constantها و define و const را یاد می‌گیرید.",
        ["Global Keyword: نام متغیر را با پیشوند $ و قواعد معتبر انتخاب کنید.", "Global Keyword: برای مقدارهای ثابت از const یا define و برای متغیرهای محلی از دامنهٔ مناسب استفاده کنید.", "تمرین کاربردی: چند متغیر و ثابت تعریف کنید و تفاوت دامنهٔ محلی، سراسری و ایستا را نشان دهید."],
        "<?php\n// PHP lesson 94: Global Keyword\n$language = 'PHP';\nfunction getLanguage(): string {\n    global $language;\n    return $language;\n}\necho getLanguage();",
        "خروجی نمونه:\nPHP\nنکته: نمونهٔ درس «Global Keyword» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از متغیرهای سراسری زیاد پرهیز کنید و مقدارهای ثابت پیکربندی را به‌صورت constant نگه دارید.",
        "php");

    add(95,
        "Static Keyword",
        "این درس به موضوع «Static Keyword» در بخش متغیرها و ثابت‌ها می‌پردازد. تعریف و مقداردهی متغیر، نام‌گذاری، بازمقداردهی، درون‌یابی در رشته‌ها، دامنه، متغیرهای ایستا و سراسری، constantها و define و const را یاد می‌گیرید.",
        ["Static Keyword: نام متغیر را با پیشوند $ و قواعد معتبر انتخاب کنید.", "Static Keyword: برای مقدارهای ثابت از const یا define و برای متغیرهای محلی از دامنهٔ مناسب استفاده کنید.", "تمرین کاربردی: چند متغیر و ثابت تعریف کنید و تفاوت دامنهٔ محلی، سراسری و ایستا را نشان دهید."],
        "<?php\n// PHP lesson 95: Static Keyword\nfunction nextId(): int {\n    static $id = 0;\n    return ++$id;\n}\necho nextId() . ',' . nextId() . ',' . nextId();",
        "خروجی نمونه:\n1,2,3\nنکته: نمونهٔ درس «Static Keyword» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از متغیرهای سراسری زیاد پرهیز کنید و مقدارهای ثابت پیکربندی را به‌صورت constant نگه دارید.",
        "php");

    add(96,
        "Variable Scope",
        "این درس به موضوع «Variable Scope» در بخش متغیرها و ثابت‌ها می‌پردازد. تعریف و مقداردهی متغیر، نام‌گذاری، بازمقداردهی، درون‌یابی در رشته‌ها، دامنه، متغیرهای ایستا و سراسری، constantها و define و const را یاد می‌گیرید.",
        ["Variable Scope: نام متغیر را با پیشوند $ و قواعد معتبر انتخاب کنید.", "Variable Scope: برای مقدارهای ثابت از const یا define و برای متغیرهای محلی از دامنهٔ مناسب استفاده کنید.", "تمرین کاربردی: چند متغیر و ثابت تعریف کنید و تفاوت دامنهٔ محلی، سراسری و ایستا را نشان دهید."],
        "<?php\n// PHP lesson 96: Variable Scope\n$x = 'global';\nfunction scopeDemo(): void {\n    $x = 'local';\n    echo $x;\n}\nscopeDemo();\necho ' / ' . $x;",
        "خروجی نمونه:\nlocal / global\nنکته: نمونهٔ درس «Variable Scope» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از متغیرهای سراسری زیاد پرهیز کنید و مقدارهای ثابت پیکربندی را به‌صورت constant نگه دارید.",
        "php");

    add(97,
        "Variable Variables",
        "این درس به موضوع «Variable Variables» در بخش متغیرها و ثابت‌ها می‌پردازد. تعریف و مقداردهی متغیر، نام‌گذاری، بازمقداردهی، درون‌یابی در رشته‌ها، دامنه، متغیرهای ایستا و سراسری، constantها و define و const را یاد می‌گیرید.",
        ["Variable Variables: نام متغیر را با پیشوند $ و قواعد معتبر انتخاب کنید.", "Variable Variables: برای مقدارهای ثابت از const یا define و برای متغیرهای محلی از دامنهٔ مناسب استفاده کنید.", "تمرین کاربردی: چند متغیر و ثابت تعریف کنید و تفاوت دامنهٔ محلی، سراسری و ایستا را نشان دهید."],
        "<?php\n// PHP lesson 97: Variable Variables\n$name = 'language';\n$language = 'PHP';\necho $$name;",
        "خروجی نمونه:\nPHP\nنکته: نمونهٔ درس «Variable Variables» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از متغیرهای سراسری زیاد پرهیز کنید و مقدارهای ثابت پیکربندی را به‌صورت constant نگه دارید.",
        "php");

    add(98,
        "PHP Constants",
        "این درس به موضوع «PHP Constants» در بخش متغیرها و ثابت‌ها می‌پردازد. تعریف و مقداردهی متغیر، نام‌گذاری، بازمقداردهی، درون‌یابی در رشته‌ها، دامنه، متغیرهای ایستا و سراسری، constantها و define و const را یاد می‌گیرید.",
        ["PHP Constants: نام متغیر را با پیشوند $ و قواعد معتبر انتخاب کنید.", "PHP Constants: برای مقدارهای ثابت از const یا define و برای متغیرهای محلی از دامنهٔ مناسب استفاده کنید.", "تمرین کاربردی: چند متغیر و ثابت تعریف کنید و تفاوت دامنهٔ محلی، سراسری و ایستا را نشان دهید."],
        "<?php\n// PHP lesson 98: PHP Constants\ndefine(\"SITE_NAME\", \"LearnProgramming\");\nconst MAX_USERS = 100;\nconst COLORS = [\"red\", \"green\", \"blue\"];\n\necho \"Site: \" . SITE_NAME . \"\\n\";\necho \"Max users: \" . MAX_USERS . \"\\n\";\necho \"Color: \" . COLORS[1] . \"\\n\";\necho \"Defined: \" . (defined(\"SITE_NAME\") ? \"yes\" : \"no\") . \"\\n\";\necho \"Via constant(): \" . constant(\"MAX_USERS\") . \"\\n\";\necho \"Case-sensitive: \" . (defined(\"site_name\") ? \"yes\" : \"no\") . \"\\n\";\n?>",
        "Site: LearnProgramming\nMax users: 100\nColor: green\nDefined: yes\nVia constant(): 100\nCase-sensitive: no\nنکته: نمونهٔ درس «PHP Constants» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از متغیرهای سراسری زیاد پرهیز کنید و مقدارهای ثابت پیکربندی را به‌صورت constant نگه دارید.",
        "php");

    add(99,
        "define() Function",
        "این درس به موضوع «define() Function» در بخش متغیرها و ثابت‌ها می‌پردازد. تعریف و مقداردهی متغیر، نام‌گذاری، بازمقداردهی، درون‌یابی در رشته‌ها، دامنه، متغیرهای ایستا و سراسری، constantها و define و const را یاد می‌گیرید.",
        ["define() Function: نام متغیر را با پیشوند $ و قواعد معتبر انتخاب کنید.", "define() Function: برای مقدارهای ثابت از const یا define و برای متغیرهای محلی از دامنهٔ مناسب استفاده کنید.", "تمرین کاربردی: چند متغیر و ثابت تعریف کنید و تفاوت دامنهٔ محلی، سراسری و ایستا را نشان دهید."],
        "<?php\n// PHP lesson 99: define() Function\ndefine('APP_NAME', 'LearnProgramming');\necho APP_NAME;",
        "خروجی نمونه:\nLearnProgramming\nنکته: نمونهٔ درس «define() Function» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از متغیرهای سراسری زیاد پرهیز کنید و مقدارهای ثابت پیکربندی را به‌صورت constant نگه دارید.",
        "php");

    add(100,
        "const Keyword",
        "این درس به موضوع «const Keyword» در بخش متغیرها و ثابت‌ها می‌پردازد. تعریف و مقداردهی متغیر، نام‌گذاری، بازمقداردهی، درون‌یابی در رشته‌ها، دامنه، متغیرهای ایستا و سراسری، constantها و define و const را یاد می‌گیرید.",
        ["const Keyword: نام متغیر را با پیشوند $ و قواعد معتبر انتخاب کنید.", "const Keyword: برای مقدارهای ثابت از const یا define و برای متغیرهای محلی از دامنهٔ مناسب استفاده کنید.", "تمرین کاربردی: چند متغیر و ثابت تعریف کنید و تفاوت دامنهٔ محلی، سراسری و ایستا را نشان دهید."],
        "<?php\n// PHP lesson 100: const Keyword\nconst VERSION = '8.5';\necho 'PHP ' . VERSION;",
        "خروجی نمونه:\nPHP 8.5\nنکته: نمونهٔ درس «const Keyword» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از متغیرهای سراسری زیاد پرهیز کنید و مقدارهای ثابت پیکربندی را به‌صورت constant نگه دارید.",
        "php");

})();
