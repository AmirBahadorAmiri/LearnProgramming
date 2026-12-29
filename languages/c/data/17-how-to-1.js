COURSE_LESSONS.push(
    {
        id: 'c-howto',
        num: '81',
        title: 'C How Tos',
        group: 'C How To',
        summary: 'بخش How To مجموعه‌ای از دستورهای کوتاه و کاربردی C برای حل مسائل رایج است: از جمع دو عدد و جابه‌جایی متغیرها تا کار با رشته‌ها، آرایه‌ها و الگوریتم‌های پایه. هر درس یک مسئله، کد کامل و نکته‌های مرزی آن را ارائه می‌کند.',
        points: [
            'هر مثال را کامپایل و اجرا کنید و سپس ورودی‌ها را تغییر دهید تا رفتار کد را کامل ببینید.',
            'برای هر مسئله ابتدا ورودی، خروجی و حالت‌های مرزی (صفر، منفی، رشتهٔ خالی) را مشخص کنید.',
            'توابع را کوچک و تک‌مسئولیتی بنویسید تا بتوانید آن‌ها را در برنامه‌های مختلف استفاده کنید.',
            'در کدهای این بخش، ورودی‌ها برای سادگی ثابت‌اند؛ در برنامهٔ واقعی می‌توانید آن‌ها را با fgets و strtol از کاربر بگیرید.',
            'حل مسئله را حفظ نکنید؛ روش تجزیهٔ مسئله و تست کردن خروجی را تمرین کنید.'
        ],
        table: {
            headers: ['دسته', 'درس‌ها', 'مفاهیم'],
            rows: [
                ['عملیات عددی', '۸۲ تا ۹۴', 'حساب، شرط، حلقه، ریاضی'],
                ['رشته‌ها', '۹۵ تا ۱۰۵', 'پیمایش کاراکتر، بافر، شمارش'],
                ['آرایه‌ها', '۱۰۶ تا ۱۱۶', 'جمع، مرتب‌سازی، حذف تکراری'],
                ['الگوریتم‌های عددی', '۱۱۷ تا ۱۲۰', 'فاکتوریل، فیبوناچی، GCD، عدد اول']
            ]
        },
        code: {
            caption: 'قالب شروع برای تمرین مثال‌ها',
            lang: 'c',
            source: `#include <stdio.h>

int main(void) {
    printf("How-to examples are ready to run.\\n");
    printf("Compile with: gcc -std=c17 -Wall -Wextra file.c -o app\\n");
    return 0;
}`
        },
        extra: {
            caption: 'خروجی مورد انتظار',
            lang: 'text',
            source: `How-to examples are ready to run.
Compile with: gcc -std=c17 -Wall -Wextra file.c -o app`
        },
        tip: 'برای یادگیری بهتر، قبل از دیدن هر راه‌حل چند دقیقه خودتان مسئله را حل کنید و سپس کد خود را با مثال مقایسه کنید؛ تفاوت‌ها بهترین درس هستند.'
    },
    {
        id: 'c-howto-add-two-numbers',
        num: '82',
        title: 'Add Two Numbers',
        group: 'C How To',
        summary: 'برای جمع دو عدد در C کافی است عملگر + را روی متغیرها یا مقادیر به کار ببرید. جمع را در یک تابع کوتاه قرار دهید تا قابل استفادهٔ مجدد باشد و برای ورودی اعشاری از double استفاده کنید.',
        points: [
            'جمع دو int نتیجهٔ int می‌دهد: int sum = a + b;',
            'برای اعداد اعشاری از double و قالب %.2f در printf استفاده کنید.',
            'تابع int add(int a, int b) را جدا از main تعریف کنید تا بتوانید چند بار صدا بزنید.',
            'در برنامهٔ تعاملی ورودی را با scanf("%d %d", &a, &b) بخوانید و مقدار برگشتی آن را برابر 2 بررسی کنید.',
            'از سرریز اعداد بزرگ آگاه باشید؛ برای مجموع اعداد بسیار بزرگ می‌توانید از long long یا unsigned استفاده کنید.'
        ],
        code: {
            caption: 'جمع دو عدد با تابع',
            lang: 'c',
            source: `#include <stdio.h>

int add(int a, int b) {
    return a + b;
}

int main(void) {
    int x = 12;
    int y = 30;
    printf("%d + %d = %d\\n", x, y, add(x, y));
    return 0;
}`
        },
        extra: {
            caption: 'جمع دو عدد اعشاری وارد شده توسط کاربر',
            lang: 'c',
            source: `#include <stdio.h>

int main(void) {
    double a, b;
    printf("Enter two numbers: ");
    if (scanf("%lf %lf", &a, &b) != 2) {
        printf("Invalid input\\n");
        return 1;
    }
    printf("Sum: %.2f\\n", a + b);
    return 0;
}`
        },
        tip: 'در scanf برای double باید %lf بنویسید و آدرس متغیر (&) را بدهید؛ فراموش‌کردن & باعث دسترسی به حافظهٔ نامعتبر و کرش می‌شود.'
    },
    {
        id: 'c-howto-swap-two-variables',
        num: '83',
        title: 'Swap Two Variables',
        group: 'C How To',
        summary: 'جابه‌جایی دو متغیر با یک متغیر موقت انجام می‌شود. برای جابه‌جایی داخل یک تابع باید آدرس متغیرها را با اشاره‌گر بفرستید چون پارامترهای C به‌صورت مقدار کپی می‌شوند.',
        points: [
            'روش کلاسیک: int temp = a; a = b; b = temp;',
            'در تابع: void swap(int *a, int *b) و فراخوانی swap(&x, &y).',
            'روش بدون متغیر موقت برای اعداد صحیح: a = a + b; b = a - b; a = a - b; اما احتمال سرریز دارد.',
            'روش XOR هم بدون متغیر موقت است اما برای مبتدی‌ها خواناتر نیست و روی یک متغیر با خودش نتیجه را صفر می‌کند.',
            'با اشاره‌گر می‌توان هر نوع داده (double، char، struct) را هم جابه‌جا کرد.'
        ],
        code: {
            caption: 'جابه‌جایی دو عدد با تابع و اشاره‌گر',
            lang: 'c',
            source: `#include <stdio.h>

void swap(int *a, int *b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}

int main(void) {
    int x = 5;
    int y = 9;

    printf("before: x=%d y=%d\\n", x, y);
    swap(&x, &y);
    printf("after:  x=%d y=%d\\n", x, y);
    return 0;
}`
        },
        extra: {
            caption: 'خروجی مورد انتظار',
            lang: 'text',
            source: `before: x=5 y=9
after:  x=9 y=5`
        },
        tip: 'اگر تابع swap را بدون اشاره‌گر بنویسید، فقط کپی متغیرها جابه‌جا می‌شود و متغیرهای اصلی تغییر نمی‌کنند؛ برای اثرگذاری روی متغیر فراخواننده همیشه آدرس را بفرستید.'
    },
    {
        id: 'c-howto-even-or-odd-number',
        num: '84',
        title: 'Even or Odd Number',
        group: 'C How To',
        summary: 'زوج یا فرد بودن یک عدد صحیح با باقیماندهٔ تقسیم آن بر ۲ مشخص می‌شود: اگر n % 2 == 0 زوج و در غیر این صورت فرد است. این شرط برای اعداد منفی هم درست کار می‌کند.',
        points: [
            'شرط زوج بودن: n % 2 == 0؛ برای فرد بودن: n % 2 != 0 (نه n % 2 == 1 چون برای منفی‌ها -1 می‌شود).',
            'عملگر % فقط برای اعداد صحیح است؛ برای اعداد اعشاری معیار زوج/فرد تعریف نمی‌شود.',
            'می‌توان از عملگر بیتی (n & 1) هم استفاده کرد اما برای خوانایی n % 2 روشن‌تر است.',
            'این بررسی را در تابع bool isEven(int n) قرار دهید تا در چند جا استفاده شود.'
        ],
        code: {
            caption: 'تشخیص زوج یا فرد بودن',
            lang: 'c',
            source: `#include <stdio.h>
#include <stdbool.h>

bool isEven(int n) {
    return n % 2 == 0;
}

int main(void) {
    int values[] = {0, 7, 12, -4, -9};
    for (int i = 0; i < 5; i++) {
        printf("%3d -> %s\\n", values[i],
               isEven(values[i]) ? "even" : "odd");
    }
    return 0;
}`
        },
        extra: {
            caption: 'خروجی مورد انتظار',
            lang: 'text',
            source: `  0 -> even
  7 -> odd
 12 -> even
 -4 -> even
 -9 -> odd`
        },
        tip: 'برای اعداد منفی از مقایسهٔ n % 2 == 1 استفاده نکنید چون -9 % 2 برابر -1 است؛ همیشه n % 2 != 0 را برای فرد بودن به کار ببرید.'
    },
    {
        id: 'c-howto-positive-or-negative',
        num: '85',
        title: 'Positive or Negative',
        group: 'C How To',
        summary: 'برای تشخیص علامت یک عدد از مقایسه با صفر استفاده می‌کنیم: بزرگ‌تر از صفر مثبت، کوچک‌تر از صفر منفی و برابر صفر نه مثبت است نه منفی. با if/else if هر سه حالت را پوشش دهید.',
        points: [
            'if (n > 0) مثبت؛ else if (n < 0) منفی؛ else صفر است.',
            'فراموش‌نکردن حالت صفر مهم است؛ بسیاری از کدها فقط دو حالت را بررسی می‌کنند.',
            'این منطق را در تابعی با خروجی const char * یا enum قرار دهید تا قابل استفادهٔ مجدد باشد.',
            'برای اعداد اعشاری مقدار -0.0 هم با صفر برابر است؛ مقایسهٔ مستقیم با 0.0 کافی است.'
        ],
        code: {
            caption: 'تشخیص علامت عدد',
            lang: 'c',
            source: `#include <stdio.h>

const char *signOf(int n) {
    if (n > 0) {
        return "positive";
    } else if (n < 0) {
        return "negative";
    }
    return "zero";
}

int main(void) {
    int values[] = {5, -3, 0, 100, -1};
    for (int i = 0; i < 5; i++) {
        printf("%4d is %s\\n", values[i], signOf(values[i]));
    }
    return 0;
}`
        },
        extra: {
            caption: 'خروجی مورد انتظار',
            lang: 'text',
            source: `   5 is positive
  -3 is negative
   0 is zero
 100 is positive
  -1 is negative`
        },
        tip: 'حالت صفر را جداگانه بررسی کنید؛ اگر فقط if (n > 0) و else داشته باشید، صفر به‌اشتباه منفی گزارش می‌شود.'
    },
    {
        id: 'c-howto-largest-of-three',
        num: '86',
        title: 'Largest of Three',
        group: 'C How To',
        summary: 'بزرگ‌ترین عدد بین سه عدد را می‌توان با مقایسه‌های متوالی یا تابع max پیدا کرد. تابع max(a, b) را بسازید و سپس max(max(a, b), c) را حساب کنید تا کد کوتاه و بدون شرط‌های تودرتو باشد.',
        points: [
            'تابع int max(int a, int b) { return a > b ? a : b; } پایهٔ حل است.',
            'بزرگ‌ترین سه عدد: max(max(a, b), c) و کوچک‌ترین: min(min(a, b), c).',
            'در صورت مساوی بودن دو عدد، یکی برگردانده می‌شود و مشکلی ایجاد نمی‌کند.',
            'برای اعداد اعشاری همان منطق را با double بنویسید.',
            'می‌توانید از متغیر best = a شروع کنید و با b و c مقایسه کنید.'
        ],
        code: {
            caption: 'بزرگ‌ترین عدد بین سه عدد',
            lang: 'c',
            source: `#include <stdio.h>

int max(int a, int b) {
    return a > b ? a : b;
}

int maxOfThree(int a, int b, int c) {
    return max(max(a, b), c);
}

int main(void) {
    printf("max(3, 9, 5) = %d\\n", maxOfThree(3, 9, 5));
    printf("max(-2, -7, -1) = %d\\n", maxOfThree(-2, -7, -1));
    printf("max(8, 8, 2) = %d\\n", maxOfThree(8, 8, 2));
    return 0;
}`
        },
        extra: {
            caption: 'خروجی مورد انتظار',
            lang: 'text',
            source: `max(3, 9, 5) = 9
max(-2, -7, -1) = -1
max(8, 8, 2) = 8`
        },
        tip: 'به‌جای نوشتن شرط‌های تودرتوی if برای سه عدد، از تابع max استفاده کنید؛ کد کوتاه‌تر، خواناتر و کم‌خطاتر می‌شود.'
    },
    {
        id: 'c-howto-reverse-a-number',
        num: '87',
        title: 'Reverse a Number',
        group: 'C How To',
        summary: 'برای معکوس‌کردن رقم‌های یک عدد صحیح، در هر مرحله رقم آخر (n % 10) را به نتیجه اضافه و نتیجه را در ۱۰ ضرب می‌کنیم و سپس عدد را بر ۱۰ تقسیم می‌کنیم. علامت عدد منفی باید جداگانه حفظ شود.',
        points: [
            'الگوی حلقه: result = result * 10 + n % 10; n /= 10; تا وقتی n > 0.',
            'برای عدد منفی علامت را ذخیره و عدد را مثبت کنید و در پایان علامت را برگردانید.',
            'عدد صفر و اعداد با صفر انتهایی مثل 120 باید درست کار کنند: معکوس 120 برابر 21 است.',
            'برای اعداد بزرگ از long long استفاده کنید تا سرریز دیرتر رخ دهد.',
            'معکوس‌کردن عدد 1000000009 در int می‌تواند سرریز کند چون نتیجه 9000000001 است.'
        ],
        code: {
            caption: 'معکوس‌کردن رقم‌های عدد',
            lang: 'c',
            source: `#include <stdio.h>
#include <stdbool.h>

long long reverseNumber(long long n) {
    bool negative = n < 0;
    if (negative) {
        n = -n;
    }

    long long result = 0;
    while (n > 0) {
        result = result * 10 + n % 10;
        n /= 10;
    }
    return negative ? -result : result;
}

int main(void) {
    printf("12345 -> %lld\\n", reverseNumber(12345));
    printf("120 -> %lld\\n", reverseNumber(120));
    printf("-987 -> %lld\\n", reverseNumber(-987));
    printf("0 -> %lld\\n", reverseNumber(0));
    return 0;
}`
        },
        extra: {
            caption: 'خروجی مورد انتظار',
            lang: 'text',
            source: `12345 -> 54321
120 -> 21
-987 -> -789
0 -> 0`
        },
        tip: 'برای عدد صفر، حلقهٔ while (n > 0) بدنه را اجرا نمی‌کند و نتیجه صفر می‌ماند که درست است؛ اما اگر عدد منفی را مثبت نمی‌کردید، حلقه هرگز اجرا نمی‌شد و خروجی صفر می‌داد.'
    },
    {
        id: 'c-howto-count-digits-in-a-number',
        num: '88',
        title: 'Count Digits in a Number',
        group: 'C How To',
        summary: 'تعداد رقم‌های یک عدد صحیح با تقسیم‌های متوالی بر ۱۰ شمرده می‌شود. باید حالت صفر را جدا در نظر گرفت چون 0 یک رقم دارد، و علامت منفی هم نباید روی شمارش اثر بگذارد.',
        points: [
            'الگوی حلقه: do { count++; n /= 10; } while (n != 0); تا عدد صفر هم یک رقم شمرده شود.',
            'برای اعداد منفی n = -n کنید؛ فقط حداقل مقدار نوع (مثل INT_MIN) را جدا مدیریت کنید چون منفی‌کردن آن سرریز می‌کند.',
            'برای تعداد رقم‌های عدد اعشاری، بخش صحیح و اعشار را جدا حساب کنید یا از snprintf استفاده کنید.',
            'می‌توان تعداد رقم‌های عدد مثبت را با تابع log10 هم محاسبه کرد اما روش حلقه دقیق‌تر و بدون خطای گرد کردن است.'
        ],
        code: {
            caption: 'شمارش رقم‌های یک عدد صحیح',
            lang: 'c',
            source: `#include <stdio.h>

int countDigits(long long n) {
    if (n < 0) {
        n = -n;
    }

    int count = 0;
    do {
        count++;
        n /= 10;
    } while (n != 0);

    return count;
}

int main(void) {
    long long values[] = {0, 7, 12345, -9876, 1000000};
    for (int i = 0; i < 5; i++) {
        printf("%lld -> %d digits\\n", values[i], countDigits(values[i]));
    }
    return 0;
}`
        },
        extra: {
            caption: 'خروجی مورد انتظار',
            lang: 'text',
            source: `0 -> 1 digits
7 -> 1 digits
12345 -> 5 digits
-9876 -> 4 digits
1000000 -> 7 digits`
        },
        tip: 'از حلقهٔ do-while استفاده کنید یا حالت صفر را جدا بررسی کنید؛ حلقهٔ while (n > 0) برای عدد صفر تعداد رقم‌ها را صفر گزارش می‌کند که غلط است.'
    },
    {
        id: 'c-howto-sum-of-digits',
        num: '89',
        title: 'Sum of Digits',
        group: 'C How To',
        summary: 'جمع رقم‌های یک عدد با جداکردن هر بار رقم آخر (n % 10) و اضافه‌کردن آن به مجموع و سپس تقسیم عدد بر ۱۰ به دست می‌آید. برای اعداد منفی از قدر مطلق عدد استفاده کنید.',
        points: [
            'الگوی حلقه: sum += n % 10; n /= 10; تا وقتی n > 0.',
            'ورودی منفی را ابتدا مثبت کنید تا رقم‌ها منفی نشوند.',
            'برای عدد صفر مجموع صفر است و حلقه while (n > 0) درست کار می‌کند.',
            'جمع رقم‌ها کاربردهایی دارد مثل تشخیص بخش‌پذیری بر ۳ یا ۹ و محاسبهٔ ریشهٔ دیجیتال.',
            'می‌توان جمع رقم‌ها را تا رسیدن به یک رقم تکرار کرد (Digital Root).'
        ],
        code: {
            caption: 'جمع رقم‌های یک عدد',
            lang: 'c',
            source: `#include <stdio.h>

int sumDigits(long long n) {
    if (n < 0) {
        n = -n;
    }

    int sum = 0;
    while (n > 0) {
        sum += (int) (n % 10);
        n /= 10;
    }
    return sum;
}

int main(void) {
    long long values[] = {0, 12345, 9999, -507};
    for (int i = 0; i < 4; i++) {
        printf("%lld -> %d\\n", values[i], sumDigits(values[i]));
    }
    return 0;
}`
        },
        extra: {
            caption: 'خروجی مورد انتظار',
            lang: 'text',
            source: `0 -> 0
12345 -> 15
9999 -> 36
-507 -> 12`
        },
        tip: 'قبل از شروع حلقه عدد منفی را مثبت کنید وگرنه n % 10 منفی می‌شود و مجموع نتیجهٔ غلط می‌دهد.'
    },
    {
        id: 'c-howto-square-root',
        num: '90',
        title: 'Square Root',
        group: 'C How To',
        summary: 'جذر یک عدد اعشاری با تابع sqrt از هدر math.h محاسبه می‌شود. ورودی منفی جذر حقیقی ندارد و باید پیش از فراخوانی بررسی شود؛ خروجی sqrt از نوع double است.',
        points: [
            'include کردن <math.h> و استفاده از sqrt(x)؛ در لینوکس با gcc پرچم -lm لازم است.',
            'sqrt(-1) مقدار NaN (Not a Number) می‌دهد؛ با isnan یا بررسی ورودی منفی آن را مدیریت کنید.',
            'برای چاپ با دقت دلخواه از %.2f یا %.4f استفاده کنید.',
            'جذر عدد صحیح را می‌توان با (int) sqrt((double) n) یا lround به دست آورد.',
            'برای توان‌های کسری مثل x^(1/3) از cbrt یا pow(x, 1.0/3.0) استفاده کنید (pow برای پایهٔ منفی و توان کسری دقت کنید).'
        ],
        code: {
            caption: 'محاسبهٔ جذر با بررسی ورودی منفی',
            lang: 'c',
            source: `#include <stdio.h>
#include <math.h>

int main(void) {
    double values[] = {16.0, 2.25, 0.0, -9.0};

    for (int i = 0; i < 4; i++) {
        if (values[i] < 0) {
            printf("sqrt(%.2f) is undefined for real numbers\\n", values[i]);
        } else {
            printf("sqrt(%.2f) = %.4f\\n", values[i], sqrt(values[i]));
        }
    }
    return 0;
}`
        },
        extra: {
            caption: 'خروجی مورد انتظار',
            lang: 'text',
            source: `sqrt(16.00) = 4.0000
sqrt(2.25) = 1.5000
sqrt(0.00) = 0.0000
sqrt(-9.00) is undefined for real numbers`
        },
        tip: 'پیش از sqrt ورودی را از نظر منفی بررسی کنید و در لینوکس هنگام کامپایل با gcc پرچم -lm را فراموش نکنید؛ بدون آن ممکن است خطای undefined reference به sqrt ببینید.'
    },
    {
        id: 'c-howto-area-of-rectangle',
        num: '91',
        title: 'Area of Rectangle',
        group: 'C How To',
        summary: 'مساحت مستطیل حاصل‌ضرب طول در عرض و محیط آن برابر ۲ ضربدر مجموع طول و عرض است. برای طول و عرض اعشاری از double و برای جلوگیری از محاسبهٔ نامعتبر مقادیر منفی یا صفر را رد کنید.',
        points: [
            'مساحت: area = width * height و محیط: perimeter = 2 * (width + height).',
            'از double استفاده کنید تا ابعاد اعشاری هم پشتیبانی شوند.',
            'ابعاد باید مثبت باشند؛ پیش از محاسبه شرط width > 0 && height > 0 را بررسی کنید.',
            'برای چاپ مساحت با دو رقم اعشار از %.2f استفاده کنید.',
            'همین الگو برای مساحت مربع (یک ضلع)، مثلث (0.5 * base * height) و دایره (pi * r * r) قابل تعمیم است.'
        ],
        code: {
            caption: 'مساحت و محیط مستطیل',
            lang: 'c',
            source: `#include <stdio.h>

double rectangleArea(double width, double height) {
    return width * height;
}

double rectanglePerimeter(double width, double height) {
    return 2.0 * (width + height);
}

int main(void) {
    double width = 7.5;
    double height = 4.0;

    if (width <= 0 || height <= 0) {
        printf("Width and height must be positive.\\n");
        return 1;
    }

    printf("Area: %.2f\\n", rectangleArea(width, height));
    printf("Perimeter: %.2f\\n", rectanglePerimeter(width, height));
    return 0;
}`
        },
        extra: {
            caption: 'خروجی مورد انتظار',
            lang: 'text',
            source: `Area: 30.00
Perimeter: 23.00`
        },
        tip: 'ابعاد غیرمثبت را پیش از محاسبه رد کنید و برای اعداد اعشاری از double استفاده کنید؛ برای نمایش با دقت مشخص همیشه تعداد اعشار را در قالب printf بنویسید.'
    },
    {
        id: 'c-howto-celsius-to-fahrenheit',
        num: '92',
        title: 'Celsius to Fahrenheit',
        group: 'C How To',
        summary: 'تبدیل سلسیوس به فارنهایت با فرمول F = C × 9/5 + 32 انجام می‌شود. برای جلوگیری از تقسیم صحیح، 9/5 را به‌صورت 9.0/5.0 یا C * 9.0 / 5.0 بنویسید تا نتیجه اعشاری باشد.',
        points: [
            'فرمول: fahrenheit = celsius * 9.0 / 5.0 + 32.0.',
            'در C اگر 9/5 بنویسید تقسیم صحیح برابر 1 می‌شود و نتیجه کاملاً غلط است.',
            'تبدیل معکوس: C = (F - 32) * 5.0 / 9.0.',
            'برای چاپ جدول تبدیل از حلقه استفاده کنید و خروجی را با %.1f یا %.2f قالب‌بندی کنید.',
            'نقاط مرجع: 0°C = 32°F، 100°C = 212°F و -40°C = -40°F.'
        ],
        code: {
            caption: 'تبدیل سلسیوس به فارنهایت',
            lang: 'c',
            source: `#include <stdio.h>

double celsiusToFahrenheit(double celsius) {
    return celsius * 9.0 / 5.0 + 32.0;
}

int main(void) {
    for (double c = -40.0; c <= 100.0; c += 20.0) {
        printf("%6.1f C = %6.1f F\\n", c, celsiusToFahrenheit(c));
    }
    return 0;
}`
        },
        extra: {
            caption: 'خروجی مورد انتظار',
            lang: 'text',
            source: ` -40.0 C =  -40.0 F
 -20.0 C =   -4.0 F
   0.0 C =   32.0 F
  20.0 C =   68.0 F
  40.0 C =  104.0 F
  60.0 C =  140.0 F
  80.0 C =  176.0 F
 100.0 C =  212.0 F`
        },
        tip: 'در فرمول‌های اعشاری همیشه یکی از عملوندها را اعشاری بنویسید (مثل 9.0 / 5.0)؛ نوشتن 9 / 5 در C تقسیم صحیح است و نتیجه را از دست می‌دهد.'
    },
    {
        id: 'c-howto-armstrong-number',
        num: '93',
        title: 'Armstrong Number',
        group: 'C How To',
        summary: 'عدد آرمسترانگ عددی است که برابر مجموع توان‌های رقم‌هایش باشد، که توان برابر تعداد رقم‌هاست. برای اعداد سه‌رقمی، مجموع مکعب رقم‌ها باید با خود عدد برابر باشد؛ مثل 153 = 1³ + 5³ + 3³.',
        points: [
            'برای عدد n با d رقم، شرط آرمسترانگ بودن: مجموع رقم^d برابر n باشد.',
            'ابتدا تعداد رقم‌ها را بشمارید، سپس برای هر رقم توان d را حساب و جمع کنید.',
            'اعداد سه‌رقمی آرمسترانگ: 153، 370، 371 و 407.',
            'عدد منفی آرمسترانگ نیست و صفر به‌طور پیش‌فرض با مجموع 0 برابر است.',
            'توان را با حلقه یا تابع pow محاسبه کنید؛ برای اعداد کوچک حلقهٔ ضرب دقیق‌تر و بدون خطای شناور است.'
        ],
        code: {
            caption: 'بررسی عدد آرمسترانگ',
            lang: 'c',
            source: `#include <stdio.h>
#include <stdbool.h>

bool isArmstrong(int n) {
    if (n < 0) {
        return false;
    }

    int temp = n;
    int digits = 0;
    do {
        digits++;
        temp /= 10;
    } while (temp != 0);

    temp = n;
    long long sum = 0;
    while (temp > 0) {
        int digit = temp % 10;
        long long power = 1;
        for (int i = 0; i < digits; i++) {
            power *= digit;
        }
        sum += power;
        temp /= 10;
    }
    return sum == n;
}

int main(void) {
    printf("153: %s\\n", isArmstrong(153) ? "yes" : "no");
    printf("370: %s\\n", isArmstrong(370) ? "yes" : "no");
    printf("123: %s\\n", isArmstrong(123) ? "yes" : "no");
    return 0;
}`
        },
        extra: {
            caption: 'اعداد آرمسترانگ سه‌رقمی',
            lang: 'text',
            source: `153 = 1^3 + 5^3 + 3^3
370 = 3^3 + 7^3 + 0^3
371 = 3^3 + 7^3 + 1^3
407 = 4^3 + 0^3 + 7^3`
        },
        tip: 'تعداد رقم‌ها را قبل از محاسبهٔ توان بشمارید چون توان هر رقم به تعداد کل رقم‌ها بستگی دارد؛ برای اعداد بزرگ از long long برای مجموع استفاده کنید تا سرریز نشود.'
    },
    {
        id: 'c-howto-random-number',
        num: '94',
        title: 'Random Number',
        group: 'C How To',
        summary: 'برای تولید عدد تصادفی در C از rand و srand در stdlib.h استفاده می‌کنیم. srand((unsigned) time(NULL)) بذر را از ساعت سیستم می‌گیرد و فرمول min + rand() % (max - min + 1) عدد را به بازهٔ دلخواه محدود می‌کند.',
        points: [
            'srand را فقط یک بار در ابتدای برنامه صدا بزنید؛ تکرار آن در حلقه دنباله را خراب می‌کند.',
            'rand() عددی بین 0 و RAND_MAX برمی‌گرداند.',
            'بازهٔ [min, max]: min + rand() % (max - min + 1).',
            'برای اعداد اعشاری بین 0 و 1 از (double) rand() / RAND_MAX استفاده کنید.',
            'rand برای بازی و شبیه‌سازی خوب است اما برای رمزنگاری امن نیست؛ برای امنیت از مولد امن سیستم‌عامل استفاده کنید.',
            'برای تست‌های تکرارپذیر بذر ثابت مثل srand(1234) بگذارید.'
        ],
        code: {
            caption: 'تولید عدد تصادفی در بازهٔ دلخواه',
            lang: 'c',
            source: `#include <stdio.h>
#include <stdlib.h>
#include <time.h>

int randomInRange(int min, int max) {
    return min + rand() % (max - min + 1);
}

int main(void) {
    srand((unsigned int) time(NULL));

    printf("Lucky number: %d\\n", randomInRange(1, 100));
    printf("Dice roll: %d\\n", randomInRange(1, 6));
    printf("Random unit: %.4f\\n", (double) rand() / RAND_MAX);
    return 0;
}`
        },
        extra: {
            caption: 'خروجی نمونه (مقادیر هر اجرا متفاوت است)',
            lang: 'text',
            source: `Lucky number: 42
Dice roll: 5
Random unit: 0.7312`
        },
        tip: 'srand را یک بار صدا بزنید و اگر خروجی قابل تکرار برای تست می‌خواهید از بذر ثابت استفاده کنید؛ هرگز از rand برای تولید رمز یا توکن امنیتی استفاده نکنید.'
    },
    {
        id: 'c-howto-string-length-without-strlen',
        num: '95',
        title: 'String Length Without strlen()',
        group: 'C How To',
        summary: 'طول رشته در C با شمردن کاراکترها تا رسیدن به کاراکتر تهی \\0 به دست می‌آید. این کار پایهٔ درک رشته‌ها و آرایه‌های کاراکتری است و در پیاده‌سازی خود strlen هم همین روش استفاده می‌شود.',
        points: [
            'حلقه تا زمانی که text[length] != \\0 ادامه پیدا می‌کند و شمارنده را زیاد می‌کند.',
            'نوع خروجی باید size_t باشد تا با strlen استاندارد سازگار باشد.',
            'رشتهٔ خالی "" طول صفر دارد؛ کاراکتر \\0 شمرده نمی‌شود.',
            'پیش از پیمایش بررسی کنید اشاره‌گر NULL نباشد.',
            'برای رشته‌های بدون \\0 رفتار تابع نامعین است؛ همیشه بافر را به اندازهٔ کافی بزرگ و پایان‌یافته نگه دارید.'
        ],
        code: {
            caption: 'محاسبهٔ طول رشته با حلقه',
            lang: 'c',
            source: `#include <stdio.h>
#include <stddef.h>

size_t stringLength(const char *text) {
    if (text == NULL) {
        return 0;
    }

    size_t length = 0;
    while (text[length] != '\\0') {
        length++;
    }
    return length;
}

int main(void) {
    const char *words[] = {"", "C", "Hello", "Hello World"};
    for (int i = 0; i < 4; i++) {
        printf("\\"%s\\" -> %zu\\n", words[i], stringLength(words[i]));
    }
    return 0;
}`
        },
        extra: {
            caption: 'خروجی مورد انتظار',
            lang: 'text',
            source: `"" -> 0
"C" -> 1
"Hello" -> 5
"Hello World" -> 11`
        },
        tip: 'کاراکتر پایان رشته \\0 بخشی از طول نیست؛ اندازهٔ بافر باید حداقل طول + ۱ باشد تا جای آن باقی بماند.'
    },
    {
        id: 'c-howto-count-words',
        num: '96',
        title: 'Count Words',
        group: 'C How To',
        summary: 'برای شمردن کلمات یک جمله، هر بار از فاصله (یا فضای خالی) وارد کلمه می‌شویم شمارنده را یکی زیاد می‌کنیم. استفاده از isspace باعث می‌شود فاصله، تب و خط جدید همه به‌درستی مدیریت شوند.',
        points: [
            'متغیر inWord وضعیت قبلی را نگه می‌دارد: اگر کاراکتر قبلی فاصله و فعلی غیرفاصله بود، یک کلمهٔ جدید شروع شده است.',
            'isspace((unsigned char) ch) فاصله، تب، خط جدید و ... را تشخیص می‌دهد.',
            'ورودی با فاصله‌های اضافی در ابتدا، انتها یا وسط نباید کلمات را دوباره بشمارد.',
            'رشتهٔ خالی یا فقط فاصله باید صفر کلمه بدهد.',
            'همین منطق پایهٔ شمارش کلمات در فایل‌ها و پارسرهای ساده است.'
        ],
        code: {
            caption: 'شمارش کلمات یک رشته',
            lang: 'c',
            source: `#include <stdio.h>
#include <ctype.h>
#include <stdbool.h>

int countWords(const char *text) {
    int count = 0;
    bool inWord = false;

    for (int i = 0; text[i] != '\\0'; i++) {
        unsigned char ch = (unsigned char) text[i];
        if (isspace(ch)) {
            inWord = false;
        } else if (!inWord) {
            inWord = true;
            count++;
        }
    }
    return count;
}

int main(void) {
    const char *lines[] = {
        "C is a powerful language",
        "   extra   spaces   here  ",
        "",
        "one"
    };

    for (int i = 0; i < 4; i++) {
        printf("\\"%s\\" -> %d words\\n", lines[i], countWords(lines[i]));
    }
    return 0;
}`
        },
        extra: {
            caption: 'خروجی مورد انتظار',
            lang: 'text',
            source: `"C is a powerful language" -> 5 words
"   extra   spaces   here  " -> 3 words
"" -> 0 words
"one" -> 1 words`
        },
        tip: 'برای تشخیص شروع کلمه باید حالت قبلی (inWord) را نگه دارید؛ اگر فقط هر کاراکتر غیرفاصله را بشمارید، هر حرف یک کلمه حساب می‌شود.'
    },
    {
        id: 'c-howto-count-vowels-in-a-string',
        num: '97',
        title: 'Count Vowels in a String',
        group: 'C How To',
        summary: 'برای شمردن حروف صدادار (a, e, i, o, u) رشته را کاراکتر به کاراکتر پیمایش می‌کنیم، حرف را به حروف کوچک تبدیل می‌کنیم تا حروف بزرگ هم شمرده شوند و در صورت تطابق شمارنده را زیاد می‌کنیم.',
        points: [
            'حروف صدادار انگلیسی: a، e، i، o، u (به بزرگی و کوچکی حروف حساس نباشید).',
            'tolower((unsigned char) ch) کاراکتر را به lowercase تبدیل می‌کند.',
            'می‌توانید از switch یا strchr("aeiou", ch) روی نسخهٔ lowercase استفاده کنید.',
            'ورودی NULL یا رشتهٔ خالی باید صفر برگرداند.',
            'برای حروف صدادار فارسی باید مجموعهٔ حروف موردنظر را جداگانه تعریف کنید؛ این تابع برای الفبای انگلیسی است.'
        ],
        code: {
            caption: 'شمارش حروف صدادار انگلیسی',
            lang: 'c',
            source: `#include <stdio.h>
#include <ctype.h>
#include <stdbool.h>

bool isVowel(char ch) {
    char lower = (char) tolower((unsigned char) ch);
    switch (lower) {
        case 'a': case 'e': case 'i': case 'o': case 'u':
            return true;
        default:
            return false;
    }
}

int countVowels(const char *text) {
    int count = 0;
    for (int i = 0; text[i] != '\\0'; i++) {
        if (isVowel(text[i])) {
            count++;
        }
    }
    return count;
}

int main(void) {
    const char *samples[] = {
        "Hello World",
        "AEIOU",
        "rhythm",
        "C Programming"
    };
    for (int i = 0; i < 4; i++) {
        printf("\\"%s\\" -> %d vowels\\n", samples[i], countVowels(samples[i]));
    }
    return 0;
}`
        },
        extra: {
            caption: 'خروجی مورد انتظار',
            lang: 'text',
            source: `"Hello World" -> 3 vowels
"AEIOU" -> 5 vowels
"rhythm" -> 0 vowels
"C Programming" -> 3 vowels`
        },
        tip: 'حروف بزرگ را با tolower یکی کنید تا AEIOU هم شمرده شود و در فراخوانی ctype همیشه کاراکتر را به unsigned char تبدیل کنید تا برای بایت‌های بالای 127 رفتار تعریف‌نشده رخ ندهد.'
    },
    {
        id: 'c-howto-remove-vowels',
        num: '98',
        title: 'Remove Vowels',
        group: 'C How To',
        summary: 'برای حذف حروف صدادار از رشته، رشته را با دو اندیس پیمایش می‌کنیم: اندیس خواندن همهٔ کاراکترها را می‌بیند و اندیس نوشتن فقط کاراکترهای غیرصدا را در جای خود می‌نویسد. در پایان کاراکتر تهی را قرار می‌دهیم.',
        points: [
            'این روش درجا (In-place) روی آرایهٔ قابل تغییر کار می‌کند و حافظهٔ اضافه نمی‌خواهد.',
            'حلقه: for (read = 0; text[read] != \\0; read++) و اگر صدادار نبود text[write++] = text[read].',
            'در پایان text[write] = \\0 قرار دهید تا رشته کوتاه‌شده معتبر باشد.',
            'رشتهٔ لفظی (const char *) قابل تغییر نیست؛ آن را در آرایهٔ char کپی کنید یا همان‌جا با char text[] = "..." تعریف کنید.',
            'حروف بزرگ و کوچک را با tolower یکسان بررسی کنید.'
        ],
        code: {
            caption: 'حذف حروف صدادار از رشته',
            lang: 'c',
            source: `#include <stdio.h>
#include <ctype.h>
#include <stdbool.h>

bool isVowel(char ch) {
    char lower = (char) tolower((unsigned char) ch);
    return lower == 'a' || lower == 'e' || lower == 'i' ||
           lower == 'o' || lower == 'u';
}

void removeVowels(char *text) {
    int write = 0;
    for (int read = 0; text[read] != '\\0'; read++) {
        if (!isVowel(text[read])) {
            text[write++] = text[read];
        }
    }
    text[write] = '\\0';
}

int main(void) {
    char text[] = "Hello C Programming";
    printf("before: %s\\n", text);
    removeVowels(text);
    printf("after:  %s\\n", text);
    return 0;
}`
        },
        extra: {
            caption: 'خروجی مورد انتظار',
            lang: 'text',
            source: `before: Hello C Programming
after:  Hll C Prgrmmng`
        },
        tip: 'فراموش‌نکردن \\0 انتهایی در تابع حذف ضروری است؛ بدون آن رشته در کاراکترهای قدیمی باقی‌مانده ادامه پیدا می‌کند و چاپ یا توابع رشته‌ای نتیجهٔ غلط می‌دهند.'
    },
    {
        id: 'c-howto-count-digits-in-a-string',
        num: '99',
        title: 'Count Digits in a String',
        group: 'C How To',
        summary: 'برای شمردن رقم‌های داخل یک رشته، هر کاراکتر را با isdigit بررسی می‌کنیم. این تابع برای کاراکترهای 0 تا 9 مقدار غیرصفر برمی‌گرداند و برای بقیه صفر است، پس نیازی به مقایسه‌های زنجیره‌ای نیست.',
        points: [
            'isdigit((unsigned char) ch) در ctype.h تعریف شده است.',
            'کاراکتر را به unsigned char تبدیل کنید تا برای مقادیر منفی char رفتار تعریف‌نشده رخ ندهد.',
            'می‌توانید هم‌زمان تعداد حروف، فاصله‌ها و سایر کاراکترها را هم بشمارید.',
            'به رشته‌هایی مثل "v1.2.3" دقت کنید: سه رقم دارد و نقطه‌ها شمرده نمی‌شوند.',
            'اگر رشته NULL باشد تابع باید صفر برگرداند یا خطا را گزارش کند.'
        ],
        code: {
            caption: 'شمارش رقم‌های یک رشته',
            lang: 'c',
            source: `#include <stdio.h>
#include <ctype.h>

int countDigits(const char *text) {
    if (text == NULL) {
        return 0;
    }

    int count = 0;
    for (int i = 0; text[i] != '\\0'; i++) {
        if (isdigit((unsigned char) text[i])) {
            count++;
        }
    }
    return count;
}

int main(void) {
    const char *samples[] = {
        "abc123",
        "2024-12-29",
        "no digits",
        "v1.2.3"
    };

    for (int i = 0; i < 4; i++) {
        printf("\\"%s\\" -> %d digits\\n", samples[i], countDigits(samples[i]));
    }
    return 0;
}`
        },
        extra: {
            caption: 'خروجی مورد انتظار',
            lang: 'text',
            source: `"abc123" -> 3 digits
"2024-12-29" -> 8 digits
"no digits" -> 0 digits
"v1.2.3" -> 3 digits`
        },
        tip: 'برای شمارش رقم‌ها به‌جای شرط ch >= \'0\' && ch <= \'9\' از isdigit استفاده کنید تا کد خواناتر و سازگار با locale باشد؛ تبدیل به unsigned char را فراموش نکنید.'
    },
    {
        id: 'c-howto-reverse-a-string',
        num: '100',
        title: 'Reverse a String',
        group: 'C How To',
        summary: 'معکوس‌کردن رشته درجا با دو اشاره‌گر انجام می‌شود: یکی از ابتدا و دیگری از انتها، تا وقتی به هم نرسیده‌اند کاراکترها را جابه‌جا می‌کنیم. ابتدا طول رشته را پیدا می‌کنیم تا اندیس آخر مشخص شود.',
        points: [
            'اندیس چپ از 0 شروع و اندیس راست از length - 1 شروع می‌شود.',
            'تا وقتی left < right کاراکترها جابه‌جا و سپس left++ و right-- می‌شوند.',
            'رشته باید قابل تغییر باشد (آرایهٔ char)، نه رشتهٔ لفظی const.',
            'رشتهٔ خالی و رشتهٔ یک‌کاراکتری بدون تغییر برمی‌گردند.',
            'می‌توانید نسخهٔ غیردرجا با بافر خروجی هم بنویسید که کاراکتر i را در خروجی[length - 1 - i] قرار می‌دهد.'
        ],
        code: {
            caption: 'معکوس‌کردن رشته درجا',
            lang: 'c',
            source: `#include <stdio.h>
#include <string.h>

void reverseString(char *text) {
    size_t left = 0;
    size_t right = strlen(text);

    if (right == 0) {
        return;
    }
    right--;

    while (left < right) {
        char temp = text[left];
        text[left] = text[right];
        text[right] = temp;
        left++;
        right--;
    }
}

int main(void) {
    char word[] = "Hello C";
    printf("before: %s\\n", word);
    reverseString(word);
    printf("after:  %s\\n", word);
    return 0;
}`
        },
        extra: {
            caption: 'خروجی مورد انتظار',
            lang: 'text',
            source: `before: Hello C
after:  C olleH`
        },
        tip: 'برای اندیس راست از length - 1 استفاده کنید نه length؛ در غیر این صورت \\0 انتهایی جابه‌جا می‌شود و رشته خراب یا کوتاه می‌شود.'
    }
);
