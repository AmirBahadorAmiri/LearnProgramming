(function () {
    const add = cppGroup("41. Build Systems, Libraries and Packaging");

    add(1130,
        "C++ Build Systems",
        "در این درس «C++ Build Systems» را بررسی می‌کنیم؛ سیستم‌های ساخت، کتابخانه‌ها و بسته‌ها پروژه‌های واقعی C++ را مقیاس‌پذیر می‌کنند.",
        ["C++ Build Systems: Make، CMake، Ninja و Meson فرآیند ساخت را خودکار می‌کنند و vcpkg/Conan وابستگی‌ها را مدیریت می‌کنند.", "C++ Build Systems: کتابخانه‌های static/shared، ABI و مسیرهای جستجو جزئیات پیوند و توزیع هستند.", "کاربرد عملی: CMake را با target-based design و presetهای قابل‌تکرار سازماندهی کنید."],
        "cmake -S . -B build && cmake --build build",
        "[ 50%] Building CXX object CMakeFiles/app.dir/main.cpp.o\n[100%] Linking CXX executable app\nBuilt target app",
        "پرچم‌های هشدار و بهینه‌سازی را برای Debug و Release جداگانه تنظیم کنید.",
        "bash");

    add(1131,
        "Compiler Command-Line Options",
        "در این درس «Compiler Command-Line Options» را بررسی می‌کنیم؛ سیستم‌های ساخت، کتابخانه‌ها و بسته‌ها پروژه‌های واقعی C++ را مقیاس‌پذیر می‌کنند.",
        ["Compiler Command-Line Options: Make، CMake، Ninja و Meson فرآیند ساخت را خودکار می‌کنند و vcpkg/Conan وابستگی‌ها را مدیریت می‌کنند.", "Compiler Command-Line Options: کتابخانه‌های static/shared، ABI و مسیرهای جستجو جزئیات پیوند و توزیع هستند.", "کاربرد عملی: CMake را با target-based design و presetهای قابل‌تکرار سازماندهی کنید."],
        "// Focus: Compiler Command-Line Options\ng++ -std=c++20 -Wall -Wextra -O2 main.cpp -o app",
        "(compiles main.cpp with C++20, warnings, and optimization)",
        "پرچم‌های هشدار و بهینه‌سازی را برای Debug و Release جداگانه تنظیم کنید.",
        "bash");

    add(1132,
        "Warning Flags",
        "در این درس «Warning Flags» را بررسی می‌کنیم؛ سیستم‌های ساخت، کتابخانه‌ها و بسته‌ها پروژه‌های واقعی C++ را مقیاس‌پذیر می‌کنند.",
        ["Warning Flags: Make، CMake، Ninja و Meson فرآیند ساخت را خودکار می‌کنند و vcpkg/Conan وابستگی‌ها را مدیریت می‌کنند.", "Warning Flags: کتابخانه‌های static/shared، ABI و مسیرهای جستجو جزئیات پیوند و توزیع هستند.", "کاربرد عملی: CMake را با target-based design و presetهای قابل‌تکرار سازماندهی کنید."],
        "g++ -Wall -Wextra -Wpedantic -Wconversion main.cpp -o app",
        "(enables strict warning sets)",
        "پرچم‌های هشدار و بهینه‌سازی را برای Debug و Release جداگانه تنظیم کنید.",
        "bash");

    add(1133,
        "Optimization Flags",
        "در این درس «Optimization Flags» را بررسی می‌کنیم؛ سیستم‌های ساخت، کتابخانه‌ها و بسته‌ها پروژه‌های واقعی C++ را مقیاس‌پذیر می‌کنند.",
        ["Optimization Flags: Make، CMake، Ninja و Meson فرآیند ساخت را خودکار می‌کنند و vcpkg/Conan وابستگی‌ها را مدیریت می‌کنند.", "Optimization Flags: کتابخانه‌های static/shared، ABI و مسیرهای جستجو جزئیات پیوند و توزیع هستند.", "کاربرد عملی: CMake را با target-based design و presetهای قابل‌تکرار سازماندهی کنید."],
        "g++ -O2 main.cpp -o app",
        "(enables common runtime optimizations)",
        "پرچم‌های هشدار و بهینه‌سازی را برای Debug و Release جداگانه تنظیم کنید.",
        "bash");

    add(1134,
        "Debug Symbols",
        "در این درس «Debug Symbols» را بررسی می‌کنیم؛ سیستم‌های ساخت، کتابخانه‌ها و بسته‌ها پروژه‌های واقعی C++ را مقیاس‌پذیر می‌کنند.",
        ["Debug Symbols: Make، CMake، Ninja و Meson فرآیند ساخت را خودکار می‌کنند و vcpkg/Conan وابستگی‌ها را مدیریت می‌کنند.", "Debug Symbols: کتابخانه‌های static/shared، ABI و مسیرهای جستجو جزئیات پیوند و توزیع هستند.", "کاربرد عملی: CMake را با target-based design و presetهای قابل‌تکرار سازماندهی کنید."],
        "g++ -g -O0 main.cpp -o app-debug",
        "(includes debug symbols and disables optimization)",
        "پرچم‌های هشدار و بهینه‌سازی را برای Debug و Release جداگانه تنظیم کنید.",
        "bash");

    add(1135,
        "Linking Options",
        "در این درس «Linking Options» را بررسی می‌کنیم؛ سیستم‌های ساخت، کتابخانه‌ها و بسته‌ها پروژه‌های واقعی C++ را مقیاس‌پذیر می‌کنند.",
        ["Linking Options: Make، CMake، Ninja و Meson فرآیند ساخت را خودکار می‌کنند و vcpkg/Conan وابستگی‌ها را مدیریت می‌کنند.", "Linking Options: کتابخانه‌های static/shared، ABI و مسیرهای جستجو جزئیات پیوند و توزیع هستند.", "کاربرد عملی: CMake را با target-based design و presetهای قابل‌تکرار سازماندهی کنید."],
        "g++ main.cpp -L./lib -lmylib -o app",
        "(links mylib from ./lib)",
        "پرچم‌های هشدار و بهینه‌سازی را برای Debug و Release جداگانه تنظیم کنید.",
        "bash");

    add(1136,
        "Static Libraries",
        "در این درس «Static Libraries» را بررسی می‌کنیم؛ سیستم‌های ساخت، کتابخانه‌ها و بسته‌ها پروژه‌های واقعی C++ را مقیاس‌پذیر می‌کنند.",
        ["Static Libraries: Make، CMake، Ninja و Meson فرآیند ساخت را خودکار می‌کنند و vcpkg/Conan وابستگی‌ها را مدیریت می‌کنند.", "Static Libraries: کتابخانه‌های static/shared، ABI و مسیرهای جستجو جزئیات پیوند و توزیع هستند.", "کاربرد عملی: CMake را با target-based design و presetهای قابل‌تکرار سازماندهی کنید."],
        "ar rcs libmath.a math.o\ng++ main.cpp libmath.a -o app",
        "(creates and links a static archive)",
        "پرچم‌های هشدار و بهینه‌سازی را برای Debug و Release جداگانه تنظیم کنید.",
        "bash");

    add(1137,
        "Shared Libraries",
        "در این درس «Shared Libraries» را بررسی می‌کنیم؛ سیستم‌های ساخت، کتابخانه‌ها و بسته‌ها پروژه‌های واقعی C++ را مقیاس‌پذیر می‌کنند.",
        ["Shared Libraries: Make، CMake، Ninja و Meson فرآیند ساخت را خودکار می‌کنند و vcpkg/Conan وابستگی‌ها را مدیریت می‌کنند.", "Shared Libraries: کتابخانه‌های static/shared، ABI و مسیرهای جستجو جزئیات پیوند و توزیع هستند.", "کاربرد عملی: CMake را با target-based design و presetهای قابل‌تکرار سازماندهی کنید."],
        "g++ -shared -fPIC math.cpp -o libmath.so\ng++ main.cpp -L. -lmath -o app",
        "(builds and links a shared library)",
        "پرچم‌های هشدار و بهینه‌سازی را برای Debug و Release جداگانه تنظیم کنید.",
        "bash");

    add(1138,
        "Dynamic Libraries",
        "در این درس «Dynamic Libraries» را بررسی می‌کنیم؛ سیستم‌های ساخت، کتابخانه‌ها و بسته‌ها پروژه‌های واقعی C++ را مقیاس‌پذیر می‌کنند.",
        ["Dynamic Libraries: Make، CMake، Ninja و Meson فرآیند ساخت را خودکار می‌کنند و vcpkg/Conan وابستگی‌ها را مدیریت می‌کنند.", "Dynamic Libraries: کتابخانه‌های static/shared، ABI و مسیرهای جستجو جزئیات پیوند و توزیع هستند.", "کاربرد عملی: CMake را با target-based design و presetهای قابل‌تکرار سازماندهی کنید."],
        "// Focus: Dynamic Libraries\nldd ./app",
        "libmath.so => ./libmath.so (0x00007f...)",
        "پرچم‌های هشدار و بهینه‌سازی را برای Debug و Release جداگانه تنظیم کنید.",
        "bash");

    add(1139,
        "Creating a Library",
        "در این درس «Creating a Library» را بررسی می‌کنیم؛ سیستم‌های ساخت، کتابخانه‌ها و بسته‌ها پروژه‌های واقعی C++ را مقیاس‌پذیر می‌کنند.",
        ["Creating a Library: Make، CMake، Ninja و Meson فرآیند ساخت را خودکار می‌کنند و vcpkg/Conan وابستگی‌ها را مدیریت می‌کنند.", "Creating a Library: کتابخانه‌های static/shared، ABI و مسیرهای جستجو جزئیات پیوند و توزیع هستند.", "کاربرد عملی: CMake را با target-based design و presetهای قابل‌تکرار سازماندهی کنید."],
        "g++ -c math.cpp -o math.o\nar rcs libmath.a math.o",
        "(creates a reusable library)",
        "پرچم‌های هشدار و بهینه‌سازی را برای Debug و Release جداگانه تنظیم کنید.",
        "bash");

    add(1140,
        "Linking External Libraries",
        "در این درس «Linking External Libraries» را بررسی می‌کنیم؛ سیستم‌های ساخت، کتابخانه‌ها و بسته‌ها پروژه‌های واقعی C++ را مقیاس‌پذیر می‌کنند.",
        ["Linking External Libraries: Make، CMake، Ninja و Meson فرآیند ساخت را خودکار می‌کنند و vcpkg/Conan وابستگی‌ها را مدیریت می‌کنند.", "Linking External Libraries: کتابخانه‌های static/shared، ABI و مسیرهای جستجو جزئیات پیوند و توزیع هستند.", "کاربرد عملی: CMake را با target-based design و presetهای قابل‌تکرار سازماندهی کنید."],
        "g++ main.cpp -lssl -lcrypto -o app",
        "(links OpenSSL libraries)",
        "پرچم‌های هشدار و بهینه‌سازی را برای Debug و Release جداگانه تنظیم کنید.",
        "bash");

    add(1141,
        "Library Search Paths",
        "در این درس «Library Search Paths» را بررسی می‌کنیم؛ سیستم‌های ساخت، کتابخانه‌ها و بسته‌ها پروژه‌های واقعی C++ را مقیاس‌پذیر می‌کنند.",
        ["Library Search Paths: Make، CMake، Ninja و Meson فرآیند ساخت را خودکار می‌کنند و vcpkg/Conan وابستگی‌ها را مدیریت می‌کنند.", "Library Search Paths: کتابخانه‌های static/shared، ABI و مسیرهای جستجو جزئیات پیوند و توزیع هستند.", "کاربرد عملی: CMake را با target-based design و presetهای قابل‌تکرار سازماندهی کنید."],
        "g++ main.cpp -L/opt/lib -Wl,-rpath,/opt/lib -lfoo -o app",
        "(sets compile-time and runtime library paths)",
        "پرچم‌های هشدار و بهینه‌سازی را برای Debug و Release جداگانه تنظیم کنید.",
        "bash");

    add(1142,
        "ABI Compatibility",
        "در این درس «ABI Compatibility» را بررسی می‌کنیم؛ سیستم‌های ساخت، کتابخانه‌ها و بسته‌ها پروژه‌های واقعی C++ را مقیاس‌پذیر می‌کنند.",
        ["ABI Compatibility: Make، CMake، Ninja و Meson فرآیند ساخت را خودکار می‌کنند و vcpkg/Conan وابستگی‌ها را مدیریت می‌کنند.", "ABI Compatibility: کتابخانه‌های static/shared، ABI و مسیرهای جستجو جزئیات پیوند و توزیع هستند.", "کاربرد عملی: CMake را با target-based design و presetهای قابل‌تکرار سازماندهی کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Binary compatibility depends on calling convention, layout, and symbol names.\";\n}\n",
        "Binary compatibility depends on calling convention, layout, and symbol names.",
        "پرچم‌های هشدار و بهینه‌سازی را برای Debug و Release جداگانه تنظیم کنید.",
        "cpp");

    add(1143,
        "Application Binary Interface",
        "در این درس «Application Binary Interface» را بررسی می‌کنیم؛ سیستم‌های ساخت، کتابخانه‌ها و بسته‌ها پروژه‌های واقعی C++ را مقیاس‌پذیر می‌کنند.",
        ["Application Binary Interface: Make، CMake، Ninja و Meson فرآیند ساخت را خودکار می‌کنند و vcpkg/Conan وابستگی‌ها را مدیریت می‌کنند.", "Application Binary Interface: کتابخانه‌های static/shared، ABI و مسیرهای جستجو جزئیات پیوند و توزیع هستند.", "کاربرد عملی: CMake را با target-based design و presetهای قابل‌تکرار سازماندهی کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"ABI covers binary-level calling conventions, object layout, and name mangling.\";\n}\n",
        "ABI covers binary-level calling conventions, object layout, and name mangling.",
        "پرچم‌های هشدار و بهینه‌سازی را برای Debug و Release جداگانه تنظیم کنید.",
        "cpp");

    add(1144,
        "Make and Makefiles",
        "در این درس «Make and Makefiles» را بررسی می‌کنیم؛ سیستم‌های ساخت، کتابخانه‌ها و بسته‌ها پروژه‌های واقعی C++ را مقیاس‌پذیر می‌کنند.",
        ["Make and Makefiles: Make، CMake، Ninja و Meson فرآیند ساخت را خودکار می‌کنند و vcpkg/Conan وابستگی‌ها را مدیریت می‌کنند.", "Make and Makefiles: کتابخانه‌های static/shared، ABI و مسیرهای جستجو جزئیات پیوند و توزیع هستند.", "کاربرد عملی: CMake را با target-based design و presetهای قابل‌تکرار سازماندهی کنید."],
        "make -j4",
        "g++ -std=c++20 -c main.cpp -o main.o\ng++ main.o -o app",
        "پرچم‌های هشدار و بهینه‌سازی را برای Debug و Release جداگانه تنظیم کنید.",
        "bash");

    add(1145,
        "CMake",
        "در این درس «CMake» را بررسی می‌کنیم؛ سیستم‌های ساخت، کتابخانه‌ها و بسته‌ها پروژه‌های واقعی C++ را مقیاس‌پذیر می‌کنند.",
        ["CMake: Make، CMake، Ninja و Meson فرآیند ساخت را خودکار می‌کنند و vcpkg/Conan وابستگی‌ها را مدیریت می‌کنند.", "CMake: کتابخانه‌های static/shared، ABI و مسیرهای جستجو جزئیات پیوند و توزیع هستند.", "کاربرد عملی: CMake را با target-based design و presetهای قابل‌تکرار سازماندهی کنید."],
        "cmake -S . -B build -DCMAKE_BUILD_TYPE=Release",
        "-- The CXX compiler identification is GNU 13.2.0\n-- Build files have been written to: build",
        "پرچم‌های هشدار و بهینه‌سازی را برای Debug و Release جداگانه تنظیم کنید.",
        "bash");

    add(1146,
        "CMakeLists.txt",
        "در این درس «CMakeLists.txt» را بررسی می‌کنیم؛ سیستم‌های ساخت، کتابخانه‌ها و بسته‌ها پروژه‌های واقعی C++ را مقیاس‌پذیر می‌کنند.",
        ["CMakeLists.txt: Make، CMake، Ninja و Meson فرآیند ساخت را خودکار می‌کنند و vcpkg/Conan وابستگی‌ها را مدیریت می‌کنند.", "CMakeLists.txt: کتابخانه‌های static/shared، ABI و مسیرهای جستجو جزئیات پیوند و توزیع هستند.", "کاربرد عملی: CMake را با target-based design و presetهای قابل‌تکرار سازماندهی کنید."],
        "cmake_minimum_required(VERSION 3.20)\nproject(demo LANGUAGES CXX)\nset(CMAKE_CXX_STANDARD 20)\nadd_executable(app main.cpp)",
        "configures project demo with C++20",
        "پرچم‌های هشدار و بهینه‌سازی را برای Debug و Release جداگانه تنظیم کنید.",
        "cmake");

    add(1147,
        "CMake Targets",
        "در این درس «CMake Targets» را بررسی می‌کنیم؛ سیستم‌های ساخت، کتابخانه‌ها و بسته‌ها پروژه‌های واقعی C++ را مقیاس‌پذیر می‌کنند.",
        ["CMake Targets: Make، CMake، Ninja و Meson فرآیند ساخت را خودکار می‌کنند و vcpkg/Conan وابستگی‌ها را مدیریت می‌کنند.", "CMake Targets: کتابخانه‌های static/shared، ABI و مسیرهای جستجو جزئیات پیوند و توزیع هستند.", "کاربرد عملی: CMake را با target-based design و presetهای قابل‌تکرار سازماندهی کنید."],
        "add_executable(app main.cpp)\nadd_library(math STATIC math.cpp)\ntarget_link_libraries(app PRIVATE math)",
        "creates app and math targets",
        "پرچم‌های هشدار و بهینه‌سازی را برای Debug و Release جداگانه تنظیم کنید.",
        "cmake");

    add(1148,
        "CMake Libraries",
        "در این درس «CMake Libraries» را بررسی می‌کنیم؛ سیستم‌های ساخت، کتابخانه‌ها و بسته‌ها پروژه‌های واقعی C++ را مقیاس‌پذیر می‌کنند.",
        ["CMake Libraries: Make، CMake، Ninja و Meson فرآیند ساخت را خودکار می‌کنند و vcpkg/Conan وابستگی‌ها را مدیریت می‌کنند.", "CMake Libraries: کتابخانه‌های static/shared، ABI و مسیرهای جستجو جزئیات پیوند و توزیع هستند.", "کاربرد عملی: CMake را با target-based design و presetهای قابل‌تکرار سازماندهی کنید."],
        "add_library(math STATIC math.cpp)\ntarget_include_directories(math PUBLIC include)",
        "defines a static library with public includes",
        "پرچم‌های هشدار و بهینه‌سازی را برای Debug و Release جداگانه تنظیم کنید.",
        "cmake");

    add(1149,
        "CMake Dependencies",
        "در این درس «CMake Dependencies» را بررسی می‌کنیم؛ سیستم‌های ساخت، کتابخانه‌ها و بسته‌ها پروژه‌های واقعی C++ را مقیاس‌پذیر می‌کنند.",
        ["CMake Dependencies: Make، CMake، Ninja و Meson فرآیند ساخت را خودکار می‌کنند و vcpkg/Conan وابستگی‌ها را مدیریت می‌کنند.", "CMake Dependencies: کتابخانه‌های static/shared، ABI و مسیرهای جستجو جزئیات پیوند و توزیع هستند.", "کاربرد عملی: CMake را با target-based design و presetهای قابل‌تکرار سازماندهی کنید."],
        "find_package(fmt REQUIRED)\ntarget_link_libraries(app PRIVATE fmt::fmt)",
        "finds and links the fmt package",
        "پرچم‌های هشدار و بهینه‌سازی را برای Debug و Release جداگانه تنظیم کنید.",
        "cmake");

    add(1150,
        "CMake Generators",
        "در این درس «CMake Generators» را بررسی می‌کنیم؛ سیستم‌های ساخت، کتابخانه‌ها و بسته‌ها پروژه‌های واقعی C++ را مقیاس‌پذیر می‌کنند.",
        ["CMake Generators: Make، CMake، Ninja و Meson فرآیند ساخت را خودکار می‌کنند و vcpkg/Conan وابستگی‌ها را مدیریت می‌کنند.", "CMake Generators: کتابخانه‌های static/shared، ABI و مسیرهای جستجو جزئیات پیوند و توزیع هستند.", "کاربرد عملی: CMake را با target-based design و presetهای قابل‌تکرار سازماندهی کنید."],
        "cmake -G Ninja -S . -B build",
        "-- Using Ninja generator",
        "پرچم‌های هشدار و بهینه‌سازی را برای Debug و Release جداگانه تنظیم کنید.",
        "bash");

    add(1151,
        "CMake Presets",
        "در این درس «CMake Presets» را بررسی می‌کنیم؛ سیستم‌های ساخت، کتابخانه‌ها و بسته‌ها پروژه‌های واقعی C++ را مقیاس‌پذیر می‌کنند.",
        ["CMake Presets: Make، CMake، Ninja و Meson فرآیند ساخت را خودکار می‌کنند و vcpkg/Conan وابستگی‌ها را مدیریت می‌کنند.", "CMake Presets: کتابخانه‌های static/shared، ABI و مسیرهای جستجو جزئیات پیوند و توزیع هستند.", "کاربرد عملی: CMake را با target-based design و presetهای قابل‌تکرار سازماندهی کنید."],
        "cmake --preset release && cmake --build --preset release",
        "-- Configuring preset release\n-- Building preset release",
        "پرچم‌های هشدار و بهینه‌سازی را برای Debug و Release جداگانه تنظیم کنید.",
        "bash");

    add(1152,
        "Ninja Build System",
        "در این درس «Ninja Build System» را بررسی می‌کنیم؛ سیستم‌های ساخت، کتابخانه‌ها و بسته‌ها پروژه‌های واقعی C++ را مقیاس‌پذیر می‌کنند.",
        ["Ninja Build System: Make، CMake، Ninja و Meson فرآیند ساخت را خودکار می‌کنند و vcpkg/Conan وابستگی‌ها را مدیریت می‌کنند.", "Ninja Build System: کتابخانه‌های static/shared، ABI و مسیرهای جستجو جزئیات پیوند و توزیع هستند.", "کاربرد عملی: CMake را با target-based design و presetهای قابل‌تکرار سازماندهی کنید."],
        "ninja -C build",
        "[2/2] Linking CXX executable app",
        "پرچم‌های هشدار و بهینه‌سازی را برای Debug و Release جداگانه تنظیم کنید.",
        "bash");

    add(1153,
        "Meson Build System",
        "در این درس «Meson Build System» را بررسی می‌کنیم؛ سیستم‌های ساخت، کتابخانه‌ها و بسته‌ها پروژه‌های واقعی C++ را مقیاس‌پذیر می‌کنند.",
        ["Meson Build System: Make، CMake، Ninja و Meson فرآیند ساخت را خودکار می‌کنند و vcpkg/Conan وابستگی‌ها را مدیریت می‌کنند.", "Meson Build System: کتابخانه‌های static/shared، ABI و مسیرهای جستجو جزئیات پیوند و توزیع هستند.", "کاربرد عملی: CMake را با target-based design و presetهای قابل‌تکرار سازماندهی کنید."],
        "meson setup build && meson compile -C build",
        "The Meson build system\nProject name: demo\nBuild targets in project: 1",
        "پرچم‌های هشدار و بهینه‌سازی را برای Debug و Release جداگانه تنظیم کنید.",
        "bash");

    add(1154,
        "Package Managers",
        "در این درس «Package Managers» را بررسی می‌کنیم؛ سیستم‌های ساخت، کتابخانه‌ها و بسته‌ها پروژه‌های واقعی C++ را مقیاس‌پذیر می‌کنند.",
        ["Package Managers: Make، CMake، Ninja و Meson فرآیند ساخت را خودکار می‌کنند و vcpkg/Conan وابستگی‌ها را مدیریت می‌کنند.", "Package Managers: کتابخانه‌های static/shared، ABI و مسیرهای جستجو جزئیات پیوند و توزیع هستند.", "کاربرد عملی: CMake را با target-based design و presetهای قابل‌تکرار سازماندهی کنید."],
        "vcpkg install fmt",
        "Calculating install plan...\nfmt:x64-windows installed",
        "پرچم‌های هشدار و بهینه‌سازی را برای Debug و Release جداگانه تنظیم کنید.",
        "bash");

    add(1155,
        "vcpkg",
        "در این درس «vcpkg» را بررسی می‌کنیم؛ سیستم‌های ساخت، کتابخانه‌ها و بسته‌ها پروژه‌های واقعی C++ را مقیاس‌پذیر می‌کنند.",
        ["vcpkg: Make، CMake، Ninja و Meson فرآیند ساخت را خودکار می‌کنند و vcpkg/Conan وابستگی‌ها را مدیریت می‌کنند.", "vcpkg: کتابخانه‌های static/shared، ABI و مسیرهای جستجو جزئیات پیوند و توزیع هستند.", "کاربرد عملی: CMake را با target-based design و presetهای قابل‌تکرار سازماندهی کنید."],
        "vcpkg install zlib",
        "zlib installed successfully",
        "پرچم‌های هشدار و بهینه‌سازی را برای Debug و Release جداگانه تنظیم کنید.",
        "bash");

    add(1156,
        "Conan",
        "در این درس «Conan» را بررسی می‌کنیم؛ سیستم‌های ساخت، کتابخانه‌ها و بسته‌ها پروژه‌های واقعی C++ را مقیاس‌پذیر می‌کنند.",
        ["Conan: Make، CMake، Ninja و Meson فرآیند ساخت را خودکار می‌کنند و vcpkg/Conan وابستگی‌ها را مدیریت می‌کنند.", "Conan: کتابخانه‌های static/shared، ABI و مسیرهای جستجو جزئیات پیوند و توزیع هستند.", "کاربرد عملی: CMake را با target-based design و presetهای قابل‌تکرار سازماندهی کنید."],
        "conan install . --build=missing",
        "Requirements: fmt/10.2.1\nPackage installed",
        "پرچم‌های هشدار و بهینه‌سازی را برای Debug و Release جداگانه تنظیم کنید.",
        "bash");

    add(1157,
        "pkg-config",
        "در این درس «pkg-config» را بررسی می‌کنیم؛ سیستم‌های ساخت، کتابخانه‌ها و بسته‌ها پروژه‌های واقعی C++ را مقیاس‌پذیر می‌کنند.",
        ["pkg-config: Make، CMake، Ninja و Meson فرآیند ساخت را خودکار می‌کنند و vcpkg/Conan وابستگی‌ها را مدیریت می‌کنند.", "pkg-config: کتابخانه‌های static/shared، ABI و مسیرهای جستجو جزئیات پیوند و توزیع هستند.", "کاربرد عملی: CMake را با target-based design و presetهای قابل‌تکرار سازماندهی کنید."],
        "pkg-config --cflags --libs openssl",
        "-I/usr/include/openssl -lssl -lcrypto",
        "پرچم‌های هشدار و بهینه‌سازی را برای Debug و Release جداگانه تنظیم کنید.",
        "bash");

    add(1158,
        "Dependency Management",
        "در این درس «Dependency Management» را بررسی می‌کنیم؛ سیستم‌های ساخت، کتابخانه‌ها و بسته‌ها پروژه‌های واقعی C++ را مقیاس‌پذیر می‌کنند.",
        ["Dependency Management: Make، CMake، Ninja و Meson فرآیند ساخت را خودکار می‌کنند و vcpkg/Conan وابستگی‌ها را مدیریت می‌کنند.", "Dependency Management: کتابخانه‌های static/shared، ABI و مسیرهای جستجو جزئیات پیوند و توزیع هستند.", "کاربرد عملی: CMake را با target-based design و presetهای قابل‌تکرار سازماندهی کنید."],
        "include(FetchContent)\nFetchContent_Declare(fmt GIT_REPOSITORY https://github.com/fmtlib/fmt.git GIT_TAG 10.2.1)\nFetchContent_MakeAvailable(fmt)",
        "fetches pinned dependency version",
        "پرچم‌های هشدار و بهینه‌سازی را برای Debug و Release جداگانه تنظیم کنید.",
        "cmake");

    add(1159,
        "Cross-Compilation",
        "در این درس «Cross-Compilation» را بررسی می‌کنیم؛ سیستم‌های ساخت، کتابخانه‌ها و بسته‌ها پروژه‌های واقعی C++ را مقیاس‌پذیر می‌کنند.",
        ["Cross-Compilation: Make، CMake، Ninja و Meson فرآیند ساخت را خودکار می‌کنند و vcpkg/Conan وابستگی‌ها را مدیریت می‌کنند.", "Cross-Compilation: کتابخانه‌های static/shared، ABI و مسیرهای جستجو جزئیات پیوند و توزیع هستند.", "کاربرد عملی: CMake را با target-based design و presetهای قابل‌تکرار سازماندهی کنید."],
        "export CC=aarch64-linux-gnu-gcc\nexport CXX=aarch64-linux-gnu-g++\ncmake -S . -B build-arm64",
        "-- The CXX compiler identification is GNU 13.2.0\n-- Build files written",
        "پرچم‌های هشدار و بهینه‌سازی را برای Debug و Release جداگانه تنظیم کنید.",
        "bash");

    add(1160,
        "Build and Packaging Best Practices",
        "در این درس «Build and Packaging Best Practices» را بررسی می‌کنیم؛ سیستم‌های ساخت، کتابخانه‌ها و بسته‌ها پروژه‌های واقعی C++ را مقیاس‌پذیر می‌کنند.",
        ["Build and Packaging Best Practices: Make، CMake، Ninja و Meson فرآیند ساخت را خودکار می‌کنند و vcpkg/Conan وابستگی‌ها را مدیریت می‌کنند.", "Build and Packaging Best Practices: کتابخانه‌های static/shared، ABI و مسیرهای جستجو جزئیات پیوند و توزیع هستند.", "کاربرد عملی: CMake را با target-based design و presetهای قابل‌تکرار سازماندهی کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Pin dependencies, keep builds reproducible, and separate debug from release.\";\n}\n",
        "Pin dependencies, keep builds reproducible, and separate debug from release.",
        "پرچم‌های هشدار و بهینه‌سازی را برای Debug و Release جداگانه تنظیم کنید.",
        "cpp");

})();
