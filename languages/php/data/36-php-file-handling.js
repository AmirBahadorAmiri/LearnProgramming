(function () {
    const add = phpGroup("36. PHP File Handling");

    add(841,
        "Introduction to File Handling",
        "این درس به موضوع «Introduction to File Handling» در بخش کار با فایل‌ها می‌پردازد. سیستم‌فایل و مسیرهای نسبی و مطلق و مجوزها، اطلاعات فایل، وجود و نوع و اندازه و زمان، نام و پوشه و pathinfo و realpath، ساخت و خواندن و نوشتن و حذف، rename و copy و unlink و mkdir و rmdir و scandir و glob را یاد می‌گیرید.",
        ["Introduction to File Handling: مسیر فایل را با بررسی وجود و دسترسی و نوع آن اعتبارسنجی کنید.", "Introduction to File Handling: از مسیرهای کاربر برای دسترسی مستقیم استفاده نکنید و مرزهای دایرکتوری و مجوزها را رعایت نمایید.", "تمرین کاربردی: یک فایل موقت بسازید، اطلاعات آن را بررسی کنید، بنویسید و سپس پاک نمایید."],
        "<?php\n// PHP lesson 841: Introduction to File Handling\n$file = tempnam(sys_get_temp_dir(), 'php-file-');\nfile_put_contents($file, 'PHP');\necho file_get_contents($file);\nunlink($file);",
        "خروجی نمونه:\nPHP\nنکته: نمونهٔ درس «Introduction to File Handling» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای مسیرهای کاربر از basename و realpath استفاده کنید و فایل‌های حساس را خارج از ریشهٔ وب نگه دارید.",
        "php");

    add(842,
        "File System Basics",
        "این درس به موضوع «File System Basics» در بخش کار با فایل‌ها می‌پردازد. سیستم‌فایل و مسیرهای نسبی و مطلق و مجوزها، اطلاعات فایل، وجود و نوع و اندازه و زمان، نام و پوشه و pathinfo و realpath، ساخت و خواندن و نوشتن و حذف، rename و copy و unlink و mkdir و rmdir و scandir و glob را یاد می‌گیرید.",
        ["File System Basics: مسیر فایل را با بررسی وجود و دسترسی و نوع آن اعتبارسنجی کنید.", "File System Basics: از مسیرهای کاربر برای دسترسی مستقیم استفاده نکنید و مرزهای دایرکتوری و مجوزها را رعایت نمایید.", "تمرین کاربردی: یک فایل موقت بسازید، اطلاعات آن را بررسی کنید، بنویسید و سپس پاک نمایید."],
        "<?php\n// PHP lesson 842: File System Basics\necho in_array(DIRECTORY_SEPARATOR, ['/', '\\\\'], true) ? 'Directory separator detected' : 'Unknown separator';",
        "خروجی نمونه:\nDirectory separator detected\nنکته: نمونهٔ درس «File System Basics» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای مسیرهای کاربر از basename و realpath استفاده کنید و فایل‌های حساس را خارج از ریشهٔ وب نگه دارید.",
        "php");

    add(843,
        "File Paths",
        "این درس به موضوع «File Paths» در بخش کار با فایل‌ها می‌پردازد. سیستم‌فایل و مسیرهای نسبی و مطلق و مجوزها، اطلاعات فایل، وجود و نوع و اندازه و زمان، نام و پوشه و pathinfo و realpath، ساخت و خواندن و نوشتن و حذف، rename و copy و unlink و mkdir و rmdir و scandir و glob را یاد می‌گیرید.",
        ["File Paths: مسیر فایل را با بررسی وجود و دسترسی و نوع آن اعتبارسنجی کنید.", "File Paths: از مسیرهای کاربر برای دسترسی مستقیم استفاده نکنید و مرزهای دایرکتوری و مجوزها را رعایت نمایید.", "تمرین کاربردی: یک فایل موقت بسازید، اطلاعات آن را بررسی کنید، بنویسید و سپس پاک نمایید."],
        "<?php\n// PHP lesson 843: File Paths\n$path = '/var/www/html/index.php';\necho dirname($path) . ' / ' . basename($path);",
        "خروجی نمونه:\n/var/www/html / index.php\nنکته: نمونهٔ درس «File Paths» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای مسیرهای کاربر از basename و realpath استفاده کنید و فایل‌های حساس را خارج از ریشهٔ وب نگه دارید.",
        "php");

    add(844,
        "Relative Paths",
        "این درس به موضوع «Relative Paths» در بخش کار با فایل‌ها می‌پردازد. سیستم‌فایل و مسیرهای نسبی و مطلق و مجوزها، اطلاعات فایل، وجود و نوع و اندازه و زمان، نام و پوشه و pathinfo و realpath، ساخت و خواندن و نوشتن و حذف، rename و copy و unlink و mkdir و rmdir و scandir و glob را یاد می‌گیرید.",
        ["Relative Paths: مسیر فایل را با بررسی وجود و دسترسی و نوع آن اعتبارسنجی کنید.", "Relative Paths: از مسیرهای کاربر برای دسترسی مستقیم استفاده نکنید و مرزهای دایرکتوری و مجوزها را رعایت نمایید.", "تمرین کاربردی: یک فایل موقت بسازید، اطلاعات آن را بررسی کنید، بنویسید و سپس پاک نمایید."],
        "<?php\n// PHP lesson 844: Relative Paths\n$path = './data/users.json';\necho str_starts_with($path, '.') ? 'Relative path' : 'Absolute path';",
        "خروجی نمونه:\nRelative path\nنکته: نمونهٔ درس «Relative Paths» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای مسیرهای کاربر از basename و realpath استفاده کنید و فایل‌های حساس را خارج از ریشهٔ وب نگه دارید.",
        "php");

    add(845,
        "Absolute Paths",
        "این درس به موضوع «Absolute Paths» در بخش کار با فایل‌ها می‌پردازد. سیستم‌فایل و مسیرهای نسبی و مطلق و مجوزها، اطلاعات فایل، وجود و نوع و اندازه و زمان، نام و پوشه و pathinfo و realpath، ساخت و خواندن و نوشتن و حذف، rename و copy و unlink و mkdir و rmdir و scandir و glob را یاد می‌گیرید.",
        ["Absolute Paths: مسیر فایل را با بررسی وجود و دسترسی و نوع آن اعتبارسنجی کنید.", "Absolute Paths: از مسیرهای کاربر برای دسترسی مستقیم استفاده نکنید و مرزهای دایرکتوری و مجوزها را رعایت نمایید.", "تمرین کاربردی: یک فایل موقت بسازید، اطلاعات آن را بررسی کنید، بنویسید و سپس پاک نمایید."],
        "<?php\n// PHP lesson 845: Absolute Paths\n$path = '/var/www/html/index.php';\necho str_starts_with($path, '/') ? 'Absolute path' : 'Relative path';",
        "خروجی نمونه:\nAbsolute path\nنکته: نمونهٔ درس «Absolute Paths» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای مسیرهای کاربر از basename و realpath استفاده کنید و فایل‌های حساس را خارج از ریشهٔ وب نگه دارید.",
        "php");

    add(846,
        "File Permissions",
        "این درس به موضوع «File Permissions» در بخش کار با فایل‌ها می‌پردازد. سیستم‌فایل و مسیرهای نسبی و مطلق و مجوزها، اطلاعات فایل، وجود و نوع و اندازه و زمان، نام و پوشه و pathinfo و realpath، ساخت و خواندن و نوشتن و حذف، rename و copy و unlink و mkdir و rmdir و scandir و glob را یاد می‌گیرید.",
        ["File Permissions: مسیر فایل را با بررسی وجود و دسترسی و نوع آن اعتبارسنجی کنید.", "File Permissions: از مسیرهای کاربر برای دسترسی مستقیم استفاده نکنید و مرزهای دایرکتوری و مجوزها را رعایت نمایید.", "تمرین کاربردی: یک فایل موقت بسازید، اطلاعات آن را بررسی کنید، بنویسید و سپس پاک نمایید."],
        "<?php\n// PHP lesson 846: File Permissions\n$file = tempnam(sys_get_temp_dir(), 'php-perm-');\necho (is_readable($file) && is_writable($file)) ? 'Readable and writable' : 'Restricted';\nunlink($file);",
        "خروجی نمونه:\nReadable and writable\nنکته: نمونهٔ درس «File Permissions» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای مسیرهای کاربر از basename و realpath استفاده کنید و فایل‌های حساس را خارج از ریشهٔ وب نگه دارید.",
        "php");

    add(847,
        "File Information",
        "این درس به موضوع «File Information» در بخش کار با فایل‌ها می‌پردازد. سیستم‌فایل و مسیرهای نسبی و مطلق و مجوزها، اطلاعات فایل، وجود و نوع و اندازه و زمان، نام و پوشه و pathinfo و realpath، ساخت و خواندن و نوشتن و حذف، rename و copy و unlink و mkdir و rmdir و scandir و glob را یاد می‌گیرید.",
        ["File Information: مسیر فایل را با بررسی وجود و دسترسی و نوع آن اعتبارسنجی کنید.", "File Information: از مسیرهای کاربر برای دسترسی مستقیم استفاده نکنید و مرزهای دایرکتوری و مجوزها را رعایت نمایید.", "تمرین کاربردی: یک فایل موقت بسازید، اطلاعات آن را بررسی کنید، بنویسید و سپس پاک نمایید."],
        "<?php\n// PHP lesson 847: File Information\n$file = tempnam(sys_get_temp_dir(), 'php-info-');\nfile_put_contents($file, 'PHP');\necho basename($file) !== '' && filesize($file) === 3 ? 'File information available' : 'Missing';\nunlink($file);",
        "خروجی نمونه:\nFile information available\nنکته: نمونهٔ درس «File Information» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای مسیرهای کاربر از basename و realpath استفاده کنید و فایل‌های حساس را خارج از ریشهٔ وب نگه دارید.",
        "php");

    add(848,
        "file_exists()",
        "این درس به موضوع «file_exists()» در بخش کار با فایل‌ها می‌پردازد. سیستم‌فایل و مسیرهای نسبی و مطلق و مجوزها، اطلاعات فایل، وجود و نوع و اندازه و زمان، نام و پوشه و pathinfo و realpath، ساخت و خواندن و نوشتن و حذف، rename و copy و unlink و mkdir و rmdir و scandir و glob را یاد می‌گیرید.",
        ["file_exists(): مسیر فایل را با بررسی وجود و دسترسی و نوع آن اعتبارسنجی کنید.", "file_exists(): از مسیرهای کاربر برای دسترسی مستقیم استفاده نکنید و مرزهای دایرکتوری و مجوزها را رعایت نمایید.", "تمرین کاربردی: یک فایل موقت بسازید، اطلاعات آن را بررسی کنید، بنویسید و سپس پاک نمایید."],
        "<?php\n// PHP lesson 848: file_exists()\n$file = tempnam(sys_get_temp_dir(), 'php-exists-');\nvar_dump(file_exists($file));\nunlink($file);\nvar_dump(file_exists($file));",
        "خروجی نمونه:\nbool(true)\nbool(false)\nنکته: نمونهٔ درس «file_exists()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای مسیرهای کاربر از basename و realpath استفاده کنید و فایل‌های حساس را خارج از ریشهٔ وب نگه دارید.",
        "php");

    add(849,
        "is_file()",
        "این درس به موضوع «is_file()» در بخش کار با فایل‌ها می‌پردازد. سیستم‌فایل و مسیرهای نسبی و مطلق و مجوزها، اطلاعات فایل، وجود و نوع و اندازه و زمان، نام و پوشه و pathinfo و realpath، ساخت و خواندن و نوشتن و حذف، rename و copy و unlink و mkdir و rmdir و scandir و glob را یاد می‌گیرید.",
        ["is_file(): مسیر فایل را با بررسی وجود و دسترسی و نوع آن اعتبارسنجی کنید.", "is_file(): از مسیرهای کاربر برای دسترسی مستقیم استفاده نکنید و مرزهای دایرکتوری و مجوزها را رعایت نمایید.", "تمرین کاربردی: یک فایل موقت بسازید، اطلاعات آن را بررسی کنید، بنویسید و سپس پاک نمایید."],
        "<?php\n// PHP lesson 849: is_file()\n$file = tempnam(sys_get_temp_dir(), 'php-isfile-');\nvar_dump(is_file($file));\nunlink($file);",
        "خروجی نمونه:\nbool(true)\nنکته: نمونهٔ درس «is_file()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای مسیرهای کاربر از basename و realpath استفاده کنید و فایل‌های حساس را خارج از ریشهٔ وب نگه دارید.",
        "php");

    add(850,
        "is_dir()",
        "این درس به موضوع «is_dir()» در بخش کار با فایل‌ها می‌پردازد. سیستم‌فایل و مسیرهای نسبی و مطلق و مجوزها، اطلاعات فایل، وجود و نوع و اندازه و زمان، نام و پوشه و pathinfo و realpath، ساخت و خواندن و نوشتن و حذف، rename و copy و unlink و mkdir و rmdir و scandir و glob را یاد می‌گیرید.",
        ["is_dir(): مسیر فایل را با بررسی وجود و دسترسی و نوع آن اعتبارسنجی کنید.", "is_dir(): از مسیرهای کاربر برای دسترسی مستقیم استفاده نکنید و مرزهای دایرکتوری و مجوزها را رعایت نمایید.", "تمرین کاربردی: یک فایل موقت بسازید، اطلاعات آن را بررسی کنید، بنویسید و سپس پاک نمایید."],
        "<?php\n// PHP lesson 850: is_dir()\nvar_dump(is_dir(sys_get_temp_dir()));",
        "خروجی نمونه:\nbool(true)\nنکته: نمونهٔ درس «is_dir()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای مسیرهای کاربر از basename و realpath استفاده کنید و فایل‌های حساس را خارج از ریشهٔ وب نگه دارید.",
        "php");

    add(851,
        "filesize()",
        "این درس به موضوع «filesize()» در بخش کار با فایل‌ها می‌پردازد. سیستم‌فایل و مسیرهای نسبی و مطلق و مجوزها، اطلاعات فایل، وجود و نوع و اندازه و زمان، نام و پوشه و pathinfo و realpath، ساخت و خواندن و نوشتن و حذف، rename و copy و unlink و mkdir و rmdir و scandir و glob را یاد می‌گیرید.",
        ["filesize(): مسیر فایل را با بررسی وجود و دسترسی و نوع آن اعتبارسنجی کنید.", "filesize(): از مسیرهای کاربر برای دسترسی مستقیم استفاده نکنید و مرزهای دایرکتوری و مجوزها را رعایت نمایید.", "تمرین کاربردی: یک فایل موقت بسازید، اطلاعات آن را بررسی کنید، بنویسید و سپس پاک نمایید."],
        "<?php\n// PHP lesson 851: filesize()\n$file = tempnam(sys_get_temp_dir(), 'php-size-');\nfile_put_contents($file, 'PHP');\necho filesize($file);\nunlink($file);",
        "خروجی نمونه:\n3\nنکته: نمونهٔ درس «filesize()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای مسیرهای کاربر از basename و realpath استفاده کنید و فایل‌های حساس را خارج از ریشهٔ وب نگه دارید.",
        "php");

    add(852,
        "filemtime()",
        "این درس به موضوع «filemtime()» در بخش کار با فایل‌ها می‌پردازد. سیستم‌فایل و مسیرهای نسبی و مطلق و مجوزها، اطلاعات فایل، وجود و نوع و اندازه و زمان، نام و پوشه و pathinfo و realpath، ساخت و خواندن و نوشتن و حذف، rename و copy و unlink و mkdir و rmdir و scandir و glob را یاد می‌گیرید.",
        ["filemtime(): مسیر فایل را با بررسی وجود و دسترسی و نوع آن اعتبارسنجی کنید.", "filemtime(): از مسیرهای کاربر برای دسترسی مستقیم استفاده نکنید و مرزهای دایرکتوری و مجوزها را رعایت نمایید.", "تمرین کاربردی: یک فایل موقت بسازید، اطلاعات آن را بررسی کنید، بنویسید و سپس پاک نمایید."],
        "<?php\n// PHP lesson 852: filemtime()\n$file = tempnam(sys_get_temp_dir(), 'php-mtime-');\ntouch($file, 1735689600);\necho gmdate('Y-m-d', filemtime($file));\nunlink($file);",
        "خروجی نمونه:\n2025-01-01\nنکته: نمونهٔ درس «filemtime()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای مسیرهای کاربر از basename و realpath استفاده کنید و فایل‌های حساس را خارج از ریشهٔ وب نگه دارید.",
        "php");

    add(853,
        "filectime()",
        "این درس به موضوع «filectime()» در بخش کار با فایل‌ها می‌پردازد. سیستم‌فایل و مسیرهای نسبی و مطلق و مجوزها، اطلاعات فایل، وجود و نوع و اندازه و زمان، نام و پوشه و pathinfo و realpath، ساخت و خواندن و نوشتن و حذف، rename و copy و unlink و mkdir و rmdir و scandir و glob را یاد می‌گیرید.",
        ["filectime(): مسیر فایل را با بررسی وجود و دسترسی و نوع آن اعتبارسنجی کنید.", "filectime(): از مسیرهای کاربر برای دسترسی مستقیم استفاده نکنید و مرزهای دایرکتوری و مجوزها را رعایت نمایید.", "تمرین کاربردی: یک فایل موقت بسازید، اطلاعات آن را بررسی کنید، بنویسید و سپس پاک نمایید."],
        "<?php\n// PHP lesson 853: filectime()\n$file = tempnam(sys_get_temp_dir(), 'php-ctime-');\necho is_int(filectime($file)) ? 'ctime available' : 'missing';\nunlink($file);",
        "خروجی نمونه:\nctime available\nنکته: نمونهٔ درس «filectime()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای مسیرهای کاربر از basename و realpath استفاده کنید و فایل‌های حساس را خارج از ریشهٔ وب نگه دارید.",
        "php");

    add(854,
        "fileatime()",
        "این درس به موضوع «fileatime()» در بخش کار با فایل‌ها می‌پردازد. سیستم‌فایل و مسیرهای نسبی و مطلق و مجوزها، اطلاعات فایل، وجود و نوع و اندازه و زمان، نام و پوشه و pathinfo و realpath، ساخت و خواندن و نوشتن و حذف، rename و copy و unlink و mkdir و rmdir و scandir و glob را یاد می‌گیرید.",
        ["fileatime(): مسیر فایل را با بررسی وجود و دسترسی و نوع آن اعتبارسنجی کنید.", "fileatime(): از مسیرهای کاربر برای دسترسی مستقیم استفاده نکنید و مرزهای دایرکتوری و مجوزها را رعایت نمایید.", "تمرین کاربردی: یک فایل موقت بسازید، اطلاعات آن را بررسی کنید، بنویسید و سپس پاک نمایید."],
        "<?php\n// PHP lesson 854: fileatime()\n$file = tempnam(sys_get_temp_dir(), 'php-atime-');\necho is_int(fileatime($file)) ? 'atime available' : 'missing';\nunlink($file);",
        "خروجی نمونه:\natime available\nنکته: نمونهٔ درس «fileatime()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای مسیرهای کاربر از basename و realpath استفاده کنید و فایل‌های حساس را خارج از ریشهٔ وب نگه دارید.",
        "php");

    add(855,
        "basename()",
        "این درس به موضوع «basename()» در بخش کار با فایل‌ها می‌پردازد. سیستم‌فایل و مسیرهای نسبی و مطلق و مجوزها، اطلاعات فایل، وجود و نوع و اندازه و زمان، نام و پوشه و pathinfo و realpath، ساخت و خواندن و نوشتن و حذف، rename و copy و unlink و mkdir و rmdir و scandir و glob را یاد می‌گیرید.",
        ["basename(): مسیر فایل را با بررسی وجود و دسترسی و نوع آن اعتبارسنجی کنید.", "basename(): از مسیرهای کاربر برای دسترسی مستقیم استفاده نکنید و مرزهای دایرکتوری و مجوزها را رعایت نمایید.", "تمرین کاربردی: یک فایل موقت بسازید، اطلاعات آن را بررسی کنید، بنویسید و سپس پاک نمایید."],
        "<?php\n// PHP lesson 855: basename()\necho basename('/var/www/index.php');",
        "خروجی نمونه:\nindex.php\nنکته: نمونهٔ درس «basename()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای مسیرهای کاربر از basename و realpath استفاده کنید و فایل‌های حساس را خارج از ریشهٔ وب نگه دارید.",
        "php");

    add(856,
        "dirname()",
        "این درس به موضوع «dirname()» در بخش کار با فایل‌ها می‌پردازد. سیستم‌فایل و مسیرهای نسبی و مطلق و مجوزها، اطلاعات فایل، وجود و نوع و اندازه و زمان، نام و پوشه و pathinfo و realpath، ساخت و خواندن و نوشتن و حذف، rename و copy و unlink و mkdir و rmdir و scandir و glob را یاد می‌گیرید.",
        ["dirname(): مسیر فایل را با بررسی وجود و دسترسی و نوع آن اعتبارسنجی کنید.", "dirname(): از مسیرهای کاربر برای دسترسی مستقیم استفاده نکنید و مرزهای دایرکتوری و مجوزها را رعایت نمایید.", "تمرین کاربردی: یک فایل موقت بسازید، اطلاعات آن را بررسی کنید، بنویسید و سپس پاک نمایید."],
        "<?php\n// PHP lesson 856: dirname()\necho dirname('/var/www/index.php');",
        "خروجی نمونه:\n/var/www\nنکته: نمونهٔ درس «dirname()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای مسیرهای کاربر از basename و realpath استفاده کنید و فایل‌های حساس را خارج از ریشهٔ وب نگه دارید.",
        "php");

    add(857,
        "pathinfo()",
        "این درس به موضوع «pathinfo()» در بخش کار با فایل‌ها می‌پردازد. سیستم‌فایل و مسیرهای نسبی و مطلق و مجوزها، اطلاعات فایل، وجود و نوع و اندازه و زمان، نام و پوشه و pathinfo و realpath، ساخت و خواندن و نوشتن و حذف، rename و copy و unlink و mkdir و rmdir و scandir و glob را یاد می‌گیرید.",
        ["pathinfo(): مسیر فایل را با بررسی وجود و دسترسی و نوع آن اعتبارسنجی کنید.", "pathinfo(): از مسیرهای کاربر برای دسترسی مستقیم استفاده نکنید و مرزهای دایرکتوری و مجوزها را رعایت نمایید.", "تمرین کاربردی: یک فایل موقت بسازید، اطلاعات آن را بررسی کنید، بنویسید و سپس پاک نمایید."],
        "<?php\n// PHP lesson 857: pathinfo()\n$info = pathinfo('/var/www/index.php');\necho $info['dirname'] . ' | ' . $info['basename'] . ' | ' . $info['extension'] . ' | ' . $info['filename'];",
        "خروجی نمونه:\n/var/www | index.php | php | index\nنکته: نمونهٔ درس «pathinfo()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای مسیرهای کاربر از basename و realpath استفاده کنید و فایل‌های حساس را خارج از ریشهٔ وب نگه دارید.",
        "php");

    add(858,
        "realpath()",
        "این درس به موضوع «realpath()» در بخش کار با فایل‌ها می‌پردازد. سیستم‌فایل و مسیرهای نسبی و مطلق و مجوزها، اطلاعات فایل، وجود و نوع و اندازه و زمان، نام و پوشه و pathinfo و realpath، ساخت و خواندن و نوشتن و حذف، rename و copy و unlink و mkdir و rmdir و scandir و glob را یاد می‌گیرید.",
        ["realpath(): مسیر فایل را با بررسی وجود و دسترسی و نوع آن اعتبارسنجی کنید.", "realpath(): از مسیرهای کاربر برای دسترسی مستقیم استفاده نکنید و مرزهای دایرکتوری و مجوزها را رعایت نمایید.", "تمرین کاربردی: یک فایل موقت بسازید، اطلاعات آن را بررسی کنید، بنویسید و سپس پاک نمایید."],
        "<?php\n// PHP lesson 858: realpath()\n$file = tempnam(sys_get_temp_dir(), 'php-real-');\n$real = realpath($file);\necho $real !== false && is_file($real) ? 'Real path resolved' : 'Resolution failed';\nunlink($file);",
        "خروجی نمونه:\nReal path resolved\nنکته: نمونهٔ درس «realpath()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای مسیرهای کاربر از basename و realpath استفاده کنید و فایل‌های حساس را خارج از ریشهٔ وب نگه دارید.",
        "php");

    add(859,
        "Creating Files",
        "این درس به موضوع «Creating Files» در بخش کار با فایل‌ها می‌پردازد. سیستم‌فایل و مسیرهای نسبی و مطلق و مجوزها، اطلاعات فایل، وجود و نوع و اندازه و زمان، نام و پوشه و pathinfo و realpath، ساخت و خواندن و نوشتن و حذف، rename و copy و unlink و mkdir و rmdir و scandir و glob را یاد می‌گیرید.",
        ["Creating Files: مسیر فایل را با بررسی وجود و دسترسی و نوع آن اعتبارسنجی کنید.", "Creating Files: از مسیرهای کاربر برای دسترسی مستقیم استفاده نکنید و مرزهای دایرکتوری و مجوزها را رعایت نمایید.", "تمرین کاربردی: یک فایل موقت بسازید، اطلاعات آن را بررسی کنید، بنویسید و سپس پاک نمایید."],
        "<?php\n// PHP lesson 859: Creating Files\n$file = tempnam(sys_get_temp_dir(), 'php-create-');\n$written = file_put_contents($file, 'Hello');\necho $written . ' bytes created';\nunlink($file);",
        "خروجی نمونه:\n5 bytes created\nنکته: نمونهٔ درس «Creating Files» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای مسیرهای کاربر از basename و realpath استفاده کنید و فایل‌های حساس را خارج از ریشهٔ وب نگه دارید.",
        "php");

    add(860,
        "Reading Files",
        "این درس به موضوع «Reading Files» در بخش کار با فایل‌ها می‌پردازد. سیستم‌فایل و مسیرهای نسبی و مطلق و مجوزها، اطلاعات فایل، وجود و نوع و اندازه و زمان، نام و پوشه و pathinfo و realpath، ساخت و خواندن و نوشتن و حذف، rename و copy و unlink و mkdir و rmdir و scandir و glob را یاد می‌گیرید.",
        ["Reading Files: مسیر فایل را با بررسی وجود و دسترسی و نوع آن اعتبارسنجی کنید.", "Reading Files: از مسیرهای کاربر برای دسترسی مستقیم استفاده نکنید و مرزهای دایرکتوری و مجوزها را رعایت نمایید.", "تمرین کاربردی: یک فایل موقت بسازید، اطلاعات آن را بررسی کنید، بنویسید و سپس پاک نمایید."],
        "<?php\n// PHP lesson 860: Reading Files\n$file = tempnam(sys_get_temp_dir(), 'php-read-');\nfile_put_contents($file, 'PHP file contents');\necho file_get_contents($file);\nunlink($file);",
        "خروجی نمونه:\nPHP file contents\nنکته: نمونهٔ درس «Reading Files» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای مسیرهای کاربر از basename و realpath استفاده کنید و فایل‌های حساس را خارج از ریشهٔ وب نگه دارید.",
        "php");

    add(861,
        "Writing Files",
        "این درس به موضوع «Writing Files» در بخش کار با فایل‌ها می‌پردازد. سیستم‌فایل و مسیرهای نسبی و مطلق و مجوزها، اطلاعات فایل، وجود و نوع و اندازه و زمان، نام و پوشه و pathinfo و realpath، ساخت و خواندن و نوشتن و حذف، rename و copy و unlink و mkdir و rmdir و scandir و glob را یاد می‌گیرید.",
        ["Writing Files: مسیر فایل را با بررسی وجود و دسترسی و نوع آن اعتبارسنجی کنید.", "Writing Files: از مسیرهای کاربر برای دسترسی مستقیم استفاده نکنید و مرزهای دایرکتوری و مجوزها را رعایت نمایید.", "تمرین کاربردی: یک فایل موقت بسازید، اطلاعات آن را بررسی کنید، بنویسید و سپس پاک نمایید."],
        "<?php\n// PHP lesson 861: Writing Files\n$file = tempnam(sys_get_temp_dir(), 'php-write-');\nfile_put_contents($file, 'Written data');\necho file_get_contents($file);\nunlink($file);",
        "خروجی نمونه:\nWritten data\nنکته: نمونهٔ درس «Writing Files» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای مسیرهای کاربر از basename و realpath استفاده کنید و فایل‌های حساس را خارج از ریشهٔ وب نگه دارید.",
        "php");

    add(862,
        "Appending to Files",
        "این درس به موضوع «Appending to Files» در بخش کار با فایل‌ها می‌پردازد. سیستم‌فایل و مسیرهای نسبی و مطلق و مجوزها، اطلاعات فایل، وجود و نوع و اندازه و زمان، نام و پوشه و pathinfo و realpath، ساخت و خواندن و نوشتن و حذف، rename و copy و unlink و mkdir و rmdir و scandir و glob را یاد می‌گیرید.",
        ["Appending to Files: مسیر فایل را با بررسی وجود و دسترسی و نوع آن اعتبارسنجی کنید.", "Appending to Files: از مسیرهای کاربر برای دسترسی مستقیم استفاده نکنید و مرزهای دایرکتوری و مجوزها را رعایت نمایید.", "تمرین کاربردی: یک فایل موقت بسازید، اطلاعات آن را بررسی کنید، بنویسید و سپس پاک نمایید."],
        "<?php\n// PHP lesson 862: Appending to Files\n$file = tempnam(sys_get_temp_dir(), 'php-append-');\nfile_put_contents($file, 'PHP' . PHP_EOL);\nfile_put_contents($file, 'SQL' . PHP_EOL, FILE_APPEND);\necho trim(file_get_contents($file));\nunlink($file);",
        "خروجی نمونه:\nPHP\nSQL\nنکته: نمونهٔ درس «Appending to Files» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای مسیرهای کاربر از basename و realpath استفاده کنید و فایل‌های حساس را خارج از ریشهٔ وب نگه دارید.",
        "php");

    add(863,
        "Deleting Files",
        "این درس به موضوع «Deleting Files» در بخش کار با فایل‌ها می‌پردازد. سیستم‌فایل و مسیرهای نسبی و مطلق و مجوزها، اطلاعات فایل، وجود و نوع و اندازه و زمان، نام و پوشه و pathinfo و realpath، ساخت و خواندن و نوشتن و حذف، rename و copy و unlink و mkdir و rmdir و scandir و glob را یاد می‌گیرید.",
        ["Deleting Files: مسیر فایل را با بررسی وجود و دسترسی و نوع آن اعتبارسنجی کنید.", "Deleting Files: از مسیرهای کاربر برای دسترسی مستقیم استفاده نکنید و مرزهای دایرکتوری و مجوزها را رعایت نمایید.", "تمرین کاربردی: یک فایل موقت بسازید، اطلاعات آن را بررسی کنید، بنویسید و سپس پاک نمایید."],
        "<?php\n// PHP lesson 863: Deleting Files\n$file = tempnam(sys_get_temp_dir(), 'php-delete-');\nunlink($file);\necho !file_exists($file) ? 'File deleted' : 'File still exists';",
        "خروجی نمونه:\nFile deleted\nنکته: نمونهٔ درس «Deleting Files» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای مسیرهای کاربر از basename و realpath استفاده کنید و فایل‌های حساس را خارج از ریشهٔ وب نگه دارید.",
        "php");

    add(864,
        "rename()",
        "این درس به موضوع «rename()» در بخش کار با فایل‌ها می‌پردازد. سیستم‌فایل و مسیرهای نسبی و مطلق و مجوزها، اطلاعات فایل، وجود و نوع و اندازه و زمان، نام و پوشه و pathinfo و realpath، ساخت و خواندن و نوشتن و حذف، rename و copy و unlink و mkdir و rmdir و scandir و glob را یاد می‌گیرید.",
        ["rename(): مسیر فایل را با بررسی وجود و دسترسی و نوع آن اعتبارسنجی کنید.", "rename(): از مسیرهای کاربر برای دسترسی مستقیم استفاده نکنید و مرزهای دایرکتوری و مجوزها را رعایت نمایید.", "تمرین کاربردی: یک فایل موقت بسازید، اطلاعات آن را بررسی کنید، بنویسید و سپس پاک نمایید."],
        "<?php\n// PHP lesson 864: rename()\n$dir = sys_get_temp_dir();\n$old = tempnam($dir, 'php-old-');\n$new = $old . '.moved';\nrename($old, $new);\necho file_exists($new) ? 'File renamed' : 'Rename failed';\nunlink($new);",
        "خروجی نمونه:\nFile renamed\nنکته: نمونهٔ درس «rename()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای مسیرهای کاربر از basename و realpath استفاده کنید و فایل‌های حساس را خارج از ریشهٔ وب نگه دارید.",
        "php");

    add(865,
        "copy()",
        "این درس به موضوع «copy()» در بخش کار با فایل‌ها می‌پردازد. سیستم‌فایل و مسیرهای نسبی و مطلق و مجوزها، اطلاعات فایل، وجود و نوع و اندازه و زمان، نام و پوشه و pathinfo و realpath، ساخت و خواندن و نوشتن و حذف، rename و copy و unlink و mkdir و rmdir و scandir و glob را یاد می‌گیرید.",
        ["copy(): مسیر فایل را با بررسی وجود و دسترسی و نوع آن اعتبارسنجی کنید.", "copy(): از مسیرهای کاربر برای دسترسی مستقیم استفاده نکنید و مرزهای دایرکتوری و مجوزها را رعایت نمایید.", "تمرین کاربردی: یک فایل موقت بسازید، اطلاعات آن را بررسی کنید، بنویسید و سپس پاک نمایید."],
        "<?php\n// PHP lesson 865: copy()\n$source = tempnam(sys_get_temp_dir(), 'php-src-');\nfile_put_contents($source, 'Copy me');\n$target = $source . '.copy';\ncopy($source, $target);\necho file_get_contents($target);\nunlink($source);\nunlink($target);",
        "خروجی نمونه:\nCopy me\nنکته: نمونهٔ درس «copy()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای مسیرهای کاربر از basename و realpath استفاده کنید و فایل‌های حساس را خارج از ریشهٔ وب نگه دارید.",
        "php");

    add(866,
        "unlink()",
        "این درس به موضوع «unlink()» در بخش کار با فایل‌ها می‌پردازد. سیستم‌فایل و مسیرهای نسبی و مطلق و مجوزها، اطلاعات فایل، وجود و نوع و اندازه و زمان، نام و پوشه و pathinfo و realpath، ساخت و خواندن و نوشتن و حذف، rename و copy و unlink و mkdir و rmdir و scandir و glob را یاد می‌گیرید.",
        ["unlink(): مسیر فایل را با بررسی وجود و دسترسی و نوع آن اعتبارسنجی کنید.", "unlink(): از مسیرهای کاربر برای دسترسی مستقیم استفاده نکنید و مرزهای دایرکتوری و مجوزها را رعایت نمایید.", "تمرین کاربردی: یک فایل موقت بسازید، اطلاعات آن را بررسی کنید، بنویسید و سپس پاک نمایید."],
        "<?php\n// PHP lesson 866: unlink()\n$file = tempnam(sys_get_temp_dir(), 'php-unlink-');\nunlink($file);\necho !file_exists($file) ? 'unlinked' : 'still exists';",
        "خروجی نمونه:\nunlinked\nنکته: نمونهٔ درس «unlink()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای مسیرهای کاربر از basename و realpath استفاده کنید و فایل‌های حساس را خارج از ریشهٔ وب نگه دارید.",
        "php");

    add(867,
        "mkdir()",
        "این درس به موضوع «mkdir()» در بخش کار با فایل‌ها می‌پردازد. سیستم‌فایل و مسیرهای نسبی و مطلق و مجوزها، اطلاعات فایل، وجود و نوع و اندازه و زمان، نام و پوشه و pathinfo و realpath، ساخت و خواندن و نوشتن و حذف، rename و copy و unlink و mkdir و rmdir و scandir و glob را یاد می‌گیرید.",
        ["mkdir(): مسیر فایل را با بررسی وجود و دسترسی و نوع آن اعتبارسنجی کنید.", "mkdir(): از مسیرهای کاربر برای دسترسی مستقیم استفاده نکنید و مرزهای دایرکتوری و مجوزها را رعایت نمایید.", "تمرین کاربردی: یک فایل موقت بسازید، اطلاعات آن را بررسی کنید، بنویسید و سپس پاک نمایید."],
        "<?php\n// PHP lesson 867: mkdir()\n$dir = sys_get_temp_dir() . DIRECTORY_SEPARATOR . 'php-mkdir-' . uniqid();\nmkdir($dir);\necho is_dir($dir) ? 'Directory created' : 'Failed';\nrmdir($dir);",
        "خروجی نمونه:\nDirectory created\nنکته: نمونهٔ درس «mkdir()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای مسیرهای کاربر از basename و realpath استفاده کنید و فایل‌های حساس را خارج از ریشهٔ وب نگه دارید.",
        "php");

    add(868,
        "rmdir()",
        "این درس به موضوع «rmdir()» در بخش کار با فایل‌ها می‌پردازد. سیستم‌فایل و مسیرهای نسبی و مطلق و مجوزها، اطلاعات فایل، وجود و نوع و اندازه و زمان، نام و پوشه و pathinfo و realpath، ساخت و خواندن و نوشتن و حذف، rename و copy و unlink و mkdir و rmdir و scandir و glob را یاد می‌گیرید.",
        ["rmdir(): مسیر فایل را با بررسی وجود و دسترسی و نوع آن اعتبارسنجی کنید.", "rmdir(): از مسیرهای کاربر برای دسترسی مستقیم استفاده نکنید و مرزهای دایرکتوری و مجوزها را رعایت نمایید.", "تمرین کاربردی: یک فایل موقت بسازید، اطلاعات آن را بررسی کنید، بنویسید و سپس پاک نمایید."],
        "<?php\n// PHP lesson 868: rmdir()\n$dir = sys_get_temp_dir() . DIRECTORY_SEPARATOR . 'php-rmdir-' . uniqid();\nmkdir($dir);\nrmdir($dir);\necho !is_dir($dir) ? 'Directory removed' : 'Still exists';",
        "خروجی نمونه:\nDirectory removed\nنکته: نمونهٔ درس «rmdir()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای مسیرهای کاربر از basename و realpath استفاده کنید و فایل‌های حساس را خارج از ریشهٔ وب نگه دارید.",
        "php");

    add(869,
        "scandir()",
        "این درس به موضوع «scandir()» در بخش کار با فایل‌ها می‌پردازد. سیستم‌فایل و مسیرهای نسبی و مطلق و مجوزها، اطلاعات فایل، وجود و نوع و اندازه و زمان، نام و پوشه و pathinfo و realpath، ساخت و خواندن و نوشتن و حذف، rename و copy و unlink و mkdir و rmdir و scandir و glob را یاد می‌گیرید.",
        ["scandir(): مسیر فایل را با بررسی وجود و دسترسی و نوع آن اعتبارسنجی کنید.", "scandir(): از مسیرهای کاربر برای دسترسی مستقیم استفاده نکنید و مرزهای دایرکتوری و مجوزها را رعایت نمایید.", "تمرین کاربردی: یک فایل موقت بسازید، اطلاعات آن را بررسی کنید، بنویسید و سپس پاک نمایید."],
        "<?php\n// PHP lesson 869: scandir()\n$dir = sys_get_temp_dir() . DIRECTORY_SEPARATOR . 'php-scan-' . uniqid();\nmkdir($dir);\nfile_put_contents($dir . '/a.txt', 'a');\nfile_put_contents($dir . '/b.txt', 'b');\n$entries = array_values(array_diff(scandir($dir), ['.', '..']));\necho implode(', ', $entries);\nunlink($dir . '/a.txt');\nunlink($dir . '/b.txt');\nrmdir($dir);",
        "خروجی نمونه:\na.txt, b.txt\nنکته: نمونهٔ درس «scandir()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای مسیرهای کاربر از basename و realpath استفاده کنید و فایل‌های حساس را خارج از ریشهٔ وب نگه دارید.",
        "php");

    add(870,
        "glob()",
        "این درس به موضوع «glob()» در بخش کار با فایل‌ها می‌پردازد. سیستم‌فایل و مسیرهای نسبی و مطلق و مجوزها، اطلاعات فایل، وجود و نوع و اندازه و زمان، نام و پوشه و pathinfo و realpath، ساخت و خواندن و نوشتن و حذف، rename و copy و unlink و mkdir و rmdir و scandir و glob را یاد می‌گیرید.",
        ["glob(): مسیر فایل را با بررسی وجود و دسترسی و نوع آن اعتبارسنجی کنید.", "glob(): از مسیرهای کاربر برای دسترسی مستقیم استفاده نکنید و مرزهای دایرکتوری و مجوزها را رعایت نمایید.", "تمرین کاربردی: یک فایل موقت بسازید، اطلاعات آن را بررسی کنید، بنویسید و سپس پاک نمایید."],
        "<?php\n// PHP lesson 870: glob()\n$dir = sys_get_temp_dir() . DIRECTORY_SEPARATOR . 'php-glob-' . uniqid();\nmkdir($dir);\nfile_put_contents($dir . '/a.txt', 'a');\nfile_put_contents($dir . '/b.txt', 'b');\nfile_put_contents($dir . '/c.md', 'c');\n$names = array_map('basename', glob($dir . '/*.txt'));\nsort($names);\necho implode(', ', $names);\nunlink($dir . '/a.txt');\nunlink($dir . '/b.txt');\nunlink($dir . '/c.md');\nrmdir($dir);",
        "خروجی نمونه:\na.txt, b.txt\nنکته: نمونهٔ درس «glob()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای مسیرهای کاربر از basename و realpath استفاده کنید و فایل‌های حساس را خارج از ریشهٔ وب نگه دارید.",
        "php");

})();
