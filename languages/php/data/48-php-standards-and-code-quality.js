(function () {
    const add = phpGroup("48. PHP Standards and Code Quality");

    add(1156,
        "PHP-FIG",
        "این درس به موضوع «PHP-FIG» در بخش استانداردها و کیفیت کد می‌پردازد. PHP-FIG و PSRها شامل PSR-1 و PSR-3 و PSR-4 و PSR-7 و PSR-11 و PSR-12 و PSR-15 و PSR-16، نام‌گذاری و قالب‌بندی و خوانایی و clean code و SOLID و DRY و KISS و separation of concerns و SRP و dependency inversion و DI و PHPDoc و PHPCS و PHP-CS-Fixer و Rector و PHPStan و Psalm و refactor و code review را یاد می‌گیرید.",
        ["PHP-FIG: استاندارد و ابزار کیفیت تیم را مشخص و خودکار کنید.", "PHP-FIG: کد را خوانا و کوچک نگه دارید، مسئولیت‌ها را جدا کنید و تحلیل ایستا را در CI اجرا نمایید.", "تمرین کاربردی: یک کلاس را طبق PSR-12 قالب‌بندی کنید، PHPDoc بنویسید و با PHPStan و PHPCS بررسی نمایید."],
        "<?php\n// PHP lesson 1156: PHP-FIG\necho 'PHP-FIG groups PHP standards (PSR) for interoperability.';",
        "خروجی نمونه:\nPHP-FIG groups PHP standards (PSR) for interoperability.\nنکته: نمونهٔ درس «PHP-FIG» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "کیفیت کد را با ابزار خودکار و بازبینی انسانی ترکیب کنید و بازنویسی را بدون تست ایمن انجام ندهید.",
        "php");

    add(1157,
        "PHP Standard Recommendations",
        "این درس به موضوع «PHP Standard Recommendations» در بخش استانداردها و کیفیت کد می‌پردازد. PHP-FIG و PSRها شامل PSR-1 و PSR-3 و PSR-4 و PSR-7 و PSR-11 و PSR-12 و PSR-15 و PSR-16، نام‌گذاری و قالب‌بندی و خوانایی و clean code و SOLID و DRY و KISS و separation of concerns و SRP و dependency inversion و DI و PHPDoc و PHPCS و PHP-CS-Fixer و Rector و PHPStan و Psalm و refactor و code review را یاد می‌گیرید.",
        ["PHP Standard Recommendations: استاندارد و ابزار کیفیت تیم را مشخص و خودکار کنید.", "PHP Standard Recommendations: کد را خوانا و کوچک نگه دارید، مسئولیت‌ها را جدا کنید و تحلیل ایستا را در CI اجرا نمایید.", "تمرین کاربردی: یک کلاس را طبق PSR-12 قالب‌بندی کنید، PHPDoc بنویسید و با PHPStan و PHPCS بررسی نمایید."],
        "<?php\n// PHP lesson 1157: PHP Standard Recommendations\n$psrs = ['PSR-1' => 'Basic Coding', 'PSR-4' => 'Autoloading', 'PSR-12' => 'Coding Style'];\nforeach ($psrs as $id => $name) { echo $id . ': ' . $name . PHP_EOL; }",
        "خروجی نمونه:\nPSR-1: Basic Coding\nPSR-4: Autoloading\nPSR-12: Coding Style\nنکته: نمونهٔ درس «PHP Standard Recommendations» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "کیفیت کد را با ابزار خودکار و بازبینی انسانی ترکیب کنید و بازنویسی را بدون تست ایمن انجام ندهید.",
        "php");

    add(1158,
        "PSR-1 Basic Coding Standard",
        "این درس به موضوع «PSR-1 Basic Coding Standard» در بخش استانداردها و کیفیت کد می‌پردازد. PHP-FIG و PSRها شامل PSR-1 و PSR-3 و PSR-4 و PSR-7 و PSR-11 و PSR-12 و PSR-15 و PSR-16، نام‌گذاری و قالب‌بندی و خوانایی و clean code و SOLID و DRY و KISS و separation of concerns و SRP و dependency inversion و DI و PHPDoc و PHPCS و PHP-CS-Fixer و Rector و PHPStan و Psalm و refactor و code review را یاد می‌گیرید.",
        ["PSR-1 Basic Coding Standard: استاندارد و ابزار کیفیت تیم را مشخص و خودکار کنید.", "PSR-1 Basic Coding Standard: کد را خوانا و کوچک نگه دارید، مسئولیت‌ها را جدا کنید و تحلیل ایستا را در CI اجرا نمایید.", "تمرین کاربردی: یک کلاس را طبق PSR-12 قالب‌بندی کنید، PHPDoc بنویسید و با PHPStan و PHPCS بررسی نمایید."],
        "<?php\n// PHP lesson 1158: PSR-1 Basic Coding Standard\n// PSR-1: StudlyCaps for classes, camelCase for methods\nclass UserService { public function getUserName(): string { return 'Sara'; } }\necho (new UserService())->getUserName();",
        "خروجی نمونه:\nSara\nنکته: نمونهٔ درس «PSR-1 Basic Coding Standard» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "کیفیت کد را با ابزار خودکار و بازبینی انسانی ترکیب کنید و بازنویسی را بدون تست ایمن انجام ندهید.",
        "php");

    add(1159,
        "PSR-3 Logger Interface",
        "این درس به موضوع «PSR-3 Logger Interface» در بخش استانداردها و کیفیت کد می‌پردازد. PHP-FIG و PSRها شامل PSR-1 و PSR-3 و PSR-4 و PSR-7 و PSR-11 و PSR-12 و PSR-15 و PSR-16، نام‌گذاری و قالب‌بندی و خوانایی و clean code و SOLID و DRY و KISS و separation of concerns و SRP و dependency inversion و DI و PHPDoc و PHPCS و PHP-CS-Fixer و Rector و PHPStan و Psalm و refactor و code review را یاد می‌گیرید.",
        ["PSR-3 Logger Interface: استاندارد و ابزار کیفیت تیم را مشخص و خودکار کنید.", "PSR-3 Logger Interface: کد را خوانا و کوچک نگه دارید، مسئولیت‌ها را جدا کنید و تحلیل ایستا را در CI اجرا نمایید.", "تمرین کاربردی: یک کلاس را طبق PSR-12 قالب‌بندی کنید، PHPDoc بنویسید و با PHPStan و PHPCS بررسی نمایید."],
        "<?php\n// PHP lesson 1159: PSR-3 Logger Interface\n// PSR-3 defines LoggerInterface with levels debug/info/notice/warning/error\n$levels = ['debug', 'info', 'warning', 'error'];\necho implode(', ', $levels);",
        "خروجی نمونه:\ndebug, info, warning, error\nنکته: نمونهٔ درس «PSR-3 Logger Interface» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "کیفیت کد را با ابزار خودکار و بازبینی انسانی ترکیب کنید و بازنویسی را بدون تست ایمن انجام ندهید.",
        "php");

    add(1160,
        "PSR-4 Autoloading Standard",
        "این درس به موضوع «PSR-4 Autoloading Standard» در بخش استانداردها و کیفیت کد می‌پردازد. PHP-FIG و PSRها شامل PSR-1 و PSR-3 و PSR-4 و PSR-7 و PSR-11 و PSR-12 و PSR-15 و PSR-16، نام‌گذاری و قالب‌بندی و خوانایی و clean code و SOLID و DRY و KISS و separation of concerns و SRP و dependency inversion و DI و PHPDoc و PHPCS و PHP-CS-Fixer و Rector و PHPStan و Psalm و refactor و code review را یاد می‌گیرید.",
        ["PSR-4 Autoloading Standard: استاندارد و ابزار کیفیت تیم را مشخص و خودکار کنید.", "PSR-4 Autoloading Standard: کد را خوانا و کوچک نگه دارید، مسئولیت‌ها را جدا کنید و تحلیل ایستا را در CI اجرا نمایید.", "تمرین کاربردی: یک کلاس را طبق PSR-12 قالب‌بندی کنید، PHPDoc بنویسید و با PHPStan و PHPCS بررسی نمایید."],
        "<?php\n// PHP lesson 1160: PSR-4 Autoloading Standard\n$class = 'App\\\\Controllers\\\\HomeController';\n$relative = substr($class, strlen('App\\\\'));\n$file = 'src/' . str_replace('\\\\', '/', $relative) . '.php';\necho $file;",
        "خروجی نمونه:\nsrc/Controllers/HomeController.php\nنکته: نمونهٔ درس «PSR-4 Autoloading Standard» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "کیفیت کد را با ابزار خودکار و بازبینی انسانی ترکیب کنید و بازنویسی را بدون تست ایمن انجام ندهید.",
        "php");

    add(1161,
        "PSR-7 HTTP Message Interface",
        "این درس به موضوع «PSR-7 HTTP Message Interface» در بخش استانداردها و کیفیت کد می‌پردازد. PHP-FIG و PSRها شامل PSR-1 و PSR-3 و PSR-4 و PSR-7 و PSR-11 و PSR-12 و PSR-15 و PSR-16، نام‌گذاری و قالب‌بندی و خوانایی و clean code و SOLID و DRY و KISS و separation of concerns و SRP و dependency inversion و DI و PHPDoc و PHPCS و PHP-CS-Fixer و Rector و PHPStan و Psalm و refactor و code review را یاد می‌گیرید.",
        ["PSR-7 HTTP Message Interface: استاندارد و ابزار کیفیت تیم را مشخص و خودکار کنید.", "PSR-7 HTTP Message Interface: کد را خوانا و کوچک نگه دارید، مسئولیت‌ها را جدا کنید و تحلیل ایستا را در CI اجرا نمایید.", "تمرین کاربردی: یک کلاس را طبق PSR-12 قالب‌بندی کنید، PHPDoc بنویسید و با PHPStan و PHPCS بررسی نمایید."],
        "<?php\n// PHP lesson 1161: PSR-7 HTTP Message Interface\n$request = ['method' => 'GET', 'uri' => 'https://example.com'];\necho $request['method'] . ' ' . $request['uri'];",
        "خروجی نمونه:\nGET https://example.com\nنکته: نمونهٔ درس «PSR-7 HTTP Message Interface» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "کیفیت کد را با ابزار خودکار و بازبینی انسانی ترکیب کنید و بازنویسی را بدون تست ایمن انجام ندهید.",
        "php");

    add(1162,
        "PSR-11 Container Interface",
        "این درس به موضوع «PSR-11 Container Interface» در بخش استانداردها و کیفیت کد می‌پردازد. PHP-FIG و PSRها شامل PSR-1 و PSR-3 و PSR-4 و PSR-7 و PSR-11 و PSR-12 و PSR-15 و PSR-16، نام‌گذاری و قالب‌بندی و خوانایی و clean code و SOLID و DRY و KISS و separation of concerns و SRP و dependency inversion و DI و PHPDoc و PHPCS و PHP-CS-Fixer و Rector و PHPStan و Psalm و refactor و code review را یاد می‌گیرید.",
        ["PSR-11 Container Interface: استاندارد و ابزار کیفیت تیم را مشخص و خودکار کنید.", "PSR-11 Container Interface: کد را خوانا و کوچک نگه دارید، مسئولیت‌ها را جدا کنید و تحلیل ایستا را در CI اجرا نمایید.", "تمرین کاربردی: یک کلاس را طبق PSR-12 قالب‌بندی کنید، PHPDoc بنویسید و با PHPStan و PHPCS بررسی نمایید."],
        "<?php\n// PHP lesson 1162: PSR-11 Container Interface\n$container = ['logger' => fn() => 'Logger instance'];\necho ($container['logger'])();",
        "خروجی نمونه:\nLogger instance\nنکته: نمونهٔ درس «PSR-11 Container Interface» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "کیفیت کد را با ابزار خودکار و بازبینی انسانی ترکیب کنید و بازنویسی را بدون تست ایمن انجام ندهید.",
        "php");

    add(1163,
        "PSR-12 Coding Style",
        "این درس به موضوع «PSR-12 Coding Style» در بخش استانداردها و کیفیت کد می‌پردازد. PHP-FIG و PSRها شامل PSR-1 و PSR-3 و PSR-4 و PSR-7 و PSR-11 و PSR-12 و PSR-15 و PSR-16، نام‌گذاری و قالب‌بندی و خوانایی و clean code و SOLID و DRY و KISS و separation of concerns و SRP و dependency inversion و DI و PHPDoc و PHPCS و PHP-CS-Fixer و Rector و PHPStan و Psalm و refactor و code review را یاد می‌گیرید.",
        ["PSR-12 Coding Style: استاندارد و ابزار کیفیت تیم را مشخص و خودکار کنید.", "PSR-12 Coding Style: کد را خوانا و کوچک نگه دارید، مسئولیت‌ها را جدا کنید و تحلیل ایستا را در CI اجرا نمایید.", "تمرین کاربردی: یک کلاس را طبق PSR-12 قالب‌بندی کنید، PHPDoc بنویسید و با PHPStan و PHPCS بررسی نمایید."],
        "<?php\n// PHP lesson 1163: PSR-12 Coding Style\nfunction formatName(string $first, string $last): string\n{\n    return $first . ' ' . $last;\n}\necho formatName('Sara', 'Ahmadi');",
        "خروجی نمونه:\nSara Ahmadi\nنکته: نمونهٔ درس «PSR-12 Coding Style» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "کیفیت کد را با ابزار خودکار و بازبینی انسانی ترکیب کنید و بازنویسی را بدون تست ایمن انجام ندهید.",
        "php");

    add(1164,
        "PSR-15 HTTP Handlers",
        "این درس به موضوع «PSR-15 HTTP Handlers» در بخش استانداردها و کیفیت کد می‌پردازد. PHP-FIG و PSRها شامل PSR-1 و PSR-3 و PSR-4 و PSR-7 و PSR-11 و PSR-12 و PSR-15 و PSR-16، نام‌گذاری و قالب‌بندی و خوانایی و clean code و SOLID و DRY و KISS و separation of concerns و SRP و dependency inversion و DI و PHPDoc و PHPCS و PHP-CS-Fixer و Rector و PHPStan و Psalm و refactor و code review را یاد می‌گیرید.",
        ["PSR-15 HTTP Handlers: استاندارد و ابزار کیفیت تیم را مشخص و خودکار کنید.", "PSR-15 HTTP Handlers: کد را خوانا و کوچک نگه دارید، مسئولیت‌ها را جدا کنید و تحلیل ایستا را در CI اجرا نمایید.", "تمرین کاربردی: یک کلاس را طبق PSR-12 قالب‌بندی کنید، PHPDoc بنویسید و با PHPStan و PHPCS بررسی نمایید."],
        "<?php\n// PHP lesson 1164: PSR-15 HTTP Handlers\n$middleware = ['auth', 'csrf', 'logging'];\necho 'Handler stack: ' . implode(' -> ', $middleware);",
        "خروجی نمونه:\nHandler stack: auth -> csrf -> logging\nنکته: نمونهٔ درس «PSR-15 HTTP Handlers» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "کیفیت کد را با ابزار خودکار و بازبینی انسانی ترکیب کنید و بازنویسی را بدون تست ایمن انجام ندهید.",
        "php");

    add(1165,
        "PSR-16 Simple Cache",
        "این درس به موضوع «PSR-16 Simple Cache» در بخش استانداردها و کیفیت کد می‌پردازد. PHP-FIG و PSRها شامل PSR-1 و PSR-3 و PSR-4 و PSR-7 و PSR-11 و PSR-12 و PSR-15 و PSR-16، نام‌گذاری و قالب‌بندی و خوانایی و clean code و SOLID و DRY و KISS و separation of concerns و SRP و dependency inversion و DI و PHPDoc و PHPCS و PHP-CS-Fixer و Rector و PHPStan و Psalm و refactor و code review را یاد می‌گیرید.",
        ["PSR-16 Simple Cache: استاندارد و ابزار کیفیت تیم را مشخص و خودکار کنید.", "PSR-16 Simple Cache: کد را خوانا و کوچک نگه دارید، مسئولیت‌ها را جدا کنید و تحلیل ایستا را در CI اجرا نمایید.", "تمرین کاربردی: یک کلاس را طبق PSR-12 قالب‌بندی کنید، PHPDoc بنویسید و با PHPStan و PHPCS بررسی نمایید."],
        "<?php\n// PHP lesson 1165: PSR-16 Simple Cache\n$cache = ['key' => 'value'];\n$cache['key'] = 'cached';\necho $cache['key'];",
        "خروجی نمونه:\ncached\nنکته: نمونهٔ درس «PSR-16 Simple Cache» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "کیفیت کد را با ابزار خودکار و بازبینی انسانی ترکیب کنید و بازنویسی را بدون تست ایمن انجام ندهید.",
        "php");

    add(1166,
        "Naming Conventions",
        "این درس به موضوع «Naming Conventions» در بخش استانداردها و کیفیت کد می‌پردازد. PHP-FIG و PSRها شامل PSR-1 و PSR-3 و PSR-4 و PSR-7 و PSR-11 و PSR-12 و PSR-15 و PSR-16، نام‌گذاری و قالب‌بندی و خوانایی و clean code و SOLID و DRY و KISS و separation of concerns و SRP و dependency inversion و DI و PHPDoc و PHPCS و PHP-CS-Fixer و Rector و PHPStan و Psalm و refactor و code review را یاد می‌گیرید.",
        ["Naming Conventions: استاندارد و ابزار کیفیت تیم را مشخص و خودکار کنید.", "Naming Conventions: کد را خوانا و کوچک نگه دارید، مسئولیت‌ها را جدا کنید و تحلیل ایستا را در CI اجرا نمایید.", "تمرین کاربردی: یک کلاس را طبق PSR-12 قالب‌بندی کنید، PHPDoc بنویسید و با PHPStan و PHPCS بررسی نمایید."],
        "<?php\n// PHP lesson 1166: Naming Conventions\n$className = 'UserProfile';\n$methodName = 'getFullName';\n$variable = 'userName';\necho $className . ' / ' . $methodName . ' / ' . $variable;",
        "خروجی نمونه:\nUserProfile / getFullName / userName\nنکته: نمونهٔ درس «Naming Conventions» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "کیفیت کد را با ابزار خودکار و بازبینی انسانی ترکیب کنید و بازنویسی را بدون تست ایمن انجام ندهید.",
        "php");

    add(1167,
        "Code Formatting",
        "این درس به موضوع «Code Formatting» در بخش استانداردها و کیفیت کد می‌پردازد. PHP-FIG و PSRها شامل PSR-1 و PSR-3 و PSR-4 و PSR-7 و PSR-11 و PSR-12 و PSR-15 و PSR-16، نام‌گذاری و قالب‌بندی و خوانایی و clean code و SOLID و DRY و KISS و separation of concerns و SRP و dependency inversion و DI و PHPDoc و PHPCS و PHP-CS-Fixer و Rector و PHPStan و Psalm و refactor و code review را یاد می‌گیرید.",
        ["Code Formatting: استاندارد و ابزار کیفیت تیم را مشخص و خودکار کنید.", "Code Formatting: کد را خوانا و کوچک نگه دارید، مسئولیت‌ها را جدا کنید و تحلیل ایستا را در CI اجرا نمایید.", "تمرین کاربردی: یک کلاس را طبق PSR-12 قالب‌بندی کنید، PHPDoc بنویسید و با PHPStan و PHPCS بررسی نمایید."],
        "<?php\n// PHP lesson 1167: Code Formatting\n$formatted = ['indent' => 4, 'braceStyle' => 'next-line'];\necho 'Indentation: ' . $formatted['indent'] . ' spaces';",
        "خروجی نمونه:\nIndentation: 4 spaces\nنکته: نمونهٔ درس «Code Formatting» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "کیفیت کد را با ابزار خودکار و بازبینی انسانی ترکیب کنید و بازنویسی را بدون تست ایمن انجام ندهید.",
        "php");

    add(1168,
        "Code Readability",
        "این درس به موضوع «Code Readability» در بخش استانداردها و کیفیت کد می‌پردازد. PHP-FIG و PSRها شامل PSR-1 و PSR-3 و PSR-4 و PSR-7 و PSR-11 و PSR-12 و PSR-15 و PSR-16، نام‌گذاری و قالب‌بندی و خوانایی و clean code و SOLID و DRY و KISS و separation of concerns و SRP و dependency inversion و DI و PHPDoc و PHPCS و PHP-CS-Fixer و Rector و PHPStan و Psalm و refactor و code review را یاد می‌گیرید.",
        ["Code Readability: استاندارد و ابزار کیفیت تیم را مشخص و خودکار کنید.", "Code Readability: کد را خوانا و کوچک نگه دارید، مسئولیت‌ها را جدا کنید و تحلیل ایستا را در CI اجرا نمایید.", "تمرین کاربردی: یک کلاس را طبق PSR-12 قالب‌بندی کنید، PHPDoc بنویسید و با PHPStan و PHPCS بررسی نمایید."],
        "<?php\n// PHP lesson 1168: Code Readability\n$totalPrice = 100;\n$taxRate = 0.1;\necho 'Total with tax: ' . ($totalPrice + $totalPrice * $taxRate);",
        "خروجی نمونه:\nTotal with tax: 110\nنکته: نمونهٔ درس «Code Readability» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "کیفیت کد را با ابزار خودکار و بازبینی انسانی ترکیب کنید و بازنویسی را بدون تست ایمن انجام ندهید.",
        "php");

    add(1169,
        "Clean Code Principles",
        "این درس به موضوع «Clean Code Principles» در بخش استانداردها و کیفیت کد می‌پردازد. PHP-FIG و PSRها شامل PSR-1 و PSR-3 و PSR-4 و PSR-7 و PSR-11 و PSR-12 و PSR-15 و PSR-16، نام‌گذاری و قالب‌بندی و خوانایی و clean code و SOLID و DRY و KISS و separation of concerns و SRP و dependency inversion و DI و PHPDoc و PHPCS و PHP-CS-Fixer و Rector و PHPStan و Psalm و refactor و code review را یاد می‌گیرید.",
        ["Clean Code Principles: استاندارد و ابزار کیفیت تیم را مشخص و خودکار کنید.", "Clean Code Principles: کد را خوانا و کوچک نگه دارید، مسئولیت‌ها را جدا کنید و تحلیل ایستا را در CI اجرا نمایید.", "تمرین کاربردی: یک کلاس را طبق PSR-12 قالب‌بندی کنید، PHPDoc بنویسید و با PHPStan و PHPCS بررسی نمایید."],
        "<?php\n// PHP lesson 1169: Clean Code Principles\nfunction isEligible(int $age): bool\n{\n    return $age >= 18;\n}\necho isEligible(20) ? 'Eligible' : 'Not eligible';",
        "خروجی نمونه:\nEligible\nنکته: نمونهٔ درس «Clean Code Principles» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "کیفیت کد را با ابزار خودکار و بازبینی انسانی ترکیب کنید و بازنویسی را بدون تست ایمن انجام ندهید.",
        "php");

    add(1170,
        "SOLID Principles",
        "این درس به موضوع «SOLID Principles» در بخش استانداردها و کیفیت کد می‌پردازد. PHP-FIG و PSRها شامل PSR-1 و PSR-3 و PSR-4 و PSR-7 و PSR-11 و PSR-12 و PSR-15 و PSR-16، نام‌گذاری و قالب‌بندی و خوانایی و clean code و SOLID و DRY و KISS و separation of concerns و SRP و dependency inversion و DI و PHPDoc و PHPCS و PHP-CS-Fixer و Rector و PHPStan و Psalm و refactor و code review را یاد می‌گیرید.",
        ["SOLID Principles: استاندارد و ابزار کیفیت تیم را مشخص و خودکار کنید.", "SOLID Principles: کد را خوانا و کوچک نگه دارید، مسئولیت‌ها را جدا کنید و تحلیل ایستا را در CI اجرا نمایید.", "تمرین کاربردی: یک کلاس را طبق PSR-12 قالب‌بندی کنید، PHPDoc بنویسید و با PHPStan و PHPCS بررسی نمایید."],
        "<?php\n// PHP lesson 1170: SOLID Principles\n$principles = ['Single responsibility', 'Open/closed', 'Liskov substitution', 'Interface segregation', 'Dependency inversion'];\necho count($principles) . ' SOLID principles';",
        "خروجی نمونه:\n5 SOLID principles\nنکته: نمونهٔ درس «SOLID Principles» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "کیفیت کد را با ابزار خودکار و بازبینی انسانی ترکیب کنید و بازنویسی را بدون تست ایمن انجام ندهید.",
        "php");

    add(1171,
        "DRY Principle",
        "این درس به موضوع «DRY Principle» در بخش استانداردها و کیفیت کد می‌پردازد. PHP-FIG و PSRها شامل PSR-1 و PSR-3 و PSR-4 و PSR-7 و PSR-11 و PSR-12 و PSR-15 و PSR-16، نام‌گذاری و قالب‌بندی و خوانایی و clean code و SOLID و DRY و KISS و separation of concerns و SRP و dependency inversion و DI و PHPDoc و PHPCS و PHP-CS-Fixer و Rector و PHPStan و Psalm و refactor و code review را یاد می‌گیرید.",
        ["DRY Principle: استاندارد و ابزار کیفیت تیم را مشخص و خودکار کنید.", "DRY Principle: کد را خوانا و کوچک نگه دارید، مسئولیت‌ها را جدا کنید و تحلیل ایستا را در CI اجرا نمایید.", "تمرین کاربردی: یک کلاس را طبق PSR-12 قالب‌بندی کنید، PHPDoc بنویسید و با PHPStan و PHPCS بررسی نمایید."],
        "<?php\n// PHP lesson 1171: DRY Principle\nfunction calculateTax(float $price): float { return $price * 0.1; }\necho calculateTax(100) . ' / ' . calculateTax(200);",
        "خروجی نمونه:\n10 / 20\nنکته: نمونهٔ درس «DRY Principle» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "کیفیت کد را با ابزار خودکار و بازبینی انسانی ترکیب کنید و بازنویسی را بدون تست ایمن انجام ندهید.",
        "php");

    add(1172,
        "KISS Principle",
        "این درس به موضوع «KISS Principle» در بخش استانداردها و کیفیت کد می‌پردازد. PHP-FIG و PSRها شامل PSR-1 و PSR-3 و PSR-4 و PSR-7 و PSR-11 و PSR-12 و PSR-15 و PSR-16، نام‌گذاری و قالب‌بندی و خوانایی و clean code و SOLID و DRY و KISS و separation of concerns و SRP و dependency inversion و DI و PHPDoc و PHPCS و PHP-CS-Fixer و Rector و PHPStan و Psalm و refactor و code review را یاد می‌گیرید.",
        ["KISS Principle: استاندارد و ابزار کیفیت تیم را مشخص و خودکار کنید.", "KISS Principle: کد را خوانا و کوچک نگه دارید، مسئولیت‌ها را جدا کنید و تحلیل ایستا را در CI اجرا نمایید.", "تمرین کاربردی: یک کلاس را طبق PSR-12 قالب‌بندی کنید، PHPDoc بنویسید و با PHPStan و PHPCS بررسی نمایید."],
        "<?php\n// PHP lesson 1172: KISS Principle\necho array_sum([1, 2, 3]) > 0 ? 'Simple solution works' : 'No';",
        "خروجی نمونه:\nSimple solution works\nنکته: نمونهٔ درس «KISS Principle» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "کیفیت کد را با ابزار خودکار و بازبینی انسانی ترکیب کنید و بازنویسی را بدون تست ایمن انجام ندهید.",
        "php");

    add(1173,
        "Separation of Concerns",
        "این درس به موضوع «Separation of Concerns» در بخش استانداردها و کیفیت کد می‌پردازد. PHP-FIG و PSRها شامل PSR-1 و PSR-3 و PSR-4 و PSR-7 و PSR-11 و PSR-12 و PSR-15 و PSR-16، نام‌گذاری و قالب‌بندی و خوانایی و clean code و SOLID و DRY و KISS و separation of concerns و SRP و dependency inversion و DI و PHPDoc و PHPCS و PHP-CS-Fixer و Rector و PHPStan و Psalm و refactor و code review را یاد می‌گیرید.",
        ["Separation of Concerns: استاندارد و ابزار کیفیت تیم را مشخص و خودکار کنید.", "Separation of Concerns: کد را خوانا و کوچک نگه دارید، مسئولیت‌ها را جدا کنید و تحلیل ایستا را در CI اجرا نمایید.", "تمرین کاربردی: یک کلاس را طبق PSR-12 قالب‌بندی کنید، PHPDoc بنویسید و با PHPStan و PHPCS بررسی نمایید."],
        "<?php\n// PHP lesson 1173: Separation of Concerns\n$model = ['name' => 'Sara'];\n$view = fn($data) => 'Hello ' . $data['name'];\necho $view($model);",
        "خروجی نمونه:\nHello Sara\nنکته: نمونهٔ درس «Separation of Concerns» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "کیفیت کد را با ابزار خودکار و بازبینی انسانی ترکیب کنید و بازنویسی را بدون تست ایمن انجام ندهید.",
        "php");

    add(1174,
        "Single Responsibility Principle",
        "این درس به موضوع «Single Responsibility Principle» در بخش استانداردها و کیفیت کد می‌پردازد. PHP-FIG و PSRها شامل PSR-1 و PSR-3 و PSR-4 و PSR-7 و PSR-11 و PSR-12 و PSR-15 و PSR-16، نام‌گذاری و قالب‌بندی و خوانایی و clean code و SOLID و DRY و KISS و separation of concerns و SRP و dependency inversion و DI و PHPDoc و PHPCS و PHP-CS-Fixer و Rector و PHPStan و Psalm و refactor و code review را یاد می‌گیرید.",
        ["Single Responsibility Principle: استاندارد و ابزار کیفیت تیم را مشخص و خودکار کنید.", "Single Responsibility Principle: کد را خوانا و کوچک نگه دارید، مسئولیت‌ها را جدا کنید و تحلیل ایستا را در CI اجرا نمایید.", "تمرین کاربردی: یک کلاس را طبق PSR-12 قالب‌بندی کنید، PHPDoc بنویسید و با PHPStan و PHPCS بررسی نمایید."],
        "<?php\n// PHP lesson 1174: Single Responsibility Principle\nclass UserRepository { public function find(int $id): array { return ['id' => $id]; } }\nclass UserMailer { public function send(array $user): string { return 'sent to ' . $user['id']; } }\necho (new UserMailer())->send((new UserRepository())->find(1));",
        "خروجی نمونه:\nsent to 1\nنکته: نمونهٔ درس «Single Responsibility Principle» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "کیفیت کد را با ابزار خودکار و بازبینی انسانی ترکیب کنید و بازنویسی را بدون تست ایمن انجام ندهید.",
        "php");

    add(1175,
        "Dependency Inversion",
        "این درس به موضوع «Dependency Inversion» در بخش استانداردها و کیفیت کد می‌پردازد. PHP-FIG و PSRها شامل PSR-1 و PSR-3 و PSR-4 و PSR-7 و PSR-11 و PSR-12 و PSR-15 و PSR-16، نام‌گذاری و قالب‌بندی و خوانایی و clean code و SOLID و DRY و KISS و separation of concerns و SRP و dependency inversion و DI و PHPDoc و PHPCS و PHP-CS-Fixer و Rector و PHPStan و Psalm و refactor و code review را یاد می‌گیرید.",
        ["Dependency Inversion: استاندارد و ابزار کیفیت تیم را مشخص و خودکار کنید.", "Dependency Inversion: کد را خوانا و کوچک نگه دارید، مسئولیت‌ها را جدا کنید و تحلیل ایستا را در CI اجرا نمایید.", "تمرین کاربردی: یک کلاس را طبق PSR-12 قالب‌بندی کنید، PHPDoc بنویسید و با PHPStan و PHPCS بررسی نمایید."],
        "<?php\n// PHP lesson 1175: Dependency Inversion\ninterface Notifier { public function send(string $message): string; }\nclass EmailNotifier implements Notifier { public function send(string $message): string { return 'email: ' . $message; } }\n$notifier = new EmailNotifier();\necho $notifier->send('Hello');",
        "خروجی نمونه:\nemail: Hello\nنکته: نمونهٔ درس «Dependency Inversion» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "کیفیت کد را با ابزار خودکار و بازبینی انسانی ترکیب کنید و بازنویسی را بدون تست ایمن انجام ندهید.",
        "php");

    add(1176,
        "Dependency Injection",
        "این درس به موضوع «Dependency Injection» در بخش استانداردها و کیفیت کد می‌پردازد. PHP-FIG و PSRها شامل PSR-1 و PSR-3 و PSR-4 و PSR-7 و PSR-11 و PSR-12 و PSR-15 و PSR-16، نام‌گذاری و قالب‌بندی و خوانایی و clean code و SOLID و DRY و KISS و separation of concerns و SRP و dependency inversion و DI و PHPDoc و PHPCS و PHP-CS-Fixer و Rector و PHPStan و Psalm و refactor و code review را یاد می‌گیرید.",
        ["Dependency Injection: استاندارد و ابزار کیفیت تیم را مشخص و خودکار کنید.", "Dependency Injection: کد را خوانا و کوچک نگه دارید، مسئولیت‌ها را جدا کنید و تحلیل ایستا را در CI اجرا نمایید.", "تمرین کاربردی: یک کلاس را طبق PSR-12 قالب‌بندی کنید، PHPDoc بنویسید و با PHPStan و PHPCS بررسی نمایید."],
        "<?php\n// PHP lesson 1176: Dependency Injection\ninterface Logger { public function log(string $message): void; }\nclass Service {\n    public function __construct(private Logger $logger) {}\n    public function run(): void { $this->logger->log('started'); }\n}\n$logger = new class implements Logger { public function log(string $message): void { echo $message; } };\n(new Service($logger))->run();",
        "خروجی نمونه:\nstarted\nنکته: نمونهٔ درس «Dependency Injection» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "کیفیت کد را با ابزار خودکار و بازبینی انسانی ترکیب کنید و بازنویسی را بدون تست ایمن انجام ندهید.",
        "php");

    add(1177,
        "PHPDoc",
        "این درس به موضوع «PHPDoc» در بخش استانداردها و کیفیت کد می‌پردازد. PHP-FIG و PSRها شامل PSR-1 و PSR-3 و PSR-4 و PSR-7 و PSR-11 و PSR-12 و PSR-15 و PSR-16، نام‌گذاری و قالب‌بندی و خوانایی و clean code و SOLID و DRY و KISS و separation of concerns و SRP و dependency inversion و DI و PHPDoc و PHPCS و PHP-CS-Fixer و Rector و PHPStan و Psalm و refactor و code review را یاد می‌گیرید.",
        ["PHPDoc: استاندارد و ابزار کیفیت تیم را مشخص و خودکار کنید.", "PHPDoc: کد را خوانا و کوچک نگه دارید، مسئولیت‌ها را جدا کنید و تحلیل ایستا را در CI اجرا نمایید.", "تمرین کاربردی: یک کلاس را طبق PSR-12 قالب‌بندی کنید، PHPDoc بنویسید و با PHPStan و PHPCS بررسی نمایید."],
        "<?php\n// PHP lesson 1177: PHPDoc\n/**\n * Adds two numbers.\n * @param int $a\n * @param int $b\n * @return int\n */\nfunction add(int $a, int $b): int { return $a + $b; }\necho add(2, 3);",
        "خروجی نمونه:\n5\nنکته: نمونهٔ درس «PHPDoc» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "کیفیت کد را با ابزار خودکار و بازبینی انسانی ترکیب کنید و بازنویسی را بدون تست ایمن انجام ندهید.",
        "php");

    add(1178,
        "PHP CodeSniffer",
        "این درس به موضوع «PHP CodeSniffer» در بخش استانداردها و کیفیت کد می‌پردازد. PHP-FIG و PSRها شامل PSR-1 و PSR-3 و PSR-4 و PSR-7 و PSR-11 و PSR-12 و PSR-15 و PSR-16، نام‌گذاری و قالب‌بندی و خوانایی و clean code و SOLID و DRY و KISS و separation of concerns و SRP و dependency inversion و DI و PHPDoc و PHPCS و PHP-CS-Fixer و Rector و PHPStan و Psalm و refactor و code review را یاد می‌گیرید.",
        ["PHP CodeSniffer: استاندارد و ابزار کیفیت تیم را مشخص و خودکار کنید.", "PHP CodeSniffer: کد را خوانا و کوچک نگه دارید، مسئولیت‌ها را جدا کنید و تحلیل ایستا را در CI اجرا نمایید.", "تمرین کاربردی: یک کلاس را طبق PSR-12 قالب‌بندی کنید، PHPDoc بنویسید و با PHPStan و PHPCS بررسی نمایید."],
        "phpcs --standard=PSR12 src/\n# PHP lesson 1178: PHP CodeSniffer",
        "خروجی نمونه:\nکدها بر اساس PSR-12 بررسی و خطاهای سبک گزارش می‌شوند.\nنکته: نمونهٔ درس «PHP CodeSniffer» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "کیفیت کد را با ابزار خودکار و بازبینی انسانی ترکیب کنید و بازنویسی را بدون تست ایمن انجام ندهید.",
        "bash");

    add(1179,
        "PHP CS Fixer",
        "این درس به موضوع «PHP CS Fixer» در بخش استانداردها و کیفیت کد می‌پردازد. PHP-FIG و PSRها شامل PSR-1 و PSR-3 و PSR-4 و PSR-7 و PSR-11 و PSR-12 و PSR-15 و PSR-16، نام‌گذاری و قالب‌بندی و خوانایی و clean code و SOLID و DRY و KISS و separation of concerns و SRP و dependency inversion و DI و PHPDoc و PHPCS و PHP-CS-Fixer و Rector و PHPStan و Psalm و refactor و code review را یاد می‌گیرید.",
        ["PHP CS Fixer: استاندارد و ابزار کیفیت تیم را مشخص و خودکار کنید.", "PHP CS Fixer: کد را خوانا و کوچک نگه دارید، مسئولیت‌ها را جدا کنید و تحلیل ایستا را در CI اجرا نمایید.", "تمرین کاربردی: یک کلاس را طبق PSR-12 قالب‌بندی کنید، PHPDoc بنویسید و با PHPStan و PHPCS بررسی نمایید."],
        "php-cs-fixer fix src/\n# PHP lesson 1179: PHP CS Fixer",
        "خروجی نمونه:\nسبک کدهای پوشه src به‌طور خودکار اصلاح می‌شود.\nنکته: نمونهٔ درس «PHP CS Fixer» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "کیفیت کد را با ابزار خودکار و بازبینی انسانی ترکیب کنید و بازنویسی را بدون تست ایمن انجام ندهید.",
        "bash");

    add(1180,
        "Rector",
        "این درس به موضوع «Rector» در بخش استانداردها و کیفیت کد می‌پردازد. PHP-FIG و PSRها شامل PSR-1 و PSR-3 و PSR-4 و PSR-7 و PSR-11 و PSR-12 و PSR-15 و PSR-16، نام‌گذاری و قالب‌بندی و خوانایی و clean code و SOLID و DRY و KISS و separation of concerns و SRP و dependency inversion و DI و PHPDoc و PHPCS و PHP-CS-Fixer و Rector و PHPStan و Psalm و refactor و code review را یاد می‌گیرید.",
        ["Rector: استاندارد و ابزار کیفیت تیم را مشخص و خودکار کنید.", "Rector: کد را خوانا و کوچک نگه دارید، مسئولیت‌ها را جدا کنید و تحلیل ایستا را در CI اجرا نمایید.", "تمرین کاربردی: یک کلاس را طبق PSR-12 قالب‌بندی کنید، PHPDoc بنویسید و با PHPStan و PHPCS بررسی نمایید."],
        "vendor/bin/rector process src/\n# PHP lesson 1180: Rector",
        "خروجی نمونه:\nRector بازنویسی‌های خودکار کد را اجرا می‌کند.\nنکته: نمونهٔ درس «Rector» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "کیفیت کد را با ابزار خودکار و بازبینی انسانی ترکیب کنید و بازنویسی را بدون تست ایمن انجام ندهید.",
        "bash");

    add(1181,
        "Static Code Analysis",
        "این درس به موضوع «Static Code Analysis» در بخش استانداردها و کیفیت کد می‌پردازد. PHP-FIG و PSRها شامل PSR-1 و PSR-3 و PSR-4 و PSR-7 و PSR-11 و PSR-12 و PSR-15 و PSR-16، نام‌گذاری و قالب‌بندی و خوانایی و clean code و SOLID و DRY و KISS و separation of concerns و SRP و dependency inversion و DI و PHPDoc و PHPCS و PHP-CS-Fixer و Rector و PHPStan و Psalm و refactor و code review را یاد می‌گیرید.",
        ["Static Code Analysis: استاندارد و ابزار کیفیت تیم را مشخص و خودکار کنید.", "Static Code Analysis: کد را خوانا و کوچک نگه دارید، مسئولیت‌ها را جدا کنید و تحلیل ایستا را در CI اجرا نمایید.", "تمرین کاربردی: یک کلاس را طبق PSR-12 قالب‌بندی کنید، PHPDoc بنویسید و با PHPStan و PHPCS بررسی نمایید."],
        "vendor/bin/phpstan analyse src --level=8\n# PHP lesson 1181: Static Code Analysis",
        "خروجی نمونه:\nتحلیل ایستا خطاهای نوعی را گزارش می‌کند.\nنکته: نمونهٔ درس «Static Code Analysis» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "کیفیت کد را با ابزار خودکار و بازبینی انسانی ترکیب کنید و بازنویسی را بدون تست ایمن انجام ندهید.",
        "bash");

    add(1182,
        "PHPStan",
        "این درس به موضوع «PHPStan» در بخش استانداردها و کیفیت کد می‌پردازد. PHP-FIG و PSRها شامل PSR-1 و PSR-3 و PSR-4 و PSR-7 و PSR-11 و PSR-12 و PSR-15 و PSR-16، نام‌گذاری و قالب‌بندی و خوانایی و clean code و SOLID و DRY و KISS و separation of concerns و SRP و dependency inversion و DI و PHPDoc و PHPCS و PHP-CS-Fixer و Rector و PHPStan و Psalm و refactor و code review را یاد می‌گیرید.",
        ["PHPStan: استاندارد و ابزار کیفیت تیم را مشخص و خودکار کنید.", "PHPStan: کد را خوانا و کوچک نگه دارید، مسئولیت‌ها را جدا کنید و تحلیل ایستا را در CI اجرا نمایید.", "تمرین کاربردی: یک کلاس را طبق PSR-12 قالب‌بندی کنید، PHPDoc بنویسید و با PHPStan و PHPCS بررسی نمایید."],
        "phpstan analyse src --level=7\n# PHP lesson 1182: PHPStan",
        "خروجی نمونه:\nPHPStan کد را تا سطح 7 تحلیل می‌کند.\nنکته: نمونهٔ درس «PHPStan» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "کیفیت کد را با ابزار خودکار و بازبینی انسانی ترکیب کنید و بازنویسی را بدون تست ایمن انجام ندهید.",
        "bash");

    add(1183,
        "Psalm",
        "این درس به موضوع «Psalm» در بخش استانداردها و کیفیت کد می‌پردازد. PHP-FIG و PSRها شامل PSR-1 و PSR-3 و PSR-4 و PSR-7 و PSR-11 و PSR-12 و PSR-15 و PSR-16، نام‌گذاری و قالب‌بندی و خوانایی و clean code و SOLID و DRY و KISS و separation of concerns و SRP و dependency inversion و DI و PHPDoc و PHPCS و PHP-CS-Fixer و Rector و PHPStan و Psalm و refactor و code review را یاد می‌گیرید.",
        ["Psalm: استاندارد و ابزار کیفیت تیم را مشخص و خودکار کنید.", "Psalm: کد را خوانا و کوچک نگه دارید، مسئولیت‌ها را جدا کنید و تحلیل ایستا را در CI اجرا نمایید.", "تمرین کاربردی: یک کلاس را طبق PSR-12 قالب‌بندی کنید، PHPDoc بنویسید و با PHPStan و PHPCS بررسی نمایید."],
        "psalm --show-info=true\n# PHP lesson 1183: Psalm",
        "خروجی نمونه:\nPsalm خطاها و اطلاعات تحلیل ایستا را نمایش می‌دهد.\nنکته: نمونهٔ درس «Psalm» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "کیفیت کد را با ابزار خودکار و بازبینی انسانی ترکیب کنید و بازنویسی را بدون تست ایمن انجام ندهید.",
        "bash");

    add(1184,
        "Refactoring",
        "این درس به موضوع «Refactoring» در بخش استانداردها و کیفیت کد می‌پردازد. PHP-FIG و PSRها شامل PSR-1 و PSR-3 و PSR-4 و PSR-7 و PSR-11 و PSR-12 و PSR-15 و PSR-16، نام‌گذاری و قالب‌بندی و خوانایی و clean code و SOLID و DRY و KISS و separation of concerns و SRP و dependency inversion و DI و PHPDoc و PHPCS و PHP-CS-Fixer و Rector و PHPStan و Psalm و refactor و code review را یاد می‌گیرید.",
        ["Refactoring: استاندارد و ابزار کیفیت تیم را مشخص و خودکار کنید.", "Refactoring: کد را خوانا و کوچک نگه دارید، مسئولیت‌ها را جدا کنید و تحلیل ایستا را در CI اجرا نمایید.", "تمرین کاربردی: یک کلاس را طبق PSR-12 قالب‌بندی کنید، PHPDoc بنویسید و با PHPStan و PHPCS بررسی نمایید."],
        "<?php\n// PHP lesson 1184: Refactoring\nfunction calculateTotal(array $prices): float {\n    return array_sum($prices);\n}\necho calculateTotal([10, 20, 30]);",
        "خروجی نمونه:\n60\nنکته: نمونهٔ درس «Refactoring» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "کیفیت کد را با ابزار خودکار و بازبینی انسانی ترکیب کنید و بازنویسی را بدون تست ایمن انجام ندهید.",
        "php");

    add(1185,
        "Code Review",
        "این درس به موضوع «Code Review» در بخش استانداردها و کیفیت کد می‌پردازد. PHP-FIG و PSRها شامل PSR-1 و PSR-3 و PSR-4 و PSR-7 و PSR-11 و PSR-12 و PSR-15 و PSR-16، نام‌گذاری و قالب‌بندی و خوانایی و clean code و SOLID و DRY و KISS و separation of concerns و SRP و dependency inversion و DI و PHPDoc و PHPCS و PHP-CS-Fixer و Rector و PHPStan و Psalm و refactor و code review را یاد می‌گیرید.",
        ["Code Review: استاندارد و ابزار کیفیت تیم را مشخص و خودکار کنید.", "Code Review: کد را خوانا و کوچک نگه دارید، مسئولیت‌ها را جدا کنید و تحلیل ایستا را در CI اجرا نمایید.", "تمرین کاربردی: یک کلاس را طبق PSR-12 قالب‌بندی کنید، PHPDoc بنویسید و با PHPStan و PHPCS بررسی نمایید."],
        "<?php\n// PHP lesson 1185: Code Review\n$checklist = ['Readability', 'Tests', 'Security', 'Performance'];\necho implode(', ', $checklist);",
        "خروجی نمونه:\nReadability, Tests, Security, Performance\nنکته: نمونهٔ درس «Code Review» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "کیفیت کد را با ابزار خودکار و بازبینی انسانی ترکیب کنید و بازنویسی را بدون تست ایمن انجام ندهید.",
        "php");

})();
