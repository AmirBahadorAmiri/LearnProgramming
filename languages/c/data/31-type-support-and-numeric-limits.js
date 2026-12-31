(function () {
    const add = cGroup("31. Type Support and Numeric Limits");

    add(639,
        "stddef.h",
        "در این درس «stddef.h» را بررسی می‌کنیم؛ این درس سرآیندهای پشتیبانی نوع و محدودیت‌های عددی مانند stdint.h، limits.h و float.h را معرفی می‌کند.",
        ["stddef.h: stddef.h نوع‌های size_t، ptrdiff_t، wchar_t، NULL و ماکروی offsetof را تعریف می‌کند.", "stddef.h: stdint.h نوع‌های دقیق، کمینه و سریع با عرض مشخص و limits.h/float.h محدوده‌های نوع‌ها را فراهم می‌کنند.", "کاربرد عملی: می‌توانید نوع صحیح برای اندازه و عدد صحیح با عرض مشخص انتخاب کنید و محدوده‌ها را در زمان کامپایل بررسی نمایید."],
        "#include <stdio.h>\n#include <stddef.h>\n\nint main(void)\n{\n    size_t n = 5;\n    printf(\"stddef.h basics: %zu\\n\", n);\n    return 0;\n}",
        "stddef.h basics: 5",
        "برای چاپ نوع‌های stdint از ماکروهای PRI و SCN در inttypes.h استفاده کنید نه %d یا %ld نادرست.",
        "c");

    add(640,
        "size_t",
        "در این درس «size_t» را بررسی می‌کنیم؛ این درس سرآیندهای پشتیبانی نوع و محدودیت‌های عددی مانند stdint.h، limits.h و float.h را معرفی می‌کند.",
        ["size_t: stddef.h نوع‌های size_t، ptrdiff_t، wchar_t، NULL و ماکروی offsetof را تعریف می‌کند.", "size_t: stdint.h نوع‌های دقیق، کمینه و سریع با عرض مشخص و limits.h/float.h محدوده‌های نوع‌ها را فراهم می‌کنند.", "کاربرد عملی: می‌توانید نوع صحیح برای اندازه و عدد صحیح با عرض مشخص انتخاب کنید و محدوده‌ها را در زمان کامپایل بررسی نمایید."],
        "#include <stdio.h>\n#include <stddef.h>\n\nint main(void)\n{\n    printf(\"size_t bytes for int: %zu\\n\", sizeof(int));\n    return 0;\n}",
        "size_t bytes for int: 4",
        "برای چاپ نوع‌های stdint از ماکروهای PRI و SCN در inttypes.h استفاده کنید نه %d یا %ld نادرست.",
        "c");

    add(641,
        "ptrdiff_t",
        "در این درس «ptrdiff_t» را بررسی می‌کنیم؛ این درس سرآیندهای پشتیبانی نوع و محدودیت‌های عددی مانند stdint.h، limits.h و float.h را معرفی می‌کند.",
        ["ptrdiff_t: stddef.h نوع‌های size_t، ptrdiff_t، wchar_t، NULL و ماکروی offsetof را تعریف می‌کند.", "ptrdiff_t: stdint.h نوع‌های دقیق، کمینه و سریع با عرض مشخص و limits.h/float.h محدوده‌های نوع‌ها را فراهم می‌کنند.", "کاربرد عملی: می‌توانید نوع صحیح برای اندازه و عدد صحیح با عرض مشخص انتخاب کنید و محدوده‌ها را در زمان کامپایل بررسی نمایید."],
        "#include <stdio.h>\n#include <stddef.h>\n\nint main(void)\n{\n    int arr[5];\n    ptrdiff_t diff = &arr[4] - &arr[1];\n    printf(\"ptrdiff_t difference: %td\\n\", diff);\n    return 0;\n}",
        "ptrdiff_t difference: 3",
        "برای چاپ نوع‌های stdint از ماکروهای PRI و SCN در inttypes.h استفاده کنید نه %d یا %ld نادرست.",
        "c");

    add(642,
        "wchar_t",
        "در این درس «wchar_t» را بررسی می‌کنیم؛ این درس سرآیندهای پشتیبانی نوع و محدودیت‌های عددی مانند stdint.h، limits.h و float.h را معرفی می‌کند.",
        ["wchar_t: stddef.h نوع‌های size_t، ptrdiff_t، wchar_t، NULL و ماکروی offsetof را تعریف می‌کند.", "wchar_t: stdint.h نوع‌های دقیق، کمینه و سریع با عرض مشخص و limits.h/float.h محدوده‌های نوع‌ها را فراهم می‌کنند.", "کاربرد عملی: می‌توانید نوع صحیح برای اندازه و عدد صحیح با عرض مشخص انتخاب کنید و محدوده‌ها را در زمان کامپایل بررسی نمایید."],
        "#include <stdio.h>\n#include <stddef.h>\n\nint main(void)\n{\n    printf(\"wchar_t holds wide characters: %d\\n\", sizeof(wchar_t) >= 2);\n    return 0;\n}",
        "wchar_t holds wide characters: 1",
        "برای چاپ نوع‌های stdint از ماکروهای PRI و SCN در inttypes.h استفاده کنید نه %d یا %ld نادرست.",
        "c");

    add(643,
        "NULL",
        "در این درس «NULL» را بررسی می‌کنیم؛ این درس سرآیندهای پشتیبانی نوع و محدودیت‌های عددی مانند stdint.h، limits.h و float.h را معرفی می‌کند.",
        ["NULL: stddef.h نوع‌های size_t، ptrdiff_t، wchar_t، NULL و ماکروی offsetof را تعریف می‌کند.", "NULL: stdint.h نوع‌های دقیق، کمینه و سریع با عرض مشخص و limits.h/float.h محدوده‌های نوع‌ها را فراهم می‌کنند.", "کاربرد عملی: می‌توانید نوع صحیح برای اندازه و عدد صحیح با عرض مشخص انتخاب کنید و محدوده‌ها را در زمان کامپایل بررسی نمایید."],
        "#include <stdio.h>\n#include <stddef.h>\n\nint main(void)\n{\n    int *ptr = NULL;\n    printf(\"NULL pointer: %s\\n\", ptr == NULL ? \"null\" : \"not null\");\n    return 0;\n}",
        "NULL pointer: null",
        "برای چاپ نوع‌های stdint از ماکروهای PRI و SCN در inttypes.h استفاده کنید نه %d یا %ld نادرست.",
        "c");

    add(644,
        "offsetof()",
        "در این درس «offsetof()» را بررسی می‌کنیم؛ این درس سرآیندهای پشتیبانی نوع و محدودیت‌های عددی مانند stdint.h، limits.h و float.h را معرفی می‌کند.",
        ["offsetof(): stddef.h نوع‌های size_t، ptrdiff_t، wchar_t، NULL و ماکروی offsetof را تعریف می‌کند.", "offsetof(): stdint.h نوع‌های دقیق، کمینه و سریع با عرض مشخص و limits.h/float.h محدوده‌های نوع‌ها را فراهم می‌کنند.", "کاربرد عملی: می‌توانید نوع صحیح برای اندازه و عدد صحیح با عرض مشخص انتخاب کنید و محدوده‌ها را در زمان کامپایل بررسی نمایید."],
        "#include <stdio.h>\n#include <stddef.h>\n\nint main(void)\n{\n    struct Example { int a; double b; char c; };\n    printf(\"offsetof b: %zu\\n\", offsetof(struct Example, b));\n    return 0;\n}",
        "offsetof b: 8",
        "برای چاپ نوع‌های stdint از ماکروهای PRI و SCN در inttypes.h استفاده کنید نه %d یا %ld نادرست.",
        "c");

    add(645,
        "stdint.h",
        "در این درس «stdint.h» را بررسی می‌کنیم؛ این درس سرآیندهای پشتیبانی نوع و محدودیت‌های عددی مانند stdint.h، limits.h و float.h را معرفی می‌کند.",
        ["stdint.h: stddef.h نوع‌های size_t، ptrdiff_t، wchar_t، NULL و ماکروی offsetof را تعریف می‌کند.", "stdint.h: stdint.h نوع‌های دقیق، کمینه و سریع با عرض مشخص و limits.h/float.h محدوده‌های نوع‌ها را فراهم می‌کنند.", "کاربرد عملی: می‌توانید نوع صحیح برای اندازه و عدد صحیح با عرض مشخص انتخاب کنید و محدوده‌ها را در زمان کامپایل بررسی نمایید."],
        "#include <stdio.h>\n#include <stdint.h>\n\nint main(void)\n{\n    printf(\"stdint.h defines exact-width integers\\n\");\n    return 0;\n}",
        "stdint.h defines exact-width integers",
        "برای چاپ نوع‌های stdint از ماکروهای PRI و SCN در inttypes.h استفاده کنید نه %d یا %ld نادرست.",
        "c");

    add(646,
        "Exact-Width Integer Types",
        "در این درس «Exact-Width Integer Types» را بررسی می‌کنیم؛ این درس سرآیندهای پشتیبانی نوع و محدودیت‌های عددی مانند stdint.h، limits.h و float.h را معرفی می‌کند.",
        ["Exact-Width Integer Types: stddef.h نوع‌های size_t، ptrdiff_t، wchar_t، NULL و ماکروی offsetof را تعریف می‌کند.", "Exact-Width Integer Types: stdint.h نوع‌های دقیق، کمینه و سریع با عرض مشخص و limits.h/float.h محدوده‌های نوع‌ها را فراهم می‌کنند.", "کاربرد عملی: می‌توانید نوع صحیح برای اندازه و عدد صحیح با عرض مشخص انتخاب کنید و محدوده‌ها را در زمان کامپایل بررسی نمایید."],
        "#include <stdio.h>\n#include <stdint.h>\n#include <inttypes.h>\n\nint main(void)\n{\n    int32_t value = -42;\n    uint64_t big = 42ULL;\n    printf(\"exact widths: %\" PRId32 \" %\" PRIu64 \"\\n\", value, big);\n    return 0;\n}",
        "exact widths: -42 42",
        "برای چاپ نوع‌های stdint از ماکروهای PRI و SCN در inttypes.h استفاده کنید نه %d یا %ld نادرست.",
        "c");

    add(647,
        "Least-Width Integer Types",
        "در این درس «Least-Width Integer Types» را بررسی می‌کنیم؛ این درس سرآیندهای پشتیبانی نوع و محدودیت‌های عددی مانند stdint.h، limits.h و float.h را معرفی می‌کند.",
        ["Least-Width Integer Types: stddef.h نوع‌های size_t، ptrdiff_t، wchar_t، NULL و ماکروی offsetof را تعریف می‌کند.", "Least-Width Integer Types: stdint.h نوع‌های دقیق، کمینه و سریع با عرض مشخص و limits.h/float.h محدوده‌های نوع‌ها را فراهم می‌کنند.", "کاربرد عملی: می‌توانید نوع صحیح برای اندازه و عدد صحیح با عرض مشخص انتخاب کنید و محدوده‌ها را در زمان کامپایل بررسی نمایید."],
        "#include <stdio.h>\n#include <stdint.h>\n\nint main(void)\n{\n    int_least16_t small = 1000;\n    printf(\"least-width value: %d\\n\", (int)small);\n    return 0;\n}",
        "least-width value: 1000",
        "برای چاپ نوع‌های stdint از ماکروهای PRI و SCN در inttypes.h استفاده کنید نه %d یا %ld نادرست.",
        "c");

    add(648,
        "Fastest-Width Integer Types",
        "در این درس «Fastest-Width Integer Types» را بررسی می‌کنیم؛ این درس سرآیندهای پشتیبانی نوع و محدودیت‌های عددی مانند stdint.h، limits.h و float.h را معرفی می‌کند.",
        ["Fastest-Width Integer Types: stddef.h نوع‌های size_t، ptrdiff_t، wchar_t، NULL و ماکروی offsetof را تعریف می‌کند.", "Fastest-Width Integer Types: stdint.h نوع‌های دقیق، کمینه و سریع با عرض مشخص و limits.h/float.h محدوده‌های نوع‌ها را فراهم می‌کنند.", "کاربرد عملی: می‌توانید نوع صحیح برای اندازه و عدد صحیح با عرض مشخص انتخاب کنید و محدوده‌ها را در زمان کامپایل بررسی نمایید."],
        "#include <stdio.h>\n#include <stdint.h>\n\nint main(void)\n{\n    int_fast32_t fast = 12345;\n    printf(\"fast-width value: %d\\n\", (int)fast);\n    return 0;\n}",
        "fast-width value: 12345",
        "برای چاپ نوع‌های stdint از ماکروهای PRI و SCN در inttypes.h استفاده کنید نه %d یا %ld نادرست.",
        "c");

    add(649,
        "intptr_t and uintptr_t",
        "در این درس «intptr_t and uintptr_t» را بررسی می‌کنیم؛ این درس سرآیندهای پشتیبانی نوع و محدودیت‌های عددی مانند stdint.h، limits.h و float.h را معرفی می‌کند.",
        ["intptr_t and uintptr_t: stddef.h نوع‌های size_t، ptrdiff_t، wchar_t، NULL و ماکروی offsetof را تعریف می‌کند.", "intptr_t and uintptr_t: stdint.h نوع‌های دقیق، کمینه و سریع با عرض مشخص و limits.h/float.h محدوده‌های نوع‌ها را فراهم می‌کنند.", "کاربرد عملی: می‌توانید نوع صحیح برای اندازه و عدد صحیح با عرض مشخص انتخاب کنید و محدوده‌ها را در زمان کامپایل بررسی نمایید."],
        "#include <stdio.h>\n#include <stdint.h>\n\nint main(void)\n{\n    int value = 5;\n    intptr_t address = (intptr_t)&value;\n    uintptr_t uaddress = (uintptr_t)&value;\n    printf(\"pointer fits intptr_t: %d\\n\", address != 0 && uaddress != 0);\n    return 0;\n}",
        "pointer fits intptr_t: 1",
        "برای چاپ نوع‌های stdint از ماکروهای PRI و SCN در inttypes.h استفاده کنید نه %d یا %ld نادرست.",
        "c");

    add(650,
        "inttypes.h",
        "در این درس «inttypes.h» را بررسی می‌کنیم؛ این درس سرآیندهای پشتیبانی نوع و محدودیت‌های عددی مانند stdint.h، limits.h و float.h را معرفی می‌کند.",
        ["inttypes.h: stddef.h نوع‌های size_t، ptrdiff_t، wchar_t، NULL و ماکروی offsetof را تعریف می‌کند.", "inttypes.h: stdint.h نوع‌های دقیق، کمینه و سریع با عرض مشخص و limits.h/float.h محدوده‌های نوع‌ها را فراهم می‌کنند.", "کاربرد عملی: می‌توانید نوع صحیح برای اندازه و عدد صحیح با عرض مشخص انتخاب کنید و محدوده‌ها را در زمان کامپایل بررسی نمایید."],
        "#include <stdio.h>\n#include <inttypes.h>\n\nint main(void)\n{\n    uint32_t value = 4000000000u;\n    printf(\"inttypes: %\" PRIu32 \"\\n\", value);\n    return 0;\n}",
        "inttypes: 4000000000",
        "برای چاپ نوع‌های stdint از ماکروهای PRI و SCN در inttypes.h استفاده کنید نه %d یا %ld نادرست.",
        "c");

    add(651,
        "PRI and SCN Format Macros",
        "در این درس «PRI and SCN Format Macros» را بررسی می‌کنیم؛ این درس سرآیندهای پشتیبانی نوع و محدودیت‌های عددی مانند stdint.h، limits.h و float.h را معرفی می‌کند.",
        ["PRI and SCN Format Macros: stddef.h نوع‌های size_t، ptrdiff_t، wchar_t، NULL و ماکروی offsetof را تعریف می‌کند.", "PRI and SCN Format Macros: stdint.h نوع‌های دقیق، کمینه و سریع با عرض مشخص و limits.h/float.h محدوده‌های نوع‌ها را فراهم می‌کنند.", "کاربرد عملی: می‌توانید نوع صحیح برای اندازه و عدد صحیح با عرض مشخص انتخاب کنید و محدوده‌ها را در زمان کامپایل بررسی نمایید."],
        "#include <stdio.h>\n#include <inttypes.h>\n\nint main(void)\n{\n    int64_t value = 9000000000LL;\n    printf(\"PRI macros: %\" PRId64 \"\\n\", value);\n    return 0;\n}",
        "PRI macros: 9000000000",
        "برای چاپ نوع‌های stdint از ماکروهای PRI و SCN در inttypes.h استفاده کنید نه %d یا %ld نادرست.",
        "c");

    add(652,
        "limits.h",
        "در این درس «limits.h» را بررسی می‌کنیم؛ این درس سرآیندهای پشتیبانی نوع و محدودیت‌های عددی مانند stdint.h، limits.h و float.h را معرفی می‌کند.",
        ["limits.h: stddef.h نوع‌های size_t، ptrdiff_t، wchar_t، NULL و ماکروی offsetof را تعریف می‌کند.", "limits.h: stdint.h نوع‌های دقیق، کمینه و سریع با عرض مشخص و limits.h/float.h محدوده‌های نوع‌ها را فراهم می‌کنند.", "کاربرد عملی: می‌توانید نوع صحیح برای اندازه و عدد صحیح با عرض مشخص انتخاب کنید و محدوده‌ها را در زمان کامپایل بررسی نمایید."],
        "#include <stdio.h>\n#include <limits.h>\n\nint main(void)\n{\n    printf(\"limits.h INT_MAX=%d\\n\", INT_MAX);\n    return 0;\n}",
        "limits.h INT_MAX=2147483647",
        "برای چاپ نوع‌های stdint از ماکروهای PRI و SCN در inttypes.h استفاده کنید نه %d یا %ld نادرست.",
        "c");

    add(653,
        "float.h",
        "در این درس «float.h» را بررسی می‌کنیم؛ این درس سرآیندهای پشتیبانی نوع و محدودیت‌های عددی مانند stdint.h، limits.h و float.h را معرفی می‌کند.",
        ["float.h: stddef.h نوع‌های size_t، ptrdiff_t، wchar_t، NULL و ماکروی offsetof را تعریف می‌کند.", "float.h: stdint.h نوع‌های دقیق، کمینه و سریع با عرض مشخص و limits.h/float.h محدوده‌های نوع‌ها را فراهم می‌کنند.", "کاربرد عملی: می‌توانید نوع صحیح برای اندازه و عدد صحیح با عرض مشخص انتخاب کنید و محدوده‌ها را در زمان کامپایل بررسی نمایید."],
        "#include <stdio.h>\n#include <float.h>\n\nint main(void)\n{\n    printf(\"float.h DBL_DIG=%d\\n\", DBL_DIG);\n    return 0;\n}",
        "float.h DBL_DIG=15",
        "برای چاپ نوع‌های stdint از ماکروهای PRI و SCN در inttypes.h استفاده کنید نه %d یا %ld نادرست.",
        "c");

    add(654,
        "CHAR_BIT",
        "در این درس «CHAR_BIT» را بررسی می‌کنیم؛ این درس سرآیندهای پشتیبانی نوع و محدودیت‌های عددی مانند stdint.h، limits.h و float.h را معرفی می‌کند.",
        ["CHAR_BIT: stddef.h نوع‌های size_t، ptrdiff_t، wchar_t، NULL و ماکروی offsetof را تعریف می‌کند.", "CHAR_BIT: stdint.h نوع‌های دقیق، کمینه و سریع با عرض مشخص و limits.h/float.h محدوده‌های نوع‌ها را فراهم می‌کنند.", "کاربرد عملی: می‌توانید نوع صحیح برای اندازه و عدد صحیح با عرض مشخص انتخاب کنید و محدوده‌ها را در زمان کامپایل بررسی نمایید."],
        "#include <stdio.h>\n#include <limits.h>\n\nint main(void)\n{\n    printf(\"CHAR_BIT=%d\\n\", CHAR_BIT);\n    return 0;\n}",
        "CHAR_BIT=8",
        "برای چاپ نوع‌های stdint از ماکروهای PRI و SCN در inttypes.h استفاده کنید نه %d یا %ld نادرست.",
        "c");

    add(655,
        "Integer Limits",
        "در این درس «Integer Limits» را بررسی می‌کنیم؛ این درس سرآیندهای پشتیبانی نوع و محدودیت‌های عددی مانند stdint.h، limits.h و float.h را معرفی می‌کند.",
        ["Integer Limits: stddef.h نوع‌های size_t، ptrdiff_t، wchar_t، NULL و ماکروی offsetof را تعریف می‌کند.", "Integer Limits: stdint.h نوع‌های دقیق، کمینه و سریع با عرض مشخص و limits.h/float.h محدوده‌های نوع‌ها را فراهم می‌کنند.", "کاربرد عملی: می‌توانید نوع صحیح برای اندازه و عدد صحیح با عرض مشخص انتخاب کنید و محدوده‌ها را در زمان کامپایل بررسی نمایید."],
        "#include <stdio.h>\n#include <limits.h>\n\nint main(void)\n{\n    printf(\"SCHAR_MIN=%d UCHAR_MAX=%d\\n\", SCHAR_MIN, UCHAR_MAX);\n    return 0;\n}",
        "SCHAR_MIN=-128 UCHAR_MAX=255",
        "برای چاپ نوع‌های stdint از ماکروهای PRI و SCN در inttypes.h استفاده کنید نه %d یا %ld نادرست.",
        "c");

    add(656,
        "Floating-Point Limits",
        "در این درس «Floating-Point Limits» را بررسی می‌کنیم؛ این درس سرآیندهای پشتیبانی نوع و محدودیت‌های عددی مانند stdint.h، limits.h و float.h را معرفی می‌کند.",
        ["Floating-Point Limits: stddef.h نوع‌های size_t، ptrdiff_t، wchar_t، NULL و ماکروی offsetof را تعریف می‌کند.", "Floating-Point Limits: stdint.h نوع‌های دقیق، کمینه و سریع با عرض مشخص و limits.h/float.h محدوده‌های نوع‌ها را فراهم می‌کنند.", "کاربرد عملی: می‌توانید نوع صحیح برای اندازه و عدد صحیح با عرض مشخص انتخاب کنید و محدوده‌ها را در زمان کامپایل بررسی نمایید."],
        "#include <stdio.h>\n#include <float.h>\n\nint main(void)\n{\n    printf(\"DBL_MAX=%.1e DBL_MIN=%.1e\\n\", DBL_MAX, DBL_MIN);\n    return 0;\n}",
        "DBL_MAX=1.8e+308 DBL_MIN=2.2e-308",
        "برای چاپ نوع‌های stdint از ماکروهای PRI و SCN در inttypes.h استفاده کنید نه %d یا %ld نادرست.",
        "c");

    add(657,
        "stdbool.h",
        "در این درس «stdbool.h» را بررسی می‌کنیم؛ این درس سرآیندهای پشتیبانی نوع و محدودیت‌های عددی مانند stdint.h، limits.h و float.h را معرفی می‌کند.",
        ["stdbool.h: stddef.h نوع‌های size_t، ptrdiff_t، wchar_t، NULL و ماکروی offsetof را تعریف می‌کند.", "stdbool.h: stdint.h نوع‌های دقیق، کمینه و سریع با عرض مشخص و limits.h/float.h محدوده‌های نوع‌ها را فراهم می‌کنند.", "کاربرد عملی: می‌توانید نوع صحیح برای اندازه و عدد صحیح با عرض مشخص انتخاب کنید و محدوده‌ها را در زمان کامپایل بررسی نمایید."],
        "#include <stdio.h>\n#include <stdbool.h>\n\nint main(void)\n{\n    bool enabled = true;\n    printf(\"stdbool: %d %d\\n\", enabled, false);\n    return 0;\n}",
        "stdbool: 1 0",
        "برای چاپ نوع‌های stdint از ماکروهای PRI و SCN در inttypes.h استفاده کنید نه %d یا %ld نادرست.",
        "c");

    add(658,
        "stdalign.h and C23 Changes",
        "در این درس «stdalign.h and C23 Changes» را بررسی می‌کنیم؛ این درس سرآیندهای پشتیبانی نوع و محدودیت‌های عددی مانند stdint.h، limits.h و float.h را معرفی می‌کند.",
        ["stdalign.h and C23 Changes: stddef.h نوع‌های size_t، ptrdiff_t، wchar_t، NULL و ماکروی offsetof را تعریف می‌کند.", "stdalign.h and C23 Changes: stdint.h نوع‌های دقیق، کمینه و سریع با عرض مشخص و limits.h/float.h محدوده‌های نوع‌ها را فراهم می‌کنند.", "کاربرد عملی: می‌توانید نوع صحیح برای اندازه و عدد صحیح با عرض مشخص انتخاب کنید و محدوده‌ها را در زمان کامپایل بررسی نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"C23 adds alignas and alignof keywords\\n\");\n    return 0;\n}",
        "C23 adds alignas and alignof keywords",
        "برای چاپ نوع‌های stdint از ماکروهای PRI و SCN در inttypes.h استفاده کنید نه %d یا %ld نادرست.",
        "c");

})();
