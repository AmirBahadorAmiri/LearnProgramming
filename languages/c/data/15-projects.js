COURSE_LESSONS.push(
    {
        id: 'c-projects',
        num: '79',
        title: 'C Projects',
        group: 'C Projects',
        summary: 'پروژه‌های عملی بهترین راه تثبیت C هستند. با ساخت پروژه‌هایی مثل مدیریت وظایف، دفترچه تلفن، انبار کتاب یا ماشین‌حساب، مفاهیم struct، آرایه، تابع، فایل و اعتبارسنجی ورودی را در یک برنامهٔ کامل کنار هم به کار می‌برید.',
        steps: [
            'یک پروژهٔ متناسب با سطح خود انتخاب کنید و نیازمندی‌ها را در چند خط فهرست کنید.',
            'ساختار داده و توابع اصلی را طراحی کنید: هر تابع یک مسئولیت روشن داشته باشد.',
            'ابتدا نسخهٔ ساده و بدون ذخیره‌سازی را پیاده و تست کنید.',
            'اعتبارسنجی ورودی، مدیریت خطا و حالت‌های مرزی را اضافه کنید.',
            'در صورت نیاز ذخیره‌سازی در فایل را با بررسی خطا اضافه کنید و پروژه را با gcc -Wall -Wextra بسازید.'
        ],
        points: [
            'پروژهٔ مبتدی: ماشین‌حساب خط فرمان، حدس عدد تصادفی، تبدیل واحدها و تولید جدول ضرب.',
            'پروژهٔ متوسط: دفترچه تلفن یا مدیریت وظایف با struct و آرایه که افزودن، نمایش، جستجو، ویرایش و حذف دارد.',
            'پروژهٔ متوسط رو به بالا: مدیریت دانشجو یا انبار کتاب با ذخیره‌سازی در فایل متنی و مرتب‌سازی با qsort.',
            'پروژهٔ پیشرفته: بازی حدس کلمه، مدیریت حساب بانکی با تاریخچه، یا ماشین‌حساب عبارات با پشته.',
            'برای هر پروژه یک فایل README کوتاه بنویسید: هدف، نحوهٔ کامپایل، امکانات و محدودیت‌ها.',
            'پروژه را در چند فایل (main.c، ماژول‌ها، هدرها) سازمان‌دهی کنید و کد را با تست‌های ساده همراه نگه دارید.'
        ],
        table: {
            headers: ['پروژه', 'مفاهیم اصلی', 'سطح'],
            rows: [
                ['ماشین‌حساب', 'switch، توابع، اعتبارسنجی ورودی', 'مبتدی'],
                ['حدس عدد', 'حلقه، شرط، rand و srand', 'مبتدی'],
                ['مدیریت وظایف', 'struct، آرایه، تابع‌های تغییردهنده', 'متوسط'],
                ['دفترچه تلفن', 'جستجو، ویرایش، حذف، ذخیره در فایل', 'متوسط'],
                ['مدیریت انبار کتاب', 'qsort، فایل، گزارش‌گیری', 'متوسط رو به بالا'],
                ['حساب بانکی', 'تراکنش، تاریخ، اعتبارسنجی، فایل', 'پیشرفته'],
                ['ماشین‌حساب عبارات', 'پشته، تجزیهٔ رشته، اشاره‌گر', 'پیشرفته']
            ]
        },
        code: {
            caption: 'پروژهٔ کوچک: مدیریت وظایف با struct و آرایه',
            lang: 'c',
            source: `#include <stdio.h>
#include <stdbool.h>
#include <string.h>

#define MAX_TASKS 10
#define TITLE_SIZE 60

typedef struct {
    char title[TITLE_SIZE];
    bool done;
} Task;

int addTask(Task tasks[], int count, const char *title) {
    if (count >= MAX_TASKS) {
        printf("Task list is full.\\n");
        return count;
    }
    snprintf(tasks[count].title, TITLE_SIZE, "%s", title);
    tasks[count].done = false;
    return count + 1;
}

void listTasks(const Task tasks[], int count) {
    printf("\\n--- Tasks ---\\n");
    for (int i = 0; i < count; i++) {
        printf("%d. [%c] %s\\n", i + 1,
               tasks[i].done ? 'x' : ' ', tasks[i].title);
    }
    printf("\\n");
}

bool completeTask(Task tasks[], int count, int number) {
    if (number < 1 || number > count) {
        return false;
    }
    tasks[number - 1].done = true;
    return true;
}

int main(void) {
    Task tasks[MAX_TASKS];
    int count = 0;

    count = addTask(tasks, count, "Learn structs");
    count = addTask(tasks, count, "Practice pointers");
    count = addTask(tasks, count, "Build a small project");
    listTasks(tasks, count);

    if (completeTask(tasks, count, 1)) {
        printf("Task 1 completed.\\n");
    }
    listTasks(tasks, count);
    return 0;
}`
        },
        extra: {
            caption: 'خروجی مورد انتظار',
            lang: 'text',
            source: `
--- Tasks ---
1. [ ] Learn structs
2. [ ] Practice pointers
3. [ ] Build a small project

Task 1 completed.

--- Tasks ---
1. [x] Learn structs
2. [ ] Practice pointers
3. [ ] Build a small project
`
        },
        tip: 'پروژه را کوچک شروع کنید و بعد از هر قابلیت آن را کامپایل و تست کنید؛ پروژه‌های بزرگ بدون تست مرحله‌ای معمولاً به انبوهی از خطاهای هم‌زمان تبدیل می‌شوند.'
    }
);
