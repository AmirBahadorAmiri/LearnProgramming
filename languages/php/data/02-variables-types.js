COURSE_LESSONS.push(
    {
        id: 'php-variables',
        num: '5',
        title: 'PHP Variables',
        group: 'PHP Variables and Data Types',
        summary: 'متغیرها ظرف‌هایی برای نگهداری موقت داده‌ها هستند و در PHP با علامت دلار شروع می‌شوند. نوع متغیر بر اساس مقدار تعیین می‌شود و می‌توان مقدار آن را در طول اجرای برنامه تغییر داد یا از نوعی به نوع دیگر تبدیل کرد.',
        points: [
            'نام متغیر با $ شروع می‌شود و پس از آن حرف یا زیرخط و سپس حرف، رقم یا زیرخط می‌آید.',
            'نام متغیر به بزرگی و کوچکی حروف حساس است: $name و $Name دو متغیر جدا هستند.',
            'متغیرها به نوع خاصی محدود نیستند و مقدار آن‌ها می‌تواند در طول برنامه عوض شود.',
            'متغیر محلی داخل تابع فقط در همان تابع معتبر است و از بیرون دیده نمی‌شود.',
            'برای دسترسی به متغیر بیرون از تابع باید آن را با global اعلام کرد یا از $GLOBALS استفاده کرد.',
            'متغیر static داخل تابع مقدار خود را بین فراخوانی‌های مختلف حفظ می‌کند.',
            'چالش کد: برنامه‌ای بنویسید که نام، سن و شهر یک نفر را در متغیرها ذخیره کند و سن را یک سال افزایش دهد.'
        ],
        table: {
            headers: ['نوع متغیر', 'محل تعریف', 'دسترسی'],
            rows: [
                ['محلی', 'داخل تابع', 'فقط همان تابع'],
                ['سراسری', 'خارج از تابع', 'در کد اصلی'],
                ['global', 'داخل تابع با کلیدواژهٔ global', 'به متغیر سراسری وصل می‌شود'],
                ['static', 'داخل تابع', 'مقدار بین فراخوانی‌ها می‌ماند'],
                ['پارامتر', 'در امضای تابع', 'فقط داخل همان تابع']
            ]
        },
        code: {
            caption: 'تعریف، تغییر و دامنهٔ متغیرها',
            lang: 'php',
            source: String.raw`<?php
$name = "Ali";
$age = 30;
$height = 1.78;
$isStudent = true;

echo "Name: $name\n";
echo "Age: $age\n";
echo "Height: $height\n";
echo "Student: " . ($isStudent ? "yes" : "no") . "\n";

$age = 31;
echo "Updated age: $age\n";

function showLocal()
{
    $name = "Sara";
    echo "Local name: $name\n";
}

showLocal();
echo "Global name: $name\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Name: Ali
Age: 30
Height: 1.78
Student: yes
Updated age: 31
Local name: Sara
Global name: Ali`
        },
        tip: 'نام‌های گویا انتخاب کنید؛ $userAge خواناتر از $a است. همچنین از نام‌های حساس به حروف کوچک و بزرگ به‌صورت هم‌زمان استفاده نکنید تا کد گیج‌کننده نشود.'
    },
    {
        id: 'php-echo-print',
        num: '6',
        title: 'PHP Echo / Print',
        group: 'PHP Variables and Data Types',
        summary: 'برای نمایش خروجی در PHP از echo و print استفاده می‌شود. echo کمی سریع‌تر و انعطاف‌پذیرتر است، می‌تواند چند مقدار را با کاما چاپ کند و مقدار بازگشتی ندارد؛ print مقدار 1 برمی‌گرداند و در عبارت‌ها قابل استفاده است.',
        points: [
            'echo می‌تواند چند عبارت را با کاما چاپ کند: echo "a", "b";',
            'print فقط یک عبارت می‌پذیرد و همیشه مقدار 1 برمی‌گرداند.',
            'هر دو کلمهٔ کلیدی هستند و می‌توان بدون پرانتز از آن‌ها استفاده کرد؛ echo("Hi") و echo "Hi" یکی هستند.',
            'برای چاپ سریع یک متغیر در HTML می‌توان از شکل کوتاه <?= $name ?> استفاده کرد.',
            'echo رشته‌ها، اعداد، نتیجهٔ توابع و مقدار متغیرها را چاپ می‌کند، ولی برای آرایه‌ها به‌جای آن از print_r یا var_dump استفاده کنید.',
            'چالش کد: با echo یک جملهٔ سه‌بخشی بسازید و با print نتیجهٔ یک جمع را چاپ کنید.'
        ],
        table: {
            headers: ['ویژگی', 'echo', 'print'],
            rows: [
                ['تعداد آرگومان', 'چند مقدار با کاما', 'فقط یک مقدار'],
                ['مقدار بازگشتی', 'ندارد', '1'],
                ['سرعت', 'بسیار سریع', 'کمی کندتر'],
                ['استفاده در عبارت', 'خیر', 'بله'],
                ['شکل کوتاه', '<?= $x ?>', 'معادل ندارد']
            ]
        },
        code: {
            caption: 'چاپ با echo و print',
            lang: 'php',
            source: String.raw`<?php
echo "Hello ";
echo "World!\n";

echo "Value: ", 42, "\n";

print "Using print\n";

$result = print "Return value: ";
echo $result . "\n";

$name = "Sara";
?>
<p>Shorthand: <?= $name ?></p>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Hello World!
Value: 42
Using print
Return value: 1
<p>Shorthand: Sara</p>`
        },
        tip: 'برای چاپ داده‌های کاربر در HTML همیشه از htmlspecialchars استفاده کنید تا کد مخرب HTML یا JavaScript به صفحه تزریق نشود.'
    },
    {
        id: 'php-data-types',
        num: '7',
        title: 'PHP Data Types',
        group: 'PHP Variables and Data Types',
        summary: 'PHP از انواع ساده مانند int، float، string، bool و null و انواع مرکب مانند array، object و resource پشتیبانی می‌کند. نوع متغیر را می‌توان با gettype بررسی کرد یا با var_dump هم نوع و هم مقدار و طول را دید.',
        points: [
            'int عدد صحیح است؛ float عدد اعشاری و string دنباله‌ای از نویسه‌هاست.',
            'bool فقط دو مقدار true یا false دارد؛ در خروجی echo مقدار true به 1 و false به رشتهٔ خالی تبدیل می‌شود.',
            'null به معنی نبودن مقدار است و با is_null یا مقایسه با === null بررسی می‌شود.',
            'array می‌تواند مجموعه‌ای از مقادیر با کلید عددی یا رشته‌ای باشد.',
            'object نمونه‌ای از یک کلاس است و resource به منبعی مانند فایل یا اتصال پایگاه‌داده اشاره می‌کند.',
            'تابع gettype نوع را به‌صورت رشته و var_dump نوع و مقدار را با جزئیات چاپ می‌کند.',
            'چالش کد: از هر پنج نوع اصلی یک متغیر بسازید و با var_dump آن‌ها را بررسی کنید.'
        ],
        table: {
            headers: ['نوع', 'نمونه', 'بررسی'],
            rows: [
                ['int', '42', 'is_int($x)'],
                ['float', '3.14', 'is_float($x)'],
                ['string', '"PHP"', 'is_string($x)'],
                ['bool', 'true', 'is_bool($x)'],
                ['null', 'null', 'is_null($x)'],
                ['array', '["a", "b"]', 'is_array($x)']
            ]
        },
        code: {
            caption: 'بررسی نوع داده‌ها',
            lang: 'php',
            source: String.raw`<?php
$int = 42;
$float = 3.14;
$string = "PHP";
$bool = true;
$array = ["a", "b"];
$null = null;

var_dump($int);
var_dump($float);
var_dump($string);
var_dump($bool);
var_dump($array);
var_dump($null);

echo gettype($int) . "\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`int(42)
float(3.14)
string(3) "PHP"
bool(true)
array(2) {
  [0]=>
  string(1) "a"
  [1]=>
  string(1) "b"
}
NULL
integer`
        },
        tip: 'در PHP 8 توابعی مثل is_int و is_string خواناتر از gettype هستند و برای اعتبارسنجی نوع بهتر استفاده می‌شوند.'
    },
    {
        id: 'php-strings',
        num: '8',
        title: 'PHP Strings',
        group: 'PHP Variables and Data Types',
        summary: 'رشته‌ها در PHP با نقل‌قول تک یا دوتایی تعریف می‌شوند و پشتیبانی خوبی از متن فارسی و UTF-8 دارند. توابع متعددی برای طول، جستجو، برش، جایگزینی، اصلاح حروف و حذف فاصله‌های اضافه در دسترس است.',
        points: [
            'رشتهٔ تک‌نقل‌قولی متغیرها را تفسیر نمی‌کند؛ رشتهٔ دوتایی متغیرها و دنباله‌های فرار را تفسیر می‌کند.',
            'strlen طول بایت‌ها را برمی‌گرداند؛ برای طول نویسه‌های فارسی از mb_strlen استفاده کنید.',
            'strtoupper و strtolower حروف لاتین را تغییر می‌دهند، trim فاصله‌های دو سر را حذف می‌کند و str_replace جایگزینی انجام می‌دهد.',
            'substr بخشی از رشته را برمی‌گرداند و strpos محل اولین وقوع را پیدا می‌کند.',
            'در رشته‌های دوتایی می‌توان از \n، \t، \\، \" و \$ استفاده کرد.',
            'برای اتصال رشته‌ها از عملگر نقطه (.) و برای الحاق به متغیر از .= استفاده می‌شود.',
            'چالش کد: رشته‌ای با فاصله‌های اضافه را پاک‌سازی کنید، طول آن را چاپ کنید و یک کلمه را جایگزین کنید.'
        ],
        table: {
            headers: ['تابع', 'کار', 'نمونه'],
            rows: [
                ['strlen', 'طول رشته', 'strlen("PHP") = 3'],
                ['trim', 'حذف فاصله‌ها', 'trim("  Hi  ") = "Hi"'],
                ['str_replace', 'جایگزینی', 'str_replace("a", "b", "cat")'],
                ['substr', 'برش', 'substr("Hello", 1, 3) = "ell"'],
                ['strpos', 'جستجو', 'strpos("Hello", "l") = 2'],
                ['strtoupper', 'حروف بزرگ', 'strtoupper("php") = "PHP"']
            ]
        },
        code: {
            caption: 'کار با رشته‌ها و توابع آن‌ها',
            lang: 'php',
            source: String.raw`<?php
$text = "  Hello PHP World  ";
$trimmed = trim($text);

echo "Original length: " . strlen($text) . "\n";
echo "Trimmed: [$trimmed]\n";
echo "Length: " . strlen($trimmed) . "\n";
echo "Upper: " . strtoupper($trimmed) . "\n";
echo "Lower: " . strtolower($trimmed) . "\n";
echo "Position of PHP: " . strpos($trimmed, "PHP") . "\n";
echo "Replace: " . str_replace("World", "Sara", $trimmed) . "\n";
echo "Slice: " . substr($trimmed, 6, 3) . "\n";
echo "Reversed: " . strrev($trimmed) . "\n";
echo "Word count: " . str_word_count($trimmed) . "\n";
echo "Escaped: \"PHP\"\n";
echo "Path: C:\\xampp\\htdocs\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Original length: 19
Trimmed: [Hello PHP World]
Length: 15
Upper: HELLO PHP WORLD
Lower: hello php world
Position of PHP: 6
Replace: Hello PHP Sara
Slice: PHP
Reversed: dlroW PHP olleH
Word count: 3
Escaped: "PHP"
Path: C:\xampp\htdocs`
        },
        tip: 'برای متن‌های چندبایتی مانند فارسی از توابع mb_ مانند mb_strlen، mb_substr و mb_strtolower استفاده کنید؛ strlen تعداد بایت‌ها را می‌شمارد نه نویسه‌ها.'
    },
    {
        id: 'php-numbers',
        num: '9',
        title: 'PHP Numbers',
        group: 'PHP Variables and Data Types',
        summary: 'PHP دو نوع عددی اصلی دارد: int برای اعداد صحیح و float برای اعداد اعشاری. توابعی مثل is_int، is_float و is_numeric برای بررسی نوع و توابعی مثل floor، ceil و round برای کار با اعداد اعشاری به کار می‌روند.',
        points: [
            'عدد صحیح می‌تواند مثبت، منفی یا صفر باشد و محدودهٔ آن به معماری سیستم بستگی دارد.',
            'عدد اعشاری با نقطه نوشته می‌شود و می‌تواند به شکل نماد علمی مانند 1.5e3 نیز باشد.',
            'از PHP 7.4 به بعد می‌توان برای خوانایی از زیرخط در اعداد استفاده کرد: 9_000_000.',
            'توابع is_int، is_float و is_numeric نوع مقدار را بررسی می‌کنند.',
            'ثابت‌های PHP_INT_MAX و PHP_INT_MIN محدودهٔ اعداد صحیح را نشان می‌دهند.',
            'تبدیل float به int قسمت اعشاری را حذف می‌کند و گرد نمی‌کند؛ مثلاً (int)9.99 برابر 9 است.',
            'چالش کد: عددی اعشاری را بررسی کنید، آن را به int تبدیل کنید و تفاوت floor و int را نشان دهید.'
        ],
        table: {
            headers: ['تابع/ثابت', 'کار', 'نمونه'],
            rows: [
                ['is_int', 'بررسی عدد صحیح', 'is_int(5) = true'],
                ['is_float', 'بررسی عدد اعشاری', 'is_float(2.5) = true'],
                ['is_numeric', 'بررسی عدد یا رشتهٔ عددی', 'is_numeric("42") = true'],
                ['floor / ceil', 'پایین / بالا گرد کردن', 'floor(4.7)=4, ceil(4.2)=5'],
                ['PHP_INT_MAX', 'بزرگ‌ترین عدد صحیح', 'وابسته به معماری'],
                ['is_nan / is_infinite', 'بررسی NaN و بی‌نهایت', 'is_infinite(INF) = true']
            ]
        },
        code: {
            caption: 'انواع عددی و بررسی آن‌ها',
            lang: 'php',
            source: String.raw`<?php
$int = 42;
$float = 3.75;
$negative = -17;
$big = 9_000_000;

echo "Int: $int\n";
echo "Float: $float\n";
echo "Negative: $negative\n";
echo "Big: $big\n";
echo "is_int: " . (is_int($int) ? "yes" : "no") . "\n";
echo "is_float: " . (is_float($float) ? "yes" : "no") . "\n";
echo "is_numeric: " . (is_numeric("123.5") ? "yes" : "no") . "\n";
echo "INF check: " . (is_infinite(INF) ? "yes" : "no") . "\n";
echo "NAN check: " . (is_nan(NAN) ? "yes" : "no") . "\n";
echo "Integer cast: " . (int)9.99 . "\n";
echo "Round: " . floor(4.7) . " " . ceil(4.2) . "\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Int: 42
Float: 3.75
Negative: -17
Big: 9000000
is_int: yes
is_float: yes
is_numeric: yes
INF check: yes
NAN check: yes
Integer cast: 9
Round: 4 5`
        },
        tip: 'در محاسبات پولی از float استفاده نکنید چون خطای دقت اعشاری دارد؛ مبلغ را به‌صورت int (مثلاً ریال یا سنت) یا با توابع bcmath/Wallet نگه دارید.'
    },
    {
        id: 'php-casting',
        num: '10',
        title: 'PHP Casting',
        group: 'PHP Variables and Data Types',
        summary: 'Type Casting یعنی تبدیل صریح یک مقدار به نوع دیگر. PHP تبدیل خودکار هم انجام می‌دهد، ولی وقتی نوع دقیق مهم است بهتر است با (int)، (float)، (string)، (bool) یا توابعی مانند intval و floatval نوع را مشخص کنیم.',
        points: [
            'شکل (type)$value مقدار را به نوع خواسته‌شده تبدیل می‌کند.',
            'انواع قابل تبدیل عبارت‌اند از (int)، (float)، (string)، (bool)، (array) و (object).',
            '(int)"42" برابر 42 و (float)"3.5" برابر 3.5 است؛ اگر رشته با عدد شروع نشود نتیجه 0 است.',
            'تبدیل float به int قسمت اعشاری را حذف می‌کند و گرد کردن انجام نمی‌دهد.',
            'در تبدیل به bool مقدارهای 0، "0"، ""، null، [] و false نادرست و بقیه درست در نظر گرفته می‌شوند.',
            'توابع intval و floatval همان کار را به‌صورت تابعی انجام می‌دهند و برای ورودی کاربر مناسب‌اند.',
            'چالش کد: یک رشتهٔ عددی را به int تبدیل کنید، 10 واحد به آن اضافه کنید و نتیجه را چاپ کنید.'
        ],
        table: {
            headers: ['تبدیل', 'نمونه', 'نتیجه'],
            rows: [
                ['به int', '(int)"42"', '42'],
                ['به int از float', '(int)3.99', '3'],
                ['به float', '(float)"2.5"', '2.5'],
                ['به string', '(string)123', '"123"'],
                ['به bool', '(bool)"hello"', 'true'],
                ['به bool', '(bool)0', 'false']
            ]
        },
        code: {
            caption: 'تبدیل نوع‌ها در PHP',
            lang: 'php',
            source: String.raw`<?php
$number = "42";
$floatNumber = 3.99;

echo (int)$number + 8 . "\n";
echo (float)$number / 4 . "\n";
echo (string)$floatNumber . "\n";
echo (bool)"hello" ? "true\n" : "false\n";
echo (bool)"" ? "true\n" : "false\n";
echo (int)$floatNumber . "\n";
echo intval("100px") . "\n";
echo gettype((string)123) . "\n";
echo (array)"PHP" === ["PHP"] ? "array cast works\n" : "array cast failed\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`50
10.5
3.99
true
false
3
100
string
array cast works`
        },
        tip: 'برای ورودی‌های کاربر همیشه بعد از تبدیل نوع اعتبارسنجی هم انجام دهید؛ مثلاً (int)"12abc" برابر 12 می‌شود و بخش نامعتبر بی‌صدا حذف می‌شود.'
    },
    {
        id: 'php-math',
        num: '11',
        title: 'PHP Math',
        group: 'PHP Variables and Data Types',
        summary: 'PHP مجموعه‌ای از توابع ریاضی آماده را در اختیار می‌گذارد: گرد کردن، قدر مطلق، توان، جذر، بیشینه و کمینه، تقسیم صحیح و توابع مثلثاتی. این توابع کار محاسباتی را بدون نوشتن الگوریتم‌های تکراری ساده می‌کنند.',
        points: [
            'round عدد را گرد می‌کند و می‌توان تعداد رقم اعشار را با آرگومان دوم تعیین کرد.',
            'floor همیشه به پایین و ceil همیشه به بالا گرد می‌کند.',
            'max و min روی چند مقدار یا یک آرایه کار می‌کنند و abs قدر مطلق را برمی‌گرداند.',
            'pow توان و sqrt جذر را محاسبه می‌کند؛ عملگر ** نیز برای توان به کار می‌رود.',
            'intdiv تقسیم صحیح و عملگر % باقی‌مانده را برمی‌گرداند.',
            'توابع مثلثاتی بر حسب رادیان کار می‌کنند؛ برای درجه از deg2rad و rad2deg استفاده کنید.',
            'چالش کد: مساحت دایره‌ای با شعاع دلخواه را با pi محاسبه کنید و نتیجه را تا دو رقم اعشار گرد کنید.'
        ],
        table: {
            headers: ['تابع', 'کار', 'نمونه'],
            rows: [
                ['round', 'گرد کردن', 'round(4.5) = 5'],
                ['floor / ceil', 'پایین / بالا', 'floor(4.8)=4, ceil(4.2)=5'],
                ['max / min', 'بیشینه / کمینه', 'max(4, 9, 2) = 9'],
                ['pow / sqrt', 'توان / جذر', 'pow(2, 5) = 32'],
                ['intdiv', 'تقسیم صحیح', 'intdiv(17, 5) = 3'],
                ['deg2rad / rad2deg', 'تبدیل زاویه', 'rad2deg(M_PI) = 180']
            ]
        },
        code: {
            caption: 'توابع پرکاربرد ریاضی',
            lang: 'php',
            source: String.raw`<?php
echo "Pi: " . round(M_PI, 2) . "\n";
echo "Max: " . max(4, 9, 2) . "\n";
echo "Min: " . min(4, 9, 2) . "\n";
echo "Abs: " . abs(-7) . "\n";
echo "Sqrt: " . sqrt(81) . "\n";
echo "Pow: " . pow(2, 5) . "\n";
echo "Floor: " . floor(4.8) . "\n";
echo "Ceil: " . ceil(4.2) . "\n";
echo "Round: " . round(4.5) . "\n";
echo "Modulo: " . (17 % 5) . "\n";
echo "Int div: " . intdiv(17, 5) . "\n";
echo "Degrees: " . rad2deg(M_PI) . "\n";
echo "Random support: " . (function_exists("random_int") ? "yes" : "no") . "\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Pi: 3.14
Max: 9
Min: 2
Abs: 7
Sqrt: 9
Pow: 32
Floor: 4
Ceil: 5
Round: 5
Modulo: 2
Int div: 3
Degrees: 180
Random support: yes`
        },
        tip: 'برای تولید عدد تصادفی امن یا معمولی به‌ترتیب از random_int و mt_rand استفاده کنید و همیشه بازه را درست تعیین کنید؛ rand قدیمی‌تر و ضعیف‌تر است.'
    },
    {
        id: 'php-constants',
        num: '12',
        title: 'PHP Constants',
        group: 'PHP Variables and Data Types',
        summary: 'ثابت‌ها مقدارهایی هستند که پس از تعریف تغییر نمی‌کنند و در سراسر برنامه در دسترس‌اند. آن‌ها را با define یا کلیدواژهٔ const تعریف می‌کنیم و معمولاً برای تنظیمات، نام سایت و مقادیر غیرقابل‌تغییر به کار می‌روند.',
        points: [
            'define("NAME", value) ثابت را در زمان اجرا تعریف می‌کند و می‌تواند داخل شرط یا تابع باشد.',
            'const NAME = value; ثابت را در زمان کامپایل تعریف می‌کند و در سطح بالای فایل یا داخل کلاس استفاده می‌شود.',
            'ثابت‌ها بدون علامت $ هستند و با echo NAME یا constant("NAME") خوانده می‌شوند.',
            'نام ثابت‌ها به حروف بزرگ و کوچک حساس است و از PHP 8 امکان تعریف مجدد آن وجود ندارد.',
            'از PHP 7 به بعد مقدار ثابت می‌تواند آرایه هم باشد.',
            'تابع defined برای بررسی وجود ثابت و constant برای خواندن پویا بر اساس نام آن به کار می‌رود.',
            'چالش کد: دو ثابت برای نام برنامه و نسخه تعریف کنید و آن‌ها را در یک خط چاپ کنید.'
        ],
        table: {
            headers: ['روش', 'محل استفاده', 'نکته'],
            rows: [
                ['define("X", 1)', 'سطح فایل، تابع یا شرط', 'در زمان اجرا'],
                ['const X = 1', 'سطح فایل یا کلاس', 'در زمان کامپایل'],
                ['defined("X")', 'بررسی وجود', 'true یا false'],
                ['constant("X")', 'خواندن با نام', 'نام را از متغیر می‌گیرد'],
                ['ثابت کلاس', 'self::NAME', 'با کلیدواژهٔ const در کلاس']
            ]
        },
        code: {
            caption: 'تعریف و خواندن ثابت‌ها',
            lang: 'php',
            source: String.raw`<?php
define("SITE_NAME", "LearnProgramming");
const MAX_USERS = 100;
const COLORS = ["red", "green", "blue"];

echo "Site: " . SITE_NAME . "\n";
echo "Max users: " . MAX_USERS . "\n";
echo "Color: " . COLORS[1] . "\n";
echo "Defined: " . (defined("SITE_NAME") ? "yes" : "no") . "\n";
echo "Via constant(): " . constant("MAX_USERS") . "\n";
echo "Case-sensitive: " . (defined("site_name") ? "yes" : "no") . "\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Site: LearnProgramming
Max users: 100
Color: green
Defined: yes
Via constant(): 100
Case-sensitive: no`
        },
        tip: 'ثابت‌ها را برای داده‌های ثابت و تنظیمات سراسری به کار ببرید؛ اگر مقداری در زمان اجرا عوض می‌شود از متغیر استفاده کنید، نه ثابت.'
    },
    {
        id: 'php-magic-constants',
        num: '13',
        title: 'PHP Magic Constants',
        group: 'PHP Variables and Data Types',
        summary: 'ثابت‌های جادویی ثابت‌های از پیش تعریف‌شده‌ای هستند که بسته به محل استفاده مقدار می‌گیرند و با دو زیرخط در ابتدا و انتها شناخته می‌شوند. آن‌ها برای اشکال‌زدایی، ثبت مسیر فایل‌ها، تعیین خط خطا و نوشتن لاگ مفیدند.',
        points: [
            '__LINE__ شمارهٔ خط فعلی در فایل را برمی‌گرداند.',
            '__FILE__ مسیر کامل فایل جاری و __DIR__ پوشهٔ آن را برمی‌گرداند.',
            '__FUNCTION__ نام تابع جاری، __CLASS__ نام کلاس و __METHOD__ نام کامل کلاس::متد را می‌دهند.',
            '__NAMESPACE__ نام فضای نام جاری است و اگر فضایی تعریف نشده باشد رشتهٔ خالی برمی‌گردد.',
            'مقدار این ثابت‌ها به محل قرارگیری کد بستگی دارد، پس خروجی در فایل‌های مختلف متفاوت است.',
            'در داخل کلاس از self::class نیز می‌توان نام کلاس را به‌صورت رشته گرفت.',
            'چالش کد: تابعی بنویسید که نام تابع و شمارهٔ خط جاری را برگرداند.'
        ],
        table: {
            headers: ['ثابت', 'مقدار', 'کاربرد'],
            rows: [
                ['__LINE__', 'شمارهٔ خط', 'گزارش خطا'],
                ['__FILE__', 'مسیر فایل', 'مسیردهی و لاگ'],
                ['__DIR__', 'پوشهٔ فایل', 'include و بارگذاری فایل'],
                ['__FUNCTION__', 'نام تابع', 'اشکال‌زدایی'],
                ['__CLASS__', 'نام کلاس', 'کدهای درون کلاس'],
                ['__METHOD__', 'کلاس::متد', 'دقت بیشتر در لاگ']
            ]
        },
        code: {
            caption: 'بررسی ثابت‌های جادویی',
            lang: 'php',
            source: String.raw`<?php
echo "File: " . basename(__FILE__) . "\n";
echo "Line: " . __LINE__ . "\n";
echo "Namespace: " . (__NAMESPACE__ === "" ? "(global)" : __NAMESPACE__) . "\n";
echo "Directory is valid: " . (is_dir(__DIR__) ? "yes" : "no") . "\n";

function showFunction()
{
    return __FUNCTION__;
}

class Demo
{
    public function info()
    {
        return __CLASS__ . " / " . __FUNCTION__ . " / " . __METHOD__;
    }
}

echo "Function: " . showFunction() . "\n";
echo "Class context: " . (new Demo())->info() . "\n";
?>`
        },
        extra: {
            caption: 'خروجی (فایل با نام magic.php اجرا شده است)',
            lang: 'text',
            source: String.raw`File: magic.php
Line: 3
Namespace: (global)
Directory is valid: yes
Function: showFunction
Class context: Demo / info / Demo::info`
        },
        tip: 'مقدار __LINE__ و __FILE__ با جابه‌جا شدن کد تغییر می‌کند؛ به همین دلیل در کدهای نمایشی معمولاً فقط ویژگی‌هایی مانند basename(__FILE__) یا بررسی وجود پوشه را چاپ می‌کنیم.'
    },
    {
        id: 'php-operators',
        num: '14',
        title: 'PHP Operators',
        group: 'PHP Variables and Data Types',
        summary: 'عملگرها برای انجام محاسبات، مقایسه، ترکیب شرط‌ها و اختصاص مقدار استفاده می‌شوند. PHP عملگرهای حسابی، رشته‌ای، مقایسه‌ای، منطقی، انتسابی و عملگرهای مدرن مانند spaceship و null coalescing دارد.',
        points: [
            'عملگرهای حسابی شامل +، -، *، /، % و ** هستند؛ تقسیم همیشه float برمی‌گرداند مگر اینکه نتیجه صحیح باشد.',
            'عملگر نقطه (.) رشته‌ها را به هم وصل می‌کند و .= رشته را به متغیر اضافه می‌کند.',
            'برای مقایسه از == (مقدار) و === (مقدار و نوع) استفاده می‌کنیم؛ === امن‌تر است.',
            'عملگرهای <=> (spaceship) و ?? (null coalescing) از PHP 7 اضافه شده‌اند.',
            'عملگرهای منطقی &&، || و ! برای شرط‌ها و and، or، xor نیز موجودند.',
            'عملگرهای انتسابی ترکیبی مانند +=، -=، *= و .= مقدار را در همان متغیر ذخیره می‌کنند.',
            'چالش کد: با عملگر کاما یا نقطه دو رشته را به هم بچسبانید و با % بررسی کنید عددی زوج است یا نه.'
        ],
        table: {
            headers: ['دسته', 'عملگرها', 'نام'],
            rows: [
                ['حسابی', '+ - * / % **', 'جمع تا توان'],
                ['رشته‌ای', '. .=', 'اتصال رشته'],
                ['مقایسه', '== === != !== <> <=>', 'برابری و ترتیب'],
                ['منطقی', '&& || ! and or xor', 'ترکیب شرط'],
                ['انتسابی', '= += -= *= /= .= ??=', 'اختصاص مقدار'],
                ['سایر', '++ -- ?: ??', 'افزایش و شرط']
            ]
        },
        code: {
            caption: 'نمونه‌های عملگرها',
            lang: 'php',
            source: String.raw`<?php
$a = 17;
$b = 5;

echo "Add: " . ($a + $b) . "\n";
echo "Subtract: " . ($a - $b) . "\n";
echo "Multiply: " . ($a * $b) . "\n";
echo "Divide: " . ($a / $b) . "\n";
echo "Intdiv: " . intdiv($a, $b) . "\n";
echo "Modulo: " . ($a % $b) . "\n";
echo "Power: " . ($a ** 2) . "\n";
echo "Equal ==: " . (("5" == 5) ? "true" : "false") . "\n";
echo "Identical ===: " . (("5" === 5) ? "true" : "false") . "\n";
echo "Spaceship: " . (7 <=> 5) . "\n";

$x = 10;
$x += 5;
$x *= 2;
echo "x: $x\n";

$greeting = "Hello";
$greeting .= ", Sara";
echo "Greeting: $greeting\n";

$isAdult = true;
$hasTicket = false;
echo "And: " . (($isAdult && $hasTicket) ? "true" : "false") . "\n";
echo "Or: " . (($isAdult || $hasTicket) ? "true" : "false") . "\n";

$name = null;
echo "Null coalescing: " . ($name ?? "Guest") . "\n";
echo "Ternary: " . ($a > $b ? "greater" : "smaller") . "\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Add: 22
Subtract: 12
Multiply: 85
Divide: 3.4
Intdiv: 3
Modulo: 2
Power: 289
Equal ==: true
Identical ===: false
Spaceship: 1
x: 30
Greeting: Hello, Sara
And: false
Or: true
Null coalescing: Guest
Ternary: greater`
        },
        tip: 'در مقایسهٔ ورودی کاربر و مقادیر حساس همیشه === را ترجیح دهید؛ == ممکن است رشته‌ها و اعداد را به‌صورت غیرمنتظره به هم تبدیل کند.'
    }
);
