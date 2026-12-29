COURSE_LESSONS.push(
    {
        id: 'c-date',
        num: '62',
        title: 'C Date',
        group: 'C More Topics',
        summary: 'برای کار با تاریخ و زمان در C از هدر time.h استفاده می‌شود. نوع time_t زمان را به‌صورت ثانیه از مبدأ Epoch (اول ژانویهٔ ۱۹۷۰) نگه می‌دارد و struct tm اجزای تاریخ مثل سال، ماه، روز، ساعت و دقیقه را در اختیار می‌گذارد.',
        points: [
            'time(NULL) زمان جاری را به‌صورت time_t برمی‌گرداند؛ time_t یک نوع حسابی برای نگهداری زمان است.',
            'localtime(&t) زمان محلی را در struct tm می‌دهد و gmtime(&t) زمان UTC را؛ این توابع اشاره‌گر به یک struct استاتیک برمی‌گردانند، پس اگر لازم است کپی کنید.',
            'اعضای struct tm: tm_year از ۱۹۰۰ (مثلاً 124 یعنی 2024)، tm_mon از 0 تا 11، tm_mday از 1 تا 31، tm_hour، tm_min، tm_sec و tm_wday.',
            'strftime(buffer, size, format, &tm) تاریخ را با قالب دلخواه قالب‌بندی می‌کند؛ مثل "%Y-%m-%d %H:%M:%S".',
            'mktime(&tm) struct tm را به time_t تبدیل می‌کند و مقادیر خارج از محدوده را نرمال‌سازی می‌کند؛ برای محاسبهٔ فاصلهٔ دو تاریخ مفید است.',
            'difftime(t2, t1) اختلاف دو زمان را بر حسب ثانیهٔ اعشاری برمی‌گرداند و clock() / CLOCKS_PER_SEC زمان پردازش CPU را اندازه می‌گیرد.'
        ],
        table: {
            headers: ['تابع / نوع', 'کار', 'نکته'],
            rows: [
                ['time_t', 'نوع زمان (ثانیه از Epoch)', 'اندازه به سیستم وابسته است'],
                ['time(NULL)', 'زمان جاری', 'در صورت خطا (time_t)-1'],
                ['struct tm', 'اجزای تاریخ و زمان', 'ماه از صفر و سال از ۱۹۰۰'],
                ['localtime / gmtime', 'تبدیل time_t به struct tm', 'اشاره‌گر استاتیک را کپی کنید'],
                ['mktime', 'تبدیل struct tm به time_t', 'مقادیر خارج محدوده را اصلاح می‌کند'],
                ['strftime', 'قالب‌بندی تاریخ', 'بافر و اندازه را بدهید'],
                ['difftime', 'اختلاف دو زمان', 'خروجی double بر حسب ثانیه']
            ]
        },
        code: {
            caption: 'نمایش تاریخ و زمان جاری با strftime',
            lang: 'c',
            source: `#include <stdio.h>
#include <time.h>

int main(void) {
    time_t now = time(NULL);
    if (now == (time_t) -1) {
        perror("time");
        return 1;
    }

    struct tm current = *localtime(&now);
    char buffer[64];

    if (strftime(buffer, sizeof buffer, "%Y-%m-%d %H:%M:%S", &current) == 0) {
        fprintf(stderr, "strftime failed\\n");
        return 1;
    }

    printf("Now: %s\\n", buffer);
    printf("Year: %d, Month: %d, Day: %d\\n",
           current.tm_year + 1900, current.tm_mon + 1, current.tm_mday);
    return 0;
}`
        },
        extra: {
            caption: 'محاسبهٔ فاصلهٔ روزها بین دو تاریخ',
            lang: 'c',
            source: `#include <stdio.h>
#include <time.h>

int main(void) {
    struct tm start = {0};
    start.tm_year = 2024 - 1900;
    start.tm_mon = 0;    // ژانویه
    start.tm_mday = 1;
    start.tm_hour = 12;

    struct tm end = {0};
    end.tm_year = 2024 - 1900;
    end.tm_mon = 11;     // دسامبر
    end.tm_mday = 31;
    end.tm_hour = 12;

    time_t t1 = mktime(&start);
    time_t t2 = mktime(&end);
    double seconds = difftime(t2, t1);
    printf("Days: %.0f\\n", seconds / (60 * 60 * 24));
    return 0;
}`
        },
        tip: 'به خاطر داشته باشید که tm_year از ۱۹۰۰ و tm_mon از صفر شروع می‌شود؛ برگرداندن نتیجهٔ localtime را مستقیم ذخیره نکنید چون فراخوانی بعدی همان حافظهٔ استاتیک را تغییر می‌دهد.'
    },
    {
        id: 'c-random-numbers',
        num: '63',
        title: 'C Random Numbers',
        group: 'C More Topics',
        summary: 'برای تولید اعداد شبه‌تصادفی در C از rand و srand در stdlib.h استفاده می‌شود. rand عددی بین 0 و RAND_MAX برمی‌گرداند و srand بذر (Seed) تولید را تعیین می‌کند؛ اگر بذر ثابت باشد دنبالهٔ اعداد تکرار می‌شود.',
        points: [
            'srand((unsigned int) time(NULL)) بذر را از زمان جاری می‌گیرد تا هر اجرا دنبالهٔ متفاوتی داشته باشد؛ فقط یک بار در ابتدای main صدا بزنید.',
            'rand() % n عددی از 0 تا n-1 می‌دهد؛ برای بازهٔ [min, max] از min + rand() % (max - min + 1) استفاده کنید.',
            'توزیع rand() % n کاملاً یکنواخت نیست چون RAND_MAX معمولاً مضرب n نیست؛ برای کارهای حساس از روش رد کردن (Rejection) استفاده کنید.',
            'rand و srand برای شبیه‌سازی، بازی و تست مناسب‌اند اما امنیتی نیستند؛ برای رمزنگاری از کتابخانهٔ امن سیستمی استفاده کنید.',
            'برای دنبالهٔ قابل تکرار در تست‌ها، بذر ثابت مثل srand(42) بگذارید.',
            'برای تولید اعداد اعشاری بین 0 و 1 از (double) rand() / RAND_MAX استفاده کنید.'
        ],
        table: {
            headers: ['کار', 'عبارت', 'بازه'],
            rows: [
                ['عدد ۰ تا RAND_MAX', 'rand()', '[0, RAND_MAX]'],
                ['عدد ۰ تا n-1', 'rand() % n', '[0, n-1]'],
                ['عدد ۱ تا ۶ (تاس)', 'rand() % 6 + 1', '[1, 6]'],
                ['بازهٔ عمومی', 'min + rand() % (max - min + 1)', '[min, max]'],
                ['عدد اعشاری ۰ تا ۱', '(double) rand() / RAND_MAX', '[0, 1]'],
                ['بذر از زمان', 'srand((unsigned) time(NULL))', 'یک بار در ابتدا']
            ]
        },
        code: {
            caption: 'تاس‌ریختن و انتخاب عدد تصادفی در بازه',
            lang: 'c',
            source: `#include <stdio.h>
#include <stdlib.h>
#include <time.h>

int randomInRange(int min, int max) {
    return min + rand() % (max - min + 1);
}

int main(void) {
    srand((unsigned int) time(NULL));

    printf("Five dice rolls:");
    for (int i = 0; i < 5; i++) {
        printf(" %d", rand() % 6 + 1);
    }
    printf("\\n");

    int secret = randomInRange(1, 100);
    printf("Secret number between 1 and 100: %d\\n", secret);
    return 0;
}`
        },
        extra: {
            caption: 'دنبالهٔ قابل تکرار با بذر ثابت',
            lang: 'c',
            source: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    srand(42);
    for (int i = 0; i < 5; i++) {
        printf("%d ", rand() % 10);
    }
    printf("\\n");
    return 0;
}`
        },
        tip: 'srand را فقط یک بار صدا بزنید؛ صدا زدن آن در هر تکرار حلقه بذر را پشت سر هم تغییر می‌دهد و اعداد تصادفی تکراری یا قابل پیش‌بینی تولید می‌کند.'
    },
    {
        id: 'c-macros',
        num: '64',
        title: 'C Macros',
        group: 'C More Topics',
        summary: 'ماکرو دستور پیش‌پردازنده است که پیش از کامپایل جایگزین متنی انجام می‌دهد. ماکروهای شیئی مثل #define MAX 100 و ماکروهای تابعی مثل #define SQUARE(x) ((x) * (x)) پرکاربردند، اما باید مراقب ارزیابی چندبارهٔ آرگومان‌ها بود.',
        points: [
            'ماکروی ثابت: #define PI 3.14159 و ماکروی تابعی: #define MAX(a, b) ((a) > (b) ? (a) : (b))',
            'در ماکروی تابعی هر پارامتر و کل عبارت را داخل پرانتز بگذارید تا اولویت عملگرها نتیجه را خراب نکند.',
            'آرگومان ماکرو ممکن است چند بار ارزیابی شود؛ MAX(i++, j) می‌تواند i را دو بار افزایش دهد. برای توابع کوچک از static inline استفاده کنید.',
            'ماکروی چنددستوری را در do { ... } while (0) بپیچید تا در if/else مثل یک دستور رفتار کند.',
            'عملگر # آرگومان را به رشته تبدیل می‌کند و عملگر ## دو توکن را به هم می‌چسباند.',
            'ماکروهای از پیش تعریف‌شده مثل __FILE__، __LINE__، __DATE__ و __TIME__ و شناسهٔ __func__ (در C99) برای لاگ و اشکال‌زدایی مفیدند.',
            '#undef ماکرو را حذف می‌کند و #ifdef / #ifndef برای کامپایل شرطی استفاده می‌شود.'
        ],
        table: {
            headers: ['نوع', 'نمونه', 'نکته'],
            rows: [
                ['ثابت', '#define MAX 100', 'جایگزینی متنی بدون نوع'],
                ['تابعی', '#define SQUARE(x) ((x) * (x))', 'پرانتز پارامتر و کل عبارت'],
                ['رشته‌سازی', '#define STR(x) #x', 'آرگومان را به رشته تبدیل می‌کند'],
                ['چسباندن توکن', '#define CAT(a, b) a##b', 'دو توکن را یکی می‌کند'],
                ['چنددستوری', 'do { ... } while (0)', 'سازگار با if/else'],
                ['از پیش تعریف‌شده', '__FILE__، __LINE__', 'نام فایل و شمارهٔ خط']
            ]
        },
        code: {
            caption: 'ماکروهای ثابت، تابعی و اشکال‌زدایی',
            lang: 'c',
            source: `#include <stdio.h>

#define MAX(a, b) ((a) > (b) ? (a) : (b))
#define ARRAY_SIZE(arr) (sizeof(arr) / sizeof((arr)[0]))
#define PRINT_INT(x) printf("%s = %d\\n", #x, (x))

#ifdef DEBUG
#define LOG(msg) fprintf(stderr, "[%s:%d] %s\\n", __FILE__, __LINE__, msg)
#else
#define LOG(msg) ((void) 0)
#endif

int main(void) {
    int a = 7, b = 12;
    int values[] = {3, 9, 4};

    printf("max = %d\\n", MAX(a, b));
    printf("count = %zu\\n", ARRAY_SIZE(values));
    PRINT_INT(a + b);
    LOG("debug message");
    return 0;
}`
        },
        extra: {
            caption: 'خطر ارزیابی چندباره در ماکرو',
            lang: 'c',
            source: `#include <stdio.h>

#define MAX(a, b) ((a) > (b) ? (a) : (b))

int main(void) {
    int i = 5;
    int j = 3;
    int result = MAX(i++, j);
    printf("result=%d i=%d\\n", result, i);  // i ممکن است دو بار افزایش یابد
    return 0;
}`
        },
        tip: 'برای منطق تابعی از static inline استفاده کنید و ماکرو را فقط برای ثابت‌ها، شرط‌های پیش‌پردازنده و کارهای متنی نگه دارید؛ آرگومان دارای عارضهٔ جانبی مثل i++ را هرگز به ماکروی تابعی ندهید.'
    },
    {
        id: 'c-organize-code',
        num: '65',
        title: 'C Organize Code',
        group: 'C More Topics',
        summary: 'در پروژه‌های واقعی کد را در چند فایل سازمان‌دهی می‌کنیم: هدرها (.h) اعلان‌ها و انواع مشترک را نگه می‌دارند و فایل‌های منبع (.c) تعریف‌ها را. هر هدر باید محافظ شامل‌شدن (Include Guard) داشته باشد و توابع داخلی با static محدود شوند.',
        points: [
            'هر ماژول معمولاً یک جفت فایل math_utils.h و math_utils.c دارد؛ هدر فقط اعلان‌ها و انواع عمومی را منتشر می‌کند.',
            'محافظ هدر: #ifndef MATH_UTILS_H / #define MATH_UTILS_H ... #endif تا شامل‌شدن چندباره خطا ندهد.',
            'تابع یا متغیر سراسری که فقط داخل یک فایل استفاده می‌شود با static تعریف کنید تا از فضای نام جهانی پنهان بماند.',
            'متغیر سراسری مشترک را در یک فایل .c تعریف و در هدر با extern اعلان کنید؛ تعریف را در هدر قرار ندهید.',
            'فایل‌ها را با دستور gcc main.c math_utils.c -o app با هم کامپایل کنید یا از Makefile استفاده کنید.',
            'Makefile قواعد ساخت را ثبت می‌کند: all، app، clean و وابستگی فایل‌ها به هدرها؛ بازسازی فقط فایل‌های تغییرکرده را انجام می‌دهد.'
        ],
        code: {
            caption: 'ساختار پروژهٔ چندفایلی',
            lang: 'c',
            source: `/* --- math_utils.h --- */
#ifndef MATH_UTILS_H
#define MATH_UTILS_H

int add(int a, int b);
int multiply(int a, int b);

#endif

/* --- math_utils.c --- */
#include "math_utils.h"

static int clampPositive(int x) {
    return x < 0 ? 0 : x;
}

int add(int a, int b) {
    return clampPositive(a) + clampPositive(b);
}

int multiply(int a, int b) {
    return clampPositive(a) * clampPositive(b);
}

/* --- main.c --- */
#include <stdio.h>
#include "math_utils.h"

int main(void) {
    printf("%d\\n", add(3, 4));
    printf("%d\\n", multiply(3, 4));
    return 0;
}`
        },
        extra: {
            caption: 'Makefile ساده برای پروژه',
            lang: 'text',
            source: `CC = gcc
CFLAGS = -std=c17 -Wall -Wextra -O2

app: main.o math_utils.o
	$(CC) $(CFLAGS) main.o math_utils.o -o app

main.o: main.c math_utils.h
	$(CC) $(CFLAGS) -c main.c

math_utils.o: math_utils.c math_utils.h
	$(CC) $(CFLAGS) -c math_utils.c

clean:
	rm -f app main.o math_utils.o`
        },
        tip: 'هر چیزی که در هدر قرار می‌دهید بخشی از قرارداد عمومی ماژول است؛ اعلان‌های داخلی را در فایل .c نگه دارید و برای هر هدر محافظ شامل‌شدن بگذارید.'
    },
    {
        id: 'c-storage-classes',
        num: '66',
        title: 'C Storage Classes',
        group: 'C More Topics',
        summary: 'کلاس ذخیره‌سازی (Storage Class) عمر، دامنه و پیوند (Linkage) متغیر یا تابع را تعیین می‌کند. کلاس‌های اصلی C عبارت‌اند از auto، register، static، extern و _Thread_local؛ در عمل static و extern بیشترین کاربرد را دارند.',
        points: [
            'auto: برای متغیرهای محلی پیش‌فرض است و نیازی به نوشتنش نیست؛ عمرش تا پایان بلوک است.',
            'register: پیشنهاد نگهداری متغیر در ثبات پردازنده بود؛ در C مدرن تقریباً بی‌اثر است و گرفتن آدرس متغیر register مجاز نیست.',
            'static محلی: متغیر فقط در همان بلوک دیده می‌شود اما مقدارش تا پایان برنامه حفظ می‌شود و یک بار مقداردهی اولیه می‌شود.',
            'static سراسری یا static تابع: پیوند داخلی دارد و فقط در همان فایل ترجمه قابل دسترسی است.',
            'extern: اعلان متغیر یا تابعی که در فایل دیگری تعریف شده است؛ تعریف واقعی فقط یک بار در یک فایل انجام می‌شود.',
            '_Thread_local (از C11): متغیر مخصوص هر نخ (Thread) است و در هر نخ مقدار جداگانه دارد.'
        ],
        table: {
            headers: ['کلاس', 'محل معمول', 'عمر', 'پیوند'],
            rows: [
                ['auto', 'متغیر محلی', 'بلوک', 'بدون پیوند'],
                ['register', 'متغیر محلی', 'بلوک', 'بدون پیوند'],
                ['static (محلی)', 'داخل تابع یا بلوک', 'کل برنامه', 'بدون پیوند'],
                ['static (سراسری)', 'بیرون توابع', 'کل برنامه', 'داخلی (همان فایل)'],
                ['extern', 'اعلان متغیر/تابع', 'بسته به تعریف', 'خارجی'],
                ['_Thread_local', 'سراسری یا static', 'کل عمر نخ', 'بسته به محل']
            ]
        },
        code: {
            caption: 'شمارندهٔ static و متغیر extern',
            lang: 'c',
            source: `#include <stdio.h>

int sharedCounter = 0;   /* تعریف سراسری با پیوند خارجی */

int nextId(void) {
    static int id = 0;   /* فقط یک بار مقداردهی می‌شود */
    return ++id;
}

void incrementShared(void) {
    extern int sharedCounter;  /* اعلان extern، تعریف تکراری نیست */
    sharedCounter++;
}

int main(void) {
    printf("%d %d %d\\n", nextId(), nextId(), nextId());

    incrementShared();
    incrementShared();
    printf("shared=%d\\n", sharedCounter);
    return 0;
}`
        },
        extra: {
            caption: 'توصیه‌های کاربردی',
            lang: 'text',
            source: `1) هر متغیر را در کوچک‌ترین دامنهٔ ممکن تعریف کنید.
2) برای وضعیت داخلی یک تابع از static محلی استفاده کنید.
3) توابع کمکی هر فایل را static کنید.
4) از متغیر سراسری قابل تغییر جز در موارد ضروری استفاده نکنید.
5) extern را فقط در هدرها برای اعلان چیزهایی که در .c تعریف شده‌اند به کار ببرید.`
        },
        tip: 'static محلی برای نگه‌داشتن وضعیت بین فراخوانی‌ها مناسب است اما آن را قابل پیش‌بینی و مستند نگه دارید؛ وضعیت پنهان در توابع می‌تواند تست و چندنخی‌سازی را سخت کند.'
    },
    {
        id: 'c-bitwise-operators',
        num: '67',
        title: 'C Bitwise Operators',
        group: 'C More Topics',
        summary: 'عملگرهای بیتی روی نمایش دودویی اعداد صحیح کار می‌کنند: & (و)، | (یا)، ^ (یای انحصاری)، ~ (نقیض) و عملگرهای شیفت << و >>. این عملگرها برای پرچم‌ها (Flags)، ماسک‌ها، فشرده‌سازی داده و برنامه‌نویسی سطح پایین استفاده می‌شوند.',
        points: [
            '& روی هر بیت AND می‌کند؛ برای پاک کردن بیت‌ها یا بررسی یک بیت با ماسک مفید است: (x & (1 << k)).',
            '| برای روشن کردن بیت‌ها: flags |= MASK؛ و ^ برای معکوس کردن بیت: flags ^= MASK.',
            '~ همهٔ بیت‌ها را معکوس می‌کند؛ روی نوع بدون علامت (unsigned) رفتار خواناتر و تعریف‌شده‌تری دارد.',
            'شیفت چپ x << n معادل ضرب در 2^n و شیفت راست x >> n معادل تقسیم بر 2^n است (برای اعداد بدون علامت).',
            'شیفت دادن به اندازه‌ای بزرگ‌تر یا مساوی عرض نوع یا شیفت منفی رفتار تعریف‌نشده دارد.',
            'برای پرچم‌ها از مقادیر توان دو استفاده کنید: 1 << 0، 1 << 1 و ... تا هر بیت یک ویژگی مستقل باشد.'
        ],
        table: {
            headers: ['عملگر', 'نام', 'نمونه', 'نتیجه (برای a=6=110, b=3=011)'],
            rows: [
                ['&', 'AND بیتی', 'a & b', '2 (010)'],
                ['|', 'OR بیتی', 'a | b', '7 (111)'],
                ['^', 'XOR بیتی', 'a ^ b', '5 (101)'],
                ['~', 'NOT بیتی', '~a', 'بیت‌ها معکوس'],
                ['<<', 'شیفت چپ', 'a << 1', '12 (1100)'],
                ['>>', 'شیفت راست', 'a >> 1', '3 (011)']
            ]
        },
        code: {
            caption: 'بررسی بیت‌ها و پرچم‌های اختیارات',
            lang: 'c',
            source: `#include <stdio.h>

#define READ    (1u << 0)
#define WRITE   (1u << 1)
#define EXECUTE (1u << 2)

void printBits(unsigned int value) {
    for (int bit = 7; bit >= 0; bit--) {
        putchar((value & (1u << bit)) ? '1' : '0');
    }
    putchar('\\n');
}

int main(void) {
    unsigned int flags = READ | WRITE;
    printf("flags: ");
    printBits(flags);

    flags |= EXECUTE;                 // روشن کردن بیت
    printf("READ allowed: %s\\n",
           (flags & READ) ? "yes" : "no");

    flags &= ~WRITE;                  // خاموش کردن بیت
    printf("WRITE allowed: %s\\n",
           (flags & WRITE) ? "yes" : "no");

    flags ^= EXECUTE;                 // معکوس کردن بیت
    printf("EXECUTE allowed: %s\\n",
           (flags & EXECUTE) ? "yes" : "no");
    return 0;
}`
        },
        extra: {
            caption: 'چرخاندن بیت‌ها یا شمارش بیت‌های روشن',
            lang: 'c',
            source: `#include <stdio.h>

int countSetBits(unsigned int value) {
    int count = 0;
    while (value != 0) {
        value &= value - 1;  // پاک کردن کم‌ارزش‌ترین بیت روشن
        count++;
    }
    return count;
}

int main(void) {
    unsigned int x = 0xB5u;  // 10110101 در مبنای دو
    printf("set bits: %d\\n", countSetBits(x));
    printf("x << 2 = %u\\n", x << 2);
    return 0;
}`
        },
        tip: 'برای بیت‌های پرچم از عدد صحیح بدون علامت (unsigned) استفاده کنید و همیشه اندازهٔ شیفت را بررسی کنید؛ شیفت روی نوع علامت‌دار می‌تواند به رفتار تعریف‌نشده منجر شود.'
    },
    {
        id: 'c-fixed-width-integers',
        num: '68',
        title: 'C Fixed-width Integers',
        group: 'C More Topics',
        summary: 'اندازهٔ int و long در C استاندارد ثابت نیست و به معماری وابسته است. هدر stdint.h نوع‌هایی با عرض دقیق مثل int8_t، int32_t و uint64_t تعریف می‌کند که برای ذخیرهٔ باینری، پروتکل‌های شبکه و محاسبات قابل حمل ضروری‌اند.',
        points: [
            'stdint.h: int8_t، int16_t، int32_t، int64_t برای اعداد علامت‌دار و uint8_t، uint16_t، uint32_t، uint64_t برای بدون علامت با عرض دقیق.',
            'حداقل‌ها و حداکثرها: INT8_MIN، INT32_MAX، UINT32_MAX، SIZE_MAX و ... در stdint.h تعریف شده‌اند.',
            'نوع‌های سریع و کمینه: int_fast32_t سریع‌ترین نوع حداقل ۳۲ بیتی و int_least32_t کوچک‌ترین نوع حداقل ۳۲ بیتی است.',
            'intptr_t و uintptr_t اندازه‌ای دارند که می‌تواند یک اشاره‌گر را در خود نگه دارد؛ برای تبدیل اشاره‌گر به عدد.',
            'چاپ اعداد با عرض ثابت: در inttypes.h ماکروهایی مثل PRId32، PRIu32، PRId64 و PRIu64 برای printf تعریف شده‌اند.',
            'uint8_t در واقع unsigned char است و چاپ آن با %u یا PRIu8 باید با تبدیل به unsigned int همراه باشد؛ در printf ارتقای نوع رخ می‌دهد.',
            'برای محاسبات معمولی روزمره int و long long کافی‌اند؛ نوع عرض ثابت را وقتی استفاده کنید که اندازهٔ دقیق مهم است.'
        ],
        table: {
            headers: ['نوع', 'عرض معمول', 'محدوده', 'قالب چاپ'],
            rows: [
                ['int8_t / uint8_t', '۸ بیت', '-128 تا 127 / 0 تا 255', 'PRId8 / PRIu8'],
                ['int16_t / uint16_t', '۱۶ بیت', '-32768 تا 32767 / 0 تا 65535', 'PRId16 / PRIu16'],
                ['int32_t / uint32_t', '۳۲ بیت', 'حدود ±2.1 میلیارد / 0 تا 4.29 میلیارد', 'PRId32 / PRIu32'],
                ['int64_t / uint64_t', '۶۴ بیت', 'حدود ±9.2e18 / 0 تا 1.84e19', 'PRId64 / PRIu64'],
                ['intptr_t / uintptr_t', 'اندازهٔ اشاره‌گر', '۰ تا حداکثر آدرس', 'PRIdPTR / PRIuPTR']
            ]
        },
        code: {
            caption: 'استفاده از stdint.h و inttypes.h',
            lang: 'c',
            source: `#include <stdio.h>
#include <stdint.h>
#include <inttypes.h>

int main(void) {
    int8_t temperature = -12;
    uint8_t flags = 200;
    int32_t count = 2000000000;
    uint64_t large = 9000000000000000000ULL;

    printf("temperature: %" PRId8 "\\n", temperature);
    printf("flags: %" PRIu8 "\\n", flags);
    printf("count: %" PRId32 "\\n", count);
    printf("large: %" PRIu64 "\\n", large);

    printf("sizes: int8=%zu int32=%zu int64=%zu\\n",
           sizeof(int8_t), sizeof(int32_t), sizeof(int64_t));
    printf("INT32_MAX = %" PRId32 "\\n", INT32_MAX);
    return 0;
}`
        },
        extra: {
            caption: 'بررسی تبدیل اشاره‌گر با uintptr_t',
            lang: 'c',
            source: `#include <stdio.h>
#include <stdint.h>
#include <inttypes.h>

int main(void) {
    int value = 42;
    int *ptr = &value;

    uintptr_t address = (uintptr_t) ptr;
    printf("value=%d address=0x%" PRIxPTR "\\n", value, address);
    return 0;
}`
        },
        tip: 'اندازهٔ int را در کدی که با فایل باینری، شبکه یا سخت‌افزار کار می‌کند فرض نکنید؛ از stdint.h و ماکروهای inttypes.h استفاده کنید تا کد روی معماری‌های مختلف درست کار کند.'
    },
    {
        id: 'c-command-line-args',
        num: '69',
        title: 'C Command-Line Args',
        group: 'C More Topics',
        summary: 'آرگومان‌های خط فرمان از طریق امضای main(int argc, char *argv[]) به برنامه می‌رسند. argc تعداد آرگومان‌ها (شامل نام برنامه) و argv آرایه‌ای از رشته‌هاست که argv[0] نام برنامه و بقیه آرگومان‌هاست.',
        points: [
            'argc حداقل 1 است چون argv[0] نام برنامه یا مسیر اجرای آن است؛ argc شامل خود نام برنامه هم می‌شود.',
            'argv یک آرایه از char* با اندازهٔ argc + 1 است و argv[argc] برابر NULL است.',
            'ورودی‌ها به‌صورت رشته می‌آیند؛ برای تبدیل عدد از strtol یا strtod با بررسی کامل خطاها استفاده کنید.',
            'پیش از دسترسی به argv[i] بررسی کنید که i < argc باشد؛ نبود آرگومان لازم را با پیام استفاده (Usage) و کد خروج غیرصفر گزارش دهید.',
            'در ویندوز فایل .exe را با نام برنامه و آرگومان‌ها اجرا کنید؛ در لینوکس و macOS با ./program آرگومان‌ها.',
            'برای آرگومان‌های اختیاری از الگوی --name value یا getopt در POSIX استفاده می‌شود.'
        ],
        code: {
            caption: 'جمع اعداد ارسال‌شده از خط فرمان',
            lang: 'c',
            source: `#include <stdio.h>
#include <stdlib.h>
#include <errno.h>
#include <limits.h>

int main(int argc, char *argv[]) {
    if (argc < 2) {
        fprintf(stderr, "Usage: %s number [number ...]\\n", argv[0]);
        return 1;
    }

    long sum = 0;
    for (int i = 1; i < argc; i++) {
        char *end = NULL;
        errno = 0;
        long value = strtol(argv[i], &end, 10);

        if (end == argv[i] || *end != '\\0' || errno == ERANGE) {
            fprintf(stderr, "Invalid number: %s\\n", argv[i]);
            return 1;
        }
        if ((value > 0 && sum > LONG_MAX - value) ||
            (value < 0 && sum < LONG_MIN - value)) {
            fprintf(stderr, "Sum overflow\\n");
            return 1;
        }
        sum += value;
    }

    printf("Sum: %ld\\n", sum);
    return 0;
}`
        },
        extra: {
            caption: 'اجرای برنامه در خط فرمان',
            lang: 'text',
            source: `$ gcc sum_args.c -o sum_args
$ ./sum_args 10 20 30
Sum: 60
$ ./sum_args
Usage: ./sum_args number [number ...]
$ ./sum_args 5 abc
Invalid number: abc`
        },
        tip: 'همیشه argc را بررسی کنید و ورودی‌های عددی خط فرمان را با strtol/strtod و بررسی endptr تبدیل کنید؛ نام برنامه در argv[0] معمولاً برای پیام Usage استفاده می‌شود.'
    }
);
