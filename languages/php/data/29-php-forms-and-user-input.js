(function () {
    const add = phpGroup("29. PHP Forms and User Input");

    add(666,
        "Introduction to PHP Forms",
        "این درس به موضوع «Introduction to PHP Forms» در بخش فرم‌ها و ورودی کاربر می‌پردازد. فرم‌های HTML و PHP، متد GET و POST و تفاوت آن‌ها، خواندن داده، پردازش ارسال، نام و مقدار فیلدها، چندمقداری، checkbox و radio و select و textarea، فیلد مخفی، ارسال، حفظ مقدار و ریدایرکت و الگوی PRG را یاد می‌گیرید.",
        ["Introduction to PHP Forms: متد مناسب فرم را بر اساس اثر ارسال انتخاب کنید.", "Introduction to PHP Forms: برای ارسال داده‌های حساس از POST استفاده کنید و پس از پردازش موفق الگوی Post/Redirect/Get را اجرا نمایید.", "تمرین کاربردی: یک فرم ساده با GET یا POST بسازید، ورودی را اعتبارسنجی کنید و خطاها را کنار فیلد نمایش دهید."],
        "<?php\n// PHP lesson 666: Introduction to PHP Forms\n$_POST['name'] = 'Sara';\n$name = trim($_POST['name'] ?? '');\necho 'Received: ' . $name;",
        "خروجی نمونه:\nReceived: Sara\nنکته: نمونهٔ درس «Introduction to PHP Forms» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "همیشه اعتبارسنجی سمت سرور را انجام دهید و از CSRF token برای فرم‌های تغییردهندهٔ وضعیت استفاده کنید.",
        "php");

    add(667,
        "HTML Forms with PHP",
        "این درس به موضوع «HTML Forms with PHP» در بخش فرم‌ها و ورودی کاربر می‌پردازد. فرم‌های HTML و PHP، متد GET و POST و تفاوت آن‌ها، خواندن داده، پردازش ارسال، نام و مقدار فیلدها، چندمقداری، checkbox و radio و select و textarea، فیلد مخفی، ارسال، حفظ مقدار و ریدایرکت و الگوی PRG را یاد می‌گیرید.",
        ["HTML Forms with PHP: متد مناسب فرم را بر اساس اثر ارسال انتخاب کنید.", "HTML Forms with PHP: برای ارسال داده‌های حساس از POST استفاده کنید و پس از پردازش موفق الگوی Post/Redirect/Get را اجرا نمایید.", "تمرین کاربردی: یک فرم ساده با GET یا POST بسازید، ورودی را اعتبارسنجی کنید و خطاها را کنار فیلد نمایش دهید."],
        "<?php\n// PHP lesson 667: HTML Forms with PHP\n$name = 'Sara';\necho '<form method=\"post\">' . PHP_EOL;\necho '<input name=\"name\" value=\"' . htmlspecialchars($name, ENT_QUOTES, 'UTF-8') . '\">' . PHP_EOL;\necho '<button type=\"submit\">Send</button>' . PHP_EOL;\necho '</form>';",
        "خروجی نمونه:\n<form method=\"post\">\n<input name=\"name\" value=\"Sara\">\n<button type=\"submit\">Send</button>\n</form>\nنکته: نمونهٔ درس «HTML Forms with PHP» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "همیشه اعتبارسنجی سمت سرور را انجام دهید و از CSRF token برای فرم‌های تغییردهندهٔ وضعیت استفاده کنید.",
        "php");

    add(668,
        "GET Method",
        "این درس به موضوع «GET Method» در بخش فرم‌ها و ورودی کاربر می‌پردازد. فرم‌های HTML و PHP، متد GET و POST و تفاوت آن‌ها، خواندن داده، پردازش ارسال، نام و مقدار فیلدها، چندمقداری، checkbox و radio و select و textarea، فیلد مخفی، ارسال، حفظ مقدار و ریدایرکت و الگوی PRG را یاد می‌گیرید.",
        ["GET Method: متد مناسب فرم را بر اساس اثر ارسال انتخاب کنید.", "GET Method: برای ارسال داده‌های حساس از POST استفاده کنید و پس از پردازش موفق الگوی Post/Redirect/Get را اجرا نمایید.", "تمرین کاربردی: یک فرم ساده با GET یا POST بسازید، ورودی را اعتبارسنجی کنید و خطاها را کنار فیلد نمایش دهید."],
        "<?php\n// PHP lesson 668: GET Method\n$_GET['search'] = 'php';\n$search = trim($_GET['search'] ?? '');\necho 'Searching: ' . $search;",
        "خروجی نمونه:\nSearching: php\nنکته: نمونهٔ درس «GET Method» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "همیشه اعتبارسنجی سمت سرور را انجام دهید و از CSRF token برای فرم‌های تغییردهندهٔ وضعیت استفاده کنید.",
        "php");

    add(669,
        "POST Method",
        "این درس به موضوع «POST Method» در بخش فرم‌ها و ورودی کاربر می‌پردازد. فرم‌های HTML و PHP، متد GET و POST و تفاوت آن‌ها، خواندن داده، پردازش ارسال، نام و مقدار فیلدها، چندمقداری، checkbox و radio و select و textarea، فیلد مخفی، ارسال، حفظ مقدار و ریدایرکت و الگوی PRG را یاد می‌گیرید.",
        ["POST Method: متد مناسب فرم را بر اساس اثر ارسال انتخاب کنید.", "POST Method: برای ارسال داده‌های حساس از POST استفاده کنید و پس از پردازش موفق الگوی Post/Redirect/Get را اجرا نمایید.", "تمرین کاربردی: یک فرم ساده با GET یا POST بسازید، ورودی را اعتبارسنجی کنید و خطاها را کنار فیلد نمایش دهید."],
        "<?php\n// PHP lesson 669: POST Method\n$_POST['email'] = 'user@example.com';\n$email = trim($_POST['email'] ?? '');\necho 'Email: ' . $email;",
        "خروجی نمونه:\nEmail: user@example.com\nنکته: نمونهٔ درس «POST Method» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "همیشه اعتبارسنجی سمت سرور را انجام دهید و از CSRF token برای فرم‌های تغییردهندهٔ وضعیت استفاده کنید.",
        "php");

    add(670,
        "GET vs POST",
        "این درس به موضوع «GET vs POST» در بخش فرم‌ها و ورودی کاربر می‌پردازد. فرم‌های HTML و PHP، متد GET و POST و تفاوت آن‌ها، خواندن داده، پردازش ارسال، نام و مقدار فیلدها، چندمقداری، checkbox و radio و select و textarea، فیلد مخفی، ارسال، حفظ مقدار و ریدایرکت و الگوی PRG را یاد می‌گیرید.",
        ["GET vs POST: متد مناسب فرم را بر اساس اثر ارسال انتخاب کنید.", "GET vs POST: برای ارسال داده‌های حساس از POST استفاده کنید و پس از پردازش موفق الگوی Post/Redirect/Get را اجرا نمایید.", "تمرین کاربردی: یک فرم ساده با GET یا POST بسازید، ورودی را اعتبارسنجی کنید و خطاها را کنار فیلد نمایش دهید."],
        "<?php\n// PHP lesson 670: GET vs POST\n$get = 'visible in URL';\n$post = 'sent in request body';\necho \"GET: $get\" . PHP_EOL . \"POST: $post\";",
        "خروجی نمونه:\nGET: visible in URL\nPOST: sent in request body\nنکته: نمونهٔ درس «GET vs POST» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "همیشه اعتبارسنجی سمت سرور را انجام دهید و از CSRF token برای فرم‌های تغییردهندهٔ وضعیت استفاده کنید.",
        "php");

    add(671,
        "Reading Form Data",
        "این درس به موضوع «Reading Form Data» در بخش فرم‌ها و ورودی کاربر می‌پردازد. فرم‌های HTML و PHP، متد GET و POST و تفاوت آن‌ها، خواندن داده، پردازش ارسال، نام و مقدار فیلدها، چندمقداری، checkbox و radio و select و textarea، فیلد مخفی، ارسال، حفظ مقدار و ریدایرکت و الگوی PRG را یاد می‌گیرید.",
        ["Reading Form Data: متد مناسب فرم را بر اساس اثر ارسال انتخاب کنید.", "Reading Form Data: برای ارسال داده‌های حساس از POST استفاده کنید و پس از پردازش موفق الگوی Post/Redirect/Get را اجرا نمایید.", "تمرین کاربردی: یک فرم ساده با GET یا POST بسازید، ورودی را اعتبارسنجی کنید و خطاها را کنار فیلد نمایش دهید."],
        "<?php\n// PHP lesson 671: Reading Form Data\n$_POST['username'] = ' Sara ';\n$username = trim($_POST['username'] ?? '');\necho $username;",
        "خروجی نمونه:\nSara\nنکته: نمونهٔ درس «Reading Form Data» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "همیشه اعتبارسنجی سمت سرور را انجام دهید و از CSRF token برای فرم‌های تغییردهندهٔ وضعیت استفاده کنید.",
        "php");

    add(672,
        "Processing Form Submissions",
        "این درس به موضوع «Processing Form Submissions» در بخش فرم‌ها و ورودی کاربر می‌پردازد. فرم‌های HTML و PHP، متد GET و POST و تفاوت آن‌ها، خواندن داده، پردازش ارسال، نام و مقدار فیلدها، چندمقداری، checkbox و radio و select و textarea، فیلد مخفی، ارسال، حفظ مقدار و ریدایرکت و الگوی PRG را یاد می‌گیرید.",
        ["Processing Form Submissions: متد مناسب فرم را بر اساس اثر ارسال انتخاب کنید.", "Processing Form Submissions: برای ارسال داده‌های حساس از POST استفاده کنید و پس از پردازش موفق الگوی Post/Redirect/Get را اجرا نمایید.", "تمرین کاربردی: یک فرم ساده با GET یا POST بسازید، ورودی را اعتبارسنجی کنید و خطاها را کنار فیلد نمایش دهید."],
        "<?php\n// PHP lesson 672: Processing Form Submissions\n$_SERVER['REQUEST_METHOD'] = 'POST';\n$_POST['message'] = 'Hello';\nif ($_SERVER['REQUEST_METHOD'] === 'POST') {\n    echo 'Saved: ' . $_POST['message'];\n}",
        "خروجی نمونه:\nSaved: Hello\nنکته: نمونهٔ درس «Processing Form Submissions» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "همیشه اعتبارسنجی سمت سرور را انجام دهید و از CSRF token برای فرم‌های تغییردهندهٔ وضعیت استفاده کنید.",
        "php");

    add(673,
        "Form Input Handling",
        "این درس به موضوع «Form Input Handling» در بخش فرم‌ها و ورودی کاربر می‌پردازد. فرم‌های HTML و PHP، متد GET و POST و تفاوت آن‌ها، خواندن داده، پردازش ارسال، نام و مقدار فیلدها، چندمقداری، checkbox و radio و select و textarea، فیلد مخفی، ارسال، حفظ مقدار و ریدایرکت و الگوی PRG را یاد می‌گیرید.",
        ["Form Input Handling: متد مناسب فرم را بر اساس اثر ارسال انتخاب کنید.", "Form Input Handling: برای ارسال داده‌های حساس از POST استفاده کنید و پس از پردازش موفق الگوی Post/Redirect/Get را اجرا نمایید.", "تمرین کاربردی: یک فرم ساده با GET یا POST بسازید، ورودی را اعتبارسنجی کنید و خطاها را کنار فیلد نمایش دهید."],
        "<?php\n// PHP lesson 673: Form Input Handling\n$_POST['age'] = '25';\n$age = filter_var($_POST['age'] ?? '', FILTER_VALIDATE_INT);\necho $age === false ? 'Invalid age' : 'Age: ' . $age;",
        "خروجی نمونه:\nAge: 25\nنکته: نمونهٔ درس «Form Input Handling» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "همیشه اعتبارسنجی سمت سرور را انجام دهید و از CSRF token برای فرم‌های تغییردهندهٔ وضعیت استفاده کنید.",
        "php");

    add(674,
        "Form Field Names",
        "این درس به موضوع «Form Field Names» در بخش فرم‌ها و ورودی کاربر می‌پردازد. فرم‌های HTML و PHP، متد GET و POST و تفاوت آن‌ها، خواندن داده، پردازش ارسال، نام و مقدار فیلدها، چندمقداری، checkbox و radio و select و textarea، فیلد مخفی، ارسال، حفظ مقدار و ریدایرکت و الگوی PRG را یاد می‌گیرید.",
        ["Form Field Names: متد مناسب فرم را بر اساس اثر ارسال انتخاب کنید.", "Form Field Names: برای ارسال داده‌های حساس از POST استفاده کنید و پس از پردازش موفق الگوی Post/Redirect/Get را اجرا نمایید.", "تمرین کاربردی: یک فرم ساده با GET یا POST بسازید، ورودی را اعتبارسنجی کنید و خطاها را کنار فیلد نمایش دهید."],
        "<?php\n// PHP lesson 674: Form Field Names\n$fields = ['name', 'email', 'message'];\necho implode(', ', $fields);",
        "خروجی نمونه:\nname, email, message\nنکته: نمونهٔ درس «Form Field Names» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "همیشه اعتبارسنجی سمت سرور را انجام دهید و از CSRF token برای فرم‌های تغییردهندهٔ وضعیت استفاده کنید.",
        "php");

    add(675,
        "Form Field Values",
        "این درس به موضوع «Form Field Values» در بخش فرم‌ها و ورودی کاربر می‌پردازد. فرم‌های HTML و PHP، متد GET و POST و تفاوت آن‌ها، خواندن داده، پردازش ارسال، نام و مقدار فیلدها، چندمقداری، checkbox و radio و select و textarea، فیلد مخفی، ارسال، حفظ مقدار و ریدایرکت و الگوی PRG را یاد می‌گیرید.",
        ["Form Field Values: متد مناسب فرم را بر اساس اثر ارسال انتخاب کنید.", "Form Field Values: برای ارسال داده‌های حساس از POST استفاده کنید و پس از پردازش موفق الگوی Post/Redirect/Get را اجرا نمایید.", "تمرین کاربردی: یک فرم ساده با GET یا POST بسازید، ورودی را اعتبارسنجی کنید و خطاها را کنار فیلد نمایش دهید."],
        "<?php\n// PHP lesson 675: Form Field Values\n$_POST['city'] = 'Tehran';\n$values = ['city' => htmlspecialchars($_POST['city'] ?? '', ENT_QUOTES, 'UTF-8')];\necho $values['city'];",
        "خروجی نمونه:\nTehran\nنکته: نمونهٔ درس «Form Field Values» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "همیشه اعتبارسنجی سمت سرور را انجام دهید و از CSRF token برای فرم‌های تغییردهندهٔ وضعیت استفاده کنید.",
        "php");

    add(676,
        "Handling Multiple Values",
        "این درس به موضوع «Handling Multiple Values» در بخش فرم‌ها و ورودی کاربر می‌پردازد. فرم‌های HTML و PHP، متد GET و POST و تفاوت آن‌ها، خواندن داده، پردازش ارسال، نام و مقدار فیلدها، چندمقداری، checkbox و radio و select و textarea، فیلد مخفی، ارسال، حفظ مقدار و ریدایرکت و الگوی PRG را یاد می‌گیرید.",
        ["Handling Multiple Values: متد مناسب فرم را بر اساس اثر ارسال انتخاب کنید.", "Handling Multiple Values: برای ارسال داده‌های حساس از POST استفاده کنید و پس از پردازش موفق الگوی Post/Redirect/Get را اجرا نمایید.", "تمرین کاربردی: یک فرم ساده با GET یا POST بسازید، ورودی را اعتبارسنجی کنید و خطاها را کنار فیلد نمایش دهید."],
        "<?php\n// PHP lesson 676: Handling Multiple Values\n$_POST['langs'] = ['PHP', 'SQL'];\n$langs = (array) ($_POST['langs'] ?? []);\necho implode(', ', array_map('htmlspecialchars', $langs));",
        "خروجی نمونه:\nPHP, SQL\nنکته: نمونهٔ درس «Handling Multiple Values» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "همیشه اعتبارسنجی سمت سرور را انجام دهید و از CSRF token برای فرم‌های تغییردهندهٔ وضعیت استفاده کنید.",
        "php");

    add(677,
        "Checkbox Handling",
        "این درس به موضوع «Checkbox Handling» در بخش فرم‌ها و ورودی کاربر می‌پردازد. فرم‌های HTML و PHP، متد GET و POST و تفاوت آن‌ها، خواندن داده، پردازش ارسال، نام و مقدار فیلدها، چندمقداری، checkbox و radio و select و textarea، فیلد مخفی، ارسال، حفظ مقدار و ریدایرکت و الگوی PRG را یاد می‌گیرید.",
        ["Checkbox Handling: متد مناسب فرم را بر اساس اثر ارسال انتخاب کنید.", "Checkbox Handling: برای ارسال داده‌های حساس از POST استفاده کنید و پس از پردازش موفق الگوی Post/Redirect/Get را اجرا نمایید.", "تمرین کاربردی: یک فرم ساده با GET یا POST بسازید، ورودی را اعتبارسنجی کنید و خطاها را کنار فیلد نمایش دهید."],
        "<?php\n// PHP lesson 677: Checkbox Handling\n$_POST['subscribe'] = 'on';\n$subscribed = isset($_POST['subscribe']) && $_POST['subscribe'] === 'on';\necho $subscribed ? 'Subscribed' : 'Not subscribed';",
        "خروجی نمونه:\nSubscribed\nنکته: نمونهٔ درس «Checkbox Handling» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "همیشه اعتبارسنجی سمت سرور را انجام دهید و از CSRF token برای فرم‌های تغییردهندهٔ وضعیت استفاده کنید.",
        "php");

    add(678,
        "Radio Button Handling",
        "این درس به موضوع «Radio Button Handling» در بخش فرم‌ها و ورودی کاربر می‌پردازد. فرم‌های HTML و PHP، متد GET و POST و تفاوت آن‌ها، خواندن داده، پردازش ارسال، نام و مقدار فیلدها، چندمقداری، checkbox و radio و select و textarea، فیلد مخفی، ارسال، حفظ مقدار و ریدایرکت و الگوی PRG را یاد می‌گیرید.",
        ["Radio Button Handling: متد مناسب فرم را بر اساس اثر ارسال انتخاب کنید.", "Radio Button Handling: برای ارسال داده‌های حساس از POST استفاده کنید و پس از پردازش موفق الگوی Post/Redirect/Get را اجرا نمایید.", "تمرین کاربردی: یک فرم ساده با GET یا POST بسازید، ورودی را اعتبارسنجی کنید و خطاها را کنار فیلد نمایش دهید."],
        "<?php\n// PHP lesson 678: Radio Button Handling\n$_POST['plan'] = 'pro';\n$allowed = ['free', 'pro'];\n$plan = in_array($_POST['plan'], $allowed, true) ? $_POST['plan'] : 'free';\necho 'Plan: ' . $plan;",
        "خروجی نمونه:\nPlan: pro\nنکته: نمونهٔ درس «Radio Button Handling» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "همیشه اعتبارسنجی سمت سرور را انجام دهید و از CSRF token برای فرم‌های تغییردهندهٔ وضعیت استفاده کنید.",
        "php");

    add(679,
        "Select Input Handling",
        "این درس به موضوع «Select Input Handling» در بخش فرم‌ها و ورودی کاربر می‌پردازد. فرم‌های HTML و PHP، متد GET و POST و تفاوت آن‌ها، خواندن داده، پردازش ارسال، نام و مقدار فیلدها، چندمقداری، checkbox و radio و select و textarea، فیلد مخفی، ارسال، حفظ مقدار و ریدایرکت و الگوی PRG را یاد می‌گیرید.",
        ["Select Input Handling: متد مناسب فرم را بر اساس اثر ارسال انتخاب کنید.", "Select Input Handling: برای ارسال داده‌های حساس از POST استفاده کنید و پس از پردازش موفق الگوی Post/Redirect/Get را اجرا نمایید.", "تمرین کاربردی: یک فرم ساده با GET یا POST بسازید، ورودی را اعتبارسنجی کنید و خطاها را کنار فیلد نمایش دهید."],
        "<?php\n// PHP lesson 679: Select Input Handling\n$_POST['country'] = 'IR';\n$countries = ['IR' => 'Iran', 'DE' => 'Germany'];\n$country = $countries[$_POST['country']] ?? 'Unknown';\necho $country;",
        "خروجی نمونه:\nIran\nنکته: نمونهٔ درس «Select Input Handling» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "همیشه اعتبارسنجی سمت سرور را انجام دهید و از CSRF token برای فرم‌های تغییردهندهٔ وضعیت استفاده کنید.",
        "php");

    add(680,
        "Textarea Handling",
        "این درس به موضوع «Textarea Handling» در بخش فرم‌ها و ورودی کاربر می‌پردازد. فرم‌های HTML و PHP، متد GET و POST و تفاوت آن‌ها، خواندن داده، پردازش ارسال، نام و مقدار فیلدها، چندمقداری، checkbox و radio و select و textarea، فیلد مخفی، ارسال، حفظ مقدار و ریدایرکت و الگوی PRG را یاد می‌گیرید.",
        ["Textarea Handling: متد مناسب فرم را بر اساس اثر ارسال انتخاب کنید.", "Textarea Handling: برای ارسال داده‌های حساس از POST استفاده کنید و پس از پردازش موفق الگوی Post/Redirect/Get را اجرا نمایید.", "تمرین کاربردی: یک فرم ساده با GET یا POST بسازید، ورودی را اعتبارسنجی کنید و خطاها را کنار فیلد نمایش دهید."],
        "<?php\n// PHP lesson 680: Textarea Handling\n$_POST['bio'] = 'PHP developer';\n$bio = trim($_POST['bio'] ?? '');\necho nl2br(htmlspecialchars($bio, ENT_QUOTES, 'UTF-8'));",
        "خروجی نمونه:\nPHP developer\nنکته: نمونهٔ درس «Textarea Handling» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "همیشه اعتبارسنجی سمت سرور را انجام دهید و از CSRF token برای فرم‌های تغییردهندهٔ وضعیت استفاده کنید.",
        "php");

    add(681,
        "Hidden Form Fields",
        "این درس به موضوع «Hidden Form Fields» در بخش فرم‌ها و ورودی کاربر می‌پردازد. فرم‌های HTML و PHP، متد GET و POST و تفاوت آن‌ها، خواندن داده، پردازش ارسال، نام و مقدار فیلدها، چندمقداری، checkbox و radio و select و textarea، فیلد مخفی، ارسال، حفظ مقدار و ریدایرکت و الگوی PRG را یاد می‌گیرید.",
        ["Hidden Form Fields: متد مناسب فرم را بر اساس اثر ارسال انتخاب کنید.", "Hidden Form Fields: برای ارسال داده‌های حساس از POST استفاده کنید و پس از پردازش موفق الگوی Post/Redirect/Get را اجرا نمایید.", "تمرین کاربردی: یک فرم ساده با GET یا POST بسازید، ورودی را اعتبارسنجی کنید و خطاها را کنار فیلد نمایش دهید."],
        "<?php\n// PHP lesson 681: Hidden Form Fields\n$_POST['csrf_token'] = 'abc123';\n$token = $_POST['csrf_token'] ?? '';\necho $token === 'abc123' ? 'Valid token' : 'Invalid token';",
        "خروجی نمونه:\nValid token\nنکته: نمونهٔ درس «Hidden Form Fields» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "همیشه اعتبارسنجی سمت سرور را انجام دهید و از CSRF token برای فرم‌های تغییردهندهٔ وضعیت استفاده کنید.",
        "php");

    add(682,
        "Form Submission",
        "این درس به موضوع «Form Submission» در بخش فرم‌ها و ورودی کاربر می‌پردازد. فرم‌های HTML و PHP، متد GET و POST و تفاوت آن‌ها، خواندن داده، پردازش ارسال، نام و مقدار فیلدها، چندمقداری، checkbox و radio و select و textarea، فیلد مخفی، ارسال، حفظ مقدار و ریدایرکت و الگوی PRG را یاد می‌گیرید.",
        ["Form Submission: متد مناسب فرم را بر اساس اثر ارسال انتخاب کنید.", "Form Submission: برای ارسال داده‌های حساس از POST استفاده کنید و پس از پردازش موفق الگوی Post/Redirect/Get را اجرا نمایید.", "تمرین کاربردی: یک فرم ساده با GET یا POST بسازید، ورودی را اعتبارسنجی کنید و خطاها را کنار فیلد نمایش دهید."],
        "<?php\n// PHP lesson 682: Form Submission\n$_SERVER['REQUEST_METHOD'] = 'POST';\n$submitted = $_SERVER['REQUEST_METHOD'] === 'POST';\necho $submitted ? 'Form submitted' : 'Show form';",
        "خروجی نمونه:\nForm submitted\nنکته: نمونهٔ درس «Form Submission» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "همیشه اعتبارسنجی سمت سرور را انجام دهید و از CSRF token برای فرم‌های تغییردهندهٔ وضعیت استفاده کنید.",
        "php");

    add(683,
        "Form Persistence",
        "این درس به موضوع «Form Persistence» در بخش فرم‌ها و ورودی کاربر می‌پردازد. فرم‌های HTML و PHP، متد GET و POST و تفاوت آن‌ها، خواندن داده، پردازش ارسال، نام و مقدار فیلدها، چندمقداری، checkbox و radio و select و textarea، فیلد مخفی، ارسال، حفظ مقدار و ریدایرکت و الگوی PRG را یاد می‌گیرید.",
        ["Form Persistence: متد مناسب فرم را بر اساس اثر ارسال انتخاب کنید.", "Form Persistence: برای ارسال داده‌های حساس از POST استفاده کنید و پس از پردازش موفق الگوی Post/Redirect/Get را اجرا نمایید.", "تمرین کاربردی: یک فرم ساده با GET یا POST بسازید، ورودی را اعتبارسنجی کنید و خطاها را کنار فیلد نمایش دهید."],
        "<?php\n// PHP lesson 683: Form Persistence\n$_POST['name'] = 'Sara';\n$name = htmlspecialchars($_POST['name'] ?? '', ENT_QUOTES, 'UTF-8');\necho '<input name=\"name\" value=\"' . $name . '\">';",
        "خروجی نمونه:\n<input name=\"name\" value=\"Sara\">\nنکته: نمونهٔ درس «Form Persistence» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "همیشه اعتبارسنجی سمت سرور را انجام دهید و از CSRF token برای فرم‌های تغییردهندهٔ وضعیت استفاده کنید.",
        "php");

    add(684,
        "Form Redirection",
        "این درس به موضوع «Form Redirection» در بخش فرم‌ها و ورودی کاربر می‌پردازد. فرم‌های HTML و PHP، متد GET و POST و تفاوت آن‌ها، خواندن داده، پردازش ارسال، نام و مقدار فیلدها، چندمقداری، checkbox و radio و select و textarea، فیلد مخفی، ارسال، حفظ مقدار و ریدایرکت و الگوی PRG را یاد می‌گیرید.",
        ["Form Redirection: متد مناسب فرم را بر اساس اثر ارسال انتخاب کنید.", "Form Redirection: برای ارسال داده‌های حساس از POST استفاده کنید و پس از پردازش موفق الگوی Post/Redirect/Get را اجرا نمایید.", "تمرین کاربردی: یک فرم ساده با GET یا POST بسازید، ورودی را اعتبارسنجی کنید و خطاها را کنار فیلد نمایش دهید."],
        "<?php\n// PHP lesson 684: Form Redirection\nhttp_response_code(302);\nheader('Location: /success');\necho 'Redirect status: ' . http_response_code();",
        "خروجی نمونه:\nRedirect status: 302\nنکته: نمونهٔ درس «Form Redirection» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "همیشه اعتبارسنجی سمت سرور را انجام دهید و از CSRF token برای فرم‌های تغییردهندهٔ وضعیت استفاده کنید.",
        "php");

    add(685,
        "Post/Redirect/Get Pattern",
        "این درس به موضوع «Post/Redirect/Get Pattern» در بخش فرم‌ها و ورودی کاربر می‌پردازد. فرم‌های HTML و PHP، متد GET و POST و تفاوت آن‌ها، خواندن داده، پردازش ارسال، نام و مقدار فیلدها، چندمقداری، checkbox و radio و select و textarea، فیلد مخفی، ارسال، حفظ مقدار و ریدایرکت و الگوی PRG را یاد می‌گیرید.",
        ["Post/Redirect/Get Pattern: متد مناسب فرم را بر اساس اثر ارسال انتخاب کنید.", "Post/Redirect/Get Pattern: برای ارسال داده‌های حساس از POST استفاده کنید و پس از پردازش موفق الگوی Post/Redirect/Get را اجرا نمایید.", "تمرین کاربردی: یک فرم ساده با GET یا POST بسازید، ورودی را اعتبارسنجی کنید و خطاها را کنار فیلد نمایش دهید."],
        "<?php\n// PHP lesson 685: Post/Redirect/Get Pattern\n$_SERVER['REQUEST_METHOD'] = 'POST';\nif ($_SERVER['REQUEST_METHOD'] === 'POST') {\n    $message = 'Saved';\n    http_response_code(303);\n    header('Location: /done');\n}\necho ($message ?? '') . ' / status ' . http_response_code();",
        "خروجی نمونه:\nSaved / status 303\nنکته: نمونهٔ درس «Post/Redirect/Get Pattern» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "همیشه اعتبارسنجی سمت سرور را انجام دهید و از CSRF token برای فرم‌های تغییردهندهٔ وضعیت استفاده کنید.",
        "php");

})();
