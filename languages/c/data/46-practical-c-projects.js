(function () {
    const add = cGroup("46. Practical C Projects");

    add(929,
        "Basic Calculator",
        "در این درس «Basic Calculator» را بررسی می‌کنیم؛ این درس پروژه‌های عملی C را از برنامه‌های ساده تا پروژه‌های ماژولار چندفایلی پوشش می‌دهد.",
        ["Basic Calculator: پروژه‌های واقعی ترکیبی از ساختار داده، فایل، ورودی امن، مدیریت خطا و طراحی ماژولار هستند.", "Basic Calculator: ساخت گام‌به‌گام، تست هر بخش و جداسازی رابط از پیاده‌سازی کیفیت پروژه را بالا می‌برد.", "کاربرد عملی: می‌توانید یک پروژهٔ کامل C را طراحی، پیاده‌سازی، آزمایش و مستند کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    double a = 12.0, b = 4.0;\n    printf(\"calculator: %.1f + %.1f = %.1f\\n\", a, b, a + b);\n    return 0;\n}",
        "calculator: 12.0 + 4.0 = 16.0",
        "هر پروژه را با نسخهٔ حداقلی قابل‌اجرا شروع کنید و سپس قابلیت‌ها را یکی‌یکی اضافه و تست کنید.",
        "c");

    add(930,
        "Unit Converter",
        "در این درس «Unit Converter» را بررسی می‌کنیم؛ این درس پروژه‌های عملی C را از برنامه‌های ساده تا پروژه‌های ماژولار چندفایلی پوشش می‌دهد.",
        ["Unit Converter: پروژه‌های واقعی ترکیبی از ساختار داده، فایل، ورودی امن، مدیریت خطا و طراحی ماژولار هستند.", "Unit Converter: ساخت گام‌به‌گام، تست هر بخش و جداسازی رابط از پیاده‌سازی کیفیت پروژه را بالا می‌برد.", "کاربرد عملی: می‌توانید یک پروژهٔ کامل C را طراحی، پیاده‌سازی، آزمایش و مستند کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    double km = 5.0;\n    printf(\"converter: %.1f km = %.1f miles\\n\", km, km * 0.621371);\n    return 0;\n}",
        "converter: 5.0 km = 3.1 miles",
        "هر پروژه را با نسخهٔ حداقلی قابل‌اجرا شروع کنید و سپس قابلیت‌ها را یکی‌یکی اضافه و تست کنید.",
        "c");

    add(931,
        "Number Guessing Game",
        "در این درس «Number Guessing Game» را بررسی می‌کنیم؛ این درس پروژه‌های عملی C را از برنامه‌های ساده تا پروژه‌های ماژولار چندفایلی پوشش می‌دهد.",
        ["Number Guessing Game: پروژه‌های واقعی ترکیبی از ساختار داده، فایل، ورودی امن، مدیریت خطا و طراحی ماژولار هستند.", "Number Guessing Game: ساخت گام‌به‌گام، تست هر بخش و جداسازی رابط از پیاده‌سازی کیفیت پروژه را بالا می‌برد.", "کاربرد عملی: می‌توانید یک پروژهٔ کامل C را طراحی، پیاده‌سازی، آزمایش و مستند کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int secret = 7, guess = 7;\n    printf(\"guessing game: %s\\n\", guess == secret ? \"correct\" : \"try again\");\n    return 0;\n}",
        "guessing game: correct",
        "هر پروژه را با نسخهٔ حداقلی قابل‌اجرا شروع کنید و سپس قابلیت‌ها را یکی‌یکی اضافه و تست کنید.",
        "c");

    add(932,
        "Student Management System",
        "در این درس «Student Management System» را بررسی می‌کنیم؛ این درس پروژه‌های عملی C را از برنامه‌های ساده تا پروژه‌های ماژولار چندفایلی پوشش می‌دهد.",
        ["Student Management System: پروژه‌های واقعی ترکیبی از ساختار داده، فایل، ورودی امن، مدیریت خطا و طراحی ماژولار هستند.", "Student Management System: ساخت گام‌به‌گام، تست هر بخش و جداسازی رابط از پیاده‌سازی کیفیت پروژه را بالا می‌برد.", "کاربرد عملی: می‌توانید یک پروژهٔ کامل C را طراحی، پیاده‌سازی، آزمایش و مستند کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    struct Student { int id; char name[16]; int grade; };\n    struct Student s = {1, \"Ali\", 18};\n    printf(\"student %d %s grade=%d\\n\", s.id, s.name, s.grade);\n    return 0;\n}",
        "student 1 Ali grade=18",
        "هر پروژه را با نسخهٔ حداقلی قابل‌اجرا شروع کنید و سپس قابلیت‌ها را یکی‌یکی اضافه و تست کنید.",
        "c");

    add(933,
        "Contact Management System",
        "در این درس «Contact Management System» را بررسی می‌کنیم؛ این درس پروژه‌های عملی C را از برنامه‌های ساده تا پروژه‌های ماژولار چندفایلی پوشش می‌دهد.",
        ["Contact Management System: پروژه‌های واقعی ترکیبی از ساختار داده، فایل، ورودی امن، مدیریت خطا و طراحی ماژولار هستند.", "Contact Management System: ساخت گام‌به‌گام، تست هر بخش و جداسازی رابط از پیاده‌سازی کیفیت پروژه را بالا می‌برد.", "کاربرد عملی: می‌توانید یک پروژهٔ کامل C را طراحی، پیاده‌سازی، آزمایش و مستند کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    char name[16] = \"Sara\", phone[16] = \"555-0100\";\n    printf(\"contact %s: %s\\n\", name, phone);\n    return 0;\n}",
        "contact Sara: 555-0100",
        "هر پروژه را با نسخهٔ حداقلی قابل‌اجرا شروع کنید و سپس قابلیت‌ها را یکی‌یکی اضافه و تست کنید.",
        "c");

    add(934,
        "Bank Account Management System",
        "در این درس «Bank Account Management System» را بررسی می‌کنیم؛ این درس پروژه‌های عملی C را از برنامه‌های ساده تا پروژه‌های ماژولار چندفایلی پوشش می‌دهد.",
        ["Bank Account Management System: پروژه‌های واقعی ترکیبی از ساختار داده، فایل، ورودی امن، مدیریت خطا و طراحی ماژولار هستند.", "Bank Account Management System: ساخت گام‌به‌گام، تست هر بخش و جداسازی رابط از پیاده‌سازی کیفیت پروژه را بالا می‌برد.", "کاربرد عملی: می‌توانید یک پروژهٔ کامل C را طراحی، پیاده‌سازی، آزمایش و مستند کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    double balance = 1000.0, withdraw = 250.0;\n    if (withdraw <= balance) balance -= withdraw;\n    printf(\"bank balance: %.1f\\n\", balance);\n    return 0;\n}",
        "bank balance: 750.0",
        "هر پروژه را با نسخهٔ حداقلی قابل‌اجرا شروع کنید و سپس قابلیت‌ها را یکی‌یکی اضافه و تست کنید.",
        "c");

    add(935,
        "Library Management System",
        "در این درس «Library Management System» را بررسی می‌کنیم؛ این درس پروژه‌های عملی C را از برنامه‌های ساده تا پروژه‌های ماژولار چندفایلی پوشش می‌دهد.",
        ["Library Management System: پروژه‌های واقعی ترکیبی از ساختار داده، فایل، ورودی امن، مدیریت خطا و طراحی ماژولار هستند.", "Library Management System: ساخت گام‌به‌گام، تست هر بخش و جداسازی رابط از پیاده‌سازی کیفیت پروژه را بالا می‌برد.", "کاربرد عملی: می‌توانید یک پروژهٔ کامل C را طراحی، پیاده‌سازی، آزمایش و مستند کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    const char *book = \"C Programming\";\n    int available = 1;\n    printf(\"library book: %s, %s\\n\", book, available ? \"available\" : \"borrowed\");\n    return 0;\n}",
        "library book: C Programming, available",
        "هر پروژه را با نسخهٔ حداقلی قابل‌اجرا شروع کنید و سپس قابلیت‌ها را یکی‌یکی اضافه و تست کنید.",
        "c");

    add(936,
        "Inventory Management System",
        "در این درس «Inventory Management System» را بررسی می‌کنیم؛ این درس پروژه‌های عملی C را از برنامه‌های ساده تا پروژه‌های ماژولار چندفایلی پوشش می‌دهد.",
        ["Inventory Management System: پروژه‌های واقعی ترکیبی از ساختار داده، فایل، ورودی امن، مدیریت خطا و طراحی ماژولار هستند.", "Inventory Management System: ساخت گام‌به‌گام، تست هر بخش و جداسازی رابط از پیاده‌سازی کیفیت پروژه را بالا می‌برد.", "کاربرد عملی: می‌توانید یک پروژهٔ کامل C را طراحی، پیاده‌سازی، آزمایش و مستند کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int stock = 20, sold = 3;\n    stock -= sold;\n    printf(\"inventory remaining: %d\\n\", stock);\n    return 0;\n}",
        "inventory remaining: 17",
        "هر پروژه را با نسخهٔ حداقلی قابل‌اجرا شروع کنید و سپس قابلیت‌ها را یکی‌یکی اضافه و تست کنید.",
        "c");

    add(937,
        "File-Based Notes Application",
        "در این درس «File-Based Notes Application» را بررسی می‌کنیم؛ این درس پروژه‌های عملی C را از برنامه‌های ساده تا پروژه‌های ماژولار چندفایلی پوشش می‌دهد.",
        ["File-Based Notes Application: پروژه‌های واقعی ترکیبی از ساختار داده، فایل، ورودی امن، مدیریت خطا و طراحی ماژولار هستند.", "File-Based Notes Application: ساخت گام‌به‌گام، تست هر بخش و جداسازی رابط از پیاده‌سازی کیفیت پروژه را بالا می‌برد.", "کاربرد عملی: می‌توانید یک پروژهٔ کامل C را طراحی، پیاده‌سازی، آزمایش و مستند کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    FILE *fp = tmpfile();\n    if (!fp) return 1;\n    fputs(\"note one\\n\", fp);\n    rewind(fp);\n    char line[32];\n    if (fgets(line, sizeof line, fp)) printf(\"note app: %s\", line);\n    fclose(fp);\n    return 0;\n}",
        "note app: note one",
        "هر پروژه را با نسخهٔ حداقلی قابل‌اجرا شروع کنید و سپس قابلیت‌ها را یکی‌یکی اضافه و تست کنید.",
        "c");

    add(938,
        "Text File Analyzer",
        "در این درس «Text File Analyzer» را بررسی می‌کنیم؛ این درس پروژه‌های عملی C را از برنامه‌های ساده تا پروژه‌های ماژولار چندفایلی پوشش می‌دهد.",
        ["Text File Analyzer: پروژه‌های واقعی ترکیبی از ساختار داده، فایل، ورودی امن، مدیریت خطا و طراحی ماژولار هستند.", "Text File Analyzer: ساخت گام‌به‌گام، تست هر بخش و جداسازی رابط از پیاده‌سازی کیفیت پروژه را بالا می‌برد.", "کاربرد عملی: می‌توانید یک پروژهٔ کامل C را طراحی، پیاده‌سازی، آزمایش و مستند کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    const char *text = \"one two three\";\n    int words = 1;\n    for (const char *p = text; *p; p++) if (*p == ' ') words++;\n    printf(\"text analyzer words=%d\\n\", words);\n    return 0;\n}",
        "text analyzer words=3",
        "هر پروژه را با نسخهٔ حداقلی قابل‌اجرا شروع کنید و سپس قابلیت‌ها را یکی‌یکی اضافه و تست کنید.",
        "c");

    add(939,
        "Command-Line Todo Application",
        "در این درس «Command-Line Todo Application» را بررسی می‌کنیم؛ این درس پروژه‌های عملی C را از برنامه‌های ساده تا پروژه‌های ماژولار چندفایلی پوشش می‌دهد.",
        ["Command-Line Todo Application: پروژه‌های واقعی ترکیبی از ساختار داده، فایل، ورودی امن، مدیریت خطا و طراحی ماژولار هستند.", "Command-Line Todo Application: ساخت گام‌به‌گام، تست هر بخش و جداسازی رابط از پیاده‌سازی کیفیت پروژه را بالا می‌برد.", "کاربرد عملی: می‌توانید یک پروژهٔ کامل C را طراحی، پیاده‌سازی، آزمایش و مستند کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    const char *todos[2] = {\"learn C\", \"build project\"};\n    for (int i = 0; i < 2; i++) printf(\"%d. %s\\n\", i + 1, todos[i]);\n    return 0;\n}",
        "1. learn C\n2. build project",
        "هر پروژه را با نسخهٔ حداقلی قابل‌اجرا شروع کنید و سپس قابلیت‌ها را یکی‌یکی اضافه و تست کنید.",
        "c");

    add(940,
        "CSV Data Processor",
        "در این درس «CSV Data Processor» را بررسی می‌کنیم؛ این درس پروژه‌های عملی C را از برنامه‌های ساده تا پروژه‌های ماژولار چندفایلی پوشش می‌دهد.",
        ["CSV Data Processor: پروژه‌های واقعی ترکیبی از ساختار داده، فایل، ورودی امن، مدیریت خطا و طراحی ماژولار هستند.", "CSV Data Processor: ساخت گام‌به‌گام، تست هر بخش و جداسازی رابط از پیاده‌سازی کیفیت پروژه را بالا می‌برد.", "کاربرد عملی: می‌توانید یک پروژهٔ کامل C را طراحی، پیاده‌سازی، آزمایش و مستند کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    const char *row = \"Ali,90\";\n    char name[16]; int score = 0;\n    if (sscanf(row, \"%15[^,],%d\", name, &score) == 2) printf(\"csv processor: %s=%d\\n\", name, score);\n    return 0;\n}",
        "csv processor: Ali=90",
        "هر پروژه را با نسخهٔ حداقلی قابل‌اجرا شروع کنید و سپس قابلیت‌ها را یکی‌یکی اضافه و تست کنید.",
        "c");

    add(941,
        "Mini Shell",
        "در این درس «Mini Shell» را بررسی می‌کنیم؛ این درس پروژه‌های عملی C را از برنامه‌های ساده تا پروژه‌های ماژولار چندفایلی پوشش می‌دهد.",
        ["Mini Shell: پروژه‌های واقعی ترکیبی از ساختار داده، فایل، ورودی امن، مدیریت خطا و طراحی ماژولار هستند.", "Mini Shell: ساخت گام‌به‌گام، تست هر بخش و جداسازی رابط از پیاده‌سازی کیفیت پروژه را بالا می‌برد.", "کاربرد عملی: می‌توانید یک پروژهٔ کامل C را طراحی، پیاده‌سازی، آزمایش و مستند کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"mini shell parses commands and launches processes\\n\");\n    return 0;\n}",
        "mini shell parses commands and launches processes",
        "هر پروژه را با نسخهٔ حداقلی قابل‌اجرا شروع کنید و سپس قابلیت‌ها را یکی‌یکی اضافه و تست کنید.",
        "c");

    add(942,
        "Terminal-Based Tic-Tac-Toe",
        "در این درس «Terminal-Based Tic-Tac-Toe» را بررسی می‌کنیم؛ این درس پروژه‌های عملی C را از برنامه‌های ساده تا پروژه‌های ماژولار چندفایلی پوشش می‌دهد.",
        ["Terminal-Based Tic-Tac-Toe: پروژه‌های واقعی ترکیبی از ساختار داده، فایل، ورودی امن، مدیریت خطا و طراحی ماژولار هستند.", "Terminal-Based Tic-Tac-Toe: ساخت گام‌به‌گام، تست هر بخش و جداسازی رابط از پیاده‌سازی کیفیت پروژه را بالا می‌برد.", "کاربرد عملی: می‌توانید یک پروژهٔ کامل C را طراحی، پیاده‌سازی، آزمایش و مستند کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    char board[9] = {'X','O',' ',' ','X',' ','O',' ','X'};\n    printf(\"tic-tac-toe center: %c\\n\", board[4]);\n    return 0;\n}",
        "tic-tac-toe center: X",
        "هر پروژه را با نسخهٔ حداقلی قابل‌اجرا شروع کنید و سپس قابلیت‌ها را یکی‌یکی اضافه و تست کنید.",
        "c");

    add(943,
        "Snake Game",
        "در این درس «Snake Game» را بررسی می‌کنیم؛ این درس پروژه‌های عملی C را از برنامه‌های ساده تا پروژه‌های ماژولار چندفایلی پوشش می‌دهد.",
        ["Snake Game: پروژه‌های واقعی ترکیبی از ساختار داده، فایل، ورودی امن، مدیریت خطا و طراحی ماژولار هستند.", "Snake Game: ساخت گام‌به‌گام، تست هر بخش و جداسازی رابط از پیاده‌سازی کیفیت پروژه را بالا می‌برد.", "کاربرد عملی: می‌توانید یک پروژهٔ کامل C را طراحی، پیاده‌سازی، آزمایش و مستند کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int snake_len = 3;\n    printf(\"snake game initial length: %d\\n\", snake_len);\n    return 0;\n}",
        "snake game initial length: 3",
        "هر پروژه را با نسخهٔ حداقلی قابل‌اجرا شروع کنید و سپس قابلیت‌ها را یکی‌یکی اضافه و تست کنید.",
        "c");

    add(944,
        "Linked List Manager",
        "در این درس «Linked List Manager» را بررسی می‌کنیم؛ این درس پروژه‌های عملی C را از برنامه‌های ساده تا پروژه‌های ماژولار چندفایلی پوشش می‌دهد.",
        ["Linked List Manager: پروژه‌های واقعی ترکیبی از ساختار داده، فایل، ورودی امن، مدیریت خطا و طراحی ماژولار هستند.", "Linked List Manager: ساخت گام‌به‌گام، تست هر بخش و جداسازی رابط از پیاده‌سازی کیفیت پروژه را بالا می‌برد.", "کاربرد عملی: می‌توانید یک پروژهٔ کامل C را طراحی، پیاده‌سازی، آزمایش و مستند کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    struct Node { int value; struct Node *next; };\n    struct Node b = {2, NULL}, a = {1, &b};\n    printf(\"linked list manager: %d %d\\n\", a.value, a.next->value);\n    return 0;\n}",
        "linked list manager: 1 2",
        "هر پروژه را با نسخهٔ حداقلی قابل‌اجرا شروع کنید و سپس قابلیت‌ها را یکی‌یکی اضافه و تست کنید.",
        "c");

    add(945,
        "Hash Table Dictionary",
        "در این درس «Hash Table Dictionary» را بررسی می‌کنیم؛ این درس پروژه‌های عملی C را از برنامه‌های ساده تا پروژه‌های ماژولار چندفایلی پوشش می‌دهد.",
        ["Hash Table Dictionary: پروژه‌های واقعی ترکیبی از ساختار داده، فایل، ورودی امن، مدیریت خطا و طراحی ماژولار هستند.", "Hash Table Dictionary: ساخت گام‌به‌گام، تست هر بخش و جداسازی رابط از پیاده‌سازی کیفیت پروژه را بالا می‌برد.", "کاربرد عملی: می‌توانید یک پروژهٔ کامل C را طراحی، پیاده‌سازی، آزمایش و مستند کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    typedef struct Entry { const char *key; const char *value; } Entry;\n    Entry dict[2] = {{\"one\", \"1\"}, {\"two\", \"2\"}};\n    printf(\"dictionary %s=%s\\n\", dict[1].key, dict[1].value);\n    return 0;\n}",
        "dictionary two=2",
        "هر پروژه را با نسخهٔ حداقلی قابل‌اجرا شروع کنید و سپس قابلیت‌ها را یکی‌یکی اضافه و تست کنید.",
        "c");

    add(946,
        "Log Parser",
        "در این درس «Log Parser» را بررسی می‌کنیم؛ این درس پروژه‌های عملی C را از برنامه‌های ساده تا پروژه‌های ماژولار چندفایلی پوشش می‌دهد.",
        ["Log Parser: پروژه‌های واقعی ترکیبی از ساختار داده، فایل، ورودی امن، مدیریت خطا و طراحی ماژولار هستند.", "Log Parser: ساخت گام‌به‌گام، تست هر بخش و جداسازی رابط از پیاده‌سازی کیفیت پروژه را بالا می‌برد.", "کاربرد عملی: می‌توانید یک پروژهٔ کامل C را طراحی، پیاده‌سازی، آزمایش و مستند کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    const char *log = \"INFO ok\";\n    printf(\"log parser level: %.4s\\n\", log);\n    return 0;\n}",
        "log parser level: INFO",
        "هر پروژه را با نسخهٔ حداقلی قابل‌اجرا شروع کنید و سپس قابلیت‌ها را یکی‌یکی اضافه و تست کنید.",
        "c");

    add(947,
        "Simple HTTP Client",
        "در این درس «Simple HTTP Client» را بررسی می‌کنیم؛ این درس پروژه‌های عملی C را از برنامه‌های ساده تا پروژه‌های ماژولار چندفایلی پوشش می‌دهد.",
        ["Simple HTTP Client: پروژه‌های واقعی ترکیبی از ساختار داده، فایل، ورودی امن، مدیریت خطا و طراحی ماژولار هستند.", "Simple HTTP Client: ساخت گام‌به‌گام، تست هر بخش و جداسازی رابط از پیاده‌سازی کیفیت پروژه را بالا می‌برد.", "کاربرد عملی: می‌توانید یک پروژهٔ کامل C را طراحی، پیاده‌سازی، آزمایش و مستند کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"HTTP client sends a request and parses the response\\n\");\n    return 0;\n}",
        "HTTP client sends a request and parses the response",
        "هر پروژه را با نسخهٔ حداقلی قابل‌اجرا شروع کنید و سپس قابلیت‌ها را یکی‌یکی اضافه و تست کنید.",
        "c");

    add(948,
        "Multithreaded File Processor",
        "در این درس «Multithreaded File Processor» را بررسی می‌کنیم؛ این درس پروژه‌های عملی C را از برنامه‌های ساده تا پروژه‌های ماژولار چندفایلی پوشش می‌دهد.",
        ["Multithreaded File Processor: پروژه‌های واقعی ترکیبی از ساختار داده، فایل، ورودی امن، مدیریت خطا و طراحی ماژولار هستند.", "Multithreaded File Processor: ساخت گام‌به‌گام، تست هر بخش و جداسازی رابط از پیاده‌سازی کیفیت پروژه را بالا می‌برد.", "کاربرد عملی: می‌توانید یک پروژهٔ کامل C را طراحی، پیاده‌سازی، آزمایش و مستند کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"Multithreaded file processor partitions files across workers\\n\");\n    return 0;\n}",
        "Multithreaded file processor partitions files across workers",
        "هر پروژه را با نسخهٔ حداقلی قابل‌اجرا شروع کنید و سپس قابلیت‌ها را یکی‌یکی اضافه و تست کنید.",
        "c");

    add(949,
        "Reusable C Library",
        "در این درس «Reusable C Library» را بررسی می‌کنیم؛ این درس پروژه‌های عملی C را از برنامه‌های ساده تا پروژه‌های ماژولار چندفایلی پوشش می‌دهد.",
        ["Reusable C Library: پروژه‌های واقعی ترکیبی از ساختار داده، فایل، ورودی امن، مدیریت خطا و طراحی ماژولار هستند.", "Reusable C Library: ساخت گام‌به‌گام، تست هر بخش و جداسازی رابط از پیاده‌سازی کیفیت پروژه را بالا می‌برد.", "کاربرد عملی: می‌توانید یک پروژهٔ کامل C را طراحی، پیاده‌سازی، آزمایش و مستند کنید."],
        "#include <stdio.h>\n\nint library_add(int a, int b) { return a + b; }\n\nint main(void)\n{\n    printf(\"reusable library call: %d\\n\", library_add(4, 5));\n    return 0;\n}",
        "reusable library call: 9",
        "هر پروژه را با نسخهٔ حداقلی قابل‌اجرا شروع کنید و سپس قابلیت‌ها را یکی‌یکی اضافه و تست کنید.",
        "c");

    add(950,
        "Complete Modular C Application",
        "در این درس «Complete Modular C Application» را بررسی می‌کنیم؛ این درس پروژه‌های عملی C را از برنامه‌های ساده تا پروژه‌های ماژولار چندفایلی پوشش می‌دهد.",
        ["Complete Modular C Application: پروژه‌های واقعی ترکیبی از ساختار داده، فایل، ورودی امن، مدیریت خطا و طراحی ماژولار هستند.", "Complete Modular C Application: ساخت گام‌به‌گام، تست هر بخش و جداسازی رابط از پیاده‌سازی کیفیت پروژه را بالا می‌برد.", "کاربرد عملی: می‌توانید یک پروژهٔ کامل C را طراحی، پیاده‌سازی، آزمایش و مستند کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"Modular application separates ui, storage, and core logic\\n\");\n    return 0;\n}",
        "Modular application separates ui, storage, and core logic",
        "هر پروژه را با نسخهٔ حداقلی قابل‌اجرا شروع کنید و سپس قابلیت‌ها را یکی‌یکی اضافه و تست کنید.",
        "c");

})();
