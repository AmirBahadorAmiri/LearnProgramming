COURSE_LESSONS.push(
    {
        id: 'c-arrays',
        num: '17',
        title: 'C Arrays',
        group: 'C Arrays, Strings and Input',
        summary: 'آرایه مجموعه‌ای از عناصر هم‌نوع است که پشت سر هم در حافظه ذخیره می‌شوند و با اندیس از 0 تا n-1 به آن‌ها دسترسی داریم. C مرز آرایه را بررسی نمی‌کند، پس رعایت محدوده وظیفهٔ برنامه‌نویس است.',
        points: [
            'تعریف: int scores[5] = {90, 85, 70, 60, 88}; یا بدون مقدار اولیه؛ با مقداردهی جزئی بقیهٔ عناصر صفر می‌شوند و int a[] = {1, 2, 3}; اندازه را از تعداد مقادیر می‌گیرد.',
            'اندیس از صفر شروع می‌شود: اولین عنصر a[0] و آخرین عنصر a[n-1] است؛ دسترسی خارج از محدوده رفتار تعریف‌نشده دارد.',
            'اندازهٔ آرایه: sizeof(arr) / sizeof(arr[0]) تعداد عناصر را می‌دهد، اما وقتی آرایه به تابع پاس داده می‌شود به اشاره‌گر تبدیل می‌شود و باید اندازه را جداگانه فرستاد.',
            'پیمایش با حلقهٔ for از 0 تا size-1 انجام می‌شود؛ آرایه را نمی‌توان با = کپی کرد و باید عنصر به عنصر کپی شود.',
            'آرایه‌های چندبعدی: int matrix[2][3]; و دسترسی با matrix[row][col]؛ عناصر در حافظه ردیف‌به‌ردیف (Row-Major) چیده می‌شوند.',
            'مثال واقعی: ذخیرهٔ نمرات کلاس، محاسبهٔ میانگین، کمینه و بیشینه.',
            'چالش کد: میانگین و بیشترین مقدار آرایهٔ نمرات را حساب کنید.'
        ],
        table: {
            headers: ['تعریف', 'توضیح'],
            rows: [
                ['int a[5];', 'پنج خانهٔ بدون مقدار اولیه'],
                ['int a[5] = {1, 2};', 'عناصر 1, 2, 0, 0, 0'],
                ['int a[] = {1, 2, 3};', 'اندازه به‌طور خودکار 3 می‌شود'],
                ['a[5]', 'دسترسی خارج از محدوده و رفتار تعریف‌نشده'],
                ['int m[2][3];', 'دو سطر و سه ستون']
            ]
        },
        code: {
            caption: 'جمع، میانگین و بیشینهٔ آرایه',
            lang: 'c',
            source: `#include <stdio.h>

int main(void) {
    int scores[] = {90, 85, 70, 60, 88};
    int size = (int) (sizeof(scores) / sizeof(scores[0]));
    int sum = 0;
    int max = scores[0];

    for (int i = 0; i < size; i++) {
        sum += scores[i];
        if (scores[i] > max) {
            max = scores[i];
        }
    }

    printf("Count: %d\\n", size);
    printf("Sum: %d\\n", sum);
    printf("Average: %.2f\\n", (double) sum / size);
    printf("Max: %d\\n", max);
    return 0;
}`
        },
        extra: {
            caption: 'آرایهٔ دوبعدی و پیمایش تودرتو',
            lang: 'c',
            source: `#include <stdio.h>

int main(void) {
    int matrix[2][3] = {
        {1, 2, 3},
        {4, 5, 6}
    };

    int total = 0;
    for (int row = 0; row < 2; row++) {
        for (int col = 0; col < 3; col++) {
            printf("%3d", matrix[row][col]);
            total += matrix[row][col];
        }
        printf("\\n");
    }
    printf("Total: %d\\n", total);
    return 0;
}`
        },
        tip: 'sizeof روی پارامتر تابع که آرایه است اندازهٔ اشاره‌گر را می‌دهد نه کل آرایه؛ اندازهٔ آرایه را همیشه همراه آن به تابع پاس بدهید یا از یک ثابت برای ظرفیت استفاده کنید.'
    },
    {
        id: 'c-strings',
        num: '18',
        title: 'C Strings',
        group: 'C Arrays, Strings and Input',
        summary: 'در C رشته آرایه‌ای از کاراکترها است که با کاراکتر تهی \\0 پایان می‌یابد. رشتهٔ لفظی داخل علامت نقل‌قول نباید تغییر داده شود (تغییر آن رفتار تعریف‌نشده دارد) و sizeof آن یک بایت بیشتر از تعداد کاراکترها (برای \\0) است.',
        points: [
            'تعریف: char name[] = "Ali"; چهار بایت دارد یا char name[20] = "Ali";؛ کاراکتر تک‌نویسه‌ای در علامت \' و رشته در "..." نوشته می‌شود.',
            'کاراکتر تهی: \\0 پایان رشته را نشان می‌دهد؛ توابع رشته‌ای تا رسیدن به آن جلو می‌روند و اگر وجود نداشته باشد به حافظهٔ نامعتبر دسترسی می‌زنند.',
            'رشته و حلقه: می‌توان با حلقه تا رسیدن به \\0 طول رشته را شمرد یا کاراکترها را تغییر داد.',
            'کاراکترهای ویژه: \\n، \\t، \\\\، \\" و \\0 در رشته معنی خاص دارند؛ برای نوشتن مسیر ویندوز باید هر بک‌اسلش را دوبار نوشت.',
            'توابع string.h: strlen برای طول، strcpy و strncpy برای کپی، strcat و strncat برای الحاق، strcmp و strncmp برای مقایسه، strchr و strstr برای جستجو و strtok برای جداکردن قطعه‌ها.',
            'توابع ctype.h: isalpha، isdigit، isspace، isupper، islower، toupper و tolower؛ ورودی این توابع را به unsigned char تبدیل کنید.',
            'آرایه‌های رشته‌ها: char names[3][20] حافظهٔ قابل تغییر دارد و const char *names[] = {"Ali", "Sara"}; اشاره‌گر به رشته‌های ثابت است.',
            'چالش کد: رشته‌ای بخوانید و طول آن و تعداد حروف بزرگ را بشمارید.'
        ],
        table: {
            headers: ['تابع', 'کار', 'نکته'],
            rows: [
                ['strlen(s)', 'طول رشته بدون شمارش \\0', 'برگردانده‌شده size_t است'],
                ['strcpy(dst, src)', 'کپی رشته', 'فضای کافی dst را تضمین کنید'],
                ['strncpy(dst, src, n)', 'کپی حداکثر n کاراکتر', 'ممکن است \\0 نگذارد'],
                ['strcat(dst, src)', 'الحاق رشته', 'بافر بزرگ‌تر لازم است'],
                ['strcmp(a, b)', 'مقایسهٔ رشته‌ها', '0 یعنی مساوی'],
                ['strchr(s, c)', 'یافتن اولین کاراکتر c', 'در نبود c مقدار NULL'],
                ['strstr(s, sub)', 'یافتن زیررشته', 'در نبود مقدار NULL']
            ]
        },
        code: {
            caption: 'پیمایش رشته با حلقه و تبدیل به حروف بزرگ',
            lang: 'c',
            source: `#include <stdio.h>
#include <string.h>
#include <ctype.h>

int main(void) {
    char text[] = "Hello C";
    int length = 0;

    while (text[length] != '\\0') {
        length++;
    }
    printf("Length: %d (strlen: %zu)\\n", length, strlen(text));

    for (int i = 0; text[i] != '\\0'; i++) {
        text[i] = (char) toupper((unsigned char) text[i]);
    }
    printf("Upper: %s\\n", text);
    return 0;
}`
        },
        extra: {
            caption: 'آرایه‌ای از رشته‌ها و توابع string.h',
            lang: 'c',
            source: `#include <stdio.h>
#include <string.h>

int main(void) {
    const char *names[] = {"Ali", "Sara", "Reza"};
    for (int i = 0; i < 3; i++) {
        printf("%s (%zu)\\n", names[i], strlen(names[i]));
    }

    char target[32];
    strcpy(target, "Hello");
    strcat(target, " World");
    printf("Target: %s\\n", target);
    printf("Compare: %d\\n", strcmp("abc", "abd"));
    printf("Find: %s\\n", strstr("Hello World", "World"));
    return 0;
}`
        },
        tip: 'آرایه‌های کاراکتری را بعد از تعریف نمی‌توان با = مقداردهی کرد؛ از strcpy یا snprintf استفاده کنید و در محاسبهٔ اندازهٔ بافر همیشه یک بایت برای \\0 در نظر بگیرید.'
    },
    {
        id: 'c-user-input',
        num: '19',
        title: 'C User Input',
        group: 'C Arrays, Strings and Input',
        summary: 'برای خواندن ورودی کاربر از scanf برای توکن‌های ساده و از fgets برای خواندن یک خط کامل استفاده می‌شود. همیشه باید مقدار برگشتی تابع و طول بافر را بررسی کرد.',
        points: [
            'scanf با مشخصه و آدرس متغیر کار می‌کند: scanf("%d", &age)؛ مقدار برگشتی تعداد ورودی‌های موفق یا EOF است.',
            'خواندن رشته با %s در اولین فاصلهٔ خالی متوقف می‌شود و بدون تعیین پهنا می‌تواند بافر را سرریز کند؛ از %19s (اندازه منهای یک) یا fgets استفاده کنید.',
            'fgets(buf, sizeof buf, stdin) یک خط کامل شامل \\n را می‌خواند و در صورت وجود جا، \\0 را اضافه می‌کند؛ \\n انتهایی را با strcspn یا حلقه حذف کنید.',
            'ترکیب scanf و fgets: کاراکتر خط جدید باقی‌مانده باعث می‌شود fgets بعدی رشتهٔ خالی بخواند؛ با getchar پاکش کنید یا در کل برنامه از fgets استفاده کنید.',
            'sscanf یک رشتهٔ خوانده‌شده را با قالب دلخواه تجزیه می‌کند و برای اعتبارسنجی ورودی خط‌به‌خط مناسب است.',
            'هرگز از gets استفاده نکنید؛ حذف شده است و سرریز بافر ایجاد می‌کند.',
            'مثال واقعی: خواندن نام و سن و نمایش پیام؛ برای اعداد حساس از strtol استفاده کنید.'
        ],
        table: {
            headers: ['تابع', 'کار', 'نکته'],
            rows: [
                ['scanf("%d", &x)', 'خواندن عدد صحیح', 'مقدار برگشتی را بررسی کنید'],
                ['scanf("%19s", buf)', 'خواندن یک کلمه با محدودیت طول', 'در فاصلهٔ خالی متوقف می‌شود'],
                ['fgets(buf, n, stdin)', 'خواندن یک خط کامل', '\\n را در بافر نگه می‌دارد'],
                ['sscanf(line, ...)', 'تجزیهٔ یک رشته', 'برای اعتبارسنجی مناسب است'],
                ['getchar()', 'خواندن یک کاراکتر', 'برای پاک‌کردن \\n باقی‌مانده']
            ]
        },
        code: {
            caption: 'خواندن نام با fgets و سن با scanf',
            lang: 'c',
            source: `#include <stdio.h>
#include <string.h>

int main(void) {
    char name[50];
    int age;

    printf("Enter your name: ");
    if (fgets(name, sizeof(name), stdin) == NULL) {
        return 1;
    }
    name[strcspn(name, "\\n")] = '\\0';

    printf("Enter your age: ");
    if (scanf("%d", &age) != 1) {
        printf("Invalid age\\n");
        return 1;
    }

    printf("Hello %s, next year you will be %d.\\n", name, age + 1);
    return 0;
}`
        },
        extra: {
            caption: 'خواندن یک خط و تجزیهٔ آن با sscanf',
            lang: 'c',
            source: `#include <stdio.h>

int main(void) {
    char line[100];
    printf("Enter two numbers: ");
    if (fgets(line, sizeof(line), stdin) == NULL) {
        return 1;
    }

    long a, b;
    char extra;
    if (sscanf(line, "%ld %ld %c", &a, &b, &extra) != 2) {
        printf("Please enter exactly two numbers.\\n");
        return 1;
    }
    printf("Sum: %ld\\n", a + b);
    return 0;
}`
        },
        tip: 'مقدار برگشتی scanf و fgets را همیشه بررسی کنید؛ در scanf برای رشته‌ها پهنا بدهید و در fgets اندازهٔ بافر را درست بفرستید تا سرریز رخ ندهد.'
    }
);
