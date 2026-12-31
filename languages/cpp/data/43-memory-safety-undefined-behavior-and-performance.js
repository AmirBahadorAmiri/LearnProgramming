(function () {
    const add = cppGroup("43. Memory Safety, Undefined Behavior and Performance");

    add(1197,
        "C++ Memory Model",
        "در این درس «C++ Memory Model» را بررسی می‌کنیم؛ مدل حافظه، رفتار تعریف‌نشده و کارایی از دغدغه‌های اصلی برنامه‌نویسی سیستمی C++ هستند.",
        ["C++ Memory Model: رفتار تعریف‌نشده، خارج از محدوده، use-after-free و data race می‌توانند برنامه را نامعتبر کنند.", "C++ Memory Model: RAII، move semantics، cache locality و بهینه‌سازی کامپایلر کارایی را می‌سازند.", "کاربرد عملی: کد را با ابزارهای تحلیل، sanitizer و benchmark اندازه‌گیری کنید."],
        "#include <iostream>\n#include <atomic>\n\nint main() {\n    std::atomic<int> value{0};\n    value.store(1);\n    std::cout << value.load();\n}\n",
        "1",
        "بهینه‌سازی را فقط بر اساس اندازه‌گیری و پروفایل انجام دهید.",
        "cpp");

    add(1198,
        "Object Representation",
        "در این درس «Object Representation» را بررسی می‌کنیم؛ مدل حافظه، رفتار تعریف‌نشده و کارایی از دغدغه‌های اصلی برنامه‌نویسی سیستمی C++ هستند.",
        ["Object Representation: رفتار تعریف‌نشده، خارج از محدوده، use-after-free و data race می‌توانند برنامه را نامعتبر کنند.", "Object Representation: RAII، move semantics، cache locality و بهینه‌سازی کامپایلر کارایی را می‌سازند.", "کاربرد عملی: کد را با ابزارهای تحلیل، sanitizer و benchmark اندازه‌گیری کنید."],
        "#include <iostream>\n\nint main() {\n    int value = 1;\n    unsigned char* bytes = reinterpret_cast<unsigned char*>(&value);\n    bool nonZero = false;\n    for (unsigned i = 0; i < sizeof(value); ++i) if (bytes[i] != 0) nonZero = true;\n    std::cout << nonZero;\n}\n",
        "1",
        "بهینه‌سازی را فقط بر اساس اندازه‌گیری و پروفایل انجام دهید.",
        "cpp");

    add(1199,
        "Object Lifetime",
        "در این درس «Object Lifetime» را بررسی می‌کنیم؛ مدل حافظه، رفتار تعریف‌نشده و کارایی از دغدغه‌های اصلی برنامه‌نویسی سیستمی C++ هستند.",
        ["Object Lifetime: رفتار تعریف‌نشده، خارج از محدوده، use-after-free و data race می‌توانند برنامه را نامعتبر کنند.", "Object Lifetime: RAII، move semantics، cache locality و بهینه‌سازی کامپایلر کارایی را می‌سازند.", "کاربرد عملی: کد را با ابزارهای تحلیل، sanitizer و benchmark اندازه‌گیری کنید."],
        "// Focus: Object Lifetime\n#include <iostream>\n\nstruct Life { Life() { std::cout << \"+ \"; } ~Life() { std::cout << \"-\"; } };\nint main() { { Life a; } std::cout << \"end\"; }\n",
        "+ -end",
        "بهینه‌سازی را فقط بر اساس اندازه‌گیری و پروفایل انجام دهید.",
        "cpp");

    add(1200,
        "Alignment",
        "در این درس «Alignment» را بررسی می‌کنیم؛ مدل حافظه، رفتار تعریف‌نشده و کارایی از دغدغه‌های اصلی برنامه‌نویسی سیستمی C++ هستند.",
        ["Alignment: رفتار تعریف‌نشده، خارج از محدوده، use-after-free و data race می‌توانند برنامه را نامعتبر کنند.", "Alignment: RAII، move semantics، cache locality و بهینه‌سازی کامپایلر کارایی را می‌سازند.", "کاربرد عملی: کد را با ابزارهای تحلیل، sanitizer و benchmark اندازه‌گیری کنید."],
        "#include <iostream>\n\nint main() {\n    struct alignas(16) Vec { float x, y, z, w; };\n    std::cout << alignof(Vec);\n}\n",
        "16",
        "بهینه‌سازی را فقط بر اساس اندازه‌گیری و پروفایل انجام دهید.",
        "cpp");

    add(1201,
        "Strict Aliasing",
        "در این درس «Strict Aliasing» را بررسی می‌کنیم؛ مدل حافظه، رفتار تعریف‌نشده و کارایی از دغدغه‌های اصلی برنامه‌نویسی سیستمی C++ هستند.",
        ["Strict Aliasing: رفتار تعریف‌نشده، خارج از محدوده، use-after-free و data race می‌توانند برنامه را نامعتبر کنند.", "Strict Aliasing: RAII، move semantics، cache locality و بهینه‌سازی کامپایلر کارایی را می‌سازند.", "کاربرد عملی: کد را با ابزارهای تحلیل، sanitizer و benchmark اندازه‌گیری کنید."],
        "#include <iostream>\n\nint main() {\n    int value = 5;\n    std::cout << value; // avoid accessing objects through unrelated pointer types\n}\n",
        "5",
        "بهینه‌سازی را فقط بر اساس اندازه‌گیری و پروفایل انجام دهید.",
        "cpp");

    add(1202,
        "Pointer Provenance Concepts",
        "در این درس «Pointer Provenance Concepts» را بررسی می‌کنیم؛ مدل حافظه، رفتار تعریف‌نشده و کارایی از دغدغه‌های اصلی برنامه‌نویسی سیستمی C++ هستند.",
        ["Pointer Provenance Concepts: رفتار تعریف‌نشده، خارج از محدوده، use-after-free و data race می‌توانند برنامه را نامعتبر کنند.", "Pointer Provenance Concepts: RAII، move semantics، cache locality و بهینه‌سازی کامپایلر کارایی را می‌سازند.", "کاربرد عملی: کد را با ابزارهای تحلیل، sanitizer و benchmark اندازه‌گیری کنید."],
        "#include <iostream>\n\nint main() {\n    int values[2] = {1, 2};\n    int* p = values;\n    std::cout << p[0];\n}\n",
        "1",
        "بهینه‌سازی را فقط بر اساس اندازه‌گیری و پروفایل انجام دهید.",
        "cpp");

    add(1203,
        "Undefined Behavior",
        "در این درس «Undefined Behavior» را بررسی می‌کنیم؛ مدل حافظه، رفتار تعریف‌نشده و کارایی از دغدغه‌های اصلی برنامه‌نویسی سیستمی C++ هستند.",
        ["Undefined Behavior: رفتار تعریف‌نشده، خارج از محدوده، use-after-free و data race می‌توانند برنامه را نامعتبر کنند.", "Undefined Behavior: RAII، move semantics، cache locality و بهینه‌سازی کامپایلر کارایی را می‌سازند.", "کاربرد عملی: کد را با ابزارهای تحلیل، sanitizer و benchmark اندازه‌گیری کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Undefined behavior means the standard imposes no requirements on the program.\";\n}\n",
        "Undefined behavior means the standard imposes no requirements on the program.",
        "بهینه‌سازی را فقط بر اساس اندازه‌گیری و پروفایل انجام دهید.",
        "cpp");

    add(1204,
        "Unspecified Behavior",
        "در این درس «Unspecified Behavior» را بررسی می‌کنیم؛ مدل حافظه، رفتار تعریف‌نشده و کارایی از دغدغه‌های اصلی برنامه‌نویسی سیستمی C++ هستند.",
        ["Unspecified Behavior: رفتار تعریف‌نشده، خارج از محدوده، use-after-free و data race می‌توانند برنامه را نامعتبر کنند.", "Unspecified Behavior: RAII، move semantics، cache locality و بهینه‌سازی کامپایلر کارایی را می‌سازند.", "کاربرد عملی: کد را با ابزارهای تحلیل، sanitizer و benchmark اندازه‌گیری کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Unspecified behavior allows multiple valid outcomes, such as argument evaluation order.\";\n}\n",
        "Unspecified behavior allows multiple valid outcomes, such as argument evaluation order.",
        "بهینه‌سازی را فقط بر اساس اندازه‌گیری و پروفایل انجام دهید.",
        "cpp");

    add(1205,
        "Implementation-Defined Behavior",
        "در این درس «Implementation-Defined Behavior» را بررسی می‌کنیم؛ مدل حافظه، رفتار تعریف‌نشده و کارایی از دغدغه‌های اصلی برنامه‌نویسی سیستمی C++ هستند.",
        ["Implementation-Defined Behavior: رفتار تعریف‌نشده، خارج از محدوده، use-after-free و data race می‌توانند برنامه را نامعتبر کنند.", "Implementation-Defined Behavior: RAII، move semantics، cache locality و بهینه‌سازی کامپایلر کارایی را می‌سازند.", "کاربرد عملی: کد را با ابزارهای تحلیل، sanitizer و benchmark اندازه‌گیری کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << (sizeof(long) >= 4);\n}\n",
        "1",
        "بهینه‌سازی را فقط بر اساس اندازه‌گیری و پروفایل انجام دهید.",
        "cpp");

    add(1206,
        "Signed Integer Overflow",
        "در این درس «Signed Integer Overflow» را بررسی می‌کنیم؛ مدل حافظه، رفتار تعریف‌نشده و کارایی از دغدغه‌های اصلی برنامه‌نویسی سیستمی C++ هستند.",
        ["Signed Integer Overflow: رفتار تعریف‌نشده، خارج از محدوده، use-after-free و data race می‌توانند برنامه را نامعتبر کنند.", "Signed Integer Overflow: RAII، move semantics، cache locality و بهینه‌سازی کامپایلر کارایی را می‌سازند.", "کاربرد عملی: کد را با ابزارهای تحلیل، sanitizer و benchmark اندازه‌گیری کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Signed overflow is undefined; use checked arithmetic or wider types.\";\n}\n",
        "Signed overflow is undefined; use checked arithmetic or wider types.",
        "بهینه‌سازی را فقط بر اساس اندازه‌گیری و پروفایل انجام دهید.",
        "cpp");

    add(1207,
        "Invalid Pointer Arithmetic",
        "در این درس «Invalid Pointer Arithmetic» را بررسی می‌کنیم؛ مدل حافظه، رفتار تعریف‌نشده و کارایی از دغدغه‌های اصلی برنامه‌نویسی سیستمی C++ هستند.",
        ["Invalid Pointer Arithmetic: رفتار تعریف‌نشده، خارج از محدوده، use-after-free و data race می‌توانند برنامه را نامعتبر کنند.", "Invalid Pointer Arithmetic: RAII، move semantics، cache locality و بهینه‌سازی کامپایلر کارایی را می‌سازند.", "کاربرد عملی: کد را با ابزارهای تحلیل، sanitizer و benchmark اندازه‌گیری کنید."],
        "#include <iostream>\n\nint main() {\n    int values[3] = {1, 2, 3};\n    int* p = values + 2;\n    std::cout << *p;\n}\n",
        "3",
        "بهینه‌سازی را فقط بر اساس اندازه‌گیری و پروفایل انجام دهید.",
        "cpp");

    add(1208,
        "Out-of-Bounds Access",
        "در این درس «Out-of-Bounds Access» را بررسی می‌کنیم؛ مدل حافظه، رفتار تعریف‌نشده و کارایی از دغدغه‌های اصلی برنامه‌نویسی سیستمی C++ هستند.",
        ["Out-of-Bounds Access: رفتار تعریف‌نشده، خارج از محدوده، use-after-free و data race می‌توانند برنامه را نامعتبر کنند.", "Out-of-Bounds Access: RAII، move semantics، cache locality و بهینه‌سازی کامپایلر کارایی را می‌سازند.", "کاربرد عملی: کد را با ابزارهای تحلیل، sanitizer و benchmark اندازه‌گیری کنید."],
        "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> v{1, 2, 3};\n    std::cout << v.at(1);\n}\n",
        "2",
        "بهینه‌سازی را فقط بر اساس اندازه‌گیری و پروفایل انجام دهید.",
        "cpp");

    add(1209,
        "Use-After-Free",
        "در این درس «Use-After-Free» را بررسی می‌کنیم؛ مدل حافظه، رفتار تعریف‌نشده و کارایی از دغدغه‌های اصلی برنامه‌نویسی سیستمی C++ هستند.",
        ["Use-After-Free: رفتار تعریف‌نشده، خارج از محدوده، use-after-free و data race می‌توانند برنامه را نامعتبر کنند.", "Use-After-Free: RAII، move semantics، cache locality و بهینه‌سازی کامپایلر کارایی را می‌سازند.", "کاربرد عملی: کد را با ابزارهای تحلیل، sanitizer و benchmark اندازه‌گیری کنید."],
        "// Focus: Use-After-Free\n#include <iostream>\n#include <memory>\n\nint main() {\n    // std::shared_ptr keeps the object alive while references exist.\n    auto p = std::make_shared<int>(4);\n    std::cout << *p;\n}\n",
        "4",
        "بهینه‌سازی را فقط بر اساس اندازه‌گیری و پروفایل انجام دهید.",
        "cpp");

    add(1210,
        "Data Race Undefined Behavior",
        "در این درس «Data Race Undefined Behavior» را بررسی می‌کنیم؛ مدل حافظه، رفتار تعریف‌نشده و کارایی از دغدغه‌های اصلی برنامه‌نویسی سیستمی C++ هستند.",
        ["Data Race Undefined Behavior: رفتار تعریف‌نشده، خارج از محدوده، use-after-free و data race می‌توانند برنامه را نامعتبر کنند.", "Data Race Undefined Behavior: RAII، move semantics، cache locality و بهینه‌سازی کامپایلر کارایی را می‌سازند.", "کاربرد عملی: کد را با ابزارهای تحلیل، sanitizer و benchmark اندازه‌گیری کنید."],
        "// Focus: Data Race Undefined Behavior\n#include <iostream>\n#include <atomic>\n\nint main() {\n    std::atomic<int> value{0};\n    value.fetch_add(1);\n    std::cout << value.load();\n}\n",
        "1",
        "بهینه‌سازی را فقط بر اساس اندازه‌گیری و پروفایل انجام دهید.",
        "cpp");

    add(1211,
        "Resource Leaks",
        "در این درس «Resource Leaks» را بررسی می‌کنیم؛ مدل حافظه، رفتار تعریف‌نشده و کارایی از دغدغه‌های اصلی برنامه‌نویسی سیستمی C++ هستند.",
        ["Resource Leaks: رفتار تعریف‌نشده، خارج از محدوده، use-after-free و data race می‌توانند برنامه را نامعتبر کنند.", "Resource Leaks: RAII، move semantics، cache locality و بهینه‌سازی کامپایلر کارایی را می‌سازند.", "کاربرد عملی: کد را با ابزارهای تحلیل، sanitizer و benchmark اندازه‌گیری کنید."],
        "#include <iostream>\n#include <memory>\n\nint main() {\n    auto p = std::make_unique<int>(5);\n    std::cout << *p;\n}\n",
        "5",
        "بهینه‌سازی را فقط بر اساس اندازه‌گیری و پروفایل انجام دهید.",
        "cpp");

    add(1212,
        "RAII and Resource Safety",
        "در این درس «RAII and Resource Safety» را بررسی می‌کنیم؛ مدل حافظه، رفتار تعریف‌نشده و کارایی از دغدغه‌های اصلی برنامه‌نویسی سیستمی C++ هستند.",
        ["RAII and Resource Safety: رفتار تعریف‌نشده، خارج از محدوده، use-after-free و data race می‌توانند برنامه را نامعتبر کنند.", "RAII and Resource Safety: RAII، move semantics، cache locality و بهینه‌سازی کامپایلر کارایی را می‌سازند.", "کاربرد عملی: کد را با ابزارهای تحلیل، sanitizer و benchmark اندازه‌گیری کنید."],
        "#include <iostream>\n\nstruct Guard { ~Guard() { std::cout << \"released\"; } };\nint main() { Guard g; std::cout << \"using \"; }\n",
        "using released",
        "بهینه‌سازی را فقط بر اساس اندازه‌گیری و پروفایل انجام دهید.",
        "cpp");

    add(1213,
        "Exception Safety",
        "در این درس «Exception Safety» را بررسی می‌کنیم؛ مدل حافظه، رفتار تعریف‌نشده و کارایی از دغدغه‌های اصلی برنامه‌نویسی سیستمی C++ هستند.",
        ["Exception Safety: رفتار تعریف‌نشده، خارج از محدوده، use-after-free و data race می‌توانند برنامه را نامعتبر کنند.", "Exception Safety: RAII، move semantics، cache locality و بهینه‌سازی کامپایلر کارایی را می‌سازند.", "کاربرد عملی: کد را با ابزارهای تحلیل، sanitizer و benchmark اندازه‌گیری کنید."],
        "#include <iostream>\n\nint main() { try { throw 1; } catch (...) { std::cout << \"safe state\"; } }\n",
        "safe state",
        "بهینه‌سازی را فقط بر اساس اندازه‌گیری و پروفایل انجام دهید.",
        "cpp");

    add(1214,
        "Move Semantics and Performance",
        "در این درس «Move Semantics and Performance» را بررسی می‌کنیم؛ مدل حافظه، رفتار تعریف‌نشده و کارایی از دغدغه‌های اصلی برنامه‌نویسی سیستمی C++ هستند.",
        ["Move Semantics and Performance: رفتار تعریف‌نشده، خارج از محدوده، use-after-free و data race می‌توانند برنامه را نامعتبر کنند.", "Move Semantics and Performance: RAII، move semantics، cache locality و بهینه‌سازی کامپایلر کارایی را می‌سازند.", "کاربرد عملی: کد را با ابزارهای تحلیل، sanitizer و benchmark اندازه‌گیری کنید."],
        "#include <iostream>\n#include <string>\n#include <utility>\n\nint main() {\n    std::string a = \"long text\";\n    std::string b = std::move(a);\n    std::cout << b;\n}\n",
        "long text",
        "بهینه‌سازی را فقط بر اساس اندازه‌گیری و پروفایل انجام دهید.",
        "cpp");

    add(1215,
        "Copy Elision and Performance",
        "در این درس «Copy Elision and Performance» را بررسی می‌کنیم؛ مدل حافظه، رفتار تعریف‌نشده و کارایی از دغدغه‌های اصلی برنامه‌نویسی سیستمی C++ هستند.",
        ["Copy Elision and Performance: رفتار تعریف‌نشده، خارج از محدوده، use-after-free و data race می‌توانند برنامه را نامعتبر کنند.", "Copy Elision and Performance: RAII، move semantics، cache locality و بهینه‌سازی کامپایلر کارایی را می‌سازند.", "کاربرد عملی: کد را با ابزارهای تحلیل، sanitizer و benchmark اندازه‌گیری کنید."],
        "#include <iostream>\n\nstruct Box { Box() = default; Box(const Box&) = delete; };\nint main() { Box b = Box(); (void)b; std::cout << \"elided\"; }\n",
        "elided",
        "بهینه‌سازی را فقط بر اساس اندازه‌گیری و پروفایل انجام دهید.",
        "cpp");

    add(1216,
        "Cache Locality",
        "در این درس «Cache Locality» را بررسی می‌کنیم؛ مدل حافظه، رفتار تعریف‌نشده و کارایی از دغدغه‌های اصلی برنامه‌نویسی سیستمی C++ هستند.",
        ["Cache Locality: رفتار تعریف‌نشده، خارج از محدوده، use-after-free و data race می‌توانند برنامه را نامعتبر کنند.", "Cache Locality: RAII، move semantics، cache locality و بهینه‌سازی کامپایلر کارایی را می‌سازند.", "کاربرد عملی: کد را با ابزارهای تحلیل، sanitizer و benchmark اندازه‌گیری کنید."],
        "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> data(4, 1);\n    int sum = 0;\n    for (int v : data) sum += v;\n    std::cout << sum;\n}\n",
        "4",
        "بهینه‌سازی را فقط بر اساس اندازه‌گیری و پروفایل انجام دهید.",
        "cpp");

    add(1217,
        "Memory Allocation Performance",
        "در این درس «Memory Allocation Performance» را بررسی می‌کنیم؛ مدل حافظه، رفتار تعریف‌نشده و کارایی از دغدغه‌های اصلی برنامه‌نویسی سیستمی C++ هستند.",
        ["Memory Allocation Performance: رفتار تعریف‌نشده، خارج از محدوده، use-after-free و data race می‌توانند برنامه را نامعتبر کنند.", "Memory Allocation Performance: RAII، move semantics، cache locality و بهینه‌سازی کامپایلر کارایی را می‌سازند.", "کاربرد عملی: کد را با ابزارهای تحلیل، sanitizer و benchmark اندازه‌گیری کنید."],
        "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> v;\n    v.reserve(100);\n    v.push_back(1);\n    std::cout << (v.capacity() >= 100);\n}\n",
        "1",
        "بهینه‌سازی را فقط بر اساس اندازه‌گیری و پروفایل انجام دهید.",
        "cpp");

    add(1218,
        "Data-Oriented Design",
        "در این درس «Data-Oriented Design» را بررسی می‌کنیم؛ مدل حافظه، رفتار تعریف‌نشده و کارایی از دغدغه‌های اصلی برنامه‌نویسی سیستمی C++ هستند.",
        ["Data-Oriented Design: رفتار تعریف‌نشده، خارج از محدوده، use-after-free و data race می‌توانند برنامه را نامعتبر کنند.", "Data-Oriented Design: RAII، move semantics، cache locality و بهینه‌سازی کامپایلر کارایی را می‌سازند.", "کاربرد عملی: کد را با ابزارهای تحلیل، sanitizer و benchmark اندازه‌گیری کنید."],
        "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> xs{1, 2, 3};\n    std::vector<int> ys{4, 5, 6};\n    std::cout << xs[1] + ys[1];\n}\n",
        "7",
        "بهینه‌سازی را فقط بر اساس اندازه‌گیری و پروفایل انجام دهید.",
        "cpp");

    add(1219,
        "Profiling",
        "در این درس «Profiling» را بررسی می‌کنیم؛ مدل حافظه، رفتار تعریف‌نشده و کارایی از دغدغه‌های اصلی برنامه‌نویسی سیستمی C++ هستند.",
        ["Profiling: رفتار تعریف‌نشده، خارج از محدوده، use-after-free و data race می‌توانند برنامه را نامعتبر کنند.", "Profiling: RAII، move semantics، cache locality و بهینه‌سازی کامپایلر کارایی را می‌سازند.", "کاربرد عملی: کد را با ابزارهای تحلیل، sanitizer و benchmark اندازه‌گیری کنید."],
        "perf record -g ./app && perf report",
        "# Samples: 120  of event 'cycles'",
        "بهینه‌سازی را فقط بر اساس اندازه‌گیری و پروفایل انجام دهید.",
        "bash");

    add(1220,
        "Benchmarking",
        "در این درس «Benchmarking» را بررسی می‌کنیم؛ مدل حافظه، رفتار تعریف‌نشده و کارایی از دغدغه‌های اصلی برنامه‌نویسی سیستمی C++ هستند.",
        ["Benchmarking: رفتار تعریف‌نشده، خارج از محدوده، use-after-free و data race می‌توانند برنامه را نامعتبر کنند.", "Benchmarking: RAII، move semantics، cache locality و بهینه‌سازی کامپایلر کارایی را می‌سازند.", "کاربرد عملی: کد را با ابزارهای تحلیل، sanitizer و benchmark اندازه‌گیری کنید."],
        "./benchmark --iterations=1000",
        "median: 1.42 ms/op",
        "بهینه‌سازی را فقط بر اساس اندازه‌گیری و پروفایل انجام دهید.",
        "bash");

    add(1221,
        "Compiler Optimization",
        "در این درس «Compiler Optimization» را بررسی می‌کنیم؛ مدل حافظه، رفتار تعریف‌نشده و کارایی از دغدغه‌های اصلی برنامه‌نویسی سیستمی C++ هستند.",
        ["Compiler Optimization: رفتار تعریف‌نشده، خارج از محدوده، use-after-free و data race می‌توانند برنامه را نامعتبر کنند.", "Compiler Optimization: RAII، move semantics، cache locality و بهینه‌سازی کامپایلر کارایی را می‌سازند.", "کاربرد عملی: کد را با ابزارهای تحلیل، sanitizer و benchmark اندازه‌گیری کنید."],
        "g++ -O3 -march=native main.cpp -o app",
        "(enables aggressive optimization for the host CPU)",
        "بهینه‌سازی را فقط بر اساس اندازه‌گیری و پروفایل انجام دهید.",
        "bash");

    add(1222,
        "Link-Time Optimization",
        "در این درس «Link-Time Optimization» را بررسی می‌کنیم؛ مدل حافظه، رفتار تعریف‌نشده و کارایی از دغدغه‌های اصلی برنامه‌نویسی سیستمی C++ هستند.",
        ["Link-Time Optimization: رفتار تعریف‌نشده، خارج از محدوده، use-after-free و data race می‌توانند برنامه را نامعتبر کنند.", "Link-Time Optimization: RAII، move semantics، cache locality و بهینه‌سازی کامپایلر کارایی را می‌سازند.", "کاربرد عملی: کد را با ابزارهای تحلیل، sanitizer و benchmark اندازه‌گیری کنید."],
        "g++ -flto -O2 main.cpp math.cpp -o app",
        "(enables cross-translation-unit optimization)",
        "بهینه‌سازی را فقط بر اساس اندازه‌گیری و پروفایل انجام دهید.",
        "bash");

    add(1223,
        "Profile-Guided Optimization",
        "در این درس «Profile-Guided Optimization» را بررسی می‌کنیم؛ مدل حافظه، رفتار تعریف‌نشده و کارایی از دغدغه‌های اصلی برنامه‌نویسی سیستمی C++ هستند.",
        ["Profile-Guided Optimization: رفتار تعریف‌نشده، خارج از محدوده، use-after-free و data race می‌توانند برنامه را نامعتبر کنند.", "Profile-Guided Optimization: RAII، move semantics، cache locality و بهینه‌سازی کامپایلر کارایی را می‌سازند.", "کاربرد عملی: کد را با ابزارهای تحلیل، sanitizer و benchmark اندازه‌گیری کنید."],
        "g++ -fprofile-generate main.cpp -o app && ./app && g++ -fprofile-use main.cpp -o app",
        "(collects and applies profile data)",
        "بهینه‌سازی را فقط بر اساس اندازه‌گیری و پروفایل انجام دهید.",
        "bash");

    add(1224,
        "SIMD and Vectorization",
        "در این درس «SIMD and Vectorization» را بررسی می‌کنیم؛ مدل حافظه، رفتار تعریف‌نشده و کارایی از دغدغه‌های اصلی برنامه‌نویسی سیستمی C++ هستند.",
        ["SIMD and Vectorization: رفتار تعریف‌نشده، خارج از محدوده، use-after-free و data race می‌توانند برنامه را نامعتبر کنند.", "SIMD and Vectorization: RAII، move semantics، cache locality و بهینه‌سازی کامپایلر کارایی را می‌سازند.", "کاربرد عملی: کد را با ابزارهای تحلیل، sanitizer و benchmark اندازه‌گیری کنید."],
        "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<float> a{1, 2, 3, 4};\n    float sum = 0;\n    for (float v : a) sum += v;\n    std::cout << sum;\n}\n",
        "10",
        "بهینه‌سازی را فقط بر اساس اندازه‌گیری و پروفایل انجام دهید.",
        "cpp");

    add(1225,
        "Performance Best Practices",
        "در این درس «Performance Best Practices» را بررسی می‌کنیم؛ مدل حافظه، رفتار تعریف‌نشده و کارایی از دغدغه‌های اصلی برنامه‌نویسی سیستمی C++ هستند.",
        ["Performance Best Practices: رفتار تعریف‌نشده، خارج از محدوده، use-after-free و data race می‌توانند برنامه را نامعتبر کنند.", "Performance Best Practices: RAII، move semantics، cache locality و بهینه‌سازی کامپایلر کارایی را می‌سازند.", "کاربرد عملی: کد را با ابزارهای تحلیل، sanitizer و benchmark اندازه‌گیری کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Measure first, choose good algorithms, and avoid unnecessary allocations.\";\n}\n",
        "Measure first, choose good algorithms, and avoid unnecessary allocations.",
        "بهینه‌سازی را فقط بر اساس اندازه‌گیری و پروفایل انجام دهید.",
        "cpp");

})();
