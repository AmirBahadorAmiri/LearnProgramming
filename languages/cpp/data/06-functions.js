COURSE_LESSONS.push(
    {
        id: 'cpp-functions',
        num: '25',
        title: 'C++ Functions',
        group: 'C++ Functions',
        summary: 'تابع بلوکی از کد با نام مشخص است که یک کار را انجام می‌دهد و می‌تواند ورودی بگیرد و خروجی برگرداند. توابع کد را ماژولار، قابل‌استفادهٔ مجدد و قابل‌تست می‌کنند. هر برنامهٔ C++ حداقل یک تابع به نام main دارد که اجرا از آن شروع می‌شود.',
        points: [
            'تعریف: returnType name(parameters) { body } مثل int add(int a, int b) { return a + b; }',
            'اعلان و تعریف: اعلان (Prototype) امضای تابع را قبل از main اعلام می‌کند و تعریف بدنه را می‌دهد؛ تعریف می‌تواند بعد از main باشد.',
            'فراخوانی: با نوشتن نام تابع و آرگومان‌ها مثل add(4, 6) تابع اجرا می‌شود.',
            'تابع void: خروجی برنمی‌گرداند و با return; یا رسیدن به انتهای بدنه تمام می‌شود.',
            'پاس دادن با مقدار: پارامترها به‌طور پیش‌فرض کپی می‌شوند و تغییر آن‌ها روی آرگومان اصلی اثر ندارد.',
            'مزایا: کاهش تکرار، خوانایی، تست‌پذیری و تقسیم مسئله به بخش‌های کوچک‌تر.',
            'نکته: نام تابع و نوع پارامترها با هم امضای تابع را می‌سازند؛ تابع را قبل از استفاده اعلان یا تعریف کنید.'
        ],
        table: {
            headers: ['بخش', 'نمونه', 'توضیح'],
            rows: [
                ['نوع بازگشتی', 'int', 'نوع مقدار خروجی'],
                ['نام', 'add', 'شناسهٔ تابع'],
                ['پارامترها', '(int a, int b)', 'ورودی‌های تابع'],
                ['بدنه', '{ return a + b; }', 'کد اجرایی'],
                ['اعلان', 'int add(int a, int b);', 'قبل از فراخوانی']
            ]
        },
        code: {
            caption: 'تعریف، اعلان و فراخوانی تابع',
            lang: 'cpp',
            source: `#include <iostream>
#include <string>
using namespace std;

int add(int a, int b);
int square(int n);

void greet(const string& name)
{
    cout << "Hello, " << name << "!" << '\\n';
}

int main()
{
    cout << "Sum: " << add(4, 6) << '\\n';
    cout << "Square: " << square(5) << '\\n';
    greet("Ali");
    return 0;
}

int add(int a, int b)
{
    return a + b;
}

int square(int n)
{
    return n * n;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Sum: 10
Square: 25
Hello, Ali!`
        },
        tip: 'هر تابع را کوچک و تک‌مسئولیتی نگه دارید و نام آن را طوری انتخاب کنید که کارش را برساند. اگر تابعی به دادهٔ زیادی نیاز دارد، به‌جای پارامترهای زیاد، داده‌ها را در یک struct یا کلاس سازمان‌دهی کنید.'
    },
    {
        id: 'cpp-function-parameters',
        num: '26',
        title: 'C++ Function Parameters',
        group: 'C++ Functions',
        summary: 'پارامترها ورودی‌های تابع هستند و هنگام فراخوانی با آرگومان‌ها مقدار می‌گیرند. C++ امکان مقدار پیش‌فرض، چند پارامتر، بازگشت مقدار، پاس دادن با ارجاع، آرایه و ساختار را فراهم می‌کند. انتخاب روش پاس دادن بر کارایی و امکان تغییر دادهٔ اصلی اثر دارد.',
        points: [
            'پارامتر و آرگومان: در تعریف تابع پارامتر و در فراخوانی آرگومان نامیده می‌شود؛ int add(int a, int b) با add(2, 3) صدا زده می‌شود.',
            'مقدار پیش‌فرض: پارامترهای دارای مقدار پیش‌فرض باید در انتهای فهرست پارامترها باشند؛ double area(double w, double h = 10).',
            'چند پارامتر و بازگشت: تابع می‌تواند چند پارامتر بگیرد و یک مقدار (یا struct) برگرداند؛ return نوع را باید با نوع بازگشتی سازگار باشد.',
            'پاس با ارجاع: برای تغییر آرگومان اصلی یا جلوگیری از کپی، از int& یا const string& استفاده کنید.',
            'پاس آرایه: آرایه به‌صورت اشاره‌گر پاس می‌شود؛ اندازه را جداگانه بفرستید یا از std::array/vector استفاده کنید.',
            'پاس ساختار: ساختار به‌طور پیش‌فرض کپی می‌شود؛ برای تغییر از Point& و برای خواندن از const Point& استفاده کنید.',
            'نمونهٔ واقعی: محاسبهٔ مساحت با مقدار پیش‌فرض، جابه‌جایی دو متغیر با ارجاع و مجموع آرایه.'
        ],
        table: {
            headers: ['روش', 'امضا', 'اثر'],
            rows: [
                ['با مقدار', 'void f(int x)', 'کپی می‌گیرد، تغییر اثر ندارد'],
                ['با ارجاع', 'void f(int& x)', 'مقدار اصلی تغییر می‌کند'],
                ['ارجاع ثابت', 'void f(const string& s)', 'بدون کپی و بدون تغییر'],
                ['آرایه', 'int sum(const int a[], int n)', 'به اشاره‌گر تبدیل می‌شود'],
                ['پیش‌فرض', 'double area(double w, double h = 10)', 'آرگومان دوم اختیاری']
            ]
        },
        code: {
            caption: 'مقدار پیش‌فرض، پاس با ارجاع، آرایه و ساختار',
            lang: 'cpp',
            source: `#include <iostream>
#include <cmath>
using namespace std;

struct Point
{
    double x;
    double y;
};

double rectangleArea(double width, double height = 10.0)
{
    return width * height;
}

void swapValues(int& a, int& b)
{
    int temp = a;
    a = b;
    b = temp;
}

int sumArray(const int values[], int size)
{
    int sum = 0;
    for (int i = 0; i < size; i++) sum += values[i];
    return sum;
}

double distanceFromOrigin(const Point& p)
{
    return sqrt(p.x * p.x + p.y * p.y);
}

int main()
{
    cout << "Area default: " << rectangleArea(5) << '\\n';
    cout << "Area custom: " << rectangleArea(5, 6) << '\\n';

    int a = 1, b = 2;
    swapValues(a, b);
    cout << "After swap: " << a << ' ' << b << '\\n';

    int values[] = { 10, 20, 30 };
    cout << "Array sum: " << sumArray(values, 3) << '\\n';

    Point p = { 3, 4 };
    cout << "Distance: " << distanceFromOrigin(p) << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Area default: 50
Area custom: 30
After swap: 2 1
Array sum: 60
Distance: 5`
        },
        tip: 'برای داده‌های بزرگ‌تر از چند بایت که فقط خوانده می‌شوند از const& استفاده کنید تا هم کپی اضافه نشود و هم تابع نتواند به‌اشتباه داده را تغییر دهد. در آرایه‌های خام هرگز به اندازهٔ آرایه در تابع اعتماد نکنید و اندازه را جداگانه بفرستید.'
    },
    {
        id: 'cpp-function-overloading',
        num: '27',
        title: 'C++ Function Overloading',
        group: 'C++ Functions',
        summary: 'بازنویسی تابع (Overloading) یعنی چند تابع با یک نام اما فهرست پارامترهای متفاوت داشته باشیم. کامپایلر بر اساس تعداد یا نوع آرگومان‌ها در زمان کامپایل تشخیص می‌دهد کدام نسخه را صدا بزند. تفاوت فقط در نوع بازگشتی برای Overloading کافی نیست.',
        points: [
            'تعریف: چند تابع با نام یکسان و امضای متفاوت؛ مثل add(int, int) و add(double, double).',
            'تفاوت امضا: تعداد، نوع یا ترتیب پارامترها می‌تواند متفاوت باشد؛ فقط تغییر نوع بازگشتی مجاز نیست.',
            'تشخیص در کامپایل: کامپایلر بر اساس نوع آرگومان‌ها نسخهٔ مناسب را انتخاب می‌کند و در صورت ابهام خطا می‌دهد.',
            'تبدیل ضمنی: اگر نسخهٔ دقیق وجود نداشته باشد، تبدیل‌های ضمنی بررسی می‌شوند و ممکن است باعث ابهام شوند.',
            'کاربرد: توابع چاپ برای انواع مختلف، سازنده‌های مختلف و عملیات ریاضی با نوع‌های متفاوت.',
            'تفاوت با template: Overloading برای تعداد محدودی نوع مشخص است؛ template برای انواع عمومی‌تر به کار می‌رود.'
        ],
        table: {
            headers: ['امضا', 'مجاز؟', 'توضیح'],
            rows: [
                ['add(int, int)', 'بله', 'نسخهٔ صحیح'],
                ['add(double, double)', 'بله', 'نسخهٔ اعشاری'],
                ['add(int, int, int)', 'بله', 'تعداد پارامتر متفاوت'],
                ['add(int, int) با خروجی double', 'خیر', 'فقط نوع بازگشتی متفاوت است'],
                ['print(int) و print(string)', 'بله', 'نوع پارامتر متفاوت']
            ]
        },
        code: {
            caption: 'چند نسخه از تابع add و print',
            lang: 'cpp',
            source: `#include <iostream>
#include <string>
using namespace std;

int add(int a, int b)
{
    return a + b;
}

double add(double a, double b)
{
    return a + b;
}

string add(const string& a, const string& b)
{
    return a + b;
}

void print(int value) { cout << "Print int: " << value << '\\n'; }
void print(const string& value) { cout << "Print string: " << value << '\\n'; }
void print(double value) { cout << "Print double: " << value << '\\n'; }

int main()
{
    cout << "Int: " << add(10, 20) << '\\n';
    cout << "Double: " << add(2.5, 5.0) << '\\n';
    cout << "String: " << add(string("Hello "), string("C++")) << '\\n';

    print(5);
    print("C++");
    print(2.5);
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Int: 30
Double: 7.5
String: Hello C++
Print int: 5
Print string: C++
Print double: 2.5`
        },
        tip: 'Overloading را زمانی به کار ببرید که همهٔ نسخه‌ها یک مفهوم واحد را انجام می‌دهند؛ اگر رفتار نسخه‌ها متفاوت است نام‌های جداگانه واضح‌ترند. مراقب ابهام بین int و double و unsigned باشید و در صورت نیاز برای جلوگیری از تبدیل‌های ناخواسته از explicit یا template استفاده کنید.'
    },
    {
        id: 'cpp-scope',
        num: '28',
        title: 'C++ Scope',
        group: 'C++ Functions',
        summary: 'دامنه (Scope) مشخص می‌کند یک نام در کدام بخش برنامه قابل دسترسی است. متغیرها می‌توانند دامنهٔ بلوکی، تابعی یا سراسری داشته باشند و متغیر داخلی می‌تواند متغیر بیرونی را سایه بیندازد. طول عمر متغیر نشان می‌دهد مقدار آن از چه زمانی تا چه زمانی در حافظه باقی می‌ماند.',
        points: [
            'دامنهٔ بلوکی: متغیر تعریف‌شده داخل { } فقط تا پایان همان بلوک قابل استفاده است.',
            'دامنهٔ تابعی/پارامتری: پارامترها و متغیرهای محلی تابع فقط داخل تابع معتبرند.',
            'دامنهٔ سراسری: متغیر تعریف‌شده بیرون همهٔ توابع از همه‌جا قابل دسترسی است اما استفادهٔ زیاد از آن‌ها نگهداری کد را سخت می‌کند.',
            'سایه‌زدن (Shadowing): متغیر محلی با نام یکسان متغیر بیرونی را پنهان می‌کند؛ برای دسترسی به سراسری از عملگر :: استفاده کنید.',
            'static محلی: متغیر static داخل تابع فقط یک بار ساخته می‌شود و مقدارش بین فراخوانی‌ها حفظ می‌شود.',
            'طول عمر: متغیر محلی در پایان بلوک نابود و متغیر سراسری در پایان برنامه نابود می‌شود.'
        ],
        table: {
            headers: ['نوع دامنه', 'محل تعریف', 'دسترسی'],
            rows: [
                ['بلوکی', 'داخل { }', 'تا پایان بلوک'],
                ['پارامتری', 'امضای تابع', 'داخل تابع'],
                ['محلی', 'بدنهٔ تابع', 'داخل تابع'],
                ['سراسری', 'بیرون توابع', 'همه‌جای برنامه'],
                ['static محلی', 'داخل تابع با static', 'فقط داخل تابع، عمر تا پایان برنامه']
            ]
        },
        code: {
            caption: 'دامنهٔ بلوکی، سایه‌زدن، سراسری و static محلی',
            lang: 'cpp',
            source: `#include <iostream>
using namespace std;

int value = 100;

void showValues()
{
    int value = 50;
    cout << "Local: " << value << '\\n';
    cout << "Global: " << ::value << '\\n';
}

void countCalls()
{
    static int counter = 0;
    counter++;
    cout << "Counter: " << counter << '\\n';
}

int main()
{
    int value = 10;
    {
        int value = 20;
        cout << "Block: " << value << '\\n';
    }
    cout << "Main: " << value << '\\n';

    showValues();
    countCalls();
    countCalls();
    countCalls();
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Block: 20
Main: 10
Local: 50
Global: 100
Counter: 1
Counter: 2
Counter: 3`
        },
        tip: 'از متغیرهای سراسری جز برای ثابت‌ها یا وضعیت واقعاً مشترک استفاده نکنید؛ آن‌ها وابستگی پنهان ایجاد می‌کنند و تست را سخت می‌سازند. نام متغیرهای داخلی را طوری انتخاب کنید که سایه‌زدن ناخواسته رخ ندهد و اگر عمداً سایه می‌زنید، خوانایی را با نام‌گذاری روشن حفظ کنید.'
    },
    {
        id: 'cpp-recursion',
        num: '29',
        title: 'C++ Recursion',
        group: 'C++ Functions',
        summary: 'بازگشت (Recursion) زمانی است که تابع خودش را فراخوانی می‌کند تا مسئله را به نسخهٔ کوچک‌تر تبدیل کند. هر تابع بازگشتی باید حالت پایه (Base Case) داشته باشد تا فراخوانی‌ها متوقف شوند. بازگشت برای مسائل درختی و تقسیم‌وغلبه مناسب است اما عمق زیاد آن پشته را پر کرده و خطای Stack Overflow می‌دهد.',
        points: [
            'حالت پایه: شرطی که بدون فراخوانی مجدد مقدار نهایی را برمی‌گرداند؛ مثل if (n == 0) return 1; در فاکتوریل.',
            'حالت بازگشتی: مسئله را کوچک‌تر و تابع را دوباره صدا می‌زند: return n * factorial(n - 1);',
            'پشتهٔ فراخوانی: هر فراخوانی یک قاب روی پشته می‌سازد؛ پس از بازگشت مقدار، قاب‌ها به ترتیب آزاد می‌شوند.',
            'خطر: نبودن یا اشتباه بودن حالت پایه باعث بازگشت بی‌نهایت و سرریز پشته می‌شود.',
            'کارایی: فیبوناچی بازگشتی ساده O(2^n) است؛ با Memoization یا نسخهٔ حلقه‌ای به O(n) بهبود می‌یابد.',
            'کاربرد: پیمایش درخت، جستجوی عمق‌اول، مرتب‌سازی ادغامی و تقسیم مسئله به زیرمسئله‌های مشابه.'
        ],
        table: {
            headers: ['مسئله', 'حالت پایه', 'حالت بازگشتی'],
            rows: [
                ['فاکتوریل', 'n <= 1 → 1', 'n * factorial(n - 1)'],
                ['فیبوناچی', 'n <= 1 → n', 'fib(n - 1) + fib(n - 2)'],
                ['جمع ارقام', 'n < 10 → n', 'n % 10 + sumDigits(n / 10)'],
                ['توان', 'exp == 0 → 1', 'base * power(base, exp - 1)']
            ]
        },
        code: {
            caption: 'فاکتوریل، فیبوناچی و جمع ارقام به‌صورت بازگشتی',
            lang: 'cpp',
            source: `#include <iostream>
using namespace std;

long long factorial(int n)
{
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}

int fibonacci(int n)
{
    if (n <= 1) return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
}

int sumDigits(int n)
{
    if (n < 10) return n;
    return n % 10 + sumDigits(n / 10);
}

int main()
{
    cout << "Factorial(5): " << factorial(5) << '\\n';
    cout << "Fibonacci(7): " << fibonacci(7) << '\\n';
    cout << "Sum digits(1234): " << sumDigits(1234) << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Factorial(5): 120
Fibonacci(7): 13
Sum digits(1234): 10`
        },
        tip: 'قبل از هر فراخوانی بازگشتی مطمئن شوید مسئله به حالت پایه نزدیک می‌شود. برای ورودی‌های بزرگ یا مسائلی مثل فیبوناچی که زیرمسئله‌ها تکرار می‌شوند، نسخهٔ حلقه‌ای یا Memoization معمولاً سریع‌تر و امن‌تر است.'
    },
    {
        id: 'cpp-lambda',
        num: '30',
        title: 'C++ Lambda',
        group: 'C++ Functions',
        summary: 'Lambda یک تابع بی‌نام و درون‌خطی است که از C++11 اضافه شد و برای منطق کوتاه و یک‌بارمصرف عالی است. ساختار آن [capture](parameters) -> returnType { body } است و نوع بازگشتی معمولاً خودکار استنتاج می‌شود. Lambdaها بیشتر به‌عنوان predicate یا comparator به الگوریتم‌های STL پاس داده می‌شوند.',
        points: [
            'ساختار: [capture](params) { body } مثل auto add = [](int a, int b) { return a + b; };',
            'گرفتن متغیر (Capture): [] هیچ متغیری نمی‌گیرد، [x] با مقدار، [&x] با ارجاع، [=] همه با مقدار و [&] همه با ارجاع.',
            'تغییر متغیر گرفته‌شده: برای تغییر متغیر کپی‌شده داخل lambda باید mutable اضافه کنید؛ تغییر روی نسخهٔ اصلی اثر ندارد.',
            'نوع بازگشتی: معمولاً استنتاج می‌شود؛ در صورت نیاز با -> type صریح مشخص کنید.',
            'کاربرد در الگوریتم: std::sort(v.begin(), v.end(), [](int a, int b) { return a > b; }); برای مرتب‌سازی نزولی.',
            'تفاوت با تابع: lambda می‌تواند متغیرهای محلی اطراف خود را capture کند و برای توابع کوچک خواناتر است.'
        ],
        table: {
            headers: ['Capture', 'معنی', 'مثال'],
            rows: [
                ['[]', 'بدون دسترسی به بیرون', '[](int x) { return x * 2; }'],
                ['[x]', 'کپی متغیر x', '[x](int v) { return v + x; }'],
                ['[&x]', 'ارجاع به x', '[&x](int v) { x += v; }'],
                ['[=]', 'کپی همهٔ متغیرهای استفاده‌شده', '[=](int v) { return v + x; }'],
                ['[&]', 'ارجاع به همهٔ متغیرهای استفاده‌شده', '[&](int v) { total += v; }'],
                ['[&, y]', 'همه با ارجاع جز y با مقدار', '[&, y](int v) { ... }']
            ]
        },
        code: {
            caption: 'Lambda با capture، تغییر متغیر و مرتب‌سازی',
            lang: 'cpp',
            source: `#include <iostream>
#include <string>
#include <vector>
#include <algorithm>
using namespace std;

int main()
{
    int factor = 3;
    auto multiply = [factor](int value) { return value * factor; };
    cout << "Multiply: " << multiply(7) << '\\n';

    int total = 0;
    auto addToTotal = [&total](int value) { total += value; };
    addToTotal(5);
    addToTotal(10);
    cout << "Total: " << total << '\\n';

    auto greet = [](const string& name) { cout << "Hello, " << name << "!" << '\\n'; };
    greet("C++");

    vector<int> numbers = { 5, 2, 8, 1 };
    sort(numbers.begin(), numbers.end(), [](int a, int b) { return a > b; });

    cout << "Sorted: ";
    for (int i = 0; i < numbers.size(); i++)
    {
        if (i > 0) cout << ' ';
        cout << numbers[i];
    }
    cout << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Multiply: 21
Total: 15
Hello, C++!
Sorted: 8 5 2 1`
        },
        tip: 'در Lambdaهای ارجاعی ([&]) مراقب باشید متغیرهای گرفته‌شده تا زمان اجرای lambda زنده بمانند؛ اگر lambda را از تابع برگردانید یا در جای دیگری ذخیره کنید، ارجاع‌ها می‌توانند معلق شوند. برای منطق بلند یا قابل‌استفادهٔ مجدد، تابع نام‌دار خواناتر است.'
    }
);
