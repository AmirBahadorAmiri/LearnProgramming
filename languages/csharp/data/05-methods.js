COURSE_LESSONS.push(
    {
        id: 'csharp-methods',
        num: '20',
        title: 'C# Methods',
        group: 'C# Methods',
        summary: 'متد (Method) بلوکی نام‌دار از دستورهاست که یک کار مشخص را انجام می‌دهد و با فراخوانی نام آن اجرا می‌شود. متدها می‌توانند پارامتر بگیرند، مقدار برگردانند یا کاری انجام دهند و از تکرار کد جلوگیری کنند.',
        points: [
            'تعریف متد: شامل سطح دسترسی، static یا instance بودن، نوع برگشتی، نام، لیست پارامترها و بدنه است.',
            'نوع برگشتی: void یعنی متد مقداری برنمی‌گرداند؛ انواع دیگر مثل int یا string با دستور return مقدار مشخصی برمی‌گردانند.',
            'پارامترها: ورودی‌های متد در امضای آن تعریف می‌شوند و هنگام فراخوانی مقدار می‌گیرند؛ هر پارامتر نوع مشخصی دارد.',
            'متدهای static و instance: متد static به کلاس تعلق دارد و با نام کلاس صدا زده می‌شود، اما متد instance روی یک شیء اجرا می‌شود (در درس کلاس‌ها بیشتر توضیح داده می‌شود).',
            'خروج زودهنگام: با return می‌توان از متد خارج شد؛ در متد void از return; بدون مقدار استفاده می‌شود.',
            'قواعد نام‌گذاری: نام متدها معمولاً PascalCase و فعل یا عبارت فعلی است مثل CalculateTotal یا PrintReport.',
            'مزیت‌ها: شکستن مسئله به متدهای کوچک باعث خوانایی، تست‌پذیری و استفادهٔ مجدد کد می‌شود.',
            'چالش کد: متدی بنویسید که مساحت مستطیل را برگرداند و متدی که آن را چاپ کند.'
        ],
        table: {
            headers: ['بخش', 'نمونه', 'توضیح'],
            rows: [
                ['سطح دسترسی', 'private / public', 'تعیین قابلیت مشاهده'],
                ['static', 'static', 'متعلق به کلاس نه شیء'],
                ['نوع برگشتی', 'int / void', 'مقدار خروجی متد'],
                ['نام', 'Add', 'PascalCase'],
                ['پارامترها', '(int a, int b)', 'ورودی‌های متد'],
                ['بدنه', '{ return a + b; }', 'دستورهای اجرایی']
            ]
        },
        code: {
            caption: 'تعریف و فراخوانی متدهای void و دارای مقدار برگشتی',
            lang: 'csharp',
            source: `using System;

class Program
{
    static void Greet(string name)
    {
        Console.WriteLine($"Hello, {name}!");
    }

    static int Add(int a, int b)
    {
        return a + b;
    }

    static void Main()
    {
        Greet("Sara");

        int sum = Add(12, 30);
        Console.WriteLine($"Sum: {sum}");
        Console.WriteLine($"Double: {Add(sum, sum)}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Hello, Sara!
Sum: 42
Double: 84`
        },
        tip: 'هر متد را طوری بنویسید که یک مسئلهٔ کوچک و مشخص را حل کند. اگر حجم یک متد زیاد شد یا نام آن با «و» چند کار را توصیف کرد، آن را به چند متد کوچک‌تر تقسیم کنید.'
    },
    {
        id: 'csharp-method-parameters',
        num: '21',
        title: 'C# Method Parameters',
        group: 'C# Methods',
        summary: 'پارامترها ورودی‌های متد هستند و C# روش‌های مختلفی برای پاس دادن آن‌ها دارد: پارامتر مقداری، پارامتر پیش‌فرض، خروجی چندگانه، آرگومان نام‌دار و اصلاح‌کننده‌های ref و out. انتخاب درست هر کدام روی رفتار و ایمنی متد اثر دارد.',
        points: [
            'پارامتر مقداری (Parameters): به‌طور پیش‌فرض مقدار کپی می‌شود؛ تغییر پارامتر داخل متد روی متغیر اصلی اثر ندارد (برای انواع مقدار).',
            'پارامتر پیش‌فرض (Default Parameter): برای پارامتر اختیاری مقدار پیش‌فرض می‌دهیم مثل tax = 0.09؛ پارامترهای اختیاری باید بعد از پارامترهای اجباری بیایند.',
            'مقدار برگشتی (Return Values): هر متد یک مقدار برمی‌گرداند؛ برای برگرداندن چند مقدار می‌توان از Tuple یا out استفاده کرد.',
            'آرگومان نام‌دار (Named Arguments): با نوشتن نام پارامتر و دو نقطه مثل Price(tax: 0.05, amount: 100) ترتیب آرگومان‌ها را روشن و جابه‌جایی را امن می‌کند.',
            'ref: متغیر را با ارجاع می‌فرستد و متد می‌تواند مقدار اصلی را تغییر دهد؛ متغیر قبل از فراخوانی باید مقداردهی شده باشد و در فراخوانی و تعریف ref ذکر شود.',
            'out: برای برگرداندن مقدار از متد به کار می‌رود؛ متغیر قبل از فراخوانی نیازی به مقداردهی ندارد اما متد موظف است قبل از بازگشت مقداری به آن بدهد.',
            'in و params: in پارامتر را با ارجاع فقط‌خواندنی می‌فرستد و params اجازه می‌دهد تعداد متغیری از آرگومان‌های هم‌نوع بدهید.',
            'چالش کد: متدی بنویسید که عدد را نصف کند و در صورت فرد بودن false برگرداند (با out) و متدی برای جابه‌جایی دو عدد با ref.'
        ],
        table: {
            headers: ['ویژگی', 'نمونه', 'مقدار اولیه لازم؟', 'تغییر مقدار اصلی؟'],
            rows: [
                ['مقداری', 'Add(int a, int b)', 'بله', 'خیر'],
                ['پیش‌فرض', 'Price(double amount, double tax = 0.09)', 'خیر برای اختیاری', 'خیر'],
                ['نام‌دار', 'Price(tax: 0.05, amount: 100)', '—', 'خیر'],
                ['ref', 'Swap(ref x, ref y)', 'بله', 'بله'],
                ['out', 'TryHalve(10, out int half)', 'خیر', 'مقدار خروجی'],
                ['in', 'Length(in Point p)', 'بله', 'خیر (فقط‌خواندنی)'],
                ['params', 'SumAll(params int[] nums)', 'خیر', '—']
            ]
        },
        code: {
            caption: 'پارامتر پیش‌فرض، نام‌دار، Tuple، ref، out و params',
            lang: 'csharp',
            source: `using System;

class Program
{
    static double Price(double amount, double tax = 0.09)
    {
        return amount * (1 + tax);
    }

    static (int Min, int Max) MinMax(int[] values)
    {
        int min = values[0];
        int max = values[0];
        foreach (int value in values)
        {
            if (value < min) min = value;
            if (value > max) max = value;
        }
        return (min, max);
    }

    static void Swap(ref int a, ref int b)
    {
        int temp = a;
        a = b;
        b = temp;
    }

    static bool TryHalve(int input, out int result)
    {
        if (input % 2 != 0)
        {
            result = 0;
            return false;
        }
        result = input / 2;
        return true;
    }

    static int SumAll(params int[] numbers)
    {
        int sum = 0;
        foreach (int number in numbers) sum += number;
        return sum;
    }

    static void Main()
    {
        Console.WriteLine($"Price default: {Price(100):F2}");
        Console.WriteLine($"Price custom: {Price(tax: 0.05, amount: 100):F2}");

        var (min, max) = MinMax(new[] { 7, 2, 9, 4 });
        Console.WriteLine($"Min: {min}, Max: {max}");

        int x = 3, y = 8;
        Swap(ref x, ref y);
        Console.WriteLine($"Swapped: x={x}, y={y}");

        if (TryHalve(10, out int half))
        {
            Console.WriteLine($"Half: {half}");
        }
        else
        {
            Console.WriteLine("Odd input.");
        }

        Console.WriteLine($"Total: {SumAll(1, 2, 3, 4, 5)}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Price default: 109.00
Price custom: 105.00
Min: 2, Max: 9
Swapped: x=8, y=3
Half: 5
Total: 15`
        },
        tip: 'تا وقتی لازم نیست مقدار اصلی را تغییر دهید از پارامترهای معمولی استفاده کنید؛ ref و out کد را پیچیده‌تر می‌کنند. برای برگرداندن چند مقدار، Tuple اغلب از out خواناتر است و out را برای الگوهای TryParse نگه دارید.'
    },
    {
        id: 'csharp-method-overloading',
        num: '22',
        title: 'C# Method Overloading',
        group: 'C# Methods',
        summary: 'با Overloading می‌توان چند متد هم‌نام در یک کلاس تعریف کرد به شرطی که تعداد، نوع یا ترتیب پارامترهایشان متفاوت باشد. کامپایلر هنگام فراخوانی بر اساس آرگومان‌ها نسخهٔ مناسب را انتخاب می‌کند.',
        points: [
            'تعریف: چند متد با نام یکسان اما امضای متفاوت (Signatures) در یک کلاس؛ امضا شامل نام و نوع و تعداد پارامترها است نه نوع برگشتی.',
            'تفاوت در تعداد: Add(int a, int b) و Add(int a, int b, int c) دو overload مجاز هستند.',
            'تفاوت در نوع: Print(int value) و Print(string value) یا Print(double value) می‌توانند هم‌زمان وجود داشته باشند.',
            'تفاوت در ترتیب: Area(double width, double height) و Area(int radius) با نوع پارامترهای متفاوت مجاز است.',
            'نوع برگشتی کافی نیست: دو متد با پارامترهای یکسان و نوع برگشتی متفاوت قابل تعریف نیستند و خطای کامپایل می‌دهند.',
            'انتخاب در زمان کامپایل: کامپایلر بهترین تطابق را بر اساس نوع آرگومان‌ها انتخاب می‌کند؛ در حالت‌های مبهم مثل null یا تبدیل‌های ضمنی ممکن است خطای ابهام رخ دهد.',
            'کاربرد واقعی: سازنده‌های کلاس، متدهای Console.WriteLine و Math.Max با نسخه‌های مختلف برای انواع داده overload هستند.',
            'چالش کد: متد Print را برای int، double و string پیاده‌سازی کنید و برای هر سه فراخوانی کنید.'
        ],
        table: {
            headers: ['Overload معتبر؟', 'نمونه', 'دلیل'],
            rows: [
                ['بله', 'Add(int, int) و Add(int, int, int)', 'تعداد پارامتر متفاوت'],
                ['بله', 'Print(int) و Print(string)', 'نوع پارامتر متفاوت'],
                ['بله', 'Area(double, double) و Area(double)', 'تعداد متفاوت'],
                ['خیر', 'Add(int, int) و Add(int, int) با خروجی متفاوت', 'نوع برگشتی امضا را تغییر نمی‌دهد'],
                ['خطرناک', 'پارامتر پیش‌فرض + overload', 'ممکن است فراخوانی مبهم شود']
            ]
        },
        code: {
            caption: 'Overload برای چاپ و محاسبهٔ مساحت',
            lang: 'csharp',
            source: `using System;

class Program
{
    static void Print(int value)
    {
        Console.WriteLine($"int: {value}");
    }

    static void Print(string value)
    {
        Console.WriteLine($"string: {value}");
    }

    static void Print(int a, int b)
    {
        Console.WriteLine($"two ints: {a}, {b}");
    }

    static double Area(double radius)
    {
        return Math.PI * radius * radius;
    }

    static double Area(double width, double height)
    {
        return width * height;
    }

    static void Main()
    {
        Print(42);
        Print("Hello");
        Print(3, 5);

        Console.WriteLine($"Circle: {Area(2):F2}");
        Console.WriteLine($"Rectangle: {Area(4, 5):F2}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `int: 42
string: Hello
two ints: 3, 5
Circle: 12.57
Rectangle: 20.00`
        },
        tip: 'Overload را زمانی به کار ببرید که همان عملیات معنایی با ورودی‌های متفاوت انجام می‌شود. اگر متدها معنی متفاوتی دارند، به‌جای overload نام‌های متفاوت و روشن‌تری انتخاب کنید.'
    },
    {
        id: 'csharp-scope',
        num: '23',
        title: 'C# Scope',
        group: 'C# Methods',
        summary: 'دامنه (Scope) مشخص می‌کند یک متغیر از کجا تا کجا قابل دسترسی است. متغیر محلی در بلوک تعریف خود، پارامتر در سراسر متد، فیلد کلاس در تمام نمونه‌ها و فیلد static در سراسر کلاس قابل استفاده است.',
        points: [
            'دامنهٔ بلوک: متغیری که داخل { } تعریف شود فقط تا پایان همان بلوک معتبر است و بیرون از آن خطای کامپایل می‌دهد.',
            'دامنهٔ متد: متغیر محلی از محل تعریف تا پایان متد در بلوک‌های داخلی‌تر هم قابل استفاده است.',
            'پارامترها: پارامتر متد فقط داخل همان متد معتبر است و با پایان فراخوانی از بین می‌رود.',
            'فیلد کلاس: متغیری که بیرون از متدها و داخل کلاس تعریف شود در همهٔ متدهای نمونه (Instance) قابل دسترسی است.',
            'فیلد static: با static تعریف می‌شود، به کلاس تعلق دارد و تا پایان اجرای برنامه زنده می‌ماند.',
            'سایه‌اندازی: متغیر محلی هم‌نام با فیلد کلاس می‌تواند آن را در محدودهٔ خود پنهان کند؛ نام‌گذاری متمایز از این مشکل جلوگیری می‌کند.',
            'عمر متغیر: متغیر محلی با ورود به بلوک ساخته و با خروج از آن آزاد می‌شود؛ فیلد نمونه تا زنده بودن شیء و فیلد static تا پایان برنامه باقی می‌ماند.',
            'چالش کد: متدی بنویسید که شمارندهٔ static را افزایش دهد و متغیر بلوکی را در for چاپ کند و ثابت کنید متغیر بلوکی بیرون از حلقه قابل دسترسی نیست.'
        ],
        table: {
            headers: ['نوع متغیر', 'محل تعریف', 'دامنه', 'عمر'],
            rows: [
                ['محلی', 'داخل متد یا بلوک', 'همان بلوک و بلوک‌های داخلی', 'تا پایان بلوک'],
                ['پارامتر', 'فهرست پارامترهای متد', 'همان متد', 'تا پایان فراخوانی'],
                ['فیلد نمونه', 'داخل کلاس بیرون متد', 'همهٔ متدهای نمونه', 'تا زنده بودن شیء'],
                ['فیلد static', 'داخل کلاس با static', 'کل کلاس', 'تا پایان برنامه'],
                ['حلقه', 'for (int i = 0; ...)', 'همان حلقه', 'تا پایان حلقه']
            ]
        },
        code: {
            caption: 'دامنهٔ بلوکی، محلی و فیلد static',
            lang: 'csharp',
            source: `using System;

class Program
{
    static int counter = 0;

    static void ShowScope(int value)
    {
        int local = value * 2;

        if (local > 5)
        {
            int inner = local + 1;
            Console.WriteLine($"Inner: {inner}");
        }

        // Console.WriteLine(inner); // خطای کامپایل: خارج از دامنه
        Console.WriteLine($"Local: {local}");
    }

    static void Increment()
    {
        counter++;
    }

    static void Main()
    {
        ShowScope(3);

        Increment();
        Increment();
        Console.WriteLine($"Counter: {counter}");

        for (int i = 0; i < 2; i++)
        {
            int blockValue = i + 10;
            Console.WriteLine($"Block: {blockValue}");
        }

        // Console.WriteLine(blockValue); // خطای کامپایل: خارج از دامنه
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Inner: 7
Local: 6
Counter: 2
Block: 10
Block: 11`
        },
        tip: 'متغیرها را در کوچک‌ترین دامنهٔ ممکن تعریف کنید و از فیلدهای static قابل‌تغییر جز در موارد لازم پرهیز کنید؛ وضعیت مشترک سراسری باعث وابستگی پنهان بین متدها و سخت‌تر شدن تست می‌شود.'
    },
    {
        id: 'csharp-recursion',
        num: '24',
        title: 'C# Recursion',
        group: 'C# Methods',
        summary: 'بازگشت (Recursion) زمانی رخ می‌دهد که متدی خودش را فراخوانی کند. هر تابع بازگشتی باید حالت پایه (Base Case) برای توقف و حالت بازگشتی (Recursive Case) برای نزدیک‌شدن به حالت پایه داشته باشد وگرنه پشته سرریز می‌شود.',
        points: [
            'حالت پایه: شرطی که بدون فراخوانی مجدد مقدار نهایی را برمی‌گرداند؛ مثل if (n <= 1) return 1; در فاکتوریل.',
            'حالت بازگشتی: مسئلهٔ بزرگ‌تر را به نسخهٔ کوچک‌تر تبدیل و متد را دوباره صدا می‌زند: return n * Factorial(n - 1);.',
            'پشتهٔ فراخوانی: هر فراخوانی بازگشتی یک قاب روی Call Stack می‌سازد؛ بازگشت بسیار عمیق یا بی‌پایان باعث StackOverflowException می‌شود.',
            'کارایی: بازگشت ساده برای مسائل درختی و تقسیم‌وغلبه عالی است اما نسخهٔ بازگشتی فیبوناچی بدون حافظه O(2^n) است و باید با تکرار یا Memoization بهبود یابد.',
            'نوع برگشتی: برای فاکتوریل و فیبوناچی بزرگ از long یا BigInteger استفاده کنید و سرریز را در نظر بگیرید.',
            'مقایسه با حلقه: هر بازگشت را می‌توان به حلقه تبدیل کرد و برعکس اما یکی از آن‌ها برای مسئله طبیعی‌تر و خواناتر است.',
            'پایان کار: در پایان متد فقط یک return وجود دارد تا مسیرهای بازگشتی قابل بررسی باشند.',
            'چالش کد: متدی بازگشتی بنویسید که مجموع ارقام یک عدد را حساب کند و متدی برای توان با پایه و نما.'
        ],
        table: {
            headers: ['مسئله', 'حالت پایه', 'گام بازگشتی'],
            rows: [
                ['فاکتوریل', 'n <= 1 → 1', 'n * Factorial(n - 1)'],
                ['فیبوناچی', 'n <= 1 → n', 'Fib(n - 1) + Fib(n - 2)'],
                ['جمع ارقام', 'n < 10 → n', 'n % 10 + SumDigits(n / 10)'],
                ['توان', 'exponent == 0 → 1', 'base * Power(base, exponent - 1)'],
                ['جستجو در درخت', 'node == null', 'جستجو در فرزندان']
            ]
        },
        code: {
            caption: 'فاکتوریل بازگشتی، فیبوناچی تکرارشونده و جمع ارقام بازگشتی',
            lang: 'csharp',
            source: `using System;

class Program
{
    static long Factorial(int n)
    {
        if (n < 0) throw new ArgumentOutOfRangeException(nameof(n));
        if (n <= 1) return 1;
        return n * Factorial(n - 1);
    }

    static long Fibonacci(int n)
    {
        if (n <= 1) return n;

        long a = 0, b = 1;
        for (int i = 2; i <= n; i++)
        {
            long next = a + b;
            a = b;
            b = next;
        }
        return b;
    }

    static int SumDigits(int n)
    {
        if (n < 10) return n;
        return n % 10 + SumDigits(n / 10);
    }

    static void Main()
    {
        Console.WriteLine($"Factorial(5): {Factorial(5)}");
        Console.WriteLine($"Fibonacci(10): {Fibonacci(10)}");
        Console.WriteLine($"SumDigits(4729): {SumDigits(4729)}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Factorial(5): 120
Fibonacci(10): 55
SumDigits(4729): 22`
        },
        tip: 'هر تابع بازگشتی را با ورودی‌های مرزی مثل صفر، منفی و بزرگ‌ترین مقدار ممکن تست کنید. C# بهینه‌سازی Tail Call ندارد؛ برای ورودی‌های بزرگ نسخهٔ حلقه‌ای یا Memoization را ترجیح دهید.'
    }
);
