(function () {
    const add = cppGroup("29. Sequence Containers");

    add(781,
        "Sequence Containers Overview",
        "در این درس «Sequence Containers Overview» را بررسی می‌کنیم؛ کانتینرهای دنباله‌ای داده را به ترتیب نگه می‌دارند و انواع مختلفی برای کاربردهای متفاوت دارند.",
        ["Sequence Containers Overview: array و vector دسترسی پیوسته و تصادفی دارند؛ deque، list و forward_list ساختار گرهی دارند.", "Sequence Containers Overview: span و string_view نماهای سبک هستند و vector<bool> پیاده‌سازی خاصی دارد.", "کاربرد عملی: بر اساس الگوی دسترسی، درج/حذف و نیاز به پیوستگی حافظه کانتینر انتخاب کنید."],
        "#include <iostream>\n#include <vector>\n#include <deque>\n\nint main() {\n    std::vector<int> v{1, 2};\nstd::deque<int> d{3, 4};\nstd::cout << v[0] + d[1];\n}\n",
        "5",
        "در vector معمولاً reserve و emplace_back کارایی را بهبود می‌دهند.",
        "cpp");

    add(782,
        "std::array",
        "در این درس «std::array» را بررسی می‌کنیم؛ کانتینرهای دنباله‌ای داده را به ترتیب نگه می‌دارند و انواع مختلفی برای کاربردهای متفاوت دارند.",
        ["std::array: array و vector دسترسی پیوسته و تصادفی دارند؛ deque، list و forward_list ساختار گرهی دارند.", "std::array: span و string_view نماهای سبک هستند و vector<bool> پیاده‌سازی خاصی دارد.", "کاربرد عملی: بر اساس الگوی دسترسی، درج/حذف و نیاز به پیوستگی حافظه کانتینر انتخاب کنید."],
        "// Focus: std::array\n#include <iostream>\n#include <array>\n\nint main() {\n    std::array<int, 3> a{1, 2, 3};\n    std::cout << a[2];\n}\n",
        "3",
        "در vector معمولاً reserve و emplace_back کارایی را بهبود می‌دهند.",
        "cpp");

    add(783,
        "std::vector",
        "در این درس «std::vector» را بررسی می‌کنیم؛ کانتینرهای دنباله‌ای داده را به ترتیب نگه می‌دارند و انواع مختلفی برای کاربردهای متفاوت دارند.",
        ["std::vector: array و vector دسترسی پیوسته و تصادفی دارند؛ deque، list و forward_list ساختار گرهی دارند.", "std::vector: span و string_view نماهای سبک هستند و vector<bool> پیاده‌سازی خاصی دارد.", "کاربرد عملی: بر اساس الگوی دسترسی، درج/حذف و نیاز به پیوستگی حافظه کانتینر انتخاب کنید."],
        "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> v{1, 2, 3};\nstd::cout << v.size();\n}\n",
        "3",
        "در vector معمولاً reserve و emplace_back کارایی را بهبود می‌دهند.",
        "cpp");

    add(784,
        "Vector Declaration",
        "در این درس «Vector Declaration» را بررسی می‌کنیم؛ کانتینرهای دنباله‌ای داده را به ترتیب نگه می‌دارند و انواع مختلفی برای کاربردهای متفاوت دارند.",
        ["Vector Declaration: array و vector دسترسی پیوسته و تصادفی دارند؛ deque، list و forward_list ساختار گرهی دارند.", "Vector Declaration: span و string_view نماهای سبک هستند و vector<bool> پیاده‌سازی خاصی دارد.", "کاربرد عملی: بر اساس الگوی دسترسی، درج/حذف و نیاز به پیوستگی حافظه کانتینر انتخاب کنید."],
        "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> values;\nvalues.push_back(4);\nstd::cout << values[0];\n}\n",
        "4",
        "در vector معمولاً reserve و emplace_back کارایی را بهبود می‌دهند.",
        "cpp");

    add(785,
        "Vector Initialization",
        "در این درس «Vector Initialization» را بررسی می‌کنیم؛ کانتینرهای دنباله‌ای داده را به ترتیب نگه می‌دارند و انواع مختلفی برای کاربردهای متفاوت دارند.",
        ["Vector Initialization: array و vector دسترسی پیوسته و تصادفی دارند؛ deque، list و forward_list ساختار گرهی دارند.", "Vector Initialization: span و string_view نماهای سبک هستند و vector<bool> پیاده‌سازی خاصی دارد.", "کاربرد عملی: بر اساس الگوی دسترسی، درج/حذف و نیاز به پیوستگی حافظه کانتینر انتخاب کنید."],
        "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> v(3, 5);\nstd::cout << v[2];\n}\n",
        "5",
        "در vector معمولاً reserve و emplace_back کارایی را بهبود می‌دهند.",
        "cpp");

    add(786,
        "push_back()",
        "در این درس «push_back()» را بررسی می‌کنیم؛ کانتینرهای دنباله‌ای داده را به ترتیب نگه می‌دارند و انواع مختلفی برای کاربردهای متفاوت دارند.",
        ["push_back(): array و vector دسترسی پیوسته و تصادفی دارند؛ deque، list و forward_list ساختار گرهی دارند.", "push_back(): span و string_view نماهای سبک هستند و vector<bool> پیاده‌سازی خاصی دارد.", "کاربرد عملی: بر اساس الگوی دسترسی، درج/حذف و نیاز به پیوستگی حافظه کانتینر انتخاب کنید."],
        "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> v;\nv.push_back(1);\nv.push_back(2);\nstd::cout << v.back();\n}\n",
        "2",
        "در vector معمولاً reserve و emplace_back کارایی را بهبود می‌دهند.",
        "cpp");

    add(787,
        "emplace_back()",
        "در این درس «emplace_back()» را بررسی می‌کنیم؛ کانتینرهای دنباله‌ای داده را به ترتیب نگه می‌دارند و انواع مختلفی برای کاربردهای متفاوت دارند.",
        ["emplace_back(): array و vector دسترسی پیوسته و تصادفی دارند؛ deque، list و forward_list ساختار گرهی دارند.", "emplace_back(): span و string_view نماهای سبک هستند و vector<bool> پیاده‌سازی خاصی دارد.", "کاربرد عملی: بر اساس الگوی دسترسی، درج/حذف و نیاز به پیوستگی حافظه کانتینر انتخاب کنید."],
        "#include <iostream>\n#include <vector>\n#include <string>\n\nint main() {\n    std::vector<std::string> v;\nv.emplace_back(\"C++\");\nstd::cout << v[0];\n}\n",
        "C++",
        "در vector معمولاً reserve و emplace_back کارایی را بهبود می‌دهند.",
        "cpp");

    add(788,
        "pop_back()",
        "در این درس «pop_back()» را بررسی می‌کنیم؛ کانتینرهای دنباله‌ای داده را به ترتیب نگه می‌دارند و انواع مختلفی برای کاربردهای متفاوت دارند.",
        ["pop_back(): array و vector دسترسی پیوسته و تصادفی دارند؛ deque، list و forward_list ساختار گرهی دارند.", "pop_back(): span و string_view نماهای سبک هستند و vector<bool> پیاده‌سازی خاصی دارد.", "کاربرد عملی: بر اساس الگوی دسترسی، درج/حذف و نیاز به پیوستگی حافظه کانتینر انتخاب کنید."],
        "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> v{1, 2, 3};\nv.pop_back();\nstd::cout << v.size();\n}\n",
        "2",
        "در vector معمولاً reserve و emplace_back کارایی را بهبود می‌دهند.",
        "cpp");

    add(789,
        "insert()",
        "در این درس «insert()» را بررسی می‌کنیم؛ کانتینرهای دنباله‌ای داده را به ترتیب نگه می‌دارند و انواع مختلفی برای کاربردهای متفاوت دارند.",
        ["insert(): array و vector دسترسی پیوسته و تصادفی دارند؛ deque، list و forward_list ساختار گرهی دارند.", "insert(): span و string_view نماهای سبک هستند و vector<bool> پیاده‌سازی خاصی دارد.", "کاربرد عملی: بر اساس الگوی دسترسی، درج/حذف و نیاز به پیوستگی حافظه کانتینر انتخاب کنید."],
        "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> v{1, 3};\nv.insert(v.begin() + 1, 2);\nstd::cout << v[1];\n}\n",
        "2",
        "در vector معمولاً reserve و emplace_back کارایی را بهبود می‌دهند.",
        "cpp");

    add(790,
        "erase()",
        "در این درس «erase()» را بررسی می‌کنیم؛ کانتینرهای دنباله‌ای داده را به ترتیب نگه می‌دارند و انواع مختلفی برای کاربردهای متفاوت دارند.",
        ["erase(): array و vector دسترسی پیوسته و تصادفی دارند؛ deque، list و forward_list ساختار گرهی دارند.", "erase(): span و string_view نماهای سبک هستند و vector<bool> پیاده‌سازی خاصی دارد.", "کاربرد عملی: بر اساس الگوی دسترسی، درج/حذف و نیاز به پیوستگی حافظه کانتینر انتخاب کنید."],
        "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> v{1, 2, 3};\nv.erase(v.begin() + 1);\nstd::cout << v.size();\n}\n",
        "2",
        "در vector معمولاً reserve و emplace_back کارایی را بهبود می‌دهند.",
        "cpp");

    add(791,
        "resize()",
        "در این درس «resize()» را بررسی می‌کنیم؛ کانتینرهای دنباله‌ای داده را به ترتیب نگه می‌دارند و انواع مختلفی برای کاربردهای متفاوت دارند.",
        ["resize(): array و vector دسترسی پیوسته و تصادفی دارند؛ deque، list و forward_list ساختار گرهی دارند.", "resize(): span و string_view نماهای سبک هستند و vector<bool> پیاده‌سازی خاصی دارد.", "کاربرد عملی: بر اساس الگوی دسترسی، درج/حذف و نیاز به پیوستگی حافظه کانتینر انتخاب کنید."],
        "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> v{1};\nv.resize(3, 9);\nstd::cout << v[2];\n}\n",
        "9",
        "در vector معمولاً reserve و emplace_back کارایی را بهبود می‌دهند.",
        "cpp");

    add(792,
        "reserve()",
        "در این درس «reserve()» را بررسی می‌کنیم؛ کانتینرهای دنباله‌ای داده را به ترتیب نگه می‌دارند و انواع مختلفی برای کاربردهای متفاوت دارند.",
        ["reserve(): array و vector دسترسی پیوسته و تصادفی دارند؛ deque، list و forward_list ساختار گرهی دارند.", "reserve(): span و string_view نماهای سبک هستند و vector<bool> پیاده‌سازی خاصی دارد.", "کاربرد عملی: بر اساس الگوی دسترسی، درج/حذف و نیاز به پیوستگی حافظه کانتینر انتخاب کنید."],
        "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> v;\nv.reserve(10);\nv.push_back(1);\nstd::cout << v.capacity() >= 10;\n}\n",
        "1",
        "در vector معمولاً reserve و emplace_back کارایی را بهبود می‌دهند.",
        "cpp");

    add(793,
        "capacity()",
        "در این درس «capacity()» را بررسی می‌کنیم؛ کانتینرهای دنباله‌ای داده را به ترتیب نگه می‌دارند و انواع مختلفی برای کاربردهای متفاوت دارند.",
        ["capacity(): array و vector دسترسی پیوسته و تصادفی دارند؛ deque، list و forward_list ساختار گرهی دارند.", "capacity(): span و string_view نماهای سبک هستند و vector<bool> پیاده‌سازی خاصی دارد.", "کاربرد عملی: بر اساس الگوی دسترسی، درج/حذف و نیاز به پیوستگی حافظه کانتینر انتخاب کنید."],
        "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> v{1, 2, 3};\nstd::cout << (v.capacity() >= v.size());\n}\n",
        "1",
        "در vector معمولاً reserve و emplace_back کارایی را بهبود می‌دهند.",
        "cpp");

    add(794,
        "shrink_to_fit()",
        "در این درس «shrink_to_fit()» را بررسی می‌کنیم؛ کانتینرهای دنباله‌ای داده را به ترتیب نگه می‌دارند و انواع مختلفی برای کاربردهای متفاوت دارند.",
        ["shrink_to_fit(): array و vector دسترسی پیوسته و تصادفی دارند؛ deque، list و forward_list ساختار گرهی دارند.", "shrink_to_fit(): span و string_view نماهای سبک هستند و vector<bool> پیاده‌سازی خاصی دارد.", "کاربرد عملی: بر اساس الگوی دسترسی، درج/حذف و نیاز به پیوستگی حافظه کانتینر انتخاب کنید."],
        "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> v{1, 2, 3};\nv.shrink_to_fit();\nstd::cout << v.size();\n}\n",
        "3",
        "در vector معمولاً reserve و emplace_back کارایی را بهبود می‌دهند.",
        "cpp");

    add(795,
        "std::deque",
        "در این درس «std::deque» را بررسی می‌کنیم؛ کانتینرهای دنباله‌ای داده را به ترتیب نگه می‌دارند و انواع مختلفی برای کاربردهای متفاوت دارند.",
        ["std::deque: array و vector دسترسی پیوسته و تصادفی دارند؛ deque، list و forward_list ساختار گرهی دارند.", "std::deque: span و string_view نماهای سبک هستند و vector<bool> پیاده‌سازی خاصی دارد.", "کاربرد عملی: بر اساس الگوی دسترسی، درج/حذف و نیاز به پیوستگی حافظه کانتینر انتخاب کنید."],
        "#include <iostream>\n#include <deque>\n\nint main() {\n    std::deque<int> d{1, 2};\nd.push_front(0);\nstd::cout << d.front();\n}\n",
        "0",
        "در vector معمولاً reserve و emplace_back کارایی را بهبود می‌دهند.",
        "cpp");

    add(796,
        "std::list",
        "در این درس «std::list» را بررسی می‌کنیم؛ کانتینرهای دنباله‌ای داده را به ترتیب نگه می‌دارند و انواع مختلفی برای کاربردهای متفاوت دارند.",
        ["std::list: array و vector دسترسی پیوسته و تصادفی دارند؛ deque، list و forward_list ساختار گرهی دارند.", "std::list: span و string_view نماهای سبک هستند و vector<bool> پیاده‌سازی خاصی دارد.", "کاربرد عملی: بر اساس الگوی دسترسی، درج/حذف و نیاز به پیوستگی حافظه کانتینر انتخاب کنید."],
        "#include <iostream>\n#include <list>\n\nint main() {\n    std::list<int> l{1, 2};\nl.push_back(3);\nstd::cout << l.back();\n}\n",
        "3",
        "در vector معمولاً reserve و emplace_back کارایی را بهبود می‌دهند.",
        "cpp");

    add(797,
        "std::forward_list",
        "در این درس «std::forward_list» را بررسی می‌کنیم؛ کانتینرهای دنباله‌ای داده را به ترتیب نگه می‌دارند و انواع مختلفی برای کاربردهای متفاوت دارند.",
        ["std::forward_list: array و vector دسترسی پیوسته و تصادفی دارند؛ deque، list و forward_list ساختار گرهی دارند.", "std::forward_list: span و string_view نماهای سبک هستند و vector<bool> پیاده‌سازی خاصی دارد.", "کاربرد عملی: بر اساس الگوی دسترسی، درج/حذف و نیاز به پیوستگی حافظه کانتینر انتخاب کنید."],
        "#include <iostream>\n#include <forward_list>\n\nint main() {\n    std::forward_list<int> f{1, 2};\nf.push_front(0);\nstd::cout << f.front();\n}\n",
        "0",
        "در vector معمولاً reserve و emplace_back کارایی را بهبود می‌دهند.",
        "cpp");

    add(798,
        "std::span",
        "در این درس «std::span» را بررسی می‌کنیم؛ کانتینرهای دنباله‌ای داده را به ترتیب نگه می‌دارند و انواع مختلفی برای کاربردهای متفاوت دارند.",
        ["std::span: array و vector دسترسی پیوسته و تصادفی دارند؛ deque، list و forward_list ساختار گرهی دارند.", "std::span: span و string_view نماهای سبک هستند و vector<bool> پیاده‌سازی خاصی دارد.", "کاربرد عملی: بر اساس الگوی دسترسی، درج/حذف و نیاز به پیوستگی حافظه کانتینر انتخاب کنید."],
        "#include <iostream>\n#include <span>\n\nint main() {\n    int arr[3] = {1, 2, 3};\nstd::span<int> s(arr);\nstd::cout << s[1];\n}\n",
        "2",
        "در vector معمولاً reserve و emplace_back کارایی را بهبود می‌دهند.",
        "cpp");

    add(799,
        "std::string_view",
        "در این درس «std::string_view» را بررسی می‌کنیم؛ کانتینرهای دنباله‌ای داده را به ترتیب نگه می‌دارند و انواع مختلفی برای کاربردهای متفاوت دارند.",
        ["std::string_view: array و vector دسترسی پیوسته و تصادفی دارند؛ deque، list و forward_list ساختار گرهی دارند.", "std::string_view: span و string_view نماهای سبک هستند و vector<bool> پیاده‌سازی خاصی دارد.", "کاربرد عملی: بر اساس الگوی دسترسی، درج/حذف و نیاز به پیوستگی حافظه کانتینر انتخاب کنید."],
        "// Focus: std::string_view\n#include <iostream>\n#include <string>\n#include <string_view>\n\nint main() {\n    std::string_view view = \"readonly text\";\n    std::cout << view.substr(0, 8);\n}\n",
        "readonly",
        "در vector معمولاً reserve و emplace_back کارایی را بهبود می‌دهند.",
        "cpp");

    add(800,
        "std::basic_string",
        "در این درس «std::basic_string» را بررسی می‌کنیم؛ کانتینرهای دنباله‌ای داده را به ترتیب نگه می‌دارند و انواع مختلفی برای کاربردهای متفاوت دارند.",
        ["std::basic_string: array و vector دسترسی پیوسته و تصادفی دارند؛ deque، list و forward_list ساختار گرهی دارند.", "std::basic_string: span و string_view نماهای سبک هستند و vector<bool> پیاده‌سازی خاصی دارد.", "کاربرد عملی: بر اساس الگوی دسترسی، درج/حذف و نیاز به پیوستگی حافظه کانتینر انتخاب کنید."],
        "#include <iostream>\n#include <string>\n\nint main() {\n    std::basic_string<char> s = \"text\";\nstd::cout << s;\n}\n",
        "text",
        "در vector معمولاً reserve و emplace_back کارایی را بهبود می‌دهند.",
        "cpp");

    add(801,
        "std::vector<bool>",
        "در این درس «std::vector<bool>» را بررسی می‌کنیم؛ کانتینرهای دنباله‌ای داده را به ترتیب نگه می‌دارند و انواع مختلفی برای کاربردهای متفاوت دارند.",
        ["std::vector<bool>: array و vector دسترسی پیوسته و تصادفی دارند؛ deque، list و forward_list ساختار گرهی دارند.", "std::vector<bool>: span و string_view نماهای سبک هستند و vector<bool> پیاده‌سازی خاصی دارد.", "کاربرد عملی: بر اساس الگوی دسترسی، درج/حذف و نیاز به پیوستگی حافظه کانتینر انتخاب کنید."],
        "#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<bool> bits{true, false, true};\nstd::cout << std::count(bits.begin(), bits.end(), true);\n}\n",
        "2",
        "در vector معمولاً reserve و emplace_back کارایی را بهبود می‌دهند.",
        "cpp");

    add(802,
        "Sequence Container Iteration",
        "در این درس «Sequence Container Iteration» را بررسی می‌کنیم؛ کانتینرهای دنباله‌ای داده را به ترتیب نگه می‌دارند و انواع مختلفی برای کاربردهای متفاوت دارند.",
        ["Sequence Container Iteration: array و vector دسترسی پیوسته و تصادفی دارند؛ deque، list و forward_list ساختار گرهی دارند.", "Sequence Container Iteration: span و string_view نماهای سبک هستند و vector<bool> پیاده‌سازی خاصی دارد.", "کاربرد عملی: بر اساس الگوی دسترسی، درج/حذف و نیاز به پیوستگی حافظه کانتینر انتخاب کنید."],
        "#include <iostream>\n#include <list>\n\nint main() {\n    std::list<int> l{1, 2, 3};\nfor (int x : l) std::cout << x;\n}\n",
        "123",
        "در vector معمولاً reserve و emplace_back کارایی را بهبود می‌دهند.",
        "cpp");

    add(803,
        "Container Size and Capacity",
        "در این درس «Container Size and Capacity» را بررسی می‌کنیم؛ کانتینرهای دنباله‌ای داده را به ترتیب نگه می‌دارند و انواع مختلفی برای کاربردهای متفاوت دارند.",
        ["Container Size and Capacity: array و vector دسترسی پیوسته و تصادفی دارند؛ deque، list و forward_list ساختار گرهی دارند.", "Container Size and Capacity: span و string_view نماهای سبک هستند و vector<bool> پیاده‌سازی خاصی دارد.", "کاربرد عملی: بر اساس الگوی دسترسی، درج/حذف و نیاز به پیوستگی حافظه کانتینر انتخاب کنید."],
        "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> v{1, 2};\nstd::cout << v.size() << \" \" << (v.capacity() >= 2);\n}\n",
        "2 1",
        "در vector معمولاً reserve و emplace_back کارایی را بهبود می‌دهند.",
        "cpp");

    add(804,
        "Container Element Access",
        "در این درس «Container Element Access» را بررسی می‌کنیم؛ کانتینرهای دنباله‌ای داده را به ترتیب نگه می‌دارند و انواع مختلفی برای کاربردهای متفاوت دارند.",
        ["Container Element Access: array و vector دسترسی پیوسته و تصادفی دارند؛ deque، list و forward_list ساختار گرهی دارند.", "Container Element Access: span و string_view نماهای سبک هستند و vector<bool> پیاده‌سازی خاصی دارد.", "کاربرد عملی: بر اساس الگوی دسترسی، درج/حذف و نیاز به پیوستگی حافظه کانتینر انتخاب کنید."],
        "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> v{4, 5};\nstd::cout << v.at(0) << \" \" << v.back();\n}\n",
        "4 5",
        "در vector معمولاً reserve و emplace_back کارایی را بهبود می‌دهند.",
        "cpp");

    add(805,
        "Container Invalidation Rules",
        "در این درس «Container Invalidation Rules» را بررسی می‌کنیم؛ کانتینرهای دنباله‌ای داده را به ترتیب نگه می‌دارند و انواع مختلفی برای کاربردهای متفاوت دارند.",
        ["Container Invalidation Rules: array و vector دسترسی پیوسته و تصادفی دارند؛ deque، list و forward_list ساختار گرهی دارند.", "Container Invalidation Rules: span و string_view نماهای سبک هستند و vector<bool> پیاده‌سازی خاصی دارد.", "کاربرد عملی: بر اساس الگوی دسترسی، درج/حذف و نیاز به پیوستگی حافظه کانتینر انتخاب کنید."],
        "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> v{1, 2, 3};\nv.push_back(4);\nstd::cout << v.size();\n}\n",
        "4",
        "در vector معمولاً reserve و emplace_back کارایی را بهبود می‌دهند.",
        "cpp");

    add(806,
        "Choosing a Sequence Container",
        "در این درس «Choosing a Sequence Container» را بررسی می‌کنیم؛ کانتینرهای دنباله‌ای داده را به ترتیب نگه می‌دارند و انواع مختلفی برای کاربردهای متفاوت دارند.",
        ["Choosing a Sequence Container: array و vector دسترسی پیوسته و تصادفی دارند؛ deque، list و forward_list ساختار گرهی دارند.", "Choosing a Sequence Container: span و string_view نماهای سبک هستند و vector<bool> پیاده‌سازی خاصی دارد.", "کاربرد عملی: بر اساس الگوی دسترسی، درج/حذف و نیاز به پیوستگی حافظه کانتینر انتخاب کنید."],
        "// Focus: Choosing a Sequence Container\n#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> v{1, 2, 3};\nstd::cout << v[1];\n}\n",
        "2",
        "در vector معمولاً reserve و emplace_back کارایی را بهبود می‌دهند.",
        "cpp");

    add(807,
        "Sequence Container Performance",
        "در این درس «Sequence Container Performance» را بررسی می‌کنیم؛ کانتینرهای دنباله‌ای داده را به ترتیب نگه می‌دارند و انواع مختلفی برای کاربردهای متفاوت دارند.",
        ["Sequence Container Performance: array و vector دسترسی پیوسته و تصادفی دارند؛ deque، list و forward_list ساختار گرهی دارند.", "Sequence Container Performance: span و string_view نماهای سبک هستند و vector<bool> پیاده‌سازی خاصی دارد.", "کاربرد عملی: بر اساس الگوی دسترسی، درج/حذف و نیاز به پیوستگی حافظه کانتینر انتخاب کنید."],
        "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> v;\nv.reserve(100);\nv.push_back(1);\nstd::cout << v.size();\n}\n",
        "1",
        "در vector معمولاً reserve و emplace_back کارایی را بهبود می‌دهند.",
        "cpp");

})();
