(function () {
    const add = phpGroup("47. PHP Composer and Package Management");

    add(1131,
        "Introduction to Composer",
        "این درس به موضوع «Introduction to Composer» در بخش Composer و مدیریت بسته می‌پردازد. Composer و نصب و CLI و composer.json و composer.lock و Packagist، نصب و به‌روزرسانی و حذف وابستگی‌ها، دستورهای install و update و require و remove و dump-autoload، محدودیت نسخه و semver و dev dependency و autoloadها و اسکریپت‌ها و پلاگین‌ها و بستهٔ خصوصی و انتشار را یاد می‌گیرید.",
        ["Introduction to Composer: وابستگی‌های مستقیم و محدودهٔ نسخه را در composer.json صریح ثبت کنید.", "Introduction to Composer: composer.lock را برای برنامه‌ها نسخه‌دار نگه دارید و در production از install استفاده کنید نه update.", "تمرین کاربردی: یک پروژهٔ نمونه با PSR-4 autoload بسازید و وابستگی را با Composer نصب و حذف نمایید."],
        "composer --version\n# PHP lesson 1131: Introduction to Composer",
        "خروجی نمونه:\nنسخه Composer نصب‌شده را نمایش می‌دهد.\nنکته: نمونهٔ درس «Introduction to Composer» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از پلاگین‌های نامعتبر و بسته‌های بدون نگهداری پرهیز کنید و به‌روزرسانی‌ها را در محیط آزمایشی بررسی نمایید.",
        "bash");

    add(1132,
        "Installing Composer",
        "این درس به موضوع «Installing Composer» در بخش Composer و مدیریت بسته می‌پردازد. Composer و نصب و CLI و composer.json و composer.lock و Packagist، نصب و به‌روزرسانی و حذف وابستگی‌ها، دستورهای install و update و require و remove و dump-autoload، محدودیت نسخه و semver و dev dependency و autoloadها و اسکریپت‌ها و پلاگین‌ها و بستهٔ خصوصی و انتشار را یاد می‌گیرید.",
        ["Installing Composer: وابستگی‌های مستقیم و محدودهٔ نسخه را در composer.json صریح ثبت کنید.", "Installing Composer: composer.lock را برای برنامه‌ها نسخه‌دار نگه دارید و در production از install استفاده کنید نه update.", "تمرین کاربردی: یک پروژهٔ نمونه با PSR-4 autoload بسازید و وابستگی را با Composer نصب و حذف نمایید."],
        "php -r \"copy('https://getcomposer.org/installer', 'composer-setup.php');\"\nphp composer-setup.php\nphp -r \"unlink('composer-setup.php');\"\n# PHP lesson 1132: Installing Composer",
        "خروجی نمونه:\nComposer از طریق اسکریپت رسمی نصب می‌شود.\nنکته: نمونهٔ درس «Installing Composer» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از پلاگین‌های نامعتبر و بسته‌های بدون نگهداری پرهیز کنید و به‌روزرسانی‌ها را در محیط آزمایشی بررسی نمایید.",
        "bash");

    add(1133,
        "Composer Command-Line Interface",
        "این درس به موضوع «Composer Command-Line Interface» در بخش Composer و مدیریت بسته می‌پردازد. Composer و نصب و CLI و composer.json و composer.lock و Packagist، نصب و به‌روزرسانی و حذف وابستگی‌ها، دستورهای install و update و require و remove و dump-autoload، محدودیت نسخه و semver و dev dependency و autoloadها و اسکریپت‌ها و پلاگین‌ها و بستهٔ خصوصی و انتشار را یاد می‌گیرید.",
        ["Composer Command-Line Interface: وابستگی‌های مستقیم و محدودهٔ نسخه را در composer.json صریح ثبت کنید.", "Composer Command-Line Interface: composer.lock را برای برنامه‌ها نسخه‌دار نگه دارید و در production از install استفاده کنید نه update.", "تمرین کاربردی: یک پروژهٔ نمونه با PSR-4 autoload بسازید و وابستگی را با Composer نصب و حذف نمایید."],
        "composer list\n# PHP lesson 1133: Composer Command-Line Interface",
        "خروجی نمونه:\nفهرست دستورات موجود Composer را نشان می‌دهد.\nنکته: نمونهٔ درس «Composer Command-Line Interface» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از پلاگین‌های نامعتبر و بسته‌های بدون نگهداری پرهیز کنید و به‌روزرسانی‌ها را در محیط آزمایشی بررسی نمایید.",
        "bash");

    add(1134,
        "composer.json",
        "این درس به موضوع «composer.json» در بخش Composer و مدیریت بسته می‌پردازد. Composer و نصب و CLI و composer.json و composer.lock و Packagist، نصب و به‌روزرسانی و حذف وابستگی‌ها، دستورهای install و update و require و remove و dump-autoload، محدودیت نسخه و semver و dev dependency و autoloadها و اسکریپت‌ها و پلاگین‌ها و بستهٔ خصوصی و انتشار را یاد می‌گیرید.",
        ["composer.json: وابستگی‌های مستقیم و محدودهٔ نسخه را در composer.json صریح ثبت کنید.", "composer.json: composer.lock را برای برنامه‌ها نسخه‌دار نگه دارید و در production از install استفاده کنید نه update.", "تمرین کاربردی: یک پروژهٔ نمونه با PSR-4 autoload بسازید و وابستگی را با Composer نصب و حذف نمایید."],
        "<?php\n// PHP lesson 1134: composer.json\n$composer = ['name' => 'demo/app', 'require' => ['php' => '^8.1']];\necho $composer['name'] . ' requires PHP ' . $composer['require']['php'];",
        "خروجی نمونه:\ndemo/app requires PHP ^8.1\nنکته: نمونهٔ درس «composer.json» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از پلاگین‌های نامعتبر و بسته‌های بدون نگهداری پرهیز کنید و به‌روزرسانی‌ها را در محیط آزمایشی بررسی نمایید.",
        "php");

    add(1135,
        "composer.lock",
        "این درس به موضوع «composer.lock» در بخش Composer و مدیریت بسته می‌پردازد. Composer و نصب و CLI و composer.json و composer.lock و Packagist، نصب و به‌روزرسانی و حذف وابستگی‌ها، دستورهای install و update و require و remove و dump-autoload، محدودیت نسخه و semver و dev dependency و autoloadها و اسکریپت‌ها و پلاگین‌ها و بستهٔ خصوصی و انتشار را یاد می‌گیرید.",
        ["composer.lock: وابستگی‌های مستقیم و محدودهٔ نسخه را در composer.json صریح ثبت کنید.", "composer.lock: composer.lock را برای برنامه‌ها نسخه‌دار نگه دارید و در production از install استفاده کنید نه update.", "تمرین کاربردی: یک پروژهٔ نمونه با PSR-4 autoload بسازید و وابستگی را با Composer نصب و حذف نمایید."],
        "composer show --locked\n# PHP lesson 1135: composer.lock",
        "خروجی نمونه:\nنسخه‌های قفل‌شده وابستگی‌ها از composer.lock خوانده می‌شوند.\nنکته: نمونهٔ درس «composer.lock» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از پلاگین‌های نامعتبر و بسته‌های بدون نگهداری پرهیز کنید و به‌روزرسانی‌ها را در محیط آزمایشی بررسی نمایید.",
        "bash");

    add(1136,
        "Packagist",
        "این درس به موضوع «Packagist» در بخش Composer و مدیریت بسته می‌پردازد. Composer و نصب و CLI و composer.json و composer.lock و Packagist، نصب و به‌روزرسانی و حذف وابستگی‌ها، دستورهای install و update و require و remove و dump-autoload، محدودیت نسخه و semver و dev dependency و autoloadها و اسکریپت‌ها و پلاگین‌ها و بستهٔ خصوصی و انتشار را یاد می‌گیرید.",
        ["Packagist: وابستگی‌های مستقیم و محدودهٔ نسخه را در composer.json صریح ثبت کنید.", "Packagist: composer.lock را برای برنامه‌ها نسخه‌دار نگه دارید و در production از install استفاده کنید نه update.", "تمرین کاربردی: یک پروژهٔ نمونه با PSR-4 autoload بسازید و وابستگی را با Composer نصب و حذف نمایید."],
        "composer search logger\n# PHP lesson 1136: Packagist",
        "خروجی نمونه:\nبسته‌های مرتبط در Packagist جستجو می‌شوند.\nنکته: نمونهٔ درس «Packagist» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از پلاگین‌های نامعتبر و بسته‌های بدون نگهداری پرهیز کنید و به‌روزرسانی‌ها را در محیط آزمایشی بررسی نمایید.",
        "bash");

    add(1137,
        "Installing Dependencies",
        "این درس به موضوع «Installing Dependencies» در بخش Composer و مدیریت بسته می‌پردازد. Composer و نصب و CLI و composer.json و composer.lock و Packagist، نصب و به‌روزرسانی و حذف وابستگی‌ها، دستورهای install و update و require و remove و dump-autoload، محدودیت نسخه و semver و dev dependency و autoloadها و اسکریپت‌ها و پلاگین‌ها و بستهٔ خصوصی و انتشار را یاد می‌گیرید.",
        ["Installing Dependencies: وابستگی‌های مستقیم و محدودهٔ نسخه را در composer.json صریح ثبت کنید.", "Installing Dependencies: composer.lock را برای برنامه‌ها نسخه‌دار نگه دارید و در production از install استفاده کنید نه update.", "تمرین کاربردی: یک پروژهٔ نمونه با PSR-4 autoload بسازید و وابستگی را با Composer نصب و حذف نمایید."],
        "composer install\n# PHP lesson 1137: Installing Dependencies",
        "خروجی نمونه:\nوابستگی‌های تعریف‌شده در composer.lock نصب می‌شوند.\nنکته: نمونهٔ درس «Installing Dependencies» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از پلاگین‌های نامعتبر و بسته‌های بدون نگهداری پرهیز کنید و به‌روزرسانی‌ها را در محیط آزمایشی بررسی نمایید.",
        "bash");

    add(1138,
        "Updating Dependencies",
        "این درس به موضوع «Updating Dependencies» در بخش Composer و مدیریت بسته می‌پردازد. Composer و نصب و CLI و composer.json و composer.lock و Packagist، نصب و به‌روزرسانی و حذف وابستگی‌ها، دستورهای install و update و require و remove و dump-autoload، محدودیت نسخه و semver و dev dependency و autoloadها و اسکریپت‌ها و پلاگین‌ها و بستهٔ خصوصی و انتشار را یاد می‌گیرید.",
        ["Updating Dependencies: وابستگی‌های مستقیم و محدودهٔ نسخه را در composer.json صریح ثبت کنید.", "Updating Dependencies: composer.lock را برای برنامه‌ها نسخه‌دار نگه دارید و در production از install استفاده کنید نه update.", "تمرین کاربردی: یک پروژهٔ نمونه با PSR-4 autoload بسازید و وابستگی را با Composer نصب و حذف نمایید."],
        "composer update\n# PHP lesson 1138: Updating Dependencies",
        "خروجی نمونه:\nوابستگی‌ها بر اساس قیدهای نسخه به‌روزرسانی می‌شوند.\nنکته: نمونهٔ درس «Updating Dependencies» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از پلاگین‌های نامعتبر و بسته‌های بدون نگهداری پرهیز کنید و به‌روزرسانی‌ها را در محیط آزمایشی بررسی نمایید.",
        "bash");

    add(1139,
        "Removing Dependencies",
        "این درس به موضوع «Removing Dependencies» در بخش Composer و مدیریت بسته می‌پردازد. Composer و نصب و CLI و composer.json و composer.lock و Packagist، نصب و به‌روزرسانی و حذف وابستگی‌ها، دستورهای install و update و require و remove و dump-autoload، محدودیت نسخه و semver و dev dependency و autoloadها و اسکریپت‌ها و پلاگین‌ها و بستهٔ خصوصی و انتشار را یاد می‌گیرید.",
        ["Removing Dependencies: وابستگی‌های مستقیم و محدودهٔ نسخه را در composer.json صریح ثبت کنید.", "Removing Dependencies: composer.lock را برای برنامه‌ها نسخه‌دار نگه دارید و در production از install استفاده کنید نه update.", "تمرین کاربردی: یک پروژهٔ نمونه با PSR-4 autoload بسازید و وابستگی را با Composer نصب و حذف نمایید."],
        "composer remove monolog/monolog\n# PHP lesson 1139: Removing Dependencies",
        "خروجی نمونه:\nبسته را از composer.json حذف و از vendor پاک می‌کند.\nنکته: نمونهٔ درس «Removing Dependencies» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از پلاگین‌های نامعتبر و بسته‌های بدون نگهداری پرهیز کنید و به‌روزرسانی‌ها را در محیط آزمایشی بررسی نمایید.",
        "bash");

    add(1140,
        "composer install",
        "این درس به موضوع «composer install» در بخش Composer و مدیریت بسته می‌پردازد. Composer و نصب و CLI و composer.json و composer.lock و Packagist، نصب و به‌روزرسانی و حذف وابستگی‌ها، دستورهای install و update و require و remove و dump-autoload، محدودیت نسخه و semver و dev dependency و autoloadها و اسکریپت‌ها و پلاگین‌ها و بستهٔ خصوصی و انتشار را یاد می‌گیرید.",
        ["composer install: وابستگی‌های مستقیم و محدودهٔ نسخه را در composer.json صریح ثبت کنید.", "composer install: composer.lock را برای برنامه‌ها نسخه‌دار نگه دارید و در production از install استفاده کنید نه update.", "تمرین کاربردی: یک پروژهٔ نمونه با PSR-4 autoload بسازید و وابستگی را با Composer نصب و حذف نمایید."],
        "composer install --no-dev --optimize-autoloader\n# PHP lesson 1140: composer install",
        "خروجی نمونه:\nنصب production بدون وابستگی‌های توسعه و با autoload بهینه.\nنکته: نمونهٔ درس «composer install» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از پلاگین‌های نامعتبر و بسته‌های بدون نگهداری پرهیز کنید و به‌روزرسانی‌ها را در محیط آزمایشی بررسی نمایید.",
        "bash");

    add(1141,
        "composer update",
        "این درس به موضوع «composer update» در بخش Composer و مدیریت بسته می‌پردازد. Composer و نصب و CLI و composer.json و composer.lock و Packagist، نصب و به‌روزرسانی و حذف وابستگی‌ها، دستورهای install و update و require و remove و dump-autoload، محدودیت نسخه و semver و dev dependency و autoloadها و اسکریپت‌ها و پلاگین‌ها و بستهٔ خصوصی و انتشار را یاد می‌گیرید.",
        ["composer update: وابستگی‌های مستقیم و محدودهٔ نسخه را در composer.json صریح ثبت کنید.", "composer update: composer.lock را برای برنامه‌ها نسخه‌دار نگه دارید و در production از install استفاده کنید نه update.", "تمرین کاربردی: یک پروژهٔ نمونه با PSR-4 autoload بسازید و وابستگی را با Composer نصب و حذف نمایید."],
        "composer update --with-dependencies\n# PHP lesson 1141: composer update",
        "خروجی نمونه:\nبه‌روزرسانی بسته و وابستگی‌های آن.\nنکته: نمونهٔ درس «composer update» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از پلاگین‌های نامعتبر و بسته‌های بدون نگهداری پرهیز کنید و به‌روزرسانی‌ها را در محیط آزمایشی بررسی نمایید.",
        "bash");

    add(1142,
        "composer require",
        "این درس به موضوع «composer require» در بخش Composer و مدیریت بسته می‌پردازد. Composer و نصب و CLI و composer.json و composer.lock و Packagist، نصب و به‌روزرسانی و حذف وابستگی‌ها، دستورهای install و update و require و remove و dump-autoload، محدودیت نسخه و semver و dev dependency و autoloadها و اسکریپت‌ها و پلاگین‌ها و بستهٔ خصوصی و انتشار را یاد می‌گیرید.",
        ["composer require: وابستگی‌های مستقیم و محدودهٔ نسخه را در composer.json صریح ثبت کنید.", "composer require: composer.lock را برای برنامه‌ها نسخه‌دار نگه دارید و در production از install استفاده کنید نه update.", "تمرین کاربردی: یک پروژهٔ نمونه با PSR-4 autoload بسازید و وابستگی را با Composer نصب و حذف نمایید."],
        "composer require guzzlehttp/guzzle:^7.0\n# PHP lesson 1142: composer require",
        "خروجی نمونه:\nبسته Guzzle با قید نسخه 7 اضافه می‌شود.\nنکته: نمونهٔ درس «composer require» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از پلاگین‌های نامعتبر و بسته‌های بدون نگهداری پرهیز کنید و به‌روزرسانی‌ها را در محیط آزمایشی بررسی نمایید.",
        "bash");

    add(1143,
        "composer remove",
        "این درس به موضوع «composer remove» در بخش Composer و مدیریت بسته می‌پردازد. Composer و نصب و CLI و composer.json و composer.lock و Packagist، نصب و به‌روزرسانی و حذف وابستگی‌ها، دستورهای install و update و require و remove و dump-autoload، محدودیت نسخه و semver و dev dependency و autoloadها و اسکریپت‌ها و پلاگین‌ها و بستهٔ خصوصی و انتشار را یاد می‌گیرید.",
        ["composer remove: وابستگی‌های مستقیم و محدودهٔ نسخه را در composer.json صریح ثبت کنید.", "composer remove: composer.lock را برای برنامه‌ها نسخه‌دار نگه دارید و در production از install استفاده کنید نه update.", "تمرین کاربردی: یک پروژهٔ نمونه با PSR-4 autoload بسازید و وابستگی را با Composer نصب و حذف نمایید."],
        "composer remove --dev phpunit/phpunit\n# PHP lesson 1143: composer remove",
        "خروجی نمونه:\nPHPUnit از وابستگی‌های توسعه حذف می‌شود.\nنکته: نمونهٔ درس «composer remove» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از پلاگین‌های نامعتبر و بسته‌های بدون نگهداری پرهیز کنید و به‌روزرسانی‌ها را در محیط آزمایشی بررسی نمایید.",
        "bash");

    add(1144,
        "composer dump-autoload",
        "این درس به موضوع «composer dump-autoload» در بخش Composer و مدیریت بسته می‌پردازد. Composer و نصب و CLI و composer.json و composer.lock و Packagist، نصب و به‌روزرسانی و حذف وابستگی‌ها، دستورهای install و update و require و remove و dump-autoload، محدودیت نسخه و semver و dev dependency و autoloadها و اسکریپت‌ها و پلاگین‌ها و بستهٔ خصوصی و انتشار را یاد می‌گیرید.",
        ["composer dump-autoload: وابستگی‌های مستقیم و محدودهٔ نسخه را در composer.json صریح ثبت کنید.", "composer dump-autoload: composer.lock را برای برنامه‌ها نسخه‌دار نگه دارید و در production از install استفاده کنید نه update.", "تمرین کاربردی: یک پروژهٔ نمونه با PSR-4 autoload بسازید و وابستگی را با Composer نصب و حذف نمایید."],
        "composer dump-autoload -o\n# PHP lesson 1144: composer dump-autoload",
        "خروجی نمونه:\nنقشه autoload بهینه دوباره تولید می‌شود.\nنکته: نمونهٔ درس «composer dump-autoload» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از پلاگین‌های نامعتبر و بسته‌های بدون نگهداری پرهیز کنید و به‌روزرسانی‌ها را در محیط آزمایشی بررسی نمایید.",
        "bash");

    add(1145,
        "Dependency Constraints",
        "این درس به موضوع «Dependency Constraints» در بخش Composer و مدیریت بسته می‌پردازد. Composer و نصب و CLI و composer.json و composer.lock و Packagist، نصب و به‌روزرسانی و حذف وابستگی‌ها، دستورهای install و update و require و remove و dump-autoload، محدودیت نسخه و semver و dev dependency و autoloadها و اسکریپت‌ها و پلاگین‌ها و بستهٔ خصوصی و انتشار را یاد می‌گیرید.",
        ["Dependency Constraints: وابستگی‌های مستقیم و محدودهٔ نسخه را در composer.json صریح ثبت کنید.", "Dependency Constraints: composer.lock را برای برنامه‌ها نسخه‌دار نگه دارید و در production از install استفاده کنید نه update.", "تمرین کاربردی: یک پروژهٔ نمونه با PSR-4 autoload بسازید و وابستگی را با Composer نصب و حذف نمایید."],
        "<?php\n// PHP lesson 1145: Dependency Constraints\n$constraint = '^8.1';\necho \"PHP $constraint allows PHP 8.1 and newer 8.x releases\";",
        "خروجی نمونه:\nPHP ^8.1 allows PHP 8.1 and newer 8.x releases\nنکته: نمونهٔ درس «Dependency Constraints» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از پلاگین‌های نامعتبر و بسته‌های بدون نگهداری پرهیز کنید و به‌روزرسانی‌ها را در محیط آزمایشی بررسی نمایید.",
        "php");

    add(1146,
        "Semantic Versioning",
        "این درس به موضوع «Semantic Versioning» در بخش Composer و مدیریت بسته می‌پردازد. Composer و نصب و CLI و composer.json و composer.lock و Packagist، نصب و به‌روزرسانی و حذف وابستگی‌ها، دستورهای install و update و require و remove و dump-autoload، محدودیت نسخه و semver و dev dependency و autoloadها و اسکریپت‌ها و پلاگین‌ها و بستهٔ خصوصی و انتشار را یاد می‌گیرید.",
        ["Semantic Versioning: وابستگی‌های مستقیم و محدودهٔ نسخه را در composer.json صریح ثبت کنید.", "Semantic Versioning: composer.lock را برای برنامه‌ها نسخه‌دار نگه دارید و در production از install استفاده کنید نه update.", "تمرین کاربردی: یک پروژهٔ نمونه با PSR-4 autoload بسازید و وابستگی را با Composer نصب و حذف نمایید."],
        "<?php\n// PHP lesson 1146: Semantic Versioning\n$version = '1.4.2';\n[$major, $minor, $patch] = explode('.', $version);\necho \"major=$major minor=$minor patch=$patch\";",
        "خروجی نمونه:\nmajor=1 minor=4 patch=2\nنکته: نمونهٔ درس «Semantic Versioning» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از پلاگین‌های نامعتبر و بسته‌های بدون نگهداری پرهیز کنید و به‌روزرسانی‌ها را در محیط آزمایشی بررسی نمایید.",
        "php");

    add(1147,
        "Development Dependencies",
        "این درس به موضوع «Development Dependencies» در بخش Composer و مدیریت بسته می‌پردازد. Composer و نصب و CLI و composer.json و composer.lock و Packagist، نصب و به‌روزرسانی و حذف وابستگی‌ها، دستورهای install و update و require و remove و dump-autoload، محدودیت نسخه و semver و dev dependency و autoloadها و اسکریپت‌ها و پلاگین‌ها و بستهٔ خصوصی و انتشار را یاد می‌گیرید.",
        ["Development Dependencies: وابستگی‌های مستقیم و محدودهٔ نسخه را در composer.json صریح ثبت کنید.", "Development Dependencies: composer.lock را برای برنامه‌ها نسخه‌دار نگه دارید و در production از install استفاده کنید نه update.", "تمرین کاربردی: یک پروژهٔ نمونه با PSR-4 autoload بسازید و وابستگی را با Composer نصب و حذف نمایید."],
        "<?php\n// PHP lesson 1147: Development Dependencies\n$composer = ['require-dev' => ['phpunit/phpunit' => '^11.0']];\necho array_key_first($composer['require-dev']);",
        "خروجی نمونه:\nphpunit/phpunit\nنکته: نمونهٔ درس «Development Dependencies» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از پلاگین‌های نامعتبر و بسته‌های بدون نگهداری پرهیز کنید و به‌روزرسانی‌ها را در محیط آزمایشی بررسی نمایید.",
        "php");

    add(1148,
        "Autoload Configuration",
        "این درس به موضوع «Autoload Configuration» در بخش Composer و مدیریت بسته می‌پردازد. Composer و نصب و CLI و composer.json و composer.lock و Packagist، نصب و به‌روزرسانی و حذف وابستگی‌ها، دستورهای install و update و require و remove و dump-autoload، محدودیت نسخه و semver و dev dependency و autoloadها و اسکریپت‌ها و پلاگین‌ها و بستهٔ خصوصی و انتشار را یاد می‌گیرید.",
        ["Autoload Configuration: وابستگی‌های مستقیم و محدودهٔ نسخه را در composer.json صریح ثبت کنید.", "Autoload Configuration: composer.lock را برای برنامه‌ها نسخه‌دار نگه دارید و در production از install استفاده کنید نه update.", "تمرین کاربردی: یک پروژهٔ نمونه با PSR-4 autoload بسازید و وابستگی را با Composer نصب و حذف نمایید."],
        "<?php\n// PHP lesson 1148: Autoload Configuration\n$composer = ['autoload' => ['psr-4' => ['App\\\\' => 'src/']]];\necho json_encode($composer['autoload'], JSON_UNESCAPED_SLASHES);",
        "خروجی نمونه:\n{\"psr-4\":{\"App\\\\\":\"src/\"}}\nنکته: نمونهٔ درس «Autoload Configuration» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از پلاگین‌های نامعتبر و بسته‌های بدون نگهداری پرهیز کنید و به‌روزرسانی‌ها را در محیط آزمایشی بررسی نمایید.",
        "php");

    add(1149,
        "PSR-4 Autoloading",
        "این درس به موضوع «PSR-4 Autoloading» در بخش Composer و مدیریت بسته می‌پردازد. Composer و نصب و CLI و composer.json و composer.lock و Packagist، نصب و به‌روزرسانی و حذف وابستگی‌ها، دستورهای install و update و require و remove و dump-autoload، محدودیت نسخه و semver و dev dependency و autoloadها و اسکریپت‌ها و پلاگین‌ها و بستهٔ خصوصی و انتشار را یاد می‌گیرید.",
        ["PSR-4 Autoloading: وابستگی‌های مستقیم و محدودهٔ نسخه را در composer.json صریح ثبت کنید.", "PSR-4 Autoloading: composer.lock را برای برنامه‌ها نسخه‌دار نگه دارید و در production از install استفاده کنید نه update.", "تمرین کاربردی: یک پروژهٔ نمونه با PSR-4 autoload بسازید و وابستگی را با Composer نصب و حذف نمایید."],
        "<?php\n// PHP lesson 1149: PSR-4 Autoloading\n$prefix = 'App\\\\';\n$baseDir = 'src/';\n$class = 'App\\\\Models\\\\User';\n$file = $baseDir . str_replace('\\\\', '/', substr($class, strlen($prefix))) . '.php';\necho $file;",
        "خروجی نمونه:\nsrc/Models/User.php\nنکته: نمونهٔ درس «PSR-4 Autoloading» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از پلاگین‌های نامعتبر و بسته‌های بدون نگهداری پرهیز کنید و به‌روزرسانی‌ها را در محیط آزمایشی بررسی نمایید.",
        "php");

    add(1150,
        "Classmap Autoloading",
        "این درس به موضوع «Classmap Autoloading» در بخش Composer و مدیریت بسته می‌پردازد. Composer و نصب و CLI و composer.json و composer.lock و Packagist، نصب و به‌روزرسانی و حذف وابستگی‌ها، دستورهای install و update و require و remove و dump-autoload، محدودیت نسخه و semver و dev dependency و autoloadها و اسکریپت‌ها و پلاگین‌ها و بستهٔ خصوصی و انتشار را یاد می‌گیرید.",
        ["Classmap Autoloading: وابستگی‌های مستقیم و محدودهٔ نسخه را در composer.json صریح ثبت کنید.", "Classmap Autoloading: composer.lock را برای برنامه‌ها نسخه‌دار نگه دارید و در production از install استفاده کنید نه update.", "تمرین کاربردی: یک پروژهٔ نمونه با PSR-4 autoload بسازید و وابستگی را با Composer نصب و حذف نمایید."],
        "<?php\n// PHP lesson 1150: Classmap Autoloading\n$classmap = ['App\\\\User' => 'src/User.php', 'App\\\\Order' => 'src/Order.php'];\necho $classmap['App\\\\User'];",
        "خروجی نمونه:\nsrc/User.php\nنکته: نمونهٔ درس «Classmap Autoloading» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از پلاگین‌های نامعتبر و بسته‌های بدون نگهداری پرهیز کنید و به‌روزرسانی‌ها را در محیط آزمایشی بررسی نمایید.",
        "php");

    add(1151,
        "Files Autoloading",
        "این درس به موضوع «Files Autoloading» در بخش Composer و مدیریت بسته می‌پردازد. Composer و نصب و CLI و composer.json و composer.lock و Packagist، نصب و به‌روزرسانی و حذف وابستگی‌ها، دستورهای install و update و require و remove و dump-autoload، محدودیت نسخه و semver و dev dependency و autoloadها و اسکریپت‌ها و پلاگین‌ها و بستهٔ خصوصی و انتشار را یاد می‌گیرید.",
        ["Files Autoloading: وابستگی‌های مستقیم و محدودهٔ نسخه را در composer.json صریح ثبت کنید.", "Files Autoloading: composer.lock را برای برنامه‌ها نسخه‌دار نگه دارید و در production از install استفاده کنید نه update.", "تمرین کاربردی: یک پروژهٔ نمونه با PSR-4 autoload بسازید و وابستگی را با Composer نصب و حذف نمایید."],
        "<?php\n// PHP lesson 1151: Files Autoloading\n$composer = ['autoload' => ['files' => ['src/helpers.php']]];\necho $composer['autoload']['files'][0];",
        "خروجی نمونه:\nsrc/helpers.php\nنکته: نمونهٔ درس «Files Autoloading» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از پلاگین‌های نامعتبر و بسته‌های بدون نگهداری پرهیز کنید و به‌روزرسانی‌ها را در محیط آزمایشی بررسی نمایید.",
        "php");

    add(1152,
        "Composer Scripts",
        "این درس به موضوع «Composer Scripts» در بخش Composer و مدیریت بسته می‌پردازد. Composer و نصب و CLI و composer.json و composer.lock و Packagist، نصب و به‌روزرسانی و حذف وابستگی‌ها، دستورهای install و update و require و remove و dump-autoload، محدودیت نسخه و semver و dev dependency و autoloadها و اسکریپت‌ها و پلاگین‌ها و بستهٔ خصوصی و انتشار را یاد می‌گیرید.",
        ["Composer Scripts: وابستگی‌های مستقیم و محدودهٔ نسخه را در composer.json صریح ثبت کنید.", "Composer Scripts: composer.lock را برای برنامه‌ها نسخه‌دار نگه دارید و در production از install استفاده کنید نه update.", "تمرین کاربردی: یک پروژهٔ نمونه با PSR-4 autoload بسازید و وابستگی را با Composer نصب و حذف نمایید."],
        "composer run-script test\n# PHP lesson 1152: Composer Scripts",
        "خروجی نمونه:\nاسکریپت test تعریف‌شده در composer.json اجرا می‌شود.\nنکته: نمونهٔ درس «Composer Scripts» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از پلاگین‌های نامعتبر و بسته‌های بدون نگهداری پرهیز کنید و به‌روزرسانی‌ها را در محیط آزمایشی بررسی نمایید.",
        "bash");

    add(1153,
        "Composer Plugins",
        "این درس به موضوع «Composer Plugins» در بخش Composer و مدیریت بسته می‌پردازد. Composer و نصب و CLI و composer.json و composer.lock و Packagist، نصب و به‌روزرسانی و حذف وابستگی‌ها، دستورهای install و update و require و remove و dump-autoload، محدودیت نسخه و semver و dev dependency و autoloadها و اسکریپت‌ها و پلاگین‌ها و بستهٔ خصوصی و انتشار را یاد می‌گیرید.",
        ["Composer Plugins: وابستگی‌های مستقیم و محدودهٔ نسخه را در composer.json صریح ثبت کنید.", "Composer Plugins: composer.lock را برای برنامه‌ها نسخه‌دار نگه دارید و در production از install استفاده کنید نه update.", "تمرین کاربردی: یک پروژهٔ نمونه با PSR-4 autoload بسازید و وابستگی را با Composer نصب و حذف نمایید."],
        "composer config --global allow-plugins.composer/installers true\n# PHP lesson 1153: Composer Plugins",
        "خروجی نمونه:\nاجازه اجرای افزونه Composer تنظیم می‌شود.\nنکته: نمونهٔ درس «Composer Plugins» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از پلاگین‌های نامعتبر و بسته‌های بدون نگهداری پرهیز کنید و به‌روزرسانی‌ها را در محیط آزمایشی بررسی نمایید.",
        "bash");

    add(1154,
        "Private Packages",
        "این درس به موضوع «Private Packages» در بخش Composer و مدیریت بسته می‌پردازد. Composer و نصب و CLI و composer.json و composer.lock و Packagist، نصب و به‌روزرسانی و حذف وابستگی‌ها، دستورهای install و update و require و remove و dump-autoload، محدودیت نسخه و semver و dev dependency و autoloadها و اسکریپت‌ها و پلاگین‌ها و بستهٔ خصوصی و انتشار را یاد می‌گیرید.",
        ["Private Packages: وابستگی‌های مستقیم و محدودهٔ نسخه را در composer.json صریح ثبت کنید.", "Private Packages: composer.lock را برای برنامه‌ها نسخه‌دار نگه دارید و در production از install استفاده کنید نه update.", "تمرین کاربردی: یک پروژهٔ نمونه با PSR-4 autoload بسازید و وابستگی را با Composer نصب و حذف نمایید."],
        "<?php\n// PHP lesson 1154: Private Packages\n$repository = ['type' => 'vcs', 'url' => 'git@example.com:team/private-package.git'];\necho $repository['type'] . ': ' . $repository['url'];",
        "خروجی نمونه:\nvcs: git@example.com:team/private-package.git\nنکته: نمونهٔ درس «Private Packages» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از پلاگین‌های نامعتبر و بسته‌های بدون نگهداری پرهیز کنید و به‌روزرسانی‌ها را در محیط آزمایشی بررسی نمایید.",
        "php");

    add(1155,
        "Publishing PHP Packages",
        "این درس به موضوع «Publishing PHP Packages» در بخش Composer و مدیریت بسته می‌پردازد. Composer و نصب و CLI و composer.json و composer.lock و Packagist، نصب و به‌روزرسانی و حذف وابستگی‌ها، دستورهای install و update و require و remove و dump-autoload، محدودیت نسخه و semver و dev dependency و autoloadها و اسکریپت‌ها و پلاگین‌ها و بستهٔ خصوصی و انتشار را یاد می‌گیرید.",
        ["Publishing PHP Packages: وابستگی‌های مستقیم و محدودهٔ نسخه را در composer.json صریح ثبت کنید.", "Publishing PHP Packages: composer.lock را برای برنامه‌ها نسخه‌دار نگه دارید و در production از install استفاده کنید نه update.", "تمرین کاربردی: یک پروژهٔ نمونه با PSR-4 autoload بسازید و وابستگی را با Composer نصب و حذف نمایید."],
        "composer validate --strict\ncomposer publish\n# PHP lesson 1155: Publishing PHP Packages",
        "خروجی نمونه:\nبسته اعتبارسنجی و برای انتشار آماده می‌شود.\nنکته: نمونهٔ درس «Publishing PHP Packages» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "از پلاگین‌های نامعتبر و بسته‌های بدون نگهداری پرهیز کنید و به‌روزرسانی‌ها را در محیط آزمایشی بررسی نمایید.",
        "bash");

})();
