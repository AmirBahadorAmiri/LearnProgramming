(function () {
    const add = cGroup("28. Character Handling: ctype.h and Locale");

    add(582,
        "Introduction to ctype.h",
        "در این درس «Introduction to ctype.h» را بررسی می‌کنیم؛ این درس توابع دسته‌بندی و تبدیل کاراکتر در ctype.h و مفاهیم locale را آموزش می‌دهد.",
        ["Introduction to ctype.h: توابع isalpha، isdigit، isspace و مانند آن روی مقدار unsigned char یا EOF عمل می‌کنند.", "Introduction to ctype.h: توابع tolower/toupper تبدیل کاراکتر را انجام می‌دهند و رفتار locale وابسته به تنظیم setlocale است.", "کاربرد عملی: می‌توانید ورودی کاراکتری را دسته‌بندی کنید، حروف را تبدیل کنید و پردازش متن را با locale هماهنگ نمایید."],
        "#include <stdio.h>\n#include <ctype.h>\n\nint main(void)\n{\n    printf(\"ctype.h classifies unsigned char values\\n\");\n    return 0;\n}",
        "ctype.h classifies unsigned char values",
        "آرگومان توابع ctype.h را به unsigned char تبدیل کنید تا برای کاراکترهای منفی رفتار نامعین رخ ندهد.",
        "c");

    add(583,
        "isalpha()",
        "در این درس «isalpha()» را بررسی می‌کنیم؛ این درس توابع دسته‌بندی و تبدیل کاراکتر در ctype.h و مفاهیم locale را آموزش می‌دهد.",
        ["isalpha(): توابع isalpha، isdigit، isspace و مانند آن روی مقدار unsigned char یا EOF عمل می‌کنند.", "isalpha(): توابع tolower/toupper تبدیل کاراکتر را انجام می‌دهند و رفتار locale وابسته به تنظیم setlocale است.", "کاربرد عملی: می‌توانید ورودی کاراکتری را دسته‌بندی کنید، حروف را تبدیل کنید و پردازش متن را با locale هماهنگ نمایید."],
        "#include <stdio.h>\n#include <ctype.h>\n\nint main(void)\n{\n    printf(\"isalpha A: %d\\n\", isalpha((unsigned char)'A') != 0);\n    return 0;\n}",
        "isalpha A: 1",
        "آرگومان توابع ctype.h را به unsigned char تبدیل کنید تا برای کاراکترهای منفی رفتار نامعین رخ ندهد.",
        "c");

    add(584,
        "isdigit()",
        "در این درس «isdigit()» را بررسی می‌کنیم؛ این درس توابع دسته‌بندی و تبدیل کاراکتر در ctype.h و مفاهیم locale را آموزش می‌دهد.",
        ["isdigit(): توابع isalpha، isdigit، isspace و مانند آن روی مقدار unsigned char یا EOF عمل می‌کنند.", "isdigit(): توابع tolower/toupper تبدیل کاراکتر را انجام می‌دهند و رفتار locale وابسته به تنظیم setlocale است.", "کاربرد عملی: می‌توانید ورودی کاراکتری را دسته‌بندی کنید، حروف را تبدیل کنید و پردازش متن را با locale هماهنگ نمایید."],
        "#include <stdio.h>\n#include <ctype.h>\n\nint main(void)\n{\n    printf(\"isdigit 7: %d\\n\", isdigit((unsigned char)'7') != 0);\n    return 0;\n}",
        "isdigit 7: 1",
        "آرگومان توابع ctype.h را به unsigned char تبدیل کنید تا برای کاراکترهای منفی رفتار نامعین رخ ندهد.",
        "c");

    add(585,
        "isalnum()",
        "در این درس «isalnum()» را بررسی می‌کنیم؛ این درس توابع دسته‌بندی و تبدیل کاراکتر در ctype.h و مفاهیم locale را آموزش می‌دهد.",
        ["isalnum(): توابع isalpha، isdigit، isspace و مانند آن روی مقدار unsigned char یا EOF عمل می‌کنند.", "isalnum(): توابع tolower/toupper تبدیل کاراکتر را انجام می‌دهند و رفتار locale وابسته به تنظیم setlocale است.", "کاربرد عملی: می‌توانید ورودی کاراکتری را دسته‌بندی کنید، حروف را تبدیل کنید و پردازش متن را با locale هماهنگ نمایید."],
        "#include <stdio.h>\n#include <ctype.h>\n\nint main(void)\n{\n    printf(\"isalnum z: %d\\n\", isalnum((unsigned char)'z') != 0);\n    return 0;\n}",
        "isalnum z: 1",
        "آرگومان توابع ctype.h را به unsigned char تبدیل کنید تا برای کاراکترهای منفی رفتار نامعین رخ ندهد.",
        "c");

    add(586,
        "islower()",
        "در این درس «islower()» را بررسی می‌کنیم؛ این درس توابع دسته‌بندی و تبدیل کاراکتر در ctype.h و مفاهیم locale را آموزش می‌دهد.",
        ["islower(): توابع isalpha، isdigit، isspace و مانند آن روی مقدار unsigned char یا EOF عمل می‌کنند.", "islower(): توابع tolower/toupper تبدیل کاراکتر را انجام می‌دهند و رفتار locale وابسته به تنظیم setlocale است.", "کاربرد عملی: می‌توانید ورودی کاراکتری را دسته‌بندی کنید، حروف را تبدیل کنید و پردازش متن را با locale هماهنگ نمایید."],
        "#include <stdio.h>\n#include <ctype.h>\n\nint main(void)\n{\n    printf(\"islower b: %d\\n\", islower((unsigned char)'b') != 0);\n    return 0;\n}",
        "islower b: 1",
        "آرگومان توابع ctype.h را به unsigned char تبدیل کنید تا برای کاراکترهای منفی رفتار نامعین رخ ندهد.",
        "c");

    add(587,
        "isupper()",
        "در این درس «isupper()» را بررسی می‌کنیم؛ این درس توابع دسته‌بندی و تبدیل کاراکتر در ctype.h و مفاهیم locale را آموزش می‌دهد.",
        ["isupper(): توابع isalpha، isdigit، isspace و مانند آن روی مقدار unsigned char یا EOF عمل می‌کنند.", "isupper(): توابع tolower/toupper تبدیل کاراکتر را انجام می‌دهند و رفتار locale وابسته به تنظیم setlocale است.", "کاربرد عملی: می‌توانید ورودی کاراکتری را دسته‌بندی کنید، حروف را تبدیل کنید و پردازش متن را با locale هماهنگ نمایید."],
        "#include <stdio.h>\n#include <ctype.h>\n\nint main(void)\n{\n    printf(\"isupper Z: %d\\n\", isupper((unsigned char)'Z') != 0);\n    return 0;\n}",
        "isupper Z: 1",
        "آرگومان توابع ctype.h را به unsigned char تبدیل کنید تا برای کاراکترهای منفی رفتار نامعین رخ ندهد.",
        "c");

    add(588,
        "isspace()",
        "در این درس «isspace()» را بررسی می‌کنیم؛ این درس توابع دسته‌بندی و تبدیل کاراکتر در ctype.h و مفاهیم locale را آموزش می‌دهد.",
        ["isspace(): توابع isalpha، isdigit، isspace و مانند آن روی مقدار unsigned char یا EOF عمل می‌کنند.", "isspace(): توابع tolower/toupper تبدیل کاراکتر را انجام می‌دهند و رفتار locale وابسته به تنظیم setlocale است.", "کاربرد عملی: می‌توانید ورودی کاراکتری را دسته‌بندی کنید، حروف را تبدیل کنید و پردازش متن را با locale هماهنگ نمایید."],
        "#include <stdio.h>\n#include <ctype.h>\n\nint main(void)\n{\n    printf(\"isspace tab: %d\\n\", isspace((unsigned char)'\\t') != 0);\n    return 0;\n}",
        "isspace tab: 1",
        "آرگومان توابع ctype.h را به unsigned char تبدیل کنید تا برای کاراکترهای منفی رفتار نامعین رخ ندهد.",
        "c");

    add(589,
        "isblank()",
        "در این درس «isblank()» را بررسی می‌کنیم؛ این درس توابع دسته‌بندی و تبدیل کاراکتر در ctype.h و مفاهیم locale را آموزش می‌دهد.",
        ["isblank(): توابع isalpha، isdigit، isspace و مانند آن روی مقدار unsigned char یا EOF عمل می‌کنند.", "isblank(): توابع tolower/toupper تبدیل کاراکتر را انجام می‌دهند و رفتار locale وابسته به تنظیم setlocale است.", "کاربرد عملی: می‌توانید ورودی کاراکتری را دسته‌بندی کنید، حروف را تبدیل کنید و پردازش متن را با locale هماهنگ نمایید."],
        "#include <stdio.h>\n#include <ctype.h>\n\nint main(void)\n{\n    printf(\"isblank space: %d\\n\", isblank((unsigned char)' ') != 0);\n    return 0;\n}",
        "isblank space: 1",
        "آرگومان توابع ctype.h را به unsigned char تبدیل کنید تا برای کاراکترهای منفی رفتار نامعین رخ ندهد.",
        "c");

    add(590,
        "iscntrl()",
        "در این درس «iscntrl()» را بررسی می‌کنیم؛ این درس توابع دسته‌بندی و تبدیل کاراکتر در ctype.h و مفاهیم locale را آموزش می‌دهد.",
        ["iscntrl(): توابع isalpha، isdigit، isspace و مانند آن روی مقدار unsigned char یا EOF عمل می‌کنند.", "iscntrl(): توابع tolower/toupper تبدیل کاراکتر را انجام می‌دهند و رفتار locale وابسته به تنظیم setlocale است.", "کاربرد عملی: می‌توانید ورودی کاراکتری را دسته‌بندی کنید، حروف را تبدیل کنید و پردازش متن را با locale هماهنگ نمایید."],
        "#include <stdio.h>\n#include <ctype.h>\n\nint main(void)\n{\n    printf(\"iscntrl newline: %d\\n\", iscntrl((unsigned char)'\\n') != 0);\n    return 0;\n}",
        "iscntrl newline: 1",
        "آرگومان توابع ctype.h را به unsigned char تبدیل کنید تا برای کاراکترهای منفی رفتار نامعین رخ ندهد.",
        "c");

    add(591,
        "isprint()",
        "در این درس «isprint()» را بررسی می‌کنیم؛ این درس توابع دسته‌بندی و تبدیل کاراکتر در ctype.h و مفاهیم locale را آموزش می‌دهد.",
        ["isprint(): توابع isalpha، isdigit، isspace و مانند آن روی مقدار unsigned char یا EOF عمل می‌کنند.", "isprint(): توابع tolower/toupper تبدیل کاراکتر را انجام می‌دهند و رفتار locale وابسته به تنظیم setlocale است.", "کاربرد عملی: می‌توانید ورودی کاراکتری را دسته‌بندی کنید، حروف را تبدیل کنید و پردازش متن را با locale هماهنگ نمایید."],
        "#include <stdio.h>\n#include <ctype.h>\n\nint main(void)\n{\n    printf(\"isprint A: %d\\n\", isprint((unsigned char)'A') != 0);\n    return 0;\n}",
        "isprint A: 1",
        "آرگومان توابع ctype.h را به unsigned char تبدیل کنید تا برای کاراکترهای منفی رفتار نامعین رخ ندهد.",
        "c");

    add(592,
        "isgraph()",
        "در این درس «isgraph()» را بررسی می‌کنیم؛ این درس توابع دسته‌بندی و تبدیل کاراکتر در ctype.h و مفاهیم locale را آموزش می‌دهد.",
        ["isgraph(): توابع isalpha، isdigit، isspace و مانند آن روی مقدار unsigned char یا EOF عمل می‌کنند.", "isgraph(): توابع tolower/toupper تبدیل کاراکتر را انجام می‌دهند و رفتار locale وابسته به تنظیم setlocale است.", "کاربرد عملی: می‌توانید ورودی کاراکتری را دسته‌بندی کنید، حروف را تبدیل کنید و پردازش متن را با locale هماهنگ نمایید."],
        "#include <stdio.h>\n#include <ctype.h>\n\nint main(void)\n{\n    printf(\"isgraph #: %d\\n\", isgraph((unsigned char)'#') != 0);\n    return 0;\n}",
        "isgraph #: 1",
        "آرگومان توابع ctype.h را به unsigned char تبدیل کنید تا برای کاراکترهای منفی رفتار نامعین رخ ندهد.",
        "c");

    add(593,
        "ispunct()",
        "در این درس «ispunct()» را بررسی می‌کنیم؛ این درس توابع دسته‌بندی و تبدیل کاراکتر در ctype.h و مفاهیم locale را آموزش می‌دهد.",
        ["ispunct(): توابع isalpha، isdigit، isspace و مانند آن روی مقدار unsigned char یا EOF عمل می‌کنند.", "ispunct(): توابع tolower/toupper تبدیل کاراکتر را انجام می‌دهند و رفتار locale وابسته به تنظیم setlocale است.", "کاربرد عملی: می‌توانید ورودی کاراکتری را دسته‌بندی کنید، حروف را تبدیل کنید و پردازش متن را با locale هماهنگ نمایید."],
        "#include <stdio.h>\n#include <ctype.h>\n\nint main(void)\n{\n    printf(\"ispunct !: %d\\n\", ispunct((unsigned char)'!') != 0);\n    return 0;\n}",
        "ispunct !: 1",
        "آرگومان توابع ctype.h را به unsigned char تبدیل کنید تا برای کاراکترهای منفی رفتار نامعین رخ ندهد.",
        "c");

    add(594,
        "isxdigit()",
        "در این درس «isxdigit()» را بررسی می‌کنیم؛ این درس توابع دسته‌بندی و تبدیل کاراکتر در ctype.h و مفاهیم locale را آموزش می‌دهد.",
        ["isxdigit(): توابع isalpha، isdigit، isspace و مانند آن روی مقدار unsigned char یا EOF عمل می‌کنند.", "isxdigit(): توابع tolower/toupper تبدیل کاراکتر را انجام می‌دهند و رفتار locale وابسته به تنظیم setlocale است.", "کاربرد عملی: می‌توانید ورودی کاراکتری را دسته‌بندی کنید، حروف را تبدیل کنید و پردازش متن را با locale هماهنگ نمایید."],
        "#include <stdio.h>\n#include <ctype.h>\n\nint main(void)\n{\n    printf(\"isxdigit F: %d\\n\", isxdigit((unsigned char)'F') != 0);\n    return 0;\n}",
        "isxdigit F: 1",
        "آرگومان توابع ctype.h را به unsigned char تبدیل کنید تا برای کاراکترهای منفی رفتار نامعین رخ ندهد.",
        "c");

    add(595,
        "tolower()",
        "در این درس «tolower()» را بررسی می‌کنیم؛ این درس توابع دسته‌بندی و تبدیل کاراکتر در ctype.h و مفاهیم locale را آموزش می‌دهد.",
        ["tolower(): توابع isalpha، isdigit، isspace و مانند آن روی مقدار unsigned char یا EOF عمل می‌کنند.", "tolower(): توابع tolower/toupper تبدیل کاراکتر را انجام می‌دهند و رفتار locale وابسته به تنظیم setlocale است.", "کاربرد عملی: می‌توانید ورودی کاراکتری را دسته‌بندی کنید، حروف را تبدیل کنید و پردازش متن را با locale هماهنگ نمایید."],
        "#include <stdio.h>\n#include <ctype.h>\n\nint main(void)\n{\n    char lower = (char)tolower((unsigned char)'Q');\n    printf(\"tolower: %c\\n\", lower);\n    return 0;\n}",
        "tolower: q",
        "آرگومان توابع ctype.h را به unsigned char تبدیل کنید تا برای کاراکترهای منفی رفتار نامعین رخ ندهد.",
        "c");

    add(596,
        "toupper()",
        "در این درس «toupper()» را بررسی می‌کنیم؛ این درس توابع دسته‌بندی و تبدیل کاراکتر در ctype.h و مفاهیم locale را آموزش می‌دهد.",
        ["toupper(): توابع isalpha، isdigit، isspace و مانند آن روی مقدار unsigned char یا EOF عمل می‌کنند.", "toupper(): توابع tolower/toupper تبدیل کاراکتر را انجام می‌دهند و رفتار locale وابسته به تنظیم setlocale است.", "کاربرد عملی: می‌توانید ورودی کاراکتری را دسته‌بندی کنید، حروف را تبدیل کنید و پردازش متن را با locale هماهنگ نمایید."],
        "#include <stdio.h>\n#include <ctype.h>\n\nint main(void)\n{\n    char upper = (char)toupper((unsigned char)'m');\n    printf(\"toupper: %c\\n\", upper);\n    return 0;\n}",
        "toupper: M",
        "آرگومان توابع ctype.h را به unsigned char تبدیل کنید تا برای کاراکترهای منفی رفتار نامعین رخ ندهد.",
        "c");

    add(597,
        "Locale Concepts",
        "در این درس «Locale Concepts» را بررسی می‌کنیم؛ این درس توابع دسته‌بندی و تبدیل کاراکتر در ctype.h و مفاهیم locale را آموزش می‌دهد.",
        ["Locale Concepts: توابع isalpha، isdigit، isspace و مانند آن روی مقدار unsigned char یا EOF عمل می‌کنند.", "Locale Concepts: توابع tolower/toupper تبدیل کاراکتر را انجام می‌دهند و رفتار locale وابسته به تنظیم setlocale است.", "کاربرد عملی: می‌توانید ورودی کاراکتری را دسته‌بندی کنید، حروف را تبدیل کنید و پردازش متن را با locale هماهنگ نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"A locale defines character classes and formatting conventions.\\n\");\n    return 0;\n}",
        "A locale defines character classes and formatting conventions.",
        "آرگومان توابع ctype.h را به unsigned char تبدیل کنید تا برای کاراکترهای منفی رفتار نامعین رخ ندهد.",
        "c");

    add(598,
        "setlocale()",
        "در این درس «setlocale()» را بررسی می‌کنیم؛ این درس توابع دسته‌بندی و تبدیل کاراکتر در ctype.h و مفاهیم locale را آموزش می‌دهد.",
        ["setlocale(): توابع isalpha، isdigit، isspace و مانند آن روی مقدار unsigned char یا EOF عمل می‌کنند.", "setlocale(): توابع tolower/toupper تبدیل کاراکتر را انجام می‌دهند و رفتار locale وابسته به تنظیم setlocale است.", "کاربرد عملی: می‌توانید ورودی کاراکتری را دسته‌بندی کنید، حروف را تبدیل کنید و پردازش متن را با locale هماهنگ نمایید."],
        "#include <stdio.h>\n#include <locale.h>\n\nint main(void)\n{\n    const char *result = setlocale(LC_ALL, \"C\");\n    printf(\"setlocale: %s\\n\", result ? result : \"failed\");\n    return 0;\n}",
        "setlocale: C",
        "آرگومان توابع ctype.h را به unsigned char تبدیل کنید تا برای کاراکترهای منفی رفتار نامعین رخ ندهد.",
        "c");

    add(599,
        "localeconv()",
        "در این درس «localeconv()» را بررسی می‌کنیم؛ این درس توابع دسته‌بندی و تبدیل کاراکتر در ctype.h و مفاهیم locale را آموزش می‌دهد.",
        ["localeconv(): توابع isalpha، isdigit، isspace و مانند آن روی مقدار unsigned char یا EOF عمل می‌کنند.", "localeconv(): توابع tolower/toupper تبدیل کاراکتر را انجام می‌دهند و رفتار locale وابسته به تنظیم setlocale است.", "کاربرد عملی: می‌توانید ورودی کاراکتری را دسته‌بندی کنید، حروف را تبدیل کنید و پردازش متن را با locale هماهنگ نمایید."],
        "#include <stdio.h>\n#include <locale.h>\n\nint main(void)\n{\n    struct lconv *info = localeconv();\n    printf(\"decimal point: %s\\n\", info->decimal_point);\n    return 0;\n}",
        "decimal point: .",
        "آرگومان توابع ctype.h را به unsigned char تبدیل کنید تا برای کاراکترهای منفی رفتار نامعین رخ ندهد.",
        "c");

    add(600,
        "Locale-Aware Character Processing",
        "در این درس «Locale-Aware Character Processing» را بررسی می‌کنیم؛ این درس توابع دسته‌بندی و تبدیل کاراکتر در ctype.h و مفاهیم locale را آموزش می‌دهد.",
        ["Locale-Aware Character Processing: توابع isalpha، isdigit، isspace و مانند آن روی مقدار unsigned char یا EOF عمل می‌کنند.", "Locale-Aware Character Processing: توابع tolower/toupper تبدیل کاراکتر را انجام می‌دهند و رفتار locale وابسته به تنظیم setlocale است.", "کاربرد عملی: می‌توانید ورودی کاراکتری را دسته‌بندی کنید، حروف را تبدیل کنید و پردازش متن را با locale هماهنگ نمایید."],
        "#include <stdio.h>\n#include <ctype.h>\n\nint main(void)\n{\n    const char *text = \"AbC123\";\n    int letters = 0;\n    for (const char *p = text; *p; p++) if (isalpha((unsigned char)*p)) letters++;\n    printf(\"locale-aware loop letters: %d\\n\", letters);\n    return 0;\n}",
        "locale-aware loop letters: 3",
        "آرگومان توابع ctype.h را به unsigned char تبدیل کنید تا برای کاراکترهای منفی رفتار نامعین رخ ندهد.",
        "c");

})();
