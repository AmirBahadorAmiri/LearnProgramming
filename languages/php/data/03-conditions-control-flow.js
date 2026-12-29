COURSE_LESSONS.push(
    {
        id: 'php-if-else',
        num: '15',
        title: 'PHP If...Else...Elseif',
        group: 'PHP Conditions and Control Flow',
        summary: 'شرط‌ها اجرای بخش‌های مختلف برنامه را بر اساس درستی یا نادرستی یک عبارت کنترل می‌کنند. با if، elseif و else می‌توان چند حالت را بررسی کرد و با عملگرهای مقایسه‌ای و منطقی شرط‌های پیچیده‌تر ساخت.',
        points: [
            'بلوک if وقتی اجرا می‌شود که شرط true باشد و بلوک else برای حالت false است.',
            'elseif برای بررسی شرط‌های زنجیره‌ای به کار می‌رود و فقط اولین شرط درست اجرا می‌شود.',
            'عملگرهای مقایسه‌ای شامل ==، ===، !=، !==، <، >، <=، >= و <=> هستند.',
            'برای ترکیب شرط‌ها از && (و)، || (یا) و ! (نقیض) استفاده می‌کنیم.',
            'می‌توان if را داخل if دیگری قرار داد (Nested if) یا با ?: به شکل کوتاه نوشت.',
            'شکل جایگزین if (شرط): ... endif; در قالب‌های HTML کاربرد دارد.',
            'چالش کد: نمره‌ای را بگیرید و با if/elseif/else رتبهٔ A تا F را چاپ کنید.'
        ],
        table: {
            headers: ['ساختار', 'نمونه', 'نتیجه'],
            rows: [
                ['if', 'if ($x > 5) { ... }', 'اجرا در صورت درست بودن'],
                ['if...else', 'if ($x) { ... } else { ... }', 'یکی از دو مسیر'],
                ['if...elseif...else', 'چند شرط پشت سر هم', 'اولین شرط درست'],
                ['ternary', '$r = $x ? "yes" : "no";', 'انتخاب کوتاه'],
                ['nested if', 'if (...) { if (...) { ... } }', 'شرط داخل شرط']
            ]
        },
        code: {
            caption: 'شرط‌های ساده، زنجیره‌ای و تودرتو',
            lang: 'php',
            source: String.raw`<?php
$score = 82;

if ($score >= 90) {
    $grade = "A";
} elseif ($score >= 80) {
    $grade = "B";
} elseif ($score >= 70) {
    $grade = "C";
} else {
    $grade = "F";
}

echo "Grade: $grade\n";

$age = 20;
$isAdult = $age >= 18;
echo "Adult: " . ($isAdult ? "yes" : "no") . "\n";

$discount = 0;
if ($isAdult) {
    if ($score >= 80) {
        $discount = 20;
    } else {
        $discount = 10;
    }
}
echo "Discount: $discount%\n";

$status = $isAdult ? "Adult" : "Minor";
echo "Status: $status\n";

$result = $score >= 50 ? "Pass" : "Fail";
echo "Result: $result\n";
echo "Logical: " . (($age >= 18 && $score >= 80) ? "yes" : "no") . "\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Grade: B
Adult: yes
Discount: 20%
Status: Adult
Result: Pass
Logical: yes`
        },
        tip: 'به‌جای زنجیره‌های طولانی elseif گاهی switch یا match خواناتر است؛ همچنین در مقایسه‌هایی که نوع اهمیت دارد از === استفاده کنید.'
    },
    {
        id: 'php-switch',
        num: '16',
        title: 'PHP Switch',
        group: 'PHP Conditions and Control Flow',
        summary: 'دستور switch مقدار یک متغیر یا عبارت را با چندین حالت case مقایسه می‌کند و بلوک متناظر را اجرا می‌کند. این ساختار برای انتخاب از میان چند مقدار ثابت، خواناتر از زنجیرهٔ طولانی if/elseif است.',
        points: [
            'switch با مقایسهٔ نسبتاً آزاد (==) مقدار را با هر case بررسی می‌کند، نه با ===.',
            'پس از پایان هر case باید از break استفاده کرد، وگرنه اجرا به case بعدی سرریز می‌کند (fall-through).',
            'بلوک default اختیاری است و وقتی هیچ case ی مطابقت نداشته باشد اجرا می‌شود.',
            'چند case می‌توانند کنار هم بیایند تا یک بلوک مشترک را اجرا کنند.',
            'case می‌تواند عدد، رشته یا عبارت ثابت باشد؛ اما مقایسه‌های پیچیده بهتر است با match انجام شود.',
            'چالش کد: با switch بر اساس شمارهٔ ماه، فصل سال را چاپ کنید.'
        ],
        table: {
            headers: ['بخش', 'نقش', 'نکته'],
            rows: [
                ['switch (expr)', 'مقدار ورودی', 'یک بار ارزیابی می‌شود'],
                ['case value:', 'حالت مورد بررسی', 'مقایسه با =='],
                ['break;', 'پایان case', 'جلوگیری از fall-through'],
                ['default:', 'حالت پیش‌فرض', 'اختیاری، معمولاً آخر'],
                ['چند case پیاپی', 'ادغام حالت‌ها', 'یک بلوک مشترک']
            ]
        },
        code: {
            caption: 'انتخاب روز و فصل با switch',
            lang: 'php',
            source: String.raw`<?php
$day = 3;

switch ($day) {
    case 1:
        echo "Monday\n";
        break;
    case 2:
        echo "Tuesday\n";
        break;
    case 3:
        echo "Wednesday\n";
        break;
    default:
        echo "Unknown day\n";
}

$month = "Feb";

switch ($month) {
    case "Jan":
    case "Feb":
    case "Mar":
        echo "First quarter\n";
        break;
    case "Apr":
        echo "Second quarter\n";
        break;
    default:
        echo "Other quarter\n";
}
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Wednesday
First quarter`
        },
        tip: 'فراموش کردن break یکی از خطاهای رایج است؛ اگر عمداً fall-through می‌خواهید، با کامنت کوتاه آن را مشخص کنید تا دیگران فکر نکنند اشتباه نوشته شده است.'
    },
    {
        id: 'php-match',
        num: '17',
        title: 'PHP Match',
        group: 'PHP Conditions and Control Flow',
        summary: 'match از PHP 8 به‌عنوان جایگزین امن‌تر و کوتاه‌تر switch معرفی شد. این عبارت یک مقدار برمی‌گرداند، مقایسه را به‌صورت دقیق (===) انجام می‌دهد و اگر هیچ شاخه‌ای مطابقت نداشته باشد و default نباشد، خطای UnhandledMatchError می‌دهد.',
        points: [
            'match یک عبارت است و نتیجهٔ آن را می‌توان مستقیماً به متغیر یا return داد.',
            'مقایسه در match سخت‌گیرانه (===) است؛ پس 1 و "1" برابر نیستند.',
            'چند شرط را می‌توان با کاما در یک شاخه آورد: 3, 4 => "Processing".',
            'با match (true) می‌توان شرط‌های بازه‌ای و منطقی مانند if/elseif نوشت.',
            'برخلاف switch، شاخه‌ها به دیگری سرریز نمی‌کنند و نیازی به break نیست.',
            'اگر default نباشد و مقداری مطابقت نکند، استثنای UnhandledMatchError پرتاب می‌شود.',
            'چالش کد: با match(true) سن را به دسته‌های کودک، نوجوان، بزرگسال و سالمند تقسیم کنید.'
        ],
        table: {
            headers: ['ویژگی', 'switch', 'match'],
            rows: [
                ['نوع نتیجه', 'دستور', 'عبارت با مقدار بازگشتی'],
                ['مقایسه', 'آزاد (==)', 'دقیق (===)'],
                ['break', 'لازم است', 'ندارد'],
                ['حالت پیش‌فرض', 'default اختیاری', 'default یا خطا'],
                ['ارزیابی', 'همهٔ caseها پشت سر هم', 'فقط شاخهٔ منطبق']
            ]
        },
        code: {
            caption: 'match برای مقدار و شرط',
            lang: 'php',
            source: String.raw`<?php
$status = 2;

$label = match ($status) {
    1 => "Pending",
    2 => "Approved",
    3, 4 => "Processing",
    default => "Unknown",
};
echo "Status: $label\n";

$age = 20;
$category = match (true) {
    $age < 13 => "Child",
    $age < 20 => "Teen",
    $age < 65 => "Adult",
    default => "Senior",
};
echo "Category: $category\n";

$value = "42";
$type = match (true) {
    is_numeric($value) => "numeric string",
    default => "text",
};
echo "Type: $type\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Status: Approved
Category: Adult
Type: numeric string`
        },
        tip: 'match کد را کوتاه و خوانا می‌کند، اما همیشه یک شاخهٔ default داشته باشید یا مطمئن شوید همهٔ حالت‌های ممکن پوشش داده شده‌اند تا خطای زمان اجرا رخ ندهد.'
    }
);
