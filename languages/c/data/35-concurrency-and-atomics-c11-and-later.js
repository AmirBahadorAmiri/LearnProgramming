(function () {
    const add = cGroup("35. Concurrency and Atomics: C11 and Later");

    add(708,
        "Introduction to C Concurrency",
        "در این درس «Introduction to C Concurrency» را بررسی می‌کنیم؛ این درس مدل حافظهٔ C11، ریسمان‌ها، mutex و عملیات اتمی را معرفی می‌کند.",
        ["Introduction to C Concurrency: threads.h و stdatomic.h رابط استاندارد برای ایجاد ریسمان، همگام‌سازی و دسترسی اتمی به دادهٔ مشترک ارائه می‌دهند.", "Introduction to C Concurrency: شرط مسابقه و data race تنها با همگام‌سازی صحیح و انتخاب ترتیب حافظهٔ مناسب جلوگیری می‌شوند.", "کاربرد عملی: می‌توانید ریسمان ایجاد و join کنید، با mutex از دادهٔ مشترک محافظت نمایید و شمارندهٔ اتمی بسازید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"C11 standard concurrency is optional but portable\\n\");\n    return 0;\n}",
        "C11 standard concurrency is optional but portable",
        "پشتیبانی threads.h در برخی کامپایلرها اختیاری است؛ در صورت نبود آن از pthreads یا API پلتفرم استفاده کنید.",
        "c");

    add(709,
        "Threads and Processes",
        "در این درس «Threads and Processes» را بررسی می‌کنیم؛ این درس مدل حافظهٔ C11، ریسمان‌ها، mutex و عملیات اتمی را معرفی می‌کند.",
        ["Threads and Processes: threads.h و stdatomic.h رابط استاندارد برای ایجاد ریسمان، همگام‌سازی و دسترسی اتمی به دادهٔ مشترک ارائه می‌دهند.", "Threads and Processes: شرط مسابقه و data race تنها با همگام‌سازی صحیح و انتخاب ترتیب حافظهٔ مناسب جلوگیری می‌شوند.", "کاربرد عملی: می‌توانید ریسمان ایجاد و join کنید، با mutex از دادهٔ مشترک محافظت نمایید و شمارندهٔ اتمی بسازید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"Threads share memory; processes have separate address spaces\\n\");\n    return 0;\n}",
        "Threads share memory; processes have separate address spaces",
        "پشتیبانی threads.h در برخی کامپایلرها اختیاری است؛ در صورت نبود آن از pthreads یا API پلتفرم استفاده کنید.",
        "c");

    add(710,
        "threads.h",
        "در این درس «threads.h» را بررسی می‌کنیم؛ این درس مدل حافظهٔ C11، ریسمان‌ها، mutex و عملیات اتمی را معرفی می‌کند.",
        ["threads.h: threads.h و stdatomic.h رابط استاندارد برای ایجاد ریسمان، همگام‌سازی و دسترسی اتمی به دادهٔ مشترک ارائه می‌دهند.", "threads.h: شرط مسابقه و data race تنها با همگام‌سازی صحیح و انتخاب ترتیب حافظهٔ مناسب جلوگیری می‌شوند.", "کاربرد عملی: می‌توانید ریسمان ایجاد و join کنید، با mutex از دادهٔ مشترک محافظت نمایید و شمارندهٔ اتمی بسازید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"threads.h offers thrd_t, mtx_t, cnd_t, and tss_t\\n\");\n    return 0;\n}",
        "threads.h offers thrd_t, mtx_t, cnd_t, and tss_t",
        "پشتیبانی threads.h در برخی کامپایلرها اختیاری است؛ در صورت نبود آن از pthreads یا API پلتفرم استفاده کنید.",
        "c");

    add(711,
        "thrd_t",
        "در این درس «thrd_t» را بررسی می‌کنیم؛ این درس مدل حافظهٔ C11، ریسمان‌ها، mutex و عملیات اتمی را معرفی می‌کند.",
        ["thrd_t: threads.h و stdatomic.h رابط استاندارد برای ایجاد ریسمان، همگام‌سازی و دسترسی اتمی به دادهٔ مشترک ارائه می‌دهند.", "thrd_t: شرط مسابقه و data race تنها با همگام‌سازی صحیح و انتخاب ترتیب حافظهٔ مناسب جلوگیری می‌شوند.", "کاربرد عملی: می‌توانید ریسمان ایجاد و join کنید، با mutex از دادهٔ مشترک محافظت نمایید و شمارندهٔ اتمی بسازید."],
        "#include <stdio.h>\n#include <threads.h>\n\nint main(void)\n{\n    thrd_t worker;\n    printf(\"thrd_t declared: size %zu\\n\", sizeof worker);\n    return 0;\n}",
        "thrd_t declared: size 8",
        "پشتیبانی threads.h در برخی کامپایلرها اختیاری است؛ در صورت نبود آن از pthreads یا API پلتفرم استفاده کنید.",
        "c");

    add(712,
        "thrd_create()",
        "در این درس «thrd_create()» را بررسی می‌کنیم؛ این درس مدل حافظهٔ C11، ریسمان‌ها، mutex و عملیات اتمی را معرفی می‌کند.",
        ["thrd_create(): threads.h و stdatomic.h رابط استاندارد برای ایجاد ریسمان، همگام‌سازی و دسترسی اتمی به دادهٔ مشترک ارائه می‌دهند.", "thrd_create(): شرط مسابقه و data race تنها با همگام‌سازی صحیح و انتخاب ترتیب حافظهٔ مناسب جلوگیری می‌شوند.", "کاربرد عملی: می‌توانید ریسمان ایجاد و join کنید، با mutex از دادهٔ مشترک محافظت نمایید و شمارندهٔ اتمی بسازید."],
        "#include <stdio.h>\n#include <threads.h>\n\nint worker_fn(void *arg) { int *value = arg; return *value; }\n\nint main(void)\n{\n    thrd_t thread;\n    int input = 42;\n    if (thrd_create(&thread, worker_fn, &input) == thrd_success) {\n        int result = 0;\n        thrd_join(thread, &result);\n        printf(\"thread result: %d\\n\", result);\n    }\n    return 0;\n}",
        "thread result: 42",
        "پشتیبانی threads.h در برخی کامپایلرها اختیاری است؛ در صورت نبود آن از pthreads یا API پلتفرم استفاده کنید.",
        "c");

    add(713,
        "thrd_join()",
        "در این درس «thrd_join()» را بررسی می‌کنیم؛ این درس مدل حافظهٔ C11، ریسمان‌ها، mutex و عملیات اتمی را معرفی می‌کند.",
        ["thrd_join(): threads.h و stdatomic.h رابط استاندارد برای ایجاد ریسمان، همگام‌سازی و دسترسی اتمی به دادهٔ مشترک ارائه می‌دهند.", "thrd_join(): شرط مسابقه و data race تنها با همگام‌سازی صحیح و انتخاب ترتیب حافظهٔ مناسب جلوگیری می‌شوند.", "کاربرد عملی: می‌توانید ریسمان ایجاد و join کنید، با mutex از دادهٔ مشترک محافظت نمایید و شمارندهٔ اتمی بسازید."],
        "#include <stdio.h>\n#include <threads.h>\n\nint join_worker(void *arg) { (void)arg; return 7; }\n\nint main(void)\n{\n    thrd_t t;\n    if (thrd_create(&t, join_worker, NULL) == thrd_success) {\n        int code = 0;\n        thrd_join(t, &code);\n        printf(\"joined code: %d\\n\", code);\n    }\n    return 0;\n}",
        "joined code: 7",
        "پشتیبانی threads.h در برخی کامپایلرها اختیاری است؛ در صورت نبود آن از pthreads یا API پلتفرم استفاده کنید.",
        "c");

    add(714,
        "thrd_detach()",
        "در این درس «thrd_detach()» را بررسی می‌کنیم؛ این درس مدل حافظهٔ C11، ریسمان‌ها، mutex و عملیات اتمی را معرفی می‌کند.",
        ["thrd_detach(): threads.h و stdatomic.h رابط استاندارد برای ایجاد ریسمان، همگام‌سازی و دسترسی اتمی به دادهٔ مشترک ارائه می‌دهند.", "thrd_detach(): شرط مسابقه و data race تنها با همگام‌سازی صحیح و انتخاب ترتیب حافظهٔ مناسب جلوگیری می‌شوند.", "کاربرد عملی: می‌توانید ریسمان ایجاد و join کنید، با mutex از دادهٔ مشترک محافظت نمایید و شمارندهٔ اتمی بسازید."],
        "#include <stdio.h>\n#include <threads.h>\n\nint detached_worker(void *arg) { (void)arg; return 0; }\n\nint main(void)\n{\n    thrd_t t;\n    if (thrd_create(&t, detached_worker, NULL) == thrd_success) {\n        if (thrd_detach(t) == thrd_success) printf(\"thread detached\\n\");\n    }\n    return 0;\n}",
        "thread detached",
        "پشتیبانی threads.h در برخی کامپایلرها اختیاری است؛ در صورت نبود آن از pthreads یا API پلتفرم استفاده کنید.",
        "c");

    add(715,
        "Thread Return Values",
        "در این درس «Thread Return Values» را بررسی می‌کنیم؛ این درس مدل حافظهٔ C11، ریسمان‌ها، mutex و عملیات اتمی را معرفی می‌کند.",
        ["Thread Return Values: threads.h و stdatomic.h رابط استاندارد برای ایجاد ریسمان، همگام‌سازی و دسترسی اتمی به دادهٔ مشترک ارائه می‌دهند.", "Thread Return Values: شرط مسابقه و data race تنها با همگام‌سازی صحیح و انتخاب ترتیب حافظهٔ مناسب جلوگیری می‌شوند.", "کاربرد عملی: می‌توانید ریسمان ایجاد و join کنید، با mutex از دادهٔ مشترک محافظت نمایید و شمارندهٔ اتمی بسازید."],
        "#include <stdio.h>\n#include <threads.h>\n\nint return_worker(void *arg) { (void)arg; return 123; }\n\nint main(void)\n{\n    thrd_t t;\n    if (thrd_create(&t, return_worker, NULL) == thrd_success) {\n        int value = 0;\n        thrd_join(t, &value);\n        printf(\"return value: %d\\n\", value);\n    }\n    return 0;\n}",
        "return value: 123",
        "پشتیبانی threads.h در برخی کامپایلرها اختیاری است؛ در صورت نبود آن از pthreads یا API پلتفرم استفاده کنید.",
        "c");

    add(716,
        "Mutexes",
        "در این درس «Mutexes» را بررسی می‌کنیم؛ این درس مدل حافظهٔ C11، ریسمان‌ها، mutex و عملیات اتمی را معرفی می‌کند.",
        ["Mutexes: threads.h و stdatomic.h رابط استاندارد برای ایجاد ریسمان، همگام‌سازی و دسترسی اتمی به دادهٔ مشترک ارائه می‌دهند.", "Mutexes: شرط مسابقه و data race تنها با همگام‌سازی صحیح و انتخاب ترتیب حافظهٔ مناسب جلوگیری می‌شوند.", "کاربرد عملی: می‌توانید ریسمان ایجاد و join کنید، با mutex از دادهٔ مشترک محافظت نمایید و شمارندهٔ اتمی بسازید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"A mutex serializes access to shared data\\n\");\n    return 0;\n}",
        "A mutex serializes access to shared data",
        "پشتیبانی threads.h در برخی کامپایلرها اختیاری است؛ در صورت نبود آن از pthreads یا API پلتفرم استفاده کنید.",
        "c");

    add(717,
        "mtx_t",
        "در این درس «mtx_t» را بررسی می‌کنیم؛ این درس مدل حافظهٔ C11، ریسمان‌ها، mutex و عملیات اتمی را معرفی می‌کند.",
        ["mtx_t: threads.h و stdatomic.h رابط استاندارد برای ایجاد ریسمان، همگام‌سازی و دسترسی اتمی به دادهٔ مشترک ارائه می‌دهند.", "mtx_t: شرط مسابقه و data race تنها با همگام‌سازی صحیح و انتخاب ترتیب حافظهٔ مناسب جلوگیری می‌شوند.", "کاربرد عملی: می‌توانید ریسمان ایجاد و join کنید، با mutex از دادهٔ مشترک محافظت نمایید و شمارندهٔ اتمی بسازید."],
        "#include <stdio.h>\n#include <threads.h>\n\nint main(void)\n{\n    mtx_t lock;\n    if (mtx_init(&lock, mtx_plain) == thrd_success) {\n        printf(\"mutex initialized\\n\");\n        mtx_destroy(&lock);\n    }\n    return 0;\n}",
        "mutex initialized",
        "پشتیبانی threads.h در برخی کامپایلرها اختیاری است؛ در صورت نبود آن از pthreads یا API پلتفرم استفاده کنید.",
        "c");

    add(718,
        "Condition Variables",
        "در این درس «Condition Variables» را بررسی می‌کنیم؛ این درس مدل حافظهٔ C11، ریسمان‌ها، mutex و عملیات اتمی را معرفی می‌کند.",
        ["Condition Variables: threads.h و stdatomic.h رابط استاندارد برای ایجاد ریسمان، همگام‌سازی و دسترسی اتمی به دادهٔ مشترک ارائه می‌دهند.", "Condition Variables: شرط مسابقه و data race تنها با همگام‌سازی صحیح و انتخاب ترتیب حافظهٔ مناسب جلوگیری می‌شوند.", "کاربرد عملی: می‌توانید ریسمان ایجاد و join کنید، با mutex از دادهٔ مشترک محافظت نمایید و شمارندهٔ اتمی بسازید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"Condition variables wait for a predicate to become true\\n\");\n    return 0;\n}",
        "Condition variables wait for a predicate to become true",
        "پشتیبانی threads.h در برخی کامپایلرها اختیاری است؛ در صورت نبود آن از pthreads یا API پلتفرم استفاده کنید.",
        "c");

    add(719,
        "cnd_t",
        "در این درس «cnd_t» را بررسی می‌کنیم؛ این درس مدل حافظهٔ C11، ریسمان‌ها، mutex و عملیات اتمی را معرفی می‌کند.",
        ["cnd_t: threads.h و stdatomic.h رابط استاندارد برای ایجاد ریسمان، همگام‌سازی و دسترسی اتمی به دادهٔ مشترک ارائه می‌دهند.", "cnd_t: شرط مسابقه و data race تنها با همگام‌سازی صحیح و انتخاب ترتیب حافظهٔ مناسب جلوگیری می‌شوند.", "کاربرد عملی: می‌توانید ریسمان ایجاد و join کنید، با mutex از دادهٔ مشترک محافظت نمایید و شمارندهٔ اتمی بسازید."],
        "#include <stdio.h>\n#include <threads.h>\n\nint main(void)\n{\n    cnd_t condition;\n    if (cnd_init(&condition) == thrd_success) {\n        printf(\"conditionvariable initialized\\n\");\n        cnd_destroy(&condition);\n    }\n    return 0;\n}",
        "conditionvariable initialized",
        "پشتیبانی threads.h در برخی کامپایلرها اختیاری است؛ در صورت نبود آن از pthreads یا API پلتفرم استفاده کنید.",
        "c");

    add(720,
        "Thread-Specific Storage",
        "در این درس «Thread-Specific Storage» را بررسی می‌کنیم؛ این درس مدل حافظهٔ C11، ریسمان‌ها، mutex و عملیات اتمی را معرفی می‌کند.",
        ["Thread-Specific Storage: threads.h و stdatomic.h رابط استاندارد برای ایجاد ریسمان، همگام‌سازی و دسترسی اتمی به دادهٔ مشترک ارائه می‌دهند.", "Thread-Specific Storage: شرط مسابقه و data race تنها با همگام‌سازی صحیح و انتخاب ترتیب حافظهٔ مناسب جلوگیری می‌شوند.", "کاربرد عملی: می‌توانید ریسمان ایجاد و join کنید، با mutex از دادهٔ مشترک محافظت نمایید و شمارندهٔ اتمی بسازید."],
        "#include <stdio.h>\n#include <threads.h>\n\nint main(void)\n{\n    tss_t key;\n    if (tss_create(&key, NULL) == thrd_success) {\n        printf(\"thread-specific key created\\n\");\n        tss_delete(key);\n    }\n    return 0;\n}",
        "thread-specific key created",
        "پشتیبانی threads.h در برخی کامپایلرها اختیاری است؛ در صورت نبود آن از pthreads یا API پلتفرم استفاده کنید.",
        "c");

    add(721,
        "Atomic Types",
        "در این درس «Atomic Types» را بررسی می‌کنیم؛ این درس مدل حافظهٔ C11، ریسمان‌ها، mutex و عملیات اتمی را معرفی می‌کند.",
        ["Atomic Types: threads.h و stdatomic.h رابط استاندارد برای ایجاد ریسمان، همگام‌سازی و دسترسی اتمی به دادهٔ مشترک ارائه می‌دهند.", "Atomic Types: شرط مسابقه و data race تنها با همگام‌سازی صحیح و انتخاب ترتیب حافظهٔ مناسب جلوگیری می‌شوند.", "کاربرد عملی: می‌توانید ریسمان ایجاد و join کنید، با mutex از دادهٔ مشترک محافظت نمایید و شمارندهٔ اتمی بسازید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    _Atomic int atomic_value = 10;\n    int observed = atomic_value;\n    printf(\"atomic type value: %d\\n\", observed);\n    return 0;\n}",
        "atomic type value: 10",
        "پشتیبانی threads.h در برخی کامپایلرها اختیاری است؛ در صورت نبود آن از pthreads یا API پلتفرم استفاده کنید.",
        "c");

    add(722,
        "stdatomic.h",
        "در این درس «stdatomic.h» را بررسی می‌کنیم؛ این درس مدل حافظهٔ C11، ریسمان‌ها، mutex و عملیات اتمی را معرفی می‌کند.",
        ["stdatomic.h: threads.h و stdatomic.h رابط استاندارد برای ایجاد ریسمان، همگام‌سازی و دسترسی اتمی به دادهٔ مشترک ارائه می‌دهند.", "stdatomic.h: شرط مسابقه و data race تنها با همگام‌سازی صحیح و انتخاب ترتیب حافظهٔ مناسب جلوگیری می‌شوند.", "کاربرد عملی: می‌توانید ریسمان ایجاد و join کنید، با mutex از دادهٔ مشترک محافظت نمایید و شمارندهٔ اتمی بسازید."],
        "#include <stdio.h>\n#include <stdatomic.h>\n\nint main(void)\n{\n    printf(\"stdatomic.h provides atomic integer and flag types\\n\");\n    return 0;\n}",
        "stdatomic.h provides atomic integer and flag types",
        "پشتیبانی threads.h در برخی کامپایلرها اختیاری است؛ در صورت نبود آن از pthreads یا API پلتفرم استفاده کنید.",
        "c");

    add(723,
        "atomic_load() and atomic_store()",
        "در این درس «atomic_load() and atomic_store()» را بررسی می‌کنیم؛ این درس مدل حافظهٔ C11، ریسمان‌ها، mutex و عملیات اتمی را معرفی می‌کند.",
        ["atomic_load() and atomic_store(): threads.h و stdatomic.h رابط استاندارد برای ایجاد ریسمان، همگام‌سازی و دسترسی اتمی به دادهٔ مشترک ارائه می‌دهند.", "atomic_load() and atomic_store(): شرط مسابقه و data race تنها با همگام‌سازی صحیح و انتخاب ترتیب حافظهٔ مناسب جلوگیری می‌شوند.", "کاربرد عملی: می‌توانید ریسمان ایجاد و join کنید، با mutex از دادهٔ مشترک محافظت نمایید و شمارندهٔ اتمی بسازید."],
        "#include <stdio.h>\n#include <stdatomic.h>\n\nint main(void)\n{\n    atomic_int value = ATOMIC_VAR_INIT(5);\n    atomic_store(&value, 9);\n    int loaded = atomic_load(&value);\n    printf(\"atomic load/store: %d\\n\", loaded);\n    return 0;\n}",
        "atomic load/store: 9",
        "پشتیبانی threads.h در برخی کامپایلرها اختیاری است؛ در صورت نبود آن از pthreads یا API پلتفرم استفاده کنید.",
        "c");

    add(724,
        "Atomic Read-Modify-Write Operations",
        "در این درس «Atomic Read-Modify-Write Operations» را بررسی می‌کنیم؛ این درس مدل حافظهٔ C11، ریسمان‌ها، mutex و عملیات اتمی را معرفی می‌کند.",
        ["Atomic Read-Modify-Write Operations: threads.h و stdatomic.h رابط استاندارد برای ایجاد ریسمان، همگام‌سازی و دسترسی اتمی به دادهٔ مشترک ارائه می‌دهند.", "Atomic Read-Modify-Write Operations: شرط مسابقه و data race تنها با همگام‌سازی صحیح و انتخاب ترتیب حافظهٔ مناسب جلوگیری می‌شوند.", "کاربرد عملی: می‌توانید ریسمان ایجاد و join کنید، با mutex از دادهٔ مشترک محافظت نمایید و شمارندهٔ اتمی بسازید."],
        "#include <stdio.h>\n#include <stdatomic.h>\n\nint main(void)\n{\n    atomic_int counter = 0;\n    atomic_fetch_add(&counter, 3);\n    printf(\"fetch_add result: %d\\n\", atomic_load(&counter));\n    return 0;\n}",
        "fetch_add result: 3",
        "پشتیبانی threads.h در برخی کامپایلرها اختیاری است؛ در صورت نبود آن از pthreads یا API پلتفرم استفاده کنید.",
        "c");

    add(725,
        "Memory Order",
        "در این درس «Memory Order» را بررسی می‌کنیم؛ این درس مدل حافظهٔ C11، ریسمان‌ها، mutex و عملیات اتمی را معرفی می‌کند.",
        ["Memory Order: threads.h و stdatomic.h رابط استاندارد برای ایجاد ریسمان، همگام‌سازی و دسترسی اتمی به دادهٔ مشترک ارائه می‌دهند.", "Memory Order: شرط مسابقه و data race تنها با همگام‌سازی صحیح و انتخاب ترتیب حافظهٔ مناسب جلوگیری می‌شوند.", "کاربرد عملی: می‌توانید ریسمان ایجاد و join کنید، با mutex از دادهٔ مشترک محافظت نمایید و شمارندهٔ اتمی بسازید."],
        "#include <stdio.h>\n#include <stdatomic.h>\n\nint main(void)\n{\n    atomic_int ready = 0;\n    atomic_store_explicit(&ready, 1, memory_order_release);\n    printf(\"release/acquire order: %d\\n\", atomic_load_explicit(&ready, memory_order_acquire));\n    return 0;\n}",
        "release/acquire order: 1",
        "پشتیبانی threads.h در برخی کامپایلرها اختیاری است؛ در صورت نبود آن از pthreads یا API پلتفرم استفاده کنید.",
        "c");

    add(726,
        "Data Races",
        "در این درس «Data Races» را بررسی می‌کنیم؛ این درس مدل حافظهٔ C11، ریسمان‌ها، mutex و عملیات اتمی را معرفی می‌کند.",
        ["Data Races: threads.h و stdatomic.h رابط استاندارد برای ایجاد ریسمان، همگام‌سازی و دسترسی اتمی به دادهٔ مشترک ارائه می‌دهند.", "Data Races: شرط مسابقه و data race تنها با همگام‌سازی صحیح و انتخاب ترتیب حافظهٔ مناسب جلوگیری می‌شوند.", "کاربرد عملی: می‌توانید ریسمان ایجاد و join کنید، با mutex از دادهٔ مشترک محافظت نمایید و شمارندهٔ اتمی بسازید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"A data race is two conflicting accesses without synchronization\\n\");\n    return 0;\n}",
        "A data race is two conflicting accesses without synchronization",
        "پشتیبانی threads.h در برخی کامپایلرها اختیاری است؛ در صورت نبود آن از pthreads یا API پلتفرم استفاده کنید.",
        "c");

    add(727,
        "Thread Safety",
        "در این درس «Thread Safety» را بررسی می‌کنیم؛ این درس مدل حافظهٔ C11، ریسمان‌ها، mutex و عملیات اتمی را معرفی می‌کند.",
        ["Thread Safety: threads.h و stdatomic.h رابط استاندارد برای ایجاد ریسمان، همگام‌سازی و دسترسی اتمی به دادهٔ مشترک ارائه می‌دهند.", "Thread Safety: شرط مسابقه و data race تنها با همگام‌سازی صحیح و انتخاب ترتیب حافظهٔ مناسب جلوگیری می‌شوند.", "کاربرد عملی: می‌توانید ریسمان ایجاد و join کنید، با mutex از دادهٔ مشترک محافظت نمایید و شمارندهٔ اتمی بسازید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"Thread safety requires documented locking or atomic guarantees\\n\");\n    return 0;\n}",
        "Thread safety requires documented locking or atomic guarantees",
        "پشتیبانی threads.h در برخی کامپایلرها اختیاری است؛ در صورت نبود آن از pthreads یا API پلتفرم استفاده کنید.",
        "c");

    add(728,
        "Concurrency Support and Implementation Availability",
        "در این درس «Concurrency Support and Implementation Availability» را بررسی می‌کنیم؛ این درس مدل حافظهٔ C11، ریسمان‌ها، mutex و عملیات اتمی را معرفی می‌کند.",
        ["Concurrency Support and Implementation Availability: threads.h و stdatomic.h رابط استاندارد برای ایجاد ریسمان، همگام‌سازی و دسترسی اتمی به دادهٔ مشترک ارائه می‌دهند.", "Concurrency Support and Implementation Availability: شرط مسابقه و data race تنها با همگام‌سازی صحیح و انتخاب ترتیب حافظهٔ مناسب جلوگیری می‌شوند.", "کاربرد عملی: می‌توانید ریسمان ایجاد و join کنید، با mutex از دادهٔ مشترک محافظت نمایید و شمارندهٔ اتمی بسازید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"Check __STDC_NO_THREADS__ when threads.h may be absent\\n\");\n    return 0;\n}",
        "Check __STDC_NO_THREADS__ when threads.h may be absent",
        "پشتیبانی threads.h در برخی کامپایلرها اختیاری است؛ در صورت نبود آن از pthreads یا API پلتفرم استفاده کنید.",
        "c");

})();
