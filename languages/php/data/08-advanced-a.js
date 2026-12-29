COURSE_LESSONS.push(
    {
        id: 'php-date-time',
        num: '29',
        title: 'PHP Date and Time',
        group: 'PHP Advanced',
        summary: 'PHP توابع و کلاس‌های متنوعی برای قالب‌بندی و محاسبهٔ تاریخ و زمان دارد. توابع date و strtotime برای کارهای سریع و کلاس‌های DateTime و DateTimeImmutable برای کارهای دقیق‌تر با منطقهٔ زمانی و تفاوت زمان‌ها مناسب‌اند.',
        points: [
            'تابع date(format, timestamp) تاریخ را بر اساس قالب دلخواه برمی‌گرداند؛ اگر timestamp حذف شود زمان فعلی استفاده می‌شود.',
            'منطقهٔ زمانی را با date_default_timezone_set یا آرگومان DateTimeZone تنظیم کنید؛ برای ایران Asia/Tehran رایج است.',
            'تابع strtotime رشته‌های تاریخ خوانا مانند "2024-03-15" یا "+10 days" را به timestamp تبدیل می‌کند.',
            'کلاس DateTime امکان تغییر تاریخ با modify، مقایسه و محاسبهٔ فاصله با diff را می‌دهد.',
            'DateTimeImmutable نسخهٔ تغییرناپذیر است و هر تغییر یک شیء جدید برمی‌گرداند؛ برای جلوگیری از تغییر تصادفی مناسب‌تر است.',
            'حروف قالب‌بندی مهم شامل Y (سال چهاررقمی)، m (ماه)، d (روز)، H (ساعت 24 ساعته)، i (دقیقه)، s (ثانیه) و l (نام روز) هستند.',
            'برای ذخیره در پایگاه‌داده معمولاً از قالب استاندارد Y-m-d H:i:s و منطقهٔ زمانی UTC استفاده می‌شود.'
        ],
        table: {
            headers: ['تابع/متد', 'کار', 'نمونه'],
            rows: [
                ['date("Y-m-d")', 'قالب‌بندی تاریخ', '2024-03-15'],
                ['date("H:i:s")', 'قالب‌بندی زمان', '14:30:00'],
                ['strtotime', 'تبدیل رشته به timestamp', 'strtotime("2024-03-15")'],
                ['mktime', 'ساخت timestamp از اجزا', 'mktime(0, 0, 0, 3, 15, 2024)'],
                ['DateTime::modify', 'تغییر تاریخ', '+10 days'],
                ['DateTime::diff', 'فاصلهٔ دو تاریخ', '$diff->days'],
                ['time()', 'timestamp فعلی', 'ثانیه از 1970']
            ]
        },
        code: {
            caption: 'قالب‌بندی و محاسبهٔ تاریخ با تاریخ ثابت',
            lang: 'php',
            source: String.raw`<?php
date_default_timezone_set("Asia/Tehran");

$timestamp = strtotime("2024-03-15 14:30:00");
echo "Date: " . date("Y-m-d", $timestamp) . "\n";
echo "Day: " . date("l", $timestamp) . "\n";
echo "Time: " . date("H:i:s", $timestamp) . "\n";
echo "Formatted: " . date("d/m/Y H:i", $timestamp) . "\n";
echo "Day of year: " . date("z", $timestamp) . "\n";

$date = new DateTime("2024-03-15 14:30:00", new DateTimeZone("Asia/Tehran"));
$date->modify("+10 days");
echo "Plus 10 days: " . $date->format("Y-m-d") . "\n";

$start = new DateTimeImmutable("2024-01-01");
$end = new DateTimeImmutable("2024-03-01");
echo "Diff days: " . $start->diff($end)->days . "\n";
echo "Leap year: " . (date("L", $timestamp) ? "yes" : "no") . "\n";
echo "Days in Feb 2024: " . date("t", strtotime("2024-02-01")) . "\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Date: 2024-03-15
Day: Friday
Time: 14:30:00
Formatted: 15/03/2024 14:30
Day of year: 74
Plus 10 days: 2024-03-25
Diff days: 60
Leap year: yes
Days in Feb 2024: 29`
        },
        tip: 'همیشه منطقهٔ زمانی را صریحاً تنظیم کنید؛ تکیه بر منطقهٔ پیش‌فرض سرور باعث می‌شود ساعت برنامه روی سرورهای مختلف متفاوت باشد.'
    },
    {
        id: 'php-include',
        num: '30',
        title: 'PHP Include',
        group: 'PHP Advanced',
        summary: 'دستورهای include و require کد یک فایل PHP دیگر را داخل فایل جاری قرار می‌دهند و برای شکستن صفحات به بخش‌های مشترک مثل هدر، فوتر و منو استفاده می‌شوند. تفاوت اصلی آن‌ها در رفتار هنگام پیدا نشدن فایل است.',
        points: [
            'include فایل را وارد می‌کند و اگر فایل پیدا نشود هشدار (Warning) می‌دهد و ادامه می‌دهد.',
            'require در صورت پیدا نشدن فایل خطای مهلک (Fatal error) می‌دهد و اجرا متوقف می‌شود.',
            'include_once و require_once از وارد شدن دوبارهٔ همان فایل جلوگیری می‌کنند.',
            'کد فایل واردشده در همان دامنهٔ متغیرهای فایل جاری اجرا می‌شود و به متغیرهای آن دسترسی دارد.',
            'برای مسیر فایل از __DIR__ استفاده کنید تا مسیر به پوشهٔ فعلی اجرای اسکریپت وابسته نباشد.',
            'include مقدار 1 برمی‌گرداند و اگر فایل مقدار return داشته باشد، include آن مقدار را برمی‌گرداند.',
            'از include برای بخش‌های ظاهری و از require برای فایل‌های حیاتی مثل تنظیمات و کلاس‌ها استفاده کنید.'
        ],
        table: {
            headers: ['دستور', 'نبود فایل', 'ورود چندباره'],
            rows: [
                ['include', 'Warning و ادامه', 'مجاز'],
                ['include_once', 'Warning و ادامه', 'فقط یک بار'],
                ['require', 'Fatal error و توقف', 'مجاز'],
                ['require_once', 'Fatal error و توقف', 'فقط یک بار'],
                ['__DIR__', 'مسیر پوشهٔ فایل', 'مسیر امن‌تر'],
                ['return در فایل', 'مقدار برگشتی include', 'الگوی تنظیمات']
            ]
        },
        code: {
            caption: 'ساخت صفحه با include (فایل header.php یک هدر ساده دارد)',
            lang: 'php',
            source: String.raw`<?php
// header.php contains: <header><h1>LearnProgramming</h1></header>
include __DIR__ . "/header.php";
?>
<main>
    <p>About page</p>
</main>
<?php
include_once __DIR__ . "/footer.php";
echo "Included once: " . (include_once __DIR__ . "/header.php") . "\n";
?>`
        },
        extra: {
            caption: 'خروجی (با فرض اینکه footer.php شامل <footer>PHP Course</footer> است)',
            lang: 'text',
            source: String.raw`<header><h1>LearnProgramming</h1></header>
<main>
    <p>About page</p>
</main>
<footer>PHP Course</footer>
Included once: 1`
        },
        tip: 'برای جلوگیری از تزریق مسیر و خطاهای امنیتی، نام فایل را از ورودی کاربر در include قرار ندهید و مسیرها را با __DIR__ بسازید.'
    },
    {
        id: 'php-file-handling',
        num: '31',
        title: 'PHP File Handling',
        group: 'PHP Advanced',
        summary: 'PHP برای خواندن، نوشتن، بررسی و مدیریت فایل‌ها توابع زیادی دارد. توابع سطح بالا مانند file_get_contents و file_put_contents برای کارهای ساده کافی‌اند و توابع stream مانند fopen و fwrite برای کنترل دقیق‌تر روی فایل و حافظه مناسب‌ترند.',
        points: [
            'قبل از کار با فایل با file_exists، is_file و is_readable یا is_writable وضعیت آن را بررسی کنید.',
            'fopen فایل را با یک حالت (mode) باز می‌کند و یک resource برمی‌گرداند؛ در خطا false می‌دهد.',
            'حالت‌های اصلی عبارت‌اند از r (خواندن)، w (نوشتن و پاک کردن قبلی)، a (افزودن به انتها)، x (ساخت فایل جدید) و + برای خواندن و نوشتن هم‌زمان.',
            'filesize اندازهٔ فایل بر حسب بایت، unlink حذف، copy کپی و rename تغییر نام یا جابه‌جایی انجام می‌دهد.',
            'برای مسیر فایل‌های ذخیره‌شده از __DIR__ استفاده کنید و مراقب دسترسی نوشتن وب‌سرور به پوشه باشید.',
            'توابع فایل نسبت به دستورهای سیستمی مثل shell_exec امن‌ترند، اما مسیرهای ورودی کاربر باید اعتبارسنجی شوند.'
        ],
        table: {
            headers: ['حالت', 'خواندن', 'نوشتن', 'نکته'],
            rows: [
                ['r', 'بله', 'خیر', 'فایل باید وجود داشته باشد'],
                ['r+', 'بله', 'بله', 'نوشتن از ابتدا بدون پاک کردن'],
                ['w', 'خیر', 'بله', 'فایل جدید یا پاک شدن فایل قبلی'],
                ['a', 'خیر', 'بله', 'نوشتن در انتهای فایل'],
                ['a+', 'بله', 'بله', 'خواندن و افزودن'],
                ['x', 'خیر', 'بله', 'اگر فایل باشد خطا می‌دهد']
            ]
        },
        code: {
            caption: 'بررسی، کپی، تغییر نام و حذف فایل',
            lang: 'php',
            source: String.raw`<?php
$file = "handling-demo.txt";
$copy = "handling-copy.txt";
$renamed = "handling-renamed.txt";

file_put_contents($file, "Hello file\n");

echo "Exists: " . (file_exists($file) ? "yes" : "no") . "\n";
echo "Is file: " . (is_file($file) ? "yes" : "no") . "\n";
echo "Size: " . filesize($file) . "\n";

copy($file, $copy);
echo "Copy exists: " . (file_exists($copy) ? "yes" : "no") . "\n";

rename($copy, $renamed);
echo "Renamed exists: " . (file_exists($renamed) ? "yes" : "no") . "\n";

unlink($file);
unlink($renamed);
echo "After cleanup: " . (file_exists($file) ? "yes" : "no") . "\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Exists: yes
Is file: yes
Size: 11
Copy exists: yes
Renamed exists: yes
After cleanup: no`
        },
        tip: 'در محیط اشتراکی و وب، دسترسی فایل را محدود کنید و فایل‌های حساس مانند تنظیمات را بیرون از پوشهٔ عمومی وب‌سرور یا با محافظت htaccess قرار دهید.'
    },
    {
        id: 'php-file-open-read',
        num: '32',
        title: 'PHP File Open/Read',
        group: 'PHP Advanced',
        summary: 'برای خواندن فایل می‌توان از توابع stream مانند fopen، fgets و fread استفاده کرد یا از توابع ساده‌تر مانند file_get_contents و file بهره برد. انتخاب روش به حجم فایل و اینکه می‌خواهیم کل فایل را یک‌جا بخوانیم یا خط‌به‌خط، بستگی دارد.',
        points: [
            'fopen($path, "r") فایل را برای خواندن باز می‌کند و باید در پایان با fclose بسته شود.',
            'fgets یک خط از فایل را تا رسیدن به خط جدید یا پایان فایل برمی‌گرداند.',
            'fread($handle, $length) تعداد مشخصی بایت می‌خواند و برای فایل‌های دودویی مناسب است.',
            'file_get_contents کل فایل را به‌صورت یک رشته برمی‌گرداند و برای فایل‌های کوچک و متوسط ساده‌ترین گزینه است.',
            'تابع file فایل را به‌صورت آرایه‌ای از خطوط برمی‌گرداند و پرچم‌هایی مثل FILE_IGNORE_NEW_LINES دارد.',
            'تابع feof بررسی می‌کند به انتهای فایل رسیده‌ایم یا نه و readfile فایل را مستقیم به خروجی می‌نویسد.',
            'در خطا باید بررسی کنید که fopen مقدار false برنگردانده باشد و پیام خطای مناسبی نمایش دهید.'
        ],
        table: {
            headers: ['تابع', 'خروجی', 'کاربرد'],
            rows: [
                ['fopen', 'resource یا false', 'باز کردن فایل'],
                ['fgets', 'یک خط', 'خواندن خط‌به‌خط'],
                ['fread', 'بایت‌های خوانده‌شده', 'فایل دودویی یا حجم مشخص'],
                ['fclose', 'true/false', 'بستن فایل'],
                ['file_get_contents', 'رشته یا false', 'کل فایل یک‌جا'],
                ['file', 'آرایهٔ خطوط', 'پیمایش سریع خطوط'],
                ['readfile', 'تعداد بایت', 'ارسال فایل به خروجی']
            ]
        },
        code: {
            caption: 'خواندن فایل به چند روش',
            lang: 'php',
            source: String.raw`<?php
$file = "read-demo.txt";
file_put_contents($file, "Line one\nLine two\nLine three\n");

$handle = fopen($file, "r");
if ($handle === false) {
    echo "Cannot open file\n";
    exit(1);
}

echo "First line: " . trim(fgets($handle)) . "\n";
$rest = stream_get_contents($handle);
echo "Rest:\n" . $rest;
fclose($handle);

echo "Lines:\n";
$lines = file($file, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
foreach ($lines as $index => $line) {
    echo ($index + 1) . ": $line\n";
}

echo "Whole file length: " . strlen(file_get_contents($file)) . "\n";

unlink($file);
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`First line: Line one
Rest:
Line two
Line three
Lines:
1: Line one
2: Line two
3: Line three
Whole file length: 29`
        },
        tip: 'هرگز با فایل‌های بسیار بزرگ یک‌جا با file_get_contents کار نکنید؛ خواندن تکه‌تکه با fread یا پیمایش خطی با fgets مصرف حافظه را کنترل می‌کند.'
    },
    {
        id: 'php-file-create-write',
        num: '33',
        title: 'PHP File Create/Write',
        group: 'PHP Advanced',
        summary: 'برای ساخت یا نوشتن فایل از fopen با حالت نوشتن و سپس fwrite استفاده می‌کنیم. انتخاب درست حالت (w برای بازنویسی، a برای افزودن، x برای ساخت فایل جدید) تعیین می‌کند که محتوای قبلی فایل از بین برود یا به انتهای آن اضافه شود.',
        points: [
            'حالت w فایل را برای نوشتن باز می‌کند؛ اگر فایل وجود داشته باشد محتوای آن را پاک می‌کند و اگر نباشد آن را می‌سازد.',
            'حالت a فایل را برای افزودن باز می‌کند و نوشته‌ها به انتهای فایل اضافه می‌شوند.',
            'حالت x فایل جدید می‌سازد و اگر فایل از قبل وجود داشته باشد خطا برمی‌گرداند.',
            'fwrite تعداد بایت‌های نوشته‌شده را برمی‌گرداند و در خطا false یا مقدار کمتر ممکن است برگرداند.',
            'file_put_contents یک میان‌بر برای نوشتن کل داده است و با پرچم FILE_APPEND به انتهای فایل اضافه می‌کند.',
            'برای جلوگیری از تداخل هم‌زمان چند درخواست، نوشتن را با flock قفل کنید یا از پرچم LOCK_EX استفاده نمایید.',
            'پس از اتمام کار، fclose را صدا بزنید تا بافر نوشته شود و منبع آزاد گردد.'
        ],
        table: {
            headers: ['روش', 'رفتار', 'مناسب برای'],
            rows: [
                ['fopen("w")', 'پاک کردن و نوشتن', 'ساخت فایل تازه'],
                ['fopen("a")', 'افزودن به انتها', 'لاگ و دفترچه'],
                ['fopen("x")', 'فقط فایل جدید', 'جلوگیری از بازنویسی'],
                ['file_put_contents', 'نوشتن کامل', 'داده‌های کوچک'],
                ['FILE_APPEND', 'افزودن با یک تابع', 'لاگ‌های ساده'],
                ['flock / LOCK_EX', 'قفل فایل', 'نوشتن هم‌زمان']
            ]
        },
        code: {
            caption: 'ساخت فایل، افزودن و بازنویسی',
            lang: 'php',
            source: String.raw`<?php
$file = "notes.txt";

$handle = fopen($file, "w");
if ($handle === false) {
    echo "Cannot create file\n";
    exit(1);
}
fwrite($handle, "First line\n");
fwrite($handle, "Second line\n");
fclose($handle);

echo "Created: " . (file_exists($file) ? "yes" : "no") . "\n";
echo "Size: " . filesize($file) . "\n";

$append = fopen($file, "a");
fwrite($append, "Third line\n");
fclose($append);

echo "After append:\n" . file_get_contents($file);

file_put_contents($file, "Replaced\n");
echo "After overwrite: " . trim(file_get_contents($file)) . "\n";

unlink($file);
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Created: yes
Size: 23
After append:
First line
Second line
Third line
After overwrite: Replaced`
        },
        tip: 'اگر فقط می‌خواهید داده‌ای به فایل اضافه شود حتماً از حالت a یا FILE_APPEND استفاده کنید؛ حالت w محتوای قبلی را بی‌صدا از بین می‌برد.'
    },
    {
        id: 'php-file-upload',
        num: '34',
        title: 'PHP File Upload',
        group: 'PHP Advanced',
        summary: 'آپلود فایل در PHP با فرم multipart/form-data انجام می‌شود و فایل موقتاً در سرور ذخیره می‌گردد. اسکریپت PHP باید خطا را بررسی کند، اندازه و نوع فایل را محدود کند، نام امن بسازد و فایل را با move_uploaded_file به مقصد نهایی منتقل نماید.',
        points: [
            'فرم آپلود باید ویژگی enctype="multipart/form-data" داشته باشد و متد آن POST باشد.',
            'اطلاعات فایل در آرایهٔ $_FILES با کلیدهای name، type، tmp_name، error و size قرار می‌گیرد.',
            'مقدار error را با UPLOAD_ERR_OK مقایسه کنید و خطاهای UPLOAD_ERR_INI_SIZE، UPLOAD_ERR_FORM_SIZE و UPLOAD_ERR_NO_FILE را جداگانه بررسی کنید.',
            'نوع فایل را به نوع اعلامی مرورگر اعتماد نکنید؛ با mime_content_type یا finfo روی فایل موقت بررسی کنید.',
            'اندازهٔ فایل را با محدودیت مشخص بررسی کنید و نام نهایی را تصادفی بسازید تا نام کاربر مسیر یا پسوند خطرناک ایجاد نکند.',
            'برای انتقال فایل از move_uploaded_file استفاده کنید، نه rename، تا فقط فایل‌های آپلودشدهٔ معتبر منتقل شوند.',
            'محدودیت‌های php.ini شامل upload_max_filesize، post_max_size و file_uploads است و پوشهٔ مقصد باید قابل نوشتن باشد.'
        ],
        table: {
            headers: ['کلید $_FILES', 'مقدار', 'نمونه'],
            rows: [
                ['name', 'نام اصلی فایل', 'report.pdf'],
                ['type', 'MIME اعلامی مرورگر', 'application/pdf'],
                ['tmp_name', 'مسیر فایل موقت', '/tmp/phpXyz'],
                ['error', 'کد خطا', 'UPLOAD_ERR_OK'],
                ['size', 'اندازه به بایت', '102400'],
                ['UPLOAD_ERR_INI_SIZE', 'بزرگ‌تر از upload_max_filesize', 'کد 1'],
                ['UPLOAD_ERR_NO_FILE', 'فایلی انتخاب نشده', 'کد 4']
            ]
        },
        code: {
            caption: 'فرم آپلود و بررسی امن فایل',
            lang: 'php',
            source: String.raw`<?php
if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $file = $_FILES["document"] ?? null;

    if (!$file || $file["error"] !== UPLOAD_ERR_OK) {
        echo "Upload failed\n";
    } elseif ($file["size"] > 2 * 1024 * 1024) {
        echo "File is too large\n";
    } else {
        $allowed = [
            "image/jpeg" => "jpg",
            "image/png" => "png",
            "application/pdf" => "pdf",
        ];
        $mime = mime_content_type($file["tmp_name"]);

        if (!isset($allowed[$mime])) {
            echo "File type is not allowed\n";
        } else {
            $name = bin2hex(random_bytes(8)) . "." . $allowed[$mime];
            $uploadDir = __DIR__ . "/uploads";

            if (!is_dir($uploadDir)) {
                mkdir($uploadDir, 0755, true);
            }

            $target = $uploadDir . "/" . $name;
            if (move_uploaded_file($file["tmp_name"], $target)) {
                echo "Uploaded: $name\n";
            } else {
                echo "Could not save file\n";
            }
        }
    }
}
?>
<form method="post" enctype="multipart/form-data">
    <input type="file" name="document">
    <button type="submit">Upload</button>
</form>`
        },
        extra: {
            caption: 'خروجی در صورت آپلود فایلی غیرمجاز مانند script.exe',
            lang: 'text',
            source: String.raw`File type is not allowed`
        },
        tip: 'فایل‌های آپلودی را هرگز با نام اصلی و پسوند دلخواه در پوشهٔ اجراپذیر ذخیره نکنید؛ نام تصادفی و پسوند مجاز از حملات اجرای کد جلوگیری می‌کند.'
    },
    {
        id: 'php-cookies',
        num: '35',
        title: 'PHP Cookies',
        group: 'PHP Advanced',
        summary: 'کوکی‌ها داده‌های کوچکی هستند که سرور در مرورگر کاربر ذخیره می‌کند و در درخواست‌های بعدی به سرور بازمی‌گردند. از کوکی‌ها برای نگه‌داشتن تنظیمات ساده مانند زبان، تم یا شناسهٔ نشست استفاده می‌شود.',
        points: [
            'کوکی با setcookie(name, value, options) تنظیم می‌شود و باید پیش از هر خروجی HTML فراخوانی شود.',
            'پس از تنظیم، مقدار کوکی در درخواست بعدی در آرایهٔ $_COOKIE قابل خواندن است.',
            'گزینه‌های مهم شامل expires، path، domain، secure، httponly و samesite هستند.',
            'برای حذف کوکی آن را با مقدار خالی و زمان انقضای گذشته دوباره تنظیم کنید.',
            'پرچم httponly جلوی دسترسی جاوااسکریپت به کوکی را می‌گیرد و secure کوکی را فقط روی HTTPS می‌فرستد.',
            'کوکی‌ها در سمت کاربر قابل مشاهده، تغییر و حذف هستند؛ بنابراین داده‌های حساس یا اطلاعات مجوز را در آن‌ها ذخیره نکنید.',
            'حجم هر کوکی حدود 4 کیلوبایت است و مرورگرها تعداد محدودی کوکی نگه می‌دارند.'
        ],
        table: {
            headers: ['گزینه', 'کار', 'نمونه'],
            rows: [
                ['expires', 'زمان انقضا', 'time() + 3600'],
                ['path', 'مسیر ارسال کوکی', '"/"'],
                ['domain', 'دامنه', 'example.com'],
                ['secure', 'فقط HTTPS', 'true'],
                ['httponly', 'مخفی از JavaScript', 'true'],
                ['samesite', 'محافظت CSRF', '"Lax" یا "Strict"']
            ]
        },
        code: {
            caption: 'تنظیم، خواندن و حذف کوکی',
            lang: 'php',
            source: String.raw`<?php
$cookieName = "theme";

if (isset($_GET["set"])) {
    setcookie($cookieName, "dark", [
        "expires" => time() + 3600,
        "path" => "/",
        "httponly" => true,
        "samesite" => "Lax",
    ]);
    echo "Cookie set\n";
} elseif (isset($_GET["delete"])) {
    setcookie($cookieName, "", [
        "expires" => time() - 3600,
        "path" => "/",
    ]);
    echo "Cookie deleted\n";
} elseif (isset($_COOKIE[$cookieName])) {
    echo "Theme: " . htmlspecialchars($_COOKIE[$cookieName]) . "\n";
} else {
    echo "Theme: light (default)\n";
}
?>`
        },
        extra: {
            caption: 'خروجی درخواست اول و پس از تنظیم و بازخوانی',
            lang: 'text',
            source: String.raw`Theme: light (default)
Cookie set
Theme: dark
Cookie deleted`
        },
        tip: 'برای داده‌های حساس و اطلاعات ورود کاربر از Session استفاده کنید، نه Cookie؛ کوکی فقط شناسهٔ نشست را نگه می‌دارد و بقیهٔ داده در سرور می‌ماند.'
    }
);
