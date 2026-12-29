COURSE_LESSONS.push(
    {
        id: 'csharp-examples',
        num: '89',
        title: 'C# Examples',
        group: 'C# Examples and Learning Resources',
        summary: 'بخش مثال‌ها نمونه‌های کوتاه و کاربردی C# را جمع می‌کند تا مفاهیم آموخته‌شده را در کنار هم ببینید. استفاده از مثال‌های کوچک برای یادگیری الگوهای رایج مثل پیمایش، شرط، متد و مجموعه‌ها مؤثرتر از خواندن صرف نحو است.',
        points: [
            'مثال‌های پایه: محاسبهٔ مساحت، تبدیل دما، زوج/فرد، جابه‌جایی متغیر و عملیات سادهٔ رشته‌ای.',
            'مثال‌های آرایه و مجموعه: جمع و میانگین، حذف تکراری، شمارش تکرار و پیمایش List و Dictionary.',
            'مثال‌های شیءگرا: کلاس حساب بانکی، شکل‌ها، کارمند و مدیریت خطا با استثنای سفارشی.',
            'مثال‌های LINQ و فایل: فیلتر و مرتب‌سازی مجموعه، خواندن و نوشتن فایل متنی و پردازش خطوط.',
            'روش یادگیری: هر مثال را اجرا کنید، ورودی را تغییر دهید، خروجی را پیش‌بینی کنید و سپس یک ویژگی کوچک به آن اضافه کنید.',
            'ساخت پروژه: چند مثال مرتبط را در یک پروژهٔ کنسول کنار هم بگذارید و از متدهای جداگانه برای هر مثال استفاده کنید.'
        ],
        table: {
            headers: ['مثال', 'مفهوم اصلی', 'درس مرتبط'],
            rows: [
                ['جمع و میانگین آرایه', 'حلقه و محاسبه', '77 و 78'],
                ['معکوس‌کردن رشته', 'آرایه و StringBuilder', '71'],
                ['بررسی پالین‌دروم', 'دو اشاره‌گر', '72'],
                ['شمارش کاراکترها', 'Dictionary', '76'],
                ['حساب بانکی', 'کلاس، کپسوله‌سازی، استثنا', '25، 41'],
                ['گزارش با LINQ', 'Where، OrderBy، GroupBy', '56'],
                ['ذخیره در فایل', 'File و StreamWriter', '51']
            ]
        },
        code: {
            caption: 'سه مثال کوتاه در یک برنامه',
            lang: 'csharp',
            source: `using System;
using System.Linq;

class Program
{
    static void Main()
    {
        int[] numbers = { 1, 2, 3, 4, 5 };
        Console.WriteLine($"Sum: {numbers.Sum()}");
        Console.WriteLine($"Evens: {string.Join(", ", numbers.Where(n => n % 2 == 0))}");

        string text = "CSharp";
        string reversed = new string(text.Reverse().ToArray());
        Console.WriteLine($"Reversed: {reversed}");

        string date = "2024-03-15";
        string[] parts = date.Split('-');
        Console.WriteLine($"Year: {parts[0]}, Month: {parts[1]}, Day: {parts[2]}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Sum: 15
Evens: 2, 4
Reversed: prahSC
Year: 2024, Month: 03, Day: 15`
        },
        tip: 'بهتر است هر مثال را در یک پروژهٔ کوچک جدا اجرا کنید و بعد از درک کامل، آن را به پروژهٔ بزرگ‌تر منتقل کنید. کد مثال را بدون تغییر ورودی و بررسی خروجی فقط کپی نکنید.'
    },
    {
        id: 'csharp-compiler',
        num: '90',
        title: 'C# Compiler',
        group: 'C# Examples and Learning Resources',
        summary: 'کامپایلر C# کد منبع را به زبان میانی (IL) تبدیل می‌کند و در زمان اجرا CLR دستورها را با JIT به کد ماشین ترجمه می‌کند. کامپایلر رسمی Roslyn (csc) است و معمولاً از طریق .NET SDK یا IDEها بدون فراخوانی مستقیم csc استفاده می‌شود.',
        points: [
            'مراحل اجرا: نوشتن کد در فایل .cs، کامپایل با Roslyn به IL، بسته‌بندی در اسمبلی، اجرای JIT و CLR.',
            '.NET SDK: با dotnet new console پروژه بسازید، با dotnet build کامپایل کنید و با dotnet run اجرا کنید.',
            'csc: کامپایلر خط فرمان C# است؛ در پروژه‌های واقعی معمولاً از طریق پروژهٔ .csproj و SDK فراخوانی می‌شود نه به‌صورت دستی.',
            'IDE و ویرایشگر: Visual Studio، VS Code با C# Dev Kit و JetBrains Rider خطاها و پیشنهادها را در زمان نوشتن نشان می‌دهند.',
            'کامپایلرهای آنلاین: ابزارهایی مثل SharpLab و .NET Fiddle برای آزمایش سریع مفیدند اما برای کد محرمانه و پروژهٔ واقعی از محیط محلی استفاده کنید.',
            'هدف کامپایل: Target Framework (مثلاً net8.0) نسخهٔ APIهای در دسترس و نوع خروجی برنامه را مشخص می‌کند.',
            'خطا در برابر هشدار: کامپایلر خطاها را متوقف‌کننده و هشدارها را نشانهٔ مشکلات احتمالی گزارش می‌کند؛ هشدارها را جدی بگیرید.'
        ],
        table: {
            headers: ['ابزار / مرحله', 'نقش', 'نمونه'],
            rows: [
                ['کد منبع', 'نوشتن برنامه', 'Program.cs'],
                ['Roslyn / csc', 'تبدیل C# به IL', 'dotnet build'],
                ['IL و متادیتا', 'خروجی کامپایل', 'Program.dll'],
                ['CLR و JIT', 'اجرای IL روی ماشین', 'dotnet run'],
                ['SDK', 'مدیریت پروژه، وابستگی و ابزار', 'dotnet new console'],
                ['کامپایلر آنلاین', 'آزمایش سریع', 'SharpLab / .NET Fiddle']
            ]
        },
        code: {
            caption: 'برنامهٔ ساده برای مشاهدهٔ چرخهٔ کامپایل و اجرا',
            lang: 'csharp',
            source: `using System;

class Program
{
    static void Main()
    {
        Console.WriteLine("Source -> Compile -> IL -> Run");
        Console.WriteLine($"2 + 3 = {2 + 3}");
        Console.WriteLine($"Executable exists: {AppContext.BaseDirectory.Length > 0}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Source -> Compile -> IL -> Run
2 + 3 = 5
Executable exists: True`
        },
        tip: 'برای شروع کافی است .NET SDK را نصب کنید و با dotnet new console یک پروژه بسازید؛ نیازی به دانستن جزئیات IL در روزهای اول نیست. کد حساس یا اطلاعات سازمانی را در کامپایلرهای آنلاین اجرا نکنید.'
    },
    {
        id: 'csharp-exercises',
        num: '91',
        title: 'C# Exercises',
        group: 'C# Examples and Learning Resources',
        summary: 'تمرین‌های این درس از سطح مبتدی تا متوسط را پوشش می‌دهند و برای تثبیت مفاهیم طراحی شده‌اند. بهتر است هر تمرین را ابتدا بدون نگاه‌کردن به راه‌حل بنویسید، سپس با حالت‌های مرزی تست کنید و در نهایت کد خود را با راه‌حل مقایسه نمایید.',
        points: [
            'سطح مبتدی: جمع و میانگین اعداد، زوج/فرد، بزرگ‌ترین عدد، جدول ضرب و تبدیل واحدها.',
            'رشته‌ها: شمارش کلمات و واکه‌ها، معکوس رشته، پالین‌دروم، حذف فاصله و تبدیل حروف بزرگ و کوچک.',
            'آرایه‌ها: یافتن دومین بزرگ‌ترین، حذف تکراری‌ها، ادغام دو آرایهٔ مرتب و چرخش آرایه.',
            'شیءگرایی: کلاس کتابخانه، حساب بانکی، کارمند و شکل‌ها همراه با اعتبارسنجی و استثنا.',
            'الگوریتم‌ها: فاکتوریل، فیبوناچی، عدد اول، GCD، جستجوی دودویی و مرتب‌سازی حبابی.',
            'روش حل: ابتدا ورودی/خروجی و حالت‌های مرزی را بنویسید، سپس راه‌حل را کدنویسی و با چند تست بررسی کنید.'
        ],
        table: {
            headers: ['تمرین', 'سطح', 'مفهوم'],
            rows: [
                ['FizzBuzz برای ۱ تا ۱۵', 'مبتدی', 'شرط و حلقه'],
                ['معکوس‌کردن رشته', 'مبتدی', 'رشته و آرایه'],
                ['شمارش تکرار کاراکترها', 'متوسط', 'Dictionary'],
                ['دومین بزرگ‌ترین آرایه', 'متوسط', 'آرایه و مقایسه'],
                ['جستجوی دودویی', 'متوسط', 'الگوریتم'],
                ['مدیریت کتابخانه', 'متوسط رو به بالا', 'کلاس و مجموعه‌ها']
            ]
        },
        code: {
            caption: 'راه‌حل تمرین FizzBuzz برای اعداد ۱ تا ۱۵',
            lang: 'csharp',
            source: `using System;

class Program
{
    static string FizzBuzz(int number)
    {
        if (number % 15 == 0) return "FizzBuzz";
        if (number % 3 == 0) return "Fizz";
        if (number % 5 == 0) return "Buzz";
        return number.ToString();
    }

    static void Main()
    {
        for (int i = 1; i <= 15; i++)
        {
            Console.WriteLine(FizzBuzz(i));
        }
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `1
2
Fizz
4
Buzz
Fizz
7
8
Fizz
Buzz
11
Fizz
13
14
FizzBuzz`
        },
        tip: 'وقتی تمرین درست کار کرد، آن را با تغییر کوچکی سخت‌تر کنید: ورودی را از کاربر بگیرید، محدوده را بزرگ‌تر کنید یا خروجی را قالب‌بندی کنید. همین تغییرهای کوچک مهارت حل مسئله را واقعاً بالا می‌برد.'
    },
    {
        id: 'csharp-quiz',
        num: '92',
        title: 'C# Quiz',
        group: 'C# Examples and Learning Resources',
        summary: 'آزمون کوتاه برای سنجش درک مفاهیم پایهٔ C#: نوع داده، ساختار داده، تقسیم صحیح، بازنویسی متد و فضای نام مجموعه‌ها. ابتدا بدون نگاه‌کردن به پاسخ‌ها به سؤالات جواب دهید و سپس با اجرای برنامهٔ امتیازدهی نتیجه را بررسی کنید.',
        points: [
            'سؤال ۱: برای نگهداری مبلغ مالی با دقت اعشاری دقیق کدام نوع مناسب‌تر است؟ double، decimal، float یا int؟',
            'سؤال ۲: کدام ساختار داده ترتیب LIFO (آخرین ورودی، اولین خروجی) دارد؟ Stack، Queue، List یا Dictionary؟',
            'سؤال ۳: خروجی عبارت 10 / 3 وقتی هر دو int باشند چیست؟ 3، 3.33، 4 یا خطا؟',
            'سؤال ۴: برای بازنویسی متدی که در کلاس پایه virtual تعریف شده، در کلاس مشتق از چه کلمه‌ای استفاده می‌شود؟ override، new، sealed یا base؟',
            'سؤال ۵: کلاس List<T> در کدام فضای نام قرار دارد؟ System.Collections.Generic، System.Linq، System.IO یا System.Text؟',
            'روش استفاده: پاسخ‌ها را روی کاغذ بنویسید، سپس کد را با پاسخ‌های خودتان تغییر دهید و امتیاز را ببینید.'
        ],
        table: {
            headers: ['شماره', 'پرسش', 'گزینه‌ها', 'پاسخ درست'],
            rows: [
                ['1', 'نوع مناسب مبلغ مالی', 'double / decimal / float / int', 'decimal'],
                ['2', 'ساختار LIFO', 'Stack / Queue / List / Dictionary', 'Stack'],
                ['3', '10 / 3 با int', '3 / 3.33 / 4 / خطا', '3'],
                ['4', 'بازنویسی متد virtual', 'override / new / sealed / base', 'override'],
                ['5', 'فضای نام List<T>', 'Collections.Generic / Linq / IO / Text', 'System.Collections.Generic']
            ]
        },
        code: {
            caption: 'امتیازدهی خودکار به پاسخ‌های یک آزمون نمونه',
            lang: 'csharp',
            source: `using System;

class Program
{
    static void Main()
    {
        string[] correct =
        {
            "decimal",
            "Stack",
            "3",
            "override",
            "System.Collections.Generic"
        };

        string[] given =
        {
            "decimal",
            "Queue",
            "3.33",
            "override",
            "System.Collections.Generic"
        };

        int score = 0;

        for (int i = 0; i < correct.Length; i++)
        {
            bool isCorrect = given[i] == correct[i];
            if (isCorrect) score++;

            Console.WriteLine($"Q{i + 1}: {(isCorrect ? "correct" : $"wrong (answer: {correct[i]})")}");
        }

        Console.WriteLine($"Score: {score}/{correct.Length}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Q1: correct
Q2: wrong (answer: Stack)
Q3: wrong (answer: 3)
Q4: correct
Q5: correct
Score: 3/5`
        },
        tip: 'این آزمون فقط نمونه‌ای از سبک سؤالات است؛ برای تسلط واقعی باید کد بزنید و خروجی را پیش‌بینی کنید. پاسخ‌های غلط را علامت بزنید و درس مربوط به همان مفهوم را دوباره مرور کنید.'
    },
    {
        id: 'csharp-practice-problems',
        num: '93',
        title: 'C# Practice Problems',
        group: 'C# Examples and Learning Resources',
        summary: 'مسائل تمرینی این درس ترکیبی از الگوریتم، ساختار داده و طراحی کلاس هستند و برای آمادگی مصاحبه و پروژه‌های واقعی مناسب‌اند. هر مسئله را با نوشتن ورودی/خروجی، حالت‌های مرزی و پیچیدگی مورد انتظار شروع کنید و سپس راه‌حل را پیاده‌سازی نمایید.',
        points: [
            'دو عدد با مجموع هدف (Two Sum): با Dictionary می‌توان در یک پاس O(n) جواب پیدا کرد.',
            'معتبر بودن پرانتزها: با Stack بررسی کنید هر پرانتز بسته با آخرین پرانتز باز سازگار باشد.',
            'چرخش آرایه: با روش معکوس‌کردن سه بخش یا آرایهٔ کمکی، آرایه را به اندازهٔ k به راست بچرخانید.',
            'دومین بزرگ‌ترین متمایز: در یک پاس بدون مرتب‌سازی، دو مقدار برتر را نگه دارید و تکراری‌ها را نادیده بگیرید.',
            'جستجوی دودویی: روی آرایهٔ مرتب با دو اشاره‌گر left و right در O(log n) جستجو کنید.',
            'مسائل طراحی: مدیریت کتابخانه یا انبار با کلاس‌ها، اعتبارسنجی ورودی و مجموعه‌های مناسب.'
        ],
        table: {
            headers: ['مسئله', 'سطح', 'ساختار / الگو', 'پیچیدگی هدف'],
            rows: [
                ['Two Sum', 'متوسط', 'Dictionary', 'O(n)'],
                ['پرانتزهای معتبر', 'متوسط', 'Stack', 'O(n)'],
                ['چرخش آرایه', 'متوسط', 'Array / Reverse', 'O(n)'],
                ['دومین بزرگ‌ترین متمایز', 'متوسط', 'یک پاس مقایسه', 'O(n)'],
                ['جستجوی دودویی', 'متوسط', 'دو اشاره‌گر', 'O(log n)'],
                ['مدیریت کتابخانه', 'متوسط رو به بالا', 'کلاس و List', 'O(1) برای افزودن']
            ]
        },
        code: {
            caption: 'حل مسئلهٔ Two Sum با Dictionary',
            lang: 'csharp',
            source: `using System;
using System.Collections.Generic;

class Program
{
    static (int First, int Second)? TwoSum(int[] numbers, int target)
    {
        Dictionary<int, int> seen = new Dictionary<int, int>();

        for (int i = 0; i < numbers.Length; i++)
        {
            int needed = target - numbers[i];

            if (seen.TryGetValue(needed, out int previousIndex))
            {
                return (previousIndex, i);
            }

            seen[numbers[i]] = i;
        }

        return null;
    }

    static void Main()
    {
        var result = TwoSum(new[] { 2, 7, 11, 15 }, 9);
        Console.WriteLine(result.HasValue
            ? $"Indices: {result.Value.First}, {result.Value.Second}"
            : "Not found");

        var missing = TwoSum(new[] { 1, 2, 3 }, 10);
        Console.WriteLine(missing.HasValue ? "Found" : "Not found");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Indices: 0, 1
Not found`
        },
        tip: 'قبل از بهینه‌سازی، راه‌حل درست و ساده بنویسید و تست کنید. برای مسائل مصاحبه، بلند فکر کردن دربارهٔ ورودی‌های مرزی، پیچیدگی و امکان استفاده از ساختار دادهٔ بهتر امتیاز زیادی دارد.'
    },
    {
        id: 'csharp-server',
        num: '94',
        title: 'C# Server',
        group: 'C# Examples and Learning Resources',
        summary: 'C# در سمت سرور عمدتاً با ASP.NET Core استفاده می‌شود؛ چارچوبی چندسکویی و متن‌باز برای ساخت API و برنامه‌های وب. یک سرور ساده با ASP.NET Core Minimal API تنها چند خط کد است و برای درک مفهوم سرور می‌توان نمونه‌ای با HttpListener از فضای نام System.Net نیز نوشت.',
        points: [
            'ASP.NET Core: چارچوب اصلی سمت سرور در .NET است و روی Windows، Linux و macOS اجرا می‌شود.',
            'Minimal API: برای سرویس‌های کوچک با app.MapGet و app.MapPost بدون Controller کار را سریع شروع می‌کند.',
            'Controller: در پروژه‌های بزرگ‌تر، کلاس‌های Controller با مسیریابی ویژگی‌محور ([HttpGet]، [Route]) ساختار بهتری می‌دهند.',
            'Kestrel: وب‌سرور داخلی ASP.NET Core است و معمولاً پشت Reverse Proxy مثل Nginx یا IIS قرار می‌گیرد.',
            'اجزای مهم: Dependency Injection، پیکربندی appsettings.json، میدل‌ور (Middleware)، لاگ‌گیری و اعتبارسنجی ورودی.',
            'امنیت: HTTPS اجباری، اعتبارسنجی ورودی، مدیریت احراز هویت/مجوز و عدم برگرداندن پیام خطای داخلی به کاربر.',
            'HttpListener: کلاس پایهٔ .NET برای گوش‌دادن به درخواست‌های HTTP است و برای نمونه‌های آموزشی یا ابزارهای ساده کاربرد دارد.',
            'اجرای امن: نمونهٔ زیر فقط یک درخواست را پاسخ می‌دهد و متوقف می‌شود تا برای آزمایش محلی مناسب باشد.'
        ],
        table: {
            headers: ['مفهوم', 'نقش', 'نمونه'],
            rows: [
                ['Kestrel', 'وب‌سرور داخلی', 'dotnet run'],
                ['Minimal API', 'مسیرهای سریع', 'app.MapGet("/hello", ...)'],
                ['Controller', 'ساختاردهی مسیرها', '[ApiController]'],
                ['Middleware', 'پردازش خط لولهٔ درخواست', 'app.UseHttpsRedirection()'],
                ['Dependency Injection', 'تزریق سرویس‌ها', 'builder.Services.AddSingleton(...)'],
                ['Configuration', 'تنظیمات محیط', 'appsettings.json'],
                ['HttpListener', 'سرور HTTP سطح پایین', 'localhost:8080']
            ]
        },
        code: {
            caption: 'سرور HTTP ساده با HttpListener که یک درخواست را پاسخ می‌دهد',
            lang: 'csharp',
            source: `using System;
using System.Net;
using System.Text;
using System.Threading.Tasks;

class Program
{
    static async Task Main()
    {
        HttpListener listener = new HttpListener();
        listener.Prefixes.Add("http://localhost:8080/");
        listener.Start();

        Console.WriteLine("Server listening on http://localhost:8080/");

        HttpListenerContext context = await listener.GetContextAsync();
        string response = "Hello from C# server!";
        byte[] bytes = Encoding.UTF8.GetBytes(response);

        context.Response.ContentType = "text/plain; charset=utf-8";
        context.Response.ContentLength64 = bytes.Length;
        await context.Response.OutputStream.WriteAsync(bytes, 0, bytes.Length);
        context.Response.Close();

        Console.WriteLine($"Response: {response}");
        listener.Stop();
        Console.WriteLine("Server stopped.");
    }
}`
        },
        extra: {
            caption: 'خروجی کنسول پس از ارسال یک درخواست به localhost:8080',
            lang: 'text',
            source: `Server listening on http://localhost:8080/
Response: Hello from C# server!
Server stopped.`
        },
        tip: 'برای ساخت سرور واقعی از ASP.NET Core و HTTPS استفاده کنید و نمونهٔ HttpListener را فقط برای یادگیری یا ابزار داخلی ساده به کار ببرید. برای شروع یک پروژهٔ واقعی دستور dotnet new webapi را اجرا کنید و الگوی Minimal API یا Controller را بر اساس اندازهٔ پروژه انتخاب نمایید.'
    },
    {
        id: 'csharp-syllabus',
        num: '95',
        title: 'C# Syllabus',
        group: 'C# Examples and Learning Resources',
        summary: 'نقشهٔ راه این دوره شامل ۱۳ گروه و ۹۶ درس است که از مبانی نحو C# شروع می‌شود و به شیءگرایی، مدیریت خطا، ساختار داده، مباحث پیشرفته، تمرین و پروژه می‌رسد. این سرفصل نقشهٔ راه آموزشی این درسنامه است و جایگزین سرفصل آزمون‌های رسمی نمی‌شود.',
        points: [
            'پیش‌نیازها: آشنایی مقدماتی با کامپیوتر و منطق برنامه‌نویسی مفید است اما برای شروع لازم نیست؛ تجربهٔ زبان دیگر سرعت یادگیری را بیشتر می‌کند.',
            'مبانی (درس‌های ۱ تا ۱۸): نصب و اجرا، متغیرها و انواع داده، تبدیل نوع، ورودی کاربر، عملگرها، رشته‌ها، شرط‌ها و حلقه‌ها.',
            'ساختار کد (۱۹ تا ۲۴): آرایه‌ها، متدها، پارامترها، Overloading، دامنه و بازگشت.',
            'شیءگرایی (۲۵ تا ۳۸): کلاس و شیء، سازنده، this، سطوح دسترسی، Property، static، وراثت، چندریختی، انتزاع، Interface، Enum و struct.',
            'خطا و حل مسئله (۳۹ تا ۴۴): خطاها، Debugging، استثناها، روش حل مسئله و تست‌کیس.',
            'داده و پیشرفته (۴۵ تا ۵۶): List، Dictionary، HashSet، Stack، Queue، فایل، تاریخ و زمان، Nullable، جنریک، Lambda و LINQ.',
            'تمرین و جمع‌بندی (۵۷ تا ۹۶): ارزیابی، How Toها، مثال‌ها، ابزارها، تمرین، آزمون، مسائل، سرور، سرفصل و برنامهٔ مطالعه.'
        ],
        table: {
            headers: ['گروه', 'درس‌ها', 'تعداد', 'تمرکز'],
            rows: [
                ['Getting Started', '1 تا 5', '5', 'نصب، نحو، خروجی و کامنت'],
                ['Variables and Data Types', '6 تا 13', '8', 'انواع داده، تبدیل، ورودی، عملگرها، رشته و Boolean'],
                ['Conditions and Loops', '14 تا 18', '5', 'if، switch، حلقه‌ها و کنترل حلقه'],
                ['Arrays', '19', '1', 'آرایه‌های یک‌بعدی، چندبعدی و مرتب‌سازی'],
                ['Methods', '20 تا 24', '5', 'پارامترها، Overload، دامنه و بازگشت'],
                ['OOP', '25 تا 38', '14', 'کلاس تا struct'],
                ['Errors and Debugging', '39 تا 41', '3', 'خطا، Debugger و استثنا'],
                ['Problem Solving', '42 تا 44', '3', 'روش حل، منطق و تست'],
                ['Data Structures', '45 تا 50', '6', 'List و مجموعه‌های کلیدی'],
                ['Advanced', '51 تا 56', '6', 'فایل، تاریخ، Nullable، جنریک، Lambda، LINQ'],
                ['Certificate', '57', '1', 'آمادگی ارزیابی'],
                ['How To', '58 تا 88', '31', 'مسائل کاربردی کوچک'],
                ['Examples and Resources', '89 تا 96', '8', 'مثال، ابزار، تمرین، سرور و برنامهٔ مطالعه']
            ]
        },
        code: {
            caption: 'نمایش خلاصهٔ سرفصل و شمارش درس‌ها',
            lang: 'csharp',
            source: `using System;

class Program
{
    static void Main()
    {
        (string Group, int Start, int End)[] groups =
        {
            ("Getting Started", 1, 5),
            ("Variables and Data Types", 6, 13),
            ("Conditions and Loops", 14, 18),
            ("Arrays", 19, 19),
            ("Methods", 20, 24),
            ("OOP", 25, 38),
            ("Errors and Debugging", 39, 41),
            ("Problem Solving", 42, 44),
            ("Data Structures", 45, 50),
            ("Advanced", 51, 56),
            ("Certificate", 57, 57),
            ("How To", 58, 88),
            ("Examples and Resources", 89, 96)
        };

        int total = 0;
        foreach (var group in groups)
        {
            int count = group.End - group.Start + 1;
            total += count;
            Console.WriteLine($"{group.Start}-{group.End}: {group.Group} ({count})");
        }

        Console.WriteLine($"Total lessons: {total}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `1-5: Getting Started (5)
6-13: Variables and Data Types (8)
14-18: Conditions and Loops (5)
19-19: Arrays (1)
20-24: Methods (5)
25-38: OOP (14)
39-41: Errors and Debugging (3)
42-44: Problem Solving (3)
45-50: Data Structures (6)
51-56: Advanced (6)
57-57: Certificate (1)
58-88: How To (31)
89-96: Examples and Resources (8)
Total lessons: 96`
        },
        tip: 'این سرفصل را به‌عنوان راهنما دنبال کنید اما برای یادگیری عمیق‌تر، بعد از هر گروه یک پروژهٔ کوچک بسازید. اگر قصد شرکت در آزمون رسمی دارید، سرفصل به‌روز ارائه‌دهنده را جداگانه بررسی کنید.'
    },
    {
        id: 'csharp-study-plan',
        num: '96',
        title: 'C# Study Plan',
        group: 'C# Examples and Learning Resources',
        summary: 'یک برنامهٔ مطالعهٔ ۸ هفته‌ای برای یادگیری منظم C# پیشنهاد می‌کند: هر هفته یک مجموعهٔ مفاهیم، تمرین عملی و یک پروژهٔ کوچک. سرعت واقعی به پیش‌زمینهٔ شما بستگی دارد؛ برنامه را با زندگی خود تطبیق دهید و بر تمرین روزانهٔ کوتاه و پیوسته تأکید کنید.',
        points: [
            'هفتهٔ ۱: نصب SDK و آشنایی با ساختار برنامه، متغیرها، انواع داده، تبدیل نوع و ورودی کاربر.',
            'هفتهٔ ۲: عملگرها، رشته‌ها، Boolean، شرط‌ها، switch و حلقه‌ها همراه با تمرین‌های کوچک.',
            'هفتهٔ ۳: آرایه‌ها، متدها، پارامترها، دامنه و بازگشت؛ حل چند مسئلهٔ آرایه‌ای.',
            'هفتهٔ ۴: مبانی شیءگرایی: کلاس، شیء، سازنده، this، سطوح دسترسی، Property و static.',
            'هفتهٔ ۵: وراثت، چندریختی، انتزاع، Interface، Enum، struct؛ بازطراحی پروژهٔ هفتهٔ ۴.',
            'هفتهٔ ۶: خطاها، Debugging، استثناها، List، Dictionary، HashSet، Stack و Queue.',
            'هفتهٔ ۷: فایل، تاریخ و زمان، Nullable، جنریک، Lambda، LINQ و تمرین How Toها.',
            'هفتهٔ ۸: پروژهٔ نهایی، تست و بازبینی، مرور ضعف‌ها و آمادگی برای ارزیابی یا مصاحبه.',
            'پروژهٔ پیشنهادی: برنامهٔ مدیریت وظایف یا انبار با ذخیره در فایل، اعتبارسنجی، مدیریت خطا و گزارش LINQ.',
            'عادت مطالعه: روزانه ۴۵ تا ۹۰ دقیقه کدنویسی مؤثرتر از چند ساعت مطالعهٔ پراکنده در آخر هفته است.'
        ],
        table: {
            headers: ['هفته', 'موضوع اصلی', 'تمرین / خروجی'],
            rows: [
                ['1', 'مبانی و ورودی', 'ماشین‌حساب ساده'],
                ['2', 'شرط و حلقه', 'بازی حدس عدد یا FizzBuzz'],
                ['3', 'آرایه و متد', 'برنامهٔ نمرات دانش‌آموزان'],
                ['4', 'مبانی OOP', 'کلاس حساب بانکی'],
                ['5', 'OOP پیشرفته', 'سیستم شکل‌ها یا کارمندان'],
                ['6', 'خطا و مجموعه‌ها', 'مدیریت مخاطبین با Dictionary'],
                ['7', 'فایل و LINQ', 'گزارش‌گیری از فایل متنی'],
                ['8', 'پروژهٔ نهایی', 'مدیریت وظایف با ذخیره‌سازی']
            ]
        },
        code: {
            caption: 'نمایش برنامهٔ هشت‌هفته‌ای مطالعه',
            lang: 'csharp',
            source: `using System;

class Program
{
    static void Main()
    {
        string[] weeks =
        {
            "Week 1: Basics and input",
            "Week 2: Conditions and loops",
            "Week 3: Arrays and methods",
            "Week 4: OOP basics",
            "Week 5: Advanced OOP",
            "Week 6: Errors and collections",
            "Week 7: Files and LINQ",
            "Week 8: Final project"
        };

        for (int i = 0; i < weeks.Length; i++)
        {
            Console.WriteLine(weeks[i]);
        }

        Console.WriteLine($"Plan: {weeks.Length} weeks, {weeks.Length * 7} days");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Week 1: Basics and input
Week 2: Conditions and loops
Week 3: Arrays and methods
Week 4: OOP basics
Week 5: Advanced OOP
Week 6: Errors and collections
Week 7: Files and LINQ
Week 8: Final project
Plan: 8 weeks, 56 days`
        },
        tip: 'اگر یک هفته عقب افتادید برنامه را فشرده نکنید؛ مفاهیم را کامل کنید و هفته را تکرار کنید. پروژهٔ نهایی را از هفتهٔ اول شروع کنید و هر هفته قابلیتی به آن اضافه کنید تا یادگیری معنادار و ماندگار شود.'
    }
);
