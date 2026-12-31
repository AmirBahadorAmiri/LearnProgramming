(function () {
    const add = cGroup("17. Scope, Storage Duration and Linkage");

    add(334,
        "Scope Rules",
        "در این درس «Scope Rules» را بررسی می‌کنیم؛ این درس دامنه، طول عمر ذخیره‌سازی، پیوند و کلاس‌های ذخیره‌سازی را توضیح می‌دهد.",
        ["Scope Rules: دامنه تعیین می‌کند نام کجا قابل‌دسترس است و طول عمر ذخیره‌سازی تعیین می‌کند شیء چه زمانی وجود دارد.", "Scope Rules: پیوند درون‌فایلی، برون‌فایلی یا بدون پیوند با static و extern کنترل می‌شود و _Thread_local ذخیره‌سازی هر ریسمان را جدا می‌کند.", "کاربرد عملی: می‌توانید متغیر محلی، سراسری، static و extern را در جای درست به کار ببرید و تداخل نام‌ها را مدیریت کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int outer = 1;\n    {\n        int inner = 2;\n        printf(\"scope: outer=%d inner=%d\\n\", outer, inner);\n    }\n    return 0;\n}",
        "scope: outer=1 inner=2",
        "برای دادهٔ خصوصی یک فایل از static در سطح فایل استفاده کنید و متغیر سراسری را فقط در صورت ضرورت تعریف نمایید.",
        "c");

    add(335,
        "Block Scope",
        "در این درس «Block Scope» را بررسی می‌کنیم؛ این درس دامنه، طول عمر ذخیره‌سازی، پیوند و کلاس‌های ذخیره‌سازی را توضیح می‌دهد.",
        ["Block Scope: دامنه تعیین می‌کند نام کجا قابل‌دسترس است و طول عمر ذخیره‌سازی تعیین می‌کند شیء چه زمانی وجود دارد.", "Block Scope: پیوند درون‌فایلی، برون‌فایلی یا بدون پیوند با static و extern کنترل می‌شود و _Thread_local ذخیره‌سازی هر ریسمان را جدا می‌کند.", "کاربرد عملی: می‌توانید متغیر محلی، سراسری، static و extern را در جای درست به کار ببرید و تداخل نام‌ها را مدیریت کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    {\n        int block_only = 5;\n        printf(\"block scope: %d\\n\", block_only);\n    }\n    return 0;\n}",
        "block scope: 5",
        "برای دادهٔ خصوصی یک فایل از static در سطح فایل استفاده کنید و متغیر سراسری را فقط در صورت ضرورت تعریف نمایید.",
        "c");

    add(336,
        "File Scope",
        "در این درس «File Scope» را بررسی می‌کنیم؛ این درس دامنه، طول عمر ذخیره‌سازی، پیوند و کلاس‌های ذخیره‌سازی را توضیح می‌دهد.",
        ["File Scope: دامنه تعیین می‌کند نام کجا قابل‌دسترس است و طول عمر ذخیره‌سازی تعیین می‌کند شیء چه زمانی وجود دارد.", "File Scope: پیوند درون‌فایلی، برون‌فایلی یا بدون پیوند با static و extern کنترل می‌شود و _Thread_local ذخیره‌سازی هر ریسمان را جدا می‌کند.", "کاربرد عملی: می‌توانید متغیر محلی، سراسری، static و extern را در جای درست به کار ببرید و تداخل نام‌ها را مدیریت کنید."],
        "#include <stdio.h>\n\nint file_scope_value = 10;\n\nint main(void)\n{\n    printf(\"file scope global: %d\\n\", file_scope_value);\n    return 0;\n}",
        "file scope global: 10",
        "برای دادهٔ خصوصی یک فایل از static در سطح فایل استفاده کنید و متغیر سراسری را فقط در صورت ضرورت تعریف نمایید.",
        "c");

    add(337,
        "Function Scope",
        "در این درس «Function Scope» را بررسی می‌کنیم؛ این درس دامنه، طول عمر ذخیره‌سازی، پیوند و کلاس‌های ذخیره‌سازی را توضیح می‌دهد.",
        ["Function Scope: دامنه تعیین می‌کند نام کجا قابل‌دسترس است و طول عمر ذخیره‌سازی تعیین می‌کند شیء چه زمانی وجود دارد.", "Function Scope: پیوند درون‌فایلی، برون‌فایلی یا بدون پیوند با static و extern کنترل می‌شود و _Thread_local ذخیره‌سازی هر ریسمان را جدا می‌کند.", "کاربرد عملی: می‌توانید متغیر محلی، سراسری، static و extern را در جای درست به کار ببرید و تداخل نام‌ها را مدیریت کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int i = 0;\n    again:\n    printf(\"label scope: %d\\n\", i);\n    if (i++ < 1) goto again;\n    return 0;\n}",
        "label scope: 0\nlabel scope: 1",
        "برای دادهٔ خصوصی یک فایل از static در سطح فایل استفاده کنید و متغیر سراسری را فقط در صورت ضرورت تعریف نمایید.",
        "c");

    add(338,
        "Function Prototype Scope",
        "در این درس «Function Prototype Scope» را بررسی می‌کنیم؛ این درس دامنه، طول عمر ذخیره‌سازی، پیوند و کلاس‌های ذخیره‌سازی را توضیح می‌دهد.",
        ["Function Prototype Scope: دامنه تعیین می‌کند نام کجا قابل‌دسترس است و طول عمر ذخیره‌سازی تعیین می‌کند شیء چه زمانی وجود دارد.", "Function Prototype Scope: پیوند درون‌فایلی، برون‌فایلی یا بدون پیوند با static و extern کنترل می‌شود و _Thread_local ذخیره‌سازی هر ریسمان را جدا می‌کند.", "کاربرد عملی: می‌توانید متغیر محلی، سراسری، static و extern را در جای درست به کار ببرید و تداخل نام‌ها را مدیریت کنید."],
        "#include <stdio.h>\n\nint square_proto(int number);\nint square_proto(int number) { return number * number; }\n\nint main(void)\n{\n    printf(\"prototype scope parameter names are local to declaration: %d\\n\", square_proto(5));\n    return 0;\n}",
        "prototype scope parameter names are local to declaration: 25",
        "برای دادهٔ خصوصی یک فایل از static در سطح فایل استفاده کنید و متغیر سراسری را فقط در صورت ضرورت تعریف نمایید.",
        "c");

    add(339,
        "Storage Duration",
        "در این درس «Storage Duration» را بررسی می‌کنیم؛ این درس دامنه، طول عمر ذخیره‌سازی، پیوند و کلاس‌های ذخیره‌سازی را توضیح می‌دهد.",
        ["Storage Duration: دامنه تعیین می‌کند نام کجا قابل‌دسترس است و طول عمر ذخیره‌سازی تعیین می‌کند شیء چه زمانی وجود دارد.", "Storage Duration: پیوند درون‌فایلی، برون‌فایلی یا بدون پیوند با static و extern کنترل می‌شود و _Thread_local ذخیره‌سازی هر ریسمان را جدا می‌کند.", "کاربرد عملی: می‌توانید متغیر محلی، سراسری، static و extern را در جای درست به کار ببرید و تداخل نام‌ها را مدیریت کنید."],
        "#include <stdio.h>\n\nint next_static(void) {\n    static int count = 0;\n    return ++count;\n}\n\nint main(void)\n{\n    printf(\"static counter calls: %d %d\\n\", next_static(), next_static());\n    return 0;\n}",
        "static counter calls: 1 2",
        "برای دادهٔ خصوصی یک فایل از static در سطح فایل استفاده کنید و متغیر سراسری را فقط در صورت ضرورت تعریف نمایید.",
        "c");

    add(340,
        "Automatic Storage Duration",
        "در این درس «Automatic Storage Duration» را بررسی می‌کنیم؛ این درس دامنه، طول عمر ذخیره‌سازی، پیوند و کلاس‌های ذخیره‌سازی را توضیح می‌دهد.",
        ["Automatic Storage Duration: دامنه تعیین می‌کند نام کجا قابل‌دسترس است و طول عمر ذخیره‌سازی تعیین می‌کند شیء چه زمانی وجود دارد.", "Automatic Storage Duration: پیوند درون‌فایلی، برون‌فایلی یا بدون پیوند با static و extern کنترل می‌شود و _Thread_local ذخیره‌سازی هر ریسمان را جدا می‌کند.", "کاربرد عملی: می‌توانید متغیر محلی، سراسری، static و extern را در جای درست به کار ببرید و تداخل نام‌ها را مدیریت کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    for (int i = 0; i < 2; i++) {\n        int automatic = i + 10;\n        printf(\"automatic: %d\\n\", automatic);\n    }\n    return 0;\n}",
        "automatic: 10\nautomatic: 11",
        "برای دادهٔ خصوصی یک فایل از static در سطح فایل استفاده کنید و متغیر سراسری را فقط در صورت ضرورت تعریف نمایید.",
        "c");

    add(341,
        "Static Storage Duration",
        "در این درس «Static Storage Duration» را بررسی می‌کنیم؛ این درس دامنه، طول عمر ذخیره‌سازی، پیوند و کلاس‌های ذخیره‌سازی را توضیح می‌دهد.",
        ["Static Storage Duration: دامنه تعیین می‌کند نام کجا قابل‌دسترس است و طول عمر ذخیره‌سازی تعیین می‌کند شیء چه زمانی وجود دارد.", "Static Storage Duration: پیوند درون‌فایلی، برون‌فایلی یا بدون پیوند با static و extern کنترل می‌شود و _Thread_local ذخیره‌سازی هر ریسمان را جدا می‌کند.", "کاربرد عملی: می‌توانید متغیر محلی، سراسری، static و extern را در جای درست به کار ببرید و تداخل نام‌ها را مدیریت کنید."],
        "#include <stdio.h>\n\nint static_holder(void) {\n    static int saved = 42;\n    return saved;\n}\n\nint main(void)\n{\n    printf(\"static storage result: %d\\n\", static_holder());\n    return 0;\n}",
        "static storage result: 42",
        "برای دادهٔ خصوصی یک فایل از static در سطح فایل استفاده کنید و متغیر سراسری را فقط در صورت ضرورت تعریف نمایید.",
        "c");

    add(342,
        "Thread Storage Duration",
        "در این درس «Thread Storage Duration» را بررسی می‌کنیم؛ این درس دامنه، طول عمر ذخیره‌سازی، پیوند و کلاس‌های ذخیره‌سازی را توضیح می‌دهد.",
        ["Thread Storage Duration: دامنه تعیین می‌کند نام کجا قابل‌دسترس است و طول عمر ذخیره‌سازی تعیین می‌کند شیء چه زمانی وجود دارد.", "Thread Storage Duration: پیوند درون‌فایلی، برون‌فایلی یا بدون پیوند با static و extern کنترل می‌شود و _Thread_local ذخیره‌سازی هر ریسمان را جدا می‌کند.", "کاربرد عملی: می‌توانید متغیر محلی، سراسری، static و extern را در جای درست به کار ببرید و تداخل نام‌ها را مدیریت کنید."],
        "#include <stdio.h>\n\n_Thread_local int tls_value = 9;\n\nint main(void)\n{\n    printf(\"thread storage value: %d\\n\", tls_value);\n    return 0;\n}",
        "thread storage value: 9",
        "برای دادهٔ خصوصی یک فایل از static در سطح فایل استفاده کنید و متغیر سراسری را فقط در صورت ضرورت تعریف نمایید.",
        "c");

    add(343,
        "Allocated Storage Duration",
        "در این درس «Allocated Storage Duration» را بررسی می‌کنیم؛ این درس دامنه، طول عمر ذخیره‌سازی، پیوند و کلاس‌های ذخیره‌سازی را توضیح می‌دهد.",
        ["Allocated Storage Duration: دامنه تعیین می‌کند نام کجا قابل‌دسترس است و طول عمر ذخیره‌سازی تعیین می‌کند شیء چه زمانی وجود دارد.", "Allocated Storage Duration: پیوند درون‌فایلی، برون‌فایلی یا بدون پیوند با static و extern کنترل می‌شود و _Thread_local ذخیره‌سازی هر ریسمان را جدا می‌کند.", "کاربرد عملی: می‌توانید متغیر محلی، سراسری، static و extern را در جای درست به کار ببرید و تداخل نام‌ها را مدیریت کنید."],
        "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void)\n{\n    int *data = malloc(3 * sizeof *data);\n    if (!data) return 1;\n    data[0] = 7;\n    printf(\"allocated storage: %d\\n\", data[0]);\n    free(data);\n    return 0;\n}",
        "allocated storage: 7",
        "برای دادهٔ خصوصی یک فایل از static در سطح فایل استفاده کنید و متغیر سراسری را فقط در صورت ضرورت تعریف نمایید.",
        "c");

    add(344,
        "Linkage",
        "در این درس «Linkage» را بررسی می‌کنیم؛ این درس دامنه، طول عمر ذخیره‌سازی، پیوند و کلاس‌های ذخیره‌سازی را توضیح می‌دهد.",
        ["Linkage: دامنه تعیین می‌کند نام کجا قابل‌دسترس است و طول عمر ذخیره‌سازی تعیین می‌کند شیء چه زمانی وجود دارد.", "Linkage: پیوند درون‌فایلی، برون‌فایلی یا بدون پیوند با static و extern کنترل می‌شود و _Thread_local ذخیره‌سازی هر ریسمان را جدا می‌کند.", "کاربرد عملی: می‌توانید متغیر محلی، سراسری، static و extern را در جای درست به کار ببرید و تداخل نام‌ها را مدیریت کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"linkage connects declarations across translation units.\\n\");\n    return 0;\n}",
        "linkage connects declarations across translation units.",
        "برای دادهٔ خصوصی یک فایل از static در سطح فایل استفاده کنید و متغیر سراسری را فقط در صورت ضرورت تعریف نمایید.",
        "c");

    add(345,
        "External Linkage",
        "در این درس «External Linkage» را بررسی می‌کنیم؛ این درس دامنه، طول عمر ذخیره‌سازی، پیوند و کلاس‌های ذخیره‌سازی را توضیح می‌دهد.",
        ["External Linkage: دامنه تعیین می‌کند نام کجا قابل‌دسترس است و طول عمر ذخیره‌سازی تعیین می‌کند شیء چه زمانی وجود دارد.", "External Linkage: پیوند درون‌فایلی، برون‌فایلی یا بدون پیوند با static و extern کنترل می‌شود و _Thread_local ذخیره‌سازی هر ریسمان را جدا می‌کند.", "کاربرد عملی: می‌توانید متغیر محلی، سراسری، static و extern را در جای درست به کار ببرید و تداخل نام‌ها را مدیریت کنید."],
        "#include <stdio.h>\n\nint external_shared = 8;\n\nint main(void)\n{\n    printf(\"external linkage global: %d\\n\", external_shared);\n    return 0;\n}",
        "external linkage global: 8",
        "برای دادهٔ خصوصی یک فایل از static در سطح فایل استفاده کنید و متغیر سراسری را فقط در صورت ضرورت تعریف نمایید.",
        "c");

    add(346,
        "Internal Linkage",
        "در این درس «Internal Linkage» را بررسی می‌کنیم؛ این درس دامنه، طول عمر ذخیره‌سازی، پیوند و کلاس‌های ذخیره‌سازی را توضیح می‌دهد.",
        ["Internal Linkage: دامنه تعیین می‌کند نام کجا قابل‌دسترس است و طول عمر ذخیره‌سازی تعیین می‌کند شیء چه زمانی وجود دارد.", "Internal Linkage: پیوند درون‌فایلی، برون‌فایلی یا بدون پیوند با static و extern کنترل می‌شود و _Thread_local ذخیره‌سازی هر ریسمان را جدا می‌کند.", "کاربرد عملی: می‌توانید متغیر محلی، سراسری، static و extern را در جای درست به کار ببرید و تداخل نام‌ها را مدیریت کنید."],
        "#include <stdio.h>\n\nstatic int internal_helper(void) { return 6; }\n\nint main(void)\n{\n    printf(\"internal linkage helper: %d\\n\", internal_helper());\n    return 0;\n}",
        "internal linkage helper: 6",
        "برای دادهٔ خصوصی یک فایل از static در سطح فایل استفاده کنید و متغیر سراسری را فقط در صورت ضرورت تعریف نمایید.",
        "c");

    add(347,
        "No Linkage",
        "در این درس «No Linkage» را بررسی می‌کنیم؛ این درس دامنه، طول عمر ذخیره‌سازی، پیوند و کلاس‌های ذخیره‌سازی را توضیح می‌دهد.",
        ["No Linkage: دامنه تعیین می‌کند نام کجا قابل‌دسترس است و طول عمر ذخیره‌سازی تعیین می‌کند شیء چه زمانی وجود دارد.", "No Linkage: پیوند درون‌فایلی، برون‌فایلی یا بدون پیوند با static و extern کنترل می‌شود و _Thread_local ذخیره‌سازی هر ریسمان را جدا می‌کند.", "کاربرد عملی: می‌توانید متغیر محلی، سراسری، static و extern را در جای درست به کار ببرید و تداخل نام‌ها را مدیریت کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int no_linkage = 3;\n    printf(\"no linkage local: %d\\n\", no_linkage);\n    return 0;\n}",
        "no linkage local: 3",
        "برای دادهٔ خصوصی یک فایل از static در سطح فایل استفاده کنید و متغیر سراسری را فقط در صورت ضرورت تعریف نمایید.",
        "c");

    add(348,
        "auto Storage-Class Specifier",
        "در این درس «auto Storage-Class Specifier» را بررسی می‌کنیم؛ این درس دامنه، طول عمر ذخیره‌سازی، پیوند و کلاس‌های ذخیره‌سازی را توضیح می‌دهد.",
        ["auto Storage-Class Specifier: دامنه تعیین می‌کند نام کجا قابل‌دسترس است و طول عمر ذخیره‌سازی تعیین می‌کند شیء چه زمانی وجود دارد.", "auto Storage-Class Specifier: پیوند درون‌فایلی، برون‌فایلی یا بدون پیوند با static و extern کنترل می‌شود و _Thread_local ذخیره‌سازی هر ریسمان را جدا می‌کند.", "کاربرد عملی: می‌توانید متغیر محلی، سراسری، static و extern را در جای درست به کار ببرید و تداخل نام‌ها را مدیریت کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    auto int automatic_specifier = 4;\n    printf(\"auto specifier: %d\\n\", automatic_specifier);\n    return 0;\n}",
        "auto specifier: 4",
        "برای دادهٔ خصوصی یک فایل از static در سطح فایل استفاده کنید و متغیر سراسری را فقط در صورت ضرورت تعریف نمایید.",
        "c");

    add(349,
        "register Storage-Class Specifier",
        "در این درس «register Storage-Class Specifier» را بررسی می‌کنیم؛ این درس دامنه، طول عمر ذخیره‌سازی، پیوند و کلاس‌های ذخیره‌سازی را توضیح می‌دهد.",
        ["register Storage-Class Specifier: دامنه تعیین می‌کند نام کجا قابل‌دسترس است و طول عمر ذخیره‌سازی تعیین می‌کند شیء چه زمانی وجود دارد.", "register Storage-Class Specifier: پیوند درون‌فایلی، برون‌فایلی یا بدون پیوند با static و extern کنترل می‌شود و _Thread_local ذخیره‌سازی هر ریسمان را جدا می‌کند.", "کاربرد عملی: می‌توانید متغیر محلی، سراسری، static و extern را در جای درست به کار ببرید و تداخل نام‌ها را مدیریت کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    register int fast_local = 7;\n    printf(\"register hint: %d\\n\", fast_local);\n    return 0;\n}",
        "register hint: 7",
        "برای دادهٔ خصوصی یک فایل از static در سطح فایل استفاده کنید و متغیر سراسری را فقط در صورت ضرورت تعریف نمایید.",
        "c");

    add(350,
        "static Storage-Class Specifier",
        "در این درس «static Storage-Class Specifier» را بررسی می‌کنیم؛ این درس دامنه، طول عمر ذخیره‌سازی، پیوند و کلاس‌های ذخیره‌سازی را توضیح می‌دهد.",
        ["static Storage-Class Specifier: دامنه تعیین می‌کند نام کجا قابل‌دسترس است و طول عمر ذخیره‌سازی تعیین می‌کند شیء چه زمانی وجود دارد.", "static Storage-Class Specifier: پیوند درون‌فایلی، برون‌فایلی یا بدون پیوند با static و extern کنترل می‌شود و _Thread_local ذخیره‌سازی هر ریسمان را جدا می‌کند.", "کاربرد عملی: می‌توانید متغیر محلی، سراسری، static و extern را در جای درست به کار ببرید و تداخل نام‌ها را مدیریت کنید."],
        "#include <stdio.h>\n\nint static_step(void) {\n    static int value = 0;\n    return ++value;\n}\n\nint main(void)\n{\n    printf(\"static local keeps state: %d %d\\n\", static_step(), static_step());\n    return 0;\n}",
        "static local keeps state: 1 2",
        "برای دادهٔ خصوصی یک فایل از static در سطح فایل استفاده کنید و متغیر سراسری را فقط در صورت ضرورت تعریف نمایید.",
        "c");

    add(351,
        "extern Storage-Class Specifier",
        "در این درس «extern Storage-Class Specifier» را بررسی می‌کنیم؛ این درس دامنه، طول عمر ذخیره‌سازی، پیوند و کلاس‌های ذخیره‌سازی را توضیح می‌دهد.",
        ["extern Storage-Class Specifier: دامنه تعیین می‌کند نام کجا قابل‌دسترس است و طول عمر ذخیره‌سازی تعیین می‌کند شیء چه زمانی وجود دارد.", "extern Storage-Class Specifier: پیوند درون‌فایلی، برون‌فایلی یا بدون پیوند با static و extern کنترل می‌شود و _Thread_local ذخیره‌سازی هر ریسمان را جدا می‌کند.", "کاربرد عملی: می‌توانید متغیر محلی، سراسری، static و extern را در جای درست به کار ببرید و تداخل نام‌ها را مدیریت کنید."],
        "#include <stdio.h>\n\nint external_value = 11;\n\nint main(void)\n{\n    extern int external_value;\n    printf(\"extern access: %d\\n\", external_value);\n    return 0;\n}",
        "extern access: 11",
        "برای دادهٔ خصوصی یک فایل از static در سطح فایل استفاده کنید و متغیر سراسری را فقط در صورت ضرورت تعریف نمایید.",
        "c");

    add(352,
        "_Thread_local Storage-Class Specifier",
        "در این درس «_Thread_local Storage-Class Specifier» را بررسی می‌کنیم؛ این درس دامنه، طول عمر ذخیره‌سازی، پیوند و کلاس‌های ذخیره‌سازی را توضیح می‌دهد.",
        ["_Thread_local Storage-Class Specifier: دامنه تعیین می‌کند نام کجا قابل‌دسترس است و طول عمر ذخیره‌سازی تعیین می‌کند شیء چه زمانی وجود دارد.", "_Thread_local Storage-Class Specifier: پیوند درون‌فایلی، برون‌فایلی یا بدون پیوند با static و extern کنترل می‌شود و _Thread_local ذخیره‌سازی هر ریسمان را جدا می‌کند.", "کاربرد عملی: می‌توانید متغیر محلی، سراسری، static و extern را در جای درست به کار ببرید و تداخل نام‌ها را مدیریت کنید."],
        "#include <stdio.h>\n\n_Thread_local int thread_local_object = 12;\n\nint main(void)\n{\n    printf(\"_Thread_local object: %d\\n\", thread_local_object);\n    return 0;\n}",
        "_Thread_local object: 12",
        "برای دادهٔ خصوصی یک فایل از static در سطح فایل استفاده کنید و متغیر سراسری را فقط در صورت ضرورت تعریف نمایید.",
        "c");

    add(353,
        "Storage Classes and Object Lifetime",
        "در این درس «Storage Classes and Object Lifetime» را بررسی می‌کنیم؛ این درس دامنه، طول عمر ذخیره‌سازی، پیوند و کلاس‌های ذخیره‌سازی را توضیح می‌دهد.",
        ["Storage Classes and Object Lifetime: دامنه تعیین می‌کند نام کجا قابل‌دسترس است و طول عمر ذخیره‌سازی تعیین می‌کند شیء چه زمانی وجود دارد.", "Storage Classes and Object Lifetime: پیوند درون‌فایلی، برون‌فایلی یا بدون پیوند با static و extern کنترل می‌شود و _Thread_local ذخیره‌سازی هر ریسمان را جدا می‌کند.", "کاربرد عملی: می‌توانید متغیر محلی، سراسری، static و extern را در جای درست به کار ببرید و تداخل نام‌ها را مدیریت کنید."],
        "#include <stdio.h>\n\nint lifetime_counter(void) {\n    static int n = 0;\n    return ++n;\n}\n\nint main(void)\n{\n    printf(\"lifetime across calls: %d %d %d\\n\", lifetime_counter(), lifetime_counter(), lifetime_counter());\n    return 0;\n}",
        "lifetime across calls: 1 2 3",
        "برای دادهٔ خصوصی یک فایل از static در سطح فایل استفاده کنید و متغیر سراسری را فقط در صورت ضرورت تعریف نمایید.",
        "c");

})();
