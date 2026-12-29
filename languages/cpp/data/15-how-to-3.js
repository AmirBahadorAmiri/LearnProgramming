COURSE_LESSONS.push(
    {
        id: 'cpp-factorial-of-a-number',
        num: '101',
        title: 'C++ Factorial of a Number',
        group: 'C++ How To',
        summary: 'فاکتوریل عدد نامنفی n برابر حاصل‌ضرب همهٔ اعداد صحیح از ۱ تا n است و 0! برابر ۱ تعریف می‌شود. فاکتوریل را می‌توان به‌صورت حلقه‌ای یا بازگشتی محاسبه کرد. از آنجا که فاکتوریل خیلی سریع بزرگ می‌شود، نوع دادهٔ long long برای n تا حدود ۲۰ کافی است و برای بزرگ‌تر باید از محاسبات با دقت دلخواه استفاده کرد.',
        points: [
            'تعریف: n! = 1 × 2 × ... × n و 0! = 1.',
            'روش حلقه‌ای: result = 1; for (int i = 2; i <= n; i++) result *= i;',
            'روش بازگشتی: factorial(n) = n * factorial(n - 1) با حالت پایه n <= 1 → 1.',
            'ورودی منفی: فاکتوریل برای اعداد منفی تعریف نشده است؛ باید بررسی و خطا برگردانده شود.',
            'سرریز: 20! در long long جا می‌شود اما 21! سرریز می‌کند؛ محدودهٔ ورودی را کنترل کنید.',
            'کاربرد: شمارش جایگشت‌ها، ترکیب‌ها و مسائل احتمالات.'
        ],
        table: {
            headers: ['n', 'n!', 'نکته'],
            rows: [
                ['0', '1', 'تعریف پایه'],
                ['1', '1', '—'],
                ['5', '120', '1×2×3×4×5'],
                ['10', '3628800', 'در محدودهٔ int هم هست'],
                ['20', '2432902008176640000', 'نزدیک سقف long long'],
                ['21', 'سرریز در long long', 'نیاز به big integer']
            ]
        },
        code: {
            caption: 'محاسبهٔ فاکتوریل به دو روش حلقه‌ای و بازگشتی',
            lang: 'cpp',
            source: `#include <iostream>
#include <vector>
using namespace std;

long long factorialLoop(int n)
{
    long long result = 1;
    for (int i = 2; i <= n; i++)
    {
        result *= i;
    }
    return result;
}

long long factorialRecursive(int n)
{
    if (n <= 1) return 1;
    return n * factorialRecursive(n - 1);
}

int main()
{
    vector<int> numbers = { 0, 1, 5, 10, 20 };

    for (int n : numbers)
    {
        cout << n << "! = " << factorialLoop(n)
             << " (recursive: " << factorialRecursive(n) << ")" << '\\n';
    }

    int negative = -3;
    if (negative < 0)
    {
        cout << "Factorial of " << negative << " is undefined" << '\\n';
    }
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `0! = 1 (recursive: 1)
1! = 1 (recursive: 1)
5! = 120 (recursive: 120)
10! = 3628800 (recursive: 3628800)
20! = 2432902008176640000 (recursive: 2432902008176640000)
Factorial of -3 is undefined`
        },
        tip: 'برای n بزرگ، محاسبهٔ فاکتوریل حتی در long long هم به‌سرعت سرریز می‌کند؛ قبل از محاسبه سقف n را مشخص کنید. برای اعداد بسیار بزرگ از کتابخانه‌های محاسبات دلخواه (big integer) یا الگوریتم‌های ماژولار در صورت نیاز استفاده نمایید.'
    },
    {
        id: 'cpp-fibonacci-sequence',
        num: '102',
        title: 'C++ Fibonacci Sequence',
        group: 'C++ How To',
        summary: 'دنبالهٔ فیبوناچی با دو مقدار اولیهٔ ۰ و ۱ شروع می‌شود و هر جملهٔ بعدی برابر مجموع دو جملهٔ قبل است: 0, 1, 1, 2, 3, 5, 8, ... . محاسبهٔ حلقه‌ای آن O(n) و بسیار کاراتر از بازگشت ساده با O(2^n) است. برای شاخص‌های بزرگ باید سرریز نوع داده را در نظر گرفت.',
        points: [
            'تعریف: F(0)=0، F(1)=1 و F(n)=F(n-1)+F(n-2).',
            'روش حلقه‌ای: a=0, b=1؛ در هر گام a و b را به‌روز کنید تا n جمله تولید شود.',
            'روش بازگشتی: پیاده‌سازی مستقیم بسیار کند است چون زیرمسئله‌ها بارها محاسبه می‌شوند.',
            'بهینه‌سازی بازگشت: Memoization یا iterative با حافظهٔ O(1).',
            'سرریز: F(93) از محدودهٔ long long خارج می‌شود؛ برای شاخص‌های بزرگ‌تر از big integer استفاده کنید.',
            'کاربرد: رشد جمعیت، نسبت طلایی، مسائل بازگشتی و الگوریتم‌های پویا.'
        ],
        table: {
            headers: ['شاخص n', 'F(n)', 'روش'],
            rows: [
                ['0', '0', 'مقدار پایه'],
                ['1', '1', 'مقدار پایه'],
                ['2', '1', 'F(1)+F(0)'],
                ['5', '5', '—'],
                ['10', '55', 'حلقه‌ای O(n)'],
                ['20', '6765', 'در محدودهٔ int']
            ]
        },
        code: {
            caption: 'تولید ده جملهٔ اول و محاسبهٔ جملهٔ دهم با حلقه',
            lang: 'cpp',
            source: `#include <iostream>
#include <vector>
using namespace std;

vector<long long> fibonacciSequence(int count)
{
    vector<long long> sequence;
    if (count <= 0) return sequence;

    long long first = 0;
    long long second = 1;

    for (int i = 0; i < count; i++)
    {
        sequence.push_back(first);
        long long next = first + second;
        first = second;
        second = next;
    }
    return sequence;
}

long long fibonacciAt(int index)
{
    if (index < 0) return -1;

    long long first = 0;
    long long second = 1;

    for (int i = 0; i < index; i++)
    {
        long long next = first + second;
        first = second;
        second = next;
    }
    return first;
}

int main()
{
    vector<long long> sequence = fibonacciSequence(10);

    cout << "First 10: ";
    for (long long value : sequence) cout << value << ' ';
    cout << '\\n';

    cout << "F(10) = " << fibonacciAt(10) << '\\n';
    cout << "F(20) = " << fibonacciAt(20) << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `First 10: 0 1 1 2 3 5 8 13 21 34 
F(10) = 55
F(20) = 6765`
        },
        tip: 'هرگز نسخهٔ بازگشتی ساده را برای n بزرگ (مثلاً ۴۰ به بالا) به کار نبرید چون تعداد فراخوانی‌ها انفجاری می‌شود. اگر به همهٔ جملات نیاز دارید، می‌توانید به‌جای vector دو متغیر را نگه دارید و جریان را چاپ کنید؛ این کار حافظه را O(1) می‌کند.'
    },
    {
        id: 'cpp-find-gcd',
        num: '103',
        title: 'C++ Find GCD',
        group: 'C++ How To',
        summary: 'بزرگ‌ترین مقسوم‌علیه مشترک (GCD) دو عدد بزرگ‌ترین عددی است که هر دو را بدون باقی‌مانده تقسیم می‌کند. الگوریتم اقلیدس با تقسیم‌های متوالی در O(log(min(a,b))) آن را محاسبه می‌کند: gcd(a,b) = gcd(b, a % b) تا رسیدن به صفر. در C++17 تابع آمادهٔ std::gcd در <numeric> نیز وجود دارد.',
        points: [
            'الگوریتم اقلیدس: while (b != 0) { temp = a % b; a = b; b = temp; } return a;',
            'نسخهٔ بازگشتی: int gcd(int a, int b) { return b == 0 ? a : gcd(b, a % b); }',
            'اعداد منفی: ابتدا absolute بگیرید یا از std::gcd استفاده کنید که نتیجهٔ نامنفی می‌دهد.',
            'صفر: gcd(a, 0) = |a| و gcd(0, 0) = 0.',
            'تابع آماده: std::gcd(a, b) در <numeric> از C++17.',
            'کاربرد: ساده‌کردن کسرها، نسبت‌ها، الگوریتم‌های RSA و مسائل هم‌ارزی.'
        ],
        table: {
            headers: ['a', 'b', 'GCD', 'مراحل اقلیدس'],
            rows: [
                ['48', '18', '6', '48%18=12، 18%12=6، 12%6=0'],
                ['1071', '462', '21', 'باقی‌مانده‌ها تا ۲۱'],
                ['17', '13', '1', 'نسبت به هم اول'],
                ['0', '5', '5', 'gcd(0,5)=5'],
                ['12', '12', '12', 'عدد با خودش']
            ]
        },
        code: {
            caption: 'محاسبهٔ GCD با الگوریتم اقلیدس و std::gcd',
            lang: 'cpp',
            source: `#include <iostream>
#include <vector>
#include <numeric>
#include <utility>
using namespace std;

int gcdEuclid(int a, int b)
{
    if (a < 0) a = -a;
    if (b < 0) b = -b;

    while (b != 0)
    {
        int remainder = a % b;
        a = b;
        b = remainder;
    }
    return a;
}

int main()
{
    vector<pair<int, int>> samples = {
        { 48, 18 }, { 1071, 462 }, { 17, 13 }, { 0, 5 }, { 12, 12 }
    };

    for (const auto& sample : samples)
    {
        int a = sample.first;
        int b = sample.second;
        cout << "gcd(" << a << ", " << b << ") = "
             << gcdEuclid(a, b)
             << " (std: " << std::gcd(a, b) << ")" << '\\n';
    }
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `gcd(48, 18) = 6 (std: 6)
gcd(1071, 462) = 21 (std: 21)
gcd(17, 13) = 1 (std: 1)
gcd(0, 5) = 5 (std: 5)
gcd(12, 12) = 12 (std: 12)`
        },
        tip: 'الگوریتم اقلیدس برای اعداد بزرگ هم بسیار سریع است، اما اگر a یا b منفی باشند و absolute آن‌ها از محدودهٔ نوع خارج شود (مثلاً INT_MIN)، گرفتن قرینه سرریز می‌کند؛ در چنین مواردی از std::gcd یا نوع بزرگ‌تر استفاده کنید. برای چند عدد، GCD را به‌صورت زنجیره‌ای ادامه دهید.'
    },
    {
        id: 'cpp-check-prime-number',
        num: '104',
        title: 'C++ Check Prime Number',
        group: 'C++ How To',
        summary: 'عدد اول عددی طبیعی بزرگ‌تر از ۱ است که فقط بر ۱ و خودش بخش‌پذیر باشد. برای بررسی کافی است تا جذر عدد تقسیم‌پذیری را آزمایش کنیم؛ اگر مقسوم‌علیهی پیدا شد عدد مرکب است. با رد کردن اعداد زوج و بررسی تا i*i <= n این الگوریتم به O(√n) بهبود می‌یابد.',
        points: [
            'تعریف: اعداد کمتر از ۲ اول نیستند؛ ۲ تنها عدد اول زوج است.',
            'بررسی ساده: for (int i = 2; i * i <= n; i++) if (n % i == 0) return false;',
            'بهینه‌سازی: پس از بررسی ۲، فقط اعداد فرد i += 2 را امتحان کنید.',
            'جلوگیری از سرریز: شرط را به‌صورت 1LL * i * i <= n یا i <= n / i بنویسید.',
            'پیچیدگی: O(√n) برای هر عدد؛ برای بررسی تعداد زیاد اعداد از غربال اراتوستن استفاده کنید.',
            'کاربرد: رمزنگاری، تولید کلید، مسائل تقسیم‌پذیری و آزمون‌های ریاضی.'
        ],
        table: {
            headers: ['عدد', 'نتیجه', 'دلیل'],
            rows: [
                ['1', 'اول نیست', 'بزرگ‌تر از ۱ نیست'],
                ['2', 'اول', 'تک عدد اول زوج'],
                ['17', 'اول', 'مقسوم‌علیهی تا √17 ندارد'],
                ['18', 'مرکب', 'بر ۲ بخش‌پذیر است'],
                ['97', 'اول', 'بر اعداد تا ۹ بخش‌پذیر نیست']
            ]
        },
        code: {
            caption: 'بررسی اول بودن چند عدد با بهینه‌سازی',
            lang: 'cpp',
            source: `#include <iostream>
#include <vector>
using namespace std;

bool isPrime(int number)
{
    if (number < 2) return false;
    if (number == 2) return true;
    if (number % 2 == 0) return false;

    for (int divisor = 3; 1LL * divisor * divisor <= number; divisor += 2)
    {
        if (number % divisor == 0)
        {
            return false;
        }
    }
    return true;
}

int main()
{
    vector<int> numbers = { 1, 2, 17, 18, 97, 100 };

    for (int number : numbers)
    {
        cout << number << ": " << (isPrime(number) ? "prime" : "not prime") << '\\n';
    }
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `1: not prime
2: prime
17: prime
18: not prime
97: prime
100: not prime`
        },
        tip: 'شرط i * i <= n را با int برای n نزدیک به INT_MAX به‌کار نبرید چون ضرب سرریز می‌شود؛ از 1LL * i * i یا i <= n / i استفاده کنید. برای بررسی اول بودن اعداد بسیار بزرگ (چند صد رقمی) الگوریتم‌های احتمالی مثل Miller-Rabin و محاسبات big integer لازم است.'
    },
    {
        id: 'cpp-loop-through-a-vector',
        num: '105',
        title: 'C++ Loop Through a Vector',
        group: 'C++ How To',
        summary: 'پیمایش vector با روش‌های مختلفی انجام می‌شود: حلقهٔ اندیسی، range-based for، تکرارکننده و حلقهٔ معکوس. range-based for ساده‌ترین و خواناترین روش است و بسته به اینکه عنصر را فقط بخوانیم یا تغییر دهیم، از const auto& یا auto& استفاده می‌کنیم. استفاده از مرجع از کپی‌های غیرضروری (مخصوصاً برای رشته‌ها و اشیای سنگین) جلوگیری می‌کند.',
        points: [
            'خواندن با کپی: for (int value : numbers) برای انواع سبک یا وقتی نیاز به تغییر نسخهٔ محلی است.',
            'خواندن با مرجع ثابت: for (const int& value : numbers) یا const auto& برای جلوگیری از کپی.',
            'تغییر عناصر: for (int& value : numbers) value *= 2; روی خود vector اثر می‌گذارد.',
            'حلقهٔ اندیسی: for (size_t i = 0; i < numbers.size(); i++) با دسترسی numbers[i].',
            'معکوس: for (auto it = numbers.rbegin(); it != numbers.rend(); ++it) یا اندیس معکوس.',
            'کارایی: range-based for و تکرارکننده تقریباً معادل‌اند؛ انتخاب بر اساس خوانایی و نیاز به اندیس است.',
            'مراقب تغییر اندازه: در حین پیمایش با range-based for عنصر اضافه یا حذف نکنید چون تکرارکننده نامعتبر می‌شود.'
        ],
        table: {
            headers: ['روش', 'کد', 'کاربرد'],
            rows: [
                ['Range-for با مقدار', 'for (int x : v)', 'خواندن یا نسخهٔ محلی'],
                ['Range-for با const&', 'for (const int& x : v)', 'خواندن بدون کپی'],
                ['Range-for با &', 'for (int& x : v)', 'تغییر عناصر'],
                ['حلقهٔ اندیسی', 'for (size_t i = 0; i < v.size(); i++)', 'نیاز به اندیس'],
                ['معکوس', 'for (auto it = v.rbegin(); it != v.rend(); ++it)', 'از آخر به اول'],
                ['auto&', 'for (auto& item : items)', 'اشیای سنگین مثل struct']
            ]
        },
        code: {
            caption: 'پیمایش vector با روش‌های مختلف و تغییر عناصر',
            lang: 'cpp',
            source: `#include <iostream>
#include <vector>
#include <string>
using namespace std;

int main()
{
    vector<int> numbers = { 10, 20, 30, 40 };

    cout << "Range-for: ";
    for (int value : numbers)
    {
        cout << value << ' ';
    }
    cout << '\\n';

    for (int& value : numbers)
    {
        value += 5;
    }

    cout << "Modified: ";
    for (size_t i = 0; i < numbers.size(); i++)
    {
        cout << numbers[i] << ' ';
    }
    cout << '\\n';

    cout << "Reverse: ";
    for (auto it = numbers.rbegin(); it != numbers.rend(); ++it)
    {
        cout << *it << ' ';
    }
    cout << '\\n';

    vector<string> names = { "Ali", "Sara", "Reza" };
    int totalLength = 0;
    for (const string& name : names)
    {
        totalLength += static_cast<int>(name.size());
    }
    cout << "Total name length: " << totalLength << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Range-for: 10 20 30 40 
Modified: 15 25 35 45 
Reverse: 45 35 25 15 
Total name length: 11`
        },
        tip: 'در range-based for اگر عنصر را تغییر می‌دهید حتماً & بگذارید و اگر فقط می‌خوانید const& تا کپی نشود؛ فراموش‌کردن & باعث می‌شود تغییرات روی نسخهٔ موقت اعمال شود. اگر در حلقه نیاز به اضافه یا حذف عنصر دارید، با اندیس یا تکرارکننده و با احتیاط کار کنید و مقدار بازگشتی erase را جایگزین کنید.'
    },
    {
        id: 'cpp-loop-through-a-map',
        num: '106',
        title: 'C++ Loop Through a Map',
        group: 'C++ How To',
        summary: 'پیمایش map با range-based for و structured binding خواناترین روش است: هر عنصر یک pair از کلید ثابت و مقدار قابل تغییر است. ترتیب پیمایش در std::map بر اساس کلید صعودی است، در حالی که unordered_map ترتیب مشخصی ندارد. هنگام تغییر مقدار در حلقه از auto& و هنگام خواندن از const auto& استفاده کنید.',
        points: [
            'خواندن: for (const auto& [key, value] : scores) مقدار را کپی نکنید.',
            'تغییر مقدار: for (auto& [key, value] : scores) value += 5; کلید const است و تغییر نمی‌کند.',
            'روش کلاسیک: for (const auto& entry : scores) با entry.first و entry.second.',
            'ترتیب: map بر اساس کلید صعودی مرتب است؛ unordered_map ترتیب تضمین‌شده ندارد.',
            'جستجو: قبل از دسترسی با find بررسی کنید؛ scores["New"] در حین پیمایش عنصر جدید می‌سازد و تکرارکننده را نامعتبر می‌کند.',
            'کاربرد: نمایش جدول امتیازها، گزارش کلید-مقدار و محاسبهٔ جمع مقادیر.'
        ],
        table: {
            headers: ['نیاز', 'روش', 'نکته'],
            rows: [
                ['خواندن', 'for (const auto& [k, v] : m)', 'بدون کپی'],
                ['تغییر مقدار', 'for (auto& [k, v] : m) v++;', 'کلید const است'],
                ['روش کلاسیک', 'entry.first / entry.second', 'قابل استفاده در همه نسخه‌ها'],
                ['ترتیب', 'map', 'صعودی بر اساس کلید'],
                ['بدون ترتیب', 'unordered_map', 'سریع‌تر در جستجو'],
                ['لیست ثابت اولیه', 'map<string,int> m = {{...}}', 'ساده برای داده‌های کم']
            ]
        },
        code: {
            caption: 'پیمایش map، افزودن امتیاز و محاسبهٔ مجموع',
            lang: 'cpp',
            source: `#include <iostream>
#include <map>
#include <string>
using namespace std;

int main()
{
    map<string, int> scores = {
        { "Charlie", 85 },
        { "Alice", 90 },
        { "Bob", 75 }
    };

    cout << "Scores:" << '\\n';
    for (const auto& [name, score] : scores)
    {
        cout << name << ": " << score << '\\n';
    }

    for (auto& [name, score] : scores)
    {
        score += 5;
    }

    cout << "After bonus:" << '\\n';
    int total = 0;
    for (const auto& entry : scores)
    {
        cout << entry.first << ": " << entry.second << '\\n';
        total += entry.second;
    }

    cout << "Total: " << total << '\\n';
    cout << "Size: " << scores.size() << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Scores:
Alice: 90
Bob: 75
Charlie: 85
After bonus:
Alice: 95
Bob: 80
Charlie: 90
Total: 265
Size: 3`
        },
        tip: 'در حین پیمایش map هرگز کلید جدید با [] اضافه یا عنصر حذف نکنید مگر با مدیریت درست تکرارکننده؛ برای حذف شرطی از الگوی it = m.erase(it) استفاده کنید. اگر ترتیب برایتان مهم نیست و فقط سریع‌ترین جستجو را می‌خواهید، unordered_map انتخاب بهتری است.'
    }
);
