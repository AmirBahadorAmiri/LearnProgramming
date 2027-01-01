(function () {
    const add = phpGroup("17. PHP Advanced Functions and Closures");

    add(381,
        "Closures",
        "این درس به موضوع «Closures» در بخش توابع پیشرفته و Closureها می‌پردازد. Closure، use و capture، closure ایستا، arrow function، first-class callable، type callable، callbackها، توابع مرتبه‌بالا، ترکیب توابع، call_user_func، ReflectionFunction و attributeهای تابع را می‌آموزید.",
        ["Closures: نوع callable و دامنهٔ متغیرهای گرفته‌شده را مشخص کنید.", "Closures: در closure متغیرها با use کپی یا با & ارجاع می‌شوند و arrow function مقدارها را خودکار به ارث می‌برد.", "تمرین کاربردی: یک closure با use بسازید، آن را به تابع مرتبه‌بالا بدهید و با call_user_func اجرا کنید."],
        "<?php\n// PHP lesson 381: Closures\n$message = 'Hello';\n$greet = function (string $name) use ($message): string {\n    return \"$message $name\";\n};\necho $greet('Sara');",
        "خروجی نمونه:\nHello Sara\nنکته: نمونهٔ درس «Closures» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای callbackها امضای تابع و نوع بازگشتی را روشن نگه دارید و از captureهای غیرضروری پرهیز نمایید.",
        "php");

    add(382,
        "Closure Syntax",
        "این درس به موضوع «Closure Syntax» در بخش توابع پیشرفته و Closureها می‌پردازد. Closure، use و capture، closure ایستا، arrow function، first-class callable، type callable، callbackها، توابع مرتبه‌بالا، ترکیب توابع، call_user_func، ReflectionFunction و attributeهای تابع را می‌آموزید.",
        ["Closure Syntax: نوع callable و دامنهٔ متغیرهای گرفته‌شده را مشخص کنید.", "Closure Syntax: در closure متغیرها با use کپی یا با & ارجاع می‌شوند و arrow function مقدارها را خودکار به ارث می‌برد.", "تمرین کاربردی: یک closure با use بسازید، آن را به تابع مرتبه‌بالا بدهید و با call_user_func اجرا کنید."],
        "<?php\n// PHP lesson 382: Closure Syntax\n$multiply = function (int $a, int $b): int {\n    return $a * $b;\n};\necho $multiply(3, 4);",
        "خروجی نمونه:\n12\nنکته: نمونهٔ درس «Closure Syntax» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای callbackها امضای تابع و نوع بازگشتی را روشن نگه دارید و از captureهای غیرضروری پرهیز نمایید.",
        "php");

    add(383,
        "use Keyword",
        "این درس به موضوع «use Keyword» در بخش توابع پیشرفته و Closureها می‌پردازد. Closure، use و capture، closure ایستا، arrow function، first-class callable، type callable، callbackها، توابع مرتبه‌بالا، ترکیب توابع، call_user_func، ReflectionFunction و attributeهای تابع را می‌آموزید.",
        ["use Keyword: نوع callable و دامنهٔ متغیرهای گرفته‌شده را مشخص کنید.", "use Keyword: در closure متغیرها با use کپی یا با & ارجاع می‌شوند و arrow function مقدارها را خودکار به ارث می‌برد.", "تمرین کاربردی: یک closure با use بسازید، آن را به تابع مرتبه‌بالا بدهید و با call_user_func اجرا کنید."],
        "<?php\n// PHP lesson 383: use Keyword\n$prefix = 'PHP';\n$label = function (string $name) use ($prefix): string {\n    return \"$prefix: $name\";\n};\necho $label('8');",
        "خروجی نمونه:\nPHP: 8\nنکته: نمونهٔ درس «use Keyword» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای callbackها امضای تابع و نوع بازگشتی را روشن نگه دارید و از captureهای غیرضروری پرهیز نمایید.",
        "php");

    add(384,
        "Capturing Variables",
        "این درس به موضوع «Capturing Variables» در بخش توابع پیشرفته و Closureها می‌پردازد. Closure، use و capture، closure ایستا، arrow function، first-class callable، type callable، callbackها، توابع مرتبه‌بالا، ترکیب توابع، call_user_func، ReflectionFunction و attributeهای تابع را می‌آموزید.",
        ["Capturing Variables: نوع callable و دامنهٔ متغیرهای گرفته‌شده را مشخص کنید.", "Capturing Variables: در closure متغیرها با use کپی یا با & ارجاع می‌شوند و arrow function مقدارها را خودکار به ارث می‌برد.", "تمرین کاربردی: یک closure با use بسازید، آن را به تابع مرتبه‌بالا بدهید و با call_user_func اجرا کنید."],
        "<?php\n// PHP lesson 384: Capturing Variables\n$count = 0;\n$increment = function () use (&$count): int {\n    return ++$count;\n};\n$increment();\necho $increment();",
        "خروجی نمونه:\n2\nنکته: نمونهٔ درس «Capturing Variables» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای callbackها امضای تابع و نوع بازگشتی را روشن نگه دارید و از captureهای غیرضروری پرهیز نمایید.",
        "php");

    add(385,
        "Static Closures",
        "این درس به موضوع «Static Closures» در بخش توابع پیشرفته و Closureها می‌پردازد. Closure، use و capture، closure ایستا، arrow function، first-class callable، type callable، callbackها، توابع مرتبه‌بالا، ترکیب توابع، call_user_func، ReflectionFunction و attributeهای تابع را می‌آموزید.",
        ["Static Closures: نوع callable و دامنهٔ متغیرهای گرفته‌شده را مشخص کنید.", "Static Closures: در closure متغیرها با use کپی یا با & ارجاع می‌شوند و arrow function مقدارها را خودکار به ارث می‌برد.", "تمرین کاربردی: یک closure با use بسازید، آن را به تابع مرتبه‌بالا بدهید و با call_user_func اجرا کنید."],
        "<?php\n// PHP lesson 385: Static Closures\n$counter = static function (): int {\n    static $count = 0;\n    return ++$count;\n};\necho $counter() . ',' . $counter();",
        "خروجی نمونه:\n1,2\nنکته: نمونهٔ درس «Static Closures» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای callbackها امضای تابع و نوع بازگشتی را روشن نگه دارید و از captureهای غیرضروری پرهیز نمایید.",
        "php");

    add(386,
        "Arrow Functions",
        "این درس به موضوع «Arrow Functions» در بخش توابع پیشرفته و Closureها می‌پردازد. Closure، use و capture، closure ایستا، arrow function، first-class callable، type callable، callbackها، توابع مرتبه‌بالا، ترکیب توابع، call_user_func، ReflectionFunction و attributeهای تابع را می‌آموزید.",
        ["Arrow Functions: نوع callable و دامنهٔ متغیرهای گرفته‌شده را مشخص کنید.", "Arrow Functions: در closure متغیرها با use کپی یا با & ارجاع می‌شوند و arrow function مقدارها را خودکار به ارث می‌برد.", "تمرین کاربردی: یک closure با use بسازید، آن را به تابع مرتبه‌بالا بدهید و با call_user_func اجرا کنید."],
        "<?php\n// PHP lesson 386: Arrow Functions\n$numbers = [1, 2, 3];\n$doubled = array_map(fn($n) => $n * 2, $numbers);\necho implode(', ', $doubled);",
        "خروجی نمونه:\n2, 4, 6\nنکته: نمونهٔ درس «Arrow Functions» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای callbackها امضای تابع و نوع بازگشتی را روشن نگه دارید و از captureهای غیرضروری پرهیز نمایید.",
        "php");

    add(387,
        "Arrow Function Syntax",
        "این درس به موضوع «Arrow Function Syntax» در بخش توابع پیشرفته و Closureها می‌پردازد. Closure، use و capture، closure ایستا، arrow function، first-class callable، type callable، callbackها، توابع مرتبه‌بالا، ترکیب توابع، call_user_func، ReflectionFunction و attributeهای تابع را می‌آموزید.",
        ["Arrow Function Syntax: نوع callable و دامنهٔ متغیرهای گرفته‌شده را مشخص کنید.", "Arrow Function Syntax: در closure متغیرها با use کپی یا با & ارجاع می‌شوند و arrow function مقدارها را خودکار به ارث می‌برد.", "تمرین کاربردی: یک closure با use بسازید، آن را به تابع مرتبه‌بالا بدهید و با call_user_func اجرا کنید."],
        "<?php\n// PHP lesson 387: Arrow Function Syntax\n$square = fn(int $n): int => $n * $n;\necho $square(6);",
        "خروجی نمونه:\n36\nنکته: نمونهٔ درس «Arrow Function Syntax» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای callbackها امضای تابع و نوع بازگشتی را روشن نگه دارید و از captureهای غیرضروری پرهیز نمایید.",
        "php");

    add(388,
        "Arrow Function Variable Capture",
        "این درس به موضوع «Arrow Function Variable Capture» در بخش توابع پیشرفته و Closureها می‌پردازد. Closure، use و capture، closure ایستا، arrow function، first-class callable، type callable، callbackها، توابع مرتبه‌بالا، ترکیب توابع، call_user_func، ReflectionFunction و attributeهای تابع را می‌آموزید.",
        ["Arrow Function Variable Capture: نوع callable و دامنهٔ متغیرهای گرفته‌شده را مشخص کنید.", "Arrow Function Variable Capture: در closure متغیرها با use کپی یا با & ارجاع می‌شوند و arrow function مقدارها را خودکار به ارث می‌برد.", "تمرین کاربردی: یک closure با use بسازید، آن را به تابع مرتبه‌بالا بدهید و با call_user_func اجرا کنید."],
        "<?php\n// PHP lesson 388: Arrow Function Variable Capture\n$factor = 3;\n$multiply = fn(int $n): int => $n * $factor;\necho $multiply(5);",
        "خروجی نمونه:\n15\nنکته: نمونهٔ درس «Arrow Function Variable Capture» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای callbackها امضای تابع و نوع بازگشتی را روشن نگه دارید و از captureهای غیرضروری پرهیز نمایید.",
        "php");

    add(389,
        "First-Class Callable Syntax",
        "این درس به موضوع «First-Class Callable Syntax» در بخش توابع پیشرفته و Closureها می‌پردازد. Closure، use و capture، closure ایستا، arrow function، first-class callable، type callable، callbackها، توابع مرتبه‌بالا، ترکیب توابع، call_user_func، ReflectionFunction و attributeهای تابع را می‌آموزید.",
        ["First-Class Callable Syntax: نوع callable و دامنهٔ متغیرهای گرفته‌شده را مشخص کنید.", "First-Class Callable Syntax: در closure متغیرها با use کپی یا با & ارجاع می‌شوند و arrow function مقدارها را خودکار به ارث می‌برد.", "تمرین کاربردی: یک closure با use بسازید، آن را به تابع مرتبه‌بالا بدهید و با call_user_func اجرا کنید."],
        "<?php\n// PHP lesson 389: First-Class Callable Syntax\n$length = strlen(...);\necho $length('Hello');",
        "خروجی نمونه:\n5\nنکته: نمونهٔ درس «First-Class Callable Syntax» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای callbackها امضای تابع و نوع بازگشتی را روشن نگه دارید و از captureهای غیرضروری پرهیز نمایید.",
        "php");

    add(390,
        "Callable Type",
        "این درس به موضوع «Callable Type» در بخش توابع پیشرفته و Closureها می‌پردازد. Closure، use و capture، closure ایستا، arrow function، first-class callable، type callable، callbackها، توابع مرتبه‌بالا، ترکیب توابع، call_user_func، ReflectionFunction و attributeهای تابع را می‌آموزید.",
        ["Callable Type: نوع callable و دامنهٔ متغیرهای گرفته‌شده را مشخص کنید.", "Callable Type: در closure متغیرها با use کپی یا با & ارجاع می‌شوند و arrow function مقدارها را خودکار به ارث می‌برد.", "تمرین کاربردی: یک closure با use بسازید، آن را به تابع مرتبه‌بالا بدهید و با call_user_func اجرا کنید."],
        "<?php\n// PHP lesson 390: Callable Type\nfunction apply(callable $fn, int $value): int {\n    return $fn($value);\n}\necho apply(fn($x) => $x + 1, 41);",
        "خروجی نمونه:\n42\nنکته: نمونهٔ درس «Callable Type» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای callbackها امضای تابع و نوع بازگشتی را روشن نگه دارید و از captureهای غیرضروری پرهیز نمایید.",
        "php");

    add(391,
        "Callable Objects",
        "این درس به موضوع «Callable Objects» در بخش توابع پیشرفته و Closureها می‌پردازد. Closure، use و capture، closure ایستا، arrow function، first-class callable، type callable، callbackها، توابع مرتبه‌بالا، ترکیب توابع، call_user_func، ReflectionFunction و attributeهای تابع را می‌آموزید.",
        ["Callable Objects: نوع callable و دامنهٔ متغیرهای گرفته‌شده را مشخص کنید.", "Callable Objects: در closure متغیرها با use کپی یا با & ارجاع می‌شوند و arrow function مقدارها را خودکار به ارث می‌برد.", "تمرین کاربردی: یک closure با use بسازید، آن را به تابع مرتبه‌بالا بدهید و با call_user_func اجرا کنید."],
        "<?php\n// PHP lesson 391: Callable Objects\nclass Multiplier {\n    public function __construct(private int $factor) {}\n    public function __invoke(int $value): int {\n        return $value * $this->factor;\n    }\n}\n$timesThree = new Multiplier(3);\necho $timesThree(7);",
        "خروجی نمونه:\n21\nنکته: نمونهٔ درس «Callable Objects» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای callbackها امضای تابع و نوع بازگشتی را روشن نگه دارید و از captureهای غیرضروری پرهیز نمایید.",
        "php");

    add(392,
        "Callback Functions",
        "این درس به موضوع «Callback Functions» در بخش توابع پیشرفته و Closureها می‌پردازد. Closure، use و capture، closure ایستا، arrow function، first-class callable، type callable، callbackها، توابع مرتبه‌بالا، ترکیب توابع، call_user_func، ReflectionFunction و attributeهای تابع را می‌آموزید.",
        ["Callback Functions: نوع callable و دامنهٔ متغیرهای گرفته‌شده را مشخص کنید.", "Callback Functions: در closure متغیرها با use کپی یا با & ارجاع می‌شوند و arrow function مقدارها را خودکار به ارث می‌برد.", "تمرین کاربردی: یک closure با use بسازید، آن را به تابع مرتبه‌بالا بدهید و با call_user_func اجرا کنید."],
        "<?php\n// PHP lesson 392: Callback Functions\nfunction double($n)\n{\n    return $n * 2;\n}\n\n$numbers = [1, 2, 3, 4];\n$doubled = array_map(\"double\", $numbers);\necho \"Doubled: \" . implode(\", \", $doubled) . \"\\n\";\n\n$evens = array_filter($numbers, fn($n) => $n % 2 === 0);\necho \"Evens: \" . implode(\", \", $evens) . \"\\n\";\n\n$people = [\n    [\"name\" => \"Sara\", \"age\" => 28],\n    [\"name\" => \"Ali\", \"age\" => 22],\n    [\"name\" => \"Mina\", \"age\" => 31],\n];\nusort($people, fn($a, $b) => $a[\"age\"] <=> $b[\"age\"]);\necho \"Sorted: \" . implode(\", \", array_column($people, \"name\")) . \"\\n\";\n\n$multiplier = 3;\n$times = function ($n) use ($multiplier) {\n    return $n * $multiplier;\n};\necho \"Closure: \" . implode(\", \", array_map($times, [2, 4, 6])) . \"\\n\";\n\necho \"call_user_func: \" . call_user_func(\"double\", 5) . \"\\n\";\n\nclass Greeter\n{\n    public function greet($name)\n    {\n        return \"Hello, $name\";\n    }\n}\n\n$greeter = new Greeter();\necho \"Method callback: \" . call_user_func([$greeter, \"greet\"], \"Sara\") . \"\\n\";\necho \"Static: \" . implode(\", \", array_map(\"strtoupper\", [\"a\", \"b\"])) . \"\\n\";\necho \"Callable: \" . (is_callable(\"double\") ? \"yes\" : \"no\") . \"\\n\";\n?>",
        "Doubled: 2, 4, 6, 8\nEvens: 2, 4\nSorted: Ali, Sara, Mina\nClosure: 6, 12, 18\ncall_user_func: 10\nMethod callback: Hello, Sara\nStatic: A, B\nCallable: yes\nنکته: نمونهٔ درس «Callback Functions» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای callbackها امضای تابع و نوع بازگشتی را روشن نگه دارید و از captureهای غیرضروری پرهیز نمایید.",
        "php");

    add(393,
        "Callback Parameters",
        "این درس به موضوع «Callback Parameters» در بخش توابع پیشرفته و Closureها می‌پردازد. Closure، use و capture، closure ایستا، arrow function، first-class callable، type callable، callbackها، توابع مرتبه‌بالا، ترکیب توابع، call_user_func، ReflectionFunction و attributeهای تابع را می‌آموزید.",
        ["Callback Parameters: نوع callable و دامنهٔ متغیرهای گرفته‌شده را مشخص کنید.", "Callback Parameters: در closure متغیرها با use کپی یا با & ارجاع می‌شوند و arrow function مقدارها را خودکار به ارث می‌برد.", "تمرین کاربردی: یک closure با use بسازید، آن را به تابع مرتبه‌بالا بدهید و با call_user_func اجرا کنید."],
        "<?php\n// PHP lesson 393: Callback Parameters\nfunction transform(array $items, callable $callback): array {\n    return array_map($callback, $items);\n}\necho implode(', ', transform([1, 2, 3], fn($n) => $n + 10));",
        "خروجی نمونه:\n11, 12, 13\nنکته: نمونهٔ درس «Callback Parameters» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای callbackها امضای تابع و نوع بازگشتی را روشن نگه دارید و از captureهای غیرضروری پرهیز نمایید.",
        "php");

    add(394,
        "Higher-Order Functions",
        "این درس به موضوع «Higher-Order Functions» در بخش توابع پیشرفته و Closureها می‌پردازد. Closure، use و capture، closure ایستا، arrow function، first-class callable، type callable، callbackها، توابع مرتبه‌بالا، ترکیب توابع، call_user_func، ReflectionFunction و attributeهای تابع را می‌آموزید.",
        ["Higher-Order Functions: نوع callable و دامنهٔ متغیرهای گرفته‌شده را مشخص کنید.", "Higher-Order Functions: در closure متغیرها با use کپی یا با & ارجاع می‌شوند و arrow function مقدارها را خودکار به ارث می‌برد.", "تمرین کاربردی: یک closure با use بسازید، آن را به تابع مرتبه‌بالا بدهید و با call_user_func اجرا کنید."],
        "<?php\n// PHP lesson 394: Higher-Order Functions\nfunction makeAdder(int $amount): callable {\n    return fn(int $value): int => $value + $amount;\n}\n$addFive = makeAdder(5);\necho $addFive(10);",
        "خروجی نمونه:\n15\nنکته: نمونهٔ درس «Higher-Order Functions» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای callbackها امضای تابع و نوع بازگشتی را روشن نگه دارید و از captureهای غیرضروری پرهیز نمایید.",
        "php");

    add(395,
        "Function Composition",
        "این درس به موضوع «Function Composition» در بخش توابع پیشرفته و Closureها می‌پردازد. Closure، use و capture، closure ایستا، arrow function، first-class callable، type callable، callbackها، توابع مرتبه‌بالا، ترکیب توابع، call_user_func، ReflectionFunction و attributeهای تابع را می‌آموزید.",
        ["Function Composition: نوع callable و دامنهٔ متغیرهای گرفته‌شده را مشخص کنید.", "Function Composition: در closure متغیرها با use کپی یا با & ارجاع می‌شوند و arrow function مقدارها را خودکار به ارث می‌برد.", "تمرین کاربردی: یک closure با use بسازید، آن را به تابع مرتبه‌بالا بدهید و با call_user_func اجرا کنید."],
        "<?php\n// PHP lesson 395: Function Composition\n$double = fn($x) => $x * 2;\n$increment = fn($x) => $x + 1;\n$compose = fn($a, $b) => fn($x) => $a($b($x));\necho $compose($double, $increment)(5);",
        "خروجی نمونه:\n12\nنکته: نمونهٔ درس «Function Composition» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای callbackها امضای تابع و نوع بازگشتی را روشن نگه دارید و از captureهای غیرضروری پرهیز نمایید.",
        "php");

    add(396,
        "call_user_func()",
        "این درس به موضوع «call_user_func()» در بخش توابع پیشرفته و Closureها می‌پردازد. Closure، use و capture، closure ایستا، arrow function، first-class callable، type callable، callbackها، توابع مرتبه‌بالا، ترکیب توابع، call_user_func، ReflectionFunction و attributeهای تابع را می‌آموزید.",
        ["call_user_func(): نوع callable و دامنهٔ متغیرهای گرفته‌شده را مشخص کنید.", "call_user_func(): در closure متغیرها با use کپی یا با & ارجاع می‌شوند و arrow function مقدارها را خودکار به ارث می‌برد.", "تمرین کاربردی: یک closure با use بسازید، آن را به تابع مرتبه‌بالا بدهید و با call_user_func اجرا کنید."],
        "<?php\n// PHP lesson 396: call_user_func()\nfunction greet(string $name): string { return 'Hello ' . $name; }\necho call_user_func('greet', 'PHP');",
        "خروجی نمونه:\nHello PHP\nنکته: نمونهٔ درس «call_user_func()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای callbackها امضای تابع و نوع بازگشتی را روشن نگه دارید و از captureهای غیرضروری پرهیز نمایید.",
        "php");

    add(397,
        "call_user_func_array()",
        "این درس به موضوع «call_user_func_array()» در بخش توابع پیشرفته و Closureها می‌پردازد. Closure، use و capture، closure ایستا، arrow function، first-class callable، type callable، callbackها، توابع مرتبه‌بالا، ترکیب توابع، call_user_func، ReflectionFunction و attributeهای تابع را می‌آموزید.",
        ["call_user_func_array(): نوع callable و دامنهٔ متغیرهای گرفته‌شده را مشخص کنید.", "call_user_func_array(): در closure متغیرها با use کپی یا با & ارجاع می‌شوند و arrow function مقدارها را خودکار به ارث می‌برد.", "تمرین کاربردی: یک closure با use بسازید، آن را به تابع مرتبه‌بالا بدهید و با call_user_func اجرا کنید."],
        "<?php\n// PHP lesson 397: call_user_func_array()\nfunction add(int $a, int $b): int { return $a + $b; }\necho call_user_func_array('add', [4, 6]);",
        "خروجی نمونه:\n10\nنکته: نمونهٔ درس «call_user_func_array()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای callbackها امضای تابع و نوع بازگشتی را روشن نگه دارید و از captureهای غیرضروری پرهیز نمایید.",
        "php");

    add(398,
        "is_callable()",
        "این درس به موضوع «is_callable()» در بخش توابع پیشرفته و Closureها می‌پردازد. Closure، use و capture، closure ایستا، arrow function، first-class callable، type callable، callbackها، توابع مرتبه‌بالا، ترکیب توابع، call_user_func، ReflectionFunction و attributeهای تابع را می‌آموزید.",
        ["is_callable(): نوع callable و دامنهٔ متغیرهای گرفته‌شده را مشخص کنید.", "is_callable(): در closure متغیرها با use کپی یا با & ارجاع می‌شوند و arrow function مقدارها را خودکار به ارث می‌برد.", "تمرین کاربردی: یک closure با use بسازید، آن را به تابع مرتبه‌بالا بدهید و با call_user_func اجرا کنید."],
        "<?php\n// PHP lesson 398: is_callable()\nvar_dump(is_callable('strlen'));\nvar_dump(is_callable('not_a_function'));",
        "خروجی نمونه:\nbool(true)\nbool(false)\nنکته: نمونهٔ درس «is_callable()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای callbackها امضای تابع و نوع بازگشتی را روشن نگه دارید و از captureهای غیرضروری پرهیز نمایید.",
        "php");

    add(399,
        "ReflectionFunction",
        "این درس به موضوع «ReflectionFunction» در بخش توابع پیشرفته و Closureها می‌پردازد. Closure، use و capture، closure ایستا، arrow function، first-class callable، type callable، callbackها، توابع مرتبه‌بالا، ترکیب توابع، call_user_func، ReflectionFunction و attributeهای تابع را می‌آموزید.",
        ["ReflectionFunction: نوع callable و دامنهٔ متغیرهای گرفته‌شده را مشخص کنید.", "ReflectionFunction: در closure متغیرها با use کپی یا با & ارجاع می‌شوند و arrow function مقدارها را خودکار به ارث می‌برد.", "تمرین کاربردی: یک closure با use بسازید، آن را به تابع مرتبه‌بالا بدهید و با call_user_func اجرا کنید."],
        "<?php\n// PHP lesson 399: ReflectionFunction\nfunction sample(int $a, int $b = 2): int { return $a + $b; }\n$reflection = new ReflectionFunction('sample');\necho $reflection->getName() . ' / params: ' . $reflection->getNumberOfParameters();",
        "خروجی نمونه:\nsample / params: 2\nنکته: نمونهٔ درس «ReflectionFunction» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای callbackها امضای تابع و نوع بازگشتی را روشن نگه دارید و از captureهای غیرضروری پرهیز نمایید.",
        "php");

    add(400,
        "Function Attributes",
        "این درس به موضوع «Function Attributes» در بخش توابع پیشرفته و Closureها می‌پردازد. Closure، use و capture، closure ایستا، arrow function، first-class callable، type callable، callbackها، توابع مرتبه‌بالا، ترکیب توابع، call_user_func، ReflectionFunction و attributeهای تابع را می‌آموزید.",
        ["Function Attributes: نوع callable و دامنهٔ متغیرهای گرفته‌شده را مشخص کنید.", "Function Attributes: در closure متغیرها با use کپی یا با & ارجاع می‌شوند و arrow function مقدارها را خودکار به ارث می‌برد.", "تمرین کاربردی: یک closure با use بسازید، آن را به تابع مرتبه‌بالا بدهید و با call_user_func اجرا کنید."],
        "<?php\n// PHP lesson 400: Function Attributes\n#[Attribute]\nclass ExampleAttribute {}\n#[ExampleAttribute]\nfunction tagged(): string { return 'tagged'; }\n$reflection = new ReflectionFunction('tagged');\necho count($reflection->getAttributes()) . ' attribute(s)';",
        "خروجی نمونه:\n1 attribute(s)\nنکته: نمونهٔ درس «Function Attributes» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای callbackها امضای تابع و نوع بازگشتی را روشن نگه دارید و از captureهای غیرضروری پرهیز نمایید.",
        "php");

})();
