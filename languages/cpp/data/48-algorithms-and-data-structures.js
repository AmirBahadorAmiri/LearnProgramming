(function () {
    const add = cppGroup("48. Algorithms and Data Structures");

    add(1342,
        "Problem Solving with C++",
        "در این درس «Problem Solving with C++» را بررسی می‌کنیم؛ الگوریتم‌ها و ساختمان‌های داده پایهٔ حل مسئلهٔ کارآمد در C++ هستند.",
        ["Problem Solving with C++: تحلیل پیچیدگی، جستجو، مرتب‌سازی، بازگشت، برنامه‌ریزی پویا و گراف‌ها مباحث اصلی‌اند.", "Problem Solving with C++: پشته، صف، لیست پیوندی، درخت، heap، جدول هش و ساختارهای پیشرفته پیاده‌سازی می‌شوند.", "کاربرد عملی: ابتدا مسئله را دقیق تحلیل کنید و سپس ساختمان داده و الگوریتم مناسب را انتخاب نمایید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Break problems into inputs, outputs, constraints, and testable steps.\";\n}\n",
        "Break problems into inputs, outputs, constraints, and testable steps.",
        "پیاده‌سازی را با تست‌های لبه‌ای و تحلیل پیچیدگی همراه کنید.",
        "cpp");

    add(1343,
        "Algorithm Design",
        "در این درس «Algorithm Design» را بررسی می‌کنیم؛ الگوریتم‌ها و ساختمان‌های داده پایهٔ حل مسئلهٔ کارآمد در C++ هستند.",
        ["Algorithm Design: تحلیل پیچیدگی، جستجو، مرتب‌سازی، بازگشت، برنامه‌ریزی پویا و گراف‌ها مباحث اصلی‌اند.", "Algorithm Design: پشته، صف، لیست پیوندی، درخت، heap، جدول هش و ساختارهای پیشرفته پیاده‌سازی می‌شوند.", "کاربرد عملی: ابتدا مسئله را دقیق تحلیل کنید و سپس ساختمان داده و الگوریتم مناسب را انتخاب نمایید."],
        "#include <iostream>\n\nint linearSearch(const int a[], int n, int target) { for (int i = 0; i < n; ++i) if (a[i] == target) return i; return -1; }\nint main() { int a[] = {4, 2, 9}; std::cout << linearSearch(a, 3, 9); }\n",
        "2",
        "پیاده‌سازی را با تست‌های لبه‌ای و تحلیل پیچیدگی همراه کنید.",
        "cpp");

    add(1344,
        "Pseudocode and Flowcharts",
        "در این درس «Pseudocode and Flowcharts» را بررسی می‌کنیم؛ الگوریتم‌ها و ساختمان‌های داده پایهٔ حل مسئلهٔ کارآمد در C++ هستند.",
        ["Pseudocode and Flowcharts: تحلیل پیچیدگی، جستجو، مرتب‌سازی، بازگشت، برنامه‌ریزی پویا و گراف‌ها مباحث اصلی‌اند.", "Pseudocode and Flowcharts: پشته، صف، لیست پیوندی، درخت، heap، جدول هش و ساختارهای پیشرفته پیاده‌سازی می‌شوند.", "کاربرد عملی: ابتدا مسئله را دقیق تحلیل کنید و سپس ساختمان داده و الگوریتم مناسب را انتخاب نمایید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Pseudocode and flowcharts clarify control flow before implementation.\";\n}\n",
        "Pseudocode and flowcharts clarify control flow before implementation.",
        "پیاده‌سازی را با تست‌های لبه‌ای و تحلیل پیچیدگی همراه کنید.",
        "cpp");

    add(1345,
        "Time Complexity",
        "در این درس «Time Complexity» را بررسی می‌کنیم؛ الگوریتم‌ها و ساختمان‌های داده پایهٔ حل مسئلهٔ کارآمد در C++ هستند.",
        ["Time Complexity: تحلیل پیچیدگی، جستجو، مرتب‌سازی، بازگشت، برنامه‌ریزی پویا و گراف‌ها مباحث اصلی‌اند.", "Time Complexity: پشته، صف، لیست پیوندی، درخت، heap، جدول هش و ساختارهای پیشرفته پیاده‌سازی می‌شوند.", "کاربرد عملی: ابتدا مسئله را دقیق تحلیل کنید و سپس ساختمان داده و الگوریتم مناسب را انتخاب نمایید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Time complexity measures how running time grows with input size.\";\n}\n",
        "Time complexity measures how running time grows with input size.",
        "پیاده‌سازی را با تست‌های لبه‌ای و تحلیل پیچیدگی همراه کنید.",
        "cpp");

    add(1346,
        "Space Complexity",
        "در این درس «Space Complexity» را بررسی می‌کنیم؛ الگوریتم‌ها و ساختمان‌های داده پایهٔ حل مسئلهٔ کارآمد در C++ هستند.",
        ["Space Complexity: تحلیل پیچیدگی، جستجو، مرتب‌سازی، بازگشت، برنامه‌ریزی پویا و گراف‌ها مباحث اصلی‌اند.", "Space Complexity: پشته، صف، لیست پیوندی، درخت، heap، جدول هش و ساختارهای پیشرفته پیاده‌سازی می‌شوند.", "کاربرد عملی: ابتدا مسئله را دقیق تحلیل کنید و سپس ساختمان داده و الگوریتم مناسب را انتخاب نمایید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Space complexity measures extra memory used as input size grows.\";\n}\n",
        "Space complexity measures extra memory used as input size grows.",
        "پیاده‌سازی را با تست‌های لبه‌ای و تحلیل پیچیدگی همراه کنید.",
        "cpp");

    add(1347,
        "Big O Notation",
        "در این درس «Big O Notation» را بررسی می‌کنیم؛ الگوریتم‌ها و ساختمان‌های داده پایهٔ حل مسئلهٔ کارآمد در C++ هستند.",
        ["Big O Notation: تحلیل پیچیدگی، جستجو، مرتب‌سازی، بازگشت، برنامه‌ریزی پویا و گراف‌ها مباحث اصلی‌اند.", "Big O Notation: پشته، صف، لیست پیوندی، درخت، heap، جدول هش و ساختارهای پیشرفته پیاده‌سازی می‌شوند.", "کاربرد عملی: ابتدا مسئله را دقیق تحلیل کنید و سپس ساختمان داده و الگوریتم مناسب را انتخاب نمایید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Big O describes an asymptotic upper bound on growth.\";\n}\n",
        "Big O describes an asymptotic upper bound on growth.",
        "پیاده‌سازی را با تست‌های لبه‌ای و تحلیل پیچیدگی همراه کنید.",
        "cpp");

    add(1348,
        "Big Omega Notation",
        "در این درس «Big Omega Notation» را بررسی می‌کنیم؛ الگوریتم‌ها و ساختمان‌های داده پایهٔ حل مسئلهٔ کارآمد در C++ هستند.",
        ["Big Omega Notation: تحلیل پیچیدگی، جستجو، مرتب‌سازی، بازگشت، برنامه‌ریزی پویا و گراف‌ها مباحث اصلی‌اند.", "Big Omega Notation: پشته، صف، لیست پیوندی، درخت، heap، جدول هش و ساختارهای پیشرفته پیاده‌سازی می‌شوند.", "کاربرد عملی: ابتدا مسئله را دقیق تحلیل کنید و سپس ساختمان داده و الگوریتم مناسب را انتخاب نمایید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Big Omega describes an asymptotic lower bound on growth.\";\n}\n",
        "Big Omega describes an asymptotic lower bound on growth.",
        "پیاده‌سازی را با تست‌های لبه‌ای و تحلیل پیچیدگی همراه کنید.",
        "cpp");

    add(1349,
        "Big Theta Notation",
        "در این درس «Big Theta Notation» را بررسی می‌کنیم؛ الگوریتم‌ها و ساختمان‌های داده پایهٔ حل مسئلهٔ کارآمد در C++ هستند.",
        ["Big Theta Notation: تحلیل پیچیدگی، جستجو، مرتب‌سازی، بازگشت، برنامه‌ریزی پویا و گراف‌ها مباحث اصلی‌اند.", "Big Theta Notation: پشته، صف، لیست پیوندی، درخت، heap، جدول هش و ساختارهای پیشرفته پیاده‌سازی می‌شوند.", "کاربرد عملی: ابتدا مسئله را دقیق تحلیل کنید و سپس ساختمان داده و الگوریتم مناسب را انتخاب نمایید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Big Theta describes a tight asymptotic bound.\";\n}\n",
        "Big Theta describes a tight asymptotic bound.",
        "پیاده‌سازی را با تست‌های لبه‌ای و تحلیل پیچیدگی همراه کنید.",
        "cpp");

    add(1350,
        "Best, Average and Worst Cases",
        "در این درس «Best, Average and Worst Cases» را بررسی می‌کنیم؛ الگوریتم‌ها و ساختمان‌های داده پایهٔ حل مسئلهٔ کارآمد در C++ هستند.",
        ["Best, Average and Worst Cases: تحلیل پیچیدگی، جستجو، مرتب‌سازی، بازگشت، برنامه‌ریزی پویا و گراف‌ها مباحث اصلی‌اند.", "Best, Average and Worst Cases: پشته، صف، لیست پیوندی، درخت، heap، جدول هش و ساختارهای پیشرفته پیاده‌سازی می‌شوند.", "کاربرد عملی: ابتدا مسئله را دقیق تحلیل کنید و سپس ساختمان داده و الگوریتم مناسب را انتخاب نمایید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Analyze best, average, and worst cases separately for algorithms.\";\n}\n",
        "Analyze best, average, and worst cases separately for algorithms.",
        "پیاده‌سازی را با تست‌های لبه‌ای و تحلیل پیچیدگی همراه کنید.",
        "cpp");

    add(1351,
        "Linear Search",
        "در این درس «Linear Search» را بررسی می‌کنیم؛ الگوریتم‌ها و ساختمان‌های داده پایهٔ حل مسئلهٔ کارآمد در C++ هستند.",
        ["Linear Search: تحلیل پیچیدگی، جستجو، مرتب‌سازی، بازگشت، برنامه‌ریزی پویا و گراف‌ها مباحث اصلی‌اند.", "Linear Search: پشته، صف، لیست پیوندی، درخت، heap، جدول هش و ساختارهای پیشرفته پیاده‌سازی می‌شوند.", "کاربرد عملی: ابتدا مسئله را دقیق تحلیل کنید و سپس ساختمان داده و الگوریتم مناسب را انتخاب نمایید."],
        "#include <iostream>\n\nint search(const int a[], int n, int target) { for (int i = 0; i < n; ++i) if (a[i] == target) return i; return -1; }\nint main() { int a[] = {1, 2, 3, 4}; std::cout << search(a, 4, 3); }\n",
        "2",
        "پیاده‌سازی را با تست‌های لبه‌ای و تحلیل پیچیدگی همراه کنید.",
        "cpp");

    add(1352,
        "Binary Search",
        "در این درس «Binary Search» را بررسی می‌کنیم؛ الگوریتم‌ها و ساختمان‌های داده پایهٔ حل مسئلهٔ کارآمد در C++ هستند.",
        ["Binary Search: تحلیل پیچیدگی، جستجو، مرتب‌سازی، بازگشت، برنامه‌ریزی پویا و گراف‌ها مباحث اصلی‌اند.", "Binary Search: پشته، صف، لیست پیوندی، درخت، heap، جدول هش و ساختارهای پیشرفته پیاده‌سازی می‌شوند.", "کاربرد عملی: ابتدا مسئله را دقیق تحلیل کنید و سپس ساختمان داده و الگوریتم مناسب را انتخاب نمایید."],
        "#include <iostream>\n\nint binarySearch(const int a[], int n, int target) { int lo = 0, hi = n - 1; while (lo <= hi) { int mid = lo + (hi - lo) / 2; if (a[mid] == target) return mid; if (a[mid] < target) lo = mid + 1; else hi = mid - 1; } return -1; }\nint main() { int a[] = {1, 3, 5, 7}; std::cout << binarySearch(a, 4, 7); }\n",
        "3",
        "پیاده‌سازی را با تست‌های لبه‌ای و تحلیل پیچیدگی همراه کنید.",
        "cpp");

    add(1353,
        "Sorting Algorithms",
        "در این درس «Sorting Algorithms» را بررسی می‌کنیم؛ الگوریتم‌ها و ساختمان‌های داده پایهٔ حل مسئلهٔ کارآمد در C++ هستند.",
        ["Sorting Algorithms: تحلیل پیچیدگی، جستجو، مرتب‌سازی، بازگشت، برنامه‌ریزی پویا و گراف‌ها مباحث اصلی‌اند.", "Sorting Algorithms: پشته، صف، لیست پیوندی، درخت، heap، جدول هش و ساختارهای پیشرفته پیاده‌سازی می‌شوند.", "کاربرد عملی: ابتدا مسئله را دقیق تحلیل کنید و سپس ساختمان داده و الگوریتم مناسب را انتخاب نمایید."],
        "// Focus: Sorting Algorithms\n#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<int> v{5, 1, 3, 2, 4};\n    std::sort(v.begin(), v.end());\n    for (int x : v) std::cout << x;\n}\n",
        "12345",
        "پیاده‌سازی را با تست‌های لبه‌ای و تحلیل پیچیدگی همراه کنید.",
        "cpp");

    add(1354,
        "Bubble Sort",
        "در این درس «Bubble Sort» را بررسی می‌کنیم؛ الگوریتم‌ها و ساختمان‌های داده پایهٔ حل مسئلهٔ کارآمد در C++ هستند.",
        ["Bubble Sort: تحلیل پیچیدگی، جستجو، مرتب‌سازی، بازگشت، برنامه‌ریزی پویا و گراف‌ها مباحث اصلی‌اند.", "Bubble Sort: پشته، صف، لیست پیوندی، درخت، heap، جدول هش و ساختارهای پیشرفته پیاده‌سازی می‌شوند.", "کاربرد عملی: ابتدا مسئله را دقیق تحلیل کنید و سپس ساختمان داده و الگوریتم مناسب را انتخاب نمایید."],
        "#include <utility>\n#include <iostream>\n\nvoid bubble(int a[], int n) { for (int i = 0; i < n - 1; ++i) for (int j = 0; j < n - i - 1; ++j) if (a[j] > a[j + 1]) std::swap(a[j], a[j + 1]); }\nint main() { int a[] = {4, 1, 3, 2}; bubble(a, 4); for (int x : a) std::cout << x; }\n",
        "1234",
        "پیاده‌سازی را با تست‌های لبه‌ای و تحلیل پیچیدگی همراه کنید.",
        "cpp");

    add(1355,
        "Selection Sort",
        "در این درس «Selection Sort» را بررسی می‌کنیم؛ الگوریتم‌ها و ساختمان‌های داده پایهٔ حل مسئلهٔ کارآمد در C++ هستند.",
        ["Selection Sort: تحلیل پیچیدگی، جستجو، مرتب‌سازی، بازگشت، برنامه‌ریزی پویا و گراف‌ها مباحث اصلی‌اند.", "Selection Sort: پشته، صف، لیست پیوندی، درخت، heap، جدول هش و ساختارهای پیشرفته پیاده‌سازی می‌شوند.", "کاربرد عملی: ابتدا مسئله را دقیق تحلیل کنید و سپس ساختمان داده و الگوریتم مناسب را انتخاب نمایید."],
        "#include <utility>\n#include <iostream>\n\nvoid selection(int a[], int n) { for (int i = 0; i < n - 1; ++i) { int m = i; for (int j = i + 1; j < n; ++j) if (a[j] < a[m]) m = j; std::swap(a[i], a[m]); } }\nint main() { int a[] = {5, 2, 4, 1}; selection(a, 4); for (int x : a) std::cout << x; }\n",
        "1245",
        "پیاده‌سازی را با تست‌های لبه‌ای و تحلیل پیچیدگی همراه کنید.",
        "cpp");

    add(1356,
        "Insertion Sort",
        "در این درس «Insertion Sort» را بررسی می‌کنیم؛ الگوریتم‌ها و ساختمان‌های داده پایهٔ حل مسئلهٔ کارآمد در C++ هستند.",
        ["Insertion Sort: تحلیل پیچیدگی، جستجو، مرتب‌سازی، بازگشت، برنامه‌ریزی پویا و گراف‌ها مباحث اصلی‌اند.", "Insertion Sort: پشته، صف، لیست پیوندی، درخت، heap، جدول هش و ساختارهای پیشرفته پیاده‌سازی می‌شوند.", "کاربرد عملی: ابتدا مسئله را دقیق تحلیل کنید و سپس ساختمان داده و الگوریتم مناسب را انتخاب نمایید."],
        "#include <iostream>\n\nvoid insertion(int a[], int n) { for (int i = 1; i < n; ++i) { int key = a[i], j = i - 1; while (j >= 0 && a[j] > key) { a[j + 1] = a[j]; --j; } a[j + 1] = key; } }\nint main() { int a[] = {3, 1, 2}; insertion(a, 3); for (int x : a) std::cout << x; }\n",
        "123",
        "پیاده‌سازی را با تست‌های لبه‌ای و تحلیل پیچیدگی همراه کنید.",
        "cpp");

    add(1357,
        "Merge Sort",
        "در این درس «Merge Sort» را بررسی می‌کنیم؛ الگوریتم‌ها و ساختمان‌های داده پایهٔ حل مسئلهٔ کارآمد در C++ هستند.",
        ["Merge Sort: تحلیل پیچیدگی، جستجو، مرتب‌سازی، بازگشت، برنامه‌ریزی پویا و گراف‌ها مباحث اصلی‌اند.", "Merge Sort: پشته، صف، لیست پیوندی، درخت، heap، جدول هش و ساختارهای پیشرفته پیاده‌سازی می‌شوند.", "کاربرد عملی: ابتدا مسئله را دقیق تحلیل کنید و سپس ساختمان داده و الگوریتم مناسب را انتخاب نمایید."],
        "#include <iostream>\n#include <vector>\n#include <algorithm>\n\nvoid mergeSort(std::vector<int>& a) { if (a.size() < 2) return; auto mid = a.begin() + a.size() / 2; std::vector<int> left(a.begin(), mid), right(mid, a.end()); mergeSort(left); mergeSort(right); std::merge(left.begin(), left.end(), right.begin(), right.end(), a.begin()); }\nint main() { std::vector<int> a{4, 1, 3, 2}; mergeSort(a); for (int x : a) std::cout << x; }\n",
        "1234",
        "پیاده‌سازی را با تست‌های لبه‌ای و تحلیل پیچیدگی همراه کنید.",
        "cpp");

    add(1358,
        "Quick Sort",
        "در این درس «Quick Sort» را بررسی می‌کنیم؛ الگوریتم‌ها و ساختمان‌های داده پایهٔ حل مسئلهٔ کارآمد در C++ هستند.",
        ["Quick Sort: تحلیل پیچیدگی، جستجو، مرتب‌سازی، بازگشت، برنامه‌ریزی پویا و گراف‌ها مباحث اصلی‌اند.", "Quick Sort: پشته، صف، لیست پیوندی، درخت، heap، جدول هش و ساختارهای پیشرفته پیاده‌سازی می‌شوند.", "کاربرد عملی: ابتدا مسئله را دقیق تحلیل کنید و سپس ساختمان داده و الگوریتم مناسب را انتخاب نمایید."],
        "#include <iostream>\n#include <vector>\n#include <utility>\n\nvoid quickSort(std::vector<int>& a, int lo, int hi) { if (lo >= hi) return; int pivot = a[hi], i = lo; for (int j = lo; j < hi; ++j) if (a[j] < pivot) std::swap(a[i++], a[j]); std::swap(a[i], a[hi]); quickSort(a, lo, i - 1); quickSort(a, i + 1, hi); }\nint main() { std::vector<int> a{5, 2, 4, 1, 3}; quickSort(a, 0, 4); for (int x : a) std::cout << x; }\n",
        "12345",
        "پیاده‌سازی را با تست‌های لبه‌ای و تحلیل پیچیدگی همراه کنید.",
        "cpp");

    add(1359,
        "Heap Sort",
        "در این درس «Heap Sort» را بررسی می‌کنیم؛ الگوریتم‌ها و ساختمان‌های داده پایهٔ حل مسئلهٔ کارآمد در C++ هستند.",
        ["Heap Sort: تحلیل پیچیدگی، جستجو، مرتب‌سازی، بازگشت، برنامه‌ریزی پویا و گراف‌ها مباحث اصلی‌اند.", "Heap Sort: پشته، صف، لیست پیوندی، درخت، heap، جدول هش و ساختارهای پیشرفته پیاده‌سازی می‌شوند.", "کاربرد عملی: ابتدا مسئله را دقیق تحلیل کنید و سپس ساختمان داده و الگوریتم مناسب را انتخاب نمایید."],
        "#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<int> a{4, 1, 3, 2};\n    std::make_heap(a.begin(), a.end());\n    std::sort_heap(a.begin(), a.end());\n    for (int x : a) std::cout << x;\n}\n",
        "1234",
        "پیاده‌سازی را با تست‌های لبه‌ای و تحلیل پیچیدگی همراه کنید.",
        "cpp");

    add(1360,
        "Counting Sort",
        "در این درس «Counting Sort» را بررسی می‌کنیم؛ الگوریتم‌ها و ساختمان‌های داده پایهٔ حل مسئلهٔ کارآمد در C++ هستند.",
        ["Counting Sort: تحلیل پیچیدگی، جستجو، مرتب‌سازی، بازگشت، برنامه‌ریزی پویا و گراف‌ها مباحث اصلی‌اند.", "Counting Sort: پشته، صف، لیست پیوندی، درخت، heap، جدول هش و ساختارهای پیشرفته پیاده‌سازی می‌شوند.", "کاربرد عملی: ابتدا مسئله را دقیق تحلیل کنید و سپس ساختمان داده و الگوریتم مناسب را انتخاب نمایید."],
        "#include <iostream>\n#include <vector>\n\nint main() { std::vector<int> a{2, 1, 2, 0}; std::vector<int> count(3, 0), out; for (int x : a) ++count[x]; for (int i = 0; i < 3; ++i) for (int j = 0; j < count[i]; ++j) out.push_back(i); for (int x : out) std::cout << x; }\n",
        "0122",
        "پیاده‌سازی را با تست‌های لبه‌ای و تحلیل پیچیدگی همراه کنید.",
        "cpp");

    add(1361,
        "Radix Sort",
        "در این درس «Radix Sort» را بررسی می‌کنیم؛ الگوریتم‌ها و ساختمان‌های داده پایهٔ حل مسئلهٔ کارآمد در C++ هستند.",
        ["Radix Sort: تحلیل پیچیدگی، جستجو، مرتب‌سازی، بازگشت، برنامه‌ریزی پویا و گراف‌ها مباحث اصلی‌اند.", "Radix Sort: پشته، صف، لیست پیوندی، درخت، heap، جدول هش و ساختارهای پیشرفته پیاده‌سازی می‌شوند.", "کاربرد عملی: ابتدا مسئله را دقیق تحلیل کنید و سپس ساختمان داده و الگوریتم مناسب را انتخاب نمایید."],
        "#include <iostream>\n\n#include <vector>\n#include <algorithm>\nvoid radix(std::vector<int>& a) { for (int exp = 1; exp <= 100; exp *= 10) { std::vector<std::vector<int>> buckets(10); for (int x : a) buckets[(x / exp) % 10].push_back(x); a.clear(); for (auto& b : buckets) a.insert(a.end(), b.begin(), b.end()); } }\nint main() { std::vector<int> a{21, 3, 12}; radix(a); for (int x : a) std::cout << x << \" \"; }\n",
        "3 12 21 ",
        "پیاده‌سازی را با تست‌های لبه‌ای و تحلیل پیچیدگی همراه کنید.",
        "cpp");

    add(1362,
        "Recursion and Divide and Conquer",
        "در این درس «Recursion and Divide and Conquer» را بررسی می‌کنیم؛ الگوریتم‌ها و ساختمان‌های داده پایهٔ حل مسئلهٔ کارآمد در C++ هستند.",
        ["Recursion and Divide and Conquer: تحلیل پیچیدگی، جستجو، مرتب‌سازی، بازگشت، برنامه‌ریزی پویا و گراف‌ها مباحث اصلی‌اند.", "Recursion and Divide and Conquer: پشته، صف، لیست پیوندی، درخت، heap، جدول هش و ساختارهای پیشرفته پیاده‌سازی می‌شوند.", "کاربرد عملی: ابتدا مسئله را دقیق تحلیل کنید و سپس ساختمان داده و الگوریتم مناسب را انتخاب نمایید."],
        "#include <iostream>\n\nint power(int base, int exp) { return exp == 0 ? 1 : base * power(base, exp - 1); }\nint main() { std::cout << power(2, 5); }\n",
        "32",
        "پیاده‌سازی را با تست‌های لبه‌ای و تحلیل پیچیدگی همراه کنید.",
        "cpp");

    add(1363,
        "Backtracking",
        "در این درس «Backtracking» را بررسی می‌کنیم؛ الگوریتم‌ها و ساختمان‌های داده پایهٔ حل مسئلهٔ کارآمد در C++ هستند.",
        ["Backtracking: تحلیل پیچیدگی، جستجو، مرتب‌سازی، بازگشت، برنامه‌ریزی پویا و گراف‌ها مباحث اصلی‌اند.", "Backtracking: پشته، صف، لیست پیوندی، درخت، heap، جدول هش و ساختارهای پیشرفته پیاده‌سازی می‌شوند.", "کاربرد عملی: ابتدا مسئله را دقیق تحلیل کنید و سپس ساختمان داده و الگوریتم مناسب را انتخاب نمایید."],
        "#include <iostream>\n\nbool safe(int row, int col, const int board[], int n) { for (int i = 0; i < row; ++i) if (board[i] == col || board[i] - i == col - row || board[i] + i == col + row) return false; return true; }\nint solve(int row, int board[], int n) { if (row == n) return 1; int total = 0; for (int col = 0; col < n; ++col) if (safe(row, col, board, n)) { board[row] = col; total += solve(row + 1, board, n); } return total; }\nint main() { int board[4] = {}; std::cout << solve(0, board, 4); }\n",
        "2",
        "پیاده‌سازی را با تست‌های لبه‌ای و تحلیل پیچیدگی همراه کنید.",
        "cpp");

    add(1364,
        "Dynamic Programming",
        "در این درس «Dynamic Programming» را بررسی می‌کنیم؛ الگوریتم‌ها و ساختمان‌های داده پایهٔ حل مسئلهٔ کارآمد در C++ هستند.",
        ["Dynamic Programming: تحلیل پیچیدگی، جستجو، مرتب‌سازی، بازگشت، برنامه‌ریزی پویا و گراف‌ها مباحث اصلی‌اند.", "Dynamic Programming: پشته، صف، لیست پیوندی، درخت، heap، جدول هش و ساختارهای پیشرفته پیاده‌سازی می‌شوند.", "کاربرد عملی: ابتدا مسئله را دقیق تحلیل کنید و سپس ساختمان داده و الگوریتم مناسب را انتخاب نمایید."],
        "#include <iostream>\n\nint main() { int fib[11] = {0, 1}; for (int i = 2; i <= 10; ++i) fib[i] = fib[i - 1] + fib[i - 2]; std::cout << fib[10]; }\n",
        "55",
        "پیاده‌سازی را با تست‌های لبه‌ای و تحلیل پیچیدگی همراه کنید.",
        "cpp");

    add(1365,
        "Greedy Algorithms",
        "در این درس «Greedy Algorithms» را بررسی می‌کنیم؛ الگوریتم‌ها و ساختمان‌های داده پایهٔ حل مسئلهٔ کارآمد در C++ هستند.",
        ["Greedy Algorithms: تحلیل پیچیدگی، جستجو، مرتب‌سازی، بازگشت، برنامه‌ریزی پویا و گراف‌ها مباحث اصلی‌اند.", "Greedy Algorithms: پشته، صف، لیست پیوندی، درخت، heap، جدول هش و ساختارهای پیشرفته پیاده‌سازی می‌شوند.", "کاربرد عملی: ابتدا مسئله را دقیق تحلیل کنید و سپس ساختمان داده و الگوریتم مناسب را انتخاب نمایید."],
        "#include <iostream>\n\nint main() { int coins[] = {25, 10, 5, 1}; int amount = 63, count = 0; for (int c : coins) { count += amount / c; amount %= c; } std::cout << count; }\n",
        "6",
        "پیاده‌سازی را با تست‌های لبه‌ای و تحلیل پیچیدگی همراه کنید.",
        "cpp");

    add(1366,
        "Graph Algorithms",
        "در این درس «Graph Algorithms» را بررسی می‌کنیم؛ الگوریتم‌ها و ساختمان‌های داده پایهٔ حل مسئلهٔ کارآمد در C++ هستند.",
        ["Graph Algorithms: تحلیل پیچیدگی، جستجو، مرتب‌سازی، بازگشت، برنامه‌ریزی پویا و گراف‌ها مباحث اصلی‌اند.", "Graph Algorithms: پشته، صف، لیست پیوندی، درخت، heap، جدول هش و ساختارهای پیشرفته پیاده‌سازی می‌شوند.", "کاربرد عملی: ابتدا مسئله را دقیق تحلیل کنید و سپس ساختمان داده و الگوریتم مناسب را انتخاب نمایید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Graph algorithms include traversal, shortest paths, connectivity, and spanning trees.\";\n}\n",
        "Graph algorithms include traversal, shortest paths, connectivity, and spanning trees.",
        "پیاده‌سازی را با تست‌های لبه‌ای و تحلیل پیچیدگی همراه کنید.",
        "cpp");

    add(1367,
        "Breadth-First Search",
        "در این درس «Breadth-First Search» را بررسی می‌کنیم؛ الگوریتم‌ها و ساختمان‌های داده پایهٔ حل مسئلهٔ کارآمد در C++ هستند.",
        ["Breadth-First Search: تحلیل پیچیدگی، جستجو، مرتب‌سازی، بازگشت، برنامه‌ریزی پویا و گراف‌ها مباحث اصلی‌اند.", "Breadth-First Search: پشته، صف، لیست پیوندی، درخت، heap، جدول هش و ساختارهای پیشرفته پیاده‌سازی می‌شوند.", "کاربرد عملی: ابتدا مسئله را دقیق تحلیل کنید و سپس ساختمان داده و الگوریتم مناسب را انتخاب نمایید."],
        "#include <iostream>\n\n#include <queue>\n#include <vector>\nint main() { std::vector<std::vector<int>> g{{1, 2}, {3}, {}, {}}; std::vector<bool> seen(4); std::queue<int> q; q.push(0); seen[0] = true; while (!q.empty()) { int u = q.front(); q.pop(); std::cout << u << \" \"; for (int v : g[u]) if (!seen[v]) { seen[v] = true; q.push(v); } } }\n",
        "0 1 2 3 ",
        "پیاده‌سازی را با تست‌های لبه‌ای و تحلیل پیچیدگی همراه کنید.",
        "cpp");

    add(1368,
        "Depth-First Search",
        "در این درس «Depth-First Search» را بررسی می‌کنیم؛ الگوریتم‌ها و ساختمان‌های داده پایهٔ حل مسئلهٔ کارآمد در C++ هستند.",
        ["Depth-First Search: تحلیل پیچیدگی، جستجو، مرتب‌سازی، بازگشت، برنامه‌ریزی پویا و گراف‌ها مباحث اصلی‌اند.", "Depth-First Search: پشته، صف، لیست پیوندی، درخت، heap، جدول هش و ساختارهای پیشرفته پیاده‌سازی می‌شوند.", "کاربرد عملی: ابتدا مسئله را دقیق تحلیل کنید و سپس ساختمان داده و الگوریتم مناسب را انتخاب نمایید."],
        "#include <iostream>\n\n#include <vector>\n#include <functional>\nint main() { std::vector<std::vector<int>> g{{1, 2}, {3}, {}, {}}; std::vector<bool> seen(4); std::function<void(int)> dfs = [&](int u) { seen[u] = true; std::cout << u << \" \"; for (int v : g[u]) if (!seen[v]) dfs(v); }; dfs(0); }\n",
        "0 1 3 2 ",
        "پیاده‌سازی را با تست‌های لبه‌ای و تحلیل پیچیدگی همراه کنید.",
        "cpp");

    add(1369,
        "Shortest Path Algorithms",
        "در این درس «Shortest Path Algorithms» را بررسی می‌کنیم؛ الگوریتم‌ها و ساختمان‌های داده پایهٔ حل مسئلهٔ کارآمد در C++ هستند.",
        ["Shortest Path Algorithms: تحلیل پیچیدگی، جستجو، مرتب‌سازی، بازگشت، برنامه‌ریزی پویا و گراف‌ها مباحث اصلی‌اند.", "Shortest Path Algorithms: پشته، صف، لیست پیوندی، درخت، heap، جدول هش و ساختارهای پیشرفته پیاده‌سازی می‌شوند.", "کاربرد عملی: ابتدا مسئله را دقیق تحلیل کنید و سپس ساختمان داده و الگوریتم مناسب را انتخاب نمایید."],
        "#include <utility>\n#include <functional>\n#include <iostream>\n\n#include <vector>\n#include <queue>\nint main() { std::vector<std::vector<std::pair<int, int>>> g{{{1, 4}, {2, 1}}, {{3, 1}}, {{1, 2}, {3, 5}}, {}}; std::vector<int> dist(4, 999); dist[0] = 0; using P = std::pair<int, int>; std::priority_queue<P, std::vector<P>, std::greater<P>> pq; pq.push({0, 0}); while (!pq.empty()) { auto [d, u] = pq.top(); pq.pop(); if (d != dist[u]) continue; for (auto [v, w] : g[u]) if (d + w < dist[v]) { dist[v] = d + w; pq.push({dist[v], v}); } } std::cout << dist[3]; }\n",
        "4",
        "پیاده‌سازی را با تست‌های لبه‌ای و تحلیل پیچیدگی همراه کنید.",
        "cpp");

    add(1370,
        "Minimum Spanning Trees",
        "در این درس «Minimum Spanning Trees» را بررسی می‌کنیم؛ الگوریتم‌ها و ساختمان‌های داده پایهٔ حل مسئلهٔ کارآمد در C++ هستند.",
        ["Minimum Spanning Trees: تحلیل پیچیدگی، جستجو، مرتب‌سازی، بازگشت، برنامه‌ریزی پویا و گراف‌ها مباحث اصلی‌اند.", "Minimum Spanning Trees: پشته، صف، لیست پیوندی، درخت، heap، جدول هش و ساختارهای پیشرفته پیاده‌سازی می‌شوند.", "کاربرد عملی: ابتدا مسئله را دقیق تحلیل کنید و سپس ساختمان داده و الگوریتم مناسب را انتخاب نمایید."],
        "#include <iostream>\n\n#include <vector>\n#include <tuple>\n#include <algorithm>\nstruct DSU { int p[4] = {0, 1, 2, 3}; int find(int x) { return p[x] == x ? x : p[x] = find(p[x]); } bool unite(int a, int b) { a = find(a); b = find(b); if (a == b) return false; p[a] = b; return true; } };\nint main() { std::vector<std::tuple<int, int, int>> edges{{1, 2, 1}, {0, 1, 2}, {1, 3, 3}}; std::sort(edges.begin(), edges.end()); DSU dsu; int total = 0; for (auto [w, u, v] : edges) if (dsu.unite(u, v)) total += w; std::cout << total; }\n",
        "6",
        "پیاده‌سازی را با تست‌های لبه‌ای و تحلیل پیچیدگی همراه کنید.",
        "cpp");

    add(1371,
        "Stacks",
        "در این درس «Stacks» را بررسی می‌کنیم؛ الگوریتم‌ها و ساختمان‌های داده پایهٔ حل مسئلهٔ کارآمد در C++ هستند.",
        ["Stacks: تحلیل پیچیدگی، جستجو، مرتب‌سازی، بازگشت، برنامه‌ریزی پویا و گراف‌ها مباحث اصلی‌اند.", "Stacks: پشته، صف، لیست پیوندی، درخت، heap، جدول هش و ساختارهای پیشرفته پیاده‌سازی می‌شوند.", "کاربرد عملی: ابتدا مسئله را دقیق تحلیل کنید و سپس ساختمان داده و الگوریتم مناسب را انتخاب نمایید."],
        "#include <iostream>\n\n#include <stack>\nint main() { std::stack<int> s; s.push(1); s.push(2); std::cout << s.top(); s.pop(); std::cout << s.top(); }\n",
        "21",
        "پیاده‌سازی را با تست‌های لبه‌ای و تحلیل پیچیدگی همراه کنید.",
        "cpp");

    add(1372,
        "Queues",
        "در این درس «Queues» را بررسی می‌کنیم؛ الگوریتم‌ها و ساختمان‌های داده پایهٔ حل مسئلهٔ کارآمد در C++ هستند.",
        ["Queues: تحلیل پیچیدگی، جستجو، مرتب‌سازی، بازگشت، برنامه‌ریزی پویا و گراف‌ها مباحث اصلی‌اند.", "Queues: پشته، صف، لیست پیوندی، درخت، heap، جدول هش و ساختارهای پیشرفته پیاده‌سازی می‌شوند.", "کاربرد عملی: ابتدا مسئله را دقیق تحلیل کنید و سپس ساختمان داده و الگوریتم مناسب را انتخاب نمایید."],
        "#include <iostream>\n\n#include <queue>\nint main() { std::queue<int> q; q.push(1); q.push(2); std::cout << q.front(); q.pop(); std::cout << q.front(); }\n",
        "12",
        "پیاده‌سازی را با تست‌های لبه‌ای و تحلیل پیچیدگی همراه کنید.",
        "cpp");

    add(1373,
        "Linked Lists",
        "در این درس «Linked Lists» را بررسی می‌کنیم؛ الگوریتم‌ها و ساختمان‌های داده پایهٔ حل مسئلهٔ کارآمد در C++ هستند.",
        ["Linked Lists: تحلیل پیچیدگی، جستجو، مرتب‌سازی، بازگشت، برنامه‌ریزی پویا و گراف‌ها مباحث اصلی‌اند.", "Linked Lists: پشته، صف، لیست پیوندی، درخت، heap، جدول هش و ساختارهای پیشرفته پیاده‌سازی می‌شوند.", "کاربرد عملی: ابتدا مسئله را دقیق تحلیل کنید و سپس ساختمان داده و الگوریتم مناسب را انتخاب نمایید."],
        "#include <iostream>\n\nstruct Node { int value; Node* next; };\nint main() { Node c{3, nullptr}, b{2, &c}, a{1, &b}; for (Node* p = &a; p; p = p->next) std::cout << p->value; }\n",
        "123",
        "پیاده‌سازی را با تست‌های لبه‌ای و تحلیل پیچیدگی همراه کنید.",
        "cpp");

    add(1374,
        "Trees",
        "در این درس «Trees» را بررسی می‌کنیم؛ الگوریتم‌ها و ساختمان‌های داده پایهٔ حل مسئلهٔ کارآمد در C++ هستند.",
        ["Trees: تحلیل پیچیدگی، جستجو، مرتب‌سازی، بازگشت، برنامه‌ریزی پویا و گراف‌ها مباحث اصلی‌اند.", "Trees: پشته، صف، لیست پیوندی، درخت، heap، جدول هش و ساختارهای پیشرفته پیاده‌سازی می‌شوند.", "کاربرد عملی: ابتدا مسئله را دقیق تحلیل کنید و سپس ساختمان داده و الگوریتم مناسب را انتخاب نمایید."],
        "#include <iostream>\n\n#include <queue>\nstruct Node { int value; Node* left = nullptr; Node* right = nullptr; };\nint main() { Node root{1}, left{2}, right{3}; root.left = &left; root.right = &right; std::queue<Node*> q; q.push(&root); while (!q.empty()) { Node* n = q.front(); q.pop(); std::cout << n->value; if (n->left) q.push(n->left); if (n->right) q.push(n->right); } }\n",
        "123",
        "پیاده‌سازی را با تست‌های لبه‌ای و تحلیل پیچیدگی همراه کنید.",
        "cpp");

    add(1375,
        "Binary Search Trees",
        "در این درس «Binary Search Trees» را بررسی می‌کنیم؛ الگوریتم‌ها و ساختمان‌های داده پایهٔ حل مسئلهٔ کارآمد در C++ هستند.",
        ["Binary Search Trees: تحلیل پیچیدگی، جستجو، مرتب‌سازی، بازگشت، برنامه‌ریزی پویا و گراف‌ها مباحث اصلی‌اند.", "Binary Search Trees: پشته، صف، لیست پیوندی، درخت، heap، جدول هش و ساختارهای پیشرفته پیاده‌سازی می‌شوند.", "کاربرد عملی: ابتدا مسئله را دقیق تحلیل کنید و سپس ساختمان داده و الگوریتم مناسب را انتخاب نمایید."],
        "#include <iostream>\n\nstruct Node { int value; Node* left = nullptr; Node* right = nullptr; };\nNode* insert(Node* root, int v) { if (!root) return new Node{v}; if (v < root->value) root->left = insert(root->left, v); else root->right = insert(root->right, v); return root; }\nbool find(Node* root, int v) { if (!root) return false; if (root->value == v) return true; return v < root->value ? find(root->left, v) : find(root->right, v); }\nint main() { Node* root = nullptr; for (int v : {5, 2, 8}) root = insert(root, v); std::cout << find(root, 8); }\n",
        "1",
        "پیاده‌سازی را با تست‌های لبه‌ای و تحلیل پیچیدگی همراه کنید.",
        "cpp");

    add(1376,
        "Heaps",
        "در این درس «Heaps» را بررسی می‌کنیم؛ الگوریتم‌ها و ساختمان‌های داده پایهٔ حل مسئلهٔ کارآمد در C++ هستند.",
        ["Heaps: تحلیل پیچیدگی، جستجو، مرتب‌سازی، بازگشت، برنامه‌ریزی پویا و گراف‌ها مباحث اصلی‌اند.", "Heaps: پشته، صف، لیست پیوندی، درخت، heap، جدول هش و ساختارهای پیشرفته پیاده‌سازی می‌شوند.", "کاربرد عملی: ابتدا مسئله را دقیق تحلیل کنید و سپس ساختمان داده و الگوریتم مناسب را انتخاب نمایید."],
        "#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<int> h{3, 1, 4};\n    std::make_heap(h.begin(), h.end());\n    std::cout << h.front();\n}\n",
        "4",
        "پیاده‌سازی را با تست‌های لبه‌ای و تحلیل پیچیدگی همراه کنید.",
        "cpp");

    add(1377,
        "Hash Tables",
        "در این درس «Hash Tables» را بررسی می‌کنیم؛ الگوریتم‌ها و ساختمان‌های داده پایهٔ حل مسئلهٔ کارآمد در C++ هستند.",
        ["Hash Tables: تحلیل پیچیدگی، جستجو، مرتب‌سازی، بازگشت، برنامه‌ریزی پویا و گراف‌ها مباحث اصلی‌اند.", "Hash Tables: پشته، صف، لیست پیوندی، درخت، heap، جدول هش و ساختارهای پیشرفته پیاده‌سازی می‌شوند.", "کاربرد عملی: ابتدا مسئله را دقیق تحلیل کنید و سپس ساختمان داده و الگوریتم مناسب را انتخاب نمایید."],
        "#include <iostream>\n\n#include <unordered_map>\n#include <string>\nint main() { std::unordered_map<std::string, int> m; m[\"a\"] = 1; std::cout << m.at(\"a\"); }\n",
        "1",
        "پیاده‌سازی را با تست‌های لبه‌ای و تحلیل پیچیدگی همراه کنید.",
        "cpp");

    add(1378,
        "Graph Representations",
        "در این درس «Graph Representations» را بررسی می‌کنیم؛ الگوریتم‌ها و ساختمان‌های داده پایهٔ حل مسئلهٔ کارآمد در C++ هستند.",
        ["Graph Representations: تحلیل پیچیدگی، جستجو، مرتب‌سازی، بازگشت، برنامه‌ریزی پویا و گراف‌ها مباحث اصلی‌اند.", "Graph Representations: پشته، صف، لیست پیوندی، درخت، heap، جدول هش و ساختارهای پیشرفته پیاده‌سازی می‌شوند.", "کاربرد عملی: ابتدا مسئله را دقیق تحلیل کنید و سپس ساختمان داده و الگوریتم مناسب را انتخاب نمایید."],
        "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<std::vector<int>> adj(3);\n    adj[0].push_back(1);\n    adj[1].push_back(2);\n    std::cout << adj[0].size();\n}\n",
        "1",
        "پیاده‌سازی را با تست‌های لبه‌ای و تحلیل پیچیدگی همراه کنید.",
        "cpp");

    add(1379,
        "Tries",
        "در این درس «Tries» را بررسی می‌کنیم؛ الگوریتم‌ها و ساختمان‌های داده پایهٔ حل مسئلهٔ کارآمد در C++ هستند.",
        ["Tries: تحلیل پیچیدگی، جستجو، مرتب‌سازی، بازگشت، برنامه‌ریزی پویا و گراف‌ها مباحث اصلی‌اند.", "Tries: پشته، صف، لیست پیوندی، درخت، heap، جدول هش و ساختارهای پیشرفته پیاده‌سازی می‌شوند.", "کاربرد عملی: ابتدا مسئله را دقیق تحلیل کنید و سپس ساختمان داده و الگوریتم مناسب را انتخاب نمایید."],
        "#include <iostream>\n\n#include <array>\nstruct Node { std::array<Node*, 26> next{}; bool end = false; };\nint main() { Node root; Node child; root.next[0] = &child; child.end = true; std::cout << (root.next[0]->end); }\n",
        "1",
        "پیاده‌سازی را با تست‌های لبه‌ای و تحلیل پیچیدگی همراه کنید.",
        "cpp");

    add(1380,
        "Disjoint Set Union",
        "در این درس «Disjoint Set Union» را بررسی می‌کنیم؛ الگوریتم‌ها و ساختمان‌های داده پایهٔ حل مسئلهٔ کارآمد در C++ هستند.",
        ["Disjoint Set Union: تحلیل پیچیدگی، جستجو، مرتب‌سازی، بازگشت، برنامه‌ریزی پویا و گراف‌ها مباحث اصلی‌اند.", "Disjoint Set Union: پشته، صف، لیست پیوندی، درخت، heap، جدول هش و ساختارهای پیشرفته پیاده‌سازی می‌شوند.", "کاربرد عملی: ابتدا مسئله را دقیق تحلیل کنید و سپس ساختمان داده و الگوریتم مناسب را انتخاب نمایید."],
        "#include <iostream>\n\nint p[4] = {0, 1, 2, 3};\nint find(int x) { return p[x] == x ? x : p[x] = find(p[x]); }\nvoid unite(int a, int b) { p[find(a)] = find(b); }\nint main() { unite(0, 1); unite(1, 2); std::cout << (find(0) == find(2)); }\n",
        "1",
        "پیاده‌سازی را با تست‌های لبه‌ای و تحلیل پیچیدگی همراه کنید.",
        "cpp");

    add(1381,
        "Segment Trees",
        "در این درس «Segment Trees» را بررسی می‌کنیم؛ الگوریتم‌ها و ساختمان‌های داده پایهٔ حل مسئلهٔ کارآمد در C++ هستند.",
        ["Segment Trees: تحلیل پیچیدگی، جستجو، مرتب‌سازی، بازگشت، برنامه‌ریزی پویا و گراف‌ها مباحث اصلی‌اند.", "Segment Trees: پشته، صف، لیست پیوندی، درخت، heap، جدول هش و ساختارهای پیشرفته پیاده‌سازی می‌شوند.", "کاربرد عملی: ابتدا مسئله را دقیق تحلیل کنید و سپس ساختمان داده و الگوریتم مناسب را انتخاب نمایید."],
        "#include <iostream>\n\n#include <vector>\nint n = 4; std::vector<int> tree(8, 0), a{1, 2, 3, 4};\nvoid build(int node, int l, int r) { if (l == r) { tree[node] = a[l]; return; } int m = (l + r) / 2; build(node * 2, l, m); build(node * 2 + 1, m + 1, r); tree[node] = tree[node * 2] + tree[node * 2 + 1]; }\nint main() { build(1, 0, n - 1); std::cout << tree[1]; }\n",
        "10",
        "پیاده‌سازی را با تست‌های لبه‌ای و تحلیل پیچیدگی همراه کنید.",
        "cpp");

    add(1382,
        "Fenwick Trees",
        "در این درس «Fenwick Trees» را بررسی می‌کنیم؛ الگوریتم‌ها و ساختمان‌های داده پایهٔ حل مسئلهٔ کارآمد در C++ هستند.",
        ["Fenwick Trees: تحلیل پیچیدگی، جستجو، مرتب‌سازی، بازگشت، برنامه‌ریزی پویا و گراف‌ها مباحث اصلی‌اند.", "Fenwick Trees: پشته، صف، لیست پیوندی، درخت، heap، جدول هش و ساختارهای پیشرفته پیاده‌سازی می‌شوند.", "کاربرد عملی: ابتدا مسئله را دقیق تحلیل کنید و سپس ساختمان داده و الگوریتم مناسب را انتخاب نمایید."],
        "#include <iostream>\n\n#include <vector>\nint main() { std::vector<int> a{1, 2, 3, 4}, bit(5, 0); for (int i = 1; i <= 4; ++i) for (int j = i; j <= 4; j += j & -j) bit[j] += a[i - 1]; int sum = 0; for (int i = 4; i > 0; i -= i & -i) sum += bit[i]; std::cout << sum; }\n",
        "10",
        "پیاده‌سازی را با تست‌های لبه‌ای و تحلیل پیچیدگی همراه کنید.",
        "cpp");

    add(1383,
        "Implementing Data Structures in C++",
        "در این درس «Implementing Data Structures in C++» را بررسی می‌کنیم؛ الگوریتم‌ها و ساختمان‌های داده پایهٔ حل مسئلهٔ کارآمد در C++ هستند.",
        ["Implementing Data Structures in C++: تحلیل پیچیدگی، جستجو، مرتب‌سازی، بازگشت، برنامه‌ریزی پویا و گراف‌ها مباحث اصلی‌اند.", "Implementing Data Structures in C++: پشته، صف، لیست پیوندی، درخت، heap، جدول هش و ساختارهای پیشرفته پیاده‌سازی می‌شوند.", "کاربرد عملی: ابتدا مسئله را دقیق تحلیل کنید و سپس ساختمان داده و الگوریتم مناسب را انتخاب نمایید."],
        "#include <iostream>\n\n#include <vector>\nclass DynamicArray { public: void push(int v) { data.push_back(v); } int at(int i) const { return data.at(i); } private: std::vector<int> data; };\nint main() { DynamicArray a; a.push(7); std::cout << a.at(0); }\n",
        "7",
        "پیاده‌سازی را با تست‌های لبه‌ای و تحلیل پیچیدگی همراه کنید.",
        "cpp");

})();
