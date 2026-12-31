(function () {
    const add = cppGroup("02. Getting Started and Development Environment");

    add(16,
        "Installing a C++ Compiler",
        "در این درس «Installing a C++ Compiler» را بررسی می‌کنیم؛ برای نوشتن C++ به کامپایلر، ویرایشگر یا IDE و ابزارهای ساخت نیاز دارید.",
        ["Installing a C++ Compiler: GCC، Clang و MSVC کامپایلرهای اصلی C++ هستند و هر کدام پشتیبانی نسخه‌های متفاوتی دارند.", "Installing a C++ Compiler: Visual Studio، VS Code، CLion و Qt Creator محیط‌های توسعهٔ رایج‌اند.", "کاربرد عملی: با دستور g++ --version و clang++ --version نسخهٔ کامپایلر را بررسی کنید."],
        "sudo apt install g++",
        "Reading package lists... Done\nSetting up g++ (4:13.2.0-3) ...",
        "پرچم‌های هشدار را از ابتدای پروژه فعال کنید تا مشکلات زودتر پیدا شوند.",
        "bash");

    add(17,
        "GCC",
        "در این درس «GCC» را بررسی می‌کنیم؛ برای نوشتن C++ به کامپایلر، ویرایشگر یا IDE و ابزارهای ساخت نیاز دارید.",
        ["GCC: GCC، Clang و MSVC کامپایلرهای اصلی C++ هستند و هر کدام پشتیبانی نسخه‌های متفاوتی دارند.", "GCC: Visual Studio، VS Code، CLion و Qt Creator محیط‌های توسعهٔ رایج‌اند.", "کاربرد عملی: با دستور g++ --version و clang++ --version نسخهٔ کامپایلر را بررسی کنید."],
        "g++ --version",
        "g++ (GCC) 13.2.0\nCopyright (C) 2023 Free Software Foundation, Inc.",
        "پرچم‌های هشدار را از ابتدای پروژه فعال کنید تا مشکلات زودتر پیدا شوند.",
        "bash");

    add(18,
        "Clang",
        "در این درس «Clang» را بررسی می‌کنیم؛ برای نوشتن C++ به کامپایلر، ویرایشگر یا IDE و ابزارهای ساخت نیاز دارید.",
        ["Clang: GCC، Clang و MSVC کامپایلرهای اصلی C++ هستند و هر کدام پشتیبانی نسخه‌های متفاوتی دارند.", "Clang: Visual Studio، VS Code، CLion و Qt Creator محیط‌های توسعهٔ رایج‌اند.", "کاربرد عملی: با دستور g++ --version و clang++ --version نسخهٔ کامپایلر را بررسی کنید."],
        "clang++ --version",
        "Ubuntu clang version 17.0.6\nTarget: x86_64-pc-linux-gnu",
        "پرچم‌های هشدار را از ابتدای پروژه فعال کنید تا مشکلات زودتر پیدا شوند.",
        "bash");

    add(19,
        "Microsoft Visual C++ Compiler (MSVC)",
        "در این درس «Microsoft Visual C++ Compiler (MSVC)» را بررسی می‌کنیم؛ برای نوشتن C++ به کامپایلر، ویرایشگر یا IDE و ابزارهای ساخت نیاز دارید.",
        ["Microsoft Visual C++ Compiler (MSVC): GCC، Clang و MSVC کامپایلرهای اصلی C++ هستند و هر کدام پشتیبانی نسخه‌های متفاوتی دارند.", "Microsoft Visual C++ Compiler (MSVC): Visual Studio، VS Code، CLion و Qt Creator محیط‌های توسعهٔ رایج‌اند.", "کاربرد عملی: با دستور g++ --version و clang++ --version نسخهٔ کامپایلر را بررسی کنید."],
        "cl",
        "Microsoft (R) C/C++ Optimizing Compiler Version 19.38",
        "پرچم‌های هشدار را از ابتدای پروژه فعال کنید تا مشکلات زودتر پیدا شوند.",
        "bash");

    add(20,
        "Choosing a C++ IDE",
        "در این درس «Choosing a C++ IDE» را بررسی می‌کنیم؛ برای نوشتن C++ به کامپایلر، ویرایشگر یا IDE و ابزارهای ساخت نیاز دارید.",
        ["Choosing a C++ IDE: GCC، Clang و MSVC کامپایلرهای اصلی C++ هستند و هر کدام پشتیبانی نسخه‌های متفاوتی دارند.", "Choosing a C++ IDE: Visual Studio، VS Code، CLion و Qt Creator محیط‌های توسعهٔ رایج‌اند.", "کاربرد عملی: با دستور g++ --version و clang++ --version نسخهٔ کامپایلر را بررسی کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Choose an IDE by platform, debugger, build-system support, and workflow.\";\n}\n",
        "Choose an IDE by platform, debugger, build-system support, and workflow.",
        "پرچم‌های هشدار را از ابتدای پروژه فعال کنید تا مشکلات زودتر پیدا شوند.",
        "cpp");

    add(21,
        "Visual Studio",
        "در این درس «Visual Studio» را بررسی می‌کنیم؛ برای نوشتن C++ به کامپایلر، ویرایشگر یا IDE و ابزارهای ساخت نیاز دارید.",
        ["Visual Studio: GCC، Clang و MSVC کامپایلرهای اصلی C++ هستند و هر کدام پشتیبانی نسخه‌های متفاوتی دارند.", "Visual Studio: Visual Studio، VS Code، CLion و Qt Creator محیط‌های توسعهٔ رایج‌اند.", "کاربرد عملی: با دستور g++ --version و clang++ --version نسخهٔ کامپایلر را بررسی کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Visual Studio on Windows includes MSVC, debugger, and CMake support.\";\n}\n",
        "Visual Studio on Windows includes MSVC, debugger, and CMake support.",
        "پرچم‌های هشدار را از ابتدای پروژه فعال کنید تا مشکلات زودتر پیدا شوند.",
        "cpp");

    add(22,
        "Visual Studio Code",
        "در این درس «Visual Studio Code» را بررسی می‌کنیم؛ برای نوشتن C++ به کامپایلر، ویرایشگر یا IDE و ابزارهای ساخت نیاز دارید.",
        ["Visual Studio Code: GCC، Clang و MSVC کامپایلرهای اصلی C++ هستند و هر کدام پشتیبانی نسخه‌های متفاوتی دارند.", "Visual Studio Code: Visual Studio، VS Code، CLion و Qt Creator محیط‌های توسعهٔ رایج‌اند.", "کاربرد عملی: با دستور g++ --version و clang++ --version نسخهٔ کامپایلر را بررسی کنید."],
        "code --version",
        "1.86.0\n2f6b4b0c\nx64",
        "پرچم‌های هشدار را از ابتدای پروژه فعال کنید تا مشکلات زودتر پیدا شوند.",
        "bash");

    add(23,
        "CLion",
        "در این درس «CLion» را بررسی می‌کنیم؛ برای نوشتن C++ به کامپایلر، ویرایشگر یا IDE و ابزارهای ساخت نیاز دارید.",
        ["CLion: GCC، Clang و MSVC کامپایلرهای اصلی C++ هستند و هر کدام پشتیبانی نسخه‌های متفاوتی دارند.", "CLion: Visual Studio، VS Code، CLion و Qt Creator محیط‌های توسعهٔ رایج‌اند.", "کاربرد عملی: با دستور g++ --version و clang++ --version نسخهٔ کامپایلر را بررسی کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"CLion is a cross-platform JetBrains IDE with CMake integration.\";\n}\n",
        "CLion is a cross-platform JetBrains IDE with CMake integration.",
        "پرچم‌های هشدار را از ابتدای پروژه فعال کنید تا مشکلات زودتر پیدا شوند.",
        "cpp");

    add(24,
        "Code::Blocks",
        "در این درس «Code::Blocks» را بررسی می‌کنیم؛ برای نوشتن C++ به کامپایلر، ویرایشگر یا IDE و ابزارهای ساخت نیاز دارید.",
        ["Code::Blocks: GCC، Clang و MSVC کامپایلرهای اصلی C++ هستند و هر کدام پشتیبانی نسخه‌های متفاوتی دارند.", "Code::Blocks: Visual Studio، VS Code، CLion و Qt Creator محیط‌های توسعهٔ رایج‌اند.", "کاربرد عملی: با دستور g++ --version و clang++ --version نسخهٔ کامپایلر را بررسی کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Code::Blocks is a lightweight open-source C++ IDE.\";\n}\n",
        "Code::Blocks is a lightweight open-source C++ IDE.",
        "پرچم‌های هشدار را از ابتدای پروژه فعال کنید تا مشکلات زودتر پیدا شوند.",
        "cpp");

    add(25,
        "Qt Creator",
        "در این درس «Qt Creator» را بررسی می‌کنیم؛ برای نوشتن C++ به کامپایلر، ویرایشگر یا IDE و ابزارهای ساخت نیاز دارید.",
        ["Qt Creator: GCC، Clang و MSVC کامپایلرهای اصلی C++ هستند و هر کدام پشتیبانی نسخه‌های متفاوتی دارند.", "Qt Creator: Visual Studio، VS Code، CLion و Qt Creator محیط‌های توسعهٔ رایج‌اند.", "کاربرد عملی: با دستور g++ --version و clang++ --version نسخهٔ کامپایلر را بررسی کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Qt Creator supports Qt, CMake, qmake, and embedded toolchains.\";\n}\n",
        "Qt Creator supports Qt, CMake, qmake, and embedded toolchains.",
        "پرچم‌های هشدار را از ابتدای پروژه فعال کنید تا مشکلات زودتر پیدا شوند.",
        "cpp");

    add(26,
        "Online C++ Compilers",
        "در این درس «Online C++ Compilers» را بررسی می‌کنیم؛ برای نوشتن C++ به کامپایلر، ویرایشگر یا IDE و ابزارهای ساخت نیاز دارید.",
        ["Online C++ Compilers: GCC، Clang و MSVC کامپایلرهای اصلی C++ هستند و هر کدام پشتیبانی نسخه‌های متفاوتی دارند.", "Online C++ Compilers: Visual Studio، VS Code، CLion و Qt Creator محیط‌های توسعهٔ رایج‌اند.", "کاربرد عملی: با دستور g++ --version و clang++ --version نسخهٔ کامپایلر را بررسی کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Online compilers are useful for quick experiments, not private code.\";\n}\n",
        "Online compilers are useful for quick experiments, not private code.",
        "پرچم‌های هشدار را از ابتدای پروژه فعال کنید تا مشکلات زودتر پیدا شوند.",
        "cpp");

    add(27,
        "Installing Build Tools",
        "در این درس «Installing Build Tools» را بررسی می‌کنیم؛ برای نوشتن C++ به کامپایلر، ویرایشگر یا IDE و ابزارهای ساخت نیاز دارید.",
        ["Installing Build Tools: GCC، Clang و MSVC کامپایلرهای اصلی C++ هستند و هر کدام پشتیبانی نسخه‌های متفاوتی دارند.", "Installing Build Tools: Visual Studio، VS Code، CLion و Qt Creator محیط‌های توسعهٔ رایج‌اند.", "کاربرد عملی: با دستور g++ --version و clang++ --version نسخهٔ کامپایلر را بررسی کنید."],
        "sudo apt install build-essential cmake ninja-build",
        "build-essential is already the newest version.\ncmake is already the newest version.",
        "پرچم‌های هشدار را از ابتدای پروژه فعال کنید تا مشکلات زودتر پیدا شوند.",
        "bash");

    add(28,
        "Checking Compiler Versions",
        "در این درس «Checking Compiler Versions» را بررسی می‌کنیم؛ برای نوشتن C++ به کامپایلر، ویرایشگر یا IDE و ابزارهای ساخت نیاز دارید.",
        ["Checking Compiler Versions: GCC، Clang و MSVC کامپایلرهای اصلی C++ هستند و هر کدام پشتیبانی نسخه‌های متفاوتی دارند.", "Checking Compiler Versions: Visual Studio، VS Code، CLion و Qt Creator محیط‌های توسعهٔ رایج‌اند.", "کاربرد عملی: با دستور g++ --version و clang++ --version نسخهٔ کامپایلر را بررسی کنید."],
        "g++ --version && clang++ --version",
        "g++ (GCC) 13.2.0\nclang version 17.0.6",
        "پرچم‌های هشدار را از ابتدای پروژه فعال کنید تا مشکلات زودتر پیدا شوند.",
        "bash");

    add(29,
        "Configuring the Development Environment",
        "در این درس «Configuring the Development Environment» را بررسی می‌کنیم؛ برای نوشتن C++ به کامپایلر، ویرایشگر یا IDE و ابزارهای ساخت نیاز دارید.",
        ["Configuring the Development Environment: GCC، Clang و MSVC کامپایلرهای اصلی C++ هستند و هر کدام پشتیبانی نسخه‌های متفاوتی دارند.", "Configuring the Development Environment: Visual Studio، VS Code، CLion و Qt Creator محیط‌های توسعهٔ رایج‌اند.", "کاربرد عملی: با دستور g++ --version و clang++ --version نسخهٔ کامپایلر را بررسی کنید."],
        "export PATH=\"$HOME/tools/bin:$PATH\"\necho $PATH",
        "/home/user/tools/bin:/usr/local/bin:/usr/bin",
        "پرچم‌های هشدار را از ابتدای پروژه فعال کنید تا مشکلات زودتر پیدا شوند.",
        "bash");

    add(30,
        "C++ Source File Extensions",
        "در این درس «C++ Source File Extensions» را بررسی می‌کنیم؛ برای نوشتن C++ به کامپایلر، ویرایشگر یا IDE و ابزارهای ساخت نیاز دارید.",
        ["C++ Source File Extensions: GCC، Clang و MSVC کامپایلرهای اصلی C++ هستند و هر کدام پشتیبانی نسخه‌های متفاوتی دارند.", "C++ Source File Extensions: Visual Studio، VS Code، CLion و Qt Creator محیط‌های توسعهٔ رایج‌اند.", "کاربرد عملی: با دستور g++ --version و clang++ --version نسخهٔ کامپایلر را بررسی کنید."],
        "ls src/*.cpp",
        "src/main.cpp\nsrc/util.cpp",
        "پرچم‌های هشدار را از ابتدای پروژه فعال کنید تا مشکلات زودتر پیدا شوند.",
        "bash");

    add(31,
        ".cpp and .cc Files",
        "در این درس «.cpp and .cc Files» را بررسی می‌کنیم؛ برای نوشتن C++ به کامپایلر، ویرایشگر یا IDE و ابزارهای ساخت نیاز دارید.",
        [".cpp and .cc Files: GCC، Clang و MSVC کامپایلرهای اصلی C++ هستند و هر کدام پشتیبانی نسخه‌های متفاوتی دارند.", ".cpp and .cc Files: Visual Studio، VS Code، CLion و Qt Creator محیط‌های توسعهٔ رایج‌اند.", "کاربرد عملی: با دستور g++ --version و clang++ --version نسخهٔ کامپایلر را بررسی کنید."],
        "g++ main.cc -o app",
        "(builds app from main.cc)",
        "پرچم‌های هشدار را از ابتدای پروژه فعال کنید تا مشکلات زودتر پیدا شوند.",
        "bash");

    add(32,
        "Header File Extensions",
        "در این درس «Header File Extensions» را بررسی می‌کنیم؛ برای نوشتن C++ به کامپایلر، ویرایشگر یا IDE و ابزارهای ساخت نیاز دارید.",
        ["Header File Extensions: GCC، Clang و MSVC کامپایلرهای اصلی C++ هستند و هر کدام پشتیبانی نسخه‌های متفاوتی دارند.", "Header File Extensions: Visual Studio، VS Code، CLion و Qt Creator محیط‌های توسعهٔ رایج‌اند.", "کاربرد عملی: با دستور g++ --version و clang++ --version نسخهٔ کامپایلر را بررسی کنید."],
        "ls include/*.hpp include/*.h",
        "include/engine.hpp\ninclude/types.h",
        "پرچم‌های هشدار را از ابتدای پروژه فعال کنید تا مشکلات زودتر پیدا شوند.",
        "bash");

    add(33,
        "Creating a C++ Project",
        "در این درس «Creating a C++ Project» را بررسی می‌کنیم؛ برای نوشتن C++ به کامپایلر، ویرایشگر یا IDE و ابزارهای ساخت نیاز دارید.",
        ["Creating a C++ Project: GCC، Clang و MSVC کامپایلرهای اصلی C++ هستند و هر کدام پشتیبانی نسخه‌های متفاوتی دارند.", "Creating a C++ Project: Visual Studio، VS Code، CLion و Qt Creator محیط‌های توسعهٔ رایج‌اند.", "کاربرد عملی: با دستور g++ --version و clang++ --version نسخهٔ کامپایلر را بررسی کنید."],
        "cmake -S . -B build",
        "-- Configuring done\n-- Generating done",
        "پرچم‌های هشدار را از ابتدای پروژه فعال کنید تا مشکلات زودتر پیدا شوند.",
        "bash");

    add(34,
        "Creating a Console Application",
        "در این درس «Creating a Console Application» را بررسی می‌کنیم؛ برای نوشتن C++ به کامپایلر، ویرایشگر یا IDE و ابزارهای ساخت نیاز دارید.",
        ["Creating a Console Application: GCC، Clang و MSVC کامپایلرهای اصلی C++ هستند و هر کدام پشتیبانی نسخه‌های متفاوتی دارند.", "Creating a Console Application: Visual Studio، VS Code، CLion و Qt Creator محیط‌های توسعهٔ رایج‌اند.", "کاربرد عملی: با دستور g++ --version و clang++ --version نسخهٔ کامپایلر را بررسی کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Hello, console application!\";\n}\n",
        "Hello, console application!",
        "پرچم‌های هشدار را از ابتدای پروژه فعال کنید تا مشکلات زودتر پیدا شوند.",
        "cpp");

    add(35,
        "Creating a C++ Solution",
        "در این درس «Creating a C++ Solution» را بررسی می‌کنیم؛ برای نوشتن C++ به کامپایلر، ویرایشگر یا IDE و ابزارهای ساخت نیاز دارید.",
        ["Creating a C++ Solution: GCC، Clang و MSVC کامپایلرهای اصلی C++ هستند و هر کدام پشتیبانی نسخه‌های متفاوتی دارند.", "Creating a C++ Solution: Visual Studio، VS Code، CLion و Qt Creator محیط‌های توسعهٔ رایج‌اند.", "کاربرد عملی: با دستور g++ --version و clang++ --version نسخهٔ کامپایلر را بررسی کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"A solution groups multiple C++ projects and build configurations.\";\n}\n",
        "A solution groups multiple C++ projects and build configurations.",
        "پرچم‌های هشدار را از ابتدای پروژه فعال کنید تا مشکلات زودتر پیدا شوند.",
        "cpp");

    add(36,
        "First C++ Program",
        "در این درس «First C++ Program» را بررسی می‌کنیم؛ برای نوشتن C++ به کامپایلر، ویرایشگر یا IDE و ابزارهای ساخت نیاز دارید.",
        ["First C++ Program: GCC، Clang و MSVC کامپایلرهای اصلی C++ هستند و هر کدام پشتیبانی نسخه‌های متفاوتی دارند.", "First C++ Program: Visual Studio، VS Code، CLion و Qt Creator محیط‌های توسعهٔ رایج‌اند.", "کاربرد عملی: با دستور g++ --version و clang++ --version نسخهٔ کامپایلر را بررسی کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Hello, World!\";\n}\n",
        "Hello, World!",
        "پرچم‌های هشدار را از ابتدای پروژه فعال کنید تا مشکلات زودتر پیدا شوند.",
        "cpp");

})();
