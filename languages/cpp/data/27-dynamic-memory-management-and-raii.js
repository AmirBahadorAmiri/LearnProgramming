(function () {
    const add = cppGroup("27. Dynamic Memory Management and RAII");

    add(716,
        "Memory Management in C++",
        "در این درس «Memory Management in C++» را بررسی می‌کنیم؛ مدیریت حافظهٔ پویا و RAII پایهٔ ایمنی و کارایی در C++ هستند.",
        ["Memory Management in C++: new/delete و new[]/delete[] حافظهٔ پویا را مدیریت می‌کنند اما مستعد نشت و خطا هستند.", "Memory Management in C++: unique_ptr، shared_ptr، weak_ptr و make_unique/make_shared مالکیت را ایمن می‌کنند.", "کاربرد عملی: به‌جای مدیریت خام حافظه از smart pointer و کانتینرهای STL استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    int* p = new int(5);\nstd::cout << *p;\ndelete p;\n}\n",
        "5",
        "از چرخهٔ shared_ptr با weak_ptr جلوگیری کنید.",
        "cpp");

    add(717,
        "Stack and Heap Concepts",
        "در این درس «Stack and Heap Concepts» را بررسی می‌کنیم؛ مدیریت حافظهٔ پویا و RAII پایهٔ ایمنی و کارایی در C++ هستند.",
        ["Stack and Heap Concepts: new/delete و new[]/delete[] حافظهٔ پویا را مدیریت می‌کنند اما مستعد نشت و خطا هستند.", "Stack and Heap Concepts: unique_ptr، shared_ptr، weak_ptr و make_unique/make_shared مالکیت را ایمن می‌کنند.", "کاربرد عملی: به‌جای مدیریت خام حافظه از smart pointer و کانتینرهای STL استفاده کنید."],
        "#include <iostream>\n\nvoid demo() { int stackValue = 3; int* heap = new int(4); std::cout << stackValue + *heap; delete heap; }\nint main() { demo(); }\n",
        "7",
        "از چرخهٔ shared_ptr با weak_ptr جلوگیری کنید.",
        "cpp");

    add(718,
        "Static and Dynamic Storage",
        "در این درس «Static and Dynamic Storage» را بررسی می‌کنیم؛ مدیریت حافظهٔ پویا و RAII پایهٔ ایمنی و کارایی در C++ هستند.",
        ["Static and Dynamic Storage: new/delete و new[]/delete[] حافظهٔ پویا را مدیریت می‌کنند اما مستعد نشت و خطا هستند.", "Static and Dynamic Storage: unique_ptr، shared_ptr، weak_ptr و make_unique/make_shared مالکیت را ایمن می‌کنند.", "کاربرد عملی: به‌جای مدیریت خام حافظه از smart pointer و کانتینرهای STL استفاده کنید."],
        "#include <iostream>\n\nint global = 1;\nint main() { static int local = 2; int* heap = new int(3); std::cout << global + local + *heap; delete heap; }\n",
        "6",
        "از چرخهٔ shared_ptr با weak_ptr جلوگیری کنید.",
        "cpp");

    add(719,
        "Dynamic Memory Allocation",
        "در این درس «Dynamic Memory Allocation» را بررسی می‌کنیم؛ مدیریت حافظهٔ پویا و RAII پایهٔ ایمنی و کارایی در C++ هستند.",
        ["Dynamic Memory Allocation: new/delete و new[]/delete[] حافظهٔ پویا را مدیریت می‌کنند اما مستعد نشت و خطا هستند.", "Dynamic Memory Allocation: unique_ptr، shared_ptr، weak_ptr و make_unique/make_shared مالکیت را ایمن می‌کنند.", "کاربرد عملی: به‌جای مدیریت خام حافظه از smart pointer و کانتینرهای STL استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    int* value = new int(10);\nstd::cout << *value;\ndelete value;\n}\n",
        "10",
        "از چرخهٔ shared_ptr با weak_ptr جلوگیری کنید.",
        "cpp");

    add(720,
        "new Operator",
        "در این درس «new Operator» را بررسی می‌کنیم؛ مدیریت حافظهٔ پویا و RAII پایهٔ ایمنی و کارایی در C++ هستند.",
        ["new Operator: new/delete و new[]/delete[] حافظهٔ پویا را مدیریت می‌کنند اما مستعد نشت و خطا هستند.", "new Operator: unique_ptr، shared_ptr، weak_ptr و make_unique/make_shared مالکیت را ایمن می‌کنند.", "کاربرد عملی: به‌جای مدیریت خام حافظه از smart pointer و کانتینرهای STL استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    int* p = new int(7);\nstd::cout << *p;\ndelete p;\n}\n",
        "7",
        "از چرخهٔ shared_ptr با weak_ptr جلوگیری کنید.",
        "cpp");

    add(721,
        "delete Operator",
        "در این درس «delete Operator» را بررسی می‌کنیم؛ مدیریت حافظهٔ پویا و RAII پایهٔ ایمنی و کارایی در C++ هستند.",
        ["delete Operator: new/delete و new[]/delete[] حافظهٔ پویا را مدیریت می‌کنند اما مستعد نشت و خطا هستند.", "delete Operator: unique_ptr، shared_ptr، weak_ptr و make_unique/make_shared مالکیت را ایمن می‌کنند.", "کاربرد عملی: به‌جای مدیریت خام حافظه از smart pointer و کانتینرهای STL استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    int* p = new int(1);\ndelete p;\nstd::cout << \"deleted\";\n}\n",
        "deleted",
        "از چرخهٔ shared_ptr با weak_ptr جلوگیری کنید.",
        "cpp");

    add(722,
        "new[] Operator",
        "در این درس «new[] Operator» را بررسی می‌کنیم؛ مدیریت حافظهٔ پویا و RAII پایهٔ ایمنی و کارایی در C++ هستند.",
        ["new[] Operator: new/delete و new[]/delete[] حافظهٔ پویا را مدیریت می‌کنند اما مستعد نشت و خطا هستند.", "new[] Operator: unique_ptr، shared_ptr، weak_ptr و make_unique/make_shared مالکیت را ایمن می‌کنند.", "کاربرد عملی: به‌جای مدیریت خام حافظه از smart pointer و کانتینرهای STL استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    int* arr = new int[3]{1, 2, 3};\nstd::cout << arr[1];\ndelete[] arr;\n}\n",
        "2",
        "از چرخهٔ shared_ptr با weak_ptr جلوگیری کنید.",
        "cpp");

    add(723,
        "delete[] Operator",
        "در این درس «delete[] Operator» را بررسی می‌کنیم؛ مدیریت حافظهٔ پویا و RAII پایهٔ ایمنی و کارایی در C++ هستند.",
        ["delete[] Operator: new/delete و new[]/delete[] حافظهٔ پویا را مدیریت می‌کنند اما مستعد نشت و خطا هستند.", "delete[] Operator: unique_ptr، shared_ptr، weak_ptr و make_unique/make_shared مالکیت را ایمن می‌کنند.", "کاربرد عملی: به‌جای مدیریت خام حافظه از smart pointer و کانتینرهای STL استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    int* arr = new int[2]{4, 5};\nstd::cout << arr[0];\ndelete[] arr;\n}\n",
        "4",
        "از چرخهٔ shared_ptr با weak_ptr جلوگیری کنید.",
        "cpp");

    add(724,
        "Allocation Failure",
        "در این درس «Allocation Failure» را بررسی می‌کنیم؛ مدیریت حافظهٔ پویا و RAII پایهٔ ایمنی و کارایی در C++ هستند.",
        ["Allocation Failure: new/delete و new[]/delete[] حافظهٔ پویا را مدیریت می‌کنند اما مستعد نشت و خطا هستند.", "Allocation Failure: unique_ptr، shared_ptr، weak_ptr و make_unique/make_shared مالکیت را ایمن می‌کنند.", "کاربرد عملی: به‌جای مدیریت خام حافظه از smart pointer و کانتینرهای STL استفاده کنید."],
        "#include <iostream>\n\n#include <new>\nint main() { try { throw std::bad_alloc(); } catch (const std::bad_alloc&) { std::cout << \"allocation failed\"; } }\n",
        "allocation failed",
        "از چرخهٔ shared_ptr با weak_ptr جلوگیری کنید.",
        "cpp");

    add(725,
        "std::bad_alloc",
        "در این درس «std::bad_alloc» را بررسی می‌کنیم؛ مدیریت حافظهٔ پویا و RAII پایهٔ ایمنی و کارایی در C++ هستند.",
        ["std::bad_alloc: new/delete و new[]/delete[] حافظهٔ پویا را مدیریت می‌کنند اما مستعد نشت و خطا هستند.", "std::bad_alloc: unique_ptr، shared_ptr، weak_ptr و make_unique/make_shared مالکیت را ایمن می‌کنند.", "کاربرد عملی: به‌جای مدیریت خام حافظه از smart pointer و کانتینرهای STL استفاده کنید."],
        "#include <exception>\n#include <iostream>\n\n#include <new>\nint main() { try { throw std::bad_alloc(); } catch (const std::exception& e) { std::cout << e.what(); } }\n",
        "std::bad_alloc",
        "از چرخهٔ shared_ptr با weak_ptr جلوگیری کنید.",
        "cpp");

    add(726,
        "Memory Leaks",
        "در این درس «Memory Leaks» را بررسی می‌کنیم؛ مدیریت حافظهٔ پویا و RAII پایهٔ ایمنی و کارایی در C++ هستند.",
        ["Memory Leaks: new/delete و new[]/delete[] حافظهٔ پویا را مدیریت می‌کنند اما مستعد نشت و خطا هستند.", "Memory Leaks: unique_ptr، shared_ptr، weak_ptr و make_unique/make_shared مالکیت را ایمن می‌کنند.", "کاربرد عملی: به‌جای مدیریت خام حافظه از smart pointer و کانتینرهای STL استفاده کنید."],
        "#include <iostream>\n#include <memory>\n\nint main() {\n    // Allocate with ownership: std::unique_ptr frees memory automatically.\n    auto p = std::make_unique<int>(5);\n    std::cout << *p;\n}\n",
        "5",
        "از چرخهٔ shared_ptr با weak_ptr جلوگیری کنید.",
        "cpp");

    add(727,
        "Dangling Pointers",
        "در این درس «Dangling Pointers» را بررسی می‌کنیم؛ مدیریت حافظهٔ پویا و RAII پایهٔ ایمنی و کارایی در C++ هستند.",
        ["Dangling Pointers: new/delete و new[]/delete[] حافظهٔ پویا را مدیریت می‌کنند اما مستعد نشت و خطا هستند.", "Dangling Pointers: unique_ptr، shared_ptr، weak_ptr و make_unique/make_shared مالکیت را ایمن می‌کنند.", "کاربرد عملی: به‌جای مدیریت خام حافظه از smart pointer و کانتینرهای STL استفاده کنید."],
        "// Focus: Dangling Pointers\n#include <iostream>\n\nint main() {\n    int value = 5;\n    int* p = &value;\n    std::cout << *p; // pointer remains valid while value is alive\n}\n",
        "5",
        "از چرخهٔ shared_ptr با weak_ptr جلوگیری کنید.",
        "cpp");

    add(728,
        "Double Deletion",
        "در این درس «Double Deletion» را بررسی می‌کنیم؛ مدیریت حافظهٔ پویا و RAII پایهٔ ایمنی و کارایی در C++ هستند.",
        ["Double Deletion: new/delete و new[]/delete[] حافظهٔ پویا را مدیریت می‌کنند اما مستعد نشت و خطا هستند.", "Double Deletion: unique_ptr، shared_ptr، weak_ptr و make_unique/make_shared مالکیت را ایمن می‌کنند.", "کاربرد عملی: به‌جای مدیریت خام حافظه از smart pointer و کانتینرهای STL استفاده کنید."],
        "#include <iostream>\n#include <memory>\n\nint main() {\n    // Use unique_ptr so each allocation is deleted exactly once.\n    auto p = std::make_unique<int>(9);\n    std::cout << *p;\n}\n",
        "9",
        "از چرخهٔ shared_ptr با weak_ptr جلوگیری کنید.",
        "cpp");

    add(729,
        "Use-After-Free",
        "در این درس «Use-After-Free» را بررسی می‌کنیم؛ مدیریت حافظهٔ پویا و RAII پایهٔ ایمنی و کارایی در C++ هستند.",
        ["Use-After-Free: new/delete و new[]/delete[] حافظهٔ پویا را مدیریت می‌کنند اما مستعد نشت و خطا هستند.", "Use-After-Free: unique_ptr، shared_ptr، weak_ptr و make_unique/make_shared مالکیت را ایمن می‌کنند.", "کاربرد عملی: به‌جای مدیریت خام حافظه از smart pointer و کانتینرهای STL استفاده کنید."],
        "#include <iostream>\n#include <memory>\n\nint main() {\n    // std::shared_ptr keeps the object alive while references exist.\n    auto p = std::make_shared<int>(4);\n    std::cout << *p;\n}\n",
        "4",
        "از چرخهٔ shared_ptr با weak_ptr جلوگیری کنید.",
        "cpp");

    add(730,
        "Resource Acquisition Is Initialization (RAII)",
        "در این درس «Resource Acquisition Is Initialization (RAII)» را بررسی می‌کنیم؛ مدیریت حافظهٔ پویا و RAII پایهٔ ایمنی و کارایی در C++ هستند.",
        ["Resource Acquisition Is Initialization (RAII): new/delete و new[]/delete[] حافظهٔ پویا را مدیریت می‌کنند اما مستعد نشت و خطا هستند.", "Resource Acquisition Is Initialization (RAII): unique_ptr، shared_ptr، weak_ptr و make_unique/make_shared مالکیت را ایمن می‌کنند.", "کاربرد عملی: به‌جای مدیریت خام حافظه از smart pointer و کانتینرهای STL استفاده کنید."],
        "#include <iostream>\n\nstruct Resource { Resource() { std::cout << \"open \"; } ~Resource() { std::cout << \"close\"; } };\nint main() { Resource r; }\n",
        "open close",
        "از چرخهٔ shared_ptr با weak_ptr جلوگیری کنید.",
        "cpp");

    add(731,
        "Resource Ownership",
        "در این درس «Resource Ownership» را بررسی می‌کنیم؛ مدیریت حافظهٔ پویا و RAII پایهٔ ایمنی و کارایی در C++ هستند.",
        ["Resource Ownership: new/delete و new[]/delete[] حافظهٔ پویا را مدیریت می‌کنند اما مستعد نشت و خطا هستند.", "Resource Ownership: unique_ptr، shared_ptr، weak_ptr و make_unique/make_shared مالکیت را ایمن می‌کنند.", "کاربرد عملی: به‌جای مدیریت خام حافظه از smart pointer و کانتینرهای STL استفاده کنید."],
        "#include <iostream>\n#include <memory>\n\nint main() {\n    auto owner = std::make_unique<int>(8);\nstd::cout << *owner;\n}\n",
        "8",
        "از چرخهٔ shared_ptr با weak_ptr جلوگیری کنید.",
        "cpp");

    add(732,
        "Unique Ownership",
        "در این درس «Unique Ownership» را بررسی می‌کنیم؛ مدیریت حافظهٔ پویا و RAII پایهٔ ایمنی و کارایی در C++ هستند.",
        ["Unique Ownership: new/delete و new[]/delete[] حافظهٔ پویا را مدیریت می‌کنند اما مستعد نشت و خطا هستند.", "Unique Ownership: unique_ptr، shared_ptr، weak_ptr و make_unique/make_shared مالکیت را ایمن می‌کنند.", "کاربرد عملی: به‌جای مدیریت خام حافظه از smart pointer و کانتینرهای STL استفاده کنید."],
        "#include <iostream>\n#include <memory>\n#include <utility>\n\nint main() {\n    auto a = std::make_unique<int>(5);\nauto b = std::move(a);\nstd::cout << (a == nullptr) << \" \" << *b;\n}\n",
        "1 5",
        "از چرخهٔ shared_ptr با weak_ptr جلوگیری کنید.",
        "cpp");

    add(733,
        "Shared Ownership",
        "در این درس «Shared Ownership» را بررسی می‌کنیم؛ مدیریت حافظهٔ پویا و RAII پایهٔ ایمنی و کارایی در C++ هستند.",
        ["Shared Ownership: new/delete و new[]/delete[] حافظهٔ پویا را مدیریت می‌کنند اما مستعد نشت و خطا هستند.", "Shared Ownership: unique_ptr، shared_ptr، weak_ptr و make_unique/make_shared مالکیت را ایمن می‌کنند.", "کاربرد عملی: به‌جای مدیریت خام حافظه از smart pointer و کانتینرهای STL استفاده کنید."],
        "#include <iostream>\n#include <memory>\n\nint main() {\n    auto a = std::make_shared<int>(6);\nauto b = a;\nstd::cout << a.use_count();\n}\n",
        "2",
        "از چرخهٔ shared_ptr با weak_ptr جلوگیری کنید.",
        "cpp");

    add(734,
        "std::unique_ptr",
        "در این درس «std::unique_ptr» را بررسی می‌کنیم؛ مدیریت حافظهٔ پویا و RAII پایهٔ ایمنی و کارایی در C++ هستند.",
        ["std::unique_ptr: new/delete و new[]/delete[] حافظهٔ پویا را مدیریت می‌کنند اما مستعد نشت و خطا هستند.", "std::unique_ptr: unique_ptr، shared_ptr، weak_ptr و make_unique/make_shared مالکیت را ایمن می‌کنند.", "کاربرد عملی: به‌جای مدیریت خام حافظه از smart pointer و کانتینرهای STL استفاده کنید."],
        "#include <iostream>\n#include <memory>\n\nint main() {\n    std::unique_ptr<int> p = std::make_unique<int>(7);\nstd::cout << *p;\n}\n",
        "7",
        "از چرخهٔ shared_ptr با weak_ptr جلوگیری کنید.",
        "cpp");

    add(735,
        "std::shared_ptr",
        "در این درس «std::shared_ptr» را بررسی می‌کنیم؛ مدیریت حافظهٔ پویا و RAII پایهٔ ایمنی و کارایی در C++ هستند.",
        ["std::shared_ptr: new/delete و new[]/delete[] حافظهٔ پویا را مدیریت می‌کنند اما مستعد نشت و خطا هستند.", "std::shared_ptr: unique_ptr، shared_ptr، weak_ptr و make_unique/make_shared مالکیت را ایمن می‌کنند.", "کاربرد عملی: به‌جای مدیریت خام حافظه از smart pointer و کانتینرهای STL استفاده کنید."],
        "#include <iostream>\n#include <memory>\n\nint main() {\n    std::shared_ptr<int> p = std::make_shared<int>(8);\nstd::cout << *p;\n}\n",
        "8",
        "از چرخهٔ shared_ptr با weak_ptr جلوگیری کنید.",
        "cpp");

    add(736,
        "std::weak_ptr",
        "در این درس «std::weak_ptr» را بررسی می‌کنیم؛ مدیریت حافظهٔ پویا و RAII پایهٔ ایمنی و کارایی در C++ هستند.",
        ["std::weak_ptr: new/delete و new[]/delete[] حافظهٔ پویا را مدیریت می‌کنند اما مستعد نشت و خطا هستند.", "std::weak_ptr: unique_ptr، shared_ptr، weak_ptr و make_unique/make_shared مالکیت را ایمن می‌کنند.", "کاربرد عملی: به‌جای مدیریت خام حافظه از smart pointer و کانتینرهای STL استفاده کنید."],
        "#include <iostream>\n#include <memory>\n\nint main() {\n    auto shared = std::make_shared<int>(9);\nstd::weak_ptr<int> weak = shared;\nstd::cout << *weak.lock();\n}\n",
        "9",
        "از چرخهٔ shared_ptr با weak_ptr جلوگیری کنید.",
        "cpp");

    add(737,
        "std::make_unique",
        "در این درس «std::make_unique» را بررسی می‌کنیم؛ مدیریت حافظهٔ پویا و RAII پایهٔ ایمنی و کارایی در C++ هستند.",
        ["std::make_unique: new/delete و new[]/delete[] حافظهٔ پویا را مدیریت می‌کنند اما مستعد نشت و خطا هستند.", "std::make_unique: unique_ptr، shared_ptr، weak_ptr و make_unique/make_shared مالکیت را ایمن می‌کنند.", "کاربرد عملی: به‌جای مدیریت خام حافظه از smart pointer و کانتینرهای STL استفاده کنید."],
        "#include <iostream>\n#include <memory>\n\nint main() {\n    auto p = std::make_unique<int>(10);\nstd::cout << *p;\n}\n",
        "10",
        "از چرخهٔ shared_ptr با weak_ptr جلوگیری کنید.",
        "cpp");

    add(738,
        "std::make_shared",
        "در این درس «std::make_shared» را بررسی می‌کنیم؛ مدیریت حافظهٔ پویا و RAII پایهٔ ایمنی و کارایی در C++ هستند.",
        ["std::make_shared: new/delete و new[]/delete[] حافظهٔ پویا را مدیریت می‌کنند اما مستعد نشت و خطا هستند.", "std::make_shared: unique_ptr، shared_ptr، weak_ptr و make_unique/make_shared مالکیت را ایمن می‌کنند.", "کاربرد عملی: به‌جای مدیریت خام حافظه از smart pointer و کانتینرهای STL استفاده کنید."],
        "#include <iostream>\n#include <memory>\n\nint main() {\n    auto p = std::make_shared<int>(11);\nstd::cout << *p;\n}\n",
        "11",
        "از چرخهٔ shared_ptr با weak_ptr جلوگیری کنید.",
        "cpp");

    add(739,
        "Smart Pointer Custom Deleters",
        "در این درس «Smart Pointer Custom Deleters» را بررسی می‌کنیم؛ مدیریت حافظهٔ پویا و RAII پایهٔ ایمنی و کارایی در C++ هستند.",
        ["Smart Pointer Custom Deleters: new/delete و new[]/delete[] حافظهٔ پویا را مدیریت می‌کنند اما مستعد نشت و خطا هستند.", "Smart Pointer Custom Deleters: unique_ptr، shared_ptr، weak_ptr و make_unique/make_shared مالکیت را ایمن می‌کنند.", "کاربرد عملی: به‌جای مدیریت خام حافظه از smart pointer و کانتینرهای STL استفاده کنید."],
        "#include <iostream>\n#include <memory>\n\nint main() {\n    auto deleter = [](int* p) { delete p; };\nstd::unique_ptr<int, decltype(deleter)> p(new int(12), deleter);\nstd::cout << *p;\n}\n",
        "12",
        "از چرخهٔ shared_ptr با weak_ptr جلوگیری کنید.",
        "cpp");

    add(740,
        "Reference Counting",
        "در این درس «Reference Counting» را بررسی می‌کنیم؛ مدیریت حافظهٔ پویا و RAII پایهٔ ایمنی و کارایی در C++ هستند.",
        ["Reference Counting: new/delete و new[]/delete[] حافظهٔ پویا را مدیریت می‌کنند اما مستعد نشت و خطا هستند.", "Reference Counting: unique_ptr، shared_ptr، weak_ptr و make_unique/make_shared مالکیت را ایمن می‌کنند.", "کاربرد عملی: به‌جای مدیریت خام حافظه از smart pointer و کانتینرهای STL استفاده کنید."],
        "#include <iostream>\n#include <memory>\n\nint main() {\n    auto a = std::make_shared<int>(1);\nauto b = a;\nstd::cout << a.use_count();\n}\n",
        "2",
        "از چرخهٔ shared_ptr با weak_ptr جلوگیری کنید.",
        "cpp");

    add(741,
        "Circular Shared Ownership",
        "در این درس «Circular Shared Ownership» را بررسی می‌کنیم؛ مدیریت حافظهٔ پویا و RAII پایهٔ ایمنی و کارایی در C++ هستند.",
        ["Circular Shared Ownership: new/delete و new[]/delete[] حافظهٔ پویا را مدیریت می‌کنند اما مستعد نشت و خطا هستند.", "Circular Shared Ownership: unique_ptr، shared_ptr، weak_ptr و make_unique/make_shared مالکیت را ایمن می‌کنند.", "کاربرد عملی: به‌جای مدیریت خام حافظه از smart pointer و کانتینرهای STL استفاده کنید."],
        "#include <iostream>\n#include <memory>\n\nint main() {\n    auto a = std::make_shared<int>(1);\nstd::weak_ptr<int> link = a;\nstd::cout << link.use_count();\n}\n",
        "1",
        "از چرخهٔ shared_ptr با weak_ptr جلوگیری کنید.",
        "cpp");

    add(742,
        "std::enable_shared_from_this",
        "در این درس «std::enable_shared_from_this» را بررسی می‌کنیم؛ مدیریت حافظهٔ پویا و RAII پایهٔ ایمنی و کارایی در C++ هستند.",
        ["std::enable_shared_from_this: new/delete و new[]/delete[] حافظهٔ پویا را مدیریت می‌کنند اما مستعد نشت و خطا هستند.", "std::enable_shared_from_this: unique_ptr، shared_ptr، weak_ptr و make_unique/make_shared مالکیت را ایمن می‌کنند.", "کاربرد عملی: به‌جای مدیریت خام حافظه از smart pointer و کانتینرهای STL استفاده کنید."],
        "#include <iostream>\n\n#include <memory>\nstruct Node : std::enable_shared_from_this<Node> { int value = 3; };\nint main() { auto n = std::make_shared<Node>(); std::cout << n->shared_from_this()->value; }\n",
        "3",
        "از چرخهٔ shared_ptr با weak_ptr جلوگیری کنید.",
        "cpp");

    add(743,
        "Custom Memory Management",
        "در این درس «Custom Memory Management» را بررسی می‌کنیم؛ مدیریت حافظهٔ پویا و RAII پایهٔ ایمنی و کارایی در C++ هستند.",
        ["Custom Memory Management: new/delete و new[]/delete[] حافظهٔ پویا را مدیریت می‌کنند اما مستعد نشت و خطا هستند.", "Custom Memory Management: unique_ptr، shared_ptr، weak_ptr و make_unique/make_shared مالکیت را ایمن می‌کنند.", "کاربرد عملی: به‌جای مدیریت خام حافظه از smart pointer و کانتینرهای STL استفاده کنید."],
        "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> buffer(4, 0);\nbuffer[2] = 7;\nstd::cout << buffer[2];\n}\n",
        "7",
        "از چرخهٔ shared_ptr با weak_ptr جلوگیری کنید.",
        "cpp");

    add(744,
        "Allocators",
        "در این درس «Allocators» را بررسی می‌کنیم؛ مدیریت حافظهٔ پویا و RAII پایهٔ ایمنی و کارایی در C++ هستند.",
        ["Allocators: new/delete و new[]/delete[] حافظهٔ پویا را مدیریت می‌کنند اما مستعد نشت و خطا هستند.", "Allocators: unique_ptr، shared_ptr، weak_ptr و make_unique/make_shared مالکیت را ایمن می‌کنند.", "کاربرد عملی: به‌جای مدیریت خام حافظه از smart pointer و کانتینرهای STL استفاده کنید."],
        "#include <iostream>\n#include <memory>\n\nint main() {\n    std::allocator<int> alloc;\nint* p = alloc.allocate(1);\n*p = 5;\nstd::cout << *p;\nalloc.deallocate(p, 1);\n}\n",
        "5",
        "از چرخهٔ shared_ptr با weak_ptr جلوگیری کنید.",
        "cpp");

    add(745,
        "std::allocator",
        "در این درس «std::allocator» را بررسی می‌کنیم؛ مدیریت حافظهٔ پویا و RAII پایهٔ ایمنی و کارایی در C++ هستند.",
        ["std::allocator: new/delete و new[]/delete[] حافظهٔ پویا را مدیریت می‌کنند اما مستعد نشت و خطا هستند.", "std::allocator: unique_ptr، shared_ptr، weak_ptr و make_unique/make_shared مالکیت را ایمن می‌کنند.", "کاربرد عملی: به‌جای مدیریت خام حافظه از smart pointer و کانتینرهای STL استفاده کنید."],
        "#include <iostream>\n#include <memory>\n\nint main() {\n    std::allocator<int> alloc;\nstd::cout << (alloc.max_size() > 0);\n}\n",
        "1",
        "از چرخهٔ shared_ptr با weak_ptr جلوگیری کنید.",
        "cpp");

    add(746,
        "std::pmr",
        "در این درس «std::pmr» را بررسی می‌کنیم؛ مدیریت حافظهٔ پویا و RAII پایهٔ ایمنی و کارایی در C++ هستند.",
        ["std::pmr: new/delete و new[]/delete[] حافظهٔ پویا را مدیریت می‌کنند اما مستعد نشت و خطا هستند.", "std::pmr: unique_ptr، shared_ptr، weak_ptr و make_unique/make_shared مالکیت را ایمن می‌کنند.", "کاربرد عملی: به‌جای مدیریت خام حافظه از smart pointer و کانتینرهای STL استفاده کنید."],
        "#include <iostream>\n#include <memory_resource>\n#include <vector>\n\nint main() {\n    std::pmr::monotonic_buffer_resource pool;\nstd::pmr::vector<int> v{&pool};\nv.push_back(4);\nstd::cout << v[0];\n}\n",
        "4",
        "از چرخهٔ shared_ptr با weak_ptr جلوگیری کنید.",
        "cpp");

    add(747,
        "Memory Resources",
        "در این درس «Memory Resources» را بررسی می‌کنیم؛ مدیریت حافظهٔ پویا و RAII پایهٔ ایمنی و کارایی در C++ هستند.",
        ["Memory Resources: new/delete و new[]/delete[] حافظهٔ پویا را مدیریت می‌کنند اما مستعد نشت و خطا هستند.", "Memory Resources: unique_ptr، shared_ptr، weak_ptr و make_unique/make_shared مالکیت را ایمن می‌کنند.", "کاربرد عملی: به‌جای مدیریت خام حافظه از smart pointer و کانتینرهای STL استفاده کنید."],
        "#include <iostream>\n#include <memory_resource>\n#include <cstddef>\n\nint main() {\n    char buffer[64];\nstd::pmr::monotonic_buffer_resource pool(buffer, sizeof(buffer));\nstd::cout << (pool.upstream_resource() != nullptr);\n}\n",
        "1",
        "از چرخهٔ shared_ptr با weak_ptr جلوگیری کنید.",
        "cpp");

    add(748,
        "Placement New",
        "در این درس «Placement New» را بررسی می‌کنیم؛ مدیریت حافظهٔ پویا و RAII پایهٔ ایمنی و کارایی در C++ هستند.",
        ["Placement New: new/delete و new[]/delete[] حافظهٔ پویا را مدیریت می‌کنند اما مستعد نشت و خطا هستند.", "Placement New: unique_ptr، shared_ptr، weak_ptr و make_unique/make_shared مالکیت را ایمن می‌کنند.", "کاربرد عملی: به‌جای مدیریت خام حافظه از smart pointer و کانتینرهای STL استفاده کنید."],
        "#include <iostream>\n\n#include <new>\nstruct Item { int value = 5; };\nint main() { alignas(Item) unsigned char storage[sizeof(Item)]; Item* p = new (storage) Item(); std::cout << p->value; p->~Item(); }\n",
        "5",
        "از چرخهٔ shared_ptr با weak_ptr جلوگیری کنید.",
        "cpp");

    add(749,
        "Object Lifetime and Storage",
        "در این درس «Object Lifetime and Storage» را بررسی می‌کنیم؛ مدیریت حافظهٔ پویا و RAII پایهٔ ایمنی و کارایی در C++ هستند.",
        ["Object Lifetime and Storage: new/delete و new[]/delete[] حافظهٔ پویا را مدیریت می‌کنند اما مستعد نشت و خطا هستند.", "Object Lifetime and Storage: unique_ptr، shared_ptr، weak_ptr و make_unique/make_shared مالکیت را ایمن می‌کنند.", "کاربرد عملی: به‌جای مدیریت خام حافظه از smart pointer و کانتینرهای STL استفاده کنید."],
        "#include <iostream>\n#include <memory>\n\nint main() {\n    auto p = std::make_unique<int>(5);\nstd::cout << (p != nullptr);\n}\n",
        "1",
        "از چرخهٔ shared_ptr با weak_ptr جلوگیری کنید.",
        "cpp");

    add(750,
        "Memory Management Best Practices",
        "در این درس «Memory Management Best Practices» را بررسی می‌کنیم؛ مدیریت حافظهٔ پویا و RAII پایهٔ ایمنی و کارایی در C++ هستند.",
        ["Memory Management Best Practices: new/delete و new[]/delete[] حافظهٔ پویا را مدیریت می‌کنند اما مستعد نشت و خطا هستند.", "Memory Management Best Practices: unique_ptr، shared_ptr، weak_ptr و make_unique/make_shared مالکیت را ایمن می‌کنند.", "کاربرد عملی: به‌جای مدیریت خام حافظه از smart pointer و کانتینرهای STL استفاده کنید."],
        "#include <iostream>\n#include <memory>\n\nint main() {\n    auto p = std::make_unique<int>(7);\nstd::cout << *p;\n}\n",
        "7",
        "از چرخهٔ shared_ptr با weak_ptr جلوگیری کنید.",
        "cpp");

})();
