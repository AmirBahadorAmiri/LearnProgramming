COURSE_LESSONS.push(
    {
        id: 'c-enums',
        num: '43',
        title: 'C Enums',
        group: 'C Enums',
        summary: 'enum مجموعه‌ای از ثابت‌های عدد صحیح نام‌دار را تعریف می‌کند. مقدار اولین عضو صفر است و اعضای بعدی یکی‌یکی زیاد می‌شوند مگر مقدار صریح تعیین شود؛ enum کد را خوانا می‌کند و معمولاً همراه switch استفاده می‌شود.',
        points: [
            'تعریف: enum Day { SAT, SUN, MON, TUE, WED, THU, FRI }; که در آن SAT برابر 0 و هر عضو بعدی یکی بیشتر است.',
            'مقدار صریح: enum Status { OK = 200, NOT_FOUND = 404, SERVER_ERROR = 500 }; و مقدار اعضای بعدی از آخرین مقدار ادامه می‌یابد.',
            'enum در C یک نوع عدد صحیح است و مقدارش با int سازگار است؛ نام اعضا در یک دامنهٔ مشترک هستند و باید یکتا باشند.',
            'استفاده به عنوان نوع متغیر و پارامتر: enum Day today = MON;',
            'در switch مقادیر case باید ثابت باشند و enum ثابت مناسبی است؛ مقدار enum را می‌توان با int مقایسه کرد.',
            'نام اعضای enum در زمان اجرا ذخیره نمی‌شود؛ برای نمایش متنی از جدول رشته‌ها (array of const char *) استفاده کنید.',
            'با typedef می‌توان نام را کوتاه کرد: typedef enum { RED, GREEN, BLUE } Color;'
        ],
        code: {
            caption: 'enum برای روزهای هفته با جدول نام‌ها',
            lang: 'c',
            source: `#include <stdio.h>

enum Day { SAT, SUN, MON, TUE, WED, THU, FRI };

const char *dayName(enum Day day) {
    static const char *names[] = {
        "Saturday", "Sunday", "Monday", "Tuesday",
        "Wednesday", "Thursday", "Friday"
    };
    if (day < SAT || day > FRI) {
        return "Unknown";
    }
    return names[day];
}

int main(void) {
    enum Day today = MON;
    printf("%d: %s\\n", today, dayName(today));

    switch (today) {
        case SAT:
        case SUN:
            printf("Weekend\\n");
            break;
        default:
            printf("Workday\\n");
            break;
    }
    return 0;
}`
        },
        extra: {
            caption: 'چالش کد: enum با مقادیر صریح',
            lang: 'c',
            source: `#include <stdio.h>

enum Status { OK = 200, NOT_FOUND = 404, SERVER_ERROR = 500 };

int main(void) {
    enum Status status = NOT_FOUND;

    printf("status=%d\\n", status);
    if (status == OK) {
        printf("Success\\n");
    } else {
        printf("Request failed\\n");
    }
    return 0;
}`
        },
        tip: 'نام اعضای enum در همان دامنهٔ متغیرها و توابع است و نباید با شناسهٔ دیگری هم‌نام باشد؛ برای نمایش متنی از جدول رشته‌ها و تابع کمکی استفاده کنید نه از خود enum.'
    }
);
