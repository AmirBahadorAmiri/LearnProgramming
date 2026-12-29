COURSE_LESSONS.push(
    {
        id: 'php-superglobals',
        num: '21',
        title: 'PHP Superglobals',
        group: 'PHP Superglobals and Regular Expressions',
        summary: 'سوپرگلوبال‌ها متغیرهای از پیش تعریف‌شده‌ای هستند که از هر دامنه‌ای در دسترس‌اند و اطلاعاتی دربارهٔ درخواست، سرور، فرم‌ها و نشست‌ها نگه می‌دارند. مهم‌ترین آن‌ها $GLOBALS، $_SERVER، $_GET، $_POST، $_REQUEST، $_FILES و $_SESSION هستند.',
        points: [
            '$GLOBALS آرایه‌ای از همهٔ متغیرهای سراسری است و به تابع‌ها اجازهٔ دسترسی به متغیرهای بیرون را می‌دهد.',
            '$_SERVER اطلاعاتی مثل نوع درخواست، مسیر اسکریپت، نام میزبان و مرورگر کاربر را نگه می‌دارد.',
            '$_GET داده‌های ارسال‌شده در query string نشانی (بعد از ?) را به‌صورت آرایهٔ کلید-مقدار می‌دهد.',
            '$_POST داده‌های فرم با متد POST را نگه می‌دارد و برای اطلاعات حساس یا حجم بالا مناسب‌تر است.',
            '$_REQUEST ترکیبی از $_GET، $_POST و $_COOKIE است و به همین دلیل بهتر است در کد امن از آن استفاده نشود.',
            '$_FILES اطلاعات فایل‌های آپلودشده و $_COOKIE و $_SESSION داده‌های نشست و کوکی را نگه می‌دارند.',
            'داده‌های این آرایه‌ها از سمت کاربر می‌آیند و هرگز نباید بدون اعتبارسنجی و پاک‌سازی مستقیم استفاده یا چاپ شوند.'
        ],
        table: {
            headers: ['متغیر', 'منبع داده', 'کاربرد رایج'],
            rows: [
                ['$GLOBALS', 'همهٔ متغیرهای سراسری', 'دسترسی از داخل تابع'],
                ['$_SERVER', 'محیط وب‌سرور', 'متد، مسیر، هدرها'],
                ['$_GET', 'Query string', 'جستجو، شماره صفحه'],
                ['$_POST', 'بدنهٔ فرم', 'ثبت‌نام، ورود'],
                ['$_REQUEST', 'GET + POST + COOKIE', 'کمتر توصیه می‌شود'],
                ['$_FILES', 'فرم آپلود', 'ذخیرهٔ فایل'],
                ['$_SESSION / $_COOKIE', 'نشست و مرورگر', 'ورود کاربر و تنظیمات']
            ]
        },
        code: {
            caption: 'کاربرد امن سوپرگلوبال‌ها در یک صفحهٔ وب',
            lang: 'php',
            source: String.raw`<?php
$name = htmlspecialchars($_GET["name"] ?? "Guest");
echo "Hello, $name\n";

$email = filter_input(INPUT_POST, "email", FILTER_VALIDATE_EMAIL) ?: "not provided";
echo "Email: $email\n";

$site = "LearnProgramming";
function siteName()
{
    return $GLOBALS["site"];
}
echo "Site: " . siteName() . "\n";

echo "Method: " . ($_SERVER["REQUEST_METHOD"] ?? "CLI") . "\n";
echo "Request name: " . ($_REQUEST["name"] ?? "none") . "\n";
?>`
        },
        extra: {
            caption: 'خروجی هنگام باز کردن صفحه با نشانی superglobals.php?name=Sara',
            lang: 'text',
            source: String.raw`Hello, Sara
Email: not provided
Site: LearnProgramming
Method: GET
Request name: Sara`
        },
        tip: 'برای خواندن ورودی‌ها همیشه مقدار پیش‌فرض با ?? در نظر بگیرید و برای اعتبارسنجی از filter_input یا filter_var استفاده کنید؛ به $_REQUEST به‌خصوص در عملیات حساس اعتماد نکنید.'
    },
    {
        id: 'php-regex',
        num: '22',
        title: 'PHP RegEx',
        group: 'PHP Superglobals and Regular Expressions',
        summary: 'عبارات باقاعده (Regular Expressions) الگوهایی برای جستجو، اعتبارسنجی و جایگزینی متن هستند. PHP از PCRE پشتیبانی می‌کند و الگوها معمولاً بین دو اسلش مانند /pattern/ نوشته می‌شوند.',
        points: [
            'الگو باید داخل جداکننده قرار گیرد؛ رایج‌ترین جداکننده‌ها /، # و ~ هستند.',
            'کاراکترهای کلاس شامل \d رقم، \w حرف یا رقم یا زیرخط، \s فاصله و نقطه (.) هر نویسه به‌جز خط جدید است.',
            'کمیت‌ها تعیین می‌کنند الگو چند بار تکرار شود: + یک یا بیشتر، * صفر یا بیشتر، ? صفر یا یک، {2,4} بین دو تا چهار بار.',
            'لنگرها ^ ابتدای رشته و $ انتهای رشته را مشخص می‌کنند و \b مرز کلمه است.',
            'پرانتزها گروه‌بندی و ثبت می‌کنند و با $1 یا $m[1] به آن‌ها دسترسی داریم.',
            'پرچم‌ها بعد از جداکننده می‌آیند: i برای بی‌حساسیت به حروف، m برای چندخطی، u برای UTF-8 و s برای نقطه‌ای که خط جدید را هم شامل شود.',
            'برای جلوگیری از خطا، الگوهای پویا را با preg_quote امن کنید و ورودی کاربر را مستقیماً داخل الگو قرار ندهید.'
        ],
        table: {
            headers: ['الگو', 'معنی', 'نمونه'],
            rows: [
                ['\d+', 'یک یا چند رقم', '123 در "Order 123"'],
                ['[a-z]+', 'یک یا چند حرف کوچک', 'hello'],
                ['^...$', 'کل رشته', 'اعتبارسنجی کامل'],
                ['\bPHP\b', 'کلمهٔ کامل PHP', 'PHP ولی نه PHP8'],
                ['(...)', 'گروه ثبت‌شده', '$m[1]'],
                ['/i', 'بی‌حساسیت به حروف', '/php/i']
            ]
        },
        code: {
            caption: 'جستجو، استخراج و جایگزینی با الگو',
            lang: 'php',
            source: String.raw`<?php
$text = "Order 123, Order 456, Order 789";

preg_match("/\d+/", $text, $match);
echo "First number: " . $match[0] . "\n";

preg_match_all("/\d+/", $text, $matches);
echo "All numbers: " . implode(", ", $matches[0]) . "\n";
echo "Count: " . count($matches[0]) . "\n";

echo "Replaced: " . preg_replace("/\d+/", "###", $text) . "\n";

$parts = preg_split("/,\s*/", $text);
echo "Parts: " . count($parts) . "\n";
echo "Parts list: " . implode(" | ", $parts) . "\n";

$email = "user@example.com";
$emailPattern = "/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i";
echo "Valid email: " . (preg_match($emailPattern, $email) ? "yes" : "no") . "\n";
echo "Word match: " . (preg_match("/\bPHP\b/", "I love PHP 8") ? "yes" : "no") . "\n";
echo "No match: " . (preg_match("/cat/", "dog") ? "yes" : "no") . "\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`First number: 123
All numbers: 123, 456, 789
Count: 3
Replaced: Order ###, Order ###, Order ###
Parts: 3
Parts list: Order 123 | Order 456 | Order 789
Valid email: yes
Word match: yes
No match: no`
        },
        tip: 'برای اعتبارسنجی ایمیل بهتر است از filter_var($email, FILTER_VALIDATE_EMAIL) استفاده کنید؛ الگوهای دستی معمولاً همهٔ حالت‌های استاندارد ایمیل را پوشش نمی‌دهند.'
    },
    {
        id: 'php-regex-functions',
        num: '23',
        title: 'PHP RegEx Functions',
        group: 'PHP Superglobals and Regular Expressions',
        summary: 'PHP چندین تابع آماده برای کار با عبارات باقاعده دارد: preg_match برای پیدا کردن اولین تطابق، preg_match_all برای همهٔ تطابق‌ها، preg_replace برای جایگزینی، preg_split برای تقسیم و preg_grep برای فیلتر کردن آرایه‌ها.',
        points: [
            'preg_match در صورت یافتن تطابق 1، در غیر این صورت 0 و در خطا false برمی‌گرداند.',
            'preg_match_all همهٔ تطابق‌ها را در آرایه‌های گروه‌بندی‌شده برمی‌گرداند و تعداد کل تطابق‌ها را می‌دهد.',
            'preg_replace می‌تواند از الگوهای ساده و backreference مانند $1 در رشتهٔ جایگزین استفاده کند.',
            'preg_replace_callback برای جایگزینی پویا تابع callback را روی هر تطابق اجرا می‌کند.',
            'preg_split رشته را بر اساس الگو به آرایه تقسیم می‌کند و پرچم‌هایی مثل PREG_SPLIT_NO_EMPTY دارد.',
            'preg_grep اعضای آرایه را بر اساس الگو فیلتر می‌کند و کلیدها را حفظ می‌کند.',
            'preg_quote کاراکترهای ویژهٔ الگو را escape می‌کند تا متن کاربر به‌عنوان الگو تفسیر نشود.',
            'چالش کد: شماره تلفن‌هایی به شکل 0912-1234567 را از یک متن استخراج کنید و خط تیره را حذف کنید.'
        ],
        table: {
            headers: ['تابع', 'خروجی', 'کاربرد'],
            rows: [
                ['preg_match', '0 یا 1 و آرایهٔ تطابق', 'اعتبارسنجی و استخراج اول'],
                ['preg_match_all', 'تعداد و همهٔ تطابق‌ها', 'استخراج چندمقداری'],
                ['preg_replace', 'رشته یا آرایهٔ جایگزین‌شده', 'پاک‌سازی و قالب‌بندی'],
                ['preg_replace_callback', 'رشتهٔ جایگزین‌شده', 'جایگزینی محاسباتی'],
                ['preg_split', 'آرایه', 'تقسیم بر اساس الگو'],
                ['preg_grep', 'آرایهٔ فیلترشده', 'فیلتر فایل‌ها یا نام‌ها'],
                ['preg_quote', 'رشتهٔ escape‌شده', 'الگوی امن از ورودی']
            ]
        },
        code: {
            caption: 'توابع مختلف PCRE',
            lang: 'php',
            source: String.raw`<?php
$text = "PHP 8.2 and PHP 8.3";

preg_match("/(\d+)\.(\d+)/", $text, $m);
echo "Match: " . ($m ? 1 : 0) . "\n";
echo "Major: " . $m[1] . ", Minor: " . $m[2] . "\n";

preg_match_all("/PHP\s+(\d+\.\d+)/", $text, $versions);
echo "Versions: " . implode(", ", $versions[1]) . "\n";

echo "Replaced: " . preg_replace("/\s+/", " ", "PHP   is   fun") . "\n";

$doubled = preg_replace_callback("/\d+/", fn($match) => $match[0] * 2, "A=5 B=10");
echo "Doubled: $doubled\n";

echo "Split: " . implode("|", preg_split("/,+/", "a,b,,c")) . "\n";

$list = ["apple.php", "readme.md", "index.php", "style.css"];
$phpFiles = preg_grep("/\.php$/", $list);
echo "PHP files: " . implode(", ", $phpFiles) . "\n";

echo "Quoted: " . preg_quote("a.b+c", "/") . "\n";
echo "Valid: " . (preg_match("/^[A-Z][a-z]+$/", "Sara") ? "yes" : "no") . "\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Match: 1
Major: 8, Minor: 2
Versions: 8.2, 8.3
Replaced: PHP is fun
Doubled: A=10 B=20
Split: a|b|c
PHP files: apple.php, index.php
Quoted: a\.b\+c
Valid: yes`
        },
        tip: 'اگر عبارت باقاعده پیچیده می‌شود، آن را در یک متغیر نام‌دار نگه دارید و با پرچم u برای متن فارسی از پشتیبانی UTF-8 استفاده کنید.'
    }
);
