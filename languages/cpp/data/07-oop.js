COURSE_LESSONS.push(
    {
        id: 'cpp-oop',
        num: '31',
        title: 'C++ OOP',
        group: 'C++ Classes and Objects',
        summary: 'برنامه‌نویسی شیءگرا (OOP) رویکردی است که داده و رفتار مرتبط را در واحدهایی به نام کلاس کنار هم قرار می‌دهد و برنامه را از اشیای مستقل می‌سازد. C++ علاوه بر برنامه‌نویسی رویه‌ای از OOP پشتیبانی می‌کند و ستون‌های آن کپسوله‌سازی، وراثت، چندریختی و انتزاع هستند. هدف اصلی OOP مدیریت پیچیدگی و مدل‌سازی نزدیک‌تر مسئله به دنیای واقعی است.',
        points: [
            'کلاس و شیء: کلاس نقشهٔ ساختار و رفتار است و شیء نمونه‌ای واقعی از آن با داده‌های مخصوص خود.',
            'کپسوله‌سازی: داده‌ها و متدها در یک واحد بسته‌بندی می‌شوند و دسترسی مستقیم به جزئیات داخلی محدود می‌گردد.',
            'وراثت: کلاس جدید می‌تواند ویژگی‌های کلاس پایه را به ارث ببرد و گسترش دهد تا کد تکرار نشود.',
            'چندریختی: یک واسط مشترک می‌تواند رفتارهای متفاوت داشته باشد؛ از طریق متدهای virtual پیاده می‌شود.',
            'انتزاع: جزئیات پیاده‌سازی پنهان و فقط قابلیت‌های ضروری از طریق واسط عمومی نشان داده می‌شود.',
            'مزایا: نگهداری آسان‌تر، استفادهٔ مجدد، آزمون‌پذیری بهتر و مدل‌سازی طبیعی‌تر مسائل واقعی.',
            'نمونه: نمایش خودرو به‌عنوان کلاسی با داده‌های مدل و سرعت و متدهای حرکت و توقف.'
        ],
        table: {
            headers: ['ستون OOP', 'هدف', 'ابزار در C++'],
            rows: [
                ['کپسوله‌سازی', 'پنهان‌سازی داده', 'private / public و getter/setter'],
                ['وراثت', 'استفادهٔ مجدد', 'class Derived : public Base'],
                ['چندریختی', 'رفتار واحد واسط مشترک', 'virtual و override'],
                ['انتزاع', 'پنهان‌کردن پیچیدگی', 'کلاس انتزاعی و متد pure virtual'],
                ['کلاس', 'تعریف نوع جدید', 'class / struct']
            ]
        },
        code: {
            caption: 'نمای کلی از کلاس و شیء در C++',
            lang: 'cpp',
            source: `#include <iostream>
#include <string>
using namespace std;

class Car
{
public:
    string model;
    int speed;

    void accelerate(int amount)
    {
        speed += amount;
    }

    void display() const
    {
        cout << model << " is going " << speed << " km/h" << '\\n';
    }
};

int main()
{
    Car car;
    car.model = "C++ GT";
    car.speed = 0;

    car.accelerate(60);
    car.display();
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `C++ GT is going 60 km/h`
        },
        tip: 'OOP ابزاری برای ساده‌کردن طراحی است نه هدفی برای کلاس‌ساختن بی‌مورد. هر کلاس باید یک مسئولیت روشن داشته باشد و جزئیات داخلی خود را تا حد امکان پنهان نگه دارد.'
    },
    {
        id: 'cpp-classes-objects',
        num: '32',
        title: 'C++ Classes/Objects',
        group: 'C++ Classes and Objects',
        summary: 'کلاس در C++ نوعی دادهٔ ساخته‌شده است که اعضای داده (Attributes) و توابع عضو (Methods) را در خود دارد. با تعریف متغیری از نوع کلاس، شیء ساخته می‌شود و هر شیء نسخهٔ مستقل خود از داده‌ها را دارد. اعضای public از بیرون کلاس با عملگر نقطه قابل دسترسی‌اند.',
        points: [
            'تعریف کلاس: class Book { public: string title; int pages; }; با ; در انتها.',
            'ساخت شیء: Book b1; یا Book b1; b1.title = "C++"; اعضای public با نقطه دسترسی دارند.',
            'چند شیء: هر شیء داده‌های مستقل دارد؛ تغییر b1.title روی b2 اثری ندارد.',
            'متد عضو: تابعی که داخل کلاس تعریف می‌شود و به داده‌های همان شیء دسترسی دارد.',
            'class در برابر struct: در class دسترسی پیش‌فرض private و در struct عمومی است؛ بقیهٔ امکانات مشابه‌اند.',
            'محدودیت: در مثال‌های مقدماتی اعضا public هستند؛ در طراحی واقعی داده‌ها معمولاً private و از طریق متدها قابل دسترسی‌اند.'
        ],
        table: {
            headers: ['مفهوم', 'نمونه', 'توضیح'],
            rows: [
                ['تعریف کلاس', 'class Book { ... };', 'نوع دادهٔ جدید'],
                ['ساخت شیء', 'Book b;', 'یک نمونهٔ واقعی'],
                ['دسترسی', 'b.title', 'عضو public'],
                ['متد', 'b.info()', 'تابع عضو'],
                ['class / struct', 'class / struct', 'پیش‌فرض private / public']
            ]
        },
        code: {
            caption: 'ساخت چند شیء از کلاس Book',
            lang: 'cpp',
            source: `#include <iostream>
#include <string>
using namespace std;

class Book
{
public:
    string title;
    string author;
    int pages;

    void info() const
    {
        cout << title << " by " << author << " (" << pages << " pages)" << '\\n';
    }
};

int main()
{
    Book first;
    first.title = "C++ Primer";
    first.author = "Lippman";
    first.pages = 800;

    Book second;
    second.title = "Effective C++";
    second.author = "Meyers";
    second.pages = 320;

    first.info();
    second.info();

    first.pages = 900;
    cout << "Updated first pages: " << first.pages << '\\n';
    cout << "Second pages unchanged: " << second.pages << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `C++ Primer by Lippman (800 pages)
Effective C++ by Meyers (320 pages)
Updated first pages: 900
Second pages unchanged: 320`
        },
        tip: 'در کلاس‌های واقعی داده‌ها را private نگه دارید و از متدها برای خواندن یا تغییر آن‌ها استفاده کنید. متدهایی که شیء را تغییر نمی‌دهند const علامت بزنید تا هم خوانایی بیشتر شود و هم از آن‌ها روی شیءهای const بتوان استفاده کرد.'
    },
    {
        id: 'cpp-class-methods',
        num: '33',
        title: 'C++ Class Methods',
        group: 'C++ Classes and Objects',
        summary: 'متدهای کلاس توابعی هستند که روی داده‌های شیء کار می‌کنند. متد را می‌توان داخل بدنهٔ کلاس تعریف کرد یا با نحو ClassName::method بیرون کلاس پیاده کرد. متدهای const اجازهٔ تغییر اعضا را ندارند و متدهای static به شیء خاصی وابسته نیستند.',
        points: [
            'تعریف داخل کلاس: متد داخل class نوشته می‌شود و معمولاً inline است.',
            'تعریف بیرون کلاس: امضا داخل class و بدنه با ClassName::method بیرون آن نوشته می‌شود.',
            'متد const: پس از فهرست پارامترها const می‌آید و نمی‌تواند اعضای داده را تغییر دهد.',
            'پارامتر و خروجی: متدها می‌توانند ورودی بگیرند و مقدار برگردانند؛ مثل setDimensions(width, height).',
            'متد static: با ClassName::method صدا زده می‌شود، به this دسترسی ندارد و برای ابزارهای مرتبط با کلاس مناسب است.',
            'کاربرد: محاسبهٔ مساحت و محیط، اعتبارسنجی ورودی و نگه‌داری وضعیت داخلی شیء.'
        ],
        table: {
            headers: ['نوع متد', 'محل تعریف', 'دسترسی به اعضا'],
            rows: [
                ['عادی', 'داخل کلاس', 'به همهٔ اعضا'],
                ['بیرونی', 'ClassName::method', 'به همهٔ اعضا'],
                ['const', 'داخل یا بیرون با const', 'فقط خواندن'],
                ['static', 'داخل با static', 'فقط اعضای static']
            ]
        },
        code: {
            caption: 'تعریف متد داخل و بیرون کلاس',
            lang: 'cpp',
            source: `#include <iostream>
using namespace std;

class Rectangle
{
private:
    double width;
    double height;

public:
    void setDimensions(double w, double h)
    {
        if (w > 0) width = w;
        if (h > 0) height = h;
    }

    double area() const;
    double perimeter() const;
};

double Rectangle::area() const
{
    return width * height;
}

double Rectangle::perimeter() const
{
    return 2 * (width + height);
}

int main()
{
    Rectangle rect;
    rect.setDimensions(5, 3);

    cout << "Area: " << rect.area() << '\\n';
    cout << "Perimeter: " << rect.perimeter() << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Area: 15
Perimeter: 16`
        },
        tip: 'متدهای getter و محاسباتی را const کنید و متدهای تغییردهنده را غیرconst نگه دارید. اگر متدی به دادهٔ شیء نیاز ندارد، آن را static تعریف کنید تا وابستگی کمتری به نمونه داشته باشد.'
    },
    {
        id: 'cpp-constructors',
        num: '34',
        title: 'C++ Constructors',
        group: 'C++ Classes and Objects',
        summary: 'سازنده (Constructor) متد خاصی با نام کلاس است که هنگام ساخت شیء به‌طور خودکار فراخوانی می‌شود و اعضای داده را مقداردهی اولیه می‌کند. سازنده نوع بازگشتی ندارد و می‌توان چند نسخهٔ مختلف از آن با پارامترهای متفاوت داشت (Constructor Overloading). اعضا را می‌توان با فهرست مقداردهی اولیه (:) هم مقدار داد.',
        points: [
            'سازندهٔ پیش‌فرض: سازنده‌ای بدون پارامتر؛ اگر هیچ سازنده‌ای تعریف نکنید کامپایلر یک سازندهٔ پیش‌فرض می‌سازد.',
            'سازندهٔ پارامتری: با پارامترها اعضای شیء را هنگام ساخت مقداردهی می‌کند؛ Person(string n, int a).',
            'بدون نوع بازگشتی: سازنده نه void است نه نوع دیگر؛ نام آن همان نام کلاس است.',
            'فهرست مقداردهی اولیه: Person(string n, int a) : name(n), age(a) { } روش ترجیحی برای مقداردهی اعضا.',
            'بازنویسی سازنده: چند سازنده با تعداد یا نوع پارامترهای متفاوت مثل Person()، Person(string) و Person(string, int).',
            'سازندهٔ کپی: برای کپی کردن شیء استفاده می‌شود و اگر مدیریت حافظه دارید باید قواعد کپی را رعایت کنید.'
        ],
        table: {
            headers: ['نوع سازنده', 'نمونه', 'زمان استفاده'],
            rows: [
                ['پیش‌فرض', 'Person()', 'Person p;'],
                ['پارامتری', 'Person(string n, int a)', 'Person p("Ali", 25);'],
                ['یک‌پارامتری', 'Person(string n)', 'Person p("Sara");'],
                ['کپی', 'Person(const Person&)', 'Person q = p;'],
                ['فهرست مقداردهی', ': name(n)', 'مقداردهی مستقیم اعضا']
            ]
        },
        code: {
            caption: 'سازندهٔ پیش‌فرض و سازنده‌های پارامتری (Constructor Overloading)',
            lang: 'cpp',
            source: `#include <iostream>
#include <string>
using namespace std;

class Person
{
private:
    string name;
    int age;

public:
    Person()
    {
        name = "Unknown";
        age = 0;
    }

    Person(string n, int a) : name(n), age(a)
    {
    }

    Person(string n) : Person(n, 18)
    {
    }

    void display() const
    {
        cout << name << " (" << age << ")" << '\\n';
    }
};

int main()
{
    Person p1;
    Person p2("Ali", 25);
    Person p3("Sara");

    p1.display();
    p2.display();
    p3.display();
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Unknown (0)
Ali (25)
Sara (18)`
        },
        tip: 'اعضای const و reference را حتماً با فهرست مقداردهی اولیه مقدار دهید چون در بدنهٔ سازنده قابل انتساب نیستند. اگر کلاس سازندهٔ پارامتری تعریف کردید و هنوز به سازندهٔ بدون پارامتر نیاز دارید، آن را صریح تعریف کنید.'
    },
    {
        id: 'cpp-destructors',
        num: '35',
        title: 'C++ Destructors',
        group: 'C++ Classes and Objects',
        summary: 'مخرب (Destructor) متد خاصی با نام ~ClassName است که هنگام نابودی شیء به‌طور خودکار اجرا می‌شود. مخرب پارامتری نمی‌گیرد، نوع بازگشتی ندارد و فقط یکی از آن برای هر کلاس وجود دارد. مخرب‌ها پایهٔ مدیریت منابع با RAII هستند و در کلاس‌های پایه باید virtual باشند.',
        points: [
            'ساختار: ~ClassName() بدون پارامتر و بدون نوع بازگشتی؛ مثلاً ~Resource().',
            'زمان اجرا: وقتی شیء محلی از دامنه خارج شود، شیء ساخته‌شده با delete نابود شود یا برنامه پایان یابد.',
            'ترتیب نابودی: اشیا به ترتیب معکوس ساخت نابود می‌شوند؛ در وراثت ابتدا مخرب کلاس مشتق و سپس پایه اجرا می‌شود.',
            'کاربرد: آزادسازی حافظهٔ new، بستن فایل، آزادکردن قفل و هر منبع خارجی.',
            'RAII: منبع را در سازنده بگیرید و در مخرب آزاد کنید تا حتی با خطا یا استثنا هم آزاد شود.',
            'مخرب virtual: در کلاس پایه‌ای که چندریختی دارد مخرب را virtual تعریف کنید تا حذف از طریق اشاره‌گر پایه درست انجام شود.'
        ],
        table: {
            headers: ['ویژگی', 'سازنده', 'مخرب'],
            rows: [
                ['نام', 'نام کلاس', '~نام کلاس'],
                ['پارامتر', 'می‌تواند داشته باشد', 'ندارد'],
                ['نوع بازگشتی', 'ندارد', 'ندارد'],
                ['تعداد', 'چند نسخه', 'فقط یکی'],
                ['زمان فراخوانی', 'هنگام ساخت', 'هنگام نابودی']
            ]
        },
        code: {
            caption: 'ترتیب فراخوانی سازنده و مخرب',
            lang: 'cpp',
            source: `#include <iostream>
#include <string>
using namespace std;

class Resource
{
private:
    string name;

public:
    Resource(const string& n) : name(n)
    {
        cout << "Create " << name << '\\n';
    }

    ~Resource()
    {
        cout << "Destroy " << name << '\\n';
    }
};

int main()
{
    Resource first("A");
    {
        Resource second("B");
    }
    cout << "End of main" << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Create A
Create B
Destroy B
End of main
Destroy A`
        },
        tip: 'در مخرب از پرتاب استثنا پرهیز کنید چون در زمان نابودی شیء می‌تواند برنامه را خاتمه دهد. اگر کلاس پایه‌ای طراحی می‌کنید که از طریق اشاره‌گر پایه حذف خواهد شد، مخرب آن را virtual تعریف کنید تا مخرب کلاس مشتق هم اجرا شود.'
    },
    {
        id: 'cpp-this-pointer',
        num: '36',
        title: 'C++ The this Pointer',
        group: 'C++ Classes and Objects',
        summary: 'در هر متد غیرstatic کلاس، اشاره‌گر this به شیئی اشاره می‌کند که متد روی آن فراخوانی شده است. از this-> برای دسترسی صریح به اعضا استفاده می‌شود و وقتی نام پارامتر با نام عضو یکسان باشد، تمایز ایجاد می‌کند. برگرداندن *this از متدها امکان فراخوانی زنجیره‌ای را فراهم می‌کند.',
        points: [
            'مفهوم: this اشاره‌گری به شیء جاری از نوع ClassName* است و به‌طور خودکار به متد پاس داده می‌شود.',
            'دسترسی به اعضا: this->value معادل value عضو همان شیء است.',
            'رفع ابهام: در setter مثل void setValue(int value) { this->value = value; } نام پارامتر و عضو تفکیک می‌شود.',
            'return *this: برای زنجیره‌ای کردن متدها مثل counter.add(2).add(3) استفاده می‌شود.',
            'متد const: در متد const نوع this به const ClassName* تبدیل می‌شود و تغییر اعضا از طریق آن ممکن نیست.',
            'متد static: متدهای static به شیء خاصی تعلق ندارند و this ندارند.'
        ],
        table: {
            headers: ['کاربرد', 'کد', 'نتیجه'],
            rows: [
                ['دسترسی به عضو', 'this->age', 'سن شیء جاری'],
                ['رفع ابهام', 'this->name = name', 'عضو از پارامتر جدا می‌شود'],
                ['برگشت شیء', 'return *this;', 'فراخوانی زنجیره‌ای'],
                ['نوع در متد عادی', 'ClassName*', 'اشاره‌گر غیرconst'],
                ['نوع در متد const', 'const ClassName*', 'فقط خواندن']
            ]
        },
        code: {
            caption: 'استفاده از this برای دسترسی، رفع ابهام و زنجیرهٔ متدها',
            lang: 'cpp',
            source: `#include <iostream>
using namespace std;

class Counter
{
private:
    int value;

public:
    Counter() : value(0) {}

    Counter& add(int value)
    {
        this->value += value;
        return *this;
    }

    Counter& reset()
    {
        this->value = 0;
        return *this;
    }

    int getValue() const
    {
        return this->value;
    }
};

int main()
{
    Counter counter;
    counter.add(2).add(3).add(5);
    cout << "Value: " << counter.getValue() << '\\n';

    counter.reset().add(7);
    cout << "After reset and add: " << counter.getValue() << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Value: 10
After reset and add: 7`
        },
        tip: 'نیازی نیست در همه‌جا this-> را بنویسید؛ فقط وقتی نام‌ها تداخل دارند یا می‌خواهید اشاره‌گر به شیء را برگردانید از آن استفاده کنید. هنگام برگرداندن *this از متد، نوع بازگشتی را مرجع (ClassName&) تعریف کنید نه مقدار تا کپی اضافه ساخته نشود.'
    },
    {
        id: 'cpp-access-specifiers',
        num: '37',
        title: 'C++ Access Specifiers',
        group: 'C++ Classes and Objects',
        summary: 'سطح دسترسی اعضای کلاس در C++ با public، private و protected تعیین می‌شود. اعضای private فقط از داخل خود کلاس قابل دسترسی‌اند، public از همه‌جا و protected از خود کلاس و کلاس‌های مشتق. این سطوح دسترسی ستون کپسوله‌سازی و پیاده‌سازی صحیح وراثت هستند.',
        points: [
            'public: اعضا از بیرون کلاس نیز با عملگر نقطه یا -> قابل دسترسی‌اند و بخش واسط عمومی کلاس را می‌سازند.',
            'private: فقط متدها و دوستان کلاس به آن دسترسی دارند؛ داده‌های داخلی معمولاً private هستند.',
            'protected: مثل private است اما کلاس‌های مشتق هم می‌توانند به آن دسترسی داشته باشند.',
            'پیش‌فرض: در class پیش‌فرض private و در struct پیش‌فرض public است.',
            'روش طراحی: داده‌ها را private و متدهای لازم را public قرار دهید؛ getter/setter فقط برای اعضای ضروری بنویسید.',
            'دسترسی در وراثت: نحوهٔ وراثت (public/protected/private) سطح دسترسی اعضای پایه در کلاس مشتق را تعیین می‌کند.'
        ],
        table: {
            headers: ['سطح دسترسی', 'داخل کلاس', 'کلاس مشتق', 'بیرون کلاس'],
            rows: [
                ['public', 'بله', 'بله', 'بله'],
                ['protected', 'بله', 'بله', 'خیر'],
                ['private', 'بله', 'خیر', 'خیر'],
                ['class پیش‌فرض', '—', 'private', '—'],
                ['struct پیش‌فرض', '—', 'public', '—']
            ]
        },
        code: {
            caption: 'کپسوله‌سازی حساب بانکی با private و public',
            lang: 'cpp',
            source: `#include <iostream>
#include <string>
using namespace std;

class BankAccount
{
private:
    string owner;
    double balance;

public:
    BankAccount(const string& ownerName, double initialBalance)
        : owner(ownerName), balance(initialBalance)
    {
    }

    void deposit(double amount)
    {
        if (amount > 0) balance += amount;
    }

    bool withdraw(double amount)
    {
        if (amount > 0 && amount <= balance)
        {
            balance -= amount;
            return true;
        }
        return false;
    }

    double getBalance() const
    {
        return balance;
    }
};

int main()
{
    BankAccount account("Ali", 100.0);
    account.deposit(50.0);

    bool ok = account.withdraw(30.0);
    cout << "Withdraw ok: " << boolalpha << ok << '\\n';
    cout << "Balance: " << account.getBalance() << '\\n';
    cout << "Withdraw too much: " << account.withdraw(500.0) << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Withdraw ok: true
Balance: 120
Withdraw too much: false`
        },
        tip: 'اگر همهٔ اعضای کلاس public باشند و بیرون کلاس مستقیماً داده‌ها را تغییر دهد، کپسوله‌سازی عملاً از بین رفته است. برای هر عضو private فقط متدهایی را عمومی کنید که بخشی از رفتار کلاس هستند؛ getter و setter بی‌مورد سطح حمله و پیچیدگی را زیاد می‌کنند.'
    },
    {
        id: 'cpp-encapsulation',
        num: '38',
        title: 'C++ Encapsulation',
        group: 'C++ Classes and Objects',
        summary: 'کپسوله‌سازی یعنی بسته‌بندی داده‌ها و متدهای کار با آن‌ها در یک کلاس و کنترل دسترسی به جزئیات داخلی. با private کردن داده‌ها و ارائهٔ متدهای عمومی، کلاس می‌تواند قواعد و محدودیت‌ها را تضمین کند. این کار وابستگی بیرون به پیاده‌سازی را کم کرده و تغییر آیندهٔ کلاس را آسان‌تر می‌کند.',
        points: [
            'هدف: جلوگیری از تغییر ناخواسته یا نامعتبر داده‌ها از بیرون کلاس.',
            'واسط روشن: فقط متدهای ضروری public می‌شوند و کاربر کلاس با آن‌ها کار می‌کند.',
            'اعتبارسنجی: setter می‌تواند ورودی را بررسی کند؛ مثلاً دما نباید کمتر از صفر مطلق باشد.',
            'تغییر پیاده‌سازی: می‌توان ساختار داخلی را عوض کرد بدون اینکه کد کاربران کلاس بشکند.',
            'مزیت امنیتی و نگهداری: جلوگیری از دستکاری مستقیم موجودی، وضعیت یا منابع حساس.',
            'کپسوله‌سازی در برابر انتزاع: کپسوله‌سازی روی پنهان‌سازی داده و انتزاع روی ساده‌سازی واسط تمرکز دارد.'
        ],
        table: {
            headers: ['بدون کپسوله‌سازی', 'با کپسوله‌سازی'],
            rows: [
                ['داده public و قابل تغییر مستقیم', 'داده private و متدهای کنترل‌شده'],
                ['امکان مقدار نامعتبر', 'اعتبارسنجی در متدها'],
                ['سخت‌شدن تغییر پیاده‌سازی', 'قابل تغییر بدون نقض واسط'],
                ['وابستگی کد بیرونی به جزئیات', 'فقط به واسط عمومی وابسته است']
            ]
        },
        code: {
            caption: 'کلاس دما با اعتبارسنجی مقدار در setter',
            lang: 'cpp',
            source: `#include <iostream>
using namespace std;

class Temperature
{
private:
    double celsius;

public:
    Temperature() : celsius(0) {}

    void setCelsius(double value)
    {
        if (value < -273.15)
        {
            cout << "Invalid temperature ignored." << '\\n';
            return;
        }
        celsius = value;
    }

    double getCelsius() const
    {
        return celsius;
    }

    double getFahrenheit() const
    {
        return celsius * 9.0 / 5.0 + 32.0;
    }
};

int main()
{
    Temperature temp;
    temp.setCelsius(25.0);
    cout << "Celsius: " << temp.getCelsius() << '\\n';
    cout << "Fahrenheit: " << temp.getFahrenheit() << '\\n';

    temp.setCelsius(-300.0);
    cout << "After invalid input: " << temp.getCelsius() << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Celsius: 25
Fahrenheit: 77
Invalid temperature ignored.
After invalid input: 25`
        },
        tip: 'کپسوله‌سازی فقط private کردن داده‌ها نیست؛ باید ناورداهای کلاس (Invariants) را نیز در همهٔ مسیرهای تغییر حفظ کنید. اگر setter و getter برای هر عضو بدون هیچ منطقی می‌گذارید، بهتر است دربارهٔ واقعاً private بودن آن عضو دوباره فکر کنید.'
    },
    {
        id: 'cpp-friend-functions',
        num: '39',
        title: 'C++ Friend Functions',
        group: 'C++ Classes and Objects',
        summary: 'تابع دوست (Friend) تابعی غیرعضو است که با اعلان friend داخل کلاس اجازهٔ دسترسی به اعضای private و protected آن کلاس را می‌گیرد. friend بخشی از واسط عمومی محسوب می‌شود اما متد عضو نیست و this ندارد. از friend بیشتر برای overload عملگرهایی مثل << یا توابع کمکی نزدیک به کلاس استفاده می‌شود.',
        points: [
            'اعلان: داخل کلاس friend returnType name(params); نوشته می‌شود و تعریف بیرون کلاس عادی است.',
            'دسترسی: تابع دوست می‌تواند به اعضای private و protected دسترسی مستقیم داشته باشد.',
            'عدم تقارن: اگر A کلاس B را دوست اعلام کند، B به‌طور خودکار دوست A نیست.',
            'عدم وراثت: friend بودن به کلاس‌های مشتق به ارث نمی‌رسد.',
            'کلاس دوست: friend class Other; به همهٔ اعضای Other اجازهٔ دسترسی می‌دهد که استفادهٔ زیاد از آن کپسوله‌سازی را ضعیف می‌کند.',
            'کاربرد رایج: operator<< برای چاپ کلاس و توابع کمکی تنگاتنگ با پیاده‌سازی کلاس.'
        ],
        table: {
            headers: ['مفهوم', 'توضیح'],
            rows: [
                ['friend function', 'تابع غیرعضو با دسترسی به اعضای خصوصی'],
                ['friend class', 'کلاس دیگر با دسترسی کامل'],
                ['this', 'ندارد، چون عضو کلاس نیست'],
                ['وراثت', 'به ارث نمی‌رسد'],
                ['انتخاب بهتر', 'اگر منطق به وضعیت کلاس نیاز ندارد، تابع معمولی و getter کافی است']
            ]
        },
        code: {
            caption: 'تابع دوست و عملگر خروجی برای کلاس Box',
            lang: 'cpp',
            source: `#include <iostream>
using namespace std;

class Box
{
private:
    double width;

public:
    Box(double w) : width(w) {}

    friend double getWidth(const Box& box);
    friend ostream& operator<<(ostream& out, const Box& box);
};

double getWidth(const Box& box)
{
    return box.width;
}

ostream& operator<<(ostream& out, const Box& box)
{
    out << "Box(" << box.width << ")";
    return out;
}

int main()
{
    Box box(4.5);
    cout << "Width: " << getWidth(box) << '\\n';
    cout << "Box info: " << box << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Width: 4.5
Box info: Box(4.5)`
        },
        tip: 'تا جایی که ممکن است به‌جای friend از متدهای عمومی و getter استفاده کنید تا کپسوله‌سازی حفظ شود. استفادهٔ اصلی و موجه friend در C++ overload کردن عملگر ورودی/خروجی و گاهی عملگرهای دوعملوندی است که به دسترسی دوطرفه نیاز دارند.'
    },
    {
        id: 'cpp-inheritance',
        num: '40',
        title: 'C++ Inheritance',
        group: 'C++ Classes and Objects',
        summary: 'وراثت (Inheritance) به کلاس مشتق اجازه می‌دهد اعضای کلاس پایه را به ارث ببرد و قابلیت‌های جدید اضافه کند. C++ از وراثت تک‌سطحی، چندسطحی و چندگانه پشتیبانی می‌کند و نحوهٔ دسترسی اعضا در کلاس مشتق به نوع وراثت (public، protected یا private) بستگی دارد. وراثت چندگانه می‌تواند به مشکل الماس منجر شود که با وراثت virtual حل می‌شود.',
        points: [
            'ساختار: class Derived : public Base { ... }; کلاس Derived اعضای public و protected کلاس Base را به ارث می‌برد.',
            'وراثت چندسطحی: class Puppy : public Dog و Dog : public Animal؛ زنجیره‌ای از وراثت مجاز است.',
            'وراثت چندگانه: class Duck : public Animal, public Swimmer؛ یک کلاس می‌تواند از چند کلاس پایه ارث ببرد.',
            'مشکل الماس: وقتی دو کلاس پایه از یک ریشه ارث می‌برند و کلاس مشتق از هر دو ارث می‌برد، متغیرهای ریشه دو نسخه می‌شوند؛ با virtual inheritance حل می‌شود.',
            'سطوح دسترسی در وراثت: در وراثت public اعضای public پایه در مشتق public می‌مانند؛ protected به protected و private به private تبدیل می‌شوند.',
            'ترتیب ساخت و نابودی: ابتدا سازندهٔ پایه و سپس سازندهٔ مشتق اجرا می‌شود؛ در نابودی برعکس.'
        ],
        table: {
            headers: ['نوع وراثت', 'public پایه', 'protected پایه', 'private پایه'],
            rows: [
                ['public', 'public', 'protected', 'غیرقابل‌دسترسی'],
                ['protected', 'protected', 'protected', 'غیرقابل‌دسترسی'],
                ['private', 'private', 'private', 'غیرقابل‌دسترسی']
            ]
        },
        code: {
            caption: 'وراثت تک‌سطحی، چندسطحی و چندگانه',
            lang: 'cpp',
            source: `#include <iostream>
using namespace std;

class Animal
{
public:
    void eat() const { cout << "Eating" << '\\n'; }
};

class Dog : public Animal
{
public:
    void bark() const { cout << "Barking" << '\\n'; }
};

class Puppy : public Dog
{
public:
    void play() const { cout << "Playing" << '\\n'; }
};

class Swimmer
{
public:
    void swim() const { cout << "Swimming" << '\\n'; }
};

class Duck : public Animal, public Swimmer
{
public:
    void quack() const { cout << "Quacking" << '\\n'; }
};

int main()
{
    Puppy puppy;
    puppy.eat();
    puppy.bark();
    puppy.play();

    Duck duck;
    duck.eat();
    duck.swim();
    duck.quack();
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Eating
Barking
Playing
Eating
Swimming
Quacking`
        },
        tip: 'وراثت را برای رابطهٔ «هست‌یک» (is-a) به کار ببرید؛ اگر رابطه «دارد» (has-a) است، ترکیب (Composition) انتخاب بهتری است. برای وراثت چندگانه فقط وقتی از آن استفاده کنید که واقعاً لازم است و در هرم‌های الماس از virtual inheritance و دقت در سازنده‌ها استفاده نمایید.'
    },
    {
        id: 'cpp-polymorphism',
        num: '41',
        title: 'C++ Polymorphism',
        group: 'C++ Classes and Objects',
        summary: 'چندریختی (Polymorphism) یعنی یک نام یا واسط واحد می‌تواند رفتارهای متفاوتی داشته باشد. C++ دو نوع چندریختی دارد: زمان کامپایل (Overloading و Template) و زمان اجرا (توابع virtual و کلاس‌های انتزاعی). با virtual function فراخوانی از طریق اشاره‌گر یا ارجاع کلاس پایه در زمان اجرا به نسخهٔ کلاس مشتق هدایت می‌شود.',
        points: [
            'چندریختی زمان کامپایل: Overloading توابع و عملگرها و Templateها بر اساس نوع در زمان کامپایل انتخاب می‌شوند.',
            'تابع virtual: با virtual در کلاس پایه اعلام می‌شود و کلاس مشتق با override آن را بازنویسی می‌کند.',
            'فراخوانی پویا: اگر متدی virtual باشد، فراخوانی از طریق Base* یا Base& به نسخهٔ واقعی شیء مشتق می‌رود.',
            'کلاس انتزاعی: کلاسی که حداقل یک متد pure virtual مثل virtual double area() const = 0; دارد و نمی‌توان از آن شیء ساخت.',
            'مخرب virtual: کلاس پایه‌ای که چندریختی دارد باید مخرب virtual داشته باشد تا حذف از طریق اشاره‌گر پایه امن باشد.',
            'برای جلوگیری از خطا: استفاده از override در کلاس مشتق به کامپایلر کمک می‌کند امضای درست را بررسی کند.'
        ],
        table: {
            headers: ['نوع چندریختی', 'زمان تصمیم', 'ابزار'],
            rows: [
                ['ایستا', 'کامپایل', 'Overloading / Template'],
                ['پویا', 'اجرا', 'virtual function'],
                ['کلاس انتزاعی', '—', 'متد pure virtual = 0'],
                ['فراخوانی پویا', '—', 'از طریق Base* یا Base&'],
                ['مخرب', '—', 'virtual ~Base()']
            ]
        },
        code: {
            caption: 'کلاس انتزاعی Shape و فراخوانی پویا',
            lang: 'cpp',
            source: `#include <iostream>
#include <vector>
using namespace std;

class Shape
{
public:
    virtual double area() const = 0;
    virtual ~Shape() {}
};

class Circle : public Shape
{
private:
    double radius;

public:
    Circle(double r) : radius(r) {}
    double area() const override
    {
        return 3.14159 * radius * radius;
    }
};

class Rectangle : public Shape
{
private:
    double width;
    double height;

public:
    Rectangle(double w, double h) : width(w), height(h) {}
    double area() const override
    {
        return width * height;
    }
};

int main()
{
    Circle circle(2.0);
    Rectangle rectangle(4.0, 5.0);

    vector<Shape*> shapes = { &circle, &rectangle };
    for (Shape* shape : shapes)
    {
        cout << "Area: " << shape->area() << '\\n';
    }
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Area: 12.5664
Area: 20`
        },
        tip: 'برای چندریختی واقعی از اشاره‌گر یا ارجاع کلاس پایه استفاده کنید؛ اگر شیء را با مقدار به تابع بفرستید، برش شیء (Object Slicing) رخ می‌دهد و بخش مشتق حذف می‌شود. همیشه در کلاس‌های پایهٔ چندریختی مخرب virtual تعریف کنید.'
    },
    {
        id: 'cpp-operator-overloading',
        num: '42',
        title: 'C++ Operator Overloading',
        group: 'C++ Classes and Objects',
        summary: 'بارگذاری عملگر (Operator Overloading) به کلاس‌های سفارشی اجازه می‌دهد با نحو طبیعی عملگرهای C++ مثل +، ==، [] و << کار کنند. عملگر به‌صورت تابع عضو یا تابع غیرعضو (اغلب friend) پیاده می‌شود. همهٔ عملگرها قابل بارگذاری نیستند و رفتار بارگذاری‌شده باید شهودی و بدون ابهام باشد.',
        points: [
            'تابع عضو: Complex operator+(const Complex& other) const { ... } برای عملگرهای دوعملوندی که عملوند چپ شیء کلاس است.',
            'تابع دوست: ostream& operator<<(ostream& out, const Complex& c) برای چاپ شیء با cout.',
            'عملگرهای تک‌عملوندی: مثل ++، -- و ! به‌صورت عضو یا غیرعضو پیاده می‌شوند؛ ++ پیشوندی و پسوندی امضای متفاوت دارند.',
            'عملگرهای مقایسه و اندیس: ==، !=، < و [] را می‌توان برای کلاس تعریف کرد تا با مجموعه‌ها و الگوریتم‌ها کار کنند.',
            'محدودیت‌ها: نمی‌توان عملگر جدید ساخت یا معنای عملگرهای داخلی را تغییر داد؛ عملگرهایی مثل . و :: و ?: و sizeof قابل بارگذاری نیستند.',
            'قاعده طراحی: فقط وقتی بارگذاری عملگر معنا و مزیت خوانایی دارد آن را انجام دهید و از رفتار غافلگیرکننده پرهیز کنید.'
        ],
        table: {
            headers: ['عملگر', 'امضای رایج', 'توضیح'],
            rows: [
                ['+', 'Complex operator+(const Complex&) const', 'جمع دو شیء'],
                ['==', 'bool operator==(const Complex&) const', 'مقایسه'],
                ['[]', 'T& operator[](int i)', 'دسترسی اندیسی'],
                ['<<', 'ostream& operator<<(ostream&, const T&)', 'چاپ با cout'],
                ['++', 'T& operator++()', 'پیشوندی']
            ]
        },
        code: {
            caption: 'بارگذاری +، == و << برای کلاس Complex',
            lang: 'cpp',
            source: `#include <iostream>
using namespace std;

class Complex
{
public:
    double real;
    double imag;

    Complex(double r = 0, double i = 0) : real(r), imag(i) {}

    Complex operator+(const Complex& other) const
    {
        return Complex(real + other.real, imag + other.imag);
    }

    bool operator==(const Complex& other) const
    {
        return real == other.real && imag == other.imag;
    }
};

ostream& operator<<(ostream& out, const Complex& c)
{
    out << c.real;
    if (c.imag >= 0) out << '+';
    out << c.imag << "i";
    return out;
}

int main()
{
    Complex a(2, 3);
    Complex b(3, 4);
    Complex sum = a + b;

    cout << "Sum: " << sum << '\\n';
    cout << boolalpha << "Equal: " << (a == b) << '\\n';
    cout << "Same value: " << (a == Complex(2, 3)) << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Sum: 5+7i
Equal: false
Same value: true`
        },
        tip: 'عملگرها را به‌گونه‌ای پیاده کنید که کاربران کلاس انتظار دارند؛ مثلاً + نباید شیء اصلی را تغییر دهد. در صورت امکان عملگرهای غیرحافظه‌بر (non-member) را برای عملوندهای ساده‌تر (سمت چپ غیرکلاسی) تعریف کنید یا از friend برای دسترسی به اعضای خصوصی استفاده نمایید.'
    },
    {
        id: 'cpp-templates',
        num: '43',
        title: 'C++ Templates',
        group: 'C++ Classes and Objects',
        summary: 'قالب (Template) مکانیزمی برای نوشتن کد عمومی است که بدون تکرار، با انواع دادهٔ مختلف کار می‌کند. تابع قالب در زمان کامپایل برای هر نوعی که استفاده شود نمونه‌سازی می‌شود و کلاس قالب می‌تواند اعضا و متدهای وابسته به نوع داشته باشد. کتابخانهٔ استاندارد C++ مثل vector و map بر پایهٔ قالب‌ها ساخته شده است.',
        points: [
            'تابع قالب: template <typename T> T maxValue(T a, T b) { return (a > b) ? a : b; } نوع T از آرگومان استنتاج می‌شود.',
            'کلاس قالب: template <typename T> class Box { T value; ... }; هنگام ساخت شیء نوع را مشخص می‌کنید: Box<int> b(42);',
            'چند پارامتر نوع: template <typename T, typename U> می‌توان چند نوع مختلف را پشتیبانی کرد.',
            'نمونه‌سازی: کد برای هر نوع استفاده‌شده در زمان کامپایل تولید می‌شود؛ خطاهای نوع هنگام استفاده گزارش می‌شوند.',
            'تخصص (Specialization): می‌توان برای نوع خاص مثل const char* نسخهٔ ویژه تعریف کرد اگر رفتار عمومی مناسب نباشد.',
            'مزیت: حذف کد تکراری و افزایش ایمنی نوع در Structures و الگوریتم‌های عمومی.'
        ],
        table: {
            headers: ['مفهوم', 'نمونه', 'کاربرد'],
            rows: [
                ['Function Template', 'template <typename T> T maxValue(T, T)', 'توابع عمومی'],
                ['Class Template', 'template <typename T> class Box', 'ظرف‌ها و ساختارهای عمومی'],
                ['چند نوع', 'template <typename T, typename U>', 'تابع تبدیل یا زوج'],
                ['نمونه‌سازی', 'maxValue<int>(2, 3)', 'تعیین صریح نوع'],
                ['STL', 'vector<int>', 'ساخته‌شده با Template']
            ]
        },
        code: {
            caption: 'تابع قالب و کلاس قالب',
            lang: 'cpp',
            source: `#include <iostream>
#include <string>
using namespace std;

template <typename T>
T maxValue(T a, T b)
{
    return (a > b) ? a : b;
}

template <typename T>
class Box
{
private:
    T value;

public:
    Box(T v) : value(v) {}
    T get() const { return value; }
    void set(T v) { value = v; }
};

int main()
{
    cout << "Max int: " << maxValue(4, 9) << '\\n';
    cout << "Max double: " << maxValue(2.5, 4.5) << '\\n';

    Box<int> intBox(42);
    Box<string> textBox("hello");

    cout << "Box int: " << intBox.get() << '\\n';
    cout << "Box string: " << textBox.get() << '\\n';

    intBox.set(99);
    cout << "Updated box: " << intBox.get() << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Max int: 9
Max double: 4.5
Box int: 42
Box string: hello
Updated box: 99`
        },
        tip: 'قالب‌ها معمولاً باید در فایل هدر تعریف شوند چون کامپایلر برای نمونه‌سازی به کد کامل نیاز دارد. در پیام‌های خطای قالب‌ها ممکن است متن طولانی ببینید؛ اغلب علت در نوعی است که متدهای لازم را ندارد، پس الزامات نوع T را در مستندات مشخص کنید.'
    }
);
