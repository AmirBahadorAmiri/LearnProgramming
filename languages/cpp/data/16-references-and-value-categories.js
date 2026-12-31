(function () {
    const add = cppGroup("16. References and Value Categories");

    add(386,
        "Introduction to References",
        "در این درس «Introduction to References» را بررسی می‌کنیم؛ ارجاع‌ها نام‌های مستعار برای اشیای موجود و پایهٔ انتقال بهینهٔ داده هستند.",
        ["Introduction to References: lvalue reference با & و rvalue reference با && تعریف می‌شود و reference collapsing قواعد ترکیب را تعیین می‌کند.", "Introduction to References: دسته‌های مقداری lvalue، prvalue و xvalue رفتار ارجاع‌ها و انتقال را مشخص می‌کنند.", "کاربرد عملی: برای پارامترهای گران از const T& و برای انتقال از forwarding reference استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    int value = 5;\n    int& ref = value;\n    ref = 9;\n    std::cout << value;\n}\n",
        "9",
        "ارجاع را همیشه هنگام تعریف مقداردهی کنید و به عمر شیء مرجع توجه نمایید.",
        "cpp");

    add(387,
        "Lvalue References",
        "در این درس «Lvalue References» را بررسی می‌کنیم؛ ارجاع‌ها نام‌های مستعار برای اشیای موجود و پایهٔ انتقال بهینهٔ داده هستند.",
        ["Lvalue References: lvalue reference با & و rvalue reference با && تعریف می‌شود و reference collapsing قواعد ترکیب را تعیین می‌کند.", "Lvalue References: دسته‌های مقداری lvalue، prvalue و xvalue رفتار ارجاع‌ها و انتقال را مشخص می‌کنند.", "کاربرد عملی: برای پارامترهای گران از const T& و برای انتقال از forwarding reference استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    int value = 4;\n    int& ref = value;\n    std::cout << ref;\n}\n",
        "4",
        "ارجاع را همیشه هنگام تعریف مقداردهی کنید و به عمر شیء مرجع توجه نمایید.",
        "cpp");

    add(388,
        "Reference Declaration",
        "در این درس «Reference Declaration» را بررسی می‌کنیم؛ ارجاع‌ها نام‌های مستعار برای اشیای موجود و پایهٔ انتقال بهینهٔ داده هستند.",
        ["Reference Declaration: lvalue reference با & و rvalue reference با && تعریف می‌شود و reference collapsing قواعد ترکیب را تعیین می‌کند.", "Reference Declaration: دسته‌های مقداری lvalue، prvalue و xvalue رفتار ارجاع‌ها و انتقال را مشخص می‌کنند.", "کاربرد عملی: برای پارامترهای گران از const T& و برای انتقال از forwarding reference استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    int value = 2;\n    int& ref = value;\n    std::cout << ref;\n}\n",
        "2",
        "ارجاع را همیشه هنگام تعریف مقداردهی کنید و به عمر شیء مرجع توجه نمایید.",
        "cpp");

    add(389,
        "Reference Initialization",
        "در این درس «Reference Initialization» را بررسی می‌کنیم؛ ارجاع‌ها نام‌های مستعار برای اشیای موجود و پایهٔ انتقال بهینهٔ داده هستند.",
        ["Reference Initialization: lvalue reference با & و rvalue reference با && تعریف می‌شود و reference collapsing قواعد ترکیب را تعیین می‌کند.", "Reference Initialization: دسته‌های مقداری lvalue، prvalue و xvalue رفتار ارجاع‌ها و انتقال را مشخص می‌کنند.", "کاربرد عملی: برای پارامترهای گران از const T& و برای انتقال از forwarding reference استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    int value = 3;\n    int& ref = value;\n    std::cout << ref;\n}\n",
        "3",
        "ارجاع را همیشه هنگام تعریف مقداردهی کنید و به عمر شیء مرجع توجه نمایید.",
        "cpp");

    add(390,
        "References as Function Parameters",
        "در این درس «References as Function Parameters» را بررسی می‌کنیم؛ ارجاع‌ها نام‌های مستعار برای اشیای موجود و پایهٔ انتقال بهینهٔ داده هستند.",
        ["References as Function Parameters: lvalue reference با & و rvalue reference با && تعریف می‌شود و reference collapsing قواعد ترکیب را تعیین می‌کند.", "References as Function Parameters: دسته‌های مقداری lvalue، prvalue و xvalue رفتار ارجاع‌ها و انتقال را مشخص می‌کنند.", "کاربرد عملی: برای پارامترهای گران از const T& و برای انتقال از forwarding reference استفاده کنید."],
        "#include <iostream>\n\nvoid increment(int& x) { ++x; }\nint main() { int n = 1; increment(n); std::cout << n; }\n",
        "2",
        "ارجاع را همیشه هنگام تعریف مقداردهی کنید و به عمر شیء مرجع توجه نمایید.",
        "cpp");

    add(391,
        "References as Return Values",
        "در این درس «References as Return Values» را بررسی می‌کنیم؛ ارجاع‌ها نام‌های مستعار برای اشیای موجود و پایهٔ انتقال بهینهٔ داده هستند.",
        ["References as Return Values: lvalue reference با & و rvalue reference با && تعریف می‌شود و reference collapsing قواعد ترکیب را تعیین می‌کند.", "References as Return Values: دسته‌های مقداری lvalue، prvalue و xvalue رفتار ارجاع‌ها و انتقال را مشخص می‌کنند.", "کاربرد عملی: برای پارامترهای گران از const T& و برای انتقال از forwarding reference استفاده کنید."],
        "#include <iostream>\n\nint& pick(int& a, int& b) { return a > b ? a : b; }\nint main() { int x = 3, y = 7; pick(x, y) = 10; std::cout << y; }\n",
        "10",
        "ارجاع را همیشه هنگام تعریف مقداردهی کنید و به عمر شیء مرجع توجه نمایید.",
        "cpp");

    add(392,
        "const References",
        "در این درس «const References» را بررسی می‌کنیم؛ ارجاع‌ها نام‌های مستعار برای اشیای موجود و پایهٔ انتقال بهینهٔ داده هستند.",
        ["const References: lvalue reference با & و rvalue reference با && تعریف می‌شود و reference collapsing قواعد ترکیب را تعیین می‌کند.", "const References: دسته‌های مقداری lvalue، prvalue و xvalue رفتار ارجاع‌ها و انتقال را مشخص می‌کنند.", "کاربرد عملی: برای پارامترهای گران از const T& و برای انتقال از forwarding reference استفاده کنید."],
        "#include <iostream>\n#include <string>\n\nint main() {\n    std::string s = \"immutable view\";\n    const std::string& ref = s;\n    std::cout << ref;\n}\n",
        "immutable view",
        "ارجاع را همیشه هنگام تعریف مقداردهی کنید و به عمر شیء مرجع توجه نمایید.",
        "cpp");

    add(393,
        "Reference to Pointer",
        "در این درس «Reference to Pointer» را بررسی می‌کنیم؛ ارجاع‌ها نام‌های مستعار برای اشیای موجود و پایهٔ انتقال بهینهٔ داده هستند.",
        ["Reference to Pointer: lvalue reference با & و rvalue reference با && تعریف می‌شود و reference collapsing قواعد ترکیب را تعیین می‌کند.", "Reference to Pointer: دسته‌های مقداری lvalue، prvalue و xvalue رفتار ارجاع‌ها و انتقال را مشخص می‌کنند.", "کاربرد عملی: برای پارامترهای گران از const T& و برای انتقال از forwarding reference استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    int value = 8;\n    int* p = &value;\n    int*& ref = p;\n    std::cout << **&ref;\n}\n",
        "8",
        "ارجاع را همیشه هنگام تعریف مقداردهی کنید و به عمر شیء مرجع توجه نمایید.",
        "cpp");

    add(394,
        "Rvalue References",
        "در این درس «Rvalue References» را بررسی می‌کنیم؛ ارجاع‌ها نام‌های مستعار برای اشیای موجود و پایهٔ انتقال بهینهٔ داده هستند.",
        ["Rvalue References: lvalue reference با & و rvalue reference با && تعریف می‌شود و reference collapsing قواعد ترکیب را تعیین می‌کند.", "Rvalue References: دسته‌های مقداری lvalue، prvalue و xvalue رفتار ارجاع‌ها و انتقال را مشخص می‌کنند.", "کاربرد عملی: برای پارامترهای گران از const T& و برای انتقال از forwarding reference استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    int&& ref = 42;\n    std::cout << ref;\n}\n",
        "42",
        "ارجاع را همیشه هنگام تعریف مقداردهی کنید و به عمر شیء مرجع توجه نمایید.",
        "cpp");

    add(395,
        "Lvalues",
        "در این درس «Lvalues» را بررسی می‌کنیم؛ ارجاع‌ها نام‌های مستعار برای اشیای موجود و پایهٔ انتقال بهینهٔ داده هستند.",
        ["Lvalues: lvalue reference با & و rvalue reference با && تعریف می‌شود و reference collapsing قواعد ترکیب را تعیین می‌کند.", "Lvalues: دسته‌های مقداری lvalue، prvalue و xvalue رفتار ارجاع‌ها و انتقال را مشخص می‌کنند.", "کاربرد عملی: برای پارامترهای گران از const T& و برای انتقال از forwarding reference استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    int value = 7;\n    int* p = &value; // value is an lvalue\n    std::cout << *p;\n}\n",
        "7",
        "ارجاع را همیشه هنگام تعریف مقداردهی کنید و به عمر شیء مرجع توجه نمایید.",
        "cpp");

    add(396,
        "Rvalues",
        "در این درس «Rvalues» را بررسی می‌کنیم؛ ارجاع‌ها نام‌های مستعار برای اشیای موجود و پایهٔ انتقال بهینهٔ داده هستند.",
        ["Rvalues: lvalue reference با & و rvalue reference با && تعریف می‌شود و reference collapsing قواعد ترکیب را تعیین می‌کند.", "Rvalues: دسته‌های مقداری lvalue، prvalue و xvalue رفتار ارجاع‌ها و انتقال را مشخص می‌کنند.", "کاربرد عملی: برای پارامترهای گران از const T& و برای انتقال از forwarding reference استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << (2 + 3);\n}\n",
        "5",
        "ارجاع را همیشه هنگام تعریف مقداردهی کنید و به عمر شیء مرجع توجه نمایید.",
        "cpp");

    add(397,
        "Xvalues",
        "در این درس «Xvalues» را بررسی می‌کنیم؛ ارجاع‌ها نام‌های مستعار برای اشیای موجود و پایهٔ انتقال بهینهٔ داده هستند.",
        ["Xvalues: lvalue reference با & و rvalue reference با && تعریف می‌شود و reference collapsing قواعد ترکیب را تعیین می‌کند.", "Xvalues: دسته‌های مقداری lvalue، prvalue و xvalue رفتار ارجاع‌ها و انتقال را مشخص می‌کنند.", "کاربرد عملی: برای پارامترهای گران از const T& و برای انتقال از forwarding reference استفاده کنید."],
        "#include <iostream>\n#include <utility>\n\nint main() {\n    int value = 5;\n    int&& moved = std::move(value);\n    std::cout << moved;\n}\n",
        "5",
        "ارجاع را همیشه هنگام تعریف مقداردهی کنید و به عمر شیء مرجع توجه نمایید.",
        "cpp");

    add(398,
        "Prvalues",
        "در این درس «Prvalues» را بررسی می‌کنیم؛ ارجاع‌ها نام‌های مستعار برای اشیای موجود و پایهٔ انتقال بهینهٔ داده هستند.",
        ["Prvalues: lvalue reference با & و rvalue reference با && تعریف می‌شود و reference collapsing قواعد ترکیب را تعیین می‌کند.", "Prvalues: دسته‌های مقداری lvalue، prvalue و xvalue رفتار ارجاع‌ها و انتقال را مشخص می‌کنند.", "کاربرد عملی: برای پارامترهای گران از const T& و برای انتقال از forwarding reference استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    int value = 10;\n    std::cout << value * 2;\n}\n",
        "20",
        "ارجاع را همیشه هنگام تعریف مقداردهی کنید و به عمر شیء مرجع توجه نمایید.",
        "cpp");

    add(399,
        "Glvalues",
        "در این درس «Glvalues» را بررسی می‌کنیم؛ ارجاع‌ها نام‌های مستعار برای اشیای موجود و پایهٔ انتقال بهینهٔ داده هستند.",
        ["Glvalues: lvalue reference با & و rvalue reference با && تعریف می‌شود و reference collapsing قواعد ترکیب را تعیین می‌کند.", "Glvalues: دسته‌های مقداری lvalue، prvalue و xvalue رفتار ارجاع‌ها و انتقال را مشخص می‌کنند.", "کاربرد عملی: برای پارامترهای گران از const T& و برای انتقال از forwarding reference استفاده کنید."],
        "// Focus: Glvalues\n#include <iostream>\n\nint main() {\n    int value = 3;\n    int& ref = value;\n    std::cout << ref;\n}\n",
        "3",
        "ارجاع را همیشه هنگام تعریف مقداردهی کنید و به عمر شیء مرجع توجه نمایید.",
        "cpp");

    add(400,
        "Value Categories",
        "در این درس «Value Categories» را بررسی می‌کنیم؛ ارجاع‌ها نام‌های مستعار برای اشیای موجود و پایهٔ انتقال بهینهٔ داده هستند.",
        ["Value Categories: lvalue reference با & و rvalue reference با && تعریف می‌شود و reference collapsing قواعد ترکیب را تعیین می‌کند.", "Value Categories: دسته‌های مقداری lvalue، prvalue و xvalue رفتار ارجاع‌ها و انتقال را مشخص می‌کنند.", "کاربرد عملی: برای پارامترهای گران از const T& و برای انتقال از forwarding reference استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    int x = 1;\n    std::cout << x << \" \" << (x + 1);\n}\n",
        "1 2",
        "ارجاع را همیشه هنگام تعریف مقداردهی کنید و به عمر شیء مرجع توجه نمایید.",
        "cpp");

    add(401,
        "Reference Collapsing",
        "در این درس «Reference Collapsing» را بررسی می‌کنیم؛ ارجاع‌ها نام‌های مستعار برای اشیای موجود و پایهٔ انتقال بهینهٔ داده هستند.",
        ["Reference Collapsing: lvalue reference با & و rvalue reference با && تعریف می‌شود و reference collapsing قواعد ترکیب را تعیین می‌کند.", "Reference Collapsing: دسته‌های مقداری lvalue، prvalue و xvalue رفتار ارجاع‌ها و انتقال را مشخص می‌کنند.", "کاربرد عملی: برای پارامترهای گران از const T& و برای انتقال از forwarding reference استفاده کنید."],
        "#include <iostream>\n\ntemplate <typename T> void f(T&& value) { std::cout << value; }\nint main() { int x = 4; f(x); }\n",
        "4",
        "ارجاع را همیشه هنگام تعریف مقداردهی کنید و به عمر شیء مرجع توجه نمایید.",
        "cpp");

    add(402,
        "Universal and Forwarding References",
        "در این درس «Universal and Forwarding References» را بررسی می‌کنیم؛ ارجاع‌ها نام‌های مستعار برای اشیای موجود و پایهٔ انتقال بهینهٔ داده هستند.",
        ["Universal and Forwarding References: lvalue reference با & و rvalue reference با && تعریف می‌شود و reference collapsing قواعد ترکیب را تعیین می‌کند.", "Universal and Forwarding References: دسته‌های مقداری lvalue، prvalue و xvalue رفتار ارجاع‌ها و انتقال را مشخص می‌کنند.", "کاربرد عملی: برای پارامترهای گران از const T& و برای انتقال از forwarding reference استفاده کنید."],
        "#include <iostream>\n\ntemplate <typename T> void forwardValue(T&& value) { std::cout << value; }\nint main() { int x = 5; forwardValue(x); }\n",
        "5",
        "ارجاع را همیشه هنگام تعریف مقداردهی کنید و به عمر شیء مرجع توجه نمایید.",
        "cpp");

    add(403,
        "Reference Lifetime Extension",
        "در این درس «Reference Lifetime Extension» را بررسی می‌کنیم؛ ارجاع‌ها نام‌های مستعار برای اشیای موجود و پایهٔ انتقال بهینهٔ داده هستند.",
        ["Reference Lifetime Extension: lvalue reference با & و rvalue reference با && تعریف می‌شود و reference collapsing قواعد ترکیب را تعیین می‌کند.", "Reference Lifetime Extension: دسته‌های مقداری lvalue، prvalue و xvalue رفتار ارجاع‌ها و انتقال را مشخص می‌کنند.", "کاربرد عملی: برای پارامترهای گران از const T& و برای انتقال از forwarding reference استفاده کنید."],
        "#include <iostream>\n#include <string>\n\nint main() {\n    const std::string& text = std::string(\"temporary\");\n    std::cout << text;\n}\n",
        "temporary",
        "ارجاع را همیشه هنگام تعریف مقداردهی کنید و به عمر شیء مرجع توجه نمایید.",
        "cpp");

    add(404,
        "References vs Pointers",
        "در این درس «References vs Pointers» را بررسی می‌کنیم؛ ارجاع‌ها نام‌های مستعار برای اشیای موجود و پایهٔ انتقال بهینهٔ داده هستند.",
        ["References vs Pointers: lvalue reference با & و rvalue reference با && تعریف می‌شود و reference collapsing قواعد ترکیب را تعیین می‌کند.", "References vs Pointers: دسته‌های مقداری lvalue، prvalue و xvalue رفتار ارجاع‌ها و انتقال را مشخص می‌کنند.", "کاربرد عملی: برای پارامترهای گران از const T& و برای انتقال از forwarding reference استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    int value = 2;\n    int& ref = value;\n    int* ptr = &value;\n    std::cout << ref + *ptr;\n}\n",
        "4",
        "ارجاع را همیشه هنگام تعریف مقداردهی کنید و به عمر شیء مرجع توجه نمایید.",
        "cpp");

    add(405,
        "Reference Best Practices",
        "در این درس «Reference Best Practices» را بررسی می‌کنیم؛ ارجاع‌ها نام‌های مستعار برای اشیای موجود و پایهٔ انتقال بهینهٔ داده هستند.",
        ["Reference Best Practices: lvalue reference با & و rvalue reference با && تعریف می‌شود و reference collapsing قواعد ترکیب را تعیین می‌کند.", "Reference Best Practices: دسته‌های مقداری lvalue، prvalue و xvalue رفتار ارجاع‌ها و انتقال را مشخص می‌کنند.", "کاربرد عملی: برای پارامترهای گران از const T& و برای انتقال از forwarding reference استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    int value = 6;\n    const int& ref = value;\n    std::cout << ref;\n}\n",
        "6",
        "ارجاع را همیشه هنگام تعریف مقداردهی کنید و به عمر شیء مرجع توجه نمایید.",
        "cpp");

})();
