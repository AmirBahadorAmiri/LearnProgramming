COURSE_LESSONS.push(
    {
        id: 'csharp-variables',
        num: '6',
        title: 'C# Variables',
        group: 'C# Variables and Data Types',
        summary: 'متغیر ظرفی نام‌دار در حافظه است که مقدار قابل تغییر نگه می‌دارد. در C# هر متغیر نوع مشخصی دارد، قبل از استفاده باید اعلان یا مقداردهی شود و ثابت‌ها با const تعریف می‌شوند تا مقدارشان در طول اجرا تغییر نکند.',
        points: [
            'متغیرها (Variables): با فرم type name = value; تعریف می‌شوند؛ مثلاً int age = 25; یا string name = "Sara";.',
            'ثابت‌ها (Constants): با const تعریف می‌شوند، باید همان لحظه مقدار بگیرند و مقدارشان در زمان کامپایل ثابت است؛ مثل const double Pi = 3.14159;.',
            'نمایش متغیرها (Display Variables): با Console.WriteLine یا String Interpolation مانند $"Total: {total}" مقدار متغیر را چاپ کنید.',
            'چند متغیر (Multiple Variables): می‌توان چند متغیر هم‌نوع را در یک دستور تعریف کرد: int a = 5, b = 10, c = 15;.',
            'شناسه‌ها (Identifiers): نام متغیر می‌تواند حروف، رقم و _ داشته باشد اما با رقم شروع نمی‌شود، به بزرگی و کوچکی حروف حساس است و نمی‌تواند کلمهٔ کلیدی C# باشد.',
            'قواعد نام‌گذاری: برای متغیرهای محلی camelCase مثل unitPrice و برای کلاس‌ها و متدها PascalCase مثل CalculateTotal رایج است.',
            'مثال واقعی: قیمت واحد، تعداد و نرخ مالیات را در متغیرها نگه می‌داریم و مبلغ نهایی را حساب می‌کنیم.',
            'چالش کد: نام، سن و قد خود را در سه متغیر ذخیره کنید و آن‌ها را در خروجی چاپ کنید.'
        ],
        table: {
            headers: ['موضوع', 'نمونه', 'نکته'],
            rows: [
                ['اعلان و مقداردهی', 'int count = 3;', 'نوع مشخص و مقدار اولیه'],
                ['تغییر مقدار', 'count = 5;', 'نوع باید سازگار باشد'],
                ['ثابت', 'const decimal Tax = 0.09m;', 'فقط با مقدار ثابت زمان کامپایل'],
                ['چند متغیر', 'int a = 1, b = 2;', 'هر دو از یک نوع'],
                ['نام معتبر', 'totalPrice، _count', 'شروع با حرف یا _'],
                ['نام نامعتبر', '2fast، class', 'شروع با رقم یا کلمهٔ کلیدی']
            ]
        },
        code: {
            caption: 'متغیرها و ثابت‌ها در محاسبهٔ فاکتور',
            lang: 'csharp',
            source: `using System;

class Program
{
    static void Main()
    {
        const decimal TaxRate = 0.09m;

        string product = "Notebook";
        int quantity = 3;
        decimal unitPrice = 40m;

        decimal subtotal = quantity * unitPrice;
        decimal total = subtotal * (1 + TaxRate);

        Console.WriteLine($"Product: {product}");
        Console.WriteLine($"Quantity: {quantity}");
        Console.WriteLine($"Subtotal: {subtotal:F2}");
        Console.WriteLine($"Total with tax: {total:F2}");

        int a = 5, b = 10;
        Console.WriteLine($"a + b = {a + b}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Product: Notebook
Quantity: 3
Subtotal: 120.00
Total with tax: 130.80
a + b = 15`
        },
        tip: 'برای پول و مبالغ مالی از decimal استفاده کنید، نه double. ثابت‌ها را با نام‌های معنادار و معمولاً PascalCase تعریف کنید تا در کد به‌راحتی شناخته شوند.'
    },
    {
        id: 'csharp-data-types',
        num: '7',
        title: 'C# Data Types',
        group: 'C# Variables and Data Types',
        summary: 'C# مجموعه‌ای از انواع دادهٔ مقدار (Value Type) مثل int، double، decimal، char و bool و انواع مرجع (Reference Type) مثل string و object دارد. انتخاب نوع درست روی دقت، مصرف حافظه و جلوگیری از خطا اثر می‌گذارد.',
        points: [
            'انواع صحیح: sbyte، byte، short، ushort، int، uint، long و ulong با اندازه‌های ۱ تا ۸ بایت؛ int پرکاربردترین نوع صحیح است.',
            'انواع اعشاری: float برای دقت حدود ۷ رقم، double برای دقت حدود ۱۵ رقم و decimal برای محاسبات مالی با دقت ۲۸ تا ۲۹ رقم.',
            'انواع دیگر: char برای یک کاراکتر یونیکد UTF-16، bool برای true/false و string برای متن؛ string و object از انواع مرجع‌اند.',
            'پسوندها: برای float از f مثل 3.14f، برای decimal از m مثل 19.99m و برای long از L مثل 10000000000L استفاده کنید.',
            'کلمهٔ کلیدی var: نوع متغیر محلی را از مقدار اولیه استنتاج می‌کند اما همچنان نوع آن در زمان کامپایل مشخص و ثابت است؛ var داینامیک نیست.',
            'محدودیت var: باید همراه با مقدار اولیه باشد و نمی‌تواند برای فیلد کلاس، پارامتر متد یا نوع برگشتی استفاده شود.',
            'مثال واقعی: در یک پروفایل کاربر سن را با int، قد را با double، مبلغ اشتراک را با decimal، جنسیت را با char و وضعیت دانشجو را با bool نگه می‌داریم.',
            'چالش کد: نوع مناسبی برای تعداد دانشجو، میانگین نمره، قیمت کالا و فعال‌بودن حساب انتخاب کنید و مقادیر را چاپ کنید.'
        ],
        table: {
            headers: ['نوع', 'اندازه / محدوده', 'نمونه', 'کاربرد'],
            rows: [
                ['sbyte', '۱ بایت، ۱۲۸- تا ۱۲۷', 'sbyte b = -5;', 'عدد کوچک'],
                ['byte', '۱ بایت، ۰ تا ۲۵۵', 'byte age = 25;', 'داده‌های بایتی'],
                ['short', '۲ بایت، ۳۲٬۷۶۸- تا ۳۲٬۷۶۷', 'short s = 1000;', 'عدد کوچک'],
                ['int', '۴ بایت، حدود ۲.۱ میلیارد', 'int count = 100;', 'شمارش و اعداد معمول'],
                ['long', '۸ بایت، حدود ۹.۲e۱۸', 'long big = 9000000000L;', 'اعداد خیلی بزرگ'],
                ['float', '۴ بایت، حدود ۷ رقم دقت', 'float f = 1.5f;', 'گرافیک و علوم'],
                ['double', '۸ بایت، حدود ۱۵ رقم دقت', 'double d = 1.78;', 'محاسبات علمی'],
                ['decimal', '۱۶ بایت، ۲۸ تا ۲۹ رقم دقت', 'decimal p = 19.99m;', 'مالی و پول'],
                ['char', '۲ بایت (UTF-16)', "char c = 'A';", 'یک کاراکتر'],
                ['bool', 'true یا false', 'bool ok = true;', 'وضعیت'],
                ['string', 'نوع مرجع، تغییرناپذیر', 'string name = "Ali";', 'متن'],
                ['object', 'نوع مرجع پایه', 'object value = 42;', 'هر نوعی']
            ]
        },
        code: {
            caption: 'انواع داده و var در یک پروفایل ساده',
            lang: 'csharp',
            source: `using System;

class Program
{
    static void Main()
    {
        int age = 25;
        double height = 1.78;
        decimal price = 19.99m;
        char grade = 'A';
        bool isStudent = true;
        string name = "Nima";

        var city = "Tehran"; // نوع استنتاج‌شده: string

        Console.WriteLine($"Name: {name}, Age: {age}");
        Console.WriteLine($"Height: {height} m, City: {city}");
        Console.WriteLine($"Price: {price}, Grade: {grade}, Student: {isStudent}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Name: Nima, Age: 25
Height: 1.78 m, City: Tehran
Price: 19.99, Grade: A, Student: True`
        },
        tip: 'برای محاسبات دقیق پولی decimal و برای محاسبات علمی double را انتخاب کنید. var فقط کوتاه‌نویسی برای استنتاج نوع است و انعطاف نوعی مانند dynamic یا object ایجاد نمی‌کند.'
    },
    {
        id: 'csharp-type-casting',
        num: '8',
        title: 'C# Type Casting',
        group: 'C# Variables and Data Types',
        summary: 'تبدیل نوع (Type Casting) یعنی تغییر نوع یک مقدار. تبدیل گسترش‌دهنده مثل int به double خودکار انجام می‌شود اما تبدیل محدودکننده مثل double به int باید صریح باشد و مقدار اعشاری را حذف می‌کند. برای تبدیل رشته به عدد از Parse و TryParse و برای تبدیل‌های ایمن‌تر از Convert استفاده می‌کنیم.',
        points: [
            'تبدیل ضمنی (Implicit): وقتی مقصد ظرفیت بیشتری دارد، خودکار انجام می‌شود؛ مثل int به long یا double.',
            'تبدیل صریح (Explicit Cast): با (int)price انجام می‌شود؛ بخش اعشاری حذف می‌شود و گرد نمی‌شود.',
            'محدوده‌یابی: اگر مقدار مبدأ در محدودهٔ نوع مقصد نباشد، تبدیل صریح می‌تواند نتیجهٔ اشتباه یا سرریز بدهد؛ در کد حساس از checked استفاده کنید.',
            'کلاس Convert: متدهایی مثل Convert.ToInt32، Convert.ToDouble و Convert.ToString گزینه‌های تبدیل را ارائه می‌دهند؛ Convert.ToInt32 برای double گرد کردن به نزدیک‌ترین عدد صحیح (با گرد کردن بانکی) دارد.',
            'تبدیل رشته به عدد: int.Parse در ورودی نامعتبر استثنا پرتاب می‌کند اما int.TryParse مقدار false برمی‌گرداند و برای ورودی کاربر امن‌تر است.',
            'تبدیل عدد به رشته: ToString() یا String Interpolation؛ تبدیل کاراکتر به عدد کد یونیکد آن را می‌دهد: (int)\'A\' برابر ۶۵ است.',
            'تبدیل رشته به کاراکتر: char.Parse یا TryParse؛ برای یک کاراکتر تک‌نویسه‌ای استفاده می‌شود.',
            'چالش کد: یک قیمت اعشاری را به int تبدیل کنید، یک رشتهٔ عددی را با TryParse بخوانید و نتیجه را چاپ کنید.'
        ],
        table: {
            headers: ['تبدیل', 'نمونه', 'رفتار'],
            rows: [
                ['ضمنی', 'int n = 10; double d = n;', 'خودکار و بدون از دست رفتن مقدار'],
                ['صریح', 'double p = 9.78; int n = (int)p;', 'حذف بخش اعشاری: ۹'],
                ['Convert', 'Convert.ToInt32(9.6)', 'گرد کردن به ۱۰'],
                ['Parse', 'int.Parse("42")', 'استثنا در ورودی نامعتبر'],
                ['TryParse', 'int.TryParse("abc", out int x)', 'برگرداندن false و x = 0'],
                ['عدد به رشته', '42.ToString()', 'تبدیل به "42"'],
                ['کاراکتر به عدد', "(int)'A'", 'کد یونیکد: ۶۵']
            ]
        },
        code: {
            caption: 'تبدیل‌های ضمنی، صریح و ایمن',
            lang: 'csharp',
            source: `using System;

class Program
{
    static void Main()
    {
        int whole = 10;
        double widened = whole;
        double price = 9.78;
        int truncated = (int)price;

        string text = "42";
        int parsed = int.Parse(text);

        bool ok = int.TryParse("abc", out int invalid);

        Console.WriteLine($"Widened: {widened}");
        Console.WriteLine($"Truncated: {truncated}");
        Console.WriteLine($"Parsed: {parsed + 8}");
        Console.WriteLine($"TryParse: {ok}, value: {invalid}");
        Console.WriteLine($"Char code: {(int)'A'}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Widened: 10
Truncated: 9
Parsed: 50
TryParse: False, value: 0
Char code: 65`
        },
        tip: 'برای ورودی کاربر همیشه TryParse را ترجیح دهید چون استثنا پرتاب نمی‌کند. به یاد داشته باشید (int)9.78 برابر 9 است و گرد کردن نمی‌شود؛ اگر گرد کردن می‌خواهید از Math.Round یا Convert استفاده کنید.'
    },
    {
        id: 'csharp-user-input',
        num: '9',
        title: 'C# User Input',
        group: 'C# Variables and Data Types',
        summary: 'برای خواندن ورودی کاربر در برنامهٔ کنسول از Console.ReadLine استفاده می‌کنیم که همیشه یک رشته برمی‌گرداند. برای عدد باید رشته را با int.Parse یا بهتر از آن int.TryParse تبدیل کنیم و مقدار null یا نامعتبر را بررسی کنیم.',
        points: [
            'خواندن متن: string name = Console.ReadLine(); یک خط کامل را تا فشردن Enter می‌خواند.',
            'مقدار null: اگر ورودی به پایان برسد ReadLine ممکن است null برگرداند؛ با عملگر ?? مقدار پیش‌فرض بدهید یا null را بررسی کنید.',
            'خواندن عدد: Console.ReadLine عدد را به رشته تبدیل می‌کند؛ از int.TryParse برای خواندن امن استفاده کنید.',
            'ورودی نامعتبر: اگر TryParse مقدار false برگرداند، برنامه را با پیام مناسب متوقف کنید یا دوباره از کاربر بپرسید.',
            'خواندن کاراکتر یا کلید: Console.ReadKey یک کلید را بدون نیاز به Enter می‌خواند و برای منوها و مکث پایان برنامه کاربرد دارد.',
            'پاک‌کردن یا خواندن چند خط: می‌توانید ReadLine را در حلقه یا متدهای کمکی قرار دهید؛ Console.Read برای خواندن کد عددی یک کاراکتر است.',
            'نمونهٔ واقعی: برنامه نام و سن کاربر را می‌گیرد و سن سال بعد او را نمایش می‌دهد.',
            'نکته: هرگز به ورودی کاربر اعتماد نکنید و همیشه محدودهٔ مجاز و قالب آن را بررسی کنید.'
        ],
        table: {
            headers: ['متد', 'خروجی', 'کاربرد'],
            rows: [
                ['Console.ReadLine()', 'string', 'خواندن یک خط کامل'],
                ['Console.Read()', 'int', 'کد عددی یک کاراکتر'],
                ['Console.ReadKey()', 'ConsoleKeyInfo', 'خواندن یک کلید'],
                ['int.TryParse', 'bool', 'تبدیل امن رشته به عدد'],
                ['Convert.ToInt32', 'int', 'تبدیل با پرتاب استثنا در خطا'],
                ['string.IsNullOrWhiteSpace', 'bool', 'بررسی خالی یا فقط فاصله بودن']
            ]
        },
        code: {
            caption: 'خواندن نام و سن با اعتبارسنجی',
            lang: 'csharp',
            source: `using System;

class Program
{
    static void Main()
    {
        Console.Write("Enter your name: ");
        string name = Console.ReadLine() ?? "Guest";
        if (string.IsNullOrWhiteSpace(name))
        {
            name = "Guest";
        }

        Console.Write("Enter your age: ");
        string ageText = Console.ReadLine();

        if (!int.TryParse(ageText, out int age) || age < 0)
        {
            Console.WriteLine("Invalid age.");
            return;
        }

        Console.WriteLine($"Hello, {name}! Next year you will be {age + 1}.");
    }
}`
        },
        extra: {
            caption: 'نمونهٔ تعامل (ورودی کاربر: Sara و 24)',
            lang: 'text',
            source: `Enter your name: Sara
Enter your age: 24
Hello, Sara! Next year you will be 25.`
        },
        tip: 'ReadLine همیشه رشته برمی‌گرداند؛ حتی اگر کاربر عدد وارد کند. برای برنامه‌های واقعی تبدیل و اعتبارسنجی را در یک متد کمکی جمع کنید تا تکرار نشود.'
    },
    {
        id: 'csharp-operators',
        num: '10',
        title: 'C# Operators',
        group: 'C# Variables and Data Types',
        summary: 'عملگرها در C# برای محاسبهٔ ریاضی، انتساب مقدار، مقایسه و ترکیب شرط‌های منطقی استفاده می‌شوند. اولویت عملگرها تعیین می‌کند کدام بخش عبارت زودتر ارزیابی شود و پرانتز همیشه می‌تواند ترتیب را روشن کند.',
        points: [
            'حسابی (Arithmetic): +، -، *، / و %؛ تقسیم دو عدد صحیح بخش اعشاری را حذف می‌کند و % باقی‌مانده است.',
            'انتساب (Assignment): = و عملگرهای مرکب +=، -=، *=، /= و %= مقدار را به‌روزرسانی می‌کنند.',
            'افزایش و کاهش: ++ و -- مقدار را یک واحد زیاد یا کم می‌کنند؛ شکل پیشوندی و پسوندی در عبارات تفاوت دارند.',
            'مقایسه (Comparison): ==، !=، <، >، <= و >= نتیجهٔ bool می‌دهند؛ برای مقایسهٔ رشته‌ها از == یا Equals استفاده کنید.',
            'منطقی (Logical): && برای «و»، || برای «یا» و ! برای «نه»؛ عملگرهای && و || ارزیابی کوتاه‌مداری دارند.',
            'تقسیم صحیح: 17 / 5 برابر 3 است؛ برای نتیجهٔ اعشاری یکی از عملگرها را double کنید: 17.0 / 5.',
            'اولویت (Precedence): پرانتز بالاترین اولویت را دارد، سپس عملگرهای یکانی، ضرب و تقسیم، جمع و تفریق، مقایسه، &&، || و در نهایت انتساب.',
            'چالش کد: قیمت ۸۰ هزار تومان با تخفیف ۱۵ درصد و مالیات ۹ درصد را محاسبه و چاپ کنید.'
        ],
        table: {
            headers: ['اولویت', 'عملگرها', 'نمونه'],
            rows: [
                ['بالاتر', '()', '(a + b) * c'],
                ['یکانی', '++ -- !', '!isReady'],
                ['ضرب و تقسیم', '* / %', 'a % b'],
                ['جمع و تفریق', '+ -', 'a + b'],
                ['مقایسه', '< <= > >=', 'age >= 18'],
                ['برابری', '== !=', 'name == "Ali"'],
                ['منطقی AND', '&&', 'a > 0 && a < 10'],
                ['منطقی OR', '||', 'a < 0 || a > 10'],
                ['انتساب', '= += -= *= /=', 'total += price']
            ]
        },
        code: {
            caption: 'عملگرهای حساب، مقایسه و منطقی',
            lang: 'csharp',
            source: `using System;

class Program
{
    static void Main()
    {
        int a = 17, b = 5;

        Console.WriteLine($"a + b = {a + b}");
        Console.WriteLine($"a / b = {a / b}");
        Console.WriteLine($"a % b = {a % b}");

        double x = 17.0 / 5;
        Console.WriteLine($"x = {x:F2}");

        int score = 10;
        score += 5;
        bool passed = score >= 15 && score <= 20;

        Console.WriteLine($"Score: {score}, passed: {passed}");
        Console.WriteLine($"Not passed: {!passed}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `a + b = 22
a / b = 3
a % b = 2
x = 3.40
Score: 15, passed: True
Not passed: False`
        },
        tip: 'برای جلوگیری از ابهام از پرانتز استفاده کنید. عملگر && اگر سمت چپ false باشد سمت راست را ارزیابی نمی‌کند و || اگر سمت چپ true باشد کوتاه می‌شود؛ این ویژگی برای بررسی null قبل از دسترسی به عضو مفید است.'
    },
    {
        id: 'csharp-math',
        num: '11',
        title: 'C# Math',
        group: 'C# Variables and Data Types',
        summary: 'کلاس ایستای Math توابع ریاضی پرکاربرد مثل قدر مطلق، توان، جذر، گرد کردن، بیشینه و کمینه را فراهم می‌کند. برای استفاده از آن نیازی به ساخت شیء نیست چون متدها و ثابت‌های آن static هستند.',
        points: [
            'قدر مطلق و مقایسه: Math.Abs عدد را بدون علامت برمی‌گرداند و Math.Max و Math.Min بزرگ‌تر و کوچک‌تر را انتخاب می‌کنند.',
            'توان و جذر: Math.Pow(base, exponent) و Math.Sqrt(x) روی double کار می‌کنند؛ Math.Sqrt عدد منفی NaN برمی‌گرداند.',
            'گرد کردن: Math.Round، Math.Floor و Math.Ceiling به ترتیب نزدیک‌ترین، پایین‌ترین و بالاترین عدد صحیح را می‌دهند.',
            'گرد کردن دقیق: Math.Round با دو پارامتر تعداد رقم اعشار را مشخص می‌کند و به‌صورت پیش‌فرض از گرد کردن بانکی (ToEven) استفاده می‌کند.',
            'محدوده: Math.Clamp(value, min, max) مقدار را در بازهٔ مشخص نگه می‌دارد و در بازی و UI پرکاربرد است.',
            'ثابت‌ها و تقسیم: Math.PI و Math.E در دسترس‌اند و Math.DivRem خارج‌قسمت و باقی‌مانده را همزمان برمی‌گرداند.',
            'نکتهٔ دقت: خروجی Math روی double است؛ برای محاسبات پولی از decimal و متدهای decimal استفاده کنید.',
            'چالش کد: مساحت دایره‌ای به شعاع ۵ و hypotenuse مثلثی با اضلاع ۳ و ۴ را حساب کنید.'
        ],
        table: {
            headers: ['متد', 'کار', 'مثال'],
            rows: [
                ['Math.Abs(x)', 'قدر مطلق', 'Math.Abs(-15) = 15'],
                ['Math.Max / Min', 'بیشینه / کمینه', 'Math.Max(8, 12) = 12'],
                ['Math.Pow(x, y)', 'توان', 'Math.Pow(2, 10) = 1024'],
                ['Math.Sqrt(x)', 'جذر', 'Math.Sqrt(144) = 12'],
                ['Math.Round(x, n)', 'گرد کردن', 'Math.Round(3.14159, 2) = 3.14'],
                ['Math.Floor / Ceiling', 'پایین / بالا', 'Floor(3.9) = 3، Ceiling(3.1) = 4'],
                ['Math.Clamp', 'محدود کردن به بازه', 'Clamp(25, 0, 100) = 25'],
                ['Math.DivRem', 'تقسیم + باقی‌مانده', 'DivRem(17, 5) = 3، remainder 2']
            ]
        },
        code: {
            caption: 'استفاده از متدهای کلاس Math',
            lang: 'csharp',
            source: `using System;

class Program
{
    static void Main()
    {
        Console.WriteLine($"Abs: {Math.Abs(-15)}");
        Console.WriteLine($"Max: {Math.Max(8, 12)}");
        Console.WriteLine($"Pow: {Math.Pow(2, 10)}");
        Console.WriteLine($"Sqrt: {Math.Sqrt(144)}");
        Console.WriteLine($"Round: {Math.Round(3.14159, 2)}");
        Console.WriteLine($"Floor: {Math.Floor(3.9)}, Ceiling: {Math.Ceiling(3.1)}");
        Console.WriteLine($"Clamp: {Math.Clamp(25, 0, 100)}");

        int quotient = Math.DivRem(17, 5, out int remainder);
        Console.WriteLine($"DivRem: {quotient} remainder {remainder}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Abs: 15
Max: 12
Pow: 1024
Sqrt: 12
Round: 3.14
Floor: 3, Ceiling: 4
Clamp: 25
DivRem: 3 remainder 2`
        },
        tip: 'خروجی Math.Pow و Math.Sqrt همیشه double است؛ در صورت نیاز آن را صریح به نوع دیگری تبدیل کنید. برای گرد کردن نیمه‌به‌بالا (مثل روش مدرسه) MidpointRounding.AwayFromZero را مشخص کنید.'
    },
    {
        id: 'csharp-strings',
        num: '12',
        title: 'C# Strings',
        group: 'C# Variables and Data Types',
        summary: 'رشته‌ها در C# از نوع string هستند، تغییرناپذیر (Immutable) محسوب می‌شوند و در حافظه به شکل مجموعه‌ای از کاراکترهای UTF-16 نگه داشته می‌شوند. C# امکانات غنی برای اتصال، فرمت‌دهی، دسترسی به کاراکترها، جستجو و پردازش رشته‌ها دارد.',
        points: [
            'رشته‌ها (Strings): با رشتهٔ لفظی داخل "..." تعریف می‌شوند؛ string تغییرناپذیر است یعنی هر عملیات رشتهٔ جدیدی می‌سازد.',
            'اتصال (Concatenation): با + یا string.Concat می‌توان رشته‌ها را به هم چسباند: "Hello " + name.',
            'درون‌یابی (Interpolation): با $ قبل از رشته و {} مقدار متغیر یا عبارت را داخل متن قرار دهید: $"Age: {age}".',
            'دسترسی (Access Strings): Length طول را می‌دهد، text[i] کاراکتر i-ام را، Substring بخشی از رشته را و IndexOf محل اولین وقوع را برمی‌گرداند.',
            'رشتهٔ Verbatim و کاراکترهای ویژه: @"..." بک‌اسلش را عادی می‌خواند؛ در رشته‌های معمولی از \\n، \\t، \\"، \\\\ و \\u برای کاراکترهای ویژه استفاده می‌شود.',
            'متدهای رشته (String Methods): ToUpper، ToLower، Trim، Replace، Contains، StartsWith، EndsWith، Split، Join، IsNullOrEmpty و IsNullOrWhiteSpace.',
            'StringBuilder: برای اتصال و تغییر در حلقه‌ها از System.Text.StringBuilder استفاده کنید تا از ساخت مکرر رشته‌ها جلوگیری شود.',
            'چالش کد: یک جمله را Trim کنید، تعداد کلمات آن را بشمارید و نسخهٔ حروف بزرگ آن را چاپ کنید.'
        ],
        table: {
            headers: ['عملیات', 'نمونه', 'نتیجه'],
            rows: [
                ['طول', '"Book".Length', '4'],
                ['در دسترس', '"C#"[0]', "'C'"],
                ['اتصال', '"C" + "#"', '"C#"'],
                ['درون‌یابی', '$"Hi {name}"', 'متن با مقدار متغیر'],
                ['Trim / Upper', '"  hi  ".Trim().ToUpper()', '"HI"'],
                ['Replace', '"red".Replace("r", "b")', '"bed"'],
                ['Split / Join', '"a,b".Split(\',\')', 'آرایه و اتصال دوباره'],
                ['بررسی خالی', 'string.IsNullOrWhiteSpace(s)', 'true یا false']
            ]
        },
        code: {
            caption: 'کار با رشته‌ها، متدها و StringBuilder',
            lang: 'csharp',
            source: `using System;
using System.Text;

class Program
{
    static void Main()
    {
        string name = "  C# Learner  ";
        string clean = name.Trim();
        bool hasCSharp = clean.Contains("C#");

        Console.WriteLine($"Clean: '{clean}'");
        Console.WriteLine($"Upper: {clean.ToUpper()}");
        Console.WriteLine($"Length: {clean.Length}, First: {clean[0]}");
        Console.WriteLine($"Contains C#: {hasCSharp}");
        Console.WriteLine($"Replace: {clean.Replace("Learner", "Developer")}");

        string[] parts = "red,green,blue".Split(',');
        Console.WriteLine($"Parts: {parts.Length}, Join: {string.Join(" | ", parts)}");

        string message = $"Hello, {clean}!";
        Console.WriteLine(message);

        string path = @"C:\\temp\\notes.txt";
        Console.WriteLine($"Path: {path}");

        StringBuilder sb = new StringBuilder();
        for (int i = 1; i <= 3; i++)
        {
            sb.Append(i).Append(' ');
        }
        Console.WriteLine($"Builder: {sb.ToString().Trim()}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Clean: 'C# Learner'
Upper: C# LEARNER
Length: 10, First: C
Contains C#: True
Replace: C# Developer
Parts: 3, Join: red | green | blue
Hello, C# Learner!
Path: C:\\temp\\notes.txt
Builder: 1 2 3`
        },
        tip: 'رشته‌ها در C# تغییرناپذیر هستند؛ متدهایی مثل Replace یا Trim رشتهٔ اصلی را تغییر نمی‌دهند و مقدار جدید بازمی‌گردانند. در حلقه‌هایی که رشته را چندین بار به هم می‌چسبانید StringBuilder سریع‌تر و کم‌مصرف‌تر است.'
    },
    {
        id: 'csharp-booleans',
        num: '13',
        title: 'C# Booleans',
        group: 'C# Variables and Data Types',
        summary: 'نوع bool فقط دو مقدار true و false دارد و برای تصمیم‌گیری، شرط حلقه‌ها و نمایش وضعیت‌ها استفاده می‌شود. نتیجهٔ عملگرهای مقایسه و منطقی همیشه bool است و در دستورهای شرطی می‌توان از آن‌ها مستقیماً استفاده کرد.',
        points: [
            'مقادیر بولی: bool isActive = true; یا bool hasError = false;؛ true و false کلمات کلیدی هستند و باید با حروف کوچک نوشته شوند.',
            'ساخت از مقایسه: هر مقایسه مثل age >= 18 یک مقدار bool تولید می‌کند و می‌توان آن را در متغیر ذخیره کرد.',
            'عملگرهای منطقی: && (و)، || (یا) و ! (نه) شرط‌ها را ترکیب یا معکوس می‌کنند و ارزیابی کوتاه‌مداری دارند.',
            'تبدیل به bool: bool.Parse("True") یا Convert.ToBoolean مقدار متنی را تبدیل می‌کند؛ در ورودی کاربر بهتر است مقدار را بررسی و TryParse کنید.',
            'خوانایی: به‌جای if (isReady == true) کافی است if (isReady) بنویسید و برای منفی از if (!isReady) استفاده کنید.',
            'نکته: عملگرهای & و | روی bool ارزیابی هر دو طرف را انجام می‌دهند اما && و || در صورت امکان طرف دوم را ارزیابی نمی‌کنند.',
            'چالش کد: بررسی کنید آیا عددی بین ۱ تا ۱۰۰ است و زوج است یا نه، و نتیجه را در دو متغیر bool ذخیره کنید.'
        ],
        table: {
            headers: ['عبارت', 'نتیجه', 'توضیح'],
            rows: [
                ['true && false', 'false', 'هر دو باید true باشند'],
                ['true || false', 'true', 'حداقل یکی true باشد'],
                ['!true', 'false', 'نقیض مقدار'],
                ['5 > 3', 'true', 'مقایسه'],
                ['5 == 5', 'true', 'برابری'],
                ['5 != 5', 'false', 'نابرابری']
            ]
        },
        code: {
            caption: 'متغیرها و عملگرهای بولی',
            lang: 'csharp',
            source: `using System;

class Program
{
    static void Main()
    {
        bool isLoggedIn = true;
        bool hasSubscription = false;

        Console.WriteLine($"Access: {isLoggedIn && hasSubscription}");
        Console.WriteLine($"Trial: {isLoggedIn || hasSubscription}");
        Console.WriteLine($"Blocked: {!isLoggedIn}");

        int age = 20;
        bool isAdult = age >= 18;
        Console.WriteLine($"Adult: {isAdult}");

        bool fromText = bool.Parse("True");
        Console.WriteLine($"Parsed: {fromText}");

        bool nonShortCircuit = true & false;
        Console.WriteLine($"Non-short-circuit: {nonShortCircuit}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Access: False
Trial: True
Blocked: False
Adult: True
Parsed: True
Non-short-circuit: False`
        },
        tip: 'در شرط‌ها از نوشتن if (flag == true) پرهیز کنید؛ مستقیم if (flag) روشن‌تر است. برای بررسی امن یک شیء قبل از استفاده، شرط‌های && و || را به‌ترتیب درست بچینید تا ارزیابی کوتاه‌مداری از خطا جلوگیری کند.'
    }
);
