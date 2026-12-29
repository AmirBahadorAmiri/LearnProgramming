COURSE_LESSONS.push(
    {
        id: 'php-reference-misc',
        num: '106',
        title: 'PHP Misc',
        group: 'PHP Reference',
        summary: 'گروه Miscellaneous توابع پراکنده‌ای را شامل می‌شود که در دسته‌های دیگر جای نمی‌گیرند؛ مانند تولید شناسهٔ یکتا، اندازه‌گیری زمان اجرا، بررسی و تبدیل نوع، سریال‌سازی داده و توابع کمکی متغیر. این درس مهم‌ترین آن‌ها را با مثال نشان می‌دهد.',
        points: [
            'uniqid($prefix, $moreEntropy) شناسهٔ مبتنی بر زمان می‌سازد؛ برای توکن امنیتی از random_bytes استفاده کنید.',
            'microtime(true) زمان فعلی را به‌صورت عدد اعشاری بر حسب ثانیه برمی‌گرداند و برای اندازه‌گیری مدت اجرا مفید است.',
            'gettype نوع متغیر را به‌صورت رشته و settype نوع آن را درجا تغییر می‌دهد.',
            'intval، floatval، strval و boolval تبدیل نوع صریح انجام می‌دهند.',
            'serialize و unserialize داده‌های PHP را به رشته و برعکس تبدیل می‌کنند؛ هرگز دادهٔ سریال‌شدهٔ نامعتبر یا کاربری را بدون کنترل unserialize نکنید.',
            'var_export نمایش قابل استفادهٔ مجدد از مقدار می‌دهد و print_r برای خواندن ساختار مناسب است.',
            'constant و defined برای دسترسی و بررسی ثابت‌ها و function_exists برای بررسی توابع به کار می‌روند.',
            'توابعی مانند php_sapi_name و phpversion اطلاعات محیط را می‌دهند، اما نباید در معرض کاربر عمومی قرار گیرند.'
        ],
        table: {
            headers: ['تابع', 'کار', 'نکته'],
            rows: [
                ['uniqid', 'شناسهٔ مبتنی بر زمان', 'برای توکن امنیتی نیست'],
                ['microtime(true)', 'زمان اعشاری', 'اندازه‌گیری اجرا'],
                ['gettype / settype', 'خواندن / تغییر نوع', 'settype درجا'],
                ['intval / floatval', 'تبدیل عددی', 'رشتهٔ عددی'],
                ['serialize / unserialize', 'تبدیل داده', 'خطر امنیتی ورودی نامعتبر'],
                ['var_export', 'نمایش ساختار', 'خروجی قابل استفاده'],
                ['defined / constant', 'بررسی / خواندن ثابت', 'نام ثابت'],
                ['php_sapi_name', 'محیط اجرا', 'cli, apache, fpm']
            ]
        },
        code: {
            caption: 'نمونه‌های توابع Misc',
            lang: 'php',
            source: String.raw`<?php
$id1 = uniqid();
$id2 = uniqid("app_", true);
echo "ID non-empty: " . ($id1 !== "" ? "yes" : "no") . "\n";
echo "ID with prefix: " . (str_starts_with($id2, "app_") ? "yes" : "no") . "\n";
echo "Longer entropy ID: " . (strlen($id2) > strlen($id1) ? "yes" : "no") . "\n";

$start = microtime(true);
echo "Microtime is float: " . (is_float($start) ? "yes" : "no") . "\n";

$value = 42;
echo "Type: " . gettype($value) . "\n";
settype($value, "string");
echo "After settype: " . gettype($value) . " = $value\n";

echo "intval: " . intval("12px") . "\n";
echo "floatval: " . floatval("3.5") . "\n";
echo "boolval: " . (boolval("0") ? "true" : "false") . "\n";

$data = ["name" => "Sara", "scores" => [18, 20]];
$serialized = serialize($data);
$restored = unserialize($serialized);
echo "Serialized non-empty: " . ($serialized !== "" ? "yes" : "no") . "\n";
echo "Restored name: " . $restored["name"] . "\n";
echo "Restored second score: " . $restored["scores"][1] . "\n";

echo "Var export: " . var_export(true, true) . "\n";
echo "Constant PHP_INT_SIZE: " . (defined("PHP_INT_SIZE") ? constant("PHP_INT_SIZE") : "missing") . "\n";
echo "Function strlen exists: " . (function_exists("strlen") ? "yes" : "no") . "\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`ID non-empty: yes
ID with prefix: yes
Longer entropy ID: yes
Microtime is float: yes
Type: integer
After settype: string = 42
intval: 12
floatval: 3.5
boolval: false
Serialized non-empty: yes
Restored name: Sara
Restored second score: 20
Var export: true
Constant PHP_INT_SIZE: 8
Function strlen exists: yes`
        },
        tip: 'serialize برای ذخیره‌سازی داخلی یا cache مناسب است، اما برای تبادل داده با کاربر یا API از JSON استفاده کنید و هرگز خروجی unserialize را بدون بررسی ورودی و نوع مورد انتظار مصرف نکنید.'
    },
    {
        id: 'php-reference-mysqli',
        num: '107',
        title: 'PHP MySQLi',
        group: 'PHP Reference',
        summary: 'افزونهٔ MySQLi رابط PHP برای کار با MySQL/MariaDB است و دو سبک رویه‌ای و شیءگرا دارد. کلاس‌های mysqli، mysqli_stmt و mysqli_result به همراه متدهای prepare، bind_param، execute، get_result و fetch_assoc پایهٔ کار امن با پایگاه‌داده هستند.',
        points: [
            'new mysqli($host, $user, $password, $database) اتصال برقرار می‌کند و connect_error خطای اتصال را نشان می‌دهد.',
            'set_charset("utf8mb4") کدگذاری ارتباط را تنظیم می‌کند.',
            'متد query برای کوئری‌های بدون ورودی کاربر یا SELECT ساده استفاده می‌شود و در خطا false برمی‌گرداند.',
            'prepare یک دستور آماده با placeholderهای ? می‌سازد و bind_param نوع‌ها (i، d، s، b) و متغیرها را می‌بندد.',
            'execute دستور را اجرا می‌کند؛ برای SELECT از get_result و fetch_assoc یا از bind_result استفاده می‌شود.',
            'insert_id شناسهٔ آخرین سطر درج‌شده و affected_rows تعداد سطرهای تغییرکرده را می‌دهد.',
            'برای SELECT، متدهای fetch_assoc، fetch_row، fetch_all و num_rows نتیجه را مدیریت می‌کنند.',
            'در PDO نیز می‌توان با DSN و prepared statement کار مشابهی انجام داد و PDO از چند نوع پایگاه‌داده پشتیبانی می‌کند.'
        ],
        table: {
            headers: ['کلاس/متد', 'کار', 'نکته'],
            rows: [
                ['mysqli', 'اتصال', 'connect_error'],
                ['mysqli::query', 'اجرای کوئری ساده', 'SELECT نتیجه برمی‌گرداند'],
                ['mysqli::prepare', 'دستور آماده', 'placeholder ?'],
                ['mysqli_stmt::bind_param', 'بستن پارامترها', 'i, d, s, b'],
                ['mysqli_stmt::execute', 'اجرا', 'نتیجه true/false'],
                ['mysqli_stmt::get_result', 'نتیجهٔ SELECT', 'fetch_assoc'],
                ['mysqli_result::fetch_assoc', 'یک سطر', 'آرایهٔ انجمنی'],
                ['mysqli::insert_id', 'آخرین شناسه', 'پس از INSERT']
            ]
        },
        code: {
            caption: 'بررسی کلاس‌ها و ثابت‌های MySQLi (بدون اتصال)',
            lang: 'php',
            source: String.raw`<?php
echo "mysqli class: " . (class_exists("mysqli") ? "yes" : "no") . "\n";
echo "mysqli_stmt class: " . (class_exists("mysqli_stmt") ? "yes" : "no") . "\n";
echo "mysqli_result class: " . (class_exists("mysqli_result") ? "yes" : "no") . "\n";
echo "mysqlnd loaded: " . (extension_loaded("mysqlnd") ? "yes" : "no") . "\n";
echo "MYSQLI_ASSOC: " . MYSQLI_ASSOC . "\n";
echo "MYSQLI_NUM: " . MYSQLI_NUM . "\n";
echo "MYSQLI_BOTH: " . MYSQLI_BOTH . "\n";
echo "Strict report defined: " . (defined("MYSQLI_REPORT_STRICT") ? "yes" : "no") . "\n";
echo "Method prepare exists: " . (method_exists("mysqli", "prepare") ? "yes" : "no") . "\n";
echo "Method bind_param exists: " . (method_exists("mysqli_stmt", "bind_param") ? "yes" : "no") . "\n";
echo "Note: a running MySQL server is required for real queries.\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`mysqli class: yes
mysqli_stmt class: yes
mysqli_result class: yes
mysqlnd loaded: yes
MYSQLI_ASSOC: 1
MYSQLI_NUM: 2
MYSQLI_BOTH: 3
Strict report defined: yes
Method prepare exists: yes
Method bind_param exists: yes
Note: a running MySQL server is required for real queries.`
        },
        tip: 'برای هر ورودی کاربر از prepared statement استفاده کنید، خطای اتصال را فقط در لاگ ثبت کنید و اتصال را در پایان یا در finally ببندید تا منابع سرور آزاد شوند.'
    },
    {
        id: 'php-reference-network',
        num: '108',
        title: 'PHP Network',
        group: 'PHP Reference',
        summary: 'توابع Network برای کار با آدرس‌های IP، URLها و ارتباطات شبکه استفاده می‌شوند. parse_url و http_build_query برای پردازش آدرس، ip2long/long2ip و inet_pton/inet_ntop برای تبدیل IP و filter_var برای اعتبارسنجی و تشخیص IP خصوصی کاربرد دارند.',
        points: [
            'parse_url($url) اجزای آدرس مانند scheme، host، port، path، query و fragment را به آرایه می‌دهد.',
            'http_build_query($array) آرایه را به query string با کدگذاری مناسب تبدیل می‌کند.',
            'ip2long آدرس IPv4 را به عدد صحیح و long2ip عدد را به آدرس برمی‌گرداند.',
            'inet_pton آدرس IP (IPv4 یا IPv6) را به نمایش دودویی و inet_ntop برعکس آن را انجام می‌دهد.',
            'filter_var با FILTER_VALIDATE_IP آدرس را اعتبارسنجی می‌کند و پرچم‌هایی مانند FILTER_FLAG_IPV4، FILTER_FLAG_IPV6 و FILTER_FLAG_NO_PRIV_RANGE دارد.',
            'توابعی مانند gethostbyname، gethostbynamel و checkdnsrr به DNS وابسته‌اند و در تست بدون شبکه قابل اتکا نیستند.',
            'gethostname نام میزبان و getmypid شناسهٔ پردازش را برمی‌گردانند.',
            'برای ارسال درخواست HTTP در PHP معمولاً از cURL یا جریان‌های HTTP استفاده می‌شود و باید SSL و زمان‌بندی را بررسی کرد.'
        ],
        table: {
            headers: ['تابع', 'کار', 'نمونه'],
            rows: [
                ['parse_url', 'تجزیهٔ URL', 'scheme, host, path'],
                ['http_build_query', 'ساخت query string', 'name=Sara&city=Tehran'],
                ['ip2long / long2ip', 'تبدیل IPv4', '192.168.1.1'],
                ['inet_pton / inet_ntop', 'تبدیل IPv4/IPv6', 'دودویی ↔ متنی'],
                ['filter_var', 'اعتبارسنجی IP', 'FILTER_VALIDATE_IP'],
                ['FILTER_FLAG_NO_PRIV_RANGE', 'رد IP خصوصی', '192.168.x.x'],
                ['gethostbyname', 'نام به IP', 'وابسته به DNS'],
                ['checkdnsrr', 'بررسی رکورد DNS', 'وابسته به شبکه']
            ]
        },
        code: {
            caption: 'پردازش URL و آدرس‌های IP',
            lang: 'php',
            source: String.raw`<?php
$url = "https://example.com:8443/path/page.php?x=1&y=2";
$parts = parse_url($url);
echo "Scheme: " . $parts["scheme"] . "\n";
echo "Host: " . $parts["host"] . "\n";
echo "Port: " . $parts["port"] . "\n";
echo "Path: " . $parts["path"] . "\n";

$query = ["name" => "Sara", "city" => "Tehran"];
echo "Query: " . http_build_query($query) . "\n";

echo "IP long: " . ip2long("192.168.1.1") . "\n";
echo "Long to IP: " . long2ip(3232235777) . "\n";

$packed = inet_pton("2001:db8::1");
echo "Packed length: " . strlen($packed) . "\n";
echo "Readable IPv6: " . inet_ntop($packed) . "\n";

echo "Valid IP: " . (filter_var("127.0.0.1", FILTER_VALIDATE_IP) !== false ? "yes" : "no") . "\n";
$public = filter_var(
    "192.168.1.1",
    FILTER_VALIDATE_IP,
    FILTER_FLAG_NO_PRIV_RANGE
);
echo "Private range rejected: " . ($public === false ? "yes" : "no") . "\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Scheme: https
Host: example.com
Port: 8443
Path: /path/page.php
Query: name=Sara&city=Tehran
IP long: 3232235777
Long to IP: 192.168.1.1
Packed length: 16
Readable IPv6: 2001:db8::1
Valid IP: yes
Private range rejected: yes`
        },
        tip: 'آدرس URL یا IP ورودی کاربر را قبل از استفاده در درخواست‌های شبکه اعتبارسنجی کنید و برای جلوگیری از SSRF فقط دامنه‌ها و پورت‌های مجاز را در فهرست سفید قرار دهید.'
    },
    {
        id: 'php-reference-output-control',
        num: '109',
        title: 'PHP Output Control',
        group: 'PHP Reference',
        summary: 'توابع Output Control اجازه می‌دهند خروجی اسکریپت را در بافر نگه دارید، قبل از ارسال تغییر دهید یا ذخیره کنید. ob_start، ob_get_clean، ob_get_length، ob_end_flush، ob_get_level و ob_start با callback در ساخت قالب‌ها، فشرده‌سازی و مدیریت هدرها کاربرد دارند.',
        points: [
            'ob_start() بافر خروجی را شروع می‌کند و خروجی echo به‌جای ارسال فوری در بافر ذخیره می‌شود.',
            'ob_get_contents محتوای بافر را برمی‌گرداند و ob_get_clean هم محتوا را می‌دهد و هم بافر را می‌بندد.',
            'ob_get_length طول فعلی بافر و ob_get_level تعداد بافرهای فعال را نشان می‌دهد.',
            'ob_end_flush بافر را به خروجی می‌فرستد و ob_end_clean آن را بدون ارسال دور می‌ریزد.',
            'می‌توان به ob_start یک callback داد تا هنگام بستن بافر محتوا را تغییر دهد؛ مثلاً فشرده‌سازی یا جایگزینی.',
            'Output buffering برای جلوگیری از خطای «headers already sent» هنگام setcookie یا header مفید است، اما بهترین کار ارسال هدرها پیش از هر خروجی است.',
            'در اسکریپت‌های بزرگ مراقب بافرهای تودرتو و مصرف حافظه باشید و هر بافر را متناسب با هدف ببندید.',
            'ثابت‌هایی مانند PHP_OUTPUT_HANDLER_START و PHP_OUTPUT_HANDLER_CLEAN برای callbackهای پیشرفته وجود دارند.'
        ],
        table: {
            headers: ['تابع', 'کار', 'نکته'],
            rows: [
                ['ob_start', 'شروع بافر', 'callback اختیاری'],
                ['ob_get_contents', 'خواندن بافر', 'بدون بستن'],
                ['ob_get_clean', 'خواندن و بستن', 'خروجی را برمی‌گرداند'],
                ['ob_get_length', 'طول بافر', 'بایت'],
                ['ob_get_level', 'تعداد بافرها', 'تودرتو'],
                ['ob_end_flush', 'ارسال بافر', 'به خروجی'],
                ['ob_end_clean', 'دور ریختن بافر', 'بدون ارسال'],
                ['ob_start(callback)', 'تغییر خروجی', 'هنگام بستن']
            ]
        },
        code: {
            caption: 'ذخیره، اندازه‌گیری و تغییر خروجی با بافر',
            lang: 'php',
            source: String.raw`<?php
ob_start();
echo "Hello ";
echo "World";
$content = ob_get_clean();
echo "Captured: $content\n";
echo "Length: " . strlen($content) . "\n";

ob_start();
echo "Inner";
$innerLength = ob_get_length();
$inner = ob_get_clean();
echo "Inner length: $innerLength, value: $inner\n";

ob_start(fn($buffer) => strtoupper($buffer));
echo "hello";
ob_end_flush();
echo "\n";

echo "Buffer level: " . ob_get_level() . "\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Captured: Hello World
Length: 11
Inner length: 5, value: Inner
HELLO
Buffer level: 0`
        },
        tip: 'از بافر خروجی برای پنهان کردن خطاها یا ارسال هدر پس از خروجی زیاد استفاده نکنید؛ ساختار درست این است که منطق و هدرها پیش از هر خروجی اجرا شوند و بافر فقط برای تغییر یا ذخیرهٔ خروجی به کار رود.'
    },
    {
        id: 'php-reference-regex',
        num: '110',
        title: 'PHP RegEx',
        group: 'PHP Reference',
        summary: 'توابع Regular Expression در PHP بر پایهٔ PCRE هستند و برای جستجو، اعتبارسنجی، جایگزینی و تقسیم متن استفاده می‌شوند. preg_match، preg_match_all، preg_replace، preg_replace_callback، preg_split، preg_grep و preg_quote مهم‌ترین توابع این گروه‌اند.',
        points: [
            'الگو باید داخل جداکننده مانند /.../ قرار گیرد و پرچم‌هایی مثل i (بی‌حساس به بزرگی حروف)، m (چندخطی) و u (UTF-8) بعد از جداکننده بیایند.',
            'preg_match اولین تطابق را پیدا می‌کند و 1 یا 0 برمی‌گرداند؛ آرایهٔ $matches گروه‌های کامل و زیرگروه‌ها را نگه می‌دارد.',
            'preg_match_all همهٔ تطابق‌ها را برمی‌گرداند و تعداد آن‌ها را می‌دهد.',
            'preg_replace جایگزینی ساده و preg_replace_callback جایگزینی پویا با تابع انجام می‌دهد.',
            'preg_split رشته را بر اساس الگو به آرایه تقسیم می‌کند و preg_grep آرایه را با الگو فیلتر می‌نماید.',
            'preg_quote نویسه‌های ویژهٔ الگو را فرار می‌دهد و برای قرار دادن متن کاربر در الگو لازم است.',
            'برای متن UTF-8 از پرچم u و توابع mb_* استفاده کنید و در صورت خطای الگو نتیجهٔ false را بررسی نمایید.',
            'برای اعتبارسنجی سادهٔ ایمیل و URL می‌توان از filter_var استفاده کرد که از regex دستی امن‌تر و خواناتر است.'
        ],
        table: {
            headers: ['تابع', 'کار', 'خروجی'],
            rows: [
                ['preg_match', 'اولین تطابق', '1 / 0 / false'],
                ['preg_match_all', 'همهٔ تطابق‌ها', 'تعداد'],
                ['preg_replace', 'جایگزینی', 'رشتهٔ جدید'],
                ['preg_replace_callback', 'جایگزینی پویا', 'تابع callback'],
                ['preg_split', 'تقسیم با الگو', 'آرایه'],
                ['preg_grep', 'فیلتر آرایه', 'آرایهٔ منطبق'],
                ['preg_quote', 'فرار نویسه‌های ویژه', 'رشتهٔ امن برای الگو'],
                ['preg_last_error', 'کد خطای آخرین الگو', 'عدد']
            ]
        },
        code: {
            caption: 'جستجو، جایگزینی و تقسیم با RegEx',
            lang: 'php',
            source: String.raw`<?php
$text = "PHP 8.1 and PHP 8.2";
$count = preg_match_all("/PHP \d+\.\d+/", $text, $matches);
echo "Matches: $count\n";
echo "Found: " . implode(", ", $matches[0]) . "\n";
echo "First: " . $matches[0][0] . "\n";

$date = "2024-03-15";
if (preg_match("/^(\d{4})-(\d{2})-(\d{2})$/", $date, $parts)) {
    echo "Date parts: " . $parts[1] . "/" . $parts[2] . "/" . $parts[3] . "\n";
}

echo "Replaced: " . preg_replace("/\s+/", "-", "hello   big world") . "\n";

$items = preg_split("/[,;]\s*/", "PHP, MySQL; XML");
echo "Parts: " . implode(" | ", $items) . "\n";

echo "Quoted: " . preg_quote("a.b+c", "/") . "\n";

$emailOk = preg_match("/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i", "sara@example.com");
echo "Email valid: " . ($emailOk ? "yes" : "no") . "\n";

$filtered = preg_grep("/^php/i", ["PHP Basics", "MySQL Guide", "php advanced"]);
echo "Grepped: " . implode(", ", array_values($filtered)) . "\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Matches: 2
Found: PHP 8.1, PHP 8.2
First: PHP 8.1
Date parts: 2024/03/15
Replaced: hello-big-world
Parts: PHP | MySQL | XML
Quoted: a\.b\+c
Email valid: yes
Grepped: PHP Basics, php advanced`
        },
        tip: 'الگوهای پیچیده را با تست‌های کوچک بررسی کنید و برای جلوگیری از ReDoS الگوهای دارای تکرارهای تودرتو و بازگشت زیاد را روی ورودی نامحدود کاربر اجرا نکنید؛ طول ورودی را هم محدود نمایید.'
    },
    {
        id: 'php-reference-simplexml',
        num: '111',
        title: 'PHP SimpleXML',
        group: 'PHP Reference',
        summary: 'SimpleXML راهی ساده برای تبدیل XML به شیءهای قابل پیمایش PHP است. توابع simplexml_load_string و simplexml_load_file بارگذاری می‌کنند و متدهای getName، children، attributes، addChild، addAttribute، xpath، asXML و registerXPathNamespace کار با عناصر، ویژگی‌ها و فضای نام را ممکن می‌سازند.',
        points: [
            'simplexml_load_string($xml, SimpleXMLElement::class, LIBXML_NONET) رشتهٔ XML را بارگذاری می‌کند.',
            'simplexml_load_file فایل XML را می‌خواند و در خطا false برمی‌گرداند.',
            'عناصر فرزند به‌صورت ویژگی شیء ($catalog->book) و ویژگی‌های XML با اندیس رشته‌ای ($book["id"]) خوانده می‌شوند.',
            'خواص متنی SimpleXMLElement با (string) یا (int) به نوع پایه تبدیل می‌شوند.',
            'addChild عنصر جدید و addAttribute ویژگی جدید اضافه می‌کند.',
            'xpath جستجوی XPath انجام می‌دهد و آرایه‌ای از SimpleXMLElement برمی‌گرداند.',
            'asXML خروجی XML تولید می‌کند و برای فضای نام‌ها registerXPathNamespace لازم است.',
            'خطاهای بارگذاری را با libxml_use_internal_errors مدیریت کنید و از LIBXML_NONET برای جلوگیری از دسترسی شبکه استفاده نمایید.'
        ],
        table: {
            headers: ['متد/تابع', 'کار', 'خروجی'],
            rows: [
                ['simplexml_load_string', 'بارگذاری رشته', 'SimpleXMLElement یا false'],
                ['simplexml_load_file', 'بارگذاری فایل', 'SimpleXMLElement یا false'],
                ['getName', 'نام عنصر', 'رشته'],
                ['children / attributes', 'فرزندان / ویژگی‌ها', 'شیء قابل پیمایش'],
                ['addChild / addAttribute', 'افزودن', 'عنصر جدید'],
                ['xpath', 'جستجوی XPath', 'آرایه'],
                ['asXML', 'خروجی XML', 'رشته یا ذخیره فایل'],
                ['registerXPathNamespace', 'ثبت فضای نام', 'برای XPath']
            ]
        },
        code: {
            caption: 'خواندن، جستجو و تغییر XML با SimpleXML',
            lang: 'php',
            source: String.raw`<?php
$xml = '<?xml version="1.0" encoding="UTF-8"?>
<catalog>
    <book id="1"><title>PHP Basics</title><price>25.50</price></book>
    <book id="2"><title>MySQL Guide</title><price>30.00</price></book>
</catalog>';

$catalog = simplexml_load_string($xml, SimpleXMLElement::class, LIBXML_NONET);
if ($catalog === false) {
    echo "Invalid XML\n";
    exit(1);
}

echo "Root: " . $catalog->getName() . "\n";
echo "Books: " . count($catalog->book) . "\n";
echo "First: " . $catalog->book[0]->title . " (#" . $catalog->book[0]["id"] . ")\n";

$titles = $catalog->xpath("//book/title");
echo "Titles: " . implode(", ", array_map("strval", $titles)) . "\n";

$catalog->book[0]->price = "27.00";
echo "Updated price: " . $catalog->book[0]->price . "\n";

$new = $catalog->addChild("book");
$new->addAttribute("id", "3");
$new->addChild("title", "XML Guide");
$new->addChild("price", "20.00");
echo "After add: " . count($catalog->book) . "\n";
echo "Attributes on second: " . count($catalog->book[1]->attributes()) . "\n";
echo "Output has new: " . (str_contains($catalog->asXML(), "XML Guide") ? "yes" : "no") . "\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Root: catalog
Books: 2
First: PHP Basics (#1)
Titles: PHP Basics, MySQL Guide
Updated price: 27.00
After add: 3
Attributes on second: 1
Output has new: yes`
        },
        tip: 'برای XMLهای بزرگ یا ویرایش‌های پیچیده DOMDocument کنترل بیشتری دارد و برای فایل‌های بسیار بزرگ XMLReader یا Expat کم‌مصرف‌تر است؛ SimpleXML را برای ساختارهای کوچک و متوسط انتخاب کنید.'
    },
    {
        id: 'php-reference-stream',
        num: '112',
        title: 'PHP Stream',
        group: 'PHP Reference',
        summary: 'جریان‌ها (Streams) لایهٔ یکپارچه‌ای برای خواندن و نوشتن فایل، حافظه، شبکه و منابع دیگر فراهم می‌کنند. توابع fopen، fwrite، fread، stream_get_contents، stream_copy_to_stream، stream_context_create، stream_get_meta_data و stream_filter_append ابزارهای اصلی این گروه هستند.',
        points: [
            'fopen یک جریان با حالت مشخص (r، w، a، r+ و غیره) باز می‌کند و در خطا false می‌دهد.',
            'php://memory و php://temp جریان‌های حافظه‌ای هستند؛ memory همیشه در حافظه و temp پس از حد مشخص به فایل موقت منتقل می‌شود.',
            'fwrite داده را می‌نویسد و fread یا stream_get_contents داده را می‌خواند؛ fseek و rewind موقعیت اشاره‌گر را تغییر می‌دهند.',
            'stream_copy_to_stream داده را از یک جریان به جریان دیگر منتقل می‌کند و تعداد بایت‌ها را برمی‌گرداند.',
            'stream_get_meta_data اطلاعاتی مانند seekable، wrapper_type، stream_type و mode را می‌دهد.',
            'stream_context_create گزینه‌هایی برای پوشش‌های HTTP، FTP یا SSL تعیین می‌کند.',
            'stream_filter_append فیلتری مانند string.toupper یا convert.iconv به جریان اضافه می‌کند.',
            'برای خواندن فایل‌های بسیار بزرگ، جریان‌ها مصرف حافظه را کنترل می‌کنند و نباید کل فایل را یک‌جا در حافظه خواند.'
        ],
        table: {
            headers: ['تابع', 'کار', 'نکته'],
            rows: [
                ['fopen / fclose', 'باز و بستن جریان', 'حالت دسترسی'],
                ['fread / fwrite', 'خواندن / نوشتن', 'تعداد بایت'],
                ['stream_get_contents', 'خواندن باقی جریان', 'حافظه'],
                ['stream_copy_to_stream', 'کپی جریان', 'خروجی تعداد بایت'],
                ['fseek / rewind', 'تغییر موقعیت', 'SEEK_SET'],
                ['stream_get_meta_data', 'اطلاعات جریان', 'seekable, mode'],
                ['stream_context_create', 'تنظیمات پوشش', 'HTTP/SSL'],
                ['stream_filter_append', 'فیلتر جریان', 'string.toupper']
            ]
        },
        code: {
            caption: 'کار با جریان‌های حافظه و کپی جریان',
            lang: 'php',
            source: String.raw`<?php
$stream = fopen("php://memory", "r+");
if ($stream === false) {
    echo "Cannot open stream\n";
    exit(1);
}

fwrite($stream, "stream data");
rewind($stream);
echo "Content: " . stream_get_contents($stream) . "\n";
echo "Size: " . ftell($stream) . "\n";

rewind($stream);
$copy = fopen("php://temp", "w+b");
$copied = stream_copy_to_stream($stream, $copy);
echo "Copied bytes: $copied\n";
rewind($copy);
echo "Copy content: " . stream_get_contents($copy) . "\n";

$meta = stream_get_meta_data($stream);
echo "Seekable: " . ($meta["seekable"] ? "yes" : "no") . "\n";
echo "Wrapper: " . $meta["wrapper_type"] . "\n";
echo "Mode: " . $meta["mode"] . "\n";

fclose($stream);
fclose($copy);
echo "Closed: yes\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Content: stream data
Size: 11
Copied bytes: 11
Copy content: stream data
Seekable: yes
Wrapper: PHP
Mode: w+b
Closed: yes`
        },
        tip: 'هنگام استفاده از پوشش‌های شبکه‌ای مانند HTTP یا FTP، گزینه‌های SSL، زمان‌بندی و اندازهٔ پاسخ را محدود کنید و از باز کردن URLهای ورودی کاربر بدون فهرست سفید خودداری نمایید.'
    },
    {
        id: 'php-reference-string',
        num: '113',
        title: 'PHP String',
        group: 'PHP Reference',
        summary: 'گروه String شامل توابع ساخت، جستجو، برش، جایگزینی، تغییر حروف، قالب‌بندی و تقسیم رشته است. توابعی مانند strlen، strpos، substr، str_replace، str_contains، explode، implode، trim و str_pad پرکاربردترین‌ها هستند و برای متن فارسی باید توابع mb_* را در نظر گرفت.',
        points: [
            'strlen طول بایت‌ها را برمی‌گرداند؛ برای طول نویسه‌های UTF-8 از mb_strlen استفاده کنید.',
            'strpos و stripos موقعیت اولین وقوع را پیدا می‌کنند و باید با === false مقایسه شوند چون اندیس 0 مقدار false نیست.',
            'substr برش رشته، str_replace جایگزینی و str_contains/str_starts_with/str_ends_with بررسی وجود و ابتدا و انتها را انجام می‌دهند.',
            'strtolower، strtoupper، ucfirst، ucwords و lcfirst حروف را تغییر می‌دهند.',
            'trim، ltrim و rtrim فاصله‌ها یا نویسه‌های مشخص را از ابتدا و انتها حذف می‌کنند.',
            'explode رشته را به آرایه تقسیم می‌کند و implode آرایه را به رشته می‌چسباند.',
            'str_pad رشته را با نویسهٔ مشخص تا طول دلخواه پر می‌کند و str_repeat رشته را تکرار می‌نماید.',
            'sprintf و printf قالب‌بندی نوع‌دار انجام می‌دهند و number_format اعداد را با جداکننده نمایش می‌دهد.',
            'برای جستجو و جایگزینی الگویی از توابع preg_* و برای امنیت HTML از htmlspecialchars استفاده کنید.'
        ],
        table: {
            headers: ['تابع', 'کار', 'نمونه'],
            rows: [
                ['strlen / mb_strlen', 'طول رشته', 'بایت / نویسه'],
                ['strpos', 'موقعیت زیررشته', 'با === false بررسی شود'],
                ['substr', 'برش', 'substr($s, 6, 3)'],
                ['str_replace', 'جایگزینی', 'str_replace("a", "b", $s)'],
                ['str_contains', 'شامل بودن', 'PHP 8+'],
                ['explode / implode', 'تقسیم / اتصال', 'آرایه ↔ رشته'],
                ['trim', 'حذف فاصله‌ها', 'ابتدا و انتها'],
                ['str_pad / str_repeat', 'پر کردن / تکرار', '007 / ababab'],
                ['strtolower / ucfirst', 'تغییر حروف', 'php / Php']
            ]
        },
        code: {
            caption: 'عملیات رایج روی رشته',
            lang: 'php',
            source: String.raw`<?php
$text = "  Hello PHP World  ";
$trimmed = trim($text);

echo "Length: " . strlen($trimmed) . "\n";
echo "Words: " . str_word_count($trimmed) . "\n";
echo "Reversed: " . strrev("Learn") . "\n";
echo "Position: " . strpos($trimmed, "PHP") . "\n";
echo "Substring: " . substr($trimmed, 6, 3) . "\n";
echo "Replaced: " . str_replace("World", "Sara", $trimmed) . "\n";
echo "Lower: " . strtolower("PHP") . "\n";
echo "Upper first: " . ucfirst("php") . "\n";
echo "Padded: " . str_pad("7", 3, "0", STR_PAD_LEFT) . "\n";
echo "Repeat: " . str_repeat("ab", 3) . "\n";
echo "Contains PHP: " . (str_contains($trimmed, "PHP") ? "yes" : "no") . "\n";
echo "Starts Hello: " . (str_starts_with($trimmed, "Hello") ? "yes" : "no") . "\n";
echo "Ends World: " . (str_ends_with($trimmed, "World") ? "yes" : "no") . "\n";

$parts = explode(" ", $trimmed);
echo "Parts: " . implode(", ", $parts) . "\n";
echo "Formatted: " . number_format(1234.5, 1) . "\n";
echo "sprintf: " . sprintf("%s has %d items", "Cart", 3) . "\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Length: 15
Words: 3
Reversed: nraeL
Position: 6
Substring: PHP
Replaced: Hello PHP Sara
Lower: php
Upper first: Php
Padded: 007
Repeat: ababab
Contains PHP: yes
Starts Hello: yes
Ends World: yes
Parts: Hello, PHP, World
Formatted: 1,234.5
sprintf: Cart has 3 items`
        },
        tip: 'در متن‌های فارسی و UTF-8 از strlen برای شمارش نویسه استفاده نکنید؛ توابع mb_strlen، mb_substr و mb_strpos را به کار ببرید و برای نمایش در HTML همیشه htmlspecialchars را فراموش نکنید.'
    },
    {
        id: 'php-reference-var-handling',
        num: '114',
        title: 'PHP Var Handling',
        group: 'PHP Reference',
        summary: 'توابع Variable Handling برای بررسی نوع، وجود، خالی بودن و تبدیل متغیرها استفاده می‌شوند. isset، empty، unset، is_*، gettype، settype، intval، floatval، strval، boolval، var_dump، var_export و print_r مهم‌ترین ابزارهای این گروه‌اند.',
        points: [
            'isset بررسی می‌کند متغیر تعریف شده و مقدارش null نباشد؛ روی null مقدار false می‌دهد.',
            'empty برای مقادیر "", 0, "0", null, false و آرایهٔ خالی true برمی‌گرداند.',
            'unset متغیر یا کلید آرایه را حذف می‌کند و پس از آن isset مقدار false می‌دهد.',
            'توابع is_int، is_float، is_string، is_bool، is_array، is_object، is_null و is_numeric نوع را بدون تغییر بررسی می‌کنند.',
            'gettype نام نوع را به‌صورت رشته می‌دهد و settype نوع متغیر را درجا تغییر می‌دهد.',
            'intval، floatval، strval و boolval تبدیل صریح انجام می‌دهند و در تبدیل رشتهٔ غیرعددی به عدد صفر می‌دهند.',
            'var_dump نوع و مقدار را با جزئیات چاپ می‌کند، var_export خروجی قابل استفادهٔ مجدد می‌دهد و print_r برای خواندن ساختار است.',
            'is_numeric رشته‌های عددی و اعداد را می‌پذیرد و برای اعتبارسنجی ورودی مناسب‌تر از is_int است، اما همچنان filter_var لازم است.'
        ],
        table: {
            headers: ['تابع', 'کار', 'نکته'],
            rows: [
                ['isset', 'تعریف‌شده و غیر null', 'null → false'],
                ['empty', 'خالی بودن', '"0" → true'],
                ['unset', 'حذف متغیر', 'isset → false'],
                ['is_*', 'بررسی نوع', 'بدون تغییر'],
                ['gettype / settype', 'خواندن / تغییر نوع', 'settype درجا'],
                ['intval / floatval', 'تبدیل عددی', 'رشتهٔ نامعتبر → 0'],
                ['strval / boolval', 'تبدیل رشته / بولین', 'صریح'],
                ['var_dump / var_export', 'نمایش ساختار', 'اشکال‌زدایی']
            ]
        },
        code: {
            caption: 'بررسی نوع، مقدار خالی و تبدیل متغیر',
            lang: 'php',
            source: String.raw`<?php
$var = "42";
echo "Type: " . gettype($var) . "\n";
echo "Is numeric: " . (is_numeric($var) ? "yes" : "no") . "\n";

$int = intval($var);
echo "Int value: $int, type: " . gettype($int) . "\n";
echo "Float: " . floatval("3.5") . "\n";
echo "Bool from zero: " . (boolval("0") ? "true" : "false") . "\n";

$empty = "";
echo "Empty string: " . (empty($empty) ? "yes" : "no") . "\n";

$nullVar = null;
echo "Is null: " . (is_null($nullVar) ? "yes" : "no") . "\n";
echo "Isset null: " . (isset($nullVar) ? "yes" : "no") . "\n";

$arr = ["a" => 1];
echo "Array: " . (is_array($arr) ? "yes" : "no") . "\n";

$set = 5;
settype($set, "string");
echo "After settype: " . gettype($set) . " = $set\n";
unset($set);
echo "After unset: " . (isset($set) ? "yes" : "no") . "\n";

var_dump($int);
echo "Var export: " . var_export(true, true) . "\n";
echo "Print r: " . print_r(true, true) . "\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Type: string
Is numeric: yes
Int value: 42, type: integer
Float: 3.5
Bool from zero: false
Empty string: yes
Is null: yes
Isset null: no
Array: yes
After settype: string = 5
After unset: no
int(42)
Var export: true
Print r: 1`
        },
        tip: 'برای بررسی وجود کلید آرایه از array_key_exists استفاده کنید، چون isset برای کلیدی با مقدار null false برمی‌گرداند و ممکن است وجود کلید را از دست بدهید.'
    },
    {
        id: 'php-reference-xml-parser',
        num: '115',
        title: 'PHP XML Parser',
        group: 'PHP Reference',
        summary: 'پردازشگر XML مبتنی بر Expat در PHP توابعی رویدادمحور برای تجزیهٔ جریانی XML دارد. xml_parser_create، xml_set_element_handler، xml_set_character_data_handler، xml_parse، xml_parse_into_struct، xml_get_error_code و xml_error_string ابزارهای این گروه‌اند.',
        points: [
            'xml_parser_create یک منبع پردازشگر می‌سازد و باید در پایان با xml_parser_free آزاد شود.',
            'xml_set_element_handler دو callback برای شروع و پایان عنصر ثبت می‌کند و نام عنصر و ویژگی‌ها را تحویل می‌دهد.',
            'xml_set_character_data_handler متن عناصر را تحویل می‌دهد؛ متن ممکن است در چند فراخوانی تقسیم شود.',
            'xml_parse داده را تجزیه می‌کند؛ برای داده‌های حجیم می‌توان آن را در تکه‌های متوالی صدا زد و مقدار نهایی true داد.',
            'xml_parse_into_struct سند را به آرایه‌ای از عناصر با کلیدهای tag، type، value، attributes و level تبدیل می‌کند.',
            'xml_parser_set_option گزینه‌هایی مانند XML_OPTION_CASE_FOLDING و XML_OPTION_TARGET_ENCODING را تنظیم می‌کند.',
            'در خطا xml_get_error_code، xml_error_string و xml_get_current_line_number اطلاعات مفیدی می‌دهند.',
            'پردازشگر Expat درخت را در حافظه نگه نمی‌دارد، بنابراین برای فایل‌های بزرگ کم‌مصرف است اما مدیریت ساختار داده بر عهدهٔ برنامه‌نویس است.'
        ],
        table: {
            headers: ['تابع', 'کار', 'نکته'],
            rows: [
                ['xml_parser_create', 'ساخت پردازشگر', 'UTF-8 پیش‌فرض'],
                ['xml_set_element_handler', 'شروع/پایان عنصر', 'دو callback'],
                ['xml_set_character_data_handler', 'متن عنصر', 'ممکن است تکه‌تکه باشد'],
                ['xml_parse', 'تجزیه', 'true در موفقیت'],
                ['xml_parse_into_struct', 'تبدیل به آرایه', 'ساده برای اسناد کوچک'],
                ['xml_parser_set_option', 'تنظیم گزینه', 'CASE_FOLDING'],
                ['xml_get_error_code', 'کد خطا', 'همراه با خط'],
                ['xml_parser_free', 'آزادسازی', 'در پایان']
            ]
        },
        code: {
            caption: 'تجزیهٔ XML به ساختار آرایه‌ای با Expat',
            lang: 'php',
            source: String.raw`<?php
$xml = '<catalog><book id="1"><title>PHP Basics</title></book>'
     . '<book id="2"><title>MySQL Guide</title></book></catalog>';

$parser = xml_parser_create();
xml_parser_set_option($parser, XML_OPTION_CASE_FOLDING, 0);

$values = [];
$index = [];
$ok = xml_parse_into_struct($parser, $xml, $values, $index);
xml_parser_free($parser);

echo "Parsed: " . ($ok ? "yes" : "no") . "\n";
echo "Token count: " . count($values) . "\n";
echo "Root tag: " . $values[0]["tag"] . "\n";

$titles = [];
foreach ($values as $item) {
    if ($item["tag"] === "title" && isset($item["value"])) {
        $titles[] = $item["value"];
    }
}
echo "Titles: " . implode(", ", $titles) . "\n";
echo "Catalog index: " . (isset($index["CATALOG"]) || isset($index["catalog"]) ? "present" : "missing") . "\n";
echo "Last tag: " . $values[count($values) - 1]["tag"] . "\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Parsed: yes
Token count: 8
Root tag: catalog
Titles: PHP Basics, MySQL Guide
Catalog index: present
Last tag: catalog`
        },
        tip: 'در callbackهای Expat هرگز فرض نکنید یک عنصر در یک رویداد کامل می‌شود؛ متن و رویدادها را در متغیرهای حالت جمع کنید و در پایان عنصر نتیجه را نهایی نمایید.'
    },
    {
        id: 'php-reference-zip',
        num: '116',
        title: 'PHP Zip',
        group: 'PHP Reference',
        summary: 'افزونهٔ Zip امکان ساخت، خواندن، استخراج و تغییر آرشیوهای ZIP را از طریق کلاس ZipArchive فراهم می‌کند. متدهای open، addFile، addFromString، extractTo، getFromName، numFiles، close و ثابت‌های CREATE و OVERWRITE اصلی‌ترین ابزارها هستند.',
        points: [
            'کلاس ZipArchive نیازمند افزونهٔ zip است؛ در php.ini باید extension=zip فعال باشد.',
            'open($filename, $flags) آرشیو را باز می‌کند؛ ZipArchive::CREATE آرشیو جدید می‌سازد و ZipArchive::OVERWRITE آن را بازنویسی می‌کند.',
            'addFile فایل موجود را به آرشیو اضافه می‌کند و addFromString محتوا را از رشته اضافه می‌نماید.',
            'extractTo آرشیو را در مسیر مقصد استخراج می‌کند و getFromName محتوای یک عضو را برمی‌گرداند.',
            'numFiles تعداد اعضای آرشیو و getNameIndex نام عضو را برمی‌گرداند؛ getStatusString خطای آخرین عملیات را توضیح می‌دهد.',
            'close آرشیو را می‌بندد و تغییرات را ذخیره می‌کند؛ فراموش کردن آن می‌تواند باعث ناقص ماندن فایل ZIP شود.',
            'در استخراج آرشیوهای نامعتبر، Zip Slip (مسیرهای ../ در نام اعضا) یک خطر امنیتی است؛ نام‌ها را بررسی و مسیر مقصد را محدود کنید.',
            'حجم و تعداد فایل‌های آرشیو را محدود کنید تا حملهٔ Zip Bomb مصرف حافظه و دیسک ایجاد نکند.'
        ],
        table: {
            headers: ['متد/ثابت', 'کار', 'نکته'],
            rows: [
                ['ZipArchive::open', 'باز کردن آرشیو', 'flags'],
                ['CREATE / OVERWRITE', 'ساخت / بازنویسی', 'ثابت‌های open'],
                ['addFile', 'افزودن فایل', 'مسیر فایل'],
                ['addFromString', 'افزودن محتوا', 'نام + رشته'],
                ['extractTo', 'استخراج', 'بررسی Zip Slip'],
                ['getFromName', 'خواندن عضو', 'رشته یا false'],
                ['numFiles / getNameIndex', 'فهرست اعضا', 'تعداد و نام'],
                ['close', 'ذخیره و بستن', 'الزامی']
            ]
        },
        code: {
            caption: 'ساخت، خواندن و پاک‌سازی آرشیو ZIP در صورت فعال بودن افزونه',
            lang: 'php',
            source: String.raw`<?php
$available = class_exists("ZipArchive");
echo "ZipArchive available: " . ($available ? "yes" : "no") . "\n";

if ($available) {
    $path = __DIR__ . "/archive.zip";
    $zip = new ZipArchive();

    if ($zip->open($path, ZipArchive::CREATE | ZipArchive::OVERWRITE) === true) {
        $zip->addFromString("hello.txt", "Hello ZIP");
        $zip->addFromString("data.txt", "123");
        $zip->close();

        $read = new ZipArchive();
        if ($read->open($path) === true) {
            echo "Files: " . $read->numFiles . "\n";
            echo "Content: " . $read->getFromName("hello.txt") . "\n";
            $read->close();
        }

        unlink($path);
        echo "Cleaned: yes\n";
    } else {
        echo "Could not create archive\n";
    }
} else {
    echo "Enable extension=zip in php.ini to run the full example.\n";
}
?>`
        },
        extra: {
            caption: 'خروجی روی محیط بدون افزونهٔ zip',
            lang: 'text',
            source: String.raw`ZipArchive available: no
Enable extension=zip in php.ini to run the full example.`
        },
        tip: 'پیش از استخراج آرشیو آپلودی کاربر، نام اعضا را از نظر مسیرهای ../ و مسیر مطلق بررسی کنید و آرشیو را در پوشه‌ای محدود با سهمیهٔ حجم و تعداد فایل باز نمایید.'
    },
    {
        id: 'php-reference-timezones',
        num: '117',
        title: 'PHP Timezones',
        group: 'PHP Reference',
        summary: 'مدیریت درست منطقهٔ زمانی برای ثبت زمان، نمایش تاریخ به کاربر و محاسبهٔ اختلاف ساعت ضروری است. PHP با date_default_timezone_set، کلاس DateTimeZone، timezone_identifiers_list، timezone_offset_get و ثابت‌های قاره‌ای مانند DateTimeZone::ASIA این کار را انجام می‌دهد.',
        points: [
            'date_default_timezone_set("Asia/Tehran") منطقهٔ زمانی پیش‌فرض اسکریپت را تنظیم می‌کند و date_default_timezone_get آن را برمی‌گرداند.',
            'در php.ini نیز می‌توان date.timezone را تنظیم کرد؛ تنظیم صریح در کد از وابستگی به پیکربندی سرور جلوگیری می‌کند.',
            'new DateTimeZone("Asia/Tehran") یک شیء منطقهٔ زمانی می‌سازد و getName نام آن را می‌دهد.',
            'DateTimeZone::getOffset($datetime) اختلاف با UTC را بر حسب ثانیه برمی‌گرداند؛ برای Asia/Tehran معمولاً 12600 ثانیه (ساعت 3:30) است.',
            'DateTime::setTimezone منطقهٔ زمانی یک تاریخ را تغییر می‌دهد بدون اینکه لحظهٔ زمانی عوض شود.',
            'timezone_identifiers_list() فهرست نام‌های معتبر را می‌دهد و می‌توان آن را با ثابت‌های DateTimeZone::AFRICA، ASIA، EUROPE و غیره محدود کرد.',
            'timezone_abbreviations_list فهرست اختصارها را می‌دهد و timezone_name_from_abbr برای یافتن نام از اختصار استفاده می‌شود.',
            'برای ذخیره در پایگاه‌داده زمان را در UTC ذخیره کنید و هنگام نمایش به منطقهٔ زمانی کاربر تبدیل نمایید تا تغییر ساعت تابستانی و اختلاف کاربران مدیریت شود.'
        ],
        table: {
            headers: ['تابع/متد/ثابت', 'کار', 'نکته'],
            rows: [
                ['date_default_timezone_set', 'تنظیم پیش‌فرض', 'Asia/Tehran'],
                ['date_default_timezone_get', 'خواندن پیش‌فرض', 'رشته'],
                ['new DateTimeZone', 'ساخت منطقه', 'نام معتبر'],
                ['getOffset', 'اختلاف با UTC', 'ثانیه'],
                ['setTimezone', 'تبدیل نمایش', 'لحظه ثابت می‌ماند'],
                ['timezone_identifiers_list', 'فهرست نام‌ها', 'قابل فیلتر با قاره'],
                ['DateTimeZone::ASIA', 'فیلتر قاره', 'ثابت'],
                ['UTC', 'مرجع جهانی', 'ذخیره‌سازی']
            ]
        },
        code: {
            caption: 'تنظیم منطقهٔ زمانی و تبدیل تهران به UTC',
            lang: 'php',
            source: String.raw`<?php
date_default_timezone_set("Asia/Tehran");
echo "Default: " . date_default_timezone_get() . "\n";

$tehran = new DateTimeZone("Asia/Tehran");
$dt = new DateTimeImmutable("2024-01-15 12:00:00", $tehran);

echo "Tehran: " . $dt->format("Y-m-d H:i:s P") . "\n";

$utc = $dt->setTimezone(new DateTimeZone("UTC"));
echo "UTC: " . $utc->format("Y-m-d H:i:s P") . "\n";

echo "Offset seconds: " . $tehran->getOffset($dt) . "\n";
echo "Name: " . $tehran->getName() . "\n";

$asia = timezone_identifiers_list(DateTimeZone::ASIA);
echo "Asia list: " . (in_array("Asia/Tehran", $asia, true) ? "contains Tehran" : "missing") . "\n";
echo "Total zones > 400: " . (count(timezone_identifiers_list()) > 400 ? "yes" : "no") . "\n";
echo "UTC name: " . (new DateTimeZone("UTC"))->getName() . "\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Default: Asia/Tehran
Tehran: 2024-01-15 12:00:00 +03:30
UTC: 2024-01-15 08:30:00 +00:00
Offset seconds: 12600
Name: Asia/Tehran
Asia list: contains Tehran
Total zones > 400: yes
UTC name: UTC`
        },
        tip: 'هرگز منطقهٔ زمانی را از ورودی کاربر بدون بررسی در timezone_identifiers_list قرار ندهید و برای مقایسه و ذخیره‌سازی همیشه از UTC استفاده کنید؛ تبدیل به وقت محلی را فقط در لایهٔ نمایش انجام دهید.'
    }
);
