(function () {
    const add = phpGroup("45. PHP Email and Other Extensions");

    add(1071,
        "Introduction to Email",
        "این درس به موضوع «Introduction to Email» در بخش ایمیل و افزونه‌های دیگر می‌پردازد. ایمیل و mail و هدرها و نوع محتوا و HTML و پیوست و SMTP و PHPMailer و Symfony Mailer و اعتبارسنجی و امنیت ایمیل، پردازش تصویر با GD و Imagick، PDF، فشرده‌سازی ZipArchive و gzip، رمزنگاری OpenSSL و Sodium، Intl و mbstring و مدیریت افزونه‌ها را یاد می‌گیرید.",
        ["Introduction to Email: افزونهٔ موردنیاز و محدودیت‌های محیط را قبل از استفاده بررسی کنید.", "Introduction to Email: برای ارسال ایمیل از SMTP معتبر و کتابخانهٔ بالغ استفاده کنید و ورودی تصویر یا آرشیو را اعتبارسنجی نمایید.", "تمرین کاربردی: یک ایمیل HTML با هدرهای امن و یک تصویر یا آرشیو را با بررسی خطا در محیط آزمایشی پردازش کنید."],
        "<?php\n// PHP lesson 1071: Introduction to Email\n$to = 'user@example.com';\n$subject = 'Hello';\necho 'Prepared email to ' . $to . ' with subject: ' . $subject;",
        "خروجی نمونه:\nPrepared email to user@example.com with subject: Hello\nنکته: نمونهٔ درس «Introduction to Email» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فایل‌های آپلودی و ورودی تصاویر را با محدودیت اندازه و نوع پردازش کنید و برای رمزنگاری از APIهای استاندارد و مدیریت کلید استفاده نمایید.",
        "php");

    add(1072,
        "mail() Function",
        "این درس به موضوع «mail() Function» در بخش ایمیل و افزونه‌های دیگر می‌پردازد. ایمیل و mail و هدرها و نوع محتوا و HTML و پیوست و SMTP و PHPMailer و Symfony Mailer و اعتبارسنجی و امنیت ایمیل، پردازش تصویر با GD و Imagick، PDF، فشرده‌سازی ZipArchive و gzip، رمزنگاری OpenSSL و Sodium، Intl و mbstring و مدیریت افزونه‌ها را یاد می‌گیرید.",
        ["mail() Function: افزونهٔ موردنیاز و محدودیت‌های محیط را قبل از استفاده بررسی کنید.", "mail() Function: برای ارسال ایمیل از SMTP معتبر و کتابخانهٔ بالغ استفاده کنید و ورودی تصویر یا آرشیو را اعتبارسنجی نمایید.", "تمرین کاربردی: یک ایمیل HTML با هدرهای امن و یک تصویر یا آرشیو را با بررسی خطا در محیط آزمایشی پردازش کنید."],
        "<?php\n// PHP lesson 1072: mail() Function\n$sent = mail('user@example.com', 'Test', 'Hello');\necho $sent ? 'Mail accepted' : 'Mail failed';",
        "خروجی نمونه:\nMail accepted\nنکته: نمونهٔ درس «mail() Function» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فایل‌های آپلودی و ورودی تصاویر را با محدودیت اندازه و نوع پردازش کنید و برای رمزنگاری از APIهای استاندارد و مدیریت کلید استفاده نمایید.",
        "php");

    add(1073,
        "Email Headers",
        "این درس به موضوع «Email Headers» در بخش ایمیل و افزونه‌های دیگر می‌پردازد. ایمیل و mail و هدرها و نوع محتوا و HTML و پیوست و SMTP و PHPMailer و Symfony Mailer و اعتبارسنجی و امنیت ایمیل، پردازش تصویر با GD و Imagick، PDF، فشرده‌سازی ZipArchive و gzip، رمزنگاری OpenSSL و Sodium، Intl و mbstring و مدیریت افزونه‌ها را یاد می‌گیرید.",
        ["Email Headers: افزونهٔ موردنیاز و محدودیت‌های محیط را قبل از استفاده بررسی کنید.", "Email Headers: برای ارسال ایمیل از SMTP معتبر و کتابخانهٔ بالغ استفاده کنید و ورودی تصویر یا آرشیو را اعتبارسنجی نمایید.", "تمرین کاربردی: یک ایمیل HTML با هدرهای امن و یک تصویر یا آرشیو را با بررسی خطا در محیط آزمایشی پردازش کنید."],
        "<?php\n// PHP lesson 1073: Email Headers\n$headers = ['From' => 'no-reply@example.com', 'Reply-To' => 'support@example.com'];\nforeach ($headers as $key => $value) { echo $key . ': ' . $value . PHP_EOL; }",
        "خروجی نمونه:\nFrom: no-reply@example.com\nReply-To: support@example.com\nنکته: نمونهٔ درس «Email Headers» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فایل‌های آپلودی و ورودی تصاویر را با محدودیت اندازه و نوع پردازش کنید و برای رمزنگاری از APIهای استاندارد و مدیریت کلید استفاده نمایید.",
        "php");

    add(1074,
        "Email Content Types",
        "این درس به موضوع «Email Content Types» در بخش ایمیل و افزونه‌های دیگر می‌پردازد. ایمیل و mail و هدرها و نوع محتوا و HTML و پیوست و SMTP و PHPMailer و Symfony Mailer و اعتبارسنجی و امنیت ایمیل، پردازش تصویر با GD و Imagick، PDF، فشرده‌سازی ZipArchive و gzip، رمزنگاری OpenSSL و Sodium، Intl و mbstring و مدیریت افزونه‌ها را یاد می‌گیرید.",
        ["Email Content Types: افزونهٔ موردنیاز و محدودیت‌های محیط را قبل از استفاده بررسی کنید.", "Email Content Types: برای ارسال ایمیل از SMTP معتبر و کتابخانهٔ بالغ استفاده کنید و ورودی تصویر یا آرشیو را اعتبارسنجی نمایید.", "تمرین کاربردی: یک ایمیل HTML با هدرهای امن و یک تصویر یا آرشیو را با بررسی خطا در محیط آزمایشی پردازش کنید."],
        "<?php\n// PHP lesson 1074: Email Content Types\n$contentType = 'text/html; charset=UTF-8';\necho str_contains($contentType, 'text/html') ? 'HTML content type' : 'Plain text';",
        "خروجی نمونه:\nHTML content type\nنکته: نمونهٔ درس «Email Content Types» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فایل‌های آپلودی و ورودی تصاویر را با محدودیت اندازه و نوع پردازش کنید و برای رمزنگاری از APIهای استاندارد و مدیریت کلید استفاده نمایید.",
        "php");

    add(1075,
        "HTML Emails",
        "این درس به موضوع «HTML Emails» در بخش ایمیل و افزونه‌های دیگر می‌پردازد. ایمیل و mail و هدرها و نوع محتوا و HTML و پیوست و SMTP و PHPMailer و Symfony Mailer و اعتبارسنجی و امنیت ایمیل، پردازش تصویر با GD و Imagick، PDF، فشرده‌سازی ZipArchive و gzip، رمزنگاری OpenSSL و Sodium، Intl و mbstring و مدیریت افزونه‌ها را یاد می‌گیرید.",
        ["HTML Emails: افزونهٔ موردنیاز و محدودیت‌های محیط را قبل از استفاده بررسی کنید.", "HTML Emails: برای ارسال ایمیل از SMTP معتبر و کتابخانهٔ بالغ استفاده کنید و ورودی تصویر یا آرشیو را اعتبارسنجی نمایید.", "تمرین کاربردی: یک ایمیل HTML با هدرهای امن و یک تصویر یا آرشیو را با بررسی خطا در محیط آزمایشی پردازش کنید."],
        "<?php\n// PHP lesson 1075: HTML Emails\n$body = '<h1>Hello</h1><p>Welcome to PHP mail</p>';\necho trim(str_replace(['<h1>', '</h1>', '<p>', '</p>'], ['', ' ', '', ''], $body));",
        "خروجی نمونه:\nHello Welcome to PHP mail\nنکته: نمونهٔ درس «HTML Emails» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فایل‌های آپلودی و ورودی تصاویر را با محدودیت اندازه و نوع پردازش کنید و برای رمزنگاری از APIهای استاندارد و مدیریت کلید استفاده نمایید.",
        "php");

    add(1076,
        "Email Attachments",
        "این درس به موضوع «Email Attachments» در بخش ایمیل و افزونه‌های دیگر می‌پردازد. ایمیل و mail و هدرها و نوع محتوا و HTML و پیوست و SMTP و PHPMailer و Symfony Mailer و اعتبارسنجی و امنیت ایمیل، پردازش تصویر با GD و Imagick، PDF، فشرده‌سازی ZipArchive و gzip، رمزنگاری OpenSSL و Sodium، Intl و mbstring و مدیریت افزونه‌ها را یاد می‌گیرید.",
        ["Email Attachments: افزونهٔ موردنیاز و محدودیت‌های محیط را قبل از استفاده بررسی کنید.", "Email Attachments: برای ارسال ایمیل از SMTP معتبر و کتابخانهٔ بالغ استفاده کنید و ورودی تصویر یا آرشیو را اعتبارسنجی نمایید.", "تمرین کاربردی: یک ایمیل HTML با هدرهای امن و یک تصویر یا آرشیو را با بررسی خطا در محیط آزمایشی پردازش کنید."],
        "<?php\n// PHP lesson 1076: Email Attachments\n$boundary = 'mixed_' . bin2hex(random_bytes(4));\n$header = 'Content-Type: multipart/mixed; boundary=' . $boundary;\necho str_starts_with($header, 'Content-Type: multipart/mixed') ? 'Attachment boundary ready' : 'Invalid';",
        "خروجی نمونه:\nAttachment boundary ready\nنکته: نمونهٔ درس «Email Attachments» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فایل‌های آپلودی و ورودی تصاویر را با محدودیت اندازه و نوع پردازش کنید و برای رمزنگاری از APIهای استاندارد و مدیریت کلید استفاده نمایید.",
        "php");

    add(1077,
        "SMTP Fundamentals",
        "این درس به موضوع «SMTP Fundamentals» در بخش ایمیل و افزونه‌های دیگر می‌پردازد. ایمیل و mail و هدرها و نوع محتوا و HTML و پیوست و SMTP و PHPMailer و Symfony Mailer و اعتبارسنجی و امنیت ایمیل، پردازش تصویر با GD و Imagick، PDF، فشرده‌سازی ZipArchive و gzip، رمزنگاری OpenSSL و Sodium، Intl و mbstring و مدیریت افزونه‌ها را یاد می‌گیرید.",
        ["SMTP Fundamentals: افزونهٔ موردنیاز و محدودیت‌های محیط را قبل از استفاده بررسی کنید.", "SMTP Fundamentals: برای ارسال ایمیل از SMTP معتبر و کتابخانهٔ بالغ استفاده کنید و ورودی تصویر یا آرشیو را اعتبارسنجی نمایید.", "تمرین کاربردی: یک ایمیل HTML با هدرهای امن و یک تصویر یا آرشیو را با بررسی خطا در محیط آزمایشی پردازش کنید."],
        "<?php\n// PHP lesson 1077: SMTP Fundamentals\n$smtp = ['host' => 'smtp.example.com', 'port' => 587, 'encryption' => 'tls'];\necho $smtp['host'] . ':' . $smtp['port'] . ' via ' . $smtp['encryption'];",
        "خروجی نمونه:\nsmtp.example.com:587 via tls\nنکته: نمونهٔ درس «SMTP Fundamentals» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فایل‌های آپلودی و ورودی تصاویر را با محدودیت اندازه و نوع پردازش کنید و برای رمزنگاری از APIهای استاندارد و مدیریت کلید استفاده نمایید.",
        "php");

    add(1078,
        "PHPMailer",
        "این درس به موضوع «PHPMailer» در بخش ایمیل و افزونه‌های دیگر می‌پردازد. ایمیل و mail و هدرها و نوع محتوا و HTML و پیوست و SMTP و PHPMailer و Symfony Mailer و اعتبارسنجی و امنیت ایمیل، پردازش تصویر با GD و Imagick، PDF، فشرده‌سازی ZipArchive و gzip، رمزنگاری OpenSSL و Sodium، Intl و mbstring و مدیریت افزونه‌ها را یاد می‌گیرید.",
        ["PHPMailer: افزونهٔ موردنیاز و محدودیت‌های محیط را قبل از استفاده بررسی کنید.", "PHPMailer: برای ارسال ایمیل از SMTP معتبر و کتابخانهٔ بالغ استفاده کنید و ورودی تصویر یا آرشیو را اعتبارسنجی نمایید.", "تمرین کاربردی: یک ایمیل HTML با هدرهای امن و یک تصویر یا آرشیو را با بررسی خطا در محیط آزمایشی پردازش کنید."],
        "<?php\n// PHP lesson 1078: PHPMailer\n// پس از نصب با Composer:\n// use PHPMailer\\PHPMailer\\PHPMailer;\n$mail = new PHPMailer(true);\n$mail->isSMTP();\n$mail->Host = 'smtp.example.com';\n$mail->Subject = 'Hello';\n$mail->Body = 'Message body';\necho 'PHPMailer configured';",
        "خروجی نمونه:\nPHPMailer configured\nنکته: نمونهٔ درس «PHPMailer» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فایل‌های آپلودی و ورودی تصاویر را با محدودیت اندازه و نوع پردازش کنید و برای رمزنگاری از APIهای استاندارد و مدیریت کلید استفاده نمایید.",
        "php");

    add(1079,
        "Symfony Mailer",
        "این درس به موضوع «Symfony Mailer» در بخش ایمیل و افزونه‌های دیگر می‌پردازد. ایمیل و mail و هدرها و نوع محتوا و HTML و پیوست و SMTP و PHPMailer و Symfony Mailer و اعتبارسنجی و امنیت ایمیل، پردازش تصویر با GD و Imagick، PDF، فشرده‌سازی ZipArchive و gzip، رمزنگاری OpenSSL و Sodium، Intl و mbstring و مدیریت افزونه‌ها را یاد می‌گیرید.",
        ["Symfony Mailer: افزونهٔ موردنیاز و محدودیت‌های محیط را قبل از استفاده بررسی کنید.", "Symfony Mailer: برای ارسال ایمیل از SMTP معتبر و کتابخانهٔ بالغ استفاده کنید و ورودی تصویر یا آرشیو را اعتبارسنجی نمایید.", "تمرین کاربردی: یک ایمیل HTML با هدرهای امن و یک تصویر یا آرشیو را با بررسی خطا در محیط آزمایشی پردازش کنید."],
        "<?php\n// PHP lesson 1079: Symfony Mailer\n// پس از نصب symfony/mailer:\n$email = (new Symfony\\Component\\Mime\\Email())\n    ->from('no-reply@example.com')\n    ->to('user@example.com')\n    ->subject('Hello')\n    ->text('Message body');\necho $email->getSubject();",
        "خروجی نمونه:\nHello\nنکته: نمونهٔ درس «Symfony Mailer» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فایل‌های آپلودی و ورودی تصاویر را با محدودیت اندازه و نوع پردازش کنید و برای رمزنگاری از APIهای استاندارد و مدیریت کلید استفاده نمایید.",
        "php");

    add(1080,
        "Email Validation",
        "این درس به موضوع «Email Validation» در بخش ایمیل و افزونه‌های دیگر می‌پردازد. ایمیل و mail و هدرها و نوع محتوا و HTML و پیوست و SMTP و PHPMailer و Symfony Mailer و اعتبارسنجی و امنیت ایمیل، پردازش تصویر با GD و Imagick، PDF، فشرده‌سازی ZipArchive و gzip، رمزنگاری OpenSSL و Sodium، Intl و mbstring و مدیریت افزونه‌ها را یاد می‌گیرید.",
        ["Email Validation: افزونهٔ موردنیاز و محدودیت‌های محیط را قبل از استفاده بررسی کنید.", "Email Validation: برای ارسال ایمیل از SMTP معتبر و کتابخانهٔ بالغ استفاده کنید و ورودی تصویر یا آرشیو را اعتبارسنجی نمایید.", "تمرین کاربردی: یک ایمیل HTML با هدرهای امن و یک تصویر یا آرشیو را با بررسی خطا در محیط آزمایشی پردازش کنید."],
        "<?php\n// PHP lesson 1080: Email Validation\n$email = 'user@example.com';\necho filter_var($email, FILTER_VALIDATE_EMAIL) ? 'Valid email' : 'Invalid email';",
        "خروجی نمونه:\nValid email\nنکته: نمونهٔ درس «Email Validation» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فایل‌های آپلودی و ورودی تصاویر را با محدودیت اندازه و نوع پردازش کنید و برای رمزنگاری از APIهای استاندارد و مدیریت کلید استفاده نمایید.",
        "php");

    add(1081,
        "Email Security",
        "این درس به موضوع «Email Security» در بخش ایمیل و افزونه‌های دیگر می‌پردازد. ایمیل و mail و هدرها و نوع محتوا و HTML و پیوست و SMTP و PHPMailer و Symfony Mailer و اعتبارسنجی و امنیت ایمیل، پردازش تصویر با GD و Imagick، PDF، فشرده‌سازی ZipArchive و gzip، رمزنگاری OpenSSL و Sodium، Intl و mbstring و مدیریت افزونه‌ها را یاد می‌گیرید.",
        ["Email Security: افزونهٔ موردنیاز و محدودیت‌های محیط را قبل از استفاده بررسی کنید.", "Email Security: برای ارسال ایمیل از SMTP معتبر و کتابخانهٔ بالغ استفاده کنید و ورودی تصویر یا آرشیو را اعتبارسنجی نمایید.", "تمرین کاربردی: یک ایمیل HTML با هدرهای امن و یک تصویر یا آرشیو را با بررسی خطا در محیط آزمایشی پردازش کنید."],
        "<?php\n// PHP lesson 1081: Email Security\n$subject = 'Contact form';\n$body = 'Hello';\necho preg_match('/[\\r\\n]/', $subject) ? 'Header injection blocked' : 'Headers safe';",
        "خروجی نمونه:\nHeaders safe\nنکته: نمونهٔ درس «Email Security» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فایل‌های آپلودی و ورودی تصاویر را با محدودیت اندازه و نوع پردازش کنید و برای رمزنگاری از APIهای استاندارد و مدیریت کلید استفاده نمایید.",
        "php");

    add(1082,
        "Image Processing",
        "این درس به موضوع «Image Processing» در بخش ایمیل و افزونه‌های دیگر می‌پردازد. ایمیل و mail و هدرها و نوع محتوا و HTML و پیوست و SMTP و PHPMailer و Symfony Mailer و اعتبارسنجی و امنیت ایمیل، پردازش تصویر با GD و Imagick، PDF، فشرده‌سازی ZipArchive و gzip، رمزنگاری OpenSSL و Sodium، Intl و mbstring و مدیریت افزونه‌ها را یاد می‌گیرید.",
        ["Image Processing: افزونهٔ موردنیاز و محدودیت‌های محیط را قبل از استفاده بررسی کنید.", "Image Processing: برای ارسال ایمیل از SMTP معتبر و کتابخانهٔ بالغ استفاده کنید و ورودی تصویر یا آرشیو را اعتبارسنجی نمایید.", "تمرین کاربردی: یک ایمیل HTML با هدرهای امن و یک تصویر یا آرشیو را با بررسی خطا در محیط آزمایشی پردازش کنید."],
        "<?php\n// PHP lesson 1082: Image Processing\necho 'GD functions available: ' . (function_exists('imagecreatetruecolor') ? 'yes' : 'no');",
        "خروجی نمونه:\nGD functions available: yes\nنکته: نمونهٔ درس «Image Processing» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فایل‌های آپلودی و ورودی تصاویر را با محدودیت اندازه و نوع پردازش کنید و برای رمزنگاری از APIهای استاندارد و مدیریت کلید استفاده نمایید.",
        "php");

    add(1083,
        "GD Extension",
        "این درس به موضوع «GD Extension» در بخش ایمیل و افزونه‌های دیگر می‌پردازد. ایمیل و mail و هدرها و نوع محتوا و HTML و پیوست و SMTP و PHPMailer و Symfony Mailer و اعتبارسنجی و امنیت ایمیل، پردازش تصویر با GD و Imagick، PDF، فشرده‌سازی ZipArchive و gzip، رمزنگاری OpenSSL و Sodium، Intl و mbstring و مدیریت افزونه‌ها را یاد می‌گیرید.",
        ["GD Extension: افزونهٔ موردنیاز و محدودیت‌های محیط را قبل از استفاده بررسی کنید.", "GD Extension: برای ارسال ایمیل از SMTP معتبر و کتابخانهٔ بالغ استفاده کنید و ورودی تصویر یا آرشیو را اعتبارسنجی نمایید.", "تمرین کاربردی: یک ایمیل HTML با هدرهای امن و یک تصویر یا آرشیو را با بررسی خطا در محیط آزمایشی پردازش کنید."],
        "<?php\n// PHP lesson 1083: GD Extension\n$info = gd_info();\necho isset($info['GD Version']) ? 'GD extension loaded' : 'GD missing';",
        "خروجی نمونه:\nGD extension loaded\nنکته: نمونهٔ درس «GD Extension» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فایل‌های آپلودی و ورودی تصاویر را با محدودیت اندازه و نوع پردازش کنید و برای رمزنگاری از APIهای استاندارد و مدیریت کلید استفاده نمایید.",
        "php");

    add(1084,
        "Imagick Extension",
        "این درس به موضوع «Imagick Extension» در بخش ایمیل و افزونه‌های دیگر می‌پردازد. ایمیل و mail و هدرها و نوع محتوا و HTML و پیوست و SMTP و PHPMailer و Symfony Mailer و اعتبارسنجی و امنیت ایمیل، پردازش تصویر با GD و Imagick، PDF، فشرده‌سازی ZipArchive و gzip، رمزنگاری OpenSSL و Sodium، Intl و mbstring و مدیریت افزونه‌ها را یاد می‌گیرید.",
        ["Imagick Extension: افزونهٔ موردنیاز و محدودیت‌های محیط را قبل از استفاده بررسی کنید.", "Imagick Extension: برای ارسال ایمیل از SMTP معتبر و کتابخانهٔ بالغ استفاده کنید و ورودی تصویر یا آرشیو را اعتبارسنجی نمایید.", "تمرین کاربردی: یک ایمیل HTML با هدرهای امن و یک تصویر یا آرشیو را با بررسی خطا در محیط آزمایشی پردازش کنید."],
        "<?php\n// PHP lesson 1084: Imagick Extension\necho extension_loaded('imagick') ? 'Imagick available' : 'Imagick not installed';",
        "خروجی نمونه:\nImagick not installed\nنکته: نمونهٔ درس «Imagick Extension» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فایل‌های آپلودی و ورودی تصاویر را با محدودیت اندازه و نوع پردازش کنید و برای رمزنگاری از APIهای استاندارد و مدیریت کلید استفاده نمایید.",
        "php");

    add(1085,
        "Creating Images",
        "این درس به موضوع «Creating Images» در بخش ایمیل و افزونه‌های دیگر می‌پردازد. ایمیل و mail و هدرها و نوع محتوا و HTML و پیوست و SMTP و PHPMailer و Symfony Mailer و اعتبارسنجی و امنیت ایمیل، پردازش تصویر با GD و Imagick، PDF، فشرده‌سازی ZipArchive و gzip، رمزنگاری OpenSSL و Sodium، Intl و mbstring و مدیریت افزونه‌ها را یاد می‌گیرید.",
        ["Creating Images: افزونهٔ موردنیاز و محدودیت‌های محیط را قبل از استفاده بررسی کنید.", "Creating Images: برای ارسال ایمیل از SMTP معتبر و کتابخانهٔ بالغ استفاده کنید و ورودی تصویر یا آرشیو را اعتبارسنجی نمایید.", "تمرین کاربردی: یک ایمیل HTML با هدرهای امن و یک تصویر یا آرشیو را با بررسی خطا در محیط آزمایشی پردازش کنید."],
        "<?php\n// PHP lesson 1085: Creating Images\n$image = imagecreatetruecolor(100, 50);\n$bg = imagecolorallocate($image, 32, 64, 128);\nimagefill($image, 0, 0, $bg);\necho imagesx($image) . 'x' . imagesy($image) . ' image created';",
        "خروجی نمونه:\n100x50 image created\nنکته: نمونهٔ درس «Creating Images» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فایل‌های آپلودی و ورودی تصاویر را با محدودیت اندازه و نوع پردازش کنید و برای رمزنگاری از APIهای استاندارد و مدیریت کلید استفاده نمایید.",
        "php");

    add(1086,
        "Resizing Images",
        "این درس به موضوع «Resizing Images» در بخش ایمیل و افزونه‌های دیگر می‌پردازد. ایمیل و mail و هدرها و نوع محتوا و HTML و پیوست و SMTP و PHPMailer و Symfony Mailer و اعتبارسنجی و امنیت ایمیل، پردازش تصویر با GD و Imagick، PDF، فشرده‌سازی ZipArchive و gzip، رمزنگاری OpenSSL و Sodium، Intl و mbstring و مدیریت افزونه‌ها را یاد می‌گیرید.",
        ["Resizing Images: افزونهٔ موردنیاز و محدودیت‌های محیط را قبل از استفاده بررسی کنید.", "Resizing Images: برای ارسال ایمیل از SMTP معتبر و کتابخانهٔ بالغ استفاده کنید و ورودی تصویر یا آرشیو را اعتبارسنجی نمایید.", "تمرین کاربردی: یک ایمیل HTML با هدرهای امن و یک تصویر یا آرشیو را با بررسی خطا در محیط آزمایشی پردازش کنید."],
        "<?php\n// PHP lesson 1086: Resizing Images\n$src = imagecreatetruecolor(200, 100);\n$dst = imagecreatetruecolor(100, 50);\nimagecopyresampled($dst, $src, 0, 0, 0, 0, 100, 50, 200, 100);\necho imagesx($dst) . 'x' . imagesy($dst) . ' resized';",
        "خروجی نمونه:\n100x50 resized\nنکته: نمونهٔ درس «Resizing Images» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فایل‌های آپلودی و ورودی تصاویر را با محدودیت اندازه و نوع پردازش کنید و برای رمزنگاری از APIهای استاندارد و مدیریت کلید استفاده نمایید.",
        "php");

    add(1087,
        "Cropping Images",
        "این درس به موضوع «Cropping Images» در بخش ایمیل و افزونه‌های دیگر می‌پردازد. ایمیل و mail و هدرها و نوع محتوا و HTML و پیوست و SMTP و PHPMailer و Symfony Mailer و اعتبارسنجی و امنیت ایمیل، پردازش تصویر با GD و Imagick، PDF، فشرده‌سازی ZipArchive و gzip، رمزنگاری OpenSSL و Sodium، Intl و mbstring و مدیریت افزونه‌ها را یاد می‌گیرید.",
        ["Cropping Images: افزونهٔ موردنیاز و محدودیت‌های محیط را قبل از استفاده بررسی کنید.", "Cropping Images: برای ارسال ایمیل از SMTP معتبر و کتابخانهٔ بالغ استفاده کنید و ورودی تصویر یا آرشیو را اعتبارسنجی نمایید.", "تمرین کاربردی: یک ایمیل HTML با هدرهای امن و یک تصویر یا آرشیو را با بررسی خطا در محیط آزمایشی پردازش کنید."],
        "<?php\n// PHP lesson 1087: Cropping Images\n$src = imagecreatetruecolor(200, 100);\n$dst = imagecreatetruecolor(50, 50);\nimagecopy($dst, $src, 0, 0, 20, 10, 50, 50);\necho 'Cropped to ' . imagesx($dst) . 'x' . imagesy($dst);",
        "خروجی نمونه:\nCropped to 50x50\nنکته: نمونهٔ درس «Cropping Images» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فایل‌های آپلودی و ورودی تصاویر را با محدودیت اندازه و نوع پردازش کنید و برای رمزنگاری از APIهای استاندارد و مدیریت کلید استفاده نمایید.",
        "php");

    add(1088,
        "Image Formats",
        "این درس به موضوع «Image Formats» در بخش ایمیل و افزونه‌های دیگر می‌پردازد. ایمیل و mail و هدرها و نوع محتوا و HTML و پیوست و SMTP و PHPMailer و Symfony Mailer و اعتبارسنجی و امنیت ایمیل، پردازش تصویر با GD و Imagick، PDF، فشرده‌سازی ZipArchive و gzip، رمزنگاری OpenSSL و Sodium، Intl و mbstring و مدیریت افزونه‌ها را یاد می‌گیرید.",
        ["Image Formats: افزونهٔ موردنیاز و محدودیت‌های محیط را قبل از استفاده بررسی کنید.", "Image Formats: برای ارسال ایمیل از SMTP معتبر و کتابخانهٔ بالغ استفاده کنید و ورودی تصویر یا آرشیو را اعتبارسنجی نمایید.", "تمرین کاربردی: یک ایمیل HTML با هدرهای امن و یک تصویر یا آرشیو را با بررسی خطا در محیط آزمایشی پردازش کنید."],
        "<?php\n// PHP lesson 1088: Image Formats\necho extension_loaded('gd') ? 'PNG/JPEG/GIF supported via GD' : 'GD missing';",
        "خروجی نمونه:\nPNG/JPEG/GIF supported via GD\nنکته: نمونهٔ درس «Image Formats» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فایل‌های آپلودی و ورودی تصاویر را با محدودیت اندازه و نوع پردازش کنید و برای رمزنگاری از APIهای استاندارد و مدیریت کلید استفاده نمایید.",
        "php");

    add(1089,
        "PDF Generation",
        "این درس به موضوع «PDF Generation» در بخش ایمیل و افزونه‌های دیگر می‌پردازد. ایمیل و mail و هدرها و نوع محتوا و HTML و پیوست و SMTP و PHPMailer و Symfony Mailer و اعتبارسنجی و امنیت ایمیل، پردازش تصویر با GD و Imagick، PDF، فشرده‌سازی ZipArchive و gzip، رمزنگاری OpenSSL و Sodium، Intl و mbstring و مدیریت افزونه‌ها را یاد می‌گیرید.",
        ["PDF Generation: افزونهٔ موردنیاز و محدودیت‌های محیط را قبل از استفاده بررسی کنید.", "PDF Generation: برای ارسال ایمیل از SMTP معتبر و کتابخانهٔ بالغ استفاده کنید و ورودی تصویر یا آرشیو را اعتبارسنجی نمایید.", "تمرین کاربردی: یک ایمیل HTML با هدرهای امن و یک تصویر یا آرشیو را با بررسی خطا در محیط آزمایشی پردازش کنید."],
        "<?php\n// PHP lesson 1089: PDF Generation\n$html = '<h1>Invoice</h1><p>Total: 100</p>';\necho strip_tags($html);",
        "خروجی نمونه:\nInvoiceTotal: 100\nنکته: نمونهٔ درس «PDF Generation» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فایل‌های آپلودی و ورودی تصاویر را با محدودیت اندازه و نوع پردازش کنید و برای رمزنگاری از APIهای استاندارد و مدیریت کلید استفاده نمایید.",
        "php");

    add(1090,
        "Compression and Archives",
        "این درس به موضوع «Compression and Archives» در بخش ایمیل و افزونه‌های دیگر می‌پردازد. ایمیل و mail و هدرها و نوع محتوا و HTML و پیوست و SMTP و PHPMailer و Symfony Mailer و اعتبارسنجی و امنیت ایمیل، پردازش تصویر با GD و Imagick، PDF، فشرده‌سازی ZipArchive و gzip، رمزنگاری OpenSSL و Sodium، Intl و mbstring و مدیریت افزونه‌ها را یاد می‌گیرید.",
        ["Compression and Archives: افزونهٔ موردنیاز و محدودیت‌های محیط را قبل از استفاده بررسی کنید.", "Compression and Archives: برای ارسال ایمیل از SMTP معتبر و کتابخانهٔ بالغ استفاده کنید و ورودی تصویر یا آرشیو را اعتبارسنجی نمایید.", "تمرین کاربردی: یک ایمیل HTML با هدرهای امن و یک تصویر یا آرشیو را با بررسی خطا در محیط آزمایشی پردازش کنید."],
        "<?php\n// PHP lesson 1090: Compression and Archives\n$compressed = gzencode('Hello PHP');\necho strlen($compressed) > 0 && gzdecode($compressed) === 'Hello PHP' ? 'Compression works' : 'Failed';",
        "خروجی نمونه:\nCompression works\nنکته: نمونهٔ درس «Compression and Archives» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فایل‌های آپلودی و ورودی تصاویر را با محدودیت اندازه و نوع پردازش کنید و برای رمزنگاری از APIهای استاندارد و مدیریت کلید استفاده نمایید.",
        "php");

    add(1091,
        "ZipArchive",
        "این درس به موضوع «ZipArchive» در بخش ایمیل و افزونه‌های دیگر می‌پردازد. ایمیل و mail و هدرها و نوع محتوا و HTML و پیوست و SMTP و PHPMailer و Symfony Mailer و اعتبارسنجی و امنیت ایمیل، پردازش تصویر با GD و Imagick، PDF، فشرده‌سازی ZipArchive و gzip، رمزنگاری OpenSSL و Sodium، Intl و mbstring و مدیریت افزونه‌ها را یاد می‌گیرید.",
        ["ZipArchive: افزونهٔ موردنیاز و محدودیت‌های محیط را قبل از استفاده بررسی کنید.", "ZipArchive: برای ارسال ایمیل از SMTP معتبر و کتابخانهٔ بالغ استفاده کنید و ورودی تصویر یا آرشیو را اعتبارسنجی نمایید.", "تمرین کاربردی: یک ایمیل HTML با هدرهای امن و یک تصویر یا آرشیو را با بررسی خطا در محیط آزمایشی پردازش کنید."],
        "<?php\n// PHP lesson 1091: ZipArchive\n// افزونه zip باید فعال باشد\n$zip = new ZipArchive();\n$file = sys_get_temp_dir() . '/demo.zip';\n$zip->open($file, ZipArchive::CREATE);\n$zip->addFromString('hello.txt', 'PHP');\n$zip->close();\necho file_exists($file) ? 'ZIP created' : 'ZIP failed';\nunlink($file);",
        "خروجی نمونه:\nZIP created\nنکته: نمونهٔ درس «ZipArchive» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فایل‌های آپلودی و ورودی تصاویر را با محدودیت اندازه و نوع پردازش کنید و برای رمزنگاری از APIهای استاندارد و مدیریت کلید استفاده نمایید.",
        "php");

    add(1092,
        "Gzip Compression",
        "این درس به موضوع «Gzip Compression» در بخش ایمیل و افزونه‌های دیگر می‌پردازد. ایمیل و mail و هدرها و نوع محتوا و HTML و پیوست و SMTP و PHPMailer و Symfony Mailer و اعتبارسنجی و امنیت ایمیل، پردازش تصویر با GD و Imagick، PDF، فشرده‌سازی ZipArchive و gzip، رمزنگاری OpenSSL و Sodium، Intl و mbstring و مدیریت افزونه‌ها را یاد می‌گیرید.",
        ["Gzip Compression: افزونهٔ موردنیاز و محدودیت‌های محیط را قبل از استفاده بررسی کنید.", "Gzip Compression: برای ارسال ایمیل از SMTP معتبر و کتابخانهٔ بالغ استفاده کنید و ورودی تصویر یا آرشیو را اعتبارسنجی نمایید.", "تمرین کاربردی: یک ایمیل HTML با هدرهای امن و یک تصویر یا آرشیو را با بررسی خطا در محیط آزمایشی پردازش کنید."],
        "<?php\n// PHP lesson 1092: Gzip Compression\n$data = str_repeat('PHP ', 100);\n$gzip = gzencode($data, 9);\necho strlen($gzip) < strlen($data) ? 'Gzip output is smaller than original' : 'Not compressed';",
        "خروجی نمونه:\nGzip output is smaller than original\nنکته: نمونهٔ درس «Gzip Compression» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فایل‌های آپلودی و ورودی تصاویر را با محدودیت اندازه و نوع پردازش کنید و برای رمزنگاری از APIهای استاندارد و مدیریت کلید استفاده نمایید.",
        "php");

    add(1093,
        "Cryptography Extensions",
        "این درس به موضوع «Cryptography Extensions» در بخش ایمیل و افزونه‌های دیگر می‌پردازد. ایمیل و mail و هدرها و نوع محتوا و HTML و پیوست و SMTP و PHPMailer و Symfony Mailer و اعتبارسنجی و امنیت ایمیل، پردازش تصویر با GD و Imagick، PDF، فشرده‌سازی ZipArchive و gzip، رمزنگاری OpenSSL و Sodium، Intl و mbstring و مدیریت افزونه‌ها را یاد می‌گیرید.",
        ["Cryptography Extensions: افزونهٔ موردنیاز و محدودیت‌های محیط را قبل از استفاده بررسی کنید.", "Cryptography Extensions: برای ارسال ایمیل از SMTP معتبر و کتابخانهٔ بالغ استفاده کنید و ورودی تصویر یا آرشیو را اعتبارسنجی نمایید.", "تمرین کاربردی: یک ایمیل HTML با هدرهای امن و یک تصویر یا آرشیو را با بررسی خطا در محیط آزمایشی پردازش کنید."],
        "<?php\n// PHP lesson 1093: Cryptography Extensions\necho function_exists('openssl_encrypt') ? 'OpenSSL cryptography available' : 'Missing';",
        "خروجی نمونه:\nOpenSSL cryptography available\nنکته: نمونهٔ درس «Cryptography Extensions» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فایل‌های آپلودی و ورودی تصاویر را با محدودیت اندازه و نوع پردازش کنید و برای رمزنگاری از APIهای استاندارد و مدیریت کلید استفاده نمایید.",
        "php");

    add(1094,
        "OpenSSL Extension",
        "این درس به موضوع «OpenSSL Extension» در بخش ایمیل و افزونه‌های دیگر می‌پردازد. ایمیل و mail و هدرها و نوع محتوا و HTML و پیوست و SMTP و PHPMailer و Symfony Mailer و اعتبارسنجی و امنیت ایمیل، پردازش تصویر با GD و Imagick، PDF، فشرده‌سازی ZipArchive و gzip، رمزنگاری OpenSSL و Sodium، Intl و mbstring و مدیریت افزونه‌ها را یاد می‌گیرید.",
        ["OpenSSL Extension: افزونهٔ موردنیاز و محدودیت‌های محیط را قبل از استفاده بررسی کنید.", "OpenSSL Extension: برای ارسال ایمیل از SMTP معتبر و کتابخانهٔ بالغ استفاده کنید و ورودی تصویر یا آرشیو را اعتبارسنجی نمایید.", "تمرین کاربردی: یک ایمیل HTML با هدرهای امن و یک تصویر یا آرشیو را با بررسی خطا در محیط آزمایشی پردازش کنید."],
        "<?php\n// PHP lesson 1094: OpenSSL Extension\n$key = random_bytes(32);\n$iv = random_bytes(16);\n$cipher = openssl_encrypt('secret', 'aes-256-cbc', $key, 0, $iv);\n$plain = openssl_decrypt($cipher, 'aes-256-cbc', $key, 0, $iv);\necho $plain;",
        "خروجی نمونه:\nsecret\nنکته: نمونهٔ درس «OpenSSL Extension» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فایل‌های آپلودی و ورودی تصاویر را با محدودیت اندازه و نوع پردازش کنید و برای رمزنگاری از APIهای استاندارد و مدیریت کلید استفاده نمایید.",
        "php");

    add(1095,
        "Sodium Extension",
        "این درس به موضوع «Sodium Extension» در بخش ایمیل و افزونه‌های دیگر می‌پردازد. ایمیل و mail و هدرها و نوع محتوا و HTML و پیوست و SMTP و PHPMailer و Symfony Mailer و اعتبارسنجی و امنیت ایمیل، پردازش تصویر با GD و Imagick، PDF، فشرده‌سازی ZipArchive و gzip، رمزنگاری OpenSSL و Sodium، Intl و mbstring و مدیریت افزونه‌ها را یاد می‌گیرید.",
        ["Sodium Extension: افزونهٔ موردنیاز و محدودیت‌های محیط را قبل از استفاده بررسی کنید.", "Sodium Extension: برای ارسال ایمیل از SMTP معتبر و کتابخانهٔ بالغ استفاده کنید و ورودی تصویر یا آرشیو را اعتبارسنجی نمایید.", "تمرین کاربردی: یک ایمیل HTML با هدرهای امن و یک تصویر یا آرشیو را با بررسی خطا در محیط آزمایشی پردازش کنید."],
        "<?php\n// PHP lesson 1095: Sodium Extension\n// افزونه sodium برای رمزنگاری مدرن استفاده می‌شود\n$key = sodium_crypto_secretbox_keygen();\n$nonce = random_bytes(SODIUM_CRYPTO_SECRETBOX_NONCEBYTES);\n$cipher = sodium_crypto_secretbox('secret', $nonce, $key);\necho sodium_crypto_secretbox_open($cipher, $nonce, $key);",
        "خروجی نمونه:\nsecret\nنکته: نمونهٔ درس «Sodium Extension» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فایل‌های آپلودی و ورودی تصاویر را با محدودیت اندازه و نوع پردازش کنید و برای رمزنگاری از APIهای استاندارد و مدیریت کلید استفاده نمایید.",
        "php");

    add(1096,
        "Internationalization",
        "این درس به موضوع «Internationalization» در بخش ایمیل و افزونه‌های دیگر می‌پردازد. ایمیل و mail و هدرها و نوع محتوا و HTML و پیوست و SMTP و PHPMailer و Symfony Mailer و اعتبارسنجی و امنیت ایمیل، پردازش تصویر با GD و Imagick، PDF، فشرده‌سازی ZipArchive و gzip، رمزنگاری OpenSSL و Sodium، Intl و mbstring و مدیریت افزونه‌ها را یاد می‌گیرید.",
        ["Internationalization: افزونهٔ موردنیاز و محدودیت‌های محیط را قبل از استفاده بررسی کنید.", "Internationalization: برای ارسال ایمیل از SMTP معتبر و کتابخانهٔ بالغ استفاده کنید و ورودی تصویر یا آرشیو را اعتبارسنجی نمایید.", "تمرین کاربردی: یک ایمیل HTML با هدرهای امن و یک تصویر یا آرشیو را با بررسی خطا در محیط آزمایشی پردازش کنید."],
        "<?php\n// PHP lesson 1096: Internationalization\n// افزونه intl برای قالب‌بندی محلی\n$formatter = new NumberFormatter('fa_IR', NumberFormatter::CURRENCY);\necho $formatter->formatCurrency(125000, 'IRR');",
        "خروجی نمونه:\n۱۲۵٬۰۰۰ ریال\nنکته: نمونهٔ درس «Internationalization» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فایل‌های آپلودی و ورودی تصاویر را با محدودیت اندازه و نوع پردازش کنید و برای رمزنگاری از APIهای استاندارد و مدیریت کلید استفاده نمایید.",
        "php");

    add(1097,
        "Intl Extension",
        "این درس به موضوع «Intl Extension» در بخش ایمیل و افزونه‌های دیگر می‌پردازد. ایمیل و mail و هدرها و نوع محتوا و HTML و پیوست و SMTP و PHPMailer و Symfony Mailer و اعتبارسنجی و امنیت ایمیل، پردازش تصویر با GD و Imagick، PDF، فشرده‌سازی ZipArchive و gzip، رمزنگاری OpenSSL و Sodium، Intl و mbstring و مدیریت افزونه‌ها را یاد می‌گیرید.",
        ["Intl Extension: افزونهٔ موردنیاز و محدودیت‌های محیط را قبل از استفاده بررسی کنید.", "Intl Extension: برای ارسال ایمیل از SMTP معتبر و کتابخانهٔ بالغ استفاده کنید و ورودی تصویر یا آرشیو را اعتبارسنجی نمایید.", "تمرین کاربردی: یک ایمیل HTML با هدرهای امن و یک تصویر یا آرشیو را با بررسی خطا در محیط آزمایشی پردازش کنید."],
        "<?php\n// PHP lesson 1097: Intl Extension\necho extension_loaded('intl') ? 'Intl available' : 'Intl not installed';",
        "خروجی نمونه:\nIntl not installed\nنکته: نمونهٔ درس «Intl Extension» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فایل‌های آپلودی و ورودی تصاویر را با محدودیت اندازه و نوع پردازش کنید و برای رمزنگاری از APIهای استاندارد و مدیریت کلید استفاده نمایید.",
        "php");

    add(1098,
        "Multibyte String Extension",
        "این درس به موضوع «Multibyte String Extension» در بخش ایمیل و افزونه‌های دیگر می‌پردازد. ایمیل و mail و هدرها و نوع محتوا و HTML و پیوست و SMTP و PHPMailer و Symfony Mailer و اعتبارسنجی و امنیت ایمیل، پردازش تصویر با GD و Imagick، PDF، فشرده‌سازی ZipArchive و gzip، رمزنگاری OpenSSL و Sodium، Intl و mbstring و مدیریت افزونه‌ها را یاد می‌گیرید.",
        ["Multibyte String Extension: افزونهٔ موردنیاز و محدودیت‌های محیط را قبل از استفاده بررسی کنید.", "Multibyte String Extension: برای ارسال ایمیل از SMTP معتبر و کتابخانهٔ بالغ استفاده کنید و ورودی تصویر یا آرشیو را اعتبارسنجی نمایید.", "تمرین کاربردی: یک ایمیل HTML با هدرهای امن و یک تصویر یا آرشیو را با بررسی خطا در محیط آزمایشی پردازش کنید."],
        "<?php\n// PHP lesson 1098: Multibyte String Extension\necho function_exists('mb_strlen') ? 'mbstring available' : 'mbstring missing';",
        "خروجی نمونه:\nmbstring available\nنکته: نمونهٔ درس «Multibyte String Extension» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فایل‌های آپلودی و ورودی تصاویر را با محدودیت اندازه و نوع پردازش کنید و برای رمزنگاری از APIهای استاندارد و مدیریت کلید استفاده نمایید.",
        "php");

    add(1099,
        "mbstring Functions",
        "این درس به موضوع «mbstring Functions» در بخش ایمیل و افزونه‌های دیگر می‌پردازد. ایمیل و mail و هدرها و نوع محتوا و HTML و پیوست و SMTP و PHPMailer و Symfony Mailer و اعتبارسنجی و امنیت ایمیل، پردازش تصویر با GD و Imagick، PDF، فشرده‌سازی ZipArchive و gzip، رمزنگاری OpenSSL و Sodium، Intl و mbstring و مدیریت افزونه‌ها را یاد می‌گیرید.",
        ["mbstring Functions: افزونهٔ موردنیاز و محدودیت‌های محیط را قبل از استفاده بررسی کنید.", "mbstring Functions: برای ارسال ایمیل از SMTP معتبر و کتابخانهٔ بالغ استفاده کنید و ورودی تصویر یا آرشیو را اعتبارسنجی نمایید.", "تمرین کاربردی: یک ایمیل HTML با هدرهای امن و یک تصویر یا آرشیو را با بررسی خطا در محیط آزمایشی پردازش کنید."],
        "<?php\n// PHP lesson 1099: mbstring Functions\n$text = 'سلام دنیا';\necho mb_strlen($text, 'UTF-8') . ' chars / ' . mb_substr($text, 0, 4, 'UTF-8');",
        "خروجی نمونه:\n9 chars / سلام\nنکته: نمونهٔ درس «mbstring Functions» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فایل‌های آپلودی و ورودی تصاویر را با محدودیت اندازه و نوع پردازش کنید و برای رمزنگاری از APIهای استاندارد و مدیریت کلید استفاده نمایید.",
        "php");

    add(1100,
        "Extension Management",
        "این درس به موضوع «Extension Management» در بخش ایمیل و افزونه‌های دیگر می‌پردازد. ایمیل و mail و هدرها و نوع محتوا و HTML و پیوست و SMTP و PHPMailer و Symfony Mailer و اعتبارسنجی و امنیت ایمیل، پردازش تصویر با GD و Imagick، PDF، فشرده‌سازی ZipArchive و gzip، رمزنگاری OpenSSL و Sodium، Intl و mbstring و مدیریت افزونه‌ها را یاد می‌گیرید.",
        ["Extension Management: افزونهٔ موردنیاز و محدودیت‌های محیط را قبل از استفاده بررسی کنید.", "Extension Management: برای ارسال ایمیل از SMTP معتبر و کتابخانهٔ بالغ استفاده کنید و ورودی تصویر یا آرشیو را اعتبارسنجی نمایید.", "تمرین کاربردی: یک ایمیل HTML با هدرهای امن و یک تصویر یا آرشیو را با بررسی خطا در محیط آزمایشی پردازش کنید."],
        "<?php\n// PHP lesson 1100: Extension Management\n$loaded = extension_loaded('mbstring') && extension_loaded('openssl');\necho $loaded ? 'Required extensions loaded' : 'Missing extension';",
        "خروجی نمونه:\nRequired extensions loaded\nنکته: نمونهٔ درس «Extension Management» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فایل‌های آپلودی و ورودی تصاویر را با محدودیت اندازه و نوع پردازش کنید و برای رمزنگاری از APIهای استاندارد و مدیریت کلید استفاده نمایید.",
        "php");

})();
