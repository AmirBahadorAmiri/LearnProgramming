COURSE_LESSONS.push(
    {
        id: 'cpp-variables',
        num: '6',
        title: 'C++ Variables',
        group: 'C++ Variables and Data Types',
        summary: 'متغیر نامی برای یک محل حافظه است که مقدار قابل تغییر نگه می‌دارد. در C++ هر متغیر نوع مشخصی دارد که اندازه و عملیات مجاز روی آن را تعیین می‌کند. متغیرها معمولاً هنگام تعریف مقداردهی اولیه می‌شوند تا از مقادیر نامعین جلوگیری شود.',
        points: [
            'تعریف: type name = value; مثل int age = 25; یا double price = 19.99;',
            'چند متغیر: می‌توان چند متغیر هم‌نوع را در یک خط تعریف کرد: int a = 5, b = 10, c = 15;',
            'شناسه‌ها (Identifiers): نام متغیر از حروف، رقم و _ تشکیل می‌شود، با رقم شروع نمی‌شود، به بزرگی و کوچکی حروف حساس است و نمی‌تواند کلمهٔ کلیدی مثل int باشد.',
            'ثابت‌ها (Constants): با const یا constexpr تعریف می‌شوند، مقدارشان هنگام تعریف مشخص می‌شود و بعد از آن قابل تغییر نیست.',
            'مقدار اولیه: متغیر محلی بدون مقداردهی مقدار نامعین دارد؛ استفاده از آن رفتار تعریف‌نشده است. همیشه هنگام تعریف مقدار بدهید.',
            'نمونهٔ واقعی: محاسبهٔ قیمت با تخفیف، نمرهٔ دانش‌آموز و تعداد موجودی کالا با متغیرها و ثابت‌ها.',
            'چالش کد: با ثابت PI مساحت دایره‌ای به شعاع ۵ را حساب و چاپ کنید.'
        ],
        table: {
            headers: ['نام', 'معتبر است؟', 'دلیل'],
            rows: [
                ['age', 'بله', 'حروف کوچک'],
                ['total_price', 'بله', 'حرف و زیرخط'],
                ['_count', 'بله', 'با زیرخط شروع شده'],
                ['2fast', 'خیر', 'با رقم شروع شده'],
                ['my-var', 'خیر', 'خط تیره مجاز نیست'],
                ['int', 'خیر', 'کلمهٔ کلیدی زبان']
            ]
        },
        code: {
            caption: 'تعریف متغیرها، چند متغیر و ثابت‌ها',
            lang: 'cpp',
            source: `#include <iostream>
#include <iomanip>
using namespace std;

int main()
{
    int age = 25;
    double price = 19.99;
    char grade = 'A';
    bool passed = true;
    const double PI = 3.14159;

    int x = 5, y = 10;

    cout << "Age: " << age << '\\n';
    cout << fixed << setprecision(2);
    cout << "Price: " << price << '\\n';
    cout << "Grade: " << grade << '\\n';
    cout << boolalpha << "Passed: " << passed << '\\n';
    cout << "Sum: " << x + y << '\\n';
    cout << "Pi: " << PI << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Age: 25
Price: 19.99
Grade: A
Passed: true
Sum: 15
Pi: 3.14`
        },
        tip: 'برای مقادیر ثابت ریاضی و تنظیمات از const یا constexpr استفاده کنید تا کامپایلر جلوی تغییر تصادفی آن‌ها را بگیرد. اگر متغیری را بدون مقدار تعریف کردید، پیش از خواندن حتماً به آن مقدار بدهید.'
    },
    {
        id: 'cpp-user-input',
        num: '7',
        title: 'C++ User Input',
        group: 'C++ Variables and Data Types',
        summary: 'برای دریافت ورودی از کاربر در C++ از std::cin و عملگر >> استفاده می‌شود. عملگر >> داده را بر اساس نوع متغیر مقصد تبدیل می‌کند: برای int عدد صحیح، برای double عدد اعشاری و برای string یک کلمه می‌خواند. برای خواندن یک خط کامل از getline استفاده می‌کنیم.',
        points: [
            'ورودی ساده: int age; std::cin >> age; از کاربر عدد صحیح می‌خواند.',
            'چند مقدار: می‌توان پشت سر هم خواند: std::cin >> name >> age; ورودی‌ها با فاصله یا خط جدید جدا می‌شوند.',
            'رشته با فاصله: cin >> str فقط تا اولین فاصله می‌خواند؛ برای جملهٔ کامل از getline(cin, line) استفاده کنید.',
            'ترکیب عدد و getline: بعد از خواندن عدد با cin >>، یک کاراکتر خط جدید در بافر می‌ماند؛ قبل از getline از cin.ignore() استفاده کنید.',
            'خطای ورودی: اگر کاربر به‌جای عدد متن وارد کند cin وارد حالت خطا می‌شود؛ اعتبارسنجی ورودی در درس ۴۹ آموزش داده می‌شود.',
            'ورودی بولی: cin >> bool به‌طور پیش‌فرض 0 یا 1 می‌خواند مگر با boolalpha فعال شود.'
        ],
        table: {
            headers: ['نوع داده', 'نمونهٔ کد', 'ورودی مناسب'],
            rows: [
                ['int', 'cin >> age;', '24'],
                ['double', 'cin >> price;', '19.99'],
                ['char', 'cin >> grade;', 'A'],
                ['string (کلمه)', 'cin >> name;', 'Sara'],
                ['string (خط)', 'getline(cin, line);', 'Hello C++ world']
            ]
        },
        code: {
            caption: 'خواندن نام و سن از کاربر',
            lang: 'cpp',
            source: `#include <iostream>
#include <string>
using namespace std;

int main()
{
    string name;
    int age;

    cout << "Enter your name: ";
    cin >> name;

    cout << "Enter your age: ";
    cin >> age;

    cout << "Hello, " << name << "! You are " << age << " years old." << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'نمونهٔ تعامل (ورودی کاربر: Sara و 24)',
            lang: 'text',
            source: `Enter your name: Sara
Enter your age: 24
Hello, Sara! You are 24 years old.`
        },
        tip: 'همیشه فرض کنید ورودی کاربر ممکن است اشتباه باشد. در برنامه‌های واقعی ابتدا نوع ورودی را بررسی کنید و سپس محدودهٔ آن را اعتبارسنجی نمایید؛ برای ورودی رشته‌ای حساس مثل نام، getline راحت‌تر است.'
    },
    {
        id: 'cpp-data-types',
        num: '8',
        title: 'C++ Data Types',
        group: 'C++ Variables and Data Types',
        summary: 'C++ مجموعه‌ای از انواع دادهٔ پایه مثل int، double، float، char و bool دارد و کتابخانهٔ استاندارد انواعی مثل string را اضافه می‌کند. نوع داده اندازهٔ حافظه، محدودهٔ مقادیر و عملیات مجاز را مشخص می‌کند. با sizeof می‌توان اندازهٔ نوع یا متغیر را بر حسب بایت دید و با auto نوع متغیر را از مقدار اولیه استنتاج کرد.',
        points: [
            'انواع پایه: int برای اعداد صحیح، double و float برای اعشاری، char برای کاراکتر و bool برای true/false.',
            'اعداد: int معمولاً ۴ بایت است؛ برای اعداد بزرگ‌تر long long و برای دقت بالاتر double مناسب‌تر است.',
            'دقت اعشاری: با fixed و setprecision از <iomanip> تعداد ارقام اعشار را کنترل کنید؛ double حدود ۱۵ رقم معنی‌دار دارد.',
            'بولی: bool فقط true یا false است؛ در خروجی با boolalpha به‌صورت true/false و بدون آن به‌صورت 1/0 چاپ می‌شود.',
            'کاراکتر و رشته: char یک کاراکتر مثل \'A\' است و کد عددی آن با تبدیل به int دیده می‌شود؛ string برای متن نیاز به #include <string> دارد.',
            'auto: نوع متغیر را از مقدار اولیه نتیجه می‌گیرد، مثل auto pi = 3.14; که double است؛ در جاهایی که نوع روشن نیست با احتیاط استفاده کنید.',
            'نمونهٔ واقعی و چالش: محاسبهٔ مساحت، نمایش نمره و نگهداری کد دانش‌آموز با نوع مناسب.'
        ],
        table: {
            headers: ['نوع', 'اندازهٔ معمول', 'کاربرد'],
            rows: [
                ['int', '۴ بایت', 'اعداد صحیح معمولی'],
                ['long long', '۸ بایت', 'اعداد صحیح بزرگ'],
                ['float', '۴ بایت', 'اعشاری با دقت کمتر'],
                ['double', '۸ بایت', 'اعشاری با دقت بیشتر'],
                ['char', '۱ بایت', 'یک کاراکتر'],
                ['bool', '۱ بایت', 'true یا false'],
                ['string', 'بستگی به طول', 'متن']
            ]
        },
        code: {
            caption: 'اندازه و محدودهٔ انواع داده و کار با auto',
            lang: 'cpp',
            source: `#include <iostream>
#include <iomanip>
#include <limits>
#include <string>
using namespace std;

int main()
{
    int number = 42;
    long long big = 9000000000LL;
    double pi = 3.14159265;
    char letter = 'A';
    bool flag = true;
    string name = "C++";
    auto rate = 42.5;

    cout << "Size of int: " << sizeof(int) << " bytes\\n";
    cout << "Max int: " << numeric_limits<int>::max() << '\\n';
    cout << fixed << setprecision(3) << "PI: " << pi << '\\n';
    cout << boolalpha << "Boolean: " << flag << '\\n';
    cout << "Letter: " << letter << ", Code: " << static_cast<int>(letter) << '\\n';
    cout << "Auto value: " << rate << '\\n';
    cout << "String: " << name << ", Big: " << big << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه (اندازهٔ int روی پلتفرم‌های رایج ۴ بایت است)',
            lang: 'text',
            source: `Size of int: 4 bytes
Max int: 2147483647
PI: 3.142
Boolean: true
Letter: A, Code: 65
Auto value: 42.500
String: C++, Big: 9000000000`
        },
        tip: 'اندازهٔ دقیق انواع پایه در C++ استاندارد ثابت نیست و به معماری بستگی دارد؛ برای اندازه‌های قطعی در پروژه‌های حرفه‌ای از <cstdint> مثل int32_t و uint64_t استفاده کنید. برای پول و محاسبات دقیق اعشاری هم دقت double همیشه کافی نیست و باید قواعد گرد کردن را در نظر گرفت.'
    },
    {
        id: 'cpp-operators',
        num: '9',
        title: 'C++ Operators',
        group: 'C++ Variables and Data Types',
        summary: 'عملگرها برای انجام محاسبات، انتساب، مقایسه و ترکیب شرط‌ها استفاده می‌شوند. C++ عملگرهای حسابی، انتسابی، مقایسه‌ای و منطقی دارد و اولویت عملگرها تعیین می‌کند کدام عملگر اول اجرا شود. تقسیم دو عدد صحیح در C++ تقسیم صحیح است و باقی‌مانده را با % می‌گیریم.',
        points: [
            'حسابی: + جمع، - تفریق، * ضرب، / تقسیم و % باقی‌مانده؛ ۱۷ / ۵ برابر ۳ و ۱۷ % ۵ برابر ۲ است.',
            'انتساب: = مقداردهی و += -= *= /= %= اعمال ترکیبی مثل x += 3 یعنی x = x + 3.',
            'مقایسه: == مساوی، != نامساوی، > < >= <= که حاصل آن‌ها bool است.',
            'منطقی: && و، || یا، ! نقیض؛ C++ در && و || ارزیابی کوتاه‌مدت (Short-circuit) انجام می‌دهد.',
            'اولویت: ضرب و تقسیم قبل از جمع و تفریق؛ برای شفافیت از پرانتز استفاده کنید. ۲ + ۳ * ۴ برابر ۱۴ است.',
            'افزایش و کاهش: ++ و -- مقدار را یک واحد تغییر می‌دهند؛ ++x اول افزایش و x++ اول استفادهٔ مقدار قبلی.',
            'چالش کد: میانگین دو عدد را با تبدیل صحیح به اعشاری حساب کنید.'
        ],
        table: {
            headers: ['دسته', 'عملگرها', 'نکته'],
            rows: [
                ['حسابی', '+ - * / %', 'تقسیم صحیح گرد را قطع می‌کند'],
                ['انتساب', '= += -= *= /= %=', 'مقدار سمت راست را اعمال می‌کند'],
                ['مقایسه', '== != > < >= <=', 'حاصل bool است'],
                ['منطقی', '&& || !', 'ارزیابی کوتاه‌مدت'],
                ['اولویت', '() > * / % > + -', 'با پرانتز روشن‌تر کنید']
            ]
        },
        code: {
            caption: 'تمرین عملگرهای حسابی، انتسابی، مقایسه‌ای و منطقی',
            lang: 'cpp',
            source: `#include <iostream>
using namespace std;

int main()
{
    int a = 17;
    int b = 5;

    cout << "Add: " << a + b << '\\n';
    cout << "Subtract: " << a - b << '\\n';
    cout << "Multiply: " << a * b << '\\n';
    cout << "Divide: " << a / b << '\\n';
    cout << "Modulo: " << a % b << '\\n';

    int x = 10;
    x += 5;
    cout << "x after += 5: " << x << '\\n';

    cout << boolalpha;
    cout << "Equal: " << (10 == 10) << '\\n';
    cout << "Logical AND: " << (5 > 3 && 2 < 4) << '\\n';
    cout << "Logical NOT: " << !(5 > 3) << '\\n';
    cout << "Precedence: " << 2 + 3 * 4 << '\\n';

    int i = 5;
    cout << "Postfix: " << i++ << '\\n';
    cout << "After postfix: " << i << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Add: 22
Subtract: 12
Multiply: 85
Divide: 3
Modulo: 2
x after += 5: 15
Equal: true
Logical AND: true
Logical NOT: false
Precedence: 14
Postfix: 5
After postfix: 6`
        },
        tip: 'پرکاربردترین اشتباه در C++ استفاده از = به‌جای == در شرط‌هاست. برای جلوگیری از تقسیم بر صفر و سرریز، قبل از محاسبه مقادیر مرزی را بررسی کنید و در محاسبات اعشاری از double یا long double استفاده نمایید.'
    },
    {
        id: 'cpp-type-conversion',
        num: '10',
        title: 'C++ Type Conversion',
        group: 'C++ Variables and Data Types',
        summary: 'تبدیل نوع یعنی تغییر مقدار از یک نوع به نوع دیگر. C++ تبدیل ضمنی (خودکار) و تبدیل صریح (با static_cast یا C-style cast) دارد. تبدیل‌های گسترده مثل int به double بی‌خطرند اما تبدیل‌های محدودکننده مثل double به int بخش اعشاری را حذف می‌کنند و ممکن است داده از دست برود.',
        points: [
            'تبدیل ضمنی: کامپایلر در انتساب یا محاسبه خودکار تبدیل می‌کند؛ int به double بدون از دست رفتن داده تبدیل می‌شود.',
            'تبدیل محدودکننده: double به int بخش اعشاری را حذف می‌کند؛ 9.78 به 9 تبدیل می‌شود (گرد نمی‌شود).',
            'static_cast: روش صریح و قابل‌جستجو در C++ مدرن؛ static_cast<double>(total) / count',
            'C-style cast: (double)total نیز کار می‌کند اما در کد مدرن static_cast ترجیح داده می‌شود.',
            "تبدیل کاراکتر: char به int کد ASCII/یونیکد آن را می‌دهد؛ 'A' برابر 65 است.",
            'تبدیل رشته‌ها: stoi برای رشته به int، stod برای رشته به double و to_string برای عدد به رشته استفاده می‌شود.',
            'سرریز و دقت: تبدیل long long بزرگ به int یا double اعشاری به int می‌تواند داده را از دست بدهد؛ محدوده‌ها را بررسی کنید.'
        ],
        table: {
            headers: ['تبدیل', 'نمونه', 'نتیجه'],
            rows: [
                ['ضمنی گسترده', 'double d = 5;', '5.0'],
                ['ضمنی محدودکننده', 'int x = 9.78;', '9'],
                ['static_cast', 'static_cast<double>(7) / 2', '3.5'],
                ['C-style', '(double)7 / 2', '3.5'],
                ['char به int', 'static_cast<int>(\'A\')', '65'],
                ['رشته به عدد', 'stoi("42")', '42']
            ]
        },
        code: {
            caption: 'تبدیل ضمنی، صریح و تبدیل رشته‌ها',
            lang: 'cpp',
            source: `#include <iostream>
#include <string>
using namespace std;

int main()
{
    int total = 7;
    int count = 2;

    double average = static_cast<double>(total) / count;
    int truncated = 9.78;
    int rounded = static_cast<int>(9.78 + 0.5);
    char letter = 'A';
    int code = letter;

    int number = stoi("42");
    double value = stod("3.14");
    string text = to_string(number);

    cout << "Average: " << average << '\\n';
    cout << "Truncated: " << truncated << '\\n';
    cout << "Rounded: " << rounded << '\\n';
    cout << "Code of A: " << code << '\\n';
    cout << "Parsed: " << number + 8 << '\\n';
    cout << "Double: " << value << '\\n';
    cout << "Text: " + text << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Average: 3.5
Truncated: 9
Rounded: 10
Code of A: 65
Parsed: 50
Double: 3.14
Text: 42`
        },
        tip: 'در C++ مدرن به‌جای castهای C-style از static_cast استفاده کنید تا هم نوع تبدیل واضح باشد و هم کامپایلر بتواند خطاهای خطرناک را بهتر گزارش کند. برای تبدیل ورودی نامعتبر رشته به عدد، stoi استثنا پرتاب می‌کند و باید در try/catch یا با بررسی دستی مدیریت شود.'
    },
    {
        id: 'cpp-strings',
        num: '11',
        title: 'C++ Strings',
        group: 'C++ Variables and Data Types',
        summary: 'کلاس std::string در هدر <string> رشته‌های پویا و امن را ارائه می‌دهد و بخش بزرگی از کار با متن را ساده می‌کند. رشته‌ها با + الحاق می‌شوند، طولشان با length یا size گرفته می‌شود و کاراکترها با اندیس یا at قابل دسترسی‌اند. C++ همچنین رشته‌های C-style (آرایهٔ char با پایان‌بند تهی) و توابع تبدیل مثل stoi و to_string را دارد.',
        points: [
            'معرفی و الحاق: string s = "Hello"; string t = s + " C++"; با + به هم متصل می‌شوند.',
            'عدد و رشته: رشته + عدد مستقیماً مجاز نیست؛ از to_string(age) استفاده کنید یا عدد را جدا با cout چاپ نمایید.',
            'طول و دسترسی: s.length() یا s.size() طول را می‌دهد؛ s[0] و s.at(0) به کاراکتر دسترسی می‌دهند؛ at در اندیس نامعتبر استثنا می‌دهد.',
            'کاراکترهای ویژه: \\n، \\t، \\\\ و \\" با بک‌اسلش نوشته می‌شوند؛ در مسیر ویندوز هر بک‌اسلش دوبار نوشته می‌شود.',
            'ورودی رشته‌ای: cin >> s یک کلمه می‌خواند؛ getline(cin, s) یک خط کامل را می‌خواند.',
            'حذف نام‌فضا: به‌جای using namespace std می‌توان std::string و std::cout نوشت؛ در هدرها استفاده از using namespace std توصیه نمی‌شود.',
            'رشتهٔ C-style: char name[] = "Ali"; آرایه‌ای از کاراکترها با \'\\0\' در پایان است؛ strlen در <cstring> طول را می‌دهد.',
            'تبدیل رشته: stoi، stol و stod رشته را به عدد و to_string عدد را به رشته تبدیل می‌کند.',
            'چالش کد: پیام خوش‌آمدگویی با نام و سال بسازید و طول، اولین و آخرین کاراکتر آن را چاپ کنید.'
        ],
        table: {
            headers: ['کار', 'روش C++', 'نکته'],
            rows: [
                ['ساخت', 'string s = "Hello";', 'نیاز به <string>'],
                ['الحاق', 's + " World"', 'با + انجام می‌شود'],
                ['طول', 's.length() / s.size()', 'بازگردانده size_t'],
                ['دسترسی', 's[1] یا s.at(1)', 'at امن‌تر است'],
                ['عدد به رشته', 'to_string(25)', '"25"'],
                ['رشته به عدد', 'stoi("25")', 'در ورودی نامعتبر استثنا'],
                ['رشتهٔ C', 'char a[] = "Hi";', 'پایان‌بند \\0'],
                ['طول C-string', 'strlen(a)', 'نیاز به <cstring>']
            ]
        },
        code: {
            caption: 'کار با string، دسترسی به کاراکترها و تبدیل نوع',
            lang: 'cpp',
            source: `#include <iostream>
#include <string>
#include <cstring>
using namespace std;

int main()
{
    string name = "C++";
    int year = 2024;
    string message = "Hello, " + name + " " + to_string(year) + "!";

    cout << "Message: " << message << '\\n';
    cout << "Length: " << message.length() << '\\n';
    cout << "First: " << message[0] << ", Last: " << message.back() << '\\n';
    cout << "At index 7: " << message.at(7) << '\\n';

    cout << "Path: C:\\\\Users\\\\Ali" << '\\n';

    char greeting[] = "Hello";
    cout << "C-string length: " << strlen(greeting) << '\\n';

    int number = stoi("42");
    string numberText = to_string(number);
    cout << "Parsed + 8: " << number + 8 << '\\n';
    cout << "Converted: " + numberText + "!" << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Message: Hello, C++ 2024!
Length: 16
First: H, Last: !
At index 7: C
Path: C:\\Users\\Ali
C-string length: 5
Parsed + 8: 50
Converted: 42!`
        },
        tip: 'در C++ مدرن به‌جای آرایه‌های char و توابع strcpy/strcat تا حد امکان از std::string استفاده کنید تا مدیریت حافظه و طول رشته خودکار شود. هنگام خواندن جملهٔ کامل با getline، اگر قبلش عدد خوانده‌اید یک بار cin.ignore() را فراموش نکنید.'
    },
    {
        id: 'cpp-math',
        num: '12',
        title: 'C++ Math',
        group: 'C++ Variables and Data Types',
        summary: 'کتابخانهٔ <cmath> توابع ریاضی استاندارد مثل sqrt، pow، round، ceil، floor، abs و توابع مثلثاتی را فراهم می‌کند. توابع min و max نیز در <algorithm> قرار دارند. برای استفادهٔ درست باید نوع ورودی و خروجی توابع را بشناسید و مراقب دامنهٔ ورودی‌ها مثل جذر عدد منفی باشید.',
        points: [
            'جذر و توان: sqrt(x) جذر و pow(base, exp) توان را حساب می‌کنند؛ sqrt(64) برابر ۸ است.',
            'گرد کردن: round به نزدیک‌ترین صحیح، ceil به بالا و floor به پایین گرد می‌کند.',
            'قدر مطلق: abs برای اعداد صحیح و overloadهای آن برای اعشاری مقدار مطلق را می‌دهد.',
            'مثلثات: sin، cos و tan بر حسب رادیان کار می‌کنند؛ برای درجه ابتدا به رادیان تبدیل کنید (درجه * PI / 180).',
            'لگاریتم: log لگاریتم طبیعی و log10 لگاریتم مبنای ۱۰ است؛ ورودی باید مثبت باشد.',
            'کمینه و بیشینه: min(a, b) و max(a, b) در <algorithm> برای دو یا چند مقدار قابل استفاده‌اند.',
            'نمایش: برای دقت اعشاری دلخواه از fixed و setprecision استفاده کنید؛ sqrt(2) با شش رقم معنی‌دار پیش‌فرض چاپ می‌شود.'
        ],
        table: {
            headers: ['تابع', 'کار', 'نمونه'],
            rows: [
                ['sqrt(64)', 'جذر', '8'],
                ['pow(2, 5)', 'توان', '32'],
                ['round(4.6)', 'گرد به نزدیک‌ترین', '5'],
                ['ceil(4.2)', 'گرد به بالا', '5'],
                ['floor(4.8)', 'گرد به پایین', '4'],
                ['abs(-7)', 'قدر مطلق', '7'],
                ['log10(100)', 'لگاریتم مبنای ۱۰', '2']
            ]
        },
        code: {
            caption: 'استفاده از توابع ریاضی در C++',
            lang: 'cpp',
            source: `#include <iostream>
#include <cmath>
#include <algorithm>
using namespace std;

int main()
{
    cout << "sqrt(64) = " << sqrt(64) << '\\n';
    cout << "pow(2, 5) = " << pow(2, 5) << '\\n';
    cout << "round(4.6) = " << round(4.6) << '\\n';
    cout << "ceil(4.2) = " << ceil(4.2) << '\\n';
    cout << "floor(4.8) = " << floor(4.8) << '\\n';
    cout << "abs(-7) = " << abs(-7) << '\\n';
    cout << "min(3, 9) = " << min(3, 9) << '\\n';
    cout << "max(3, 9) = " << max(3, 9) << '\\n';
    cout << "sqrt(2) = " << sqrt(2) << '\\n';
    cout << "log10(100) = " << log10(100) << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `sqrt(64) = 8
pow(2, 5) = 32
round(4.6) = 5
ceil(4.2) = 5
floor(4.8) = 4
abs(-7) = 7
min(3, 9) = 3
max(3, 9) = 9
sqrt(2) = 1.41421
log10(100) = 2`
        },
        tip: 'قبل از sqrt یا log مطمئن شوید ورودی در دامنهٔ مجاز است؛ sqrt عدد منفی NaN می‌دهد. برای مقایسهٔ اعداد اعشاری در C++ به‌جای == از اختلاف کمتر از یک تلورانس کوچک مثل 1e-9 استفاده کنید.'
    },
    {
        id: 'cpp-booleans',
        num: '13',
        title: 'C++ Booleans',
        group: 'C++ Variables and Data Types',
        summary: 'نوع bool در C++ فقط دو مقدار true و false دارد و نتیجهٔ مقایسه‌ها و عملگرهای منطقی از نوع bool است. با boolalpha می‌توان خروجی را به‌صورت true/false نمایش داد؛ بدون آن true به ۱ و false به ۰ چاپ می‌شود. بولین‌ها ستون اصلی شرط‌ها و حلقه‌ها هستند.',
        points: [
            'مقادیر بولی: bool isReady = true; و bool isDone = false; یا حاصل عبارتی مثل age >= 18.',
            'عبارت‌های بولی: مقایسه‌ها (==، !=، >، <، >=، <=) و عملگرهای منطقی (&&، ||، !) مقدار bool تولید می‌کنند.',
            'چاپ: به‌طور پیش‌فرض true به 1 و false به 0 تبدیل می‌شود؛ با cout << boolalpha به‌صورت true/false چاپ می‌شود.',
            'تبدیل عدد به بولی: صفر false و هر عدد غیرصفر true است؛ مراقب تبدیل‌های ضمنی باشید.',
            'نمونهٔ واقعی: بررسی بزرگسالی، دسترسی کاربر، فعال بودن حساب و قبولی در آزمون با ترکیب شرط‌ها.',
            'چالش کد: بررسی کنید آیا دانش‌آموز هم در آزمون قبول شده و هم تکالیف را تحویل داده است.'
        ],
        table: {
            headers: ['عبارت', 'نتیجه'],
            rows: [
                ['5 > 3', 'true'],
                ['10 == 10', 'true'],
                ['3 >= 8', 'false'],
                ['(5 > 3) && (2 > 4)', 'false'],
                ['(5 > 3) || (2 > 4)', 'true'],
                ['!(5 > 3)', 'false']
            ]
        },
        code: {
            caption: 'مقادیر و عبارت‌های بولی',
            lang: 'cpp',
            source: `#include <iostream>
using namespace std;

int main()
{
    int age = 20;
    bool isAdult = age >= 18;
    bool hasTicket = true;
    bool isWeekend = false;

    bool canEnter = isAdult && hasTicket;

    cout << boolalpha;
    cout << "Is adult: " << isAdult << '\\n';
    cout << "Has ticket: " << hasTicket << '\\n';
    cout << "Can enter: " << canEnter << '\\n';
    cout << "Is weekend: " << isWeekend << '\\n';
    cout << "Is not weekend: " << !isWeekend << '\\n';
    cout << "Adult or weekend: " << (isAdult || isWeekend) << '\\n';

    cout << noboolalpha;
    cout << "Bool as number: " << hasTicket << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Is adult: true
Has ticket: true
Can enter: true
Is weekend: false
Is not weekend: true
Adult or weekend: true
Bool as number: 1`
        },
        tip: 'در نام‌گذاری متغیرهای بولی از پیشوند is، has یا can استفاده کنید تا نقش شرطی آن‌ها واضح باشد. از مقایسهٔ صریح با true یا false در شرط‌ها پرهیز کنید؛ نوشتن if (isReady) خواناتر از if (isReady == true) است.'
    }
);
