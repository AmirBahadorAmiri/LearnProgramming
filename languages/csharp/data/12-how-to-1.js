COURSE_LESSONS.push(
    {
        id: 'csharp-howto',
        num: '58',
        title: 'C# How To',
        group: 'C# How To',
        summary: 'بخش «How To» مجموعه‌ای از مسائل کوچک و پرکاربرد برنامه‌نویسی است که هر کدام یک تکنیک مشخص را در C# نشان می‌دهد: محاسبات عددی، کار با رشته‌ها، پردازش آرایه‌ها، الگوریتم‌های ریاضی و پیمایش مجموعه‌ها. هدف این بخش تمرین ساختن منطق کوتاه و درست است.',
        points: [
            'روش مطالعه: اول صورت مسئله را بخوانید، خودتان راه‌حل را روی کاغذ بنویسید، سپس کد نمونه را ببینید و در پایان آن را بدون نگاه‌کردن دوباره بنویسید.',
            'دسته‌بندی مسائل: عملیات پایه و ورودی، رشته‌ها، آرایه‌ها، الگوریتم‌های ریاضی و مجموعه‌ها (List و Dictionary).',
            'ورودی و خروجی: در مثال‌های این بخش بیشتر مقادیر داخل کد آمده‌اند تا خروجی ثابت و قابل بررسی باشد؛ در تمرین‌های خود می‌توانید از Console.ReadLine و TryParse استفاده کنید.',
            'اعتبارسنجی: همیشه ورودی نامعتبر مثل صفر، عدد منفی، رشتهٔ خالی و آرایهٔ خالی را در نظر بگیرید.',
            'خوانایی: نام متدها و متغیرها را معنادار انتخاب کنید و منطق را در متدهای کوچک جدا کنید تا تست و نگهداری آسان‌تر شود.',
            'تمرین: پس از هر مثال، آن را با یک ورودی دیگر اجرا کنید و خروجی را دستی بررسی کنید.'
        ],
        table: {
            headers: ['دسته', 'مسائل', 'درس‌ها'],
            rows: [
                ['پایه و عددی', 'جمع، جابه‌جایی، زوج/فرد، مثبت/منفی، معکوس عدد، جمع ارقام', '59 تا 64'],
                ['ریاضی و محاسبات', 'جذر، مساحت مستطیل، تبدیل دما، عدد تصادفی', '65 تا 68'],
                ['رشته‌ها', 'شمارش کلمه و واکه، معکوس، پالین‌دروم، آنالگرام، Split، حذف فاصله', '69 تا 76'],
                ['آرایه‌ها', 'جمع، میانگین، مرتب‌سازی، کمینه/بیشینه، ادغام، حذف تکراری', '77 تا 82'],
                ['الگوریتم‌های ریاضی', 'فاکتوریل، فیبوناچی، ب.م.م، عدد اول', '83 تا 86'],
                ['مجموعه‌ها', 'پیمایش List و Dictionary', '87 و 88']
            ]
        },
        code: {
            caption: 'شمارش تمرین‌های هر دسته در بخش How To',
            lang: 'csharp',
            source: `using System;

class Program
{
    static void Main()
    {
        (string Category, int Count)[] categories =
        {
            ("Basics", 6),
            ("Math and Calculations", 4),
            ("Strings", 8),
            ("Arrays", 6),
            ("Math Algorithms", 4),
            ("Collections", 2)
        };

        int total = 0;
        foreach (var category in categories)
        {
            total += category.Count;
            Console.WriteLine($"{category.Category}: {category.Count} lessons");
        }

        Console.WriteLine($"Total lessons: {total}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Basics: 6 lessons
Math and Calculations: 4 lessons
Strings: 8 lessons
Arrays: 6 lessons
Math Algorithms: 4 lessons
Collections: 2 lessons
Total lessons: 30`
        },
        tip: 'هدف این بخش حفظ‌کردن کد نیست؛ باید بتوانید الگوهای تکرارشونده مثل شمارش، جستجو، جابه‌جایی و پیمایش را تشخیص دهید و در مسئله‌های جدید ترکیب کنید.'
    },
    {
        id: 'csharp-howto-add-two-numbers',
        num: '59',
        title: 'C# How To Add Two Numbers',
        group: 'C# How To',
        summary: 'برای جمع دو عدد در C# از عملگر + استفاده می‌کنیم. اگر ورودی از کاربر خوانده می‌شود باید با int.Parse یا بهتر از آن int.TryParse به عدد تبدیل شود؛ جمع‌کردن رشته‌ها با + آن‌ها را به هم می‌چسباند نه اینکه جمع عددی انجام دهد.',
        points: [
            'جمع دو عدد صحیح: int sum = a + b; نوع نتیجه باید بتواند مقادیر بزرگ را نگه دارد؛ برای مقادیر بزرگ‌تر از محدودهٔ int از long استفاده کنید.',
            'اعداد اعشاری: از double یا decimal استفاده کنید؛ برای محاسبات مالی decimal دقت اعشاری دقیق‌تری دارد.',
            'خواندن از کاربر: Console.ReadLine() رشته برمی‌گرداند؛ قبل از جمع باید تبدیل شود.',
            'تبدیل امن: int.TryParse(input, out int value) در صورت نامعتبر بودن ورودی false برمی‌گرداند و استثنا پرتاب نمی‌کند.',
            'سرریز: جمع دو int بزرگ می‌تواند سرریز کند؛ در صورت نیاز از long یا checked استفاده کنید.',
            'نمایش: با $"{sum}" یا string.Format می‌توانید خروجی را قالب‌بندی کنید.'
        ],
        table: {
            headers: ['روش', 'نمونه', 'نکته'],
            rows: [
                ['جمع صحیح', 'int sum = 12 + 8;', 'نتیجه 20'],
                ['ورودی کاربر', 'int.TryParse(Console.ReadLine(), out int n)', 'ورودی باید عدد باشد'],
                ['اعشاری', 'double sum = 1.5 + 2.25;', 'نتیجه 3.75'],
                ['خطر رشته', '"12" + "8"', 'نتیجه "128" نه 20'],
                ['سرریز', 'long sum = (long)a + b;', 'جلوگیری از سرریز int']
            ]
        },
        code: {
            caption: 'جمع دو عدد صحیح و نمایش نتیجه',
            lang: 'csharp',
            source: `using System;

class Program
{
    static int Add(int a, int b)
    {
        return a + b;
    }

    static void Main()
    {
        int first = 12;
        int second = 8;

        int sum = Add(first, second);
        Console.WriteLine($"{first} + {second} = {sum}");
        Console.WriteLine($"Sum with 100: {Add(sum, 100)}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `12 + 8 = 20
Sum with 100: 120`
        },
        tip: 'اگر ورودی کاربر را با Console.ReadLine می‌خوانید حتماً تبدیل و اعتبارسنجی را انجام دهید؛ int.Parse روی ورودی نامعتبر FormatException می‌دهد در حالی که TryParse کنترل بهتری در اختیار شما می‌گذارد.'
    },
    {
        id: 'csharp-howto-swap-two-variables',
        num: '60',
        title: 'C# How To Swap Two Variables',
        group: 'C# How To',
        summary: 'جابه‌جایی مقدار دو متغیر یعنی بعد از عمل، مقدار اولی برابر مقدار دومی و مقدار دومی برابر مقدار اولی شود. در C# می‌توان این کار را با متغیر موقت، با Tuple Assignment یا با متد ref انجام داد.',
        points: [
            'روش متغیر موقت: temp = a; a = b; b = temp; روش کلاسیک و قابل فهم برای هر نوع داده.',
            'روش Tuple: (a, b) = (b, a); در C# 7 به بعد کوتاه و بدون متغیر کمکی است.',
            'متد با ref: static void Swap(ref int a, ref int b) مقدار متغیرهای اصلی را عوض می‌کند؛ بدون ref فقط کپی محلی تغییر می‌کند.',
            'انواع مرجع: جابه‌جایی دو متغیر string یا شیء فقط ارجاع را عوض می‌کند نه محتوای شیء را.',
            'روش XOR: a ^= b; b ^= a; a ^= b; فقط برای اعداد صحیح کار می‌کند و خوانایی کمتری دارد؛ روش موقت یا Tuple ترجیح داده می‌شود.',
            'کاربرد: مرتب‌سازی، الگوریتم‌های جایگشت و تغییر ترتیب مقادیر.'
        ],
        table: {
            headers: ['روش', 'کد', 'مزیت / محدودیت'],
            rows: [
                ['متغیر موقت', 'int t = a; a = b; b = t;', 'ساده و عمومی'],
                ['Tuple', '(a, b) = (b, a);', 'کوتاه، C# 7+'],
                ['متد ref', 'Swap(ref a, ref b);', 'قابل استفادهٔ مجدد'],
                ['XOR', 'a ^= b; b ^= a; a ^= b;', 'فقط عدد صحیح، کم‌خوانا']
            ]
        },
        code: {
            caption: 'جابه‌جایی با Tuple و متد ref',
            lang: 'csharp',
            source: `using System;

class Program
{
    static void Swap(ref int a, ref int b)
    {
        int temp = a;
        a = b;
        b = temp;
    }

    static void Main()
    {
        int x = 5;
        int y = 9;

        (x, y) = (y, x);
        Console.WriteLine($"Tuple swap: x={x}, y={y}");

        Swap(ref x, ref y);
        Console.WriteLine($"ref swap: x={x}, y={y}");

        string first = "A";
        string second = "B";
        (first, second) = (second, first);
        Console.WriteLine($"Strings: first={first}, second={second}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Tuple swap: x=9, y=5
ref swap: x=5, y=9
Strings: first=B, second=A`
        },
        tip: 'برای کد روزمره Tuple Assignment کوتاه‌ترین گزینه است. اگر جابه‌جایی بخشی از یک الگوریتم در متدی جداگانه است، نسخهٔ ref خواناتر است؛ از ترفند XOR فقط در شرایط خاص استفاده کنید.'
    },
    {
        id: 'csharp-howto-even-or-odd',
        num: '61',
        title: 'C# How To Check Even or Odd Number',
        group: 'C# How To',
        summary: 'عدد زوج بر ۲ بخش‌پذیر است و باقی‌ماندهٔ تقسیم آن بر ۲ برابر صفر می‌شود. در C# با عملگر باقی‌مانده (%) بررسی می‌کنیم: n % 2 == 0 برای زوج و n % 2 != 0 برای فرد. این بررسی برای اعداد منفی هم درست کار می‌کند.',
        points: [
            'شرط اصلی: n % 2 == 0 یعنی زوج؛ در غیر این صورت فرد است.',
            'اعداد منفی: ‎-4 % 2 برابر 0 است پس ‎-4 زوج محسوب می‌شود و ‎-3 فرد است.',
            'عدد صفر: صفر زوج است چون باقی‌ماندهٔ تقسیم آن بر ۲ صفر است.',
            'ورودی: اگر عدد را از کاربر می‌گیرید از int.TryParse استفاده کنید و ورودی نامعتبر را جدا مدیریت کنید.',
            'متد کمکی: static bool IsEven(int n) => n % 2 == 0; خوانایی و استفادهٔ مجدد را بهتر می‌کند.',
            'کاربرد: فیلتر کردن اعداد، دسته‌بندی داده‌ها، الگوهای نوبتی و مسائل ریاضی.'
        ],
        table: {
            headers: ['عدد', 'n % 2', 'نتیجه'],
            rows: [
                ['8', '0', 'زوج'],
                ['7', '1', 'فرد'],
                ['0', '0', 'زوج'],
                ['-4', '0', 'زوج'],
                ['-3', '-1', 'فرد']
            ]
        },
        code: {
            caption: 'بررسی زوج یا فرد بودن چند عدد',
            lang: 'csharp',
            source: `using System;

class Program
{
    static bool IsEven(int number)
    {
        return number % 2 == 0;
    }

    static void Main()
    {
        int[] numbers = { 8, 7, 0, -4, -3 };

        foreach (int number in numbers)
        {
            Console.WriteLine($"{number}: {(IsEven(number) ? "Even" : "Odd")}");
        }
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `8: Even
7: Odd
0: Even
-4: Even
-3: Odd`
        },
        tip: 'در C# باقی‌ماندهٔ اعداد منفی هم علامت مقسوم دارد؛ برای بررسی زوج‌بودن همیشه با صفر مقایسه کنید (n % 2 == 0) نه با یک، تا اعداد منفی هم درست تشخیص داده شوند.'
    },
    {
        id: 'csharp-howto-positive-or-negative',
        num: '62',
        title: 'C# How To Check Positive or Negative Number',
        group: 'C# How To',
        summary: 'برای تشخیص علامت یک عدد از مقایسه با صفر استفاده می‌کنیم: عدد بزرگ‌تر از صفر مثبت، کوچک‌تر از صفر منفی و برابر صفر نه مثبت است نه منفی. در C# با Math.Sign هم می‌توانید علامت را به‌صورت ‎1، ‎-1 یا 0 بگیرید.',
        points: [
            'ساختار شرط: if (n > 0) مثبت؛ else if (n < 0) منفی؛ else صفر.',
            'Math.Sign: برای int، long، double و decimal خروجی ‎1 برای مثبت، ‎-1 برای منفی و 0 برای صفر می‌دهد.',
            'اعداد اعشاری: مقایسه با 0.0 درست است اما برای مقادیر نزدیک صفر در محاسبات شناور ممکن است به تلورانس نیاز داشته باشید.',
            'ورودی کاربر: مقدار خوانده‌شده را با double.TryParse یا int.TryParse تبدیل و در صورت نامعتبر بودن پیام مناسب بدهید.',
            'NaN: برای double، مقدار NaN نه بزرگ‌تر است نه کوچک‌تر و نه مساوی صفر؛ در صورت نیاز double.IsNaN را جدا بررسی کنید.',
            'کاربرد: اعتبارسنجی ورودی، دسته‌بندی موجودی حساب، تحلیل داده و شرط‌های ریاضی.'
        ],
        table: {
            headers: ['عدد', 'n > 0', 'n < 0', 'نتیجه'],
            rows: [
                ['12', 'True', 'False', 'مثبت'],
                ['-5', 'False', 'True', 'منفی'],
                ['0', 'False', 'False', 'صفر'],
                ['-0.0', 'False', 'False', 'صفر']
            ]
        },
        code: {
            caption: 'تشخیص علامت عدد با شرط و Math.Sign',
            lang: 'csharp',
            source: `using System;

class Program
{
    static string SignName(double number)
    {
        if (number > 0) return "Positive";
        if (number < 0) return "Negative";
        return "Zero";
    }

    static void Main()
    {
        double[] numbers = { 5, -3.5, 0 };

        foreach (double number in numbers)
        {
            Console.WriteLine($"{number}: {SignName(number)} (Math.Sign = {Math.Sign(number)})");
        }
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `5: Positive (Math.Sign = 1)
-3.5: Negative (Math.Sign = -1)
0: Zero (Math.Sign = 0)`
        },
        tip: 'صفر را فراموش نکنید؛ خیلی از پیاده‌سازی‌ها فقط دو حالت مثبت و منفی دارند و صفر را اشتباه در یکی از آن‌ها قرار می‌دهند. برای ورودی کاربر، تبدیل ناموفق را هم به‌عنوان حالت خطا جدا کنید.'
    },
    {
        id: 'csharp-howto-reverse-a-number',
        num: '63',
        title: 'C# How To Reverse a Number',
        group: 'C# How To',
        summary: 'برای معکوس‌کردن رقم‌های یک عدد صحیح، در هر مرحله آخرین رقم را با n % 10 جدا می‌کنیم، به نتیجه اضافه می‌کنیم (result = result * 10 + digit) و عدد را بر 10 تقسیم می‌کنیم. این کار تا صفر شدن عدد ادامه دارد.',
        points: [
            'الگوریتم: digit = n % 10؛ result = result * 10 + digit؛ n /= 10.',
            'صفرهای انتهایی: معکوس 1200 برابر 21 می‌شود چون صفرهای ابتدایی حذف می‌شوند؛ عدد 0 هم خروجی 0 دارد.',
            'اعداد منفی: علامت را جدا نگه دارید، روی قدر مطلق کار کنید و در پایان علامت را برگردانید.',
            'سرریز: معکوس‌کردن عددی مثل 2,000,000,009 در int ممکن است سرریز کند؛ از long استفاده کنید یا با checked بررسی کنید.',
            'روش رشته‌ای: می‌توان با تبدیل به رشته و Array.Reverse رقم‌ها را برگرداند اما روش عددی بدون تخصیص رشته کار می‌کند.',
            'کاربرد: مسائل تمرینی، بررسی ویژگی‌های عددی و الگوریتم‌های مرتبط با ارقام.'
        ],
        table: {
            headers: ['ورودی', 'مراحل خلاصه', 'خروجی'],
            rows: [
                ['1234', '4 → 43 → 432 → 4321', '4321'],
                ['1200', '0 → 0 → 2 → 21', '21'],
                ['7', '7', '7'],
                ['-45', 'قدر مطلق 45 → 54 سپس علامت', '-54']
            ]
        },
        code: {
            caption: 'معکوس‌کردن عدد مثبت و منفی با حلقه',
            lang: 'csharp',
            source: `using System;

class Program
{
    static long ReverseNumber(long number)
    {
        long n = Math.Abs(number);
        long result = 0;

        while (n > 0)
        {
            long digit = n % 10;
            result = result * 10 + digit;
            n /= 10;
        }

        return number < 0 ? -result : result;
    }

    static void Main()
    {
        Console.WriteLine(ReverseNumber(1234));
        Console.WriteLine(ReverseNumber(1200));
        Console.WriteLine(ReverseNumber(7));
        Console.WriteLine(ReverseNumber(-45));
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `4321
21
7
-54`
        },
        tip: 'هنگام معکوس‌کردن اعداد بزرگ مراقب سرریز باشید؛ ضرب result * 10 می‌تواند از محدودهٔ نوع خارج شود. اگر فقط می‌خواهید رقم‌ها را نمایش دهید و محاسبهٔ عددی لازم نیست، روش رشته‌ای ساده‌تر و امن‌تر است.'
    },
    {
        id: 'csharp-howto-sum-of-digits',
        num: '64',
        title: 'C# How To Find Sum of Digits',
        group: 'C# How To',
        summary: 'جمع ارقام یک عدد با جدا کردن هر رقم و افزودن آن به جمع محاسبه می‌شود. در هر تکرار رقم آخر را با n % 10 می‌گیریم و عدد را با n /= 10 کوتاه می‌کنیم تا به صفر برسد.',
        points: [
            'الگوریتم: sum += n % 10 و سپس n /= 10 تا وقتی n > 0.',
            'عدد صفر: جمع ارقام صفر برابر صفر است و حلقه به‌درستی اجرا نمی‌شود.',
            'عدد منفی: از Math.Abs استفاده کنید زیرا علامت منفی نباید در جمع ارقام بیاید.',
            'عدد بزرگ: برای اعداد بزرگ‌تر از int از long استفاده کنید؛ n % 10 و تقسیم روی long هم کار می‌کند.',
            'روش بازگشتی: تابع بازگشتی sum(n) = n % 10 + sum(n / 10) با حالت پایه n < 10 نیز ممکن است اما برای ورودی‌های بسیار بزرگ عمق پشته دارد.',
            'کاربرد: مسائل بخش‌پذیری بر 3 یا 9، اعتبارسنجی و الگوریتم‌های ارقام.'
        ],
        table: {
            headers: ['ورودی', 'ارقام', 'جمع'],
            rows: [
                ['4729', '4 + 7 + 2 + 9', '22'],
                ['905', '9 + 0 + 5', '14'],
                ['0', '0', '0'],
                ['-81', '8 + 1', '9']
            ]
        },
        code: {
            caption: 'محاسبهٔ جمع ارقام با حلقه',
            lang: 'csharp',
            source: `using System;

class Program
{
    static int SumOfDigits(long number)
    {
        long n = Math.Abs(number);
        int sum = 0;

        while (n > 0)
        {
            sum += (int)(n % 10);
            n /= 10;
        }

        return sum;
    }

    static void Main()
    {
        Console.WriteLine($"4729 -> {SumOfDigits(4729)}");
        Console.WriteLine($"905 -> {SumOfDigits(905)}");
        Console.WriteLine($"0 -> {SumOfDigits(0)}");
        Console.WriteLine($"-81 -> {SumOfDigits(-81)}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `4729 -> 22
905 -> 14
0 -> 0
-81 -> 9`
        },
        tip: 'ورودی منفی را فراموش نکنید؛ اگر Math.Abs را برندارید، رقم‌های منفی جمع را اشتباه می‌کنند. برای عددی با تعداد ارقام خیلی زیاد (بیش از محدودهٔ long) عدد را به‌صورت رشته بخوانید و ارقام را جمع کنید.'
    },
    {
        id: 'csharp-howto-square-root',
        num: '65',
        title: 'C# How To Find Square Root',
        group: 'C# How To',
        summary: 'در C# جذر یک عدد با Math.Sqrt از فضای نام System محاسبه می‌شود. این متد double برمی‌گرداند و برای ورودی منفی مقدار NaN می‌دهد، پس باید قبل از محاسبه ورودی را بررسی کنید.',
        points: [
            'استفادهٔ پایه: double root = Math.Sqrt(49); نتیجه 7 است.',
            'ورودی منفی: Math.Sqrt(-1) برابر NaN می‌شود؛ قبل از فراخوانی شرط number < 0 را بررسی کنید.',
            'ورودی صفر: جذر صفر برابر صفر است.',
            'قالب‌بندی: با F2 یا F4 تعداد ارقام اعشار را کنترل کنید؛ Math.Sqrt(2) حدود 1.4142 است.',
            'دقت: Math.Sqrt روی double کار می‌کند؛ برای محاسبات مالی معمولاً decimal و جذر تقریبی لازم است.',
            'کاربرد: فاصلهٔ اقلیدسی، مساحت دایره، معادلات درجه دوم و الگوریتم‌های هندسی.'
        ],
        table: {
            headers: ['عدد', 'Math.Sqrt', 'نکته'],
            rows: [
                ['49', '7', 'جذر کامل'],
                ['2', '1.41421356...', 'با F4 نمایش 1.4142'],
                ['0', '0', 'حالت مرزی'],
                ['-4', 'NaN', 'نیاز به بررسی ورودی']
            ]
        },
        code: {
            caption: 'محاسبهٔ جذر با بررسی ورودی منفی',
            lang: 'csharp',
            source: `using System;

class Program
{
    static void Main()
    {
        double[] numbers = { 49, 2, 0, -4 };

        foreach (double number in numbers)
        {
            if (number < 0)
            {
                Console.WriteLine($"{number} -> invalid input");
                continue;
            }

            double root = Math.Sqrt(number);
            Console.WriteLine($"{number} -> {root:F4}");
        }
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `49 -> 7.0000
2 -> 1.4142
0 -> 0.0000
-4 -> invalid input`
        },
        tip: 'خروجی Math.Sqrt برای عدد منفی NaN است و NaN با هیچ عددی مساوی نیست؛ اگر ورودی از کاربر یا فایل می‌آید، قبل از محاسبه منفی‌بودن را بررسی کنید تا پیام خطای روشن بدهید.'
    },
    {
        id: 'csharp-howto-area-of-rectangle',
        num: '66',
        title: 'C# How To Find Area of Rectangle',
        group: 'C# How To',
        summary: 'مساحت مستطیل از ضرب طول در عرض به دست می‌آید: Area = length × width. محیط آن هم 2 × (length + width) است. در C# این محاسبه را در متدی جداگانه انجام می‌دهیم و ورودی‌های غیرمثبت را رد می‌کنیم.',
        points: [
            'فرمول مساحت: length * width؛ واحد خروجی مربع واحد ورودی است (مثلاً متر مربع).',
            'فرمول محیط: 2 * (length + width)؛ برای مستطیل با طول و عرض برابر (مربع) هم همین فرمول‌ها برقرار است.',
            'انواع داده: برای ابعاد اعشاری از double یا decimal استفاده کنید؛ int برای ابعاد صحیح کافی است.',
            'اعتبارسنجی: طول و عرض باید بزرگ‌تر از صفر باشند؛ مقدار صفر یا منفی را با ArgumentOutOfRangeException رد کنید.',
            'ورودی کاربر: مقادیر را با double.TryParse بخوانید و در صورت نامعتبر بودن پیام مناسب بدهید.',
            'کاربرد: محاسبهٔ متراژ، هزینهٔ رنگ یا کاشی، مساحت زمین و مسائل هندسی.'
        ],
        table: {
            headers: ['طول', 'عرض', 'مساحت', 'محیط'],
            rows: [
                ['5', '3', '15', '16'],
                ['7.5', '4', '30', '23'],
                ['2.5', '2.5', '6.25', '10']
            ]
        },
        code: {
            caption: 'محاسبهٔ مساحت و محیط مستطیل با اعتبارسنجی',
            lang: 'csharp',
            source: `using System;

class Program
{
    static double Area(double length, double width)
    {
        if (length <= 0 || width <= 0)
        {
            throw new ArgumentOutOfRangeException("Dimensions must be positive.");
        }
        return length * width;
    }

    static double Perimeter(double length, double width)
    {
        return 2 * (length + width);
    }

    static void Main()
    {
        double length = 7.5;
        double width = 4;

        Console.WriteLine($"Area: {Area(length, width):F2}");
        Console.WriteLine($"Perimeter: {Perimeter(length, width):F2}");

        try
        {
            Area(-2, 3);
        }
        catch (ArgumentOutOfRangeException)
        {
            Console.WriteLine("Invalid dimensions");
        }
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Area: 30.00
Perimeter: 23.00
Invalid dimensions`
        },
        tip: 'خروجی ArgumentOutOfRangeException ممکن است شامل نام پارامتر هم باشد؛ برای پیام تمیزتر از سازندهٔ (paramName, message) استفاده کنید یا خودتان قبل از محاسبه شرط را بررسی و پیام مناسب چاپ کنید.'
    },
    {
        id: 'csharp-howto-celsius-to-fahrenheit',
        num: '67',
        title: 'C# How To Convert Celsius to Fahrenheit',
        group: 'C# How To',
        summary: 'فرمول تبدیل سلسیوس به فارنهایت برابر F = C × 9 / 5 + 32 است. در C# باید از اعداد اعشاری مانند 9.0 / 5.0 استفاده کنید تا تقسیم صحیح انجام نشود؛ برای برگشت از فارنهایت به سلسیوس از C = (F − 32) × 5 / 9 استفاده می‌شود.',
        points: [
            'فرمول اصلی: fahrenheit = celsius * 9.0 / 5.0 + 32.',
            'تبدیل معکوس: celsius = (fahrenheit - 32) * 5.0 / 9.0.',
            'تقسیم صحیح: اگر 9 و 5 هر دو int باشند، 9 / 5 برابر 1 می‌شود و نتیجه غلط است؛ حداقل یکی را اعشاری کنید.',
            'نقاط مرجع: 0 درجهٔ سلسیوس برابر 32 فارنهایت، 100 سلسیوس برابر 212 فارنهایت و ‎-40 در هر دو مقیاس برابر است.',
            'قالب‌بندی: با F2 یا F1 تعداد ارقام اعشار را نمایش دهید.',
            'کاربرد: برنامه‌های هواشناسی، کنترل دما، تبدیل واحد در فرم‌ها و سنسورها.'
        ],
        table: {
            headers: ['سلسیوس', 'محاسبه', 'فارنهایت'],
            rows: [
                ['0', '0 × 1.8 + 32', '32'],
                ['100', '100 × 1.8 + 32', '212'],
                ['37', '37 × 1.8 + 32', '98.6'],
                ['-40', '-40 × 1.8 + 32', '-40']
            ]
        },
        code: {
            caption: 'تبدیل سلسیوس به فارنهایت و برعکس',
            lang: 'csharp',
            source: `using System;

class Program
{
    static double CelsiusToFahrenheit(double celsius)
    {
        return celsius * 9.0 / 5.0 + 32;
    }

    static double FahrenheitToCelsius(double fahrenheit)
    {
        return (fahrenheit - 32) * 5.0 / 9.0;
    }

    static void Main()
    {
        double[] values = { 0, 100, 37, -40 };

        foreach (double celsius in values)
        {
            double fahrenheit = CelsiusToFahrenheit(celsius);
            Console.WriteLine($"{celsius:F1} C = {fahrenheit:F1} F");
        }

        Console.WriteLine($"98.6 F = {FahrenheitToCelsius(98.6):F1} C");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `0.0 C = 32.0 F
100.0 C = 212.0 F
37.0 C = 98.6 F
-40.0 C = -40.0 F
98.6 F = 37.0 C`
        },
        tip: 'مهم‌ترین اشتباه در این مسئله تقسیم صحیح است: 9 / 5 در C# برابر 1 می‌شود. با نوشتن 9.0 / 5.0 یا 9d / 5d از تبدیل ضمنی به double مطمئن شوید.'
    },
    {
        id: 'csharp-howto-random-number',
        num: '68',
        title: 'C# How To Generate Random Number',
        group: 'C# How To',
        summary: 'در C# کلاس System.Random برای تولید اعداد شبه‌تصادفی استفاده می‌شود. متد Next(min, max) عددی صحیح در بازهٔ [min, max) یعنی شامل min و بدون max برمی‌گرداند. در .NET 6 به بعد Random.Shared برای استفادهٔ عمومی و thread-safe در دسترس است.',
        points: [
            'بازهٔ صحیح: random.Next(1, 7) یکی از اعداد 1 تا 6 را می‌دهد (7 شامل نمی‌شود).',
            'اعداد اعشاری: random.NextDouble() عددی در بازهٔ [0, 1) می‌دهد؛ برای بازهٔ دلخواه آن را مقیاس دهید.',
            'Seed: با new Random(42) دنبالهٔ اعداد قابل تکرار می‌شود که برای تست و آموزش مناسب است.',
            'امنیت: Random برای رمزنگاری امن نیست؛ برای توکن، رمز و شناسهٔ امن از RandomNumberGenerator استفاده کنید.',
            'Random.Shared: در .NET 6+ برای درخواست‌های تصادفی معمولی بدون ساخت نمونهٔ جدید و به‌صورت thread-safe استفاده می‌شود.',
            'کاربرد: بازی‌ها، قرعه‌کشی، داده‌های آزمایشی، انتخاب تصادفی و شبیه‌سازی.'
        ],
        table: {
            headers: ['متد', 'بازه', 'نکته'],
            rows: [
                ['Next()', '0 تا int.MaxValue - 1', 'عدد صحیح غیرمنفی'],
                ['Next(max)', '0 تا max - 1', 'max شامل نمی‌شود'],
                ['Next(min, max)', 'min تا max - 1', 'هر دو صحیح'],
                ['NextDouble()', '[0.0, 1.0)', 'اعشاری'],
                ['NextBytes(buffer)', 'پر کردن آرایهٔ byte', 'دادهٔ تصادفی']
            ]
        },
        code: {
            caption: 'عدد تصادفی با Random دارای Seed قابل تکرار',
            lang: 'csharp',
            source: `using System;

class Program
{
    static void Main()
    {
        Random random = new Random(42);

        int dice = random.Next(1, 7);
        int number = random.Next(1, 101);

        Console.WriteLine($"Dice: {dice}");
        Console.WriteLine($"Number: {number}");
        Console.WriteLine($"In range: {number >= 1 && number < 101}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه (با Seed ثابت 42)',
            lang: 'text',
            source: `Dice: 5
Number: 15
In range: True`
        },
        tip: 'هیچ‌وقت Random را در حلقهٔ تنگ دوباره با new بسازید چون ممکن است یک seed تکراری بگیرد؛ یک نمونه بسازید یا از Random.Shared استفاده کنید. برای کاربردهای امنیتی به‌جای Random از RandomNumberGenerator استفاده کنید.'
    },
    {
        id: 'csharp-howto-count-words',
        num: '69',
        title: 'C# How To Count Words in a String',
        group: 'C# How To',
        summary: 'برای شمردن کلمه‌های یک رشته، آن را بر اساس فاصله و کاراکترهای سفید به قطعات تقسیم می‌کنیم و قطعات خالی را حذف می‌کنیم. متد string.Split با StringSplitOptions.RemoveEmptyEntries این کار را انجام می‌دهد و Length تعداد کلمه‌ها را می‌دهد.',
        points: [
            'ساده‌ترین شکل: text.Split(\' \', StringSplitOptions.RemoveEmptyEntries).Length.',
            'فاصله‌های متعدد: RemoveEmptyEntries از شمردن قطعات خالی ناشی از چند فاصله جلوگیری می‌کند.',
            'انواع فاصله: برای پوشش فاصله، تب و خط جدید می‌توانید آرایه‌ای از جداکننده‌ها بدهید یا از Regex استفاده کنید.',
            'رشتهٔ خالی: ورودی خالی یا فقط فاصله باید صفر کلمه بدهد.',
            'StringSplitOptions.TrimEntries: از .NET 5 به بعد هر قطعه را هم trim می‌کند و برای پردازش بیشتر مفید است.',
            'کاربرد: شمارش کلمات متن، تحلیل محتوا، اعتبارسنجی عنوان و آمارگیری.'
        ],
        table: {
            headers: ['ورودی', 'خروجی', 'نکته'],
            rows: [
                ['"C# is fun"', '3', 'سه کلمه'],
                ['"  C#   makes   apps  "', '3', 'فاصله‌های اضافی حذف'],
                ['""', '0', 'رشتهٔ خالی'],
                ['"   "', '0', 'فقط فاصله']
            ]
        },
        code: {
            caption: 'شمارش کلمات با Split و حذف قطعات خالی',
            lang: 'csharp',
            source: `using System;

class Program
{
    static int CountWords(string text)
    {
        if (string.IsNullOrWhiteSpace(text))
        {
            return 0;
        }

        string[] words = text.Split(
            new[] { ' ', '\\t', '\\n', '\\r' },
            StringSplitOptions.RemoveEmptyEntries);

        return words.Length;
    }

    static void Main()
    {
        string[] texts =
        {
            "C# is fun",
            "  C#   makes   apps  ",
            "",
            "   "
        };

        foreach (string text in texts)
        {
            Console.WriteLine($"'{text}' -> {CountWords(text)}");
        }
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `'C# is fun' -> 3
'  C#   makes   apps  ' -> 3
'' -> 0
'   ' -> 0`
        },
        tip: 'Split(\' \') به‌تنهایی برای متن‌هایی با چند فاصله یا تب نتیجهٔ اشتباه می‌دهد؛ همیشه RemoveEmptyEntries و کاراکترهای سفید رایج را در نظر بگیرید. اگر تعریف «کلمه» شامل علائم نگارشی هم هست، از Regex با الگوی مناسب استفاده کنید.'
    },
    {
        id: 'csharp-howto-count-vowels',
        num: '70',
        title: 'C# How To Count Vowels in a String',
        group: 'C# How To',
        summary: 'برای شمردن حروف صدادار انگلیسی (a، e، i، o، u) هر کاراکتر رشته را بررسی می‌کنیم و در صورت عضویت در مجموعهٔ واکه‌ها (بدون حساسیت به بزرگی و کوچکی) شمارنده را افزایش می‌دهیم. در فارسی می‌توان مجموعهٔ واکه‌های فارسی را جایگزین کرد.',
        points: [
            'روش ساده: هر کاراکتر را با char.ToLowerInvariant به حروف کوچک تبدیل و با رشتهٔ "aeiou" بررسی کنید.',
            'حساسیت به بزرگی و کوچکی: A و a هر دو باید شمرده شوند؛ LowerInvariant یا Lower رفتاری پایدار دارد.',
            'حروف تکراری: شمارش همهٔ تکرارها با حلقه یا LINQ انجام می‌شود.',
            'y: در انگلیسی گاهی y واکه است؛ طبق نیاز مسئله تصمیم بگیرید.',
            'روش LINQ: text.Count(c => "aeiouAEIOU".Contains(c)) کوتاه است اما حلقه برای مبتدیان روشن‌تر است.',
            'زبان فارسی: مجموعهٔ واکه‌ها می‌تواند شامل ا، آ، او، ای و ... باشد؛ تعریف واکه را در کد به‌صورت const جدا نگه دارید.'
        ],
        table: {
            headers: ['ورودی', 'واکه‌ها', 'تعداد'],
            rows: [
                ['"C# Programming is Fun"', 'o, a, i, i, u', '5'],
                ['"AEIOU"', 'A, E, I, O, U', '5'],
                ['"rhythm"', 'ندارد (بدون y)', '0'],
                ['""', '—', '0']
            ]
        },
        code: {
            caption: 'شمارش واکه‌ها بدون حساسیت به بزرگی و کوچکی',
            lang: 'csharp',
            source: `using System;

class Program
{
    static int CountVowels(string text)
    {
        const string vowels = "aeiou";
        int count = 0;

        foreach (char c in text)
        {
            if (vowels.Contains(char.ToLowerInvariant(c)))
            {
                count++;
            }
        }

        return count;
    }

    static void Main()
    {
        string[] texts = { "C# Programming is Fun", "AEIOU", "rhythm", "" };

        foreach (string text in texts)
        {
            Console.WriteLine($"'{text}' -> {CountVowels(text)}");
        }
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `'C# Programming is Fun' -> 5
'AEIOU' -> 5
'rhythm' -> 0
'' -> 0`
        },
        tip: 'قبل از نوشتن کد دقیقاً مشخص کنید کدام حروف واکه محسوب می‌شوند. برای متن فارسی، مجموعهٔ واکه‌ها و نیم‌فاصله قواعد متفاوتی دارد و نباید الگوی انگلیسی را بدون تغییر استفاده کرد.'
    },
    {
        id: 'csharp-howto-reverse-string',
        num: '71',
        title: 'C# How To Reverse a String',
        group: 'C# How To',
        summary: 'برای معکوس‌کردن یک رشته می‌توان کاراکترها را به آرایه تبدیل کرد، آرایه را با Array.Reverse برعکس کرد و دوباره رشته ساخت. روش دیگر پیمایش از انتها به ابتدا و ساختن رشته با StringBuilder است که برای رشته‌های بزرگ کارآمدتر است.',
        points: [
            'روش آرایه: char[] chars = text.ToCharArray(); Array.Reverse(chars); string result = new string(chars);',
            'روش LINQ: new string(text.Reverse().ToArray()) کوتاه است و به System.Linq نیاز دارد.',
            'روش حلقه: برای (int i = text.Length - 1; i >= 0; i--) کاراکترها را به StringBuilder اضافه کنید.',
            'رشتهٔ خالی و تک‌کاراکتری: خروجی همان ورودی است و باید بدون خطا برگردد.',
            'یونیکد: معکوس‌کردن کاراکترها برای حروف ترکیبی یا ایموجی ممکن است نمایش درست ندهد؛ برای متن‌های پیچیده از TextElementEnumerator استفاده کنید.',
            'کاربرد: تمرین، ساخت پالین‌دروم، پردازش متن و الگوریتم‌های دو اشاره‌گر.'
        ],
        table: {
            headers: ['روش', 'کد کوتاه', 'مناسب'],
            rows: [
                ['آرایه', 'Array.Reverse(chars)', 'خوانا و سریع'],
                ['LINQ', 'text.Reverse().ToArray()', 'کوتاه'],
                ['StringBuilder', 'حلقه از انتها', 'رشته‌های بزرگ'],
                ['بازگشتی', 'Reverse(pos - 1) + text[pos]', 'آموزشی']
            ]
        },
        code: {
            caption: 'معکوس‌کردن رشته با آرایه و StringBuilder',
            lang: 'csharp',
            source: `using System;
using System.Text;

class Program
{
    static string ReverseWithArray(string text)
    {
        char[] chars = text.ToCharArray();
        Array.Reverse(chars);
        return new string(chars);
    }

    static string ReverseWithBuilder(string text)
    {
        StringBuilder builder = new StringBuilder(text.Length);
        for (int i = text.Length - 1; i >= 0; i--)
        {
            builder.Append(text[i]);
        }
        return builder.ToString();
    }

    static void Main()
    {
        string text = "CSharp";
        Console.WriteLine(ReverseWithArray(text));
        Console.WriteLine(ReverseWithBuilder("Hello C#"));
        Console.WriteLine($"Empty: '{ReverseWithArray("")}'");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `prahSC
#C olleH
Empty: ''`
        },
        tip: 'روش آرایه‌ای برای مبتدیان خواناترین است و برای رشته‌های معمولی سریع است. در محیط‌هایی که رشته‌های خیلی بزرگ پردازش می‌شوند StringBuilder از الحاق مکرر رشته با + کارآمدتر است.'
    },
    {
        id: 'csharp-howto-palindrome',
        num: '72',
        title: 'C# How To Check Palindrome',
        group: 'C# How To',
        summary: 'رشتهٔ پالین‌دروم از دو طرف به یک شکل خوانده می‌شود؛ مثل «level» یا «A man, a plan, a canal: Panama». برای بررسی، دو اشاره‌گر از ابتدا و انتها حرکت می‌کنند، کاراکترهای غیرحرفی نادیده گرفته می‌شوند و حروف بدون حساسیت به بزرگی و کوچکی مقایسه می‌شوند.',
        points: [
            'الگوریتم دو اشاره‌گر: left از ابتدا به جلو و right از انتها به عقب حرکت می‌کند تا به هم برسند یا رد شوند.',
            'نادیده‌گرفتن علائم: با char.IsLetterOrDigit فقط حروف و ارقام را مقایسه کنید تا فاصله و نقطه‌گذاری اثر نگذارند.',
            'حساسیت به بزرگی و کوچکی: char.ToLowerInvariant هر دو کاراکتر را یکسان می‌کند.',
            'حالت‌های مرزی: رشتهٔ خالی و تک‌کاراکتری پالین‌دروم هستند.',
            'روش ساده: نرمال‌سازی رشته و مقایسه با معکوس آن نیز کار می‌کند اما حافظهٔ اضافه می‌گیرد.',
            'کاربرد: اعتبارسنجی ورودی، تمرین الگوریتم و پردازش متن.'
        ],
        table: {
            headers: ['ورودی', 'نرمال‌شده', 'پالین‌دروم؟'],
            rows: [
                ['"Level"', '"level"', 'بله'],
                ['"Hello"', '"hello"', 'خیر'],
                ['"A man, a plan, a canal: Panama"', '"amanaplanacanalpanama"', 'بله'],
                ['""', '""', 'بله']
            ]
        },
        code: {
            caption: 'بررسی پالین‌دروم با دو اشاره‌گر و نادیده‌گرفتن علائم',
            lang: 'csharp',
            source: `using System;

class Program
{
    static bool IsPalindrome(string text)
    {
        int left = 0;
        int right = text.Length - 1;

        while (left < right)
        {
            while (left < right && !char.IsLetterOrDigit(text[left])) left++;
            while (left < right && !char.IsLetterOrDigit(text[right])) right--;

            if (char.ToLowerInvariant(text[left]) != char.ToLowerInvariant(text[right]))
            {
                return false;
            }

            left++;
            right--;
        }

        return true;
    }

    static void Main()
    {
        string[] texts =
        {
            "Level",
            "Hello",
            "A man, a plan, a canal: Panama",
            ""
        };

        foreach (string text in texts)
        {
            Console.WriteLine($"'{text}' -> {IsPalindrome(text)}");
        }
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `'Level' -> True
'Hello' -> False
'A man, a plan, a canal: Panama' -> True
'' -> True`
        },
        tip: 'مشخص کنید آیا فاصله و علائم باید نادیده گرفته شوند یا نه؛ پاسخ مسئله به این تصمیم بستگی دارد. برای پالین‌دروم فارسی، نیم‌فاصله و شکل‌های عربی و فارسی حروف یکسان‌نما را هم باید یکسان‌سازی کنید.'
    },
    {
        id: 'csharp-howto-anagram',
        num: '73',
        title: 'C# How To Check Anagram',
        group: 'C# How To',
        summary: 'دو رشته آنالگرام هستند اگر با جابه‌جایی حروفشان یکی شوند؛ مثل «Listen» و «Silent». روش ساده این است که حروف هر دو را به حروف کوچک تبدیل کنیم، فاصله‌ها و علائم را حذف کنیم، مرتب کنیم و سپس مقایسه کنیم.',
        points: [
            'شرط اولیه: اگر طول دو رشته پس از نرمال‌سازی متفاوت باشد، آنالگرام نیستند.',
            'نرمال‌سازی: حروف را کوچک کنید، فاصله و علائم را با char.IsLetterOrDigit حذف کنید.',
            'مرتب‌سازی و مقایسه: کاراکترها را مرتب کنید و SequenceEqual یا مقایسهٔ رشته‌ای انجام دهید.',
            'روش شمارش: با آرایه‌ای از ۲۶ شمارنده برای حروف انگلیسی می‌توان در O(n) بررسی کرد؛ برای تمرین مرتب‌سازی O(n log n) کافی است.',
            'یونیکد: برای زبان‌های غیرانگلیسی، مجموعهٔ کاراکترها را بر اساس قواعد همان زبان نرمال کنید.',
            'کاربرد: بازی‌های کلمه، پردازش متن و مسائل الگوریتمی.'
        ],
        table: {
            headers: ['رشتهٔ اول', 'رشتهٔ دوم', 'نتیجه'],
            rows: [
                ['"Listen"', '"Silent"', 'آنالگرام'],
                ['"Dormitory"', '"Dirty room"', 'آنالگرام'],
                ['"Hello"', '"World"', 'نیست'],
                ['"aab"', '"abb"', 'نیست']
            ]
        },
        code: {
            caption: 'بررسی آنالگرام با نرمال‌سازی و مرتب‌سازی',
            lang: 'csharp',
            source: `using System;
using System.Linq;

class Program
{
    static string Normalize(string text)
    {
        char[] chars = text
            .Where(char.IsLetterOrDigit)
            .Select(char.ToLowerInvariant)
            .OrderBy(c => c)
            .ToArray();

        return new string(chars);
    }

    static bool IsAnagram(string first, string second)
    {
        return Normalize(first).SequenceEqual(Normalize(second));
    }

    static void Main()
    {
        (string First, string Second)[] pairs =
        {
            ("Listen", "Silent"),
            ("Dormitory", "Dirty room"),
            ("Hello", "World"),
            ("aab", "abb")
        };

        foreach (var pair in pairs)
        {
            Console.WriteLine($"'{pair.First}' / '{pair.Second}' -> {IsAnagram(pair.First, pair.Second)}");
        }
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `'Listen' / 'Silent' -> True
'Dormitory' / 'Dirty room' -> True
'Hello' / 'World' -> False
'aab' / 'abb' -> False`
        },
        tip: 'نرمال‌سازی را برای هر دو رشته یکسان انجام دهید؛ اگر یکی را مرتب و دیگری را کوچک کنید نتیجه بی‌معنی می‌شود. برای رشته‌های خیلی بزرگ، روش شمارش کاراکترها به‌جای مرتب‌سازی سریع‌تر است.'
    }
);
