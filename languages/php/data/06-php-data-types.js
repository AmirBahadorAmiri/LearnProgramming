(function () {
    const add = phpGroup("06. PHP Data Types");

    add(101,
        "Introduction to Data Types",
        "این درس به موضوع «Introduction to Data Types» در بخش انواع داده PHP می‌پردازد. سیستم نوع PHP و انواع مقیاسی، ترکیبی و ویژه مانند int، float، string، bool، array، object، callable، iterable، null، resource و mixed را می‌شناسید.",
        ["Introduction to Data Types: نوع مقدار را با gettype یا توابع is_* تشخیص دهید.", "Introduction to Data Types: type juggling را از تبدیل صریح و نوع‌های nullable جدا کنید.", "تمرین کاربردی: برای هر نوع داده یک مقدار نمونه بسازید و نوع آن را چاپ کنید."],
        "<?php\n// PHP lesson 101: Introduction to Data Types\n$values = [1, 1.5, 'text', true, null];\nforeach ($values as $value) {\n    echo gettype($value) . PHP_EOL;\n}",
        "خروجی نمونه:\ninteger\ndouble\nstring\nboolean\nNULL\nنکته: نمونهٔ درس «Introduction to Data Types» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "PHP پویاست اما در کد مدرن از اعلان نوع و بررسی صریح ورودی استفاده کنید تا خطاها زودتر مشخص شوند.",
        "php");

    add(102,
        "PHP Type System",
        "این درس به موضوع «PHP Type System» در بخش انواع داده PHP می‌پردازد. سیستم نوع PHP و انواع مقیاسی، ترکیبی و ویژه مانند int، float، string، bool، array، object، callable، iterable، null، resource و mixed را می‌شناسید.",
        ["PHP Type System: نوع مقدار را با gettype یا توابع is_* تشخیص دهید.", "PHP Type System: type juggling را از تبدیل صریح و نوع‌های nullable جدا کنید.", "تمرین کاربردی: برای هر نوع داده یک مقدار نمونه بسازید و نوع آن را چاپ کنید."],
        "<?php\n// PHP lesson 102: PHP Type System\n$value = 10;\necho get_debug_type($value) . PHP_EOL;\n$value = 'PHP';\necho get_debug_type($value) . PHP_EOL;\n$value = null;\necho get_debug_type($value) . PHP_EOL;",
        "خروجی نمونه:\nint\nstring\nnull\nنکته: نمونهٔ درس «PHP Type System» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "PHP پویاست اما در کد مدرن از اعلان نوع و بررسی صریح ورودی استفاده کنید تا خطاها زودتر مشخص شوند.",
        "php");

    add(103,
        "Scalar Types",
        "این درس به موضوع «Scalar Types» در بخش انواع داده PHP می‌پردازد. سیستم نوع PHP و انواع مقیاسی، ترکیبی و ویژه مانند int، float، string، bool، array، object، callable، iterable، null، resource و mixed را می‌شناسید.",
        ["Scalar Types: نوع مقدار را با gettype یا توابع is_* تشخیص دهید.", "Scalar Types: type juggling را از تبدیل صریح و نوع‌های nullable جدا کنید.", "تمرین کاربردی: برای هر نوع داده یک مقدار نمونه بسازید و نوع آن را چاپ کنید."],
        "<?php\n// PHP lesson 103: Scalar Types\n$types = ['bool' => true, 'int' => 42, 'float' => 3.14, 'string' => 'PHP'];\nforeach ($types as $name => $value) {\n    echo $name . ': ' . get_debug_type($value) . PHP_EOL;\n}",
        "خروجی نمونه:\nbool: bool\nint: int\nfloat: float\nstring: string\nنکته: نمونهٔ درس «Scalar Types» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "PHP پویاست اما در کد مدرن از اعلان نوع و بررسی صریح ورودی استفاده کنید تا خطاها زودتر مشخص شوند.",
        "php");

    add(104,
        "Boolean",
        "این درس به موضوع «Boolean» در بخش انواع داده PHP می‌پردازد. سیستم نوع PHP و انواع مقیاسی، ترکیبی و ویژه مانند int، float، string، bool، array، object، callable، iterable، null، resource و mixed را می‌شناسید.",
        ["Boolean: نوع مقدار را با gettype یا توابع is_* تشخیص دهید.", "Boolean: type juggling را از تبدیل صریح و نوع‌های nullable جدا کنید.", "تمرین کاربردی: برای هر نوع داده یک مقدار نمونه بسازید و نوع آن را چاپ کنید."],
        "<?php\n// PHP lesson 104: Boolean\n$yes = true;\n$no = false;\necho ($yes ? 'true' : 'false') . ' / ' . ($no ? 'true' : 'false');",
        "خروجی نمونه:\ntrue / false\nنکته: نمونهٔ درس «Boolean» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "PHP پویاست اما در کد مدرن از اعلان نوع و بررسی صریح ورودی استفاده کنید تا خطاها زودتر مشخص شوند.",
        "php");

    add(105,
        "Integer",
        "این درس به موضوع «Integer» در بخش انواع داده PHP می‌پردازد. سیستم نوع PHP و انواع مقیاسی، ترکیبی و ویژه مانند int، float، string، bool، array، object، callable، iterable، null، resource و mixed را می‌شناسید.",
        ["Integer: نوع مقدار را با gettype یا توابع is_* تشخیص دهید.", "Integer: type juggling را از تبدیل صریح و نوع‌های nullable جدا کنید.", "تمرین کاربردی: برای هر نوع داده یک مقدار نمونه بسازید و نوع آن را چاپ کنید."],
        "<?php\n// PHP lesson 105: Integer\n$decimal = 42;\n$hex = 0x2A;\n$binary = 0b101010;\necho \"$decimal $hex $binary\";",
        "خروجی نمونه:\n42 42 42\nنکته: نمونهٔ درس «Integer» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "PHP پویاست اما در کد مدرن از اعلان نوع و بررسی صریح ورودی استفاده کنید تا خطاها زودتر مشخص شوند.",
        "php");

    add(106,
        "Float",
        "این درس به موضوع «Float» در بخش انواع داده PHP می‌پردازد. سیستم نوع PHP و انواع مقیاسی، ترکیبی و ویژه مانند int، float، string، bool، array، object، callable، iterable، null، resource و mixed را می‌شناسید.",
        ["Float: نوع مقدار را با gettype یا توابع is_* تشخیص دهید.", "Float: type juggling را از تبدیل صریح و نوع‌های nullable جدا کنید.", "تمرین کاربردی: برای هر نوع داده یک مقدار نمونه بسازید و نوع آن را چاپ کنید."],
        "<?php\n// PHP lesson 106: Float\n$pi = 3.14159;\necho gettype($pi) . ': ' . round($pi, 2);",
        "خروجی نمونه:\ndouble: 3.14\nنکته: نمونهٔ درس «Float» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "PHP پویاست اما در کد مدرن از اعلان نوع و بررسی صریح ورودی استفاده کنید تا خطاها زودتر مشخص شوند.",
        "php");

    add(107,
        "String",
        "این درس به موضوع «String» در بخش انواع داده PHP می‌پردازد. سیستم نوع PHP و انواع مقیاسی، ترکیبی و ویژه مانند int، float، string، bool، array، object، callable، iterable، null، resource و mixed را می‌شناسید.",
        ["String: نوع مقدار را با gettype یا توابع is_* تشخیص دهید.", "String: type juggling را از تبدیل صریح و نوع‌های nullable جدا کنید.", "تمرین کاربردی: برای هر نوع داده یک مقدار نمونه بسازید و نوع آن را چاپ کنید."],
        "<?php\n// PHP lesson 107: String\n$text = 'PHP 8';\necho get_debug_type($text) . ' / ' . strlen($text);",
        "خروجی نمونه:\nstring / 5\nنکته: نمونهٔ درس «String» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "PHP پویاست اما در کد مدرن از اعلان نوع و بررسی صریح ورودی استفاده کنید تا خطاها زودتر مشخص شوند.",
        "php");

    add(108,
        "Compound Types",
        "این درس به موضوع «Compound Types» در بخش انواع داده PHP می‌پردازد. سیستم نوع PHP و انواع مقیاسی، ترکیبی و ویژه مانند int، float، string، bool، array، object، callable، iterable، null، resource و mixed را می‌شناسید.",
        ["Compound Types: نوع مقدار را با gettype یا توابع is_* تشخیص دهید.", "Compound Types: type juggling را از تبدیل صریح و نوع‌های nullable جدا کنید.", "تمرین کاربردی: برای هر نوع داده یک مقدار نمونه بسازید و نوع آن را چاپ کنید."],
        "<?php\n// PHP lesson 108: Compound Types\n$array = [1, 2];\n$object = new stdClass();\necho gettype($array) . ' / ' . gettype($object);",
        "خروجی نمونه:\narray / object\nنکته: نمونهٔ درس «Compound Types» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "PHP پویاست اما در کد مدرن از اعلان نوع و بررسی صریح ورودی استفاده کنید تا خطاها زودتر مشخص شوند.",
        "php");

    add(109,
        "Array",
        "این درس به موضوع «Array» در بخش انواع داده PHP می‌پردازد. سیستم نوع PHP و انواع مقیاسی، ترکیبی و ویژه مانند int، float، string، bool، array، object، callable، iterable، null، resource و mixed را می‌شناسید.",
        ["Array: نوع مقدار را با gettype یا توابع is_* تشخیص دهید.", "Array: type juggling را از تبدیل صریح و نوع‌های nullable جدا کنید.", "تمرین کاربردی: برای هر نوع داده یک مقدار نمونه بسازید و نوع آن را چاپ کنید."],
        "<?php\n// PHP lesson 109: Array\n$items = ['PHP', 'MySQL', 'JSON'];\necho count($items) . ' items: ' . implode(', ', $items);",
        "خروجی نمونه:\n3 items: PHP, MySQL, JSON\nنکته: نمونهٔ درس «Array» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "PHP پویاست اما در کد مدرن از اعلان نوع و بررسی صریح ورودی استفاده کنید تا خطاها زودتر مشخص شوند.",
        "php");

    add(110,
        "Object",
        "این درس به موضوع «Object» در بخش انواع داده PHP می‌پردازد. سیستم نوع PHP و انواع مقیاسی، ترکیبی و ویژه مانند int، float، string، bool، array، object، callable، iterable، null، resource و mixed را می‌شناسید.",
        ["Object: نوع مقدار را با gettype یا توابع is_* تشخیص دهید.", "Object: type juggling را از تبدیل صریح و نوع‌های nullable جدا کنید.", "تمرین کاربردی: برای هر نوع داده یک مقدار نمونه بسازید و نوع آن را چاپ کنید."],
        "<?php\n// PHP lesson 110: Object\n$user = new stdClass();\n$user->name = 'Sara';\necho $user->name;",
        "خروجی نمونه:\nSara\nنکته: نمونهٔ درس «Object» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "PHP پویاست اما در کد مدرن از اعلان نوع و بررسی صریح ورودی استفاده کنید تا خطاها زودتر مشخص شوند.",
        "php");

    add(111,
        "Callable",
        "این درس به موضوع «Callable» در بخش انواع داده PHP می‌پردازد. سیستم نوع PHP و انواع مقیاسی، ترکیبی و ویژه مانند int، float، string، bool، array، object، callable، iterable، null، resource و mixed را می‌شناسید.",
        ["Callable: نوع مقدار را با gettype یا توابع is_* تشخیص دهید.", "Callable: type juggling را از تبدیل صریح و نوع‌های nullable جدا کنید.", "تمرین کاربردی: برای هر نوع داده یک مقدار نمونه بسازید و نوع آن را چاپ کنید."],
        "<?php\n// PHP lesson 111: Callable\n$fn = 'strtoupper';\necho $fn('php');",
        "خروجی نمونه:\nPHP\nنکته: نمونهٔ درس «Callable» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "PHP پویاست اما در کد مدرن از اعلان نوع و بررسی صریح ورودی استفاده کنید تا خطاها زودتر مشخص شوند.",
        "php");

    add(112,
        "Iterable",
        "این درس به موضوع «Iterable» در بخش انواع داده PHP می‌پردازد. سیستم نوع PHP و انواع مقیاسی، ترکیبی و ویژه مانند int، float، string، bool، array، object، callable، iterable، null، resource و mixed را می‌شناسید.",
        ["Iterable: نوع مقدار را با gettype یا توابع is_* تشخیص دهید.", "Iterable: type juggling را از تبدیل صریح و نوع‌های nullable جدا کنید.", "تمرین کاربردی: برای هر نوع داده یک مقدار نمونه بسازید و نوع آن را چاپ کنید."],
        "<?php\n// PHP lesson 112: Iterable\nfunction showAll(iterable $items): void {\n    foreach ($items as $item) { echo $item . ' '; }\n}\nshowAll(['PHP', 'SQL']);",
        "خروجی نمونه:\nPHP SQL \nنکته: نمونهٔ درس «Iterable» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "PHP پویاست اما در کد مدرن از اعلان نوع و بررسی صریح ورودی استفاده کنید تا خطاها زودتر مشخص شوند.",
        "php");

    add(113,
        "Special Types",
        "این درس به موضوع «Special Types» در بخش انواع داده PHP می‌پردازد. سیستم نوع PHP و انواع مقیاسی، ترکیبی و ویژه مانند int، float، string، bool، array، object، callable، iterable، null، resource و mixed را می‌شناسید.",
        ["Special Types: نوع مقدار را با gettype یا توابع is_* تشخیص دهید.", "Special Types: type juggling را از تبدیل صریح و نوع‌های nullable جدا کنید.", "تمرین کاربردی: برای هر نوع داده یک مقدار نمونه بسازید و نوع آن را چاپ کنید."],
        "<?php\n// PHP lesson 113: Special Types\n$special = ['null' => null, 'mixed' => 10, 'void' => 'returns nothing', 'never' => 'never returns'];\necho implode(', ', array_keys($special));",
        "خروجی نمونه:\nnull, mixed, void, never\nنکته: نمونهٔ درس «Special Types» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "PHP پویاست اما در کد مدرن از اعلان نوع و بررسی صریح ورودی استفاده کنید تا خطاها زودتر مشخص شوند.",
        "php");

    add(114,
        "NULL",
        "این درس به موضوع «NULL» در بخش انواع داده PHP می‌پردازد. سیستم نوع PHP و انواع مقیاسی، ترکیبی و ویژه مانند int، float، string، bool، array، object، callable، iterable، null، resource و mixed را می‌شناسید.",
        ["NULL: نوع مقدار را با gettype یا توابع is_* تشخیص دهید.", "NULL: type juggling را از تبدیل صریح و نوع‌های nullable جدا کنید.", "تمرین کاربردی: برای هر نوع داده یک مقدار نمونه بسازید و نوع آن را چاپ کنید."],
        "<?php\n// PHP lesson 114: NULL\n$value = null;\nvar_dump($value === null);",
        "خروجی نمونه:\nbool(true)\nنکته: نمونهٔ درس «NULL» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "PHP پویاست اما در کد مدرن از اعلان نوع و بررسی صریح ورودی استفاده کنید تا خطاها زودتر مشخص شوند.",
        "php");

    add(115,
        "Resource",
        "این درس به موضوع «Resource» در بخش انواع داده PHP می‌پردازد. سیستم نوع PHP و انواع مقیاسی، ترکیبی و ویژه مانند int، float، string، bool، array، object، callable، iterable، null، resource و mixed را می‌شناسید.",
        ["Resource: نوع مقدار را با gettype یا توابع is_* تشخیص دهید.", "Resource: type juggling را از تبدیل صریح و نوع‌های nullable جدا کنید.", "تمرین کاربردی: برای هر نوع داده یک مقدار نمونه بسازید و نوع آن را چاپ کنید."],
        "<?php\n// PHP lesson 115: Resource\n$stream = fopen('php://memory', 'r');\necho gettype($stream) . PHP_EOL;\nfclose($stream);",
        "خروجی نمونه:\nresource\nنکته: نمونهٔ درس «Resource» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "PHP پویاست اما در کد مدرن از اعلان نوع و بررسی صریح ورودی استفاده کنید تا خطاها زودتر مشخص شوند.",
        "php");

    add(116,
        "Mixed",
        "این درس به موضوع «Mixed» در بخش انواع داده PHP می‌پردازد. سیستم نوع PHP و انواع مقیاسی، ترکیبی و ویژه مانند int، float، string، bool، array، object، callable، iterable، null، resource و mixed را می‌شناسید.",
        ["Mixed: نوع مقدار را با gettype یا توابع is_* تشخیص دهید.", "Mixed: type juggling را از تبدیل صریح و نوع‌های nullable جدا کنید.", "تمرین کاربردی: برای هر نوع داده یک مقدار نمونه بسازید و نوع آن را چاپ کنید."],
        "<?php\n// PHP lesson 116: Mixed\nfunction showMixed(mixed $value): string {\n    return get_debug_type($value) . ':' . $value;\n}\necho showMixed(42) . PHP_EOL . showMixed('PHP') . PHP_EOL;",
        "خروجی نمونه:\nint:42\nstring:PHP\nنکته: نمونهٔ درس «Mixed» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "PHP پویاست اما در کد مدرن از اعلان نوع و بررسی صریح ورودی استفاده کنید تا خطاها زودتر مشخص شوند.",
        "php");

    add(117,
        "Void",
        "این درس به موضوع «Void» در بخش انواع داده PHP می‌پردازد. سیستم نوع PHP و انواع مقیاسی، ترکیبی و ویژه مانند int، float، string، bool، array، object، callable، iterable، null، resource و mixed را می‌شناسید.",
        ["Void: نوع مقدار را با gettype یا توابع is_* تشخیص دهید.", "Void: type juggling را از تبدیل صریح و نوع‌های nullable جدا کنید.", "تمرین کاربردی: برای هر نوع داده یک مقدار نمونه بسازید و نوع آن را چاپ کنید."],
        "<?php\n// PHP lesson 117: Void\nfunction logMessage(string $message): void {\n    echo $message;\n}\nlogMessage('void function');",
        "خروجی نمونه:\nvoid function\nنکته: نمونهٔ درس «Void» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "PHP پویاست اما در کد مدرن از اعلان نوع و بررسی صریح ورودی استفاده کنید تا خطاها زودتر مشخص شوند.",
        "php");

    add(118,
        "Never",
        "این درس به موضوع «Never» در بخش انواع داده PHP می‌پردازد. سیستم نوع PHP و انواع مقیاسی، ترکیبی و ویژه مانند int، float، string، bool، array، object، callable، iterable، null، resource و mixed را می‌شناسید.",
        ["Never: نوع مقدار را با gettype یا توابع is_* تشخیص دهید.", "Never: type juggling را از تبدیل صریح و نوع‌های nullable جدا کنید.", "تمرین کاربردی: برای هر نوع داده یک مقدار نمونه بسازید و نوع آن را چاپ کنید."],
        "<?php\n// PHP lesson 118: Never\nfunction fail(): never {\n    throw new RuntimeException('failed');\n}\ntry {\n    fail();\n} catch (RuntimeException $e) {\n    echo 'never returned: ' . $e->getMessage();\n}",
        "خروجی نمونه:\nnever returned: failed\nنکته: نمونهٔ درس «Never» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "PHP پویاست اما در کد مدرن از اعلان نوع و بررسی صریح ورودی استفاده کنید تا خطاها زودتر مشخص شوند.",
        "php");

    add(119,
        "Numeric Strings",
        "این درس به موضوع «Numeric Strings» در بخش انواع داده PHP می‌پردازد. سیستم نوع PHP و انواع مقیاسی، ترکیبی و ویژه مانند int، float، string، bool، array، object، callable، iterable، null، resource و mixed را می‌شناسید.",
        ["Numeric Strings: نوع مقدار را با gettype یا توابع is_* تشخیص دهید.", "Numeric Strings: type juggling را از تبدیل صریح و نوع‌های nullable جدا کنید.", "تمرین کاربردی: برای هر نوع داده یک مقدار نمونه بسازید و نوع آن را چاپ کنید."],
        "<?php\n// PHP lesson 119: Numeric Strings\n$numeric = '42';\nvar_dump(is_numeric($numeric));\necho $numeric + 8;",
        "خروجی نمونه:\nbool(true)\n50\nنکته: نمونهٔ درس «Numeric Strings» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "PHP پویاست اما در کد مدرن از اعلان نوع و بررسی صریح ورودی استفاده کنید تا خطاها زودتر مشخص شوند.",
        "php");

    add(120,
        "Literal Types",
        "این درس به موضوع «Literal Types» در بخش انواع داده PHP می‌پردازد. سیستم نوع PHP و انواع مقیاسی، ترکیبی و ویژه مانند int، float، string، bool، array، object، callable، iterable، null، resource و mixed را می‌شناسید.",
        ["Literal Types: نوع مقدار را با gettype یا توابع is_* تشخیص دهید.", "Literal Types: type juggling را از تبدیل صریح و نوع‌های nullable جدا کنید.", "تمرین کاربردی: برای هر نوع داده یک مقدار نمونه بسازید و نوع آن را چاپ کنید."],
        "<?php\n// PHP lesson 120: Literal Types\n/** @var 'on'|'off' $mode */\n$mode = 'on';\nif (!in_array($mode, ['on', 'off'], true)) {\n    throw new InvalidArgumentException('Invalid mode');\n}\necho $mode;",
        "خروجی نمونه:\non\nنکته: نمونهٔ درس «Literal Types» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "PHP پویاست اما در کد مدرن از اعلان نوع و بررسی صریح ورودی استفاده کنید تا خطاها زودتر مشخص شوند.",
        "php");

    add(121,
        "True Type",
        "این درس به موضوع «True Type» در بخش انواع داده PHP می‌پردازد. سیستم نوع PHP و انواع مقیاسی، ترکیبی و ویژه مانند int، float، string، bool، array، object، callable، iterable، null، resource و mixed را می‌شناسید.",
        ["True Type: نوع مقدار را با gettype یا توابع is_* تشخیص دهید.", "True Type: type juggling را از تبدیل صریح و نوع‌های nullable جدا کنید.", "تمرین کاربردی: برای هر نوع داده یک مقدار نمونه بسازید و نوع آن را چاپ کنید."],
        "<?php\n// PHP lesson 121: True Type\nfunction alwaysTrue(): true {\n    return true;\n}\nvar_dump(alwaysTrue());",
        "خروجی نمونه:\nbool(true)\nنکته: نمونهٔ درس «True Type» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "PHP پویاست اما در کد مدرن از اعلان نوع و بررسی صریح ورودی استفاده کنید تا خطاها زودتر مشخص شوند.",
        "php");

    add(122,
        "False Type",
        "این درس به موضوع «False Type» در بخش انواع داده PHP می‌پردازد. سیستم نوع PHP و انواع مقیاسی، ترکیبی و ویژه مانند int، float، string، bool، array، object، callable، iterable، null، resource و mixed را می‌شناسید.",
        ["False Type: نوع مقدار را با gettype یا توابع is_* تشخیص دهید.", "False Type: type juggling را از تبدیل صریح و نوع‌های nullable جدا کنید.", "تمرین کاربردی: برای هر نوع داده یک مقدار نمونه بسازید و نوع آن را چاپ کنید."],
        "<?php\n// PHP lesson 122: False Type\nfunction alwaysFalse(): false {\n    return false;\n}\nvar_dump(alwaysFalse());",
        "خروجی نمونه:\nbool(false)\nنکته: نمونهٔ درس «False Type» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "PHP پویاست اما در کد مدرن از اعلان نوع و بررسی صریح ورودی استفاده کنید تا خطاها زودتر مشخص شوند.",
        "php");

    add(123,
        "Singleton Types",
        "این درس به موضوع «Singleton Types» در بخش انواع داده PHP می‌پردازد. سیستم نوع PHP و انواع مقیاسی، ترکیبی و ویژه مانند int، float، string، bool، array، object، callable، iterable، null، resource و mixed را می‌شناسید.",
        ["Singleton Types: نوع مقدار را با gettype یا توابع is_* تشخیص دهید.", "Singleton Types: type juggling را از تبدیل صریح و نوع‌های nullable جدا کنید.", "تمرین کاربردی: برای هر نوع داده یک مقدار نمونه بسازید و نوع آن را چاپ کنید."],
        "<?php\n// PHP lesson 123: Singleton Types\nfunction onlyNull(): null {\n    return null;\n}\nvar_dump(onlyNull());",
        "خروجی نمونه:\nNULL\nنکته: نمونهٔ درس «Singleton Types» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "PHP پویاست اما در کد مدرن از اعلان نوع و بررسی صریح ورودی استفاده کنید تا خطاها زودتر مشخص شوند.",
        "php");

    add(124,
        "Type Inspection",
        "این درس به موضوع «Type Inspection» در بخش انواع داده PHP می‌پردازد. سیستم نوع PHP و انواع مقیاسی، ترکیبی و ویژه مانند int، float، string، bool، array، object، callable، iterable، null، resource و mixed را می‌شناسید.",
        ["Type Inspection: نوع مقدار را با gettype یا توابع is_* تشخیص دهید.", "Type Inspection: type juggling را از تبدیل صریح و نوع‌های nullable جدا کنید.", "تمرین کاربردی: برای هر نوع داده یک مقدار نمونه بسازید و نوع آن را چاپ کنید."],
        "<?php\n// PHP lesson 124: Type Inspection\n$values = [1, '1', 1.0, true, null, []];\nforeach ($values as $value) {\n    echo get_debug_type($value) . PHP_EOL;\n}",
        "خروجی نمونه:\nint\nstring\nfloat\nbool\nnull\narray\nنکته: نمونهٔ درس «Type Inspection» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "PHP پویاست اما در کد مدرن از اعلان نوع و بررسی صریح ورودی استفاده کنید تا خطاها زودتر مشخص شوند.",
        "php");

    add(125,
        "gettype()",
        "این درس به موضوع «gettype()» در بخش انواع داده PHP می‌پردازد. سیستم نوع PHP و انواع مقیاسی، ترکیبی و ویژه مانند int، float، string، bool، array، object، callable، iterable، null، resource و mixed را می‌شناسید.",
        ["gettype(): نوع مقدار را با gettype یا توابع is_* تشخیص دهید.", "gettype(): type juggling را از تبدیل صریح و نوع‌های nullable جدا کنید.", "تمرین کاربردی: برای هر نوع داده یک مقدار نمونه بسازید و نوع آن را چاپ کنید."],
        "<?php\n// PHP lesson 125: gettype()\necho gettype(3.14) . PHP_EOL;\necho gettype('PHP') . PHP_EOL;\necho gettype(null) . PHP_EOL;",
        "خروجی نمونه:\ndouble\nstring\nNULL\nنکته: نمونهٔ درس «gettype()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "PHP پویاست اما در کد مدرن از اعلان نوع و بررسی صریح ورودی استفاده کنید تا خطاها زودتر مشخص شوند.",
        "php");

})();
