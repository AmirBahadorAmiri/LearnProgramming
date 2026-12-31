(function () {
    const add = cGroup("47. Exercises, Challenges and Learning Resources");

    add(951,
        "C Installation Exercises",
        "در این درس «C Installation Exercises» را بررسی می‌کنیم؛ این درس تمرین‌ها، چالش‌ها و منابع یادگیری C را برای تثبیت مهارت‌ها معرفی می‌کند.",
        ["C Installation Exercises: تمرین‌های موضوعی هر فصل و چالش‌های اشکال‌زدایی/ایمنی حافظه مهارت عملی را تقویت می‌کنند.", "C Installation Exercises: مراجع معتبر مانند cppreference، استاندارد WG14، مستندات GCC/Clang/GDB و SEI CERT C مسیر یادگیری را کامل می‌کنند.", "کاربرد عملی: می‌توانید یک برنامهٔ مطالعه و تمرین بسازید، پاسخ خود را تست کنید و از منابع رسمی کمک بگیرید."],
        "gcc --version\\ngcc hello.c -o hello && ./hello",
        "# installation verified and hello runs",
        "یادگیری C با تایپ و کامپایل واقعی کد پیش می‌رود؛ هر تمرین را خودتان بنویسید و با هشدارهای کامل بررسی کنید.",
        "bash");

    add(952,
        "Syntax and Program Structure Exercises",
        "در این درس «Syntax and Program Structure Exercises» را بررسی می‌کنیم؛ این درس تمرین‌ها، چالش‌ها و منابع یادگیری C را برای تثبیت مهارت‌ها معرفی می‌کند.",
        ["Syntax and Program Structure Exercises: تمرین‌های موضوعی هر فصل و چالش‌های اشکال‌زدایی/ایمنی حافظه مهارت عملی را تقویت می‌کنند.", "Syntax and Program Structure Exercises: مراجع معتبر مانند cppreference، استاندارد WG14، مستندات GCC/Clang/GDB و SEI CERT C مسیر یادگیری را کامل می‌کنند.", "کاربرد عملی: می‌توانید یک برنامهٔ مطالعه و تمرین بسازید، پاسخ خود را تست کنید و از منابع رسمی کمک بگیرید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"Exercise: fix missing semicolons and unmatched braces\\n\");\n    return 0;\n}",
        "Exercise: fix missing semicolons and unmatched braces",
        "یادگیری C با تایپ و کامپایل واقعی کد پیش می‌رود؛ هر تمرین را خودتان بنویسید و با هشدارهای کامل بررسی کنید.",
        "c");

    add(953,
        "Variables and Data Types Exercises",
        "در این درس «Variables and Data Types Exercises» را بررسی می‌کنیم؛ این درس تمرین‌ها، چالش‌ها و منابع یادگیری C را برای تثبیت مهارت‌ها معرفی می‌کند.",
        ["Variables and Data Types Exercises: تمرین‌های موضوعی هر فصل و چالش‌های اشکال‌زدایی/ایمنی حافظه مهارت عملی را تقویت می‌کنند.", "Variables and Data Types Exercises: مراجع معتبر مانند cppreference، استاندارد WG14، مستندات GCC/Clang/GDB و SEI CERT C مسیر یادگیری را کامل می‌کنند.", "کاربرد عملی: می‌توانید یک برنامهٔ مطالعه و تمرین بسازید، پاسخ خود را تست کنید و از منابع رسمی کمک بگیرید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int a = 5; double b = 2.5; char c = 'x';\n    printf(\"Exercise variables: %d %.1f %c\\n\", a, b, c);\n    return 0;\n}",
        "Exercise variables: 5 2.5 x",
        "یادگیری C با تایپ و کامپایل واقعی کد پیش می‌رود؛ هر تمرین را خودتان بنویسید و با هشدارهای کامل بررسی کنید.",
        "c");

    add(954,
        "Constants and Operators Exercises",
        "در این درس «Constants and Operators Exercises» را بررسی می‌کنیم؛ این درس تمرین‌ها، چالش‌ها و منابع یادگیری C را برای تثبیت مهارت‌ها معرفی می‌کند.",
        ["Constants and Operators Exercises: تمرین‌های موضوعی هر فصل و چالش‌های اشکال‌زدایی/ایمنی حافظه مهارت عملی را تقویت می‌کنند.", "Constants and Operators Exercises: مراجع معتبر مانند cppreference، استاندارد WG14، مستندات GCC/Clang/GDB و SEI CERT C مسیر یادگیری را کامل می‌کنند.", "کاربرد عملی: می‌توانید یک برنامهٔ مطالعه و تمرین بسازید، پاسخ خود را تست کنید و از منابع رسمی کمک بگیرید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int result = (7 + 3) * 2 % 5;\n    printf(\"Exercise operator result: %d\\n\", result);\n    return 0;\n}",
        "Exercise operator result: 0",
        "یادگیری C با تایپ و کامپایل واقعی کد پیش می‌رود؛ هر تمرین را خودتان بنویسید و با هشدارهای کامل بررسی کنید.",
        "c");

    add(955,
        "Input and Output Exercises",
        "در این درس «Input and Output Exercises» را بررسی می‌کنیم؛ این درس تمرین‌ها، چالش‌ها و منابع یادگیری C را برای تثبیت مهارت‌ها معرفی می‌کند.",
        ["Input and Output Exercises: تمرین‌های موضوعی هر فصل و چالش‌های اشکال‌زدایی/ایمنی حافظه مهارت عملی را تقویت می‌کنند.", "Input and Output Exercises: مراجع معتبر مانند cppreference، استاندارد WG14، مستندات GCC/Clang/GDB و SEI CERT C مسیر یادگیری را کامل می‌کنند.", "کاربرد عملی: می‌توانید یک برنامهٔ مطالعه و تمرین بسازید، پاسخ خود را تست کنید و از منابع رسمی کمک بگیرید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    char line[16];\n    if (fgets(line, sizeof line, stdin)) printf(\"I/O exercise read: %s\", line);\n    return 0;\n}",
        "I/O exercise read: data",
        "یادگیری C با تایپ و کامپایل واقعی کد پیش می‌رود؛ هر تمرین را خودتان بنویسید و با هشدارهای کامل بررسی کنید.",
        "c");

    add(956,
        "Conditional Statement Exercises",
        "در این درس «Conditional Statement Exercises» را بررسی می‌کنیم؛ این درس تمرین‌ها، چالش‌ها و منابع یادگیری C را برای تثبیت مهارت‌ها معرفی می‌کند.",
        ["Conditional Statement Exercises: تمرین‌های موضوعی هر فصل و چالش‌های اشکال‌زدایی/ایمنی حافظه مهارت عملی را تقویت می‌کنند.", "Conditional Statement Exercises: مراجع معتبر مانند cppreference، استاندارد WG14، مستندات GCC/Clang/GDB و SEI CERT C مسیر یادگیری را کامل می‌کنند.", "کاربرد عملی: می‌توانید یک برنامهٔ مطالعه و تمرین بسازید، پاسخ خود را تست کنید و از منابع رسمی کمک بگیرید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int score = 85;\n    printf(\"grade: %c\\n\", score >= 90 ? 'A' : score >= 80 ? 'B' : 'C');\n    return 0;\n}",
        "grade: B",
        "یادگیری C با تایپ و کامپایل واقعی کد پیش می‌رود؛ هر تمرین را خودتان بنویسید و با هشدارهای کامل بررسی کنید.",
        "c");

    add(957,
        "Loop Exercises",
        "در این درس «Loop Exercises» را بررسی می‌کنیم؛ این درس تمرین‌ها، چالش‌ها و منابع یادگیری C را برای تثبیت مهارت‌ها معرفی می‌کند.",
        ["Loop Exercises: تمرین‌های موضوعی هر فصل و چالش‌های اشکال‌زدایی/ایمنی حافظه مهارت عملی را تقویت می‌کنند.", "Loop Exercises: مراجع معتبر مانند cppreference، استاندارد WG14، مستندات GCC/Clang/GDB و SEI CERT C مسیر یادگیری را کامل می‌کنند.", "کاربرد عملی: می‌توانید یک برنامهٔ مطالعه و تمرین بسازید، پاسخ خود را تست کنید و از منابع رسمی کمک بگیرید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int sum = 0;\n    for (int i = 1; i <= 10; i++) sum += i;\n    printf(\"loop exercise sum: %d\\n\", sum);\n    return 0;\n}",
        "loop exercise sum: 55",
        "یادگیری C با تایپ و کامپایل واقعی کد پیش می‌رود؛ هر تمرین را خودتان بنویسید و با هشدارهای کامل بررسی کنید.",
        "c");

    add(958,
        "Array Exercises",
        "در این درس «Array Exercises» را بررسی می‌کنیم؛ این درس تمرین‌ها، چالش‌ها و منابع یادگیری C را برای تثبیت مهارت‌ها معرفی می‌کند.",
        ["Array Exercises: تمرین‌های موضوعی هر فصل و چالش‌های اشکال‌زدایی/ایمنی حافظه مهارت عملی را تقویت می‌کنند.", "Array Exercises: مراجع معتبر مانند cppreference، استاندارد WG14، مستندات GCC/Clang/GDB و SEI CERT C مسیر یادگیری را کامل می‌کنند.", "کاربرد عملی: می‌توانید یک برنامهٔ مطالعه و تمرین بسازید، پاسخ خود را تست کنید و از منابع رسمی کمک بگیرید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int values[5] = {5, 3, 8, 1, 9};\n    int max = values[0];\n    for (int i = 1; i < 5; i++) if (values[i] > max) max = values[i];\n    printf(\"array exercise max: %d\\n\", max);\n    return 0;\n}",
        "array exercise max: 9",
        "یادگیری C با تایپ و کامپایل واقعی کد پیش می‌رود؛ هر تمرین را خودتان بنویسید و با هشدارهای کامل بررسی کنید.",
        "c");

    add(959,
        "String Exercises",
        "در این درس «String Exercises» را بررسی می‌کنیم؛ این درس تمرین‌ها، چالش‌ها و منابع یادگیری C را برای تثبیت مهارت‌ها معرفی می‌کند.",
        ["String Exercises: تمرین‌های موضوعی هر فصل و چالش‌های اشکال‌زدایی/ایمنی حافظه مهارت عملی را تقویت می‌کنند.", "String Exercises: مراجع معتبر مانند cppreference، استاندارد WG14، مستندات GCC/Clang/GDB و SEI CERT C مسیر یادگیری را کامل می‌کنند.", "کاربرد عملی: می‌توانید یک برنامهٔ مطالعه و تمرین بسازید، پاسخ خود را تست کنید و از منابع رسمی کمک بگیرید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    char text[] = \"hello\";\n    int len = 0;\n    while (text[len]) len++;\n    printf(\"string exercise length: %d\\n\", len);\n    return 0;\n}",
        "string exercise length: 5",
        "یادگیری C با تایپ و کامپایل واقعی کد پیش می‌رود؛ هر تمرین را خودتان بنویسید و با هشدارهای کامل بررسی کنید.",
        "c");

    add(960,
        "Pointer Exercises",
        "در این درس «Pointer Exercises» را بررسی می‌کنیم؛ این درس تمرین‌ها، چالش‌ها و منابع یادگیری C را برای تثبیت مهارت‌ها معرفی می‌کند.",
        ["Pointer Exercises: تمرین‌های موضوعی هر فصل و چالش‌های اشکال‌زدایی/ایمنی حافظه مهارت عملی را تقویت می‌کنند.", "Pointer Exercises: مراجع معتبر مانند cppreference، استاندارد WG14، مستندات GCC/Clang/GDB و SEI CERT C مسیر یادگیری را کامل می‌کنند.", "کاربرد عملی: می‌توانید یک برنامهٔ مطالعه و تمرین بسازید، پاسخ خود را تست کنید و از منابع رسمی کمک بگیرید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int value = 10, *ptr = &value;\n    *ptr += 5;\n    printf(\"pointer exercise value: %d\\n\", value);\n    return 0;\n}",
        "pointer exercise value: 15",
        "یادگیری C با تایپ و کامپایل واقعی کد پیش می‌رود؛ هر تمرین را خودتان بنویسید و با هشدارهای کامل بررسی کنید.",
        "c");

    add(961,
        "Function Exercises",
        "در این درس «Function Exercises» را بررسی می‌کنیم؛ این درس تمرین‌ها، چالش‌ها و منابع یادگیری C را برای تثبیت مهارت‌ها معرفی می‌کند.",
        ["Function Exercises: تمرین‌های موضوعی هر فصل و چالش‌های اشکال‌زدایی/ایمنی حافظه مهارت عملی را تقویت می‌کنند.", "Function Exercises: مراجع معتبر مانند cppreference، استاندارد WG14، مستندات GCC/Clang/GDB و SEI CERT C مسیر یادگیری را کامل می‌کنند.", "کاربرد عملی: می‌توانید یک برنامهٔ مطالعه و تمرین بسازید، پاسخ خود را تست کنید و از منابع رسمی کمک بگیرید."],
        "#include <stdio.h>\n\nint square(int n) { return n * n; }\n\nint main(void)\n{\n    printf(\"function exercise square: %d\\n\", square(7));\n    return 0;\n}",
        "function exercise square: 49",
        "یادگیری C با تایپ و کامپایل واقعی کد پیش می‌رود؛ هر تمرین را خودتان بنویسید و با هشدارهای کامل بررسی کنید.",
        "c");

    add(962,
        "Recursion Exercises",
        "در این درس «Recursion Exercises» را بررسی می‌کنیم؛ این درس تمرین‌ها، چالش‌ها و منابع یادگیری C را برای تثبیت مهارت‌ها معرفی می‌کند.",
        ["Recursion Exercises: تمرین‌های موضوعی هر فصل و چالش‌های اشکال‌زدایی/ایمنی حافظه مهارت عملی را تقویت می‌کنند.", "Recursion Exercises: مراجع معتبر مانند cppreference، استاندارد WG14، مستندات GCC/Clang/GDB و SEI CERT C مسیر یادگیری را کامل می‌کنند.", "کاربرد عملی: می‌توانید یک برنامهٔ مطالعه و تمرین بسازید، پاسخ خود را تست کنید و از منابع رسمی کمک بگیرید."],
        "#include <stdio.h>\n\nint fact(int n) { return n <= 1 ? 1 : n * fact(n - 1); }\n\nint main(void)\n{\n    printf(\"recursion exercise fact(5): %d\\n\", fact(5));\n    return 0;\n}",
        "recursion exercise fact(5): 120",
        "یادگیری C با تایپ و کامپایل واقعی کد پیش می‌رود؛ هر تمرین را خودتان بنویسید و با هشدارهای کامل بررسی کنید.",
        "c");

    add(963,
        "Structure and Union Exercises",
        "در این درس «Structure and Union Exercises» را بررسی می‌کنیم؛ این درس تمرین‌ها، چالش‌ها و منابع یادگیری C را برای تثبیت مهارت‌ها معرفی می‌کند.",
        ["Structure and Union Exercises: تمرین‌های موضوعی هر فصل و چالش‌های اشکال‌زدایی/ایمنی حافظه مهارت عملی را تقویت می‌کنند.", "Structure and Union Exercises: مراجع معتبر مانند cppreference، استاندارد WG14، مستندات GCC/Clang/GDB و SEI CERT C مسیر یادگیری را کامل می‌کنند.", "کاربرد عملی: می‌توانید یک برنامهٔ مطالعه و تمرین بسازید، پاسخ خود را تست کنید و از منابع رسمی کمک بگیرید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    struct Point { int x; int y; };\n    struct Point p = {3, 4};\n    printf(\"struct exercise distance squared: %d\\n\", p.x * p.x + p.y * p.y);\n    return 0;\n}",
        "struct exercise distance squared: 25",
        "یادگیری C با تایپ و کامپایل واقعی کد پیش می‌رود؛ هر تمرین را خودتان بنویسید و با هشدارهای کامل بررسی کنید.",
        "c");

    add(964,
        "Enum and typedef Exercises",
        "در این درس «Enum and typedef Exercises» را بررسی می‌کنیم؛ این درس تمرین‌ها، چالش‌ها و منابع یادگیری C را برای تثبیت مهارت‌ها معرفی می‌کند.",
        ["Enum and typedef Exercises: تمرین‌های موضوعی هر فصل و چالش‌های اشکال‌زدایی/ایمنی حافظه مهارت عملی را تقویت می‌کنند.", "Enum and typedef Exercises: مراجع معتبر مانند cppreference، استاندارد WG14، مستندات GCC/Clang/GDB و SEI CERT C مسیر یادگیری را کامل می‌کنند.", "کاربرد عملی: می‌توانید یک برنامهٔ مطالعه و تمرین بسازید، پاسخ خود را تست کنید و از منابع رسمی کمک بگیرید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    enum Color { RED, GREEN, BLUE };\n    printf(\"enum exercise value: %d\\n\", GREEN);\n    return 0;\n}",
        "enum exercise value: 1",
        "یادگیری C با تایپ و کامپایل واقعی کد پیش می‌رود؛ هر تمرین را خودتان بنویسید و با هشدارهای کامل بررسی کنید.",
        "c");

    add(965,
        "Dynamic Memory Exercises",
        "در این درس «Dynamic Memory Exercises» را بررسی می‌کنیم؛ این درس تمرین‌ها، چالش‌ها و منابع یادگیری C را برای تثبیت مهارت‌ها معرفی می‌کند.",
        ["Dynamic Memory Exercises: تمرین‌های موضوعی هر فصل و چالش‌های اشکال‌زدایی/ایمنی حافظه مهارت عملی را تقویت می‌کنند.", "Dynamic Memory Exercises: مراجع معتبر مانند cppreference، استاندارد WG14، مستندات GCC/Clang/GDB و SEI CERT C مسیر یادگیری را کامل می‌کنند.", "کاربرد عملی: می‌توانید یک برنامهٔ مطالعه و تمرین بسازید، پاسخ خود را تست کنید و از منابع رسمی کمک بگیرید."],
        "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void)\n{\n    int *values = calloc(5, sizeof *values);\n    if (!values) return 1;\n    values[4] = 20;\n    printf(\"memory exercise last: %d\\n\", values[4]);\n    free(values);\n    return 0;\n}",
        "memory exercise last: 20",
        "یادگیری C با تایپ و کامپایل واقعی کد پیش می‌رود؛ هر تمرین را خودتان بنویسید و با هشدارهای کامل بررسی کنید.",
        "c");

    add(966,
        "Preprocessor Exercises",
        "در این درس «Preprocessor Exercises» را بررسی می‌کنیم؛ این درس تمرین‌ها، چالش‌ها و منابع یادگیری C را برای تثبیت مهارت‌ها معرفی می‌کند.",
        ["Preprocessor Exercises: تمرین‌های موضوعی هر فصل و چالش‌های اشکال‌زدایی/ایمنی حافظه مهارت عملی را تقویت می‌کنند.", "Preprocessor Exercises: مراجع معتبر مانند cppreference، استاندارد WG14، مستندات GCC/Clang/GDB و SEI CERT C مسیر یادگیری را کامل می‌کنند.", "کاربرد عملی: می‌توانید یک برنامهٔ مطالعه و تمرین بسازید، پاسخ خود را تست کنید و از منابع رسمی کمک بگیرید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"preprocessor exercise: %d\\n\", 4 * 5);\n    return 0;\n}",
        "preprocessor exercise: 20",
        "یادگیری C با تایپ و کامپایل واقعی کد پیش می‌رود؛ هر تمرین را خودتان بنویسید و با هشدارهای کامل بررسی کنید.",
        "c");

    add(967,
        "File Handling Exercises",
        "در این درس «File Handling Exercises» را بررسی می‌کنیم؛ این درس تمرین‌ها، چالش‌ها و منابع یادگیری C را برای تثبیت مهارت‌ها معرفی می‌کند.",
        ["File Handling Exercises: تمرین‌های موضوعی هر فصل و چالش‌های اشکال‌زدایی/ایمنی حافظه مهارت عملی را تقویت می‌کنند.", "File Handling Exercises: مراجع معتبر مانند cppreference، استاندارد WG14، مستندات GCC/Clang/GDB و SEI CERT C مسیر یادگیری را کامل می‌کنند.", "کاربرد عملی: می‌توانید یک برنامهٔ مطالعه و تمرین بسازید، پاسخ خود را تست کنید و از منابع رسمی کمک بگیرید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    FILE *fp = tmpfile();\n    if (!fp) return 1;\n    fputs(\"exercise\", fp);\n    rewind(fp);\n    char buf[16];\n    fgets(buf, sizeof buf, fp);\n    printf(\"file exercise: %s\\n\", buf);\n    fclose(fp);\n    return 0;\n}",
        "file exercise: exercise",
        "یادگیری C با تایپ و کامپایل واقعی کد پیش می‌رود؛ هر تمرین را خودتان بنویسید و با هشدارهای کامل بررسی کنید.",
        "c");

    add(968,
        "Standard Library Exercises",
        "در این درس «Standard Library Exercises» را بررسی می‌کنیم؛ این درس تمرین‌ها، چالش‌ها و منابع یادگیری C را برای تثبیت مهارت‌ها معرفی می‌کند.",
        ["Standard Library Exercises: تمرین‌های موضوعی هر فصل و چالش‌های اشکال‌زدایی/ایمنی حافظه مهارت عملی را تقویت می‌کنند.", "Standard Library Exercises: مراجع معتبر مانند cppreference، استاندارد WG14، مستندات GCC/Clang/GDB و SEI CERT C مسیر یادگیری را کامل می‌کنند.", "کاربرد عملی: می‌توانید یک برنامهٔ مطالعه و تمرین بسازید، پاسخ خود را تست کنید و از منابع رسمی کمک بگیرید."],
        "#include <stdio.h>\n#include <stdlib.h>\n\nint cmp_int(const void *a, const void *b) { return *(const int *)a - *(const int *)b; }\n\nint main(void)\n{\n    int values[4] = {4, 2, 3, 1};\n    qsort(values, 4, sizeof values[0], cmp_int);\n    printf(\"stdlib exercise min=%d\\n\", values[0]);\n    return 0;\n}",
        "stdlib exercise min=1",
        "یادگیری C با تایپ و کامپایل واقعی کد پیش می‌رود؛ هر تمرین را خودتان بنویسید و با هشدارهای کامل بررسی کنید.",
        "c");

    add(969,
        "Data Structure Exercises",
        "در این درس «Data Structure Exercises» را بررسی می‌کنیم؛ این درس تمرین‌ها، چالش‌ها و منابع یادگیری C را برای تثبیت مهارت‌ها معرفی می‌کند.",
        ["Data Structure Exercises: تمرین‌های موضوعی هر فصل و چالش‌های اشکال‌زدایی/ایمنی حافظه مهارت عملی را تقویت می‌کنند.", "Data Structure Exercises: مراجع معتبر مانند cppreference، استاندارد WG14، مستندات GCC/Clang/GDB و SEI CERT C مسیر یادگیری را کامل می‌کنند.", "کاربرد عملی: می‌توانید یک برنامهٔ مطالعه و تمرین بسازید، پاسخ خود را تست کنید و از منابع رسمی کمک بگیرید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int stack[3], top = -1;\n    stack[++top] = 1; stack[++top] = 2;\n    printf(\"data structure exercise pop=%d\\n\", stack[top--]);\n    return 0;\n}",
        "data structure exercise pop=2",
        "یادگیری C با تایپ و کامپایل واقعی کد پیش می‌رود؛ هر تمرین را خودتان بنویسید و با هشدارهای کامل بررسی کنید.",
        "c");

    add(970,
        "Algorithm Exercises",
        "در این درس «Algorithm Exercises» را بررسی می‌کنیم؛ این درس تمرین‌ها، چالش‌ها و منابع یادگیری C را برای تثبیت مهارت‌ها معرفی می‌کند.",
        ["Algorithm Exercises: تمرین‌های موضوعی هر فصل و چالش‌های اشکال‌زدایی/ایمنی حافظه مهارت عملی را تقویت می‌کنند.", "Algorithm Exercises: مراجع معتبر مانند cppreference، استاندارد WG14، مستندات GCC/Clang/GDB و SEI CERT C مسیر یادگیری را کامل می‌کنند.", "کاربرد عملی: می‌توانید یک برنامهٔ مطالعه و تمرین بسازید، پاسخ خود را تست کنید و از منابع رسمی کمک بگیرید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int values[4] = {2, 4, 6, 8};\n    int sum = 0;\n    for (int i = 0; i < 4; i++) sum += values[i];\n    printf(\"algorithm exercise sum=%d\\n\", sum);\n    return 0;\n}",
        "algorithm exercise sum=20",
        "یادگیری C با تایپ و کامپایل واقعی کد پیش می‌رود؛ هر تمرین را خودتان بنویسید و با هشدارهای کامل بررسی کنید.",
        "c");

    add(971,
        "Debugging Challenges",
        "در این درس «Debugging Challenges» را بررسی می‌کنیم؛ این درس تمرین‌ها، چالش‌ها و منابع یادگیری C را برای تثبیت مهارت‌ها معرفی می‌کند.",
        ["Debugging Challenges: تمرین‌های موضوعی هر فصل و چالش‌های اشکال‌زدایی/ایمنی حافظه مهارت عملی را تقویت می‌کنند.", "Debugging Challenges: مراجع معتبر مانند cppreference، استاندارد WG14، مستندات GCC/Clang/GDB و SEI CERT C مسیر یادگیری را کامل می‌کنند.", "کاربرد عملی: می‌توانید یک برنامهٔ مطالعه و تمرین بسازید، پاسخ خود را تست کنید و از منابع رسمی کمک بگیرید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int buggy = 4;\n    int fixed = buggy >= 0 ? buggy : -buggy;\n    printf(\"debugging challenge fixed=%d\\n\", fixed);\n    return 0;\n}",
        "debugging challenge fixed=4",
        "یادگیری C با تایپ و کامپایل واقعی کد پیش می‌رود؛ هر تمرین را خودتان بنویسید و با هشدارهای کامل بررسی کنید.",
        "c");

    add(972,
        "Memory Safety Challenges",
        "در این درس «Memory Safety Challenges» را بررسی می‌کنیم؛ این درس تمرین‌ها، چالش‌ها و منابع یادگیری C را برای تثبیت مهارت‌ها معرفی می‌کند.",
        ["Memory Safety Challenges: تمرین‌های موضوعی هر فصل و چالش‌های اشکال‌زدایی/ایمنی حافظه مهارت عملی را تقویت می‌کنند.", "Memory Safety Challenges: مراجع معتبر مانند cppreference، استاندارد WG14، مستندات GCC/Clang/GDB و SEI CERT C مسیر یادگیری را کامل می‌کنند.", "کاربرد عملی: می‌توانید یک برنامهٔ مطالعه و تمرین بسازید، پاسخ خود را تست کنید و از منابع رسمی کمک بگیرید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    char buffer[16] = \"memory safe\";\n    printf(\"memory safety challenge: %s\\n\", buffer);\n    return 0;\n}",
        "memory safety challenge: memory safe",
        "یادگیری C با تایپ و کامپایل واقعی کد پیش می‌رود؛ هر تمرین را خودتان بنویسید و با هشدارهای کامل بررسی کنید.",
        "c");

    add(973,
        "C Coding Challenges",
        "در این درس «C Coding Challenges» را بررسی می‌کنیم؛ این درس تمرین‌ها، چالش‌ها و منابع یادگیری C را برای تثبیت مهارت‌ها معرفی می‌کند.",
        ["C Coding Challenges: تمرین‌های موضوعی هر فصل و چالش‌های اشکال‌زدایی/ایمنی حافظه مهارت عملی را تقویت می‌کنند.", "C Coding Challenges: مراجع معتبر مانند cppreference، استاندارد WG14، مستندات GCC/Clang/GDB و SEI CERT C مسیر یادگیری را کامل می‌کنند.", "کاربرد عملی: می‌توانید یک برنامهٔ مطالعه و تمرین بسازید، پاسخ خود را تست کنید و از منابع رسمی کمک بگیرید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int fizz = 15;\n    printf(\"challenge: %s\\n\", fizz % 15 == 0 ? \"FizzBuzz\" : \"number\");\n    return 0;\n}",
        "challenge: FizzBuzz",
        "یادگیری C با تایپ و کامپایل واقعی کد پیش می‌رود؛ هر تمرین را خودتان بنویسید و با هشدارهای کامل بررسی کنید.",
        "c");

    add(974,
        "C Quiz",
        "در این درس «C Quiz» را بررسی می‌کنیم؛ این درس تمرین‌ها، چالش‌ها و منابع یادگیری C را برای تثبیت مهارت‌ها معرفی می‌کند.",
        ["C Quiz: تمرین‌های موضوعی هر فصل و چالش‌های اشکال‌زدایی/ایمنی حافظه مهارت عملی را تقویت می‌کنند.", "C Quiz: مراجع معتبر مانند cppreference، استاندارد WG14، مستندات GCC/Clang/GDB و SEI CERT C مسیر یادگیری را کامل می‌کنند.", "کاربرد عملی: می‌توانید یک برنامهٔ مطالعه و تمرین بسازید، پاسخ خود را تست کنید و از منابع رسمی کمک بگیرید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"quiz answer: exception handling is not built into C\\n\");\n    return 0;\n}",
        "quiz answer: exception handling is not built into C",
        "یادگیری C با تایپ و کامپایل واقعی کد پیش می‌رود؛ هر تمرین را خودتان بنویسید و با هشدارهای کامل بررسی کنید.",
        "c");

    add(975,
        "C Practice Problems",
        "در این درس «C Practice Problems» را بررسی می‌کنیم؛ این درس تمرین‌ها، چالش‌ها و منابع یادگیری C را برای تثبیت مهارت‌ها معرفی می‌کند.",
        ["C Practice Problems: تمرین‌های موضوعی هر فصل و چالش‌های اشکال‌زدایی/ایمنی حافظه مهارت عملی را تقویت می‌کنند.", "C Practice Problems: مراجع معتبر مانند cppreference، استاندارد WG14، مستندات GCC/Clang/GDB و SEI CERT C مسیر یادگیری را کامل می‌کنند.", "کاربرد عملی: می‌توانید یک برنامهٔ مطالعه و تمرین بسازید، پاسخ خود را تست کنید و از منابع رسمی کمک بگیرید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int a = 2, b = 3, c = 4;\n    printf(\"practice problem sum: %d\\n\", a * b + c);\n    return 0;\n}",
        "practice problem sum: 10",
        "یادگیری C با تایپ و کامپایل واقعی کد پیش می‌رود؛ هر تمرین را خودتان بنویسید و با هشدارهای کامل بررسی کنید.",
        "c");

    add(976,
        "W3Schools C Tutorial and Exercises",
        "در این درس «W3Schools C Tutorial and Exercises» را بررسی می‌کنیم؛ این درس تمرین‌ها، چالش‌ها و منابع یادگیری C را برای تثبیت مهارت‌ها معرفی می‌کند.",
        ["W3Schools C Tutorial and Exercises: تمرین‌های موضوعی هر فصل و چالش‌های اشکال‌زدایی/ایمنی حافظه مهارت عملی را تقویت می‌کنند.", "W3Schools C Tutorial and Exercises: مراجع معتبر مانند cppreference، استاندارد WG14، مستندات GCC/Clang/GDB و SEI CERT C مسیر یادگیری را کامل می‌کنند.", "کاربرد عملی: می‌توانید یک برنامهٔ مطالعه و تمرین بسازید، پاسخ خود را تست کنید و از منابع رسمی کمک بگیرید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"W3Schools covers C basics with interactive exercises\\n\");\n    return 0;\n}",
        "W3Schools covers C basics with interactive exercises",
        "یادگیری C با تایپ و کامپایل واقعی کد پیش می‌رود؛ هر تمرین را خودتان بنویسید و با هشدارهای کامل بررسی کنید.",
        "c");

    add(977,
        "C Language Reference on cppreference",
        "در این درس «C Language Reference on cppreference» را بررسی می‌کنیم؛ این درس تمرین‌ها، چالش‌ها و منابع یادگیری C را برای تثبیت مهارت‌ها معرفی می‌کند.",
        ["C Language Reference on cppreference: تمرین‌های موضوعی هر فصل و چالش‌های اشکال‌زدایی/ایمنی حافظه مهارت عملی را تقویت می‌کنند.", "C Language Reference on cppreference: مراجع معتبر مانند cppreference، استاندارد WG14، مستندات GCC/Clang/GDB و SEI CERT C مسیر یادگیری را کامل می‌کنند.", "کاربرد عملی: می‌توانید یک برنامهٔ مطالعه و تمرین بسازید، پاسخ خود را تست کنید و از منابع رسمی کمک بگیرید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"cppreference documents C language and library precisely\\n\");\n    return 0;\n}",
        "cppreference documents C language and library precisely",
        "یادگیری C با تایپ و کامپایل واقعی کد پیش می‌رود؛ هر تمرین را خودتان بنویسید و با هشدارهای کامل بررسی کنید.",
        "c");

    add(978,
        "WG14 C Standard Documents",
        "در این درس «WG14 C Standard Documents» را بررسی می‌کنیم؛ این درس تمرین‌ها، چالش‌ها و منابع یادگیری C را برای تثبیت مهارت‌ها معرفی می‌کند.",
        ["WG14 C Standard Documents: تمرین‌های موضوعی هر فصل و چالش‌های اشکال‌زدایی/ایمنی حافظه مهارت عملی را تقویت می‌کنند.", "WG14 C Standard Documents: مراجع معتبر مانند cppreference، استاندارد WG14، مستندات GCC/Clang/GDB و SEI CERT C مسیر یادگیری را کامل می‌کنند.", "کاربرد عملی: می‌توانید یک برنامهٔ مطالعه و تمرین بسازید، پاسخ خود را تست کنید و از منابع رسمی کمک بگیرید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"WG14 publishes C standard drafts and defect reports\\n\");\n    return 0;\n}",
        "WG14 publishes C standard drafts and defect reports",
        "یادگیری C با تایپ و کامپایل واقعی کد پیش می‌رود؛ هر تمرین را خودتان بنویسید و با هشدارهای کامل بررسی کنید.",
        "c");

    add(979,
        "GCC Documentation",
        "در این درس «GCC Documentation» را بررسی می‌کنیم؛ این درس تمرین‌ها، چالش‌ها و منابع یادگیری C را برای تثبیت مهارت‌ها معرفی می‌کند.",
        ["GCC Documentation: تمرین‌های موضوعی هر فصل و چالش‌های اشکال‌زدایی/ایمنی حافظه مهارت عملی را تقویت می‌کنند.", "GCC Documentation: مراجع معتبر مانند cppreference، استاندارد WG14، مستندات GCC/Clang/GDB و SEI CERT C مسیر یادگیری را کامل می‌کنند.", "کاربرد عملی: می‌توانید یک برنامهٔ مطالعه و تمرین بسازید، پاسخ خود را تست کنید و از منابع رسمی کمک بگیرید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"GCC documentation explains compiler flags and extensions\\n\");\n    return 0;\n}",
        "GCC documentation explains compiler flags and extensions",
        "یادگیری C با تایپ و کامپایل واقعی کد پیش می‌رود؛ هر تمرین را خودتان بنویسید و با هشدارهای کامل بررسی کنید.",
        "c");

    add(980,
        "Clang Documentation",
        "در این درس «Clang Documentation» را بررسی می‌کنیم؛ این درس تمرین‌ها، چالش‌ها و منابع یادگیری C را برای تثبیت مهارت‌ها معرفی می‌کند.",
        ["Clang Documentation: تمرین‌های موضوعی هر فصل و چالش‌های اشکال‌زدایی/ایمنی حافظه مهارت عملی را تقویت می‌کنند.", "Clang Documentation: مراجع معتبر مانند cppreference، استاندارد WG14، مستندات GCC/Clang/GDB و SEI CERT C مسیر یادگیری را کامل می‌کنند.", "کاربرد عملی: می‌توانید یک برنامهٔ مطالعه و تمرین بسازید، پاسخ خود را تست کنید و از منابع رسمی کمک بگیرید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"Clang documentation covers diagnostics and sanitizers\\n\");\n    return 0;\n}",
        "Clang documentation covers diagnostics and sanitizers",
        "یادگیری C با تایپ و کامپایل واقعی کد پیش می‌رود؛ هر تمرین را خودتان بنویسید و با هشدارهای کامل بررسی کنید.",
        "c");

    add(981,
        "GDB Documentation",
        "در این درس «GDB Documentation» را بررسی می‌کنیم؛ این درس تمرین‌ها، چالش‌ها و منابع یادگیری C را برای تثبیت مهارت‌ها معرفی می‌کند.",
        ["GDB Documentation: تمرین‌های موضوعی هر فصل و چالش‌های اشکال‌زدایی/ایمنی حافظه مهارت عملی را تقویت می‌کنند.", "GDB Documentation: مراجع معتبر مانند cppreference، استاندارد WG14، مستندات GCC/Clang/GDB و SEI CERT C مسیر یادگیری را کامل می‌کنند.", "کاربرد عملی: می‌توانید یک برنامهٔ مطالعه و تمرین بسازید، پاسخ خود را تست کنید و از منابع رسمی کمک بگیرید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"GDB documentation teaches debugging workflows\\n\");\n    return 0;\n}",
        "GDB documentation teaches debugging workflows",
        "یادگیری C با تایپ و کامپایل واقعی کد پیش می‌رود؛ هر تمرین را خودتان بنویسید و با هشدارهای کامل بررسی کنید.",
        "c");

    add(982,
        "SEI CERT C Coding Standard",
        "در این درس «SEI CERT C Coding Standard» را بررسی می‌کنیم؛ این درس تمرین‌ها، چالش‌ها و منابع یادگیری C را برای تثبیت مهارت‌ها معرفی می‌کند.",
        ["SEI CERT C Coding Standard: تمرین‌های موضوعی هر فصل و چالش‌های اشکال‌زدایی/ایمنی حافظه مهارت عملی را تقویت می‌کنند.", "SEI CERT C Coding Standard: مراجع معتبر مانند cppreference، استاندارد WG14، مستندات GCC/Clang/GDB و SEI CERT C مسیر یادگیری را کامل می‌کنند.", "کاربرد عملی: می‌توانید یک برنامهٔ مطالعه و تمرین بسازید، پاسخ خود را تست کنید و از منابع رسمی کمک بگیرید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"SEI CERT C lists secure coding rules and examples\\n\");\n    return 0;\n}",
        "SEI CERT C lists secure coding rules and examples",
        "یادگیری C با تایپ و کامپایل واقعی کد پیش می‌رود؛ هر تمرین را خودتان بنویسید و با هشدارهای کامل بررسی کنید.",
        "c");

    add(983,
        "GNU Make Manual",
        "در این درس «GNU Make Manual» را بررسی می‌کنیم؛ این درس تمرین‌ها، چالش‌ها و منابع یادگیری C را برای تثبیت مهارت‌ها معرفی می‌کند.",
        ["GNU Make Manual: تمرین‌های موضوعی هر فصل و چالش‌های اشکال‌زدایی/ایمنی حافظه مهارت عملی را تقویت می‌کنند.", "GNU Make Manual: مراجع معتبر مانند cppreference، استاندارد WG14، مستندات GCC/Clang/GDB و SEI CERT C مسیر یادگیری را کامل می‌کنند.", "کاربرد عملی: می‌توانید یک برنامهٔ مطالعه و تمرین بسازید، پاسخ خود را تست کنید و از منابع رسمی کمک بگیرید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"GNU Make manual explains targets, prerequisites, and recipes\\n\");\n    return 0;\n}",
        "GNU Make manual explains targets, prerequisites, and recipes",
        "یادگیری C با تایپ و کامپایل واقعی کد پیش می‌رود؛ هر تمرین را خودتان بنویسید و با هشدارهای کامل بررسی کنید.",
        "c");

    add(984,
        "CMake Tutorial",
        "در این درس «CMake Tutorial» را بررسی می‌کنیم؛ این درس تمرین‌ها، چالش‌ها و منابع یادگیری C را برای تثبیت مهارت‌ها معرفی می‌کند.",
        ["CMake Tutorial: تمرین‌های موضوعی هر فصل و چالش‌های اشکال‌زدایی/ایمنی حافظه مهارت عملی را تقویت می‌کنند.", "CMake Tutorial: مراجع معتبر مانند cppreference، استاندارد WG14، مستندات GCC/Clang/GDB و SEI CERT C مسیر یادگیری را کامل می‌کنند.", "کاربرد عملی: می‌توانید یک برنامهٔ مطالعه و تمرین بسازید، پاسخ خود را تست کنید و از منابع رسمی کمک بگیرید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"CMake tutorial builds progressively larger C projects\\n\");\n    return 0;\n}",
        "CMake tutorial builds progressively larger C projects",
        "یادگیری C با تایپ و کامپایل واقعی کد پیش می‌رود؛ هر تمرین را خودتان بنویسید و با هشدارهای کامل بررسی کنید.",
        "c");

})();
