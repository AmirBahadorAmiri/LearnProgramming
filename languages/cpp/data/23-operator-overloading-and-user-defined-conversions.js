(function () {
    const add = cppGroup("23. Operator Overloading and User-Defined Conversions");

    add(596,
        "Introduction to Operator Overloading",
        "در این درس «Introduction to Operator Overloading» را بررسی می‌کنیم؛ بارگذاری عملگر و تبدیل‌های کاربرتعریف‌شده نحو طبیعی برای نوع‌های سفارشی می‌سازند.",
        ["Introduction to Operator Overloading: عملگرها می‌توانند عضو کلاس یا تابع آزاد و گاهی friend باشند.", "Introduction to Operator Overloading: عملگرهای مقایسه سه‌طرفه، stream و فراخوانی اشیاء کاربردهای رایج‌اند.", "کاربرد عملی: معنای عملگر را با نوع سفارشی هماهنگ نگه دارید و فقط عملگرهای ضروری را overload کنید."],
        "#include <iostream>\n\nstruct Vec { int x; };\nVec operator+(Vec a, Vec b) { return {a.x + b.x}; }\nint main() { Vec v = Vec{2} + Vec{4}; std::cout << v.x; }\n",
        "6",
        "از overloadهای مبهم یا عجیب و تبدیل‌های ضمنی خطرناک پرهیز کنید.",
        "cpp");

    add(597,
        "Overloading Unary Operators",
        "در این درس «Overloading Unary Operators» را بررسی می‌کنیم؛ بارگذاری عملگر و تبدیل‌های کاربرتعریف‌شده نحو طبیعی برای نوع‌های سفارشی می‌سازند.",
        ["Overloading Unary Operators: عملگرها می‌توانند عضو کلاس یا تابع آزاد و گاهی friend باشند.", "Overloading Unary Operators: عملگرهای مقایسه سه‌طرفه، stream و فراخوانی اشیاء کاربردهای رایج‌اند.", "کاربرد عملی: معنای عملگر را با نوع سفارشی هماهنگ نگه دارید و فقط عملگرهای ضروری را overload کنید."],
        "#include <iostream>\n\nstruct Vec { int x; };\nVec operator-(Vec v) { return {-v.x}; }\nint main() { Vec v = -Vec{5}; std::cout << v.x; }\n",
        "-5",
        "از overloadهای مبهم یا عجیب و تبدیل‌های ضمنی خطرناک پرهیز کنید.",
        "cpp");

    add(598,
        "Overloading Binary Operators",
        "در این درس «Overloading Binary Operators» را بررسی می‌کنیم؛ بارگذاری عملگر و تبدیل‌های کاربرتعریف‌شده نحو طبیعی برای نوع‌های سفارشی می‌سازند.",
        ["Overloading Binary Operators: عملگرها می‌توانند عضو کلاس یا تابع آزاد و گاهی friend باشند.", "Overloading Binary Operators: عملگرهای مقایسه سه‌طرفه، stream و فراخوانی اشیاء کاربردهای رایج‌اند.", "کاربرد عملی: معنای عملگر را با نوع سفارشی هماهنگ نگه دارید و فقط عملگرهای ضروری را overload کنید."],
        "#include <iostream>\n\nstruct Vec { int x; };\nVec operator+(Vec a, Vec b) { return {a.x + b.x}; }\nint main() { Vec v = Vec{3} + Vec{2}; std::cout << v.x; }\n",
        "5",
        "از overloadهای مبهم یا عجیب و تبدیل‌های ضمنی خطرناک پرهیز کنید.",
        "cpp");

    add(599,
        "Overloading Arithmetic Operators",
        "در این درس «Overloading Arithmetic Operators» را بررسی می‌کنیم؛ بارگذاری عملگر و تبدیل‌های کاربرتعریف‌شده نحو طبیعی برای نوع‌های سفارشی می‌سازند.",
        ["Overloading Arithmetic Operators: عملگرها می‌توانند عضو کلاس یا تابع آزاد و گاهی friend باشند.", "Overloading Arithmetic Operators: عملگرهای مقایسه سه‌طرفه، stream و فراخوانی اشیاء کاربردهای رایج‌اند.", "کاربرد عملی: معنای عملگر را با نوع سفارشی هماهنگ نگه دارید و فقط عملگرهای ضروری را overload کنید."],
        "#include <iostream>\n\nstruct Num { int value; };\nNum operator*(Num a, Num b) { return {a.value * b.value}; }\nint main() { Num n = Num{4} * Num{5}; std::cout << n.value; }\n",
        "20",
        "از overloadهای مبهم یا عجیب و تبدیل‌های ضمنی خطرناک پرهیز کنید.",
        "cpp");

    add(600,
        "Overloading Comparison Operators",
        "در این درس «Overloading Comparison Operators» را بررسی می‌کنیم؛ بارگذاری عملگر و تبدیل‌های کاربرتعریف‌شده نحو طبیعی برای نوع‌های سفارشی می‌سازند.",
        ["Overloading Comparison Operators: عملگرها می‌توانند عضو کلاس یا تابع آزاد و گاهی friend باشند.", "Overloading Comparison Operators: عملگرهای مقایسه سه‌طرفه، stream و فراخوانی اشیاء کاربردهای رایج‌اند.", "کاربرد عملی: معنای عملگر را با نوع سفارشی هماهنگ نگه دارید و فقط عملگرهای ضروری را overload کنید."],
        "#include <iostream>\n\nstruct Num { int value; };\nbool operator<(Num a, Num b) { return a.value < b.value; }\nint main() { std::cout << std::boolalpha << (Num{2} < Num{3}); }\n",
        "true",
        "از overloadهای مبهم یا عجیب و تبدیل‌های ضمنی خطرناک پرهیز کنید.",
        "cpp");

    add(601,
        "Overloading Assignment Operators",
        "در این درس «Overloading Assignment Operators» را بررسی می‌کنیم؛ بارگذاری عملگر و تبدیل‌های کاربرتعریف‌شده نحو طبیعی برای نوع‌های سفارشی می‌سازند.",
        ["Overloading Assignment Operators: عملگرها می‌توانند عضو کلاس یا تابع آزاد و گاهی friend باشند.", "Overloading Assignment Operators: عملگرهای مقایسه سه‌طرفه، stream و فراخوانی اشیاء کاربردهای رایج‌اند.", "کاربرد عملی: معنای عملگر را با نوع سفارشی هماهنگ نگه دارید و فقط عملگرهای ضروری را overload کنید."],
        "#include <iostream>\n\nstruct Box { int value; Box& operator=(int v) { value = v; return *this; } };\nint main() { Box b{0}; b = 9; std::cout << b.value; }\n",
        "9",
        "از overloadهای مبهم یا عجیب و تبدیل‌های ضمنی خطرناک پرهیز کنید.",
        "cpp");

    add(602,
        "Overloading Increment and Decrement",
        "در این درس «Overloading Increment and Decrement» را بررسی می‌کنیم؛ بارگذاری عملگر و تبدیل‌های کاربرتعریف‌شده نحو طبیعی برای نوع‌های سفارشی می‌سازند.",
        ["Overloading Increment and Decrement: عملگرها می‌توانند عضو کلاس یا تابع آزاد و گاهی friend باشند.", "Overloading Increment and Decrement: عملگرهای مقایسه سه‌طرفه، stream و فراخوانی اشیاء کاربردهای رایج‌اند.", "کاربرد عملی: معنای عملگر را با نوع سفارشی هماهنگ نگه دارید و فقط عملگرهای ضروری را overload کنید."],
        "#include <iostream>\n\nstruct Counter { int value = 0; Counter& operator++() { ++value; return *this; } };\nint main() { Counter c; ++c; std::cout << c.value; }\n",
        "1",
        "از overloadهای مبهم یا عجیب و تبدیل‌های ضمنی خطرناک پرهیز کنید.",
        "cpp");

    add(603,
        "Overloading Subscript Operator",
        "در این درس «Overloading Subscript Operator» را بررسی می‌کنیم؛ بارگذاری عملگر و تبدیل‌های کاربرتعریف‌شده نحو طبیعی برای نوع‌های سفارشی می‌سازند.",
        ["Overloading Subscript Operator: عملگرها می‌توانند عضو کلاس یا تابع آزاد و گاهی friend باشند.", "Overloading Subscript Operator: عملگرهای مقایسه سه‌طرفه، stream و فراخوانی اشیاء کاربردهای رایج‌اند.", "کاربرد عملی: معنای عملگر را با نوع سفارشی هماهنگ نگه دارید و فقط عملگرهای ضروری را overload کنید."],
        "#include <iostream>\n\nstruct Array { int data[3] = {1, 2, 3}; int& operator[](int i) { return data[i]; } };\nint main() { Array a; a[1] = 7; std::cout << a[1]; }\n",
        "7",
        "از overloadهای مبهم یا عجیب و تبدیل‌های ضمنی خطرناک پرهیز کنید.",
        "cpp");

    add(604,
        "Overloading Function Call Operator",
        "در این درس «Overloading Function Call Operator» را بررسی می‌کنیم؛ بارگذاری عملگر و تبدیل‌های کاربرتعریف‌شده نحو طبیعی برای نوع‌های سفارشی می‌سازند.",
        ["Overloading Function Call Operator: عملگرها می‌توانند عضو کلاس یا تابع آزاد و گاهی friend باشند.", "Overloading Function Call Operator: عملگرهای مقایسه سه‌طرفه، stream و فراخوانی اشیاء کاربردهای رایج‌اند.", "کاربرد عملی: معنای عملگر را با نوع سفارشی هماهنگ نگه دارید و فقط عملگرهای ضروری را overload کنید."],
        "#include <iostream>\n\nstruct Adder { int operator()(int a, int b) const { return a + b; } };\nint main() { Adder add; std::cout << add(2, 5); }\n",
        "7",
        "از overloadهای مبهم یا عجیب و تبدیل‌های ضمنی خطرناک پرهیز کنید.",
        "cpp");

    add(605,
        "Overloading Stream Insertion Operator",
        "در این درس «Overloading Stream Insertion Operator» را بررسی می‌کنیم؛ بارگذاری عملگر و تبدیل‌های کاربرتعریف‌شده نحو طبیعی برای نوع‌های سفارشی می‌سازند.",
        ["Overloading Stream Insertion Operator: عملگرها می‌توانند عضو کلاس یا تابع آزاد و گاهی friend باشند.", "Overloading Stream Insertion Operator: عملگرهای مقایسه سه‌طرفه، stream و فراخوانی اشیاء کاربردهای رایج‌اند.", "کاربرد عملی: معنای عملگر را با نوع سفارشی هماهنگ نگه دارید و فقط عملگرهای ضروری را overload کنید."],
        "#include <iostream>\n\nstruct Point { int x; };\nstd::ostream& operator<<(std::ostream& os, const Point& p) { return os << p.x; }\nint main() { std::cout << Point{4}; }\n",
        "4",
        "از overloadهای مبهم یا عجیب و تبدیل‌های ضمنی خطرناک پرهیز کنید.",
        "cpp");

    add(606,
        "Overloading Stream Extraction Operator",
        "در این درس «Overloading Stream Extraction Operator» را بررسی می‌کنیم؛ بارگذاری عملگر و تبدیل‌های کاربرتعریف‌شده نحو طبیعی برای نوع‌های سفارشی می‌سازند.",
        ["Overloading Stream Extraction Operator: عملگرها می‌توانند عضو کلاس یا تابع آزاد و گاهی friend باشند.", "Overloading Stream Extraction Operator: عملگرهای مقایسه سه‌طرفه، stream و فراخوانی اشیاء کاربردهای رایج‌اند.", "کاربرد عملی: معنای عملگر را با نوع سفارشی هماهنگ نگه دارید و فقط عملگرهای ضروری را overload کنید."],
        "#include <iostream>\n\n#include <sstream>\nstruct Point { int x; };\nstd::istream& operator>>(std::istream& is, Point& p) { return is >> p.x; }\nint main() { std::istringstream in(\"9\"); Point p{0}; in >> p; std::cout << p.x; }\n",
        "9",
        "از overloadهای مبهم یا عجیب و تبدیل‌های ضمنی خطرناک پرهیز کنید.",
        "cpp");

    add(607,
        "Overloading New and Delete",
        "در این درس «Overloading New and Delete» را بررسی می‌کنیم؛ بارگذاری عملگر و تبدیل‌های کاربرتعریف‌شده نحو طبیعی برای نوع‌های سفارشی می‌سازند.",
        ["Overloading New and Delete: عملگرها می‌توانند عضو کلاس یا تابع آزاد و گاهی friend باشند.", "Overloading New and Delete: عملگرهای مقایسه سه‌طرفه، stream و فراخوانی اشیاء کاربردهای رایج‌اند.", "کاربرد عملی: معنای عملگر را با نوع سفارشی هماهنگ نگه دارید و فقط عملگرهای ضروری را overload کنید."],
        "#include <iostream>\n\n#include <new>\n#include <cstddef>\nstruct Item { static void* operator new(std::size_t size) { return ::operator new(size); } static void operator delete(void* ptr) { ::operator delete(ptr); } };\nint main() { Item* i = new Item(); delete i; std::cout << \"allocated\"; }\n",
        "allocated",
        "از overloadهای مبهم یا عجیب و تبدیل‌های ضمنی خطرناک پرهیز کنید.",
        "cpp");

    add(608,
        "Member Operator Functions",
        "در این درس «Member Operator Functions» را بررسی می‌کنیم؛ بارگذاری عملگر و تبدیل‌های کاربرتعریف‌شده نحو طبیعی برای نوع‌های سفارشی می‌سازند.",
        ["Member Operator Functions: عملگرها می‌توانند عضو کلاس یا تابع آزاد و گاهی friend باشند.", "Member Operator Functions: عملگرهای مقایسه سه‌طرفه، stream و فراخوانی اشیاء کاربردهای رایج‌اند.", "کاربرد عملی: معنای عملگر را با نوع سفارشی هماهنگ نگه دارید و فقط عملگرهای ضروری را overload کنید."],
        "#include <iostream>\n\nstruct Num { int value; int operator+(int other) const { return value + other; } };\nint main() { std::cout << Num{4}.operator+(3); }\n",
        "7",
        "از overloadهای مبهم یا عجیب و تبدیل‌های ضمنی خطرناک پرهیز کنید.",
        "cpp");

    add(609,
        "Non-Member Operator Functions",
        "در این درس «Non-Member Operator Functions» را بررسی می‌کنیم؛ بارگذاری عملگر و تبدیل‌های کاربرتعریف‌شده نحو طبیعی برای نوع‌های سفارشی می‌سازند.",
        ["Non-Member Operator Functions: عملگرها می‌توانند عضو کلاس یا تابع آزاد و گاهی friend باشند.", "Non-Member Operator Functions: عملگرهای مقایسه سه‌طرفه، stream و فراخوانی اشیاء کاربردهای رایج‌اند.", "کاربرد عملی: معنای عملگر را با نوع سفارشی هماهنگ نگه دارید و فقط عملگرهای ضروری را overload کنید."],
        "#include <iostream>\n\nstruct Num { int value; };\nint operator+(Num n, int x) { return n.value + x; }\nint main() { std::cout << (Num{5} + 2); }\n",
        "7",
        "از overloadهای مبهم یا عجیب و تبدیل‌های ضمنی خطرناک پرهیز کنید.",
        "cpp");

    add(610,
        "Friend Operators",
        "در این درس «Friend Operators» را بررسی می‌کنیم؛ بارگذاری عملگر و تبدیل‌های کاربرتعریف‌شده نحو طبیعی برای نوع‌های سفارشی می‌سازند.",
        ["Friend Operators: عملگرها می‌توانند عضو کلاس یا تابع آزاد و گاهی friend باشند.", "Friend Operators: عملگرهای مقایسه سه‌طرفه، stream و فراخوانی اشیاء کاربردهای رایج‌اند.", "کاربرد عملی: معنای عملگر را با نوع سفارشی هماهنگ نگه دارید و فقط عملگرهای ضروری را overload کنید."],
        "#include <iostream>\n\nclass Box { int value = 6; friend int getValue(const Box& b); };\nint getValue(const Box& b) { return b.value; }\nint main() { Box b; std::cout << getValue(b); }\n",
        "6",
        "از overloadهای مبهم یا عجیب و تبدیل‌های ضمنی خطرناک پرهیز کنید.",
        "cpp");

    add(611,
        "Conversion Constructors",
        "در این درس «Conversion Constructors» را بررسی می‌کنیم؛ بارگذاری عملگر و تبدیل‌های کاربرتعریف‌شده نحو طبیعی برای نوع‌های سفارشی می‌سازند.",
        ["Conversion Constructors: عملگرها می‌توانند عضو کلاس یا تابع آزاد و گاهی friend باشند.", "Conversion Constructors: عملگرهای مقایسه سه‌طرفه، stream و فراخوانی اشیاء کاربردهای رایج‌اند.", "کاربرد عملی: معنای عملگر را با نوع سفارشی هماهنگ نگه دارید و فقط عملگرهای ضروری را overload کنید."],
        "// Focus: Conversion Constructors\n#include <iostream>\n\nclass Meter { public: explicit Meter(double v) : value(v) {} double get() const { return value; } private: double value; };\nint main() { Meter m(3.5); std::cout << m.get(); }\n",
        "3.5",
        "از overloadهای مبهم یا عجیب و تبدیل‌های ضمنی خطرناک پرهیز کنید.",
        "cpp");

    add(612,
        "Conversion Operators",
        "در این درس «Conversion Operators» را بررسی می‌کنیم؛ بارگذاری عملگر و تبدیل‌های کاربرتعریف‌شده نحو طبیعی برای نوع‌های سفارشی می‌سازند.",
        ["Conversion Operators: عملگرها می‌توانند عضو کلاس یا تابع آزاد و گاهی friend باشند.", "Conversion Operators: عملگرهای مقایسه سه‌طرفه، stream و فراخوانی اشیاء کاربردهای رایج‌اند.", "کاربرد عملی: معنای عملگر را با نوع سفارشی هماهنگ نگه دارید و فقط عملگرهای ضروری را overload کنید."],
        "// Focus: Conversion Operators\n#include <iostream>\n\nclass Flag { public: operator bool() const { return true; } };\nint main() { Flag f; std::cout << std::boolalpha << static_cast<bool>(f); }\n",
        "true",
        "از overloadهای مبهم یا عجیب و تبدیل‌های ضمنی خطرناک پرهیز کنید.",
        "cpp");

    add(613,
        "explicit Conversion Operators",
        "در این درس «explicit Conversion Operators» را بررسی می‌کنیم؛ بارگذاری عملگر و تبدیل‌های کاربرتعریف‌شده نحو طبیعی برای نوع‌های سفارشی می‌سازند.",
        ["explicit Conversion Operators: عملگرها می‌توانند عضو کلاس یا تابع آزاد و گاهی friend باشند.", "explicit Conversion Operators: عملگرهای مقایسه سه‌طرفه، stream و فراخوانی اشیاء کاربردهای رایج‌اند.", "کاربرد عملی: معنای عملگر را با نوع سفارشی هماهنگ نگه دارید و فقط عملگرهای ضروری را overload کنید."],
        "// Focus: explicit Conversion Operators\n#include <iostream>\n\nclass Flag { public: explicit operator bool() const { return true; } };\nint main() { Flag f; std::cout << std::boolalpha << static_cast<bool>(f); }\n",
        "true",
        "از overloadهای مبهم یا عجیب و تبدیل‌های ضمنی خطرناک پرهیز کنید.",
        "cpp");

    add(614,
        "Three-Way Comparison Operator",
        "در این درس «Three-Way Comparison Operator» را بررسی می‌کنیم؛ بارگذاری عملگر و تبدیل‌های کاربرتعریف‌شده نحو طبیعی برای نوع‌های سفارشی می‌سازند.",
        ["Three-Way Comparison Operator: عملگرها می‌توانند عضو کلاس یا تابع آزاد و گاهی friend باشند.", "Three-Way Comparison Operator: عملگرهای مقایسه سه‌طرفه، stream و فراخوانی اشیاء کاربردهای رایج‌اند.", "کاربرد عملی: معنای عملگر را با نوع سفارشی هماهنگ نگه دارید و فقط عملگرهای ضروری را overload کنید."],
        "#include <iostream>\n\n#include <compare>\nstruct Num { int value; auto operator<=>(const Num&) const = default; };\nint main() { std::cout << std::boolalpha << (Num{2} < Num{3}); }\n",
        "true",
        "از overloadهای مبهم یا عجیب و تبدیل‌های ضمنی خطرناک پرهیز کنید.",
        "cpp");

    add(615,
        "operator<=>",
        "در این درس «operator<=>» را بررسی می‌کنیم؛ بارگذاری عملگر و تبدیل‌های کاربرتعریف‌شده نحو طبیعی برای نوع‌های سفارشی می‌سازند.",
        ["operator<=>: عملگرها می‌توانند عضو کلاس یا تابع آزاد و گاهی friend باشند.", "operator<=>: عملگرهای مقایسه سه‌طرفه، stream و فراخوانی اشیاء کاربردهای رایج‌اند.", "کاربرد عملی: معنای عملگر را با نوع سفارشی هماهنگ نگه دارید و فقط عملگرهای ضروری را overload کنید."],
        "#include <iostream>\n\n#include <compare>\nstruct Num { int value; std::strong_ordering operator<=>(const Num& other) const { return value <=> other.value; } };\nint main() { std::cout << std::boolalpha << (Num{4} < Num{5}); }\n",
        "true",
        "از overloadهای مبهم یا عجیب و تبدیل‌های ضمنی خطرناک پرهیز کنید.",
        "cpp");

    add(616,
        "Defaulted Comparisons",
        "در این درس «Defaulted Comparisons» را بررسی می‌کنیم؛ بارگذاری عملگر و تبدیل‌های کاربرتعریف‌شده نحو طبیعی برای نوع‌های سفارشی می‌سازند.",
        ["Defaulted Comparisons: عملگرها می‌توانند عضو کلاس یا تابع آزاد و گاهی friend باشند.", "Defaulted Comparisons: عملگرهای مقایسه سه‌طرفه، stream و فراخوانی اشیاء کاربردهای رایج‌اند.", "کاربرد عملی: معنای عملگر را با نوع سفارشی هماهنگ نگه دارید و فقط عملگرهای ضروری را overload کنید."],
        "#include <iostream>\n#include <string>\n#include <compare>\n\nstruct Item { int id; std::string name; auto operator<=>(const Item&) const = default; };\nint main() { Item a{1, \"a\"}, b{2, \"b\"}; std::cout << std::boolalpha << (a < b); }\n",
        "true",
        "از overloadهای مبهم یا عجیب و تبدیل‌های ضمنی خطرناک پرهیز کنید.",
        "cpp");

    add(617,
        "Operator Overloading Restrictions",
        "در این درس «Operator Overloading Restrictions» را بررسی می‌کنیم؛ بارگذاری عملگر و تبدیل‌های کاربرتعریف‌شده نحو طبیعی برای نوع‌های سفارشی می‌سازند.",
        ["Operator Overloading Restrictions: عملگرها می‌توانند عضو کلاس یا تابع آزاد و گاهی friend باشند.", "Operator Overloading Restrictions: عملگرهای مقایسه سه‌طرفه، stream و فراخوانی اشیاء کاربردهای رایج‌اند.", "کاربرد عملی: معنای عملگر را با نوع سفارشی هماهنگ نگه دارید و فقط عملگرهای ضروری را overload کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Cannot overload ::, ., .*, ?:, sizeof, typeid, or invent new operators.\";\n}\n",
        "Cannot overload ::, ., .*, ?:, sizeof, typeid, or invent new operators.",
        "از overloadهای مبهم یا عجیب و تبدیل‌های ضمنی خطرناک پرهیز کنید.",
        "cpp");

    add(618,
        "Operator Overloading Best Practices",
        "در این درس «Operator Overloading Best Practices» را بررسی می‌کنیم؛ بارگذاری عملگر و تبدیل‌های کاربرتعریف‌شده نحو طبیعی برای نوع‌های سفارشی می‌سازند.",
        ["Operator Overloading Best Practices: عملگرها می‌توانند عضو کلاس یا تابع آزاد و گاهی friend باشند.", "Operator Overloading Best Practices: عملگرهای مقایسه سه‌طرفه، stream و فراخوانی اشیاء کاربردهای رایج‌اند.", "کاربرد عملی: معنای عملگر را با نوع سفارشی هماهنگ نگه دارید و فقط عملگرهای ضروری را overload کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Overload operators only when the meaning is natural and consistent.\";\n}\n",
        "Overload operators only when the meaning is natural and consistent.",
        "از overloadهای مبهم یا عجیب و تبدیل‌های ضمنی خطرناک پرهیز کنید.",
        "cpp");

})();
