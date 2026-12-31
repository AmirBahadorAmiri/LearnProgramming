(function () {
    const add = cppGroup("20. Classes and Objects");

    add(497,
        "Introduction to Object-Oriented Programming",
        "در این درس «Introduction to Object-Oriented Programming» را بررسی می‌کنیم؛ کلاس‌ها اشیاء را با داده و رفتار کپسوله می‌کنند و پایهٔ برنامه‌نویسی شیءگرا هستند.",
        ["Introduction to Object-Oriented Programming: اعضای کلاس شامل داده، متد، سازنده، سازندهٔ تخریب و اعضای static است.", "Introduction to Object-Oriented Programming: سطوح دسترسی، کلاس‌های تودرتو، friend و this کنترل و انسجام کلاس را مدیریت می‌کنند.", "کاربرد عملی: جزئیات پیاده‌سازی را پنهان کنید و از ثابت‌های کلاس مراقبت نمایید."],
        "#include <iostream>\n\nclass Greeter { public: void greet() { std::cout << \"hello\"; } };\nint main() { Greeter g; g.greet(); }\n",
        "hello",
        "کلاس‌ها را کوچک و با مسئولیت روشن طراحی کنید.",
        "cpp");

    add(498,
        "Classes and Objects",
        "در این درس «Classes and Objects» را بررسی می‌کنیم؛ کلاس‌ها اشیاء را با داده و رفتار کپسوله می‌کنند و پایهٔ برنامه‌نویسی شیءگرا هستند.",
        ["Classes and Objects: اعضای کلاس شامل داده، متد، سازنده، سازندهٔ تخریب و اعضای static است.", "Classes and Objects: سطوح دسترسی، کلاس‌های تودرتو، friend و this کنترل و انسجام کلاس را مدیریت می‌کنند.", "کاربرد عملی: جزئیات پیاده‌سازی را پنهان کنید و از ثابت‌های کلاس مراقبت نمایید."],
        "#include <iostream>\n\nclass Box { public: int value = 4; };\nint main() { Box b; std::cout << b.value; }\n",
        "4",
        "کلاس‌ها را کوچک و با مسئولیت روشن طراحی کنید.",
        "cpp");

    add(499,
        "Defining Classes",
        "در این درس «Defining Classes» را بررسی می‌کنیم؛ کلاس‌ها اشیاء را با داده و رفتار کپسوله می‌کنند و پایهٔ برنامه‌نویسی شیءگرا هستند.",
        ["Defining Classes: اعضای کلاس شامل داده، متد، سازنده، سازندهٔ تخریب و اعضای static است.", "Defining Classes: سطوح دسترسی، کلاس‌های تودرتو، friend و this کنترل و انسجام کلاس را مدیریت می‌کنند.", "کاربرد عملی: جزئیات پیاده‌سازی را پنهان کنید و از ثابت‌های کلاس مراقبت نمایید."],
        "#include <iostream>\n\nclass Counter { public: int count = 0; }; \nint main() { Counter c; std::cout << c.count; }\n",
        "0",
        "کلاس‌ها را کوچک و با مسئولیت روشن طراحی کنید.",
        "cpp");

    add(500,
        "Creating Objects",
        "در این درس «Creating Objects» را بررسی می‌کنیم؛ کلاس‌ها اشیاء را با داده و رفتار کپسوله می‌کنند و پایهٔ برنامه‌نویسی شیءگرا هستند.",
        ["Creating Objects: اعضای کلاس شامل داده، متد، سازنده، سازندهٔ تخریب و اعضای static است.", "Creating Objects: سطوح دسترسی، کلاس‌های تودرتو، friend و this کنترل و انسجام کلاس را مدیریت می‌کنند.", "کاربرد عملی: جزئیات پیاده‌سازی را پنهان کنید و از ثابت‌های کلاس مراقبت نمایید."],
        "#include <iostream>\n\nstruct Point { int x = 2; };\nint main() { Point p; std::cout << p.x; }\n",
        "2",
        "کلاس‌ها را کوچک و با مسئولیت روشن طراحی کنید.",
        "cpp");

    add(501,
        "Class Members",
        "در این درس «Class Members» را بررسی می‌کنیم؛ کلاس‌ها اشیاء را با داده و رفتار کپسوله می‌کنند و پایهٔ برنامه‌نویسی شیءگرا هستند.",
        ["Class Members: اعضای کلاس شامل داده، متد، سازنده، سازندهٔ تخریب و اعضای static است.", "Class Members: سطوح دسترسی، کلاس‌های تودرتو، friend و this کنترل و انسجام کلاس را مدیریت می‌کنند.", "کاربرد عملی: جزئیات پیاده‌سازی را پنهان کنید و از ثابت‌های کلاس مراقبت نمایید."],
        "#include <iostream>\n\nclass Rect { public: int width = 3; int height = 4; int area() const { return width * height; } };\nint main() { Rect r; std::cout << r.area(); }\n",
        "12",
        "کلاس‌ها را کوچک و با مسئولیت روشن طراحی کنید.",
        "cpp");

    add(502,
        "Data Members",
        "در این درس «Data Members» را بررسی می‌کنیم؛ کلاس‌ها اشیاء را با داده و رفتار کپسوله می‌کنند و پایهٔ برنامه‌نویسی شیءگرا هستند.",
        ["Data Members: اعضای کلاس شامل داده، متد، سازنده، سازندهٔ تخریب و اعضای static است.", "Data Members: سطوح دسترسی، کلاس‌های تودرتو، friend و this کنترل و انسجام کلاس را مدیریت می‌کنند.", "کاربرد عملی: جزئیات پیاده‌سازی را پنهان کنید و از ثابت‌های کلاس مراقبت نمایید."],
        "#include <iostream>\n#include <string>\n\nclass User { public: std::string name = \"Ali\"; int age = 20; };\nint main() { User u; std::cout << u.age; }\n",
        "20",
        "کلاس‌ها را کوچک و با مسئولیت روشن طراحی کنید.",
        "cpp");

    add(503,
        "Member Functions",
        "در این درس «Member Functions» را بررسی می‌کنیم؛ کلاس‌ها اشیاء را با داده و رفتار کپسوله می‌کنند و پایهٔ برنامه‌نویسی شیءگرا هستند.",
        ["Member Functions: اعضای کلاس شامل داده، متد، سازنده، سازندهٔ تخریب و اعضای static است.", "Member Functions: سطوح دسترسی، کلاس‌های تودرتو، friend و this کنترل و انسجام کلاس را مدیریت می‌کنند.", "کاربرد عملی: جزئیات پیاده‌سازی را پنهان کنید و از ثابت‌های کلاس مراقبت نمایید."],
        "#include <iostream>\n\nclass Math { public: int square(int x) const { return x * x; } };\nint main() { Math m; std::cout << m.square(5); }\n",
        "25",
        "کلاس‌ها را کوچک و با مسئولیت روشن طراحی کنید.",
        "cpp");

    add(504,
        "Methods",
        "در این درس «Methods» را بررسی می‌کنیم؛ کلاس‌ها اشیاء را با داده و رفتار کپسوله می‌کنند و پایهٔ برنامه‌نویسی شیءگرا هستند.",
        ["Methods: اعضای کلاس شامل داده، متد، سازنده، سازندهٔ تخریب و اعضای static است.", "Methods: سطوح دسترسی، کلاس‌های تودرتو، friend و this کنترل و انسجام کلاس را مدیریت می‌کنند.", "کاربرد عملی: جزئیات پیاده‌سازی را پنهان کنید و از ثابت‌های کلاس مراقبت نمایید."],
        "#include <iostream>\n\nclass Printer { public: void print() const { std::cout << \"method\"; } };\nint main() { Printer p; p.print(); }\n",
        "method",
        "کلاس‌ها را کوچک و با مسئولیت روشن طراحی کنید.",
        "cpp");

    add(505,
        "Accessing Class Members",
        "در این درس «Accessing Class Members» را بررسی می‌کنیم؛ کلاس‌ها اشیاء را با داده و رفتار کپسوله می‌کنند و پایهٔ برنامه‌نویسی شیءگرا هستند.",
        ["Accessing Class Members: اعضای کلاس شامل داده، متد، سازنده، سازندهٔ تخریب و اعضای static است.", "Accessing Class Members: سطوح دسترسی، کلاس‌های تودرتو، friend و this کنترل و انسجام کلاس را مدیریت می‌کنند.", "کاربرد عملی: جزئیات پیاده‌سازی را پنهان کنید و از ثابت‌های کلاس مراقبت نمایید."],
        "#include <iostream>\n\nclass Point { public: int x = 3; };\nint main() { Point p; std::cout << p.x; }\n",
        "3",
        "کلاس‌ها را کوچک و با مسئولیت روشن طراحی کنید.",
        "cpp");

    add(506,
        "Member Access Operators",
        "در این درس «Member Access Operators» را بررسی می‌کنیم؛ کلاس‌ها اشیاء را با داده و رفتار کپسوله می‌کنند و پایهٔ برنامه‌نویسی شیءگرا هستند.",
        ["Member Access Operators: اعضای کلاس شامل داده، متد، سازنده، سازندهٔ تخریب و اعضای static است.", "Member Access Operators: سطوح دسترسی، کلاس‌های تودرتو، friend و this کنترل و انسجام کلاس را مدیریت می‌کنند.", "کاربرد عملی: جزئیات پیاده‌سازی را پنهان کنید و از ثابت‌های کلاس مراقبت نمایید."],
        "// Focus: Member Access Operators\n#include <iostream>\n\nstruct Point { int x; int y; };\nint main() { Point p{2, 4}; Point* ptr = &p; std::cout << p.x << \" \" << ptr->y; }\n",
        "2 4",
        "کلاس‌ها را کوچک و با مسئولیت روشن طراحی کنید.",
        "cpp");

    add(507,
        "this Pointer",
        "در این درس «this Pointer» را بررسی می‌کنیم؛ کلاس‌ها اشیاء را با داده و رفتار کپسوله می‌کنند و پایهٔ برنامه‌نویسی شیءگرا هستند.",
        ["this Pointer: اعضای کلاس شامل داده، متد، سازنده، سازندهٔ تخریب و اعضای static است.", "this Pointer: سطوح دسترسی، کلاس‌های تودرتو، friend و this کنترل و انسجام کلاس را مدیریت می‌کنند.", "کاربرد عملی: جزئیات پیاده‌سازی را پنهان کنید و از ثابت‌های کلاس مراقبت نمایید."],
        "#include <iostream>\n\nclass Box { public: int value = 7; int get() const { return this->value; } };\nint main() { Box b; std::cout << b.get(); }\n",
        "7",
        "کلاس‌ها را کوچک و با مسئولیت روشن طراحی کنید.",
        "cpp");

    add(508,
        "Class Scope",
        "در این درس «Class Scope» را بررسی می‌کنیم؛ کلاس‌ها اشیاء را با داده و رفتار کپسوله می‌کنند و پایهٔ برنامه‌نویسی شیءگرا هستند.",
        ["Class Scope: اعضای کلاس شامل داده، متد، سازنده، سازندهٔ تخریب و اعضای static است.", "Class Scope: سطوح دسترسی، کلاس‌های تودرتو، friend و this کنترل و انسجام کلاس را مدیریت می‌کنند.", "کاربرد عملی: جزئیات پیاده‌سازی را پنهان کنید و از ثابت‌های کلاس مراقبت نمایید."],
        "// Focus: Class Scope\n#include <iostream>\n\nstruct Box { static int count; };\nint Box::count = 3;\nint main() { std::cout << Box::count; }\n",
        "3",
        "کلاس‌ها را کوچک و با مسئولیت روشن طراحی کنید.",
        "cpp");

    add(509,
        "Nested Classes",
        "در این درس «Nested Classes» را بررسی می‌کنیم؛ کلاس‌ها اشیاء را با داده و رفتار کپسوله می‌کنند و پایهٔ برنامه‌نویسی شیءگرا هستند.",
        ["Nested Classes: اعضای کلاس شامل داده، متد، سازنده، سازندهٔ تخریب و اعضای static است.", "Nested Classes: سطوح دسترسی، کلاس‌های تودرتو، friend و this کنترل و انسجام کلاس را مدیریت می‌کنند.", "کاربرد عملی: جزئیات پیاده‌سازی را پنهان کنید و از ثابت‌های کلاس مراقبت نمایید."],
        "#include <iostream>\n\nclass Outer { public: class Inner { public: int value = 3; }; };\nint main() { Outer::Inner i; std::cout << i.value; }\n",
        "3",
        "کلاس‌ها را کوچک و با مسئولیت روشن طراحی کنید.",
        "cpp");

    add(510,
        "Local Classes",
        "در این درس «Local Classes» را بررسی می‌کنیم؛ کلاس‌ها اشیاء را با داده و رفتار کپسوله می‌کنند و پایهٔ برنامه‌نویسی شیءگرا هستند.",
        ["Local Classes: اعضای کلاس شامل داده، متد، سازنده، سازندهٔ تخریب و اعضای static است.", "Local Classes: سطوح دسترسی، کلاس‌های تودرتو، friend و this کنترل و انسجام کلاس را مدیریت می‌کنند.", "کاربرد عملی: جزئیات پیاده‌سازی را پنهان کنید و از ثابت‌های کلاس مراقبت نمایید."],
        "#include <iostream>\n\nint main() {\n    class Local { public: int value = 6; };\n    Local l;\n    std::cout << l.value;\n}\n",
        "6",
        "کلاس‌ها را کوچک و با مسئولیت روشن طراحی کنید.",
        "cpp");

    add(511,
        "Static Data Members",
        "در این درس «Static Data Members» را بررسی می‌کنیم؛ کلاس‌ها اشیاء را با داده و رفتار کپسوله می‌کنند و پایهٔ برنامه‌نویسی شیءگرا هستند.",
        ["Static Data Members: اعضای کلاس شامل داده، متد، سازنده، سازندهٔ تخریب و اعضای static است.", "Static Data Members: سطوح دسترسی، کلاس‌های تودرتو، friend و this کنترل و انسجام کلاس را مدیریت می‌کنند.", "کاربرد عملی: جزئیات پیاده‌سازی را پنهان کنید و از ثابت‌های کلاس مراقبت نمایید."],
        "#include <iostream>\n\nclass Counter { public: static int count; };\nint Counter::count = 9;\nint main() { std::cout << Counter::count; }\n",
        "9",
        "کلاس‌ها را کوچک و با مسئولیت روشن طراحی کنید.",
        "cpp");

    add(512,
        "Static Member Functions",
        "در این درس «Static Member Functions» را بررسی می‌کنیم؛ کلاس‌ها اشیاء را با داده و رفتار کپسوله می‌کنند و پایهٔ برنامه‌نویسی شیءگرا هستند.",
        ["Static Member Functions: اعضای کلاس شامل داده، متد، سازنده، سازندهٔ تخریب و اعضای static است.", "Static Member Functions: سطوح دسترسی، کلاس‌های تودرتو، friend و this کنترل و انسجام کلاس را مدیریت می‌کنند.", "کاربرد عملی: جزئیات پیاده‌سازی را پنهان کنید و از ثابت‌های کلاس مراقبت نمایید."],
        "#include <iostream>\n\nclass Math { public: static int square(int x) { return x * x; } };\nint main() { std::cout << Math::square(4); }\n",
        "16",
        "کلاس‌ها را کوچک و با مسئولیت روشن طراحی کنید.",
        "cpp");

    add(513,
        "const Member Functions",
        "در این درس «const Member Functions» را بررسی می‌کنیم؛ کلاس‌ها اشیاء را با داده و رفتار کپسوله می‌کنند و پایهٔ برنامه‌نویسی شیءگرا هستند.",
        ["const Member Functions: اعضای کلاس شامل داده، متد، سازنده، سازندهٔ تخریب و اعضای static است.", "const Member Functions: سطوح دسترسی، کلاس‌های تودرتو، friend و this کنترل و انسجام کلاس را مدیریت می‌کنند.", "کاربرد عملی: جزئیات پیاده‌سازی را پنهان کنید و از ثابت‌های کلاس مراقبت نمایید."],
        "#include <iostream>\n\nclass Value { public: int get() const { return 5; } };\nint main() { const Value v; std::cout << v.get(); }\n",
        "5",
        "کلاس‌ها را کوچک و با مسئولیت روشن طراحی کنید.",
        "cpp");

    add(514,
        "Mutable Members",
        "در این درس «Mutable Members» را بررسی می‌کنیم؛ کلاس‌ها اشیاء را با داده و رفتار کپسوله می‌کنند و پایهٔ برنامه‌نویسی شیءگرا هستند.",
        ["Mutable Members: اعضای کلاس شامل داده، متد، سازنده، سازندهٔ تخریب و اعضای static است.", "Mutable Members: سطوح دسترسی، کلاس‌های تودرتو، friend و this کنترل و انسجام کلاس را مدیریت می‌کنند.", "کاربرد عملی: جزئیات پیاده‌سازی را پنهان کنید و از ثابت‌های کلاس مراقبت نمایید."],
        "#include <iostream>\n\nclass Cache { public: mutable int hits = 0; int read() const { return ++hits; } };\nint main() { const Cache c; std::cout << c.read(); }\n",
        "1",
        "کلاس‌ها را کوچک و با مسئولیت روشن طراحی کنید.",
        "cpp");

    add(515,
        "Inline Member Functions",
        "در این درس «Inline Member Functions» را بررسی می‌کنیم؛ کلاس‌ها اشیاء را با داده و رفتار کپسوله می‌کنند و پایهٔ برنامه‌نویسی شیءگرا هستند.",
        ["Inline Member Functions: اعضای کلاس شامل داده، متد، سازنده، سازندهٔ تخریب و اعضای static است.", "Inline Member Functions: سطوح دسترسی، کلاس‌های تودرتو، friend و this کنترل و انسجام کلاس را مدیریت می‌کنند.", "کاربرد عملی: جزئیات پیاده‌سازی را پنهان کنید و از ثابت‌های کلاس مراقبت نمایید."],
        "#include <iostream>\n\nclass Square { public: int area(int x) const { return x * x; } };\nint main() { Square s; std::cout << s.area(3); }\n",
        "9",
        "کلاس‌ها را کوچک و با مسئولیت روشن طراحی کنید.",
        "cpp");

    add(516,
        "Class Templates Overview",
        "در این درس «Class Templates Overview» را بررسی می‌کنیم؛ کلاس‌ها اشیاء را با داده و رفتار کپسوله می‌کنند و پایهٔ برنامه‌نویسی شیءگرا هستند.",
        ["Class Templates Overview: اعضای کلاس شامل داده، متد، سازنده، سازندهٔ تخریب و اعضای static است.", "Class Templates Overview: سطوح دسترسی، کلاس‌های تودرتو، friend و this کنترل و انسجام کلاس را مدیریت می‌کنند.", "کاربرد عملی: جزئیات پیاده‌سازی را پنهان کنید و از ثابت‌های کلاس مراقبت نمایید."],
        "#include <iostream>\n\ntemplate <typename T> class Box { public: T value; Box(T v) : value(v) {} };\nint main() { Box<int> b(7); std::cout << b.value; }\n",
        "7",
        "کلاس‌ها را کوچک و با مسئولیت روشن طراحی کنید.",
        "cpp");

    add(517,
        "Class Forward Declarations",
        "در این درس «Class Forward Declarations» را بررسی می‌کنیم؛ کلاس‌ها اشیاء را با داده و رفتار کپسوله می‌کنند و پایهٔ برنامه‌نویسی شیءگرا هستند.",
        ["Class Forward Declarations: اعضای کلاس شامل داده، متد، سازنده، سازندهٔ تخریب و اعضای static است.", "Class Forward Declarations: سطوح دسترسی، کلاس‌های تودرتو، friend و this کنترل و انسجام کلاس را مدیریت می‌کنند.", "کاربرد عملی: جزئیات پیاده‌سازی را پنهان کنید و از ثابت‌های کلاس مراقبت نمایید."],
        "#include <iostream>\n\nclass Node;\nclass Node { public: int value = 2; };\nint main() { Node n; std::cout << n.value; }\n",
        "2",
        "کلاس‌ها را کوچک و با مسئولیت روشن طراحی کنید.",
        "cpp");

    add(518,
        "Incomplete Class Types",
        "در این درس «Incomplete Class Types» را بررسی می‌کنیم؛ کلاس‌ها اشیاء را با داده و رفتار کپسوله می‌کنند و پایهٔ برنامه‌نویسی شیءگرا هستند.",
        ["Incomplete Class Types: اعضای کلاس شامل داده، متد، سازنده، سازندهٔ تخریب و اعضای static است.", "Incomplete Class Types: سطوح دسترسی، کلاس‌های تودرتو، friend و this کنترل و انسجام کلاس را مدیریت می‌کنند.", "کاربرد عملی: جزئیات پیاده‌سازی را پنهان کنید و از ثابت‌های کلاس مراقبت نمایید."],
        "#include <iostream>\n\nclass Node;\nNode* ptr = nullptr;\nclass Node { public: int value = 3; };\nint main() { Node n; ptr = &n; std::cout << ptr->value; }\n",
        "3",
        "کلاس‌ها را کوچک و با مسئولیت روشن طراحی کنید.",
        "cpp");

    add(519,
        "Friend Functions",
        "در این درس «Friend Functions» را بررسی می‌کنیم؛ کلاس‌ها اشیاء را با داده و رفتار کپسوله می‌کنند و پایهٔ برنامه‌نویسی شیءگرا هستند.",
        ["Friend Functions: اعضای کلاس شامل داده، متد، سازنده، سازندهٔ تخریب و اعضای static است.", "Friend Functions: سطوح دسترسی، کلاس‌های تودرتو، friend و this کنترل و انسجام کلاس را مدیریت می‌کنند.", "کاربرد عملی: جزئیات پیاده‌سازی را پنهان کنید و از ثابت‌های کلاس مراقبت نمایید."],
        "#include <iostream>\n\nclass Box { int value = 4; friend int reveal(const Box& b); };\nint reveal(const Box& b) { return b.value; }\nint main() { Box b; std::cout << reveal(b); }\n",
        "4",
        "کلاس‌ها را کوچک و با مسئولیت روشن طراحی کنید.",
        "cpp");

    add(520,
        "Friend Classes",
        "در این درس «Friend Classes» را بررسی می‌کنیم؛ کلاس‌ها اشیاء را با داده و رفتار کپسوله می‌کنند و پایهٔ برنامه‌نویسی شیءگرا هستند.",
        ["Friend Classes: اعضای کلاس شامل داده، متد، سازنده، سازندهٔ تخریب و اعضای static است.", "Friend Classes: سطوح دسترسی، کلاس‌های تودرتو، friend و this کنترل و انسجام کلاس را مدیریت می‌کنند.", "کاربرد عملی: جزئیات پیاده‌سازی را پنهان کنید و از ثابت‌های کلاس مراقبت نمایید."],
        "#include <iostream>\n\nclass Box { int value = 6; friend class Inspector; };\nclass Inspector { public: int read(const Box& b) { return b.value; } };\nint main() { Box b; Inspector i; std::cout << i.read(b); }\n",
        "6",
        "کلاس‌ها را کوچک و با مسئولیت روشن طراحی کنید.",
        "cpp");

    add(521,
        "Friend Member Functions",
        "در این درس «Friend Member Functions» را بررسی می‌کنیم؛ کلاس‌ها اشیاء را با داده و رفتار کپسوله می‌کنند و پایهٔ برنامه‌نویسی شیءگرا هستند.",
        ["Friend Member Functions: اعضای کلاس شامل داده، متد، سازنده، سازندهٔ تخریب و اعضای static است.", "Friend Member Functions: سطوح دسترسی، کلاس‌های تودرتو، friend و this کنترل و انسجام کلاس را مدیریت می‌کنند.", "کاربرد عملی: جزئیات پیاده‌سازی را پنهان کنید و از ثابت‌های کلاس مراقبت نمایید."],
        "#include <iostream>\n\nclass Box;\nclass Inspector { public: int read(const Box& b); };\nclass Box { int value = 8; friend int Inspector::read(const Box&); };\nint Inspector::read(const Box& b) { return b.value; }\nint main() { Box b; Inspector i; std::cout << i.read(b); }\n",
        "8",
        "کلاس‌ها را کوچک و با مسئولیت روشن طراحی کنید.",
        "cpp");

    add(522,
        "Encapsulation",
        "در این درس «Encapsulation» را بررسی می‌کنیم؛ کلاس‌ها اشیاء را با داده و رفتار کپسوله می‌کنند و پایهٔ برنامه‌نویسی شیءگرا هستند.",
        ["Encapsulation: اعضای کلاس شامل داده، متد، سازنده، سازندهٔ تخریب و اعضای static است.", "Encapsulation: سطوح دسترسی، کلاس‌های تودرتو، friend و this کنترل و انسجام کلاس را مدیریت می‌کنند.", "کاربرد عملی: جزئیات پیاده‌سازی را پنهان کنید و از ثابت‌های کلاس مراقبت نمایید."],
        "#include <iostream>\n\nclass Account { public: int get() const { return balance; } private: int balance = 100; };\nint main() { Account a; std::cout << a.get(); }\n",
        "100",
        "کلاس‌ها را کوچک و با مسئولیت روشن طراحی کنید.",
        "cpp");

    add(523,
        "Data Hiding",
        "در این درس «Data Hiding» را بررسی می‌کنیم؛ کلاس‌ها اشیاء را با داده و رفتار کپسوله می‌کنند و پایهٔ برنامه‌نویسی شیءگرا هستند.",
        ["Data Hiding: اعضای کلاس شامل داده، متد، سازنده، سازندهٔ تخریب و اعضای static است.", "Data Hiding: سطوح دسترسی، کلاس‌های تودرتو، friend و this کنترل و انسجام کلاس را مدیریت می‌کنند.", "کاربرد عملی: جزئیات پیاده‌سازی را پنهان کنید و از ثابت‌های کلاس مراقبت نمایید."],
        "#include <iostream>\n\nclass Secret { public: int reveal() const { return hidden; } private: int hidden = 42; };\nint main() { Secret s; std::cout << s.reveal(); }\n",
        "42",
        "کلاس‌ها را کوچک و با مسئولیت روشن طراحی کنید.",
        "cpp");

    add(524,
        "Class Invariants",
        "در این درس «Class Invariants» را بررسی می‌کنیم؛ کلاس‌ها اشیاء را با داده و رفتار کپسوله می‌کنند و پایهٔ برنامه‌نویسی شیءگرا هستند.",
        ["Class Invariants: اعضای کلاس شامل داده، متد، سازنده، سازندهٔ تخریب و اعضای static است.", "Class Invariants: سطوح دسترسی، کلاس‌های تودرتو، friend و this کنترل و انسجام کلاس را مدیریت می‌کنند.", "کاربرد عملی: جزئیات پیاده‌سازی را پنهان کنید و از ثابت‌های کلاس مراقبت نمایید."],
        "#include <iostream>\n\nclass Positive { public: explicit Positive(int v) : value(v > 0 ? v : 1) {} int get() const { return value; } private: int value; };\nint main() { Positive p(-5); std::cout << p.get(); }\n",
        "1",
        "کلاس‌ها را کوچک و با مسئولیت روشن طراحی کنید.",
        "cpp");

    add(525,
        "Class Design Best Practices",
        "در این درس «Class Design Best Practices» را بررسی می‌کنیم؛ کلاس‌ها اشیاء را با داده و رفتار کپسوله می‌کنند و پایهٔ برنامه‌نویسی شیءگرا هستند.",
        ["Class Design Best Practices: اعضای کلاس شامل داده، متد، سازنده، سازندهٔ تخریب و اعضای static است.", "Class Design Best Practices: سطوح دسترسی، کلاس‌های تودرتو، friend و this کنترل و انسجام کلاس را مدیریت می‌کنند.", "کاربرد عملی: جزئیات پیاده‌سازی را پنهان کنید و از ثابت‌های کلاس مراقبت نمایید."],
        "#include <iostream>\n\nclass Temperature { public: explicit Temperature(double c) : celsius(c) {} double get() const { return celsius; } private: double celsius; };\nint main() { Temperature t(20.5); std::cout << t.get(); }\n",
        "20.5",
        "کلاس‌ها را کوچک و با مسئولیت روشن طراحی کنید.",
        "cpp");

})();
