(function () {
    const add = cGroup("45. Security and Robust C Programming");

    add(909,
        "Secure C Programming Principles",
        "در این درس «Secure C Programming Principles» را بررسی می‌کنیم؛ این درس اصول کدنویسی امن، جلوگیری از آسیب‌پذیری‌ها و دفاع در عمق را در C آموزش می‌دهد.",
        ["Secure C Programming Principles: اعتبارسنجی ورودی، بررسی مرزها، جلوگیری از سرریز صحیح و حافظه، و مدیریت مالکیت و طول عمر اشاره‌گر ستون‌های امنیت C هستند.", "Secure C Programming Principles: آسیب‌پذیری‌هایی مانند format string، use-after-free، double-free، path traversal و race condition باید در طراحی پیشگیری شوند.", "کاربرد عملی: می‌توانید ورودی نامعتبر را رد کنید، اندازهٔ محاسبات را بررسی نمایید و کد ناامن را با الگوی امن جایگزین کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"Secure C starts with clear ownership and validation rules\\n\");\n    return 0;\n}",
        "Secure C starts with clear ownership and validation rules",
        "هیچ ورودی خارجی را قابل‌اعتماد ندانید و برای هر بافر، اندازهٔ آن را همراه خودش نگه دارید.",
        "c");

    add(910,
        "Input Validation",
        "در این درس «Input Validation» را بررسی می‌کنیم؛ این درس اصول کدنویسی امن، جلوگیری از آسیب‌پذیری‌ها و دفاع در عمق را در C آموزش می‌دهد.",
        ["Input Validation: اعتبارسنجی ورودی، بررسی مرزها، جلوگیری از سرریز صحیح و حافظه، و مدیریت مالکیت و طول عمر اشاره‌گر ستون‌های امنیت C هستند.", "Input Validation: آسیب‌پذیری‌هایی مانند format string، use-after-free، double-free، path traversal و race condition باید در طراحی پیشگیری شوند.", "کاربرد عملی: می‌توانید ورودی نامعتبر را رد کنید، اندازهٔ محاسبات را بررسی نمایید و کد ناامن را با الگوی امن جایگزین کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int age = 25;\n    if (age >= 0 && age <= 120) printf(\"validated input: %d\\n\", age);\n    return 0;\n}",
        "validated input: 25",
        "هیچ ورودی خارجی را قابل‌اعتماد ندانید و برای هر بافر، اندازهٔ آن را همراه خودش نگه دارید.",
        "c");

    add(911,
        "Buffer Overflow Prevention",
        "در این درس «Buffer Overflow Prevention» را بررسی می‌کنیم؛ این درس اصول کدنویسی امن، جلوگیری از آسیب‌پذیری‌ها و دفاع در عمق را در C آموزش می‌دهد.",
        ["Buffer Overflow Prevention: اعتبارسنجی ورودی، بررسی مرزها، جلوگیری از سرریز صحیح و حافظه، و مدیریت مالکیت و طول عمر اشاره‌گر ستون‌های امنیت C هستند.", "Buffer Overflow Prevention: آسیب‌پذیری‌هایی مانند format string، use-after-free، double-free، path traversal و race condition باید در طراحی پیشگیری شوند.", "کاربرد عملی: می‌توانید ورودی نامعتبر را رد کنید، اندازهٔ محاسبات را بررسی نمایید و کد ناامن را با الگوی امن جایگزین کنید."],
        "#include <stdio.h>\n#include <string.h>\n\nint main(void)\n{\n    char buffer[8];\n    const char *input = \"safe\";\n    if (strlen(input) < sizeof buffer) { strcpy(buffer, input); printf(\"bounded copy: %s\\n\", buffer); }\n    return 0;\n}",
        "bounded copy: safe",
        "هیچ ورودی خارجی را قابل‌اعتماد ندانید و برای هر بافر، اندازهٔ آن را همراه خودش نگه دارید.",
        "c");

    add(912,
        "Bounds Checking",
        "در این درس «Bounds Checking» را بررسی می‌کنیم؛ این درس اصول کدنویسی امن، جلوگیری از آسیب‌پذیری‌ها و دفاع در عمق را در C آموزش می‌دهد.",
        ["Bounds Checking: اعتبارسنجی ورودی، بررسی مرزها، جلوگیری از سرریز صحیح و حافظه، و مدیریت مالکیت و طول عمر اشاره‌گر ستون‌های امنیت C هستند.", "Bounds Checking: آسیب‌پذیری‌هایی مانند format string، use-after-free، double-free، path traversal و race condition باید در طراحی پیشگیری شوند.", "کاربرد عملی: می‌توانید ورودی نامعتبر را رد کنید، اندازهٔ محاسبات را بررسی نمایید و کد ناامن را با الگوی امن جایگزین کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int values[4] = {1, 2, 3, 4};\n    int index = 2;\n    if (index >= 0 && index < 4) printf(\"bounded index: %d\\n\", values[index]);\n    return 0;\n}",
        "bounded index: 3",
        "هیچ ورودی خارجی را قابل‌اعتماد ندانید و برای هر بافر، اندازهٔ آن را همراه خودش نگه دارید.",
        "c");

    add(913,
        "Integer Overflow Prevention",
        "در این درس «Integer Overflow Prevention» را بررسی می‌کنیم؛ این درس اصول کدنویسی امن، جلوگیری از آسیب‌پذیری‌ها و دفاع در عمق را در C آموزش می‌دهد.",
        ["Integer Overflow Prevention: اعتبارسنجی ورودی، بررسی مرزها، جلوگیری از سرریز صحیح و حافظه، و مدیریت مالکیت و طول عمر اشاره‌گر ستون‌های امنیت C هستند.", "Integer Overflow Prevention: آسیب‌پذیری‌هایی مانند format string، use-after-free، double-free، path traversal و race condition باید در طراحی پیشگیری شوند.", "کاربرد عملی: می‌توانید ورودی نامعتبر را رد کنید، اندازهٔ محاسبات را بررسی نمایید و کد ناامن را با الگوی امن جایگزین کنید."],
        "#include <stdio.h>\n#include <limits.h>\n\nint main(void)\n{\n    int a = 1000, b = 1000;\n    if (a <= INT_MAX / b) printf(\"multiplication safe: %d\\n\", a * b);\n    return 0;\n}",
        "multiplication safe: 1000000",
        "هیچ ورودی خارجی را قابل‌اعتماد ندانید و برای هر بافر، اندازهٔ آن را همراه خودش نگه دارید.",
        "c");

    add(914,
        "Safe Integer Conversions",
        "در این درس «Safe Integer Conversions» را بررسی می‌کنیم؛ این درس اصول کدنویسی امن، جلوگیری از آسیب‌پذیری‌ها و دفاع در عمق را در C آموزش می‌دهد.",
        ["Safe Integer Conversions: اعتبارسنجی ورودی، بررسی مرزها، جلوگیری از سرریز صحیح و حافظه، و مدیریت مالکیت و طول عمر اشاره‌گر ستون‌های امنیت C هستند.", "Safe Integer Conversions: آسیب‌پذیری‌هایی مانند format string، use-after-free، double-free، path traversal و race condition باید در طراحی پیشگیری شوند.", "کاربرد عملی: می‌توانید ورودی نامعتبر را رد کنید، اندازهٔ محاسبات را بررسی نمایید و کد ناامن را با الگوی امن جایگزین کنید."],
        "#include <stdio.h>\n#include <limits.h>\n\nint main(void)\n{\n    long value = 42;\n    if (value >= INT_MIN && value <= INT_MAX) { int narrow = (int)value; printf(\"safe conversion: %d\\n\", narrow); }\n    return 0;\n}",
        "safe conversion: 42",
        "هیچ ورودی خارجی را قابل‌اعتماد ندانید و برای هر بافر، اندازهٔ آن را همراه خودش نگه دارید.",
        "c");

    add(915,
        "Null Pointer Checks",
        "در این درس «Null Pointer Checks» را بررسی می‌کنیم؛ این درس اصول کدنویسی امن، جلوگیری از آسیب‌پذیری‌ها و دفاع در عمق را در C آموزش می‌دهد.",
        ["Null Pointer Checks: اعتبارسنجی ورودی، بررسی مرزها، جلوگیری از سرریز صحیح و حافظه، و مدیریت مالکیت و طول عمر اشاره‌گر ستون‌های امنیت C هستند.", "Null Pointer Checks: آسیب‌پذیری‌هایی مانند format string، use-after-free، double-free، path traversal و race condition باید در طراحی پیشگیری شوند.", "کاربرد عملی: می‌توانید ورودی نامعتبر را رد کنید، اندازهٔ محاسبات را بررسی نمایید و کد ناامن را با الگوی امن جایگزین کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    char *ptr = NULL;\n    if (ptr != NULL) printf(\"%s\\n\", ptr);\n    else printf(\"null pointer rejected\\n\");\n    return 0;\n}",
        "null pointer rejected",
        "هیچ ورودی خارجی را قابل‌اعتماد ندانید و برای هر بافر، اندازهٔ آن را همراه خودش نگه دارید.",
        "c");

    add(916,
        "Pointer Lifetime Management",
        "در این درس «Pointer Lifetime Management» را بررسی می‌کنیم؛ این درس اصول کدنویسی امن، جلوگیری از آسیب‌پذیری‌ها و دفاع در عمق را در C آموزش می‌دهد.",
        ["Pointer Lifetime Management: اعتبارسنجی ورودی، بررسی مرزها، جلوگیری از سرریز صحیح و حافظه، و مدیریت مالکیت و طول عمر اشاره‌گر ستون‌های امنیت C هستند.", "Pointer Lifetime Management: آسیب‌پذیری‌هایی مانند format string، use-after-free، double-free، path traversal و race condition باید در طراحی پیشگیری شوند.", "کاربرد عملی: می‌توانید ورودی نامعتبر را رد کنید، اندازهٔ محاسبات را بررسی نمایید و کد ناامن را با الگوی امن جایگزین کنید."],
        "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void)\n{\n    int *value = malloc(sizeof *value);\n    if (!value) return 1;\n    *value = 8;\n    printf(\"lifetime managed: %d\\n\", *value);\n    free(value);\n    value = NULL;\n    return 0;\n}",
        "lifetime managed: 8",
        "هیچ ورودی خارجی را قابل‌اعتماد ندانید و برای هر بافر، اندازهٔ آن را همراه خودش نگه دارید.",
        "c");

    add(917,
        "Memory Leak Prevention",
        "در این درس «Memory Leak Prevention» را بررسی می‌کنیم؛ این درس اصول کدنویسی امن، جلوگیری از آسیب‌پذیری‌ها و دفاع در عمق را در C آموزش می‌دهد.",
        ["Memory Leak Prevention: اعتبارسنجی ورودی، بررسی مرزها، جلوگیری از سرریز صحیح و حافظه، و مدیریت مالکیت و طول عمر اشاره‌گر ستون‌های امنیت C هستند.", "Memory Leak Prevention: آسیب‌پذیری‌هایی مانند format string، use-after-free، double-free، path traversal و race condition باید در طراحی پیشگیری شوند.", "کاربرد عملی: می‌توانید ورودی نامعتبر را رد کنید، اندازهٔ محاسبات را بررسی نمایید و کد ناامن را با الگوی امن جایگزین کنید."],
        "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\nint main(void)\n{\n    char *buffer = malloc(16);\n    if (!buffer) return 1;\n    strcpy(buffer, \"no leak\");\n    printf(\"buffer: %s\\n\", buffer);\n    free(buffer);\n    return 0;\n}",
        "buffer: no leak",
        "هیچ ورودی خارجی را قابل‌اعتماد ندانید و برای هر بافر، اندازهٔ آن را همراه خودش نگه دارید.",
        "c");

    add(918,
        "Use-After-Free Prevention",
        "در این درس «Use-After-Free Prevention» را بررسی می‌کنیم؛ این درس اصول کدنویسی امن، جلوگیری از آسیب‌پذیری‌ها و دفاع در عمق را در C آموزش می‌دهد.",
        ["Use-After-Free Prevention: اعتبارسنجی ورودی، بررسی مرزها، جلوگیری از سرریز صحیح و حافظه، و مدیریت مالکیت و طول عمر اشاره‌گر ستون‌های امنیت C هستند.", "Use-After-Free Prevention: آسیب‌پذیری‌هایی مانند format string، use-after-free، double-free، path traversal و race condition باید در طراحی پیشگیری شوند.", "کاربرد عملی: می‌توانید ورودی نامعتبر را رد کنید، اندازهٔ محاسبات را بررسی نمایید و کد ناامن را با الگوی امن جایگزین کنید."],
        "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void)\n{\n    int *ptr = malloc(sizeof *ptr);\n    if (!ptr) return 1;\n    *ptr = 3;\n    int copy = *ptr;\n    free(ptr);\n    ptr = NULL;\n    printf(\"value after free: %d\\n\", copy);\n    return 0;\n}",
        "value after free: 3",
        "هیچ ورودی خارجی را قابل‌اعتماد ندانید و برای هر بافر، اندازهٔ آن را همراه خودش نگه دارید.",
        "c");

    add(919,
        "Double-Free Prevention",
        "در این درس «Double-Free Prevention» را بررسی می‌کنیم؛ این درس اصول کدنویسی امن، جلوگیری از آسیب‌پذیری‌ها و دفاع در عمق را در C آموزش می‌دهد.",
        ["Double-Free Prevention: اعتبارسنجی ورودی، بررسی مرزها، جلوگیری از سرریز صحیح و حافظه، و مدیریت مالکیت و طول عمر اشاره‌گر ستون‌های امنیت C هستند.", "Double-Free Prevention: آسیب‌پذیری‌هایی مانند format string، use-after-free، double-free، path traversal و race condition باید در طراحی پیشگیری شوند.", "کاربرد عملی: می‌توانید ورودی نامعتبر را رد کنید، اندازهٔ محاسبات را بررسی نمایید و کد ناامن را با الگوی امن جایگزین کنید."],
        "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void)\n{\n    int *ptr = malloc(sizeof *ptr);\n    if (!ptr) return 1;\n    free(ptr);\n    ptr = NULL;\n    if (ptr == NULL) printf(\"double free blocked\\n\");\n    return 0;\n}",
        "double free blocked",
        "هیچ ورودی خارجی را قابل‌اعتماد ندانید و برای هر بافر، اندازهٔ آن را همراه خودش نگه دارید.",
        "c");

    add(920,
        "Format String Vulnerabilities",
        "در این درس «Format String Vulnerabilities» را بررسی می‌کنیم؛ این درس اصول کدنویسی امن، جلوگیری از آسیب‌پذیری‌ها و دفاع در عمق را در C آموزش می‌دهد.",
        ["Format String Vulnerabilities: اعتبارسنجی ورودی، بررسی مرزها، جلوگیری از سرریز صحیح و حافظه، و مدیریت مالکیت و طول عمر اشاره‌گر ستون‌های امنیت C هستند.", "Format String Vulnerabilities: آسیب‌پذیری‌هایی مانند format string، use-after-free، double-free، path traversal و race condition باید در طراحی پیشگیری شوند.", "کاربرد عملی: می‌توانید ورودی نامعتبر را رد کنید، اندازهٔ محاسبات را بررسی نمایید و کد ناامن را با الگوی امن جایگزین کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    const char *name = \"Ali\";\n    printf(\"format string uses a fixed literal: %s\\n\", name);\n    return 0;\n}",
        "format string uses a fixed literal: Ali",
        "هیچ ورودی خارجی را قابل‌اعتماد ندانید و برای هر بافر، اندازهٔ آن را همراه خودش نگه دارید.",
        "c");

    add(921,
        "Unsafe String Handling",
        "در این درس «Unsafe String Handling» را بررسی می‌کنیم؛ این درس اصول کدنویسی امن، جلوگیری از آسیب‌پذیری‌ها و دفاع در عمق را در C آموزش می‌دهد.",
        ["Unsafe String Handling: اعتبارسنجی ورودی، بررسی مرزها، جلوگیری از سرریز صحیح و حافظه، و مدیریت مالکیت و طول عمر اشاره‌گر ستون‌های امنیت C هستند.", "Unsafe String Handling: آسیب‌پذیری‌هایی مانند format string، use-after-free، double-free، path traversal و race condition باید در طراحی پیشگیری شوند.", "کاربرد عملی: می‌توانید ورودی نامعتبر را رد کنید، اندازهٔ محاسبات را بررسی نمایید و کد ناامن را با الگوی امن جایگزین کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    char result[32];\n    int n = snprintf(result, sizeof result, \"%s\", \"safe text\");\n    printf(\"safe string length=%d\\n\", n);\n    return 0;\n}",
        "safe string length=9",
        "هیچ ورودی خارجی را قابل‌اعتماد ندانید و برای هر بافر، اندازهٔ آن را همراه خودش نگه دارید.",
        "c");

    add(922,
        "Path and File Handling Security",
        "در این درس «Path and File Handling Security» را بررسی می‌کنیم؛ این درس اصول کدنویسی امن، جلوگیری از آسیب‌پذیری‌ها و دفاع در عمق را در C آموزش می‌دهد.",
        ["Path and File Handling Security: اعتبارسنجی ورودی، بررسی مرزها، جلوگیری از سرریز صحیح و حافظه، و مدیریت مالکیت و طول عمر اشاره‌گر ستون‌های امنیت C هستند.", "Path and File Handling Security: آسیب‌پذیری‌هایی مانند format string، use-after-free، double-free، path traversal و race condition باید در طراحی پیشگیری شوند.", "کاربرد عملی: می‌توانید ورودی نامعتبر را رد کنید، اندازهٔ محاسبات را بررسی نمایید و کد ناامن را با الگوی امن جایگزین کنید."],
        "#include <stdio.h>\n#include <string.h>\n\nint main(void)\n{\n    const char *path = \"data.txt\";\n    if (strchr(path, '.') && !strstr(path, \"..\")) printf(\"path accepted\\n\");\n    else printf(\"path rejected\\n\");\n    return 0;\n}",
        "path accepted",
        "هیچ ورودی خارجی را قابل‌اعتماد ندانید و برای هر بافر، اندازهٔ آن را همراه خودش نگه دارید.",
        "c");

    add(923,
        "Race Conditions",
        "در این درس «Race Conditions» را بررسی می‌کنیم؛ این درس اصول کدنویسی امن، جلوگیری از آسیب‌پذیری‌ها و دفاع در عمق را در C آموزش می‌دهد.",
        ["Race Conditions: اعتبارسنجی ورودی، بررسی مرزها، جلوگیری از سرریز صحیح و حافظه، و مدیریت مالکیت و طول عمر اشاره‌گر ستون‌های امنیت C هستند.", "Race Conditions: آسیب‌پذیری‌هایی مانند format string، use-after-free، double-free، path traversal و race condition باید در طراحی پیشگیری شوند.", "کاربرد عملی: می‌توانید ورودی نامعتبر را رد کنید، اندازهٔ محاسبات را بررسی نمایید و کد ناامن را با الگوی امن جایگزین کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"Race conditions are prevented with locks and atomics\\n\");\n    return 0;\n}",
        "Race conditions are prevented with locks and atomics",
        "هیچ ورودی خارجی را قابل‌اعتماد ندانید و برای هر بافر، اندازهٔ آن را همراه خودش نگه دارید.",
        "c");

    add(924,
        "Resource Management",
        "در این درس «Resource Management» را بررسی می‌کنیم؛ این درس اصول کدنویسی امن، جلوگیری از آسیب‌پذیری‌ها و دفاع در عمق را در C آموزش می‌دهد.",
        ["Resource Management: اعتبارسنجی ورودی، بررسی مرزها، جلوگیری از سرریز صحیح و حافظه، و مدیریت مالکیت و طول عمر اشاره‌گر ستون‌های امنیت C هستند.", "Resource Management: آسیب‌پذیری‌هایی مانند format string، use-after-free، double-free، path traversal و race condition باید در طراحی پیشگیری شوند.", "کاربرد عملی: می‌توانید ورودی نامعتبر را رد کنید، اندازهٔ محاسبات را بررسی نمایید و کد ناامن را با الگوی امن جایگزین کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"Every acquired resource needs a release on every path\\n\");\n    return 0;\n}",
        "Every acquired resource needs a release on every path",
        "هیچ ورودی خارجی را قابل‌اعتماد ندانید و برای هر بافر، اندازهٔ آن را همراه خودش نگه دارید.",
        "c");

    add(925,
        "Error Handling and Fail-Safe Design",
        "در این درس «Error Handling and Fail-Safe Design» را بررسی می‌کنیم؛ این درس اصول کدنویسی امن، جلوگیری از آسیب‌پذیری‌ها و دفاع در عمق را در C آموزش می‌دهد.",
        ["Error Handling and Fail-Safe Design: اعتبارسنجی ورودی، بررسی مرزها، جلوگیری از سرریز صحیح و حافظه، و مدیریت مالکیت و طول عمر اشاره‌گر ستون‌های امنیت C هستند.", "Error Handling and Fail-Safe Design: آسیب‌پذیری‌هایی مانند format string، use-after-free، double-free، path traversal و race condition باید در طراحی پیشگیری شوند.", "کاربرد عملی: می‌توانید ورودی نامعتبر را رد کنید، اندازهٔ محاسبات را بررسی نمایید و کد ناامن را با الگوی امن جایگزین کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int rc = -1;\n    if (rc != 0) { fprintf(stderr, \"fail closed and clean up\\n\"); }\n    printf(\"fail-safe design checked\\n\");\n    return 0;\n}",
        "fail closed and clean up\nfail-safe design checked",
        "هیچ ورودی خارجی را قابل‌اعتماد ندانید و برای هر بافر، اندازهٔ آن را همراه خودش نگه دارید.",
        "c");

    add(926,
        "SEI CERT C Coding Standard",
        "در این درس «SEI CERT C Coding Standard» را بررسی می‌کنیم؛ این درس اصول کدنویسی امن، جلوگیری از آسیب‌پذیری‌ها و دفاع در عمق را در C آموزش می‌دهد.",
        ["SEI CERT C Coding Standard: اعتبارسنجی ورودی، بررسی مرزها، جلوگیری از سرریز صحیح و حافظه، و مدیریت مالکیت و طول عمر اشاره‌گر ستون‌های امنیت C هستند.", "SEI CERT C Coding Standard: آسیب‌پذیری‌هایی مانند format string، use-after-free، double-free، path traversal و race condition باید در طراحی پیشگیری شوند.", "کاربرد عملی: می‌توانید ورودی نامعتبر را رد کنید، اندازهٔ محاسبات را بررسی نمایید و کد ناامن را با الگوی امن جایگزین کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"SEI CERT C rules guide secure coding practices\\n\");\n    return 0;\n}",
        "SEI CERT C rules guide secure coding practices",
        "هیچ ورودی خارجی را قابل‌اعتماد ندانید و برای هر بافر، اندازهٔ آن را همراه خودش نگه دارید.",
        "c");

    add(927,
        "Defensive Programming",
        "در این درس «Defensive Programming» را بررسی می‌کنیم؛ این درس اصول کدنویسی امن، جلوگیری از آسیب‌پذیری‌ها و دفاع در عمق را در C آموزش می‌دهد.",
        ["Defensive Programming: اعتبارسنجی ورودی، بررسی مرزها، جلوگیری از سرریز صحیح و حافظه، و مدیریت مالکیت و طول عمر اشاره‌گر ستون‌های امنیت C هستند.", "Defensive Programming: آسیب‌پذیری‌هایی مانند format string، use-after-free، double-free، path traversal و race condition باید در طراحی پیشگیری شوند.", "کاربرد عملی: می‌توانید ورودی نامعتبر را رد کنید، اندازهٔ محاسبات را بررسی نمایید و کد ناامن را با الگوی امن جایگزین کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"Defensive code checks assumptions at trust boundaries\\n\");\n    return 0;\n}",
        "Defensive code checks assumptions at trust boundaries",
        "هیچ ورودی خارجی را قابل‌اعتماد ندانید و برای هر بافر، اندازهٔ آن را همراه خودش نگه دارید.",
        "c");

    add(928,
        "Secure Code Review",
        "در این درس «Secure Code Review» را بررسی می‌کنیم؛ این درس اصول کدنویسی امن، جلوگیری از آسیب‌پذیری‌ها و دفاع در عمق را در C آموزش می‌دهد.",
        ["Secure Code Review: اعتبارسنجی ورودی، بررسی مرزها، جلوگیری از سرریز صحیح و حافظه، و مدیریت مالکیت و طول عمر اشاره‌گر ستون‌های امنیت C هستند.", "Secure Code Review: آسیب‌پذیری‌هایی مانند format string، use-after-free، double-free، path traversal و race condition باید در طراحی پیشگیری شوند.", "کاربرد عملی: می‌توانید ورودی نامعتبر را رد کنید، اندازهٔ محاسبات را بررسی نمایید و کد ناامن را با الگوی امن جایگزین کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"Secure review looks for overflows, leaks, and format strings\\n\");\n    return 0;\n}",
        "Secure review looks for overflows, leaks, and format strings",
        "هیچ ورودی خارجی را قابل‌اعتماد ندانید و برای هر بافر، اندازهٔ آن را همراه خودش نگه دارید.",
        "c");

})();
