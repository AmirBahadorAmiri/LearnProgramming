COURSE_LESSONS.push(
    {
        id: 'csharp-problem-solving',
        num: '42',
        title: 'C# Problem Solving',
        group: 'C# Problem Solving',
        summary: 'حل مسئله در برنامه‌نویسی یعنی تبدیل یک صورت مسئله به مجموعه‌ای از گام‌های دقیق و قابل اجرا. قبل از نوشتن کد باید ورودی‌ها، خروجی مورد انتظار، محدودیت‌ها و حالت‌های مرزی را روشن کنیم و سپس راه‌حل را بسازیم، آزمایش کنیم و در صورت نیاز بهینه کنیم.',
        points: [
            'درک مسئله: مشخص کنید ورودی چیست، خروجی چه باید باشد، چه محدودیت‌هایی دارد و چه فرض‌هایی باید بپذیریم.',
            'مثال‌سازی: چند مثال کوچک دستی بسازید و مراحل حل را روی کاغذ دنبال کنید تا الگو پیدا شود.',
            'حالت‌های مرزی: آرایهٔ خالی، عدد صفر، مقدار منفی، تکراری‌ها، بزرگ‌ترین مقدار نوع و ورودی نامعتبر را در نظر بگیرید.',
            'طرح راه‌حل: شبه‌کد یا مراحل ساده بنویسید، ساختار دادهٔ مناسب انتخاب کنید و بعد به C# ترجمه کنید.',
            'تجزیه به توابع: مسئله را به زیرمسئله‌های کوچک مثل خواندن، محاسبه و نمایش تقسیم کنید.',
            'بهینه‌سازی: ابتدا راه‌حل درست و ساده بسازید، سپس با تحلیل Big O گلوگاه را پیدا و بهبود دهید.',
            'آزمایش: راه‌حل را با ورودی‌های معمولی، مرزی و نامعتبر اجرا کنید و خروجی را با انتظار مقایسه کنید.',
            'مثال: یافتن بزرگ‌ترین و دومین مقدار متمایز یک آرایه در یک پاس بدون مرتب‌سازی.'
        ],
        table: {
            headers: ['مرحله', 'پرسش کلیدی', 'خروجی'],
            rows: [
                ['فهم مسئله', 'ورودی و خروجی دقیق چیست؟', 'بیان روشن مسئله'],
                ['مثال', 'با یک ورودی نمونه چه نتیجه‌ای می‌گیرم؟', 'چند مثال دستی'],
                ['مرزها', 'حالت‌های خالی، تک‌عضوی و تکراری؟', 'فهرست حالت‌ها'],
                ['طرح', 'از چه ساختار داده و الگوریتمی استفاده کنم؟', 'شبه‌کد یا گام‌ها'],
                ['پیاده‌سازی', 'توابع کوچک چه مسئولیتی دارند؟', 'کد C# خوانا'],
                ['آزمایش', 'آیا همهٔ حالت‌ها درست کار می‌کنند؟', 'نتایج تست']
            ]
        },
        code: {
            caption: 'یافتن بزرگ‌ترین و دومین مقدار متمایز در یک پاس',
            lang: 'csharp',
            source: `using System;

class Program
{
    static (int? First, int? Second) TwoLargest(int[] values)
    {
        int? first = null;
        int? second = null;

        foreach (int value in values)
        {
            if (first == null || value > first.Value)
            {
                if (first != null && value != first.Value)
                {
                    second = first;
                }
                first = value;
            }
            else if (value != first.Value && (second == null || value > second.Value))
            {
                second = value;
            }
        }

        return (first, second);
    }

    static void Main()
    {
        var result = TwoLargest(new[] { 4, 9, 1, 9, 7 });
        Console.WriteLine($"First: {result.First}, Second: {result.Second}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `First: 9, Second: 7`
        },
        tip: 'به جای شروع از کد، ابتدا با مثال و شبه‌کد مسئله را کوچک کنید. اگر راه‌حل اول درست است اما کند به نظر می‌رسد، ابتدا پیچیدگی زمانی و مکانی را تحلیل کنید و بعد به سراغ ساختار دادهٔ بهتر بروید.'
    },
    {
        id: 'csharp-build-the-logic',
        num: '43',
        title: 'C# Build the Logic',
        group: 'C# Problem Solving',
        summary: 'ساختن منطق درست یعنی تبدیل شرایط به کد شفاف و قابل بررسی. استفاده از توابع کوچک، شرط‌های زودهنگام (Guard Clause)، نام‌گذاری روشن و دنبال‌کردن دستی مقادیر باعث کاهش باگ‌های منطقی می‌شود.',
        points: [
            'تجزیه (Decomposition): هر تابع را مسئول یک کار مشخص کنید؛ تابعی که هم ورودی می‌خواند، هم محاسبه می‌کند و هم چاپ می‌کند معمولاً بیش از حد بزرگ است.',
            'Guard Clause: شرط‌های نامعتبر را در ابتدای تابع با return یا throw رد کنید تا بدنهٔ اصلی بدون تو رفتگی زیاد و خوانا بماند.',
            'شرط‌های ترکیبی: با De Morgan و پرانتز، شرط‌های پیچیده را ساده کنید؛ مثلاً !(a && b) معادل !a || !b است.',
            'حلقه‌ها و مرزها: مقدار اولیه و شرط پایان حلقه را با یک مثال کوچک بررسی کنید و حالت‌های خالی را جدا کنید.',
            'الگوهای رایج: شمارش، جمع‌زدن، جستجو، نگه‌داشتن بیشینه/کمینه و دو اشاره‌گر از پرتکرارترین ساختارهای منطقی‌اند.',
            'اجرای دستی (Dry Run): مقادیر متغیرها را برای یک ورودی کوچک مرحله‌به‌مرحله روی کاغذ بنویسید تا جایی که منطق از مسیر درست خارج می‌شود پیدا شود.',
            'پرهیز از اعداد جادویی: مقادیر ثابت مثل حداقل طول رمز را در متغیر یا const نام‌دار قرار دهید.',
            'مثال: اعتبارسنجی رمز عبور با شرط‌های زودهنگام و توابع کمکی جداگانه برای بررسی رقم و حروف بزرگ.'
        ],
        table: {
            headers: ['الگو', 'منطق پایه', 'نکتهٔ مرزی'],
            rows: [
                ['شمارش', 'if (شرط) count++;', 'ورودی خالی'],
                ['جمع', 'sum += value;', 'سرریز و نوع مناسب'],
                ['جستجو', 'return اندیس هنگام یافتن', 'یافت‌نشدن'],
                ['بیشینه/کمینه', 'مقایسه با مقدار فعلی', 'آرایهٔ خالی'],
                ['دو اشاره‌گر', 'left و right به سمت هم', 'شرط left < right'],
                ['اعتبارسنجی', 'Guard Clause و return زودهنگام', 'null و رشتهٔ خالی']
            ]
        },
        code: {
            caption: 'اعتبارسنجی رمز عبور با Guard Clause و منطق مرحله‌ای',
            lang: 'csharp',
            source: `using System;

class Program
{
    static bool HasDigit(string text)
    {
        foreach (char c in text)
        {
            if (char.IsDigit(c)) return true;
        }
        return false;
    }

    static bool HasUpper(string text)
    {
        foreach (char c in text)
        {
            if (char.IsUpper(c)) return true;
        }
        return false;
    }

    static string CheckPassword(string password)
    {
        if (string.IsNullOrWhiteSpace(password))
        {
            return "Password is required";
        }

        if (password.Length < 8)
        {
            return "Too short";
        }

        if (!HasDigit(password))
        {
            return "Add a digit";
        }

        if (!HasUpper(password))
        {
            return "Add an uppercase letter";
        }

        return "Strong";
    }

    static void Main()
    {
        string[] tests = { "", "abc", "abcdefgh", "abcdefg1", "Abcdefg1" };

        foreach (string test in tests)
        {
            Console.WriteLine($"'{test}' => {CheckPassword(test)}");
        }
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `'' => Password is required
'abc' => Too short
'abcdefgh' => Add a digit
'abcdefg1' => Add an uppercase letter
'Abcdefg1' => Strong`
        },
        tip: 'اگر توضیح یک شرط با یک جملهٔ فارسی ساده ممکن است، نام متغیر یا تابع خوب می‌تواند همان توضیح را جایگزین کامنت کند. قبل از پیچیده‌کردن شرط، بررسی کنید آیا می‌توانید ترتیب آن را ساده‌تر یا زودهنگام‌تر کنید.'
    },
    {
        id: 'csharp-test-cases',
        num: '44',
        title: 'C# Test Cases',
        group: 'C# Problem Solving',
        summary: 'تست‌کیس مجموعه‌ای از ورودی، شرایط اجرا و خروجی مورد انتظار است که درستی کد را بررسی می‌کند. تست‌های خوب حالت‌های عادی، مرزی، خطا و تکرارشونده را پوشش می‌دهند و می‌توانند به‌صورت خودکار در چارچوب‌هایی مثل xUnit یا NUnit اجرا شوند.',
        points: [
            'اجزای تست: ورودی مشخص، خروجی مورد انتظار و مقایسهٔ خروجی واقعی با انتظار؛ تست نام‌دار باید دقیقاً یک رفتار را بسنجد.',
            'حالت‌های عادی: ورودی‌هایی که کاربر معمولاً وارد می‌کند و مسیر اصلی کد را می‌پیمایند.',
            'حالت‌های مرزی: صفر، یک، آرایهٔ خالی، تک‌عضوی، بزرگ‌ترین مقدار مجاز و عدد منفی؛ اکثر باگ‌ها در مرزها ظاهر می‌شوند.',
            'حالت‌های خطا: ورودی null، قالب اشتباه، تقسیم بر صفر و عدد خارج از بازه؛ خروجی باید یا خطای کنترل‌شده باشد یا پیام مناسب.',
            'تست‌های خودکار: در پروژه‌های واقعی از xUnit، NUnit یا MSTest استفاده می‌شود و تست‌ها همراه کد در مخزن نگه‌داری می‌شوند.',
            'تست‌های رگرسیون: هر باگ رفع‌شده باید یک تست جدید بگیرد تا همان مشکل دوباره برنگردد.',
            'Assertions: در کد بدون چارچوب تست هم می‌توان با متد کمکی Check و مقایسهٔ مقدار واقعی و مورد انتظار تست کرد؛ Debug.Assert فقط در حالت Debug فعال است.',
            'پوشش تست: درصد پوشش بالا تضمین‌کنندهٔ درستی نیست؛ کیفیت ورودی‌ها و انتظارها مهم‌تر از تعداد تست‌هاست.'
        ],
        table: {
            headers: ['دسته', 'نمونه ورودی', 'انتظار'],
            rows: [
                ['عادی', 'Multiply(3, 4)', '12'],
                ['صفر', 'Multiply(5, 0)', '0'],
                ['منفی', 'Multiply(-3, 4)', '-12'],
                ['مرزی', 'Multiply(1, int.MaxValue)', 'int.MaxValue'],
                ['سرریز', 'Multiply(int.MaxValue, 2)', 'OverflowException'],
                ['خطا', 'ورودی null یا قالب اشتباه', 'پیام یا استثنای مناسب']
            ]
        },
        code: {
            caption: 'اجرای تست‌های دستی با متد کمکی Check و checked',
            lang: 'csharp',
            source: `using System;

class Program
{
    static int Multiply(int a, int b)
    {
        return checked(a * b);
    }

    static void Check(string name, bool condition)
    {
        Console.WriteLine($"{(condition ? "PASS" : "FAIL")}: {name}");
    }

    static void Main()
    {
        Check("positive", Multiply(3, 4) == 12);
        Check("zero", Multiply(5, 0) == 0);
        Check("negative", Multiply(-3, 4) == -12);
        Check("boundary", Multiply(1, int.MaxValue) == int.MaxValue);

        bool overflowCaught = false;
        try
        {
            Multiply(int.MaxValue, 2);
        }
        catch (OverflowException)
        {
            overflowCaught = true;
        }
        Check("overflow throws", overflowCaught);
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `PASS: positive
PASS: zero
PASS: negative
PASS: boundary
PASS: overflow throws`
        },
        tip: 'هر تست را با نام رفتاری روشن بنویسید و بعد از اصلاح هر باگ، تست آن را اضافه کنید. در پروژه‌های واقعی برای هر تابع کوچک چند تست مرزی بنویسید و اجرای تست‌ها را به‌صورت خودکار در CI قرار دهید.'
    }
);
