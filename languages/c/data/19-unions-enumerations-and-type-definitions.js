(function () {
    const add = cGroup("19. Unions, Enumerations and Type Definitions");

    add(374,
        "Introduction to Unions",
        "در این درس «Introduction to Unions» را بررسی می‌کنیم؛ این درس اجتماع‌ها، شمارشی‌ها و typedef و کاربردهای پیشرفتهٔ آن‌ها را معرفی می‌کند.",
        ["Introduction to Unions: union اعضا را در یک ناحیهٔ مشترک حافظه قرار می‌دهد و enum مجموعه‌ای از ثابت‌های صحیح نام‌دار است.", "Introduction to Unions: typedef نام مستعار نوع می‌سازد و اتحادیه‌های برچسب‌دار و ساختارهای ناشناس الگوهای رایج طراحی‌اند.", "کاربرد عملی: می‌توانید union، enum و typedef را تعریف کنید و نوع مناسب را برای مدل‌سازی داده انتخاب نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    union Value { int i; float f; };\n    union Value v;\n    v.i = 42;\n    printf(\"union stores one active member: %d\\n\", v.i);\n    return 0;\n}",
        "union stores one active member: 42",
        "در union فقط عضوی را بخوانید که آخرین بار نوشته شده است؛ برای تشخیص عضو فعال از برچسب استفاده کنید.",
        "c");

    add(375,
        "Declaring a union",
        "در این درس «Declaring a union» را بررسی می‌کنیم؛ این درس اجتماع‌ها، شمارشی‌ها و typedef و کاربردهای پیشرفتهٔ آن‌ها را معرفی می‌کند.",
        ["Declaring a union: union اعضا را در یک ناحیهٔ مشترک حافظه قرار می‌دهد و enum مجموعه‌ای از ثابت‌های صحیح نام‌دار است.", "Declaring a union: typedef نام مستعار نوع می‌سازد و اتحادیه‌های برچسب‌دار و ساختارهای ناشناس الگوهای رایج طراحی‌اند.", "کاربرد عملی: می‌توانید union، enum و typedef را تعریف کنید و نوع مناسب را برای مدل‌سازی داده انتخاب نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    union Number { int integer; double real; };\n    printf(\"declared union size: %zu\\n\", sizeof(union Number));\n    return 0;\n}",
        "declared union size: 8",
        "در union فقط عضوی را بخوانید که آخرین بار نوشته شده است؛ برای تشخیص عضو فعال از برچسب استفاده کنید.",
        "c");

    add(376,
        "Union Members",
        "در این درس «Union Members» را بررسی می‌کنیم؛ این درس اجتماع‌ها، شمارشی‌ها و typedef و کاربردهای پیشرفتهٔ آن‌ها را معرفی می‌کند.",
        ["Union Members: union اعضا را در یک ناحیهٔ مشترک حافظه قرار می‌دهد و enum مجموعه‌ای از ثابت‌های صحیح نام‌دار است.", "Union Members: typedef نام مستعار نوع می‌سازد و اتحادیه‌های برچسب‌دار و ساختارهای ناشناس الگوهای رایج طراحی‌اند.", "کاربرد عملی: می‌توانید union، enum و typedef را تعریف کنید و نوع مناسب را برای مدل‌سازی داده انتخاب نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    union Cell { int i; char c; };\n    union Cell cell;\n    cell.c = 'A';\n    printf(\"union member char: %c\\n\", cell.c);\n    return 0;\n}",
        "union member char: A",
        "در union فقط عضوی را بخوانید که آخرین بار نوشته شده است؛ برای تشخیص عضو فعال از برچسب استفاده کنید.",
        "c");

    add(377,
        "Union Initialization",
        "در این درس «Union Initialization» را بررسی می‌کنیم؛ این درس اجتماع‌ها، شمارشی‌ها و typedef و کاربردهای پیشرفتهٔ آن‌ها را معرفی می‌کند.",
        ["Union Initialization: union اعضا را در یک ناحیهٔ مشترک حافظه قرار می‌دهد و enum مجموعه‌ای از ثابت‌های صحیح نام‌دار است.", "Union Initialization: typedef نام مستعار نوع می‌سازد و اتحادیه‌های برچسب‌دار و ساختارهای ناشناس الگوهای رایج طراحی‌اند.", "کاربرد عملی: می‌توانید union، enum و typedef را تعریف کنید و نوع مناسب را برای مدل‌سازی داده انتخاب نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    union Data { int i; float f; };\n    union Data d = { .i = 7 };\n    printf(\"union initializer: %d\\n\", d.i);\n    return 0;\n}",
        "union initializer: 7",
        "در union فقط عضوی را بخوانید که آخرین بار نوشته شده است؛ برای تشخیص عضو فعال از برچسب استفاده کنید.",
        "c");

    add(378,
        "Accessing Union Members",
        "در این درس «Accessing Union Members» را بررسی می‌کنیم؛ این درس اجتماع‌ها، شمارشی‌ها و typedef و کاربردهای پیشرفتهٔ آن‌ها را معرفی می‌کند.",
        ["Accessing Union Members: union اعضا را در یک ناحیهٔ مشترک حافظه قرار می‌دهد و enum مجموعه‌ای از ثابت‌های صحیح نام‌دار است.", "Accessing Union Members: typedef نام مستعار نوع می‌سازد و اتحادیه‌های برچسب‌دار و ساختارهای ناشناس الگوهای رایج طراحی‌اند.", "کاربرد عملی: می‌توانید union، enum و typedef را تعریف کنید و نوع مناسب را برای مدل‌سازی داده انتخاب نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    union U { int i; char bytes[4]; };\n    union U u;\n    u.i = 0x41424344;\n    printf(\"active member after writing bytes: %c\\n\", u.bytes[0]);\n    return 0;\n}",
        "active member after writing bytes: D",
        "در union فقط عضوی را بخوانید که آخرین بار نوشته شده است؛ برای تشخیص عضو فعال از برچسب استفاده کنید.",
        "c");

    add(379,
        "Union Size and Storage",
        "در این درس «Union Size and Storage» را بررسی می‌کنیم؛ این درس اجتماع‌ها، شمارشی‌ها و typedef و کاربردهای پیشرفتهٔ آن‌ها را معرفی می‌کند.",
        ["Union Size and Storage: union اعضا را در یک ناحیهٔ مشترک حافظه قرار می‌دهد و enum مجموعه‌ای از ثابت‌های صحیح نام‌دار است.", "Union Size and Storage: typedef نام مستعار نوع می‌سازد و اتحادیه‌های برچسب‌دار و ساختارهای ناشناس الگوهای رایج طراحی‌اند.", "کاربرد عملی: می‌توانید union، enum و typedef را تعریف کنید و نوع مناسب را برای مدل‌سازی داده انتخاب نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    union Small { int i; char c; };\n    struct Both { int i; char c; };\n    printf(\"union=%zu struct=%zu\\n\", sizeof(union Small), sizeof(struct Both));\n    return 0;\n}",
        "union=4 struct=8",
        "در union فقط عضوی را بخوانید که آخرین بار نوشته شده است؛ برای تشخیص عضو فعال از برچسب استفاده کنید.",
        "c");

    add(380,
        "Tagged Unions",
        "در این درس «Tagged Unions» را بررسی می‌کنیم؛ این درس اجتماع‌ها، شمارشی‌ها و typedef و کاربردهای پیشرفتهٔ آن‌ها را معرفی می‌کند.",
        ["Tagged Unions: union اعضا را در یک ناحیهٔ مشترک حافظه قرار می‌دهد و enum مجموعه‌ای از ثابت‌های صحیح نام‌دار است.", "Tagged Unions: typedef نام مستعار نوع می‌سازد و اتحادیه‌های برچسب‌دار و ساختارهای ناشناس الگوهای رایج طراحی‌اند.", "کاربرد عملی: می‌توانید union، enum و typedef را تعریف کنید و نوع مناسب را برای مدل‌سازی داده انتخاب نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    enum Kind { INT_KIND, DOUBLE_KIND };\n    struct Tagged { enum Kind kind; union { int i; double d; } value; };\n    struct Tagged t = { INT_KIND, { .i = 5 } };\n    printf(\"tagged union: %d\\n\", t.value.i);\n    return 0;\n}",
        "tagged union: 5",
        "در union فقط عضوی را بخوانید که آخرین بار نوشته شده است؛ برای تشخیص عضو فعال از برچسب استفاده کنید.",
        "c");

    add(381,
        "Union vs Structure",
        "در این درس «Union vs Structure» را بررسی می‌کنیم؛ این درس اجتماع‌ها، شمارشی‌ها و typedef و کاربردهای پیشرفتهٔ آن‌ها را معرفی می‌کند.",
        ["Union vs Structure: union اعضا را در یک ناحیهٔ مشترک حافظه قرار می‌دهد و enum مجموعه‌ای از ثابت‌های صحیح نام‌دار است.", "Union vs Structure: typedef نام مستعار نوع می‌سازد و اتحادیه‌های برچسب‌دار و ساختارهای ناشناس الگوهای رایج طراحی‌اند.", "کاربرد عملی: می‌توانید union، enum و typedef را تعریف کنید و نوع مناسب را برای مدل‌سازی داده انتخاب نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    union U { double d; char bytes[8]; };\n    struct S { double d; char bytes[8]; };\n    printf(\"union vs struct sizes: %zu vs %zu\\n\", sizeof(union U), sizeof(struct S));\n    return 0;\n}",
        "union vs struct sizes: 8 vs 16",
        "در union فقط عضوی را بخوانید که آخرین بار نوشته شده است؛ برای تشخیص عضو فعال از برچسب استفاده کنید.",
        "c");

    add(382,
        "Introduction to Enumerations",
        "در این درس «Introduction to Enumerations» را بررسی می‌کنیم؛ این درس اجتماع‌ها، شمارشی‌ها و typedef و کاربردهای پیشرفتهٔ آن‌ها را معرفی می‌کند.",
        ["Introduction to Enumerations: union اعضا را در یک ناحیهٔ مشترک حافظه قرار می‌دهد و enum مجموعه‌ای از ثابت‌های صحیح نام‌دار است.", "Introduction to Enumerations: typedef نام مستعار نوع می‌سازد و اتحادیه‌های برچسب‌دار و ساختارهای ناشناس الگوهای رایج طراحی‌اند.", "کاربرد عملی: می‌توانید union، enum و typedef را تعریف کنید و نوع مناسب را برای مدل‌سازی داده انتخاب نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    enum Direction { NORTH, EAST, SOUTH, WEST };\n    enum Direction d = EAST;\n    printf(\"enum direction value: %d\\n\", d);\n    return 0;\n}",
        "enum direction value: 1",
        "در union فقط عضوی را بخوانید که آخرین بار نوشته شده است؛ برای تشخیص عضو فعال از برچسب استفاده کنید.",
        "c");

    add(383,
        "Defining enum Types",
        "در این درس «Defining enum Types» را بررسی می‌کنیم؛ این درس اجتماع‌ها، شمارشی‌ها و typedef و کاربردهای پیشرفتهٔ آن‌ها را معرفی می‌کند.",
        ["Defining enum Types: union اعضا را در یک ناحیهٔ مشترک حافظه قرار می‌دهد و enum مجموعه‌ای از ثابت‌های صحیح نام‌دار است.", "Defining enum Types: typedef نام مستعار نوع می‌سازد و اتحادیه‌های برچسب‌دار و ساختارهای ناشناس الگوهای رایج طراحی‌اند.", "کاربرد عملی: می‌توانید union، enum و typedef را تعریف کنید و نوع مناسب را برای مدل‌سازی داده انتخاب نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    enum Status { OK = 0, ERROR = 1 };\n    enum Status s = OK;\n    printf(\"defined enum: %d\\n\", s);\n    return 0;\n}",
        "defined enum: 0",
        "در union فقط عضوی را بخوانید که آخرین بار نوشته شده است؛ برای تشخیص عضو فعال از برچسب استفاده کنید.",
        "c");

    add(384,
        "Enumeration Constants",
        "در این درس «Enumeration Constants» را بررسی می‌کنیم؛ این درس اجتماع‌ها، شمارشی‌ها و typedef و کاربردهای پیشرفتهٔ آن‌ها را معرفی می‌کند.",
        ["Enumeration Constants: union اعضا را در یک ناحیهٔ مشترک حافظه قرار می‌دهد و enum مجموعه‌ای از ثابت‌های صحیح نام‌دار است.", "Enumeration Constants: typedef نام مستعار نوع می‌سازد و اتحادیه‌های برچسب‌دار و ساختارهای ناشناس الگوهای رایج طراحی‌اند.", "کاربرد عملی: می‌توانید union، enum و typedef را تعریف کنید و نوع مناسب را برای مدل‌سازی داده انتخاب نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    enum Numbers { ONE = 1, TWO, FOUR = 4 };\n    printf(\"enumerator constants: %d %d %d\\n\", ONE, TWO, FOUR);\n    return 0;\n}",
        "enumerator constants: 1 2 4",
        "در union فقط عضوی را بخوانید که آخرین بار نوشته شده است؛ برای تشخیص عضو فعال از برچسب استفاده کنید.",
        "c");

    add(385,
        "Explicit Enumerator Values",
        "در این درس «Explicit Enumerator Values» را بررسی می‌کنیم؛ این درس اجتماع‌ها، شمارشی‌ها و typedef و کاربردهای پیشرفتهٔ آن‌ها را معرفی می‌کند.",
        ["Explicit Enumerator Values: union اعضا را در یک ناحیهٔ مشترک حافظه قرار می‌دهد و enum مجموعه‌ای از ثابت‌های صحیح نام‌دار است.", "Explicit Enumerator Values: typedef نام مستعار نوع می‌سازد و اتحادیه‌های برچسب‌دار و ساختارهای ناشناس الگوهای رایج طراحی‌اند.", "کاربرد عملی: می‌توانید union، enum و typedef را تعریف کنید و نوع مناسب را برای مدل‌سازی داده انتخاب نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    enum Flags { READ = 1, WRITE = 2, EXEC = 4 };\n    printf(\"explicit flag values: %d\\n\", READ | WRITE);\n    return 0;\n}",
        "explicit flag values: 3",
        "در union فقط عضوی را بخوانید که آخرین بار نوشته شده است؛ برای تشخیص عضو فعال از برچسب استفاده کنید.",
        "c");

    add(386,
        "Enum Type Compatibility",
        "در این درس «Enum Type Compatibility» را بررسی می‌کنیم؛ این درس اجتماع‌ها، شمارشی‌ها و typedef و کاربردهای پیشرفتهٔ آن‌ها را معرفی می‌کند.",
        ["Enum Type Compatibility: union اعضا را در یک ناحیهٔ مشترک حافظه قرار می‌دهد و enum مجموعه‌ای از ثابت‌های صحیح نام‌دار است.", "Enum Type Compatibility: typedef نام مستعار نوع می‌سازد و اتحادیه‌های برچسب‌دار و ساختارهای ناشناس الگوهای رایج طراحی‌اند.", "کاربرد عملی: می‌توانید union، enum و typedef را تعریف کنید و نوع مناسب را برای مدل‌سازی داده انتخاب نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    enum Color { RED, GREEN, BLUE };\n    enum Color c = GREEN;\n    printf(\"enum is integer-compatible: %d size=%zu\\n\", c, sizeof c);\n    return 0;\n}",
        "enum is integer-compatible: 1 size=4",
        "در union فقط عضوی را بخوانید که آخرین بار نوشته شده است؛ برای تشخیص عضو فعال از برچسب استفاده کنید.",
        "c");

    add(387,
        "Enums in switch Statements",
        "در این درس «Enums in switch Statements» را بررسی می‌کنیم؛ این درس اجتماع‌ها، شمارشی‌ها و typedef و کاربردهای پیشرفتهٔ آن‌ها را معرفی می‌کند.",
        ["Enums in switch Statements: union اعضا را در یک ناحیهٔ مشترک حافظه قرار می‌دهد و enum مجموعه‌ای از ثابت‌های صحیح نام‌دار است.", "Enums in switch Statements: typedef نام مستعار نوع می‌سازد و اتحادیه‌های برچسب‌دار و ساختارهای ناشناس الگوهای رایج طراحی‌اند.", "کاربرد عملی: می‌توانید union، enum و typedef را تعریف کنید و نوع مناسب را برای مدل‌سازی داده انتخاب نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    enum Level { LOW, MEDIUM, HIGH };\n    enum Level l = HIGH;\n    switch (l) {\n        case LOW: printf(\"low\\n\"); break;\n        case MEDIUM: printf(\"medium\\n\"); break;\n        case HIGH: printf(\"high\\n\"); break;\n    }\n    return 0;\n}",
        "high",
        "در union فقط عضوی را بخوانید که آخرین بار نوشته شده است؛ برای تشخیص عضو فعال از برچسب استفاده کنید.",
        "c");

    add(388,
        "typedef",
        "در این درس «typedef» را بررسی می‌کنیم؛ این درس اجتماع‌ها، شمارشی‌ها و typedef و کاربردهای پیشرفتهٔ آن‌ها را معرفی می‌کند.",
        ["typedef: union اعضا را در یک ناحیهٔ مشترک حافظه قرار می‌دهد و enum مجموعه‌ای از ثابت‌های صحیح نام‌دار است.", "typedef: typedef نام مستعار نوع می‌سازد و اتحادیه‌های برچسب‌دار و ساختارهای ناشناس الگوهای رایج طراحی‌اند.", "کاربرد عملی: می‌توانید union، enum و typedef را تعریف کنید و نوع مناسب را برای مدل‌سازی داده انتخاب نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    typedef unsigned long ulong;\n    ulong count = 123UL;\n    printf(\"typedef alias: %lu\\n\", count);\n    return 0;\n}",
        "typedef alias: 123",
        "در union فقط عضوی را بخوانید که آخرین بار نوشته شده است؛ برای تشخیص عضو فعال از برچسب استفاده کنید.",
        "c");

    add(389,
        "typedef with Structures",
        "در این درس «typedef with Structures» را بررسی می‌کنیم؛ این درس اجتماع‌ها، شمارشی‌ها و typedef و کاربردهای پیشرفتهٔ آن‌ها را معرفی می‌کند.",
        ["typedef with Structures: union اعضا را در یک ناحیهٔ مشترک حافظه قرار می‌دهد و enum مجموعه‌ای از ثابت‌های صحیح نام‌دار است.", "typedef with Structures: typedef نام مستعار نوع می‌سازد و اتحادیه‌های برچسب‌دار و ساختارهای ناشناس الگوهای رایج طراحی‌اند.", "کاربرد عملی: می‌توانید union، enum و typedef را تعریف کنید و نوع مناسب را برای مدل‌سازی داده انتخاب نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    typedef struct { int x; int y; } Point2;\n    Point2 p = {3, 6};\n    printf(\"typedef struct: %d,%d\\n\", p.x, p.y);\n    return 0;\n}",
        "typedef struct: 3,6",
        "در union فقط عضوی را بخوانید که آخرین بار نوشته شده است؛ برای تشخیص عضو فعال از برچسب استفاده کنید.",
        "c");

    add(390,
        "typedef with Pointers",
        "در این درس «typedef with Pointers» را بررسی می‌کنیم؛ این درس اجتماع‌ها، شمارشی‌ها و typedef و کاربردهای پیشرفتهٔ آن‌ها را معرفی می‌کند.",
        ["typedef with Pointers: union اعضا را در یک ناحیهٔ مشترک حافظه قرار می‌دهد و enum مجموعه‌ای از ثابت‌های صحیح نام‌دار است.", "typedef with Pointers: typedef نام مستعار نوع می‌سازد و اتحادیه‌های برچسب‌دار و ساختارهای ناشناس الگوهای رایج طراحی‌اند.", "کاربرد عملی: می‌توانید union، enum و typedef را تعریف کنید و نوع مناسب را برای مدل‌سازی داده انتخاب نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    typedef int *IntPtr;\n    int value = 8;\n    IntPtr p = &value;\n    printf(\"typedef pointer: %d\\n\", *p);\n    return 0;\n}",
        "typedef pointer: 8",
        "در union فقط عضوی را بخوانید که آخرین بار نوشته شده است؛ برای تشخیص عضو فعال از برچسب استفاده کنید.",
        "c");

    add(391,
        "typedef with Function Pointers",
        "در این درس «typedef with Function Pointers» را بررسی می‌کنیم؛ این درس اجتماع‌ها، شمارشی‌ها و typedef و کاربردهای پیشرفتهٔ آن‌ها را معرفی می‌کند.",
        ["typedef with Function Pointers: union اعضا را در یک ناحیهٔ مشترک حافظه قرار می‌دهد و enum مجموعه‌ای از ثابت‌های صحیح نام‌دار است.", "typedef with Function Pointers: typedef نام مستعار نوع می‌سازد و اتحادیه‌های برچسب‌دار و ساختارهای ناشناس الگوهای رایج طراحی‌اند.", "کاربرد عملی: می‌توانید union، enum و typedef را تعریف کنید و نوع مناسب را برای مدل‌سازی داده انتخاب نمایید."],
        "#include <stdio.h>\n\ntypedef int (*BinOp)(int, int);\nint add_two(int a, int b) { return a + b; }\n\nint main(void)\n{\n    BinOp op = add_two;\n    printf(\"typedef function pointer: %d\\n\", op(3, 4));\n    return 0;\n}",
        "typedef function pointer: 7",
        "در union فقط عضوی را بخوانید که آخرین بار نوشته شده است؛ برای تشخیص عضو فعال از برچسب استفاده کنید.",
        "c");

    add(392,
        "Anonymous Structures and Unions",
        "در این درس «Anonymous Structures and Unions» را بررسی می‌کنیم؛ این درس اجتماع‌ها، شمارشی‌ها و typedef و کاربردهای پیشرفتهٔ آن‌ها را معرفی می‌کند.",
        ["Anonymous Structures and Unions: union اعضا را در یک ناحیهٔ مشترک حافظه قرار می‌دهد و enum مجموعه‌ای از ثابت‌های صحیح نام‌دار است.", "Anonymous Structures and Unions: typedef نام مستعار نوع می‌سازد و اتحادیه‌های برچسب‌دار و ساختارهای ناشناس الگوهای رایج طراحی‌اند.", "کاربرد عملی: می‌توانید union، enum و typedef را تعریف کنید و نوع مناسب را برای مدل‌سازی داده انتخاب نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    struct { int id; char code; } anonymous = {5, 'X'};\n    printf(\"anonymous struct: %d %c\\n\", anonymous.id, anonymous.code);\n    return 0;\n}",
        "anonymous struct: 5 X",
        "در union فقط عضوی را بخوانید که آخرین بار نوشته شده است؛ برای تشخیص عضو فعال از برچسب استفاده کنید.",
        "c");

    add(393,
        "Anonymous Members",
        "در این درس «Anonymous Members» را بررسی می‌کنیم؛ این درس اجتماع‌ها، شمارشی‌ها و typedef و کاربردهای پیشرفتهٔ آن‌ها را معرفی می‌کند.",
        ["Anonymous Members: union اعضا را در یک ناحیهٔ مشترک حافظه قرار می‌دهد و enum مجموعه‌ای از ثابت‌های صحیح نام‌دار است.", "Anonymous Members: typedef نام مستعار نوع می‌سازد و اتحادیه‌های برچسب‌دار و ساختارهای ناشناس الگوهای رایج طراحی‌اند.", "کاربرد عملی: می‌توانید union، enum و typedef را تعریف کنید و نوع مناسب را برای مدل‌سازی داده انتخاب نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    struct Wrapper {\n        union { int i; float f; };\n        int kind;\n    };\n    struct Wrapper w;\n    w.i = 9;\n    w.kind = 0;\n    printf(\"anonymous member: %d\\n\", w.i);\n    return 0;\n}",
        "anonymous member: 9",
        "در union فقط عضوی را بخوانید که آخرین بار نوشته شده است؛ برای تشخیص عضو فعال از برچسب استفاده کنید.",
        "c");

})();
