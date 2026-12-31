(function () {
    const add = cppGroup("17. Functions");

    add(406,
        "Introduction to Functions",
        "در این درس «Introduction to Functions» را بررسی می‌کنیم؛ توابع واحدهای اصلی کد قابل استفادهٔ مجدد در C++ هستند.",
        ["Introduction to Functions: تابع دارای اعلان، تعریف، پارامترها، نوع بازگشتی و بدنه است.", "Introduction to Functions: overloading، template، lambda و std::function الگوهای رایج کدنویسی تابعی‌اند.", "کاربرد عملی: پارامترها را با ارزش، ارجاع یا اشاره‌گر بر اساس هزینه و نیاز به تغییر انتخاب کنید."],
        "#include <iostream>\n\nint square(int x) { return x * x; }\nint main() { std::cout << square(5); }\n",
        "25",
        "توابع کوچک و تک‌مسئولیتی بنویسید و از کپی‌های گران پرهیز کنید.",
        "cpp");

    add(407,
        "Function Declaration",
        "در این درس «Function Declaration» را بررسی می‌کنیم؛ توابع واحدهای اصلی کد قابل استفادهٔ مجدد در C++ هستند.",
        ["Function Declaration: تابع دارای اعلان، تعریف، پارامترها، نوع بازگشتی و بدنه است.", "Function Declaration: overloading، template، lambda و std::function الگوهای رایج کدنویسی تابعی‌اند.", "کاربرد عملی: پارامترها را با ارزش، ارجاع یا اشاره‌گر بر اساس هزینه و نیاز به تغییر انتخاب کنید."],
        "#include <iostream>\n\nint add(int a, int b);\nint main() { std::cout << add(2, 3); }\nint add(int a, int b) { return a + b; }\n",
        "5",
        "توابع کوچک و تک‌مسئولیتی بنویسید و از کپی‌های گران پرهیز کنید.",
        "cpp");

    add(408,
        "Function Prototype",
        "در این درس «Function Prototype» را بررسی می‌کنیم؛ توابع واحدهای اصلی کد قابل استفادهٔ مجدد در C++ هستند.",
        ["Function Prototype: تابع دارای اعلان، تعریف، پارامترها، نوع بازگشتی و بدنه است.", "Function Prototype: overloading، template، lambda و std::function الگوهای رایج کدنویسی تابعی‌اند.", "کاربرد عملی: پارامترها را با ارزش، ارجاع یا اشاره‌گر بر اساس هزینه و نیاز به تغییر انتخاب کنید."],
        "#include <iostream>\n\nint multiply(int a, int b);\nint main() { std::cout << multiply(3, 4); }\nint multiply(int a, int b) { return a * b; }\n",
        "12",
        "توابع کوچک و تک‌مسئولیتی بنویسید و از کپی‌های گران پرهیز کنید.",
        "cpp");

    add(409,
        "Function Definition",
        "در این درس «Function Definition» را بررسی می‌کنیم؛ توابع واحدهای اصلی کد قابل استفادهٔ مجدد در C++ هستند.",
        ["Function Definition: تابع دارای اعلان، تعریف، پارامترها، نوع بازگشتی و بدنه است.", "Function Definition: overloading، template، lambda و std::function الگوهای رایج کدنویسی تابعی‌اند.", "کاربرد عملی: پارامترها را با ارزش، ارجاع یا اشاره‌گر بر اساس هزینه و نیاز به تغییر انتخاب کنید."],
        "#include <iostream>\n\nint doubleIt(int x) { return x * 2; }\nint main() { std::cout << doubleIt(6); }\n",
        "12",
        "توابع کوچک و تک‌مسئولیتی بنویسید و از کپی‌های گران پرهیز کنید.",
        "cpp");

    add(410,
        "Function Calling",
        "در این درس «Function Calling» را بررسی می‌کنیم؛ توابع واحدهای اصلی کد قابل استفادهٔ مجدد در C++ هستند.",
        ["Function Calling: تابع دارای اعلان، تعریف، پارامترها، نوع بازگشتی و بدنه است.", "Function Calling: overloading، template، lambda و std::function الگوهای رایج کدنویسی تابعی‌اند.", "کاربرد عملی: پارامترها را با ارزش، ارجاع یا اشاره‌گر بر اساس هزینه و نیاز به تغییر انتخاب کنید."],
        "#include <iostream>\n\nvoid hello() { std::cout << \"hi\"; }\nint main() { hello(); }\n",
        "hi",
        "توابع کوچک و تک‌مسئولیتی بنویسید و از کپی‌های گران پرهیز کنید.",
        "cpp");

    add(411,
        "Function Parameters",
        "در این درس «Function Parameters» را بررسی می‌کنیم؛ توابع واحدهای اصلی کد قابل استفادهٔ مجدد در C++ هستند.",
        ["Function Parameters: تابع دارای اعلان، تعریف، پارامترها، نوع بازگشتی و بدنه است.", "Function Parameters: overloading، template، lambda و std::function الگوهای رایج کدنویسی تابعی‌اند.", "کاربرد عملی: پارامترها را با ارزش، ارجاع یا اشاره‌گر بر اساس هزینه و نیاز به تغییر انتخاب کنید."],
        "#include <iostream>\n\nint sub(int a, int b) { return a - b; }\nint main() { std::cout << sub(9, 4); }\n",
        "5",
        "توابع کوچک و تک‌مسئولیتی بنویسید و از کپی‌های گران پرهیز کنید.",
        "cpp");

    add(412,
        "Function Arguments",
        "در این درس «Function Arguments» را بررسی می‌کنیم؛ توابع واحدهای اصلی کد قابل استفادهٔ مجدد در C++ هستند.",
        ["Function Arguments: تابع دارای اعلان، تعریف، پارامترها، نوع بازگشتی و بدنه است.", "Function Arguments: overloading، template، lambda و std::function الگوهای رایج کدنویسی تابعی‌اند.", "کاربرد عملی: پارامترها را با ارزش، ارجاع یا اشاره‌گر بر اساس هزینه و نیاز به تغییر انتخاب کنید."],
        "#include <iostream>\n\nint add(int a, int b) { return a + b; }\nint main() { int x = 2, y = 3; std::cout << add(x, y); }\n",
        "5",
        "توابع کوچک و تک‌مسئولیتی بنویسید و از کپی‌های گران پرهیز کنید.",
        "cpp");

    add(413,
        "Return Types",
        "در این درس «Return Types» را بررسی می‌کنیم؛ توابع واحدهای اصلی کد قابل استفادهٔ مجدد در C++ هستند.",
        ["Return Types: تابع دارای اعلان، تعریف، پارامترها، نوع بازگشتی و بدنه است.", "Return Types: overloading، template، lambda و std::function الگوهای رایج کدنویسی تابعی‌اند.", "کاربرد عملی: پارامترها را با ارزش، ارجاع یا اشاره‌گر بر اساس هزینه و نیاز به تغییر انتخاب کنید."],
        "#include <iostream>\n\ndouble half(double v) { return v / 2; }\nint main() { std::cout << half(9); }\n",
        "4.5",
        "توابع کوچک و تک‌مسئولیتی بنویسید و از کپی‌های گران پرهیز کنید.",
        "cpp");

    add(414,
        "Returning Values",
        "در این درس «Returning Values» را بررسی می‌کنیم؛ توابع واحدهای اصلی کد قابل استفادهٔ مجدد در C++ هستند.",
        ["Returning Values: تابع دارای اعلان، تعریف، پارامترها، نوع بازگشتی و بدنه است.", "Returning Values: overloading، template، lambda و std::function الگوهای رایج کدنویسی تابعی‌اند.", "کاربرد عملی: پارامترها را با ارزش، ارجاع یا اشاره‌گر بر اساس هزینه و نیاز به تغییر انتخاب کنید."],
        "#include <iostream>\n#include <string>\n\nstd::string greet() { return \"hello\"; }\nint main() { std::cout << greet(); }\n",
        "hello",
        "توابع کوچک و تک‌مسئولیتی بنویسید و از کپی‌های گران پرهیز کنید.",
        "cpp");

    add(415,
        "void Functions",
        "در این درس «void Functions» را بررسی می‌کنیم؛ توابع واحدهای اصلی کد قابل استفادهٔ مجدد در C++ هستند.",
        ["void Functions: تابع دارای اعلان، تعریف، پارامترها، نوع بازگشتی و بدنه است.", "void Functions: overloading، template، lambda و std::function الگوهای رایج کدنویسی تابعی‌اند.", "کاربرد عملی: پارامترها را با ارزش، ارجاع یا اشاره‌گر بر اساس هزینه و نیاز به تغییر انتخاب کنید."],
        "#include <iostream>\n\nvoid show() { std::cout << \"void\"; }\nint main() { show(); }\n",
        "void",
        "توابع کوچک و تک‌مسئولیتی بنویسید و از کپی‌های گران پرهیز کنید.",
        "cpp");

    add(416,
        "Default Arguments",
        "در این درس «Default Arguments» را بررسی می‌کنیم؛ توابع واحدهای اصلی کد قابل استفادهٔ مجدد در C++ هستند.",
        ["Default Arguments: تابع دارای اعلان، تعریف، پارامترها، نوع بازگشتی و بدنه است.", "Default Arguments: overloading، template، lambda و std::function الگوهای رایج کدنویسی تابعی‌اند.", "کاربرد عملی: پارامترها را با ارزش، ارجاع یا اشاره‌گر بر اساس هزینه و نیاز به تغییر انتخاب کنید."],
        "#include <iostream>\n\nint add(int a, int b = 10) { return a + b; }\nint main() { std::cout << add(5); }\n",
        "15",
        "توابع کوچک و تک‌مسئولیتی بنویسید و از کپی‌های گران پرهیز کنید.",
        "cpp");

    add(417,
        "Named Arguments Concepts",
        "در این درس «Named Arguments Concepts» را بررسی می‌کنیم؛ توابع واحدهای اصلی کد قابل استفادهٔ مجدد در C++ هستند.",
        ["Named Arguments Concepts: تابع دارای اعلان، تعریف، پارامترها، نوع بازگشتی و بدنه است.", "Named Arguments Concepts: overloading، template، lambda و std::function الگوهای رایج کدنویسی تابعی‌اند.", "کاربرد عملی: پارامترها را با ارزش، ارجاع یا اشاره‌گر بر اساس هزینه و نیاز به تغییر انتخاب کنید."],
        "#include <iostream>\n\nstruct Options { int width = 10; int height = 20; };\nint main() { Options o{.width = 5}; std::cout << o.width + o.height; }\n",
        "25",
        "توابع کوچک و تک‌مسئولیتی بنویسید و از کپی‌های گران پرهیز کنید.",
        "cpp");

    add(418,
        "Multiple Parameters",
        "در این درس «Multiple Parameters» را بررسی می‌کنیم؛ توابع واحدهای اصلی کد قابل استفادهٔ مجدد در C++ هستند.",
        ["Multiple Parameters: تابع دارای اعلان، تعریف، پارامترها، نوع بازگشتی و بدنه است.", "Multiple Parameters: overloading، template، lambda و std::function الگوهای رایج کدنویسی تابعی‌اند.", "کاربرد عملی: پارامترها را با ارزش، ارجاع یا اشاره‌گر بر اساس هزینه و نیاز به تغییر انتخاب کنید."],
        "#include <iostream>\n\nint add3(int a, int b, int c) { return a + b + c; }\nint main() { std::cout << add3(1, 2, 3); }\n",
        "6",
        "توابع کوچک و تک‌مسئولیتی بنویسید و از کپی‌های گران پرهیز کنید.",
        "cpp");

    add(419,
        "Pass by Value",
        "در این درس «Pass by Value» را بررسی می‌کنیم؛ توابع واحدهای اصلی کد قابل استفادهٔ مجدد در C++ هستند.",
        ["Pass by Value: تابع دارای اعلان، تعریف، پارامترها، نوع بازگشتی و بدنه است.", "Pass by Value: overloading، template، lambda و std::function الگوهای رایج کدنویسی تابعی‌اند.", "کاربرد عملی: پارامترها را با ارزش، ارجاع یا اشاره‌گر بر اساس هزینه و نیاز به تغییر انتخاب کنید."],
        "#include <iostream>\n\nvoid change(int x) { x = 99; }\nint main() { int n = 5; change(n); std::cout << n; }\n",
        "5",
        "توابع کوچک و تک‌مسئولیتی بنویسید و از کپی‌های گران پرهیز کنید.",
        "cpp");

    add(420,
        "Pass by Reference",
        "در این درس «Pass by Reference» را بررسی می‌کنیم؛ توابع واحدهای اصلی کد قابل استفادهٔ مجدد در C++ هستند.",
        ["Pass by Reference: تابع دارای اعلان، تعریف، پارامترها، نوع بازگشتی و بدنه است.", "Pass by Reference: overloading، template، lambda و std::function الگوهای رایج کدنویسی تابعی‌اند.", "کاربرد عملی: پارامترها را با ارزش، ارجاع یا اشاره‌گر بر اساس هزینه و نیاز به تغییر انتخاب کنید."],
        "#include <iostream>\n\nvoid change(int& x) { x = 99; }\nint main() { int n = 5; change(n); std::cout << n; }\n",
        "99",
        "توابع کوچک و تک‌مسئولیتی بنویسید و از کپی‌های گران پرهیز کنید.",
        "cpp");

    add(421,
        "Pass by Pointer",
        "در این درس «Pass by Pointer» را بررسی می‌کنیم؛ توابع واحدهای اصلی کد قابل استفادهٔ مجدد در C++ هستند.",
        ["Pass by Pointer: تابع دارای اعلان، تعریف، پارامترها، نوع بازگشتی و بدنه است.", "Pass by Pointer: overloading، template، lambda و std::function الگوهای رایج کدنویسی تابعی‌اند.", "کاربرد عملی: پارامترها را با ارزش، ارجاع یا اشاره‌گر بر اساس هزینه و نیاز به تغییر انتخاب کنید."],
        "#include <iostream>\n\nvoid change(int* x) { *x = 77; }\nint main() { int n = 5; change(&n); std::cout << n; }\n",
        "77",
        "توابع کوچک و تک‌مسئولیتی بنویسید و از کپی‌های گران پرهیز کنید.",
        "cpp");

    add(422,
        "Passing Arrays to Functions",
        "در این درس «Passing Arrays to Functions» را بررسی می‌کنیم؛ توابع واحدهای اصلی کد قابل استفادهٔ مجدد در C++ هستند.",
        ["Passing Arrays to Functions: تابع دارای اعلان، تعریف، پارامترها، نوع بازگشتی و بدنه است.", "Passing Arrays to Functions: overloading، template، lambda و std::function الگوهای رایج کدنویسی تابعی‌اند.", "کاربرد عملی: پارامترها را با ارزش، ارجاع یا اشاره‌گر بر اساس هزینه و نیاز به تغییر انتخاب کنید."],
        "// Focus: Passing Arrays to Functions\n#include <iostream>\n\nvoid print(int arr[], int n) { for (int i = 0; i < n; ++i) std::cout << arr[i]; }\nint main() { int a[2] = {4, 5}; print(a, 2); }\n",
        "45",
        "توابع کوچک و تک‌مسئولیتی بنویسید و از کپی‌های گران پرهیز کنید.",
        "cpp");

    add(423,
        "Passing Structures to Functions",
        "در این درس «Passing Structures to Functions» را بررسی می‌کنیم؛ توابع واحدهای اصلی کد قابل استفادهٔ مجدد در C++ هستند.",
        ["Passing Structures to Functions: تابع دارای اعلان، تعریف، پارامترها، نوع بازگشتی و بدنه است.", "Passing Structures to Functions: overloading، template، lambda و std::function الگوهای رایج کدنویسی تابعی‌اند.", "کاربرد عملی: پارامترها را با ارزش، ارجاع یا اشاره‌گر بر اساس هزینه و نیاز به تغییر انتخاب کنید."],
        "#include <iostream>\n\nstruct Point { int x; int y; };\nint sum(Point p) { return p.x + p.y; }\nint main() { Point p{3, 4}; std::cout << sum(p); }\n",
        "7",
        "توابع کوچک و تک‌مسئولیتی بنویسید و از کپی‌های گران پرهیز کنید.",
        "cpp");

    add(424,
        "Function Overloading",
        "در این درس «Function Overloading» را بررسی می‌کنیم؛ توابع واحدهای اصلی کد قابل استفادهٔ مجدد در C++ هستند.",
        ["Function Overloading: تابع دارای اعلان، تعریف، پارامترها، نوع بازگشتی و بدنه است.", "Function Overloading: overloading، template، lambda و std::function الگوهای رایج کدنویسی تابعی‌اند.", "کاربرد عملی: پارامترها را با ارزش، ارجاع یا اشاره‌گر بر اساس هزینه و نیاز به تغییر انتخاب کنید."],
        "#include <iostream>\n\nint area(int s) { return s * s; }\nint area(int w, int h) { return w * h; }\nint main() { std::cout << area(3) << \" \" << area(2, 4); }\n",
        "9 8",
        "توابع کوچک و تک‌مسئولیتی بنویسید و از کپی‌های گران پرهیز کنید.",
        "cpp");

    add(425,
        "Overload Resolution",
        "در این درس «Overload Resolution» را بررسی می‌کنیم؛ توابع واحدهای اصلی کد قابل استفادهٔ مجدد در C++ هستند.",
        ["Overload Resolution: تابع دارای اعلان، تعریف، پارامترها، نوع بازگشتی و بدنه است.", "Overload Resolution: overloading، template، lambda و std::function الگوهای رایج کدنویسی تابعی‌اند.", "کاربرد عملی: پارامترها را با ارزش، ارجاع یا اشاره‌گر بر اساس هزینه و نیاز به تغییر انتخاب کنید."],
        "#include <iostream>\n\nvoid show(int) { std::cout << \"int\"; }\nvoid show(double) { std::cout << \"double\"; }\nint main() { show(3); std::cout << \" \"; show(2.5); }\n",
        "int double",
        "توابع کوچک و تک‌مسئولیتی بنویسید و از کپی‌های گران پرهیز کنید.",
        "cpp");

    add(426,
        "Function Templates",
        "در این درس «Function Templates» را بررسی می‌کنیم؛ توابع واحدهای اصلی کد قابل استفادهٔ مجدد در C++ هستند.",
        ["Function Templates: تابع دارای اعلان، تعریف، پارامترها، نوع بازگشتی و بدنه است.", "Function Templates: overloading، template، lambda و std::function الگوهای رایج کدنویسی تابعی‌اند.", "کاربرد عملی: پارامترها را با ارزش، ارجاع یا اشاره‌گر بر اساس هزینه و نیاز به تغییر انتخاب کنید."],
        "#include <iostream>\n\ntemplate <typename T> T twice(T v) { return v + v; }\nint main() { std::cout << twice(4) << \" \" << twice(1.5); }\n",
        "8 3",
        "توابع کوچک و تک‌مسئولیتی بنویسید و از کپی‌های گران پرهیز کنید.",
        "cpp");

    add(427,
        "Inline Functions",
        "در این درس «Inline Functions» را بررسی می‌کنیم؛ توابع واحدهای اصلی کد قابل استفادهٔ مجدد در C++ هستند.",
        ["Inline Functions: تابع دارای اعلان، تعریف، پارامترها، نوع بازگشتی و بدنه است.", "Inline Functions: overloading، template، lambda و std::function الگوهای رایج کدنویسی تابعی‌اند.", "کاربرد عملی: پارامترها را با ارزش، ارجاع یا اشاره‌گر بر اساس هزینه و نیاز به تغییر انتخاب کنید."],
        "#include <iostream>\n\ninline int square(int x) { return x * x; }\nint main() { std::cout << square(4); }\n",
        "16",
        "توابع کوچک و تک‌مسئولیتی بنویسید و از کپی‌های گران پرهیز کنید.",
        "cpp");

    add(428,
        "constexpr Functions",
        "در این درس «constexpr Functions» را بررسی می‌کنیم؛ توابع واحدهای اصلی کد قابل استفادهٔ مجدد در C++ هستند.",
        ["constexpr Functions: تابع دارای اعلان، تعریف، پارامترها، نوع بازگشتی و بدنه است.", "constexpr Functions: overloading، template، lambda و std::function الگوهای رایج کدنویسی تابعی‌اند.", "کاربرد عملی: پارامترها را با ارزش، ارجاع یا اشاره‌گر بر اساس هزینه و نیاز به تغییر انتخاب کنید."],
        "#include <iostream>\n\nconstexpr int square(int x) { return x * x; }\nint main() { static_assert(square(5) == 25); std::cout << square(5); }\n",
        "25",
        "توابع کوچک و تک‌مسئولیتی بنویسید و از کپی‌های گران پرهیز کنید.",
        "cpp");

    add(429,
        "consteval Functions",
        "در این درس «consteval Functions» را بررسی می‌کنیم؛ توابع واحدهای اصلی کد قابل استفادهٔ مجدد در C++ هستند.",
        ["consteval Functions: تابع دارای اعلان، تعریف، پارامترها، نوع بازگشتی و بدنه است.", "consteval Functions: overloading، template، lambda و std::function الگوهای رایج کدنویسی تابعی‌اند.", "کاربرد عملی: پارامترها را با ارزش، ارجاع یا اشاره‌گر بر اساس هزینه و نیاز به تغییر انتخاب کنید."],
        "#include <iostream>\n\nconsteval int cube(int x) { return x * x * x; }\nint main() { std::cout << cube(3); }\n",
        "27",
        "توابع کوچک و تک‌مسئولیتی بنویسید و از کپی‌های گران پرهیز کنید.",
        "cpp");

    add(430,
        "constinit Overview",
        "در این درس «constinit Overview» را بررسی می‌کنیم؛ توابع واحدهای اصلی کد قابل استفادهٔ مجدد در C++ هستند.",
        ["constinit Overview: تابع دارای اعلان، تعریف، پارامترها، نوع بازگشتی و بدنه است.", "constinit Overview: overloading، template، lambda و std::function الگوهای رایج کدنویسی تابعی‌اند.", "کاربرد عملی: پارامترها را با ارزش، ارجاع یا اشاره‌گر بر اساس هزینه و نیاز به تغییر انتخاب کنید."],
        "#include <iostream>\n\nconstinit int counter = 5;\nint main() { std::cout << counter; }\n",
        "5",
        "توابع کوچک و تک‌مسئولیتی بنویسید و از کپی‌های گران پرهیز کنید.",
        "cpp");

    add(431,
        "Recursive Functions",
        "در این درس «Recursive Functions» را بررسی می‌کنیم؛ توابع واحدهای اصلی کد قابل استفادهٔ مجدد در C++ هستند.",
        ["Recursive Functions: تابع دارای اعلان، تعریف، پارامترها، نوع بازگشتی و بدنه است.", "Recursive Functions: overloading، template، lambda و std::function الگوهای رایج کدنویسی تابعی‌اند.", "کاربرد عملی: پارامترها را با ارزش، ارجاع یا اشاره‌گر بر اساس هزینه و نیاز به تغییر انتخاب کنید."],
        "#include <iostream>\n\nint fact(int n) { return n <= 1 ? 1 : n * fact(n - 1); }\nint main() { std::cout << fact(5); }\n",
        "120",
        "توابع کوچک و تک‌مسئولیتی بنویسید و از کپی‌های گران پرهیز کنید.",
        "cpp");

    add(432,
        "Lambda Functions",
        "در این درس «Lambda Functions» را بررسی می‌کنیم؛ توابع واحدهای اصلی کد قابل استفادهٔ مجدد در C++ هستند.",
        ["Lambda Functions: تابع دارای اعلان، تعریف، پارامترها، نوع بازگشتی و بدنه است.", "Lambda Functions: overloading، template، lambda و std::function الگوهای رایج کدنویسی تابعی‌اند.", "کاربرد عملی: پارامترها را با ارزش، ارجاع یا اشاره‌گر بر اساس هزینه و نیاز به تغییر انتخاب کنید."],
        "#include <iostream>\n\nint main() {\n    auto add = [](int a, int b) { return a + b; };\n    std::cout << add(3, 4);\n}\n",
        "7",
        "توابع کوچک و تک‌مسئولیتی بنویسید و از کپی‌های گران پرهیز کنید.",
        "cpp");

    add(433,
        "Callback Functions",
        "در این درس «Callback Functions» را بررسی می‌کنیم؛ توابع واحدهای اصلی کد قابل استفادهٔ مجدد در C++ هستند.",
        ["Callback Functions: تابع دارای اعلان، تعریف، پارامترها، نوع بازگشتی و بدنه است.", "Callback Functions: overloading، template، lambda و std::function الگوهای رایج کدنویسی تابعی‌اند.", "کاربرد عملی: پارامترها را با ارزش، ارجاع یا اشاره‌گر بر اساس هزینه و نیاز به تغییر انتخاب کنید."],
        "#include <iostream>\n\nvoid run(int (*callback)(int)) { std::cout << callback(5); }\nint square(int x) { return x * x; }\nint main() { run(square); }\n",
        "25",
        "توابع کوچک و تک‌مسئولیتی بنویسید و از کپی‌های گران پرهیز کنید.",
        "cpp");

    add(434,
        "Function Pointers",
        "در این درس «Function Pointers» را بررسی می‌کنیم؛ توابع واحدهای اصلی کد قابل استفادهٔ مجدد در C++ هستند.",
        ["Function Pointers: تابع دارای اعلان، تعریف، پارامترها، نوع بازگشتی و بدنه است.", "Function Pointers: overloading، template، lambda و std::function الگوهای رایج کدنویسی تابعی‌اند.", "کاربرد عملی: پارامترها را با ارزش، ارجاع یا اشاره‌گر بر اساس هزینه و نیاز به تغییر انتخاب کنید."],
        "// Focus: Function Pointers\n#include <iostream>\n\nint add(int a, int b) { return a + b; }\nint main() { int (*op)(int, int) = add; std::cout << op(2, 3); }\n",
        "5",
        "توابع کوچک و تک‌مسئولیتی بنویسید و از کپی‌های گران پرهیز کنید.",
        "cpp");

    add(435,
        "std::function",
        "در این درس «std::function» را بررسی می‌کنیم؛ توابع واحدهای اصلی کد قابل استفادهٔ مجدد در C++ هستند.",
        ["std::function: تابع دارای اعلان، تعریف، پارامترها، نوع بازگشتی و بدنه است.", "std::function: overloading، template، lambda و std::function الگوهای رایج کدنویسی تابعی‌اند.", "کاربرد عملی: پارامترها را با ارزش، ارجاع یا اشاره‌گر بر اساس هزینه و نیاز به تغییر انتخاب کنید."],
        "#include <iostream>\n#include <functional>\n\nint main() {\n    std::function<int(int)> square = [](int x) { return x * x; };\n    std::cout << square(5);\n}\n",
        "25",
        "توابع کوچک و تک‌مسئولیتی بنویسید و از کپی‌های گران پرهیز کنید.",
        "cpp");

    add(436,
        "Variadic Functions",
        "در این درس «Variadic Functions» را بررسی می‌کنیم؛ توابع واحدهای اصلی کد قابل استفادهٔ مجدد در C++ هستند.",
        ["Variadic Functions: تابع دارای اعلان، تعریف، پارامترها، نوع بازگشتی و بدنه است.", "Variadic Functions: overloading، template، lambda و std::function الگوهای رایج کدنویسی تابعی‌اند.", "کاربرد عملی: پارامترها را با ارزش، ارجاع یا اشاره‌گر بر اساس هزینه و نیاز به تغییر انتخاب کنید."],
        "#include <iostream>\n\n#include <cstdarg>\nint sum(int count, ...) { va_list args; va_start(args, count); int total = 0; for (int i = 0; i < count; ++i) total += va_arg(args, int); va_end(args); return total; }\nint main() { std::cout << sum(3, 1, 2, 3); }\n",
        "6",
        "توابع کوچک و تک‌مسئولیتی بنویسید و از کپی‌های گران پرهیز کنید.",
        "cpp");

    add(437,
        "Variadic Templates",
        "در این درس «Variadic Templates» را بررسی می‌کنیم؛ توابع واحدهای اصلی کد قابل استفادهٔ مجدد در C++ هستند.",
        ["Variadic Templates: تابع دارای اعلان، تعریف، پارامترها، نوع بازگشتی و بدنه است.", "Variadic Templates: overloading، template، lambda و std::function الگوهای رایج کدنویسی تابعی‌اند.", "کاربرد عملی: پارامترها را با ارزش، ارجاع یا اشاره‌گر بر اساس هزینه و نیاز به تغییر انتخاب کنید."],
        "#include <iostream>\n\ntemplate <typename... Args> int countArgs(Args... args) { return sizeof...(args); }\nint main() { std::cout << countArgs(1, 2, 3); }\n",
        "3",
        "توابع کوچک و تک‌مسئولیتی بنویسید و از کپی‌های گران پرهیز کنید.",
        "cpp");

    add(438,
        "Parameter Packs",
        "در این درس «Parameter Packs» را بررسی می‌کنیم؛ توابع واحدهای اصلی کد قابل استفادهٔ مجدد در C++ هستند.",
        ["Parameter Packs: تابع دارای اعلان، تعریف، پارامترها، نوع بازگشتی و بدنه است.", "Parameter Packs: overloading، template، lambda و std::function الگوهای رایج کدنویسی تابعی‌اند.", "کاربرد عملی: پارامترها را با ارزش، ارجاع یا اشاره‌گر بر اساس هزینه و نیاز به تغییر انتخاب کنید."],
        "#include <iostream>\n\ntemplate <typename... Values> void printAll(Values... values) { (std::cout << ... << values); }\nint main() { printAll(1, 2, 3); }\n",
        "123",
        "توابع کوچک و تک‌مسئولیتی بنویسید و از کپی‌های گران پرهیز کنید.",
        "cpp");

    add(439,
        "Fold Expressions",
        "در این درس «Fold Expressions» را بررسی می‌کنیم؛ توابع واحدهای اصلی کد قابل استفادهٔ مجدد در C++ هستند.",
        ["Fold Expressions: تابع دارای اعلان، تعریف، پارامترها، نوع بازگشتی و بدنه است.", "Fold Expressions: overloading، template، lambda و std::function الگوهای رایج کدنویسی تابعی‌اند.", "کاربرد عملی: پارامترها را با ارزش، ارجاع یا اشاره‌گر بر اساس هزینه و نیاز به تغییر انتخاب کنید."],
        "#include <iostream>\n\ntemplate <typename... Values> int sum(Values... values) { return (values + ... + 0); }\nint main() { std::cout << sum(1, 2, 3, 4); }\n",
        "10",
        "توابع کوچک و تک‌مسئولیتی بنویسید و از کپی‌های گران پرهیز کنید.",
        "cpp");

    add(440,
        "Function Best Practices",
        "در این درس «Function Best Practices» را بررسی می‌کنیم؛ توابع واحدهای اصلی کد قابل استفادهٔ مجدد در C++ هستند.",
        ["Function Best Practices: تابع دارای اعلان، تعریف، پارامترها، نوع بازگشتی و بدنه است.", "Function Best Practices: overloading، template، lambda و std::function الگوهای رایج کدنویسی تابعی‌اند.", "کاربرد عملی: پارامترها را با ارزش، ارجاع یا اشاره‌گر بر اساس هزینه و نیاز به تغییر انتخاب کنید."],
        "#include <iostream>\n\n[[nodiscard]] int square(int x) { return x * x; }\nint main() { std::cout << square(3); }\n",
        "9",
        "توابع کوچک و تک‌مسئولیتی بنویسید و از کپی‌های گران پرهیز کنید.",
        "cpp");

})();
