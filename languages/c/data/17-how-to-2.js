COURSE_LESSONS.push(
    {
        id: 'c-howto-palindrome-check',
        num: '101',
        title: 'Palindrome Check',
        group: 'C How To',
        summary: 'رشتهٔ پالیندروم (متقارن) رشته‌ای است که از دو طرف خوانده شود یکسان باشد؛ مثل "level" یا "A man, a plan, a canal: Panama". الگوریتم دو اشاره‌گر از ابتدا و انتها حرکت می‌کند، کاراکترهای غیرحرفی و فاصله‌ها را نادیده می‌گیرد و حروف را بدون حساسیت به بزرگی و کوچکی مقایسه می‌کند.',
        points: [
            'دو اندیس left و right را از دو سر رشته شروع کنید و تا left < right ادامه دهید.',
            'کاراکترهای غیرالفبایی و غیرعددی را با isalnum رد کنید و برای مقایسه به حروف کوچک تبدیل کنید.',
            'اگر کاراکترهای معتبر دو طرف برابر نبودند، رشته پالیندروم نیست.',
            'بررسی NULL و رشتهٔ خالی را فراموش نکنید؛ رشتهٔ خالی معمولاً پالیندروم در نظر گرفته می‌شود.',
            'اگر فقط مقایسهٔ ساده و بدون نادیده‌گرفتن علائم می‌خواهید، شرط isalnum را حذف کنید.'
        ],
        code: {
            caption: 'بررسی پالیندروم بودن رشته',
            lang: 'c',
            source: `#include <stdio.h>
#include <ctype.h>
#include <stdbool.h>
#include <string.h>

bool isPalindrome(const char *text) {
    if (text == NULL) {
        return false;
    }

    int left = 0;
    int right = (int) strlen(text) - 1;

    while (left < right) {
        while (left < right && !isalnum((unsigned char) text[left])) {
            left++;
        }
        while (left < right && !isalnum((unsigned char) text[right])) {
            right--;
        }

        char a = (char) tolower((unsigned char) text[left]);
        char b = (char) tolower((unsigned char) text[right]);
        if (a != b) {
            return false;
        }
        left++;
        right--;
    }
    return true;
}

int main(void) {
    const char *samples[] = {
        "level",
        "A man, a plan, a canal: Panama",
        "hello",
        ""
    };

    for (int i = 0; i < 4; i++) {
        printf("\\"%s\\" -> %s\\n", samples[i],
               isPalindrome(samples[i]) ? "palindrome" : "not palindrome");
    }
    return 0;
}`
        },
        extra: {
            caption: 'خروجی مورد انتظار',
            lang: 'text',
            source: `"level" -> palindrome
"A man, a plan, a canal: Panama" -> palindrome
"hello" -> not palindrome
"" -> palindrome`
        },
        tip: 'در حلقهٔ دو اشاره‌گری حتماً شرط left < right را داخل حلقه‌های skip هم تکرار کنید؛ در غیر این صورت اشاره‌گر ممکن است از مرز رشته عبور کند.'
    },
    {
        id: 'c-howto-check-anagram',
        num: '102',
        title: 'Check Anagram',
        group: 'C How To',
        summary: 'دو رشته آناگرام هستند اگر حروف یکسان با تعداد یکسان داشته باشند؛ مثل "listen" و "silent". روش ساده و سریع، شمردن تکرار هر حرف در یک آرایهٔ ۲۵۶ عضوی و کم‌کردن شمارش رشتهٔ دوم است.',
        points: [
            'آرایهٔ counts[256] = {0} برای هر بایت کاراکتر یک شمارنده دارد.',
            'برای هر حرف در رشتهٔ اول counts[c]++ و برای هر حرف در رشتهٔ دوم counts[c]-- انجام دهید.',
            'فاصله‌ها و علائم را با isalnum نادیده بگیرید و حروف را به lowercase تبدیل کنید.',
            'در پایان بررسی کنید همهٔ شمارنده‌ها صفر باشند؛ اگر یکی ناصفر بود آناگرام نیست.',
            'پیچیدگی زمان O(n + m) و حافظهٔ ثابت O(1) است.'
        ],
        code: {
            caption: 'بررسی آناگرام بودن دو رشته',
            lang: 'c',
            source: `#include <stdio.h>
#include <ctype.h>
#include <stdbool.h>

bool isAnagram(const char *a, const char *b) {
    if (a == NULL || b == NULL) {
        return false;
    }

    int counts[256] = {0};

    for (int i = 0; a[i] != '\\0'; i++) {
        unsigned char ch = (unsigned char) a[i];
        if (isalnum(ch)) {
            counts[tolower(ch)]++;
        }
    }
    for (int i = 0; b[i] != '\\0'; i++) {
        unsigned char ch = (unsigned char) b[i];
        if (isalnum(ch)) {
            counts[tolower(ch)]--;
        }
    }

    for (int i = 0; i < 256; i++) {
        if (counts[i] != 0) {
            return false;
        }
    }
    return true;
}

int main(void) {
    printf("listen/silent: %s\\n", isAnagram("listen", "silent") ? "yes" : "no");
    printf("Dormitory/Dirty room: %s\\n",
           isAnagram("Dormitory", "Dirty room") ? "yes" : "no");
    printf("hello/world: %s\\n", isAnagram("hello", "world") ? "yes" : "no");
    return 0;
}`
        },
        extra: {
            caption: 'خروجی مورد انتظار',
            lang: 'text',
            source: `listen/silent: yes
Dormitory/Dirty room: yes
hello/world: no`
        },
        tip: 'برای ایندکس آرایهٔ شمارش همیشه کاراکتر را به unsigned char تبدیل کنید؛ اگر char علامت‌دار باشد و مقدار منفی بگیرد، دسترسی به اندیس منفی رفتار تعریف‌نشده دارد.'
    },
    {
        id: 'c-howto-split-a-string',
        num: '103',
        title: 'Split a String',
        group: 'C How To',
        summary: 'برای تقسیم رشته به قطعه‌ها می‌توان از strtok در string.h استفاده کرد که رشته را در محل جداکننده‌ها با \\0 قطع می‌کند. فراخوانی اول با رشته و فراخوانی‌های بعدی با NULL انجام می‌شود تا قطعه‌های بعدی برگردند.',
        points: [
            'strtok(text, delimiters) رشته را تغییر می‌دهد، پس باید روی آرایهٔ قابل تغییر char کار کنید نه رشتهٔ لفظی.',
            'فراخوانی اول strtok(text, ",") و فراخوانی‌های بعدی strtok(NULL, ",") است.',
            'strtok از جداکننده‌های پشت‌سرهم صرف‌نظر می‌کند و قطعهٔ خالی برنمی‌گرداند؛ برای حفظ قطعه‌های خالی باید دستی پارس کنید.',
            'strtok برای برنامه‌های چندنخی امن نیست؛ در POSIX از strtok_r استفاده می‌شود.',
            'برای پارس دستی و بدون تغییر رشته، با حلقه روی کاراکترها بازهٔ هر قطعه را پیدا و با printf("%.*s", len, start) چاپ کنید.'
        ],
        code: {
            caption: 'تقسیم رشته با strtok',
            lang: 'c',
            source: `#include <stdio.h>
#include <string.h>

int main(void) {
    char text[] = "red,green,blue,yellow";
    const char *delimiter = ",";
    int index = 0;

    char *token = strtok(text, delimiter);
    while (token != NULL) {
        printf("%d: %s\\n", index++, token);
        token = strtok(NULL, delimiter);
    }
    return 0;
}`
        },
        extra: {
            caption: 'خروجی مورد انتظار',
            lang: 'text',
            source: `0: red
1: green
2: blue
3: yellow`
        },
        tip: 'strtok رشته را ویرایش می‌کند؛ اگر به متن اصلی نیاز دارید ابتدا آن را در یک بافر دیگر با strcpy کپی کنید و هرگز رشتهٔ لفظی const را مستقیم به strtok ندهید.'
    },
    {
        id: 'c-howto-remove-whitespace',
        num: '104',
        title: 'Remove Whitespace',
        group: 'C How To',
        summary: 'برای حذف همهٔ فاصله‌ها، تب‌ها و خطوط جدید از یک رشته، آن را درجا با دو اندیس پیمایش می‌کنیم: هر کاراکتر غیرفاصله به جای اندیس نوشتن کپی می‌شود و در پایان \\0 قرار می‌گیرد.',
        points: [
            'isspace((unsigned char) ch) همهٔ کاراکترهای فضای خالی شامل فاصله، \\t، \\n، \\r و ... را تشخیص می‌دهد.',
            'اندیس read همهٔ کاراکترها را می‌بیند و write فقط کاراکترهای نگه‌داشته‌شده را می‌نویسد؛ write هرگز از read جلو نمی‌زند.',
            'رشته باید قابل تغییر باشد؛ در تابع پارامتر char *text بگیرید و در main آرایهٔ char تعریف کنید.',
            'در پایان text[write] = \\0 نوشته می‌شود تا رشتهٔ جدید پایان یابد.',
            'اگر فقط می‌خواهید فاصله‌های اضافی را به یک فاصله تبدیل کنید (Trim/فشرده‌سازی)، منطق متفاوت است و باید بین کلمات یک فاصله نگه دارید.'
        ],
        code: {
            caption: 'حذف فاصله‌ها و کاراکترهای فضای خالی',
            lang: 'c',
            source: `#include <stdio.h>
#include <ctype.h>

void removeWhitespace(char *text) {
    int write = 0;
    for (int read = 0; text[read] != '\\0'; read++) {
        unsigned char ch = (unsigned char) text[read];
        if (!isspace(ch)) {
            text[write++] = text[read];
        }
    }
    text[write] = '\\0';
}

int main(void) {
    char text[] = "  Hello \\t C \\n World  ";
    printf("before: [%s]\\n", text);
    removeWhitespace(text);
    printf("after:  [%s]\\n", text);
    return 0;
}`
        },
        extra: {
            caption: 'خروجی مورد انتظار',
            lang: 'text',
            source: `before: [  Hello 	 C 
 World  ]
after:  [HelloCWorld]`
        },
        tip: 'حذف فاصله‌ها کلمات را به هم می‌چسباند ("HelloCWorld")؛ اگر هدف جدا نگه‌داشتن کلمات است به‌جای حذف کامل، فاصله‌های پشت‌سرهم را به یک فاصله تبدیل کنید.'
    },
    {
        id: 'c-howto-count-character-frequency',
        num: '105',
        title: 'Count Character Frequency',
        group: 'C How To',
        summary: 'برای شمردن بسامد هر کاراکتر در یک رشته، آرایه‌ای با اندیس کاراکترها (۲۵۶ خانه) می‌سازیم و برای هر کاراکتر شمارندهٔ آن را افزایش می‌دهیم. سپس خانه‌های ناصفر را چاپ می‌کنیم.',
        points: [
            'index کاراکتر را به unsigned char تبدیل کنید تا مقدار آن بین 0 و 255 باشد.',
            'حروف بزرگ و کوچک در ASCII متفاوت‌اند؛ برای شمارش بدون حساسیت به بزرگی، با tolower یکی‌شان کنید یا هر دو را در یک خانهٔ جداگانه یا مشترک بشمارید.',
            'freq[c]++ در واقع شمارش تکرار کاراکتر c است؛ نیازی به مقایسه‌های تودرتو نیست.',
            'برای چاپ کاراکتر فضای خالی، آن را با نام یا کد عددی نشان دهید تا خروجی به هم نریزد.',
            'این روش O(n + 256) است و برای هر نوع کاراکتر (حتی بایت‌های غیر ASCII) کار می‌کند.'
        ],
        code: {
            caption: 'شمارش بسامد کاراکترهای یک رشته',
            lang: 'c',
            source: `#include <stdio.h>
#include <ctype.h>

int main(void) {
    const char *text = "hello world";
    int freq[256] = {0};

    for (int i = 0; text[i] != '\\0'; i++) {
        freq[(unsigned char) text[i]]++;
    }

    for (int ch = 0; ch < 256; ch++) {
        if (freq[ch] == 0) {
            continue;
        }
        if (isspace(ch)) {
            printf("space: %d\\n", freq[ch]);
        } else {
            printf("'%c': %d\\n", ch, freq[ch]);
        }
    }
    return 0;
}`
        },
        extra: {
            caption: 'خروجی مورد انتظار',
            lang: 'text',
            source: `space: 1
'd': 1
'e': 1
'h': 1
'l': 3
'o': 2
'r': 1
'w': 1`
        },
        tip: 'اندیس آرایه را همیشه از نوع unsigned char بگیرید؛ کاراکترهای UTF-8 چند بایتی هستند و این روش برای متن فارسی باید روی بایت‌ها یا کدپوینت‌های یونیکد جداگانه پیاده شود.'
    },
    {
        id: 'c-howto-sum-of-array-elements',
        num: '106',
        title: 'Sum of Array Elements',
        group: 'C How To',
        summary: 'جمع عناصر آرایه با یک حلقه از 0 تا count - 1 و انباشتن مقادیر در متغیری مثل sum انجام می‌شود. برای جلوگیری از سرریز، مجموع را از نوع long long بگیرید.',
        points: [
            'حلقه باید تا i < count باشد نه i <= count؛ شرط دوم یک عنصر بیرون آرایه می‌خواند.',
            'مقدار اولیهٔ sum باید صفر باشد: long long sum = 0;',
            'تابع را با const int arr[] و count بنویسید تا اندازه را فراموش نکنید و آرایه تغییر نکند.',
            'برای آرایهٔ خالی (count = 0) حلقه اجرا نمی‌شود و sum صفر می‌ماند.',
            'اگر عناصر اعشاری‌اند، sum را double بگیرید و در printf از %.2f استفاده کنید.'
        ],
        code: {
            caption: 'جمع عناصر آرایه با تابع',
            lang: 'c',
            source: `#include <stdio.h>

long long sumArray(const int arr[], int count) {
    long long sum = 0;
    for (int i = 0; i < count; i++) {
        sum += arr[i];
    }
    return sum;
}

int main(void) {
    int numbers[] = {4, 8, 15, 16, 23, 42};
    int count = (int) (sizeof(numbers) / sizeof(numbers[0]));

    printf("sum = %lld\\n", sumArray(numbers, count));
    printf("empty sum = %lld\\n", sumArray(numbers, 0));
    return 0;
}`
        },
        extra: {
            caption: 'خروجی مورد انتظار',
            lang: 'text',
            source: `sum = 108
empty sum = 0`
        },
        tip: 'اندازهٔ آرایه را در تابع نمی‌توان با sizeof پارامتر گرفت چون پارامتر به اشاره‌گر تبدیل می‌شود؛ count را همیشه همراه آرایه بفرستید.'
    },
    {
        id: 'c-howto-find-array-average',
        num: '107',
        title: 'Find Array Average',
        group: 'C How To',
        summary: 'میانگین آرایه برابر مجموع عناصر تقسیم بر تعداد آن‌هاست. برای اینکه تقسیم صحیح نشود، باید یکی از دو طرف را به double تبدیل کنید و پیش از تقسیم حالت آرایهٔ خالی (count = 0) را بررسی کنید.',
        points: [
            'مجموع را در long long یا double جمع کنید و سپس (double) sum / count را حساب کنید.',
            'تقسیم sum / count وقتی هر دو int باشند بخش اعشار را حذف می‌کند؛ حداقل یکی را double کنید.',
            'اگر count صفر باشد تقسیم بر صفر رخ می‌دهد؛ با شرط یا خروجی bool آن را مدیریت کنید.',
            'میانگین لزوماً یکی از عناصر آرایه نیست؛ نوع خروجی باید double باشد.',
            'برای آرایهٔ اعشاری مستقیم double sum = 0.0 استفاده کنید.'
        ],
        code: {
            caption: 'میانگین عناصر آرایه',
            lang: 'c',
            source: `#include <stdio.h>
#include <stdbool.h>

bool averageArray(const int arr[], int count, double *result) {
    if (arr == NULL || result == NULL || count <= 0) {
        return false;
    }

    long long sum = 0;
    for (int i = 0; i < count; i++) {
        sum += arr[i];
    }
    *result = (double) sum / count;
    return true;
}

int main(void) {
    int numbers[] = {10, 20, 30, 40};
    int count = (int) (sizeof(numbers) / sizeof(numbers[0]));
    double avg = 0.0;

    if (averageArray(numbers, count, &avg)) {
        printf("average = %.2f\\n", avg);
    }

    if (!averageArray(numbers, 0, &avg)) {
        printf("cannot average an empty array\\n");
    }
    return 0;
}`
        },
        extra: {
            caption: 'خروجی مورد انتظار',
            lang: 'text',
            source: `average = 25.00
cannot average an empty array`
        },
        tip: 'برای توابع محاسباتی که ممکن است ورودی نامعتبر بگیرند، الگوی «خروجی با اشاره‌گر + مقدار bool برگشتی» را به کار ببرید تا خطا و نتیجهٔ واقعی صفر با هم اشتباه نشوند.'
    },
    {
        id: 'c-howto-sort-an-array',
        num: '108',
        title: 'Sort an Array',
        group: 'C How To',
        summary: 'مرتب‌سازی آرایه را می‌توان با qsort استاندارد یا الگوریتم‌های دستی مثل حبابی، انتخابی و درجی انجام داد. qsort آرایه، تعداد، اندازهٔ هر عنصر و تابع مقایسه را می‌گیرد و برای انواع داده کار می‌کند.',
        points: [
            'qsort در stdlib.h اعلان شده است: qsort(base, count, elementSize, compare).',
            'تابع مقایسه دو const void * می‌گیرد و باید منفی، صفر یا مثبت برگرداند.',
            'برای اعداد صحیح از if (x < y) return -1; ... استفاده کنید تا از سرریز x - y جلوگیری شود.',
            'برای مرتب‌سازی نزولی کافی است جهت مقایسه را برعکس کنید.',
            'qsort پایدار نیست؛ اگر ترتیب عناصر مساوی مهم است از merge sort یا مرتب‌سازی با معیار دوم استفاده کنید.'
        ],
        code: {
            caption: 'مرتب‌سازی صعودی آرایه با qsort',
            lang: 'c',
            source: `#include <stdio.h>
#include <stdlib.h>

int compareInts(const void *a, const void *b) {
    int x = *(const int *) a;
    int y = *(const int *) b;
    if (x < y) return -1;
    if (x > y) return 1;
    return 0;
}

int main(void) {
    int values[] = {42, 7, 19, 3, 25, 12};
    int count = (int) (sizeof(values) / sizeof(values[0]));

    qsort(values, (size_t) count, sizeof(values[0]), compareInts);

    for (int i = 0; i < count; i++) {
        printf("%d ", values[i]);
    }
    printf("\\n");
    return 0;
}`
        },
        extra: {
            caption: 'خروجی مورد انتظار',
            lang: 'text',
            source: `3 7 12 19 25 42`
        },
        tip: 'در تابع مقایسه به نوع عنصر دقت کنید و برای intها به‌جای return x - y از مقایسهٔ شرطی استفاده کنید تا با اعداد بزرگ سرریز رخ ندهد.'
    },
    {
        id: 'c-howto-find-smallest-element',
        num: '109',
        title: 'Find Smallest Element',
        group: 'C How To',
        summary: 'کوچک‌ترین عنصر آرایه را با فرض اینکه اولین عنصر کوچک‌ترین است پیدا می‌کنیم و سپس بقیهٔ عناصر را با آن مقایسه می‌کنیم. مقدار اولیه باید arr[0] باشد نه صفر یا عدد بزرگ تا با اعداد منفی هم درست کار کند.',
        points: [
            'مقدار اولیهٔ min را arr[0] بگذارید و حلقه را از i = 1 شروع کنید.',
            'شرط به‌روزرسانی: if (arr[i] < min) min = arr[i];',
            'آرایهٔ خالی کوچک‌ترین عنصر ندارد؛ پیش از فراخوانی count > 0 را بررسی کنید یا تابع bool برگرداند.',
            'برای آرایهٔ اعداد اعشاری از double و مقایسهٔ مستقیم استفاده کنید.',
            'اگر اندیس کوچک‌ترین عنصر هم لازم است، متغیر minIndex را هم نگه دارید.'
        ],
        code: {
            caption: 'پیدا کردن کوچک‌ترین عنصر آرایه',
            lang: 'c',
            source: `#include <stdio.h>

int findMin(const int arr[], int count) {
    int min = arr[0];
    for (int i = 1; i < count; i++) {
        if (arr[i] < min) {
            min = arr[i];
        }
    }
    return min;
}

int main(void) {
    int numbers[] = {12, -5, 30, 8, -20, 14};
    int count = (int) (sizeof(numbers) / sizeof(numbers[0]));

    printf("min = %d\\n", findMin(numbers, count));
    return 0;
}`
        },
        extra: {
            caption: 'خروجی مورد انتظار',
            lang: 'text',
            source: `min = -20`
        },
        tip: 'هرگز min را با 0 یا INT_MAX مقداردهی اولیه نکنید مگر منطق خاصی داشته باشید؛ arr[0] همیشه یک عنصر معتبر از آرایه است و با هر محدوده‌ای کار می‌کند.'
    },
    {
        id: 'c-howto-find-largest-element',
        num: '110',
        title: 'Find Largest Element',
        group: 'C How To',
        summary: 'بزرگ‌ترین عنصر آرایه را مانند کوچک‌ترین عنصر با مقدار اولیهٔ arr[0] و پیمایش بقیهٔ عناصر پیدا می‌کنیم. اگر آرایه فقط اعداد منفی داشته باشد، مقداردهی اولیه با صفر نتیجهٔ غلط می‌دهد.',
        points: [
            'max = arr[0] و حلقه از i = 1 تا count - 1.',
            'به‌روزرسانی: if (arr[i] > max) max = arr[i];',
            'برای آرایهٔ خالی تابع را فقط با count > 0 صدا بزنید.',
            'اگر تعداد تکرار بزرگ‌ترین مقدار مهم است، در همان حلقه countMax را هم بشمارید.',
            'C تابع استاندارد max برای int ندارد؛ برای وضوح همان شرط ساده کافی است یا تابع/ماکرو خودتان را تعریف کنید.'
        ],
        code: {
            caption: 'پیدا کردن بزرگ‌ترین عنصر آرایه',
            lang: 'c',
            source: `#include <stdio.h>

int findMax(const int arr[], int count) {
    int max = arr[0];
    for (int i = 1; i < count; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}

int main(void) {
    int numbers[] = {-8, -3, -15, -1, -9};
    int count = (int) (sizeof(numbers) / sizeof(numbers[0]));

    printf("max = %d\\n", findMax(numbers, count));
    return 0;
}`
        },
        extra: {
            caption: 'خروجی مورد انتظار',
            lang: 'text',
            source: `max = -1`
        },
        tip: 'مقدار اولیهٔ max را از خود آرایه بگیرید نه از صفر؛ با آرایه‌ای که همهٔ عناصرش منفی‌اند، مقداردهی با صفر نتیجهٔ غلط صفر می‌دهد.'
    },
    {
        id: 'c-howto-second-largest-element',
        num: '111',
        title: 'Second Largest Element',
        group: 'C How To',
        summary: 'برای پیدا کردن دومین بزرگ‌ترین عنصر در یک پیمایش، دو متغیر largest و second را نگه می‌داریم. مقادیر تکراری بزرگ‌ترین نباید به‌عنوان دومین بزرگ‌ترین انتخاب شوند، پس باید عناصر مساوی با largest را نادیده گرفت.',
        points: [
            'اگر آرایه کمتر از دو عنصر داشته باشد یا دومین مقدار یکتا وجود نداشته باشد، تابع باید false برگرداند.',
            'در هر عنصر: اگر بزرگ‌تر از largest بود، largest قبلی به second منتقل می‌شود؛ اگر کوچک‌تر از largest و بزرگ‌تر از second بود، second به‌روز می‌شود.',
            'پرچم hasSecond وجود دومین مقدار را مشخص می‌کند تا با مقدار ثابت INT_MIN اشتباه نشود.',
            'الگوریتم یک‌گذر O(n) است و نیازی به مرتب‌سازی ندارد.',
            'برای «دومین بزرگ‌ترین با احتساب تکرار» کافی است شرط arr[i] != largest حذف شود.'
        ],
        code: {
            caption: 'پیدا کردن دومین بزرگ‌ترین عنصر یکتا',
            lang: 'c',
            source: `#include <stdio.h>
#include <stdbool.h>

bool findSecondLargest(const int arr[], int count, int *result) {
    if (arr == NULL || result == NULL || count < 2) {
        return false;
    }

    int largest = arr[0];
    int second = 0;
    bool hasSecond = false;

    for (int i = 1; i < count; i++) {
        if (arr[i] > largest) {
            second = largest;
            largest = arr[i];
            hasSecond = true;
        } else if (arr[i] != largest &&
                   (!hasSecond || arr[i] > second)) {
            second = arr[i];
            hasSecond = true;
        }
    }

    if (!hasSecond) {
        return false;
    }
    *result = second;
    return true;
}

int main(void) {
    int values[] = {12, 35, 1, 10, 34, 1};
    int duplicates[] = {5, 5, 5};
    int result;

    if (findSecondLargest(values, 6, &result)) {
        printf("second largest = %d\\n", result);
    }
    if (!findSecondLargest(duplicates, 3, &result)) {
        printf("no second largest value\\n");
    }
    return 0;
}`
        },
        extra: {
            caption: 'خروجی مورد انتظار',
            lang: 'text',
            source: `second largest = 34
no second largest value`
        },
        tip: 'برای «دومین بزرگ‌ترین» همیشه مشخص کنید که مقادیر تکراری چه رفتاری باید داشته باشند؛ در مصاحبه‌ها و آزمون‌ها این ابهام رایج است و باید در صورت مسئله شفاف شود.'
    },
    {
        id: 'c-howto-min-and-max-in-array',
        num: '112',
        title: 'Min and Max in Array',
        group: 'C How To',
        summary: 'می‌توان کوچک‌ترین و بزرگ‌ترین عنصر آرایه را در یک پیمایش پیدا کرد و هر دو را با هم برگرداند. چون تابع C فقط یک مقدار برمی‌گرداند، یا از struct استفاده می‌کنیم یا هر دو را با اشاره‌گر خروجی می‌دهیم.',
        points: [
            'مقدار اولیهٔ min و max را از arr[0] بگیرید و از i = 1 شروع کنید.',
            'در هر عنصر دو شرط arr[i] < min و arr[i] > max را بررسی کنید.',
            'برای برگرداندن دو مقدار، struct MinMax تعریف کنید یا دو اشاره‌گر int *min و int *max بگیرید.',
            'پیش از محاسبه arr != NULL و count > 0 را بررسی کنید.',
            'این الگو در آمار، نرمال‌سازی داده و بررسی محدودهٔ ورودی کاربرد زیادی دارد.'
        ],
        code: {
            caption: 'پیدا کردن هم‌زمان کمینه و بیشینه با struct',
            lang: 'c',
            source: `#include <stdio.h>

typedef struct {
    int min;
    int max;
} MinMax;

MinMax findMinMax(const int arr[], int count) {
    MinMax result = {arr[0], arr[0]};

    for (int i = 1; i < count; i++) {
        if (arr[i] < result.min) {
            result.min = arr[i];
        }
        if (arr[i] > result.max) {
            result.max = arr[i];
        }
    }
    return result;
}

int main(void) {
    int numbers[] = {7, -2, 15, 0, 3, -10, 8};
    int count = (int) (sizeof(numbers) / sizeof(numbers[0]));

    MinMax mm = findMinMax(numbers, count);
    printf("min=%d max=%d\\n", mm.min, mm.max);
    return 0;
}`
        },
        extra: {
            caption: 'خروجی مورد انتظار',
            lang: 'text',
            source: `min=-10 max=15`
        },
        tip: 'وقتی تابع باید چند مقدار را برگرداند، struct خروجی خواناتر از اشاره‌گرهای متعدد است؛ مقدار اولیه را همیشه از اولین عنصر معتبر آرایه بگیرید تا با اعداد منفی درست کار کند.'
    },
    {
        id: 'c-howto-merge-two-arrays',
        num: '113',
        title: 'Merge Two Arrays',
        group: 'C How To',
        summary: 'ادغام دو آرایهٔ مرتب در یک آرایهٔ مرتب عمل merge است: دو اشاره‌گر به ابتدای هر آرایه داریم، عنصر کوچک‌تر را در خروجی می‌نویسیم و جلو می‌رویم. در پایان باقیماندهٔ یکی از آرایه‌ها کپی می‌شود.',
        points: [
            'آرایهٔ خروجی باید حداقل countA + countB عنصر جا داشته باشد.',
            'حلقهٔ اصلی تا وقتی i < countA && j < countB ادامه دارد و عنصر کوچک‌تر انتخاب می‌شود.',
            'بعد از پایان یکی از آرایه‌ها، عناصر باقی‌ماندهٔ آرایهٔ دیگر با دو حلقهٔ while کپی می‌شوند.',
            'این ادغام پایدار است اگر در تساوی عنصر آرایهٔ اول انتخاب شود.',
            'اگر فقط الحاق بدون ترتیب می‌خواهید، کافی است هر دو آرایه را پشت سر هم کپی کنید.'
        ],
        code: {
            caption: 'ادغام دو آرایهٔ مرتب در آرایهٔ سوم',
            lang: 'c',
            source: `#include <stdio.h>

int mergeSorted(const int a[], int n, const int b[], int m, int out[]) {
    int i = 0, j = 0, k = 0;

    while (i < n && j < m) {
        if (a[i] <= b[j]) {
            out[k++] = a[i++];
        } else {
            out[k++] = b[j++];
        }
    }
    while (i < n) {
        out[k++] = a[i++];
    }
    while (j < m) {
        out[k++] = b[j++];
    }
    return k;
}

int main(void) {
    int a[] = {1, 3, 5, 7};
    int b[] = {2, 4, 6, 8, 9};
    int out[9];
    int total = mergeSorted(a, 4, b, 5, out);

    for (int i = 0; i < total; i++) {
        printf("%d ", out[i]);
    }
    printf("\\n");
    return 0;
}`
        },
        extra: {
            caption: 'خروجی مورد انتظار',
            lang: 'text',
            source: `1 2 3 4 5 6 7 8 9`
        },
        tip: 'ظرفیت آرایهٔ خروجی را دست‌کم برابر مجموع طول دو آرایه بگیرید و در صورت ورودی‌های پویا اندازه را قبل از نوشتن بررسی کنید تا سرریز بافر رخ ندهد.'
    },
    {
        id: 'c-howto-remove-duplicates',
        num: '114',
        title: 'Remove Duplicates',
        group: 'C How To',
        summary: 'برای حذف مقادیر تکراری از آرایه بدون تغییر ترتیب، آرایه را درجا فشرده می‌کنیم: برای هر عنصر بررسی می‌کنیم آیا قبلاً در بخش نگه‌داشته‌شده وجود دارد؛ اگر نه، آن را به انتهای بخش یکتا اضافه می‌کنیم.',
        points: [
            'اندیس write تعداد عناصر یکتای ثبت‌شده را نگه می‌دارد و آرایهٔ خروجی در همان آرایهٔ ورودی ساخته می‌شود.',
            'برای هر arr[i] با حلقهٔ j از 0 تا write - 1 بررسی کنید که تکراری نباشد.',
            'اگر تکراری نبود: arr[write++] = arr[i].',
            'تابع اندازهٔ جدید آرایه را برمی‌گرداند و عناصر بعد از آن دیگر بخشی از نتیجه نیستند.',
            'پیچیدگی این روش O(n^2) است؛ برای داده‌های بزرگ‌تر از مرتب‌سازی یا جدول هش استفاده کنید.'
        ],
        code: {
            caption: 'حذف تکراری‌ها از آرایه به‌صورت درجا',
            lang: 'c',
            source: `#include <stdio.h>
#include <stdbool.h>

int removeDuplicates(int arr[], int count) {
    int write = 0;

    for (int i = 0; i < count; i++) {
        bool seen = false;
        for (int j = 0; j < write; j++) {
            if (arr[j] == arr[i]) {
                seen = true;
                break;
            }
        }
        if (!seen) {
            arr[write++] = arr[i];
        }
    }
    return write;
}

int main(void) {
    int values[] = {1, 2, 2, 3, 1, 4, 3, 5};
    int count = (int) (sizeof(values) / sizeof(values[0]));

    int newCount = removeDuplicates(values, count);
    for (int i = 0; i < newCount; i++) {
        printf("%d ", values[i]);
    }
    printf("\\n");
    return 0;
}`
        },
        extra: {
            caption: 'خروجی مورد انتظار',
            lang: 'text',
            source: `1 2 3 4 5`
        },
        tip: 'حذف درجا ترتیب اولیه را حفظ می‌کند اما برای آرایه‌های بزرگ O(n^2) کند است؛ اگر ترتیب مهم نیست مرتب‌سازی سپس حذف مجاورها O(n log n) سریع‌تر است.'
    },
    {
        id: 'c-howto-find-duplicates',
        num: '115',
        title: 'Find Duplicates',
        group: 'C How To',
        summary: 'برای یافتن مقادیر تکراری در آرایه، هر عنصر را فقط وقتی بررسی می‌کنیم که قبلاً ظاهر نشده باشد؛ سپس می‌بینیم آیا در ادامه عنصر دیگری برابر آن وجود دارد یا نه. هر مقدار تکراری فقط یک بار چاپ می‌شود.',
        points: [
            'حلقهٔ بیرونی روی هر اندیس i و حلقهٔ بررسی تکراری بودن قبلی برای جلوگیری از چاپ چندباره است.',
            'حلقهٔ جستجوی جفت از i + 1 تا count - 1 دنبال عنصر برابر می‌گردد.',
            'پیچیدگی O(n^2) دارد و برای آرایه‌های کوچک مناسب است؛ با جدول هش یا مرتب‌سازی می‌توان O(n) یا O(n log n) کرد.',
            'اگر تعداد تکرار هر مقدار لازم است، تعداد جفت‌ها را بشمارید یا از جدول بسامد استفاده کنید.',
            'ورودی خالی یا یک‌عضوی تکراری ندارد.'
        ],
        code: {
            caption: 'یافتن و چاپ مقادیر تکراری آرایه',
            lang: 'c',
            source: `#include <stdio.h>

void printDuplicates(const int arr[], int count) {
    for (int i = 0; i < count; i++) {
        int appearedBefore = 0;
        for (int k = 0; k < i; k++) {
            if (arr[k] == arr[i]) {
                appearedBefore = 1;
                break;
            }
        }
        if (appearedBefore) {
            continue;
        }

        for (int j = i + 1; j < count; j++) {
            if (arr[j] == arr[i]) {
                printf("%d ", arr[i]);
                break;
            }
        }
    }
    printf("\\n");
}

int main(void) {
    int values[] = {1, 2, 3, 2, 4, 5, 1, 2, 6, 3};
    int count = (int) (sizeof(values) / sizeof(values[0]));

    printf("duplicates: ");
    printDuplicates(values, count);
    return 0;
}`
        },
        extra: {
            caption: 'خروجی مورد انتظار',
            lang: 'text',
            source: `duplicates: 1 2 3`
        },
        tip: 'بدون بررسی appearedBefore هر مقدار تکراری به تعداد تکرارهایش چاپ می‌شود؛ اگر خروجی یکتا می‌خواهید این بررسی را نگه دارید.'
    },
    {
        id: 'c-howto-shuffle-an-array',
        num: '116',
        title: 'Shuffle an Array',
        group: 'C How To',
        summary: 'الگوریتم فیشر-ییتس بهترین روش درهم‌ریختن آرایه است: از انتهای آرایه به ابتدا حرکت می‌کنیم و هر عنصر را با یک عنصر تصادفی از بازهٔ 0 تا i جابه‌جا می‌کنیم. هر جایگشت با احتمال یکسان تولید می‌شود.',
        points: [
            'srand((unsigned) time(NULL)) را یک بار قبل از shuffle صدا بزنید؛ برای تست از بذر ثابت استفاده کنید.',
            'حلقه: for (int i = n - 1; i > 0; i--) و انتخاب j = rand() % (i + 1).',
            'جابه‌جایی arr[i] و arr[j] با متغیر موقت انجام می‌شود.',
            'در روش نادرست انتخاب j از کل آرایه و جابه‌جایی برای هر i، توزیع یکنواخت نیست و بعضی جایگشت‌ها بیشتر تولید می‌شوند.',
            'این الگوریتم O(n) است و به حافظهٔ اضافه نیازی ندارد.'
        ],
        code: {
            caption: 'درهم‌ریختن آرایه با الگوریتم فیشر-ییتس',
            lang: 'c',
            source: `#include <stdio.h>
#include <stdlib.h>
#include <time.h>

void shuffle(int arr[], int count) {
    for (int i = count - 1; i > 0; i--) {
        int j = rand() % (i + 1);
        int temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
    }
}

int main(void) {
    int deck[] = {1, 2, 3, 4, 5, 6, 7, 8};
    int count = (int) (sizeof(deck) / sizeof(deck[0]));

    srand((unsigned int) time(NULL));
    shuffle(deck, count);

    for (int i = 0; i < count; i++) {
        printf("%d ", deck[i]);
    }
    printf("\\n");
    return 0;
}`
        },
        extra: {
            caption: 'خروجی نمونه (هر اجرا متفاوت است)',
            lang: 'text',
            source: `5 2 8 1 7 4 6 3`
        },
        tip: 'برای درهم‌ریختن کارت یا سؤال، این الگوریتم را به کار ببرید نه روش «جابه‌جایی تصادفی چند بار»؛ فیشر-ییتس تضمین می‌کند همهٔ جایگشت‌ها شانس برابر دارند.'
    },
    {
        id: 'c-howto-factorial-of-a-number',
        num: '117',
        title: 'Factorial of a Number',
        group: 'C How To',
        summary: 'فاکتوریل عدد غیرمنفی n حاصل‌ضرب اعداد ۱ تا n است و 0! = 1. آن را می‌توان با حلقه یا بازگشت محاسبه کرد، اما نتیجه به‌سرعت بزرگ می‌شود و باید از سرریز نوع داده جلوگیری کرد.',
        points: [
            'نسخهٔ حلقه‌ای: result = 1; for (int i = 2; i <= n; i++) result *= i;',
            'ورودی منفی فاکتوریل ندارد و باید خطا برگرداند.',
            '20! بزرگ‌ترین فاکتوریلی است که در unsigned long long (۶۴ بیتی) جا می‌شود؛ 21! سرریز می‌کند.',
            'از unsigned long long و قالب %llu برای چاپ استفاده کنید.',
            'نسخهٔ بازگشتی: factorial(n) = n * factorial(n - 1) با شرط پایه n <= 1 برابر 1.'
        ],
        code: {
            caption: 'محاسبهٔ فاکتوریل با بررسی سرریز',
            lang: 'c',
            source: `#include <stdio.h>
#include <stdbool.h>

bool factorial(int n, unsigned long long *result) {
    if (n < 0 || n > 20) {
        return false;
    }

    unsigned long long value = 1;
    for (int i = 2; i <= n; i++) {
        value *= (unsigned long long) i;
    }
    *result = value;
    return true;
}

int main(void) {
    unsigned long long result;

    if (factorial(5, &result)) {
        printf("5! = %llu\\n", result);
    }
    if (factorial(20, &result)) {
        printf("20! = %llu\\n", result);
    }
    if (!factorial(-1, &result)) {
        printf("factorial of a negative number is undefined\\n");
    }
    if (!factorial(21, &result)) {
        printf("21! is too large for 64 bits\\n");
    }
    return 0;
}`
        },
        extra: {
            caption: 'خروجی مورد انتظار',
            lang: 'text',
            source: `5! = 120
20! = 2432902008176640000
factorial of a negative number is undefined
21! is too large for 64 bits`
        },
        tip: 'برای ورودی‌های بزرگ‌تر از 20 باید از کتابخانهٔ اعداد بزرگ (Big Integer) استفاده کنید یا فقط تعداد رقم‌ها و بخشی از ارقام را بخواهید؛ unsigned long long هم محدود است.'
    },
    {
        id: 'c-howto-fibonacci-sequence',
        num: '118',
        title: 'Fibonacci Sequence',
        group: 'C How To',
        summary: 'دنبالهٔ فیبوناچی با دو جملهٔ اول 0 و 1 شروع می‌شود و هر جملهٔ بعدی مجموع دو جملهٔ قبلی است. نسخهٔ حلقه‌ای با دو متغیر O(n) زمان و O(1) حافظه دارد و برای nهای بزرگ بسیار سریع‌تر از نسخهٔ بازگشتی است.',
        points: [
            'جمله‌ها: F(0) = 0، F(1) = 1 و F(n) = F(n-1) + F(n-2).',
            'نسخهٔ حلقه‌ای: a = 0, b = 1؛ در هر تکرار next = a + b; a = b; b = next;',
            'برای چاپ n جملهٔ اول، n بار مقدار a را چاپ و به‌روزرسانی کنید.',
            'با long long یا unsigned long long محدودهٔ بزرگ‌تری دارید؛ F(93) در ۶۴ بیت بدون علامت جا می‌شود.',
            'نسخهٔ بازگشتی ساده O(2^n) است و بدون ذخیره‌سازی نتایج برای nهای بزرگ غیرعملی می‌شود.'
        ],
        code: {
            caption: 'چاپ جمله‌های فیبوناچی به‌صورت حلقه‌ای',
            lang: 'c',
            source: `#include <stdio.h>
#include <stdlib.h>

void printFibonacci(int n) {
    unsigned long long a = 0;
    unsigned long long b = 1;

    for (int i = 0; i < n; i++) {
        printf("%llu", a);
        if (i + 1 < n) {
            printf(" ");
        }
        unsigned long long next = a + b;
        a = b;
        b = next;
    }
    printf("\\n");
}

unsigned long long fibonacci(int n) {
    unsigned long long a = 0;
    unsigned long long b = 1;
    for (int i = 0; i < n; i++) {
        unsigned long long next = a + b;
        a = b;
        b = next;
    }
    return a;
}

int main(void) {
    printFibonacci(10);
    printf("F(20) = %llu\\n", fibonacci(20));
    return 0;
}`
        },
        extra: {
            caption: 'خروجی مورد انتظار',
            lang: 'text',
            source: `0 1 1 2 3 5 8 13 21 34
F(20) = 6765`
        },
        tip: 'برای تولید دنباله همیشه از نسخهٔ حلقه‌ای استفاده کنید؛ نسخهٔ بازگشتی برای n حدود 40 به بعد به‌شدت کند می‌شود چون زیرمسئله‌ها را بارها محاسبه می‌کند.'
    },
    {
        id: 'c-howto-find-gcd',
        num: '119',
        title: 'Find GCD',
        group: 'C How To',
        summary: 'بزرگ‌ترین مقسوم‌علیه مشترک (GCD) دو عدد با الگوریتم اقلیدس محاسبه می‌شود: تا وقتی عدد دوم صفر نشده، باقیماندهٔ تقسیم اول بر دوم را حساب و جای دو عدد را عوض می‌کنیم. وقتی دوم صفر شد، عدد اول همان GCD است.',
        points: [
            'مراحل اقلیدس: while (b != 0) { temp = a % b; a = b; b = temp; } و خروجی a است.',
            'اعداد منفی را ابتدا مثبت کنید؛ GCD معمولاً غیرمنفی تعریف می‌شود.',
            'GCD(a, 0) برابر a و GCD(0, 0) برابر 0 است؛ الگوریتم این حالت‌ها را درست مدیریت می‌کند.',
            'نسخهٔ بازگشتی: if (b == 0) return a; return gcd(b, a % b);',
            'برای LCM از رابطهٔ lcm = a / gcd(a, b) * b استفاده کنید تا سرریز دیرتر رخ دهد.'
        ],
        code: {
            caption: 'محاسبهٔ GCD با الگوریتم اقلیدس',
            lang: 'c',
            source: `#include <stdio.h>

int gcd(int a, int b) {
    if (a < 0) a = -a;
    if (b < 0) b = -b;

    while (b != 0) {
        int temp = a % b;
        a = b;
        b = temp;
    }
    return a;
}

int lcm(int a, int b) {
    if (a == 0 || b == 0) {
        return 0;
    }
    return a / gcd(a, b) * b;
}

int main(void) {
    printf("gcd(48, 18) = %d\\n", gcd(48, 18));
    printf("gcd(17, 13) = %d\\n", gcd(17, 13));
    printf("gcd(0, 5) = %d\\n", gcd(0, 5));
    printf("lcm(12, 18) = %d\\n", lcm(12, 18));
    return 0;
}`
        },
        extra: {
            caption: 'خروجی مورد انتظار',
            lang: 'text',
            source: `gcd(48, 18) = 6
gcd(17, 13) = 1
gcd(0, 5) = 5
lcm(12, 18) = 36`
        },
        tip: 'در محاسبهٔ LCM ابتدا تقسیم و سپس ضرب کنید (a / gcd * b) تا از سرریز احتمالی a * b جلوگیری شود؛ برای اعداد منفی نیز ابتدا قدر مطلق را بگیرید.'
    },
    {
        id: 'c-howto-check-prime-number',
        num: '120',
        title: 'Check Prime Number',
        group: 'C How To',
        summary: 'عدد اول فقط بر ۱ و خودش بخش‌پذیر است. برای بررسی اول بودن n، اگر n کمتر از ۲ باشد اول نیست؛ سپس بخش‌پذیری بر ۲ و اعداد فرد تا جذر n را بررسی می‌کنیم و به‌جای i * i < n از i <= n / i استفاده می‌کنیم تا سرریز پیش نیاید.',
        points: [
            'اعداد کمتر از ۲ (شامل ۰، ۱ و منفی‌ها) اول نیستند؛ ۲ تنها عدد اول زوج است.',
            'حلقه فقط تا n / i ادامه می‌یابد و گام ۲ دارد؛ پیچیدگی O(√n).',
            'شرط i <= n / i از i * i <= n امن‌تر است چون ضرب اعداد بزرگ می‌تواند سرریز کند.',
            'برای چاپ همهٔ اعداد اول تا N از غربال اراتوستن (Sieve) با پیچیدگی O(N log log N) استفاده می‌شود.',
            'برای اعداد بزرگ‌تر از محدودهٔ int از long long و الگوریتم‌های قطعی/احتمالی قوی‌تر (Miller-Rabin) استفاده کنید.'
        ],
        code: {
            caption: 'بررسی عدد اول بودن',
            lang: 'c',
            source: `#include <stdio.h>
#include <stdbool.h>

bool isPrime(int n) {
    if (n < 2) {
        return false;
    }
    if (n == 2) {
        return true;
    }
    if (n % 2 == 0) {
        return false;
    }

    for (int i = 3; i <= n / i; i += 2) {
        if (n % i == 0) {
            return false;
        }
    }
    return true;
}

int main(void) {
    int values[] = {2, 17, 18, 1, -7, 97, 100};
    for (int i = 0; i < 7; i++) {
        printf("%4d -> %s\\n", values[i],
               isPrime(values[i]) ? "prime" : "not prime");
    }
    return 0;
}`
        },
        extra: {
            caption: 'خروجی مورد انتظار',
            lang: 'text',
            source: `   2 -> prime
  17 -> prime
  18 -> not prime
   1 -> not prime
  -7 -> not prime
  97 -> prime
 100 -> not prime`
        },
        tip: 'حلقه را تا جذر عدد کافی است؛ اگر عددی مقسوم‌علیهی بزرگ‌تر از جذر داشته باشد، مقسوم‌علیه متناظر کوچک‌تر از جذر هم دارد که قبلاً بررسی شده است.'
    }
);
