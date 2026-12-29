COURSE_LESSONS.push(
    {
        id: 'c-variables',
        num: '6',
        title: 'C Variables',
        group: 'C Variables and Data Types',
        summary: 'متغیر ظرفی نام‌دار در حافظه است که یک مقدار از نوع مشخص را نگه می‌دارد. در C هر متغیر پیش از استفاده باید تعریف شود: نوع، نام و در صورت نیاز مقدار اولیه.',
        points: [
            'ساخت متغیر: int age = 25; یا ابتدا تعریف و سپس مقداردهی: int age; age = 25;',
            'مشخصه‌های قالب: در printf برای int از %d، double و float از %f، char از %c، رشته از %s، unsigned از %u، هگز از %x، اشاره‌گر از %p و size_t از %zu استفاده می‌شود؛ در scanf برای double باید %lf نوشت.',
            'تغییر مقدار: با عملگر انتساب = مقدار جدید جایگزین مقدار قبلی می‌شود.',
            'چند متغیر هم‌نوع را می‌توان در یک خط تعریف کرد: int x = 5, y = 10, z = 15;',
            'نام‌گذاری: فقط حروف انگلیسی، رقم و زیرخط مجاز است؛ نام نباید با رقم شروع شود یا کلمهٔ کلیدی باشد. C به بزرگی و کوچکی حروف حساس است و نام معنادار مثل totalPrice یا total_price توصیه می‌شود.',
            'مثال واقعی: نگه‌داشتن نام، قیمت و تعداد کالا و محاسبهٔ جمع فاکتور.',
            'چالش کد: سه متغیر برای نام کالا، قیمت و تعداد بسازید و جمع کل را چاپ کنید.'
        ],
        table: {
            headers: ['نوع داده', 'مشخصهٔ printf', 'نمونه'],
            rows: [
                ['int', '%d', 'int age = 25;'],
                ['unsigned int', '%u', 'unsigned int count = 10;'],
                ['float', '%f', 'float ratio = 1.5f;'],
                ['double', '%f (scanf: %lf)', 'double price = 19.99;'],
                ['char', '%c', "char grade = 'A';"],
                ['char[]', '%s', 'char name[] = "Ali";'],
                ['اشاره‌گر', '%p', 'int *ptr = &age;']
            ]
        },
        code: {
            caption: 'تعریف، مقداردهی و تغییر متغیرها',
            lang: 'c',
            source: `#include <stdio.h>

int main(void) {
    int quantity = 3;
    double price = 12.5;
    char grade = 'A';

    quantity = 5;  // تغییر مقدار
    int x = 1, y = 2, z = 3;

    printf("Quantity: %d\\n", quantity);
    printf("Price: %.2f\\n", price);
    printf("Grade: %c\\n", grade);
    printf("Total: %.2f\\n", quantity * price);
    printf("Sum: %d\\n", x + y + z);
    return 0;
}`
        },
        extra: {
            caption: 'چالش کد: فاکتور خرید',
            lang: 'c',
            source: `#include <stdio.h>

int main(void) {
    char product[] = "Notebook";
    double price = 45.5;
    int count = 4;

    printf("Product: %s\\n", product);
    printf("Unit price: %.2f\\n", price);
    printf("Count: %d\\n", count);
    printf("Invoice total: %.2f\\n", price * count);
    return 0;
}`
        },
        tip: 'متغیر محلی بدون مقدار اولیه مقدار نامشخص دارد و خواندن آن رفتار تعریف‌نشده است؛ از همان ابتدا متغیرها را هنگام تعریف مقداردهی کنید.'
    },
    {
        id: 'c-data-types',
        num: '7',
        title: 'C Data Types',
        group: 'C Variables and Data Types',
        summary: 'هر متغیر در C نوع مشخصی دارد که اندازهٔ حافظه و محدودهٔ مقادیر مجاز را تعیین می‌کند. انواع پایه شامل char، int، float، double و void هستند و با short، long، unsigned و signed می‌توان اندازه یا علامت آن‌ها را تغییر داد.',
        points: [
            'char: معمولاً یک بایت برای نگهداری یک کاراکتر مثل A یا عدد کوچک؛ در واقع کاراکترها کد عددی دارند (A برابر 65 است).',
            'اعداد صحیح: short، int، long و long long؛ محدودهٔ دقیق در limits.h تعریف شده است (INT_MAX، LLONG_MAX و ...).',
            'اعداد اعشاری: float حدود ۶ تا ۷ رقم معنادار و double حدود ۱۵ تا ۱۷ رقم معنادار دقت دارند؛ double در بیشتر برنامه‌ها انتخاب بهتری است.',
            'دقت اعشار: با %.2f تعداد رقم اعشار چاپ را تعیین می‌کنیم؛ اعداد اعشاری مثل 0.1 در مبنای دو دقیق ذخیره نمی‌شوند.',
            'اندازهٔ حافظه: sizeof(type) یا sizeof(var) اندازهٔ بایت را برمی‌گرداند و به معماری وابسته است؛ مثلاً int در بیشتر سیستم‌ها ۴ بایت است.',
            'انواع گسترش‌یافته: آرایه، struct، union، enum، typedef، اشاره‌گر، bool (از stdbool.h از C99) و نوع‌های با اندازهٔ ثابت در stdint.h.',
            'مثال واقعی: محاسبهٔ مساحت دایره با double و نمایش با سه رقم اعشار.',
            'چالش کد: مساحت و محیط دایره با شعاع 5 را حساب کنید.'
        ],
        table: {
            headers: ['نوع', 'اندازهٔ معمول', 'مشخصهٔ printf', 'کاربرد'],
            rows: [
                ['char', '1 بایت', '%c', 'یک کاراکتر'],
                ['int', 'معمولاً 4 بایت', '%d', 'عدد صحیح معمولی'],
                ['long long', 'معمولاً 8 بایت', '%lld', 'عدد صحیح بزرگ'],
                ['float', '4 بایت', '%f', 'اعشار با دقت کم'],
                ['double', '8 بایت', '%f', 'اعشار با دقت بیشتر'],
                ['void', 'بدون مقدار', '-', 'نوع خالی یا بدون پارامتر']
            ]
        },
        code: {
            caption: 'انواع پایه، اندازه و دقت اعشار',
            lang: 'c',
            source: `#include <stdio.h>
#include <limits.h>
#include <float.h>

int main(void) {
    char letter = 'A';
    int count = 42;
    double price = 19.99;
    float ratio = 1.0f / 3.0f;
    double precise = 1.0 / 3.0;

    printf("letter: %c (%d)\\n", letter, letter);
    printf("count: %d\\n", count);
    printf("price: %.2f\\n", price);
    printf("float: %.7f\\n", ratio);
    printf("double: %.15f\\n", precise);
    printf("sizes: char=%zu int=%zu float=%zu double=%zu\\n",
           sizeof(char), sizeof(int), sizeof(float), sizeof(double));
    printf("INT_MAX: %d\\n", INT_MAX);
    printf("DBL_DIG: %d\\n", DBL_DIG);
    return 0;
}`
        },
        extra: {
            caption: 'چالش کد: مساحت و محیط دایره',
            lang: 'c',
            source: `#include <stdio.h>

int main(void) {
    double radius = 5.0;
    const double pi = 3.141592653589793;
    double area = pi * radius * radius;
    double circumference = 2 * pi * radius;

    printf("Area: %.3f\\n", area);
    printf("Circumference: %.3f\\n", circumference);
    return 0;
}`
        },
        tip: 'اندازهٔ int و long در استاندارد C ثابت نیست و به معماری وابسته است؛ برای کد قابل حمل از sizeof و stdint.h استفاده کنید و برای مقایسهٔ اعداد اعشاری به‌جای == شرط fabs(a - b) < 1e-9 را بررسی کنید.'
    },
    {
        id: 'c-type-conversion',
        num: '8',
        title: 'C Type Conversion',
        group: 'C Variables and Data Types',
        summary: 'تبدیل نوع یعنی تبدیل مقدار از یک نوع به نوع دیگر. C دو حالت دارد: تبدیل ضمنی که خودکار انجام می‌شود و تبدیل صریح با Cast؛ درک این تبدیل‌ها از خطاهای رایجی مثل تقسیم صحیح جلوگیری می‌کند.',
        points: [
            'تبدیل ضمنی در انتساب و عبارت‌ها: مقدار کوچک‌تر به بزرگ‌تر (int به double) یا char به int خودکار تبدیل می‌شود.',
            'ارتقای نوع: اگر یک عملوند double باشد عملوند دیگر هم به double تبدیل می‌شود، اما تقسیم دو int همیشه نتیجهٔ int می‌دهد.',
            'تبدیل صریح با Cast: عبارت (double) sum / count قبل از تقسیم یکی از عملوندها را به double تبدیل می‌کند.',
            'تبدیل باریک‌شونده: مثل double به int که بخش اعشار را حذف می‌کند؛ اگر مقدار بیرون محدودهٔ نوع مقصد باشد رفتار تعریف‌نشده است.',
            'کاراکتر و عدد: A کد 65 دارد و می‌توان با %c عدد 65 را به‌صورت کاراکتر چاپ کرد.',
            'رشته به عدد و برعکس: atoi و atof ساده‌اند اما خطا را گزارش نمی‌کنند؛ strtol و strtod با پارامتر endptr خطا را مشخص می‌کنند و sprintf یا snprintf عدد را به رشته تبدیل می‌کند.'
        ],
        table: {
            headers: ['تبدیل', 'مثال', 'نتیجه'],
            rows: [
                ['ضمنی', 'double d = 5;', '5.0'],
                ['از char به int', "int x = 'A';", '65'],
                ['تقسیم صحیح', '7 / 2', '3'],
                ['تبدیل صریح', '(double) 7 / 2', '3.5'],
                ['برش اعشار', '(int) 3.9', '3'],
                ['جهت امن', 'int به double', 'بدون از دست رفتن داده'],
                ['جهت خطرناک', 'double به int', 'حذف اعشار و احتمال سرریز']
            ]
        },
        code: {
            caption: 'تقسیم صحیح و تبدیل صریح',
            lang: 'c',
            source: `#include <stdio.h>

int main(void) {
    int total = 17;
    int count = 5;
    double average;

    average = total / count;              // تقسیم صحیح: 3.0
    printf("Before cast: %.2f\\n", average);

    average = (double) total / count;     // تبدیل صریح قبل از تقسیم
    printf("After cast: %.2f\\n", average);

    double value = 9.99;
    int truncated = (int) value;
    printf("Truncated: %d\\n", truncated);
    printf("Char from code: %c\\n", 65);
    return 0;
}`
        },
        extra: {
            caption: 'تبدیل رشته به عدد و عدد به رشته',
            lang: 'c',
            source: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    const char *text = "123abc";
    char *end;
    long number = strtol(text, &end, 10);

    printf("Number: %ld\\n", number);
    printf("Rest: %s\\n", end);

    char buffer[32];
    snprintf(buffer, sizeof(buffer), "Total: %.2f", 12.345);
    printf("%s\\n", buffer);
    return 0;
}`
        },
        tip: 'عملگر / بین دو عدد صحیح همیشه نتیجهٔ صحیح می‌دهد؛ اگر میانگین یا کسر می‌خواهید قبل از تقسیم با (double) نوع یکی از عملوندها را تبدیل کنید.'
    },
    {
        id: 'c-constants',
        num: '9',
        title: 'C Constants',
        group: 'C Variables and Data Types',
        summary: 'ثابت مقداری است که تغییر نمی‌کند. C دو ابزار اصلی برای تعریف ثابت دارد: متغیر const که نوع و دامنه دارد و ماکروی #define که پیش‌پردازنده آن را به‌صورت متنی جایگزین می‌کند. ثابت‌ها از پراکندگی «اعداد جادویی» در کد جلوگیری می‌کنند.',
        points: [
            'const: تعریف const double PI = 3.14159; مقدار را غیرقابل تغییر می‌کند و مقداردهی اولیه الزامی است.',
            '#define: عبارت #define MAX_SIZE 100 پیش از کامپایل جایگزین می‌شود؛ نوع و دامنه ندارد و نباید انتهای آن نقطه‌ویرگول گذاشت.',
            'تفاوت const و #define: const توسط کامپایلر بررسی نوع می‌شود، دامنه دارد و در دیباگر دیده می‌شود؛ #define برای ثابت‌های ساده و شرط‌های پیش‌پردازنده مناسب است.',
            'ماکروی عبارتی: هر پارامتر و کل عبارت را داخل پرانتز بگذارید تا اولویت عملگرها نتیجه را خراب نکند.',
            'ثابت‌های لفظی: عدد صحیح، عدد اعشاری، کاراکتر داخل گیومه و رشته داخل علامت نقل‌قول، مقدار ثابت هستند.',
            'مثال واقعی: محاسبهٔ محیط و مساحت دایره با ثابت PI.'
        ],
        table: {
            headers: ['روش', 'نمونه', 'ویژگی'],
            rows: [
                ['const', 'const int MAX = 10;', 'دارای نوع و دامنه، بررسی کامپایلر'],
                ['#define', '#define MAX 10', 'جایگزینی متنی، بدون نوع و دامنه'],
                ['لفظی', '3.14 یا 65', 'مقدار مستقیم در کد'],
                ['enum', 'enum { MAX = 10 };', 'ثابت صحیح نام‌دار']
            ]
        },
        code: {
            caption: 'ثابت با const و #define',
            lang: 'c',
            source: `#include <stdio.h>

#define MAX_STUDENTS 30
#define AREA(r) (3.14159265 * (r) * (r))

int main(void) {
    const double pi = 3.14159265;
    double radius = 4.0;

    printf("Max students: %d\\n", MAX_STUDENTS);
    printf("Area: %.2f\\n", AREA(radius));
    printf("Circle: %.2f\\n", 2 * pi * radius);
    return 0;
}`
        },
        extra: {
            caption: 'خطر ماکرو بدون پرانتز',
            lang: 'c',
            source: `#include <stdio.h>

#define BAD_SQUARE(x) x * x
#define GOOD_SQUARE(x) ((x) * (x))

int main(void) {
    printf("Bad: %d\\n", BAD_SQUARE(2 + 3));    // 2 + 3 * 2 + 3 = 11
    printf("Good: %d\\n", GOOD_SQUARE(2 + 3));  // 25
    return 0;
}`
        },
        tip: 'در #define انتهای خط نقطه‌ویرگول نگذارید؛ جایگزین متنی آن خطاهای عجیب می‌سازد. در ماکروهای عبارتی هر پارامتر و کل عبارت را داخل پرانتز قرار دهید یا به‌جای آن از static inline استفاده کنید.'
    },
    {
        id: 'c-operators',
        num: '10',
        title: 'C Operators',
        group: 'C Variables and Data Types',
        summary: 'عملگرها در C برای محاسبه، مقایسه و ترکیب شرط‌ها به کار می‌روند. دسته‌های اصلی عبارت‌اند از حسابی، انتساب، مقایسه و منطقی؛ اولویت عملگرها تعیین می‌کند کدام بخش عبارت زودتر اجرا شود.',
        points: [
            'حسابی: + - * / % برای جمع، تفریق، ضرب، تقسیم و باقیمانده؛ ++ و -- برای افزایش و کاهش یک واحد.',
            'تقسیم صحیح: 7 / 2 برابر 3 و 7 % 2 برابر 1 است؛ برای نتیجهٔ اعشاری یکی از عملوندها را double کنید.',
            'انتساب: = و شکل‌های مرکب += -= *= /= %= مقدار را به‌روزرسانی می‌کنند.',
            'مقایسه: == != > < >= <= که حاصل آن‌ها 1 (درست) یا 0 (غلط) است.',
            'منطقی: && (و)، || (یا)، ! (نقیض) با ارزیابی کوتاه‌مدار؛ اگر نتیجه از عملوند اول مشخص شود عملوند دوم اجرا نمی‌شود.',
            'اولویت: پرانتز، عملگرهای تک‌عملوندی، * / %، + -، مقایسه، تساوی، &&، || و انتساب؛ در موارد مبهم از پرانتز استفاده کنید.'
        ],
        table: {
            headers: ['دسته', 'عملگرها', 'نمونه'],
            rows: [
                ['حسابی', '+ - * / %', 'a + b'],
                ['افزایش و کاهش', '++ --', 'count++'],
                ['انتساب', '= += -= *= /=', 'total += price'],
                ['مقایسه', '== != > < >= <=', 'a >= b'],
                ['منطقی', '&& || !', 'isReady && hasTime']
            ]
        },
        code: {
            caption: 'عملگرهای حسابی، انتساب، مقایسه و اولویت',
            lang: 'c',
            source: `#include <stdio.h>

int main(void) {
    int a = 17, b = 5;
    printf("a + b = %d\\n", a + b);
    printf("a / b = %d\\n", a / b);
    printf("a %% b = %d\\n", a % b);
    printf("(double)a / b = %.2f\\n", (double) a / b);

    int total = 10;
    total += 5;
    total *= 2;
    printf("total = %d\\n", total);

    printf("a > b: %d\\n", a > b);
    printf("a == b: %d\\n", a == b);
    printf("both true: %d\\n", (a > 0) && (b > 0));
    printf("2 + 3 * 4 = %d\\n", 2 + 3 * 4);
    printf("(2 + 3) * 4 = %d\\n", (2 + 3) * 4);
    return 0;
}`
        },
        extra: {
            caption: 'چالش کد: محاسبهٔ فاکتور',
            lang: 'c',
            source: `#include <stdio.h>

int main(void) {
    double price = 120.0;
    int quantity = 3;
    double discount = 10.0;  // درصد

    double subtotal = price * quantity;
    double afterDiscount = subtotal * (1.0 - discount / 100.0);
    double finalPrice = afterDiscount * 1.09;  // مالیات ۹ درصد

    printf("Subtotal: %.2f\\n", subtotal);
    printf("After discount: %.2f\\n", afterDiscount);
    printf("Final price: %.2f\\n", finalPrice);
    return 0;
}`
        },
        tip: 'اشتباه‌گرفتن = (انتساب) با == (مقایسه) از رایج‌ترین باگ‌ها است؛ در شرط‌ها همیشه == بنویسید و برای جلوگیری از ابهام اولویت، از پرانتز استفاده کنید.'
    },
    {
        id: 'c-booleans',
        num: '11',
        title: 'C Booleans',
        group: 'C Variables and Data Types',
        summary: 'در نسخه‌های قدیمی C نوع بولی بومی وجود نداشت و درست و غلط با عدد نمایش داده می‌شد: صفر غلط و هر مقدار غیرصفر درست است. از C99 با هدر stdbool.h نوع bool و مقادیر true و false در دسترس‌اند.',
        points: [
            'مقدار غلط 0 و مقدار درست هر عدد غیرصفر (حتی منفی) است؛ حاصل مقایسه‌ها 1 یا 0 می‌شود.',
            'stdbool.h: با include کردن این هدر می‌توان bool isReady = true; نوشت.',
            'در if و while و for عبارت بولی مستقیم ارزیابی می‌شود و نیازی به مقایسه با true نیست.',
            'چاپ bool با %d مقدار 1 یا 0 را نشان می‌دهد؛ برای نمایش true یا false از عملگر شرطی استفاده کنید.',
            'مثال واقعی: بررسی بزرگسالی، فعال‌بودن حساب کاربری یا داشتن مجوز دسترسی.',
            'چالش کد: سنی را بخوانید و با bool مشخص کنید فرد بزرگسال است و می‌تواند بازنشسته شود.'
        ],
        table: {
            headers: ['عبارت', 'نتیجه'],
            rows: [
                ['0', 'false (غلط)'],
                ['1', 'true (درست)'],
                ['-5', 'true (غیرصفر)'],
                ['5 == 5', '1'],
                ['5 > 9', '0']
            ]
        },
        code: {
            caption: 'نوع bool و ارزیابی شرط‌ها',
            lang: 'c',
            source: `#include <stdio.h>
#include <stdbool.h>

int main(void) {
    bool isLoggedIn = true;
    bool hasPermission = false;
    int age = 21;

    if (isLoggedIn && !hasPermission) {
        printf("Logged in without permission.\\n");
    }

    printf("isLoggedIn as int: %d\\n", isLoggedIn);
    printf("isAdult: %s\\n", (age >= 18) ? "true" : "false");
    return 0;
}`
        },
        extra: {
            caption: 'چالش کد: بزرگسالی و بازنشستگی',
            lang: 'c',
            source: `#include <stdio.h>
#include <stdbool.h>

int main(void) {
    int age;
    printf("Enter age: ");
    if (scanf("%d", &age) != 1) {
        printf("Invalid input\\n");
        return 1;
    }

    bool isAdult = age >= 18;
    bool canRetire = age >= 65;

    printf("Adult: %s\\n", isAdult ? "yes" : "no");
    printf("Retire: %s\\n", canRetire ? "yes" : "no");
    return 0;
}`
        },
        tip: 'برای چاپ bool به‌صورت متن از عبارت شرطی (b ? "true" : "false") استفاده کنید؛ در شرط‌ها نوشتن if (flag) کافی است و if (flag == true) لازم نیست.'
    }
);
