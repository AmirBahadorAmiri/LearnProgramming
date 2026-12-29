COURSE_LESSONS.push(
    {
        id: 'cpp-problem-solving',
        num: '50',
        title: 'C++ Problem Solving',
        group: 'C++ Problem Solving',
        summary: 'حل مسئله با C++ یعنی تبدیل یک صورت مسئله به مراحل دقیق، الگوریتم و سپس کد قابل اجرا. قبل از نوشتن کد باید ورودی‌ها، خروجی‌ها، محدودیت‌ها و حالت‌های مرزی را روشن کنیم. یک روش مفید، تقسیم مسئله به زیرمسئله‌های کوچک‌تر و آزمون هر بخش به‌صورت جداگانه است.',
        points: [
            'درک مسئله: ورودی چیست، خروجی چیست و چه محدودیت‌هایی (اندازه، نوع داده، زمان) وجود دارد؟',
            'مثال‌سازی: با چند مثال کوچک دستی مسئله را حل کنید تا الگو و قواعد آن روشن شود.',
            'تجزیه: مسئله را به زیرمسئله‌های مستقل مثل خواندن ورودی، محاسبه و نمایش خروجی تقسیم کنید.',
            'الگوریتم: مراحل حل را به‌صورت شبه‌کد یا فلوچارت بنویسید؛ هنوز وارد جزئیات نحو C++ نشوید.',
            'انتخاب ساختار داده: آرایه، vector، map یا struct مناسب را بر اساس نیاز انتخاب کنید.',
            'پیاده‌سازی و آزمون: کد را مرحله‌به‌مرحله بنویسید و هر بخش را با ورودی‌های ساده و مرزی بررسی کنید.',
            'بهینه‌سازی: پس از درست کار کردن، پیچیدگی زمانی و حافظه را بررسی و در صورت نیاز بهبود دهید.'
        ],
        table: {
            headers: ['مرحله', 'سؤال کلیدی', 'خروجی'],
            rows: [
                ['فهم مسئله', 'چه چیزی داده می‌شود و چه چیزی می‌خواهیم؟', 'بیان دقیق ورودی/خروجی'],
                ['مثال', 'با چند ورودی کوچک چه نتیجه‌ای انتظار داریم؟', 'چند نمونهٔ دستی'],
                ['طرح', 'مسئله به چه بخش‌هایی تقسیم می‌شود؟', 'شبه‌کد یا فلوچارت'],
                ['کد', 'کدام ساختار داده و حلقه مناسب است؟', 'برنامهٔ C++'],
                ['آزمون', 'حالت‌های مرزی و ورودی نامعتبر چطورند؟', 'نتیجهٔ درست در همهٔ موارد']
            ]
        },
        code: {
            caption: 'حل مسئلهٔ یافتن بزرگ‌ترین عدد در آرایه',
            lang: 'cpp',
            source: `#include <iostream>
#include <vector>
#include <stdexcept>
using namespace std;

int findMax(const vector<int>& numbers)
{
    if (numbers.empty())
    {
        throw invalid_argument("Array is empty");
    }

    int best = numbers[0];
    for (int i = 1; i < numbers.size(); i++)
    {
        if (numbers[i] > best)
        {
            best = numbers[i];
        }
    }
    return best;
}

int main()
{
    vector<int> numbers = { 4, 9, 2, 7, 9, 1 };

    cout << "Max: " << findMax(numbers) << '\\n';
    cout << "Max of single: " << findMax(vector<int>{ 5 }) << '\\n';
    cout << "Max of negatives: " << findMax(vector<int>{ -8, -3, -12 }) << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Max: 9
Max of single: 5
Max of negatives: -3`
        },
        tip: 'قبل از کدنویسی، مسئله را با صدای بلند یا روی کاغذ برای خودتان توضیح دهید. اگر نمی‌توانید مراحل حل را به زبان ساده بنویسید، نوشتن کد فقط ابهام را پنهان می‌کند؛ ابتدا الگوریتم را روی چند مثال دستی آزمایش کنید.'
    },
    {
        id: 'cpp-build-the-logic',
        num: '51',
        title: 'C++ Build the Logic',
        group: 'C++ Problem Solving',
        summary: 'ساختن منطق یعنی تبدیل الگوریتم به تصمیم‌ها، حلقه‌ها، شرایط و عملگرهای درست در C++. در این مرحله باید مرزها را دقیق تعیین کنید: از کجا شروع می‌کنیم، تا کجا ادامه می‌دهیم و در هر حالت چه اتفاقی می‌افتد. استفاده از نام‌های گویا و تقسیم منطق به توابع کوچک، اشتباهات را آشکارتر می‌کند.',
        points: [
            'تعیین حالت شروع: مقدار اولیهٔ متغیرها (مثلاً best = numbers[0] یا sum = 0) را درست انتخاب کنید.',
            'شرط ادامه و پایان: در حلقه‌ها دقیقاً مشخص کنید از کجا تا کجا و با چه گامی حرکت می‌کنید تا خطای Off-by-One رخ ندهد.',
            'شرط‌های ترکیبی: از && و || و پرانتز استفاده کنید و حالت‌های مرزی مثل ورودی خالی یا تک‌عضوی را جدا بررسی نمایید.',
            'شمارنده و پرچم: برای «آیا پیدا شد؟» یا «آیا معتبر است؟» از متغیر bool با نام روشن استفاده کنید.',
            'تقسیم به توابع: هر تابع یک کار کوچک و قابل‌تست انجام دهد؛ منطق تکراری را در تابع مشترک قرار دهید.',
            'ردیابی دستی: اجرای برنامه را با چند مقدار روی کاغذ دنبال کنید و مقدار متغیرها را در هر مرحله بنویسید.'
        ],
        table: {
            headers: ['الگوی منطقی', 'نمونه', 'نکته'],
            rows: [
                ['شمارش', 'for (int i = 0; i < n; i++)', 'مرز بالا n-1 است'],
                ['جمع', 'sum += x;', 'مقدار اولیه ۰'],
                ['بیشینه', 'if (x > best) best = x;', 'مقدار اولیه از اولین عنصر'],
                ['جستجو', 'if (x == target) { found = true; break; }', 'پرچم bool'],
                ['اعتبارسنجی', 'if (n >= 1 && n <= 100)', 'پرانتز برای وضوح'],
                ['حالت مرزی', 'if (numbers.empty())', 'قبل از دسترسی به عنصر ۰']
            ]
        },
        code: {
            caption: 'ساختن منطق شمارش اعداد زوج و میانگین با بررسی حالت خالی',
            lang: 'cpp',
            source: `#include <iostream>
#include <vector>
using namespace std;

struct Stats
{
    int evenCount;
    double average;
    bool valid;
};

Stats analyze(const vector<int>& values)
{
    if (values.empty())
    {
        return { 0, 0.0, false };
    }

    int sum = 0;
    int evenCount = 0;

    for (int value : values)
    {
        sum += value;
        if (value % 2 == 0)
        {
            evenCount++;
        }
    }

    double average = static_cast<double>(sum) / values.size();
    return { evenCount, average, true };
}

int main()
{
    Stats first = analyze({ 2, 5, 8, 11 });
    cout << "Evens: " << first.evenCount << ", Average: " << first.average << '\\n';

    Stats empty = analyze({});
    cout << boolalpha << "Empty valid: " << empty.valid << '\\n';
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Evens: 2, Average: 6.5
Empty valid: false`
        },
        tip: 'هر بار که شرط یا حلقه‌ای می‌نویسید، سه سؤال بپرسید: اگر ورودی خالی باشد چه می‌شود؟ اگر همهٔ عناصر برابر باشند چه؟ اگر مقدار در مرز بازه باشد چه؟ پاسخ همین سؤال‌ها بیشتر باگ‌های منطقی را قبل از اجرا پیدا می‌کند.'
    },
    {
        id: 'cpp-test-cases',
        num: '52',
        title: 'C++ Test Cases',
        group: 'C++ Problem Solving',
        summary: 'تست‌کیس مجموعه‌ای از ورودی‌ها و خروجی‌های مورد انتظار است که درستی برنامه را می‌سنجد. تست‌های خوب شامل حالت عادی، حالت‌های مرزی، ورودی‌های نامعتبر و داده‌های بزرگ هستند. در C++ می‌توان تست‌ها را با assert یا تابع مقایسه‌کننده در main نوشت و بعداً به چارچوب‌های تست مثل GoogleTest یا Catch2 منتقل کرد.',
        points: [
            'حالت عادی (Happy Path): یک ورودی معمولی که رفتار اصلی تابع را نشان می‌دهد.',
            'حالت‌های مرزی (Edge Cases): ورودی خالی، یک عنصر، مقادیر صفر یا منفی، بزرگ‌ترین و کوچک‌ترین مقدار مجاز.',
            'ورودی نامعتبر: نوع نادرست، مقدار خارج از محدوده یا داده‌ای که پیش‌شرط تابع را نقض می‌کند.',
            'تست‌های چندگانه: هر تست فقط یک رفتار را بررسی کند و نام واضحی داشته باشد.',
            'مقایسهٔ اعشاری: به‌جای == از اختلاف کمتر از تلورانس مثل 1e-9 استفاده کنید.',
            'پوشش شرط‌ها: هر دو مسیر true و false شرط‌ها را حداقل یک بار آزمایش کنید.',
            'خودکارسازی: جمع‌آوری تست‌ها در یک تابع runTests باعث می‌شود پس از هر تغییر سریعاً دوباره اجرا شوند.'
        ],
        table: {
            headers: ['نوع تست', 'نمونه ورودی', 'انتظار'],
            rows: [
                ['عادی', 'آرایه {4, 9, 2}', 'بیشینه 9'],
                ['تک‌عضوی', 'آرایه {5}', 'بیشینه 5'],
                ['همه منفی', 'آرایه {-8, -3}', 'بیشینه -3'],
                ['همه برابر', 'آرایه {7, 7, 7}', 'بیشینه 7'],
                ['خالی', 'آرایه {}', 'پرتاب استثنا'],
                ['اعشاری', 'میانگین 1, 2', '1.5 با تلورانس']
            ]
        },
        code: {
            caption: 'تست خودکار تابع بیشینه با حالت‌های عادی، مرزی و خطا',
            lang: 'cpp',
            source: `#include <iostream>
#include <vector>
#include <stdexcept>
#include <cmath>
using namespace std;

int findMax(const vector<int>& numbers)
{
    if (numbers.empty())
    {
        throw invalid_argument("empty");
    }

    int best = numbers[0];
    for (int value : numbers)
    {
        if (value > best) best = value;
    }
    return best;
}

void check(bool condition, const char* name)
{
    cout << (condition ? "PASS: " : "FAIL: ") << name << '\\n';
}

int main()
{
    check(findMax({ 4, 9, 2 }) == 9, "normal case");
    check(findMax({ 5 }) == 5, "single element");
    check(findMax({ -8, -3, -12 }) == -3, "all negative");
    check(findMax({ 7, 7, 7 }) == 7, "all equal");

    bool threw = false;
    try
    {
        findMax({});
    }
    catch (const invalid_argument&)
    {
        threw = true;
    }
    check(threw, "empty input throws");

    double average = (1.0 + 2.0) / 2.0;
    check(fabs(average - 1.5) < 1e-9, "floating average");
    return 0;
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `PASS: normal case
PASS: single element
PASS: all negative
PASS: all equal
PASS: empty input throws
PASS: floating average`
        },
        tip: 'تست‌ها را برای رفتار قابل مشاهده بنویسید نه جزئیات پیاده‌سازی؛ اگر بعداً الگوریتم را عوض کردید، تست‌های رفتاری باید همچنان معتبر بمانند. یک تست ناموفق را هرگز با تغییر انتظار به مقدار خروجی فعلی «درست» نکنید مگر اینکه مطمئن شوید انتظار اولیه اشتباه بوده است.'
    }
);
