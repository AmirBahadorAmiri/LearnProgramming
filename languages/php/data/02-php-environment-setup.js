(function () {
    const add = phpGroup("02. PHP Environment Setup");

    add(21,
        "Installing PHP",
        "این درس به موضوع «Installing PHP» در بخش راه‌اندازی محیط PHP می‌پردازد. نصب PHP روی سیستم‌عامل‌ها و Docker، پیکربندی، CLI، ابزارهای ویرایشگر و بسته‌های XAMPP/WAMP/MAMP/Laragon و وب‌سرورها را بررسی می‌کنید.",
        ["Installing PHP: نسخهٔ PHP و افزونه‌های موردنیاز پروژه را مشخص کنید.", "Installing PHP: مسیر php.ini، وب‌سرور و ریشهٔ سند را درست تنظیم نمایید.", "تمرین کاربردی: PHP را با CLI بررسی کنید و یک برنامه را با سرور داخلی یا XAMPP اجرا نمایید."],
        "sudo apt update\nsudo apt install php-cli php-mysql\n# PHP lesson 21: Installing PHP",
        "خروجی نمونه:\nنصب بسته‌های پایه PHP روی لینوکس با مدیر بسته انجام می‌شود.\nنکته: نمونهٔ درس «Installing PHP» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای توسعهٔ محلی، نسخهٔ PHP را با پروژه هماهنگ نگه دارید و تنظیمات محیط را از production جدا کنید.",
        "bash");

    add(22,
        "PHP Installation on Windows",
        "این درس به موضوع «PHP Installation on Windows» در بخش راه‌اندازی محیط PHP می‌پردازد. نصب PHP روی سیستم‌عامل‌ها و Docker، پیکربندی، CLI، ابزارهای ویرایشگر و بسته‌های XAMPP/WAMP/MAMP/Laragon و وب‌سرورها را بررسی می‌کنید.",
        ["PHP Installation on Windows: نسخهٔ PHP و افزونه‌های موردنیاز پروژه را مشخص کنید.", "PHP Installation on Windows: مسیر php.ini، وب‌سرور و ریشهٔ سند را درست تنظیم نمایید.", "تمرین کاربردی: PHP را با CLI بررسی کنید و یک برنامه را با سرور داخلی یا XAMPP اجرا نمایید."],
        "php -v\nwhere php\n# PHP lesson 22: PHP Installation on Windows",
        "خروجی نمونه:\nدر ویندوز مسیر php.exe را به PATH اضافه کنید و نسخه را بررسی نمایید.\nنکته: نمونهٔ درس «PHP Installation on Windows» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای توسعهٔ محلی، نسخهٔ PHP را با پروژه هماهنگ نگه دارید و تنظیمات محیط را از production جدا کنید.",
        "bash");

    add(23,
        "PHP Installation on Linux",
        "این درس به موضوع «PHP Installation on Linux» در بخش راه‌اندازی محیط PHP می‌پردازد. نصب PHP روی سیستم‌عامل‌ها و Docker، پیکربندی، CLI، ابزارهای ویرایشگر و بسته‌های XAMPP/WAMP/MAMP/Laragon و وب‌سرورها را بررسی می‌کنید.",
        ["PHP Installation on Linux: نسخهٔ PHP و افزونه‌های موردنیاز پروژه را مشخص کنید.", "PHP Installation on Linux: مسیر php.ini، وب‌سرور و ریشهٔ سند را درست تنظیم نمایید.", "تمرین کاربردی: PHP را با CLI بررسی کنید و یک برنامه را با سرور داخلی یا XAMPP اجرا نمایید."],
        "php -v\nphp -m\n# PHP lesson 23: PHP Installation on Linux",
        "خروجی نمونه:\nنسخه و افزونه‌های PHP نصب‌شده در لینوکس را فهرست می‌کند.\nنکته: نمونهٔ درس «PHP Installation on Linux» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای توسعهٔ محلی، نسخهٔ PHP را با پروژه هماهنگ نگه دارید و تنظیمات محیط را از production جدا کنید.",
        "bash");

    add(24,
        "PHP Installation on macOS",
        "این درس به موضوع «PHP Installation on macOS» در بخش راه‌اندازی محیط PHP می‌پردازد. نصب PHP روی سیستم‌عامل‌ها و Docker، پیکربندی، CLI، ابزارهای ویرایشگر و بسته‌های XAMPP/WAMP/MAMP/Laragon و وب‌سرورها را بررسی می‌کنید.",
        ["PHP Installation on macOS: نسخهٔ PHP و افزونه‌های موردنیاز پروژه را مشخص کنید.", "PHP Installation on macOS: مسیر php.ini، وب‌سرور و ریشهٔ سند را درست تنظیم نمایید.", "تمرین کاربردی: PHP را با CLI بررسی کنید و یک برنامه را با سرور داخلی یا XAMPP اجرا نمایید."],
        "brew install php\nphp -v\n# PHP lesson 24: PHP Installation on macOS",
        "خروجی نمونه:\nنصب PHP روی macOS با Homebrew انجام می‌شود.\nنکته: نمونهٔ درس «PHP Installation on macOS» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای توسعهٔ محلی، نسخهٔ PHP را با پروژه هماهنگ نگه دارید و تنظیمات محیط را از production جدا کنید.",
        "bash");

    add(25,
        "Installing PHP with Docker",
        "این درس به موضوع «Installing PHP with Docker» در بخش راه‌اندازی محیط PHP می‌پردازد. نصب PHP روی سیستم‌عامل‌ها و Docker، پیکربندی، CLI، ابزارهای ویرایشگر و بسته‌های XAMPP/WAMP/MAMP/Laragon و وب‌سرورها را بررسی می‌کنید.",
        ["Installing PHP with Docker: نسخهٔ PHP و افزونه‌های موردنیاز پروژه را مشخص کنید.", "Installing PHP with Docker: مسیر php.ini، وب‌سرور و ریشهٔ سند را درست تنظیم نمایید.", "تمرین کاربردی: PHP را با CLI بررسی کنید و یک برنامه را با سرور داخلی یا XAMPP اجرا نمایید."],
        "docker run --rm php:8.4-cli php -v\n# PHP lesson 25: Installing PHP with Docker",
        "خروجی نمونه:\nPHP در کانتینر بدون نصب روی سیستم میزبان اجرا می‌شود.\nنکته: نمونهٔ درس «Installing PHP with Docker» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای توسعهٔ محلی، نسخهٔ PHP را با پروژه هماهنگ نگه دارید و تنظیمات محیط را از production جدا کنید.",
        "bash");

    add(26,
        "PHP Configuration",
        "این درس به موضوع «PHP Configuration» در بخش راه‌اندازی محیط PHP می‌پردازد. نصب PHP روی سیستم‌عامل‌ها و Docker، پیکربندی، CLI، ابزارهای ویرایشگر و بسته‌های XAMPP/WAMP/MAMP/Laragon و وب‌سرورها را بررسی می‌کنید.",
        ["PHP Configuration: نسخهٔ PHP و افزونه‌های موردنیاز پروژه را مشخص کنید.", "PHP Configuration: مسیر php.ini، وب‌سرور و ریشهٔ سند را درست تنظیم نمایید.", "تمرین کاربردی: PHP را با CLI بررسی کنید و یک برنامه را با سرور داخلی یا XAMPP اجرا نمایید."],
        "<?php\n// PHP lesson 26: PHP Configuration\nini_set('precision', '4');\necho round(1.23456, 3) . PHP_EOL;",
        "خروجی نمونه:\n1.235\nنکته: نمونهٔ درس «PHP Configuration» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای توسعهٔ محلی، نسخهٔ PHP را با پروژه هماهنگ نگه دارید و تنظیمات محیط را از production جدا کنید.",
        "php");

    add(27,
        "PHP CLI",
        "این درس به موضوع «PHP CLI» در بخش راه‌اندازی محیط PHP می‌پردازد. نصب PHP روی سیستم‌عامل‌ها و Docker، پیکربندی، CLI، ابزارهای ویرایشگر و بسته‌های XAMPP/WAMP/MAMP/Laragon و وب‌سرورها را بررسی می‌کنید.",
        ["PHP CLI: نسخهٔ PHP و افزونه‌های موردنیاز پروژه را مشخص کنید.", "PHP CLI: مسیر php.ini، وب‌سرور و ریشهٔ سند را درست تنظیم نمایید.", "تمرین کاربردی: PHP را با CLI بررسی کنید و یک برنامه را با سرور داخلی یا XAMPP اجرا نمایید."],
        "<?php\n// PHP lesson 27: PHP CLI\necho PHP_SAPI . PHP_EOL;",
        "خروجی نمونه:\ncli\nنکته: نمونهٔ درس «PHP CLI» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای توسعهٔ محلی، نسخهٔ PHP را با پروژه هماهنگ نگه دارید و تنظیمات محیط را از production جدا کنید.",
        "php");

    add(28,
        "PHP Development Environment",
        "این درس به موضوع «PHP Development Environment» در بخش راه‌اندازی محیط PHP می‌پردازد. نصب PHP روی سیستم‌عامل‌ها و Docker، پیکربندی، CLI، ابزارهای ویرایشگر و بسته‌های XAMPP/WAMP/MAMP/Laragon و وب‌سرورها را بررسی می‌کنید.",
        ["PHP Development Environment: نسخهٔ PHP و افزونه‌های موردنیاز پروژه را مشخص کنید.", "PHP Development Environment: مسیر php.ini، وب‌سرور و ریشهٔ سند را درست تنظیم نمایید.", "تمرین کاربردی: PHP را با CLI بررسی کنید و یک برنامه را با سرور داخلی یا XAMPP اجرا نمایید."],
        "<?php\n// PHP lesson 28: PHP Development Environment\n$tools = ['PHP 8.5', 'Editor', 'Browser', 'Terminal'];\necho implode(' | ', $tools) . PHP_EOL;",
        "خروجی نمونه:\nPHP 8.5 | Editor | Browser | Terminal\nنکته: نمونهٔ درس «PHP Development Environment» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای توسعهٔ محلی، نسخهٔ PHP را با پروژه هماهنگ نگه دارید و تنظیمات محیط را از production جدا کنید.",
        "php");

    add(29,
        "Visual Studio Code Setup",
        "این درس به موضوع «Visual Studio Code Setup» در بخش راه‌اندازی محیط PHP می‌پردازد. نصب PHP روی سیستم‌عامل‌ها و Docker، پیکربندی، CLI، ابزارهای ویرایشگر و بسته‌های XAMPP/WAMP/MAMP/Laragon و وب‌سرورها را بررسی می‌کنید.",
        ["Visual Studio Code Setup: نسخهٔ PHP و افزونه‌های موردنیاز پروژه را مشخص کنید.", "Visual Studio Code Setup: مسیر php.ini، وب‌سرور و ریشهٔ سند را درست تنظیم نمایید.", "تمرین کاربردی: PHP را با CLI بررسی کنید و یک برنامه را با سرور داخلی یا XAMPP اجرا نمایید."],
        "code --version\n# PHP lesson 29: Visual Studio Code Setup",
        "خروجی نمونه:\nنسخهٔ VS Code را بررسی کنید و PHP را از افزونه‌ها فعال نمایید.\nنکته: نمونهٔ درس «Visual Studio Code Setup» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای توسعهٔ محلی، نسخهٔ PHP را با پروژه هماهنگ نگه دارید و تنظیمات محیط را از production جدا کنید.",
        "bash");

    add(30,
        "PHP Extensions for VS Code",
        "این درس به موضوع «PHP Extensions for VS Code» در بخش راه‌اندازی محیط PHP می‌پردازد. نصب PHP روی سیستم‌عامل‌ها و Docker، پیکربندی، CLI، ابزارهای ویرایشگر و بسته‌های XAMPP/WAMP/MAMP/Laragon و وب‌سرورها را بررسی می‌کنید.",
        ["PHP Extensions for VS Code: نسخهٔ PHP و افزونه‌های موردنیاز پروژه را مشخص کنید.", "PHP Extensions for VS Code: مسیر php.ini، وب‌سرور و ریشهٔ سند را درست تنظیم نمایید.", "تمرین کاربردی: PHP را با CLI بررسی کنید و یک برنامه را با سرور داخلی یا XAMPP اجرا نمایید."],
        "<?php\n// PHP lesson 30: PHP Extensions for VS Code\n$extensions = ['PHP Intelephense', 'PHP Debug'];\necho 'Recommended: ' . implode(', ', $extensions) . PHP_EOL;",
        "خروجی نمونه:\nRecommended: PHP Intelephense, PHP Debug\nنکته: نمونهٔ درس «PHP Extensions for VS Code» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای توسعهٔ محلی، نسخهٔ PHP را با پروژه هماهنگ نگه دارید و تنظیمات محیط را از production جدا کنید.",
        "php");

    add(31,
        "PhpStorm Setup",
        "این درس به موضوع «PhpStorm Setup» در بخش راه‌اندازی محیط PHP می‌پردازد. نصب PHP روی سیستم‌عامل‌ها و Docker، پیکربندی، CLI، ابزارهای ویرایشگر و بسته‌های XAMPP/WAMP/MAMP/Laragon و وب‌سرورها را بررسی می‌کنید.",
        ["PhpStorm Setup: نسخهٔ PHP و افزونه‌های موردنیاز پروژه را مشخص کنید.", "PhpStorm Setup: مسیر php.ini، وب‌سرور و ریشهٔ سند را درست تنظیم نمایید.", "تمرین کاربردی: PHP را با CLI بررسی کنید و یک برنامه را با سرور داخلی یا XAMPP اجرا نمایید."],
        "<?php\n// PHP lesson 31: PhpStorm Setup\n$ide = 'PhpStorm';\n$features = ['PHP interpreter', 'Xdebug', 'Composer integration'];\necho $ide . ': ' . implode(', ', $features) . PHP_EOL;",
        "خروجی نمونه:\nPhpStorm: PHP interpreter, Xdebug, Composer integration\nنکته: نمونهٔ درس «PhpStorm Setup» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای توسعهٔ محلی، نسخهٔ PHP را با پروژه هماهنگ نگه دارید و تنظیمات محیط را از production جدا کنید.",
        "php");

    add(32,
        "XAMPP Installation",
        "این درس به موضوع «XAMPP Installation» در بخش راه‌اندازی محیط PHP می‌پردازد. نصب PHP روی سیستم‌عامل‌ها و Docker، پیکربندی، CLI، ابزارهای ویرایشگر و بسته‌های XAMPP/WAMP/MAMP/Laragon و وب‌سرورها را بررسی می‌کنید.",
        ["XAMPP Installation: نسخهٔ PHP و افزونه‌های موردنیاز پروژه را مشخص کنید.", "XAMPP Installation: مسیر php.ini، وب‌سرور و ریشهٔ سند را درست تنظیم نمایید.", "تمرین کاربردی: PHP را با CLI بررسی کنید و یک برنامه را با سرور داخلی یا XAMPP اجرا نمایید."],
        "C:\\xampp\\php\\php.exe -v\n# PHP lesson 32: XAMPP Installation",
        "خروجی نمونه:\nXAMPP شامل Apache، MySQL و PHP است و از پنل کنترلی اجرا می‌شود.\nنکته: نمونهٔ درس «XAMPP Installation» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای توسعهٔ محلی، نسخهٔ PHP را با پروژه هماهنگ نگه دارید و تنظیمات محیط را از production جدا کنید.",
        "bash");

    add(33,
        "WAMP Installation",
        "این درس به موضوع «WAMP Installation» در بخش راه‌اندازی محیط PHP می‌پردازد. نصب PHP روی سیستم‌عامل‌ها و Docker، پیکربندی، CLI، ابزارهای ویرایشگر و بسته‌های XAMPP/WAMP/MAMP/Laragon و وب‌سرورها را بررسی می‌کنید.",
        ["WAMP Installation: نسخهٔ PHP و افزونه‌های موردنیاز پروژه را مشخص کنید.", "WAMP Installation: مسیر php.ini، وب‌سرور و ریشهٔ سند را درست تنظیم نمایید.", "تمرین کاربردی: PHP را با CLI بررسی کنید و یک برنامه را با سرور داخلی یا XAMPP اجرا نمایید."],
        "C:\\wamp64\\bin\\php\\php.exe -v\n# PHP lesson 33: WAMP Installation",
        "خروجی نمونه:\nWAMP محیط Apache، MySQL و PHP را روی ویندوز فراهم می‌کند.\nنکته: نمونهٔ درس «WAMP Installation» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای توسعهٔ محلی، نسخهٔ PHP را با پروژه هماهنگ نگه دارید و تنظیمات محیط را از production جدا کنید.",
        "bash");

    add(34,
        "MAMP Installation",
        "این درس به موضوع «MAMP Installation» در بخش راه‌اندازی محیط PHP می‌پردازد. نصب PHP روی سیستم‌عامل‌ها و Docker، پیکربندی، CLI، ابزارهای ویرایشگر و بسته‌های XAMPP/WAMP/MAMP/Laragon و وب‌سرورها را بررسی می‌کنید.",
        ["MAMP Installation: نسخهٔ PHP و افزونه‌های موردنیاز پروژه را مشخص کنید.", "MAMP Installation: مسیر php.ini، وب‌سرور و ریشهٔ سند را درست تنظیم نمایید.", "تمرین کاربردی: PHP را با CLI بررسی کنید و یک برنامه را با سرور داخلی یا XAMPP اجرا نمایید."],
        "/Applications/MAMP/bin/php/php8.4/bin/php -v\n# PHP lesson 34: MAMP Installation",
        "خروجی نمونه:\nMAMP معمولاً روی macOS و با مسیر اختصاصی PHP استفاده می‌شود.\nنکته: نمونهٔ درس «MAMP Installation» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای توسعهٔ محلی، نسخهٔ PHP را با پروژه هماهنگ نگه دارید و تنظیمات محیط را از production جدا کنید.",
        "bash");

    add(35,
        "Laragon Installation",
        "این درس به موضوع «Laragon Installation» در بخش راه‌اندازی محیط PHP می‌پردازد. نصب PHP روی سیستم‌عامل‌ها و Docker، پیکربندی، CLI، ابزارهای ویرایشگر و بسته‌های XAMPP/WAMP/MAMP/Laragon و وب‌سرورها را بررسی می‌کنید.",
        ["Laragon Installation: نسخهٔ PHP و افزونه‌های موردنیاز پروژه را مشخص کنید.", "Laragon Installation: مسیر php.ini، وب‌سرور و ریشهٔ سند را درست تنظیم نمایید.", "تمرین کاربردی: PHP را با CLI بررسی کنید و یک برنامه را با سرور داخلی یا XAMPP اجرا نمایید."],
        "C:\\laragon\\bin\\php\\php.exe -v\n# PHP lesson 35: Laragon Installation",
        "خروجی نمونه:\nLaragon محیط توسعهٔ سبک ویندوزی با سوییچ سریع نسخهٔ PHP است.\nنکته: نمونهٔ درس «Laragon Installation» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای توسعهٔ محلی، نسخهٔ PHP را با پروژه هماهنگ نگه دارید و تنظیمات محیط را از production جدا کنید.",
        "bash");

    add(36,
        "Configuring Apache",
        "این درس به موضوع «Configuring Apache» در بخش راه‌اندازی محیط PHP می‌پردازد. نصب PHP روی سیستم‌عامل‌ها و Docker، پیکربندی، CLI، ابزارهای ویرایشگر و بسته‌های XAMPP/WAMP/MAMP/Laragon و وب‌سرورها را بررسی می‌کنید.",
        ["Configuring Apache: نسخهٔ PHP و افزونه‌های موردنیاز پروژه را مشخص کنید.", "Configuring Apache: مسیر php.ini، وب‌سرور و ریشهٔ سند را درست تنظیم نمایید.", "تمرین کاربردی: PHP را با CLI بررسی کنید و یک برنامه را با سرور داخلی یا XAMPP اجرا نمایید."],
        "LoadModule php_module \"C:/php/php8apache2_4.dll\"\nAddType application/x-httpd-php .php\nPHPIniDir \"C:/php\"\n; PHP lesson 36: Configuring Apache",
        "خروجی نمونه:\nماژول PHP و نوع فایل .php در پیکربندی Apache ثبت می‌شود.\nنکته: نمونهٔ درس «Configuring Apache» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای توسعهٔ محلی، نسخهٔ PHP را با پروژه هماهنگ نگه دارید و تنظیمات محیط را از production جدا کنید.",
        "ini");

    add(37,
        "Configuring Nginx",
        "این درس به موضوع «Configuring Nginx» در بخش راه‌اندازی محیط PHP می‌پردازد. نصب PHP روی سیستم‌عامل‌ها و Docker، پیکربندی، CLI، ابزارهای ویرایشگر و بسته‌های XAMPP/WAMP/MAMP/Laragon و وب‌سرورها را بررسی می‌کنید.",
        ["Configuring Nginx: نسخهٔ PHP و افزونه‌های موردنیاز پروژه را مشخص کنید.", "Configuring Nginx: مسیر php.ini، وب‌سرور و ریشهٔ سند را درست تنظیم نمایید.", "تمرین کاربردی: PHP را با CLI بررسی کنید و یک برنامه را با سرور داخلی یا XAMPP اجرا نمایید."],
        "location ~ \\.php$ {\n    fastcgi_pass 127.0.0.1:9000;\n    fastcgi_param SCRIPT_FILENAME $document_root$fastcgi_script_name;\n    include fastcgi_params;\n}\n# PHP lesson 37: Configuring Nginx",
        "خروجی نمونه:\nNginx درخواست‌های .php را به PHP-FPM می‌فرستد.\nنکته: نمونهٔ درس «Configuring Nginx» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای توسعهٔ محلی، نسخهٔ PHP را با پروژه هماهنگ نگه دارید و تنظیمات محیط را از production جدا کنید.",
        "bash");

    add(38,
        "PHP Built-in Web Server",
        "این درس به موضوع «PHP Built-in Web Server» در بخش راه‌اندازی محیط PHP می‌پردازد. نصب PHP روی سیستم‌عامل‌ها و Docker، پیکربندی، CLI، ابزارهای ویرایشگر و بسته‌های XAMPP/WAMP/MAMP/Laragon و وب‌سرورها را بررسی می‌کنید.",
        ["PHP Built-in Web Server: نسخهٔ PHP و افزونه‌های موردنیاز پروژه را مشخص کنید.", "PHP Built-in Web Server: مسیر php.ini، وب‌سرور و ریشهٔ سند را درست تنظیم نمایید.", "تمرین کاربردی: PHP را با CLI بررسی کنید و یک برنامه را با سرور داخلی یا XAMPP اجرا نمایید."],
        "php -S localhost:8000 -t public\n# PHP lesson 38: PHP Built-in Web Server",
        "خروجی نمونه:\nسرور داخلی PHP برای توسعهٔ محلی مناسب است.\nنکته: نمونهٔ درس «PHP Built-in Web Server» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای توسعهٔ محلی، نسخهٔ PHP را با پروژه هماهنگ نگه دارید و تنظیمات محیط را از production جدا کنید.",
        "bash");

    add(39,
        "PHP Interactive Shell",
        "این درس به موضوع «PHP Interactive Shell» در بخش راه‌اندازی محیط PHP می‌پردازد. نصب PHP روی سیستم‌عامل‌ها و Docker، پیکربندی، CLI، ابزارهای ویرایشگر و بسته‌های XAMPP/WAMP/MAMP/Laragon و وب‌سرورها را بررسی می‌کنید.",
        ["PHP Interactive Shell: نسخهٔ PHP و افزونه‌های موردنیاز پروژه را مشخص کنید.", "PHP Interactive Shell: مسیر php.ini، وب‌سرور و ریشهٔ سند را درست تنظیم نمایید.", "تمرین کاربردی: PHP را با CLI بررسی کنید و یک برنامه را با سرور داخلی یا XAMPP اجرا نمایید."],
        "php -a\n# PHP lesson 39: PHP Interactive Shell",
        "خروجی نمونه:\nپوستهٔ تعاملی PHP برای آزمایش سریع عبارت‌ها به کار می‌رود.\nنکته: نمونهٔ درس «PHP Interactive Shell» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای توسعهٔ محلی، نسخهٔ PHP را با پروژه هماهنگ نگه دارید و تنظیمات محیط را از production جدا کنید.",
        "bash");

    add(40,
        "Writing Your First PHP Program",
        "این درس به موضوع «Writing Your First PHP Program» در بخش راه‌اندازی محیط PHP می‌پردازد. نصب PHP روی سیستم‌عامل‌ها و Docker، پیکربندی، CLI، ابزارهای ویرایشگر و بسته‌های XAMPP/WAMP/MAMP/Laragon و وب‌سرورها را بررسی می‌کنید.",
        ["Writing Your First PHP Program: نسخهٔ PHP و افزونه‌های موردنیاز پروژه را مشخص کنید.", "Writing Your First PHP Program: مسیر php.ini، وب‌سرور و ریشهٔ سند را درست تنظیم نمایید.", "تمرین کاربردی: PHP را با CLI بررسی کنید و یک برنامه را با سرور داخلی یا XAMPP اجرا نمایید."],
        "<?php\n// PHP lesson 40: Writing Your First PHP Program\necho 'Hello, World!' . PHP_EOL;",
        "خروجی نمونه:\nHello, World!\nنکته: نمونهٔ درس «Writing Your First PHP Program» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای توسعهٔ محلی، نسخهٔ PHP را با پروژه هماهنگ نگه دارید و تنظیمات محیط را از production جدا کنید.",
        "php");

})();
