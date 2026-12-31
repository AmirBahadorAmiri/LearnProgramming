(function () {
    const add = cGroup("26. General Utilities: stdlib.h");

    add(537,
        "Introduction to stdlib.h",
        "در این درس «Introduction to stdlib.h» را بررسی می‌کنیم؛ این درس کتابخانهٔ stdlib.h شامل تبدیل عددی، مولد تصادفی، مرتب‌سازی، جست‌وجو و خروج برنامه را معرفی می‌کند.",
        ["Introduction to stdlib.h: توابع strtol و strtod تبدیل امن با گزارش خطا انجام می‌دهند، در حالی که atoi خطا را تشخیص نمی‌دهد.", "Introduction to stdlib.h: qsort و bsearch با تابع مقایسه کار می‌کنند و exit/atexit/abort چرخهٔ پایان برنامه را کنترل می‌کنند.", "کاربرد عملی: می‌توانید ورودی عددی را ایمن تبدیل کنید، آرایه را مرتب و جست‌وجو کنید و پایان برنامه را مدیریت نمایید."],
        "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void)\n{\n    printf(\"stdlib.h provides utilities beyond core language\\n\");\n    return 0;\n}",
        "stdlib.h provides utilities beyond core language",
        "به جای atoi از strtol با بررسی endptr و errno استفاده کنید و مقدار برگشتی تخصیص حافظه را بررسی نمایید.",
        "c");

    add(538,
        "atoi() and Safer Numeric Conversion",
        "در این درس «atoi() and Safer Numeric Conversion» را بررسی می‌کنیم؛ این درس کتابخانهٔ stdlib.h شامل تبدیل عددی، مولد تصادفی، مرتب‌سازی، جست‌وجو و خروج برنامه را معرفی می‌کند.",
        ["atoi() and Safer Numeric Conversion: توابع strtol و strtod تبدیل امن با گزارش خطا انجام می‌دهند، در حالی که atoi خطا را تشخیص نمی‌دهد.", "atoi() and Safer Numeric Conversion: qsort و bsearch با تابع مقایسه کار می‌کنند و exit/atexit/abort چرخهٔ پایان برنامه را کنترل می‌کنند.", "کاربرد عملی: می‌توانید ورودی عددی را ایمن تبدیل کنید، آرایه را مرتب و جست‌وجو کنید و پایان برنامه را مدیریت نمایید."],
        "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void)\n{\n    const char *text = \"123\";\n    int value = atoi(text);\n    printf(\"atoi result: %d\\n\", value);\n    return 0;\n}",
        "atoi result: 123",
        "به جای atoi از strtol با بررسی endptr و errno استفاده کنید و مقدار برگشتی تخصیص حافظه را بررسی نمایید.",
        "c");

    add(539,
        "strtol()",
        "در این درس «strtol()» را بررسی می‌کنیم؛ این درس کتابخانهٔ stdlib.h شامل تبدیل عددی، مولد تصادفی، مرتب‌سازی، جست‌وجو و خروج برنامه را معرفی می‌کند.",
        ["strtol(): توابع strtol و strtod تبدیل امن با گزارش خطا انجام می‌دهند، در حالی که atoi خطا را تشخیص نمی‌دهد.", "strtol(): qsort و bsearch با تابع مقایسه کار می‌کنند و exit/atexit/abort چرخهٔ پایان برنامه را کنترل می‌کنند.", "کاربرد عملی: می‌توانید ورودی عددی را ایمن تبدیل کنید، آرایه را مرتب و جست‌وجو کنید و پایان برنامه را مدیریت نمایید."],
        "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void)\n{\n    const char *text = \" 42abc\";\n    char *end = NULL;\n    long value = strtol(text, &end, 10);\n    printf(\"strtol=%ld rest=%s\\n\", value, end);\n    return 0;\n}",
        "strtol=42 rest=abc",
        "به جای atoi از strtol با بررسی endptr و errno استفاده کنید و مقدار برگشتی تخصیص حافظه را بررسی نمایید.",
        "c");

    add(540,
        "strtoul()",
        "در این درس «strtoul()» را بررسی می‌کنیم؛ این درس کتابخانهٔ stdlib.h شامل تبدیل عددی، مولد تصادفی، مرتب‌سازی، جست‌وجو و خروج برنامه را معرفی می‌کند.",
        ["strtoul(): توابع strtol و strtod تبدیل امن با گزارش خطا انجام می‌دهند، در حالی که atoi خطا را تشخیص نمی‌دهد.", "strtoul(): qsort و bsearch با تابع مقایسه کار می‌کنند و exit/atexit/abort چرخهٔ پایان برنامه را کنترل می‌کنند.", "کاربرد عملی: می‌توانید ورودی عددی را ایمن تبدیل کنید، آرایه را مرتب و جست‌وجو کنید و پایان برنامه را مدیریت نمایید."],
        "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void)\n{\n    const char *text = \"3000000000\";\n    char *end = NULL;\n    unsigned long value = strtoul(text, &end, 10);\n    printf(\"strtoul=%lu\\n\", value);\n    return 0;\n}",
        "strtoul=3000000000",
        "به جای atoi از strtol با بررسی endptr و errno استفاده کنید و مقدار برگشتی تخصیص حافظه را بررسی نمایید.",
        "c");

    add(541,
        "strtoll() and strtoull()",
        "در این درس «strtoll() and strtoull()» را بررسی می‌کنیم؛ این درس کتابخانهٔ stdlib.h شامل تبدیل عددی، مولد تصادفی، مرتب‌سازی، جست‌وجو و خروج برنامه را معرفی می‌کند.",
        ["strtoll() and strtoull(): توابع strtol و strtod تبدیل امن با گزارش خطا انجام می‌دهند، در حالی که atoi خطا را تشخیص نمی‌دهد.", "strtoll() and strtoull(): qsort و bsearch با تابع مقایسه کار می‌کنند و exit/atexit/abort چرخهٔ پایان برنامه را کنترل می‌کنند.", "کاربرد عملی: می‌توانید ورودی عددی را ایمن تبدیل کنید، آرایه را مرتب و جست‌وجو کنید و پایان برنامه را مدیریت نمایید."],
        "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void)\n{\n    const char *text = \"9000000000\";\n    long long value = strtoll(text, NULL, 10);\n    unsigned long long uv = strtoull(\"12345678901\", NULL, 10);\n    printf(\"strtoll=%lld strtoull=%llu\\n\", value, uv);\n    return 0;\n}",
        "strtoll=9000000000 strtoull=12345678901",
        "به جای atoi از strtol با بررسی endptr و errno استفاده کنید و مقدار برگشتی تخصیص حافظه را بررسی نمایید.",
        "c");

    add(542,
        "strtof()",
        "در این درس «strtof()» را بررسی می‌کنیم؛ این درس کتابخانهٔ stdlib.h شامل تبدیل عددی، مولد تصادفی، مرتب‌سازی، جست‌وجو و خروج برنامه را معرفی می‌کند.",
        ["strtof(): توابع strtol و strtod تبدیل امن با گزارش خطا انجام می‌دهند، در حالی که atoi خطا را تشخیص نمی‌دهد.", "strtof(): qsort و bsearch با تابع مقایسه کار می‌کنند و exit/atexit/abort چرخهٔ پایان برنامه را کنترل می‌کنند.", "کاربرد عملی: می‌توانید ورودی عددی را ایمن تبدیل کنید، آرایه را مرتب و جست‌وجو کنید و پایان برنامه را مدیریت نمایید."],
        "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void)\n{\n    char *end = NULL;\n    float value = strtof(\"2.5x\", &end);\n    printf(\"strtof=%.2f rest=%s\\n\", (double)value, end);\n    return 0;\n}",
        "strtof=2.50 rest=x",
        "به جای atoi از strtol با بررسی endptr و errno استفاده کنید و مقدار برگشتی تخصیص حافظه را بررسی نمایید.",
        "c");

    add(543,
        "strtod()",
        "در این درس «strtod()» را بررسی می‌کنیم؛ این درس کتابخانهٔ stdlib.h شامل تبدیل عددی، مولد تصادفی، مرتب‌سازی، جست‌وجو و خروج برنامه را معرفی می‌کند.",
        ["strtod(): توابع strtol و strtod تبدیل امن با گزارش خطا انجام می‌دهند، در حالی که atoi خطا را تشخیص نمی‌دهد.", "strtod(): qsort و bsearch با تابع مقایسه کار می‌کنند و exit/atexit/abort چرخهٔ پایان برنامه را کنترل می‌کنند.", "کاربرد عملی: می‌توانید ورودی عددی را ایمن تبدیل کنید، آرایه را مرتب و جست‌وجو کنید و پایان برنامه را مدیریت نمایید."],
        "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void)\n{\n    char *end = NULL;\n    double value = strtod(\"0.125\", &end);\n    printf(\"strtod=%.3f end=%s\\n\", value, *end ? end : \"end\");\n    return 0;\n}",
        "strtod=0.125 end=end",
        "به جای atoi از strtol با بررسی endptr و errno استفاده کنید و مقدار برگشتی تخصیص حافظه را بررسی نمایید.",
        "c");

    add(544,
        "strtold()",
        "در این درس «strtold()» را بررسی می‌کنیم؛ این درس کتابخانهٔ stdlib.h شامل تبدیل عددی، مولد تصادفی، مرتب‌سازی، جست‌وجو و خروج برنامه را معرفی می‌کند.",
        ["strtold(): توابع strtol و strtod تبدیل امن با گزارش خطا انجام می‌دهند، در حالی که atoi خطا را تشخیص نمی‌دهد.", "strtold(): qsort و bsearch با تابع مقایسه کار می‌کنند و exit/atexit/abort چرخهٔ پایان برنامه را کنترل می‌کنند.", "کاربرد عملی: می‌توانید ورودی عددی را ایمن تبدیل کنید، آرایه را مرتب و جست‌وجو کنید و پایان برنامه را مدیریت نمایید."],
        "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void)\n{\n    long double value = strtold(\"1.234567890123\", NULL);\n    printf(\"strtold=%.9Lf\\n\", value);\n    return 0;\n}",
        "strtold=1.234567890",
        "به جای atoi از strtol با بررسی endptr و errno استفاده کنید و مقدار برگشتی تخصیص حافظه را بررسی نمایید.",
        "c");

    add(545,
        "rand()",
        "در این درس «rand()» را بررسی می‌کنیم؛ این درس کتابخانهٔ stdlib.h شامل تبدیل عددی، مولد تصادفی، مرتب‌سازی، جست‌وجو و خروج برنامه را معرفی می‌کند.",
        ["rand(): توابع strtol و strtod تبدیل امن با گزارش خطا انجام می‌دهند، در حالی که atoi خطا را تشخیص نمی‌دهد.", "rand(): qsort و bsearch با تابع مقایسه کار می‌کنند و exit/atexit/abort چرخهٔ پایان برنامه را کنترل می‌کنند.", "کاربرد عملی: می‌توانید ورودی عددی را ایمن تبدیل کنید، آرایه را مرتب و جست‌وجو کنید و پایان برنامه را مدیریت نمایید."],
        "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void)\n{\n    srand(1);\n    int value = rand() % 100;\n    printf(\"rand is in range 0..99: %d\\n\", value >= 0 && value < 100);\n    return 0;\n}",
        "rand is in range 0..99: 1",
        "به جای atoi از strtol با بررسی endptr و errno استفاده کنید و مقدار برگشتی تخصیص حافظه را بررسی نمایید.",
        "c");

    add(546,
        "srand()",
        "در این درس «srand()» را بررسی می‌کنیم؛ این درس کتابخانهٔ stdlib.h شامل تبدیل عددی، مولد تصادفی، مرتب‌سازی، جست‌وجو و خروج برنامه را معرفی می‌کند.",
        ["srand(): توابع strtol و strtod تبدیل امن با گزارش خطا انجام می‌دهند، در حالی که atoi خطا را تشخیص نمی‌دهد.", "srand(): qsort و bsearch با تابع مقایسه کار می‌کنند و exit/atexit/abort چرخهٔ پایان برنامه را کنترل می‌کنند.", "کاربرد عملی: می‌توانید ورودی عددی را ایمن تبدیل کنید، آرایه را مرتب و جست‌وجو کنید و پایان برنامه را مدیریت نمایید."],
        "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void)\n{\n    srand((unsigned)1);\n    printf(\"srand seeded the generator\\n\");\n    return 0;\n}",
        "srand seeded the generator",
        "به جای atoi از strtol با بررسی endptr و errno استفاده کنید و مقدار برگشتی تخصیص حافظه را بررسی نمایید.",
        "c");

    add(547,
        "qsort()",
        "در این درس «qsort()» را بررسی می‌کنیم؛ این درس کتابخانهٔ stdlib.h شامل تبدیل عددی، مولد تصادفی، مرتب‌سازی، جست‌وجو و خروج برنامه را معرفی می‌کند.",
        ["qsort(): توابع strtol و strtod تبدیل امن با گزارش خطا انجام می‌دهند، در حالی که atoi خطا را تشخیص نمی‌دهد.", "qsort(): qsort و bsearch با تابع مقایسه کار می‌کنند و exit/atexit/abort چرخهٔ پایان برنامه را کنترل می‌کنند.", "کاربرد عملی: می‌توانید ورودی عددی را ایمن تبدیل کنید، آرایه را مرتب و جست‌وجو کنید و پایان برنامه را مدیریت نمایید."],
        "#include <stdio.h>\n#include <stdlib.h>\n\nint cmp(const void *a, const void *b) { return *(const int *)a - *(const int *)b; }\n\nint main(void)\n{\n    int values[5] = {5, 1, 4, 2, 3};\n    qsort(values, 5, sizeof values[0], cmp);\n    printf(\"qsort: %d %d %d %d %d\\n\", values[0], values[1], values[2], values[3], values[4]);\n    return 0;\n}",
        "qsort: 1 2 3 4 5",
        "به جای atoi از strtol با بررسی endptr و errno استفاده کنید و مقدار برگشتی تخصیص حافظه را بررسی نمایید.",
        "c");

    add(548,
        "bsearch()",
        "در این درس «bsearch()» را بررسی می‌کنیم؛ این درس کتابخانهٔ stdlib.h شامل تبدیل عددی، مولد تصادفی، مرتب‌سازی، جست‌وجو و خروج برنامه را معرفی می‌کند.",
        ["bsearch(): توابع strtol و strtod تبدیل امن با گزارش خطا انجام می‌دهند، در حالی که atoi خطا را تشخیص نمی‌دهد.", "bsearch(): qsort و bsearch با تابع مقایسه کار می‌کنند و exit/atexit/abort چرخهٔ پایان برنامه را کنترل می‌کنند.", "کاربرد عملی: می‌توانید ورودی عددی را ایمن تبدیل کنید، آرایه را مرتب و جست‌وجو کنید و پایان برنامه را مدیریت نمایید."],
        "#include <stdio.h>\n#include <stdlib.h>\n\nint cmp2(const void *a, const void *b) { return *(const int *)a - *(const int *)b; }\n\nint main(void)\n{\n    int values[5] = {1, 2, 3, 4, 5};\n    int key = 4;\n    int *found = bsearch(&key, values, 5, sizeof values[0], cmp2);\n    printf(\"bsearch found: %s\\n\", found ? \"yes\" : \"no\");\n    return 0;\n}",
        "bsearch found: yes",
        "به جای atoi از strtol با بررسی endptr و errno استفاده کنید و مقدار برگشتی تخصیص حافظه را بررسی نمایید.",
        "c");

    add(549,
        "abs() and labs()",
        "در این درس «abs() and labs()» را بررسی می‌کنیم؛ این درس کتابخانهٔ stdlib.h شامل تبدیل عددی، مولد تصادفی، مرتب‌سازی، جست‌وجو و خروج برنامه را معرفی می‌کند.",
        ["abs() and labs(): توابع strtol و strtod تبدیل امن با گزارش خطا انجام می‌دهند، در حالی که atoi خطا را تشخیص نمی‌دهد.", "abs() and labs(): qsort و bsearch با تابع مقایسه کار می‌کنند و exit/atexit/abort چرخهٔ پایان برنامه را کنترل می‌کنند.", "کاربرد عملی: می‌توانید ورودی عددی را ایمن تبدیل کنید، آرایه را مرتب و جست‌وجو کنید و پایان برنامه را مدیریت نمایید."],
        "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void)\n{\n    int n = -17;\n    long big = -900000L;\n    printf(\"abs=%d labs=%ld\\n\", abs(n), labs(big));\n    return 0;\n}",
        "abs=17 labs=900000",
        "به جای atoi از strtol با بررسی endptr و errno استفاده کنید و مقدار برگشتی تخصیص حافظه را بررسی نمایید.",
        "c");

    add(550,
        "div() and ldiv()",
        "در این درس «div() and ldiv()» را بررسی می‌کنیم؛ این درس کتابخانهٔ stdlib.h شامل تبدیل عددی، مولد تصادفی، مرتب‌سازی، جست‌وجو و خروج برنامه را معرفی می‌کند.",
        ["div() and ldiv(): توابع strtol و strtod تبدیل امن با گزارش خطا انجام می‌دهند، در حالی که atoi خطا را تشخیص نمی‌دهد.", "div() and ldiv(): qsort و bsearch با تابع مقایسه کار می‌کنند و exit/atexit/abort چرخهٔ پایان برنامه را کنترل می‌کنند.", "کاربرد عملی: می‌توانید ورودی عددی را ایمن تبدیل کنید، آرایه را مرتب و جست‌وجو کنید و پایان برنامه را مدیریت نمایید."],
        "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void)\n{\n    div_t q = div(17, 5);\n    ldiv_t lq = ldiv(100000L, 7L);\n    printf(\"div q=%d r=%d; ldiv q=%ld r=%ld\\n\", q.quot, q.rem, lq.quot, lq.rem);\n    return 0;\n}",
        "div q=3 r=2; ldiv q=14285 r=5",
        "به جای atoi از strtol با بررسی endptr و errno استفاده کنید و مقدار برگشتی تخصیص حافظه را بررسی نمایید.",
        "c");

    add(551,
        "system()",
        "در این درس «system()» را بررسی می‌کنیم؛ این درس کتابخانهٔ stdlib.h شامل تبدیل عددی، مولد تصادفی، مرتب‌سازی، جست‌وجو و خروج برنامه را معرفی می‌کند.",
        ["system(): توابع strtol و strtod تبدیل امن با گزارش خطا انجام می‌دهند، در حالی که atoi خطا را تشخیص نمی‌دهد.", "system(): qsort و bsearch با تابع مقایسه کار می‌کنند و exit/atexit/abort چرخهٔ پایان برنامه را کنترل می‌کنند.", "کاربرد عملی: می‌توانید ورودی عددی را ایمن تبدیل کنید، آرایه را مرتب و جست‌وجو کنید و پایان برنامه را مدیریت نمایید."],
        "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void)\n{\n    int rc = system(NULL);\n    printf(\"system available: %s\\n\", rc != 0 ? \"yes\" : \"no\");\n    return 0;\n}",
        "system available: yes",
        "به جای atoi از strtol با بررسی endptr و errno استفاده کنید و مقدار برگشتی تخصیص حافظه را بررسی نمایید.",
        "c");

    add(552,
        "getenv()",
        "در این درس «getenv()» را بررسی می‌کنیم؛ این درس کتابخانهٔ stdlib.h شامل تبدیل عددی، مولد تصادفی، مرتب‌سازی، جست‌وجو و خروج برنامه را معرفی می‌کند.",
        ["getenv(): توابع strtol و strtod تبدیل امن با گزارش خطا انجام می‌دهند، در حالی که atoi خطا را تشخیص نمی‌دهد.", "getenv(): qsort و bsearch با تابع مقایسه کار می‌کنند و exit/atexit/abort چرخهٔ پایان برنامه را کنترل می‌کنند.", "کاربرد عملی: می‌توانید ورودی عددی را ایمن تبدیل کنید، آرایه را مرتب و جست‌وجو کنید و پایان برنامه را مدیریت نمایید."],
        "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void)\n{\n    const char *path = getenv(\"PATH\");\n    printf(\"PATH is %s\\n\", path ? \"set\" : \"unset\");\n    return 0;\n}",
        "PATH is set",
        "به جای atoi از strtol با بررسی endptr و errno استفاده کنید و مقدار برگشتی تخصیص حافظه را بررسی نمایید.",
        "c");

    add(553,
        "exit()",
        "در این درس «exit()» را بررسی می‌کنیم؛ این درس کتابخانهٔ stdlib.h شامل تبدیل عددی، مولد تصادفی، مرتب‌سازی، جست‌وجو و خروج برنامه را معرفی می‌کند.",
        ["exit(): توابع strtol و strtod تبدیل امن با گزارش خطا انجام می‌دهند، در حالی که atoi خطا را تشخیص نمی‌دهد.", "exit(): qsort و bsearch با تابع مقایسه کار می‌کنند و exit/atexit/abort چرخهٔ پایان برنامه را کنترل می‌کنند.", "کاربرد عملی: می‌توانید ورودی عددی را ایمن تبدیل کنید، آرایه را مرتب و جست‌وجو کنید و پایان برنامه را مدیریت نمایید."],
        "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void)\n{\n    printf(\"exit terminates the process and flushes streams\\n\");\n    exit(0);\n    return 0;\n}",
        "exit terminates the process and flushes streams",
        "به جای atoi از strtol با بررسی endptr و errno استفاده کنید و مقدار برگشتی تخصیص حافظه را بررسی نمایید.",
        "c");

    add(554,
        "quick_exit()",
        "در این درس «quick_exit()» را بررسی می‌کنیم؛ این درس کتابخانهٔ stdlib.h شامل تبدیل عددی، مولد تصادفی، مرتب‌سازی، جست‌وجو و خروج برنامه را معرفی می‌کند.",
        ["quick_exit(): توابع strtol و strtod تبدیل امن با گزارش خطا انجام می‌دهند، در حالی که atoi خطا را تشخیص نمی‌دهد.", "quick_exit(): qsort و bsearch با تابع مقایسه کار می‌کنند و exit/atexit/abort چرخهٔ پایان برنامه را کنترل می‌کنند.", "کاربرد عملی: می‌توانید ورودی عددی را ایمن تبدیل کنید، آرایه را مرتب و جست‌وجو کنید و پایان برنامه را مدیریت نمایید."],
        "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void)\n{\n    printf(\"quick_exit skips atexit handlers\\n\");\n    quick_exit(0);\n    return 0;\n}",
        "quick_exit skips atexit handlers",
        "به جای atoi از strtol با بررسی endptr و errno استفاده کنید و مقدار برگشتی تخصیص حافظه را بررسی نمایید.",
        "c");

    add(555,
        "abort()",
        "در این درس «abort()» را بررسی می‌کنیم؛ این درس کتابخانهٔ stdlib.h شامل تبدیل عددی، مولد تصادفی، مرتب‌سازی، جست‌وجو و خروج برنامه را معرفی می‌کند.",
        ["abort(): توابع strtol و strtod تبدیل امن با گزارش خطا انجام می‌دهند، در حالی که atoi خطا را تشخیص نمی‌دهد.", "abort(): qsort و bsearch با تابع مقایسه کار می‌کنند و exit/atexit/abort چرخهٔ پایان برنامه را کنترل می‌کنند.", "کاربرد عملی: می‌توانید ورودی عددی را ایمن تبدیل کنید، آرایه را مرتب و جست‌وجو کنید و پایان برنامه را مدیریت نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"abort raises abnormal termination without flushing guarantee\\n\");\n    return 0;\n    return 0;\n}",
        "abort raises abnormal termination without flushing guarantee",
        "به جای atoi از strtol با بررسی endptr و errno استفاده کنید و مقدار برگشتی تخصیص حافظه را بررسی نمایید.",
        "c");

    add(556,
        "atexit()",
        "در این درس «atexit()» را بررسی می‌کنیم؛ این درس کتابخانهٔ stdlib.h شامل تبدیل عددی، مولد تصادفی، مرتب‌سازی، جست‌وجو و خروج برنامه را معرفی می‌کند.",
        ["atexit(): توابع strtol و strtod تبدیل امن با گزارش خطا انجام می‌دهند، در حالی که atoi خطا را تشخیص نمی‌دهد.", "atexit(): qsort و bsearch با تابع مقایسه کار می‌کنند و exit/atexit/abort چرخهٔ پایان برنامه را کنترل می‌کنند.", "کاربرد عملی: می‌توانید ورودی عددی را ایمن تبدیل کنید، آرایه را مرتب و جست‌وجو کنید و پایان برنامه را مدیریت نمایید."],
        "#include <stdio.h>\n#include <stdlib.h>\n\nint handler_called = 0;\nvoid on_exit_handler(void) { handler_called = 1; }\n\nint main(void)\n{\n    atexit(on_exit_handler);\n    printf(\"atexit registered; handler runs at normal exit\\n\");\n    return 0;\n}",
        "atexit registered; handler runs at normal exit",
        "به جای atoi از strtol با بررسی endptr و errno استفاده کنید و مقدار برگشتی تخصیص حافظه را بررسی نمایید.",
        "c");

    add(557,
        "aligned_alloc()",
        "در این درس «aligned_alloc()» را بررسی می‌کنیم؛ این درس کتابخانهٔ stdlib.h شامل تبدیل عددی، مولد تصادفی، مرتب‌سازی، جست‌وجو و خروج برنامه را معرفی می‌کند.",
        ["aligned_alloc(): توابع strtol و strtod تبدیل امن با گزارش خطا انجام می‌دهند، در حالی که atoi خطا را تشخیص نمی‌دهد.", "aligned_alloc(): qsort و bsearch با تابع مقایسه کار می‌کنند و exit/atexit/abort چرخهٔ پایان برنامه را کنترل می‌کنند.", "کاربرد عملی: می‌توانید ورودی عددی را ایمن تبدیل کنید، آرایه را مرتب و جست‌وجو کنید و پایان برنامه را مدیریت نمایید."],
        "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void)\n{\n    void *ptr = aligned_alloc(16, 32);\n    if (!ptr) return 1;\n    printf(\"aligned_alloc returned %s\\n\", (size_t)ptr % 16 == 0 ? \"aligned\" : \"misaligned\");\n    free(ptr);\n    return 0;\n}",
        "aligned_alloc returned aligned",
        "به جای atoi از strtol با بررسی endptr و errno استفاده کنید و مقدار برگشتی تخصیص حافظه را بررسی نمایید.",
        "c");

    add(558,
        "stdlib.h Memory Allocation Functions",
        "در این درس «stdlib.h Memory Allocation Functions» را بررسی می‌کنیم؛ این درس کتابخانهٔ stdlib.h شامل تبدیل عددی، مولد تصادفی، مرتب‌سازی، جست‌وجو و خروج برنامه را معرفی می‌کند.",
        ["stdlib.h Memory Allocation Functions: توابع strtol و strtod تبدیل امن با گزارش خطا انجام می‌دهند، در حالی که atoi خطا را تشخیص نمی‌دهد.", "stdlib.h Memory Allocation Functions: qsort و bsearch با تابع مقایسه کار می‌کنند و exit/atexit/abort چرخهٔ پایان برنامه را کنترل می‌کنند.", "کاربرد عملی: می‌توانید ورودی عددی را ایمن تبدیل کنید، آرایه را مرتب و جست‌وجو کنید و پایان برنامه را مدیریت نمایید."],
        "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void)\n{\n    int *values = calloc(3, sizeof *values);\n    if (!values) return 1;\n    values[1] = 9;\n    printf(\"calloc and free: %d\\n\", values[1]);\n    free(values);\n    return 0;\n}",
        "calloc and free: 9",
        "به جای atoi از strtol با بررسی endptr و errno استفاده کنید و مقدار برگشتی تخصیص حافظه را بررسی نمایید.",
        "c");

    add(559,
        "stdlib.h Best Practices",
        "در این درس «stdlib.h Best Practices» را بررسی می‌کنیم؛ این درس کتابخانهٔ stdlib.h شامل تبدیل عددی، مولد تصادفی، مرتب‌سازی، جست‌وجو و خروج برنامه را معرفی می‌کند.",
        ["stdlib.h Best Practices: توابع strtol و strtod تبدیل امن با گزارش خطا انجام می‌دهند، در حالی که atoi خطا را تشخیص نمی‌دهد.", "stdlib.h Best Practices: qsort و bsearch با تابع مقایسه کار می‌کنند و exit/atexit/abort چرخهٔ پایان برنامه را کنترل می‌کنند.", "کاربرد عملی: می‌توانید ورودی عددی را ایمن تبدیل کنید، آرایه را مرتب و جست‌وجو کنید و پایان برنامه را مدیریت نمایید."],
        "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void)\n{\n    const char *text = \"99\";\n    char *end = NULL;\n    long value = strtol(text, &end, 10);\n    if (end != text && *end == '\\0') printf(\"validated numeric input: %ld\\n\", value);\n    return 0;\n}",
        "validated numeric input: 99",
        "به جای atoi از strtol با بررسی endptr و errno استفاده کنید و مقدار برگشتی تخصیص حافظه را بررسی نمایید.",
        "c");

})();
