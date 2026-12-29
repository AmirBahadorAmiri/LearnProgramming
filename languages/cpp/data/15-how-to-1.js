COURSE_LESSONS.push(
    {
        id: 'cpp-how-tos',
        num: '68',
        title: 'C++ How Tos',
        group: 'C++ How To',
        summary: 'بخش How To مجموعه‌ای از برنامه‌های کوتاه و پرکاربرد C++ است که هر کدام یک مسئلهٔ مشخص را حل می‌کنند. هدف این بخش یادگیری الگوهای تکرارشونده است: خواندن ورودی، پردازش با حلقه یا تابع، بررسی حالت‌های مرزی و چاپ خروجی روشن. با تسلط بر این الگوها می‌توانید مسائل بزرگ‌تر را سریع‌تر طراحی کنید.',
        points: [
            'ساختار ثابت هر برنامه: includeها، تابع کمک در صورت نیاز، تابع main و خروجی مشخص.',
            'ورودی: در محیط تعاملی از cin استفاده کنید؛ در مثال‌های این درسنامه برای خروجی قطعی مقادیر نمونه داخل کد قرار داده شده‌اند.',
            'پردازش: حلقه‌ها برای ارقام عدد، رشته‌ها و آرایه‌ها؛ توابع برای جداسازی منطق قابل‌تست.',
            'خروجی: متن همراه با مقدار و خط جدید؛ برای bool از boolalpha و برای اعشار از fixed/setprecision.',
            'حالت‌های مرزی: صفر، عدد منفی، رشتهٔ خالی، ورودی تک‌عضوی و مقادیر بزرگ را فراموش نکنید.',
            'تمرین: هر مثال را تغییر دهید (ورودی، نوع داده، شرط) و خروجی را پیش‌بینی کنید تا الگو در ذهن تثبیت شود.'
        ],
        table: {
            headers: ['دسته', 'مثال‌ها', 'مهارت اصلی'],
            rows: [
                ['اعداد', 'جمع، فرد/زوج، معکوس، ارقام، آرمسترانگ', 'حلقه و % و /'],
                ['رشته', 'شمارش کلمات، حذف صامت‌ها، پالاندورم', 'پیمایش کاراکتر و string'],
                ['آرایه', 'جمع، میانگین، مرتب‌سازی، بزرگ‌ترین', 'vector و الگوریتم‌ها'],
                ['سری‌ها', 'فاکتوریل، فیبوناچی، GCD، عدد اول', 'حلقه، بازگشت و منطق'],
                ['STL', 'پیمایش vector و map', 'range-based for و ساختار داده']
            ]
        },
        code: {
            caption: 'الگوی خواندن دو عدد از رشته و محاسبهٔ مجموع (قابل تبدیل به cin)',
            lang: 'cpp',
            source: `#include <iostream>
#include <sstream>
using namespace std;

int main()
{
    istringstream input("15 27");
    int a, b;
    input >> a >> b;

    int sum = a + b;
    cout << "a = " << a << ", b = " << b << '\\n';
    cout << "Sum = " << sum << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `a = 15, b = 27
Sum = 42`
        },
        tip: 'برای تبدیل مثال‌های غیرتعاملی به برنامه‌ای که از کاربر ورودی می‌گیرد، istringstream و رشتهٔ ورودی را حذف کنید و جای آن از cin استفاده نمایید. در پایان هر مثال از خودتان بپرسید اگر ورودی صفر، منفی یا خیلی بزرگ باشد چه اتفاقی می‌افتد.'
    },
    {
        id: 'cpp-add-two-numbers',
        num: '69',
        title: 'C++ Add Two Numbers',
        group: 'C++ How To',
        summary: 'جمع دو عدد ساده‌ترین برنامهٔ تمرینی است اما فرصت خوبی برای تمرین تعریف متغیر، خواندن ورودی، تابع و نمایش خروجی است. در این درس جمع دو عدد صحیح و دو عدد اعشاری را در یک تابع انجام می‌دهیم و نتیجه را با دقت مناسب چاپ می‌کنیم.',
        points: [
            'خواندن ورودی: int a, b; cin >> a >> b; دو عدد را با فاصله یا خط جدید می‌خواند.',
            'محاسبه: int sum = a + b; یا مستقیماً در خروجی cout << a + b;',
            'اعشاری: برای اعداد اعشاری از double استفاده کنید تا بخش اعشار حفظ شود.',
            'تابع: int add(int a, int b) { return a + b; } منطق را قابل‌استفادهٔ مجدد می‌کند.',
            'نمایش: متن راهنما قبل از cin و خروجی خوانا بعد از محاسبه؛ در مثال قطعی از مقادیر ثابت استفاده شده است.',
            'سرریز: برای اعداد بسیار بزرگ long long یا double انتخاب کنید و محدودهٔ نوع را در نظر بگیرید.'
        ],
        table: {
            headers: ['نوع', 'نمونه کد', 'خروجی'],
            rows: [
                ['int', 'int a = 15, b = 27; a + b', '42'],
                ['double', '2.5 + 5.0', '7.5'],
                ['تابع', 'add(15, 27)', '42'],
                ['ورودی', 'cin >> a >> b;', 'دو عدد از کاربر']
            ]
        },
        code: {
            caption: 'جمع دو عدد صحیح و اعشاری با تابع',
            lang: 'cpp',
            source: `#include <iostream>
using namespace std;

int add(int a, int b)
{
    return a + b;
}

double add(double a, double b)
{
    return a + b;
}

int main()
{
    int a = 15;
    int b = 27;

    cout << "Sum of integers: " << add(a, b) << '\\n';

    double x = 2.5;
    double y = 5.0;
    cout << "Sum of doubles: " << add(x, y) << '\\n';

    int c = -10;
    int d = 3;
    cout << "Sum with negative: " << add(c, d) << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Sum of integers: 42
Sum of doubles: 7.5
Sum with negative: -7`
        },
        tip: 'برای دریافت عدد از کاربر همیشه فرض کنید ورودی ممکن است نامعتبر باشد؛ در برنامه‌های واقعی موفقیت cin را بررسی کنید. اگر هر دو عدد int باشند، جمعشان int است؛ برای جلوگیری از سرریز در اعداد بزرگ از long long استفاده کنید یا قبل از جمع حداقل یکی را به double تبدیل نمایید.'
    },
    {
        id: 'cpp-swap-two-variables',
        num: '70',
        title: 'C++ Swap Two Variables',
        group: 'C++ How To',
        summary: 'جابه‌جایی مقدار دو متغیر با یک متغیر موقت، کلاسیک‌ترین روش است. C++ همچنین تابع آمادهٔ std::swap را در <utility> دارد که برای انواع مختلف از جمله string و vector کار می‌کند. در این درس هر دو روش را می‌بینیم و به محدودیت روش‌های حسابی اشاره می‌کنیم.',
        points: [
            'روش موقت: temp = a; a = b; b = temp; سه انتساب ساده و قابل فهم.',
            'std::swap: std::swap(a, b); نسخهٔ استاندارد و بهینه که برای انواع مختلف کار می‌کند.',
            'روش حسابی: a = a + b; b = a - b; a = a - b; برای اعداد صحیح کار می‌کند اما خطر سرریز دارد.',
            'روش XOR: فقط برای اعداد صحیح و با احتیاط؛ در کد مدرن استفاده از std::swap ترجیح دارد.',
            'انواع غیرعددی: رشته‌ها و اشیای struct را می‌توان با std::swap جابه‌جا کرد.',
            'نکته: swap روی دو مقدار هم‌نوع کار می‌کند و در الگوریتم‌ها برای مرتب‌سازی نیز استفاده می‌شود.'
        ],
        table: {
            headers: ['روش', 'کد', 'نکته'],
            rows: [
                ['متغیر موقت', 'temp = a; a = b; b = temp;', 'خوانا و بدون خطر'],
                ['std::swap', 'swap(a, b);', 'استاندارد و عمومی'],
                ['حسابی', 'a = a + b; b = a - b; a = a - b;', 'خطر سرریز'],
                ['XOR', 'a ^= b; b ^= a; a ^= b;', 'فقط اعداد صحیح'],
                ['رشته‌ها', 'swap(first, last)', 'برای string نیز کار می‌کند']
            ]
        },
        code: {
            caption: 'جابه‌جایی با متغیر موقت و std::swap',
            lang: 'cpp',
            source: `#include <iostream>
#include <utility>
#include <string>
using namespace std;

int main()
{
    int a = 5;
    int b = 9;

    cout << "Before: a = " << a << ", b = " << b << '\\n';

    int temp = a;
    a = b;
    b = temp;

    cout << "After manual swap: a = " << a << ", b = " << b << '\\n';

    swap(a, b);
    cout << "After std::swap: a = " << a << ", b = " << b << '\\n';

    string first = "Hello";
    string second = "World";
    swap(first, second);

    cout << "Strings: " << first << " " << second << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Before: a = 5, b = 9
After manual swap: a = 9, b = 5
After std::swap: a = 5, b = 9
Strings: World Hello`
        },
        tip: 'از روش حسابی و XOR در کد واقعی استفاده نکنید مگر در شرایط خاص؛ آن‌ها خوانایی را کم می‌کنند و در اعداد بزرگ ممکن است سرریز شوند. std::swap هم کوتاه‌تر است و هم برای انواع سفارشی قابل سفارشی‌سازی.'
    },
    {
        id: 'cpp-even-or-odd',
        num: '71',
        title: 'C++ Even or Odd Number',
        group: 'C++ How To',
        summary: 'عددی زوج است اگر بر ۲ بخش‌پذیر باشد، یعنی باقی‌ماندهٔ تقسیم آن بر ۲ برابر صفر باشد. در C++ با عملگر % این بررسی انجام می‌شود. برای اعداد منفی نیز شرط n % 2 == 0 درست کار می‌کند چون فقط صفر بودن باقی‌مانده مهم است.',
        points: [
            'شرط اصلی: if (number % 2 == 0) حتی است؛ در غیر این صورت فرد است.',
            'اعداد منفی: ‎-4 % 2 برابر ۰ و ‎-3 % 2 برابر ‎-1 است؛ پس شرط برابری با صفر برای هر دو علامت درست است.',
            'صفر: صفر عددی زوج است چون ‎0 % 2 == 0.',
            'تابع: bool isEven(int n) { return n % 2 == 0; } برای استفادهٔ مجدد و تست آسان.',
            'ورودی: cin >> number و سپس بررسی؛ در مثال قطعی مقادیر مختلف را آزمایش می‌کنیم.',
            'کاربرد: فیلتر کردن داده‌ها، تقسیم کارها به دو گروه و مسائل آرایه‌ای.'
        ],
        table: {
            headers: ['عدد', 'n % 2', 'نتیجه'],
            rows: [
                ['4', '0', 'زوج'],
                ['7', '1', 'فرد'],
                ['0', '0', 'زوج'],
                ['-3', '-1', 'فرد'],
                ['-4', '0', 'زوج']
            ]
        },
        code: {
            caption: 'بررسی زوج یا فرد بودن چند عدد',
            lang: 'cpp',
            source: `#include <iostream>
#include <vector>
using namespace std;

bool isEven(int number)
{
    return number % 2 == 0;
}

int main()
{
    vector<int> numbers = { 4, 7, 0, -3, -4 };

    for (int number : numbers)
    {
        cout << number << " is "
             << (isEven(number) ? "even" : "odd") << '\\n';
    }

    int input = 18;
    cout << "18: " << (input % 2 == 0 ? "Even" : "Odd") << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `4 is even
7 is odd
0 is even
-3 is odd
-4 is even
18: Even`
        },
        tip: 'از بررسی n % 2 == 1 برای اعداد منفی استفاده نکنید چون ‎-3 % 2 برابر ‎-1 است نه ۱؛ همیشه صفر بودن باقی‌مانده را برای زوج بودن بررسی کنید. برای اعداد اعشاری مفهوم زوج و فرد معمولاً معنا ندارد و باید ابتدا نوع و کاربرد را روشن کنید.'
    },
    {
        id: 'cpp-reverse-a-number',
        num: '72',
        title: 'C++ Reverse a Number',
        group: 'C++ How To',
        summary: 'برای معکوس کردن ارقام یک عدد، در هر تکرار رقم آخر را با % 10 جدا می‌کنیم و به نتیجه اضافه می‌کنیم، سپس عدد را بر ۱۰ تقسیم می‌کنیم. این الگو پایهٔ بسیاری از مسائل ارقام مانند جمع ارقام، آرمسترانگ و پالاندورم عددی است. علامت عدد را جدا نگه می‌داریم تا منفی بودن حفظ شود.',
        points: [
            'جدا کردن رقم آخر: digit = number % 10;',
            'ساختن معکوس: reversed = reversed * 10 + digit;',
            'حذف رقم آخر: number /= 10;',
            'شرط پایان: while (number != 0) برای اعداد مثبت و منفی هر دو کار می‌کند.',
            'حفظ علامت: اگر عدد منفی است، آن را مثبت پردازش و در پایان علامت را برمی‌گردانیم.',
            'صفرهای انتهایی: عدد ۱۲۰۰ پس از معکوس شدن ۲۱ می‌شود چون صفرهای ابتدایی حذف می‌شوند.',
            'نوع داده: برای اعداد بزرگ long long انتخاب کنید تا سرریز نشود.'
        ],
        table: {
            headers: ['عدد', 'مراحل', 'معکوس'],
            rows: [
                ['12345', '5، 54، 543، 5432، 54321', '54321'],
                ['1200', '0، 0، 2، 21', '21'],
                ['7', '7', '7'],
                ['-987', '7، 78، 789 با علامت منفی', '-789'],
                ['0', 'حلقه اجرا نمی‌شود', '0']
            ]
        },
        code: {
            caption: 'معکوس کردن ارقام عدد با حلقه',
            lang: 'cpp',
            source: `#include <iostream>
#include <vector>
using namespace std;

long long reverseNumber(long long number)
{
    bool negative = number < 0;
    if (negative) number = -number;

    long long reversed = 0;
    while (number > 0)
    {
        int digit = static_cast<int>(number % 10);
        reversed = reversed * 10 + digit;
        number /= 10;
    }

    return negative ? -reversed : reversed;
}

int main()
{
    vector<long long> tests = { 12345, 1200, 7, -987, 0 };

    for (long long value : tests)
    {
        cout << value << " -> " << reverseNumber(value) << '\\n';
    }
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `12345 -> 54321
1200 -> 21
7 -> 7
-987 -> -789
0 -> 0`
        },
        tip: 'برای عدد بسیار بزرگ که ممکن است معکوس آن از محدودهٔ long long خارج شود، بهتر است عدد را به رشته تبدیل کنید و رشته را معکوس نمایید. در مصاحبه‌ها معمولاً از شما خواسته می‌شود حالت صفر، منفی و صفرهای انتهایی را نیز بررسی کنید.'
    },
    {
        id: 'cpp-positive-or-negative',
        num: '73',
        title: 'C++ Positive or Negative',
        group: 'C++ How To',
        summary: 'برای تشخیص علامت یک عدد سه حالت داریم: مثبت (بزرگ‌تر از صفر)، منفی (کوچک‌تر از صفر) و صفر. این مسئله تمرین ساده‌ای برای if/else if/else و بازگشت رشته از تابع است. دقت کنید که صفر نه مثبت است و نه منفی.',
        points: [
            'شرط اول: if (number > 0) مثبت است.',
            'شرط دوم: else if (number < 0) منفی است.',
            'حالت باقی‌مانده: else یعنی number == 0.',
            'تابع: string sign(int n) که رشتهٔ مناسب را برمی‌گرداند و تست را ساده می‌کند.',
            'اعداد اعشاری: همین منطق برای double نیز کار می‌کند؛ برای مقادیر نزدیک صفر در محاسبات اعشاری مراقب خطای گرد کردن باشید.',
            'نمایش: می‌توان با عملگر سه‌گانه هم نوشت اما زنجیرهٔ if/else خواناتر است.'
        ],
        table: {
            headers: ['عدد', 'نتیجه'],
            rows: [
                ['10', 'Positive'],
                ['0', 'Zero'],
                ['-5', 'Negative'],
                ['3.14', 'Positive'],
                ['-0.5', 'Negative']
            ]
        },
        code: {
            caption: 'تشخیص علامت عدد با تابع',
            lang: 'cpp',
            source: `#include <iostream>
#include <string>
#include <vector>
using namespace std;

string classify(int number)
{
    if (number > 0) return "Positive";
    if (number < 0) return "Negative";
    return "Zero";
}

int main()
{
    vector<int> numbers = { 10, -5, 0, 42, -1 };

    for (int number : numbers)
    {
        cout << number << ": " << classify(number) << '\\n';
    }
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `10: Positive
-5: Negative
0: Zero
42: Positive
-1: Negative`
        },
        tip: 'ترتیب شرط‌ها مهم است: اگر ابتدا فقط > 0 و < 0 را بررسی کنید و else را «مثبت» بگذارید، صفر اشتباهاً مثبت می‌شود. صفر را همیشه صریحاً به‌عنوان حالت سوم در نظر بگیرید و در توابع مقدار پیش‌فرض بازگشتی مناسب بگذارید.'
    },
    {
        id: 'cpp-square-root',
        num: '74',
        title: 'C++ Square Root',
        group: 'C++ How To',
        summary: 'تابع std::sqrt در هدر <cmath> جذر یک عدد را برمی‌گرداند. برای اعداد منفی جذر حقیقی وجود ندارد و sqrt مقدار NaN برمی‌گرداند؛ بنابراین قبل از فراخوانی ورودی را بررسی کنید. خروجی اعشاری را می‌توان با fixed و setprecision قالب‌بندی کرد.',
        points: [
            'استفاده: double root = sqrt(25.0); نتیجه 5.0 است.',
            'هدر: #include <cmath> برای sqrt و توابع مرتبط.',
            'ورودی منفی: اگر عدد منفی باشد sqrt مقدار NaN می‌دهد؛ ابتدا شرط if (n < 0) بررسی کنید.',
            'قالب‌بندی: cout << fixed << setprecision(2) با #include <iomanip> تعداد ارقام اعشار را کنترل می‌کند.',
            'دقت: sqrt(2) عددی گنگ است و فقط تقریب ذخیره می‌شود؛ برای مقایسه از تلورانس استفاده کنید.',
            'کاربرد: فاصلهٔ اقلیدسی، مساحت دایره از شعاع، حل معادلات درجه دوم و مسائل هندسی.'
        ],
        table: {
            headers: ['ورودی', 'خروجی sqrt', 'توضیح'],
            rows: [
                ['25', '5', 'مربع کامل'],
                ['2', '1.41421', 'تقریب اعشاری'],
                ['0', '0', 'صفر'],
                ['0.25', '0.5', 'کسری'],
                ['-9', 'NaN', 'نیاز به بررسی ورودی']
            ]
        },
        code: {
            caption: 'محاسبهٔ جذر با بررسی ورودی منفی',
            lang: 'cpp',
            source: `#include <iostream>
#include <cmath>
#include <iomanip>
using namespace std;

void printSquareRoot(double number)
{
    cout << "sqrt(" << number << ") = ";
    if (number < 0)
    {
        cout << "invalid (negative number)" << '\\n';
        return;
    }
    cout << fixed << setprecision(5) << sqrt(number) << '\\n';
}

int main()
{
    printSquareRoot(25.0);
    printSquareRoot(2.0);
    printSquareRoot(0.0);
    printSquareRoot(0.25);
    printSquareRoot(-9.0);
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `sqrt(25) = 5.00000
sqrt(2) = 1.41421
sqrt(0) = 0.00000
sqrt(0.25) = 0.50000
sqrt(-9) = invalid (negative number)`
        },
        tip: 'پس از چاپ با fixed و setprecision، این تنظیمات روی خروجی‌های بعدی هم اثر می‌گذارند؛ اگر لازم است به حالت عادی برگردید از cout.unsetf(ios::fixed) و cout.precision(6) استفاده کنید. برای محاسبهٔ فاصله بین دو نقطه از hypot(dx, dy) در <cmath> نیز می‌توانید بهره ببرید.'
    },
    {
        id: 'cpp-area-of-rectangle',
        num: '75',
        title: 'C++ Area of Rectangle',
        group: 'C++ How To',
        summary: 'مساحت مستطیل از ضرب طول در عرض و محیط آن از دو برابر مجموع طول و عرض به دست می‌آید. این مسئله ساده برای تمرین متغیرهای اعشاری، ورودی و خروجی و اعتبارسنجی مثبت بودن ابعاد مناسب است. در این درس تابعی می‌نویسیم که در صورت منفی یا صفر بودن بعد، مقدار نامعتبر را تشخیص می‌دهد.',
        points: [
            'فرمول مساحت: area = width * height',
            'فرمول محیط: perimeter = 2 * (width + height)',
            'نوع داده: برای ابعاد اعشاری از double استفاده کنید.',
            'اعتبارسنجی: طول و عرض باید مثبت باشند؛ در غیر این صورت مساحت معنا ندارد.',
            'خروجی: چاپ مساحت و محیط با متن مشخص؛ در صورت نیاز با fixed و setprecision.',
            'تعمیم: همین الگو برای مساحت دایره، مثلث و سایر اشکال هندسی قابل استفاده است.'
        ],
        table: {
            headers: ['شکل', 'فرمول مساحت', 'فرمول محیط'],
            rows: [
                ['مستطیل', 'طول × عرض', '۲ × (طول + عرض)'],
                ['مربع', 'ضلع²', '۴ × ضلع'],
                ['مثلث', '½ × قاعده × ارتفاع', 'مجموع سه ضلع'],
                ['دایره', 'π × r²', '۲ × π × r']
            ]
        },
        code: {
            caption: 'مساحت و محیط مستطیل با بررسی اعتبار ابعاد',
            lang: 'cpp',
            source: `#include <iostream>
using namespace std;

int main()
{
    double width = 7.5;
    double height = 4.0;

    if (width <= 0 || height <= 0)
    {
        cout << "Width and height must be positive" << '\\n';
        return 1;
    }

    double area = width * height;
    double perimeter = 2 * (width + height);

    cout << "Width: " << width << ", Height: " << height << '\\n';
    cout << "Area: " << area << '\\n';
    cout << "Perimeter: " << perimeter << '\\n';

    double badWidth = -3;
    if (badWidth <= 0)
    {
        cout << "Invalid dimensions rejected" << '\\n';
    }
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Width: 7.5, Height: 4
Area: 30
Perimeter: 23
Invalid dimensions rejected`
        },
        tip: 'همیشه قبل از محاسبهٔ هندسی بررسی کنید ابعاد مثبت و معتبر باشند؛ ورودی منفی یا صفر نشانهٔ دادهٔ اشتباه است. برای اعداد اعشاری حساس مثل پول یا اندازه‌گیری‌های دقیق، تعداد ارقام اعشار مورد انتظار را مشخص و خروجی را قالب‌بندی کنید.'
    },
    {
        id: 'cpp-celsius-to-fahrenheit',
        num: '76',
        title: 'C++ Celsius to Fahrenheit',
        group: 'C++ How To',
        summary: 'تبدیل سلسیوس به فارنهایت با فرمول F = C × 9/5 + 32 انجام می‌شود. نکتهٔ مهم استفاده از 9.0 و 5.0 است تا تقسیم صحیح رخ ندهد و بخش اعشاری از دست نرود. این مثال خوبی برای تمرین تبدیل نوع و قالب‌بندی خروجی اعشاری است.',
        points: [
            'فرمول: fahrenheit = celsius * 9.0 / 5.0 + 32.0;',
            'تقسیم صحیح: نوشتن 9 / 5 در C++ برابر ۱ می‌شود؛ حتماً یکی از اعداد را اعشاری بنویسید.',
            'نقاط مرجع: ۰ درجه سلسیوس برابر ۳۲ فارنهایت و ۱۰۰ درجه برابر ۲۱۲ فارنهایت است.',
            'نقطهٔ برابری: ‎-40 سلسیوس برابر ‎-40 فارنهایت است.',
            'قالب‌بندی: با fixed و setprecision(1) یک رقم اعشار نمایش دهید.',
            'تابع: double toFahrenheit(double c) منطق را از ورودی/خروجی جدا می‌کند.'
        ],
        table: {
            headers: ['سلسیوس', 'محاسبه', 'فارنهایت'],
            rows: [
                ['0', '0 × 9/5 + 32', '32.0'],
                ['100', '100 × 9/5 + 32', '212.0'],
                ['37', '37 × 9/5 + 32', '98.6'],
                ['-40', '-40 × 9/5 + 32', '-40.0'],
                ['25', '25 × 9/5 + 32', '77.0']
            ]
        },
        code: {
            caption: 'تبدیل چند دمای سلسیوس به فارنهایت',
            lang: 'cpp',
            source: `#include <iostream>
#include <iomanip>
#include <vector>
using namespace std;

double toFahrenheit(double celsius)
{
    return celsius * 9.0 / 5.0 + 32.0;
}

int main()
{
    vector<double> temperatures = { 0, 100, 37, -40, 25 };

    cout << fixed << setprecision(1);
    for (double celsius : temperatures)
    {
        cout << celsius << " C = " << toFahrenheit(celsius) << " F" << '\\n';
    }
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `0.0 C = 32.0 F
100.0 C = 212.0 F
37.0 C = 98.6 F
-40.0 C = -40.0 F
25.0 C = 77.0 F`
        },
        tip: 'در C++ عبارت 9 / 5 با نوع int محاسبه و به ۱ تبدیل می‌شود؛ این یکی از رایج‌ترین اشتباهات در فرمول‌های علمی است. همیشه ثابت‌های اعشاری را با نقطه بنویسید (9.0 / 5.0) یا از static_cast<double> استفاده کنید.'
    },
    {
        id: 'cpp-sum-of-digits',
        num: '77',
        title: 'C++ Sum of Digits',
        group: 'C++ How To',
        summary: 'برای جمع ارقام یک عدد، در هر مرحله رقم آخر را با % 10 جدا کرده و به مجموع اضافه می‌کنیم و سپس عدد را بر ۱۰ تقسیم می‌کنیم. این الگو برای هر تعداد رقم کار می‌کند و پایهٔ مسائلی مثل ریشهٔ دیجیتال و آرمسترانگ است.',
        points: [
            'جداسازی رقم: digit = number % 10;',
            'افزودن به مجموع: sum += digit;',
            'حذف رقم: number /= 10;',
            'شرط پایان: while (number > 0) پس از مثبت کردن عدد منفی.',
            'حفظ علامت: برای عدد منفی ابتدا absolute بگیرید تا ارقام درست جمع شوند؛ مثلاً جمع ارقام ‎-123 برابر ۶ است.',
            'عدد صفر: حلقه اجرا نمی‌شود و مجموع ۰ برمی‌گردد که درست است.',
            'نوع داده: برای عدد بزرگ long long استفاده کنید و در صورت نیاز رقم‌ها را از رشته بخوانید.'
        ],
        table: {
            headers: ['عدد', 'ارقام', 'مجموع'],
            rows: [
                ['12345', '1+2+3+4+5', '15'],
                ['900', '9+0+0', '9'],
                ['0', '—', '0'],
                ['-123', '1+2+3', '6'],
                ['9999', '9+9+9+9', '36']
            ]
        },
        code: {
            caption: 'جمع ارقام چند عدد با حلقه',
            lang: 'cpp',
            source: `#include <iostream>
#include <vector>
using namespace std;

int sumDigits(long long number)
{
    if (number < 0) number = -number;

    int sum = 0;
    while (number > 0)
    {
        sum += static_cast<int>(number % 10);
        number /= 10;
    }
    return sum;
}

int main()
{
    vector<long long> numbers = { 12345, 900, 0, -123, 9999 };

    for (long long number : numbers)
    {
        cout << "sumDigits(" << number << ") = " << sumDigits(number) << '\\n';
    }
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `sumDigits(12345) = 15
sumDigits(900) = 9
sumDigits(0) = 0
sumDigits(-123) = 6
sumDigits(9999) = 36`
        },
        tip: 'برای عدد صفر حلقهٔ while (number > 0) بدنه را اجرا نمی‌کند و همین رفتار درست است. اگر می‌خواهید ارقام یک رشتهٔ عددی بزرگ را جمع کنید (بزرگ‌تر از محدودهٔ long long)، نیازی به تبدیل به عدد نیست و می‌توانید مستقیماً روی کاراکترها پیمایش کنید.'
    },
    {
        id: 'cpp-armstrong-number',
        num: '78',
        title: 'C++ Armstrong Number',
        group: 'C++ How To',
        summary: 'عدد آرمسترانگ (نارسیسیستیک) عددی است که با مجموع توان‌های ارقام خود به تعداد ارقام برابر باشد. مثلاً ۱۵۳ سه رقم دارد و ۱³ + ۵³ + ۳³ = ۱۵۳ است. برای بررسی، تعداد ارقام را می‌شماریم و هر رقم را به توان آن تعداد می‌رسانیم.',
        points: [
            'تعریف: برای عدد n با k رقم، آرمسترانگ است اگر مجموع digit^k برابر n باشد.',
            'مثال سه‌رقمی: 153, 370, 371, 407 آرمسترانگ هستند.',
            'مثال چهاررقمی: 9474 چون 9^4 + 4^4 + 7^4 + 4^4 = 9474.',
            'شمارش ارقام: می‌توان عدد را به رشته تبدیل کرد یا با تقسیم‌های متوالی شمرد؛ در کد از رشته استفاده شده است.',
            'توان صحیح: برای جلوگیری از خطای double تابع intPower با حلقه بنویسید یا از pow با احتیاط استفاده کنید.',
            'عدد منفی: آرمسترانگ فقط برای اعداد نامنفی تعریف می‌شود.',
            'کارایی: برای اعداد بزرگ، بررسی رقم‌به‌رقم ارزان است و نیازی به جستجوی کامل نیست.'
        ],
        table: {
            headers: ['عدد', 'ارقام', 'محاسبه', 'آرمسترانگ؟'],
            rows: [
                ['153', '3', '1³ + 5³ + 3³ = 153', 'بله'],
                ['123', '3', '1³ + 2³ + 3³ = 36', 'خیر'],
                ['370', '3', '3³ + 7³ + 0³ = 370', 'بله'],
                ['9474', '4', '9⁴ + 4⁴ + 7⁴ + 4⁴ = 9474', 'بله'],
                ['9475', '4', '9⁴ + 4⁴ + 7⁴ + 5⁴ = 9843', 'خیر']
            ]
        },
        code: {
            caption: 'بررسی عدد آرمسترانگ با توان صحیح',
            lang: 'cpp',
            source: `#include <iostream>
#include <string>
#include <vector>
using namespace std;

long long intPower(int base, int exponent)
{
    long long result = 1;
    for (int i = 0; i < exponent; i++)
    {
        result *= base;
    }
    return result;
}

bool isArmstrong(long long number)
{
    if (number < 0) return false;

    string digits = to_string(number);
    int length = static_cast<int>(digits.size());
    long long sum = 0;

    for (char ch : digits)
    {
        int digit = ch - '0';
        sum += intPower(digit, length);
    }
    return sum == number;
}

int main()
{
    vector<long long> numbers = { 153, 123, 370, 9474, 9475 };

    for (long long number : numbers)
    {
        cout << number << ": " << (isArmstrong(number) ? "Armstrong" : "Not Armstrong") << '\\n';
    }
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `153: Armstrong
123: Not Armstrong
370: Armstrong
9474: Armstrong
9475: Not Armstrong`
        },
        tip: 'برای شمارش ارقام می‌توانید از to_string استفاده کنید که کد را ساده می‌کند یا با while (temp > 0) تعداد را بشمارید. در مصاحبه‌ها مراقب عدد صفر باشید: ۰ رقم دارد و اگر آن را آرمسترانگ در نظر بگیرید باید صریحاً تصمیم بگیرید؛ در کد بالا ۰ به‌عنوان یک رقم محاسبه می‌شود و ۰ آرمسترانگ است.'
    },
    {
        id: 'cpp-random-number',
        num: '79',
        title: 'C++ Random Number',
        group: 'C++ How To',
        summary: 'برای تولید اعداد تصادفی در C++ مدرن از هدر <random> استفاده می‌شود: یک موتور تولید مثل std::mt19937 با seed مقداردهی می‌شود و توزیع مثل uniform_int_distribution بازهٔ دلخواه را می‌سازد. تابع rand قدیمی C کیفیت پایین و محدودهٔ محدودی دارد. در این درس برای خروجی قطعی، یک مولد سادهٔ LCG نمایش داده می‌شود و روش استاندارد توضیح داده می‌شود.',
        points: [
            'روش مدرن: random_device برای seed، mt19937 به‌عنوان موتور و uniform_int_distribution برای بازه.',
            'seed ثابت: با seed ثابت توالی در هر اجرا تکرار می‌شود؛ مناسب تست و مثال‌های قطعی.',
            'seed تصادفی: random_device یا chrono::steady_clock::now().time_since_epoch().count() برای تنوع در هر اجرا.',
            'بازهٔ دلخواه: uniform_int_distribution<int> dist(1, 6); roll = dist(rng);',
            'مولد ساده در مثال: فرمول state = state * 1664525 + 1013904223 روی uint32_t برای نمایش قطعی.',
            'پرهیز از rand: rand() % n سوگیری دارد و کیفیت آماری مناسبی ندارد؛ در کد جدید استفاده نشود.',
            'کاربرد: بازی‌ها، شبیه‌سازی، نمونه‌گیری تصادفی و تست‌های تصادفی.'
        ],
        table: {
            headers: ['ابزار', 'نقش', 'نکته'],
            rows: [
                ['std::random_device', 'seed تصادفی', 'ممکن است روی برخی سیستم‌ها کند یا قطعی باشد'],
                ['std::mt19937', 'موتور ۳۲ بیتی', 'کیفیت خوب و سرعت مناسب'],
                ['std::uniform_int_distribution', 'توزیع بازه', 'بدون سوگیری modulo'],
                ['seed ثابت', 'تکرارپذیری', 'مناسب تست'],
                ['rand()', 'قدیمی C', 'کیفیت پایین، توصیه نمی‌شود'],
                ['LCG دستی', 'آموزشی', 'فقط برای نمایش ساده']
            ]
        },
        code: {
            caption: 'تولید اعداد شبه‌تصادفی با seed ثابت (خروجی قطعی)',
            lang: 'cpp',
            source: `#include <iostream>
#include <cstdint>
using namespace std;

uint32_t state = 12345;

uint32_t nextRandom()
{
    state = state * 1664525u + 1013904223u;
    return state;
}

int main()
{
    cout << "Rolls: ";
    bool allInRange = true;

    for (int i = 0; i < 5; i++)
    {
        int roll = static_cast<int>(nextRandom() % 6) + 1;
        if (roll < 1 || roll > 6) allInRange = false;
        cout << roll << (i < 4 ? ' ' : '\\n');
    }

    cout << boolalpha << "All in range 1-6: " << allInRange << '\\n';
    cout << "With fixed seed, sequence is repeatable." << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه (با seed ثابت 12345)',
            lang: 'text',
            source: `Rolls: 3 2 3 2 1
All in range 1-6: true
With fixed seed, sequence is repeatable.`
        },
        tip: 'برای کد واقعی از <random> استفاده کنید: random_device rd; mt19937 rng(rd()); uniform_int_distribution<int> dist(1, 6); و سپس dist(rng). اگر خروجی باید قابل تکرار باشد seed را ثابت بگذارید و اگر امنیت یا تصادف واقعی لازم است از random_device یا کتابخانهٔ رمزنگاری مناسب بهره بگیرید.'
    },
    {
        id: 'cpp-count-words',
        num: '80',
        title: 'C++ Count Words',
        group: 'C++ How To',
        summary: 'شمردن کلمات یک رشته با استخراج کلمه‌ها به کمک جریان رشته‌ای (istringstream) ساده‌ترین روش است؛ عملگر >> فاصله‌ها و خطوط جدید متوالی را نادیده می‌گیرد و هر کلمه را جدا می‌کند. اگر بخواهیم بدون جریان و به‌صورت دستی بشماریم، باید مرز بین فاصله و غیرفاصله را تشخیص دهیم.',
        points: [
            'روش جریان: istringstream stream(text); string word; while (stream >> word) count++;',
            'فاصله‌های اضافه: >> فاصله‌های ابتدا، انتها و چندگانه را خودکار مدیریت می‌کند.',
            'رشتهٔ خالی: اگر هیچ کلمه‌ای نباشد شمارنده ۰ می‌ماند.',
            'روش دستی: در حلقهٔ کاراکترها وقتی از فاصله به غیرفاصله می‌رسیم یک کلمهٔ جدید شروع می‌شود.',
            'تعریف کلمه: در این مثال هر دنبالهٔ بدون فاصله یک کلمه است؛ علائم نگارشی جدا نمی‌شوند.',
            'کاربرد: آمار متن، اعتبارسنجی محدودیت تعداد کلمات و پردازش ورودی.'
        ],
        table: {
            headers: ['رشته', 'تعداد کلمات', 'توضیح'],
            rows: [
                ['C++ makes problem solving fun', '5', 'فاصله‌های تک'],
                ['  hello   world  ', '2', 'فاصله‌های اضافه نادیده'],
                ['', '0', 'رشتهٔ خالی'],
                ['one', '1', 'تک کلمه'],
                ['a b c d', '4', 'چهار کلمه']
            ]
        },
        code: {
            caption: 'شمارش کلمات با istringstream',
            lang: 'cpp',
            source: `#include <iostream>
#include <sstream>
#include <string>
using namespace std;

int countWords(const string& text)
{
    istringstream stream(text);
    string word;
    int count = 0;

    while (stream >> word)
    {
        count++;
    }
    return count;
}

int main()
{
    string sentence = "C++ makes problem solving fun";
    cout << "Sentence: " << sentence << '\\n';
    cout << "Words: " << countWords(sentence) << '\\n';

    cout << "Extra spaces: " << countWords("  hello   world  ") << '\\n';
    cout << "Empty: " << countWords("") << '\\n';
    cout << "Single: " << countWords("one") << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Sentence: C++ makes problem solving fun
Words: 5
Extra spaces: 2
Empty: 0
Single: 1`
        },
        tip: 'اگر تعریف کلمه شامل علائم نگارشی نباشد (مثلاً «C++» یا «hello,» را باید جدا کرد)، ابتدا علائم را با ispunct بررسی و حذف کنید یا از عبارت منظم استفاده نمایید. در پردازش متن فارسی نیز فاصله و نیم‌فاصله را در نظر بگیرید و تعریف کلمه را متناسب با نیاز مشخص کنید.'
    },
    {
        id: 'cpp-count-vowels-in-a-string',
        num: '81',
        title: 'C++ Count Vowels in a String',
        group: 'C++ How To',
        summary: 'برای شمردن مصوت‌ها، کاراکترهای رشته را پیمایش می‌کنیم و در صورت عضویت در مجموعهٔ a، e، i، o، u (کوچک یا بزرگ) شمارنده را افزایش می‌دهیم. استفاده از تابع کمکی isVowel منطق را خوانا و قابل‌تست می‌کند. کاراکترهای دیگر از جمله فاصله، عدد و علائم شمرده نمی‌شوند.',
        points: [
            'مجموعهٔ مصوت‌ها: حروف کوچک و بزرگ a, e, i, o, u.',
            'نرمال‌سازی: با tolower کاراکتر را کوچک کنید تا دو حالت جداگانه بررسی نشود.',
            'پیمایش: for (char ch : text) روی همهٔ کاراکترها.',
            'تابع کمکی: bool isVowel(char ch) با switch یا find در رشتهٔ "aeiou".',
            'شمارش مصوت‌های تکراری: هر تکرار جداگانه شمرده می‌شود؛ مثلاً Hello دو مصوت دارد.',
            'کاربرد: تحلیل متن، بازی‌های کلمه‌ای، اعتبارسنجی و آمار زبانی.',
            'نکته: این مثال برای حروف انگلیسی است؛ مصوت‌های فارسی تعریف و مجموعهٔ جداگانه‌ای دارند.'
        ],
        table: {
            headers: ['رشته', 'مصوت‌ها', 'تعداد'],
            rows: [
                ['Hello C++ World', 'e, o, o', '3'],
                ['AEIOU', 'A, E, I, O, U', '5'],
                ['rhythm', '—', '0'],
                ['Programming', 'o, a, i', '3'],
                ['a b c', 'a', '1']
            ]
        },
        code: {
            caption: 'شمارش مصوت‌های انگلیسی در چند رشته',
            lang: 'cpp',
            source: `#include <iostream>
#include <string>
#include <vector>
#include <cctype>
using namespace std;

bool isVowel(char ch)
{
    char lower = static_cast<char>(tolower(static_cast<unsigned char>(ch)));
    return lower == 'a' || lower == 'e' || lower == 'i' ||
           lower == 'o' || lower == 'u';
}

int countVowels(const string& text)
{
    int count = 0;
    for (char ch : text)
    {
        if (isVowel(ch)) count++;
    }
    return count;
}

int main()
{
    vector<string> samples = { "Hello C++ World", "AEIOU", "rhythm", "Programming" };

    for (const string& sample : samples)
    {
        cout << '"' << sample << '"' << ": " << countVowels(sample) << '\\n';
    }
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `"Hello C++ World": 3
"AEIOU": 5
"rhythm": 0
"Programming": 3`
        },
        tip: 'هنگام استفاده از توابع <cctype> مثل tolower و isalpha، کاراکتر را به unsigned char تبدیل کنید تا برای کاراکترهای منفی (در UTF-8) رفتار تعریف‌نشده رخ ندهد. برای متن فارسی، مصوت‌های بلند را به‌صورت مجموعهٔ مشخص تعریف کنید یا از کتابخانه‌های پردازش متن مناسب استفاده نمایید.'
    },
    {
        id: 'cpp-remove-vowels',
        num: '82',
        title: 'C++ Remove Vowels',
        group: 'C++ How To',
        summary: 'حذف مصوت‌ها با ساختن یک رشتهٔ جدید و افزودن کاراکترهای غیرمصوت انجام می‌شود. این روش از حذف درجا با erase در حلقه امن‌تر و ساده‌تر است چون مدیریت اندیس و تغییر اندازهٔ رشته را حذف می‌کند. می‌توان همین الگو را برای حذف هر مجموعه‌ای از کاراکترها به کار برد.',
        points: [
            'الگو: string result; برای هر کاراکتر، اگر مصوت نبود result += ch;',
            'حفظ ترتیب: اضافه کردن به انتهای رشتهٔ جدید ترتیب اصلی را حفظ می‌کند.',
            'فاصله و علائم: فقط مصوت‌ها حذف می‌شوند و بقیهٔ کاراکترها از جمله فاصله باقی می‌مانند.',
            'مصوت‌های بزرگ و کوچک: با isVowel هر دو حالت را پوشش دهید.',
            'حافظه: می‌توان از قبل result.reserve(text.size()) صدا زد.',
            'کاربرد: فیلتر متن، نرمال‌سازی جستجو و تمرین ساختن رشته.',
            'نکته: حذف درجا با text.erase(i, 1) نیازمند تنظیم دقیق اندیس است و در حلقه‌های ساده مستعد خطاست.'
        ],
        table: {
            headers: ['رشتهٔ ورودی', 'خروجی', 'توضیح'],
            rows: [
                ['Education is important', 'dctn s mprtnt', 'حذف a,e,i,o,u'],
                ['Hello', 'Hll', 'حذف e و o'],
                ['AEIOU', '', 'رشتهٔ خالی'],
                ['rhythm', 'rhythm', 'بدون تغییر'],
                ['C++ Programming', 'C++ Prgrmmng', 'حفظ فاصله و علامت‌ها']
            ]
        },
        code: {
            caption: 'حذف مصوت‌ها با ساخت رشتهٔ جدید',
            lang: 'cpp',
            source: `#include <iostream>
#include <string>
#include <cctype>
using namespace std;

bool isVowel(char ch)
{
    char lower = static_cast<char>(tolower(static_cast<unsigned char>(ch)));
    return lower == 'a' || lower == 'e' || lower == 'i' ||
           lower == 'o' || lower == 'u';
}

string removeVowels(const string& text)
{
    string result;
    result.reserve(text.size());

    for (char ch : text)
    {
        if (!isVowel(ch))
        {
            result += ch;
        }
    }
    return result;
}

int main()
{
    cout << "Before: Education is important" << '\\n';
    cout << "After:  " << removeVowels("Education is important") << '\\n';
    cout << "Hello -> " << removeVowels("Hello") << '\\n';
    cout << "AEIOU -> '" << removeVowels("AEIOU") << "'" << '\\n';
    cout << "rhythm -> " << removeVowels("rhythm") << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Before: Education is important
After:  dctn s mprtnt
Hello -> Hll
AEIOU -> ''
rhythm -> rhythm`
        },
        tip: 'اگر حافظه محدود است می‌توانید حذف را درجا انجام دهید، اما منطق اندیس پیچیده‌تر می‌شود؛ در بیشتر موارد ساخت رشتهٔ جدید سریع و کم‌خطر است. برای حذف دستهٔ دلخواه کاراکترها، تابع isVowel را با یک شرط یا مجموعهٔ کاراکترهای ممنوع جایگزین کنید.'
    },
    {
        id: 'cpp-count-digits-in-a-string',
        num: '83',
        title: 'C++ Count Digits in a String',
        group: 'C++ How To',
        summary: 'برای شمردن ارقام درون یک رشته، کاراکترها را پیمایش کرده و با تابع isdigit از <cctype> بررسی می‌کنیم که هر کاراکتر رقم ۰ تا ۹ باشد. این مسئله با شمارش کلمات و مصوت‌ها هم‌خانواده است و بر پیمایش کاراکتر و طبقه‌بندی آن‌ها تمرکز دارد.',
        points: [
            'بررسی رقم: if (isdigit(static_cast<unsigned char>(ch))) count++;',
            'تبدیل ایمن: ورودی isdigit باید unsigned char باشد تا برای کاراکترهای منفی رفتار تعریف‌نشده رخ ندهد.',
            'پیمایش رشته: for (char ch : text) همهٔ کاراکترها از جمله فاصله و علائم را می‌بیند.',
            'ارقام متوالی: هر رقم جداگانه شمرده می‌شود؛ مثلاً "123" سه رقم است نه یک عدد.',
            'رشتهٔ فارسی: ارقام انگلیسی ۰ تا ۹ شناسایی می‌شوند؛ ارقام فارسی یونیکد جداگانه‌اند.',
            'کاربرد: اعتبارسنجی کد پستی/شماره، استخراج آمار و پیش‌پردازش متن.'
        ],
        table: {
            headers: ['رشته', 'ارقام', 'تعداد'],
            rows: [
                ['Order 12345 ready at 9am', '1,2,3,4,5,9', '6'],
                ['no digits here', '—', '0'],
                ['2024-12-29', '2,0,2,4,1,2,2,9', '8'],
                ['Room 42', '4,2', '2'],
                ['C++17', '1,7', '2']
            ]
        },
        code: {
            caption: 'شمارش ارقام یک رشته با isdigit',
            lang: 'cpp',
            source: `#include <iostream>
#include <string>
#include <cctype>
using namespace std;

int countDigits(const string& text)
{
    int count = 0;
    for (char ch : text)
    {
        if (isdigit(static_cast<unsigned char>(ch)))
        {
            count++;
        }
    }
    return count;
}

int main()
{
    string message = "Order 12345 ready at 9am";
    cout << "Text: " << message << '\\n';
    cout << "Digits: " << countDigits(message) << '\\n';
    cout << "No digits: " << countDigits("no digits here") << '\\n';
    cout << "Date: " << countDigits("2024-12-29") << '\\n';
    cout << "C++17: " << countDigits("C++17") << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Text: Order 12345 ready at 9am
Digits: 6
No digits: 0
Date: 8
C++17: 2`
        },
        tip: 'اگر هدف استخراج یک عدد کامل از رشته است، به‌جای شمردن ارقام آن‌ها را در یک متغیر جمع کنید یا از stoi/stoll استفاده نمایید. توجه کنید که isdigit برای کاراکترهای ASCII رقم معتبر است و برای ارقام فارسی یونیکد (۰ تا ۹) باید بررسی جداگانه یا نرمال‌سازی انجام دهید.'
    }
);
