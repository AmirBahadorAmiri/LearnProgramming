(function () {
    const add = cppGroup("39. Modules and Modern Code Organization");

    add(1081,
        "Introduction to C++ Modules",
        "در این درس «Introduction to C++ Modules» را بررسی می‌کنیم؛ ماژول‌های C++20 روش مدرن سازمان‌دهی کد و جایگزین بخشی از سرآیندها هستند.",
        ["Introduction to C++ Modules: module، export، import، unit interface و implementation partition مفاهیم اصلی هستند.", "Introduction to C++ Modules: global module fragment و private module fragment کنترل مرزها را ممکن می‌کنند.", "کاربرد عملی: برای پروژه‌های جدید ساختار ماژولی را در کنار سرآیندهای کتابخانه‌های قدیمی در نظر بگیرید."],
        "// math.cppm\nexport module math;\nexport int add(int a, int b) { return a + b; }\n\n// main.cpp\nimport math;\nint main() { return add(2, 3) == 5 ? 0 : 1; }\n",
        "builds and returns 0",
        "از پشتیبانی ابزار ساخت و کامپایلر برای ماژول‌ها مطمئن شوید.",
        "cpp");

    add(1082,
        "Modules in C++20",
        "در این درس «Modules in C++20» را بررسی می‌کنیم؛ ماژول‌های C++20 روش مدرن سازمان‌دهی کد و جایگزین بخشی از سرآیندها هستند.",
        ["Modules in C++20: module، export، import، unit interface و implementation partition مفاهیم اصلی هستند.", "Modules in C++20: global module fragment و private module fragment کنترل مرزها را ممکن می‌کنند.", "کاربرد عملی: برای پروژه‌های جدید ساختار ماژولی را در کنار سرآیندهای کتابخانه‌های قدیمی در نظر بگیرید."],
        "export module app;\nexport int version() { return 20; }\n",
        "module interface unit",
        "از پشتیبانی ابزار ساخت و کامپایلر برای ماژول‌ها مطمئن شوید.",
        "cpp");

    add(1083,
        "Module Units",
        "در این درس «Module Units» را بررسی می‌کنیم؛ ماژول‌های C++20 روش مدرن سازمان‌دهی کد و جایگزین بخشی از سرآیندها هستند.",
        ["Module Units: module، export، import، unit interface و implementation partition مفاهیم اصلی هستند.", "Module Units: global module fragment و private module fragment کنترل مرزها را ممکن می‌کنند.", "کاربرد عملی: برای پروژه‌های جدید ساختار ماژولی را در کنار سرآیندهای کتابخانه‌های قدیمی در نظر بگیرید."],
        "module;\n#include <string>\nexport module demo;\nexport std::string name() { return \"demo\"; }\n",
        "module unit with global fragment",
        "از پشتیبانی ابزار ساخت و کامپایلر برای ماژول‌ها مطمئن شوید.",
        "cpp");

    add(1084,
        "Module Interface Units",
        "در این درس «Module Interface Units» را بررسی می‌کنیم؛ ماژول‌های C++20 روش مدرن سازمان‌دهی کد و جایگزین بخشی از سرآیندها هستند.",
        ["Module Interface Units: module، export، import، unit interface و implementation partition مفاهیم اصلی هستند.", "Module Interface Units: global module fragment و private module fragment کنترل مرزها را ممکن می‌کنند.", "کاربرد عملی: برای پروژه‌های جدید ساختار ماژولی را در کنار سرآیندهای کتابخانه‌های قدیمی در نظر بگیرید."],
        "export module shapes;\nexport int area(int w, int h) { return w * h; }\n",
        "exported interface",
        "از پشتیبانی ابزار ساخت و کامپایلر برای ماژول‌ها مطمئن شوید.",
        "cpp");

    add(1085,
        "Module Implementation Units",
        "در این درس «Module Implementation Units» را بررسی می‌کنیم؛ ماژول‌های C++20 روش مدرن سازمان‌دهی کد و جایگزین بخشی از سرآیندها هستند.",
        ["Module Implementation Units: module، export، import، unit interface و implementation partition مفاهیم اصلی هستند.", "Module Implementation Units: global module fragment و private module fragment کنترل مرزها را ممکن می‌کنند.", "کاربرد عملی: برای پروژه‌های جدید ساختار ماژولی را در کنار سرآیندهای کتابخانه‌های قدیمی در نظر بگیرید."],
        "module shapes;\nint internalHelper() { return 42; }\n",
        "implementation unit",
        "از پشتیبانی ابزار ساخت و کامپایلر برای ماژول‌ها مطمئن شوید.",
        "cpp");

    add(1086,
        "Named Modules",
        "در این درس «Named Modules» را بررسی می‌کنیم؛ ماژول‌های C++20 روش مدرن سازمان‌دهی کد و جایگزین بخشی از سرآیندها هستند.",
        ["Named Modules: module، export، import، unit interface و implementation partition مفاهیم اصلی هستند.", "Named Modules: global module fragment و private module fragment کنترل مرزها را ممکن می‌کنند.", "کاربرد عملی: برای پروژه‌های جدید ساختار ماژولی را در کنار سرآیندهای کتابخانه‌های قدیمی در نظر بگیرید."],
        "export module my.module;\nexport int value() { return 7; }\n",
        "named module my.module",
        "از پشتیبانی ابزار ساخت و کامپایلر برای ماژول‌ها مطمئن شوید.",
        "cpp");

    add(1087,
        "Module Declarations",
        "در این درس «Module Declarations» را بررسی می‌کنیم؛ ماژول‌های C++20 روش مدرن سازمان‌دهی کد و جایگزین بخشی از سرآیندها هستند.",
        ["Module Declarations: module، export، import، unit interface و implementation partition مفاهیم اصلی هستند.", "Module Declarations: global module fragment و private module fragment کنترل مرزها را ممکن می‌کنند.", "کاربرد عملی: برای پروژه‌های جدید ساختار ماژولی را در کنار سرآیندهای کتابخانه‌های قدیمی در نظر بگیرید."],
        "export module calculator;\n",
        "module declaration",
        "از پشتیبانی ابزار ساخت و کامپایلر برای ماژول‌ها مطمئن شوید.",
        "cpp");

    add(1088,
        "export Keyword",
        "در این درس «export Keyword» را بررسی می‌کنیم؛ ماژول‌های C++20 روش مدرن سازمان‌دهی کد و جایگزین بخشی از سرآیندها هستند.",
        ["export Keyword: module، export، import، unit interface و implementation partition مفاهیم اصلی هستند.", "export Keyword: global module fragment و private module fragment کنترل مرزها را ممکن می‌کنند.", "کاربرد عملی: برای پروژه‌های جدید ساختار ماژولی را در کنار سرآیندهای کتابخانه‌های قدیمی در نظر بگیرید."],
        "export module demo;\nexport int answer() { return 42; }\n",
        "answer is exported",
        "از پشتیبانی ابزار ساخت و کامپایلر برای ماژول‌ها مطمئن شوید.",
        "cpp");

    add(1089,
        "Importing Modules",
        "در این درس «Importing Modules» را بررسی می‌کنیم؛ ماژول‌های C++20 روش مدرن سازمان‌دهی کد و جایگزین بخشی از سرآیندها هستند.",
        ["Importing Modules: module، export، import، unit interface و implementation partition مفاهیم اصلی هستند.", "Importing Modules: global module fragment و private module fragment کنترل مرزها را ممکن می‌کنند.", "کاربرد عملی: برای پروژه‌های جدید ساختار ماژولی را در کنار سرآیندهای کتابخانه‌های قدیمی در نظر بگیرید."],
        "import math;\nint main() { return add(1, 2); }\n",
        "imports math module",
        "از پشتیبانی ابزار ساخت و کامپایلر برای ماژول‌ها مطمئن شوید.",
        "cpp");

    add(1090,
        "import Declarations",
        "در این درس «import Declarations» را بررسی می‌کنیم؛ ماژول‌های C++20 روش مدرن سازمان‌دهی کد و جایگزین بخشی از سرآیندها هستند.",
        ["import Declarations: module، export، import، unit interface و implementation partition مفاهیم اصلی هستند.", "import Declarations: global module fragment و private module fragment کنترل مرزها را ممکن می‌کنند.", "کاربرد عملی: برای پروژه‌های جدید ساختار ماژولی را در کنار سرآیندهای کتابخانه‌های قدیمی در نظر بگیرید."],
        "import <iostream>;\nimport <string>;\nint main() { std::cout << \"header units\"; }\n",
        "header units",
        "از پشتیبانی ابزار ساخت و کامپایلر برای ماژول‌ها مطمئن شوید.",
        "cpp");

    add(1091,
        "Exported Declarations",
        "در این درس «Exported Declarations» را بررسی می‌کنیم؛ ماژول‌های C++20 روش مدرن سازمان‌دهی کد و جایگزین بخشی از سرآیندها هستند.",
        ["Exported Declarations: module، export، import، unit interface و implementation partition مفاهیم اصلی هستند.", "Exported Declarations: global module fragment و private module fragment کنترل مرزها را ممکن می‌کنند.", "کاربرد عملی: برای پروژه‌های جدید ساختار ماژولی را در کنار سرآیندهای کتابخانه‌های قدیمی در نظر بگیرید."],
        "export module names;\nexport int id() { return 1; }\nexport namespace demo { int helper() { return 2; } }\n",
        "exported declarations",
        "از پشتیبانی ابزار ساخت و کامپایلر برای ماژول‌ها مطمئن شوید.",
        "cpp");

    add(1092,
        "Module Partitions",
        "در این درس «Module Partitions» را بررسی می‌کنیم؛ ماژول‌های C++20 روش مدرن سازمان‌دهی کد و جایگزین بخشی از سرآیندها هستند.",
        ["Module Partitions: module، export، import، unit interface و implementation partition مفاهیم اصلی هستند.", "Module Partitions: global module fragment و private module fragment کنترل مرزها را ممکن می‌کنند.", "کاربرد عملی: برای پروژه‌های جدید ساختار ماژولی را در کنار سرآیندهای کتابخانه‌های قدیمی در نظر بگیرید."],
        "export module app:core;\nexport int coreValue() { return 5; }\n// app.cppm: export module app; export import :core;\n",
        "module partition",
        "از پشتیبانی ابزار ساخت و کامپایلر برای ماژول‌ها مطمئن شوید.",
        "cpp");

    add(1093,
        "Module Implementation Partitions",
        "در این درس «Module Implementation Partitions» را بررسی می‌کنیم؛ ماژول‌های C++20 روش مدرن سازمان‌دهی کد و جایگزین بخشی از سرآیندها هستند.",
        ["Module Implementation Partitions: module، export، import، unit interface و implementation partition مفاهیم اصلی هستند.", "Module Implementation Partitions: global module fragment و private module fragment کنترل مرزها را ممکن می‌کنند.", "کاربرد عملی: برای پروژه‌های جدید ساختار ماژولی را در کنار سرآیندهای کتابخانه‌های قدیمی در نظر بگیرید."],
        "module app:detail;\nint hidden() { return 3; }\n",
        "implementation partition",
        "از پشتیبانی ابزار ساخت و کامپایلر برای ماژول‌ها مطمئن شوید.",
        "cpp");

    add(1094,
        "Global Module Fragment",
        "در این درس «Global Module Fragment» را بررسی می‌کنیم؛ ماژول‌های C++20 روش مدرن سازمان‌دهی کد و جایگزین بخشی از سرآیندها هستند.",
        ["Global Module Fragment: module، export، import، unit interface و implementation partition مفاهیم اصلی هستند.", "Global Module Fragment: global module fragment و private module fragment کنترل مرزها را ممکن می‌کنند.", "کاربرد عملی: برای پروژه‌های جدید ساختار ماژولی را در کنار سرآیندهای کتابخانه‌های قدیمی در نظر بگیرید."],
        "module;\n#include <vector>\nexport module data;\nexport int count() { return 3; }\n",
        "global module fragment",
        "از پشتیبانی ابزار ساخت و کامپایلر برای ماژول‌ها مطمئن شوید.",
        "cpp");

    add(1095,
        "Private Module Fragment",
        "در این درس «Private Module Fragment» را بررسی می‌کنیم؛ ماژول‌های C++20 روش مدرن سازمان‌دهی کد و جایگزین بخشی از سرآیندها هستند.",
        ["Private Module Fragment: module، export، import، unit interface و implementation partition مفاهیم اصلی هستند.", "Private Module Fragment: global module fragment و private module fragment کنترل مرزها را ممکن می‌کنند.", "کاربرد عملی: برای پروژه‌های جدید ساختار ماژولی را در کنار سرآیندهای کتابخانه‌های قدیمی در نظر بگیرید."],
        "export module secret;\nexport int publicValue();\nmodule :private;\nint publicValue() { return 8; }\n",
        "private module fragment",
        "از پشتیبانی ابزار ساخت و کامپایلر برای ماژول‌ها مطمئن شوید.",
        "cpp");

    add(1096,
        "Header Units",
        "در این درس «Header Units» را بررسی می‌کنیم؛ ماژول‌های C++20 روش مدرن سازمان‌دهی کد و جایگزین بخشی از سرآیندها هستند.",
        ["Header Units: module، export، import، unit interface و implementation partition مفاهیم اصلی هستند.", "Header Units: global module fragment و private module fragment کنترل مرزها را ممکن می‌کنند.", "کاربرد عملی: برای پروژه‌های جدید ساختار ماژولی را در کنار سرآیندهای کتابخانه‌های قدیمی در نظر بگیرید."],
        "import <vector>;\nimport <iostream>;\nint main() { std::vector<int> v{1, 2}; std::cout << v.size(); }\n",
        "2",
        "از پشتیبانی ابزار ساخت و کامپایلر برای ماژول‌ها مطمئن شوید.",
        "cpp");

    add(1097,
        "Importing Standard Library Modules",
        "در این درس «Importing Standard Library Modules» را بررسی می‌کنیم؛ ماژول‌های C++20 روش مدرن سازمان‌دهی کد و جایگزین بخشی از سرآیندها هستند.",
        ["Importing Standard Library Modules: module، export، import، unit interface و implementation partition مفاهیم اصلی هستند.", "Importing Standard Library Modules: global module fragment و private module fragment کنترل مرزها را ممکن می‌کنند.", "کاربرد عملی: برای پروژه‌های جدید ساختار ماژولی را در کنار سرآیندهای کتابخانه‌های قدیمی در نظر بگیرید."],
        "import std;\nint main() { std::cout << \"std module\"; }\n",
        "std module",
        "از پشتیبانی ابزار ساخت و کامپایلر برای ماژول‌ها مطمئن شوید.",
        "cpp");

    add(1098,
        "Modules vs Header Files",
        "در این درس «Modules vs Header Files» را بررسی می‌کنیم؛ ماژول‌های C++20 روش مدرن سازمان‌دهی کد و جایگزین بخشی از سرآیندها هستند.",
        ["Modules vs Header Files: module، export، import، unit interface و implementation partition مفاهیم اصلی هستند.", "Modules vs Header Files: global module fragment و private module fragment کنترل مرزها را ممکن می‌کنند.", "کاربرد عملی: برای پروژه‌های جدید ساختار ماژولی را در کنار سرآیندهای کتابخانه‌های قدیمی در نظر بگیرید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Modules isolate macros and compile once; headers are textual includes.\";\n}\n",
        "Modules isolate macros and compile once; headers are textual includes.",
        "از پشتیبانی ابزار ساخت و کامپایلر برای ماژول‌ها مطمئن شوید.",
        "cpp");

    add(1099,
        "Module Build Dependencies",
        "در این درس «Module Build Dependencies» را بررسی می‌کنیم؛ ماژول‌های C++20 روش مدرن سازمان‌دهی کد و جایگزین بخشی از سرآیندها هستند.",
        ["Module Build Dependencies: module، export، import، unit interface و implementation partition مفاهیم اصلی هستند.", "Module Build Dependencies: global module fragment و private module fragment کنترل مرزها را ممکن می‌کنند.", "کاربرد عملی: برای پروژه‌های جدید ساختار ماژولی را در کنار سرآیندهای کتابخانه‌های قدیمی در نظر بگیرید."],
        "g++ -std=c++20 -fmodules-ts -c math.cppm main.cpp",
        "(builds module interface and importer in dependency order)",
        "از پشتیبانی ابزار ساخت و کامپایلر برای ماژول‌ها مطمئن شوید.",
        "bash");

    add(1100,
        "Module Best Practices",
        "در این درس «Module Best Practices» را بررسی می‌کنیم؛ ماژول‌های C++20 روش مدرن سازمان‌دهی کد و جایگزین بخشی از سرآیندها هستند.",
        ["Module Best Practices: module، export، import، unit interface و implementation partition مفاهیم اصلی هستند.", "Module Best Practices: global module fragment و private module fragment کنترل مرزها را ممکن می‌کنند.", "کاربرد عملی: برای پروژه‌های جدید ساختار ماژولی را در کنار سرآیندهای کتابخانه‌های قدیمی در نظر بگیرید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Prefer small module interfaces and avoid exporting implementation details.\";\n}\n",
        "Prefer small module interfaces and avoid exporting implementation details.",
        "از پشتیبانی ابزار ساخت و کامپایلر برای ماژول‌ها مطمئن شوید.",
        "cpp");

})();
