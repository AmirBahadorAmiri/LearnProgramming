(function () {
    const add = cppGroup("32. Standard Algorithms");

    add(855,
        "Introduction to Algorithms",
        "در این درس «Introduction to Algorithms» را بررسی می‌کنیم؛ الگوریتم‌های استاندارد عملیات رایج روی بازه‌ها را بدون نوشتن حلقه‌های تکراری انجام می‌دهند.",
        ["Introduction to Algorithms: الگوریتم‌های مرتب‌سازی، جستجو، تغییر، عددی، مجموعه‌ای و heap در <algorithm> و <numeric> هستند.", "Introduction to Algorithms: بیشتر الگوریتم‌ها با iterator یا range کار می‌کنند و قابل ترکیب‌اند.", "کاربرد عملی: قبل از نوشتن حلقه دستی، وجود الگوریتم استاندارد را بررسی کنید."],
        "#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<int> v{3, 1, 2};\n    std::sort(v.begin(), v.end());\n    std::cout << v[0];\n}\n",
        "1",
        "به پیش‌شرط‌های الگوریتم‌ها مانند مرتب‌بودن ورودی توجه کنید.",
        "cpp");

    add(856,
        "<algorithm> Header",
        "در این درس «<algorithm> Header» را بررسی می‌کنیم؛ الگوریتم‌های استاندارد عملیات رایج روی بازه‌ها را بدون نوشتن حلقه‌های تکراری انجام می‌دهند.",
        ["<algorithm> Header: الگوریتم‌های مرتب‌سازی، جستجو، تغییر، عددی، مجموعه‌ای و heap در <algorithm> و <numeric> هستند.", "<algorithm> Header: بیشتر الگوریتم‌ها با iterator یا range کار می‌کنند و قابل ترکیب‌اند.", "کاربرد عملی: قبل از نوشتن حلقه دستی، وجود الگوریتم استاندارد را بررسی کنید."],
        "#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<int> v{4, 2};\n    std::reverse(v.begin(), v.end());\n    std::cout << v[0];\n}\n",
        "2",
        "به پیش‌شرط‌های الگوریتم‌ها مانند مرتب‌بودن ورودی توجه کنید.",
        "cpp");

    add(857,
        "<numeric> Header",
        "در این درس «<numeric> Header» را بررسی می‌کنیم؛ الگوریتم‌های استاندارد عملیات رایج روی بازه‌ها را بدون نوشتن حلقه‌های تکراری انجام می‌دهند.",
        ["<numeric> Header: الگوریتم‌های مرتب‌سازی، جستجو، تغییر، عددی، مجموعه‌ای و heap در <algorithm> و <numeric> هستند.", "<numeric> Header: بیشتر الگوریتم‌ها با iterator یا range کار می‌کنند و قابل ترکیب‌اند.", "کاربرد عملی: قبل از نوشتن حلقه دستی، وجود الگوریتم استاندارد را بررسی کنید."],
        "#include <iostream>\n#include <vector>\n#include <numeric>\n\nint main() {\n    std::vector<int> v{2, 3, 4};\n    std::cout << std::accumulate(v.begin(), v.end(), 0);\n}\n",
        "9",
        "به پیش‌شرط‌های الگوریتم‌ها مانند مرتب‌بودن ورودی توجه کنید.",
        "cpp");

    add(858,
        "Sorting Algorithms",
        "در این درس «Sorting Algorithms» را بررسی می‌کنیم؛ الگوریتم‌های استاندارد عملیات رایج روی بازه‌ها را بدون نوشتن حلقه‌های تکراری انجام می‌دهند.",
        ["Sorting Algorithms: الگوریتم‌های مرتب‌سازی، جستجو، تغییر، عددی، مجموعه‌ای و heap در <algorithm> و <numeric> هستند.", "Sorting Algorithms: بیشتر الگوریتم‌ها با iterator یا range کار می‌کنند و قابل ترکیب‌اند.", "کاربرد عملی: قبل از نوشتن حلقه دستی، وجود الگوریتم استاندارد را بررسی کنید."],
        "#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<int> v{5, 1, 3, 2, 4};\n    std::sort(v.begin(), v.end());\n    for (int x : v) std::cout << x;\n}\n",
        "12345",
        "به پیش‌شرط‌های الگوریتم‌ها مانند مرتب‌بودن ورودی توجه کنید.",
        "cpp");

    add(859,
        "std::sort",
        "در این درس «std::sort» را بررسی می‌کنیم؛ الگوریتم‌های استاندارد عملیات رایج روی بازه‌ها را بدون نوشتن حلقه‌های تکراری انجام می‌دهند.",
        ["std::sort: الگوریتم‌های مرتب‌سازی، جستجو، تغییر، عددی، مجموعه‌ای و heap در <algorithm> و <numeric> هستند.", "std::sort: بیشتر الگوریتم‌ها با iterator یا range کار می‌کنند و قابل ترکیب‌اند.", "کاربرد عملی: قبل از نوشتن حلقه دستی، وجود الگوریتم استاندارد را بررسی کنید."],
        "#include <iostream>\n#include <vector>\n#include <algorithm>\n#include <functional>\n\nint main() {\n    std::vector<int> v{3, 1, 2};\n    std::sort(v.begin(), v.end(), std::greater<int>());\n    std::cout << v[0];\n}\n",
        "3",
        "به پیش‌شرط‌های الگوریتم‌ها مانند مرتب‌بودن ورودی توجه کنید.",
        "cpp");

    add(860,
        "std::stable_sort",
        "در این درس «std::stable_sort» را بررسی می‌کنیم؛ الگوریتم‌های استاندارد عملیات رایج روی بازه‌ها را بدون نوشتن حلقه‌های تکراری انجام می‌دهند.",
        ["std::stable_sort: الگوریتم‌های مرتب‌سازی، جستجو، تغییر، عددی، مجموعه‌ای و heap در <algorithm> و <numeric> هستند.", "std::stable_sort: بیشتر الگوریتم‌ها با iterator یا range کار می‌کنند و قابل ترکیب‌اند.", "کاربرد عملی: قبل از نوشتن حلقه دستی، وجود الگوریتم استاندارد را بررسی کنید."],
        "#include <iostream>\n#include <vector>\n#include <algorithm>\n#include <utility>\n\nint main() {\n    std::vector<std::pair<int, char>> v{{2, 'a'}, {1, 'b'}, {2, 'c'}};\n    std::stable_sort(v.begin(), v.end(), [](auto& a, auto& b) { return a.first < b.first; });\n    std::cout << v[0].second << v[1].second << v[2].second;\n}\n",
        "bac",
        "به پیش‌شرط‌های الگوریتم‌ها مانند مرتب‌بودن ورودی توجه کنید.",
        "cpp");

    add(861,
        "std::partial_sort",
        "در این درس «std::partial_sort» را بررسی می‌کنیم؛ الگوریتم‌های استاندارد عملیات رایج روی بازه‌ها را بدون نوشتن حلقه‌های تکراری انجام می‌دهند.",
        ["std::partial_sort: الگوریتم‌های مرتب‌سازی، جستجو، تغییر، عددی، مجموعه‌ای و heap در <algorithm> و <numeric> هستند.", "std::partial_sort: بیشتر الگوریتم‌ها با iterator یا range کار می‌کنند و قابل ترکیب‌اند.", "کاربرد عملی: قبل از نوشتن حلقه دستی، وجود الگوریتم استاندارد را بررسی کنید."],
        "#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<int> v{5, 3, 1, 4, 2};\n    std::partial_sort(v.begin(), v.begin() + 2, v.end());\n    std::cout << v[0] << v[1];\n}\n",
        "12",
        "به پیش‌شرط‌های الگوریتم‌ها مانند مرتب‌بودن ورودی توجه کنید.",
        "cpp");

    add(862,
        "std::nth_element",
        "در این درس «std::nth_element» را بررسی می‌کنیم؛ الگوریتم‌های استاندارد عملیات رایج روی بازه‌ها را بدون نوشتن حلقه‌های تکراری انجام می‌دهند.",
        ["std::nth_element: الگوریتم‌های مرتب‌سازی، جستجو، تغییر، عددی، مجموعه‌ای و heap در <algorithm> و <numeric> هستند.", "std::nth_element: بیشتر الگوریتم‌ها با iterator یا range کار می‌کنند و قابل ترکیب‌اند.", "کاربرد عملی: قبل از نوشتن حلقه دستی، وجود الگوریتم استاندارد را بررسی کنید."],
        "#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<int> v{5, 1, 4, 2, 3};\n    std::nth_element(v.begin(), v.begin() + 2, v.end());\n    std::cout << v[2];\n}\n",
        "3",
        "به پیش‌شرط‌های الگوریتم‌ها مانند مرتب‌بودن ورودی توجه کنید.",
        "cpp");

    add(863,
        "Searching Algorithms",
        "در این درس «Searching Algorithms» را بررسی می‌کنیم؛ الگوریتم‌های استاندارد عملیات رایج روی بازه‌ها را بدون نوشتن حلقه‌های تکراری انجام می‌دهند.",
        ["Searching Algorithms: الگوریتم‌های مرتب‌سازی، جستجو، تغییر، عددی، مجموعه‌ای و heap در <algorithm> و <numeric> هستند.", "Searching Algorithms: بیشتر الگوریتم‌ها با iterator یا range کار می‌کنند و قابل ترکیب‌اند.", "کاربرد عملی: قبل از نوشتن حلقه دستی، وجود الگوریتم استاندارد را بررسی کنید."],
        "#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<int> v{1, 2, 3, 4};\n    auto it = std::find(v.begin(), v.end(), 3);\n    std::cout << *it;\n}\n",
        "3",
        "به پیش‌شرط‌های الگوریتم‌ها مانند مرتب‌بودن ورودی توجه کنید.",
        "cpp");

    add(864,
        "std::find",
        "در این درس «std::find» را بررسی می‌کنیم؛ الگوریتم‌های استاندارد عملیات رایج روی بازه‌ها را بدون نوشتن حلقه‌های تکراری انجام می‌دهند.",
        ["std::find: الگوریتم‌های مرتب‌سازی، جستجو، تغییر، عددی، مجموعه‌ای و heap در <algorithm> و <numeric> هستند.", "std::find: بیشتر الگوریتم‌ها با iterator یا range کار می‌کنند و قابل ترکیب‌اند.", "کاربرد عملی: قبل از نوشتن حلقه دستی، وجود الگوریتم استاندارد را بررسی کنید."],
        "#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<int> v{2, 4, 6};\n    std::cout << (*std::find(v.begin(), v.end(), 4));\n}\n",
        "4",
        "به پیش‌شرط‌های الگوریتم‌ها مانند مرتب‌بودن ورودی توجه کنید.",
        "cpp");

    add(865,
        "std::find_if",
        "در این درس «std::find_if» را بررسی می‌کنیم؛ الگوریتم‌های استاندارد عملیات رایج روی بازه‌ها را بدون نوشتن حلقه‌های تکراری انجام می‌دهند.",
        ["std::find_if: الگوریتم‌های مرتب‌سازی، جستجو، تغییر، عددی، مجموعه‌ای و heap در <algorithm> و <numeric> هستند.", "std::find_if: بیشتر الگوریتم‌ها با iterator یا range کار می‌کنند و قابل ترکیب‌اند.", "کاربرد عملی: قبل از نوشتن حلقه دستی، وجود الگوریتم استاندارد را بررسی کنید."],
        "#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<int> v{1, 4, 9};\n    auto it = std::find_if(v.begin(), v.end(), [](int x) { return x > 5; });\n    std::cout << *it;\n}\n",
        "9",
        "به پیش‌شرط‌های الگوریتم‌ها مانند مرتب‌بودن ورودی توجه کنید.",
        "cpp");

    add(866,
        "std::binary_search",
        "در این درس «std::binary_search» را بررسی می‌کنیم؛ الگوریتم‌های استاندارد عملیات رایج روی بازه‌ها را بدون نوشتن حلقه‌های تکراری انجام می‌دهند.",
        ["std::binary_search: الگوریتم‌های مرتب‌سازی، جستجو، تغییر، عددی، مجموعه‌ای و heap در <algorithm> و <numeric> هستند.", "std::binary_search: بیشتر الگوریتم‌ها با iterator یا range کار می‌کنند و قابل ترکیب‌اند.", "کاربرد عملی: قبل از نوشتن حلقه دستی، وجود الگوریتم استاندارد را بررسی کنید."],
        "#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<int> v{1, 2, 3, 4};\n    std::cout << std::boolalpha << std::binary_search(v.begin(), v.end(), 3);\n}\n",
        "true",
        "به پیش‌شرط‌های الگوریتم‌ها مانند مرتب‌بودن ورودی توجه کنید.",
        "cpp");

    add(867,
        "std::lower_bound",
        "در این درس «std::lower_bound» را بررسی می‌کنیم؛ الگوریتم‌های استاندارد عملیات رایج روی بازه‌ها را بدون نوشتن حلقه‌های تکراری انجام می‌دهند.",
        ["std::lower_bound: الگوریتم‌های مرتب‌سازی، جستجو، تغییر، عددی، مجموعه‌ای و heap در <algorithm> و <numeric> هستند.", "std::lower_bound: بیشتر الگوریتم‌ها با iterator یا range کار می‌کنند و قابل ترکیب‌اند.", "کاربرد عملی: قبل از نوشتن حلقه دستی، وجود الگوریتم استاندارد را بررسی کنید."],
        "#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<int> v{1, 3, 5, 7};\n    auto it = std::lower_bound(v.begin(), v.end(), 5);\n    std::cout << *it;\n}\n",
        "5",
        "به پیش‌شرط‌های الگوریتم‌ها مانند مرتب‌بودن ورودی توجه کنید.",
        "cpp");

    add(868,
        "std::upper_bound",
        "در این درس «std::upper_bound» را بررسی می‌کنیم؛ الگوریتم‌های استاندارد عملیات رایج روی بازه‌ها را بدون نوشتن حلقه‌های تکراری انجام می‌دهند.",
        ["std::upper_bound: الگوریتم‌های مرتب‌سازی، جستجو، تغییر، عددی، مجموعه‌ای و heap در <algorithm> و <numeric> هستند.", "std::upper_bound: بیشتر الگوریتم‌ها با iterator یا range کار می‌کنند و قابل ترکیب‌اند.", "کاربرد عملی: قبل از نوشتن حلقه دستی، وجود الگوریتم استاندارد را بررسی کنید."],
        "#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<int> v{1, 3, 5, 7};\n    auto it = std::upper_bound(v.begin(), v.end(), 5);\n    std::cout << *it;\n}\n",
        "7",
        "به پیش‌شرط‌های الگوریتم‌ها مانند مرتب‌بودن ورودی توجه کنید.",
        "cpp");

    add(869,
        "std::equal_range",
        "در این درس «std::equal_range» را بررسی می‌کنیم؛ الگوریتم‌های استاندارد عملیات رایج روی بازه‌ها را بدون نوشتن حلقه‌های تکراری انجام می‌دهند.",
        ["std::equal_range: الگوریتم‌های مرتب‌سازی، جستجو، تغییر، عددی، مجموعه‌ای و heap در <algorithm> و <numeric> هستند.", "std::equal_range: بیشتر الگوریتم‌ها با iterator یا range کار می‌کنند و قابل ترکیب‌اند.", "کاربرد عملی: قبل از نوشتن حلقه دستی، وجود الگوریتم استاندارد را بررسی کنید."],
        "#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<int> v{1, 2, 2, 3};\n    auto range = std::equal_range(v.begin(), v.end(), 2);\n    std::cout << (range.second - range.first);\n}\n",
        "2",
        "به پیش‌شرط‌های الگوریتم‌ها مانند مرتب‌بودن ورودی توجه کنید.",
        "cpp");

    add(870,
        "Modification Algorithms",
        "در این درس «Modification Algorithms» را بررسی می‌کنیم؛ الگوریتم‌های استاندارد عملیات رایج روی بازه‌ها را بدون نوشتن حلقه‌های تکراری انجام می‌دهند.",
        ["Modification Algorithms: الگوریتم‌های مرتب‌سازی، جستجو، تغییر، عددی، مجموعه‌ای و heap در <algorithm> و <numeric> هستند.", "Modification Algorithms: بیشتر الگوریتم‌ها با iterator یا range کار می‌کنند و قابل ترکیب‌اند.", "کاربرد عملی: قبل از نوشتن حلقه دستی، وجود الگوریتم استاندارد را بررسی کنید."],
        "#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<int> v{1, 2, 3};\n    std::replace(v.begin(), v.end(), 2, 9);\n    std::cout << v[1];\n}\n",
        "9",
        "به پیش‌شرط‌های الگوریتم‌ها مانند مرتب‌بودن ورودی توجه کنید.",
        "cpp");

    add(871,
        "std::copy",
        "در این درس «std::copy» را بررسی می‌کنیم؛ الگوریتم‌های استاندارد عملیات رایج روی بازه‌ها را بدون نوشتن حلقه‌های تکراری انجام می‌دهند.",
        ["std::copy: الگوریتم‌های مرتب‌سازی، جستجو، تغییر، عددی، مجموعه‌ای و heap در <algorithm> و <numeric> هستند.", "std::copy: بیشتر الگوریتم‌ها با iterator یا range کار می‌کنند و قابل ترکیب‌اند.", "کاربرد عملی: قبل از نوشتن حلقه دستی، وجود الگوریتم استاندارد را بررسی کنید."],
        "#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<int> src{1, 2, 3}, dst(3);\n    std::copy(src.begin(), src.end(), dst.begin());\n    std::cout << dst[2];\n}\n",
        "3",
        "به پیش‌شرط‌های الگوریتم‌ها مانند مرتب‌بودن ورودی توجه کنید.",
        "cpp");

    add(872,
        "std::move",
        "در این درس «std::move» را بررسی می‌کنیم؛ الگوریتم‌های استاندارد عملیات رایج روی بازه‌ها را بدون نوشتن حلقه‌های تکراری انجام می‌دهند.",
        ["std::move: الگوریتم‌های مرتب‌سازی، جستجو، تغییر، عددی، مجموعه‌ای و heap در <algorithm> و <numeric> هستند.", "std::move: بیشتر الگوریتم‌ها با iterator یا range کار می‌کنند و قابل ترکیب‌اند.", "کاربرد عملی: قبل از نوشتن حلقه دستی، وجود الگوریتم استاندارد را بررسی کنید."],
        "#include <utility>\n#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<int> src{1, 2, 3}, dst(3);\n    std::move(src.begin(), src.end(), dst.begin());\n    std::cout << dst[1];\n}\n",
        "2",
        "به پیش‌شرط‌های الگوریتم‌ها مانند مرتب‌بودن ورودی توجه کنید.",
        "cpp");

    add(873,
        "std::fill",
        "در این درس «std::fill» را بررسی می‌کنیم؛ الگوریتم‌های استاندارد عملیات رایج روی بازه‌ها را بدون نوشتن حلقه‌های تکراری انجام می‌دهند.",
        ["std::fill: الگوریتم‌های مرتب‌سازی، جستجو، تغییر، عددی، مجموعه‌ای و heap در <algorithm> و <numeric> هستند.", "std::fill: بیشتر الگوریتم‌ها با iterator یا range کار می‌کنند و قابل ترکیب‌اند.", "کاربرد عملی: قبل از نوشتن حلقه دستی، وجود الگوریتم استاندارد را بررسی کنید."],
        "#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<int> v(3);\n    std::fill(v.begin(), v.end(), 7);\n    std::cout << v[2];\n}\n",
        "7",
        "به پیش‌شرط‌های الگوریتم‌ها مانند مرتب‌بودن ورودی توجه کنید.",
        "cpp");

    add(874,
        "std::replace",
        "در این درس «std::replace» را بررسی می‌کنیم؛ الگوریتم‌های استاندارد عملیات رایج روی بازه‌ها را بدون نوشتن حلقه‌های تکراری انجام می‌دهند.",
        ["std::replace: الگوریتم‌های مرتب‌سازی، جستجو، تغییر، عددی، مجموعه‌ای و heap در <algorithm> و <numeric> هستند.", "std::replace: بیشتر الگوریتم‌ها با iterator یا range کار می‌کنند و قابل ترکیب‌اند.", "کاربرد عملی: قبل از نوشتن حلقه دستی، وجود الگوریتم استاندارد را بررسی کنید."],
        "#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<int> v{1, 2, 1};\n    std::replace(v.begin(), v.end(), 1, 5);\n    std::cout << v[0] << v[2];\n}\n",
        "55",
        "به پیش‌شرط‌های الگوریتم‌ها مانند مرتب‌بودن ورودی توجه کنید.",
        "cpp");

    add(875,
        "std::remove",
        "در این درس «std::remove» را بررسی می‌کنیم؛ الگوریتم‌های استاندارد عملیات رایج روی بازه‌ها را بدون نوشتن حلقه‌های تکراری انجام می‌دهند.",
        ["std::remove: الگوریتم‌های مرتب‌سازی، جستجو، تغییر، عددی، مجموعه‌ای و heap در <algorithm> و <numeric> هستند.", "std::remove: بیشتر الگوریتم‌ها با iterator یا range کار می‌کنند و قابل ترکیب‌اند.", "کاربرد عملی: قبل از نوشتن حلقه دستی، وجود الگوریتم استاندارد را بررسی کنید."],
        "#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<int> v{1, 2, 3, 2};\n    auto end = std::remove(v.begin(), v.end(), 2);\n    v.erase(end, v.end());\n    std::cout << v.size();\n}\n",
        "2",
        "به پیش‌شرط‌های الگوریتم‌ها مانند مرتب‌بودن ورودی توجه کنید.",
        "cpp");

    add(876,
        "std::remove_if",
        "در این درس «std::remove_if» را بررسی می‌کنیم؛ الگوریتم‌های استاندارد عملیات رایج روی بازه‌ها را بدون نوشتن حلقه‌های تکراری انجام می‌دهند.",
        ["std::remove_if: الگوریتم‌های مرتب‌سازی، جستجو، تغییر، عددی، مجموعه‌ای و heap در <algorithm> و <numeric> هستند.", "std::remove_if: بیشتر الگوریتم‌ها با iterator یا range کار می‌کنند و قابل ترکیب‌اند.", "کاربرد عملی: قبل از نوشتن حلقه دستی، وجود الگوریتم استاندارد را بررسی کنید."],
        "#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<int> v{1, 2, 3, 4};\n    auto end = std::remove_if(v.begin(), v.end(), [](int x) { return x % 2 == 0; });\n    v.erase(end, v.end());\n    std::cout << v.size();\n}\n",
        "2",
        "به پیش‌شرط‌های الگوریتم‌ها مانند مرتب‌بودن ورودی توجه کنید.",
        "cpp");

    add(877,
        "std::unique",
        "در این درس «std::unique» را بررسی می‌کنیم؛ الگوریتم‌های استاندارد عملیات رایج روی بازه‌ها را بدون نوشتن حلقه‌های تکراری انجام می‌دهند.",
        ["std::unique: الگوریتم‌های مرتب‌سازی، جستجو، تغییر، عددی، مجموعه‌ای و heap در <algorithm> و <numeric> هستند.", "std::unique: بیشتر الگوریتم‌ها با iterator یا range کار می‌کنند و قابل ترکیب‌اند.", "کاربرد عملی: قبل از نوشتن حلقه دستی، وجود الگوریتم استاندارد را بررسی کنید."],
        "#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<int> v{1, 1, 2, 2, 3};\n    auto end = std::unique(v.begin(), v.end());\n    std::cout << (end - v.begin());\n}\n",
        "3",
        "به پیش‌شرط‌های الگوریتم‌ها مانند مرتب‌بودن ورودی توجه کنید.",
        "cpp");

    add(878,
        "std::reverse",
        "در این درس «std::reverse» را بررسی می‌کنیم؛ الگوریتم‌های استاندارد عملیات رایج روی بازه‌ها را بدون نوشتن حلقه‌های تکراری انجام می‌دهند.",
        ["std::reverse: الگوریتم‌های مرتب‌سازی، جستجو، تغییر، عددی، مجموعه‌ای و heap در <algorithm> و <numeric> هستند.", "std::reverse: بیشتر الگوریتم‌ها با iterator یا range کار می‌کنند و قابل ترکیب‌اند.", "کاربرد عملی: قبل از نوشتن حلقه دستی، وجود الگوریتم استاندارد را بررسی کنید."],
        "#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<int> v{1, 2, 3};\n    std::reverse(v.begin(), v.end());\n    std::cout << v[0] << v[2];\n}\n",
        "31",
        "به پیش‌شرط‌های الگوریتم‌ها مانند مرتب‌بودن ورودی توجه کنید.",
        "cpp");

    add(879,
        "std::rotate",
        "در این درس «std::rotate» را بررسی می‌کنیم؛ الگوریتم‌های استاندارد عملیات رایج روی بازه‌ها را بدون نوشتن حلقه‌های تکراری انجام می‌دهند.",
        ["std::rotate: الگوریتم‌های مرتب‌سازی، جستجو، تغییر، عددی، مجموعه‌ای و heap در <algorithm> و <numeric> هستند.", "std::rotate: بیشتر الگوریتم‌ها با iterator یا range کار می‌کنند و قابل ترکیب‌اند.", "کاربرد عملی: قبل از نوشتن حلقه دستی، وجود الگوریتم استاندارد را بررسی کنید."],
        "#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<int> v{1, 2, 3, 4};\n    std::rotate(v.begin(), v.begin() + 1, v.end());\n    std::cout << v[0] << v[3];\n}\n",
        "21",
        "به پیش‌شرط‌های الگوریتم‌ها مانند مرتب‌بودن ورودی توجه کنید.",
        "cpp");

    add(880,
        "std::shuffle",
        "در این درس «std::shuffle» را بررسی می‌کنیم؛ الگوریتم‌های استاندارد عملیات رایج روی بازه‌ها را بدون نوشتن حلقه‌های تکراری انجام می‌دهند.",
        ["std::shuffle: الگوریتم‌های مرتب‌سازی، جستجو، تغییر، عددی، مجموعه‌ای و heap در <algorithm> و <numeric> هستند.", "std::shuffle: بیشتر الگوریتم‌ها با iterator یا range کار می‌کنند و قابل ترکیب‌اند.", "کاربرد عملی: قبل از نوشتن حلقه دستی، وجود الگوریتم استاندارد را بررسی کنید."],
        "#include <iostream>\n#include <vector>\n#include <algorithm>\n#include <random>\n\nint main() {\n    std::vector<int> v{1, 2, 3};\n    std::mt19937 gen(42);\n    std::shuffle(v.begin(), v.end(), gen);\n    std::cout << v.size();\n}\n",
        "3",
        "به پیش‌شرط‌های الگوریتم‌ها مانند مرتب‌بودن ورودی توجه کنید.",
        "cpp");

    add(881,
        "Numeric Algorithms",
        "در این درس «Numeric Algorithms» را بررسی می‌کنیم؛ الگوریتم‌های استاندارد عملیات رایج روی بازه‌ها را بدون نوشتن حلقه‌های تکراری انجام می‌دهند.",
        ["Numeric Algorithms: الگوریتم‌های مرتب‌سازی، جستجو، تغییر، عددی، مجموعه‌ای و heap در <algorithm> و <numeric> هستند.", "Numeric Algorithms: بیشتر الگوریتم‌ها با iterator یا range کار می‌کنند و قابل ترکیب‌اند.", "کاربرد عملی: قبل از نوشتن حلقه دستی، وجود الگوریتم استاندارد را بررسی کنید."],
        "#include <iostream>\n#include <vector>\n#include <numeric>\n\nint main() {\n    std::vector<int> v{1, 2, 3, 4};\n    std::cout << std::accumulate(v.begin(), v.end(), 0);\n}\n",
        "10",
        "به پیش‌شرط‌های الگوریتم‌ها مانند مرتب‌بودن ورودی توجه کنید.",
        "cpp");

    add(882,
        "std::accumulate",
        "در این درس «std::accumulate» را بررسی می‌کنیم؛ الگوریتم‌های استاندارد عملیات رایج روی بازه‌ها را بدون نوشتن حلقه‌های تکراری انجام می‌دهند.",
        ["std::accumulate: الگوریتم‌های مرتب‌سازی، جستجو، تغییر، عددی، مجموعه‌ای و heap در <algorithm> و <numeric> هستند.", "std::accumulate: بیشتر الگوریتم‌ها با iterator یا range کار می‌کنند و قابل ترکیب‌اند.", "کاربرد عملی: قبل از نوشتن حلقه دستی، وجود الگوریتم استاندارد را بررسی کنید."],
        "#include <iostream>\n#include <vector>\n#include <numeric>\n\nint main() {\n    std::vector<int> v{2, 4, 6};\n    std::cout << std::accumulate(v.begin(), v.end(), 0);\n}\n",
        "12",
        "به پیش‌شرط‌های الگوریتم‌ها مانند مرتب‌بودن ورودی توجه کنید.",
        "cpp");

    add(883,
        "std::reduce",
        "در این درس «std::reduce» را بررسی می‌کنیم؛ الگوریتم‌های استاندارد عملیات رایج روی بازه‌ها را بدون نوشتن حلقه‌های تکراری انجام می‌دهند.",
        ["std::reduce: الگوریتم‌های مرتب‌سازی، جستجو، تغییر، عددی، مجموعه‌ای و heap در <algorithm> و <numeric> هستند.", "std::reduce: بیشتر الگوریتم‌ها با iterator یا range کار می‌کنند و قابل ترکیب‌اند.", "کاربرد عملی: قبل از نوشتن حلقه دستی، وجود الگوریتم استاندارد را بررسی کنید."],
        "#include <iostream>\n#include <vector>\n#include <numeric>\n\nint main() {\n    std::vector<int> v{1, 2, 3, 4};\n    std::cout << std::reduce(v.begin(), v.end(), 0);\n}\n",
        "10",
        "به پیش‌شرط‌های الگوریتم‌ها مانند مرتب‌بودن ورودی توجه کنید.",
        "cpp");

    add(884,
        "std::transform_reduce",
        "در این درس «std::transform_reduce» را بررسی می‌کنیم؛ الگوریتم‌های استاندارد عملیات رایج روی بازه‌ها را بدون نوشتن حلقه‌های تکراری انجام می‌دهند.",
        ["std::transform_reduce: الگوریتم‌های مرتب‌سازی، جستجو، تغییر، عددی، مجموعه‌ای و heap در <algorithm> و <numeric> هستند.", "std::transform_reduce: بیشتر الگوریتم‌ها با iterator یا range کار می‌کنند و قابل ترکیب‌اند.", "کاربرد عملی: قبل از نوشتن حلقه دستی، وجود الگوریتم استاندارد را بررسی کنید."],
        "#include <iostream>\n#include <vector>\n#include <numeric>\n#include <functional>\n\nint main() {\n    std::vector<int> v{1, 2, 3};\n    std::cout << std::transform_reduce(v.begin(), v.end(), 0, std::plus<>(), [](int x) { return x * x; });\n}\n",
        "14",
        "به پیش‌شرط‌های الگوریتم‌ها مانند مرتب‌بودن ورودی توجه کنید.",
        "cpp");

    add(885,
        "std::iota",
        "در این درس «std::iota» را بررسی می‌کنیم؛ الگوریتم‌های استاندارد عملیات رایج روی بازه‌ها را بدون نوشتن حلقه‌های تکراری انجام می‌دهند.",
        ["std::iota: الگوریتم‌های مرتب‌سازی، جستجو، تغییر، عددی، مجموعه‌ای و heap در <algorithm> و <numeric> هستند.", "std::iota: بیشتر الگوریتم‌ها با iterator یا range کار می‌کنند و قابل ترکیب‌اند.", "کاربرد عملی: قبل از نوشتن حلقه دستی، وجود الگوریتم استاندارد را بررسی کنید."],
        "#include <iostream>\n#include <vector>\n#include <numeric>\n\nint main() {\n    std::vector<int> v(4);\n    std::iota(v.begin(), v.end(), 1);\n    std::cout << v[0] << v[3];\n}\n",
        "14",
        "به پیش‌شرط‌های الگوریتم‌ها مانند مرتب‌بودن ورودی توجه کنید.",
        "cpp");

    add(886,
        "std::inner_product",
        "در این درس «std::inner_product» را بررسی می‌کنیم؛ الگوریتم‌های استاندارد عملیات رایج روی بازه‌ها را بدون نوشتن حلقه‌های تکراری انجام می‌دهند.",
        ["std::inner_product: الگوریتم‌های مرتب‌سازی، جستجو، تغییر، عددی، مجموعه‌ای و heap در <algorithm> و <numeric> هستند.", "std::inner_product: بیشتر الگوریتم‌ها با iterator یا range کار می‌کنند و قابل ترکیب‌اند.", "کاربرد عملی: قبل از نوشتن حلقه دستی، وجود الگوریتم استاندارد را بررسی کنید."],
        "#include <iostream>\n#include <vector>\n#include <numeric>\n\nint main() {\n    std::vector<int> a{1, 2, 3}, b{4, 5, 6};\n    std::cout << std::inner_product(a.begin(), a.end(), b.begin(), 0);\n}\n",
        "32",
        "به پیش‌شرط‌های الگوریتم‌ها مانند مرتب‌بودن ورودی توجه کنید.",
        "cpp");

    add(887,
        "std::partial_sum",
        "در این درس «std::partial_sum» را بررسی می‌کنیم؛ الگوریتم‌های استاندارد عملیات رایج روی بازه‌ها را بدون نوشتن حلقه‌های تکراری انجام می‌دهند.",
        ["std::partial_sum: الگوریتم‌های مرتب‌سازی، جستجو، تغییر، عددی، مجموعه‌ای و heap در <algorithm> و <numeric> هستند.", "std::partial_sum: بیشتر الگوریتم‌ها با iterator یا range کار می‌کنند و قابل ترکیب‌اند.", "کاربرد عملی: قبل از نوشتن حلقه دستی، وجود الگوریتم استاندارد را بررسی کنید."],
        "#include <iostream>\n#include <vector>\n#include <numeric>\n\nint main() {\n    std::vector<int> v{1, 2, 3}, out(3);\n    std::partial_sum(v.begin(), v.end(), out.begin());\n    std::cout << out[2];\n}\n",
        "6",
        "به پیش‌شرط‌های الگوریتم‌ها مانند مرتب‌بودن ورودی توجه کنید.",
        "cpp");

    add(888,
        "std::inclusive_scan",
        "در این درس «std::inclusive_scan» را بررسی می‌کنیم؛ الگوریتم‌های استاندارد عملیات رایج روی بازه‌ها را بدون نوشتن حلقه‌های تکراری انجام می‌دهند.",
        ["std::inclusive_scan: الگوریتم‌های مرتب‌سازی، جستجو، تغییر، عددی، مجموعه‌ای و heap در <algorithm> و <numeric> هستند.", "std::inclusive_scan: بیشتر الگوریتم‌ها با iterator یا range کار می‌کنند و قابل ترکیب‌اند.", "کاربرد عملی: قبل از نوشتن حلقه دستی، وجود الگوریتم استاندارد را بررسی کنید."],
        "#include <iostream>\n#include <vector>\n#include <numeric>\n\nint main() {\n    std::vector<int> v{1, 2, 3}, out(3);\n    std::inclusive_scan(v.begin(), v.end(), out.begin());\n    std::cout << out[1];\n}\n",
        "3",
        "به پیش‌شرط‌های الگوریتم‌ها مانند مرتب‌بودن ورودی توجه کنید.",
        "cpp");

    add(889,
        "std::exclusive_scan",
        "در این درس «std::exclusive_scan» را بررسی می‌کنیم؛ الگوریتم‌های استاندارد عملیات رایج روی بازه‌ها را بدون نوشتن حلقه‌های تکراری انجام می‌دهند.",
        ["std::exclusive_scan: الگوریتم‌های مرتب‌سازی، جستجو، تغییر، عددی، مجموعه‌ای و heap در <algorithm> و <numeric> هستند.", "std::exclusive_scan: بیشتر الگوریتم‌ها با iterator یا range کار می‌کنند و قابل ترکیب‌اند.", "کاربرد عملی: قبل از نوشتن حلقه دستی، وجود الگوریتم استاندارد را بررسی کنید."],
        "#include <iostream>\n#include <vector>\n#include <numeric>\n\nint main() {\n    std::vector<int> v{1, 2, 3}, out(3);\n    std::exclusive_scan(v.begin(), v.end(), out.begin(), 0);\n    std::cout << out[2];\n}\n",
        "3",
        "به پیش‌شرط‌های الگوریتم‌ها مانند مرتب‌بودن ورودی توجه کنید.",
        "cpp");

    add(890,
        "Set Algorithms",
        "در این درس «Set Algorithms» را بررسی می‌کنیم؛ الگوریتم‌های استاندارد عملیات رایج روی بازه‌ها را بدون نوشتن حلقه‌های تکراری انجام می‌دهند.",
        ["Set Algorithms: الگوریتم‌های مرتب‌سازی، جستجو، تغییر، عددی، مجموعه‌ای و heap در <algorithm> و <numeric> هستند.", "Set Algorithms: بیشتر الگوریتم‌ها با iterator یا range کار می‌کنند و قابل ترکیب‌اند.", "کاربرد عملی: قبل از نوشتن حلقه دستی، وجود الگوریتم استاندارد را بررسی کنید."],
        "#include <iostream>\n#include <vector>\n#include <algorithm>\n#include <iterator>\n\nint main() {\n    std::vector<int> a{1, 2, 3}, b{2, 3, 4}, out;\n    std::set_union(a.begin(), a.end(), b.begin(), b.end(), std::back_inserter(out));\n    std::cout << out.size();\n}\n",
        "4",
        "به پیش‌شرط‌های الگوریتم‌ها مانند مرتب‌بودن ورودی توجه کنید.",
        "cpp");

    add(891,
        "std::set_union",
        "در این درس «std::set_union» را بررسی می‌کنیم؛ الگوریتم‌های استاندارد عملیات رایج روی بازه‌ها را بدون نوشتن حلقه‌های تکراری انجام می‌دهند.",
        ["std::set_union: الگوریتم‌های مرتب‌سازی، جستجو، تغییر، عددی، مجموعه‌ای و heap در <algorithm> و <numeric> هستند.", "std::set_union: بیشتر الگوریتم‌ها با iterator یا range کار می‌کنند و قابل ترکیب‌اند.", "کاربرد عملی: قبل از نوشتن حلقه دستی، وجود الگوریتم استاندارد را بررسی کنید."],
        "#include <iostream>\n#include <vector>\n#include <algorithm>\n#include <iterator>\n\nint main() {\n    std::vector<int> a{1, 2}, b{2, 3}, out;\n    std::set_union(a.begin(), a.end(), b.begin(), b.end(), std::back_inserter(out));\n    std::cout << out[0] << out[1] << out[2];\n}\n",
        "123",
        "به پیش‌شرط‌های الگوریتم‌ها مانند مرتب‌بودن ورودی توجه کنید.",
        "cpp");

    add(892,
        "std::set_intersection",
        "در این درس «std::set_intersection» را بررسی می‌کنیم؛ الگوریتم‌های استاندارد عملیات رایج روی بازه‌ها را بدون نوشتن حلقه‌های تکراری انجام می‌دهند.",
        ["std::set_intersection: الگوریتم‌های مرتب‌سازی، جستجو، تغییر، عددی، مجموعه‌ای و heap در <algorithm> و <numeric> هستند.", "std::set_intersection: بیشتر الگوریتم‌ها با iterator یا range کار می‌کنند و قابل ترکیب‌اند.", "کاربرد عملی: قبل از نوشتن حلقه دستی، وجود الگوریتم استاندارد را بررسی کنید."],
        "#include <iostream>\n#include <vector>\n#include <algorithm>\n#include <iterator>\n\nint main() {\n    std::vector<int> a{1, 2, 3}, b{2, 3, 4}, out;\n    std::set_intersection(a.begin(), a.end(), b.begin(), b.end(), std::back_inserter(out));\n    std::cout << out.size();\n}\n",
        "2",
        "به پیش‌شرط‌های الگوریتم‌ها مانند مرتب‌بودن ورودی توجه کنید.",
        "cpp");

    add(893,
        "std::set_difference",
        "در این درس «std::set_difference» را بررسی می‌کنیم؛ الگوریتم‌های استاندارد عملیات رایج روی بازه‌ها را بدون نوشتن حلقه‌های تکراری انجام می‌دهند.",
        ["std::set_difference: الگوریتم‌های مرتب‌سازی، جستجو، تغییر، عددی، مجموعه‌ای و heap در <algorithm> و <numeric> هستند.", "std::set_difference: بیشتر الگوریتم‌ها با iterator یا range کار می‌کنند و قابل ترکیب‌اند.", "کاربرد عملی: قبل از نوشتن حلقه دستی، وجود الگوریتم استاندارد را بررسی کنید."],
        "#include <iostream>\n#include <vector>\n#include <algorithm>\n#include <iterator>\n\nint main() {\n    std::vector<int> a{1, 2, 3}, b{2}, out;\n    std::set_difference(a.begin(), a.end(), b.begin(), b.end(), std::back_inserter(out));\n    std::cout << out[0] << out[1];\n}\n",
        "13",
        "به پیش‌شرط‌های الگوریتم‌ها مانند مرتب‌بودن ورودی توجه کنید.",
        "cpp");

    add(894,
        "std::set_symmetric_difference",
        "در این درس «std::set_symmetric_difference» را بررسی می‌کنیم؛ الگوریتم‌های استاندارد عملیات رایج روی بازه‌ها را بدون نوشتن حلقه‌های تکراری انجام می‌دهند.",
        ["std::set_symmetric_difference: الگوریتم‌های مرتب‌سازی، جستجو، تغییر، عددی، مجموعه‌ای و heap در <algorithm> و <numeric> هستند.", "std::set_symmetric_difference: بیشتر الگوریتم‌ها با iterator یا range کار می‌کنند و قابل ترکیب‌اند.", "کاربرد عملی: قبل از نوشتن حلقه دستی، وجود الگوریتم استاندارد را بررسی کنید."],
        "#include <iostream>\n#include <vector>\n#include <algorithm>\n#include <iterator>\n\nint main() {\n    std::vector<int> a{1, 2}, b{2, 3}, out;\n    std::set_symmetric_difference(a.begin(), a.end(), b.begin(), b.end(), std::back_inserter(out));\n    std::cout << out[0] << out[1];\n}\n",
        "13",
        "به پیش‌شرط‌های الگوریتم‌ها مانند مرتب‌بودن ورودی توجه کنید.",
        "cpp");

    add(895,
        "Heap Algorithms",
        "در این درس «Heap Algorithms» را بررسی می‌کنیم؛ الگوریتم‌های استاندارد عملیات رایج روی بازه‌ها را بدون نوشتن حلقه‌های تکراری انجام می‌دهند.",
        ["Heap Algorithms: الگوریتم‌های مرتب‌سازی، جستجو، تغییر، عددی، مجموعه‌ای و heap در <algorithm> و <numeric> هستند.", "Heap Algorithms: بیشتر الگوریتم‌ها با iterator یا range کار می‌کنند و قابل ترکیب‌اند.", "کاربرد عملی: قبل از نوشتن حلقه دستی، وجود الگوریتم استاندارد را بررسی کنید."],
        "#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<int> v{3, 1, 2};\n    std::make_heap(v.begin(), v.end());\n    std::cout << v.front();\n}\n",
        "3",
        "به پیش‌شرط‌های الگوریتم‌ها مانند مرتب‌بودن ورودی توجه کنید.",
        "cpp");

    add(896,
        "std::make_heap",
        "در این درس «std::make_heap» را بررسی می‌کنیم؛ الگوریتم‌های استاندارد عملیات رایج روی بازه‌ها را بدون نوشتن حلقه‌های تکراری انجام می‌دهند.",
        ["std::make_heap: الگوریتم‌های مرتب‌سازی، جستجو، تغییر، عددی، مجموعه‌ای و heap در <algorithm> و <numeric> هستند.", "std::make_heap: بیشتر الگوریتم‌ها با iterator یا range کار می‌کنند و قابل ترکیب‌اند.", "کاربرد عملی: قبل از نوشتن حلقه دستی، وجود الگوریتم استاندارد را بررسی کنید."],
        "#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<int> v{1, 5, 3};\n    std::make_heap(v.begin(), v.end());\n    std::cout << v[0];\n}\n",
        "5",
        "به پیش‌شرط‌های الگوریتم‌ها مانند مرتب‌بودن ورودی توجه کنید.",
        "cpp");

    add(897,
        "std::push_heap",
        "در این درس «std::push_heap» را بررسی می‌کنیم؛ الگوریتم‌های استاندارد عملیات رایج روی بازه‌ها را بدون نوشتن حلقه‌های تکراری انجام می‌دهند.",
        ["std::push_heap: الگوریتم‌های مرتب‌سازی، جستجو، تغییر، عددی، مجموعه‌ای و heap در <algorithm> و <numeric> هستند.", "std::push_heap: بیشتر الگوریتم‌ها با iterator یا range کار می‌کنند و قابل ترکیب‌اند.", "کاربرد عملی: قبل از نوشتن حلقه دستی، وجود الگوریتم استاندارد را بررسی کنید."],
        "#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<int> v{2, 1};\n    std::make_heap(v.begin(), v.end());\n    v.push_back(7);\n    std::push_heap(v.begin(), v.end());\n    std::cout << v.front();\n}\n",
        "7",
        "به پیش‌شرط‌های الگوریتم‌ها مانند مرتب‌بودن ورودی توجه کنید.",
        "cpp");

    add(898,
        "std::pop_heap",
        "در این درس «std::pop_heap» را بررسی می‌کنیم؛ الگوریتم‌های استاندارد عملیات رایج روی بازه‌ها را بدون نوشتن حلقه‌های تکراری انجام می‌دهند.",
        ["std::pop_heap: الگوریتم‌های مرتب‌سازی، جستجو، تغییر، عددی، مجموعه‌ای و heap در <algorithm> و <numeric> هستند.", "std::pop_heap: بیشتر الگوریتم‌ها با iterator یا range کار می‌کنند و قابل ترکیب‌اند.", "کاربرد عملی: قبل از نوشتن حلقه دستی، وجود الگوریتم استاندارد را بررسی کنید."],
        "#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<int> v{4, 2, 3};\n    std::make_heap(v.begin(), v.end());\n    std::pop_heap(v.begin(), v.end());\n    std::cout << v.back();\n}\n",
        "4",
        "به پیش‌شرط‌های الگوریتم‌ها مانند مرتب‌بودن ورودی توجه کنید.",
        "cpp");

    add(899,
        "std::sort_heap",
        "در این درس «std::sort_heap» را بررسی می‌کنیم؛ الگوریتم‌های استاندارد عملیات رایج روی بازه‌ها را بدون نوشتن حلقه‌های تکراری انجام می‌دهند.",
        ["std::sort_heap: الگوریتم‌های مرتب‌سازی، جستجو، تغییر، عددی، مجموعه‌ای و heap در <algorithm> و <numeric> هستند.", "std::sort_heap: بیشتر الگوریتم‌ها با iterator یا range کار می‌کنند و قابل ترکیب‌اند.", "کاربرد عملی: قبل از نوشتن حلقه دستی، وجود الگوریتم استاندارد را بررسی کنید."],
        "#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<int> v{3, 1, 2};\n    std::make_heap(v.begin(), v.end());\n    std::sort_heap(v.begin(), v.end());\n    std::cout << v[0] << v[2];\n}\n",
        "13",
        "به پیش‌شرط‌های الگوریتم‌ها مانند مرتب‌بودن ورودی توجه کنید.",
        "cpp");

})();
