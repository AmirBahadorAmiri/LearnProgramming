COURSE_LESSONS.push(
    {
        id: 'csharp-if-else',
        num: '14',
        title: 'C# If...Else',
        group: 'C# Conditions and Loops',
        summary: 'دستور if شرطی را ارزیابی می‌کند و در صورت true بودن بلوک مربوط را اجرا می‌کند. با else و else if می‌توان مسیرهای جایگزین را پوشش داد و با عملگر سه‌گانه (?:) یک انتخاب کوتاه نوشت.',
        points: [
            'if: شرط داخل پرانتز قرار می‌گیرد و باید نتیجهٔ bool بدهد؛ اگر true باشد بلوک اجرا می‌شود.',
            'else: بلوک جایگزین را وقتی اجرا می‌کند که شرط if یا all else ifهای قبلی false باشد.',
            'else if: چند شرط پشت سر هم را بررسی می‌کند؛ ترتیب شرط‌ها مهم است زیرا فقط اولین شرط true اجرا می‌شود.',
            'کوتاه‌نویسی: عملگر شرطی به شکل شرط ? مقدار_true : مقدار_false برای انتخاب بین دو مقدار مناسب است و جایگزین بلوک‌های پیچیده نیست.',
            'شرط تودرتو (Nested if): if داخل if دیگر قرار می‌گیرد؛ معمولاً با ترکیب شرط‌ها با && می‌توان کد را ساده‌تر کرد.',
            'عملگرهای منطقی: &&، || و ! را می‌توان در شرط‌ها به کار برد؛ پرانتز برای روشن‌کردن اولویت توصیه می‌شود.',
            'مثال واقعی: تعیین سطح تخفیف یا ردهٔ نمره بر اساس محدودهٔ امتیاز و تصمیم‌گیری بر اساس چند شرط همزمان.',
            'چالش کد: برنامه‌ای بنویسید که سن کاربر را بگیرد و بر اساس آن ردهٔ کودک، نوجوان یا بزرگسال را چاپ کند.'
        ],
        table: {
            headers: ['ساختار', 'نمونه', 'توضیح'],
            rows: [
                ['if', 'if (score >= 60) { ... }', 'اجرا در صورت true بودن شرط'],
                ['if / else', 'if (...) { ... } else { ... }', 'دو مسیر جایگزین'],
                ['else if', 'else if (score >= 80)', 'بررسی ترتیبی چند شرط'],
                ['شرطی کوتاه', 'score >= 60 ? "Pass" : "Fail"', 'انتخاب بین دو مقدار'],
                ['تودرتو', 'if (a) { if (b) ... }', 'شرط داخل شرط']
            ]
        },
        code: {
            caption: 'رده‌بندی نمره، else if، شرطی کوتاه و if تودرتو',
            lang: 'csharp',
            source: `using System;

class Program
{
    static void Main()
    {
        int score = 82;
        char grade;

        if (score >= 90)
        {
            grade = 'A';
        }
        else if (score >= 80)
        {
            grade = 'B';
        }
        else if (score >= 70)
        {
            grade = 'C';
        }
        else
        {
            grade = 'F';
        }

        string status = score >= 60 ? "Pass" : "Fail";
        bool isTeenRange = score >= 12 && score <= 19;

        Console.WriteLine($"Score: {score}, Grade: {grade}, Status: {status}");
        Console.WriteLine($"Teen range: {isTeenRange}");

        if (score >= 50)
        {
            if (score >= 75)
            {
                Console.WriteLine("Strong result");
            }
            else
            {
                Console.WriteLine("Acceptable result");
            }
        }
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Score: 82, Grade: B, Status: Pass
Teen range: False
Strong result`
        },
        tip: 'شرط‌های عمومی‌تر را بالا و شرط‌های خاص‌تر را پایین بگذارید. برای دو حالت ساده از ?: استفاده کنید اما اگر منطق چند خطی یا چند شرطی شد، if/else خوانایی بیشتری دارد.'
    },
    {
        id: 'csharp-switch',
        num: '15',
        title: 'C# Switch',
        group: 'C# Conditions and Loops',
        summary: 'دستور switch یک متغیر را با چند مقدار ثابت مقایسه می‌کند و شاخهٔ منطبق را اجرا می‌کند. C# از switch سنتی با case و break و همچنین switch expression مدرن با الگوها (Pattern Matching) پشتیبانی می‌کند.',
        points: [
            'switch سنتی: مقدار را با caseها مقایسه می‌کند و پس از اجرای شاخه با break یا return از آن خارج می‌شود؛ در C# نمی‌توان به‌طور خودکار به case بعدی افتاد (fall through).',
            'چند case هم‌ارز: می‌توان چند برچسب case را پشت سر هم برای یک بلوک نوشت؛ مثل case 4: case 6: case 9: ...',
            'default: اگر هیچ case منطبق نشود اجرا می‌شود و معمولاً آخرین بخش switch است.',
            'switch expression: از C# 8 به بعد به شکل مقدار switch { الگو => نتیجه, _ => پیش‌فرض } نوشته می‌شود و برای نگاشت مقدار به نتیجه کوتاه و خواناست.',
            'انواع مجاز: switch سنتی روی انواع صحیح، char، string، enum و bool کار می‌کند؛ switch expression از الگوهای رابطه‌ای و منطقی هم پشتیبانی می‌کند.',
            'کلمهٔ کلیدی goto: برای پرش به case دیگر یا default استفاده می‌شود اما در کد معمول بهتر است از آن پرهیز کنید.',
            'چالش کد: با switch expression تعداد روزهای یک ماه را مشخص کنید و با switch سنتی نام روز هفته را چاپ کنید.'
        ],
        table: {
            headers: ['نوع', 'نمونه', 'نکته'],
            rows: [
                ['switch سنتی', 'switch (day) { case 1: ... break; default: ... }', 'نیاز به break یا return'],
                ['چند case', 'case 4: case 6: case 9: case 11:', 'اجرای یکسان برای چند مقدار'],
                ['switch expression', 'var r = x switch { 1 => "One", _ => "Other" };', 'خروجی یک مقدار'],
                ['الگوی رابطه‌ای', 'score switch { >= 90 => "A", _ => "F" }', 'C# 9 به بعد'],
                ['الگوی ترکیبی', '2 or 4 or 6 => 30', 'ترکیب با or و and']
            ]
        },
        code: {
            caption: 'switch سنتی و switch expression',
            lang: 'csharp',
            source: `using System;

class Program
{
    static void Main()
    {
        int day = 3;

        switch (day)
        {
            case 1:
                Console.WriteLine("Monday");
                break;
            case 2:
                Console.WriteLine("Tuesday");
                break;
            case 3:
                Console.WriteLine("Wednesday");
                break;
            default:
                Console.WriteLine("Invalid day");
                break;
        }

        string size = "M";
        string label = size switch
        {
            "S" => "Small",
            "M" => "Medium",
            "L" => "Large",
            _ => "Unknown"
        };
        Console.WriteLine($"Size: {label}");

        int month = 2;
        int days = month switch
        {
            2 => 28,
            4 or 6 or 9 or 11 => 30,
            _ => 31
        };
        Console.WriteLine($"Days: {days}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Wednesday
Size: Medium
Days: 28`
        },
        tip: 'در switch expression باید همهٔ حالت‌ها پوشش داده شوند؛ الگوی _ (discard) نقش default را دارد. اگر مقدار خارج از موارد انتظار ممکن است، همیشه یک شاخهٔ پیش‌فرض معنادار بنویسید.'
    },
    {
        id: 'csharp-while-loop',
        num: '16',
        title: 'C# While Loop',
        group: 'C# Conditions and Loops',
        summary: 'حلقهٔ while تا زمانی که شرطش true است بلوک را تکرار می‌کند و شرط را قبل از هر تکرار بررسی می‌کند. حلقهٔ do-while حداقل یک بار بدنه را اجرا می‌کند و سپس شرط را بررسی می‌کند.',
        points: [
            'while: ابتدا شرط بررسی می‌شود؛ اگر از ابتدا false باشد بدنه حتی یک بار هم اجرا نمی‌شود.',
            'do-while: ابتدا بدنه اجرا و سپس شرط بررسی می‌شود؛ برای منوها و اعتبارسنجی که حداقل یک بار باید انجام شوند مناسب است.',
            'به‌روزرسانی متغیر: داخل حلقه باید متغیری که شرط به آن وابسته است تغییر کند وگرنه حلقهٔ بی‌پایان ایجاد می‌شود.',
            'حلقهٔ بی‌پایان: while (true) با break در شرط مناسب برای پردازش تا رسیدن به پایان کار قابل استفاده است.',
            'کنترل حلقه: break از حلقه خارج می‌شود و continue بقیهٔ بدنهٔ همان تکرار را رد می‌کند و به بررسی شرط می‌رود.',
            'مثال واقعی: شمارش معکوس، محاسبهٔ فاکتوریل، پردازش دنبالهٔ اعداد تا رسیدن به صفر و تکرار درخواست ورودی تا مقدار معتبر.',
            'چالش کد: با do-while اعداد ۱ تا ۵ را چاپ کنید و با while مجموع اعداد زوج کمتر از ۲۰ را حساب کنید.'
        ],
        table: {
            headers: ['حلقه', 'زمان بررسی شرط', 'حداقل اجرا'],
            rows: [
                ['while', 'قبل از هر تکرار', 'صفر بار'],
                ['do-while', 'بعد از هر تکرار', 'یک بار'],
                ['while (true)', 'دستی با break', 'بستگی به کد'],
                ['break', 'خروج فوری از حلقه', '—'],
                ['continue', 'پرش به تکرار بعدی', '—']
            ]
        },
        code: {
            caption: 'حلقه‌های while و do-while با break و continue',
            lang: 'csharp',
            source: `using System;

class Program
{
    static void Main()
    {
        int count = 1;
        while (count <= 3)
        {
            Console.WriteLine($"While: {count}");
            count++;
        }

        int n = 5;
        int factorial = 1;
        while (n > 1)
        {
            factorial *= n;
            n--;
        }
        Console.WriteLine($"Factorial: {factorial}");

        int attempts = 0;
        do
        {
            attempts++;
            Console.WriteLine($"Attempt {attempts}");
        } while (attempts < 2);

        int k = 0;
        while (true)
        {
            k++;
            if (k == 2) continue;
            if (k > 4) break;
            Console.WriteLine($"k = {k}");
        }
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `While: 1
While: 2
While: 3
Factorial: 120
Attempt 1
Attempt 2
k = 1
k = 3
k = 4`
        },
        tip: 'قبل از نوشتن while مطمئن شوید شرط در نهایت false می‌شود. در do-while برخلاف while، نقطه‌ویرگول بعد از while (شرط) اجباری است.'
    },
    {
        id: 'csharp-for-loop',
        num: '17',
        title: 'C# For Loop',
        group: 'C# Conditions and Loops',
        summary: 'حلقهٔ for برای تکرار شمارش‌دار مناسب است و سه بخش مقداردهی، شرط و گام را در یک خط دارد. حلقهٔ foreach برای پیمایش همهٔ عناصر یک مجموعه بدون مدیریت اندیس استفاده می‌شود.',
        points: [
            'for: ساختار for (initializer; condition; iterator) بدنه را تا برقرار بودن شرط تکرار می‌کند و برای پیمایش با اندیس بهترین گزینه است.',
            'foreach: هر عنصر مجموعه را به ترتیب می‌دهد و نیازی به اندیس ندارد؛ در foreach متغیر حلقه فقط‌خواندنی است و نمی‌توان مجموعه را حین پیمایش تغییر داد.',
            'حلقه‌های تودرتو: for داخل for برای جدول ضرب، ماتریس و ترکیب‌ها استفاده می‌شود؛ برای هر لایه متغیر شمارندهٔ جداگانه لازم است.',
            'کنترل: break از نزدیک‌ترین حلقه خارج می‌شود و continue به گام بعدی iterator می‌رود.',
            'محدودهٔ متغیر: متغیری که در سر for تعریف شود فقط در همان حلقه معتبر است و بیرون از آن وجود ندارد.',
            'مثال واقعی: محاسبهٔ نمرهٔ میانگین یک کلاس، چاپ جدول ضرب و پردازش آرایهٔ محصولات.',
            'چالش کد: با for مجموع اعداد ۱ تا ۱۰۰ و با foreach مجموع طول رشته‌های یک آرایه را حساب کنید.'
        ],
        table: {
            headers: ['حلقه', 'بهترین کاربرد', 'نیاز به اندیس'],
            rows: [
                ['for', 'شمارش و تغییر عناصر با اندیس', 'دارد'],
                ['foreach', 'خواندن همهٔ عناصر مجموعه', 'ندارد'],
                ['for تودرتو', 'جدول و ماتریس', 'دو یا بیشتر'],
                ['while', 'تکرار شرطی بدون شمارش مشخص', 'اختیاری'],
                ['do-while', 'اجرای حداقل یک‌باره', 'اختیاری']
            ]
        },
        code: {
            caption: 'حلقه‌های for، foreach، تودرتو و کنترل حلقه',
            lang: 'csharp',
            source: `using System;

class Program
{
    static void Main()
    {
        for (int i = 1; i <= 4; i++)
        {
            Console.WriteLine($"for: {i}");
        }

        string[] fruits = { "Apple", "Banana", "Cherry" };
        foreach (string fruit in fruits)
        {
            Console.WriteLine($"fruit: {fruit}");
        }

        for (int row = 1; row <= 3; row++)
        {
            for (int col = 1; col <= 3; col++)
            {
                Console.Write($"{row * col} ");
            }
            Console.WriteLine();
        }

        int sum = 0;
        for (int i = 1; i <= 10; i++)
        {
            if (i % 2 == 0) continue;
            if (i > 7) break;
            sum += i;
        }
        Console.WriteLine($"Odd sum: {sum}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `for: 1
for: 2
for: 3
for: 4
fruit: Apple
fruit: Banana
fruit: Cherry
1 2 3
2 4 6
3 6 9
Odd sum: 16`
        },
        tip: 'در for معمولاً از < استفاده می‌کنیم نه <= تا خطای Off-by-One رخ ندهد؛ طول آرایه Length است و آخرین اندیس Length - 1. اگر فقط عناصر را می‌خوانید foreach خواناتر است.'
    },
    {
        id: 'csharp-break-continue',
        num: '18',
        title: 'C# Break/Continue',
        group: 'C# Conditions and Loops',
        summary: 'دستور break اجرای حلقه یا switch را فوراً متوقف می‌کند و کنترل را به اولین دستور بعد از آن می‌برد. دستور continue بقیهٔ بدنهٔ تکرار جاری را رد می‌کند و حلقه را با تکرار بعدی ادامه می‌دهد.',
        points: [
            'break: در حلقه‌های for، foreach، while و do-while و همچنین switch استفاده می‌شود و از نزدیک‌ترین ساختار احاطه‌کننده خارج می‌شود.',
            'continue: فقط در حلقه‌ها معتبر است، ادامهٔ بدنهٔ همان تکرار را رد می‌کند و شرط یا گام بعدی را اجرا می‌کند.',
            'حلقه‌های تودرتو: break فقط از حلقهٔ داخلی خارج می‌شود؛ برای خروج از هر دو حلقه از return در یک متد یا یک متغیر flag استفاده کنید.',
            'return در متد: اگر حلقه داخل متد باشد، return هم حلقه و هم متد را به‌طور تمیز ترک می‌کند و اغلب از flag خواناتر است.',
            'break در switch: در C# هر case غیرخالی باید با break، return یا throw پایان یابد تا از اجرای ناخواستهٔ case بعدی جلوگیری شود.',
            'استفادهٔ سنجیده: استفادهٔ زیاد از break و continue می‌تواند خوانایی را کم کند؛ گاهی شرط را در while یا for بازنویسی کنید.',
            'چالش کد: اولین عدد اول بزرگ‌تر از ۵۰ را پیدا کنید و با continue اعداد زوج را از جمع یک بازه حذف کنید.'
        ],
        table: {
            headers: ['دستور', 'محل استفاده', 'اثر'],
            rows: [
                ['break', 'حلقه و switch', 'خروج از نزدیک‌ترین ساختار'],
                ['continue', 'فقط حلقه', 'پرش به تکرار بعدی'],
                ['return', 'داخل متد', 'خروج از متد و حلقه'],
                ['flag', 'حلقه‌های تودرتو', 'خروج کنترل‌شده از چند حلقه']
            ]
        },
        code: {
            caption: 'break، continue و خروج از حلقهٔ تودرتو با return',
            lang: 'csharp',
            source: `using System;

class Program
{
    static bool FindPair(int[] numbers, int target, out int first, out int second)
    {
        for (int i = 0; i < numbers.Length; i++)
        {
            for (int j = i + 1; j < numbers.Length; j++)
            {
                if (numbers[i] + numbers[j] == target)
                {
                    first = numbers[i];
                    second = numbers[j];
                    return true;
                }
            }
        }

        first = 0;
        second = 0;
        return false;
    }

    static void Main()
    {
        for (int i = 1; i <= 6; i++)
        {
            if (i % 2 == 0) continue;
            if (i > 5) break;
            Console.WriteLine($"Odd: {i}");
        }

        int[] values = { 2, 7, 11, 15 };
        bool found = FindPair(values, 9, out int first, out int second);
        Console.WriteLine($"Pair: {found}, {first} + {second}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Odd: 1
Odd: 3
Odd: 5
Pair: True, 2 + 7`
        },
        tip: 'برای خروج از حلقه‌های تودرتو، متد را جدا کنید و با return برگردید؛ این روش هم خواناتر است و هم فراموش‌کردن break یا flag را حذف می‌کند.'
    }
);
