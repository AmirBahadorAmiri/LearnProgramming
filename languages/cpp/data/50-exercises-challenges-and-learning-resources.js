(function () {
    const add = cppGroup("50. Exercises, Challenges and Learning Resources");

    add(1415,
        "C++ Installation Exercises",
        "در این درس «C++ Installation Exercises» را بررسی می‌کنیم؛ تمرین‌ها، پروژه‌ها و منابع معتبر مسیر یادگیری C++ را تثبیت می‌کنند.",
        ["C++ Installation Exercises: تمرین‌های موضوعی پایه‌ها را تقویت و چالش‌های الگوریتمی مهارت حل مسئله را افزایش می‌دهند.", "C++ Installation Exercises: مستندات رسمی، cppreference، Core Guidelines و منابع جامعه مراجع معتبر یادگیری‌اند.", "کاربرد عملی: هر مفهوم را با نوشتن کد، تست و توضیح آن برای دیگران تثبیت کنید."],
        "// Focus: C++ Installation Exercises\ng++ --version && clang++ --version",
        "g++ (GCC) 13.2.0\nclang version 17.0.0",
        "مطالعهٔ استاندارد و تمرین منظم را با ساخت پروژه‌های واقعی ترکیب کنید.",
        "bash");

    add(1416,
        "Syntax and Program Structure Exercises",
        "در این درس «Syntax and Program Structure Exercises» را بررسی می‌کنیم؛ تمرین‌ها، پروژه‌ها و منابع معتبر مسیر یادگیری C++ را تثبیت می‌کنند.",
        ["Syntax and Program Structure Exercises: تمرین‌های موضوعی پایه‌ها را تقویت و چالش‌های الگوریتمی مهارت حل مسئله را افزایش می‌دهند.", "Syntax and Program Structure Exercises: مستندات رسمی، cppreference، Core Guidelines و منابع جامعه مراجع معتبر یادگیری‌اند.", "کاربرد عملی: هر مفهوم را با نوشتن کد، تست و توضیح آن برای دیگران تثبیت کنید."],
        "#include <iostream>\n\nint main() { std::cout << \"syntax\"; return 0; }\n",
        "syntax",
        "مطالعهٔ استاندارد و تمرین منظم را با ساخت پروژه‌های واقعی ترکیب کنید.",
        "cpp");

    add(1417,
        "Variables and Constants Exercises",
        "در این درس «Variables and Constants Exercises» را بررسی می‌کنیم؛ تمرین‌ها، پروژه‌ها و منابع معتبر مسیر یادگیری C++ را تثبیت می‌کنند.",
        ["Variables and Constants Exercises: تمرین‌های موضوعی پایه‌ها را تقویت و چالش‌های الگوریتمی مهارت حل مسئله را افزایش می‌دهند.", "Variables and Constants Exercises: مستندات رسمی، cppreference، Core Guidelines و منابع جامعه مراجع معتبر یادگیری‌اند.", "کاربرد عملی: هر مفهوم را با نوشتن کد، تست و توضیح آن برای دیگران تثبیت کنید."],
        "#include <iostream>\n\nint main() {\n    const int maxItems = 10;\n    int count = 3;\n    std::cout << maxItems - count;\n}\n",
        "7",
        "مطالعهٔ استاندارد و تمرین منظم را با ساخت پروژه‌های واقعی ترکیب کنید.",
        "cpp");

    add(1418,
        "Data Types Exercises",
        "در این درس «Data Types Exercises» را بررسی می‌کنیم؛ تمرین‌ها، پروژه‌ها و منابع معتبر مسیر یادگیری C++ را تثبیت می‌کنند.",
        ["Data Types Exercises: تمرین‌های موضوعی پایه‌ها را تقویت و چالش‌های الگوریتمی مهارت حل مسئله را افزایش می‌دهند.", "Data Types Exercises: مستندات رسمی، cppreference، Core Guidelines و منابع جامعه مراجع معتبر یادگیری‌اند.", "کاربرد عملی: هر مفهوم را با نوشتن کد، تست و توضیح آن برای دیگران تثبیت کنید."],
        "#include <iostream>\n\nint main() {\n    int i = 5;\n    double d = 2.5;\n    char c = 'A';\n    std::cout << i << \" \" << d << \" \" << c;\n}\n",
        "5 2.5 A",
        "مطالعهٔ استاندارد و تمرین منظم را با ساخت پروژه‌های واقعی ترکیب کنید.",
        "cpp");

    add(1419,
        "Operators Exercises",
        "در این درس «Operators Exercises» را بررسی می‌کنیم؛ تمرین‌ها، پروژه‌ها و منابع معتبر مسیر یادگیری C++ را تثبیت می‌کنند.",
        ["Operators Exercises: تمرین‌های موضوعی پایه‌ها را تقویت و چالش‌های الگوریتمی مهارت حل مسئله را افزایش می‌دهند.", "Operators Exercises: مستندات رسمی، cppreference، Core Guidelines و منابع جامعه مراجع معتبر یادگیری‌اند.", "کاربرد عملی: هر مفهوم را با نوشتن کد، تست و توضیح آن برای دیگران تثبیت کنید."],
        "#include <iostream>\n\nint main() {\n    int a = 7, b = 3;\n    std::cout << a / b << \" \" << a % b;\n}\n",
        "2 1",
        "مطالعهٔ استاندارد و تمرین منظم را با ساخت پروژه‌های واقعی ترکیب کنید.",
        "cpp");

    add(1420,
        "Type Conversion Exercises",
        "در این درس «Type Conversion Exercises» را بررسی می‌کنیم؛ تمرین‌ها، پروژه‌ها و منابع معتبر مسیر یادگیری C++ را تثبیت می‌کنند.",
        ["Type Conversion Exercises: تمرین‌های موضوعی پایه‌ها را تقویت و چالش‌های الگوریتمی مهارت حل مسئله را افزایش می‌دهند.", "Type Conversion Exercises: مستندات رسمی، cppreference، Core Guidelines و منابع جامعه مراجع معتبر یادگیری‌اند.", "کاربرد عملی: هر مفهوم را با نوشتن کد، تست و توضیح آن برای دیگران تثبیت کنید."],
        "#include <iostream>\n\nint main() {\n    double value = 3.9;\n    std::cout << static_cast<int>(value) << \" \" << static_cast<double>(7) / 2;\n}\n",
        "3 3.5",
        "مطالعهٔ استاندارد و تمرین منظم را با ساخت پروژه‌های واقعی ترکیب کنید.",
        "cpp");

    add(1421,
        "String Exercises",
        "در این درس «String Exercises» را بررسی می‌کنیم؛ تمرین‌ها، پروژه‌ها و منابع معتبر مسیر یادگیری C++ را تثبیت می‌کنند.",
        ["String Exercises: تمرین‌های موضوعی پایه‌ها را تقویت و چالش‌های الگوریتمی مهارت حل مسئله را افزایش می‌دهند.", "String Exercises: مستندات رسمی، cppreference، Core Guidelines و منابع جامعه مراجع معتبر یادگیری‌اند.", "کاربرد عملی: هر مفهوم را با نوشتن کد، تست و توضیح آن برای دیگران تثبیت کنید."],
        "#include <iostream>\n#include <string>\n#include <algorithm>\n\nint main() {\n    std::string text = \"hello\";\n    std::reverse(text.begin(), text.end());\n    std::cout << text;\n}\n",
        "olleh",
        "مطالعهٔ استاندارد و تمرین منظم را با ساخت پروژه‌های واقعی ترکیب کنید.",
        "cpp");

    add(1422,
        "Input and Output Exercises",
        "در این درس «Input and Output Exercises» را بررسی می‌کنیم؛ تمرین‌ها، پروژه‌ها و منابع معتبر مسیر یادگیری C++ را تثبیت می‌کنند.",
        ["Input and Output Exercises: تمرین‌های موضوعی پایه‌ها را تقویت و چالش‌های الگوریتمی مهارت حل مسئله را افزایش می‌دهند.", "Input and Output Exercises: مستندات رسمی، cppreference، Core Guidelines و منابع جامعه مراجع معتبر یادگیری‌اند.", "کاربرد عملی: هر مفهوم را با نوشتن کد، تست و توضیح آن برای دیگران تثبیت کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Enter a number: \";\n    int number = 42;\n    std::cout << number * 2;\n}\n",
        "Enter a number: 84",
        "مطالعهٔ استاندارد و تمرین منظم را با ساخت پروژه‌های واقعی ترکیب کنید.",
        "cpp");

    add(1423,
        "Conditional Statement Exercises",
        "در این درس «Conditional Statement Exercises» را بررسی می‌کنیم؛ تمرین‌ها، پروژه‌ها و منابع معتبر مسیر یادگیری C++ را تثبیت می‌کنند.",
        ["Conditional Statement Exercises: تمرین‌های موضوعی پایه‌ها را تقویت و چالش‌های الگوریتمی مهارت حل مسئله را افزایش می‌دهند.", "Conditional Statement Exercises: مستندات رسمی، cppreference، Core Guidelines و منابع جامعه مراجع معتبر یادگیری‌اند.", "کاربرد عملی: هر مفهوم را با نوشتن کد، تست و توضیح آن برای دیگران تثبیت کنید."],
        "#include <iostream>\n\nint main() {\n    int n = 4;\n    std::cout << (n % 2 == 0 ? \"even\" : \"odd\");\n}\n",
        "even",
        "مطالعهٔ استاندارد و تمرین منظم را با ساخت پروژه‌های واقعی ترکیب کنید.",
        "cpp");

    add(1424,
        "Loop Exercises",
        "در این درس «Loop Exercises» را بررسی می‌کنیم؛ تمرین‌ها، پروژه‌ها و منابع معتبر مسیر یادگیری C++ را تثبیت می‌کنند.",
        ["Loop Exercises: تمرین‌های موضوعی پایه‌ها را تقویت و چالش‌های الگوریتمی مهارت حل مسئله را افزایش می‌دهند.", "Loop Exercises: مستندات رسمی، cppreference، Core Guidelines و منابع جامعه مراجع معتبر یادگیری‌اند.", "کاربرد عملی: هر مفهوم را با نوشتن کد، تست و توضیح آن برای دیگران تثبیت کنید."],
        "#include <iostream>\n\nint main() {\n    int sum = 0;\n    for (int i = 1; i <= 5; ++i) sum += i;\n    std::cout << sum;\n}\n",
        "15",
        "مطالعهٔ استاندارد و تمرین منظم را با ساخت پروژه‌های واقعی ترکیب کنید.",
        "cpp");

    add(1425,
        "Array Exercises",
        "در این درس «Array Exercises» را بررسی می‌کنیم؛ تمرین‌ها، پروژه‌ها و منابع معتبر مسیر یادگیری C++ را تثبیت می‌کنند.",
        ["Array Exercises: تمرین‌های موضوعی پایه‌ها را تقویت و چالش‌های الگوریتمی مهارت حل مسئله را افزایش می‌دهند.", "Array Exercises: مستندات رسمی، cppreference، Core Guidelines و منابع جامعه مراجع معتبر یادگیری‌اند.", "کاربرد عملی: هر مفهوم را با نوشتن کد، تست و توضیح آن برای دیگران تثبیت کنید."],
        "#include <iostream>\n\nint main() {\n    int values[] = {4, 2, 9};\n    int max = values[0];\n    for (int v : values) if (v > max) max = v;\n    std::cout << max;\n}\n",
        "9",
        "مطالعهٔ استاندارد و تمرین منظم را با ساخت پروژه‌های واقعی ترکیب کنید.",
        "cpp");

    add(1426,
        "Pointer Exercises",
        "در این درس «Pointer Exercises» را بررسی می‌کنیم؛ تمرین‌ها، پروژه‌ها و منابع معتبر مسیر یادگیری C++ را تثبیت می‌کنند.",
        ["Pointer Exercises: تمرین‌های موضوعی پایه‌ها را تقویت و چالش‌های الگوریتمی مهارت حل مسئله را افزایش می‌دهند.", "Pointer Exercises: مستندات رسمی، cppreference، Core Guidelines و منابع جامعه مراجع معتبر یادگیری‌اند.", "کاربرد عملی: هر مفهوم را با نوشتن کد، تست و توضیح آن برای دیگران تثبیت کنید."],
        "#include <iostream>\n\nint main() {\n    int value = 8;\n    int* p = &value;\n    *p += 2;\n    std::cout << value;\n}\n",
        "10",
        "مطالعهٔ استاندارد و تمرین منظم را با ساخت پروژه‌های واقعی ترکیب کنید.",
        "cpp");

    add(1427,
        "Reference Exercises",
        "در این درس «Reference Exercises» را بررسی می‌کنیم؛ تمرین‌ها، پروژه‌ها و منابع معتبر مسیر یادگیری C++ را تثبیت می‌کنند.",
        ["Reference Exercises: تمرین‌های موضوعی پایه‌ها را تقویت و چالش‌های الگوریتمی مهارت حل مسئله را افزایش می‌دهند.", "Reference Exercises: مستندات رسمی، cppreference، Core Guidelines و منابع جامعه مراجع معتبر یادگیری‌اند.", "کاربرد عملی: هر مفهوم را با نوشتن کد، تست و توضیح آن برای دیگران تثبیت کنید."],
        "// Focus: Reference Exercises\n#include <iostream>\n\nint main() {\n    int value = 5;\n    int& ref = value;\n    ref = 9;\n    std::cout << value;\n}\n",
        "9",
        "مطالعهٔ استاندارد و تمرین منظم را با ساخت پروژه‌های واقعی ترکیب کنید.",
        "cpp");

    add(1428,
        "Function Exercises",
        "در این درس «Function Exercises» را بررسی می‌کنیم؛ تمرین‌ها، پروژه‌ها و منابع معتبر مسیر یادگیری C++ را تثبیت می‌کنند.",
        ["Function Exercises: تمرین‌های موضوعی پایه‌ها را تقویت و چالش‌های الگوریتمی مهارت حل مسئله را افزایش می‌دهند.", "Function Exercises: مستندات رسمی، cppreference، Core Guidelines و منابع جامعه مراجع معتبر یادگیری‌اند.", "کاربرد عملی: هر مفهوم را با نوشتن کد، تست و توضیح آن برای دیگران تثبیت کنید."],
        "#include <iostream>\n\nint factorial(int n) { return n <= 1 ? 1 : n * factorial(n - 1); }\nint main() { std::cout << factorial(5); }\n",
        "120",
        "مطالعهٔ استاندارد و تمرین منظم را با ساخت پروژه‌های واقعی ترکیب کنید.",
        "cpp");

    add(1429,
        "Recursion Exercises",
        "در این درس «Recursion Exercises» را بررسی می‌کنیم؛ تمرین‌ها، پروژه‌ها و منابع معتبر مسیر یادگیری C++ را تثبیت می‌کنند.",
        ["Recursion Exercises: تمرین‌های موضوعی پایه‌ها را تقویت و چالش‌های الگوریتمی مهارت حل مسئله را افزایش می‌دهند.", "Recursion Exercises: مستندات رسمی، cppreference، Core Guidelines و منابع جامعه مراجع معتبر یادگیری‌اند.", "کاربرد عملی: هر مفهوم را با نوشتن کد، تست و توضیح آن برای دیگران تثبیت کنید."],
        "#include <iostream>\n\nint sumDigits(int n) { return n == 0 ? 0 : n % 10 + sumDigits(n / 10); }\nint main() { std::cout << sumDigits(1234); }\n",
        "10",
        "مطالعهٔ استاندارد و تمرین منظم را با ساخت پروژه‌های واقعی ترکیب کنید.",
        "cpp");

    add(1430,
        "Structure and Enumeration Exercises",
        "در این درس «Structure and Enumeration Exercises» را بررسی می‌کنیم؛ تمرین‌ها، پروژه‌ها و منابع معتبر مسیر یادگیری C++ را تثبیت می‌کنند.",
        ["Structure and Enumeration Exercises: تمرین‌های موضوعی پایه‌ها را تقویت و چالش‌های الگوریتمی مهارت حل مسئله را افزایش می‌دهند.", "Structure and Enumeration Exercises: مستندات رسمی، cppreference، Core Guidelines و منابع جامعه مراجع معتبر یادگیری‌اند.", "کاربرد عملی: هر مفهوم را با نوشتن کد، تست و توضیح آن برای دیگران تثبیت کنید."],
        "#include <iostream>\n\nenum class Color { Red, Green };\nstruct Pixel { Color color; int x; };\nint main() { Pixel p{Color::Green, 3}; std::cout << p.x << \" \" << static_cast<int>(p.color); }\n",
        "3 1",
        "مطالعهٔ استاندارد و تمرین منظم را با ساخت پروژه‌های واقعی ترکیب کنید.",
        "cpp");

    add(1431,
        "Class and Object Exercises",
        "در این درس «Class and Object Exercises» را بررسی می‌کنیم؛ تمرین‌ها، پروژه‌ها و منابع معتبر مسیر یادگیری C++ را تثبیت می‌کنند.",
        ["Class and Object Exercises: تمرین‌های موضوعی پایه‌ها را تقویت و چالش‌های الگوریتمی مهارت حل مسئله را افزایش می‌دهند.", "Class and Object Exercises: مستندات رسمی، cppreference، Core Guidelines و منابع جامعه مراجع معتبر یادگیری‌اند.", "کاربرد عملی: هر مفهوم را با نوشتن کد، تست و توضیح آن برای دیگران تثبیت کنید."],
        "#include <iostream>\n\nclass Counter { public: void increment() { value++; } int get() const { return value; } private: int value = 0; };\nint main() { Counter c; c.increment(); c.increment(); std::cout << c.get(); }\n",
        "2",
        "مطالعهٔ استاندارد و تمرین منظم را با ساخت پروژه‌های واقعی ترکیب کنید.",
        "cpp");

    add(1432,
        "Inheritance and Polymorphism Exercises",
        "در این درس «Inheritance and Polymorphism Exercises» را بررسی می‌کنیم؛ تمرین‌ها، پروژه‌ها و منابع معتبر مسیر یادگیری C++ را تثبیت می‌کنند.",
        ["Inheritance and Polymorphism Exercises: تمرین‌های موضوعی پایه‌ها را تقویت و چالش‌های الگوریتمی مهارت حل مسئله را افزایش می‌دهند.", "Inheritance and Polymorphism Exercises: مستندات رسمی، cppreference، Core Guidelines و منابع جامعه مراجع معتبر یادگیری‌اند.", "کاربرد عملی: هر مفهوم را با نوشتن کد، تست و توضیح آن برای دیگران تثبیت کنید."],
        "#include <string>\n#include <iostream>\n\nstruct Animal { virtual std::string sound() const { return \"...\"; } virtual ~Animal() = default; };\nstruct Dog : Animal { std::string sound() const override { return \"woof\"; } };\nint main() { Dog d; Animal& a = d; std::cout << a.sound(); }\n",
        "woof",
        "مطالعهٔ استاندارد و تمرین منظم را با ساخت پروژه‌های واقعی ترکیب کنید.",
        "cpp");

    add(1433,
        "Operator Overloading Exercises",
        "در این درس «Operator Overloading Exercises» را بررسی می‌کنیم؛ تمرین‌ها، پروژه‌ها و منابع معتبر مسیر یادگیری C++ را تثبیت می‌کنند.",
        ["Operator Overloading Exercises: تمرین‌های موضوعی پایه‌ها را تقویت و چالش‌های الگوریتمی مهارت حل مسئله را افزایش می‌دهند.", "Operator Overloading Exercises: مستندات رسمی، cppreference، Core Guidelines و منابع جامعه مراجع معتبر یادگیری‌اند.", "کاربرد عملی: هر مفهوم را با نوشتن کد، تست و توضیح آن برای دیگران تثبیت کنید."],
        "#include <iostream>\n\nstruct Vector2 { int x, y; Vector2 operator+(const Vector2& o) const { return {x + o.x, y + o.y}; } };\nint main() { Vector2 r = Vector2{1, 2} + Vector2{3, 4}; std::cout << r.x << \",\" << r.y; }\n",
        "4,6",
        "مطالعهٔ استاندارد و تمرین منظم را با ساخت پروژه‌های واقعی ترکیب کنید.",
        "cpp");

    add(1434,
        "Template Exercises",
        "در این درس «Template Exercises» را بررسی می‌کنیم؛ تمرین‌ها، پروژه‌ها و منابع معتبر مسیر یادگیری C++ را تثبیت می‌کنند.",
        ["Template Exercises: تمرین‌های موضوعی پایه‌ها را تقویت و چالش‌های الگوریتمی مهارت حل مسئله را افزایش می‌دهند.", "Template Exercises: مستندات رسمی، cppreference، Core Guidelines و منابع جامعه مراجع معتبر یادگیری‌اند.", "کاربرد عملی: هر مفهوم را با نوشتن کد، تست و توضیح آن برای دیگران تثبیت کنید."],
        "#include <iostream>\n\ntemplate <typename T> T maximum(T a, T b) { return a > b ? a : b; }\nint main() { std::cout << maximum(3, 7) << \" \" << maximum(2.5, 1.5); }\n",
        "7 2.5",
        "مطالعهٔ استاندارد و تمرین منظم را با ساخت پروژه‌های واقعی ترکیب کنید.",
        "cpp");

    add(1435,
        "Exception Handling Exercises",
        "در این درس «Exception Handling Exercises» را بررسی می‌کنیم؛ تمرین‌ها، پروژه‌ها و منابع معتبر مسیر یادگیری C++ را تثبیت می‌کنند.",
        ["Exception Handling Exercises: تمرین‌های موضوعی پایه‌ها را تقویت و چالش‌های الگوریتمی مهارت حل مسئله را افزایش می‌دهند.", "Exception Handling Exercises: مستندات رسمی، cppreference، Core Guidelines و منابع جامعه مراجع معتبر یادگیری‌اند.", "کاربرد عملی: هر مفهوم را با نوشتن کد، تست و توضیح آن برای دیگران تثبیت کنید."],
        "#include <exception>\n#include <iostream>\n\n#include <stdexcept>\nint divide(int a, int b) { if (b == 0) throw std::runtime_error(\"zero\"); return a / b; }\nint main() { try { std::cout << divide(10, 0); } catch (const std::exception& e) { std::cout << e.what(); } }\n",
        "zero",
        "مطالعهٔ استاندارد و تمرین منظم را با ساخت پروژه‌های واقعی ترکیب کنید.",
        "cpp");

    add(1436,
        "STL Container Exercises",
        "در این درس «STL Container Exercises» را بررسی می‌کنیم؛ تمرین‌ها، پروژه‌ها و منابع معتبر مسیر یادگیری C++ را تثبیت می‌کنند.",
        ["STL Container Exercises: تمرین‌های موضوعی پایه‌ها را تقویت و چالش‌های الگوریتمی مهارت حل مسئله را افزایش می‌دهند.", "STL Container Exercises: مستندات رسمی، cppreference، Core Guidelines و منابع جامعه مراجع معتبر یادگیری‌اند.", "کاربرد عملی: هر مفهوم را با نوشتن کد، تست و توضیح آن برای دیگران تثبیت کنید."],
        "#include <iostream>\n\n#include <set>\nint main() { std::set<int> values{3, 1, 2, 1}; std::cout << values.size() << \" \" << *values.begin(); }\n",
        "3 1",
        "مطالعهٔ استاندارد و تمرین منظم را با ساخت پروژه‌های واقعی ترکیب کنید.",
        "cpp");

    add(1437,
        "Iterator and Algorithm Exercises",
        "در این درس «Iterator and Algorithm Exercises» را بررسی می‌کنیم؛ تمرین‌ها، پروژه‌ها و منابع معتبر مسیر یادگیری C++ را تثبیت می‌کنند.",
        ["Iterator and Algorithm Exercises: تمرین‌های موضوعی پایه‌ها را تقویت و چالش‌های الگوریتمی مهارت حل مسئله را افزایش می‌دهند.", "Iterator and Algorithm Exercises: مستندات رسمی، cppreference، Core Guidelines و منابع جامعه مراجع معتبر یادگیری‌اند.", "کاربرد عملی: هر مفهوم را با نوشتن کد، تست و توضیح آن برای دیگران تثبیت کنید."],
        "#include <iostream>\n\n#include <vector>\n#include <algorithm>\nint main() { std::vector<int> v{1, 2, 3, 4}; auto it = std::find_if(v.begin(), v.end(), [](int x) { return x % 2 == 0; }); std::cout << *it; }\n",
        "2",
        "مطالعهٔ استاندارد و تمرین منظم را با ساخت پروژه‌های واقعی ترکیب کنید.",
        "cpp");

    add(1438,
        "File Handling Exercises",
        "در این درس «File Handling Exercises» را بررسی می‌کنیم؛ تمرین‌ها، پروژه‌ها و منابع معتبر مسیر یادگیری C++ را تثبیت می‌کنند.",
        ["File Handling Exercises: تمرین‌های موضوعی پایه‌ها را تقویت و چالش‌های الگوریتمی مهارت حل مسئله را افزایش می‌دهند.", "File Handling Exercises: مستندات رسمی، cppreference، Core Guidelines و منابع جامعه مراجع معتبر یادگیری‌اند.", "کاربرد عملی: هر مفهوم را با نوشتن کد، تست و توضیح آن برای دیگران تثبیت کنید."],
        "#include <fstream>\n#include <iostream>\n#include <string>\nint main() { std::ofstream(\"exercise.txt\") << \"cpp\"; std::ifstream in(\"exercise.txt\"); std::string text; in >> text; std::cout << text; }\n",
        "cpp",
        "مطالعهٔ استاندارد و تمرین منظم را با ساخت پروژه‌های واقعی ترکیب کنید.",
        "cpp");

    add(1439,
        "Memory Management Exercises",
        "در این درس «Memory Management Exercises» را بررسی می‌کنیم؛ تمرین‌ها، پروژه‌ها و منابع معتبر مسیر یادگیری C++ را تثبیت می‌کنند.",
        ["Memory Management Exercises: تمرین‌های موضوعی پایه‌ها را تقویت و چالش‌های الگوریتمی مهارت حل مسئله را افزایش می‌دهند.", "Memory Management Exercises: مستندات رسمی، cppreference، Core Guidelines و منابع جامعه مراجع معتبر یادگیری‌اند.", "کاربرد عملی: هر مفهوم را با نوشتن کد، تست و توضیح آن برای دیگران تثبیت کنید."],
        "#include <iostream>\n\n#include <memory>\nint main() { auto p = std::make_unique<int>(42); std::cout << *p; }\n",
        "42",
        "مطالعهٔ استاندارد و تمرین منظم را با ساخت پروژه‌های واقعی ترکیب کنید.",
        "cpp");

    add(1440,
        "Multithreading Exercises",
        "در این درس «Multithreading Exercises» را بررسی می‌کنیم؛ تمرین‌ها، پروژه‌ها و منابع معتبر مسیر یادگیری C++ را تثبیت می‌کنند.",
        ["Multithreading Exercises: تمرین‌های موضوعی پایه‌ها را تقویت و چالش‌های الگوریتمی مهارت حل مسئله را افزایش می‌دهند.", "Multithreading Exercises: مستندات رسمی، cppreference، Core Guidelines و منابع جامعه مراجع معتبر یادگیری‌اند.", "کاربرد عملی: هر مفهوم را با نوشتن کد، تست و توضیح آن برای دیگران تثبیت کنید."],
        "#include <iostream>\n\n#include <thread>\n#include <atomic>\nint main() { std::atomic<int> counter{0}; std::thread t([&] { counter.fetch_add(1); }); t.join(); std::cout << counter.load(); }\n",
        "1",
        "مطالعهٔ استاندارد و تمرین منظم را با ساخت پروژه‌های واقعی ترکیب کنید.",
        "cpp");

    add(1441,
        "Data Structure Exercises",
        "در این درس «Data Structure Exercises» را بررسی می‌کنیم؛ تمرین‌ها، پروژه‌ها و منابع معتبر مسیر یادگیری C++ را تثبیت می‌کنند.",
        ["Data Structure Exercises: تمرین‌های موضوعی پایه‌ها را تقویت و چالش‌های الگوریتمی مهارت حل مسئله را افزایش می‌دهند.", "Data Structure Exercises: مستندات رسمی، cppreference، Core Guidelines و منابع جامعه مراجع معتبر یادگیری‌اند.", "کاربرد عملی: هر مفهوم را با نوشتن کد، تست و توضیح آن برای دیگران تثبیت کنید."],
        "#include <iostream>\n\n#include <vector>\nint main() { std::vector<int> stack; stack.push_back(1); stack.push_back(2); std::cout << stack.back(); stack.pop_back(); std::cout << stack.back(); }\n",
        "21",
        "مطالعهٔ استاندارد و تمرین منظم را با ساخت پروژه‌های واقعی ترکیب کنید.",
        "cpp");

    add(1442,
        "Algorithm Challenges",
        "در این درس «Algorithm Challenges» را بررسی می‌کنیم؛ تمرین‌ها، پروژه‌ها و منابع معتبر مسیر یادگیری C++ را تثبیت می‌کنند.",
        ["Algorithm Challenges: تمرین‌های موضوعی پایه‌ها را تقویت و چالش‌های الگوریتمی مهارت حل مسئله را افزایش می‌دهند.", "Algorithm Challenges: مستندات رسمی، cppreference، Core Guidelines و منابع جامعه مراجع معتبر یادگیری‌اند.", "کاربرد عملی: هر مفهوم را با نوشتن کد، تست و توضیح آن برای دیگران تثبیت کنید."],
        "#include <iostream>\n\n#include <unordered_map>\n#include <vector>\nint main() { std::vector<int> nums{2, 7, 11, 15}; int target = 9; std::unordered_map<int, int> seen; for (int i = 0; i < static_cast<int>(nums.size()); ++i) { auto it = seen.find(target - nums[i]); if (it != seen.end()) { std::cout << it->second << \",\" << i; break; } seen[nums[i]] = i; } }\n",
        "0,1",
        "مطالعهٔ استاندارد و تمرین منظم را با ساخت پروژه‌های واقعی ترکیب کنید.",
        "cpp");

    add(1443,
        "Debugging Challenges",
        "در این درس «Debugging Challenges» را بررسی می‌کنیم؛ تمرین‌ها، پروژه‌ها و منابع معتبر مسیر یادگیری C++ را تثبیت می‌کنند.",
        ["Debugging Challenges: تمرین‌های موضوعی پایه‌ها را تقویت و چالش‌های الگوریتمی مهارت حل مسئله را افزایش می‌دهند.", "Debugging Challenges: مستندات رسمی، cppreference، Core Guidelines و منابع جامعه مراجع معتبر یادگیری‌اند.", "کاربرد عملی: هر مفهوم را با نوشتن کد، تست و توضیح آن برای دیگران تثبیت کنید."],
        "#include <iostream>\n\nint main() { int total = 0; for (int i = 1; i <= 4; ++i) total += i; std::cout << total; }\n",
        "10",
        "مطالعهٔ استاندارد و تمرین منظم را با ساخت پروژه‌های واقعی ترکیب کنید.",
        "cpp");

    add(1444,
        "C++ Coding Challenges",
        "در این درس «C++ Coding Challenges» را بررسی می‌کنیم؛ تمرین‌ها، پروژه‌ها و منابع معتبر مسیر یادگیری C++ را تثبیت می‌کنند.",
        ["C++ Coding Challenges: تمرین‌های موضوعی پایه‌ها را تقویت و چالش‌های الگوریتمی مهارت حل مسئله را افزایش می‌دهند.", "C++ Coding Challenges: مستندات رسمی، cppreference، Core Guidelines و منابع جامعه مراجع معتبر یادگیری‌اند.", "کاربرد عملی: هر مفهوم را با نوشتن کد، تست و توضیح آن برای دیگران تثبیت کنید."],
        "#include <iostream>\n#include <string>\n\nint main() { std::string s = \"level\", r(s.rbegin(), s.rend()); std::cout << (s == r); }\n",
        "1",
        "مطالعهٔ استاندارد و تمرین منظم را با ساخت پروژه‌های واقعی ترکیب کنید.",
        "cpp");

    add(1445,
        "C++ Quizzes",
        "در این درس «C++ Quizzes» را بررسی می‌کنیم؛ تمرین‌ها، پروژه‌ها و منابع معتبر مسیر یادگیری C++ را تثبیت می‌کنند.",
        ["C++ Quizzes: تمرین‌های موضوعی پایه‌ها را تقویت و چالش‌های الگوریتمی مهارت حل مسئله را افزایش می‌دهند.", "C++ Quizzes: مستندات رسمی، cppreference، Core Guidelines و منابع جامعه مراجع معتبر یادگیری‌اند.", "کاربرد عملی: هر مفهوم را با نوشتن کد، تست و توضیح آن برای دیگران تثبیت کنید."],
        "#include <iostream>\n\nint main() { int a = 5; int b = a++; std::cout << a << \" \" << b; }\n",
        "6 5",
        "مطالعهٔ استاندارد و تمرین منظم را با ساخت پروژه‌های واقعی ترکیب کنید.",
        "cpp");

    add(1446,
        "C++ Practice Problems",
        "در این درس «C++ Practice Problems» را بررسی می‌کنیم؛ تمرین‌ها، پروژه‌ها و منابع معتبر مسیر یادگیری C++ را تثبیت می‌کنند.",
        ["C++ Practice Problems: تمرین‌های موضوعی پایه‌ها را تقویت و چالش‌های الگوریتمی مهارت حل مسئله را افزایش می‌دهند.", "C++ Practice Problems: مستندات رسمی، cppreference، Core Guidelines و منابع جامعه مراجع معتبر یادگیری‌اند.", "کاربرد عملی: هر مفهوم را با نوشتن کد، تست و توضیح آن برای دیگران تثبیت کنید."],
        "#include <iostream>\n\nint main() { int n = 17, count = 0; for (int d = 1; d <= n; ++d) if (n % d == 0) ++count; std::cout << count; }\n",
        "2",
        "مطالعهٔ استاندارد و تمرین منظم را با ساخت پروژه‌های واقعی ترکیب کنید.",
        "cpp");

    add(1447,
        "W3Schools C++ Tutorial",
        "در این درس «W3Schools C++ Tutorial» را بررسی می‌کنیم؛ تمرین‌ها، پروژه‌ها و منابع معتبر مسیر یادگیری C++ را تثبیت می‌کنند.",
        ["W3Schools C++ Tutorial: تمرین‌های موضوعی پایه‌ها را تقویت و چالش‌های الگوریتمی مهارت حل مسئله را افزایش می‌دهند.", "W3Schools C++ Tutorial: مستندات رسمی، cppreference، Core Guidelines و منابع جامعه مراجع معتبر یادگیری‌اند.", "کاربرد عملی: هر مفهوم را با نوشتن کد، تست و توضیح آن برای دیگران تثبیت کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"https://www.w3schools.com/cpp/\";\n}\n",
        "https://www.w3schools.com/cpp/",
        "مطالعهٔ استاندارد و تمرین منظم را با ساخت پروژه‌های واقعی ترکیب کنید.",
        "cpp");

    add(1448,
        "W3Schools C++ Exercises",
        "در این درس «W3Schools C++ Exercises» را بررسی می‌کنیم؛ تمرین‌ها، پروژه‌ها و منابع معتبر مسیر یادگیری C++ را تثبیت می‌کنند.",
        ["W3Schools C++ Exercises: تمرین‌های موضوعی پایه‌ها را تقویت و چالش‌های الگوریتمی مهارت حل مسئله را افزایش می‌دهند.", "W3Schools C++ Exercises: مستندات رسمی، cppreference، Core Guidelines و منابع جامعه مراجع معتبر یادگیری‌اند.", "کاربرد عملی: هر مفهوم را با نوشتن کد، تست و توضیح آن برای دیگران تثبیت کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"https://www.w3schools.com/cpp/exercise.asp\";\n}\n",
        "https://www.w3schools.com/cpp/exercise.asp",
        "مطالعهٔ استاندارد و تمرین منظم را با ساخت پروژه‌های واقعی ترکیب کنید.",
        "cpp");

    add(1449,
        "cppreference C++ Reference",
        "در این درس «cppreference C++ Reference» را بررسی می‌کنیم؛ تمرین‌ها، پروژه‌ها و منابع معتبر مسیر یادگیری C++ را تثبیت می‌کنند.",
        ["cppreference C++ Reference: تمرین‌های موضوعی پایه‌ها را تقویت و چالش‌های الگوریتمی مهارت حل مسئله را افزایش می‌دهند.", "cppreference C++ Reference: مستندات رسمی، cppreference، Core Guidelines و منابع جامعه مراجع معتبر یادگیری‌اند.", "کاربرد عملی: هر مفهوم را با نوشتن کد، تست و توضیح آن برای دیگران تثبیت کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"https://en.cppreference.com/w/cpp\";\n}\n",
        "https://en.cppreference.com/w/cpp",
        "مطالعهٔ استاندارد و تمرین منظم را با ساخت پروژه‌های واقعی ترکیب کنید.",
        "cpp");

    add(1450,
        "ISO C++ Standard Documents",
        "در این درس «ISO C++ Standard Documents» را بررسی می‌کنیم؛ تمرین‌ها، پروژه‌ها و منابع معتبر مسیر یادگیری C++ را تثبیت می‌کنند.",
        ["ISO C++ Standard Documents: تمرین‌های موضوعی پایه‌ها را تقویت و چالش‌های الگوریتمی مهارت حل مسئله را افزایش می‌دهند.", "ISO C++ Standard Documents: مستندات رسمی، cppreference، Core Guidelines و منابع جامعه مراجع معتبر یادگیری‌اند.", "کاربرد عملی: هر مفهوم را با نوشتن کد، تست و توضیح آن برای دیگران تثبیت کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"https://isocpp.org/std/the-standard\";\n}\n",
        "https://isocpp.org/std/the-standard",
        "مطالعهٔ استاندارد و تمرین منظم را با ساخت پروژه‌های واقعی ترکیب کنید.",
        "cpp");

    add(1451,
        "C++ Core Guidelines",
        "در این درس «C++ Core Guidelines» را بررسی می‌کنیم؛ تمرین‌ها، پروژه‌ها و منابع معتبر مسیر یادگیری C++ را تثبیت می‌کنند.",
        ["C++ Core Guidelines: تمرین‌های موضوعی پایه‌ها را تقویت و چالش‌های الگوریتمی مهارت حل مسئله را افزایش می‌دهند.", "C++ Core Guidelines: مستندات رسمی، cppreference، Core Guidelines و منابع جامعه مراجع معتبر یادگیری‌اند.", "کاربرد عملی: هر مفهوم را با نوشتن کد، تست و توضیح آن برای دیگران تثبیت کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"https://isocpp.github.io/CppCoreGuidelines/\";\n}\n",
        "https://isocpp.github.io/CppCoreGuidelines/",
        "مطالعهٔ استاندارد و تمرین منظم را با ساخت پروژه‌های واقعی ترکیب کنید.",
        "cpp");

    add(1452,
        "C++ FAQ",
        "در این درس «C++ FAQ» را بررسی می‌کنیم؛ تمرین‌ها، پروژه‌ها و منابع معتبر مسیر یادگیری C++ را تثبیت می‌کنند.",
        ["C++ FAQ: تمرین‌های موضوعی پایه‌ها را تقویت و چالش‌های الگوریتمی مهارت حل مسئله را افزایش می‌دهند.", "C++ FAQ: مستندات رسمی، cppreference، Core Guidelines و منابع جامعه مراجع معتبر یادگیری‌اند.", "کاربرد عملی: هر مفهوم را با نوشتن کد، تست و توضیح آن برای دیگران تثبیت کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"https://isocpp.org/faq\";\n}\n",
        "https://isocpp.org/faq",
        "مطالعهٔ استاندارد و تمرین منظم را با ساخت پروژه‌های واقعی ترکیب کنید.",
        "cpp");

    add(1453,
        "GCC Documentation",
        "در این درس «GCC Documentation» را بررسی می‌کنیم؛ تمرین‌ها، پروژه‌ها و منابع معتبر مسیر یادگیری C++ را تثبیت می‌کنند.",
        ["GCC Documentation: تمرین‌های موضوعی پایه‌ها را تقویت و چالش‌های الگوریتمی مهارت حل مسئله را افزایش می‌دهند.", "GCC Documentation: مستندات رسمی، cppreference، Core Guidelines و منابع جامعه مراجع معتبر یادگیری‌اند.", "کاربرد عملی: هر مفهوم را با نوشتن کد، تست و توضیح آن برای دیگران تثبیت کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"https://gcc.gnu.org/onlinedocs/\";\n}\n",
        "https://gcc.gnu.org/onlinedocs/",
        "مطالعهٔ استاندارد و تمرین منظم را با ساخت پروژه‌های واقعی ترکیب کنید.",
        "cpp");

    add(1454,
        "Clang Documentation",
        "در این درس «Clang Documentation» را بررسی می‌کنیم؛ تمرین‌ها، پروژه‌ها و منابع معتبر مسیر یادگیری C++ را تثبیت می‌کنند.",
        ["Clang Documentation: تمرین‌های موضوعی پایه‌ها را تقویت و چالش‌های الگوریتمی مهارت حل مسئله را افزایش می‌دهند.", "Clang Documentation: مستندات رسمی، cppreference، Core Guidelines و منابع جامعه مراجع معتبر یادگیری‌اند.", "کاربرد عملی: هر مفهوم را با نوشتن کد، تست و توضیح آن برای دیگران تثبیت کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"https://clang.llvm.org/docs/\";\n}\n",
        "https://clang.llvm.org/docs/",
        "مطالعهٔ استاندارد و تمرین منظم را با ساخت پروژه‌های واقعی ترکیب کنید.",
        "cpp");

    add(1455,
        "Microsoft C++ Documentation",
        "در این درس «Microsoft C++ Documentation» را بررسی می‌کنیم؛ تمرین‌ها، پروژه‌ها و منابع معتبر مسیر یادگیری C++ را تثبیت می‌کنند.",
        ["Microsoft C++ Documentation: تمرین‌های موضوعی پایه‌ها را تقویت و چالش‌های الگوریتمی مهارت حل مسئله را افزایش می‌دهند.", "Microsoft C++ Documentation: مستندات رسمی، cppreference، Core Guidelines و منابع جامعه مراجع معتبر یادگیری‌اند.", "کاربرد عملی: هر مفهوم را با نوشتن کد، تست و توضیح آن برای دیگران تثبیت کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"https://learn.microsoft.com/cpp/\";\n}\n",
        "https://learn.microsoft.com/cpp/",
        "مطالعهٔ استاندارد و تمرین منظم را با ساخت پروژه‌های واقعی ترکیب کنید.",
        "cpp");

    add(1456,
        "CMake Documentation",
        "در این درس «CMake Documentation» را بررسی می‌کنیم؛ تمرین‌ها، پروژه‌ها و منابع معتبر مسیر یادگیری C++ را تثبیت می‌کنند.",
        ["CMake Documentation: تمرین‌های موضوعی پایه‌ها را تقویت و چالش‌های الگوریتمی مهارت حل مسئله را افزایش می‌دهند.", "CMake Documentation: مستندات رسمی، cppreference، Core Guidelines و منابع جامعه مراجع معتبر یادگیری‌اند.", "کاربرد عملی: هر مفهوم را با نوشتن کد، تست و توضیح آن برای دیگران تثبیت کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"https://cmake.org/documentation/\";\n}\n",
        "https://cmake.org/documentation/",
        "مطالعهٔ استاندارد و تمرین منظم را با ساخت پروژه‌های واقعی ترکیب کنید.",
        "cpp");

    add(1457,
        "Boost Documentation",
        "در این درس «Boost Documentation» را بررسی می‌کنیم؛ تمرین‌ها، پروژه‌ها و منابع معتبر مسیر یادگیری C++ را تثبیت می‌کنند.",
        ["Boost Documentation: تمرین‌های موضوعی پایه‌ها را تقویت و چالش‌های الگوریتمی مهارت حل مسئله را افزایش می‌دهند.", "Boost Documentation: مستندات رسمی، cppreference، Core Guidelines و منابع جامعه مراجع معتبر یادگیری‌اند.", "کاربرد عملی: هر مفهوم را با نوشتن کد، تست و توضیح آن برای دیگران تثبیت کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"https://www.boost.org/doc/\";\n}\n",
        "https://www.boost.org/doc/",
        "مطالعهٔ استاندارد و تمرین منظم را با ساخت پروژه‌های واقعی ترکیب کنید.",
        "cpp");

    add(1458,
        "Compiler Support Tables",
        "در این درس «Compiler Support Tables» را بررسی می‌کنیم؛ تمرین‌ها، پروژه‌ها و منابع معتبر مسیر یادگیری C++ را تثبیت می‌کنند.",
        ["Compiler Support Tables: تمرین‌های موضوعی پایه‌ها را تقویت و چالش‌های الگوریتمی مهارت حل مسئله را افزایش می‌دهند.", "Compiler Support Tables: مستندات رسمی، cppreference، Core Guidelines و منابع جامعه مراجع معتبر یادگیری‌اند.", "کاربرد عملی: هر مفهوم را با نوشتن کد، تست و توضیح آن برای دیگران تثبیت کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"https://en.cppreference.com/w/cpp/compiler_support\";\n}\n",
        "https://en.cppreference.com/w/cpp/compiler_support",
        "مطالعهٔ استاندارد و تمرین منظم را با ساخت پروژه‌های واقعی ترکیب کنید.",
        "cpp");

    add(1459,
        "C++ Community and Learning Resources",
        "در این درس «C++ Community and Learning Resources» را بررسی می‌کنیم؛ تمرین‌ها، پروژه‌ها و منابع معتبر مسیر یادگیری C++ را تثبیت می‌کنند.",
        ["C++ Community and Learning Resources: تمرین‌های موضوعی پایه‌ها را تقویت و چالش‌های الگوریتمی مهارت حل مسئله را افزایش می‌دهند.", "C++ Community and Learning Resources: مستندات رسمی، cppreference، Core Guidelines و منابع جامعه مراجع معتبر یادگیری‌اند.", "کاربرد عملی: هر مفهوم را با نوشتن کد، تست و توضیح آن برای دیگران تثبیت کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"https://isocpp.org/get-started\";\n}\n",
        "https://isocpp.org/get-started",
        "مطالعهٔ استاندارد و تمرین منظم را با ساخت پروژه‌های واقعی ترکیب کنید.",
        "cpp");

})();
