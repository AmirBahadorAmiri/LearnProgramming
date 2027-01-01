(function () {
    const add = phpGroup("12. PHP Loops and Iteration");

    add(256,
        "Introduction to Loops",
        "این درس به موضوع «Introduction to Loops» در بخش حلقه‌ها و تکرار می‌پردازد. while، do-while، for، foreach، حلقه‌های تودرتو، حلقهٔ بی‌نهایت، break و continue، پیمایش آرایه و شیء و iterable و نحو جایگزین را یاد می‌گیرید.",
        ["Introduction to Loops: شرط پایان و تغییر متغیر حلقه را قبل از اجرا مشخص کنید.", "Introduction to Loops: در foreach تفاوت مقدار و مرجع و رفتار با آرایه‌های انجمنی را در نظر بگیرید.", "تمرین کاربردی: یک آرایه را با foreach پیمایش کنید و با break و continue جریان را کنترل نمایید."],
        "<?php\n// PHP lesson 256: Introduction to Loops\n$total = 0;\nfor ($i = 1; $i <= 5; $i++) {\n    $total += $i;\n}\necho $total;",
        "خروجی نمونه:\n15\nنکته: نمونهٔ درس «Introduction to Loops» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از تغییر آرایه در حین foreach با مرجع پرهیز کنید و برای حلقه‌های تودرتو برچسب یا ساختار تابعی مناسب انتخاب کنید.",
        "php");

    add(257,
        "while Loop",
        "این درس به موضوع «while Loop» در بخش حلقه‌ها و تکرار می‌پردازد. while، do-while، for، foreach، حلقه‌های تودرتو، حلقهٔ بی‌نهایت، break و continue، پیمایش آرایه و شیء و iterable و نحو جایگزین را یاد می‌گیرید.",
        ["while Loop: شرط پایان و تغییر متغیر حلقه را قبل از اجرا مشخص کنید.", "while Loop: در foreach تفاوت مقدار و مرجع و رفتار با آرایه‌های انجمنی را در نظر بگیرید.", "تمرین کاربردی: یک آرایه را با foreach پیمایش کنید و با break و continue جریان را کنترل نمایید."],
        "<?php\n// PHP lesson 257: while Loop\n$i = 1;\nwhile ($i <= 4) {\n    echo $i . ' ';\n    $i++;\n}",
        "خروجی نمونه:\n1 2 3 4\nنکته: نمونهٔ درس «while Loop» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از تغییر آرایه در حین foreach با مرجع پرهیز کنید و برای حلقه‌های تودرتو برچسب یا ساختار تابعی مناسب انتخاب کنید.",
        "php");

    add(258,
        "do...while Loop",
        "این درس به موضوع «do...while Loop» در بخش حلقه‌ها و تکرار می‌پردازد. while، do-while، for، foreach، حلقه‌های تودرتو، حلقهٔ بی‌نهایت، break و continue، پیمایش آرایه و شیء و iterable و نحو جایگزین را یاد می‌گیرید.",
        ["do...while Loop: شرط پایان و تغییر متغیر حلقه را قبل از اجرا مشخص کنید.", "do...while Loop: در foreach تفاوت مقدار و مرجع و رفتار با آرایه‌های انجمنی را در نظر بگیرید.", "تمرین کاربردی: یک آرایه را با foreach پیمایش کنید و با break و continue جریان را کنترل نمایید."],
        "<?php\n// PHP lesson 258: do...while Loop\n$i = 1;\nwhile ($i <= 4) {\n    echo $i . ' ';\n    $i++;\n}",
        "خروجی نمونه:\n1 2 3 4\nنکته: نمونهٔ درس «do...while Loop» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از تغییر آرایه در حین foreach با مرجع پرهیز کنید و برای حلقه‌های تودرتو برچسب یا ساختار تابعی مناسب انتخاب کنید.",
        "php");

    add(259,
        "for Loop",
        "این درس به موضوع «for Loop» در بخش حلقه‌ها و تکرار می‌پردازد. while، do-while، for، foreach، حلقه‌های تودرتو، حلقهٔ بی‌نهایت، break و continue، پیمایش آرایه و شیء و iterable و نحو جایگزین را یاد می‌گیرید.",
        ["for Loop: شرط پایان و تغییر متغیر حلقه را قبل از اجرا مشخص کنید.", "for Loop: در foreach تفاوت مقدار و مرجع و رفتار با آرایه‌های انجمنی را در نظر بگیرید.", "تمرین کاربردی: یک آرایه را با foreach پیمایش کنید و با break و continue جریان را کنترل نمایید."],
        "<?php\n// PHP lesson 259: for Loop\nfor ($i = 0; $i < 5; $i++) {\n    echo $i . ' ';\n}",
        "خروجی نمونه:\n0 1 2 3 4\nنکته: نمونهٔ درس «for Loop» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از تغییر آرایه در حین foreach با مرجع پرهیز کنید و برای حلقه‌های تودرتو برچسب یا ساختار تابعی مناسب انتخاب کنید.",
        "php");

    add(260,
        "foreach Loop",
        "این درس به موضوع «foreach Loop» در بخش حلقه‌ها و تکرار می‌پردازد. while، do-while، for، foreach، حلقه‌های تودرتو، حلقهٔ بی‌نهایت، break و continue، پیمایش آرایه و شیء و iterable و نحو جایگزین را یاد می‌گیرید.",
        ["foreach Loop: شرط پایان و تغییر متغیر حلقه را قبل از اجرا مشخص کنید.", "foreach Loop: در foreach تفاوت مقدار و مرجع و رفتار با آرایه‌های انجمنی را در نظر بگیرید.", "تمرین کاربردی: یک آرایه را با foreach پیمایش کنید و با break و continue جریان را کنترل نمایید."],
        "<?php\n// PHP lesson 260: foreach Loop\nforeach (['PHP', 'SQL'] as $item) {\n    echo $item . ' ';\n}",
        "خروجی نمونه:\nPHP SQL\nنکته: نمونهٔ درس «foreach Loop» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از تغییر آرایه در حین foreach با مرجع پرهیز کنید و برای حلقه‌های تودرتو برچسب یا ساختار تابعی مناسب انتخاب کنید.",
        "php");

    add(261,
        "Nested Loops",
        "این درس به موضوع «Nested Loops» در بخش حلقه‌ها و تکرار می‌پردازد. while، do-while، for، foreach، حلقه‌های تودرتو، حلقهٔ بی‌نهایت، break و continue، پیمایش آرایه و شیء و iterable و نحو جایگزین را یاد می‌گیرید.",
        ["Nested Loops: شرط پایان و تغییر متغیر حلقه را قبل از اجرا مشخص کنید.", "Nested Loops: در foreach تفاوت مقدار و مرجع و رفتار با آرایه‌های انجمنی را در نظر بگیرید.", "تمرین کاربردی: یک آرایه را با foreach پیمایش کنید و با break و continue جریان را کنترل نمایید."],
        "<?php\n// PHP lesson 261: Nested Loops\nfor ($i = 1; $i <= 2; $i++) {\n    for ($j = 1; $j <= 2; $j++) {\n        echo \"$i-$j \";\n    }\n}",
        "خروجی نمونه:\n1-1 1-2 2-1 2-2\nنکته: نمونهٔ درس «Nested Loops» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از تغییر آرایه در حین foreach با مرجع پرهیز کنید و برای حلقه‌های تودرتو برچسب یا ساختار تابعی مناسب انتخاب کنید.",
        "php");

    add(262,
        "Infinite Loops",
        "این درس به موضوع «Infinite Loops» در بخش حلقه‌ها و تکرار می‌پردازد. while، do-while، for، foreach، حلقه‌های تودرتو، حلقهٔ بی‌نهایت، break و continue، پیمایش آرایه و شیء و iterable و نحو جایگزین را یاد می‌گیرید.",
        ["Infinite Loops: شرط پایان و تغییر متغیر حلقه را قبل از اجرا مشخص کنید.", "Infinite Loops: در foreach تفاوت مقدار و مرجع و رفتار با آرایه‌های انجمنی را در نظر بگیرید.", "تمرین کاربردی: یک آرایه را با foreach پیمایش کنید و با break و continue جریان را کنترل نمایید."],
        "<?php\n// PHP lesson 262: Infinite Loops\n$count = 0;\nwhile (true) {\n    $count++;\n    if ($count === 3) {\n        break;\n    }\n}\necho \"Stopped after $count\";",
        "خروجی نمونه:\nStopped after 3\nنکته: نمونهٔ درس «Infinite Loops» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از تغییر آرایه در حین foreach با مرجع پرهیز کنید و برای حلقه‌های تودرتو برچسب یا ساختار تابعی مناسب انتخاب کنید.",
        "php");

    add(263,
        "break Statement",
        "این درس به موضوع «break Statement» در بخش حلقه‌ها و تکرار می‌پردازد. while، do-while، for، foreach، حلقه‌های تودرتو، حلقهٔ بی‌نهایت، break و continue، پیمایش آرایه و شیء و iterable و نحو جایگزین را یاد می‌گیرید.",
        ["break Statement: شرط پایان و تغییر متغیر حلقه را قبل از اجرا مشخص کنید.", "break Statement: در foreach تفاوت مقدار و مرجع و رفتار با آرایه‌های انجمنی را در نظر بگیرید.", "تمرین کاربردی: یک آرایه را با foreach پیمایش کنید و با break و continue جریان را کنترل نمایید."],
        "<?php\n// PHP lesson 263: break Statement\nforeach ([1, 2, 3, 4] as $n) {\n    if ($n === 3) {\n        break;\n    }\n    echo $n . ' ';\n}",
        "خروجی نمونه:\n1 2\nنکته: نمونهٔ درس «break Statement» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از تغییر آرایه در حین foreach با مرجع پرهیز کنید و برای حلقه‌های تودرتو برچسب یا ساختار تابعی مناسب انتخاب کنید.",
        "php");

    add(264,
        "continue Statement",
        "این درس به موضوع «continue Statement» در بخش حلقه‌ها و تکرار می‌پردازد. while، do-while، for، foreach، حلقه‌های تودرتو، حلقهٔ بی‌نهایت، break و continue، پیمایش آرایه و شیء و iterable و نحو جایگزین را یاد می‌گیرید.",
        ["continue Statement: شرط پایان و تغییر متغیر حلقه را قبل از اجرا مشخص کنید.", "continue Statement: در foreach تفاوت مقدار و مرجع و رفتار با آرایه‌های انجمنی را در نظر بگیرید.", "تمرین کاربردی: یک آرایه را با foreach پیمایش کنید و با break و continue جریان را کنترل نمایید."],
        "<?php\n// PHP lesson 264: continue Statement\nforeach ([1, 2, 3, 4] as $n) {\n    if ($n % 2 === 0) {\n        continue;\n    }\n    echo $n . ' ';\n}",
        "خروجی نمونه:\n1 3\nنکته: نمونهٔ درس «continue Statement» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از تغییر آرایه در حین foreach با مرجع پرهیز کنید و برای حلقه‌های تودرتو برچسب یا ساختار تابعی مناسب انتخاب کنید.",
        "php");

    add(265,
        "Labeled Loop Control",
        "این درس به موضوع «Labeled Loop Control» در بخش حلقه‌ها و تکرار می‌پردازد. while، do-while، for، foreach، حلقه‌های تودرتو، حلقهٔ بی‌نهایت، break و continue، پیمایش آرایه و شیء و iterable و نحو جایگزین را یاد می‌گیرید.",
        ["Labeled Loop Control: شرط پایان و تغییر متغیر حلقه را قبل از اجرا مشخص کنید.", "Labeled Loop Control: در foreach تفاوت مقدار و مرجع و رفتار با آرایه‌های انجمنی را در نظر بگیرید.", "تمرین کاربردی: یک آرایه را با foreach پیمایش کنید و با break و continue جریان را کنترل نمایید."],
        "<?php\n// PHP lesson 265: Labeled Loop Control\n$found = false;\nfor ($i = 1; $i <= 3 && !$found; $i++) {\n    for ($j = 1; $j <= 3; $j++) {\n        if ($i * $j === 4) {\n            echo \"Found at $i x $j\";\n            $found = true;\n            break;\n        }\n    }\n}",
        "خروجی نمونه:\nFound at 2 x 2\nنکته: نمونهٔ درس «Labeled Loop Control» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از تغییر آرایه در حین foreach با مرجع پرهیز کنید و برای حلقه‌های تودرتو برچسب یا ساختار تابعی مناسب انتخاب کنید.",
        "php");

    add(266,
        "Looping through Arrays",
        "این درس به موضوع «Looping through Arrays» در بخش حلقه‌ها و تکرار می‌پردازد. while، do-while، for، foreach، حلقه‌های تودرتو، حلقهٔ بی‌نهایت، break و continue، پیمایش آرایه و شیء و iterable و نحو جایگزین را یاد می‌گیرید.",
        ["Looping through Arrays: شرط پایان و تغییر متغیر حلقه را قبل از اجرا مشخص کنید.", "Looping through Arrays: در foreach تفاوت مقدار و مرجع و رفتار با آرایه‌های انجمنی را در نظر بگیرید.", "تمرین کاربردی: یک آرایه را با foreach پیمایش کنید و با break و continue جریان را کنترل نمایید."],
        "<?php\n// PHP lesson 266: Looping through Arrays\n$fruits = ['apple', 'banana', 'cherry'];\nforeach ($fruits as $fruit) {\n    echo $fruit . PHP_EOL;\n}",
        "خروجی نمونه:\napple\nbanana\ncherry\nنکته: نمونهٔ درس «Looping through Arrays» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از تغییر آرایه در حین foreach با مرجع پرهیز کنید و برای حلقه‌های تودرتو برچسب یا ساختار تابعی مناسب انتخاب کنید.",
        "php");

    add(267,
        "Looping through Associative Arrays",
        "این درس به موضوع «Looping through Associative Arrays» در بخش حلقه‌ها و تکرار می‌پردازد. while، do-while، for، foreach، حلقه‌های تودرتو، حلقهٔ بی‌نهایت، break و continue، پیمایش آرایه و شیء و iterable و نحو جایگزین را یاد می‌گیرید.",
        ["Looping through Associative Arrays: شرط پایان و تغییر متغیر حلقه را قبل از اجرا مشخص کنید.", "Looping through Associative Arrays: در foreach تفاوت مقدار و مرجع و رفتار با آرایه‌های انجمنی را در نظر بگیرید.", "تمرین کاربردی: یک آرایه را با foreach پیمایش کنید و با break و continue جریان را کنترل نمایید."],
        "<?php\n// PHP lesson 267: Looping through Associative Arrays\nforeach (['name' => 'Sara', 'lang' => 'PHP'] as $key => $value) {\n    echo \"$key: $value\" . PHP_EOL;\n}",
        "خروجی نمونه:\nname: Sara\nlang: PHP\nنکته: نمونهٔ درس «Looping through Associative Arrays» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از تغییر آرایه در حین foreach با مرجع پرهیز کنید و برای حلقه‌های تودرتو برچسب یا ساختار تابعی مناسب انتخاب کنید.",
        "php");

    add(268,
        "Looping through Objects",
        "این درس به موضوع «Looping through Objects» در بخش حلقه‌ها و تکرار می‌پردازد. while، do-while، for، foreach، حلقه‌های تودرتو، حلقهٔ بی‌نهایت، break و continue، پیمایش آرایه و شیء و iterable و نحو جایگزین را یاد می‌گیرید.",
        ["Looping through Objects: شرط پایان و تغییر متغیر حلقه را قبل از اجرا مشخص کنید.", "Looping through Objects: در foreach تفاوت مقدار و مرجع و رفتار با آرایه‌های انجمنی را در نظر بگیرید.", "تمرین کاربردی: یک آرایه را با foreach پیمایش کنید و با break و continue جریان را کنترل نمایید."],
        "<?php\n// PHP lesson 268: Looping through Objects\n$user = (object) ['name' => 'Sara', 'age' => 25];\nforeach ($user as $key => $value) {\n    echo \"$key = $value\" . PHP_EOL;\n}",
        "خروجی نمونه:\nname = Sara\nage = 25\nنکته: نمونهٔ درس «Looping through Objects» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از تغییر آرایه در حین foreach با مرجع پرهیز کنید و برای حلقه‌های تودرتو برچسب یا ساختار تابعی مناسب انتخاب کنید.",
        "php");

    add(269,
        "Iterating over Iterables",
        "این درس به موضوع «Iterating over Iterables» در بخش حلقه‌ها و تکرار می‌پردازد. while، do-while، for، foreach، حلقه‌های تودرتو، حلقهٔ بی‌نهایت، break و continue، پیمایش آرایه و شیء و iterable و نحو جایگزین را یاد می‌گیرید.",
        ["Iterating over Iterables: شرط پایان و تغییر متغیر حلقه را قبل از اجرا مشخص کنید.", "Iterating over Iterables: در foreach تفاوت مقدار و مرجع و رفتار با آرایه‌های انجمنی را در نظر بگیرید.", "تمرین کاربردی: یک آرایه را با foreach پیمایش کنید و با break و continue جریان را کنترل نمایید."],
        "<?php\n// PHP lesson 269: Iterating over Iterables\nfunction dump(iterable $items): void {\n    foreach ($items as $item) {\n        echo $item . ' ';\n    }\n}\ndump(new ArrayIterator(['a', 'b']));",
        "خروجی نمونه:\na b \nنکته: نمونهٔ درس «Iterating over Iterables» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از تغییر آرایه در حین foreach با مرجع پرهیز کنید و برای حلقه‌های تودرتو برچسب یا ساختار تابعی مناسب انتخاب کنید.",
        "php");

    add(270,
        "Alternative Control Structure Syntax",
        "این درس به موضوع «Alternative Control Structure Syntax» در بخش حلقه‌ها و تکرار می‌پردازد. while، do-while، for، foreach، حلقه‌های تودرتو، حلقهٔ بی‌نهایت، break و continue، پیمایش آرایه و شیء و iterable و نحو جایگزین را یاد می‌گیرید.",
        ["Alternative Control Structure Syntax: شرط پایان و تغییر متغیر حلقه را قبل از اجرا مشخص کنید.", "Alternative Control Structure Syntax: در foreach تفاوت مقدار و مرجع و رفتار با آرایه‌های انجمنی را در نظر بگیرید.", "تمرین کاربردی: یک آرایه را با foreach پیمایش کنید و با break و continue جریان را کنترل نمایید."],
        "<?php\n// PHP lesson 270: Alternative Control Structure Syntax\n$i = 1;\nwhile ($i <= 3):\n    echo $i . ' ';\n    $i++;\nendwhile;",
        "خروجی نمونه:\n1 2 3\nنکته: نمونهٔ درس «Alternative Control Structure Syntax» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از تغییر آرایه در حین foreach با مرجع پرهیز کنید و برای حلقه‌های تودرتو برچسب یا ساختار تابعی مناسب انتخاب کنید.",
        "php");

    add(271,
        "foreach Key and Value",
        "این درس به موضوع «foreach Key and Value» در بخش حلقه‌ها و تکرار می‌پردازد. while، do-while، for، foreach، حلقه‌های تودرتو، حلقهٔ بی‌نهایت، break و continue، پیمایش آرایه و شیء و iterable و نحو جایگزین را یاد می‌گیرید.",
        ["foreach Key and Value: شرط پایان و تغییر متغیر حلقه را قبل از اجرا مشخص کنید.", "foreach Key and Value: در foreach تفاوت مقدار و مرجع و رفتار با آرایه‌های انجمنی را در نظر بگیرید.", "تمرین کاربردی: یک آرایه را با foreach پیمایش کنید و با break و continue جریان را کنترل نمایید."],
        "<?php\n// PHP lesson 271: foreach Key and Value\nforeach (['x' => 10, 'y' => 20] as $key => $value) {\n    echo \"$key=$value \";\n}",
        "خروجی نمونه:\nx=10 y=20\nنکته: نمونهٔ درس «foreach Key and Value» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از تغییر آرایه در حین foreach با مرجع پرهیز کنید و برای حلقه‌های تودرتو برچسب یا ساختار تابعی مناسب انتخاب کنید.",
        "php");

    add(272,
        "foreach by Reference",
        "این درس به موضوع «foreach by Reference» در بخش حلقه‌ها و تکرار می‌پردازد. while، do-while، for، foreach، حلقه‌های تودرتو، حلقهٔ بی‌نهایت، break و continue، پیمایش آرایه و شیء و iterable و نحو جایگزین را یاد می‌گیرید.",
        ["foreach by Reference: شرط پایان و تغییر متغیر حلقه را قبل از اجرا مشخص کنید.", "foreach by Reference: در foreach تفاوت مقدار و مرجع و رفتار با آرایه‌های انجمنی را در نظر بگیرید.", "تمرین کاربردی: یک آرایه را با foreach پیمایش کنید و با break و continue جریان را کنترل نمایید."],
        "<?php\n// PHP lesson 272: foreach by Reference\n$numbers = [1, 2, 3];\nforeach ($numbers as &$number) {\n    $number *= 2;\n}\nunset($number);\necho implode(', ', $numbers);",
        "خروجی نمونه:\n2, 4, 6\nنکته: نمونهٔ درس «foreach by Reference» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از تغییر آرایه در حین foreach با مرجع پرهیز کنید و برای حلقه‌های تودرتو برچسب یا ساختار تابعی مناسب انتخاب کنید.",
        "php");

    add(273,
        "Loop Performance",
        "این درس به موضوع «Loop Performance» در بخش حلقه‌ها و تکرار می‌پردازد. while، do-while، for، foreach، حلقه‌های تودرتو، حلقهٔ بی‌نهایت، break و continue، پیمایش آرایه و شیء و iterable و نحو جایگزین را یاد می‌گیرید.",
        ["Loop Performance: شرط پایان و تغییر متغیر حلقه را قبل از اجرا مشخص کنید.", "Loop Performance: در foreach تفاوت مقدار و مرجع و رفتار با آرایه‌های انجمنی را در نظر بگیرید.", "تمرین کاربردی: یک آرایه را با foreach پیمایش کنید و با break و continue جریان را کنترل نمایید."],
        "<?php\n// PHP lesson 273: Loop Performance\n$items = range(1, 100);\n$sum = 0;\nforeach ($items as $item) {\n    $sum += $item;\n}\necho count($items) . ' items, sum ' . $sum;",
        "خروجی نمونه:\n100 items, sum 5050\nنکته: نمونهٔ درس «Loop Performance» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از تغییر آرایه در حین foreach با مرجع پرهیز کنید و برای حلقه‌های تودرتو برچسب یا ساختار تابعی مناسب انتخاب کنید.",
        "php");

    add(274,
        "Iteration Patterns",
        "این درس به موضوع «Iteration Patterns» در بخش حلقه‌ها و تکرار می‌پردازد. while، do-while، for، foreach، حلقه‌های تودرتو، حلقهٔ بی‌نهایت، break و continue، پیمایش آرایه و شیء و iterable و نحو جایگزین را یاد می‌گیرید.",
        ["Iteration Patterns: شرط پایان و تغییر متغیر حلقه را قبل از اجرا مشخص کنید.", "Iteration Patterns: در foreach تفاوت مقدار و مرجع و رفتار با آرایه‌های انجمنی را در نظر بگیرید.", "تمرین کاربردی: یک آرایه را با foreach پیمایش کنید و با break و continue جریان را کنترل نمایید."],
        "<?php\n// PHP lesson 274: Iteration Patterns\n$pairs = [[1, 'a'], [2, 'b']];\nforeach ($pairs as [$number, $letter]) {\n    echo \"$number$letter \";\n}",
        "خروجی نمونه:\n1a 2b\nنکته: نمونهٔ درس «Iteration Patterns» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از تغییر آرایه در حین foreach با مرجع پرهیز کنید و برای حلقه‌های تودرتو برچسب یا ساختار تابعی مناسب انتخاب کنید.",
        "php");

    add(275,
        "Loop Best Practices",
        "این درس به موضوع «Loop Best Practices» در بخش حلقه‌ها و تکرار می‌پردازد. while، do-while، for، foreach، حلقه‌های تودرتو، حلقهٔ بی‌نهایت، break و continue، پیمایش آرایه و شیء و iterable و نحو جایگزین را یاد می‌گیرید.",
        ["Loop Best Practices: شرط پایان و تغییر متغیر حلقه را قبل از اجرا مشخص کنید.", "Loop Best Practices: در foreach تفاوت مقدار و مرجع و رفتار با آرایه‌های انجمنی را در نظر بگیرید.", "تمرین کاربردی: یک آرایه را با foreach پیمایش کنید و با break و continue جریان را کنترل نمایید."],
        "<?php\n// PHP lesson 275: Loop Best Practices\n$items = ['PHP', 'SQL'];\n$count = count($items);\nfor ($i = 0; $i < $count; $i++) {\n    echo $items[$i] . ' ';\n}",
        "خروجی نمونه:\nPHP SQL\nنکته: نمونهٔ درس «Loop Best Practices» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از تغییر آرایه در حین foreach با مرجع پرهیز کنید و برای حلقه‌های تودرتو برچسب یا ساختار تابعی مناسب انتخاب کنید.",
        "php");

})();
