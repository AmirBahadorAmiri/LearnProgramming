(function () {
    const add = cGroup("32. Variadic Functions and Arguments");

    add(659,
        "Variadic Functions",
        "در این درس «Variadic Functions» را بررسی می‌کنیم؛ این درس تابع‌های متغیرپارامتر، stdarg.h و اصول طراحی رابط‌های variadic ایمن را توضیح می‌دهد.",
        ["Variadic Functions: تابع variadic با `...` پارامترهای اضافی می‌گیرد و حداقل یک پارامتر نام‌دار یا قالب باید نوع‌ها را مشخص کند.", "Variadic Functions: va_list/va_start/va_arg/va_end چرخهٔ خواندن آرگومان‌ها را مدیریت می‌کنند و va_copy برای کپی وضعیت لازم است.", "کاربرد عملی: می‌توانید تابع جمع متغیرپارامتر بنویسید، ماکروی لاگ بسازید و قالب چاپی سفارشی طراحی کنید."],
        "#include <stdarg.h>\n#include <stdio.h>\nint sum_all(int count, ...) {\n    va_list args;\n    va_start(args, count);\n    int total = 0;\n    for (int i = 0; i < count; i++) total += va_arg(args, int);\n    va_end(args);\n    return total;\n}\nint main(void) {\n    printf(\"variadic sum=%d\\n\", sum_all(3, 10, 20, 30));\n    return 0;\n}",
        "variadic sum=60",
        "در تابع variadic باید تعداد یا نوع آرگومان‌ها را از قبل بدانید؛ در غیر این صورت va_arg نوع اشتباه می‌خواند.",
        "c");

    add(660,
        "Ellipsis (...)",
        "در این درس «Ellipsis (...)» را بررسی می‌کنیم؛ این درس تابع‌های متغیرپارامتر، stdarg.h و اصول طراحی رابط‌های variadic ایمن را توضیح می‌دهد.",
        ["Ellipsis (...): تابع variadic با `...` پارامترهای اضافی می‌گیرد و حداقل یک پارامتر نام‌دار یا قالب باید نوع‌ها را مشخص کند.", "Ellipsis (...): va_list/va_start/va_arg/va_end چرخهٔ خواندن آرگومان‌ها را مدیریت می‌کنند و va_copy برای کپی وضعیت لازم است.", "کاربرد عملی: می‌توانید تابع جمع متغیرپارامتر بنویسید، ماکروی لاگ بسازید و قالب چاپی سفارشی طراحی کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"ellipsis lets a function accept additional arguments\\n\");\n    return 0;\n}",
        "ellipsis lets a function accept additional arguments",
        "در تابع variadic باید تعداد یا نوع آرگومان‌ها را از قبل بدانید؛ در غیر این صورت va_arg نوع اشتباه می‌خواند.",
        "c");

    add(661,
        "stdarg.h",
        "در این درس «stdarg.h» را بررسی می‌کنیم؛ این درس تابع‌های متغیرپارامتر، stdarg.h و اصول طراحی رابط‌های variadic ایمن را توضیح می‌دهد.",
        ["stdarg.h: تابع variadic با `...` پارامترهای اضافی می‌گیرد و حداقل یک پارامتر نام‌دار یا قالب باید نوع‌ها را مشخص کند.", "stdarg.h: va_list/va_start/va_arg/va_end چرخهٔ خواندن آرگومان‌ها را مدیریت می‌کنند و va_copy برای کپی وضعیت لازم است.", "کاربرد عملی: می‌توانید تابع جمع متغیرپارامتر بنویسید، ماکروی لاگ بسازید و قالب چاپی سفارشی طراحی کنید."],
        "#include <stdarg.h>\n#include <stdio.h>\nint count_args(int n, ...) {\n    va_list ap;\n    va_start(ap, n);\n    int count = 0;\n    for (int i = 0; i < n; i++) { (void)va_arg(ap, int); count++; }\n    va_end(ap);\n    return count;\n}\nint main(void) {\n    printf(\"stdarg counted %d\\n\", count_args(4, 1, 2, 3, 4));\n    return 0;\n}",
        "stdarg counted 4",
        "در تابع variadic باید تعداد یا نوع آرگومان‌ها را از قبل بدانید؛ در غیر این صورت va_arg نوع اشتباه می‌خواند.",
        "c");

    add(662,
        "va_list",
        "در این درس «va_list» را بررسی می‌کنیم؛ این درس تابع‌های متغیرپارامتر، stdarg.h و اصول طراحی رابط‌های variadic ایمن را توضیح می‌دهد.",
        ["va_list: تابع variadic با `...` پارامترهای اضافی می‌گیرد و حداقل یک پارامتر نام‌دار یا قالب باید نوع‌ها را مشخص کند.", "va_list: va_list/va_start/va_arg/va_end چرخهٔ خواندن آرگومان‌ها را مدیریت می‌کنند و va_copy برای کپی وضعیت لازم است.", "کاربرد عملی: می‌توانید تابع جمع متغیرپارامتر بنویسید، ماکروی لاگ بسازید و قالب چاپی سفارشی طراحی کنید."],
        "#include <stdarg.h>\n#include <stdio.h>\nint first_arg(int n, ...) {\n    va_list list;\n    va_start(list, n);\n    int value = va_arg(list, int);\n    va_end(list);\n    return value + n;\n}\nint main(void) {\n    printf(\"va_list used: %d\\n\", first_arg(1, 5));\n    return 0;\n}",
        "va_list used: 6",
        "در تابع variadic باید تعداد یا نوع آرگومان‌ها را از قبل بدانید؛ در غیر این صورت va_arg نوع اشتباه می‌خواند.",
        "c");

    add(663,
        "va_start()",
        "در این درس «va_start()» را بررسی می‌کنیم؛ این درس تابع‌های متغیرپارامتر، stdarg.h و اصول طراحی رابط‌های variadic ایمن را توضیح می‌دهد.",
        ["va_start(): تابع variadic با `...` پارامترهای اضافی می‌گیرد و حداقل یک پارامتر نام‌دار یا قالب باید نوع‌ها را مشخص کند.", "va_start(): va_list/va_start/va_arg/va_end چرخهٔ خواندن آرگومان‌ها را مدیریت می‌کنند و va_copy برای کپی وضعیت لازم است.", "کاربرد عملی: می‌توانید تابع جمع متغیرپارامتر بنویسید، ماکروی لاگ بسازید و قالب چاپی سفارشی طراحی کنید."],
        "#include <stdarg.h>\n#include <stdio.h>\nint sum2(int n, ...) {\n    va_list ap;\n    va_start(ap, n);\n    int total = 0;\n    while (n--) total += va_arg(ap, int);\n    va_end(ap);\n    return total;\n}\nint main(void) {\n    printf(\"va_start sum=%d\\n\", sum2(2, 7, 8));\n    return 0;\n}",
        "va_start sum=15",
        "در تابع variadic باید تعداد یا نوع آرگومان‌ها را از قبل بدانید؛ در غیر این صورت va_arg نوع اشتباه می‌خواند.",
        "c");

    add(664,
        "va_arg()",
        "در این درس «va_arg()» را بررسی می‌کنیم؛ این درس تابع‌های متغیرپارامتر، stdarg.h و اصول طراحی رابط‌های variadic ایمن را توضیح می‌دهد.",
        ["va_arg(): تابع variadic با `...` پارامترهای اضافی می‌گیرد و حداقل یک پارامتر نام‌دار یا قالب باید نوع‌ها را مشخص کند.", "va_arg(): va_list/va_start/va_arg/va_end چرخهٔ خواندن آرگومان‌ها را مدیریت می‌کنند و va_copy برای کپی وضعیت لازم است.", "کاربرد عملی: می‌توانید تابع جمع متغیرپارامتر بنویسید، ماکروی لاگ بسازید و قالب چاپی سفارشی طراحی کنید."],
        "#include <stdarg.h>\n#include <stdio.h>\ndouble average(int n, ...) {\n    va_list ap;\n    va_start(ap, n);\n    double total = 0;\n    for (int i = 0; i < n; i++) total += va_arg(ap, double);\n    va_end(ap);\n    return total / n;\n}\nint main(void) {\n    printf(\"va_arg double=%.1f\\n\", average(2, 1.5, 2.5));\n    return 0;\n}",
        "va_arg double=2.0",
        "در تابع variadic باید تعداد یا نوع آرگومان‌ها را از قبل بدانید؛ در غیر این صورت va_arg نوع اشتباه می‌خواند.",
        "c");

    add(665,
        "va_copy()",
        "در این درس «va_copy()» را بررسی می‌کنیم؛ این درس تابع‌های متغیرپارامتر، stdarg.h و اصول طراحی رابط‌های variadic ایمن را توضیح می‌دهد.",
        ["va_copy(): تابع variadic با `...` پارامترهای اضافی می‌گیرد و حداقل یک پارامتر نام‌دار یا قالب باید نوع‌ها را مشخص کند.", "va_copy(): va_list/va_start/va_arg/va_end چرخهٔ خواندن آرگومان‌ها را مدیریت می‌کنند و va_copy برای کپی وضعیت لازم است.", "کاربرد عملی: می‌توانید تابع جمع متغیرپارامتر بنویسید، ماکروی لاگ بسازید و قالب چاپی سفارشی طراحی کنید."],
        "#include <stdarg.h>\n#include <stdio.h>\nint copy_sum(int n, ...) {\n    va_list ap, copy;\n    va_start(ap, n);\n    va_copy(copy, ap);\n    int first = va_arg(ap, int);\n    int second = va_arg(copy, int);\n    va_end(copy);\n    va_end(ap);\n    return first + second;\n}\nint main(void) {\n    printf(\"va_copy sum=%d\\n\", copy_sum(2, 9, 4));\n    return 0;\n}",
        "va_copy sum=13",
        "در تابع variadic باید تعداد یا نوع آرگومان‌ها را از قبل بدانید؛ در غیر این صورت va_arg نوع اشتباه می‌خواند.",
        "c");

    add(666,
        "va_end()",
        "در این درس «va_end()» را بررسی می‌کنیم؛ این درس تابع‌های متغیرپارامتر، stdarg.h و اصول طراحی رابط‌های variadic ایمن را توضیح می‌دهد.",
        ["va_end(): تابع variadic با `...` پارامترهای اضافی می‌گیرد و حداقل یک پارامتر نام‌دار یا قالب باید نوع‌ها را مشخص کند.", "va_end(): va_list/va_start/va_arg/va_end چرخهٔ خواندن آرگومان‌ها را مدیریت می‌کنند و va_copy برای کپی وضعیت لازم است.", "کاربرد عملی: می‌توانید تابع جمع متغیرپارامتر بنویسید، ماکروی لاگ بسازید و قالب چاپی سفارشی طراحی کنید."],
        "#include <stdarg.h>\n#include <stdio.h>\nvoid cleanup_example(int n, ...) {\n    va_list ap;\n    va_start(ap, n);\n    (void)va_arg(ap, int);\n    va_end(ap);\n}\nint main(void) {\n    cleanup_example(1, 99);\n    printf(\"va_end released arguments\\n\");\n    return 0;\n}",
        "va_end released arguments",
        "در تابع variadic باید تعداد یا نوع آرگومان‌ها را از قبل بدانید؛ در غیر این صورت va_arg نوع اشتباه می‌خواند.",
        "c");

    add(667,
        "Variadic Function Design",
        "در این درس «Variadic Function Design» را بررسی می‌کنیم؛ این درس تابع‌های متغیرپارامتر، stdarg.h و اصول طراحی رابط‌های variadic ایمن را توضیح می‌دهد.",
        ["Variadic Function Design: تابع variadic با `...` پارامترهای اضافی می‌گیرد و حداقل یک پارامتر نام‌دار یا قالب باید نوع‌ها را مشخص کند.", "Variadic Function Design: va_list/va_start/va_arg/va_end چرخهٔ خواندن آرگومان‌ها را مدیریت می‌کنند و va_copy برای کپی وضعیت لازم است.", "کاربرد عملی: می‌توانید تابع جمع متغیرپارامتر بنویسید، ماکروی لاگ بسازید و قالب چاپی سفارشی طراحی کنید."],
        "#include <stdarg.h>\n#include <stdio.h>\nvoid print_ints(const char *label, int count, ...) {\n    va_list ap;\n    va_start(ap, count);\n    printf(\"%s:\", label);\n    for (int i = 0; i < count; i++) printf(\" %d\", va_arg(ap, int));\n    printf(\"\\n\");\n    va_end(ap);\n}\nint main(void) {\n    print_ints(\"numbers\", 3, 2, 4, 6);\n    return 0;\n}",
        "numbers: 2 4 6",
        "در تابع variadic باید تعداد یا نوع آرگومان‌ها را از قبل بدانید؛ در غیر این صورت va_arg نوع اشتباه می‌خواند.",
        "c");

    add(668,
        "Variadic Macros",
        "در این درس «Variadic Macros» را بررسی می‌کنیم؛ این درس تابع‌های متغیرپارامتر، stdarg.h و اصول طراحی رابط‌های variadic ایمن را توضیح می‌دهد.",
        ["Variadic Macros: تابع variadic با `...` پارامترهای اضافی می‌گیرد و حداقل یک پارامتر نام‌دار یا قالب باید نوع‌ها را مشخص کند.", "Variadic Macros: va_list/va_start/va_arg/va_end چرخهٔ خواندن آرگومان‌ها را مدیریت می‌کنند و va_copy برای کپی وضعیت لازم است.", "کاربرد عملی: می‌توانید تابع جمع متغیرپارامتر بنویسید، ماکروی لاگ بسازید و قالب چاپی سفارشی طراحی کنید."],
        "#include <stdio.h>\n#define SHOW_ARGS(fmt, ...) printf(\"fmt=\" fmt \"\\n\", __VA_ARGS__)\nint main(void) {\n    SHOW_ARGS(\"%d+%d\", 2, 3);\n    return 0;\n}",
        "fmt=2+3",
        "در تابع variadic باید تعداد یا نوع آرگومان‌ها را از قبل بدانید؛ در غیر این صورت va_arg نوع اشتباه می‌خواند.",
        "c");

    add(669,
        "Type Safety in Variadic Interfaces",
        "در این درس «Type Safety in Variadic Interfaces» را بررسی می‌کنیم؛ این درس تابع‌های متغیرپارامتر، stdarg.h و اصول طراحی رابط‌های variadic ایمن را توضیح می‌دهد.",
        ["Type Safety in Variadic Interfaces: تابع variadic با `...` پارامترهای اضافی می‌گیرد و حداقل یک پارامتر نام‌دار یا قالب باید نوع‌ها را مشخص کند.", "Type Safety in Variadic Interfaces: va_list/va_start/va_arg/va_end چرخهٔ خواندن آرگومان‌ها را مدیریت می‌کنند و va_copy برای کپی وضعیت لازم است.", "کاربرد عملی: می‌توانید تابع جمع متغیرپارامتر بنویسید، ماکروی لاگ بسازید و قالب چاپی سفارشی طراحی کنید."],
        "#include <stdarg.h>\n#include <stdio.h>\nvoid log_int(int value, ...) {\n    va_list ap;\n    va_start(ap, value);\n    int extra = va_arg(ap, int);\n    printf(\"typed values: %d %d\\n\", value, extra);\n    va_end(ap);\n}\nint main(void) {\n    log_int(1, 2);\n    return 0;\n}",
        "typed values: 1 2",
        "در تابع variadic باید تعداد یا نوع آرگومان‌ها را از قبل بدانید؛ در غیر این صورت va_arg نوع اشتباه می‌خواند.",
        "c");

    add(670,
        "Formatted Variadic I/O",
        "در این درس «Formatted Variadic I/O» را بررسی می‌کنیم؛ این درس تابع‌های متغیرپارامتر، stdarg.h و اصول طراحی رابط‌های variadic ایمن را توضیح می‌دهد.",
        ["Formatted Variadic I/O: تابع variadic با `...` پارامترهای اضافی می‌گیرد و حداقل یک پارامتر نام‌دار یا قالب باید نوع‌ها را مشخص کند.", "Formatted Variadic I/O: va_list/va_start/va_arg/va_end چرخهٔ خواندن آرگومان‌ها را مدیریت می‌کنند و va_copy برای کپی وضعیت لازم است.", "کاربرد عملی: می‌توانید تابع جمع متغیرپارامتر بنویسید، ماکروی لاگ بسازید و قالب چاپی سفارشی طراحی کنید."],
        "#include <stdarg.h>\n#include <stdio.h>\nvoid my_print(const char *fmt, ...) {\n    va_list ap;\n    va_start(ap, fmt);\n    vprintf(fmt, ap);\n    va_end(ap);\n}\nint main(void) {\n    my_print(\"formatted %d %s\\n\", 5, \"args\");\n    return 0;\n}",
        "formatted 5 args",
        "در تابع variadic باید تعداد یا نوع آرگومان‌ها را از قبل بدانید؛ در غیر این صورت va_arg نوع اشتباه می‌خواند.",
        "c");

})();
