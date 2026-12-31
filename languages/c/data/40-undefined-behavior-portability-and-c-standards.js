(function () {
    const add = cGroup("40. Undefined Behavior, Portability and C Standards");

    add(807,
        "Undefined Behavior",
        "در این درس «Undefined Behavior» را بررسی می‌کنیم؛ این درس رفتار نامعین، قابلیت حمل و تفاوت استانداردهای C را از C89 تا C23 توضیح می‌دهد.",
        ["Undefined Behavior: رفتار نامعین، غیرمشخص و وابسته به پیاده‌سازی مفاهیم متفاوتی هستند و قوانین aliasing، سرریز و ترتیب ارزیابی اهمیت دارند.", "Undefined Behavior: هر نسخهٔ استاندارد C امکانات جدیدی افزوده است و کد قابل‌حمل باید به استاندارد هدف و پشتیبانی کامپایلر پایبند باشد.", "کاربرد عملی: می‌توانید کد خود را برای پورتابیلیتی بررسی کنید، از UB پرهیز نمایید و ماکروی نسخهٔ استاندارد را تشخیص دهید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int safe = 10;\n    printf(\"undefined behavior must be avoided by design: %d\\n\", safe);\n    return 0;\n}",
        "undefined behavior must be avoided by design: 10",
        "هنگام کامپایل با `-std=c11 -pedantic -Wall -Wextra` رفتار وابسته به پیاده‌سازی را زودتر پیدا می‌کنید.",
        "c");

    add(808,
        "Unspecified Behavior",
        "در این درس «Unspecified Behavior» را بررسی می‌کنیم؛ این درس رفتار نامعین، قابلیت حمل و تفاوت استانداردهای C را از C89 تا C23 توضیح می‌دهد.",
        ["Unspecified Behavior: رفتار نامعین، غیرمشخص و وابسته به پیاده‌سازی مفاهیم متفاوتی هستند و قوانین aliasing، سرریز و ترتیب ارزیابی اهمیت دارند.", "Unspecified Behavior: هر نسخهٔ استاندارد C امکانات جدیدی افزوده است و کد قابل‌حمل باید به استاندارد هدف و پشتیبانی کامپایلر پایبند باشد.", "کاربرد عملی: می‌توانید کد خود را برای پورتابیلیتی بررسی کنید، از UB پرهیز نمایید و ماکروی نسخهٔ استاندارد را تشخیص دهید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int values[2] = {1, 2};\n    printf(\"unspecified evaluation order is avoided: %d\\n\", values[0]);\n    return 0;\n}",
        "unspecified evaluation order is avoided: 1",
        "هنگام کامپایل با `-std=c11 -pedantic -Wall -Wextra` رفتار وابسته به پیاده‌سازی را زودتر پیدا می‌کنید.",
        "c");

    add(809,
        "Implementation-Defined Behavior",
        "در این درس «Implementation-Defined Behavior» را بررسی می‌کنیم؛ این درس رفتار نامعین، قابلیت حمل و تفاوت استانداردهای C را از C89 تا C23 توضیح می‌دهد.",
        ["Implementation-Defined Behavior: رفتار نامعین، غیرمشخص و وابسته به پیاده‌سازی مفاهیم متفاوتی هستند و قوانین aliasing، سرریز و ترتیب ارزیابی اهمیت دارند.", "Implementation-Defined Behavior: هر نسخهٔ استاندارد C امکانات جدیدی افزوده است و کد قابل‌حمل باید به استاندارد هدف و پشتیبانی کامپایلر پایبند باشد.", "کاربرد عملی: می‌توانید کد خود را برای پورتابیلیتی بررسی کنید، از UB پرهیز نمایید و ماکروی نسخهٔ استاندارد را تشخیص دهید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"implementation-defined behavior depends on the platform\\n\");\n    return 0;\n}",
        "implementation-defined behavior depends on the platform",
        "هنگام کامپایل با `-std=c11 -pedantic -Wall -Wextra` رفتار وابسته به پیاده‌سازی را زودتر پیدا می‌کنید.",
        "c");

    add(810,
        "Sequence and Evaluation Rules",
        "در این درس «Sequence and Evaluation Rules» را بررسی می‌کنیم؛ این درس رفتار نامعین، قابلیت حمل و تفاوت استانداردهای C را از C89 تا C23 توضیح می‌دهد.",
        ["Sequence and Evaluation Rules: رفتار نامعین، غیرمشخص و وابسته به پیاده‌سازی مفاهیم متفاوتی هستند و قوانین aliasing، سرریز و ترتیب ارزیابی اهمیت دارند.", "Sequence and Evaluation Rules: هر نسخهٔ استاندارد C امکانات جدیدی افزوده است و کد قابل‌حمل باید به استاندارد هدف و پشتیبانی کامپایلر پایبند باشد.", "کاربرد عملی: می‌توانید کد خود را برای پورتابیلیتی بررسی کنید، از UB پرهیز نمایید و ماکروی نسخهٔ استاندارد را تشخیص دهید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int a = 1;\n    int b = a + 2;\n    printf(\"sequenced statements give predictable order: %d\\n\", b);\n    return 0;\n}",
        "sequenced statements give predictable order: 3",
        "هنگام کامپایل با `-std=c11 -pedantic -Wall -Wextra` رفتار وابسته به پیاده‌سازی را زودتر پیدا می‌کنید.",
        "c");

    add(811,
        "Strict Aliasing Rules",
        "در این درس «Strict Aliasing Rules» را بررسی می‌کنیم؛ این درس رفتار نامعین، قابلیت حمل و تفاوت استانداردهای C را از C89 تا C23 توضیح می‌دهد.",
        ["Strict Aliasing Rules: رفتار نامعین، غیرمشخص و وابسته به پیاده‌سازی مفاهیم متفاوتی هستند و قوانین aliasing، سرریز و ترتیب ارزیابی اهمیت دارند.", "Strict Aliasing Rules: هر نسخهٔ استاندارد C امکانات جدیدی افزوده است و کد قابل‌حمل باید به استاندارد هدف و پشتیبانی کامپایلر پایبند باشد.", "کاربرد عملی: می‌توانید کد خود را برای پورتابیلیتی بررسی کنید، از UB پرهیز نمایید و ماکروی نسخهٔ استاندارد را تشخیص دهید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int value = 5;\n    void *ptr = &value;\n    printf(\"access objects through compatible types: %d\\n\", *(int *)ptr);\n    return 0;\n}",
        "access objects through compatible types: 5",
        "هنگام کامپایل با `-std=c11 -pedantic -Wall -Wextra` رفتار وابسته به پیاده‌سازی را زودتر پیدا می‌کنید.",
        "c");

    add(812,
        "Integer Overflow Rules",
        "در این درس «Integer Overflow Rules» را بررسی می‌کنیم؛ این درس رفتار نامعین، قابلیت حمل و تفاوت استانداردهای C را از C89 تا C23 توضیح می‌دهد.",
        ["Integer Overflow Rules: رفتار نامعین، غیرمشخص و وابسته به پیاده‌سازی مفاهیم متفاوتی هستند و قوانین aliasing، سرریز و ترتیب ارزیابی اهمیت دارند.", "Integer Overflow Rules: هر نسخهٔ استاندارد C امکانات جدیدی افزوده است و کد قابل‌حمل باید به استاندارد هدف و پشتیبانی کامپایلر پایبند باشد.", "کاربرد عملی: می‌توانید کد خود را برای پورتابیلیتی بررسی کنید، از UB پرهیز نمایید و ماکروی نسخهٔ استاندارد را تشخیص دهید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    unsigned int wrap = 4000000000u;\n    printf(\"unsigned overflow is defined modulo 2^N: %u\\n\", wrap + 1u);\n    return 0;\n}",
        "unsigned overflow is defined modulo 2^N: 4000000001",
        "هنگام کامپایل با `-std=c11 -pedantic -Wall -Wextra` رفتار وابسته به پیاده‌سازی را زودتر پیدا می‌کنید.",
        "c");

    add(813,
        "Pointer Provenance Concepts",
        "در این درس «Pointer Provenance Concepts» را بررسی می‌کنیم؛ این درس رفتار نامعین، قابلیت حمل و تفاوت استانداردهای C را از C89 تا C23 توضیح می‌دهد.",
        ["Pointer Provenance Concepts: رفتار نامعین، غیرمشخص و وابسته به پیاده‌سازی مفاهیم متفاوتی هستند و قوانین aliasing، سرریز و ترتیب ارزیابی اهمیت دارند.", "Pointer Provenance Concepts: هر نسخهٔ استاندارد C امکانات جدیدی افزوده است و کد قابل‌حمل باید به استاندارد هدف و پشتیبانی کامپایلر پایبند باشد.", "کاربرد عملی: می‌توانید کد خود را برای پورتابیلیتی بررسی کنید، از UB پرهیز نمایید و ماکروی نسخهٔ استاندارد را تشخیص دهید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int array[3] = {1, 2, 3};\n    int *ptr = array;\n    printf(\"pointer provenance within array: %d\\n\", ptr[2]);\n    return 0;\n}",
        "pointer provenance within array: 3",
        "هنگام کامپایل با `-std=c11 -pedantic -Wall -Wextra` رفتار وابسته به پیاده‌سازی را زودتر پیدا می‌کنید.",
        "c");

    add(814,
        "Effective Type Rules",
        "در این درس «Effective Type Rules» را بررسی می‌کنیم؛ این درس رفتار نامعین، قابلیت حمل و تفاوت استانداردهای C را از C89 تا C23 توضیح می‌دهد.",
        ["Effective Type Rules: رفتار نامعین، غیرمشخص و وابسته به پیاده‌سازی مفاهیم متفاوتی هستند و قوانین aliasing، سرریز و ترتیب ارزیابی اهمیت دارند.", "Effective Type Rules: هر نسخهٔ استاندارد C امکانات جدیدی افزوده است و کد قابل‌حمل باید به استاندارد هدف و پشتیبانی کامپایلر پایبند باشد.", "کاربرد عملی: می‌توانید کد خود را برای پورتابیلیتی بررسی کنید، از UB پرهیز نمایید و ماکروی نسخهٔ استاندارد را تشخیص دهید."],
        "#include <stdio.h>\n#include <string.h>\n\nint main(void)\n{\n    double value = 2.5;\n    unsigned char bytes[sizeof value];\n    memcpy(bytes, &value, sizeof value);\n    printf(\"object representation copied safely: %zu bytes\\n\", sizeof bytes);\n    return 0;\n}",
        "object representation copied safely: 8 bytes",
        "هنگام کامپایل با `-std=c11 -pedantic -Wall -Wextra` رفتار وابسته به پیاده‌سازی را زودتر پیدا می‌کنید.",
        "c");

    add(815,
        "Alignment and Object Representation",
        "در این درس «Alignment and Object Representation» را بررسی می‌کنیم؛ این درس رفتار نامعین، قابلیت حمل و تفاوت استانداردهای C را از C89 تا C23 توضیح می‌دهد.",
        ["Alignment and Object Representation: رفتار نامعین، غیرمشخص و وابسته به پیاده‌سازی مفاهیم متفاوتی هستند و قوانین aliasing، سرریز و ترتیب ارزیابی اهمیت دارند.", "Alignment and Object Representation: هر نسخهٔ استاندارد C امکانات جدیدی افزوده است و کد قابل‌حمل باید به استاندارد هدف و پشتیبانی کامپایلر پایبند باشد.", "کاربرد عملی: می‌توانید کد خود را برای پورتابیلیتی بررسی کنید، از UB پرهیز نمایید و ماکروی نسخهٔ استاندارد را تشخیص دهید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"alignment of double: %zu\\n\", _Alignof(double));\n    return 0;\n}",
        "alignment of double: 8",
        "هنگام کامپایل با `-std=c11 -pedantic -Wall -Wextra` رفتار وابسته به پیاده‌سازی را زودتر پیدا می‌کنید.",
        "c");

    add(816,
        "Portable C Programming",
        "در این درس «Portable C Programming» را بررسی می‌کنیم؛ این درس رفتار نامعین، قابلیت حمل و تفاوت استانداردهای C را از C89 تا C23 توضیح می‌دهد.",
        ["Portable C Programming: رفتار نامعین، غیرمشخص و وابسته به پیاده‌سازی مفاهیم متفاوتی هستند و قوانین aliasing، سرریز و ترتیب ارزیابی اهمیت دارند.", "Portable C Programming: هر نسخهٔ استاندارد C امکانات جدیدی افزوده است و کد قابل‌حمل باید به استاندارد هدف و پشتیبانی کامپایلر پایبند باشد.", "کاربرد عملی: می‌توانید کد خود را برای پورتابیلیتی بررسی کنید، از UB پرهیز نمایید و ماکروی نسخهٔ استاندارد را تشخیص دهید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"portable C sticks to standard types and behavior\\n\");\n    return 0;\n}",
        "portable C sticks to standard types and behavior",
        "هنگام کامپایل با `-std=c11 -pedantic -Wall -Wextra` رفتار وابسته به پیاده‌سازی را زودتر پیدا می‌کنید.",
        "c");

    add(817,
        "Compiler Extensions",
        "در این درس «Compiler Extensions» را بررسی می‌کنیم؛ این درس رفتار نامعین، قابلیت حمل و تفاوت استانداردهای C را از C89 تا C23 توضیح می‌دهد.",
        ["Compiler Extensions: رفتار نامعین، غیرمشخص و وابسته به پیاده‌سازی مفاهیم متفاوتی هستند و قوانین aliasing، سرریز و ترتیب ارزیابی اهمیت دارند.", "Compiler Extensions: هر نسخهٔ استاندارد C امکانات جدیدی افزوده است و کد قابل‌حمل باید به استاندارد هدف و پشتیبانی کامپایلر پایبند باشد.", "کاربرد عملی: می‌توانید کد خود را برای پورتابیلیتی بررسی کنید، از UB پرهیز نمایید و ماکروی نسخهٔ استاندارد را تشخیص دهید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"compiler extensions should be isolated behind feature checks\\n\");\n    return 0;\n}",
        "compiler extensions should be isolated behind feature checks",
        "هنگام کامپایل با `-std=c11 -pedantic -Wall -Wextra` رفتار وابسته به پیاده‌سازی را زودتر پیدا می‌کنید.",
        "c");

    add(818,
        "Freestanding vs Hosted Environments",
        "در این درس «Freestanding vs Hosted Environments» را بررسی می‌کنیم؛ این درس رفتار نامعین، قابلیت حمل و تفاوت استانداردهای C را از C89 تا C23 توضیح می‌دهد.",
        ["Freestanding vs Hosted Environments: رفتار نامعین، غیرمشخص و وابسته به پیاده‌سازی مفاهیم متفاوتی هستند و قوانین aliasing، سرریز و ترتیب ارزیابی اهمیت دارند.", "Freestanding vs Hosted Environments: هر نسخهٔ استاندارد C امکانات جدیدی افزوده است و کد قابل‌حمل باید به استاندارد هدف و پشتیبانی کامپایلر پایبند باشد.", "کاربرد عملی: می‌توانید کد خود را برای پورتابیلیتی بررسی کنید، از UB پرهیز نمایید و ماکروی نسخهٔ استاندارد را تشخیص دهید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"hosted C provides main and the standard library\\n\");\n    return 0;\n}",
        "hosted C provides main and the standard library",
        "هنگام کامپایل با `-std=c11 -pedantic -Wall -Wextra` رفتار وابسته به پیاده‌سازی را زودتر پیدا می‌کنید.",
        "c");

    add(819,
        "C89 and C90",
        "در این درس «C89 and C90» را بررسی می‌کنیم؛ این درس رفتار نامعین، قابلیت حمل و تفاوت استانداردهای C را از C89 تا C23 توضیح می‌دهد.",
        ["C89 and C90: رفتار نامعین، غیرمشخص و وابسته به پیاده‌سازی مفاهیم متفاوتی هستند و قوانین aliasing، سرریز و ترتیب ارزیابی اهمیت دارند.", "C89 and C90: هر نسخهٔ استاندارد C امکانات جدیدی افزوده است و کد قابل‌حمل باید به استاندارد هدف و پشتیبانی کامپایلر پایبند باشد.", "کاربرد عملی: می‌توانید کد خود را برای پورتابیلیتی بررسی کنید، از UB پرهیز نمایید و ماکروی نسخهٔ استاندارد را تشخیص دهید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"C89/C90 introduced the first ANSI standard\\n\");\n    return 0;\n}",
        "C89/C90 introduced the first ANSI standard",
        "هنگام کامپایل با `-std=c11 -pedantic -Wall -Wextra` رفتار وابسته به پیاده‌سازی را زودتر پیدا می‌کنید.",
        "c");

    add(820,
        "C95",
        "در این درس «C95» را بررسی می‌کنیم؛ این درس رفتار نامعین، قابلیت حمل و تفاوت استانداردهای C را از C89 تا C23 توضیح می‌دهد.",
        ["C95: رفتار نامعین، غیرمشخص و وابسته به پیاده‌سازی مفاهیم متفاوتی هستند و قوانین aliasing، سرریز و ترتیب ارزیابی اهمیت دارند.", "C95: هر نسخهٔ استاندارد C امکانات جدیدی افزوده است و کد قابل‌حمل باید به استاندارد هدف و پشتیبانی کامپایلر پایبند باشد.", "کاربرد عملی: می‌توانید کد خود را برای پورتابیلیتی بررسی کنید، از UB پرهیز نمایید و ماکروی نسخهٔ استاندارد را تشخیص دهید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"C95 added wide-character support and corrections\\n\");\n    return 0;\n}",
        "C95 added wide-character support and corrections",
        "هنگام کامپایل با `-std=c11 -pedantic -Wall -Wextra` رفتار وابسته به پیاده‌سازی را زودتر پیدا می‌کنید.",
        "c");

    add(821,
        "C99",
        "در این درس «C99» را بررسی می‌کنیم؛ این درس رفتار نامعین، قابلیت حمل و تفاوت استانداردهای C را از C89 تا C23 توضیح می‌دهد.",
        ["C99: رفتار نامعین، غیرمشخص و وابسته به پیاده‌سازی مفاهیم متفاوتی هستند و قوانین aliasing، سرریز و ترتیب ارزیابی اهمیت دارند.", "C99: هر نسخهٔ استاندارد C امکانات جدیدی افزوده است و کد قابل‌حمل باید به استاندارد هدف و پشتیبانی کامپایلر پایبند باشد.", "کاربرد عملی: می‌توانید کد خود را برای پورتابیلیتی بررسی کنید، از UB پرهیز نمایید و ماکروی نسخهٔ استاندارد را تشخیص دهید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"C99 added inline, stdint, VLAs, and designated initializers\\n\");\n    return 0;\n}",
        "C99 added inline, stdint, VLAs, and designated initializers",
        "هنگام کامپایل با `-std=c11 -pedantic -Wall -Wextra` رفتار وابسته به پیاده‌سازی را زودتر پیدا می‌کنید.",
        "c");

    add(822,
        "C11",
        "در این درس «C11» را بررسی می‌کنیم؛ این درس رفتار نامعین، قابلیت حمل و تفاوت استانداردهای C را از C89 تا C23 توضیح می‌دهد.",
        ["C11: رفتار نامعین، غیرمشخص و وابسته به پیاده‌سازی مفاهیم متفاوتی هستند و قوانین aliasing، سرریز و ترتیب ارزیابی اهمیت دارند.", "C11: هر نسخهٔ استاندارد C امکانات جدیدی افزوده است و کد قابل‌حمل باید به استاندارد هدف و پشتیبانی کامپایلر پایبند باشد.", "کاربرد عملی: می‌توانید کد خود را برای پورتابیلیتی بررسی کنید، از UB پرهیز نمایید و ماکروی نسخهٔ استاندارد را تشخیص دهید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"C11 added threads, atomics, and _Generic\\n\");\n    return 0;\n}",
        "C11 added threads, atomics, and _Generic",
        "هنگام کامپایل با `-std=c11 -pedantic -Wall -Wextra` رفتار وابسته به پیاده‌سازی را زودتر پیدا می‌کنید.",
        "c");

    add(823,
        "C17 / C18",
        "در این درس «C17 / C18» را بررسی می‌کنیم؛ این درس رفتار نامعین، قابلیت حمل و تفاوت استانداردهای C را از C89 تا C23 توضیح می‌دهد.",
        ["C17 / C18: رفتار نامعین، غیرمشخص و وابسته به پیاده‌سازی مفاهیم متفاوتی هستند و قوانین aliasing، سرریز و ترتیب ارزیابی اهمیت دارند.", "C17 / C18: هر نسخهٔ استاندارد C امکانات جدیدی افزوده است و کد قابل‌حمل باید به استاندارد هدف و پشتیبانی کامپایلر پایبند باشد.", "کاربرد عملی: می‌توانید کد خود را برای پورتابیلیتی بررسی کنید، از UB پرهیز نمایید و ماکروی نسخهٔ استاندارد را تشخیص دهید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"C17 fixed defects without new language features\\n\");\n    return 0;\n}",
        "C17 fixed defects without new language features",
        "هنگام کامپایل با `-std=c11 -pedantic -Wall -Wextra` رفتار وابسته به پیاده‌سازی را زودتر پیدا می‌کنید.",
        "c");

    add(824,
        "C23",
        "در این درس «C23» را بررسی می‌کنیم؛ این درس رفتار نامعین، قابلیت حمل و تفاوت استانداردهای C را از C89 تا C23 توضیح می‌دهد.",
        ["C23: رفتار نامعین، غیرمشخص و وابسته به پیاده‌سازی مفاهیم متفاوتی هستند و قوانین aliasing، سرریز و ترتیب ارزیابی اهمیت دارند.", "C23: هر نسخهٔ استاندارد C امکانات جدیدی افزوده است و کد قابل‌حمل باید به استاندارد هدف و پشتیبانی کامپایلر پایبند باشد.", "کاربرد عملی: می‌توانید کد خود را برای پورتابیلیتی بررسی کنید، از UB پرهیز نمایید و ماکروی نسخهٔ استاندارد را تشخیص دهید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"C23 adds nullptr, typeof, attributes, and decimal digits\\n\");\n    return 0;\n}",
        "C23 adds nullptr, typeof, attributes, and decimal digits",
        "هنگام کامپایل با `-std=c11 -pedantic -Wall -Wextra` رفتار وابسته به پیاده‌سازی را زودتر پیدا می‌کنید.",
        "c");

    add(825,
        "Compiler Support for C Standards",
        "در این درس «Compiler Support for C Standards» را بررسی می‌کنیم؛ این درس رفتار نامعین، قابلیت حمل و تفاوت استانداردهای C را از C89 تا C23 توضیح می‌دهد.",
        ["Compiler Support for C Standards: رفتار نامعین، غیرمشخص و وابسته به پیاده‌سازی مفاهیم متفاوتی هستند و قوانین aliasing، سرریز و ترتیب ارزیابی اهمیت دارند.", "Compiler Support for C Standards: هر نسخهٔ استاندارد C امکانات جدیدی افزوده است و کد قابل‌حمل باید به استاندارد هدف و پشتیبانی کامپایلر پایبند باشد.", "کاربرد عملی: می‌توانید کد خود را برای پورتابیلیتی بررسی کنید، از UB پرهیز نمایید و ماکروی نسخهٔ استاندارد را تشخیص دهید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"compiler standard flag: %ld\\n\", __STDC_VERSION__);\n    return 0;\n}",
        "compiler standard flag: 201710",
        "هنگام کامپایل با `-std=c11 -pedantic -Wall -Wextra` رفتار وابسته به پیاده‌سازی را زودتر پیدا می‌کنید.",
        "c");

    add(826,
        "Feature-Test Macros",
        "در این درس «Feature-Test Macros» را بررسی می‌کنیم؛ این درس رفتار نامعین، قابلیت حمل و تفاوت استانداردهای C را از C89 تا C23 توضیح می‌دهد.",
        ["Feature-Test Macros: رفتار نامعین، غیرمشخص و وابسته به پیاده‌سازی مفاهیم متفاوتی هستند و قوانین aliasing، سرریز و ترتیب ارزیابی اهمیت دارند.", "Feature-Test Macros: هر نسخهٔ استاندارد C امکانات جدیدی افزوده است و کد قابل‌حمل باید به استاندارد هدف و پشتیبانی کامپایلر پایبند باشد.", "کاربرد عملی: می‌توانید کد خود را برای پورتابیلیتی بررسی کنید، از UB پرهیز نمایید و ماکروی نسخهٔ استاندارد را تشخیص دهید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    #if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 201112L\n    printf(\"feature-test macro sees C11 or newer\\n\");\n    #endif\n    return 0;\n}",
        "feature-test macro sees C11 or newer",
        "هنگام کامپایل با `-std=c11 -pedantic -Wall -Wextra` رفتار وابسته به پیاده‌سازی را زودتر پیدا می‌کنید.",
        "c");

    add(827,
        "Understanding WG14 Drafts and Defect Reports",
        "در این درس «Understanding WG14 Drafts and Defect Reports» را بررسی می‌کنیم؛ این درس رفتار نامعین، قابلیت حمل و تفاوت استانداردهای C را از C89 تا C23 توضیح می‌دهد.",
        ["Understanding WG14 Drafts and Defect Reports: رفتار نامعین، غیرمشخص و وابسته به پیاده‌سازی مفاهیم متفاوتی هستند و قوانین aliasing، سرریز و ترتیب ارزیابی اهمیت دارند.", "Understanding WG14 Drafts and Defect Reports: هر نسخهٔ استاندارد C امکانات جدیدی افزوده است و کد قابل‌حمل باید به استاندارد هدف و پشتیبانی کامپایلر پایبند باشد.", "کاربرد عملی: می‌توانید کد خود را برای پورتابیلیتی بررسی کنید، از UB پرهیز نمایید و ماکروی نسخهٔ استاندارد را تشخیص دهید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"WG14 drafts and defect reports explain standard intent\\n\");\n    return 0;\n}",
        "WG14 drafts and defect reports explain standard intent",
        "هنگام کامپایل با `-std=c11 -pedantic -Wall -Wextra` رفتار وابسته به پیاده‌سازی را زودتر پیدا می‌کنید.",
        "c");

})();
