COURSE_LESSONS.push(
    {
        id: 'csharp-introduction',
        num: '1',
        title: 'C# Introduction',
        group: 'C# Getting Started',
        summary: 'C# یک زبان برنامه‌نویسی شیءگرا، ایستا نوع‌دار و مدرن از خانوادهٔ C است که توسط مایکروسافت و با رهبری اندرس هیلزبرگ در سال ۲۰۰۰ معرفی شد. این زبان روی پلتفرم .NET اجرا می‌شود و برای ساخت برنامه‌های دسکتاپ، وب، موبایل، بازی و سرویس‌های سازمانی کاربرد دارد.',
        points: [
            'تاریخچه: C# در سال ۲۰۰۰ میلادی همراه با نخستین نسخهٔ .NET معرفی شد و امروز با نسخه‌های پیوسته (C# 12، 13 و بالاتر) در حال توسعه است.',
            'اجرا روی .NET: کد C# ابتدا به زبان میانی (IL) کامپایل و سپس توسط CLR و JIT در زمان اجرا به کد ماشین تبدیل می‌شود.',
            'ویژگی‌ها: شیءگرایی کامل، مدیریت خودکار حافظه (Garbage Collection)، ایمنی نوع‌ها، LINQ، async/await، Lambda و Generics.',
            'کاربردها: سرویس‌های وب با ASP.NET Core، برنامه‌های دسکتاپ با WPF و WinForms، بازی با Unity، موبایل با .NET MAUI و ابزارهای خط فرمان.',
            'C# از نظر نحو به C، C++ و Java نزدیک است اما حافظه را خودکار مدیریت می‌کند و امکانات سطح بالا مثل Property، Delegate و LINQ دارد.',
            'یادگیری C# درک بهتری از طراحی شیءگرا، تزریق وابستگی و توسعهٔ نرم‌افزار سازمانی می‌دهد.'
        ],
        table: {
            headers: ['ویژگی', 'توضیح'],
            rows: [
                ['سال معرفی', '۲۰۰۰ میلادی، توسط مایکروسافت'],
                ['طراح اصلی', 'اندرز هیلزبرگ (Anders Hejlsberg)'],
                ['پلتفرم اجرا', '.NET (.NET Core، .NET 5 به بعد و .NET Framework)'],
                ['مدل حافظه', 'مدیریت خودکار با Garbage Collector'],
                ['پسوند فایل', '.cs و پروژه‌های .csproj'],
                ['خروجی کد', 'IL که در زمان اجرا JIT یا AOT می‌شود']
            ]
        },
        code: {
            caption: 'اولین برنامهٔ C#',
            lang: 'csharp',
            source: `using System;

class Program
{
    static void Main()
    {
        Console.WriteLine("Hello, C#!");
        Console.WriteLine("I am learning C#.");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Hello, C#!
I am learning C#.`
        },
        tip: 'C# با .NET دو چیز متفاوت‌اند: C# زبان برنامه‌نویسی است و .NET پلتفرم و کتابخانه‌ای است که برنامهٔ C# روی آن اجرا می‌شود. برای شروع کافی است آخرین .NET SDK را نصب کنید.'
    },
    {
        id: 'csharp-get-started',
        num: '2',
        title: 'C# Get Started',
        group: 'C# Getting Started',
        summary: 'برای شروع C# به .NET SDK و یک ویرایشگر کد نیاز دارید. با دستور dotnet new console یک پروژهٔ کنسول می‌سازیم، کد را در Program.cs می‌نویسیم و با dotnet run اجرا می‌کنیم.',
        points: [
            'نصب SDK: نسخهٔ جدید .NET SDK را از سایت رسمی dotnet.microsoft.com دانلود و نصب کنید؛ این بسته هم کامپایلر C# و هم زمان اجرا را نصب می‌کند.',
            'ویرایشگر: Visual Studio (نسخهٔ Community رایگان)، VS Code با افزونهٔ C# Dev Kit یا JetBrains Rider همگی از C# پشتیبانی می‌کنند.',
            'بررسی نصب: در ترمینال دستور dotnet --version یا dotnet --list-sdks را اجرا کنید.',
            'ساخت پروژه: dotnet new console -n MyFirstApp یک پوشه با فایل‌های Program.cs و MyFirstApp.csproj می‌سازد.',
            'اجرا و ساخت: با dotnet run برنامه اجرا می‌شود و با dotnet build خروجی کامپایل در پوشهٔ bin ساخته می‌شود.',
            'فایل Program.cs نقطهٔ شروع برنامه است و تا زمانی که متد Main یا Top-level Statement معتبر داشته باشد کامپایل می‌شود.'
        ],
        table: {
            headers: ['کار', 'دستور'],
            rows: [
                ['بررسی نسخهٔ SDK', 'dotnet --version'],
                ['دیدن نسخه‌های نصب‌شده', 'dotnet --list-sdks'],
                ['ساخت پروژهٔ کنسول', 'dotnet new console -n MyFirstApp'],
                ['ورود به پوشهٔ پروژه', 'cd MyFirstApp'],
                ['اجرای برنامه', 'dotnet run'],
                ['ساخت خروجی', 'dotnet build'],
                ['اجرای فایل خروجی', 'dotnet .\\bin\\Debug\\net8.0\\MyFirstApp.dll']
            ]
        },
        code: {
            caption: 'فایل Program.cs در پروژهٔ کنسول',
            lang: 'csharp',
            source: `using System;

class Program
{
    static void Main()
    {
        Console.WriteLine("Hello, World!");
        Console.WriteLine("Welcome to C# programming.");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Hello, World!
Welcome to C# programming.`
        },
        tip: 'در پروژه‌های جدید .NET 6 به بعد می‌توانید از Top-level Statements استفاده کنید و بدون class و Main کد را بنویسید؛ در این درسنامه برای خوانایی و سازگاری بیشتر از ساختار کلاسیک Program و Main استفاده می‌شود.'
    },
    {
        id: 'csharp-syntax',
        num: '3',
        title: 'C# Syntax',
        group: 'C# Getting Started',
        summary: 'ساختار پایهٔ برنامهٔ C# از دستورهای جدا شده با نقطه‌ویرگول، بلوک‌های داخل آکولاد، استفاده از فضای نام‌ها با using و نقطهٔ ورود Main تشکیل می‌شود. C# به بزرگی و کوچکی حروف حساس است و هر دستور باید درست پایان یابد.',
        points: [
            'ساختار (Syntax): هر برنامه از فایل‌های .cs تشکیل می‌شود؛ using فضای نام‌ها را وارد می‌کند و class برنامه را نگه می‌دارد.',
            'دستورها (Statements): هر دستور مثل Console.WriteLine("Hi"); یا int x = 5; با نقطه‌ویرگول پایان می‌یابد.',
            'بلوک‌ها: آکولادهای { } بدنهٔ کلاس، متد، شرط و حلقه را مشخص می‌کنند و محدودهٔ متغیرها را تعیین می‌کنند.',
            'نقطهٔ ورود: متد static void Main() محل شروع اجرای برنامه است؛ در نسخه‌های جدید می‌توان از Top-level Statements هم استفاده کرد.',
            'حساسیت به حروف: Console با console متفاوت است و Main با main فرق دارد.',
            'فاصله‌گذاری و کامنت: فاصله و خط خالی بر اجرا اثر ندارد اما خوانایی را بالا می‌برد؛ کامنت‌ها با // و /* */ نوشته می‌شوند.',
            'چالش کد: برنامه‌ای بنویسید که نام، سن و حاصل جمع دو عدد را در سه خط جداگانه چاپ کند.'
        ],
        table: {
            headers: ['بخش', 'نمونه', 'توضیح'],
            rows: [
                ['دستور using', 'using System;', 'وارد کردن فضای نام'],
                ['تعریف کلاس', 'class Program { ... }', 'ظرف متدها و داده‌ها'],
                ['متد Main', 'static void Main() { ... }', 'نقطهٔ شروع اجرا'],
                ['دستور', 'int x = 5;', 'با نقطه‌ویرگول پایان می‌یابد'],
                ['بلوک', '{ ... }', 'گروه‌بندی دستورها'],
                ['کامنت', '// یا /* */', 'نادیده گرفته‌شده توسط کامپایلر']
            ]
        },
        code: {
            caption: 'ساختار پایه و چند دستور ساده',
            lang: 'csharp',
            source: `using System;

class Program
{
    static void Main()
    {
        int score = 20;
        string name = "Sara";

        Console.WriteLine("Student: " + name);
        Console.WriteLine("Score: " + score);

        if (score >= 10)
        {
            Console.WriteLine("Passed");
        }
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Student: Sara
Score: 20
Passed`
        },
        tip: 'در C# اجباری نیست هر دستور در یک خط باشد، اما هر دستور ساده باید با ; تمام شود. بلوک‌ها و دستورهای کنترلی مثل if و for نقطه‌ویرگول بعد از آکولاد نمی‌گیرند.'
    },
    {
        id: 'csharp-output',
        num: '4',
        title: 'C# Output',
        group: 'C# Getting Started',
        summary: 'برای چاپ خروجی در C# از Console.WriteLine برای چاپ متن همراه با خط جدید و از Console.Write برای چاپ بدون رفتن به خط بعد استفاده می‌کنیم. می‌توان متن، عدد، متغیر و نتیجهٔ عبارت را مستقیماً چاپ کرد.',
        points: [
            'چاپ متن: Console.WriteLine("Hello"); متن را چاپ و مکان‌نما را به خط بعد می‌برد.',
            'چاپ بدون خط جدید: Console.Write("Hello "); خروجی بعدی را در همان خط ادامه می‌دهد.',
            'خط جدید دستی: Console.Write("Hello\\n"); معادل رفتن به خط بعد است.',
            'چاپ عدد و عبارت: Console.WriteLine(42); و Console.WriteLine(10 + 5); بدون نیاز به تبدیل به رشته چاپ می‌شوند.',
            'ترکیب متن و متغیر: با + یا String Interpolation مانند $"Age: {age}" می‌توان مقدار متغیر را داخل متن قرار داد.',
            'چالش کد: نام و سن خود را در یک خط و حاصل جمع ۸ و ۱۲ را در خط بعد چاپ کنید.'
        ],
        table: {
            headers: ['دستور', 'کاربرد', 'مثال'],
            rows: [
                ['Console.WriteLine', 'چاپ و رفتن به خط بعد', 'Console.WriteLine("Hi");'],
                ['Console.Write', 'چاپ در همان خط', 'Console.Write("Hi");'],
                ['\\n', 'خط جدید در رشته', 'Console.Write("A\\nB");'],
                ['$"..."', 'درج متغیر داخل رشته', 'Console.WriteLine($"Age: {age}");'],
                ['+', 'اتصال رشته و مقدار', 'Console.WriteLine("Age: " + age);']
            ]
        },
        code: {
            caption: 'چاپ متن، عدد و عبارت',
            lang: 'csharp',
            source: `using System;

class Program
{
    static void Main()
    {
        Console.WriteLine("Hello");
        Console.WriteLine("World");

        Console.Write("C# ");
        Console.Write("is fun");
        Console.WriteLine();

        Console.WriteLine(7);
        Console.WriteLine(10 + 5);

        string name = "Ali";
        Console.WriteLine($"Name: {name}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Hello
World
C# is fun
7
15
Name: Ali`
        },
        tip: 'Console.WriteLine هر بار خط جدید اضافه می‌کند؛ اگر نمی‌خواهید خروجی‌ها در خطوط جدا باشند از Console.Write استفاده کنید. برای رشته‌های فارسی جهت نمایش در کنسول معمولاً باید فونت و تنظیمات کنسول پشتیبانی لازم را داشته باشند.'
    },
    {
        id: 'csharp-comments',
        num: '5',
        title: 'C# Comments',
        group: 'C# Getting Started',
        summary: 'کامنت‌ها یادداشت‌هایی برای انسان‌ها هستند که کامپایلر آن‌ها را نادیده می‌گیرد. C# سه نوع کامنت دارد: تک‌خطی با //، چندخطی با /* */ و کامنت مستندسازی XML با ///.',
        points: [
            'کامنت تک‌خطی: هر چیزی بعد از // تا پایان خط کامنت است و برای توضیح کوتاه کد استفاده می‌شود.',
            'کامنت چندخطی: متن بین /* و */ می‌تواند چند خط باشد و برای توضیح بلوک‌های بزرگ یا غیرفعال‌کردن موقت کد به کار می‌رود.',
            'کامنت XML: کامنت‌های /// بالای کلاس یا متد برای تولید مستندات و نمایش راهنمای IntelliSense استفاده می‌شوند.',
            'کامنت خوب «چرا» را توضیح می‌دهد نه «چه»؛ کد خوانا خودش نشان می‌دهد چه کاری انجام می‌دهد.',
            'کامنت‌های تودرتو: /* */ داخل /* */ مجاز نیست؛ برای غیرفعال‌کردن موقت کد چندخطی معمولاً از // در ابتدای هر خط استفاده کنید.',
            'هرچه کد را تغییر دهید کامنت قدیمی را به‌روز کنید تا گمراه‌کننده نشود.'
        ],
        table: {
            headers: ['نوع', 'نحو', 'کاربرد'],
            rows: [
                ['تک‌خطی', '// comment', 'توضیح کوتاه یک خط'],
                ['چندخطی', '/* ... */', 'توضیح چندخطی یا غیرفعال‌سازی موقت'],
                ['مستندسازی XML', '/// <summary>...</summary>', 'تولید مستندات و IntelliSense'],
                ['داخل رشته', '"// not comment"', 'داخل رشته کامنت محسوب نمی‌شود']
            ]
        },
        code: {
            caption: 'انواع کامنت در C#',
            lang: 'csharp',
            source: `using System;

class Program
{
    /// <summary>
    /// قیمت نهایی را با احتساب تخفیف حساب می‌کند.
    /// </summary>
    static decimal FinalPrice(decimal price, decimal discount)
    {
        return price * (1 - discount);
    }

    static void Main()
    {
        // قیمت اصلی کالا
        decimal price = 150m;

        /*
         * تخفیف ۱۰ درصدی برای مشتریان ویژه
         * این مقدار در آینده از پایگاه داده خوانده می‌شود.
         */
        decimal discount = 0.10m;

        Console.WriteLine("Final price: " + FinalPrice(price, discount));
        Console.WriteLine("Done"); // پایان برنامه
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Final price: 135.00
Done`
        },
        tip: 'برای کامنت‌های XML می‌توانید از برچسب‌هایی مثل summary، param و returns استفاده کنید. از کامنت‌گذاری هر خط واضح پرهیز کنید؛ نام‌گذاری خوب متغیرها و متدها نیاز به کامنت را کم می‌کند.'
    }
);
