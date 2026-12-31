(function () {
    const add = cGroup("03. Program Structure and Compilation Process");

    add(37,
        "Structure of a C Program",
        "در این درس «Structure of a C Program» را بررسی می‌کنیم؛ این درس ساختار برنامهٔ C و مراحل تبدیل کد منبع به فایل اجرایی را توضیح می‌دهد.",
        ["Structure of a C Program: هر برنامه از فایل‌های منبع و سرآیند تشکیل می‌شود و تابع `main` نقطهٔ ورود اجرای استاندارد است.", "Structure of a C Program: پیش‌پردازش، کامپایل، اسمبل و لینک مرحله‌های اصلی زنجیرهٔ ترجمه هستند.", "کاربرد عملی: می‌توانید خطاهای هر مرحله را تشخیص دهید و فایل‌های شیء و کتابخانه‌ها را در بیلد مدیریت کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"A C program has preprocessor directives, declarations, and functions.\\n\");\n    return 0;\n}",
        "A C program has preprocessor directives, declarations, and functions.",
        "وقتی خطای لینک می‌گیرید، ابتدا نام نماد و فایل‌های شیء را بررسی کنید، نه سورس را.",
        "c");

    add(38,
        "Source Files and Header Files",
        "در این درس «Source Files and Header Files» را بررسی می‌کنیم؛ این درس ساختار برنامهٔ C و مراحل تبدیل کد منبع به فایل اجرایی را توضیح می‌دهد.",
        ["Source Files and Header Files: هر برنامه از فایل‌های منبع و سرآیند تشکیل می‌شود و تابع `main` نقطهٔ ورود اجرای استاندارد است.", "Source Files and Header Files: پیش‌پردازش، کامپایل، اسمبل و لینک مرحله‌های اصلی زنجیرهٔ ترجمه هستند.", "کاربرد عملی: می‌توانید خطاهای هر مرحله را تشخیص دهید و فایل‌های شیء و کتابخانه‌ها را در بیلد مدیریت کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"Source files hold definitions; headers share declarations.\\n\");\n    return 0;\n}",
        "Source files hold definitions; headers share declarations.",
        "وقتی خطای لینک می‌گیرید، ابتدا نام نماد و فایل‌های شیء را بررسی کنید، نه سورس را.",
        "c");

    add(39,
        "The main Function",
        "در این درس «The main Function» را بررسی می‌کنیم؛ این درس ساختار برنامهٔ C و مراحل تبدیل کد منبع به فایل اجرایی را توضیح می‌دهد.",
        ["The main Function: هر برنامه از فایل‌های منبع و سرآیند تشکیل می‌شود و تابع `main` نقطهٔ ورود اجرای استاندارد است.", "The main Function: پیش‌پردازش، کامپایل، اسمبل و لینک مرحله‌های اصلی زنجیرهٔ ترجمه هستند.", "کاربرد عملی: می‌توانید خطاهای هر مرحله را تشخیص دهید و فایل‌های شیء و کتابخانه‌ها را در بیلد مدیریت کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"main is the entry point for a hosted C program.\\n\");\n    return 0;\n}",
        "main is the entry point for a hosted C program.",
        "وقتی خطای لینک می‌گیرید، ابتدا نام نماد و فایل‌های شیء را بررسی کنید، نه سورس را.",
        "c");

    add(40,
        "Command-Line Return Status",
        "در این درس «Command-Line Return Status» را بررسی می‌کنیم؛ این درس ساختار برنامهٔ C و مراحل تبدیل کد منبع به فایل اجرایی را توضیح می‌دهد.",
        ["Command-Line Return Status: هر برنامه از فایل‌های منبع و سرآیند تشکیل می‌شود و تابع `main` نقطهٔ ورود اجرای استاندارد است.", "Command-Line Return Status: پیش‌پردازش، کامپایل، اسمبل و لینک مرحله‌های اصلی زنجیرهٔ ترجمه هستند.", "کاربرد عملی: می‌توانید خطاهای هر مرحله را تشخیص دهید و فایل‌های شیء و کتابخانه‌ها را در بیلد مدیریت کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"Returning 0 from main reports success.\\n\");\n    return 0;\n}",
        "Returning 0 from main reports success.",
        "وقتی خطای لینک می‌گیرید، ابتدا نام نماد و فایل‌های شیء را بررسی کنید، نه سورس را.",
        "c");

    add(41,
        "Hosted and Freestanding Implementations",
        "در این درس «Hosted and Freestanding Implementations» را بررسی می‌کنیم؛ این درس ساختار برنامهٔ C و مراحل تبدیل کد منبع به فایل اجرایی را توضیح می‌دهد.",
        ["Hosted and Freestanding Implementations: هر برنامه از فایل‌های منبع و سرآیند تشکیل می‌شود و تابع `main` نقطهٔ ورود اجرای استاندارد است.", "Hosted and Freestanding Implementations: پیش‌پردازش، کامپایل، اسمبل و لینک مرحله‌های اصلی زنجیرهٔ ترجمه هستند.", "کاربرد عملی: می‌توانید خطاهای هر مرحله را تشخیص دهید و فایل‌های شیء و کتابخانه‌ها را در بیلد مدیریت کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"Hosted C has the standard library; freestanding does not require it.\\n\");\n    return 0;\n}",
        "Hosted C has the standard library; freestanding does not require it.",
        "وقتی خطای لینک می‌گیرید، ابتدا نام نماد و فایل‌های شیء را بررسی کنید، نه سورس را.",
        "c");

    add(42,
        "Translation Phases",
        "در این درس «Translation Phases» را بررسی می‌کنیم؛ این درس ساختار برنامهٔ C و مراحل تبدیل کد منبع به فایل اجرایی را توضیح می‌دهد.",
        ["Translation Phases: هر برنامه از فایل‌های منبع و سرآیند تشکیل می‌شود و تابع `main` نقطهٔ ورود اجرای استاندارد است.", "Translation Phases: پیش‌پردازش، کامپایل، اسمبل و لینک مرحله‌های اصلی زنجیرهٔ ترجمه هستند.", "کاربرد عملی: می‌توانید خطاهای هر مرحله را تشخیص دهید و فایل‌های شیء و کتابخانه‌ها را در بیلد مدیریت کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"Translation phases: characters, lines, tokens, preprocessing, compilation.\\n\");\n    return 0;\n}",
        "Translation phases: characters, lines, tokens, preprocessing, compilation.",
        "وقتی خطای لینک می‌گیرید، ابتدا نام نماد و فایل‌های شیء را بررسی کنید، نه سورس را.",
        "c");

    add(43,
        "Preprocessing",
        "در این درس «Preprocessing» را بررسی می‌کنیم؛ این درس ساختار برنامهٔ C و مراحل تبدیل کد منبع به فایل اجرایی را توضیح می‌دهد.",
        ["Preprocessing: هر برنامه از فایل‌های منبع و سرآیند تشکیل می‌شود و تابع `main` نقطهٔ ورود اجرای استاندارد است.", "Preprocessing: پیش‌پردازش، کامپایل، اسمبل و لینک مرحله‌های اصلی زنجیرهٔ ترجمه هستند.", "کاربرد عملی: می‌توانید خطاهای هر مرحله را تشخیص دهید و فایل‌های شیء و کتابخانه‌ها را در بیلد مدیریت کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"Preprocessing expands includes and macros.\\n\");\n    return 0;\n}",
        "Preprocessing expands includes and macros.",
        "وقتی خطای لینک می‌گیرید، ابتدا نام نماد و فایل‌های شیء را بررسی کنید، نه سورس را.",
        "c");

    add(44,
        "Compilation",
        "در این درس «Compilation» را بررسی می‌کنیم؛ این درس ساختار برنامهٔ C و مراحل تبدیل کد منبع به فایل اجرایی را توضیح می‌دهد.",
        ["Compilation: هر برنامه از فایل‌های منبع و سرآیند تشکیل می‌شود و تابع `main` نقطهٔ ورود اجرای استاندارد است.", "Compilation: پیش‌پردازش، کامپایل، اسمبل و لینک مرحله‌های اصلی زنجیرهٔ ترجمه هستند.", "کاربرد عملی: می‌توانید خطاهای هر مرحله را تشخیص دهید و فایل‌های شیء و کتابخانه‌ها را در بیلد مدیریت کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"Compilation translates preprocessed C into assembly.\\n\");\n    return 0;\n}",
        "Compilation translates preprocessed C into assembly.",
        "وقتی خطای لینک می‌گیرید، ابتدا نام نماد و فایل‌های شیء را بررسی کنید، نه سورس را.",
        "c");

    add(45,
        "Assembly",
        "در این درس «Assembly» را بررسی می‌کنیم؛ این درس ساختار برنامهٔ C و مراحل تبدیل کد منبع به فایل اجرایی را توضیح می‌دهد.",
        ["Assembly: هر برنامه از فایل‌های منبع و سرآیند تشکیل می‌شود و تابع `main` نقطهٔ ورود اجرای استاندارد است.", "Assembly: پیش‌پردازش، کامپایل، اسمبل و لینک مرحله‌های اصلی زنجیرهٔ ترجمه هستند.", "کاربرد عملی: می‌توانید خطاهای هر مرحله را تشخیص دهید و فایل‌های شیء و کتابخانه‌ها را در بیلد مدیریت کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"Assembly translates assembly into machine code.\\n\");\n    return 0;\n}",
        "Assembly translates assembly into machine code.",
        "وقتی خطای لینک می‌گیرید، ابتدا نام نماد و فایل‌های شیء را بررسی کنید، نه سورس را.",
        "c");

    add(46,
        "Linking",
        "در این درس «Linking» را بررسی می‌کنیم؛ این درس ساختار برنامهٔ C و مراحل تبدیل کد منبع به فایل اجرایی را توضیح می‌دهد.",
        ["Linking: هر برنامه از فایل‌های منبع و سرآیند تشکیل می‌شود و تابع `main` نقطهٔ ورود اجرای استاندارد است.", "Linking: پیش‌پردازش، کامپایل، اسمبل و لینک مرحله‌های اصلی زنجیرهٔ ترجمه هستند.", "کاربرد عملی: می‌توانید خطاهای هر مرحله را تشخیص دهید و فایل‌های شیء و کتابخانه‌ها را در بیلد مدیریت کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"Linking combines object files and libraries.\\n\");\n    return 0;\n}",
        "Linking combines object files and libraries.",
        "وقتی خطای لینک می‌گیرید، ابتدا نام نماد و فایل‌های شیء را بررسی کنید، نه سورس را.",
        "c");

    add(47,
        "Executable Generation",
        "در این درس «Executable Generation» را بررسی می‌کنیم؛ این درس ساختار برنامهٔ C و مراحل تبدیل کد منبع به فایل اجرایی را توضیح می‌دهد.",
        ["Executable Generation: هر برنامه از فایل‌های منبع و سرآیند تشکیل می‌شود و تابع `main` نقطهٔ ورود اجرای استاندارد است.", "Executable Generation: پیش‌پردازش، کامپایل، اسمبل و لینک مرحله‌های اصلی زنجیرهٔ ترجمه هستند.", "کاربرد عملی: می‌توانید خطاهای هر مرحله را تشخیص دهید و فایل‌های شیء و کتابخانه‌ها را در بیلد مدیریت کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"Executable generation finishes with a linked binary.\\n\");\n    return 0;\n}",
        "Executable generation finishes with a linked binary.",
        "وقتی خطای لینک می‌گیرید، ابتدا نام نماد و فایل‌های شیء را بررسی کنید، نه سورس را.",
        "c");

    add(48,
        "Object Files",
        "در این درس «Object Files» را بررسی می‌کنیم؛ این درس ساختار برنامهٔ C و مراحل تبدیل کد منبع به فایل اجرایی را توضیح می‌دهد.",
        ["Object Files: هر برنامه از فایل‌های منبع و سرآیند تشکیل می‌شود و تابع `main` نقطهٔ ورود اجرای استاندارد است.", "Object Files: پیش‌پردازش، کامپایل، اسمبل و لینک مرحله‌های اصلی زنجیرهٔ ترجمه هستند.", "کاربرد عملی: می‌توانید خطاهای هر مرحله را تشخیص دهید و فایل‌های شیء و کتابخانه‌ها را در بیلد مدیریت کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"Object files contain compiled code and symbols.\\n\");\n    return 0;\n}",
        "Object files contain compiled code and symbols.",
        "وقتی خطای لینک می‌گیرید، ابتدا نام نماد و فایل‌های شیء را بررسی کنید، نه سورس را.",
        "c");

    add(49,
        "Static and Dynamic Linking",
        "در این درس «Static and Dynamic Linking» را بررسی می‌کنیم؛ این درس ساختار برنامهٔ C و مراحل تبدیل کد منبع به فایل اجرایی را توضیح می‌دهد.",
        ["Static and Dynamic Linking: هر برنامه از فایل‌های منبع و سرآیند تشکیل می‌شود و تابع `main` نقطهٔ ورود اجرای استاندارد است.", "Static and Dynamic Linking: پیش‌پردازش، کامپایل، اسمبل و لینک مرحله‌های اصلی زنجیرهٔ ترجمه هستند.", "کاربرد عملی: می‌توانید خطاهای هر مرحله را تشخیص دهید و فایل‌های شیء و کتابخانه‌ها را در بیلد مدیریت کنید."],
        "gcc -c hello.c -o hello.o\ngcc hello.o -o hello",
        "# static step at link time; shared libraries load at runtime",
        "وقتی خطای لینک می‌گیرید، ابتدا نام نماد و فایل‌های شیء را بررسی کنید، نه سورس را.",
        "bash");

    add(50,
        "Program Startup and Termination",
        "در این درس «Program Startup and Termination» را بررسی می‌کنیم؛ این درس ساختار برنامهٔ C و مراحل تبدیل کد منبع به فایل اجرایی را توضیح می‌دهد.",
        ["Program Startup and Termination: هر برنامه از فایل‌های منبع و سرآیند تشکیل می‌شود و تابع `main` نقطهٔ ورود اجرای استاندارد است.", "Program Startup and Termination: پیش‌پردازش، کامپایل، اسمبل و لینک مرحله‌های اصلی زنجیرهٔ ترجمه هستند.", "کاربرد عملی: می‌توانید خطاهای هر مرحله را تشخیص دهید و فایل‌های شیء و کتابخانه‌ها را در بیلد مدیریت کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"Startup runs before main; termination flushes streams and calls atexit.\\n\");\n    return 0;\n}",
        "Startup runs before main; termination flushes streams and calls atexit.",
        "وقتی خطای لینک می‌گیرید، ابتدا نام نماد و فایل‌های شیء را بررسی کنید، نه سورس را.",
        "c");

    add(51,
        "Entry Point and Runtime Environment",
        "در این درس «Entry Point and Runtime Environment» را بررسی می‌کنیم؛ این درس ساختار برنامهٔ C و مراحل تبدیل کد منبع به فایل اجرایی را توضیح می‌دهد.",
        ["Entry Point and Runtime Environment: هر برنامه از فایل‌های منبع و سرآیند تشکیل می‌شود و تابع `main` نقطهٔ ورود اجرای استاندارد است.", "Entry Point and Runtime Environment: پیش‌پردازش، کامپایل، اسمبل و لینک مرحله‌های اصلی زنجیرهٔ ترجمه هستند.", "کاربرد عملی: می‌توانید خطاهای هر مرحله را تشخیص دهید و فایل‌های شیء و کتابخانه‌ها را در بیلد مدیریت کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"The runtime environment initializes arguments and the C runtime.\\n\");\n    return 0;\n}",
        "The runtime environment initializes arguments and the C runtime.",
        "وقتی خطای لینک می‌گیرید، ابتدا نام نماد و فایل‌های شیء را بررسی کنید، نه سورس را.",
        "c");

    add(52,
        "Compilation Pipeline",
        "در این درس «Compilation Pipeline» را بررسی می‌کنیم؛ این درس ساختار برنامهٔ C و مراحل تبدیل کد منبع به فایل اجرایی را توضیح می‌دهد.",
        ["Compilation Pipeline: هر برنامه از فایل‌های منبع و سرآیند تشکیل می‌شود و تابع `main` نقطهٔ ورود اجرای استاندارد است.", "Compilation Pipeline: پیش‌پردازش، کامپایل، اسمبل و لینک مرحله‌های اصلی زنجیرهٔ ترجمه هستند.", "کاربرد عملی: می‌توانید خطاهای هر مرحله را تشخیص دهید و فایل‌های شیء و کتابخانه‌ها را در بیلد مدیریت کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"Pipeline: .c -> preprocessor -> compiler -> assembler -> linker -> executable.\\n\");\n    return 0;\n}",
        "Pipeline: .c -> preprocessor -> compiler -> assembler -> linker -> executable.",
        "وقتی خطای لینک می‌گیرید، ابتدا نام نماد و فایل‌های شیء را بررسی کنید، نه سورس را.",
        "c");

})();
