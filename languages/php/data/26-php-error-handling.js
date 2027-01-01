(function () {
    const add = phpGroup("26. PHP Error Handling");

    add(601,
        "Introduction to Errors",
        "این درس به موضوع «Introduction to Errors» در بخش مدیریت خطا در PHP می‌پردازد. انواع خطا و گزارش خطا، parse و fatal و warning و notice و deprecation، error_reporting، display_errors، log_errors، error_log، set_error_handler و restore، trigger_error و سلسله‌مراتب Error و Throwable و استثناهای داخلی را یاد می‌گیرید.",
        ["Introduction to Errors: خطای قابل انتظار را از خطای برنامه‌نویسی و خطای محیط جدا کنید.", "Introduction to Errors: در production نمایش خطا را خاموش و ثبت خطا را فعال کنید و پیام حساس بروز ندهید.", "تمرین کاربردی: یک warning کنترل‌شده با trigger_error تولید کنید و با set_error_handler آن را به پیام امن تبدیل نمایید."],
        "<?php\n// PHP lesson 601: Introduction to Errors\n$error = new RuntimeException('Example error');\necho get_class($error) . ': ' . $error->getMessage();",
        "خروجی نمونه:\nRuntimeException: Example error\nنکته: نمونهٔ درس «Introduction to Errors» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "هرگز خطاها را بی‌دلیل سرکوب نکنید؛ آن‌ها را ثبت کنید و برای کاربر پیام عمومی و امن نشان دهید.",
        "php");

    add(602,
        "PHP Error Types",
        "این درس به موضوع «PHP Error Types» در بخش مدیریت خطا در PHP می‌پردازد. انواع خطا و گزارش خطا، parse و fatal و warning و notice و deprecation، error_reporting، display_errors، log_errors، error_log، set_error_handler و restore، trigger_error و سلسله‌مراتب Error و Throwable و استثناهای داخلی را یاد می‌گیرید.",
        ["PHP Error Types: خطای قابل انتظار را از خطای برنامه‌نویسی و خطای محیط جدا کنید.", "PHP Error Types: در production نمایش خطا را خاموش و ثبت خطا را فعال کنید و پیام حساس بروز ندهید.", "تمرین کاربردی: یک warning کنترل‌شده با trigger_error تولید کنید و با set_error_handler آن را به پیام امن تبدیل نمایید."],
        "<?php\n// PHP lesson 602: PHP Error Types\n$types = ['ParseError', 'Error', 'Warning', 'Notice', 'Deprecated'];\necho implode(', ', $types);",
        "خروجی نمونه:\nParseError, Error, Warning, Notice, Deprecated\nنکته: نمونهٔ درس «PHP Error Types» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "هرگز خطاها را بی‌دلیل سرکوب نکنید؛ آن‌ها را ثبت کنید و برای کاربر پیام عمومی و امن نشان دهید.",
        "php");

    add(603,
        "Parse Errors",
        "این درس به موضوع «Parse Errors» در بخش مدیریت خطا در PHP می‌پردازد. انواع خطا و گزارش خطا، parse و fatal و warning و notice و deprecation، error_reporting، display_errors، log_errors، error_log، set_error_handler و restore، trigger_error و سلسله‌مراتب Error و Throwable و استثناهای داخلی را یاد می‌گیرید.",
        ["Parse Errors: خطای قابل انتظار را از خطای برنامه‌نویسی و خطای محیط جدا کنید.", "Parse Errors: در production نمایش خطا را خاموش و ثبت خطا را فعال کنید و پیام حساس بروز ندهید.", "تمرین کاربردی: یک warning کنترل‌شده با trigger_error تولید کنید و با set_error_handler آن را به پیام امن تبدیل نمایید."],
        "<?php\n// PHP lesson 603: Parse Errors\ntry {\n    eval('$x = ;');\n} catch (ParseError $e) {\n    echo 'ParseError: ' . (str_contains($e->getMessage(), 'syntax error') ? 'syntax error' : 'error');\n}",
        "خروجی نمونه:\nParseError: syntax error\nنکته: نمونهٔ درس «Parse Errors» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "هرگز خطاها را بی‌دلیل سرکوب نکنید؛ آن‌ها را ثبت کنید و برای کاربر پیام عمومی و امن نشان دهید.",
        "php");

    add(604,
        "Fatal Errors",
        "این درس به موضوع «Fatal Errors» در بخش مدیریت خطا در PHP می‌پردازد. انواع خطا و گزارش خطا، parse و fatal و warning و notice و deprecation، error_reporting، display_errors، log_errors، error_log، set_error_handler و restore، trigger_error و سلسله‌مراتب Error و Throwable و استثناهای داخلی را یاد می‌گیرید.",
        ["Fatal Errors: خطای قابل انتظار را از خطای برنامه‌نویسی و خطای محیط جدا کنید.", "Fatal Errors: در production نمایش خطا را خاموش و ثبت خطا را فعال کنید و پیام حساس بروز ندهید.", "تمرین کاربردی: یک warning کنترل‌شده با trigger_error تولید کنید و با set_error_handler آن را به پیام امن تبدیل نمایید."],
        "<?php\n// PHP lesson 604: Fatal Errors\ntry {\n    undefined_function();\n} catch (Error $e) {\n    echo 'Fatal error captured as Error';\n}",
        "خروجی نمونه:\nFatal error captured as Error\nنکته: نمونهٔ درس «Fatal Errors» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "هرگز خطاها را بی‌دلیل سرکوب نکنید؛ آن‌ها را ثبت کنید و برای کاربر پیام عمومی و امن نشان دهید.",
        "php");

    add(605,
        "Warning Errors",
        "این درس به موضوع «Warning Errors» در بخش مدیریت خطا در PHP می‌پردازد. انواع خطا و گزارش خطا، parse و fatal و warning و notice و deprecation، error_reporting، display_errors، log_errors، error_log، set_error_handler و restore، trigger_error و سلسله‌مراتب Error و Throwable و استثناهای داخلی را یاد می‌گیرید.",
        ["Warning Errors: خطای قابل انتظار را از خطای برنامه‌نویسی و خطای محیط جدا کنید.", "Warning Errors: در production نمایش خطا را خاموش و ثبت خطا را فعال کنید و پیام حساس بروز ندهید.", "تمرین کاربردی: یک warning کنترل‌شده با trigger_error تولید کنید و با set_error_handler آن را به پیام امن تبدیل نمایید."],
        "<?php\n// PHP lesson 605: Warning Errors\nset_error_handler(function ($errno, $errstr) {\n    echo 'Warning: ' . $errstr;\n    return true;\n});\ntrigger_error('Sample warning', E_USER_WARNING);",
        "خروجی نمونه:\nWarning: Sample warning\nنکته: نمونهٔ درس «Warning Errors» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "هرگز خطاها را بی‌دلیل سرکوب نکنید؛ آن‌ها را ثبت کنید و برای کاربر پیام عمومی و امن نشان دهید.",
        "php");

    add(606,
        "Notice Errors",
        "این درس به موضوع «Notice Errors» در بخش مدیریت خطا در PHP می‌پردازد. انواع خطا و گزارش خطا، parse و fatal و warning و notice و deprecation، error_reporting، display_errors، log_errors، error_log، set_error_handler و restore، trigger_error و سلسله‌مراتب Error و Throwable و استثناهای داخلی را یاد می‌گیرید.",
        ["Notice Errors: خطای قابل انتظار را از خطای برنامه‌نویسی و خطای محیط جدا کنید.", "Notice Errors: در production نمایش خطا را خاموش و ثبت خطا را فعال کنید و پیام حساس بروز ندهید.", "تمرین کاربردی: یک warning کنترل‌شده با trigger_error تولید کنید و با set_error_handler آن را به پیام امن تبدیل نمایید."],
        "<?php\n// PHP lesson 606: Notice Errors\nset_error_handler(function ($errno, $errstr) {\n    echo 'Notice: ' . $errstr;\n    return true;\n});\ntrigger_error('Sample notice', E_USER_NOTICE);",
        "خروجی نمونه:\nNotice: Sample notice\nنکته: نمونهٔ درس «Notice Errors» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "هرگز خطاها را بی‌دلیل سرکوب نکنید؛ آن‌ها را ثبت کنید و برای کاربر پیام عمومی و امن نشان دهید.",
        "php");

    add(607,
        "Deprecated Notices",
        "این درس به موضوع «Deprecated Notices» در بخش مدیریت خطا در PHP می‌پردازد. انواع خطا و گزارش خطا، parse و fatal و warning و notice و deprecation، error_reporting، display_errors، log_errors، error_log، set_error_handler و restore، trigger_error و سلسله‌مراتب Error و Throwable و استثناهای داخلی را یاد می‌گیرید.",
        ["Deprecated Notices: خطای قابل انتظار را از خطای برنامه‌نویسی و خطای محیط جدا کنید.", "Deprecated Notices: در production نمایش خطا را خاموش و ثبت خطا را فعال کنید و پیام حساس بروز ندهید.", "تمرین کاربردی: یک warning کنترل‌شده با trigger_error تولید کنید و با set_error_handler آن را به پیام امن تبدیل نمایید."],
        "<?php\n// PHP lesson 607: Deprecated Notices\nset_error_handler(function ($errno, $errstr) {\n    echo 'Deprecated: ' . $errstr;\n    return true;\n});\ntrigger_error('Old feature', E_USER_DEPRECATED);",
        "خروجی نمونه:\nDeprecated: Old feature\nنکته: نمونهٔ درس «Deprecated Notices» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "هرگز خطاها را بی‌دلیل سرکوب نکنید؛ آن‌ها را ثبت کنید و برای کاربر پیام عمومی و امن نشان دهید.",
        "php");

    add(608,
        "Error Reporting",
        "این درس به موضوع «Error Reporting» در بخش مدیریت خطا در PHP می‌پردازد. انواع خطا و گزارش خطا، parse و fatal و warning و notice و deprecation، error_reporting، display_errors، log_errors، error_log، set_error_handler و restore، trigger_error و سلسله‌مراتب Error و Throwable و استثناهای داخلی را یاد می‌گیرید.",
        ["Error Reporting: خطای قابل انتظار را از خطای برنامه‌نویسی و خطای محیط جدا کنید.", "Error Reporting: در production نمایش خطا را خاموش و ثبت خطا را فعال کنید و پیام حساس بروز ندهید.", "تمرین کاربردی: یک warning کنترل‌شده با trigger_error تولید کنید و با set_error_handler آن را به پیام امن تبدیل نمایید."],
        "<?php\n// PHP lesson 608: Error Reporting\nerror_reporting(E_ALL);\necho (error_reporting() & E_WARNING) ? 'warnings reported' : 'warnings hidden';",
        "خروجی نمونه:\nwarnings reported\nنکته: نمونهٔ درس «Error Reporting» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "هرگز خطاها را بی‌دلیل سرکوب نکنید؛ آن‌ها را ثبت کنید و برای کاربر پیام عمومی و امن نشان دهید.",
        "php");

    add(609,
        "error_reporting()",
        "این درس به موضوع «error_reporting()» در بخش مدیریت خطا در PHP می‌پردازد. انواع خطا و گزارش خطا، parse و fatal و warning و notice و deprecation، error_reporting، display_errors، log_errors، error_log، set_error_handler و restore، trigger_error و سلسله‌مراتب Error و Throwable و استثناهای داخلی را یاد می‌گیرید.",
        ["error_reporting(): خطای قابل انتظار را از خطای برنامه‌نویسی و خطای محیط جدا کنید.", "error_reporting(): در production نمایش خطا را خاموش و ثبت خطا را فعال کنید و پیام حساس بروز ندهید.", "تمرین کاربردی: یک warning کنترل‌شده با trigger_error تولید کنید و با set_error_handler آن را به پیام امن تبدیل نمایید."],
        "<?php\n// PHP lesson 609: error_reporting()\nerror_reporting(E_ALL);\necho error_reporting() !== 0 ? 'reporting enabled' : 'reporting disabled';",
        "خروجی نمونه:\nreporting enabled\nنکته: نمونهٔ درس «error_reporting()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "هرگز خطاها را بی‌دلیل سرکوب نکنید؛ آن‌ها را ثبت کنید و برای کاربر پیام عمومی و امن نشان دهید.",
        "php");

    add(610,
        "display_errors",
        "این درس به موضوع «display_errors» در بخش مدیریت خطا در PHP می‌پردازد. انواع خطا و گزارش خطا، parse و fatal و warning و notice و deprecation، error_reporting، display_errors، log_errors، error_log، set_error_handler و restore، trigger_error و سلسله‌مراتب Error و Throwable و استثناهای داخلی را یاد می‌گیرید.",
        ["display_errors: خطای قابل انتظار را از خطای برنامه‌نویسی و خطای محیط جدا کنید.", "display_errors: در production نمایش خطا را خاموش و ثبت خطا را فعال کنید و پیام حساس بروز ندهید.", "تمرین کاربردی: یک warning کنترل‌شده با trigger_error تولید کنید و با set_error_handler آن را به پیام امن تبدیل نمایید."],
        "<?php\n// PHP lesson 610: display_errors\n$old = ini_set('display_errors', '1');\necho ini_get('display_errors') === '1' ? 'display_errors on' : 'display_errors off';\nini_set('display_errors', $old);",
        "خروجی نمونه:\ndisplay_errors on\nنکته: نمونهٔ درس «display_errors» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "هرگز خطاها را بی‌دلیل سرکوب نکنید؛ آن‌ها را ثبت کنید و برای کاربر پیام عمومی و امن نشان دهید.",
        "php");

    add(611,
        "log_errors",
        "این درس به موضوع «log_errors» در بخش مدیریت خطا در PHP می‌پردازد. انواع خطا و گزارش خطا، parse و fatal و warning و notice و deprecation، error_reporting، display_errors، log_errors، error_log، set_error_handler و restore، trigger_error و سلسله‌مراتب Error و Throwable و استثناهای داخلی را یاد می‌گیرید.",
        ["log_errors: خطای قابل انتظار را از خطای برنامه‌نویسی و خطای محیط جدا کنید.", "log_errors: در production نمایش خطا را خاموش و ثبت خطا را فعال کنید و پیام حساس بروز ندهید.", "تمرین کاربردی: یک warning کنترل‌شده با trigger_error تولید کنید و با set_error_handler آن را به پیام امن تبدیل نمایید."],
        "<?php\n// PHP lesson 611: log_errors\n$old = ini_set('log_errors', '1');\necho ini_get('log_errors') === '1' ? 'log_errors on' : 'log_errors off';\nini_set('log_errors', $old);",
        "خروجی نمونه:\nlog_errors on\nنکته: نمونهٔ درس «log_errors» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "هرگز خطاها را بی‌دلیل سرکوب نکنید؛ آن‌ها را ثبت کنید و برای کاربر پیام عمومی و امن نشان دهید.",
        "php");

    add(612,
        "error_log()",
        "این درس به موضوع «error_log()» در بخش مدیریت خطا در PHP می‌پردازد. انواع خطا و گزارش خطا، parse و fatal و warning و notice و deprecation، error_reporting، display_errors، log_errors، error_log، set_error_handler و restore، trigger_error و سلسله‌مراتب Error و Throwable و استثناهای داخلی را یاد می‌گیرید.",
        ["error_log(): خطای قابل انتظار را از خطای برنامه‌نویسی و خطای محیط جدا کنید.", "error_log(): در production نمایش خطا را خاموش و ثبت خطا را فعال کنید و پیام حساس بروز ندهید.", "تمرین کاربردی: یک warning کنترل‌شده با trigger_error تولید کنید و با set_error_handler آن را به پیام امن تبدیل نمایید."],
        "<?php\n// PHP lesson 612: error_log()\n$file = tempnam(sys_get_temp_dir(), 'php-log-');\nerror_log(\"Sample log line\\n\", 3, $file);\necho trim((string) file_get_contents($file));\nunlink($file);",
        "خروجی نمونه:\nSample log line\nنکته: نمونهٔ درس «error_log()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "هرگز خطاها را بی‌دلیل سرکوب نکنید؛ آن‌ها را ثبت کنید و برای کاربر پیام عمومی و امن نشان دهید.",
        "php");

    add(613,
        "set_error_handler()",
        "این درس به موضوع «set_error_handler()» در بخش مدیریت خطا در PHP می‌پردازد. انواع خطا و گزارش خطا، parse و fatal و warning و notice و deprecation، error_reporting، display_errors، log_errors، error_log، set_error_handler و restore، trigger_error و سلسله‌مراتب Error و Throwable و استثناهای داخلی را یاد می‌گیرید.",
        ["set_error_handler(): خطای قابل انتظار را از خطای برنامه‌نویسی و خطای محیط جدا کنید.", "set_error_handler(): در production نمایش خطا را خاموش و ثبت خطا را فعال کنید و پیام حساس بروز ندهید.", "تمرین کاربردی: یک warning کنترل‌شده با trigger_error تولید کنید و با set_error_handler آن را به پیام امن تبدیل نمایید."],
        "<?php\n// PHP lesson 613: set_error_handler()\nset_error_handler(function (int $severity, string $message): bool {\n    echo \"Handled: $message\";\n    return true;\n});\ntrigger_error('Custom warning', E_USER_WARNING);\nrestore_error_handler();",
        "خروجی نمونه:\nHandled: Custom warning\nنکته: نمونهٔ درس «set_error_handler()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "هرگز خطاها را بی‌دلیل سرکوب نکنید؛ آن‌ها را ثبت کنید و برای کاربر پیام عمومی و امن نشان دهید.",
        "php");

    add(614,
        "restore_error_handler()",
        "این درس به موضوع «restore_error_handler()» در بخش مدیریت خطا در PHP می‌پردازد. انواع خطا و گزارش خطا، parse و fatal و warning و notice و deprecation، error_reporting، display_errors، log_errors، error_log، set_error_handler و restore، trigger_error و سلسله‌مراتب Error و Throwable و استثناهای داخلی را یاد می‌گیرید.",
        ["restore_error_handler(): خطای قابل انتظار را از خطای برنامه‌نویسی و خطای محیط جدا کنید.", "restore_error_handler(): در production نمایش خطا را خاموش و ثبت خطا را فعال کنید و پیام حساس بروز ندهید.", "تمرین کاربردی: یک warning کنترل‌شده با trigger_error تولید کنید و با set_error_handler آن را به پیام امن تبدیل نمایید."],
        "<?php\n// PHP lesson 614: restore_error_handler()\nset_error_handler(fn() => true);\necho restore_error_handler() ? 'handler restored' : 'no handler to restore';",
        "خروجی نمونه:\nhandler restored\nنکته: نمونهٔ درس «restore_error_handler()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "هرگز خطاها را بی‌دلیل سرکوب نکنید؛ آن‌ها را ثبت کنید و برای کاربر پیام عمومی و امن نشان دهید.",
        "php");

    add(615,
        "Triggering Errors",
        "این درس به موضوع «Triggering Errors» در بخش مدیریت خطا در PHP می‌پردازد. انواع خطا و گزارش خطا، parse و fatal و warning و notice و deprecation، error_reporting، display_errors، log_errors، error_log، set_error_handler و restore، trigger_error و سلسله‌مراتب Error و Throwable و استثناهای داخلی را یاد می‌گیرید.",
        ["Triggering Errors: خطای قابل انتظار را از خطای برنامه‌نویسی و خطای محیط جدا کنید.", "Triggering Errors: در production نمایش خطا را خاموش و ثبت خطا را فعال کنید و پیام حساس بروز ندهید.", "تمرین کاربردی: یک warning کنترل‌شده با trigger_error تولید کنید و با set_error_handler آن را به پیام امن تبدیل نمایید."],
        "<?php\n// PHP lesson 615: Triggering Errors\nset_error_handler(fn($level, $message) => (bool) print(\"$level: $message\"));\ntrigger_error('Something went wrong', E_USER_WARNING);",
        "خروجی نمونه:\n512: Something went wrong\nنکته: نمونهٔ درس «Triggering Errors» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "هرگز خطاها را بی‌دلیل سرکوب نکنید؛ آن‌ها را ثبت کنید و برای کاربر پیام عمومی و امن نشان دهید.",
        "php");

    add(616,
        "trigger_error()",
        "این درس به موضوع «trigger_error()» در بخش مدیریت خطا در PHP می‌پردازد. انواع خطا و گزارش خطا، parse و fatal و warning و notice و deprecation، error_reporting، display_errors، log_errors، error_log، set_error_handler و restore، trigger_error و سلسله‌مراتب Error و Throwable و استثناهای داخلی را یاد می‌گیرید.",
        ["trigger_error(): خطای قابل انتظار را از خطای برنامه‌نویسی و خطای محیط جدا کنید.", "trigger_error(): در production نمایش خطا را خاموش و ثبت خطا را فعال کنید و پیام حساس بروز ندهید.", "تمرین کاربردی: یک warning کنترل‌شده با trigger_error تولید کنید و با set_error_handler آن را به پیام امن تبدیل نمایید."],
        "<?php\n// PHP lesson 616: trigger_error()\nset_error_handler(fn($level, $message) => (bool) print(\"$level: $message\"));\ntrigger_error('Triggered', E_USER_NOTICE);",
        "خروجی نمونه:\n1024: Triggered\nنکته: نمونهٔ درس «trigger_error()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "هرگز خطاها را بی‌دلیل سرکوب نکنید؛ آن‌ها را ثبت کنید و برای کاربر پیام عمومی و امن نشان دهید.",
        "php");

    add(617,
        "Error Exceptions",
        "این درس به موضوع «Error Exceptions» در بخش مدیریت خطا در PHP می‌پردازد. انواع خطا و گزارش خطا، parse و fatal و warning و notice و deprecation، error_reporting، display_errors، log_errors، error_log، set_error_handler و restore، trigger_error و سلسله‌مراتب Error و Throwable و استثناهای داخلی را یاد می‌گیرید.",
        ["Error Exceptions: خطای قابل انتظار را از خطای برنامه‌نویسی و خطای محیط جدا کنید.", "Error Exceptions: در production نمایش خطا را خاموش و ثبت خطا را فعال کنید و پیام حساس بروز ندهید.", "تمرین کاربردی: یک warning کنترل‌شده با trigger_error تولید کنید و با set_error_handler آن را به پیام امن تبدیل نمایید."],
        "<?php\n// PHP lesson 617: Error Exceptions\n$error = new Error('Error exception');\necho $error instanceof Throwable ? 'Throwable error: ' . $error->getMessage() : 'not throwable';",
        "خروجی نمونه:\nThrowable error: Error exception\nنکته: نمونهٔ درس «Error Exceptions» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "هرگز خطاها را بی‌دلیل سرکوب نکنید؛ آن‌ها را ثبت کنید و برای کاربر پیام عمومی و امن نشان دهید.",
        "php");

    add(618,
        "Error Class",
        "این درس به موضوع «Error Class» در بخش مدیریت خطا در PHP می‌پردازد. انواع خطا و گزارش خطا، parse و fatal و warning و notice و deprecation، error_reporting، display_errors، log_errors، error_log، set_error_handler و restore، trigger_error و سلسله‌مراتب Error و Throwable و استثناهای داخلی را یاد می‌گیرید.",
        ["Error Class: خطای قابل انتظار را از خطای برنامه‌نویسی و خطای محیط جدا کنید.", "Error Class: در production نمایش خطا را خاموش و ثبت خطا را فعال کنید و پیام حساس بروز ندهید.", "تمرین کاربردی: یک warning کنترل‌شده با trigger_error تولید کنید و با set_error_handler آن را به پیام امن تبدیل نمایید."],
        "<?php\n// PHP lesson 618: Error Class\n$error = new Error('Broken');\necho get_class($error) . ': ' . $error->getMessage();",
        "خروجی نمونه:\nError: Broken\nنکته: نمونهٔ درس «Error Class» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "هرگز خطاها را بی‌دلیل سرکوب نکنید؛ آن‌ها را ثبت کنید و برای کاربر پیام عمومی و امن نشان دهید.",
        "php");

    add(619,
        "Throwable Interface",
        "این درس به موضوع «Throwable Interface» در بخش مدیریت خطا در PHP می‌پردازد. انواع خطا و گزارش خطا، parse و fatal و warning و notice و deprecation، error_reporting، display_errors، log_errors، error_log، set_error_handler و restore، trigger_error و سلسله‌مراتب Error و Throwable و استثناهای داخلی را یاد می‌گیرید.",
        ["Throwable Interface: خطای قابل انتظار را از خطای برنامه‌نویسی و خطای محیط جدا کنید.", "Throwable Interface: در production نمایش خطا را خاموش و ثبت خطا را فعال کنید و پیام حساس بروز ندهید.", "تمرین کاربردی: یک warning کنترل‌شده با trigger_error تولید کنید و با set_error_handler آن را به پیام امن تبدیل نمایید."],
        "<?php\n// PHP lesson 619: Throwable Interface\n$e = new Exception('test');\necho $e instanceof Throwable ? 'implements Throwable' : 'no';",
        "خروجی نمونه:\nimplements Throwable\nنکته: نمونهٔ درس «Throwable Interface» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "هرگز خطاها را بی‌دلیل سرکوب نکنید؛ آن‌ها را ثبت کنید و برای کاربر پیام عمومی و امن نشان دهید.",
        "php");

    add(620,
        "Exception Class",
        "این درس به موضوع «Exception Class» در بخش مدیریت خطا در PHP می‌پردازد. انواع خطا و گزارش خطا، parse و fatal و warning و notice و deprecation، error_reporting، display_errors، log_errors، error_log، set_error_handler و restore، trigger_error و سلسله‌مراتب Error و Throwable و استثناهای داخلی را یاد می‌گیرید.",
        ["Exception Class: خطای قابل انتظار را از خطای برنامه‌نویسی و خطای محیط جدا کنید.", "Exception Class: در production نمایش خطا را خاموش و ثبت خطا را فعال کنید و پیام حساس بروز ندهید.", "تمرین کاربردی: یک warning کنترل‌شده با trigger_error تولید کنید و با set_error_handler آن را به پیام امن تبدیل نمایید."],
        "<?php\n// PHP lesson 620: Exception Class\n$e = new Exception('Example', 5);\necho $e->getMessage() . ' / code ' . $e->getCode();",
        "خروجی نمونه:\nExample / code 5\nنکته: نمونهٔ درس «Exception Class» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "هرگز خطاها را بی‌دلیل سرکوب نکنید؛ آن‌ها را ثبت کنید و برای کاربر پیام عمومی و امن نشان دهید.",
        "php");

    add(621,
        "TypeError",
        "این درس به موضوع «TypeError» در بخش مدیریت خطا در PHP می‌پردازد. انواع خطا و گزارش خطا، parse و fatal و warning و notice و deprecation، error_reporting، display_errors، log_errors، error_log، set_error_handler و restore، trigger_error و سلسله‌مراتب Error و Throwable و استثناهای داخلی را یاد می‌گیرید.",
        ["TypeError: خطای قابل انتظار را از خطای برنامه‌نویسی و خطای محیط جدا کنید.", "TypeError: در production نمایش خطا را خاموش و ثبت خطا را فعال کنید و پیام حساس بروز ندهید.", "تمرین کاربردی: یک warning کنترل‌شده با trigger_error تولید کنید و با set_error_handler آن را به پیام امن تبدیل نمایید."],
        "<?php\n// PHP lesson 621: TypeError\ntry {\n    strlen([]);\n} catch (TypeError $e) {\n    echo 'TypeError caught';\n}",
        "خروجی نمونه:\nTypeError caught\nنکته: نمونهٔ درس «TypeError» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "هرگز خطاها را بی‌دلیل سرکوب نکنید؛ آن‌ها را ثبت کنید و برای کاربر پیام عمومی و امن نشان دهید.",
        "php");

    add(622,
        "ValueError",
        "این درس به موضوع «ValueError» در بخش مدیریت خطا در PHP می‌پردازد. انواع خطا و گزارش خطا، parse و fatal و warning و notice و deprecation، error_reporting، display_errors، log_errors، error_log، set_error_handler و restore، trigger_error و سلسله‌مراتب Error و Throwable و استثناهای داخلی را یاد می‌گیرید.",
        ["ValueError: خطای قابل انتظار را از خطای برنامه‌نویسی و خطای محیط جدا کنید.", "ValueError: در production نمایش خطا را خاموش و ثبت خطا را فعال کنید و پیام حساس بروز ندهید.", "تمرین کاربردی: یک warning کنترل‌شده با trigger_error تولید کنید و با set_error_handler آن را به پیام امن تبدیل نمایید."],
        "<?php\n// PHP lesson 622: ValueError\ntry {\n    str_repeat('x', -1);\n} catch (ValueError $e) {\n    echo 'ValueError caught';\n}",
        "خروجی نمونه:\nValueError caught\nنکته: نمونهٔ درس «ValueError» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "هرگز خطاها را بی‌دلیل سرکوب نکنید؛ آن‌ها را ثبت کنید و برای کاربر پیام عمومی و امن نشان دهید.",
        "php");

    add(623,
        "ParseError",
        "این درس به موضوع «ParseError» در بخش مدیریت خطا در PHP می‌پردازد. انواع خطا و گزارش خطا، parse و fatal و warning و notice و deprecation، error_reporting، display_errors، log_errors، error_log، set_error_handler و restore، trigger_error و سلسله‌مراتب Error و Throwable و استثناهای داخلی را یاد می‌گیرید.",
        ["ParseError: خطای قابل انتظار را از خطای برنامه‌نویسی و خطای محیط جدا کنید.", "ParseError: در production نمایش خطا را خاموش و ثبت خطا را فعال کنید و پیام حساس بروز ندهید.", "تمرین کاربردی: یک warning کنترل‌شده با trigger_error تولید کنید و با set_error_handler آن را به پیام امن تبدیل نمایید."],
        "<?php\n// PHP lesson 623: ParseError\ntry {\n    eval('function () {');\n} catch (ParseError $e) {\n    echo 'ParseError caught';\n}",
        "خروجی نمونه:\nParseError caught\nنکته: نمونهٔ درس «ParseError» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "هرگز خطاها را بی‌دلیل سرکوب نکنید؛ آن‌ها را ثبت کنید و برای کاربر پیام عمومی و امن نشان دهید.",
        "php");

    add(624,
        "ArithmeticError",
        "این درس به موضوع «ArithmeticError» در بخش مدیریت خطا در PHP می‌پردازد. انواع خطا و گزارش خطا، parse و fatal و warning و notice و deprecation، error_reporting، display_errors، log_errors، error_log، set_error_handler و restore، trigger_error و سلسله‌مراتب Error و Throwable و استثناهای داخلی را یاد می‌گیرید.",
        ["ArithmeticError: خطای قابل انتظار را از خطای برنامه‌نویسی و خطای محیط جدا کنید.", "ArithmeticError: در production نمایش خطا را خاموش و ثبت خطا را فعال کنید و پیام حساس بروز ندهید.", "تمرین کاربردی: یک warning کنترل‌شده با trigger_error تولید کنید و با set_error_handler آن را به پیام امن تبدیل نمایید."],
        "<?php\n// PHP lesson 624: ArithmeticError\ntry {\n    intdiv(PHP_INT_MIN, -1);\n} catch (ArithmeticError $e) {\n    echo 'ArithmeticError caught';\n}",
        "خروجی نمونه:\nArithmeticError caught\nنکته: نمونهٔ درس «ArithmeticError» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "هرگز خطاها را بی‌دلیل سرکوب نکنید؛ آن‌ها را ثبت کنید و برای کاربر پیام عمومی و امن نشان دهید.",
        "php");

    add(625,
        "DivisionByZeroError",
        "این درس به موضوع «DivisionByZeroError» در بخش مدیریت خطا در PHP می‌پردازد. انواع خطا و گزارش خطا، parse و fatal و warning و notice و deprecation، error_reporting، display_errors، log_errors، error_log، set_error_handler و restore، trigger_error و سلسله‌مراتب Error و Throwable و استثناهای داخلی را یاد می‌گیرید.",
        ["DivisionByZeroError: خطای قابل انتظار را از خطای برنامه‌نویسی و خطای محیط جدا کنید.", "DivisionByZeroError: در production نمایش خطا را خاموش و ثبت خطا را فعال کنید و پیام حساس بروز ندهید.", "تمرین کاربردی: یک warning کنترل‌شده با trigger_error تولید کنید و با set_error_handler آن را به پیام امن تبدیل نمایید."],
        "<?php\n// PHP lesson 625: DivisionByZeroError\ntry {\n    intdiv(10, 0);\n} catch (DivisionByZeroError $e) {\n    echo 'DivisionByZeroError caught';\n}",
        "خروجی نمونه:\nDivisionByZeroError caught\nنکته: نمونهٔ درس «DivisionByZeroError» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "هرگز خطاها را بی‌دلیل سرکوب نکنید؛ آن‌ها را ثبت کنید و برای کاربر پیام عمومی و امن نشان دهید.",
        "php");

})();
