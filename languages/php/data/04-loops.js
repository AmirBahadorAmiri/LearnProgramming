COURSE_LESSONS.push(
    {
        id: 'php-loops',
        num: '18',
        title: 'PHP Loops',
        group: 'PHP Loops',
        summary: 'حلقه‌ها بخشی از کد را چند بار اجرا می‌کنند و برای پیمایش آرایه‌ها، تکرار محاسبات و تولید خروجی تکراری ضروری‌اند. PHP حلقه‌های while، do...while، for و foreach را به همراه دستورهای break و continue پشتیبانی می‌کند.',
        points: [
            'while تا وقتی شرط درست است تکرار می‌کند و ممکن است حتی یک بار هم اجرا نشود.',
            'do...while حداقل یک بار بدنه را اجرا می‌کند و سپس شرط را بررسی می‌کند.',
            'for برای تکرار با شمارنده و تعداد مشخص مناسب است و سه بخش آغاز، شرط و گام دارد.',
            'foreach مخصوص پیمایش آرایه‌هاست و می‌توان به کلید و مقدار هر عضو دسترسی داشت.',
            'break حلقه را کاملاً ترک می‌کند و continue از تکرار جاری می‌گذرد و سراغ تکرار بعدی می‌رود.',
            'در حلقه‌های while و do...while فراموش کردن تغییر شمارنده باعث حلقهٔ بی‌پایان می‌شود.',
            'چالش کد: اعداد 1 تا 20 را طوری چاپ کنید که مضارب 3 رد شوند و پس از رسیدن به 15 حلقه متوقف شود.'
        ],
        table: {
            headers: ['نوع حلقه', 'زمان استفاده', 'نمونه'],
            rows: [
                ['while', 'تکرار تا درست بودن شرط', 'while ($i < 5)'],
                ['do...while', 'حداقل یک اجرا', 'do { ... } while ($i < 5);'],
                ['for', 'شمارنده و تعداد مشخص', 'for ($i = 0; $i < 5; $i++)'],
                ['foreach', 'پیمایش آرایه', 'foreach ($items as $item)'],
                ['break', 'خروج از حلقه', 'break;'],
                ['continue', 'پرش به تکرار بعدی', 'continue;']
            ]
        },
        code: {
            caption: 'چهار نوع حلقه به همراه break و continue',
            lang: 'php',
            source: String.raw`<?php
$i = 1;
while ($i <= 3) {
    echo "While: $i\n";
    $i++;
}

$j = 3;
do {
    echo "Do: $j\n";
    $j--;
} while ($j >= 1);

for ($k = 1; $k <= 3; $k++) {
    echo "For: $k\n";
}

$fruits = ["Apple", "Banana", "Cherry"];
foreach ($fruits as $index => $fruit) {
    echo "Fruit $index: $fruit\n";
}

$person = ["name" => "Sara", "city" => "Tehran"];
foreach ($person as $key => $value) {
    echo "$key = $value\n";
}

for ($n = 1; $n <= 10; $n++) {
    if ($n === 3) {
        continue;
    }
    if ($n > 5) {
        break;
    }
    echo "N: $n\n";
}
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`While: 1
While: 2
While: 3
Do: 3
Do: 2
Do: 1
For: 1
For: 2
For: 3
Fruit 0: Apple
Fruit 1: Banana
Fruit 2: Cherry
name = Sara
city = Tehran
N: 1
N: 2
N: 4
N: 5`
        },
        tip: 'برای پیمایش آرایه‌های بزرگ foreach را ترجیح دهید چون ساده‌تر و کم‌خطاتر است؛ هنگام نیاز به شمارنده یا پرش گام، for مناسب‌تر است.'
    }
);
