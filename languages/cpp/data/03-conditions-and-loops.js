COURSE_LESSONS.push(
    {
        id: 'cpp-if-else',
        num: '14',
        title: 'C++ If...Else',
        group: 'C++ Conditions and Loops',
        summary: 'دستور if برای اجرای شرطی کد استفاده می‌شود: اگر شرط درست باشد بلوک مربوط اجرا می‌شود. با else شرط جایگزین و با else if می‌توان چند حالت را بررسی کرد. C++ عملگر سه‌گانه (شرط ? مقدار۱ : مقدار۲) را نیز برای شرط‌های کوتاه دارد.',
        points: [
            'if: اگر عبارت داخل پرانتز true باشد بلوک بعدی اجرا می‌شود؛ در غیر این صورت رد می‌شود.',
            'else: وقتی هیچ‌کدام از شرط‌های قبلی درست نبود اجرا می‌شود و همیشه بعد از if یا else if می‌آید.',
            'else if: برای بررسی زنجیره‌ای چند شرط؛ فقط اولین شرط درست اجرا می‌شود.',
            'شرط کوتاه: نتیجه = شرط ? مقدار_درست : مقدار_غلط؛ جایگزین کوتاه if/else تک‌خطی است.',
            'if تودرتو: می‌توان داخل بلوک if شرط دیگری نوشت؛ از پرانتز و آکولاد برای خوانایی استفاده کنید.',
            'عملگرهای منطقی: با && و || چند شرط را ترکیب کنید؛ ترتیب ارزیابی به‌دلیل short-circuit مهم است.',
            'نمونهٔ واقعی و چالش: تعیین نمرهٔ حرفی، تخفیف مشتری و وضعیت بزرگسالی.'
        ],
        table: {
            headers: ['ساختار', 'نحو', 'کاربرد'],
            rows: [
                ['if', 'if (شرط) { ... }', 'اجرای شرطی'],
                ['else', 'else { ... }', 'حالت جایگزین'],
                ['else if', 'else if (شرط) { ... }', 'چند حالت'],
                ['سه‌گانه', 'شرط ? a : b', 'انتخاب مقدار'],
                ['منطقی', '&& || !', 'ترکیب شرط‌ها']
            ]
        },
        code: {
            caption: 'شرط‌های زنجیره‌ای، تودرتو و عملگر سه‌گانه',
            lang: 'cpp',
            source: `#include <iostream>
#include <string>
using namespace std;

int main()
{
    int score = 82;
    char grade;

    if (score >= 90)
        grade = 'A';
    else if (score >= 80)
        grade = 'B';
    else if (score >= 70)
        grade = 'C';
    else if (score >= 60)
        grade = 'D';
    else
        grade = 'F';

    int age = 22;
    bool isAdult = age >= 18;
    string status = isAdult ? "Adult" : "Minor";

    int discount = 0;
    if (isAdult)
    {
        if (score >= 80)
            discount = 20;
        else
            discount = 10;
    }

    bool passed = score >= 60;

    cout << "Grade: " << grade << '\\n';
    cout << boolalpha << "Passed: " << passed << '\\n';
    cout << "Status: " << status << '\\n';
    cout << "Discount: " << discount << "%\\n";
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Grade: B
Passed: true
Status: Adult
Discount: 20%`
        },
        tip: 'در زنجیرهٔ else if شرط‌ها را از خاص به عام یا به ترتیب منطقی بنویسید. برای مقایسهٔ برابری همیشه == به کار ببرید و مراقب = در شرط‌ها باشید؛ همچنین همیشه از آکولاد استفاده کنید تا خطاهای مربوط به بلوک‌بندی رخ ندهد.'
    },
    {
        id: 'cpp-switch',
        num: '15',
        title: 'C++ Switch',
        group: 'C++ Conditions and Loops',
        summary: 'دستور switch مقدار یک عبارت را با چند مقدار ثابت case مقایسه می‌کند و اولین تطابق را اجرا می‌نماید. switch برای انتخاب‌های چندحالته روی اعداد صحیح، کاراکترها و enumها خواناتر از زنجیرهٔ طولانی if/else است. فراموش‌کردن break باعث اجرای caseهای بعدی (fallthrough) می‌شود.',
        points: [
            'ساختار: switch (عبارت) { case مقدار: دستورها; break; default: دستورها; }',
            'break: از switch خارج می‌شود؛ بدون آن اجرای caseهای بعدی ادامه می‌یابد.',
            'default: اگر هیچ caseی تطابق نداشت اجرا می‌شود و اختیاری است.',
            'چند case هم‌ارز: می‌توان چند برچسب case را پشت سر هم نوشت تا یک بلوک مشترک اجرا شود.',
            'نوع عبارت: switch فقط روی انواع صحیح (int، char، enum) کار می‌کند نه double یا string.',
            'چالش کد: با switch نمرهٔ حرفی A تا F را به وضعیت قبول/مردود تبدیل کنید.'
        ],
        table: {
            headers: ['مفهوم', 'نکته'],
            rows: [
                ['عبارت switch', 'int، char یا enum'],
                ['case', 'مقدار ثابت و یکتا'],
                ['break', 'جلوگیری از fallthrough'],
                ['default', 'حالت پیش‌فرض'],
                ['fallthrough', 'اجرای case بعدی بدون break']
            ]
        },
        code: {
            caption: 'انتخاب روز هفته و وضعیت نمره با switch',
            lang: 'cpp',
            source: `#include <iostream>
using namespace std;

int main()
{
    int day = 3;
    cout << "Day: ";
    switch (day)
    {
        case 1: cout << "Monday"; break;
        case 2: cout << "Tuesday"; break;
        case 3: cout << "Wednesday"; break;
        case 4: cout << "Thursday"; break;
        case 5: cout << "Friday"; break;
        default: cout << "Weekend";
    }
    cout << '\\n';

    char grade = 'B';
    cout << "Result: ";
    switch (grade)
    {
        case 'A':
        case 'B':
        case 'C':
            cout << "Pass";
            break;
        case 'D':
        case 'F':
            cout << "Needs improvement";
            break;
        default:
            cout << "Invalid grade";
    }
    cout << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Day: Wednesday
Result: Pass`
        },
        tip: 'اگر عمداً می‌خواهید fallthrough رخ دهد، آن را در کامنت مشخص کنید یا از ویژگی [[fallthrough]] استفاده کنید. در بیشتر برنامه‌ها بهتر است هر case با break تمام شود تا رفتار غیرمنتظره پیش نیاید.'
    },
    {
        id: 'cpp-while-loop',
        num: '16',
        title: 'C++ While Loop',
        group: 'C++ Conditions and Loops',
        summary: 'حلقهٔ while تا زمانی که شرط آن درست است تکرار می‌شود و اگر شرط در ابتدا غلط باشد حتی یک بار اجرا نمی‌شود. حلقهٔ do/while شرط را در انتها بررسی می‌کند و حداقل یک بار اجرا می‌شود. این حلقه‌ها وقتی تعداد تکرار از قبل مشخص نیست کاربرد بیشتری دارند.',
        points: [
            'while: شرط را قبل از هر تکرار بررسی می‌کند؛ اگر در ابتدا false باشد بدنه اجرا نمی‌شود.',
            'do/while: بدنه حداقل یک بار اجرا و سپس شرط بررسی می‌شود؛ در انتها نقطه‌ویرگول لازم است.',
            'به‌روزرسانی متغیر: داخل حلقه متغیر شرط را تغییر دهید تا حلقه بی‌نهایت نشود.',
            'کاربرد: خواندن ورودی تا رسیدن مقدار مشخص، شمارش معکوس و اعتبارسنجی مکرر.',
            'ورودی: می‌توان حلقه را تا دریافت ورودی معتبر با while و cin ادامه داد.',
            'نمونهٔ واقعی و چالش: جمع اعداد ۱ تا ۵ با do/while و شمارش معکوس با while.'
        ],
        table: {
            headers: ['حلقه', 'بررسی شرط', 'حداقل اجرا'],
            rows: [
                ['while', 'قبل از بدنه', '۰ بار'],
                ['do/while', 'بعد از بدنه', '۱ بار'],
                ['خطر', 'شرط همیشه true', 'حلقهٔ بی‌نهایت'],
                ['پایان', 'break', 'خروج فوری']
            ]
        },
        code: {
            caption: 'حلقهٔ while برای شمارش معکوس و do/while برای جمع',
            lang: 'cpp',
            source: `#include <iostream>
using namespace std;

int main()
{
    int count = 5;
    cout << "Countdown: ";
    while (count >= 1)
    {
        cout << count << ' ';
        count--;
    }
    cout << '\\n';

    int i = 1;
    int sum = 0;
    do
    {
        sum += i;
        i++;
    } while (i <= 5);

    cout << "Sum: " << sum << '\\n';
    cout << boolalpha << "Done: " << (i > 5) << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Countdown: 5 4 3 2 1
Sum: 15
Done: true`
        },
        tip: 'قبل از نوشتن حلقهٔ while مطمئن شوید شرط در نهایت false می‌شود؛ متغیر شرط را در مسیر همهٔ شاخه‌ها به‌روزرسانی کنید. در do/while فراموش‌نکردن ; بعد از while (شرط) یکی از خطاهای رایج است.'
    },
    {
        id: 'cpp-for-loop',
        num: '17',
        title: 'C++ For Loop',
        group: 'C++ Conditions and Loops',
        summary: 'حلقهٔ for برای زمانی مناسب است که تعداد تکرار مشخص است و سه بخش مقداردهی، شرط و به‌روزرسانی را در یک خط دارد. حلقه‌های تودرتو برای پیمایش جدول‌ها و ماتریس‌ها استفاده می‌شوند. C++11 حلقهٔ range-based for را برای پیمایش مستقیم عناصر آرایه و مجموعه‌ها اضافه کرد.',
        points: [
            'for کلاسیک: for (int i = 0; i < n; i++) بدنه را n بار اجرا می‌کند.',
            'اجزای for: مقداردهی اولیه یک بار، شرط قبل از هر تکرار و به‌روزرسانی بعد از هر تکرار اجرا می‌شوند.',
            'حلقهٔ تودرتو: for داخل for برای جدول ضرب، ماتریس و ترکیب‌ها؛ تعداد کل تکرارها حاصل‌ضرب است.',
            'range-based for: for (int value : numbers) برای پیمایش عناصر آرایه، vector و string بدون اندیس.',
            'مرجع در foreach: برای تغییر عناصر از for (int &x : numbers) استفاده کنید تا کپی ساخته نشود.',
            'نمونهٔ واقعی و چالش: چاپ جدول ضرب کوچک، جمع عناصر آرایه و شمارش اعداد زوج.'
        ],
        table: {
            headers: ['نوع حلقه', 'نمونه', 'کاربرد'],
            rows: [
                ['for', 'for (int i = 0; i < 5; i++)', 'تعداد مشخص'],
                ['تودرتو', 'for در for', 'جدول و ماتریس'],
                ['range-for', 'for (int x : a)', 'پیمایش عناصر'],
                ['با مرجع', 'for (int &x : a)', 'تغییر عناصر']
            ]
        },
        code: {
            caption: 'حلقهٔ for، تودرتو و range-based for',
            lang: 'cpp',
            source: `#include <iostream>
using namespace std;

int main()
{
    cout << "i: ";
    for (int i = 1; i <= 5; i++)
    {
        cout << i << ' ';
    }
    cout << '\\n';

    cout << "Pairs: ";
    for (int row = 0; row < 2; row++)
    {
        for (int col = 0; col < 2; col++)
        {
            cout << row << '-' << col << ' ';
        }
    }
    cout << '\\n';

    int numbers[] = { 10, 20, 30 };
    int sum = 0;
    cout << "Values: ";
    for (int value : numbers)
    {
        cout << value << ' ';
        sum += value;
    }
    cout << '\\n';
    cout << "Sum: " << sum << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `i: 1 2 3 4 5
Pairs: 0-0 0-1 1-0 1-1
Values: 10 20 30
Sum: 60`
        },
        tip: 'مراقب خطای Off-by-One باشید: برای آرایه‌ای با n عنصر اندیس‌ها از ۰ تا n-1 هستند. در حلقهٔ range-based for اگر قصد تغییر عنصر را دارید از & استفاده کنید، در غیر این صورت عنصر کپی می‌شود.'
    },
    {
        id: 'cpp-break-continue',
        num: '18',
        title: 'C++ Break/Continue',
        group: 'C++ Conditions and Loops',
        summary: 'دستور break اجرای حلقه یا switch را فوراً متوقف می‌کند و کنترل را به بعد از آن می‌برد. دستور continue از تکرار فعلی رد می‌شود و به ارزیابی شرط و تکرار بعدی می‌رود. این دو دستور برای جستجو، پالایش داده و توقف زودهنگام بسیار مفیدند.',
        points: [
            'break: از حلقهٔ جاری یا switch خارج می‌شود؛ در حلقه‌های تودرتو فقط از داخلی‌ترین حلقه خارج می‌شود.',
            'continue: ادامهٔ بدنهٔ تکرار جاری را رد می‌کند و حلقه را ترک نمی‌کند.',
            'در while: با continue باید مطمئن شوید متغیر شرط قبل از رد شدن به‌روزرسانی می‌شود تا حلقه بی‌نهایت نشود.',
            'کاربرد: جستجوی اولین عنصر، نادیده‌گرفتن ورودی‌های نامعتبر و توقف در رسیدن به هدف.',
            'خروج از چند حلقه: با پرچم bool یا دستور goto (کم‌کاربرد) یا قرار دادن حلقه در تابع و return.',
            'چالش کد: اعداد فرد ۱ تا ۱۰ را چاپ کنید و در رسیدن به ۷ متوقف شوید.'
        ],
        table: {
            headers: ['دستور', 'اثر', 'ادامهٔ حلقه'],
            rows: [
                ['break', 'خروج فوری', 'ندارد'],
                ['continue', 'رد تکرار جاری', 'دارد'],
                ['break تودرتو', 'فقط حلقه داخلی', 'حلقه بیرونی ادامه دارد'],
                ['return', 'خروج از تابع', 'ندارد']
            ]
        },
        code: {
            caption: 'استفاده از continue و break در حلقه',
            lang: 'cpp',
            source: `#include <iostream>
using namespace std;

int main()
{
    cout << "Odd: ";
    for (int i = 1; i <= 10; i++)
    {
        if (i == 7)
        {
            cout << '\\n' << "Stopped at: " << i << '\\n';
            break;
        }

        if (i % 2 == 0)
        {
            continue;
        }

        cout << i << ' ';
    }

    int total = 0;
    for (int i = 1; i <= 5; i++)
    {
        if (i == 3) continue;
        total += i;
    }
    cout << "Total without 3: " << total << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Odd: 1 3 5 
Stopped at: 7
Total without 3: 12`
        },
        tip: 'در حلقهٔ while، اگر continue را قبل از به‌روزرسانی متغیر حلقه بگذارید حلقه ممکن است هرگز پایان نیابد. در حلقه‌های تودرتو به یاد داشته باشید break فقط از حلقهٔ داخلی خارج می‌شود و برای خروج از حلقهٔ بیرونی باید شرط یا پرچم جداگانه‌ای در نظر بگیرید.'
    }
);
