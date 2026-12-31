(function () {
    const add = cGroup("25. File Handling");

    add(517,
        "File Handling Concepts",
        "در این درس «File Handling Concepts» را بررسی می‌کنیم؛ این درس کار با فایل‌های متنی و دودویی، حالت‌های دسترسی و پردازش ساختارمند را بررسی می‌کند.",
        ["File Handling Concepts: فایل باید در حالت مناسب (خواندن، نوشتن، الحاق، به‌روزرسانی) باز شود و حالت متنی/دودویی در ویندوز اهمیت دارد.", "File Handling Concepts: مکان‌نمای فایل با fseek/ftell مدیریت می‌شود و خواندن/نوشتن دودویی برای ساختارها و <<CSV>> به دقت نیاز دارد.", "کاربرد عملی: می‌توانید فایل متنی یا دودویی بسازید، رکوردها را بخوانید و داده‌های CSV را پردازش کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"File handling stores data beyond program lifetime.\\n\");\n    return 0;\n}",
        "File handling stores data beyond program lifetime.",
        "میانگین داده‌ها را با check خطا و بستن فایل همراه کنید و هرگز به طول خط ورودی نامحدود اعتماد نکنید.",
        "c");

    add(518,
        "Creating Files",
        "در این درس «Creating Files» را بررسی می‌کنیم؛ این درس کار با فایل‌های متنی و دودویی، حالت‌های دسترسی و پردازش ساختارمند را بررسی می‌کند.",
        ["Creating Files: فایل باید در حالت مناسب (خواندن، نوشتن، الحاق، به‌روزرسانی) باز شود و حالت متنی/دودویی در ویندوز اهمیت دارد.", "Creating Files: مکان‌نمای فایل با fseek/ftell مدیریت می‌شود و خواندن/نوشتن دودویی برای ساختارها و <<CSV>> به دقت نیاز دارد.", "کاربرد عملی: می‌توانید فایل متنی یا دودویی بسازید، رکوردها را بخوانید و داده‌های CSV را پردازش کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    FILE *fp = fopen(\"c_lesson518.txt\", \"w\");\n    if (!fp) return 1;\n    fputs(\"created\", fp);\n    fclose(fp);\n    printf(\"file created\\n\");\n    return 0;\n}",
        "file created",
        "میانگین داده‌ها را با check خطا و بستن فایل همراه کنید و هرگز به طول خط ورودی نامحدود اعتماد نکنید.",
        "c");

    add(519,
        "Opening Files",
        "در این درس «Opening Files» را بررسی می‌کنیم؛ این درس کار با فایل‌های متنی و دودویی، حالت‌های دسترسی و پردازش ساختارمند را بررسی می‌کند.",
        ["Opening Files: فایل باید در حالت مناسب (خواندن، نوشتن، الحاق، به‌روزرسانی) باز شود و حالت متنی/دودویی در ویندوز اهمیت دارد.", "Opening Files: مکان‌نمای فایل با fseek/ftell مدیریت می‌شود و خواندن/نوشتن دودویی برای ساختارها و <<CSV>> به دقت نیاز دارد.", "کاربرد عملی: می‌توانید فایل متنی یا دودویی بسازید، رکوردها را بخوانید و داده‌های CSV را پردازش کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    FILE *fp = fopen(\"c_lesson519.txt\", \"w\");\n    if (!fp) { perror(\"fopen\"); return 1; }\n    printf(\"opened for writing\\n\");\n    fclose(fp);\n    return 0;\n}",
        "opened for writing",
        "میانگین داده‌ها را با check خطا و بستن فایل همراه کنید و هرگز به طول خط ورودی نامحدود اعتماد نکنید.",
        "c");

    add(520,
        "Closing Files",
        "در این درس «Closing Files» را بررسی می‌کنیم؛ این درس کار با فایل‌های متنی و دودویی، حالت‌های دسترسی و پردازش ساختارمند را بررسی می‌کند.",
        ["Closing Files: فایل باید در حالت مناسب (خواندن، نوشتن، الحاق، به‌روزرسانی) باز شود و حالت متنی/دودویی در ویندوز اهمیت دارد.", "Closing Files: مکان‌نمای فایل با fseek/ftell مدیریت می‌شود و خواندن/نوشتن دودویی برای ساختارها و <<CSV>> به دقت نیاز دارد.", "کاربرد عملی: می‌توانید فایل متنی یا دودویی بسازید، رکوردها را بخوانید و داده‌های CSV را پردازش کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    FILE *fp = fopen(\"c_lesson520.txt\", \"w\");\n    if (!fp) return 1;\n    int closed = fclose(fp);\n    printf(\"close status: %d\\n\", closed);\n    return 0;\n}",
        "close status: 0",
        "میانگین داده‌ها را با check خطا و بستن فایل همراه کنید و هرگز به طول خط ورودی نامحدود اعتماد نکنید.",
        "c");

    add(521,
        "Reading Text Files",
        "در این درس «Reading Text Files» را بررسی می‌کنیم؛ این درس کار با فایل‌های متنی و دودویی، حالت‌های دسترسی و پردازش ساختارمند را بررسی می‌کند.",
        ["Reading Text Files: فایل باید در حالت مناسب (خواندن، نوشتن، الحاق، به‌روزرسانی) باز شود و حالت متنی/دودویی در ویندوز اهمیت دارد.", "Reading Text Files: مکان‌نمای فایل با fseek/ftell مدیریت می‌شود و خواندن/نوشتن دودویی برای ساختارها و <<CSV>> به دقت نیاز دارد.", "کاربرد عملی: می‌توانید فایل متنی یا دودویی بسازید، رکوردها را بخوانید و داده‌های CSV را پردازش کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    FILE *fp = fopen(\"c_lesson521.txt\", \"w\");\n    if (!fp) return 1;\n    fputs(\"line one\\nline two\\n\", fp);\n    fclose(fp);\n    fp = fopen(\"c_lesson521.txt\", \"r\");\n    char buf[32];\n    if (fp && fgets(buf, sizeof buf, fp)) printf(\"read: %s\", buf);\n    if (fp) fclose(fp);\n    return 0;\n}",
        "read: line one",
        "میانگین داده‌ها را با check خطا و بستن فایل همراه کنید و هرگز به طول خط ورودی نامحدود اعتماد نکنید.",
        "c");

    add(522,
        "Writing Text Files",
        "در این درس «Writing Text Files» را بررسی می‌کنیم؛ این درس کار با فایل‌های متنی و دودویی، حالت‌های دسترسی و پردازش ساختارمند را بررسی می‌کند.",
        ["Writing Text Files: فایل باید در حالت مناسب (خواندن، نوشتن، الحاق، به‌روزرسانی) باز شود و حالت متنی/دودویی در ویندوز اهمیت دارد.", "Writing Text Files: مکان‌نمای فایل با fseek/ftell مدیریت می‌شود و خواندن/نوشتن دودویی برای ساختارها و <<CSV>> به دقت نیاز دارد.", "کاربرد عملی: می‌توانید فایل متنی یا دودویی بسازید، رکوردها را بخوانید و داده‌های CSV را پردازش کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    FILE *fp = fopen(\"c_lesson522.txt\", \"w\");\n    if (!fp) return 1;\n    fprintf(fp, \"answer=%d\\n\", 42);\n    fclose(fp);\n    printf(\"text written\\n\");\n    return 0;\n}",
        "text written",
        "میانگین داده‌ها را با check خطا و بستن فایل همراه کنید و هرگز به طول خط ورودی نامحدود اعتماد نکنید.",
        "c");

    add(523,
        "Appending to Files",
        "در این درس «Appending to Files» را بررسی می‌کنیم؛ این درس کار با فایل‌های متنی و دودویی، حالت‌های دسترسی و پردازش ساختارمند را بررسی می‌کند.",
        ["Appending to Files: فایل باید در حالت مناسب (خواندن، نوشتن، الحاق، به‌روزرسانی) باز شود و حالت متنی/دودویی در ویندوز اهمیت دارد.", "Appending to Files: مکان‌نمای فایل با fseek/ftell مدیریت می‌شود و خواندن/نوشتن دودویی برای ساختارها و <<CSV>> به دقت نیاز دارد.", "کاربرد عملی: می‌توانید فایل متنی یا دودویی بسازید، رکوردها را بخوانید و داده‌های CSV را پردازش کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    FILE *fp = fopen(\"c_lesson523.txt\", \"a\");\n    if (!fp) return 1;\n    fputs(\"appended line\\n\", fp);\n    fclose(fp);\n    printf(\"append mode adds at end\\n\");\n    return 0;\n}",
        "append mode adds at end",
        "میانگین داده‌ها را با check خطا و بستن فایل همراه کنید و هرگز به طول خط ورودی نامحدود اعتماد نکنید.",
        "c");

    add(524,
        "Reading Binary Files",
        "در این درس «Reading Binary Files» را بررسی می‌کنیم؛ این درس کار با فایل‌های متنی و دودویی، حالت‌های دسترسی و پردازش ساختارمند را بررسی می‌کند.",
        ["Reading Binary Files: فایل باید در حالت مناسب (خواندن، نوشتن، الحاق، به‌روزرسانی) باز شود و حالت متنی/دودویی در ویندوز اهمیت دارد.", "Reading Binary Files: مکان‌نمای فایل با fseek/ftell مدیریت می‌شود و خواندن/نوشتن دودویی برای ساختارها و <<CSV>> به دقت نیاز دارد.", "کاربرد عملی: می‌توانید فایل متنی یا دودویی بسازید، رکوردها را بخوانید و داده‌های CSV را پردازش کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    unsigned char bytes[3] = {1, 2, 3};\n    FILE *fp = tmpfile();\n    if (!fp) return 1;\n    fwrite(bytes, 1, 3, fp);\n    rewind(fp);\n    unsigned char out[3];\n    if (fread(out, 1, 3, fp) == 3) printf(\"binary first=%u\\n\", out[0]);\n    fclose(fp);\n    return 0;\n}",
        "binary first=1",
        "میانگین داده‌ها را با check خطا و بستن فایل همراه کنید و هرگز به طول خط ورودی نامحدود اعتماد نکنید.",
        "c");

    add(525,
        "Writing Binary Files",
        "در این درس «Writing Binary Files» را بررسی می‌کنیم؛ این درس کار با فایل‌های متنی و دودویی، حالت‌های دسترسی و پردازش ساختارمند را بررسی می‌کند.",
        ["Writing Binary Files: فایل باید در حالت مناسب (خواندن، نوشتن، الحاق، به‌روزرسانی) باز شود و حالت متنی/دودویی در ویندوز اهمیت دارد.", "Writing Binary Files: مکان‌نمای فایل با fseek/ftell مدیریت می‌شود و خواندن/نوشتن دودویی برای ساختارها و <<CSV>> به دقت نیاز دارد.", "کاربرد عملی: می‌توانید فایل متنی یا دودویی بسازید، رکوردها را بخوانید و داده‌های CSV را پردازش کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    unsigned char payload[2] = {0xAB, 0xCD};\n    FILE *fp = tmpfile();\n    if (!fp) return 1;\n    size_t n = fwrite(payload, 1, 2, fp);\n    printf(\"binary bytes written: %zu\\n\", n);\n    fclose(fp);\n    return 0;\n}",
        "binary bytes written: 2",
        "میانگین داده‌ها را با check خطا و بستن فایل همراه کنید و هرگز به طول خط ورودی نامحدود اعتماد نکنید.",
        "c");

    add(526,
        "File Modes",
        "در این درس «File Modes» را بررسی می‌کنیم؛ این درس کار با فایل‌های متنی و دودویی، حالت‌های دسترسی و پردازش ساختارمند را بررسی می‌کند.",
        ["File Modes: فایل باید در حالت مناسب (خواندن، نوشتن، الحاق، به‌روزرسانی) باز شود و حالت متنی/دودویی در ویندوز اهمیت دارد.", "File Modes: مکان‌نمای فایل با fseek/ftell مدیریت می‌شود و خواندن/نوشتن دودویی برای ساختارها و <<CSV>> به دقت نیاز دارد.", "کاربرد عملی: می‌توانید فایل متنی یا دودویی بسازید، رکوردها را بخوانید و داده‌های CSV را پردازش کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    const char *modes = \"r, w, a, r+, w+, a+, rb, wb\";\n    printf(\"file modes: %s\\n\", modes);\n    return 0;\n}",
        "file modes: r, w, a, r+, w+, a+, rb, wb",
        "میانگین داده‌ها را با check خطا و بستن فایل همراه کنید و هرگز به طول خط ورودی نامحدود اعتماد نکنید.",
        "c");

    add(527,
        "Text Mode and Binary Mode",
        "در این درس «Text Mode and Binary Mode» را بررسی می‌کنیم؛ این درس کار با فایل‌های متنی و دودویی، حالت‌های دسترسی و پردازش ساختارمند را بررسی می‌کند.",
        ["Text Mode and Binary Mode: فایل باید در حالت مناسب (خواندن، نوشتن، الحاق، به‌روزرسانی) باز شود و حالت متنی/دودویی در ویندوز اهمیت دارد.", "Text Mode and Binary Mode: مکان‌نمای فایل با fseek/ftell مدیریت می‌شود و خواندن/نوشتن دودویی برای ساختارها و <<CSV>> به دقت نیاز دارد.", "کاربرد عملی: می‌توانید فایل متنی یا دودویی بسازید، رکوردها را بخوانید و داده‌های CSV را پردازش کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    FILE *fp = tmpfile();\n    if (!fp) return 1;\n    fputs(\"text mode vs binary mode matters on Windows\\n\", fp);\n    rewind(fp);\n    char line[64];\n    if (fgets(line, sizeof line, fp)) printf(\"%s\", line);\n    fclose(fp);\n    return 0;\n}",
        "text mode vs binary mode matters on Windows",
        "میانگین داده‌ها را با check خطا و بستن فایل همراه کنید و هرگز به طول خط ورودی نامحدود اعتماد نکنید.",
        "c");

    add(528,
        "Sequential File Access",
        "در این درس «Sequential File Access» را بررسی می‌کنیم؛ این درس کار با فایل‌های متنی و دودویی، حالت‌های دسترسی و پردازش ساختارمند را بررسی می‌کند.",
        ["Sequential File Access: فایل باید در حالت مناسب (خواندن، نوشتن، الحاق، به‌روزرسانی) باز شود و حالت متنی/دودویی در ویندوز اهمیت دارد.", "Sequential File Access: مکان‌نمای فایل با fseek/ftell مدیریت می‌شود و خواندن/نوشتن دودویی برای ساختارها و <<CSV>> به دقت نیاز دارد.", "کاربرد عملی: می‌توانید فایل متنی یا دودویی بسازید، رکوردها را بخوانید و داده‌های CSV را پردازش کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    FILE *fp = tmpfile();\n    if (!fp) return 1;\n    fputs(\"first\\nsecond\\n\", fp);\n    rewind(fp);\n    char line[16];\n    while (fgets(line, sizeof line, fp)) printf(\"sequential: %s\", line);\n    fclose(fp);\n    return 0;\n}",
        "sequential: first\nsequential: second",
        "میانگین داده‌ها را با check خطا و بستن فایل همراه کنید و هرگز به طول خط ورودی نامحدود اعتماد نکنید.",
        "c");

    add(529,
        "Random File Access",
        "در این درس «Random File Access» را بررسی می‌کنیم؛ این درس کار با فایل‌های متنی و دودویی، حالت‌های دسترسی و پردازش ساختارمند را بررسی می‌کند.",
        ["Random File Access: فایل باید در حالت مناسب (خواندن، نوشتن، الحاق، به‌روزرسانی) باز شود و حالت متنی/دودویی در ویندوز اهمیت دارد.", "Random File Access: مکان‌نمای فایل با fseek/ftell مدیریت می‌شود و خواندن/نوشتن دودویی برای ساختارها و <<CSV>> به دقت نیاز دارد.", "کاربرد عملی: می‌توانید فایل متنی یا دودویی بسازید، رکوردها را بخوانید و داده‌های CSV را پردازش کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    FILE *fp = tmpfile();\n    if (!fp) return 1;\n    fputs(\"abcdef\", fp);\n    if (fseek(fp, 3, SEEK_SET) == 0) printf(\"random access: %c\\n\", fgetc(fp));\n    fclose(fp);\n    return 0;\n}",
        "random access: d",
        "میانگین داده‌ها را با check خطا و بستن فایل همراه کنید و هرگز به طول خط ورودی نامحدود اعتماد نکنید.",
        "c");

    add(530,
        "File Position Indicators",
        "در این درس «File Position Indicators» را بررسی می‌کنیم؛ این درس کار با فایل‌های متنی و دودویی، حالت‌های دسترسی و پردازش ساختارمند را بررسی می‌کند.",
        ["File Position Indicators: فایل باید در حالت مناسب (خواندن، نوشتن، الحاق، به‌روزرسانی) باز شود و حالت متنی/دودویی در ویندوز اهمیت دارد.", "File Position Indicators: مکان‌نمای فایل با fseek/ftell مدیریت می‌شود و خواندن/نوشتن دودویی برای ساختارها و <<CSV>> به دقت نیاز دارد.", "کاربرد عملی: می‌توانید فایل متنی یا دودویی بسازید، رکوردها را بخوانید و داده‌های CSV را پردازش کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    FILE *fp = tmpfile();\n    if (!fp) return 1;\n    fputs(\"12345\", fp);\n    long pos = ftell(fp);\n    printf(\"position indicator: %ld\\n\", pos);\n    fclose(fp);\n    return 0;\n}",
        "position indicator: 5",
        "میانگین داده‌ها را با check خطا و بستن فایل همراه کنید و هرگز به طول خط ورودی نامحدود اعتماد نکنید.",
        "c");

    add(531,
        "End-of-File Handling",
        "در این درس «End-of-File Handling» را بررسی می‌کنیم؛ این درس کار با فایل‌های متنی و دودویی، حالت‌های دسترسی و پردازش ساختارمند را بررسی می‌کند.",
        ["End-of-File Handling: فایل باید در حالت مناسب (خواندن، نوشتن، الحاق، به‌روزرسانی) باز شود و حالت متنی/دودویی در ویندوز اهمیت دارد.", "End-of-File Handling: مکان‌نمای فایل با fseek/ftell مدیریت می‌شود و خواندن/نوشتن دودویی برای ساختارها و <<CSV>> به دقت نیاز دارد.", "کاربرد عملی: می‌توانید فایل متنی یا دودویی بسازید، رکوردها را بخوانید و داده‌های CSV را پردازش کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    FILE *fp = tmpfile();\n    if (!fp) return 1;\n    int ch;\n    while ((ch = fgetc(fp)) != EOF) { }\n    printf(\"end-of-file flag: %d\\n\", feof(fp));\n    fclose(fp);\n    return 0;\n}",
        "end-of-file flag: 1",
        "میانگین داده‌ها را با check خطا و بستن فایل همراه کنید و هرگز به طول خط ورودی نامحدود اعتماد نکنید.",
        "c");

    add(532,
        "File Error Handling",
        "در این درس «File Error Handling» را بررسی می‌کنیم؛ این درس کار با فایل‌های متنی و دودویی، حالت‌های دسترسی و پردازش ساختارمند را بررسی می‌کند.",
        ["File Error Handling: فایل باید در حالت مناسب (خواندن، نوشتن، الحاق، به‌روزرسانی) باز شود و حالت متنی/دودویی در ویندوز اهمیت دارد.", "File Error Handling: مکان‌نمای فایل با fseek/ftell مدیریت می‌شود و خواندن/نوشتن دودویی برای ساختارها و <<CSV>> به دقت نیاز دارد.", "کاربرد عملی: می‌توانید فایل متنی یا دودویی بسازید، رکوردها را بخوانید و داده‌های CSV را پردازش کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    FILE *fp = fopen(\"missing_c_532.txt\", \"r\");\n    if (!fp) {\n        fprintf(stderr, \"file could not be opened\\n\");\n    }\n    printf(\"error handling checked fopen result\\n\");\n    return 0;\n}",
        "file could not be opened\nerror handling checked fopen result",
        "میانگین داده‌ها را با check خطا و بستن فایل همراه کنید و هرگز به طول خط ورودی نامحدود اعتماد نکنید.",
        "c");

    add(533,
        "Checking File Operations",
        "در این درس «Checking File Operations» را بررسی می‌کنیم؛ این درس کار با فایل‌های متنی و دودویی، حالت‌های دسترسی و پردازش ساختارمند را بررسی می‌کند.",
        ["Checking File Operations: فایل باید در حالت مناسب (خواندن، نوشتن، الحاق، به‌روزرسانی) باز شود و حالت متنی/دودویی در ویندوز اهمیت دارد.", "Checking File Operations: مکان‌نمای فایل با fseek/ftell مدیریت می‌شود و خواندن/نوشتن دودویی برای ساختارها و <<CSV>> به دقت نیاز دارد.", "کاربرد عملی: می‌توانید فایل متنی یا دودویی بسازید، رکوردها را بخوانید و داده‌های CSV را پردازش کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    FILE *fp = fopen(\"c_lesson533.txt\", \"w\");\n    if (!fp) return 1;\n    int rc = fclose(fp);\n    printf(\"operation checked: %s\\n\", rc == 0 ? \"success\" : \"failure\");\n    return 0;\n}",
        "operation checked: success",
        "میانگین داده‌ها را با check خطا و بستن فایل همراه کنید و هرگز به طول خط ورودی نامحدود اعتماد نکنید.",
        "c");

    add(534,
        "Working with CSV Files",
        "در این درس «Working with CSV Files» را بررسی می‌کنیم؛ این درس کار با فایل‌های متنی و دودویی، حالت‌های دسترسی و پردازش ساختارمند را بررسی می‌کند.",
        ["Working with CSV Files: فایل باید در حالت مناسب (خواندن، نوشتن، الحاق، به‌روزرسانی) باز شود و حالت متنی/دودویی در ویندوز اهمیت دارد.", "Working with CSV Files: مکان‌نمای فایل با fseek/ftell مدیریت می‌شود و خواندن/نوشتن دودویی برای ساختارها و <<CSV>> به دقت نیاز دارد.", "کاربرد عملی: می‌توانید فایل متنی یا دودویی بسازید، رکوردها را بخوانید و داده‌های CSV را پردازش کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    FILE *fp = tmpfile();\n    if (!fp) return 1;\n    fputs(\"name,score\\nAli,90\\nSara,85\\n\", fp);\n    rewind(fp);\n    char line[64];\n    while (fgets(line, sizeof line, fp)) {\n        char name[32]; int score;\n        if (sscanf(line, \"%31[^,],%d\", name, &score) == 2) printf(\"%s:%d \", name, score);\n    }\n    printf(\"\\n\");\n    fclose(fp);\n    return 0;\n}",
        "Ali:90 Sara:85",
        "میانگین داده‌ها را با check خطا و بستن فایل همراه کنید و هرگز به طول خط ورودی نامحدود اعتماد نکنید.",
        "c");

    add(535,
        "Working with Structured Binary Data",
        "در این درس «Working with Structured Binary Data» را بررسی می‌کنیم؛ این درس کار با فایل‌های متنی و دودویی، حالت‌های دسترسی و پردازش ساختارمند را بررسی می‌کند.",
        ["Working with Structured Binary Data: فایل باید در حالت مناسب (خواندن، نوشتن، الحاق، به‌روزرسانی) باز شود و حالت متنی/دودویی در ویندوز اهمیت دارد.", "Working with Structured Binary Data: مکان‌نمای فایل با fseek/ftell مدیریت می‌شود و خواندن/نوشتن دودویی برای ساختارها و <<CSV>> به دقت نیاز دارد.", "کاربرد عملی: می‌توانید فایل متنی یا دودویی بسازید، رکوردها را بخوانید و داده‌های CSV را پردازش کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    typedef struct { int id; double value; } Record;\n    Record out = {7, 3.5}, in = {0, 0};\n    FILE *fp = tmpfile();\n    if (!fp) return 1;\n    fwrite(&out, sizeof out, 1, fp);\n    rewind(fp);\n    if (fread(&in, sizeof in, 1, fp) == 1) printf(\"record %d %.1f\\n\", in.id, in.value);\n    fclose(fp);\n    return 0;\n}",
        "record 7 3.5",
        "میانگین داده‌ها را با check خطا و بستن فایل همراه کنید و هرگز به طول خط ورودی نامحدود اعتماد نکنید.",
        "c");

    add(536,
        "Safe File Handling",
        "در این درس «Safe File Handling» را بررسی می‌کنیم؛ این درس کار با فایل‌های متنی و دودویی، حالت‌های دسترسی و پردازش ساختارمند را بررسی می‌کند.",
        ["Safe File Handling: فایل باید در حالت مناسب (خواندن، نوشتن، الحاق، به‌روزرسانی) باز شود و حالت متنی/دودویی در ویندوز اهمیت دارد.", "Safe File Handling: مکان‌نمای فایل با fseek/ftell مدیریت می‌شود و خواندن/نوشتن دودویی برای ساختارها و <<CSV>> به دقت نیاز دارد.", "کاربرد عملی: می‌توانید فایل متنی یا دودویی بسازید، رکوردها را بخوانید و داده‌های CSV را پردازش کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    FILE *fp = fopen(\"c_lesson536.txt\", \"w\");\n    if (!fp) return 1;\n    if (fputs(\"safe write\", fp) != EOF) printf(\"checked write and close\\n\");\n    fclose(fp);\n    return 0;\n}",
        "checked write and close",
        "میانگین داده‌ها را با check خطا و بستن فایل همراه کنید و هرگز به طول خط ورودی نامحدود اعتماد نکنید.",
        "c");

})();
