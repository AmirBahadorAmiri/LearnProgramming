COURSE_LESSONS.push(
    {
        id: 'cpp-errors',
        num: '46',
        title: 'C++ Errors',
        group: 'C++ Errors and Debugging',
        summary: 'خطاهای برنامه‌نویسی در C++ به سه دستهٔ اصلی تقسیم می‌شوند: خطاهای زمان کامپایل، خطاهای زمان اجرا و خطاهای منطقی. C++ کنترل زیادی روی حافظه دارد و برخی اشتباه‌ها مثل دسترسی خارج از آرایه رفتار تعریف‌نشده ایجاد می‌کنند که ممکن است بی‌صدا خرابی ایجاد کند. خواندن دقیق پیام‌های کامپایلر اولین قدم رفع خطاست.',
        points: [
            'خطای کامپایل (Syntax/Type): فراموشی نقطه‌ویرگول، آکولاد نامتوازن، نوع ناسازگار یا نام تعریف‌نشده؛ برنامه اجرا نمی‌شود.',
            'خطای لینک (Linker): تابع یا متغیر اعلان شده اما تعریف نشده یا کتابخانه‌ای لینک نشده است.',
            'خطای زمان اجرا (Runtime): تقسیم بر صفر، دسترسی خارج از محدوده، dereference اشاره‌گر null یا پشتهٔ سرریز.',
            'خطای منطقی (Logical): برنامه اجرا می‌شود اما نتیجه اشتباه است؛ مثل استفاده از < به‌جای <= یا فرمول نادرست.',
            'رفتار تعریف‌نشده: دسترسی خارج از آرایه، استفاده از متغیر مقداردهی‌نشده و اشاره‌گر معلق می‌توانند هر نتیجه‌ای بدهند.',
            'هشدارها: گزینه‌های -Wall و -Wextra در g++ بسیاری از اشتباه‌های خطرناک را قبل از اجرا نشان می‌دهند.',
            'روش برخورد: از اولین خطای کامپایلر شروع کنید، خط را دقیق بخوانید و پس از هر اصلاح دوباره کامپایل کنید.'
        ],
        table: {
            headers: ['نوع خطا', 'زمان', 'نمونه'],
            rows: [
                ['نحوی', 'کامپایل', 'فراموشی ;'],
                ['نوعی', 'کامپایل', 'انتساب string به int'],
                ['لینک', 'لینک', 'اعلان تابع بدون تعریف'],
                ['زمان اجرا', 'اجرا', 'تقسیم بر صفر'],
                ['منطقی', 'اجرا', 'نتیجهٔ اشتباه با وجود اجرای سالم'],
                ['تعریف‌نشده', 'اجرا', 'دسترسی a[10] در آرایهٔ ۳ عضوی']
            ]
        },
        code: {
            caption: 'جلوگیری از خطاهای رایج زمان اجرا با بررسی شرط',
            lang: 'cpp',
            source: `#include <iostream>
using namespace std;

int main()
{
    int a = 10;
    int b = 2;

    if (b != 0)
        cout << "Result: " << a / b << '\\n';
    else
        cout << "Cannot divide by zero" << '\\n';

    int numbers[3] = { 1, 2, 3 };
    int index = 2;
    if (index >= 0 && index < 3)
        cout << "Element: " << numbers[index] << '\\n';

    int* ptr = nullptr;
    if (ptr != nullptr)
        cout << *ptr << '\\n';
    else
        cout << "Pointer is null" << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Result: 5
Element: 3
Pointer is null`
        },
        tip: 'بسیاری از خطاهای C++ با عادت‌های ساده کم می‌شوند: متغیرها را هنگام تعریف مقداردهی کنید، اشاره‌گرها را قبل از استفاده بررسی کنید، اندازهٔ آرایه را کنترل کنید و کد را با -Wall -Wextra کامپایل نمایید. در کدهای جدید به‌جای آرایه و اشاره‌گر خام تا حد امکان از vector و smart pointer استفاده کنید.'
    },
    {
        id: 'cpp-debugging',
        num: '47',
        title: 'C++ Debugging',
        group: 'C++ Errors and Debugging',
        summary: 'اشکال‌زدایی (Debugging) فرایند پیدا کردن، درک و رفع خطا در برنامه است. با ابزارهای اشکال‌زدایی مثل breakpoint، اجرای گام‌به‌گام، watch و call stack می‌توان وضعیت برنامه را در حین اجرا دید. چاپ موقت مقادیر و assert کردن فرض‌ها هم روش‌های ساده و مؤثری هستند.',
        points: [
            'Breakpoint: اجرای برنامه را در یک خط متوقف می‌کند تا مقدار متغیرها بررسی شود؛ در gdb با break و در IDE با کلیک روی حاشیه.',
            'اجرای گام‌به‌گام: Step Over از خط رد می‌شود، Step Into وارد تابع می‌شود و Step Out از تابع خارج می‌شود؛ در gdb دستورهای next، step و finish.',
            'Watch و Call Stack: تغییر مقدار متغیر را زیر نظر بگیرید و مسیر فراخوانی توابع را ببینید؛ در gdb دستورهای print و bt.',
            'کامپایل اشکال‌زدایی: با -g کامپایل کنید و در صورت نیاز از -O0 استفاده نمایید تا اطلاعات خط و متغیرها حفظ شود.',
            'چاپ و assert: چاپ مقادیر مرزی و استفاده از assert(condition) برای بررسی فرض‌ها در توسعه؛ در انتشار با NDEBUG غیرفعال می‌شود.',
            'روش سیستماتیک: خطا را بازتولید کنید، ورودی کوچک بسازید، فرضیه بسازید، بررسی کنید و تغییرات را یکی‌یکی اعمال نمایید.'
        ],
        table: {
            headers: ['ابزار / روش', 'هدف', 'نمونه'],
            rows: [
                ['break', 'توقف در خط', 'gdb: break main'],
                ['next / step', 'اجرای گام‌به‌گام', 'gdb: next'],
                ['print', 'دیدن مقدار', 'gdb: print x'],
                ['bt', 'پشتهٔ فراخوانی', 'gdb: bt'],
                ['assert', 'بررسی فرض', 'assert(sum == 15)'],
                ['چاپ موقت', 'ردیابی مقدار', 'cerr << x;']
            ]
        },
        code: {
            caption: 'استفاده از assert برای بررسی فرض‌های تابع',
            lang: 'cpp',
            source: `#include <iostream>
#include <cassert>
using namespace std;

int sumTo(int n)
{
    int sum = 0;
    for (int i = 1; i <= n; i++)
    {
        sum += i;
    }
    return sum;
}

int main()
{
    assert(sumTo(5) == 15);
    assert(sumTo(10) == 55);

    cout << "sumTo(5) = " << sumTo(5) << '\\n';
    cout << "sumTo(10) = " << sumTo(10) << '\\n';
    cout << "All checks passed" << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `sumTo(5) = 15
sumTo(10) = 55
All checks passed`
        },
        tip: 'اگر خطا فقط در ورودی‌های بزرگ رخ می‌دهد، با Smaller Reproducer آن را کوچک کنید تا علت سریع‌تر پیدا شود. هرگز حدس نزنید؛ با debugger مقدار متغیرها و مسیر اجرا را واقعاً ببینید و پس از پیدا کردن علت، تغییر را در همان ریشه اعمال کنید نه با patchهای موضعی.'
    },
    {
        id: 'cpp-exceptions',
        num: '48',
        title: 'C++ Exceptions',
        group: 'C++ Errors and Debugging',
        summary: 'استثناها (Exceptions) مکانیزمی برای گزارش و مدیریت خطاهای غیرمنتظره در زمان اجرا هستند. کد مشکوک در try قرار می‌گیرد، خطا با throw پرتاب می‌شود و catch آن را مدیریت می‌کند. استثناهای استاندارد از std::exception مشتق می‌شوند و می‌توان کلاس استثنای سفارشی با پیام خطای مناسب ساخت.',
        points: [
            'ساختار: try { ... throw ... } catch (const نوع& e) { ... }؛ کد پس از catch ادامه می‌یابد.',
            'throw: می‌تواند نوع پایه مثل int یا string یا شیء کلاس استثنا مثل std::runtime_error را پرتاب کند.',
            'گرفتن با ارجاع ثابت: catch (const std::exception& e) از کپی و برش شیء جلوگیری می‌کند و e.what() پیام را می‌دهد.',
            'ترتیب catch: ابتدا استثناهای خاص‌تر و سپس عمومی‌تر (std::exception) را بگیرید.',
            'پشته‌گشایی (Stack Unwinding): با پرتاب استثنا، اشیای محلی در مسیر خروج نابود می‌شوند و RAII منابع را آزاد می‌کند.',
            'استثنای سفارشی: کلاسی که از std::runtime_error یا std::exception ارث می‌برد و پیام مخصوص خود را دارد.',
            'قواعد: از استثنا برای خطاهای استثنایی استفاده کنید نه کنترل جریان عادی؛ در مخرب‌ها استثنا پرتاب نکنید و توابع noexcept را بشناسید.'
        ],
        table: {
            headers: ['نوع استثنا', 'هدر', 'کاربرد'],
            rows: [
                ['std::exception', '<exception>', 'پایهٔ همهٔ استثناهای استاندارد'],
                ['std::invalid_argument', '<stdexcept>', 'ورودی نامعتبر'],
                ['std::out_of_range', '<stdexcept>', 'خارج از محدوده مثل at'],
                ['std::runtime_error', '<stdexcept>', 'خطای زمان اجرا'],
                ['استثنای سفارشی', 'کلاس مشتق از exception', 'پیام و نوع خاص برنامه']
            ]
        },
        code: {
            caption: 'try/catch، استثنای استاندارد و استثنای سفارشی',
            lang: 'cpp',
            source: `#include <iostream>
#include <stdexcept>
using namespace std;

double divide(double a, double b)
{
    if (b == 0)
    {
        throw runtime_error("Division by zero");
    }
    return a / b;
}

class InsufficientFunds : public runtime_error
{
public:
    InsufficientFunds() : runtime_error("Insufficient funds") {}
};

int main()
{
    try
    {
        cout << "Result: " << divide(10, 2) << '\\n';
        cout << "Result: " << divide(5, 0) << '\\n';
    }
    catch (const exception& e)
    {
        cout << "Caught: " << e.what() << '\\n';
    }

    try
    {
        throw InsufficientFunds();
    }
    catch (const exception& e)
    {
        cout << "Bank: " << e.what() << '\\n';
    }

    cout << "Program continues" << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Result: 5
Caught: Division by zero
Bank: Insufficient funds
Program continues`
        },
        tip: 'استثنا را فقط برای شرایط غیرعادی به کار ببرید؛ استفاده از آن برای حلقهٔ خواندن ورودی معمولی کند و گیج‌کننده است. در مرزهای برنامه (مثل main یا لایهٔ سرویس) استثناها را بگیرید و پیام مناسب نمایش دهید، اما در کد داخلی اجازه دهید استثنا به لایهٔ مسئول برسد تا پنهان نشود.'
    },
    {
        id: 'cpp-input-validation',
        num: '49',
        title: 'C++ Input Validation',
        group: 'C++ Errors and Debugging',
        summary: 'ورودی کاربر غیرقابل اعتماد است و باید از نظر نوع، محدوده و قالب بررسی شود. در C++ وقتی cin نمی‌تواند ورودی را به نوع مقصد تبدیل کند وارد حالت خطا می‌شود و تا پاک کردن خطا و مصرف ورودی نامعتبر، خواندن‌های بعدی هم شکست می‌خورند. با cin.fail()، cin.clear() و cin.ignore() می‌توان حلقهٔ خواندن امن ساخت.',
        points: [
            'بررسی موفقیت: if (!(cin >> age)) یعنی تبدیل ورودی به int شکست خورده است.',
            'پاک کردن خطا: cin.clear() پرچم‌های خطا را پاک می‌کند تا cin دوباره قابل استفاده شود.',
            'مصرف ورودی نامعتبر: cin.ignore(numeric_limits<streamsize>::max(), \'\\n\') بقیهٔ خط را دور می‌ریزد.',
            'حلقهٔ خواندن: تا زمانی که ورودی معتبر دریافت نشده دوباره درخواست کنید و پیام مناسب نشان دهید.',
            'اعتبارسنجی محدوده: پس از تبدیل موفق، مقدار را بررسی کنید؛ مثلاً سن نباید منفی یا بزرگ‌تر از ۱۵۰ باشد.',
            'ورودی رشته‌ای و تبدیل: با getline خط را بخوانید و با stoi/stod تبدیل کنید؛ استثناها را در try/catch مدیریت نمایید.',
            'ورودی خالی و EOF: پایان ورودی یا رشتهٔ خالی را جداگانه بررسی کنید تا حلقه بی‌نهایت نشود.'
        ],
        table: {
            headers: ['مشکل', 'بررسی / راه‌حل', 'کد'],
            rows: [
                ['نوع نامعتبر', 'شکست cin', 'if (!(cin >> n))'],
                ['پاک‌سازی خطا', 'clear', 'cin.clear();'],
                ['دورریختن خط', 'ignore تا newline', 'cin.ignore(max, \'\\n\');'],
                ['محدوده', 'شرط بازه', 'if (n < 1 || n > 100)'],
                ['تبدیل رشته', 'try/catch', 'stoi(text)'],
                ['EOF', 'بررسی جریان', 'if (!getline(cin, line)) break;']
            ]
        },
        code: {
            caption: 'اعتبارسنجی ورودی عددی با istringstream (قابل اجرا بدون ورودی تعاملی)',
            lang: 'cpp',
            source: `#include <iostream>
#include <sstream>
#include <limits>
#include <string>
using namespace std;

int readNumber(istream& input)
{
    while (true)
    {
        cout << "Enter a number: ";
        int value;
        if (input >> value)
        {
            return value;
        }

        input.clear();
        input.ignore(numeric_limits<streamsize>::max(), '\\n');
        cout << "Invalid input. Try again." << '\\n';
    }
}

int main()
{
    istringstream simulatedInput("abc\\n42\\n");
    int number = readNumber(simulatedInput);

    if (number < 1 || number > 100)
    {
        cout << "Out of range" << '\\n';
    }
    else
    {
        cout << "Accepted: " << number << '\\n';
    }
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Enter a number: Invalid input. Try again.
Enter a number: Accepted: 42`
        },
        tip: 'در برنامه‌های واقعی هم ورودی نوع را بررسی کنید و هم محدوده و معنای آن را. اگر از getline استفاده می‌کنید، رشتهٔ خالی یا فقط فاصله را رد کنید و در تبدیل با stoi اندازهٔ عدد را در نظر بگیرید؛ stoi برای عدد بزرگ‌تر از int استثنا می‌دهد.'
    }
);
