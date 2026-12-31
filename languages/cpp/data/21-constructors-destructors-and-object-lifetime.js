(function () {
    const add = cppGroup("21. Constructors, Destructors and Object Lifetime");

    add(526,
        "Constructors",
        "در این درس «Constructors» را بررسی می‌کنیم؛ سازنده‌ها اشیاء را مقداردهی و سازنده‌های تخریب منابع را آزاد می‌کنند.",
        ["Constructors: سازندهٔ کپی، انتقال، delegating و explicit کنترل ساخت و تبدیل را ممکن می‌سازند.", "Constructors: قواعد سه‌گانه، پنج‌گانه و صفر راهنمای مدیریت منابع در کلاس‌ها هستند.", "کاربرد عملی: از member initializer list و RAII برای مدیریت درست طول عمر استفاده کنید."],
        "#include <iostream>\n\nclass Point { public: Point(int x, int y) : x(x), y(y) {} int sum() const { return x + y; } private: int x, y; };\nint main() { Point p(2, 3); std::cout << p.sum(); }\n",
        "5",
        "در کلاس‌های پایه‌ای که چندریختی دارند سازندهٔ تخریب را virtual تعریف کنید.",
        "cpp");

    add(527,
        "Default Constructors",
        "در این درس «Default Constructors» را بررسی می‌کنیم؛ سازنده‌ها اشیاء را مقداردهی و سازنده‌های تخریب منابع را آزاد می‌کنند.",
        ["Default Constructors: سازندهٔ کپی، انتقال، delegating و explicit کنترل ساخت و تبدیل را ممکن می‌سازند.", "Default Constructors: قواعد سه‌گانه، پنج‌گانه و صفر راهنمای مدیریت منابع در کلاس‌ها هستند.", "کاربرد عملی: از member initializer list و RAII برای مدیریت درست طول عمر استفاده کنید."],
        "#include <iostream>\n\nclass Box { public: Box() : value(7) {} int get() const { return value; } private: int value; };\nint main() { Box b; std::cout << b.get(); }\n",
        "7",
        "در کلاس‌های پایه‌ای که چندریختی دارند سازندهٔ تخریب را virtual تعریف کنید.",
        "cpp");

    add(528,
        "Parameterized Constructors",
        "در این درس «Parameterized Constructors» را بررسی می‌کنیم؛ سازنده‌ها اشیاء را مقداردهی و سازنده‌های تخریب منابع را آزاد می‌کنند.",
        ["Parameterized Constructors: سازندهٔ کپی، انتقال، delegating و explicit کنترل ساخت و تبدیل را ممکن می‌سازند.", "Parameterized Constructors: قواعد سه‌گانه، پنج‌گانه و صفر راهنمای مدیریت منابع در کلاس‌ها هستند.", "کاربرد عملی: از member initializer list و RAII برای مدیریت درست طول عمر استفاده کنید."],
        "#include <iostream>\n\nclass Item { public: Item(int v) : value(v) {} int get() const { return value; } private: int value; };\nint main() { Item item(12); std::cout << item.get(); }\n",
        "12",
        "در کلاس‌های پایه‌ای که چندریختی دارند سازندهٔ تخریب را virtual تعریف کنید.",
        "cpp");

    add(529,
        "Constructor Overloading",
        "در این درس «Constructor Overloading» را بررسی می‌کنیم؛ سازنده‌ها اشیاء را مقداردهی و سازنده‌های تخریب منابع را آزاد می‌کنند.",
        ["Constructor Overloading: سازندهٔ کپی، انتقال، delegating و explicit کنترل ساخت و تبدیل را ممکن می‌سازند.", "Constructor Overloading: قواعد سه‌گانه، پنج‌گانه و صفر راهنمای مدیریت منابع در کلاس‌ها هستند.", "کاربرد عملی: از member initializer list و RAII برای مدیریت درست طول عمر استفاده کنید."],
        "#include <iostream>\n\nclass Box { public: Box() : value(1) {} Box(int v) : value(v) {} int get() const { return value; } private: int value; };\nint main() { Box a; Box b(5); std::cout << a.get() + b.get(); }\n",
        "6",
        "در کلاس‌های پایه‌ای که چندریختی دارند سازندهٔ تخریب را virtual تعریف کنید.",
        "cpp");

    add(530,
        "Copy Constructors",
        "در این درس «Copy Constructors» را بررسی می‌کنیم؛ سازنده‌ها اشیاء را مقداردهی و سازنده‌های تخریب منابع را آزاد می‌کنند.",
        ["Copy Constructors: سازندهٔ کپی، انتقال، delegating و explicit کنترل ساخت و تبدیل را ممکن می‌سازند.", "Copy Constructors: قواعد سه‌گانه، پنج‌گانه و صفر راهنمای مدیریت منابع در کلاس‌ها هستند.", "کاربرد عملی: از member initializer list و RAII برای مدیریت درست طول عمر استفاده کنید."],
        "#include <iostream>\n\nclass Box { public: Box(int v) : value(v) {} Box(const Box& other) : value(other.value) {} int value; };\nint main() { Box a(4); Box b = a; std::cout << b.value; }\n",
        "4",
        "در کلاس‌های پایه‌ای که چندریختی دارند سازندهٔ تخریب را virtual تعریف کنید.",
        "cpp");

    add(531,
        "Move Constructors",
        "در این درس «Move Constructors» را بررسی می‌کنیم؛ سازنده‌ها اشیاء را مقداردهی و سازنده‌های تخریب منابع را آزاد می‌کنند.",
        ["Move Constructors: سازندهٔ کپی، انتقال، delegating و explicit کنترل ساخت و تبدیل را ممکن می‌سازند.", "Move Constructors: قواعد سه‌گانه، پنج‌گانه و صفر راهنمای مدیریت منابع در کلاس‌ها هستند.", "کاربرد عملی: از member initializer list و RAII برای مدیریت درست طول عمر استفاده کنید."],
        "#include <iostream>\n\n#include <utility>\nclass Buffer { public: Buffer(int v) : value(v) {} Buffer(Buffer&& other) noexcept : value(other.value) { other.value = 0; } int value; };\nint main() { Buffer a(9); Buffer b(std::move(a)); std::cout << b.value << \" \" << a.value; }\n",
        "9 0",
        "در کلاس‌های پایه‌ای که چندریختی دارند سازندهٔ تخریب را virtual تعریف کنید.",
        "cpp");

    add(532,
        "Delegating Constructors",
        "در این درس «Delegating Constructors» را بررسی می‌کنیم؛ سازنده‌ها اشیاء را مقداردهی و سازنده‌های تخریب منابع را آزاد می‌کنند.",
        ["Delegating Constructors: سازندهٔ کپی، انتقال، delegating و explicit کنترل ساخت و تبدیل را ممکن می‌سازند.", "Delegating Constructors: قواعد سه‌گانه، پنج‌گانه و صفر راهنمای مدیریت منابع در کلاس‌ها هستند.", "کاربرد عملی: از member initializer list و RAII برای مدیریت درست طول عمر استفاده کنید."],
        "#include <iostream>\n\nclass Point { public: Point() : Point(1, 2) {} Point(int x, int y) : x(x), y(y) {} int x, y; };\nint main() { Point p; std::cout << p.x << \" \" << p.y; }\n",
        "1 2",
        "در کلاس‌های پایه‌ای که چندریختی دارند سازندهٔ تخریب را virtual تعریف کنید.",
        "cpp");

    add(533,
        "Converting Constructors",
        "در این درس «Converting Constructors» را بررسی می‌کنیم؛ سازنده‌ها اشیاء را مقداردهی و سازنده‌های تخریب منابع را آزاد می‌کنند.",
        ["Converting Constructors: سازندهٔ کپی، انتقال، delegating و explicit کنترل ساخت و تبدیل را ممکن می‌سازند.", "Converting Constructors: قواعد سه‌گانه، پنج‌گانه و صفر راهنمای مدیریت منابع در کلاس‌ها هستند.", "کاربرد عملی: از member initializer list و RAII برای مدیریت درست طول عمر استفاده کنید."],
        "#include <iostream>\n\nclass Meter { public: explicit Meter(double v) : value(v) {} double get() const { return value; } private: double value; };\nint main() { Meter m(2.5); std::cout << m.get(); }\n",
        "2.5",
        "در کلاس‌های پایه‌ای که چندریختی دارند سازندهٔ تخریب را virtual تعریف کنید.",
        "cpp");

    add(534,
        "explicit Constructors",
        "در این درس «explicit Constructors» را بررسی می‌کنیم؛ سازنده‌ها اشیاء را مقداردهی و سازنده‌های تخریب منابع را آزاد می‌کنند.",
        ["explicit Constructors: سازندهٔ کپی، انتقال، delegating و explicit کنترل ساخت و تبدیل را ممکن می‌سازند.", "explicit Constructors: قواعد سه‌گانه، پنج‌گانه و صفر راهنمای مدیریت منابع در کلاس‌ها هستند.", "کاربرد عملی: از member initializer list و RAII برای مدیریت درست طول عمر استفاده کنید."],
        "// Focus: explicit Constructors\n#include <iostream>\n\nclass Box { public: explicit Box(int v) : value(v) {} int value; };\nint main() { Box b(5); std::cout << b.value; }\n",
        "5",
        "در کلاس‌های پایه‌ای که چندریختی دارند سازندهٔ تخریب را virtual تعریف کنید.",
        "cpp");

    add(535,
        "Initializer Lists",
        "در این درس «Initializer Lists» را بررسی می‌کنیم؛ سازنده‌ها اشیاء را مقداردهی و سازنده‌های تخریب منابع را آزاد می‌کنند.",
        ["Initializer Lists: سازندهٔ کپی، انتقال، delegating و explicit کنترل ساخت و تبدیل را ممکن می‌سازند.", "Initializer Lists: قواعد سه‌گانه، پنج‌گانه و صفر راهنمای مدیریت منابع در کلاس‌ها هستند.", "کاربرد عملی: از member initializer list و RAII برای مدیریت درست طول عمر استفاده کنید."],
        "#include <iostream>\n\n#include <initializer_list>\nint sum(std::initializer_list<int> values) { int total = 0; for (int v : values) total += v; return total; }\nint main() { std::cout << sum({1, 2, 3, 4}); }\n",
        "10",
        "در کلاس‌های پایه‌ای که چندریختی دارند سازندهٔ تخریب را virtual تعریف کنید.",
        "cpp");

    add(536,
        "Member Initializer Lists",
        "در این درس «Member Initializer Lists» را بررسی می‌کنیم؛ سازنده‌ها اشیاء را مقداردهی و سازنده‌های تخریب منابع را آزاد می‌کنند.",
        ["Member Initializer Lists: سازندهٔ کپی، انتقال، delegating و explicit کنترل ساخت و تبدیل را ممکن می‌سازند.", "Member Initializer Lists: قواعد سه‌گانه، پنج‌گانه و صفر راهنمای مدیریت منابع در کلاس‌ها هستند.", "کاربرد عملی: از member initializer list و RAII برای مدیریت درست طول عمر استفاده کنید."],
        "#include <iostream>\n\nclass Rectangle { public: Rectangle(int w, int h) : width(w), height(h) {} int area() const { return width * height; } private: int width, height; };\nint main() { Rectangle r(3, 4); std::cout << r.area(); }\n",
        "12",
        "در کلاس‌های پایه‌ای که چندریختی دارند سازندهٔ تخریب را virtual تعریف کنید.",
        "cpp");

    add(537,
        "Default Member Initializers",
        "در این درس «Default Member Initializers» را بررسی می‌کنیم؛ سازنده‌ها اشیاء را مقداردهی و سازنده‌های تخریب منابع را آزاد می‌کنند.",
        ["Default Member Initializers: سازندهٔ کپی، انتقال، delegating و explicit کنترل ساخت و تبدیل را ممکن می‌سازند.", "Default Member Initializers: قواعد سه‌گانه، پنج‌گانه و صفر راهنمای مدیریت منابع در کلاس‌ها هستند.", "کاربرد عملی: از member initializer list و RAII برای مدیریت درست طول عمر استفاده کنید."],
        "#include <iostream>\n\nclass Config { public: int retries = 3; int timeout = 10; };\nint main() { Config c; std::cout << c.retries << \" \" << c.timeout; }\n",
        "3 10",
        "در کلاس‌های پایه‌ای که چندریختی دارند سازندهٔ تخریب را virtual تعریف کنید.",
        "cpp");

    add(538,
        "Aggregate Initialization",
        "در این درس «Aggregate Initialization» را بررسی می‌کنیم؛ سازنده‌ها اشیاء را مقداردهی و سازنده‌های تخریب منابع را آزاد می‌کنند.",
        ["Aggregate Initialization: سازندهٔ کپی، انتقال، delegating و explicit کنترل ساخت و تبدیل را ممکن می‌سازند.", "Aggregate Initialization: قواعد سه‌گانه، پنج‌گانه و صفر راهنمای مدیریت منابع در کلاس‌ها هستند.", "کاربرد عملی: از member initializer list و RAII برای مدیریت درست طول عمر استفاده کنید."],
        "// Focus: Aggregate Initialization\n#include <iostream>\n\nstruct Point { int x; int y; };\nint main() { Point p{1, 2}; std::cout << p.x + p.y; }\n",
        "3",
        "در کلاس‌های پایه‌ای که چندریختی دارند سازندهٔ تخریب را virtual تعریف کنید.",
        "cpp");

    add(539,
        "Defaulted Constructors",
        "در این درس «Defaulted Constructors» را بررسی می‌کنیم؛ سازنده‌ها اشیاء را مقداردهی و سازنده‌های تخریب منابع را آزاد می‌کنند.",
        ["Defaulted Constructors: سازندهٔ کپی، انتقال، delegating و explicit کنترل ساخت و تبدیل را ممکن می‌سازند.", "Defaulted Constructors: قواعد سه‌گانه، پنج‌گانه و صفر راهنمای مدیریت منابع در کلاس‌ها هستند.", "کاربرد عملی: از member initializer list و RAII برای مدیریت درست طول عمر استفاده کنید."],
        "#include <iostream>\n\nclass Box { public: Box() = default; int value = 6; };\nint main() { Box b; std::cout << b.value; }\n",
        "6",
        "در کلاس‌های پایه‌ای که چندریختی دارند سازندهٔ تخریب را virtual تعریف کنید.",
        "cpp");

    add(540,
        "Deleted Constructors",
        "در این درس «Deleted Constructors» را بررسی می‌کنیم؛ سازنده‌ها اشیاء را مقداردهی و سازنده‌های تخریب منابع را آزاد می‌کنند.",
        ["Deleted Constructors: سازندهٔ کپی، انتقال، delegating و explicit کنترل ساخت و تبدیل را ممکن می‌سازند.", "Deleted Constructors: قواعد سه‌گانه، پنج‌گانه و صفر راهنمای مدیریت منابع در کلاس‌ها هستند.", "کاربرد عملی: از member initializer list و RAII برای مدیریت درست طول عمر استفاده کنید."],
        "#include <iostream>\n\nclass NonCopyable { public: NonCopyable() = default; NonCopyable(const NonCopyable&) = delete; };\nint main() { NonCopyable n; std::cout << \"created\"; }\n",
        "created",
        "در کلاس‌های پایه‌ای که چندریختی دارند سازندهٔ تخریب را virtual تعریف کنید.",
        "cpp");

    add(541,
        "Destructors",
        "در این درس «Destructors» را بررسی می‌کنیم؛ سازنده‌ها اشیاء را مقداردهی و سازنده‌های تخریب منابع را آزاد می‌کنند.",
        ["Destructors: سازندهٔ کپی، انتقال، delegating و explicit کنترل ساخت و تبدیل را ممکن می‌سازند.", "Destructors: قواعد سه‌گانه، پنج‌گانه و صفر راهنمای مدیریت منابع در کلاس‌ها هستند.", "کاربرد عملی: از member initializer list و RAII برای مدیریت درست طول عمر استفاده کنید."],
        "#include <iostream>\n\nclass Logger { public: ~Logger() { std::cout << \"destroyed\"; } };\nint main() { Logger l; std::cout << \"alive \"; }\n",
        "alive destroyed",
        "در کلاس‌های پایه‌ای که چندریختی دارند سازندهٔ تخریب را virtual تعریف کنید.",
        "cpp");

    add(542,
        "Destructor Execution",
        "در این درس «Destructor Execution» را بررسی می‌کنیم؛ سازنده‌ها اشیاء را مقداردهی و سازنده‌های تخریب منابع را آزاد می‌کنند.",
        ["Destructor Execution: سازندهٔ کپی، انتقال، delegating و explicit کنترل ساخت و تبدیل را ممکن می‌سازند.", "Destructor Execution: قواعد سه‌گانه، پنج‌گانه و صفر راهنمای مدیریت منابع در کلاس‌ها هستند.", "کاربرد عملی: از member initializer list و RAII برای مدیریت درست طول عمر استفاده کنید."],
        "#include <iostream>\n\nstruct Guard { ~Guard() { std::cout << \"cleanup\"; } };\nint main() { Guard g; std::cout << \"work \"; }\n",
        "work cleanup",
        "در کلاس‌های پایه‌ای که چندریختی دارند سازندهٔ تخریب را virtual تعریف کنید.",
        "cpp");

    add(543,
        "Virtual Destructors",
        "در این درس «Virtual Destructors» را بررسی می‌کنیم؛ سازنده‌ها اشیاء را مقداردهی و سازنده‌های تخریب منابع را آزاد می‌کنند.",
        ["Virtual Destructors: سازندهٔ کپی، انتقال، delegating و explicit کنترل ساخت و تبدیل را ممکن می‌سازند.", "Virtual Destructors: قواعد سه‌گانه، پنج‌گانه و صفر راهنمای مدیریت منابع در کلاس‌ها هستند.", "کاربرد عملی: از member initializer list و RAII برای مدیریت درست طول عمر استفاده کنید."],
        "#include <iostream>\n\nstruct Base { virtual ~Base() { std::cout << \"base\"; } };\nstruct Derived : Base { ~Derived() override { std::cout << \"derived\"; } };\nint main() { Base* p = new Derived(); delete p; }\n",
        "derivedbase",
        "در کلاس‌های پایه‌ای که چندریختی دارند سازندهٔ تخریب را virtual تعریف کنید.",
        "cpp");

    add(544,
        "Object Lifetime",
        "در این درس «Object Lifetime» را بررسی می‌کنیم؛ سازنده‌ها اشیاء را مقداردهی و سازنده‌های تخریب منابع را آزاد می‌کنند.",
        ["Object Lifetime: سازندهٔ کپی، انتقال، delegating و explicit کنترل ساخت و تبدیل را ممکن می‌سازند.", "Object Lifetime: قواعد سه‌گانه، پنج‌گانه و صفر راهنمای مدیریت منابع در کلاس‌ها هستند.", "کاربرد عملی: از member initializer list و RAII برای مدیریت درست طول عمر استفاده کنید."],
        "#include <iostream>\n\nstruct Life { Life() { std::cout << \"+ \"; } ~Life() { std::cout << \"-\"; } };\nint main() { { Life a; } std::cout << \"end\"; }\n",
        "+ -end",
        "در کلاس‌های پایه‌ای که چندریختی دارند سازندهٔ تخریب را virtual تعریف کنید.",
        "cpp");

    add(545,
        "Object Initialization Order",
        "در این درس «Object Initialization Order» را بررسی می‌کنیم؛ سازنده‌ها اشیاء را مقداردهی و سازنده‌های تخریب منابع را آزاد می‌کنند.",
        ["Object Initialization Order: سازندهٔ کپی، انتقال، delegating و explicit کنترل ساخت و تبدیل را ممکن می‌سازند.", "Object Initialization Order: قواعد سه‌گانه، پنج‌گانه و صفر راهنمای مدیریت منابع در کلاس‌ها هستند.", "کاربرد عملی: از member initializer list و RAII برای مدیریت درست طول عمر استفاده کنید."],
        "#include <iostream>\n\nclass Order { public: int a = 1; int b = 2; };\nint main() { Order o; std::cout << o.a << o.b; }\n",
        "12",
        "در کلاس‌های پایه‌ای که چندریختی دارند سازندهٔ تخریب را virtual تعریف کنید.",
        "cpp");

    add(546,
        "Member Initialization Order",
        "در این درس «Member Initialization Order» را بررسی می‌کنیم؛ سازنده‌ها اشیاء را مقداردهی و سازنده‌های تخریب منابع را آزاد می‌کنند.",
        ["Member Initialization Order: سازندهٔ کپی، انتقال، delegating و explicit کنترل ساخت و تبدیل را ممکن می‌سازند.", "Member Initialization Order: قواعد سه‌گانه، پنج‌گانه و صفر راهنمای مدیریت منابع در کلاس‌ها هستند.", "کاربرد عملی: از member initializer list و RAII برای مدیریت درست طول عمر استفاده کنید."],
        "#include <iostream>\n\nclass Order { public: Order() : first(1), second(first + 1) {} int first, second; };\nint main() { Order o; std::cout << o.second; }\n",
        "2",
        "در کلاس‌های پایه‌ای که چندریختی دارند سازندهٔ تخریب را virtual تعریف کنید.",
        "cpp");

    add(547,
        "Destruction Order",
        "در این درس «Destruction Order» را بررسی می‌کنیم؛ سازنده‌ها اشیاء را مقداردهی و سازنده‌های تخریب منابع را آزاد می‌کنند.",
        ["Destruction Order: سازندهٔ کپی، انتقال، delegating و explicit کنترل ساخت و تبدیل را ممکن می‌سازند.", "Destruction Order: قواعد سه‌گانه، پنج‌گانه و صفر راهنمای مدیریت منابع در کلاس‌ها هستند.", "کاربرد عملی: از member initializer list و RAII برای مدیریت درست طول عمر استفاده کنید."],
        "#include <iostream>\n\nstruct A { ~A() { std::cout << \"A\"; } };\nstruct B { ~B() { std::cout << \"B\"; } };\nint main() { A a; B b; }\n",
        "BA",
        "در کلاس‌های پایه‌ای که چندریختی دارند سازندهٔ تخریب را virtual تعریف کنید.",
        "cpp");

    add(548,
        "Temporary Objects",
        "در این درس «Temporary Objects» را بررسی می‌کنیم؛ سازنده‌ها اشیاء را مقداردهی و سازنده‌های تخریب منابع را آزاد می‌کنند.",
        ["Temporary Objects: سازندهٔ کپی، انتقال، delegating و explicit کنترل ساخت و تبدیل را ممکن می‌سازند.", "Temporary Objects: قواعد سه‌گانه، پنج‌گانه و صفر راهنمای مدیریت منابع در کلاس‌ها هستند.", "کاربرد عملی: از member initializer list و RAII برای مدیریت درست طول عمر استفاده کنید."],
        "#include <iostream>\n\nstruct Temp { int value; };\nint get() { return Temp{7}.value; }\nint main() { std::cout << get(); }\n",
        "7",
        "در کلاس‌های پایه‌ای که چندریختی دارند سازندهٔ تخریب را virtual تعریف کنید.",
        "cpp");

    add(549,
        "Temporary Lifetime Extension",
        "در این درس «Temporary Lifetime Extension» را بررسی می‌کنیم؛ سازنده‌ها اشیاء را مقداردهی و سازنده‌های تخریب منابع را آزاد می‌کنند.",
        ["Temporary Lifetime Extension: سازندهٔ کپی، انتقال، delegating و explicit کنترل ساخت و تبدیل را ممکن می‌سازند.", "Temporary Lifetime Extension: قواعد سه‌گانه، پنج‌گانه و صفر راهنمای مدیریت منابع در کلاس‌ها هستند.", "کاربرد عملی: از member initializer list و RAII برای مدیریت درست طول عمر استفاده کنید."],
        "#include <iostream>\n#include <string>\n\nint main() {\n    const std::string& ref = std::string(\"extended\");\nstd::cout << ref;\n}\n",
        "extended",
        "در کلاس‌های پایه‌ای که چندریختی دارند سازندهٔ تخریب را virtual تعریف کنید.",
        "cpp");

    add(550,
        "Copy Elision",
        "در این درس «Copy Elision» را بررسی می‌کنیم؛ سازنده‌ها اشیاء را مقداردهی و سازنده‌های تخریب منابع را آزاد می‌کنند.",
        ["Copy Elision: سازندهٔ کپی، انتقال، delegating و explicit کنترل ساخت و تبدیل را ممکن می‌سازند.", "Copy Elision: قواعد سه‌گانه، پنج‌گانه و صفر راهنمای مدیریت منابع در کلاس‌ها هستند.", "کاربرد عملی: از member initializer list و RAII برای مدیریت درست طول عمر استفاده کنید."],
        "#include <iostream>\n\nstruct Box { Box() { std::cout << \"created\"; } Box(const Box&) { std::cout << \"copied\"; } };\nBox make() { return Box(); }\nint main() { Box b = make(); (void)b; }\n",
        "created",
        "در کلاس‌های پایه‌ای که چندریختی دارند سازندهٔ تخریب را virtual تعریف کنید.",
        "cpp");

    add(551,
        "Return Value Optimization",
        "در این درس «Return Value Optimization» را بررسی می‌کنیم؛ سازنده‌ها اشیاء را مقداردهی و سازنده‌های تخریب منابع را آزاد می‌کنند.",
        ["Return Value Optimization: سازندهٔ کپی، انتقال، delegating و explicit کنترل ساخت و تبدیل را ممکن می‌سازند.", "Return Value Optimization: قواعد سه‌گانه، پنج‌گانه و صفر راهنمای مدیریت منابع در کلاس‌ها هستند.", "کاربرد عملی: از member initializer list و RAII برای مدیریت درست طول عمر استفاده کنید."],
        "#include <iostream>\n\nstruct Big { int data[4] = {1, 2, 3, 4}; };\nBig make() { return Big{}; }\nint main() { Big b = make(); std::cout << b.data[0]; }\n",
        "1",
        "در کلاس‌های پایه‌ای که چندریختی دارند سازندهٔ تخریب را virtual تعریف کنید.",
        "cpp");

    add(552,
        "Guaranteed Copy Elision",
        "در این درس «Guaranteed Copy Elision» را بررسی می‌کنیم؛ سازنده‌ها اشیاء را مقداردهی و سازنده‌های تخریب منابع را آزاد می‌کنند.",
        ["Guaranteed Copy Elision: سازندهٔ کپی، انتقال، delegating و explicit کنترل ساخت و تبدیل را ممکن می‌سازند.", "Guaranteed Copy Elision: قواعد سه‌گانه، پنج‌گانه و صفر راهنمای مدیریت منابع در کلاس‌ها هستند.", "کاربرد عملی: از member initializer list و RAII برای مدیریت درست طول عمر استفاده کنید."],
        "#include <iostream>\n\nstruct NoCopy { NoCopy() = default; NoCopy(const NoCopy&) = delete; };\nint main() { NoCopy n = NoCopy(); (void)n; std::cout << \"ok\"; }\n",
        "ok",
        "در کلاس‌های پایه‌ای که چندریختی دارند سازندهٔ تخریب را virtual تعریف کنید.",
        "cpp");

    add(553,
        "Rule of Three",
        "در این درس «Rule of Three» را بررسی می‌کنیم؛ سازنده‌ها اشیاء را مقداردهی و سازنده‌های تخریب منابع را آزاد می‌کنند.",
        ["Rule of Three: سازندهٔ کپی، انتقال، delegating و explicit کنترل ساخت و تبدیل را ممکن می‌سازند.", "Rule of Three: قواعد سه‌گانه، پنج‌گانه و صفر راهنمای مدیریت منابع در کلاس‌ها هستند.", "کاربرد عملی: از member initializer list و RAII برای مدیریت درست طول عمر استفاده کنید."],
        "#include <iostream>\n\nclass Buffer { public: Buffer(int v) : value(new int(v)) {} Buffer(const Buffer& other) : value(new int(*other.value)) {} Buffer& operator=(const Buffer& other) { *value = *other.value; return *this; } ~Buffer() { delete value; } int get() const { return *value; } private: int* value; };\nint main() { Buffer a(5); Buffer b = a; std::cout << b.get(); }\n",
        "5",
        "در کلاس‌های پایه‌ای که چندریختی دارند سازندهٔ تخریب را virtual تعریف کنید.",
        "cpp");

    add(554,
        "Rule of Five",
        "در این درس «Rule of Five» را بررسی می‌کنیم؛ سازنده‌ها اشیاء را مقداردهی و سازنده‌های تخریب منابع را آزاد می‌کنند.",
        ["Rule of Five: سازندهٔ کپی، انتقال، delegating و explicit کنترل ساخت و تبدیل را ممکن می‌سازند.", "Rule of Five: قواعد سه‌گانه، پنج‌گانه و صفر راهنمای مدیریت منابع در کلاس‌ها هستند.", "کاربرد عملی: از member initializer list و RAII برای مدیریت درست طول عمر استفاده کنید."],
        "#include <iostream>\n#include <utility>\n\nclass Holder { public: Holder(int v) : value(new int(v)) {} ~Holder() { delete value; } Holder(const Holder& o) : value(new int(*o.value)) {} Holder(Holder&& o) noexcept : value(o.value) { o.value = nullptr; } Holder& operator=(const Holder& o) { *value = *o.value; return *this; } Holder& operator=(Holder&& o) noexcept { std::swap(value, o.value); return *this; } int get() const { return *value; } private: int* value; };\nint main() { Holder a(8); Holder b(std::move(a)); std::cout << b.get(); }\n",
        "8",
        "در کلاس‌های پایه‌ای که چندریختی دارند سازندهٔ تخریب را virtual تعریف کنید.",
        "cpp");

    add(555,
        "Rule of Zero",
        "در این درس «Rule of Zero» را بررسی می‌کنیم؛ سازنده‌ها اشیاء را مقداردهی و سازنده‌های تخریب منابع را آزاد می‌کنند.",
        ["Rule of Zero: سازندهٔ کپی، انتقال، delegating و explicit کنترل ساخت و تبدیل را ممکن می‌سازند.", "Rule of Zero: قواعد سه‌گانه، پنج‌گانه و صفر راهنمای مدیریت منابع در کلاس‌ها هستند.", "کاربرد عملی: از member initializer list و RAII برای مدیریت درست طول عمر استفاده کنید."],
        "#include <utility>\n#include <iostream>\n\n#include <string>\nclass User { public: void setName(std::string n) { name = std::move(n); } const std::string& getName() const { return name; } private: std::string name; };\nint main() { User u; u.setName(\"C++\"); std::cout << u.getName(); }\n",
        "C++",
        "در کلاس‌های پایه‌ای که چندریختی دارند سازندهٔ تخریب را virtual تعریف کنید.",
        "cpp");

    add(556,
        "Object Lifetime Best Practices",
        "در این درس «Object Lifetime Best Practices» را بررسی می‌کنیم؛ سازنده‌ها اشیاء را مقداردهی و سازنده‌های تخریب منابع را آزاد می‌کنند.",
        ["Object Lifetime Best Practices: سازندهٔ کپی، انتقال، delegating و explicit کنترل ساخت و تبدیل را ممکن می‌سازند.", "Object Lifetime Best Practices: قواعد سه‌گانه، پنج‌گانه و صفر راهنمای مدیریت منابع در کلاس‌ها هستند.", "کاربرد عملی: از member initializer list و RAII برای مدیریت درست طول عمر استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Prefer automatic objects and RAII over manual lifetime management.\";\n}\n",
        "Prefer automatic objects and RAII over manual lifetime management.",
        "در کلاس‌های پایه‌ای که چندریختی دارند سازندهٔ تخریب را virtual تعریف کنید.",
        "cpp");

    add(557,
        "Constructor and Destructor Best Practices",
        "در این درس «Constructor and Destructor Best Practices» را بررسی می‌کنیم؛ سازنده‌ها اشیاء را مقداردهی و سازنده‌های تخریب منابع را آزاد می‌کنند.",
        ["Constructor and Destructor Best Practices: سازندهٔ کپی، انتقال، delegating و explicit کنترل ساخت و تبدیل را ممکن می‌سازند.", "Constructor and Destructor Best Practices: قواعد سه‌گانه، پنج‌گانه و صفر راهنمای مدیریت منابع در کلاس‌ها هستند.", "کاربرد عملی: از member initializer list و RAII برای مدیریت درست طول عمر استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Constructors establish invariants; destructors release resources.\";\n}\n",
        "Constructors establish invariants; destructors release resources.",
        "در کلاس‌های پایه‌ای که چندریختی دارند سازندهٔ تخریب را virtual تعریف کنید.",
        "cpp");

})();
