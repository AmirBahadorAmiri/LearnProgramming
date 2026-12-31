(function () {
    const add = cGroup("20. Memory Layout and Object Representation");

    add(394,
        "Memory Model of a C Program",
        "در این درس «Memory Model of a C Program» را بررسی می‌کنیم؛ این درس مدل حافظه، نمایش اشیاء، هم‌ترازی، endianness و aliasing را توضیح می‌دهد.",
        ["Memory Model of a C Program: برنامهٔ C در نواحی کد، داده، پشته و هیپ اجرا می‌شود و هر شیء نمایشی از بایت‌ها در حافظه دارد.", "Memory Model of a C Program: sizeof، _Alignof و _Alignas امکان بررسی و کنترل اندازه و هم‌ترازی را می‌دهند و strict aliasing قوانین دسترسی به نوع را محدود می‌کند.", "کاربرد عملی: می‌توانید اندازه و هم‌ترازی نوع‌ها را بررسی کنید و از memcpy برای کپی امن نمایش بایت‌ها استفاده نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int local = 1;\n    printf(\"memory addresses exist for every object: %d\\n\", &local != NULL);\n    return 0;\n}",
        "memory addresses exist for every object: 1",
        "برای کپی یا بازتفسیر بایت‌ها از memcpy استفاده کنید و از cast اشاره‌گر بین نوع‌های ناسازگار پرهیز نمایید.",
        "c");

    add(395,
        "Code and Data Segments",
        "در این درس «Code and Data Segments» را بررسی می‌کنیم؛ این درس مدل حافظه، نمایش اشیاء، هم‌ترازی، endianness و aliasing را توضیح می‌دهد.",
        ["Code and Data Segments: برنامهٔ C در نواحی کد، داده، پشته و هیپ اجرا می‌شود و هر شیء نمایشی از بایت‌ها در حافظه دارد.", "Code and Data Segments: sizeof، _Alignof و _Alignas امکان بررسی و کنترل اندازه و هم‌ترازی را می‌دهند و strict aliasing قوانین دسترسی به نوع را محدود می‌کند.", "کاربرد عملی: می‌توانید اندازه و هم‌ترازی نوع‌ها را بررسی کنید و از memcpy برای کپی امن نمایش بایت‌ها استفاده نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    static int initialized_data = 5;\n    static int zero_data;\n    printf(\"data segment values: %d %d\\n\", initialized_data, zero_data);\n    return 0;\n}",
        "data segment values: 5 0",
        "برای کپی یا بازتفسیر بایت‌ها از memcpy استفاده کنید و از cast اشاره‌گر بین نوع‌های ناسازگار پرهیز نمایید.",
        "c");

    add(396,
        "Stack and Heap Concepts",
        "در این درس «Stack and Heap Concepts» را بررسی می‌کنیم؛ این درس مدل حافظه، نمایش اشیاء، هم‌ترازی، endianness و aliasing را توضیح می‌دهد.",
        ["Stack and Heap Concepts: برنامهٔ C در نواحی کد، داده، پشته و هیپ اجرا می‌شود و هر شیء نمایشی از بایت‌ها در حافظه دارد.", "Stack and Heap Concepts: sizeof، _Alignof و _Alignas امکان بررسی و کنترل اندازه و هم‌ترازی را می‌دهند و strict aliasing قوانین دسترسی به نوع را محدود می‌کند.", "کاربرد عملی: می‌توانید اندازه و هم‌ترازی نوع‌ها را بررسی کنید و از memcpy برای کپی امن نمایش بایت‌ها استفاده نمایید."],
        "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void)\n{\n    int local = 3;\n    int *heap = malloc(sizeof *heap);\n    if (!heap) return 1;\n    *heap = 4;\n    printf(\"stack=%d heap=%d\\n\", local, *heap);\n    free(heap);\n    return 0;\n}",
        "stack=3 heap=4",
        "برای کپی یا بازتفسیر بایت‌ها از memcpy استفاده کنید و از cast اشاره‌گر بین نوع‌های ناسازگار پرهیز نمایید.",
        "c");

    add(397,
        "Static and Global Storage",
        "در این درس «Static and Global Storage» را بررسی می‌کنیم؛ این درس مدل حافظه، نمایش اشیاء، هم‌ترازی، endianness و aliasing را توضیح می‌دهد.",
        ["Static and Global Storage: برنامهٔ C در نواحی کد، داده، پشته و هیپ اجرا می‌شود و هر شیء نمایشی از بایت‌ها در حافظه دارد.", "Static and Global Storage: sizeof، _Alignof و _Alignas امکان بررسی و کنترل اندازه و هم‌ترازی را می‌دهند و strict aliasing قوانین دسترسی به نوع را محدود می‌کند.", "کاربرد عملی: می‌توانید اندازه و هم‌ترازی نوع‌ها را بررسی کنید و از memcpy برای کپی امن نمایش بایت‌ها استفاده نمایید."],
        "#include <stdio.h>\n\nstatic int record;\nint static_record(void) { return ++record; }\n\nint main(void)\n{\n    printf(\"static storage retains state: %d %d\\n\", static_record(), static_record());\n    return 0;\n}",
        "static storage retains state: 1 2",
        "برای کپی یا بازتفسیر بایت‌ها از memcpy استفاده کنید و از cast اشاره‌گر بین نوع‌های ناسازگار پرهیز نمایید.",
        "c");

    add(398,
        "Object Representation",
        "در این درس «Object Representation» را بررسی می‌کنیم؛ این درس مدل حافظه، نمایش اشیاء، هم‌ترازی، endianness و aliasing را توضیح می‌دهد.",
        ["Object Representation: برنامهٔ C در نواحی کد، داده، پشته و هیپ اجرا می‌شود و هر شیء نمایشی از بایت‌ها در حافظه دارد.", "Object Representation: sizeof، _Alignof و _Alignas امکان بررسی و کنترل اندازه و هم‌ترازی را می‌دهند و strict aliasing قوانین دسترسی به نوع را محدود می‌کند.", "کاربرد عملی: می‌توانید اندازه و هم‌ترازی نوع‌ها را بررسی کنید و از memcpy برای کپی امن نمایش بایت‌ها استفاده نمایید."],
        "#include <stdio.h>\n#include <string.h>\n\nint main(void)\n{\n    int value = 0x12345678;\n    unsigned char bytes[sizeof value];\n    memcpy(bytes, &value, sizeof value);\n    printf(\"first byte: 0x%02X\\n\", bytes[0]);\n    return 0;\n}",
        "first byte: 0x78",
        "برای کپی یا بازتفسیر بایت‌ها از memcpy استفاده کنید و از cast اشاره‌گر بین نوع‌های ناسازگار پرهیز نمایید.",
        "c");

    add(399,
        "Bytes and Bits",
        "در این درس «Bytes and Bits» را بررسی می‌کنیم؛ این درس مدل حافظه، نمایش اشیاء، هم‌ترازی، endianness و aliasing را توضیح می‌دهد.",
        ["Bytes and Bits: برنامهٔ C در نواحی کد، داده، پشته و هیپ اجرا می‌شود و هر شیء نمایشی از بایت‌ها در حافظه دارد.", "Bytes and Bits: sizeof، _Alignof و _Alignas امکان بررسی و کنترل اندازه و هم‌ترازی را می‌دهند و strict aliasing قوانین دسترسی به نوع را محدود می‌کند.", "کاربرد عملی: می‌توانید اندازه و هم‌ترازی نوع‌ها را بررسی کنید و از memcpy برای کپی امن نمایش بایت‌ها استفاده نمایید."],
        "#include <stdio.h>\n#include <limits.h>\n\nint main(void)\n{\n    printf(\"one byte has %d bits\\n\", CHAR_BIT);\n    return 0;\n}",
        "one byte has 8 bits",
        "برای کپی یا بازتفسیر بایت‌ها از memcpy استفاده کنید و از cast اشاره‌گر بین نوع‌های ناسازگار پرهیز نمایید.",
        "c");

    add(400,
        "sizeof Operator",
        "در این درس «sizeof Operator» را بررسی می‌کنیم؛ این درس مدل حافظه، نمایش اشیاء، هم‌ترازی، endianness و aliasing را توضیح می‌دهد.",
        ["sizeof Operator: برنامهٔ C در نواحی کد، داده، پشته و هیپ اجرا می‌شود و هر شیء نمایشی از بایت‌ها در حافظه دارد.", "sizeof Operator: sizeof، _Alignof و _Alignas امکان بررسی و کنترل اندازه و هم‌ترازی را می‌دهند و strict aliasing قوانین دسترسی به نوع را محدود می‌کند.", "کاربرد عملی: می‌توانید اندازه و هم‌ترازی نوع‌ها را بررسی کنید و از memcpy برای کپی امن نمایش بایت‌ها استفاده نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    double d = 0.0;\n    char c = 0;\n    printf(\"sizeof double=%zu char=%zu\\n\", sizeof d, sizeof c);\n    return 0;\n}",
        "sizeof double=8 char=1",
        "برای کپی یا بازتفسیر بایت‌ها از memcpy استفاده کنید و از cast اشاره‌گر بین نوع‌های ناسازگار پرهیز نمایید.",
        "c");

    add(401,
        "Alignment Requirements",
        "در این درس «Alignment Requirements» را بررسی می‌کنیم؛ این درس مدل حافظه، نمایش اشیاء، هم‌ترازی، endianness و aliasing را توضیح می‌دهد.",
        ["Alignment Requirements: برنامهٔ C در نواحی کد، داده، پشته و هیپ اجرا می‌شود و هر شیء نمایشی از بایت‌ها در حافظه دارد.", "Alignment Requirements: sizeof، _Alignof و _Alignas امکان بررسی و کنترل اندازه و هم‌ترازی را می‌دهند و strict aliasing قوانین دسترسی به نوع را محدود می‌کند.", "کاربرد عملی: می‌توانید اندازه و هم‌ترازی نوع‌ها را بررسی کنید و از memcpy برای کپی امن نمایش بایت‌ها استفاده نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    struct AlignDemo { char c; double d; };\n    printf(\"alignment requirement %zu\\n\", _Alignof(struct AlignDemo));\n    return 0;\n}",
        "alignment requirement 8",
        "برای کپی یا بازتفسیر بایت‌ها از memcpy استفاده کنید و از cast اشاره‌گر بین نوع‌های ناسازگار پرهیز نمایید.",
        "c");

    add(402,
        "_Alignof",
        "در این درس «_Alignof» را بررسی می‌کنیم؛ این درس مدل حافظه، نمایش اشیاء، هم‌ترازی، endianness و aliasing را توضیح می‌دهد.",
        ["_Alignof: برنامهٔ C در نواحی کد، داده، پشته و هیپ اجرا می‌شود و هر شیء نمایشی از بایت‌ها در حافظه دارد.", "_Alignof: sizeof، _Alignof و _Alignas امکان بررسی و کنترل اندازه و هم‌ترازی را می‌دهند و strict aliasing قوانین دسترسی به نوع را محدود می‌کند.", "کاربرد عملی: می‌توانید اندازه و هم‌ترازی نوع‌ها را بررسی کنید و از memcpy برای کپی امن نمایش بایت‌ها استفاده نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"_Alignof(int)=%zu _Alignof(char)=%zu\\n\", _Alignof(int), _Alignof(char));\n    return 0;\n}",
        "_Alignof(int)=4 _Alignof(char)=1",
        "برای کپی یا بازتفسیر بایت‌ها از memcpy استفاده کنید و از cast اشاره‌گر بین نوع‌های ناسازگار پرهیز نمایید.",
        "c");

    add(403,
        "_Alignas",
        "در این درس «_Alignas» را بررسی می‌کنیم؛ این درس مدل حافظه، نمایش اشیاء، هم‌ترازی، endianness و aliasing را توضیح می‌دهد.",
        ["_Alignas: برنامهٔ C در نواحی کد، داده، پشته و هیپ اجرا می‌شود و هر شیء نمایشی از بایت‌ها در حافظه دارد.", "_Alignas: sizeof، _Alignof و _Alignas امکان بررسی و کنترل اندازه و هم‌ترازی را می‌دهند و strict aliasing قوانین دسترسی به نوع را محدود می‌کند.", "کاربرد عملی: می‌توانید اندازه و هم‌ترازی نوع‌ها را بررسی کنید و از memcpy برای کپی امن نمایش بایت‌ها استفاده نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    _Alignas(16) int aligned_value = 5;\n    printf(\"aligned: %d\\n\", aligned_value);\n    return 0;\n}",
        "aligned: 5",
        "برای کپی یا بازتفسیر بایت‌ها از memcpy استفاده کنید و از cast اشاره‌گر بین نوع‌های ناسازگار پرهیز نمایید.",
        "c");

    add(404,
        "Padding Bytes",
        "در این درس «Padding Bytes» را بررسی می‌کنیم؛ این درس مدل حافظه، نمایش اشیاء، هم‌ترازی، endianness و aliasing را توضیح می‌دهد.",
        ["Padding Bytes: برنامهٔ C در نواحی کد، داده، پشته و هیپ اجرا می‌شود و هر شیء نمایشی از بایت‌ها در حافظه دارد.", "Padding Bytes: sizeof، _Alignof و _Alignas امکان بررسی و کنترل اندازه و هم‌ترازی را می‌دهند و strict aliasing قوانین دسترسی به نوع را محدود می‌کند.", "کاربرد عملی: می‌توانید اندازه و هم‌ترازی نوع‌ها را بررسی کنید و از memcpy برای کپی امن نمایش بایت‌ها استفاده نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    struct Check { char a; int b; char c; };\n    printf(\"members total=%zu struct=%zu\\n\", sizeof(char) + sizeof(int) + sizeof(char), sizeof(struct Check));\n    return 0;\n}",
        "members total=6 struct=12",
        "برای کپی یا بازتفسیر بایت‌ها از memcpy استفاده کنید و از cast اشاره‌گر بین نوع‌های ناسازگار پرهیز نمایید.",
        "c");

    add(405,
        "Structure Padding",
        "در این درس «Structure Padding» را بررسی می‌کنیم؛ این درس مدل حافظه، نمایش اشیاء، هم‌ترازی، endianness و aliasing را توضیح می‌دهد.",
        ["Structure Padding: برنامهٔ C در نواحی کد، داده، پشته و هیپ اجرا می‌شود و هر شیء نمایشی از بایت‌ها در حافظه دارد.", "Structure Padding: sizeof، _Alignof و _Alignas امکان بررسی و کنترل اندازه و هم‌ترازی را می‌دهند و strict aliasing قوانین دسترسی به نوع را محدود می‌کند.", "کاربرد عملی: می‌توانید اندازه و هم‌ترازی نوع‌ها را بررسی کنید و از memcpy برای کپی امن نمایش بایت‌ها استفاده نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    struct Compact { int b; char a; char c; };\n    printf(\"reordered struct padding size=%zu\\n\", sizeof(struct Compact));\n    return 0;\n}",
        "reordered struct padding size=8",
        "برای کپی یا بازتفسیر بایت‌ها از memcpy استفاده کنید و از cast اشاره‌گر بین نوع‌های ناسازگار پرهیز نمایید.",
        "c");

    add(406,
        "Endianness",
        "در این درس «Endianness» را بررسی می‌کنیم؛ این درس مدل حافظه، نمایش اشیاء، هم‌ترازی، endianness و aliasing را توضیح می‌دهد.",
        ["Endianness: برنامهٔ C در نواحی کد، داده، پشته و هیپ اجرا می‌شود و هر شیء نمایشی از بایت‌ها در حافظه دارد.", "Endianness: sizeof، _Alignof و _Alignas امکان بررسی و کنترل اندازه و هم‌ترازی را می‌دهند و strict aliasing قوانین دسترسی به نوع را محدود می‌کند.", "کاربرد عملی: می‌توانید اندازه و هم‌ترازی نوع‌ها را بررسی کنید و از memcpy برای کپی امن نمایش بایت‌ها استفاده نمایید."],
        "#include <stdio.h>\n#include <string.h>\n\nint main(void)\n{\n    unsigned int value = 0x01020304u;\n    unsigned char bytes[4];\n    memcpy(bytes, &value, 4);\n    printf(\"little-endian bytes: %02X %02X %02X %02X\\n\", bytes[0], bytes[1], bytes[2], bytes[3]);\n    return 0;\n}",
        "little-endian bytes: 04 03 02 01",
        "برای کپی یا بازتفسیر بایت‌ها از memcpy استفاده کنید و از cast اشاره‌گر بین نوع‌های ناسازگار پرهیز نمایید.",
        "c");

    add(407,
        "Object Representation and memcpy",
        "در این درس «Object Representation and memcpy» را بررسی می‌کنیم؛ این درس مدل حافظه، نمایش اشیاء، هم‌ترازی، endianness و aliasing را توضیح می‌دهد.",
        ["Object Representation and memcpy: برنامهٔ C در نواحی کد، داده، پشته و هیپ اجرا می‌شود و هر شیء نمایشی از بایت‌ها در حافظه دارد.", "Object Representation and memcpy: sizeof، _Alignof و _Alignas امکان بررسی و کنترل اندازه و هم‌ترازی را می‌دهند و strict aliasing قوانین دسترسی به نوع را محدود می‌کند.", "کاربرد عملی: می‌توانید اندازه و هم‌ترازی نوع‌ها را بررسی کنید و از memcpy برای کپی امن نمایش بایت‌ها استفاده نمایید."],
        "#include <stdio.h>\n#include <string.h>\n\nint main(void)\n{\n    int original = 1024;\n    int copy;\n    memcpy(&copy, &original, sizeof copy);\n    printf(\"memcpy preserves object: %d\\n\", copy);\n    return 0;\n}",
        "memcpy preserves object: 1024",
        "برای کپی یا بازتفسیر بایت‌ها از memcpy استفاده کنید و از cast اشاره‌گر بین نوع‌های ناسازگار پرهیز نمایید.",
        "c");

    add(408,
        "Effective Type",
        "در این درس «Effective Type» را بررسی می‌کنیم؛ این درس مدل حافظه، نمایش اشیاء، هم‌ترازی، endianness و aliasing را توضیح می‌دهد.",
        ["Effective Type: برنامهٔ C در نواحی کد، داده، پشته و هیپ اجرا می‌شود و هر شیء نمایشی از بایت‌ها در حافظه دارد.", "Effective Type: sizeof، _Alignof و _Alignas امکان بررسی و کنترل اندازه و هم‌ترازی را می‌دهند و strict aliasing قوانین دسترسی به نوع را محدود می‌کند.", "کاربرد عملی: می‌توانید اندازه و هم‌ترازی نوع‌ها را بررسی کنید و از memcpy برای کپی امن نمایش بایت‌ها استفاده نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int object = 5;\n    int *ptr = &object;\n    printf(\"effective type of object is int: %d\\n\", *ptr);\n    return 0;\n}",
        "effective type of object is int: 5",
        "برای کپی یا بازتفسیر بایت‌ها از memcpy استفاده کنید و از cast اشاره‌گر بین نوع‌های ناسازگار پرهیز نمایید.",
        "c");

    add(409,
        "Strict Aliasing",
        "در این درس «Strict Aliasing» را بررسی می‌کنیم؛ این درس مدل حافظه، نمایش اشیاء، هم‌ترازی، endianness و aliasing را توضیح می‌دهد.",
        ["Strict Aliasing: برنامهٔ C در نواحی کد، داده، پشته و هیپ اجرا می‌شود و هر شیء نمایشی از بایت‌ها در حافظه دارد.", "Strict Aliasing: sizeof، _Alignof و _Alignas امکان بررسی و کنترل اندازه و هم‌ترازی را می‌دهند و strict aliasing قوانین دسترسی به نوع را محدود می‌کند.", "کاربرد عملی: می‌توانید اندازه و هم‌ترازی نوع‌ها را بررسی کنید و از memcpy برای کپی امن نمایش بایت‌ها استفاده نمایید."],
        "#include <stdio.h>\n#include <string.h>\n\nint main(void)\n{\n    float f = 1.5f;\n    unsigned int bits;\n    memcpy(&bits, &f, sizeof bits);\n    printf(\"strict aliasing avoided with memcpy: %08X\\n\", bits);\n    return 0;\n}",
        "strict aliasing avoided with memcpy: 3FC00000",
        "برای کپی یا بازتفسیر بایت‌ها از memcpy استفاده کنید و از cast اشاره‌گر بین نوع‌های ناسازگار پرهیز نمایید.",
        "c");

    add(410,
        "Effective Type and Character Access",
        "در این درس «Effective Type and Character Access» را بررسی می‌کنیم؛ این درس مدل حافظه، نمایش اشیاء، هم‌ترازی، endianness و aliasing را توضیح می‌دهد.",
        ["Effective Type and Character Access: برنامهٔ C در نواحی کد، داده، پشته و هیپ اجرا می‌شود و هر شیء نمایشی از بایت‌ها در حافظه دارد.", "Effective Type and Character Access: sizeof، _Alignof و _Alignas امکان بررسی و کنترل اندازه و هم‌ترازی را می‌دهند و strict aliasing قوانین دسترسی به نوع را محدود می‌کند.", "کاربرد عملی: می‌توانید اندازه و هم‌ترازی نوع‌ها را بررسی کنید و از memcpy برای کپی امن نمایش بایت‌ها استفاده نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int value = 0x01020304;\n    unsigned char *byte_ptr = (unsigned char *)&value;\n    printf(\"character access byte: %02X\\n\", byte_ptr[0]);\n    return 0;\n}",
        "character access byte: 04",
        "برای کپی یا بازتفسیر بایت‌ها از memcpy استفاده کنید و از cast اشاره‌گر بین نوع‌های ناسازگار پرهیز نمایید.",
        "c");

    add(411,
        "Object Lifetime",
        "در این درس «Object Lifetime» را بررسی می‌کنیم؛ این درس مدل حافظه، نمایش اشیاء، هم‌ترازی، endianness و aliasing را توضیح می‌دهد.",
        ["Object Lifetime: برنامهٔ C در نواحی کد، داده، پشته و هیپ اجرا می‌شود و هر شیء نمایشی از بایت‌ها در حافظه دارد.", "Object Lifetime: sizeof، _Alignof و _Alignas امکان بررسی و کنترل اندازه و هم‌ترازی را می‌دهند و strict aliasing قوانین دسترسی به نوع را محدود می‌کند.", "کاربرد عملی: می‌توانید اندازه و هم‌ترازی نوع‌ها را بررسی کنید و از memcpy برای کپی امن نمایش بایت‌ها استفاده نمایید."],
        "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void)\n{\n    int *ptr = malloc(sizeof *ptr);\n    if (!ptr) return 1;\n    *ptr = 9;\n    printf(\"allocated object lifetime: %d\\n\", *ptr);\n    free(ptr);\n    return 0;\n}",
        "allocated object lifetime: 9",
        "برای کپی یا بازتفسیر بایت‌ها از memcpy استفاده کنید و از cast اشاره‌گر بین نوع‌های ناسازگار پرهیز نمایید.",
        "c");

    add(412,
        "Memory Layout Best Practices",
        "در این درس «Memory Layout Best Practices» را بررسی می‌کنیم؛ این درس مدل حافظه، نمایش اشیاء، هم‌ترازی، endianness و aliasing را توضیح می‌دهد.",
        ["Memory Layout Best Practices: برنامهٔ C در نواحی کد، داده، پشته و هیپ اجرا می‌شود و هر شیء نمایشی از بایت‌ها در حافظه دارد.", "Memory Layout Best Practices: sizeof، _Alignof و _Alignas امکان بررسی و کنترل اندازه و هم‌ترازی را می‌دهند و strict aliasing قوانین دسترسی به نوع را محدود می‌کند.", "کاربرد عملی: می‌توانید اندازه و هم‌ترازی نوع‌ها را بررسی کنید و از memcpy برای کپی امن نمایش بایت‌ها استفاده نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    struct Ordered { double d; int i; char c; };\n    printf(\"layout best practice: size=%zu align=%zu\\n\", sizeof(struct Ordered), _Alignof(struct Ordered));\n    return 0;\n}",
        "layout best practice: size=16 align=8",
        "برای کپی یا بازتفسیر بایت‌ها از memcpy استفاده کنید و از cast اشاره‌گر بین نوع‌های ناسازگار پرهیز نمایید.",
        "c");

})();
