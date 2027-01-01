(function () {
    const add = phpGroup("23. PHP Namespaces and Autoloading");

    add(526,
        "Introduction to Namespaces",
        "این درس به موضوع «Introduction to Namespaces» در بخش Namespace و Autoloading می‌پردازد. namespace، نام‌گذاری و زیرnamespace، namespace سراسری، نام کاملاً واجد شرایط، alias و use، import کلاس و تابع و ثابت، grouped import، Resolution، سازمان‌دهی کلاس‌ها، autoload با spl_autoload_register، PSR-4، Composer و classmap را یاد می‌گیرید.",
        ["Introduction to Namespaces: ساختار namespace را با ساختار پوشه‌ها و نام پروژه هماهنگ کنید.", "Introduction to Namespaces: نام‌های واجد شرایط کامل و importها را مدیریت کنید و autoloader را فقط یک‌بار ثبت نمایید.", "تمرین کاربردی: دو کلاس هم‌نام در namespaceهای مختلف بسازید و با use alias از آن‌ها استفاده کنید."],
        "<?php\n// PHP lesson 526: Introduction to Namespaces\nnamespace App;\nclass Demo { public function hello(): string { return 'namespace demo'; } }\necho (new Demo())->hello();",
        "خروجی نمونه:\nnamespace demo\nنکته: نمونهٔ درس «Introduction to Namespaces» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای پروژه‌های واقعی از PSR-4 و Composer استفاده کنید و نام‌گذاری namespace را با نام vendored package هماهنگ نمایید.",
        "php");

    add(527,
        "Namespace Declaration",
        "این درس به موضوع «Namespace Declaration» در بخش Namespace و Autoloading می‌پردازد. namespace، نام‌گذاری و زیرnamespace، namespace سراسری، نام کاملاً واجد شرایط، alias و use، import کلاس و تابع و ثابت، grouped import، Resolution، سازمان‌دهی کلاس‌ها، autoload با spl_autoload_register، PSR-4، Composer و classmap را یاد می‌گیرید.",
        ["Namespace Declaration: ساختار namespace را با ساختار پوشه‌ها و نام پروژه هماهنگ کنید.", "Namespace Declaration: نام‌های واجد شرایط کامل و importها را مدیریت کنید و autoloader را فقط یک‌بار ثبت نمایید.", "تمرین کاربردی: دو کلاس هم‌نام در namespaceهای مختلف بسازید و با use alias از آن‌ها استفاده کنید."],
        "<?php\n// PHP lesson 527: Namespace Declaration\nnamespace App;\nfunction hello(): string { return 'Hello from App'; }\necho hello();",
        "خروجی نمونه:\nHello from App\nنکته: نمونهٔ درس «Namespace Declaration» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای پروژه‌های واقعی از PSR-4 و Composer استفاده کنید و نام‌گذاری namespace را با نام vendored package هماهنگ نمایید.",
        "php");

    add(528,
        "Namespace Naming",
        "این درس به موضوع «Namespace Naming» در بخش Namespace و Autoloading می‌پردازد. namespace، نام‌گذاری و زیرnamespace، namespace سراسری، نام کاملاً واجد شرایط، alias و use، import کلاس و تابع و ثابت، grouped import، Resolution، سازمان‌دهی کلاس‌ها، autoload با spl_autoload_register، PSR-4، Composer و classmap را یاد می‌گیرید.",
        ["Namespace Naming: ساختار namespace را با ساختار پوشه‌ها و نام پروژه هماهنگ کنید.", "Namespace Naming: نام‌های واجد شرایط کامل و importها را مدیریت کنید و autoloader را فقط یک‌بار ثبت نمایید.", "تمرین کاربردی: دو کلاس هم‌نام در namespaceهای مختلف بسازید و با use alias از آن‌ها استفاده کنید."],
        "<?php\n// PHP lesson 528: Namespace Naming\nnamespace App\\Services;\nclass Mailer { public function name(): string { return 'Mailer'; } }\necho (new Mailer())->name();",
        "خروجی نمونه:\nMailer\nنکته: نمونهٔ درس «Namespace Naming» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای پروژه‌های واقعی از PSR-4 و Composer استفاده کنید و نام‌گذاری namespace را با نام vendored package هماهنگ نمایید.",
        "php");

    add(529,
        "Sub-Namespace",
        "این درس به موضوع «Sub-Namespace» در بخش Namespace و Autoloading می‌پردازد. namespace، نام‌گذاری و زیرnamespace، namespace سراسری، نام کاملاً واجد شرایط، alias و use، import کلاس و تابع و ثابت، grouped import، Resolution، سازمان‌دهی کلاس‌ها، autoload با spl_autoload_register، PSR-4، Composer و classmap را یاد می‌گیرید.",
        ["Sub-Namespace: ساختار namespace را با ساختار پوشه‌ها و نام پروژه هماهنگ کنید.", "Sub-Namespace: نام‌های واجد شرایط کامل و importها را مدیریت کنید و autoloader را فقط یک‌بار ثبت نمایید.", "تمرین کاربردی: دو کلاس هم‌نام در namespaceهای مختلف بسازید و با use alias از آن‌ها استفاده کنید."],
        "<?php\n// PHP lesson 529: Sub-Namespace\nnamespace App\\Http\\Controllers;\nclass HomeController { public function index(): string { return 'home'; } }\necho (new HomeController())->index();",
        "خروجی نمونه:\nhome\nنکته: نمونهٔ درس «Sub-Namespace» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای پروژه‌های واقعی از PSR-4 و Composer استفاده کنید و نام‌گذاری namespace را با نام vendored package هماهنگ نمایید.",
        "php");

    add(530,
        "Global Namespace",
        "این درس به موضوع «Global Namespace» در بخش Namespace و Autoloading می‌پردازد. namespace، نام‌گذاری و زیرnamespace، namespace سراسری، نام کاملاً واجد شرایط، alias و use، import کلاس و تابع و ثابت، grouped import، Resolution، سازمان‌دهی کلاس‌ها، autoload با spl_autoload_register، PSR-4، Composer و classmap را یاد می‌گیرید.",
        ["Global Namespace: ساختار namespace را با ساختار پوشه‌ها و نام پروژه هماهنگ کنید.", "Global Namespace: نام‌های واجد شرایط کامل و importها را مدیریت کنید و autoloader را فقط یک‌بار ثبت نمایید.", "تمرین کاربردی: دو کلاس هم‌نام در namespaceهای مختلف بسازید و با use alias از آن‌ها استفاده کنید."],
        "<?php\n// PHP lesson 530: Global Namespace\nnamespace App;\necho \\strlen('PHP');",
        "خروجی نمونه:\n3\nنکته: نمونهٔ درس «Global Namespace» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای پروژه‌های واقعی از PSR-4 و Composer استفاده کنید و نام‌گذاری namespace را با نام vendored package هماهنگ نمایید.",
        "php");

    add(531,
        "Fully Qualified Names",
        "این درس به موضوع «Fully Qualified Names» در بخش Namespace و Autoloading می‌پردازد. namespace، نام‌گذاری و زیرnamespace، namespace سراسری، نام کاملاً واجد شرایط، alias و use، import کلاس و تابع و ثابت، grouped import، Resolution، سازمان‌دهی کلاس‌ها، autoload با spl_autoload_register، PSR-4، Composer و classmap را یاد می‌گیرید.",
        ["Fully Qualified Names: ساختار namespace را با ساختار پوشه‌ها و نام پروژه هماهنگ کنید.", "Fully Qualified Names: نام‌های واجد شرایط کامل و importها را مدیریت کنید و autoloader را فقط یک‌بار ثبت نمایید.", "تمرین کاربردی: دو کلاس هم‌نام در namespaceهای مختلف بسازید و با use alias از آن‌ها استفاده کنید."],
        "<?php\n// PHP lesson 531: Fully Qualified Names\nnamespace App;\nclass User { public function name(): string { return 'Sara'; } }\necho (new \\App\\User())->name();",
        "خروجی نمونه:\nSara\nنکته: نمونهٔ درس «Fully Qualified Names» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای پروژه‌های واقعی از PSR-4 و Composer استفاده کنید و نام‌گذاری namespace را با نام vendored package هماهنگ نمایید.",
        "php");

    add(532,
        "Namespace Aliases",
        "این درس به موضوع «Namespace Aliases» در بخش Namespace و Autoloading می‌پردازد. namespace، نام‌گذاری و زیرnamespace، namespace سراسری، نام کاملاً واجد شرایط، alias و use، import کلاس و تابع و ثابت، grouped import، Resolution، سازمان‌دهی کلاس‌ها، autoload با spl_autoload_register، PSR-4، Composer و classmap را یاد می‌گیرید.",
        ["Namespace Aliases: ساختار namespace را با ساختار پوشه‌ها و نام پروژه هماهنگ کنید.", "Namespace Aliases: نام‌های واجد شرایط کامل و importها را مدیریت کنید و autoloader را فقط یک‌بار ثبت نمایید.", "تمرین کاربردی: دو کلاس هم‌نام در namespaceهای مختلف بسازید و با use alias از آن‌ها استفاده کنید."],
        "<?php\n// PHP lesson 532: Namespace Aliases\nnamespace App\\Models { class User { public function name(): string { return 'Sara'; } } }\nnamespace { use App\\Models\\User as UserModel; echo (new UserModel())->name(); }",
        "خروجی نمونه:\nSara\nنکته: نمونهٔ درس «Namespace Aliases» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای پروژه‌های واقعی از PSR-4 و Composer استفاده کنید و نام‌گذاری namespace را با نام vendored package هماهنگ نمایید.",
        "php");

    add(533,
        "use Keyword",
        "این درس به موضوع «use Keyword» در بخش Namespace و Autoloading می‌پردازد. namespace، نام‌گذاری و زیرnamespace، namespace سراسری، نام کاملاً واجد شرایط، alias و use، import کلاس و تابع و ثابت، grouped import، Resolution، سازمان‌دهی کلاس‌ها، autoload با spl_autoload_register، PSR-4، Composer و classmap را یاد می‌گیرید.",
        ["use Keyword: ساختار namespace را با ساختار پوشه‌ها و نام پروژه هماهنگ کنید.", "use Keyword: نام‌های واجد شرایط کامل و importها را مدیریت کنید و autoloader را فقط یک‌بار ثبت نمایید.", "تمرین کاربردی: دو کلاس هم‌نام در namespaceهای مختلف بسازید و با use alias از آن‌ها استفاده کنید."],
        "<?php\n// PHP lesson 533: use Keyword\nnamespace App\\Models { class Product { public function name(): string { return 'Book'; } } }\nnamespace { use App\\Models\\Product; echo (new Product())->name(); }",
        "خروجی نمونه:\nBook\nنکته: نمونهٔ درس «use Keyword» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای پروژه‌های واقعی از PSR-4 و Composer استفاده کنید و نام‌گذاری namespace را با نام vendored package هماهنگ نمایید.",
        "php");

    add(534,
        "Importing Classes",
        "این درس به موضوع «Importing Classes» در بخش Namespace و Autoloading می‌پردازد. namespace، نام‌گذاری و زیرnamespace، namespace سراسری، نام کاملاً واجد شرایط، alias و use، import کلاس و تابع و ثابت، grouped import، Resolution، سازمان‌دهی کلاس‌ها، autoload با spl_autoload_register، PSR-4، Composer و classmap را یاد می‌گیرید.",
        ["Importing Classes: ساختار namespace را با ساختار پوشه‌ها و نام پروژه هماهنگ کنید.", "Importing Classes: نام‌های واجد شرایط کامل و importها را مدیریت کنید و autoloader را فقط یک‌بار ثبت نمایید.", "تمرین کاربردی: دو کلاس هم‌نام در namespaceهای مختلف بسازید و با use alias از آن‌ها استفاده کنید."],
        "<?php\n// PHP lesson 534: Importing Classes\nnamespace App\\Models { class User { public function name(): string { return 'Ali'; } } }\nnamespace { use App\\Models\\User; echo (new User())->name(); }",
        "خروجی نمونه:\nAli\nنکته: نمونهٔ درس «Importing Classes» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای پروژه‌های واقعی از PSR-4 و Composer استفاده کنید و نام‌گذاری namespace را با نام vendored package هماهنگ نمایید.",
        "php");

    add(535,
        "Importing Functions",
        "این درس به موضوع «Importing Functions» در بخش Namespace و Autoloading می‌پردازد. namespace، نام‌گذاری و زیرnamespace، namespace سراسری، نام کاملاً واجد شرایط، alias و use، import کلاس و تابع و ثابت، grouped import، Resolution، سازمان‌دهی کلاس‌ها، autoload با spl_autoload_register، PSR-4، Composer و classmap را یاد می‌گیرید.",
        ["Importing Functions: ساختار namespace را با ساختار پوشه‌ها و نام پروژه هماهنگ کنید.", "Importing Functions: نام‌های واجد شرایط کامل و importها را مدیریت کنید و autoloader را فقط یک‌بار ثبت نمایید.", "تمرین کاربردی: دو کلاس هم‌نام در namespaceهای مختلف بسازید و با use alias از آن‌ها استفاده کنید."],
        "<?php\n// PHP lesson 535: Importing Functions\nnamespace App\\Helpers { function upper(string $value): string { return strtoupper($value); } }\nnamespace { use function App\\Helpers\\upper; echo upper('php'); }",
        "خروجی نمونه:\nPHP\nنکته: نمونهٔ درس «Importing Functions» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای پروژه‌های واقعی از PSR-4 و Composer استفاده کنید و نام‌گذاری namespace را با نام vendored package هماهنگ نمایید.",
        "php");

    add(536,
        "Importing Constants",
        "این درس به موضوع «Importing Constants» در بخش Namespace و Autoloading می‌پردازد. namespace، نام‌گذاری و زیرnamespace، namespace سراسری، نام کاملاً واجد شرایط، alias و use، import کلاس و تابع و ثابت، grouped import، Resolution، سازمان‌دهی کلاس‌ها، autoload با spl_autoload_register، PSR-4، Composer و classmap را یاد می‌گیرید.",
        ["Importing Constants: ساختار namespace را با ساختار پوشه‌ها و نام پروژه هماهنگ کنید.", "Importing Constants: نام‌های واجد شرایط کامل و importها را مدیریت کنید و autoloader را فقط یک‌بار ثبت نمایید.", "تمرین کاربردی: دو کلاس هم‌نام در namespaceهای مختلف بسازید و با use alias از آن‌ها استفاده کنید."],
        "<?php\n// PHP lesson 536: Importing Constants\nnamespace App\\Config { const VERSION = '1.0'; }\nnamespace { use const App\\Config\\VERSION; echo VERSION; }",
        "خروجی نمونه:\n1.0\nنکته: نمونهٔ درس «Importing Constants» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای پروژه‌های واقعی از PSR-4 و Composer استفاده کنید و نام‌گذاری namespace را با نام vendored package هماهنگ نمایید.",
        "php");

    add(537,
        "Grouped Imports",
        "این درس به موضوع «Grouped Imports» در بخش Namespace و Autoloading می‌پردازد. namespace، نام‌گذاری و زیرnamespace، namespace سراسری، نام کاملاً واجد شرایط، alias و use، import کلاس و تابع و ثابت، grouped import، Resolution، سازمان‌دهی کلاس‌ها، autoload با spl_autoload_register، PSR-4، Composer و classmap را یاد می‌گیرید.",
        ["Grouped Imports: ساختار namespace را با ساختار پوشه‌ها و نام پروژه هماهنگ کنید.", "Grouped Imports: نام‌های واجد شرایط کامل و importها را مدیریت کنید و autoloader را فقط یک‌بار ثبت نمایید.", "تمرین کاربردی: دو کلاس هم‌نام در namespaceهای مختلف بسازید و با use alias از آن‌ها استفاده کنید."],
        "<?php\n// PHP lesson 537: Grouped Imports\nnamespace App\\Models { class User { public const NAME = 'User'; } class Product { public const NAME = 'Product'; } }\nnamespace { use App\\Models\\{User, Product}; echo User::NAME . ' / ' . Product::NAME; }",
        "خروجی نمونه:\nUser / Product\nنکته: نمونهٔ درس «Grouped Imports» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای پروژه‌های واقعی از PSR-4 و Composer استفاده کنید و نام‌گذاری namespace را با نام vendored package هماهنگ نمایید.",
        "php");

    add(538,
        "Namespace Resolution",
        "این درس به موضوع «Namespace Resolution» در بخش Namespace و Autoloading می‌پردازد. namespace، نام‌گذاری و زیرnamespace، namespace سراسری، نام کاملاً واجد شرایط، alias و use، import کلاس و تابع و ثابت، grouped import، Resolution، سازمان‌دهی کلاس‌ها، autoload با spl_autoload_register، PSR-4، Composer و classmap را یاد می‌گیرید.",
        ["Namespace Resolution: ساختار namespace را با ساختار پوشه‌ها و نام پروژه هماهنگ کنید.", "Namespace Resolution: نام‌های واجد شرایط کامل و importها را مدیریت کنید و autoloader را فقط یک‌بار ثبت نمایید.", "تمرین کاربردی: دو کلاس هم‌نام در namespaceهای مختلف بسازید و با use alias از آن‌ها استفاده کنید."],
        "<?php\n// PHP lesson 538: Namespace Resolution\nnamespace App;\nfunction test(): string { return 'local'; }\necho test() . ' / ' . \\strlen('PHP');",
        "خروجی نمونه:\nlocal / 3\nنکته: نمونهٔ درس «Namespace Resolution» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای پروژه‌های واقعی از PSR-4 و Composer استفاده کنید و نام‌گذاری namespace را با نام vendored package هماهنگ نمایید.",
        "php");

    add(539,
        "Namespace and Class Organization",
        "این درس به موضوع «Namespace and Class Organization» در بخش Namespace و Autoloading می‌پردازد. namespace، نام‌گذاری و زیرnamespace، namespace سراسری، نام کاملاً واجد شرایط، alias و use، import کلاس و تابع و ثابت، grouped import، Resolution، سازمان‌دهی کلاس‌ها، autoload با spl_autoload_register، PSR-4، Composer و classmap را یاد می‌گیرید.",
        ["Namespace and Class Organization: ساختار namespace را با ساختار پوشه‌ها و نام پروژه هماهنگ کنید.", "Namespace and Class Organization: نام‌های واجد شرایط کامل و importها را مدیریت کنید و autoloader را فقط یک‌بار ثبت نمایید.", "تمرین کاربردی: دو کلاس هم‌نام در namespaceهای مختلف بسازید و با use alias از آن‌ها استفاده کنید."],
        "<?php\n// PHP lesson 539: Namespace and Class Organization\n$structure = ['src/Controllers', 'src/Models', 'src/Services'];\necho implode(\"\\n\", $structure);",
        "خروجی نمونه:\nsrc/Controllers\nsrc/Models\nsrc/Services\nنکته: نمونهٔ درس «Namespace and Class Organization» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای پروژه‌های واقعی از PSR-4 و Composer استفاده کنید و نام‌گذاری namespace را با نام vendored package هماهنگ نمایید.",
        "php");

    add(540,
        "Class Autoloading",
        "این درس به موضوع «Class Autoloading» در بخش Namespace و Autoloading می‌پردازد. namespace، نام‌گذاری و زیرnamespace، namespace سراسری، نام کاملاً واجد شرایط، alias و use، import کلاس و تابع و ثابت، grouped import، Resolution، سازمان‌دهی کلاس‌ها، autoload با spl_autoload_register، PSR-4، Composer و classmap را یاد می‌گیرید.",
        ["Class Autoloading: ساختار namespace را با ساختار پوشه‌ها و نام پروژه هماهنگ کنید.", "Class Autoloading: نام‌های واجد شرایط کامل و importها را مدیریت کنید و autoloader را فقط یک‌بار ثبت نمایید.", "تمرین کاربردی: دو کلاس هم‌نام در namespaceهای مختلف بسازید و با use alias از آن‌ها استفاده کنید."],
        "<?php\n// PHP lesson 540: Class Autoloading\nspl_autoload_register(function (string $class): void {\n    if ($class === 'App\\Demo') {\n        eval('namespace App; class Demo { public function run(): string { return \"loaded\"; } }');\n    }\n});\n$demo = new App\\Demo();\necho $demo->run();",
        "خروجی نمونه:\nloaded\nنکته: نمونهٔ درس «Class Autoloading» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای پروژه‌های واقعی از PSR-4 و Composer استفاده کنید و نام‌گذاری namespace را با نام vendored package هماهنگ نمایید.",
        "php");

    add(541,
        "spl_autoload_register()",
        "این درس به موضوع «spl_autoload_register()» در بخش Namespace و Autoloading می‌پردازد. namespace، نام‌گذاری و زیرnamespace، namespace سراسری، نام کاملاً واجد شرایط، alias و use، import کلاس و تابع و ثابت، grouped import، Resolution، سازمان‌دهی کلاس‌ها، autoload با spl_autoload_register، PSR-4، Composer و classmap را یاد می‌گیرید.",
        ["spl_autoload_register(): ساختار namespace را با ساختار پوشه‌ها و نام پروژه هماهنگ کنید.", "spl_autoload_register(): نام‌های واجد شرایط کامل و importها را مدیریت کنید و autoloader را فقط یک‌بار ثبت نمایید.", "تمرین کاربردی: دو کلاس هم‌نام در namespaceهای مختلف بسازید و با use alias از آن‌ها استفاده کنید."],
        "<?php\n// PHP lesson 541: spl_autoload_register()\n$loaded = [];\nspl_autoload_register(function (string $class) use (&$loaded): void {\n    $loaded[] = $class;\n});\nclass_exists('App\\Missing');\necho $loaded[0] ?? 'not called';",
        "خروجی نمونه:\nApp\\Missing\nنکته: نمونهٔ درس «spl_autoload_register()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای پروژه‌های واقعی از PSR-4 و Composer استفاده کنید و نام‌گذاری namespace را با نام vendored package هماهنگ نمایید.",
        "php");

    add(542,
        "Custom Autoloaders",
        "این درس به موضوع «Custom Autoloaders» در بخش Namespace و Autoloading می‌پردازد. namespace، نام‌گذاری و زیرnamespace، namespace سراسری، نام کاملاً واجد شرایط، alias و use، import کلاس و تابع و ثابت، grouped import، Resolution، سازمان‌دهی کلاس‌ها، autoload با spl_autoload_register، PSR-4، Composer و classmap را یاد می‌گیرید.",
        ["Custom Autoloaders: ساختار namespace را با ساختار پوشه‌ها و نام پروژه هماهنگ کنید.", "Custom Autoloaders: نام‌های واجد شرایط کامل و importها را مدیریت کنید و autoloader را فقط یک‌بار ثبت نمایید.", "تمرین کاربردی: دو کلاس هم‌نام در namespaceهای مختلف بسازید و با use alias از آن‌ها استفاده کنید."],
        "<?php\n// PHP lesson 542: Custom Autoloaders\nfunction myAutoloader(string $class): string {\n    return 'autoloading ' . $class;\n}\nspl_autoload_register('myAutoloader');\necho myAutoloader('App\\User');",
        "خروجی نمونه:\nautoloading App\\User\nنکته: نمونهٔ درس «Custom Autoloaders» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای پروژه‌های واقعی از PSR-4 و Composer استفاده کنید و نام‌گذاری namespace را با نام vendored package هماهنگ نمایید.",
        "php");

    add(543,
        "PSR-4 Autoloading",
        "این درس به موضوع «PSR-4 Autoloading» در بخش Namespace و Autoloading می‌پردازد. namespace، نام‌گذاری و زیرnamespace، namespace سراسری، نام کاملاً واجد شرایط، alias و use، import کلاس و تابع و ثابت، grouped import، Resolution، سازمان‌دهی کلاس‌ها، autoload با spl_autoload_register، PSR-4، Composer و classmap را یاد می‌گیرید.",
        ["PSR-4 Autoloading: ساختار namespace را با ساختار پوشه‌ها و نام پروژه هماهنگ کنید.", "PSR-4 Autoloading: نام‌های واجد شرایط کامل و importها را مدیریت کنید و autoloader را فقط یک‌بار ثبت نمایید.", "تمرین کاربردی: دو کلاس هم‌نام در namespaceهای مختلف بسازید و با use alias از آن‌ها استفاده کنید."],
        "<?php\n// PHP lesson 543: PSR-4 Autoloading\n$prefix = 'App\\\\';\n$baseDir = __DIR__ . '/src/';\n$class = 'App\\\\Models\\\\User';\n$file = $baseDir . str_replace('\\\\', '/', substr($class, strlen($prefix))) . '.php';\necho substr($file, strpos($file, '/src/') + 1);",
        "خروجی نمونه:\nsrc/Models/User.php\nنکته: نمونهٔ درس «PSR-4 Autoloading» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای پروژه‌های واقعی از PSR-4 و Composer استفاده کنید و نام‌گذاری namespace را با نام vendored package هماهنگ نمایید.",
        "php");

    add(544,
        "Composer Autoloading",
        "این درس به موضوع «Composer Autoloading» در بخش Namespace و Autoloading می‌پردازد. namespace، نام‌گذاری و زیرnamespace، namespace سراسری، نام کاملاً واجد شرایط، alias و use، import کلاس و تابع و ثابت، grouped import، Resolution، سازمان‌دهی کلاس‌ها، autoload با spl_autoload_register، PSR-4، Composer و classmap را یاد می‌گیرید.",
        ["Composer Autoloading: ساختار namespace را با ساختار پوشه‌ها و نام پروژه هماهنگ کنید.", "Composer Autoloading: نام‌های واجد شرایط کامل و importها را مدیریت کنید و autoloader را فقط یک‌بار ثبت نمایید.", "تمرین کاربردی: دو کلاس هم‌نام در namespaceهای مختلف بسازید و با use alias از آن‌ها استفاده کنید."],
        "composer dump-autoload\nrequire __DIR__ . '/vendor/autoload.php';\n# PHP lesson 544: Composer Autoloading",
        "خروجی نمونه:\nComposer فایل vendor/autoload.php را برای بارگذاری خودکار کلاس‌ها تولید می‌کند.\nنکته: نمونهٔ درس «Composer Autoloading» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای پروژه‌های واقعی از PSR-4 و Composer استفاده کنید و نام‌گذاری namespace را با نام vendored package هماهنگ نمایید.",
        "bash");

    add(545,
        "Class Map Autoloading",
        "این درس به موضوع «Class Map Autoloading» در بخش Namespace و Autoloading می‌پردازد. namespace، نام‌گذاری و زیرnamespace، namespace سراسری، نام کاملاً واجد شرایط، alias و use، import کلاس و تابع و ثابت، grouped import، Resolution، سازمان‌دهی کلاس‌ها، autoload با spl_autoload_register، PSR-4، Composer و classmap را یاد می‌گیرید.",
        ["Class Map Autoloading: ساختار namespace را با ساختار پوشه‌ها و نام پروژه هماهنگ کنید.", "Class Map Autoloading: نام‌های واجد شرایط کامل و importها را مدیریت کنید و autoloader را فقط یک‌بار ثبت نمایید.", "تمرین کاربردی: دو کلاس هم‌نام در namespaceهای مختلف بسازید و با use alias از آن‌ها استفاده کنید."],
        "<?php\n// PHP lesson 545: Class Map Autoloading\n$classMap = ['App\\User' => 'src/User.php', 'App\\Order' => 'src/Order.php'];\n$class = 'App\\Order';\necho $classMap[$class] ?? 'not found';",
        "خروجی نمونه:\nsrc/Order.php\nنکته: نمونهٔ درس «Class Map Autoloading» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای پروژه‌های واقعی از PSR-4 و Composer استفاده کنید و نام‌گذاری namespace را با نام vendored package هماهنگ نمایید.",
        "php");

})();
