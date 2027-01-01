(function () {
    const add = phpGroup("01. PHP Introduction");

    add(1,
        "What is PHP?",
        "این درس به موضوع «What is PHP?» در بخش مقدمات PHP می‌پردازد. زبان PHP، تاریخچه، ویژگی‌ها، کاربردها، مقایسه با زبان‌های دیگر، مدل اجرا و جایگاه آن در وب و بک‌اند را می‌شناسید.",
        ["What is PHP?: کاربرد اصلی PHP را در سمت سرور و تولید پاسخ HTTP مشخص کنید.", "What is PHP?: تفاوت PHP با زبان‌های سمت کلاینت و نقش مفسر و Runtime را در نظر بگیرید.", "تمرین کاربردی: یک صفحهٔ سادهٔ PHP بنویسید و خروجی آن را از طریق CLI و مرورگر بررسی کنید."],
        "<?php\n// PHP lesson 1: What is PHP?\necho 'PHP: Hypertext Preprocessor' . PHP_EOL;\necho 'Runs on the server and sends HTML to the browser.' . PHP_EOL;",
        "خروجی نمونه:\nPHP: Hypertext Preprocessor\nRuns on the server and sends HTML to the browser.\nنکته: نمونهٔ درس «What is PHP?» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "PHP یک زبان سمت سرور با اکوسیستم متن‌باز و پشتیبانی گسترده از وب است؛ کد آن هرگز به‌طور مستقیم برای مرورگر ارسال نمی‌شود.",
        "php");

    add(2,
        "History of PHP",
        "این درس به موضوع «History of PHP» در بخش مقدمات PHP می‌پردازد. زبان PHP، تاریخچه، ویژگی‌ها، کاربردها، مقایسه با زبان‌های دیگر، مدل اجرا و جایگاه آن در وب و بک‌اند را می‌شناسید.",
        ["History of PHP: کاربرد اصلی PHP را در سمت سرور و تولید پاسخ HTTP مشخص کنید.", "History of PHP: تفاوت PHP با زبان‌های سمت کلاینت و نقش مفسر و Runtime را در نظر بگیرید.", "تمرین کاربردی: یک صفحهٔ سادهٔ PHP بنویسید و خروجی آن را از طریق CLI و مرورگر بررسی کنید."],
        "<?php\n// PHP lesson 2: History of PHP\n$timeline = [\n    1995 => 'PHP/FI created by Rasmus Lerdorf',\n    2000 => 'PHP 4',\n    2004 => 'PHP 5',\n    2015 => 'PHP 7',\n    2020 => 'PHP 8',\n];\nforeach ($timeline as $year => $event) {\n    echo \"$year: $event\" . PHP_EOL;\n}",
        "خروجی نمونه:\n1995: PHP/FI created by Rasmus Lerdorf\n2000: PHP 4\n2004: PHP 5\n2015: PHP 7\n2020: PHP 8\nنکته: نمونهٔ درس «History of PHP» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "PHP یک زبان سمت سرور با اکوسیستم متن‌باز و پشتیبانی گسترده از وب است؛ کد آن هرگز به‌طور مستقیم برای مرورگر ارسال نمی‌شود.",
        "php");

    add(3,
        "PHP Features",
        "این درس به موضوع «PHP Features» در بخش مقدمات PHP می‌پردازد. زبان PHP، تاریخچه، ویژگی‌ها، کاربردها، مقایسه با زبان‌های دیگر، مدل اجرا و جایگاه آن در وب و بک‌اند را می‌شناسید.",
        ["PHP Features: کاربرد اصلی PHP را در سمت سرور و تولید پاسخ HTTP مشخص کنید.", "PHP Features: تفاوت PHP با زبان‌های سمت کلاینت و نقش مفسر و Runtime را در نظر بگیرید.", "تمرین کاربردی: یک صفحهٔ سادهٔ PHP بنویسید و خروجی آن را از طریق CLI و مرورگر بررسی کنید."],
        "<?php\n// PHP lesson 3: PHP Features\n$features = ['Open source', 'Server-side', 'Cross-platform', 'Huge ecosystem'];\necho implode(', ', $features) . PHP_EOL;",
        "خروجی نمونه:\nOpen source, Server-side, Cross-platform, Huge ecosystem\nنکته: نمونهٔ درس «PHP Features» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "PHP یک زبان سمت سرور با اکوسیستم متن‌باز و پشتیبانی گسترده از وب است؛ کد آن هرگز به‌طور مستقیم برای مرورگر ارسال نمی‌شود.",
        "php");

    add(4,
        "PHP Design Goals",
        "این درس به موضوع «PHP Design Goals» در بخش مقدمات PHP می‌پردازد. زبان PHP، تاریخچه، ویژگی‌ها، کاربردها، مقایسه با زبان‌های دیگر، مدل اجرا و جایگاه آن در وب و بک‌اند را می‌شناسید.",
        ["PHP Design Goals: کاربرد اصلی PHP را در سمت سرور و تولید پاسخ HTTP مشخص کنید.", "PHP Design Goals: تفاوت PHP با زبان‌های سمت کلاینت و نقش مفسر و Runtime را در نظر بگیرید.", "تمرین کاربردی: یک صفحهٔ سادهٔ PHP بنویسید و خروجی آن را از طریق CLI و مرورگر بررسی کنید."],
        "<?php\n// PHP lesson 4: PHP Design Goals\n$goals = ['Simple to embed in HTML', 'Fast request handling', 'Practical over academic'];\nforeach ($goals as $goal) {\n    echo \"- $goal\" . PHP_EOL;\n}",
        "خروجی نمونه:\n- Simple to embed in HTML\n- Fast request handling\n- Practical over academic\nنکته: نمونهٔ درس «PHP Design Goals» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "PHP یک زبان سمت سرور با اکوسیستم متن‌باز و پشتیبانی گسترده از وب است؛ کد آن هرگز به‌طور مستقیم برای مرورگر ارسال نمی‌شود.",
        "php");

    add(5,
        "PHP Use Cases",
        "این درس به موضوع «PHP Use Cases» در بخش مقدمات PHP می‌پردازد. زبان PHP، تاریخچه، ویژگی‌ها، کاربردها، مقایسه با زبان‌های دیگر، مدل اجرا و جایگاه آن در وب و بک‌اند را می‌شناسید.",
        ["PHP Use Cases: کاربرد اصلی PHP را در سمت سرور و تولید پاسخ HTTP مشخص کنید.", "PHP Use Cases: تفاوت PHP با زبان‌های سمت کلاینت و نقش مفسر و Runtime را در نظر بگیرید.", "تمرین کاربردی: یک صفحهٔ سادهٔ PHP بنویسید و خروجی آن را از طریق CLI و مرورگر بررسی کنید."],
        "<?php\n// PHP lesson 5: PHP Use Cases\n$useCases = ['Websites', 'REST APIs', 'CMS', 'CLI tools'];\necho 'Use cases: ' . implode(' | ', $useCases) . PHP_EOL;",
        "خروجی نمونه:\nUse cases: Websites | REST APIs | CMS | CLI tools\nنکته: نمونهٔ درس «PHP Use Cases» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "PHP یک زبان سمت سرور با اکوسیستم متن‌باز و پشتیبانی گسترده از وب است؛ کد آن هرگز به‌طور مستقیم برای مرورگر ارسال نمی‌شود.",
        "php");

    add(6,
        "PHP as a Server-Side Language",
        "این درس به موضوع «PHP as a Server-Side Language» در بخش مقدمات PHP می‌پردازد. زبان PHP، تاریخچه، ویژگی‌ها، کاربردها، مقایسه با زبان‌های دیگر، مدل اجرا و جایگاه آن در وب و بک‌اند را می‌شناسید.",
        ["PHP as a Server-Side Language: کاربرد اصلی PHP را در سمت سرور و تولید پاسخ HTTP مشخص کنید.", "PHP as a Server-Side Language: تفاوت PHP با زبان‌های سمت کلاینت و نقش مفسر و Runtime را در نظر بگیرید.", "تمرین کاربردی: یک صفحهٔ سادهٔ PHP بنویسید و خروجی آن را از طریق CLI و مرورگر بررسی کنید."],
        "<?php\n// PHP lesson 6: PHP as a Server-Side Language\n$role = 'server';\necho \"PHP executes on the $role and returns HTML or JSON.\" . PHP_EOL;",
        "خروجی نمونه:\nPHP executes on the server and returns HTML or JSON.\nنکته: نمونهٔ درس «PHP as a Server-Side Language» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "PHP یک زبان سمت سرور با اکوسیستم متن‌باز و پشتیبانی گسترده از وب است؛ کد آن هرگز به‌طور مستقیم برای مرورگر ارسال نمی‌شود.",
        "php");

    add(7,
        "PHP and HTML",
        "این درس به موضوع «PHP and HTML» در بخش مقدمات PHP می‌پردازد. زبان PHP، تاریخچه، ویژگی‌ها، کاربردها، مقایسه با زبان‌های دیگر، مدل اجرا و جایگاه آن در وب و بک‌اند را می‌شناسید.",
        ["PHP and HTML: کاربرد اصلی PHP را در سمت سرور و تولید پاسخ HTTP مشخص کنید.", "PHP and HTML: تفاوت PHP با زبان‌های سمت کلاینت و نقش مفسر و Runtime را در نظر بگیرید.", "تمرین کاربردی: یک صفحهٔ سادهٔ PHP بنویسید و خروجی آن را از طریق CLI و مرورگر بررسی کنید."],
        "<?php\n// PHP lesson 7: PHP and HTML\n$pageTitle = 'PHP + HTML';\necho \"<h1>$pageTitle</h1>\" . PHP_EOL;",
        "خروجی نمونه:\n<h1>PHP + HTML</h1>\nنکته: نمونهٔ درس «PHP and HTML» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "PHP یک زبان سمت سرور با اکوسیستم متن‌باز و پشتیبانی گسترده از وب است؛ کد آن هرگز به‌طور مستقیم برای مرورگر ارسال نمی‌شود.",
        "php");

    add(8,
        "PHP vs JavaScript",
        "این درس به موضوع «PHP vs JavaScript» در بخش مقدمات PHP می‌پردازد. زبان PHP، تاریخچه، ویژگی‌ها، کاربردها، مقایسه با زبان‌های دیگر، مدل اجرا و جایگاه آن در وب و بک‌اند را می‌شناسید.",
        ["PHP vs JavaScript: کاربرد اصلی PHP را در سمت سرور و تولید پاسخ HTTP مشخص کنید.", "PHP vs JavaScript: تفاوت PHP با زبان‌های سمت کلاینت و نقش مفسر و Runtime را در نظر بگیرید.", "تمرین کاربردی: یک صفحهٔ سادهٔ PHP بنویسید و خروجی آن را از طریق CLI و مرورگر بررسی کنید."],
        "<?php\n// PHP lesson 8: PHP vs JavaScript\n$php = 'Server-side';\n$js = 'Client-side (also Node.js on the server)';\necho \"PHP: $php\" . PHP_EOL . \"JavaScript: $js\" . PHP_EOL;",
        "خروجی نمونه:\nPHP: Server-side\nJavaScript: Client-side (also Node.js on the server)\nنکته: نمونهٔ درس «PHP vs JavaScript» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "PHP یک زبان سمت سرور با اکوسیستم متن‌باز و پشتیبانی گسترده از وب است؛ کد آن هرگز به‌طور مستقیم برای مرورگر ارسال نمی‌شود.",
        "php");

    add(9,
        "PHP vs Python",
        "این درس به موضوع «PHP vs Python» در بخش مقدمات PHP می‌پردازد. زبان PHP، تاریخچه، ویژگی‌ها، کاربردها، مقایسه با زبان‌های دیگر، مدل اجرا و جایگاه آن در وب و بک‌اند را می‌شناسید.",
        ["PHP vs Python: کاربرد اصلی PHP را در سمت سرور و تولید پاسخ HTTP مشخص کنید.", "PHP vs Python: تفاوت PHP با زبان‌های سمت کلاینت و نقش مفسر و Runtime را در نظر بگیرید.", "تمرین کاربردی: یک صفحهٔ سادهٔ PHP بنویسید و خروجی آن را از طریق CLI و مرورگر بررسی کنید."],
        "<?php\n// PHP lesson 9: PHP vs Python\n$rows = ['PHP' => 'Web-focused', 'Python' => 'General-purpose'];\nforeach ($rows as $lang => $focus) {\n    echo \"$lang: $focus\" . PHP_EOL;\n}",
        "خروجی نمونه:\nPHP: Web-focused\nPython: General-purpose\nنکته: نمونهٔ درس «PHP vs Python» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "PHP یک زبان سمت سرور با اکوسیستم متن‌باز و پشتیبانی گسترده از وب است؛ کد آن هرگز به‌طور مستقیم برای مرورگر ارسال نمی‌شود.",
        "php");

    add(10,
        "PHP vs Java",
        "این درس به موضوع «PHP vs Java» در بخش مقدمات PHP می‌پردازد. زبان PHP، تاریخچه، ویژگی‌ها، کاربردها، مقایسه با زبان‌های دیگر، مدل اجرا و جایگاه آن در وب و بک‌اند را می‌شناسید.",
        ["PHP vs Java: کاربرد اصلی PHP را در سمت سرور و تولید پاسخ HTTP مشخص کنید.", "PHP vs Java: تفاوت PHP با زبان‌های سمت کلاینت و نقش مفسر و Runtime را در نظر بگیرید.", "تمرین کاربردی: یک صفحهٔ سادهٔ PHP بنویسید و خروجی آن را از طریق CLI و مرورگر بررسی کنید."],
        "<?php\n// PHP lesson 10: PHP vs Java\n$rows = ['PHP' => 'Dynamic, interpreted', 'Java' => 'Static, JVM-based'];\nforeach ($rows as $lang => $focus) {\n    echo \"$lang: $focus\" . PHP_EOL;\n}",
        "خروجی نمونه:\nPHP: Dynamic, interpreted\nJava: Static, JVM-based\nنکته: نمونهٔ درس «PHP vs Java» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "PHP یک زبان سمت سرور با اکوسیستم متن‌باز و پشتیبانی گسترده از وب است؛ کد آن هرگز به‌طور مستقیم برای مرورگر ارسال نمی‌شود.",
        "php");

    add(11,
        "PHP and Web Development",
        "این درس به موضوع «PHP and Web Development» در بخش مقدمات PHP می‌پردازد. زبان PHP، تاریخچه، ویژگی‌ها، کاربردها، مقایسه با زبان‌های دیگر، مدل اجرا و جایگاه آن در وب و بک‌اند را می‌شناسید.",
        ["PHP and Web Development: کاربرد اصلی PHP را در سمت سرور و تولید پاسخ HTTP مشخص کنید.", "PHP and Web Development: تفاوت PHP با زبان‌های سمت کلاینت و نقش مفسر و Runtime را در نظر بگیرید.", "تمرین کاربردی: یک صفحهٔ سادهٔ PHP بنویسید و خروجی آن را از طریق CLI و مرورگر بررسی کنید."],
        "<?php\n// PHP lesson 11: PHP and Web Development\n$stack = ['PHP', 'HTML', 'CSS', 'MySQL'];\necho 'Web stack: ' . implode(' + ', $stack) . PHP_EOL;",
        "خروجی نمونه:\nWeb stack: PHP + HTML + CSS + MySQL\nنکته: نمونهٔ درس «PHP and Web Development» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "PHP یک زبان سمت سرور با اکوسیستم متن‌باز و پشتیبانی گسترده از وب است؛ کد آن هرگز به‌طور مستقیم برای مرورگر ارسال نمی‌شود.",
        "php");

    add(12,
        "PHP for Backend Development",
        "این درس به موضوع «PHP for Backend Development» در بخش مقدمات PHP می‌پردازد. زبان PHP، تاریخچه، ویژگی‌ها، کاربردها، مقایسه با زبان‌های دیگر، مدل اجرا و جایگاه آن در وب و بک‌اند را می‌شناسید.",
        ["PHP for Backend Development: کاربرد اصلی PHP را در سمت سرور و تولید پاسخ HTTP مشخص کنید.", "PHP for Backend Development: تفاوت PHP با زبان‌های سمت کلاینت و نقش مفسر و Runtime را در نظر بگیرید.", "تمرین کاربردی: یک صفحهٔ سادهٔ PHP بنویسید و خروجی آن را از طریق CLI و مرورگر بررسی کنید."],
        "<?php\n// PHP lesson 12: PHP for Backend Development\n$request = ['method' => 'GET', 'path' => '/users'];\necho $request['method'] . ' ' . $request['path'] . ' -> JSON response' . PHP_EOL;",
        "خروجی نمونه:\nGET /users -> JSON response\nنکته: نمونهٔ درس «PHP for Backend Development» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "PHP یک زبان سمت سرور با اکوسیستم متن‌باز و پشتیبانی گسترده از وب است؛ کد آن هرگز به‌طور مستقیم برای مرورگر ارسال نمی‌شود.",
        "php");

    add(13,
        "PHP for Command-Line Applications",
        "این درس به موضوع «PHP for Command-Line Applications» در بخش مقدمات PHP می‌پردازد. زبان PHP، تاریخچه، ویژگی‌ها، کاربردها، مقایسه با زبان‌های دیگر، مدل اجرا و جایگاه آن در وب و بک‌اند را می‌شناسید.",
        ["PHP for Command-Line Applications: کاربرد اصلی PHP را در سمت سرور و تولید پاسخ HTTP مشخص کنید.", "PHP for Command-Line Applications: تفاوت PHP با زبان‌های سمت کلاینت و نقش مفسر و Runtime را در نظر بگیرید.", "تمرین کاربردی: یک صفحهٔ سادهٔ PHP بنویسید و خروجی آن را از طریق CLI و مرورگر بررسی کنید."],
        "<?php\n// PHP lesson 13: PHP for Command-Line Applications\nif (PHP_SAPI === 'cli') {\n    echo 'Running a PHP CLI application' . PHP_EOL;\n}",
        "خروجی نمونه:\nRunning a PHP CLI application\nنکته: نمونهٔ درس «PHP for Command-Line Applications» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "PHP یک زبان سمت سرور با اکوسیستم متن‌باز و پشتیبانی گسترده از وب است؛ کد آن هرگز به‌طور مستقیم برای مرورگر ارسال نمی‌شود.",
        "php");

    add(14,
        "PHP for API Development",
        "این درس به موضوع «PHP for API Development» در بخش مقدمات PHP می‌پردازد. زبان PHP، تاریخچه، ویژگی‌ها، کاربردها، مقایسه با زبان‌های دیگر، مدل اجرا و جایگاه آن در وب و بک‌اند را می‌شناسید.",
        ["PHP for API Development: کاربرد اصلی PHP را در سمت سرور و تولید پاسخ HTTP مشخص کنید.", "PHP for API Development: تفاوت PHP با زبان‌های سمت کلاینت و نقش مفسر و Runtime را در نظر بگیرید.", "تمرین کاربردی: یک صفحهٔ سادهٔ PHP بنویسید و خروجی آن را از طریق CLI و مرورگر بررسی کنید."],
        "<?php\n// PHP lesson 14: PHP for API Development\n$response = ['status' => 'ok', 'data' => ['language' => 'PHP']];\necho json_encode($response) . PHP_EOL;",
        "خروجی نمونه:\n{\"status\":\"ok\",\"data\":{\"language\":\"PHP\"}}\nنکته: نمونهٔ درس «PHP for API Development» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "PHP یک زبان سمت سرور با اکوسیستم متن‌باز و پشتیبانی گسترده از وب است؛ کد آن هرگز به‌طور مستقیم برای مرورگر ارسال نمی‌شود.",
        "php");

    add(15,
        "PHP for CMS Development",
        "این درس به موضوع «PHP for CMS Development» در بخش مقدمات PHP می‌پردازد. زبان PHP، تاریخچه، ویژگی‌ها، کاربردها، مقایسه با زبان‌های دیگر، مدل اجرا و جایگاه آن در وب و بک‌اند را می‌شناسید.",
        ["PHP for CMS Development: کاربرد اصلی PHP را در سمت سرور و تولید پاسخ HTTP مشخص کنید.", "PHP for CMS Development: تفاوت PHP با زبان‌های سمت کلاینت و نقش مفسر و Runtime را در نظر بگیرید.", "تمرین کاربردی: یک صفحهٔ سادهٔ PHP بنویسید و خروجی آن را از طریق CLI و مرورگر بررسی کنید."],
        "<?php\n// PHP lesson 15: PHP for CMS Development\n$cms = ['WordPress', 'Drupal', 'Joomla'];\necho 'PHP powers CMS platforms such as ' . implode(', ', $cms) . PHP_EOL;",
        "خروجی نمونه:\nPHP powers CMS platforms such as WordPress, Drupal, Joomla\nنکته: نمونهٔ درس «PHP for CMS Development» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "PHP یک زبان سمت سرور با اکوسیستم متن‌باز و پشتیبانی گسترده از وب است؛ کد آن هرگز به‌طور مستقیم برای مرورگر ارسال نمی‌شود.",
        "php");

    add(16,
        "PHP Open-Source Ecosystem",
        "این درس به موضوع «PHP Open-Source Ecosystem» در بخش مقدمات PHP می‌پردازد. زبان PHP، تاریخچه، ویژگی‌ها، کاربردها، مقایسه با زبان‌های دیگر، مدل اجرا و جایگاه آن در وب و بک‌اند را می‌شناسید.",
        ["PHP Open-Source Ecosystem: کاربرد اصلی PHP را در سمت سرور و تولید پاسخ HTTP مشخص کنید.", "PHP Open-Source Ecosystem: تفاوت PHP با زبان‌های سمت کلاینت و نقش مفسر و Runtime را در نظر بگیرید.", "تمرین کاربردی: یک صفحهٔ سادهٔ PHP بنویسید و خروجی آن را از طریق CLI و مرورگر بررسی کنید."],
        "<?php\n// PHP lesson 16: PHP Open-Source Ecosystem\n$projects = ['Composer' => 'packages', 'PHPUnit' => 'testing', 'Laravel' => 'framework'];\nforeach ($projects as $name => $type) {\n    echo \"$name: $type\" . PHP_EOL;\n}",
        "خروجی نمونه:\nComposer: packages\nPHPUnit: testing\nLaravel: framework\nنکته: نمونهٔ درس «PHP Open-Source Ecosystem» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "PHP یک زبان سمت سرور با اکوسیستم متن‌باز و پشتیبانی گسترده از وب است؛ کد آن هرگز به‌طور مستقیم برای مرورگر ارسال نمی‌شود.",
        "php");

    add(17,
        "PHP Execution Model",
        "این درس به موضوع «PHP Execution Model» در بخش مقدمات PHP می‌پردازد. زبان PHP، تاریخچه، ویژگی‌ها، کاربردها، مقایسه با زبان‌های دیگر، مدل اجرا و جایگاه آن در وب و بک‌اند را می‌شناسید.",
        ["PHP Execution Model: کاربرد اصلی PHP را در سمت سرور و تولید پاسخ HTTP مشخص کنید.", "PHP Execution Model: تفاوت PHP با زبان‌های سمت کلاینت و نقش مفسر و Runtime را در نظر بگیرید.", "تمرین کاربردی: یک صفحهٔ سادهٔ PHP بنویسید و خروجی آن را از طریق CLI و مرورگر بررسی کنید."],
        "<?php\n// PHP lesson 17: PHP Execution Model\n$steps = ['Request received', 'PHP code executes', 'Response sent'];\nforeach ($steps as $i => $step) {\n    echo ($i + 1) . \". $step\" . PHP_EOL;\n}",
        "خروجی نمونه:\n1. Request received\n2. PHP code executes\n3. Response sent\nنکته: نمونهٔ درس «PHP Execution Model» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "PHP یک زبان سمت سرور با اکوسیستم متن‌باز و پشتیبانی گسترده از وب است؛ کد آن هرگز به‌طور مستقیم برای مرورگر ارسال نمی‌شود.",
        "php");

    add(18,
        "PHP Runtime",
        "این درس به موضوع «PHP Runtime» در بخش مقدمات PHP می‌پردازد. زبان PHP، تاریخچه، ویژگی‌ها، کاربردها، مقایسه با زبان‌های دیگر، مدل اجرا و جایگاه آن در وب و بک‌اند را می‌شناسید.",
        ["PHP Runtime: کاربرد اصلی PHP را در سمت سرور و تولید پاسخ HTTP مشخص کنید.", "PHP Runtime: تفاوت PHP با زبان‌های سمت کلاینت و نقش مفسر و Runtime را در نظر بگیرید.", "تمرین کاربردی: یک صفحهٔ سادهٔ PHP بنویسید و خروجی آن را از طریق CLI و مرورگر بررسی کنید."],
        "<?php\n// PHP lesson 18: PHP Runtime\necho 'PHP 8+ runtime: ' . (version_compare(PHP_VERSION, '8.0.0', '>=') ? 'yes' : 'no') . PHP_EOL;\necho 'SAPI: ' . PHP_SAPI . PHP_EOL;",
        "خروجی نمونه:\nPHP 8+ runtime: yes\nSAPI: cli\nنکته: نمونهٔ درس «PHP Runtime» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "PHP یک زبان سمت سرور با اکوسیستم متن‌باز و پشتیبانی گسترده از وب است؛ کد آن هرگز به‌طور مستقیم برای مرورگر ارسال نمی‌شود.",
        "php");

    add(19,
        "PHP Interpreter",
        "این درس به موضوع «PHP Interpreter» در بخش مقدمات PHP می‌پردازد. زبان PHP، تاریخچه، ویژگی‌ها، کاربردها، مقایسه با زبان‌های دیگر، مدل اجرا و جایگاه آن در وب و بک‌اند را می‌شناسید.",
        ["PHP Interpreter: کاربرد اصلی PHP را در سمت سرور و تولید پاسخ HTTP مشخص کنید.", "PHP Interpreter: تفاوت PHP با زبان‌های سمت کلاینت و نقش مفسر و Runtime را در نظر بگیرید.", "تمرین کاربردی: یک صفحهٔ سادهٔ PHP بنویسید و خروجی آن را از طریق CLI و مرورگر بررسی کنید."],
        "<?php\n// PHP lesson 19: PHP Interpreter\necho 'PHP is interpreted at runtime, then opcodes are executed.' . PHP_EOL;\necho 'Source extension: .php' . PHP_EOL;",
        "خروجی نمونه:\nPHP is interpreted at runtime, then opcodes are executed.\nSource extension: .php\nنکته: نمونهٔ درس «PHP Interpreter» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "PHP یک زبان سمت سرور با اکوسیستم متن‌باز و پشتیبانی گسترده از وب است؛ کد آن هرگز به‌طور مستقیم برای مرورگر ارسال نمی‌شود.",
        "php");

    add(20,
        "PHP Architecture",
        "این درس به موضوع «PHP Architecture» در بخش مقدمات PHP می‌پردازد. زبان PHP، تاریخچه، ویژگی‌ها، کاربردها، مقایسه با زبان‌های دیگر، مدل اجرا و جایگاه آن در وب و بک‌اند را می‌شناسید.",
        ["PHP Architecture: کاربرد اصلی PHP را در سمت سرور و تولید پاسخ HTTP مشخص کنید.", "PHP Architecture: تفاوت PHP با زبان‌های سمت کلاینت و نقش مفسر و Runtime را در نظر بگیرید.", "تمرین کاربردی: یک صفحهٔ سادهٔ PHP بنویسید و خروجی آن را از طریق CLI و مرورگر بررسی کنید."],
        "<?php\n// PHP lesson 20: PHP Architecture\n$layers = ['SAPI', 'Zend Engine', 'Extensions'];\nforeach ($layers as $i => $layer) {\n    echo ($i + 1) . \". $layer\" . PHP_EOL;\n}",
        "خروجی نمونه:\n1. SAPI\n2. Zend Engine\n3. Extensions\nنکته: نمونهٔ درس «PHP Architecture» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "PHP یک زبان سمت سرور با اکوسیستم متن‌باز و پشتیبانی گسترده از وب است؛ کد آن هرگز به‌طور مستقیم برای مرورگر ارسال نمی‌شود.",
        "php");

})();
