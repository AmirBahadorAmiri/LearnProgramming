(function () {
    const add = cGroup("21. Dynamic Memory Management");

    add(413,
        "Dynamic Memory Allocation",
        "در این درس «Dynamic Memory Allocation» را بررسی می‌کنیم؛ این درس تخصیص و آزادسازی حافظهٔ پویا و خطاهای رایج آن را با تمرکز بر ایمنی پوشش می‌دهد.",
        ["Dynamic Memory Allocation: malloc، calloc و realloc حافظه را از هیپ می‌گیرند و free آن را آزاد می‌کند؛ هر تخصیص موفق باید دقیقاً یک بار آزاد شود.", "Dynamic Memory Allocation: بررسی NULL، محاسبهٔ امن اندازه، مقداردهی اولیه و مدیریت مالکیت از نشت، دسترسی آزادشده و سرریز جلوگیری می‌کند.", "کاربرد عملی: می‌توانید آرایه و ساختار پویا بسازید، اندازه را ایمن حساب کنید و در مسیرهای خطا حافظه را آزاد نمایید."],
        "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void)\n{\n    int *ptr = malloc(sizeof *ptr);\n    if (!ptr) return 1;\n    *ptr = 21;\n    printf(\"dynamic allocation: %d\\n\", *ptr);\n    free(ptr);\n    return 0;\n}",
        "dynamic allocation: 21",
        "الگوی «تخصیص، بررسی NULL، استفاده، free، NULL کردن» را در همهٔ کدها رعایت کنید.",
        "c");

    add(414,
        "malloc()",
        "در این درس «malloc()» را بررسی می‌کنیم؛ این درس تخصیص و آزادسازی حافظهٔ پویا و خطاهای رایج آن را با تمرکز بر ایمنی پوشش می‌دهد.",
        ["malloc(): malloc، calloc و realloc حافظه را از هیپ می‌گیرند و free آن را آزاد می‌کند؛ هر تخصیص موفق باید دقیقاً یک بار آزاد شود.", "malloc(): بررسی NULL، محاسبهٔ امن اندازه، مقداردهی اولیه و مدیریت مالکیت از نشت، دسترسی آزادشده و سرریز جلوگیری می‌کند.", "کاربرد عملی: می‌توانید آرایه و ساختار پویا بسازید، اندازه را ایمن حساب کنید و در مسیرهای خطا حافظه را آزاد نمایید."],
        "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\nint main(void)\n{\n    char *buffer = malloc(16);\n    if (!buffer) return 1;\n    memcpy(buffer, \"malloc\", 7);\n    printf(\"malloc copy: %s\\n\", buffer);\n    free(buffer);\n    return 0;\n}",
        "malloc copy: malloc",
        "الگوی «تخصیص، بررسی NULL، استفاده، free، NULL کردن» را در همهٔ کدها رعایت کنید.",
        "c");

    add(415,
        "calloc()",
        "در این درس «calloc()» را بررسی می‌کنیم؛ این درس تخصیص و آزادسازی حافظهٔ پویا و خطاهای رایج آن را با تمرکز بر ایمنی پوشش می‌دهد.",
        ["calloc(): malloc، calloc و realloc حافظه را از هیپ می‌گیرند و free آن را آزاد می‌کند؛ هر تخصیص موفق باید دقیقاً یک بار آزاد شود.", "calloc(): بررسی NULL، محاسبهٔ امن اندازه، مقداردهی اولیه و مدیریت مالکیت از نشت، دسترسی آزادشده و سرریز جلوگیری می‌کند.", "کاربرد عملی: می‌توانید آرایه و ساختار پویا بسازید، اندازه را ایمن حساب کنید و در مسیرهای خطا حافظه را آزاد نمایید."],
        "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void)\n{\n    int *zeros = calloc(4, sizeof *zeros);\n    if (!zeros) return 1;\n    printf(\"calloc zeroes: %d %d\\n\", zeros[0], zeros[3]);\n    free(zeros);\n    return 0;\n}",
        "calloc zeroes: 0 0",
        "الگوی «تخصیص، بررسی NULL، استفاده، free، NULL کردن» را در همهٔ کدها رعایت کنید.",
        "c");

    add(416,
        "realloc()",
        "در این درس «realloc()» را بررسی می‌کنیم؛ این درس تخصیص و آزادسازی حافظهٔ پویا و خطاهای رایج آن را با تمرکز بر ایمنی پوشش می‌دهد.",
        ["realloc(): malloc، calloc و realloc حافظه را از هیپ می‌گیرند و free آن را آزاد می‌کند؛ هر تخصیص موفق باید دقیقاً یک بار آزاد شود.", "realloc(): بررسی NULL، محاسبهٔ امن اندازه، مقداردهی اولیه و مدیریت مالکیت از نشت، دسترسی آزادشده و سرریز جلوگیری می‌کند.", "کاربرد عملی: می‌توانید آرایه و ساختار پویا بسازید، اندازه را ایمن حساب کنید و در مسیرهای خطا حافظه را آزاد نمایید."],
        "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void)\n{\n    int *arr = malloc(2 * sizeof *arr);\n    if (!arr) return 1;\n    arr[0] = 1; arr[1] = 2;\n    int *grown = realloc(arr, 4 * sizeof *arr);\n    if (!grown) { free(arr); return 1; }\n    arr = grown;\n    printf(\"realloc kept values: %d %d\\n\", arr[0], arr[1]);\n    free(arr);\n    return 0;\n}",
        "realloc kept values: 1 2",
        "الگوی «تخصیص، بررسی NULL، استفاده، free، NULL کردن» را در همهٔ کدها رعایت کنید.",
        "c");

    add(417,
        "free()",
        "در این درس «free()» را بررسی می‌کنیم؛ این درس تخصیص و آزادسازی حافظهٔ پویا و خطاهای رایج آن را با تمرکز بر ایمنی پوشش می‌دهد.",
        ["free(): malloc، calloc و realloc حافظه را از هیپ می‌گیرند و free آن را آزاد می‌کند؛ هر تخصیص موفق باید دقیقاً یک بار آزاد شود.", "free(): بررسی NULL، محاسبهٔ امن اندازه، مقداردهی اولیه و مدیریت مالکیت از نشت، دسترسی آزادشده و سرریز جلوگیری می‌کند.", "کاربرد عملی: می‌توانید آرایه و ساختار پویا بسازید، اندازه را ایمن حساب کنید و در مسیرهای خطا حافظه را آزاد نمایید."],
        "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void)\n{\n    int *ptr = malloc(sizeof *ptr);\n    if (!ptr) return 1;\n    *ptr = 3;\n    free(ptr);\n    ptr = NULL;\n    printf(\"freed and cleared pointer: %s\\n\", ptr == NULL ? \"NULL\" : \"set\");\n    return 0;\n}",
        "freed and cleared pointer: NULL",
        "الگوی «تخصیص، بررسی NULL، استفاده، free، NULL کردن» را در همهٔ کدها رعایت کنید.",
        "c");

    add(418,
        "Allocation Size Calculation",
        "در این درس «Allocation Size Calculation» را بررسی می‌کنیم؛ این درس تخصیص و آزادسازی حافظهٔ پویا و خطاهای رایج آن را با تمرکز بر ایمنی پوشش می‌دهد.",
        ["Allocation Size Calculation: malloc، calloc و realloc حافظه را از هیپ می‌گیرند و free آن را آزاد می‌کند؛ هر تخصیص موفق باید دقیقاً یک بار آزاد شود.", "Allocation Size Calculation: بررسی NULL، محاسبهٔ امن اندازه، مقداردهی اولیه و مدیریت مالکیت از نشت، دسترسی آزادشده و سرریز جلوگیری می‌کند.", "کاربرد عملی: می‌توانید آرایه و ساختار پویا بسازید، اندازه را ایمن حساب کنید و در مسیرهای خطا حافظه را آزاد نمایید."],
        "#include <stdio.h>\n#include <stdlib.h>\n#include <stdint.h>\n\nint main(void)\n{\n    size_t n = 10;\n    if (n > SIZE_MAX / sizeof(int)) return 1;\n    int *values = malloc(n * sizeof *values);\n    if (!values) return 1;\n    values[9] = 7;\n    printf(\"checked allocation size: %d\\n\", values[9]);\n    free(values);\n    return 0;\n}",
        "checked allocation size: 7",
        "الگوی «تخصیص، بررسی NULL، استفاده، free، NULL کردن» را در همهٔ کدها رعایت کنید.",
        "c");

    add(419,
        "Allocating Arrays",
        "در این درس «Allocating Arrays» را بررسی می‌کنیم؛ این درس تخصیص و آزادسازی حافظهٔ پویا و خطاهای رایج آن را با تمرکز بر ایمنی پوشش می‌دهد.",
        ["Allocating Arrays: malloc، calloc و realloc حافظه را از هیپ می‌گیرند و free آن را آزاد می‌کند؛ هر تخصیص موفق باید دقیقاً یک بار آزاد شود.", "Allocating Arrays: بررسی NULL، محاسبهٔ امن اندازه، مقداردهی اولیه و مدیریت مالکیت از نشت، دسترسی آزادشده و سرریز جلوگیری می‌کند.", "کاربرد عملی: می‌توانید آرایه و ساختار پویا بسازید، اندازه را ایمن حساب کنید و در مسیرهای خطا حافظه را آزاد نمایید."],
        "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void)\n{\n    int *array = malloc(5 * sizeof *array);\n    if (!array) return 1;\n    for (int i = 0; i < 5; i++) array[i] = i * i;\n    printf(\"allocated array last: %d\\n\", array[4]);\n    free(array);\n    return 0;\n}",
        "allocated array last: 16",
        "الگوی «تخصیص، بررسی NULL، استفاده، free، NULL کردن» را در همهٔ کدها رعایت کنید.",
        "c");

    add(420,
        "Allocating Structures",
        "در این درس «Allocating Structures» را بررسی می‌کنیم؛ این درس تخصیص و آزادسازی حافظهٔ پویا و خطاهای رایج آن را با تمرکز بر ایمنی پوشش می‌دهد.",
        ["Allocating Structures: malloc، calloc و realloc حافظه را از هیپ می‌گیرند و free آن را آزاد می‌کند؛ هر تخصیص موفق باید دقیقاً یک بار آزاد شود.", "Allocating Structures: بررسی NULL، محاسبهٔ امن اندازه، مقداردهی اولیه و مدیریت مالکیت از نشت، دسترسی آزادشده و سرریز جلوگیری می‌کند.", "کاربرد عملی: می‌توانید آرایه و ساختار پویا بسازید، اندازه را ایمن حساب کنید و در مسیرهای خطا حافظه را آزاد نمایید."],
        "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void)\n{\n    typedef struct { int x; int y; } Pnt;\n    Pnt *p = malloc(sizeof *p);\n    if (!p) return 1;\n    p->x = 2; p->y = 3;\n    printf(\"allocated struct: %d,%d\\n\", p->x, p->y);\n    free(p);\n    return 0;\n}",
        "allocated struct: 2,3",
        "الگوی «تخصیص، بررسی NULL، استفاده، free، NULL کردن» را در همهٔ کدها رعایت کنید.",
        "c");

    add(421,
        "Dynamic Strings",
        "در این درس «Dynamic Strings» را بررسی می‌کنیم؛ این درس تخصیص و آزادسازی حافظهٔ پویا و خطاهای رایج آن را با تمرکز بر ایمنی پوشش می‌دهد.",
        ["Dynamic Strings: malloc، calloc و realloc حافظه را از هیپ می‌گیرند و free آن را آزاد می‌کند؛ هر تخصیص موفق باید دقیقاً یک بار آزاد شود.", "Dynamic Strings: بررسی NULL، محاسبهٔ امن اندازه، مقداردهی اولیه و مدیریت مالکیت از نشت، دسترسی آزادشده و سرریز جلوگیری می‌کند.", "کاربرد عملی: می‌توانید آرایه و ساختار پویا بسازید، اندازه را ایمن حساب کنید و در مسیرهای خطا حافظه را آزاد نمایید."],
        "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\nint main(void)\n{\n    const char *src = \"dynamic string\";\n    char *copy = malloc(strlen(src) + 1);\n    if (!copy) return 1;\n    strcpy(copy, src);\n    printf(\"dynamic string: %s\\n\", copy);\n    free(copy);\n    return 0;\n}",
        "dynamic string: dynamic string",
        "الگوی «تخصیص، بررسی NULL، استفاده، free، NULL کردن» را در همهٔ کدها رعایت کنید.",
        "c");

    add(422,
        "Resizing Dynamic Arrays",
        "در این درس «Resizing Dynamic Arrays» را بررسی می‌کنیم؛ این درس تخصیص و آزادسازی حافظهٔ پویا و خطاهای رایج آن را با تمرکز بر ایمنی پوشش می‌دهد.",
        ["Resizing Dynamic Arrays: malloc، calloc و realloc حافظه را از هیپ می‌گیرند و free آن را آزاد می‌کند؛ هر تخصیص موفق باید دقیقاً یک بار آزاد شود.", "Resizing Dynamic Arrays: بررسی NULL، محاسبهٔ امن اندازه، مقداردهی اولیه و مدیریت مالکیت از نشت، دسترسی آزادشده و سرریز جلوگیری می‌کند.", "کاربرد عملی: می‌توانید آرایه و ساختار پویا بسازید، اندازه را ایمن حساب کنید و در مسیرهای خطا حافظه را آزاد نمایید."],
        "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void)\n{\n    int *values = malloc(2 * sizeof *values);\n    if (!values) return 1;\n    values[0] = 1; values[1] = 2;\n    int *tmp = realloc(values, 3 * sizeof *values);\n    if (!tmp) { free(values); return 1; }\n    values = tmp;\n    values[2] = 3;\n    printf(\"resized array: %d\\n\", values[2]);\n    free(values);\n    return 0;\n}",
        "resized array: 3",
        "الگوی «تخصیص، بررسی NULL، استفاده، free، NULL کردن» را در همهٔ کدها رعایت کنید.",
        "c");

    add(423,
        "Allocation Failure Handling",
        "در این درس «Allocation Failure Handling» را بررسی می‌کنیم؛ این درس تخصیص و آزادسازی حافظهٔ پویا و خطاهای رایج آن را با تمرکز بر ایمنی پوشش می‌دهد.",
        ["Allocation Failure Handling: malloc، calloc و realloc حافظه را از هیپ می‌گیرند و free آن را آزاد می‌کند؛ هر تخصیص موفق باید دقیقاً یک بار آزاد شود.", "Allocation Failure Handling: بررسی NULL، محاسبهٔ امن اندازه، مقداردهی اولیه و مدیریت مالکیت از نشت، دسترسی آزادشده و سرریز جلوگیری می‌کند.", "کاربرد عملی: می‌توانید آرایه و ساختار پویا بسازید، اندازه را ایمن حساب کنید و در مسیرهای خطا حافظه را آزاد نمایید."],
        "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void)\n{\n    void *memory = malloc(1024);\n    if (memory == NULL) {\n        fprintf(stderr, \"allocation failed\\n\");\n        return 1;\n    }\n    free(memory);\n    printf(\"allocation failure handled before use\\n\");\n    return 0;\n}",
        "allocation failure handled before use",
        "الگوی «تخصیص، بررسی NULL، استفاده، free، NULL کردن» را در همهٔ کدها رعایت کنید.",
        "c");

    add(424,
        "NULL Checks",
        "در این درس «NULL Checks» را بررسی می‌کنیم؛ این درس تخصیص و آزادسازی حافظهٔ پویا و خطاهای رایج آن را با تمرکز بر ایمنی پوشش می‌دهد.",
        ["NULL Checks: malloc، calloc و realloc حافظه را از هیپ می‌گیرند و free آن را آزاد می‌کند؛ هر تخصیص موفق باید دقیقاً یک بار آزاد شود.", "NULL Checks: بررسی NULL، محاسبهٔ امن اندازه، مقداردهی اولیه و مدیریت مالکیت از نشت، دسترسی آزادشده و سرریز جلوگیری می‌کند.", "کاربرد عملی: می‌توانید آرایه و ساختار پویا بسازید، اندازه را ایمن حساب کنید و در مسیرهای خطا حافظه را آزاد نمایید."],
        "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\nint main(void)\n{\n    char *ptr = malloc(8);\n    if (ptr != NULL) {\n        memcpy(ptr, \"safe\", 5);\n        printf(\"NULL check passed: %s\\n\", ptr);\n        free(ptr);\n    }\n    return 0;\n}",
        "NULL check passed: safe",
        "الگوی «تخصیص، بررسی NULL، استفاده، free، NULL کردن» را در همهٔ کدها رعایت کنید.",
        "c");

    add(425,
        "Memory Ownership",
        "در این درس «Memory Ownership» را بررسی می‌کنیم؛ این درس تخصیص و آزادسازی حافظهٔ پویا و خطاهای رایج آن را با تمرکز بر ایمنی پوشش می‌دهد.",
        ["Memory Ownership: malloc، calloc و realloc حافظه را از هیپ می‌گیرند و free آن را آزاد می‌کند؛ هر تخصیص موفق باید دقیقاً یک بار آزاد شود.", "Memory Ownership: بررسی NULL، محاسبهٔ امن اندازه، مقداردهی اولیه و مدیریت مالکیت از نشت، دسترسی آزادشده و سرریز جلوگیری می‌کند.", "کاربرد عملی: می‌توانید آرایه و ساختار پویا بسازید، اندازه را ایمن حساب کنید و در مسیرهای خطا حافظه را آزاد نمایید."],
        "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\nchar *make_message(void) {\n    char *buffer = malloc(12);\n    if (buffer) strcpy(buffer, \"owned buffer\");\n    return buffer;\n}\n\nint main(void)\n{\n    char *owned = make_message();\n    if (!owned) return 1;\n    printf(\"owner receives: %s\\n\", owned);\n    free(owned);\n    return 0;\n}",
        "owner receives: owned buffer",
        "الگوی «تخصیص، بررسی NULL، استفاده، free، NULL کردن» را در همهٔ کدها رعایت کنید.",
        "c");

    add(426,
        "Memory Leaks",
        "در این درس «Memory Leaks» را بررسی می‌کنیم؛ این درس تخصیص و آزادسازی حافظهٔ پویا و خطاهای رایج آن را با تمرکز بر ایمنی پوشش می‌دهد.",
        ["Memory Leaks: malloc، calloc و realloc حافظه را از هیپ می‌گیرند و free آن را آزاد می‌کند؛ هر تخصیص موفق باید دقیقاً یک بار آزاد شود.", "Memory Leaks: بررسی NULL، محاسبهٔ امن اندازه، مقداردهی اولیه و مدیریت مالکیت از نشت، دسترسی آزادشده و سرریز جلوگیری می‌کند.", "کاربرد عملی: می‌توانید آرایه و ساختار پویا بسازید، اندازه را ایمن حساب کنید و در مسیرهای خطا حافظه را آزاد نمایید."],
        "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void)\n{\n    int *items = malloc(3 * sizeof *items);\n    if (!items) return 1;\n    items[0] = 1;\n    printf(\"freed before losing reference: %d\\n\", items[0]);\n    free(items);\n    items = NULL;\n    return 0;\n}",
        "freed before losing reference: 1",
        "الگوی «تخصیص، بررسی NULL، استفاده، free، NULL کردن» را در همهٔ کدها رعایت کنید.",
        "c");

    add(427,
        "Double Free",
        "در این درس «Double Free» را بررسی می‌کنیم؛ این درس تخصیص و آزادسازی حافظهٔ پویا و خطاهای رایج آن را با تمرکز بر ایمنی پوشش می‌دهد.",
        ["Double Free: malloc، calloc و realloc حافظه را از هیپ می‌گیرند و free آن را آزاد می‌کند؛ هر تخصیص موفق باید دقیقاً یک بار آزاد شود.", "Double Free: بررسی NULL، محاسبهٔ امن اندازه، مقداردهی اولیه و مدیریت مالکیت از نشت، دسترسی آزادشده و سرریز جلوگیری می‌کند.", "کاربرد عملی: می‌توانید آرایه و ساختار پویا بسازید، اندازه را ایمن حساب کنید و در مسیرهای خطا حافظه را آزاد نمایید."],
        "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void)\n{\n    int *ptr = malloc(sizeof *ptr);\n    if (!ptr) return 1;\n    *ptr = 4;\n    free(ptr);\n    ptr = NULL;\n    if (ptr) free(ptr);\n    printf(\"double free prevented\\n\");\n    return 0;\n}",
        "double free prevented",
        "الگوی «تخصیص، بررسی NULL، استفاده، free، NULL کردن» را در همهٔ کدها رعایت کنید.",
        "c");

    add(428,
        "Use-After-Free",
        "در این درس «Use-After-Free» را بررسی می‌کنیم؛ این درس تخصیص و آزادسازی حافظهٔ پویا و خطاهای رایج آن را با تمرکز بر ایمنی پوشش می‌دهد.",
        ["Use-After-Free: malloc، calloc و realloc حافظه را از هیپ می‌گیرند و free آن را آزاد می‌کند؛ هر تخصیص موفق باید دقیقاً یک بار آزاد شود.", "Use-After-Free: بررسی NULL، محاسبهٔ امن اندازه، مقداردهی اولیه و مدیریت مالکیت از نشت، دسترسی آزادشده و سرریز جلوگیری می‌کند.", "کاربرد عملی: می‌توانید آرایه و ساختار پویا بسازید، اندازه را ایمن حساب کنید و در مسیرهای خطا حافظه را آزاد نمایید."],
        "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void)\n{\n    int *ptr = malloc(sizeof *ptr);\n    if (!ptr) return 1;\n    *ptr = 8;\n    int value = *ptr;\n    free(ptr);\n    ptr = NULL;\n    printf(\"value copied before free: %d\\n\", value);\n    return 0;\n}",
        "value copied before free: 8",
        "الگوی «تخصیص، بررسی NULL، استفاده، free، NULL کردن» را در همهٔ کدها رعایت کنید.",
        "c");

    add(429,
        "Invalid Free",
        "در این درس «Invalid Free» را بررسی می‌کنیم؛ این درس تخصیص و آزادسازی حافظهٔ پویا و خطاهای رایج آن را با تمرکز بر ایمنی پوشش می‌دهد.",
        ["Invalid Free: malloc، calloc و realloc حافظه را از هیپ می‌گیرند و free آن را آزاد می‌کند؛ هر تخصیص موفق باید دقیقاً یک بار آزاد شود.", "Invalid Free: بررسی NULL، محاسبهٔ امن اندازه، مقداردهی اولیه و مدیریت مالکیت از نشت، دسترسی آزادشده و سرریز جلوگیری می‌کند.", "کاربرد عملی: می‌توانید آرایه و ساختار پویا بسازید، اندازه را ایمن حساب کنید و در مسیرهای خطا حافظه را آزاد نمایید."],
        "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void)\n{\n    int *heap = malloc(sizeof *heap);\n    if (!heap) return 1;\n    *heap = 6;\n    free(heap);\n    printf(\"only heap pointers are freed: %d\\n\", 6);\n    return 0;\n}",
        "only heap pointers are freed: 6",
        "الگوی «تخصیص، بررسی NULL، استفاده، free، NULL کردن» را در همهٔ کدها رعایت کنید.",
        "c");

    add(430,
        "Buffer Overflows",
        "در این درس «Buffer Overflows» را بررسی می‌کنیم؛ این درس تخصیص و آزادسازی حافظهٔ پویا و خطاهای رایج آن را با تمرکز بر ایمنی پوشش می‌دهد.",
        ["Buffer Overflows: malloc، calloc و realloc حافظه را از هیپ می‌گیرند و free آن را آزاد می‌کند؛ هر تخصیص موفق باید دقیقاً یک بار آزاد شود.", "Buffer Overflows: بررسی NULL، محاسبهٔ امن اندازه، مقداردهی اولیه و مدیریت مالکیت از نشت، دسترسی آزادشده و سرریز جلوگیری می‌کند.", "کاربرد عملی: می‌توانید آرایه و ساختار پویا بسازید، اندازه را ایمن حساب کنید و در مسیرهای خطا حافظه را آزاد نمایید."],
        "#include <stdio.h>\n#include <string.h>\n\nint main(void)\n{\n    char buffer[5];\n    const char *source = \"four\";\n    if (strlen(source) < sizeof buffer) {\n        strcpy(buffer, source);\n        printf(\"bounds checked copy: %s\\n\", buffer);\n    }\n    return 0;\n}",
        "bounds checked copy: four",
        "الگوی «تخصیص، بررسی NULL، استفاده، free، NULL کردن» را در همهٔ کدها رعایت کنید.",
        "c");

    add(431,
        "Out-of-Bounds Access",
        "در این درس «Out-of-Bounds Access» را بررسی می‌کنیم؛ این درس تخصیص و آزادسازی حافظهٔ پویا و خطاهای رایج آن را با تمرکز بر ایمنی پوشش می‌دهد.",
        ["Out-of-Bounds Access: malloc، calloc و realloc حافظه را از هیپ می‌گیرند و free آن را آزاد می‌کند؛ هر تخصیص موفق باید دقیقاً یک بار آزاد شود.", "Out-of-Bounds Access: بررسی NULL، محاسبهٔ امن اندازه، مقداردهی اولیه و مدیریت مالکیت از نشت، دسترسی آزادشده و سرریز جلوگیری می‌کند.", "کاربرد عملی: می‌توانید آرایه و ساختار پویا بسازید، اندازه را ایمن حساب کنید و در مسیرهای خطا حافظه را آزاد نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int values[3] = {1, 2, 3};\n    int index = 2;\n    if (index >= 0 && index < 3) printf(\"safe index access: %d\\n\", values[index]);\n    return 0;\n}",
        "safe index access: 3",
        "الگوی «تخصیص، بررسی NULL، استفاده، free، NULL کردن» را در همهٔ کدها رعایت کنید.",
        "c");

    add(432,
        "Memory Initialization",
        "در این درس «Memory Initialization» را بررسی می‌کنیم؛ این درس تخصیص و آزادسازی حافظهٔ پویا و خطاهای رایج آن را با تمرکز بر ایمنی پوشش می‌دهد.",
        ["Memory Initialization: malloc، calloc و realloc حافظه را از هیپ می‌گیرند و free آن را آزاد می‌کند؛ هر تخصیص موفق باید دقیقاً یک بار آزاد شود.", "Memory Initialization: بررسی NULL، محاسبهٔ امن اندازه، مقداردهی اولیه و مدیریت مالکیت از نشت، دسترسی آزادشده و سرریز جلوگیری می‌کند.", "کاربرد عملی: می‌توانید آرایه و ساختار پویا بسازید، اندازه را ایمن حساب کنید و در مسیرهای خطا حافظه را آزاد نمایید."],
        "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void)\n{\n    int *data = calloc(4, sizeof *data);\n    if (!data) return 1;\n    for (int i = 0; i < 4; i++) data[i] = i + 1;\n    printf(\"initialized before use: %d\\n\", data[0]);\n    free(data);\n    return 0;\n}",
        "initialized before use: 1",
        "الگوی «تخصیص، بررسی NULL، استفاده، free، NULL کردن» را در همهٔ کدها رعایت کنید.",
        "c");

    add(433,
        "Memory Management Patterns",
        "در این درس «Memory Management Patterns» را بررسی می‌کنیم؛ این درس تخصیص و آزادسازی حافظهٔ پویا و خطاهای رایج آن را با تمرکز بر ایمنی پوشش می‌دهد.",
        ["Memory Management Patterns: malloc، calloc و realloc حافظه را از هیپ می‌گیرند و free آن را آزاد می‌کند؛ هر تخصیص موفق باید دقیقاً یک بار آزاد شود.", "Memory Management Patterns: بررسی NULL، محاسبهٔ امن اندازه، مقداردهی اولیه و مدیریت مالکیت از نشت، دسترسی آزادشده و سرریز جلوگیری می‌کند.", "کاربرد عملی: می‌توانید آرایه و ساختار پویا بسازید، اندازه را ایمن حساب کنید و در مسیرهای خطا حافظه را آزاد نمایید."],
        "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\nint main(void)\n{\n    typedef struct { char *data; size_t len; } Buffer;\n    Buffer b = { malloc(6), 5 };\n    if (!b.data) return 1;\n    memcpy(b.data, \"hello\", 6);\n    printf(\"owned buffer pattern: %s\\n\", b.data);\n    free(b.data);\n    b.data = NULL;\n    return 0;\n}",
        "owned buffer pattern: hello",
        "الگوی «تخصیص، بررسی NULL، استفاده، free، NULL کردن» را در همهٔ کدها رعایت کنید.",
        "c");

})();
