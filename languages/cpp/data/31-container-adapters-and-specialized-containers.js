(function () {
    const add = cppGroup("31. Container Adapters and Specialized Containers");

    add(837,
        "Container Adapters",
        "در این درس «Container Adapters» را بررسی می‌کنیم؛ آداپتورها و کانتینرهای تخصصی رابط یا پیاده‌سازی خاص برای مسائل مشخص ارائه می‌دهند.",
        ["Container Adapters: stack، queue و priority_queue آداپتورهای کانتینری هستند و bitset/valarray عملیات خاص دارند.", "Container Adapters: containerهای جدیدتر مانند flat_map، span، mdspan و inplace_vector در استانداردهای اخیر آمده‌اند.", "کاربرد عملی: زیرساخت مناسب و پیوستگی داده را بر اساس نیاز الگوریتم انتخاب کنید."],
        "#include <iostream>\n#include <stack>\n\nint main() {\n    std::stack<int> s;\n    s.push(1); s.push(2);\n    std::cout << s.top();\n}\n",
        "2",
        "به پشتیبانی کامپایلر از کانتینرهای جدیدتر توجه کنید.",
        "cpp");

    add(838,
        "std::stack",
        "در این درس «std::stack» را بررسی می‌کنیم؛ آداپتورها و کانتینرهای تخصصی رابط یا پیاده‌سازی خاص برای مسائل مشخص ارائه می‌دهند.",
        ["std::stack: stack، queue و priority_queue آداپتورهای کانتینری هستند و bitset/valarray عملیات خاص دارند.", "std::stack: containerهای جدیدتر مانند flat_map، span، mdspan و inplace_vector در استانداردهای اخیر آمده‌اند.", "کاربرد عملی: زیرساخت مناسب و پیوستگی داده را بر اساس نیاز الگوریتم انتخاب کنید."],
        "#include <iostream>\n#include <stack>\n\nint main() {\n    std::stack<int> s;\n    s.push(4); s.push(7);\n    std::cout << s.top();\n}\n",
        "7",
        "به پشتیبانی کامپایلر از کانتینرهای جدیدتر توجه کنید.",
        "cpp");

    add(839,
        "Stack Operations",
        "در این درس «Stack Operations» را بررسی می‌کنیم؛ آداپتورها و کانتینرهای تخصصی رابط یا پیاده‌سازی خاص برای مسائل مشخص ارائه می‌دهند.",
        ["Stack Operations: stack، queue و priority_queue آداپتورهای کانتینری هستند و bitset/valarray عملیات خاص دارند.", "Stack Operations: containerهای جدیدتر مانند flat_map، span، mdspan و inplace_vector در استانداردهای اخیر آمده‌اند.", "کاربرد عملی: زیرساخت مناسب و پیوستگی داده را بر اساس نیاز الگوریتم انتخاب کنید."],
        "#include <iostream>\n#include <stack>\n\nint main() {\n    std::stack<int> s;\n    s.push(1); s.push(2); s.pop();\n    std::cout << s.size() << \" \" << s.top();\n}\n",
        "1 1",
        "به پشتیبانی کامپایلر از کانتینرهای جدیدتر توجه کنید.",
        "cpp");

    add(840,
        "std::queue",
        "در این درس «std::queue» را بررسی می‌کنیم؛ آداپتورها و کانتینرهای تخصصی رابط یا پیاده‌سازی خاص برای مسائل مشخص ارائه می‌دهند.",
        ["std::queue: stack، queue و priority_queue آداپتورهای کانتینری هستند و bitset/valarray عملیات خاص دارند.", "std::queue: containerهای جدیدتر مانند flat_map، span، mdspan و inplace_vector در استانداردهای اخیر آمده‌اند.", "کاربرد عملی: زیرساخت مناسب و پیوستگی داده را بر اساس نیاز الگوریتم انتخاب کنید."],
        "#include <iostream>\n#include <queue>\n\nint main() {\n    std::queue<int> q;\n    q.push(3); q.push(5);\n    std::cout << q.front();\n}\n",
        "3",
        "به پشتیبانی کامپایلر از کانتینرهای جدیدتر توجه کنید.",
        "cpp");

    add(841,
        "Queue Operations",
        "در این درس «Queue Operations» را بررسی می‌کنیم؛ آداپتورها و کانتینرهای تخصصی رابط یا پیاده‌سازی خاص برای مسائل مشخص ارائه می‌دهند.",
        ["Queue Operations: stack، queue و priority_queue آداپتورهای کانتینری هستند و bitset/valarray عملیات خاص دارند.", "Queue Operations: containerهای جدیدتر مانند flat_map، span، mdspan و inplace_vector در استانداردهای اخیر آمده‌اند.", "کاربرد عملی: زیرساخت مناسب و پیوستگی داده را بر اساس نیاز الگوریتم انتخاب کنید."],
        "#include <iostream>\n#include <queue>\n\nint main() {\n    std::queue<int> q;\n    q.push(1); q.push(2); q.pop();\n    std::cout << q.front() << \" \" << q.size();\n}\n",
        "2 1",
        "به پشتیبانی کامپایلر از کانتینرهای جدیدتر توجه کنید.",
        "cpp");

    add(842,
        "std::priority_queue",
        "در این درس «std::priority_queue» را بررسی می‌کنیم؛ آداپتورها و کانتینرهای تخصصی رابط یا پیاده‌سازی خاص برای مسائل مشخص ارائه می‌دهند.",
        ["std::priority_queue: stack، queue و priority_queue آداپتورهای کانتینری هستند و bitset/valarray عملیات خاص دارند.", "std::priority_queue: containerهای جدیدتر مانند flat_map، span، mdspan و inplace_vector در استانداردهای اخیر آمده‌اند.", "کاربرد عملی: زیرساخت مناسب و پیوستگی داده را بر اساس نیاز الگوریتم انتخاب کنید."],
        "#include <iostream>\n#include <queue>\n\nint main() {\n    std::priority_queue<int> pq;\n    pq.push(4); pq.push(9); pq.push(2);\n    std::cout << pq.top();\n}\n",
        "9",
        "به پشتیبانی کامپایلر از کانتینرهای جدیدتر توجه کنید.",
        "cpp");

    add(843,
        "Priority Queue Operations",
        "در این درس «Priority Queue Operations» را بررسی می‌کنیم؛ آداپتورها و کانتینرهای تخصصی رابط یا پیاده‌سازی خاص برای مسائل مشخص ارائه می‌دهند.",
        ["Priority Queue Operations: stack، queue و priority_queue آداپتورهای کانتینری هستند و bitset/valarray عملیات خاص دارند.", "Priority Queue Operations: containerهای جدیدتر مانند flat_map، span، mdspan و inplace_vector در استانداردهای اخیر آمده‌اند.", "کاربرد عملی: زیرساخت مناسب و پیوستگی داده را بر اساس نیاز الگوریتم انتخاب کنید."],
        "#include <iostream>\n#include <queue>\n\nint main() {\n    std::priority_queue<int> pq;\n    pq.push(5); pq.push(1); pq.pop();\n    std::cout << pq.top();\n}\n",
        "1",
        "به پشتیبانی کامپایلر از کانتینرهای جدیدتر توجه کنید.",
        "cpp");

    add(844,
        "std::bitset",
        "در این درس «std::bitset» را بررسی می‌کنیم؛ آداپتورها و کانتینرهای تخصصی رابط یا پیاده‌سازی خاص برای مسائل مشخص ارائه می‌دهند.",
        ["std::bitset: stack، queue و priority_queue آداپتورهای کانتینری هستند و bitset/valarray عملیات خاص دارند.", "std::bitset: containerهای جدیدتر مانند flat_map، span، mdspan و inplace_vector در استانداردهای اخیر آمده‌اند.", "کاربرد عملی: زیرساخت مناسب و پیوستگی داده را بر اساس نیاز الگوریتم انتخاب کنید."],
        "#include <iostream>\n#include <bitset>\n\nint main() {\n    std::bitset<4> bits(5);\n    std::cout << bits[0] << bits[2] << bits.count();\n}\n",
        "112",
        "به پشتیبانی کامپایلر از کانتینرهای جدیدتر توجه کنید.",
        "cpp");

    add(845,
        "std::valarray",
        "در این درس «std::valarray» را بررسی می‌کنیم؛ آداپتورها و کانتینرهای تخصصی رابط یا پیاده‌سازی خاص برای مسائل مشخص ارائه می‌دهند.",
        ["std::valarray: stack، queue و priority_queue آداپتورهای کانتینری هستند و bitset/valarray عملیات خاص دارند.", "std::valarray: containerهای جدیدتر مانند flat_map، span، mdspan و inplace_vector در استانداردهای اخیر آمده‌اند.", "کاربرد عملی: زیرساخت مناسب و پیوستگی داده را بر اساس نیاز الگوریتم انتخاب کنید."],
        "#include <iostream>\n#include <valarray>\n\nint main() {\n    std::valarray<int> v{1, 2, 3};\n    std::cout << (v + 2).sum();\n}\n",
        "12",
        "به پشتیبانی کامپایلر از کانتینرهای جدیدتر توجه کنید.",
        "cpp");

    add(846,
        "std::mdspan",
        "در این درس «std::mdspan» را بررسی می‌کنیم؛ آداپتورها و کانتینرهای تخصصی رابط یا پیاده‌سازی خاص برای مسائل مشخص ارائه می‌دهند.",
        ["std::mdspan: stack، queue و priority_queue آداپتورهای کانتینری هستند و bitset/valarray عملیات خاص دارند.", "std::mdspan: containerهای جدیدتر مانند flat_map، span، mdspan و inplace_vector در استانداردهای اخیر آمده‌اند.", "کاربرد عملی: زیرساخت مناسب و پیوستگی داده را بر اساس نیاز الگوریتم انتخاب کنید."],
        "#include <mdspan>\n#include <iostream>\n#include <vector>\nint main() {\n    std::vector<int> data{1, 2, 3, 4};\n    std::mdspan<int, std::extents<int, 2, 2>> view(data.data());\n    std::cout << view[1, 0];\n}\n",
        "3",
        "به پشتیبانی کامپایلر از کانتینرهای جدیدتر توجه کنید.",
        "cpp");

    add(847,
        "std::flat_map",
        "در این درس «std::flat_map» را بررسی می‌کنیم؛ آداپتورها و کانتینرهای تخصصی رابط یا پیاده‌سازی خاص برای مسائل مشخص ارائه می‌دهند.",
        ["std::flat_map: stack، queue و priority_queue آداپتورهای کانتینری هستند و bitset/valarray عملیات خاص دارند.", "std::flat_map: containerهای جدیدتر مانند flat_map، span، mdspan و inplace_vector در استانداردهای اخیر آمده‌اند.", "کاربرد عملی: زیرساخت مناسب و پیوستگی داده را بر اساس نیاز الگوریتم انتخاب کنید."],
        "#include <flat_map>\n#include <iostream>\nint main() {\n    std::flat_map<int, int> m{{1, 4}};\n    std::cout << m[1];\n}\n",
        "4",
        "به پشتیبانی کامپایلر از کانتینرهای جدیدتر توجه کنید.",
        "cpp");

    add(848,
        "std::flat_multimap",
        "در این درس «std::flat_multimap» را بررسی می‌کنیم؛ آداپتورها و کانتینرهای تخصصی رابط یا پیاده‌سازی خاص برای مسائل مشخص ارائه می‌دهند.",
        ["std::flat_multimap: stack، queue و priority_queue آداپتورهای کانتینری هستند و bitset/valarray عملیات خاص دارند.", "std::flat_multimap: containerهای جدیدتر مانند flat_map، span، mdspan و inplace_vector در استانداردهای اخیر آمده‌اند.", "کاربرد عملی: زیرساخت مناسب و پیوستگی داده را بر اساس نیاز الگوریتم انتخاب کنید."],
        "#include <flat_map>\n#include <iostream>\nint main() {\n    std::flat_multimap<int, int> m{{1, 4}, {1, 5}};\n    std::cout << m.count(1);\n}\n",
        "2",
        "به پشتیبانی کامپایلر از کانتینرهای جدیدتر توجه کنید.",
        "cpp");

    add(849,
        "std::flat_set",
        "در این درس «std::flat_set» را بررسی می‌کنیم؛ آداپتورها و کانتینرهای تخصصی رابط یا پیاده‌سازی خاص برای مسائل مشخص ارائه می‌دهند.",
        ["std::flat_set: stack، queue و priority_queue آداپتورهای کانتینری هستند و bitset/valarray عملیات خاص دارند.", "std::flat_set: containerهای جدیدتر مانند flat_map، span، mdspan و inplace_vector در استانداردهای اخیر آمده‌اند.", "کاربرد عملی: زیرساخت مناسب و پیوستگی داده را بر اساس نیاز الگوریتم انتخاب کنید."],
        "#include <flat_set>\n#include <iostream>\nint main() {\n    std::flat_set<int> s{3, 1, 2};\n    std::cout << *s.begin();\n}\n",
        "1",
        "به پشتیبانی کامپایلر از کانتینرهای جدیدتر توجه کنید.",
        "cpp");

    add(850,
        "std::flat_multiset",
        "در این درس «std::flat_multiset» را بررسی می‌کنیم؛ آداپتورها و کانتینرهای تخصصی رابط یا پیاده‌سازی خاص برای مسائل مشخص ارائه می‌دهند.",
        ["std::flat_multiset: stack، queue و priority_queue آداپتورهای کانتینری هستند و bitset/valarray عملیات خاص دارند.", "std::flat_multiset: containerهای جدیدتر مانند flat_map، span، mdspan و inplace_vector در استانداردهای اخیر آمده‌اند.", "کاربرد عملی: زیرساخت مناسب و پیوستگی داده را بر اساس نیاز الگوریتم انتخاب کنید."],
        "#include <flat_set>\n#include <iostream>\nint main() {\n    std::flat_multiset<int> s{1, 1, 2};\n    std::cout << s.count(1);\n}\n",
        "2",
        "به پشتیبانی کامپایلر از کانتینرهای جدیدتر توجه کنید.",
        "cpp");

    add(851,
        "std::inplace_vector",
        "در این درس «std::inplace_vector» را بررسی می‌کنیم؛ آداپتورها و کانتینرهای تخصصی رابط یا پیاده‌سازی خاص برای مسائل مشخص ارائه می‌دهند.",
        ["std::inplace_vector: stack، queue و priority_queue آداپتورهای کانتینری هستند و bitset/valarray عملیات خاص دارند.", "std::inplace_vector: containerهای جدیدتر مانند flat_map، span، mdspan و inplace_vector در استانداردهای اخیر آمده‌اند.", "کاربرد عملی: زیرساخت مناسب و پیوستگی داده را بر اساس نیاز الگوریتم انتخاب کنید."],
        "#include <inplace_vector>\n#include <iostream>\nint main() {\n    std::inplace_vector<int, 4> v{1, 2, 3};\n    v.push_back(4);\n    std::cout << v.size();\n}\n",
        "4",
        "به پشتیبانی کامپایلر از کانتینرهای جدیدتر توجه کنید.",
        "cpp");

    add(852,
        "std::hive",
        "در این درس «std::hive» را بررسی می‌کنیم؛ آداپتورها و کانتینرهای تخصصی رابط یا پیاده‌سازی خاص برای مسائل مشخص ارائه می‌دهند.",
        ["std::hive: stack، queue و priority_queue آداپتورهای کانتینری هستند و bitset/valarray عملیات خاص دارند.", "std::hive: containerهای جدیدتر مانند flat_map، span، mdspan و inplace_vector در استانداردهای اخیر آمده‌اند.", "کاربرد عملی: زیرساخت مناسب و پیوستگی داده را بر اساس نیاز الگوریتم انتخاب کنید."],
        "#include <hive>\n#include <iostream>\nint main() {\n    std::hive<int> h{1, 2, 3};\n    std::cout << h.size();\n}\n",
        "3",
        "به پشتیبانی کامپایلر از کانتینرهای جدیدتر توجه کنید.",
        "cpp");

    add(853,
        "Container Adaptors and Underlying Containers",
        "در این درس «Container Adaptors and Underlying Containers» را بررسی می‌کنیم؛ آداپتورها و کانتینرهای تخصصی رابط یا پیاده‌سازی خاص برای مسائل مشخص ارائه می‌دهند.",
        ["Container Adaptors and Underlying Containers: stack، queue و priority_queue آداپتورهای کانتینری هستند و bitset/valarray عملیات خاص دارند.", "Container Adaptors and Underlying Containers: containerهای جدیدتر مانند flat_map، span، mdspan و inplace_vector در استانداردهای اخیر آمده‌اند.", "کاربرد عملی: زیرساخت مناسب و پیوستگی داده را بر اساس نیاز الگوریتم انتخاب کنید."],
        "#include <iostream>\n#include <stack>\n#include <vector>\n\nint main() {\n    std::stack<int, std::vector<int>> s;\n    s.push(3); s.push(6);\n    std::cout << s.top();\n}\n",
        "6",
        "به پشتیبانی کامپایلر از کانتینرهای جدیدتر توجه کنید.",
        "cpp");

    add(854,
        "Choosing Specialized Containers",
        "در این درس «Choosing Specialized Containers» را بررسی می‌کنیم؛ آداپتورها و کانتینرهای تخصصی رابط یا پیاده‌سازی خاص برای مسائل مشخص ارائه می‌دهند.",
        ["Choosing Specialized Containers: stack، queue و priority_queue آداپتورهای کانتینری هستند و bitset/valarray عملیات خاص دارند.", "Choosing Specialized Containers: containerهای جدیدتر مانند flat_map، span، mdspan و inplace_vector در استانداردهای اخیر آمده‌اند.", "کاربرد عملی: زیرساخت مناسب و پیوستگی داده را بر اساس نیاز الگوریتم انتخاب کنید."],
        "#include <iostream>\n#include <queue>\n\nint main() {\n    std::priority_queue<int> pq;\n    pq.push(2); pq.push(8);\n    std::cout << pq.top();\n}\n",
        "8",
        "به پشتیبانی کامپایلر از کانتینرهای جدیدتر توجه کنید.",
        "cpp");

})();
