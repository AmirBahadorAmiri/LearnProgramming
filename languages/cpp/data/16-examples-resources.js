COURSE_LESSONS.push(
    {
        id: 'cpp-examples',
        num: '107',
        title: 'C++ Examples',
        group: 'C++ Examples and Learning Resources',
        summary: 'مثال‌های C++ برای نشان دادن کاربرد مفاهیم در کنار هم طراحی می‌شوند. در این درس یک گزارش نمرات دانش‌آموزان را با struct، vector، حلقه، تابع و قالب‌بندی خروجی پیاده می‌کنیم. هدف این است که ببینید چگونه مفاهیم جداگانهٔ درس‌های قبل در یک برنامهٔ کوچک و خوانا ترکیب می‌شوند.',
        points: [
            'مدل داده: struct Student شامل نام و vector نمرات است.',
            'میانگین: تابع average با accumulate مجموع را حساب و بر تعداد تقسیم می‌کند.',
            'قبول/مردود: شرط ساده روی میانگین و نمایش با boolalpha.',
            'قالب‌بندی: fixed و setprecision(1) برای نمایش یک رقم اعشار.',
            'پیمایش: range-based for روی دانش‌آموزان و نمرات؛ const& برای جلوگیری از کپی.',
            'گسترش: می‌توان بالاترین نمره، رتبه‌بندی یا ذخیره در فایل را اضافه کرد.'
        ],
        table: {
            headers: ['دستهٔ مثال', 'مفاهیم استفاده‌شده', 'خروجی'],
            rows: [
                ['گزارش نمرات', 'struct، vector، تابع، قالب‌بندی', 'میانگین و وضعیت هر دانش‌آموز'],
                ['ماشین‌حساب', 'switch، توابع، ورودی', 'نتیجهٔ عملیات'],
                ['مدیریت وظایف', 'کلاس، vector، الگوریتم', 'فهرست مرتب وظایف'],
                ['تحلیل متن', 'string، map، حلقه', 'شمارش کلمات و حروف'],
                ['بازی حدس عدد', 'حلقه، شرط، اعداد تصادفی', 'تعامل با کاربر']
            ]
        },
        code: {
            caption: 'گزارش میانگین نمرات با struct و vector',
            lang: 'cpp',
            source: `#include <iostream>
#include <vector>
#include <string>
#include <numeric>
#include <iomanip>
using namespace std;

struct Student
{
    string name;
    vector<int> scores;
};

double average(const vector<int>& scores)
{
    if (scores.empty()) return 0.0;
    int sum = accumulate(scores.begin(), scores.end(), 0);
    return static_cast<double>(sum) / scores.size();
}

int main()
{
    vector<Student> students = {
        { "Ali", { 90, 85, 88 } },
        { "Sara", { 75, 80, 95 } },
        { "Reza", { 55, 60, 58 } }
    };

    cout << fixed << setprecision(1) << boolalpha;
    for (const Student& student : students)
    {
        double avg = average(student.scores);
        cout << student.name << ": average " << avg
             << ", passed: " << (avg >= 60.0) << '\\n';
    }
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Ali: average 87.7, passed: true
Sara: average 83.3, passed: true
Reza: average 57.7, passed: false`
        },
        tip: 'وقتی برنامه‌ای را از چند مثال کوچک می‌سازید، هر بخش را جدا تست کنید: ابتدا میانگین یک vector، سپس نمایش یک دانش‌آموز و در نهایت حلقهٔ کل لیست. این روش پیدا کردن خطا را بسیار ساده‌تر از نوشتن یک‌جای کل برنامه می‌کند.'
    },
    {
        id: 'cpp-real-life-examples',
        num: '108',
        title: 'C++ Real-Life Examples',
        group: 'C++ Examples and Learning Resources',
        summary: 'C++ در دنیای واقعی برای سیستم‌هایی استفاده می‌شود که به کارایی، کنترل حافظه و پیش‌بینی‌پذیری نیاز دارند: موتور بازی، سیستم‌عامل، مرورگر، معاملات مالی، سیستم‌های تعبیه‌شده و رباتیک. در این درس یک نمونهٔ کاربردی از سبد خرید با محاسبهٔ جمع، تخفیف و مالیات را پیاده می‌کنیم تا کاربرد struct، vector، تابع و اعتبارسنجی را در یک سناریوی واقعی ببینید.',
        points: [
            'مدل محصول: struct Product با نام، قیمت و تعداد.',
            'محاسبهٔ جمع: مجموع price * quantity برای هر قلم کالا.',
            'تخفیف: تابع discountAmount در صورت عبور از حداقل مبلغ، درصدی تخفیف می‌دهد.',
            'مالیات: پس از کسر تخفیف، درصد مالیات روی مبلغ اعمال می‌شود.',
            'قالب‌بندی پولی: با fixed و setprecision(2) مبالغ با دو رقم اعشار نمایش داده می‌شوند.',
            'کاربردهای واقعی: فروشگاه اینترنتی، سیستم بانکی، بازی، مدیریت موجودی و کنترل دستگاه‌های صنعتی.',
            'نکتهٔ دقت: برای پول در سیستم‌های واقعی معمولاً از واحد پول صحیح (مثل سنت) یا کتابخانهٔ ده‌دهی استفاده می‌شود نه double.'
        ],
        table: {
            headers: ['حوزه', 'مثال واقعی', 'مفاهیم C++'],
            rows: [
                ['فروشگاه', 'سبد خرید و تخفیف', 'struct، vector، تابع، محاسبات'],
                ['بانک', 'محاسبهٔ سود و کارمزد', 'دقت عددی، اعتبارسنجی، کلاس'],
                ['بازی', 'حرکت بازیکن و برخورد', 'حلقه، اشاره‌گر، کارایی'],
                ['سیستم‌عامل', 'مدیریت حافظه و فایل', 'مدیریت منابع، اشاره‌گر'],
                ['رباتیک', 'کنترل موتور و سنسور', 'سطح پایین، ساختار داده']
            ]
        },
        code: {
            caption: 'محاسبهٔ فاکتور سبد خرید با تخفیف و مالیات',
            lang: 'cpp',
            source: `#include <iostream>
#include <vector>
#include <string>
#include <iomanip>
using namespace std;

struct Product
{
    string name;
    double price;
    int quantity;
};

double discountAmount(double subtotal)
{
    return subtotal >= 50.0 ? subtotal * 0.10 : 0.0;
}

int main()
{
    vector<Product> cart = {
        { "Book", 12.5, 2 },
        { "Pen", 2.0, 5 },
        { "Bag", 30.0, 1 }
    };

    double subtotal = 0.0;
    for (const Product& product : cart)
    {
        subtotal += product.price * product.quantity;
    }

    double discount = discountAmount(subtotal);
    double afterDiscount = subtotal - discount;
    double tax = afterDiscount * 0.05;
    double total = afterDiscount + tax;

    cout << fixed << setprecision(2);
    cout << "Items: " << cart.size() << '\\n';
    cout << "Subtotal: " << subtotal << '\\n';
    cout << "Discount: " << discount << '\\n';
    cout << "Tax: " << tax << '\\n';
    cout << "Total: " << total << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Items: 3
Subtotal: 65.00
Discount: 6.50
Tax: 2.93
Total: 61.42`
        },
        tip: 'در محاسبات پولی با double ممکن است خطای گرد کردن کوچک ایجاد شود؛ مثلاً 0.1 + 0.2 دقیقاً 0.3 نیست. در سیستم‌های واقعی مبالغ را به کوچک‌ترین واحد پول (سنت یا ریال) به‌صورت عدد صحیح ذخیره کنید یا از کتابخانهٔ اعداد ده‌دهی استفاده نمایید. همچنین همیشه محدودهٔ ورودی‌ها را اعتبارسنجی کنید.'
    },
    {
        id: 'cpp-compiler',
        num: '109',
        title: 'C++ Compiler',
        group: 'C++ Examples and Learning Resources',
        summary: 'کامپایلر برنامهٔ C++ را به کد ماشین قابل اجرا تبدیل می‌کند و خطاهای نحوی و نوعی را پیش از اجرا گزارش می‌دهد. کامپایلرهای رایج عبارت‌اند از GCC (g++), Clang (clang++) و MSVC (cl). ابزارهای آنلاین امکان آزمایش سریع کد را بدون نصب فراهم می‌کنند اما برای پروژه‌های واقعی نصب زنجیرهٔ ابزار محلی توصیه می‌شود.',
        points: [
            'کامپایلر در برابر مفسر: C++ کامپایل‌شده است؛ کد قبل از اجرا به فایل اجرایی تبدیل می‌شود.',
            'GCC/g++: رایج در لینوکس و MinGW-w64 در ویندوز؛ دستور g++ -std=c++17 main.cpp -o main.',
            'Clang/clang++: خطاهای خوانا و ابزارهای تحلیل ایستا؛ روی مک پیش‌فرض است.',
            'MSVC: کامپایلر مایکروسافت در Visual Studio و Build Tools؛ دستور cl /EHsc /std:c++17 main.cpp.',
            'گزینه‌های مفید: -Wall -Wextra برای هشدار، -O2 برای بهینه‌سازی، -g برای اطلاعات اشکال‌زدایی و -std=c++17/c++20.',
            'کامپایلر آنلاین: Compiler Explorer، OnlineGDB، Replit و ... برای تمرین سریع؛ به اتصال اینترنت وابسته‌اند و ممکن است محدودیت اجرا داشته باشند.',
            'IDE در برابر کامپایلر: IDE ویرایشگر و ابزار ساخت را یکجا دارد اما کامپایل واقعی را همان کامپایلر انجام می‌دهد.'
        ],
        table: {
            headers: ['کامپایلر', 'سیستم / محیط', 'دستور نمونه'],
            rows: [
                ['g++ (GCC)', 'لینوکس، MinGW ویندوز', 'g++ -std=c++17 -Wall main.cpp -o main'],
                ['clang++', 'مک، لینوکس، ویندوز', 'clang++ -std=c++17 -Wall main.cpp -o main'],
                ['MSVC (cl)', 'ویندوز / Visual Studio', 'cl /EHsc /std:c++17 main.cpp'],
                ['کامپایلر آنلاین', 'مرورگر', 'اجرای کد بدون نصب محلی'],
                ['IDE', 'Visual Studio، CLion، VS Code', 'ساخت پروژه با کامپایلر پیکربندی‌شده']
            ]
        },
        code: {
            caption: 'برنامهٔ آزمایشی کامپایلر و بررسی نسخهٔ زبان',
            lang: 'cpp',
            source: `#include <iostream>
using namespace std;

int main()
{
    cout << "Hello from C++17!" << '\\n';
    cout << "Compiler test successful." << '\\n';

#if __cplusplus >= 201703L
    cout << "C++17 or newer is enabled." << '\\n';
#else
    cout << "Older standard is enabled." << '\\n';
#endif
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه (با -std=c++17 یا جدیدتر)',
            lang: 'text',
            source: `Hello from C++17!
Compiler test successful.
C++17 or newer is enabled.`
        },
        tip: 'اگر کامپایلر خطای طولانی نشان داد، از اولین خطای گزارش‌شده شروع کنید چون بسیاری از خطاهای بعدی نتیجهٔ همان خطا هستند. گزینه‌های -Wall -Wextra را همیشه فعال کنید؛ هشدارها اغلب خطاهای منطقی واقعی را قبل از اجرا نشان می‌دهند. برای انتخاب استاندارد، -std=c++17 گزینهٔ سازگار و رایج امروزی است.'
    },
    {
        id: 'cpp-exercises',
        num: '110',
        title: 'C++ Exercises',
        group: 'C++ Examples and Learning Resources',
        summary: 'تمرین‌های عملی مهم‌ترین بخش یادگیری C++ هستند. در این درس فهرستی از تمرین‌های مختلف از مفاهیم پایه تا STL ارائه می‌شود و یک تمرین کامل (FizzBuzz) را قدم‌به‌قدم حل می‌کنیم. توصیه می‌شود هر تمرین را ابتدا بدون نگاه به پاسخ بنویسید و سپس با تست‌های مرزی بررسی کنید.',
        points: [
            'تمرین‌های پایه: محاسبهٔ مساحت، تبدیل دما، زوج/فرد، بزرگ‌ترین سه عدد و محاسبهٔ حقوق.',
            'تمرین‌های حلقه: جدول ضرب، معکوس عدد، جمع ارقام، عدد اول و فیبوناچی.',
            'تمرین‌های آرایه و رشته: میانگین، حذف تکراری‌ها، پالاندورم، شمارش کلمات و آناگرام.',
            'تمرین‌های تابع و OOP: ماشین‌حساب با تابع، کلاس حساب بانکی و کلاس کتاب با وراثت.',
            'تمرین‌های STL: مرتب‌سازی با معیار سفارشی، شمارش کلمات با map و حذف تکراری‌ها با set.',
            'روش حل: ورودی و خروجی را مشخص کنید، با مثال دستی حل کنید، حالت‌های مرزی را بنویسید و سپس کد بزنید.',
            'ارزیابی: برنامه باید برای حالت عادی، مرزی و خطا پاسخ درست بدهد نه فقط یک مثال.'
        ],
        table: {
            headers: ['تمرین', 'موضوع', 'سطح', 'نکتهٔ کلیدی'],
            rows: [
                ['FizzBuzz ۱ تا ۱۵', 'شرط و حلقه', 'مبتدی', 'بررسی مضرب ۱۵ قبل از ۳ و ۵'],
                ['جمع ارقام عدد', 'حلقه و %', 'مبتدی', 'حفظ علامت و صفر'],
                ['بزرگ‌ترین سه عدد', 'شرط', 'مبتدی', 'مقایسهٔ زنجیره‌ای'],
                ['حذف تکراری‌ها', 'vector و set', 'متوسط', 'ترتیب یا مرتب‌سازی'],
                ['شمارش کلمات', 'string و map', 'متوسط', 'فاصله‌های اضافه'],
                ['کلاس حساب بانکی', 'OOP و اعتبارسنجی', 'متوسط', 'کپسوله‌سازی موجودی'],
                ['اولین کاراکتر غیرتکراری', 'map و string', 'متوسط', 'دو پیمایش'],
                ['مرتب‌سازی struct', 'الگوریتم و lambda', 'متوسط', 'comparator اکید'],
                ['ماتریس و ترانهاده', 'vector دوبعدی', 'متوسط', 'ابعاد جابه‌جا'],
                ['مدیریت وظایف', 'پروژهٔ کامل', 'پیشرفته', 'کلاس‌ها و فایل']
            ]
        },
        code: {
            caption: 'حل تمرین FizzBuzz برای اعداد ۱ تا ۱۵',
            lang: 'cpp',
            source: `#include <iostream>
using namespace std;

int main()
{
    for (int number = 1; number <= 15; number++)
    {
        if (number % 15 == 0)
        {
            cout << "FizzBuzz";
        }
        else if (number % 3 == 0)
        {
            cout << "Fizz";
        }
        else if (number % 5 == 0)
        {
            cout << "Buzz";
        }
        else
        {
            cout << number;
        }
        cout << '\\n';
    }
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `1
2
Fizz
4
Buzz
Fizz
7
8
Fizz
Buzz
11
Fizz
13
14
FizzBuzz`
        },
        tip: 'ترتیب شرط‌ها در FizzBuzz مهم است: اگر ابتدا % 3 را بررسی کنید، عدد ۱۵ به‌جای FizzBuzz فقط Fizz چاپ می‌شود. این تمرین کوچک نشان می‌دهد چرا ترتیب شرایط و حالت‌های مرزی مهم‌اند. برای هر تمرین دیگر هم قبل از کدنویسی همین ترتیب منطقی را روی کاغذ بنویسید.'
    },
    {
        id: 'cpp-quiz',
        num: '111',
        title: 'C++ Quiz',
        group: 'C++ Examples and Learning Resources',
        summary: 'آزمون کوتاه برای سنجش دانش پایهٔ C++ مفید است. این درس شامل پرسش‌های چندگزینه‌ای دربارهٔ انواع داده، عملگرها، ظرف‌ها، OOP و مدیریت حافظه است. سعی کنید ابتدا بدون دیدن پاسخ‌ها جواب دهید و برای هر پاسخ غلط به درس مربوطه برگردید.',
        points: [
            'انواع داده: int معمولاً ۴ بایت، bool فقط true/false و char یک کاراکتر است.',
            'عملگرها: تقسیم دو int گرد را قطع می‌کند؛ 7 / 2 برابر ۳ و 17 % 5 برابر ۲ است.',
            'منطقی: && هر دو طرف باید true باشند و || کافی است یک طرف true باشد.',
            'ظرف‌ها: set یکتا و مرتب، map کلید-مقدار مرتب و unordered_map نامرتب با جستجوی سریع‌تر.',
            'OOP: دسترسی پیش‌فرض class خصوصی است؛ متد virtual برای چندریختی و override برای بازنویسی استفاده می‌شود.',
            'حافظه: unique_ptr مالکیت انحصاری و shared_ptr مالکیت مشترک دارد؛ هر new باید delete متناظر داشته باشد.',
            'ورودی/خروجی: getline یک خط کامل و cin >> یک کلمه می‌خواند؛ for خطاهای نوع از cin.clear و ignore کمک می‌گیرد.'
        ],
        table: {
            headers: ['شماره', 'سؤال', 'گزینه‌ها', 'پاسخ'],
            rows: [
                ['۱', 'نوع مناسب برای true/false؟', 'int / bool / char / string', 'bool'],
                ['۲', 'خروجی 7 / 2 در C++؟', '3.5 / 3 / 4 / خطا', '3'],
                ['۳', 'باقی‌ماندهٔ 17 % 5؟', '2 / 3 / 5 / 0', '2'],
                ['۴', 'کدام ظرف عناصر یکتا و مرتب را نگه می‌دارد؟', 'vector / list / set / queue', 'set'],
                ['۵', 'کدام اشاره‌گر مالکیت انحصاری دارد؟', 'shared_ptr / unique_ptr / weak_ptr / int*', 'unique_ptr'],
                ['۶', 'دسترسی پیش‌فرض اعضای class؟', 'public / private / protected / friend', 'private'],
                ['۷', 'هدر std::sort کدام است؟', '<vector> / <algorithm> / <numeric> / <map>', '<algorithm>'],
                ['۸', 'خروجی 5 > 3 && 2 > 4؟', 'true / false / 1 / خطا', 'false'],
                ['۹', 'برای خواندن یک خط کامل؟', 'cin >> s / getline / scanf / read', 'getline'],
                ['۱۰', 'مخرب کلاس پایهٔ چندریختی باید چگونه باشد؟', 'private / virtual / static / const', 'virtual']
            ]
        },
        code: {
            caption: 'بررسی خروجی دو عبارت پرتکرار در آزمون',
            lang: 'cpp',
            source: `#include <iostream>
using namespace std;

int main()
{
    int a = 10;
    int b = 3;

    cout << "Division: " << a / b << '\\n';
    cout << "Remainder: " << a % b << '\\n';
    cout << boolalpha << "Condition: " << (5 > 3 && 2 > 4) << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Division: 3
Remainder: 1
Condition: false`
        },
        tip: 'پس از هر آزمون، پاسخ‌های غلط مهم‌تر از پاسخ‌های درست‌اند؛ برای هر غلط به درس مربوطه برگردید و یک برنامهٔ کوچک برای آزمایش آن مفهوم بنویسید. حفظ‌کردن پاسخ‌ها بدون فهم دلیل، در مصاحبه و پروژهٔ واقعی کمکی نمی‌کند.'
    },
    {
        id: 'cpp-code-challenges',
        num: '112',
        title: 'C++ Code Challenges',
        group: 'C++ Examples and Learning Resources',
        summary: 'چالش‌های کدنویسی مهارت حل مسئله را تقویت می‌کنند. در این درس چند چالش رایج در سطح مقدماتی تا متوسط معرفی می‌شود و یکی از آن‌ها یعنی «یافتن اولین کاراکتر غیرتکراری در یک رشته» را کامل حل می‌کنیم. روش حل شامل شمارش فراوانی با map و سپس پیمایش دوبارهٔ رشته برای یافتن اولین کاراکتر با شمارش یک است.',
        points: [
            'الگوی کلی: فهم مسئله، طرح الگوریتم، پیاده‌سازی، تست با حالت‌های عادی و مرزی.',
            'چالش اول: اولین کاراکتر غیرتکراری در رشته — با map<char,int> در O(n log k).',
            'چالش دوم: بررسی پالاندورم — دو اشاره‌گر O(n).',
            'چالش سوم: آناگرام — شمارش حروف O(n).',
            'چالش چهارم: جمع دو عدد در آرایهٔ مرتب — دو اشاره‌گر O(n).',
            'چالش پنجم: حذف تکراری‌ها — unordered_set یا sort + unique.',
            'حالت‌های مرزی: رشتهٔ خالی، همهٔ کاراکترها تکراری، نویسه‌های بزرگ/کوچک و فاصله‌ها.'
        ],
        table: {
            headers: ['چالش', 'سطح', 'ایدهٔ حل', 'پیچیدگی'],
            rows: [
                ['اولین کاراکتر غیرتکراری', 'مقدماتی', 'شمارش با map و پیمایش دوباره', 'O(n log k)'],
                ['پالاندورم با نادیده‌گرفتن علائم', 'مقدماتی', 'نرمال‌سازی و دو اشاره‌گر', 'O(n)'],
                ['آناگرام دو رشته', 'مقدماتی', 'شمارش ۲۶ حرفی', 'O(n)'],
                ['جمع دو عدد در آرایهٔ مرتب', 'متوسط', 'دو اشاره‌گر از دو سر', 'O(n)'],
                ['حذف تکراری‌ها با حفظ ترتیب', 'متوسط', 'unordered_set و vector', 'میانگین O(n)'],
                ['بررسی پرانتزهای معتبر', 'متوسط', 'stack', 'O(n)'],
                ['ادغام بازه‌های هم‌پوشان', 'متوسط', 'مرتب‌سازی و پیمایش', 'O(n log n)']
            ]
        },
        code: {
            caption: 'حل چالش اولین کاراکتر غیرتکراری در رشته',
            lang: 'cpp',
            source: `#include <iostream>
#include <string>
#include <map>
#include <vector>
using namespace std;

char firstNonRepeating(const string& text)
{
    map<char, int> frequency;
    for (char ch : text)
    {
        frequency[ch]++;
    }

    for (char ch : text)
    {
        if (frequency[ch] == 1)
        {
            return ch;
        }
    }
    return '\\0';
}

int main()
{
    vector<string> tests = { "swiss", "aabbcc", "C++" };

    for (const string& text : tests)
    {
        char result = firstNonRepeating(text);
        cout << text << " -> ";
        if (result != '\\0')
        {
            cout << result;
        }
        else
        {
            cout << "none";
        }
        cout << '\\n';
    }
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `swiss -> w
aabbcc -> none
C++ -> C`
        },
        tip: 'در مصاحبه‌ها ابتدا یک راه‌حل ساده و درست ارائه دهید، سپس پیچیدگی آن را بگویید و در صورت نیاز نسخهٔ بهینه‌تر پیشنهاد کنید. برای این چالش اگر فقط حروف کوچک انگلیسی باشند، می‌توانید به‌جای map از آرایهٔ ۲۶تایی استفاده کنید و پیچیدگی را به O(n) برسانید.'
    },
    {
        id: 'cpp-practice-problems',
        num: '113',
        title: 'C++ Practice Problems',
        group: 'C++ Examples and Learning Resources',
        summary: 'تمرین مستمر با مسائل متنوع باعث تسلط بر C++ می‌شود. این درس فهرستی از مسائل تمرینی مفید به همراه موضوع و سطح دشواری ارائه می‌دهد و یک مسئلهٔ ماتریسی (ترانهاده) را با vector دوبعدی حل می‌کند. توصیه می‌شود هر مسئله را با محدودیت‌های زمانی و بدون کپی کردن پاسخ حل کنید.',
        points: [
            'مسائل پایه: FizzBuzz، زوج/فرد، جدول ضرب، محاسبهٔ BMI و تبدیل واحدها.',
            'مسائل عددی: عدد اول، GCD/LCM، فیبوناچی، فاکتوریل و جمع ارقام.',
            'مسائل رشته‌ای: پالاندورم، آناگرام، شمارش کلمات، حذف فاصله و معکوس رشته.',
            'مسائل آرایه‌ای: میانگین، بیشینه/کمینه، دومین بزرگ‌ترین و حذف تکراری‌ها.',
            'مسائل ماتریسی: جمع، ضرب، ترانهاده و پیمایش مارپیچی.',
            'مسائل ساختار داده: پرانتزهای معتبر با stack، صف چرخشی و شمارش با map.',
            'روش تمرین: زمان‌سنجی کنید، ابتدا خودتان کد بزنید و بعد پاسخ‌ها را مقایسه و تحلیل کنید.'
        ],
        table: {
            headers: ['مسئله', 'موضوع', 'سطح', 'ساختار دادهٔ پیشنهادی'],
            rows: [
                ['ترانهادهٔ ماتریس', 'آرایهٔ دوبعدی', 'مقدماتی', 'vector<vector<int>>'],
                ['جمع دو ماتریس', 'آرایهٔ دوبعدی', 'مقدماتی', 'vector<vector<int>>'],
                ['عدد اول', 'حلقه و ریاضی', 'مقدماتی', 'تابع ساده'],
                ['فیبوناچی', 'حلقه / بازگشت', 'مقدماتی', 'دو متغیر یا vector'],
                ['پرانتزهای معتبر', 'رشته و پشته', 'متوسط', 'stack<char>'],
                ['شمارش کلمات', 'رشته', 'متوسط', 'istringstream / map'],
                ['حذف تکراری‌ها', 'آرایه', 'متوسط', 'unordered_set'],
                ['بیشترین فراوانی', 'آرایه / map', 'متوسط', 'unordered_map'],
                ['صف چرخشی', 'صف', 'متوسط', 'queue<int>'],
                ['مرتب‌سازی سفارشی', 'الگوریتم', 'متوسط', 'sort + lambda']
            ]
        },
        code: {
            caption: 'ترانهادهٔ ماتریس ۲×۳ با vector دوبعدی',
            lang: 'cpp',
            source: `#include <iostream>
#include <vector>
using namespace std;

int main()
{
    vector<vector<int>> matrix = {
        { 1, 2, 3 },
        { 4, 5, 6 }
    };

    int rows = static_cast<int>(matrix.size());
    int cols = static_cast<int>(matrix[0].size());

    vector<vector<int>> transposed(cols, vector<int>(rows));

    for (int r = 0; r < rows; r++)
    {
        for (int c = 0; c < cols; c++)
        {
            transposed[c][r] = matrix[r][c];
        }
    }

    cout << "Transposed matrix:" << '\\n';
    for (const auto& row : transposed)
    {
        for (size_t c = 0; c < row.size(); c++)
        {
            if (c > 0) cout << ' ';
            cout << row[c];
        }
        cout << '\\n';
    }
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Transposed matrix:
1 4
2 5
3 6`
        },
        tip: 'برای ماتریس‌ها همیشه ابعاد را از قبل بررسی کنید؛ فرض matrix[0] فقط وقتی امن است که ماتریس خالی نباشد. در مسائل آرایه‌ای، قبل از نوشتن کد چند تست دستی شامل آرایهٔ خالی، تک‌عضوی، همهٔ مقادیر برابر و اعداد منفی بنویسید تا الگوریتم را دقیق‌تر طراحی کنید.'
    },
    {
        id: 'cpp-syllabus',
        num: '114',
        title: 'C++ Syllabus',
        group: 'C++ Examples and Learning Resources',
        summary: 'برنامهٔ درسی این دوره شامل ۱۲۶ درس در ۱۷ گروه است که از مفاهیم پایه شروع می‌شود و به STL، حل مسئله، مثال‌های کاربردی و مرجع می‌رسد. این درس نقشهٔ کامل دوره را نشان می‌دهد تا بدانید هر مفهوم کجا قرار دارد و چگونه می‌توانید مسیر مطالعه را برنامه‌ریزی کنید. ترتیب پیشنهادی همان ترتیب درس‌هاست اما می‌توانید بخش‌ها را بر اساس نیاز مرور کنید.',
        points: [
            'مبانی (درس ۱–۲۴): شروع، متغیرها و انواع داده، شرط‌ها و حلقه‌ها، آرایه‌ها، ساختارها و اشاره‌گرها.',
            'توابع و شیءگرایی (درس ۲۵–۴۳): تعریف تابع، بازگشت، lambda، کلاس‌ها، سازنده/مخرب، وراثت و چندریختی.',
            'فایل، خطا و حل مسئله (درس ۴۴–۵۳): کار با فایل و تاریخ، خطاها، استثناها، اعتبارسنجی، تست و پروژه.',
            'ساختار داده و STL (درس ۵۴–۶۵): vector، list، stack، queue، deque، set، map و الگوریتم‌ها.',
            'نام‌فضا و گواهی (درس ۶۶–۶۷): مدیریت نام‌ها و راهنمای مسیر مدرک.',
            'مثال‌های کاربردی (درس ۶۸–۱۰۶): ۳۹ برنامهٔ How To برای تمرین الگوهای رایج.',
            'منابع و مرجع (درس ۱۰۷–۱۲۶): مثال‌های واقعی، تمرین، آزمون، برنامهٔ مطالعه، مصاحبه و مرجع هدرها.'
        ],
        table: {
            headers: ['گروه', 'درس‌ها', 'تعداد', 'موضوع اصلی'],
            rows: [
                ['C++ Getting Started', '۱–۵', '۵', 'شروع، نحو، خروجی، کامنت'],
                ['C++ Variables and Data Types', '۶–۱۳', '۸', 'متغیر، ورودی، نوع، عملگر، رشته، ریاضی، بولی'],
                ['C++ Conditions and Loops', '۱۴–۱۸', '۵', 'if، switch، while، for، break/continue'],
                ['C++ Arrays and Data Types', '۱۹–۲۱', '۳', 'آرایه، struct، enum'],
                ['C++ References and Pointers', '۲۲–۲۴', '۳', 'ارجاع، اشاره‌گر، حافظه'],
                ['C++ Functions', '۲۵–۳۰', '۶', 'تابع، پارامتر، Overload، دامنه، بازگشت، lambda'],
                ['C++ Classes and Objects', '۳۱–۴۳', '۱۳', 'OOP، کلاس، سازنده، وراثت، چندریختی، قالب'],
                ['C++ Files and Date', '۴۴–۴۵', '۲', 'فایل و تاریخ/زمان'],
                ['C++ Errors and Debugging', '۴۶–۴۹', '۴', 'خطا، اشکال‌زدایی، استثنا، اعتبارسنجی'],
                ['C++ Problem Solving', '۵۰–۵۲', '۳', 'حل مسئله، منطق، تست'],
                ['C++ Projects', '۵۳', '۱', 'پروژهٔ مدیر وظایف'],
                ['C++ Data Structures and STL', '۵۴–۶۵', '۱۲', 'ظرف‌ها، تکرارکننده‌ها، الگوریتم‌ها'],
                ['C++ Namespaces', '۶۶', '۱', 'نام‌فضا'],
                ['C++ Certificate', '۶۷', '۱', 'گواهی و ارزیابی'],
                ['C++ How To', '۶۸–۱۰۶', '۳۹', 'برنامه‌های کوتاه کاربردی'],
                ['C++ Examples and Learning Resources', '۱۰۷–۱۱۶', '۱۰', 'مثال، کامپایلر، تمرین، آزمون، مصاحبه'],
                ['C++ Reference', '۱۱۷–۱۲۶', '۱۰', 'مرجع کلمات کلیدی و هدرها']
            ]
        },
        code: {
            caption: 'پیگیری پیشرفت چند گروه از برنامهٔ درسی با struct و vector',
            lang: 'cpp',
            source: `#include <iostream>
#include <vector>
#include <string>
using namespace std;

struct Module
{
    string name;
    int lessons;
};

int main()
{
    vector<Module> modules = {
        { "Getting Started", 5 },
        { "Variables and Data Types", 8 },
        { "Conditions and Loops", 5 },
        { "Arrays and Data Types", 3 },
        { "References and Pointers", 3 }
    };

    int total = 0;
    for (const Module& module : modules)
    {
        cout << module.name << ": " << module.lessons << " lessons" << '\\n';
        total += module.lessons;
    }

    cout << "Selected total: " << total << " lessons" << '\\n';
    cout << "Full course: 126 lessons" << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Getting Started: 5 lessons
Variables and Data Types: 8 lessons
Conditions and Loops: 5 lessons
Arrays and Data Types: 3 lessons
References and Pointers: 3 lessons
Selected total: 24 lessons
Full course: 126 lessons`
        },
        tip: 'برنامهٔ درسی راهنماست نه زندان؛ اگر موضوعی برایتان آشناست می‌توانید سریع‌تر رد شوید اما حتماً تمرین‌های عملی و پروژه را انجام دهید. توصیه می‌شود پس از هر چهار یا پنج گروه، یک پروژهٔ کوچک بسازید تا مفاهیم در حافظهٔ بلندمدت تثبیت شوند.'
    },
    {
        id: 'cpp-study-plan',
        num: '115',
        title: 'C++ Study Plan',
        group: 'C++ Examples and Learning Resources',
        summary: 'یک برنامهٔ مطالعهٔ مؤثر ترکیبی از یادگیری مفاهیم، کدنویسی روزانه، مرور و ساخت پروژه است. یک برنامهٔ هشت‌هفته‌ای نمونه در این درس ارائه می‌شود که می‌توانید سرعت آن را با زمان خود تنظیم کنید. مهم‌تر از سرعت، استمرار و نوشتن کد واقعی هر روز است.',
        points: [
            'هفتهٔ ۱: شروع، متغیرها، انواع داده، عملگرها و رشته‌ها (درس ۱–۱۳).',
            'هفتهٔ ۲: شرط‌ها، حلقه‌ها، آرایه‌ها، struct و enum (درس ۱۴–۲۱).',
            'هفتهٔ ۳: ارجاع‌ها، اشاره‌گرها، مدیریت حافظه و توابع (درس ۲۲–۳۰).',
            'هفتهٔ ۴: کلاس‌ها، سازنده، کپسوله‌سازی، وراثت و چندریختی (درس ۳۱–۴۳).',
            'هفتهٔ ۵: فایل، تاریخ، خطاها، استثناها، اعتبارسنجی و حل مسئله (درس ۴۴–۵۲).',
            'هفتهٔ ۶: پروژه و ظرف‌های STL (درس ۵۳–۶۵).',
            'هفتهٔ ۷: نام‌فضا، How To و تمرین‌های کاربردی (درس ۶۶–۱۰۶).',
            'هفتهٔ ۸: مرور، مثال‌های واقعی، تمرین، آزمون، مصاحبه و مرجع (درس 107–126) به همراه ساخت یک پروژهٔ نهایی.'
        ],
        table: {
            headers: ['هفته', 'تمرکز', 'درس‌ها', 'هدف قابل سنجش'],
            rows: [
                ['۱', 'مبانی زبان', '۱–۱۳', 'نوشتن برنامهٔ محاسباتی با ورودی/خروجی'],
                ['۲', 'کنترل جریان و داده', '۱۴–۲۱', 'حل ۵ مسئله با حلقه و آرایه'],
                ['۳', 'توابع و حافظه', '۲۲–۳۰', 'پیاده‌سازی توابع بازگشتی و اشاره‌گری'],
                ['۴', 'شیءگرایی', '۳۱–۴۳', 'ساخت کلاس و سلسله‌مراتب وراثت'],
                ['۵', 'خطا و حل مسئله', '۴۴–۵۲', 'نوشتن تست و مدیریت استثنا'],
                ['۶', 'پروژه و STL', '۵۳–۶۵', 'پیاده‌سازی مدیر وظایف با vector/map'],
                ['۷', 'تمرین کاربردی', '۶۶–۱۰۶', 'حل حداقل ۱۵ برنامهٔ How To'],
                ['۸', 'جمع‌بندی', '۱۰۷–۱۲۶', 'آزمون، مرور مرجع و پروژهٔ نهایی']
            ]
        },
        code: {
            caption: 'ثبت و تحلیل زمان مطالعهٔ هفتگی',
            lang: 'cpp',
            source: `#include <iostream>
#include <vector>
#include <numeric>
#include <iomanip>
using namespace std;

int main()
{
    vector<int> minutes = { 60, 45, 90, 60, 75, 30, 60 };

    int total = accumulate(minutes.begin(), minutes.end(), 0);
    double average = static_cast<double>(total) / minutes.size();

    int productiveDays = 0;
    for (int day : minutes)
    {
        if (day >= 45) productiveDays++;
    }

    cout << fixed << setprecision(1);
    cout << "Total minutes: " << total << '\\n';
    cout << "Average per day: " << average << '\\n';
    cout << "Days with at least 45 minutes: " << productiveDays << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Total minutes: 420
Average per day: 60.0
Days with at least 45 minutes: 6`
        },
        tip: 'مقدار ۴۵ دقیقه مطالعهٔ متمرکز در روز معمولاً از چند ساعت تماشای منفعل ویدیو مؤثرتر است؛ هر جلسه را با نوشتن کد و حل یک تمرین کوچک تمام کنید. اگر روزی وقت کم داشتید، حداقل یک برنامهٔ کوتاه بنویسید تا زنجیرهٔ عادت قطع نشود و برنامه را با شرایط خود تنظیم نمایید.'
    },
    {
        id: 'cpp-interview-qa',
        num: '116',
        title: 'C++ Interview Q&A',
        group: 'C++ Examples and Learning Resources',
        summary: 'مصاحبه‌های C++ هم دانش زبانی و هم توانایی حل مسئله و درک مدیریت حافظه را می‌سنجند. این درس پرسش‌های پرتکرار دربارهٔ تفاوت اشاره‌گر و ارجاع، حافظهٔ پشته و هرم، چندریختی، RAII، اشاره‌گرهای هوشمند و ظرف‌های STL را با پاسخ کوتاه مرور می‌کند و یک مسئلهٔ کلاسیک مصاحبه‌ای (یافتن عدد گم‌شده) را حل می‌نماید.',
        points: [
            'اشاره‌گر در برابر ارجاع: اشاره‌گر می‌تواند null باشد و هدفش را عوض کند؛ ارجاع باید مقداردهی شود و قابل اتصال مجدد نیست.',
            'پشته در برابر هرم: متغیرهای محلی روی پشته عمر خودکار دارند؛ حافظهٔ new روی هرم است و باید آزاد شود.',
            'virtual و override: virtual فراخوانی را بر اساس نوع واقعی شیء در زمان اجرا هدایت می‌کند؛ override امضای درست را بررسی می‌کند.',
            'RAII: گرفتن منبع در سازنده و آزادسازی در مخرب؛ پایهٔ مدیریت امن فایل، قفل و حافظه.',
            'اشاره‌گر هوشمند: unique_ptr مالکیت انحصاری، shared_ptr مالکیت مشترک با شمارشگر و weak_ptr برای شکستن چرخه.',
            'ظرف‌ها: vector برای دسترسی تصادفی و پیوستگی، list برای درج/حذف مکرر، map مرتب و unordered_map سریع‌تر.',
            'رفتار تعریف‌نشده: دسترسی خارج از آرایه، استفاده از متغیر مقداردهی‌نشده، dereference nullptr و سرریز علامت‌دار.',
            'مقایسهٔ اعشاری: به‌جای == از fabs(a - b) < epsilon استفاده کنید.'
        ],
        table: {
            headers: ['پرسش', 'پاسخ کوتاه'],
            rows: [
                ['تفاوت pointer و reference؟', 'اشاره‌گر nullپذیر و قابل reassign؛ ارجاع اجباری مقداردهی و غیرقابل تغییر اتصال'],
                ['stack و heap چه تفاوتی دارند؟', 'stack خودکار و سریع با عمر دامنه؛ heap دستی/هوشمند با عمر کنترل‌شده'],
                ['virtual function چیست؟', 'اجازهٔ بازنویسی و فراخوانی پویا بر اساس نوع واقعی شیء'],
                ['تفاوت overload و override؟', 'overload همان دامنه با امضای متفاوت؛ override بازنویسی متد virtual پایه'],
                ['RAII چیست؟', 'منبع در سازنده گرفته و در مخرب آزاد می‌شود'],
                ['unique_ptr با shared_ptr چه فرقی دارد؟', 'اولی مالکیت انحصاری، دومی مالکیت مشترک با شمارش مراجع'],
                ['vector بهتر است یا list؟', 'vector در بیشتر موارد به‌دلیل حافظهٔ پیوسته و کش‌پذیری سریع‌تر است'],
                ['map یا unordered_map؟', 'map مرتب و O(log n)؛ unordered_map نامرتب و میانگین O(1)'],
                ['مخرب virtual چرا لازم است؟', 'تا حذف از طریق اشاره‌گر پایه مخرب کلاس مشتق را هم صدا بزند'],
                ['مثال رفتار تعریف‌نشده؟', 'دسترسی خارج از آرایه یا dereference اشاره‌گر null']
            ]
        },
        code: {
            caption: 'حل مسئلهٔ مصاحبه‌ای: یافتن عدد گم‌شده از ۱ تا n',
            lang: 'cpp',
            source: `#include <iostream>
#include <vector>
#include <numeric>
using namespace std;

int findMissing(const vector<int>& numbers, int n)
{
    long long expected = 1LL * n * (n + 1) / 2;
    long long actual = accumulate(numbers.begin(), numbers.end(), 0LL);
    return static_cast<int>(expected - actual);
}

int main()
{
    vector<int> numbers = { 1, 2, 4, 5 };
    int n = 5;

    cout << "Missing number: " << findMissing(numbers, n) << '\\n';

    vector<int> second = { 2, 3, 1, 5 };
    cout << "Missing from 1..5: " << findMissing(second, 5) << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Missing number: 3
Missing from 1..5: 4`
        },
        tip: 'در مصاحبه‌ها قبل از نوشتن کد سؤال‌های روشن‌کننده بپرسید: محدودهٔ ورودی، امکان تکرار، حافظهٔ مجاز و رفتار در حالت خالی. سپس راه‌حل را با صدای بلند توضیح دهید، پیچیدگی زمانی و حافظه را بگویید و در پایان با یک مثال کوچک کد را ردیابی کنید؛ این روش اعتماد مصاحبه‌گر را جلب می‌کند.'
    }
);
