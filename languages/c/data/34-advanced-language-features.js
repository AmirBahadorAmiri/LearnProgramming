(function () {
    const add = cGroup("34. Advanced Language Features");

    add(685,
        "Type Qualifiers",
        "در این درس «Type Qualifiers» را بررسی می‌کنیم؛ این درس ویژگی‌های پیشرفتهٔ زبان C و امکانات جدید C23 را معرفی می‌کند.",
        ["Type Qualifiers: نوع‌های محدودکننده، مقداردهی طراحی‌شده، _Generic، _Static_assert و برنامه‌نویسی عمومی بخشی از C مدرن هستند.", "Type Qualifiers: C23 ویژگی‌هایی مانند nullptr، typeof، اعداد صحیح بیت‌دقیق، جداکنندهٔ رقم و صفات را اضافه کرده است.", "کاربرد عملی: می‌توانید از این امکانات برای کد خواناتر و ایمن‌تر استفاده کنید و سازگاری کامپایلر را در نظر بگیرید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    const int constant_value = 7;\n    volatile int register_value = 8;\n    printf(\"qualifiers: %d %d\\n\", constant_value, register_value);\n    return 0;\n}",
        "qualifiers: 7 8",
        "پیش از استفاده از امکانات C23 پشتیبانی کامپایلر و استاندارد پروژه را بررسی کنید و برای کد قابل‌حمل جایگزین داشته باشید.",
        "c");

    add(686,
        "const",
        "در این درس «const» را بررسی می‌کنیم؛ این درس ویژگی‌های پیشرفتهٔ زبان C و امکانات جدید C23 را معرفی می‌کند.",
        ["const: نوع‌های محدودکننده، مقداردهی طراحی‌شده، _Generic، _Static_assert و برنامه‌نویسی عمومی بخشی از C مدرن هستند.", "const: C23 ویژگی‌هایی مانند nullptr، typeof، اعداد صحیح بیت‌دقیق، جداکنندهٔ رقم و صفات را اضافه کرده است.", "کاربرد عملی: می‌توانید از این امکانات برای کد خواناتر و ایمن‌تر استفاده کنید و سازگاری کامپایلر را در نظر بگیرید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    const int max_items = 100;\n    printf(\"const value: %d\\n\", max_items);\n    return 0;\n}",
        "const value: 100",
        "پیش از استفاده از امکانات C23 پشتیبانی کامپایلر و استاندارد پروژه را بررسی کنید و برای کد قابل‌حمل جایگزین داشته باشید.",
        "c");

    add(687,
        "volatile",
        "در این درس «volatile» را بررسی می‌کنیم؛ این درس ویژگی‌های پیشرفتهٔ زبان C و امکانات جدید C23 را معرفی می‌کند.",
        ["volatile: نوع‌های محدودکننده، مقداردهی طراحی‌شده، _Generic، _Static_assert و برنامه‌نویسی عمومی بخشی از C مدرن هستند.", "volatile: C23 ویژگی‌هایی مانند nullptr، typeof، اعداد صحیح بیت‌دقیق، جداکنندهٔ رقم و صفات را اضافه کرده است.", "کاربرد عملی: می‌توانید از این امکانات برای کد خواناتر و ایمن‌تر استفاده کنید و سازگاری کامپایلر را در نظر بگیرید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    volatile int hardware_flag = 1;\n    printf(\"volatile read: %d\\n\", hardware_flag);\n    return 0;\n}",
        "volatile read: 1",
        "پیش از استفاده از امکانات C23 پشتیبانی کامپایلر و استاندارد پروژه را بررسی کنید و برای کد قابل‌حمل جایگزین داشته باشید.",
        "c");

    add(688,
        "restrict",
        "در این درس «restrict» را بررسی می‌کنیم؛ این درس ویژگی‌های پیشرفتهٔ زبان C و امکانات جدید C23 را معرفی می‌کند.",
        ["restrict: نوع‌های محدودکننده، مقداردهی طراحی‌شده، _Generic، _Static_assert و برنامه‌نویسی عمومی بخشی از C مدرن هستند.", "restrict: C23 ویژگی‌هایی مانند nullptr، typeof، اعداد صحیح بیت‌دقیق، جداکنندهٔ رقم و صفات را اضافه کرده است.", "کاربرد عملی: می‌توانید از این امکانات برای کد خواناتر و ایمن‌تر استفاده کنید و سازگاری کامپایلر را در نظر بگیرید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int values[3] = {1, 2, 3};\n    int *restrict ptr = values;\n    printf(\"restrict pointer first: %d\\n\", ptr[0]);\n    return 0;\n}",
        "restrict pointer first: 1",
        "پیش از استفاده از امکانات C23 پشتیبانی کامپایلر و استاندارد پروژه را بررسی کنید و برای کد قابل‌حمل جایگزین داشته باشید.",
        "c");

    add(689,
        "_Atomic",
        "در این درس «_Atomic» را بررسی می‌کنیم؛ این درس ویژگی‌های پیشرفتهٔ زبان C و امکانات جدید C23 را معرفی می‌کند.",
        ["_Atomic: نوع‌های محدودکننده، مقداردهی طراحی‌شده، _Generic، _Static_assert و برنامه‌نویسی عمومی بخشی از C مدرن هستند.", "_Atomic: C23 ویژگی‌هایی مانند nullptr، typeof، اعداد صحیح بیت‌دقیق، جداکنندهٔ رقم و صفات را اضافه کرده است.", "کاربرد عملی: می‌توانید از این امکانات برای کد خواناتر و ایمن‌تر استفاده کنید و سازگاری کامپایلر را در نظر بگیرید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    _Atomic int counter = 5;\n    counter++;\n    printf(\"atomic counter: %d\\n\", counter);\n    return 0;\n}",
        "atomic counter: 6",
        "پیش از استفاده از امکانات C23 پشتیبانی کامپایلر و استاندارد پروژه را بررسی کنید و برای کد قابل‌حمل جایگزین داشته باشید.",
        "c");

    add(690,
        "Compound Literals",
        "در این درس «Compound Literals» را بررسی می‌کنیم؛ این درس ویژگی‌های پیشرفتهٔ زبان C و امکانات جدید C23 را معرفی می‌کند.",
        ["Compound Literals: نوع‌های محدودکننده، مقداردهی طراحی‌شده، _Generic، _Static_assert و برنامه‌نویسی عمومی بخشی از C مدرن هستند.", "Compound Literals: C23 ویژگی‌هایی مانند nullptr، typeof، اعداد صحیح بیت‌دقیق، جداکنندهٔ رقم و صفات را اضافه کرده است.", "کاربرد عملی: می‌توانید از این امکانات برای کد خواناتر و ایمن‌تر استفاده کنید و سازگاری کامپایلر را در نظر بگیرید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int *numbers = (int[]){4, 8, 12};\n    printf(\"compound literal: %d\\n\", numbers[2]);\n    return 0;\n}",
        "compound literal: 12",
        "پیش از استفاده از امکانات C23 پشتیبانی کامپایلر و استاندارد پروژه را بررسی کنید و برای کد قابل‌حمل جایگزین داشته باشید.",
        "c");

    add(691,
        "Designated Initializers",
        "در این درس «Designated Initializers» را بررسی می‌کنیم؛ این درس ویژگی‌های پیشرفتهٔ زبان C و امکانات جدید C23 را معرفی می‌کند.",
        ["Designated Initializers: نوع‌های محدودکننده، مقداردهی طراحی‌شده، _Generic، _Static_assert و برنامه‌نویسی عمومی بخشی از C مدرن هستند.", "Designated Initializers: C23 ویژگی‌هایی مانند nullptr، typeof، اعداد صحیح بیت‌دقیق، جداکنندهٔ رقم و صفات را اضافه کرده است.", "کاربرد عملی: می‌توانید از این امکانات برای کد خواناتر و ایمن‌تر استفاده کنید و سازگاری کامپایلر را در نظر بگیرید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int values[5] = { [1] = 10, [4] = 50 };\n    printf(\"designated: %d %d %d\\n\", values[0], values[1], values[4]);\n    return 0;\n}",
        "designated: 0 10 50",
        "پیش از استفاده از امکانات C23 پشتیبانی کامپایلر و استاندارد پروژه را بررسی کنید و برای کد قابل‌حمل جایگزین داشته باشید.",
        "c");

    add(692,
        "Flexible Array Members",
        "در این درس «Flexible Array Members» را بررسی می‌کنیم؛ این درس ویژگی‌های پیشرفتهٔ زبان C و امکانات جدید C23 را معرفی می‌کند.",
        ["Flexible Array Members: نوع‌های محدودکننده، مقداردهی طراحی‌شده، _Generic، _Static_assert و برنامه‌نویسی عمومی بخشی از C مدرن هستند.", "Flexible Array Members: C23 ویژگی‌هایی مانند nullptr، typeof، اعداد صحیح بیت‌دقیق، جداکنندهٔ رقم و صفات را اضافه کرده است.", "کاربرد عملی: می‌توانید از این امکانات برای کد خواناتر و ایمن‌تر استفاده کنید و سازگاری کامپایلر را در نظر بگیرید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    struct Packet { int len; char data[]; };\n    printf(\"flexible array offset: %zu\\n\", sizeof(struct Packet));\n    return 0;\n}",
        "flexible array offset: 4",
        "پیش از استفاده از امکانات C23 پشتیبانی کامپایلر و استاندارد پروژه را بررسی کنید و برای کد قابل‌حمل جایگزین داشته باشید.",
        "c");

    add(693,
        "Variable-Length Arrays",
        "در این درس «Variable-Length Arrays» را بررسی می‌کنیم؛ این درس ویژگی‌های پیشرفتهٔ زبان C و امکانات جدید C23 را معرفی می‌کند.",
        ["Variable-Length Arrays: نوع‌های محدودکننده، مقداردهی طراحی‌شده، _Generic، _Static_assert و برنامه‌نویسی عمومی بخشی از C مدرن هستند.", "Variable-Length Arrays: C23 ویژگی‌هایی مانند nullptr، typeof، اعداد صحیح بیت‌دقیق، جداکنندهٔ رقم و صفات را اضافه کرده است.", "کاربرد عملی: می‌توانید از این امکانات برای کد خواناتر و ایمن‌تر استفاده کنید و سازگاری کامپایلر را در نظر بگیرید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int n = 4;\n    int values[n];\n    for (int i = 0; i < n; i++) values[i] = i + 1;\n    printf(\"VLA last: %d\\n\", values[3]);\n    return 0;\n}",
        "VLA last: 4",
        "پیش از استفاده از امکانات C23 پشتیبانی کامپایلر و استاندارد پروژه را بررسی کنید و برای کد قابل‌حمل جایگزین داشته باشید.",
        "c");

    add(694,
        "Inline Functions",
        "در این درس «Inline Functions» را بررسی می‌کنیم؛ این درس ویژگی‌های پیشرفتهٔ زبان C و امکانات جدید C23 را معرفی می‌کند.",
        ["Inline Functions: نوع‌های محدودکننده، مقداردهی طراحی‌شده، _Generic، _Static_assert و برنامه‌نویسی عمومی بخشی از C مدرن هستند.", "Inline Functions: C23 ویژگی‌هایی مانند nullptr، typeof، اعداد صحیح بیت‌دقیق، جداکنندهٔ رقم و صفات را اضافه کرده است.", "کاربرد عملی: می‌توانید از این امکانات برای کد خواناتر و ایمن‌تر استفاده کنید و سازگاری کامپایلر را در نظر بگیرید."],
        "#include <stdio.h>\n\nstatic inline int doubled(int n) { return n * 2; }\n\nint main(void)\n{\n    printf(\"inline function: %d\\n\", doubled(9));\n    return 0;\n}",
        "inline function: 18",
        "پیش از استفاده از امکانات C23 پشتیبانی کامپایلر و استاندارد پروژه را بررسی کنید و برای کد قابل‌حمل جایگزین داشته باشید.",
        "c");

    add(695,
        "_Generic Selection",
        "در این درس «_Generic Selection» را بررسی می‌کنیم؛ این درس ویژگی‌های پیشرفتهٔ زبان C و امکانات جدید C23 را معرفی می‌کند.",
        ["_Generic Selection: نوع‌های محدودکننده، مقداردهی طراحی‌شده، _Generic، _Static_assert و برنامه‌نویسی عمومی بخشی از C مدرن هستند.", "_Generic Selection: C23 ویژگی‌هایی مانند nullptr، typeof، اعداد صحیح بیت‌دقیق، جداکنندهٔ رقم و صفات را اضافه کرده است.", "کاربرد عملی: می‌توانید از این امکانات برای کد خواناتر و ایمن‌تر استفاده کنید و سازگاری کامپایلر را در نظر بگیرید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int value = 5;\n    printf(\"generic type name: %s\\n\", _Generic(value, int: \"int\", double: \"double\", default: \"other\"));\n    return 0;\n}",
        "generic type name: int",
        "پیش از استفاده از امکانات C23 پشتیبانی کامپایلر و استاندارد پروژه را بررسی کنید و برای کد قابل‌حمل جایگزین داشته باشید.",
        "c");

    add(696,
        "_Static_assert",
        "در این درس «_Static_assert» را بررسی می‌کنیم؛ این درس ویژگی‌های پیشرفتهٔ زبان C و امکانات جدید C23 را معرفی می‌کند.",
        ["_Static_assert: نوع‌های محدودکننده، مقداردهی طراحی‌شده، _Generic، _Static_assert و برنامه‌نویسی عمومی بخشی از C مدرن هستند.", "_Static_assert: C23 ویژگی‌هایی مانند nullptr، typeof، اعداد صحیح بیت‌دقیق، جداکنندهٔ رقم و صفات را اضافه کرده است.", "کاربرد عملی: می‌توانید از این امکانات برای کد خواناتر و ایمن‌تر استفاده کنید و سازگاری کامپایلر را در نظر بگیرید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    _Static_assert(sizeof(int) >= 2, \"int must have at least 2 bytes\");\n    printf(\"static assertion passed\\n\");\n    return 0;\n}",
        "static assertion passed",
        "پیش از استفاده از امکانات C23 پشتیبانی کامپایلر و استاندارد پروژه را بررسی کنید و برای کد قابل‌حمل جایگزین داشته باشید.",
        "c");

    add(697,
        "_Alignas and _Alignof",
        "در این درس «_Alignas and _Alignof» را بررسی می‌کنیم؛ این درس ویژگی‌های پیشرفتهٔ زبان C و امکانات جدید C23 را معرفی می‌کند.",
        ["_Alignas and _Alignof: نوع‌های محدودکننده، مقداردهی طراحی‌شده، _Generic، _Static_assert و برنامه‌نویسی عمومی بخشی از C مدرن هستند.", "_Alignas and _Alignof: C23 ویژگی‌هایی مانند nullptr، typeof، اعداد صحیح بیت‌دقیق، جداکنندهٔ رقم و صفات را اضافه کرده است.", "کاربرد عملی: می‌توانید از این امکانات برای کد خواناتر و ایمن‌تر استفاده کنید و سازگاری کامپایلر را در نظر بگیرید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    _Alignas(16) int aligned = 3;\n    printf(\"alignas value=%d alignof=%zu\\n\", aligned, _Alignof(int));\n    return 0;\n}",
        "alignas value=3 alignof=4",
        "پیش از استفاده از امکانات C23 پشتیبانی کامپایلر و استاندارد پروژه را بررسی کنید و برای کد قابل‌حمل جایگزین داشته باشید.",
        "c");

    add(698,
        "_Thread_local",
        "در این درس «_Thread_local» را بررسی می‌کنیم؛ این درس ویژگی‌های پیشرفتهٔ زبان C و امکانات جدید C23 را معرفی می‌کند.",
        ["_Thread_local: نوع‌های محدودکننده، مقداردهی طراحی‌شده، _Generic، _Static_assert و برنامه‌نویسی عمومی بخشی از C مدرن هستند.", "_Thread_local: C23 ویژگی‌هایی مانند nullptr، typeof، اعداد صحیح بیت‌دقیق، جداکنندهٔ رقم و صفات را اضافه کرده است.", "کاربرد عملی: می‌توانید از این امکانات برای کد خواناتر و ایمن‌تر استفاده کنید و سازگاری کامپایلر را در نظر بگیرید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    static _Thread_local int local_counter = 2;\n    printf(\"thread local: %d\\n\", local_counter);\n    return 0;\n}",
        "thread local: 2",
        "پیش از استفاده از امکانات C23 پشتیبانی کامپایلر و استاندارد پروژه را بررسی کنید و برای کد قابل‌حمل جایگزین داشته باشید.",
        "c");

    add(699,
        "_Noreturn",
        "در این درس «_Noreturn» را بررسی می‌کنیم؛ این درس ویژگی‌های پیشرفتهٔ زبان C و امکانات جدید C23 را معرفی می‌کند.",
        ["_Noreturn: نوع‌های محدودکننده، مقداردهی طراحی‌شده، _Generic، _Static_assert و برنامه‌نویسی عمومی بخشی از C مدرن هستند.", "_Noreturn: C23 ویژگی‌هایی مانند nullptr، typeof، اعداد صحیح بیت‌دقیق، جداکنندهٔ رقم و صفات را اضافه کرده است.", "کاربرد عملی: می‌توانید از این امکانات برای کد خواناتر و ایمن‌تر استفاده کنید و سازگاری کامپایلر را در نظر بگیرید."],
        "#include <stdio.h>\n#include <stdlib.h>\n\n_Noreturn void finish(void) { printf(\"noreturn function called\\n\"); exit(0); }\n\nint main(void)\n{\n    finish();\n    return 0;\n}",
        "noreturn function called",
        "پیش از استفاده از امکانات C23 پشتیبانی کامپایلر و استاندارد پروژه را بررسی کنید و برای کد قابل‌حمل جایگزین داشته باشید.",
        "c");

    add(700,
        "Attributes in C23",
        "در این درس «Attributes in C23» را بررسی می‌کنیم؛ این درس ویژگی‌های پیشرفتهٔ زبان C و امکانات جدید C23 را معرفی می‌کند.",
        ["Attributes in C23: نوع‌های محدودکننده، مقداردهی طراحی‌شده، _Generic، _Static_assert و برنامه‌نویسی عمومی بخشی از C مدرن هستند.", "Attributes in C23: C23 ویژگی‌هایی مانند nullptr، typeof، اعداد صحیح بیت‌دقیق، جداکنندهٔ رقم و صفات را اضافه کرده است.", "کاربرد عملی: می‌توانید از این امکانات برای کد خواناتر و ایمن‌تر استفاده کنید و سازگاری کامپایلر را در نظر بگیرید."],
        "#include <stdio.h>\n\nint compute(void) { return 42; }\n\nint main(void)\n{\n    /* C23: [[nodiscard]] int compute(void); */\n    printf(\"C23 attribute concept: %d\\n\", compute());\n    return 0;\n}",
        "C23 attribute concept: 42",
        "پیش از استفاده از امکانات C23 پشتیبانی کامپایلر و استاندارد پروژه را بررسی کنید و برای کد قابل‌حمل جایگزین داشته باشید.",
        "c");

    add(701,
        "typeof and typeof_unqual in C23",
        "در این درس «typeof and typeof_unqual in C23» را بررسی می‌کنیم؛ این درس ویژگی‌های پیشرفتهٔ زبان C و امکانات جدید C23 را معرفی می‌کند.",
        ["typeof and typeof_unqual in C23: نوع‌های محدودکننده، مقداردهی طراحی‌شده، _Generic، _Static_assert و برنامه‌نویسی عمومی بخشی از C مدرن هستند.", "typeof and typeof_unqual in C23: C23 ویژگی‌هایی مانند nullptr، typeof، اعداد صحیح بیت‌دقیق، جداکنندهٔ رقم و صفات را اضافه کرده است.", "کاربرد عملی: می‌توانید از این امکانات برای کد خواناتر و ایمن‌تر استفاده کنید و سازگاری کامپایلر را در نظر بگیرید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int value = 7;\n    typeof(value) copy = value + 1;\n    printf(\"typeof copy: %d\\n\", copy);\n    return 0;\n}",
        "typeof copy: 8",
        "پیش از استفاده از امکانات C23 پشتیبانی کامپایلر و استاندارد پروژه را بررسی کنید و برای کد قابل‌حمل جایگزین داشته باشید.",
        "c");

    add(702,
        "nullptr in C23",
        "در این درس «nullptr in C23» را بررسی می‌کنیم؛ این درس ویژگی‌های پیشرفتهٔ زبان C و امکانات جدید C23 را معرفی می‌کند.",
        ["nullptr in C23: نوع‌های محدودکننده، مقداردهی طراحی‌شده، _Generic، _Static_assert و برنامه‌نویسی عمومی بخشی از C مدرن هستند.", "nullptr in C23: C23 ویژگی‌هایی مانند nullptr، typeof، اعداد صحیح بیت‌دقیق، جداکنندهٔ رقم و صفات را اضافه کرده است.", "کاربرد عملی: می‌توانید از این امکانات برای کد خواناتر و ایمن‌تر استفاده کنید و سازگاری کامپایلر را در نظر بگیرید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int *ptr = nullptr;\n    printf(\"C23 nullptr: %s\\n\", ptr == nullptr ? \"null\" : \"set\");\n    return 0;\n}",
        "C23 nullptr: null",
        "پیش از استفاده از امکانات C23 پشتیبانی کامپایلر و استاندارد پروژه را بررسی کنید و برای کد قابل‌حمل جایگزین داشته باشید.",
        "c");

    add(703,
        "Bit-Precise Integer Types in C23",
        "در این درس «Bit-Precise Integer Types in C23» را بررسی می‌کنیم؛ این درس ویژگی‌های پیشرفتهٔ زبان C و امکانات جدید C23 را معرفی می‌کند.",
        ["Bit-Precise Integer Types in C23: نوع‌های محدودکننده، مقداردهی طراحی‌شده، _Generic، _Static_assert و برنامه‌نویسی عمومی بخشی از C مدرن هستند.", "Bit-Precise Integer Types in C23: C23 ویژگی‌هایی مانند nullptr، typeof، اعداد صحیح بیت‌دقیق، جداکنندهٔ رقم و صفات را اضافه کرده است.", "کاربرد عملی: می‌توانید از این امکانات برای کد خواناتر و ایمن‌تر استفاده کنید و سازگاری کامپایلر را در نظر بگیرید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    _BitInt(12) small = 4000;\n    printf(\"bit-precise value: %d\\n\", (int)small);\n    return 0;\n}",
        "bit-precise value: 4000",
        "پیش از استفاده از امکانات C23 پشتیبانی کامپایلر و استاندارد پروژه را بررسی کنید و برای کد قابل‌حمل جایگزین داشته باشید.",
        "c");

    add(704,
        "Binary Integer Constants in C23",
        "در این درس «Binary Integer Constants in C23» را بررسی می‌کنیم؛ این درس ویژگی‌های پیشرفتهٔ زبان C و امکانات جدید C23 را معرفی می‌کند.",
        ["Binary Integer Constants in C23: نوع‌های محدودکننده، مقداردهی طراحی‌شده، _Generic، _Static_assert و برنامه‌نویسی عمومی بخشی از C مدرن هستند.", "Binary Integer Constants in C23: C23 ویژگی‌هایی مانند nullptr، typeof، اعداد صحیح بیت‌دقیق، جداکنندهٔ رقم و صفات را اضافه کرده است.", "کاربرد عملی: می‌توانید از این امکانات برای کد خواناتر و ایمن‌تر استفاده کنید و سازگاری کامپایلر را در نظر بگیرید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int binary_value = 0b101101;\n    printf(\"binary literal: %d\\n\", binary_value);\n    return 0;\n}",
        "binary literal: 45",
        "پیش از استفاده از امکانات C23 پشتیبانی کامپایلر و استاندارد پروژه را بررسی کنید و برای کد قابل‌حمل جایگزین داشته باشید.",
        "c");

    add(705,
        "Digit Separators in C23",
        "در این درس «Digit Separators in C23» را بررسی می‌کنیم؛ این درس ویژگی‌های پیشرفتهٔ زبان C و امکانات جدید C23 را معرفی می‌کند.",
        ["Digit Separators in C23: نوع‌های محدودکننده، مقداردهی طراحی‌شده، _Generic، _Static_assert و برنامه‌نویسی عمومی بخشی از C مدرن هستند.", "Digit Separators in C23: C23 ویژگی‌هایی مانند nullptr، typeof، اعداد صحیح بیت‌دقیق، جداکنندهٔ رقم و صفات را اضافه کرده است.", "کاربرد عملی: می‌توانید از این امکانات برای کد خواناتر و ایمن‌تر استفاده کنید و سازگاری کامپایلر را در نظر بگیرید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int separated = 1'000'000;\n    printf(\"digit separators: %d\\n\", separated);\n    return 0;\n}",
        "digit separators: 1000000",
        "پیش از استفاده از امکانات C23 پشتیبانی کامپایلر و استاندارد پروژه را بررسی کنید و برای کد قابل‌حمل جایگزین داشته باشید.",
        "c");

    add(706,
        "Empty Initializers in C23",
        "در این درس «Empty Initializers in C23» را بررسی می‌کنیم؛ این درس ویژگی‌های پیشرفتهٔ زبان C و امکانات جدید C23 را معرفی می‌کند.",
        ["Empty Initializers in C23: نوع‌های محدودکننده، مقداردهی طراحی‌شده، _Generic، _Static_assert و برنامه‌نویسی عمومی بخشی از C مدرن هستند.", "Empty Initializers in C23: C23 ویژگی‌هایی مانند nullptr، typeof، اعداد صحیح بیت‌دقیق، جداکنندهٔ رقم و صفات را اضافه کرده است.", "کاربرد عملی: می‌توانید از این امکانات برای کد خواناتر و ایمن‌تر استفاده کنید و سازگاری کامپایلر را در نظر بگیرید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int values[4] = {};\n    printf(\"empty initializer zeroes: %d %d\\n\", values[0], values[3]);\n    return 0;\n}",
        "empty initializer zeroes: 0 0",
        "پیش از استفاده از امکانات C23 پشتیبانی کامپایلر و استاندارد پروژه را بررسی کنید و برای کد قابل‌حمل جایگزین داشته باشید.",
        "c");

    add(707,
        "New Keywords and Syntax in C23",
        "در این درس «New Keywords and Syntax in C23» را بررسی می‌کنیم؛ این درس ویژگی‌های پیشرفتهٔ زبان C و امکانات جدید C23 را معرفی می‌کند.",
        ["New Keywords and Syntax in C23: نوع‌های محدودکننده، مقداردهی طراحی‌شده، _Generic، _Static_assert و برنامه‌نویسی عمومی بخشی از C مدرن هستند.", "New Keywords and Syntax in C23: C23 ویژگی‌هایی مانند nullptr، typeof، اعداد صحیح بیت‌دقیق، جداکنندهٔ رقم و صفات را اضافه کرده است.", "کاربرد عملی: می‌توانید از این امکانات برای کد خواناتر و ایمن‌تر استفاده کنید و سازگاری کامپایلر را در نظر بگیرید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"C23 keywords include nullptr, typeof, alignas, alignof, bool, true, false\\n\");\n    return 0;\n}",
        "C23 keywords include nullptr, typeof, alignas, alignof, bool, true, false",
        "پیش از استفاده از امکانات C23 پشتیبانی کامپایلر و استاندارد پروژه را بررسی کنید و برای کد قابل‌حمل جایگزین داشته باشید.",
        "c");

})();
