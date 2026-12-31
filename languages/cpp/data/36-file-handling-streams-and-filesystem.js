(function () {
    const add = cppGroup("36. File Handling, Streams and Filesystem");

    add(988,
        "File Handling in C++",
        "در این درس «File Handling in C++» را بررسی می‌کنیم؛ ورود و خروج فایل، جریان‌های رشته‌ای و filesystem کار با داده‌های پایدار را ممکن می‌کنند.",
        ["File Handling in C++: fstream، ifstream، ofstream و stringstream جریان‌های پرکاربرد کتابخانهٔ استاندارد هستند.", "File Handling in C++: filesystem مسیرها، پیمایش دایرکتوری، کپی، جابه‌جایی و حذف را فراهم می‌کند.", "کاربرد عملی: پس از باز کردن فایل وضعیت جریان را بررسی کنید و از RAII برای بستن خودکار استفاده نمایید."],
        "#include <iostream>\n#include <fstream>\n#include <string>\n\nint main() {\n    std::ofstream out(\"demo.txt\");\n    out << \"hello\";\n    out.close();\n    std::ifstream in(\"demo.txt\");\n    std::string text;\n    in >> text;\n    std::cout << text;\n}\n",
        "hello",
        "برای مسیرها از std::filesystem::path و برای خطاها از error_code استفاده کنید.",
        "cpp");

    add(989,
        "<fstream> Header",
        "در این درس «<fstream> Header» را بررسی می‌کنیم؛ ورود و خروج فایل، جریان‌های رشته‌ای و filesystem کار با داده‌های پایدار را ممکن می‌کنند.",
        ["<fstream> Header: fstream، ifstream، ofstream و stringstream جریان‌های پرکاربرد کتابخانهٔ استاندارد هستند.", "<fstream> Header: filesystem مسیرها، پیمایش دایرکتوری، کپی، جابه‌جایی و حذف را فراهم می‌کند.", "کاربرد عملی: پس از باز کردن فایل وضعیت جریان را بررسی کنید و از RAII برای بستن خودکار استفاده نمایید."],
        "#include <iostream>\n#include <fstream>\n\nint main() {\n    std::ofstream out(\"cpp-demo.txt\");\n    out << 5;\n    out.close();\n    std::cout << \"written\";\n}\n",
        "written",
        "برای مسیرها از std::filesystem::path و برای خطاها از error_code استفاده کنید.",
        "cpp");

    add(990,
        "std::ifstream",
        "در این درس «std::ifstream» را بررسی می‌کنیم؛ ورود و خروج فایل، جریان‌های رشته‌ای و filesystem کار با داده‌های پایدار را ممکن می‌کنند.",
        ["std::ifstream: fstream، ifstream، ofstream و stringstream جریان‌های پرکاربرد کتابخانهٔ استاندارد هستند.", "std::ifstream: filesystem مسیرها، پیمایش دایرکتوری، کپی، جابه‌جایی و حذف را فراهم می‌کند.", "کاربرد عملی: پس از باز کردن فایل وضعیت جریان را بررسی کنید و از RAII برای بستن خودکار استفاده نمایید."],
        "#include <iostream>\n#include <fstream>\n\nint main() {\n    std::ofstream(\"cpp-read.txt\") << 7;\n    std::ifstream in(\"cpp-read.txt\");\n    int value = 0;\n    in >> value;\n    std::cout << value;\n}\n",
        "7",
        "برای مسیرها از std::filesystem::path و برای خطاها از error_code استفاده کنید.",
        "cpp");

    add(991,
        "std::ofstream",
        "در این درس «std::ofstream» را بررسی می‌کنیم؛ ورود و خروج فایل، جریان‌های رشته‌ای و filesystem کار با داده‌های پایدار را ممکن می‌کنند.",
        ["std::ofstream: fstream، ifstream، ofstream و stringstream جریان‌های پرکاربرد کتابخانهٔ استاندارد هستند.", "std::ofstream: filesystem مسیرها، پیمایش دایرکتوری، کپی، جابه‌جایی و حذف را فراهم می‌کند.", "کاربرد عملی: پس از باز کردن فایل وضعیت جریان را بررسی کنید و از RAII برای بستن خودکار استفاده نمایید."],
        "#include <iostream>\n#include <fstream>\n\nint main() {\n    std::ofstream out(\"cpp-out.txt\");\n    out << \"content\";\n    std::cout << \"saved\";\n}\n",
        "saved",
        "برای مسیرها از std::filesystem::path و برای خطاها از error_code استفاده کنید.",
        "cpp");

    add(992,
        "std::fstream",
        "در این درس «std::fstream» را بررسی می‌کنیم؛ ورود و خروج فایل، جریان‌های رشته‌ای و filesystem کار با داده‌های پایدار را ممکن می‌کنند.",
        ["std::fstream: fstream، ifstream، ofstream و stringstream جریان‌های پرکاربرد کتابخانهٔ استاندارد هستند.", "std::fstream: filesystem مسیرها، پیمایش دایرکتوری، کپی، جابه‌جایی و حذف را فراهم می‌کند.", "کاربرد عملی: پس از باز کردن فایل وضعیت جریان را بررسی کنید و از RAII برای بستن خودکار استفاده نمایید."],
        "#include <iostream>\n#include <fstream>\n\nint main() {\n    std::fstream file(\"cpp-rw.txt\", std::ios::in | std::ios::out | std::ios::trunc);\n    file << 9;\n    file.seekg(0);\n    int value = 0;\n    file >> value;\n    std::cout << value;\n}\n",
        "9",
        "برای مسیرها از std::filesystem::path و برای خطاها از error_code استفاده کنید.",
        "cpp");

    add(993,
        "Opening Files",
        "در این درس «Opening Files» را بررسی می‌کنیم؛ ورود و خروج فایل، جریان‌های رشته‌ای و filesystem کار با داده‌های پایدار را ممکن می‌کنند.",
        ["Opening Files: fstream، ifstream، ofstream و stringstream جریان‌های پرکاربرد کتابخانهٔ استاندارد هستند.", "Opening Files: filesystem مسیرها، پیمایش دایرکتوری، کپی، جابه‌جایی و حذف را فراهم می‌کند.", "کاربرد عملی: پس از باز کردن فایل وضعیت جریان را بررسی کنید و از RAII برای بستن خودکار استفاده نمایید."],
        "#include <iostream>\n#include <fstream>\n\nint main() {\n    std::ifstream file(\"missing.txt\");\n    std::cout << std::boolalpha << !file.is_open();\n}\n",
        "true",
        "برای مسیرها از std::filesystem::path و برای خطاها از error_code استفاده کنید.",
        "cpp");

    add(994,
        "Closing Files",
        "در این درس «Closing Files» را بررسی می‌کنیم؛ ورود و خروج فایل، جریان‌های رشته‌ای و filesystem کار با داده‌های پایدار را ممکن می‌کنند.",
        ["Closing Files: fstream، ifstream، ofstream و stringstream جریان‌های پرکاربرد کتابخانهٔ استاندارد هستند.", "Closing Files: filesystem مسیرها، پیمایش دایرکتوری، کپی، جابه‌جایی و حذف را فراهم می‌کند.", "کاربرد عملی: پس از باز کردن فایل وضعیت جریان را بررسی کنید و از RAII برای بستن خودکار استفاده نمایید."],
        "#include <iostream>\n#include <fstream>\n\nint main() {\n    std::ofstream out(\"cpp-close.txt\");\n    out.close();\n    std::cout << std::boolalpha << !out.is_open();\n}\n",
        "true",
        "برای مسیرها از std::filesystem::path و برای خطاها از error_code استفاده کنید.",
        "cpp");

    add(995,
        "Reading Text Files",
        "در این درس «Reading Text Files» را بررسی می‌کنیم؛ ورود و خروج فایل، جریان‌های رشته‌ای و filesystem کار با داده‌های پایدار را ممکن می‌کنند.",
        ["Reading Text Files: fstream، ifstream، ofstream و stringstream جریان‌های پرکاربرد کتابخانهٔ استاندارد هستند.", "Reading Text Files: filesystem مسیرها، پیمایش دایرکتوری، کپی، جابه‌جایی و حذف را فراهم می‌کند.", "کاربرد عملی: پس از باز کردن فایل وضعیت جریان را بررسی کنید و از RAII برای بستن خودکار استفاده نمایید."],
        "#include <iostream>\n#include <fstream>\n#include <string>\n\nint main() {\n    std::ofstream(\"cpp-lines.txt\") << \"first\\nsecond\";\n    std::ifstream in(\"cpp-lines.txt\");\n    std::string line;\n    std::getline(in, line);\n    std::cout << line;\n}\n",
        "first",
        "برای مسیرها از std::filesystem::path و برای خطاها از error_code استفاده کنید.",
        "cpp");

    add(996,
        "Writing Text Files",
        "در این درس «Writing Text Files» را بررسی می‌کنیم؛ ورود و خروج فایل، جریان‌های رشته‌ای و filesystem کار با داده‌های پایدار را ممکن می‌کنند.",
        ["Writing Text Files: fstream، ifstream، ofstream و stringstream جریان‌های پرکاربرد کتابخانهٔ استاندارد هستند.", "Writing Text Files: filesystem مسیرها، پیمایش دایرکتوری، کپی، جابه‌جایی و حذف را فراهم می‌کند.", "کاربرد عملی: پس از باز کردن فایل وضعیت جریان را بررسی کنید و از RAII برای بستن خودکار استفاده نمایید."],
        "#include <iostream>\n#include <fstream>\n\nint main() {\n    std::ofstream out(\"cpp-write.txt\");\n    out << \"text data\";\n    out.close();\n    std::cout << \"done\";\n}\n",
        "done",
        "برای مسیرها از std::filesystem::path و برای خطاها از error_code استفاده کنید.",
        "cpp");

    add(997,
        "Appending to Files",
        "در این درس «Appending to Files» را بررسی می‌کنیم؛ ورود و خروج فایل، جریان‌های رشته‌ای و filesystem کار با داده‌های پایدار را ممکن می‌کنند.",
        ["Appending to Files: fstream، ifstream، ofstream و stringstream جریان‌های پرکاربرد کتابخانهٔ استاندارد هستند.", "Appending to Files: filesystem مسیرها، پیمایش دایرکتوری، کپی، جابه‌جایی و حذف را فراهم می‌کند.", "کاربرد عملی: پس از باز کردن فایل وضعیت جریان را بررسی کنید و از RAII برای بستن خودکار استفاده نمایید."],
        "#include <iostream>\n#include <fstream>\n\nint main() {\n    std::ofstream out(\"cpp-append.txt\", std::ios::app);\n    out << \"more\";\n    out.close();\n    std::cout << \"appended\";\n}\n",
        "appended",
        "برای مسیرها از std::filesystem::path و برای خطاها از error_code استفاده کنید.",
        "cpp");

    add(998,
        "Binary File Operations",
        "در این درس «Binary File Operations» را بررسی می‌کنیم؛ ورود و خروج فایل، جریان‌های رشته‌ای و filesystem کار با داده‌های پایدار را ممکن می‌کنند.",
        ["Binary File Operations: fstream، ifstream، ofstream و stringstream جریان‌های پرکاربرد کتابخانهٔ استاندارد هستند.", "Binary File Operations: filesystem مسیرها، پیمایش دایرکتوری، کپی، جابه‌جایی و حذف را فراهم می‌کند.", "کاربرد عملی: پس از باز کردن فایل وضعیت جریان را بررسی کنید و از RAII برای بستن خودکار استفاده نمایید."],
        "#include <iostream>\n#include <fstream>\n\nint main() {\n    int value = 42;\n    std::ofstream out(\"cpp.bin\", std::ios::binary);\n    out.write(reinterpret_cast<const char*>(&value), sizeof(value));\n    out.close();\n    std::ifstream in(\"cpp.bin\", std::ios::binary);\n    int result = 0;\n    in.read(reinterpret_cast<char*>(&result), sizeof(result));\n    std::cout << result;\n}\n",
        "42",
        "برای مسیرها از std::filesystem::path و برای خطاها از error_code استفاده کنید.",
        "cpp");

    add(999,
        "File Modes",
        "در این درس «File Modes» را بررسی می‌کنیم؛ ورود و خروج فایل، جریان‌های رشته‌ای و filesystem کار با داده‌های پایدار را ممکن می‌کنند.",
        ["File Modes: fstream، ifstream، ofstream و stringstream جریان‌های پرکاربرد کتابخانهٔ استاندارد هستند.", "File Modes: filesystem مسیرها، پیمایش دایرکتوری، کپی، جابه‌جایی و حذف را فراهم می‌کند.", "کاربرد عملی: پس از باز کردن فایل وضعیت جریان را بررسی کنید و از RAII برای بستن خودکار استفاده نمایید."],
        "#include <iostream>\n#include <fstream>\n\nint main() {\n    std::ofstream out(\"cpp-mode.txt\", std::ios::out | std::ios::trunc);\n    out << \"fresh\";\n    out.close();\n    std::cout << \"mode set\";\n}\n",
        "mode set",
        "برای مسیرها از std::filesystem::path و برای خطاها از error_code استفاده کنید.",
        "cpp");

    add(1000,
        "File Positioning",
        "در این درس «File Positioning» را بررسی می‌کنیم؛ ورود و خروج فایل، جریان‌های رشته‌ای و filesystem کار با داده‌های پایدار را ممکن می‌کنند.",
        ["File Positioning: fstream، ifstream، ofstream و stringstream جریان‌های پرکاربرد کتابخانهٔ استاندارد هستند.", "File Positioning: filesystem مسیرها، پیمایش دایرکتوری، کپی، جابه‌جایی و حذف را فراهم می‌کند.", "کاربرد عملی: پس از باز کردن فایل وضعیت جریان را بررسی کنید و از RAII برای بستن خودکار استفاده نمایید."],
        "#include <iostream>\n#include <fstream>\n\nint main() {\n    std::fstream file(\"cpp-pos.txt\", std::ios::in | std::ios::out | std::ios::trunc);\n    file << \"abc\";\n    file.seekg(1);\n    char c = 0;\n    file.get(c);\n    std::cout << c;\n}\n",
        "b",
        "برای مسیرها از std::filesystem::path و برای خطاها از error_code استفاده کنید.",
        "cpp");

    add(1001,
        "seekg() and seekp()",
        "در این درس «seekg() and seekp()» را بررسی می‌کنیم؛ ورود و خروج فایل، جریان‌های رشته‌ای و filesystem کار با داده‌های پایدار را ممکن می‌کنند.",
        ["seekg() and seekp(): fstream، ifstream، ofstream و stringstream جریان‌های پرکاربرد کتابخانهٔ استاندارد هستند.", "seekg() and seekp(): filesystem مسیرها، پیمایش دایرکتوری، کپی، جابه‌جایی و حذف را فراهم می‌کند.", "کاربرد عملی: پس از باز کردن فایل وضعیت جریان را بررسی کنید و از RAII برای بستن خودکار استفاده نمایید."],
        "#include <iostream>\n#include <fstream>\n#include <string>\n\nint main() {\n    std::fstream file(\"cpp-seek.txt\", std::ios::in | std::ios::out | std::ios::trunc);\n    file << \"hello\";\n    file.seekp(0);\n    file << \"H\";\n    file.seekg(0);\n    std::string text;\n    file >> text;\n    std::cout << text;\n}\n",
        "Hello",
        "برای مسیرها از std::filesystem::path و برای خطاها از error_code استفاده کنید.",
        "cpp");

    add(1002,
        "tellg() and tellp()",
        "در این درس «tellg() and tellp()» را بررسی می‌کنیم؛ ورود و خروج فایل، جریان‌های رشته‌ای و filesystem کار با داده‌های پایدار را ممکن می‌کنند.",
        ["tellg() and tellp(): fstream، ifstream، ofstream و stringstream جریان‌های پرکاربرد کتابخانهٔ استاندارد هستند.", "tellg() and tellp(): filesystem مسیرها، پیمایش دایرکتوری، کپی، جابه‌جایی و حذف را فراهم می‌کند.", "کاربرد عملی: پس از باز کردن فایل وضعیت جریان را بررسی کنید و از RAII برای بستن خودکار استفاده نمایید."],
        "#include <iostream>\n#include <fstream>\n\nint main() {\n    std::fstream file(\"cpp-tell.txt\", std::ios::in | std::ios::out | std::ios::trunc);\n    file << \"abc\";\n    std::cout << file.tellp();\n}\n",
        "3",
        "برای مسیرها از std::filesystem::path و برای خطاها از error_code استفاده کنید.",
        "cpp");

    add(1003,
        "Stream States",
        "در این درس «Stream States» را بررسی می‌کنیم؛ ورود و خروج فایل، جریان‌های رشته‌ای و filesystem کار با داده‌های پایدار را ممکن می‌کنند.",
        ["Stream States: fstream، ifstream، ofstream و stringstream جریان‌های پرکاربرد کتابخانهٔ استاندارد هستند.", "Stream States: filesystem مسیرها، پیمایش دایرکتوری، کپی، جابه‌جایی و حذف را فراهم می‌کند.", "کاربرد عملی: پس از باز کردن فایل وضعیت جریان را بررسی کنید و از RAII برای بستن خودکار استفاده نمایید."],
        "#include <iostream>\n#include <fstream>\n\nint main() {\n    std::ifstream file(\"missing.txt\");\n    file >> std::ws;\n    std::cout << std::boolalpha << file.fail();\n}\n",
        "true",
        "برای مسیرها از std::filesystem::path و برای خطاها از error_code استفاده کنید.",
        "cpp");

    add(1004,
        "Stream Error Handling",
        "در این درس «Stream Error Handling» را بررسی می‌کنیم؛ ورود و خروج فایل، جریان‌های رشته‌ای و filesystem کار با داده‌های پایدار را ممکن می‌کنند.",
        ["Stream Error Handling: fstream، ifstream، ofstream و stringstream جریان‌های پرکاربرد کتابخانهٔ استاندارد هستند.", "Stream Error Handling: filesystem مسیرها، پیمایش دایرکتوری، کپی، جابه‌جایی و حذف را فراهم می‌کند.", "کاربرد عملی: پس از باز کردن فایل وضعیت جریان را بررسی کنید و از RAII برای بستن خودکار استفاده نمایید."],
        "// Focus: Stream Error Handling\n#include <iostream>\n\nint main() {\n    std::cout << std::boolalpha << std::cin.fail();\n}\n",
        "false",
        "برای مسیرها از std::filesystem::path و برای خطاها از error_code استفاده کنید.",
        "cpp");

    add(1005,
        "String Streams",
        "در این درس «String Streams» را بررسی می‌کنیم؛ ورود و خروج فایل، جریان‌های رشته‌ای و filesystem کار با داده‌های پایدار را ممکن می‌کنند.",
        ["String Streams: fstream، ifstream، ofstream و stringstream جریان‌های پرکاربرد کتابخانهٔ استاندارد هستند.", "String Streams: filesystem مسیرها، پیمایش دایرکتوری، کپی، جابه‌جایی و حذف را فراهم می‌کند.", "کاربرد عملی: پس از باز کردن فایل وضعیت جریان را بررسی کنید و از RAII برای بستن خودکار استفاده نمایید."],
        "#include <iostream>\n#include <sstream>\n\nint main() {\n    std::stringstream ss;\n    ss << 12 << \" \" << 30;\n    int a = 0, b = 0;\n    ss >> a >> b;\n    std::cout << a + b;\n}\n",
        "42",
        "برای مسیرها از std::filesystem::path و برای خطاها از error_code استفاده کنید.",
        "cpp");

    add(1006,
        "std::stringstream",
        "در این درس «std::stringstream» را بررسی می‌کنیم؛ ورود و خروج فایل، جریان‌های رشته‌ای و filesystem کار با داده‌های پایدار را ممکن می‌کنند.",
        ["std::stringstream: fstream، ifstream، ofstream و stringstream جریان‌های پرکاربرد کتابخانهٔ استاندارد هستند.", "std::stringstream: filesystem مسیرها، پیمایش دایرکتوری، کپی، جابه‌جایی و حذف را فراهم می‌کند.", "کاربرد عملی: پس از باز کردن فایل وضعیت جریان را بررسی کنید و از RAII برای بستن خودکار استفاده نمایید."],
        "#include <iostream>\n#include <sstream>\n\nint main() {\n    std::stringstream ss;\n    ss << \"value=\" << 5;\n    std::cout << ss.str();\n}\n",
        "value=5",
        "برای مسیرها از std::filesystem::path و برای خطاها از error_code استفاده کنید.",
        "cpp");

    add(1007,
        "std::istringstream",
        "در این درس «std::istringstream» را بررسی می‌کنیم؛ ورود و خروج فایل، جریان‌های رشته‌ای و filesystem کار با داده‌های پایدار را ممکن می‌کنند.",
        ["std::istringstream: fstream، ifstream، ofstream و stringstream جریان‌های پرکاربرد کتابخانهٔ استاندارد هستند.", "std::istringstream: filesystem مسیرها، پیمایش دایرکتوری، کپی، جابه‌جایی و حذف را فراهم می‌کند.", "کاربرد عملی: پس از باز کردن فایل وضعیت جریان را بررسی کنید و از RAII برای بستن خودکار استفاده نمایید."],
        "#include <iostream>\n#include <sstream>\n\nint main() {\n    std::istringstream in(\"10 20\");\n    int a = 0, b = 0;\n    in >> a >> b;\n    std::cout << a * b;\n}\n",
        "200",
        "برای مسیرها از std::filesystem::path و برای خطاها از error_code استفاده کنید.",
        "cpp");

    add(1008,
        "std::ostringstream",
        "در این درس «std::ostringstream» را بررسی می‌کنیم؛ ورود و خروج فایل، جریان‌های رشته‌ای و filesystem کار با داده‌های پایدار را ممکن می‌کنند.",
        ["std::ostringstream: fstream، ifstream، ofstream و stringstream جریان‌های پرکاربرد کتابخانهٔ استاندارد هستند.", "std::ostringstream: filesystem مسیرها، پیمایش دایرکتوری، کپی، جابه‌جایی و حذف را فراهم می‌کند.", "کاربرد عملی: پس از باز کردن فایل وضعیت جریان را بررسی کنید و از RAII برای بستن خودکار استفاده نمایید."],
        "#include <iostream>\n#include <sstream>\n\nint main() {\n    std::ostringstream out;\n    out << \"sum=\" << 2 + 3;\n    std::cout << out.str();\n}\n",
        "sum=5",
        "برای مسیرها از std::filesystem::path و برای خطاها از error_code استفاده کنید.",
        "cpp");

    add(1009,
        "Stream Buffers",
        "در این درس «Stream Buffers» را بررسی می‌کنیم؛ ورود و خروج فایل، جریان‌های رشته‌ای و filesystem کار با داده‌های پایدار را ممکن می‌کنند.",
        ["Stream Buffers: fstream، ifstream، ofstream و stringstream جریان‌های پرکاربرد کتابخانهٔ استاندارد هستند.", "Stream Buffers: filesystem مسیرها، پیمایش دایرکتوری، کپی، جابه‌جایی و حذف را فراهم می‌کند.", "کاربرد عملی: پس از باز کردن فایل وضعیت جریان را بررسی کنید و از RAII برای بستن خودکار استفاده نمایید."],
        "#include <iostream>\n#include <sstream>\n\nint main() {\n    std::ostringstream out;\n    out << \"buffered\";\n    std::cout << out.rdbuf();\n}\n",
        "buffered",
        "برای مسیرها از std::filesystem::path و برای خطاها از error_code استفاده کنید.",
        "cpp");

    add(1010,
        "Custom Stream Operators",
        "در این درس «Custom Stream Operators» را بررسی می‌کنیم؛ ورود و خروج فایل، جریان‌های رشته‌ای و filesystem کار با داده‌های پایدار را ممکن می‌کنند.",
        ["Custom Stream Operators: fstream، ifstream، ofstream و stringstream جریان‌های پرکاربرد کتابخانهٔ استاندارد هستند.", "Custom Stream Operators: filesystem مسیرها، پیمایش دایرکتوری، کپی، جابه‌جایی و حذف را فراهم می‌کند.", "کاربرد عملی: پس از باز کردن فایل وضعیت جریان را بررسی کنید و از RAII برای بستن خودکار استفاده نمایید."],
        "#include <iostream>\n\n#include <sstream>\nstruct Point { int x; int y; };\nstd::ostream& operator<<(std::ostream& os, const Point& p) { return os << p.x << \",\" << p.y; }\nint main() { std::cout << Point{2, 3}; }\n",
        "2,3",
        "برای مسیرها از std::filesystem::path و برای خطاها از error_code استفاده کنید.",
        "cpp");

    add(1011,
        "std::filesystem",
        "در این درس «std::filesystem» را بررسی می‌کنیم؛ ورود و خروج فایل، جریان‌های رشته‌ای و filesystem کار با داده‌های پایدار را ممکن می‌کنند.",
        ["std::filesystem: fstream، ifstream، ofstream و stringstream جریان‌های پرکاربرد کتابخانهٔ استاندارد هستند.", "std::filesystem: filesystem مسیرها، پیمایش دایرکتوری، کپی، جابه‌جایی و حذف را فراهم می‌کند.", "کاربرد عملی: پس از باز کردن فایل وضعیت جریان را بررسی کنید و از RAII برای بستن خودکار استفاده نمایید."],
        "#include <iostream>\n#include <filesystem>\n\nint main() {\n    auto path = std::filesystem::temp_directory_path() / \"cpp-fs.txt\";\n    std::filesystem::remove(path);\n    std::cout << std::filesystem::exists(path);\n}\n",
        "0",
        "برای مسیرها از std::filesystem::path و برای خطاها از error_code استفاده کنید.",
        "cpp");

    add(1012,
        "Paths",
        "در این درس «Paths» را بررسی می‌کنیم؛ ورود و خروج فایل، جریان‌های رشته‌ای و filesystem کار با داده‌های پایدار را ممکن می‌کنند.",
        ["Paths: fstream، ifstream، ofstream و stringstream جریان‌های پرکاربرد کتابخانهٔ استاندارد هستند.", "Paths: filesystem مسیرها، پیمایش دایرکتوری، کپی، جابه‌جایی و حذف را فراهم می‌کند.", "کاربرد عملی: پس از باز کردن فایل وضعیت جریان را بررسی کنید و از RAII برای بستن خودکار استفاده نمایید."],
        "#include <iostream>\n#include <filesystem>\n#include <string>\n\nint main() {\n    std::filesystem::path p = std::filesystem::path(\"dir\") / \"file.txt\";\n    std::cout << p.filename().string();\n}\n",
        "file.txt",
        "برای مسیرها از std::filesystem::path و برای خطاها از error_code استفاده کنید.",
        "cpp");

    add(1013,
        "Directory Operations",
        "در این درس «Directory Operations» را بررسی می‌کنیم؛ ورود و خروج فایل، جریان‌های رشته‌ای و filesystem کار با داده‌های پایدار را ممکن می‌کنند.",
        ["Directory Operations: fstream، ifstream، ofstream و stringstream جریان‌های پرکاربرد کتابخانهٔ استاندارد هستند.", "Directory Operations: filesystem مسیرها، پیمایش دایرکتوری، کپی، جابه‌جایی و حذف را فراهم می‌کند.", "کاربرد عملی: پس از باز کردن فایل وضعیت جریان را بررسی کنید و از RAII برای بستن خودکار استفاده نمایید."],
        "#include <iostream>\n#include <filesystem>\n\nint main() {\n    auto dir = std::filesystem::temp_directory_path() / \"cpp-dir-demo\";\n    std::filesystem::create_directory(dir);\n    std::cout << std::filesystem::exists(dir);\n    std::filesystem::remove(dir);\n}\n",
        "1",
        "برای مسیرها از std::filesystem::path و برای خطاها از error_code استفاده کنید.",
        "cpp");

    add(1014,
        "File Status and Metadata",
        "در این درس «File Status and Metadata» را بررسی می‌کنیم؛ ورود و خروج فایل، جریان‌های رشته‌ای و filesystem کار با داده‌های پایدار را ممکن می‌کنند.",
        ["File Status and Metadata: fstream، ifstream، ofstream و stringstream جریان‌های پرکاربرد کتابخانهٔ استاندارد هستند.", "File Status and Metadata: filesystem مسیرها، پیمایش دایرکتوری، کپی، جابه‌جایی و حذف را فراهم می‌کند.", "کاربرد عملی: پس از باز کردن فایل وضعیت جریان را بررسی کنید و از RAII برای بستن خودکار استفاده نمایید."],
        "#include <iostream>\n#include <filesystem>\n#include <fstream>\n\nint main() {\n    auto path = std::filesystem::temp_directory_path() / \"cpp-meta.txt\";\n    std::ofstream(path) << \"abc\";\n    std::cout << std::filesystem::file_size(path);\n    std::filesystem::remove(path);\n}\n",
        "3",
        "برای مسیرها از std::filesystem::path و برای خطاها از error_code استفاده کنید.",
        "cpp");

    add(1015,
        "File Copying and Moving",
        "در این درس «File Copying and Moving» را بررسی می‌کنیم؛ ورود و خروج فایل، جریان‌های رشته‌ای و filesystem کار با داده‌های پایدار را ممکن می‌کنند.",
        ["File Copying and Moving: fstream، ifstream، ofstream و stringstream جریان‌های پرکاربرد کتابخانهٔ استاندارد هستند.", "File Copying and Moving: filesystem مسیرها، پیمایش دایرکتوری، کپی، جابه‌جایی و حذف را فراهم می‌کند.", "کاربرد عملی: پس از باز کردن فایل وضعیت جریان را بررسی کنید و از RAII برای بستن خودکار استفاده نمایید."],
        "#include <iostream>\n#include <filesystem>\n#include <fstream>\n\nint main() {\n    auto a = std::filesystem::temp_directory_path() / \"cpp-a.txt\";\n    auto b = std::filesystem::temp_directory_path() / \"cpp-b.txt\";\n    std::ofstream(a) << \"data\";\n    std::filesystem::copy_file(a, b, std::filesystem::copy_options::overwrite_existing);\n    std::cout << std::filesystem::exists(b);\n    std::filesystem::remove(a); std::filesystem::remove(b);\n}\n",
        "1",
        "برای مسیرها از std::filesystem::path و برای خطاها از error_code استفاده کنید.",
        "cpp");

    add(1016,
        "File Removal",
        "در این درس «File Removal» را بررسی می‌کنیم؛ ورود و خروج فایل، جریان‌های رشته‌ای و filesystem کار با داده‌های پایدار را ممکن می‌کنند.",
        ["File Removal: fstream، ifstream، ofstream و stringstream جریان‌های پرکاربرد کتابخانهٔ استاندارد هستند.", "File Removal: filesystem مسیرها، پیمایش دایرکتوری، کپی، جابه‌جایی و حذف را فراهم می‌کند.", "کاربرد عملی: پس از باز کردن فایل وضعیت جریان را بررسی کنید و از RAII برای بستن خودکار استفاده نمایید."],
        "#include <iostream>\n#include <filesystem>\n#include <fstream>\n\nint main() {\n    auto path = std::filesystem::temp_directory_path() / \"cpp-del.txt\";\n    std::ofstream(path) << \"x\";\n    std::filesystem::remove(path);\n    std::cout << std::filesystem::exists(path);\n}\n",
        "0",
        "برای مسیرها از std::filesystem::path و برای خطاها از error_code استفاده کنید.",
        "cpp");

    add(1017,
        "Directory Iteration",
        "در این درس «Directory Iteration» را بررسی می‌کنیم؛ ورود و خروج فایل، جریان‌های رشته‌ای و filesystem کار با داده‌های پایدار را ممکن می‌کنند.",
        ["Directory Iteration: fstream، ifstream، ofstream و stringstream جریان‌های پرکاربرد کتابخانهٔ استاندارد هستند.", "Directory Iteration: filesystem مسیرها، پیمایش دایرکتوری، کپی، جابه‌جایی و حذف را فراهم می‌کند.", "کاربرد عملی: پس از باز کردن فایل وضعیت جریان را بررسی کنید و از RAII برای بستن خودکار استفاده نمایید."],
        "#include <iostream>\n#include <filesystem>\n#include <fstream>\n\nint main() {\n    auto dir = std::filesystem::temp_directory_path() / \"cpp-iter-demo\";\n    std::filesystem::create_directory(dir);\n    std::ofstream(dir / \"a.txt\") << \"x\";\n    int count = 0;\n    for (const auto& entry : std::filesystem::directory_iterator(dir)) { (void)entry; ++count; }\n    std::cout << count;\n    std::filesystem::remove_all(dir);\n}\n",
        "1",
        "برای مسیرها از std::filesystem::path و برای خطاها از error_code استفاده کنید.",
        "cpp");

    add(1018,
        "Recursive Directory Iteration",
        "در این درس «Recursive Directory Iteration» را بررسی می‌کنیم؛ ورود و خروج فایل، جریان‌های رشته‌ای و filesystem کار با داده‌های پایدار را ممکن می‌کنند.",
        ["Recursive Directory Iteration: fstream، ifstream، ofstream و stringstream جریان‌های پرکاربرد کتابخانهٔ استاندارد هستند.", "Recursive Directory Iteration: filesystem مسیرها، پیمایش دایرکتوری، کپی، جابه‌جایی و حذف را فراهم می‌کند.", "کاربرد عملی: پس از باز کردن فایل وضعیت جریان را بررسی کنید و از RAII برای بستن خودکار استفاده نمایید."],
        "#include <iostream>\n#include <filesystem>\n#include <fstream>\n\nint main() {\n    auto dir = std::filesystem::temp_directory_path() / \"cpp-rec-demo\";\n    std::filesystem::create_directories(dir / \"sub\");\n    std::ofstream(dir / \"sub\" / \"a.txt\") << \"x\";\n    int count = 0;\n    for (const auto& entry : std::filesystem::recursive_directory_iterator(dir)) { (void)entry; ++count; }\n    std::cout << (count >= 2);\n    std::filesystem::remove_all(dir);\n}\n",
        "1",
        "برای مسیرها از std::filesystem::path و برای خطاها از error_code استفاده کنید.",
        "cpp");

    add(1019,
        "Temporary Files and Paths",
        "در این درس «Temporary Files and Paths» را بررسی می‌کنیم؛ ورود و خروج فایل، جریان‌های رشته‌ای و filesystem کار با داده‌های پایدار را ممکن می‌کنند.",
        ["Temporary Files and Paths: fstream، ifstream، ofstream و stringstream جریان‌های پرکاربرد کتابخانهٔ استاندارد هستند.", "Temporary Files and Paths: filesystem مسیرها، پیمایش دایرکتوری، کپی، جابه‌جایی و حذف را فراهم می‌کند.", "کاربرد عملی: پس از باز کردن فایل وضعیت جریان را بررسی کنید و از RAII برای بستن خودکار استفاده نمایید."],
        "#include <iostream>\n#include <filesystem>\n\nint main() {\n    std::cout << !std::filesystem::temp_directory_path().empty();\n}\n",
        "1",
        "برای مسیرها از std::filesystem::path و برای خطاها از error_code استفاده کنید.",
        "cpp");

    add(1020,
        "Filesystem Error Handling",
        "در این درس «Filesystem Error Handling» را بررسی می‌کنیم؛ ورود و خروج فایل، جریان‌های رشته‌ای و filesystem کار با داده‌های پایدار را ممکن می‌کنند.",
        ["Filesystem Error Handling: fstream، ifstream، ofstream و stringstream جریان‌های پرکاربرد کتابخانهٔ استاندارد هستند.", "Filesystem Error Handling: filesystem مسیرها، پیمایش دایرکتوری، کپی، جابه‌جایی و حذف را فراهم می‌کند.", "کاربرد عملی: پس از باز کردن فایل وضعیت جریان را بررسی کنید و از RAII برای بستن خودکار استفاده نمایید."],
        "#include <iostream>\n#include <filesystem>\n#include <system_error>\n\nint main() {\n    std::error_code ec;\n    auto exists = std::filesystem::exists(\"missing-path\", ec);\n    std::cout << std::boolalpha << exists;\n}\n",
        "false",
        "برای مسیرها از std::filesystem::path و برای خطاها از error_code استفاده کنید.",
        "cpp");

    add(1021,
        "File Handling Best Practices",
        "در این درس «File Handling Best Practices» را بررسی می‌کنیم؛ ورود و خروج فایل، جریان‌های رشته‌ای و filesystem کار با داده‌های پایدار را ممکن می‌کنند.",
        ["File Handling Best Practices: fstream، ifstream، ofstream و stringstream جریان‌های پرکاربرد کتابخانهٔ استاندارد هستند.", "File Handling Best Practices: filesystem مسیرها، پیمایش دایرکتوری، کپی، جابه‌جایی و حذف را فراهم می‌کند.", "کاربرد عملی: پس از باز کردن فایل وضعیت جریان را بررسی کنید و از RAII برای بستن خودکار استفاده نمایید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Check streams, use RAII, and prefer filesystem for paths.\";\n}\n",
        "Check streams, use RAII, and prefer filesystem for paths.",
        "برای مسیرها از std::filesystem::path و برای خطاها از error_code استفاده کنید.",
        "cpp");

})();
