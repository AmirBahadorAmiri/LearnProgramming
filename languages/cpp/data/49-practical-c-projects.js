(function () {
    const add = cppGroup("49. Practical C++ Projects");

    add(1384,
        "Basic Calculator",
        "در این درس «Basic Calculator» را بررسی می‌کنیم؛ پروژه‌های عملی آموخته‌ها را به تجربهٔ ساخت نرم‌افزار واقعی تبدیل می‌کنند.",
        ["Basic Calculator: از ماشین‌حساب و بازی تا سیستم‌های مدیریتی، کلاینت شبکه، برنامهٔ گرافیکی و کتابخانهٔ قابل استفادهٔ مجدد.", "Basic Calculator: ساختار پروژه، مدیریت خطا، تست و مستندسازی بخشی جدایی‌ناپذیر از هر پروژه هستند.", "کاربرد عملی: پروژه را به مراحل کوچک تقسیم کنید و هر مرحله را جداگانه تست و بازبینی نمایید."],
        "#include <iostream>\n\nint main() { double a = 6, b = 3; char op = '/'; double result = 0; switch (op) { case '+': result = a + b; break; case '-': result = a - b; break; case '*': result = a * b; break; case '/': result = b != 0 ? a / b : 0; break; } std::cout << result; }\n",
        "2",
        "نسخهٔ اول را ساده نگه دارید و قابلیت‌ها را تدریجی اضافه کنید.",
        "cpp");

    add(1385,
        "Unit Converter",
        "در این درس «Unit Converter» را بررسی می‌کنیم؛ پروژه‌های عملی آموخته‌ها را به تجربهٔ ساخت نرم‌افزار واقعی تبدیل می‌کنند.",
        ["Unit Converter: از ماشین‌حساب و بازی تا سیستم‌های مدیریتی، کلاینت شبکه، برنامهٔ گرافیکی و کتابخانهٔ قابل استفادهٔ مجدد.", "Unit Converter: ساختار پروژه، مدیریت خطا، تست و مستندسازی بخشی جدایی‌ناپذیر از هر پروژه هستند.", "کاربرد عملی: پروژه را به مراحل کوچک تقسیم کنید و هر مرحله را جداگانه تست و بازبینی نمایید."],
        "#include <iostream>\n\nint main() { double km = 5; std::cout << km * 1000 << \" m\"; }\n",
        "5000 m",
        "نسخهٔ اول را ساده نگه دارید و قابلیت‌ها را تدریجی اضافه کنید.",
        "cpp");

    add(1386,
        "Number Guessing Game",
        "در این درس «Number Guessing Game» را بررسی می‌کنیم؛ پروژه‌های عملی آموخته‌ها را به تجربهٔ ساخت نرم‌افزار واقعی تبدیل می‌کنند.",
        ["Number Guessing Game: از ماشین‌حساب و بازی تا سیستم‌های مدیریتی، کلاینت شبکه، برنامهٔ گرافیکی و کتابخانهٔ قابل استفادهٔ مجدد.", "Number Guessing Game: ساختار پروژه، مدیریت خطا، تست و مستندسازی بخشی جدایی‌ناپذیر از هر پروژه هستند.", "کاربرد عملی: پروژه را به مراحل کوچک تقسیم کنید و هر مرحله را جداگانه تست و بازبینی نمایید."],
        "#include <iostream>\n\n#include <cstdlib>\nint main() { int secret = 7, guess = 7; if (guess == secret) std::cout << \"correct\"; else if (guess < secret) std::cout << \"higher\"; else std::cout << \"lower\"; }\n",
        "correct",
        "نسخهٔ اول را ساده نگه دارید و قابلیت‌ها را تدریجی اضافه کنید.",
        "cpp");

    add(1387,
        "Tic-Tac-Toe Game",
        "در این درس «Tic-Tac-Toe Game» را بررسی می‌کنیم؛ پروژه‌های عملی آموخته‌ها را به تجربهٔ ساخت نرم‌افزار واقعی تبدیل می‌کنند.",
        ["Tic-Tac-Toe Game: از ماشین‌حساب و بازی تا سیستم‌های مدیریتی، کلاینت شبکه، برنامهٔ گرافیکی و کتابخانهٔ قابل استفادهٔ مجدد.", "Tic-Tac-Toe Game: ساختار پروژه، مدیریت خطا، تست و مستندسازی بخشی جدایی‌ناپذیر از هر پروژه هستند.", "کاربرد عملی: پروژه را به مراحل کوچک تقسیم کنید و هر مرحله را جداگانه تست و بازبینی نمایید."],
        "#include <iostream>\n\nint main() { char board[3][3] = {{'X', 'O', 'X'}, {'O', 'X', 'O'}, {'O', 'X', 'X'}}; std::cout << board[0][0] << board[0][1] << board[0][2] << \"|\" << board[2][0] << board[2][1] << board[2][2]; }\n",
        "XOX|OXX",
        "نسخهٔ اول را ساده نگه دارید و قابلیت‌ها را تدریجی اضافه کنید.",
        "cpp");

    add(1388,
        "Text-Based Adventure Game",
        "در این درس «Text-Based Adventure Game» را بررسی می‌کنیم؛ پروژه‌های عملی آموخته‌ها را به تجربهٔ ساخت نرم‌افزار واقعی تبدیل می‌کنند.",
        ["Text-Based Adventure Game: از ماشین‌حساب و بازی تا سیستم‌های مدیریتی، کلاینت شبکه، برنامهٔ گرافیکی و کتابخانهٔ قابل استفادهٔ مجدد.", "Text-Based Adventure Game: ساختار پروژه، مدیریت خطا، تست و مستندسازی بخشی جدایی‌ناپذیر از هر پروژه هستند.", "کاربرد عملی: پروژه را به مراحل کوچک تقسیم کنید و هر مرحله را جداگانه تست و بازبینی نمایید."],
        "#include <iostream>\n#include <string>\n\nint main() {\n    std::string room = \"hall\";\n    std::string command = \"north\";\n    if (command == \"north\") room = \"library\";\n    std::cout << room;\n}\n",
        "library",
        "نسخهٔ اول را ساده نگه دارید و قابلیت‌ها را تدریجی اضافه کنید.",
        "cpp");

    add(1389,
        "Student Management System",
        "در این درس «Student Management System» را بررسی می‌کنیم؛ پروژه‌های عملی آموخته‌ها را به تجربهٔ ساخت نرم‌افزار واقعی تبدیل می‌کنند.",
        ["Student Management System: از ماشین‌حساب و بازی تا سیستم‌های مدیریتی، کلاینت شبکه، برنامهٔ گرافیکی و کتابخانهٔ قابل استفادهٔ مجدد.", "Student Management System: ساختار پروژه، مدیریت خطا، تست و مستندسازی بخشی جدایی‌ناپذیر از هر پروژه هستند.", "کاربرد عملی: پروژه را به مراحل کوچک تقسیم کنید و هر مرحله را جداگانه تست و بازبینی نمایید."],
        "#include <iostream>\n#include <vector>\n#include <string>\n\nstruct Student { int id; std::string name; };\nint main() { std::vector<Student> students{{1, \"Ali\"}, {2, \"Sara\"}}; for (const auto& s : students) std::cout << s.id << \":\" << s.name << \" \"; }\n",
        "1:Ali 2:Sara ",
        "نسخهٔ اول را ساده نگه دارید و قابلیت‌ها را تدریجی اضافه کنید.",
        "cpp");

    add(1390,
        "Contact Management System",
        "در این درس «Contact Management System» را بررسی می‌کنیم؛ پروژه‌های عملی آموخته‌ها را به تجربهٔ ساخت نرم‌افزار واقعی تبدیل می‌کنند.",
        ["Contact Management System: از ماشین‌حساب و بازی تا سیستم‌های مدیریتی، کلاینت شبکه، برنامهٔ گرافیکی و کتابخانهٔ قابل استفادهٔ مجدد.", "Contact Management System: ساختار پروژه، مدیریت خطا، تست و مستندسازی بخشی جدایی‌ناپذیر از هر پروژه هستند.", "کاربرد عملی: پروژه را به مراحل کوچک تقسیم کنید و هر مرحله را جداگانه تست و بازبینی نمایید."],
        "#include <iostream>\n#include <map>\n#include <string>\n\nint main() { std::map<std::string, std::string> contacts{{\"Ali\", \"0912\"}}; contacts[\"Sara\"] = \"0935\"; for (const auto& [name, phone] : contacts) std::cout << name << \"=\" << phone << \" \"; }\n",
        "Ali=0912 Sara=0935 ",
        "نسخهٔ اول را ساده نگه دارید و قابلیت‌ها را تدریجی اضافه کنید.",
        "cpp");

    add(1391,
        "Bank Account Management System",
        "در این درس «Bank Account Management System» را بررسی می‌کنیم؛ پروژه‌های عملی آموخته‌ها را به تجربهٔ ساخت نرم‌افزار واقعی تبدیل می‌کنند.",
        ["Bank Account Management System: از ماشین‌حساب و بازی تا سیستم‌های مدیریتی، کلاینت شبکه، برنامهٔ گرافیکی و کتابخانهٔ قابل استفادهٔ مجدد.", "Bank Account Management System: ساختار پروژه، مدیریت خطا، تست و مستندسازی بخشی جدایی‌ناپذیر از هر پروژه هستند.", "کاربرد عملی: پروژه را به مراحل کوچک تقسیم کنید و هر مرحله را جداگانه تست و بازبینی نمایید."],
        "#include <iostream>\n\nclass Account { public: Account(double b) : balance(b) {} void deposit(double x) { balance += x; } bool withdraw(double x) { if (x > balance) return false; balance -= x; return true; } double get() const { return balance; } private: double balance; };\nint main() { Account a(100); a.deposit(50); a.withdraw(30); std::cout << a.get(); }\n",
        "120",
        "نسخهٔ اول را ساده نگه دارید و قابلیت‌ها را تدریجی اضافه کنید.",
        "cpp");

    add(1392,
        "Library Management System",
        "در این درس «Library Management System» را بررسی می‌کنیم؛ پروژه‌های عملی آموخته‌ها را به تجربهٔ ساخت نرم‌افزار واقعی تبدیل می‌کنند.",
        ["Library Management System: از ماشین‌حساب و بازی تا سیستم‌های مدیریتی، کلاینت شبکه، برنامهٔ گرافیکی و کتابخانهٔ قابل استفادهٔ مجدد.", "Library Management System: ساختار پروژه، مدیریت خطا، تست و مستندسازی بخشی جدایی‌ناپذیر از هر پروژه هستند.", "کاربرد عملی: پروژه را به مراحل کوچک تقسیم کنید و هر مرحله را جداگانه تست و بازبینی نمایید."],
        "#include <iostream>\n#include <vector>\n#include <string>\n#include <algorithm>\n\nstruct Book { std::string title; bool borrowed = false; };\nint main() { std::vector<Book> books{{\"C++\", false}, {\"Algorithms\", false}}; books[0].borrowed = true; int count = 0; for (const auto& b : books) if (b.borrowed) ++count; std::cout << count; }\n",
        "1",
        "نسخهٔ اول را ساده نگه دارید و قابلیت‌ها را تدریجی اضافه کنید.",
        "cpp");

    add(1393,
        "Inventory Management System",
        "در این درس «Inventory Management System» را بررسی می‌کنیم؛ پروژه‌های عملی آموخته‌ها را به تجربهٔ ساخت نرم‌افزار واقعی تبدیل می‌کنند.",
        ["Inventory Management System: از ماشین‌حساب و بازی تا سیستم‌های مدیریتی، کلاینت شبکه، برنامهٔ گرافیکی و کتابخانهٔ قابل استفادهٔ مجدد.", "Inventory Management System: ساختار پروژه، مدیریت خطا، تست و مستندسازی بخشی جدایی‌ناپذیر از هر پروژه هستند.", "کاربرد عملی: پروژه را به مراحل کوچک تقسیم کنید و هر مرحله را جداگانه تست و بازبینی نمایید."],
        "#include <iostream>\n#include <map>\n#include <string>\n\nint main() { std::map<std::string, int> stock{{\"pen\", 10}, {\"book\", 3}}; stock[\"pen\"] -= 4; stock[\"book\"] += 1; int total = 0; for (const auto& [item, qty] : stock) total += qty; std::cout << total; }\n",
        "10",
        "نسخهٔ اول را ساده نگه دارید و قابلیت‌ها را تدریجی اضافه کنید.",
        "cpp");

    add(1394,
        "File-Based Todo Application",
        "در این درس «File-Based Todo Application» را بررسی می‌کنیم؛ پروژه‌های عملی آموخته‌ها را به تجربهٔ ساخت نرم‌افزار واقعی تبدیل می‌کنند.",
        ["File-Based Todo Application: از ماشین‌حساب و بازی تا سیستم‌های مدیریتی، کلاینت شبکه، برنامهٔ گرافیکی و کتابخانهٔ قابل استفادهٔ مجدد.", "File-Based Todo Application: ساختار پروژه، مدیریت خطا، تست و مستندسازی بخشی جدایی‌ناپذیر از هر پروژه هستند.", "کاربرد عملی: پروژه را به مراحل کوچک تقسیم کنید و هر مرحله را جداگانه تست و بازبینی نمایید."],
        "#include <iostream>\n#include <fstream>\n#include <string>\n\nint main() { std::ofstream(\"todo.txt\") << \"- learn C++\\n\"; std::ifstream in(\"todo.txt\"); std::string line; std::getline(in, line); std::cout << line; }\n",
        "- learn C++",
        "نسخهٔ اول را ساده نگه دارید و قابلیت‌ها را تدریجی اضافه کنید.",
        "cpp");

    add(1395,
        "Text Editor",
        "در این درس «Text Editor» را بررسی می‌کنیم؛ پروژه‌های عملی آموخته‌ها را به تجربهٔ ساخت نرم‌افزار واقعی تبدیل می‌کنند.",
        ["Text Editor: از ماشین‌حساب و بازی تا سیستم‌های مدیریتی، کلاینت شبکه، برنامهٔ گرافیکی و کتابخانهٔ قابل استفادهٔ مجدد.", "Text Editor: ساختار پروژه، مدیریت خطا، تست و مستندسازی بخشی جدایی‌ناپذیر از هر پروژه هستند.", "کاربرد عملی: پروژه را به مراحل کوچک تقسیم کنید و هر مرحله را جداگانه تست و بازبینی نمایید."],
        "#include <iostream>\n#include <vector>\n#include <string>\n\nint main() { std::vector<std::string> lines{\"hello\", \"world\"}; lines[1] = \"C++\"; lines.push_back(\"end\"); std::cout << lines.size() << \" \" << lines[1]; }\n",
        "3 C++",
        "نسخهٔ اول را ساده نگه دارید و قابلیت‌ها را تدریجی اضافه کنید.",
        "cpp");

    add(1396,
        "CSV Data Processor",
        "در این درس «CSV Data Processor» را بررسی می‌کنیم؛ پروژه‌های عملی آموخته‌ها را به تجربهٔ ساخت نرم‌افزار واقعی تبدیل می‌کنند.",
        ["CSV Data Processor: از ماشین‌حساب و بازی تا سیستم‌های مدیریتی، کلاینت شبکه، برنامهٔ گرافیکی و کتابخانهٔ قابل استفادهٔ مجدد.", "CSV Data Processor: ساختار پروژه، مدیریت خطا، تست و مستندسازی بخشی جدایی‌ناپذیر از هر پروژه هستند.", "کاربرد عملی: پروژه را به مراحل کوچک تقسیم کنید و هر مرحله را جداگانه تست و بازبینی نمایید."],
        "#include <iostream>\n#include <sstream>\n#include <string>\n\nint main() { std::istringstream in(\"Ali,20\\nSara,22\"); std::string line; int total = 0; while (std::getline(in, line)) { std::istringstream row(line); std::string name, age; std::getline(row, name, ','); std::getline(row, age); total += std::stoi(age); } std::cout << total; }\n",
        "42",
        "نسخهٔ اول را ساده نگه دارید و قابلیت‌ها را تدریجی اضافه کنید.",
        "cpp");

    add(1397,
        "Log Analyzer",
        "در این درس «Log Analyzer» را بررسی می‌کنیم؛ پروژه‌های عملی آموخته‌ها را به تجربهٔ ساخت نرم‌افزار واقعی تبدیل می‌کنند.",
        ["Log Analyzer: از ماشین‌حساب و بازی تا سیستم‌های مدیریتی، کلاینت شبکه، برنامهٔ گرافیکی و کتابخانهٔ قابل استفادهٔ مجدد.", "Log Analyzer: ساختار پروژه، مدیریت خطا، تست و مستندسازی بخشی جدایی‌ناپذیر از هر پروژه هستند.", "کاربرد عملی: پروژه را به مراحل کوچک تقسیم کنید و هر مرحله را جداگانه تست و بازبینی نمایید."],
        "#include <iostream>\n#include <sstream>\n#include <string>\n\nint main() { std::istringstream log(\"INFO ok\\nERROR fail\\nERROR retry\"); std::string line; int errors = 0; while (std::getline(log, line)) if (line.rfind(\"ERROR\", 0) == 0) ++errors; std::cout << errors; }\n",
        "2",
        "نسخهٔ اول را ساده نگه دارید و قابلیت‌ها را تدریجی اضافه کنید.",
        "cpp");

    add(1398,
        "File Compression Utility",
        "در این درس «File Compression Utility» را بررسی می‌کنیم؛ پروژه‌های عملی آموخته‌ها را به تجربهٔ ساخت نرم‌افزار واقعی تبدیل می‌کنند.",
        ["File Compression Utility: از ماشین‌حساب و بازی تا سیستم‌های مدیریتی، کلاینت شبکه، برنامهٔ گرافیکی و کتابخانهٔ قابل استفادهٔ مجدد.", "File Compression Utility: ساختار پروژه، مدیریت خطا، تست و مستندسازی بخشی جدایی‌ناپذیر از هر پروژه هستند.", "کاربرد عملی: پروژه را به مراحل کوچک تقسیم کنید و هر مرحله را جداگانه تست و بازبینی نمایید."],
        "#include <cstddef>\n#include <iostream>\n#include <string>\n\nint main() {\n    std::string input = \"aaabbc\";\n    std::string packed;\n    for (std::size_t i = 0; i < input.size();) { std::size_t j = i; while (j < input.size() && input[j] == input[i]) ++j; packed += input[i]; packed += std::to_string(j - i); i = j; }\n    std::cout << packed;\n}\n",
        "a3b2c1",
        "نسخهٔ اول را ساده نگه دارید و قابلیت‌ها را تدریجی اضافه کنید.",
        "cpp");

    add(1399,
        "Command-Line Task Manager",
        "در این درس «Command-Line Task Manager» را بررسی می‌کنیم؛ پروژه‌های عملی آموخته‌ها را به تجربهٔ ساخت نرم‌افزار واقعی تبدیل می‌کنند.",
        ["Command-Line Task Manager: از ماشین‌حساب و بازی تا سیستم‌های مدیریتی، کلاینت شبکه، برنامهٔ گرافیکی و کتابخانهٔ قابل استفادهٔ مجدد.", "Command-Line Task Manager: ساختار پروژه، مدیریت خطا، تست و مستندسازی بخشی جدایی‌ناپذیر از هر پروژه هستند.", "کاربرد عملی: پروژه را به مراحل کوچک تقسیم کنید و هر مرحله را جداگانه تست و بازبینی نمایید."],
        "#include <iostream>\n#include <vector>\n#include <string>\n\nstruct Task { std::string title; bool done = false; };\nint main() { std::vector<Task> tasks{{\"write\", false}, {\"test\", true}}; tasks[0].done = true; int done = 0; for (const auto& t : tasks) if (t.done) ++done; std::cout << done; }\n",
        "2",
        "نسخهٔ اول را ساده نگه دارید و قابلیت‌ها را تدریجی اضافه کنید.",
        "cpp");

    add(1400,
        "Mini Shell",
        "در این درس «Mini Shell» را بررسی می‌کنیم؛ پروژه‌های عملی آموخته‌ها را به تجربهٔ ساخت نرم‌افزار واقعی تبدیل می‌کنند.",
        ["Mini Shell: از ماشین‌حساب و بازی تا سیستم‌های مدیریتی، کلاینت شبکه، برنامهٔ گرافیکی و کتابخانهٔ قابل استفادهٔ مجدد.", "Mini Shell: ساختار پروژه، مدیریت خطا، تست و مستندسازی بخشی جدایی‌ناپذیر از هر پروژه هستند.", "کاربرد عملی: پروژه را به مراحل کوچک تقسیم کنید و هر مرحله را جداگانه تست و بازبینی نمایید."],
        "#include <iostream>\n#include <sstream>\n#include <string>\n#include <vector>\n\nint main() { std::istringstream input(\"ls -la /tmp\"); std::vector<std::string> args; std::string arg; while (input >> arg) args.push_back(arg); std::cout << args.size() << \" \" << args[0]; }\n",
        "3 ls",
        "نسخهٔ اول را ساده نگه دارید و قابلیت‌ها را تدریجی اضافه کنید.",
        "cpp");

    add(1401,
        "Chat Application",
        "در این درس «Chat Application» را بررسی می‌کنیم؛ پروژه‌های عملی آموخته‌ها را به تجربهٔ ساخت نرم‌افزار واقعی تبدیل می‌کنند.",
        ["Chat Application: از ماشین‌حساب و بازی تا سیستم‌های مدیریتی، کلاینت شبکه، برنامهٔ گرافیکی و کتابخانهٔ قابل استفادهٔ مجدد.", "Chat Application: ساختار پروژه، مدیریت خطا، تست و مستندسازی بخشی جدایی‌ناپذیر از هر پروژه هستند.", "کاربرد عملی: پروژه را به مراحل کوچک تقسیم کنید و هر مرحله را جداگانه تست و بازبینی نمایید."],
        "#include <iostream>\n#include <string>\n#include <vector>\n\nstruct Message { std::string user; std::string text; };\nint main() { std::vector<Message> chat{{\"Ali\", \"hi\"}, {\"Sara\", \"hello\"}}; for (const auto& m : chat) std::cout << m.user << \":\" << m.text << \" \"; }\n",
        "Ali:hi Sara:hello ",
        "نسخهٔ اول را ساده نگه دارید و قابلیت‌ها را تدریجی اضافه کنید.",
        "cpp");

    add(1402,
        "TCP Client and Server",
        "در این درس «TCP Client and Server» را بررسی می‌کنیم؛ پروژه‌های عملی آموخته‌ها را به تجربهٔ ساخت نرم‌افزار واقعی تبدیل می‌کنند.",
        ["TCP Client and Server: از ماشین‌حساب و بازی تا سیستم‌های مدیریتی، کلاینت شبکه، برنامهٔ گرافیکی و کتابخانهٔ قابل استفادهٔ مجدد.", "TCP Client and Server: ساختار پروژه، مدیریت خطا، تست و مستندسازی بخشی جدایی‌ناپذیر از هر پروژه هستند.", "کاربرد عملی: پروژه را به مراحل کوچک تقسیم کنید و هر مرحله را جداگانه تست و بازبینی نمایید."],
        "// POSIX TCP server sketch\n#include <arpa/inet.h>\n#include <sys/socket.h>\n#include <unistd.h>\nint main() { int server = socket(AF_INET, SOCK_STREAM, 0); sockaddr_in addr{}; addr.sin_family = AF_INET; addr.sin_port = htons(8080); addr.sin_addr.s_addr = htonl(INADDR_LOOPBACK); if (bind(server, reinterpret_cast<sockaddr*>(&addr), sizeof(addr)) == 0) listen(server, 1); if (server >= 0) close(server); }\n",
        "binds and listens on 127.0.0.1:8080",
        "نسخهٔ اول را ساده نگه دارید و قابلیت‌ها را تدریجی اضافه کنید.",
        "cpp");

    add(1403,
        "HTTP Client",
        "در این درس «HTTP Client» را بررسی می‌کنیم؛ پروژه‌های عملی آموخته‌ها را به تجربهٔ ساخت نرم‌افزار واقعی تبدیل می‌کنند.",
        ["HTTP Client: از ماشین‌حساب و بازی تا سیستم‌های مدیریتی، کلاینت شبکه، برنامهٔ گرافیکی و کتابخانهٔ قابل استفادهٔ مجدد.", "HTTP Client: ساختار پروژه، مدیریت خطا، تست و مستندسازی بخشی جدایی‌ناپذیر از هر پروژه هستند.", "کاربرد عملی: پروژه را به مراحل کوچک تقسیم کنید و هر مرحله را جداگانه تست و بازبینی نمایید."],
        "// POSIX HTTP GET sketch\n#include <arpa/inet.h>\n#include <sys/socket.h>\n#include <unistd.h>\nint main() { int fd = socket(AF_INET, SOCK_STREAM, 0); sockaddr_in addr{}; addr.sin_family = AF_INET; addr.sin_port = htons(80); inet_pton(AF_INET, \"93.184.216.34\", &addr.sin_addr); if (fd >= 0) close(fd); }\n",
        "creates an HTTP client socket",
        "نسخهٔ اول را ساده نگه دارید و قابلیت‌ها را تدریجی اضافه کنید.",
        "cpp");

    add(1404,
        "REST API Client",
        "در این درس «REST API Client» را بررسی می‌کنیم؛ پروژه‌های عملی آموخته‌ها را به تجربهٔ ساخت نرم‌افزار واقعی تبدیل می‌کنند.",
        ["REST API Client: از ماشین‌حساب و بازی تا سیستم‌های مدیریتی، کلاینت شبکه، برنامهٔ گرافیکی و کتابخانهٔ قابل استفادهٔ مجدد.", "REST API Client: ساختار پروژه، مدیریت خطا، تست و مستندسازی بخشی جدایی‌ناپذیر از هر پروژه هستند.", "کاربرد عملی: پروژه را به مراحل کوچک تقسیم کنید و هر مرحله را جداگانه تست و بازبینی نمایید."],
        "// Conceptual REST client using libcurl\n#include <curl/curl.h>\n#include <iostream>\nint main() { curl_global_init(CURL_GLOBAL_DEFAULT); CURL* curl = curl_easy_init(); if (curl) { curl_easy_setopt(curl, CURLOPT_URL, \"https://example.com/api\"); curl_easy_perform(curl); curl_easy_cleanup(curl); } curl_global_cleanup(); }\n",
        "sends an HTTP request through libcurl",
        "نسخهٔ اول را ساده نگه دارید و قابلیت‌ها را تدریجی اضافه کنید.",
        "cpp");

    add(1405,
        "Database-Driven Application",
        "در این درس «Database-Driven Application» را بررسی می‌کنیم؛ پروژه‌های عملی آموخته‌ها را به تجربهٔ ساخت نرم‌افزار واقعی تبدیل می‌کنند.",
        ["Database-Driven Application: از ماشین‌حساب و بازی تا سیستم‌های مدیریتی، کلاینت شبکه، برنامهٔ گرافیکی و کتابخانهٔ قابل استفادهٔ مجدد.", "Database-Driven Application: ساختار پروژه، مدیریت خطا، تست و مستندسازی بخشی جدایی‌ناپذیر از هر پروژه هستند.", "کاربرد عملی: پروژه را به مراحل کوچک تقسیم کنید و هر مرحله را جداگانه تست و بازبینی نمایید."],
        "#include <sqlite3.h>\n#include <iostream>\nint main() { sqlite3* db = nullptr; if (sqlite3_open(\":memory:\", &db) == SQLITE_OK) { sqlite3_exec(db, \"CREATE TABLE tasks(id INTEGER)\", nullptr, nullptr, nullptr); sqlite3_close(db); std::cout << \"database ready\"; } }\n",
        "database ready",
        "نسخهٔ اول را ساده نگه دارید و قابلیت‌ها را تدریجی اضافه کنید.",
        "cpp");

    add(1406,
        "Multithreaded File Processor",
        "در این درس «Multithreaded File Processor» را بررسی می‌کنیم؛ پروژه‌های عملی آموخته‌ها را به تجربهٔ ساخت نرم‌افزار واقعی تبدیل می‌کنند.",
        ["Multithreaded File Processor: از ماشین‌حساب و بازی تا سیستم‌های مدیریتی، کلاینت شبکه، برنامهٔ گرافیکی و کتابخانهٔ قابل استفادهٔ مجدد.", "Multithreaded File Processor: ساختار پروژه، مدیریت خطا، تست و مستندسازی بخشی جدایی‌ناپذیر از هر پروژه هستند.", "کاربرد عملی: پروژه را به مراحل کوچک تقسیم کنید و هر مرحله را جداگانه تست و بازبینی نمایید."],
        "#include <iostream>\n#include <thread>\n#include <vector>\n\n#include <atomic>\nint main() { std::atomic<int> total{0}; std::vector<std::thread> workers; for (int i = 0; i < 3; ++i) workers.emplace_back([&total, i] { total.fetch_add(i + 1); }); for (auto& w : workers) w.join(); std::cout << total.load(); }\n",
        "6",
        "نسخهٔ اول را ساده نگه دارید و قابلیت‌ها را تدریجی اضافه کنید.",
        "cpp");

    add(1407,
        "Image Processing Application",
        "در این درس «Image Processing Application» را بررسی می‌کنیم؛ پروژه‌های عملی آموخته‌ها را به تجربهٔ ساخت نرم‌افزار واقعی تبدیل می‌کنند.",
        ["Image Processing Application: از ماشین‌حساب و بازی تا سیستم‌های مدیریتی، کلاینت شبکه، برنامهٔ گرافیکی و کتابخانهٔ قابل استفادهٔ مجدد.", "Image Processing Application: ساختار پروژه، مدیریت خطا، تست و مستندسازی بخشی جدایی‌ناپذیر از هر پروژه هستند.", "کاربرد عملی: پروژه را به مراحل کوچک تقسیم کنید و هر مرحله را جداگانه تست و بازبینی نمایید."],
        "// Conceptual image processing using OpenCV\n#include <opencv2/opencv.hpp>\n#include <iostream>\nint main() { cv::Mat image = cv::Mat::zeros(64, 64, CV_8UC1); cv::Mat blurred; cv::GaussianBlur(image, blurred, cv::Size(3, 3), 0); std::cout << blurred.rows; }\n",
        "64",
        "نسخهٔ اول را ساده نگه دارید و قابلیت‌ها را تدریجی اضافه کنید.",
        "cpp");

    add(1408,
        "GUI Desktop Application with Qt",
        "در این درس «GUI Desktop Application with Qt» را بررسی می‌کنیم؛ پروژه‌های عملی آموخته‌ها را به تجربهٔ ساخت نرم‌افزار واقعی تبدیل می‌کنند.",
        ["GUI Desktop Application with Qt: از ماشین‌حساب و بازی تا سیستم‌های مدیریتی، کلاینت شبکه، برنامهٔ گرافیکی و کتابخانهٔ قابل استفادهٔ مجدد.", "GUI Desktop Application with Qt: ساختار پروژه، مدیریت خطا، تست و مستندسازی بخشی جدایی‌ناپذیر از هر پروژه هستند.", "کاربرد عملی: پروژه را به مراحل کوچک تقسیم کنید و هر مرحله را جداگانه تست و بازبینی نمایید."],
        "#include <QApplication>\n#include <QPushButton>\nint main(int argc, char** argv) { QApplication app(argc, argv); QPushButton button(\"Save\"); button.show(); return app.exec(); }\n",
        "shows a Qt save button",
        "نسخهٔ اول را ساده نگه دارید و قابلیت‌ها را تدریجی اضافه کنید.",
        "cpp");

    add(1409,
        "2D Game with SDL",
        "در این درس «2D Game with SDL» را بررسی می‌کنیم؛ پروژه‌های عملی آموخته‌ها را به تجربهٔ ساخت نرم‌افزار واقعی تبدیل می‌کنند.",
        ["2D Game with SDL: از ماشین‌حساب و بازی تا سیستم‌های مدیریتی، کلاینت شبکه، برنامهٔ گرافیکی و کتابخانهٔ قابل استفادهٔ مجدد.", "2D Game with SDL: ساختار پروژه، مدیریت خطا، تست و مستندسازی بخشی جدایی‌ناپذیر از هر پروژه هستند.", "کاربرد عملی: پروژه را به مراحل کوچک تقسیم کنید و هر مرحله را جداگانه تست و بازبینی نمایید."],
        "#include <SDL2/SDL.h>\nint main() { SDL_Init(SDL_INIT_VIDEO); SDL_Window* window = SDL_CreateWindow(\"Game\", SDL_WINDOWPOS_CENTERED, SDL_WINDOWPOS_CENTERED, 640, 480, 0); SDL_Renderer* renderer = SDL_CreateRenderer(window, -1, 0); if (renderer) SDL_RenderClear(renderer); if (renderer) SDL_RenderPresent(renderer); if (window) SDL_DestroyWindow(window); SDL_Quit(); }\n",
        "creates an SDL window and renderer",
        "نسخهٔ اول را ساده نگه دارید و قابلیت‌ها را تدریجی اضافه کنید.",
        "cpp");

    add(1410,
        "3D Graphics Project",
        "در این درس «3D Graphics Project» را بررسی می‌کنیم؛ پروژه‌های عملی آموخته‌ها را به تجربهٔ ساخت نرم‌افزار واقعی تبدیل می‌کنند.",
        ["3D Graphics Project: از ماشین‌حساب و بازی تا سیستم‌های مدیریتی، کلاینت شبکه، برنامهٔ گرافیکی و کتابخانهٔ قابل استفادهٔ مجدد.", "3D Graphics Project: ساختار پروژه، مدیریت خطا، تست و مستندسازی بخشی جدایی‌ناپذیر از هر پروژه هستند.", "کاربرد عملی: پروژه را به مراحل کوچک تقسیم کنید و هر مرحله را جداگانه تست و بازبینی نمایید."],
        "#include <GLFW/glfw3.h>\nint main() { glfwInit(); GLFWwindow* window = glfwCreateWindow(800, 600, \"3D\", nullptr, nullptr); if (window) { glfwMakeContextCurrent(window); glClear(GL_COLOR_BUFFER_BIT | GL_DEPTH_BUFFER_BIT); glfwSwapBuffers(window); } glfwTerminate(); }\n",
        "creates an OpenGL context and clears it",
        "نسخهٔ اول را ساده نگه دارید و قابلیت‌ها را تدریجی اضافه کنید.",
        "cpp");

    add(1411,
        "Reusable C++ Library",
        "در این درس «Reusable C++ Library» را بررسی می‌کنیم؛ پروژه‌های عملی آموخته‌ها را به تجربهٔ ساخت نرم‌افزار واقعی تبدیل می‌کنند.",
        ["Reusable C++ Library: از ماشین‌حساب و بازی تا سیستم‌های مدیریتی، کلاینت شبکه، برنامهٔ گرافیکی و کتابخانهٔ قابل استفادهٔ مجدد.", "Reusable C++ Library: ساختار پروژه، مدیریت خطا، تست و مستندسازی بخشی جدایی‌ناپذیر از هر پروژه هستند.", "کاربرد عملی: پروژه را به مراحل کوچک تقسیم کنید و هر مرحله را جداگانه تست و بازبینی نمایید."],
        "// math.hpp\n#pragma once\nint square(int x);\n// math.cpp\n#include \"math.hpp\"\nint square(int x) { return x * x; }\n",
        "declaration and definition of a reusable library function",
        "نسخهٔ اول را ساده نگه دارید و قابلیت‌ها را تدریجی اضافه کنید.",
        "cpp");

    add(1412,
        "Package Manager",
        "در این درس «Package Manager» را بررسی می‌کنیم؛ پروژه‌های عملی آموخته‌ها را به تجربهٔ ساخت نرم‌افزار واقعی تبدیل می‌کنند.",
        ["Package Manager: از ماشین‌حساب و بازی تا سیستم‌های مدیریتی، کلاینت شبکه، برنامهٔ گرافیکی و کتابخانهٔ قابل استفادهٔ مجدد.", "Package Manager: ساختار پروژه، مدیریت خطا، تست و مستندسازی بخشی جدایی‌ناپذیر از هر پروژه هستند.", "کاربرد عملی: پروژه را به مراحل کوچک تقسیم کنید و هر مرحله را جداگانه تست و بازبینی نمایید."],
        "git clone --depth 1 https://github.com/example/lib.git && cd lib && cmake -S . -B build && cmake --build build",
        "Cloning into 'lib'...\n-- Build files written\n[100%] Built target lib",
        "نسخهٔ اول را ساده نگه دارید و قابلیت‌ها را تدریجی اضافه کنید.",
        "bash");

    add(1413,
        "Cross-Platform Application",
        "در این درس «Cross-Platform Application» را بررسی می‌کنیم؛ پروژه‌های عملی آموخته‌ها را به تجربهٔ ساخت نرم‌افزار واقعی تبدیل می‌کنند.",
        ["Cross-Platform Application: از ماشین‌حساب و بازی تا سیستم‌های مدیریتی، کلاینت شبکه، برنامهٔ گرافیکی و کتابخانهٔ قابل استفادهٔ مجدد.", "Cross-Platform Application: ساختار پروژه، مدیریت خطا، تست و مستندسازی بخشی جدایی‌ناپذیر از هر پروژه هستند.", "کاربرد عملی: پروژه را به مراحل کوچک تقسیم کنید و هر مرحله را جداگانه تست و بازبینی نمایید."],
        "#include <iostream>\n\nint main() {\n    #ifdef _WIN32\n    std::cout << \"Windows implementation\";\n    #else\n    std::cout << \"Portable POSIX implementation\";\n    #endif\n}\n",
        "Portable POSIX implementation",
        "نسخهٔ اول را ساده نگه دارید و قابلیت‌ها را تدریجی اضافه کنید.",
        "cpp");

    add(1414,
        "Complete C++ Software Project",
        "در این درس «Complete C++ Software Project» را بررسی می‌کنیم؛ پروژه‌های عملی آموخته‌ها را به تجربهٔ ساخت نرم‌افزار واقعی تبدیل می‌کنند.",
        ["Complete C++ Software Project: از ماشین‌حساب و بازی تا سیستم‌های مدیریتی، کلاینت شبکه، برنامهٔ گرافیکی و کتابخانهٔ قابل استفادهٔ مجدد.", "Complete C++ Software Project: ساختار پروژه، مدیریت خطا، تست و مستندسازی بخشی جدایی‌ناپذیر از هر پروژه هستند.", "کاربرد عملی: پروژه را به مراحل کوچک تقسیم کنید و هر مرحله را جداگانه تست و بازبینی نمایید."],
        "// Project layout\n// CMakeLists.txt\n// include/app/app.hpp\n// src/main.cpp\n// tests/app_test.cpp\n// README.md\n",
        "header, source, build, test, and documentation layers",
        "نسخهٔ اول را ساده نگه دارید و قابلیت‌ها را تدریجی اضافه کنید.",
        "cpp");

})();
