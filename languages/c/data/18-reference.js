COURSE_LESSONS.push(
    {
        id: 'c-reference',
        num: '121',
        title: 'C Reference',
        group: 'C Reference',
        summary: 'این درس یک مرجع سریع از ساختار پایهٔ برنامهٔ C، مشخصه‌های قالب printf و scanf، دنباله‌های فرار رشته‌ها، هدرهای استاندارد و دستورهای کامپایل ارائه می‌کند تا هنگام کدنویسی به‌سرعت به آن مراجعه کنید.',
        points: [
            'ساختار برنامه: include هدرها، تعریف توابع کمکی، تابع main با return 0 در پایان.',
            'هر دستور با ; تمام می‌شود و بلوک‌ها داخل { } قرار می‌گیرند؛ C به بزرگی و کوچکی حروف حساس است.',
            'کامپایل استاندارد: gcc -std=c17 -Wall -Wextra -Wpedantic program.c -o program؛ در لینوکس برای math.h پرچم -lm را اضافه کنید.',
            'کد خروج main: صفر یعنی موفقیت و مقدار غیرصفر یعنی خطا؛ مقدار خروجی با $? در شل قابل بررسی است.',
            'برای دیدن هشدارهای بیشتر و خطاهای حافظه از -fsanitize=address,undefined در GCC/Clang استفاده کنید.',
            'همیشه هدرهای استفاده‌شده را include کنید و از توابع منسوخ مثل gets استفاده نکنید.'
        ],
        table: {
            headers: ['مشخصه', 'نوع', 'مثال'],
            rows: [
                ['%d / %i', 'int (اعشاری)', 'printf("%d", 42)'],
                ['%u / %x / %o', 'unsigned (اعشاری/هگز/هشت)', 'printf("%x", 255)'],
                ['%ld / %lld', 'long / long long', 'printf("%lld", 123LL)'],
                ['%zu', 'size_t', 'printf("%zu", sizeof(int))'],
                ['%f / %.2f', 'double / float (تعداد اعشار)', 'printf("%.2f", 3.1415)'],
                ['%e / %g', 'نمایش علمی / کوتاه اعشاری', 'printf("%e", 1234.5)'],
                ['%c', 'char', 'printf("%c", 65)'],
                ['%s', 'رشته (char *)', 'printf("%s", "Hello")'],
                ['%p', 'اشاره‌گر', 'printf("%p", (void *) &x)'],
                ['%%, %%n', 'درصد / شمارش کاراکترها', 'printf("100%%")']
            ]
        },
        code: {
            caption: 'قالب پایه و چند مشخصهٔ قالب',
            lang: 'c',
            source: `#include <stdio.h>

int main(void) {
    int count = 7;
    double ratio = 0.756;
    const char *name = "C";

    printf("name=%s count=%d ratio=%.2f\\n", name, count, ratio);
    printf("percent=100%%\\n");
    printf("sizes: int=%zu double=%zu pointer=%zu\\n",
           sizeof(int), sizeof(double), sizeof(void *));
    return 0;
}`
        },
        extra: {
            caption: 'دنباله‌های فرار رایج در رشته‌ها',
            lang: 'text',
            source: `\\n   خط جدید
\\t   تب
\\"   علامت نقل‌قول
\\'   آپاستروف
\\\\   خود بک‌اسلش
\\0   کاراکتر تهی (پایان رشته)
\\x41 کاراکتر با کد هگز (A)
\\101 کاراکتر با کد هشت (A)`
        },
        tip: 'این صفحه را هنگام کدنویسی کنار خود نگه دارید؛ مراجعهٔ سریع به مشخصه‌های قالب و دستورهای کامپایل از حدس‌زدن و خطاهای وقت‌گیر جلوگیری می‌کند.'
    },
    {
        id: 'c-keywords',
        num: '122',
        title: 'C Keywords',
        group: 'C Reference',
        summary: 'کلمات کلیدی (Keywords) شناسه‌های رزروشده‌ای هستند که معنای خاصی در زبان C دارند و نمی‌توانید از آن‌ها به‌عنوان نام متغیر، تابع یا نوع تعریف‌شده استفاده کنید. تعداد آن‌ها محدود است و در استانداردهای C99، C11 و C23 چند کلمه اضافه شده است.',
        points: [
            'کلمات کلیدی به دسته‌های نوع داده، کنترل جریان، کلاس ذخیره‌سازی، ساختارها و کلمات اختصاصی تقسیم می‌شوند.',
            'C99 کلماتی مثل inline، restrict، _Bool، _Complex و _Imaginary را افزود.',
            'C11 کلماتی مثل _Static_assert، _Generic، _Atomic، _Alignas، _Alignof، _Noreturn و _Thread_local را اضافه کرد.',
            'C23 نام‌های رایج‌تر مثل bool، true، false، nullptr، constexpr، typeof و static_assert را به زبان اضافه کرد.',
            'نام‌هایی که با دو زیرخط یا زیرخط و حرف بزرگ شروع می‌شوند (مثل __foo یا _Bar) برای پیاده‌سازی رزرو شده‌اند و نباید در کد خودتان استفاده کنید.',
            'اگر از کلمهٔ کلیدی به‌عنوان نام متغیر استفاده کنید کامپایلر خطای نحو می‌دهد.'
        ],
        table: {
            headers: ['دسته', 'کلمات کلیدی'],
            rows: [
                ['نوع‌های پایه', 'void, char, short, int, long, float, double, signed, unsigned, _Bool'],
                ['نوع‌های مرکب', 'struct, union, enum, typedef'],
                ['کنترل جریان', 'if, else, switch, case, default, for, while, do, break, continue, return, goto'],
                ['ذخیره‌سازی و پیوند', 'auto, register, static, extern, _Thread_local'],
                ['کیفیت‌دهنده‌ها', 'const, volatile, restrict, _Atomic'],
                ['سایر', 'sizeof, inline, _Alignas, _Alignof, _Generic, _Noreturn, _Static_assert'],
                ['افزوده‌های C23', 'bool, true, false, nullptr, constexpr, typeof, static_assert, thread_local']
            ]
        },
        code: {
            caption: 'استفادهٔ درست از چند کلمهٔ کلیدی',
            lang: 'c',
            source: `#include <stdio.h>
#include <stdbool.h>

typedef struct {
    int id;
    const char *name;
} Item;

static bool isValid(const Item *item) {
    return item != NULL && item->id > 0;
}

int main(void) {
    Item item = {1, "Pen"};

    if (isValid(&item)) {
        printf("Item %d: %s (size=%zu)\\n",
               item.id, item.name, sizeof(Item));
    }

    for (int i = 0; i < 3; i++) {
        if (i == 1) {
            continue;
        }
        printf("%d ", i);
    }
    printf("\\n");
    return 0;
}`
        },
        extra: {
            caption: 'نام‌گذاری درست و غلط',
            lang: 'text',
            source: `درست:   int total;   int maxValue;   char *name;
غلط:    int for;     int return;     int sizeof;
رزرو:   __myVar      _LeadingUpper  (برای پیاده‌سازی و کتابخانه رزرو شده‌اند)`
        },
        tip: 'کامپایلر کلماتی را که به‌عنوان نام متغیر انتخاب می‌کنید با کلمات کلیدی اشتباه می‌گیرد؛ برای جلوگیری از خطا، نام‌های توصیفی و غیر از کلمات رزروشده انتخاب کنید.'
    },
    {
        id: 'c-stdio-h',
        num: '123',
        title: 'C <stdio.h>',
        group: 'C Reference',
        summary: 'هدر stdio.h توابع ورودی و خروجی استاندارد C را فراهم می‌کند: چاپ روی صفحه، خواندن از ورودی، کار با فایل‌ها و قالب‌بندی رشته‌ها. نوع FILE و جریان‌های stdin، stdout و stderr در همین هدر تعریف شده‌اند.',
        points: [
            'جریان‌های استاندارد: stdin (ورودی)، stdout (خروجی عادی) و stderr (خطا) به‌صورت خودکار باز هستند.',
            'چاپ: printf، fprintf، sprintf، snprintf؛ نسخهٔ snprintf اندازهٔ بافر را می‌گیرد و از سرریز جلوگیری می‌کند.',
            'خواندن: scanf، fscanf، sscanf، fgets، fgetc، getchar؛ فاصله و برگشتی‌ها را همیشه بررسی کنید.',
            'فایل: fopen، fclose، fread، fwrite، fseek، ftell، rewind، feof، ferror، perror و fflush.',
            'مقدار برگشتی توابع ورودی تعداد آیتم‌های موفق یا EOF است؛ NULL بودن fgets یا fopen نشانهٔ خطا یا پایان است.',
            'ماکروهای مهم: NULL، EOF، SEEK_SET، SEEK_CUR، SEEK_END، FOPEN_MAX و BUFSIZ.'
        ],
        table: {
            headers: ['تابع', 'کار', 'نکته'],
            rows: [
                ['printf / fprintf', 'چاپ قالب‌بندی‌شده', 'stdout یا فایل مشخص'],
                ['sprintf / snprintf', 'نوشتن در بافر رشته‌ای', 'snprintf اندازه را می‌گیرد'],
                ['scanf / fscanf', 'خواندن قالب‌بندی‌شده', 'مقدار برگشتی و آدرس را بررسی کنید'],
                ['sscanf', 'تجزیهٔ یک رشته', 'برای اعتبارسنجی ورودی'],
                ['fgets', 'خواندن یک خط', '\\n را نگه می‌دارد و NULL در خطا/پایان'],
                ['fgetc / getchar', 'خواندن یک کاراکتر', 'خروجی را int بگیرید تا با EOF مقایسه شود'],
                ['fputs / fputc', 'نوشتن رشته/کاراکتر', 'در خطا مقدار منفی برمی‌گردانند'],
                ['fread / fwrite', 'خواندن/نوشتن باینری', 'تعداد عناصر را بررسی کنید'],
                ['fopen / fclose', 'باز و بستن فایل', 'NULL و خطای بستن را بررسی کنید'],
                ['fseek / ftell / rewind', 'جابه‌جایی مکان فایل', 'SEEK_SET/CUR/END'],
                ['feof / ferror', 'بررسی پایان و خطا', 'فقط بعد از تلاش خواندن معتبرند'],
                ['perror / remove / rename', 'گزارش خطا، حذف، تغییر نام', 'پرکاربرد برای فایل‌ها']
            ]
        },
        code: {
            caption: 'قالب‌بندی و تجزیهٔ رشته با snprintf و sscanf',
            lang: 'c',
            source: `#include <stdio.h>

int main(void) {
    char buffer[64];
    int written = snprintf(buffer, sizeof buffer, "score=%d ratio=%.2f", 85, 0.75);

    if (written < 0 || (size_t) written >= sizeof buffer) {
        printf("Buffer too small\\n");
        return 1;
    }
    printf("built: %s\\n", buffer);

    int score = 0;
    double ratio = 0.0;
    if (sscanf(buffer, "score=%d ratio=%lf", &score, &ratio) == 2) {
        printf("parsed: score=%d ratio=%.2f\\n", score, ratio);
    } else {
        printf("parse failed\\n");
    }
    return 0;
}`
        },
        extra: {
            caption: 'خروجی مورد انتظار',
            lang: 'text',
            source: `built: score=85 ratio=0.75
parsed: score=85 ratio=0.75`
        },
        tip: 'برای چاپ خطا همیشه از stderr یا fprintf(stderr, ...) استفاده کنید تا خروجی عادی برنامه با پیام‌های خطا قاطی نشود؛ در خواندن رشته به‌جای gets از fgets استفاده کنید.'
    },
    {
        id: 'c-stdlib-h',
        num: '124',
        title: 'C <stdlib.h>',
        group: 'C Reference',
        summary: 'هدر stdlib.h توابع عمومی C را برای تخصیص حافظه، تبدیل رشته به عدد، اعداد تصادفی، خروج از برنامه، جستجو/مرتب‌سازی و عملیات محیطی فراهم می‌کند. malloc، free، qsort و strtol از مهم‌ترین اعضای آن هستند.',
        points: [
            'حافظه: malloc، calloc، realloc، free و aligned_alloc (C11)؛ همیشه NULL بودن را بررسی کنید.',
            'تبدیل رشته به عدد: atoi و atol ساده‌اند اما خطا را گزارش نمی‌کنند؛ strtol، strtoll، strtoul و strtod با endptr و errno امن‌ترند.',
            'تبدیل عدد به رشته معمولاً با snprintf یا sprintf انجام می‌شود.',
            'اعداد تصادفی: rand، srand و ثابت RAND_MAX؛ برای امنیت مناسب نیستند.',
            'عملیات ریاضی صحیح: abs، labs، llabs، div، ldiv و llabs؛ خارج‌قسمت را با تابع div به‌صورت struct برمی‌گرداند.',
            'جستجو و مرتب‌سازی: qsort و bsearch با تابع مقایسه.',
            'کنترل برنامه و محیط: exit، abort، atexit، system، getenv و کدهای EXIT_SUCCESS و EXIT_FAILURE.'
        ],
        table: {
            headers: ['دسته', 'تابع / ثابت', 'کار'],
            rows: [
                ['حافظه', 'malloc, calloc, realloc, free', 'تخصیص و آزادسازی heap'],
                ['تبدیل امن', 'strtol, strtoll, strtoul, strtod', 'تبدیل با تشخیص خطا'],
                ['تبدیل ساده', 'atoi, atol, atoll, atof', 'بدون گزارش خطا'],
                ['تصادفی', 'rand, srand, RAND_MAX', 'اعداد شبه‌تصادفی'],
                ['اعداد صحیح', 'abs, labs, llabs, div', 'قدر مطلق و تقسیم صحیح'],
                ['مرتب‌سازی/جستجو', 'qsort, bsearch', 'با تابع مقایسه'],
                ['خروج و محیط', 'exit, abort, atexit, getenv, system', 'کنترل برنامه و سیستم'],
                ['ثابت‌ها', 'EXIT_SUCCESS, EXIT_FAILURE, NULL', 'کدهای استاندارد']
            ]
        },
        code: {
            caption: 'تخصیص حافظه، تبدیل عدد و مرتب‌سازی',
            lang: 'c',
            source: `#include <stdio.h>
#include <stdlib.h>
#include <errno.h>

int compare(const void *a, const void *b) {
    int x = *(const int *) a;
    int y = *(const int *) b;
    return (x > y) - (x < y);
}

int main(void) {
    const char *text = "1234xyz";
    char *end = NULL;
    errno = 0;
    long value = strtol(text, &end, 10);
    printf("value=%ld rest=%s\\n", value, end);

    int count = 4;
    int *values = malloc((size_t) count * sizeof *values);
    if (values == NULL) {
        perror("malloc");
        return EXIT_FAILURE;
    }
    values[0] = 40; values[1] = 10; values[2] = 30; values[3] = 20;

    qsort(values, (size_t) count, sizeof *values, compare);
    for (int i = 0; i < count; i++) {
        printf("%d ", values[i]);
    }
    printf("\\n");

    free(values);
    return EXIT_SUCCESS;
}`
        },
        extra: {
            caption: 'خروجی مورد انتظار',
            lang: 'text',
            source: `value=1234 rest=xyz
10 20 30 40`
        },
        tip: 'از atoi برای ورودی کاربر استفاده نکنید چون خطا و سرریز را تشخیص نمی‌دهد؛ الگوی strtol + endptr + errno را به کار ببرید و نتیجهٔ malloc را همیشه بررسی کنید.'
    },
    {
        id: 'c-string-h',
        num: '125',
        title: 'C <string.h>',
        group: 'C Reference',
        summary: 'هدر string.h توابع کار با رشته‌های پایان‌یافته با \\0 و حافظهٔ خام را ارائه می‌کند: طول، کپی، الحاق، مقایسه، جستجو، تقسیم و عملیات بایتی مثل memcpy و memset.',
        points: [
            'طول و کپی: strlen، strcpy، strncpy، strcat، strncat؛ strncpy تضمین نمی‌کند رشته با \\0 تمام شود.',
            'مقایسه: strcmp و strncmp مقدار صفر برای برابری برمی‌گردانند؛ برای مقایسهٔ بدون حساسیت به بزرگی/کوچکی باید کاراکترها را به lowercase تبدیل کنید.',
            'جستجو: strchr (اولین کاراکتر)، strrchr (آخرین کاراکتر) و strstr (زیررشته)؛ در صورت نبود NULL برمی‌گردانند.',
            'تقسیم و طول: strtok (تغییردهنده و غیرقابل‌استفاده در چندنخی)، strspn، strcspn و strpbrk.',
            'حافظهٔ خام: memcpy (بدون هم‌پوشانی)، memmove (با هم‌پوشانی امن)، memcmp، memset، memchr.',
            'توابع رشتهٔ امن‌تر مثل snprintf، strncat و strlcpy جایگزین‌های بهتری برای جلوگیری از سرریز هستند؛ strlcpy در استاندارد C نیست و در BSD و برخی کتابخانه‌ها موجود است.'
        ],
        table: {
            headers: ['تابع', 'کار', 'نکته'],
            rows: [
                ['strlen(s)', 'طول رشته', 'بدون \\0'],
                ['strcpy(dst, src)', 'کپی کامل', 'بافر کافی لازم است'],
                ['strncpy(dst, src, n)', 'کپی حداکثر n کاراکتر', 'ممکن است \\0 نگذارد'],
                ['strcat / strncat', 'الحاق', 'جا برای \\0 باقی بماند'],
                ['strcmp / strncmp', 'مقایسه', '0 یعنی برابر'],
                ['strchr / strrchr / strstr', 'جستجوی کاراکتر/زیررشته', 'در نبود NULL'],
                ['strtok', 'تقسیم با جداکننده', 'رشته را تغییر می‌دهد'],
                ['strcspn(s, set)', 'طول پیشوند بدون کاراکترهای set', 'برای حذف \\n مفید'],
                ['memcpy / memmove', 'کپی حافظه', 'memmove برای هم‌پوشانی'],
                ['memcmp', 'مقایسهٔ بایت‌ها', 'برای داده‌های باینری'],
                ['memset / memchr', 'پر کردن/جستجوی بایت', 'مقدار int به unsigned char تبدیل می‌شود']
            ]
        },
        code: {
            caption: 'کپی، الحاق، مقایسه و جستجو در رشته',
            lang: 'c',
            source: `#include <stdio.h>
#include <string.h>

int main(void) {
    char text[64];
    strcpy(text, "Hello");
    strcat(text, " World");

    printf("text: %s\\n", text);
    printf("length: %zu\\n", strlen(text));
    printf("compare: %s\\n", strcmp("abc", "abd") < 0 ? "abc < abd" : "abc >= abd");
    printf("find 'W': %s\\n", strchr(text, 'W'));
    printf("find \\"World\\": %s\\n", strstr(text, "World"));

    char copy[32];
    snprintf(copy, sizeof copy, "%s", "safe copy");
    printf("copy: %s\\n", copy);
    return 0;
}`
        },
        extra: {
            caption: 'خروجی مورد انتظار',
            lang: 'text',
            source: `text: Hello World
length: 11
compare: abc < abd
find 'W': World
find "World": World
copy: safe copy`
        },
        tip: 'برای کپی امن‌تر از snprintf یا strncat همراه با محاسبهٔ دقیق فضای باقی‌مانده استفاده کنید؛ strncpy اگر طول src بزرگ‌تر از n باشد کاراکتر \\0 را در dst قرار نمی‌دهد.'
    },
    {
        id: 'c-math-h',
        num: '126',
        title: 'C <math.h>',
        group: 'C Reference',
        summary: 'هدر math.h توابع ریاضی برای اعداد اعشاری را ارائه می‌کند: جذر، توان، لگاریتم، توابع مثلثاتی، گرد کردن و قدر مطلق. اکثر این توابع double می‌گیرند و double برمی‌گردانند و نسخه‌های float و long double هم دارند.',
        points: [
            'جذر و توان: sqrt، cbrt، pow، exp، exp2، hypot.',
            'لگاریتم: log (طبیعی)، log10، log2.',
            'مثلثات: sin، cos، tan، asin، acos، atan، atan2 با رادیان؛ تبدیل درجه به رادیان: degree * (M_PI / 180) اما M_PI غیراستاندارد است.',
            'گرد کردن: ceil، floor، round، trunc، rint و lround؛ fmod باقیماندهٔ اعشاری است.',
            'قدر مطلق: fabs برای double، fabsf برای float؛ abs در stdlib.h برای int است.',
            'مقدارهای خاص: NAN، INFINITY و بررسی با isnan، isinf، isfinite؛ توابع fpclassify دقت بیشتری می‌دهند.',
            'در لینوکس با gcc برای لینک توابع ریاضی پرچم -lm لازم است و خطای دامنه با errno = EDOM قابل تشخیص است.'
        ],
        table: {
            headers: ['تابع', 'کار', 'نمونه'],
            rows: [
                ['sqrt(x)', 'جذر', 'sqrt(16) = 4'],
                ['cbrt(x)', 'ریشهٔ سوم', 'cbrt(27) = 3'],
                ['pow(x, y)', 'توان', 'pow(2, 3) = 8'],
                ['fabs(x)', 'قدر مطلق اعشاری', 'fabs(-2.5) = 2.5'],
                ['ceil / floor', 'گرد به بالا / پایین', 'ceil(2.1) = 3، floor(2.9) = 2'],
                ['round / trunc', 'نزدیک‌ترین / حذف اعشار', 'round(2.5) = 3، trunc(2.9) = 2'],
                ['fmod(x, y)', 'باقیماندهٔ اعشاری', 'fmod(7.5, 2) = 1.5'],
                ['sin / cos / tan', 'توابع مثلثاتی (رادیان)', 'sin(0) = 0'],
                ['log / log10', 'لگاریتم طبیعی / مبنای ۱۰', 'log10(1000) = 3'],
                ['hypot(x, y)', 'sqrt(x*x + y*y) بدون سرریز', 'hypot(3, 4) = 5']
            ]
        },
        code: {
            caption: 'استفاده از توابع ریاضی',
            lang: 'c',
            source: `#include <stdio.h>
#include <math.h>

int main(void) {
    printf("sqrt(2)       = %.4f\\n", sqrt(2.0));
    printf("pow(3, 4)     = %.1f\\n", pow(3.0, 4.0));
    printf("fabs(-7.5)    = %.1f\\n", fabs(-7.5));
    printf("ceil(2.1)     = %.0f\\n", ceil(2.1));
    printf("floor(2.9)    = %.0f\\n", floor(2.9));
    printf("round(2.5)    = %.0f\\n", round(2.5));
    printf("fmod(7.5, 2)  = %.1f\\n", fmod(7.5, 2.0));
    printf("hypot(3, 4)   = %.1f\\n", hypot(3.0, 4.0));
    printf("log10(1000)   = %.1f\\n", log10(1000.0));
    return 0;
}`
        },
        extra: {
            caption: 'خروجی مورد انتظار',
            lang: 'text',
            source: `sqrt(2)       = 1.4142
pow(3, 4)     = 81.0
fabs(-7.5)    = 7.5
ceil(2.1)     = 3
floor(2.9)    = 2
round(2.5)    = 3
fmod(7.5, 2)  = 1.5
hypot(3, 4)   = 5.0
log10(1000)   = 3.0`
        },
        tip: 'ورودی توابع لگاریتمی باید مثبت و ورودی sqrt غیرمنفی باشد؛ برای مقایسهٔ اعداد اعشاری به‌جای == از fabs(a - b) < 1e-9 استفاده کنید و در لینوکس پرچم -lm را فراموش نکنید.'
    },
    {
        id: 'c-ctype-h',
        num: '127',
        title: 'C <ctype.h>',
        group: 'C Reference',
        summary: 'هدر ctype.h توابع دسته‌بندی و تبدیل کاراکترها را فراهم می‌کند: تشخیص حرف، رقم، فاصله، حروف بزرگ و کوچک و تبدیل بین آن‌ها. این توابع روی int کار می‌کنند و برای کاراکترهای ASCII و بسته به locale رفتار می‌کنند.',
        points: [
            'تشخیص: isalpha، isdigit، isalnum، isspace، isblank، ispunct، isprint، isgraph، iscntrl، isxdigit.',
            'حروف بزرگ و کوچک: isupper، islower، toupper، tolower.',
            'ورودی توابع ctype باید قابل نمایش به‌صورت unsigned char یا برابر EOF باشد؛ کاراکتر char را به unsigned char تبدیل کنید تا برای بایت‌های منفی رفتار تعریف‌نشده رخ ندهد.',
            'خروجی توابع دسته‌بندی فقط صفر یا غیرصفر است و نباید مقدار دقیق آن را 1 فرض کرد.',
            'toupper و tolower فقط روی حروف الفبای انگلیسی اثر دارند و برای متن فارسی یا UTF-8 قابل استفاده نیستند.',
            'این توابع به locale وابسته‌اند؛ با setlocale(LC_CTYPE, ...) می‌توان رفتار را تغییر داد اما پیش‌فرض «C» است.'
        ],
        table: {
            headers: ['تابع', 'بررسی می‌کند', 'مثال true'],
            rows: [
                ['isalpha(c)', 'حرف الفبا', '\'a\'، \'Z\''],
                ['isdigit(c)', 'رقم 0 تا 9', '\'7\''],
                ['isalnum(c)', 'حرف یا رقم', '\'a\'، \'9\''],
                ['isspace(c)', 'فاصله، تب، خط جدید و ...', '\' \'، \'\\n\''],
                ['isblank(c)', 'فاصله یا تب', '\' \'، \'\\t\''],
                ['isupper / islower', 'حرف بزرگ / کوچک', '\'A\' / \'a\''],
                ['ispunct(c)', 'علامت نگارشی', '\',\'، \'!\''],
                ['isprint / isgraph', 'قابل چاپ / قابل چاپ بدون فاصله', '\'a\' / \'!\''],
                ['iscntrl(c)', 'کاراکتر کنترلی', '\'\\n\''],
                ['isxdigit(c)', 'رقم هگزادسیمال', '\'F\''],
                ['toupper / tolower', 'تبدیل حرف', '\'a\' به \'A\' / برعکس']
            ]
        },
        code: {
            caption: 'دسته‌بندی کاراکترهای یک رشته',
            lang: 'c',
            source: `#include <stdio.h>
#include <ctype.h>

int main(void) {
    const char *text = "Hello C 2024!";
    int letters = 0, digits = 0, spaces = 0, upper = 0, lower = 0;

    for (int i = 0; text[i] != '\\0'; i++) {
        unsigned char ch = (unsigned char) text[i];
        if (isalpha(ch)) letters++;
        if (isdigit(ch)) digits++;
        if (isspace(ch)) spaces++;
        if (isupper(ch)) upper++;
        if (islower(ch)) lower++;
    }

    printf("letters=%d digits=%d spaces=%d\\n", letters, digits, spaces);
    printf("upper=%d lower=%d\\n", upper, lower);
    printf("upper text: ");
    for (int i = 0; text[i] != '\\0'; i++) {
        putchar(toupper((unsigned char) text[i]));
    }
    putchar('\\n');
    return 0;
}`
        },
        extra: {
            caption: 'خروجی مورد انتظار',
            lang: 'text',
            source: `letters=6 digits=4 spaces=2
upper=2 lower=4
upper text: HELLO C 2024!`
        },
        tip: 'همیشه پیش از فراخوانی توابع ctype کاراکتر را به unsigned char تبدیل کنید؛ اگر char علامت‌دار باشد و کاراکتر کد منفی داشته باشد، آرگومان منفی به جز EOF رفتار تعریف‌نشده ایجاد می‌کند.'
    },
    {
        id: 'c-time-h',
        num: '128',
        title: 'C <time.h>',
        group: 'C Reference',
        summary: 'هدر time.h انواع و توابع کار با تاریخ، زمان و اندازه‌گیری زمان پردازش را ارائه می‌کند. time_t لحظهٔ زمانی، struct tm اجزای تقویمی و clock_t زمان پردازنده را نمایش می‌دهد.',
        points: [
            'انواع: time_t (زمان تقویمی)، clock_t (زمان پردازنده)، struct tm و size_t.',
            'زمان جاری: time(NULL) مقدار time_t را برمی‌گرداند؛ localtime و gmtime آن را به struct tm تبدیل می‌کنند.',
            'قالب‌بندی: strftime با کدهایی مثل %Y (سال چهاررقمی)، %m (ماه)، %d (روز)، %H:%M:%S و %A (نام روز) تاریخ را در بافر می‌نویسد.',
            'تبدیل معکوس: mktime(&tm) زمان محلی struct tm را به time_t تبدیل می‌کند و مقادیر خارج محدوده را نرمال می‌کند.',
            'اندازه‌گیری فاصله: difftime(t2, t1) بر حسب ثانیهٔ اعشاری و clock() / CLOCKS_PER_SEC زمان CPU.',
            'توابع قدیمی asctime و ctime رشته‌های ثابت برمی‌گردانند و thread-safe نیستند؛ strftime گزینهٔ بهتر و قابل کنترل‌تری است.',
            'مبدأ time_t معمولاً اول ژانویهٔ ۱۹۷۰ (Epoch) است اما جزئیات پیاده‌سازی و منطقهٔ زمانی می‌تواند متفاوت باشد.'
        ],
        table: {
            headers: ['عضو struct tm', 'معنی', 'محدوده'],
            rows: [
                ['tm_year', 'سال از ۱۹۰۰', 'مثلاً 124 برای 2024'],
                ['tm_mon', 'ماه از صفر', '0 تا 11'],
                ['tm_mday', 'روز ماه', '1 تا 31'],
                ['tm_hour', 'ساعت', '0 تا 23'],
                ['tm_min', 'دقیقه', '0 تا 59'],
                ['tm_sec', 'ثانیه', '0 تا 60 (ثانیهٔ کبیسه)'],
                ['tm_wday', 'روز هفته', '0 (یکشنبه) تا 6'],
                ['tm_yday', 'روز سال', '0 تا 365'],
                ['tm_isdst', 'وضعیت ساعت تابستانی', 'مثبت، صفر یا منفی']
            ]
        },
        code: {
            caption: 'قالب‌بندی تاریخ و محاسبهٔ فاصلهٔ روزها',
            lang: 'c',
            source: `#include <stdio.h>
#include <time.h>

int main(void) {
    struct tm date = {0};
    date.tm_year = 2024 - 1900;
    date.tm_mon = 11;          // دسامبر
    date.tm_mday = 29;
    date.tm_hour = 12;
    date.tm_isdst = -1;

    char buffer[64];
    if (strftime(buffer, sizeof buffer, "%Y-%m-%d %H:%M:%S", &date) == 0) {
        fprintf(stderr, "strftime failed\\n");
        return 1;
    }
    printf("date: %s\\n", buffer);

    struct tm newYear = {0};
    newYear.tm_year = 2025 - 1900;
    newYear.tm_mon = 0;
    newYear.tm_mday = 1;
    newYear.tm_hour = 12;
    newYear.tm_isdst = -1;

    double seconds = difftime(mktime(&newYear), mktime(&date));
    printf("days until 2025: %.0f\\n", seconds / 86400.0);
    return 0;
}`
        },
        extra: {
            caption: 'خروجی مورد انتظار',
            lang: 'text',
            source: `date: 2024-12-29 12:00:00
days until 2025: 3`
        },
        tip: 'به یاد داشته باشید tm_year از ۱۹۰۰ و tm_mon از صفر شماره‌گذاری می‌شود؛ هنگام ساخت struct tm برای mktime مقدار tm_isdst را -1 بگذارید تا تشخیص ساعت تابستانی خودکار انجام شود.'
    }
);
