(function () {
    const add = phpGroup("30. PHP Validation and Filtering");

    add(686,
        "Introduction to Validation",
        "این درس به موضوع «Introduction to Validation» در بخش اعتبارسنجی و فیلترگذاری می‌پردازد. اعتبارسنجی سمت کلاینت و سرور، الزامی و خالی، طول و عدد و ایمیل و URL و تاریخ و رمز عبور، قوانین سفارشی، sanitize، escape خروجی، filter_var و filter_input و filter_var_array و فیلترهای سفارشی و مدیریت خطا را یاد می‌گیرید.",
        ["Introduction to Validation: قواعد اعتبارسنجی را بر اساس نوع داده و محدودهٔ مجاز تعریف کنید.", "Introduction to Validation: اعتبارسنجی را از پاک‌سازی جدا نگه دارید و خروجی را در زمان نمایش escape کنید.", "تمرین کاربردی: یک فرم ثبت‌نام را با filter_var و بررسی طول و ایمیل اعتبارسنجی کنید و خطاها را جمع‌آوری نمایید."],
        "<?php\n// PHP lesson 686: Introduction to Validation\n$email = 'user@example.com';\necho filter_var($email, FILTER_VALIDATE_EMAIL) ? 'Valid email' : 'Invalid email';",
        "خروجی نمونه:\nValid email\nنکته: نمونهٔ درس «Introduction to Validation» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای داده‌های ذخیره‌شده اصل داده را حفظ کنید و در زمان نمایش با htmlspecialchars از XSS جلوگیری کنید.",
        "php");

    add(687,
        "Client-Side Validation",
        "این درس به موضوع «Client-Side Validation» در بخش اعتبارسنجی و فیلترگذاری می‌پردازد. اعتبارسنجی سمت کلاینت و سرور، الزامی و خالی، طول و عدد و ایمیل و URL و تاریخ و رمز عبور، قوانین سفارشی، sanitize، escape خروجی، filter_var و filter_input و filter_var_array و فیلترهای سفارشی و مدیریت خطا را یاد می‌گیرید.",
        ["Client-Side Validation: قواعد اعتبارسنجی را بر اساس نوع داده و محدودهٔ مجاز تعریف کنید.", "Client-Side Validation: اعتبارسنجی را از پاک‌سازی جدا نگه دارید و خروجی را در زمان نمایش escape کنید.", "تمرین کاربردی: یک فرم ثبت‌نام را با filter_var و بررسی طول و ایمیل اعتبارسنجی کنید و خطاها را جمع‌آوری نمایید."],
        "<?php\n// PHP lesson 687: Client-Side Validation\n$html = '<input type=\"email\" required minlength=\"5\">';\necho $html;",
        "خروجی نمونه:\n<input type=\"email\" required minlength=\"5\">\nنکته: نمونهٔ درس «Client-Side Validation» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای داده‌های ذخیره‌شده اصل داده را حفظ کنید و در زمان نمایش با htmlspecialchars از XSS جلوگیری کنید.",
        "php");

    add(688,
        "Server-Side Validation",
        "این درس به موضوع «Server-Side Validation» در بخش اعتبارسنجی و فیلترگذاری می‌پردازد. اعتبارسنجی سمت کلاینت و سرور، الزامی و خالی، طول و عدد و ایمیل و URL و تاریخ و رمز عبور، قوانین سفارشی، sanitize، escape خروجی، filter_var و filter_input و filter_var_array و فیلترهای سفارشی و مدیریت خطا را یاد می‌گیرید.",
        ["Server-Side Validation: قواعد اعتبارسنجی را بر اساس نوع داده و محدودهٔ مجاز تعریف کنید.", "Server-Side Validation: اعتبارسنجی را از پاک‌سازی جدا نگه دارید و خروجی را در زمان نمایش escape کنید.", "تمرین کاربردی: یک فرم ثبت‌نام را با filter_var و بررسی طول و ایمیل اعتبارسنجی کنید و خطاها را جمع‌آوری نمایید."],
        "<?php\n// PHP lesson 688: Server-Side Validation\n$_POST['age'] = '20';\n$age = filter_var($_POST['age'], FILTER_VALIDATE_INT, ['options' => ['min_range' => 18]]);\necho $age !== false ? 'Allowed' : 'Denied';",
        "خروجی نمونه:\nAllowed\nنکته: نمونهٔ درس «Server-Side Validation» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای داده‌های ذخیره‌شده اصل داده را حفظ کنید و در زمان نمایش با htmlspecialchars از XSS جلوگیری کنید.",
        "php");

    add(689,
        "Required Field Validation",
        "این درس به موضوع «Required Field Validation» در بخش اعتبارسنجی و فیلترگذاری می‌پردازد. اعتبارسنجی سمت کلاینت و سرور، الزامی و خالی، طول و عدد و ایمیل و URL و تاریخ و رمز عبور، قوانین سفارشی، sanitize، escape خروجی، filter_var و filter_input و filter_var_array و فیلترهای سفارشی و مدیریت خطا را یاد می‌گیرید.",
        ["Required Field Validation: قواعد اعتبارسنجی را بر اساس نوع داده و محدودهٔ مجاز تعریف کنید.", "Required Field Validation: اعتبارسنجی را از پاک‌سازی جدا نگه دارید و خروجی را در زمان نمایش escape کنید.", "تمرین کاربردی: یک فرم ثبت‌نام را با filter_var و بررسی طول و ایمیل اعتبارسنجی کنید و خطاها را جمع‌آوری نمایید."],
        "<?php\n// PHP lesson 689: Required Field Validation\n$_POST['name'] = 'Sara';\n$error = trim($_POST['name'] ?? '') === '' ? 'Name is required' : '';\necho $error === '' ? 'OK' : $error;",
        "خروجی نمونه:\nOK\nنکته: نمونهٔ درس «Required Field Validation» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای داده‌های ذخیره‌شده اصل داده را حفظ کنید و در زمان نمایش با htmlspecialchars از XSS جلوگیری کنید.",
        "php");

    add(690,
        "Empty Input Validation",
        "این درس به موضوع «Empty Input Validation» در بخش اعتبارسنجی و فیلترگذاری می‌پردازد. اعتبارسنجی سمت کلاینت و سرور، الزامی و خالی، طول و عدد و ایمیل و URL و تاریخ و رمز عبور، قوانین سفارشی، sanitize، escape خروجی، filter_var و filter_input و filter_var_array و فیلترهای سفارشی و مدیریت خطا را یاد می‌گیرید.",
        ["Empty Input Validation: قواعد اعتبارسنجی را بر اساس نوع داده و محدودهٔ مجاز تعریف کنید.", "Empty Input Validation: اعتبارسنجی را از پاک‌سازی جدا نگه دارید و خروجی را در زمان نمایش escape کنید.", "تمرین کاربردی: یک فرم ثبت‌نام را با filter_var و بررسی طول و ایمیل اعتبارسنجی کنید و خطاها را جمع‌آوری نمایید."],
        "<?php\n// PHP lesson 690: Empty Input Validation\n$value = '   ';\necho trim($value) === '' ? 'Empty input' : 'Has value';",
        "خروجی نمونه:\nEmpty input\nنکته: نمونهٔ درس «Empty Input Validation» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای داده‌های ذخیره‌شده اصل داده را حفظ کنید و در زمان نمایش با htmlspecialchars از XSS جلوگیری کنید.",
        "php");

    add(691,
        "String Length Validation",
        "این درس به موضوع «String Length Validation» در بخش اعتبارسنجی و فیلترگذاری می‌پردازد. اعتبارسنجی سمت کلاینت و سرور، الزامی و خالی، طول و عدد و ایمیل و URL و تاریخ و رمز عبور، قوانین سفارشی، sanitize، escape خروجی، filter_var و filter_input و filter_var_array و فیلترهای سفارشی و مدیریت خطا را یاد می‌گیرید.",
        ["String Length Validation: قواعد اعتبارسنجی را بر اساس نوع داده و محدودهٔ مجاز تعریف کنید.", "String Length Validation: اعتبارسنجی را از پاک‌سازی جدا نگه دارید و خروجی را در زمان نمایش escape کنید.", "تمرین کاربردی: یک فرم ثبت‌نام را با filter_var و بررسی طول و ایمیل اعتبارسنجی کنید و خطاها را جمع‌آوری نمایید."],
        "<?php\n// PHP lesson 691: String Length Validation\n$username = 'sara123';\n$length = strlen($username);\necho ($length >= 5 && $length <= 20) ? 'Valid length' : 'Invalid length';",
        "خروجی نمونه:\nValid length\nنکته: نمونهٔ درس «String Length Validation» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای داده‌های ذخیره‌شده اصل داده را حفظ کنید و در زمان نمایش با htmlspecialchars از XSS جلوگیری کنید.",
        "php");

    add(692,
        "Numeric Validation",
        "این درس به موضوع «Numeric Validation» در بخش اعتبارسنجی و فیلترگذاری می‌پردازد. اعتبارسنجی سمت کلاینت و سرور، الزامی و خالی، طول و عدد و ایمیل و URL و تاریخ و رمز عبور، قوانین سفارشی، sanitize، escape خروجی، filter_var و filter_input و filter_var_array و فیلترهای سفارشی و مدیریت خطا را یاد می‌گیرید.",
        ["Numeric Validation: قواعد اعتبارسنجی را بر اساس نوع داده و محدودهٔ مجاز تعریف کنید.", "Numeric Validation: اعتبارسنجی را از پاک‌سازی جدا نگه دارید و خروجی را در زمان نمایش escape کنید.", "تمرین کاربردی: یک فرم ثبت‌نام را با filter_var و بررسی طول و ایمیل اعتبارسنجی کنید و خطاها را جمع‌آوری نمایید."],
        "<?php\n// PHP lesson 692: Numeric Validation\n$price = '19.5';\necho is_numeric($price) && $price > 0 ? 'Valid price' : 'Invalid price';",
        "خروجی نمونه:\nValid price\nنکته: نمونهٔ درس «Numeric Validation» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای داده‌های ذخیره‌شده اصل داده را حفظ کنید و در زمان نمایش با htmlspecialchars از XSS جلوگیری کنید.",
        "php");

    add(693,
        "Email Validation",
        "این درس به موضوع «Email Validation» در بخش اعتبارسنجی و فیلترگذاری می‌پردازد. اعتبارسنجی سمت کلاینت و سرور، الزامی و خالی، طول و عدد و ایمیل و URL و تاریخ و رمز عبور، قوانین سفارشی، sanitize، escape خروجی، filter_var و filter_input و filter_var_array و فیلترهای سفارشی و مدیریت خطا را یاد می‌گیرید.",
        ["Email Validation: قواعد اعتبارسنجی را بر اساس نوع داده و محدودهٔ مجاز تعریف کنید.", "Email Validation: اعتبارسنجی را از پاک‌سازی جدا نگه دارید و خروجی را در زمان نمایش escape کنید.", "تمرین کاربردی: یک فرم ثبت‌نام را با filter_var و بررسی طول و ایمیل اعتبارسنجی کنید و خطاها را جمع‌آوری نمایید."],
        "<?php\n// PHP lesson 693: Email Validation\n$email = 'bad-email';\necho filter_var($email, FILTER_VALIDATE_EMAIL) === false ? 'Invalid email' : 'Valid email';",
        "خروجی نمونه:\nInvalid email\nنکته: نمونهٔ درس «Email Validation» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای داده‌های ذخیره‌شده اصل داده را حفظ کنید و در زمان نمایش با htmlspecialchars از XSS جلوگیری کنید.",
        "php");

    add(694,
        "URL Validation",
        "این درس به موضوع «URL Validation» در بخش اعتبارسنجی و فیلترگذاری می‌پردازد. اعتبارسنجی سمت کلاینت و سرور، الزامی و خالی، طول و عدد و ایمیل و URL و تاریخ و رمز عبور، قوانین سفارشی، sanitize، escape خروجی، filter_var و filter_input و filter_var_array و فیلترهای سفارشی و مدیریت خطا را یاد می‌گیرید.",
        ["URL Validation: قواعد اعتبارسنجی را بر اساس نوع داده و محدودهٔ مجاز تعریف کنید.", "URL Validation: اعتبارسنجی را از پاک‌سازی جدا نگه دارید و خروجی را در زمان نمایش escape کنید.", "تمرین کاربردی: یک فرم ثبت‌نام را با filter_var و بررسی طول و ایمیل اعتبارسنجی کنید و خطاها را جمع‌آوری نمایید."],
        "<?php\n// PHP lesson 694: URL Validation\n$url = 'https://example.com/path';\necho filter_var($url, FILTER_VALIDATE_URL) ? 'Valid URL' : 'Invalid URL';",
        "خروجی نمونه:\nValid URL\nنکته: نمونهٔ درس «URL Validation» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای داده‌های ذخیره‌شده اصل داده را حفظ کنید و در زمان نمایش با htmlspecialchars از XSS جلوگیری کنید.",
        "php");

    add(695,
        "Date Validation",
        "این درس به موضوع «Date Validation» در بخش اعتبارسنجی و فیلترگذاری می‌پردازد. اعتبارسنجی سمت کلاینت و سرور، الزامی و خالی، طول و عدد و ایمیل و URL و تاریخ و رمز عبور، قوانین سفارشی، sanitize، escape خروجی، filter_var و filter_input و filter_var_array و فیلترهای سفارشی و مدیریت خطا را یاد می‌گیرید.",
        ["Date Validation: قواعد اعتبارسنجی را بر اساس نوع داده و محدودهٔ مجاز تعریف کنید.", "Date Validation: اعتبارسنجی را از پاک‌سازی جدا نگه دارید و خروجی را در زمان نمایش escape کنید.", "تمرین کاربردی: یک فرم ثبت‌نام را با filter_var و بررسی طول و ایمیل اعتبارسنجی کنید و خطاها را جمع‌آوری نمایید."],
        "<?php\n// PHP lesson 695: Date Validation\n$date = '2025-02-28';\n[$year, $month, $day] = array_map('intval', explode('-', $date));\necho checkdate($month, $day, $year) ? 'Valid date' : 'Invalid date';",
        "خروجی نمونه:\nValid date\nنکته: نمونهٔ درس «Date Validation» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای داده‌های ذخیره‌شده اصل داده را حفظ کنید و در زمان نمایش با htmlspecialchars از XSS جلوگیری کنید.",
        "php");

    add(696,
        "Password Validation",
        "این درس به موضوع «Password Validation» در بخش اعتبارسنجی و فیلترگذاری می‌پردازد. اعتبارسنجی سمت کلاینت و سرور، الزامی و خالی، طول و عدد و ایمیل و URL و تاریخ و رمز عبور، قوانین سفارشی، sanitize، escape خروجی، filter_var و filter_input و filter_var_array و فیلترهای سفارشی و مدیریت خطا را یاد می‌گیرید.",
        ["Password Validation: قواعد اعتبارسنجی را بر اساس نوع داده و محدودهٔ مجاز تعریف کنید.", "Password Validation: اعتبارسنجی را از پاک‌سازی جدا نگه دارید و خروجی را در زمان نمایش escape کنید.", "تمرین کاربردی: یک فرم ثبت‌نام را با filter_var و بررسی طول و ایمیل اعتبارسنجی کنید و خطاها را جمع‌آوری نمایید."],
        "<?php\n// PHP lesson 696: Password Validation\n$password = 'Passw0rd';\n$strong = strlen($password) >= 8 && preg_match('/[A-Z]/', $password) && preg_match('/\\d/', $password);\necho $strong ? 'Strong password' : 'Weak password';",
        "خروجی نمونه:\nStrong password\nنکته: نمونهٔ درس «Password Validation» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای داده‌های ذخیره‌شده اصل داده را حفظ کنید و در زمان نمایش با htmlspecialchars از XSS جلوگیری کنید.",
        "php");

    add(697,
        "Custom Validation Rules",
        "این درس به موضوع «Custom Validation Rules» در بخش اعتبارسنجی و فیلترگذاری می‌پردازد. اعتبارسنجی سمت کلاینت و سرور، الزامی و خالی، طول و عدد و ایمیل و URL و تاریخ و رمز عبور، قوانین سفارشی، sanitize، escape خروجی، filter_var و filter_input و filter_var_array و فیلترهای سفارشی و مدیریت خطا را یاد می‌گیرید.",
        ["Custom Validation Rules: قواعد اعتبارسنجی را بر اساس نوع داده و محدودهٔ مجاز تعریف کنید.", "Custom Validation Rules: اعتبارسنجی را از پاک‌سازی جدا نگه دارید و خروجی را در زمان نمایش escape کنید.", "تمرین کاربردی: یک فرم ثبت‌نام را با filter_var و بررسی طول و ایمیل اعتبارسنجی کنید و خطاها را جمع‌آوری نمایید."],
        "<?php\n// PHP lesson 697: Custom Validation Rules\nfunction validateCode(string $code): bool {\n    return (bool) preg_match('/^[A-Z]{2}-\\d{3}$/', $code);\n}\necho validateCode('AB-123') ? 'Valid code' : 'Invalid code';",
        "خروجی نمونه:\nValid code\nنکته: نمونهٔ درس «Custom Validation Rules» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای داده‌های ذخیره‌شده اصل داده را حفظ کنید و در زمان نمایش با htmlspecialchars از XSS جلوگیری کنید.",
        "php");

    add(698,
        "Input Sanitization",
        "این درس به موضوع «Input Sanitization» در بخش اعتبارسنجی و فیلترگذاری می‌پردازد. اعتبارسنجی سمت کلاینت و سرور، الزامی و خالی، طول و عدد و ایمیل و URL و تاریخ و رمز عبور، قوانین سفارشی، sanitize، escape خروجی، filter_var و filter_input و filter_var_array و فیلترهای سفارشی و مدیریت خطا را یاد می‌گیرید.",
        ["Input Sanitization: قواعد اعتبارسنجی را بر اساس نوع داده و محدودهٔ مجاز تعریف کنید.", "Input Sanitization: اعتبارسنجی را از پاک‌سازی جدا نگه دارید و خروجی را در زمان نمایش escape کنید.", "تمرین کاربردی: یک فرم ثبت‌نام را با filter_var و بررسی طول و ایمیل اعتبارسنجی کنید و خطاها را جمع‌آوری نمایید."],
        "<?php\n// PHP lesson 698: Input Sanitization\n$input = '  <b>PHP</b>  ';\necho trim(strip_tags($input));",
        "خروجی نمونه:\nPHP\nنکته: نمونهٔ درس «Input Sanitization» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای داده‌های ذخیره‌شده اصل داده را حفظ کنید و در زمان نمایش با htmlspecialchars از XSS جلوگیری کنید.",
        "php");

    add(699,
        "Output Escaping",
        "این درس به موضوع «Output Escaping» در بخش اعتبارسنجی و فیلترگذاری می‌پردازد. اعتبارسنجی سمت کلاینت و سرور، الزامی و خالی، طول و عدد و ایمیل و URL و تاریخ و رمز عبور، قوانین سفارشی، sanitize، escape خروجی، filter_var و filter_input و filter_var_array و فیلترهای سفارشی و مدیریت خطا را یاد می‌گیرید.",
        ["Output Escaping: قواعد اعتبارسنجی را بر اساس نوع داده و محدودهٔ مجاز تعریف کنید.", "Output Escaping: اعتبارسنجی را از پاک‌سازی جدا نگه دارید و خروجی را در زمان نمایش escape کنید.", "تمرین کاربردی: یک فرم ثبت‌نام را با filter_var و بررسی طول و ایمیل اعتبارسنجی کنید و خطاها را جمع‌آوری نمایید."],
        "<?php\n// PHP lesson 699: Output Escaping\n$comment = '<script>alert(1)</script>';\necho htmlspecialchars($comment, ENT_QUOTES, 'UTF-8');",
        "خروجی نمونه:\n&lt;script&gt;alert(1)&lt;/script&gt;\nنکته: نمونهٔ درس «Output Escaping» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای داده‌های ذخیره‌شده اصل داده را حفظ کنید و در زمان نمایش با htmlspecialchars از XSS جلوگیری کنید.",
        "php");

    add(700,
        "Filter Extension",
        "این درس به موضوع «Filter Extension» در بخش اعتبارسنجی و فیلترگذاری می‌پردازد. اعتبارسنجی سمت کلاینت و سرور، الزامی و خالی، طول و عدد و ایمیل و URL و تاریخ و رمز عبور، قوانین سفارشی، sanitize، escape خروجی، filter_var و filter_input و filter_var_array و فیلترهای سفارشی و مدیریت خطا را یاد می‌گیرید.",
        ["Filter Extension: قواعد اعتبارسنجی را بر اساس نوع داده و محدودهٔ مجاز تعریف کنید.", "Filter Extension: اعتبارسنجی را از پاک‌سازی جدا نگه دارید و خروجی را در زمان نمایش escape کنید.", "تمرین کاربردی: یک فرم ثبت‌نام را با filter_var و بررسی طول و ایمیل اعتبارسنجی کنید و خطاها را جمع‌آوری نمایید."],
        "<?php\n// PHP lesson 700: Filter Extension\n$filters = ['FILTER_VALIDATE_EMAIL', 'FILTER_VALIDATE_INT', 'FILTER_SANITIZE_STRING'];\necho count($filters) . ' common filters';",
        "خروجی نمونه:\n3 common filters\nنکته: نمونهٔ درس «Filter Extension» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای داده‌های ذخیره‌شده اصل داده را حفظ کنید و در زمان نمایش با htmlspecialchars از XSS جلوگیری کنید.",
        "php");

    add(701,
        "filter_var()",
        "این درس به موضوع «filter_var()» در بخش اعتبارسنجی و فیلترگذاری می‌پردازد. اعتبارسنجی سمت کلاینت و سرور، الزامی و خالی، طول و عدد و ایمیل و URL و تاریخ و رمز عبور، قوانین سفارشی، sanitize، escape خروجی، filter_var و filter_input و filter_var_array و فیلترهای سفارشی و مدیریت خطا را یاد می‌گیرید.",
        ["filter_var(): قواعد اعتبارسنجی را بر اساس نوع داده و محدودهٔ مجاز تعریف کنید.", "filter_var(): اعتبارسنجی را از پاک‌سازی جدا نگه دارید و خروجی را در زمان نمایش escape کنید.", "تمرین کاربردی: یک فرم ثبت‌نام را با filter_var و بررسی طول و ایمیل اعتبارسنجی کنید و خطاها را جمع‌آوری نمایید."],
        "<?php\n// PHP lesson 701: filter_var()\nvar_export(filter_var('42', FILTER_VALIDATE_INT));\necho PHP_EOL;\nvar_export(filter_var('abc', FILTER_VALIDATE_INT));",
        "خروجی نمونه:\n42\nfalse\nنکته: نمونهٔ درس «filter_var()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای داده‌های ذخیره‌شده اصل داده را حفظ کنید و در زمان نمایش با htmlspecialchars از XSS جلوگیری کنید.",
        "php");

    add(702,
        "filter_input()",
        "این درس به موضوع «filter_input()» در بخش اعتبارسنجی و فیلترگذاری می‌پردازد. اعتبارسنجی سمت کلاینت و سرور، الزامی و خالی، طول و عدد و ایمیل و URL و تاریخ و رمز عبور، قوانین سفارشی، sanitize، escape خروجی، filter_var و filter_input و filter_var_array و فیلترهای سفارشی و مدیریت خطا را یاد می‌گیرید.",
        ["filter_input(): قواعد اعتبارسنجی را بر اساس نوع داده و محدودهٔ مجاز تعریف کنید.", "filter_input(): اعتبارسنجی را از پاک‌سازی جدا نگه دارید و خروجی را در زمان نمایش escape کنید.", "تمرین کاربردی: یک فرم ثبت‌نام را با filter_var و بررسی طول و ایمیل اعتبارسنجی کنید و خطاها را جمع‌آوری نمایید."],
        "<?php\n// PHP lesson 702: filter_input()\n$_GET['age'] = '25';\n$age = filter_input(INPUT_GET, 'age', FILTER_VALIDATE_INT);\necho $age !== null && $age !== false ? 'Age: ' . $age : 'Invalid input';",
        "خروجی نمونه:\nAge: 25\nنکته: نمونهٔ درس «filter_input()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای داده‌های ذخیره‌شده اصل داده را حفظ کنید و در زمان نمایش با htmlspecialchars از XSS جلوگیری کنید.",
        "php");

    add(703,
        "filter_var_array()",
        "این درس به موضوع «filter_var_array()» در بخش اعتبارسنجی و فیلترگذاری می‌پردازد. اعتبارسنجی سمت کلاینت و سرور، الزامی و خالی، طول و عدد و ایمیل و URL و تاریخ و رمز عبور، قوانین سفارشی، sanitize، escape خروجی، filter_var و filter_input و filter_var_array و فیلترهای سفارشی و مدیریت خطا را یاد می‌گیرید.",
        ["filter_var_array(): قواعد اعتبارسنجی را بر اساس نوع داده و محدودهٔ مجاز تعریف کنید.", "filter_var_array(): اعتبارسنجی را از پاک‌سازی جدا نگه دارید و خروجی را در زمان نمایش escape کنید.", "تمرین کاربردی: یک فرم ثبت‌نام را با filter_var و بررسی طول و ایمیل اعتبارسنجی کنید و خطاها را جمع‌آوری نمایید."],
        "<?php\n// PHP lesson 703: filter_var_array()\n$data = ['email' => 'user@example.com', 'age' => '30'];\n$result = filter_var_array($data, ['email' => FILTER_VALIDATE_EMAIL, 'age' => FILTER_VALIDATE_INT]);\necho $result['email'] . ' / ' . $result['age'];",
        "خروجی نمونه:\nuser@example.com / 30\nنکته: نمونهٔ درس «filter_var_array()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای داده‌های ذخیره‌شده اصل داده را حفظ کنید و در زمان نمایش با htmlspecialchars از XSS جلوگیری کنید.",
        "php");

    add(704,
        "filter_input_array()",
        "این درس به موضوع «filter_input_array()» در بخش اعتبارسنجی و فیلترگذاری می‌پردازد. اعتبارسنجی سمت کلاینت و سرور، الزامی و خالی، طول و عدد و ایمیل و URL و تاریخ و رمز عبور، قوانین سفارشی، sanitize، escape خروجی، filter_var و filter_input و filter_var_array و فیلترهای سفارشی و مدیریت خطا را یاد می‌گیرید.",
        ["filter_input_array(): قواعد اعتبارسنجی را بر اساس نوع داده و محدودهٔ مجاز تعریف کنید.", "filter_input_array(): اعتبارسنجی را از پاک‌سازی جدا نگه دارید و خروجی را در زمان نمایش escape کنید.", "تمرین کاربردی: یک فرم ثبت‌نام را با filter_var و بررسی طول و ایمیل اعتبارسنجی کنید و خطاها را جمع‌آوری نمایید."],
        "<?php\n// PHP lesson 704: filter_input_array()\n$filters = ['email' => FILTER_VALIDATE_EMAIL, 'age' => FILTER_VALIDATE_INT];\n$data = filter_input_array(INPUT_POST, $filters);\necho is_array($data) ? 'Input filtered' : 'No input';",
        "خروجی نمونه:\nNo input\nنکته: نمونهٔ درس «filter_input_array()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای داده‌های ذخیره‌شده اصل داده را حفظ کنید و در زمان نمایش با htmlspecialchars از XSS جلوگیری کنید.",
        "php");

    add(705,
        "Filter Validation",
        "این درس به موضوع «Filter Validation» در بخش اعتبارسنجی و فیلترگذاری می‌پردازد. اعتبارسنجی سمت کلاینت و سرور، الزامی و خالی، طول و عدد و ایمیل و URL و تاریخ و رمز عبور، قوانین سفارشی، sanitize، escape خروجی، filter_var و filter_input و filter_var_array و فیلترهای سفارشی و مدیریت خطا را یاد می‌گیرید.",
        ["Filter Validation: قواعد اعتبارسنجی را بر اساس نوع داده و محدودهٔ مجاز تعریف کنید.", "Filter Validation: اعتبارسنجی را از پاک‌سازی جدا نگه دارید و خروجی را در زمان نمایش escape کنید.", "تمرین کاربردی: یک فرم ثبت‌نام را با filter_var و بررسی طول و ایمیل اعتبارسنجی کنید و خطاها را جمع‌آوری نمایید."],
        "<?php\n// PHP lesson 705: Filter Validation\n$result = filter_var('not-an-email', FILTER_VALIDATE_EMAIL);\necho $result === false ? 'Validation failed' : 'Validation passed';",
        "خروجی نمونه:\nValidation failed\nنکته: نمونهٔ درس «Filter Validation» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای داده‌های ذخیره‌شده اصل داده را حفظ کنید و در زمان نمایش با htmlspecialchars از XSS جلوگیری کنید.",
        "php");

    add(706,
        "Filter Sanitization",
        "این درس به موضوع «Filter Sanitization» در بخش اعتبارسنجی و فیلترگذاری می‌پردازد. اعتبارسنجی سمت کلاینت و سرور، الزامی و خالی، طول و عدد و ایمیل و URL و تاریخ و رمز عبور، قوانین سفارشی، sanitize، escape خروجی، filter_var و filter_input و filter_var_array و فیلترهای سفارشی و مدیریت خطا را یاد می‌گیرید.",
        ["Filter Sanitization: قواعد اعتبارسنجی را بر اساس نوع داده و محدودهٔ مجاز تعریف کنید.", "Filter Sanitization: اعتبارسنجی را از پاک‌سازی جدا نگه دارید و خروجی را در زمان نمایش escape کنید.", "تمرین کاربردی: یک فرم ثبت‌نام را با filter_var و بررسی طول و ایمیل اعتبارسنجی کنید و خطاها را جمع‌آوری نمایید."],
        "<?php\n// PHP lesson 706: Filter Sanitization\necho filter_var('abc123def', FILTER_SANITIZE_NUMBER_INT) . PHP_EOL;\necho filter_var('user@example.com', FILTER_SANITIZE_EMAIL);",
        "خروجی نمونه:\n123\nuser@example.com\nنکته: نمونهٔ درس «Filter Sanitization» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای داده‌های ذخیره‌شده اصل داده را حفظ کنید و در زمان نمایش با htmlspecialchars از XSS جلوگیری کنید.",
        "php");

    add(707,
        "Custom Filters",
        "این درس به موضوع «Custom Filters» در بخش اعتبارسنجی و فیلترگذاری می‌پردازد. اعتبارسنجی سمت کلاینت و سرور، الزامی و خالی، طول و عدد و ایمیل و URL و تاریخ و رمز عبور، قوانین سفارشی، sanitize، escape خروجی، filter_var و filter_input و filter_var_array و فیلترهای سفارشی و مدیریت خطا را یاد می‌گیرید.",
        ["Custom Filters: قواعد اعتبارسنجی را بر اساس نوع داده و محدودهٔ مجاز تعریف کنید.", "Custom Filters: اعتبارسنجی را از پاک‌سازی جدا نگه دارید و خروجی را در زمان نمایش escape کنید.", "تمرین کاربردی: یک فرم ثبت‌نام را با filter_var و بررسی طول و ایمیل اعتبارسنجی کنید و خطاها را جمع‌آوری نمایید."],
        "<?php\n// PHP lesson 707: Custom Filters\n$result = filter_var('php', FILTER_CALLBACK, ['options' => fn($value) => ucfirst($value)]);\necho $result;",
        "خروجی نمونه:\nPhp\nنکته: نمونهٔ درس «Custom Filters» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای داده‌های ذخیره‌شده اصل داده را حفظ کنید و در زمان نمایش با htmlspecialchars از XSS جلوگیری کنید.",
        "php");

    add(708,
        "Validation Error Handling",
        "این درس به موضوع «Validation Error Handling» در بخش اعتبارسنجی و فیلترگذاری می‌پردازد. اعتبارسنجی سمت کلاینت و سرور، الزامی و خالی، طول و عدد و ایمیل و URL و تاریخ و رمز عبور، قوانین سفارشی، sanitize، escape خروجی، filter_var و filter_input و filter_var_array و فیلترهای سفارشی و مدیریت خطا را یاد می‌گیرید.",
        ["Validation Error Handling: قواعد اعتبارسنجی را بر اساس نوع داده و محدودهٔ مجاز تعریف کنید.", "Validation Error Handling: اعتبارسنجی را از پاک‌سازی جدا نگه دارید و خروجی را در زمان نمایش escape کنید.", "تمرین کاربردی: یک فرم ثبت‌نام را با filter_var و بررسی طول و ایمیل اعتبارسنجی کنید و خطاها را جمع‌آوری نمایید."],
        "<?php\n// PHP lesson 708: Validation Error Handling\n$errors = [];\n$email = 'bad';\nif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {\n    $errors['email'] = 'Invalid email';\n}\necho count($errors) . ' error: ' . $errors['email'];",
        "خروجی نمونه:\n1 error: Invalid email\nنکته: نمونهٔ درس «Validation Error Handling» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای داده‌های ذخیره‌شده اصل داده را حفظ کنید و در زمان نمایش با htmlspecialchars از XSS جلوگیری کنید.",
        "php");

    add(709,
        "Form Security",
        "این درس به موضوع «Form Security» در بخش اعتبارسنجی و فیلترگذاری می‌پردازد. اعتبارسنجی سمت کلاینت و سرور، الزامی و خالی، طول و عدد و ایمیل و URL و تاریخ و رمز عبور، قوانین سفارشی، sanitize، escape خروجی، filter_var و filter_input و filter_var_array و فیلترهای سفارشی و مدیریت خطا را یاد می‌گیرید.",
        ["Form Security: قواعد اعتبارسنجی را بر اساس نوع داده و محدودهٔ مجاز تعریف کنید.", "Form Security: اعتبارسنجی را از پاک‌سازی جدا نگه دارید و خروجی را در زمان نمایش escape کنید.", "تمرین کاربردی: یک فرم ثبت‌نام را با filter_var و بررسی طول و ایمیل اعتبارسنجی کنید و خطاها را جمع‌آوری نمایید."],
        "<?php\n// PHP lesson 709: Form Security\n$sessionToken = bin2hex(random_bytes(16));\n$submittedToken = $sessionToken;\necho hash_equals($sessionToken, $submittedToken) ? 'CSRF token valid' : 'CSRF token invalid';",
        "خروجی نمونه:\nCSRF token valid\nنکته: نمونهٔ درس «Form Security» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای داده‌های ذخیره‌شده اصل داده را حفظ کنید و در زمان نمایش با htmlspecialchars از XSS جلوگیری کنید.",
        "php");

    add(710,
        "Input Validation Best Practices",
        "این درس به موضوع «Input Validation Best Practices» در بخش اعتبارسنجی و فیلترگذاری می‌پردازد. اعتبارسنجی سمت کلاینت و سرور، الزامی و خالی، طول و عدد و ایمیل و URL و تاریخ و رمز عبور، قوانین سفارشی، sanitize، escape خروجی، filter_var و filter_input و filter_var_array و فیلترهای سفارشی و مدیریت خطا را یاد می‌گیرید.",
        ["Input Validation Best Practices: قواعد اعتبارسنجی را بر اساس نوع داده و محدودهٔ مجاز تعریف کنید.", "Input Validation Best Practices: اعتبارسنجی را از پاک‌سازی جدا نگه دارید و خروجی را در زمان نمایش escape کنید.", "تمرین کاربردی: یک فرم ثبت‌نام را با filter_var و بررسی طول و ایمیل اعتبارسنجی کنید و خطاها را جمع‌آوری نمایید."],
        "<?php\n// PHP lesson 710: Input Validation Best Practices\n$input = '  <b>Hello</b>  ';\n$clean = trim(strip_tags($input));\necho htmlspecialchars($clean, ENT_QUOTES, 'UTF-8');",
        "خروجی نمونه:\nHello\nنکته: نمونهٔ درس «Input Validation Best Practices» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای داده‌های ذخیره‌شده اصل داده را حفظ کنید و در زمان نمایش با htmlspecialchars از XSS جلوگیری کنید.",
        "php");

})();
