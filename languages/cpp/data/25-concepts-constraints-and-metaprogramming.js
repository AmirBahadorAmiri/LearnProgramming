(function () {
    const add = cppGroup("25. Concepts, Constraints and Metaprogramming");

    add(653,
        "Introduction to Concepts",
        "در این درس «Introduction to Concepts» را بررسی می‌کنیم؛ مفاهیم و قیود C++20 نوع‌ها را در زمان کامپایل محدود و خطاها را خواناتر می‌کنند.",
        ["Introduction to Concepts: concept، requires و abbreviated templates جایگزین مدرن SFINAE و enable_if هستند.", "Introduction to Concepts: type traits، constexpr، index_sequence و CRTP ابزارهای فرابرنامه‌نویسی‌اند.", "کاربرد عملی: قیود را با concepts استاندارد مانند std::integral و std::floating_point ترکیب کنید."],
        "#include <iostream>\n\n#include <concepts>\ntemplate <std::integral T> T doubleIt(T v) { return v + v; }\nint main() { std::cout << doubleIt(5); }\n",
        "10",
        "محاسبات زمان کامپایل را ساده و خوانا نگه دارید.",
        "cpp");

    add(654,
        "Concepts in C++20",
        "در این درس «Concepts in C++20» را بررسی می‌کنیم؛ مفاهیم و قیود C++20 نوع‌ها را در زمان کامپایل محدود و خطاها را خواناتر می‌کنند.",
        ["Concepts in C++20: concept، requires و abbreviated templates جایگزین مدرن SFINAE و enable_if هستند.", "Concepts in C++20: type traits، constexpr، index_sequence و CRTP ابزارهای فرابرنامه‌نویسی‌اند.", "کاربرد عملی: قیود را با concepts استاندارد مانند std::integral و std::floating_point ترکیب کنید."],
        "#include <iostream>\n\n#include <concepts>\ntemplate <std::integral T> T addOne(T v) { return v + 1; }\nint main() { std::cout << addOne(4); }\n",
        "5",
        "محاسبات زمان کامپایل را ساده و خوانا نگه دارید.",
        "cpp");

    add(655,
        "Defining Concepts",
        "در این درس «Defining Concepts» را بررسی می‌کنیم؛ مفاهیم و قیود C++20 نوع‌ها را در زمان کامپایل محدود و خطاها را خواناتر می‌کنند.",
        ["Defining Concepts: concept، requires و abbreviated templates جایگزین مدرن SFINAE و enable_if هستند.", "Defining Concepts: type traits، constexpr، index_sequence و CRTP ابزارهای فرابرنامه‌نویسی‌اند.", "کاربرد عملی: قیود را با concepts استاندارد مانند std::integral و std::floating_point ترکیب کنید."],
        "#include <iostream>\n#include <concepts>\n\ntemplate <typename T> concept Addable = requires(T a, T b) { a + b; };\nint main() { std::cout << Addable<int>; }\n",
        "1",
        "محاسبات زمان کامپایل را ساده و خوانا نگه دارید.",
        "cpp");

    add(656,
        "requires Expressions",
        "در این درس «requires Expressions» را بررسی می‌کنیم؛ مفاهیم و قیود C++20 نوع‌ها را در زمان کامپایل محدود و خطاها را خواناتر می‌کنند.",
        ["requires Expressions: concept، requires و abbreviated templates جایگزین مدرن SFINAE و enable_if هستند.", "requires Expressions: type traits، constexpr، index_sequence و CRTP ابزارهای فرابرنامه‌نویسی‌اند.", "کاربرد عملی: قیود را با concepts استاندارد مانند std::integral و std::floating_point ترکیب کنید."],
        "#include <iostream>\n#include <string>\n#include <type_traits>\n\ntemplate <typename T> concept HasSize = requires(T value) { value.size(); };\nint main() { std::cout << HasSize<std::string>; }\n",
        "1",
        "محاسبات زمان کامپایل را ساده و خوانا نگه دارید.",
        "cpp");

    add(657,
        "requires Clauses",
        "در این درس «requires Clauses» را بررسی می‌کنیم؛ مفاهیم و قیود C++20 نوع‌ها را در زمان کامپایل محدود و خطاها را خواناتر می‌کنند.",
        ["requires Clauses: concept، requires و abbreviated templates جایگزین مدرن SFINAE و enable_if هستند.", "requires Clauses: type traits، constexpr، index_sequence و CRTP ابزارهای فرابرنامه‌نویسی‌اند.", "کاربرد عملی: قیود را با concepts استاندارد مانند std::integral و std::floating_point ترکیب کنید."],
        "#include <iostream>\n\n#include <type_traits>\ntemplate <typename T> requires std::is_integral_v<T> T plusOne(T v) { return v + 1; }\nint main() { std::cout << plusOne(8); }\n",
        "9",
        "محاسبات زمان کامپایل را ساده و خوانا نگه دارید.",
        "cpp");

    add(658,
        "Simple Requirements",
        "در این درس «Simple Requirements» را بررسی می‌کنیم؛ مفاهیم و قیود C++20 نوع‌ها را در زمان کامپایل محدود و خطاها را خواناتر می‌کنند.",
        ["Simple Requirements: concept، requires و abbreviated templates جایگزین مدرن SFINAE و enable_if هستند.", "Simple Requirements: type traits، constexpr، index_sequence و CRTP ابزارهای فرابرنامه‌نویسی‌اند.", "کاربرد عملی: قیود را با concepts استاندارد مانند std::integral و std::floating_point ترکیب کنید."],
        "#include <iostream>\n#include <concepts>\n\ntemplate <typename T> concept Positive = requires(T v) { v > 0; };\nint main() { std::cout << Positive<int>; }\n",
        "1",
        "محاسبات زمان کامپایل را ساده و خوانا نگه دارید.",
        "cpp");

    add(659,
        "Type Requirements",
        "در این درس «Type Requirements» را بررسی می‌کنیم؛ مفاهیم و قیود C++20 نوع‌ها را در زمان کامپایل محدود و خطاها را خواناتر می‌کنند.",
        ["Type Requirements: concept، requires و abbreviated templates جایگزین مدرن SFINAE و enable_if هستند.", "Type Requirements: type traits، constexpr، index_sequence و CRTP ابزارهای فرابرنامه‌نویسی‌اند.", "کاربرد عملی: قیود را با concepts استاندارد مانند std::integral و std::floating_point ترکیب کنید."],
        "#include <iostream>\n#include <vector>\n\ntemplate <typename T> concept HasType = requires { typename T::value_type; };\nint main() { std::cout << HasType<std::vector<int>>; }\n",
        "1",
        "محاسبات زمان کامپایل را ساده و خوانا نگه دارید.",
        "cpp");

    add(660,
        "Compound Requirements",
        "در این درس «Compound Requirements» را بررسی می‌کنیم؛ مفاهیم و قیود C++20 نوع‌ها را در زمان کامپایل محدود و خطاها را خواناتر می‌کنند.",
        ["Compound Requirements: concept، requires و abbreviated templates جایگزین مدرن SFINAE و enable_if هستند.", "Compound Requirements: type traits، constexpr، index_sequence و CRTP ابزارهای فرابرنامه‌نویسی‌اند.", "کاربرد عملی: قیود را با concepts استاندارد مانند std::integral و std::floating_point ترکیب کنید."],
        "#include <iostream>\n\n#include <concepts>\ntemplate <typename T> concept Addable = requires(T a, T b) { { a + b } -> std::convertible_to<T>; };\nint main() { std::cout << Addable<int>; }\n",
        "1",
        "محاسبات زمان کامپایل را ساده و خوانا نگه دارید.",
        "cpp");

    add(661,
        "Nested Requirements",
        "در این درس «Nested Requirements» را بررسی می‌کنیم؛ مفاهیم و قیود C++20 نوع‌ها را در زمان کامپایل محدود و خطاها را خواناتر می‌کنند.",
        ["Nested Requirements: concept، requires و abbreviated templates جایگزین مدرن SFINAE و enable_if هستند.", "Nested Requirements: type traits، constexpr، index_sequence و CRTP ابزارهای فرابرنامه‌نویسی‌اند.", "کاربرد عملی: قیود را با concepts استاندارد مانند std::integral و std::floating_point ترکیب کنید."],
        "#include <iostream>\n\n#include <concepts>\ntemplate <typename T> concept IntegralAddable = requires { requires std::integral<T>; };\nint main() { std::cout << IntegralAddable<int>; }\n",
        "1",
        "محاسبات زمان کامپایل را ساده و خوانا نگه دارید.",
        "cpp");

    add(662,
        "Constrained Templates",
        "در این درس «Constrained Templates» را بررسی می‌کنیم؛ مفاهیم و قیود C++20 نوع‌ها را در زمان کامپایل محدود و خطاها را خواناتر می‌کنند.",
        ["Constrained Templates: concept، requires و abbreviated templates جایگزین مدرن SFINAE و enable_if هستند.", "Constrained Templates: type traits، constexpr، index_sequence و CRTP ابزارهای فرابرنامه‌نویسی‌اند.", "کاربرد عملی: قیود را با concepts استاندارد مانند std::integral و std::floating_point ترکیب کنید."],
        "#include <iostream>\n\n#include <concepts>\ntemplate <std::integral T> T square(T v) { return v * v; }\nint main() { std::cout << square(4); }\n",
        "16",
        "محاسبات زمان کامپایل را ساده و خوانا نگه دارید.",
        "cpp");

    add(663,
        "Abbreviated Function Templates",
        "در این درس «Abbreviated Function Templates» را بررسی می‌کنیم؛ مفاهیم و قیود C++20 نوع‌ها را در زمان کامپایل محدود و خطاها را خواناتر می‌کنند.",
        ["Abbreviated Function Templates: concept، requires و abbreviated templates جایگزین مدرن SFINAE و enable_if هستند.", "Abbreviated Function Templates: type traits، constexpr، index_sequence و CRTP ابزارهای فرابرنامه‌نویسی‌اند.", "کاربرد عملی: قیود را با concepts استاندارد مانند std::integral و std::floating_point ترکیب کنید."],
        "#include <iostream>\n#include <concepts>\n\nint twice(std::integral auto v) { return v + v; }\nint main() { std::cout << twice(3); }\n",
        "6",
        "محاسبات زمان کامپایل را ساده و خوانا نگه دارید.",
        "cpp");

    add(664,
        "Concept Refinement",
        "در این درس «Concept Refinement» را بررسی می‌کنیم؛ مفاهیم و قیود C++20 نوع‌ها را در زمان کامپایل محدود و خطاها را خواناتر می‌کنند.",
        ["Concept Refinement: concept، requires و abbreviated templates جایگزین مدرن SFINAE و enable_if هستند.", "Concept Refinement: type traits، constexpr، index_sequence و CRTP ابزارهای فرابرنامه‌نویسی‌اند.", "کاربرد عملی: قیود را با concepts استاندارد مانند std::integral و std::floating_point ترکیب کنید."],
        "#include <iostream>\n\n#include <concepts>\ntemplate <typename T> concept Number = std::integral<T> || std::floating_point<T>;\ntemplate <Number T> T negate(T v) { return -v; }\nint main() { std::cout << negate(5); }\n",
        "-5",
        "محاسبات زمان کامپایل را ساده و خوانا نگه دارید.",
        "cpp");

    add(665,
        "Standard Library Concepts",
        "در این درس «Standard Library Concepts» را بررسی می‌کنیم؛ مفاهیم و قیود C++20 نوع‌ها را در زمان کامپایل محدود و خطاها را خواناتر می‌کنند.",
        ["Standard Library Concepts: concept، requires و abbreviated templates جایگزین مدرن SFINAE و enable_if هستند.", "Standard Library Concepts: type traits، constexpr، index_sequence و CRTP ابزارهای فرابرنامه‌نویسی‌اند.", "کاربرد عملی: قیود را با concepts استاندارد مانند std::integral و std::floating_point ترکیب کنید."],
        "#include <iostream>\n\n#include <concepts>\ntemplate <std::floating_point T> T half(T v) { return v / 2; }\nint main() { std::cout << half(8.0); }\n",
        "4",
        "محاسبات زمان کامپایل را ساده و خوانا نگه دارید.",
        "cpp");

    add(666,
        "Constraint Ordering",
        "در این درس «Constraint Ordering» را بررسی می‌کنیم؛ مفاهیم و قیود C++20 نوع‌ها را در زمان کامپایل محدود و خطاها را خواناتر می‌کنند.",
        ["Constraint Ordering: concept، requires و abbreviated templates جایگزین مدرن SFINAE و enable_if هستند.", "Constraint Ordering: type traits، constexpr، index_sequence و CRTP ابزارهای فرابرنامه‌نویسی‌اند.", "کاربرد عملی: قیود را با concepts استاندارد مانند std::integral و std::floating_point ترکیب کنید."],
        "#include <iostream>\n\n#include <concepts>\ntemplate <std::integral T> int f(T) { return 1; }\ntemplate <std::signed_integral T> int f(T) { return 2; }\nint main() { std::cout << f(-1); }\n",
        "2",
        "محاسبات زمان کامپایل را ساده و خوانا نگه دارید.",
        "cpp");

    add(667,
        "Subsumption",
        "در این درس «Subsumption» را بررسی می‌کنیم؛ مفاهیم و قیود C++20 نوع‌ها را در زمان کامپایل محدود و خطاها را خواناتر می‌کنند.",
        ["Subsumption: concept، requires و abbreviated templates جایگزین مدرن SFINAE و enable_if هستند.", "Subsumption: type traits، constexpr، index_sequence و CRTP ابزارهای فرابرنامه‌نویسی‌اند.", "کاربرد عملی: قیود را با concepts استاندارد مانند std::integral و std::floating_point ترکیب کنید."],
        "#include <iostream>\n\n#include <concepts>\ntemplate <typename T> concept A = std::integral<T>;\ntemplate <typename T> concept B = A<T> && std::signed_integral<T>;\ntemplate <A T> int g(T) { return 1; }\ntemplate <B T> int g(T) { return 2; }\nint main() { std::cout << g(3); }\n",
        "2",
        "محاسبات زمان کامپایل را ساده و خوانا نگه دارید.",
        "cpp");

    add(668,
        "SFINAE",
        "در این درس «SFINAE» را بررسی می‌کنیم؛ مفاهیم و قیود C++20 نوع‌ها را در زمان کامپایل محدود و خطاها را خواناتر می‌کنند.",
        ["SFINAE: concept، requires و abbreviated templates جایگزین مدرن SFINAE و enable_if هستند.", "SFINAE: type traits، constexpr، index_sequence و CRTP ابزارهای فرابرنامه‌نویسی‌اند.", "کاربرد عملی: قیود را با concepts استاندارد مانند std::integral و std::floating_point ترکیب کنید."],
        "#include <iostream>\n\n#include <type_traits>\ntemplate <typename T> typename std::enable_if<std::is_integral<T>::value, T>::type take(T v) { return v; }\nint main() { std::cout << take(5); }\n",
        "5",
        "محاسبات زمان کامپایل را ساده و خوانا نگه دارید.",
        "cpp");

    add(669,
        "enable_if",
        "در این درس «enable_if» را بررسی می‌کنیم؛ مفاهیم و قیود C++20 نوع‌ها را در زمان کامپایل محدود و خطاها را خواناتر می‌کنند.",
        ["enable_if: concept، requires و abbreviated templates جایگزین مدرن SFINAE و enable_if هستند.", "enable_if: type traits، constexpr، index_sequence و CRTP ابزارهای فرابرنامه‌نویسی‌اند.", "کاربرد عملی: قیود را با concepts استاندارد مانند std::integral و std::floating_point ترکیب کنید."],
        "#include <iostream>\n\n#include <type_traits>\ntemplate <typename T, typename std::enable_if<std::is_integral<T>::value, int>::type = 0> T id(T v) { return v; }\nint main() { std::cout << id(6); }\n",
        "6",
        "محاسبات زمان کامپایل را ساده و خوانا نگه دارید.",
        "cpp");

    add(670,
        "Type Traits",
        "در این درس «Type Traits» را بررسی می‌کنیم؛ مفاهیم و قیود C++20 نوع‌ها را در زمان کامپایل محدود و خطاها را خواناتر می‌کنند.",
        ["Type Traits: concept، requires و abbreviated templates جایگزین مدرن SFINAE و enable_if هستند.", "Type Traits: type traits، constexpr، index_sequence و CRTP ابزارهای فرابرنامه‌نویسی‌اند.", "کاربرد عملی: قیود را با concepts استاندارد مانند std::integral و std::floating_point ترکیب کنید."],
        "#include <iostream>\n\n#include <type_traits>\nint main() { std::cout << std::is_integral<int>::value << \" \" << std::is_pointer<int*>::value; }\n",
        "1 1",
        "محاسبات زمان کامپایل را ساده و خوانا نگه دارید.",
        "cpp");

    add(671,
        "std::is_integral",
        "در این درس «std::is_integral» را بررسی می‌کنیم؛ مفاهیم و قیود C++20 نوع‌ها را در زمان کامپایل محدود و خطاها را خواناتر می‌کنند.",
        ["std::is_integral: concept، requires و abbreviated templates جایگزین مدرن SFINAE و enable_if هستند.", "std::is_integral: type traits، constexpr، index_sequence و CRTP ابزارهای فرابرنامه‌نویسی‌اند.", "کاربرد عملی: قیود را با concepts استاندارد مانند std::integral و std::floating_point ترکیب کنید."],
        "#include <iostream>\n\n#include <type_traits>\nint main() { std::cout << std::boolalpha << std::is_integral<int>::value; }\n",
        "true",
        "محاسبات زمان کامپایل را ساده و خوانا نگه دارید.",
        "cpp");

    add(672,
        "std::is_class",
        "در این درس «std::is_class» را بررسی می‌کنیم؛ مفاهیم و قیود C++20 نوع‌ها را در زمان کامپایل محدود و خطاها را خواناتر می‌کنند.",
        ["std::is_class: concept، requires و abbreviated templates جایگزین مدرن SFINAE و enable_if هستند.", "std::is_class: type traits، constexpr، index_sequence و CRTP ابزارهای فرابرنامه‌نویسی‌اند.", "کاربرد عملی: قیود را با concepts استاندارد مانند std::integral و std::floating_point ترکیب کنید."],
        "#include <iostream>\n\n#include <type_traits>\nstruct Box {};\nint main() { std::cout << std::boolalpha << std::is_class<Box>::value; }\n",
        "true",
        "محاسبات زمان کامپایل را ساده و خوانا نگه دارید.",
        "cpp");

    add(673,
        "std::is_base_of",
        "در این درس «std::is_base_of» را بررسی می‌کنیم؛ مفاهیم و قیود C++20 نوع‌ها را در زمان کامپایل محدود و خطاها را خواناتر می‌کنند.",
        ["std::is_base_of: concept، requires و abbreviated templates جایگزین مدرن SFINAE و enable_if هستند.", "std::is_base_of: type traits، constexpr، index_sequence و CRTP ابزارهای فرابرنامه‌نویسی‌اند.", "کاربرد عملی: قیود را با concepts استاندارد مانند std::integral و std::floating_point ترکیب کنید."],
        "#include <iostream>\n\n#include <type_traits>\nstruct Base {};\nstruct Derived : Base {};\nint main() { std::cout << std::boolalpha << std::is_base_of<Base, Derived>::value; }\n",
        "true",
        "محاسبات زمان کامپایل را ساده و خوانا نگه دارید.",
        "cpp");

    add(674,
        "std::is_same",
        "در این درس «std::is_same» را بررسی می‌کنیم؛ مفاهیم و قیود C++20 نوع‌ها را در زمان کامپایل محدود و خطاها را خواناتر می‌کنند.",
        ["std::is_same: concept، requires و abbreviated templates جایگزین مدرن SFINAE و enable_if هستند.", "std::is_same: type traits، constexpr، index_sequence و CRTP ابزارهای فرابرنامه‌نویسی‌اند.", "کاربرد عملی: قیود را با concepts استاندارد مانند std::integral و std::floating_point ترکیب کنید."],
        "#include <iostream>\n\n#include <type_traits>\nint main() { std::cout << std::boolalpha << std::is_same<int, int>::value; }\n",
        "true",
        "محاسبات زمان کامپایل را ساده و خوانا نگه دارید.",
        "cpp");

    add(675,
        "std::conditional",
        "در این درس «std::conditional» را بررسی می‌کنیم؛ مفاهیم و قیود C++20 نوع‌ها را در زمان کامپایل محدود و خطاها را خواناتر می‌کنند.",
        ["std::conditional: concept، requires و abbreviated templates جایگزین مدرن SFINAE و enable_if هستند.", "std::conditional: type traits، constexpr، index_sequence و CRTP ابزارهای فرابرنامه‌نویسی‌اند.", "کاربرد عملی: قیود را با concepts استاندارد مانند std::integral و std::floating_point ترکیب کنید."],
        "#include <iostream>\n\n#include <type_traits>\ntypedef std::conditional<true, int, double>::type Selected;\nint main() { Selected value = 7; std::cout << value; }\n",
        "7",
        "محاسبات زمان کامپایل را ساده و خوانا نگه دارید.",
        "cpp");

    add(676,
        "std::remove_reference",
        "در این درس «std::remove_reference» را بررسی می‌کنیم؛ مفاهیم و قیود C++20 نوع‌ها را در زمان کامپایل محدود و خطاها را خواناتر می‌کنند.",
        ["std::remove_reference: concept، requires و abbreviated templates جایگزین مدرن SFINAE و enable_if هستند.", "std::remove_reference: type traits، constexpr، index_sequence و CRTP ابزارهای فرابرنامه‌نویسی‌اند.", "کاربرد عملی: قیود را با concepts استاندارد مانند std::integral و std::floating_point ترکیب کنید."],
        "#include <iostream>\n\n#include <type_traits>\nint main() { std::remove_reference<int&>::type value = 5; std::cout << value; }\n",
        "5",
        "محاسبات زمان کامپایل را ساده و خوانا نگه دارید.",
        "cpp");

    add(677,
        "std::remove_const",
        "در این درس «std::remove_const» را بررسی می‌کنیم؛ مفاهیم و قیود C++20 نوع‌ها را در زمان کامپایل محدود و خطاها را خواناتر می‌کنند.",
        ["std::remove_const: concept، requires و abbreviated templates جایگزین مدرن SFINAE و enable_if هستند.", "std::remove_const: type traits، constexpr، index_sequence و CRTP ابزارهای فرابرنامه‌نویسی‌اند.", "کاربرد عملی: قیود را با concepts استاندارد مانند std::integral و std::floating_point ترکیب کنید."],
        "#include <iostream>\n\n#include <type_traits>\nint main() { std::remove_const<const int>::type value = 6; std::cout << value; }\n",
        "6",
        "محاسبات زمان کامپایل را ساده و خوانا نگه دارید.",
        "cpp");

    add(678,
        "std::decay",
        "در این درس «std::decay» را بررسی می‌کنیم؛ مفاهیم و قیود C++20 نوع‌ها را در زمان کامپایل محدود و خطاها را خواناتر می‌کنند.",
        ["std::decay: concept، requires و abbreviated templates جایگزین مدرن SFINAE و enable_if هستند.", "std::decay: type traits، constexpr، index_sequence و CRTP ابزارهای فرابرنامه‌نویسی‌اند.", "کاربرد عملی: قیود را با concepts استاندارد مانند std::integral و std::floating_point ترکیب کنید."],
        "#include <iostream>\n\n#include <type_traits>\nint main() { std::decay<int[3]>::type value = 2; std::cout << value; }\n",
        "2",
        "محاسبات زمان کامپایل را ساده و خوانا نگه دارید.",
        "cpp");

    add(679,
        "std::enable_if",
        "در این درس «std::enable_if» را بررسی می‌کنیم؛ مفاهیم و قیود C++20 نوع‌ها را در زمان کامپایل محدود و خطاها را خواناتر می‌کنند.",
        ["std::enable_if: concept، requires و abbreviated templates جایگزین مدرن SFINAE و enable_if هستند.", "std::enable_if: type traits، constexpr، index_sequence و CRTP ابزارهای فرابرنامه‌نویسی‌اند.", "کاربرد عملی: قیود را با concepts استاندارد مانند std::integral و std::floating_point ترکیب کنید."],
        "#include <iostream>\n\n#include <type_traits>\ntemplate <typename T> typename std::enable_if<std::is_integral<T>::value, bool>::type check(T) { return true; }\nint main() { std::cout << std::boolalpha << check(1); }\n",
        "true",
        "محاسبات زمان کامپایل را ساده و خوانا نگه دارید.",
        "cpp");

    add(680,
        "std::void_t",
        "در این درس «std::void_t» را بررسی می‌کنیم؛ مفاهیم و قیود C++20 نوع‌ها را در زمان کامپایل محدود و خطاها را خواناتر می‌کنند.",
        ["std::void_t: concept، requires و abbreviated templates جایگزین مدرن SFINAE و enable_if هستند.", "std::void_t: type traits، constexpr، index_sequence و CRTP ابزارهای فرابرنامه‌نویسی‌اند.", "کاربرد عملی: قیود را با concepts استاندارد مانند std::integral و std::floating_point ترکیب کنید."],
        "#include <iostream>\n#include <string>\n#include <type_traits>\n#include <utility>\n\ntemplate <typename T, typename = void> struct HasSize : std::false_type {};\ntemplate <typename T> struct HasSize<T, std::void_t<decltype(std::declval<T>().size())>> : std::true_type {};\nint main() { std::cout << std::boolalpha << HasSize<std::string>::value; }\n",
        "true",
        "محاسبات زمان کامپایل را ساده و خوانا نگه دارید.",
        "cpp");

    add(681,
        "std::integral_constant",
        "در این درس «std::integral_constant» را بررسی می‌کنیم؛ مفاهیم و قیود C++20 نوع‌ها را در زمان کامپایل محدود و خطاها را خواناتر می‌کنند.",
        ["std::integral_constant: concept، requires و abbreviated templates جایگزین مدرن SFINAE و enable_if هستند.", "std::integral_constant: type traits، constexpr، index_sequence و CRTP ابزارهای فرابرنامه‌نویسی‌اند.", "کاربرد عملی: قیود را با concepts استاندارد مانند std::integral و std::floating_point ترکیب کنید."],
        "#include <iostream>\n\n#include <type_traits>\nint main() { std::integral_constant<int, 5> c; std::cout << c.value; }\n",
        "5",
        "محاسبات زمان کامپایل را ساده و خوانا نگه دارید.",
        "cpp");

    add(682,
        "std::index_sequence",
        "در این درس «std::index_sequence» را بررسی می‌کنیم؛ مفاهیم و قیود C++20 نوع‌ها را در زمان کامپایل محدود و خطاها را خواناتر می‌کنند.",
        ["std::index_sequence: concept، requires و abbreviated templates جایگزین مدرن SFINAE و enable_if هستند.", "std::index_sequence: type traits، constexpr، index_sequence و CRTP ابزارهای فرابرنامه‌نویسی‌اند.", "کاربرد عملی: قیود را با concepts استاندارد مانند std::integral و std::floating_point ترکیب کنید."],
        "#include <iostream>\n\n#include <utility>\n#include <cstddef>\ntemplate <std::size_t... Is> int count(std::index_sequence<Is...>) { return static_cast<int>(sizeof...(Is)); }\nint main() { std::cout << count(std::make_index_sequence<4>{}); }\n",
        "4",
        "محاسبات زمان کامپایل را ساده و خوانا نگه دارید.",
        "cpp");

    add(683,
        "Compile-Time Computation",
        "در این درس «Compile-Time Computation» را بررسی می‌کنیم؛ مفاهیم و قیود C++20 نوع‌ها را در زمان کامپایل محدود و خطاها را خواناتر می‌کنند.",
        ["Compile-Time Computation: concept، requires و abbreviated templates جایگزین مدرن SFINAE و enable_if هستند.", "Compile-Time Computation: type traits، constexpr، index_sequence و CRTP ابزارهای فرابرنامه‌نویسی‌اند.", "کاربرد عملی: قیود را با concepts استاندارد مانند std::integral و std::floating_point ترکیب کنید."],
        "#include <iostream>\n\nconstexpr int factorial(int n) { int result = 1; for (int i = 2; i <= n; ++i) result *= i; return result; }\nint main() { std::cout << factorial(5); }\n",
        "120",
        "محاسبات زمان کامپایل را ساده و خوانا نگه دارید.",
        "cpp");

    add(684,
        "Template Metaprogramming",
        "در این درس «Template Metaprogramming» را بررسی می‌کنیم؛ مفاهیم و قیود C++20 نوع‌ها را در زمان کامپایل محدود و خطاها را خواناتر می‌کنند.",
        ["Template Metaprogramming: concept، requires و abbreviated templates جایگزین مدرن SFINAE و enable_if هستند.", "Template Metaprogramming: type traits، constexpr، index_sequence و CRTP ابزارهای فرابرنامه‌نویسی‌اند.", "کاربرد عملی: قیود را با concepts استاندارد مانند std::integral و std::floating_point ترکیب کنید."],
        "#include <iostream>\n\ntemplate <int N> struct Fact { static constexpr int value = N * Fact<N - 1>::value; };\ntemplate <> struct Fact<0> { static constexpr int value = 1; };\nint main() { std::cout << Fact<5>::value; }\n",
        "120",
        "محاسبات زمان کامپایل را ساده و خوانا نگه دارید.",
        "cpp");

    add(685,
        "constexpr Algorithms",
        "در این درس «constexpr Algorithms» را بررسی می‌کنیم؛ مفاهیم و قیود C++20 نوع‌ها را در زمان کامپایل محدود و خطاها را خواناتر می‌کنند.",
        ["constexpr Algorithms: concept، requires و abbreviated templates جایگزین مدرن SFINAE و enable_if هستند.", "constexpr Algorithms: type traits، constexpr، index_sequence و CRTP ابزارهای فرابرنامه‌نویسی‌اند.", "کاربرد عملی: قیود را با concepts استاندارد مانند std::integral و std::floating_point ترکیب کنید."],
        "#include <iostream>\n\n#include <array>\nconstexpr int sum() { std::array<int, 3> a{1, 2, 3}; int total = 0; for (int v : a) total += v; return total; }\nint main() { std::cout << sum(); }\n",
        "6",
        "محاسبات زمان کامپایل را ساده و خوانا نگه دارید.",
        "cpp");

    add(686,
        "consteval Computation",
        "در این درس «consteval Computation» را بررسی می‌کنیم؛ مفاهیم و قیود C++20 نوع‌ها را در زمان کامپایل محدود و خطاها را خواناتر می‌کنند.",
        ["consteval Computation: concept، requires و abbreviated templates جایگزین مدرن SFINAE و enable_if هستند.", "consteval Computation: type traits، constexpr، index_sequence و CRTP ابزارهای فرابرنامه‌نویسی‌اند.", "کاربرد عملی: قیود را با concepts استاندارد مانند std::integral و std::floating_point ترکیب کنید."],
        "#include <iostream>\n\nconsteval int square(int x) { return x * x; }\nint main() { std::cout << square(7); }\n",
        "49",
        "محاسبات زمان کامپایل را ساده و خوانا نگه دارید.",
        "cpp");

    add(687,
        "if constexpr",
        "در این درس «if constexpr» را بررسی می‌کنیم؛ مفاهیم و قیود C++20 نوع‌ها را در زمان کامپایل محدود و خطاها را خواناتر می‌کنند.",
        ["if constexpr: concept، requires و abbreviated templates جایگزین مدرن SFINAE و enable_if هستند.", "if constexpr: type traits، constexpr، index_sequence و CRTP ابزارهای فرابرنامه‌نویسی‌اند.", "کاربرد عملی: قیود را با concepts استاندارد مانند std::integral و std::floating_point ترکیب کنید."],
        "// Focus: if constexpr\n#include <iostream>\n#include <type_traits>\n\ntemplate <typename T>\nvoid show(T v) { if constexpr (std::is_integral_v<T>) std::cout << \"integer\"; else std::cout << \"other\"; }\nint main() { show(5); }\n",
        "integer",
        "محاسبات زمان کامپایل را ساده و خوانا نگه دارید.",
        "cpp");

    add(688,
        "CRTP",
        "در این درس «CRTP» را بررسی می‌کنیم؛ مفاهیم و قیود C++20 نوع‌ها را در زمان کامپایل محدود و خطاها را خواناتر می‌کنند.",
        ["CRTP: concept، requires و abbreviated templates جایگزین مدرن SFINAE و enable_if هستند.", "CRTP: type traits، constexpr، index_sequence و CRTP ابزارهای فرابرنامه‌نویسی‌اند.", "کاربرد عملی: قیود را با concepts استاندارد مانند std::integral و std::floating_point ترکیب کنید."],
        "#include <iostream>\n\ntemplate <typename Derived> struct Base { int get() const { return static_cast<const Derived*>(this)->value; } };\nstruct Impl : Base<Impl> { int value = 8; };\nint main() { Impl i; std::cout << i.get(); }\n",
        "8",
        "محاسبات زمان کامپایل را ساده و خوانا نگه دارید.",
        "cpp");

    add(689,
        "Expression Templates",
        "در این درس «Expression Templates» را بررسی می‌کنیم؛ مفاهیم و قیود C++20 نوع‌ها را در زمان کامپایل محدود و خطاها را خواناتر می‌کنند.",
        ["Expression Templates: concept، requires و abbreviated templates جایگزین مدرن SFINAE و enable_if هستند.", "Expression Templates: type traits، constexpr، index_sequence و CRTP ابزارهای فرابرنامه‌نویسی‌اند.", "کاربرد عملی: قیود را با concepts استاندارد مانند std::integral و std::floating_point ترکیب کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Expression templates defer arithmetic to avoid temporary arrays.\";\n}\n",
        "Expression templates defer arithmetic to avoid temporary arrays.",
        "محاسبات زمان کامپایل را ساده و خوانا نگه دارید.",
        "cpp");

    add(690,
        "Concepts and Metaprogramming Best Practices",
        "در این درس «Concepts and Metaprogramming Best Practices» را بررسی می‌کنیم؛ مفاهیم و قیود C++20 نوع‌ها را در زمان کامپایل محدود و خطاها را خواناتر می‌کنند.",
        ["Concepts and Metaprogramming Best Practices: concept، requires و abbreviated templates جایگزین مدرن SFINAE و enable_if هستند.", "Concepts and Metaprogramming Best Practices: type traits، constexpr، index_sequence و CRTP ابزارهای فرابرنامه‌نویسی‌اند.", "کاربرد عملی: قیود را با concepts استاندارد مانند std::integral و std::floating_point ترکیب کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Prefer concepts over SFINAE when targeting C++20 and later.\";\n}\n",
        "Prefer concepts over SFINAE when targeting C++20 and later.",
        "محاسبات زمان کامپایل را ساده و خوانا نگه دارید.",
        "cpp");

})();
