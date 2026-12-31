(function () {
    const add = cppGroup("28. Standard Template Library (STL) and Iterators");

    add(751,
        "Introduction to STL",
        "در این درس «Introduction to STL» را بررسی می‌کنیم؛ کتابخانهٔ استاندارد C++ (STL) کانتینرها، تکرارگرها و الگوریتم‌های آماده را فراهم می‌کند.",
        ["Introduction to STL: کانتینرها داده را نگه می‌دارند، iteratorها پیمایش می‌کنند و algorithmها پردازش را انجام می‌دهند.", "Introduction to STL: range concepts و std::ranges در C++20 پیمایش و ترکیب الگوریتم‌ها را ساده‌تر می‌کنند.", "کاربرد عملی: الگوریتم‌های استاندارد را به حلقه‌های دستی ترجیح دهید."],
        "#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<int> v{1, 2, 3};\nstd::sort(v.begin(), v.end());\nstd::cout << v[0];\n}\n",
        "1",
        "از iterator invalidation پس از تغییر کانتینر آگاه باشید.",
        "cpp");

    add(752,
        "Standard Library Overview",
        "در این درس «Standard Library Overview» را بررسی می‌کنیم؛ کتابخانهٔ استاندارد C++ (STL) کانتینرها، تکرارگرها و الگوریتم‌های آماده را فراهم می‌کند.",
        ["Standard Library Overview: کانتینرها داده را نگه می‌دارند، iteratorها پیمایش می‌کنند و algorithmها پردازش را انجام می‌دهند.", "Standard Library Overview: range concepts و std::ranges در C++20 پیمایش و ترکیب الگوریتم‌ها را ساده‌تر می‌کنند.", "کاربرد عملی: الگوریتم‌های استاندارد را به حلقه‌های دستی ترجیح دهید."],
        "#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<int> v{3, 1, 2};\nstd::sort(v.begin(), v.end());\nstd::cout << v.back();\n}\n",
        "3",
        "از iterator invalidation پس از تغییر کانتینر آگاه باشید.",
        "cpp");

    add(753,
        "STL Components",
        "در این درس «STL Components» را بررسی می‌کنیم؛ کتابخانهٔ استاندارد C++ (STL) کانتینرها، تکرارگرها و الگوریتم‌های آماده را فراهم می‌کند.",
        ["STL Components: کانتینرها داده را نگه می‌دارند، iteratorها پیمایش می‌کنند و algorithmها پردازش را انجام می‌دهند.", "STL Components: range concepts و std::ranges در C++20 پیمایش و ترکیب الگوریتم‌ها را ساده‌تر می‌کنند.", "کاربرد عملی: الگوریتم‌های استاندارد را به حلقه‌های دستی ترجیح دهید."],
        "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> v{1, 2};\nauto it = v.begin();\nstd::cout << *it;\n}\n",
        "1",
        "از iterator invalidation پس از تغییر کانتینر آگاه باشید.",
        "cpp");

    add(754,
        "Containers",
        "در این درس «Containers» را بررسی می‌کنیم؛ کتابخانهٔ استاندارد C++ (STL) کانتینرها، تکرارگرها و الگوریتم‌های آماده را فراهم می‌کند.",
        ["Containers: کانتینرها داده را نگه می‌دارند، iteratorها پیمایش می‌کنند و algorithmها پردازش را انجام می‌دهند.", "Containers: range concepts و std::ranges در C++20 پیمایش و ترکیب الگوریتم‌ها را ساده‌تر می‌کنند.", "کاربرد عملی: الگوریتم‌های استاندارد را به حلقه‌های دستی ترجیح دهید."],
        "#include <iostream>\n#include <deque>\n\nint main() {\n    std::deque<int> d{1, 2, 3};\nstd::cout << d.size();\n}\n",
        "3",
        "از iterator invalidation پس از تغییر کانتینر آگاه باشید.",
        "cpp");

    add(755,
        "Iterators",
        "در این درس «Iterators» را بررسی می‌کنیم؛ کتابخانهٔ استاندارد C++ (STL) کانتینرها، تکرارگرها و الگوریتم‌های آماده را فراهم می‌کند.",
        ["Iterators: کانتینرها داده را نگه می‌دارند، iteratorها پیمایش می‌کنند و algorithmها پردازش را انجام می‌دهند.", "Iterators: range concepts و std::ranges در C++20 پیمایش و ترکیب الگوریتم‌ها را ساده‌تر می‌کنند.", "کاربرد عملی: الگوریتم‌های استاندارد را به حلقه‌های دستی ترجیح دهید."],
        "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> v{4, 5};\nfor (auto it = v.begin(); it != v.end(); ++it) std::cout << *it;\n}\n",
        "45",
        "از iterator invalidation پس از تغییر کانتینر آگاه باشید.",
        "cpp");

    add(756,
        "Algorithms",
        "در این درس «Algorithms» را بررسی می‌کنیم؛ کتابخانهٔ استاندارد C++ (STL) کانتینرها، تکرارگرها و الگوریتم‌های آماده را فراهم می‌کند.",
        ["Algorithms: کانتینرها داده را نگه می‌دارند، iteratorها پیمایش می‌کنند و algorithmها پردازش را انجام می‌دهند.", "Algorithms: range concepts و std::ranges در C++20 پیمایش و ترکیب الگوریتم‌ها را ساده‌تر می‌کنند.", "کاربرد عملی: الگوریتم‌های استاندارد را به حلقه‌های دستی ترجیح دهید."],
        "#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<int> v{3, 1, 2};\nstd::sort(v.begin(), v.end());\nfor (int x : v) std::cout << x;\n}\n",
        "123",
        "از iterator invalidation پس از تغییر کانتینر آگاه باشید.",
        "cpp");

    add(757,
        "Function Objects",
        "در این درس «Function Objects» را بررسی می‌کنیم؛ کتابخانهٔ استاندارد C++ (STL) کانتینرها، تکرارگرها و الگوریتم‌های آماده را فراهم می‌کند.",
        ["Function Objects: کانتینرها داده را نگه می‌دارند، iteratorها پیمایش می‌کنند و algorithmها پردازش را انجام می‌دهند.", "Function Objects: range concepts و std::ranges در C++20 پیمایش و ترکیب الگوریتم‌ها را ساده‌تر می‌کنند.", "کاربرد عملی: الگوریتم‌های استاندارد را به حلقه‌های دستی ترجیح دهید."],
        "#include <iostream>\n\nint main() {\n    struct Square { int operator()(int x) const { return x * x; } };\nstd::cout << Square{}(5);\n}\n",
        "25",
        "از iterator invalidation پس از تغییر کانتینر آگاه باشید.",
        "cpp");

    add(758,
        "Allocators",
        "در این درس «Allocators» را بررسی می‌کنیم؛ کتابخانهٔ استاندارد C++ (STL) کانتینرها، تکرارگرها و الگوریتم‌های آماده را فراهم می‌کند.",
        ["Allocators: کانتینرها داده را نگه می‌دارند، iteratorها پیمایش می‌کنند و algorithmها پردازش را انجام می‌دهند.", "Allocators: range concepts و std::ranges در C++20 پیمایش و ترکیب الگوریتم‌ها را ساده‌تر می‌کنند.", "کاربرد عملی: الگوریتم‌های استاندارد را به حلقه‌های دستی ترجیح دهید."],
        "// Focus: Allocators\n#include <iostream>\n#include <memory>\n\nint main() {\n    std::allocator<int> alloc;\nint* p = alloc.allocate(1);\n*p = 5;\nstd::cout << *p;\nalloc.deallocate(p, 1);\n}\n",
        "5",
        "از iterator invalidation پس از تغییر کانتینر آگاه باشید.",
        "cpp");

    add(759,
        "Container Requirements",
        "در این درس «Container Requirements» را بررسی می‌کنیم؛ کتابخانهٔ استاندارد C++ (STL) کانتینرها، تکرارگرها و الگوریتم‌های آماده را فراهم می‌کند.",
        ["Container Requirements: کانتینرها داده را نگه می‌دارند، iteratorها پیمایش می‌کنند و algorithmها پردازش را انجام می‌دهند.", "Container Requirements: range concepts و std::ranges در C++20 پیمایش و ترکیب الگوریتم‌ها را ساده‌تر می‌کنند.", "کاربرد عملی: الگوریتم‌های استاندارد را به حلقه‌های دستی ترجیح دهید."],
        "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> v{1, 2};\nstd::cout << v.empty() << \" \" << v.size();\n}\n",
        "0 2",
        "از iterator invalidation پس از تغییر کانتینر آگاه باشید.",
        "cpp");

    add(760,
        "Iterator Categories",
        "در این درس «Iterator Categories» را بررسی می‌کنیم؛ کتابخانهٔ استاندارد C++ (STL) کانتینرها، تکرارگرها و الگوریتم‌های آماده را فراهم می‌کند.",
        ["Iterator Categories: کانتینرها داده را نگه می‌دارند، iteratorها پیمایش می‌کنند و algorithmها پردازش را انجام می‌دهند.", "Iterator Categories: range concepts و std::ranges در C++20 پیمایش و ترکیب الگوریتم‌ها را ساده‌تر می‌کنند.", "کاربرد عملی: الگوریتم‌های استاندارد را به حلقه‌های دستی ترجیح دهید."],
        "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> v{1, 2, 3};\nauto it = v.begin();\nstd::cout << *(it + 2);\n}\n",
        "3",
        "از iterator invalidation پس از تغییر کانتینر آگاه باشید.",
        "cpp");

    add(761,
        "Input Iterators",
        "در این درس «Input Iterators» را بررسی می‌کنیم؛ کتابخانهٔ استاندارد C++ (STL) کانتینرها، تکرارگرها و الگوریتم‌های آماده را فراهم می‌کند.",
        ["Input Iterators: کانتینرها داده را نگه می‌دارند، iteratorها پیمایش می‌کنند و algorithmها پردازش را انجام می‌دهند.", "Input Iterators: range concepts و std::ranges در C++20 پیمایش و ترکیب الگوریتم‌ها را ساده‌تر می‌کنند.", "کاربرد عملی: الگوریتم‌های استاندارد را به حلقه‌های دستی ترجیح دهید."],
        "#include <iostream>\n#include <sstream>\n\nint main() {\n    std::istringstream in(\"1 2\");\nint a = 0, b = 0;\nin >> a >> b;\nstd::cout << a + b;\n}\n",
        "3",
        "از iterator invalidation پس از تغییر کانتینر آگاه باشید.",
        "cpp");

    add(762,
        "Output Iterators",
        "در این درس «Output Iterators» را بررسی می‌کنیم؛ کتابخانهٔ استاندارد C++ (STL) کانتینرها، تکرارگرها و الگوریتم‌های آماده را فراهم می‌کند.",
        ["Output Iterators: کانتینرها داده را نگه می‌دارند، iteratorها پیمایش می‌کنند و algorithmها پردازش را انجام می‌دهند.", "Output Iterators: range concepts و std::ranges در C++20 پیمایش و ترکیب الگوریتم‌ها را ساده‌تر می‌کنند.", "کاربرد عملی: الگوریتم‌های استاندارد را به حلقه‌های دستی ترجیح دهید."],
        "#include <iostream>\n#include <vector>\n#include <iterator>\n\nint main() {\n    std::vector<int> v;\nauto out = std::back_inserter(v);\n*out++ = 5;\nstd::cout << v[0];\n}\n",
        "5",
        "از iterator invalidation پس از تغییر کانتینر آگاه باشید.",
        "cpp");

    add(763,
        "Forward Iterators",
        "در این درس «Forward Iterators» را بررسی می‌کنیم؛ کتابخانهٔ استاندارد C++ (STL) کانتینرها، تکرارگرها و الگوریتم‌های آماده را فراهم می‌کند.",
        ["Forward Iterators: کانتینرها داده را نگه می‌دارند، iteratorها پیمایش می‌کنند و algorithmها پردازش را انجام می‌دهند.", "Forward Iterators: range concepts و std::ranges در C++20 پیمایش و ترکیب الگوریتم‌ها را ساده‌تر می‌کنند.", "کاربرد عملی: الگوریتم‌های استاندارد را به حلقه‌های دستی ترجیح دهید."],
        "#include <iostream>\n#include <forward_list>\n\nint main() {\n    std::forward_list<int> f{1, 2, 3};\nstd::cout << *f.begin();\n}\n",
        "1",
        "از iterator invalidation پس از تغییر کانتینر آگاه باشید.",
        "cpp");

    add(764,
        "Bidirectional Iterators",
        "در این درس «Bidirectional Iterators» را بررسی می‌کنیم؛ کتابخانهٔ استاندارد C++ (STL) کانتینرها، تکرارگرها و الگوریتم‌های آماده را فراهم می‌کند.",
        ["Bidirectional Iterators: کانتینرها داده را نگه می‌دارند، iteratorها پیمایش می‌کنند و algorithmها پردازش را انجام می‌دهند.", "Bidirectional Iterators: range concepts و std::ranges در C++20 پیمایش و ترکیب الگوریتم‌ها را ساده‌تر می‌کنند.", "کاربرد عملی: الگوریتم‌های استاندارد را به حلقه‌های دستی ترجیح دهید."],
        "#include <iostream>\n#include <list>\n\nint main() {\n    std::list<int> l{1, 2, 3};\nauto it = l.end();\n--it;\nstd::cout << *it;\n}\n",
        "3",
        "از iterator invalidation پس از تغییر کانتینر آگاه باشید.",
        "cpp");

    add(765,
        "Random Access Iterators",
        "در این درس «Random Access Iterators» را بررسی می‌کنیم؛ کتابخانهٔ استاندارد C++ (STL) کانتینرها، تکرارگرها و الگوریتم‌های آماده را فراهم می‌کند.",
        ["Random Access Iterators: کانتینرها داده را نگه می‌دارند، iteratorها پیمایش می‌کنند و algorithmها پردازش را انجام می‌دهند.", "Random Access Iterators: range concepts و std::ranges در C++20 پیمایش و ترکیب الگوریتم‌ها را ساده‌تر می‌کنند.", "کاربرد عملی: الگوریتم‌های استاندارد را به حلقه‌های دستی ترجیح دهید."],
        "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> v{1, 2, 3, 4};\nstd::cout << v.begin()[2];\n}\n",
        "3",
        "از iterator invalidation پس از تغییر کانتینر آگاه باشید.",
        "cpp");

    add(766,
        "Contiguous Iterators",
        "در این درس «Contiguous Iterators» را بررسی می‌کنیم؛ کتابخانهٔ استاندارد C++ (STL) کانتینرها، تکرارگرها و الگوریتم‌های آماده را فراهم می‌کند.",
        ["Contiguous Iterators: کانتینرها داده را نگه می‌دارند، iteratorها پیمایش می‌کنند و algorithmها پردازش را انجام می‌دهند.", "Contiguous Iterators: range concepts و std::ranges در C++20 پیمایش و ترکیب الگوریتم‌ها را ساده‌تر می‌کنند.", "کاربرد عملی: الگوریتم‌های استاندارد را به حلقه‌های دستی ترجیح دهید."],
        "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> v{1, 2, 3};\nstd::cout << (v.data() + 1)[0];\n}\n",
        "2",
        "از iterator invalidation پس از تغییر کانتینر آگاه باشید.",
        "cpp");

    add(767,
        "Iterator Traits",
        "در این درس «Iterator Traits» را بررسی می‌کنیم؛ کتابخانهٔ استاندارد C++ (STL) کانتینرها، تکرارگرها و الگوریتم‌های آماده را فراهم می‌کند.",
        ["Iterator Traits: کانتینرها داده را نگه می‌دارند، iteratorها پیمایش می‌کنند و algorithmها پردازش را انجام می‌دهند.", "Iterator Traits: range concepts و std::ranges در C++20 پیمایش و ترکیب الگوریتم‌ها را ساده‌تر می‌کنند.", "کاربرد عملی: الگوریتم‌های استاندارد را به حلقه‌های دستی ترجیح دهید."],
        "#include <iostream>\n#include <vector>\n#include <iterator>\n\nint main() {\n    std::vector<int> v{1};\nstd::iterator_traits<std::vector<int>::iterator>::value_type x = 3;\nstd::cout << x;\n}\n",
        "3",
        "از iterator invalidation پس از تغییر کانتینر آگاه باشید.",
        "cpp");

    add(768,
        "Iterator Operations",
        "در این درس «Iterator Operations» را بررسی می‌کنیم؛ کتابخانهٔ استاندارد C++ (STL) کانتینرها، تکرارگرها و الگوریتم‌های آماده را فراهم می‌کند.",
        ["Iterator Operations: کانتینرها داده را نگه می‌دارند، iteratorها پیمایش می‌کنند و algorithmها پردازش را انجام می‌دهند.", "Iterator Operations: range concepts و std::ranges در C++20 پیمایش و ترکیب الگوریتم‌ها را ساده‌تر می‌کنند.", "کاربرد عملی: الگوریتم‌های استاندارد را به حلقه‌های دستی ترجیح دهید."],
        "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> v{1, 2, 3};\nauto it = v.begin();\n++it;\nstd::cout << *it;\n}\n",
        "2",
        "از iterator invalidation پس از تغییر کانتینر آگاه باشید.",
        "cpp");

    add(769,
        "begin() and end()",
        "در این درس «begin() and end()» را بررسی می‌کنیم؛ کتابخانهٔ استاندارد C++ (STL) کانتینرها، تکرارگرها و الگوریتم‌های آماده را فراهم می‌کند.",
        ["begin() and end(): کانتینرها داده را نگه می‌دارند، iteratorها پیمایش می‌کنند و algorithmها پردازش را انجام می‌دهند.", "begin() and end(): range concepts و std::ranges در C++20 پیمایش و ترکیب الگوریتم‌ها را ساده‌تر می‌کنند.", "کاربرد عملی: الگوریتم‌های استاندارد را به حلقه‌های دستی ترجیح دهید."],
        "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> v{1, 2};\nstd::cout << *v.begin() << \" \" << (v.end() - v.begin());\n}\n",
        "1 2",
        "از iterator invalidation پس از تغییر کانتینر آگاه باشید.",
        "cpp");

    add(770,
        "cbegin() and cend()",
        "در این درس «cbegin() and cend()» را بررسی می‌کنیم؛ کتابخانهٔ استاندارد C++ (STL) کانتینرها، تکرارگرها و الگوریتم‌های آماده را فراهم می‌کند.",
        ["cbegin() and cend(): کانتینرها داده را نگه می‌دارند، iteratorها پیمایش می‌کنند و algorithmها پردازش را انجام می‌دهند.", "cbegin() and cend(): range concepts و std::ranges در C++20 پیمایش و ترکیب الگوریتم‌ها را ساده‌تر می‌کنند.", "کاربرد عملی: الگوریتم‌های استاندارد را به حلقه‌های دستی ترجیح دهید."],
        "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> v{1, 2};\nstd::cout << *v.cbegin();\n}\n",
        "1",
        "از iterator invalidation پس از تغییر کانتینر آگاه باشید.",
        "cpp");

    add(771,
        "rbegin() and rend()",
        "در این درس «rbegin() and rend()» را بررسی می‌کنیم؛ کتابخانهٔ استاندارد C++ (STL) کانتینرها، تکرارگرها و الگوریتم‌های آماده را فراهم می‌کند.",
        ["rbegin() and rend(): کانتینرها داده را نگه می‌دارند، iteratorها پیمایش می‌کنند و algorithmها پردازش را انجام می‌دهند.", "rbegin() and rend(): range concepts و std::ranges در C++20 پیمایش و ترکیب الگوریتم‌ها را ساده‌تر می‌کنند.", "کاربرد عملی: الگوریتم‌های استاندارد را به حلقه‌های دستی ترجیح دهید."],
        "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> v{1, 2, 3};\nstd::cout << *v.rbegin();\n}\n",
        "3",
        "از iterator invalidation پس از تغییر کانتینر آگاه باشید.",
        "cpp");

    add(772,
        "Iterator Arithmetic",
        "در این درس «Iterator Arithmetic» را بررسی می‌کنیم؛ کتابخانهٔ استاندارد C++ (STL) کانتینرها، تکرارگرها و الگوریتم‌های آماده را فراهم می‌کند.",
        ["Iterator Arithmetic: کانتینرها داده را نگه می‌دارند، iteratorها پیمایش می‌کنند و algorithmها پردازش را انجام می‌دهند.", "Iterator Arithmetic: range concepts و std::ranges در C++20 پیمایش و ترکیب الگوریتم‌ها را ساده‌تر می‌کنند.", "کاربرد عملی: الگوریتم‌های استاندارد را به حلقه‌های دستی ترجیح دهید."],
        "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> v{1, 2, 3};\nstd::cout << *(v.begin() + 1) << \" \" << (v.end() - v.begin());\n}\n",
        "2 3",
        "از iterator invalidation پس از تغییر کانتینر آگاه باشید.",
        "cpp");

    add(773,
        "Iterator Invalidation",
        "در این درس «Iterator Invalidation» را بررسی می‌کنیم؛ کتابخانهٔ استاندارد C++ (STL) کانتینرها، تکرارگرها و الگوریتم‌های آماده را فراهم می‌کند.",
        ["Iterator Invalidation: کانتینرها داده را نگه می‌دارند، iteratorها پیمایش می‌کنند و algorithmها پردازش را انجام می‌دهند.", "Iterator Invalidation: range concepts و std::ranges در C++20 پیمایش و ترکیب الگوریتم‌ها را ساده‌تر می‌کنند.", "کاربرد عملی: الگوریتم‌های استاندارد را به حلقه‌های دستی ترجیح دهید."],
        "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> v{1, 2};\nv.push_back(3);\nstd::cout << v[2];\n}\n",
        "3",
        "از iterator invalidation پس از تغییر کانتینر آگاه باشید.",
        "cpp");

    add(774,
        "Sentinel Concepts",
        "در این درس «Sentinel Concepts» را بررسی می‌کنیم؛ کتابخانهٔ استاندارد C++ (STL) کانتینرها، تکرارگرها و الگوریتم‌های آماده را فراهم می‌کند.",
        ["Sentinel Concepts: کانتینرها داده را نگه می‌دارند، iteratorها پیمایش می‌کنند و algorithmها پردازش را انجام می‌دهند.", "Sentinel Concepts: range concepts و std::ranges در C++20 پیمایش و ترکیب الگوریتم‌ها را ساده‌تر می‌کنند.", "کاربرد عملی: الگوریتم‌های استاندارد را به حلقه‌های دستی ترجیح دهید."],
        "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> v{1, 2, 3};\nint count = 0;\nfor (auto it = v.begin(); it != v.end(); ++it) ++count;\nstd::cout << count;\n}\n",
        "3",
        "از iterator invalidation پس از تغییر کانتینر آگاه باشید.",
        "cpp");

    add(775,
        "Range Concepts",
        "در این درس «Range Concepts» را بررسی می‌کنیم؛ کتابخانهٔ استاندارد C++ (STL) کانتینرها، تکرارگرها و الگوریتم‌های آماده را فراهم می‌کند.",
        ["Range Concepts: کانتینرها داده را نگه می‌دارند، iteratorها پیمایش می‌کنند و algorithmها پردازش را انجام می‌دهند.", "Range Concepts: range concepts و std::ranges در C++20 پیمایش و ترکیب الگوریتم‌ها را ساده‌تر می‌کنند.", "کاربرد عملی: الگوریتم‌های استاندارد را به حلقه‌های دستی ترجیح دهید."],
        "#include <iostream>\n#include <vector>\n#include <ranges>\n#include <iterator>\n\nint main() {\n    std::vector<int> v{1, 2, 3};\nstd::cout << std::ranges::distance(v);\n}\n",
        "3",
        "از iterator invalidation پس از تغییر کانتینر آگاه باشید.",
        "cpp");

    add(776,
        "std::ranges",
        "در این درس «std::ranges» را بررسی می‌کنیم؛ کتابخانهٔ استاندارد C++ (STL) کانتینرها، تکرارگرها و الگوریتم‌های آماده را فراهم می‌کند.",
        ["std::ranges: کانتینرها داده را نگه می‌دارند، iteratorها پیمایش می‌کنند و algorithmها پردازش را انجام می‌دهند.", "std::ranges: range concepts و std::ranges در C++20 پیمایش و ترکیب الگوریتم‌ها را ساده‌تر می‌کنند.", "کاربرد عملی: الگوریتم‌های استاندارد را به حلقه‌های دستی ترجیح دهید."],
        "#include <iostream>\n#include <vector>\n#include <ranges>\n#include <algorithm>\n\nint main() {\n    std::vector<int> v{3, 1, 2};\nstd::ranges::sort(v);\nfor (int x : v) std::cout << x;\n}\n",
        "123",
        "از iterator invalidation پس از تغییر کانتینر آگاه باشید.",
        "cpp");

    add(777,
        "Range Adaptors",
        "در این درس «Range Adaptors» را بررسی می‌کنیم؛ کتابخانهٔ استاندارد C++ (STL) کانتینرها، تکرارگرها و الگوریتم‌های آماده را فراهم می‌کند.",
        ["Range Adaptors: کانتینرها داده را نگه می‌دارند، iteratorها پیمایش می‌کنند و algorithmها پردازش را انجام می‌دهند.", "Range Adaptors: range concepts و std::ranges در C++20 پیمایش و ترکیب الگوریتم‌ها را ساده‌تر می‌کنند.", "کاربرد عملی: الگوریتم‌های استاندارد را به حلقه‌های دستی ترجیح دهید."],
        "#include <iostream>\n#include <vector>\n#include <ranges>\n\nint main() {\n    std::vector<int> v{1, 2, 3, 4};\nfor (int x : v | std::views::take(2)) std::cout << x;\n}\n",
        "12",
        "از iterator invalidation پس از تغییر کانتینر آگاه باشید.",
        "cpp");

    add(778,
        "Views and View Pipelines",
        "در این درس «Views and View Pipelines» را بررسی می‌کنیم؛ کتابخانهٔ استاندارد C++ (STL) کانتینرها، تکرارگرها و الگوریتم‌های آماده را فراهم می‌کند.",
        ["Views and View Pipelines: کانتینرها داده را نگه می‌دارند، iteratorها پیمایش می‌کنند و algorithmها پردازش را انجام می‌دهند.", "Views and View Pipelines: range concepts و std::ranges در C++20 پیمایش و ترکیب الگوریتم‌ها را ساده‌تر می‌کنند.", "کاربرد عملی: الگوریتم‌های استاندارد را به حلقه‌های دستی ترجیح دهید."],
        "#include <iostream>\n#include <vector>\n#include <ranges>\n\nint main() {\n    std::vector<int> v{1, 2, 3, 4};\nauto view = v | std::views::filter([](int x) { return x % 2 == 0; });\nfor (int x : view) std::cout << x;\n}\n",
        "24",
        "از iterator invalidation پس از تغییر کانتینر آگاه باشید.",
        "cpp");

    add(779,
        "Views vs Containers",
        "در این درس «Views vs Containers» را بررسی می‌کنیم؛ کتابخانهٔ استاندارد C++ (STL) کانتینرها، تکرارگرها و الگوریتم‌های آماده را فراهم می‌کند.",
        ["Views vs Containers: کانتینرها داده را نگه می‌دارند، iteratorها پیمایش می‌کنند و algorithmها پردازش را انجام می‌دهند.", "Views vs Containers: range concepts و std::ranges در C++20 پیمایش و ترکیب الگوریتم‌ها را ساده‌تر می‌کنند.", "کاربرد عملی: الگوریتم‌های استاندارد را به حلقه‌های دستی ترجیح دهید."],
        "#include <iostream>\n#include <vector>\n#include <ranges>\n\nint main() {\n    std::vector<int> v{1, 2, 3};\nauto view = std::views::all(v);\nstd::cout << view[1];\n}\n",
        "2",
        "از iterator invalidation پس از تغییر کانتینر آگاه باشید.",
        "cpp");

    add(780,
        "STL Complexity Guarantees",
        "در این درس «STL Complexity Guarantees» را بررسی می‌کنیم؛ کتابخانهٔ استاندارد C++ (STL) کانتینرها، تکرارگرها و الگوریتم‌های آماده را فراهم می‌کند.",
        ["STL Complexity Guarantees: کانتینرها داده را نگه می‌دارند، iteratorها پیمایش می‌کنند و algorithmها پردازش را انجام می‌دهند.", "STL Complexity Guarantees: range concepts و std::ranges در C++20 پیمایش و ترکیب الگوریتم‌ها را ساده‌تر می‌کنند.", "کاربرد عملی: الگوریتم‌های استاندارد را به حلقه‌های دستی ترجیح دهید."],
        "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> v{1, 2, 3};\nstd::cout << v[1];\n}\n",
        "2",
        "از iterator invalidation پس از تغییر کانتینر آگاه باشید.",
        "cpp");

})();
