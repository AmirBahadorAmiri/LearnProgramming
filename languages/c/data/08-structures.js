COURSE_LESSONS.push(
    {
        id: 'c-structures',
        num: '35',
        title: 'C Structures',
        group: 'C Structures',
        summary: 'ساختار (struct) چند متغیر از انواع مختلف را زیر یک نام گروه‌بندی می‌کند تا یک موجودیت مثل دانشجو یا نقطه را نمایش دهد. اعضای struct با عملگر نقطه (.) و از طریق اشاره‌گر با -> در دسترس هستند.',
        points: [
            'تعریف: struct Point { int x; int y; }; و سپس struct Point p;؛ بعد از آکولاد پایانی نقطه‌ویرگول لازم است.',
            'مقداردهی: struct Point p = {10, 20}; یا مقداردهی نام‌دار {.x = 10, .y = 20} (از C99).',
            'دسترسی به اعضا با p.x و تغییر آن‌ها؛ یک struct را می‌توان با = به struct دیگر کپی کرد (کپی سطحی).',
            'اشاره‌گر به struct: struct Point *ptr = &p; و دسترسی ptr->x معادل (*ptr).x است.',
            'sizeof(struct) به‌خاطر padding ممکن است از مجموع اندازهٔ اعضا بیشتر باشد.',
            'struct را می‌توان به تابع به‌صورت مقدار (کپی) یا اشاره‌گر (کم‌هزینه‌تر و قابل تغییر) پاس داد؛ برای منع تغییر از const استفاده کنید.',
            'دو struct را نمی‌توان مستقیماً با == مقایسه کرد؛ اعضا را مقایسه کنید یا با احتیاط از memcmp استفاده کنید.'
        ],
        code: {
            caption: 'تعریف، مقداردهی و کپی struct',
            lang: 'c',
            source: `#include <stdio.h>

struct Student {
    char name[30];
    int age;
    double grade;
};

int main(void) {
    struct Student s = {"Ali", 20, 18.5};
    printf("%s, %d, %.2f\\n", s.name, s.age, s.grade);

    s.age = 21;
    struct Student copy = s;
    printf("copy: %s, %d\\n", copy.name, copy.age);
    return 0;
}`
        },
        extra: {
            caption: 'اشاره‌گر به struct و تابع‌های تغییردهنده',
            lang: 'c',
            source: `#include <stdio.h>

struct Point {
    int x;
    int y;
};

void movePoint(struct Point *p, int dx, int dy) {
    p->x += dx;
    p->y += dy;
}

void printPoint(const struct Point *p) {
    printf("(%d, %d)\\n", p->x, p->y);
}

int main(void) {
    struct Point p = {.x = 2, .y = 3};
    printPoint(&p);
    movePoint(&p, 5, -1);
    printPoint(&p);
    return 0;
}`
        },
        tip: 'تعریف struct را با نقطه‌ویرگول تمام کنید و در تابع‌هایی که struct را تغییر نمی‌دهند از const struct X * استفاده کنید تا هم کپی سنگین حذف شود و هم تغییر تصادفی جلوگیری شود.'
    },
    {
        id: 'c-structs-challenge',
        num: '36',
        title: 'C Structs Challenge',
        group: 'C Structures',
        summary: 'در این چالش یک سیستم سادهٔ انبار کتاب با struct می‌سازیم: تعریف کتاب، ذخیرهٔ رکوردها در آرایه، محاسبهٔ ارزش کل انبار و پیدا کردن گران‌ترین کتاب.',
        steps: [
            'نوع struct Book را با فیلدهای عنوان، نویسنده، قیمت و موجودی تعریف کنید.',
            'تابعی بنویسید که آرایهٔ کتاب‌ها و تعداد آن‌ها را بگیرد و ارزش کل انبار را حساب کند.',
            'تابعی بنویسید که اشاره‌گر به گران‌ترین کتاب را برگرداند و در آرایهٔ خالی NULL بدهد.',
            'در main آرایه‌ای از کتاب‌ها بسازید و نتیجهٔ هر دو تابع را چاپ کنید.'
        ],
        points: [
            'قیمت را با double و تعداد موجودی را با int نگه دارید تا ضرب قیمت در موجودی نوع درست داشته باشد.',
            'آرایه و اندازهٔ آن را با هم به تابع بفرستید.',
            'برای برگرداندن «یافت نشد» از NULL استفاده کنید و قبل از دسترسی به فیلدها بررسی کنید.',
            'توابعی که آرایه را تغییر نمی‌دهند پارامتر const struct Book books[] بگیرند.'
        ],
        code: {
            caption: 'پیاده‌سازی سیستم انبار کتاب',
            lang: 'c',
            source: `#include <stdio.h>
#include <stddef.h>

#define MAX_BOOKS 10

struct Book {
    char title[40];
    char author[30];
    double price;
    int stock;
};

double inventoryValue(const struct Book books[], int count) {
    double total = 0.0;
    for (int i = 0; i < count; i++) {
        total += books[i].price * books[i].stock;
    }
    return total;
}

const struct Book *mostExpensive(const struct Book books[], int count) {
    if (count <= 0) return NULL;
    const struct Book *best = &books[0];
    for (int i = 1; i < count; i++) {
        if (books[i].price > best->price) {
            best = &books[i];
        }
    }
    return best;
}

int main(void) {
    struct Book books[MAX_BOOKS] = {
        {"C Programming", "Dennis Ritchie", 45.0, 3},
        {"Clean Code", "Robert Martin", 38.5, 2},
        {"Algorithms", "CLRS", 60.0, 1}
    };
    int count = 3;

    printf("Total inventory value: %.2f\\n", inventoryValue(books, count));

    const struct Book *top = mostExpensive(books, count);
    if (top != NULL) {
        printf("Most expensive: %s (%.2f)\\n", top->title, top->price);
    } else {
        printf("No books.\\n");
    }
    return 0;
}`
        },
        extra: {
            caption: 'خروجی مورد انتظار',
            lang: 'text',
            source: `Total inventory value: 272.00
Most expensive: Algorithms (60.00)`
        },
        tip: 'برای «پیدا نشد» NULL برگردانید و همیشه پیش از استفاده بررسی کنید؛ در توابعی که داده را تغییر نمی‌دهند از const استفاده کنید تا هم امنیت و هم خوانایی بیشتر شود.'
    },
    {
        id: 'c-nested-structures',
        num: '37',
        title: 'C Nested Structures',
        group: 'C Structures',
        summary: 'هر عضو struct می‌تواند خودش یک struct باشد. این کار ساختارهای پیچیده‌تر مثل کارمند با آدرس و تاریخ استخدام را خوانا می‌کند و دسترسی به اعضای داخلی با زنجیرهٔ عملگر نقطه انجام می‌شود.',
        points: [
            'ابتدا struct داخلی مثل Date یا Address را تعریف کنید و سپس struct بیرونی آن را به‌عنوان عضو داشته باشد.',
            'دسترسی: emp.hireDate.year یا از طریق اشاره‌گر emp->address.city.',
            'مقداردهی با آکولاد تودرتو {{...}} یا مقداردهی نام‌دار (Designated Initializer) انجام می‌شود.',
            'struct داخلی به‌صورت مقدار کپی می‌شود؛ اگر به‌صورت اشاره‌گر ذخیره شود فقط آدرس کپی و مسئولیت عمر داده با برنامه‌نویس است.',
            'یک struct نمی‌تواند خودش را به‌صورت مقدار درون خودش داشته باشد چون اندازهٔ آن بی‌نهایت می‌شود؛ برای ساختار خودارجاع باید از اشاره‌گر استفاده کرد.'
        ],
        code: {
            caption: 'struct تودرتو برای کارمند، تاریخ و آدرس',
            lang: 'c',
            source: `#include <stdio.h>

struct Date {
    int year;
    int month;
    int day;
};

struct Address {
    char city[30];
    char street[50];
};

struct Employee {
    char name[30];
    struct Date hireDate;
    struct Address address;
};

void printEmployee(const struct Employee *e) {
    printf("%s\\n", e->name);
    printf("Hired: %04d-%02d-%02d\\n",
           e->hireDate.year, e->hireDate.month, e->hireDate.day);
    printf("Address: %s, %s\\n", e->address.street, e->address.city);
}

int main(void) {
    struct Employee emp = {
        "Sara",
        {2024, 3, 15},
        {"Tehran", "Azadi Street"}
    };
    printEmployee(&emp);
    return 0;
}`
        },
        extra: {
            caption: 'مقداردهی نام‌دار struct تودرتو',
            lang: 'c',
            source: `#include <stdio.h>

struct Engine {
    int power;
};

struct Car {
    char model[30];
    struct Engine engine;
};

int main(void) {
    struct Car car = {
        .model = "C-200",
        .engine = {.power = 150}
    };
    printf("%s: %d hp\\n", car.model, car.engine.power);
    return 0;
}`
        },
        tip: 'structها را به ترتیب وابستگی از کوچک به بزرگ تعریف کنید؛ اگر struct تودرتو با مقدار کپی می‌شود به اندازهٔ کپی توجه کنید و در تابع‌ها از اشاره‌گر استفاده کنید.'
    },
    {
        id: 'c-arrays-of-structs',
        num: '38',
        title: 'C Arrays of Structs',
        group: 'C Structures',
        summary: 'آرایه‌ای از structها مجموعه‌ای از رکوردها را در حافظهٔ پیوسته نگه می‌دارد و هر عنصر یک struct کامل است. با حلقه می‌توان روی رکوردها پیمایش کرد و با qsort آن‌ها را بر اساس یک فیلد مرتب کرد.',
        points: [
            'تعریف و مقداردهی: struct Student students[3] = {{"Ali", 19, 17.5}, ...};',
            'اندازه: sizeof(students) / sizeof(students[0]) تعداد عناصر را می‌دهد (در همان دامنه‌ای که آرایه تعریف شده).',
            'دسترسی به فیلد هر رکورد با students[i].grade و تغییر آن.',
            'پاس دادن آرایهٔ struct به تابع با const struct Student students[] و پارامتر count.',
            'مرتب‌سازی با qsort: تابع مقایسه دو const void* را به اشاره‌گر struct تبدیل و بر اساس فیلد مقایسه می‌کند.',
            'کپی کردن یک رکورد struct با عملگر = مجاز است.'
        ],
        code: {
            caption: 'مرتب‌سازی آرایهٔ دانشجوها بر اساس نمره',
            lang: 'c',
            source: `#include <stdio.h>
#include <stdlib.h>

struct Student {
    char name[30];
    int age;
    double grade;
};

int compareByGrade(const void *a, const void *b) {
    const struct Student *sa = (const struct Student *) a;
    const struct Student *sb = (const struct Student *) b;
    if (sa->grade < sb->grade) return 1;
    if (sa->grade > sb->grade) return -1;
    return 0;
}

int main(void) {
    struct Student students[] = {
        {"Ali", 19, 17.5},
        {"Sara", 20, 19.25},
        {"Reza", 18, 15.0}
    };
    int count = (int) (sizeof(students) / sizeof(students[0]));

    qsort(students, (size_t) count, sizeof(students[0]), compareByGrade);

    for (int i = 0; i < count; i++) {
        printf("%-6s age=%d grade=%.2f\\n",
               students[i].name, students[i].age, students[i].grade);
    }
    return 0;
}`
        },
        extra: {
            caption: 'خروجی مورد انتظار',
            lang: 'text',
            source: `Sara   age=20 grade=19.25
Ali    age=19 grade=17.50
Reza   age=18 grade=15.00`
        },
        tip: 'در مقایسه‌گر qsort جهت صعودی یا نزولی را صریح مشخص کنید؛ برای اعداد اعشاری یا اعداد بزرگ به‌جای تفریق مستقیم از شرط‌های if استفاده کنید تا سرریز و خطای گرد کردن رخ ندهد.'
    },
    {
        id: 'c-structs-pointers',
        num: '39',
        title: 'C Structs & Pointers',
        group: 'C Structures',
        summary: 'اشاره‌گر به struct آدرس یک struct را نگه می‌دارد و با عملگر -> به اعضای آن دسترسی می‌دهیم. پاس دادن struct با اشاره‌گر از کپی کردن کل ساختار جلوگیری می‌کند و به تابع اجازهٔ تغییر می‌دهد.',
        points: [
            'struct Point *p = &pt; و دسترسی p->x معادل (*p).x است.',
            'عملگر -> فقط برای اشاره‌گر به struct است؛ برای خود struct از نقطه استفاده می‌شود.',
            'پاس دادن با اشاره‌گر برای structهای بزرگ سریع‌تر است و تغییر اعضا روی مقدار اصلی اثر دارد.',
            'اگر تابع نباید مقدار را تغییر دهد از const struct Point *p استفاده کنید.',
            'اشاره‌گر به آرایهٔ struct: struct Point *p = points; و دسترسی p[i].x یا (p + i)->x.',
            'برای struct پویا: struct Point *p = malloc(sizeof *p); و در پایان free(p).'
        ],
        code: {
            caption: 'تغییر struct از طریق اشاره‌گر',
            lang: 'c',
            source: `#include <stdio.h>

struct Point {
    int x;
    int y;
};

void translate(struct Point *p, int dx, int dy) {
    p->x += dx;
    p->y += dy;
}

void printPoint(const struct Point *p) {
    printf("(%d, %d)\\n", p->x, p->y);
}

int main(void) {
    struct Point a = {1, 2};
    struct Point *ptr = &a;

    printPoint(ptr);
    translate(ptr, 4, 3);
    printf("x=%d y=%d\\n", ptr->x, ptr->y);
    return 0;
}`
        },
        extra: {
            caption: 'پیمایش آرایهٔ struct با اشاره‌گر',
            lang: 'c',
            source: `#include <stdio.h>

struct Item {
    char name[20];
    int qty;
};

int main(void) {
    struct Item items[] = {
        {"Pen", 10},
        {"Book", 3},
        {"Bag", 2}
    };
    int count = (int) (sizeof(items) / sizeof(items[0]));

    for (struct Item *p = items; p < items + count; p++) {
        printf("%s: %d\\n", p->name, p->qty);
    }
    return 0;
}`
        },
        tip: 'برای struct پویا بررسی NULL و free را فراموش نکنید؛ در تابع‌های فقط‌خواندنی از const struct * استفاده کنید تا تغییر ناخواسته توسط کامپایلر گرفته شود.'
    },
    {
        id: 'c-unions',
        num: '40',
        title: 'C Unions',
        group: 'C Structures',
        summary: 'union مانند struct چند عضو با انواع مختلف دارد اما همهٔ اعضا یک ناحیهٔ حافظهٔ مشترک را اشغال می‌کنند؛ اندازهٔ union به اندازهٔ بزرگ‌ترین عضو است و در هر لحظه فقط یک عضو معتبر است.',
        points: [
            'تعریف مانند struct است: union Data { int i; double d; char s[20]; };',
            'همهٔ اعضا یک آدرس مشترک دارند؛ نوشتن روی یک عضو بایت‌های عضو قبلی را بازنویسی می‌کند.',
            'اندازهٔ union حداقل به اندازهٔ بزرگ‌ترین عضو و با در نظر گرفتن هم‌ترازی است.',
            'خواندن عضوی که آخرین بار نوشته نشده رفتار پیاده‌سازی‌محور دارد؛ برای استفادهٔ امن از union برچسب‌دار با enum (Tagged Union) استفاده کنید.',
            'کاربردها: صرفه‌جویی حافظه، تفسیر دادهٔ خام و پیاده‌سازی واریانت‌ها در ساختارها.',
            'مقداردهی اولیه با آکولاد فقط اولین عضو را مقداردهی می‌کند مگر از مقداردهی نام‌دار استفاده کنید.'
        ],
        code: {
            caption: 'حافظهٔ مشترک در union',
            lang: 'c',
            source: `#include <stdio.h>

union Value {
    int i;
    double d;
};

int main(void) {
    union Value v;
    v.i = 42;
    printf("int: %d sizeof(union)=%zu\\n", v.i, sizeof(union Value));

    v.d = 3.14;
    printf("double: %.2f\\n", v.d);
    return 0;
}`
        },
        extra: {
            caption: 'union برچسب‌دار با enum',
            lang: 'c',
            source: `#include <stdio.h>

enum Type { INT_TYPE, DOUBLE_TYPE };

union NumberValue {
    int i;
    double d;
};

struct Number {
    enum Type type;
    union NumberValue value;
};

void printNumber(const struct Number *n) {
    if (n->type == INT_TYPE) {
        printf("int: %d\\n", n->value.i);
    } else {
        printf("double: %.2f\\n", n->value.d);
    }
}

int main(void) {
    struct Number a = {.type = INT_TYPE, .value = {.i = 10}};
    struct Number b = {.type = DOUBLE_TYPE, .value = {.d = 2.5}};
    printNumber(&a);
    printNumber(&b);
    return 0;
}`
        },
        tip: 'فقط عضوی را بخوانید که آخرین بار نوشته‌اید؛ برای تشخیص عضو فعال از enum کنار union استفاده کنید و به چیدمان دقیق حافظهٔ union برای سریال‌سازی تکیه نکنید.'
    },
    {
        id: 'c-typedef',
        num: '41',
        title: 'C typedef',
        group: 'C Structures',
        summary: 'کلمهٔ کلیدی typedef برای یک نوع موجود نام مستعار تعریف می‌کند و کد را کوتاه‌تر و خواناتر می‌کند؛ مثل typedef struct Point Point;. typedef نوع جدیدی نمی‌سازد بلکه نام دیگری برای همان نوع است.',
        points: [
            'نام مستعار ساده: typedef unsigned long ulong; و سپس ulong count = 10;',
            'struct: typedef struct { int x; int y; } Point; یا typedef struct Point Point;',
            'اشاره‌گر: typedef char *String; دقت کنید String a, b; هر دو اشاره‌گر هستند برخلاف char *a, b; که فقط a اشاره‌گر است.',
            'اشاره‌گر تابع: typedef int (*BinOp)(int, int);',
            'typedef نوع جدید نمی‌سازد و با نوع اصلی سازگار است؛ #define جایگزین متنی است و نوع نمی‌سازد.',
            'پسوند _t در کتابخانه‌های سیستمی و POSIX رایج و رزرو است؛ برای نوع‌های خودتان از نام‌های واضح با حرف بزرگ استفاده کنید.',
            'بسیاری از نوع‌های استاندارد مثل size_t و uint32_t با typedef تعریف شده‌اند.'
        ],
        code: {
            caption: 'typedef برای struct و اشاره‌گر تابع',
            lang: 'c',
            source: `#include <stdio.h>

typedef struct {
    int x;
    int y;
} Point;

typedef int (*BinOp)(int, int);

int add(int a, int b) {
    return a + b;
}

int main(void) {
    Point p = {3, 4};
    BinOp op = add;

    printf("Point: (%d, %d)\\n", p.x, p.y);
    printf("add: %d\\n", op(p.x, p.y));
    return 0;
}`
        },
        extra: {
            caption: 'نام مستعار برای انواع پایه',
            lang: 'c',
            source: `#include <stdio.h>

typedef unsigned long ulong;

int main(void) {
    ulong count = 100000UL;
    printf("count: %lu\\n", count);
    return 0;
}`
        },
        tip: 'typedef برای خوانا کردن نوع‌های پیچیده به‌ویژه struct و اشاره‌گر تابع عالی است؛ به یاد داشته باشید که نوع جدیدی نمی‌سازد و فقط نام دوم همان نوع است.'
    },
    {
        id: 'c-struct-padding',
        num: '42',
        title: 'C Struct Padding',
        group: 'C Structures',
        summary: 'کامپایلر برای هم‌ترازی (Alignment) بین اعضای struct بایت‌های خالی (Padding) اضافه می‌کند تا هر عضو روی آدرس مناسب خود قرار بگیرد. به همین دلیل sizeof(struct) ممکن است از مجموع اندازهٔ اعضا بیشتر باشد و ترتیب اعضا اندازه را تغییر دهد.',
        points: [
            'هر نوع هم‌ترازی دارد: مثلاً int معمولاً روی آدرس مضرب ۴ بایت و double روی مضرب ۸ بایت قرار می‌گیرد.',
            'struct { char c; int i; char d; } در سیستم معمول ۱۲ بایت است؛ اگر ترتیب را به int, char, char تغییر دهیم معمولاً ۸ بایت می‌شود.',
            'sizeof(struct) حداقل برابر جمع اندازهٔ اعضاست و ممکن است بایت‌های انتهایی هم اضافه شود تا اندازه مضرب بزرگ‌ترین هم‌ترازی باشد.',
            'تابع offsetof(type, member) از stddef.h جایگاه هر عضو را بر حسب بایت برمی‌گرداند.',
            '#pragma pack یا attribute packed می‌تواند padding را حذف کند اما پورت‌پذیر نیست و ممکن است دسترسی ناهم‌تراز و کندی یا خطا ایجاد کند.',
            'به چیدمان حافظهٔ struct برای ذخیرهٔ خام یا سریال‌سازی تکیه نکنید و اعضا را جداگانه بخوانید و بنویسید.',
            'در صورت امکان اعضا را از بزرگ به کوچک بچینید تا padding کمتر شود.'
        ],
        code: {
            caption: 'اندازه و جایگاه اعضا با sizeof و offsetof',
            lang: 'c',
            source: `#include <stdio.h>
#include <stddef.h>

struct Padded {
    char a;
    int b;
    char c;
};

struct Packed {
    int b;
    char a;
    char c;
};

int main(void) {
    printf("Padded: sizeof=%zu b@%zu c@%zu\\n",
           sizeof(struct Padded),
           offsetof(struct Padded, b),
           offsetof(struct Padded, c));

    printf("Packed: sizeof=%zu a@%zu c@%zu\\n",
           sizeof(struct Packed),
           offsetof(struct Packed, a),
           offsetof(struct Packed, c));
    return 0;
}`
        },
        extra: {
            caption: 'خروجی معمول روی سیستم ۶۴ بیتی با GCC',
            lang: 'text',
            source: `Padded: sizeof=12 b@4 c@8
Packed: sizeof=8 a@4 c@5`
        },
        tip: 'مقدار sizeof(struct) به معماری و کامپایلر وابسته است؛ برای ذخیره در فایل یا انتقال در شبکه اعضا را جداگانه بنویسید و ترتیب بزرگ به کوچک را رعایت کنید.'
    }
);
