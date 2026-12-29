COURSE_LESSONS.push(
    {
        id: 'php-certificate',
        num: '90',
        title: 'PHP Certificate',
        group: 'PHP Certificate',
        summary: 'این درس جمع‌بندی دورهٔ PHP است و به شما کمک می‌کند مسیر یادگیری و مهارت‌های کسب‌شده را مرور کنید. توجه: این دوره گواهی رسمی صادر نمی‌کند و متن زیر فقط یک جمع‌بندی آموزشی و چک‌لیست خودارزیابی است؛ برای مدرک معتبر باید در آزمون‌های رسمی و مراکز مجاز شرکت کنید.',
        points: [
            'مبانی: نحو PHP، متغیرها، نوع داده‌ها، رشته‌ها، اعداد، ثابت‌ها، عملگرها و ساختارهای کنترلی را تمرین کرده‌اید.',
            'ساختار برنامه: توابع، آرایه‌ها، Superglobals، Regex، فرم‌ها و اعتبارسنجی ورودی را می‌شناسید.',
            'مباحث پیشرفته: کار با تاریخ، فایل، آپلود امن، کوکی، نشست، فیلترها، JSON و استثناها را دیده‌اید.',
            'شیءگرایی: کلاس، سازنده، وراثت، کلاس انتزاعی، اینترفیس، trait، static و namespace را تمرین کرده‌اید.',
            'داده و تعامل: MySQL با prepared statement، XML با SimpleXML/DOM/Expat و AJAX با fetch و JSON را می‌شناسید.',
            'گام بعدی: یک پروژهٔ کامل مانند مدیریت وظایف یا دفترچه مخاطبین با ورود کاربر، اعتبارسنجی، پایگاه‌داده و صفحه‌بندی بسازید.',
            'این درس گواهی رسمی صادر نمی‌کند؛ برای دریافت مدرک معتبر به مرکز آموزشی یا آزمون رسمی مراجعه کنید.'
        ],
        table: {
            headers: ['حوزه', 'مهارت', 'راه ارزیابی'],
            rows: [
                ['مبانی', 'نحو، متغیر، شرط، حلقه', 'حل تمرین‌های گروه ۱۳'],
                ['فرم و امنیت', 'اعتبارسنجی، htmlspecialchars، CSRF', 'ساخت فرم ثبت‌نام امن'],
                ['فایل و نشست', 'آپلود، کوکی، session', 'ورود کاربر با session'],
                ['شیءگرایی', 'کلاس، وراثت، اینترفیس', 'مدل‌سازی محصول و سفارش'],
                ['MySQL', 'CRUD با prepared statement', 'پروژهٔ دفترچه مخاطبین'],
                ['AJAX', 'fetch، JSON، جستجوی زنده', 'جستجوی محصول بدون رفرش']
            ]
        },
        code: {
            caption: 'گزارش پیشرفت شخصی (گواهی رسمی نیست)',
            lang: 'php',
            source: String.raw`<?php
// این خروجی فقط یک خلاصهٔ آموزشی است و گواهی رسمی محسوب نمی‌شود.
$skills = [
    "PHP syntax and control flow" => true,
    "Functions and arrays" => true,
    "Forms and validation" => true,
    "Files, sessions and security" => true,
    "Object-oriented programming" => true,
    "MySQL with prepared statements" => true,
    "XML and AJAX" => true,
];

$completed = count(array_filter($skills));
$total = count($skills);
$percent = round($completed / $total * 100);

echo "PHP Course - Self-assessment\n";
echo "Completed areas: $completed/$total ($percent%)\n";
foreach ($skills as $skill => $done) {
    echo ($done ? "[x] " : "[ ] ") . $skill . "\n";
}

echo "Next step: build one complete project on your own.\n";
echo "Note: This course does not issue an official certificate.\n";
?>`
        },
        extra: {
            caption: 'خروجی نمونه',
            lang: 'text',
            source: String.raw`PHP Course - Self-assessment
Completed areas: 7/7 (100%)
[x] PHP syntax and control flow
[x] Functions and arrays
[x] Forms and validation
[x] Files, sessions and security
[x] Object-oriented programming
[x] MySQL with prepared statements
[x] XML and AJAX
Next step: build one complete project on your own.
Note: This course does not issue an official certificate.`
        },
        tip: 'یادگیری PHP با پایان دوره تمام نمی‌شود؛ با ساخت پروژه‌های واقعی، خواندن مستندات رسمی PHP و بازبینی کد دیگران مهارت خود را تثبیت کنید. این دوره گواهی رسمی صادر نمی‌کند.'
    }
);
