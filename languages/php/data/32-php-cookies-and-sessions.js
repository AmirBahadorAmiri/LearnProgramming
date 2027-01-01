(function () {
    const add = phpGroup("32. PHP Cookies and Sessions");

    add(736,
        "Introduction to Cookies",
        "این درس به موضوع «Introduction to Cookies» در بخش کوکی‌ها و Sessionها می‌پردازد. کوکی و ساخت و خواندن و به‌روزرسانی و حذف و انقضا و path و domain و Secure و HttpOnly و SameSite، Session و session_start و داده‌ها و حذف و destroy و regenerate، پیکربندی و امنیت و fixation و hijacking و handler سفارشی را یاد می‌گیرید.",
        ["Introduction to Cookies: دادهٔ نگهداری‌شده را از نظر حساسیت و طول عمر بررسی کنید.", "Introduction to Cookies: کوکی‌های نشست را با Secure و HttpOnly و SameSite محافظت کنید و پس از ورود شناسهٔ نشست را بازتولید نمایید.", "تمرین کاربردی: یک session را مقداردهی کنید، مقدار را به‌روزرسانی و سپس پاک و نابود کنید."],
        "<?php\n// PHP lesson 736: Introduction to Cookies\n$_COOKIE['theme'] = 'dark';\necho 'Saved cookie value: ' . $_COOKIE['theme'];",
        "خروجی نمونه:\nSaved cookie value: dark\nنکته: نمونهٔ درس «Introduction to Cookies» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "در production از HTTPS و تنظیمات امن session و ذخیره‌سازی سمت سرور استفاده کنید و دادهٔ حساس را در کوکی نگه ندارید.",
        "php");

    add(737,
        "Creating Cookies",
        "این درس به موضوع «Creating Cookies» در بخش کوکی‌ها و Sessionها می‌پردازد. کوکی و ساخت و خواندن و به‌روزرسانی و حذف و انقضا و path و domain و Secure و HttpOnly و SameSite، Session و session_start و داده‌ها و حذف و destroy و regenerate، پیکربندی و امنیت و fixation و hijacking و handler سفارشی را یاد می‌گیرید.",
        ["Creating Cookies: دادهٔ نگهداری‌شده را از نظر حساسیت و طول عمر بررسی کنید.", "Creating Cookies: کوکی‌های نشست را با Secure و HttpOnly و SameSite محافظت کنید و پس از ورود شناسهٔ نشست را بازتولید نمایید.", "تمرین کاربردی: یک session را مقداردهی کنید، مقدار را به‌روزرسانی و سپس پاک و نابود کنید."],
        "<?php\n// PHP lesson 737: Creating Cookies\nsetcookie('theme', 'dark', time() + 3600, '/');\necho 'Cookie created';",
        "خروجی نمونه:\nCookie created\nنکته: نمونهٔ درس «Creating Cookies» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "در production از HTTPS و تنظیمات امن session و ذخیره‌سازی سمت سرور استفاده کنید و دادهٔ حساس را در کوکی نگه ندارید.",
        "php");

    add(738,
        "setcookie()",
        "این درس به موضوع «setcookie()» در بخش کوکی‌ها و Sessionها می‌پردازد. کوکی و ساخت و خواندن و به‌روزرسانی و حذف و انقضا و path و domain و Secure و HttpOnly و SameSite، Session و session_start و داده‌ها و حذف و destroy و regenerate، پیکربندی و امنیت و fixation و hijacking و handler سفارشی را یاد می‌گیرید.",
        ["setcookie(): دادهٔ نگهداری‌شده را از نظر حساسیت و طول عمر بررسی کنید.", "setcookie(): کوکی‌های نشست را با Secure و HttpOnly و SameSite محافظت کنید و پس از ورود شناسهٔ نشست را بازتولید نمایید.", "تمرین کاربردی: یک session را مقداردهی کنید، مقدار را به‌روزرسانی و سپس پاک و نابود کنید."],
        "<?php\n// PHP lesson 738: setcookie()\nsetcookie('language', 'php', ['expires' => time() + 3600, 'path' => '/', 'secure' => true, 'httponly' => true, 'samesite' => 'Lax']);\necho 'setcookie called';",
        "خروجی نمونه:\nsetcookie called\nنکته: نمونهٔ درس «setcookie()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "در production از HTTPS و تنظیمات امن session و ذخیره‌سازی سمت سرور استفاده کنید و دادهٔ حساس را در کوکی نگه ندارید.",
        "php");

    add(739,
        "Reading Cookies",
        "این درس به موضوع «Reading Cookies» در بخش کوکی‌ها و Sessionها می‌پردازد. کوکی و ساخت و خواندن و به‌روزرسانی و حذف و انقضا و path و domain و Secure و HttpOnly و SameSite، Session و session_start و داده‌ها و حذف و destroy و regenerate، پیکربندی و امنیت و fixation و hijacking و handler سفارشی را یاد می‌گیرید.",
        ["Reading Cookies: دادهٔ نگهداری‌شده را از نظر حساسیت و طول عمر بررسی کنید.", "Reading Cookies: کوکی‌های نشست را با Secure و HttpOnly و SameSite محافظت کنید و پس از ورود شناسهٔ نشست را بازتولید نمایید.", "تمرین کاربردی: یک session را مقداردهی کنید، مقدار را به‌روزرسانی و سپس پاک و نابود کنید."],
        "<?php\n// PHP lesson 739: Reading Cookies\n$_COOKIE['language'] = 'php';\necho 'Language cookie: ' . ($_COOKIE['language'] ?? 'not set');",
        "خروجی نمونه:\nLanguage cookie: php\nنکته: نمونهٔ درس «Reading Cookies» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "در production از HTTPS و تنظیمات امن session و ذخیره‌سازی سمت سرور استفاده کنید و دادهٔ حساس را در کوکی نگه ندارید.",
        "php");

    add(740,
        "Updating Cookies",
        "این درس به موضوع «Updating Cookies» در بخش کوکی‌ها و Sessionها می‌پردازد. کوکی و ساخت و خواندن و به‌روزرسانی و حذف و انقضا و path و domain و Secure و HttpOnly و SameSite، Session و session_start و داده‌ها و حذف و destroy و regenerate، پیکربندی و امنیت و fixation و hijacking و handler سفارشی را یاد می‌گیرید.",
        ["Updating Cookies: دادهٔ نگهداری‌شده را از نظر حساسیت و طول عمر بررسی کنید.", "Updating Cookies: کوکی‌های نشست را با Secure و HttpOnly و SameSite محافظت کنید و پس از ورود شناسهٔ نشست را بازتولید نمایید.", "تمرین کاربردی: یک session را مقداردهی کنید، مقدار را به‌روزرسانی و سپس پاک و نابود کنید."],
        "<?php\n// PHP lesson 740: Updating Cookies\n$_COOKIE['theme'] = 'dark';\n$_COOKIE['theme'] = 'light';\necho $_COOKIE['theme'];",
        "خروجی نمونه:\nlight\nنکته: نمونهٔ درس «Updating Cookies» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "در production از HTTPS و تنظیمات امن session و ذخیره‌سازی سمت سرور استفاده کنید و دادهٔ حساس را در کوکی نگه ندارید.",
        "php");

    add(741,
        "Deleting Cookies",
        "این درس به موضوع «Deleting Cookies» در بخش کوکی‌ها و Sessionها می‌پردازد. کوکی و ساخت و خواندن و به‌روزرسانی و حذف و انقضا و path و domain و Secure و HttpOnly و SameSite، Session و session_start و داده‌ها و حذف و destroy و regenerate، پیکربندی و امنیت و fixation و hijacking و handler سفارشی را یاد می‌گیرید.",
        ["Deleting Cookies: دادهٔ نگهداری‌شده را از نظر حساسیت و طول عمر بررسی کنید.", "Deleting Cookies: کوکی‌های نشست را با Secure و HttpOnly و SameSite محافظت کنید و پس از ورود شناسهٔ نشست را بازتولید نمایید.", "تمرین کاربردی: یک session را مقداردهی کنید، مقدار را به‌روزرسانی و سپس پاک و نابود کنید."],
        "<?php\n// PHP lesson 741: Deleting Cookies\nsetcookie('theme', '', time() - 3600, '/');\nunset($_COOKIE['theme']);\necho isset($_COOKIE['theme']) ? 'still set' : 'Cookie removed';",
        "خروجی نمونه:\nCookie removed\nنکته: نمونهٔ درس «Deleting Cookies» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "در production از HTTPS و تنظیمات امن session و ذخیره‌سازی سمت سرور استفاده کنید و دادهٔ حساس را در کوکی نگه ندارید.",
        "php");

    add(742,
        "Cookie Expiration",
        "این درس به موضوع «Cookie Expiration» در بخش کوکی‌ها و Sessionها می‌پردازد. کوکی و ساخت و خواندن و به‌روزرسانی و حذف و انقضا و path و domain و Secure و HttpOnly و SameSite، Session و session_start و داده‌ها و حذف و destroy و regenerate، پیکربندی و امنیت و fixation و hijacking و handler سفارشی را یاد می‌گیرید.",
        ["Cookie Expiration: دادهٔ نگهداری‌شده را از نظر حساسیت و طول عمر بررسی کنید.", "Cookie Expiration: کوکی‌های نشست را با Secure و HttpOnly و SameSite محافظت کنید و پس از ورود شناسهٔ نشست را بازتولید نمایید.", "تمرین کاربردی: یک session را مقداردهی کنید، مقدار را به‌روزرسانی و سپس پاک و نابود کنید."],
        "<?php\n// PHP lesson 742: Cookie Expiration\n$lifetime = 60 * 60 * 24 * 7;\necho 'Cookie lifetime: ' . $lifetime . ' seconds';",
        "خروجی نمونه:\nCookie lifetime: 604800 seconds\nنکته: نمونهٔ درس «Cookie Expiration» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "در production از HTTPS و تنظیمات امن session و ذخیره‌سازی سمت سرور استفاده کنید و دادهٔ حساس را در کوکی نگه ندارید.",
        "php");

    add(743,
        "Cookie Path and Domain",
        "این درس به موضوع «Cookie Path and Domain» در بخش کوکی‌ها و Sessionها می‌پردازد. کوکی و ساخت و خواندن و به‌روزرسانی و حذف و انقضا و path و domain و Secure و HttpOnly و SameSite، Session و session_start و داده‌ها و حذف و destroy و regenerate، پیکربندی و امنیت و fixation و hijacking و handler سفارشی را یاد می‌گیرید.",
        ["Cookie Path and Domain: دادهٔ نگهداری‌شده را از نظر حساسیت و طول عمر بررسی کنید.", "Cookie Path and Domain: کوکی‌های نشست را با Secure و HttpOnly و SameSite محافظت کنید و پس از ورود شناسهٔ نشست را بازتولید نمایید.", "تمرین کاربردی: یک session را مقداردهی کنید، مقدار را به‌روزرسانی و سپس پاک و نابود کنید."],
        "<?php\n// PHP lesson 743: Cookie Path and Domain\nsetcookie('prefs', 'grid', ['expires' => time() + 3600, 'path' => '/account', 'domain' => 'example.com']);\necho 'Scoped cookie set for /account';",
        "خروجی نمونه:\nScoped cookie set for /account\nنکته: نمونهٔ درس «Cookie Path and Domain» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "در production از HTTPS و تنظیمات امن session و ذخیره‌سازی سمت سرور استفاده کنید و دادهٔ حساس را در کوکی نگه ندارید.",
        "php");

    add(744,
        "Secure Cookie Attribute",
        "این درس به موضوع «Secure Cookie Attribute» در بخش کوکی‌ها و Sessionها می‌پردازد. کوکی و ساخت و خواندن و به‌روزرسانی و حذف و انقضا و path و domain و Secure و HttpOnly و SameSite، Session و session_start و داده‌ها و حذف و destroy و regenerate، پیکربندی و امنیت و fixation و hijacking و handler سفارشی را یاد می‌گیرید.",
        ["Secure Cookie Attribute: دادهٔ نگهداری‌شده را از نظر حساسیت و طول عمر بررسی کنید.", "Secure Cookie Attribute: کوکی‌های نشست را با Secure و HttpOnly و SameSite محافظت کنید و پس از ورود شناسهٔ نشست را بازتولید نمایید.", "تمرین کاربردی: یک session را مقداردهی کنید، مقدار را به‌روزرسانی و سپس پاک و نابود کنید."],
        "<?php\n// PHP lesson 744: Secure Cookie Attribute\nsetcookie('session', 'abc', ['secure' => true]);\necho 'Secure attribute enabled';",
        "خروجی نمونه:\nSecure attribute enabled\nنکته: نمونهٔ درس «Secure Cookie Attribute» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "در production از HTTPS و تنظیمات امن session و ذخیره‌سازی سمت سرور استفاده کنید و دادهٔ حساس را در کوکی نگه ندارید.",
        "php");

    add(745,
        "HttpOnly Cookie Attribute",
        "این درس به موضوع «HttpOnly Cookie Attribute» در بخش کوکی‌ها و Sessionها می‌پردازد. کوکی و ساخت و خواندن و به‌روزرسانی و حذف و انقضا و path و domain و Secure و HttpOnly و SameSite، Session و session_start و داده‌ها و حذف و destroy و regenerate، پیکربندی و امنیت و fixation و hijacking و handler سفارشی را یاد می‌گیرید.",
        ["HttpOnly Cookie Attribute: دادهٔ نگهداری‌شده را از نظر حساسیت و طول عمر بررسی کنید.", "HttpOnly Cookie Attribute: کوکی‌های نشست را با Secure و HttpOnly و SameSite محافظت کنید و پس از ورود شناسهٔ نشست را بازتولید نمایید.", "تمرین کاربردی: یک session را مقداردهی کنید، مقدار را به‌روزرسانی و سپس پاک و نابود کنید."],
        "<?php\n// PHP lesson 745: HttpOnly Cookie Attribute\nsetcookie('session', 'abc', ['httponly' => true]);\necho 'HttpOnly attribute enabled';",
        "خروجی نمونه:\nHttpOnly attribute enabled\nنکته: نمونهٔ درس «HttpOnly Cookie Attribute» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "در production از HTTPS و تنظیمات امن session و ذخیره‌سازی سمت سرور استفاده کنید و دادهٔ حساس را در کوکی نگه ندارید.",
        "php");

    add(746,
        "SameSite Cookie Attribute",
        "این درس به موضوع «SameSite Cookie Attribute» در بخش کوکی‌ها و Sessionها می‌پردازد. کوکی و ساخت و خواندن و به‌روزرسانی و حذف و انقضا و path و domain و Secure و HttpOnly و SameSite، Session و session_start و داده‌ها و حذف و destroy و regenerate، پیکربندی و امنیت و fixation و hijacking و handler سفارشی را یاد می‌گیرید.",
        ["SameSite Cookie Attribute: دادهٔ نگهداری‌شده را از نظر حساسیت و طول عمر بررسی کنید.", "SameSite Cookie Attribute: کوکی‌های نشست را با Secure و HttpOnly و SameSite محافظت کنید و پس از ورود شناسهٔ نشست را بازتولید نمایید.", "تمرین کاربردی: یک session را مقداردهی کنید، مقدار را به‌روزرسانی و سپس پاک و نابود کنید."],
        "<?php\n// PHP lesson 746: SameSite Cookie Attribute\nsetcookie('session', 'abc', ['samesite' => 'Strict']);\necho 'SameSite=Strict configured';",
        "خروجی نمونه:\nSameSite=Strict configured\nنکته: نمونهٔ درس «SameSite Cookie Attribute» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "در production از HTTPS و تنظیمات امن session و ذخیره‌سازی سمت سرور استفاده کنید و دادهٔ حساس را در کوکی نگه ندارید.",
        "php");

    add(747,
        "Introduction to Sessions",
        "این درس به موضوع «Introduction to Sessions» در بخش کوکی‌ها و Sessionها می‌پردازد. کوکی و ساخت و خواندن و به‌روزرسانی و حذف و انقضا و path و domain و Secure و HttpOnly و SameSite، Session و session_start و داده‌ها و حذف و destroy و regenerate، پیکربندی و امنیت و fixation و hijacking و handler سفارشی را یاد می‌گیرید.",
        ["Introduction to Sessions: دادهٔ نگهداری‌شده را از نظر حساسیت و طول عمر بررسی کنید.", "Introduction to Sessions: کوکی‌های نشست را با Secure و HttpOnly و SameSite محافظت کنید و پس از ورود شناسهٔ نشست را بازتولید نمایید.", "تمرین کاربردی: یک session را مقداردهی کنید، مقدار را به‌روزرسانی و سپس پاک و نابود کنید."],
        "<?php\n// PHP lesson 747: Introduction to Sessions\n$_SESSION['cart'] = ['book'];\necho count($_SESSION['cart']) . ' item in session';",
        "خروجی نمونه:\n1 item in session\nنکته: نمونهٔ درس «Introduction to Sessions» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "در production از HTTPS و تنظیمات امن session و ذخیره‌سازی سمت سرور استفاده کنید و دادهٔ حساس را در کوکی نگه ندارید.",
        "php");

    add(748,
        "Session Initialization",
        "این درس به موضوع «Session Initialization» در بخش کوکی‌ها و Sessionها می‌پردازد. کوکی و ساخت و خواندن و به‌روزرسانی و حذف و انقضا و path و domain و Secure و HttpOnly و SameSite، Session و session_start و داده‌ها و حذف و destroy و regenerate، پیکربندی و امنیت و fixation و hijacking و handler سفارشی را یاد می‌گیرید.",
        ["Session Initialization: دادهٔ نگهداری‌شده را از نظر حساسیت و طول عمر بررسی کنید.", "Session Initialization: کوکی‌های نشست را با Secure و HttpOnly و SameSite محافظت کنید و پس از ورود شناسهٔ نشست را بازتولید نمایید.", "تمرین کاربردی: یک session را مقداردهی کنید، مقدار را به‌روزرسانی و سپس پاک و نابود کنید."],
        "<?php\n// PHP lesson 748: Session Initialization\nsession_start();\necho session_status() === PHP_SESSION_ACTIVE ? 'Session started' : 'Failed';\nsession_destroy();",
        "خروجی نمونه:\nSession started\nنکته: نمونهٔ درس «Session Initialization» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "در production از HTTPS و تنظیمات امن session و ذخیره‌سازی سمت سرور استفاده کنید و دادهٔ حساس را در کوکی نگه ندارید.",
        "php");

    add(749,
        "session_start()",
        "این درس به موضوع «session_start()» در بخش کوکی‌ها و Sessionها می‌پردازد. کوکی و ساخت و خواندن و به‌روزرسانی و حذف و انقضا و path و domain و Secure و HttpOnly و SameSite، Session و session_start و داده‌ها و حذف و destroy و regenerate، پیکربندی و امنیت و fixation و hijacking و handler سفارشی را یاد می‌گیرید.",
        ["session_start(): دادهٔ نگهداری‌شده را از نظر حساسیت و طول عمر بررسی کنید.", "session_start(): کوکی‌های نشست را با Secure و HttpOnly و SameSite محافظت کنید و پس از ورود شناسهٔ نشست را بازتولید نمایید.", "تمرین کاربردی: یک session را مقداردهی کنید، مقدار را به‌روزرسانی و سپس پاک و نابود کنید."],
        "<?php\n// PHP lesson 749: session_start()\nsession_start();\necho session_status() === PHP_SESSION_ACTIVE ? 'Session active' : 'Session inactive';\nsession_destroy();",
        "خروجی نمونه:\nSession active\nنکته: نمونهٔ درس «session_start()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "در production از HTTPS و تنظیمات امن session و ذخیره‌سازی سمت سرور استفاده کنید و دادهٔ حساس را در کوکی نگه ندارید.",
        "php");

    add(750,
        "Session Variables",
        "این درس به موضوع «Session Variables» در بخش کوکی‌ها و Sessionها می‌پردازد. کوکی و ساخت و خواندن و به‌روزرسانی و حذف و انقضا و path و domain و Secure و HttpOnly و SameSite، Session و session_start و داده‌ها و حذف و destroy و regenerate، پیکربندی و امنیت و fixation و hijacking و handler سفارشی را یاد می‌گیرید.",
        ["Session Variables: دادهٔ نگهداری‌شده را از نظر حساسیت و طول عمر بررسی کنید.", "Session Variables: کوکی‌های نشست را با Secure و HttpOnly و SameSite محافظت کنید و پس از ورود شناسهٔ نشست را بازتولید نمایید.", "تمرین کاربردی: یک session را مقداردهی کنید، مقدار را به‌روزرسانی و سپس پاک و نابود کنید."],
        "<?php\n// PHP lesson 750: Session Variables\nsession_start();\n$_SESSION['user'] = 'Sara';\n$_SESSION['role'] = 'admin';\necho $_SESSION['user'] . ' is ' . $_SESSION['role'];\nsession_destroy();",
        "خروجی نمونه:\nSara is admin\nنکته: نمونهٔ درس «Session Variables» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "در production از HTTPS و تنظیمات امن session و ذخیره‌سازی سمت سرور استفاده کنید و دادهٔ حساس را در کوکی نگه ندارید.",
        "php");

    add(751,
        "Session Storage",
        "این درس به موضوع «Session Storage» در بخش کوکی‌ها و Sessionها می‌پردازد. کوکی و ساخت و خواندن و به‌روزرسانی و حذف و انقضا و path و domain و Secure و HttpOnly و SameSite، Session و session_start و داده‌ها و حذف و destroy و regenerate، پیکربندی و امنیت و fixation و hijacking و handler سفارشی را یاد می‌گیرید.",
        ["Session Storage: دادهٔ نگهداری‌شده را از نظر حساسیت و طول عمر بررسی کنید.", "Session Storage: کوکی‌های نشست را با Secure و HttpOnly و SameSite محافظت کنید و پس از ورود شناسهٔ نشست را بازتولید نمایید.", "تمرین کاربردی: یک session را مقداردهی کنید، مقدار را به‌روزرسانی و سپس پاک و نابود کنید."],
        "<?php\n// PHP lesson 751: Session Storage\nsession_start();\n$_SESSION['theme'] = 'dark';\necho 'Session storage path configured: ' . (session_save_path() !== '' ? 'yes' : 'default');\nsession_destroy();",
        "خروجی نمونه:\nSession storage path configured: yes\nنکته: نمونهٔ درس «Session Storage» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "در production از HTTPS و تنظیمات امن session و ذخیره‌سازی سمت سرور استفاده کنید و دادهٔ حساس را در کوکی نگه ندارید.",
        "php");

    add(752,
        "Reading Session Data",
        "این درس به موضوع «Reading Session Data» در بخش کوکی‌ها و Sessionها می‌پردازد. کوکی و ساخت و خواندن و به‌روزرسانی و حذف و انقضا و path و domain و Secure و HttpOnly و SameSite، Session و session_start و داده‌ها و حذف و destroy و regenerate، پیکربندی و امنیت و fixation و hijacking و handler سفارشی را یاد می‌گیرید.",
        ["Reading Session Data: دادهٔ نگهداری‌شده را از نظر حساسیت و طول عمر بررسی کنید.", "Reading Session Data: کوکی‌های نشست را با Secure و HttpOnly و SameSite محافظت کنید و پس از ورود شناسهٔ نشست را بازتولید نمایید.", "تمرین کاربردی: یک session را مقداردهی کنید، مقدار را به‌روزرسانی و سپس پاک و نابود کنید."],
        "<?php\n// PHP lesson 752: Reading Session Data\nsession_start();\n$_SESSION['counter'] = 5;\necho isset($_SESSION['counter']) ? $_SESSION['counter'] : 0;\nsession_destroy();",
        "خروجی نمونه:\n5\nنکته: نمونهٔ درس «Reading Session Data» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "در production از HTTPS و تنظیمات امن session و ذخیره‌سازی سمت سرور استفاده کنید و دادهٔ حساس را در کوکی نگه ندارید.",
        "php");

    add(753,
        "Updating Session Data",
        "این درس به موضوع «Updating Session Data» در بخش کوکی‌ها و Sessionها می‌پردازد. کوکی و ساخت و خواندن و به‌روزرسانی و حذف و انقضا و path و domain و Secure و HttpOnly و SameSite، Session و session_start و داده‌ها و حذف و destroy و regenerate، پیکربندی و امنیت و fixation و hijacking و handler سفارشی را یاد می‌گیرید.",
        ["Updating Session Data: دادهٔ نگهداری‌شده را از نظر حساسیت و طول عمر بررسی کنید.", "Updating Session Data: کوکی‌های نشست را با Secure و HttpOnly و SameSite محافظت کنید و پس از ورود شناسهٔ نشست را بازتولید نمایید.", "تمرین کاربردی: یک session را مقداردهی کنید، مقدار را به‌روزرسانی و سپس پاک و نابود کنید."],
        "<?php\n// PHP lesson 753: Updating Session Data\nsession_start();\n$_SESSION['counter'] = 5;\n$_SESSION['counter']++;\necho $_SESSION['counter'];\nsession_destroy();",
        "خروجی نمونه:\n6\nنکته: نمونهٔ درس «Updating Session Data» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "در production از HTTPS و تنظیمات امن session و ذخیره‌سازی سمت سرور استفاده کنید و دادهٔ حساس را در کوکی نگه ندارید.",
        "php");

    add(754,
        "Removing Session Variables",
        "این درس به موضوع «Removing Session Variables» در بخش کوکی‌ها و Sessionها می‌پردازد. کوکی و ساخت و خواندن و به‌روزرسانی و حذف و انقضا و path و domain و Secure و HttpOnly و SameSite، Session و session_start و داده‌ها و حذف و destroy و regenerate، پیکربندی و امنیت و fixation و hijacking و handler سفارشی را یاد می‌گیرید.",
        ["Removing Session Variables: دادهٔ نگهداری‌شده را از نظر حساسیت و طول عمر بررسی کنید.", "Removing Session Variables: کوکی‌های نشست را با Secure و HttpOnly و SameSite محافظت کنید و پس از ورود شناسهٔ نشست را بازتولید نمایید.", "تمرین کاربردی: یک session را مقداردهی کنید، مقدار را به‌روزرسانی و سپس پاک و نابود کنید."],
        "<?php\n// PHP lesson 754: Removing Session Variables\nsession_start();\n$_SESSION['user'] = 'Sara';\n$_SESSION['role'] = 'admin';\necho $_SESSION['user'] . ' is ' . $_SESSION['role'];\nsession_destroy();",
        "خروجی نمونه:\nSara is admin\nنکته: نمونهٔ درس «Removing Session Variables» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "در production از HTTPS و تنظیمات امن session و ذخیره‌سازی سمت سرور استفاده کنید و دادهٔ حساس را در کوکی نگه ندارید.",
        "php");

    add(755,
        "session_unset()",
        "این درس به موضوع «session_unset()» در بخش کوکی‌ها و Sessionها می‌پردازد. کوکی و ساخت و خواندن و به‌روزرسانی و حذف و انقضا و path و domain و Secure و HttpOnly و SameSite، Session و session_start و داده‌ها و حذف و destroy و regenerate، پیکربندی و امنیت و fixation و hijacking و handler سفارشی را یاد می‌گیرید.",
        ["session_unset(): دادهٔ نگهداری‌شده را از نظر حساسیت و طول عمر بررسی کنید.", "session_unset(): کوکی‌های نشست را با Secure و HttpOnly و SameSite محافظت کنید و پس از ورود شناسهٔ نشست را بازتولید نمایید.", "تمرین کاربردی: یک session را مقداردهی کنید، مقدار را به‌روزرسانی و سپس پاک و نابود کنید."],
        "<?php\n// PHP lesson 755: session_unset()\nsession_start();\n$_SESSION['user'] = 'Sara';\nsession_unset();\necho empty($_SESSION) ? 'Session cleared' : 'still set';\nsession_destroy();",
        "خروجی نمونه:\nSession cleared\nنکته: نمونهٔ درس «session_unset()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "در production از HTTPS و تنظیمات امن session و ذخیره‌سازی سمت سرور استفاده کنید و دادهٔ حساس را در کوکی نگه ندارید.",
        "php");

    add(756,
        "session_destroy()",
        "این درس به موضوع «session_destroy()» در بخش کوکی‌ها و Sessionها می‌پردازد. کوکی و ساخت و خواندن و به‌روزرسانی و حذف و انقضا و path و domain و Secure و HttpOnly و SameSite، Session و session_start و داده‌ها و حذف و destroy و regenerate، پیکربندی و امنیت و fixation و hijacking و handler سفارشی را یاد می‌گیرید.",
        ["session_destroy(): دادهٔ نگهداری‌شده را از نظر حساسیت و طول عمر بررسی کنید.", "session_destroy(): کوکی‌های نشست را با Secure و HttpOnly و SameSite محافظت کنید و پس از ورود شناسهٔ نشست را بازتولید نمایید.", "تمرین کاربردی: یک session را مقداردهی کنید، مقدار را به‌روزرسانی و سپس پاک و نابود کنید."],
        "<?php\n// PHP lesson 756: session_destroy()\nsession_start();\n$_SESSION['user'] = 'Sara';\nsession_destroy();\necho 'Session destroyed';",
        "خروجی نمونه:\nSession destroyed\nنکته: نمونهٔ درس «session_destroy()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "در production از HTTPS و تنظیمات امن session و ذخیره‌سازی سمت سرور استفاده کنید و دادهٔ حساس را در کوکی نگه ندارید.",
        "php");

    add(757,
        "Session Regeneration",
        "این درس به موضوع «Session Regeneration» در بخش کوکی‌ها و Sessionها می‌پردازد. کوکی و ساخت و خواندن و به‌روزرسانی و حذف و انقضا و path و domain و Secure و HttpOnly و SameSite، Session و session_start و داده‌ها و حذف و destroy و regenerate، پیکربندی و امنیت و fixation و hijacking و handler سفارشی را یاد می‌گیرید.",
        ["Session Regeneration: دادهٔ نگهداری‌شده را از نظر حساسیت و طول عمر بررسی کنید.", "Session Regeneration: کوکی‌های نشست را با Secure و HttpOnly و SameSite محافظت کنید و پس از ورود شناسهٔ نشست را بازتولید نمایید.", "تمرین کاربردی: یک session را مقداردهی کنید، مقدار را به‌روزرسانی و سپس پاک و نابود کنید."],
        "<?php\n// PHP lesson 757: Session Regeneration\nsession_start();\n$old = session_id();\nsession_regenerate_id(true);\necho ($old !== session_id() && session_id() !== '') ? 'Session ID regenerated' : 'same id';\nsession_destroy();",
        "خروجی نمونه:\nSession ID regenerated\nنکته: نمونهٔ درس «Session Regeneration» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "در production از HTTPS و تنظیمات امن session و ذخیره‌سازی سمت سرور استفاده کنید و دادهٔ حساس را در کوکی نگه ندارید.",
        "php");

    add(758,
        "session_regenerate_id()",
        "این درس به موضوع «session_regenerate_id()» در بخش کوکی‌ها و Sessionها می‌پردازد. کوکی و ساخت و خواندن و به‌روزرسانی و حذف و انقضا و path و domain و Secure و HttpOnly و SameSite، Session و session_start و داده‌ها و حذف و destroy و regenerate، پیکربندی و امنیت و fixation و hijacking و handler سفارشی را یاد می‌گیرید.",
        ["session_regenerate_id(): دادهٔ نگهداری‌شده را از نظر حساسیت و طول عمر بررسی کنید.", "session_regenerate_id(): کوکی‌های نشست را با Secure و HttpOnly و SameSite محافظت کنید و پس از ورود شناسهٔ نشست را بازتولید نمایید.", "تمرین کاربردی: یک session را مقداردهی کنید، مقدار را به‌روزرسانی و سپس پاک و نابود کنید."],
        "<?php\n// PHP lesson 758: session_regenerate_id()\nsession_start();\n$old = session_id();\nsession_regenerate_id(true);\necho $old === session_id() ? 'not changed' : 'regenerated';\nsession_destroy();",
        "خروجی نمونه:\nregenerated\nنکته: نمونهٔ درس «session_regenerate_id()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "در production از HTTPS و تنظیمات امن session و ذخیره‌سازی سمت سرور استفاده کنید و دادهٔ حساس را در کوکی نگه ندارید.",
        "php");

    add(759,
        "Session Configuration",
        "این درس به موضوع «Session Configuration» در بخش کوکی‌ها و Sessionها می‌پردازد. کوکی و ساخت و خواندن و به‌روزرسانی و حذف و انقضا و path و domain و Secure و HttpOnly و SameSite، Session و session_start و داده‌ها و حذف و destroy و regenerate، پیکربندی و امنیت و fixation و hijacking و handler سفارشی را یاد می‌گیرید.",
        ["Session Configuration: دادهٔ نگهداری‌شده را از نظر حساسیت و طول عمر بررسی کنید.", "Session Configuration: کوکی‌های نشست را با Secure و HttpOnly و SameSite محافظت کنید و پس از ورود شناسهٔ نشست را بازتولید نمایید.", "تمرین کاربردی: یک session را مقداردهی کنید، مقدار را به‌روزرسانی و سپس پاک و نابود کنید."],
        "<?php\n// PHP lesson 759: Session Configuration\nini_set('session.name', 'APPSESS');\necho ini_get('session.name');",
        "خروجی نمونه:\nAPPSESS\nنکته: نمونهٔ درس «Session Configuration» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "در production از HTTPS و تنظیمات امن session و ذخیره‌سازی سمت سرور استفاده کنید و دادهٔ حساس را در کوکی نگه ندارید.",
        "php");

    add(760,
        "Session Security",
        "این درس به موضوع «Session Security» در بخش کوکی‌ها و Sessionها می‌پردازد. کوکی و ساخت و خواندن و به‌روزرسانی و حذف و انقضا و path و domain و Secure و HttpOnly و SameSite، Session و session_start و داده‌ها و حذف و destroy و regenerate، پیکربندی و امنیت و fixation و hijacking و handler سفارشی را یاد می‌گیرید.",
        ["Session Security: دادهٔ نگهداری‌شده را از نظر حساسیت و طول عمر بررسی کنید.", "Session Security: کوکی‌های نشست را با Secure و HttpOnly و SameSite محافظت کنید و پس از ورود شناسهٔ نشست را بازتولید نمایید.", "تمرین کاربردی: یک session را مقداردهی کنید، مقدار را به‌روزرسانی و سپس پاک و نابود کنید."],
        "<?php\n// PHP lesson 760: Session Security\nini_set('session.cookie_httponly', '1');\nini_set('session.cookie_secure', '1');\nini_set('session.cookie_samesite', 'Strict');\nini_set('session.use_strict_mode', '1');\necho implode(', ', [ini_get('session.cookie_httponly'), ini_get('session.cookie_secure'), ini_get('session.cookie_samesite'), ini_get('session.use_strict_mode')]);",
        "خروجی نمونه:\n1, 1, Strict, 1\nنکته: نمونهٔ درس «Session Security» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "در production از HTTPS و تنظیمات امن session و ذخیره‌سازی سمت سرور استفاده کنید و دادهٔ حساس را در کوکی نگه ندارید.",
        "php");

    add(761,
        "Session Fixation",
        "این درس به موضوع «Session Fixation» در بخش کوکی‌ها و Sessionها می‌پردازد. کوکی و ساخت و خواندن و به‌روزرسانی و حذف و انقضا و path و domain و Secure و HttpOnly و SameSite، Session و session_start و داده‌ها و حذف و destroy و regenerate، پیکربندی و امنیت و fixation و hijacking و handler سفارشی را یاد می‌گیرید.",
        ["Session Fixation: دادهٔ نگهداری‌شده را از نظر حساسیت و طول عمر بررسی کنید.", "Session Fixation: کوکی‌های نشست را با Secure و HttpOnly و SameSite محافظت کنید و پس از ورود شناسهٔ نشست را بازتولید نمایید.", "تمرین کاربردی: یک session را مقداردهی کنید، مقدار را به‌روزرسانی و سپس پاک و نابود کنید."],
        "<?php\n// PHP lesson 761: Session Fixation\nsession_start();\n$old = session_id();\nsession_regenerate_id(true);\necho $old !== session_id() ? 'Fixation prevented after login' : 'Session not regenerated';\nsession_destroy();",
        "خروجی نمونه:\nFixation prevented after login\nنکته: نمونهٔ درس «Session Fixation» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "در production از HTTPS و تنظیمات امن session و ذخیره‌سازی سمت سرور استفاده کنید و دادهٔ حساس را در کوکی نگه ندارید.",
        "php");

    add(762,
        "Session Hijacking",
        "این درس به موضوع «Session Hijacking» در بخش کوکی‌ها و Sessionها می‌پردازد. کوکی و ساخت و خواندن و به‌روزرسانی و حذف و انقضا و path و domain و Secure و HttpOnly و SameSite، Session و session_start و داده‌ها و حذف و destroy و regenerate، پیکربندی و امنیت و fixation و hijacking و handler سفارشی را یاد می‌گیرید.",
        ["Session Hijacking: دادهٔ نگهداری‌شده را از نظر حساسیت و طول عمر بررسی کنید.", "Session Hijacking: کوکی‌های نشست را با Secure و HttpOnly و SameSite محافظت کنید و پس از ورود شناسهٔ نشست را بازتولید نمایید.", "تمرین کاربردی: یک session را مقداردهی کنید، مقدار را به‌روزرسانی و سپس پاک و نابود کنید."],
        "<?php\n// PHP lesson 762: Session Hijacking\nsession_start();\n$_SERVER['HTTP_USER_AGENT'] = 'BrowserA';\n$_SESSION['fingerprint'] = hash('sha256', $_SERVER['HTTP_USER_AGENT']);\n$valid = hash_equals($_SESSION['fingerprint'], hash('sha256', 'BrowserB'));\necho $valid ? 'Valid session' : 'Possible hijacking';\nsession_destroy();",
        "خروجی نمونه:\nPossible hijacking\nنکته: نمونهٔ درس «Session Hijacking» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "در production از HTTPS و تنظیمات امن session و ذخیره‌سازی سمت سرور استفاده کنید و دادهٔ حساس را در کوکی نگه ندارید.",
        "php");

    add(763,
        "Persistent Sessions",
        "این درس به موضوع «Persistent Sessions» در بخش کوکی‌ها و Sessionها می‌پردازد. کوکی و ساخت و خواندن و به‌روزرسانی و حذف و انقضا و path و domain و Secure و HttpOnly و SameSite، Session و session_start و داده‌ها و حذف و destroy و regenerate، پیکربندی و امنیت و fixation و hijacking و handler سفارشی را یاد می‌گیرید.",
        ["Persistent Sessions: دادهٔ نگهداری‌شده را از نظر حساسیت و طول عمر بررسی کنید.", "Persistent Sessions: کوکی‌های نشست را با Secure و HttpOnly و SameSite محافظت کنید و پس از ورود شناسهٔ نشست را بازتولید نمایید.", "تمرین کاربردی: یک session را مقداردهی کنید، مقدار را به‌روزرسانی و سپس پاک و نابود کنید."],
        "<?php\n// PHP lesson 763: Persistent Sessions\n$days = 30;\necho 'Persistent login cookie lifetime: ' . ($days * 86400) . ' seconds';",
        "خروجی نمونه:\nPersistent login cookie lifetime: 2592000 seconds\nنکته: نمونهٔ درس «Persistent Sessions» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "در production از HTTPS و تنظیمات امن session و ذخیره‌سازی سمت سرور استفاده کنید و دادهٔ حساس را در کوکی نگه ندارید.",
        "php");

    add(764,
        "Session Handlers",
        "این درس به موضوع «Session Handlers» در بخش کوکی‌ها و Sessionها می‌پردازد. کوکی و ساخت و خواندن و به‌روزرسانی و حذف و انقضا و path و domain و Secure و HttpOnly و SameSite، Session و session_start و داده‌ها و حذف و destroy و regenerate، پیکربندی و امنیت و fixation و hijacking و handler سفارشی را یاد می‌گیرید.",
        ["Session Handlers: دادهٔ نگهداری‌شده را از نظر حساسیت و طول عمر بررسی کنید.", "Session Handlers: کوکی‌های نشست را با Secure و HttpOnly و SameSite محافظت کنید و پس از ورود شناسهٔ نشست را بازتولید نمایید.", "تمرین کاربردی: یک session را مقداردهی کنید، مقدار را به‌روزرسانی و سپس پاک و نابود کنید."],
        "<?php\n// PHP lesson 764: Session Handlers\nclass MemorySessionHandler implements SessionHandlerInterface {\n    private array $data = [];\n    public function open(string $path, string $name): bool { return true; }\n    public function close(): bool { return true; }\n    public function read(string $id): string|false { return $this->data[$id] ?? ''; }\n    public function write(string $id, string $data): bool { $this->data[$id] = $data; return true; }\n    public function destroy(string $id): bool { unset($this->data[$id]); return true; }\n    public function gc(int $max_lifetime): int|false { return 0; }\n}\nsession_set_save_handler(new MemorySessionHandler(), true);\nsession_start();\n$_SESSION['user'] = 'Sara';\necho $_SESSION['user'];\nsession_destroy();",
        "خروجی نمونه:\nSara\nنکته: نمونهٔ درس «Session Handlers» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "در production از HTTPS و تنظیمات امن session و ذخیره‌سازی سمت سرور استفاده کنید و دادهٔ حساس را در کوکی نگه ندارید.",
        "php");

    add(765,
        "Custom Session Storage",
        "این درس به موضوع «Custom Session Storage» در بخش کوکی‌ها و Sessionها می‌پردازد. کوکی و ساخت و خواندن و به‌روزرسانی و حذف و انقضا و path و domain و Secure و HttpOnly و SameSite، Session و session_start و داده‌ها و حذف و destroy و regenerate، پیکربندی و امنیت و fixation و hijacking و handler سفارشی را یاد می‌گیرید.",
        ["Custom Session Storage: دادهٔ نگهداری‌شده را از نظر حساسیت و طول عمر بررسی کنید.", "Custom Session Storage: کوکی‌های نشست را با Secure و HttpOnly و SameSite محافظت کنید و پس از ورود شناسهٔ نشست را بازتولید نمایید.", "تمرین کاربردی: یک session را مقداردهی کنید، مقدار را به‌روزرسانی و سپس پاک و نابود کنید."],
        "<?php\n// PHP lesson 765: Custom Session Storage\nsession_start();\n$_SESSION['theme'] = 'dark';\necho 'Session storage path configured: ' . (session_save_path() !== '' ? 'yes' : 'default');\nsession_destroy();",
        "خروجی نمونه:\nSession storage path configured: yes\nنکته: نمونهٔ درس «Custom Session Storage» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "در production از HTTPS و تنظیمات امن session و ذخیره‌سازی سمت سرور استفاده کنید و دادهٔ حساس را در کوکی نگه ندارید.",
        "php");

})();
