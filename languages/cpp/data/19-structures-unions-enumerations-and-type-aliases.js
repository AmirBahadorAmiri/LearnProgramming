(function () {
    const add = cppGroup("19. Structures, Unions, Enumerations and Type Aliases");

    add(466,
        "Introduction to Structures",
        "در این درس «Introduction to Structures» را بررسی می‌کنیم؛ ساختارها، اتحادیه‌ها، شمارشی‌ها و نوع‌های مستعار داده‌های سفارشی می‌سازند.",
        ["Introduction to Structures: struct اعضای عمومی دارد، union حافظه را به اشتراک می‌گذارد و enum مجموعه‌ای از ثابت‌هاست.", "Introduction to Structures: enum class از enum سنتی امن‌تر است و designated initializer مقداردهی خوانا می‌دهد.", "کاربرد عملی: برای پرچم‌ها از enum class با عملگرهای بیتی و برای داده‌های کوچک از struct استفاده کنید."],
        "// Focus: Introduction to Structures\n#include <iostream>\n\nstruct Point { int x; int y; };\nint main() { Point p{2, 3}; std::cout << p.x + p.y; }\n",
        "5",
        "به padding و alignment در ساختارها توجه کنید.",
        "cpp");

    add(467,
        "Defining Structures",
        "در این درس «Defining Structures» را بررسی می‌کنیم؛ ساختارها، اتحادیه‌ها، شمارشی‌ها و نوع‌های مستعار داده‌های سفارشی می‌سازند.",
        ["Defining Structures: struct اعضای عمومی دارد، union حافظه را به اشتراک می‌گذارد و enum مجموعه‌ای از ثابت‌هاست.", "Defining Structures: enum class از enum سنتی امن‌تر است و designated initializer مقداردهی خوانا می‌دهد.", "کاربرد عملی: برای پرچم‌ها از enum class با عملگرهای بیتی و برای داده‌های کوچک از struct استفاده کنید."],
        "#include <iostream>\n#include <string>\n\nstruct Book { std::string title; int pages; };\nint main() { Book b{\"C++\", 300}; std::cout << b.title; }\n",
        "C++",
        "به padding و alignment در ساختارها توجه کنید.",
        "cpp");

    add(468,
        "Structure Members",
        "در این درس «Structure Members» را بررسی می‌کنیم؛ ساختارها، اتحادیه‌ها، شمارشی‌ها و نوع‌های مستعار داده‌های سفارشی می‌سازند.",
        ["Structure Members: struct اعضای عمومی دارد، union حافظه را به اشتراک می‌گذارد و enum مجموعه‌ای از ثابت‌هاست.", "Structure Members: enum class از enum سنتی امن‌تر است و designated initializer مقداردهی خوانا می‌دهد.", "کاربرد عملی: برای پرچم‌ها از enum class با عملگرهای بیتی و برای داده‌های کوچک از struct استفاده کنید."],
        "#include <iostream>\n#include <string>\n\nstruct User { std::string name; int age; };\nint main() { User u{\"Ali\", 20}; std::cout << u.name << \" \" << u.age; }\n",
        "Ali 20",
        "به padding و alignment در ساختارها توجه کنید.",
        "cpp");

    add(469,
        "Structure Variables",
        "در این درس «Structure Variables» را بررسی می‌کنیم؛ ساختارها، اتحادیه‌ها، شمارشی‌ها و نوع‌های مستعار داده‌های سفارشی می‌سازند.",
        ["Structure Variables: struct اعضای عمومی دارد، union حافظه را به اشتراک می‌گذارد و enum مجموعه‌ای از ثابت‌هاست.", "Structure Variables: enum class از enum سنتی امن‌تر است و designated initializer مقداردهی خوانا می‌دهد.", "کاربرد عملی: برای پرچم‌ها از enum class با عملگرهای بیتی و برای داده‌های کوچک از struct استفاده کنید."],
        "#include <iostream>\n\nstruct Point { int x; int y; };\nint main() { Point p{}; p.x = 4; p.y = 5; std::cout << p.x + p.y; }\n",
        "9",
        "به padding و alignment در ساختارها توجه کنید.",
        "cpp");

    add(470,
        "Structure Initialization",
        "در این درس «Structure Initialization» را بررسی می‌کنیم؛ ساختارها، اتحادیه‌ها، شمارشی‌ها و نوع‌های مستعار داده‌های سفارشی می‌سازند.",
        ["Structure Initialization: struct اعضای عمومی دارد، union حافظه را به اشتراک می‌گذارد و enum مجموعه‌ای از ثابت‌هاست.", "Structure Initialization: enum class از enum سنتی امن‌تر است و designated initializer مقداردهی خوانا می‌دهد.", "کاربرد عملی: برای پرچم‌ها از enum class با عملگرهای بیتی و برای داده‌های کوچک از struct استفاده کنید."],
        "#include <iostream>\n\nstruct Point { int x; int y; };\nint main() { Point p{3, 4}; std::cout << p.y; }\n",
        "4",
        "به padding و alignment در ساختارها توجه کنید.",
        "cpp");

    add(471,
        "Designated Initializers",
        "در این درس «Designated Initializers» را بررسی می‌کنیم؛ ساختارها، اتحادیه‌ها، شمارشی‌ها و نوع‌های مستعار داده‌های سفارشی می‌سازند.",
        ["Designated Initializers: struct اعضای عمومی دارد، union حافظه را به اشتراک می‌گذارد و enum مجموعه‌ای از ثابت‌هاست.", "Designated Initializers: enum class از enum سنتی امن‌تر است و designated initializer مقداردهی خوانا می‌دهد.", "کاربرد عملی: برای پرچم‌ها از enum class با عملگرهای بیتی و برای داده‌های کوچک از struct استفاده کنید."],
        "#include <iostream>\n\nstruct Size { int width; int height; };\nint main() { Size s{.height = 8, .width = 5}; std::cout << s.width << \"x\" << s.height; }\n",
        "5x8",
        "به padding و alignment در ساختارها توجه کنید.",
        "cpp");

    add(472,
        "Nested Structures",
        "در این درس «Nested Structures» را بررسی می‌کنیم؛ ساختارها، اتحادیه‌ها، شمارشی‌ها و نوع‌های مستعار داده‌های سفارشی می‌سازند.",
        ["Nested Structures: struct اعضای عمومی دارد، union حافظه را به اشتراک می‌گذارد و enum مجموعه‌ای از ثابت‌هاست.", "Nested Structures: enum class از enum سنتی امن‌تر است و designated initializer مقداردهی خوانا می‌دهد.", "کاربرد عملی: برای پرچم‌ها از enum class با عملگرهای بیتی و برای داده‌های کوچک از struct استفاده کنید."],
        "#include <iostream>\n\nstruct Point { int x; int y; };\nstruct Rect { Point topLeft; Point bottomRight; };\nint main() { Rect r{{1, 2}, {5, 6}}; std::cout << r.bottomRight.x; }\n",
        "5",
        "به padding و alignment در ساختارها توجه کنید.",
        "cpp");

    add(473,
        "Arrays of Structures",
        "در این درس «Arrays of Structures» را بررسی می‌کنیم؛ ساختارها، اتحادیه‌ها، شمارشی‌ها و نوع‌های مستعار داده‌های سفارشی می‌سازند.",
        ["Arrays of Structures: struct اعضای عمومی دارد، union حافظه را به اشتراک می‌گذارد و enum مجموعه‌ای از ثابت‌هاست.", "Arrays of Structures: enum class از enum سنتی امن‌تر است و designated initializer مقداردهی خوانا می‌دهد.", "کاربرد عملی: برای پرچم‌ها از enum class با عملگرهای بیتی و برای داده‌های کوچک از struct استفاده کنید."],
        "// Focus: Arrays of Structures\n#include <iostream>\n\nstruct Point { int x; int y; };\nint main() { Point pts[2] = {{1, 2}, {3, 4}}; std::cout << pts[1].x; }\n",
        "3",
        "به padding و alignment در ساختارها توجه کنید.",
        "cpp");

    add(474,
        "Pointers to Structures",
        "در این درس «Pointers to Structures» را بررسی می‌کنیم؛ ساختارها، اتحادیه‌ها، شمارشی‌ها و نوع‌های مستعار داده‌های سفارشی می‌سازند.",
        ["Pointers to Structures: struct اعضای عمومی دارد، union حافظه را به اشتراک می‌گذارد و enum مجموعه‌ای از ثابت‌هاست.", "Pointers to Structures: enum class از enum سنتی امن‌تر است و designated initializer مقداردهی خوانا می‌دهد.", "کاربرد عملی: برای پرچم‌ها از enum class با عملگرهای بیتی و برای داده‌های کوچک از struct استفاده کنید."],
        "#include <iostream>\n\nstruct Point { int x; };\nint main() { Point p{7}; Point* ptr = &p; std::cout << ptr->x; }\n",
        "7",
        "به padding و alignment در ساختارها توجه کنید.",
        "cpp");

    add(475,
        "Structure Member Access",
        "در این درس «Structure Member Access» را بررسی می‌کنیم؛ ساختارها، اتحادیه‌ها، شمارشی‌ها و نوع‌های مستعار داده‌های سفارشی می‌سازند.",
        ["Structure Member Access: struct اعضای عمومی دارد، union حافظه را به اشتراک می‌گذارد و enum مجموعه‌ای از ثابت‌هاست.", "Structure Member Access: enum class از enum سنتی امن‌تر است و designated initializer مقداردهی خوانا می‌دهد.", "کاربرد عملی: برای پرچم‌ها از enum class با عملگرهای بیتی و برای داده‌های کوچک از struct استفاده کنید."],
        "#include <iostream>\n\nstruct Point { int x; int y; };\nint main() { Point p{2, 5}; std::cout << p.x << \" \" << p.y; }\n",
        "2 5",
        "به padding و alignment در ساختارها توجه کنید.",
        "cpp");

    add(476,
        "Structure Padding",
        "در این درس «Structure Padding» را بررسی می‌کنیم؛ ساختارها، اتحادیه‌ها، شمارشی‌ها و نوع‌های مستعار داده‌های سفارشی می‌سازند.",
        ["Structure Padding: struct اعضای عمومی دارد، union حافظه را به اشتراک می‌گذارد و enum مجموعه‌ای از ثابت‌هاست.", "Structure Padding: enum class از enum سنتی امن‌تر است و designated initializer مقداردهی خوانا می‌دهد.", "کاربرد عملی: برای پرچم‌ها از enum class با عملگرهای بیتی و برای داده‌های کوچک از struct استفاده کنید."],
        "#include <iostream>\n\nstruct Data { char c; int i; };\nint main() { std::cout << sizeof(Data); }\n",
        "8",
        "به padding و alignment در ساختارها توجه کنید.",
        "cpp");

    add(477,
        "Structure Alignment",
        "در این درس «Structure Alignment» را بررسی می‌کنیم؛ ساختارها، اتحادیه‌ها، شمارشی‌ها و نوع‌های مستعار داده‌های سفارشی می‌سازند.",
        ["Structure Alignment: struct اعضای عمومی دارد، union حافظه را به اشتراک می‌گذارد و enum مجموعه‌ای از ثابت‌هاست.", "Structure Alignment: enum class از enum سنتی امن‌تر است و designated initializer مقداردهی خوانا می‌دهد.", "کاربرد عملی: برای پرچم‌ها از enum class با عملگرهای بیتی و برای داده‌های کوچک از struct استفاده کنید."],
        "#include <iostream>\n\nstruct alignas(16) Aligned { int value; };\nint main() { std::cout << alignof(Aligned); }\n",
        "16",
        "به padding و alignment در ساختارها توجه کنید.",
        "cpp");

    add(478,
        "Unions",
        "در این درس «Unions» را بررسی می‌کنیم؛ ساختارها، اتحادیه‌ها، شمارشی‌ها و نوع‌های مستعار داده‌های سفارشی می‌سازند.",
        ["Unions: struct اعضای عمومی دارد، union حافظه را به اشتراک می‌گذارد و enum مجموعه‌ای از ثابت‌هاست.", "Unions: enum class از enum سنتی امن‌تر است و designated initializer مقداردهی خوانا می‌دهد.", "کاربرد عملی: برای پرچم‌ها از enum class با عملگرهای بیتی و برای داده‌های کوچک از struct استفاده کنید."],
        "#include <iostream>\n\nunion Value { int i; float f; };\nint main() { Value v; v.i = 42; std::cout << v.i; }\n",
        "42",
        "به padding و alignment در ساختارها توجه کنید.",
        "cpp");

    add(479,
        "Union Members",
        "در این درس «Union Members» را بررسی می‌کنیم؛ ساختارها، اتحادیه‌ها، شمارشی‌ها و نوع‌های مستعار داده‌های سفارشی می‌سازند.",
        ["Union Members: struct اعضای عمومی دارد، union حافظه را به اشتراک می‌گذارد و enum مجموعه‌ای از ثابت‌هاست.", "Union Members: enum class از enum سنتی امن‌تر است و designated initializer مقداردهی خوانا می‌دهد.", "کاربرد عملی: برای پرچم‌ها از enum class با عملگرهای بیتی و برای داده‌های کوچک از struct استفاده کنید."],
        "#include <iostream>\n\nunion Number { int i; double d; };\nint main() { Number n; n.i = 7; std::cout << n.i; }\n",
        "7",
        "به padding و alignment در ساختارها توجه کنید.",
        "cpp");

    add(480,
        "Union Initialization",
        "در این درس «Union Initialization» را بررسی می‌کنیم؛ ساختارها، اتحادیه‌ها، شمارشی‌ها و نوع‌های مستعار داده‌های سفارشی می‌سازند.",
        ["Union Initialization: struct اعضای عمومی دارد، union حافظه را به اشتراک می‌گذارد و enum مجموعه‌ای از ثابت‌هاست.", "Union Initialization: enum class از enum سنتی امن‌تر است و designated initializer مقداردهی خوانا می‌دهد.", "کاربرد عملی: برای پرچم‌ها از enum class با عملگرهای بیتی و برای داده‌های کوچک از struct استفاده کنید."],
        "#include <iostream>\n\nunion Value { int i; double d; };\nint main() { Value v{42}; std::cout << v.i; }\n",
        "42",
        "به padding و alignment در ساختارها توجه کنید.",
        "cpp");

    add(481,
        "Anonymous Unions",
        "در این درس «Anonymous Unions» را بررسی می‌کنیم؛ ساختارها، اتحادیه‌ها، شمارشی‌ها و نوع‌های مستعار داده‌های سفارشی می‌سازند.",
        ["Anonymous Unions: struct اعضای عمومی دارد، union حافظه را به اشتراک می‌گذارد و enum مجموعه‌ای از ثابت‌هاست.", "Anonymous Unions: enum class از enum سنتی امن‌تر است و designated initializer مقداردهی خوانا می‌دهد.", "کاربرد عملی: برای پرچم‌ها از enum class با عملگرهای بیتی و برای داده‌های کوچک از struct استفاده کنید."],
        "#include <iostream>\n\nstruct Container { union { int i; float f; }; };\nint main() { Container c; c.i = 5; std::cout << c.i; }\n",
        "5",
        "به padding و alignment در ساختارها توجه کنید.",
        "cpp");

    add(482,
        "Tagged Unions",
        "در این درس «Tagged Unions» را بررسی می‌کنیم؛ ساختارها، اتحادیه‌ها، شمارشی‌ها و نوع‌های مستعار داده‌های سفارشی می‌سازند.",
        ["Tagged Unions: struct اعضای عمومی دارد، union حافظه را به اشتراک می‌گذارد و enum مجموعه‌ای از ثابت‌هاست.", "Tagged Unions: enum class از enum سنتی امن‌تر است و designated initializer مقداردهی خوانا می‌دهد.", "کاربرد عملی: برای پرچم‌ها از enum class با عملگرهای بیتی و برای داده‌های کوچک از struct استفاده کنید."],
        "#include <iostream>\n\nenum class Kind { Int, Double };\nstruct Tagged { Kind kind; union { int i; double d; }; };\nint main() { Tagged t{Kind::Int}; t.i = 9; std::cout << t.i; }\n",
        "9",
        "به padding و alignment در ساختارها توجه کنید.",
        "cpp");

    add(483,
        "Enumerations",
        "در این درس «Enumerations» را بررسی می‌کنیم؛ ساختارها، اتحادیه‌ها، شمارشی‌ها و نوع‌های مستعار داده‌های سفارشی می‌سازند.",
        ["Enumerations: struct اعضای عمومی دارد، union حافظه را به اشتراک می‌گذارد و enum مجموعه‌ای از ثابت‌هاست.", "Enumerations: enum class از enum سنتی امن‌تر است و designated initializer مقداردهی خوانا می‌دهد.", "کاربرد عملی: برای پرچم‌ها از enum class با عملگرهای بیتی و برای داده‌های کوچک از struct استفاده کنید."],
        "#include <iostream>\n\nenum Color { Red, Green, Blue };\nint main() { std::cout << Green; }\n",
        "1",
        "به padding و alignment در ساختارها توجه کنید.",
        "cpp");

    add(484,
        "enum",
        "در این درس «enum» را بررسی می‌کنیم؛ ساختارها، اتحادیه‌ها، شمارشی‌ها و نوع‌های مستعار داده‌های سفارشی می‌سازند.",
        ["enum: struct اعضای عمومی دارد، union حافظه را به اشتراک می‌گذارد و enum مجموعه‌ای از ثابت‌هاست.", "enum: enum class از enum سنتی امن‌تر است و designated initializer مقداردهی خوانا می‌دهد.", "کاربرد عملی: برای پرچم‌ها از enum class با عملگرهای بیتی و برای داده‌های کوچک از struct استفاده کنید."],
        "#include <iostream>\n\nenum Status { Ok = 200, Error = 404 };\nint main() { std::cout << Ok; }\n",
        "200",
        "به padding و alignment در ساختارها توجه کنید.",
        "cpp");

    add(485,
        "enum class",
        "در این درس «enum class» را بررسی می‌کنیم؛ ساختارها، اتحادیه‌ها، شمارشی‌ها و نوع‌های مستعار داده‌های سفارشی می‌سازند.",
        ["enum class: struct اعضای عمومی دارد، union حافظه را به اشتراک می‌گذارد و enum مجموعه‌ای از ثابت‌هاست.", "enum class: enum class از enum سنتی امن‌تر است و designated initializer مقداردهی خوانا می‌دهد.", "کاربرد عملی: برای پرچم‌ها از enum class با عملگرهای بیتی و برای داده‌های کوچک از struct استفاده کنید."],
        "#include <iostream>\n\nenum class Level { Low = 1, High = 5 };\nint main() { std::cout << static_cast<int>(Level::High); }\n",
        "5",
        "به padding و alignment در ساختارها توجه کنید.",
        "cpp");

    add(486,
        "enum struct",
        "در این درس «enum struct» را بررسی می‌کنیم؛ ساختارها، اتحادیه‌ها، شمارشی‌ها و نوع‌های مستعار داده‌های سفارشی می‌سازند.",
        ["enum struct: struct اعضای عمومی دارد، union حافظه را به اشتراک می‌گذارد و enum مجموعه‌ای از ثابت‌هاست.", "enum struct: enum class از enum سنتی امن‌تر است و designated initializer مقداردهی خوانا می‌دهد.", "کاربرد عملی: برای پرچم‌ها از enum class با عملگرهای بیتی و برای داده‌های کوچک از struct استفاده کنید."],
        "#include <iostream>\n\nenum struct Mode { Read, Write };\nint main() { std::cout << static_cast<int>(Mode::Write); }\n",
        "1",
        "به padding و alignment در ساختارها توجه کنید.",
        "cpp");

    add(487,
        "Enumerator Values",
        "در این درس «Enumerator Values» را بررسی می‌کنیم؛ ساختارها، اتحادیه‌ها، شمارشی‌ها و نوع‌های مستعار داده‌های سفارشی می‌سازند.",
        ["Enumerator Values: struct اعضای عمومی دارد، union حافظه را به اشتراک می‌گذارد و enum مجموعه‌ای از ثابت‌هاست.", "Enumerator Values: enum class از enum سنتی امن‌تر است و designated initializer مقداردهی خوانا می‌دهد.", "کاربرد عملی: برای پرچم‌ها از enum class با عملگرهای بیتی و برای داده‌های کوچک از struct استفاده کنید."],
        "#include <iostream>\n\nenum Value { A = 5, B, C = 10 };\nint main() { std::cout << A << \" \" << B << \" \" << C; }\n",
        "5 6 10",
        "به padding و alignment در ساختارها توجه کنید.",
        "cpp");

    add(488,
        "Underlying Enum Types",
        "در این درس «Underlying Enum Types» را بررسی می‌کنیم؛ ساختارها، اتحادیه‌ها، شمارشی‌ها و نوع‌های مستعار داده‌های سفارشی می‌سازند.",
        ["Underlying Enum Types: struct اعضای عمومی دارد، union حافظه را به اشتراک می‌گذارد و enum مجموعه‌ای از ثابت‌هاست.", "Underlying Enum Types: enum class از enum سنتی امن‌تر است و designated initializer مقداردهی خوانا می‌دهد.", "کاربرد عملی: برای پرچم‌ها از enum class با عملگرهای بیتی و برای داده‌های کوچک از struct استفاده کنید."],
        "#include <iostream>\n\nenum class Flags : unsigned char { One = 1 };\nint main() { std::cout << sizeof(Flags); }\n",
        "1",
        "به padding و alignment در ساختارها توجه کنید.",
        "cpp");

    add(489,
        "Bitmask Enums",
        "در این درس «Bitmask Enums» را بررسی می‌کنیم؛ ساختارها، اتحادیه‌ها، شمارشی‌ها و نوع‌های مستعار داده‌های سفارشی می‌سازند.",
        ["Bitmask Enums: struct اعضای عمومی دارد، union حافظه را به اشتراک می‌گذارد و enum مجموعه‌ای از ثابت‌هاست.", "Bitmask Enums: enum class از enum سنتی امن‌تر است و designated initializer مقداردهی خوانا می‌دهد.", "کاربرد عملی: برای پرچم‌ها از enum class با عملگرهای بیتی و برای داده‌های کوچک از struct استفاده کنید."],
        "#include <iostream>\n\nenum class Perm : unsigned { Read = 1, Write = 2, Exec = 4 };\nint main() { auto p = static_cast<unsigned>(Perm::Read | Perm::Write); std::cout << p; }\n",
        "3",
        "به padding و alignment در ساختارها توجه کنید.",
        "cpp");

    add(490,
        "typedef",
        "در این درس «typedef» را بررسی می‌کنیم؛ ساختارها، اتحادیه‌ها، شمارشی‌ها و نوع‌های مستعار داده‌های سفارشی می‌سازند.",
        ["typedef: struct اعضای عمومی دارد، union حافظه را به اشتراک می‌گذارد و enum مجموعه‌ای از ثابت‌هاست.", "typedef: enum class از enum سنتی امن‌تر است و designated initializer مقداردهی خوانا می‌دهد.", "کاربرد عملی: برای پرچم‌ها از enum class با عملگرهای بیتی و برای داده‌های کوچک از struct استفاده کنید."],
        "// Focus: typedef\n#include <iostream>\n\ntypedef unsigned long Id;\nint main() { Id id = 42; std::cout << id; }\n",
        "42",
        "به padding و alignment در ساختارها توجه کنید.",
        "cpp");

    add(491,
        "using Type Aliases",
        "در این درس «using Type Aliases» را بررسی می‌کنیم؛ ساختارها، اتحادیه‌ها، شمارشی‌ها و نوع‌های مستعار داده‌های سفارشی می‌سازند.",
        ["using Type Aliases: struct اعضای عمومی دارد، union حافظه را به اشتراک می‌گذارد و enum مجموعه‌ای از ثابت‌هاست.", "using Type Aliases: enum class از enum سنتی امن‌تر است و designated initializer مقداردهی خوانا می‌دهد.", "کاربرد عملی: برای پرچم‌ها از enum class با عملگرهای بیتی و برای داده‌های کوچک از struct استفاده کنید."],
        "// Focus: using Type Aliases\n#include <iostream>\n#include <string>\n\nusing Name = std::string;\nint main() { Name n = \"C++\"; std::cout << n; }\n",
        "C++",
        "به padding و alignment در ساختارها توجه کنید.",
        "cpp");

    add(492,
        "Type Alias Templates",
        "در این درس «Type Alias Templates» را بررسی می‌کنیم؛ ساختارها، اتحادیه‌ها، شمارشی‌ها و نوع‌های مستعار داده‌های سفارشی می‌سازند.",
        ["Type Alias Templates: struct اعضای عمومی دارد، union حافظه را به اشتراک می‌گذارد و enum مجموعه‌ای از ثابت‌هاست.", "Type Alias Templates: enum class از enum سنتی امن‌تر است و designated initializer مقداردهی خوانا می‌دهد.", "کاربرد عملی: برای پرچم‌ها از enum class با عملگرهای بیتی و برای داده‌های کوچک از struct استفاده کنید."],
        "#include <iostream>\n#include <utility>\n\ntemplate <typename T> using Pair = std::pair<T, T>;\nint main() { Pair<int> p{1, 2}; std::cout << p.first + p.second; }\n",
        "3",
        "به padding و alignment در ساختارها توجه کنید.",
        "cpp");

    add(493,
        "Anonymous Structures and Unions",
        "در این درس «Anonymous Structures and Unions» را بررسی می‌کنیم؛ ساختارها، اتحادیه‌ها، شمارشی‌ها و نوع‌های مستعار داده‌های سفارشی می‌سازند.",
        ["Anonymous Structures and Unions: struct اعضای عمومی دارد، union حافظه را به اشتراک می‌گذارد و enum مجموعه‌ای از ثابت‌هاست.", "Anonymous Structures and Unions: enum class از enum سنتی امن‌تر است و designated initializer مقداردهی خوانا می‌دهد.", "کاربرد عملی: برای پرچم‌ها از enum class با عملگرهای بیتی و برای داده‌های کوچک از struct استفاده کنید."],
        "#include <iostream>\n\nstruct Record { struct { int x; int y; }; };\nint main() { Record r; r.x = 3; r.y = 4; std::cout << r.x + r.y; }\n",
        "7",
        "به padding و alignment در ساختارها توجه کنید.",
        "cpp");

    add(494,
        "Aggregate Types",
        "در این درس «Aggregate Types» را بررسی می‌کنیم؛ ساختارها، اتحادیه‌ها، شمارشی‌ها و نوع‌های مستعار داده‌های سفارشی می‌سازند.",
        ["Aggregate Types: struct اعضای عمومی دارد، union حافظه را به اشتراک می‌گذارد و enum مجموعه‌ای از ثابت‌هاست.", "Aggregate Types: enum class از enum سنتی امن‌تر است و designated initializer مقداردهی خوانا می‌دهد.", "کاربرد عملی: برای پرچم‌ها از enum class با عملگرهای بیتی و برای داده‌های کوچک از struct استفاده کنید."],
        "#include <iostream>\n#include <string>\n\nstruct Person { std::string name; int age; };\nint main() { Person p{\"Sara\", 25}; std::cout << p.name; }\n",
        "Sara",
        "به padding و alignment در ساختارها توجه کنید.",
        "cpp");

    add(495,
        "Aggregate Initialization",
        "در این درس «Aggregate Initialization» را بررسی می‌کنیم؛ ساختارها، اتحادیه‌ها، شمارشی‌ها و نوع‌های مستعار داده‌های سفارشی می‌سازند.",
        ["Aggregate Initialization: struct اعضای عمومی دارد، union حافظه را به اشتراک می‌گذارد و enum مجموعه‌ای از ثابت‌هاست.", "Aggregate Initialization: enum class از enum سنتی امن‌تر است و designated initializer مقداردهی خوانا می‌دهد.", "کاربرد عملی: برای پرچم‌ها از enum class با عملگرهای بیتی و برای داده‌های کوچک از struct استفاده کنید."],
        "#include <iostream>\n\nstruct Point { int x; int y; };\nint main() { Point p{1, 2}; std::cout << p.x + p.y; }\n",
        "3",
        "به padding و alignment در ساختارها توجه کنید.",
        "cpp");

    add(496,
        "Aggregate Design Best Practices",
        "در این درس «Aggregate Design Best Practices» را بررسی می‌کنیم؛ ساختارها، اتحادیه‌ها، شمارشی‌ها و نوع‌های مستعار داده‌های سفارشی می‌سازند.",
        ["Aggregate Design Best Practices: struct اعضای عمومی دارد، union حافظه را به اشتراک می‌گذارد و enum مجموعه‌ای از ثابت‌هاست.", "Aggregate Design Best Practices: enum class از enum سنتی امن‌تر است و designated initializer مقداردهی خوانا می‌دهد.", "کاربرد عملی: برای پرچم‌ها از enum class با عملگرهای بیتی و برای داده‌های کوچک از struct استفاده کنید."],
        "#include <iostream>\n\nstruct Point { int x = 0; int y = 0; };\nint main() { Point p{}; std::cout << p.x; }\n",
        "0",
        "به padding و alignment در ساختارها توجه کنید.",
        "cpp");

})();
