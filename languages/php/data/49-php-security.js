(function () {
    const add = phpGroup("49. PHP Security");

    add(1186,
        "PHP Security Fundamentals",
        "این درس به موضوع «PHP Security Fundamentals» در بخش امنیت PHP می‌پردازد. مبانی امنیت سمت سرور و کلاینت، اعتبارسنجی و پاک‌سازی و escape، XSS و انواع آن، CSRF و توکن، SQL injection و prepared statement، command injection، path traversal، آسیب‌پذیری آپلود، RCE و LFI و RFI، امنیت session و password_hash و verify و rehash، تصادف امن، رمزنگاری OpenSSL و Sodium، HTTPS و هدرها و CSP و CORS، مدیریت secret و وابستگی و خطا و production و audit را یاد می‌گیرید.",
        ["PHP Security Fundamentals: هر ورودی نامعتمد را در مرز اعتماد اعتبارسنجی و خروجی را escape کنید.", "PHP Security Fundamentals: از prepared statement، password_hash، random_bytes و توکن CSRF استفاده کنید و دسترسی فایل و دستور را محدود نمایید.", "تمرین کاربردی: یک فرم و ورودی و خروجی و ذخیرهٔ رمز و آپلود را با کنترل‌های امنیتی پیاده‌سازی و بررسی نمایید."],
        "<?php\n// PHP lesson 1186: PHP Security Fundamentals\n$checks = ['Validate input', 'Escape output', 'Use prepared statements', 'Hash passwords'];\necho implode('; ', $checks);",
        "خروجی نمونه:\nValidate input; Escape output; Use prepared statements; Hash passwords\nنکته: نمونهٔ درس «PHP Security Fundamentals» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "امنیت را در تمام لایه‌ها اعمال کنید؛ هیچ‌گاه رمزنگاری یا احراز هویت را دست‌ساز نسازید و secretها را از کد جدا نگه دارید.",
        "php");

    add(1187,
        "Server-Side Security",
        "این درس به موضوع «Server-Side Security» در بخش امنیت PHP می‌پردازد. مبانی امنیت سمت سرور و کلاینت، اعتبارسنجی و پاک‌سازی و escape، XSS و انواع آن، CSRF و توکن، SQL injection و prepared statement، command injection، path traversal، آسیب‌پذیری آپلود، RCE و LFI و RFI، امنیت session و password_hash و verify و rehash، تصادف امن، رمزنگاری OpenSSL و Sodium، HTTPS و هدرها و CSP و CORS، مدیریت secret و وابستگی و خطا و production و audit را یاد می‌گیرید.",
        ["Server-Side Security: هر ورودی نامعتمد را در مرز اعتماد اعتبارسنجی و خروجی را escape کنید.", "Server-Side Security: از prepared statement، password_hash، random_bytes و توکن CSRF استفاده کنید و دسترسی فایل و دستور را محدود نمایید.", "تمرین کاربردی: یک فرم و ورودی و خروجی و ذخیرهٔ رمز و آپلود را با کنترل‌های امنیتی پیاده‌سازی و بررسی نمایید."],
        "<?php\n// PHP lesson 1187: Server-Side Security\n$serverSide = true;\necho $serverSide ? 'Security rules must run on the server' : 'Client only';",
        "خروجی نمونه:\nSecurity rules must run on the server\nنکته: نمونهٔ درس «Server-Side Security» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "امنیت را در تمام لایه‌ها اعمال کنید؛ هیچ‌گاه رمزنگاری یا احراز هویت را دست‌ساز نسازید و secretها را از کد جدا نگه دارید.",
        "php");

    add(1188,
        "Client-Side Security",
        "این درس به موضوع «Client-Side Security» در بخش امنیت PHP می‌پردازد. مبانی امنیت سمت سرور و کلاینت، اعتبارسنجی و پاک‌سازی و escape، XSS و انواع آن، CSRF و توکن، SQL injection و prepared statement، command injection، path traversal، آسیب‌پذیری آپلود، RCE و LFI و RFI، امنیت session و password_hash و verify و rehash، تصادف امن، رمزنگاری OpenSSL و Sodium، HTTPS و هدرها و CSP و CORS، مدیریت secret و وابستگی و خطا و production و audit را یاد می‌گیرید.",
        ["Client-Side Security: هر ورودی نامعتمد را در مرز اعتماد اعتبارسنجی و خروجی را escape کنید.", "Client-Side Security: از prepared statement، password_hash، random_bytes و توکن CSRF استفاده کنید و دسترسی فایل و دستور را محدود نمایید.", "تمرین کاربردی: یک فرم و ورودی و خروجی و ذخیرهٔ رمز و آپلود را با کنترل‌های امنیتی پیاده‌سازی و بررسی نمایید."],
        "<?php\n// PHP lesson 1188: Client-Side Security\necho 'Client-side checks improve UX but never replace server validation.';",
        "خروجی نمونه:\nClient-side checks improve UX but never replace server validation.\nنکته: نمونهٔ درس «Client-Side Security» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "امنیت را در تمام لایه‌ها اعمال کنید؛ هیچ‌گاه رمزنگاری یا احراز هویت را دست‌ساز نسازید و secretها را از کد جدا نگه دارید.",
        "php");

    add(1189,
        "Input Validation",
        "این درس به موضوع «Input Validation» در بخش امنیت PHP می‌پردازد. مبانی امنیت سمت سرور و کلاینت، اعتبارسنجی و پاک‌سازی و escape، XSS و انواع آن، CSRF و توکن، SQL injection و prepared statement، command injection، path traversal، آسیب‌پذیری آپلود، RCE و LFI و RFI، امنیت session و password_hash و verify و rehash، تصادف امن، رمزنگاری OpenSSL و Sodium، HTTPS و هدرها و CSP و CORS، مدیریت secret و وابستگی و خطا و production و audit را یاد می‌گیرید.",
        ["Input Validation: هر ورودی نامعتمد را در مرز اعتماد اعتبارسنجی و خروجی را escape کنید.", "Input Validation: از prepared statement، password_hash، random_bytes و توکن CSRF استفاده کنید و دسترسی فایل و دستور را محدود نمایید.", "تمرین کاربردی: یک فرم و ورودی و خروجی و ذخیرهٔ رمز و آپلود را با کنترل‌های امنیتی پیاده‌سازی و بررسی نمایید."],
        "<?php\n// PHP lesson 1189: Input Validation\n$age = filter_var('25', FILTER_VALIDATE_INT, ['options' => ['min_range' => 18]]);\necho $age !== false ? 'Age accepted' : 'Age rejected';",
        "خروجی نمونه:\nAge accepted\nنکته: نمونهٔ درس «Input Validation» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "امنیت را در تمام لایه‌ها اعمال کنید؛ هیچ‌گاه رمزنگاری یا احراز هویت را دست‌ساز نسازید و secretها را از کد جدا نگه دارید.",
        "php");

    add(1190,
        "Input Sanitization",
        "این درس به موضوع «Input Sanitization» در بخش امنیت PHP می‌پردازد. مبانی امنیت سمت سرور و کلاینت، اعتبارسنجی و پاک‌سازی و escape، XSS و انواع آن، CSRF و توکن، SQL injection و prepared statement، command injection، path traversal، آسیب‌پذیری آپلود، RCE و LFI و RFI، امنیت session و password_hash و verify و rehash، تصادف امن، رمزنگاری OpenSSL و Sodium، HTTPS و هدرها و CSP و CORS، مدیریت secret و وابستگی و خطا و production و audit را یاد می‌گیرید.",
        ["Input Sanitization: هر ورودی نامعتمد را در مرز اعتماد اعتبارسنجی و خروجی را escape کنید.", "Input Sanitization: از prepared statement، password_hash، random_bytes و توکن CSRF استفاده کنید و دسترسی فایل و دستور را محدود نمایید.", "تمرین کاربردی: یک فرم و ورودی و خروجی و ذخیرهٔ رمز و آپلود را با کنترل‌های امنیتی پیاده‌سازی و بررسی نمایید."],
        "<?php\n// PHP lesson 1190: Input Sanitization\n$input = ' <b>Hello</b> ';\necho trim(strip_tags($input));",
        "خروجی نمونه:\nHello\nنکته: نمونهٔ درس «Input Sanitization» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "امنیت را در تمام لایه‌ها اعمال کنید؛ هیچ‌گاه رمزنگاری یا احراز هویت را دست‌ساز نسازید و secretها را از کد جدا نگه دارید.",
        "php");

    add(1191,
        "Output Escaping",
        "این درس به موضوع «Output Escaping» در بخش امنیت PHP می‌پردازد. مبانی امنیت سمت سرور و کلاینت، اعتبارسنجی و پاک‌سازی و escape، XSS و انواع آن، CSRF و توکن، SQL injection و prepared statement، command injection، path traversal، آسیب‌پذیری آپلود، RCE و LFI و RFI، امنیت session و password_hash و verify و rehash، تصادف امن، رمزنگاری OpenSSL و Sodium، HTTPS و هدرها و CSP و CORS، مدیریت secret و وابستگی و خطا و production و audit را یاد می‌گیرید.",
        ["Output Escaping: هر ورودی نامعتمد را در مرز اعتماد اعتبارسنجی و خروجی را escape کنید.", "Output Escaping: از prepared statement، password_hash، random_bytes و توکن CSRF استفاده کنید و دسترسی فایل و دستور را محدود نمایید.", "تمرین کاربردی: یک فرم و ورودی و خروجی و ذخیرهٔ رمز و آپلود را با کنترل‌های امنیتی پیاده‌سازی و بررسی نمایید."],
        "<?php\n// PHP lesson 1191: Output Escaping\necho htmlspecialchars('<img src=x onerror=alert(1)>', ENT_QUOTES, 'UTF-8');",
        "خروجی نمونه:\n&lt;img src=x onerror=alert(1)&gt;\nنکته: نمونهٔ درس «Output Escaping» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "امنیت را در تمام لایه‌ها اعمال کنید؛ هیچ‌گاه رمزنگاری یا احراز هویت را دست‌ساز نسازید و secretها را از کد جدا نگه دارید.",
        "php");

    add(1192,
        "Cross-Site Scripting",
        "این درس به موضوع «Cross-Site Scripting» در بخش امنیت PHP می‌پردازد. مبانی امنیت سمت سرور و کلاینت، اعتبارسنجی و پاک‌سازی و escape، XSS و انواع آن، CSRF و توکن، SQL injection و prepared statement، command injection، path traversal، آسیب‌پذیری آپلود، RCE و LFI و RFI، امنیت session و password_hash و verify و rehash، تصادف امن، رمزنگاری OpenSSL و Sodium، HTTPS و هدرها و CSP و CORS، مدیریت secret و وابستگی و خطا و production و audit را یاد می‌گیرید.",
        ["Cross-Site Scripting: هر ورودی نامعتمد را در مرز اعتماد اعتبارسنجی و خروجی را escape کنید.", "Cross-Site Scripting: از prepared statement، password_hash، random_bytes و توکن CSRF استفاده کنید و دسترسی فایل و دستور را محدود نمایید.", "تمرین کاربردی: یک فرم و ورودی و خروجی و ذخیرهٔ رمز و آپلود را با کنترل‌های امنیتی پیاده‌سازی و بررسی نمایید."],
        "<?php\n// PHP lesson 1192: Cross-Site Scripting\n$name = htmlspecialchars($_GET['name'] ?? '<script>', ENT_QUOTES, 'UTF-8');\necho 'Hello ' . $name;",
        "خروجی نمونه:\nHello &lt;script&gt;\nنکته: نمونهٔ درس «Cross-Site Scripting» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "امنیت را در تمام لایه‌ها اعمال کنید؛ هیچ‌گاه رمزنگاری یا احراز هویت را دست‌ساز نسازید و secretها را از کد جدا نگه دارید.",
        "php");

    add(1193,
        "Reflected XSS",
        "این درس به موضوع «Reflected XSS» در بخش امنیت PHP می‌پردازد. مبانی امنیت سمت سرور و کلاینت، اعتبارسنجی و پاک‌سازی و escape، XSS و انواع آن، CSRF و توکن، SQL injection و prepared statement، command injection، path traversal، آسیب‌پذیری آپلود، RCE و LFI و RFI، امنیت session و password_hash و verify و rehash، تصادف امن، رمزنگاری OpenSSL و Sodium، HTTPS و هدرها و CSP و CORS، مدیریت secret و وابستگی و خطا و production و audit را یاد می‌گیرید.",
        ["Reflected XSS: هر ورودی نامعتمد را در مرز اعتماد اعتبارسنجی و خروجی را escape کنید.", "Reflected XSS: از prepared statement، password_hash، random_bytes و توکن CSRF استفاده کنید و دسترسی فایل و دستور را محدود نمایید.", "تمرین کاربردی: یک فرم و ورودی و خروجی و ذخیرهٔ رمز و آپلود را با کنترل‌های امنیتی پیاده‌سازی و بررسی نمایید."],
        "<?php\n// PHP lesson 1193: Reflected XSS\n$query = '<script>alert(1)</script>';\necho 'Search: ' . htmlspecialchars($query, ENT_QUOTES, 'UTF-8');",
        "خروجی نمونه:\nSearch: &lt;script&gt;alert(1)&lt;/script&gt;\nنکته: نمونهٔ درس «Reflected XSS» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "امنیت را در تمام لایه‌ها اعمال کنید؛ هیچ‌گاه رمزنگاری یا احراز هویت را دست‌ساز نسازید و secretها را از کد جدا نگه دارید.",
        "php");

    add(1194,
        "Stored XSS",
        "این درس به موضوع «Stored XSS» در بخش امنیت PHP می‌پردازد. مبانی امنیت سمت سرور و کلاینت، اعتبارسنجی و پاک‌سازی و escape، XSS و انواع آن، CSRF و توکن، SQL injection و prepared statement، command injection، path traversal، آسیب‌پذیری آپلود، RCE و LFI و RFI، امنیت session و password_hash و verify و rehash، تصادف امن، رمزنگاری OpenSSL و Sodium، HTTPS و هدرها و CSP و CORS، مدیریت secret و وابستگی و خطا و production و audit را یاد می‌گیرید.",
        ["Stored XSS: هر ورودی نامعتمد را در مرز اعتماد اعتبارسنجی و خروجی را escape کنید.", "Stored XSS: از prepared statement، password_hash، random_bytes و توکن CSRF استفاده کنید و دسترسی فایل و دستور را محدود نمایید.", "تمرین کاربردی: یک فرم و ورودی و خروجی و ذخیرهٔ رمز و آپلود را با کنترل‌های امنیتی پیاده‌سازی و بررسی نمایید."],
        "<?php\n// PHP lesson 1194: Stored XSS\n$stored = '<img src=x onerror=alert(1)>';\necho htmlspecialchars($stored, ENT_QUOTES, 'UTF-8');",
        "خروجی نمونه:\n&lt;img src=x onerror=alert(1)&gt;\nنکته: نمونهٔ درس «Stored XSS» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "امنیت را در تمام لایه‌ها اعمال کنید؛ هیچ‌گاه رمزنگاری یا احراز هویت را دست‌ساز نسازید و secretها را از کد جدا نگه دارید.",
        "php");

    add(1195,
        "DOM-Based XSS",
        "این درس به موضوع «DOM-Based XSS» در بخش امنیت PHP می‌پردازد. مبانی امنیت سمت سرور و کلاینت، اعتبارسنجی و پاک‌سازی و escape، XSS و انواع آن، CSRF و توکن، SQL injection و prepared statement، command injection، path traversal، آسیب‌پذیری آپلود، RCE و LFI و RFI، امنیت session و password_hash و verify و rehash، تصادف امن، رمزنگاری OpenSSL و Sodium، HTTPS و هدرها و CSP و CORS، مدیریت secret و وابستگی و خطا و production و audit را یاد می‌گیرید.",
        ["DOM-Based XSS: هر ورودی نامعتمد را در مرز اعتماد اعتبارسنجی و خروجی را escape کنید.", "DOM-Based XSS: از prepared statement، password_hash، random_bytes و توکن CSRF استفاده کنید و دسترسی فایل و دستور را محدود نمایید.", "تمرین کاربردی: یک فرم و ورودی و خروجی و ذخیرهٔ رمز و آپلود را با کنترل‌های امنیتی پیاده‌سازی و بررسی نمایید."],
        "<?php\n// PHP lesson 1195: DOM-Based XSS\n$json = json_encode(['name' => '<script>'], JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT);\necho $json;",
        "خروجی نمونه:\n{\"name\":\"\\u003Cscript\\u003E\"}\nنکته: نمونهٔ درس «DOM-Based XSS» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "امنیت را در تمام لایه‌ها اعمال کنید؛ هیچ‌گاه رمزنگاری یا احراز هویت را دست‌ساز نسازید و secretها را از کد جدا نگه دارید.",
        "php");

    add(1196,
        "Cross-Site Request Forgery",
        "این درس به موضوع «Cross-Site Request Forgery» در بخش امنیت PHP می‌پردازد. مبانی امنیت سمت سرور و کلاینت، اعتبارسنجی و پاک‌سازی و escape، XSS و انواع آن، CSRF و توکن، SQL injection و prepared statement، command injection، path traversal، آسیب‌پذیری آپلود، RCE و LFI و RFI، امنیت session و password_hash و verify و rehash، تصادف امن، رمزنگاری OpenSSL و Sodium، HTTPS و هدرها و CSP و CORS، مدیریت secret و وابستگی و خطا و production و audit را یاد می‌گیرید.",
        ["Cross-Site Request Forgery: هر ورودی نامعتمد را در مرز اعتماد اعتبارسنجی و خروجی را escape کنید.", "Cross-Site Request Forgery: از prepared statement، password_hash، random_bytes و توکن CSRF استفاده کنید و دسترسی فایل و دستور را محدود نمایید.", "تمرین کاربردی: یک فرم و ورودی و خروجی و ذخیرهٔ رمز و آپلود را با کنترل‌های امنیتی پیاده‌سازی و بررسی نمایید."],
        "<?php\n// PHP lesson 1196: Cross-Site Request Forgery\n$token = bin2hex(random_bytes(16));\n$_SESSION['csrf'] = $token;\necho strlen($token) === 32 ? 'CSRF token generated' : 'Failed';",
        "خروجی نمونه:\nCSRF token generated\nنکته: نمونهٔ درس «Cross-Site Request Forgery» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "امنیت را در تمام لایه‌ها اعمال کنید؛ هیچ‌گاه رمزنگاری یا احراز هویت را دست‌ساز نسازید و secretها را از کد جدا نگه دارید.",
        "php");

    add(1197,
        "CSRF Tokens",
        "این درس به موضوع «CSRF Tokens» در بخش امنیت PHP می‌پردازد. مبانی امنیت سمت سرور و کلاینت، اعتبارسنجی و پاک‌سازی و escape، XSS و انواع آن، CSRF و توکن، SQL injection و prepared statement، command injection، path traversal، آسیب‌پذیری آپلود، RCE و LFI و RFI، امنیت session و password_hash و verify و rehash، تصادف امن، رمزنگاری OpenSSL و Sodium، HTTPS و هدرها و CSP و CORS، مدیریت secret و وابستگی و خطا و production و audit را یاد می‌گیرید.",
        ["CSRF Tokens: هر ورودی نامعتمد را در مرز اعتماد اعتبارسنجی و خروجی را escape کنید.", "CSRF Tokens: از prepared statement، password_hash، random_bytes و توکن CSRF استفاده کنید و دسترسی فایل و دستور را محدود نمایید.", "تمرین کاربردی: یک فرم و ورودی و خروجی و ذخیرهٔ رمز و آپلود را با کنترل‌های امنیتی پیاده‌سازی و بررسی نمایید."],
        "<?php\n// PHP lesson 1197: CSRF Tokens\n$sessionToken = 'abc123';\n$formToken = 'abc123';\necho hash_equals($sessionToken, $formToken) ? 'CSRF token valid' : 'Invalid token';",
        "خروجی نمونه:\nCSRF token valid\nنکته: نمونهٔ درس «CSRF Tokens» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "امنیت را در تمام لایه‌ها اعمال کنید؛ هیچ‌گاه رمزنگاری یا احراز هویت را دست‌ساز نسازید و secretها را از کد جدا نگه دارید.",
        "php");

    add(1198,
        "SQL Injection",
        "این درس به موضوع «SQL Injection» در بخش امنیت PHP می‌پردازد. مبانی امنیت سمت سرور و کلاینت، اعتبارسنجی و پاک‌سازی و escape، XSS و انواع آن، CSRF و توکن، SQL injection و prepared statement، command injection، path traversal، آسیب‌پذیری آپلود، RCE و LFI و RFI، امنیت session و password_hash و verify و rehash، تصادف امن، رمزنگاری OpenSSL و Sodium، HTTPS و هدرها و CSP و CORS، مدیریت secret و وابستگی و خطا و production و audit را یاد می‌گیرید.",
        ["SQL Injection: هر ورودی نامعتمد را در مرز اعتماد اعتبارسنجی و خروجی را escape کنید.", "SQL Injection: از prepared statement، password_hash، random_bytes و توکن CSRF استفاده کنید و دسترسی فایل و دستور را محدود نمایید.", "تمرین کاربردی: یک فرم و ورودی و خروجی و ذخیرهٔ رمز و آپلود را با کنترل‌های امنیتی پیاده‌سازی و بررسی نمایید."],
        "<?php\n// PHP lesson 1198: SQL Injection\n$pdo = new PDO('sqlite::memory:');\n$pdo->exec('CREATE TABLE users (name TEXT)');\n$pdo->exec(\"INSERT INTO users VALUES ('Sara')\");\n$input = \"' OR 1=1 --\";\n$stmt = $pdo->prepare('SELECT COUNT(*) FROM users WHERE name = ?');\n$stmt->execute([$input]);\necho $stmt->fetchColumn() . ' matched rows';",
        "خروجی نمونه:\n0 matched rows\nنکته: نمونهٔ درس «SQL Injection» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "امنیت را در تمام لایه‌ها اعمال کنید؛ هیچ‌گاه رمزنگاری یا احراز هویت را دست‌ساز نسازید و secretها را از کد جدا نگه دارید.",
        "php");

    add(1199,
        "Prepared Statements",
        "این درس به موضوع «Prepared Statements» در بخش امنیت PHP می‌پردازد. مبانی امنیت سمت سرور و کلاینت، اعتبارسنجی و پاک‌سازی و escape، XSS و انواع آن، CSRF و توکن، SQL injection و prepared statement، command injection، path traversal، آسیب‌پذیری آپلود، RCE و LFI و RFI، امنیت session و password_hash و verify و rehash، تصادف امن، رمزنگاری OpenSSL و Sodium، HTTPS و هدرها و CSP و CORS، مدیریت secret و وابستگی و خطا و production و audit را یاد می‌گیرید.",
        ["Prepared Statements: هر ورودی نامعتمد را در مرز اعتماد اعتبارسنجی و خروجی را escape کنید.", "Prepared Statements: از prepared statement، password_hash، random_bytes و توکن CSRF استفاده کنید و دسترسی فایل و دستور را محدود نمایید.", "تمرین کاربردی: یک فرم و ورودی و خروجی و ذخیرهٔ رمز و آپلود را با کنترل‌های امنیتی پیاده‌سازی و بررسی نمایید."],
        "<?php\n// PHP lesson 1199: Prepared Statements\n$pdo = new PDO('sqlite::memory:');\n$pdo->exec('CREATE TABLE notes (body TEXT)');\n$stmt = $pdo->prepare('INSERT INTO notes (body) VALUES (?)');\n$stmt->execute(['safe input']);\necho $pdo->query('SELECT COUNT(*) FROM notes')->fetchColumn();",
        "خروجی نمونه:\n1\nنکته: نمونهٔ درس «Prepared Statements» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "امنیت را در تمام لایه‌ها اعمال کنید؛ هیچ‌گاه رمزنگاری یا احراز هویت را دست‌ساز نسازید و secretها را از کد جدا نگه دارید.",
        "php");

    add(1200,
        "Command Injection",
        "این درس به موضوع «Command Injection» در بخش امنیت PHP می‌پردازد. مبانی امنیت سمت سرور و کلاینت، اعتبارسنجی و پاک‌سازی و escape، XSS و انواع آن، CSRF و توکن، SQL injection و prepared statement، command injection، path traversal، آسیب‌پذیری آپلود، RCE و LFI و RFI، امنیت session و password_hash و verify و rehash، تصادف امن، رمزنگاری OpenSSL و Sodium، HTTPS و هدرها و CSP و CORS، مدیریت secret و وابستگی و خطا و production و audit را یاد می‌گیرید.",
        ["Command Injection: هر ورودی نامعتمد را در مرز اعتماد اعتبارسنجی و خروجی را escape کنید.", "Command Injection: از prepared statement، password_hash، random_bytes و توکن CSRF استفاده کنید و دسترسی فایل و دستور را محدود نمایید.", "تمرین کاربردی: یک فرم و ورودی و خروجی و ذخیرهٔ رمز و آپلود را با کنترل‌های امنیتی پیاده‌سازی و بررسی نمایید."],
        "<?php\n// PHP lesson 1200: Command Injection\n$file = 'report.pdf; rm -rf /';\n$safe = escapeshellarg($file);\necho (str_contains($safe, 'report.pdf') && (str_starts_with($safe, \"'\") || str_starts_with($safe, '\"'))) ? 'Command argument safely escaped' : 'Failed';",
        "خروجی نمونه:\nCommand argument safely escaped\nنکته: نمونهٔ درس «Command Injection» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "امنیت را در تمام لایه‌ها اعمال کنید؛ هیچ‌گاه رمزنگاری یا احراز هویت را دست‌ساز نسازید و secretها را از کد جدا نگه دارید.",
        "php");

    add(1201,
        "Path Traversal",
        "این درس به موضوع «Path Traversal» در بخش امنیت PHP می‌پردازد. مبانی امنیت سمت سرور و کلاینت، اعتبارسنجی و پاک‌سازی و escape، XSS و انواع آن، CSRF و توکن، SQL injection و prepared statement، command injection، path traversal، آسیب‌پذیری آپلود، RCE و LFI و RFI، امنیت session و password_hash و verify و rehash، تصادف امن، رمزنگاری OpenSSL و Sodium، HTTPS و هدرها و CSP و CORS، مدیریت secret و وابستگی و خطا و production و audit را یاد می‌گیرید.",
        ["Path Traversal: هر ورودی نامعتمد را در مرز اعتماد اعتبارسنجی و خروجی را escape کنید.", "Path Traversal: از prepared statement، password_hash، random_bytes و توکن CSRF استفاده کنید و دسترسی فایل و دستور را محدود نمایید.", "تمرین کاربردی: یک فرم و ورودی و خروجی و ذخیرهٔ رمز و آپلود را با کنترل‌های امنیتی پیاده‌سازی و بررسی نمایید."],
        "<?php\n// PHP lesson 1201: Path Traversal\n$requested = '../../etc/passwd';\n$safe = basename($requested);\necho str_contains($requested, '..') ? 'Blocked: ' . $safe : 'Allowed';",
        "خروجی نمونه:\nBlocked: passwd\nنکته: نمونهٔ درس «Path Traversal» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "امنیت را در تمام لایه‌ها اعمال کنید؛ هیچ‌گاه رمزنگاری یا احراز هویت را دست‌ساز نسازید و secretها را از کد جدا نگه دارید.",
        "php");

    add(1202,
        "Directory Traversal",
        "این درس به موضوع «Directory Traversal» در بخش امنیت PHP می‌پردازد. مبانی امنیت سمت سرور و کلاینت، اعتبارسنجی و پاک‌سازی و escape، XSS و انواع آن، CSRF و توکن، SQL injection و prepared statement، command injection، path traversal، آسیب‌پذیری آپلود، RCE و LFI و RFI، امنیت session و password_hash و verify و rehash، تصادف امن، رمزنگاری OpenSSL و Sodium، HTTPS و هدرها و CSP و CORS، مدیریت secret و وابستگی و خطا و production و audit را یاد می‌گیرید.",
        ["Directory Traversal: هر ورودی نامعتمد را در مرز اعتماد اعتبارسنجی و خروجی را escape کنید.", "Directory Traversal: از prepared statement، password_hash، random_bytes و توکن CSRF استفاده کنید و دسترسی فایل و دستور را محدود نمایید.", "تمرین کاربردی: یک فرم و ورودی و خروجی و ذخیرهٔ رمز و آپلود را با کنترل‌های امنیتی پیاده‌سازی و بررسی نمایید."],
        "<?php\n// PHP lesson 1202: Directory Traversal\n$requested = '../../etc/passwd';\n$safe = basename($requested);\necho str_contains($requested, '..') ? 'Blocked: ' . $safe : 'Allowed';",
        "خروجی نمونه:\nBlocked: passwd\nنکته: نمونهٔ درس «Directory Traversal» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "امنیت را در تمام لایه‌ها اعمال کنید؛ هیچ‌گاه رمزنگاری یا احراز هویت را دست‌ساز نسازید و secretها را از کد جدا نگه دارید.",
        "php");

    add(1203,
        "File Upload Vulnerabilities",
        "این درس به موضوع «File Upload Vulnerabilities» در بخش امنیت PHP می‌پردازد. مبانی امنیت سمت سرور و کلاینت، اعتبارسنجی و پاک‌سازی و escape، XSS و انواع آن، CSRF و توکن، SQL injection و prepared statement، command injection، path traversal، آسیب‌پذیری آپلود، RCE و LFI و RFI، امنیت session و password_hash و verify و rehash، تصادف امن، رمزنگاری OpenSSL و Sodium، HTTPS و هدرها و CSP و CORS، مدیریت secret و وابستگی و خطا و production و audit را یاد می‌گیرید.",
        ["File Upload Vulnerabilities: هر ورودی نامعتمد را در مرز اعتماد اعتبارسنجی و خروجی را escape کنید.", "File Upload Vulnerabilities: از prepared statement، password_hash، random_bytes و توکن CSRF استفاده کنید و دسترسی فایل و دستور را محدود نمایید.", "تمرین کاربردی: یک فرم و ورودی و خروجی و ذخیرهٔ رمز و آپلود را با کنترل‌های امنیتی پیاده‌سازی و بررسی نمایید."],
        "<?php\n// PHP lesson 1203: File Upload Vulnerabilities\n$name = 'shell.php';\n$allowed = ['jpg', 'png', 'pdf'];\n$ext = strtolower(pathinfo($name, PATHINFO_EXTENSION));\necho in_array($ext, $allowed, true) ? 'Accepted' : 'Rejected dangerous upload';",
        "خروجی نمونه:\nRejected dangerous upload\nنکته: نمونهٔ درس «File Upload Vulnerabilities» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "امنیت را در تمام لایه‌ها اعمال کنید؛ هیچ‌گاه رمزنگاری یا احراز هویت را دست‌ساز نسازید و secretها را از کد جدا نگه دارید.",
        "php");

    add(1204,
        "Remote Code Execution",
        "این درس به موضوع «Remote Code Execution» در بخش امنیت PHP می‌پردازد. مبانی امنیت سمت سرور و کلاینت، اعتبارسنجی و پاک‌سازی و escape، XSS و انواع آن، CSRF و توکن، SQL injection و prepared statement، command injection، path traversal، آسیب‌پذیری آپلود، RCE و LFI و RFI، امنیت session و password_hash و verify و rehash، تصادف امن، رمزنگاری OpenSSL و Sodium، HTTPS و هدرها و CSP و CORS، مدیریت secret و وابستگی و خطا و production و audit را یاد می‌گیرید.",
        ["Remote Code Execution: هر ورودی نامعتمد را در مرز اعتماد اعتبارسنجی و خروجی را escape کنید.", "Remote Code Execution: از prepared statement، password_hash، random_bytes و توکن CSRF استفاده کنید و دسترسی فایل و دستور را محدود نمایید.", "تمرین کاربردی: یک فرم و ورودی و خروجی و ذخیرهٔ رمز و آپلود را با کنترل‌های امنیتی پیاده‌سازی و بررسی نمایید."],
        "<?php\n// PHP lesson 1204: Remote Code Execution\necho 'Never pass user input to eval() or include()';",
        "خروجی نمونه:\nNever pass user input to eval() or include()\nنکته: نمونهٔ درس «Remote Code Execution» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "امنیت را در تمام لایه‌ها اعمال کنید؛ هیچ‌گاه رمزنگاری یا احراز هویت را دست‌ساز نسازید و secretها را از کد جدا نگه دارید.",
        "php");

    add(1205,
        "Local File Inclusion",
        "این درس به موضوع «Local File Inclusion» در بخش امنیت PHP می‌پردازد. مبانی امنیت سمت سرور و کلاینت، اعتبارسنجی و پاک‌سازی و escape، XSS و انواع آن، CSRF و توکن، SQL injection و prepared statement، command injection، path traversal، آسیب‌پذیری آپلود، RCE و LFI و RFI، امنیت session و password_hash و verify و rehash، تصادف امن، رمزنگاری OpenSSL و Sodium، HTTPS و هدرها و CSP و CORS، مدیریت secret و وابستگی و خطا و production و audit را یاد می‌گیرید.",
        ["Local File Inclusion: هر ورودی نامعتمد را در مرز اعتماد اعتبارسنجی و خروجی را escape کنید.", "Local File Inclusion: از prepared statement، password_hash، random_bytes و توکن CSRF استفاده کنید و دسترسی فایل و دستور را محدود نمایید.", "تمرین کاربردی: یک فرم و ورودی و خروجی و ذخیرهٔ رمز و آپلود را با کنترل‌های امنیتی پیاده‌سازی و بررسی نمایید."],
        "<?php\n// PHP lesson 1205: Local File Inclusion\n$pages = ['home' => 'home.php', 'about' => 'about.php'];\n$page = 'home';\necho $pages[$page] ?? 'not found';",
        "خروجی نمونه:\nhome.php\nنکته: نمونهٔ درس «Local File Inclusion» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "امنیت را در تمام لایه‌ها اعمال کنید؛ هیچ‌گاه رمزنگاری یا احراز هویت را دست‌ساز نسازید و secretها را از کد جدا نگه دارید.",
        "php");

    add(1206,
        "Remote File Inclusion",
        "این درس به موضوع «Remote File Inclusion» در بخش امنیت PHP می‌پردازد. مبانی امنیت سمت سرور و کلاینت، اعتبارسنجی و پاک‌سازی و escape، XSS و انواع آن، CSRF و توکن، SQL injection و prepared statement، command injection، path traversal، آسیب‌پذیری آپلود، RCE و LFI و RFI، امنیت session و password_hash و verify و rehash، تصادف امن، رمزنگاری OpenSSL و Sodium، HTTPS و هدرها و CSP و CORS، مدیریت secret و وابستگی و خطا و production و audit را یاد می‌گیرید.",
        ["Remote File Inclusion: هر ورودی نامعتمد را در مرز اعتماد اعتبارسنجی و خروجی را escape کنید.", "Remote File Inclusion: از prepared statement، password_hash، random_bytes و توکن CSRF استفاده کنید و دسترسی فایل و دستور را محدود نمایید.", "تمرین کاربردی: یک فرم و ورودی و خروجی و ذخیرهٔ رمز و آپلود را با کنترل‌های امنیتی پیاده‌سازی و بررسی نمایید."],
        "<?php\n// PHP lesson 1206: Remote File Inclusion\n$allowUrlInclude = ini_get('allow_url_include');\necho empty($allowUrlInclude) ? 'Remote file inclusion disabled' : 'Remote inclusion enabled';",
        "خروجی نمونه:\nRemote file inclusion disabled\nنکته: نمونهٔ درس «Remote File Inclusion» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "امنیت را در تمام لایه‌ها اعمال کنید؛ هیچ‌گاه رمزنگاری یا احراز هویت را دست‌ساز نسازید و secretها را از کد جدا نگه دارید.",
        "php");

    add(1207,
        "Session Fixation",
        "این درس به موضوع «Session Fixation» در بخش امنیت PHP می‌پردازد. مبانی امنیت سمت سرور و کلاینت، اعتبارسنجی و پاک‌سازی و escape، XSS و انواع آن، CSRF و توکن، SQL injection و prepared statement، command injection، path traversal، آسیب‌پذیری آپلود، RCE و LFI و RFI، امنیت session و password_hash و verify و rehash، تصادف امن، رمزنگاری OpenSSL و Sodium، HTTPS و هدرها و CSP و CORS، مدیریت secret و وابستگی و خطا و production و audit را یاد می‌گیرید.",
        ["Session Fixation: هر ورودی نامعتمد را در مرز اعتماد اعتبارسنجی و خروجی را escape کنید.", "Session Fixation: از prepared statement، password_hash، random_bytes و توکن CSRF استفاده کنید و دسترسی فایل و دستور را محدود نمایید.", "تمرین کاربردی: یک فرم و ورودی و خروجی و ذخیرهٔ رمز و آپلود را با کنترل‌های امنیتی پیاده‌سازی و بررسی نمایید."],
        "<?php\n// PHP lesson 1207: Session Fixation\necho 'Regenerate session ID after login with session_regenerate_id(true).';",
        "خروجی نمونه:\nRegenerate session ID after login with session_regenerate_id(true).\nنکته: نمونهٔ درس «Session Fixation» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "امنیت را در تمام لایه‌ها اعمال کنید؛ هیچ‌گاه رمزنگاری یا احراز هویت را دست‌ساز نسازید و secretها را از کد جدا نگه دارید.",
        "php");

    add(1208,
        "Session Hijacking",
        "این درس به موضوع «Session Hijacking» در بخش امنیت PHP می‌پردازد. مبانی امنیت سمت سرور و کلاینت، اعتبارسنجی و پاک‌سازی و escape، XSS و انواع آن، CSRF و توکن، SQL injection و prepared statement، command injection، path traversal، آسیب‌پذیری آپلود، RCE و LFI و RFI، امنیت session و password_hash و verify و rehash، تصادف امن، رمزنگاری OpenSSL و Sodium، HTTPS و هدرها و CSP و CORS، مدیریت secret و وابستگی و خطا و production و audit را یاد می‌گیرید.",
        ["Session Hijacking: هر ورودی نامعتمد را در مرز اعتماد اعتبارسنجی و خروجی را escape کنید.", "Session Hijacking: از prepared statement، password_hash، random_bytes و توکن CSRF استفاده کنید و دسترسی فایل و دستور را محدود نمایید.", "تمرین کاربردی: یک فرم و ورودی و خروجی و ذخیرهٔ رمز و آپلود را با کنترل‌های امنیتی پیاده‌سازی و بررسی نمایید."],
        "<?php\n// PHP lesson 1208: Session Hijacking\n$cookieParams = ['httponly' => true, 'secure' => true, 'samesite' => 'Strict'];\necho json_encode($cookieParams);",
        "خروجی نمونه:\n{\"httponly\":true,\"secure\":true,\"samesite\":\"Strict\"}\nنکته: نمونهٔ درس «Session Hijacking» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "امنیت را در تمام لایه‌ها اعمال کنید؛ هیچ‌گاه رمزنگاری یا احراز هویت را دست‌ساز نسازید و secretها را از کد جدا نگه دارید.",
        "php");

    add(1209,
        "Secure Session Configuration",
        "این درس به موضوع «Secure Session Configuration» در بخش امنیت PHP می‌پردازد. مبانی امنیت سمت سرور و کلاینت، اعتبارسنجی و پاک‌سازی و escape، XSS و انواع آن، CSRF و توکن، SQL injection و prepared statement، command injection، path traversal، آسیب‌پذیری آپلود، RCE و LFI و RFI، امنیت session و password_hash و verify و rehash، تصادف امن، رمزنگاری OpenSSL و Sodium، HTTPS و هدرها و CSP و CORS، مدیریت secret و وابستگی و خطا و production و audit را یاد می‌گیرید.",
        ["Secure Session Configuration: هر ورودی نامعتمد را در مرز اعتماد اعتبارسنجی و خروجی را escape کنید.", "Secure Session Configuration: از prepared statement، password_hash، random_bytes و توکن CSRF استفاده کنید و دسترسی فایل و دستور را محدود نمایید.", "تمرین کاربردی: یک فرم و ورودی و خروجی و ذخیرهٔ رمز و آپلود را با کنترل‌های امنیتی پیاده‌سازی و بررسی نمایید."],
        "<?php\n// PHP lesson 1209: Secure Session Configuration\nini_set('session.cookie_httponly', '1');\nini_set('session.cookie_samesite', 'Strict');\nini_set('session.use_strict_mode', '1');\necho ini_get('session.cookie_httponly') . ' / ' . ini_get('session.cookie_samesite');",
        "خروجی نمونه:\n1 / Strict\nنکته: نمونهٔ درس «Secure Session Configuration» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "امنیت را در تمام لایه‌ها اعمال کنید؛ هیچ‌گاه رمزنگاری یا احراز هویت را دست‌ساز نسازید و secretها را از کد جدا نگه دارید.",
        "php");

    add(1210,
        "Password Hashing",
        "این درس به موضوع «Password Hashing» در بخش امنیت PHP می‌پردازد. مبانی امنیت سمت سرور و کلاینت، اعتبارسنجی و پاک‌سازی و escape، XSS و انواع آن، CSRF و توکن، SQL injection و prepared statement، command injection، path traversal، آسیب‌پذیری آپلود، RCE و LFI و RFI، امنیت session و password_hash و verify و rehash، تصادف امن، رمزنگاری OpenSSL و Sodium، HTTPS و هدرها و CSP و CORS، مدیریت secret و وابستگی و خطا و production و audit را یاد می‌گیرید.",
        ["Password Hashing: هر ورودی نامعتمد را در مرز اعتماد اعتبارسنجی و خروجی را escape کنید.", "Password Hashing: از prepared statement، password_hash، random_bytes و توکن CSRF استفاده کنید و دسترسی فایل و دستور را محدود نمایید.", "تمرین کاربردی: یک فرم و ورودی و خروجی و ذخیرهٔ رمز و آپلود را با کنترل‌های امنیتی پیاده‌سازی و بررسی نمایید."],
        "<?php\n// PHP lesson 1210: Password Hashing\n$hash = password_hash('secret123', PASSWORD_DEFAULT);\necho password_verify('secret123', $hash) ? 'Password verified' : 'Wrong password';",
        "خروجی نمونه:\nPassword verified\nنکته: نمونهٔ درس «Password Hashing» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "امنیت را در تمام لایه‌ها اعمال کنید؛ هیچ‌گاه رمزنگاری یا احراز هویت را دست‌ساز نسازید و secretها را از کد جدا نگه دارید.",
        "php");

    add(1211,
        "password_hash()",
        "این درس به موضوع «password_hash()» در بخش امنیت PHP می‌پردازد. مبانی امنیت سمت سرور و کلاینت، اعتبارسنجی و پاک‌سازی و escape، XSS و انواع آن، CSRF و توکن، SQL injection و prepared statement، command injection، path traversal، آسیب‌پذیری آپلود، RCE و LFI و RFI، امنیت session و password_hash و verify و rehash، تصادف امن، رمزنگاری OpenSSL و Sodium، HTTPS و هدرها و CSP و CORS، مدیریت secret و وابستگی و خطا و production و audit را یاد می‌گیرید.",
        ["password_hash(): هر ورودی نامعتمد را در مرز اعتماد اعتبارسنجی و خروجی را escape کنید.", "password_hash(): از prepared statement، password_hash، random_bytes و توکن CSRF استفاده کنید و دسترسی فایل و دستور را محدود نمایید.", "تمرین کاربردی: یک فرم و ورودی و خروجی و ذخیرهٔ رمز و آپلود را با کنترل‌های امنیتی پیاده‌سازی و بررسی نمایید."],
        "<?php\n// PHP lesson 1211: password_hash()\n$hash = password_hash('StrongPass!', PASSWORD_DEFAULT);\necho str_starts_with($hash, '$2y$') || str_starts_with($hash, '$argon') ? 'Secure hash produced' : 'Unexpected hash';",
        "خروجی نمونه:\nSecure hash produced\nنکته: نمونهٔ درس «password_hash()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "امنیت را در تمام لایه‌ها اعمال کنید؛ هیچ‌گاه رمزنگاری یا احراز هویت را دست‌ساز نسازید و secretها را از کد جدا نگه دارید.",
        "php");

    add(1212,
        "password_verify()",
        "این درس به موضوع «password_verify()» در بخش امنیت PHP می‌پردازد. مبانی امنیت سمت سرور و کلاینت، اعتبارسنجی و پاک‌سازی و escape، XSS و انواع آن، CSRF و توکن، SQL injection و prepared statement، command injection، path traversal، آسیب‌پذیری آپلود، RCE و LFI و RFI، امنیت session و password_hash و verify و rehash، تصادف امن، رمزنگاری OpenSSL و Sodium، HTTPS و هدرها و CSP و CORS، مدیریت secret و وابستگی و خطا و production و audit را یاد می‌گیرید.",
        ["password_verify(): هر ورودی نامعتمد را در مرز اعتماد اعتبارسنجی و خروجی را escape کنید.", "password_verify(): از prepared statement، password_hash، random_bytes و توکن CSRF استفاده کنید و دسترسی فایل و دستور را محدود نمایید.", "تمرین کاربردی: یک فرم و ورودی و خروجی و ذخیرهٔ رمز و آپلود را با کنترل‌های امنیتی پیاده‌سازی و بررسی نمایید."],
        "<?php\n// PHP lesson 1212: password_verify()\n$hash = password_hash('my-secret', PASSWORD_DEFAULT);\nvar_dump(password_verify('my-secret', $hash));\nvar_dump(password_verify('wrong', $hash));",
        "خروجی نمونه:\nbool(true)\nbool(false)\nنکته: نمونهٔ درس «password_verify()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "امنیت را در تمام لایه‌ها اعمال کنید؛ هیچ‌گاه رمزنگاری یا احراز هویت را دست‌ساز نسازید و secretها را از کد جدا نگه دارید.",
        "php");

    add(1213,
        "password_needs_rehash()",
        "این درس به موضوع «password_needs_rehash()» در بخش امنیت PHP می‌پردازد. مبانی امنیت سمت سرور و کلاینت، اعتبارسنجی و پاک‌سازی و escape، XSS و انواع آن، CSRF و توکن، SQL injection و prepared statement، command injection، path traversal، آسیب‌پذیری آپلود، RCE و LFI و RFI، امنیت session و password_hash و verify و rehash، تصادف امن، رمزنگاری OpenSSL و Sodium، HTTPS و هدرها و CSP و CORS، مدیریت secret و وابستگی و خطا و production و audit را یاد می‌گیرید.",
        ["password_needs_rehash(): هر ورودی نامعتمد را در مرز اعتماد اعتبارسنجی و خروجی را escape کنید.", "password_needs_rehash(): از prepared statement، password_hash، random_bytes و توکن CSRF استفاده کنید و دسترسی فایل و دستور را محدود نمایید.", "تمرین کاربردی: یک فرم و ورودی و خروجی و ذخیرهٔ رمز و آپلود را با کنترل‌های امنیتی پیاده‌سازی و بررسی نمایید."],
        "<?php\n// PHP lesson 1213: password_needs_rehash()\n$hash = password_hash('secret', PASSWORD_DEFAULT);\nvar_dump(password_needs_rehash($hash, PASSWORD_DEFAULT));",
        "خروجی نمونه:\nbool(false)\nنکته: نمونهٔ درس «password_needs_rehash()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "امنیت را در تمام لایه‌ها اعمال کنید؛ هیچ‌گاه رمزنگاری یا احراز هویت را دست‌ساز نسازید و secretها را از کد جدا نگه دارید.",
        "php");

    add(1214,
        "Cryptographically Secure Randomness",
        "این درس به موضوع «Cryptographically Secure Randomness» در بخش امنیت PHP می‌پردازد. مبانی امنیت سمت سرور و کلاینت، اعتبارسنجی و پاک‌سازی و escape، XSS و انواع آن، CSRF و توکن، SQL injection و prepared statement، command injection، path traversal، آسیب‌پذیری آپلود، RCE و LFI و RFI، امنیت session و password_hash و verify و rehash، تصادف امن، رمزنگاری OpenSSL و Sodium، HTTPS و هدرها و CSP و CORS، مدیریت secret و وابستگی و خطا و production و audit را یاد می‌گیرید.",
        ["Cryptographically Secure Randomness: هر ورودی نامعتمد را در مرز اعتماد اعتبارسنجی و خروجی را escape کنید.", "Cryptographically Secure Randomness: از prepared statement، password_hash، random_bytes و توکن CSRF استفاده کنید و دسترسی فایل و دستور را محدود نمایید.", "تمرین کاربردی: یک فرم و ورودی و خروجی و ذخیرهٔ رمز و آپلود را با کنترل‌های امنیتی پیاده‌سازی و بررسی نمایید."],
        "<?php\n// PHP lesson 1214: Cryptographically Secure Randomness\n$bytes = random_bytes(16);\necho strlen($bytes) === 16 ? '16 secure random bytes generated' : 'Failed';",
        "خروجی نمونه:\n16 secure random bytes generated\nنکته: نمونهٔ درس «Cryptographically Secure Randomness» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "امنیت را در تمام لایه‌ها اعمال کنید؛ هیچ‌گاه رمزنگاری یا احراز هویت را دست‌ساز نسازید و secretها را از کد جدا نگه دارید.",
        "php");

    add(1215,
        "random_bytes()",
        "این درس به موضوع «random_bytes()» در بخش امنیت PHP می‌پردازد. مبانی امنیت سمت سرور و کلاینت، اعتبارسنجی و پاک‌سازی و escape، XSS و انواع آن، CSRF و توکن، SQL injection و prepared statement، command injection، path traversal، آسیب‌پذیری آپلود، RCE و LFI و RFI، امنیت session و password_hash و verify و rehash، تصادف امن، رمزنگاری OpenSSL و Sodium، HTTPS و هدرها و CSP و CORS، مدیریت secret و وابستگی و خطا و production و audit را یاد می‌گیرید.",
        ["random_bytes(): هر ورودی نامعتمد را در مرز اعتماد اعتبارسنجی و خروجی را escape کنید.", "random_bytes(): از prepared statement، password_hash، random_bytes و توکن CSRF استفاده کنید و دسترسی فایل و دستور را محدود نمایید.", "تمرین کاربردی: یک فرم و ورودی و خروجی و ذخیرهٔ رمز و آپلود را با کنترل‌های امنیتی پیاده‌سازی و بررسی نمایید."],
        "<?php\n// PHP lesson 1215: random_bytes()\n$bytes = random_bytes(8);\necho strlen($bytes);",
        "خروجی نمونه:\n8\nنکته: نمونهٔ درس «random_bytes()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "امنیت را در تمام لایه‌ها اعمال کنید؛ هیچ‌گاه رمزنگاری یا احراز هویت را دست‌ساز نسازید و secretها را از کد جدا نگه دارید.",
        "php");

    add(1216,
        "random_int()",
        "این درس به موضوع «random_int()» در بخش امنیت PHP می‌پردازد. مبانی امنیت سمت سرور و کلاینت، اعتبارسنجی و پاک‌سازی و escape، XSS و انواع آن، CSRF و توکن، SQL injection و prepared statement، command injection، path traversal، آسیب‌پذیری آپلود، RCE و LFI و RFI، امنیت session و password_hash و verify و rehash، تصادف امن، رمزنگاری OpenSSL و Sodium، HTTPS و هدرها و CSP و CORS، مدیریت secret و وابستگی و خطا و production و audit را یاد می‌گیرید.",
        ["random_int(): هر ورودی نامعتمد را در مرز اعتماد اعتبارسنجی و خروجی را escape کنید.", "random_int(): از prepared statement، password_hash، random_bytes و توکن CSRF استفاده کنید و دسترسی فایل و دستور را محدود نمایید.", "تمرین کاربردی: یک فرم و ورودی و خروجی و ذخیرهٔ رمز و آپلود را با کنترل‌های امنیتی پیاده‌سازی و بررسی نمایید."],
        "<?php\n// PHP lesson 1216: random_int()\n$value = random_int(1, 10);\necho ($value >= 1 && $value <= 10) ? 'Random int in range' : 'Out of range';",
        "خروجی نمونه:\nRandom int in range\nنکته: نمونهٔ درس «random_int()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "امنیت را در تمام لایه‌ها اعمال کنید؛ هیچ‌گاه رمزنگاری یا احراز هویت را دست‌ساز نسازید و secretها را از کد جدا نگه دارید.",
        "php");

    add(1217,
        "Encryption and Decryption",
        "این درس به موضوع «Encryption and Decryption» در بخش امنیت PHP می‌پردازد. مبانی امنیت سمت سرور و کلاینت، اعتبارسنجی و پاک‌سازی و escape، XSS و انواع آن، CSRF و توکن، SQL injection و prepared statement، command injection، path traversal، آسیب‌پذیری آپلود، RCE و LFI و RFI، امنیت session و password_hash و verify و rehash، تصادف امن، رمزنگاری OpenSSL و Sodium، HTTPS و هدرها و CSP و CORS، مدیریت secret و وابستگی و خطا و production و audit را یاد می‌گیرید.",
        ["Encryption and Decryption: هر ورودی نامعتمد را در مرز اعتماد اعتبارسنجی و خروجی را escape کنید.", "Encryption and Decryption: از prepared statement، password_hash، random_bytes و توکن CSRF استفاده کنید و دسترسی فایل و دستور را محدود نمایید.", "تمرین کاربردی: یک فرم و ورودی و خروجی و ذخیرهٔ رمز و آپلود را با کنترل‌های امنیتی پیاده‌سازی و بررسی نمایید."],
        "<?php\n// PHP lesson 1217: Encryption and Decryption\n$key = random_bytes(32);\n$iv = random_bytes(16);\n$cipher = openssl_encrypt('secret', 'aes-256-cbc', $key, 0, $iv);\necho openssl_decrypt($cipher, 'aes-256-cbc', $key, 0, $iv);",
        "خروجی نمونه:\nsecret\nنکته: نمونهٔ درس «Encryption and Decryption» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "امنیت را در تمام لایه‌ها اعمال کنید؛ هیچ‌گاه رمزنگاری یا احراز هویت را دست‌ساز نسازید و secretها را از کد جدا نگه دارید.",
        "php");

    add(1218,
        "OpenSSL Security",
        "این درس به موضوع «OpenSSL Security» در بخش امنیت PHP می‌پردازد. مبانی امنیت سمت سرور و کلاینت، اعتبارسنجی و پاک‌سازی و escape، XSS و انواع آن، CSRF و توکن، SQL injection و prepared statement، command injection، path traversal، آسیب‌پذیری آپلود، RCE و LFI و RFI، امنیت session و password_hash و verify و rehash، تصادف امن، رمزنگاری OpenSSL و Sodium، HTTPS و هدرها و CSP و CORS، مدیریت secret و وابستگی و خطا و production و audit را یاد می‌گیرید.",
        ["OpenSSL Security: هر ورودی نامعتمد را در مرز اعتماد اعتبارسنجی و خروجی را escape کنید.", "OpenSSL Security: از prepared statement، password_hash، random_bytes و توکن CSRF استفاده کنید و دسترسی فایل و دستور را محدود نمایید.", "تمرین کاربردی: یک فرم و ورودی و خروجی و ذخیرهٔ رمز و آپلود را با کنترل‌های امنیتی پیاده‌سازی و بررسی نمایید."],
        "<?php\n// PHP lesson 1218: OpenSSL Security\n$ciphers = ['aes-256-gcm', 'aes-256-cbc'];\necho in_array('aes-256-gcm', $ciphers, true) ? 'AEAD cipher preferred' : 'Weak';",
        "خروجی نمونه:\nAEAD cipher preferred\nنکته: نمونهٔ درس «OpenSSL Security» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "امنیت را در تمام لایه‌ها اعمال کنید؛ هیچ‌گاه رمزنگاری یا احراز هویت را دست‌ساز نسازید و secretها را از کد جدا نگه دارید.",
        "php");

    add(1219,
        "Sodium Cryptography",
        "این درس به موضوع «Sodium Cryptography» در بخش امنیت PHP می‌پردازد. مبانی امنیت سمت سرور و کلاینت، اعتبارسنجی و پاک‌سازی و escape، XSS و انواع آن، CSRF و توکن، SQL injection و prepared statement، command injection، path traversal، آسیب‌پذیری آپلود، RCE و LFI و RFI، امنیت session و password_hash و verify و rehash، تصادف امن، رمزنگاری OpenSSL و Sodium، HTTPS و هدرها و CSP و CORS، مدیریت secret و وابستگی و خطا و production و audit را یاد می‌گیرید.",
        ["Sodium Cryptography: هر ورودی نامعتمد را در مرز اعتماد اعتبارسنجی و خروجی را escape کنید.", "Sodium Cryptography: از prepared statement، password_hash، random_bytes و توکن CSRF استفاده کنید و دسترسی فایل و دستور را محدود نمایید.", "تمرین کاربردی: یک فرم و ورودی و خروجی و ذخیرهٔ رمز و آپلود را با کنترل‌های امنیتی پیاده‌سازی و بررسی نمایید."],
        "<?php\n// PHP lesson 1219: Sodium Cryptography\n// افزونه sodium باید نصب باشد\n$key = sodium_crypto_secretbox_keygen();\n$nonce = random_bytes(SODIUM_CRYPTO_SECRETBOX_NONCEBYTES);\n$cipher = sodium_crypto_secretbox('secret', $nonce, $key);\necho sodium_crypto_secretbox_open($cipher, $nonce, $key);",
        "خروجی نمونه:\nsecret\nنکته: نمونهٔ درس «Sodium Cryptography» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "امنیت را در تمام لایه‌ها اعمال کنید؛ هیچ‌گاه رمزنگاری یا احراز هویت را دست‌ساز نسازید و secretها را از کد جدا نگه دارید.",
        "php");

    add(1220,
        "HTTPS and TLS",
        "این درس به موضوع «HTTPS and TLS» در بخش امنیت PHP می‌پردازد. مبانی امنیت سمت سرور و کلاینت، اعتبارسنجی و پاک‌سازی و escape، XSS و انواع آن، CSRF و توکن، SQL injection و prepared statement، command injection، path traversal، آسیب‌پذیری آپلود، RCE و LFI و RFI، امنیت session و password_hash و verify و rehash، تصادف امن، رمزنگاری OpenSSL و Sodium، HTTPS و هدرها و CSP و CORS، مدیریت secret و وابستگی و خطا و production و audit را یاد می‌گیرید.",
        ["HTTPS and TLS: هر ورودی نامعتمد را در مرز اعتماد اعتبارسنجی و خروجی را escape کنید.", "HTTPS and TLS: از prepared statement، password_hash، random_bytes و توکن CSRF استفاده کنید و دسترسی فایل و دستور را محدود نمایید.", "تمرین کاربردی: یک فرم و ورودی و خروجی و ذخیرهٔ رمز و آپلود را با کنترل‌های امنیتی پیاده‌سازی و بررسی نمایید."],
        "<?php\n// PHP lesson 1220: HTTPS and TLS\n$isHttps = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off');\necho $isHttps ? 'HTTPS connection' : 'HTTPS required in production';",
        "خروجی نمونه:\nHTTPS required in production\nنکته: نمونهٔ درس «HTTPS and TLS» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "امنیت را در تمام لایه‌ها اعمال کنید؛ هیچ‌گاه رمزنگاری یا احراز هویت را دست‌ساز نسازید و secretها را از کد جدا نگه دارید.",
        "php");

    add(1221,
        "Secure HTTP Headers",
        "این درس به موضوع «Secure HTTP Headers» در بخش امنیت PHP می‌پردازد. مبانی امنیت سمت سرور و کلاینت، اعتبارسنجی و پاک‌سازی و escape، XSS و انواع آن، CSRF و توکن، SQL injection و prepared statement، command injection، path traversal، آسیب‌پذیری آپلود، RCE و LFI و RFI، امنیت session و password_hash و verify و rehash، تصادف امن، رمزنگاری OpenSSL و Sodium، HTTPS و هدرها و CSP و CORS، مدیریت secret و وابستگی و خطا و production و audit را یاد می‌گیرید.",
        ["Secure HTTP Headers: هر ورودی نامعتمد را در مرز اعتماد اعتبارسنجی و خروجی را escape کنید.", "Secure HTTP Headers: از prepared statement، password_hash، random_bytes و توکن CSRF استفاده کنید و دسترسی فایل و دستور را محدود نمایید.", "تمرین کاربردی: یک فرم و ورودی و خروجی و ذخیرهٔ رمز و آپلود را با کنترل‌های امنیتی پیاده‌سازی و بررسی نمایید."],
        "<?php\n// PHP lesson 1221: Secure HTTP Headers\n$headers = ['X-Content-Type-Options' => 'nosniff', 'X-Frame-Options' => 'DENY', 'Referrer-Policy' => 'no-referrer'];\nforeach ($headers as $name => $value) { echo $name . ': ' . $value . PHP_EOL; }",
        "خروجی نمونه:\nX-Content-Type-Options: nosniff\nX-Frame-Options: DENY\nReferrer-Policy: no-referrer\nنکته: نمونهٔ درس «Secure HTTP Headers» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "امنیت را در تمام لایه‌ها اعمال کنید؛ هیچ‌گاه رمزنگاری یا احراز هویت را دست‌ساز نسازید و secretها را از کد جدا نگه دارید.",
        "php");

    add(1222,
        "Content Security Policy",
        "این درس به موضوع «Content Security Policy» در بخش امنیت PHP می‌پردازد. مبانی امنیت سمت سرور و کلاینت، اعتبارسنجی و پاک‌سازی و escape، XSS و انواع آن، CSRF و توکن، SQL injection و prepared statement، command injection، path traversal، آسیب‌پذیری آپلود، RCE و LFI و RFI، امنیت session و password_hash و verify و rehash، تصادف امن، رمزنگاری OpenSSL و Sodium، HTTPS و هدرها و CSP و CORS، مدیریت secret و وابستگی و خطا و production و audit را یاد می‌گیرید.",
        ["Content Security Policy: هر ورودی نامعتمد را در مرز اعتماد اعتبارسنجی و خروجی را escape کنید.", "Content Security Policy: از prepared statement، password_hash، random_bytes و توکن CSRF استفاده کنید و دسترسی فایل و دستور را محدود نمایید.", "تمرین کاربردی: یک فرم و ورودی و خروجی و ذخیرهٔ رمز و آپلود را با کنترل‌های امنیتی پیاده‌سازی و بررسی نمایید."],
        "<?php\n// PHP lesson 1222: Content Security Policy\n$csp = \"default-src 'self'; script-src 'self'\";\necho \"Content-Security-Policy: $csp\";",
        "خروجی نمونه:\nContent-Security-Policy: default-src 'self'; script-src 'self'\nنکته: نمونهٔ درس «Content Security Policy» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "امنیت را در تمام لایه‌ها اعمال کنید؛ هیچ‌گاه رمزنگاری یا احراز هویت را دست‌ساز نسازید و secretها را از کد جدا نگه دارید.",
        "php");

    add(1223,
        "CORS",
        "این درس به موضوع «CORS» در بخش امنیت PHP می‌پردازد. مبانی امنیت سمت سرور و کلاینت، اعتبارسنجی و پاک‌سازی و escape، XSS و انواع آن، CSRF و توکن، SQL injection و prepared statement، command injection، path traversal، آسیب‌پذیری آپلود، RCE و LFI و RFI، امنیت session و password_hash و verify و rehash، تصادف امن، رمزنگاری OpenSSL و Sodium، HTTPS و هدرها و CSP و CORS، مدیریت secret و وابستگی و خطا و production و audit را یاد می‌گیرید.",
        ["CORS: هر ورودی نامعتمد را در مرز اعتماد اعتبارسنجی و خروجی را escape کنید.", "CORS: از prepared statement، password_hash، random_bytes و توکن CSRF استفاده کنید و دسترسی فایل و دستور را محدود نمایید.", "تمرین کاربردی: یک فرم و ورودی و خروجی و ذخیرهٔ رمز و آپلود را با کنترل‌های امنیتی پیاده‌سازی و بررسی نمایید."],
        "<?php\n// PHP lesson 1223: CORS\n$origin = 'https://example.com';\n$allowed = ['https://example.com'];\necho in_array($origin, $allowed, true) ? 'Access-Control-Allow-Origin: ' . $origin : 'Origin rejected';",
        "خروجی نمونه:\nAccess-Control-Allow-Origin: https://example.com\nنکته: نمونهٔ درس «CORS» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "امنیت را در تمام لایه‌ها اعمال کنید؛ هیچ‌گاه رمزنگاری یا احراز هویت را دست‌ساز نسازید و secretها را از کد جدا نگه دارید.",
        "php");

    add(1224,
        "Secrets Management",
        "این درس به موضوع «Secrets Management» در بخش امنیت PHP می‌پردازد. مبانی امنیت سمت سرور و کلاینت، اعتبارسنجی و پاک‌سازی و escape، XSS و انواع آن، CSRF و توکن، SQL injection و prepared statement، command injection، path traversal، آسیب‌پذیری آپلود، RCE و LFI و RFI، امنیت session و password_hash و verify و rehash، تصادف امن، رمزنگاری OpenSSL و Sodium، HTTPS و هدرها و CSP و CORS، مدیریت secret و وابستگی و خطا و production و audit را یاد می‌گیرید.",
        ["Secrets Management: هر ورودی نامعتمد را در مرز اعتماد اعتبارسنجی و خروجی را escape کنید.", "Secrets Management: از prepared statement، password_hash، random_bytes و توکن CSRF استفاده کنید و دسترسی فایل و دستور را محدود نمایید.", "تمرین کاربردی: یک فرم و ورودی و خروجی و ذخیرهٔ رمز و آپلود را با کنترل‌های امنیتی پیاده‌سازی و بررسی نمایید."],
        "<?php\n// PHP lesson 1224: Secrets Management\n$secret = getenv('APP_SECRET');\necho $secret === false ? 'Secret loaded from environment, not source code' : 'Secret available at runtime';",
        "خروجی نمونه:\nSecret loaded from environment, not source code\nنکته: نمونهٔ درس «Secrets Management» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "امنیت را در تمام لایه‌ها اعمال کنید؛ هیچ‌گاه رمزنگاری یا احراز هویت را دست‌ساز نسازید و secretها را از کد جدا نگه دارید.",
        "php");

    add(1225,
        "Environment Configuration",
        "این درس به موضوع «Environment Configuration» در بخش امنیت PHP می‌پردازد. مبانی امنیت سمت سرور و کلاینت، اعتبارسنجی و پاک‌سازی و escape، XSS و انواع آن، CSRF و توکن، SQL injection و prepared statement، command injection، path traversal، آسیب‌پذیری آپلود، RCE و LFI و RFI، امنیت session و password_hash و verify و rehash، تصادف امن، رمزنگاری OpenSSL و Sodium، HTTPS و هدرها و CSP و CORS، مدیریت secret و وابستگی و خطا و production و audit را یاد می‌گیرید.",
        ["Environment Configuration: هر ورودی نامعتمد را در مرز اعتماد اعتبارسنجی و خروجی را escape کنید.", "Environment Configuration: از prepared statement، password_hash، random_bytes و توکن CSRF استفاده کنید و دسترسی فایل و دستور را محدود نمایید.", "تمرین کاربردی: یک فرم و ورودی و خروجی و ذخیرهٔ رمز و آپلود را با کنترل‌های امنیتی پیاده‌سازی و بررسی نمایید."],
        "<?php\n// PHP lesson 1225: Environment Configuration\n$env = getenv('APP_ENV') ?: 'production';\necho 'Environment: ' . $env;",
        "خروجی نمونه:\nEnvironment: production\nنکته: نمونهٔ درس «Environment Configuration» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "امنیت را در تمام لایه‌ها اعمال کنید؛ هیچ‌گاه رمزنگاری یا احراز هویت را دست‌ساز نسازید و secretها را از کد جدا نگه دارید.",
        "php");

    add(1226,
        "Dependency Vulnerabilities",
        "این درس به موضوع «Dependency Vulnerabilities» در بخش امنیت PHP می‌پردازد. مبانی امنیت سمت سرور و کلاینت، اعتبارسنجی و پاک‌سازی و escape، XSS و انواع آن، CSRF و توکن، SQL injection و prepared statement، command injection، path traversal، آسیب‌پذیری آپلود، RCE و LFI و RFI، امنیت session و password_hash و verify و rehash، تصادف امن، رمزنگاری OpenSSL و Sodium، HTTPS و هدرها و CSP و CORS، مدیریت secret و وابستگی و خطا و production و audit را یاد می‌گیرید.",
        ["Dependency Vulnerabilities: هر ورودی نامعتمد را در مرز اعتماد اعتبارسنجی و خروجی را escape کنید.", "Dependency Vulnerabilities: از prepared statement، password_hash، random_bytes و توکن CSRF استفاده کنید و دسترسی فایل و دستور را محدود نمایید.", "تمرین کاربردی: یک فرم و ورودی و خروجی و ذخیرهٔ رمز و آپلود را با کنترل‌های امنیتی پیاده‌سازی و بررسی نمایید."],
        "composer audit\n# PHP lesson 1226: Dependency Vulnerabilities",
        "خروجی نمونه:\nآسیب‌پذیری‌های امنیتی وابستگی‌ها بررسی می‌شوند.\nنکته: نمونهٔ درس «Dependency Vulnerabilities» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "امنیت را در تمام لایه‌ها اعمال کنید؛ هیچ‌گاه رمزنگاری یا احراز هویت را دست‌ساز نسازید و secretها را از کد جدا نگه دارید.",
        "bash");

    add(1227,
        "Secure Error Handling",
        "این درس به موضوع «Secure Error Handling» در بخش امنیت PHP می‌پردازد. مبانی امنیت سمت سرور و کلاینت، اعتبارسنجی و پاک‌سازی و escape، XSS و انواع آن، CSRF و توکن، SQL injection و prepared statement، command injection، path traversal، آسیب‌پذیری آپلود، RCE و LFI و RFI، امنیت session و password_hash و verify و rehash، تصادف امن، رمزنگاری OpenSSL و Sodium، HTTPS و هدرها و CSP و CORS، مدیریت secret و وابستگی و خطا و production و audit را یاد می‌گیرید.",
        ["Secure Error Handling: هر ورودی نامعتمد را در مرز اعتماد اعتبارسنجی و خروجی را escape کنید.", "Secure Error Handling: از prepared statement، password_hash، random_bytes و توکن CSRF استفاده کنید و دسترسی فایل و دستور را محدود نمایید.", "تمرین کاربردی: یک فرم و ورودی و خروجی و ذخیرهٔ رمز و آپلود را با کنترل‌های امنیتی پیاده‌سازی و بررسی نمایید."],
        "<?php\n// PHP lesson 1227: Secure Error Handling\nini_set('display_errors', '0');\nini_set('log_errors', '1');\ntry {\n    throw new RuntimeException('database details');\n} catch (Throwable $e) {\n    echo 'An error occurred. Please try again.';\n}",
        "خروجی نمونه:\nAn error occurred. Please try again.\nنکته: نمونهٔ درس «Secure Error Handling» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "امنیت را در تمام لایه‌ها اعمال کنید؛ هیچ‌گاه رمزنگاری یا احراز هویت را دست‌ساز نسازید و secretها را از کد جدا نگه دارید.",
        "php");

    add(1228,
        "Production Security",
        "این درس به موضوع «Production Security» در بخش امنیت PHP می‌پردازد. مبانی امنیت سمت سرور و کلاینت، اعتبارسنجی و پاک‌سازی و escape، XSS و انواع آن، CSRF و توکن، SQL injection و prepared statement، command injection، path traversal، آسیب‌پذیری آپلود، RCE و LFI و RFI، امنیت session و password_hash و verify و rehash، تصادف امن، رمزنگاری OpenSSL و Sodium، HTTPS و هدرها و CSP و CORS، مدیریت secret و وابستگی و خطا و production و audit را یاد می‌گیرید.",
        ["Production Security: هر ورودی نامعتمد را در مرز اعتماد اعتبارسنجی و خروجی را escape کنید.", "Production Security: از prepared statement، password_hash، random_bytes و توکن CSRF استفاده کنید و دسترسی فایل و دستور را محدود نمایید.", "تمرین کاربردی: یک فرم و ورودی و خروجی و ذخیرهٔ رمز و آپلود را با کنترل‌های امنیتی پیاده‌سازی و بررسی نمایید."],
        "<?php\n// PHP lesson 1228: Production Security\n$settings = ['display_errors' => '0', 'expose_php' => '0', 'session.cookie_secure' => '1'];\necho 'Production hardening: ' . implode(', ', array_keys($settings));",
        "خروجی نمونه:\nProduction hardening: display_errors, expose_php, session.cookie_secure\nنکته: نمونهٔ درس «Production Security» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "امنیت را در تمام لایه‌ها اعمال کنید؛ هیچ‌گاه رمزنگاری یا احراز هویت را دست‌ساز نسازید و secretها را از کد جدا نگه دارید.",
        "php");

    add(1229,
        "Security Auditing",
        "این درس به موضوع «Security Auditing» در بخش امنیت PHP می‌پردازد. مبانی امنیت سمت سرور و کلاینت، اعتبارسنجی و پاک‌سازی و escape، XSS و انواع آن، CSRF و توکن، SQL injection و prepared statement، command injection، path traversal، آسیب‌پذیری آپلود، RCE و LFI و RFI، امنیت session و password_hash و verify و rehash، تصادف امن، رمزنگاری OpenSSL و Sodium، HTTPS و هدرها و CSP و CORS، مدیریت secret و وابستگی و خطا و production و audit را یاد می‌گیرید.",
        ["Security Auditing: هر ورودی نامعتمد را در مرز اعتماد اعتبارسنجی و خروجی را escape کنید.", "Security Auditing: از prepared statement، password_hash، random_bytes و توکن CSRF استفاده کنید و دسترسی فایل و دستور را محدود نمایید.", "تمرین کاربردی: یک فرم و ورودی و خروجی و ذخیرهٔ رمز و آپلود را با کنترل‌های امنیتی پیاده‌سازی و بررسی نمایید."],
        "<?php\n// PHP lesson 1229: Security Auditing\n$audit = ['Input validation' => true, 'Prepared statements' => true, 'Password hashing' => true];\necho count(array_filter($audit)) . '/' . count($audit) . ' security checks passed';",
        "خروجی نمونه:\n3/3 security checks passed\nنکته: نمونهٔ درس «Security Auditing» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "امنیت را در تمام لایه‌ها اعمال کنید؛ هیچ‌گاه رمزنگاری یا احراز هویت را دست‌ساز نسازید و secretها را از کد جدا نگه دارید.",
        "php");

    add(1230,
        "Secure Coding Best Practices",
        "این درس به موضوع «Secure Coding Best Practices» در بخش امنیت PHP می‌پردازد. مبانی امنیت سمت سرور و کلاینت، اعتبارسنجی و پاک‌سازی و escape، XSS و انواع آن، CSRF و توکن، SQL injection و prepared statement، command injection، path traversal، آسیب‌پذیری آپلود، RCE و LFI و RFI، امنیت session و password_hash و verify و rehash، تصادف امن، رمزنگاری OpenSSL و Sodium، HTTPS و هدرها و CSP و CORS، مدیریت secret و وابستگی و خطا و production و audit را یاد می‌گیرید.",
        ["Secure Coding Best Practices: هر ورودی نامعتمد را در مرز اعتماد اعتبارسنجی و خروجی را escape کنید.", "Secure Coding Best Practices: از prepared statement، password_hash، random_bytes و توکن CSRF استفاده کنید و دسترسی فایل و دستور را محدود نمایید.", "تمرین کاربردی: یک فرم و ورودی و خروجی و ذخیرهٔ رمز و آپلود را با کنترل‌های امنیتی پیاده‌سازی و بررسی نمایید."],
        "<?php\n// PHP lesson 1230: Secure Coding Best Practices\n$rules = ['Validate input', 'Escape output', 'Least privilege', 'Keep dependencies updated'];\necho implode(' | ', $rules);",
        "خروجی نمونه:\nValidate input | Escape output | Least privilege | Keep dependencies updated\nنکته: نمونهٔ درس «Secure Coding Best Practices» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "امنیت را در تمام لایه‌ها اعمال کنید؛ هیچ‌گاه رمزنگاری یا احراز هویت را دست‌ساز نسازید و secretها را از کد جدا نگه دارید.",
        "php");

})();
