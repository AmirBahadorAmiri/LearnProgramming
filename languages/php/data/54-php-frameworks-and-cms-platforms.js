(function () {
    const add = phpGroup("54. PHP Frameworks and CMS Platforms");

    add(1346,
        "PHP Frameworks Overview",
        "این درس به موضوع «PHP Frameworks Overview» در بخش فریمورک‌ها و CMSها می‌پردازد. فریمورک‌های PHP و Laravel و ساختار و Routing و Controller و Middleware و Blade و Eloquent و Migration و Validation و Auth و Authorization و Queue و Event و Testing، Symfony و Componentها و Routing و DI و Console و Form و Doctrine، CodeIgniter و Yii و Slim، WordPress و Theme و Plugin و Hook و Action و Filter و REST API، Drupal و Magento و معیار انتخاب فریمورک را یاد می‌گیرید.",
        ["PHP Frameworks Overview: نیاز پروژه و اکوسیستم و تیم را قبل از انتخاب فریمورک یا CMS بررسی کنید.", "PHP Frameworks Overview: قراردادهای فریمورک و امنیت پیش‌فرض آن را بشناسید و کد کسب‌وکار را از جزئیات فریمورک جدا نگه دارید.", "تمرین کاربردی: یک مسیر ساده یا افزونهٔ کوچک در فریمورک یا CMS انتخاب‌شده بسازید و چرخهٔ درخواست را دنبال کنید."],
        "<?php\n// PHP lesson 1346: PHP Frameworks Overview\n$frameworks = ['Laravel', 'Symfony', 'CodeIgniter', 'Slim'];\necho implode(', ', $frameworks);",
        "خروجی نمونه:\nLaravel, Symfony, CodeIgniter, Slim\nنکته: نمونهٔ درس «PHP Frameworks Overview» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فریمورک را بر اساس نگهداری، امنیت، مستندات و نیاز واقعی انتخاب کنید و برای CMSها افزونه‌ها را با کد پایدار و به‌روز توسعه دهید.",
        "php");

    add(1347,
        "Laravel Introduction",
        "این درس به موضوع «Laravel Introduction» در بخش فریمورک‌ها و CMSها می‌پردازد. فریمورک‌های PHP و Laravel و ساختار و Routing و Controller و Middleware و Blade و Eloquent و Migration و Validation و Auth و Authorization و Queue و Event و Testing، Symfony و Componentها و Routing و DI و Console و Form و Doctrine، CodeIgniter و Yii و Slim، WordPress و Theme و Plugin و Hook و Action و Filter و REST API، Drupal و Magento و معیار انتخاب فریمورک را یاد می‌گیرید.",
        ["Laravel Introduction: نیاز پروژه و اکوسیستم و تیم را قبل از انتخاب فریمورک یا CMS بررسی کنید.", "Laravel Introduction: قراردادهای فریمورک و امنیت پیش‌فرض آن را بشناسید و کد کسب‌وکار را از جزئیات فریمورک جدا نگه دارید.", "تمرین کاربردی: یک مسیر ساده یا افزونهٔ کوچک در فریمورک یا CMS انتخاب‌شده بسازید و چرخهٔ درخواست را دنبال کنید."],
        "composer create-project laravel/laravel my-app\ncd my-app && php artisan serve\n# PHP lesson 1347: Laravel Introduction",
        "خروجی نمونه:\nپروژه Laravel ساخته و سرور توسعه اجرا می‌شود.\nنکته: نمونهٔ درس «Laravel Introduction» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فریمورک را بر اساس نگهداری، امنیت، مستندات و نیاز واقعی انتخاب کنید و برای CMSها افزونه‌ها را با کد پایدار و به‌روز توسعه دهید.",
        "bash");

    add(1348,
        "Laravel Project Structure",
        "این درس به موضوع «Laravel Project Structure» در بخش فریمورک‌ها و CMSها می‌پردازد. فریمورک‌های PHP و Laravel و ساختار و Routing و Controller و Middleware و Blade و Eloquent و Migration و Validation و Auth و Authorization و Queue و Event و Testing، Symfony و Componentها و Routing و DI و Console و Form و Doctrine، CodeIgniter و Yii و Slim، WordPress و Theme و Plugin و Hook و Action و Filter و REST API، Drupal و Magento و معیار انتخاب فریمورک را یاد می‌گیرید.",
        ["Laravel Project Structure: نیاز پروژه و اکوسیستم و تیم را قبل از انتخاب فریمورک یا CMS بررسی کنید.", "Laravel Project Structure: قراردادهای فریمورک و امنیت پیش‌فرض آن را بشناسید و کد کسب‌وکار را از جزئیات فریمورک جدا نگه دارید.", "تمرین کاربردی: یک مسیر ساده یا افزونهٔ کوچک در فریمورک یا CMS انتخاب‌شده بسازید و چرخهٔ درخواست را دنبال کنید."],
        "<?php\n// PHP lesson 1348: Laravel Project Structure\n$dirs = ['app', 'routes', 'resources/views', 'database/migrations', 'tests'];\necho implode(', ', $dirs);",
        "خروجی نمونه:\napp, routes, resources/views, database/migrations, tests\nنکته: نمونهٔ درس «Laravel Project Structure» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فریمورک را بر اساس نگهداری، امنیت، مستندات و نیاز واقعی انتخاب کنید و برای CMSها افزونه‌ها را با کد پایدار و به‌روز توسعه دهید.",
        "php");

    add(1349,
        "Laravel Routing",
        "این درس به موضوع «Laravel Routing» در بخش فریمورک‌ها و CMSها می‌پردازد. فریمورک‌های PHP و Laravel و ساختار و Routing و Controller و Middleware و Blade و Eloquent و Migration و Validation و Auth و Authorization و Queue و Event و Testing، Symfony و Componentها و Routing و DI و Console و Form و Doctrine، CodeIgniter و Yii و Slim، WordPress و Theme و Plugin و Hook و Action و Filter و REST API، Drupal و Magento و معیار انتخاب فریمورک را یاد می‌گیرید.",
        ["Laravel Routing: نیاز پروژه و اکوسیستم و تیم را قبل از انتخاب فریمورک یا CMS بررسی کنید.", "Laravel Routing: قراردادهای فریمورک و امنیت پیش‌فرض آن را بشناسید و کد کسب‌وکار را از جزئیات فریمورک جدا نگه دارید.", "تمرین کاربردی: یک مسیر ساده یا افزونهٔ کوچک در فریمورک یا CMS انتخاب‌شده بسازید و چرخهٔ درخواست را دنبال کنید."],
        "<?php\n// PHP lesson 1349: Laravel Routing\n// routes/web.php\n$routes = ['GET /' => 'Home@index', 'GET /users' => 'UserController@index'];\necho $routes['GET /users'];",
        "خروجی نمونه:\nUserController@index\nنکته: نمونهٔ درس «Laravel Routing» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فریمورک را بر اساس نگهداری، امنیت، مستندات و نیاز واقعی انتخاب کنید و برای CMSها افزونه‌ها را با کد پایدار و به‌روز توسعه دهید.",
        "php");

    add(1350,
        "Laravel Controllers",
        "این درس به موضوع «Laravel Controllers» در بخش فریمورک‌ها و CMSها می‌پردازد. فریمورک‌های PHP و Laravel و ساختار و Routing و Controller و Middleware و Blade و Eloquent و Migration و Validation و Auth و Authorization و Queue و Event و Testing، Symfony و Componentها و Routing و DI و Console و Form و Doctrine، CodeIgniter و Yii و Slim، WordPress و Theme و Plugin و Hook و Action و Filter و REST API، Drupal و Magento و معیار انتخاب فریمورک را یاد می‌گیرید.",
        ["Laravel Controllers: نیاز پروژه و اکوسیستم و تیم را قبل از انتخاب فریمورک یا CMS بررسی کنید.", "Laravel Controllers: قراردادهای فریمورک و امنیت پیش‌فرض آن را بشناسید و کد کسب‌وکار را از جزئیات فریمورک جدا نگه دارید.", "تمرین کاربردی: یک مسیر ساده یا افزونهٔ کوچک در فریمورک یا CMS انتخاب‌شده بسازید و چرخهٔ درخواست را دنبال کنید."],
        "<?php\n// PHP lesson 1350: Laravel Controllers\nclass HomeController { public function index(): string { return 'Laravel controller response'; } }\necho (new HomeController())->index();",
        "خروجی نمونه:\nLaravel controller response\nنکته: نمونهٔ درس «Laravel Controllers» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فریمورک را بر اساس نگهداری، امنیت، مستندات و نیاز واقعی انتخاب کنید و برای CMSها افزونه‌ها را با کد پایدار و به‌روز توسعه دهید.",
        "php");

    add(1351,
        "Laravel Middleware",
        "این درس به موضوع «Laravel Middleware» در بخش فریمورک‌ها و CMSها می‌پردازد. فریمورک‌های PHP و Laravel و ساختار و Routing و Controller و Middleware و Blade و Eloquent و Migration و Validation و Auth و Authorization و Queue و Event و Testing، Symfony و Componentها و Routing و DI و Console و Form و Doctrine، CodeIgniter و Yii و Slim، WordPress و Theme و Plugin و Hook و Action و Filter و REST API، Drupal و Magento و معیار انتخاب فریمورک را یاد می‌گیرید.",
        ["Laravel Middleware: نیاز پروژه و اکوسیستم و تیم را قبل از انتخاب فریمورک یا CMS بررسی کنید.", "Laravel Middleware: قراردادهای فریمورک و امنیت پیش‌فرض آن را بشناسید و کد کسب‌وکار را از جزئیات فریمورک جدا نگه دارید.", "تمرین کاربردی: یک مسیر ساده یا افزونهٔ کوچک در فریمورک یا CMS انتخاب‌شده بسازید و چرخهٔ درخواست را دنبال کنید."],
        "<?php\n// PHP lesson 1351: Laravel Middleware\n$middleware = ['auth', 'verified', 'throttle:60,1'];\necho 'Route middleware: ' . implode(', ', $middleware);",
        "خروجی نمونه:\nRoute middleware: auth, verified, throttle:60,1\nنکته: نمونهٔ درس «Laravel Middleware» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فریمورک را بر اساس نگهداری، امنیت، مستندات و نیاز واقعی انتخاب کنید و برای CMSها افزونه‌ها را با کد پایدار و به‌روز توسعه دهید.",
        "php");

    add(1352,
        "Laravel Blade Templates",
        "این درس به موضوع «Laravel Blade Templates» در بخش فریمورک‌ها و CMSها می‌پردازد. فریمورک‌های PHP و Laravel و ساختار و Routing و Controller و Middleware و Blade و Eloquent و Migration و Validation و Auth و Authorization و Queue و Event و Testing، Symfony و Componentها و Routing و DI و Console و Form و Doctrine، CodeIgniter و Yii و Slim، WordPress و Theme و Plugin و Hook و Action و Filter و REST API، Drupal و Magento و معیار انتخاب فریمورک را یاد می‌گیرید.",
        ["Laravel Blade Templates: نیاز پروژه و اکوسیستم و تیم را قبل از انتخاب فریمورک یا CMS بررسی کنید.", "Laravel Blade Templates: قراردادهای فریمورک و امنیت پیش‌فرض آن را بشناسید و کد کسب‌وکار را از جزئیات فریمورک جدا نگه دارید.", "تمرین کاربردی: یک مسیر ساده یا افزونهٔ کوچک در فریمورک یا CMS انتخاب‌شده بسازید و چرخهٔ درخواست را دنبال کنید."],
        "<?php\n// PHP lesson 1352: Laravel Blade Templates\n$name = 'Sara';\n$blade = '<h1>Hello {{ $name }}</h1>';\necho str_replace('{{ $name }}', $name, $blade);",
        "خروجی نمونه:\n<h1>Hello Sara</h1>\nنکته: نمونهٔ درس «Laravel Blade Templates» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فریمورک را بر اساس نگهداری، امنیت، مستندات و نیاز واقعی انتخاب کنید و برای CMSها افزونه‌ها را با کد پایدار و به‌روز توسعه دهید.",
        "php");

    add(1353,
        "Laravel Eloquent ORM",
        "این درس به موضوع «Laravel Eloquent ORM» در بخش فریمورک‌ها و CMSها می‌پردازد. فریمورک‌های PHP و Laravel و ساختار و Routing و Controller و Middleware و Blade و Eloquent و Migration و Validation و Auth و Authorization و Queue و Event و Testing، Symfony و Componentها و Routing و DI و Console و Form و Doctrine، CodeIgniter و Yii و Slim، WordPress و Theme و Plugin و Hook و Action و Filter و REST API، Drupal و Magento و معیار انتخاب فریمورک را یاد می‌گیرید.",
        ["Laravel Eloquent ORM: نیاز پروژه و اکوسیستم و تیم را قبل از انتخاب فریمورک یا CMS بررسی کنید.", "Laravel Eloquent ORM: قراردادهای فریمورک و امنیت پیش‌فرض آن را بشناسید و کد کسب‌وکار را از جزئیات فریمورک جدا نگه دارید.", "تمرین کاربردی: یک مسیر ساده یا افزونهٔ کوچک در فریمورک یا CMS انتخاب‌شده بسازید و چرخهٔ درخواست را دنبال کنید."],
        "<?php\n// PHP lesson 1353: Laravel Eloquent ORM\n// $user = User::find(1);\n$user = ['id' => 1, 'name' => 'Sara'];\necho $user['name'];",
        "خروجی نمونه:\nSara\nنکته: نمونهٔ درس «Laravel Eloquent ORM» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فریمورک را بر اساس نگهداری، امنیت، مستندات و نیاز واقعی انتخاب کنید و برای CMSها افزونه‌ها را با کد پایدار و به‌روز توسعه دهید.",
        "php");

    add(1354,
        "Laravel Migrations",
        "این درس به موضوع «Laravel Migrations» در بخش فریمورک‌ها و CMSها می‌پردازد. فریمورک‌های PHP و Laravel و ساختار و Routing و Controller و Middleware و Blade و Eloquent و Migration و Validation و Auth و Authorization و Queue و Event و Testing، Symfony و Componentها و Routing و DI و Console و Form و Doctrine، CodeIgniter و Yii و Slim، WordPress و Theme و Plugin و Hook و Action و Filter و REST API، Drupal و Magento و معیار انتخاب فریمورک را یاد می‌گیرید.",
        ["Laravel Migrations: نیاز پروژه و اکوسیستم و تیم را قبل از انتخاب فریمورک یا CMS بررسی کنید.", "Laravel Migrations: قراردادهای فریمورک و امنیت پیش‌فرض آن را بشناسید و کد کسب‌وکار را از جزئیات فریمورک جدا نگه دارید.", "تمرین کاربردی: یک مسیر ساده یا افزونهٔ کوچک در فریمورک یا CMS انتخاب‌شده بسازید و چرخهٔ درخواست را دنبال کنید."],
        "php artisan make:migration create_posts_table\nphp artisan migrate\n# PHP lesson 1354: Laravel Migrations",
        "خروجی نمونه:\nساخت فایل migration و اجرای آن روی پایگاه‌داده.\nنکته: نمونهٔ درس «Laravel Migrations» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فریمورک را بر اساس نگهداری، امنیت، مستندات و نیاز واقعی انتخاب کنید و برای CMSها افزونه‌ها را با کد پایدار و به‌روز توسعه دهید.",
        "bash");

    add(1355,
        "Laravel Validation",
        "این درس به موضوع «Laravel Validation» در بخش فریمورک‌ها و CMSها می‌پردازد. فریمورک‌های PHP و Laravel و ساختار و Routing و Controller و Middleware و Blade و Eloquent و Migration و Validation و Auth و Authorization و Queue و Event و Testing، Symfony و Componentها و Routing و DI و Console و Form و Doctrine، CodeIgniter و Yii و Slim، WordPress و Theme و Plugin و Hook و Action و Filter و REST API، Drupal و Magento و معیار انتخاب فریمورک را یاد می‌گیرید.",
        ["Laravel Validation: نیاز پروژه و اکوسیستم و تیم را قبل از انتخاب فریمورک یا CMS بررسی کنید.", "Laravel Validation: قراردادهای فریمورک و امنیت پیش‌فرض آن را بشناسید و کد کسب‌وکار را از جزئیات فریمورک جدا نگه دارید.", "تمرین کاربردی: یک مسیر ساده یا افزونهٔ کوچک در فریمورک یا CMS انتخاب‌شده بسازید و چرخهٔ درخواست را دنبال کنید."],
        "<?php\n// PHP lesson 1355: Laravel Validation\n$data = ['email' => 'bad-email'];\n$errors = [];\nif (!filter_var($data['email'], FILTER_VALIDATE_EMAIL)) { $errors[] = 'The email must be valid.'; }\necho $errors[0] ?? 'Valid';",
        "خروجی نمونه:\nThe email must be valid.\nنکته: نمونهٔ درس «Laravel Validation» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فریمورک را بر اساس نگهداری، امنیت، مستندات و نیاز واقعی انتخاب کنید و برای CMSها افزونه‌ها را با کد پایدار و به‌روز توسعه دهید.",
        "php");

    add(1356,
        "Laravel Authentication",
        "این درس به موضوع «Laravel Authentication» در بخش فریمورک‌ها و CMSها می‌پردازد. فریمورک‌های PHP و Laravel و ساختار و Routing و Controller و Middleware و Blade و Eloquent و Migration و Validation و Auth و Authorization و Queue و Event و Testing، Symfony و Componentها و Routing و DI و Console و Form و Doctrine، CodeIgniter و Yii و Slim، WordPress و Theme و Plugin و Hook و Action و Filter و REST API، Drupal و Magento و معیار انتخاب فریمورک را یاد می‌گیرید.",
        ["Laravel Authentication: نیاز پروژه و اکوسیستم و تیم را قبل از انتخاب فریمورک یا CMS بررسی کنید.", "Laravel Authentication: قراردادهای فریمورک و امنیت پیش‌فرض آن را بشناسید و کد کسب‌وکار را از جزئیات فریمورک جدا نگه دارید.", "تمرین کاربردی: یک مسیر ساده یا افزونهٔ کوچک در فریمورک یا CMS انتخاب‌شده بسازید و چرخهٔ درخواست را دنبال کنید."],
        "php artisan make:auth\n# PHP lesson 1356: Laravel Authentication",
        "خروجی نمونه:\nاسکریپت‌های احراز هویت Laravel آماده می‌شوند.\nنکته: نمونهٔ درس «Laravel Authentication» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فریمورک را بر اساس نگهداری، امنیت، مستندات و نیاز واقعی انتخاب کنید و برای CMSها افزونه‌ها را با کد پایدار و به‌روز توسعه دهید.",
        "bash");

    add(1357,
        "Laravel Authorization",
        "این درس به موضوع «Laravel Authorization» در بخش فریمورک‌ها و CMSها می‌پردازد. فریمورک‌های PHP و Laravel و ساختار و Routing و Controller و Middleware و Blade و Eloquent و Migration و Validation و Auth و Authorization و Queue و Event و Testing، Symfony و Componentها و Routing و DI و Console و Form و Doctrine، CodeIgniter و Yii و Slim، WordPress و Theme و Plugin و Hook و Action و Filter و REST API، Drupal و Magento و معیار انتخاب فریمورک را یاد می‌گیرید.",
        ["Laravel Authorization: نیاز پروژه و اکوسیستم و تیم را قبل از انتخاب فریمورک یا CMS بررسی کنید.", "Laravel Authorization: قراردادهای فریمورک و امنیت پیش‌فرض آن را بشناسید و کد کسب‌وکار را از جزئیات فریمورک جدا نگه دارید.", "تمرین کاربردی: یک مسیر ساده یا افزونهٔ کوچک در فریمورک یا CMS انتخاب‌شده بسازید و چرخهٔ درخواست را دنبال کنید."],
        "<?php\n// PHP lesson 1357: Laravel Authorization\n$user = ['role' => 'editor'];\n$canEdit = $user['role'] === 'editor' || $user['role'] === 'admin';\necho $canEdit ? 'Authorized to edit' : 'Forbidden';",
        "خروجی نمونه:\nAuthorized to edit\nنکته: نمونهٔ درس «Laravel Authorization» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فریمورک را بر اساس نگهداری، امنیت، مستندات و نیاز واقعی انتخاب کنید و برای CMSها افزونه‌ها را با کد پایدار و به‌روز توسعه دهید.",
        "php");

    add(1358,
        "Laravel Queues",
        "این درس به موضوع «Laravel Queues» در بخش فریمورک‌ها و CMSها می‌پردازد. فریمورک‌های PHP و Laravel و ساختار و Routing و Controller و Middleware و Blade و Eloquent و Migration و Validation و Auth و Authorization و Queue و Event و Testing، Symfony و Componentها و Routing و DI و Console و Form و Doctrine، CodeIgniter و Yii و Slim، WordPress و Theme و Plugin و Hook و Action و Filter و REST API، Drupal و Magento و معیار انتخاب فریمورک را یاد می‌گیرید.",
        ["Laravel Queues: نیاز پروژه و اکوسیستم و تیم را قبل از انتخاب فریمورک یا CMS بررسی کنید.", "Laravel Queues: قراردادهای فریمورک و امنیت پیش‌فرض آن را بشناسید و کد کسب‌وکار را از جزئیات فریمورک جدا نگه دارید.", "تمرین کاربردی: یک مسیر ساده یا افزونهٔ کوچک در فریمورک یا CMS انتخاب‌شده بسازید و چرخهٔ درخواست را دنبال کنید."],
        "php artisan queue:work\n# PHP lesson 1358: Laravel Queues",
        "خروجی نمونه:\nکارگر صف Laravel کارهای پس‌زمینه را پردازش می‌کند.\nنکته: نمونهٔ درس «Laravel Queues» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فریمورک را بر اساس نگهداری، امنیت، مستندات و نیاز واقعی انتخاب کنید و برای CMSها افزونه‌ها را با کد پایدار و به‌روز توسعه دهید.",
        "bash");

    add(1359,
        "Laravel Events",
        "این درس به موضوع «Laravel Events» در بخش فریمورک‌ها و CMSها می‌پردازد. فریمورک‌های PHP و Laravel و ساختار و Routing و Controller و Middleware و Blade و Eloquent و Migration و Validation و Auth و Authorization و Queue و Event و Testing، Symfony و Componentها و Routing و DI و Console و Form و Doctrine، CodeIgniter و Yii و Slim، WordPress و Theme و Plugin و Hook و Action و Filter و REST API، Drupal و Magento و معیار انتخاب فریمورک را یاد می‌گیرید.",
        ["Laravel Events: نیاز پروژه و اکوسیستم و تیم را قبل از انتخاب فریمورک یا CMS بررسی کنید.", "Laravel Events: قراردادهای فریمورک و امنیت پیش‌فرض آن را بشناسید و کد کسب‌وکار را از جزئیات فریمورک جدا نگه دارید.", "تمرین کاربردی: یک مسیر ساده یا افزونهٔ کوچک در فریمورک یا CMS انتخاب‌شده بسازید و چرخهٔ درخواست را دنبال کنید."],
        "<?php\n// PHP lesson 1359: Laravel Events\n$events = ['UserRegistered', 'OrderPlaced'];\necho 'Listeners attached to: ' . implode(', ', $events);",
        "خروجی نمونه:\nListeners attached to: UserRegistered, OrderPlaced\nنکته: نمونهٔ درس «Laravel Events» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فریمورک را بر اساس نگهداری، امنیت، مستندات و نیاز واقعی انتخاب کنید و برای CMSها افزونه‌ها را با کد پایدار و به‌روز توسعه دهید.",
        "php");

    add(1360,
        "Laravel Testing",
        "این درس به موضوع «Laravel Testing» در بخش فریمورک‌ها و CMSها می‌پردازد. فریمورک‌های PHP و Laravel و ساختار و Routing و Controller و Middleware و Blade و Eloquent و Migration و Validation و Auth و Authorization و Queue و Event و Testing، Symfony و Componentها و Routing و DI و Console و Form و Doctrine، CodeIgniter و Yii و Slim، WordPress و Theme و Plugin و Hook و Action و Filter و REST API، Drupal و Magento و معیار انتخاب فریمورک را یاد می‌گیرید.",
        ["Laravel Testing: نیاز پروژه و اکوسیستم و تیم را قبل از انتخاب فریمورک یا CMS بررسی کنید.", "Laravel Testing: قراردادهای فریمورک و امنیت پیش‌فرض آن را بشناسید و کد کسب‌وکار را از جزئیات فریمورک جدا نگه دارید.", "تمرین کاربردی: یک مسیر ساده یا افزونهٔ کوچک در فریمورک یا CMS انتخاب‌شده بسازید و چرخهٔ درخواست را دنبال کنید."],
        "php artisan test\n# PHP lesson 1360: Laravel Testing",
        "خروجی نمونه:\nتست‌های Laravel/PHPUnit اجرا می‌شوند.\nنکته: نمونهٔ درس «Laravel Testing» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فریمورک را بر اساس نگهداری، امنیت، مستندات و نیاز واقعی انتخاب کنید و برای CMSها افزونه‌ها را با کد پایدار و به‌روز توسعه دهید.",
        "bash");

    add(1361,
        "Symfony Introduction",
        "این درس به موضوع «Symfony Introduction» در بخش فریمورک‌ها و CMSها می‌پردازد. فریمورک‌های PHP و Laravel و ساختار و Routing و Controller و Middleware و Blade و Eloquent و Migration و Validation و Auth و Authorization و Queue و Event و Testing، Symfony و Componentها و Routing و DI و Console و Form و Doctrine، CodeIgniter و Yii و Slim، WordPress و Theme و Plugin و Hook و Action و Filter و REST API، Drupal و Magento و معیار انتخاب فریمورک را یاد می‌گیرید.",
        ["Symfony Introduction: نیاز پروژه و اکوسیستم و تیم را قبل از انتخاب فریمورک یا CMS بررسی کنید.", "Symfony Introduction: قراردادهای فریمورک و امنیت پیش‌فرض آن را بشناسید و کد کسب‌وکار را از جزئیات فریمورک جدا نگه دارید.", "تمرین کاربردی: یک مسیر ساده یا افزونهٔ کوچک در فریمورک یا CMS انتخاب‌شده بسازید و چرخهٔ درخواست را دنبال کنید."],
        "composer create-project symfony/skeleton my-app\n# PHP lesson 1361: Symfony Introduction",
        "خروجی نمونه:\nپروژه پایه Symfony ساخته می‌شود.\nنکته: نمونهٔ درس «Symfony Introduction» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فریمورک را بر اساس نگهداری، امنیت، مستندات و نیاز واقعی انتخاب کنید و برای CMSها افزونه‌ها را با کد پایدار و به‌روز توسعه دهید.",
        "bash");

    add(1362,
        "Symfony Components",
        "این درس به موضوع «Symfony Components» در بخش فریمورک‌ها و CMSها می‌پردازد. فریمورک‌های PHP و Laravel و ساختار و Routing و Controller و Middleware و Blade و Eloquent و Migration و Validation و Auth و Authorization و Queue و Event و Testing، Symfony و Componentها و Routing و DI و Console و Form و Doctrine، CodeIgniter و Yii و Slim، WordPress و Theme و Plugin و Hook و Action و Filter و REST API، Drupal و Magento و معیار انتخاب فریمورک را یاد می‌گیرید.",
        ["Symfony Components: نیاز پروژه و اکوسیستم و تیم را قبل از انتخاب فریمورک یا CMS بررسی کنید.", "Symfony Components: قراردادهای فریمورک و امنیت پیش‌فرض آن را بشناسید و کد کسب‌وکار را از جزئیات فریمورک جدا نگه دارید.", "تمرین کاربردی: یک مسیر ساده یا افزونهٔ کوچک در فریمورک یا CMS انتخاب‌شده بسازید و چرخهٔ درخواست را دنبال کنید."],
        "<?php\n// PHP lesson 1362: Symfony Components\n$components = ['HttpFoundation', 'Routing', 'Console', 'Form', 'Validator'];\necho implode(', ', $components);",
        "خروجی نمونه:\nHttpFoundation, Routing, Console, Form, Validator\nنکته: نمونهٔ درس «Symfony Components» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فریمورک را بر اساس نگهداری، امنیت، مستندات و نیاز واقعی انتخاب کنید و برای CMSها افزونه‌ها را با کد پایدار و به‌روز توسعه دهید.",
        "php");

    add(1363,
        "Symfony Routing",
        "این درس به موضوع «Symfony Routing» در بخش فریمورک‌ها و CMSها می‌پردازد. فریمورک‌های PHP و Laravel و ساختار و Routing و Controller و Middleware و Blade و Eloquent و Migration و Validation و Auth و Authorization و Queue و Event و Testing، Symfony و Componentها و Routing و DI و Console و Form و Doctrine، CodeIgniter و Yii و Slim، WordPress و Theme و Plugin و Hook و Action و Filter و REST API، Drupal و Magento و معیار انتخاب فریمورک را یاد می‌گیرید.",
        ["Symfony Routing: نیاز پروژه و اکوسیستم و تیم را قبل از انتخاب فریمورک یا CMS بررسی کنید.", "Symfony Routing: قراردادهای فریمورک و امنیت پیش‌فرض آن را بشناسید و کد کسب‌وکار را از جزئیات فریمورک جدا نگه دارید.", "تمرین کاربردی: یک مسیر ساده یا افزونهٔ کوچک در فریمورک یا CMS انتخاب‌شده بسازید و چرخهٔ درخواست را دنبال کنید."],
        "<?php\n// PHP lesson 1363: Symfony Routing\n$routes = ['/home' => 'HomeController::index', '/about' => 'PageController::about'];\necho $routes['/about'];",
        "خروجی نمونه:\nPageController::about\nنکته: نمونهٔ درس «Symfony Routing» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فریمورک را بر اساس نگهداری، امنیت، مستندات و نیاز واقعی انتخاب کنید و برای CMSها افزونه‌ها را با کد پایدار و به‌روز توسعه دهید.",
        "php");

    add(1364,
        "Symfony Dependency Injection",
        "این درس به موضوع «Symfony Dependency Injection» در بخش فریمورک‌ها و CMSها می‌پردازد. فریمورک‌های PHP و Laravel و ساختار و Routing و Controller و Middleware و Blade و Eloquent و Migration و Validation و Auth و Authorization و Queue و Event و Testing، Symfony و Componentها و Routing و DI و Console و Form و Doctrine، CodeIgniter و Yii و Slim، WordPress و Theme و Plugin و Hook و Action و Filter و REST API، Drupal و Magento و معیار انتخاب فریمورک را یاد می‌گیرید.",
        ["Symfony Dependency Injection: نیاز پروژه و اکوسیستم و تیم را قبل از انتخاب فریمورک یا CMS بررسی کنید.", "Symfony Dependency Injection: قراردادهای فریمورک و امنیت پیش‌فرض آن را بشناسید و کد کسب‌وکار را از جزئیات فریمورک جدا نگه دارید.", "تمرین کاربردی: یک مسیر ساده یا افزونهٔ کوچک در فریمورک یا CMS انتخاب‌شده بسازید و چرخهٔ درخواست را دنبال کنید."],
        "<?php\n// PHP lesson 1364: Symfony Dependency Injection\n$services = ['mailer' => fn() => 'Symfony mailer service'];\necho ($services['mailer'])();",
        "خروجی نمونه:\nSymfony mailer service\nنکته: نمونهٔ درس «Symfony Dependency Injection» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فریمورک را بر اساس نگهداری، امنیت، مستندات و نیاز واقعی انتخاب کنید و برای CMSها افزونه‌ها را با کد پایدار و به‌روز توسعه دهید.",
        "php");

    add(1365,
        "Symfony Console",
        "این درس به موضوع «Symfony Console» در بخش فریمورک‌ها و CMSها می‌پردازد. فریمورک‌های PHP و Laravel و ساختار و Routing و Controller و Middleware و Blade و Eloquent و Migration و Validation و Auth و Authorization و Queue و Event و Testing، Symfony و Componentها و Routing و DI و Console و Form و Doctrine، CodeIgniter و Yii و Slim، WordPress و Theme و Plugin و Hook و Action و Filter و REST API، Drupal و Magento و معیار انتخاب فریمورک را یاد می‌گیرید.",
        ["Symfony Console: نیاز پروژه و اکوسیستم و تیم را قبل از انتخاب فریمورک یا CMS بررسی کنید.", "Symfony Console: قراردادهای فریمورک و امنیت پیش‌فرض آن را بشناسید و کد کسب‌وکار را از جزئیات فریمورک جدا نگه دارید.", "تمرین کاربردی: یک مسیر ساده یا افزونهٔ کوچک در فریمورک یا CMS انتخاب‌شده بسازید و چرخهٔ درخواست را دنبال کنید."],
        "php bin/console list\n# PHP lesson 1365: Symfony Console",
        "خروجی نمونه:\nدستورات کنسول Symfony نمایش داده می‌شوند.\nنکته: نمونهٔ درس «Symfony Console» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فریمورک را بر اساس نگهداری، امنیت، مستندات و نیاز واقعی انتخاب کنید و برای CMSها افزونه‌ها را با کد پایدار و به‌روز توسعه دهید.",
        "bash");

    add(1366,
        "Symfony Forms",
        "این درس به موضوع «Symfony Forms» در بخش فریمورک‌ها و CMSها می‌پردازد. فریمورک‌های PHP و Laravel و ساختار و Routing و Controller و Middleware و Blade و Eloquent و Migration و Validation و Auth و Authorization و Queue و Event و Testing، Symfony و Componentها و Routing و DI و Console و Form و Doctrine، CodeIgniter و Yii و Slim، WordPress و Theme و Plugin و Hook و Action و Filter و REST API، Drupal و Magento و معیار انتخاب فریمورک را یاد می‌گیرید.",
        ["Symfony Forms: نیاز پروژه و اکوسیستم و تیم را قبل از انتخاب فریمورک یا CMS بررسی کنید.", "Symfony Forms: قراردادهای فریمورک و امنیت پیش‌فرض آن را بشناسید و کد کسب‌وکار را از جزئیات فریمورک جدا نگه دارید.", "تمرین کاربردی: یک مسیر ساده یا افزونهٔ کوچک در فریمورک یا CMS انتخاب‌شده بسازید و چرخهٔ درخواست را دنبال کنید."],
        "<?php\n// PHP lesson 1366: Symfony Forms\n$form = ['email' => ['type' => 'email', 'required' => true]];\necho $form['email']['type'] . ' required: ' . ($form['email']['required'] ? 'yes' : 'no');",
        "خروجی نمونه:\nemail required: yes\nنکته: نمونهٔ درس «Symfony Forms» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فریمورک را بر اساس نگهداری، امنیت، مستندات و نیاز واقعی انتخاب کنید و برای CMSها افزونه‌ها را با کد پایدار و به‌روز توسعه دهید.",
        "php");

    add(1367,
        "Symfony Doctrine Integration",
        "این درس به موضوع «Symfony Doctrine Integration» در بخش فریمورک‌ها و CMSها می‌پردازد. فریمورک‌های PHP و Laravel و ساختار و Routing و Controller و Middleware و Blade و Eloquent و Migration و Validation و Auth و Authorization و Queue و Event و Testing، Symfony و Componentها و Routing و DI و Console و Form و Doctrine، CodeIgniter و Yii و Slim، WordPress و Theme و Plugin و Hook و Action و Filter و REST API، Drupal و Magento و معیار انتخاب فریمورک را یاد می‌گیرید.",
        ["Symfony Doctrine Integration: نیاز پروژه و اکوسیستم و تیم را قبل از انتخاب فریمورک یا CMS بررسی کنید.", "Symfony Doctrine Integration: قراردادهای فریمورک و امنیت پیش‌فرض آن را بشناسید و کد کسب‌وکار را از جزئیات فریمورک جدا نگه دارید.", "تمرین کاربردی: یک مسیر ساده یا افزونهٔ کوچک در فریمورک یا CMS انتخاب‌شده بسازید و چرخهٔ درخواست را دنبال کنید."],
        "<?php\n// PHP lesson 1367: Symfony Doctrine Integration\n// Doctrine entity mapping example\n$entity = ['class' => 'Article', 'table' => 'articles'];\necho $entity['class'] . ' -> ' . $entity['table'];",
        "خروجی نمونه:\nArticle -> articles\nنکته: نمونهٔ درس «Symfony Doctrine Integration» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فریمورک را بر اساس نگهداری، امنیت، مستندات و نیاز واقعی انتخاب کنید و برای CMSها افزونه‌ها را با کد پایدار و به‌روز توسعه دهید.",
        "php");

    add(1368,
        "CodeIgniter Overview",
        "این درس به موضوع «CodeIgniter Overview» در بخش فریمورک‌ها و CMSها می‌پردازد. فریمورک‌های PHP و Laravel و ساختار و Routing و Controller و Middleware و Blade و Eloquent و Migration و Validation و Auth و Authorization و Queue و Event و Testing، Symfony و Componentها و Routing و DI و Console و Form و Doctrine، CodeIgniter و Yii و Slim، WordPress و Theme و Plugin و Hook و Action و Filter و REST API، Drupal و Magento و معیار انتخاب فریمورک را یاد می‌گیرید.",
        ["CodeIgniter Overview: نیاز پروژه و اکوسیستم و تیم را قبل از انتخاب فریمورک یا CMS بررسی کنید.", "CodeIgniter Overview: قراردادهای فریمورک و امنیت پیش‌فرض آن را بشناسید و کد کسب‌وکار را از جزئیات فریمورک جدا نگه دارید.", "تمرین کاربردی: یک مسیر ساده یا افزونهٔ کوچک در فریمورک یا CMS انتخاب‌شده بسازید و چرخهٔ درخواست را دنبال کنید."],
        "<?php\n// PHP lesson 1368: CodeIgniter Overview\n$routes = ['/' => 'Home::index', '/news' => 'News::index'];\necho $routes['/news'];",
        "خروجی نمونه:\nNews::index\nنکته: نمونهٔ درس «CodeIgniter Overview» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فریمورک را بر اساس نگهداری، امنیت، مستندات و نیاز واقعی انتخاب کنید و برای CMSها افزونه‌ها را با کد پایدار و به‌روز توسعه دهید.",
        "php");

    add(1369,
        "Yii Framework Overview",
        "این درس به موضوع «Yii Framework Overview» در بخش فریمورک‌ها و CMSها می‌پردازد. فریمورک‌های PHP و Laravel و ساختار و Routing و Controller و Middleware و Blade و Eloquent و Migration و Validation و Auth و Authorization و Queue و Event و Testing، Symfony و Componentها و Routing و DI و Console و Form و Doctrine، CodeIgniter و Yii و Slim، WordPress و Theme و Plugin و Hook و Action و Filter و REST API، Drupal و Magento و معیار انتخاب فریمورک را یاد می‌گیرید.",
        ["Yii Framework Overview: نیاز پروژه و اکوسیستم و تیم را قبل از انتخاب فریمورک یا CMS بررسی کنید.", "Yii Framework Overview: قراردادهای فریمورک و امنیت پیش‌فرض آن را بشناسید و کد کسب‌وکار را از جزئیات فریمورک جدا نگه دارید.", "تمرین کاربردی: یک مسیر ساده یا افزونهٔ کوچک در فریمورک یا CMS انتخاب‌شده بسازید و چرخهٔ درخواست را دنبال کنید."],
        "<?php\n// PHP lesson 1369: Yii Framework Overview\n$widgets = ['GridView', 'ListView', 'DetailView'];\necho implode(', ', $widgets);",
        "خروجی نمونه:\nGridView, ListView, DetailView\nنکته: نمونهٔ درس «Yii Framework Overview» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فریمورک را بر اساس نگهداری، امنیت، مستندات و نیاز واقعی انتخاب کنید و برای CMSها افزونه‌ها را با کد پایدار و به‌روز توسعه دهید.",
        "php");

    add(1370,
        "Slim Framework Overview",
        "این درس به موضوع «Slim Framework Overview» در بخش فریمورک‌ها و CMSها می‌پردازد. فریمورک‌های PHP و Laravel و ساختار و Routing و Controller و Middleware و Blade و Eloquent و Migration و Validation و Auth و Authorization و Queue و Event و Testing، Symfony و Componentها و Routing و DI و Console و Form و Doctrine، CodeIgniter و Yii و Slim، WordPress و Theme و Plugin و Hook و Action و Filter و REST API، Drupal و Magento و معیار انتخاب فریمورک را یاد می‌گیرید.",
        ["Slim Framework Overview: نیاز پروژه و اکوسیستم و تیم را قبل از انتخاب فریمورک یا CMS بررسی کنید.", "Slim Framework Overview: قراردادهای فریمورک و امنیت پیش‌فرض آن را بشناسید و کد کسب‌وکار را از جزئیات فریمورک جدا نگه دارید.", "تمرین کاربردی: یک مسیر ساده یا افزونهٔ کوچک در فریمورک یا CMS انتخاب‌شده بسازید و چرخهٔ درخواست را دنبال کنید."],
        "composer require slim/slim:\"4.*\" slim/psr7\n# PHP lesson 1370: Slim Framework Overview",
        "خروجی نمونه:\nنصب Slim و پیاده‌سازی PSR-7.\nنکته: نمونهٔ درس «Slim Framework Overview» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فریمورک را بر اساس نگهداری، امنیت، مستندات و نیاز واقعی انتخاب کنید و برای CMSها افزونه‌ها را با کد پایدار و به‌روز توسعه دهید.",
        "bash");

    add(1371,
        "WordPress Introduction",
        "این درس به موضوع «WordPress Introduction» در بخش فریمورک‌ها و CMSها می‌پردازد. فریمورک‌های PHP و Laravel و ساختار و Routing و Controller و Middleware و Blade و Eloquent و Migration و Validation و Auth و Authorization و Queue و Event و Testing، Symfony و Componentها و Routing و DI و Console و Form و Doctrine، CodeIgniter و Yii و Slim، WordPress و Theme و Plugin و Hook و Action و Filter و REST API، Drupal و Magento و معیار انتخاب فریمورک را یاد می‌گیرید.",
        ["WordPress Introduction: نیاز پروژه و اکوسیستم و تیم را قبل از انتخاب فریمورک یا CMS بررسی کنید.", "WordPress Introduction: قراردادهای فریمورک و امنیت پیش‌فرض آن را بشناسید و کد کسب‌وکار را از جزئیات فریمورک جدا نگه دارید.", "تمرین کاربردی: یک مسیر ساده یا افزونهٔ کوچک در فریمورک یا CMS انتخاب‌شده بسازید و چرخهٔ درخواست را دنبال کنید."],
        "<?php\n// PHP lesson 1371: WordPress Introduction\n$wpContentDirs = ['wp-content/plugins', 'wp-content/themes', 'wp-content/uploads'];\necho implode(', ', $wpContentDirs);",
        "خروجی نمونه:\nwp-content/plugins, wp-content/themes, wp-content/uploads\nنکته: نمونهٔ درس «WordPress Introduction» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فریمورک را بر اساس نگهداری، امنیت، مستندات و نیاز واقعی انتخاب کنید و برای CMSها افزونه‌ها را با کد پایدار و به‌روز توسعه دهید.",
        "php");

    add(1372,
        "WordPress Theme Development",
        "این درس به موضوع «WordPress Theme Development» در بخش فریمورک‌ها و CMSها می‌پردازد. فریمورک‌های PHP و Laravel و ساختار و Routing و Controller و Middleware و Blade و Eloquent و Migration و Validation و Auth و Authorization و Queue و Event و Testing، Symfony و Componentها و Routing و DI و Console و Form و Doctrine، CodeIgniter و Yii و Slim، WordPress و Theme و Plugin و Hook و Action و Filter و REST API، Drupal و Magento و معیار انتخاب فریمورک را یاد می‌گیرید.",
        ["WordPress Theme Development: نیاز پروژه و اکوسیستم و تیم را قبل از انتخاب فریمورک یا CMS بررسی کنید.", "WordPress Theme Development: قراردادهای فریمورک و امنیت پیش‌فرض آن را بشناسید و کد کسب‌وکار را از جزئیات فریمورک جدا نگه دارید.", "تمرین کاربردی: یک مسیر ساده یا افزونهٔ کوچک در فریمورک یا CMS انتخاب‌شده بسازید و چرخهٔ درخواست را دنبال کنید."],
        "<?php\n// PHP lesson 1372: WordPress Theme Development\n$theme = ['name' => 'My Theme', 'files' => ['style.css', 'index.php', 'functions.php']];\necho $theme['name'] . ': ' . implode(', ', $theme['files']);",
        "خروجی نمونه:\nMy Theme: style.css, index.php, functions.php\nنکته: نمونهٔ درس «WordPress Theme Development» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فریمورک را بر اساس نگهداری، امنیت، مستندات و نیاز واقعی انتخاب کنید و برای CMSها افزونه‌ها را با کد پایدار و به‌روز توسعه دهید.",
        "php");

    add(1373,
        "WordPress Plugin Development",
        "این درس به موضوع «WordPress Plugin Development» در بخش فریمورک‌ها و CMSها می‌پردازد. فریمورک‌های PHP و Laravel و ساختار و Routing و Controller و Middleware و Blade و Eloquent و Migration و Validation و Auth و Authorization و Queue و Event و Testing، Symfony و Componentها و Routing و DI و Console و Form و Doctrine، CodeIgniter و Yii و Slim، WordPress و Theme و Plugin و Hook و Action و Filter و REST API، Drupal و Magento و معیار انتخاب فریمورک را یاد می‌گیرید.",
        ["WordPress Plugin Development: نیاز پروژه و اکوسیستم و تیم را قبل از انتخاب فریمورک یا CMS بررسی کنید.", "WordPress Plugin Development: قراردادهای فریمورک و امنیت پیش‌فرض آن را بشناسید و کد کسب‌وکار را از جزئیات فریمورک جدا نگه دارید.", "تمرین کاربردی: یک مسیر ساده یا افزونهٔ کوچک در فریمورک یا CMS انتخاب‌شده بسازید و چرخهٔ درخواست را دنبال کنید."],
        "<?php\n// PHP lesson 1373: WordPress Plugin Development\n/*\nPlugin Name: My Plugin\n*/\n$plugin = ['name' => 'My Plugin', 'hook' => 'init'];\necho $plugin['name'] . ' hooks ' . $plugin['hook'];",
        "خروجی نمونه:\nMy Plugin hooks init\nنکته: نمونهٔ درس «WordPress Plugin Development» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فریمورک را بر اساس نگهداری، امنیت، مستندات و نیاز واقعی انتخاب کنید و برای CMSها افزونه‌ها را با کد پایدار و به‌روز توسعه دهید.",
        "php");

    add(1374,
        "WordPress Hooks",
        "این درس به موضوع «WordPress Hooks» در بخش فریمورک‌ها و CMSها می‌پردازد. فریمورک‌های PHP و Laravel و ساختار و Routing و Controller و Middleware و Blade و Eloquent و Migration و Validation و Auth و Authorization و Queue و Event و Testing، Symfony و Componentها و Routing و DI و Console و Form و Doctrine، CodeIgniter و Yii و Slim، WordPress و Theme و Plugin و Hook و Action و Filter و REST API، Drupal و Magento و معیار انتخاب فریمورک را یاد می‌گیرید.",
        ["WordPress Hooks: نیاز پروژه و اکوسیستم و تیم را قبل از انتخاب فریمورک یا CMS بررسی کنید.", "WordPress Hooks: قراردادهای فریمورک و امنیت پیش‌فرض آن را بشناسید و کد کسب‌وکار را از جزئیات فریمورک جدا نگه دارید.", "تمرین کاربردی: یک مسیر ساده یا افزونهٔ کوچک در فریمورک یا CMS انتخاب‌شده بسازید و چرخهٔ درخواست را دنبال کنید."],
        "<?php\n// PHP lesson 1374: WordPress Hooks\n$hooks = ['add_action', 'add_filter', 'do_action', 'apply_filters'];\necho implode(', ', $hooks);",
        "خروجی نمونه:\nadd_action, add_filter, do_action, apply_filters\nنکته: نمونهٔ درس «WordPress Hooks» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فریمورک را بر اساس نگهداری، امنیت، مستندات و نیاز واقعی انتخاب کنید و برای CMSها افزونه‌ها را با کد پایدار و به‌روز توسعه دهید.",
        "php");

    add(1375,
        "WordPress Actions",
        "این درس به موضوع «WordPress Actions» در بخش فریمورک‌ها و CMSها می‌پردازد. فریمورک‌های PHP و Laravel و ساختار و Routing و Controller و Middleware و Blade و Eloquent و Migration و Validation و Auth و Authorization و Queue و Event و Testing، Symfony و Componentها و Routing و DI و Console و Form و Doctrine، CodeIgniter و Yii و Slim، WordPress و Theme و Plugin و Hook و Action و Filter و REST API، Drupal و Magento و معیار انتخاب فریمورک را یاد می‌گیرید.",
        ["WordPress Actions: نیاز پروژه و اکوسیستم و تیم را قبل از انتخاب فریمورک یا CMS بررسی کنید.", "WordPress Actions: قراردادهای فریمورک و امنیت پیش‌فرض آن را بشناسید و کد کسب‌وکار را از جزئیات فریمورک جدا نگه دارید.", "تمرین کاربردی: یک مسیر ساده یا افزونهٔ کوچک در فریمورک یا CMS انتخاب‌شده بسازید و چرخهٔ درخواست را دنبال کنید."],
        "<?php\n// PHP lesson 1375: WordPress Actions\n$actions = ['init', 'wp_enqueue_scripts', 'save_post'];\necho 'Action area ready: ' . implode(', ', $actions);",
        "خروجی نمونه:\nAction area ready: init, wp_enqueue_scripts, save_post\nنکته: نمونهٔ درس «WordPress Actions» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فریمورک را بر اساس نگهداری، امنیت، مستندات و نیاز واقعی انتخاب کنید و برای CMSها افزونه‌ها را با کد پایدار و به‌روز توسعه دهید.",
        "php");

    add(1376,
        "WordPress Filters",
        "این درس به موضوع «WordPress Filters» در بخش فریمورک‌ها و CMSها می‌پردازد. فریمورک‌های PHP و Laravel و ساختار و Routing و Controller و Middleware و Blade و Eloquent و Migration و Validation و Auth و Authorization و Queue و Event و Testing، Symfony و Componentها و Routing و DI و Console و Form و Doctrine، CodeIgniter و Yii و Slim، WordPress و Theme و Plugin و Hook و Action و Filter و REST API، Drupal و Magento و معیار انتخاب فریمورک را یاد می‌گیرید.",
        ["WordPress Filters: نیاز پروژه و اکوسیستم و تیم را قبل از انتخاب فریمورک یا CMS بررسی کنید.", "WordPress Filters: قراردادهای فریمورک و امنیت پیش‌فرض آن را بشناسید و کد کسب‌وکار را از جزئیات فریمورک جدا نگه دارید.", "تمرین کاربردی: یک مسیر ساده یا افزونهٔ کوچک در فریمورک یا CMS انتخاب‌شده بسازید و چرخهٔ درخواست را دنبال کنید."],
        "<?php\n// PHP lesson 1376: WordPress Filters\n$title = 'hello world';\n$filtered = ucwords($title);\necho $filtered;",
        "خروجی نمونه:\nHello World\nنکته: نمونهٔ درس «WordPress Filters» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فریمورک را بر اساس نگهداری، امنیت، مستندات و نیاز واقعی انتخاب کنید و برای CMSها افزونه‌ها را با کد پایدار و به‌روز توسعه دهید.",
        "php");

    add(1377,
        "WordPress REST API",
        "این درس به موضوع «WordPress REST API» در بخش فریمورک‌ها و CMSها می‌پردازد. فریمورک‌های PHP و Laravel و ساختار و Routing و Controller و Middleware و Blade و Eloquent و Migration و Validation و Auth و Authorization و Queue و Event و Testing، Symfony و Componentها و Routing و DI و Console و Form و Doctrine، CodeIgniter و Yii و Slim، WordPress و Theme و Plugin و Hook و Action و Filter و REST API، Drupal و Magento و معیار انتخاب فریمورک را یاد می‌گیرید.",
        ["WordPress REST API: نیاز پروژه و اکوسیستم و تیم را قبل از انتخاب فریمورک یا CMS بررسی کنید.", "WordPress REST API: قراردادهای فریمورک و امنیت پیش‌فرض آن را بشناسید و کد کسب‌وکار را از جزئیات فریمورک جدا نگه دارید.", "تمرین کاربردی: یک مسیر ساده یا افزونهٔ کوچک در فریمورک یا CMS انتخاب‌شده بسازید و چرخهٔ درخواست را دنبال کنید."],
        "<?php\n// PHP lesson 1377: WordPress REST API\n$response = ['route' => '/wp-json/wp/v2/posts', 'method' => 'GET'];\necho $response['method'] . ' ' . $response['route'];",
        "خروجی نمونه:\nGET /wp-json/wp/v2/posts\nنکته: نمونهٔ درس «WordPress REST API» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فریمورک را بر اساس نگهداری، امنیت، مستندات و نیاز واقعی انتخاب کنید و برای CMSها افزونه‌ها را با کد پایدار و به‌روز توسعه دهید.",
        "php");

    add(1378,
        "Drupal Overview",
        "این درس به موضوع «Drupal Overview» در بخش فریمورک‌ها و CMSها می‌پردازد. فریمورک‌های PHP و Laravel و ساختار و Routing و Controller و Middleware و Blade و Eloquent و Migration و Validation و Auth و Authorization و Queue و Event و Testing، Symfony و Componentها و Routing و DI و Console و Form و Doctrine، CodeIgniter و Yii و Slim، WordPress و Theme و Plugin و Hook و Action و Filter و REST API، Drupal و Magento و معیار انتخاب فریمورک را یاد می‌گیرید.",
        ["Drupal Overview: نیاز پروژه و اکوسیستم و تیم را قبل از انتخاب فریمورک یا CMS بررسی کنید.", "Drupal Overview: قراردادهای فریمورک و امنیت پیش‌فرض آن را بشناسید و کد کسب‌وکار را از جزئیات فریمورک جدا نگه دارید.", "تمرین کاربردی: یک مسیر ساده یا افزونهٔ کوچک در فریمورک یا CMS انتخاب‌شده بسازید و چرخهٔ درخواست را دنبال کنید."],
        "<?php\n// PHP lesson 1378: Drupal Overview\n$drupal = ['entity_types' => ['node', 'user', 'taxonomy_term'], 'hooks' => 'services and plugins'];\necho implode(', ', $drupal['entity_types']);",
        "خروجی نمونه:\nnode, user, taxonomy_term\nنکته: نمونهٔ درس «Drupal Overview» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فریمورک را بر اساس نگهداری، امنیت، مستندات و نیاز واقعی انتخاب کنید و برای CMSها افزونه‌ها را با کد پایدار و به‌روز توسعه دهید.",
        "php");

    add(1379,
        "Magento and Adobe Commerce Overview",
        "این درس به موضوع «Magento and Adobe Commerce Overview» در بخش فریمورک‌ها و CMSها می‌پردازد. فریمورک‌های PHP و Laravel و ساختار و Routing و Controller و Middleware و Blade و Eloquent و Migration و Validation و Auth و Authorization و Queue و Event و Testing، Symfony و Componentها و Routing و DI و Console و Form و Doctrine، CodeIgniter و Yii و Slim، WordPress و Theme و Plugin و Hook و Action و Filter و REST API، Drupal و Magento و معیار انتخاب فریمورک را یاد می‌گیرید.",
        ["Magento and Adobe Commerce Overview: نیاز پروژه و اکوسیستم و تیم را قبل از انتخاب فریمورک یا CMS بررسی کنید.", "Magento and Adobe Commerce Overview: قراردادهای فریمورک و امنیت پیش‌فرض آن را بشناسید و کد کسب‌وکار را از جزئیات فریمورک جدا نگه دارید.", "تمرین کاربردی: یک مسیر ساده یا افزونهٔ کوچک در فریمورک یا CMS انتخاب‌شده بسازید و چرخهٔ درخواست را دنبال کنید."],
        "<?php\n// PHP lesson 1379: Magento and Adobe Commerce Overview\n$structure = ['app/code', 'app/design', 'pub/static'];\necho 'Magento modules live in ' . $structure[0];",
        "خروجی نمونه:\nMagento modules live in app/code\nنکته: نمونهٔ درس «Magento and Adobe Commerce Overview» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فریمورک را بر اساس نگهداری، امنیت، مستندات و نیاز واقعی انتخاب کنید و برای CMSها افزونه‌ها را با کد پایدار و به‌روز توسعه دهید.",
        "php");

    add(1380,
        "Choosing a PHP Framework",
        "این درس به موضوع «Choosing a PHP Framework» در بخش فریمورک‌ها و CMSها می‌پردازد. فریمورک‌های PHP و Laravel و ساختار و Routing و Controller و Middleware و Blade و Eloquent و Migration و Validation و Auth و Authorization و Queue و Event و Testing، Symfony و Componentها و Routing و DI و Console و Form و Doctrine، CodeIgniter و Yii و Slim، WordPress و Theme و Plugin و Hook و Action و Filter و REST API، Drupal و Magento و معیار انتخاب فریمورک را یاد می‌گیرید.",
        ["Choosing a PHP Framework: نیاز پروژه و اکوسیستم و تیم را قبل از انتخاب فریمورک یا CMS بررسی کنید.", "Choosing a PHP Framework: قراردادهای فریمورک و امنیت پیش‌فرض آن را بشناسید و کد کسب‌وکار را از جزئیات فریمورک جدا نگه دارید.", "تمرین کاربردی: یک مسیر ساده یا افزونهٔ کوچک در فریمورک یا CMS انتخاب‌شده بسازید و چرخهٔ درخواست را دنبال کنید."],
        "<?php\n// PHP lesson 1380: Choosing a PHP Framework\n$matrix = ['Laravel' => 'full-stack', 'Slim' => 'micro', 'Symfony' => 'enterprise components'];\nforeach ($matrix as $framework => $fit) { echo $framework . ': ' . $fit . PHP_EOL; }",
        "خروجی نمونه:\nLaravel: full-stack\nSlim: micro\nSymfony: enterprise components\nنکته: نمونهٔ درس «Choosing a PHP Framework» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "فریمورک را بر اساس نگهداری، امنیت، مستندات و نیاز واقعی انتخاب کنید و برای CMSها افزونه‌ها را با کد پایدار و به‌روز توسعه دهید.",
        "php");

})();
