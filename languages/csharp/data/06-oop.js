COURSE_LESSONS.push(
    {
        id: 'csharp-oop',
        num: '25',
        title: 'C# OOP',
        group: 'C# Object-Oriented Programming',
        summary: 'برنامه‌نویسی شیءگرا (OOP) روشی برای سازمان‌دهی برنامه حول محور اشیاء است؛ هر شیء داده‌ها (وضعیت) و رفتار (متدها) را با هم نگه می‌دارد. C# زبانی کامل شیءگراست و چهار ستون اصلی OOP یعنی کپسوله‌سازی، وراثت، چندریختی و انتزاع را پشتیبانی می‌کند.',
        points: [
            'کلاس و شیء: کلاس نقشهٔ ساخت یک نوع داده است و شیء نمونه‌ای واقعی از آن کلاس در حافظه.',
            'کپسوله‌سازی (Encapsulation): جزئیات داخلی کلاس پنهان می‌شود و فقط از طریق اعضای عمومی کنترل‌شده (متد یا Property) در دسترس قرار می‌گیرد.',
            'وراثت (Inheritance): کلاس جدید می‌تواند از کلاس موجود ارث ببرد و اعضای آن را بازاستفاده یا بازنویسی کند.',
            'چندریختی (Polymorphism): یک متد یا نوع می‌تواند در کلاس‌های مختلف رفتار متفاوت داشته باشد و کامپایلر بر اساس شیء واقعی آن را انتخاب کند.',
            'انتزاع (Abstraction): با کلاس‌های abstract و interface فقط قرارداد لازم را نشان می‌دهیم و پیاده‌سازی جزئیات را به کلاس‌های خاص می‌سپاریم.',
            'مزایا: کد ماژولار، قابل نگهداری‌تر، قابل تست‌تر و نزدیک‌تر به مدل‌سازی مسائل دنیای واقعی.',
            'مثال واقعی: کلاس BankAccount وضعیت حساب و عملیات واریز و برداشت را با هم مدیریت می‌کند و جزئیات موجودی را پنهان نگه می‌دارد.'
        ],
        table: {
            headers: ['ستون', 'هدف', 'ابزار در C#'],
            rows: [
                ['کپسوله‌سازی', 'پنهان‌کردن جزئیات و محافظت از داده', 'private، public، Property'],
                ['وراثت', 'بازاستفاده از کد و ایجاد سلسله‌مراتب', ':، base، virtual/override'],
                ['چندریختی', 'رفتار واحد با پیاده‌سازی‌های متفاوت', 'virtual/override، interface'],
                ['انتزاع', 'نمایش قرارداد بدون جزئیات پیاده‌سازی', 'abstract class، interface']
            ]
        },
        code: {
            caption: 'کپسوله‌سازی در یک کلاس حساب بانکی',
            lang: 'csharp',
            source: `using System;

class BankAccount
{
    public string Owner { get; }
    private decimal balance;

    public BankAccount(string owner, decimal initialBalance)
    {
        Owner = owner;
        balance = initialBalance;
    }

    public void Deposit(decimal amount)
    {
        if (amount > 0) balance += amount;
    }

    public bool Withdraw(decimal amount)
    {
        if (amount > 0 && amount <= balance)
        {
            balance -= amount;
            return true;
        }
        return false;
    }

    public decimal Balance => balance;
}

class Program
{
    static void Main()
    {
        BankAccount account = new BankAccount("Sara", 500m);
        account.Deposit(150m);
        bool ok = account.Withdraw(200m);

        Console.WriteLine($"Owner: {account.Owner}, Balance: {account.Balance:F2}, Withdraw ok: {ok}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Owner: Sara, Balance: 450.00, Withdraw ok: True`
        },
        tip: 'فیلدهای داخلی کلاس را تا حد امکان private نگه دارید و فقط رفتار لازم را عمومی کنید. کپسوله‌سازی خوب باعث می‌شود تغییر پیاده‌سازی داخلی بدون شکستن کد کاربران کلاس ممکن باشد.'
    },
    {
        id: 'csharp-classes-objects',
        num: '26',
        title: 'C# Classes/Objects',
        group: 'C# Object-Oriented Programming',
        summary: 'کلاس (Class) ساختاری برای تعریف فیلدها و متدهای یک نوع داده است و شیء (Object) نمونهٔ ساخته‌شده از آن کلاس با عملگر new است. هر شیء نمونهٔ مستقلی از داده‌های خود دارد اما متدهای کلاس را به اشتراک می‌گذارد.',
        points: [
            'تعریف کلاس: با class Name { ... } انجام می‌شود و می‌تواند فیلد (داده) و متد (رفتار) داشته باشد.',
            'ساخت شیء: Person p = new Person(); حافظهٔ شیء را روی heap تخصیص می‌دهد و متغیر p به آن ارجاع می‌دهد.',
            'دسترسی به اعضا: با نقطه انجام می‌شود؛ مثل p.Name برای فیلد یا p.Introduce() برای متد.',
            'شیءهای چندگانه (Multiple Objects): هر new شیء مستقل می‌سازد؛ تغییر مقدار یکی روی دیگری اثر ندارد مگر متغیر دیگری به همان شیء ارجاع دهد.',
            'مقداردهی اولیه: با Object Initializer می‌توان فیلدها یا Propertyهای عمومی را هنگام ساخت مقداردهی کرد: new Person { Name = "Ali", Age = 30 }.',
            'نوع مرجع: متغیرهای کلاس مرجع هستند؛ انتساب b = a فقط آدرس شیء را کپی می‌کند نه خود شیء را.',
            'مقدار null: متغیر کلاس می‌تواند null باشد و دسترسی به عضو روی آن NullReferenceException می‌دهد؛ پس قبل از استفاده بررسی کنید.',
            'چالش کد: کلاس Book با عنوان، نویسنده و متدی برای چاپ معرفی بسازید و دو کتاب متفاوت ایجاد کنید.'
        ],
        table: {
            headers: ['مفهوم', 'نمونه', 'توضیح'],
            rows: [
                ['تعریف کلاس', 'class Person { ... }', 'نقشهٔ نوع داده'],
                ['ساخت شیء', 'new Person()', 'تخصیص نمونهٔ جدید'],
                ['فیلد', 'public string Name;', 'دادهٔ هر شیء'],
                ['متد', 'public void Greet() { ... }', 'رفتار هر شیء'],
                ['شیء مستقل', 'p1، p2', 'داده‌های جداگانه'],
                ['ارجاع مشترک', 'Person p3 = p2;', 'هر دو به یک شیء اشاره می‌کنند'],
                ['مقدار null', 'Person p = null;', 'بدون شیء؛ باید بررسی شود']
            ]
        },
        code: {
            caption: 'تعریف کلاس، چند شیء و رفتار ارجاع',
            lang: 'csharp',
            source: `using System;

class Person
{
    public string Name = "";
    public int Age;

    public void Introduce()
    {
        Console.WriteLine($"I am {Name}, {Age} years old.");
    }
}

class Program
{
    static void Main()
    {
        Person p1 = new Person();
        p1.Name = "Ali";
        p1.Age = 30;

        Person p2 = new Person { Name = "Sara", Age = 25 };

        p1.Introduce();
        p2.Introduce();

        p1.Age = 31;
        Console.WriteLine($"p1: {p1.Age}, p2: {p2.Age}");

        Person p3 = p2;
        p3.Name = "Nima";
        Console.WriteLine($"p2 after p3 change: {p2.Name}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `I am Ali, 30 years old.
I am Sara, 25 years old.
p1: 31, p2: 25
p2 after p3 change: Nima`
        },
        tip: 'وقتی دو متغیر از نوع کلاس به یک شیء اشاره می‌کنند، تغییر از طریق یکی روی دیگری هم دیده می‌شود. اگر کپی مستقل می‌خواهید باید شیء جدید بسازید و مقادیر را کپی کنید.'
    },
    {
        id: 'csharp-class-members',
        num: '27',
        title: 'C# Class Members',
        group: 'C# Object-Oriented Programming',
        summary: 'اعضای کلاس شامل فیلدها، متدها، Propertyها، سازنده‌ها، ثابت‌ها و اعضای static هستند که وضعیت و رفتار شیء را تعریف می‌کنند. هر عضو سطح دسترسی و قواعد عمر مخصوص خود را دارد.',
        points: [
            'فیلدها (Fields): متغیرهای سطح کلاس که وضعیت هر شیء را نگه می‌دارند؛ اگر مقدار اولیه نگیرند مقدار پیش‌فرض نوع خود را دارند.',
            'متدها (Methods): رفتار کلاس را تعریف می‌کنند و به فیلدها و Propertyها دسترسی دارند.',
            'Propertyها: واسطهٔ کنترل‌شده برای خواندن یا نوشتن فیلدها هستند و با get و set تعریف می‌شوند.',
            'سازنده‌ها (Constructors): هنگام ساخت شیء اجرا می‌شوند و مسئول مقداردهی اولیه هستند.',
            'ثابت‌ها و readonly: const مربوط به کلاس و مقدار زمان کامپایل است؛ readonly فقط در تعریف یا سازنده مقدار می‌گیرد و به هر شیء تعلق دارد.',
            'اعضای static: بین همهٔ اشیاء مشترک‌اند و با نام کلاس دسترسی می‌یابند.',
            'سطح دسترسی پیش‌فرض: اعضای کلاس به‌صورت پیش‌فرض private هستند؛ برای دسترسی بیرونی باید public یا در سطح مناسب تعریف شوند.',
            'چالش کد: کلاسی برای دانشجو با شمارهٔ ثابت، نام، میانگین و متدی برای نمایش وضعیت قبولی بسازید.'
        ],
        table: {
            headers: ['عضو', 'نوع', 'تعلق / عمر'],
            rows: [
                ['فیلد', 'متغیر', 'هر شیء تا زنده بودن شیء'],
                ['متد', 'رفتار', 'کد مشترک، اجرا روی شیء'],
                ['Property', 'دسترسی‌دهنده', 'پوشش‌دهندهٔ فیلد یا محاسبه'],
                ['سازنده', 'متد ویژه', 'هنگام new اجرا می‌شود'],
                ['const', 'ثابت', 'زمان کامپایل، وابسته به کلاس'],
                ['readonly', 'فیلد', 'هر شیء، تنظیم در سازنده'],
                ['static field', 'فیلد مشترک', 'تا پایان برنامه']
            ]
        },
        code: {
            caption: 'اعضای مختلف یک کلاس محصول',
            lang: 'csharp',
            source: `using System;

class Product
{
    public const string Category = "Electronics";

    private readonly string code;

    public string Name { get; set; }

    public decimal Price { get; private set; }

    public Product(string code, string name, decimal price)
    {
        this.code = code;
        Name = name;
        Price = price;
    }

    public string Label()
    {
        return $"{code} - {Name} ({Price:F2})";
    }
}

class Program
{
    static void Main()
    {
        Product product = new Product("P-100", "Keyboard", 75m);
        product.Name = "Mechanical Keyboard";

        Console.WriteLine(product.Label());
        Console.WriteLine(Product.Category);
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `P-100 - Mechanical Keyboard (75.00)
Electronics`
        },
        tip: 'فیلدها را تا حد امکان private کنید و دسترسی را از طریق Property یا متد کنترل‌شده بدهید. const را برای مقادیر ثابت و عمومی مثل نام دسته و readonly را برای شناسه‌هایی که در زمان اجرا در سازنده تعیین می‌شوند به کار ببرید.'
    },
    {
        id: 'csharp-constructors',
        num: '28',
        title: 'C# Constructors',
        group: 'C# Object-Oriented Programming',
        summary: 'سازنده (Constructor) متد ویژه‌ای هم‌نام با کلاس است که هنگام ساخت شیء با new اجرا می‌شود و مقدار اولیه را تنظیم می‌کند. سازنده‌ها نوع برگشتی ندارند و می‌توانند چند نسخه (Overload) یا زنجیره‌ای با this() باشند.',
        points: [
            'سازندهٔ پیش‌فرض: اگر هیچ سازنده‌ای تعریف نکنید، C# یک سازندهٔ بدون پارامتر می‌سازد؛ به محض تعریف سازندهٔ دیگر، این پیش‌فرض حذف می‌شود.',
            'سازندهٔ پارامتری: پارامترها را می‌گیرد و فیلدها یا Propertyها را مقداردهی می‌کند؛ نام آن دقیقاً همان نام کلاس است.',
            'چند سازنده: می‌توان چند سازنده با تعداد یا نوع پارامتر متفاوت داشت تا شیء به شکل‌های مختلف ساخته شود.',
            'زنجیره‌سازی با this(): یک سازنده می‌تواند با : this(...) سازندهٔ دیگر همان کلاس را صدا بزند تا مقداردهی تکراری نشود.',
            'پارامتر اختیاری: می‌توان سازنده‌ای با پارامتر پیش‌فرض تعریف کرد اما در صورت ترکیب با Overload باید مراقب ابهام فراخوانی بود.',
            'سازندهٔ static: یک بار و پیش از اولین استفاده از کلاس اجرا می‌شود، پارامتر ندارد و برای مقداردهی فیلدهای static مناسب است.',
            'سازندهٔ خصوصی: اگر private باشد فقط داخل خود کلاس می‌تواند شیء بسازد؛ برای الگوهای Singleton یا متدهای کارخانه کاربرد دارد.',
            'چالش کد: کلاس Rectangle با سازنده‌های بدون پارامتر، یک پارامتری (مربع) و دو پارامتری بسازید و مساحت هر سه را چاپ کنید.'
        ],
        table: {
            headers: ['نوع سازنده', 'نمونه', 'زمان اجرا'],
            rows: [
                ['پیش‌فرض', 'public User() { }', 'وقتی سازنده‌ای تعریف نشده باشد'],
                ['پارامتری', 'public User(string name) { ... }', 'هنگام new با آرگومان'],
                ['زنجیره‌ای', 'public User() : this("Guest") { }', 'سازندهٔ دیگر را صدا می‌زند'],
                ['static', 'static User() { ... }', 'یک بار پیش از اولین استفاده'],
                ['خصوصی', 'private User() { ... }', 'فقط داخل کلاس قابل فراخوانی']
            ]
        },
        code: {
            caption: 'سازنده‌های زنجیره‌ای، Overload و سازندهٔ static',
            lang: 'csharp',
            source: `using System;

class User
{
    public string Name { get; }
    public int Age { get; }
    public static int Count { get; private set; }

    static User()
    {
        Console.WriteLine("Static constructor: class ready");
        Count = 0;
    }

    public User() : this("Guest", 0) { }

    public User(string name) : this(name, 18) { }

    public User(string name, int age)
    {
        Name = name;
        Age = age;
        Count++;
    }
}

class Program
{
    static void Main()
    {
        User u1 = new User();
        User u2 = new User("Sara");
        User u3 = new User("Nima", 30);

        Console.WriteLine($"{u1.Name}, {u1.Age}");
        Console.WriteLine($"{u2.Name}, {u2.Age}");
        Console.WriteLine($"{u3.Name}, {u3.Age}");
        Console.WriteLine($"Instances created: {User.Count}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Static constructor: class ready
Guest, 0
Sara, 18
Nima, 30
Instances created: 3`
        },
        tip: 'مقداردهی مشترک را در یک سازندهٔ اصلی قرار دهید و سازنده‌های دیگر را با : this(...) به آن زنجیر کنید تا منطق تکرار نشود. سازنده نباید کار سنگین یا عملیات ورودی/خروجی نامطمئن انجام دهد.'
    },
    {
        id: 'csharp-this-keyword',
        num: '29',
        title: 'C# this Keyword',
        group: 'C# Object-Oriented Programming',
        summary: 'کلمهٔ کلیدی this در متدها و سازنده‌های نمونه به شیء جاری اشاره می‌کند. از این برای تشخیص پارامتر از فیلد هم‌نام، زنجیره‌کردن سازنده‌ها، ارسال شیء جاری و برگرداندن خود شیء استفاده می‌شود.',
        points: [
            'رفع ابهام: وقتی نام پارامتر با نام فیلد یکسان است، this.field به فیلد شیء و field به پارامتر اشاره می‌کند.',
            'زنجیره‌سازی سازنده: this(...) در ابتدای سازنده، سازندهٔ دیگر همان کلاس را فراخوانی می‌کند.',
            'ارسال شیء جاری: می‌توان this را به متد دیگر پاس داد تا با شیء فعلی کار کند.',
            'بازگرداندن خود شیء: متدهایی مثل Add می‌توانند return this داشته باشند تا فراخوانی زنجیره‌ای مثل counter.Add(2).Add(3) ممکن شود.',
            'دسترسی به اعضای پنهان‌شده: اگر متغیر محلی یا پارامتری هم‌نام با فیلد باشد، this.field به فیلد نمونه اشاره می‌کند.',
            'محدودیت: در متدهای static و در سازندهٔ static نمی‌توان از this استفاده کرد چون شیء جاری وجود ندارد.',
            'کاربرد در Indexer و Extension: در Indexerها و برخی متدهای الحاقی هم this نقش ویژه دارد.',
            'چالش کد: کلاس Person را طوری بنویسید که متد SetName نام را تنظیم کند و return this داشته باشد و بتوانید دو متد را زنجیره‌ای صدا بزنید.'
        ],
        table: {
            headers: ['کاربرد', 'نمونه', 'توضیح'],
            rows: [
                ['فیلد و پارامتر هم‌نام', 'this.name = name;', 'فیلد شیء را از پارامتر جدا می‌کند'],
                ['فراخوانی سازندهٔ دیگر', 'public User() : this("Guest") { }', 'فقط در سازنده'],
                ['ارسال شیء', 'Logger.Log(this);', 'شیء جاری به متد دیگر'],
                ['بازگشت زنجیره‌ای', 'return this;', 'اجازهٔ Fluent API'],
                ['داخل متد static', 'نامعتبر', 'شیء جاری وجود ندارد']
            ]
        },
        code: {
            caption: 'this برای رفع ابهام، زنجیره‌سازی و بازگشت شیء',
            lang: 'csharp',
            source: `using System;

class Counter
{
    private int value;

    public Counter(int value)
    {
        this.value = value;
    }

    public Counter() : this(0) { }

    public Counter Add(int amount)
    {
        this.value += amount;
        return this;
    }

    public void Print()
    {
        Console.WriteLine(this.ToString());
    }

    public override string ToString()
    {
        return $"Value: {value}";
    }
}

class Program
{
    static void Main()
    {
        Counter counter = new Counter(5).Add(3).Add(2);
        counter.Print();

        Counter empty = new Counter();
        empty.Print();
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Value: 10
Value: 0`
        },
        tip: 'استفاده از this برای فیلدهایی که پارامتر هم‌نام ندارند اختیاری است و برخی تیم‌ها برای وضوح از آن استفاده می‌کنند. الگوی return this برای ساخت APIهای زنجیره‌ای مفید است اما اگر تغییر حالت را پنهان کند می‌تواند خوانایی را کم کند.'
    },
    {
        id: 'csharp-access-modifiers',
        num: '30',
        title: 'C# Access Modifiers',
        group: 'C# Object-Oriented Programming',
        summary: 'سطوح دسترسی در C# تعیین می‌کنند یک کلاس یا عضو آن از کجا قابل نمایش است. ترکیب public، private، protected، internal و حالت‌های ترکیبی به کپسوله‌سازی دقیق و کنترل وابستگی‌ها کمک می‌کند.',
        points: [
            'public: از هر جایی که نوع در دسترس باشد قابل دسترسی است؛ برای قراردادهای عمومی و API.',
            'private: فقط داخل همان کلاس (و در صورت وجود حجم‌های تودرتو) قابل دسترسی است؛ پیش‌فرض اعضای کلاس.',
            'protected: داخل همان کلاس و کلاس‌های مشتق‌شده قابل دسترسی است؛ برای طراحی وراثت.',
            'internal: فقط داخل همان Assembly (معمولاً همان پروژه) قابل دسترسی است؛ پیش‌فرض کلاس‌های سطح بالا.',
            'protected internal: ترکیب دو حالت با OR؛ هم برای مشتق‌شده‌ها (حتی در پروژهٔ دیگر) و هم داخل همان Assembly.',
            'private protected: ترکیب با AND؛ فقط برای کلاس‌های مشتق‌شده در همان Assembly.',
            'file: از C# 11 نوع یا عضو را فقط به همان فایل محدود می‌کند و برای کمک‌کننده‌های داخلی فایل مناسب است.',
            'اصل کمترین دسترسی: هر عضو را تا حدی که ممکن است محدود کنید و فقط برای استفادهٔ بیرونی موردنیاز public کنید.',
            'چالش کد: کلاسی با فیلد private، متد protected و متد public بنویسید و در کلاس مشتق‌شده فقط به protected دسترسی بگیرید.'
        ],
        table: {
            headers: ['سطح دسترسی', 'داخل کلاس', 'کلاس مشتق', 'همان Assembly', 'همه‌جا'],
            rows: [
                ['private', 'بله', 'خیر', 'خیر', 'خیر'],
                ['protected', 'بله', 'بله', 'خیر', 'خیر'],
                ['internal', 'بله', 'بله (داخل Assembly)', 'بله', 'خیر'],
                ['protected internal', 'بله', 'بله', 'بله', 'خیر'],
                ['private protected', 'بله', 'بله در همان Assembly', 'خیر', 'خیر'],
                ['public', 'بله', 'بله', 'بله', 'بله'],
                ['file', 'فقط همان فایل', 'خیر', 'خیر', 'خیر']
            ]
        },
        code: {
            caption: 'دسترسی private، protected، internal و public',
            lang: 'csharp',
            source: `using System;

class Account
{
    private decimal balance = 100m;
    protected string owner = "Protected Owner";
    internal string branch = "Main";

    public void Deposit(decimal amount)
    {
        if (amount > 0) balance += amount;
    }

    public decimal GetBalance()
    {
        return balance;
    }
}

class SavingsAccount : Account
{
    public void ShowOwner()
    {
        Console.WriteLine($"Owner in derived: {owner}");
    }
}

class Program
{
    static void Main()
    {
        Account account = new Account();
        account.Deposit(50m);
        Console.WriteLine($"Balance: {account.GetBalance():F2}");

        // Console.WriteLine(account.balance); // خطای کامپایل: private
        // Console.WriteLine(account.owner);   // خطای کامپایل: protected

        SavingsAccount savings = new SavingsAccount();
        savings.ShowOwner();
        Console.WriteLine($"Branch: {account.branch}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Balance: 150.00
Owner in derived: Protected Owner
Branch: Main`
        },
        tip: 'کپسوله‌سازی خوب یعنی بیشترین محدودیت ممکن بدون جلوگیری از استفادهٔ مشروع. هر نوع public جدید بخشی از قرارداد بلندمدت شماست و تغییر بعدی آن می‌تواند کد مصرف‌کننده را بشکند.'
    },
    {
        id: 'csharp-properties',
        num: '31',
        title: 'C# Properties',
        group: 'C# Object-Oriented Programming',
        summary: 'Property (ویژگی) عضوی است که مانند فیلد خوانده یا نوشته می‌شود اما با get و set پیاده‌سازی کنترل‌شده دارد. C# با Auto-Property، set خصوصی، init، Property محاسباتی و Expression-bodied Member نوشتن ویژگی‌ها را کوتاه می‌کند.',
        points: [
            'Auto-Property: کار ساده‌ترین شکل مثل public string Name { get; set; } است که کامپایلر فیلد پشتیبان پنهانی برای آن می‌سازد.',
            'فقط‌خواندنی: public string Id { get; } فقط در سازنده تنظیم می‌شود؛ public string Id { get; private set; } از بیرون قابل تغییر است اما نوشتن فقط از داخل کلاس.',
            'init-only: public string Code { get; init; } فقط هنگام ساخت شیء یا Object Initializer مقدار می‌گیرد و بعد از آن تغییرناپذیر است (C# 9 به بعد).',
            'Property با اعتبارسنجی: با استفاده از فیلد پشتیبان private و بلوک set می‌توان مقدار نامعتبر را رد کرد یا مستقیماً از Expression-bodied استفاده کرد.',
            'Property محاسباتی: با => و بدون set مقدار را از سایر فیلدها حساب می‌کند؛ مثل AnnualSalary => salary * 12.',
            'Property ایستا: با static تعریف می‌شود و با نام کلاس دسترسی دارد.',
            'مزیت نسبت به فیلد عمومی: امکان تغییر پیاده‌سازی، کنترل مقدار، اعمال منطق و سازگاری دودویی در آینده بدون تغییر نحو دسترسی.',
            'چالش کد: کلاس Product با Property قیمت اعتبارسنجی‌شده، Property فقط‌خواندنی FinalPrice و Property محاسباتی DiscountPercent بسازید.'
        ],
        table: {
            headers: ['شکل Property', 'نمونه', 'کاربرد'],
            rows: [
                ['Auto', 'public string Name { get; set; }', 'خواندن و نوشتن آزاد'],
                ['فقط‌خواندنی', 'public string Id { get; }', 'تعیین در سازنده'],
                ['set خصوصی', 'public decimal Price { get; private set; }', 'خواندن عمومی، نوشتن داخلی'],
                ['init-only', 'public string Code { get; init; }', 'تنظیم هنگام ساخت'],
                ['Expression-bodied', 'public decimal Area => w * h;', 'محاسبهٔ فقط‌خواندنی'],
                ['با اعتبارسنجی', 'set { if (value < 0) throw ...; ... }', 'کنترل مقدار ورودی']
            ]
        },
        code: {
            caption: 'Property خوانا، اعتبارسنجی‌شده و محاسباتی',
            lang: 'csharp',
            source: `using System;

class Employee
{
    private decimal salary;

    public string Name { get; set; } = "Unknown";

    public decimal Salary
    {
        get { return salary; }
        set
        {
            if (value < 0)
            {
                throw new ArgumentOutOfRangeException(nameof(value));
            }
            salary = value;
        }
    }

    public decimal AnnualSalary => salary * 12;
    public string Office => "Tehran";
}

class Program
{
    static void Main()
    {
        Employee employee = new Employee { Name = "Sara", Salary = 50000m };

        Console.WriteLine($"{employee.Name}: monthly {employee.Salary:F0}, annual {employee.AnnualSalary:F0}, office {employee.Office}");

        try
        {
            employee.Salary = -10m;
        }
        catch (ArgumentOutOfRangeException)
        {
            Console.WriteLine("Invalid salary rejected");
        }
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Sara: monthly 50000, annual 600000, office Tehran
Invalid salary rejected`
        },
        tip: 'برای مقادیری که از بیرون تغییر می‌کنند Property عمومی و برای جزئیات داخلی فیلد private را نگه دارید. Auto-Propertyهای ساده را بی‌دلیل به فیلد پشتیبان بزرگ تبدیل نکنید؛ فقط وقتی اعتبارسنجی یا محاسبه لازم است از get/set کامل استفاده کنید.'
    },
    {
        id: 'csharp-static',
        num: '32',
        title: 'C# Static',
        group: 'C# Object-Oriented Programming',
        summary: 'اعضای static به کلاس تعلق دارند نه به نمونه‌های آن و بین همهٔ اشیاء مشترک‌اند. کلاس static نمی‌تواند ساخته یا ارث‌بری شود و برای ابزارهای ریاضی، متدهای کمکی و APIهای بی‌حالت استفاده می‌شود.',
        points: [
            'فیلد static: یک نسخه برای کل کلاس دارد و همهٔ اشیاء آن را می‌بینند؛ مثل شمارندهٔ تعداد نمونه‌ها.',
            'متد static: با نام کلاس صدا زده می‌شود و به اعضای نمونه و this دسترسی ندارد؛ فقط به اعضای static دیگر دسترسی دارد.',
            'کلاس static: همهٔ اعضای آن باید static باشند، نمی‌توان از آن شیء ساخت و نمی‌توان از آن ارث برد؛ مثل Math یا Console.',
            'سازندهٔ static: بدون پارامتر و دسترسی است و یک بار پیش از اولین استفاده از کلاس اجرا می‌شود.',
            'const در برابر static readonly: const مقدار ثابت زمان کامپایل است و به‌طور ضمنی static؛ static readonly در زمان اجرا (در سازندهٔ static یا تعریف) مقداردهی می‌شود.',
            'محدودیت: اعضای static وضعیت سراسری دارند و در برنامه‌های چندنخی باید همگام‌سازی یا طراحی Immutable در نظر گرفته شود.',
            'کاربردها: متدهای ابزاری، محاسبات عمومی، خواندن تنظیمات ثابت و شمارنده‌های مشترک.',
            'چالش کد: کلاس static Calculator با متدهای Add، Subtract و Multiply بسازید و در Main استفاده کنید.'
        ],
        table: {
            headers: ['ویژگی', 'static', 'نمونه (Instance)'],
            rows: [
                ['تعلق', 'به کلاس', 'به هر شیء'],
                ['دسترسی', 'ClassName.Member', 'object.Member'],
                ['دسترسی به this', 'ندارد', 'دارد'],
                ['حافظه', 'یک نسخه مشترک', 'یک نسخه برای هر شیء'],
                ['عمر', 'تا پایان برنامه', 'تا زنده بودن شیء'],
                ['سازنده', 'فقط پارامترندارد', 'با پارامتر یا بدون پارامتر']
            ]
        },
        code: {
            caption: 'کلاس static، فیلد static و static readonly',
            lang: 'csharp',
            source: `using System;

static class MathTools
{
    public static readonly double GoldenRatio = 1.618;

    public static double CircleArea(double radius)
    {
        return Math.PI * radius * radius;
    }
}

class Counter
{
    public static int Count { get; private set; }

    public static int Increment()
    {
        return ++Count;
    }
}

class Program
{
    static void Main()
    {
        Console.WriteLine($"Increment: {Counter.Increment()}");
        Console.WriteLine($"Increment: {Counter.Increment()}");
        Console.WriteLine($"Count: {Counter.Count}");
        Console.WriteLine($"Area: {MathTools.CircleArea(2):F2}");
        Console.WriteLine($"Phi: {MathTools.GoldenRatio}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Increment: 1
Increment: 2
Count: 2
Area: 12.57
Phi: 1.618`
        },
        tip: 'از فیلدهای static قابل‌تغییر به‌عنوان جایگزین تزریق وابستگی استفاده نکنید؛ وضعیت سراسری تست را سخت می‌کند. متدهای static خالص که فقط به ورودی وابسته‌اند بهترین و امن‌ترین کاربرد static هستند.'
    },
    {
        id: 'csharp-inheritance',
        num: '33',
        title: 'C# Inheritance',
        group: 'C# Object-Oriented Programming',
        summary: 'وراثت (Inheritance) به کلاس جدید اجازه می‌دهد ویژگی‌ها و متدهای کلاس موجود را به ارث ببرد و در صورت نیاز آن‌ها را بازنویسی یا گسترش دهد. کلاس پایه (Base) و کلاس مشتق (Derived) رابطهٔ «is-a» را مدل می‌کنند.',
        points: [
            'نحو وراثت: class Dog : Animal { ... }؛ C# فقط از یک کلاس پایه به‌طور مستقیم ارث می‌برد (ارث‌بری چندگانه برای کلاس‌ها وجود ندارد).',
            'اعضای قابل ارث: public و protected به کلاس مشتق منتقل می‌شوند اما private همچنان خصوصی کلاس پایه است.',
            'فراخوانی سازندهٔ پایه: کلاس مشتق باید سازندهٔ پایه را با : base(...) صدا بزند؛ اگر نخواهد، سازندهٔ بدون پارامتر پایه باید موجود باشد.',
            'virtual و override: متد پایه با virtual قابل بازنویسی می‌شود و کلاس مشتق با override نسخهٔ خود را می‌دهد؛ در غیر این صورت متد جدید فقط پنهان‌کننده است.',
            'base: برای دسترسی به اعضای کلاس پایه یا فراخوانی سازنده و متد آن استفاده می‌شود.',
            'sealed: کلاس sealed قابل ارث‌بری نیست و متد sealed در مشتق‌ها قابل override نیست.',
            'همهٔ کلاس‌ها از object ارث می‌برند: متدهایی مثل ToString، Equals و GetType از System.Object می‌آیند.',
            'چالش کد: کلاس Vehicle با متد virtual Move و کلاس‌های Car و Bicycle بسازید که آن را بازنویسی کنند.'
        ],
        table: {
            headers: ['مفهوم', 'نمونه', 'توضیح'],
            rows: [
                ['وراثت', 'class Dog : Animal', 'Dog از Animal ارث می‌برد'],
                ['سازندهٔ پایه', 'public Dog() : base("Rex")', 'فراخوانی سازندهٔ Animal'],
                ['متد قابل بازنویسی', 'public virtual string Speak()', 'در پایه تعریف می‌شود'],
                ['بازنویسی', 'public override string Speak()', 'در مشتق تغییر رفتار'],
                ['اعضای protected', 'protected string name;', 'در پایه و مشتق قابل دسترسی'],
                ['sealed', 'sealed class Final { }', 'غیرقابل ارث‌بری']
            ]
        },
        code: {
            caption: 'سلسله‌مراتب Animal، Dog و Puppy با virtual و override',
            lang: 'csharp',
            source: `using System;

class Animal
{
    public string Name { get; }

    public Animal(string name)
    {
        Name = name;
    }

    public virtual string Speak()
    {
        return "...";
    }

    public void Show()
    {
        Console.WriteLine($"{Name}: {Speak()}");
    }
}

class Dog : Animal
{
    public Dog(string name) : base(name) { }

    public override string Speak()
    {
        return "Woof";
    }
}

class Puppy : Dog
{
    public Puppy(string name) : base(name) { }

    public override string Speak()
    {
        return "Yip";
    }
}

class Program
{
    static void Main()
    {
        Animal animal = new Animal("Generic");
        Dog dog = new Dog("Rex");
        Puppy puppy = new Puppy("Tiny");

        animal.Show();
        dog.Show();
        puppy.Show();
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Generic: ...
Rex: Woof
Tiny: Yip`
        },
        tip: 'وراثت را فقط وقتی به کار ببرید که رابطهٔ واقعی «is-a» برقرار باشد؛ در غیر این صورت ترکیب (Composition) و نگه‌داشتن یک شیء به‌عنوان فیلد معمولاً طراحی انعطاف‌پذیرتری می‌دهد. ساختار سلسله‌مراتب را کم‌عمق نگه دارید.'
    },
    {
        id: 'csharp-polymorphism',
        num: '34',
        title: 'C# Polymorphism',
        group: 'C# Object-Oriented Programming',
        summary: 'چندریختی (Polymorphism) یعنی یک نام یا نوع مشترک می‌تواند رفتارهای متفاوتی داشته باشد. C# دو نوع اصلی دارد: چندریختی زمان کامپایل (Overload) و چندریختی زمان اجرا (virtual و override) که در آن متد مناسب بر اساس نوع واقعی شیء انتخاب می‌شود.',
        points: [
            'چندریختی زمان کامپایل: Overload متدها بر اساس نوع و تعداد آرگومان‌ها در زمان کامپایل انتخاب می‌شود.',
            'چندریختی زمان اجرا: متغیر نوع پایه می‌تواند به شیء کلاس مشتق اشاره کند و متد virtual بر اساس نوع واقعی شیء اجرا می‌شود.',
            'virtual و override: کلاس پایه متد را با virtual تعریف می‌کند و کلاس‌های مشتق با override نسخهٔ خود را می‌دهند.',
            'new در برابر override: اگر متد مشتق با new تعریف شود فقط متد پایه را پنهان می‌کند و انتخاب آن به نوع متغیر بستگی دارد، نه نوع واقعی شیء.',
            'تبدیل نوع: با is و as می‌توان بررسی یا تبدیل امن انجام داد؛ is Pattern Matching در C# جدید متغیر تبدیل‌شده را هم می‌دهد.',
            'abstract و interface: هر دو امکان چندریختی قراردادی می‌دهند و کلاس‌های مختلف می‌توانند پیاده‌سازی متفاوت داشته باشند.',
            'مثال واقعی: آرایه‌ای از Shapeها با Circle و Rectangle؛ فراخوانی Area روی هر شیء پیاده‌سازی خودش را اجرا می‌کند.',
            'چالش کد: کلاس پایه Employee با متد virtual CalculateSalary و کلاس‌های FullTime و PartTime با override بسازید.'
        ],
        table: {
            headers: ['نوع چندریختی', 'زمان تصمیم', 'ابزار', 'مثال'],
            rows: [
                ['ایستا / Compile-time', 'زمان کامپایل', 'Overload، Generics', 'Add(int, int) در برابر Add(double)'],
                ['پویا / Runtime', 'زمان اجرا', 'virtual/override، interface', 'Shape s = new Circle(); s.Area()'],
                ['پنهان‌سازی', 'بر اساس نوع متغیر', 'new', 'متد جدید با همان نام'],
                ['تبدیل امن', 'زمان اجرا', 'is، as', 'if (s is Rectangle r)'],
                ['قرارداد', 'زمان اجرا', 'abstract، interface', 'IPayment پرداخت‌های مختلف']
            ]
        },
        code: {
            caption: 'چندریختی زمان اجرا با Shape، Circle و Rectangle',
            lang: 'csharp',
            source: `using System;

class Shape
{
    public string Name { get; protected set; } = "Shape";

    public virtual double Area()
    {
        return 0;
    }
}

class Circle : Shape
{
    public double Radius { get; }

    public Circle(double radius)
    {
        Radius = radius;
        Name = "Circle";
    }

    public override double Area()
    {
        return Math.PI * Radius * Radius;
    }
}

class Rectangle : Shape
{
    public double Width { get; }
    public double Height { get; }

    public Rectangle(double width, double height)
    {
        Width = width;
        Height = height;
        Name = "Rectangle";
    }

    public override double Area()
    {
        return Width * Height;
    }
}

class Program
{
    static void Main()
    {
        Shape[] shapes = { new Circle(2), new Rectangle(4, 5) };

        foreach (Shape shape in shapes)
        {
            Console.WriteLine($"{shape.Name}: {shape.Area():F2}");
        }

        Shape item = new Rectangle(3, 6);
        if (item is Rectangle rect)
        {
            Console.WriteLine($"Width: {rect.Width}");
        }

        object boxed = item;
        string? text = boxed as string;
        Console.WriteLine($"As string null: {text == null}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Circle: 12.57
Rectangle: 20.00
Width: 3
As string null: True`
        },
        tip: 'برای استفاده از چندریختی، اعضای پایه را virtual یا abstract تعریف کنید و در کلاس‌های خاص override کنید. از تبدیل‌های صریح (Cast) بدون بررسی پرهیز کنید؛ is و as خطا را به‌شکل کنترل‌شده نشان می‌دهند.'
    },
    {
        id: 'csharp-abstraction',
        num: '35',
        title: 'C# Abstraction',
        group: 'C# Object-Oriented Programming',
        summary: 'انتزاع (Abstraction) جزئیات پیاده‌سازی را پنهان می‌کند و فقط قابلیت‌های لازم را نشان می‌دهد. کلاس abstract نمی‌تواند مستقیماً ساخته شود و می‌تواند اعضای abstract (بدون بدنه) و اعضای عادی داشته باشد تا کلاس‌های مشتق آن‌ها را تکمیل کنند.',
        points: [
            'کلاس abstract: با abstract class تعریف می‌شود و نمی‌توان از آن new ساخت؛ برای قرارداد مشترک و کد مشترک بین کلاس‌های مرتبط استفاده می‌شود.',
            'عضو abstract: متد یا Property بدون بدنه که کلاس‌های مشتق باید آن را override کنند.',
            'اعضای غیرabstract: کلاس abstract می‌تواند فیلد، سازنده، Property و متد کامل هم داشته باشد و کد مشترک را در خود نگه دارد.',
            'الگوی Template Method: متد عمومی در کلاس پایه مراحل الگوریتم را تعیین می‌کند و بخش‌های متغیر را به متدهای abstract مشتق می‌سپارد.',
            'override اجباری: کلاس غیرabstract که از کلاس abstract ارث می‌برد باید همهٔ اعضای abstract را پیاده‌سازی کند.',
            'abstract در برابر interface: کلاس abstract می‌تواند حالت و سازنده داشته باشد و رابطهٔ «is-a» را مدل می‌کند؛ interface قرارداد رفتاری مستقل از سلسله‌مراتب است و یک کلاس می‌تواند چند interface بگیرد.',
            'مزیت: تمرکز بر «چه کاری» به‌جای «چگونه» و جلوگیری از وابستگی کد به پیاده‌سازی‌های خاص.',
            'چالش کد: کلاس abstract Payment با متد Pay و کلاس‌های CardPayment و CashPayment بسازید و پرداخت‌ها را اجرا کنید.'
        ],
        table: {
            headers: ['ویژگی', 'abstract class', 'interface'],
            rows: [
                ['ساخت مستقیم', 'خیر', 'خیر'],
                ['ارث‌بری چندگانه', 'فقط یک کلاس پایه', 'چند interface'],
                ['فیلد/حالت', 'دارد', 'فیلد نمونه ندارد'],
                ['سازنده', 'دارد', 'ندارد'],
                ['متد با بدنه', 'دارد', 'از C# 8 Default Member دارد'],
                ['رابطه', 'is-a', 'can-do / قرارداد']
            ]
        },
        code: {
            caption: 'کلاس abstract و الگوی Template Method برای گزارش‌ها',
            lang: 'csharp',
            source: `using System;

abstract class Report
{
    public string Title { get; }

    protected Report(string title)
    {
        Title = title;
    }

    public void Generate()
    {
        Console.WriteLine($"--- {Title} ---");
        WriteBody();
    }

    protected abstract void WriteBody();
}

class SalesReport : Report
{
    public SalesReport() : base("Sales") { }

    protected override void WriteBody()
    {
        Console.WriteLine("Total: 1200");
    }
}

class InventoryReport : Report
{
    public InventoryReport() : base("Inventory") { }

    protected override void WriteBody()
    {
        Console.WriteLine("Items: 42");
    }
}

class Program
{
    static void Main()
    {
        Report[] reports = { new SalesReport(), new InventoryReport() };

        foreach (Report report in reports)
        {
            report.Generate();
        }

        // new Report("x"); // خطای کامپایل: کلاس abstract قابل ساخت نیست
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `--- Sales ---
Total: 1200
--- Inventory ---
Items: 42`
        },
        tip: 'از کلاس abstract برای خانواده‌ای از کلاس‌ها استفاده کنید که کد و هویت مشترک دارند و فقط چند مرحلهٔ الگوریتم متفاوت است. اگر فقط می‌خواهید قابلیتی را قرارداد کنید و کلاس‌ها لزوماً رابطهٔ وراثتی ندارند، interface انتخاب بهتری است.'
    },
    {
        id: 'csharp-interface',
        num: '36',
        title: 'C# Interface',
        group: 'C# Object-Oriented Programming',
        summary: 'Interface قراردادی است که مشخص می‌کند یک کلاس چه اعضایی باید داشته باشد بدون اینکه پیاده‌سازی را تعیین کند. کلاس با : نام_اینترفیس آن را پیاده‌سازی می‌کند و یک کلاس می‌تواند چندین interface را هم‌زمان بگیرد.',
        points: [
            'تعریف: interface IName { ... } معمولاً با حرف I شروع می‌شود؛ اعضای آن پیش‌فرض public و abstract هستند.',
            'پیاده‌سازی: کلاس با ذکر interface بعد از : متعهد می‌شود همهٔ اعضای آن را پیاده‌سازی کند؛ اعضای پیاده‌سازی‌شده باید public باشند.',
            'چندین Interface: یک کلاس می‌تواند چند interface را با کاما فهرست کند و همچنین از یک کلاس پایه ارث ببرد: class Invoice : Document, IPrintable, IAuditable.',
            'ارث‌بری Interface: یک interface می‌تواند از interfaceهای دیگر ارث ببرد و اعضای آن‌ها را ترکیب کند.',
            'پیاده‌سازی صریح: اگر دو interface عضو هم‌نام داشته باشند یا بخواهیم عضو را فقط از طریق interface در دسترس بگذاریم، با IName.Member پیاده‌سازی صریح می‌کنیم.',
            'اعضای پیش‌فرض: از C# 8 می‌توان برخی متدهای interface را با بدنهٔ پیش‌فرض تعریف کرد تا کلاس‌های موجود نشکنند.',
            'مزیت: برنامه‌نویسی بر اساس قرارداد و کاهش وابستگی؛ امکان جایگزینی پیاده‌سازی‌ها در تست و طراحی انعطاف‌پذیر.',
            'چالش کد: interfaceهای IPrintable و IIdentifiable را بسازید و کلاس Invoice هر دو را پیاده‌سازی کند.'
        ],
        table: {
            headers: ['مفهوم', 'نمونه', 'توضیح'],
            rows: [
                ['تعریف', 'interface IPrintable { void Print(); }', 'قرارداد رفتاری'],
                ['پیاده‌سازی', 'class Invoice : IPrintable', 'کلاس متعهد به پیاده‌سازی'],
                ['چند interface', 'class A : IPrintable, IIdentifiable', 'با کاما جدا می‌شوند'],
                ['ارث interface', 'interface IReport : IPrintable', 'ترکیب قراردادها'],
                ['پیاده‌سازی صریح', 'void IPrintable.Print() { ... }', 'دسترسی فقط از طریق interface'],
                ['متد پیش‌فرض', 'void Print() { Console.WriteLine(); }', 'C# 8 به بعد']
            ]
        },
        code: {
            caption: 'پیاده‌سازی هم‌زمان دو Interface',
            lang: 'csharp',
            source: `using System;

interface IPrintable
{
    void Print();
}

interface IIdentifiable
{
    string Id { get; }
}

class Invoice : IPrintable, IIdentifiable
{
    public string Id { get; }
    public decimal Amount { get; }

    public Invoice(string id, decimal amount)
    {
        Id = id;
        Amount = amount;
    }

    public void Print()
    {
        Console.WriteLine($"Invoice {Id}: {Amount:F2}");
    }
}

class Program
{
    static void Main()
    {
        Invoice invoice = new Invoice("INV-1", 250m);

        IPrintable printable = invoice;
        IIdentifiable identifiable = invoice;

        printable.Print();
        Console.WriteLine($"Id: {identifiable.Id}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Invoice INV-1: 250.00
Id: INV-1`
        },
        tip: 'در کد مصرف‌کننده تا جای ممکن به interface وابسته باشید نه کلاس مشخص؛ این کار تست و تعویض پیاده‌سازی را ساده می‌کند. قرارداد interface را کوچک و متمرکز نگه دارید تا پیاده‌سازی آن برای کلاس‌ها سنگین نشود.'
    },
    {
        id: 'csharp-enums',
        num: '37',
        title: 'C# Enums',
        group: 'C# Object-Oriented Programming',
        summary: 'Enum (شمارش) نوعی مقدار است که مجموعه‌ای از ثابت‌های نام‌دار را تعریف می‌کند و به کد معنای بیشتری می‌دهد. هر Enum در پشت صحنه یک نوع عددی صحیح دارد و می‌توان مقادیر، تبدیل‌ها و ترکیب بیت‌های آن را کنترل کرد.',
        points: [
            'تعریف و مقدار: enum Day { Sat, Sun, Mon } مقادیر را از صفر شماره‌گذاری می‌کند اما می‌توان مقدار صریح داد: enum Status { Pending = 1, Active = 5, Closed }.',
            'نوع پایه: به‌طور پیش‌فرض int است؛ می‌توان نوع دیگری مثل byte یا long را با enum Level : byte مشخص کرد.',
            'تبدیل: با (int)Status.Active مقدار عددی و با Enum.Parse یا Enum.TryParse رشته را به Enum تبدیل می‌کنید.',
            'ابزارها: Enum.GetNames، Enum.GetValues و Enum.IsDefined برای پیمایش و اعتبارسنجی مقادیر استفاده می‌شوند.',
            'پرچم‌ها (Flags): با ویژگی [Flags] و مقادیر توان‌های دو مثل 1، 2، 4 می‌توان ترکیب چند مقدار را با | ذخیره و با & بررسی کرد.',
            'مقدار نامعتبر: متغیر Enum می‌تواند با Cast عددی خارج از مقادیر تعریف‌شده نگه دارد؛ Enum.IsDefined برای بررسی در مرزهای ورودی مفید است.',
            'مقایسه: Enumها با == و switch تمیز خوانده می‌شوند و خطای نوشتن رشتهٔ اشتباه را از بین می‌برند.',
            'چالش کد: Enum وضعیت سفارش با مقادیر New، Processing، Shipped و Delivered بسازید و نام و مقدار عددی هر کدام را چاپ کنید.'
        ],
        table: {
            headers: ['کار', 'نمونه', 'نتیجه'],
            rows: [
                ['مقدار پیش‌فرض', 'enum Color { Red, Green, Blue }', 'Red = 0، Green = 1'],
                ['مقدار صریح', 'Active = 5', 'Active = 5'],
                ['تبدیل به عدد', '(int)Status.Active', '5'],
                ['رشته به Enum', 'Enum.Parse<Status>("Closed")', 'Status.Closed'],
                ['اعتبارسنجی', 'Enum.IsDefined(typeof(Status), 5)', 'true'],
                ['ترکیب Flags', 'Permissions.Read | Permissions.Write', 'Read, Write'],
                ['بررسی بیت', '(p & Permissions.Write) != 0', 'true/false']
            ]
        },
        code: {
            caption: 'Enum ساده، تبدیل‌ها و Enum پرچمی',
            lang: 'csharp',
            source: `using System;

enum Status
{
    Pending,
    Active = 5,
    Closed
}

[Flags]
enum Permissions
{
    None = 0,
    Read = 1,
    Write = 2,
    Execute = 4,
    All = Read | Write | Execute
}

class Program
{
    static void Main()
    {
        Status status = Status.Active;
        Console.WriteLine($"Status: {status} ({(int)status})");

        Status parsed = Enum.Parse<Status>("Closed");
        Console.WriteLine($"Parsed: {parsed} ({(int)parsed})");
        Console.WriteLine($"Defined 5: {Enum.IsDefined(typeof(Status), 5)}");

        Permissions permission = Permissions.Read | Permissions.Write;
        Console.WriteLine($"Permissions: {permission}");
        Console.WriteLine($"Has Write: {(permission & Permissions.Write) == Permissions.Write}");

        string[] names = Enum.GetNames(typeof(Status));
        Console.WriteLine($"Names: {string.Join(", ", names)}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Status: Active (5)
Parsed: Closed (6)
Defined 5: True
Permissions: Read, Write
Has Write: True
Names: Pending, Active, Closed`
        },
        tip: 'برای مقادیر پرچمی همیشه مقدار None = 0 و مقادیر تک‌بیتی توان دو تعریف کنید و [Flags] را فراموش نکنید. برای ورودی کاربر که به Enum تبدیل می‌شود از Enum.TryParse و در صورت نیاز Enum.IsDefined استفاده کنید.'
    },
    {
        id: 'csharp-structs',
        num: '38',
        title: 'C# Structs',
        group: 'C# Object-Oriented Programming',
        summary: 'Struct نوع دادهٔ مقداری (Value Type) است که داده‌ها و متدها را مانند کلاس گروه‌بندی می‌کند اما هنگام انتساب یا پاس‌دادن کپی می‌شود. Structها برای داده‌های کوچک و تغییرناپذیر مناسب‌اند و برخلاف کلاس‌ها از ارث‌بری کلاسی پشتیبانی نمی‌کنند.',
        points: [
            'value type: متغیر struct خود داده را نگه می‌دارد نه ارجاع را؛ انتساب b = a یک کپی مستقل می‌سازد.',
            'روی پشته یا درون شیء: structهای محلی معمولاً روی stack و structهای داخل کلاس به‌صورت درون‌خطی در همان شیء ذخیره می‌شوند.',
            'قابلیت‌ها: struct می‌تواند فیلد، متد، Property، سازنده و static داشته باشد و می‌تواند interface را پیاده‌سازی کند.',
            'محدودیت‌ها: struct نمی‌تواند از کلاس یا struct دیگر ارث ببرد (اما از interface بله)، destructor ندارد و عضو protected ندارد.',
            'مقدار پیش‌فرض: هر struct همیشه بدون new هم مقدار پیش‌فرض دارد که همهٔ فیلدهایش صفر/null/false است؛ بنابراین نباید حالت نامعتبر داشته باشد.',
            'خواندنی و کوچک: structهای readonly تغییرناپذیرند و برای مقادیر کوچک مثل نقطه، رنگ و بازهٔ زمانی مناسب‌اند؛ struct بزرگ باعث کپی پرهزینه می‌شود.',
            'مقایسه با کلاس: کلاس مرجع است و می‌تواند null باشد؛ struct مقداری است و Nullable/مقدار T? می‌تواند null بپذیرد.',
            'چالش کد: struct Point با مختصات X و Y بسازید، فاصلهٔ دو نقطه را حساب کنید و نشان دهید تغییر کپی روی نقطهٔ اصلی اثر ندارد.'
        ],
        table: {
            headers: ['ویژگی', 'class', 'struct'],
            rows: [
                ['نوع', 'مرجع (Reference)', 'مقداری (Value)'],
                ['محل داده', 'Heap (با ارجاع)', 'Stack یا درون شیء حاوی'],
                ['انتساب', 'کپی ارجاع', 'کپی کامل مقدار'],
                ['مقدار null', 'بله', 'فقط با T? / Nullable'],
                ['ارث‌بری کلاس', 'بله', 'خیر'],
                ['پیاده‌سازی interface', 'بله', 'بله'],
                ['مناسب برای', 'موجودیت‌های بزرگ و اشتراکی', 'داده‌های کوچک و مقدار']
            ]
        },
        code: {
            caption: 'struct مقدار، کپی مستقل و محاسبهٔ فاصله',
            lang: 'csharp',
            source: `using System;

struct Point
{
    public int X { get; }
    public int Y { get; }

    public Point(int x, int y)
    {
        X = x;
        Y = y;
    }

    public double DistanceTo(Point other)
    {
        int dx = X - other.X;
        int dy = Y - other.Y;
        return Math.Sqrt(dx * dx + dy * dy);
    }

    public override string ToString()
    {
        return $"({X}, {Y})";
    }
}

class Program
{
    static void Main()
    {
        Point a = new Point(0, 0);
        Point b = new Point(3, 4);

        Point copy = a; // کپی مقدار
        copy = new Point(9, 9);

        Console.WriteLine($"a: {a}, copy: {copy}");
        Console.WriteLine($"Distance: {b.DistanceTo(a)}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `a: (0, 0), copy: (9, 9)
Distance: 5`
        },
        tip: 'از struct برای داده‌های کوچک، مقدارمحور و تغییرناپذیر استفاده کنید؛ برای موجودیت‌هایی با هویت و چرخهٔ عمر مشترک کلاس مناسب‌تر است. اگر struct بیش از چند فیلد دارد یا زیاد کپی می‌شود، هزینهٔ کپی را در نظر بگیرید.'
    }
);
