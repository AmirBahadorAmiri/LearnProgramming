COURSE_LESSONS.push(
    {
        id: 'c-create-files',
        num: '32',
        title: 'C Create Files',
        group: 'C Files',
        summary: 'کار با فایل در C از طریق نوع FILE و توابع fopen و fclose در stdio.h انجام می‌شود. fopen فایل را با حالت مشخص باز یا ایجاد می‌کند و در صورت خطا NULL برمی‌گرداند.',
        points: [
            'fopen("data.txt", "w") فایل را برای نوشتن باز می‌کند؛ اگر وجود نداشته باشد می‌سازد و اگر وجود داشته باشد محتوایش پاک می‌شود.',
            'حالت‌های اصلی: "r" خواندن، "w" نوشتن و ایجاد، "a" الحاق، "r+" خواندن و نوشتن، "w+" خواندن و نوشتن از نو و "a+" الحاق و خواندن؛ افزودن b حالت باینری می‌سازد.',
            'بررسی خطا: اگر مقدار برگشتی fopen برابر NULL بود با perror یا fprintf به stderr پیام مناسب چاپ کنید.',
            'fclose فایل را می‌بندد، بافر را خالی می‌کند و منابع را آزاد می‌کند؛ مقدار برگشتی آن را هم بررسی کنید.',
            'stdin، stdout و stderr فایل‌های از پیش‌باز هستند و نباید آن‌ها را ببندید.',
            'توابع remove برای حذف و rename برای تغییر نام فایل در stdio.h قرار دارند.'
        ],
        table: {
            headers: ['حالت', 'کار', 'نکته'],
            rows: [
                ['"r"', 'خواندن', 'فایل باید از قبل وجود داشته باشد'],
                ['"w"', 'نوشتن و ایجاد', 'محتوای قبلی پاک می‌شود'],
                ['"a"', 'الحاق به انتهای فایل', 'در صورت نبود فایل ساخته می‌شود'],
                ['"r+"', 'خواندن و نوشتن', 'فایل باید وجود داشته باشد'],
                ['"w+"', 'خواندن و نوشتن از نو', 'محتوای قبلی پاک می‌شود'],
                ['"a+"', 'خواندن و الحاق', 'نوشتن فقط در انتهای فایل']
            ]
        },
        code: {
            caption: 'ساخت فایل و بررسی خطای باز کردن',
            lang: 'c',
            source: `#include <stdio.h>

int main(void) {
    FILE *file = fopen("example.txt", "w");
    if (file == NULL) {
        perror("fopen");
        return 1;
    }

    fprintf(file, "Hello, file!\\n");
    if (fclose(file) != 0) {
        perror("fclose");
        return 1;
    }

    printf("File created.\\n");
    return 0;
}`
        },
        extra: {
            caption: 'بررسی وجود فایل با حالت خواندن',
            lang: 'c',
            source: `#include <stdio.h>

int main(void) {
    FILE *file = fopen("example.txt", "r");
    if (file == NULL) {
        printf("File does not exist yet.\\n");
        return 0;
    }

    printf("File exists.\\n");
    fclose(file);
    return 0;
}`
        },
        tip: 'مسیر نسبی از پوشهٔ جاری برنامه خوانده می‌شود؛ همیشه نتیجهٔ fopen را بررسی کنید و fclose را فراموش نکنید، وگرنه داده‌های بافرشده ممکن است روی دیسک نوشته نشوند.'
    },
    {
        id: 'c-write-to-files',
        num: '33',
        title: 'C Write To Files',
        group: 'C Files',
        summary: 'برای نوشتن در فایل از fprintf، fputs، fputc و fwrite استفاده می‌شود. حالت "w" فایل را از نو می‌سازد و حالت "a" به انتهای آن اضافه می‌کند؛ پس از پایان کار فایل باید بسته یا flush شود.',
        points: [
            'fprintf(file, "format", ...) متن قالب‌بندی‌شده می‌نویسد و مانند printf کار می‌کند.',
            'fputs(text, file) رشته را بدون افزودن خط جدید می‌نویسد و fputc(c, file) یک کاراکتر می‌نویسد.',
            'fwrite(ptr, size, count, file) دادهٔ باینری مثل آرایه یا struct را می‌نویسد.',
            'fflush(file) بافر را به دیسک می‌فرستد؛ fclose هم به‌طور خودکار این کار را انجام می‌دهد.',
            'مقدار برگشتی fprintf و fputs در صورت خطا منفی است و fwrite تعداد عناصر نوشته‌شده را برمی‌گرداند.',
            'نوشتن با حالت "w" محتوای قبلی را پاک می‌کند؛ برای افزودن به انتهای فایل از "a" استفاده کنید.'
        ],
        code: {
            caption: 'نوشتن متن قالب‌بندی‌شده در فایل',
            lang: 'c',
            source: `#include <stdio.h>

int main(void) {
    FILE *file = fopen("scores.txt", "w");
    if (file == NULL) {
        perror("fopen");
        return 1;
    }

    fprintf(file, "name,score\\n");
    fprintf(file, "Ali,85\\n");
    fprintf(file, "Sara,92\\n");
    fputs("Reza,78\\n", file);

    if (fclose(file) != 0) {
        perror("fclose");
        return 1;
    }

    printf("Scores saved.\\n");
    return 0;
}`
        },
        extra: {
            caption: 'الحاق به فایل و خواندن دوبارهٔ آن',
            lang: 'c',
            source: `#include <stdio.h>

int main(void) {
    FILE *file = fopen("log.txt", "a");
    if (file == NULL) {
        perror("fopen");
        return 1;
    }

    fputs("Program started\\n", file);
    fputs("Program finished\\n", file);
    fclose(file);

    file = fopen("log.txt", "r");
    if (file == NULL) {
        perror("fopen");
        return 1;
    }

    char line[100];
    while (fgets(line, sizeof(line), file) != NULL) {
        printf("%s", line);
    }
    fclose(file);
    return 0;
}`
        },
        tip: 'هر بار باز کردن فایل با حالت "w" محتوای قبلی را پاک می‌کند؛ برای لاگ و افزودن خطوط از "a" استفاده کنید و خطای نوشتن و بستن فایل را بررسی کنید.'
    },
    {
        id: 'c-read-files',
        num: '34',
        title: 'C Read Files',
        group: 'C Files',
        summary: 'برای خواندن فایل از fopen با حالت "r" و توابعی مثل fgets برای خواندن خط‌به‌خط، fgetc برای کاراکتر و fscanf برای داده‌های قالب‌بندی‌شده استفاده می‌شود. پس از پایان کار فایل را ببندید.',
        points: [
            'fgets(line, sizeof line, file) یک خط را می‌خواند و اگر فایل تمام شده یا خطایی رخ دهد NULL برمی‌گرداند.',
            'fgetc(file) یک بایت می‌خواند و int برمی‌گرداند تا با EOF قابل مقایسه باشد؛ خروجی را در char ذخیره نکنید.',
            'fscanf(file, "%d", &x) مانند scanf از فایل می‌خواند و تعداد ورودی‌های موفق را برمی‌گرداند.',
            'fread(buffer, size, count, file) دادهٔ باینری را می‌خواند و تعداد عناصر خوانده‌شده را برمی‌گرداند.',
            'برای برگشت به ابتدای فایل از rewind(file) یا fseek(file, 0, SEEK_SET) استفاده می‌شود؛ feof پایان فایل و ferror خطا را نشان می‌دهد.',
            'فایل‌های باینری باید با حالت "rb" باز شوند و تعداد بایت‌های خوانده‌شده بررسی شود.',
            'ناموفق‌بودن باز کردن فایل با NULL مشخص می‌شود و باید با perror گزارش شود.'
        ],
        code: {
            caption: 'خواندن فایل خط‌به‌خط با fgets',
            lang: 'c',
            source: `#include <stdio.h>

int main(void) {
    FILE *file = fopen("scores.txt", "r");
    if (file == NULL) {
        perror("fopen");
        return 1;
    }

    char line[100];
    int lines = 0;
    while (fgets(line, sizeof(line), file) != NULL) {
        lines++;
        printf("%d: %s", lines, line);
    }
    fclose(file);

    printf("Total lines: %d\\n", lines);
    return 0;
}`
        },
        extra: {
            caption: 'شمارش کاراکترها با fgetc',
            lang: 'c',
            source: `#include <stdio.h>

int main(void) {
    FILE *file = fopen("scores.txt", "r");
    if (file == NULL) {
        perror("fopen");
        return 1;
    }

    int c;
    int characters = 0;
    int lineCount = 0;
    while ((c = fgetc(file)) != EOF) {
        characters++;
        if (c == '\\n') {
            lineCount++;
        }
    }
    fclose(file);

    printf("chars=%d lines=%d\\n", characters, lineCount);
    return 0;
}`
        },
        tip: 'مقدار fgetc را در متغیر int نگه دارید و با EOF مقایسه کنید نه char؛ همیشه فایل را ببندید و برای داده‌های باینری حالت "rb" را به کار ببرید.'
    }
);
