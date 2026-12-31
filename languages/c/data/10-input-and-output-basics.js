(function () {
    const add = cGroup("10. Input and Output Basics");

    add(185,
        "Standard Input",
        "در این درس «Standard Input» را بررسی می‌کنیم؛ این درس ورودی و خروجی استاندارد و قالب‌بندی چاپ و خواندن داده‌ها را معرفی می‌کند.",
        ["Standard Input: جریان‌های stdin، stdout و stderr کانال‌های استاندارد ارتباط برنامه با محیط هستند.", "Standard Input: توابع printf و scanf با رشتهٔ قالب کار می‌کنند و تطابق نوع قالب با آرگومان حیاتی است.", "کاربرد عملی: می‌توانید ورودی امن با fgets بخوانید، خروجی قالب‌بندی‌شده تولید کنید و خطاها را به stderr بفرستید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"Standard input is the stdin stream.\\n\");\n    return 0;\n}",
        "Standard input is the stdin stream.",
        "برای ورودی رشته‌ای از scanf با %s بدون محدودیت استفاده نکنید؛ fgets امن‌تر است و مقدار برگشتی را بررسی کنید.",
        "c");

    add(186,
        "Standard Output",
        "در این درس «Standard Output» را بررسی می‌کنیم؛ این درس ورودی و خروجی استاندارد و قالب‌بندی چاپ و خواندن داده‌ها را معرفی می‌کند.",
        ["Standard Output: جریان‌های stdin، stdout و stderr کانال‌های استاندارد ارتباط برنامه با محیط هستند.", "Standard Output: توابع printf و scanf با رشتهٔ قالب کار می‌کنند و تطابق نوع قالب با آرگومان حیاتی است.", "کاربرد عملی: می‌توانید ورودی امن با fgets بخوانید، خروجی قالب‌بندی‌شده تولید کنید و خطاها را به stderr بفرستید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"Standard output is the stdout stream.\\n\");\n    return 0;\n}",
        "Standard output is the stdout stream.",
        "برای ورودی رشته‌ای از scanf با %s بدون محدودیت استفاده نکنید؛ fgets امن‌تر است و مقدار برگشتی را بررسی کنید.",
        "c");

    add(187,
        "Standard Error",
        "در این درس «Standard Error» را بررسی می‌کنیم؛ این درس ورودی و خروجی استاندارد و قالب‌بندی چاپ و خواندن داده‌ها را معرفی می‌کند.",
        ["Standard Error: جریان‌های stdin، stdout و stderr کانال‌های استاندارد ارتباط برنامه با محیط هستند.", "Standard Error: توابع printf و scanf با رشتهٔ قالب کار می‌کنند و تطابق نوع قالب با آرگومان حیاتی است.", "کاربرد عملی: می‌توانید ورودی امن با fgets بخوانید، خروجی قالب‌بندی‌شده تولید کنید و خطاها را به stderr بفرستید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    fprintf(stderr, \"Standard error is stderr\\n\");\n    return 0;\n}",
        "Standard error is stderr",
        "برای ورودی رشته‌ای از scanf با %s بدون محدودیت استفاده نکنید؛ fgets امن‌تر است و مقدار برگشتی را بررسی کنید.",
        "c");

    add(188,
        "printf()",
        "در این درس «printf()» را بررسی می‌کنیم؛ این درس ورودی و خروجی استاندارد و قالب‌بندی چاپ و خواندن داده‌ها را معرفی می‌کند.",
        ["printf(): جریان‌های stdin، stdout و stderr کانال‌های استاندارد ارتباط برنامه با محیط هستند.", "printf(): توابع printf و scanf با رشتهٔ قالب کار می‌کنند و تطابق نوع قالب با آرگومان حیاتی است.", "کاربرد عملی: می‌توانید ورودی امن با fgets بخوانید، خروجی قالب‌بندی‌شده تولید کنید و خطاها را به stderr بفرستید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"printf prints %d values with %s\\n\", 2, \"formatting\");\n    return 0;\n}",
        "printf prints 2 values with formatting",
        "برای ورودی رشته‌ای از scanf با %s بدون محدودیت استفاده نکنید؛ fgets امن‌تر است و مقدار برگشتی را بررسی کنید.",
        "c");

    add(189,
        "Format Specifiers",
        "در این درس «Format Specifiers» را بررسی می‌کنیم؛ این درس ورودی و خروجی استاندارد و قالب‌بندی چاپ و خواندن داده‌ها را معرفی می‌کند.",
        ["Format Specifiers: جریان‌های stdin، stdout و stderr کانال‌های استاندارد ارتباط برنامه با محیط هستند.", "Format Specifiers: توابع printf و scanf با رشتهٔ قالب کار می‌کنند و تطابق نوع قالب با آرگومان حیاتی است.", "کاربرد عملی: می‌توانید ورودی امن با fgets بخوانید، خروجی قالب‌بندی‌شده تولید کنید و خطاها را به stderr بفرستید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"specifiers: %d %u %x %o %c %s %f %%\\n\", 10, 10u, 10, 10, 'A', \"hi\", 1.5);\n    return 0;\n}",
        "specifiers: 10 10 a 12 A hi 1.500000 %",
        "برای ورودی رشته‌ای از scanf با %s بدون محدودیت استفاده نکنید؛ fgets امن‌تر است و مقدار برگشتی را بررسی کنید.",
        "c");

    add(190,
        "Integer Format Specifiers",
        "در این درس «Integer Format Specifiers» را بررسی می‌کنیم؛ این درس ورودی و خروجی استاندارد و قالب‌بندی چاپ و خواندن داده‌ها را معرفی می‌کند.",
        ["Integer Format Specifiers: جریان‌های stdin، stdout و stderr کانال‌های استاندارد ارتباط برنامه با محیط هستند.", "Integer Format Specifiers: توابع printf و scanf با رشتهٔ قالب کار می‌کنند و تطابق نوع قالب با آرگومان حیاتی است.", "کاربرد عملی: می‌توانید ورودی امن با fgets بخوانید، خروجی قالب‌بندی‌شده تولید کنید و خطاها را به stderr بفرستید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int n = 255;\n    printf(\"dec=%d hex=%x HEX=%X oct=%o\\n\", n, n, n, n);\n    return 0;\n}",
        "dec=255 hex=ff HEX=FF oct=377",
        "برای ورودی رشته‌ای از scanf با %s بدون محدودیت استفاده نکنید؛ fgets امن‌تر است و مقدار برگشتی را بررسی کنید.",
        "c");

    add(191,
        "Floating-Point Format Specifiers",
        "در این درس «Floating-Point Format Specifiers» را بررسی می‌کنیم؛ این درس ورودی و خروجی استاندارد و قالب‌بندی چاپ و خواندن داده‌ها را معرفی می‌کند.",
        ["Floating-Point Format Specifiers: جریان‌های stdin، stdout و stderr کانال‌های استاندارد ارتباط برنامه با محیط هستند.", "Floating-Point Format Specifiers: توابع printf و scanf با رشتهٔ قالب کار می‌کنند و تطابق نوع قالب با آرگومان حیاتی است.", "کاربرد عملی: می‌توانید ورودی امن با fgets بخوانید، خروجی قالب‌بندی‌شده تولید کنید و خطاها را به stderr بفرستید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"float=%.3f sci=%.2e\\n\", 3.14159, 1234.5);\n    return 0;\n}",
        "float=3.142 sci=1.23e+03",
        "برای ورودی رشته‌ای از scanf با %s بدون محدودیت استفاده نکنید؛ fgets امن‌تر است و مقدار برگشتی را بررسی کنید.",
        "c");

    add(192,
        "Character and String Format Specifiers",
        "در این درس «Character and String Format Specifiers» را بررسی می‌کنیم؛ این درس ورودی و خروجی استاندارد و قالب‌بندی چاپ و خواندن داده‌ها را معرفی می‌کند.",
        ["Character and String Format Specifiers: جریان‌های stdin، stdout و stderr کانال‌های استاندارد ارتباط برنامه با محیط هستند.", "Character and String Format Specifiers: توابع printf و scanf با رشتهٔ قالب کار می‌کنند و تطابق نوع قالب با آرگومان حیاتی است.", "کاربرد عملی: می‌توانید ورودی امن با fgets بخوانید، خروجی قالب‌بندی‌شده تولید کنید و خطاها را به stderr بفرستید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    char letter = 'Q';\n    const char *word = \"text\";\n    printf(\"char=%c string=%s\\n\", letter, word);\n    return 0;\n}",
        "char=Q string=text",
        "برای ورودی رشته‌ای از scanf با %s بدون محدودیت استفاده نکنید؛ fgets امن‌تر است و مقدار برگشتی را بررسی کنید.",
        "c");

    add(193,
        "Pointer Format Specifier",
        "در این درس «Pointer Format Specifier» را بررسی می‌کنیم؛ این درس ورودی و خروجی استاندارد و قالب‌بندی چاپ و خواندن داده‌ها را معرفی می‌کند.",
        ["Pointer Format Specifier: جریان‌های stdin، stdout و stderr کانال‌های استاندارد ارتباط برنامه با محیط هستند.", "Pointer Format Specifier: توابع printf و scanf با رشتهٔ قالب کار می‌کنند و تطابق نوع قالب با آرگومان حیاتی است.", "کاربرد عملی: می‌توانید ورودی امن با fgets بخوانید، خروجی قالب‌بندی‌شده تولید کنید و خطاها را به stderr بفرستید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int value = 10;\n    int *ptr = &value;\n    printf(\"pointer=%p\\n\", (void *)ptr);\n    return 0;\n}",
        "pointer=0x7ffd1234abcd",
        "برای ورودی رشته‌ای از scanf با %s بدون محدودیت استفاده نکنید؛ fgets امن‌تر است و مقدار برگشتی را بررسی کنید.",
        "c");

    add(194,
        "Width and Precision",
        "در این درس «Width and Precision» را بررسی می‌کنیم؛ این درس ورودی و خروجی استاندارد و قالب‌بندی چاپ و خواندن داده‌ها را معرفی می‌کند.",
        ["Width and Precision: جریان‌های stdin، stdout و stderr کانال‌های استاندارد ارتباط برنامه با محیط هستند.", "Width and Precision: توابع printf و scanf با رشتهٔ قالب کار می‌کنند و تطابق نوع قالب با آرگومان حیاتی است.", "کاربرد عملی: می‌توانید ورودی امن با fgets بخوانید، خروجی قالب‌بندی‌شده تولید کنید و خطاها را به stderr بفرستید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"width:[%5d] precision:[%.2f]\\n\", 42, 3.14159);\n    return 0;\n}",
        "width:[   42] precision:[3.14]",
        "برای ورودی رشته‌ای از scanf با %s بدون محدودیت استفاده نکنید؛ fgets امن‌تر است و مقدار برگشتی را بررسی کنید.",
        "c");

    add(195,
        "Field Flags and Length Modifiers",
        "در این درس «Field Flags and Length Modifiers» را بررسی می‌کنیم؛ این درس ورودی و خروجی استاندارد و قالب‌بندی چاپ و خواندن داده‌ها را معرفی می‌کند.",
        ["Field Flags and Length Modifiers: جریان‌های stdin، stdout و stderr کانال‌های استاندارد ارتباط برنامه با محیط هستند.", "Field Flags and Length Modifiers: توابع printf و scanf با رشتهٔ قالب کار می‌کنند و تطابق نوع قالب با آرگومان حیاتی است.", "کاربرد عملی: می‌توانید ورودی امن با fgets بخوانید، خروجی قالب‌بندی‌شده تولید کنید و خطاها را به stderr بفرستید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    long long big = 1234567890123LL;\n    printf(\"%+lld %08lld\\n\", big, 42LL);\n    return 0;\n}",
        "+1234567890123 00000042",
        "برای ورودی رشته‌ای از scanf با %s بدون محدودیت استفاده نکنید؛ fgets امن‌تر است و مقدار برگشتی را بررسی کنید.",
        "c");

    add(196,
        "Escape Sequences in Output",
        "در این درس «Escape Sequences in Output» را بررسی می‌کنیم؛ این درس ورودی و خروجی استاندارد و قالب‌بندی چاپ و خواندن داده‌ها را معرفی می‌کند.",
        ["Escape Sequences in Output: جریان‌های stdin، stdout و stderr کانال‌های استاندارد ارتباط برنامه با محیط هستند.", "Escape Sequences in Output: توابع printf و scanf با رشتهٔ قالب کار می‌کنند و تطابق نوع قالب با آرگومان حیاتی است.", "کاربرد عملی: می‌توانید ورودی امن با fgets بخوانید، خروجی قالب‌بندی‌شده تولید کنید و خطاها را به stderr بفرستید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"Column1\\tColumn2\\nLine2\\n\");\n    return 0;\n}",
        "Column1\tColumn2\nLine2",
        "برای ورودی رشته‌ای از scanf با %s بدون محدودیت استفاده نکنید؛ fgets امن‌تر است و مقدار برگشتی را بررسی کنید.",
        "c");

    add(197,
        "puts()",
        "در این درس «puts()» را بررسی می‌کنیم؛ این درس ورودی و خروجی استاندارد و قالب‌بندی چاپ و خواندن داده‌ها را معرفی می‌کند.",
        ["puts(): جریان‌های stdin، stdout و stderr کانال‌های استاندارد ارتباط برنامه با محیط هستند.", "puts(): توابع printf و scanf با رشتهٔ قالب کار می‌کنند و تطابق نوع قالب با آرگومان حیاتی است.", "کاربرد عملی: می‌توانید ورودی امن با fgets بخوانید، خروجی قالب‌بندی‌شده تولید کنید و خطاها را به stderr بفرستید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    puts(\"puts writes a line and adds a newline\");\n    return 0;\n}",
        "puts writes a line and adds a newline",
        "برای ورودی رشته‌ای از scanf با %s بدون محدودیت استفاده نکنید؛ fgets امن‌تر است و مقدار برگشتی را بررسی کنید.",
        "c");

    add(198,
        "putchar()",
        "در این درس «putchar()» را بررسی می‌کنیم؛ این درس ورودی و خروجی استاندارد و قالب‌بندی چاپ و خواندن داده‌ها را معرفی می‌کند.",
        ["putchar(): جریان‌های stdin، stdout و stderr کانال‌های استاندارد ارتباط برنامه با محیط هستند.", "putchar(): توابع printf و scanf با رشتهٔ قالب کار می‌کنند و تطابق نوع قالب با آرگومان حیاتی است.", "کاربرد عملی: می‌توانید ورودی امن با fgets بخوانید، خروجی قالب‌بندی‌شده تولید کنید و خطاها را به stderr بفرستید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    putchar('A');\n    putchar('\\n');\n    return 0;\n}",
        "A",
        "برای ورودی رشته‌ای از scanf با %s بدون محدودیت استفاده نکنید؛ fgets امن‌تر است و مقدار برگشتی را بررسی کنید.",
        "c");

    add(199,
        "scanf()",
        "در این درس «scanf()» را بررسی می‌کنیم؛ این درس ورودی و خروجی استاندارد و قالب‌بندی چاپ و خواندن داده‌ها را معرفی می‌کند.",
        ["scanf(): جریان‌های stdin، stdout و stderr کانال‌های استاندارد ارتباط برنامه با محیط هستند.", "scanf(): توابع printf و scanf با رشتهٔ قالب کار می‌کنند و تطابق نوع قالب با آرگومان حیاتی است.", "کاربرد عملی: می‌توانید ورودی امن با fgets بخوانید، خروجی قالب‌بندی‌شده تولید کنید و خطاها را به stderr بفرستید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int number;\n    printf(\"Enter a number: \");\n    if (scanf(\"%d\", &number) == 1) printf(\"read=%d\\n\", number);\n    return 0;\n}",
        "Enter a number: 42\nread=42",
        "برای ورودی رشته‌ای از scanf با %s بدون محدودیت استفاده نکنید؛ fgets امن‌تر است و مقدار برگشتی را بررسی کنید.",
        "c");

    add(200,
        "Reading Multiple Values",
        "در این درس «Reading Multiple Values» را بررسی می‌کنیم؛ این درس ورودی و خروجی استاندارد و قالب‌بندی چاپ و خواندن داده‌ها را معرفی می‌کند.",
        ["Reading Multiple Values: جریان‌های stdin، stdout و stderr کانال‌های استاندارد ارتباط برنامه با محیط هستند.", "Reading Multiple Values: توابع printf و scanf با رشتهٔ قالب کار می‌کنند و تطابق نوع قالب با آرگومان حیاتی است.", "کاربرد عملی: می‌توانید ورودی امن با fgets بخوانید، خروجی قالب‌بندی‌شده تولید کنید و خطاها را به stderr بفرستید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int a, b;\n    printf(\"Enter two numbers: \");\n    if (scanf(\"%d %d\", &a, &b) == 2) printf(\"sum=%d\\n\", a + b);\n    return 0;\n}",
        "Enter two numbers: 3 4\nsum=7",
        "برای ورودی رشته‌ای از scanf با %s بدون محدودیت استفاده نکنید؛ fgets امن‌تر است و مقدار برگشتی را بررسی کنید.",
        "c");

    add(201,
        "scanf() Return Value",
        "در این درس «scanf() Return Value» را بررسی می‌کنیم؛ این درس ورودی و خروجی استاندارد و قالب‌بندی چاپ و خواندن داده‌ها را معرفی می‌کند.",
        ["scanf() Return Value: جریان‌های stdin، stdout و stderr کانال‌های استاندارد ارتباط برنامه با محیط هستند.", "scanf() Return Value: توابع printf و scanf با رشتهٔ قالب کار می‌کنند و تطابق نوع قالب با آرگومان حیاتی است.", "کاربرد عملی: می‌توانید ورودی امن با fgets بخوانید، خروجی قالب‌بندی‌شده تولید کنید و خطاها را به stderr بفرستید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int x, y, got = 0;\n    printf(\"Read pairs: \");\n    got = scanf(\"%d %d\", &x, &y);\n    printf(\"scanf returned %d\\n\", got);\n    return 0;\n}",
        "Read pairs: 5 abc\nscanf returned 1",
        "برای ورودی رشته‌ای از scanf با %s بدون محدودیت استفاده نکنید؛ fgets امن‌تر است و مقدار برگشتی را بررسی کنید.",
        "c");

    add(202,
        "fgets() for Line Input",
        "در این درس «fgets() for Line Input» را بررسی می‌کنیم؛ این درس ورودی و خروجی استاندارد و قالب‌بندی چاپ و خواندن داده‌ها را معرفی می‌کند.",
        ["fgets() for Line Input: جریان‌های stdin، stdout و stderr کانال‌های استاندارد ارتباط برنامه با محیط هستند.", "fgets() for Line Input: توابع printf و scanf با رشتهٔ قالب کار می‌کنند و تطابق نوع قالب با آرگومان حیاتی است.", "کاربرد عملی: می‌توانید ورودی امن با fgets بخوانید، خروجی قالب‌بندی‌شده تولید کنید و خطاها را به stderr بفرستید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    char line[32];\n    printf(\"Enter text: \");\n    if (fgets(line, sizeof line, stdin)) printf(\"line=%s\", line);\n    return 0;\n}",
        "Enter text: hello\nline=hello",
        "برای ورودی رشته‌ای از scanf با %s بدون محدودیت استفاده نکنید؛ fgets امن‌تر است و مقدار برگشتی را بررسی کنید.",
        "c");

    add(203,
        "getchar()",
        "در این درس «getchar()» را بررسی می‌کنیم؛ این درس ورودی و خروجی استاندارد و قالب‌بندی چاپ و خواندن داده‌ها را معرفی می‌کند.",
        ["getchar(): جریان‌های stdin، stdout و stderr کانال‌های استاندارد ارتباط برنامه با محیط هستند.", "getchar(): توابع printf و scanf با رشتهٔ قالب کار می‌کنند و تطابق نوع قالب با آرگومان حیاتی است.", "کاربرد عملی: می‌توانید ورودی امن با fgets بخوانید، خروجی قالب‌بندی‌شده تولید کنید و خطاها را به stderr بفرستید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int ch;\n    int count = 0;\n    printf(\"Chars: \");\n    while ((ch = getchar()) != '\\n' && ch != EOF) count++;\n    printf(\"count=%d\\n\", count);\n    return 0;\n}",
        "Chars: abc\ncount=3",
        "برای ورودی رشته‌ای از scanf با %s بدون محدودیت استفاده نکنید؛ fgets امن‌تر است و مقدار برگشتی را بررسی کنید.",
        "c");

    add(204,
        "Input Validation",
        "در این درس «Input Validation» را بررسی می‌کنیم؛ این درس ورودی و خروجی استاندارد و قالب‌بندی چاپ و خواندن داده‌ها را معرفی می‌کند.",
        ["Input Validation: جریان‌های stdin، stdout و stderr کانال‌های استاندارد ارتباط برنامه با محیط هستند.", "Input Validation: توابع printf و scanf با رشتهٔ قالب کار می‌کنند و تطابق نوع قالب با آرگومان حیاتی است.", "کاربرد عملی: می‌توانید ورودی امن با fgets بخوانید، خروجی قالب‌بندی‌شده تولید کنید و خطاها را به stderr بفرستید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int age;\n    printf(\"Age: \");\n    if (scanf(\"%d\", &age) == 1 && age >= 0 && age <= 120) printf(\"valid %d\\n\", age);\n    else printf(\"invalid\\n\");\n    return 0;\n}",
        "Age: 200\ninvalid",
        "برای ورودی رشته‌ای از scanf با %s بدون محدودیت استفاده نکنید؛ fgets امن‌تر است و مقدار برگشتی را بررسی کنید.",
        "c");

    add(205,
        "Safe Input Handling",
        "در این درس «Safe Input Handling» را بررسی می‌کنیم؛ این درس ورودی و خروجی استاندارد و قالب‌بندی چاپ و خواندن داده‌ها را معرفی می‌کند.",
        ["Safe Input Handling: جریان‌های stdin، stdout و stderr کانال‌های استاندارد ارتباط برنامه با محیط هستند.", "Safe Input Handling: توابع printf و scanf با رشتهٔ قالب کار می‌کنند و تطابق نوع قالب با آرگومان حیاتی است.", "کاربرد عملی: می‌توانید ورودی امن با fgets بخوانید، خروجی قالب‌بندی‌شده تولید کنید و خطاها را به stderr بفرستید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    char name[16];\n    printf(\"Name: \");\n    if (fgets(name, sizeof name, stdin)) printf(\"hello %s\", name);\n    return 0;\n}",
        "Name: Ali\nhello Ali",
        "برای ورودی رشته‌ای از scanf با %s بدون محدودیت استفاده نکنید؛ fgets امن‌تر است و مقدار برگشتی را بررسی کنید.",
        "c");

})();
