COURSE_LESSONS.push(
    {
        id: 'php-examples',
        num: '81',
        title: 'PHP Examples',
        group: 'PHP Examples and Learning Resources',
        summary: 'این درس چند نمونهٔ کوتاه و کاربردی PHP را از مفاهیم مختلف دوره کنار هم می‌آورد: چاپ متن، متغیر و محاسبه، شرط، حلقه، تابع، آرایه و پردازش فرم. هدف این است که الگوهای پرکاربرد را یک‌جا ببینید و بتوانید آن‌ها را در تمرین‌های خود تغییر دهید.',
        points: [
            'برای شروع یک فایل PHP را با <?php باز کنید و دستورها را با ; تمام کنید.',
            'برای چاپ متن و مقدار متغیر از echo استفاده کنید؛ در رشتهٔ دو نقل‌قولی متغیرها تفسیر می‌شوند.',
            'شرط‌ها با if/elseif/else و حلقه‌ها با for و foreach نوشته می‌شوند.',
            'توابع مقدار را با return برمی‌گردانند و آرایه‌ها با array_map، array_filter و implode پردازش می‌شوند.',
            'برای امنیت خروجی HTML از htmlspecialchars و برای کار با UTF-8 از توابع mb_* استفاده کنید.',
            'هر مثال را در فایل جدا اجرا کنید و خروجی را با انتظار خود مقایسه نمایید.',
            'سعی کنید هر نمونه را تغییر دهید؛ مثلاً شرط‌ها، داده‌ها یا قالب خروجی را عوض کنید تا یادگیری تثبیت شود.'
        ],
        table: {
            headers: ['موضوع', 'تابع/ساختار کلیدی', 'کاربرد'],
            rows: [
                ['چاپ', 'echo', 'نمایش متن و متغیر'],
                ['شرط', 'if / elseif / else', 'انتخاب مسیر'],
                ['حلقه', 'for / foreach', 'تکرار روی داده'],
                ['تابع', 'function', 'بازاستفاده از منطق'],
                ['آرایه', 'array_map / implode', 'تبدیل و اتصال'],
                ['امنیت خروجی', 'htmlspecialchars', 'جلوگیری از XSS']
            ]
        },
        code: {
            caption: 'چند مثال کوتاه در یک اسکریپت',
            lang: 'php',
            source: String.raw`<?php
function formatPrice(float $amount): string
{
    return number_format($amount, 2) . " USD";
}

$name = "Sara";
$scores = [18, 15, 20, 12];

echo "Hello, $name\n";

$total = array_sum($scores);
$average = $total / count($scores);
echo "Total: $total, Average: " . number_format($average, 2) . "\n";

$passed = array_filter($scores, fn($score) => $score >= 15);
echo "Passed: " . count($passed) . " of " . count($scores) . "\n";

$prices = [12.5, 7.25, 30];
$formatted = array_map("formatPrice", $prices);
echo implode(", ", $formatted) . "\n";

foreach (["PHP", "MySQL", "AJAX"] as $index => $topic) {
    echo ($index + 1) . ". $topic\n";
}

$safe = htmlspecialchars("<b>Safe</b>", ENT_QUOTES, "UTF-8");
echo "Escaped: $safe\n";

$grade = match (true) {
    $average >= 18 => "A",
    $average >= 15 => "B",
    default => "C",
};
echo "Grade: $grade\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Hello, Sara
Total: 65, Average: 16.25
Passed: 3 of 4
12.50 USD, 7.25 USD, 30.00 USD
1. PHP
2. MySQL
3. AJAX
Escaped: &lt;b&gt;Safe&lt;/b&gt;
Grade: B`
        },
        tip: 'برای یادگیری مؤثر، مثال‌ها را فقط نخوانید؛ داده‌ها و شرط‌ها را تغییر دهید و پیش‌بینی کنید خروجی چه می‌شود و سپس با اجرای واقعی بررسی کنید.'
    },
    {
        id: 'php-compiler',
        num: '82',
        title: 'PHP Compiler',
        group: 'PHP Examples and Learning Resources',
        summary: 'PHP یک زبان تفسیری است و معمولاً کد آن را با مفسر PHP اجرا می‌کنیم، نه با کامپایلر سنتی. ابزار خط فرمان php برای بررسی نحو، اجرای اسکریپت و اجرای سرور توسعهٔ داخلی به کار می‌رود و در محیط واقعی وب‌سرورهایی مانند Apache یا Nginx و PHP-FPM کد را اجرا می‌کنند.',
        points: [
            'بررسی نسخه با php -v انجام می‌شود و ماژول‌های فعال با php -m دیده می‌شوند.',
            'برای بررسی خطای نحوی بدون اجرا از php -l filename.php استفاده کنید.',
            'اجرای اسکریپت در CLI با php filename.php انجام می‌شود.',
            'برای تست سریع وب می‌توان سرور داخلی را با php -S localhost:8000 -t public اجرا کرد؛ این سرور فقط برای توسعه است.',
            'در XAMPP پوشهٔ htdocs به‌طور پیش‌فرض ریشهٔ وب است و آدرس محلی با http://localhost/... باز می‌شود.',
            'در محیط تولید از OPcache و PHP-FPM یا mod_php استفاده می‌شود و کد باید با نسخهٔ PHP سرور سازگار باشد.',
            'برای کدهای چندفایلی و کتابخانه‌ها از Composer برای بارگذاری خودکار استفاده می‌شود، اما برای تمرین‌های این دوره نیازی به آن نیست.'
        ],
        table: {
            headers: ['فرمان', 'کار', 'نمونه'],
            rows: [
                ['php -v', 'نمایش نسخه', 'PHP 8.5.13'],
                ['php -m', 'فهرست افزونه‌ها', 'mysqli، pdo_mysql'],
                ['php -l file.php', 'بررسی نحو', 'No syntax errors'],
                ['php file.php', 'اجرای اسکریپت', 'خروجی CLI'],
                ['php -S localhost:8000', 'سرور توسعه', 'فقط برای تست محلی'],
                ['php -i', 'اطلاعات پیکربندی', 'php.ini و افزونه‌ها']
            ]
        },
        code: {
            caption: 'اسکریپت بررسی محیط اجرای PHP',
            lang: 'php',
            source: String.raw`<?php
echo "PHP version: " . PHP_VERSION . "\n";
echo "SAPI: " . PHP_SAPI . "\n";
echo "OS family: " . PHP_OS_FAMILY . "\n";

$required = ["json", "mbstring", "mysqli", "pdo_mysql", "SimpleXML", "DOM"];
foreach ($required as $extension) {
    echo str_pad($extension, 12) . ": " . (extension_loaded($extension) ? "loaded" : "missing") . "\n";
}

echo "Max upload size: " . ini_get("upload_max_filesize") . "\n";
echo "Memory limit: " . ini_get("memory_limit") . "\n";

echo "Syntax check example complete.\n";
?>`
        },
        extra: {
            caption: 'خروجی نمونه در CLI با XAMPP',
            lang: 'text',
            source: String.raw`PHP version: 8.5.13
SAPI: cli
OS family: Windows
json        : loaded
mbstring    : loaded
mysqli      : loaded
pdo_mysql   : loaded
SimpleXML   : loaded
DOM         : loaded
Max upload size: 40M
Memory limit: 128M
Syntax check example complete.`
        },
        tip: 'پیش از استقرار کد روی سرور، همان نسخهٔ PHP سرور را روی ماشین خود تست کنید و با php -l همهٔ فایل‌های تغییرکرده را بررسی نمایید؛ تفاوت نسخه می‌تواند خطاهای ناگهانی ایجاد کند.'
    },
    {
        id: 'php-quiz',
        num: '83',
        title: 'PHP Quiz',
        group: 'PHP Examples and Learning Resources',
        summary: 'آزمون‌های کوتاه به تثبیت مفاهیم پایه کمک می‌کنند. در این درس چند پرسش چهارگزینه‌ای از مباحث اصلی دوره همراه با پاسخ و توضیح می‌بینید و سپس یک نمونهٔ اسکریپت خودارزیابی ساده اجرا می‌کنید.',
        points: [
            'جاوااسکریپت در مرورگر اجرا می‌شود، اما PHP در سرور اجرا می‌شود و خروجی HTML به مرورگر می‌فرستد.',
            'متغیر در PHP با $ شروع می‌شود و نام آن به بزرگی و کوچکی حروف حساس است.',
            'عملگر === برابری مقدار و نوع را هم‌زمان بررسی می‌کند و برای مقایسهٔ امن‌تر مناسب است.',
            'آرایه در PHP می‌تواند عددی، انجمنی یا چندبعدی باشد و با array و [] ساخته می‌شود.',
            'برای اتصال به MySQL باید از prepared statement استفاده کرد تا تزریق SQL جلوگیری شود.',
            'نشست‌ها (Session) داده را سمت سرور نگه می‌دارند و شناسهٔ نشست در کوکی مرورگر قرار می‌گیرد.',
            'پاسخ درست به پرسش‌های این درس: ۱) ب، ۲) ج، ۳) الف، ۴) د، ۵) ب.'
        ],
        table: {
            headers: ['شماره', 'پرسش', 'گزینه‌ها', 'پاسخ'],
            rows: [
                ['1', 'PHP در کجا اجرا می‌شود؟', 'الف) مرورگر  ب) سرور  ج) پایگاه‌داده', 'ب'],
                ['2', 'کدام نام متغیر معتبر است؟', 'الف) 1name  ب) $1name  ج) $_name  د) name$', 'ج'],
                ['3', 'خروجی echo 2 . "3" چیست؟', 'الف) 23  ب) 5  ج) خطا', 'الف'],
                ['4', 'کدام برای جلوگیری از SQL Injection است؟', 'الف) htmlspecialchars  ب) trim  ج) json_encode  د) prepared statement', 'د'],
                ['5', 'کدام داده را سمت سرور نگه می‌دارد؟', 'الف) Cookie  ب) Session  ج) localStorage', 'ب']
            ]
        },
        code: {
            caption: 'اسکریپت خودارزیابی با آرایهٔ پرسش‌ها',
            lang: 'php',
            source: String.raw`<?php
$answers = [
    ["question" => "PHP runs on the server?", "correct" => true],
    ["question" => "=== checks value and type?", "correct" => true],
    ["question" => "include stops execution if file is missing?", "correct" => false],
    ["question" => "Prepared statements help prevent SQL injection?", "correct" => true],
    ["question" => "Sessions are stored in the browser?", "correct" => false],
];

// پاسخ‌های کاربر: true یعنی درست، false یعنی نادرست
$userAnswers = [true, true, true, true, true];

$score = 0;
foreach ($answers as $index => $item) {
    $correct = $userAnswers[$index] === $item["correct"];
    if ($correct) {
        $score++;
    }
    echo ($index + 1) . ". " . $item["question"] . " -> " . ($correct ? "correct" : "wrong") . "\n";
}

$percent = round($score / count($answers) * 100);
echo "Score: $score/" . count($answers) . " ($percent%)\n";
?>`
        },
        extra: {
            caption: 'خروجی با پنج پاسخ درست',
            lang: 'text',
            source: String.raw`1. PHP runs on the server? -> correct
2. === checks value and type? -> correct
3. include stops execution if file is missing? -> wrong
4. Prepared statements help prevent SQL injection? -> correct
5. Sessions are stored in the browser? -> wrong
Score: 3/5 (60%)`
        },
        tip: 'پس از هر آزمون، پاسخ‌های غلط را در دفترچهٔ خطاها بنویسید و همان مبحث را دوباره تمرین کنید؛ مرور هدفمند خطاها سریع‌تر از خواندن دوبارهٔ کل درس است.'
    },
    {
        id: 'php-exercises',
        num: '84',
        title: 'PHP Exercises',
        group: 'PHP Examples and Learning Resources',
        summary: 'تمرین‌ها مهارت نوشتن کد را تثبیت می‌کنند. در این درس چند تمرین پایه از متغیرها، شرط‌ها، حلقه‌ها، توابع و آرایه‌ها همراه با راهنمای حل و یک نمونه پاسخ کامل می‌بینید.',
        points: [
            'تمرین ۱: برنامه‌ای بنویسید که دو عدد را جمع کند و اگر نتیجه بزرگ‌تر از 100 بود پیام مناسب نمایش دهد.',
            'تمرین ۲: اعداد 1 تا 20 را چاپ کنید و به‌جای مضارب 3 کلمه Fizz و به‌جای مضارب 5 کلمه Buzz و برای هر دو FizzBuzz بنویسید.',
            'تمرین ۳: تابعی بنویسید که یک رشته بگیرد و تعداد حروف صدادار انگلیسی آن را برگرداند.',
            'تمرین ۴: از آرایهٔ نمرات، میانگین، بیشترین و کمترین را حساب کنید و نمرات کمتر از 10 را فیلتر نمایید.',
            'تمرین ۵: یک آرایهٔ انجمنی از نام و سن چند نفر بسازید و آن را بر اساس سن مرتب کنید.',
            'قبل از اجرا خروجی مورد انتظار را روی کاغذ بنویسید و سپس نتیجه را با آن مقایسه کنید.',
            'برای هر تمرین حالت‌های مرزی مانند آرایهٔ خالی، عدد صفر و رشتهٔ خالی را هم آزمایش کنید.'
        ],
        table: {
            headers: ['تمرین', 'مفهوم اصلی', 'نکتهٔ حل'],
            rows: [
                ['جمع دو عدد', 'متغیر و شرط', 'استفاده از if'],
                ['FizzBuzz', 'حلقه و modulo', 'بررسی هم‌زمان % 3 و % 5'],
                ['شمارش صدادار', 'تابع و رشته', 'پیمایش با for یا preg_match_all'],
                ['نمرات', 'آرایه', 'array_sum / max / min / array_filter'],
                ['مرتب‌سازی افراد', 'آرایهٔ انجمنی', 'usort با مقایسهٔ سن']
            ]
        },
        code: {
            caption: 'پاسخ نمونه برای چند تمرین',
            lang: 'php',
            source: String.raw`<?php
// تمرین ۱
function addNumbers(int $a, int $b): void
{
    $sum = $a + $b;
    echo "$a + $b = $sum";
    if ($sum > 100) {
        echo " (greater than 100)";
    }
    echo "\n";
}
addNumbers(40, 70);

// تمرین ۲
$fizz = [];
for ($i = 1; $i <= 15; $i++) {
    if ($i % 3 === 0 && $i % 5 === 0) {
        $fizz[] = "FizzBuzz";
    } elseif ($i % 3 === 0) {
        $fizz[] = "Fizz";
    } elseif ($i % 5 === 0) {
        $fizz[] = "Buzz";
    } else {
        $fizz[] = (string) $i;
    }
}
echo implode(" ", $fizz) . "\n";

// تمرین ۳
function countVowels(string $text): int
{
    return preg_match_all("/[aeiou]/i", $text);
}
echo "Vowels: " . countVowels("Learn PHP") . "\n";

// تمرین ۴
$scores = [18, 9, 14, 7, 20];
echo "Average: " . number_format(array_sum($scores) / count($scores), 2) . "\n";
echo "Max: " . max($scores) . ", Min: " . min($scores) . "\n";
echo "Passed: " . implode(", ", array_filter($scores, fn($s) => $s >= 10)) . "\n";

// تمرین ۵
$people = [
    ["name" => "Sara", "age" => 28],
    ["name" => "Ali", "age" => 22],
    ["name" => "Mina", "age" => 31],
];
usort($people, fn($a, $b) => $a["age"] <=> $b["age"]);
echo implode(", ", array_column($people, "name")) . "\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`40 + 70 = 110 (greater than 100)
1 2 Fizz 4 Buzz Fizz 7 8 Fizz Buzz 11 Fizz 13 14 FizzBuzz
Vowels: 2
Average: 13.60
Max: 20, Min: 7
Passed: 18, 14, 20
Ali, Sara, Mina`
        },
        tip: 'وقتی تمرینی سخت بود، ابتدا آن را به مراحل کوچک‌تر تقسیم کنید و هر مرحله را جدا اجرا کنید؛ سپس مراحل را در یک تابع یا اسکریپت کنار هم قرار دهید.'
    },
    {
        id: 'php-code-challenges',
        num: '85',
        title: 'PHP Code Challenges',
        group: 'PHP Examples and Learning Resources',
        summary: 'چالش‌های کدنویسی از شما می‌خواهند یک مسئلهٔ مشخص را با ورودی و خروجی معین حل کنید. در این درس چند چالش با سطح دشواری متفاوت و یک نمونه راه‌حل با بررسی حالت‌های مرزی می‌بینید.',
        points: [
            'چالش ۱: تابعی بنویسید که بررسی کند آیا یک رشته palindrome است؛ فاصله‌ها و بزرگی حروف را نادیده بگیرد.',
            'چالش ۲: آرایه‌ای از اعداد بگیرید و دومین عدد بزرگ یکتا را برگردانید؛ اگر وجود نداشت null بدهید.',
            'چالش ۳: تابعی بنویسید که تعداد تکرار هر کلمه در یک متن را بشمارد و نتیجه را نزولی برگرداند.',
            'چالش ۴: یک ماشین‌حساب ساده با switch یا match بسازید که عملگرهای +، -، *، / و ÷ بر صفر را مدیریت کند.',
            'چالش ۵: با استفاده از Generator اعداد زوج یک بازه را بدون ساخت آرایهٔ کامل تولید کنید.',
            'در هر چالش ابتدا ورودی‌های مرزی (خالی، تکراری، منفی، صفر) را مشخص کنید و سپس کد را بنویسید.',
            'راه‌حل باید خوانا باشد؛ نام‌گذاری معنادار، تابع‌های کوچک و بررسی نوع ورودی بخشی از کیفیت کد است.'
        ],
        table: {
            headers: ['چالش', 'مفهوم', 'حالت مرزی'],
            rows: [
                ['Palindrome', 'رشته و دو اشاره‌گر', 'رشتهٔ خالی و فاصله‌ها'],
                ['دومین بزرگ یکتا', 'مرتب‌سازی/مجموعه', 'اعداد تکراری یا کمتر از دو مقدار'],
                ['شمارش کلمات', 'آرایه و مرتب‌سازی', 'بزرگی حروف و علائم'],
                ['ماشین‌حساب', 'match و تقسیم', 'تقسیم بر صفر و عملگر ناشناخته'],
                ['اعداد زوج', 'Generator', 'بازهٔ معکوس یا خالی']
            ]
        },
        code: {
            caption: 'راه‌حل نمونه برای چند چالش',
            lang: 'php',
            source: String.raw`<?php
function isPalindrome(string $text): bool
{
    $clean = preg_replace("/[^a-z0-9]/", "", strtolower($text));
    return $clean === strrev($clean);
}
var_dump(isPalindrome("Never odd or even"));

function secondLargest(array $numbers): ?int
{
    $unique = array_values(array_unique($numbers));
    rsort($unique);
    return $unique[1] ?? null;
}
echo "Second largest: " . var_export(secondLargest([5, 9, 9, 2, 7]), true) . "\n";

function wordFrequency(string $text): array
{
    $words = str_word_count(strtolower($text), 1);
    $counts = array_count_values($words);
    arsort($counts);
    return $counts;
}
$freq = wordFrequency("PHP is easy and PHP is fast");
foreach ($freq as $word => $count) {
    echo "$word: $count\n";
}

function calculator(float $a, string $op, float $b): float|string
{
    return match ($op) {
        "+" => $a + $b,
        "-" => $a - $b,
        "*" => $a * $b,
        "/" => $b == 0 ? "Cannot divide by zero" : $a / $b,
        default => "Unknown operator",
    };
}
echo "Calc: " . calculator(10, "*", 3) . "\n";
echo "Divide: " . calculator(10, "/", 0) . "\n";

function evens(int $start, int $end): Generator
{
    for ($i = $start; $i <= $end; $i++) {
        if ($i % 2 === 0) {
            yield $i;
        }
    }
}
echo "Evens: " . implode(", ", iterator_to_array(evens(2, 10), false)) . "\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`bool(true)
Second largest: 7
php: 2
is: 2
easy: 1
and: 1
fast: 1
Calc: 30
Divide: Cannot divide by zero
Evens: 2, 4, 6, 8, 10`
        },
        tip: 'در چالش‌ها فقط به «کار کردن» کد راضی نشوید؛ نام تابع‌ها را روشن انتخاب کنید، مسئولیت‌ها را جدا کنید و برای هر حالت مرزی یک تست کوچک بنویسید.'
    },
    {
        id: 'php-practice-problems',
        num: '86',
        title: 'PHP Practice Problems',
        group: 'PHP Examples and Learning Resources',
        summary: 'مسئله‌های عملی بیشتر شبیه کار واقعی‌اند: باید ورودی را اعتبارسنجی کنید، خطاها را مدیریت نمایید و خروجی خوانا بسازید. این درس چند مسئلهٔ کاربردی مانند اعتبارسنجی کد ملی ساده، محاسبهٔ سبد خرید، گزارش‌گیری از آرایه و پردازش فایل را پیشنهاد می‌دهد.',
        points: [
            'مسئلهٔ ۱: قیمت‌های یک سبد خرید را بگیرید، تخفیف درصدی را اعمال کنید و مالیات را اضافه نمایید؛ ورودی منفی را رد کنید.',
            'مسئلهٔ ۲: از یک آرایهٔ کاربران، کاربران فعال و بالای 18 سال را فیلتر و بر اساس نام مرتب کنید.',
            'مسئلهٔ ۳: یک فایل CSV ساده را بخوانید و جمع ستون عددی را حساب کنید؛ خطاهای فرمت را گزارش دهید.',
            'مسئلهٔ ۴: یک URL کوتاه‌کننده ساده طراحی کنید که کد تصادفی امن بسازد و از تکرار جلوگیری نماید.',
            'مسئلهٔ ۵: شمارندهٔ بازدید روزانه بسازید که داده را در فایل JSON ذخیره کند و هنگام نوشتن قفل بگذارد.',
            'برای هر مسئله، ابتدا قرارداد ورودی و خروجی و خطاها را مشخص کنید و بعد کد را بنویسید.',
            'از توابع کوچک با یک مسئولیت استفاده کنید و منطق را از نمایش جدا نگه دارید تا تست و تغییر آسان‌تر شود.'
        ],
        table: {
            headers: ['مسئله', 'ورودی', 'خروجی/خطاها'],
            rows: [
                ['سبد خرید', 'قیمت‌ها و درصد تخفیف', 'مبلغ نهایی و رد مقدار منفی'],
                ['فیلتر کاربران', 'آرایهٔ کاربران', 'فعال‌های بزرگسال مرتب‌شده'],
                ['جمع CSV', 'فایل CSV', 'جمع ستون و خطای ردیف'],
                ['کوتاه‌کننده', 'URL و طول کد', 'کد یکتا با random_bytes'],
                ['شمارنده بازدید', 'روز جاری', 'JSON امن با flock']
            ]
        },
        code: {
            caption: 'حل مسئلهٔ سبد خرید و گزارش کاربران',
            lang: 'php',
            source: String.raw`<?php
function cartTotal(array $prices, float $discountPercent, float $taxPercent): float
{
    foreach ($prices as $price) {
        if (!is_numeric($price) || $price < 0) {
            throw new InvalidArgumentException("Invalid price");
        }
    }
    $subtotal = array_sum($prices);
    $afterDiscount = $subtotal * (1 - $discountPercent / 100);
    return round($afterDiscount * (1 + $taxPercent / 100), 2);
}

try {
    $total = cartTotal([100, 50, 25], 10, 9);
    echo "Cart total: " . number_format($total, 2) . "\n";
} catch (InvalidArgumentException $e) {
    echo "Error: " . $e->getMessage() . "\n";
}

$users = [
    ["name" => "Sara", "age" => 28, "active" => true],
    ["name" => "Ali", "age" => 17, "active" => true],
    ["name" => "Mina", "age" => 31, "active" => false],
    ["name" => "Reza", "age" => 22, "active" => true],
];

$eligible = array_values(array_filter(
    $users,
    fn($user) => $user["active"] && $user["age"] >= 18
));
usort($eligible, fn($a, $b) => strcmp($a["name"], $b["name"]));
echo "Eligible: " . implode(", ", array_column($eligible, "name")) . "\n";

$code = bin2hex(random_bytes(3));
echo "Short code length: " . strlen($code) . "\n";
echo "Code is valid: " . (preg_match("/^[a-f0-9]{6}$/", $code) ? "yes" : "no") . "\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Cart total: 171.68
Eligible: Reza, Sara
Short code length: 6
Code is valid: yes`
        },
        tip: 'در مسائل واقعی ابتدا اعتبارسنجی ورودی و مدیریت خطا را بنویسید، سپس خروجی را آماده کنید؛ این ترتیب از داده‌های نامعتبر و خطاهای مبهم جلوگیری می‌کند.'
    },
    {
        id: 'php-server',
        num: '87',
        title: 'PHP Server',
        group: 'PHP Examples and Learning Resources',
        summary: 'برای اجرای PHP دو حالت اصلی وجود دارد: سرور داخلی توسعه که با php -S اجرا می‌شود و مناسب تمرین و تست سریع است، و محیط تولید با وب‌سرور Apache یا Nginx و PHP-FPM یا mod_php. درک ریشهٔ وب (Document Root) و تنظیمات php.ini برای اجرای درست ضروری است.',
        points: [
            'سرور داخلی را با php -S localhost:8000 -t public اجرا کنید؛ این سرور تک‌رشته‌ای و فقط برای توسعه است.',
            'در XAMPP، پوشهٔ htdocs ریشهٔ وب است و آدرس http://localhost/LearnProgramming/... به پروژه می‌رسد.',
            'در Apache باید mod_php یا PHP-FPM فعال باشد و فایل index.php به‌عنوان ایندکس شناخته شود.',
            'در Nginx معمولاً درخواست‌های PHP به PHP-FPM با fastcgi_pass فرستاده می‌شوند.',
            'اطلاعات محیط با $_SERVER و متغیرهایی مانند HTTP_HOST، REQUEST_URI، DOCUMENT_ROOT و SERVER_PORT قابل مشاهده است.',
            'در محیط تولید display_errors را خاموش و log_errors را روشن کنید و به کاربر پیام عمومی نشان دهید.',
            'برای مسیرهای تمیز در سرور داخلی می‌توان فایل router.php تعریف کرد و -t را به آن داد؛ در Apache/Nginx از rewrite استفاده کنید.'
        ],
        table: {
            headers: ['محیط', 'فرمان/تنظیم', 'کاربرد'],
            rows: [
                ['توسعه', 'php -S localhost:8000 -t public', 'اجرای سریع محلی'],
                ['XAMPP', 'htdocs + Apache', 'آموزش و پروژه‌های محلی'],
                ['تولید Apache', 'mod_php یا PHP-FPM', 'سایت واقعی'],
                ['تولید Nginx', 'fastcgi_pass به PHP-FPM', 'عملکرد بالا'],
                ['اطلاعات', '$_SERVER["DOCUMENT_ROOT"]', 'ریشهٔ وب'],
                ['خطاها', 'display_errors=Off (تولید)', 'عدم افشای اطلاعات']
            ]
        },
        code: {
            caption: 'بررسی اطلاعات سرور و مسیر سلامت',
            lang: 'php',
            source: String.raw`<?php
// health.php: نمایش اطلاعات عمومی محیط اجرا
header("Content-Type: text/plain; charset=UTF-8");

echo "Method: " . ($_SERVER["REQUEST_METHOD"] ?? "unknown") . "\n";
echo "Host: " . ($_SERVER["HTTP_HOST"] ?? "localhost") . "\n";
echo "URI: " . ($_SERVER["REQUEST_URI"] ?? "/") . "\n";
echo "Port: " . ($_SERVER["SERVER_PORT"] ?? "80") . "\n";
echo "SAPI: " . PHP_SAPI . "\n";
echo "Status: OK\n";
?>`
        },
        extra: {
            caption: 'خروجی درخواست به http://localhost:8000/health.php',
            lang: 'text',
            source: String.raw`Method: GET
Host: localhost:8000
URI: /health.php
Port: 8000
SAPI: cli-server
Status: OK`
        },
        tip: 'سرور داخلی PHP را در معرض اینترنت قرار ندهید؛ برای تولید از Apache/Nginx با تنظیمات امنیتی، HTTPS و PHP-FPM استفاده کنید و از نمایش اطلاعات محیط به کاربران عمومی خودداری نمایید.'
    },
    {
        id: 'php-syllabus',
        num: '88',
        title: 'PHP Syllabus',
        group: 'PHP Examples and Learning Resources',
        summary: 'این دوره ۱۱۷ درس را در ۱۵ گروه پوشش می‌دهد؛ از مبانی نحو و متغیرها تا فرم‌ها، مباحث پیشرفته، شیءگرایی، MySQL، XML، AJAX، تمرین‌ها و مرجع توابع. این درس نقشهٔ راه کامل دوره را نشان می‌دهد تا بدانید هر بخش چه هدفی دارد و چه پیش‌نیازی لازم است.',
        points: [
            'گروه‌های ۱ تا ۷ مبانی زبان را پوشش می‌دهند: نحو، متغیرها، کنترل جریان، حلقه‌ها، توابع، آرایه‌ها، Superglobals، Regex و فرم‌ها.',
            'گروه ۸ مباحث پیشرفتهٔ کاربردی مانند تاریخ، فایل، آپلود، کوکی، نشست، فیلترها، JSON و استثناها را آموزش می‌دهد.',
            'گروه ۹ شیءگرایی را از کلاس و سازنده تا وراثت، اینترفیس، trait، static و namespace پیش می‌برد.',
            'گروه ۱۰ کار با MySQL و کوئری‌های امن با prepared statement را آموزش می‌دهد.',
            'گروه ۱۱ و ۱۲ پردازش XML و تعامل AJAX با PHP را نشان می‌دهند.',
            'گروه ۱۳ تا ۱۵ شامل مثال‌ها، آزمون، تمرین، چالش‌ها، مرجع توابع و منابع تکمیلی است.',
            'پیشنهاد می‌شود گروه‌ها را به ترتیب بخوانید، اما گروه مرجع (۱۵) را می‌توانید هنگام کار روی هر درس باز کنید و به‌عنوان مرجع سریع استفاده نمایید.'
        ],
        table: {
            headers: ['گروه', 'عنوان', 'درس‌ها', 'تمرکز اصلی'],
            rows: [
                ['1', 'PHP Introduction', '1-4', 'نصب، نحو و کامنت'],
                ['2', 'PHP Variables and Data Types', '5-14', 'متغیر، نوع داده، رشته، عدد، عملگر'],
                ['3', 'PHP Conditions and Control Flow', '15-17', 'if، switch، match'],
                ['4', 'PHP Loops', '18', 'حلقه‌ها و break/continue'],
                ['5', 'PHP Functions and Arrays', '19-20', 'توابع و آرایه‌ها'],
                ['6', 'PHP Superglobals and Regular Expressions', '21-23', 'Superglobals و Regex'],
                ['7', 'PHP Forms', '24-28', 'دریافت، اعتبارسنجی و فرم کامل'],
                ['8', 'PHP Advanced', '29-41', 'تاریخ، فایل، نشست، فیلتر، JSON، استثنا'],
                ['9', 'PHP Object-Oriented Programming', '42-55', 'کلاس‌ها، ارث‌بری، اینترفیس، trait'],
                ['10', 'PHP MySQL Database', '56-69', 'اتصال و CRUD امن'],
                ['11', 'PHP XML', '70-74', 'SimpleXML، Expat، DOM'],
                ['12', 'PHP AJAX', '75-80', 'تعامل بدون رفرش با PHP'],
                ['13', 'PHP Examples and Learning Resources', '81-89', 'مثال، تمرین، آزمون، سرور'],
                ['14', 'PHP Certificate', '90', 'جمع‌بندی و مسیر ادامه'],
                ['15', 'PHP Reference', '91-117', 'مرجع گروه‌های توابع']
            ]
        },
        code: {
            caption: 'نمایش خلاصهٔ گروه‌های دوره با PHP',
            lang: 'php',
            source: String.raw`<?php
$syllabus = [
    ["group" => "Introduction", "lessons" => 4],
    ["group" => "Variables and Data Types", "lessons" => 10],
    ["group" => "Conditions and Control Flow", "lessons" => 3],
    ["group" => "Loops", "lessons" => 1],
    ["group" => "Functions and Arrays", "lessons" => 2],
    ["group" => "Superglobals and Regular Expressions", "lessons" => 3],
    ["group" => "Forms", "lessons" => 5],
    ["group" => "Advanced", "lessons" => 13],
    ["group" => "Object-Oriented Programming", "lessons" => 14],
    ["group" => "MySQL Database", "lessons" => 14],
    ["group" => "XML", "lessons" => 5],
    ["group" => "AJAX", "lessons" => 6],
    ["group" => "Examples and Learning Resources", "lessons" => 9],
    ["group" => "Certificate", "lessons" => 1],
    ["group" => "Reference", "lessons" => 27],
];

$total = 0;
foreach ($syllabus as $item) {
    $total += $item["lessons"];
}
echo "Groups: " . count($syllabus) . "\n";
echo "Lessons: $total\n";
echo "First group: " . $syllabus[0]["group"] . "\n";
echo "Last group: " . $syllabus[count($syllabus) - 1]["group"] . "\n";
echo "Reference lessons: " . $syllabus[14]["lessons"] . "\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Groups: 15
Lessons: 117
First group: Introduction
Last group: Reference
Reference lessons: 27`
        },
        tip: 'برای برنامه‌ریزی مطالعه، متن هر گروه را با یک تمرین کوچک تمام کنید و تا وقتی تمرین گروه فعلی را انجام نداده‌اید، به گروه بعد نروید؛ پیشرفت واقعی با تمرین سنجیده می‌شود.'
    },
    {
        id: 'php-study-plan',
        num: '89',
        title: 'PHP Study Plan',
        group: 'PHP Examples and Learning Resources',
        summary: 'یک برنامهٔ مطالعهٔ منظم کمک می‌کند مفاهیم PHP را عمیق یاد بگیرید. این درس یک برنامهٔ هشت‌هفته‌ای پیشنهادی ارائه می‌دهد که مبانی، فرم‌ها، مباحث پیشرفته، شیءگرایی، MySQL و پروژه‌های کوچک را با مرور و تمرین ترکیب می‌کند.',
        points: [
            'هفتهٔ ۱: گروه‌های ۱ تا ۳ (نحو، متغیرها، نوع داده، عملگرها، شرط‌ها) و تمرین روزانهٔ ۳۰ دقیقه.',
            'هفتهٔ ۲: حلقه‌ها، توابع، آرایه‌ها، Superglobals و Regex؛ نوشتن چند اسکریپت کوچک.',
            'هفتهٔ ۳: فرم‌ها، اعتبارسنجی، تاریخ، include و کار با فایل.',
            'هفتهٔ ۴: آپلود، کوکی، نشست، فیلترها، callback، JSON و استثناها با تمرکز بر امنیت.',
            'هفتهٔ ۵: شیءگرایی: کلاس، سازنده، وراثت، اینترفیس، trait و namespace.',
            'هفتهٔ ۶: MySQL و اجرای CRUD کامل با prepared statement.',
            'هفتهٔ ۷: XML و AJAX؛ ساخت یک صفحهٔ تعاملی با endpoint PHP.',
            'هفتهٔ ۸: مرور گروه‌های ۱۳ تا ۱۵، حل تمرین‌ها و ساخت یک پروژهٔ کوچک مانند دفترچه تماس یا مدیریت وظایف.'
        ],
        table: {
            headers: ['هفته', 'موضوع', 'خروجی عملی'],
            rows: [
                ['1', 'مبانی و کنترل جریان', 'ماشین‌حساب ساده'],
                ['2', 'توابع، آرایه و Regex', 'اسکریپت پردازش متن'],
                ['3', 'فرم، تاریخ و فایل', 'فرم تماس با اعتبارسنجی'],
                ['4', 'نشست، JSON و استثنا', 'ورود ساده با session'],
                ['5', 'شیءگرایی', 'کلاس‌های محصول و سفارش'],
                ['6', 'MySQL', 'CRUD امن دفترچه مخاطبین'],
                ['7', 'XML و AJAX', 'جستجوی زنده با JSON'],
                ['8', 'مرور و پروژه', 'پروژهٔ نهایی کوچک']
            ]
        },
        code: {
            caption: 'پیگیری پیشرفت هشت‌هفته‌ای',
            lang: 'php',
            source: String.raw`<?php
$weeks = [
    ["week" => 1, "topic" => "Basics and control flow", "done" => true],
    ["week" => 2, "topic" => "Functions, arrays, regex", "done" => true],
    ["week" => 3, "topic" => "Forms, dates, files", "done" => true],
    ["week" => 4, "topic" => "Sessions, JSON, exceptions", "done" => false],
    ["week" => 5, "topic" => "Object-oriented PHP", "done" => false],
    ["week" => 6, "topic" => "MySQL CRUD", "done" => false],
    ["week" => 7, "topic" => "XML and AJAX", "done" => false],
    ["week" => 8, "topic" => "Review and project", "done" => false],
];

$completed = 0;
foreach ($weeks as $week) {
    $status = $week["done"] ? "done" : "pending";
    if ($week["done"]) {
        $completed++;
    }
    echo "Week " . $week["week"] . ": " . $week["topic"] . " [$status]\n";
}

$percent = round($completed / count($weeks) * 100);
echo "Progress: $completed/" . count($weeks) . " ($percent%)\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Week 1: Basics and control flow [done]
Week 2: Functions, arrays, regex [done]
Week 3: Forms, dates, files [done]
Week 4: Sessions, JSON, exceptions [pending]
Week 5: Object-oriented PHP [pending]
Week 6: MySQL CRUD [pending]
Week 7: XML and AJAX [pending]
Week 8: Review and project [pending]
Progress: 3/8 (38%)`
        },
        tip: 'سرعت برنامه مهم نیست، تداوم مهم است؛ هر روز حتی ۲۰ دقیقه کدنویسی و اجرای واقعی کد بهتر از مطالعهٔ فشرده و بدون تمرین در آخر هفته است.'
    }
);
