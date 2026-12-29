COURSE_LESSONS.push(
    {
        id: 'csharp-errors',
        num: '39',
        title: 'C# Errors',
        group: 'C# Errors and Debugging',
        summary: 'خطاها در برنامه‌های C# به سه دستهٔ اصلی تقسیم می‌شوند: خطای زمان کامپایل (نحوی و نوعی)، خطای زمان اجرا (استثناها) و خطای منطقی که برنامه اجرا می‌شود اما نتیجهٔ اشتباه می‌دهد. تشخیص نوع خطا اولین گام درست برای رفع آن است.',
        points: [
            'خطای زمان کامپایل: کامپایلر قبل از ساخت برنامه آن را می‌گیرد؛ مثل فراموش‌کردن نقطه‌ویرگول، غلط املایی نام متغیر، نوع نامناسب یا امضای اشتباه متد.',
            'خطای زمان اجرا: برنامه کامپایل شده اما هنگام اجرا با وضعیت پیش‌بینی‌نشده مواجه می‌شود و استثنا پرتاب می‌کند؛ مثل تقسیم بر صفر، دسترسی به ایندکس نامعتبر یا null.',
            'خطای منطقی: کد اجرا می‌شود و استثنا هم نمی‌دهد اما خروجی اشتباه است؛ مثل فرمول نادرست میانگین یا شرط مرزی اشتباه در حلقه.',
            'خواندن پیام کامپایلر: شمارهٔ خط و ستون و کد خطا (مثل CS1002) کمک می‌کند محل مشکل را سریع پیدا کنید؛ همیشه از اولین خطای گزارش‌شده شروع کنید.',
            'هشدارها: هشدار کامپایل معمولاً نشانهٔ مشکل واقعی است؛ مثل متغیر استفاده‌نشده، تبدیل ضمنی مشکل‌دار یا کد غیرقابل‌دسترس.',
            'پیشگیری: ورودی‌ها را اعتبارسنجی کنید، قبل از استفاده از شیء null بودن را بررسی کنید و مرزهای آرایه را در نظر بگیرید.',
            'ابزار کشف خطای منطقی: تست با ورودی‌های نمونه و مرزی، چاپ مقادیر میانی و اجرای گام‌به‌گام با Debugger.'
        ],
        table: {
            headers: ['نوع خطا', 'زمان بروز', 'نمونه', 'راه‌حل'],
            rows: [
                ['نحوی', 'کامپایل', 'فراموشی ; یا }', 'رفع طبق پیام کامپایلر'],
                ['نوعی', 'کامپایل', 'انتساب string به int', 'تبدیل یا انتخاب نوع درست'],
                ['زمان اجرا', 'اجرا', 'DivideByZeroException', 'بررسی شرط و try/catch'],
                ['null', 'اجرا', 'NullReferenceException', 'بررسی null یا استفاده از ?.'],
                ['محدوده', 'اجرا', 'IndexOutOfRangeException', 'کنترل اندیس و Length'],
                ['منطقی', 'اجرا (خروجی)', 'فرمول یا شرط اشتباه', 'تست، Debugger و بازبینی الگوریتم']
            ]
        },
        code: {
            caption: 'خطای زمان اجرا و خطای منطقی اصلاح‌شده',
            lang: 'csharp',
            source: `using System;

class Program
{
    static int SafeDivide(int a, int b)
    {
        if (b == 0)
        {
            throw new DivideByZeroException("Cannot divide by zero");
        }
        return a / b;
    }

    static int Average(int[] values)
    {
        if (values.Length == 0) return 0;

        int sum = 0;
        foreach (int value in values)
        {
            sum += value;
        }
        return sum / values.Length;
    }

    static void Main()
    {
        Console.WriteLine($"Average: {Average(new[] { 10, 20, 30 })}");

        try
        {
            int result = SafeDivide(10, 0);
            Console.WriteLine(result);
        }
        catch (DivideByZeroException ex)
        {
            Console.WriteLine($"Runtime error caught: {ex.Message}");
        }
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Average: 20
Runtime error caught: Cannot divide by zero`
        },
        tip: 'پیام کامپایلر را کامل بخوانید و فقط اولین خطا را رفع کنید؛ گاهی یک نقطه‌ویرگول جاافتاده ده‌ها خطای بعدی می‌سازد. برای خطاهای منطقی، قبل از تغییر کد یک ورودی کوچک را روی کاغذ یا با Debugger دنبال کنید.'
    },
    {
        id: 'csharp-debugging',
        num: '40',
        title: 'C# Debugging',
        group: 'C# Errors and Debugging',
        summary: 'اشکال‌زدایی (Debugging) فرایند پیدا کردن و رفع مشکل در برنامه است. در C# با Debugger ویرایشگر (Breakpoint، Step، Watch) و ابزارهایی مثل Debug.Assert و لاگ‌گیری می‌توان اجرای برنامه را گام‌به‌گام بررسی کرد.',
        points: [
            'Breakpoint: با کلیک روی حاشیهٔ خط یا کلید F9 اجرای برنامه را در آن خط متوقف می‌کنید تا وضعیت متغیرها را ببینید.',
            'Breakpoint شرطی: می‌توانید شرطی مثل i == 50 تعیین کنید تا برنامه فقط وقتی شرط برقرار شد متوقف شود.',
            'گام‌به‌گام: Step Over (F10) خط بعدی را اجرا می‌کند، Step Into (F11) وارد متد می‌شود و Step Out (Shift+F11) از متد خارج می‌شود.',
            'پنجره‌ها: Locals و Autos متغیرهای محلی و جاری را نشان می‌دهند، Watch مقدار عبارت‌های دلخواه را و Call Stack مسیر فراخوانی متدها را.',
            'Debug.Assert: در حالت Debug بررسی شرط را انجام می‌دهد و اگر false باشد پیام می‌دهد؛ در Release به‌طور پیش‌فرض حذف می‌شود.',
            'لاگ‌گیری: Console.WriteLine یا Debug.WriteLine و ILogger برای ثبت وضعیت میانی در محیط‌های واقعی استفاده می‌شوند.',
            'روش‌های عمومی: کوچک‌کردن ورودی مشکل، بررسی مرزها، مقایسهٔ خروجی با انتظار و بررسی تغییرات اخیر کد.',
            'تفاوت Debug و Release: در حالت Debug اطلاعات نمادین و بررسی‌های اضافه فعال است؛ خطاهایی که فقط در Release دیده می‌شوند معمولاً به بهینه‌سازی یا زمان‌بندی ربط دارند.'
        ],
        table: {
            headers: ['ابزار / عمل', 'میانبر رایج', 'کاربرد'],
            rows: [
                ['Breakpoint', 'F9', 'توقف در یک خط'],
                ['Continue', 'F5', 'ادامه تا Breakpoint بعدی'],
                ['Step Over', 'F10', 'اجرای خط بدون ورود به متد'],
                ['Step Into', 'F11', 'ورود به متد فراخوانی‌شده'],
                ['Step Out', 'Shift+F11', 'خروج از متد جاری'],
                ['Watch', 'پنجرهٔ Watch', 'پایش مقدار عبارت'],
                ['Call Stack', 'پنجرهٔ Call Stack', 'دیدن مسیر فراخوانی'],
                ['Debug.Assert', 'System.Diagnostics', 'بررسی شرط در حالت Debug']
            ]
        },
        code: {
            caption: 'پیدا کردن بیشترین مقدار با Debug.Assert',
            lang: 'csharp',
            source: `using System;
using System.Diagnostics;

class Program
{
    static int FindMax(int[] numbers)
    {
        Debug.Assert(numbers.Length > 0, "numbers must not be empty");

        int max = numbers[0];
        for (int i = 1; i < numbers.Length; i++)
        {
            if (numbers[i] > max)
            {
                max = numbers[i];
            }
        }
        return max;
    }

    static void Main()
    {
        int[] negatives = { -5, -2, -9, -1 };
        Console.WriteLine($"Max: {FindMax(negatives)}");

        int[] positives = { 4, 9, 2 };
        Console.WriteLine($"Max: {FindMax(positives)}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Max: -1
Max: 9`
        },
        tip: 'وقتی خروجی اشتباه است، حدس نزنید؛ یک Breakpoint در محل محاسبه بگذارید و مقادیر واقعی را ببینید. برای باگ‌های تکرارشونده، یک تست کوچک بنویسید تا مشکل دوباره قابل بازتولید باشد.'
    },
    {
        id: 'csharp-exceptions',
        num: '41',
        title: 'C# Exceptions',
        group: 'C# Errors and Debugging',
        summary: 'استثنا (Exception) شیئی است که وقوع خطای غیرمنتظره در زمان اجرا را نشان می‌دهد. با try/catch/finally می‌توان استثناها را مدیریت کرد، با throw خطای معنادار ایجاد کرد و با تعریف کلاس استثنای سفارشی نوع خطا را دقیق‌تر مشخص نمود.',
        points: [
            'ساختار try/catch: کد پرخطر در try قرار می‌گیرد؛ در صورت وقوع استثنا اجرای try متوقف و catch مناسب اجرا می‌شود.',
            'finally: همیشه اجرا می‌شود، چه استثنا رخ دهد چه ندهد؛ برای آزادسازی منابع و پاک‌سازی مناسب است. دستور using جایگزین تمیزتری برای منابع IDisposable است.',
            'گرفتن استثنا: همیشه نوع خاص‌ترین استثنا را بگیرید؛ catch (Exception) عمومی معمولاً فقط در بالاترین لایهٔ برنامه و برای گزارش خطا استفاده می‌شود.',
            'پرتاب دوباره: throw; بدون شیء، استثنای جاری را با حفظ Stack Trace دوباره پرتاب می‌کند؛ throw ex این اطلاعات را از بین می‌برد.',
            'throw: با throw new ArgumentException("پیام") یا throw new ArgumentNullException(nameof(param)) خطای معنادار در ورودی نامعتبر ایجاد کنید.',
            'استثنای سفارشی: با کلاس‌هایی که از Exception ارث می‌برند می‌توان نوع خطای دامنه‌ای مثل InsufficientFundsException را تعریف کرد.',
            'فیلترها و checked: catch (...) when (شرط) فقط در صورت برقراری شرط استثنا را می‌گیرد؛ checked سرریز عملیات صحیح را به OverFlowException تبدیل می‌کند.',
            'قواعد ایمنی: هرگز استثنا را بی‌صدا نخورید و پیام استثنا را به کاربر نهایی بدون کنترل نمایش ندهید؛ اطلاعات حساس ممکن است افشا شود.'
        ],
        table: {
            headers: ['استثنا', 'معمولاً چه زمانی', 'راه‌حل رایج'],
            rows: [
                ['DivideByZeroException', 'تقسیم صحیح بر صفر', 'بررسی مخرج قبل از تقسیم'],
                ['NullReferenceException', 'استفاده از شیء null', 'بررسی null و Nullable'],
                ['IndexOutOfRangeException', 'اندیس خارج از آرایه', 'بررسی Length و مرزها'],
                ['FormatException', 'تبدیل رشتهٔ نامعتبر به عدد', 'TryParse'],
                ['ArgumentNullException', 'پارامتر null غیرمجاز', 'بررسی ورودی متد'],
                ['ArgumentOutOfRangeException', 'پارامتر خارج از بازه', 'اعتبارسنجی بازه'],
                ['InvalidOperationException', 'وضعیت نامناسب شیء', 'بررسی پیش‌شرط متد'],
                ['IOException / FileNotFoundException', 'خطای فایل و ورودی/خروجی', 'try/catch و بررسی وجود فایل']
            ]
        },
        code: {
            caption: 'استثنای سفارشی، try/catch/finally و اعتبارسنجی متن argument',
            lang: 'csharp',
            source: `using System;

class InsufficientFundsException : Exception
{
    public decimal Amount { get; }

    public InsufficientFundsException(string message, decimal amount) : base(message)
    {
        Amount = amount;
    }
}

class Wallet
{
    public decimal Balance { get; private set; }

    public Wallet(decimal balance)
    {
        Balance = balance;
    }

    public void Withdraw(decimal amount)
    {
        if (amount <= 0)
        {
            throw new ArgumentOutOfRangeException(nameof(amount), "Amount must be positive.");
        }

        if (amount > Balance)
        {
            throw new InsufficientFundsException("Not enough funds.", amount - Balance);
        }

        Balance -= amount;
    }
}

class Program
{
    static void Main()
    {
        Wallet wallet = new Wallet(100m);

        try
        {
            wallet.Withdraw(150m);
        }
        catch (InsufficientFundsException ex)
        {
            Console.WriteLine($"Caught {ex.GetType().Name}: {ex.Message} Short by {ex.Amount:F2}");
        }
        finally
        {
            Console.WriteLine($"Final balance: {wallet.Balance:F2}");
        }

        try
        {
            wallet.Withdraw(-5m);
        }
        catch (ArgumentOutOfRangeException ex)
        {
            Console.WriteLine($"Argument error: {ex.ParamName}");
        }
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Caught InsufficientFundsException: Not enough funds. Short by 50.00
Final balance: 100.00
Argument error: amount`
        },
        tip: 'استثنا برای شرایط غیرعادی است نه کنترل جریان عادی؛ برای ورودی نامعتبر کاربر TryParse و بررسی شرط را ترجیح دهید. هر catch باید یا خطا را درست حل کند، یا با throw دوباره پرتاب کند، یا در مرز برنامه گزارش دهد.'
    }
);
