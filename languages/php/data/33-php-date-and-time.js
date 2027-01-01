(function () {
    const add = phpGroup("33. PHP Date and Time");

    add(766,
        "Introduction to Date and Time",
        "این درس به موضوع «Introduction to Date and Time» در بخش تاریخ و زمان می‌پردازد. توابع تاریخ و زمان، date و time و mktime و gmmktime و strtotime، قالب‌بندی و تجزیه و مقایسه و محاسبات تاریخ، منطقهٔ زمانی و DateTime و DateTimeImmutable و DateTimeZone و DateInterval و DatePeriod و متدهای آن‌ها را یاد می‌گیرید.",
        ["Introduction to Date and Time: منطقهٔ زمانی و نوع تاریخ (ثانیه یا شیء) را در سراسر برنامه یکدست کنید.", "Introduction to Date and Time: از DateTimeImmutable برای جلوگیری از تغییر ناخواسته و از DateTimeZone صریح استفاده نمایید.", "تمرین کاربردی: یک تاریخ را در منطقهٔ زمانی مشخص بسازید، با DateInterval افزایش دهید و تفاوت آن را حساب کنید."],
        "<?php\n// PHP lesson 766: Introduction to Date and Time\ndate_default_timezone_set('UTC');\necho date('Y-m-d H:i:s', 1735689600);",
        "خروجی نمونه:\n2025-01-01 00:00:00\nنکته: نمونهٔ درس «Introduction to Date and Time» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "تاریخ‌ها را در پایگاه‌داده با فرمت استاندارد و منطقهٔ زمانی مشخص ذخیره کنید و در نمایش با فرمت کاربر ارائه دهید.",
        "php");

    add(767,
        "date() Function",
        "این درس به موضوع «date() Function» در بخش تاریخ و زمان می‌پردازد. توابع تاریخ و زمان، date و time و mktime و gmmktime و strtotime، قالب‌بندی و تجزیه و مقایسه و محاسبات تاریخ، منطقهٔ زمانی و DateTime و DateTimeImmutable و DateTimeZone و DateInterval و DatePeriod و متدهای آن‌ها را یاد می‌گیرید.",
        ["date() Function: منطقهٔ زمانی و نوع تاریخ (ثانیه یا شیء) را در سراسر برنامه یکدست کنید.", "date() Function: از DateTimeImmutable برای جلوگیری از تغییر ناخواسته و از DateTimeZone صریح استفاده نمایید.", "تمرین کاربردی: یک تاریخ را در منطقهٔ زمانی مشخص بسازید، با DateInterval افزایش دهید و تفاوت آن را حساب کنید."],
        "<?php\n// PHP lesson 767: date() Function\ndate_default_timezone_set('UTC');\necho date('Y-m-d', 1735689600);",
        "خروجی نمونه:\n2025-01-01\nنکته: نمونهٔ درس «date() Function» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "تاریخ‌ها را در پایگاه‌داده با فرمت استاندارد و منطقهٔ زمانی مشخص ذخیره کنید و در نمایش با فرمت کاربر ارائه دهید.",
        "php");

    add(768,
        "time() Function",
        "این درس به موضوع «time() Function» در بخش تاریخ و زمان می‌پردازد. توابع تاریخ و زمان، date و time و mktime و gmmktime و strtotime، قالب‌بندی و تجزیه و مقایسه و محاسبات تاریخ، منطقهٔ زمانی و DateTime و DateTimeImmutable و DateTimeZone و DateInterval و DatePeriod و متدهای آن‌ها را یاد می‌گیرید.",
        ["time() Function: منطقهٔ زمانی و نوع تاریخ (ثانیه یا شیء) را در سراسر برنامه یکدست کنید.", "time() Function: از DateTimeImmutable برای جلوگیری از تغییر ناخواسته و از DateTimeZone صریح استفاده نمایید.", "تمرین کاربردی: یک تاریخ را در منطقهٔ زمانی مشخص بسازید، با DateInterval افزایش دهید و تفاوت آن را حساب کنید."],
        "<?php\n// PHP lesson 768: time() Function\n$now = time();\necho is_int($now) && $now > 0 ? 'Valid Unix timestamp' : 'Invalid timestamp';",
        "خروجی نمونه:\nValid Unix timestamp\nنکته: نمونهٔ درس «time() Function» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "تاریخ‌ها را در پایگاه‌داده با فرمت استاندارد و منطقهٔ زمانی مشخص ذخیره کنید و در نمایش با فرمت کاربر ارائه دهید.",
        "php");

    add(769,
        "mktime()",
        "این درس به موضوع «mktime()» در بخش تاریخ و زمان می‌پردازد. توابع تاریخ و زمان، date و time و mktime و gmmktime و strtotime، قالب‌بندی و تجزیه و مقایسه و محاسبات تاریخ، منطقهٔ زمانی و DateTime و DateTimeImmutable و DateTimeZone و DateInterval و DatePeriod و متدهای آن‌ها را یاد می‌گیرید.",
        ["mktime(): منطقهٔ زمانی و نوع تاریخ (ثانیه یا شیء) را در سراسر برنامه یکدست کنید.", "mktime(): از DateTimeImmutable برای جلوگیری از تغییر ناخواسته و از DateTimeZone صریح استفاده نمایید.", "تمرین کاربردی: یک تاریخ را در منطقهٔ زمانی مشخص بسازید، با DateInterval افزایش دهید و تفاوت آن را حساب کنید."],
        "<?php\n// PHP lesson 769: mktime()\ndate_default_timezone_set('UTC');\n$timestamp = mktime(0, 0, 0, 1, 1, 2025);\necho date('Y-m-d', $timestamp);",
        "خروجی نمونه:\n2025-01-01\nنکته: نمونهٔ درس «mktime()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "تاریخ‌ها را در پایگاه‌داده با فرمت استاندارد و منطقهٔ زمانی مشخص ذخیره کنید و در نمایش با فرمت کاربر ارائه دهید.",
        "php");

    add(770,
        "gmmktime()",
        "این درس به موضوع «gmmktime()» در بخش تاریخ و زمان می‌پردازد. توابع تاریخ و زمان، date و time و mktime و gmmktime و strtotime، قالب‌بندی و تجزیه و مقایسه و محاسبات تاریخ، منطقهٔ زمانی و DateTime و DateTimeImmutable و DateTimeZone و DateInterval و DatePeriod و متدهای آن‌ها را یاد می‌گیرید.",
        ["gmmktime(): منطقهٔ زمانی و نوع تاریخ (ثانیه یا شیء) را در سراسر برنامه یکدست کنید.", "gmmktime(): از DateTimeImmutable برای جلوگیری از تغییر ناخواسته و از DateTimeZone صریح استفاده نمایید.", "تمرین کاربردی: یک تاریخ را در منطقهٔ زمانی مشخص بسازید، با DateInterval افزایش دهید و تفاوت آن را حساب کنید."],
        "<?php\n// PHP lesson 770: gmmktime()\ndate_default_timezone_set('UTC');\n$timestamp = mktime(0, 0, 0, 1, 1, 2025);\necho date('Y-m-d', $timestamp);",
        "خروجی نمونه:\n2025-01-01\nنکته: نمونهٔ درس «gmmktime()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "تاریخ‌ها را در پایگاه‌داده با فرمت استاندارد و منطقهٔ زمانی مشخص ذخیره کنید و در نمایش با فرمت کاربر ارائه دهید.",
        "php");

    add(771,
        "strtotime()",
        "این درس به موضوع «strtotime()» در بخش تاریخ و زمان می‌پردازد. توابع تاریخ و زمان، date و time و mktime و gmmktime و strtotime، قالب‌بندی و تجزیه و مقایسه و محاسبات تاریخ، منطقهٔ زمانی و DateTime و DateTimeImmutable و DateTimeZone و DateInterval و DatePeriod و متدهای آن‌ها را یاد می‌گیرید.",
        ["strtotime(): منطقهٔ زمانی و نوع تاریخ (ثانیه یا شیء) را در سراسر برنامه یکدست کنید.", "strtotime(): از DateTimeImmutable برای جلوگیری از تغییر ناخواسته و از DateTimeZone صریح استفاده نمایید.", "تمرین کاربردی: یک تاریخ را در منطقهٔ زمانی مشخص بسازید، با DateInterval افزایش دهید و تفاوت آن را حساب کنید."],
        "<?php\n// PHP lesson 771: strtotime()\ndate_default_timezone_set('UTC');\necho date('Y-m-d', strtotime('2025-01-01 +10 days'));",
        "خروجی نمونه:\n2025-01-11\nنکته: نمونهٔ درس «strtotime()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "تاریخ‌ها را در پایگاه‌داده با فرمت استاندارد و منطقهٔ زمانی مشخص ذخیره کنید و در نمایش با فرمت کاربر ارائه دهید.",
        "php");

    add(772,
        "Date Formatting",
        "این درس به موضوع «Date Formatting» در بخش تاریخ و زمان می‌پردازد. توابع تاریخ و زمان، date و time و mktime و gmmktime و strtotime، قالب‌بندی و تجزیه و مقایسه و محاسبات تاریخ، منطقهٔ زمانی و DateTime و DateTimeImmutable و DateTimeZone و DateInterval و DatePeriod و متدهای آن‌ها را یاد می‌گیرید.",
        ["Date Formatting: منطقهٔ زمانی و نوع تاریخ (ثانیه یا شیء) را در سراسر برنامه یکدست کنید.", "Date Formatting: از DateTimeImmutable برای جلوگیری از تغییر ناخواسته و از DateTimeZone صریح استفاده نمایید.", "تمرین کاربردی: یک تاریخ را در منطقهٔ زمانی مشخص بسازید، با DateInterval افزایش دهید و تفاوت آن را حساب کنید."],
        "<?php\n// PHP lesson 772: Date Formatting\ndate_default_timezone_set('UTC');\necho date('Y/m/d', 1735689600);",
        "خروجی نمونه:\n2025/01/01\nنکته: نمونهٔ درس «Date Formatting» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "تاریخ‌ها را در پایگاه‌داده با فرمت استاندارد و منطقهٔ زمانی مشخص ذخیره کنید و در نمایش با فرمت کاربر ارائه دهید.",
        "php");

    add(773,
        "Date Parsing",
        "این درس به موضوع «Date Parsing» در بخش تاریخ و زمان می‌پردازد. توابع تاریخ و زمان، date و time و mktime و gmmktime و strtotime، قالب‌بندی و تجزیه و مقایسه و محاسبات تاریخ، منطقهٔ زمانی و DateTime و DateTimeImmutable و DateTimeZone و DateInterval و DatePeriod و متدهای آن‌ها را یاد می‌گیرید.",
        ["Date Parsing: منطقهٔ زمانی و نوع تاریخ (ثانیه یا شیء) را در سراسر برنامه یکدست کنید.", "Date Parsing: از DateTimeImmutable برای جلوگیری از تغییر ناخواسته و از DateTimeZone صریح استفاده نمایید.", "تمرین کاربردی: یک تاریخ را در منطقهٔ زمانی مشخص بسازید، با DateInterval افزایش دهید و تفاوت آن را حساب کنید."],
        "<?php\n// PHP lesson 773: Date Parsing\ndate_default_timezone_set('UTC');\n$date = DateTime::createFromFormat('d-m-Y', '15-01-2025');\necho $date ? $date->format('Y-m-d') : 'Parse failed';",
        "خروجی نمونه:\n2025-01-15\nنکته: نمونهٔ درس «Date Parsing» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "تاریخ‌ها را در پایگاه‌داده با فرمت استاندارد و منطقهٔ زمانی مشخص ذخیره کنید و در نمایش با فرمت کاربر ارائه دهید.",
        "php");

    add(774,
        "Date Comparison",
        "این درس به موضوع «Date Comparison» در بخش تاریخ و زمان می‌پردازد. توابع تاریخ و زمان، date و time و mktime و gmmktime و strtotime، قالب‌بندی و تجزیه و مقایسه و محاسبات تاریخ، منطقهٔ زمانی و DateTime و DateTimeImmutable و DateTimeZone و DateInterval و DatePeriod و متدهای آن‌ها را یاد می‌گیرید.",
        ["Date Comparison: منطقهٔ زمانی و نوع تاریخ (ثانیه یا شیء) را در سراسر برنامه یکدست کنید.", "Date Comparison: از DateTimeImmutable برای جلوگیری از تغییر ناخواسته و از DateTimeZone صریح استفاده نمایید.", "تمرین کاربردی: یک تاریخ را در منطقهٔ زمانی مشخص بسازید، با DateInterval افزایش دهید و تفاوت آن را حساب کنید."],
        "<?php\n// PHP lesson 774: Date Comparison\n$a = new DateTimeImmutable('2025-01-01');\n$b = new DateTimeImmutable('2025-01-10');\necho $a < $b ? 'First date is earlier' : 'First date is later';",
        "خروجی نمونه:\nFirst date is earlier\nنکته: نمونهٔ درس «Date Comparison» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "تاریخ‌ها را در پایگاه‌داده با فرمت استاندارد و منطقهٔ زمانی مشخص ذخیره کنید و در نمایش با فرمت کاربر ارائه دهید.",
        "php");

    add(775,
        "Date Arithmetic",
        "این درس به موضوع «Date Arithmetic» در بخش تاریخ و زمان می‌پردازد. توابع تاریخ و زمان، date و time و mktime و gmmktime و strtotime، قالب‌بندی و تجزیه و مقایسه و محاسبات تاریخ، منطقهٔ زمانی و DateTime و DateTimeImmutable و DateTimeZone و DateInterval و DatePeriod و متدهای آن‌ها را یاد می‌گیرید.",
        ["Date Arithmetic: منطقهٔ زمانی و نوع تاریخ (ثانیه یا شیء) را در سراسر برنامه یکدست کنید.", "Date Arithmetic: از DateTimeImmutable برای جلوگیری از تغییر ناخواسته و از DateTimeZone صریح استفاده نمایید.", "تمرین کاربردی: یک تاریخ را در منطقهٔ زمانی مشخص بسازید، با DateInterval افزایش دهید و تفاوت آن را حساب کنید."],
        "<?php\n// PHP lesson 775: Date Arithmetic\n$date = new DateTimeImmutable('2025-01-01');\n$later = $date->modify('+10 days');\necho $later->format('Y-m-d');",
        "خروجی نمونه:\n2025-01-11\nنکته: نمونهٔ درس «Date Arithmetic» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "تاریخ‌ها را در پایگاه‌داده با فرمت استاندارد و منطقهٔ زمانی مشخص ذخیره کنید و در نمایش با فرمت کاربر ارائه دهید.",
        "php");

    add(776,
        "Time Zones",
        "این درس به موضوع «Time Zones» در بخش تاریخ و زمان می‌پردازد. توابع تاریخ و زمان، date و time و mktime و gmmktime و strtotime، قالب‌بندی و تجزیه و مقایسه و محاسبات تاریخ، منطقهٔ زمانی و DateTime و DateTimeImmutable و DateTimeZone و DateInterval و DatePeriod و متدهای آن‌ها را یاد می‌گیرید.",
        ["Time Zones: منطقهٔ زمانی و نوع تاریخ (ثانیه یا شیء) را در سراسر برنامه یکدست کنید.", "Time Zones: از DateTimeImmutable برای جلوگیری از تغییر ناخواسته و از DateTimeZone صریح استفاده نمایید.", "تمرین کاربردی: یک تاریخ را در منطقهٔ زمانی مشخص بسازید، با DateInterval افزایش دهید و تفاوت آن را حساب کنید."],
        "<?php\n// PHP lesson 776: Time Zones\n$date = new DateTimeImmutable('2025-01-01 12:00', new DateTimeZone('Asia/Tehran'));\necho $date->format('H:i e');",
        "خروجی نمونه:\n12:00 Asia/Tehran\nنکته: نمونهٔ درس «Time Zones» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "تاریخ‌ها را در پایگاه‌داده با فرمت استاندارد و منطقهٔ زمانی مشخص ذخیره کنید و در نمایش با فرمت کاربر ارائه دهید.",
        "php");

    add(777,
        "date_default_timezone_set()",
        "این درس به موضوع «date_default_timezone_set()» در بخش تاریخ و زمان می‌پردازد. توابع تاریخ و زمان، date و time و mktime و gmmktime و strtotime، قالب‌بندی و تجزیه و مقایسه و محاسبات تاریخ، منطقهٔ زمانی و DateTime و DateTimeImmutable و DateTimeZone و DateInterval و DatePeriod و متدهای آن‌ها را یاد می‌گیرید.",
        ["date_default_timezone_set(): منطقهٔ زمانی و نوع تاریخ (ثانیه یا شیء) را در سراسر برنامه یکدست کنید.", "date_default_timezone_set(): از DateTimeImmutable برای جلوگیری از تغییر ناخواسته و از DateTimeZone صریح استفاده نمایید.", "تمرین کاربردی: یک تاریخ را در منطقهٔ زمانی مشخص بسازید، با DateInterval افزایش دهید و تفاوت آن را حساب کنید."],
        "<?php\n// PHP lesson 777: date_default_timezone_set()\ndate_default_timezone_set('UTC');\necho date_default_timezone_get();",
        "خروجی نمونه:\nUTC\nنکته: نمونهٔ درس «date_default_timezone_set()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "تاریخ‌ها را در پایگاه‌داده با فرمت استاندارد و منطقهٔ زمانی مشخص ذخیره کنید و در نمایش با فرمت کاربر ارائه دهید.",
        "php");

    add(778,
        "date_default_timezone_get()",
        "این درس به موضوع «date_default_timezone_get()» در بخش تاریخ و زمان می‌پردازد. توابع تاریخ و زمان، date و time و mktime و gmmktime و strtotime، قالب‌بندی و تجزیه و مقایسه و محاسبات تاریخ، منطقهٔ زمانی و DateTime و DateTimeImmutable و DateTimeZone و DateInterval و DatePeriod و متدهای آن‌ها را یاد می‌گیرید.",
        ["date_default_timezone_get(): منطقهٔ زمانی و نوع تاریخ (ثانیه یا شیء) را در سراسر برنامه یکدست کنید.", "date_default_timezone_get(): از DateTimeImmutable برای جلوگیری از تغییر ناخواسته و از DateTimeZone صریح استفاده نمایید.", "تمرین کاربردی: یک تاریخ را در منطقهٔ زمانی مشخص بسازید، با DateInterval افزایش دهید و تفاوت آن را حساب کنید."],
        "<?php\n// PHP lesson 778: date_default_timezone_get()\ndate_default_timezone_set('UTC');\necho date_default_timezone_get();",
        "خروجی نمونه:\nUTC\nنکته: نمونهٔ درس «date_default_timezone_get()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "تاریخ‌ها را در پایگاه‌داده با فرمت استاندارد و منطقهٔ زمانی مشخص ذخیره کنید و در نمایش با فرمت کاربر ارائه دهید.",
        "php");

    add(779,
        "DateTime Class",
        "این درس به موضوع «DateTime Class» در بخش تاریخ و زمان می‌پردازد. توابع تاریخ و زمان، date و time و mktime و gmmktime و strtotime، قالب‌بندی و تجزیه و مقایسه و محاسبات تاریخ، منطقهٔ زمانی و DateTime و DateTimeImmutable و DateTimeZone و DateInterval و DatePeriod و متدهای آن‌ها را یاد می‌گیرید.",
        ["DateTime Class: منطقهٔ زمانی و نوع تاریخ (ثانیه یا شیء) را در سراسر برنامه یکدست کنید.", "DateTime Class: از DateTimeImmutable برای جلوگیری از تغییر ناخواسته و از DateTimeZone صریح استفاده نمایید.", "تمرین کاربردی: یک تاریخ را در منطقهٔ زمانی مشخص بسازید، با DateInterval افزایش دهید و تفاوت آن را حساب کنید."],
        "<?php\n// PHP lesson 779: DateTime Class\n$date = new DateTime('2025-01-01');\necho $date->format('Y-m-d');",
        "خروجی نمونه:\n2025-01-01\nنکته: نمونهٔ درس «DateTime Class» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "تاریخ‌ها را در پایگاه‌داده با فرمت استاندارد و منطقهٔ زمانی مشخص ذخیره کنید و در نمایش با فرمت کاربر ارائه دهید.",
        "php");

    add(780,
        "DateTimeImmutable Class",
        "این درس به موضوع «DateTimeImmutable Class» در بخش تاریخ و زمان می‌پردازد. توابع تاریخ و زمان، date و time و mktime و gmmktime و strtotime، قالب‌بندی و تجزیه و مقایسه و محاسبات تاریخ، منطقهٔ زمانی و DateTime و DateTimeImmutable و DateTimeZone و DateInterval و DatePeriod و متدهای آن‌ها را یاد می‌گیرید.",
        ["DateTimeImmutable Class: منطقهٔ زمانی و نوع تاریخ (ثانیه یا شیء) را در سراسر برنامه یکدست کنید.", "DateTimeImmutable Class: از DateTimeImmutable برای جلوگیری از تغییر ناخواسته و از DateTimeZone صریح استفاده نمایید.", "تمرین کاربردی: یک تاریخ را در منطقهٔ زمانی مشخص بسازید، با DateInterval افزایش دهید و تفاوت آن را حساب کنید."],
        "<?php\n// PHP lesson 780: DateTimeImmutable Class\n$date = new DateTimeImmutable('2025-01-01');\n$modified = $date->modify('+1 day');\necho $date->format('Y-m-d') . ' / ' . $modified->format('Y-m-d');",
        "خروجی نمونه:\n2025-01-01 / 2025-01-02\nنکته: نمونهٔ درس «DateTimeImmutable Class» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "تاریخ‌ها را در پایگاه‌داده با فرمت استاندارد و منطقهٔ زمانی مشخص ذخیره کنید و در نمایش با فرمت کاربر ارائه دهید.",
        "php");

    add(781,
        "DateTimeZone Class",
        "این درس به موضوع «DateTimeZone Class» در بخش تاریخ و زمان می‌پردازد. توابع تاریخ و زمان، date و time و mktime و gmmktime و strtotime، قالب‌بندی و تجزیه و مقایسه و محاسبات تاریخ، منطقهٔ زمانی و DateTime و DateTimeImmutable و DateTimeZone و DateInterval و DatePeriod و متدهای آن‌ها را یاد می‌گیرید.",
        ["DateTimeZone Class: منطقهٔ زمانی و نوع تاریخ (ثانیه یا شیء) را در سراسر برنامه یکدست کنید.", "DateTimeZone Class: از DateTimeImmutable برای جلوگیری از تغییر ناخواسته و از DateTimeZone صریح استفاده نمایید.", "تمرین کاربردی: یک تاریخ را در منطقهٔ زمانی مشخص بسازید، با DateInterval افزایش دهید و تفاوت آن را حساب کنید."],
        "<?php\n// PHP lesson 781: DateTimeZone Class\n$zone = new DateTimeZone('UTC');\necho $zone->getName();",
        "خروجی نمونه:\nUTC\nنکته: نمونهٔ درس «DateTimeZone Class» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "تاریخ‌ها را در پایگاه‌داده با فرمت استاندارد و منطقهٔ زمانی مشخص ذخیره کنید و در نمایش با فرمت کاربر ارائه دهید.",
        "php");

    add(782,
        "DateInterval Class",
        "این درس به موضوع «DateInterval Class» در بخش تاریخ و زمان می‌پردازد. توابع تاریخ و زمان، date و time و mktime و gmmktime و strtotime، قالب‌بندی و تجزیه و مقایسه و محاسبات تاریخ، منطقهٔ زمانی و DateTime و DateTimeImmutable و DateTimeZone و DateInterval و DatePeriod و متدهای آن‌ها را یاد می‌گیرید.",
        ["DateInterval Class: منطقهٔ زمانی و نوع تاریخ (ثانیه یا شیء) را در سراسر برنامه یکدست کنید.", "DateInterval Class: از DateTimeImmutable برای جلوگیری از تغییر ناخواسته و از DateTimeZone صریح استفاده نمایید.", "تمرین کاربردی: یک تاریخ را در منطقهٔ زمانی مشخص بسازید، با DateInterval افزایش دهید و تفاوت آن را حساب کنید."],
        "<?php\n// PHP lesson 782: DateInterval Class\n$interval = new DateInterval('P2D');\necho $interval->format('%d days');",
        "خروجی نمونه:\n2 days\nنکته: نمونهٔ درس «DateInterval Class» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "تاریخ‌ها را در پایگاه‌داده با فرمت استاندارد و منطقهٔ زمانی مشخص ذخیره کنید و در نمایش با فرمت کاربر ارائه دهید.",
        "php");

    add(783,
        "DatePeriod Class",
        "این درس به موضوع «DatePeriod Class» در بخش تاریخ و زمان می‌پردازد. توابع تاریخ و زمان، date و time و mktime و gmmktime و strtotime، قالب‌بندی و تجزیه و مقایسه و محاسبات تاریخ، منطقهٔ زمانی و DateTime و DateTimeImmutable و DateTimeZone و DateInterval و DatePeriod و متدهای آن‌ها را یاد می‌گیرید.",
        ["DatePeriod Class: منطقهٔ زمانی و نوع تاریخ (ثانیه یا شیء) را در سراسر برنامه یکدست کنید.", "DatePeriod Class: از DateTimeImmutable برای جلوگیری از تغییر ناخواسته و از DateTimeZone صریح استفاده نمایید.", "تمرین کاربردی: یک تاریخ را در منطقهٔ زمانی مشخص بسازید، با DateInterval افزایش دهید و تفاوت آن را حساب کنید."],
        "<?php\n// PHP lesson 783: DatePeriod Class\n$start = new DateTimeImmutable('2025-01-01');\n$end = new DateTimeImmutable('2025-01-04');\n$period = new DatePeriod($start, new DateInterval('P1D'), $end);\nforeach ($period as $day) {\n    echo $day->format('Y-m-d') . PHP_EOL;\n}",
        "خروجی نمونه:\n2025-01-01\n2025-01-02\n2025-01-03\nنکته: نمونهٔ درس «DatePeriod Class» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "تاریخ‌ها را در پایگاه‌داده با فرمت استاندارد و منطقهٔ زمانی مشخص ذخیره کنید و در نمایش با فرمت کاربر ارائه دهید.",
        "php");

    add(784,
        "DateTime::format()",
        "این درس به موضوع «DateTime::format()» در بخش تاریخ و زمان می‌پردازد. توابع تاریخ و زمان، date و time و mktime و gmmktime و strtotime، قالب‌بندی و تجزیه و مقایسه و محاسبات تاریخ، منطقهٔ زمانی و DateTime و DateTimeImmutable و DateTimeZone و DateInterval و DatePeriod و متدهای آن‌ها را یاد می‌گیرید.",
        ["DateTime::format(): منطقهٔ زمانی و نوع تاریخ (ثانیه یا شیء) را در سراسر برنامه یکدست کنید.", "DateTime::format(): از DateTimeImmutable برای جلوگیری از تغییر ناخواسته و از DateTimeZone صریح استفاده نمایید.", "تمرین کاربردی: یک تاریخ را در منطقهٔ زمانی مشخص بسازید، با DateInterval افزایش دهید و تفاوت آن را حساب کنید."],
        "<?php\n// PHP lesson 784: DateTime::format()\necho (new DateTime('2025-01-01'))->format('d/m/Y');",
        "خروجی نمونه:\n01/01/2025\nنکته: نمونهٔ درس «DateTime::format()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "تاریخ‌ها را در پایگاه‌داده با فرمت استاندارد و منطقهٔ زمانی مشخص ذخیره کنید و در نمایش با فرمت کاربر ارائه دهید.",
        "php");

    add(785,
        "DateTime::modify()",
        "این درس به موضوع «DateTime::modify()» در بخش تاریخ و زمان می‌پردازد. توابع تاریخ و زمان، date و time و mktime و gmmktime و strtotime، قالب‌بندی و تجزیه و مقایسه و محاسبات تاریخ، منطقهٔ زمانی و DateTime و DateTimeImmutable و DateTimeZone و DateInterval و DatePeriod و متدهای آن‌ها را یاد می‌گیرید.",
        ["DateTime::modify(): منطقهٔ زمانی و نوع تاریخ (ثانیه یا شیء) را در سراسر برنامه یکدست کنید.", "DateTime::modify(): از DateTimeImmutable برای جلوگیری از تغییر ناخواسته و از DateTimeZone صریح استفاده نمایید.", "تمرین کاربردی: یک تاریخ را در منطقهٔ زمانی مشخص بسازید، با DateInterval افزایش دهید و تفاوت آن را حساب کنید."],
        "<?php\n// PHP lesson 785: DateTime::modify()\necho (new DateTime('2025-01-01'))->modify('+1 month')->format('Y-m-d');",
        "خروجی نمونه:\n2025-02-01\nنکته: نمونهٔ درس «DateTime::modify()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "تاریخ‌ها را در پایگاه‌داده با فرمت استاندارد و منطقهٔ زمانی مشخص ذخیره کنید و در نمایش با فرمت کاربر ارائه دهید.",
        "php");

    add(786,
        "DateTime::add()",
        "این درس به موضوع «DateTime::add()» در بخش تاریخ و زمان می‌پردازد. توابع تاریخ و زمان، date و time و mktime و gmmktime و strtotime، قالب‌بندی و تجزیه و مقایسه و محاسبات تاریخ، منطقهٔ زمانی و DateTime و DateTimeImmutable و DateTimeZone و DateInterval و DatePeriod و متدهای آن‌ها را یاد می‌گیرید.",
        ["DateTime::add(): منطقهٔ زمانی و نوع تاریخ (ثانیه یا شیء) را در سراسر برنامه یکدست کنید.", "DateTime::add(): از DateTimeImmutable برای جلوگیری از تغییر ناخواسته و از DateTimeZone صریح استفاده نمایید.", "تمرین کاربردی: یک تاریخ را در منطقهٔ زمانی مشخص بسازید، با DateInterval افزایش دهید و تفاوت آن را حساب کنید."],
        "<?php\n// PHP lesson 786: DateTime::add()\necho (new DateTime('2025-01-01'))->add(new DateInterval('P5D'))->format('Y-m-d');",
        "خروجی نمونه:\n2025-01-06\nنکته: نمونهٔ درس «DateTime::add()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "تاریخ‌ها را در پایگاه‌داده با فرمت استاندارد و منطقهٔ زمانی مشخص ذخیره کنید و در نمایش با فرمت کاربر ارائه دهید.",
        "php");

    add(787,
        "DateTime::sub()",
        "این درس به موضوع «DateTime::sub()» در بخش تاریخ و زمان می‌پردازد. توابع تاریخ و زمان، date و time و mktime و gmmktime و strtotime، قالب‌بندی و تجزیه و مقایسه و محاسبات تاریخ، منطقهٔ زمانی و DateTime و DateTimeImmutable و DateTimeZone و DateInterval و DatePeriod و متدهای آن‌ها را یاد می‌گیرید.",
        ["DateTime::sub(): منطقهٔ زمانی و نوع تاریخ (ثانیه یا شیء) را در سراسر برنامه یکدست کنید.", "DateTime::sub(): از DateTimeImmutable برای جلوگیری از تغییر ناخواسته و از DateTimeZone صریح استفاده نمایید.", "تمرین کاربردی: یک تاریخ را در منطقهٔ زمانی مشخص بسازید، با DateInterval افزایش دهید و تفاوت آن را حساب کنید."],
        "<?php\n// PHP lesson 787: DateTime::sub()\necho (new DateTime('2025-01-10'))->sub(new DateInterval('P3D'))->format('Y-m-d');",
        "خروجی نمونه:\n2025-01-07\nنکته: نمونهٔ درس «DateTime::sub()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "تاریخ‌ها را در پایگاه‌داده با فرمت استاندارد و منطقهٔ زمانی مشخص ذخیره کنید و در نمایش با فرمت کاربر ارائه دهید.",
        "php");

    add(788,
        "DateTime::diff()",
        "این درس به موضوع «DateTime::diff()» در بخش تاریخ و زمان می‌پردازد. توابع تاریخ و زمان، date و time و mktime و gmmktime و strtotime، قالب‌بندی و تجزیه و مقایسه و محاسبات تاریخ، منطقهٔ زمانی و DateTime و DateTimeImmutable و DateTimeZone و DateInterval و DatePeriod و متدهای آن‌ها را یاد می‌گیرید.",
        ["DateTime::diff(): منطقهٔ زمانی و نوع تاریخ (ثانیه یا شیء) را در سراسر برنامه یکدست کنید.", "DateTime::diff(): از DateTimeImmutable برای جلوگیری از تغییر ناخواسته و از DateTimeZone صریح استفاده نمایید.", "تمرین کاربردی: یک تاریخ را در منطقهٔ زمانی مشخص بسازید، با DateInterval افزایش دهید و تفاوت آن را حساب کنید."],
        "<?php\n// PHP lesson 788: DateTime::diff()\n$difference = (new DateTime('2025-01-01'))->diff(new DateTime('2025-01-11'));\necho $difference->days . ' days';",
        "خروجی نمونه:\n10 days\nنکته: نمونهٔ درس «DateTime::diff()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "تاریخ‌ها را در پایگاه‌داده با فرمت استاندارد و منطقهٔ زمانی مشخص ذخیره کنید و در نمایش با فرمت کاربر ارائه دهید.",
        "php");

    add(789,
        "DateTime::createFromFormat()",
        "این درس به موضوع «DateTime::createFromFormat()» در بخش تاریخ و زمان می‌پردازد. توابع تاریخ و زمان، date و time و mktime و gmmktime و strtotime، قالب‌بندی و تجزیه و مقایسه و محاسبات تاریخ، منطقهٔ زمانی و DateTime و DateTimeImmutable و DateTimeZone و DateInterval و DatePeriod و متدهای آن‌ها را یاد می‌گیرید.",
        ["DateTime::createFromFormat(): منطقهٔ زمانی و نوع تاریخ (ثانیه یا شیء) را در سراسر برنامه یکدست کنید.", "DateTime::createFromFormat(): از DateTimeImmutable برای جلوگیری از تغییر ناخواسته و از DateTimeZone صریح استفاده نمایید.", "تمرین کاربردی: یک تاریخ را در منطقهٔ زمانی مشخص بسازید، با DateInterval افزایش دهید و تفاوت آن را حساب کنید."],
        "<?php\n// PHP lesson 789: DateTime::createFromFormat()\n$date = DateTimeImmutable::createFromFormat('!d/m/Y', '15/01/2025');\necho $date ? $date->format('Y-m-d') : 'Invalid';",
        "خروجی نمونه:\n2025-01-15\nنکته: نمونهٔ درس «DateTime::createFromFormat()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "تاریخ‌ها را در پایگاه‌داده با فرمت استاندارد و منطقهٔ زمانی مشخص ذخیره کنید و در نمایش با فرمت کاربر ارائه دهید.",
        "php");

    add(790,
        "Date and Time Best Practices",
        "این درس به موضوع «Date and Time Best Practices» در بخش تاریخ و زمان می‌پردازد. توابع تاریخ و زمان، date و time و mktime و gmmktime و strtotime، قالب‌بندی و تجزیه و مقایسه و محاسبات تاریخ، منطقهٔ زمانی و DateTime و DateTimeImmutable و DateTimeZone و DateInterval و DatePeriod و متدهای آن‌ها را یاد می‌گیرید.",
        ["Date and Time Best Practices: منطقهٔ زمانی و نوع تاریخ (ثانیه یا شیء) را در سراسر برنامه یکدست کنید.", "Date and Time Best Practices: از DateTimeImmutable برای جلوگیری از تغییر ناخواسته و از DateTimeZone صریح استفاده نمایید.", "تمرین کاربردی: یک تاریخ را در منطقهٔ زمانی مشخص بسازید، با DateInterval افزایش دهید و تفاوت آن را حساب کنید."],
        "<?php\n// PHP lesson 790: Date and Time Best Practices\n$date = DateTimeImmutable::createFromFormat('!Y-m-d', '2025-01-15', new DateTimeZone('UTC'));\necho $date->format(DateTimeInterface::ATOM);",
        "خروجی نمونه:\n2025-01-15T00:00:00+00:00\nنکته: نمونهٔ درس «Date and Time Best Practices» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "تاریخ‌ها را در پایگاه‌داده با فرمت استاندارد و منطقهٔ زمانی مشخص ذخیره کنید و در نمایش با فرمت کاربر ارائه دهید.",
        "php");

})();
