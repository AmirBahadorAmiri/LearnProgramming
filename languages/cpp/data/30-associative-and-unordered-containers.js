(function () {
    const add = cppGroup("30. Associative and Unordered Containers");

    add(808,
        "Associative Containers Overview",
        "در این درس «Associative Containers Overview» را بررسی می‌کنیم؛ کانتینرهای انجمنی و نامرتب داده‌ها را بر اساس کلید ذخیره و جستجو می‌کنند.",
        ["Associative Containers Overview: set/map درختی و unordered_set/unordered_map هش‌محور هستند.", "Associative Containers Overview: insert، emplace، find، extract و node handle امکان مدیریت گره‌ها را می‌دهند.", "کاربرد عملی: برای ترتیب مرتب set/map و برای دسترسی میانگین O(1) unordered containers را انتخاب کنید."],
        "#include <iostream>\n#include <set>\n\nint main() {\n    std::set<int> s{3, 1, 2};\nstd::cout << *s.begin();\n}\n",
        "1",
        "برای کلیدهای سفارشی، مقایسه‌گر یا تابع هش مناسب تعریف کنید.",
        "cpp");

    add(809,
        "std::set",
        "در این درس «std::set» را بررسی می‌کنیم؛ کانتینرهای انجمنی و نامرتب داده‌ها را بر اساس کلید ذخیره و جستجو می‌کنند.",
        ["std::set: set/map درختی و unordered_set/unordered_map هش‌محور هستند.", "std::set: insert، emplace، find، extract و node handle امکان مدیریت گره‌ها را می‌دهند.", "کاربرد عملی: برای ترتیب مرتب set/map و برای دسترسی میانگین O(1) unordered containers را انتخاب کنید."],
        "#include <iostream>\n#include <set>\n\nint main() {\n    std::set<int> s{3, 1, 2};\ns.insert(4);\nstd::cout << s.size();\n}\n",
        "4",
        "برای کلیدهای سفارشی، مقایسه‌گر یا تابع هش مناسب تعریف کنید.",
        "cpp");

    add(810,
        "std::multiset",
        "در این درس «std::multiset» را بررسی می‌کنیم؛ کانتینرهای انجمنی و نامرتب داده‌ها را بر اساس کلید ذخیره و جستجو می‌کنند.",
        ["std::multiset: set/map درختی و unordered_set/unordered_map هش‌محور هستند.", "std::multiset: insert، emplace، find، extract و node handle امکان مدیریت گره‌ها را می‌دهند.", "کاربرد عملی: برای ترتیب مرتب set/map و برای دسترسی میانگین O(1) unordered containers را انتخاب کنید."],
        "#include <iostream>\n#include <set>\n\nint main() {\n    std::multiset<int> m{1, 1, 2};\nstd::cout << m.count(1);\n}\n",
        "2",
        "برای کلیدهای سفارشی، مقایسه‌گر یا تابع هش مناسب تعریف کنید.",
        "cpp");

    add(811,
        "std::map",
        "در این درس «std::map» را بررسی می‌کنیم؛ کانتینرهای انجمنی و نامرتب داده‌ها را بر اساس کلید ذخیره و جستجو می‌کنند.",
        ["std::map: set/map درختی و unordered_set/unordered_map هش‌محور هستند.", "std::map: insert، emplace، find، extract و node handle امکان مدیریت گره‌ها را می‌دهند.", "کاربرد عملی: برای ترتیب مرتب set/map و برای دسترسی میانگین O(1) unordered containers را انتخاب کنید."],
        "#include <iostream>\n#include <map>\n#include <string>\n\nint main() {\n    std::map<std::string, int> m;\nm[\"a\"] = 1;\nstd::cout << m[\"a\"];\n}\n",
        "1",
        "برای کلیدهای سفارشی، مقایسه‌گر یا تابع هش مناسب تعریف کنید.",
        "cpp");

    add(812,
        "std::multimap",
        "در این درس «std::multimap» را بررسی می‌کنیم؛ کانتینرهای انجمنی و نامرتب داده‌ها را بر اساس کلید ذخیره و جستجو می‌کنند.",
        ["std::multimap: set/map درختی و unordered_set/unordered_map هش‌محور هستند.", "std::multimap: insert، emplace، find، extract و node handle امکان مدیریت گره‌ها را می‌دهند.", "کاربرد عملی: برای ترتیب مرتب set/map و برای دسترسی میانگین O(1) unordered containers را انتخاب کنید."],
        "#include <iostream>\n#include <map>\n#include <string>\n\nint main() {\n    std::multimap<std::string, int> m;\nm.insert({\"a\", 1});\nm.insert({\"a\", 2});\nstd::cout << m.count(\"a\");\n}\n",
        "2",
        "برای کلیدهای سفارشی، مقایسه‌گر یا تابع هش مناسب تعریف کنید.",
        "cpp");

    add(813,
        "std::unordered_set",
        "در این درس «std::unordered_set» را بررسی می‌کنیم؛ کانتینرهای انجمنی و نامرتب داده‌ها را بر اساس کلید ذخیره و جستجو می‌کنند.",
        ["std::unordered_set: set/map درختی و unordered_set/unordered_map هش‌محور هستند.", "std::unordered_set: insert، emplace، find، extract و node handle امکان مدیریت گره‌ها را می‌دهند.", "کاربرد عملی: برای ترتیب مرتب set/map و برای دسترسی میانگین O(1) unordered containers را انتخاب کنید."],
        "#include <iostream>\n#include <unordered_set>\n\nint main() {\n    std::unordered_set<int> s{1, 2, 3};\nstd::cout << s.count(2);\n}\n",
        "1",
        "برای کلیدهای سفارشی، مقایسه‌گر یا تابع هش مناسب تعریف کنید.",
        "cpp");

    add(814,
        "std::unordered_multiset",
        "در این درس «std::unordered_multiset» را بررسی می‌کنیم؛ کانتینرهای انجمنی و نامرتب داده‌ها را بر اساس کلید ذخیره و جستجو می‌کنند.",
        ["std::unordered_multiset: set/map درختی و unordered_set/unordered_map هش‌محور هستند.", "std::unordered_multiset: insert، emplace، find، extract و node handle امکان مدیریت گره‌ها را می‌دهند.", "کاربرد عملی: برای ترتیب مرتب set/map و برای دسترسی میانگین O(1) unordered containers را انتخاب کنید."],
        "#include <iostream>\n#include <unordered_set>\n\nint main() {\n    std::unordered_multiset<int> s{1, 1, 2};\nstd::cout << s.count(1);\n}\n",
        "2",
        "برای کلیدهای سفارشی، مقایسه‌گر یا تابع هش مناسب تعریف کنید.",
        "cpp");

    add(815,
        "std::unordered_map",
        "در این درس «std::unordered_map» را بررسی می‌کنیم؛ کانتینرهای انجمنی و نامرتب داده‌ها را بر اساس کلید ذخیره و جستجو می‌کنند.",
        ["std::unordered_map: set/map درختی و unordered_set/unordered_map هش‌محور هستند.", "std::unordered_map: insert، emplace، find، extract و node handle امکان مدیریت گره‌ها را می‌دهند.", "کاربرد عملی: برای ترتیب مرتب set/map و برای دسترسی میانگین O(1) unordered containers را انتخاب کنید."],
        "#include <iostream>\n#include <unordered_map>\n#include <string>\n\nint main() {\n    std::unordered_map<std::string, int> m;\nm[\"x\"] = 5;\nstd::cout << m.at(\"x\");\n}\n",
        "5",
        "برای کلیدهای سفارشی، مقایسه‌گر یا تابع هش مناسب تعریف کنید.",
        "cpp");

    add(816,
        "std::unordered_multimap",
        "در این درس «std::unordered_multimap» را بررسی می‌کنیم؛ کانتینرهای انجمنی و نامرتب داده‌ها را بر اساس کلید ذخیره و جستجو می‌کنند.",
        ["std::unordered_multimap: set/map درختی و unordered_set/unordered_map هش‌محور هستند.", "std::unordered_multimap: insert، emplace، find، extract و node handle امکان مدیریت گره‌ها را می‌دهند.", "کاربرد عملی: برای ترتیب مرتب set/map و برای دسترسی میانگین O(1) unordered containers را انتخاب کنید."],
        "#include <iostream>\n#include <unordered_map>\n#include <string>\n\nint main() {\n    std::unordered_multimap<std::string, int> m;\nm.insert({\"k\", 1});\nm.insert({\"k\", 2});\nstd::cout << m.count(\"k\");\n}\n",
        "2",
        "برای کلیدهای سفارشی، مقایسه‌گر یا تابع هش مناسب تعریف کنید.",
        "cpp");

    add(817,
        "Key-Value Pairs",
        "در این درس «Key-Value Pairs» را بررسی می‌کنیم؛ کانتینرهای انجمنی و نامرتب داده‌ها را بر اساس کلید ذخیره و جستجو می‌کنند.",
        ["Key-Value Pairs: set/map درختی و unordered_set/unordered_map هش‌محور هستند.", "Key-Value Pairs: insert، emplace، find، extract و node handle امکان مدیریت گره‌ها را می‌دهند.", "کاربرد عملی: برای ترتیب مرتب set/map و برای دسترسی میانگین O(1) unordered containers را انتخاب کنید."],
        "#include <iostream>\n#include <utility>\n#include <string>\n\nint main() {\n    std::pair<std::string, int> p{\"age\", 20};\nstd::cout << p.first << \"=\" << p.second;\n}\n",
        "age=20",
        "برای کلیدهای سفارشی، مقایسه‌گر یا تابع هش مناسب تعریف کنید.",
        "cpp");

    add(818,
        "std::pair",
        "در این درس «std::pair» را بررسی می‌کنیم؛ کانتینرهای انجمنی و نامرتب داده‌ها را بر اساس کلید ذخیره و جستجو می‌کنند.",
        ["std::pair: set/map درختی و unordered_set/unordered_map هش‌محور هستند.", "std::pair: insert، emplace، find، extract و node handle امکان مدیریت گره‌ها را می‌دهند.", "کاربرد عملی: برای ترتیب مرتب set/map و برای دسترسی میانگین O(1) unordered containers را انتخاب کنید."],
        "#include <iostream>\n#include <utility>\n\nint main() {\n    std::pair<int, int> p{3, 4};\nstd::cout << p.first + p.second;\n}\n",
        "7",
        "برای کلیدهای سفارشی، مقایسه‌گر یا تابع هش مناسب تعریف کنید.",
        "cpp");

    add(819,
        "std::make_pair",
        "در این درس «std::make_pair» را بررسی می‌کنیم؛ کانتینرهای انجمنی و نامرتب داده‌ها را بر اساس کلید ذخیره و جستجو می‌کنند.",
        ["std::make_pair: set/map درختی و unordered_set/unordered_map هش‌محور هستند.", "std::make_pair: insert، emplace، find، extract و node handle امکان مدیریت گره‌ها را می‌دهند.", "کاربرد عملی: برای ترتیب مرتب set/map و برای دسترسی میانگین O(1) unordered containers را انتخاب کنید."],
        "#include <iostream>\n#include <utility>\n\nint main() {\n    auto p = std::make_pair(2, 5);\nstd::cout << p.first * p.second;\n}\n",
        "10",
        "برای کلیدهای سفارشی، مقایسه‌گر یا تابع هش مناسب تعریف کنید.",
        "cpp");

    add(820,
        "Map Insertion",
        "در این درس «Map Insertion» را بررسی می‌کنیم؛ کانتینرهای انجمنی و نامرتب داده‌ها را بر اساس کلید ذخیره و جستجو می‌کنند.",
        ["Map Insertion: set/map درختی و unordered_set/unordered_map هش‌محور هستند.", "Map Insertion: insert، emplace، find، extract و node handle امکان مدیریت گره‌ها را می‌دهند.", "کاربرد عملی: برای ترتیب مرتب set/map و برای دسترسی میانگین O(1) unordered containers را انتخاب کنید."],
        "#include <iostream>\n#include <map>\n#include <string>\n\nint main() {\n    std::map<int, std::string> m;\nm.insert({1, \"one\"});\nstd::cout << m[1];\n}\n",
        "one",
        "برای کلیدهای سفارشی، مقایسه‌گر یا تابع هش مناسب تعریف کنید.",
        "cpp");

    add(821,
        "Map Lookup",
        "در این درس «Map Lookup» را بررسی می‌کنیم؛ کانتینرهای انجمنی و نامرتب داده‌ها را بر اساس کلید ذخیره و جستجو می‌کنند.",
        ["Map Lookup: set/map درختی و unordered_set/unordered_map هش‌محور هستند.", "Map Lookup: insert، emplace، find، extract و node handle امکان مدیریت گره‌ها را می‌دهند.", "کاربرد عملی: برای ترتیب مرتب set/map و برای دسترسی میانگین O(1) unordered containers را انتخاب کنید."],
        "#include <iostream>\n#include <map>\n\nint main() {\n    std::map<int, int> m{{1, 10}};\nauto it = m.find(1);\nstd::cout << (it != m.end() ? it->second : 0);\n}\n",
        "10",
        "برای کلیدهای سفارشی، مقایسه‌گر یا تابع هش مناسب تعریف کنید.",
        "cpp");

    add(822,
        "Map Element Access",
        "در این درس «Map Element Access» را بررسی می‌کنیم؛ کانتینرهای انجمنی و نامرتب داده‌ها را بر اساس کلید ذخیره و جستجو می‌کنند.",
        ["Map Element Access: set/map درختی و unordered_set/unordered_map هش‌محور هستند.", "Map Element Access: insert، emplace، find، extract و node handle امکان مدیریت گره‌ها را می‌دهند.", "کاربرد عملی: برای ترتیب مرتب set/map و برای دسترسی میانگین O(1) unordered containers را انتخاب کنید."],
        "#include <iostream>\n#include <map>\n\nint main() {\n    std::map<int, int> m{{1, 5}};\nstd::cout << m.at(1);\n}\n",
        "5",
        "برای کلیدهای سفارشی، مقایسه‌گر یا تابع هش مناسب تعریف کنید.",
        "cpp");

    add(823,
        "insert() and emplace()",
        "در این درس «insert() and emplace()» را بررسی می‌کنیم؛ کانتینرهای انجمنی و نامرتب داده‌ها را بر اساس کلید ذخیره و جستجو می‌کنند.",
        ["insert() and emplace(): set/map درختی و unordered_set/unordered_map هش‌محور هستند.", "insert() and emplace(): insert، emplace، find، extract و node handle امکان مدیریت گره‌ها را می‌دهند.", "کاربرد عملی: برای ترتیب مرتب set/map و برای دسترسی میانگین O(1) unordered containers را انتخاب کنید."],
        "#include <iostream>\n#include <map>\n\nint main() {\n    std::map<int, int> m;\nm.emplace(1, 2);\nstd::cout << m[1];\n}\n",
        "2",
        "برای کلیدهای سفارشی، مقایسه‌گر یا تابع هش مناسب تعریف کنید.",
        "cpp");

    add(824,
        "insert_or_assign()",
        "در این درس «insert_or_assign()» را بررسی می‌کنیم؛ کانتینرهای انجمنی و نامرتب داده‌ها را بر اساس کلید ذخیره و جستجو می‌کنند.",
        ["insert_or_assign(): set/map درختی و unordered_set/unordered_map هش‌محور هستند.", "insert_or_assign(): insert، emplace، find، extract و node handle امکان مدیریت گره‌ها را می‌دهند.", "کاربرد عملی: برای ترتیب مرتب set/map و برای دسترسی میانگین O(1) unordered containers را انتخاب کنید."],
        "#include <iostream>\n#include <map>\n\nint main() {\n    std::map<int, int> m;\nm.insert_or_assign(1, 5);\nm.insert_or_assign(1, 9);\nstd::cout << m[1];\n}\n",
        "9",
        "برای کلیدهای سفارشی، مقایسه‌گر یا تابع هش مناسب تعریف کنید.",
        "cpp");

    add(825,
        "try_emplace()",
        "در این درس «try_emplace()» را بررسی می‌کنیم؛ کانتینرهای انجمنی و نامرتب داده‌ها را بر اساس کلید ذخیره و جستجو می‌کنند.",
        ["try_emplace(): set/map درختی و unordered_set/unordered_map هش‌محور هستند.", "try_emplace(): insert، emplace، find، extract و node handle امکان مدیریت گره‌ها را می‌دهند.", "کاربرد عملی: برای ترتیب مرتب set/map و برای دسترسی میانگین O(1) unordered containers را انتخاب کنید."],
        "#include <iostream>\n#include <map>\n\nint main() {\n    std::map<int, int> m;\nm.try_emplace(1, 7);\nm.try_emplace(1, 9);\nstd::cout << m[1];\n}\n",
        "7",
        "برای کلیدهای سفارشی، مقایسه‌گر یا تابع هش مناسب تعریف کنید.",
        "cpp");

    add(826,
        "find() and contains()",
        "در این درس «find() and contains()» را بررسی می‌کنیم؛ کانتینرهای انجمنی و نامرتب داده‌ها را بر اساس کلید ذخیره و جستجو می‌کنند.",
        ["find() and contains(): set/map درختی و unordered_set/unordered_map هش‌محور هستند.", "find() and contains(): insert، emplace، find، extract و node handle امکان مدیریت گره‌ها را می‌دهند.", "کاربرد عملی: برای ترتیب مرتب set/map و برای دسترسی میانگین O(1) unordered containers را انتخاب کنید."],
        "#include <iostream>\n#include <set>\n\nint main() {\n    std::set<int> s{1, 2};\nstd::cout << s.contains(2);\n}\n",
        "1",
        "برای کلیدهای سفارشی، مقایسه‌گر یا تابع هش مناسب تعریف کنید.",
        "cpp");

    add(827,
        "erase() and extract()",
        "در این درس «erase() and extract()» را بررسی می‌کنیم؛ کانتینرهای انجمنی و نامرتب داده‌ها را بر اساس کلید ذخیره و جستجو می‌کنند.",
        ["erase() and extract(): set/map درختی و unordered_set/unordered_map هش‌محور هستند.", "erase() and extract(): insert، emplace، find، extract و node handle امکان مدیریت گره‌ها را می‌دهند.", "کاربرد عملی: برای ترتیب مرتب set/map و برای دسترسی میانگین O(1) unordered containers را انتخاب کنید."],
        "#include <iostream>\n#include <set>\n\nint main() {\n    std::set<int> s{1, 2, 3};\nauto node = s.extract(2);\nstd::cout << node.value();\n}\n",
        "2",
        "برای کلیدهای سفارشی، مقایسه‌گر یا تابع هش مناسب تعریف کنید.",
        "cpp");

    add(828,
        "Node Handles",
        "در این درس «Node Handles» را بررسی می‌کنیم؛ کانتینرهای انجمنی و نامرتب داده‌ها را بر اساس کلید ذخیره و جستجو می‌کنند.",
        ["Node Handles: set/map درختی و unordered_set/unordered_map هش‌محور هستند.", "Node Handles: insert، emplace، find، extract و node handle امکان مدیریت گره‌ها را می‌دهند.", "کاربرد عملی: برای ترتیب مرتب set/map و برای دسترسی میانگین O(1) unordered containers را انتخاب کنید."],
        "#include <iostream>\n#include <map>\n\nint main() {\n    std::map<int, int> m{{1, 4}};\nauto node = m.extract(1);\nstd::cout << node.key() << \" \" << node.mapped();\n}\n",
        "1 4",
        "برای کلیدهای سفارشی، مقایسه‌گر یا تابع هش مناسب تعریف کنید.",
        "cpp");

    add(829,
        "Custom Comparators",
        "در این درس «Custom Comparators» را بررسی می‌کنیم؛ کانتینرهای انجمنی و نامرتب داده‌ها را بر اساس کلید ذخیره و جستجو می‌کنند.",
        ["Custom Comparators: set/map درختی و unordered_set/unordered_map هش‌محور هستند.", "Custom Comparators: insert، emplace، find، extract و node handle امکان مدیریت گره‌ها را می‌دهند.", "کاربرد عملی: برای ترتیب مرتب set/map و برای دسترسی میانگین O(1) unordered containers را انتخاب کنید."],
        "#include <iostream>\n#include <set>\n\nint main() {\n    auto cmp = [](int a, int b) { return a > b; };\nstd::set<int, decltype(cmp)> s(cmp);\ns.insert(1); s.insert(3);\nstd::cout << *s.begin();\n}\n",
        "3",
        "برای کلیدهای سفارشی، مقایسه‌گر یا تابع هش مناسب تعریف کنید.",
        "cpp");

    add(830,
        "Hash Functions",
        "در این درس «Hash Functions» را بررسی می‌کنیم؛ کانتینرهای انجمنی و نامرتب داده‌ها را بر اساس کلید ذخیره و جستجو می‌کنند.",
        ["Hash Functions: set/map درختی و unordered_set/unordered_map هش‌محور هستند.", "Hash Functions: insert، emplace، find، extract و node handle امکان مدیریت گره‌ها را می‌دهند.", "کاربرد عملی: برای ترتیب مرتب set/map و برای دسترسی میانگین O(1) unordered containers را انتخاب کنید."],
        "#include <iostream>\n#include <functional>\n\nint main() {\n    std::hash<int> h;\nstd::cout << (h(5) == h(5));\n}\n",
        "1",
        "برای کلیدهای سفارشی، مقایسه‌گر یا تابع هش مناسب تعریف کنید.",
        "cpp");

    add(831,
        "Collision Resolution",
        "در این درس «Collision Resolution» را بررسی می‌کنیم؛ کانتینرهای انجمنی و نامرتب داده‌ها را بر اساس کلید ذخیره و جستجو می‌کنند.",
        ["Collision Resolution: set/map درختی و unordered_set/unordered_map هش‌محور هستند.", "Collision Resolution: insert، emplace، find، extract و node handle امکان مدیریت گره‌ها را می‌دهند.", "کاربرد عملی: برای ترتیب مرتب set/map و برای دسترسی میانگین O(1) unordered containers را انتخاب کنید."],
        "#include <iostream>\n#include <unordered_set>\n\nint main() {\n    std::unordered_set<int> s{1, 2, 3};\ns.insert(2);\nstd::cout << s.size();\n}\n",
        "3",
        "برای کلیدهای سفارشی، مقایسه‌گر یا تابع هش مناسب تعریف کنید.",
        "cpp");

    add(832,
        "Load Factor",
        "در این درس «Load Factor» را بررسی می‌کنیم؛ کانتینرهای انجمنی و نامرتب داده‌ها را بر اساس کلید ذخیره و جستجو می‌کنند.",
        ["Load Factor: set/map درختی و unordered_set/unordered_map هش‌محور هستند.", "Load Factor: insert، emplace، find، extract و node handle امکان مدیریت گره‌ها را می‌دهند.", "کاربرد عملی: برای ترتیب مرتب set/map و برای دسترسی میانگین O(1) unordered containers را انتخاب کنید."],
        "#include <iostream>\n#include <unordered_set>\n\nint main() {\n    std::unordered_set<int> s;\nstd::cout << s.load_factor() >= 0;\n}\n",
        "1",
        "برای کلیدهای سفارشی، مقایسه‌گر یا تابع هش مناسب تعریف کنید.",
        "cpp");

    add(833,
        "Rehashing",
        "در این درس «Rehashing» را بررسی می‌کنیم؛ کانتینرهای انجمنی و نامرتب داده‌ها را بر اساس کلید ذخیره و جستجو می‌کنند.",
        ["Rehashing: set/map درختی و unordered_set/unordered_map هش‌محور هستند.", "Rehashing: insert، emplace، find، extract و node handle امکان مدیریت گره‌ها را می‌دهند.", "کاربرد عملی: برای ترتیب مرتب set/map و برای دسترسی میانگین O(1) unordered containers را انتخاب کنید."],
        "#include <iostream>\n#include <unordered_set>\n\nint main() {\n    std::unordered_set<int> s;\ns.rehash(32);\nstd::cout << (s.bucket_count() >= 32);\n}\n",
        "1",
        "برای کلیدهای سفارشی، مقایسه‌گر یا تابع هش مناسب تعریف کنید.",
        "cpp");

    add(834,
        "Ordered vs Unordered Containers",
        "در این درس «Ordered vs Unordered Containers» را بررسی می‌کنیم؛ کانتینرهای انجمنی و نامرتب داده‌ها را بر اساس کلید ذخیره و جستجو می‌کنند.",
        ["Ordered vs Unordered Containers: set/map درختی و unordered_set/unordered_map هش‌محور هستند.", "Ordered vs Unordered Containers: insert، emplace، find، extract و node handle امکان مدیریت گره‌ها را می‌دهند.", "کاربرد عملی: برای ترتیب مرتب set/map و برای دسترسی میانگین O(1) unordered containers را انتخاب کنید."],
        "#include <iostream>\n#include <set>\n#include <unordered_set>\n\nint main() {\n    std::set<int> ordered{2, 1};\nstd::unordered_set<int> hashed{2, 1};\nstd::cout << *ordered.begin() << \" \" << hashed.size();\n}\n",
        "1 2",
        "برای کلیدهای سفارشی، مقایسه‌گر یا تابع هش مناسب تعریف کنید.",
        "cpp");

    add(835,
        "Associative Container Performance",
        "در این درس «Associative Container Performance» را بررسی می‌کنیم؛ کانتینرهای انجمنی و نامرتب داده‌ها را بر اساس کلید ذخیره و جستجو می‌کنند.",
        ["Associative Container Performance: set/map درختی و unordered_set/unordered_map هش‌محور هستند.", "Associative Container Performance: insert، emplace، find، extract و node handle امکان مدیریت گره‌ها را می‌دهند.", "کاربرد عملی: برای ترتیب مرتب set/map و برای دسترسی میانگین O(1) unordered containers را انتخاب کنید."],
        "#include <iostream>\n#include <map>\n\nint main() {\n    std::map<int, int> m{{1, 2}};\nstd::cout << m.find(1)->second;\n}\n",
        "2",
        "برای کلیدهای سفارشی، مقایسه‌گر یا تابع هش مناسب تعریف کنید.",
        "cpp");

    add(836,
        "Choosing an Associative Container",
        "در این درس «Choosing an Associative Container» را بررسی می‌کنیم؛ کانتینرهای انجمنی و نامرتب داده‌ها را بر اساس کلید ذخیره و جستجو می‌کنند.",
        ["Choosing an Associative Container: set/map درختی و unordered_set/unordered_map هش‌محور هستند.", "Choosing an Associative Container: insert، emplace، find، extract و node handle امکان مدیریت گره‌ها را می‌دهند.", "کاربرد عملی: برای ترتیب مرتب set/map و برای دسترسی میانگین O(1) unordered containers را انتخاب کنید."],
        "#include <iostream>\n#include <unordered_map>\n#include <string>\n\nint main() {\n    std::unordered_map<std::string, int> m;\nm[\"a\"] = 3;\nstd::cout << m[\"a\"];\n}\n",
        "3",
        "برای کلیدهای سفارشی، مقایسه‌گر یا تابع هش مناسب تعریف کنید.",
        "cpp");

})();
