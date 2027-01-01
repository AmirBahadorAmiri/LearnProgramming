(function () {
    const add = phpGroup("35. PHP JSON and Data Serialization");

    add(816,
        "Introduction to JSON",
        "این درس به موضوع «Introduction to JSON» در بخش JSON و سریال‌سازی داده می‌پردازد. JSON و نحو و انواع آن، json_encode و json_decode و JSON_THROW_ON_ERROR و خطاها و گزینه‌ها و چاپ زیبا و Unicode، JsonSerializable و سریال‌سازی سفارشی، serialize و unserialize و امنیت آن و XML و best practiceها را یاد می‌گیرید.",
        ["Introduction to JSON: ساختار داده و نوع فرمت تبادل را قبل از سریال‌سازی مشخص کنید.", "Introduction to JSON: در unserialize هرگز دادهٔ نامعتمد را اجرا نکنید و برای JSON خطا را با exception یا بررسی last_error مدیریت نمایید.", "تمرین کاربردی: یک آرایه را به JSON تبدیل و با گزینهٔ مناسب دوباره decode کنید و خطای JSON نامعتبر را مدیریت نمایید."],
        "<?php\n// PHP lesson 816: Introduction to JSON\n$json = '{\"name\":\"Sara\",\"age\":25}';\n$data = json_decode($json, true);\necho $data['name'] . ' is ' . $data['age'];",
        "خروجی نمونه:\nSara is 25\nنکته: نمونهٔ درس «Introduction to JSON» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای APIها JSON را با ساختار مشخص و کلیدهای یکدست تولید کنید و دادهٔ حساس را حذف یا پوشانده نگه دارید.",
        "php");

    add(817,
        "JSON Syntax",
        "این درس به موضوع «JSON Syntax» در بخش JSON و سریال‌سازی داده می‌پردازد. JSON و نحو و انواع آن، json_encode و json_decode و JSON_THROW_ON_ERROR و خطاها و گزینه‌ها و چاپ زیبا و Unicode، JsonSerializable و سریال‌سازی سفارشی، serialize و unserialize و امنیت آن و XML و best practiceها را یاد می‌گیرید.",
        ["JSON Syntax: ساختار داده و نوع فرمت تبادل را قبل از سریال‌سازی مشخص کنید.", "JSON Syntax: در unserialize هرگز دادهٔ نامعتمد را اجرا نکنید و برای JSON خطا را با exception یا بررسی last_error مدیریت نمایید.", "تمرین کاربردی: یک آرایه را به JSON تبدیل و با گزینهٔ مناسب دوباره decode کنید و خطای JSON نامعتبر را مدیریت نمایید."],
        "<?php\n// PHP lesson 817: JSON Syntax\n$json = '{\"ok\":true,\"count\":2,\"items\":[\"a\",\"b\"],\"meta\":null}';\necho is_array(json_decode($json, true)) ? 'Valid JSON syntax' : 'Invalid JSON';",
        "خروجی نمونه:\nValid JSON syntax\nنکته: نمونهٔ درس «JSON Syntax» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای APIها JSON را با ساختار مشخص و کلیدهای یکدست تولید کنید و دادهٔ حساس را حذف یا پوشانده نگه دارید.",
        "php");

    add(818,
        "JSON Objects",
        "این درس به موضوع «JSON Objects» در بخش JSON و سریال‌سازی داده می‌پردازد. JSON و نحو و انواع آن، json_encode و json_decode و JSON_THROW_ON_ERROR و خطاها و گزینه‌ها و چاپ زیبا و Unicode، JsonSerializable و سریال‌سازی سفارشی، serialize و unserialize و امنیت آن و XML و best practiceها را یاد می‌گیرید.",
        ["JSON Objects: ساختار داده و نوع فرمت تبادل را قبل از سریال‌سازی مشخص کنید.", "JSON Objects: در unserialize هرگز دادهٔ نامعتمد را اجرا نکنید و برای JSON خطا را با exception یا بررسی last_error مدیریت نمایید.", "تمرین کاربردی: یک آرایه را به JSON تبدیل و با گزینهٔ مناسب دوباره decode کنید و خطای JSON نامعتبر را مدیریت نمایید."],
        "<?php\n// PHP lesson 818: JSON Objects\n$data = json_decode('{\"language\":\"PHP\",\"version\":8}', true);\necho $data['language'] . ' ' . $data['version'];",
        "خروجی نمونه:\nPHP 8\nنکته: نمونهٔ درس «JSON Objects» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای APIها JSON را با ساختار مشخص و کلیدهای یکدست تولید کنید و دادهٔ حساس را حذف یا پوشانده نگه دارید.",
        "php");

    add(819,
        "JSON Arrays",
        "این درس به موضوع «JSON Arrays» در بخش JSON و سریال‌سازی داده می‌پردازد. JSON و نحو و انواع آن، json_encode و json_decode و JSON_THROW_ON_ERROR و خطاها و گزینه‌ها و چاپ زیبا و Unicode، JsonSerializable و سریال‌سازی سفارشی، serialize و unserialize و امنیت آن و XML و best practiceها را یاد می‌گیرید.",
        ["JSON Arrays: ساختار داده و نوع فرمت تبادل را قبل از سریال‌سازی مشخص کنید.", "JSON Arrays: در unserialize هرگز دادهٔ نامعتمد را اجرا نکنید و برای JSON خطا را با exception یا بررسی last_error مدیریت نمایید.", "تمرین کاربردی: یک آرایه را به JSON تبدیل و با گزینهٔ مناسب دوباره decode کنید و خطای JSON نامعتبر را مدیریت نمایید."],
        "<?php\n// PHP lesson 819: JSON Arrays\n$items = json_decode('[\"PHP\",\"SQL\",\"JSON\"]', true);\necho implode(', ', $items);",
        "خروجی نمونه:\nPHP, SQL, JSON\nنکته: نمونهٔ درس «JSON Arrays» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای APIها JSON را با ساختار مشخص و کلیدهای یکدست تولید کنید و دادهٔ حساس را حذف یا پوشانده نگه دارید.",
        "php");

    add(820,
        "JSON Data Types",
        "این درس به موضوع «JSON Data Types» در بخش JSON و سریال‌سازی داده می‌پردازد. JSON و نحو و انواع آن، json_encode و json_decode و JSON_THROW_ON_ERROR و خطاها و گزینه‌ها و چاپ زیبا و Unicode، JsonSerializable و سریال‌سازی سفارشی، serialize و unserialize و امنیت آن و XML و best practiceها را یاد می‌گیرید.",
        ["JSON Data Types: ساختار داده و نوع فرمت تبادل را قبل از سریال‌سازی مشخص کنید.", "JSON Data Types: در unserialize هرگز دادهٔ نامعتمد را اجرا نکنید و برای JSON خطا را با exception یا بررسی last_error مدیریت نمایید.", "تمرین کاربردی: یک آرایه را به JSON تبدیل و با گزینهٔ مناسب دوباره decode کنید و خطای JSON نامعتبر را مدیریت نمایید."],
        "<?php\n// PHP lesson 820: JSON Data Types\n$data = json_decode('{\"s\":\"text\",\"n\":5,\"f\":1.5,\"b\":true,\"z\":null}', true);\nforeach ($data as $key => $value) {\n    echo $key . ':' . get_debug_type($value) . PHP_EOL;\n}",
        "خروجی نمونه:\ns:string\nn:int\nf:float\nb:bool\nz:null\nنکته: نمونهٔ درس «JSON Data Types» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای APIها JSON را با ساختار مشخص و کلیدهای یکدست تولید کنید و دادهٔ حساس را حذف یا پوشانده نگه دارید.",
        "php");

    add(821,
        "json_encode()",
        "این درس به موضوع «json_encode()» در بخش JSON و سریال‌سازی داده می‌پردازد. JSON و نحو و انواع آن، json_encode و json_decode و JSON_THROW_ON_ERROR و خطاها و گزینه‌ها و چاپ زیبا و Unicode، JsonSerializable و سریال‌سازی سفارشی، serialize و unserialize و امنیت آن و XML و best practiceها را یاد می‌گیرید.",
        ["json_encode(): ساختار داده و نوع فرمت تبادل را قبل از سریال‌سازی مشخص کنید.", "json_encode(): در unserialize هرگز دادهٔ نامعتمد را اجرا نکنید و برای JSON خطا را با exception یا بررسی last_error مدیریت نمایید.", "تمرین کاربردی: یک آرایه را به JSON تبدیل و با گزینهٔ مناسب دوباره decode کنید و خطای JSON نامعتبر را مدیریت نمایید."],
        "<?php\n// PHP lesson 821: json_encode()\necho json_encode(['name' => 'PHP', 'lessons' => 1470]);",
        "خروجی نمونه:\n{\"name\":\"PHP\",\"lessons\":1470}\nنکته: نمونهٔ درس «json_encode()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای APIها JSON را با ساختار مشخص و کلیدهای یکدست تولید کنید و دادهٔ حساس را حذف یا پوشانده نگه دارید.",
        "php");

    add(822,
        "json_decode()",
        "این درس به موضوع «json_decode()» در بخش JSON و سریال‌سازی داده می‌پردازد. JSON و نحو و انواع آن، json_encode و json_decode و JSON_THROW_ON_ERROR و خطاها و گزینه‌ها و چاپ زیبا و Unicode، JsonSerializable و سریال‌سازی سفارشی، serialize و unserialize و امنیت آن و XML و best practiceها را یاد می‌گیرید.",
        ["json_decode(): ساختار داده و نوع فرمت تبادل را قبل از سریال‌سازی مشخص کنید.", "json_decode(): در unserialize هرگز دادهٔ نامعتمد را اجرا نکنید و برای JSON خطا را با exception یا بررسی last_error مدیریت نمایید.", "تمرین کاربردی: یک آرایه را به JSON تبدیل و با گزینهٔ مناسب دوباره decode کنید و خطای JSON نامعتبر را مدیریت نمایید."],
        "<?php\n// PHP lesson 822: json_decode()\n$data = json_decode('{\"name\":\"PHP\"}', true);\necho $data['name'];",
        "خروجی نمونه:\nPHP\nنکته: نمونهٔ درس «json_decode()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای APIها JSON را با ساختار مشخص و کلیدهای یکدست تولید کنید و دادهٔ حساس را حذف یا پوشانده نگه دارید.",
        "php");

    add(823,
        "JSON_THROW_ON_ERROR",
        "این درس به موضوع «JSON_THROW_ON_ERROR» در بخش JSON و سریال‌سازی داده می‌پردازد. JSON و نحو و انواع آن، json_encode و json_decode و JSON_THROW_ON_ERROR و خطاها و گزینه‌ها و چاپ زیبا و Unicode، JsonSerializable و سریال‌سازی سفارشی، serialize و unserialize و امنیت آن و XML و best practiceها را یاد می‌گیرید.",
        ["JSON_THROW_ON_ERROR: ساختار داده و نوع فرمت تبادل را قبل از سریال‌سازی مشخص کنید.", "JSON_THROW_ON_ERROR: در unserialize هرگز دادهٔ نامعتمد را اجرا نکنید و برای JSON خطا را با exception یا بررسی last_error مدیریت نمایید.", "تمرین کاربردی: یک آرایه را به JSON تبدیل و با گزینهٔ مناسب دوباره decode کنید و خطای JSON نامعتبر را مدیریت نمایید."],
        "<?php\n// PHP lesson 823: JSON_THROW_ON_ERROR\ntry {\n    json_decode('{bad json}', false, 512, JSON_THROW_ON_ERROR);\n} catch (JsonException $e) {\n    echo 'JsonException caught';\n}",
        "خروجی نمونه:\nJsonException caught\nنکته: نمونهٔ درس «JSON_THROW_ON_ERROR» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای APIها JSON را با ساختار مشخص و کلیدهای یکدست تولید کنید و دادهٔ حساس را حذف یا پوشانده نگه دارید.",
        "php");

    add(824,
        "JSON Error Handling",
        "این درس به موضوع «JSON Error Handling» در بخش JSON و سریال‌سازی داده می‌پردازد. JSON و نحو و انواع آن، json_encode و json_decode و JSON_THROW_ON_ERROR و خطاها و گزینه‌ها و چاپ زیبا و Unicode، JsonSerializable و سریال‌سازی سفارشی، serialize و unserialize و امنیت آن و XML و best practiceها را یاد می‌گیرید.",
        ["JSON Error Handling: ساختار داده و نوع فرمت تبادل را قبل از سریال‌سازی مشخص کنید.", "JSON Error Handling: در unserialize هرگز دادهٔ نامعتمد را اجرا نکنید و برای JSON خطا را با exception یا بررسی last_error مدیریت نمایید.", "تمرین کاربردی: یک آرایه را به JSON تبدیل و با گزینهٔ مناسب دوباره decode کنید و خطای JSON نامعتبر را مدیریت نمایید."],
        "<?php\n// PHP lesson 824: JSON Error Handling\n$data = json_decode('{invalid');\necho $data === null && json_last_error() !== JSON_ERROR_NONE ? 'Invalid JSON handled' : 'Valid JSON';",
        "خروجی نمونه:\nInvalid JSON handled\nنکته: نمونهٔ درس «JSON Error Handling» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای APIها JSON را با ساختار مشخص و کلیدهای یکدست تولید کنید و دادهٔ حساس را حذف یا پوشانده نگه دارید.",
        "php");

    add(825,
        "json_last_error()",
        "این درس به موضوع «json_last_error()» در بخش JSON و سریال‌سازی داده می‌پردازد. JSON و نحو و انواع آن، json_encode و json_decode و JSON_THROW_ON_ERROR و خطاها و گزینه‌ها و چاپ زیبا و Unicode، JsonSerializable و سریال‌سازی سفارشی، serialize و unserialize و امنیت آن و XML و best practiceها را یاد می‌گیرید.",
        ["json_last_error(): ساختار داده و نوع فرمت تبادل را قبل از سریال‌سازی مشخص کنید.", "json_last_error(): در unserialize هرگز دادهٔ نامعتمد را اجرا نکنید و برای JSON خطا را با exception یا بررسی last_error مدیریت نمایید.", "تمرین کاربردی: یک آرایه را به JSON تبدیل و با گزینهٔ مناسب دوباره decode کنید و خطای JSON نامعتبر را مدیریت نمایید."],
        "<?php\n// PHP lesson 825: json_last_error()\njson_decode('{bad');\necho json_last_error() === JSON_ERROR_SYNTAX ? 'JSON_ERROR_SYNTAX' : 'other error';",
        "خروجی نمونه:\nJSON_ERROR_SYNTAX\nنکته: نمونهٔ درس «json_last_error()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای APIها JSON را با ساختار مشخص و کلیدهای یکدست تولید کنید و دادهٔ حساس را حذف یا پوشانده نگه دارید.",
        "php");

    add(826,
        "json_last_error_msg()",
        "این درس به موضوع «json_last_error_msg()» در بخش JSON و سریال‌سازی داده می‌پردازد. JSON و نحو و انواع آن، json_encode و json_decode و JSON_THROW_ON_ERROR و خطاها و گزینه‌ها و چاپ زیبا و Unicode، JsonSerializable و سریال‌سازی سفارشی، serialize و unserialize و امنیت آن و XML و best practiceها را یاد می‌گیرید.",
        ["json_last_error_msg(): ساختار داده و نوع فرمت تبادل را قبل از سریال‌سازی مشخص کنید.", "json_last_error_msg(): در unserialize هرگز دادهٔ نامعتمد را اجرا نکنید و برای JSON خطا را با exception یا بررسی last_error مدیریت نمایید.", "تمرین کاربردی: یک آرایه را به JSON تبدیل و با گزینهٔ مناسب دوباره decode کنید و خطای JSON نامعتبر را مدیریت نمایید."],
        "<?php\n// PHP lesson 826: json_last_error_msg()\njson_decode('{bad');\necho json_last_error_msg() !== '' ? 'Error message available' : 'No error';",
        "خروجی نمونه:\nError message available\nنکته: نمونهٔ درس «json_last_error_msg()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای APIها JSON را با ساختار مشخص و کلیدهای یکدست تولید کنید و دادهٔ حساس را حذف یا پوشانده نگه دارید.",
        "php");

    add(827,
        "JSON Options",
        "این درس به موضوع «JSON Options» در بخش JSON و سریال‌سازی داده می‌پردازد. JSON و نحو و انواع آن، json_encode و json_decode و JSON_THROW_ON_ERROR و خطاها و گزینه‌ها و چاپ زیبا و Unicode، JsonSerializable و سریال‌سازی سفارشی، serialize و unserialize و امنیت آن و XML و best practiceها را یاد می‌گیرید.",
        ["JSON Options: ساختار داده و نوع فرمت تبادل را قبل از سریال‌سازی مشخص کنید.", "JSON Options: در unserialize هرگز دادهٔ نامعتمد را اجرا نکنید و برای JSON خطا را با exception یا بررسی last_error مدیریت نمایید.", "تمرین کاربردی: یک آرایه را به JSON تبدیل و با گزینهٔ مناسب دوباره decode کنید و خطای JSON نامعتبر را مدیریت نمایید."],
        "<?php\n// PHP lesson 827: JSON Options\necho json_encode(['path' => 'a/b', 'text' => 'سلام'], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);",
        "خروجی نمونه:\n{\"path\":\"a/b\",\"text\":\"سلام\"}\nنکته: نمونهٔ درس «JSON Options» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای APIها JSON را با ساختار مشخص و کلیدهای یکدست تولید کنید و دادهٔ حساس را حذف یا پوشانده نگه دارید.",
        "php");

    add(828,
        "JSON Pretty Printing",
        "این درس به موضوع «JSON Pretty Printing» در بخش JSON و سریال‌سازی داده می‌پردازد. JSON و نحو و انواع آن، json_encode و json_decode و JSON_THROW_ON_ERROR و خطاها و گزینه‌ها و چاپ زیبا و Unicode، JsonSerializable و سریال‌سازی سفارشی، serialize و unserialize و امنیت آن و XML و best practiceها را یاد می‌گیرید.",
        ["JSON Pretty Printing: ساختار داده و نوع فرمت تبادل را قبل از سریال‌سازی مشخص کنید.", "JSON Pretty Printing: در unserialize هرگز دادهٔ نامعتمد را اجرا نکنید و برای JSON خطا را با exception یا بررسی last_error مدیریت نمایید.", "تمرین کاربردی: یک آرایه را به JSON تبدیل و با گزینهٔ مناسب دوباره decode کنید و خطای JSON نامعتبر را مدیریت نمایید."],
        "<?php\n// PHP lesson 828: JSON Pretty Printing\n$json = json_encode(['a' => 1, 'b' => [2, 3]], JSON_PRETTY_PRINT);\necho str_contains($json, \"\\n\") && str_contains($json, '    ') ? 'pretty printed' : 'compact';",
        "خروجی نمونه:\npretty printed\nنکته: نمونهٔ درس «JSON Pretty Printing» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای APIها JSON را با ساختار مشخص و کلیدهای یکدست تولید کنید و دادهٔ حساس را حذف یا پوشانده نگه دارید.",
        "php");

    add(829,
        "JSON Unicode Handling",
        "این درس به موضوع «JSON Unicode Handling» در بخش JSON و سریال‌سازی داده می‌پردازد. JSON و نحو و انواع آن، json_encode و json_decode و JSON_THROW_ON_ERROR و خطاها و گزینه‌ها و چاپ زیبا و Unicode، JsonSerializable و سریال‌سازی سفارشی، serialize و unserialize و امنیت آن و XML و best practiceها را یاد می‌گیرید.",
        ["JSON Unicode Handling: ساختار داده و نوع فرمت تبادل را قبل از سریال‌سازی مشخص کنید.", "JSON Unicode Handling: در unserialize هرگز دادهٔ نامعتمد را اجرا نکنید و برای JSON خطا را با exception یا بررسی last_error مدیریت نمایید.", "تمرین کاربردی: یک آرایه را به JSON تبدیل و با گزینهٔ مناسب دوباره decode کنید و خطای JSON نامعتبر را مدیریت نمایید."],
        "<?php\n// PHP lesson 829: JSON Unicode Handling\necho json_encode(['language' => 'سلام'], JSON_UNESCAPED_UNICODE);",
        "خروجی نمونه:\n{\"language\":\"سلام\"}\nنکته: نمونهٔ درس «JSON Unicode Handling» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای APIها JSON را با ساختار مشخص و کلیدهای یکدست تولید کنید و دادهٔ حساس را حذف یا پوشانده نگه دارید.",
        "php");

    add(830,
        "JSON Serialization",
        "این درس به موضوع «JSON Serialization» در بخش JSON و سریال‌سازی داده می‌پردازد. JSON و نحو و انواع آن، json_encode و json_decode و JSON_THROW_ON_ERROR و خطاها و گزینه‌ها و چاپ زیبا و Unicode، JsonSerializable و سریال‌سازی سفارشی، serialize و unserialize و امنیت آن و XML و best practiceها را یاد می‌گیرید.",
        ["JSON Serialization: ساختار داده و نوع فرمت تبادل را قبل از سریال‌سازی مشخص کنید.", "JSON Serialization: در unserialize هرگز دادهٔ نامعتمد را اجرا نکنید و برای JSON خطا را با exception یا بررسی last_error مدیریت نمایید.", "تمرین کاربردی: یک آرایه را به JSON تبدیل و با گزینهٔ مناسب دوباره decode کنید و خطای JSON نامعتبر را مدیریت نمایید."],
        "<?php\n// PHP lesson 830: JSON Serialization\nclass User implements JsonSerializable {\n    public function __construct(private string $name, private int $age) {}\n    public function jsonSerialize(): array { return ['name' => $this->name, 'age' => $this->age]; }\n}\necho json_encode(new User('Sara', 25));",
        "خروجی نمونه:\n{\"name\":\"Sara\",\"age\":25}\nنکته: نمونهٔ درس «JSON Serialization» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای APIها JSON را با ساختار مشخص و کلیدهای یکدست تولید کنید و دادهٔ حساس را حذف یا پوشانده نگه دارید.",
        "php");

    add(831,
        "JsonSerializable Interface",
        "این درس به موضوع «JsonSerializable Interface» در بخش JSON و سریال‌سازی داده می‌پردازد. JSON و نحو و انواع آن، json_encode و json_decode و JSON_THROW_ON_ERROR و خطاها و گزینه‌ها و چاپ زیبا و Unicode، JsonSerializable و سریال‌سازی سفارشی، serialize و unserialize و امنیت آن و XML و best practiceها را یاد می‌گیرید.",
        ["JsonSerializable Interface: ساختار داده و نوع فرمت تبادل را قبل از سریال‌سازی مشخص کنید.", "JsonSerializable Interface: در unserialize هرگز دادهٔ نامعتمد را اجرا نکنید و برای JSON خطا را با exception یا بررسی last_error مدیریت نمایید.", "تمرین کاربردی: یک آرایه را به JSON تبدیل و با گزینهٔ مناسب دوباره decode کنید و خطای JSON نامعتبر را مدیریت نمایید."],
        "<?php\n// PHP lesson 831: JsonSerializable Interface\nclass Product implements JsonSerializable {\n    public function __construct(public string $name) {}\n    public function jsonSerialize(): mixed { return ['product' => $this->name]; }\n}\necho json_encode(new Product('Book'));",
        "خروجی نمونه:\n{\"product\":\"Book\"}\nنکته: نمونهٔ درس «JsonSerializable Interface» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای APIها JSON را با ساختار مشخص و کلیدهای یکدست تولید کنید و دادهٔ حساس را حذف یا پوشانده نگه دارید.",
        "php");

    add(832,
        "Custom JSON Serialization",
        "این درس به موضوع «Custom JSON Serialization» در بخش JSON و سریال‌سازی داده می‌پردازد. JSON و نحو و انواع آن، json_encode و json_decode و JSON_THROW_ON_ERROR و خطاها و گزینه‌ها و چاپ زیبا و Unicode، JsonSerializable و سریال‌سازی سفارشی، serialize و unserialize و امنیت آن و XML و best practiceها را یاد می‌گیرید.",
        ["Custom JSON Serialization: ساختار داده و نوع فرمت تبادل را قبل از سریال‌سازی مشخص کنید.", "Custom JSON Serialization: در unserialize هرگز دادهٔ نامعتمد را اجرا نکنید و برای JSON خطا را با exception یا بررسی last_error مدیریت نمایید.", "تمرین کاربردی: یک آرایه را به JSON تبدیل و با گزینهٔ مناسب دوباره decode کنید و خطای JSON نامعتبر را مدیریت نمایید."],
        "<?php\n// PHP lesson 832: Custom JSON Serialization\n$data = ['password' => 'secret', 'user' => 'Sara'];\nunset($data['password']);\necho json_encode(['user' => $data['user']]);",
        "خروجی نمونه:\n{\"user\":\"Sara\"}\nنکته: نمونهٔ درس «Custom JSON Serialization» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای APIها JSON را با ساختار مشخص و کلیدهای یکدست تولید کنید و دادهٔ حساس را حذف یا پوشانده نگه دارید.",
        "php");

    add(833,
        "Object Serialization",
        "این درس به موضوع «Object Serialization» در بخش JSON و سریال‌سازی داده می‌پردازد. JSON و نحو و انواع آن، json_encode و json_decode و JSON_THROW_ON_ERROR و خطاها و گزینه‌ها و چاپ زیبا و Unicode، JsonSerializable و سریال‌سازی سفارشی، serialize و unserialize و امنیت آن و XML و best practiceها را یاد می‌گیرید.",
        ["Object Serialization: ساختار داده و نوع فرمت تبادل را قبل از سریال‌سازی مشخص کنید.", "Object Serialization: در unserialize هرگز دادهٔ نامعتمد را اجرا نکنید و برای JSON خطا را با exception یا بررسی last_error مدیریت نمایید.", "تمرین کاربردی: یک آرایه را به JSON تبدیل و با گزینهٔ مناسب دوباره decode کنید و خطای JSON نامعتبر را مدیریت نمایید."],
        "<?php\n// PHP lesson 833: Object Serialization\n$object = new stdClass();\n$object->name = 'Sara';\n$restored = unserialize(serialize($object));\necho $restored->name;",
        "خروجی نمونه:\nSara\nنکته: نمونهٔ درس «Object Serialization» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای APIها JSON را با ساختار مشخص و کلیدهای یکدست تولید کنید و دادهٔ حساس را حذف یا پوشانده نگه دارید.",
        "php");

    add(834,
        "serialize()",
        "این درس به موضوع «serialize()» در بخش JSON و سریال‌سازی داده می‌پردازد. JSON و نحو و انواع آن، json_encode و json_decode و JSON_THROW_ON_ERROR و خطاها و گزینه‌ها و چاپ زیبا و Unicode، JsonSerializable و سریال‌سازی سفارشی، serialize و unserialize و امنیت آن و XML و best practiceها را یاد می‌گیرید.",
        ["serialize(): ساختار داده و نوع فرمت تبادل را قبل از سریال‌سازی مشخص کنید.", "serialize(): در unserialize هرگز دادهٔ نامعتمد را اجرا نکنید و برای JSON خطا را با exception یا بررسی last_error مدیریت نمایید.", "تمرین کاربردی: یک آرایه را به JSON تبدیل و با گزینهٔ مناسب دوباره decode کنید و خطای JSON نامعتبر را مدیریت نمایید."],
        "<?php\n// PHP lesson 834: serialize()\n$serialized = serialize(['a' => 1, 'b' => 2]);\necho str_starts_with($serialized, 'a:2:') ? 'array serialized' : 'unexpected format';",
        "خروجی نمونه:\narray serialized\nنکته: نمونهٔ درس «serialize()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای APIها JSON را با ساختار مشخص و کلیدهای یکدست تولید کنید و دادهٔ حساس را حذف یا پوشانده نگه دارید.",
        "php");

    add(835,
        "unserialize()",
        "این درس به موضوع «unserialize()» در بخش JSON و سریال‌سازی داده می‌پردازد. JSON و نحو و انواع آن، json_encode و json_decode و JSON_THROW_ON_ERROR و خطاها و گزینه‌ها و چاپ زیبا و Unicode، JsonSerializable و سریال‌سازی سفارشی، serialize و unserialize و امنیت آن و XML و best practiceها را یاد می‌گیرید.",
        ["unserialize(): ساختار داده و نوع فرمت تبادل را قبل از سریال‌سازی مشخص کنید.", "unserialize(): در unserialize هرگز دادهٔ نامعتمد را اجرا نکنید و برای JSON خطا را با exception یا بررسی last_error مدیریت نمایید.", "تمرین کاربردی: یک آرایه را به JSON تبدیل و با گزینهٔ مناسب دوباره decode کنید و خطای JSON نامعتبر را مدیریت نمایید."],
        "<?php\n// PHP lesson 835: unserialize()\n$data = unserialize('a:2:{s:1:\"a\";i:1;s:1:\"b\";i:2;}');\necho $data['a'] + $data['b'];",
        "خروجی نمونه:\n3\nنکته: نمونهٔ درس «unserialize()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای APIها JSON را با ساختار مشخص و کلیدهای یکدست تولید کنید و دادهٔ حساس را حذف یا پوشانده نگه دارید.",
        "php");

    add(836,
        "Serialization Security",
        "این درس به موضوع «Serialization Security» در بخش JSON و سریال‌سازی داده می‌پردازد. JSON و نحو و انواع آن، json_encode و json_decode و JSON_THROW_ON_ERROR و خطاها و گزینه‌ها و چاپ زیبا و Unicode، JsonSerializable و سریال‌سازی سفارشی، serialize و unserialize و امنیت آن و XML و best practiceها را یاد می‌گیرید.",
        ["Serialization Security: ساختار داده و نوع فرمت تبادل را قبل از سریال‌سازی مشخص کنید.", "Serialization Security: در unserialize هرگز دادهٔ نامعتمد را اجرا نکنید و برای JSON خطا را با exception یا بررسی last_error مدیریت نمایید.", "تمرین کاربردی: یک آرایه را به JSON تبدیل و با گزینهٔ مناسب دوباره decode کنید و خطای JSON نامعتبر را مدیریت نمایید."],
        "<?php\n// PHP lesson 836: Serialization Security\n$data = json_decode('{\"name\":\"Sara\",\"role\":\"user\"}', true, 512, JSON_THROW_ON_ERROR);\nunset($data['role']);\necho json_encode($data);",
        "خروجی نمونه:\n{\"name\":\"Sara\"}\nنکته: نمونهٔ درس «Serialization Security» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای APIها JSON را با ساختار مشخص و کلیدهای یکدست تولید کنید و دادهٔ حساس را حذف یا پوشانده نگه دارید.",
        "php");

    add(837,
        "Data Interchange Formats",
        "این درس به موضوع «Data Interchange Formats» در بخش JSON و سریال‌سازی داده می‌پردازد. JSON و نحو و انواع آن، json_encode و json_decode و JSON_THROW_ON_ERROR و خطاها و گزینه‌ها و چاپ زیبا و Unicode، JsonSerializable و سریال‌سازی سفارشی، serialize و unserialize و امنیت آن و XML و best practiceها را یاد می‌گیرید.",
        ["Data Interchange Formats: ساختار داده و نوع فرمت تبادل را قبل از سریال‌سازی مشخص کنید.", "Data Interchange Formats: در unserialize هرگز دادهٔ نامعتمد را اجرا نکنید و برای JSON خطا را با exception یا بررسی last_error مدیریت نمایید.", "تمرین کاربردی: یک آرایه را به JSON تبدیل و با گزینهٔ مناسب دوباره decode کنید و خطای JSON نامعتبر را مدیریت نمایید."],
        "<?php\n// PHP lesson 837: Data Interchange Formats\n$formats = ['JSON', 'XML', 'CSV'];\necho implode(', ', $formats) . ' support structured data exchange';",
        "خروجی نمونه:\nJSON, XML, CSV support structured data exchange\nنکته: نمونهٔ درس «Data Interchange Formats» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای APIها JSON را با ساختار مشخص و کلیدهای یکدست تولید کنید و دادهٔ حساس را حذف یا پوشانده نگه دارید.",
        "php");

    add(838,
        "PHP and JSON APIs",
        "این درس به موضوع «PHP and JSON APIs» در بخش JSON و سریال‌سازی داده می‌پردازد. JSON و نحو و انواع آن، json_encode و json_decode و JSON_THROW_ON_ERROR و خطاها و گزینه‌ها و چاپ زیبا و Unicode، JsonSerializable و سریال‌سازی سفارشی، serialize و unserialize و امنیت آن و XML و best practiceها را یاد می‌گیرید.",
        ["PHP and JSON APIs: ساختار داده و نوع فرمت تبادل را قبل از سریال‌سازی مشخص کنید.", "PHP and JSON APIs: در unserialize هرگز دادهٔ نامعتمد را اجرا نکنید و برای JSON خطا را با exception یا بررسی last_error مدیریت نمایید.", "تمرین کاربردی: یک آرایه را به JSON تبدیل و با گزینهٔ مناسب دوباره decode کنید و خطای JSON نامعتبر را مدیریت نمایید."],
        "<?php\n// PHP lesson 838: PHP and JSON APIs\nheader('Content-Type: application/json; charset=UTF-8');\n$response = ['status' => 'success', 'data' => ['language' => 'PHP']];\necho json_encode($response);",
        "خروجی نمونه:\n{\"status\":\"success\",\"data\":{\"language\":\"PHP\"}}\nنکته: نمونهٔ درس «PHP and JSON APIs» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای APIها JSON را با ساختار مشخص و کلیدهای یکدست تولید کنید و دادهٔ حساس را حذف یا پوشانده نگه دارید.",
        "php");

    add(839,
        "PHP and XML Serialization",
        "این درس به موضوع «PHP and XML Serialization» در بخش JSON و سریال‌سازی داده می‌پردازد. JSON و نحو و انواع آن، json_encode و json_decode و JSON_THROW_ON_ERROR و خطاها و گزینه‌ها و چاپ زیبا و Unicode، JsonSerializable و سریال‌سازی سفارشی، serialize و unserialize و امنیت آن و XML و best practiceها را یاد می‌گیرید.",
        ["PHP and XML Serialization: ساختار داده و نوع فرمت تبادل را قبل از سریال‌سازی مشخص کنید.", "PHP and XML Serialization: در unserialize هرگز دادهٔ نامعتمد را اجرا نکنید و برای JSON خطا را با exception یا بررسی last_error مدیریت نمایید.", "تمرین کاربردی: یک آرایه را به JSON تبدیل و با گزینهٔ مناسب دوباره decode کنید و خطای JSON نامعتبر را مدیریت نمایید."],
        "<?php\n// PHP lesson 839: PHP and XML Serialization\n$xml = new SimpleXMLElement('<user/>');\n$xml->addChild('name', 'Sara');\necho trim($xml->asXML());",
        "خروجی نمونه:\n<?xml version=\"1.0\"?>\n<user><name>Sara</name></user>\nنکته: نمونهٔ درس «PHP and XML Serialization» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای APIها JSON را با ساختار مشخص و کلیدهای یکدست تولید کنید و دادهٔ حساس را حذف یا پوشانده نگه دارید.",
        "php");

    add(840,
        "Serialization Best Practices",
        "این درس به موضوع «Serialization Best Practices» در بخش JSON و سریال‌سازی داده می‌پردازد. JSON و نحو و انواع آن، json_encode و json_decode و JSON_THROW_ON_ERROR و خطاها و گزینه‌ها و چاپ زیبا و Unicode، JsonSerializable و سریال‌سازی سفارشی، serialize و unserialize و امنیت آن و XML و best practiceها را یاد می‌گیرید.",
        ["Serialization Best Practices: ساختار داده و نوع فرمت تبادل را قبل از سریال‌سازی مشخص کنید.", "Serialization Best Practices: در unserialize هرگز دادهٔ نامعتمد را اجرا نکنید و برای JSON خطا را با exception یا بررسی last_error مدیریت نمایید.", "تمرین کاربردی: یک آرایه را به JSON تبدیل و با گزینهٔ مناسب دوباره decode کنید و خطای JSON نامعتبر را مدیریت نمایید."],
        "<?php\n// PHP lesson 840: Serialization Best Practices\n$data = ['name' => 'Sara', 'role' => 'admin'];\nunset($data['role']);\necho json_encode($data, JSON_THROW_ON_ERROR | JSON_UNESCAPED_UNICODE);",
        "خروجی نمونه:\n{\"name\":\"Sara\"}\nنکته: نمونهٔ درس «Serialization Best Practices» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای APIها JSON را با ساختار مشخص و کلیدهای یکدست تولید کنید و دادهٔ حساس را حذف یا پوشانده نگه دارید.",
        "php");

})();
