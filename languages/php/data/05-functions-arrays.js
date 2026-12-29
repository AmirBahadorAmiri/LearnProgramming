COURSE_LESSONS.push(
    {
        id: 'php-functions',
        num: '19',
        title: 'PHP Functions',
        group: 'PHP Functions and Arrays',
        summary: 'توابع قطعه‌کدهای قابل استفادهٔ مجدد هستند که کد را سازمان‌دهی می‌کنند و از تکرار جلوگیری می‌کنند. در PHP تابع با کلیدواژهٔ function تعریف می‌شود و می‌تواند پارامتر، نوع بازگشتی، مقدار پیش‌فرض و پارامترهای نامحدود داشته باشد.',
        points: [
            'تعریف تابع با function name(...) { ... } انجام می‌شود و نام تابع در PHP به بزرگی و کوچکی حروف حساس نیست.',
            'پارامترها می‌توانند نوع مشخص داشته باشند و مقدار پیش‌فرض بگیرند: function add($a, $b = 10).',
            'نوع خروجی را می‌توان بعد از : تعیین کرد؛ مثلاً : int یا : string.',
            'پارامترهای variadic با ...$args تعداد نامشخصی آرگومان می‌پذیرند و به‌صورت آرایه در دسترس‌اند.',
            'برای تغییر متغیر بیرون از تابع می‌توان پارامتر را با & به‌صورت ارجاعی (by reference) پاس داد.',
            'توابع بی‌نام و arrow functionها با fn($x) => ... برای callbackها و عملیات کوتاه مفیدند.',
            'تابع می‌تواند خودش را فراخوانی کند (بازگشتی) تا مسائلی مثل فاکتوریل یا پیمایش درختی حل شوند.',
            'چالش کد: تابعی بنویسید که میانگین یک آرایه از اعداد را برگرداند و برای آرایهٔ خالی مقدار 0 بدهد.'
        ],
        table: {
            headers: ['قابلیت', 'نمونه', 'توضیح'],
            rows: [
                ['تعریف ساده', 'function greet($name) { ... }', 'پارامتر و return'],
                ['نوع‌دار', 'function add(int $a, int $b): int', 'بررسی نوع در PHP 7+'],
                ['پیش‌فرض', 'function f($x, $y = 5)', 'آرگومان اختیاری'],
                ['Variadic', 'function sum(...$nums)', 'آرایه‌ای از آرگومان‌ها'],
                ['ارجاعی', 'function inc(&$x)', 'تغییر متغیر اصلی'],
                ['Arrow function', 'fn($x) => $x * 2', 'تابع کوتاه یک‌خطی']
            ]
        },
        code: {
            caption: 'انواع پارامتر، بازگشت و توابع کوتاه',
            lang: 'php',
            source: String.raw`<?php
function greet($name)
{
    return "Hello, $name!";
}

function add(int $a, int $b): int
{
    return $a + $b;
}

function withDefault($base, $bonus = 5)
{
    return $base + $bonus;
}

function sumAll(...$numbers): int
{
    $total = 0;
    foreach ($numbers as $n) {
        $total += $n;
    }
    return $total;
}

function double(&$value): void
{
    $value *= 2;
}

function factorial(int $n): int
{
    return $n <= 1 ? 1 : $n * factorial($n - 1);
}

echo greet("Sara") . "\n";
echo "Add: " . add(4, 6) . "\n";
echo "Default: " . withDefault(10) . "\n";
echo "Custom: " . withDefault(10, 15) . "\n";
echo "Variadic: " . sumAll(1, 2, 3, 4) . "\n";

$num = 7;
double($num);
echo "By reference: $num\n";

$square = fn($x) => $x * $x;
echo "Arrow: " . $square(5) . "\n";
echo "Factorial: " . factorial(5) . "\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Hello, Sara!
Add: 10
Default: 15
Custom: 25
Variadic: 10
By reference: 14
Arrow: 25
Factorial: 120`
        },
        tip: 'نام تابع را طوری انتخاب کنید که کار آن را بیان کند و تعداد پارامترها را کم نگه دارید؛ توابع خیلی طولانی را به توابع کوچک‌تر بشکنید.'
    },
    {
        id: 'php-arrays',
        num: '20',
        title: 'PHP Arrays',
        group: 'PHP Functions and Arrays',
        summary: 'آرایه‌ها مجموعه‌ای از مقادیر هستند که با کلید عددی یا رشته‌ای نگهداری می‌شوند. PHP آرایه‌های شاخص‌دار، انجمنی و چندبعدی را پشتیبانی می‌کند و توابع آمادهٔ زیادی برای افزودن، حذف، مرتب‌سازی و پردازش آن‌ها دارد.',
        points: [
            'آرایهٔ شاخص‌دار با کلیدهای عددی از 0 شروع می‌شود: $fruits = ["Apple", "Banana"].',
            'آرایهٔ انجمنی از کلیدهای رشته‌ای استفاده می‌کند: $person = ["name" => "Sara", "age" => 28].',
            'آرایه را با []، array() یا دسترسی به اندیس و مقداردهی می‌سازیم؛ افزودن به انتهای آرایه با $arr[] = $value انجام می‌شود.',
            'برای تغییر مقدار با کلید و برای حذف از unset، array_pop یا array_shift استفاده می‌کنیم.',
            'توابع sort، rsort، asort، ksort و usort آرایه را به شکل‌های مختلف مرتب می‌کنند.',
            'آرایهٔ چندبعدی آرایه‌ای است که اعضای آن خودشان آرایه هستند و با چند اندیس دسترسی پیدا می‌کند.',
            'توابع پرکاربرد شامل count، implode، array_merge، in_array، array_map، array_filter، array_sum و array_unique هستند.',
            'چالش کد: آرایه‌ای از محصولات با قیمت بسازید، محصولات بالای 100 را فیلتر کنید و جمع قیمت‌ها را چاپ کنید.'
        ],
        table: {
            headers: ['عملیات', 'تابع/ساختار', 'نمونه'],
            rows: [
                ['افزودن', '[] یا array_push', '$arr[] = "Date"'],
                ['دسترسی', 'اندیس یا کلید', '$arr[0] یا $person["name"]'],
                ['حذف', 'unset / array_pop / array_shift', 'unset($arr[1])'],
                ['مرتب‌سازی', 'sort / rsort / asort / ksort', 'sort($numbers)'],
                ['تبدیل به رشته', 'implode', 'implode(", ", $arr)'],
                ['پردازش', 'array_map / array_filter', 'array_filter($a, fn($v) => $v > 2)'],
                ['تجمیع', 'array_sum / array_merge', 'array_sum($numbers)']
            ]
        },
        code: {
            caption: 'آرایه‌ها، مرتب‌سازی و توابع پرکاربرد',
            lang: 'php',
            source: String.raw`<?php
$fruits = ["Apple", "Banana", "Cherry"];
$fruits[] = "Date";
array_push($fruits, "Elderberry");
$fruits[1] = "Blueberry";

echo "Fruits: " . implode(", ", $fruits) . "\n";
echo "Count: " . count($fruits) . "\n";
echo "First: " . $fruits[0] . ", Last: " . end($fruits) . "\n";

unset($fruits[4]);
echo "After unset: " . implode(", ", $fruits) . "\n";

array_splice($fruits, 1, 1);
echo "After splice: " . implode(", ", $fruits) . "\n";

array_pop($fruits);
array_shift($fruits);
echo "After pop/shift: " . implode(", ", $fruits) . "\n";

$person = ["name" => "Sara", "age" => 28, "city" => "Tehran"];
$person["age"] = 29;
$person["job"] = "Developer";

echo "Person: " . $person["name"] . " (" . $person["age"] . ")\n";
echo "Keys: " . implode(", ", array_keys($person)) . "\n";
echo "Has city: " . (array_key_exists("city", $person) ? "yes" : "no") . "\n";
unset($person["city"]);
echo "After unset keys: " . implode(", ", array_keys($person)) . "\n";

$numbers = [5, 2, 9, 1, 7];
sort($numbers);
echo "Sorted: " . implode(", ", $numbers) . "\n";
rsort($numbers);
echo "Reverse: " . implode(", ", $numbers) . "\n";

$scores = ["Sara" => 90, "Ali" => 75, "Mina" => 85];
asort($scores);
echo "By score: " . json_encode($scores) . "\n";

$students = [
    ["name" => "Sara", "score" => 90],
    ["name" => "Ali", "score" => 75],
];
echo "Top: " . $students[0]["name"] . " = " . $students[0]["score"] . "\n";

$values = [1, 2, 3, 4, 5];
$squares = array_map(fn($v) => $v * $v, $values);
echo "Squares: " . implode(", ", $squares) . "\n";

$evens = array_filter($values, fn($v) => $v % 2 === 0);
echo "Evens: " . implode(", ", $evens) . "\n";

echo "Sum: " . array_sum($values) . "\n";
$merged = array_merge([1, 2], [3, 4]);
echo "Merged: " . implode(", ", $merged) . "\n";
echo "In array: " . (in_array(3, $values) ? "yes" : "no") . "\n";

$unique = array_unique([1, 2, 2, 3]);
echo "Unique: " . implode(", ", $unique) . "\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Fruits: Apple, Blueberry, Cherry, Date, Elderberry
Count: 5
First: Apple, Last: Elderberry
After unset: Apple, Blueberry, Cherry, Date
After splice: Apple, Cherry, Date
After pop/shift: Cherry
Person: Sara (29)
Keys: name, age, city, job
Has city: yes
After unset keys: name, age, job
Sorted: 1, 2, 5, 7, 9
Reverse: 9, 7, 5, 2, 1
By score: {"Ali":75,"Mina":85,"Sara":90}
Top: Sara = 90
Squares: 1, 4, 9, 16, 25
Evens: 2, 4
Sum: 15
Merged: 1, 2, 3, 4
In array: yes
Unique: 1, 2, 3`
        },
        tip: 'بعد از unset اندیس‌های آرایهٔ عددی دوباره شماره‌گذاری نمی‌شوند؛ اگر به آرایهٔ پیوسته نیاز دارید از array_values استفاده کنید.'
    }
);
