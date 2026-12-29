COURSE_LESSONS.push(
    {
        id: 'php-sessions',
        num: '36',
        title: 'PHP Sessions',
        group: 'PHP Advanced',
        summary: 'نشست‌ها (Sessions) راهی برای نگه‌داشتن اطلاعات کاربر بین درخواست‌های مختلف روی سرور هستند. PHP یک شناسهٔ نشست را در کوکی مرورگر نگه می‌دارد و داده‌های واقعی در فایل یا ذخیره‌ساز سمت سرور ذخیره می‌شوند، پس برای داده‌های حساس مناسب‌تر از کوکی‌اند.',
        points: [
            'جلسه با session_start() آغاز می‌شود و این تابع باید پیش از هر خروجی HTML صدا زده شود.',
            'داده‌های نشست در آرایهٔ $_SESSION با کلیدهای دلخواه ذخیره می‌شوند.',
            'برای پایان دادن به نشست، $_SESSION را خالی کنید و session_destroy() را صدا بزنید.',
            'پس از ورود موفق کاربر، session_regenerate_id(true) را صدا بزنید تا حملهٔ fixation کاهش یابد.',
            'شناسهٔ نشست معمولاً در کوکی PHPSESSID ذخیره می‌شود؛ گزینه‌های httponly، secure و samesite را در php.ini یا session_set_cookie_params تنظیم کنید.',
            'برای انقضای خودکار نشست می‌توان زمان آخرین فعالیت را در $_SESSION ذخیره کرد و پس از مدت مشخص آن را باطل نمود.',
            'در محیط‌های چندسروری باید ذخیره‌ساز نشست را به منبع مشترک مانند Redis یا پایگاه‌داده منتقل کرد.'
        ],
        table: {
            headers: ['تابع/متغیر', 'کار', 'نکته'],
            rows: [
                ['session_start()', 'شروع یا ادامهٔ نشست', 'قبل از خروجی'],
                ['$_SESSION', 'ذخیرهٔ داده‌ها', 'سمت سرور'],
                ['session_destroy()', 'پایان نشست', 'همراه با خالی کردن آرایه'],
                ['session_regenerate_id(true)', 'تولید شناسهٔ جدید', 'پس از ورود'],
                ['session_name()', 'نام کوکی نشست', 'پیش‌فرض PHPSESSID'],
                ['session_unset()', 'خالی کردن متغیرها', 'پاک‌سازی نشست جاری']
            ]
        },
        code: {
            caption: 'ورود، بررسی و خروج از نشست',
            lang: 'php',
            source: String.raw`<?php
session_start();

if (isset($_GET["login"])) {
    session_regenerate_id(true);
    $_SESSION["user"] = "Sara";
    $_SESSION["role"] = "admin";
    echo "Logged in as " . $_SESSION["user"] . "\n";
}

if (isset($_GET["logout"])) {
    $_SESSION = [];
    if (ini_get("session.use_cookies")) {
        $params = session_get_cookie_params();
        setcookie(
            session_name(),
            "",
            time() - 42000,
            $params["path"],
            $params["domain"],
            $params["secure"],
            $params["httponly"]
        );
    }
    session_destroy();
    echo "Logged out\n";
}

if (isset($_SESSION["user"])) {
    echo "Active user: " . $_SESSION["user"] . " (" . $_SESSION["role"] . ")\n";
} else {
    echo "Guest session\n";
}
?>`
        },
        extra: {
            caption: 'خروجی درخواست اول، سپس ?login=1 و سپس ?logout=1',
            lang: 'text',
            source: String.raw`Guest session
Logged in as Sara
Active user: Sara (admin)
Logged out`
        },
        tip: 'در خروج از نشست، اول $_SESSION را خالی کنید و سپس session_destroy را صدا بزنید؛ اگر کوکی نشست را هم پاک نکنید مرورگر ممکن است همان شناسهٔ قدیمی را بفرستد.'
    },
    {
        id: 'php-filters',
        num: '37',
        title: 'PHP Filters',
        group: 'PHP Advanced',
        summary: 'فیلترها برای اعتبارسنجی و پاک‌سازی داده‌های ورودی به کار می‌روند. PHP توابع filter_var و filter_input و مجموعه‌ای از فیلترهای آماده برای ایمیل، URL، عدد صحیح، IP، بولین و حذف نویسه‌های نامعتبر دارد.',
        points: [
            'filter_var($value, $filter) یک مقدار را اعتبارسنجی یا پاک‌سازی می‌کند.',
            'filter_input(INPUT_GET یا INPUT_POST, $name, $filter) مقدار را مستقیم از ورودی درخواست می‌خواند.',
            'فیلترهای اعتبارسنجی مانند FILTER_VALIDATE_EMAIL در صورت نامعتبر بودن false برمی‌گردانند.',
            'فیلترهای پاک‌سازی مانند FILTER_SANITIZE_NUMBER_INT نویسه‌های غیرمجاز را حذف می‌کنند.',
            'می‌توان با گزینهٔ FILTER_NULL_ON_FAILURE به‌جای false مقدار null دریافت کرد.',
            'برای فیلترهای برداری از filter_var_array و filter_input_array استفاده می‌شود.',
            'فیلترها جای اعتبارسنجی منطق کسب‌وکار را نمی‌گیرند؛ مثلاً ایمیل معتبر ممکن است هنوز متعلق به کاربر نباشد.'
        ],
        table: {
            headers: ['فیلتر', 'نوع', 'خروجی'],
            rows: [
                ['FILTER_VALIDATE_EMAIL', 'اعتبارسنجی', 'ایمیل یا false'],
                ['FILTER_VALIDATE_URL', 'اعتبارسنجی', 'URL یا false'],
                ['FILTER_VALIDATE_INT', 'اعتبارسنجی', 'عدد صحیح یا false'],
                ['FILTER_VALIDATE_IP', 'اعتبارسنجی', 'IP یا false'],
                ['FILTER_VALIDATE_BOOLEAN', 'اعتبارسنجی', 'true یا false'],
                ['FILTER_SANITIZE_NUMBER_INT', 'پاک‌سازی', 'فقط رقم و علامت'],
                ['FILTER_SANITIZE_EMAIL', 'پاک‌سازی', 'حذف نویسه‌های غیرمجاز']
            ]
        },
        code: {
            caption: 'اعتبارسنجی و پاک‌سازی با filter_var',
            lang: 'php',
            source: String.raw`<?php
$age = "42";
var_dump(filter_var($age, FILTER_VALIDATE_INT));

$bad = "abc";
var_dump(filter_var($bad, FILTER_VALIDATE_INT));

$email = "sara@example.com";
var_dump(filter_var($email, FILTER_VALIDATE_EMAIL));

$url = "https://example.com";
var_dump(filter_var($url, FILTER_VALIDATE_URL));

$ip = "192.168.1.10";
var_dump(filter_var($ip, FILTER_VALIDATE_IP));

$flag = "true";
var_dump(filter_var($flag, FILTER_VALIDATE_BOOLEAN));

$number = "Price: 1,250-";
echo "Sanitized number: " . filter_var($number, FILTER_SANITIZE_NUMBER_INT) . "\n";

$text = "<b>Hello</b>";
echo "Special chars: " . filter_var($text, FILTER_SANITIZE_SPECIAL_CHARS) . "\n";

$nullable = filter_var("bad", FILTER_VALIDATE_INT, FILTER_NULL_ON_FAILURE);
var_dump($nullable);
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`int(42)
bool(false)
string(16) "sara@example.com"
string(19) "https://example.com"
string(12) "192.168.1.10"
bool(true)
Sanitized number: 1250-
Special chars: &#60;b&#62;Hello&#60;/b&#62;
NULL`
        },
        tip: 'برای نمایش متن در HTML از htmlspecialchars استفاده کنید و از فیلترها برای تبدیل و بررسی نوع داده بهره ببرید؛ هیچ فیلتری به‌تنهایی همهٔ خطرهای امنیتی را حذف نمی‌کند.'
    },
    {
        id: 'php-filters-advanced',
        num: '38',
        title: 'PHP Filters Advanced',
        group: 'PHP Advanced',
        summary: 'در برنامه‌های واقعی چند ورودی را هم‌زمان بررسی می‌کنیم و گاهی به محدودهٔ عدد، گزینه‌های اضافه یا تابع سفارشی نیاز داریم. PHP با filter_var_array، filter_input_array، گزینه‌های min_range/max_range و فیلتر FILTER_CALLBACK این کار را ممکن می‌کند.',
        points: [
            'filter_var_array چند مقدار را با یک آرایهٔ تعریف فیلتر به‌صورت هم‌زمان بررسی می‌کند.',
            'filter_input_array همان کار را مستقیم روی داده‌های GET، POST یا COOKIE انجام می‌دهد.',
            'برای هر فیلد می‌توان آرایه‌ای با کلیدهای filter و options تعریف کرد.',
            'گزینه‌های min_range و max_range محدودهٔ مجاز عدد صحیح را تعیین می‌کنند.',
            'FILTER_CALLBACK یک تابع دلخواه را روی مقدار اجرا می‌کند و برای تبدیل‌های سفارشی مناسب است.',
            'با FILTER_REQUIRE_ARRAY می‌توان بررسی کرد که مقدار حتماً آرایه باشد و اعضای آن را فیلتر کرد.',
            'خروجی filter_var_array برای هر کلید مقدار فیلترشده یا false (یا null در صورت فعال بودن پرچم) را می‌دهد.'
        ],
        table: {
            headers: ['ابزار', 'کار', 'نمونه'],
            rows: [
                ['filter_var_array', 'فیلتر چند مقدار', '$result = filter_var_array($data, $filters)'],
                ['filter_input_array', 'فیلتر مستقیم ورودی', 'INPUT_POST'],
                ['min_range / max_range', 'محدودهٔ عدد', '18 تا 99'],
                ['FILTER_CALLBACK', 'تابع سفارشی', 'fn($v) => ucfirst($v)'],
                ['FILTER_REQUIRE_ARRAY', 'الزام آرایه', 'آرایهٔ تگ‌ها'],
                ['FILTER_NULL_ON_FAILURE', 'null به‌جای false', 'تشخیص خطا از مقدار خالی']
            ]
        },
        code: {
            caption: 'فیلتر چندمقداری و callback سفارشی',
            lang: 'php',
            source: String.raw`<?php
$data = [
    "age" => "25",
    "email" => "sara@example.com",
    "score" => "150",
    "website" => "not-a-url",
];

$filters = [
    "age" => [
        "filter" => FILTER_VALIDATE_INT,
        "options" => ["min_range" => 18, "max_range" => 99],
    ],
    "email" => FILTER_VALIDATE_EMAIL,
    "score" => [
        "filter" => FILTER_VALIDATE_INT,
        "options" => ["min_range" => 0, "max_range" => 100],
    ],
    "website" => FILTER_VALIDATE_URL,
];

$result = filter_var_array($data, $filters);
var_export($result);
echo "\n";

$name = filter_var("sara", FILTER_CALLBACK, [
    "options" => fn($value) => ucfirst(strtolower($value)),
]);
echo "Callback: $name\n";

$scores = filter_var_array(
    ["math" => "18", "science" => "-2", "art" => "20"],
    [
        "math" => ["filter" => FILTER_VALIDATE_INT, "options" => ["min_range" => 0, "max_range" => 20]],
        "science" => ["filter" => FILTER_VALIDATE_INT, "options" => ["min_range" => 0, "max_range" => 20]],
        "art" => ["filter" => FILTER_VALIDATE_INT, "options" => ["min_range" => 0, "max_range" => 20]],
    ]
);
echo "Math: " . $scores["math"] . "\n";
echo "Science valid: " . ($scores["science"] !== false ? "yes" : "no") . "\n";
echo "Art: " . $scores["art"] . "\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`array (
  'age' => 25,
  'email' => 'sara@example.com',
  'score' => false,
  'website' => false,
)
Callback: Sara
Math: 18
Science valid: no
Art: 20`
        },
        tip: 'وقتی false هم می‌تواند مقدار معتبری برای یک فیلد باشد، از FILTER_NULL_ON_FAILURE استفاده کنید تا خطا از مقدار واقعی قابل تشخیص باشد.'
    },
    {
        id: 'php-callback-functions',
        num: '39',
        title: 'PHP Callback Functions',
        group: 'PHP Advanced',
        summary: 'تابع callback تابعی است که به‌عنوان آرگومان به تابع دیگری داده می‌شود تا آن تابع در زمان مناسب آن را اجرا کند. array_map، array_filter، usort و preg_replace_callback از مهم‌ترین توابعی هستند که callback می‌پذیرند.',
        points: [
            'callback می‌تواند نام یک تابع به‌صورت رشته، یک closure، یک arrow function یا آرایه‌ای از شیء و نام متد باشد.',
            'array_map تابع callback را روی همهٔ اعضای آرایه اجرا می‌کند و آرایهٔ نتیجه را برمی‌گرداند.',
            'array_filter اعضایی را نگه می‌دارد که callback برای آن‌ها مقدار درست برگرداند.',
            'usort آرایه را با تابع مقایسه‌ای که باید عدد منفی، صفر یا مثبت برگرداند مرتب می‌کند.',
            'closureها با use می‌توانند متغیرهای بیرون را کپی کنند؛ برای تغییر متغیر بیرون از &$variable استفاده می‌شود.',
            'arrow function با fn تعریف می‌شود و متغیرهای بیرون را به‌صورت خودکار با مقدار می‌گیرد.',
            'call_user_func و call_user_func_array فراخوانی پویا را ممکن می‌کنند و is_callable اعتبار callback را بررسی می‌کند.'
        ],
        table: {
            headers: ['تابع', 'callback', 'کاربرد'],
            rows: [
                ['array_map', 'یک مقدار → یک مقدار', 'تبدیل همهٔ اعضا'],
                ['array_filter', 'یک مقدار → bool', 'فیلتر کردن'],
                ['usort', 'دو مقدار → عدد', 'مرتب‌سازی سفارشی'],
                ['preg_replace_callback', 'آرایهٔ تطابق → رشته', 'جایگزینی پویا'],
                ['call_user_func', 'فراخوانی با آرگومان‌ها', 'فراخوانی پویا'],
                ['is_callable', 'بررسی قابل فراخوانی بودن', 'اعتبارسنجی']
            ]
        },
        code: {
            caption: 'callback در map، filter، sort و closure',
            lang: 'php',
            source: String.raw`<?php
function double($n)
{
    return $n * 2;
}

$numbers = [1, 2, 3, 4];
$doubled = array_map("double", $numbers);
echo "Doubled: " . implode(", ", $doubled) . "\n";

$evens = array_filter($numbers, fn($n) => $n % 2 === 0);
echo "Evens: " . implode(", ", $evens) . "\n";

$people = [
    ["name" => "Sara", "age" => 28],
    ["name" => "Ali", "age" => 22],
    ["name" => "Mina", "age" => 31],
];
usort($people, fn($a, $b) => $a["age"] <=> $b["age"]);
echo "Sorted: " . implode(", ", array_column($people, "name")) . "\n";

$multiplier = 3;
$times = function ($n) use ($multiplier) {
    return $n * $multiplier;
};
echo "Closure: " . implode(", ", array_map($times, [2, 4, 6])) . "\n";

echo "call_user_func: " . call_user_func("double", 5) . "\n";

class Greeter
{
    public function greet($name)
    {
        return "Hello, $name";
    }
}

$greeter = new Greeter();
echo "Method callback: " . call_user_func([$greeter, "greet"], "Sara") . "\n";
echo "Static: " . implode(", ", array_map("strtoupper", ["a", "b"])) . "\n";
echo "Callable: " . (is_callable("double") ? "yes" : "no") . "\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Doubled: 2, 4, 6, 8
Evens: 2, 4
Sorted: Ali, Sara, Mina
Closure: 6, 12, 18
call_user_func: 10
Method callback: Hello, Sara
Static: A, B
Callable: yes`
        },
        tip: 'هرگز نام تابع callback را مستقیماً از ورودی کاربر بدون بررسی is_callable یا فهرست سفید نگیرید؛ این کار می‌تواند به فراخوانی توابع حساس منجر شود.'
    },
    {
        id: 'php-json',
        num: '40',
        title: 'PHP JSON',
        group: 'PHP Advanced',
        summary: 'JSON یک قالب سبک برای تبادل داده بین سرور و کلاینت است. PHP با توابع json_encode و json_decode آرایه‌ها و شیءها را به JSON و برعکس تبدیل می‌کند و برای APIها، ذخیرهٔ تنظیمات و Ajax کاربرد فراوان دارد.',
        points: [
            'json_encode مقدار PHP را به رشتهٔ JSON تبدیل می‌کند و در خطا false برمی‌گرداند.',
            'json_decode رشتهٔ JSON را به مقدار PHP تبدیل می‌کند؛ با آرگومان دوم true به آرایهٔ انجمنی و در غیر این صورت به شیء برمی‌گردد.',
            'پرچم‌هایی مثل JSON_PRETTY_PRINT و JSON_UNESCAPED_UNICODE خروجی را خوانا و فارسی را سالم نگه می‌دارند.',
            'برای پرتاب استثنا در خطای کدگذاری یا کدگشایی از JSON_THROW_ON_ERROR استفاده کنید.',
            'توابع json_last_error و json_last_error_msg علت آخرین خطا را گزارش می‌دهند.',
            'در PHP 8.1 به بعد نوع‌های اضافی مانند enumها هم پشتیبانی می‌شوند و در نسخه‌های قدیمی‌تر می‌توان از JsonSerializable استفاده کرد.',
            'هنگام چاپ JSON داخل HTML از پرچم‌های امنیتی مانند JSON_HEX_TAG و JSON_HEX_AMP استفاده کنید.',
            'چالش کد: آرایه‌ای از محصولات را به JSON تبدیل کنید، دوباره بخوانید و جمع قیمت‌ها را حساب کنید.'
        ],
        table: {
            headers: ['تابع/پرچم', 'کار', 'نکته'],
            rows: [
                ['json_encode', 'PHP به JSON', 'false در خطا'],
                ['json_decode', 'JSON به PHP', 'آرگومان دوم true برای آرایه'],
                ['JSON_PRETTY_PRINT', 'خروجی چندخطی', 'خوانایی بیشتر'],
                ['JSON_UNESCAPED_UNICODE', 'حفظ نویسه‌های UTF-8', 'متن فارسی'],
                ['JSON_THROW_ON_ERROR', 'پرت کردن استثنا', 'PHP 7.3+'],
                ['json_last_error_msg', 'پیام آخرین خطا', 'اشکال‌زدایی'],
                ['JsonSerializable', 'کنترل خروجی شیء', 'متد jsonSerialize']
            ]
        },
        code: {
            caption: 'تبدیل آرایه به JSON و بازگشت',
            lang: 'php',
            source: String.raw`<?php
$user = [
    "name" => "Sara",
    "age" => 28,
    "skills" => ["PHP", "MySQL"],
    "active" => true,
];

$json = json_encode($user, JSON_UNESCAPED_UNICODE);
echo "JSON: $json\n";

$data = json_decode($json, true);
echo "Name: " . $data["name"] . "\n";
echo "Second skill: " . $data["skills"][1] . "\n";

$object = json_decode('{"name":"Ali","age":25}');
echo "Object name: " . $object->name . "\n";
echo "Object age: " . $object->age . "\n";

$invalid = json_decode("{broken", true);
echo "Invalid is null: " . ($invalid === null ? "yes" : "no") . "\n";
echo "JSON error: " . json_last_error_msg() . "\n";
echo "Error code: " . json_last_error() . "\n";

$list = ["a" => 1, "b" => 2];
echo "Pretty:\n" . json_encode($list, JSON_PRETTY_PRINT) . "\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`JSON: {"name":"Sara","age":28,"skills":["PHP","MySQL"],"active":true}
Name: Sara
Second skill: MySQL
Object name: Ali
Object age: 25
Invalid is null: yes
JSON error: Syntax error
Error code: 4
Pretty:
{
    "a": 1,
    "b": 2
}`
        },
        tip: 'برای APIهای واقعی هدر Content-Type: application/json را تنظیم کنید و در صورت نیاز به مدیریت خطای ساختاریافته از JSON_THROW_ON_ERROR استفاده کنید.'
    },
    {
        id: 'php-exceptions',
        num: '41',
        title: 'PHP Exceptions',
        group: 'PHP Advanced',
        summary: 'استثناها خطاهای غیرمنتظره را به‌صورت شیء منتقل می‌کنند تا کد بتواند آن‌ها را مدیریت کند. با try کد را اجرا می‌کنیم، با catch خطا را می‌گیریم و با finally کدی را اجرا می‌کنیم که در هر حالت باید اجرا شود.',
        points: [
            'با throw new Exception("message") یک استثنا ایجاد می‌شود و اجرا به نزدیک‌ترین catch می‌رود.',
            'بلوک catch نوع استثنا را مشخص می‌کند و فقط استثناهای همان نوع یا زیرکلاس‌هایش را می‌گیرد.',
            'بلوک finally در هر صورت اجرا می‌شود، چه استثنا رخ دهد چه نه.',
            'در PHP 7 به بعد کلاس‌های Error و Exception هر دو زیر Throwable قرار دارند و TypeError، ValueError و DivisionByZeroError از Error ارث می‌برند.',
            'متدهای مهم استثنا شامل getMessage، getCode، getFile، getLine و getTraceAsString هستند.',
            'می‌توان کلاس استثنای سفارشی با extends Exception ساخت و اطلاعات اضافه به آن افزود.',
            'گرفتن استثنا بدون لاگ یا اقدام مناسب توصیه نمی‌شود؛ حداقل پیام امن نمایش دهید و خطا را ثبت کنید.',
            'چالش کد: تابعی بنویسید که سن منفی یا کمتر از 18 را با استثناهای متفاوت رد کند.'
        ],
        table: {
            headers: ['کلاس/ساختار', 'کاربرد', 'نکته'],
            rows: [
                ['Exception', 'پایهٔ استثناهای قابل مدیریت', 'getMessage و getCode'],
                ['RuntimeException', 'خطای زمان اجرا', 'زیرکلاس Exception'],
                ['InvalidArgumentException', 'آرگومان نامعتبر', 'زیرکلاس LogicException'],
                ['TypeError', 'نوع نامعتبر', 'از Error'],
                ['ValueError', 'مقدار نامعتبر', 'از Error، PHP 8'],
                ['try/catch/finally', 'مدیریت استثنا', 'finally همیشه اجرا می‌شود']
            ]
        },
        code: {
            caption: 'پرتاب، گرفتن و finally',
            lang: 'php',
            source: String.raw`<?php
function divide(int $a, int $b): float
{
    if ($b === 0) {
        throw new InvalidArgumentException("Division by zero");
    }
    return $a / $b;
}

try {
    echo "10 / 2 = " . divide(10, 2) . "\n";
    echo "5 / 0 = " . divide(5, 0) . "\n";
} catch (InvalidArgumentException $e) {
    echo "Caught: " . $e->getMessage() . " (code " . $e->getCode() . ")\n";
} finally {
    echo "Done\n";
}

try {
    throw new RuntimeException("Something failed", 42);
} catch (Exception $e) {
    echo "Message: " . $e->getMessage() . "\n";
    echo "Code: " . $e->getCode() . "\n";
    echo "Type: " . get_class($e) . "\n";
}

function validateAge(int $age): void
{
    if ($age < 0) {
        throw new InvalidArgumentException("Age cannot be negative");
    }
    if ($age < 18) {
        throw new RuntimeException("Too young");
    }
    echo "Age accepted: $age\n";
}

try {
    validateAge(-5);
} catch (InvalidArgumentException $e) {
    echo "Error: " . $e->getMessage() . "\n";
}

try {
    validateAge(16);
} catch (RuntimeException $e) {
    echo "Error: " . $e->getMessage() . "\n";
}

validateAge(20);
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`10 / 2 = 5
Caught: Division by zero (code 0)
Done
Message: Something failed
Code: 42
Type: RuntimeException
Error: Age cannot be negative
Error: Too young
Age accepted: 20`
        },
        tip: 'در محیط تولید پیام خطای داخلی را مستقیماً به کاربر نشان ندهید و جزئیات را در لاگ سرور ثبت کنید؛ برای مدیریت خطاهای پیش‌بینی‌نشده set_exception_handler را تنظیم کنید.'
    }
);
