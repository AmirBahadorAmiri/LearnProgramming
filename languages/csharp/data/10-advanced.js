COURSE_LESSONS.push(
    {
        id: 'csharp-files',
        num: '51',
        title: 'C# Files',
        group: 'C# Advanced',
        summary: 'C# از طریق فضای نام System.IO امکان خواندن و نوشتن فایل‌ها، مدیریت مسیرها و کار با پوشه‌ها را فراهم می‌کند. کلاس‌های File و Directory برای عملیات ساده و StreamReader و StreamWriter برای پردازش جریان داده‌های بزرگ‌تر استفاده می‌شوند.',
        points: [
            'کلاس File: متدهای WriteAllText، ReadAllText، AppendAllText، ReadAllLines، WriteAllLines، Exists، Copy، Move و Delete را برای عملیات سریع فراهم می‌کند.',
            'مسیرها: با Path.Combine قطعات مسیر را مستقل از سیستم‌عامل ترکیب کنید و از Path.GetTempPath، Path.GetFileName و Path.GetExtension استفاده کنید.',
            'StreamReader و StreamWriter: برای خواندن و نوشتن خط‌به‌خط فایل‌های بزرگ مناسب‌اند و باید در using قرار گیرند تا منابع آزاد شوند.',
            'مدیریت خطا: عملیات فایل ممکن است FileNotFoundException، UnauthorizedAccessException یا IOException بدهد؛ ورودی و مسیر را اعتبارسنجی کنید و استثنا را در محل مناسب مدیریت کنید.',
            'دسترسی همزمان: فایل را می‌توان با FileShare یا FileStream و گزینه‌های دمدسترسی باز کرد؛ در برنامه‌های چندنخی همزمانی نوشتن را کنترل کنید.',
            'پوشه‌ها: Directory.CreateDirectory، Exists، Delete و GetFiles برای کار با دایرکتوری‌ها استفاده می‌شوند.',
            'امنیت: مسیر ورودی کاربر را با Path.GetFullPath و بررسی محدود به پوشهٔ مجاز اعتبارسنجی کنید تا Path Traversal رخ ندهد و اطلاعات حساس را بدون رمزنگاری در فایل ساده ذخیره نکنید.',
            'نمونه: نوشتن چند خط، افزودن خط با StreamWriter، خواندن دوباره و حذف فایل در finally.'
        ],
        table: {
            headers: ['عملیات', 'کلاس / متد', 'نکته'],
            rows: [
                ['نوشتن کل متن', 'File.WriteAllText(path, text)', 'فایل را بازنویسی می‌کند'],
                ['افزودن متن', 'File.AppendAllText(path, text)', 'به انتهای فایل اضافه می‌کند'],
                ['خواندن همهٔ خطوط', 'File.ReadAllLines(path)', 'آرایهٔ رشته‌ای برمی‌گرداند'],
                ['وجود فایل', 'File.Exists(path)', 'bool'],
                ['حذف فایل', 'File.Delete(path)', 'اگر نباشد خطا نمی‌دهد'],
                ['ترکیب مسیر', 'Path.Combine(folder, name)', 'سازگار با سیستم‌عامل'],
                ['خواندن جریانی', 'StreamReader', 'برای فایل‌های بزرگ'],
                ['نوشتن جریانی', 'StreamWriter', 'داخل using قرار گیرد']
            ]
        },
        code: {
            caption: 'نوشتن، افزودن، خواندن و پاک‌سازی فایل',
            lang: 'csharp',
            source: `using System;
using System.IO;

class Program
{
    static void Main()
    {
        string path = Path.Combine(Path.GetTempPath(), "csharp-course-sample.txt");

        try
        {
            File.WriteAllText(path, "Line 1\\nLine 2\\n");
            File.AppendAllText(path, "Line 3\\n");

            Console.WriteLine($"Exists: {File.Exists(path)}");

            string[] lines = File.ReadAllLines(path);
            Console.WriteLine($"Lines: {lines.Length}");
            foreach (string line in lines)
            {
                Console.WriteLine(line);
            }

            using (StreamWriter writer = new StreamWriter(path, append: true))
            {
                writer.WriteLine("Line 4");
            }

            string[] updated = File.ReadAllLines(path);
            Console.WriteLine($"Last: {updated[updated.Length - 1]}");
        }
        finally
        {
            if (File.Exists(path))
            {
                File.Delete(path);
            }
        }

        Console.WriteLine($"Exists after cleanup: {File.Exists(Path.Combine(Path.GetTempPath(), "csharp-course-sample.txt"))}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Exists: True
Lines: 3
Line 1
Line 2
Line 3
Last: Line 4
Exists after cleanup: False`
        },
        tip: 'برای فایل‌های بزرگ از ReadAllLines یا ReadAllText استفاده نکنید چون کل فایل را در حافظه می‌خوانند؛ StreamReader را خط‌به‌خط بخوانید. همیشه منابع فایل را در using یا finally ببندید و مسیر ساختگی کاربر را بدون اعتبارسنجی مستقیم استفاده نکنید.'
    },
    {
        id: 'csharp-date-time',
        num: '52',
        title: 'C# Date and Time',
        group: 'C# Advanced',
        summary: 'C# با ساختارهای DateTime، DateTimeOffset، TimeSpan و در .NET 6 به بعد DateOnly و TimeOnly کار با تاریخ و زمان را انجام می‌دهد. انتخاب نوع درست و مدیریت منطقهٔ زمانی و Culture برای جلوگیری از باگ‌های تاریخ حیاتی است.',
        points: [
            'DateTime: تاریخ و ساعت را نگه می‌دارد؛ DateTime.Now زمان محلی، DateTime.UtcNow زمان جهانی و DateTime.Today تاریخ بدون ساعت را می‌دهد.',
            'DateTimeOffset: زمان را همراه با اختلاف منطقهٔ زمانی (Offset) ذخیره می‌کند و برای سیستم‌های توزیع‌شده و ذخیرهٔ زمان دقیق‌تر از DateTime محلی مناسب‌تر است.',
            'DateOnly و TimeOnly: از .NET 6 برای تاریخ بدون ساعت و ساعت بدون تاریخ اضافه شدند و خوانایی و اعتبار نوع را بهتر می‌کنند.',
            'TimeSpan: بازهٔ زمانی را نگه می‌دارد؛ با تفاضل دو DateTime یا TimeOnly به دست می‌آید و TotalDays، TotalHours و غیره دارد.',
            'محاسبات: AddDays، AddMonths، AddYears، AddHours و Subtract تاریخ جدید می‌سازند؛ DateTime تغییرناپذیر است و متدها مقدار جدید برمی‌گردانند.',
            'قالب‌بندی: ToString("yyyy-MM-dd") با CultureInfo.InvariantCulture برای خروجی پایدار و ParseExact/TryParseExact برای خواندن قالب مشخص استفاده می‌شود.',
            'منطقهٔ زمانی: برای تبدیل از TimeZoneInfo استفاده کنید و از ذخیرهٔ زمان محلی بدون Offset در پایگاه داده پرهیز کنید.',
            'نمونه: محاسبهٔ مهلت ۱۰ روزه، اختلاف زمان و تجزیهٔ تاریخ با قالب مشخص.'
        ],
        table: {
            headers: ['نوع', 'کاربرد', 'نمونه'],
            rows: [
                ['DateTime', 'تاریخ و ساعت', 'new DateTime(2024, 3, 15, 14, 30, 0)'],
                ['DateTimeOffset', 'تاریخ و ساعت با Offset', 'DateTimeOffset.UtcNow'],
                ['DateOnly', 'فقط تاریخ (.NET 6+)', 'new DateOnly(2000, 5, 20)'],
                ['TimeOnly', 'فقط ساعت (.NET 6+)', 'new TimeOnly(9, 30)'],
                ['TimeSpan', 'بازهٔ زمانی', 'TimeSpan.FromDays(10)'],
                ['TimeZoneInfo', 'تبدیل منطقهٔ زمانی', 'FindSystemTimeZoneById'],
                ['CultureInfo', 'قالب و زبان', 'CultureInfo.InvariantCulture']
            ]
        },
        code: {
            caption: 'محاسبهٔ مهلت، TimeSpan، DateOnly و تجزیهٔ تاریخ',
            lang: 'csharp',
            source: `using System;
using System.Globalization;

class Program
{
    static void Main()
    {
        DateTime release = new DateTime(2024, 3, 15, 14, 30, 0);
        DateTime deadline = release.AddDays(10);
        TimeSpan span = deadline - release;

        Console.WriteLine($"Release: {release.ToString("yyyy-MM-dd HH:mm", CultureInfo.InvariantCulture)}");
        Console.WriteLine($"Deadline: {deadline.ToString("yyyy-MM-dd", CultureInfo.InvariantCulture)}");
        Console.WriteLine($"Days between: {span.TotalDays}");

        bool parsed = DateTime.TryParseExact(
            "2024-12-31",
            "yyyy-MM-dd",
            CultureInfo.InvariantCulture,
            DateTimeStyles.None,
            out DateTime date);

        Console.WriteLine($"Parsed: {parsed}, {date.ToString("yyyy-MM-dd", CultureInfo.InvariantCulture)}");

        DateOnly birthday = new DateOnly(2000, 5, 20);
        TimeOnly meeting = new TimeOnly(9, 30);
        Console.WriteLine($"DateOnly: {birthday.ToString("yyyy-MM-dd", CultureInfo.InvariantCulture)}, TimeOnly: {meeting.ToString("HH:mm", CultureInfo.InvariantCulture)}");
        Console.WriteLine($"Utc now kind: {DateTime.UtcNow.Kind}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Release: 2024-03-15 14:30
Deadline: 2024-03-25
Days between: 10
Parsed: True, 2024-12-31
DateOnly: 2000-05-20, TimeOnly: 09:30
Utc now kind: Utc`
        },
        tip: 'برای تبدیل و مقایسهٔ زمان در سرورها UTC را ذخیره کنید و فقط هنگام نمایش به زمان محلی تبدیل کنید. برای نمایش تاریخ به کاربر Culture تنظیم کنید یا از قالب صریح با InvariantCulture استفاده کنید تا خروجی همه‌جا یکسان باشد.'
    },
    {
        id: 'csharp-nullable-types',
        num: '53',
        title: 'C# Nullable Types',
        group: 'C# Advanced',
        summary: 'انواع مقدار (Value Type) مثل int به‌طور پیش‌فرض نمی‌توانند null باشند اما با Nullable<T> یا نحو int? می‌توانند null بپذیرند. از C# 8 «انواع مرجع قابل null» (Nullable Reference Types) هم با هشدارهای کامپایلر به جلوگیری از NullReferenceException کمک می‌کند.',
        points: [
            'انواع مقدار قابل null: int? معادل Nullable<int> است و می‌تواند عدد یا null نگه دارد؛ نوع‌های مرجع مثل string از ابتدا null می‌پذیرند اما Nullable Reference Type متمایزند.',
            'بررسی مقدار: HasValue مشخص می‌کند مقدار دارد یا نه و Value مقدار واقعی را می‌دهد؛ خواندن Value روی null باعث InvalidOperationException می‌شود.',
            'مقدار پیش‌فرض: GetValueOrDefault() یا GetValueOrDefault(پیش‌فرض) بدون استثنا مقدار می‌دهد.',
            'عملگرهای null: ?? مقدار جایگزین برای null برمی‌گرداند، ??= مقدار می‌دهد فقط اگر null باشد و ?. و ?[] دسترسی ایمن به عضو یا اندیس را ممکن می‌کنند.',
            'Nullable Reference Types: با #nullable enable یا تنظیم پروژه فعال می‌شود؛ string? یعنی ممکن است null باشد و string یعنی نباید null باشد؛ این ویژگی عمدتاً تحلیل زمان کامپایل است و در زمان اجرا تضمین جدیدی نمی‌سازد.',
            'عملگر !: null-forgiving فقط به کامپایلر می‌گوید مطمئنم null نیست و باید با احتیاط و بعد از اثبات استفاده شود.',
            'الگوها: if (age is int value) یا age.HasValue / age is not null برای بررسی مقدار قابل null الگوهای خوانایی هستند.',
            'نمونه: خواندن سن اختیاری، جایگزینی null با مقدار پیش‌فرض و دسترسی ایمن به طول نام مستعار.'
        ],
        table: {
            headers: ['نحو', 'معنی', 'نمونه'],
            rows: [
                ['int?', 'عدد صحیح یا null', 'int? age = null;'],
                ['HasValue', 'آیا مقدار دارد؟', 'age.HasValue'],
                ['Value', 'مقدار واقعی', 'age.Value'],
                ['GetValueOrDefault', 'مقدار یا پیش‌فرض', 'age.GetValueOrDefault(18)'],
                ['??', 'جایگزین null', 'age ?? 0'],
                ['??=', 'انتساب در صورت null', 'name ??= "Guest";'],
                ['?.', 'دسترسی ایمن به عضو', 'name?.Length'],
                ['string?', 'رشتهٔ ممکن است null باشد', 'string? nickname = null;']
            ]
        },
        code: {
            caption: 'Nullable مقدار، عملگرهای null و Nullable Reference Types',
            lang: 'csharp',
            source: `#nullable enable
using System;

class Program
{
    static void Main()
    {
        int? optionalAge = null;
        Console.WriteLine($"Has value: {optionalAge.HasValue}");
        Console.WriteLine($"Default: {optionalAge.GetValueOrDefault(18)}");
        Console.WriteLine($"Value: {optionalAge ?? -1}");

        optionalAge = 25;
        if (optionalAge.HasValue)
        {
            Console.WriteLine($"Age: {optionalAge.Value}");
        }

        string? nickname = null;
        Console.WriteLine($"Nickname length: {nickname?.Length ?? 0}");

        nickname ??= "Guest";
        Console.WriteLine($"Nickname: {nickname}");

        int? count = null;
        int total = (count ?? 0) + 5;
        Console.WriteLine($"Total: {total}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Has value: False
Default: 18
Value: -1
Age: 25
Nickname length: 0
Nickname: Guest
Total: 5`
        },
        tip: 'Nullable Reference Types هشدارها را در زمان کامپایل بهتر می‌کنند اما جلوی تمام خطاهای null را نمی‌گیرند؛ در مرزهای ورودی و خروجی متدها بررسی null را دستی نگه دارید. از ! فقط وقتی مطمئن هستید و دلیل آن روشن است استفاده کنید.'
    },
    {
        id: 'csharp-generics',
        num: '54',
        title: 'C# Generics',
        group: 'C# Advanced',
        summary: 'جنریک‌ها (Generics) امکان نوشتن کلاس‌ها، متدها و رابط‌های نوع‌پارامتری را فراهم می‌کنند تا کد یکسانی روی نوع‌های مختلف بدون تکرار و بدون تبدیل نوع کار کند. List<T>، Dictionary<TKey, TValue> و Task<T> از نمونه‌های جنریک در .NET هستند.',
        points: [
            'مزیت: ایمنی نوع در زمان کامپایل، حذف کد تکراری و جلوگیری از Boxing/Cast پرهزینه در مقایسه با object.',
            'کلاس جنریک: class Box<T> { public T Value { get; set; } }؛ T پارامتر نوع است و هنگام استفاده با Box<int> یا Box<string> مشخص می‌شود.',
            'متد جنریک: static void Swap<T>(ref T a, ref T b) و می‌توان نوع T را اغلب از آرگومان‌ها استنتاج کرد.',
            'محدودیت‌ها (Constraints): where T : IComparable<T> یا where T : class، struct، new()، پایهٔ مشخص و interface؛ محدودیت‌ها اجازه می‌دهند از اعضای T استفاده کنید.',
            'ترکیب محدودیت‌ها: در یک where می‌توان چند محدودیت آورد؛ new() باید آخرین محدودیت باشد و struct/class اول.',
            'مقدار پیش‌فرض: default(T) مقدار پیش‌فرض نوع را می‌دهد (صفر برای عددی، null برای مرجع) و در T? کاربرد دارد.',
            'جنریک در LINQ و Collection: Func<T, TResult>، IEnumerable<T> و Action<T> ستون فقرات برنامه‌نویسی تابعی و مجموعه‌ها هستند.',
            'نمونه: کلاس Box<T>، متد Swap<T> و متد Max<T> با محدودیت IComparable<T>.'
        ],
        table: {
            headers: ['محدودیت', 'معنی', 'اجازهٔ استفاده'],
            rows: [
                ['where T : class', 'نوع مرجع', 'مقایسه با null'],
                ['where T : struct', 'نوع مقدار', 'مقدار پیش‌فرض و Nullable'],
                ['where T : new()', 'سازندهٔ بدون پارامتر', 'new T()'],
                ['where T : Base', 'ارث‌بری از کلاس پایه', 'اعضای پایه'],
                ['where T : IComparable<T>', 'پیاده‌سازی interface', 'CompareTo'],
                ['where T : IDisposable', 'قابلیت Dispose', 'using و Dispose()'],
                ['چند محدودیت', 'class, IDisposable, new()', 'ترتیب محدودیت‌ها مهم است']
            ]
        },
        code: {
            caption: 'کلاس جنریک، متد Swap و محدودیت IComparable',
            lang: 'csharp',
            source: `using System;

class Box<T>
{
    public T Value { get; set; }

    public Box(T value)
    {
        Value = value;
    }

    public override string ToString()
    {
        return $"Box({Value})";
    }
}

class Program
{
    static void Swap<T>(ref T a, ref T b)
    {
        T temp = a;
        a = b;
        b = temp;
    }

    static T Max<T>(T a, T b) where T : IComparable<T>
    {
        return a.CompareTo(b) >= 0 ? a : b;
    }

    static void Show<T>(T value)
    {
        Console.WriteLine($"Value: {value}, Type: {typeof(T).Name}");
    }

    static void Main()
    {
        Box<int> number = new Box<int>(42);
        Box<string> name = new Box<string>("Sara");

        Console.WriteLine(number);
        Console.WriteLine(name);

        int x = 1, y = 2;
        Swap(ref x, ref y);
        Console.WriteLine($"Swapped: {x}, {y}");

        Console.WriteLine($"Max int: {Max(3, 7)}");
        Console.WriteLine($"Max string: {Max("apple", "banana")}");

        Show(5);
        Show("C#");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Box(42)
Box(Sara)
Swapped: 2, 1
Max int: 7
Max string: banana
Value: 5, Type: Int32
Value: C#, Type: String`
        },
        tip: 'وقتی چند نوع با منطق یکسان دارید، به‌جای کپی‌کردن کد از کلاس یا متد جنریک استفاده کنید. محدودیت‌ها را فقط وقتی اضافه کنید که به عضو خاصی از T نیاز دارید؛ محدودیت اضافه کلاس‌های قابل استفاده را کم می‌کند.'
    },
    {
        id: 'csharp-lambda',
        num: '55',
        title: 'C# Lambda',
        group: 'C# Advanced',
        summary: 'عبارت‌های Lambda توابع بی‌نام و کوتاهی هستند که می‌توان آن‌ها را به Delegateها، متدهای LINQ یا متغیرهای Func و Action نسبت داد. Lambdaها با Capture متغیرهای بیرونی به Closure تبدیل می‌شوند و ستون فقرات کدنویسی تابعی و پرس‌وجوهای LINQ هستند.',
        points: [
            'نحو: (پارامترها) => عبارت یا (پارامترها) => { دستورها; return ...; }؛ اگر پارامتر یکی باشد پرانتز اختیاری است.',
            'Delegateهای آماده: Func<T, TResult> تابعی با ورودی و خروجی، Action<T> تابعی بدون خروجی و Predicate<T> تابعی برگردانندهٔ bool هستند.',
            'Lambda در LINQ: متدهایی مثل Where، Select، OrderBy و Any یک Delegate می‌گیرند و با Lambda کوتاه نوشته می‌شوند.',
            'Closure: Lambda می‌تواند متغیر محلی بیرونی را Capture کند؛ مقدار متغیر در زمان اجرای Lambda خوانده می‌شود نه زمان تعریف.',
            'دام Capture: در حلقهٔ for متغیر حلقه بین تکرارها مشترک است و Lambdaها ممکن است مقدار نهایی را ببینند؛ متغیر محلی را داخل حلقه کپی کنید.',
            'Expression Tree: Lambdaهای LINQ to SQL یا Entity Framework ممکن است به درخت عبارت ترجمه شوند و فقط Expressionهای قابل ترجمه پشتیبانی می‌شوند.',
            'مزیت: کد کوتاه‌تر، حذف متدهای یک‌بارمصرف، امکان پاس‌دادن رفتار به متدها و ترکیب توابع.',
            'نمونه: Func جمع، Action چاپ، Predicate زوج‌بودن، فیلتر LINQ و Closure با متغیر ضریب.'
        ],
        table: {
            headers: ['نوع', 'امضا', 'نمونه'],
            rows: [
                ['Func<T, TResult>', 'ورودی → خروجی', 'Func<int, int> square = x => x * x;'],
                ['Func<T1, T2, TResult>', 'دو ورودی → خروجی', 'Func<int, int, int> add = (a, b) => a + b;'],
                ['Action<T>', 'ورودی → بدون خروجی', 'Action<string> print = s => Console.WriteLine(s);'],
                ['Predicate<T>', 'ورودی → bool', 'Predicate<int> isEven = n => n % 2 == 0;'],
                ['Lambda بلوکی', 'چند دستور', 'x => { ... return ...; }'],
                ['Lambda بدون پارامتر', 'بدون ورودی', '() => Console.WriteLine("Hi")']
            ]
        },
        code: {
            caption: 'Lambda، Delegateهای آماده، LINQ و Closure',
            lang: 'csharp',
            source: `using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    static void Main()
    {
        Func<int, int, int> add = (a, b) => a + b;
        Action<string> greet = name => Console.WriteLine($"Hello, {name}");
        Predicate<int> isEven = n => n % 2 == 0;

        Console.WriteLine($"Add: {add(3, 4)}");
        greet("Sara");
        Console.WriteLine($"4 even: {isEven(4)}, 5 even: {isEven(5)}");

        List<int> numbers = new List<int> { 5, 2, 9, 1, 7 };

        var evenNumbers = numbers.Where(n => n % 2 == 0).OrderBy(n => n).ToList();
        Console.WriteLine($"Evens: {string.Join(", ", evenNumbers)}");

        int threshold = 4;
        var above = numbers.Where(n => n > threshold).OrderBy(n => n).ToList();
        Console.WriteLine($"Above {threshold}: {string.Join(", ", above)}");

        int factor = 3;
        Func<int, int> multiply = n => n * factor;
        factor = 5;
        Console.WriteLine($"Multiply(2): {multiply(2)}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Add: 7
Hello, Sara
4 even: True, 5 even: False
Evens: 2
Above 4: 5, 7, 9
Multiply(2): 10`
        },
        tip: 'برای Expressionهای یک‌خطی از Lambda کوتاه استفاده کنید اما اگر منطق چند خطی است متد خصوصی نام‌دار خواناتر است. در حلقه‌های for مراقب Capture متغیر حلقه باشید؛ برای هر تکرار یک متغیر محلی جدا تعریف کنید.'
    },
    {
        id: 'csharp-linq',
        num: '56',
        title: 'C# LINQ',
        group: 'C# Advanced',
        summary: 'LINQ (Language Integrated Query) مجموعه‌ای از عملگرها برای پرس‌وجو روی مجموعه‌ها، آرایه‌ها، Dictionaryها و منابع داده است. با using System.Linq می‌توانید پرس‌وجوهای خوانا با متدهای Where، Select، OrderBy، GroupBy و غیره بنویسید.',
        points: [
            'مفاهیم پایه: LINQ روی IEnumerable<T> کار می‌کند و بیشتر متدها با Extension Method قابل زنجیره‌شدن هستند.',
            'فیلتر و تبدیل: Where عناصر را فیلتر می‌کند و Select هر عنصر را به شکل جدیدی تبدیل می‌کند.',
            'مرتب‌سازی: OrderBy و OrderByDescending مرتب‌سازی اولیه و ThenBy و ThenByDescending ترتیب‌های بعدی را تعیین می‌کنند.',
            'تجمیع و بررسی: Count، Sum، Min، Max، Average و Any و All محاسبات و بررسی‌های سریع انجام می‌دهند.',
            'انتخاب عنصر: First، FirstOrDefault، Single، SingleOrDefault؛ نسخه‌های Default به‌جای استثنا در نبود مقدار، default برمی‌گردانند.',
            'گروه‌بندی و اتصال: GroupBy عناصر را بر اساس کلید گروه می‌کند و Join دو منبع را بر اساس کلید مشترک ترکیب می‌کند.',
            'اجرای معوق: پرس‌وجو تا وقتی ToList، ToArray یا foreach اجرا نشود ارزیابی نمی‌شود؛ اگر چند بار شمارش کنید ممکن است چند بار اجرا شود، پس در صورت نیاز به خروجی قطعی ToList کنید.',
            'نحو Query: شکل شبه‌SQL مثل from n in numbers where n > 3 select n هم وجود دارد؛ در C# معمولاً Method Syntax رایج‌تر است.'
        ],
        table: {
            headers: ['متد', 'کار', 'نمونه'],
            rows: [
                ['Where', 'فیلتر', '.Where(n => n > 3)'],
                ['Select', 'تبدیل', '.Select(n => n * 10)'],
                ['OrderBy / ThenBy', 'مرتب‌سازی', '.OrderBy(n => n.Length).ThenBy(n => n)'],
                ['FirstOrDefault', 'اولین یا پیش‌فرض', '.FirstOrDefault(n => n > 10)'],
                ['Any / All', 'بررسی شرط', '.Any(n => n > 7)'],
                ['Sum / Average', 'جمع و میانگین', '.Sum()'],
                ['GroupBy', 'گروه‌بندی', '.GroupBy(n => n % 2)'],
                ['ToList / ToArray', 'اجرای فوری', '.ToList()']
            ]
        },
        code: {
            caption: 'پرس‌وجوهای LINQ روی آرایهٔ اعداد و رشته‌ها',
            lang: 'csharp',
            source: `using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    static void Main()
    {
        int[] numbers = { 4, 1, 8, 3, 7, 2, 6 };

        var query = numbers.Where(n => n > 3).OrderBy(n => n).Select(n => n * 10);
        Console.WriteLine($"Query: {string.Join(", ", query)}");
        Console.WriteLine($"Sum: {numbers.Sum()}, Max: {numbers.Max()}, Average: {numbers.Average():F2}");
        Console.WriteLine($"Any > 7: {numbers.Any(n => n > 7)}, All > 0: {numbers.All(n => n > 0)}");

        string[] names = { "Ali", "Sara", "Nima", "Zahra" };
        var sorted = names.OrderBy(n => n.Length).ThenBy(n => n);
        Console.WriteLine($"Sorted: {string.Join(", ", sorted)}");

        var groups = numbers.GroupBy(n => n % 2 == 0 ? "Even" : "Odd");
        foreach (var group in groups.OrderBy(g => g.Key))
        {
            Console.WriteLine($"{group.Key}: {group.Count()} numbers, sum {group.Sum()}");
        }

        string found = names.FirstOrDefault(n => n.StartsWith("A")) ?? "none";
        Console.WriteLine($"Found: {found}");

        var evens = numbers.Where(n => n % 2 == 0).ToList();
        Console.WriteLine($"Evens list count: {evens.Count}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Query: 40, 60, 70, 80
Sum: 31, Max: 8, Average: 4.43
Any > 7: True, All > 0: True
Sorted: Ali, Nima, Sara, Zahra
Even: 4 numbers, sum 20
Odd: 3 numbers, sum 11
Found: Ali
Evens list count: 4`
        },
        tip: 'LINQ خوانایی را زیاد می‌کند اما در حلقه‌های داغ می‌تواند تخصیص و پیمایش اضافه بسازد؛ در مسیرهای حساس عملکرد را اندازه بگیرید. پرس‌وجو را یک بار ToList کنید تا از اجرای چندبارهٔ آن جلوگیری شود.'
    }
);
