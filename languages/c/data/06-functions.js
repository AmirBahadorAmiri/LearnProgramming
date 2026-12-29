COURSE_LESSONS.push(
    {
        id: 'c-functions',
        num: '22',
        title: 'C Functions',
        group: 'C Functions',
        summary: 'تابع بلوک کدی نام‌دار است که یک کار مشخص را انجام می‌دهد و می‌تواند ورودی بگیرد و خروجی برگرداند. توابع برنامه را به بخش‌های کوچک و قابل استفادهٔ مجدد تقسیم می‌کنند و اجرای هر برنامهٔ C از تابع main شروع می‌شود.',
        points: [
            'ساختار تابع: نوع برگشتی، نام، فهرست پارامترها و بدنه؛ مثال: int add(int a, int b) { return a + b; }',
            'فراخوانی با نوشتن نام تابع و آرگومان‌ها انجام می‌شود؛ مثل add(3, 4) که مقدار 7 را برمی‌گرداند.',
            'دستور return محاسبه را تمام می‌کند و مقدار را به فراخواننده می‌دهد؛ تابع void چیزی برنمی‌گرداند و می‌توان از return; خالی استفاده کرد.',
            'تابع باید قبل از فراخوانی تعریف یا اعلان (Prototype) شده باشد.',
            'پارامترها به‌صورت کپی مقدار پاس می‌شوند (Pass by Value) و تغییر آن‌ها روی متغیر اصلی اثر ندارد.',
            'در C نام توابع باید یکتا باشد و سربارگذاری (Overloading) وجود ندارد.'
        ],
        table: {
            headers: ['بخش', 'نمونه'],
            rows: [
                ['نوع برگشتی', 'int'],
                ['نام تابع', 'add'],
                ['پارامترها', '(int a, int b)'],
                ['بدنه', '{ return a + b; }'],
                ['فراخوانی', 'add(3, 4)']
            ]
        },
        code: {
            caption: 'تعریف و فراخوانی یک تابع',
            lang: 'c',
            source: `#include <stdio.h>

int add(int a, int b) {
    return a + b;
}

int main(void) {
    int result = add(12, 30);
    printf("12 + 30 = %d\\n", result);
    printf("5 + 7 = %d\\n", add(5, 7));
    return 0;
}`
        },
        extra: {
            caption: 'تابع void و return زودهنگام',
            lang: 'c',
            source: `#include <stdio.h>

void printPositive(int n) {
    if (n < 0) {
        printf("%d is negative\\n", n);
        return;
    }
    printf("%d is positive\\n", n);
}

int main(void) {
    printPositive(5);
    printPositive(-2);
    return 0;
}`
        },
        tip: 'توابع کوچک با یک مسئولیت بنویسید تا تست و تغییرشان آسان باشد؛ به‌جای یک تابع بزرگ، منطق را به چند تابع کوتاه با نام‌های گویا تقسیم کنید.'
    },
    {
        id: 'c-function-parameters',
        num: '23',
        title: 'C Function Parameters',
        group: 'C Functions',
        summary: 'پارامترها متغیرهای محلی تابع در تعریف آن هستند و آرگومان‌ها مقادیری هستند که هنگام فراخوانی فرستاده می‌شوند. در C پارامترهای معمولی به‌صورت مقدار پاس می‌شوند، مگر اینکه اشاره‌گر بفرستید.',
        points: [
            'تعریف و فراخوانی: double area(double w, double h) و سپس area(3.0, 4.0).',
            'تعداد، ترتیب و نوع آرگومان‌ها باید با پارامترها بخواند؛ Prototype به کامپایلر امکان بررسی می‌دهد.',
            'Pass by Value: تغییر پارامتر داخل تابع روی متغیر فراخواننده اثری ندارد.',
            'C پارامتر پیش‌فرض ندارد؛ برای برگرداندن بیش از یک مقدار از اشاره‌گر خروجی استفاده کنید.',
            'آرایه به‌صورت اشاره‌گر پاس می‌شود، پس اندازه یا طول آن را جداگانه بفرستید: void print(int arr[], int count).',
            'const در پارامتر اشاره‌گر مثل const int *arr نشان می‌دهد تابع نباید عناصر را تغییر دهد.'
        ],
        code: {
            caption: 'پارامترها و نوع برگشتی',
            lang: 'c',
            source: `#include <stdio.h>

double rectangleArea(double width, double height) {
    return width * height;
}

int sumArray(const int arr[], int count) {
    int sum = 0;
    for (int i = 0; i < count; i++) {
        sum += arr[i];
    }
    return sum;
}

int main(void) {
    int numbers[] = {4, 8, 15, 16, 23, 42};
    int count = (int) (sizeof(numbers) / sizeof(numbers[0]));

    printf("Area: %.2f\\n", rectangleArea(3.5, 4.0));
    printf("Sum: %d\\n", sumArray(numbers, count));
    return 0;
}`
        },
        extra: {
            caption: 'میانگین با آرایهٔ const',
            lang: 'c',
            source: `#include <stdio.h>

double average(const int scores[], int count) {
    if (count <= 0) {
        return 0.0;
    }
    long sum = 0;
    for (int i = 0; i < count; i++) {
        sum += scores[i];
    }
    return (double) sum / count;
}

int main(void) {
    int scores[] = {10, 15, 20, 25};
    int n = (int) (sizeof(scores) / sizeof(scores[0]));
    printf("Average: %.2f\\n", average(scores, n));
    return 0;
}`
        },
        tip: 'فرق پارامتر (در تعریف تابع) و آرگومان (در زمان فراخوانی) را به خاطر بسپارید؛ تغییر یک پارامتر ساده در تابع روی متغیر بیرون اثر ندارد و برای تغییر آن باید آدرس بفرستید.'
    },
    {
        id: 'c-pass-by-reference',
        num: '24',
        title: 'C Pass By Reference',
        group: 'C Functions',
        summary: 'زبان C نوع ارجاع (Reference) مثل C++ ندارد؛ برای اینکه تابع روی متغیر فراخواننده اثر بگذارد، آدرس متغیر را با اشاره‌گر می‌فرستیم. به این روش عبور با اشاره‌گر یا Pass by Reference شبیه‌سازی‌شده می‌گویند.',
        points: [
            'در Pass by Value تابع یک کپی از مقدار می‌گیرد؛ در Pass by Pointer آدرس متغیر را می‌گیرد و با * مقدار اصلی را تغییر می‌دهد.',
            'مثال کلاسیک، تابع swap برای جابه‌جایی دو متغیر است که آدرس هر دو را می‌گیرد.',
            'برای چند خروجی، تابع می‌تواند نتیجهٔ اصلی را return کند و بقیه را از طریق اشاره‌گرهای خروجی بنویسد.',
            'داخل تابع همیشه اشاره‌گر را از نظر NULL بودن بررسی کنید.',
            'برای پارامتری که فقط خوانده می‌شود از const استفاده کنید: const int *p.',
            'آرایه‌ها در عمل با اشاره‌گر پاس می‌شوند و تغییر عناصرشان روی آرایهٔ اصلی اثر دارد.'
        ],
        code: {
            caption: 'جابه‌جایی دو متغیر با اشاره‌گر',
            lang: 'c',
            source: `#include <stdio.h>

void swap(int *a, int *b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}

int main(void) {
    int x = 10, y = 20;
    swap(&x, &y);
    printf("x=%d y=%d\\n", x, y);
    return 0;
}`
        },
        extra: {
            caption: 'بیش از یک خروجی با اشاره‌گر',
            lang: 'c',
            source: `#include <stdio.h>
#include <stdbool.h>

bool divide(int a, int b, int *quotient, int *remainder) {
    if (b == 0) {
        return false;
    }
    *quotient = a / b;
    *remainder = a % b;
    return true;
}

int main(void) {
    int q = 0, r = 0;
    if (divide(17, 5, &q, &r)) {
        printf("17 / 5 = %d remainder %d\\n", q, r);
    } else {
        printf("Division by zero\\n");
    }
    return 0;
}`
        },
        tip: 'آدرس متغیر محلی را در جایی که عمرش کافی است نگه دارید؛ هرگز اشاره‌گر به متغیر محلیِ یک تابعِ تمام‌شده را برنگردانید چون آن حافظه پس از خروج از تابع نامعتبر است.'
    },
    {
        id: 'c-scope',
        num: '25',
        title: 'C Scope',
        group: 'C Functions',
        summary: 'دامنه (Scope) ناحیه‌ای است که یک متغیر در آن قابل دسترسی است. متغیرها می‌توانند دامنهٔ بلوک، تابع، پارامتر یا فایل داشته باشند؛ متغیر محلیِ static دامنهٔ محدود اما عمر طولانی دارد.',
        points: [
            'متغیر محلی داخل تابع یا بلوک { } فقط در همان بلوک دیده می‌شود و با خروج از بلوک عمرش پایان می‌یابد.',
            'پارامتر تابع دامنهٔ همان تابع را دارد و با متغیرهای محلی هم‌سطح است.',
            'متغیر سراسری (Global) بیرون همهٔ توابع تعریف می‌شود و در کل فایل قابل دسترسی است؛ استفاده از آن را کم کنید.',
            'static محلی: مقدارش بین فراخوانی‌های تابع حفظ می‌شود اما فقط داخل همان بلوک قابل دسترسی است.',
            'سایه‌اندازی (Shadowing): متغیر محلی هم‌نام، متغیر بیرونی را در محدودهٔ خود پنهان می‌کند.',
            'بلوک داخلی می‌تواند متغیر بلوک بیرونی را ببیند، اما بلوک بیرونی به متغیر داخلی دسترسی ندارد.'
        ],
        table: {
            headers: ['نوع متغیر', 'محل تعریف', 'دامنه', 'عمر'],
            rows: [
                ['محلی', 'داخل تابع یا بلوک', 'همان بلوک', 'تا پایان بلوک'],
                ['پارامتر', 'فهرست پارامترهای تابع', 'همان تابع', 'تا پایان تابع'],
                ['سراسری', 'بیرون توابع', 'کل فایل', 'تا پایان برنامه'],
                ['static محلی', 'داخل تابع یا بلوک', 'همان بلوک', 'تا پایان برنامه']
            ]
        },
        code: {
            caption: 'دامنهٔ بلوک و شمارندهٔ static',
            lang: 'c',
            source: `#include <stdio.h>

int nextId(void) {
    static int id = 0;   // فقط یک بار مقداردهی می‌شود
    return ++id;
}

int main(void) {
    int id = 5;          // محلی
    printf("local id: %d\\n", id);

    int a = nextId();
    int b = nextId();
    int c = nextId();
    printf("nextId: %d %d %d\\n", a, b, c);

    {
        int id = 99;     // سایه‌انداز داخل بلوک
        printf("inner id: %d\\n", id);
    }
    printf("local id again: %d\\n", id);
    return 0;
}`
        },
        extra: {
            caption: 'متغیر سراسری و پنهان‌شدن آن',
            lang: 'c',
            source: `#include <stdio.h>

int count = 10;  // سراسری

void show(void) {
    printf("global count: %d\\n", count);
}

int main(void) {
    show();
    int count = 3;  // متغیر سراسری را در main پنهان می‌کند
    printf("local count: %d\\n", count);
    show();
    return 0;
}`
        },
        tip: 'متغیرها را در کوچک‌ترین دامنهٔ ممکن تعریف کنید؛ متغیر سراسری قابل‌تغییر وابستگی‌های پنهان ایجاد می‌کند و پیدا کردن منبع تغییر مقدار را سخت می‌کند.'
    },
    {
        id: 'c-function-declaration',
        num: '26',
        title: 'C Function Declaration',
        group: 'C Functions',
        summary: 'اعلان یا Prototype به کامپایلر می‌گوید تابعی با چه نام، نوع برگشتی و پارامترهایی وجود دارد، بدون نوشتن بدنه. این کار فراخوانی تابع را قبل از تعریف آن و استفاده از آن در فایل‌های مختلف ممکن می‌کند.',
        points: [
            'شکل کلی: int add(int a, int b); نام پارامترها در اعلان اختیاری است اما نوع آن‌ها با نام یا بدون نام باید ذکر شود.',
            'اگر تابع پارامتری ندارد از (void) استفاده کنید: int getValue(void);',
            'از C99 به بعد اعلان ضمنی تابع مجاز نیست و فراخوانی بدون Prototype خطای کامپایل است.',
            'اعلان (Declaration) فقط امضا را معرفی می‌کند و تعریف (Definition) بدنه را دارد؛ هر تابع فقط یک تعریف دارد اما می‌تواند چند اعلان داشته باشد.',
            'Prototypeها معمولاً در فایل هدر .h قرار می‌گیرند و هم فایل تعریف و هم فایل‌های مصرف‌کننده آن را include می‌کنند.',
            'تابع static فقط در همان فایل قابل استفاده است و در فایل‌های دیگر دیده نمی‌شود.'
        ],
        code: {
            caption: 'Prototype پیش از main و تعریف پس از آن',
            lang: 'c',
            source: `#include <stdio.h>

int add(int a, int b);          // اعلان
double average(int sum, int n); // اعلان

int main(void) {
    printf("add: %d\\n", add(4, 9));
    printf("average: %.2f\\n", average(30, 4));
    return 0;
}

int add(int a, int b) {         // تعریف
    return a + b;
}

double average(int sum, int n) {
    if (n == 0) {
        return 0.0;
    }
    return (double) sum / n;
}`
        },
        extra: {
            caption: 'اعلان در هدر و تعریف در فایل منبع',
            lang: 'c',
            source: `/* --- math_utils.h --- */
#ifndef MATH_UTILS_H
#define MATH_UTILS_H
int add(int a, int b);
double average(const int *values, int count);
#endif

/* --- math_utils.c --- */
#include "math_utils.h"

int add(int a, int b) {
    return a + b;
}

double average(const int *values, int count) {
    if (count <= 0) {
        return 0.0;
    }
    long sum = 0;
    for (int i = 0; i < count; i++) {
        sum += values[i];
    }
    return (double) sum / count;
}

/* --- main.c --- */
#include <stdio.h>
#include "math_utils.h"

int main(void) {
    printf("%d\\n", add(2, 3));
    return 0;
}`
        },
        tip: 'Prototypeها را در هدر قرار دهید تا کامپایلر ناسازگاری نوع پارامترها را هنگام کامپایل تشخیص دهد؛ در Makefile یا دستور gcc همهٔ فایل‌های .c را با هم کامپایل کنید.'
    },
    {
        id: 'c-functions-challenge',
        num: '27',
        title: 'C Functions Challenge',
        group: 'C Functions',
        summary: 'در این چالش چند تابع کوچک و مستقل می‌نویسیم: تشخیص عدد اول، معکوس‌کردن عدد، محاسبهٔ توان و بررسی عدد Armstrong. هدف، طراحی توابع با یک مسئولیت مشخص و پوشش حالت‌های مرزی است.',
        steps: [
            'صورت مسئله‌ها را بخوانید و برای هر کدام ورودی، خروجی و حالت‌های مرزی را مشخص کنید.',
            'هر قابلیت را در یک تابع جداگانه با نام گویا پیاده‌سازی کنید.',
            'حالت‌های مرزی مثل صفر، عدد منفی، عدد ۱ و ورودی خالی را در نظر بگیرید.',
            'توابع را با چند مقدار مشخص تست کنید و خروجی را بررسی کنید.'
        ],
        points: [
            'isPrime باید برای اعداد کمتر از ۲ مقدار false برگرداند و فقط تا جذر عدد تقسیم‌کننده بررسی کند.',
            'reverseNumber باید صفر و اعداد منفی را درست مدیریت کند و برای جلوگیری از سرریز از long long استفاده کند.',
            'power با توان غیرمنفی با حلقه محاسبه می‌شود و توان منفی را می‌توان جداگانه بررسی کرد.',
            'هر تابع را جدا از بقیه تست کنید تا پیدا کردن خطا ساده باشد.'
        ],
        code: {
            caption: 'پیاده‌سازی توابع چالش',
            lang: 'c',
            source: `#include <stdio.h>
#include <stdbool.h>

bool isPrime(int n) {
    if (n < 2) return false;
    if (n % 2 == 0) return n == 2;
    for (int i = 3; i <= n / i; i += 2) {
        if (n % i == 0) return false;
    }
    return true;
}

long long reverseNumber(long long n) {
    bool negative = n < 0;
    if (negative) n = -n;

    long long result = 0;
    while (n > 0) {
        result = result * 10 + n % 10;
        n /= 10;
    }
    return negative ? -result : result;
}

long long power(long long base, int exp) {
    long long result = 1;
    for (int i = 0; i < exp; i++) {
        result *= base;
    }
    return result;
}

int main(void) {
    printf("isPrime(29): %s\\n", isPrime(29) ? "yes" : "no");
    printf("isPrime(1): %s\\n", isPrime(1) ? "yes" : "no");
    printf("reverse(1234): %lld\\n", reverseNumber(1234));
    printf("power(2, 10): %lld\\n", power(2, 10));
    return 0;
}`
        },
        extra: {
            caption: 'خروجی مورد انتظار',
            lang: 'text',
            source: `isPrime(29): yes
isPrime(1): no
reverse(1234): 4321
power(2, 10): 1024`
        },
        tip: 'هر تابع را با ورودی‌های مرزی مثل صفر، منفی، یک و مقادیر بزرگ تست کنید؛ باگ‌ها معمولاً در همین ورودی‌ها ظاهر می‌شوند نه در مثال‌های معمولی.'
    },
    {
        id: 'c-math-functions',
        num: '28',
        title: 'C Math Functions',
        group: 'C Functions',
        summary: 'کتابخانهٔ math.h توابع ریاضی مثل sqrt، pow، fabs، ceil، floor، round و توابع مثلثاتی و لگاریتمی را در اختیار می‌گذارد. این توابع معمولاً double می‌گیرند و double برمی‌گردانند و در لینوکس برای لینک‌شدن به گزینهٔ -lm نیاز است.',
        points: [
            'sqrt(x) جذر، pow(x, y) توان، fabs(x) قدر مطلق اعشاری؛ برای اعداد صحیح از abs در stdlib.h استفاده کنید.',
            'ceil به بالا، floor به پایین، round به نزدیک‌ترین و trunc به سمت صفر گرد می‌کنند.',
            'fmod(x, y) باقیماندهٔ اعشاری است؛ عملگر % فقط برای اعداد صحیح کار می‌کند.',
            'توابع مثلثاتی sin، cos، tan و معکوس‌های آن‌ها asin، acos، atan و atan2 با رادیان کار می‌کنند.',
            'log لگاریتم طبیعی، log10 لگاریتم مبنای ۱۰ و exp تابع نمایی است.',
            'ثابت M_PI قسمتی از استاندارد C نیست؛ می‌توانید خودتان define کنید یا از acos(-1.0) استفاده کنید.',
            'برای ورودی نامعتبر مانند sqrt(-1) ممکن است NaN تولید شود؛ با isnan مقدار را بررسی کنید.'
        ],
        table: {
            headers: ['تابع', 'کار', 'نمونه'],
            rows: [
                ['sqrt(x)', 'جذر', 'sqrt(16) = 4'],
                ['pow(x, y)', 'توان', 'pow(2, 3) = 8'],
                ['fabs(x)', 'قدر مطلق اعشاری', 'fabs(-3.5) = 3.5'],
                ['ceil(x)', 'گرد به بالا', 'ceil(2.1) = 3'],
                ['floor(x)', 'گرد به پایین', 'floor(2.9) = 2'],
                ['round(x)', 'گرد به نزدیک‌ترین', 'round(2.5) = 3'],
                ['fmod(x, y)', 'باقیماندهٔ اعشاری', 'fmod(7.5, 2) = 1.5'],
                ['sin(x), cos(x)', 'توابع مثلثاتی', 'sin(0) = 0']
            ]
        },
        code: {
            caption: 'استفاده از توابع math.h',
            lang: 'c',
            source: `#include <stdio.h>
#include <math.h>

int main(void) {
    double x = 2.567;
    printf("sqrt(2) = %.4f\\n", sqrt(2.0));
    printf("pow(3, 4) = %.1f\\n", pow(3.0, 4.0));
    printf("fabs(-7.5) = %.1f\\n", fabs(-7.5));
    printf("ceil(%.3f) = %.0f\\n", x, ceil(x));
    printf("floor(%.3f) = %.0f\\n", x, floor(x));
    printf("round(%.3f) = %.0f\\n", x, round(x));
    printf("fmod(7.5, 2) = %.2f\\n", fmod(7.5, 2.0));
    return 0;
}`
        },
        extra: {
            caption: 'جذر با بررسی ورودی نامعتبر',
            lang: 'c',
            source: `#include <stdio.h>
#include <math.h>

int main(void) {
    double value = -9.0;
    if (value < 0) {
        printf("Cannot take sqrt of a negative number\\n");
    } else {
        printf("sqrt(%.1f) = %.2f\\n", value, sqrt(value));
    }

    printf("isnan(sqrt(-1)): %d\\n", isnan(sqrt(-1.0)) ? 1 : 0);
    return 0;
}`
        },
        tip: 'هنگام کامپایل با gcc در لینوکس پرچم -lm را در انتهای دستور بگذارید؛ پیش از sqrt یا log ورودی را از نظر منفی و صفر بررسی کنید و اعداد اعشاری را با اختلاف کمتر از یک آستانه مقایسه کنید.'
    },
    {
        id: 'c-inline-functions',
        num: '29',
        title: 'C Inline Functions',
        group: 'C Functions',
        summary: 'کلمهٔ کلیدی inline به کامپایلر پیشنهاد می‌کند بدنهٔ تابع را به‌جای فراخوانی در محل استفاده جایگذاری کند تا سربار فراخوانی کم شود. این یک راهنمای بهینه‌سازی است، نه یک دستور قطعی.',
        points: [
            'شکل تعریف: static inline int square(int x) { return x * x; }',
            'inline فقط پیشنهاد است؛ کامپایلر بر اساس اندازهٔ تابع و سطح بهینه‌سازی تصمیم نهایی را می‌گیرد.',
            'برای توابع کوچک و پرتکرار مناسب است و برای توابع بزرگ، حجم کد را زیاد و کش را کم‌بازده می‌کند.',
            'در هدرها معمولاً static inline تعریف می‌شود تا در هر فایل ترجمه نسخهٔ داخلی داشته باشد و خطای تعریف چندگانه رخ ندهد.',
            'inline در C99 استاندارد شد؛ قوانین آن با C++ متفاوت است و در C یک تعریف inline به‌تنهایی تابع را برای لینک خارجی تعریف نمی‌کند.',
            'در مقایسه با ماکرو، inline نوع‌ها را بررسی می‌کند و آرگومان‌ها را یک بار ارزیابی می‌کند.'
        ],
        code: {
            caption: 'توابع inline برای عملیات کوچک',
            lang: 'c',
            source: `#include <stdio.h>

static inline int max(int a, int b) {
    return a > b ? a : b;
}

static inline int square(int x) {
    return x * x;
}

int main(void) {
    printf("max: %d\\n", max(10, 20));
    printf("square: %d\\n", square(7));
    return 0;
}`
        },
        extra: {
            caption: 'inline در برابر ماکرو',
            lang: 'c',
            source: `#include <stdio.h>

#define CUBE_MACRO(x) ((x) * (x) * (x))

static inline int cube(int x) {
    return x * x * x;
}

int main(void) {
    int a = 2 + 1;
    printf("macro: %d\\n", CUBE_MACRO(a));
    printf("inline: %d\\n", cube(a));
    printf("macro expr: %d\\n", CUBE_MACRO(1 + 2));
    return 0;
}`
        },
        tip: 'برای توابع کوچک سرآیند از static inline استفاده کنید؛ در ماکروها آرگومان چند بار ارزیابی می‌شود و اثر جانبی مثل i++ چند بار اجرا می‌شود، پس تا حد امکان ماکرو را با inline جایگزین کنید.'
    },
    {
        id: 'c-recursion',
        num: '30',
        title: 'C Recursion',
        group: 'C Functions',
        summary: 'بازگشت (Recursion) وقتی است که تابعی خودش را صدا بزند. هر تابع بازگشتی به یک شرط پایه (Base Case) و یک گام بازگشتی نیاز دارد که ورودی را به سمت شرط پایه نزدیک کند.',
        points: [
            'شرط پایه اجرای بازگشت را متوقف می‌کند؛ بدون آن تابع بی‌نهایت خودش را صدا می‌زند و پشته پر می‌شود.',
            'گام بازگشتی باید مسئله را کوچک‌تر کند تا سرانجام به شرط پایه برسد.',
            'هر فراخوانی یک قاب (Frame) روی پشته ذخیره می‌کند؛ بازگشت عمیق می‌تواند باعث سرریز پشته (Stack Overflow) شود.',
            'کاربردها: فاکتوریل، فیبوناچی، جستجوی دودویی، پیمایش درخت و برج هانوی.',
            'فیبوناچی بازگشتی ساده پیچیدگی نمایی دارد؛ نسخهٔ حلقه‌ای یا ذخیره‌سازی نتایج بسیار سریع‌تر است.',
            'استاندارد C بهینه‌سازی بازگشت دنباله‌ای (Tail Call) را تضمین نمی‌کند؛ برای ورودی بزرگ از حلقه استفاده کنید.'
        ],
        code: {
            caption: 'فاکتوریل و جمع رقم‌ها با بازگشت',
            lang: 'c',
            source: `#include <stdio.h>

long long factorial(int n) {
    if (n <= 1) {            // شرط پایه
        return 1;
    }
    return n * factorial(n - 1);  // گام بازگشتی
}

int sumDigits(int n) {
    if (n < 10) {
        return n;
    }
    return n % 10 + sumDigits(n / 10);
}

int main(void) {
    printf("5! = %lld\\n", factorial(5));
    printf("sumDigits(1234) = %d\\n", sumDigits(1234));
    return 0;
}`
        },
        extra: {
            caption: 'فیبوناچی بازگشتی و حلقه‌ای',
            lang: 'c',
            source: `#include <stdio.h>

long long fibIter(int n) {
    long long a = 0, b = 1;
    for (int i = 0; i < n; i++) {
        long long next = a + b;
        a = b;
        b = next;
    }
    return a;
}

long long fibRec(int n) {
    if (n <= 1) {
        return n;
    }
    return fibRec(n - 1) + fibRec(n - 2);
}

int main(void) {
    printf("iter(10) = %lld\\n", fibIter(10));
    printf("rec(10)  = %lld\\n", fibRec(10));
    return 0;
}`
        },
        tip: 'شرط پایه را اول از همه بنویسید و مطمئن شوید هر فراخوانی به آن نزدیک‌تر می‌شود؛ برای ورودی‌های بزرگ نسخهٔ حلقه‌ای انتخاب امن‌تری است.'
    },
    {
        id: 'c-function-pointers',
        num: '31',
        title: 'C Function Pointers',
        group: 'C Functions',
        summary: 'اشاره‌گر تابع متغیری است که آدرس یک تابع را نگه می‌دارد. با آن می‌توان تابع را صدا زد یا تابعی را به‌عنوان پارامتر به تابع دیگر سپرد (Callback)؛ تابع qsort نمونهٔ معروف استفاده از callback است.',
        points: [
            'تعریف: int (*op)(int, int); پرانتز دور *op ضروری است.',
            'مقداردهی: op = add; یا op = &add; هر دو آدرس تابع را می‌دهند.',
            'فراخوانی: op(2, 3) یا (*op)(2, 3) و نتیجه یکسان است.',
            'Callback تابعی است که به‌عنوان پارامتر به تابع دیگری داده می‌شود تا در زمان مناسب صدا زده شود.',
            'با typedef می‌توان نوع اشاره‌گر تابع را خوانا کرد: typedef int (*BinOp)(int, int);',
            'آرایه‌ای از اشاره‌گرهای تابع برای پیاده‌سازی جدول عملیات یا ماشین حالت کاربرد دارد.',
            'امضای تابع باید دقیقاً با نوع اشاره‌گر بخواند؛ تابع qsort از مقایسه‌گر با امضای int (*)(const void *, const void *) استفاده می‌کند.'
        ],
        code: {
            caption: 'Callback و qsort',
            lang: 'c',
            source: `#include <stdio.h>
#include <stdlib.h>

int add(int a, int b) { return a + b; }
int multiply(int a, int b) { return a * b; }

int apply(int (*op)(int, int), int a, int b) {
    return op(a, b);
}

int compareInts(const void *a, const void *b) {
    int x = *(const int *) a;
    int y = *(const int *) b;
    return (x > y) - (x < y);
}

int main(void) {
    printf("add: %d\\n", apply(add, 6, 7));
    printf("multiply: %d\\n", apply(multiply, 6, 7));

    int values[] = {5, 2, 9, 1, 7};
    int n = (int) (sizeof(values) / sizeof(values[0]));
    qsort(values, (size_t) n, sizeof(values[0]), compareInts);
    for (int i = 0; i < n; i++) {
        printf("%d ", values[i]);
    }
    printf("\\n");
    return 0;
}`
        },
        extra: {
            caption: 'جدول اشاره‌گرهای تابع',
            lang: 'c',
            source: `#include <stdio.h>

typedef int (*BinOp)(int, int);

int add(int a, int b) { return a + b; }
int sub(int a, int b) { return a - b; }
int mul(int a, int b) { return a * b; }

int main(void) {
    BinOp ops[] = {add, sub, mul};
    const char *names[] = {"+", "-", "*"};

    for (int i = 0; i < 3; i++) {
        printf("10 %s 4 = %d\\n", names[i], ops[i](10, 4));
    }
    return 0;
}`
        },
        tip: 'پرانتزهای int (*fp)(int) را فراموش نکنید؛ بدون آن تابعی تعریف می‌شود که اشاره‌گر برمی‌گرداند. امضای تابع و اشاره‌گر باید یکی باشد و در مقایسه‌گر qsort به‌جای کم‌کردن مقادیر از مقایسهٔ شرطی استفاده کنید تا سرریز رخ ندهد.'
    }
);
