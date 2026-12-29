COURSE_LESSONS.push(
    {
        id: 'c-errors',
        num: '52',
        title: 'C Errors',
        group: 'C Errors and Debugging',
        summary: 'خطاها در C به سه دستهٔ اصلی تقسیم می‌شوند: خطای زمان کامپایل (نحو و نوع)، خطای زمان اجرا (مثل تقسیم بر صفر یا دسترسی نامعتبر) و خطای منطقی (برنامه اجرا می‌شود اما نتیجه غلط است). تشخیص نوع خطا اولین قدم برای رفع آن است.',
        points: [
            'خطای زمان کامپایل: کامپایلر به‌خاطر نحو اشتباه، متغیر تعریف‌نشده یا نوع ناسازگار برنامه را رد می‌کند؛ شمارهٔ خط و ستون را دقیق بخوانید.',
            'خطای پیوند (Linker): تابع یا متغیر اعلان شده اما تعریف نشده یا فایل منبع در دستور کامپایل نیامده است.',
            'خطای زمان اجرا: برنامه کامپایل می‌شود اما هنگام اجرا کرش می‌کند؛ مثل دسترسی به حافظهٔ نامعتبر، تقسیم بر صفر یا سرریز پشته.',
            'خطای منطقی: خروجی با انتظار فرق دارد بدون اینکه خطای سیستمی رخ دهد؛ مثل شرط اشتباه یا off-by-one در حلقه.',
            'هشدارها (Warnings) را جدی بگیرید؛ با gcc -Wall -Wextra -Werror می‌توانید هشدارها را به خطا تبدیل کنید.',
            'خطاهای رایج: فراموش‌کردن ; یا }، اشتباه‌گرفتن = با ==، استفاده از متغیر مقداردهی‌نشده و printf با مشخصهٔ اشتباه.'
        ],
        table: {
            headers: ['نوع خطا', 'مثال', 'زمان تشخیص'],
            rows: [
                ['نحو', 'فراموش‌کردن ;', 'کامپایل'],
                ['نوع', 'int x = "abc";', 'کامپایل'],
                ['پیوند', 'فراخوانی تابع تعریف‌نشده', 'پیوند'],
                ['زمان اجرا', 'تقسیم بر صفر یا دسترسی به NULL', 'اجرا'],
                ['منطقی', 'میانگین با تقسیم صحیح', 'تست و بررسی خروجی'],
                ['هشدار', 'مشخصهٔ %d برای double', 'کامپایل با -Wall']
            ]
        },
        code: {
            caption: 'بررسی خطای تقسیم بر صفر در زمان اجرا',
            lang: 'c',
            source: `#include <stdio.h>

int main(void) {
    int total = 10;
    int count = 0;

    if (count == 0) {
        fprintf(stderr, "Error: cannot divide by zero\\n");
        return 1;
    }

    printf("Average: %.2f\\n", (double) total / count);
    return 0;
}`
        },
        extra: {
            caption: 'نمونهٔ پیام خطای کامپایلر',
            lang: 'text',
            source: `$ gcc broken.c -o broken
broken.c: In function 'main':
broken.c:4:15: error: 'x' undeclared (first use in this function)
    4 |     printf("%d", x);
      |                   ^
broken.c:5:5: warning: implicit declaration of function 'foo'`
        },
        tip: 'اولین خطای کامپایلر را بخوانید و همان را اصلاح کنید؛ خطاهای بعدی ممکن است نتیجهٔ همان خطا باشند. برای خطاهای منطقی، ورودی و خروجی هر مرحله را با چاپ موقت بررسی کنید.'
    },
    {
        id: 'c-error-challenge',
        num: '53',
        title: 'C Error Challenge',
        group: 'C Errors and Debugging',
        summary: 'در این چالش یک برنامهٔ کوتاه برای محاسبهٔ میانگین نمرات چند خطای منطقی و مرزی دارد. ابتدا خطاها را پیدا کنید، سپس نسخهٔ درست را بنویسید و با ورودی‌های مختلف تست کنید.',
        steps: [
            'کد داده‌شده را بخوانید و خروجی مورد انتظار را برای آرایهٔ {10, 20, 30, 40} حساب کنید.',
            'خطاهای منطقی و مرزی را فهرست کنید: شروع حلقه، نوع تقسیم و تقسیم بر صفر.',
            'کد را اصلاح کنید و برای آرایهٔ خالی و یک‌عضوی هم تست کنید.',
            'کامپایل را با gcc -Wall -Wextra انجام دهید و هشدارها را برطرف کنید.'
        ],
        points: [
            'حلقه از i = 1 شروع می‌شود و اولین عنصر آرایه را نادیده می‌گیرد.',
            'اگر همهٔ نمرات صفر باشند، شرط if (max < scores[i]) درست عمل می‌کند اما در آرایهٔ خالی مقداردهی max از scores[0] خطاست.',
            'تقسیم sum / count بین دو int نتیجهٔ صحیح می‌دهد و بخش اعشار از دست می‌رود.',
            'باید تعداد عناصر صفر بررسی شود و در تابع از double استفاده شود.'
        ],
        code: {
            caption: 'نسخهٔ دارای خطای منطقی',
            lang: 'c',
            source: `#include <stdio.h>

int main(void) {
    int scores[] = {10, 20, 30, 40};
    int count = 4;
    int sum = 0;
    int max = scores[0];

    for (int i = 1; i <= count; i++) {
        sum += scores[i];       // شروع از ۱ و عبور از مرز آرایه
        if (scores[i] > max) {
            max = scores[i];
        }
    }

    double average = sum / count;  // تقسیم صحیح
    printf("sum=%d average=%.2f max=%d\\n", sum, average, max);
    return 0;
}`
        },
        extra: {
            caption: 'نسخهٔ اصلاح‌شده و امن',
            lang: 'c',
            source: `#include <stdio.h>

int main(void) {
    int scores[] = {10, 20, 30, 40};
    int count = (int) (sizeof(scores) / sizeof(scores[0]));

    if (count <= 0) {
        printf("No scores.\\n");
        return 0;
    }

    double sum = 0.0;
    int max = scores[0];
    for (int i = 0; i < count; i++) {
        sum += scores[i];
        if (scores[i] > max) {
            max = scores[i];
        }
    }

    printf("sum=%.0f average=%.2f max=%d\\n", sum, sum / count, max);
    return 0;
}`
        },
        tip: 'برای پیدا کردن خطاهای مرزی، برنامه را با آرایهٔ خالی، یک‌عضوی، همه‌صفر و مقادیر منفی تست کنید؛ بیشتر باگ‌ها در همین حالت‌ها ظاهر می‌شوند.'
    },
    {
        id: 'c-debugging',
        num: '54',
        title: 'C Debugging',
        group: 'C Errors and Debugging',
        summary: 'اشکال‌زدایی یعنی پیدا کردن علت رفتار نادرست برنامه. ابزارهای اصلی عبارت‌اند از چاپ موقت با printf، بررسی فرض‌ها با assert، اجرای گام‌به‌گام با دیباگر مثل gdb و فعال‌سازی AddressSanitizer برای خطاهای حافظه.',
        points: [
            'چاپ موقت: مقدار متغیرها و نقاط ورود به بلوک‌ها را با fprintf(stderr, ...) چاپ کنید؛ stderr با خروجی عادی قاطی نمی‌شود.',
            'assert(condition) در assert.h: اگر شرط غلط باشد برنامه با پیام فایل و شمارهٔ خط متوقف می‌شود؛ در نسخهٔ نهایی با NDEBUG غیرفعال می‌شود.',
            'gdb: اجرا با gcc -g و سپس gdb ./program؛ دستورهای break، run، next، step، print، backtrace و continue.',
            'سنیتایزرها: gcc -fsanitize=address,undefined خطاهای حافظه و رفتار تعریف‌نشده را گزارش می‌کنند.',
            'برای خطای کرش، با backtrace ببینید کدام تابع و خط باعث آن شده و ورودی آن را بررسی کنید.',
            'خطا را بازتولید کنید و یک فرضیه را در هر بار تغییر دهید؛ تغییرات موقت را بعد از رفع مشکل حذف کنید.'
        ],
        table: {
            headers: ['ابزار', 'کاربرد', 'نمونه'],
            rows: [
                ['printf / fprintf', 'بررسی مقدار متغیرها', 'fprintf(stderr, "i=%d\\n", i);'],
                ['assert', 'بررسی فرض درست‌بودن', 'assert(count > 0);'],
                ['gdb', 'اجرای گام‌به‌گام و breakpoint', 'gdb ./program'],
                ['AddressSanitizer', 'پیدا کردن سرریز و use-after-free', 'gcc -fsanitize=address -g'],
                ['UBSan', 'پیدا کردن رفتار تعریف‌نشده', 'gcc -fsanitize=undefined -g']
            ]
        },
        code: {
            caption: 'بررسی فرض‌ها با assert و چاپ اشکال‌زدایی',
            lang: 'c',
            source: `#include <stdio.h>
#include <assert.h>

double average(const int values[], int count) {
    assert(values != NULL);
    assert(count > 0);

    long sum = 0;
    for (int i = 0; i < count; i++) {
        sum += values[i];
    }
    return (double) sum / count;
}

int main(void) {
    int scores[] = {12, 18, 15};
    int n = 3;

    printf("n=%d\\n", n);
    double avg = average(scores, n);
    printf("average=%.2f\\n", avg);
    return 0;
}`
        },
        extra: {
            caption: 'دستورهای پرکاربرد gdb',
            lang: 'text',
            source: `$ gcc -g -Wall -Wextra program.c -o program
$ gdb ./program
(gdb) break main
(gdb) run
(gdb) next
(gdb) print n
(gdb) continue
(gdb) backtrace
(gdb) quit`
        },
        tip: 'برای خطاهای حافظه همیشه با AddressSanitizer کامپایل و اجرا کنید؛ این ابزار بسیاری از خطاهایی را که در اجرای معمولی بی‌صدا می‌مانند، دقیقاً در لحظهٔ وقوع گزارش می‌کند.'
    },
    {
        id: 'c-null',
        num: '55',
        title: 'C NULL',
        group: 'C Errors and Debugging',
        summary: 'NULL یک ثابت اشاره‌گر تهی است که نشان می‌دهد اشاره‌گر به هیچ شیء معتبری اشاره نمی‌کند. توابعی که حافظه یا شیء پیدا نمی‌کنند NULL برمی‌گردانند و برنامه باید پیش از هر دسترسی، اشاره‌گر را از نظر NULL بررسی کند.',
        points: [
            'NULL در stddef.h و stdio.h و stdlib.h تعریف شده و به اشاره‌گر تبدیل می‌شود؛ مقدارش معمولاً آدرس صفر است اما نباید به عدد صفر تکیه کرد.',
            'هرگز NULL را شمارش‌معکوس (Dereference) نکنید؛ *p یا p->field وقتی p == NULL باشد رفتار تعریف‌نشده و معمولاً کرش است.',
            'الگوی امن: if (p != NULL) { ... } یا if (!p) { return ...; } قبل از دسترسی.',
            'توابعی مثل malloc، fopen، strchr، strstr و localtime در صورت شکست NULL برمی‌گردانند.',
            'برگرداندن NULL از یک تابع برای «یافت نشد» رایج است؛ فراخواننده باید بررسی کند.',
            'free(NULL) امن است اما دسترسی به اعضای یک struct NULL مجاز نیست؛ برای مقداردهی اولیه اشاره‌گرها از NULL استفاده کنید.',
            'در C، فقط اشاره‌گر را با NULL مقایسه کنید؛ مقایسهٔ اشاره‌گر با عدد 0 هم به‌طور ضمنی NULL است اما NULL خواناتر است.'
        ],
        code: {
            caption: 'تابعی که NULL برمی‌گرداند و بررسی آن',
            lang: 'c',
            source: `#include <stdio.h>
#include <stddef.h>

int *findValue(int *arr, int count, int target) {
    for (int i = 0; i < count; i++) {
        if (arr[i] == target) {
            return &arr[i];
        }
    }
    return NULL;
}

int main(void) {
    int numbers[] = {4, 8, 15, 16, 23, 42};
    int *found = findValue(numbers, 6, 15);

    if (found != NULL) {
        printf("Found at index %ld with value %d\\n",
               (long) (found - numbers), *found);
    } else {
        printf("Not found\\n");
    }

    int *missing = findValue(numbers, 6, 99);
    if (missing == NULL) {
        printf("99 is not in the array.\\n");
    }
    return 0;
}`
        },
        extra: {
            caption: 'بررسی NULL برای خروجی fopen',
            lang: 'c',
            source: `#include <stdio.h>

int main(void) {
    FILE *file = fopen("missing.txt", "r");
    if (file == NULL) {
        fprintf(stderr, "Could not open file\\n");
        return 1;
    }

    fclose(file);
    return 0;
}`
        },
        tip: 'هر اشاره‌گری را هنگام تعریف NULL کنید و هر مقداری را که از توابع ممکن است NULL برگردانند فوراً بررسی کنید؛ یک دسترسی به NULL کافی است تا کل برنامه کرش کند.'
    },
    {
        id: 'c-error-handling',
        num: '56',
        title: 'C Error Handling',
        group: 'C Errors and Debugging',
        summary: 'C استثنا (Exception) ندارد؛ خطاها با مقدار برگشتی توابع، کد خروج (Exit Code)، متغیر global errno و تابع perror مدیریت می‌شوند. یک برنامهٔ خوب خطا را در محل وقوع تشخیص می‌دهد و به لایهٔ بالاتر گزارش می‌کند.',
        points: [
            'تابع‌ها معمولاً موفقیت/شکست را با return برمی‌گردانند: مقدار 0 برای موفقیت یا -1 برای خطا، یا NULL برای اشاره‌گر.',
            'errno در errno.h: وقتی تابع کتابخانه‌ای شکست بخورد مقدار errno را تنظیم می‌کند؛ پیش از فراخوانی آن را صفر کنید و بعد از شکست بررسی کنید.',
            'perror("message") پیام سیستم مربوط به errno را همراه متن شما در stderr چاپ می‌کند.',
            'strerror(errno) متن خطا را به‌صورت رشته برمی‌گرداند و می‌توانید آن را در پیام خودتان بگذارید.',
            'exit status: return 0; از main یا exit(EXIT_SUCCESS) موفقیت و EXIT_FAILURE خطا را نشان می‌دهد؛ اسکریپت‌ها و CI به این کد وابسته‌اند.',
            'از setjmp/longjmp برای مدیریت خطا در کد معمولی استفاده نکنید؛ پاک‌سازی منابع را سخت و کد را غیرقابل‌فهم می‌کند.',
            'در پروژه‌های بزرگ، کد خطای شماره‌دار یا enum تعریف کنید و هر تابع را ملزم کنید خطا را مستند و به بالا منتقل کند.'
        ],
        table: {
            headers: ['روش', 'کاربرد', 'نمونه'],
            rows: [
                ['return code', 'گزارش موفقیت/شکست', 'if (save() != 0) ...'],
                ['NULL pointer', 'یافت نشد یا تخصیص ناموفق', 'p = malloc(...); if (!p) ...'],
                ['errno', 'جزئیات خطای سیستمی', 'if (errno != 0) ...'],
                ['perror', 'چاپ پیام سیستم', 'perror("fopen");'],
                ['strerror', 'متن خطا در پیام سفارشی', 'fprintf(stderr, "%s\\n", strerror(errno));'],
                ['exit code', 'گزارش به سیستم‌عامل', 'return EXIT_FAILURE;']
            ]
        },
        code: {
            caption: 'مدیریت خطای fopen با perror و کد خروج',
            lang: 'c',
            source: `#include <stdio.h>
#include <stdlib.h>

int readFirstLine(const char *path, char *buffer, size_t size) {
    FILE *file = fopen(path, "r");
    if (file == NULL) {
        perror(path);
        return -1;
    }

    if (fgets(buffer, (int) size, file) == NULL) {
        fprintf(stderr, "File is empty or unreadable: %s\\n", path);
        fclose(file);
        return -1;
    }

    fclose(file);
    return 0;
}

int main(void) {
    char line[100];
    if (readFirstLine("data.txt", line, sizeof line) != 0) {
        return EXIT_FAILURE;
    }

    printf("First line: %s", line);
    return EXIT_SUCCESS;
}`
        },
        extra: {
            caption: 'بررسی errno پس از strtol',
            lang: 'c',
            source: `#include <stdio.h>
#include <stdlib.h>
#include <errno.h>

int main(void) {
    const char *text = "999999999999999999999999";
    char *end = NULL;

    errno = 0;
    long value = strtol(text, &end, 10);
    if (errno == ERANGE) {
        printf("Number is out of range\\n");
    } else if (end == text || *end != '\\0') {
        printf("Invalid number\\n");
    } else {
        printf("value = %ld\\n", value);
    }
    return 0;
}`
        },
        tip: 'هر خطای سیستمی را در همان لایه‌ای که رخ می‌دهد با perror یا strerror ثبت کنید و کد خروج غیرصفر برگردانید؛ این کار اشکال‌زدایی در خط فرمان و CI را بسیار ساده‌تر می‌کند.'
    },
    {
        id: 'c-input-validation',
        num: '57',
        title: 'C Input Validation',
        group: 'C Errors and Debugging',
        summary: 'ورودی کاربر را هرگز قابل اعتماد ندانید. با fgets یک خط کامل بخوانید، با strtol یا sscanf آن را به عدد تبدیل کنید و انتهای رشته، بازهٔ مجاز و خطاهای سرریز را بررسی کنید؛ در صورت خطا دوباره از کاربر بپرسید.',
        points: [
            'خواندن خط: fgets(buffer, sizeof buffer, stdin) از سرریز بافر جلوگیری می‌کند و خط جدید باقی‌مانده در ورودی را مدیریت می‌کند.',
            'تبدیل عدد: strtol(text, &end, 10) مقدار long می‌دهد و end به اولین کاراکتر تبدیل‌نشده اشاره می‌کند؛ خطای بازه را با errno == ERANGE تشخیص دهید.',
            'پایان رشته: بعد از حذف \\n، بررسی کنید که *end == \\0 باشد تا ورودی‌هایی مثل "12abc" رد شوند.',
            'بازه: پس از تبدیل، مقدار را بین min و max بررسی کنید.',
            'ورودی رشته‌ای: طول را با strcspn یا strlen بررسی و کاراکترهای مجاز را فیلتر کنید؛ برای نام فاصله مجاز است اما برای شناسه نه.',
            'در حلقهٔ retry، در صورت خطا ورودی اضافی را پاک و دوباره درخواست کنید؛ scanf را با fgets مخلوط نکنید مگر خط جدید را مدیریت کنید.'
        ],
        code: {
            caption: 'خواندن عدد صحیح معتبر از کاربر با fgets و strtol',
            lang: 'c',
            source: `#include <stdio.h>
#include <stdlib.h>
#include <errno.h>
#include <string.h>
#include <limits.h>

int readIntInRange(const char *prompt, int min, int max, int *out) {
    char line[100];

    for (;;) {
        printf("%s (%d-%d): ", prompt, min, max);
        if (fgets(line, sizeof line, stdin) == NULL) {
            return 0;
        }
        line[strcspn(line, "\\n")] = '\\0';

        errno = 0;
        char *end = NULL;
        long value = strtol(line, &end, 10);

        if (end == line || *end != '\\0' || errno == ERANGE ||
            value < min || value > max) {
            printf("Invalid value. Please try again.\\n");
            continue;
        }

        *out = (int) value;
        return 1;
    }
}

int main(void) {
    int age;
    if (!readIntInRange("Enter your age", 1, 120, &age)) {
        return 1;
    }
    printf("Age accepted: %d\\n", age);
    return 0;
}`
        },
        extra: {
            caption: 'نمونهٔ اجرای برنامه',
            lang: 'text',
            source: `Enter your age (1-120): abc
Invalid value. Please try again.
Enter your age (1-120): 12abc
Invalid value. Please try again.
Enter your age (1-120): 200
Invalid value. Please try again.
Enter your age (1-120): 25
Age accepted: 25`
        },
        tip: 'هیچ‌وقت به scanf("%d") برای ورودی کاربر اعتماد نکنید؛ اگر ورودی غیرعددی باشد، کاراکتر در بافر می‌ماند و خواندن‌های بعدی را خراب می‌کند. الگوی fgets + strtol را به‌صورت یک تابع کمکی در پروژه‌هایتان تکرار کنید.'
    }
);
