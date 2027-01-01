(function () {
    const add = phpGroup("07. PHP Type System and Type Conversion");

    add(126,
        "Type Declarations",
        "این درس به موضوع «Type Declarations» در بخش سیستم نوع و تبدیل نوع می‌پردازد. اعلان نوع، type juggling، تبدیل خودکار و صریح، castها، settype، توابع is_*، strict_types و انواع عددی رشته‌ای را بررسی می‌کنید.",
        ["Type Declarations: نوع مقصد و رفتار تبدیل را قبل از اجرا مشخص کنید.", "Type Declarations: در تبدیل رشته به عدد مقدار نامعتبر و در تبدیل آرایه یا شیء مرزها را در نظر بگیرید.", "تمرین کاربردی: چند مقدار را با cast و settype تبدیل کنید و نتیجهٔ is_* را بررسی نمایید."],
        "<?php\n// PHP lesson 126: Type Declarations\nfunction add(int $a, int $b): int {\n    return $a + $b;\n}\necho add(4, 6);",
        "خروجی نمونه:\n10\nنکته: نمونهٔ درس «Type Declarations» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای جلوگیری از تبدیل‌های غافلگیرکننده، در فایل‌های کاربردی از declare(strict_types=1) استفاده کنید.",
        "php");

    add(127,
        "Type Juggling",
        "این درس به موضوع «Type Juggling» در بخش سیستم نوع و تبدیل نوع می‌پردازد. اعلان نوع، type juggling، تبدیل خودکار و صریح، castها، settype، توابع is_*، strict_types و انواع عددی رشته‌ای را بررسی می‌کنید.",
        ["Type Juggling: نوع مقصد و رفتار تبدیل را قبل از اجرا مشخص کنید.", "Type Juggling: در تبدیل رشته به عدد مقدار نامعتبر و در تبدیل آرایه یا شیء مرزها را در نظر بگیرید.", "تمرین کاربردی: چند مقدار را با cast و settype تبدیل کنید و نتیجهٔ is_* را بررسی نمایید."],
        "<?php\n// PHP lesson 127: Type Juggling\necho '5' + 3 . PHP_EOL;\necho '5' . 3 . PHP_EOL;",
        "خروجی نمونه:\n8\n53\nنکته: نمونهٔ درس «Type Juggling» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای جلوگیری از تبدیل‌های غافلگیرکننده، در فایل‌های کاربردی از declare(strict_types=1) استفاده کنید.",
        "php");

    add(128,
        "Automatic Type Conversion",
        "این درس به موضوع «Automatic Type Conversion» در بخش سیستم نوع و تبدیل نوع می‌پردازد. اعلان نوع، type juggling، تبدیل خودکار و صریح، castها، settype، توابع is_*، strict_types و انواع عددی رشته‌ای را بررسی می‌کنید.",
        ["Automatic Type Conversion: نوع مقصد و رفتار تبدیل را قبل از اجرا مشخص کنید.", "Automatic Type Conversion: در تبدیل رشته به عدد مقدار نامعتبر و در تبدیل آرایه یا شیء مرزها را در نظر بگیرید.", "تمرین کاربردی: چند مقدار را با cast و settype تبدیل کنید و نتیجهٔ is_* را بررسی نمایید."],
        "<?php\n// PHP lesson 128: Automatic Type Conversion\n$result = '10' * 2;\necho gettype($result) . ': ' . $result;",
        "خروجی نمونه:\ninteger: 20\nنکته: نمونهٔ درس «Automatic Type Conversion» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای جلوگیری از تبدیل‌های غافلگیرکننده، در فایل‌های کاربردی از declare(strict_types=1) استفاده کنید.",
        "php");

    add(129,
        "Explicit Type Casting",
        "این درس به موضوع «Explicit Type Casting» در بخش سیستم نوع و تبدیل نوع می‌پردازد. اعلان نوع، type juggling، تبدیل خودکار و صریح، castها، settype، توابع is_*، strict_types و انواع عددی رشته‌ای را بررسی می‌کنید.",
        ["Explicit Type Casting: نوع مقصد و رفتار تبدیل را قبل از اجرا مشخص کنید.", "Explicit Type Casting: در تبدیل رشته به عدد مقدار نامعتبر و در تبدیل آرایه یا شیء مرزها را در نظر بگیرید.", "تمرین کاربردی: چند مقدار را با cast و settype تبدیل کنید و نتیجهٔ is_* را بررسی نمایید."],
        "<?php\n// PHP lesson 129: Explicit Type Casting\n$value = (float) '3.5';\necho gettype($value) . ': ' . $value;",
        "خروجی نمونه:\ndouble: 3.5\nنکته: نمونهٔ درس «Explicit Type Casting» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای جلوگیری از تبدیل‌های غافلگیرکننده، در فایل‌های کاربردی از declare(strict_types=1) استفاده کنید.",
        "php");

    add(130,
        "Integer Casting",
        "این درس به موضوع «Integer Casting» در بخش سیستم نوع و تبدیل نوع می‌پردازد. اعلان نوع، type juggling، تبدیل خودکار و صریح، castها، settype، توابع is_*، strict_types و انواع عددی رشته‌ای را بررسی می‌کنید.",
        ["Integer Casting: نوع مقصد و رفتار تبدیل را قبل از اجرا مشخص کنید.", "Integer Casting: در تبدیل رشته به عدد مقدار نامعتبر و در تبدیل آرایه یا شیء مرزها را در نظر بگیرید.", "تمرین کاربردی: چند مقدار را با cast و settype تبدیل کنید و نتیجهٔ is_* را بررسی نمایید."],
        "<?php\n// PHP lesson 130: Integer Casting\necho (int) '12.9' . PHP_EOL;\necho (int) true . PHP_EOL;\necho (int) 'abc' . PHP_EOL;",
        "خروجی نمونه:\n12\n1\n0\nنکته: نمونهٔ درس «Integer Casting» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای جلوگیری از تبدیل‌های غافلگیرکننده، در فایل‌های کاربردی از declare(strict_types=1) استفاده کنید.",
        "php");

    add(131,
        "Float Casting",
        "این درس به موضوع «Float Casting» در بخش سیستم نوع و تبدیل نوع می‌پردازد. اعلان نوع، type juggling، تبدیل خودکار و صریح، castها، settype، توابع is_*، strict_types و انواع عددی رشته‌ای را بررسی می‌کنید.",
        ["Float Casting: نوع مقصد و رفتار تبدیل را قبل از اجرا مشخص کنید.", "Float Casting: در تبدیل رشته به عدد مقدار نامعتبر و در تبدیل آرایه یا شیء مرزها را در نظر بگیرید.", "تمرین کاربردی: چند مقدار را با cast و settype تبدیل کنید و نتیجهٔ is_* را بررسی نمایید."],
        "<?php\n// PHP lesson 131: Float Casting\necho (float) '2.5' . PHP_EOL;\necho (float) 7 . PHP_EOL;",
        "خروجی نمونه:\n2.5\n7\nنکته: نمونهٔ درس «Float Casting» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای جلوگیری از تبدیل‌های غافلگیرکننده، در فایل‌های کاربردی از declare(strict_types=1) استفاده کنید.",
        "php");

    add(132,
        "String Casting",
        "این درس به موضوع «String Casting» در بخش سیستم نوع و تبدیل نوع می‌پردازد. اعلان نوع، type juggling، تبدیل خودکار و صریح، castها، settype، توابع is_*، strict_types و انواع عددی رشته‌ای را بررسی می‌کنید.",
        ["String Casting: نوع مقصد و رفتار تبدیل را قبل از اجرا مشخص کنید.", "String Casting: در تبدیل رشته به عدد مقدار نامعتبر و در تبدیل آرایه یا شیء مرزها را در نظر بگیرید.", "تمرین کاربردی: چند مقدار را با cast و settype تبدیل کنید و نتیجهٔ is_* را بررسی نمایید."],
        "<?php\n// PHP lesson 132: String Casting\necho (string) 123 . PHP_EOL;\necho (string) true . PHP_EOL;\necho (string) false . PHP_EOL;",
        "خروجی نمونه:\n123\n1\n\nنکته: نمونهٔ درس «String Casting» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای جلوگیری از تبدیل‌های غافلگیرکننده، در فایل‌های کاربردی از declare(strict_types=1) استفاده کنید.",
        "php");

    add(133,
        "Boolean Casting",
        "این درس به موضوع «Boolean Casting» در بخش سیستم نوع و تبدیل نوع می‌پردازد. اعلان نوع، type juggling، تبدیل خودکار و صریح، castها، settype، توابع is_*، strict_types و انواع عددی رشته‌ای را بررسی می‌کنید.",
        ["Boolean Casting: نوع مقصد و رفتار تبدیل را قبل از اجرا مشخص کنید.", "Boolean Casting: در تبدیل رشته به عدد مقدار نامعتبر و در تبدیل آرایه یا شیء مرزها را در نظر بگیرید.", "تمرین کاربردی: چند مقدار را با cast و settype تبدیل کنید و نتیجهٔ is_* را بررسی نمایید."],
        "<?php\n// PHP lesson 133: Boolean Casting\nforeach ([0, 1, '', '0', 'PHP', null, []] as $value) {\n    echo ((bool) $value ? 'true' : 'false') . PHP_EOL;\n}",
        "خروجی نمونه:\nfalse\ntrue\nfalse\nfalse\ntrue\nfalse\nfalse\nنکته: نمونهٔ درس «Boolean Casting» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای جلوگیری از تبدیل‌های غافلگیرکننده، در فایل‌های کاربردی از declare(strict_types=1) استفاده کنید.",
        "php");

    add(134,
        "Array Casting",
        "این درس به موضوع «Array Casting» در بخش سیستم نوع و تبدیل نوع می‌پردازد. اعلان نوع، type juggling، تبدیل خودکار و صریح، castها، settype، توابع is_*، strict_types و انواع عددی رشته‌ای را بررسی می‌کنید.",
        ["Array Casting: نوع مقصد و رفتار تبدیل را قبل از اجرا مشخص کنید.", "Array Casting: در تبدیل رشته به عدد مقدار نامعتبر و در تبدیل آرایه یا شیء مرزها را در نظر بگیرید.", "تمرین کاربردی: چند مقدار را با cast و settype تبدیل کنید و نتیجهٔ is_* را بررسی نمایید."],
        "<?php\n// PHP lesson 134: Array Casting\n$array = (array) 'PHP';\necho json_encode($array) . PHP_EOL;\n$object = (array) new stdClass();\necho count($object);",
        "خروجی نمونه:\n[\"PHP\"]\n0\nنکته: نمونهٔ درس «Array Casting» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای جلوگیری از تبدیل‌های غافلگیرکننده، در فایل‌های کاربردی از declare(strict_types=1) استفاده کنید.",
        "php");

    add(135,
        "Object Casting",
        "این درس به موضوع «Object Casting» در بخش سیستم نوع و تبدیل نوع می‌پردازد. اعلان نوع، type juggling، تبدیل خودکار و صریح، castها، settype، توابع is_*، strict_types و انواع عددی رشته‌ای را بررسی می‌کنید.",
        ["Object Casting: نوع مقصد و رفتار تبدیل را قبل از اجرا مشخص کنید.", "Object Casting: در تبدیل رشته به عدد مقدار نامعتبر و در تبدیل آرایه یا شیء مرزها را در نظر بگیرید.", "تمرین کاربردی: چند مقدار را با cast و settype تبدیل کنید و نتیجهٔ is_* را بررسی نمایید."],
        "<?php\n// PHP lesson 135: Object Casting\n$object = (object) ['name' => 'Sara', 'age' => 25];\necho $object->name . ' / ' . $object->age;",
        "خروجی نمونه:\nSara / 25\nنکته: نمونهٔ درس «Object Casting» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای جلوگیری از تبدیل‌های غافلگیرکننده، در فایل‌های کاربردی از declare(strict_types=1) استفاده کنید.",
        "php");

    add(136,
        "Null Conversion",
        "این درس به موضوع «Null Conversion» در بخش سیستم نوع و تبدیل نوع می‌پردازد. اعلان نوع، type juggling، تبدیل خودکار و صریح، castها، settype، توابع is_*، strict_types و انواع عددی رشته‌ای را بررسی می‌کنید.",
        ["Null Conversion: نوع مقصد و رفتار تبدیل را قبل از اجرا مشخص کنید.", "Null Conversion: در تبدیل رشته به عدد مقدار نامعتبر و در تبدیل آرایه یا شیء مرزها را در نظر بگیرید.", "تمرین کاربردی: چند مقدار را با cast و settype تبدیل کنید و نتیجهٔ is_* را بررسی نمایید."],
        "<?php\n// PHP lesson 136: Null Conversion\n$value = null;\necho (string) $value . 'empty' . PHP_EOL;\necho (int) $value;",
        "خروجی نمونه:\nempty\n0\nنکته: نمونهٔ درس «Null Conversion» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای جلوگیری از تبدیل‌های غافلگیرکننده، در فایل‌های کاربردی از declare(strict_types=1) استفاده کنید.",
        "php");

    add(137,
        "settype()",
        "این درس به موضوع «settype()» در بخش سیستم نوع و تبدیل نوع می‌پردازد. اعلان نوع، type juggling، تبدیل خودکار و صریح، castها، settype، توابع is_*، strict_types و انواع عددی رشته‌ای را بررسی می‌کنید.",
        ["settype(): نوع مقصد و رفتار تبدیل را قبل از اجرا مشخص کنید.", "settype(): در تبدیل رشته به عدد مقدار نامعتبر و در تبدیل آرایه یا شیء مرزها را در نظر بگیرید.", "تمرین کاربردی: چند مقدار را با cast و settype تبدیل کنید و نتیجهٔ is_* را بررسی نمایید."],
        "<?php\n// PHP lesson 137: settype()\n$value = '42';\nsettype($value, 'integer');\necho gettype($value) . ': ' . $value;",
        "خروجی نمونه:\ninteger: 42\nنکته: نمونهٔ درس «settype()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای جلوگیری از تبدیل‌های غافلگیرکننده، در فایل‌های کاربردی از declare(strict_types=1) استفاده کنید.",
        "php");

    add(138,
        "is_int()",
        "این درس به موضوع «is_int()» در بخش سیستم نوع و تبدیل نوع می‌پردازد. اعلان نوع، type juggling، تبدیل خودکار و صریح، castها، settype، توابع is_*، strict_types و انواع عددی رشته‌ای را بررسی می‌کنید.",
        ["is_int(): نوع مقصد و رفتار تبدیل را قبل از اجرا مشخص کنید.", "is_int(): در تبدیل رشته به عدد مقدار نامعتبر و در تبدیل آرایه یا شیء مرزها را در نظر بگیرید.", "تمرین کاربردی: چند مقدار را با cast و settype تبدیل کنید و نتیجهٔ is_* را بررسی نمایید."],
        "<?php\n// PHP lesson 138: is_int()\n$result = is_int(42);\nif (is_array($result)) {\n    echo json_encode($result, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);\n} elseif (is_bool($result)) {\n    echo $result ? 'true' : 'false';\n} elseif ($result === null) {\n    echo 'null';\n} else {\n    echo $result;\n}\necho PHP_EOL;",
        "خروجی نمونه:\ntrue\nنکته: نمونهٔ درس «is_int()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای جلوگیری از تبدیل‌های غافلگیرکننده، در فایل‌های کاربردی از declare(strict_types=1) استفاده کنید.",
        "php");

    add(139,
        "is_float()",
        "این درس به موضوع «is_float()» در بخش سیستم نوع و تبدیل نوع می‌پردازد. اعلان نوع، type juggling، تبدیل خودکار و صریح، castها، settype، توابع is_*، strict_types و انواع عددی رشته‌ای را بررسی می‌کنید.",
        ["is_float(): نوع مقصد و رفتار تبدیل را قبل از اجرا مشخص کنید.", "is_float(): در تبدیل رشته به عدد مقدار نامعتبر و در تبدیل آرایه یا شیء مرزها را در نظر بگیرید.", "تمرین کاربردی: چند مقدار را با cast و settype تبدیل کنید و نتیجهٔ is_* را بررسی نمایید."],
        "<?php\n// PHP lesson 139: is_float()\n$result = is_float(3.14);\nif (is_array($result)) {\n    echo json_encode($result, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);\n} elseif (is_bool($result)) {\n    echo $result ? 'true' : 'false';\n} elseif ($result === null) {\n    echo 'null';\n} else {\n    echo $result;\n}\necho PHP_EOL;",
        "خروجی نمونه:\ntrue\nنکته: نمونهٔ درس «is_float()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای جلوگیری از تبدیل‌های غافلگیرکننده، در فایل‌های کاربردی از declare(strict_types=1) استفاده کنید.",
        "php");

    add(140,
        "is_string()",
        "این درس به موضوع «is_string()» در بخش سیستم نوع و تبدیل نوع می‌پردازد. اعلان نوع، type juggling، تبدیل خودکار و صریح، castها، settype، توابع is_*، strict_types و انواع عددی رشته‌ای را بررسی می‌کنید.",
        ["is_string(): نوع مقصد و رفتار تبدیل را قبل از اجرا مشخص کنید.", "is_string(): در تبدیل رشته به عدد مقدار نامعتبر و در تبدیل آرایه یا شیء مرزها را در نظر بگیرید.", "تمرین کاربردی: چند مقدار را با cast و settype تبدیل کنید و نتیجهٔ is_* را بررسی نمایید."],
        "<?php\n// PHP lesson 140: is_string()\n$result = is_string('PHP');\nif (is_array($result)) {\n    echo json_encode($result, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);\n} elseif (is_bool($result)) {\n    echo $result ? 'true' : 'false';\n} elseif ($result === null) {\n    echo 'null';\n} else {\n    echo $result;\n}\necho PHP_EOL;",
        "خروجی نمونه:\ntrue\nنکته: نمونهٔ درس «is_string()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای جلوگیری از تبدیل‌های غافلگیرکننده، در فایل‌های کاربردی از declare(strict_types=1) استفاده کنید.",
        "php");

    add(141,
        "is_bool()",
        "این درس به موضوع «is_bool()» در بخش سیستم نوع و تبدیل نوع می‌پردازد. اعلان نوع، type juggling، تبدیل خودکار و صریح، castها، settype، توابع is_*، strict_types و انواع عددی رشته‌ای را بررسی می‌کنید.",
        ["is_bool(): نوع مقصد و رفتار تبدیل را قبل از اجرا مشخص کنید.", "is_bool(): در تبدیل رشته به عدد مقدار نامعتبر و در تبدیل آرایه یا شیء مرزها را در نظر بگیرید.", "تمرین کاربردی: چند مقدار را با cast و settype تبدیل کنید و نتیجهٔ is_* را بررسی نمایید."],
        "<?php\n// PHP lesson 141: is_bool()\n$result = is_bool(false);\nif (is_array($result)) {\n    echo json_encode($result, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);\n} elseif (is_bool($result)) {\n    echo $result ? 'true' : 'false';\n} elseif ($result === null) {\n    echo 'null';\n} else {\n    echo $result;\n}\necho PHP_EOL;",
        "خروجی نمونه:\ntrue\nنکته: نمونهٔ درس «is_bool()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای جلوگیری از تبدیل‌های غافلگیرکننده، در فایل‌های کاربردی از declare(strict_types=1) استفاده کنید.",
        "php");

    add(142,
        "is_array()",
        "این درس به موضوع «is_array()» در بخش سیستم نوع و تبدیل نوع می‌پردازد. اعلان نوع، type juggling، تبدیل خودکار و صریح، castها، settype، توابع is_*، strict_types و انواع عددی رشته‌ای را بررسی می‌کنید.",
        ["is_array(): نوع مقصد و رفتار تبدیل را قبل از اجرا مشخص کنید.", "is_array(): در تبدیل رشته به عدد مقدار نامعتبر و در تبدیل آرایه یا شیء مرزها را در نظر بگیرید.", "تمرین کاربردی: چند مقدار را با cast و settype تبدیل کنید و نتیجهٔ is_* را بررسی نمایید."],
        "<?php\n// PHP lesson 142: is_array()\n$result = is_array([1, 2]);\nif (is_array($result)) {\n    echo json_encode($result, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);\n} elseif (is_bool($result)) {\n    echo $result ? 'true' : 'false';\n} elseif ($result === null) {\n    echo 'null';\n} else {\n    echo $result;\n}\necho PHP_EOL;",
        "خروجی نمونه:\ntrue\nنکته: نمونهٔ درس «is_array()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای جلوگیری از تبدیل‌های غافلگیرکننده، در فایل‌های کاربردی از declare(strict_types=1) استفاده کنید.",
        "php");

    add(143,
        "is_object()",
        "این درس به موضوع «is_object()» در بخش سیستم نوع و تبدیل نوع می‌پردازد. اعلان نوع، type juggling، تبدیل خودکار و صریح، castها، settype، توابع is_*، strict_types و انواع عددی رشته‌ای را بررسی می‌کنید.",
        ["is_object(): نوع مقصد و رفتار تبدیل را قبل از اجرا مشخص کنید.", "is_object(): در تبدیل رشته به عدد مقدار نامعتبر و در تبدیل آرایه یا شیء مرزها را در نظر بگیرید.", "تمرین کاربردی: چند مقدار را با cast و settype تبدیل کنید و نتیجهٔ is_* را بررسی نمایید."],
        "<?php\n// PHP lesson 143: is_object()\n$result = is_object(new stdClass());\nif (is_array($result)) {\n    echo json_encode($result, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);\n} elseif (is_bool($result)) {\n    echo $result ? 'true' : 'false';\n} elseif ($result === null) {\n    echo 'null';\n} else {\n    echo $result;\n}\necho PHP_EOL;",
        "خروجی نمونه:\ntrue\nنکته: نمونهٔ درس «is_object()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای جلوگیری از تبدیل‌های غافلگیرکننده، در فایل‌های کاربردی از declare(strict_types=1) استفاده کنید.",
        "php");

    add(144,
        "is_null()",
        "این درس به موضوع «is_null()» در بخش سیستم نوع و تبدیل نوع می‌پردازد. اعلان نوع، type juggling، تبدیل خودکار و صریح، castها، settype، توابع is_*، strict_types و انواع عددی رشته‌ای را بررسی می‌کنید.",
        ["is_null(): نوع مقصد و رفتار تبدیل را قبل از اجرا مشخص کنید.", "is_null(): در تبدیل رشته به عدد مقدار نامعتبر و در تبدیل آرایه یا شیء مرزها را در نظر بگیرید.", "تمرین کاربردی: چند مقدار را با cast و settype تبدیل کنید و نتیجهٔ is_* را بررسی نمایید."],
        "<?php\n// PHP lesson 144: is_null()\n$result = is_null(null);\nif (is_array($result)) {\n    echo json_encode($result, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);\n} elseif (is_bool($result)) {\n    echo $result ? 'true' : 'false';\n} elseif ($result === null) {\n    echo 'null';\n} else {\n    echo $result;\n}\necho PHP_EOL;",
        "خروجی نمونه:\ntrue\nنکته: نمونهٔ درس «is_null()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای جلوگیری از تبدیل‌های غافلگیرکننده، در فایل‌های کاربردی از declare(strict_types=1) استفاده کنید.",
        "php");

    add(145,
        "is_numeric()",
        "این درس به موضوع «is_numeric()» در بخش سیستم نوع و تبدیل نوع می‌پردازد. اعلان نوع، type juggling، تبدیل خودکار و صریح، castها، settype، توابع is_*، strict_types و انواع عددی رشته‌ای را بررسی می‌کنید.",
        ["is_numeric(): نوع مقصد و رفتار تبدیل را قبل از اجرا مشخص کنید.", "is_numeric(): در تبدیل رشته به عدد مقدار نامعتبر و در تبدیل آرایه یا شیء مرزها را در نظر بگیرید.", "تمرین کاربردی: چند مقدار را با cast و settype تبدیل کنید و نتیجهٔ is_* را بررسی نمایید."],
        "<?php\n// PHP lesson 145: is_numeric()\n$result = is_numeric('3.14');\nif (is_array($result)) {\n    echo json_encode($result, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);\n} elseif (is_bool($result)) {\n    echo $result ? 'true' : 'false';\n} elseif ($result === null) {\n    echo 'null';\n} else {\n    echo $result;\n}\necho PHP_EOL;",
        "خروجی نمونه:\ntrue\nنکته: نمونهٔ درس «is_numeric()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای جلوگیری از تبدیل‌های غافلگیرکننده، در فایل‌های کاربردی از declare(strict_types=1) استفاده کنید.",
        "php");

    add(146,
        "is_callable()",
        "این درس به موضوع «is_callable()» در بخش سیستم نوع و تبدیل نوع می‌پردازد. اعلان نوع، type juggling، تبدیل خودکار و صریح، castها، settype، توابع is_*، strict_types و انواع عددی رشته‌ای را بررسی می‌کنید.",
        ["is_callable(): نوع مقصد و رفتار تبدیل را قبل از اجرا مشخص کنید.", "is_callable(): در تبدیل رشته به عدد مقدار نامعتبر و در تبدیل آرایه یا شیء مرزها را در نظر بگیرید.", "تمرین کاربردی: چند مقدار را با cast و settype تبدیل کنید و نتیجهٔ is_* را بررسی نمایید."],
        "<?php\n// PHP lesson 146: is_callable()\n$result = is_callable('strlen');\nif (is_array($result)) {\n    echo json_encode($result, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);\n} elseif (is_bool($result)) {\n    echo $result ? 'true' : 'false';\n} elseif ($result === null) {\n    echo 'null';\n} else {\n    echo $result;\n}\necho PHP_EOL;",
        "خروجی نمونه:\ntrue\nنکته: نمونهٔ درس «is_callable()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای جلوگیری از تبدیل‌های غافلگیرکننده، در فایل‌های کاربردی از declare(strict_types=1) استفاده کنید.",
        "php");

    add(147,
        "is_iterable()",
        "این درس به موضوع «is_iterable()» در بخش سیستم نوع و تبدیل نوع می‌پردازد. اعلان نوع، type juggling، تبدیل خودکار و صریح، castها، settype، توابع is_*، strict_types و انواع عددی رشته‌ای را بررسی می‌کنید.",
        ["is_iterable(): نوع مقصد و رفتار تبدیل را قبل از اجرا مشخص کنید.", "is_iterable(): در تبدیل رشته به عدد مقدار نامعتبر و در تبدیل آرایه یا شیء مرزها را در نظر بگیرید.", "تمرین کاربردی: چند مقدار را با cast و settype تبدیل کنید و نتیجهٔ is_* را بررسی نمایید."],
        "<?php\n// PHP lesson 147: is_iterable()\n$result = is_iterable([1, 2]);\nif (is_array($result)) {\n    echo json_encode($result, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);\n} elseif (is_bool($result)) {\n    echo $result ? 'true' : 'false';\n} elseif ($result === null) {\n    echo 'null';\n} else {\n    echo $result;\n}\necho PHP_EOL;",
        "خروجی نمونه:\ntrue\nنکته: نمونهٔ درس «is_iterable()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای جلوگیری از تبدیل‌های غافلگیرکننده، در فایل‌های کاربردی از declare(strict_types=1) استفاده کنید.",
        "php");

    add(148,
        "is_resource()",
        "این درس به موضوع «is_resource()» در بخش سیستم نوع و تبدیل نوع می‌پردازد. اعلان نوع، type juggling، تبدیل خودکار و صریح، castها، settype، توابع is_*، strict_types و انواع عددی رشته‌ای را بررسی می‌کنید.",
        ["is_resource(): نوع مقصد و رفتار تبدیل را قبل از اجرا مشخص کنید.", "is_resource(): در تبدیل رشته به عدد مقدار نامعتبر و در تبدیل آرایه یا شیء مرزها را در نظر بگیرید.", "تمرین کاربردی: چند مقدار را با cast و settype تبدیل کنید و نتیجهٔ is_* را بررسی نمایید."],
        "<?php\n// PHP lesson 148: is_resource()\n$stream = fopen('php://memory', 'r');\necho is_resource($stream) ? 'true' : 'false';\nfclose($stream);",
        "خروجی نمونه:\ntrue\nنکته: نمونهٔ درس «is_resource()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای جلوگیری از تبدیل‌های غافلگیرکننده، در فایل‌های کاربردی از declare(strict_types=1) استفاده کنید.",
        "php");

    add(149,
        "Strict Typing",
        "این درس به موضوع «Strict Typing» در بخش سیستم نوع و تبدیل نوع می‌پردازد. اعلان نوع، type juggling، تبدیل خودکار و صریح، castها، settype، توابع is_*، strict_types و انواع عددی رشته‌ای را بررسی می‌کنید.",
        ["Strict Typing: نوع مقصد و رفتار تبدیل را قبل از اجرا مشخص کنید.", "Strict Typing: در تبدیل رشته به عدد مقدار نامعتبر و در تبدیل آرایه یا شیء مرزها را در نظر بگیرید.", "تمرین کاربردی: چند مقدار را با cast و settype تبدیل کنید و نتیجهٔ is_* را بررسی نمایید."],
        "<?php\ndeclare(strict_types=1);\n// PHP lesson 149: Strict Typing\nfunction square(int $n): int {\n    return $n * $n;\n}\necho square(5);",
        "خروجی نمونه:\n25\nنکته: نمونهٔ درس «Strict Typing» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای جلوگیری از تبدیل‌های غافلگیرکننده، در فایل‌های کاربردی از declare(strict_types=1) استفاده کنید.",
        "php");

    add(150,
        "declare(strict_types=1)",
        "این درس به موضوع «declare(strict_types=1)» در بخش سیستم نوع و تبدیل نوع می‌پردازد. اعلان نوع، type juggling، تبدیل خودکار و صریح، castها، settype، توابع is_*، strict_types و انواع عددی رشته‌ای را بررسی می‌کنید.",
        ["declare(strict_types=1): نوع مقصد و رفتار تبدیل را قبل از اجرا مشخص کنید.", "declare(strict_types=1): در تبدیل رشته به عدد مقدار نامعتبر و در تبدیل آرایه یا شیء مرزها را در نظر بگیرید.", "تمرین کاربردی: چند مقدار را با cast و settype تبدیل کنید و نتیجهٔ is_* را بررسی نمایید."],
        "<?php\ndeclare(strict_types=1);\n// PHP lesson 150: declare(strict_types=1)\nfunction addInts(int $a, int $b): int { return $a + $b; }\ntry {\n    addInts('2', 3);\n} catch (TypeError $e) {\n    echo 'strict types rejected string';}",
        "خروجی نمونه:\nstrict types rejected string\nنکته: نمونهٔ درس «declare(strict_types=1)» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای جلوگیری از تبدیل‌های غافلگیرکننده، در فایل‌های کاربردی از declare(strict_types=1) استفاده کنید.",
        "php");

})();
