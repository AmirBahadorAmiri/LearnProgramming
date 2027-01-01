(function () {
    const add = phpGroup("52. PHP Deployment and Server Configuration");

    add(1291,
        "PHP Deployment Fundamentals",
        "این درس به موضوع «PHP Deployment Fundamentals» در بخش استقرار و پیکربندی سرور می‌پردازد. استقرار PHP و تفاوت توسعه و production، فایل‌های پیکربندی و php.ini و ini_set، PHP-FPM و FastCGI، Apache و Nginx، virtual host و document root، متغیرهای محیطی و خطای production و مجوزها، استقرار Linux و shared hosting و VPS و Docker و image و CI/CD و release و zero-downtime و monitoring را یاد می‌گیرید.",
        ["PHP Deployment Fundamentals: تنظیمات و متغیرهای محیطی production را قبل از انتشار آماده کنید.", "PHP Deployment Fundamentals: در production نمایش خطا را خاموش، لاگ را فعال و دسترسی فایل‌ها را حداقلی کنید.", "تمرین کاربردی: یک برنامهٔ نمونه را با PHP-FPM یا Docker اجرا کنید و پیکربندی امن و چرخهٔ استقرار را بررسی نمایید."],
        "<?php\n// PHP lesson 1291: PHP Deployment Fundamentals\n$steps = ['Build', 'Test', 'Copy files', 'Run migrations', 'Restart services'];\necho implode(' -> ', $steps);",
        "خروجی نمونه:\nBuild -> Test -> Copy files -> Run migrations -> Restart services\nنکته: نمونهٔ درس «PHP Deployment Fundamentals» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استقرار را خودکار و قابل برگشت نگه دارید و قبل از انتشار health check و پشتیبان‌گیری را اجرا نمایید.",
        "php");

    add(1292,
        "Development vs Production",
        "این درس به موضوع «Development vs Production» در بخش استقرار و پیکربندی سرور می‌پردازد. استقرار PHP و تفاوت توسعه و production، فایل‌های پیکربندی و php.ini و ini_set، PHP-FPM و FastCGI، Apache و Nginx، virtual host و document root، متغیرهای محیطی و خطای production و مجوزها، استقرار Linux و shared hosting و VPS و Docker و image و CI/CD و release و zero-downtime و monitoring را یاد می‌گیرید.",
        ["Development vs Production: تنظیمات و متغیرهای محیطی production را قبل از انتشار آماده کنید.", "Development vs Production: در production نمایش خطا را خاموش، لاگ را فعال و دسترسی فایل‌ها را حداقلی کنید.", "تمرین کاربردی: یک برنامهٔ نمونه را با PHP-FPM یا Docker اجرا کنید و پیکربندی امن و چرخهٔ استقرار را بررسی نمایید."],
        "; development\ndisplay_errors = On\n; production\ndisplay_errors = Off\nlog_errors = On\n; PHP lesson 1292: Development vs Production",
        "خروجی نمونه:\nدر توسعه خطاها نمایش داده می‌شوند و در production لاگ می‌شوند.\nنکته: نمونهٔ درس «Development vs Production» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استقرار را خودکار و قابل برگشت نگه دارید و قبل از انتشار health check و پشتیبان‌گیری را اجرا نمایید.",
        "ini");

    add(1293,
        "PHP Configuration Files",
        "این درس به موضوع «PHP Configuration Files» در بخش استقرار و پیکربندی سرور می‌پردازد. استقرار PHP و تفاوت توسعه و production، فایل‌های پیکربندی و php.ini و ini_set، PHP-FPM و FastCGI، Apache و Nginx، virtual host و document root، متغیرهای محیطی و خطای production و مجوزها، استقرار Linux و shared hosting و VPS و Docker و image و CI/CD و release و zero-downtime و monitoring را یاد می‌گیرید.",
        ["PHP Configuration Files: تنظیمات و متغیرهای محیطی production را قبل از انتشار آماده کنید.", "PHP Configuration Files: در production نمایش خطا را خاموش، لاگ را فعال و دسترسی فایل‌ها را حداقلی کنید.", "تمرین کاربردی: یک برنامهٔ نمونه را با PHP-FPM یا Docker اجرا کنید و پیکربندی امن و چرخهٔ استقرار را بررسی نمایید."],
        "<?php\n// PHP lesson 1293: PHP Configuration Files\necho php_ini_loaded_file() !== false ? 'php.ini loaded' : 'Default configuration active';",
        "خروجی نمونه:\nphp.ini loaded\nنکته: نمونهٔ درس «PHP Configuration Files» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استقرار را خودکار و قابل برگشت نگه دارید و قبل از انتشار health check و پشتیبان‌گیری را اجرا نمایید.",
        "php");

    add(1294,
        "php.ini",
        "این درس به موضوع «php.ini» در بخش استقرار و پیکربندی سرور می‌پردازد. استقرار PHP و تفاوت توسعه و production، فایل‌های پیکربندی و php.ini و ini_set، PHP-FPM و FastCGI، Apache و Nginx، virtual host و document root، متغیرهای محیطی و خطای production و مجوزها، استقرار Linux و shared hosting و VPS و Docker و image و CI/CD و release و zero-downtime و monitoring را یاد می‌گیرید.",
        ["php.ini: تنظیمات و متغیرهای محیطی production را قبل از انتشار آماده کنید.", "php.ini: در production نمایش خطا را خاموش، لاگ را فعال و دسترسی فایل‌ها را حداقلی کنید.", "تمرین کاربردی: یک برنامهٔ نمونه را با PHP-FPM یا Docker اجرا کنید و پیکربندی امن و چرخهٔ استقرار را بررسی نمایید."],
        "memory_limit = 256M\nupload_max_filesize = 20M\npost_max_size = 24M\ndisplay_errors = Off\n; PHP lesson 1294: php.ini",
        "خروجی نمونه:\nنمونه تنظیمات مهم php.ini در production.\nنکته: نمونهٔ درس «php.ini» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استقرار را خودکار و قابل برگشت نگه دارید و قبل از انتشار health check و پشتیبان‌گیری را اجرا نمایید.",
        "ini");

    add(1295,
        "Runtime Configuration",
        "این درس به موضوع «Runtime Configuration» در بخش استقرار و پیکربندی سرور می‌پردازد. استقرار PHP و تفاوت توسعه و production، فایل‌های پیکربندی و php.ini و ini_set، PHP-FPM و FastCGI، Apache و Nginx، virtual host و document root، متغیرهای محیطی و خطای production و مجوزها، استقرار Linux و shared hosting و VPS و Docker و image و CI/CD و release و zero-downtime و monitoring را یاد می‌گیرید.",
        ["Runtime Configuration: تنظیمات و متغیرهای محیطی production را قبل از انتشار آماده کنید.", "Runtime Configuration: در production نمایش خطا را خاموش، لاگ را فعال و دسترسی فایل‌ها را حداقلی کنید.", "تمرین کاربردی: یک برنامهٔ نمونه را با PHP-FPM یا Docker اجرا کنید و پیکربندی امن و چرخهٔ استقرار را بررسی نمایید."],
        "<?php\n// PHP lesson 1295: Runtime Configuration\n$old = ini_set('memory_limit', '256M');\necho ini_get('memory_limit');",
        "خروجی نمونه:\n256M\nنکته: نمونهٔ درس «Runtime Configuration» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استقرار را خودکار و قابل برگشت نگه دارید و قبل از انتشار health check و پشتیبان‌گیری را اجرا نمایید.",
        "php");

    add(1296,
        "ini_set()",
        "این درس به موضوع «ini_set()» در بخش استقرار و پیکربندی سرور می‌پردازد. استقرار PHP و تفاوت توسعه و production، فایل‌های پیکربندی و php.ini و ini_set، PHP-FPM و FastCGI، Apache و Nginx، virtual host و document root، متغیرهای محیطی و خطای production و مجوزها، استقرار Linux و shared hosting و VPS و Docker و image و CI/CD و release و zero-downtime و monitoring را یاد می‌گیرید.",
        ["ini_set(): تنظیمات و متغیرهای محیطی production را قبل از انتشار آماده کنید.", "ini_set(): در production نمایش خطا را خاموش، لاگ را فعال و دسترسی فایل‌ها را حداقلی کنید.", "تمرین کاربردی: یک برنامهٔ نمونه را با PHP-FPM یا Docker اجرا کنید و پیکربندی امن و چرخهٔ استقرار را بررسی نمایید."],
        "<?php\n// PHP lesson 1296: ini_set()\nini_set('display_errors', '0');\necho ini_get('display_errors');",
        "خروجی نمونه:\n0\nنکته: نمونهٔ درس «ini_set()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استقرار را خودکار و قابل برگشت نگه دارید و قبل از انتشار health check و پشتیبان‌گیری را اجرا نمایید.",
        "php");

    add(1297,
        "PHP-FPM",
        "این درس به موضوع «PHP-FPM» در بخش استقرار و پیکربندی سرور می‌پردازد. استقرار PHP و تفاوت توسعه و production، فایل‌های پیکربندی و php.ini و ini_set، PHP-FPM و FastCGI، Apache و Nginx، virtual host و document root، متغیرهای محیطی و خطای production و مجوزها، استقرار Linux و shared hosting و VPS و Docker و image و CI/CD و release و zero-downtime و monitoring را یاد می‌گیرید.",
        ["PHP-FPM: تنظیمات و متغیرهای محیطی production را قبل از انتشار آماده کنید.", "PHP-FPM: در production نمایش خطا را خاموش، لاگ را فعال و دسترسی فایل‌ها را حداقلی کنید.", "تمرین کاربردی: یک برنامهٔ نمونه را با PHP-FPM یا Docker اجرا کنید و پیکربندی امن و چرخهٔ استقرار را بررسی نمایید."],
        "pm = dynamic\npm.max_children = 20\npm.start_servers = 4\npm.min_spare_servers = 2\npm.max_spare_servers = 6\n; PHP lesson 1297: PHP-FPM",
        "خروجی نمونه:\nپیکربندی نمونه PHP-FPM برای مدیریت فرایندها.\nنکته: نمونهٔ درس «PHP-FPM» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استقرار را خودکار و قابل برگشت نگه دارید و قبل از انتشار health check و پشتیبان‌گیری را اجرا نمایید.",
        "ini");

    add(1298,
        "FastCGI",
        "این درس به موضوع «FastCGI» در بخش استقرار و پیکربندی سرور می‌پردازد. استقرار PHP و تفاوت توسعه و production، فایل‌های پیکربندی و php.ini و ini_set، PHP-FPM و FastCGI، Apache و Nginx، virtual host و document root، متغیرهای محیطی و خطای production و مجوزها، استقرار Linux و shared hosting و VPS و Docker و image و CI/CD و release و zero-downtime و monitoring را یاد می‌گیرید.",
        ["FastCGI: تنظیمات و متغیرهای محیطی production را قبل از انتشار آماده کنید.", "FastCGI: در production نمایش خطا را خاموش، لاگ را فعال و دسترسی فایل‌ها را حداقلی کنید.", "تمرین کاربردی: یک برنامهٔ نمونه را با PHP-FPM یا Docker اجرا کنید و پیکربندی امن و چرخهٔ استقرار را بررسی نمایید."],
        "<?php\n// PHP lesson 1298: FastCGI\necho 'PHP-FPM speaks FastCGI to Nginx/Apache';",
        "خروجی نمونه:\nPHP-FPM speaks FastCGI to Nginx/Apache\nنکته: نمونهٔ درس «FastCGI» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استقرار را خودکار و قابل برگشت نگه دارید و قبل از انتشار health check و پشتیبان‌گیری را اجرا نمایید.",
        "php");

    add(1299,
        "Apache and PHP",
        "این درس به موضوع «Apache and PHP» در بخش استقرار و پیکربندی سرور می‌پردازد. استقرار PHP و تفاوت توسعه و production، فایل‌های پیکربندی و php.ini و ini_set، PHP-FPM و FastCGI، Apache و Nginx، virtual host و document root، متغیرهای محیطی و خطای production و مجوزها، استقرار Linux و shared hosting و VPS و Docker و image و CI/CD و release و zero-downtime و monitoring را یاد می‌گیرید.",
        ["Apache and PHP: تنظیمات و متغیرهای محیطی production را قبل از انتشار آماده کنید.", "Apache and PHP: در production نمایش خطا را خاموش، لاگ را فعال و دسترسی فایل‌ها را حداقلی کنید.", "تمرین کاربردی: یک برنامهٔ نمونه را با PHP-FPM یا Docker اجرا کنید و پیکربندی امن و چرخهٔ استقرار را بررسی نمایید."],
        "a2enmod php8.2\na2enmod rewrite\nsystemctl restart apache2\n# PHP lesson 1299: Apache and PHP",
        "خروجی نمونه:\nفعال‌سازی PHP و rewrite در Apache و راه‌اندازی مجدد سرویس.\nنکته: نمونهٔ درس «Apache and PHP» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استقرار را خودکار و قابل برگشت نگه دارید و قبل از انتشار health check و پشتیبان‌گیری را اجرا نمایید.",
        "bash");

    add(1300,
        "Nginx and PHP-FPM",
        "این درس به موضوع «Nginx and PHP-FPM» در بخش استقرار و پیکربندی سرور می‌پردازد. استقرار PHP و تفاوت توسعه و production، فایل‌های پیکربندی و php.ini و ini_set، PHP-FPM و FastCGI، Apache و Nginx، virtual host و document root، متغیرهای محیطی و خطای production و مجوزها، استقرار Linux و shared hosting و VPS و Docker و image و CI/CD و release و zero-downtime و monitoring را یاد می‌گیرید.",
        ["Nginx and PHP-FPM: تنظیمات و متغیرهای محیطی production را قبل از انتشار آماده کنید.", "Nginx and PHP-FPM: در production نمایش خطا را خاموش، لاگ را فعال و دسترسی فایل‌ها را حداقلی کنید.", "تمرین کاربردی: یک برنامهٔ نمونه را با PHP-FPM یا Docker اجرا کنید و پیکربندی امن و چرخهٔ استقرار را بررسی نمایید."],
        "pm = dynamic\npm.max_children = 20\npm.start_servers = 4\npm.min_spare_servers = 2\npm.max_spare_servers = 6\n; PHP lesson 1300: Nginx and PHP-FPM",
        "خروجی نمونه:\nپیکربندی نمونه PHP-FPM برای مدیریت فرایندها.\nنکته: نمونهٔ درس «Nginx and PHP-FPM» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استقرار را خودکار و قابل برگشت نگه دارید و قبل از انتشار health check و پشتیبان‌گیری را اجرا نمایید.",
        "ini");

    add(1301,
        "Web Server Configuration",
        "این درس به موضوع «Web Server Configuration» در بخش استقرار و پیکربندی سرور می‌پردازد. استقرار PHP و تفاوت توسعه و production، فایل‌های پیکربندی و php.ini و ini_set، PHP-FPM و FastCGI، Apache و Nginx، virtual host و document root، متغیرهای محیطی و خطای production و مجوزها، استقرار Linux و shared hosting و VPS و Docker و image و CI/CD و release و zero-downtime و monitoring را یاد می‌گیرید.",
        ["Web Server Configuration: تنظیمات و متغیرهای محیطی production را قبل از انتشار آماده کنید.", "Web Server Configuration: در production نمایش خطا را خاموش، لاگ را فعال و دسترسی فایل‌ها را حداقلی کنید.", "تمرین کاربردی: یک برنامهٔ نمونه را با PHP-FPM یا Docker اجرا کنید و پیکربندی امن و چرخهٔ استقرار را بررسی نمایید."],
        "; apache/nginx\nphp_admin_value[error_log] = /var/log/php_errors.log\nphp_admin_flag[log_errors] = on\n; PHP lesson 1301: Web Server Configuration",
        "خروجی نمونه:\nخطاهای PHP در وب‌سرور در فایل لاگ ثبت می‌شوند.\nنکته: نمونهٔ درس «Web Server Configuration» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استقرار را خودکار و قابل برگشت نگه دارید و قبل از انتشار health check و پشتیبان‌گیری را اجرا نمایید.",
        "ini");

    add(1302,
        "Virtual Hosts",
        "این درس به موضوع «Virtual Hosts» در بخش استقرار و پیکربندی سرور می‌پردازد. استقرار PHP و تفاوت توسعه و production، فایل‌های پیکربندی و php.ini و ini_set، PHP-FPM و FastCGI، Apache و Nginx، virtual host و document root، متغیرهای محیطی و خطای production و مجوزها، استقرار Linux و shared hosting و VPS و Docker و image و CI/CD و release و zero-downtime و monitoring را یاد می‌گیرید.",
        ["Virtual Hosts: تنظیمات و متغیرهای محیطی production را قبل از انتشار آماده کنید.", "Virtual Hosts: در production نمایش خطا را خاموش، لاگ را فعال و دسترسی فایل‌ها را حداقلی کنید.", "تمرین کاربردی: یک برنامهٔ نمونه را با PHP-FPM یا Docker اجرا کنید و پیکربندی امن و چرخهٔ استقرار را بررسی نمایید."],
        "<VirtualHost *:80>\n    ServerName example.com\n    DocumentRoot /var/www/example/public\n</VirtualHost>\n# PHP lesson 1302: Virtual Hosts",
        "خروجی نمونه:\nنمونه VirtualHost با دامنه و ریشه سند.\nنکته: نمونهٔ درس «Virtual Hosts» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استقرار را خودکار و قابل برگشت نگه دارید و قبل از انتشار health check و پشتیبان‌گیری را اجرا نمایید.",
        "bash");

    add(1303,
        "Document Root",
        "این درس به موضوع «Document Root» در بخش استقرار و پیکربندی سرور می‌پردازد. استقرار PHP و تفاوت توسعه و production، فایل‌های پیکربندی و php.ini و ini_set، PHP-FPM و FastCGI، Apache و Nginx، virtual host و document root، متغیرهای محیطی و خطای production و مجوزها، استقرار Linux و shared hosting و VPS و Docker و image و CI/CD و release و zero-downtime و monitoring را یاد می‌گیرید.",
        ["Document Root: تنظیمات و متغیرهای محیطی production را قبل از انتشار آماده کنید.", "Document Root: در production نمایش خطا را خاموش، لاگ را فعال و دسترسی فایل‌ها را حداقلی کنید.", "تمرین کاربردی: یک برنامهٔ نمونه را با PHP-FPM یا Docker اجرا کنید و پیکربندی امن و چرخهٔ استقرار را بررسی نمایید."],
        "<?php\n// PHP lesson 1303: Document Root\n$docroot = '/var/www/example/public';\necho 'Document root must point to public/: ' . $docroot;",
        "خروجی نمونه:\nDocument root must point to public/: /var/www/example/public\nنکته: نمونهٔ درس «Document Root» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استقرار را خودکار و قابل برگشت نگه دارید و قبل از انتشار health check و پشتیبان‌گیری را اجرا نمایید.",
        "php");

    add(1304,
        "Environment Variables in Production",
        "این درس به موضوع «Environment Variables in Production» در بخش استقرار و پیکربندی سرور می‌پردازد. استقرار PHP و تفاوت توسعه و production، فایل‌های پیکربندی و php.ini و ini_set، PHP-FPM و FastCGI، Apache و Nginx، virtual host و document root، متغیرهای محیطی و خطای production و مجوزها، استقرار Linux و shared hosting و VPS و Docker و image و CI/CD و release و zero-downtime و monitoring را یاد می‌گیرید.",
        ["Environment Variables in Production: تنظیمات و متغیرهای محیطی production را قبل از انتشار آماده کنید.", "Environment Variables in Production: در production نمایش خطا را خاموش، لاگ را فعال و دسترسی فایل‌ها را حداقلی کنید.", "تمرین کاربردی: یک برنامهٔ نمونه را با PHP-FPM یا Docker اجرا کنید و پیکربندی امن و چرخهٔ استقرار را بررسی نمایید."],
        "export APP_ENV=production\nexport DB_HOST=127.0.0.1\nphp-fpm\n# PHP lesson 1304: Environment Variables in Production",
        "خروجی نمونه:\nمتغیرهای محیطی در تولید تنظیم می‌شوند.\nنکته: نمونهٔ درس «Environment Variables in Production» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استقرار را خودکار و قابل برگشت نگه دارید و قبل از انتشار health check و پشتیبان‌گیری را اجرا نمایید.",
        "bash");

    add(1305,
        "Production Error Reporting",
        "این درس به موضوع «Production Error Reporting» در بخش استقرار و پیکربندی سرور می‌پردازد. استقرار PHP و تفاوت توسعه و production، فایل‌های پیکربندی و php.ini و ini_set، PHP-FPM و FastCGI، Apache و Nginx، virtual host و document root، متغیرهای محیطی و خطای production و مجوزها، استقرار Linux و shared hosting و VPS و Docker و image و CI/CD و release و zero-downtime و monitoring را یاد می‌گیرید.",
        ["Production Error Reporting: تنظیمات و متغیرهای محیطی production را قبل از انتشار آماده کنید.", "Production Error Reporting: در production نمایش خطا را خاموش، لاگ را فعال و دسترسی فایل‌ها را حداقلی کنید.", "تمرین کاربردی: یک برنامهٔ نمونه را با PHP-FPM یا Docker اجرا کنید و پیکربندی امن و چرخهٔ استقرار را بررسی نمایید."],
        "display_errors = Off\ndisplay_startup_errors = Off\nlog_errors = On\nerror_log = /var/log/php/app.log\n; PHP lesson 1305: Production Error Reporting",
        "خروجی نمونه:\nدر production خطاها نمایش داده نمی‌شوند و در لاگ ثبت می‌شوند.\nنکته: نمونهٔ درس «Production Error Reporting» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استقرار را خودکار و قابل برگشت نگه دارید و قبل از انتشار health check و پشتیبان‌گیری را اجرا نمایید.",
        "ini");

    add(1306,
        "File and Directory Permissions",
        "این درس به موضوع «File and Directory Permissions» در بخش استقرار و پیکربندی سرور می‌پردازد. استقرار PHP و تفاوت توسعه و production، فایل‌های پیکربندی و php.ini و ini_set، PHP-FPM و FastCGI، Apache و Nginx، virtual host و document root، متغیرهای محیطی و خطای production و مجوزها، استقرار Linux و shared hosting و VPS و Docker و image و CI/CD و release و zero-downtime و monitoring را یاد می‌گیرید.",
        ["File and Directory Permissions: تنظیمات و متغیرهای محیطی production را قبل از انتشار آماده کنید.", "File and Directory Permissions: در production نمایش خطا را خاموش، لاگ را فعال و دسترسی فایل‌ها را حداقلی کنید.", "تمرین کاربردی: یک برنامهٔ نمونه را با PHP-FPM یا Docker اجرا کنید و پیکربندی امن و چرخهٔ استقرار را بررسی نمایید."],
        "chown -R www-data:www-data storage/\nchmod -R 750 storage/\nchmod 640 .env\n# PHP lesson 1306: File and Directory Permissions",
        "خروجی نمونه:\nمالکیت و مجوزهای پوشه storage و فایل env تنظیم شدند.\nنکته: نمونهٔ درس «File and Directory Permissions» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استقرار را خودکار و قابل برگشت نگه دارید و قبل از انتشار health check و پشتیبان‌گیری را اجرا نمایید.",
        "bash");

    add(1307,
        "Linux Server Deployment",
        "این درس به موضوع «Linux Server Deployment» در بخش استقرار و پیکربندی سرور می‌پردازد. استقرار PHP و تفاوت توسعه و production، فایل‌های پیکربندی و php.ini و ini_set، PHP-FPM و FastCGI، Apache و Nginx، virtual host و document root، متغیرهای محیطی و خطای production و مجوزها، استقرار Linux و shared hosting و VPS و Docker و image و CI/CD و release و zero-downtime و monitoring را یاد می‌گیرید.",
        ["Linux Server Deployment: تنظیمات و متغیرهای محیطی production را قبل از انتشار آماده کنید.", "Linux Server Deployment: در production نمایش خطا را خاموش، لاگ را فعال و دسترسی فایل‌ها را حداقلی کنید.", "تمرین کاربردی: یک برنامهٔ نمونه را با PHP-FPM یا Docker اجرا کنید و پیکربندی امن و چرخهٔ استقرار را بررسی نمایید."],
        "sudo apt update\nsudo apt install php8.2-fpm nginx mysql-server\n# PHP lesson 1307: Linux Server Deployment",
        "خروجی نمونه:\nنصب PHP-FPM، Nginx و MySQL روی سرور لینوکسی.\nنکته: نمونهٔ درس «Linux Server Deployment» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استقرار را خودکار و قابل برگشت نگه دارید و قبل از انتشار health check و پشتیبان‌گیری را اجرا نمایید.",
        "bash");

    add(1308,
        "Shared Hosting",
        "این درس به موضوع «Shared Hosting» در بخش استقرار و پیکربندی سرور می‌پردازد. استقرار PHP و تفاوت توسعه و production، فایل‌های پیکربندی و php.ini و ini_set، PHP-FPM و FastCGI، Apache و Nginx، virtual host و document root، متغیرهای محیطی و خطای production و مجوزها، استقرار Linux و shared hosting و VPS و Docker و image و CI/CD و release و zero-downtime و monitoring را یاد می‌گیرید.",
        ["Shared Hosting: تنظیمات و متغیرهای محیطی production را قبل از انتشار آماده کنید.", "Shared Hosting: در production نمایش خطا را خاموش، لاگ را فعال و دسترسی فایل‌ها را حداقلی کنید.", "تمرین کاربردی: یک برنامهٔ نمونه را با PHP-FPM یا Docker اجرا کنید و پیکربندی امن و چرخهٔ استقرار را بررسی نمایید."],
        "<?php\n// PHP lesson 1308: Shared Hosting\necho 'Shared hosting usually provides cPanel File Manager and PHP version selector.';",
        "خروجی نمونه:\nShared hosting usually provides cPanel File Manager and PHP version selector.\nنکته: نمونهٔ درس «Shared Hosting» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استقرار را خودکار و قابل برگشت نگه دارید و قبل از انتشار health check و پشتیبان‌گیری را اجرا نمایید.",
        "php");

    add(1309,
        "VPS Deployment",
        "این درس به موضوع «VPS Deployment» در بخش استقرار و پیکربندی سرور می‌پردازد. استقرار PHP و تفاوت توسعه و production، فایل‌های پیکربندی و php.ini و ini_set، PHP-FPM و FastCGI، Apache و Nginx، virtual host و document root، متغیرهای محیطی و خطای production و مجوزها، استقرار Linux و shared hosting و VPS و Docker و image و CI/CD و release و zero-downtime و monitoring را یاد می‌گیرید.",
        ["VPS Deployment: تنظیمات و متغیرهای محیطی production را قبل از انتشار آماده کنید.", "VPS Deployment: در production نمایش خطا را خاموش، لاگ را فعال و دسترسی فایل‌ها را حداقلی کنید.", "تمرین کاربردی: یک برنامهٔ نمونه را با PHP-FPM یا Docker اجرا کنید و پیکربندی امن و چرخهٔ استقرار را بررسی نمایید."],
        "ssh deploy@server.example.com\ncd /var/www/app && git pull && composer install --no-dev\n# PHP lesson 1309: VPS Deployment",
        "خروجی نمونه:\nاستقرار روی VPS با SSH، دریافت کد و نصب وابستگی‌ها.\nنکته: نمونهٔ درس «VPS Deployment» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استقرار را خودکار و قابل برگشت نگه دارید و قبل از انتشار health check و پشتیبان‌گیری را اجرا نمایید.",
        "bash");

    add(1310,
        "Docker Deployment",
        "این درس به موضوع «Docker Deployment» در بخش استقرار و پیکربندی سرور می‌پردازد. استقرار PHP و تفاوت توسعه و production، فایل‌های پیکربندی و php.ini و ini_set، PHP-FPM و FastCGI، Apache و Nginx، virtual host و document root، متغیرهای محیطی و خطای production و مجوزها، استقرار Linux و shared hosting و VPS و Docker و image و CI/CD و release و zero-downtime و monitoring را یاد می‌گیرید.",
        ["Docker Deployment: تنظیمات و متغیرهای محیطی production را قبل از انتشار آماده کنید.", "Docker Deployment: در production نمایش خطا را خاموش، لاگ را فعال و دسترسی فایل‌ها را حداقلی کنید.", "تمرین کاربردی: یک برنامهٔ نمونه را با PHP-FPM یا Docker اجرا کنید و پیکربندی امن و چرخهٔ استقرار را بررسی نمایید."],
        "docker build -t php-app .\ndocker run -d -p 8080:80 php-app\n# PHP lesson 1310: Docker Deployment",
        "خروجی نمونه:\nساخت ایمیج و اجرای کانتینر روی پورت 8080.\nنکته: نمونهٔ درس «Docker Deployment» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استقرار را خودکار و قابل برگشت نگه دارید و قبل از انتشار health check و پشتیبان‌گیری را اجرا نمایید.",
        "bash");

    add(1311,
        "PHP Container Images",
        "این درس به موضوع «PHP Container Images» در بخش استقرار و پیکربندی سرور می‌پردازد. استقرار PHP و تفاوت توسعه و production، فایل‌های پیکربندی و php.ini و ini_set، PHP-FPM و FastCGI، Apache و Nginx، virtual host و document root، متغیرهای محیطی و خطای production و مجوزها، استقرار Linux و shared hosting و VPS و Docker و image و CI/CD و release و zero-downtime و monitoring را یاد می‌گیرید.",
        ["PHP Container Images: تنظیمات و متغیرهای محیطی production را قبل از انتشار آماده کنید.", "PHP Container Images: در production نمایش خطا را خاموش، لاگ را فعال و دسترسی فایل‌ها را حداقلی کنید.", "تمرین کاربردی: یک برنامهٔ نمونه را با PHP-FPM یا Docker اجرا کنید و پیکربندی امن و چرخهٔ استقرار را بررسی نمایید."],
        "FROM php:8.2-fpm\nRUN docker-php-ext-install pdo_mysql\nCOPY . /var/www/html\n# PHP lesson 1311: PHP Container Images",
        "خروجی نمونه:\nنمونه Dockerfile برای PHP-FPM با افزونه PDO MySQL.\nنکته: نمونهٔ درس «PHP Container Images» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استقرار را خودکار و قابل برگشت نگه دارید و قبل از انتشار health check و پشتیبان‌گیری را اجرا نمایید.",
        "bash");

    add(1312,
        "CI/CD Pipelines",
        "این درس به موضوع «CI/CD Pipelines» در بخش استقرار و پیکربندی سرور می‌پردازد. استقرار PHP و تفاوت توسعه و production، فایل‌های پیکربندی و php.ini و ini_set، PHP-FPM و FastCGI، Apache و Nginx، virtual host و document root، متغیرهای محیطی و خطای production و مجوزها، استقرار Linux و shared hosting و VPS و Docker و image و CI/CD و release و zero-downtime و monitoring را یاد می‌گیرید.",
        ["CI/CD Pipelines: تنظیمات و متغیرهای محیطی production را قبل از انتشار آماده کنید.", "CI/CD Pipelines: در production نمایش خطا را خاموش، لاگ را فعال و دسترسی فایل‌ها را حداقلی کنید.", "تمرین کاربردی: یک برنامهٔ نمونه را با PHP-FPM یا Docker اجرا کنید و پیکربندی امن و چرخهٔ استقرار را بررسی نمایید."],
        "composer install --no-dev\ncomposer test\nrsync -av ./ deploy@server:/var/www/app/\n# PHP lesson 1312: CI/CD Pipelines",
        "خروجی نمونه:\nمراحل نصب، تست و انتشار در خط لوله CI/CD.\nنکته: نمونهٔ درس «CI/CD Pipelines» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استقرار را خودکار و قابل برگشت نگه دارید و قبل از انتشار health check و پشتیبان‌گیری را اجرا نمایید.",
        "bash");

    add(1313,
        "Release Management",
        "این درس به موضوع «Release Management» در بخش استقرار و پیکربندی سرور می‌پردازد. استقرار PHP و تفاوت توسعه و production، فایل‌های پیکربندی و php.ini و ini_set، PHP-FPM و FastCGI، Apache و Nginx، virtual host و document root، متغیرهای محیطی و خطای production و مجوزها، استقرار Linux و shared hosting و VPS و Docker و image و CI/CD و release و zero-downtime و monitoring را یاد می‌گیرید.",
        ["Release Management: تنظیمات و متغیرهای محیطی production را قبل از انتشار آماده کنید.", "Release Management: در production نمایش خطا را خاموش، لاگ را فعال و دسترسی فایل‌ها را حداقلی کنید.", "تمرین کاربردی: یک برنامهٔ نمونه را با PHP-FPM یا Docker اجرا کنید و پیکربندی امن و چرخهٔ استقرار را بررسی نمایید."],
        "<?php\n// PHP lesson 1313: Release Management\n$version = '1.4.0';\n$releases = [$version => 'current', '1.3.9' => 'previous'];\necho 'Current release: ' . $version;",
        "خروجی نمونه:\nCurrent release: 1.4.0\nنکته: نمونهٔ درس «Release Management» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استقرار را خودکار و قابل برگشت نگه دارید و قبل از انتشار health check و پشتیبان‌گیری را اجرا نمایید.",
        "php");

    add(1314,
        "Zero-Downtime Deployment",
        "این درس به موضوع «Zero-Downtime Deployment» در بخش استقرار و پیکربندی سرور می‌پردازد. استقرار PHP و تفاوت توسعه و production، فایل‌های پیکربندی و php.ini و ini_set، PHP-FPM و FastCGI، Apache و Nginx، virtual host و document root، متغیرهای محیطی و خطای production و مجوزها، استقرار Linux و shared hosting و VPS و Docker و image و CI/CD و release و zero-downtime و monitoring را یاد می‌گیرید.",
        ["Zero-Downtime Deployment: تنظیمات و متغیرهای محیطی production را قبل از انتشار آماده کنید.", "Zero-Downtime Deployment: در production نمایش خطا را خاموش، لاگ را فعال و دسترسی فایل‌ها را حداقلی کنید.", "تمرین کاربردی: یک برنامهٔ نمونه را با PHP-FPM یا Docker اجرا کنید و پیکربندی امن و چرخهٔ استقرار را بررسی نمایید."],
        "<?php\n// PHP lesson 1314: Zero-Downtime Deployment\n$steps = ['Deploy new release', 'Health check', 'Switch symlink', 'Reload PHP-FPM'];\necho implode(' -> ', $steps);",
        "خروجی نمونه:\nDeploy new release -> Health check -> Switch symlink -> Reload PHP-FPM\nنکته: نمونهٔ درس «Zero-Downtime Deployment» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استقرار را خودکار و قابل برگشت نگه دارید و قبل از انتشار health check و پشتیبان‌گیری را اجرا نمایید.",
        "php");

    add(1315,
        "Application Monitoring",
        "این درس به موضوع «Application Monitoring» در بخش استقرار و پیکربندی سرور می‌پردازد. استقرار PHP و تفاوت توسعه و production، فایل‌های پیکربندی و php.ini و ini_set، PHP-FPM و FastCGI، Apache و Nginx، virtual host و document root، متغیرهای محیطی و خطای production و مجوزها، استقرار Linux و shared hosting و VPS و Docker و image و CI/CD و release و zero-downtime و monitoring را یاد می‌گیرید.",
        ["Application Monitoring: تنظیمات و متغیرهای محیطی production را قبل از انتشار آماده کنید.", "Application Monitoring: در production نمایش خطا را خاموش، لاگ را فعال و دسترسی فایل‌ها را حداقلی کنید.", "تمرین کاربردی: یک برنامهٔ نمونه را با PHP-FPM یا Docker اجرا کنید و پیکربندی امن و چرخهٔ استقرار را بررسی نمایید."],
        "<?php\n// PHP lesson 1315: Application Monitoring\n$health = ['status' => 'ok', 'db' => 'connected', 'cache' => 'ok'];\necho json_encode($health);",
        "خروجی نمونه:\n{\"status\":\"ok\",\"db\":\"connected\",\"cache\":\"ok\"}\nنکته: نمونهٔ درس «Application Monitoring» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "استقرار را خودکار و قابل برگشت نگه دارید و قبل از انتشار health check و پشتیبان‌گیری را اجرا نمایید.",
        "php");

})();
