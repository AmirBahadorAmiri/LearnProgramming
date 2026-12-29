COURSE_LESSONS.push(
    {
        id: 'php-reference-overview',
        num: '91',
        title: 'PHP Overview',
        group: 'PHP Reference',
        summary: 'این بخش مرجع سریع PHP است. در این درس نمای کلی زبان، ثابت‌های مفید، بررسی نسخه و افزونه‌ها و دسته‌بندی گروه‌های مرجع را می‌بینید تا هنگام کدنویسی سریع‌تر به ابزار مناسب برسید. مرجع کامل توابع و کلاس‌ها در مستندات رسمی php.net قرار دارد.',
        points: [
            'PHP یک زبان اسکریپتی سمت سرور برای ساخت صفحات وب پویا، API و خط فرمان است.',
            'نسخهٔ فعلی با ثابت PHP_VERSION و اطلاعات محیط با PHP_SAPI و PHP_OS_FAMILY قابل مشاهده است.',
            'ثابت‌هایی مانند PHP_INT_MAX، PHP_EOL، DIRECTORY_SEPARATOR و PHP_VERSION_ID در کد پرکاربردند.',
            'افزونه‌ها با extension_loaded بررسی می‌شوند؛ برخی مانند json و pcre همیشه همراه PHP هستند.',
            'توابع با function_exists، کلاس‌ها با class_exists و ثابت‌ها با defined بررسی می‌شوند.',
            'مرجع این دوره بر اساس گروه‌های توابع PHP سازمان‌دهی شده است: آرایه، تاریخ، فایل، فیلتر، JSON، MySQLi، رشته و غیره.',
            'مستندات رسمی php.net بهترین منبع برای امضای دقیق توابع، نسخهٔ پشتیبانی و مثال‌های تکمیلی است.'
        ],
        table: {
            headers: ['گروه مرجع', 'نمونه‌ها', 'کاربرد'],
            rows: [
                ['Array', 'array_map، array_filter', 'پردازش آرایه'],
                ['String', 'strlen، str_replace', 'کار با متن'],
                ['Filesystem', 'fopen، file_get_contents', 'فایل و پوشه'],
                ['Date/Time', 'date، DateTime', 'تاریخ و زمان'],
                ['Filter', 'filter_var', 'اعتبارسنجی داده'],
                ['MySQLi', 'mysqli، mysqli_stmt', 'پایگاه‌داده'],
                ['JSON', 'json_encode، json_decode', 'تبادل داده'],
                ['Regex', 'preg_match، preg_replace', 'الگوهای متنی']
            ]
        },
        code: {
            caption: 'بررسی اطلاعات پایه و موجود بودن امکانات',
            lang: 'php',
            source: String.raw`<?php
echo "PHP version family: " . PHP_MAJOR_VERSION . "." . PHP_MINOR_VERSION . "\n";
echo "Integer max: " . PHP_INT_MAX . "\n";
echo "JSON loaded: " . (extension_loaded("json") ? "yes" : "no") . "\n";
echo "mysqli loaded: " . (extension_loaded("mysqli") ? "yes" : "no") . "\n";
echo "DOM loaded: " . (extension_loaded("dom") ? "yes" : "no") . "\n";
echo "function strlen exists: " . (function_exists("strlen") ? "yes" : "no") . "\n";
echo "class DateTime exists: " . (class_exists("DateTime") ? "yes" : "no") . "\n";
echo "constant PHP_EOL defined: " . (defined("PHP_EOL") ? "yes" : "no") . "\n";
echo "PHP 8 or newer: " . (PHP_VERSION_ID >= 80000 ? "yes" : "no") . "\n";
echo "OS family is non-empty: " . (PHP_OS_FAMILY !== "" ? "yes" : "no") . "\n";
?>`
        },
        extra: {
            caption: 'خروجی نمونه',
            lang: 'text',
            source: String.raw`PHP version family: 8.5
Integer max: 9223372036854775807
JSON loaded: yes
mysqli loaded: yes
DOM loaded: yes
function strlen exists: yes
class DateTime exists: yes
constant PHP_EOL defined: yes
PHP 8 or newer: yes
OS family is non-empty: yes`
        },
        tip: 'هنگام استفاده از تابعی که به افزونهٔ اختیاری نیاز دارد، پیش از فراخوانی یا در زمان راه‌اندازی برنامه موجود بودن آن را بررسی کنید تا خطای Fatal error به کاربر نمایش داده نشود.'
    },
    {
        id: 'php-reference-array',
        num: '92',
        title: 'PHP Array',
        group: 'PHP Reference',
        summary: 'آرایه‌ها پرکاربردترین ساختار دادهٔ PHP هستند و گروه بزرگی از توابع برای ساخت، جستجو، تغییر، مرتب‌سازی، ترکیب و پیمایش آن‌ها وجود دارد. این درس مرجع فشرده‌ای از مهم‌ترین توابع آرایه همراه با مثال اجرایی ارائه می‌دهد.',
        points: [
            'ساخت آرایه با [] یا array() انجام می‌شود و کلیدها می‌توانند عدد صحیح یا رشته باشند.',
            'array_map تابع را روی هر عضو اجرا می‌کند، array_filter اعضا را بر اساس شرط نگه می‌دارد و array_reduce به یک مقدار تجمیعی می‌رسد.',
            'array_merge آرایه‌ها را ترکیب می‌کند، array_diff تفاوت و array_intersect اشتراک را برمی‌گردانند.',
            'array_keys و array_values کلیدها و مقدارها را جدا می‌کنند و array_column یک ستون را استخراج می‌کند.',
            'array_slice برش بدون تغییر آرایهٔ اصلی و array_splice حذف/جایگزینی درجا را انجام می‌دهد.',
            'sort، rsort، asort، ksort و usort برای مرتب‌سازی با ترتیب‌های مختلف استفاده می‌شوند.',
            'in_array و array_search برای جستجوی مقدار و array_key_exists برای بررسی کلید به کار می‌روند.',
            'در PHP 8.1 به بعد تابع array_is_list بررسی می‌کند که آرایه فهرست عددی متوالی از صفر است یا نه.'
        ],
        table: {
            headers: ['تابع', 'کار', 'نکته'],
            rows: [
                ['array_map', 'تبدیل اعضا', 'آرایهٔ جدید'],
                ['array_filter', 'فیلتر اعضا', 'حفظ کلیدها'],
                ['array_reduce', 'تجمیع', 'مقدار نهایی'],
                ['array_merge', 'ترکیب', 'بازنویسی کلید رشته‌ای'],
                ['array_diff / array_intersect', 'تفاوت/اشتراک', 'مقایسهٔ مقدارها'],
                ['array_slice / array_splice', 'برش / تغییر درجا', 'splice آرایهٔ اصلی را عوض می‌کند'],
                ['usort', 'مرتب‌سازی سفارشی', 'با callback مقایسه'],
                ['array_column', 'استخراج ستون', 'آرایهٔ انجمنی']
            ]
        },
        code: {
            caption: 'عملیات رایج روی آرایه‌ها',
            lang: 'php',
            source: String.raw`<?php
$numbers = [1, 2, 3, 4, 5];
$doubled = array_map(fn($n) => $n * 2, $numbers);
echo "Doubled: " . implode(", ", $doubled) . "\n";

$greater = array_values(array_filter($numbers, fn($n) => $n > 2));
echo "Greater than 2: " . implode(", ", $greater) . "\n";

$sum = array_reduce($numbers, fn($carry, $n) => $carry + $n, 0);
echo "Sum: $sum\n";

$a = ["a" => 1, "b" => 2];
$b = ["b" => 3, "c" => 4];
echo "Merge: " . json_encode(array_merge($a, $b)) . "\n";
echo "Diff: " . implode(", ", array_diff([1, 2, 3], [2, 4])) . "\n";
echo "Intersect: " . implode(", ", array_intersect([1, 2, 3], [2, 3, 4])) . "\n";

$people = [
    ["name" => "Sara", "age" => 28],
    ["name" => "Ali", "age" => 22],
];
echo "Names: " . implode(", ", array_column($people, "name")) . "\n";
echo "Keys: " . implode(", ", array_keys($a)) . "\n";
echo "Values: " . implode(", ", array_values($a)) . "\n";

$slice = array_slice($numbers, 1, 3);
echo "Slice: " . implode(", ", $slice) . "\n";
$copy = $numbers;
array_splice($copy, 1, 2, [20, 30]);
echo "Splice: " . implode(", ", $copy) . "\n";

$scores = ["Sara" => 18, "Ali" => 15, "Mina" => 20];
asort($scores);
echo "Sorted scores: " . json_encode($scores) . "\n";
echo "Found 30: " . (in_array(30, $numbers) ? "yes" : "no") . "\n";
echo "List check: " . (array_is_list($numbers) ? "yes" : "no") . "\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Doubled: 2, 4, 6, 8, 10
Greater than 2: 3, 4, 5
Sum: 15
Merge: {"a":1,"b":3,"c":4}
Diff: 1, 3
Intersect: 2, 3
Names: Sara, Ali
Keys: a, b
Values: 1, 2
Slice: 2, 3, 4
Splice: 1, 20, 30, 4, 5
Sorted scores: {"Ali":15,"Sara":18,"Mina":20}
Found 30: no
List check: yes`
        },
        tip: 'بسیاری از توابع آرایه آرایهٔ اصلی را تغییر می‌دهند؛ اگر به نسخهٔ اصلی نیاز دارید، ابتدا با array_slice یا کپی بگیرید و سپس تابع درجا مانند sort یا array_splice را اجرا کنید.'
    },
    {
        id: 'php-reference-calendar',
        num: '93',
        title: 'PHP Calendar',
        group: 'PHP Reference',
        summary: 'افزونهٔ Calendar توابعی برای تبدیل تاریخ‌های تقویم میلادی، یهودی، فرانسوی و غیره به عدد روز ژولیان (JD) و برعکس فراهم می‌کند. این توابع برای محاسبهٔ تعداد روزهای ماه، روز هفته و تبدیل بین تقویم‌ها مفیدند.',
        points: [
            'cal_days_in_month($calendar, $month, $year) تعداد روزهای یک ماه را برمی‌گرداند.',
            'cal_to_jd($calendar, $month, $day, $year) تاریخ را به عدد روز ژولیان تبدیل می‌کند.',
            'cal_from_jd($jd, $calendar) آرایه‌ای شامل سال، ماه، روز، روز هفته و نام ماه و روز برمی‌گرداند.',
            'ثابت‌هایی مانند CAL_GREGORIAN، CAL_JULIAN و CAL_JEWISH تقویم‌ها را مشخص می‌کنند.',
            'cal_info() اطلاعات تقویم‌های پشتیبانی‌شده و cal_info(CAL_GREGORIAN) نام ماه‌ها را می‌دهد.',
            'JD یک عدد پیوسته است که محاسبهٔ فاصلهٔ روزها بین تقویم‌های مختلف را ساده می‌کند.',
            'برای کارهای روزمرهٔ میلادی معمولاً DateTime و توابع date کافی است؛ Calendar برای تبدیل تقویم‌ها کاربرد دارد.'
        ],
        table: {
            headers: ['تابع', 'خروجی', 'مثال'],
            rows: [
                ['cal_days_in_month', 'تعداد روزهای ماه', 'cal_days_in_month(CAL_GREGORIAN, 2, 2024)'],
                ['cal_to_jd', 'عدد روز ژولیان', 'cal_to_jd(CAL_GREGORIAN, 3, 15, 2024)'],
                ['cal_from_jd', 'آرایهٔ تاریخ', 'year, month, day, dow'],
                ['cal_info', 'اطلاعات تقویم', 'نام ماه‌ها'],
                ['CAL_GREGORIAN', 'ثابت تقویم میلادی', '0'],
                ['CAL_JULIAN', 'ثابت تقویم یولیانی', '1']
            ]
        },
        code: {
            caption: 'محاسبهٔ روزهای ماه و تبدیل تاریخ با Calendar',
            lang: 'php',
            source: String.raw`<?php
$feb2024 = cal_days_in_month(CAL_GREGORIAN, 2, 2024);
echo "Days in Feb 2024: $feb2024\n";

$jd = cal_to_jd(CAL_GREGORIAN, 3, 15, 2024);
echo "JD: $jd\n";

$date = cal_from_jd($jd, CAL_GREGORIAN);
echo "Date: " . $date["year"] . "-" . $date["month"] . "-" . $date["day"] . "\n";
echo "Month name: " . $date["monthname"] . "\n";
echo "Day name: " . $date["dayname"] . "\n";

$info = cal_info(CAL_GREGORIAN);
echo "Calendar name: " . $info["calname"] . "\n";
echo "Months count: " . count($info["months"]) . "\n";
echo "First month: " . $info["months"][1] . "\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Days in Feb 2024: 29
JD: 2460385
Date: 2024-3-15
Month name: March
Day name: Friday
Calendar name: Gregorian
Months count: 12
First month: January`
        },
        tip: 'برای تاریخ‌های میلادی روزمره از DateTime استفاده کنید، اما اگر باید تاریخ شمسی، یهودی یا یولیانی را به هم تبدیل کنید، محاسبه با JD و توابع Calendar از پیاده‌سازی دستی قواعد تقویم مطمئن‌تر است.'
    },
    {
        id: 'php-reference-date',
        num: '94',
        title: 'PHP Date',
        group: 'PHP Reference',
        summary: 'این مرجع توابع تاریخ و زمان PHP را خلاصه می‌کند: date، strtotime، mktime، checkdate، date_parse و کلاس‌های DateTime/DateTimeImmutable/DateInterval. این ابزارها برای قالب‌بندی خروجی، محاسبهٔ اختلاف و اعتبارسنجی تاریخ به کار می‌روند.',
        points: [
            'date($format, $timestamp) تاریخ را با قالب دلخواه برمی‌گرداند و time() زمان فعلی را به ثانیه می‌دهد.',
            'strtotime رشته‌های تاریخ و عبارات نسبی مانند "+2 days" را به timestamp تبدیل می‌کند.',
            'mktime($hour, $minute, $second, $month, $day, $year) timestamp را از اجزای تاریخ می‌سازد.',
            'checkdate($month, $day, $year) اعتبار تاریخ میلادی را با در نظر گرفتن سال کبیسه بررسی می‌کند.',
            'DateTimeImmutable تغییرناپذیر است و متدهای modify و add نتیجهٔ جدید برمی‌گردانند.',
            'متد diff یک DateInterval برمی‌گرداند که با days، y، m، d و format قابل خواندن است.',
            'date_parse اطلاعات رشتهٔ تاریخ را به آرایه تجزیه می‌کند و برای اعتبارسنجی ورودی مفید است.',
            'برای ذخیره در پایگاه‌داده از قالب Y-m-d H:i:s و منطقهٔ زمانی مشخص استفاده کنید.'
        ],
        table: {
            headers: ['تابع/متد', 'کار', 'نمونه'],
            rows: [
                ['date', 'قالب‌بندی تاریخ', 'date("Y-m-d", $ts)'],
                ['strtotime', 'تبدیل رشته به زمان', 'strtotime("2024-01-01")'],
                ['mktime', 'ساخت timestamp از اجزا', 'mktime(0, 0, 0, 1, 1, 2024)'],
                ['checkdate', 'اعتبار تاریخ', 'checkdate(2, 29, 2024)'],
                ['date_parse', 'تجزیهٔ رشته', 'سال، ماه، روز'],
                ['DateTimeImmutable::modify', 'تغییر تاریخ', '"+10 days"'],
                ['DateTimeImmutable::diff', 'فاصلهٔ تاریخ‌ها', 'days']
            ]
        },
        code: {
            caption: 'قالب‌بندی، اعتبارسنجی و محاسبهٔ اختلاف تاریخ',
            lang: 'php',
            source: String.raw`<?php
date_default_timezone_set("UTC");

$date = new DateTimeImmutable("2024-03-15 10:00:00", new DateTimeZone("UTC"));
$later = $date->modify("+10 days");

echo "Formatted: " . $later->format("Y-m-d H:i:s P") . "\n";
echo "Diff days: " . $date->diff($later)->days . "\n";
echo "Timestamp: " . $date->getTimestamp() . "\n";
echo "mktime matches: " . (mktime(10, 0, 0, 3, 15, 2024) === $date->getTimestamp() ? "yes" : "no") . "\n";

echo "Leap date valid: " . (checkdate(2, 29, 2024) ? "yes" : "no") . "\n";
echo "Invalid date: " . (checkdate(2, 30, 2024) ? "yes" : "no") . "\n";

$parsed = date_parse("2024-03-15 10:30:00");
echo "Parsed: " . $parsed["year"] . "-" . $parsed["month"] . "-" . $parsed["day"]
    . " " . $parsed["hour"] . ":" . $parsed["minute"] . "\n";
echo "Parsed valid: " . ($parsed["error_count"] === 0 ? "yes" : "no") . "\n";

$start = new DateTimeImmutable("2024-01-01");
$end = new DateTimeImmutable("2024-03-01");
$interval = $start->diff($end);
echo "Interval: " . $interval->days . " days\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Formatted: 2024-03-25 10:00:00 +00:00
Diff days: 10
Timestamp: 1710496800
mktime matches: yes
Leap date valid: yes
Invalid date: no
Parsed: 2024-3-15 10:30
Parsed valid: yes
Interval: 60 days`
        },
        tip: 'هنگام محاسبهٔ ماه‌ها با modify مثل "+1 month" مراقب سرریز روزها باشید؛ برای انتهای ماه از "last day of next month" یا محاسبهٔ صریح با DateTime استفاده کنید.'
    },
    {
        id: 'php-reference-directory',
        num: '95',
        title: 'PHP Directory',
        group: 'PHP Reference',
        summary: 'توابع Directory برای خواندن محتوای پوشه، ساخت و حذف پوشه، بررسی وجود و پیمایش فایل‌ها به کار می‌روند. توابعی مانند scandir، glob، mkdir، rmdir و کلاس‌های DirectoryIterator و RecursiveDirectoryIterator گزینه‌های اصلی‌اند.',
        points: [
            'scandir($path) فهرست نام فایل‌ها و پوشه‌ها را شامل . و .. برمی‌گرداند.',
            'glob($pattern) فایل‌ها را با الگوی ساده مانند *.txt پیدا می‌کند.',
            'is_dir و is_file نوع مسیر را بررسی می‌کنند و file_exists وجود هر نوع مسیر را می‌گوید.',
            'mkdir($path, 0755, true) پوشه و در صورت true پوشه‌های والد را می‌سازد.',
            'rmdir فقط پوشهٔ خالی را حذف می‌کند؛ برای حذف محتوا ابتدا فایل‌ها را با unlink پاک کنید.',
            'opendir/readdir/closedir و DirectoryIterator برای پیمایش گام‌به‌گام مناسب‌اند.',
            'RecursiveDirectoryIterator همراه RecursiveIteratorIterator پوشه‌های تودرتو را پیمایش می‌کند.',
            'در مسیرها از __DIR__ یا DIRECTORY_SEPARATOR استفاده کنید تا کد روی ویندوز و لینوکس درست کار کند.'
        ],
        table: {
            headers: ['تابع/کلاس', 'کار', 'نکته'],
            rows: [
                ['scandir', 'فهرست پوشه', 'شامل . و ..'],
                ['glob', 'جستجو با الگو', 'glob("*.php")'],
                ['is_dir / is_file', 'بررسی نوع', 'قبل از عملیات'],
                ['mkdir / rmdir', 'ساخت / حذف پوشه', 'rmdir فقط خالی'],
                ['unlink', 'حذف فایل', 'برای پاک‌سازی محتوا'],
                ['DirectoryIterator', 'پیمایش شیءگرا', 'foreach'],
                ['RecursiveIteratorIterator', 'پیمایش تودرتو', 'همراه RecursiveDirectoryIterator']
            ]
        },
        code: {
            caption: 'ساخت پوشه، فهرست فایل‌ها و پاک‌سازی',
            lang: 'php',
            source: String.raw`<?php
$dir = __DIR__ . "/ref-dir";

if (!is_dir($dir)) {
    mkdir($dir, 0755, true);
}

file_put_contents($dir . "/a.txt", "A");
file_put_contents($dir . "/b.txt", "B");

$items = array_values(array_diff(scandir($dir), [".", ".."]));
sort($items);
echo "Files: " . implode(", ", $items) . "\n";
echo "Glob count: " . count(glob($dir . "/*.txt")) . "\n";
echo "Is directory: " . (is_dir($dir) ? "yes" : "no") . "\n";
echo "Basename: " . basename($dir) . "\n";

$iterator = new DirectoryIterator($dir);
$count = 0;
foreach ($iterator as $file) {
    if ($file->isFile()) {
        $count++;
    }
}
echo "DirectoryIterator files: $count\n";

foreach (glob($dir . "/*.txt") as $path) {
    unlink($path);
}
rmdir($dir);
echo "Removed: " . (is_dir($dir) ? "no" : "yes") . "\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Files: a.txt, b.txt
Glob count: 2
Is directory: yes
Basename: ref-dir
DirectoryIterator files: 2
Removed: yes`
        },
        tip: 'هرگز مسیر پوشه را مستقیم از ورودی کاربر در scandir، mkdir یا unlink قرار ندهید؛ از فهرست سفید، basename و بررسی realpath در محدودهٔ مجاز استفاده کنید تا حملهٔ Path Traversal رخ ندهد.'
    },
    {
        id: 'php-reference-error',
        num: '96',
        title: 'PHP Error',
        group: 'PHP Reference',
        summary: 'مدیریت خطا در PHP شامل سطوح خطا (E_WARNING، E_NOTICE، E_USER_WARNING و غیره)، توابع error_reporting، trigger_error، set_error_handler، error_get_last و تنظیمات php.ini است. در محیط توسعه باید خطاها دیده شوند، اما در تولید باید در لاگ ثبت و از کاربر پنهان بمانند.',
        points: [
            'سطوح خطا ثابت‌هایی مانند E_ERROR، E_WARNING، E_NOTICE، E_DEPRECATED و E_USER_WARNING هستند.',
            'error_reporting(E_ALL) در توسعه همهٔ خطاها را فعال می‌کند؛ در تولید معمولاً E_ALL با display_errors=Off.',
            'trigger_error پیام خطای سفارشی با سطح E_USER_* ایجاد می‌کند.',
            'set_error_handler تابعی برای دریافت خطاهای غیرمهلک (Warning/Notice) تعیین می‌کند و با return true جلوی رفتار پیش‌فرض را می‌گیرد.',
            'restore_error_handler هندلر قبلی را برمی‌گرداند و باید پس از کار موقت صدا زده شود.',
            'error_get_last آخرین خطای رخ‌داده را به‌صورت آرایه برمی‌گرداند و در shutdown handler مفید است.',
            'خطاهای مهلک و استثناها با try/catch یا set_exception_handler مدیریت می‌شوند، نه با set_error_handler.',
            'در تولید log_errors=On و error_log به مسیر امن تنظیم شود و جزئیات خطا به کاربر نمایش داده نشود.'
        ],
        table: {
            headers: ['سطح/ابزار', 'معنی', 'نکته'],
            rows: [
                ['E_WARNING', 'هشدار غیرمهلک', 'اجرا ادامه می‌یابد'],
                ['E_NOTICE', 'اطلاع کوچک', 'در کد قدیمی رایج'],
                ['E_USER_WARNING', 'هشدار سفارشی', 'trigger_error'],
                ['E_ALL', 'همهٔ سطوح', 'برای توسعه'],
                ['set_error_handler', 'هندلر سفارشی', 'return true'],
                ['error_log', 'ثبت خطا', 'فایل یا syslog'],
                ['display_errors', 'نمایش به کاربر', 'در تولید Off']
            ]
        },
        code: {
            caption: 'گرفتن هشدار سفارشی با هندلر و بررسی سطوح خطا',
            lang: 'php',
            source: String.raw`<?php
set_error_handler(function (int $severity, string $message): bool {
    echo "Handled [$severity]: $message\n";
    return true;
});

trigger_error("Custom warning", E_USER_WARNING);
restore_error_handler();

echo "E_WARNING: " . E_WARNING . "\n";
echo "E_USER_WARNING: " . E_USER_WARNING . "\n";
echo "E_ALL includes warnings: " . ((E_ALL & E_WARNING) === E_WARNING ? "yes" : "no") . "\n";

error_reporting(E_ALL);
set_error_handler(fn() => true);
$second = set_error_handler(fn() => true);
echo "Handler callable: " . (is_callable($second) ? "yes" : "no") . "\n";
restore_error_handler();
restore_error_handler();

@trigger_error("Ignored", E_USER_NOTICE);
$last = error_get_last();
echo "Last error after @: " . ($last["message"] ?? "none") . "\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Handled [512]: Custom warning
E_WARNING: 2
E_USER_WARNING: 512
E_ALL includes warnings: yes
Handler callable: yes
Last error after @: Ignored`
        },
        tip: 'عملگر @ خطا را نادیده می‌گیرد اما مشکل را حل نمی‌کند و می‌تواند debugging را سخت کند؛ به‌جای پنهان کردن خطا، علت آن را بررسی و ورودی را اعتبارسنجی کنید.'
    },
    {
        id: 'php-reference-exception',
        num: '97',
        title: 'PHP Exception',
        group: 'PHP Reference',
        summary: 'مرجع استثناها شامل سلسله‌مراتب Exception و Error، کلاس‌های آماده مانند InvalidArgumentException، RuntimeException و LogicException، متدهای getMessage، getCode، getPrevious، getFile و getLine و همچنین try/catch/finally است.',
        points: [
            'Exception پایهٔ استثناهای قابل بازیابی است و Error پایهٔ خطاهای داخلی PHP؛ هر دو Throwable را پیاده‌سازی می‌کنند.',
            'RuntimeException، LogicException، InvalidArgumentException، OutOfBoundsException و LengthException از Exception ارث می‌برند.',
            'TypeError، ValueError، ArithmeticError و DivisionByZeroError از Error هستند.',
            'استثنای سفارشی با extends Exception ساخته می‌شود و می‌تواند سازنده یا متدهای اضافه داشته باشد.',
            'سازندهٔ Exception پیام، کد، استثنای قبلی (previous) و در PHP 8 نام پارامترهای نام‌دار را می‌پذیرد.',
            'getPrevious استثنای علت را برمی‌گرداند و برای زنجیرهٔ خطاها مفید است.',
            'finally در هر حالت اجرا می‌شود و برای آزادسازی منابع مناسب است.',
            'برای خطاهای برنامه‌نویسی از LogicException و برای خطاهای زمان اجرا از RuntimeException استفاده کنید.'
        ],
        table: {
            headers: ['کلاس', 'والد', 'کاربرد'],
            rows: [
                ['Exception', 'Throwable', 'پایهٔ استثناها'],
                ['RuntimeException', 'Exception', 'خطای زمان اجرا'],
                ['InvalidArgumentException', 'LogicException', 'آرگومان نامعتبر'],
                ['OutOfBoundsException', 'RuntimeException', 'اندیس خارج از محدوده'],
                ['TypeError', 'Error', 'نوع نامعتبر'],
                ['ValueError', 'Error', 'مقدار نامعتبر'],
                ['DivisionByZeroError', 'ArithmeticError', 'تقسیم بر صفر'],
                ['JsonException', 'Exception', 'خطای JSON']
            ]
        },
        code: {
            caption: 'استثنای سفارشی، استثنای قبلی و finally',
            lang: 'php',
            source: String.raw`<?php
class AppException extends Exception
{
    public function __construct(string $message, private string $field)
    {
        parent::__construct($message, 12);
    }

    public function getField(): string
    {
        return $this->field;
    }
}

try {
    throw new AppException("Invalid input", "email");
} catch (AppException $e) {
    echo get_class($e) . ": " . $e->getMessage() . "\n";
    echo "Code: " . $e->getCode() . ", Field: " . $e->getField() . "\n";
    echo "Is Exception: " . ($e instanceof Exception ? "yes" : "no") . "\n";
} finally {
    echo "Finally runs\n";
}

try {
    try {
        throw new InvalidArgumentException("Bad value");
    } catch (Exception $inner) {
        throw new RuntimeException("Outer failure", 1, $inner);
    }
} catch (RuntimeException $e) {
    echo "Outer: " . $e->getMessage() . "\n";
    echo "Previous: " . $e->getPrevious()->getMessage() . "\n";
}

echo "Throwable exists: " . (interface_exists("Throwable") ? "yes" : "no") . "\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`AppException: Invalid input
Code: 12, Field: email
Is Exception: yes
Finally runs
Outer: Outer failure
Previous: Bad value
Throwable exists: yes`
        },
        tip: 'استثناها را فقط برای شرایط استثنایی یا شکست عملیات به کار ببرید، نه برای کنترل جریان عادی؛ در catch نیز تا حد امکان نوع مشخص را بگیرید و پیام خطا را در لاگ ثبت کنید.'
    },
    {
        id: 'php-reference-filesystem',
        num: '98',
        title: 'PHP Filesystem',
        group: 'PHP Reference',
        summary: 'گروه توابع Filesystem برای بررسی، خواندن، نوشتن، کپی، انتقال، تغییر مجوز و حذف فایل‌ها و پوشه‌ها استفاده می‌شود. توابع سطح بالا مانند file_get_contents و file_put_contents برای کارهای ساده و fopen/fwrite/fread برای کنترل دقیق‌تر مناسب‌اند.',
        points: [
            'file_exists، is_file، is_dir، is_readable و is_writable وضعیت مسیر را قبل از عملیات بررسی می‌کنند.',
            'file_get_contents و file_put_contents برای خواندن و نوشتن یک‌جای فایل‌های کوچک و متوسط ساده‌اند.',
            'fopen، fread، fwrite، fgets، fclose و fseek کنترل بیشتری روی اشاره‌گر فایل می‌دهند.',
            'copy، rename و unlink برای کپی، انتقال/تغییر نام و حذف فایل به کار می‌روند.',
            'filesize اندازهٔ فایل، filemtime زمان تغییر و basename/dirname/pathinfo اجزای مسیر را می‌دهند.',
            'file() فایل را به آرایه‌ای از خطوط برمی‌گرداند و readfile محتوا را مستقیم به خروجی می‌نویسد.',
            'برای فایل‌های بزرگ از جریان‌ها و خواندن تکه‌ای استفاده کنید و همیشه خطای باز کردن فایل را بررسی نمایید.',
            'مسیر فایل‌های نوشتنی باید بیرون از وب‌روت یا با دسترسی محدود باشد و ورودی کاربر مستقیم در مسیر استفاده نشود.'
        ],
        table: {
            headers: ['تابع', 'کار', 'نکته'],
            rows: [
                ['file_exists', 'وجود مسیر', 'فایل یا پوشه'],
                ['file_get_contents', 'خواندن کامل', 'فایل کوچک'],
                ['file_put_contents', 'نوشتن کامل', 'FILE_APPEND'],
                ['fopen / fclose', 'باز و بستن جریان', 'بررسی false'],
                ['copy / rename / unlink', 'کپی / انتقال / حذف', 'نتیجه را بررسی کنید'],
                ['filesize', 'اندازه', 'بایت'],
                ['pathinfo', 'اجزای مسیر', 'basename, extension'],
                ['file', 'آرایهٔ خطوط', 'FILE_IGNORE_NEW_LINES']
            ]
        },
        code: {
            caption: 'بررسی، کپی، تغییر نام و حذف فایل',
            lang: 'php',
            source: String.raw`<?php
$file = __DIR__ . "/fs-demo.txt";
$copy = __DIR__ . "/fs-copy.txt";

file_put_contents($file, "hello");
echo "Exists: " . (file_exists($file) ? "yes" : "no") . "\n";
echo "Is file: " . (is_file($file) ? "yes" : "no") . "\n";
echo "Size: " . filesize($file) . "\n";

$info = pathinfo("/var/www/html/index.php");
echo "Basename: " . $info["basename"] . "\n";
echo "Extension: " . $info["extension"] . "\n";
echo "Relative dirname: " . dirname("index.php") . "\n";

copy($file, $copy);
echo "Copy exists: " . (file_exists($copy) ? "yes" : "no") . "\n";
rename($copy, $copy . ".bak");
echo "Renamed exists: " . (file_exists($copy . ".bak") ? "yes" : "no") . "\n";

unlink($file);
unlink($copy . ".bak");
echo "Cleaned: " . (!file_exists($file) && !file_exists($copy . ".bak") ? "yes" : "no") . "\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Exists: yes
Is file: yes
Size: 5
Basename: index.php
Extension: php
Relative dirname: .
Copy exists: yes
Renamed exists: yes
Cleaned: yes`
        },
        tip: 'برای آپلود کاربر هرگز از نام فایل اصلی استفاده نکنید و پیش از unlink یا rename مسیر نهایی را بررسی کنید؛ حتی یک مسیر ساخته‌شده از ورودی می‌تواند به حذف فایل‌های حساس منجر شود.'
    },
    {
        id: 'php-reference-filter',
        num: '99',
        title: 'PHP Filter',
        group: 'PHP Reference',
        summary: 'افزونهٔ Filter برای اعتبارسنجی و پاک‌سازی داده‌های ورودی طراحی شده است. توابع filter_var، filter_input، filter_var_array و filter_input_array با فیلترهای اعتبارسنجی مانند FILTER_VALIDATE_EMAIL و فیلترهای پاک‌سازی مانند FILTER_SANITIZE_NUMBER_INT کار می‌کنند.',
        points: [
            'فیلترهای اعتبارسنجی در صورت نامعتبر بودن مقدار false برمی‌گردانند؛ فیلترهای پاک‌سازی نویسه‌های نامعتبر را حذف می‌کنند.',
            'FILTER_VALIDATE_EMAIL، FILTER_VALIDATE_URL، FILTER_VALIDATE_IP، FILTER_VALIDATE_INT و FILTER_VALIDATE_BOOLEAN رایج‌ترین‌ها هستند.',
            'filter_input داده را مستقیم از INPUT_GET، INPUT_POST، INPUT_COOKIE یا INPUT_SERVER می‌خواند.',
            'گزینه‌هایی مانند min_range و max_range محدودهٔ عدد را تعیین می‌کنند.',
            'FILTER_NULL_ON_FAILURE در شکست به‌جای false مقدار null می‌دهد و تشخیص خطا از مقدار معتبر false را ممکن می‌کند.',
            'FILTER_CALLBACK یک تابع سفارشی را روی مقدار اجرا می‌کند.',
            'filter_var_array و filter_input_array چند فیلد را با یک آرایهٔ تعریف فیلتر پردازش می‌کنند.',
            'فیلترها جای اعتبارسنجی منطق کسب‌وکار و escape خروجی HTML را نمی‌گیرند؛ برای نمایش از htmlspecialchars و برای پایگاه‌داده از prepared statement استفاده کنید.'
        ],
        table: {
            headers: ['فیلتر', 'نوع', 'خروجی/کار'],
            rows: [
                ['FILTER_VALIDATE_EMAIL', 'اعتبارسنجی', 'ایمیل یا false'],
                ['FILTER_VALIDATE_URL', 'اعتبارسنجی', 'URL یا false'],
                ['FILTER_VALIDATE_IP', 'اعتبارسنجی', 'IP یا false'],
                ['FILTER_VALIDATE_INT', 'اعتبارسنجی', 'عدد صحیح یا false'],
                ['FILTER_SANITIZE_NUMBER_INT', 'پاک‌سازی', 'حذف نویسه‌های غیرعددی'],
                ['FILTER_SANITIZE_SPECIAL_CHARS', 'پاک‌سازی', 'تبدیل نویسه‌های ویژه'],
                ['FILTER_NULL_ON_FAILURE', 'پرچم', 'null به‌جای false'],
                ['FILTER_CALLBACK', 'سفارشی', 'اجرای تابع']
            ]
        },
        code: {
            caption: 'اعتبارسنجی و پاک‌سازی با Filter',
            lang: 'php',
            source: String.raw`<?php
$data = [
    "email" => "sara@example.com",
    "age" => "25",
    "url" => "not-a-url",
];

$filters = [
    "email" => FILTER_VALIDATE_EMAIL,
    "age" => [
        "filter" => FILTER_VALIDATE_INT,
        "options" => ["min_range" => 18, "max_range" => 99],
    ],
    "url" => FILTER_VALIDATE_URL,
];

$result = filter_var_array($data, $filters);
var_export($result);
echo "\n";

echo "Sanitized: " . filter_var("Price: 1,250-", FILTER_SANITIZE_NUMBER_INT) . "\n";
echo "IP valid: " . (filter_var("192.168.1.10", FILTER_VALIDATE_IP) !== false ? "yes" : "no") . "\n";
echo "Boolean valid: " . (filter_var("true", FILTER_VALIDATE_BOOLEAN) === true ? "yes" : "no") . "\n";
$bad = filter_var("bad", FILTER_VALIDATE_INT, FILTER_NULL_ON_FAILURE);
echo "Null on failure: " . ($bad === null ? "yes" : "no") . "\n";
echo "Filter list available: " . (count(filter_list()) > 0 ? "yes" : "no") . "\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`array (
  'email' => 'sara@example.com',
  'age' => 25,
  'url' => false,
)
Sanitized: 1250-
IP valid: yes
Boolean valid: yes
Null on failure: yes
Filter list available: yes`
        },
        tip: 'خروجی FILTER_SANITIZE_* را به‌عنوان دادهٔ امن برای HTML یا SQL در نظر نگیرید؛ پاک‌سازی نوع را انجام می‌دهد و محافظت خروجی و کوئری همچنان وظیفهٔ جداگانه‌ای است.'
    },
    {
        id: 'php-reference-ftp',
        num: '100',
        title: 'PHP FTP',
        group: 'PHP Reference',
        summary: 'افزونهٔ FTP توابعی برای اتصال، ورود، انتقال و مدیریت فایل‌ها روی سرور FTP فراهم می‌کند. توابع اصلی عبارت‌اند از ftp_connect، ftp_ssl_connect، ftp_login، ftp_get، ftp_put، ftp_nlist، ftp_mkdir و ftp_close.',
        points: [
            'ftp_connect($host, $port, $timeout) اتصال غیررمز و ftp_ssl_connect اتصال FTPS برقرار می‌کند.',
            'ftp_login($conn, $user, $password) احراز هویت را انجام می‌دهد و در خطا false برمی‌گرداند.',
            'ftp_get فایل را از سرور می‌گیرد و ftp_put فایل محلی را آپلود می‌کند؛ حالت FTP_ASCII یا FTP_BINARY را انتخاب کنید.',
            'ftp_nlist فهرست فایل‌های یک مسیر را برمی‌گرداند و ftp_rawlist جزئیات کامل را می‌دهد.',
            'ftp_mkdir، ftp_rmdir، ftp_delete و ftp_rename برای مدیریت پوشه و فایل روی سرور هستند.',
            'ftp_pasv($conn, true) حالت Passive را فعال می‌کند که در پشت فایروال و NAT معمولاً لازم است.',
            'همیشه نتیجهٔ توابع را بررسی کنید و اتصال را با ftp_close ببندید.',
            'برای انتقال امن از SFTP (افزونهٔ ssh2) یا کتابخانه‌های اختصاصی استفاده کنید؛ FTP ساده رمز عبور را رمزنگاری نمی‌کند.'
        ],
        table: {
            headers: ['تابع', 'کار', 'نکته'],
            rows: [
                ['ftp_connect', 'اتصال FTP', 'رمزنگاری ندارد'],
                ['ftp_ssl_connect', 'اتصال FTPS', 'نیازمند پشتیبانی سرور'],
                ['ftp_login', 'ورود', 'نام کاربری و رمز'],
                ['ftp_get / ftp_put', 'دریافت / ارسال فایل', 'FTP_ASCII یا FTP_BINARY'],
                ['ftp_nlist', 'فهرست فایل‌ها', 'آرایه یا false'],
                ['ftp_pasv', 'حالت Passive', 'pasive true'],
                ['ftp_close', 'بستن اتصال', 'در پایان']
            ]
        },
        code: {
            caption: 'بررسی موجود بودن توابع FTP (بدون اتصال به سرور)',
            lang: 'php',
            source: String.raw`<?php
$functions = [
    "ftp_connect",
    "ftp_ssl_connect",
    "ftp_login",
    "ftp_get",
    "ftp_put",
    "ftp_nlist",
    "ftp_mkdir",
    "ftp_close",
];

foreach ($functions as $function) {
    echo $function . ": " . (function_exists($function) ? "available" : "missing") . "\n";
}

echo "ASCII mode: " . FTP_ASCII . "\n";
echo "Binary mode: " . FTP_BINARY . "\n";
echo "FTP extension loaded: " . (extension_loaded("ftp") ? "yes" : "no") . "\n";
echo "Note: connecting requires a real FTP server and credentials.\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`ftp_connect: available
ftp_ssl_connect: available
ftp_login: available
ftp_get: available
ftp_put: available
ftp_nlist: available
ftp_mkdir: available
ftp_close: available
ASCII mode: 1
Binary mode: 2
FTP extension loaded: yes
Note: connecting requires a real FTP server and credentials.`
        },
        tip: 'اطلاعات ورود FTP را در کد قرار ندهید و از انتقال امن (FTPS یا SFTP) استفاده کنید؛ فایل‌های حساس را فقط در صورت نیاز و با مجوز مناسب روی سرور FTP قرار دهید.'
    },
    {
        id: 'php-reference-json',
        num: '101',
        title: 'PHP JSON',
        group: 'PHP Reference',
        summary: 'توابع JSON در PHP برای تبدیل داده بین ساختارهای PHP و قالب JSON به کار می‌روند. json_encode، json_decode، json_last_error، json_last_error_msg و اینترفیس JsonSerializable ابزارهای اصلی هستند و در APIها و AJAX کاربرد فراوان دارند.',
        points: [
            'json_encode مقدار PHP را به رشتهٔ JSON تبدیل می‌کند و در خطا false برمی‌گرداند.',
            'json_decode رشتهٔ JSON را decode می‌کند؛ آرگومان دوم true خروجی را آرایهٔ انجمنی می‌کند.',
            'عمق پیش‌فرض decode برابر 512 است و می‌توان عمق بیشتر یا کمتر تعیین کرد.',
            'پرچم JSON_THROW_ON_ERROR در خطا JsonException پرتاب می‌کند و مدیریت خطا را تمیزتر می‌کند.',
            'پرچم‌هایی مانند JSON_PRETTY_PRINT، JSON_UNESCAPED_UNICODE و JSON_UNESCAPED_SLASHES قالب خروجی را تغییر می‌دهند.',
            'پیاده‌سازی JsonSerializable در یک کلاس، خروجی json_encode را سفارشی می‌کند.',
            'json_last_error کد خطا و json_last_error_msg پیام آخرین خطا را می‌دهد.',
            'برای JSON امن در HTML می‌توان از پرچم‌های JSON_HEX_TAG، JSON_HEX_AMP، JSON_HEX_APOS و JSON_HEX_QUOT استفاده کرد.'
        ],
        table: {
            headers: ['تابع/پرچم', 'کار', 'نکته'],
            rows: [
                ['json_encode', 'PHP به JSON', 'false در خطا'],
                ['json_decode', 'JSON به PHP', 'true برای آرایه'],
                ['JSON_THROW_ON_ERROR', 'پرت کردن استثنا', 'JsonException'],
                ['JSON_PRETTY_PRINT', 'خروجی خوانا', 'چندخطی'],
                ['JSON_UNESCAPED_UNICODE', 'حفظ UTF-8', 'متن فارسی'],
                ['JSON_UNESCAPED_SLASHES', 'حفظ /', 'URLها'],
                ['JsonSerializable', 'خروجی سفارشی', 'jsonSerialize()'],
                ['json_last_error_msg', 'پیام خطا', 'اشکال‌زدایی']
            ]
        },
        code: {
            caption: 'کدگذاری، کدگشایی و مدیریت خطای JSON',
            lang: 'php',
            source: String.raw`<?php
class Product implements JsonSerializable
{
    public function __construct(private string $name, private float $price)
    {
    }

    public function jsonSerialize(): array
    {
        return ["name" => $this->name, "price" => $this->price];
    }
}

$product = new Product("Pen", 2.5);
echo json_encode($product) . "\n";

$decoded = json_decode('{"name":"Book","tags":["php","mysql"]}', true);
echo "Second tag: " . $decoded["tags"][1] . "\n";
echo "Object access: " . json_decode('{"title":"Guide"}')->title . "\n";

echo json_encode(["url" => "https://example.com"], JSON_UNESCAPED_SLASHES) . "\n";

try {
    json_decode("{bad", true, 512, JSON_THROW_ON_ERROR);
} catch (JsonException $e) {
    echo "JSON error: " . $e->getMessage() . "\n";
}

$invalid = json_decode("{bad", true);
echo "Invalid is null: " . ($invalid === null ? "yes" : "no") . "\n";
echo "Last error: " . json_last_error_msg() . "\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`{"name":"Pen","price":2.5}
Second tag: mysql
Object access: Guide
{"url":"https://example.com"}
JSON error: Syntax error
Invalid is null: yes
Last error: Syntax error`
        },
        tip: 'هنگام ساخت پاسخ JSON در PHP هدر Content-Type: application/json را تنظیم کنید و پس از echo با exit خارج شوید تا دادهٔ اضافه‌ای به JSON چسبانده نشود.'
    },
    {
        id: 'php-reference-keywords',
        num: '102',
        title: 'PHP Keywords',
        group: 'PHP Reference',
        summary: 'کلیدواژه‌ها واژه‌های رزروشدهٔ زبان PHP هستند که معنی خاصی در نحو دارند و نمی‌توانند به‌عنوان نام کلاس، تابع یا ثابت استفاده شوند. این درس فهرست گروه‌بندی‌شده‌ای از کلیدواژه‌های مهم PHP 8 را ارائه می‌دهد.',
        points: [
            'کلیدواژه‌های کنترل جریان شامل if، else، elseif، switch، match، case، default، for، foreach، while، do، break، continue و return هستند.',
            'کلیدواژه‌های شیءگرایی شامل class، interface، trait، extends، implements، new، public، protected، private، static، abstract، final، readonly و enum هستند.',
            'کلیدواژه‌های تابع و متغیر شامل function، fn، global، static، use، as و insteadof هستند.',
            'کلیدواژه‌های خطا و استثنا شامل try، catch، finally، throw و کلاس‌های Error/Exception هستند.',
            'کلیدواژه‌های ورود و بررسی شامل include، include_once، require، require_once، isset، empty، unset، list و eval هستند.',
            'کلیدواژه‌های منطقی و ساختار شامل and، or، xor، array، callable، const، declare، namespace، clone و yield هستند.',
            'در PHP 8.0 به بعد match و در PHP 8.1 readonly و enum به کلیدواژه‌ها اضافه شده‌اند؛ enum و readonly زمینه‌ای (contextual) هم هستند.',
            'نام کلاس‌ها و توابع به بزرگی و کوچکی حروف حساس نیستند، اما نام متغیرها و ثابت‌ها حساس‌اند؛ با این حال از استفاده از کلیدواژه‌ها به‌عنوان نام خودداری کنید.'
        ],
        table: {
            headers: ['دسته', 'کلیدواژه‌ها', 'کاربرد'],
            rows: [
                ['کنترل جریان', 'if, else, switch, match, for, foreach, while, return', 'انتخاب و تکرار'],
                ['شیءگرایی', 'class, interface, trait, extends, implements, new', 'ساختار شیء'],
                ['دسترسی', 'public, protected, private, readonly, static', 'سطح دسترسی'],
                ['خطا', 'try, catch, finally, throw', 'مدیریت استثنا'],
                ['ورود', 'include, require, include_once, require_once', 'بارگذاری فایل'],
                ['بررسی', 'isset, empty, unset, list', 'بررسی متغیر'],
                ['ساختار', 'namespace, use, const, declare, array, callable', 'سازمان‌دهی کد'],
                ['مدرن', 'match, enum, readonly, fn', 'PHP 8+']
            ]
        },
        code: {
            caption: 'بررسی چند کلیدواژه در یک فهرست',
            lang: 'php',
            source: String.raw`<?php
$keywords = [
    "abstract", "and", "array", "as", "break", "callable", "case", "catch",
    "class", "clone", "const", "continue", "declare", "default", "do", "echo",
    "else", "elseif", "empty", "enddeclare", "endfor", "endforeach", "endif",
    "endswitch", "endwhile", "enum", "eval", "exit", "extends", "final",
    "finally", "fn", "for", "foreach", "function", "global", "goto", "if",
    "implements", "include", "include_once", "instanceof", "insteadof",
    "interface", "isset", "list", "match", "namespace", "new", "or", "print",
    "private", "protected", "public", "readonly", "require", "require_once",
    "return", "static", "switch", "throw", "trait", "try", "unset", "use",
    "var", "while", "xor", "yield",
];

echo "Keywords listed: " . count($keywords) . "\n";
echo "match is keyword: " . (in_array("match", $keywords, true) ? "yes" : "no") . "\n";
echo "readonly is keyword: " . (in_array("readonly", $keywords, true) ? "yes" : "no") . "\n";
echo "yield is keyword: " . (in_array("yield", $keywords, true) ? "yes" : "no") . "\n";

$safeName = "myFunction";
echo "Safe function name: " . (preg_match("/^[a-zA-Z_][a-zA-Z0-9_]*$/", $safeName) && !in_array($safeName, $keywords, true) ? "yes" : "no") . "\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Keywords listed: 69
match is keyword: yes
readonly is keyword: yes
yield is keyword: yes
Safe function name: yes`
        },
        tip: 'برای نام‌گذاری از نام‌های توصیفی و استاندارد PSR استفاده کنید؛ حتی اگر برخی کلمات در PHP رزرو نشده باشند، استفاده از نام‌های مبهم یا نزدیک به کلیدواژه‌ها خوانایی کد را کاهش می‌دهد.'
    },
    {
        id: 'php-reference-libxml',
        num: '103',
        title: 'PHP Libxml',
        group: 'PHP Reference',
        summary: 'Libxml کتابخانهٔ پایهٔ پردازش XML در PHP است و SimpleXML، DOM و XMLReader از آن استفاده می‌کنند. توابع libxml_use_internal_errors، libxml_get_errors و libxml_clear_errors مدیریت خطا را بدون هشدارهای خام ممکن می‌کنند و پرچم‌هایی مانند LIBXML_NONET امنیت را افزایش می‌دهند.',
        points: [
            'libxml_use_internal_errors(true) هشدارهای XML را جمع می‌کند و از چاپ مستقیم آن‌ها جلوگیری می‌نماید.',
            'libxml_get_errors آرایه‌ای از شیءهای LibXMLError با ویژگی‌های level، code، column، message، file و line برمی‌گرداند.',
            'libxml_clear_errors بافر خطاها را خالی می‌کند و libxml_use_internal_errors(false) حالت قبلی را برمی‌گرداند.',
            'پرچم LIBXML_NONET در بارگذاری XML از دسترسی شبکه جلوگیری می‌کند و برای جلوگیری از XXE مهم است.',
            'پرچم LIBXML_NOENT به‌طور پیش‌فرض فعال نیست؛ آن را فعال نکنید مگر کاملاً ضروری و امن باشد.',
            'libxml_disable_entity_loader در PHP 8 deprecated شده و رفتار پیش‌فرض امن‌تر است؛ همچنان از LIBXML_NONET استفاده کنید.',
            'توابع libxml_* با همهٔ پارسرهای مبتنی بر libxml کار می‌کنند و خطاها را قبل از تصمیم‌گیری بررسی کنید.',
            'در تولید پیام کامل خطای XML را به کاربر نشان ندهید و فقط خطای عمومی برگردانید.'
        ],
        table: {
            headers: ['تابع/پرچم', 'کار', 'نکته'],
            rows: [
                ['libxml_use_internal_errors', 'جمع‌آوری خطا', 'true/false'],
                ['libxml_get_errors', 'آرایهٔ خطاها', 'LibXMLError'],
                ['libxml_clear_errors', 'پاک‌سازی بافر', 'پس از بررسی'],
                ['LibXMLError->line', 'شماره خط', 'اشکال‌زدایی'],
                ['LIBXML_NONET', 'جلوگیری از شبکه', 'بارگذاری امن'],
                ['LIBXML_NOERROR', 'عدم نمایش خطا', 'در ترکیب با مدیریت خطا'],
                ['LIBXML_NOWARNING', 'عدم نمایش هشدار', 'خروجی تمیز']
            ]
        },
        code: {
            caption: 'مدیریت خطای XML با Libxml',
            lang: 'php',
            source: String.raw`<?php
libxml_use_internal_errors(true);

$xml = "<root><item>One</root>";
$doc = simplexml_load_string($xml, SimpleXMLElement::class, LIBXML_NONET);
$errors = libxml_get_errors();

echo "Loaded: " . ($doc === false ? "no" : "yes") . "\n";
echo "Errors: " . count($errors) . "\n";
echo "First line: " . $errors[0]->line . "\n";
echo "First level: " . $errors[0]->level . "\n";
echo "First message non-empty: " . ($errors[0]->message !== "" ? "yes" : "no") . "\n";

libxml_clear_errors();
echo "After clear: " . count(libxml_get_errors()) . "\n";
libxml_use_internal_errors(false);

echo "LIBXML_NONET defined: " . (defined("LIBXML_NONET") ? "yes" : "no") . "\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Loaded: no
Errors: 2
First line: 1
First level: 3
First message non-empty: yes
After clear: 0
LIBXML_NONET defined: yes`
        },
        tip: 'هنگام بارگذاری XML از منبع خارجی، هم LIBXML_NONET را فعال کنید و هم داده‌های حساس سرور را در دسترس پارسر قرار ندهید؛ حتی خطاهای XML می‌توانند بخشی از محتوای سند را افشا کنند.'
    },
    {
        id: 'php-reference-mail',
        num: '104',
        title: 'PHP Mail',
        group: 'PHP Reference',
        summary: 'تابع mail() برای ارسال ایمیل از طریق MTA محلی سرور استفاده می‌شود، اما در بیشتر محیط‌ها باید SMTP، احراز هویت و رکوردهای DNS (SPF/DKIM/DMARC) تنظیم شود. این درس پارامترهای mail، هدرهای لازم، اعتبارسنجی ورودی و نکات امنیتی را مرور می‌کند و گزینه‌های مطمئن‌تر مانند PHPMailer و API سرویس‌های ایمیل را معرفی می‌نماید.',
        points: [
            'امضای mail($to, $subject, $message, $additional_headers, $additional_params) پنج پارامتر دارد.',
            'پارامترهای ورودی کاربر باید اعتبارسنجی شوند؛ به‌ویژه $to و هدرها که نباید شامل خط جدید باشند تا Header Injection رخ ندهد.',
            'برای متن فارسی از هدر Content-Type: text/plain; charset=UTF-8 و برای HTML از text/html استفاده کنید.',
            'هدرهای From، Reply-To، Cc و Bcc باید معتبر باشند و آدرس فرستنده با دامنهٔ سرور هماهنگ باشد.',
            'بسیاری از سرورها به دلیل تنظیم نبودن SMTP یا DNS، ایمیل را اسپم تشخیص می‌دهند یا ارسال نمی‌کنند.',
            'پیش از ارسال، صحت آدرس گیرنده را با FILTER_VALIDATE_EMAIL بررسی کنید و متن پیام را از ورودی خام جدا سازید.',
            'برای محیط تولید، کتابخانه‌هایی مانند PHPMailer یا سرویس‌های ایمیل تراکنشی با SMTP و API امن‌تر و قابل‌ردیابی‌تر هستند.',
            'در این درس برای جلوگیری از ارسال واقعی، فقط صحت داده‌ها و آماده‌سازی پیام بررسی می‌شود.'
        ],
        table: {
            headers: ['پارامتر', 'معنی', 'نکته'],
            rows: [
                ['to', 'گیرنده', 'اعتبارسنجی ایمیل'],
                ['subject', 'موضوع', 'بدون خط جدید'],
                ['message', 'متن پیام', 'قالب و کدگذاری مشخص'],
                ['additional_headers', 'هدرها', 'از، پاسخ، نوع محتوا'],
                ['additional_params', 'پارامترهای اضافی', 'خط فرمان MTA'],
                ['نکته', 'SMTP و DNS', 'برای تحویل مطمئن'],
                ['جایگزین', 'PHPMailer / API', 'احراز هویت و لاگ']
            ]
        },
        code: {
            caption: 'اعتبارسنجی و آماده‌سازی ایمیل بدون ارسال واقعی',
            lang: 'php',
            source: String.raw`<?php
$to = "sara@example.com";
$subject = "Welcome";
$message = "Hello Sara,\nWelcome to LearnProgramming.";
$headers = "From: no-reply@example.com\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

echo "Mail function: " . (function_exists("mail") ? "available" : "missing") . "\n";
echo "Valid recipient: " . (filter_var($to, FILTER_VALIDATE_EMAIL) ? "yes" : "no") . "\n";
echo "Subject: $subject\n";
echo "Message lines: " . count(explode("\n", $message)) . "\n";
echo "Has From header: " . (str_contains($headers, "From:") ? "yes" : "no") . "\n";
echo "Has UTF-8 header: " . (str_contains($headers, "UTF-8") ? "yes" : "no") . "\n";
echo "Note: actual sending needs a configured mail server.\n";

// نمونهٔ فراخوانی واقعی پس از تنظیم SMTP:
// mail($to, $subject, $message, $headers);
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Mail function: available
Valid recipient: yes
Subject: Welcome
Message lines: 2
Has From header: yes
Has UTF-8 header: yes
Note: actual sending needs a configured mail server.`
        },
        tip: 'هرگز مقدار ورودی کاربر را بدون حذف خطوط جدید در هدر ایمیل قرار ندهید و برای ارسال انبوه از سرویس تخصصی با محدودیت نرخ و احراز هویت استفاده کنید تا سرویس ایمیل شما به‌عنوان اسپم شناسایی نشود.'
    },
    {
        id: 'php-reference-math',
        num: '105',
        title: 'PHP Math',
        group: 'PHP Reference',
        summary: 'گروه توابع Math برای محاسبات عددی، گرد کردن، توان و ریشه، مقایسه، تبدیل واحد زاویه و اعداد تصادفی به کار می‌رود. ثابت‌هایی مانند M_PI و INF و توابعی مانند round، ceil، floor، abs، sqrt، pow، max، min، intdiv و number_format پرکاربردترین‌ها هستند.',
        points: [
            'round مقدار را به تعداد رقم اعشار دلخواه گرد می‌کند؛ ceil به بالا و floor به پایین گرد می‌نماید.',
            'abs قدر مطلق، sqrt ریشهٔ دوم، pow توان و exp تابع نمایی را محاسبه می‌کنند.',
            'max و min بیشینه و کمینهٔ چند مقدار یا آرایه را برمی‌گردانند.',
            'intdiv تقسیم صحیح و % باقی‌مانده را می‌دهد؛ fmod باقی‌ماندهٔ اعشاری را برمی‌گرداند.',
            'number_format عدد را با جداکنندهٔ هزارگان و رقم اعشار قالب‌بندی می‌کند.',
            'deg2rad و rad2deg تبدیل درجه و رادیان را انجام می‌دهند و توابع sin، cos و tan روی رادیان کار می‌کنند.',
            'برای اعداد تصادفی غیرامنیتی از mt_rand و برای مقادیر امنیتی مانند توکن از random_bytes یا random_int استفاده کنید.',
            'عملیات روی اعداد اعشاری ممکن است خطای دقت داشته باشد؛ برای پول از عدد صحیح (مثلاً ریال) یا توابع bcmath استفاده کنید.'
        ],
        table: {
            headers: ['تابع/ثابت', 'کار', 'نمونه'],
            rows: [
                ['round', 'گرد کردن', 'round(3.14159, 2)'],
                ['ceil / floor', 'گرد به بالا / پایین', 'ceil(2.1) = 3'],
                ['abs / sqrt / pow', 'قدر مطلق، ریشه، توان', 'sqrt(81) = 9'],
                ['max / min', 'بیشینه / کمینه', 'max(3, 9, 4)'],
                ['intdiv / fmod', 'تقسیم صحیح / باقی‌مانده', 'intdiv(17, 5) = 3'],
                ['number_format', 'قالب‌بندی عدد', '1,234.57'],
                ['deg2rad / rad2deg', 'تبدیل زاویه', '180° = π rad'],
                ['M_PI', 'عدد پی', '3.14159...']
            ]
        },
        code: {
            caption: 'نمونه‌های محاسبات عددی',
            lang: 'php',
            source: String.raw`<?php
echo "Pi: " . round(pi(), 4) . "\n";
echo "Round: " . round(3.6) . "\n";
echo "Ceil: " . ceil(2.1) . ", Floor: " . floor(2.9) . "\n";
echo "Abs: " . abs(-7) . ", Sqrt: " . sqrt(81) . "\n";
echo "Pow: " . pow(2, 10) . "\n";
echo "Max: " . max(3, 9, 4) . ", Min: " . min([3, 9, 4]) . "\n";
echo "Intdiv: " . intdiv(17, 5) . ", Fmod: " . fmod(17, 5) . "\n";
echo "Number format: " . number_format(1234.567, 2) . "\n";
echo "Degrees: " . round(rad2deg(pi()), 0) . "\n";
echo "M_PI defined: " . (defined("M_PI") ? "yes" : "no") . "\n";

$random = mt_rand(1, 10);
echo "Random in range: " . ($random >= 1 && $random <= 10 ? "yes" : "no") . "\n";
$secure = random_int(1, 100);
echo "Secure int in range: " . ($secure >= 1 && $secure <= 100 ? "yes" : "no") . "\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Pi: 3.1416
Round: 4
Ceil: 3, Floor: 2
Abs: 7, Sqrt: 9
Pow: 1024
Max: 9, Min: 3
Intdiv: 3, Fmod: 2
Number format: 1,234.57
Degrees: 180
M_PI defined: yes
Random in range: yes
Secure int in range: yes`
        },
        tip: 'برای کدهای امنیتی، توکن‌ها و انتخاب تصادفی حساس هرگز از rand یا mt_rand استفاده نکنید؛ random_int و random_bytes از منبع تصادفی امن سیستم‌عامل بهره می‌گیرند.'
    }
);
