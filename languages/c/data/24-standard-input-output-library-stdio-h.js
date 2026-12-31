(function () {
    const add = cGroup("24. Standard Input/Output Library: stdio.h");

    add(483,
        "Introduction to stdio.h",
        "در این درس «Introduction to stdio.h» را بررسی می‌کنیم؛ این درس کتابخانهٔ استاندارد ورودی/خروجی stdio.h و توابع جریان و فایل آن را معرفی می‌کند.",
        ["Introduction to stdio.h: FILE جریان را نمایندگی می‌کند و stdin/stdout/stderr سه جریان استاندارد آماده هستند.", "Introduction to stdio.h: fopen، fclose، توابع خواندن/نوشتن و موقعیت‌یابی فایل با بررسی مقدار برگشتی و وضعیت خطا کار می‌کنند.", "کاربرد عملی: می‌توانید متن یا دادهٔ دودویی را باز کنید، قالب‌بندی کنید، بخوانید و با بستن صحیح جریان پاک‌سازی نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"stdio.h provides streams, files, and formatting.\\n\");\n    return 0;\n}",
        "stdio.h provides streams, files, and formatting.",
        "همیشه مقدار برگشتی fopen و توابع ورودی/خروجی را بررسی کنید و در همهٔ مسیرها fclose را فراموش نکنید.",
        "c");

    add(484,
        "FILE Type",
        "در این درس «FILE Type» را بررسی می‌کنیم؛ این درس کتابخانهٔ استاندارد ورودی/خروجی stdio.h و توابع جریان و فایل آن را معرفی می‌کند.",
        ["FILE Type: FILE جریان را نمایندگی می‌کند و stdin/stdout/stderr سه جریان استاندارد آماده هستند.", "FILE Type: fopen، fclose، توابع خواندن/نوشتن و موقعیت‌یابی فایل با بررسی مقدار برگشتی و وضعیت خطا کار می‌کنند.", "کاربرد عملی: می‌توانید متن یا دادهٔ دودویی را باز کنید، قالب‌بندی کنید، بخوانید و با بستن صحیح جریان پاک‌سازی نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    FILE *stream = stdout;\n    fputs(\"FILE represents a stream\\n\", stream);\n    return 0;\n}",
        "FILE represents a stream",
        "همیشه مقدار برگشتی fopen و توابع ورودی/خروجی را بررسی کنید و در همهٔ مسیرها fclose را فراموش نکنید.",
        "c");

    add(485,
        "Standard Streams",
        "در این درس «Standard Streams» را بررسی می‌کنیم؛ این درس کتابخانهٔ استاندارد ورودی/خروجی stdio.h و توابع جریان و فایل آن را معرفی می‌کند.",
        ["Standard Streams: FILE جریان را نمایندگی می‌کند و stdin/stdout/stderr سه جریان استاندارد آماده هستند.", "Standard Streams: fopen، fclose، توابع خواندن/نوشتن و موقعیت‌یابی فایل با بررسی مقدار برگشتی و وضعیت خطا کار می‌کنند.", "کاربرد عملی: می‌توانید متن یا دادهٔ دودویی را باز کنید، قالب‌بندی کنید، بخوانید و با بستن صحیح جریان پاک‌سازی نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"C has three standard streams.\\n\");\n    return 0;\n}",
        "C has three standard streams.",
        "همیشه مقدار برگشتی fopen و توابع ورودی/خروجی را بررسی کنید و در همهٔ مسیرها fclose را فراموش نکنید.",
        "c");

    add(486,
        "stdin",
        "در این درس «stdin» را بررسی می‌کنیم؛ این درس کتابخانهٔ استاندارد ورودی/خروجی stdio.h و توابع جریان و فایل آن را معرفی می‌کند.",
        ["stdin: FILE جریان را نمایندگی می‌کند و stdin/stdout/stderr سه جریان استاندارد آماده هستند.", "stdin: fopen، fclose، توابع خواندن/نوشتن و موقعیت‌یابی فایل با بررسی مقدار برگشتی و وضعیت خطا کار می‌کنند.", "کاربرد عملی: می‌توانید متن یا دادهٔ دودویی را باز کنید، قالب‌بندی کنید، بخوانید و با بستن صحیح جریان پاک‌سازی نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    char buffer[16];\n    if (fgets(buffer, sizeof buffer, stdin)) printf(\"stdin read: %s\", buffer);\n    return 0;\n}",
        "stdin read: hello",
        "همیشه مقدار برگشتی fopen و توابع ورودی/خروجی را بررسی کنید و در همهٔ مسیرها fclose را فراموش نکنید.",
        "c");

    add(487,
        "stdout",
        "در این درس «stdout» را بررسی می‌کنیم؛ این درس کتابخانهٔ استاندارد ورودی/خروجی stdio.h و توابع جریان و فایل آن را معرفی می‌کند.",
        ["stdout: FILE جریان را نمایندگی می‌کند و stdin/stdout/stderr سه جریان استاندارد آماده هستند.", "stdout: fopen، fclose، توابع خواندن/نوشتن و موقعیت‌یابی فایل با بررسی مقدار برگشتی و وضعیت خطا کار می‌کنند.", "کاربرد عملی: می‌توانید متن یا دادهٔ دودویی را باز کنید، قالب‌بندی کنید، بخوانید و با بستن صحیح جریان پاک‌سازی نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    fputs(\"stdout writes here\\n\", stdout);\n    return 0;\n}",
        "stdout writes here",
        "همیشه مقدار برگشتی fopen و توابع ورودی/خروجی را بررسی کنید و در همهٔ مسیرها fclose را فراموش نکنید.",
        "c");

    add(488,
        "stderr",
        "در این درس «stderr» را بررسی می‌کنیم؛ این درس کتابخانهٔ استاندارد ورودی/خروجی stdio.h و توابع جریان و فایل آن را معرفی می‌کند.",
        ["stderr: FILE جریان را نمایندگی می‌کند و stdin/stdout/stderr سه جریان استاندارد آماده هستند.", "stderr: fopen، fclose، توابع خواندن/نوشتن و موقعیت‌یابی فایل با بررسی مقدار برگشتی و وضعیت خطا کار می‌کنند.", "کاربرد عملی: می‌توانید متن یا دادهٔ دودویی را باز کنید، قالب‌بندی کنید، بخوانید و با بستن صحیح جریان پاک‌سازی نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    fputs(\"stderr reports errors\\n\", stderr);\n    return 0;\n}",
        "stderr reports errors",
        "همیشه مقدار برگشتی fopen و توابع ورودی/خروجی را بررسی کنید و در همهٔ مسیرها fclose را فراموش نکنید.",
        "c");

    add(489,
        "fopen()",
        "در این درس «fopen()» را بررسی می‌کنیم؛ این درس کتابخانهٔ استاندارد ورودی/خروجی stdio.h و توابع جریان و فایل آن را معرفی می‌کند.",
        ["fopen(): FILE جریان را نمایندگی می‌کند و stdin/stdout/stderr سه جریان استاندارد آماده هستند.", "fopen(): fopen، fclose، توابع خواندن/نوشتن و موقعیت‌یابی فایل با بررسی مقدار برگشتی و وضعیت خطا کار می‌کنند.", "کاربرد عملی: می‌توانید متن یا دادهٔ دودویی را باز کنید، قالب‌بندی کنید، بخوانید و با بستن صحیح جریان پاک‌سازی نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    FILE *fp = fopen(\"c_demo_489.txt\", \"w\");\n    if (!fp) return 1;\n    fputs(\"fopen wrote this\", fp);\n    fclose(fp);\n    printf(\"file opened and written\\n\");\n    return 0;\n}",
        "file opened and written",
        "همیشه مقدار برگشتی fopen و توابع ورودی/خروجی را بررسی کنید و در همهٔ مسیرها fclose را فراموش نکنید.",
        "c");

    add(490,
        "fclose()",
        "در این درس «fclose()» را بررسی می‌کنیم؛ این درس کتابخانهٔ استاندارد ورودی/خروجی stdio.h و توابع جریان و فایل آن را معرفی می‌کند.",
        ["fclose(): FILE جریان را نمایندگی می‌کند و stdin/stdout/stderr سه جریان استاندارد آماده هستند.", "fclose(): fopen، fclose، توابع خواندن/نوشتن و موقعیت‌یابی فایل با بررسی مقدار برگشتی و وضعیت خطا کار می‌کنند.", "کاربرد عملی: می‌توانید متن یا دادهٔ دودویی را باز کنید، قالب‌بندی کنید، بخوانید و با بستن صحیح جریان پاک‌سازی نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    FILE *fp = fopen(\"c_demo_490.txt\", \"w\");\n    if (!fp) return 1;\n    int rc = fclose(fp);\n    printf(\"fclose result: %d\\n\", rc);\n    return 0;\n}",
        "fclose result: 0",
        "همیشه مقدار برگشتی fopen و توابع ورودی/خروجی را بررسی کنید و در همهٔ مسیرها fclose را فراموش نکنید.",
        "c");

    add(491,
        "freopen()",
        "در این درس «freopen()» را بررسی می‌کنیم؛ این درس کتابخانهٔ استاندارد ورودی/خروجی stdio.h و توابع جریان و فایل آن را معرفی می‌کند.",
        ["freopen(): FILE جریان را نمایندگی می‌کند و stdin/stdout/stderr سه جریان استاندارد آماده هستند.", "freopen(): fopen، fclose، توابع خواندن/نوشتن و موقعیت‌یابی فایل با بررسی مقدار برگشتی و وضعیت خطا کار می‌کنند.", "کاربرد عملی: می‌توانید متن یا دادهٔ دودویی را باز کنید، قالب‌بندی کنید، بخوانید و با بستن صحیح جریان پاک‌سازی نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    FILE *fp = freopen(\"c_demo_491.txt\", \"w\", stdout);\n    if (!fp) return 1;\n    printf(\"redirected stdout\\n\");\n    fclose(fp);\n    printf(\"done\\n\");\n    return 0;\n}",
        "done",
        "همیشه مقدار برگشتی fopen و توابع ورودی/خروجی را بررسی کنید و در همهٔ مسیرها fclose را فراموش نکنید.",
        "c");

    add(492,
        "fflush()",
        "در این درس «fflush()» را بررسی می‌کنیم؛ این درس کتابخانهٔ استاندارد ورودی/خروجی stdio.h و توابع جریان و فایل آن را معرفی می‌کند.",
        ["fflush(): FILE جریان را نمایندگی می‌کند و stdin/stdout/stderr سه جریان استاندارد آماده هستند.", "fflush(): fopen، fclose، توابع خواندن/نوشتن و موقعیت‌یابی فایل با بررسی مقدار برگشتی و وضعیت خطا کار می‌کنند.", "کاربرد عملی: می‌توانید متن یا دادهٔ دودویی را باز کنید، قالب‌بندی کنید، بخوانید و با بستن صحیح جریان پاک‌سازی نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    FILE *fp = fopen(\"c_demo_492.txt\", \"w\");\n    if (!fp) return 1;\n    fputs(\"flush me\", fp);\n    fflush(fp);\n    fclose(fp);\n    printf(\"fflush returned\\n\");\n    return 0;\n}",
        "fflush returned",
        "همیشه مقدار برگشتی fopen و توابع ورودی/خروجی را بررسی کنید و در همهٔ مسیرها fclose را فراموش نکنید.",
        "c");

    add(493,
        "fgetc()",
        "در این درس «fgetc()» را بررسی می‌کنیم؛ این درس کتابخانهٔ استاندارد ورودی/خروجی stdio.h و توابع جریان و فایل آن را معرفی می‌کند.",
        ["fgetc(): FILE جریان را نمایندگی می‌کند و stdin/stdout/stderr سه جریان استاندارد آماده هستند.", "fgetc(): fopen، fclose، توابع خواندن/نوشتن و موقعیت‌یابی فایل با بررسی مقدار برگشتی و وضعیت خطا کار می‌کنند.", "کاربرد عملی: می‌توانید متن یا دادهٔ دودویی را باز کنید، قالب‌بندی کنید، بخوانید و با بستن صحیح جریان پاک‌سازی نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    FILE *fp = tmpfile();\n    if (!fp) return 1;\n    fputs(\"abc\", fp);\n    rewind(fp);\n    int ch = fgetc(fp);\n    printf(\"fgetc: %c\\n\", ch);\n    fclose(fp);\n    return 0;\n}",
        "fgetc: a",
        "همیشه مقدار برگشتی fopen و توابع ورودی/خروجی را بررسی کنید و در همهٔ مسیرها fclose را فراموش نکنید.",
        "c");

    add(494,
        "getc()",
        "در این درس «getc()» را بررسی می‌کنیم؛ این درس کتابخانهٔ استاندارد ورودی/خروجی stdio.h و توابع جریان و فایل آن را معرفی می‌کند.",
        ["getc(): FILE جریان را نمایندگی می‌کند و stdin/stdout/stderr سه جریان استاندارد آماده هستند.", "getc(): fopen، fclose، توابع خواندن/نوشتن و موقعیت‌یابی فایل با بررسی مقدار برگشتی و وضعیت خطا کار می‌کنند.", "کاربرد عملی: می‌توانید متن یا دادهٔ دودویی را باز کنید، قالب‌بندی کنید، بخوانید و با بستن صحیح جریان پاک‌سازی نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    FILE *fp = tmpfile();\n    if (!fp) return 1;\n    fputc('Z', fp);\n    rewind(fp);\n    printf(\"getc: %c\\n\", getc(fp));\n    fclose(fp);\n    return 0;\n}",
        "getc: Z",
        "همیشه مقدار برگشتی fopen و توابع ورودی/خروجی را بررسی کنید و در همهٔ مسیرها fclose را فراموش نکنید.",
        "c");

    add(495,
        "getchar()",
        "در این درس «getchar()» را بررسی می‌کنیم؛ این درس کتابخانهٔ استاندارد ورودی/خروجی stdio.h و توابع جریان و فایل آن را معرفی می‌کند.",
        ["getchar(): FILE جریان را نمایندگی می‌کند و stdin/stdout/stderr سه جریان استاندارد آماده هستند.", "getchar(): fopen، fclose، توابع خواندن/نوشتن و موقعیت‌یابی فایل با بررسی مقدار برگشتی و وضعیت خطا کار می‌کنند.", "کاربرد عملی: می‌توانید متن یا دادهٔ دودویی را باز کنید، قالب‌بندی کنید، بخوانید و با بستن صحیح جریان پاک‌سازی نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int ch = getchar();\n    printf(\"getchar read: %c\\n\", ch);\n    return 0;\n}",
        "getchar read: A",
        "همیشه مقدار برگشتی fopen و توابع ورودی/خروجی را بررسی کنید و در همهٔ مسیرها fclose را فراموش نکنید.",
        "c");

    add(496,
        "fputc()",
        "در این درس «fputc()» را بررسی می‌کنیم؛ این درس کتابخانهٔ استاندارد ورودی/خروجی stdio.h و توابع جریان و فایل آن را معرفی می‌کند.",
        ["fputc(): FILE جریان را نمایندگی می‌کند و stdin/stdout/stderr سه جریان استاندارد آماده هستند.", "fputc(): fopen، fclose، توابع خواندن/نوشتن و موقعیت‌یابی فایل با بررسی مقدار برگشتی و وضعیت خطا کار می‌کنند.", "کاربرد عملی: می‌توانید متن یا دادهٔ دودویی را باز کنید، قالب‌بندی کنید، بخوانید و با بستن صحیح جریان پاک‌سازی نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    FILE *fp = tmpfile();\n    if (!fp) return 1;\n    fputc('Q', fp);\n    rewind(fp);\n    printf(\"fputc wrote: %c\\n\", fgetc(fp));\n    fclose(fp);\n    return 0;\n}",
        "fputc wrote: Q",
        "همیشه مقدار برگشتی fopen و توابع ورودی/خروجی را بررسی کنید و در همهٔ مسیرها fclose را فراموش نکنید.",
        "c");

    add(497,
        "putc()",
        "در این درس «putc()» را بررسی می‌کنیم؛ این درس کتابخانهٔ استاندارد ورودی/خروجی stdio.h و توابع جریان و فایل آن را معرفی می‌کند.",
        ["putc(): FILE جریان را نمایندگی می‌کند و stdin/stdout/stderr سه جریان استاندارد آماده هستند.", "putc(): fopen، fclose، توابع خواندن/نوشتن و موقعیت‌یابی فایل با بررسی مقدار برگشتی و وضعیت خطا کار می‌کنند.", "کاربرد عملی: می‌توانید متن یا دادهٔ دودویی را باز کنید، قالب‌بندی کنید، بخوانید و با بستن صحیح جریان پاک‌سازی نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    FILE *fp = tmpfile();\n    if (!fp) return 1;\n    putc('M', fp);\n    rewind(fp);\n    printf(\"putc: %c\\n\", fgetc(fp));\n    fclose(fp);\n    return 0;\n}",
        "putc: M",
        "همیشه مقدار برگشتی fopen و توابع ورودی/خروجی را بررسی کنید و در همهٔ مسیرها fclose را فراموش نکنید.",
        "c");

    add(498,
        "putchar()",
        "در این درس «putchar()» را بررسی می‌کنیم؛ این درس کتابخانهٔ استاندارد ورودی/خروجی stdio.h و توابع جریان و فایل آن را معرفی می‌کند.",
        ["putchar(): FILE جریان را نمایندگی می‌کند و stdin/stdout/stderr سه جریان استاندارد آماده هستند.", "putchar(): fopen، fclose، توابع خواندن/نوشتن و موقعیت‌یابی فایل با بررسی مقدار برگشتی و وضعیت خطا کار می‌کنند.", "کاربرد عملی: می‌توانید متن یا دادهٔ دودویی را باز کنید، قالب‌بندی کنید، بخوانید و با بستن صحیح جریان پاک‌سازی نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    putchar('X');\n    putchar('\\n');\n    return 0;\n}",
        "X",
        "همیشه مقدار برگشتی fopen و توابع ورودی/خروجی را بررسی کنید و در همهٔ مسیرها fclose را فراموش نکنید.",
        "c");

    add(499,
        "fgets()",
        "در این درس «fgets()» را بررسی می‌کنیم؛ این درس کتابخانهٔ استاندارد ورودی/خروجی stdio.h و توابع جریان و فایل آن را معرفی می‌کند.",
        ["fgets(): FILE جریان را نمایندگی می‌کند و stdin/stdout/stderr سه جریان استاندارد آماده هستند.", "fgets(): fopen، fclose، توابع خواندن/نوشتن و موقعیت‌یابی فایل با بررسی مقدار برگشتی و وضعیت خطا کار می‌کنند.", "کاربرد عملی: می‌توانید متن یا دادهٔ دودویی را باز کنید، قالب‌بندی کنید، بخوانید و با بستن صحیح جریان پاک‌سازی نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    char line[32];\n    if (fgets(line, sizeof line, stdin)) printf(\"fgets: %s\", line);\n    return 0;\n}",
        "fgets: hello",
        "همیشه مقدار برگشتی fopen و توابع ورودی/خروجی را بررسی کنید و در همهٔ مسیرها fclose را فراموش نکنید.",
        "c");

    add(500,
        "fputs()",
        "در این درس «fputs()» را بررسی می‌کنیم؛ این درس کتابخانهٔ استاندارد ورودی/خروجی stdio.h و توابع جریان و فایل آن را معرفی می‌کند.",
        ["fputs(): FILE جریان را نمایندگی می‌کند و stdin/stdout/stderr سه جریان استاندارد آماده هستند.", "fputs(): fopen، fclose، توابع خواندن/نوشتن و موقعیت‌یابی فایل با بررسی مقدار برگشتی و وضعیت خطا کار می‌کنند.", "کاربرد عملی: می‌توانید متن یا دادهٔ دودویی را باز کنید، قالب‌بندی کنید، بخوانید و با بستن صحیح جریان پاک‌سازی نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    fputs(\"fputs writes a string\\n\", stdout);\n    return 0;\n}",
        "fputs writes a string",
        "همیشه مقدار برگشتی fopen و توابع ورودی/خروجی را بررسی کنید و در همهٔ مسیرها fclose را فراموش نکنید.",
        "c");

    add(501,
        "fread()",
        "در این درس «fread()» را بررسی می‌کنیم؛ این درس کتابخانهٔ استاندارد ورودی/خروجی stdio.h و توابع جریان و فایل آن را معرفی می‌کند.",
        ["fread(): FILE جریان را نمایندگی می‌کند و stdin/stdout/stderr سه جریان استاندارد آماده هستند.", "fread(): fopen، fclose، توابع خواندن/نوشتن و موقعیت‌یابی فایل با بررسی مقدار برگشتی و وضعیت خطا کار می‌کنند.", "کاربرد عملی: می‌توانید متن یا دادهٔ دودویی را باز کنید، قالب‌بندی کنید، بخوانید و با بستن صحیح جریان پاک‌سازی نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    unsigned char data[4] = {1, 2, 3, 4};\n    unsigned char out[4] = {0};\n    FILE *fp = tmpfile();\n    if (!fp) return 1;\n    fwrite(data, 1, 4, fp);\n    rewind(fp);\n    size_t n = fread(out, 1, 4, fp);\n    printf(\"fread %zu bytes, first=%u\\n\", n, out[0]);\n    fclose(fp);\n    return 0;\n}",
        "fread 4 bytes, first=1",
        "همیشه مقدار برگشتی fopen و توابع ورودی/خروجی را بررسی کنید و در همهٔ مسیرها fclose را فراموش نکنید.",
        "c");

    add(502,
        "fwrite()",
        "در این درس «fwrite()» را بررسی می‌کنیم؛ این درس کتابخانهٔ استاندارد ورودی/خروجی stdio.h و توابع جریان و فایل آن را معرفی می‌کند.",
        ["fwrite(): FILE جریان را نمایندگی می‌کند و stdin/stdout/stderr سه جریان استاندارد آماده هستند.", "fwrite(): fopen، fclose، توابع خواندن/نوشتن و موقعیت‌یابی فایل با بررسی مقدار برگشتی و وضعیت خطا کار می‌کنند.", "کاربرد عملی: می‌توانید متن یا دادهٔ دودویی را باز کنید، قالب‌بندی کنید، بخوانید و با بستن صحیح جریان پاک‌سازی نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    FILE *fp = tmpfile();\n    if (!fp) return 1;\n    unsigned char bytes[3] = {7, 8, 9};\n    size_t n = fwrite(bytes, 1, 3, fp);\n    printf(\"fwrite wrote %zu bytes\\n\", n);\n    fclose(fp);\n    return 0;\n}",
        "fwrite wrote 3 bytes",
        "همیشه مقدار برگشتی fopen و توابع ورودی/خروجی را بررسی کنید و در همهٔ مسیرها fclose را فراموش نکنید.",
        "c");

    add(503,
        "fprintf()",
        "در این درس «fprintf()» را بررسی می‌کنیم؛ این درس کتابخانهٔ استاندارد ورودی/خروجی stdio.h و توابع جریان و فایل آن را معرفی می‌کند.",
        ["fprintf(): FILE جریان را نمایندگی می‌کند و stdin/stdout/stderr سه جریان استاندارد آماده هستند.", "fprintf(): fopen، fclose، توابع خواندن/نوشتن و موقعیت‌یابی فایل با بررسی مقدار برگشتی و وضعیت خطا کار می‌کنند.", "کاربرد عملی: می‌توانید متن یا دادهٔ دودویی را باز کنید، قالب‌بندی کنید، بخوانید و با بستن صحیح جریان پاک‌سازی نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    fprintf(stderr, \"fprintf formatted %d\\n\", 503);\n    return 0;\n}",
        "fprintf formatted 503",
        "همیشه مقدار برگشتی fopen و توابع ورودی/خروجی را بررسی کنید و در همهٔ مسیرها fclose را فراموش نکنید.",
        "c");

    add(504,
        "fscanf()",
        "در این درس «fscanf()» را بررسی می‌کنیم؛ این درس کتابخانهٔ استاندارد ورودی/خروجی stdio.h و توابع جریان و فایل آن را معرفی می‌کند.",
        ["fscanf(): FILE جریان را نمایندگی می‌کند و stdin/stdout/stderr سه جریان استاندارد آماده هستند.", "fscanf(): fopen، fclose، توابع خواندن/نوشتن و موقعیت‌یابی فایل با بررسی مقدار برگشتی و وضعیت خطا کار می‌کنند.", "کاربرد عملی: می‌توانید متن یا دادهٔ دودویی را باز کنید، قالب‌بندی کنید، بخوانید و با بستن صحیح جریان پاک‌سازی نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int a = 0, b = 0;\n    FILE *fp = tmpfile();\n    if (!fp) return 1;\n    fputs(\"12 34\", fp);\n    rewind(fp);\n    int got = fscanf(fp, \"%d %d\", &a, &b);\n    printf(\"fscanf got %d values: %d %d\\n\", got, a, b);\n    fclose(fp);\n    return 0;\n}",
        "fscanf got 2 values: 12 34",
        "همیشه مقدار برگشتی fopen و توابع ورودی/خروجی را بررسی کنید و در همهٔ مسیرها fclose را فراموش نکنید.",
        "c");

    add(505,
        "snprintf()",
        "در این درس «snprintf()» را بررسی می‌کنیم؛ این درس کتابخانهٔ استاندارد ورودی/خروجی stdio.h و توابع جریان و فایل آن را معرفی می‌کند.",
        ["snprintf(): FILE جریان را نمایندگی می‌کند و stdin/stdout/stderr سه جریان استاندارد آماده هستند.", "snprintf(): fopen، fclose، توابع خواندن/نوشتن و موقعیت‌یابی فایل با بررسی مقدار برگشتی و وضعیت خطا کار می‌کنند.", "کاربرد عملی: می‌توانید متن یا دادهٔ دودویی را باز کنید، قالب‌بندی کنید، بخوانید و با بستن صحیح جریان پاک‌سازی نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    char buffer[32];\n    int n = snprintf(buffer, sizeof buffer, \"value=%d\", 42);\n    printf(\"snprintf wrote %s (%d chars)\\n\", buffer, n);\n    return 0;\n}",
        "snprintf wrote value=42 (8 chars)",
        "همیشه مقدار برگشتی fopen و توابع ورودی/خروجی را بررسی کنید و در همهٔ مسیرها fclose را فراموش نکنید.",
        "c");

    add(506,
        "sscanf()",
        "در این درس «sscanf()» را بررسی می‌کنیم؛ این درس کتابخانهٔ استاندارد ورودی/خروجی stdio.h و توابع جریان و فایل آن را معرفی می‌کند.",
        ["sscanf(): FILE جریان را نمایندگی می‌کند و stdin/stdout/stderr سه جریان استاندارد آماده هستند.", "sscanf(): fopen، fclose، توابع خواندن/نوشتن و موقعیت‌یابی فایل با بررسی مقدار برگشتی و وضعیت خطا کار می‌کنند.", "کاربرد عملی: می‌توانید متن یا دادهٔ دودویی را باز کنید، قالب‌بندی کنید، بخوانید و با بستن صحیح جریان پاک‌سازی نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    const char *text = \"age=25\";\n    int age = 0;\n    int got = sscanf(text, \"age=%d\", &age);\n    printf(\"sscanf got %d value %d\\n\", got, age);\n    return 0;\n}",
        "sscanf got 1 value 25",
        "همیشه مقدار برگشتی fopen و توابع ورودی/خروجی را بررسی کنید و در همهٔ مسیرها fclose را فراموش نکنید.",
        "c");

    add(507,
        "fseek()",
        "در این درس «fseek()» را بررسی می‌کنیم؛ این درس کتابخانهٔ استاندارد ورودی/خروجی stdio.h و توابع جریان و فایل آن را معرفی می‌کند.",
        ["fseek(): FILE جریان را نمایندگی می‌کند و stdin/stdout/stderr سه جریان استاندارد آماده هستند.", "fseek(): fopen، fclose، توابع خواندن/نوشتن و موقعیت‌یابی فایل با بررسی مقدار برگشتی و وضعیت خطا کار می‌کنند.", "کاربرد عملی: می‌توانید متن یا دادهٔ دودویی را باز کنید، قالب‌بندی کنید، بخوانید و با بستن صحیح جریان پاک‌سازی نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    FILE *fp = tmpfile();\n    if (!fp) return 1;\n    fputs(\"abcdef\", fp);\n    fseek(fp, 2, SEEK_SET);\n    printf(\"after fseek: %c\\n\", fgetc(fp));\n    fclose(fp);\n    return 0;\n}",
        "after fseek: c",
        "همیشه مقدار برگشتی fopen و توابع ورودی/خروجی را بررسی کنید و در همهٔ مسیرها fclose را فراموش نکنید.",
        "c");

    add(508,
        "ftell()",
        "در این درس «ftell()» را بررسی می‌کنیم؛ این درس کتابخانهٔ استاندارد ورودی/خروجی stdio.h و توابع جریان و فایل آن را معرفی می‌کند.",
        ["ftell(): FILE جریان را نمایندگی می‌کند و stdin/stdout/stderr سه جریان استاندارد آماده هستند.", "ftell(): fopen، fclose، توابع خواندن/نوشتن و موقعیت‌یابی فایل با بررسی مقدار برگشتی و وضعیت خطا کار می‌کنند.", "کاربرد عملی: می‌توانید متن یا دادهٔ دودویی را باز کنید، قالب‌بندی کنید، بخوانید و با بستن صحیح جریان پاک‌سازی نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    FILE *fp = tmpfile();\n    if (!fp) return 1;\n    fputs(\"hello\", fp);\n    long pos = ftell(fp);\n    printf(\"ftell after write: %ld\\n\", pos);\n    fclose(fp);\n    return 0;\n}",
        "ftell after write: 5",
        "همیشه مقدار برگشتی fopen و توابع ورودی/خروجی را بررسی کنید و در همهٔ مسیرها fclose را فراموش نکنید.",
        "c");

    add(509,
        "rewind()",
        "در این درس «rewind()» را بررسی می‌کنیم؛ این درس کتابخانهٔ استاندارد ورودی/خروجی stdio.h و توابع جریان و فایل آن را معرفی می‌کند.",
        ["rewind(): FILE جریان را نمایندگی می‌کند و stdin/stdout/stderr سه جریان استاندارد آماده هستند.", "rewind(): fopen، fclose، توابع خواندن/نوشتن و موقعیت‌یابی فایل با بررسی مقدار برگشتی و وضعیت خطا کار می‌کنند.", "کاربرد عملی: می‌توانید متن یا دادهٔ دودویی را باز کنید، قالب‌بندی کنید، بخوانید و با بستن صحیح جریان پاک‌سازی نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    FILE *fp = tmpfile();\n    if (!fp) return 1;\n    fputs(\"data\", fp);\n    rewind(fp);\n    printf(\"after rewind: %c\\n\", fgetc(fp));\n    fclose(fp);\n    return 0;\n}",
        "after rewind: d",
        "همیشه مقدار برگشتی fopen و توابع ورودی/خروجی را بررسی کنید و در همهٔ مسیرها fclose را فراموش نکنید.",
        "c");

    add(510,
        "fgetpos() and fsetpos()",
        "در این درس «fgetpos() and fsetpos()» را بررسی می‌کنیم؛ این درس کتابخانهٔ استاندارد ورودی/خروجی stdio.h و توابع جریان و فایل آن را معرفی می‌کند.",
        ["fgetpos() and fsetpos(): FILE جریان را نمایندگی می‌کند و stdin/stdout/stderr سه جریان استاندارد آماده هستند.", "fgetpos() and fsetpos(): fopen، fclose، توابع خواندن/نوشتن و موقعیت‌یابی فایل با بررسی مقدار برگشتی و وضعیت خطا کار می‌کنند.", "کاربرد عملی: می‌توانید متن یا دادهٔ دودویی را باز کنید، قالب‌بندی کنید، بخوانید و با بستن صحیح جریان پاک‌سازی نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    FILE *fp = tmpfile();\n    if (!fp) return 1;\n    fputs(\"position\", fp);\n    fpos_t pos;\n    if (fgetpos(fp, &pos) == 0) {\n        fputs(\"!\", fp);\n        fsetpos(fp, &pos);\n    }\n    rewind(fp);\n    char buf[20];\n    fgets(buf, sizeof buf, fp);\n    printf(\"restored position text: %s\\n\", buf);\n    fclose(fp);\n    return 0;\n}",
        "restored position text: position",
        "همیشه مقدار برگشتی fopen و توابع ورودی/خروجی را بررسی کنید و در همهٔ مسیرها fclose را فراموش نکنید.",
        "c");

    add(511,
        "feof()",
        "در این درس «feof()» را بررسی می‌کنیم؛ این درس کتابخانهٔ استاندارد ورودی/خروجی stdio.h و توابع جریان و فایل آن را معرفی می‌کند.",
        ["feof(): FILE جریان را نمایندگی می‌کند و stdin/stdout/stderr سه جریان استاندارد آماده هستند.", "feof(): fopen، fclose، توابع خواندن/نوشتن و موقعیت‌یابی فایل با بررسی مقدار برگشتی و وضعیت خطا کار می‌کنند.", "کاربرد عملی: می‌توانید متن یا دادهٔ دودویی را باز کنید، قالب‌بندی کنید، بخوانید و با بستن صحیح جریان پاک‌سازی نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    FILE *fp = tmpfile();\n    if (!fp) return 1;\n    fputs(\"end\", fp);\n    rewind(fp);\n    while (fgetc(fp) != EOF) {}\n    printf(\"feof after EOF: %d\\n\", feof(fp));\n    fclose(fp);\n    return 0;\n}",
        "feof after EOF: 1",
        "همیشه مقدار برگشتی fopen و توابع ورودی/خروجی را بررسی کنید و در همهٔ مسیرها fclose را فراموش نکنید.",
        "c");

    add(512,
        "ferror() and clearerr()",
        "در این درس «ferror() and clearerr()» را بررسی می‌کنیم؛ این درس کتابخانهٔ استاندارد ورودی/خروجی stdio.h و توابع جریان و فایل آن را معرفی می‌کند.",
        ["ferror() and clearerr(): FILE جریان را نمایندگی می‌کند و stdin/stdout/stderr سه جریان استاندارد آماده هستند.", "ferror() and clearerr(): fopen، fclose، توابع خواندن/نوشتن و موقعیت‌یابی فایل با بررسی مقدار برگشتی و وضعیت خطا کار می‌کنند.", "کاربرد عملی: می‌توانید متن یا دادهٔ دودویی را باز کنید، قالب‌بندی کنید، بخوانید و با بستن صحیح جریان پاک‌سازی نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    FILE *fp = tmpfile();\n    if (!fp) return 1;\n    printf(\"ferror initially: %d\\n\", ferror(fp));\n    clearerr(fp);\n    printf(\"clearerr called\\n\");\n    fclose(fp);\n    return 0;\n}",
        "ferror initially: 0\nclearerr called",
        "همیشه مقدار برگشتی fopen و توابع ورودی/خروجی را بررسی کنید و در همهٔ مسیرها fclose را فراموش نکنید.",
        "c");

    add(513,
        "perror()",
        "در این درس «perror()» را بررسی می‌کنیم؛ این درس کتابخانهٔ استاندارد ورودی/خروجی stdio.h و توابع جریان و فایل آن را معرفی می‌کند.",
        ["perror(): FILE جریان را نمایندگی می‌کند و stdin/stdout/stderr سه جریان استاندارد آماده هستند.", "perror(): fopen، fclose، توابع خواندن/نوشتن و موقعیت‌یابی فایل با بررسی مقدار برگشتی و وضعیت خطا کار می‌کنند.", "کاربرد عملی: می‌توانید متن یا دادهٔ دودویی را باز کنید، قالب‌بندی کنید، بخوانید و با بستن صحیح جریان پاک‌سازی نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    FILE *fp = fopen(\"no_such_file_513.txt\", \"r\");\n    if (!fp) perror(\"open failed\");\n    return 0;\n}",
        "open failed: No such file or directory",
        "همیشه مقدار برگشتی fopen و توابع ورودی/خروجی را بررسی کنید و در همهٔ مسیرها fclose را فراموش نکنید.",
        "c");

    add(514,
        "remove() and rename()",
        "در این درس «remove() and rename()» را بررسی می‌کنیم؛ این درس کتابخانهٔ استاندارد ورودی/خروجی stdio.h و توابع جریان و فایل آن را معرفی می‌کند.",
        ["remove() and rename(): FILE جریان را نمایندگی می‌کند و stdin/stdout/stderr سه جریان استاندارد آماده هستند.", "remove() and rename(): fopen، fclose، توابع خواندن/نوشتن و موقعیت‌یابی فایل با بررسی مقدار برگشتی و وضعیت خطا کار می‌کنند.", "کاربرد عملی: می‌توانید متن یا دادهٔ دودویی را باز کنید، قالب‌بندی کنید، بخوانید و با بستن صحیح جریان پاک‌سازی نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    FILE *fp = fopen(\"c_demo_514.txt\", \"w\");\n    if (!fp) return 1;\n    fputs(\"x\", fp);\n    fclose(fp);\n    if (rename(\"c_demo_514.txt\", \"c_demo_514_renamed.txt\") == 0) printf(\"rename ok\\n\");\n    if (remove(\"c_demo_514_renamed.txt\") == 0) printf(\"remove ok\\n\");\n    return 0;\n}",
        "rename ok\nremove ok",
        "همیشه مقدار برگشتی fopen و توابع ورودی/خروجی را بررسی کنید و در همهٔ مسیرها fclose را فراموش نکنید.",
        "c");

    add(515,
        "tmpfile() and tmpnam()",
        "در این درس «tmpfile() and tmpnam()» را بررسی می‌کنیم؛ این درس کتابخانهٔ استاندارد ورودی/خروجی stdio.h و توابع جریان و فایل آن را معرفی می‌کند.",
        ["tmpfile() and tmpnam(): FILE جریان را نمایندگی می‌کند و stdin/stdout/stderr سه جریان استاندارد آماده هستند.", "tmpfile() and tmpnam(): fopen، fclose، توابع خواندن/نوشتن و موقعیت‌یابی فایل با بررسی مقدار برگشتی و وضعیت خطا کار می‌کنند.", "کاربرد عملی: می‌توانید متن یا دادهٔ دودویی را باز کنید، قالب‌بندی کنید، بخوانید و با بستن صحیح جریان پاک‌سازی نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    FILE *fp = tmpfile();\n    if (!fp) return 1;\n    fputs(\"temporary\", fp);\n    printf(\"tmpfile creates an automatic temporary file\\n\");\n    fclose(fp);\n    return 0;\n}",
        "tmpfile creates an automatic temporary file",
        "همیشه مقدار برگشتی fopen و توابع ورودی/خروجی را بررسی کنید و در همهٔ مسیرها fclose را فراموش نکنید.",
        "c");

    add(516,
        "Buffering and setvbuf()",
        "در این درس «Buffering and setvbuf()» را بررسی می‌کنیم؛ این درس کتابخانهٔ استاندارد ورودی/خروجی stdio.h و توابع جریان و فایل آن را معرفی می‌کند.",
        ["Buffering and setvbuf(): FILE جریان را نمایندگی می‌کند و stdin/stdout/stderr سه جریان استاندارد آماده هستند.", "Buffering and setvbuf(): fopen، fclose، توابع خواندن/نوشتن و موقعیت‌یابی فایل با بررسی مقدار برگشتی و وضعیت خطا کار می‌کنند.", "کاربرد عملی: می‌توانید متن یا دادهٔ دودویی را باز کنید، قالب‌بندی کنید، بخوانید و با بستن صحیح جریان پاک‌سازی نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    FILE *fp = tmpfile();\n    if (!fp) return 1;\n    char buffer[64];\n    setvbuf(fp, buffer, _IOFBF, sizeof buffer);\n    fputs(\"buffered\", fp);\n    fflush(fp);\n    printf(\"setvbuf configured full buffering\\n\");\n    fclose(fp);\n    return 0;\n}",
        "setvbuf configured full buffering",
        "همیشه مقدار برگشتی fopen و توابع ورودی/خروجی را بررسی کنید و در همهٔ مسیرها fclose را فراموش نکنید.",
        "c");

})();
