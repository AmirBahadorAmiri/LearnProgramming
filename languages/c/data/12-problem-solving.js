COURSE_LESSONS.push(
    {
        id: 'c-problem-solving',
        num: '58',
        title: 'C Problem Solving',
        group: 'C Problem Solving',
        summary: 'برنامه‌نویسی قبل از نوشتن کد با فهم مسئله شروع می‌شود. یک روش منظم شامل فهم ورودی و خروجی، تقسیم مسئله به بخش‌های کوچک، نوشتن شبه‌کد، پیاده‌سازی و سپس تست با مثال‌های مختلف است.',
        points: [
            'صورت مسئله را با کلمات خودتان بازنویسی کنید: ورودی چیست، خروجی چیست و چه محدودیت‌هایی وجود دارد؟',
            'مثال‌های ورودی/خروجی را روی کاغذ بنویسید؛ این کار ابهام‌های صورت مسئله را زودتر آشکار می‌کند.',
            'مسئله را به زیرمسئله‌های کوچک تقسیم کنید و برای هر کدام یک تابع با یک مسئولیت مشخص بنویسید.',
            'شبه‌کد (Pseudocode) منطق را با زبان ساده و مستقل از C بنویسید؛ سپس هر خط را به کد C تبدیل کنید.',
            'الگوریتم را با دست روی یک مثال کوچک اجرا (Dry Run) کنید و مقادیر متغیرها را در هر مرحله یادداشت کنید.',
            'در پایان، کد را با حالت‌های عادی، مرزی و نامعتبر تست کنید و نتیجه را با انتظار مقایسه کنید.'
        ],
        steps: [
            'مسئله را بخوانید و ورودی، خروجی و محدودیت‌ها را فهرست کنید.',
            'برای دو یا سه ورودی نمونه، خروجی درست را دستی حساب کنید.',
            'شبه‌کد بنویسید و آن را روی نمونه‌ها دنبال کنید.',
            'کد C را بنویسید، کامپایل کنید و با همان نمونه‌ها تست کنید.',
            'حالت‌های مرزی مثل صفر، منفی، مقدار بیشینه و ورودی خالی را اضافه کنید.'
        ],
        code: {
            caption: 'تشخیص سال کبیسه: از صورت مسئله تا تابع',
            lang: 'c',
            source: `#include <stdio.h>
#include <stdbool.h>

/* سال کبیسه است اگر بر ۴ بخش‌پذیر باشد،
   مگر بر ۱۰۰ بخش‌پذیر باشد که آن هم باید بر ۴۰۰ بخش‌پذیر باشد. */
bool isLeapYear(int year) {
    if (year % 400 == 0) return true;
    if (year % 100 == 0) return false;
    return year % 4 == 0;
}

int main(void) {
    int tests[] = {1900, 2000, 2024, 2023};
    for (int i = 0; i < 4; i++) {
        printf("%d -> %s\\n",
               tests[i], isLeapYear(tests[i]) ? "leap" : "common");
    }
    return 0;
}`
        },
        extra: {
            caption: 'شبه‌کد پیش از کدنویسی',
            lang: 'text',
            source: `function isLeapYear(year):
    if year % 400 == 0: return true
    if year % 100 == 0: return false
    return year % 4 == 0

examples:
    2000 -> true   (divisible by 400)
    1900 -> false  (divisible by 100, not 400)
    2024 -> true   (divisible by 4)`
        },
        tip: 'اگر نتوانستید مسئله را در چند خط ساده توضیح دهید، هنوز آن را نفهمیده‌اید؛ وقت گذاشتن برای مثال و شبه‌کد معمولاً از ساعت‌ها اشکال‌زدایی بعدی جلوگیری می‌کند.'
    },
    {
        id: 'c-build-the-logic',
        num: '59',
        title: 'C Build the Logic',
        group: 'C Problem Solving',
        summary: 'ساختن منطق یعنی تبدیل قواعد مسئله به شرط‌ها، حلقه‌ها و متغیرهای حالت. با نوشتن جدول درستی، تقسیم شرایط پیچیده به شرط‌های کوچک و اجرای دستی حلقه روی چند مقدار می‌توان منطق را قبل از کدنویسی آزمایش کرد.',
        points: [
            'هر شرط را ساده و مستقل بنویسید؛ عبارت‌های طولانی را به متغیرهای بولی با نام گویا تقسیم کنید.',
            'جدول درستی برای ترکیب شرط‌ها با &&، || و ! بکشید تا حالت‌های پوشش‌داده‌نشده پیدا شود.',
            'برای حلقه‌ها مقدار اولیه، شرط ادامه، گام تغییر و خروجی هر تکرار را مشخص کنید.',
            'از متغیرهای حالت مثل sum، count، found و flag برای نگه‌داشتن وضعیت در طول حلقه استفاده کنید.',
            'منطق را اول روی کاغذ با چند ورودی دنبال کنید و سپس همان را در کد پیاده کنید.',
            'در پایان بررسی کنید همهٔ مسیرهای ممکن (شامل else و default) رفتار مشخصی داشته باشند.'
        ],
        code: {
            caption: 'چالش کلاسیک FizzBuzz با منطق مرتب',
            lang: 'c',
            source: `#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 20; i++) {
        int divisibleBy3 = (i % 3 == 0);
        int divisibleBy5 = (i % 5 == 0);

        if (divisibleBy3 && divisibleBy5) {
            printf("FizzBuzz\\n");
        } else if (divisibleBy3) {
            printf("Fizz\\n");
        } else if (divisibleBy5) {
            printf("Buzz\\n");
        } else {
            printf("%d\\n", i);
        }
    }
    return 0;
}`
        },
        extra: {
            caption: 'ماشین‌حساب ساده با switch',
            lang: 'c',
            source: `#include <stdio.h>

int main(void) {
    double a = 12.0, b = 4.0;
    char op = '/';
    double result = 0.0;
    int valid = 1;

    switch (op) {
        case '+': result = a + b; break;
        case '-': result = a - b; break;
        case '*': result = a * b; break;
        case '/':
            if (b == 0.0) {
                valid = 0;
            } else {
                result = a / b;
            }
            break;
        default:
            valid = 0;
            break;
    }

    if (valid) {
        printf("%.2f %c %.2f = %.2f\\n", a, op, b, result);
    } else {
        printf("Invalid operation\\n");
    }
    return 0;
}`
        },
        tip: 'وقتی منطق شرط‌ها پیچیده شد، آن را به چند متغیر بولی با نام روشن بشکنید و از شرط‌های تودرتوی عمیق پرهیز کنید؛ کد خوانا راحت‌تر تست و اصلاح می‌شود.'
    },
    {
        id: 'c-edge-cases-errors',
        num: '60',
        title: 'C Edge Cases & Errors',
        group: 'C Problem Solving',
        summary: 'حالت‌های مرزی (Edge Cases) ورودی‌هایی هستند که در انتهای محدوده یا خارج از فرض‌های معمول قرار دارند: صفر، منفی، خالی، بزرگ‌ترین مقدار، تقسیم بر صفر و دادهٔ غیرعددی. برنامهٔ مقاوم این حالت‌ها را پیش از محاسبه بررسی می‌کند.',
        points: [
            'محدودهٔ ورودی را مشخص کنید و مقادیر مرزی min، max، صفر، یک و منفی را تست کنید.',
            'پیش از تقسیم، مقسوم‌علیه صفر را بررسی کنید؛ پیش از دسترسی به آرایه، اندازهٔ آن را بررسی کنید.',
            'سرریز اعداد صحیح را در نظر بگیرید: ضرب دو int بزرگ می‌تواند سرریز کند؛ از long long یا بررسی قبل از ضرب استفاده کنید.',
            'ورودی غیرعددی، رشتهٔ خالی، فاصله‌های اضافی و خط جدید را در خواندن ورودی مدیریت کنید.',
            'حافظهٔ پویا را در صورت شکست تخصیص بررسی کنید و منابع گرفته‌شده را در مسیر خطا آزاد کنید.',
            'برای هر حالت مرزی یک تست جدا بنویسید تا رفتار برنامه قابل پیش‌بینی بماند.'
        ],
        table: {
            headers: ['حالت مرزی', 'خطر', 'راهکار'],
            rows: [
                ['آرایهٔ خالی (count = 0)', 'تقسیم بر صفر یا خواندن آرایه[0]', 'بررسی count <= 0 در ابتدای تابع'],
                ['عدد منفی', 'محاسبهٔ غلط در مسئله‌هایی مثل فاکتوریل', 'اعتبارسنجی ورودی و برگرداندن خطا'],
                ['بزرگ‌ترین عدد صحیح', 'سرریز در جمع یا ضرب', 'استفاده از long long یا بررسی محدوده'],
                ['مقسوم‌علیه صفر', 'کرش در زمان اجرا', 'شرط if (b == 0) پیش از تقسیم'],
                ['ورودی غیرعددی', 'حلقهٔ بی‌پایان یا مقدار نامعتبر', 'fgets + strtol و بررسی end'],
                ['رشتهٔ بدون پایان \\0', 'خواندن بیرون از بافر', 'نوشتن \\0 در انتهای بافر']
            ]
        },
        code: {
            caption: 'میانگین امن با بررسی آرایهٔ خالی',
            lang: 'c',
            source: `#include <stdio.h>
#include <stdbool.h>

bool average(const int values[], int count, double *result) {
    if (values == NULL || result == NULL || count <= 0) {
        return false;
    }

    long long sum = 0;
    for (int i = 0; i < count; i++) {
        sum += values[i];
    }

    *result = (double) sum / count;
    return true;
}

int main(void) {
    int empty[] = {0};
    int scores[] = {14, 18, 20};
    double avg = 0.0;

    if (average(empty, 0, &avg)) {
        printf("average=%.2f\\n", avg);
    } else {
        printf("No data to average.\\n");
    }

    if (average(scores, 3, &avg)) {
        printf("average=%.2f\\n", avg);
    }
    return 0;
}`
        },
        extra: {
            caption: 'جلوگیری از سرریز فاکتوریل',
            lang: 'c',
            source: `#include <stdio.h>

int main(void) {
    int n = 25;
    unsigned long long result = 1;

    if (n < 0) {
        printf("n must be non-negative\\n");
        return 1;
    }
    if (n > 20) {
        printf("n is too large for 64-bit result\\n");
        return 1;
    }

    for (int i = 2; i <= n; i++) {
        result *= (unsigned long long) i;
    }
    printf("%d! = %llu\\n", n, result);
    return 0;
}`
        },
        tip: 'قبل از نوشتن کد، فهرستی از حالت‌های مرزی بنویسید و پس از پیاده‌سازی همان فهرست را تست کنید؛ بیشتر کرش‌ها و نتایج غلط از ورودی‌هایی می‌آیند که برنامه‌نویس فرض کرده هرگز رخ نمی‌دهند.'
    },
    {
        id: 'c-test-cases',
        num: '61',
        title: 'C Test Cases',
        group: 'C Problem Solving',
        summary: 'تست‌کیس مجموعه‌ای از ورودی‌ها همراه با خروجی مورد انتظار است. با انتخاب ورودی‌های معمولی، مرزی و نامعتبر و مقایسهٔ خروجی واقعی با انتظار می‌توان از درستی توابع مطمئن شد و جلوی برگشت خطاها (Regression) را گرفت.',
        points: [
            'هر تست شامل ورودی، خروجی مورد انتظار و خروجی واقعی است؛ در صورت اختلاف، تست شکست خورده است.',
            'ورودی‌های معمولی (Happy Path)، مرزی (Boundary) و نامعتبر (Invalid) را جداگانه انتخاب کنید.',
            'برای هر تابع چند تست با نتایج از پیش محاسبه‌شده بنویسید و همه را خودکار اجرا کنید.',
            'در C می‌توان تست ساده را با assert یا تابع کمکی check نوشت که تعداد موفق/ناموفق را بشمارد و در صورت شکست کد خروج غیرصفر بدهد.',
            'پس از هر تغییر کد، همهٔ تست‌ها را دوباره اجرا کنید تا خطای جدید وارد نشود (Regression).',
            'برای پروژه‌های بزرگ‌تر از چارچوب‌هایی مثل Unity یا CMocka استفاده کنید؛ برای تمرین، تست دستی کافی است.'
        ],
        table: {
            headers: ['ورودی', 'انتظار', 'نوع تست'],
            rows: [
                ['factorial(0)', '1', 'مرزی'],
                ['factorial(1)', '1', 'مرزی'],
                ['factorial(5)', '120', 'معمولی'],
                ['factorial(-1)', 'خطا / 0', 'نامعتبر'],
                ['sum({}) با count = 0', '0', 'مرزی'],
                ['sum({1, 2, 3})', '6', 'معمولی']
            ]
        },
        code: {
            caption: 'تست سادهٔ توابع با شمارندهٔ موفقیت و شکست',
            lang: 'c',
            source: `#include <stdio.h>

int square(int x) { return x * x; }

int clamp(int value, int low, int high) {
    if (value < low) return low;
    if (value > high) return high;
    return value;
}

int passed = 0;
int failed = 0;

void checkInt(const char *name, int actual, int expected) {
    if (actual == expected) {
        passed++;
        printf("PASS %s: %d\\n", name, actual);
    } else {
        failed++;
        printf("FAIL %s: got %d, expected %d\\n",
               name, actual, expected);
    }
}

int main(void) {
    checkInt("square(0)", square(0), 0);
    checkInt("square(5)", square(5), 25);
    checkInt("square(-3)", square(-3), 9);

    checkInt("clamp(5, 1, 10)", clamp(5, 1, 10), 5);
    checkInt("clamp(-2, 1, 10)", clamp(-2, 1, 10), 1);
    checkInt("clamp(99, 1, 10)", clamp(99, 1, 10), 10);

    printf("passed=%d failed=%d\\n", passed, failed);
    return failed == 0 ? 0 : 1;
}`
        },
        extra: {
            caption: 'خروجی تست',
            lang: 'text',
            source: `PASS square(0): 0
PASS square(5): 25
PASS square(-3): 9
PASS clamp(5, 1, 10): 5
PASS clamp(-2, 1, 10): 1
PASS clamp(99, 1, 10): 10
passed=6 failed=0`
        },
        tip: 'تست‌ها را همراه کد نگه دارید و بعد از هر تغییر دوباره اجرا کنید؛ تستی که فقط حالت عادی را بررسی می‌کند، باگ‌های مرزی را پنهان می‌کند و اطمینان کاذب می‌دهد.'
    }
);
