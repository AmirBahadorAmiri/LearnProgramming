COURSE_LESSONS.push(
    {
        id: 'cpp-reference-overview',
        num: '117',
        title: 'C++ Reference Overview',
        group: 'C++ Reference',
        summary: 'این بخش مرجعی فشرده از کلمات کلیدی، هدرها، کلاس‌ها و توابع پرکاربرد C++ است. در برنامه‌نویسی واقعی نمی‌توان همهٔ جزئیات را حفظ کرد؛ مهم این است که بدانید هر قابلیت در کدام هدر قرار دارد و چگونه می‌توانید سریع مستندات دقیق را پیدا کنید. مرجع رسمی زبان و کتابخانهٔ استاندارد در سایت cppreference.com و استاندارد ISO C++ در دسترس است.',
        points: [
            'هدرهای ورودی/خروجی: <iostream> برای جریان‌های استاندارد، <fstream> برای فایل و <sstream> برای رشته.',
            'هدرهای ریاضی و زمان: <cmath> برای توابع ریاضی، <ctime> برای تقویم C و <chrono> برای زمان مدرن.',
            'هدرهای رشته: <string> برای std::string و <cstring> برای توابع C-style مثل strlen و strcmp.',
            'هدرهای ظرف: <vector>، <list>، <deque>، <stack>، <queue>، <set>، <map>، <unordered_map> و <unordered_set>.',
            'الگوریتم‌ها: <algorithm> برای sort، find، reverse و ... و <numeric> برای accumulate و gcd.',
            'مدیریت حافظه: <memory> برای unique_ptr، shared_ptr و make_unique/make_shared.',
            'روش استفاده از مرجع: نام هدر، امضای تابع، نوع بازگشتی، پیچیدگی و نسخهٔ زبان (C++11/17/20) را بررسی کنید.'
        ],
        table: {
            headers: ['هدر', 'محتوا', 'نمونه'],
            rows: [
                ['<iostream>', 'cin، cout، cerr، clog', 'cout << "Hi";'],
                ['<fstream>', 'ifstream، ofstream، fstream', 'ofstream out("a.txt");'],
                ['<sstream>', 'istringstream، ostringstream', 'istringstream in("42");'],
                ['<cmath>', 'sqrt، pow، sin، log', 'sqrt(16)'],
                ['<string>', 'std::string و توابع تبدیل', 'string s = "Hi";'],
                ['<cstring>', 'توابع رشته‌ای C', 'strlen(text)'],
                ['<ctime> / <chrono>', 'تاریخ و زمان', 'time(nullptr)'],
                ['<vector> و ظرف‌ها', 'ساختارهای دادهٔ STL', 'vector<int> v;'],
                ['<algorithm>', 'مرتب‌سازی، جستجو، تغییر ترتیب', 'sort(v.begin(), v.end());'],
                ['<numeric>', 'عملیات عددی تجمعی', 'accumulate(v.begin(), v.end(), 0)'],
                ['<memory>', 'اشاره‌گرهای هوشمند', 'make_unique<int>(5)'],
                ['<iomanip>', 'قالب‌بندی خروجی', 'setprecision(2)']
            ]
        },
        code: {
            caption: 'نمونهٔ ترکیب چند هدر استاندارد در یک برنامه',
            lang: 'cpp',
            source: `#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
#include <cmath>
using namespace std;

int main()
{
    vector<int> numbers = { 3, 1, 2 };
    sort(numbers.begin(), numbers.end());

    string language = "C++";

    cout << "Sorted: " << numbers[0] << ' '
         << numbers[1] << ' ' << numbers[2] << '\\n';
    cout << "sqrt(16) = " << sqrt(16.0) << '\\n';
    cout << "Length: " << language.size() << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Sorted: 1 2 3
sqrt(16) = 4
Length: 3`
        },
        tip: 'برای یادگیری هر هدر، فقط فهرست توابع را حفظ نکنید؛ چند مثال کوچک بنویسید و نوع پارامترها و مقدار بازگشتی را مشاهده کنید. در کد واقعی هدرهای غیرضروری را include نکنید و از مستندات رسمی نسخهٔ زبان خودتان (C++17 یا C++20) استفاده نمایید.'
    },
    {
        id: 'cpp-keywords',
        num: '118',
        title: 'C++ Keywords',
        group: 'C++ Reference',
        summary: 'کلمات کلیدی (Keywords) واژه‌های رزروشدهٔ زبان C++ هستند که معنای خاصی دارند و نمی‌توان از آن‌ها به‌عنوان نام متغیر، تابع یا کلاس استفاده کرد. C++ حدود ۹۰ کلمهٔ کلیدی دارد که در نسخه‌های مختلف (C++11، C++17، C++20) گسترش یافته‌اند. برخی واژه‌ها مثل override و final فقط در زمینه‌های خاص معنای ویژه دارند و به آن‌ها کلمات با زمینهٔ خاص (Context-sensitive) می‌گویند.',
        points: [
            'نام‌گذاری: نام متغیر، تابع، کلاس یا namespace نمی‌تواند یکی از کلمات کلیدی باشد.',
            'جایگزین‌های عملگر: and، or، not و xor معادل &&، ||، ! و ^ هستند؛ گاهی در کد قدیمی دیده می‌شوند.',
            'انواع داده: void، bool، char، short، int، long، float، double، signed، unsigned، auto.',
            'کنترل جریان: if، else، switch، case، default، for، while، do، break، continue، return، goto.',
            'شیءگرایی: class، struct، union، enum، public، private، protected، virtual، override، final، friend، this، operator.',
            'قالب و نام‌فضا: template، typename، concept، requires، namespace، using.',
            'مدیریت حافظه و نوع: new، delete، nullptr، sizeof، static_cast، dynamic_cast، const_cast، reinterpret_cast، decltype.',
            'استثنا و ثبات: try، catch، throw، noexcept، const، constexpr، consteval، constinit.'
        ],
        table: {
            headers: ['دسته', 'کلمات کلیدی رایج'],
            rows: [
                ['کنترل جریان', 'if, else, switch, case, default, for, while, do, break, continue, return, goto'],
                ['انواع داده', 'void, bool, char, char8_t, char16_t, char32_t, wchar_t, short, int, long, float, double, auto, signed, unsigned'],
                ['کلاس و شیءگرایی', 'class, struct, union, enum, public, private, protected, virtual, override, final, friend, this, operator'],
                ['حافظه و اشاره‌گر', 'new, delete, nullptr, sizeof, alignas, alignof'],
                ['قالب و نام‌فضا', 'namespace, using, template, typename, concept, requires, export'],
                ['استثنا', 'try, catch, throw, noexcept'],
                ['ثبات و ذخیره‌سازی', 'const, constexpr, consteval, constinit, static, extern, mutable, inline, thread_local, volatile'],
                ['تبدیل نوع', 'static_cast, dynamic_cast, const_cast, reinterpret_cast, typeid, decltype'],
                ['منطقی و بیتی (جایگزین)', 'and, or, not, xor, bitand, bitor, compl, and_eq, or_eq, not_eq, xor_eq'],
                ['همزمانی (C++20)', 'co_await, co_return, co_yield'],
                ['مقادیر و متفرقه', 'true, false, asm, register, typedef']
            ]
        },
        code: {
            caption: 'استفادهٔ درست از constexpr، auto، virtual، override، nullptr و static_cast',
            lang: 'cpp',
            source: `#include <iostream>
#include <string>
using namespace std;

class Animal
{
public:
    virtual ~Animal() = default;
    virtual string sound() const { return "..."; }
};

class Dog : public Animal
{
public:
    string sound() const override { return "Woof"; }
};

int main()
{
    constexpr int factor = 2;
    auto value = 21;
    int* pointer = nullptr;

    Animal* animal = new Dog();
    cout << "Sound: " << animal->sound() << '\\n';
    delete animal;

    double half = static_cast<double>(value) / factor;
    cout << "Half: " << half << '\\n';
    cout << boolalpha << "Pointer is null: " << (pointer == nullptr) << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Sound: Woof
Half: 10.5
Pointer is null: true`
        },
        tip: 'اگر کامپایلر خطای «expected unqualified-id» یا «expected primary-expression» در جایی عجیب داد، بررسی کنید نام انتخابی جزو کلمات کلیدی یا نام‌های رزروشده نباشد. برای فهرست کامل و به‌روز کلمات کلیدی هر نسخه، مستندات cppreference بخش Keywords را ببینید؛ این فهرست در C++23 و نسخه‌های بعدی ممکن است تغییر کند.'
    },
    {
        id: 'cpp-iostream-objects',
        num: '119',
        title: 'C++ <iostream> Objects',
        group: 'C++ Reference',
        summary: 'هدر <iostream> چهار شیء جریان استاندارد را معرفی می‌کند: cin برای ورودی، cout برای خروجی عادی، cerr برای خطاهای بدون بافر و clog برای گزارش‌های دارای بافر. عملگرهای << (درج) و >> (استخراج) داده‌ها را با تبدیل نوع خودکار جابه‌جا می‌کنند و حالت‌های جریان مثل fail، eof و good وضعیت آخرین عملیات را نشان می‌دهند.',
        points: [
            'cout: خروجی استاندارد و معمولاً بافرشده؛ برای چاپ نتایج برنامه.',
            'cerr: خطای استاندارد و بدون بافر؛ برای پیام‌های خطای فوری.',
            'clog: خطای استاندارد و بافرشده؛ برای گزارش‌های کمتر فوری.',
            'cin: ورودی استاندارد؛ با >> داده را بر اساس نوع متغیر مقصد می‌خواند.',
            'عملگرها: << برای نوشتن و >> برای خواندن؛ می‌توان چند مقدار را زنجیره‌ای نوشت.',
            'دستکاری‌کننده‌ها: endl (خط جدید + flush)، \'\\n\' (خط جدید)، flush، boolalpha، fixed، setprecision و setw.',
            'وضعیت جریان: good()، eof()، fail()، bad() و clear() برای بررسی و بازیابی خطا.',
            'ورودی خط کامل: getline(cin, line) یک خط کامل را می‌خواند؛ برای فایل و رشته نیز همین توابع روی ifstream و istringstream کار می‌کنند.'
        ],
        table: {
            headers: ['شیء', 'نقش', 'بافر', 'نمونه'],
            rows: [
                ['cout', 'خروجی استاندارد', 'بله', 'cout << "Hello";'],
                ['cerr', 'خطای استاندارد', 'خیر', 'cerr << "Error";'],
                ['clog', 'گزارش استاندارد', 'بله', 'clog << "Log";'],
                ['cin', 'ورودی استاندارد', '—', 'cin >> age;'],
                ['endl', 'خط جدید و flush', '—', 'cout << x << endl;'],
                ['getline', 'خواندن یک خط', '—', 'getline(cin, line);'],
                ['setprecision', 'تعداد ارقام اعشار', '—', 'fixed << setprecision(2)'],
                ['good / fail / eof', 'وضعیت جریان', '—', 'if (in.fail()) ...']
            ]
        },
        code: {
            caption: 'چاپ در cout، cerr و clog و خواندن از جریان رشته‌ای با همان عملگرها',
            lang: 'cpp',
            source: `#include <iostream>
#include <sstream>
#include <string>
#include <iomanip>
using namespace std;

int main()
{
    cout << "cout: standard output" << endl;
    cerr << "cerr: unbuffered error" << flush;
    clog << "clog: buffered log" << flush;

    istringstream input("42 3.50 extra");
    int number = 0;
    double value = 0.0;

    input >> number >> value;

    cout << fixed << setprecision(2) << boolalpha;
    cout << "Parsed: " << number << ", " << value << '\\n';
    cout << "Good: " << input.good() << '\\n';

    int invalid = 0;
    input >> invalid;
    cout << "After invalid token -> fail: " << input.fail()
         << ", eof: " << input.eof() << '\\n';

    string line = "Hello C++";
    cout << "Line: " << line << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `cout: standard output
cerr: unbuffered error
clog: buffered log
Parsed: 42, 3.50
Good: true
After invalid token -> fail: true, eof: false
Line: Hello C++`
        },
        tip: 'برای خطوط معمولی از \'\\n\' به‌جای endl استفاده کنید چون endl در هر بار نوشتن بافر را خالی می‌کند و در حلقه‌های بزرگ کندتر است. اگر cin وارد حالت خطا شد، تا زمانی که clear و ورودی نامعتبر را مصرف نکنید خواندن‌های بعدی هم شکست می‌خورند؛ الگوی امن را در درس اعتبارسنجی ورودی دیدید.'
    },
    {
        id: 'cpp-fstream-classes',
        num: '120',
        title: 'C++ <fstream> Classes',
        group: 'C++ Reference',
        summary: 'هدر <fstream> سه کلاس اصلی برای کار با فایل دارد: ifstream برای خواندن، ofstream برای نوشتن و fstream برای هر دو. این کلاس‌ها از جریان‌های <iostream> مشتق شده‌اند و همان عملگرهای << و >> و توابع getline را پشتیبانی می‌کنند. حالت‌های باز کردن فایل مثل ios::app، ios::binary و ios::trunc رفتار فایل را کنترل می‌کنند.',
        points: [
            'ifstream: باز کردن فایل برای خواندن؛ با >> یا getline داده می‌خواند.',
            'ofstream: باز کردن فایل برای نوشتن؛ به‌طور پیش‌فرض فایل موجود را کوتاه (truncate) می‌کند.',
            'fstream: باز کردن فایل برای خواندن و نوشتن هم‌زمان با ترکیب ios::in | ios::out.',
            'حالت‌های مهم: ios::app برای افزودن به انتها، ios::trunc برای پاک کردن محتوای قبلی و ios::binary برای دادهٔ دودویی.',
            'بررسی موفقیت: if (!file) یا file.is_open() پیش از خواندن/نوشتن.',
            'بستن فایل: file.close() یا خروج شیء از دامنه؛ مخرب کلاس فایل را خودکار می‌بندد.',
            'خواندن خطوط: while (getline(in, line)) تا پایان فایل ادامه می‌دهد.',
            'دادهٔ دودویی: write و read روی بافر بایت‌ها برای ذخیرهٔ ساختارها و فایل‌های غیرمتنی.'
        ],
        table: {
            headers: ['کلاس / حالت', 'کاربرد', 'نمونه'],
            rows: [
                ['ifstream', 'خواندن فایل', 'ifstream in("data.txt");'],
                ['ofstream', 'نوشتن فایل', 'ofstream out("data.txt");'],
                ['fstream', 'خواندن و نوشتن', 'fstream f("data.txt", ios::in | ios::out);'],
                ['ios::app', 'افزودن به انتهای فایل', 'ofstream out("a.txt", ios::app);'],
                ['ios::trunc', 'خالی کردن فایل موجود', 'حالت پیش‌فرض ofstream'],
                ['ios::binary', 'دادهٔ دودویی', 'ofstream out("a.bin", ios::binary);'],
                ['is_open / fail', 'بررسی باز شدن', 'if (!in) { ... }'],
                ['getline', 'خواندن یک خط', 'getline(in, line)']
            ]
        },
        code: {
            caption: 'نوشتن، افزودن، خواندن و بررسی فایل با <fstream>',
            lang: 'cpp',
            source: `#include <iostream>
#include <fstream>
#include <string>
#include <cstdio>
using namespace std;

int main()
{
    ofstream out("demo.txt");
    if (!out)
    {
        cout << "Cannot open file for writing" << '\\n';
        return 1;
    }
    out << "First line" << '\\n';
    out.close();

    ofstream appendFile("demo.txt", ios::app);
    appendFile << "Second line" << '\\n';
    appendFile.close();

    ifstream in("demo.txt");
    if (!in.is_open())
    {
        cout << "Cannot open file for reading" << '\\n';
        return 1;
    }

    string line;
    int lineCount = 0;
    while (getline(in, line))
    {
        lineCount++;
        cout << lineCount << ": " << line << '\\n';
    }
    in.close();

    fstream both("demo.txt", ios::in | ios::out);
    cout << boolalpha << "fstream opened: " << both.is_open() << '\\n';
    both.close();

    cout << "Lines: " << lineCount << '\\n';
    remove("demo.txt");
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `1: First line
2: Second line
fstream opened: true
Lines: 2`
        },
        tip: 'همیشه پیش از خواندن از فایل از موفقیت باز شدن مطمئن شوید؛ اگر فایل وجود نداشته باشد ifstream باز نمی‌شود و خواندن نتیجه‌ای ندارد. برای مسیرهای ویندوز بک‌اسلش‌ها را دوبار بنویسید یا از / استفاده کنید و ترجیحاً فایل‌های خروجی را در پوشهٔ مشخص برنامه ذخیره نمایید نه پوشهٔ جاری تصادفی.'
    },
    {
        id: 'cpp-cmath-functions',
        num: '121',
        title: 'C++ <cmath> Functions',
        group: 'C++ Reference',
        summary: 'هدر <cmath> توابع ریاضی استاندارد را برای انواع اعشاری (float، double، long double) فراهم می‌کند. توابع مثلثاتی بر حسب رادیان کار می‌کنند و برای تبدیل درجه باید در π/180 ضرب کرد. برای ورودی‌های خارج از دامنه مثل جذر عدد منفی، نتیجه NaN یا خطای دامنه خواهد بود؛ بنابراین اغلب لازم است ورودی را از قبل بررسی کنید.',
        points: [
            'توان و ریشه: sqrt(x)، cbrt(x)، pow(base, exp) و hypot(x, y) برای فاصلهٔ اقلیدسی.',
            'گرد کردن: round (نزدیک‌ترین)، floor (پایین)، ceil (بالا)، trunc (حذف اعشار).',
            'لگاریتم و نمایی: exp(x)، log(x) طبیعی، log10(x) مبنای ۱۰ و log2(x) مبنای ۲.',
            'مثلثات: sin، cos، tan و معکوس‌ها asin، acos، atan، atan2(y, x) بر حسب رادیان.',
            'قدر مطلق: fabs برای اعشاری و abs (سراسری یا std::abs) برای صحیح و اعشاری.',
            'باقی‌مانده: fmod(x, y) برای اعداد اعشاری؛ برای صحیح از % استفاده کنید.',
            'دقت و دامنه: توابع overload برای float/double/long double دارند؛ برای اعداد بزرگ یا نزدیک به صفر دقت را در نظر بگیرید.',
            'تبدیل درجه به رادیان: radians = degrees * pi / 180.0 و مقدار pi می‌تواند acos(-1.0) باشد.'
        ],
        table: {
            headers: ['تابع', 'کار', 'نمونه', 'نتیجه'],
            rows: [
                ['sqrt(x)', 'جذر', 'sqrt(81)', '9'],
                ['cbrt(x)', 'ریشهٔ سوم', 'cbrt(27)', '3'],
                ['pow(x, y)', 'توان', 'pow(2, 10)', '1024'],
                ['abs/fabs', 'قدر مطلق', 'fabs(-7.5)', '7.5'],
                ['round/floor/ceil', 'گرد کردن', 'round(4.6)', '5'],
                ['fmod(x, y)', 'باقی‌ماندهٔ اعشاری', 'fmod(10.5, 3)', '1.5'],
                ['hypot(x, y)', 'فاصلهٔ اقلیدسی', 'hypot(3, 4)', '5'],
                ['sin/cos/tan', 'مثلثاتی (رادیان)', 'sin(pi/2)', '1'],
                ['log/log10/log2', 'لگاریتم', 'log10(1000)', '3']
            ]
        },
        code: {
            caption: 'استفاده از توابع پرکاربرد <cmath>',
            lang: 'cpp',
            source: `#include <iostream>
#include <cmath>
#include <iomanip>
using namespace std;

int main()
{
    cout << "sqrt(81) = " << sqrt(81.0) << '\\n';
    cout << "cbrt(27) = " << cbrt(27.0) << '\\n';
    cout << "pow(2, 10) = " << pow(2.0, 10.0) << '\\n';
    cout << "round(4.6) = " << round(4.6) << '\\n';
    cout << "floor(4.8) = " << floor(4.8) << '\\n';
    cout << "ceil(4.2) = " << ceil(4.2) << '\\n';
    cout << "fabs(-7.5) = " << fabs(-7.5) << '\\n';
    cout << "fmod(10.5, 3) = " << fmod(10.5, 3.0) << '\\n';
    cout << "hypot(3, 4) = " << hypot(3.0, 4.0) << '\\n';

    cout << fixed << setprecision(2);
    double pi = acos(-1.0);
    cout << "sin(pi/2) = " << sin(pi / 2.0) << '\\n';
    cout << "log10(1000) = " << log10(1000.0) << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `sqrt(81) = 9
cbrt(27) = 3
pow(2, 10) = 1024
round(4.6) = 5
floor(4.8) = 4
ceil(4.2) = 5
fabs(-7.5) = 7.5
fmod(10.5, 3) = 1.5
hypot(3, 4) = 5
sin(pi/2) = 1.00
log10(1000) = 3.00`
        },
        tip: 'توابع <cmath> روی double کار می‌کنند و نتیجهٔ آن‌ها تقریبی است؛ برای مقایسهٔ دو مقدار اعشاری هرگز از == استفاده نکنید و به‌جای آن اختلاف را با یک تلورانس کوچک مثل 1e-9 بسنجید. اگر ورودی ممکن است منفی یا خارج از دامنه باشد، پیش از sqrt/log بررسی کنید تا NaN یا خطای دامنه ایجاد نشود.'
    },
    {
        id: 'cpp-string-functions',
        num: '122',
        title: 'C++ <string> Functions',
        group: 'C++ Reference',
        summary: 'کلاس std::string در هدر <string> رشته‌های پویا و ایمن را ارائه می‌دهد و جایگزین اصلی آرایه‌های char در C++ مدرن است. این کلاس متدهای زیادی برای طول، دسترسی، جستجو، تغییر، مقایسه و زیررشته دارد و عملگرهای +، +=، ==، < و [] را پشتیبانی می‌کند. توابع تبدیل مثل stoi، stod و to_string ارتباط بین رشته و اعداد را ساده می‌کنند.',
        points: [
            'ساخت و مقداردهی: string s = "Hello"; یا string s(5, \'a\'); و string copy(s).',
            'طول و خالی بودن: length()/size() و empty()؛ ظرفیت با capacity() و رزرو با reserve().',
            'دسترسی: s[i]، s.at(i) (با بررسی مرز)، front()، back() و data()/c_str().',
            'تغییر: +=، append()، push_back()، insert()، erase()، replace() و clear().',
            'زیررشته و جستجو: substr(pos, len)، find()، rfind() و find_first_of().',
            'مقایسه: ==، !=، < و compare()؛ مقایسه بر اساس ترتیب واژه‌ای است.',
            'تبدیل عدد: stoi، stol، stoll، stof، stod، stold و to_string().',
            'ورودی: cin >> s یک کلمه و getline(cin, s) یک خط کامل می‌خواند.'
        ],
        table: {
            headers: ['متد / تابع', 'کار', 'نمونه', 'نتیجه'],
            rows: [
                ['size / length', 'طول رشته', '"Hello".size()', '5'],
                ['substr(pos, len)', 'زیررشته', 's.substr(6, 3)', 'C++'],
                ['find(text)', 'محل اولین وقوع', 's.find("C++")', '6'],
                ['replace(pos, len, text)', 'جایگزینی', 's.replace(0, 5, "Hi")', 'رشتهٔ جدید'],
                ['insert(pos, text)', 'درج', 's.insert(2, " there")', 'رشتهٔ جدید'],
                ['erase(pos, len)', 'حذف بخشی', 's.erase(2, 6)', 'رشتهٔ جدید'],
                ['append / +=', 'الحاق', 's += "!"', 'رشتهٔ جدید'],
                ['stoi / stod', 'رشته به عدد', 'stoi("42")', '42'],
                ['to_string', 'عدد به رشته', 'to_string(2024)', '"2024"']
            ]
        },
        code: {
            caption: 'عملیات رایج std::string: طول، جستجو، ویرایش و تبدیل',
            lang: 'cpp',
            source: `#include <iostream>
#include <string>
using namespace std;

int main()
{
    string text = "Hello";
    text += " C++";

    cout << "String: " << text << '\\n';
    cout << "Length: " << text.length() << '\\n';
    cout << "Substr: " << text.substr(6, 3) << '\\n';
    cout << "Find: " << text.find("C++") << '\\n';

    text.replace(0, 5, "Hi");
    text.insert(2, " there");
    text.erase(2, 6);

    cout << "After edits: " << text << '\\n';
    cout << boolalpha << "Empty: " << text.empty() << '\\n';

    int number = stoi("42");
    double decimal = stod("3.5");
    cout << "Parsed sum: " << number + decimal << '\\n';
    cout << "To string: " + to_string(2024) << '\\n';

    text.clear();
    cout << "Cleared empty: " << text.empty() << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `String: Hello C++
Length: 9
Substr: C++
Find: 6
After edits: Hi C++
Empty: false
Parsed sum: 45.5
To string: 2024
Cleared empty: true`
        },
        tip: 'متد at در اندیس نامعتبر استثنای std::out_of_range پرتاب می‌کند اما operator[] رفتار تعریف‌نشده دارد؛ در ورودی غیرقابل اعتماد از at استفاده کنید. توابع stoi/stod در صورت رشتهٔ نامعتبر استثنا پرتاب می‌کنند و در صورت عدد بزرگ‌تر از محدوده نیز خطا می‌دهند؛ آن‌ها را در try/catch یا با بررسی قبلی مدیریت کنید.'
    },
    {
        id: 'cpp-cstring-functions',
        num: '123',
        title: 'C++ <cstring> Functions',
        group: 'C++ Reference',
        summary: 'هدر <cstring> توابع کار با رشته‌های C-style (آرایه‌های char با پایان‌بند تهی \'\\0\') را فراهم می‌کند: strlen، strcpy، strncpy، strcat، strcmp، strchr، strstr و توابع حافظه‌ای مثل memcpy و memset. این توابع سریع و سطح پایین هستند اما ایمنی حافظه را تضمین نمی‌کنند و در کد مدرن معمولاً std::string انتخاب بهتری است.',
        points: [
            'پایان‌بند تهی: هر رشتهٔ C باید با کاراکتر \'\\0\' تمام شود؛ توابع تا رسیدن به آن پیش می‌روند.',
            'طول: strlen(s) تعداد کاراکترهای قبل از \'\\0\' را برمی‌گرداند (بدون شمردن خود آن).',
            'کپی: strcpy(dest, src) و strncpy(dest, src, n)؛ در strncpy باید پایان‌بند را دستی قرار دهید.',
            'الحاق: strcat(dest, src) و strncat(dest, src, n)؛ ظرفیت مقصد باید کافی باشد.',
            'مقایسه: strcmp(a, b) صفر برای برابری، منفی اگر a کوچک‌تر و مثبت اگر بزرگ‌تر باشد؛ strncmp فقط n کاراکتر اول.',
            'جستجو: strchr برای اولین کاراکتر، strrchr برای آخرین و strstr برای زیررشته؛ در صورت نبود NULL برمی‌گردانند.',
            'حافظه: memcpy، memmove، memset و memcmp روی بایت‌ها کار می‌کنند و به طول بایت نیاز دارند.',
            'ایمنی: توابع بدون n مثل strcpy و strcat در صورت سرریز بافر رفتار تعریف‌نشده دارند؛ اندازه را کنترل یا از std::string استفاده کنید.'
        ],
        table: {
            headers: ['تابع', 'کار', 'نکتهٔ ایمنی'],
            rows: [
                ['strlen(s)', 'طول رشته', 'نیازمند پایان‌بند \'\\0\''],
                ['strcpy(dest, src)', 'کپی کامل', 'خطر سرریز'],
                ['strncpy(dest, src, n)', 'کپی حداکثر n کاراکتر', 'ممکن است \'\\0\' نگذارد'],
                ['strcat(dest, src)', 'الحاق کامل', 'خطر سرریز'],
                ['strncat(dest, src, n)', 'الحاق حداکثر n کاراکتر', 'خودش \'\\0\' اضافه می‌کند'],
                ['strcmp(a, b)', 'مقایسه', '۰ یعنی برابر'],
                ['strchr / strstr', 'جستجوی کاراکتر / زیررشته', 'NULL اگر پیدا نشود'],
                ['memcpy / memset', 'کپی / پر کردن بایت‌ها', 'طول بر حسب بایت']
            ]
        },
        code: {
            caption: 'کار با توابع رشته‌ای C و رعایت محدودهٔ بافر',
            lang: 'cpp',
            source: `#include <iostream>
#include <cstring>
using namespace std;

int main()
{
    char source[] = "Hello";
    char buffer[20];

    strcpy(buffer, source);
    strcat(buffer, " C++");

    cout << "Buffer: " << buffer << '\\n';
    cout << "Length: " << strlen(buffer) << '\\n';
    cout << "Compare: " << strcmp("Hello", "Hello") << '\\n';

    char* space = strchr(buffer, ' ');
    cout << "First space at: " << (space - buffer) << '\\n';

    char* part = strstr(buffer, "C++");
    if (part != nullptr)
    {
        cout << "Substring: " << part << '\\n';
    }

    char truncated[6];
    strncpy(truncated, "HelloWorld", 5);
    truncated[5] = '\\0';
    cout << "Truncated: " << truncated << '\\n';

    char target[20] = "Hi";
    strncat(target, " there", 6);
    cout << "Target: " << target << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Buffer: Hello C++
Length: 9
Compare: 0
First space at: 5
Substring: C++
Truncated: Hello
Target: Hi there`
        },
        tip: 'در C++ مدرن تا حد امکان از std::string استفاده کنید و فقط در تعامل با APIهای C یا کد قدیمی به <cstring> نیاز پیدا می‌کنید. اگر ناچار به استفاده از توابع C هستید، همیشه اندازهٔ بافر مقصد را بررسی کنید و پس از strncpy پایان‌بند \'\\0\' را قرار دهید؛ در ویندوز توابع امن‌تر مثل strcpy_s نیز وجود دارند اما کد را غیرقابل‌حمل می‌کنند.'
    },
    {
        id: 'cpp-ctime-functions',
        num: '124',
        title: 'C++ <ctime> Functions',
        group: 'C++ Reference',
        summary: 'هدر <ctime> توابع تاریخ و زمان به سبک C را فراهم می‌کند: time برای گرفتن زمان فعلی، localtime و gmtime برای تبدیل به struct tm، mktime برای تبدیل ساختار به time_t، strftime برای قالب‌بندی و difftime برای اختلاف زمان‌ها. برای اندازه‌گیری زمان و محاسبات مدرن‌تر، کتابخانهٔ <chrono> در C++11 گزینهٔ بهتری است.',
        points: [
            'time_t و time: time(nullptr) تعداد ثانیه‌ها از مبدأ یونیکس (۱ ژانویه ۱۹۷۰ UTC) را برمی‌گرداند.',
            'struct tm: اجزای تاریخ و زمان؛ tm_year از ۱۹۰۰ کم شده، tm_mon از ۰ تا ۱۱، tm_mday از ۱ تا ۳۱.',
            'localtime و gmtime: time_t را به struct tm تبدیل می‌کنند؛ خروجی آن‌ها اشاره‌گر به بافر استاتیک است و thread-safe نیست.',
            'mktime: struct tm را به time_t برمی‌گرداند و فیلدهای آن را نرمال‌سازی می‌کند (tm_isdst را -1 بگذارید تا خودش تشخیص دهد).',
            'strftime: تاریخ را طبق قالب دلخواه مثل "%Y-%m-%d %H:%M:%S" در بافر می‌نویسد.',
            'difftime: اختلاف دو time_t را بر حسب ثانیهٔ اعشاری برمی‌گرداند.',
            'ctime و asctime: رشتهٔ خوانا تولید می‌کنند اما قالب ثابت و بافر استاتیک دارند.',
            'clock: زمان پردازندهٔ مصرف‌شده را برمی‌گرداند؛ برای اندازه‌گیری مدت اجرای کد مفید است.'
        ],
        table: {
            headers: ['تابع / نوع', 'کار', 'نکته'],
            rows: [
                ['time_t', 'نوع زمان ثانیه‌ای', 'معمولاً عدد صحیح بزرگ'],
                ['time(nullptr)', 'زمان فعلی', 'ثانیه از ۱۹۷۰ UTC'],
                ['localtime / gmtime', 'تبدیل به struct tm', 'بافر استاتیک، thread-safe نیست'],
                ['mktime', 'struct tm به time_t', 'tm_isdst = -1'],
                ['strftime', 'قالب‌بندی تاریخ', 'قالب و اندازهٔ بافر'],
                ['difftime', 'اختلاف دو زمان', 'خروجی double ثانیه'],
                ['ctime / asctime', 'رشتهٔ آماده', 'قالب ثابت'],
                ['clock', 'زمان پردازنده', 'نسبت به CLOCKS_PER_SEC']
            ]
        },
        code: {
            caption: 'ساخت تاریخ، قالب‌بندی با strftime و محاسبهٔ اختلاف با difftime',
            lang: 'cpp',
            source: `#include <iostream>
#include <ctime>
using namespace std;

int main()
{
    tm date = {};
    date.tm_year = 2024 - 1900;
    date.tm_mon = 11;      // دسامبر (۰ تا ۱۱)
    date.tm_mday = 29;
    date.tm_hour = 14;
    date.tm_min = 30;
    date.tm_sec = 0;
    date.tm_isdst = -1;

    char buffer[80];
    strftime(buffer, sizeof(buffer), "%Y-%m-%d %H:%M:%S", &date);
    cout << "Formatted: " << buffer << '\\n';

    time_t timestamp = mktime(&date);
    cout << boolalpha << "mktime valid: " << (timestamp != static_cast<time_t>(-1)) << '\\n';

    double difference = difftime(3600, 0);
    cout << "Difftime 1h: " << static_cast<long long>(difference) << " seconds" << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Formatted: 2024-12-29 14:30:00
mktime valid: true
Difftime 1h: 3600 seconds`
        },
        tip: 'در <ctime> چند تابع از بافر استاتیک مشترک استفاده می‌کنند؛ اگر نتیجهٔ localtime یا gmtime را در چند رشته یا چند فراخوانی نگه می‌دارید، از نسخه‌های امن مثل localtime_r یا localtime_s استفاده کنید. برای منطق تقویمی حساس، اختلاف منطقهٔ زمانی و تغییر ساعت تابستانی را در نظر بگیرید و در C++20 از تقویم‌های نوع‌دار <chrono> بهره ببرید.'
    },
    {
        id: 'cpp-vector-functions',
        num: '125',
        title: 'C++ <vector> Functions',
        group: 'C++ Reference',
        summary: 'std::vector آرایه‌ای پویا و پیوسته است که اندازهٔ آن در زمان اجرا تغییر می‌کند. این کلاس مجموعه‌ای از متدهای اندازه، ظرفیت، دسترسی، افزودن، حذف و تغییر را ارائه می‌دهد و در بیشتر برنامه‌ها انتخاب پیش‌فرض برای ذخیرهٔ دنبالهٔ عناصر است. عملگر [] دسترسی سریع بدون بررسی مرز می‌دهد و at نسخهٔ ایمن با پرتاب استثناست.',
        points: [
            'ساخت: vector<int> v;، vector<int> v(5, 0);، vector<int> v = {1, 2, 3}; و vector<int> copy(v).',
            'اندازه و ظرفیت: size() تعداد عناصر، empty() خالی بودن، capacity() فضای فعلی و reserve(n) رزرو فضا.',
            'تغییر اندازه: resize(n) یا resize(n, value) و shrink_to_fit() برای آزادسازی فضای اضافه.',
            'افزودن و حذف: push_back(x)، emplace_back(args...)، pop_back()، insert(pos, x)، erase(pos) و clear().',
            'دسترسی: front()، back()، operator[]، at()، data() برای دسترسی به بافر پیوسته.',
            'درج و حذف محدوده: insert(v.begin() + i, count, value) و erase(v.begin() + a, v.begin() + b).',
            'جایگزینی و تخصیص: assign(count, value) یا assign(first, last).',
            'تکرارکننده‌ها: begin/end، cbegin/cend، rbegin/rend؛ vector با هر تغییری که reallocation کند تکرارکننده‌ها را نامعتبر می‌کند.'
        ],
        table: {
            headers: ['متد', 'کار', 'پیچیدگی'],
            rows: [
                ['size / empty', 'تعداد / خالی بودن', 'O(1)'],
                ['capacity / reserve', 'ظرفیت / رزرو', 'O(1) / O(n)'],
                ['push_back / emplace_back', 'افزودن به انتها', 'میانگین O(1)'],
                ['pop_back', 'حذف از انتها', 'O(1)'],
                ['insert / erase', 'درج / حذف', 'O(n)'],
                ['at / operator[]', 'دسترسی با بررسی / بدون بررسی', 'O(1)'],
                ['front / back', 'اولین / آخرین عنصر', 'O(1)'],
                ['resize / assign / clear', 'تغییر اندازه / مقداردهی / پاک کردن', 'O(n)'],
                ['data', 'اشاره‌گر به بافر پیوسته', 'O(1)']
            ]
        },
        code: {
            caption: 'عملیات رایج vector: افزودن، درج، حذف، تغییر اندازه و مقداردهی',
            lang: 'cpp',
            source: `#include <iostream>
#include <vector>
using namespace std;

int main()
{
    vector<int> values = { 10, 20, 30 };
    values.push_back(40);
    values.insert(values.begin() + 1, 15);
    values.pop_back();
    values.erase(values.begin() + 2);
    values.resize(5, 0);

    cout << "Size: " << values.size() << '\\n';
    cout << boolalpha << "Capacity >= size: " << (values.capacity() >= values.size()) << '\\n';
    cout << "Front: " << values.front() << ", Back: " << values.back() << '\\n';
    cout << "At 2: " << values.at(2) << '\\n';

    cout << "Values: ";
    for (int value : values) cout << value << ' ';
    cout << '\\n';

    values.assign(3, 7);
    cout << "After assign: ";
    for (int value : values) cout << value << ' ';
    cout << '\\n';

    values.clear();
    cout << "Empty: " << values.empty() << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Size: 5
Capacity >= size: true
Front: 10, Back: 0
At 2: 30
Values: 10 15 30 0 0 
After assign: 7 7 7 
Empty: true`
        },
        tip: 'پس از insert یا erase، تکرارکننده‌ها و اشاره‌گرهای قبلی به عناصر ممکن است نامعتبر شوند؛ آن‌ها را دوباره از vector بگیرید. اگر تعداد عناصر را از قبل می‌دانید reserve کنید تا از تخصیص‌های مکرر جلوگیری شود و برای دسترسی پرتکرار تصادفی، vector به‌دلیل پیوستگی حافظه تقریباً همیشه بهترین انتخاب است.'
    },
    {
        id: 'cpp-algorithm-functions',
        num: '126',
        title: 'C++ <algorithm> Functions',
        group: 'C++ Reference',
        summary: 'هدر <algorithm> مجموعه‌ای از الگوریتم‌های عمومی را فراهم می‌کند که روی بازه‌های تعریف‌شده با تکرارکننده کار می‌کنند: مرتب‌سازی، جستجو، شمارش، کمینه/بیشینه، تغییر ترتیب، حذف تکراری‌ها و تبدیل عناصر. این الگوریتم‌ها با vector، deque، آرایهٔ خام و ظرف‌های دیگر یکسان کار می‌کنند. بسیاری از آن‌ها نسخهٔ شرطی با predicate یا comparator می‌گیرند.',
        points: [
            'مرتب‌سازی: sort، stable_sort، partial_sort و nth_element؛ sort تضمین پایداری ندارد.',
            'جستجو: find، find_if، binary_search روی بازهٔ مرتب، lower_bound و upper_bound.',
            'شمارش و شرط: count، count_if، all_of، any_of و none_of.',
            'کمینه و بیشینه: min_element، max_element و minmax_element.',
            'تغییر ترتیب: reverse، rotate، next_permutation و random_shuffle (حذف‌شده؛ shuffle).',
            'حذف و جایگزینی: unique (فقط حذف منطقی)، remove، remove_if، replace و replace_if.',
            'تبدیل و کپی: transform، copy، copy_if، fill و fill_n.',
            'ترکیب و مجموعه: merge، set_union، set_intersection، set_difference.',
            'جمع و fold: accumulate و inner_product در <numeric> هستند نه <algorithm>.'
        ],
        table: {
            headers: ['الگوریتم', 'کار', 'پیچیدگی', 'نکته'],
            rows: [
                ['sort', 'مرتب‌سازی', 'O(n log n)', 'comparator اکید'],
                ['stable_sort', 'مرتب‌سازی پایدار', 'O(n log n)', 'ترتیب مساوی‌ها حفظ می‌شود'],
                ['find / find_if', 'جستجو', 'O(n)', 'end() اگر نبود'],
                ['count / count_if', 'شمارش', 'O(n)', 'predicate اختیاری'],
                ['min_element / max_element', 'کمینه / بیشینه', 'O(n)', 'تکرارکننده برمی‌گرداند'],
                ['binary_search', 'جستجوی دودویی', 'O(log n)', 'نیازمند بازهٔ مرتب'],
                ['unique', 'تکراری‌های مجاور', 'O(n)', 'باید با erase همراه شود'],
                ['remove_if', 'حذف منطقی شرطی', 'O(n)', 'با erase همراه شود'],
                ['transform', 'اعمال تابع', 'O(n)', 'خروجی جدا یا درجا'],
                ['reverse / rotate', 'معکوس / چرخش', 'O(n)', 'درجا'],
                ['merge', 'ادغام دو بازهٔ مرتب', 'O(n)', 'ورودی‌ها مرتب باشند'],
                ['all_of / any_of / none_of', 'بررسی شرط روی همه', 'O(n)', 'نتیجه bool']
            ]
        },
        code: {
            caption: 'ترکیب الگوریتم‌های پرکاربرد <algorithm> روی vector',
            lang: 'cpp',
            source: `#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
#include <numeric>
using namespace std;

void print(const string& label, const vector<int>& values)
{
    cout << label << ": ";
    for (int value : values) cout << value << ' ';
    cout << '\\n';
}

int main()
{
    vector<int> numbers = { 5, 1, 4, 1, 9, 2 };
    sort(numbers.begin(), numbers.end());
    print("Sorted", numbers);

    cout << "Count of 1: " << count(numbers.begin(), numbers.end(), 1) << '\\n';
    cout << "Count > 3: " << count_if(numbers.begin(), numbers.end(),
        [](int value) { return value > 3; }) << '\\n';
    cout << "Sum: " << accumulate(numbers.begin(), numbers.end(), 0) << '\\n';
    cout << "Min: " << *min_element(numbers.begin(), numbers.end())
         << ", Max: " << *max_element(numbers.begin(), numbers.end()) << '\\n';

    cout << boolalpha;
    cout << "Has 4: " << binary_search(numbers.begin(), numbers.end(), 4)
         << ", Has 7: " << binary_search(numbers.begin(), numbers.end(), 7) << '\\n';

    numbers.erase(unique(numbers.begin(), numbers.end()), numbers.end());
    print("Unique", numbers);

    vector<int> doubled(numbers.size());
    transform(numbers.begin(), numbers.end(), doubled.begin(),
        [](int value) { return value * 2; });
    reverse(doubled.begin(), doubled.end());
    print("Doubled and reversed", doubled);
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Sorted: 1 1 2 4 5 9 
Count of 1: 2
Count > 3: 3
Sum: 22
Min: 1, Max: 9
Has 4: true, Has 7: false
Unique: 1 2 4 5 9 
Doubled and reversed: 18 10 8 4 2 `
        },
        tip: 'unique و remove_if اندازهٔ ظرف را تغییر نمی‌دهند و فقط عناصر را جابه‌جا می‌کنند؛ همیشه نتیجه را به erase بدهید تا عناصر اضافی واقعاً حذف شوند. comparator مرتب‌سازی باید ترتیب اکید ضعیف باشد و برای مقایسه‌های شرطی از lambda استفاده کنید تا کد کوتاه و خوانا بماند. پیش از نوشتن حلقهٔ دستی، بررسی کنید آیا الگوریتم آماده‌ای در <algorithm> وجود دارد.'
    }
);
