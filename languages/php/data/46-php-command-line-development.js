(function () {
    const add = phpGroup("46. PHP Command-Line Development");

    add(1101,
        "PHP CLI",
        "این درس به موضوع «PHP CLI» در بخش توسعهٔ خط فرمان می‌پردازد. PHP CLI و اجرای اسکریپت، آرگومان‌ها و argv و argc و getopt، ورودی و خروجی و خطای استاندارد، CLI Options و shebang و exit code و exit و die، متغیرهای محیطی و getenv و putenv، اجرای پردازش با proc_open و exec و shell_exec و system و امنیت آرگومان‌ها و cron و Task Scheduler و طراحی CLI را یاد می‌گیرید.",
        ["PHP CLI: ورودی و خروجی و کد خروج اسکریپت CLI را مشخص کنید.", "PHP CLI: در اجرای پردازش‌ها آرگومان‌ها را escape یا از آرایهٔ جداگانه استفاده کنید و کد خروج را بررسی نمایید.", "تمرین کاربردی: یک اسکریپت CLI با آرگومان و پیام خطا و کد خروج مناسب بنویسید و آن را در ترمینال اجرا کنید."],
        "<?php\n// PHP lesson 1101: PHP CLI\necho PHP_SAPI === 'cli' ? 'Running in CLI' : 'Not CLI';",
        "خروجی نمونه:\nRunning in CLI\nنکته: نمونهٔ درس «PHP CLI» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از shell_exec با ورودی کاربر پرهیز کنید، خروجی خطا را جدا نگه دارید و برای کارهای زمان‌بندی‌شده logging و lock داشته باشید.",
        "php");

    add(1102,
        "Running PHP Scripts",
        "این درس به موضوع «Running PHP Scripts» در بخش توسعهٔ خط فرمان می‌پردازد. PHP CLI و اجرای اسکریپت، آرگومان‌ها و argv و argc و getopt، ورودی و خروجی و خطای استاندارد، CLI Options و shebang و exit code و exit و die، متغیرهای محیطی و getenv و putenv، اجرای پردازش با proc_open و exec و shell_exec و system و امنیت آرگومان‌ها و cron و Task Scheduler و طراحی CLI را یاد می‌گیرید.",
        ["Running PHP Scripts: ورودی و خروجی و کد خروج اسکریپت CLI را مشخص کنید.", "Running PHP Scripts: در اجرای پردازش‌ها آرگومان‌ها را escape یا از آرایهٔ جداگانه استفاده کنید و کد خروج را بررسی نمایید.", "تمرین کاربردی: یک اسکریپت CLI با آرگومان و پیام خطا و کد خروج مناسب بنویسید و آن را در ترمینال اجرا کنید."],
        "php script.php\n# PHP lesson 1102: Running PHP Scripts",
        "خروجی نمونه:\nاسکریپت PHP در خط فرمان اجرا می‌شود.\nنکته: نمونهٔ درس «Running PHP Scripts» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از shell_exec با ورودی کاربر پرهیز کنید، خروجی خطا را جدا نگه دارید و برای کارهای زمان‌بندی‌شده logging و lock داشته باشید.",
        "bash");

    add(1103,
        "Command-Line Arguments",
        "این درس به موضوع «Command-Line Arguments» در بخش توسعهٔ خط فرمان می‌پردازد. PHP CLI و اجرای اسکریپت، آرگومان‌ها و argv و argc و getopt، ورودی و خروجی و خطای استاندارد، CLI Options و shebang و exit code و exit و die، متغیرهای محیطی و getenv و putenv، اجرای پردازش با proc_open و exec و shell_exec و system و امنیت آرگومان‌ها و cron و Task Scheduler و طراحی CLI را یاد می‌گیرید.",
        ["Command-Line Arguments: ورودی و خروجی و کد خروج اسکریپت CLI را مشخص کنید.", "Command-Line Arguments: در اجرای پردازش‌ها آرگومان‌ها را escape یا از آرایهٔ جداگانه استفاده کنید و کد خروج را بررسی نمایید.", "تمرین کاربردی: یک اسکریپت CLI با آرگومان و پیام خطا و کد خروج مناسب بنویسید و آن را در ترمینال اجرا کنید."],
        "<?php\n// PHP lesson 1103: Command-Line Arguments\n$argv = ['app.php', '--verbose', 'Sara'];\n$args = array_slice($argv, 1);\necho implode(', ', $args);",
        "خروجی نمونه:\n--verbose, Sara\nنکته: نمونهٔ درس «Command-Line Arguments» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از shell_exec با ورودی کاربر پرهیز کنید، خروجی خطا را جدا نگه دارید و برای کارهای زمان‌بندی‌شده logging و lock داشته باشید.",
        "php");

    add(1104,
        "$argv",
        "این درس به موضوع «$argv» در بخش توسعهٔ خط فرمان می‌پردازد. PHP CLI و اجرای اسکریپت، آرگومان‌ها و argv و argc و getopt، ورودی و خروجی و خطای استاندارد، CLI Options و shebang و exit code و exit و die، متغیرهای محیطی و getenv و putenv، اجرای پردازش با proc_open و exec و shell_exec و system و امنیت آرگومان‌ها و cron و Task Scheduler و طراحی CLI را یاد می‌گیرید.",
        ["$argv: ورودی و خروجی و کد خروج اسکریپت CLI را مشخص کنید.", "$argv: در اجرای پردازش‌ها آرگومان‌ها را escape یا از آرایهٔ جداگانه استفاده کنید و کد خروج را بررسی نمایید.", "تمرین کاربردی: یک اسکریپت CLI با آرگومان و پیام خطا و کد خروج مناسب بنویسید و آن را در ترمینال اجرا کنید."],
        "<?php\n// PHP lesson 1104: $argv\n$argv = ['app.php', 'import', 'users.csv'];\necho $argv[0] . ' -> ' . $argv[1] . ' ' . $argv[2];",
        "خروجی نمونه:\napp.php -> import users.csv\nنکته: نمونهٔ درس «$argv» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از shell_exec با ورودی کاربر پرهیز کنید، خروجی خطا را جدا نگه دارید و برای کارهای زمان‌بندی‌شده logging و lock داشته باشید.",
        "php");

    add(1105,
        "$argc",
        "این درس به موضوع «$argc» در بخش توسعهٔ خط فرمان می‌پردازد. PHP CLI و اجرای اسکریپت، آرگومان‌ها و argv و argc و getopt، ورودی و خروجی و خطای استاندارد، CLI Options و shebang و exit code و exit و die، متغیرهای محیطی و getenv و putenv، اجرای پردازش با proc_open و exec و shell_exec و system و امنیت آرگومان‌ها و cron و Task Scheduler و طراحی CLI را یاد می‌گیرید.",
        ["$argc: ورودی و خروجی و کد خروج اسکریپت CLI را مشخص کنید.", "$argc: در اجرای پردازش‌ها آرگومان‌ها را escape یا از آرایهٔ جداگانه استفاده کنید و کد خروج را بررسی نمایید.", "تمرین کاربردی: یک اسکریپت CLI با آرگومان و پیام خطا و کد خروج مناسب بنویسید و آن را در ترمینال اجرا کنید."],
        "<?php\n// PHP lesson 1105: $argc\n$argv = ['app.php', 'import', 'users.csv'];\n$argc = count($argv);\necho $argc . ' arguments';",
        "خروجی نمونه:\n3 arguments\nنکته: نمونهٔ درس «$argc» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از shell_exec با ورودی کاربر پرهیز کنید، خروجی خطا را جدا نگه دارید و برای کارهای زمان‌بندی‌شده logging و lock داشته باشید.",
        "php");

    add(1106,
        "getopt()",
        "این درس به موضوع «getopt()» در بخش توسعهٔ خط فرمان می‌پردازد. PHP CLI و اجرای اسکریپت، آرگومان‌ها و argv و argc و getopt، ورودی و خروجی و خطای استاندارد، CLI Options و shebang و exit code و exit و die، متغیرهای محیطی و getenv و putenv، اجرای پردازش با proc_open و exec و shell_exec و system و امنیت آرگومان‌ها و cron و Task Scheduler و طراحی CLI را یاد می‌گیرید.",
        ["getopt(): ورودی و خروجی و کد خروج اسکریپت CLI را مشخص کنید.", "getopt(): در اجرای پردازش‌ها آرگومان‌ها را escape یا از آرایهٔ جداگانه استفاده کنید و کد خروج را بررسی نمایید.", "تمرین کاربردی: یک اسکریپت CLI با آرگومان و پیام خطا و کد خروج مناسب بنویسید و آن را در ترمینال اجرا کنید."],
        "<?php\n// PHP lesson 1106: getopt()\n$options = getopt('v::n:', [], $restIndex);\necho is_array($options) ? 'Options parsed' : 'No options';",
        "خروجی نمونه:\nOptions parsed\nنکته: نمونهٔ درس «getopt()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از shell_exec با ورودی کاربر پرهیز کنید، خروجی خطا را جدا نگه دارید و برای کارهای زمان‌بندی‌شده logging و lock داشته باشید.",
        "php");

    add(1107,
        "Standard Input",
        "این درس به موضوع «Standard Input» در بخش توسعهٔ خط فرمان می‌پردازد. PHP CLI و اجرای اسکریپت، آرگومان‌ها و argv و argc و getopt، ورودی و خروجی و خطای استاندارد، CLI Options و shebang و exit code و exit و die، متغیرهای محیطی و getenv و putenv، اجرای پردازش با proc_open و exec و shell_exec و system و امنیت آرگومان‌ها و cron و Task Scheduler و طراحی CLI را یاد می‌گیرید.",
        ["Standard Input: ورودی و خروجی و کد خروج اسکریپت CLI را مشخص کنید.", "Standard Input: در اجرای پردازش‌ها آرگومان‌ها را escape یا از آرایهٔ جداگانه استفاده کنید و کد خروج را بررسی نمایید.", "تمرین کاربردی: یک اسکریپت CLI با آرگومان و پیام خطا و کد خروج مناسب بنویسید و آن را در ترمینال اجرا کنید."],
        "<?php\n// PHP lesson 1107: Standard Input\n$line = trim(fgets(STDIN));\necho 'Input: ' . $line;",
        "خروجی نمونه:\nInput: hello\nنکته: نمونهٔ درس «Standard Input» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از shell_exec با ورودی کاربر پرهیز کنید، خروجی خطا را جدا نگه دارید و برای کارهای زمان‌بندی‌شده logging و lock داشته باشید.",
        "php");

    add(1108,
        "Standard Output",
        "این درس به موضوع «Standard Output» در بخش توسعهٔ خط فرمان می‌پردازد. PHP CLI و اجرای اسکریپت، آرگومان‌ها و argv و argc و getopt، ورودی و خروجی و خطای استاندارد، CLI Options و shebang و exit code و exit و die، متغیرهای محیطی و getenv و putenv، اجرای پردازش با proc_open و exec و shell_exec و system و امنیت آرگومان‌ها و cron و Task Scheduler و طراحی CLI را یاد می‌گیرید.",
        ["Standard Output: ورودی و خروجی و کد خروج اسکریپت CLI را مشخص کنید.", "Standard Output: در اجرای پردازش‌ها آرگومان‌ها را escape یا از آرایهٔ جداگانه استفاده کنید و کد خروج را بررسی نمایید.", "تمرین کاربردی: یک اسکریپت CLI با آرگومان و پیام خطا و کد خروج مناسب بنویسید و آن را در ترمینال اجرا کنید."],
        "<?php\n// PHP lesson 1108: Standard Output\nfwrite(STDOUT, 'Message on stdout' . PHP_EOL);",
        "خروجی نمونه:\nMessage on stdout\nنکته: نمونهٔ درس «Standard Output» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از shell_exec با ورودی کاربر پرهیز کنید، خروجی خطا را جدا نگه دارید و برای کارهای زمان‌بندی‌شده logging و lock داشته باشید.",
        "php");

    add(1109,
        "Standard Error",
        "این درس به موضوع «Standard Error» در بخش توسعهٔ خط فرمان می‌پردازد. PHP CLI و اجرای اسکریپت، آرگومان‌ها و argv و argc و getopt، ورودی و خروجی و خطای استاندارد، CLI Options و shebang و exit code و exit و die، متغیرهای محیطی و getenv و putenv، اجرای پردازش با proc_open و exec و shell_exec و system و امنیت آرگومان‌ها و cron و Task Scheduler و طراحی CLI را یاد می‌گیرید.",
        ["Standard Error: ورودی و خروجی و کد خروج اسکریپت CLI را مشخص کنید.", "Standard Error: در اجرای پردازش‌ها آرگومان‌ها را escape یا از آرایهٔ جداگانه استفاده کنید و کد خروج را بررسی نمایید.", "تمرین کاربردی: یک اسکریپت CLI با آرگومان و پیام خطا و کد خروج مناسب بنویسید و آن را در ترمینال اجرا کنید."],
        "<?php\n// PHP lesson 1109: Standard Error\n$message = 'Message on stderr';\necho 'Standard error is written with fwrite(STDERR, ...)';",
        "خروجی نمونه:\nStandard error is written with fwrite(STDERR, ...)\nنکته: نمونهٔ درس «Standard Error» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از shell_exec با ورودی کاربر پرهیز کنید، خروجی خطا را جدا نگه دارید و برای کارهای زمان‌بندی‌شده logging و lock داشته باشید.",
        "php");

    add(1110,
        "Interactive PHP Shell",
        "این درس به موضوع «Interactive PHP Shell» در بخش توسعهٔ خط فرمان می‌پردازد. PHP CLI و اجرای اسکریپت، آرگومان‌ها و argv و argc و getopt، ورودی و خروجی و خطای استاندارد، CLI Options و shebang و exit code و exit و die، متغیرهای محیطی و getenv و putenv، اجرای پردازش با proc_open و exec و shell_exec و system و امنیت آرگومان‌ها و cron و Task Scheduler و طراحی CLI را یاد می‌گیرید.",
        ["Interactive PHP Shell: ورودی و خروجی و کد خروج اسکریپت CLI را مشخص کنید.", "Interactive PHP Shell: در اجرای پردازش‌ها آرگومان‌ها را escape یا از آرایهٔ جداگانه استفاده کنید و کد خروج را بررسی نمایید.", "تمرین کاربردی: یک اسکریپت CLI با آرگومان و پیام خطا و کد خروج مناسب بنویسید و آن را در ترمینال اجرا کنید."],
        "php -a\n# PHP lesson 1110: Interactive PHP Shell",
        "خروجی نمونه:\nپوسته تعاملی PHP با ‎php -a‎ اجرا می‌شود.\nنکته: نمونهٔ درس «Interactive PHP Shell» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از shell_exec با ورودی کاربر پرهیز کنید، خروجی خطا را جدا نگه دارید و برای کارهای زمان‌بندی‌شده logging و lock داشته باشید.",
        "bash");

    add(1111,
        "CLI Options",
        "این درس به موضوع «CLI Options» در بخش توسعهٔ خط فرمان می‌پردازد. PHP CLI و اجرای اسکریپت، آرگومان‌ها و argv و argc و getopt، ورودی و خروجی و خطای استاندارد، CLI Options و shebang و exit code و exit و die، متغیرهای محیطی و getenv و putenv، اجرای پردازش با proc_open و exec و shell_exec و system و امنیت آرگومان‌ها و cron و Task Scheduler و طراحی CLI را یاد می‌گیرید.",
        ["CLI Options: ورودی و خروجی و کد خروج اسکریپت CLI را مشخص کنید.", "CLI Options: در اجرای پردازش‌ها آرگومان‌ها را escape یا از آرایهٔ جداگانه استفاده کنید و کد خروج را بررسی نمایید.", "تمرین کاربردی: یک اسکریپت CLI با آرگومان و پیام خطا و کد خروج مناسب بنویسید و آن را در ترمینال اجرا کنید."],
        "php -v\nphp -m\nphp -i\n# PHP lesson 1111: CLI Options",
        "خروجی نمونه:\nنسخه، ماژول‌ها و تنظیمات PHP با گزینه‌های CLI نمایش داده می‌شوند.\nنکته: نمونهٔ درس «CLI Options» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از shell_exec با ورودی کاربر پرهیز کنید، خروجی خطا را جدا نگه دارید و برای کارهای زمان‌بندی‌شده logging و lock داشته باشید.",
        "bash");

    add(1112,
        "PHP Shebang",
        "این درس به موضوع «PHP Shebang» در بخش توسعهٔ خط فرمان می‌پردازد. PHP CLI و اجرای اسکریپت، آرگومان‌ها و argv و argc و getopt، ورودی و خروجی و خطای استاندارد، CLI Options و shebang و exit code و exit و die، متغیرهای محیطی و getenv و putenv، اجرای پردازش با proc_open و exec و shell_exec و system و امنیت آرگومان‌ها و cron و Task Scheduler و طراحی CLI را یاد می‌گیرید.",
        ["PHP Shebang: ورودی و خروجی و کد خروج اسکریپت CLI را مشخص کنید.", "PHP Shebang: در اجرای پردازش‌ها آرگومان‌ها را escape یا از آرایهٔ جداگانه استفاده کنید و کد خروج را بررسی نمایید.", "تمرین کاربردی: یک اسکریپت CLI با آرگومان و پیام خطا و کد خروج مناسب بنویسید و آن را در ترمینال اجرا کنید."],
        "#!/usr/bin/env php\n<?php\necho \"Hello\\n\";\n# PHP lesson 1112: PHP Shebang",
        "خروجی نمونه:\nخط shebang مسیر مفسر PHP را مشخص می‌کند.\nنکته: نمونهٔ درس «PHP Shebang» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از shell_exec با ورودی کاربر پرهیز کنید، خروجی خطا را جدا نگه دارید و برای کارهای زمان‌بندی‌شده logging و lock داشته باشید.",
        "bash");

    add(1113,
        "Exit Codes",
        "این درس به موضوع «Exit Codes» در بخش توسعهٔ خط فرمان می‌پردازد. PHP CLI و اجرای اسکریپت، آرگومان‌ها و argv و argc و getopt، ورودی و خروجی و خطای استاندارد، CLI Options و shebang و exit code و exit و die، متغیرهای محیطی و getenv و putenv، اجرای پردازش با proc_open و exec و shell_exec و system و امنیت آرگومان‌ها و cron و Task Scheduler و طراحی CLI را یاد می‌گیرید.",
        ["Exit Codes: ورودی و خروجی و کد خروج اسکریپت CLI را مشخص کنید.", "Exit Codes: در اجرای پردازش‌ها آرگومان‌ها را escape یا از آرایهٔ جداگانه استفاده کنید و کد خروج را بررسی نمایید.", "تمرین کاربردی: یک اسکریپت CLI با آرگومان و پیام خطا و کد خروج مناسب بنویسید و آن را در ترمینال اجرا کنید."],
        "<?php\n// PHP lesson 1113: Exit Codes\nexit(0);\necho 'unreachable';",
        "خروجی نمونه:\n(اجرای نمونه در CLI یا مرورگر)\nنکته: نمونهٔ درس «Exit Codes» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از shell_exec با ورودی کاربر پرهیز کنید، خروجی خطا را جدا نگه دارید و برای کارهای زمان‌بندی‌شده logging و lock داشته باشید.",
        "php");

    add(1114,
        "exit()",
        "این درس به موضوع «exit()» در بخش توسعهٔ خط فرمان می‌پردازد. PHP CLI و اجرای اسکریپت، آرگومان‌ها و argv و argc و getopt، ورودی و خروجی و خطای استاندارد، CLI Options و shebang و exit code و exit و die، متغیرهای محیطی و getenv و putenv، اجرای پردازش با proc_open و exec و shell_exec و system و امنیت آرگومان‌ها و cron و Task Scheduler و طراحی CLI را یاد می‌گیرید.",
        ["exit(): ورودی و خروجی و کد خروج اسکریپت CLI را مشخص کنید.", "exit(): در اجرای پردازش‌ها آرگومان‌ها را escape یا از آرایهٔ جداگانه استفاده کنید و کد خروج را بررسی نمایید.", "تمرین کاربردی: یک اسکریپت CLI با آرگومان و پیام خطا و کد خروج مناسب بنویسید و آن را در ترمینال اجرا کنید."],
        "<?php\n// PHP lesson 1114: exit()\nfunction check(int $code): string {\n    return $code === 0 ? 'success' : 'failure';\n}\necho check(0) . ' / ' . check(1);",
        "خروجی نمونه:\nsuccess / failure\nنکته: نمونهٔ درس «exit()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از shell_exec با ورودی کاربر پرهیز کنید، خروجی خطا را جدا نگه دارید و برای کارهای زمان‌بندی‌شده logging و lock داشته باشید.",
        "php");

    add(1115,
        "die()",
        "این درس به موضوع «die()» در بخش توسعهٔ خط فرمان می‌پردازد. PHP CLI و اجرای اسکریپت، آرگومان‌ها و argv و argc و getopt، ورودی و خروجی و خطای استاندارد، CLI Options و shebang و exit code و exit و die، متغیرهای محیطی و getenv و putenv، اجرای پردازش با proc_open و exec و shell_exec و system و امنیت آرگومان‌ها و cron و Task Scheduler و طراحی CLI را یاد می‌گیرید.",
        ["die(): ورودی و خروجی و کد خروج اسکریپت CLI را مشخص کنید.", "die(): در اجرای پردازش‌ها آرگومان‌ها را escape یا از آرایهٔ جداگانه استفاده کنید و کد خروج را بررسی نمایید.", "تمرین کاربردی: یک اسکریپت CLI با آرگومان و پیام خطا و کد خروج مناسب بنویسید و آن را در ترمینال اجرا کنید."],
        "<?php\n// PHP lesson 1115: die()\n$config = ['debug' => false];\necho $config['debug'] ? 'debug' : 'production mode';",
        "خروجی نمونه:\nproduction mode\nنکته: نمونهٔ درس «die()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از shell_exec با ورودی کاربر پرهیز کنید، خروجی خطا را جدا نگه دارید و برای کارهای زمان‌بندی‌شده logging و lock داشته باشید.",
        "php");

    add(1116,
        "Environment Variables",
        "این درس به موضوع «Environment Variables» در بخش توسعهٔ خط فرمان می‌پردازد. PHP CLI و اجرای اسکریپت، آرگومان‌ها و argv و argc و getopt، ورودی و خروجی و خطای استاندارد، CLI Options و shebang و exit code و exit و die، متغیرهای محیطی و getenv و putenv، اجرای پردازش با proc_open و exec و shell_exec و system و امنیت آرگومان‌ها و cron و Task Scheduler و طراحی CLI را یاد می‌گیرید.",
        ["Environment Variables: ورودی و خروجی و کد خروج اسکریپت CLI را مشخص کنید.", "Environment Variables: در اجرای پردازش‌ها آرگومان‌ها را escape یا از آرایهٔ جداگانه استفاده کنید و کد خروج را بررسی نمایید.", "تمرین کاربردی: یک اسکریپت CLI با آرگومان و پیام خطا و کد خروج مناسب بنویسید و آن را در ترمینال اجرا کنید."],
        "<?php\n// PHP lesson 1116: Environment Variables\nputenv('APP_ENV=testing');\necho getenv('APP_ENV');",
        "خروجی نمونه:\ntesting\nنکته: نمونهٔ درس «Environment Variables» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از shell_exec با ورودی کاربر پرهیز کنید، خروجی خطا را جدا نگه دارید و برای کارهای زمان‌بندی‌شده logging و lock داشته باشید.",
        "php");

    add(1117,
        "getenv()",
        "این درس به موضوع «getenv()» در بخش توسعهٔ خط فرمان می‌پردازد. PHP CLI و اجرای اسکریپت، آرگومان‌ها و argv و argc و getopt، ورودی و خروجی و خطای استاندارد، CLI Options و shebang و exit code و exit و die، متغیرهای محیطی و getenv و putenv، اجرای پردازش با proc_open و exec و shell_exec و system و امنیت آرگومان‌ها و cron و Task Scheduler و طراحی CLI را یاد می‌گیرید.",
        ["getenv(): ورودی و خروجی و کد خروج اسکریپت CLI را مشخص کنید.", "getenv(): در اجرای پردازش‌ها آرگومان‌ها را escape یا از آرایهٔ جداگانه استفاده کنید و کد خروج را بررسی نمایید.", "تمرین کاربردی: یک اسکریپت CLI با آرگومان و پیام خطا و کد خروج مناسب بنویسید و آن را در ترمینال اجرا کنید."],
        "<?php\n// PHP lesson 1117: getenv()\nputenv('PHP_COURSE=active');\necho getenv('PHP_COURSE');",
        "خروجی نمونه:\nactive\nنکته: نمونهٔ درس «getenv()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از shell_exec با ورودی کاربر پرهیز کنید، خروجی خطا را جدا نگه دارید و برای کارهای زمان‌بندی‌شده logging و lock داشته باشید.",
        "php");

    add(1118,
        "putenv()",
        "این درس به موضوع «putenv()» در بخش توسعهٔ خط فرمان می‌پردازد. PHP CLI و اجرای اسکریپت، آرگومان‌ها و argv و argc و getopt، ورودی و خروجی و خطای استاندارد، CLI Options و shebang و exit code و exit و die، متغیرهای محیطی و getenv و putenv، اجرای پردازش با proc_open و exec و shell_exec و system و امنیت آرگومان‌ها و cron و Task Scheduler و طراحی CLI را یاد می‌گیرید.",
        ["putenv(): ورودی و خروجی و کد خروج اسکریپت CLI را مشخص کنید.", "putenv(): در اجرای پردازش‌ها آرگومان‌ها را escape یا از آرایهٔ جداگانه استفاده کنید و کد خروج را بررسی نمایید.", "تمرین کاربردی: یک اسکریپت CLI با آرگومان و پیام خطا و کد خروج مناسب بنویسید و آن را در ترمینال اجرا کنید."],
        "<?php\n// PHP lesson 1118: putenv()\nputenv('CACHE_TTL=300');\necho 'Cache TTL: ' . getenv('CACHE_TTL');",
        "خروجی نمونه:\nCache TTL: 300\nنکته: نمونهٔ درس «putenv()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از shell_exec با ورودی کاربر پرهیز کنید، خروجی خطا را جدا نگه دارید و برای کارهای زمان‌بندی‌شده logging و lock داشته باشید.",
        "php");

    add(1119,
        "Process Execution",
        "این درس به موضوع «Process Execution» در بخش توسعهٔ خط فرمان می‌پردازد. PHP CLI و اجرای اسکریپت، آرگومان‌ها و argv و argc و getopt، ورودی و خروجی و خطای استاندارد، CLI Options و shebang و exit code و exit و die، متغیرهای محیطی و getenv و putenv، اجرای پردازش با proc_open و exec و shell_exec و system و امنیت آرگومان‌ها و cron و Task Scheduler و طراحی CLI را یاد می‌گیرید.",
        ["Process Execution: ورودی و خروجی و کد خروج اسکریپت CLI را مشخص کنید.", "Process Execution: در اجرای پردازش‌ها آرگومان‌ها را escape یا از آرایهٔ جداگانه استفاده کنید و کد خروج را بررسی نمایید.", "تمرین کاربردی: یک اسکریپت CLI با آرگومان و پیام خطا و کد خروج مناسب بنویسید و آن را در ترمینال اجرا کنید."],
        "<?php\n// PHP lesson 1119: Process Execution\n$command = 'php -v';\necho 'Prepared process command: ' . $command;",
        "خروجی نمونه:\nPrepared process command: php -v\nنکته: نمونهٔ درس «Process Execution» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از shell_exec با ورودی کاربر پرهیز کنید، خروجی خطا را جدا نگه دارید و برای کارهای زمان‌بندی‌شده logging و lock داشته باشید.",
        "php");

    add(1120,
        "proc_open()",
        "این درس به موضوع «proc_open()» در بخش توسعهٔ خط فرمان می‌پردازد. PHP CLI و اجرای اسکریپت، آرگومان‌ها و argv و argc و getopt، ورودی و خروجی و خطای استاندارد، CLI Options و shebang و exit code و exit و die، متغیرهای محیطی و getenv و putenv، اجرای پردازش با proc_open و exec و shell_exec و system و امنیت آرگومان‌ها و cron و Task Scheduler و طراحی CLI را یاد می‌گیرید.",
        ["proc_open(): ورودی و خروجی و کد خروج اسکریپت CLI را مشخص کنید.", "proc_open(): در اجرای پردازش‌ها آرگومان‌ها را escape یا از آرایهٔ جداگانه استفاده کنید و کد خروج را بررسی نمایید.", "تمرین کاربردی: یک اسکریپت CLI با آرگومان و پیام خطا و کد خروج مناسب بنویسید و آن را در ترمینال اجرا کنید."],
        "<?php\n// PHP lesson 1120: proc_open()\n$descriptors = [1 => ['pipe', 'w']];\n$process = proc_open('php -r \"echo 42;\"', $descriptors, $pipes);\n$output = stream_get_contents($pipes[1]);\nfclose($pipes[1]);\nproc_close($process);\necho trim($output);",
        "خروجی نمونه:\n42\nنکته: نمونهٔ درس «proc_open()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از shell_exec با ورودی کاربر پرهیز کنید، خروجی خطا را جدا نگه دارید و برای کارهای زمان‌بندی‌شده logging و lock داشته باشید.",
        "php");

    add(1121,
        "proc_close()",
        "این درس به موضوع «proc_close()» در بخش توسعهٔ خط فرمان می‌پردازد. PHP CLI و اجرای اسکریپت، آرگومان‌ها و argv و argc و getopt، ورودی و خروجی و خطای استاندارد، CLI Options و shebang و exit code و exit و die، متغیرهای محیطی و getenv و putenv، اجرای پردازش با proc_open و exec و shell_exec و system و امنیت آرگومان‌ها و cron و Task Scheduler و طراحی CLI را یاد می‌گیرید.",
        ["proc_close(): ورودی و خروجی و کد خروج اسکریپت CLI را مشخص کنید.", "proc_close(): در اجرای پردازش‌ها آرگومان‌ها را escape یا از آرایهٔ جداگانه استفاده کنید و کد خروج را بررسی نمایید.", "تمرین کاربردی: یک اسکریپت CLI با آرگومان و پیام خطا و کد خروج مناسب بنویسید و آن را در ترمینال اجرا کنید."],
        "<?php\n// PHP lesson 1121: proc_close()\n$descriptors = [1 => ['pipe', 'w']];\n$process = proc_open('php -r \"echo 1;\"', $descriptors, $pipes);\nfclose($pipes[1]);\necho 'Exit code: ' . proc_close($process);",
        "خروجی نمونه:\nExit code: 0\nنکته: نمونهٔ درس «proc_close()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از shell_exec با ورودی کاربر پرهیز کنید، خروجی خطا را جدا نگه دارید و برای کارهای زمان‌بندی‌شده logging و lock داشته باشید.",
        "php");

    add(1122,
        "exec()",
        "این درس به موضوع «exec()» در بخش توسعهٔ خط فرمان می‌پردازد. PHP CLI و اجرای اسکریپت، آرگومان‌ها و argv و argc و getopt، ورودی و خروجی و خطای استاندارد، CLI Options و shebang و exit code و exit و die، متغیرهای محیطی و getenv و putenv، اجرای پردازش با proc_open و exec و shell_exec و system و امنیت آرگومان‌ها و cron و Task Scheduler و طراحی CLI را یاد می‌گیرید.",
        ["exec(): ورودی و خروجی و کد خروج اسکریپت CLI را مشخص کنید.", "exec(): در اجرای پردازش‌ها آرگومان‌ها را escape یا از آرایهٔ جداگانه استفاده کنید و کد خروج را بررسی نمایید.", "تمرین کاربردی: یک اسکریپت CLI با آرگومان و پیام خطا و کد خروج مناسب بنویسید و آن را در ترمینال اجرا کنید."],
        "<?php\n// PHP lesson 1122: exec()\n$output = [];\nexec('php -r \"echo 5 + 5;\"', $output, $code);\necho trim($output[0]) . ' / exit ' . $code;",
        "خروجی نمونه:\n10 / exit 0\nنکته: نمونهٔ درس «exec()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از shell_exec با ورودی کاربر پرهیز کنید، خروجی خطا را جدا نگه دارید و برای کارهای زمان‌بندی‌شده logging و lock داشته باشید.",
        "php");

    add(1123,
        "shell_exec()",
        "این درس به موضوع «shell_exec()» در بخش توسعهٔ خط فرمان می‌پردازد. PHP CLI و اجرای اسکریپت، آرگومان‌ها و argv و argc و getopt، ورودی و خروجی و خطای استاندارد، CLI Options و shebang و exit code و exit و die، متغیرهای محیطی و getenv و putenv، اجرای پردازش با proc_open و exec و shell_exec و system و امنیت آرگومان‌ها و cron و Task Scheduler و طراحی CLI را یاد می‌گیرید.",
        ["shell_exec(): ورودی و خروجی و کد خروج اسکریپت CLI را مشخص کنید.", "shell_exec(): در اجرای پردازش‌ها آرگومان‌ها را escape یا از آرایهٔ جداگانه استفاده کنید و کد خروج را بررسی نمایید.", "تمرین کاربردی: یک اسکریپت CLI با آرگومان و پیام خطا و کد خروج مناسب بنویسید و آن را در ترمینال اجرا کنید."],
        "<?php\n// PHP lesson 1123: shell_exec()\n$result = shell_exec('php -r \"echo 7 * 6;\"');\necho trim((string) $result);",
        "خروجی نمونه:\n42\nنکته: نمونهٔ درس «shell_exec()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از shell_exec با ورودی کاربر پرهیز کنید، خروجی خطا را جدا نگه دارید و برای کارهای زمان‌بندی‌شده logging و lock داشته باشید.",
        "php");

    add(1124,
        "system()",
        "این درس به موضوع «system()» در بخش توسعهٔ خط فرمان می‌پردازد. PHP CLI و اجرای اسکریپت، آرگومان‌ها و argv و argc و getopt، ورودی و خروجی و خطای استاندارد، CLI Options و shebang و exit code و exit و die، متغیرهای محیطی و getenv و putenv، اجرای پردازش با proc_open و exec و shell_exec و system و امنیت آرگومان‌ها و cron و Task Scheduler و طراحی CLI را یاد می‌گیرید.",
        ["system(): ورودی و خروجی و کد خروج اسکریپت CLI را مشخص کنید.", "system(): در اجرای پردازش‌ها آرگومان‌ها را escape یا از آرایهٔ جداگانه استفاده کنید و کد خروج را بررسی نمایید.", "تمرین کاربردی: یک اسکریپت CLI با آرگومان و پیام خطا و کد خروج مناسب بنویسید و آن را در ترمینال اجرا کنید."],
        "<?php\n// PHP lesson 1124: system()\nob_start();\nsystem('php -r \"echo 3 + 4;\"');\n$output = ob_get_clean();\necho trim($output);",
        "خروجی نمونه:\n7\nنکته: نمونهٔ درس «system()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از shell_exec با ورودی کاربر پرهیز کنید، خروجی خطا را جدا نگه دارید و برای کارهای زمان‌بندی‌شده logging و lock داشته باشید.",
        "php");

    add(1125,
        "Escaping Shell Arguments",
        "این درس به موضوع «Escaping Shell Arguments» در بخش توسعهٔ خط فرمان می‌پردازد. PHP CLI و اجرای اسکریپت، آرگومان‌ها و argv و argc و getopt، ورودی و خروجی و خطای استاندارد، CLI Options و shebang و exit code و exit و die، متغیرهای محیطی و getenv و putenv، اجرای پردازش با proc_open و exec و shell_exec و system و امنیت آرگومان‌ها و cron و Task Scheduler و طراحی CLI را یاد می‌گیرید.",
        ["Escaping Shell Arguments: ورودی و خروجی و کد خروج اسکریپت CLI را مشخص کنید.", "Escaping Shell Arguments: در اجرای پردازش‌ها آرگومان‌ها را escape یا از آرایهٔ جداگانه استفاده کنید و کد خروج را بررسی نمایید.", "تمرین کاربردی: یک اسکریپت CLI با آرگومان و پیام خطا و کد خروج مناسب بنویسید و آن را در ترمینال اجرا کنید."],
        "<?php\n// PHP lesson 1125: Escaping Shell Arguments\n$quoted = escapeshellarg('my file.txt');\necho (str_starts_with($quoted, '\"') || str_starts_with($quoted, \"'\")) ? 'Filename is quoted' : 'Not quoted';\necho PHP_EOL . escapeshellcmd('ls -l my file.txt');",
        "خروجی نمونه:\nFilename is quoted\nls -l my file.txt\nنکته: نمونهٔ درس «Escaping Shell Arguments» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از shell_exec با ورودی کاربر پرهیز کنید، خروجی خطا را جدا نگه دارید و برای کارهای زمان‌بندی‌شده logging و lock داشته باشید.",
        "php");

    add(1126,
        "Scheduled Tasks",
        "این درس به موضوع «Scheduled Tasks» در بخش توسعهٔ خط فرمان می‌پردازد. PHP CLI و اجرای اسکریپت، آرگومان‌ها و argv و argc و getopt، ورودی و خروجی و خطای استاندارد، CLI Options و shebang و exit code و exit و die، متغیرهای محیطی و getenv و putenv، اجرای پردازش با proc_open و exec و shell_exec و system و امنیت آرگومان‌ها و cron و Task Scheduler و طراحی CLI را یاد می‌گیرید.",
        ["Scheduled Tasks: ورودی و خروجی و کد خروج اسکریپت CLI را مشخص کنید.", "Scheduled Tasks: در اجرای پردازش‌ها آرگومان‌ها را escape یا از آرایهٔ جداگانه استفاده کنید و کد خروج را بررسی نمایید.", "تمرین کاربردی: یک اسکریپت CLI با آرگومان و پیام خطا و کد خروج مناسب بنویسید و آن را در ترمینال اجرا کنید."],
        "<?php\n// PHP lesson 1126: Scheduled Tasks\n$tasks = ['backup' => '0 2 * * *', 'report' => '0 8 * * 1'];\nforeach ($tasks as $task => $schedule) { echo $task . ': ' . $schedule . PHP_EOL; }",
        "خروجی نمونه:\nbackup: 0 2 * * *\nreport: 0 8 * * 1\nنکته: نمونهٔ درس «Scheduled Tasks» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از shell_exec با ورودی کاربر پرهیز کنید، خروجی خطا را جدا نگه دارید و برای کارهای زمان‌بندی‌شده logging و lock داشته باشید.",
        "php");

    add(1127,
        "Cron Jobs",
        "این درس به موضوع «Cron Jobs» در بخش توسعهٔ خط فرمان می‌پردازد. PHP CLI و اجرای اسکریپت، آرگومان‌ها و argv و argc و getopt، ورودی و خروجی و خطای استاندارد، CLI Options و shebang و exit code و exit و die، متغیرهای محیطی و getenv و putenv، اجرای پردازش با proc_open و exec و shell_exec و system و امنیت آرگومان‌ها و cron و Task Scheduler و طراحی CLI را یاد می‌گیرید.",
        ["Cron Jobs: ورودی و خروجی و کد خروج اسکریپت CLI را مشخص کنید.", "Cron Jobs: در اجرای پردازش‌ها آرگومان‌ها را escape یا از آرایهٔ جداگانه استفاده کنید و کد خروج را بررسی نمایید.", "تمرین کاربردی: یک اسکریپت CLI با آرگومان و پیام خطا و کد خروج مناسب بنویسید و آن را در ترمینال اجرا کنید."],
        "0 * * * * /usr/bin/php /var/www/app/cron.php >> /var/log/cron.log 2>&1\n# PHP lesson 1127: Cron Jobs",
        "خروجی نمونه:\nکران‌جاب اسکریپت را هر ساعت اجرا می‌کند.\nنکته: نمونهٔ درس «Cron Jobs» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از shell_exec با ورودی کاربر پرهیز کنید، خروجی خطا را جدا نگه دارید و برای کارهای زمان‌بندی‌شده logging و lock داشته باشید.",
        "bash");

    add(1128,
        "Windows Task Scheduler",
        "این درس به موضوع «Windows Task Scheduler» در بخش توسعهٔ خط فرمان می‌پردازد. PHP CLI و اجرای اسکریپت، آرگومان‌ها و argv و argc و getopt، ورودی و خروجی و خطای استاندارد، CLI Options و shebang و exit code و exit و die، متغیرهای محیطی و getenv و putenv، اجرای پردازش با proc_open و exec و shell_exec و system و امنیت آرگومان‌ها و cron و Task Scheduler و طراحی CLI را یاد می‌گیرید.",
        ["Windows Task Scheduler: ورودی و خروجی و کد خروج اسکریپت CLI را مشخص کنید.", "Windows Task Scheduler: در اجرای پردازش‌ها آرگومان‌ها را escape یا از آرایهٔ جداگانه استفاده کنید و کد خروج را بررسی نمایید.", "تمرین کاربردی: یک اسکریپت CLI با آرگومان و پیام خطا و کد خروج مناسب بنویسید و آن را در ترمینال اجرا کنید."],
        "schtasks /create /tn \"PHP Job\" /tr \"php C:\\app\\job.php\" /sc daily /st 08:00\n# PHP lesson 1128: Windows Task Scheduler",
        "خروجی نمونه:\nزمان‌بند ویندوز وظیفه PHP را روزانه اجرا می‌کند.\nنکته: نمونهٔ درس «Windows Task Scheduler» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از shell_exec با ورودی کاربر پرهیز کنید، خروجی خطا را جدا نگه دارید و برای کارهای زمان‌بندی‌شده logging و lock داشته باشید.",
        "bash");

    add(1129,
        "CLI Application Design",
        "این درس به موضوع «CLI Application Design» در بخش توسعهٔ خط فرمان می‌پردازد. PHP CLI و اجرای اسکریپت، آرگومان‌ها و argv و argc و getopt، ورودی و خروجی و خطای استاندارد، CLI Options و shebang و exit code و exit و die، متغیرهای محیطی و getenv و putenv، اجرای پردازش با proc_open و exec و shell_exec و system و امنیت آرگومان‌ها و cron و Task Scheduler و طراحی CLI را یاد می‌گیرید.",
        ["CLI Application Design: ورودی و خروجی و کد خروج اسکریپت CLI را مشخص کنید.", "CLI Application Design: در اجرای پردازش‌ها آرگومان‌ها را escape یا از آرایهٔ جداگانه استفاده کنید و کد خروج را بررسی نمایید.", "تمرین کاربردی: یک اسکریپت CLI با آرگومان و پیام خطا و کد خروج مناسب بنویسید و آن را در ترمینال اجرا کنید."],
        "<?php\n// PHP lesson 1129: CLI Application Design\n$commands = ['help', 'list', 'run'];\necho 'Commands: ' . implode(', ', $commands);",
        "خروجی نمونه:\nCommands: help, list, run\nنکته: نمونهٔ درس «CLI Application Design» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از shell_exec با ورودی کاربر پرهیز کنید، خروجی خطا را جدا نگه دارید و برای کارهای زمان‌بندی‌شده logging و lock داشته باشید.",
        "php");

    add(1130,
        "CLI Error Handling",
        "این درس به موضوع «CLI Error Handling» در بخش توسعهٔ خط فرمان می‌پردازد. PHP CLI و اجرای اسکریپت، آرگومان‌ها و argv و argc و getopt، ورودی و خروجی و خطای استاندارد، CLI Options و shebang و exit code و exit و die، متغیرهای محیطی و getenv و putenv، اجرای پردازش با proc_open و exec و shell_exec و system و امنیت آرگومان‌ها و cron و Task Scheduler و طراحی CLI را یاد می‌گیرید.",
        ["CLI Error Handling: ورودی و خروجی و کد خروج اسکریپت CLI را مشخص کنید.", "CLI Error Handling: در اجرای پردازش‌ها آرگومان‌ها را escape یا از آرایهٔ جداگانه استفاده کنید و کد خروج را بررسی نمایید.", "تمرین کاربردی: یک اسکریپت CLI با آرگومان و پیام خطا و کد خروج مناسب بنویسید و آن را در ترمینال اجرا کنید."],
        "<?php\n// PHP lesson 1130: CLI Error Handling\nfunction runCommand(string $name): int {\n    return in_array($name, ['help', 'list'], true) ? 0 : 1;\n}\n$code = runCommand('unknown');\necho $code === 0 ? 'OK' : 'Error: unknown command';",
        "خروجی نمونه:\nError: unknown command\nنکته: نمونهٔ درس «CLI Error Handling» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از shell_exec با ورودی کاربر پرهیز کنید، خروجی خطا را جدا نگه دارید و برای کارهای زمان‌بندی‌شده logging و lock داشته باشید.",
        "php");

})();
