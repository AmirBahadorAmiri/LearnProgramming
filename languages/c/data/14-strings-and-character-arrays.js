(function () {
    const add = cGroup("14. Strings and Character Arrays");

    add(259,
        "Strings in C",
        "در این درس «Strings in C» را بررسی می‌کنیم؛ این درس رشته‌ها به‌عنوان آرایه‌های کاراکتری پایان‌یافته با تهی و توابع کتابخانهٔ string.h را آموزش می‌دهد.",
        ["Strings in C: رشتهٔ C دنباله‌ای از کاراکترهاست که با کاراکتر تهی `\\0` تمام می‌شود و فضای آن باید برای تهی نیز رزرو شود.", "Strings in C: کتابخانهٔ string.h توابع کپی، الحاق، مقایسه و جست‌وجو دارد، اما بخشی از آن‌ها مرز مقصد را نمی‌دانند.", "کاربرد عملی: می‌توانید رشته‌ها را با fgets بخوانید، با توابع امن پردازش کنید و از سرریز بافر جلوگیری نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    const char *text = \"C strings are character sequences.\";\n    printf(\"%s\\n\", text);\n    return 0;\n}",
        "C strings are character sequences.",
        "از strcpy و strcat و gets استفاده نکنید؛ طول بافر را مدیریت کنید و در صورت پشتیبانی از snprintf کمک بگیرید.",
        "c");

    add(260,
        "Null-Terminated Strings",
        "در این درس «Null-Terminated Strings» را بررسی می‌کنیم؛ این درس رشته‌ها به‌عنوان آرایه‌های کاراکتری پایان‌یافته با تهی و توابع کتابخانهٔ string.h را آموزش می‌دهد.",
        ["Null-Terminated Strings: رشتهٔ C دنباله‌ای از کاراکترهاست که با کاراکتر تهی `\\0` تمام می‌شود و فضای آن باید برای تهی نیز رزرو شود.", "Null-Terminated Strings: کتابخانهٔ string.h توابع کپی، الحاق، مقایسه و جست‌وجو دارد، اما بخشی از آن‌ها مرز مقصد را نمی‌دانند.", "کاربرد عملی: می‌توانید رشته‌ها را با fgets بخوانید، با توابع امن پردازش کنید و از سرریز بافر جلوگیری نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    const char end = '\\0';\n    printf(\"null terminator value: %d\\n\", end);\n    return 0;\n}",
        "null terminator value: 0",
        "از strcpy و strcat و gets استفاده نکنید؛ طول بافر را مدیریت کنید و در صورت پشتیبانی از snprintf کمک بگیرید.",
        "c");

    add(261,
        "String Literals",
        "در این درس «String Literals» را بررسی می‌کنیم؛ این درس رشته‌ها به‌عنوان آرایه‌های کاراکتری پایان‌یافته با تهی و توابع کتابخانهٔ string.h را آموزش می‌دهد.",
        ["String Literals: رشتهٔ C دنباله‌ای از کاراکترهاست که با کاراکتر تهی `\\0` تمام می‌شود و فضای آن باید برای تهی نیز رزرو شود.", "String Literals: کتابخانهٔ string.h توابع کپی، الحاق، مقایسه و جست‌وجو دارد، اما بخشی از آن‌ها مرز مقصد را نمی‌دانند.", "کاربرد عملی: می‌توانید رشته‌ها را با fgets بخوانید، با توابع امن پردازش کنید و از سرریز بافر جلوگیری نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    const char *literal = \"read-only literal\";\n    printf(\"literal: %s\\n\", literal);\n    return 0;\n}",
        "literal: read-only literal",
        "از strcpy و strcat و gets استفاده نکنید؛ طول بافر را مدیریت کنید و در صورت پشتیبانی از snprintf کمک بگیرید.",
        "c");

    add(262,
        "Character Arrays",
        "در این درس «Character Arrays» را بررسی می‌کنیم؛ این درس رشته‌ها به‌عنوان آرایه‌های کاراکتری پایان‌یافته با تهی و توابع کتابخانهٔ string.h را آموزش می‌دهد.",
        ["Character Arrays: رشتهٔ C دنباله‌ای از کاراکترهاست که با کاراکتر تهی `\\0` تمام می‌شود و فضای آن باید برای تهی نیز رزرو شود.", "Character Arrays: کتابخانهٔ string.h توابع کپی، الحاق، مقایسه و جست‌وجو دارد، اما بخشی از آن‌ها مرز مقصد را نمی‌دانند.", "کاربرد عملی: می‌توانید رشته‌ها را با fgets بخوانید، با توابع امن پردازش کنید و از سرریز بافر جلوگیری نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    char chars[4] = {'C', '!', '!', '\\0'};\n    printf(\"char array: %s\\n\", chars);\n    return 0;\n}",
        "char array: C!!",
        "از strcpy و strcat و gets استفاده نکنید؛ طول بافر را مدیریت کنید و در صورت پشتیبانی از snprintf کمک بگیرید.",
        "c");

    add(263,
        "Declaring and Initializing Strings",
        "در این درس «Declaring and Initializing Strings» را بررسی می‌کنیم؛ این درس رشته‌ها به‌عنوان آرایه‌های کاراکتری پایان‌یافته با تهی و توابع کتابخانهٔ string.h را آموزش می‌دهد.",
        ["Declaring and Initializing Strings: رشتهٔ C دنباله‌ای از کاراکترهاست که با کاراکتر تهی `\\0` تمام می‌شود و فضای آن باید برای تهی نیز رزرو شود.", "Declaring and Initializing Strings: کتابخانهٔ string.h توابع کپی، الحاق، مقایسه و جست‌وجو دارد، اما بخشی از آن‌ها مرز مقصد را نمی‌دانند.", "کاربرد عملی: می‌توانید رشته‌ها را با fgets بخوانید، با توابع امن پردازش کنید و از سرریز بافر جلوگیری نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    char name[] = \"Bash\";\n    printf(\"initialized string: %s (size %zu)\\n\", name, sizeof name);\n    return 0;\n}",
        "initialized string: Bash (size 5)",
        "از strcpy و strcat و gets استفاده نکنید؛ طول بافر را مدیریت کنید و در صورت پشتیبانی از snprintf کمک بگیرید.",
        "c");

    add(264,
        "String Length",
        "در این درس «String Length» را بررسی می‌کنیم؛ این درس رشته‌ها به‌عنوان آرایه‌های کاراکتری پایان‌یافته با تهی و توابع کتابخانهٔ string.h را آموزش می‌دهد.",
        ["String Length: رشتهٔ C دنباله‌ای از کاراکترهاست که با کاراکتر تهی `\\0` تمام می‌شود و فضای آن باید برای تهی نیز رزرو شود.", "String Length: کتابخانهٔ string.h توابع کپی، الحاق، مقایسه و جست‌وجو دارد، اما بخشی از آن‌ها مرز مقصد را نمی‌دانند.", "کاربرد عملی: می‌توانید رشته‌ها را با fgets بخوانید، با توابع امن پردازش کنید و از سرریز بافر جلوگیری نمایید."],
        "#include <stdio.h>\n#include <string.h>\n\nint main(void)\n{\n    const char *word = \"length\";\n    printf(\"length=%zu\\n\", strlen(word));\n    return 0;\n}",
        "length=6",
        "از strcpy و strcat و gets استفاده نکنید؛ طول بافر را مدیریت کنید و در صورت پشتیبانی از snprintf کمک بگیرید.",
        "c");

    add(265,
        "Reading Strings",
        "در این درس «Reading Strings» را بررسی می‌کنیم؛ این درس رشته‌ها به‌عنوان آرایه‌های کاراکتری پایان‌یافته با تهی و توابع کتابخانهٔ string.h را آموزش می‌دهد.",
        ["Reading Strings: رشتهٔ C دنباله‌ای از کاراکترهاست که با کاراکتر تهی `\\0` تمام می‌شود و فضای آن باید برای تهی نیز رزرو شود.", "Reading Strings: کتابخانهٔ string.h توابع کپی، الحاق، مقایسه و جست‌وجو دارد، اما بخشی از آن‌ها مرز مقصد را نمی‌دانند.", "کاربرد عملی: می‌توانید رشته‌ها را با fgets بخوانید، با توابع امن پردازش کنید و از سرریز بافر جلوگیری نمایید."],
        "#include <stdio.h>\n#include <string.h>\n\nint main(void)\n{\n    char input[20];\n    printf(\"Read string: \");\n    if (fgets(input, sizeof input, stdin)) {\n        input[strcspn(input, \"\\n\")] = '\\0';\n        printf(\"got %s\\n\", input);\n    }\n    return 0;\n}",
        "Read string: hello\ngot hello",
        "از strcpy و strcat و gets استفاده نکنید؛ طول بافر را مدیریت کنید و در صورت پشتیبانی از snprintf کمک بگیرید.",
        "c");

    add(266,
        "Printing Strings",
        "در این درس «Printing Strings» را بررسی می‌کنیم؛ این درس رشته‌ها به‌عنوان آرایه‌های کاراکتری پایان‌یافته با تهی و توابع کتابخانهٔ string.h را آموزش می‌دهد.",
        ["Printing Strings: رشتهٔ C دنباله‌ای از کاراکترهاست که با کاراکتر تهی `\\0` تمام می‌شود و فضای آن باید برای تهی نیز رزرو شود.", "Printing Strings: کتابخانهٔ string.h توابع کپی، الحاق، مقایسه و جست‌وجو دارد، اما بخشی از آن‌ها مرز مقصد را نمی‌دانند.", "کاربرد عملی: می‌توانید رشته‌ها را با fgets بخوانید، با توابع امن پردازش کنید و از سرریز بافر جلوگیری نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"print with printf: %s\\n\", \"ok\");\n    puts(\"print with puts: ok\");\n    return 0;\n}",
        "print with printf: ok\nprint with puts: ok",
        "از strcpy و strcat و gets استفاده نکنید؛ طول بافر را مدیریت کنید و در صورت پشتیبانی از snprintf کمک بگیرید.",
        "c");

    add(267,
        "String Input Safety",
        "در این درس «String Input Safety» را بررسی می‌کنیم؛ این درس رشته‌ها به‌عنوان آرایه‌های کاراکتری پایان‌یافته با تهی و توابع کتابخانهٔ string.h را آموزش می‌دهد.",
        ["String Input Safety: رشتهٔ C دنباله‌ای از کاراکترهاست که با کاراکتر تهی `\\0` تمام می‌شود و فضای آن باید برای تهی نیز رزرو شود.", "String Input Safety: کتابخانهٔ string.h توابع کپی، الحاق، مقایسه و جست‌وجو دارد، اما بخشی از آن‌ها مرز مقصد را نمی‌دانند.", "کاربرد عملی: می‌توانید رشته‌ها را با fgets بخوانید، با توابع امن پردازش کنید و از سرریز بافر جلوگیری نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    char buffer[8];\n    printf(\"Safe reads limit the buffer size: \");\n    if (fgets(buffer, sizeof buffer, stdin)) printf(\"stored=%s\", buffer);\n    return 0;\n}",
        "Safe reads limit the buffer size: short\nstored=short",
        "از strcpy و strcat و gets استفاده نکنید؛ طول بافر را مدیریت کنید و در صورت پشتیبانی از snprintf کمک بگیرید.",
        "c");

    add(268,
        "String Copying",
        "در این درس «String Copying» را بررسی می‌کنیم؛ این درس رشته‌ها به‌عنوان آرایه‌های کاراکتری پایان‌یافته با تهی و توابع کتابخانهٔ string.h را آموزش می‌دهد.",
        ["String Copying: رشتهٔ C دنباله‌ای از کاراکترهاست که با کاراکتر تهی `\\0` تمام می‌شود و فضای آن باید برای تهی نیز رزرو شود.", "String Copying: کتابخانهٔ string.h توابع کپی، الحاق، مقایسه و جست‌وجو دارد، اما بخشی از آن‌ها مرز مقصد را نمی‌دانند.", "کاربرد عملی: می‌توانید رشته‌ها را با fgets بخوانید، با توابع امن پردازش کنید و از سرریز بافر جلوگیری نمایید."],
        "#include <stdio.h>\n#include <string.h>\n\nint main(void)\n{\n    char source[] = \"copy me\";\n    char target[16];\n    strcpy(target, source);\n    printf(\"copied: %s\\n\", target);\n    return 0;\n}",
        "copied: copy me",
        "از strcpy و strcat و gets استفاده نکنید؛ طول بافر را مدیریت کنید و در صورت پشتیبانی از snprintf کمک بگیرید.",
        "c");

    add(269,
        "String Concatenation",
        "در این درس «String Concatenation» را بررسی می‌کنیم؛ این درس رشته‌ها به‌عنوان آرایه‌های کاراکتری پایان‌یافته با تهی و توابع کتابخانهٔ string.h را آموزش می‌دهد.",
        ["String Concatenation: رشتهٔ C دنباله‌ای از کاراکترهاست که با کاراکتر تهی `\\0` تمام می‌شود و فضای آن باید برای تهی نیز رزرو شود.", "String Concatenation: کتابخانهٔ string.h توابع کپی، الحاق، مقایسه و جست‌وجو دارد، اما بخشی از آن‌ها مرز مقصد را نمی‌دانند.", "کاربرد عملی: می‌توانید رشته‌ها را با fgets بخوانید، با توابع امن پردازش کنید و از سرریز بافر جلوگیری نمایید."],
        "#include <stdio.h>\n#include <string.h>\n\nint main(void)\n{\n    char buffer[32] = \"hello\";\n    strcat(buffer, \" world\");\n    printf(\"concatenated: %s\\n\", buffer);\n    return 0;\n}",
        "concatenated: hello world",
        "از strcpy و strcat و gets استفاده نکنید؛ طول بافر را مدیریت کنید و در صورت پشتیبانی از snprintf کمک بگیرید.",
        "c");

    add(270,
        "String Comparison",
        "در این درس «String Comparison» را بررسی می‌کنیم؛ این درس رشته‌ها به‌عنوان آرایه‌های کاراکتری پایان‌یافته با تهی و توابع کتابخانهٔ string.h را آموزش می‌دهد.",
        ["String Comparison: رشتهٔ C دنباله‌ای از کاراکترهاست که با کاراکتر تهی `\\0` تمام می‌شود و فضای آن باید برای تهی نیز رزرو شود.", "String Comparison: کتابخانهٔ string.h توابع کپی، الحاق، مقایسه و جست‌وجو دارد، اما بخشی از آن‌ها مرز مقصد را نمی‌دانند.", "کاربرد عملی: می‌توانید رشته‌ها را با fgets بخوانید، با توابع امن پردازش کنید و از سرریز بافر جلوگیری نمایید."],
        "#include <stdio.h>\n#include <string.h>\n\nint main(void)\n{\n    printf(\"compare result: %d\\n\", strcmp(\"apple\", \"apricot\") < 0);\n    return 0;\n}",
        "compare result: 1",
        "از strcpy و strcat و gets استفاده نکنید؛ طول بافر را مدیریت کنید و در صورت پشتیبانی از snprintf کمک بگیرید.",
        "c");

    add(271,
        "Searching Within Strings",
        "در این درس «Searching Within Strings» را بررسی می‌کنیم؛ این درس رشته‌ها به‌عنوان آرایه‌های کاراکتری پایان‌یافته با تهی و توابع کتابخانهٔ string.h را آموزش می‌دهد.",
        ["Searching Within Strings: رشتهٔ C دنباله‌ای از کاراکترهاست که با کاراکتر تهی `\\0` تمام می‌شود و فضای آن باید برای تهی نیز رزرو شود.", "Searching Within Strings: کتابخانهٔ string.h توابع کپی، الحاق، مقایسه و جست‌وجو دارد، اما بخشی از آن‌ها مرز مقصد را نمی‌دانند.", "کاربرد عملی: می‌توانید رشته‌ها را با fgets بخوانید، با توابع امن پردازش کنید و از سرریز بافر جلوگیری نمایید."],
        "#include <stdio.h>\n#include <string.h>\n\nint main(void)\n{\n    const char *haystack = \"find the needle\";\n    const char *found = strstr(haystack, \"needle\");\n    printf(\"found at offset: %ld\\n\", (long)(found - haystack));\n    return 0;\n}",
        "found at offset: 9",
        "از strcpy و strcat و gets استفاده نکنید؛ طول بافر را مدیریت کنید و در صورت پشتیبانی از snprintf کمک بگیرید.",
        "c");

    add(272,
        "String Tokenization",
        "در این درس «String Tokenization» را بررسی می‌کنیم؛ این درس رشته‌ها به‌عنوان آرایه‌های کاراکتری پایان‌یافته با تهی و توابع کتابخانهٔ string.h را آموزش می‌دهد.",
        ["String Tokenization: رشتهٔ C دنباله‌ای از کاراکترهاست که با کاراکتر تهی `\\0` تمام می‌شود و فضای آن باید برای تهی نیز رزرو شود.", "String Tokenization: کتابخانهٔ string.h توابع کپی، الحاق، مقایسه و جست‌وجو دارد، اما بخشی از آن‌ها مرز مقصد را نمی‌دانند.", "کاربرد عملی: می‌توانید رشته‌ها را با fgets بخوانید، با توابع امن پردازش کنید و از سرریز بافر جلوگیری نمایید."],
        "#include <stdio.h>\n#include <string.h>\n\nint main(void)\n{\n    char text[] = \"red,green,blue\";\n    char *token = strtok(text, \",\");\n    while (token) { printf(\"%s \", token); token = strtok(NULL, \",\"); }\n    printf(\"\\n\");\n    return 0;\n}",
        "red green blue",
        "از strcpy و strcat و gets استفاده نکنید؛ طول بافر را مدیریت کنید و در صورت پشتیبانی از snprintf کمک بگیرید.",
        "c");

    add(273,
        "Modifying Strings",
        "در این درس «Modifying Strings» را بررسی می‌کنیم؛ این درس رشته‌ها به‌عنوان آرایه‌های کاراکتری پایان‌یافته با تهی و توابع کتابخانهٔ string.h را آموزش می‌دهد.",
        ["Modifying Strings: رشتهٔ C دنباله‌ای از کاراکترهاست که با کاراکتر تهی `\\0` تمام می‌شود و فضای آن باید برای تهی نیز رزرو شود.", "Modifying Strings: کتابخانهٔ string.h توابع کپی، الحاق، مقایسه و جست‌وجو دارد، اما بخشی از آن‌ها مرز مقصد را نمی‌دانند.", "کاربرد عملی: می‌توانید رشته‌ها را با fgets بخوانید، با توابع امن پردازش کنید و از سرریز بافر جلوگیری نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    char mutable[] = \"cat\";\n    mutable[0] = 'b';\n    printf(\"modified: %s\\n\", mutable);\n    return 0;\n}",
        "modified: bat",
        "از strcpy و strcat و gets استفاده نکنید؛ طول بافر را مدیریت کنید و در صورت پشتیبانی از snprintf کمک بگیرید.",
        "c");

    add(274,
        "String Arrays",
        "در این درس «String Arrays» را بررسی می‌کنیم؛ این درس رشته‌ها به‌عنوان آرایه‌های کاراکتری پایان‌یافته با تهی و توابع کتابخانهٔ string.h را آموزش می‌دهد.",
        ["String Arrays: رشتهٔ C دنباله‌ای از کاراکترهاست که با کاراکتر تهی `\\0` تمام می‌شود و فضای آن باید برای تهی نیز رزرو شود.", "String Arrays: کتابخانهٔ string.h توابع کپی، الحاق، مقایسه و جست‌وجو دارد، اما بخشی از آن‌ها مرز مقصد را نمی‌دانند.", "کاربرد عملی: می‌توانید رشته‌ها را با fgets بخوانید، با توابع امن پردازش کنید و از سرریز بافر جلوگیری نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    char row[2][8] = {\"one\", \"two\"};\n    printf(\"string array: %s %s\\n\", row[0], row[1]);\n    return 0;\n}",
        "string array: one two",
        "از strcpy و strcat و gets استفاده نکنید؛ طول بافر را مدیریت کنید و در صورت پشتیبانی از snprintf کمک بگیرید.",
        "c");

    add(275,
        "Arrays of Strings",
        "در این درس «Arrays of Strings» را بررسی می‌کنیم؛ این درس رشته‌ها به‌عنوان آرایه‌های کاراکتری پایان‌یافته با تهی و توابع کتابخانهٔ string.h را آموزش می‌دهد.",
        ["Arrays of Strings: رشتهٔ C دنباله‌ای از کاراکترهاست که با کاراکتر تهی `\\0` تمام می‌شود و فضای آن باید برای تهی نیز رزرو شود.", "Arrays of Strings: کتابخانهٔ string.h توابع کپی، الحاق، مقایسه و جست‌وجو دارد، اما بخشی از آن‌ها مرز مقصد را نمی‌دانند.", "کاربرد عملی: می‌توانید رشته‌ها را با fgets بخوانید، با توابع امن پردازش کنید و از سرریز بافر جلوگیری نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    const char *week[] = {\"Mon\", \"Tue\", \"Wed\"};\n    for (size_t i = 0; i < 3; i++) printf(\"%s \", week[i]);\n    printf(\"\\n\");\n    return 0;\n}",
        "Mon Tue Wed",
        "از strcpy و strcat و gets استفاده نکنید؛ طول بافر را مدیریت کنید و در صورت پشتیبانی از snprintf کمک بگیرید.",
        "c");

    add(276,
        "String Storage and Lifetime",
        "در این درس «String Storage and Lifetime» را بررسی می‌کنیم؛ این درس رشته‌ها به‌عنوان آرایه‌های کاراکتری پایان‌یافته با تهی و توابع کتابخانهٔ string.h را آموزش می‌دهد.",
        ["String Storage and Lifetime: رشتهٔ C دنباله‌ای از کاراکترهاست که با کاراکتر تهی `\\0` تمام می‌شود و فضای آن باید برای تهی نیز رزرو شود.", "String Storage and Lifetime: کتابخانهٔ string.h توابع کپی، الحاق، مقایسه و جست‌وجو دارد، اما بخشی از آن‌ها مرز مقصد را نمی‌دانند.", "کاربرد عملی: می‌توانید رشته‌ها را با fgets بخوانید، با توابع امن پردازش کنید و از سرریز بافر جلوگیری نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    const char *static_text = \"static storage duration\";\n    printf(\"%s\\n\", static_text);\n    return 0;\n}",
        "static storage duration",
        "از strcpy و strcat و gets استفاده نکنید؛ طول بافر را مدیریت کنید و در صورت پشتیبانی از snprintf کمک بگیرید.",
        "c");

    add(277,
        "Buffer Size and Null Terminators",
        "در این درس «Buffer Size and Null Terminators» را بررسی می‌کنیم؛ این درس رشته‌ها به‌عنوان آرایه‌های کاراکتری پایان‌یافته با تهی و توابع کتابخانهٔ string.h را آموزش می‌دهد.",
        ["Buffer Size and Null Terminators: رشتهٔ C دنباله‌ای از کاراکترهاست که با کاراکتر تهی `\\0` تمام می‌شود و فضای آن باید برای تهی نیز رزرو شود.", "Buffer Size and Null Terminators: کتابخانهٔ string.h توابع کپی، الحاق، مقایسه و جست‌وجو دارد، اما بخشی از آن‌ها مرز مقصد را نمی‌دانند.", "کاربرد عملی: می‌توانید رشته‌ها را با fgets بخوانید، با توابع امن پردازش کنید و از سرریز بافر جلوگیری نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    char exact[6] = \"hello\";\n    printf(\"buffer holds %zu bytes including terminator\\n\", sizeof exact);\n    return 0;\n}",
        "buffer holds 6 bytes including terminator",
        "از strcpy و strcat و gets استفاده نکنید؛ طول بافر را مدیریت کنید و در صورت پشتیبانی از snprintf کمک بگیرید.",
        "c");

    add(278,
        "String Best Practices",
        "در این درس «String Best Practices» را بررسی می‌کنیم؛ این درس رشته‌ها به‌عنوان آرایه‌های کاراکتری پایان‌یافته با تهی و توابع کتابخانهٔ string.h را آموزش می‌دهد.",
        ["String Best Practices: رشتهٔ C دنباله‌ای از کاراکترهاست که با کاراکتر تهی `\\0` تمام می‌شود و فضای آن باید برای تهی نیز رزرو شود.", "String Best Practices: کتابخانهٔ string.h توابع کپی، الحاق، مقایسه و جست‌وجو دارد، اما بخشی از آن‌ها مرز مقصد را نمی‌دانند.", "کاربرد عملی: می‌توانید رشته‌ها را با fgets بخوانید، با توابع امن پردازش کنید و از سرریز بافر جلوگیری نمایید."],
        "#include <stdio.h>\n#include <string.h>\n\nint main(void)\n{\n    char safe[16] = \"safe\";\n    printf(\"keep length in mind: %zu\\n\", strlen(safe));\n    return 0;\n}",
        "keep length in mind: 4",
        "از strcpy و strcat و gets استفاده نکنید؛ طول بافر را مدیریت کنید و در صورت پشتیبانی از snprintf کمک بگیرید.",
        "c");

})();
