COURSE_LESSONS.push(
    {
        id: 'c-if-else',
        num: '12',
        title: 'C If...Else',
        group: 'C Control Flow',
        summary: 'ساختار if و else برای تصمیم‌گیری بر اساس شرط است. اگر شرط درست باشد بلوک if و در غیر این صورت بلوک else اجرا می‌شود؛ با else if می‌توان چند حالت را بررسی کرد و با عملگر شرطی شرط ساده را در یک خط نوشت.',
        points: [
            'if: اگر شرط غیرصفر (درست) باشد بلوک داخل آکولاد اجرا می‌شود.',
            'else: فقط زمانی اجرا می‌شود که شرط if غلط باشد و می‌تواند همراه if بیاید.',
            'else if: زنجیره‌ای از شرط‌ها؛ اولین شرط درست اجرا می‌شود و شرط‌های بعدی بررسی نمی‌شوند.',
            'Short Hand If: عملگر شرطی به شکل condition ? valueIfTrue : valueIfFalse است.',
            'Nested If: if داخل if؛ با آکولاد و تو رفتگی مناسب خوانایی را حفظ کنید.',
            'عملگرهای منطقی: ترکیب شرط‌ها با && (و)، || (یا) و ! (نقیض) با ارزیابی کوتاه‌مدار.',
            'مثال واقعی: تعیین رتبهٔ دانش‌آموز بر اساس نمره یا بررسی مجاز بودن ورود کاربر.',
            'چالش کد: نمره را از ورودی بگیرید و رتبهٔ A، B، C یا F را چاپ کنید.'
        ],
        table: {
            headers: ['شرط', 'معنی'],
            rows: [
                ['score >= 90', 'رتبهٔ A'],
                ['score >= 75 && score < 90', 'رتبهٔ B'],
                ['score >= 50 && score < 75', 'رتبهٔ C'],
                ['score < 50', 'رتبهٔ F'],
                ['age >= 18 && hasTicket', 'ورود مجاز']
            ]
        },
        code: {
            caption: 'if، else if و else',
            lang: 'c',
            source: `#include <stdio.h>

int main(void) {
    int score = 82;

    if (score >= 90) {
        printf("Grade: A\\n");
    } else if (score >= 75) {
        printf("Grade: B\\n");
    } else if (score >= 50) {
        printf("Grade: C\\n");
    } else {
        printf("Grade: F\\n");
    }
    return 0;
}`
        },
        extra: {
            caption: 'عملگر شرطی و if تودرتو',
            lang: 'c',
            source: `#include <stdio.h>

int main(void) {
    int age = 20;
    int hasTicket = 1;

    const char *status = (age >= 18) ? "allowed" : "blocked";
    printf("Age check: %s\\n", status);

    if (hasTicket) {
        if (age >= 18) {
            printf("Welcome to the show!\\n");
        } else {
            printf("Need an adult.\\n");
        }
    } else {
        printf("No ticket.\\n");
    }
    return 0;
}`
        },
        tip: 'همیشه بعد از if و else از آکولاد استفاده کنید تا افزودن دستور بعدی منطق را خراب نکند؛ در شرط‌ها به‌جای = از == استفاده کنید.'
    },
    {
        id: 'c-switch',
        num: '13',
        title: 'C Switch',
        group: 'C Control Flow',
        summary: 'switch انتخاب چندشاخه‌ای بر اساس مقدار یک عبارت صحیح است. هر case یک مقدار ثابت دارد و break از switch خارج می‌شود؛ default حالت پیش‌فرض است.',
        points: [
            'switch فقط روی عبارت‌های صحیح (int، char و enum) کار می‌کند نه رشته یا float.',
            'مقدار هر case باید ثابت و یکتا باشد؛ بعد از هر case معمولاً break می‌گذاریم تا اجرا به case بعدی سرریز نکند.',
            'Fallthrough: اگر break نباشد اجرا به case بعدی ادامه می‌یابد؛ گاهی برای گروه‌بندی چند حالت عمدی است.',
            'default اختیاری است و وقتی هیچ case منطبق نباشد اجرا می‌شود.',
            'switch جایگزین خوانا برای زنجیرهٔ طولانی else if روی یک متغیر است.',
            'چالش کد: روز هفته یا گزینهٔ یک منوی ماشین‌حساب را با switch تشخیص دهید.'
        ],
        code: {
            caption: 'switch ساده با break و default',
            lang: 'c',
            source: `#include <stdio.h>

int main(void) {
    int day = 3;

    switch (day) {
        case 1:
            printf("Saturday\\n");
            break;
        case 2:
            printf("Sunday\\n");
            break;
        case 3:
            printf("Monday\\n");
            break;
        default:
            printf("Other day\\n");
            break;
    }
    return 0;
}`
        },
        extra: {
            caption: 'چالش کد: بررسی حرف صدادار با fallthrough',
            lang: 'c',
            source: `#include <stdio.h>

int main(void) {
    char ch = 'e';

    switch (ch) {
        case 'a':
        case 'e':
        case 'i':
        case 'o':
        case 'u':
            printf("Vowel\\n");
            break;
        default:
            printf("Consonant\\n");
            break;
    }
    return 0;
}`
        },
        tip: 'فراموش‌کردن break باعث fallthrough ناخواسته می‌شود؛ اگر عمداً از fallthrough استفاده می‌کنید، با کامنت مشخص کنید تا خوانندهٔ کد آن را اشتباه نگیرد.'
    },
    {
        id: 'c-while-loop',
        num: '14',
        title: 'C While Loop',
        group: 'C Control Flow',
        summary: 'حلقهٔ while تا وقتی شرط درست است بلوک را تکرار می‌کند و شرط را قبل از هر تکرار بررسی می‌کند. do-while بلوک را یک بار قبل از بررسی شرط اجرا می‌کند، پس بدنهٔ آن حداقل یک بار اجرا می‌شود.',
        points: [
            'ساختار while (condition) { ... }: شرط قبل از هر تکرار بررسی می‌شود و اگر از ابتدا غلط باشد بدنه اجرا نمی‌شود.',
            'ساختار do { ... } while (condition);: بدنه یک بار اجرا و سپس شرط بررسی می‌شود؛ بعد از while نقطه‌ویرگول لازم است.',
            'متغیر حلقه را داخل بدنه به‌روزرسانی کنید وگرنه حلقه بی‌پایان می‌شود.',
            'break از حلقه خارج می‌شود و continue به بررسی شرط بعدی می‌رود.',
            'مثال واقعی: شمارش معکوس، تکرار خواندن ورودی تا مقدار معتبر یا پردازش رقم‌های یک عدد.',
            'چالش کد: برنامه‌ای بنویسید که تا ورود عدد 2 از کاربر ادامه دهد.'
        ],
        code: {
            caption: 'حلقهٔ while برای شمارش معکوس',
            lang: 'c',
            source: `#include <stdio.h>

int main(void) {
    int count = 5;

    while (count > 0) {
        printf("Count: %d\\n", count);
        count--;
    }
    printf("Liftoff!\\n");
    return 0;
}`
        },
        extra: {
            caption: 'حلقهٔ do-while برای خواندن ورودی',
            lang: 'c',
            source: `#include <stdio.h>

int main(void) {
    int choice;

    do {
        printf("1) Continue  2) Exit: ");
        if (scanf("%d", &choice) != 1) {
            printf("Invalid input\\n");
            return 1;
        }
    } while (choice != 2);

    printf("Done\\n");
    return 0;
}`
        },
        tip: 'شرط do-while بعد از بلوک و همراه نقطه‌ویرگول می‌آید؛ اگر متغیر حلقه را به‌روزرسانی نکنید یا شرط را اشتباه بنویسید، برنامه در حلقهٔ بی‌پایان گیر می‌کند.'
    },
    {
        id: 'c-for-loop',
        num: '15',
        title: 'C For Loop',
        group: 'C Control Flow',
        summary: 'حلقهٔ for وقتی تعداد تکرار مشخص است به کار می‌رود: مقدار اولیه، شرط ادامه و تغییر متغیر در یک خط نوشته می‌شوند. حلقه‌های تودرتو برای پیمایش ساختارهای چندبعدی مثل جدول ضرب یا ماتریس استفاده می‌شوند.',
        points: [
            'ساختار for (init; condition; update) { ... }: init یک بار، شرط قبل از هر تکرار و update بعد از هر تکرار اجرا می‌شود.',
            'می‌توان چند متغیر را با ویرگول مدیریت کرد: for (int i = 0, j = 10; i < j; i++, j--).',
            'در C99 و بعد می‌توان متغیر حلقه را داخل خود for تعریف کرد و دامنهٔ آن فقط همان حلقه است.',
            'break از حلقه خارج می‌شود و continue بعد از اجرای update به بررسی شرط می‌رود.',
            'حلقهٔ تودرتو: برای هر مقدار حلقهٔ بیرونی، حلقهٔ درونی کامل اجرا می‌شود.',
            'مثال واقعی: چاپ جدول ضرب، پیمایش آرایه یا محاسبهٔ جمع اعداد ۱ تا ۵.',
            'چالش کد: با حلقهٔ تودرتو یک مثلث ستاره‌ای چاپ کنید.'
        ],
        code: {
            caption: 'حلقهٔ for و حلقهٔ تودرتو',
            lang: 'c',
            source: `#include <stdio.h>

int main(void) {
    int sum = 0;
    for (int i = 1; i <= 5; i++) {
        sum += i;
    }
    printf("Sum 1..5 = %d\\n", sum);

    for (int row = 1; row <= 3; row++) {
        for (int col = 1; col <= 4; col++) {
            printf("%2d ", row * col);
        }
        printf("\\n");
    }
    return 0;
}`
        },
        extra: {
            caption: 'چالش کد: مثلث ستاره‌ای',
            lang: 'c',
            source: `#include <stdio.h>

int main(void) {
    int rows = 5;

    for (int i = 1; i <= rows; i++) {
        for (int j = 1; j <= i; j++) {
            printf("*");
        }
        printf("\\n");
    }
    return 0;
}`
        },
        tip: 'در حلقهٔ تودرتو برای هر حلقه نام متغیر جداگانه بگذارید و شرط‌های < و <= را دقیق بنویسید؛ خطای یکی‌کم و یکی‌زیاد رایج‌ترین خطای حلقه‌ها است.'
    },
    {
        id: 'c-break-continue',
        num: '16',
        title: 'C Break/Continue',
        group: 'C Control Flow',
        summary: 'با break از حلقه یا switch فوراً خارج می‌شویم و با continue بقیهٔ بدنهٔ تکرار جاری را رد می‌کنیم و به تکرار بعدی می‌رویم. هر دو فقط روی نزدیک‌ترین حلقه یا switch اثر می‌گذارند.',
        points: [
            'break اجرای حلقه را همان‌جا متوقف می‌کند و کنترل به اولین دستور بعد از حلقه می‌رسد؛ در switch هم از خود switch خارج می‌شود.',
            'continue بقیهٔ دستورهای بدنهٔ تکرار جاری را نادیده می‌گیرد و سراغ تکرار بعدی می‌رود.',
            'در حلقه‌های تودرتو break و continue فقط روی حلقهٔ درونی اثر دارند، نه هر دو حلقه.',
            'در for، بعد از continue ابتدا عبارت update اجرا و سپس شرط بررسی می‌شود؛ در while اگر به‌روزرسانی بعد از continue باشد ممکن است حلقه بی‌پایان شود.',
            'برای خروج از چند حلقهٔ تودرتو می‌توان از یک متغیر پرچم یا goto استفاده کرد، اما معمولاً شکستن منطق به تابع تمیزتر است.'
        ],
        code: {
            caption: 'break و continue در حلقهٔ for',
            lang: 'c',
            source: `#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 10; i++) {
        if (i == 4) {
            continue;  // پرش از ۴
        }
        if (i == 8) {
            break;     // توقف در ۸
        }
        printf("%d ", i);
    }
    printf("\\n");
    return 0;
}`
        },
        extra: {
            caption: 'نکتهٔ continue در while',
            lang: 'c',
            source: `#include <stdio.h>

int main(void) {
    int i = 1;
    while (i <= 5) {
        i++;              // به‌روزرسانی قبل از continue
        if (i == 3) {
            continue;
        }
        printf("%d ", i);
    }
    printf("\\n");
    return 0;
}`
        },
        tip: 'در while پیش از continue متغیر حلقه را به‌روزرسانی کنید تا حلقه بی‌پایان نشود؛ در for این کار خودکار انجام می‌شود چون update پس از continue اجرا می‌گردد.'
    }
);
