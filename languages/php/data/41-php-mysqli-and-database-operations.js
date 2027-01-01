(function () {
    const add = phpGroup("41. PHP MySQLi and Database Operations");

    add(971,
        "Introduction to MySQLi",
        "این درس به موضوع «Introduction to MySQLi» در بخش MySQLi و عملیات پایگاه‌داده می‌پردازد. MySQLi و رابط procedural و شیءگرا، اتصال و خطای اتصال، query و prepare و bind_param و execute و get_result، واکشی assoc و array و object، تعداد ردیف و affected و insert_id و escape و prepared statements و تراکنش‌ها را یاد می‌گیرید.",
        ["Introduction to MySQLi: رابط procedural یا OO را یکدست انتخاب کنید و اتصال را مدیریت نمایید.", "Introduction to MySQLi: برای ورودی‌ها از prepared statement استفاده کنید و از mysqli_real_escape_string فقط در جایگاه محدود و آگاهانه بهره ببرید.", "تمرین کاربردی: یک درج و انتخاب را با prepared statement در MySQLi پیاده‌سازی کنید و خطاها را بررسی نمایید."],
        "<?php\n// PHP lesson 971: Introduction to MySQLi\necho extension_loaded('mysqli') ? 'MySQLi extension available' : 'MySQLi missing';",
        "خروجی نمونه:\nMySQLi extension available\nنکته: نمونهٔ درس «Introduction to MySQLi» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اتصال را با try/catch و تنظیم گزارش خطا مدیریت کنید و در پایان منابع statement و connection را آزاد نمایید.",
        "php");

    add(972,
        "MySQLi Procedural Interface",
        "این درس به موضوع «MySQLi Procedural Interface» در بخش MySQLi و عملیات پایگاه‌داده می‌پردازد. MySQLi و رابط procedural و شیءگرا، اتصال و خطای اتصال، query و prepare و bind_param و execute و get_result، واکشی assoc و array و object، تعداد ردیف و affected و insert_id و escape و prepared statements و تراکنش‌ها را یاد می‌گیرید.",
        ["MySQLi Procedural Interface: رابط procedural یا OO را یکدست انتخاب کنید و اتصال را مدیریت نمایید.", "MySQLi Procedural Interface: برای ورودی‌ها از prepared statement استفاده کنید و از mysqli_real_escape_string فقط در جایگاه محدود و آگاهانه بهره ببرید.", "تمرین کاربردی: یک درج و انتخاب را با prepared statement در MySQLi پیاده‌سازی کنید و خطاها را بررسی نمایید."],
        "<?php\n// PHP lesson 972: MySQLi Procedural Interface\n$link = mysqli_connect('localhost', 'user', 'pass', 'app');\nif ($link) { echo 'Procedural connection established'; }",
        "خروجی نمونه:\nProcedural connection established\nنکته: نمونهٔ درس «MySQLi Procedural Interface» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اتصال را با try/catch و تنظیم گزارش خطا مدیریت کنید و در پایان منابع statement و connection را آزاد نمایید.",
        "php");

    add(973,
        "MySQLi Object-Oriented Interface",
        "این درس به موضوع «MySQLi Object-Oriented Interface» در بخش MySQLi و عملیات پایگاه‌داده می‌پردازد. MySQLi و رابط procedural و شیءگرا، اتصال و خطای اتصال، query و prepare و bind_param و execute و get_result، واکشی assoc و array و object، تعداد ردیف و affected و insert_id و escape و prepared statements و تراکنش‌ها را یاد می‌گیرید.",
        ["MySQLi Object-Oriented Interface: رابط procedural یا OO را یکدست انتخاب کنید و اتصال را مدیریت نمایید.", "MySQLi Object-Oriented Interface: برای ورودی‌ها از prepared statement استفاده کنید و از mysqli_real_escape_string فقط در جایگاه محدود و آگاهانه بهره ببرید.", "تمرین کاربردی: یک درج و انتخاب را با prepared statement در MySQLi پیاده‌سازی کنید و خطاها را بررسی نمایید."],
        "<?php\n// PHP lesson 973: MySQLi Object-Oriented Interface\n$mysqli = new mysqli('localhost', 'user', 'pass', 'app');\necho $mysqli->host_info;",
        "خروجی نمونه:\nlocalhost via TCP/IP\nنکته: نمونهٔ درس «MySQLi Object-Oriented Interface» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اتصال را با try/catch و تنظیم گزارش خطا مدیریت کنید و در پایان منابع statement و connection را آزاد نمایید.",
        "php");

    add(974,
        "mysqli_connect()",
        "این درس به موضوع «mysqli_connect()» در بخش MySQLi و عملیات پایگاه‌داده می‌پردازد. MySQLi و رابط procedural و شیءگرا، اتصال و خطای اتصال، query و prepare و bind_param و execute و get_result، واکشی assoc و array و object، تعداد ردیف و affected و insert_id و escape و prepared statements و تراکنش‌ها را یاد می‌گیرید.",
        ["mysqli_connect(): رابط procedural یا OO را یکدست انتخاب کنید و اتصال را مدیریت نمایید.", "mysqli_connect(): برای ورودی‌ها از prepared statement استفاده کنید و از mysqli_real_escape_string فقط در جایگاه محدود و آگاهانه بهره ببرید.", "تمرین کاربردی: یک درج و انتخاب را با prepared statement در MySQLi پیاده‌سازی کنید و خطاها را بررسی نمایید."],
        "<?php\n// PHP lesson 974: mysqli_connect()\n$link = mysqli_connect('localhost', 'user', 'pass', 'app', 3306);\necho $link instanceof mysqli ? 'Connected' : mysqli_connect_error();",
        "خروجی نمونه:\nConnected\nنکته: نمونهٔ درس «mysqli_connect()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اتصال را با try/catch و تنظیم گزارش خطا مدیریت کنید و در پایان منابع statement و connection را آزاد نمایید.",
        "php");

    add(975,
        "mysqli_connect_error()",
        "این درس به موضوع «mysqli_connect_error()» در بخش MySQLi و عملیات پایگاه‌داده می‌پردازد. MySQLi و رابط procedural و شیءگرا، اتصال و خطای اتصال، query و prepare و bind_param و execute و get_result، واکشی assoc و array و object، تعداد ردیف و affected و insert_id و escape و prepared statements و تراکنش‌ها را یاد می‌گیرید.",
        ["mysqli_connect_error(): رابط procedural یا OO را یکدست انتخاب کنید و اتصال را مدیریت نمایید.", "mysqli_connect_error(): برای ورودی‌ها از prepared statement استفاده کنید و از mysqli_real_escape_string فقط در جایگاه محدود و آگاهانه بهره ببرید.", "تمرین کاربردی: یک درج و انتخاب را با prepared statement در MySQLi پیاده‌سازی کنید و خطاها را بررسی نمایید."],
        "<?php\n// PHP lesson 975: mysqli_connect_error()\n$link = @mysqli_connect('localhost', 'bad', 'bad', 'missing');\necho 'Error: ' . mysqli_connect_error();",
        "خروجی نمونه:\nError: Connection refused\nنکته: نمونهٔ درس «mysqli_connect_error()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اتصال را با try/catch و تنظیم گزارش خطا مدیریت کنید و در پایان منابع statement و connection را آزاد نمایید.",
        "php");

    add(976,
        "mysqli_query()",
        "این درس به موضوع «mysqli_query()» در بخش MySQLi و عملیات پایگاه‌داده می‌پردازد. MySQLi و رابط procedural و شیءگرا، اتصال و خطای اتصال، query و prepare و bind_param و execute و get_result، واکشی assoc و array و object، تعداد ردیف و affected و insert_id و escape و prepared statements و تراکنش‌ها را یاد می‌گیرید.",
        ["mysqli_query(): رابط procedural یا OO را یکدست انتخاب کنید و اتصال را مدیریت نمایید.", "mysqli_query(): برای ورودی‌ها از prepared statement استفاده کنید و از mysqli_real_escape_string فقط در جایگاه محدود و آگاهانه بهره ببرید.", "تمرین کاربردی: یک درج و انتخاب را با prepared statement در MySQLi پیاده‌سازی کنید و خطاها را بررسی نمایید."],
        "<?php\n// PHP lesson 976: mysqli_query()\n$link = mysqli_connect('localhost', 'user', 'pass', 'app');\n$result = mysqli_query($link, 'SELECT name FROM users');\necho $result ? 'Query executed' : mysqli_error($link);",
        "خروجی نمونه:\nQuery executed\nنکته: نمونهٔ درس «mysqli_query()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اتصال را با try/catch و تنظیم گزارش خطا مدیریت کنید و در پایان منابع statement و connection را آزاد نمایید.",
        "php");

    add(977,
        "mysqli_prepare()",
        "این درس به موضوع «mysqli_prepare()» در بخش MySQLi و عملیات پایگاه‌داده می‌پردازد. MySQLi و رابط procedural و شیءگرا، اتصال و خطای اتصال، query و prepare و bind_param و execute و get_result، واکشی assoc و array و object، تعداد ردیف و affected و insert_id و escape و prepared statements و تراکنش‌ها را یاد می‌گیرید.",
        ["mysqli_prepare(): رابط procedural یا OO را یکدست انتخاب کنید و اتصال را مدیریت نمایید.", "mysqli_prepare(): برای ورودی‌ها از prepared statement استفاده کنید و از mysqli_real_escape_string فقط در جایگاه محدود و آگاهانه بهره ببرید.", "تمرین کاربردی: یک درج و انتخاب را با prepared statement در MySQLi پیاده‌سازی کنید و خطاها را بررسی نمایید."],
        "<?php\n// PHP lesson 977: mysqli_prepare()\n$link = mysqli_connect('localhost', 'user', 'pass', 'app');\n$stmt = mysqli_prepare($link, 'SELECT name FROM users WHERE id = ?');\necho $stmt ? 'Statement prepared' : mysqli_error($link);",
        "خروجی نمونه:\nStatement prepared\nنکته: نمونهٔ درس «mysqli_prepare()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اتصال را با try/catch و تنظیم گزارش خطا مدیریت کنید و در پایان منابع statement و connection را آزاد نمایید.",
        "php");

    add(978,
        "mysqli_stmt_bind_param()",
        "این درس به موضوع «mysqli_stmt_bind_param()» در بخش MySQLi و عملیات پایگاه‌داده می‌پردازد. MySQLi و رابط procedural و شیءگرا، اتصال و خطای اتصال، query و prepare و bind_param و execute و get_result، واکشی assoc و array و object، تعداد ردیف و affected و insert_id و escape و prepared statements و تراکنش‌ها را یاد می‌گیرید.",
        ["mysqli_stmt_bind_param(): رابط procedural یا OO را یکدست انتخاب کنید و اتصال را مدیریت نمایید.", "mysqli_stmt_bind_param(): برای ورودی‌ها از prepared statement استفاده کنید و از mysqli_real_escape_string فقط در جایگاه محدود و آگاهانه بهره ببرید.", "تمرین کاربردی: یک درج و انتخاب را با prepared statement در MySQLi پیاده‌سازی کنید و خطاها را بررسی نمایید."],
        "<?php\n// PHP lesson 978: mysqli_stmt_bind_param()\n$link = mysqli_connect('localhost', 'user', 'pass', 'app');\n$stmt = mysqli_prepare($link, 'SELECT name FROM users WHERE id = ?');\n$id = 5;\nmysqli_stmt_bind_param($stmt, 'i', $id);\necho 'Parameter bound as integer';",
        "خروجی نمونه:\nParameter bound as integer\nنکته: نمونهٔ درس «mysqli_stmt_bind_param()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اتصال را با try/catch و تنظیم گزارش خطا مدیریت کنید و در پایان منابع statement و connection را آزاد نمایید.",
        "php");

    add(979,
        "mysqli_stmt_execute()",
        "این درس به موضوع «mysqli_stmt_execute()» در بخش MySQLi و عملیات پایگاه‌داده می‌پردازد. MySQLi و رابط procedural و شیءگرا، اتصال و خطای اتصال، query و prepare و bind_param و execute و get_result، واکشی assoc و array و object، تعداد ردیف و affected و insert_id و escape و prepared statements و تراکنش‌ها را یاد می‌گیرید.",
        ["mysqli_stmt_execute(): رابط procedural یا OO را یکدست انتخاب کنید و اتصال را مدیریت نمایید.", "mysqli_stmt_execute(): برای ورودی‌ها از prepared statement استفاده کنید و از mysqli_real_escape_string فقط در جایگاه محدود و آگاهانه بهره ببرید.", "تمرین کاربردی: یک درج و انتخاب را با prepared statement در MySQLi پیاده‌سازی کنید و خطاها را بررسی نمایید."],
        "<?php\n// PHP lesson 979: mysqli_stmt_execute()\n$link = mysqli_connect('localhost', 'user', 'pass', 'app');\n$stmt = mysqli_prepare($link, 'SELECT name FROM users');\necho mysqli_stmt_execute($stmt) ? 'Statement executed' : 'Execution failed';",
        "خروجی نمونه:\nStatement executed\nنکته: نمونهٔ درس «mysqli_stmt_execute()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اتصال را با try/catch و تنظیم گزارش خطا مدیریت کنید و در پایان منابع statement و connection را آزاد نمایید.",
        "php");

    add(980,
        "mysqli_stmt_get_result()",
        "این درس به موضوع «mysqli_stmt_get_result()» در بخش MySQLi و عملیات پایگاه‌داده می‌پردازد. MySQLi و رابط procedural و شیءگرا، اتصال و خطای اتصال، query و prepare و bind_param و execute و get_result، واکشی assoc و array و object، تعداد ردیف و affected و insert_id و escape و prepared statements و تراکنش‌ها را یاد می‌گیرید.",
        ["mysqli_stmt_get_result(): رابط procedural یا OO را یکدست انتخاب کنید و اتصال را مدیریت نمایید.", "mysqli_stmt_get_result(): برای ورودی‌ها از prepared statement استفاده کنید و از mysqli_real_escape_string فقط در جایگاه محدود و آگاهانه بهره ببرید.", "تمرین کاربردی: یک درج و انتخاب را با prepared statement در MySQLi پیاده‌سازی کنید و خطاها را بررسی نمایید."],
        "<?php\n// PHP lesson 980: mysqli_stmt_get_result()\n$link = mysqli_connect('localhost', 'user', 'pass', 'app');\n$stmt = mysqli_prepare($link, 'SELECT name FROM users');\nmysqli_stmt_execute($stmt);\n$result = mysqli_stmt_get_result($stmt);\necho $result ? 'Result set fetched' : 'No result';",
        "خروجی نمونه:\nResult set fetched\nنکته: نمونهٔ درس «mysqli_stmt_get_result()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اتصال را با try/catch و تنظیم گزارش خطا مدیریت کنید و در پایان منابع statement و connection را آزاد نمایید.",
        "php");

    add(981,
        "mysqli_fetch_assoc()",
        "این درس به موضوع «mysqli_fetch_assoc()» در بخش MySQLi و عملیات پایگاه‌داده می‌پردازد. MySQLi و رابط procedural و شیءگرا، اتصال و خطای اتصال، query و prepare و bind_param و execute و get_result، واکشی assoc و array و object، تعداد ردیف و affected و insert_id و escape و prepared statements و تراکنش‌ها را یاد می‌گیرید.",
        ["mysqli_fetch_assoc(): رابط procedural یا OO را یکدست انتخاب کنید و اتصال را مدیریت نمایید.", "mysqli_fetch_assoc(): برای ورودی‌ها از prepared statement استفاده کنید و از mysqli_real_escape_string فقط در جایگاه محدود و آگاهانه بهره ببرید.", "تمرین کاربردی: یک درج و انتخاب را با prepared statement در MySQLi پیاده‌سازی کنید و خطاها را بررسی نمایید."],
        "<?php\n// PHP lesson 981: mysqli_fetch_assoc()\n$link = mysqli_connect('localhost', 'user', 'pass', 'app');\n$result = mysqli_query($link, 'SELECT name, age FROM users LIMIT 1');\n$row = mysqli_fetch_assoc($result);\necho $row['name'] . ' / ' . $row['age'];",
        "خروجی نمونه:\nSara / 25\nنکته: نمونهٔ درس «mysqli_fetch_assoc()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اتصال را با try/catch و تنظیم گزارش خطا مدیریت کنید و در پایان منابع statement و connection را آزاد نمایید.",
        "php");

    add(982,
        "mysqli_fetch_array()",
        "این درس به موضوع «mysqli_fetch_array()» در بخش MySQLi و عملیات پایگاه‌داده می‌پردازد. MySQLi و رابط procedural و شیءگرا، اتصال و خطای اتصال، query و prepare و bind_param و execute و get_result، واکشی assoc و array و object، تعداد ردیف و affected و insert_id و escape و prepared statements و تراکنش‌ها را یاد می‌گیرید.",
        ["mysqli_fetch_array(): رابط procedural یا OO را یکدست انتخاب کنید و اتصال را مدیریت نمایید.", "mysqli_fetch_array(): برای ورودی‌ها از prepared statement استفاده کنید و از mysqli_real_escape_string فقط در جایگاه محدود و آگاهانه بهره ببرید.", "تمرین کاربردی: یک درج و انتخاب را با prepared statement در MySQLi پیاده‌سازی کنید و خطاها را بررسی نمایید."],
        "<?php\n// PHP lesson 982: mysqli_fetch_array()\n$link = mysqli_connect('localhost', 'user', 'pass', 'app');\n$result = mysqli_query($link, 'SELECT name FROM users LIMIT 1');\n$row = mysqli_fetch_array($result, MYSQLI_BOTH);\necho $row['name'] . ' / ' . $row[0];",
        "خروجی نمونه:\nSara / Sara\nنکته: نمونهٔ درس «mysqli_fetch_array()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اتصال را با try/catch و تنظیم گزارش خطا مدیریت کنید و در پایان منابع statement و connection را آزاد نمایید.",
        "php");

    add(983,
        "mysqli_fetch_object()",
        "این درس به موضوع «mysqli_fetch_object()» در بخش MySQLi و عملیات پایگاه‌داده می‌پردازد. MySQLi و رابط procedural و شیءگرا، اتصال و خطای اتصال، query و prepare و bind_param و execute و get_result، واکشی assoc و array و object، تعداد ردیف و affected و insert_id و escape و prepared statements و تراکنش‌ها را یاد می‌گیرید.",
        ["mysqli_fetch_object(): رابط procedural یا OO را یکدست انتخاب کنید و اتصال را مدیریت نمایید.", "mysqli_fetch_object(): برای ورودی‌ها از prepared statement استفاده کنید و از mysqli_real_escape_string فقط در جایگاه محدود و آگاهانه بهره ببرید.", "تمرین کاربردی: یک درج و انتخاب را با prepared statement در MySQLi پیاده‌سازی کنید و خطاها را بررسی نمایید."],
        "<?php\n// PHP lesson 983: mysqli_fetch_object()\n$link = mysqli_connect('localhost', 'user', 'pass', 'app');\n$result = mysqli_query($link, 'SELECT name FROM users LIMIT 1');\n$row = mysqli_fetch_object($result);\necho $row->name;",
        "خروجی نمونه:\nSara\nنکته: نمونهٔ درس «mysqli_fetch_object()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اتصال را با try/catch و تنظیم گزارش خطا مدیریت کنید و در پایان منابع statement و connection را آزاد نمایید.",
        "php");

    add(984,
        "mysqli_num_rows()",
        "این درس به موضوع «mysqli_num_rows()» در بخش MySQLi و عملیات پایگاه‌داده می‌پردازد. MySQLi و رابط procedural و شیءگرا، اتصال و خطای اتصال، query و prepare و bind_param و execute و get_result، واکشی assoc و array و object، تعداد ردیف و affected و insert_id و escape و prepared statements و تراکنش‌ها را یاد می‌گیرید.",
        ["mysqli_num_rows(): رابط procedural یا OO را یکدست انتخاب کنید و اتصال را مدیریت نمایید.", "mysqli_num_rows(): برای ورودی‌ها از prepared statement استفاده کنید و از mysqli_real_escape_string فقط در جایگاه محدود و آگاهانه بهره ببرید.", "تمرین کاربردی: یک درج و انتخاب را با prepared statement در MySQLi پیاده‌سازی کنید و خطاها را بررسی نمایید."],
        "<?php\n// PHP lesson 984: mysqli_num_rows()\n$link = mysqli_connect('localhost', 'user', 'pass', 'app');\n$result = mysqli_query($link, 'SELECT id FROM users');\necho mysqli_num_rows($result) . ' rows';",
        "خروجی نمونه:\n3 rows\nنکته: نمونهٔ درس «mysqli_num_rows()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اتصال را با try/catch و تنظیم گزارش خطا مدیریت کنید و در پایان منابع statement و connection را آزاد نمایید.",
        "php");

    add(985,
        "mysqli_affected_rows()",
        "این درس به موضوع «mysqli_affected_rows()» در بخش MySQLi و عملیات پایگاه‌داده می‌پردازد. MySQLi و رابط procedural و شیءگرا، اتصال و خطای اتصال، query و prepare و bind_param و execute و get_result، واکشی assoc و array و object، تعداد ردیف و affected و insert_id و escape و prepared statements و تراکنش‌ها را یاد می‌گیرید.",
        ["mysqli_affected_rows(): رابط procedural یا OO را یکدست انتخاب کنید و اتصال را مدیریت نمایید.", "mysqli_affected_rows(): برای ورودی‌ها از prepared statement استفاده کنید و از mysqli_real_escape_string فقط در جایگاه محدود و آگاهانه بهره ببرید.", "تمرین کاربردی: یک درج و انتخاب را با prepared statement در MySQLi پیاده‌سازی کنید و خطاها را بررسی نمایید."],
        "<?php\n// PHP lesson 985: mysqli_affected_rows()\n$link = mysqli_connect('localhost', 'user', 'pass', 'app');\nmysqli_query($link, \"UPDATE users SET active = 0 WHERE active = 1\");\necho mysqli_affected_rows($link) . ' row(s) updated';",
        "خروجی نمونه:\n2 row(s) updated\nنکته: نمونهٔ درس «mysqli_affected_rows()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اتصال را با try/catch و تنظیم گزارش خطا مدیریت کنید و در پایان منابع statement و connection را آزاد نمایید.",
        "php");

    add(986,
        "mysqli_insert_id()",
        "این درس به موضوع «mysqli_insert_id()» در بخش MySQLi و عملیات پایگاه‌داده می‌پردازد. MySQLi و رابط procedural و شیءگرا، اتصال و خطای اتصال، query و prepare و bind_param و execute و get_result، واکشی assoc و array و object، تعداد ردیف و affected و insert_id و escape و prepared statements و تراکنش‌ها را یاد می‌گیرید.",
        ["mysqli_insert_id(): رابط procedural یا OO را یکدست انتخاب کنید و اتصال را مدیریت نمایید.", "mysqli_insert_id(): برای ورودی‌ها از prepared statement استفاده کنید و از mysqli_real_escape_string فقط در جایگاه محدود و آگاهانه بهره ببرید.", "تمرین کاربردی: یک درج و انتخاب را با prepared statement در MySQLi پیاده‌سازی کنید و خطاها را بررسی نمایید."],
        "<?php\n// PHP lesson 986: mysqli_insert_id()\n$link = mysqli_connect('localhost', 'user', 'pass', 'app');\nmysqli_query($link, \"INSERT INTO users (name) VALUES ('Sara')\");\necho 'New id: ' . mysqli_insert_id($link);",
        "خروجی نمونه:\nNew id: 10\nنکته: نمونهٔ درس «mysqli_insert_id()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اتصال را با try/catch و تنظیم گزارش خطا مدیریت کنید و در پایان منابع statement و connection را آزاد نمایید.",
        "php");

    add(987,
        "mysqli_real_escape_string()",
        "این درس به موضوع «mysqli_real_escape_string()» در بخش MySQLi و عملیات پایگاه‌داده می‌پردازد. MySQLi و رابط procedural و شیءگرا، اتصال و خطای اتصال، query و prepare و bind_param و execute و get_result، واکشی assoc و array و object، تعداد ردیف و affected و insert_id و escape و prepared statements و تراکنش‌ها را یاد می‌گیرید.",
        ["mysqli_real_escape_string(): رابط procedural یا OO را یکدست انتخاب کنید و اتصال را مدیریت نمایید.", "mysqli_real_escape_string(): برای ورودی‌ها از prepared statement استفاده کنید و از mysqli_real_escape_string فقط در جایگاه محدود و آگاهانه بهره ببرید.", "تمرین کاربردی: یک درج و انتخاب را با prepared statement در MySQLi پیاده‌سازی کنید و خطاها را بررسی نمایید."],
        "<?php\n// PHP lesson 987: mysqli_real_escape_string()\n$link = mysqli_connect('localhost', 'user', 'pass', 'app');\n$input = \"O'Reilly\";\necho mysqli_real_escape_string($link, $input);",
        "خروجی نمونه:\nO\\'Reilly\nنکته: نمونهٔ درس «mysqli_real_escape_string()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اتصال را با try/catch و تنظیم گزارش خطا مدیریت کنید و در پایان منابع statement و connection را آزاد نمایید.",
        "php");

    add(988,
        "MySQLi Prepared Statements",
        "این درس به موضوع «MySQLi Prepared Statements» در بخش MySQLi و عملیات پایگاه‌داده می‌پردازد. MySQLi و رابط procedural و شیءگرا، اتصال و خطای اتصال، query و prepare و bind_param و execute و get_result، واکشی assoc و array و object، تعداد ردیف و affected و insert_id و escape و prepared statements و تراکنش‌ها را یاد می‌گیرید.",
        ["MySQLi Prepared Statements: رابط procedural یا OO را یکدست انتخاب کنید و اتصال را مدیریت نمایید.", "MySQLi Prepared Statements: برای ورودی‌ها از prepared statement استفاده کنید و از mysqli_real_escape_string فقط در جایگاه محدود و آگاهانه بهره ببرید.", "تمرین کاربردی: یک درج و انتخاب را با prepared statement در MySQLi پیاده‌سازی کنید و خطاها را بررسی نمایید."],
        "<?php\n// PHP lesson 988: MySQLi Prepared Statements\n$link = mysqli_connect('localhost', 'user', 'pass', 'app');\n$stmt = mysqli_prepare($link, 'INSERT INTO users (name) VALUES (?)');\n$name = 'Sara';\nmysqli_stmt_bind_param($stmt, 's', $name);\nmysqli_stmt_execute($stmt);\necho 'Row inserted with prepared statement';",
        "خروجی نمونه:\nRow inserted with prepared statement\nنکته: نمونهٔ درس «MySQLi Prepared Statements» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اتصال را با try/catch و تنظیم گزارش خطا مدیریت کنید و در پایان منابع statement و connection را آزاد نمایید.",
        "php");

    add(989,
        "MySQLi Transactions",
        "این درس به موضوع «MySQLi Transactions» در بخش MySQLi و عملیات پایگاه‌داده می‌پردازد. MySQLi و رابط procedural و شیءگرا، اتصال و خطای اتصال، query و prepare و bind_param و execute و get_result، واکشی assoc و array و object، تعداد ردیف و affected و insert_id و escape و prepared statements و تراکنش‌ها را یاد می‌گیرید.",
        ["MySQLi Transactions: رابط procedural یا OO را یکدست انتخاب کنید و اتصال را مدیریت نمایید.", "MySQLi Transactions: برای ورودی‌ها از prepared statement استفاده کنید و از mysqli_real_escape_string فقط در جایگاه محدود و آگاهانه بهره ببرید.", "تمرین کاربردی: یک درج و انتخاب را با prepared statement در MySQLi پیاده‌سازی کنید و خطاها را بررسی نمایید."],
        "<?php\n// PHP lesson 989: MySQLi Transactions\n$mysqli = new mysqli('localhost', 'user', 'pass', 'app');\n$mysqli->begin_transaction();\ntry {\n    $mysqli->query(\"UPDATE accounts SET balance = balance - 100 WHERE id = 1\");\n    $mysqli->query(\"UPDATE accounts SET balance = balance + 100 WHERE id = 2\");\n    $mysqli->commit();\n    echo 'Transaction committed';\n} catch (Throwable $e) {\n    $mysqli->rollback();\n    echo 'Transaction rolled back';\n}",
        "خروجی نمونه:\nTransaction committed\nنکته: نمونهٔ درس «MySQLi Transactions» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اتصال را با try/catch و تنظیم گزارش خطا مدیریت کنید و در پایان منابع statement و connection را آزاد نمایید.",
        "php");

    add(990,
        "MySQLi Error Handling",
        "این درس به موضوع «MySQLi Error Handling» در بخش MySQLi و عملیات پایگاه‌داده می‌پردازد. MySQLi و رابط procedural و شیءگرا، اتصال و خطای اتصال، query و prepare و bind_param و execute و get_result، واکشی assoc و array و object، تعداد ردیف و affected و insert_id و escape و prepared statements و تراکنش‌ها را یاد می‌گیرید.",
        ["MySQLi Error Handling: رابط procedural یا OO را یکدست انتخاب کنید و اتصال را مدیریت نمایید.", "MySQLi Error Handling: برای ورودی‌ها از prepared statement استفاده کنید و از mysqli_real_escape_string فقط در جایگاه محدود و آگاهانه بهره ببرید.", "تمرین کاربردی: یک درج و انتخاب را با prepared statement در MySQLi پیاده‌سازی کنید و خطاها را بررسی نمایید."],
        "<?php\n// PHP lesson 990: MySQLi Error Handling\nmysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);\ntry {\n    $mysqli = new mysqli('localhost', 'user', 'pass', 'app');\n} catch (mysqli_sql_exception $e) {\n    echo 'Caught: ' . $e->getMessage();\n}",
        "خروجی نمونه:\nCaught: Connection refused\nنکته: نمونهٔ درس «MySQLi Error Handling» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "اتصال را با try/catch و تنظیم گزارش خطا مدیریت کنید و در پایان منابع statement و connection را آزاد نمایید.",
        "php");

})();
