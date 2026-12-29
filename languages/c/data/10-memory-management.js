COURSE_LESSONS.push(
    {
        id: 'c-memory-management',
        num: '44',
        title: 'C Memory Management',
        group: 'C Memory Management',
        summary: 'حافظهٔ یک برنامهٔ C به بخش‌های پشته (Stack)، کومه (Heap) و دادهٔ ایستا و سراسری تقسیم می‌شود. متغیرهای محلی روی پشته ساخته و خودکار آزاد می‌شوند، اما حافظهٔ heap را با malloc و calloc می‌گیریم و باید خودمان با free آزاد کنیم.',
        points: [
            'پشته (Stack): متغیرهای محلی و پارامترها؛ سریع و خودکار است اما حجم محدودی دارد و با پایان تابع آزاد می‌شود.',
            'کومه (Heap): حافظهٔ پویا با malloc، calloc و realloc؛ تا زمان free باقی می‌ماند و می‌توان اشاره‌گر آن را بین توابع منتقل کرد.',
            'دادهٔ ایستا و سراسری: متغیرهای static و سراسری در تمام عمر برنامه باقی می‌مانند.',
            'C زباله‌روب (Garbage Collector) ندارد؛ هر تخصیص باید آزادسازی متناظر داشته باشد وگرنه نشتی حافظه (Memory Leak) رخ می‌دهد.',
            'تخصیص پویا وقتی لازم است که اندازه در زمان کامپایل معلوم نیست، داده بزرگ‌تر از پشته است یا ساختار داده باید بعد از پایان تابع باقی بماند.',
            'آرایه‌های بزرگ را روی پشته نسازید؛ پشته محدود است و سرریز آن برنامه را کرش می‌کند.'
        ],
        table: {
            headers: ['ناحیه', 'ذخیره‌سازی', 'عمر', 'ویژگی'],
            rows: [
                ['پشته (Stack)', 'متغیرهای محلی و پارامترها', 'تا پایان بلوک یا تابع', 'سریع، محدود، خودکار'],
                ['کومه (Heap)', 'حافظهٔ malloc/calloc', 'تا زمان free', 'پویا، دستی، معمولاً کندتر از پشته'],
                ['ایستا و سراسری', 'متغیرهای static و سراسری', 'تا پایان برنامه', 'مقدار اولیه صفر، فضای ثابت']
            ]
        },
        code: {
            caption: 'آرایهٔ پویا روی heap',
            lang: 'c',
            source: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n = 5;
    int *values = malloc((size_t) n * sizeof *values);
    if (values == NULL) {
        fprintf(stderr, "Allocation failed\\n");
        return 1;
    }

    for (int i = 0; i < n; i++) {
        values[i] = (i + 1) * 10;
    }
    for (int i = 0; i < n; i++) {
        printf("%d ", values[i]);
    }
    printf("\\n");

    free(values);
    values = NULL;
    return 0;
}`
        },
        extra: {
            caption: 'خلاصهٔ قاعدهٔ انتخاب حافظه',
            lang: 'text',
            source: `اندازهٔ کوچک و مشخص در زمان کامپایل  -> پشته (int x; int a[10];)
اندازهٔ بزرگ یا پویا                   -> کومه (malloc/calloc/realloc)
دادهٔ ثابت در طول عمر برنامه           -> static یا سراسری
هر تخصیص روی کومه                     -> یک free متناظر`
        },
        tip: 'قاعدهٔ ساده: برای دادهٔ کوچک و با اندازهٔ مشخص از پشته و برای دادهٔ بزرگ یا پویا از heap استفاده کنید؛ هر تخصیص heap را با free متناظر همراه کنید.'
    },
    {
        id: 'c-allocate-memory',
        num: '45',
        title: 'C Allocate Memory',
        group: 'C Memory Management',
        summary: 'توابع تخصیص حافظهٔ پویا در stdlib.h قرار دارند: malloc یک بلوک خام و مقداردهی‌نشده می‌گیرد، calloc حافظه را صفر می‌کند و realloc اندازهٔ بلوک قبلی را تغییر می‌دهد. نتیجهٔ همهٔ آن‌ها باید از نظر NULL بررسی شود.',
        points: [
            'void *malloc(size_t size) حافظه را تخصیص می‌دهد، مقدار اولیه ندارد و در صورت خطا NULL برمی‌گرداند.',
            'void *calloc(size_t count, size_t size) حاصل‌ضرب را بررسی می‌کند، حافظه را صفر می‌کند و برای آرایه‌ها مناسب است.',
            'در C نیازی به cast خروجی malloc نیست چون void* به هر نوع اشاره‌گر تبدیل می‌شود؛ در C++ cast لازم است.',
            'قالب ptr = malloc(n * sizeof *ptr) رایج و امن است و به تغییر نوع اشاره‌گر مقاوم است.',
            'پیش از ضرب برای اندازهٔ حافظه از سرریز جلوگیری کنید: اگر n > SIZE_MAX / sizeof *ptr باشد تخصیص نامعتبر است.',
            'malloc(0) ممکن است NULL یا اشاره‌گر یکتا برگرداند و نباید به آن دسترسی داشت.',
            'هر تخصیص موفق باید در نهایت با free آزاد شود.'
        ],
        code: {
            caption: 'malloc و calloc با بررسی NULL',
            lang: 'c',
            source: `#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>

int main(void) {
    size_t n = 5;
    if (n > SIZE_MAX / sizeof(int)) {
        return 1;
    }

    int *a = malloc(n * sizeof *a);
    if (a == NULL) {
        fprintf(stderr, "malloc failed\\n");
        return 1;
    }
    for (size_t i = 0; i < n; i++) {
        a[i] = (int) i + 1;
    }
    printf("malloc: %d %d %d\\n", a[0], a[1], a[2]);
    free(a);

    int *b = calloc(n, sizeof *b);
    if (b == NULL) {
        fprintf(stderr, "calloc failed\\n");
        return 1;
    }
    printf("calloc zeros: %d %d\\n", b[0], b[4]);
    free(b);
    return 0;
}`
        },
        extra: {
            caption: 'تابع کمکی تخصیص امن با بررسی سرریز',
            lang: 'c',
            source: `#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>

void *allocateArray(size_t count, size_t elemSize) {
    if (elemSize != 0 && count > SIZE_MAX / elemSize) {
        return NULL;
    }
    return malloc(count * elemSize);
}

int main(void) {
    size_t n = 10;
    double *values = allocateArray(n, sizeof *values);
    if (values == NULL) {
        printf("Allocation failed\\n");
        return 1;
    }
    values[0] = 1.5;
    printf("%.1f\\n", values[0]);
    free(values);
    return 0;
}`
        },
        tip: 'همیشه نتیجهٔ malloc و calloc را بررسی کنید و پیش از ضرب اندازه از سرریز جلوگیری کنید؛ sizeof *ptr را به‌جای sizeof(type) در تخصیص به کار ببرید تا با تغییر نوع هم درست بماند.'
    },
    {
        id: 'c-access-memory',
        num: '46',
        title: 'C Access Memory',
        group: 'C Memory Management',
        summary: 'پس از تخصیص، اشاره‌گر به حافظهٔ heap مثل آرایه رفتار می‌کند: با [i] یا *(p + i) به عناصر دسترسی داریم. نوشتن و خواندن فقط در محدودهٔ درخواست‌شده مجاز است و حافظهٔ malloc تا مقداردهی، محتوای نامشخص دارد.',
        points: [
            'دسترسی با اندیس: p[i] معادل *(p + i) است و اندیس از 0 تا n-1 شماره‌گذاری می‌شود.',
            'مرزها در C بررسی نمی‌شوند؛ نوشتن بیرون محدوده، حافظهٔ مجاور را خراب می‌کند و رفتار تعریف‌نشده دارد.',
            'محتوای malloc مقداردهی‌نشده است؛ قبل از خواندن به آن مقدار بدهید یا از calloc استفاده کنید.',
            'sizeof روی اشاره‌گر اندازهٔ خود اشاره‌گر را می‌دهد نه اندازهٔ آرایهٔ تخصیص‌یافته.',
            'برای struct پویا: struct Point *p = malloc(sizeof *p); و دسترسی p->x = 1؛',
            'پس از free، اشاره‌گر dangling است و دسترسی به آن رفتار تعریف‌نشده دارد؛ آن را NULL کنید.'
        ],
        code: {
            caption: 'پر کردن و خواندن حافظهٔ پویا',
            lang: 'c',
            source: `#include <stdio.h>
#include <stdlib.h>

struct Point {
    int x;
    int y;
};

int main(void) {
    int n = 4;
    int *p = malloc((size_t) n * sizeof *p);
    if (p == NULL) return 1;

    for (int i = 0; i < n; i++) {
        p[i] = i * i;
    }
    for (int i = 0; i < n; i++) {
        printf("p[%d] = %d\\n", i, p[i]);
    }
    free(p);
    p = NULL;

    struct Point *pt = malloc(sizeof *pt);
    if (pt == NULL) return 1;
    pt->x = 3;
    pt->y = 7;
    printf("point: (%d, %d)\\n", pt->x, pt->y);
    free(pt);
    pt = NULL;
    return 0;
}`
        },
        extra: {
            caption: 'تفاوت حافظهٔ صفرشده و مقداردهی‌شده',
            lang: 'c',
            source: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *zeros = calloc(5, sizeof *zeros);
    if (zeros == NULL) return 1;

    int sum = 0;
    for (int i = 0; i < 5; i++) {
        sum += zeros[i];
    }
    printf("sum of zeros: %d\\n", sum);

    int *values = malloc(5 * sizeof *values);
    if (values == NULL) {
        free(zeros);
        return 1;
    }
    for (int i = 0; i < 5; i++) {
        values[i] = i + 1;
    }
    printf("last value: %d\\n", values[4]);

    free(values);
    free(zeros);
    return 0;
}`
        },
        tip: 'اندازهٔ درست عناصر را با sizeof *ptr بگیرید و هرگز بیرون محدودهٔ تخصیص دسترسی نداشته باشید؛ malloc حافظه را صفر نمی‌کند، پس قبل از خواندن مقداردهی کنید.'
    },
    {
        id: 'c-reallocate-memory',
        num: '47',
        title: 'C Reallocate Memory',
        group: 'C Memory Management',
        summary: 'تابع realloc اندازهٔ یک بلوک heap قبلی را بزرگ یا کوچک می‌کند. ممکن است بلوک را به آدرس جدید منتقل کند، پس نتیجه را در اشاره‌گر موقت بگیرید تا در صورت NULL شدن، اشاره‌گر قبلی از دست نرود.',
        points: [
            'void *realloc(void *ptr, size_t newSize) محتوای قبلی را تا کوچک‌ترین اندازهٔ قبلی و جدید حفظ می‌کند.',
            'اگر realloc مقدار NULL برگرداند، بلوک قبلی همچنان معتبر است؛ نوشتن مستقیم p = realloc(p, ...) می‌تواند نشتی حافظه ایجاد کند.',
            'بخش اضافه‌شدهٔ حافظه مقداردهی‌نشده است؛ اگر صفر می‌خواهید خودتان مقداردهی کنید.',
            'realloc(NULL, size) معادل malloc(size) است.',
            'با کوچک‌کردن بلوک ممکن است حافظه منتقل یا بخشی آزاد شود.',
            'برای رشد آرایهٔ پویا معمولاً ظرفیت را دو برابر می‌کنیم تا تعداد تخصیص‌ها کم شود.',
            'realloc(ptr, 0) در C23 رفتار تعریف‌نشده دارد و در استانداردهای قبلی پیاده‌سازی‌محور است؛ از آن استفاده نکنید.'
        ],
        code: {
            caption: 'رشد آرایهٔ پویا با دو برابر کردن ظرفیت',
            lang: 'c',
            source: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int capacity = 2;
    int size = 0;
    int *data = malloc((size_t) capacity * sizeof *data);
    if (data == NULL) return 1;

    for (int value = 1; value <= 10; value++) {
        if (size == capacity) {
            int newCapacity = capacity * 2;
            int *temp = realloc(data, (size_t) newCapacity * sizeof *data);
            if (temp == NULL) {
                fprintf(stderr, "realloc failed\\n");
                free(data);
                return 1;
            }
            data = temp;
            capacity = newCapacity;
        }
        data[size++] = value;
    }

    printf("size=%d capacity=%d\\n", size, capacity);
    for (int i = 0; i < size; i++) {
        printf("%d ", data[i]);
    }
    printf("\\n");

    free(data);
    return 0;
}`
        },
        extra: {
            caption: 'کوچک‌کردن بلوک با realloc',
            lang: 'c',
            source: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *a = malloc(10 * sizeof *a);
    if (a == NULL) return 1;
    for (int i = 0; i < 10; i++) {
        a[i] = i;
    }

    int *smaller = realloc(a, 3 * sizeof *a);
    if (smaller != NULL) {
        a = smaller;
        printf("after shrink: %d %d %d\\n", a[0], a[1], a[2]);
    }
    free(a);
    return 0;
}`
        },
        tip: 'همیشه نتیجهٔ realloc را در اشاره‌گر موقت نگه دارید و در صورت شکست، بلوک اصلی را free کنید؛ برای رشد آرایه ظرفیت را ضربی افزایش دهید تا کارایی بهتر باشد.'
    },
    {
        id: 'c-deallocate-memory',
        num: '48',
        title: 'C Deallocate Memory',
        group: 'C Memory Management',
        summary: 'تابع free حافظهٔ تخصیص‌یافته با malloc، calloc یا realloc را آزاد می‌کند. هر بلوک باید فقط یک بار آزاد شود، پیش از آزادسازی دادهٔ آن معتبر است و پس از free دسترسی به اشاره‌گر رفتار تعریف‌نشده دارد.',
        points: [
            'free(ptr) حافظه را به تخصیص‌دهنده برمی‌گرداند؛ free(NULL) امن است و کاری انجام نمی‌دهد.',
            'آزادکردن دوبارهٔ یک بلوک (Double Free) رفتار تعریف‌نشده دارد و معمولاً کرش یا خرابی heap ایجاد می‌کند.',
            'بعد از free اشاره‌گر dangling است؛ آن را NULL کنید تا استفادهٔ تصادفی بعدی زودتر مشخص شود.',
            'فقط اشاره‌گرهای برگشتی از malloc، calloc یا realloc را آزاد کنید؛ آزادکردن آدرس متغیر پشته یا وسط یک آرایه خطاست.',
            'نشتی حافظه (Memory Leak) وقتی رخ می‌دهد که اشاره‌گر به بلوک گم شود و هرگز free نشود.',
            'برای داده‌های تودرتو ابتدا اعضای داخلی و سپس خود struct را آزاد کنید.',
            'مالکیت حافظه را مشخص کنید: تابعی که حافظه می‌گیرد یا آزاد می‌کند یا تحویل آن به فراخواننده را مستند کند.'
        ],
        code: {
            caption: 'آزادسازی امن و قرار دادن اشاره‌گر روی NULL',
            lang: 'c',
            source: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *data = malloc(5 * sizeof *data);
    if (data == NULL) return 1;

    for (int i = 0; i < 5; i++) {
        data[i] = i + 1;
    }
    printf("first=%d last=%d\\n", data[0], data[4]);

    free(data);
    data = NULL;      // جلوگیری از استفادهٔ دوباره
    free(NULL);       // امن است و اثری ندارد
    printf("freed safely\\n");
    return 0;
}`
        },
        extra: {
            caption: 'آزادسازی آرایه‌ای از اشاره‌گرها',
            lang: 'c',
            source: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int rows = 3;
    char **names = malloc((size_t) rows * sizeof *names);
    if (names == NULL) return 1;

    for (int i = 0; i < rows; i++) {
        names[i] = malloc(10);
        if (names[i] == NULL) {
            for (int j = 0; j < i; j++) {
                free(names[j]);
            }
            free(names);
            return 1;
        }
        snprintf(names[i], 10, "Item-%d", i + 1);
    }

    for (int i = 0; i < rows; i++) {
        printf("%s\\n", names[i]);
        free(names[i]);
    }
    free(names);
    return 0;
}`
        },
        tip: 'قرارداد «هر تخصیص یک آزادسازی» را رعایت کنید؛ پس از free اشاره‌گر را NULL کنید و در ساختارهای تودرتو آزادسازی را از داخل به بیرون انجام دهید.'
    },
    {
        id: 'c-structs-and-memory',
        num: '49',
        title: 'C Structs and Memory',
        group: 'C Memory Management',
        summary: 'structها را می‌توان به‌صورت پویا با malloc تخصیص داد و با عملگر -> به اعضای آن‌ها دسترسی داشت. اگر struct عضو اشاره‌گر مثل نام یا آرایهٔ پویا داشته باشد، هر عضو جداگانه تخصیص و در پایان جداگانه آزاد می‌شود.',
        points: [
            'تخصیص یک struct: struct Person *p = malloc(sizeof *p); و بررسی NULL؛ دسترسی با p->name.',
            'sizeof *p اندازهٔ صحیح را می‌دهد و به تغییر نوع مقاوم‌تر است.',
            'برای رشتهٔ عضو: strlen(src) + 1 بایت بگیرید و سپس با memcpy یا strcpy کپی کنید؛ فضای \\0 را فراموش نکنید.',
            'آرایهٔ پویا از structها: struct Point *points = calloc(n, sizeof *points); و دسترسی points[i].x.',
            'آزادسازی: ابتدا اعضای پویا و سپس خود struct؛ ترتیب معکوس تخصیص.',
            'عضو آرایهٔ انعطاف‌پذیر (Flexible Array Member) در C99 می‌تواند آخرین عضو struct به شکل char data[]; باشد و با یک malloc بزرگ‌تر تخصیص یابد.'
        ],
        code: {
            caption: 'struct پویا با عضو رشتهٔ پویا',
            lang: 'c',
            source: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct Person {
    char *name;
    int age;
};

struct Person *createPerson(const char *name, int age) {
    struct Person *p = malloc(sizeof *p);
    if (p == NULL) return NULL;

    size_t len = strlen(name) + 1;
    p->name = malloc(len);
    if (p->name == NULL) {
        free(p);
        return NULL;
    }

    memcpy(p->name, name, len);
    p->age = age;
    return p;
}

void freePerson(struct Person *p) {
    if (p == NULL) return;
    free(p->name);
    free(p);
}

int main(void) {
    struct Person *p = createPerson("Sara", 28);
    if (p == NULL) return 1;

    printf("%s is %d\\n", p->name, p->age);
    freePerson(p);
    return 0;
}`
        },
        extra: {
            caption: 'آرایهٔ پویا از structها با calloc',
            lang: 'c',
            source: `#include <stdio.h>
#include <stdlib.h>

struct Point {
    int x;
    int y;
};

int main(void) {
    size_t n = 3;
    struct Point *points = calloc(n, sizeof *points);
    if (points == NULL) return 1;

    for (size_t i = 0; i < n; i++) {
        points[i].x = (int) i;
        points[i].y = (int) i * 10;
    }
    for (size_t i = 0; i < n; i++) {
        printf("(%d, %d)\\n", points[i].x, points[i].y);
    }

    free(points);
    return 0;
}`
        },
        tip: 'برای هر عضو اشاره‌گری struct حافظهٔ جداگانه بگیرید و در آزادسازی ابتدا اعضا را آزاد کنید؛ استفاده از توابع create و destroy وابستگی تخصیص و آزادسازی را در یک نقطه متمرکز می‌کند.'
    },
    {
        id: 'c-memory-example',
        num: '50',
        title: 'C Memory Example',
        group: 'C Memory Management',
        summary: 'در این مثال کاربردی یک آرایهٔ پویا از اعداد صحیح می‌سازیم که با realloc رشد می‌کند و سپس یک بافر پویا برای ساخت رشته با الحاق متن مدیریت می‌کنیم. هدف، تمرین الگوهای رایج مدیریت حافظه در C است.',
        points: [
            'الگوی آرایهٔ پویا: نگه‌داشتن capacity (ظرفیت) و size (تعداد فعلی) و دو برابر کردن ظرفیت هنگام پر شدن.',
            'نتیجهٔ realloc را همیشه در اشاره‌گر موقت بریزید و در صورت شکست حافظهٔ قبلی را آزاد کنید.',
            'برای ساخت رشته طول لازم را حساب کنید و فضای کافی برای \\0 در نظر بگیرید.',
            'در پایان همهٔ بلوک‌ها را آزاد و اشاره‌گرها را NULL کنید.',
            'این الگو پایهٔ بسیاری از ساختارهای داده مثل پشته و صف پویا است.'
        ],
        code: {
            caption: 'آرایهٔ پویا با ساختار IntVector',
            lang: 'c',
            source: `#include <stdio.h>
#include <stdlib.h>

typedef struct {
    int *items;
    int size;
    int capacity;
} IntVector;

int pushBack(IntVector *v, int value) {
    if (v->size == v->capacity) {
        int newCapacity = v->capacity == 0 ? 2 : v->capacity * 2;
        int *temp = realloc(v->items, (size_t) newCapacity * sizeof *temp);
        if (temp == NULL) return 0;
        v->items = temp;
        v->capacity = newCapacity;
    }
    v->items[v->size++] = value;
    return 1;
}

int main(void) {
    IntVector v = {NULL, 0, 0};

    for (int i = 1; i <= 8; i++) {
        if (!pushBack(&v, i * i)) {
            fprintf(stderr, "Out of memory\\n");
            free(v.items);
            return 1;
        }
    }

    printf("size=%d capacity=%d\\n", v.size, v.capacity);
    for (int i = 0; i < v.size; i++) {
        printf("%d ", v.items[i]);
    }
    printf("\\n");

    free(v.items);
    return 0;
}`
        },
        extra: {
            caption: 'بافر رشتهٔ پویا با الحاق متن',
            lang: 'c',
            source: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int appendText(char **buffer, const char *text) {
    size_t oldLen = *buffer ? strlen(*buffer) : 0;
    size_t addLen = strlen(text);
    char *temp = realloc(*buffer, oldLen + addLen + 1);
    if (temp == NULL) return 0;

    *buffer = temp;
    memcpy(*buffer + oldLen, text, addLen + 1);
    return 1;
}

int main(void) {
    char *text = NULL;
    if (!appendText(&text, "Hello") || !appendText(&text, ", ") ||
        !appendText(&text, "C!")) {
        free(text);
        return 1;
    }
    printf("%s\\n", text);
    free(text);
    return 0;
}`
        },
        tip: 'الگوی آرایهٔ پویا و بافر رشدیافته را در کد خود تکرار کنید، اما مسیر شکست تخصیص و آزادسازی همهٔ منابع را از قبل طراحی کنید تا نشتی حافظه ایجاد نشود.'
    },
    {
        id: 'c-memory-mistakes',
        num: '51',
        title: 'C Memory Mistakes',
        group: 'C Memory Management',
        summary: 'خطاهای مدیریت حافظه شایع‌ترین دلیل کرش، رفتار عجیب و آسیب‌پذیری امنیتی در برنامه‌های C هستند. مهم‌ترین آن‌ها نشتی حافظه، آزادسازی دوباره، استفاده پس از free، خواندن حافظهٔ مقداردهی‌نشده و تجاوز از محدودهٔ بافر هستند.',
        points: [
            'Memory Leak: تخصیص با malloc بدون free؛ در حلقه‌ها یا مسیرهای خطا بیشتر رخ می‌دهد.',
            'Double Free: دو بار free کردن یک بلوک؛ رفتار تعریف‌نشده و خرابی heap.',
            'Use After Free: استفاده از اشاره‌گر بعد از free؛ اشاره‌گر dangling است.',
            'Buffer Overflow: نوشتن بیرون محدودهٔ آرایه یا رشته که می‌تواند دادهٔ مجاور و آدرس بازگشت را خراب کند.',
            'Uninitialized Read: خواندن حافظهٔ malloc بدون مقداردهی یا متغیر محلی مقداردهی‌نشده.',
            'NULL Dereference: استفاده از اشاره‌گر NULL بدون بررسی.',
            'sizeof(pointer) به‌جای sizeof(array): گرفتن اندازهٔ اشاره‌گر (۴ یا ۸ بایت) به‌جای اندازهٔ داده.',
            'free روی اشاره‌گر به حافظهٔ پشته یا وسط آرایه؛ فقط آدرس برگشتی از malloc یا توابع مرتبط قابل آزادسازی است.',
            'realloc نادرست: p = realloc(p, ...) که در صورت خطا حافظهٔ قبلی گم می‌شود.',
            'Stack Overflow: آرایهٔ بسیار بزرگ روی پشته یا بازگشت بی‌پایان.'
        ],
        table: {
            headers: ['اشتباه', 'نمونه', 'راه‌حل'],
            rows: [
                ['نشتی حافظه', 'malloc بدون free', 'یک free برای هر تخصیص'],
                ['آزادسازی دوباره', 'free(p); free(p);', 'بعد از free مقدار p = NULL بگذارید'],
                ['استفاده پس از free', 'خواندن p بعد از free', 'دسترسی را قبل از free تمام کنید'],
                ['تجاوز از محدوده', 'a[n] برای آرایهٔ n عضوی', 'شرط حلقه را دقیق بنویسید'],
                ['خواندن مقدار نامشخص', 'استفاده از متغیر محلی مقداردهی‌نشده', 'مقدار اولیه بدهید'],
                ['realloc ناموفق', 'p = realloc(p, size)', 'اشاره‌گر موقت و free در صورت خطا']
            ]
        },
        code: {
            caption: 'الگوی امن realloc و جلوگیری از use-after-free',
            lang: 'c',
            source: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    char *text = malloc(6);
    if (text == NULL) return 1;
    strcpy(text, "Hello");

    char *temp = realloc(text, 11);
    if (temp == NULL) {
        fprintf(stderr, "realloc failed\\n");
        free(text);          // مقدار قبلی را از دست ندهید
        return 1;
    }
    text = temp;
    strcat(text, " C!");
    printf("%s\\n", text);

    free(text);
    text = NULL;             // جلوگیری از استفادهٔ دوباره
    return 0;
}`
        },
        extra: {
            caption: 'ابزارهای پیدا کردن خطاهای حافظه',
            lang: 'text',
            source: `$ gcc -Wall -Wextra -fsanitize=address,undefined program.c -o program
$ ./program

# در لینوکس با Valgrind:
$ valgrind --leak-check=full ./program`
        },
        tip: 'با گزینه‌های -Wall -Wextra و ابزارهایی مثل AddressSanitizer و Valgrind خطاهای حافظه را زودتر پیدا کنید؛ هر malloc را همراه با مالکیت و مسیر free آن طراحی کنید.'
    }
);
