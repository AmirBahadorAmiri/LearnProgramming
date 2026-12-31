(function () {
    const add = cGroup("43. Build Systems, Libraries and Toolchain");

    add(865,
        "Build Process Overview",
        "در این درس «Build Process Overview» را بررسی می‌کنیم؛ این درس ابزارهای ساخت، کتابخانه‌ها، Make/CMake/Meson و گزینه‌های کامپایلر و لینکر را بررسی می‌کند.",
        ["Build Process Overview: بیلد شامل پیش‌پردازش، کامپایل، اسمبل و لینک است و گزینه‌های include، define، بهینه‌سازی و warning بر آن اثر دارند.", "Build Process Overview: کتابخانه‌های ایستا و پویا، Makefile، CMake، pkg-config و کامپایل متقابل پروژه‌های واقعی را مدیریت می‌کنند.", "کاربرد عملی: می‌توانید فایل شیء بسازید، کتابخانه ایجاد و لینک کنید و یک Makefile یا CMakeLists ساده بنویسید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"Build steps: preprocess, compile, assemble, link\\n\");\n    return 0;\n}",
        "Build steps: preprocess, compile, assemble, link",
        "وابستگی‌های سرآیند را در سیستم بیلد ثبت کنید و پرچم‌های warning را در همهٔ پیکربندی‌ها فعال نگه دارید.",
        "c");

    add(866,
        "Compiler Command-Line Options",
        "در این درس «Compiler Command-Line Options» را بررسی می‌کنیم؛ این درس ابزارهای ساخت، کتابخانه‌ها، Make/CMake/Meson و گزینه‌های کامپایلر و لینکر را بررسی می‌کند.",
        ["Compiler Command-Line Options: بیلد شامل پیش‌پردازش، کامپایل، اسمبل و لینک است و گزینه‌های include، define، بهینه‌سازی و warning بر آن اثر دارند.", "Compiler Command-Line Options: کتابخانه‌های ایستا و پویا، Makefile، CMake، pkg-config و کامپایل متقابل پروژه‌های واقعی را مدیریت می‌کنند.", "کاربرد عملی: می‌توانید فایل شیء بسازید، کتابخانه ایجاد و لینک کنید و یک Makefile یا CMakeLists ساده بنویسید."],
        "gcc -std=c17 -O2 -Wall -Wextra main.c -o app",
        "# compiler options applied",
        "وابستگی‌های سرآیند را در سیستم بیلد ثبت کنید و پرچم‌های warning را در همهٔ پیکربندی‌ها فعال نگه دارید.",
        "bash");

    add(867,
        "Preprocessor Options",
        "در این درس «Preprocessor Options» را بررسی می‌کنیم؛ این درس ابزارهای ساخت، کتابخانه‌ها، Make/CMake/Meson و گزینه‌های کامپایلر و لینکر را بررسی می‌کند.",
        ["Preprocessor Options: بیلد شامل پیش‌پردازش، کامپایل، اسمبل و لینک است و گزینه‌های include، define، بهینه‌سازی و warning بر آن اثر دارند.", "Preprocessor Options: کتابخانه‌های ایستا و پویا، Makefile، CMake، pkg-config و کامپایل متقابل پروژه‌های واقعی را مدیریت می‌کنند.", "کاربرد عملی: می‌توانید فایل شیء بسازید، کتابخانه ایجاد و لینک کنید و یک Makefile یا CMakeLists ساده بنویسید."],
        "gcc -E -DDEBUG=1 main.c -o main.i",
        "# preprocessor output written",
        "وابستگی‌های سرآیند را در سیستم بیلد ثبت کنید و پرچم‌های warning را در همهٔ پیکربندی‌ها فعال نگه دارید.",
        "bash");

    add(868,
        "Include Paths",
        "در این درس «Include Paths» را بررسی می‌کنیم؛ این درس ابزارهای ساخت، کتابخانه‌ها، Make/CMake/Meson و گزینه‌های کامپایلر و لینکر را بررسی می‌کند.",
        ["Include Paths: بیلد شامل پیش‌پردازش، کامپایل، اسمبل و لینک است و گزینه‌های include، define، بهینه‌سازی و warning بر آن اثر دارند.", "Include Paths: کتابخانه‌های ایستا و پویا، Makefile، CMake، pkg-config و کامپایل متقابل پروژه‌های واقعی را مدیریت می‌کنند.", "کاربرد عملی: می‌توانید فایل شیء بسازید، کتابخانه ایجاد و لینک کنید و یک Makefile یا CMakeLists ساده بنویسید."],
        "gcc -Iinclude -c src/main.c -o build/main.o",
        "# include path added",
        "وابستگی‌های سرآیند را در سیستم بیلد ثبت کنید و پرچم‌های warning را در همهٔ پیکربندی‌ها فعال نگه دارید.",
        "bash");

    add(869,
        "Macro Definitions from the Command Line",
        "در این درس «Macro Definitions from the Command Line» را بررسی می‌کنیم؛ این درس ابزارهای ساخت، کتابخانه‌ها، Make/CMake/Meson و گزینه‌های کامپایلر و لینکر را بررسی می‌کند.",
        ["Macro Definitions from the Command Line: بیلد شامل پیش‌پردازش، کامپایل، اسمبل و لینک است و گزینه‌های include، define، بهینه‌سازی و warning بر آن اثر دارند.", "Macro Definitions from the Command Line: کتابخانه‌های ایستا و پویا، Makefile، CMake، pkg-config و کامپایل متقابل پروژه‌های واقعی را مدیریت می‌کنند.", "کاربرد عملی: می‌توانید فایل شیء بسازید، کتابخانه ایجاد و لینک کنید و یک Makefile یا CMakeLists ساده بنویسید."],
        "gcc -DMAX_ITEMS=100 -DVERSION=2 -c main.c -o main.o",
        "# macro definitions passed from command line",
        "وابستگی‌های سرآیند را در سیستم بیلد ثبت کنید و پرچم‌های warning را در همهٔ پیکربندی‌ها فعال نگه دارید.",
        "bash");

    add(870,
        "Object File Generation",
        "در این درس «Object File Generation» را بررسی می‌کنیم؛ این درس ابزارهای ساخت، کتابخانه‌ها، Make/CMake/Meson و گزینه‌های کامپایلر و لینکر را بررسی می‌کند.",
        ["Object File Generation: بیلد شامل پیش‌پردازش، کامپایل، اسمبل و لینک است و گزینه‌های include، define، بهینه‌سازی و warning بر آن اثر دارند.", "Object File Generation: کتابخانه‌های ایستا و پویا، Makefile، CMake، pkg-config و کامپایل متقابل پروژه‌های واقعی را مدیریت می‌کنند.", "کاربرد عملی: می‌توانید فایل شیء بسازید، کتابخانه ایجاد و لینک کنید و یک Makefile یا CMakeLists ساده بنویسید."],
        "gcc -c main.c -o main.o\nfile main.o",
        "main.o: ELF 64-bit LSB relocatable",
        "وابستگی‌های سرآیند را در سیستم بیلد ثبت کنید و پرچم‌های warning را در همهٔ پیکربندی‌ها فعال نگه دارید.",
        "bash");

    add(871,
        "Assembly Output",
        "در این درس «Assembly Output» را بررسی می‌کنیم؛ این درس ابزارهای ساخت، کتابخانه‌ها، Make/CMake/Meson و گزینه‌های کامپایلر و لینکر را بررسی می‌کند.",
        ["Assembly Output: بیلد شامل پیش‌پردازش، کامپایل، اسمبل و لینک است و گزینه‌های include، define، بهینه‌سازی و warning بر آن اثر دارند.", "Assembly Output: کتابخانه‌های ایستا و پویا، Makefile، CMake، pkg-config و کامپایل متقابل پروژه‌های واقعی را مدیریت می‌کنند.", "کاربرد عملی: می‌توانید فایل شیء بسازید، کتابخانه ایجاد و لینک کنید و یک Makefile یا CMakeLists ساده بنویسید."],
        "gcc -S main.c -o main.s\nhead -n 5 main.s",
        "\t.file\t\"main.c\"",
        "وابستگی‌های سرآیند را در سیستم بیلد ثبت کنید و پرچم‌های warning را در همهٔ پیکربندی‌ها فعال نگه دارید.",
        "bash");

    add(872,
        "Linker Options",
        "در این درس «Linker Options» را بررسی می‌کنیم؛ این درس ابزارهای ساخت، کتابخانه‌ها، Make/CMake/Meson و گزینه‌های کامپایلر و لینکر را بررسی می‌کند.",
        ["Linker Options: بیلد شامل پیش‌پردازش، کامپایل، اسمبل و لینک است و گزینه‌های include، define، بهینه‌سازی و warning بر آن اثر دارند.", "Linker Options: کتابخانه‌های ایستا و پویا، Makefile، CMake، pkg-config و کامپایل متقابل پروژه‌های واقعی را مدیریت می‌کنند.", "کاربرد عملی: می‌توانید فایل شیء بسازید، کتابخانه ایجاد و لینک کنید و یک Makefile یا CMakeLists ساده بنویسید."],
        "gcc main.o util.o -Llib -lutil -Wl,-rpath,'$ORIGIN/lib' -o app",
        "# linker options applied",
        "وابستگی‌های سرآیند را در سیستم بیلد ثبت کنید و پرچم‌های warning را در همهٔ پیکربندی‌ها فعال نگه دارید.",
        "bash");

    add(873,
        "Static Libraries",
        "در این درس «Static Libraries» را بررسی می‌کنیم؛ این درس ابزارهای ساخت، کتابخانه‌ها، Make/CMake/Meson و گزینه‌های کامپایلر و لینکر را بررسی می‌کند.",
        ["Static Libraries: بیلد شامل پیش‌پردازش، کامپایل، اسمبل و لینک است و گزینه‌های include، define، بهینه‌سازی و warning بر آن اثر دارند.", "Static Libraries: کتابخانه‌های ایستا و پویا، Makefile، CMake، pkg-config و کامپایل متقابل پروژه‌های واقعی را مدیریت می‌کنند.", "کاربرد عملی: می‌توانید فایل شیء بسازید، کتابخانه ایجاد و لینک کنید و یک Makefile یا CMakeLists ساده بنویسید."],
        "ar rcs libutil.a util.o\nranlib libutil.a",
        "# static archive created",
        "وابستگی‌های سرآیند را در سیستم بیلد ثبت کنید و پرچم‌های warning را در همهٔ پیکربندی‌ها فعال نگه دارید.",
        "bash");

    add(874,
        "Shared Libraries",
        "در این درس «Shared Libraries» را بررسی می‌کنیم؛ این درس ابزارهای ساخت، کتابخانه‌ها، Make/CMake/Meson و گزینه‌های کامپایلر و لینکر را بررسی می‌کند.",
        ["Shared Libraries: بیلد شامل پیش‌پردازش، کامپایل، اسمبل و لینک است و گزینه‌های include، define، بهینه‌سازی و warning بر آن اثر دارند.", "Shared Libraries: کتابخانه‌های ایستا و پویا، Makefile، CMake، pkg-config و کامپایل متقابل پروژه‌های واقعی را مدیریت می‌کنند.", "کاربرد عملی: می‌توانید فایل شیء بسازید، کتابخانه ایجاد و لینک کنید و یک Makefile یا CMakeLists ساده بنویسید."],
        "gcc -fPIC -shared util.c -o libutil.so",
        "# shared object created",
        "وابستگی‌های سرآیند را در سیستم بیلد ثبت کنید و پرچم‌های warning را در همهٔ پیکربندی‌ها فعال نگه دارید.",
        "bash");

    add(875,
        "Creating a Library",
        "در این درس «Creating a Library» را بررسی می‌کنیم؛ این درس ابزارهای ساخت، کتابخانه‌ها، Make/CMake/Meson و گزینه‌های کامپایلر و لینکر را بررسی می‌کند.",
        ["Creating a Library: بیلد شامل پیش‌پردازش، کامپایل، اسمبل و لینک است و گزینه‌های include، define، بهینه‌سازی و warning بر آن اثر دارند.", "Creating a Library: کتابخانه‌های ایستا و پویا، Makefile، CMake، pkg-config و کامپایل متقابل پروژه‌های واقعی را مدیریت می‌کنند.", "کاربرد عملی: می‌توانید فایل شیء بسازید، کتابخانه ایجاد و لینک کنید و یک Makefile یا CMakeLists ساده بنویسید."],
        "gcc -fPIC -c util.c -o util.o\nar rcs libutil.a util.o",
        "# library built from object file",
        "وابستگی‌های سرآیند را در سیستم بیلد ثبت کنید و پرچم‌های warning را در همهٔ پیکربندی‌ها فعال نگه دارید.",
        "bash");

    add(876,
        "Linking External Libraries",
        "در این درس «Linking External Libraries» را بررسی می‌کنیم؛ این درس ابزارهای ساخت، کتابخانه‌ها، Make/CMake/Meson و گزینه‌های کامپایلر و لینکر را بررسی می‌کند.",
        ["Linking External Libraries: بیلد شامل پیش‌پردازش، کامپایل، اسمبل و لینک است و گزینه‌های include، define، بهینه‌سازی و warning بر آن اثر دارند.", "Linking External Libraries: کتابخانه‌های ایستا و پویا، Makefile، CMake، pkg-config و کامپایل متقابل پروژه‌های واقعی را مدیریت می‌کنند.", "کاربرد عملی: می‌توانید فایل شیء بسازید، کتابخانه ایجاد و لینک کنید و یک Makefile یا CMakeLists ساده بنویسید."],
        "gcc main.c -L/usr/local/lib -lcurl -o app",
        "# external library linked",
        "وابستگی‌های سرآیند را در سیستم بیلد ثبت کنید و پرچم‌های warning را در همهٔ پیکربندی‌ها فعال نگه دارید.",
        "bash");

    add(877,
        "Make",
        "در این درس «Make» را بررسی می‌کنیم؛ این درس ابزارهای ساخت، کتابخانه‌ها، Make/CMake/Meson و گزینه‌های کامپایلر و لینکر را بررسی می‌کند.",
        ["Make: بیلد شامل پیش‌پردازش، کامپایل، اسمبل و لینک است و گزینه‌های include، define، بهینه‌سازی و warning بر آن اثر دارند.", "Make: کتابخانه‌های ایستا و پویا، Makefile، CMake، pkg-config و کامپایل متقابل پروژه‌های واقعی را مدیریت می‌کنند.", "کاربرد عملی: می‌توانید فایل شیء بسازید، کتابخانه ایجاد و لینک کنید و یک Makefile یا CMakeLists ساده بنویسید."],
        "make --version | head -n 1",
        "GNU Make 4.4.1",
        "وابستگی‌های سرآیند را در سیستم بیلد ثبت کنید و پرچم‌های warning را در همهٔ پیکربندی‌ها فعال نگه دارید.",
        "bash");

    add(878,
        "Makefiles",
        "در این درس «Makefiles» را بررسی می‌کنیم؛ این درس ابزارهای ساخت، کتابخانه‌ها، Make/CMake/Meson و گزینه‌های کامپایلر و لینکر را بررسی می‌کند.",
        ["Makefiles: بیلد شامل پیش‌پردازش، کامپایل، اسمبل و لینک است و گزینه‌های include، define، بهینه‌سازی و warning بر آن اثر دارند.", "Makefiles: کتابخانه‌های ایستا و پویا، Makefile، CMake، pkg-config و کامپایل متقابل پروژه‌های واقعی را مدیریت می‌کنند.", "کاربرد عملی: می‌توانید فایل شیء بسازید، کتابخانه ایجاد و لینک کنید و یک Makefile یا CMakeLists ساده بنویسید."],
        "printf 'app: main.o util.o\\n\\tgcc main.o util.o -o app\\n\\nclean:\\n\\trm -f app *.o\\n' > Makefile\\nmake",
        "gcc main.o util.o -o app",
        "وابستگی‌های سرآیند را در سیستم بیلد ثبت کنید و پرچم‌های warning را در همهٔ پیکربندی‌ها فعال نگه دارید.",
        "bash");

    add(879,
        "CMake for C Projects",
        "در این درس «CMake for C Projects» را بررسی می‌کنیم؛ این درس ابزارهای ساخت، کتابخانه‌ها، Make/CMake/Meson و گزینه‌های کامپایلر و لینکر را بررسی می‌کند.",
        ["CMake for C Projects: بیلد شامل پیش‌پردازش، کامپایل، اسمبل و لینک است و گزینه‌های include، define، بهینه‌سازی و warning بر آن اثر دارند.", "CMake for C Projects: کتابخانه‌های ایستا و پویا، Makefile، CMake، pkg-config و کامپایل متقابل پروژه‌های واقعی را مدیریت می‌کنند.", "کاربرد عملی: می‌توانید فایل شیء بسازید، کتابخانه ایجاد و لینک کنید و یک Makefile یا CMakeLists ساده بنویسید."],
        "printf 'cmake_minimum_required(VERSION 3.20)\\nproject(demo C)\\nadd_executable(demo main.c)\\n' > CMakeLists.txt\\ncmake -S . -B build",
        "-- Build files have been written to: build",
        "وابستگی‌های سرآیند را در سیستم بیلد ثبت کنید و پرچم‌های warning را در همهٔ پیکربندی‌ها فعال نگه دارید.",
        "bash");

    add(880,
        "Meson Build System",
        "در این درس «Meson Build System» را بررسی می‌کنیم؛ این درس ابزارهای ساخت، کتابخانه‌ها، Make/CMake/Meson و گزینه‌های کامپایلر و لینکر را بررسی می‌کند.",
        ["Meson Build System: بیلد شامل پیش‌پردازش، کامپایل، اسمبل و لینک است و گزینه‌های include، define، بهینه‌سازی و warning بر آن اثر دارند.", "Meson Build System: کتابخانه‌های ایستا و پویا، Makefile، CMake، pkg-config و کامپایل متقابل پروژه‌های واقعی را مدیریت می‌کنند.", "کاربرد عملی: می‌توانید فایل شیء بسازید، کتابخانه ایجاد و لینک کنید و یک Makefile یا CMakeLists ساده بنویسید."],
        "meson setup build && meson compile -C build && meson test -C build",
        "# Meson configured, compiled, and tested",
        "وابستگی‌های سرآیند را در سیستم بیلد ثبت کنید و پرچم‌های warning را در همهٔ پیکربندی‌ها فعال نگه دارید.",
        "bash");

    add(881,
        "pkg-config",
        "در این درس «pkg-config» را بررسی می‌کنیم؛ این درس ابزارهای ساخت، کتابخانه‌ها، Make/CMake/Meson و گزینه‌های کامپایلر و لینکر را بررسی می‌کند.",
        ["pkg-config: بیلد شامل پیش‌پردازش، کامپایل، اسمبل و لینک است و گزینه‌های include، define، بهینه‌سازی و warning بر آن اثر دارند.", "pkg-config: کتابخانه‌های ایستا و پویا، Makefile، CMake، pkg-config و کامپایل متقابل پروژه‌های واقعی را مدیریت می‌کنند.", "کاربرد عملی: می‌توانید فایل شیء بسازید، کتابخانه ایجاد و لینک کنید و یک Makefile یا CMakeLists ساده بنویسید."],
        "pkg-config --cflags --libs libcurl",
        "-I/usr/include/curl -lcurl",
        "وابستگی‌های سرآیند را در سیستم بیلد ثبت کنید و پرچم‌های warning را در همهٔ پیکربندی‌ها فعال نگه دارید.",
        "bash");

    add(882,
        "Cross Compilation",
        "در این درس «Cross Compilation» را بررسی می‌کنیم؛ این درس ابزارهای ساخت، کتابخانه‌ها، Make/CMake/Meson و گزینه‌های کامپایلر و لینکر را بررسی می‌کند.",
        ["Cross Compilation: بیلد شامل پیش‌پردازش، کامپایل، اسمبل و لینک است و گزینه‌های include، define، بهینه‌سازی و warning بر آن اثر دارند.", "Cross Compilation: کتابخانه‌های ایستا و پویا، Makefile، CMake، pkg-config و کامپایل متقابل پروژه‌های واقعی را مدیریت می‌کنند.", "کاربرد عملی: می‌توانید فایل شیء بسازید، کتابخانه ایجاد و لینک کنید و یک Makefile یا CMakeLists ساده بنویسید."],
        "aarch64-linux-gnu-gcc -Wall main.c -o app-arm64",
        "# cross-compiled executable for ARM64",
        "وابستگی‌های سرآیند را در سیستم بیلد ثبت کنید و پرچم‌های warning را در همهٔ پیکربندی‌ها فعال نگه دارید.",
        "bash");

    add(883,
        "Compiler Optimization Levels",
        "در این درس «Compiler Optimization Levels» را بررسی می‌کنیم؛ این درس ابزارهای ساخت، کتابخانه‌ها، Make/CMake/Meson و گزینه‌های کامپایلر و لینکر را بررسی می‌کند.",
        ["Compiler Optimization Levels: بیلد شامل پیش‌پردازش، کامپایل، اسمبل و لینک است و گزینه‌های include، define، بهینه‌سازی و warning بر آن اثر دارند.", "Compiler Optimization Levels: کتابخانه‌های ایستا و پویا، Makefile، CMake، pkg-config و کامپایل متقابل پروژه‌های واقعی را مدیریت می‌کنند.", "کاربرد عملی: می‌توانید فایل شیء بسازید، کتابخانه ایجاد و لینک کنید و یک Makefile یا CMakeLists ساده بنویسید."],
        "gcc -O0 main.c -o app0\\ngcc -O2 main.c -o app2\\ngcc -Os main.c -o apps",
        "# optimization levels compared",
        "وابستگی‌های سرآیند را در سیستم بیلد ثبت کنید و پرچم‌های warning را در همهٔ پیکربندی‌ها فعال نگه دارید.",
        "bash");

    add(884,
        "Link-Time Optimization",
        "در این درس «Link-Time Optimization» را بررسی می‌کنیم؛ این درس ابزارهای ساخت، کتابخانه‌ها، Make/CMake/Meson و گزینه‌های کامپایلر و لینکر را بررسی می‌کند.",
        ["Link-Time Optimization: بیلد شامل پیش‌پردازش، کامپایل، اسمبل و لینک است و گزینه‌های include، define، بهینه‌سازی و warning بر آن اثر دارند.", "Link-Time Optimization: کتابخانه‌های ایستا و پویا، Makefile، CMake، pkg-config و کامپایل متقابل پروژه‌های واقعی را مدیریت می‌کنند.", "کاربرد عملی: می‌توانید فایل شیء بسازید، کتابخانه ایجاد و لینک کنید و یک Makefile یا CMakeLists ساده بنویسید."],
        "gcc -flto -O2 main.c util.c -o app_lto",
        "# link-time optimization enabled",
        "وابستگی‌های سرآیند را در سیستم بیلد ثبت کنید و پرچم‌های warning را در همهٔ پیکربندی‌ها فعال نگه دارید.",
        "bash");

    add(885,
        "Dependency Management",
        "در این درس «Dependency Management» را بررسی می‌کنیم؛ این درس ابزارهای ساخت، کتابخانه‌ها، Make/CMake/Meson و گزینه‌های کامپایلر و لینکر را بررسی می‌کند.",
        ["Dependency Management: بیلد شامل پیش‌پردازش، کامپایل، اسمبل و لینک است و گزینه‌های include، define، بهینه‌سازی و warning بر آن اثر دارند.", "Dependency Management: کتابخانه‌های ایستا و پویا، Makefile، CMake، pkg-config و کامپایل متقابل پروژه‌های واقعی را مدیریت می‌کنند.", "کاربرد عملی: می‌توانید فایل شیء بسازید، کتابخانه ایجاد و لینک کنید و یک Makefile یا CMakeLists ساده بنویسید."],
        "gcc -MMD -MP -c main.c -o main.o\ncat main.d",
        "main.o: main.c util.h",
        "وابستگی‌های سرآیند را در سیستم بیلد ثبت کنید و پرچم‌های warning را در همهٔ پیکربندی‌ها فعال نگه دارید.",
        "bash");

    add(886,
        "Packaging C Applications",
        "در این درس «Packaging C Applications» را بررسی می‌کنیم؛ این درس ابزارهای ساخت، کتابخانه‌ها، Make/CMake/Meson و گزینه‌های کامپایلر و لینکر را بررسی می‌کند.",
        ["Packaging C Applications: بیلد شامل پیش‌پردازش، کامپایل، اسمبل و لینک است و گزینه‌های include، define، بهینه‌سازی و warning بر آن اثر دارند.", "Packaging C Applications: کتابخانه‌های ایستا و پویا، Makefile، CMake، pkg-config و کامپایل متقابل پروژه‌های واقعی را مدیریت می‌کنند.", "کاربرد عملی: می‌توانید فایل شیء بسازید، کتابخانه ایجاد و لینک کنید و یک Makefile یا CMakeLists ساده بنویسید."],
        "mkdir -p package/bin package/include\\ncp app package/bin/\\ncp util.h package/include/",
        "package/bin/app\npackage/include/util.h",
        "وابستگی‌های سرآیند را در سیستم بیلد ثبت کنید و پرچم‌های warning را در همهٔ پیکربندی‌ها فعال نگه دارید.",
        "bash");

})();
