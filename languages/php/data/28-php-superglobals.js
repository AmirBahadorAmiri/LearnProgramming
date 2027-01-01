(function () {
    const add = phpGroup("28. PHP Superglobals");

    add(646,
        "Introduction to Superglobals",
        "این درس به موضوع «Introduction to Superglobals» در بخش Superglobalها می‌پردازد. متغیرهای GLOBALS، SERVER، GET، POST، FILES، COOKIE، SESSION، REQUEST و ENV و دسترسی امن، اطلاعات سرور و درخواست، هدرها، متد درخواست، پارامترهای query، URI و آدرس مشتری را یاد می‌گیرید.",
        ["Introduction to Superglobals: منبع داده و اعتبار آن را قبل از استفاده از superglobal مشخص کنید.", "Introduction to Superglobals: دادهٔ ورودی کاربر را هرگز بدون اعتبارسنجی و پاک‌سازی استفاده نکنید و به $_REQUEST برای تصمیم‌های امنیتی اعتماد نکنید.", "تمرین کاربردی: یک پارامتر GET را با filter_input بخوانید و در صورت نامعتبر بودن مقدار پیش‌فرض امن برگردانید."],
        "<?php\n// PHP lesson 646: Introduction to Superglobals\n$superglobals = ['$GLOBALS', '$_SERVER', '$_GET', '$_POST', '$_FILES', '$_COOKIE', '$_SESSION', '$_REQUEST', '$_ENV'];\necho implode(', ', $superglobals);",
        "خروجی نمونه:\n$GLOBALS, $_SERVER, $_GET, $_POST, $_FILES, $_COOKIE, $_SESSION, $_REQUEST, $_ENV\nنکته: نمونهٔ درس «Introduction to Superglobals» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "Superglobalها ورودی نامعتمد هستند؛ همیشه نوع و محدودهٔ مقدار را بررسی کنید و خروجی را escape نمایید.",
        "php");

    add(647,
        "$GLOBALS",
        "این درس به موضوع «$GLOBALS» در بخش Superglobalها می‌پردازد. متغیرهای GLOBALS، SERVER، GET، POST، FILES، COOKIE، SESSION، REQUEST و ENV و دسترسی امن، اطلاعات سرور و درخواست، هدرها، متد درخواست، پارامترهای query، URI و آدرس مشتری را یاد می‌گیرید.",
        ["$GLOBALS: منبع داده و اعتبار آن را قبل از استفاده از superglobal مشخص کنید.", "$GLOBALS: دادهٔ ورودی کاربر را هرگز بدون اعتبارسنجی و پاک‌سازی استفاده نکنید و به $_REQUEST برای تصمیم‌های امنیتی اعتماد نکنید.", "تمرین کاربردی: یک پارامتر GET را با filter_input بخوانید و در صورت نامعتبر بودن مقدار پیش‌فرض امن برگردانید."],
        "<?php\n// PHP lesson 647: $GLOBALS\n$appName = 'LearnProgramming';\nfunction appName(): string { return $GLOBALS['appName']; }\necho appName();",
        "خروجی نمونه:\nLearnProgramming\nنکته: نمونهٔ درس «$GLOBALS» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "Superglobalها ورودی نامعتمد هستند؛ همیشه نوع و محدودهٔ مقدار را بررسی کنید و خروجی را escape نمایید.",
        "php");

    add(648,
        "$_SERVER",
        "این درس به موضوع «$_SERVER» در بخش Superglobalها می‌پردازد. متغیرهای GLOBALS، SERVER، GET، POST، FILES، COOKIE، SESSION، REQUEST و ENV و دسترسی امن، اطلاعات سرور و درخواست، هدرها، متد درخواست، پارامترهای query، URI و آدرس مشتری را یاد می‌گیرید.",
        ["$_SERVER: منبع داده و اعتبار آن را قبل از استفاده از superglobal مشخص کنید.", "$_SERVER: دادهٔ ورودی کاربر را هرگز بدون اعتبارسنجی و پاک‌سازی استفاده نکنید و به $_REQUEST برای تصمیم‌های امنیتی اعتماد نکنید.", "تمرین کاربردی: یک پارامتر GET را با filter_input بخوانید و در صورت نامعتبر بودن مقدار پیش‌فرض امن برگردانید."],
        "<?php\n// PHP lesson 648: $_SERVER\n$server = ['SERVER_NAME' => 'localhost', 'SERVER_PORT' => 8000, 'REQUEST_METHOD' => 'GET'];\necho $server['REQUEST_METHOD'] . ' http://' . $server['SERVER_NAME'] . ':' . $server['SERVER_PORT'];",
        "خروجی نمونه:\nGET http://localhost:8000\nنکته: نمونهٔ درس «$_SERVER» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "Superglobalها ورودی نامعتمد هستند؛ همیشه نوع و محدودهٔ مقدار را بررسی کنید و خروجی را escape نمایید.",
        "php");

    add(649,
        "$_GET",
        "این درس به موضوع «$_GET» در بخش Superglobalها می‌پردازد. متغیرهای GLOBALS، SERVER، GET، POST، FILES، COOKIE، SESSION، REQUEST و ENV و دسترسی امن، اطلاعات سرور و درخواست، هدرها، متد درخواست، پارامترهای query، URI و آدرس مشتری را یاد می‌گیرید.",
        ["$_GET: منبع داده و اعتبار آن را قبل از استفاده از superglobal مشخص کنید.", "$_GET: دادهٔ ورودی کاربر را هرگز بدون اعتبارسنجی و پاک‌سازی استفاده نکنید و به $_REQUEST برای تصمیم‌های امنیتی اعتماد نکنید.", "تمرین کاربردی: یک پارامتر GET را با filter_input بخوانید و در صورت نامعتبر بودن مقدار پیش‌فرض امن برگردانید."],
        "<?php\n// PHP lesson 649: $_GET\n$_GET['page'] = '2';\n$page = (int) ($_GET['page'] ?? 1);\necho \"Page $page\";",
        "خروجی نمونه:\nPage 2\nنکته: نمونهٔ درس «$_GET» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "Superglobalها ورودی نامعتمد هستند؛ همیشه نوع و محدودهٔ مقدار را بررسی کنید و خروجی را escape نمایید.",
        "php");

    add(650,
        "$_POST",
        "این درس به موضوع «$_POST» در بخش Superglobalها می‌پردازد. متغیرهای GLOBALS، SERVER، GET، POST، FILES، COOKIE، SESSION، REQUEST و ENV و دسترسی امن، اطلاعات سرور و درخواست، هدرها، متد درخواست، پارامترهای query، URI و آدرس مشتری را یاد می‌گیرید.",
        ["$_POST: منبع داده و اعتبار آن را قبل از استفاده از superglobal مشخص کنید.", "$_POST: دادهٔ ورودی کاربر را هرگز بدون اعتبارسنجی و پاک‌سازی استفاده نکنید و به $_REQUEST برای تصمیم‌های امنیتی اعتماد نکنید.", "تمرین کاربردی: یک پارامتر GET را با filter_input بخوانید و در صورت نامعتبر بودن مقدار پیش‌فرض امن برگردانید."],
        "<?php\n// PHP lesson 650: $_POST\n$_POST['name'] = 'Sara';\necho 'Hello ' . ($_POST['name'] ?? 'Guest');",
        "خروجی نمونه:\nHello Sara\nنکته: نمونهٔ درس «$_POST» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "Superglobalها ورودی نامعتمد هستند؛ همیشه نوع و محدودهٔ مقدار را بررسی کنید و خروجی را escape نمایید.",
        "php");

    add(651,
        "$_FILES",
        "این درس به موضوع «$_FILES» در بخش Superglobalها می‌پردازد. متغیرهای GLOBALS، SERVER، GET، POST، FILES، COOKIE، SESSION، REQUEST و ENV و دسترسی امن، اطلاعات سرور و درخواست، هدرها، متد درخواست، پارامترهای query، URI و آدرس مشتری را یاد می‌گیرید.",
        ["$_FILES: منبع داده و اعتبار آن را قبل از استفاده از superglobal مشخص کنید.", "$_FILES: دادهٔ ورودی کاربر را هرگز بدون اعتبارسنجی و پاک‌سازی استفاده نکنید و به $_REQUEST برای تصمیم‌های امنیتی اعتماد نکنید.", "تمرین کاربردی: یک پارامتر GET را با filter_input بخوانید و در صورت نامعتبر بودن مقدار پیش‌فرض امن برگردانید."],
        "<?php\n// PHP lesson 651: $_FILES\n$_FILES['document'] = ['name' => 'notes.txt', 'size' => 120, 'error' => UPLOAD_ERR_OK];\n$file = $_FILES['document'];\necho $file['name'] . ' (' . $file['size'] . ' bytes) ok: ' . ($file['error'] === UPLOAD_ERR_OK ? 'yes' : 'no');",
        "خروجی نمونه:\nnotes.txt (120 bytes) ok: yes\nنکته: نمونهٔ درس «$_FILES» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "Superglobalها ورودی نامعتمد هستند؛ همیشه نوع و محدودهٔ مقدار را بررسی کنید و خروجی را escape نمایید.",
        "php");

    add(652,
        "$_COOKIE",
        "این درس به موضوع «$_COOKIE» در بخش Superglobalها می‌پردازد. متغیرهای GLOBALS، SERVER، GET، POST، FILES، COOKIE، SESSION، REQUEST و ENV و دسترسی امن، اطلاعات سرور و درخواست، هدرها، متد درخواست، پارامترهای query، URI و آدرس مشتری را یاد می‌گیرید.",
        ["$_COOKIE: منبع داده و اعتبار آن را قبل از استفاده از superglobal مشخص کنید.", "$_COOKIE: دادهٔ ورودی کاربر را هرگز بدون اعتبارسنجی و پاک‌سازی استفاده نکنید و به $_REQUEST برای تصمیم‌های امنیتی اعتماد نکنید.", "تمرین کاربردی: یک پارامتر GET را با filter_input بخوانید و در صورت نامعتبر بودن مقدار پیش‌فرض امن برگردانید."],
        "<?php\n// PHP lesson 652: $_COOKIE\n$_COOKIE['theme'] = 'dark';\necho 'Theme: ' . ($_COOKIE['theme'] ?? 'light');",
        "خروجی نمونه:\nTheme: dark\nنکته: نمونهٔ درس «$_COOKIE» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "Superglobalها ورودی نامعتمد هستند؛ همیشه نوع و محدودهٔ مقدار را بررسی کنید و خروجی را escape نمایید.",
        "php");

    add(653,
        "$_SESSION",
        "این درس به موضوع «$_SESSION» در بخش Superglobalها می‌پردازد. متغیرهای GLOBALS، SERVER، GET، POST، FILES، COOKIE، SESSION، REQUEST و ENV و دسترسی امن، اطلاعات سرور و درخواست، هدرها، متد درخواست، پارامترهای query، URI و آدرس مشتری را یاد می‌گیرید.",
        ["$_SESSION: منبع داده و اعتبار آن را قبل از استفاده از superglobal مشخص کنید.", "$_SESSION: دادهٔ ورودی کاربر را هرگز بدون اعتبارسنجی و پاک‌سازی استفاده نکنید و به $_REQUEST برای تصمیم‌های امنیتی اعتماد نکنید.", "تمرین کاربردی: یک پارامتر GET را با filter_input بخوانید و در صورت نامعتبر بودن مقدار پیش‌فرض امن برگردانید."],
        "<?php\n// PHP lesson 653: $_SESSION\n$_SESSION['user'] = 'Sara';\necho 'Session user: ' . ($_SESSION['user'] ?? 'guest');",
        "خروجی نمونه:\nSession user: Sara\nنکته: نمونهٔ درس «$_SESSION» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "Superglobalها ورودی نامعتمد هستند؛ همیشه نوع و محدودهٔ مقدار را بررسی کنید و خروجی را escape نمایید.",
        "php");

    add(654,
        "$_REQUEST",
        "این درس به موضوع «$_REQUEST» در بخش Superglobalها می‌پردازد. متغیرهای GLOBALS، SERVER، GET، POST، FILES، COOKIE، SESSION، REQUEST و ENV و دسترسی امن، اطلاعات سرور و درخواست، هدرها، متد درخواست، پارامترهای query، URI و آدرس مشتری را یاد می‌گیرید.",
        ["$_REQUEST: منبع داده و اعتبار آن را قبل از استفاده از superglobal مشخص کنید.", "$_REQUEST: دادهٔ ورودی کاربر را هرگز بدون اعتبارسنجی و پاک‌سازی استفاده نکنید و به $_REQUEST برای تصمیم‌های امنیتی اعتماد نکنید.", "تمرین کاربردی: یک پارامتر GET را با filter_input بخوانید و در صورت نامعتبر بودن مقدار پیش‌فرض امن برگردانید."],
        "<?php\n// PHP lesson 654: $_REQUEST\n$_REQUEST['action'] = 'save';\n$action = $_REQUEST['action'] ?? 'view';\necho 'Action: ' . $action;",
        "خروجی نمونه:\nAction: save\nنکته: نمونهٔ درس «$_REQUEST» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "Superglobalها ورودی نامعتمد هستند؛ همیشه نوع و محدودهٔ مقدار را بررسی کنید و خروجی را escape نمایید.",
        "php");

    add(655,
        "$_ENV",
        "این درس به موضوع «$_ENV» در بخش Superglobalها می‌پردازد. متغیرهای GLOBALS، SERVER، GET، POST، FILES، COOKIE، SESSION، REQUEST و ENV و دسترسی امن، اطلاعات سرور و درخواست، هدرها، متد درخواست، پارامترهای query، URI و آدرس مشتری را یاد می‌گیرید.",
        ["$_ENV: منبع داده و اعتبار آن را قبل از استفاده از superglobal مشخص کنید.", "$_ENV: دادهٔ ورودی کاربر را هرگز بدون اعتبارسنجی و پاک‌سازی استفاده نکنید و به $_REQUEST برای تصمیم‌های امنیتی اعتماد نکنید.", "تمرین کاربردی: یک پارامتر GET را با filter_input بخوانید و در صورت نامعتبر بودن مقدار پیش‌فرض امن برگردانید."],
        "<?php\n// PHP lesson 655: $_ENV\n$_ENV['APP_ENV'] = 'local';\necho $_ENV['APP_ENV'];",
        "خروجی نمونه:\nlocal\nنکته: نمونهٔ درس «$_ENV» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "Superglobalها ورودی نامعتمد هستند؛ همیشه نوع و محدودهٔ مقدار را بررسی کنید و خروجی را escape نمایید.",
        "php");

    add(656,
        "Accessing Superglobals",
        "این درس به موضوع «Accessing Superglobals» در بخش Superglobalها می‌پردازد. متغیرهای GLOBALS، SERVER، GET، POST، FILES، COOKIE، SESSION، REQUEST و ENV و دسترسی امن، اطلاعات سرور و درخواست، هدرها، متد درخواست، پارامترهای query، URI و آدرس مشتری را یاد می‌گیرید.",
        ["Accessing Superglobals: منبع داده و اعتبار آن را قبل از استفاده از superglobal مشخص کنید.", "Accessing Superglobals: دادهٔ ورودی کاربر را هرگز بدون اعتبارسنجی و پاک‌سازی استفاده نکنید و به $_REQUEST برای تصمیم‌های امنیتی اعتماد نکنید.", "تمرین کاربردی: یک پارامتر GET را با filter_input بخوانید و در صورت نامعتبر بودن مقدار پیش‌فرض امن برگردانید."],
        "<?php\n// PHP lesson 656: Accessing Superglobals\n$_GET['name'] = '<b>Sara</b>';\n$name = isset($_GET['name']) ? (string) $_GET['name'] : 'Guest';\necho htmlspecialchars($name, ENT_QUOTES, 'UTF-8');",
        "خروجی نمونه:\n&lt;b&gt;Sara&lt;/b&gt;\nنکته: نمونهٔ درس «Accessing Superglobals» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "Superglobalها ورودی نامعتمد هستند؛ همیشه نوع و محدودهٔ مقدار را بررسی کنید و خروجی را escape نمایید.",
        "php");

    add(657,
        "Superglobal Security",
        "این درس به موضوع «Superglobal Security» در بخش Superglobalها می‌پردازد. متغیرهای GLOBALS، SERVER، GET، POST، FILES، COOKIE، SESSION، REQUEST و ENV و دسترسی امن، اطلاعات سرور و درخواست، هدرها، متد درخواست، پارامترهای query، URI و آدرس مشتری را یاد می‌گیرید.",
        ["Superglobal Security: منبع داده و اعتبار آن را قبل از استفاده از superglobal مشخص کنید.", "Superglobal Security: دادهٔ ورودی کاربر را هرگز بدون اعتبارسنجی و پاک‌سازی استفاده نکنید و به $_REQUEST برای تصمیم‌های امنیتی اعتماد نکنید.", "تمرین کاربردی: یک پارامتر GET را با filter_input بخوانید و در صورت نامعتبر بودن مقدار پیش‌فرض امن برگردانید."],
        "<?php\n// PHP lesson 657: Superglobal Security\n$_GET['id'] = '42 or 1=1';\n$id = filter_var($_GET['id'], FILTER_VALIDATE_INT);\necho $id === false ? 'Invalid id' : 'Valid id';",
        "خروجی نمونه:\nInvalid id\nنکته: نمونهٔ درس «Superglobal Security» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "Superglobalها ورودی نامعتمد هستند؛ همیشه نوع و محدودهٔ مقدار را بررسی کنید و خروجی را escape نمایید.",
        "php");

    add(658,
        "Server Information",
        "این درس به موضوع «Server Information» در بخش Superglobalها می‌پردازد. متغیرهای GLOBALS، SERVER، GET، POST، FILES، COOKIE، SESSION، REQUEST و ENV و دسترسی امن، اطلاعات سرور و درخواست، هدرها، متد درخواست، پارامترهای query، URI و آدرس مشتری را یاد می‌گیرید.",
        ["Server Information: منبع داده و اعتبار آن را قبل از استفاده از superglobal مشخص کنید.", "Server Information: دادهٔ ورودی کاربر را هرگز بدون اعتبارسنجی و پاک‌سازی استفاده نکنید و به $_REQUEST برای تصمیم‌های امنیتی اعتماد نکنید.", "تمرین کاربردی: یک پارامتر GET را با filter_input بخوانید و در صورت نامعتبر بودن مقدار پیش‌فرض امن برگردانید."],
        "<?php\n// PHP lesson 658: Server Information\n$_SERVER['SERVER_NAME'] = 'localhost';\n$_SERVER['SERVER_PORT'] = 8000;\necho 'http://' . $_SERVER['SERVER_NAME'] . ':' . $_SERVER['SERVER_PORT'];",
        "خروجی نمونه:\nhttp://localhost:8000\nنکته: نمونهٔ درس «Server Information» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "Superglobalها ورودی نامعتمد هستند؛ همیشه نوع و محدودهٔ مقدار را بررسی کنید و خروجی را escape نمایید.",
        "php");

    add(659,
        "Request Information",
        "این درس به موضوع «Request Information» در بخش Superglobalها می‌پردازد. متغیرهای GLOBALS، SERVER، GET، POST، FILES، COOKIE، SESSION، REQUEST و ENV و دسترسی امن، اطلاعات سرور و درخواست، هدرها، متد درخواست، پارامترهای query، URI و آدرس مشتری را یاد می‌گیرید.",
        ["Request Information: منبع داده و اعتبار آن را قبل از استفاده از superglobal مشخص کنید.", "Request Information: دادهٔ ورودی کاربر را هرگز بدون اعتبارسنجی و پاک‌سازی استفاده نکنید و به $_REQUEST برای تصمیم‌های امنیتی اعتماد نکنید.", "تمرین کاربردی: یک پارامتر GET را با filter_input بخوانید و در صورت نامعتبر بودن مقدار پیش‌فرض امن برگردانید."],
        "<?php\n// PHP lesson 659: Request Information\n$_SERVER['REQUEST_METHOD'] = 'GET';\n$_SERVER['REQUEST_URI'] = '/users?page=2';\necho $_SERVER['REQUEST_METHOD'] . ' ' . $_SERVER['REQUEST_URI'];",
        "خروجی نمونه:\nGET /users?page=2\nنکته: نمونهٔ درس «Request Information» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "Superglobalها ورودی نامعتمد هستند؛ همیشه نوع و محدودهٔ مقدار را بررسی کنید و خروجی را escape نمایید.",
        "php");

    add(660,
        "Environment Variables",
        "این درس به موضوع «Environment Variables» در بخش Superglobalها می‌پردازد. متغیرهای GLOBALS، SERVER، GET، POST، FILES، COOKIE، SESSION، REQUEST و ENV و دسترسی امن، اطلاعات سرور و درخواست، هدرها، متد درخواست، پارامترهای query، URI و آدرس مشتری را یاد می‌گیرید.",
        ["Environment Variables: منبع داده و اعتبار آن را قبل از استفاده از superglobal مشخص کنید.", "Environment Variables: دادهٔ ورودی کاربر را هرگز بدون اعتبارسنجی و پاک‌سازی استفاده نکنید و به $_REQUEST برای تصمیم‌های امنیتی اعتماد نکنید.", "تمرین کاربردی: یک پارامتر GET را با filter_input بخوانید و در صورت نامعتبر بودن مقدار پیش‌فرض امن برگردانید."],
        "<?php\n// PHP lesson 660: Environment Variables\nputenv('APP_MODE=testing');\necho getenv('APP_MODE');",
        "خروجی نمونه:\ntesting\nنکته: نمونهٔ درس «Environment Variables» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "Superglobalها ورودی نامعتمد هستند؛ همیشه نوع و محدودهٔ مقدار را بررسی کنید و خروجی را escape نمایید.",
        "php");

    add(661,
        "HTTP Headers",
        "این درس به موضوع «HTTP Headers» در بخش Superglobalها می‌پردازد. متغیرهای GLOBALS، SERVER، GET، POST، FILES، COOKIE، SESSION، REQUEST و ENV و دسترسی امن، اطلاعات سرور و درخواست، هدرها، متد درخواست، پارامترهای query، URI و آدرس مشتری را یاد می‌گیرید.",
        ["HTTP Headers: منبع داده و اعتبار آن را قبل از استفاده از superglobal مشخص کنید.", "HTTP Headers: دادهٔ ورودی کاربر را هرگز بدون اعتبارسنجی و پاک‌سازی استفاده نکنید و به $_REQUEST برای تصمیم‌های امنیتی اعتماد نکنید.", "تمرین کاربردی: یک پارامتر GET را با filter_input بخوانید و در صورت نامعتبر بودن مقدار پیش‌فرض امن برگردانید."],
        "<?php\n// PHP lesson 661: HTTP Headers\n$_SERVER['HTTP_USER_AGENT'] = 'ExampleBrowser/1.0';\necho $_SERVER['HTTP_USER_AGENT'] ?? 'unknown';",
        "خروجی نمونه:\nExampleBrowser/1.0\nنکته: نمونهٔ درس «HTTP Headers» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "Superglobalها ورودی نامعتمد هستند؛ همیشه نوع و محدودهٔ مقدار را بررسی کنید و خروجی را escape نمایید.",
        "php");

    add(662,
        "Request Method Detection",
        "این درس به موضوع «Request Method Detection» در بخش Superglobalها می‌پردازد. متغیرهای GLOBALS، SERVER، GET، POST، FILES، COOKIE، SESSION، REQUEST و ENV و دسترسی امن، اطلاعات سرور و درخواست، هدرها، متد درخواست، پارامترهای query، URI و آدرس مشتری را یاد می‌گیرید.",
        ["Request Method Detection: منبع داده و اعتبار آن را قبل از استفاده از superglobal مشخص کنید.", "Request Method Detection: دادهٔ ورودی کاربر را هرگز بدون اعتبارسنجی و پاک‌سازی استفاده نکنید و به $_REQUEST برای تصمیم‌های امنیتی اعتماد نکنید.", "تمرین کاربردی: یک پارامتر GET را با filter_input بخوانید و در صورت نامعتبر بودن مقدار پیش‌فرض امن برگردانید."],
        "<?php\n// PHP lesson 662: Request Method Detection\n$_SERVER['REQUEST_METHOD'] = 'POST';\n$method = strtoupper($_SERVER['REQUEST_METHOD'] ?? 'GET');\necho $method;",
        "خروجی نمونه:\nPOST\nنکته: نمونهٔ درس «Request Method Detection» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "Superglobalها ورودی نامعتمد هستند؛ همیشه نوع و محدودهٔ مقدار را بررسی کنید و خروجی را escape نمایید.",
        "php");

    add(663,
        "Query String Parameters",
        "این درس به موضوع «Query String Parameters» در بخش Superglobalها می‌پردازد. متغیرهای GLOBALS، SERVER، GET، POST، FILES، COOKIE، SESSION، REQUEST و ENV و دسترسی امن، اطلاعات سرور و درخواست، هدرها، متد درخواست، پارامترهای query، URI و آدرس مشتری را یاد می‌گیرید.",
        ["Query String Parameters: منبع داده و اعتبار آن را قبل از استفاده از superglobal مشخص کنید.", "Query String Parameters: دادهٔ ورودی کاربر را هرگز بدون اعتبارسنجی و پاک‌سازی استفاده نکنید و به $_REQUEST برای تصمیم‌های امنیتی اعتماد نکنید.", "تمرین کاربردی: یک پارامتر GET را با filter_input بخوانید و در صورت نامعتبر بودن مقدار پیش‌فرض امن برگردانید."],
        "<?php\n// PHP lesson 663: Query String Parameters\nparse_str('page=3&sort=asc', $params);\necho $params['page'] . ' / ' . $params['sort'];",
        "خروجی نمونه:\n3 / asc\nنکته: نمونهٔ درس «Query String Parameters» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "Superglobalها ورودی نامعتمد هستند؛ همیشه نوع و محدودهٔ مقدار را بررسی کنید و خروجی را escape نمایید.",
        "php");

    add(664,
        "Request URI",
        "این درس به موضوع «Request URI» در بخش Superglobalها می‌پردازد. متغیرهای GLOBALS، SERVER، GET، POST، FILES، COOKIE، SESSION، REQUEST و ENV و دسترسی امن، اطلاعات سرور و درخواست، هدرها، متد درخواست، پارامترهای query، URI و آدرس مشتری را یاد می‌گیرید.",
        ["Request URI: منبع داده و اعتبار آن را قبل از استفاده از superglobal مشخص کنید.", "Request URI: دادهٔ ورودی کاربر را هرگز بدون اعتبارسنجی و پاک‌سازی استفاده نکنید و به $_REQUEST برای تصمیم‌های امنیتی اعتماد نکنید.", "تمرین کاربردی: یک پارامتر GET را با filter_input بخوانید و در صورت نامعتبر بودن مقدار پیش‌فرض امن برگردانید."],
        "<?php\n// PHP lesson 664: Request URI\n$_SERVER['REQUEST_URI'] = '/shop/product/5?ref=home';\n$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);\necho $path;",
        "خروجی نمونه:\n/shop/product/5\nنکته: نمونهٔ درس «Request URI» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "Superglobalها ورودی نامعتمد هستند؛ همیشه نوع و محدودهٔ مقدار را بررسی کنید و خروجی را escape نمایید.",
        "php");

    add(665,
        "Remote Address",
        "این درس به موضوع «Remote Address» در بخش Superglobalها می‌پردازد. متغیرهای GLOBALS، SERVER، GET، POST، FILES، COOKIE، SESSION، REQUEST و ENV و دسترسی امن، اطلاعات سرور و درخواست، هدرها، متد درخواست، پارامترهای query، URI و آدرس مشتری را یاد می‌گیرید.",
        ["Remote Address: منبع داده و اعتبار آن را قبل از استفاده از superglobal مشخص کنید.", "Remote Address: دادهٔ ورودی کاربر را هرگز بدون اعتبارسنجی و پاک‌سازی استفاده نکنید و به $_REQUEST برای تصمیم‌های امنیتی اعتماد نکنید.", "تمرین کاربردی: یک پارامتر GET را با filter_input بخوانید و در صورت نامعتبر بودن مقدار پیش‌فرض امن برگردانید."],
        "<?php\n// PHP lesson 665: Remote Address\n$_SERVER['REMOTE_ADDR'] = '127.0.0.1';\n$ip = filter_var($_SERVER['REMOTE_ADDR'] ?? '', FILTER_VALIDATE_IP);\necho $ip === false ? 'Invalid IP' : $ip;",
        "خروجی نمونه:\n127.0.0.1\nنکته: نمونهٔ درس «Remote Address» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "Superglobalها ورودی نامعتمد هستند؛ همیشه نوع و محدودهٔ مقدار را بررسی کنید و خروجی را escape نمایید.",
        "php");

})();
