(function () {
    const add = cGroup("36. Signals, Assertions and Error Handling");

    add(729,
        "Error Handling in C",
        "در این درس «Error Handling in C» را بررسی می‌کنیم؛ این درس مدیریت خطا، assert، errno، سیگنال‌ها و پرش غیرمحلی را در C آموزش می‌دهد.",
        ["Error Handling in C: C استثنا ندارد؛ کدهای خطا، errno، توابع perror/strerror و بررسی مقدار برگشتی ابزار اصلی گزارش خطا هستند.", "Error Handling in C: assert برای بررسی فرض‌های برنامه‌نویس، signal برای رویدادهای سیستمی و setjmp/longjmp برای پرش کنترل‌شده به کار می‌روند.", "کاربرد عملی: می‌توانید خطاها را به لایهٔ بالاتر منتقل کنید، ورودی نامعتبر را رد کنید و handler سیگنال امن بنویسید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"C reports errors through return values, errno, and program state\\n\");\n    return 0;\n}",
        "C reports errors through return values, errno, and program state",
        "در handler سیگنال فقط توابع async-signal-safe را صدا بزنید و errno را قبل از عملیات ذخیره و پس از آن بازیابی کنید.",
        "c");

    add(730,
        "Return Codes",
        "در این درس «Return Codes» را بررسی می‌کنیم؛ این درس مدیریت خطا، assert، errno، سیگنال‌ها و پرش غیرمحلی را در C آموزش می‌دهد.",
        ["Return Codes: C استثنا ندارد؛ کدهای خطا، errno، توابع perror/strerror و بررسی مقدار برگشتی ابزار اصلی گزارش خطا هستند.", "Return Codes: assert برای بررسی فرض‌های برنامه‌نویس، signal برای رویدادهای سیستمی و setjmp/longjmp برای پرش کنترل‌شده به کار می‌روند.", "کاربرد عملی: می‌توانید خطاها را به لایهٔ بالاتر منتقل کنید، ورودی نامعتبر را رد کنید و handler سیگنال امن بنویسید."],
        "#include <stdio.h>\n\nint open_resource(void) { return -1; }\n\nint main(void)\n{\n    int rc = open_resource();\n    if (rc != 0) printf(\"return code signals failure: %d\\n\", rc);\n    return 0;\n}",
        "return code signals failure: -1",
        "در handler سیگنال فقط توابع async-signal-safe را صدا بزنید و errno را قبل از عملیات ذخیره و پس از آن بازیابی کنید.",
        "c");

    add(731,
        "errno",
        "در این درس «errno» را بررسی می‌کنیم؛ این درس مدیریت خطا، assert، errno، سیگنال‌ها و پرش غیرمحلی را در C آموزش می‌دهد.",
        ["errno: C استثنا ندارد؛ کدهای خطا، errno، توابع perror/strerror و بررسی مقدار برگشتی ابزار اصلی گزارش خطا هستند.", "errno: assert برای بررسی فرض‌های برنامه‌نویس، signal برای رویدادهای سیستمی و setjmp/longjmp برای پرش کنترل‌شده به کار می‌روند.", "کاربرد عملی: می‌توانید خطاها را به لایهٔ بالاتر منتقل کنید، ورودی نامعتبر را رد کنید و handler سیگنال امن بنویسید."],
        "#include <stdio.h>\n#include <errno.h>\n\nint main(void)\n{\n    errno = 0;\n    FILE *fp = fopen(\"missing_c_731.txt\", \"r\");\n    printf(\"errno set: %d\\n\", fp == NULL && errno != 0);\n    return 0;\n}",
        "errno set: 1",
        "در handler سیگنال فقط توابع async-signal-safe را صدا بزنید و errno را قبل از عملیات ذخیره و پس از آن بازیابی کنید.",
        "c");

    add(732,
        "errno.h",
        "در این درس «errno.h» را بررسی می‌کنیم؛ این درس مدیریت خطا، assert، errno، سیگنال‌ها و پرش غیرمحلی را در C آموزش می‌دهد.",
        ["errno.h: C استثنا ندارد؛ کدهای خطا، errno، توابع perror/strerror و بررسی مقدار برگشتی ابزار اصلی گزارش خطا هستند.", "errno.h: assert برای بررسی فرض‌های برنامه‌نویس، signal برای رویدادهای سیستمی و setjmp/longjmp برای پرش کنترل‌شده به کار می‌روند.", "کاربرد عملی: می‌توانید خطاها را به لایهٔ بالاتر منتقل کنید، ورودی نامعتبر را رد کنید و handler سیگنال امن بنویسید."],
        "#include <stdio.h>\n#include <errno.h>\n\nint main(void)\n{\n    printf(\"errno.h defines error macros such as ENOENT\\n\");\n    return 0;\n}",
        "errno.h defines error macros such as ENOENT",
        "در handler سیگنال فقط توابع async-signal-safe را صدا بزنید و errno را قبل از عملیات ذخیره و پس از آن بازیابی کنید.",
        "c");

    add(733,
        "perror()",
        "در این درس «perror()» را بررسی می‌کنیم؛ این درس مدیریت خطا، assert، errno، سیگنال‌ها و پرش غیرمحلی را در C آموزش می‌دهد.",
        ["perror(): C استثنا ندارد؛ کدهای خطا، errno، توابع perror/strerror و بررسی مقدار برگشتی ابزار اصلی گزارش خطا هستند.", "perror(): assert برای بررسی فرض‌های برنامه‌نویس، signal برای رویدادهای سیستمی و setjmp/longjmp برای پرش کنترل‌شده به کار می‌روند.", "کاربرد عملی: می‌توانید خطاها را به لایهٔ بالاتر منتقل کنید، ورودی نامعتبر را رد کنید و handler سیگنال امن بنویسید."],
        "#include <stdio.h>\n#include <errno.h>\n\nint main(void)\n{\n    errno = 0;\n    FILE *fp = fopen(\"missing_c_733.txt\", \"r\");\n    if (!fp) perror(\"open failed\");\n    return 0;\n}",
        "open failed: No such file or directory",
        "در handler سیگنال فقط توابع async-signal-safe را صدا بزنید و errno را قبل از عملیات ذخیره و پس از آن بازیابی کنید.",
        "c");

    add(734,
        "strerror()",
        "در این درس «strerror()» را بررسی می‌کنیم؛ این درس مدیریت خطا، assert، errno، سیگنال‌ها و پرش غیرمحلی را در C آموزش می‌دهد.",
        ["strerror(): C استثنا ندارد؛ کدهای خطا، errno، توابع perror/strerror و بررسی مقدار برگشتی ابزار اصلی گزارش خطا هستند.", "strerror(): assert برای بررسی فرض‌های برنامه‌نویس، signal برای رویدادهای سیستمی و setjmp/longjmp برای پرش کنترل‌شده به کار می‌روند.", "کاربرد عملی: می‌توانید خطاها را به لایهٔ بالاتر منتقل کنید، ورودی نامعتبر را رد کنید و handler سیگنال امن بنویسید."],
        "#include <stdio.h>\n#include <string.h>\n#include <errno.h>\n\nint main(void)\n{\n    printf(\"strerror example: %s\\n\", strerror(ENOENT));\n    return 0;\n}",
        "strerror example: No such file or directory",
        "در handler سیگنال فقط توابع async-signal-safe را صدا بزنید و errno را قبل از عملیات ذخیره و پس از آن بازیابی کنید.",
        "c");

    add(735,
        "assert.h",
        "در این درس «assert.h» را بررسی می‌کنیم؛ این درس مدیریت خطا، assert، errno، سیگنال‌ها و پرش غیرمحلی را در C آموزش می‌دهد.",
        ["assert.h: C استثنا ندارد؛ کدهای خطا، errno، توابع perror/strerror و بررسی مقدار برگشتی ابزار اصلی گزارش خطا هستند.", "assert.h: assert برای بررسی فرض‌های برنامه‌نویس، signal برای رویدادهای سیستمی و setjmp/longjmp برای پرش کنترل‌شده به کار می‌روند.", "کاربرد عملی: می‌توانید خطاها را به لایهٔ بالاتر منتقل کنید، ورودی نامعتبر را رد کنید و handler سیگنال امن بنویسید."],
        "#include <stdio.h>\n#include <assert.h>\n\nint main(void)\n{\n    printf(\"assert.h provides runtime assertions for debugging\\n\");\n    return 0;\n}",
        "assert.h provides runtime assertions for debugging",
        "در handler سیگنال فقط توابع async-signal-safe را صدا بزنید و errno را قبل از عملیات ذخیره و پس از آن بازیابی کنید.",
        "c");

    add(736,
        "assert()",
        "در این درس «assert()» را بررسی می‌کنیم؛ این درس مدیریت خطا، assert، errno، سیگنال‌ها و پرش غیرمحلی را در C آموزش می‌دهد.",
        ["assert(): C استثنا ندارد؛ کدهای خطا، errno، توابع perror/strerror و بررسی مقدار برگشتی ابزار اصلی گزارش خطا هستند.", "assert(): assert برای بررسی فرض‌های برنامه‌نویس، signal برای رویدادهای سیستمی و setjmp/longjmp برای پرش کنترل‌شده به کار می‌روند.", "کاربرد عملی: می‌توانید خطاها را به لایهٔ بالاتر منتقل کنید، ورودی نامعتبر را رد کنید و handler سیگنال امن بنویسید."],
        "#include <stdio.h>\n#include <assert.h>\n\nint main(void)\n{\n    int value = 4;\n    assert(value == 4);\n    printf(\"assertion passed\\n\");\n    return 0;\n}",
        "assertion passed",
        "در handler سیگنال فقط توابع async-signal-safe را صدا بزنید و errno را قبل از عملیات ذخیره و پس از آن بازیابی کنید.",
        "c");

    add(737,
        "Static Assertions",
        "در این درس «Static Assertions» را بررسی می‌کنیم؛ این درس مدیریت خطا، assert، errno، سیگنال‌ها و پرش غیرمحلی را در C آموزش می‌دهد.",
        ["Static Assertions: C استثنا ندارد؛ کدهای خطا، errno، توابع perror/strerror و بررسی مقدار برگشتی ابزار اصلی گزارش خطا هستند.", "Static Assertions: assert برای بررسی فرض‌های برنامه‌نویس، signal برای رویدادهای سیستمی و setjmp/longjmp برای پرش کنترل‌شده به کار می‌روند.", "کاربرد عملی: می‌توانید خطاها را به لایهٔ بالاتر منتقل کنید، ورودی نامعتبر را رد کنید و handler سیگنال امن بنویسید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    _Static_assert(sizeof(int) >= 2, \"int too small\");\n    printf(\"compile-time assertion passed\\n\");\n    return 0;\n}",
        "compile-time assertion passed",
        "در handler سیگنال فقط توابع async-signal-safe را صدا بزنید و errno را قبل از عملیات ذخیره و پس از آن بازیابی کنید.",
        "c");

    add(738,
        "signal.h",
        "در این درس «signal.h» را بررسی می‌کنیم؛ این درس مدیریت خطا، assert، errno، سیگنال‌ها و پرش غیرمحلی را در C آموزش می‌دهد.",
        ["signal.h: C استثنا ندارد؛ کدهای خطا، errno، توابع perror/strerror و بررسی مقدار برگشتی ابزار اصلی گزارش خطا هستند.", "signal.h: assert برای بررسی فرض‌های برنامه‌نویس، signal برای رویدادهای سیستمی و setjmp/longjmp برای پرش کنترل‌شده به کار می‌روند.", "کاربرد عملی: می‌توانید خطاها را به لایهٔ بالاتر منتقل کنید، ورودی نامعتبر را رد کنید و handler سیگنال امن بنویسید."],
        "#include <stdio.h>\n#include <signal.h>\n\nint main(void)\n{\n    printf(\"signal.h handles asynchronous notifications\\n\");\n    return 0;\n}",
        "signal.h handles asynchronous notifications",
        "در handler سیگنال فقط توابع async-signal-safe را صدا بزنید و errno را قبل از عملیات ذخیره و پس از آن بازیابی کنید.",
        "c");

    add(739,
        "Signals",
        "در این درس «Signals» را بررسی می‌کنیم؛ این درس مدیریت خطا، assert، errno، سیگنال‌ها و پرش غیرمحلی را در C آموزش می‌دهد.",
        ["Signals: C استثنا ندارد؛ کدهای خطا، errno، توابع perror/strerror و بررسی مقدار برگشتی ابزار اصلی گزارش خطا هستند.", "Signals: assert برای بررسی فرض‌های برنامه‌نویس، signal برای رویدادهای سیستمی و setjmp/longjmp برای پرش کنترل‌شده به کار می‌روند.", "کاربرد عملی: می‌توانید خطاها را به لایهٔ بالاتر منتقل کنید، ورودی نامعتبر را رد کنید و handler سیگنال امن بنویسید."],
        "#include <stdio.h>\n#include <signal.h>\n\nint main(void)\n{\n    printf(\"SIGINT interrupts a running process\\n\");\n    return 0;\n}",
        "SIGINT interrupts a running process",
        "در handler سیگنال فقط توابع async-signal-safe را صدا بزنید و errno را قبل از عملیات ذخیره و پس از آن بازیابی کنید.",
        "c");

    add(740,
        "signal()",
        "در این درس «signal()» را بررسی می‌کنیم؛ این درس مدیریت خطا، assert، errno، سیگنال‌ها و پرش غیرمحلی را در C آموزش می‌دهد.",
        ["signal(): C استثنا ندارد؛ کدهای خطا، errno، توابع perror/strerror و بررسی مقدار برگشتی ابزار اصلی گزارش خطا هستند.", "signal(): assert برای بررسی فرض‌های برنامه‌نویس، signal برای رویدادهای سیستمی و setjmp/longjmp برای پرش کنترل‌شده به کار می‌روند.", "کاربرد عملی: می‌توانید خطاها را به لایهٔ بالاتر منتقل کنید، ورودی نامعتبر را رد کنید و handler سیگنال امن بنویسید."],
        "#include <stdio.h>\n#include <signal.h>\n\nvolatile sig_atomic_t caught = 0;\nvoid handle_int(int sig) { (void)sig; caught = 1; }\n\nint main(void)\n{\n    if (signal(SIGINT, handle_int) != SIG_ERR) printf(\"handler installed\\n\");\n    return 0;\n}",
        "handler installed",
        "در handler سیگنال فقط توابع async-signal-safe را صدا بزنید و errno را قبل از عملیات ذخیره و پس از آن بازیابی کنید.",
        "c");

    add(741,
        "raise()",
        "در این درس «raise()» را بررسی می‌کنیم؛ این درس مدیریت خطا، assert، errno، سیگنال‌ها و پرش غیرمحلی را در C آموزش می‌دهد.",
        ["raise(): C استثنا ندارد؛ کدهای خطا، errno، توابع perror/strerror و بررسی مقدار برگشتی ابزار اصلی گزارش خطا هستند.", "raise(): assert برای بررسی فرض‌های برنامه‌نویس، signal برای رویدادهای سیستمی و setjmp/longjmp برای پرش کنترل‌شده به کار می‌روند.", "کاربرد عملی: می‌توانید خطاها را به لایهٔ بالاتر منتقل کنید، ورودی نامعتبر را رد کنید و handler سیگنال امن بنویسید."],
        "#include <stdio.h>\n#include <signal.h>\n\nint main(void)\n{\n    signal(SIGINT, SIG_IGN);\n    if (raise(SIGINT) == 0) printf(\"raise returns zero when handled\\n\");\n    return 0;\n}",
        "raise returns zero when handled",
        "در handler سیگنال فقط توابع async-signal-safe را صدا بزنید و errno را قبل از عملیات ذخیره و پس از آن بازیابی کنید.",
        "c");

    add(742,
        "Signal Handlers",
        "در این درس «Signal Handlers» را بررسی می‌کنیم؛ این درس مدیریت خطا، assert، errno، سیگنال‌ها و پرش غیرمحلی را در C آموزش می‌دهد.",
        ["Signal Handlers: C استثنا ندارد؛ کدهای خطا، errno، توابع perror/strerror و بررسی مقدار برگشتی ابزار اصلی گزارش خطا هستند.", "Signal Handlers: assert برای بررسی فرض‌های برنامه‌نویس، signal برای رویدادهای سیستمی و setjmp/longjmp برای پرش کنترل‌شده به کار می‌روند.", "کاربرد عملی: می‌توانید خطاها را به لایهٔ بالاتر منتقل کنید، ورودی نامعتبر را رد کنید و handler سیگنال امن بنویسید."],
        "#include <stdio.h>\n#include <signal.h>\n\nvolatile sig_atomic_t flag = 0;\nvoid set_flag(int sig) { (void)sig; flag = 1; }\n\nint main(void)\n{\n    signal(SIGINT, set_flag);\n    printf(\"signal handler updates sig_atomic_t\\n\");\n    return 0;\n}",
        "signal handler updates sig_atomic_t",
        "در handler سیگنال فقط توابع async-signal-safe را صدا بزنید و errno را قبل از عملیات ذخیره و پس از آن بازیابی کنید.",
        "c");

    add(743,
        "setjmp.h",
        "در این درس «setjmp.h» را بررسی می‌کنیم؛ این درس مدیریت خطا، assert، errno، سیگنال‌ها و پرش غیرمحلی را در C آموزش می‌دهد.",
        ["setjmp.h: C استثنا ندارد؛ کدهای خطا، errno، توابع perror/strerror و بررسی مقدار برگشتی ابزار اصلی گزارش خطا هستند.", "setjmp.h: assert برای بررسی فرض‌های برنامه‌نویس، signal برای رویدادهای سیستمی و setjmp/longjmp برای پرش کنترل‌شده به کار می‌روند.", "کاربرد عملی: می‌توانید خطاها را به لایهٔ بالاتر منتقل کنید، ورودی نامعتبر را رد کنید و handler سیگنال امن بنویسید."],
        "#include <stdio.h>\n#include <setjmp.h>\n\nint main(void)\n{\n    printf(\"setjmp.h provides nonlocal jumps without exceptions\\n\");\n    return 0;\n}",
        "setjmp.h provides nonlocal jumps without exceptions",
        "در handler سیگنال فقط توابع async-signal-safe را صدا بزنید و errno را قبل از عملیات ذخیره و پس از آن بازیابی کنید.",
        "c");

    add(744,
        "setjmp()",
        "در این درس «setjmp()» را بررسی می‌کنیم؛ این درس مدیریت خطا، assert، errno، سیگنال‌ها و پرش غیرمحلی را در C آموزش می‌دهد.",
        ["setjmp(): C استثنا ندارد؛ کدهای خطا، errno، توابع perror/strerror و بررسی مقدار برگشتی ابزار اصلی گزارش خطا هستند.", "setjmp(): assert برای بررسی فرض‌های برنامه‌نویس، signal برای رویدادهای سیستمی و setjmp/longjmp برای پرش کنترل‌شده به کار می‌روند.", "کاربرد عملی: می‌توانید خطاها را به لایهٔ بالاتر منتقل کنید، ورودی نامعتبر را رد کنید و handler سیگنال امن بنویسید."],
        "#include <stdio.h>\n#include <setjmp.h>\n\nint main(void)\n{\n    jmp_buf env;\n    if (setjmp(env) == 0) printf(\"setjmp returned zero first\\n\");\n    else printf(\"returned via longjmp\\n\");\n    return 0;\n}",
        "setjmp returned zero first",
        "در handler سیگنال فقط توابع async-signal-safe را صدا بزنید و errno را قبل از عملیات ذخیره و پس از آن بازیابی کنید.",
        "c");

    add(745,
        "longjmp()",
        "در این درس «longjmp()» را بررسی می‌کنیم؛ این درس مدیریت خطا، assert، errno، سیگنال‌ها و پرش غیرمحلی را در C آموزش می‌دهد.",
        ["longjmp(): C استثنا ندارد؛ کدهای خطا، errno، توابع perror/strerror و بررسی مقدار برگشتی ابزار اصلی گزارش خطا هستند.", "longjmp(): assert برای بررسی فرض‌های برنامه‌نویس، signal برای رویدادهای سیستمی و setjmp/longjmp برای پرش کنترل‌شده به کار می‌روند.", "کاربرد عملی: می‌توانید خطاها را به لایهٔ بالاتر منتقل کنید، ورودی نامعتبر را رد کنید و handler سیگنال امن بنویسید."],
        "#include <stdio.h>\n#include <setjmp.h>\n\njmp_buf env;\nvoid jump_back(void) { longjmp(env, 7); }\n\nint main(void)\n{\n    int code = setjmp(env);\n    if (code == 0) jump_back();\n    else printf(\"longjmp code: %d\\n\", code);\n    return 0;\n}",
        "longjmp code: 7",
        "در handler سیگنال فقط توابع async-signal-safe را صدا بزنید و errno را قبل از عملیات ذخیره و پس از آن بازیابی کنید.",
        "c");

    add(746,
        "Nonlocal Jumps",
        "در این درس «Nonlocal Jumps» را بررسی می‌کنیم؛ این درس مدیریت خطا، assert، errno، سیگنال‌ها و پرش غیرمحلی را در C آموزش می‌دهد.",
        ["Nonlocal Jumps: C استثنا ندارد؛ کدهای خطا، errno، توابع perror/strerror و بررسی مقدار برگشتی ابزار اصلی گزارش خطا هستند.", "Nonlocal Jumps: assert برای بررسی فرض‌های برنامه‌نویس، signal برای رویدادهای سیستمی و setjmp/longjmp برای پرش کنترل‌شده به کار می‌روند.", "کاربرد عملی: می‌توانید خطاها را به لایهٔ بالاتر منتقل کنید، ورودی نامعتبر را رد کنید و handler سیگنال امن بنویسید."],
        "#include <stdio.h>\n#include <setjmp.h>\n\njmp_buf escape;\nvoid fail(void) { longjmp(escape, 1); }\n\nint main(void)\n{\n    if (setjmp(escape) == 0) { fail(); }\n    else printf(\"nonlocal jump handled\\n\");\n    return 0;\n}",
        "nonlocal jump handled",
        "در handler سیگنال فقط توابع async-signal-safe را صدا بزنید و errno را قبل از عملیات ذخیره و پس از آن بازیابی کنید.",
        "c");

    add(747,
        "Error Handling Best Practices",
        "در این درس «Error Handling Best Practices» را بررسی می‌کنیم؛ این درس مدیریت خطا، assert، errno، سیگنال‌ها و پرش غیرمحلی را در C آموزش می‌دهد.",
        ["Error Handling Best Practices: C استثنا ندارد؛ کدهای خطا، errno، توابع perror/strerror و بررسی مقدار برگشتی ابزار اصلی گزارش خطا هستند.", "Error Handling Best Practices: assert برای بررسی فرض‌های برنامه‌نویس، signal برای رویدادهای سیستمی و setjmp/longjmp برای پرش کنترل‌شده به کار می‌روند.", "کاربرد عملی: می‌توانید خطاها را به لایهٔ بالاتر منتقل کنید، ورودی نامعتبر را رد کنید و handler سیگنال امن بنویسید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int result = -1;\n    if (result < 0) fprintf(stderr, \"error path handled before continuing\\n\");\n    printf(\"best practice: check, report, clean up\\n\");\n    return 0;\n}",
        "error path handled before continuing\nbest practice: check, report, clean up",
        "در handler سیگنال فقط توابع async-signal-safe را صدا بزنید و errno را قبل از عملیات ذخیره و پس از آن بازیابی کنید.",
        "c");

})();
