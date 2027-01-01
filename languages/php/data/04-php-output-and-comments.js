(function () {
    const add = phpGroup("04. PHP Output and Comments");

    add(61,
        "PHP Output",
        "این درس به موضوع «PHP Output» در بخش خروجی و کامنت‌ها می‌پردازد. چاپ خروجی با echo و print، قالب‌بندی با printf و sprintf، بررسی متغیرها با print_r و var_dump و var_export و انواع کامنت و PHPDoc را تمرین می‌کنید.",
        ["PHP Output: ابزار خروجی مناسب نوع داده و هدف نمایش را انتخاب کنید.", "PHP Output: برای دیباگ از var_dump و برای مستندسازی از PHPDoc استفاده کنید.", "تمرین کاربردی: یک آرایه را با سه روش چاپ کنید و خروجی هر روش را مقایسه نمایید."],
        "<?php\n// PHP lesson 61: PHP Output\necho 'Output', ' ', 'works';",
        "خروجی نمونه:\nOutput works\nنکته: نمونهٔ درس «PHP Output» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "در کدهای واقعی خروجی کاربر را با htmlspecialchars محافظت کنید و اطلاعات حساس را چاپ نکنید.",
        "php");

    add(62,
        "echo Statement",
        "این درس به موضوع «echo Statement» در بخش خروجی و کامنت‌ها می‌پردازد. چاپ خروجی با echo و print، قالب‌بندی با printf و sprintf، بررسی متغیرها با print_r و var_dump و var_export و انواع کامنت و PHPDoc را تمرین می‌کنید.",
        ["echo Statement: ابزار خروجی مناسب نوع داده و هدف نمایش را انتخاب کنید.", "echo Statement: برای دیباگ از var_dump و برای مستندسازی از PHPDoc استفاده کنید.", "تمرین کاربردی: یک آرایه را با سه روش چاپ کنید و خروجی هر روش را مقایسه نمایید."],
        "<?php\n// PHP lesson 62: echo Statement\necho 'Hello';",
        "خروجی نمونه:\nHello\nنکته: نمونهٔ درس «echo Statement» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "در کدهای واقعی خروجی کاربر را با htmlspecialchars محافظت کنید و اطلاعات حساس را چاپ نکنید.",
        "php");

    add(63,
        "print Statement",
        "این درس به موضوع «print Statement» در بخش خروجی و کامنت‌ها می‌پردازد. چاپ خروجی با echo و print، قالب‌بندی با printf و sprintf، بررسی متغیرها با print_r و var_dump و var_export و انواع کامنت و PHPDoc را تمرین می‌کنید.",
        ["print Statement: ابزار خروجی مناسب نوع داده و هدف نمایش را انتخاب کنید.", "print Statement: برای دیباگ از var_dump و برای مستندسازی از PHPDoc استفاده کنید.", "تمرین کاربردی: یک آرایه را با سه روش چاپ کنید و خروجی هر روش را مقایسه نمایید."],
        "<?php\n// PHP lesson 63: print Statement\nprint 'Hello from print';",
        "خروجی نمونه:\nHello from print\nنکته: نمونهٔ درس «print Statement» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "در کدهای واقعی خروجی کاربر را با htmlspecialchars محافظت کنید و اطلاعات حساس را چاپ نکنید.",
        "php");

    add(64,
        "echo vs print",
        "این درس به موضوع «echo vs print» در بخش خروجی و کامنت‌ها می‌پردازد. چاپ خروجی با echo و print، قالب‌بندی با printf و sprintf، بررسی متغیرها با print_r و var_dump و var_export و انواع کامنت و PHPDoc را تمرین می‌کنید.",
        ["echo vs print: ابزار خروجی مناسب نوع داده و هدف نمایش را انتخاب کنید.", "echo vs print: برای دیباگ از var_dump و برای مستندسازی از PHPDoc استفاده کنید.", "تمرین کاربردی: یک آرایه را با سه روش چاپ کنید و خروجی هر روش را مقایسه نمایید."],
        "<?php\n// PHP lesson 64: echo vs print\necho 'echo returns nothing', PHP_EOL;\n$result = print 'print returns 1';\necho PHP_EOL . 'print result: ' . $result;",
        "خروجی نمونه:\necho returns nothing\nprint returns 1\nprint result: 1\nنکته: نمونهٔ درس «echo vs print» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "در کدهای واقعی خروجی کاربر را با htmlspecialchars محافظت کنید و اطلاعات حساس را چاپ نکنید.",
        "php");

    add(65,
        "Outputting Variables",
        "این درس به موضوع «Outputting Variables» در بخش خروجی و کامنت‌ها می‌پردازد. چاپ خروجی با echo و print، قالب‌بندی با printf و sprintf، بررسی متغیرها با print_r و var_dump و var_export و انواع کامنت و PHPDoc را تمرین می‌کنید.",
        ["Outputting Variables: ابزار خروجی مناسب نوع داده و هدف نمایش را انتخاب کنید.", "Outputting Variables: برای دیباگ از var_dump و برای مستندسازی از PHPDoc استفاده کنید.", "تمرین کاربردی: یک آرایه را با سه روش چاپ کنید و خروجی هر روش را مقایسه نمایید."],
        "<?php\n// PHP lesson 65: Outputting Variables\n$name = 'Sara';\n$age = 25;\necho \"Name: $name, Age: $age\" . PHP_EOL;",
        "خروجی نمونه:\nName: Sara, Age: 25\nنکته: نمونهٔ درس «Outputting Variables» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "در کدهای واقعی خروجی کاربر را با htmlspecialchars محافظت کنید و اطلاعات حساس را چاپ نکنید.",
        "php");

    add(66,
        "Outputting Expressions",
        "این درس به موضوع «Outputting Expressions» در بخش خروجی و کامنت‌ها می‌پردازد. چاپ خروجی با echo و print، قالب‌بندی با printf و sprintf، بررسی متغیرها با print_r و var_dump و var_export و انواع کامنت و PHPDoc را تمرین می‌کنید.",
        ["Outputting Expressions: ابزار خروجی مناسب نوع داده و هدف نمایش را انتخاب کنید.", "Outputting Expressions: برای دیباگ از var_dump و برای مستندسازی از PHPDoc استفاده کنید.", "تمرین کاربردی: یک آرایه را با سه روش چاپ کنید و خروجی هر روش را مقایسه نمایید."],
        "<?php\n// PHP lesson 66: Outputting Expressions\n$a = 7;\n$b = 3;\necho 'Sum: ' . ($a + $b) . PHP_EOL;",
        "خروجی نمونه:\nSum: 10\nنکته: نمونهٔ درس «Outputting Expressions» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "در کدهای واقعی خروجی کاربر را با htmlspecialchars محافظت کنید و اطلاعات حساس را چاپ نکنید.",
        "php");

    add(67,
        "Outputting HTML",
        "این درس به موضوع «Outputting HTML» در بخش خروجی و کامنت‌ها می‌پردازد. چاپ خروجی با echo و print، قالب‌بندی با printf و sprintf، بررسی متغیرها با print_r و var_dump و var_export و انواع کامنت و PHPDoc را تمرین می‌کنید.",
        ["Outputting HTML: ابزار خروجی مناسب نوع داده و هدف نمایش را انتخاب کنید.", "Outputting HTML: برای دیباگ از var_dump و برای مستندسازی از PHPDoc استفاده کنید.", "تمرین کاربردی: یک آرایه را با سه روش چاپ کنید و خروجی هر روش را مقایسه نمایید."],
        "<?php\n// PHP lesson 67: Outputting HTML\n$name = 'PHP';\necho \"<strong>Hello $name</strong>\";",
        "خروجی نمونه:\n<strong>Hello PHP</strong>\nنکته: نمونهٔ درس «Outputting HTML» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "در کدهای واقعی خروجی کاربر را با htmlspecialchars محافظت کنید و اطلاعات حساس را چاپ نکنید.",
        "php");

    add(68,
        "Outputting Multiple Values",
        "این درس به موضوع «Outputting Multiple Values» در بخش خروجی و کامنت‌ها می‌پردازد. چاپ خروجی با echo و print، قالب‌بندی با printf و sprintf، بررسی متغیرها با print_r و var_dump و var_export و انواع کامنت و PHPDoc را تمرین می‌کنید.",
        ["Outputting Multiple Values: ابزار خروجی مناسب نوع داده و هدف نمایش را انتخاب کنید.", "Outputting Multiple Values: برای دیباگ از var_dump و برای مستندسازی از PHPDoc استفاده کنید.", "تمرین کاربردی: یک آرایه را با سه روش چاپ کنید و خروجی هر روش را مقایسه نمایید."],
        "<?php\n// PHP lesson 68: Outputting Multiple Values\necho 'a', '-', 'b', '-', 'c';",
        "خروجی نمونه:\na-b-c\nنکته: نمونهٔ درس «Outputting Multiple Values» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "در کدهای واقعی خروجی کاربر را با htmlspecialchars محافظت کنید و اطلاعات حساس را چاپ نکنید.",
        "php");

    add(69,
        "printf()",
        "این درس به موضوع «printf()» در بخش خروجی و کامنت‌ها می‌پردازد. چاپ خروجی با echo و print، قالب‌بندی با printf و sprintf، بررسی متغیرها با print_r و var_dump و var_export و انواع کامنت و PHPDoc را تمرین می‌کنید.",
        ["printf(): ابزار خروجی مناسب نوع داده و هدف نمایش را انتخاب کنید.", "printf(): برای دیباگ از var_dump و برای مستندسازی از PHPDoc استفاده کنید.", "تمرین کاربردی: یک آرایه را با سه روش چاپ کنید و خروجی هر روش را مقایسه نمایید."],
        "<?php\n// PHP lesson 69: printf()\nprintf('%s has %d lessons', 'PHP', 10);",
        "خروجی نمونه:\nPHP has 10 lessons\nنکته: نمونهٔ درس «printf()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "در کدهای واقعی خروجی کاربر را با htmlspecialchars محافظت کنید و اطلاعات حساس را چاپ نکنید.",
        "php");

    add(70,
        "sprintf()",
        "این درس به موضوع «sprintf()» در بخش خروجی و کامنت‌ها می‌پردازد. چاپ خروجی با echo و print، قالب‌بندی با printf و sprintf، بررسی متغیرها با print_r و var_dump و var_export و انواع کامنت و PHPDoc را تمرین می‌کنید.",
        ["sprintf(): ابزار خروجی مناسب نوع داده و هدف نمایش را انتخاب کنید.", "sprintf(): برای دیباگ از var_dump و برای مستندسازی از PHPDoc استفاده کنید.", "تمرین کاربردی: یک آرایه را با سه روش چاپ کنید و خروجی هر روش را مقایسه نمایید."],
        "<?php\n// PHP lesson 70: sprintf()\nprintf('%s has %d lessons', 'PHP', 10);",
        "خروجی نمونه:\nPHP has 10 lessons\nنکته: نمونهٔ درس «sprintf()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "در کدهای واقعی خروجی کاربر را با htmlspecialchars محافظت کنید و اطلاعات حساس را چاپ نکنید.",
        "php");

    add(71,
        "print_r()",
        "این درس به موضوع «print_r()» در بخش خروجی و کامنت‌ها می‌پردازد. چاپ خروجی با echo و print، قالب‌بندی با printf و sprintf، بررسی متغیرها با print_r و var_dump و var_export و انواع کامنت و PHPDoc را تمرین می‌کنید.",
        ["print_r(): ابزار خروجی مناسب نوع داده و هدف نمایش را انتخاب کنید.", "print_r(): برای دیباگ از var_dump و برای مستندسازی از PHPDoc استفاده کنید.", "تمرین کاربردی: یک آرایه را با سه روش چاپ کنید و خروجی هر روش را مقایسه نمایید."],
        "<?php\n// PHP lesson 71: print_r()\nprint_r(['name' => 'PHP', 'version' => 8]);",
        "خروجی نمونه:\nArray\n(\n    [name] => PHP\n    [version] => 8\n)\nنکته: نمونهٔ درس «print_r()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "در کدهای واقعی خروجی کاربر را با htmlspecialchars محافظت کنید و اطلاعات حساس را چاپ نکنید.",
        "php");

    add(72,
        "var_dump()",
        "این درس به موضوع «var_dump()» در بخش خروجی و کامنت‌ها می‌پردازد. چاپ خروجی با echo و print، قالب‌بندی با printf و sprintf، بررسی متغیرها با print_r و var_dump و var_export و انواع کامنت و PHPDoc را تمرین می‌کنید.",
        ["var_dump(): ابزار خروجی مناسب نوع داده و هدف نمایش را انتخاب کنید.", "var_dump(): برای دیباگ از var_dump و برای مستندسازی از PHPDoc استفاده کنید.", "تمرین کاربردی: یک آرایه را با سه روش چاپ کنید و خروجی هر روش را مقایسه نمایید."],
        "<?php\n// PHP lesson 72: var_dump()\nvar_dump(42, 'PHP');",
        "خروجی نمونه:\nint(42)\nstring(3) \"PHP\"\nنکته: نمونهٔ درس «var_dump()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "در کدهای واقعی خروجی کاربر را با htmlspecialchars محافظت کنید و اطلاعات حساس را چاپ نکنید.",
        "php");

    add(73,
        "var_export()",
        "این درس به موضوع «var_export()» در بخش خروجی و کامنت‌ها می‌پردازد. چاپ خروجی با echo و print، قالب‌بندی با printf و sprintf، بررسی متغیرها با print_r و var_dump و var_export و انواع کامنت و PHPDoc را تمرین می‌کنید.",
        ["var_export(): ابزار خروجی مناسب نوع داده و هدف نمایش را انتخاب کنید.", "var_export(): برای دیباگ از var_dump و برای مستندسازی از PHPDoc استفاده کنید.", "تمرین کاربردی: یک آرایه را با سه روش چاپ کنید و خروجی هر روش را مقایسه نمایید."],
        "<?php\n// PHP lesson 73: var_export()\necho var_export(['a' => 1, 'b' => true], true);",
        "خروجی نمونه:\narray (\n  'a' => 1,\n  'b' => true,\n)\nنکته: نمونهٔ درس «var_export()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "در کدهای واقعی خروجی کاربر را با htmlspecialchars محافظت کنید و اطلاعات حساس را چاپ نکنید.",
        "php");

    add(74,
        "PHP Comments",
        "این درس به موضوع «PHP Comments» در بخش خروجی و کامنت‌ها می‌پردازد. چاپ خروجی با echo و print، قالب‌بندی با printf و sprintf، بررسی متغیرها با print_r و var_dump و var_export و انواع کامنت و PHPDoc را تمرین می‌کنید.",
        ["PHP Comments: ابزار خروجی مناسب نوع داده و هدف نمایش را انتخاب کنید.", "PHP Comments: برای دیباگ از var_dump و برای مستندسازی از PHPDoc استفاده کنید.", "تمرین کاربردی: یک آرایه را با سه روش چاپ کنید و خروجی هر روش را مقایسه نمایید."],
        "<?php\n// PHP lesson 74: PHP Comments\n// Single-line comment\n# Shell-style single-line comment\n\n/*\n    Multi-line comment:\n    this text is ignored by PHP\n*/\n\n$price = 100; // inline comment\n\necho \"Price: $price\\n\";\necho \"Comments are not printed.\\n\";\n?>",
        "Price: 100\nComments are not printed.\nنکته: نمونهٔ درس «PHP Comments» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "در کدهای واقعی خروجی کاربر را با htmlspecialchars محافظت کنید و اطلاعات حساس را چاپ نکنید.",
        "php");

    add(75,
        "Single-Line Comments",
        "این درس به موضوع «Single-Line Comments» در بخش خروجی و کامنت‌ها می‌پردازد. چاپ خروجی با echo و print، قالب‌بندی با printf و sprintf، بررسی متغیرها با print_r و var_dump و var_export و انواع کامنت و PHPDoc را تمرین می‌کنید.",
        ["Single-Line Comments: ابزار خروجی مناسب نوع داده و هدف نمایش را انتخاب کنید.", "Single-Line Comments: برای دیباگ از var_dump و برای مستندسازی از PHPDoc استفاده کنید.", "تمرین کاربردی: یک آرایه را با سه روش چاپ کنید و خروجی هر روش را مقایسه نمایید."],
        "<?php\n// PHP lesson 75: Single-Line Comments\n// Single-line comment\n# Another single-line comment\necho 'Comments ignored';",
        "خروجی نمونه:\nComments ignored\nنکته: نمونهٔ درس «Single-Line Comments» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "در کدهای واقعی خروجی کاربر را با htmlspecialchars محافظت کنید و اطلاعات حساس را چاپ نکنید.",
        "php");

    add(76,
        "Multi-Line Comments",
        "این درس به موضوع «Multi-Line Comments» در بخش خروجی و کامنت‌ها می‌پردازد. چاپ خروجی با echo و print، قالب‌بندی با printf و sprintf، بررسی متغیرها با print_r و var_dump و var_export و انواع کامنت و PHPDoc را تمرین می‌کنید.",
        ["Multi-Line Comments: ابزار خروجی مناسب نوع داده و هدف نمایش را انتخاب کنید.", "Multi-Line Comments: برای دیباگ از var_dump و برای مستندسازی از PHPDoc استفاده کنید.", "تمرین کاربردی: یک آرایه را با سه روش چاپ کنید و خروجی هر روش را مقایسه نمایید."],
        "<?php\n// PHP lesson 76: Multi-Line Comments\n/*\n * Multi-line comment\n */\necho 'Block comment ignored';",
        "خروجی نمونه:\nBlock comment ignored\nنکته: نمونهٔ درس «Multi-Line Comments» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "در کدهای واقعی خروجی کاربر را با htmlspecialchars محافظت کنید و اطلاعات حساس را چاپ نکنید.",
        "php");

    add(77,
        "Shell-Style Comments",
        "این درس به موضوع «Shell-Style Comments» در بخش خروجی و کامنت‌ها می‌پردازد. چاپ خروجی با echo و print، قالب‌بندی با printf و sprintf، بررسی متغیرها با print_r و var_dump و var_export و انواع کامنت و PHPDoc را تمرین می‌کنید.",
        ["Shell-Style Comments: ابزار خروجی مناسب نوع داده و هدف نمایش را انتخاب کنید.", "Shell-Style Comments: برای دیباگ از var_dump و برای مستندسازی از PHPDoc استفاده کنید.", "تمرین کاربردی: یک آرایه را با سه روش چاپ کنید و خروجی هر روش را مقایسه نمایید."],
        "<?php\n// PHP lesson 77: Shell-Style Comments\n# Shell-style comment\necho 'Shell comment ignored';",
        "خروجی نمونه:\nShell comment ignored\nنکته: نمونهٔ درس «Shell-Style Comments» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "در کدهای واقعی خروجی کاربر را با htmlspecialchars محافظت کنید و اطلاعات حساس را چاپ نکنید.",
        "php");

    add(78,
        "PHP Documentation Comments",
        "این درس به موضوع «PHP Documentation Comments» در بخش خروجی و کامنت‌ها می‌پردازد. چاپ خروجی با echo و print، قالب‌بندی با printf و sprintf، بررسی متغیرها با print_r و var_dump و var_export و انواع کامنت و PHPDoc را تمرین می‌کنید.",
        ["PHP Documentation Comments: ابزار خروجی مناسب نوع داده و هدف نمایش را انتخاب کنید.", "PHP Documentation Comments: برای دیباگ از var_dump و برای مستندسازی از PHPDoc استفاده کنید.", "تمرین کاربردی: یک آرایه را با سه روش چاپ کنید و خروجی هر روش را مقایسه نمایید."],
        "<?php\n// PHP lesson 78: PHP Documentation Comments\n/**\n * Adds two numbers.\n */\nfunction addNumbers(int $a, int $b): int { return $a + $b; }\necho addNumbers(2, 3);",
        "خروجی نمونه:\n5\nنکته: نمونهٔ درس «PHP Documentation Comments» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "در کدهای واقعی خروجی کاربر را با htmlspecialchars محافظت کنید و اطلاعات حساس را چاپ نکنید.",
        "php");

    add(79,
        "PHPDoc",
        "این درس به موضوع «PHPDoc» در بخش خروجی و کامنت‌ها می‌پردازد. چاپ خروجی با echo و print، قالب‌بندی با printf و sprintf، بررسی متغیرها با print_r و var_dump و var_export و انواع کامنت و PHPDoc را تمرین می‌کنید.",
        ["PHPDoc: ابزار خروجی مناسب نوع داده و هدف نمایش را انتخاب کنید.", "PHPDoc: برای دیباگ از var_dump و برای مستندسازی از PHPDoc استفاده کنید.", "تمرین کاربردی: یک آرایه را با سه روش چاپ کنید و خروجی هر روش را مقایسه نمایید."],
        "<?php\n// PHP lesson 79: PHPDoc\n/**\n * @param string $name\n * @return string\n */\nfunction greet(string $name): string { return 'Hello ' . $name; }\necho greet('PHP');",
        "خروجی نمونه:\nHello PHP\nنکته: نمونهٔ درس «PHPDoc» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "در کدهای واقعی خروجی کاربر را با htmlspecialchars محافظت کنید و اطلاعات حساس را چاپ نکنید.",
        "php");

    add(80,
        "Code Documentation",
        "این درس به موضوع «Code Documentation» در بخش خروجی و کامنت‌ها می‌پردازد. چاپ خروجی با echo و print، قالب‌بندی با printf و sprintf، بررسی متغیرها با print_r و var_dump و var_export و انواع کامنت و PHPDoc را تمرین می‌کنید.",
        ["Code Documentation: ابزار خروجی مناسب نوع داده و هدف نمایش را انتخاب کنید.", "Code Documentation: برای دیباگ از var_dump و برای مستندسازی از PHPDoc استفاده کنید.", "تمرین کاربردی: یک آرایه را با سه روش چاپ کنید و خروجی هر روش را مقایسه نمایید."],
        "<?php\n// PHP lesson 80: Code Documentation\n// Bad: $a = 1;\n// Good: $totalLessons = 1470;\n$totalLessons = 1470;\necho $totalLessons . ' lessons documented' . PHP_EOL;",
        "خروجی نمونه:\n1470 lessons documented\nنکته: نمونهٔ درس «Code Documentation» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "در کدهای واقعی خروجی کاربر را با htmlspecialchars محافظت کنید و اطلاعات حساس را چاپ نکنید.",
        "php");

})();
