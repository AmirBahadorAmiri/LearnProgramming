(function () {
    const add = cGroup("18. Structures");

    add(354,
        "Introduction to Structures",
        "در این درس «Introduction to Structures» را بررسی می‌کنیم؛ این درس ساختارها، اعضا، مقداردهی، اشاره‌گر به ساختار و چیدمان حافظه را بررسی می‌کند.",
        ["Introduction to Structures: struct چند عضو با نوع‌های متفاوت را در یک شیء واحد جمع می‌کند و اعضا با `.` یا `->` دسترسی می‌یابند.", "Introduction to Structures: ساختارها را می‌توان مقداردهی، کپی و به تابع برگرداند؛ padding و alignment بر اندازه و چیدمان اثر دارند.", "کاربرد عملی: می‌توانید ساختار تعریف کنید، با مقداردهی طراحی‌شده مقداردهی کنید و ساختارهای تودرتو یا خودارجاع بسازید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    struct Point { int x; int y; };\n    struct Point p = {2, 3};\n    printf(\"structure: %d,%d\\n\", p.x, p.y);\n    return 0;\n}",
        "structure: 2,3",
        "با `typedef struct` نام کوتاه‌تر بسازید و از مقداردهی طراحی‌شده برای خوانایی بیشتر استفاده کنید.",
        "c");

    add(355,
        "Defining a struct",
        "در این درس «Defining a struct» را بررسی می‌کنیم؛ این درس ساختارها، اعضا، مقداردهی، اشاره‌گر به ساختار و چیدمان حافظه را بررسی می‌کند.",
        ["Defining a struct: struct چند عضو با نوع‌های متفاوت را در یک شیء واحد جمع می‌کند و اعضا با `.` یا `->` دسترسی می‌یابند.", "Defining a struct: ساختارها را می‌توان مقداردهی، کپی و به تابع برگرداند؛ padding و alignment بر اندازه و چیدمان اثر دارند.", "کاربرد عملی: می‌توانید ساختار تعریف کنید، با مقداردهی طراحی‌شده مقداردهی کنید و ساختارهای تودرتو یا خودارجاع بسازید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    struct Book { char title[20]; int pages; };\n    struct Book b = {\"C Guide\", 300};\n    printf(\"defined struct: %s (%d pages)\\n\", b.title, b.pages);\n    return 0;\n}",
        "defined struct: C Guide (300 pages)",
        "با `typedef struct` نام کوتاه‌تر بسازید و از مقداردهی طراحی‌شده برای خوانایی بیشتر استفاده کنید.",
        "c");

    add(356,
        "Declaring Structure Variables",
        "در این درس «Declaring Structure Variables» را بررسی می‌کنیم؛ این درس ساختارها، اعضا، مقداردهی، اشاره‌گر به ساختار و چیدمان حافظه را بررسی می‌کند.",
        ["Declaring Structure Variables: struct چند عضو با نوع‌های متفاوت را در یک شیء واحد جمع می‌کند و اعضا با `.` یا `->` دسترسی می‌یابند.", "Declaring Structure Variables: ساختارها را می‌توان مقداردهی، کپی و به تابع برگرداند؛ padding و alignment بر اندازه و چیدمان اثر دارند.", "کاربرد عملی: می‌توانید ساختار تعریف کنید، با مقداردهی طراحی‌شده مقداردهی کنید و ساختارهای تودرتو یا خودارجاع بسازید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    struct Rect { int width; int height; };\n    struct Rect r;\n    r.width = 4;\n    r.height = 5;\n    printf(\"declared variable: %d\\n\", r.width * r.height);\n    return 0;\n}",
        "declared variable: 20",
        "با `typedef struct` نام کوتاه‌تر بسازید و از مقداردهی طراحی‌شده برای خوانایی بیشتر استفاده کنید.",
        "c");

    add(357,
        "Initializing Structures",
        "در این درس «Initializing Structures» را بررسی می‌کنیم؛ این درس ساختارها، اعضا، مقداردهی، اشاره‌گر به ساختار و چیدمان حافظه را بررسی می‌کند.",
        ["Initializing Structures: struct چند عضو با نوع‌های متفاوت را در یک شیء واحد جمع می‌کند و اعضا با `.` یا `->` دسترسی می‌یابند.", "Initializing Structures: ساختارها را می‌توان مقداردهی، کپی و به تابع برگرداند؛ padding و alignment بر اندازه و چیدمان اثر دارند.", "کاربرد عملی: می‌توانید ساختار تعریف کنید، با مقداردهی طراحی‌شده مقداردهی کنید و ساختارهای تودرتو یا خودارجاع بسازید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    struct Point { int x; int y; };\n    struct Point p = {1, 2};\n    printf(\"initialized struct: %d,%d\\n\", p.x, p.y);\n    return 0;\n}",
        "initialized struct: 1,2",
        "با `typedef struct` نام کوتاه‌تر بسازید و از مقداردهی طراحی‌شده برای خوانایی بیشتر استفاده کنید.",
        "c");

    add(358,
        "Designated Structure Initializers",
        "در این درس «Designated Structure Initializers» را بررسی می‌کنیم؛ این درس ساختارها، اعضا، مقداردهی، اشاره‌گر به ساختار و چیدمان حافظه را بررسی می‌کند.",
        ["Designated Structure Initializers: struct چند عضو با نوع‌های متفاوت را در یک شیء واحد جمع می‌کند و اعضا با `.` یا `->` دسترسی می‌یابند.", "Designated Structure Initializers: ساختارها را می‌توان مقداردهی، کپی و به تابع برگرداند؛ padding و alignment بر اندازه و چیدمان اثر دارند.", "کاربرد عملی: می‌توانید ساختار تعریف کنید، با مقداردهی طراحی‌شده مقداردهی کنید و ساختارهای تودرتو یا خودارجاع بسازید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    struct Point { int x; int y; };\n    struct Point p = { .y = 9, .x = 4 };\n    printf(\"designated struct: %d,%d\\n\", p.x, p.y);\n    return 0;\n}",
        "designated struct: 4,9",
        "با `typedef struct` نام کوتاه‌تر بسازید و از مقداردهی طراحی‌شده برای خوانایی بیشتر استفاده کنید.",
        "c");

    add(359,
        "Accessing Structure Members",
        "در این درس «Accessing Structure Members» را بررسی می‌کنیم؛ این درس ساختارها، اعضا، مقداردهی، اشاره‌گر به ساختار و چیدمان حافظه را بررسی می‌کند.",
        ["Accessing Structure Members: struct چند عضو با نوع‌های متفاوت را در یک شیء واحد جمع می‌کند و اعضا با `.` یا `->` دسترسی می‌یابند.", "Accessing Structure Members: ساختارها را می‌توان مقداردهی، کپی و به تابع برگرداند؛ padding و alignment بر اندازه و چیدمان اثر دارند.", "کاربرد عملی: می‌توانید ساختار تعریف کنید، با مقداردهی طراحی‌شده مقداردهی کنید و ساختارهای تودرتو یا خودارجاع بسازید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    struct User { char name[16]; int age; };\n    struct User u = {\"Ali\", 30};\n    printf(\"member access: %s %d\\n\", u.name, u.age);\n    return 0;\n}",
        "member access: Ali 30",
        "با `typedef struct` نام کوتاه‌تر بسازید و از مقداردهی طراحی‌شده برای خوانایی بیشتر استفاده کنید.",
        "c");

    add(360,
        "Modifying Structure Members",
        "در این درس «Modifying Structure Members» را بررسی می‌کنیم؛ این درس ساختارها، اعضا، مقداردهی، اشاره‌گر به ساختار و چیدمان حافظه را بررسی می‌کند.",
        ["Modifying Structure Members: struct چند عضو با نوع‌های متفاوت را در یک شیء واحد جمع می‌کند و اعضا با `.` یا `->` دسترسی می‌یابند.", "Modifying Structure Members: ساختارها را می‌توان مقداردهی، کپی و به تابع برگرداند؛ padding و alignment بر اندازه و چیدمان اثر دارند.", "کاربرد عملی: می‌توانید ساختار تعریف کنید، با مقداردهی طراحی‌شده مقداردهی کنید و ساختارهای تودرتو یا خودارجاع بسازید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    struct Counter { int value; } c = {5};\n    c.value += 3;\n    printf(\"modified member: %d\\n\", c.value);\n    return 0;\n}",
        "modified member: 8",
        "با `typedef struct` نام کوتاه‌تر بسازید و از مقداردهی طراحی‌شده برای خوانایی بیشتر استفاده کنید.",
        "c");

    add(361,
        "Nested Structures",
        "در این درس «Nested Structures» را بررسی می‌کنیم؛ این درس ساختارها، اعضا، مقداردهی، اشاره‌گر به ساختار و چیدمان حافظه را بررسی می‌کند.",
        ["Nested Structures: struct چند عضو با نوع‌های متفاوت را در یک شیء واحد جمع می‌کند و اعضا با `.` یا `->` دسترسی می‌یابند.", "Nested Structures: ساختارها را می‌توان مقداردهی، کپی و به تابع برگرداند؛ padding و alignment بر اندازه و چیدمان اثر دارند.", "کاربرد عملی: می‌توانید ساختار تعریف کنید، با مقداردهی طراحی‌شده مقداردهی کنید و ساختارهای تودرتو یا خودارجاع بسازید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    struct Address { char city[16]; int zip; };\n    struct Person { char name[16]; struct Address addr; };\n    struct Person p = {\"Sara\", {\"Tehran\", 12345}};\n    printf(\"nested: %s %s\\n\", p.name, p.addr.city);\n    return 0;\n}",
        "nested: Sara Tehran",
        "با `typedef struct` نام کوتاه‌تر بسازید و از مقداردهی طراحی‌شده برای خوانایی بیشتر استفاده کنید.",
        "c");

    add(362,
        "Arrays of Structures",
        "در این درس «Arrays of Structures» را بررسی می‌کنیم؛ این درس ساختارها، اعضا، مقداردهی، اشاره‌گر به ساختار و چیدمان حافظه را بررسی می‌کند.",
        ["Arrays of Structures: struct چند عضو با نوع‌های متفاوت را در یک شیء واحد جمع می‌کند و اعضا با `.` یا `->` دسترسی می‌یابند.", "Arrays of Structures: ساختارها را می‌توان مقداردهی، کپی و به تابع برگرداند؛ padding و alignment بر اندازه و چیدمان اثر دارند.", "کاربرد عملی: می‌توانید ساختار تعریف کنید، با مقداردهی طراحی‌شده مقداردهی کنید و ساختارهای تودرتو یا خودارجاع بسازید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    struct Item { int id; int qty; };\n    struct Item items[2] = {{1, 5}, {2, 8}};\n    printf(\"array of structs: %d+%d=%d\\n\", items[0].qty, items[1].qty, items[0].qty + items[1].qty);\n    return 0;\n}",
        "array of structs: 5+8=13",
        "با `typedef struct` نام کوتاه‌تر بسازید و از مقداردهی طراحی‌شده برای خوانایی بیشتر استفاده کنید.",
        "c");

    add(363,
        "Structures and Pointers",
        "در این درس «Structures and Pointers» را بررسی می‌کنیم؛ این درس ساختارها، اعضا، مقداردهی، اشاره‌گر به ساختار و چیدمان حافظه را بررسی می‌کند.",
        ["Structures and Pointers: struct چند عضو با نوع‌های متفاوت را در یک شیء واحد جمع می‌کند و اعضا با `.` یا `->` دسترسی می‌یابند.", "Structures and Pointers: ساختارها را می‌توان مقداردهی، کپی و به تابع برگرداند؛ padding و alignment بر اندازه و چیدمان اثر دارند.", "کاربرد عملی: می‌توانید ساختار تعریف کنید، با مقداردهی طراحی‌شده مقداردهی کنید و ساختارهای تودرتو یا خودارجاع بسازید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    struct Pair { int a; int b; } p = {3, 4};\n    struct Pair *ptr = &p;\n    printf(\"struct and pointer: %d\\n\", ptr->a + ptr->b);\n    return 0;\n}",
        "struct and pointer: 7",
        "با `typedef struct` نام کوتاه‌تر بسازید و از مقداردهی طراحی‌شده برای خوانایی بیشتر استفاده کنید.",
        "c");

    add(364,
        "Pointer to Structure",
        "در این درس «Pointer to Structure» را بررسی می‌کنیم؛ این درس ساختارها، اعضا، مقداردهی، اشاره‌گر به ساختار و چیدمان حافظه را بررسی می‌کند.",
        ["Pointer to Structure: struct چند عضو با نوع‌های متفاوت را در یک شیء واحد جمع می‌کند و اعضا با `.` یا `->` دسترسی می‌یابند.", "Pointer to Structure: ساختارها را می‌توان مقداردهی، کپی و به تابع برگرداند؛ padding و alignment بر اندازه و چیدمان اثر دارند.", "کاربرد عملی: می‌توانید ساختار تعریف کنید، با مقداردهی طراحی‌شده مقداردهی کنید و ساختارهای تودرتو یا خودارجاع بسازید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    struct Box { int w; int h; } box = {6, 7};\n    struct Box *bp = &box;\n    printf(\"pointer to struct: %d\\n\", (*bp).w);\n    return 0;\n}",
        "pointer to struct: 6",
        "با `typedef struct` نام کوتاه‌تر بسازید و از مقداردهی طراحی‌شده برای خوانایی بیشتر استفاده کنید.",
        "c");

    add(365,
        "Arrow Operator",
        "در این درس «Arrow Operator» را بررسی می‌کنیم؛ این درس ساختارها، اعضا، مقداردهی، اشاره‌گر به ساختار و چیدمان حافظه را بررسی می‌کند.",
        ["Arrow Operator: struct چند عضو با نوع‌های متفاوت را در یک شیء واحد جمع می‌کند و اعضا با `.` یا `->` دسترسی می‌یابند.", "Arrow Operator: ساختارها را می‌توان مقداردهی، کپی و به تابع برگرداند؛ padding و alignment بر اندازه و چیدمان اثر دارند.", "کاربرد عملی: می‌توانید ساختار تعریف کنید، با مقداردهی طراحی‌شده مقداردهی کنید و ساختارهای تودرتو یا خودارجاع بسازید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    struct Box { int w; int h; } box = {2, 8};\n    struct Box *bp = &box;\n    printf(\"arrow operator: %d\\n\", bp->w * bp->h);\n    return 0;\n}",
        "arrow operator: 16",
        "با `typedef struct` نام کوتاه‌تر بسازید و از مقداردهی طراحی‌شده برای خوانایی بیشتر استفاده کنید.",
        "c");

    add(366,
        "Passing Structures to Functions",
        "در این درس «Passing Structures to Functions» را بررسی می‌کنیم؛ این درس ساختارها، اعضا، مقداردهی، اشاره‌گر به ساختار و چیدمان حافظه را بررسی می‌کند.",
        ["Passing Structures to Functions: struct چند عضو با نوع‌های متفاوت را در یک شیء واحد جمع می‌کند و اعضا با `.` یا `->` دسترسی می‌یابند.", "Passing Structures to Functions: ساختارها را می‌توان مقداردهی، کپی و به تابع برگرداند؛ padding و alignment بر اندازه و چیدمان اثر دارند.", "کاربرد عملی: می‌توانید ساختار تعریف کنید، با مقداردهی طراحی‌شده مقداردهی کنید و ساختارهای تودرتو یا خودارجاع بسازید."],
        "#include <stdio.h>\n\nstruct Point { int x; int y; };\nint sum_point(struct Point p) { return p.x + p.y; }\n\nint main(void)\n{\n    struct Point p = {3, 5};\n    printf(\"passed by value: %d\\n\", sum_point(p));\n    return 0;\n}",
        "passed by value: 8",
        "با `typedef struct` نام کوتاه‌تر بسازید و از مقداردهی طراحی‌شده برای خوانایی بیشتر استفاده کنید.",
        "c");

    add(367,
        "Returning Structures from Functions",
        "در این درس «Returning Structures from Functions» را بررسی می‌کنیم؛ این درس ساختارها، اعضا، مقداردهی، اشاره‌گر به ساختار و چیدمان حافظه را بررسی می‌کند.",
        ["Returning Structures from Functions: struct چند عضو با نوع‌های متفاوت را در یک شیء واحد جمع می‌کند و اعضا با `.` یا `->` دسترسی می‌یابند.", "Returning Structures from Functions: ساختارها را می‌توان مقداردهی، کپی و به تابع برگرداند؛ padding و alignment بر اندازه و چیدمان اثر دارند.", "کاربرد عملی: می‌توانید ساختار تعریف کنید، با مقداردهی طراحی‌شده مقداردهی کنید و ساختارهای تودرتو یا خودارجاع بسازید."],
        "#include <stdio.h>\n\nstruct Point { int x; int y; };\nstruct Point make_point(int x, int y) {\n    struct Point p = {x, y};\n    return p;\n}\n\nint main(void)\n{\n    struct Point p = make_point(7, 2);\n    printf(\"returned struct: %d,%d\\n\", p.x, p.y);\n    return 0;\n}",
        "returned struct: 7,2",
        "با `typedef struct` نام کوتاه‌تر بسازید و از مقداردهی طراحی‌شده برای خوانایی بیشتر استفاده کنید.",
        "c");

    add(368,
        "Structure Assignment",
        "در این درس «Structure Assignment» را بررسی می‌کنیم؛ این درس ساختارها، اعضا، مقداردهی، اشاره‌گر به ساختار و چیدمان حافظه را بررسی می‌کند.",
        ["Structure Assignment: struct چند عضو با نوع‌های متفاوت را در یک شیء واحد جمع می‌کند و اعضا با `.` یا `->` دسترسی می‌یابند.", "Structure Assignment: ساختارها را می‌توان مقداردهی، کپی و به تابع برگرداند؛ padding و alignment بر اندازه و چیدمان اثر دارند.", "کاربرد عملی: می‌توانید ساختار تعریف کنید، با مقداردهی طراحی‌شده مقداردهی کنید و ساختارهای تودرتو یا خودارجاع بسازید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    struct Point { int x; int y; };\n    struct Point a = {1, 1}, b;\n    b = a;\n    b.x = 9;\n    printf(\"structure assignment: a=%d b=%d\\n\", a.x, b.x);\n    return 0;\n}",
        "structure assignment: a=1 b=9",
        "با `typedef struct` نام کوتاه‌تر بسازید و از مقداردهی طراحی‌شده برای خوانایی بیشتر استفاده کنید.",
        "c");

    add(369,
        "Self-Referential Structures",
        "در این درس «Self-Referential Structures» را بررسی می‌کنیم؛ این درس ساختارها، اعضا، مقداردهی، اشاره‌گر به ساختار و چیدمان حافظه را بررسی می‌کند.",
        ["Self-Referential Structures: struct چند عضو با نوع‌های متفاوت را در یک شیء واحد جمع می‌کند و اعضا با `.` یا `->` دسترسی می‌یابند.", "Self-Referential Structures: ساختارها را می‌توان مقداردهی، کپی و به تابع برگرداند؛ padding و alignment بر اندازه و چیدمان اثر دارند.", "کاربرد عملی: می‌توانید ساختار تعریف کنید، با مقداردهی طراحی‌شده مقداردهی کنید و ساختارهای تودرتو یا خودارجاع بسازید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    struct Node { int value; struct Node *next; };\n    struct Node second = {2, NULL};\n    struct Node first = {1, &second};\n    printf(\"self-referential: %d -> %d\\n\", first.value, first.next->value);\n    return 0;\n}",
        "self-referential: 1 -> 2",
        "با `typedef struct` نام کوتاه‌تر بسازید و از مقداردهی طراحی‌شده برای خوانایی بیشتر استفاده کنید.",
        "c");

    add(370,
        "Structure Padding",
        "در این درس «Structure Padding» را بررسی می‌کنیم؛ این درس ساختارها، اعضا، مقداردهی، اشاره‌گر به ساختار و چیدمان حافظه را بررسی می‌کند.",
        ["Structure Padding: struct چند عضو با نوع‌های متفاوت را در یک شیء واحد جمع می‌کند و اعضا با `.` یا `->` دسترسی می‌یابند.", "Structure Padding: ساختارها را می‌توان مقداردهی، کپی و به تابع برگرداند؛ padding و alignment بر اندازه و چیدمان اثر دارند.", "کاربرد عملی: می‌توانید ساختار تعریف کنید، با مقداردهی طراحی‌شده مقداردهی کنید و ساختارهای تودرتو یا خودارجاع بسازید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    struct Padded { char c; int i; char d; };\n    printf(\"padding makes struct %zu bytes\\n\", sizeof(struct Padded));\n    return 0;\n}",
        "padding makes struct 12 bytes",
        "با `typedef struct` نام کوتاه‌تر بسازید و از مقداردهی طراحی‌شده برای خوانایی بیشتر استفاده کنید.",
        "c");

    add(371,
        "Structure Alignment",
        "در این درس «Structure Alignment» را بررسی می‌کنیم؛ این درس ساختارها، اعضا، مقداردهی، اشاره‌گر به ساختار و چیدمان حافظه را بررسی می‌کند.",
        ["Structure Alignment: struct چند عضو با نوع‌های متفاوت را در یک شیء واحد جمع می‌کند و اعضا با `.` یا `->` دسترسی می‌یابند.", "Structure Alignment: ساختارها را می‌توان مقداردهی، کپی و به تابع برگرداند؛ padding و alignment بر اندازه و چیدمان اثر دارند.", "کاربرد عملی: می‌توانید ساختار تعریف کنید، با مقداردهی طراحی‌شده مقداردهی کنید و ساختارهای تودرتو یا خودارجاع بسازید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    struct Aligned { char c; double d; };\n    printf(\"alignment of struct: %zu\\n\", _Alignof(struct Aligned));\n    return 0;\n}",
        "alignment of struct: 8",
        "با `typedef struct` نام کوتاه‌تر بسازید و از مقداردهی طراحی‌شده برای خوانایی بیشتر استفاده کنید.",
        "c");

    add(372,
        "Flexible Array Members in Structures",
        "در این درس «Flexible Array Members in Structures» را بررسی می‌کنیم؛ این درس ساختارها، اعضا، مقداردهی، اشاره‌گر به ساختار و چیدمان حافظه را بررسی می‌کند.",
        ["Flexible Array Members in Structures: struct چند عضو با نوع‌های متفاوت را در یک شیء واحد جمع می‌کند و اعضا با `.` یا `->` دسترسی می‌یابند.", "Flexible Array Members in Structures: ساختارها را می‌توان مقداردهی، کپی و به تابع برگرداند؛ padding و alignment بر اندازه و چیدمان اثر دارند.", "کاربرد عملی: می‌توانید ساختار تعریف کنید، با مقداردهی طراحی‌شده مقداردهی کنید و ساختارهای تودرتو یا خودارجاع بسازید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    struct Flex { int count; int items[]; };\n    printf(\"flexible array struct base size: %zu\\n\", sizeof(struct Flex));\n    return 0;\n}",
        "flexible array struct base size: 4",
        "با `typedef struct` نام کوتاه‌تر بسازید و از مقداردهی طراحی‌شده برای خوانایی بیشتر استفاده کنید.",
        "c");

    add(373,
        "Structure Best Practices",
        "در این درس «Structure Best Practices» را بررسی می‌کنیم؛ این درس ساختارها، اعضا، مقداردهی، اشاره‌گر به ساختار و چیدمان حافظه را بررسی می‌کند.",
        ["Structure Best Practices: struct چند عضو با نوع‌های متفاوت را در یک شیء واحد جمع می‌کند و اعضا با `.` یا `->` دسترسی می‌یابند.", "Structure Best Practices: ساختارها را می‌توان مقداردهی، کپی و به تابع برگرداند؛ padding و alignment بر اندازه و چیدمان اثر دارند.", "کاربرد عملی: می‌توانید ساختار تعریف کنید، با مقداردهی طراحی‌شده مقداردهی کنید و ساختارهای تودرتو یا خودارجاع بسازید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    struct Safe { int id; char name[16]; };\n    struct Safe s = { .id = 1, .name = \"C\" };\n    printf(\"best practice struct: %s\\n\", s.name);\n    return 0;\n}",
        "best practice struct: C",
        "با `typedef struct` نام کوتاه‌تر بسازید و از مقداردهی طراحی‌شده برای خوانایی بیشتر استفاده کنید.",
        "c");

})();
