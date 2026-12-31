(function () {
    const add = cppGroup("08. Type Conversion and Casting");

    add(171,
        "Introduction to Type Conversion",
        "در این درس «Introduction to Type Conversion» را بررسی می‌کنیم؛ تبدیل نوع در C++ می‌تواند ضمنی یا صریح و با ابزارهای امن‌تر انجام شود.",
        ["Introduction to Type Conversion: ارتقاهای صحیح و تبدیل‌های معمول حسابی به‌صورت خودکار انجام می‌شوند.", "Introduction to Type Conversion: static_cast، dynamic_cast، const_cast و reinterpret_cast هر کدام کاربرد مشخصی دارند.", "کاربرد عملی: برای تبدیل‌های عددی از static_cast و برای تبدیل‌های چندریختی از dynamic_cast استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    int i = 3;\n    double d = i;\n    std::cout << d;\n}\n",
        "3",
        "از C-style cast و reinterpret_cast جز در موارد بسیار خاص پرهیز کنید.",
        "cpp");

    add(172,
        "Implicit Type Conversion",
        "در این درس «Implicit Type Conversion» را بررسی می‌کنیم؛ تبدیل نوع در C++ می‌تواند ضمنی یا صریح و با ابزارهای امن‌تر انجام شود.",
        ["Implicit Type Conversion: ارتقاهای صحیح و تبدیل‌های معمول حسابی به‌صورت خودکار انجام می‌شوند.", "Implicit Type Conversion: static_cast، dynamic_cast، const_cast و reinterpret_cast هر کدام کاربرد مشخصی دارند.", "کاربرد عملی: برای تبدیل‌های عددی از static_cast و برای تبدیل‌های چندریختی از dynamic_cast استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    int i = 5;\n    double d = i + 0.5;\n    std::cout << d;\n}\n",
        "5.5",
        "از C-style cast و reinterpret_cast جز در موارد بسیار خاص پرهیز کنید.",
        "cpp");

    add(173,
        "Explicit Type Conversion",
        "در این درس «Explicit Type Conversion» را بررسی می‌کنیم؛ تبدیل نوع در C++ می‌تواند ضمنی یا صریح و با ابزارهای امن‌تر انجام شود.",
        ["Explicit Type Conversion: ارتقاهای صحیح و تبدیل‌های معمول حسابی به‌صورت خودکار انجام می‌شوند.", "Explicit Type Conversion: static_cast، dynamic_cast، const_cast و reinterpret_cast هر کدام کاربرد مشخصی دارند.", "کاربرد عملی: برای تبدیل‌های عددی از static_cast و برای تبدیل‌های چندریختی از dynamic_cast استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    double d = 3.9;\n    int i = static_cast<int>(d);\n    std::cout << i;\n}\n",
        "3",
        "از C-style cast و reinterpret_cast جز در موارد بسیار خاص پرهیز کنید.",
        "cpp");

    add(174,
        "Numeric Conversions",
        "در این درس «Numeric Conversions» را بررسی می‌کنیم؛ تبدیل نوع در C++ می‌تواند ضمنی یا صریح و با ابزارهای امن‌تر انجام شود.",
        ["Numeric Conversions: ارتقاهای صحیح و تبدیل‌های معمول حسابی به‌صورت خودکار انجام می‌شوند.", "Numeric Conversions: static_cast، dynamic_cast، const_cast و reinterpret_cast هر کدام کاربرد مشخصی دارند.", "کاربرد عملی: برای تبدیل‌های عددی از static_cast و برای تبدیل‌های چندریختی از dynamic_cast استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    int i = 7;\n    double d = static_cast<double>(i) / 2;\n    std::cout << d;\n}\n",
        "3.5",
        "از C-style cast و reinterpret_cast جز در موارد بسیار خاص پرهیز کنید.",
        "cpp");

    add(175,
        "Integral Promotions",
        "در این درس «Integral Promotions» را بررسی می‌کنیم؛ تبدیل نوع در C++ می‌تواند ضمنی یا صریح و با ابزارهای امن‌تر انجام شود.",
        ["Integral Promotions: ارتقاهای صحیح و تبدیل‌های معمول حسابی به‌صورت خودکار انجام می‌شوند.", "Integral Promotions: static_cast، dynamic_cast، const_cast و reinterpret_cast هر کدام کاربرد مشخصی دارند.", "کاربرد عملی: برای تبدیل‌های عددی از static_cast و برای تبدیل‌های چندریختی از dynamic_cast استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    char c = 'A';\n    int value = c;\n    std::cout << value;\n}\n",
        "65",
        "از C-style cast و reinterpret_cast جز در موارد بسیار خاص پرهیز کنید.",
        "cpp");

    add(176,
        "Floating-Point Conversions",
        "در این درس «Floating-Point Conversions» را بررسی می‌کنیم؛ تبدیل نوع در C++ می‌تواند ضمنی یا صریح و با ابزارهای امن‌تر انجام شود.",
        ["Floating-Point Conversions: ارتقاهای صحیح و تبدیل‌های معمول حسابی به‌صورت خودکار انجام می‌شوند.", "Floating-Point Conversions: static_cast، dynamic_cast، const_cast و reinterpret_cast هر کدام کاربرد مشخصی دارند.", "کاربرد عملی: برای تبدیل‌های عددی از static_cast و برای تبدیل‌های چندریختی از dynamic_cast استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    float f = 1.25f;\n    double d = f;\n    std::cout << d;\n}\n",
        "1.25",
        "از C-style cast و reinterpret_cast جز در موارد بسیار خاص پرهیز کنید.",
        "cpp");

    add(177,
        "Usual Arithmetic Conversions",
        "در این درس «Usual Arithmetic Conversions» را بررسی می‌کنیم؛ تبدیل نوع در C++ می‌تواند ضمنی یا صریح و با ابزارهای امن‌تر انجام شود.",
        ["Usual Arithmetic Conversions: ارتقاهای صحیح و تبدیل‌های معمول حسابی به‌صورت خودکار انجام می‌شوند.", "Usual Arithmetic Conversions: static_cast، dynamic_cast، const_cast و reinterpret_cast هر کدام کاربرد مشخصی دارند.", "کاربرد عملی: برای تبدیل‌های عددی از static_cast و برای تبدیل‌های چندریختی از dynamic_cast استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    int i = 3;\n    double d = 2.0;\n    std::cout << i / d;\n}\n",
        "1.5",
        "از C-style cast و reinterpret_cast جز در موارد بسیار خاص پرهیز کنید.",
        "cpp");

    add(178,
        "Narrowing Conversions",
        "در این درس «Narrowing Conversions» را بررسی می‌کنیم؛ تبدیل نوع در C++ می‌تواند ضمنی یا صریح و با ابزارهای امن‌تر انجام شود.",
        ["Narrowing Conversions: ارتقاهای صحیح و تبدیل‌های معمول حسابی به‌صورت خودکار انجام می‌شوند.", "Narrowing Conversions: static_cast، dynamic_cast، const_cast و reinterpret_cast هر کدام کاربرد مشخصی دارند.", "کاربرد عملی: برای تبدیل‌های عددی از static_cast و برای تبدیل‌های چندریختی از dynamic_cast استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    double d = 3.7;\n    int i = static_cast<int>(d);\n    std::cout << i;\n}\n",
        "3",
        "از C-style cast و reinterpret_cast جز در موارد بسیار خاص پرهیز کنید.",
        "cpp");

    add(179,
        "Widening Conversions",
        "در این درس «Widening Conversions» را بررسی می‌کنیم؛ تبدیل نوع در C++ می‌تواند ضمنی یا صریح و با ابزارهای امن‌تر انجام شود.",
        ["Widening Conversions: ارتقاهای صحیح و تبدیل‌های معمول حسابی به‌صورت خودکار انجام می‌شوند.", "Widening Conversions: static_cast، dynamic_cast، const_cast و reinterpret_cast هر کدام کاربرد مشخصی دارند.", "کاربرد عملی: برای تبدیل‌های عددی از static_cast و برای تبدیل‌های چندریختی از dynamic_cast استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    int i = 300;\n    long long big = i;\n    std::cout << big;\n}\n",
        "300",
        "از C-style cast و reinterpret_cast جز در موارد بسیار خاص پرهیز کنید.",
        "cpp");

    add(180,
        "Type Aliases",
        "در این درس «Type Aliases» را بررسی می‌کنیم؛ تبدیل نوع در C++ می‌تواند ضمنی یا صریح و با ابزارهای امن‌تر انجام شود.",
        ["Type Aliases: ارتقاهای صحیح و تبدیل‌های معمول حسابی به‌صورت خودکار انجام می‌شوند.", "Type Aliases: static_cast، dynamic_cast، const_cast و reinterpret_cast هر کدام کاربرد مشخصی دارند.", "کاربرد عملی: برای تبدیل‌های عددی از static_cast و برای تبدیل‌های چندریختی از dynamic_cast استفاده کنید."],
        "#include <iostream>\n\nusing Age = int;\nint main() { Age age = 30; std::cout << age; }\n",
        "30",
        "از C-style cast و reinterpret_cast جز در موارد بسیار خاص پرهیز کنید.",
        "cpp");

    add(181,
        "typedef",
        "در این درس «typedef» را بررسی می‌کنیم؛ تبدیل نوع در C++ می‌تواند ضمنی یا صریح و با ابزارهای امن‌تر انجام شود.",
        ["typedef: ارتقاهای صحیح و تبدیل‌های معمول حسابی به‌صورت خودکار انجام می‌شوند.", "typedef: static_cast، dynamic_cast، const_cast و reinterpret_cast هر کدام کاربرد مشخصی دارند.", "کاربرد عملی: برای تبدیل‌های عددی از static_cast و برای تبدیل‌های چندریختی از dynamic_cast استفاده کنید."],
        "#include <iostream>\n\ntypedef unsigned long Id;\nint main() { Id id = 42; std::cout << id; }\n",
        "42",
        "از C-style cast و reinterpret_cast جز در موارد بسیار خاص پرهیز کنید.",
        "cpp");

    add(182,
        "using Type Alias",
        "در این درس «using Type Alias» را بررسی می‌کنیم؛ تبدیل نوع در C++ می‌تواند ضمنی یا صریح و با ابزارهای امن‌تر انجام شود.",
        ["using Type Alias: ارتقاهای صحیح و تبدیل‌های معمول حسابی به‌صورت خودکار انجام می‌شوند.", "using Type Alias: static_cast، dynamic_cast، const_cast و reinterpret_cast هر کدام کاربرد مشخصی دارند.", "کاربرد عملی: برای تبدیل‌های عددی از static_cast و برای تبدیل‌های چندریختی از dynamic_cast استفاده کنید."],
        "#include <iostream>\n#include <string>\n\nusing Name = std::string;\nint main() { Name n = \"C++\"; std::cout << n; }\n",
        "C++",
        "از C-style cast و reinterpret_cast جز در موارد بسیار خاص پرهیز کنید.",
        "cpp");

    add(183,
        "C-Style Cast",
        "در این درس «C-Style Cast» را بررسی می‌کنیم؛ تبدیل نوع در C++ می‌تواند ضمنی یا صریح و با ابزارهای امن‌تر انجام شود.",
        ["C-Style Cast: ارتقاهای صحیح و تبدیل‌های معمول حسابی به‌صورت خودکار انجام می‌شوند.", "C-Style Cast: static_cast، dynamic_cast، const_cast و reinterpret_cast هر کدام کاربرد مشخصی دارند.", "کاربرد عملی: برای تبدیل‌های عددی از static_cast و برای تبدیل‌های چندریختی از dynamic_cast استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    double d = 4.9;\n    int i = (int)d;\n    std::cout << i;\n}\n",
        "4",
        "از C-style cast و reinterpret_cast جز در موارد بسیار خاص پرهیز کنید.",
        "cpp");

    add(184,
        "static_cast",
        "در این درس «static_cast» را بررسی می‌کنیم؛ تبدیل نوع در C++ می‌تواند ضمنی یا صریح و با ابزارهای امن‌تر انجام شود.",
        ["static_cast: ارتقاهای صحیح و تبدیل‌های معمول حسابی به‌صورت خودکار انجام می‌شوند.", "static_cast: static_cast، dynamic_cast، const_cast و reinterpret_cast هر کدام کاربرد مشخصی دارند.", "کاربرد عملی: برای تبدیل‌های عددی از static_cast و برای تبدیل‌های چندریختی از dynamic_cast استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    double d = 3.14;\n    int i = static_cast<int>(d);\n    std::cout << i;\n}\n",
        "3",
        "از C-style cast و reinterpret_cast جز در موارد بسیار خاص پرهیز کنید.",
        "cpp");

    add(185,
        "dynamic_cast",
        "در این درس «dynamic_cast» را بررسی می‌کنیم؛ تبدیل نوع در C++ می‌تواند ضمنی یا صریح و با ابزارهای امن‌تر انجام شود.",
        ["dynamic_cast: ارتقاهای صحیح و تبدیل‌های معمول حسابی به‌صورت خودکار انجام می‌شوند.", "dynamic_cast: static_cast، dynamic_cast، const_cast و reinterpret_cast هر کدام کاربرد مشخصی دارند.", "کاربرد عملی: برای تبدیل‌های عددی از static_cast و برای تبدیل‌های چندریختی از dynamic_cast استفاده کنید."],
        "#include <iostream>\n\nstruct Base { virtual ~Base() = default; };\nstruct Derived : Base { int value = 7; };\nint main() { Base* b = new Derived(); auto* d = dynamic_cast<Derived*>(b); std::cout << d->value; delete b; }\n",
        "7",
        "از C-style cast و reinterpret_cast جز در موارد بسیار خاص پرهیز کنید.",
        "cpp");

    add(186,
        "const_cast",
        "در این درس «const_cast» را بررسی می‌کنیم؛ تبدیل نوع در C++ می‌تواند ضمنی یا صریح و با ابزارهای امن‌تر انجام شود.",
        ["const_cast: ارتقاهای صحیح و تبدیل‌های معمول حسابی به‌صورت خودکار انجام می‌شوند.", "const_cast: static_cast، dynamic_cast، const_cast و reinterpret_cast هر کدام کاربرد مشخصی دارند.", "کاربرد عملی: برای تبدیل‌های عددی از static_cast و برای تبدیل‌های چندریختی از dynamic_cast استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    const int value = 5;\n    int& ref = const_cast<int&>(value);\n    ref = 6;\n    std::cout << value;\n}\n",
        "5",
        "از C-style cast و reinterpret_cast جز در موارد بسیار خاص پرهیز کنید.",
        "cpp");

    add(187,
        "reinterpret_cast",
        "در این درس «reinterpret_cast» را بررسی می‌کنیم؛ تبدیل نوع در C++ می‌تواند ضمنی یا صریح و با ابزارهای امن‌تر انجام شود.",
        ["reinterpret_cast: ارتقاهای صحیح و تبدیل‌های معمول حسابی به‌صورت خودکار انجام می‌شوند.", "reinterpret_cast: static_cast، dynamic_cast، const_cast و reinterpret_cast هر کدام کاربرد مشخصی دارند.", "کاربرد عملی: برای تبدیل‌های عددی از static_cast و برای تبدیل‌های چندریختی از dynamic_cast استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    int value = 65;\n    char* bytes = reinterpret_cast<char*>(&value);\n    std::cout << bytes[0];\n}\n",
        "A",
        "از C-style cast و reinterpret_cast جز در موارد بسیار خاص پرهیز کنید.",
        "cpp");

    add(188,
        "Casting Between Numeric Types",
        "در این درس «Casting Between Numeric Types» را بررسی می‌کنیم؛ تبدیل نوع در C++ می‌تواند ضمنی یا صریح و با ابزارهای امن‌تر انجام شود.",
        ["Casting Between Numeric Types: ارتقاهای صحیح و تبدیل‌های معمول حسابی به‌صورت خودکار انجام می‌شوند.", "Casting Between Numeric Types: static_cast، dynamic_cast، const_cast و reinterpret_cast هر کدام کاربرد مشخصی دارند.", "کاربرد عملی: برای تبدیل‌های عددی از static_cast و برای تبدیل‌های چندریختی از dynamic_cast استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    double d = 9.99;\n    int i = static_cast<int>(d);\n    std::cout << i;\n}\n",
        "9",
        "از C-style cast و reinterpret_cast جز در موارد بسیار خاص پرهیز کنید.",
        "cpp");

    add(189,
        "Casting Between Pointer Types",
        "در این درس «Casting Between Pointer Types» را بررسی می‌کنیم؛ تبدیل نوع در C++ می‌تواند ضمنی یا صریح و با ابزارهای امن‌تر انجام شود.",
        ["Casting Between Pointer Types: ارتقاهای صحیح و تبدیل‌های معمول حسابی به‌صورت خودکار انجام می‌شوند.", "Casting Between Pointer Types: static_cast، dynamic_cast، const_cast و reinterpret_cast هر کدام کاربرد مشخصی دارند.", "کاربرد عملی: برای تبدیل‌های عددی از static_cast و برای تبدیل‌های چندریختی از dynamic_cast استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    int value = 42;\n    void* raw = &value;\n    int* ptr = static_cast<int*>(raw);\n    std::cout << *ptr;\n}\n",
        "42",
        "از C-style cast و reinterpret_cast جز در موارد بسیار خاص پرهیز کنید.",
        "cpp");

    add(190,
        "Casting Between Class Types",
        "در این درس «Casting Between Class Types» را بررسی می‌کنیم؛ تبدیل نوع در C++ می‌تواند ضمنی یا صریح و با ابزارهای امن‌تر انجام شود.",
        ["Casting Between Class Types: ارتقاهای صحیح و تبدیل‌های معمول حسابی به‌صورت خودکار انجام می‌شوند.", "Casting Between Class Types: static_cast، dynamic_cast، const_cast و reinterpret_cast هر کدام کاربرد مشخصی دارند.", "کاربرد عملی: برای تبدیل‌های عددی از static_cast و برای تبدیل‌های چندریختی از dynamic_cast استفاده کنید."],
        "#include <iostream>\n\nstruct Base { virtual ~Base() = default; };\nstruct Derived : Base { int id = 3; };\nint main() { Derived d; Base& b = d; std::cout << dynamic_cast<Derived&>(b).id; }\n",
        "3",
        "از C-style cast و reinterpret_cast جز در موارد بسیار خاص پرهیز کنید.",
        "cpp");

    add(191,
        "Safe Type Conversion",
        "در این درس «Safe Type Conversion» را بررسی می‌کنیم؛ تبدیل نوع در C++ می‌تواند ضمنی یا صریح و با ابزارهای امن‌تر انجام شود.",
        ["Safe Type Conversion: ارتقاهای صحیح و تبدیل‌های معمول حسابی به‌صورت خودکار انجام می‌شوند.", "Safe Type Conversion: static_cast، dynamic_cast، const_cast و reinterpret_cast هر کدام کاربرد مشخصی دارند.", "کاربرد عملی: برای تبدیل‌های عددی از static_cast و برای تبدیل‌های چندریختی از dynamic_cast استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    double d = 7.8;\n    int i = static_cast<int>(d);\n    std::cout << i;\n}\n",
        "7",
        "از C-style cast و reinterpret_cast جز در موارد بسیار خاص پرهیز کنید.",
        "cpp");

    add(192,
        "Conversion Constructors",
        "در این درس «Conversion Constructors» را بررسی می‌کنیم؛ تبدیل نوع در C++ می‌تواند ضمنی یا صریح و با ابزارهای امن‌تر انجام شود.",
        ["Conversion Constructors: ارتقاهای صحیح و تبدیل‌های معمول حسابی به‌صورت خودکار انجام می‌شوند.", "Conversion Constructors: static_cast، dynamic_cast، const_cast و reinterpret_cast هر کدام کاربرد مشخصی دارند.", "کاربرد عملی: برای تبدیل‌های عددی از static_cast و برای تبدیل‌های چندریختی از dynamic_cast استفاده کنید."],
        "#include <iostream>\n\nclass Meter { public: explicit Meter(double v) : value(v) {} double get() const { return value; } private: double value; };\nint main() { Meter m(3.5); std::cout << m.get(); }\n",
        "3.5",
        "از C-style cast و reinterpret_cast جز در موارد بسیار خاص پرهیز کنید.",
        "cpp");

    add(193,
        "Explicit Constructors",
        "در این درس «Explicit Constructors» را بررسی می‌کنیم؛ تبدیل نوع در C++ می‌تواند ضمنی یا صریح و با ابزارهای امن‌تر انجام شود.",
        ["Explicit Constructors: ارتقاهای صحیح و تبدیل‌های معمول حسابی به‌صورت خودکار انجام می‌شوند.", "Explicit Constructors: static_cast، dynamic_cast، const_cast و reinterpret_cast هر کدام کاربرد مشخصی دارند.", "کاربرد عملی: برای تبدیل‌های عددی از static_cast و برای تبدیل‌های چندریختی از dynamic_cast استفاده کنید."],
        "#include <iostream>\n\nclass Box { public: explicit Box(int v) : value(v) {} int value; };\nint main() { Box b(5); std::cout << b.value; }\n",
        "5",
        "از C-style cast و reinterpret_cast جز در موارد بسیار خاص پرهیز کنید.",
        "cpp");

    add(194,
        "Conversion Operators",
        "در این درس «Conversion Operators» را بررسی می‌کنیم؛ تبدیل نوع در C++ می‌تواند ضمنی یا صریح و با ابزارهای امن‌تر انجام شود.",
        ["Conversion Operators: ارتقاهای صحیح و تبدیل‌های معمول حسابی به‌صورت خودکار انجام می‌شوند.", "Conversion Operators: static_cast، dynamic_cast، const_cast و reinterpret_cast هر کدام کاربرد مشخصی دارند.", "کاربرد عملی: برای تبدیل‌های عددی از static_cast و برای تبدیل‌های چندریختی از dynamic_cast استفاده کنید."],
        "#include <iostream>\n\nclass Flag { public: operator bool() const { return true; } };\nint main() { Flag f; std::cout << std::boolalpha << static_cast<bool>(f); }\n",
        "true",
        "از C-style cast و reinterpret_cast جز در موارد بسیار خاص پرهیز کنید.",
        "cpp");

    add(195,
        "Explicit Conversion Operators",
        "در این درس «Explicit Conversion Operators» را بررسی می‌کنیم؛ تبدیل نوع در C++ می‌تواند ضمنی یا صریح و با ابزارهای امن‌تر انجام شود.",
        ["Explicit Conversion Operators: ارتقاهای صحیح و تبدیل‌های معمول حسابی به‌صورت خودکار انجام می‌شوند.", "Explicit Conversion Operators: static_cast، dynamic_cast، const_cast و reinterpret_cast هر کدام کاربرد مشخصی دارند.", "کاربرد عملی: برای تبدیل‌های عددی از static_cast و برای تبدیل‌های چندریختی از dynamic_cast استفاده کنید."],
        "#include <iostream>\n\nclass Flag { public: explicit operator bool() const { return true; } };\nint main() { Flag f; std::cout << std::boolalpha << static_cast<bool>(f); }\n",
        "true",
        "از C-style cast و reinterpret_cast جز در موارد بسیار خاص پرهیز کنید.",
        "cpp");

})();
