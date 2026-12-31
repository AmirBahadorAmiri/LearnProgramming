(function () {
    const add = cppGroup("47. Software Architecture and Design Patterns");

    add(1313,
        "Software Design Principles",
        "در این درس «Software Design Principles» را بررسی می‌کنیم؛ اصول طراحی و الگوهای معماری، کد C++ را قابل‌فهم و قابل‌نگهداری می‌کنند.",
        ["Software Design Principles: اصول SOLID، ترکیب بر وراثت، RAII، PImpl و الگوهای سازنده/کارخانه/ناظر/استراتژی رایج‌اند.", "Software Design Principles: معماری لایه‌ای، شش‌ضلعی و تمیز مرز مسئولیت‌ها را مشخص می‌کنند.", "کاربرد عملی: الگو را فقط وقتی به کار ببرید که پیچیدگی را واقعاً کاهش دهد."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Keep code simple, cohesive, loosely coupled, and easy to change.\";\n}\n",
        "Keep code simple, cohesive, loosely coupled, and easy to change.",
        "به‌جای الگوهای سنگین، سادگی و تست‌پذیری را ملاک قرار دهید.",
        "cpp");

    add(1314,
        "SOLID Principles",
        "در این درس «SOLID Principles» را بررسی می‌کنیم؛ اصول طراحی و الگوهای معماری، کد C++ را قابل‌فهم و قابل‌نگهداری می‌کنند.",
        ["SOLID Principles: اصول SOLID، ترکیب بر وراثت، RAII، PImpl و الگوهای سازنده/کارخانه/ناظر/استراتژی رایج‌اند.", "SOLID Principles: معماری لایه‌ای، شش‌ضلعی و تمیز مرز مسئولیت‌ها را مشخص می‌کنند.", "کاربرد عملی: الگو را فقط وقتی به کار ببرید که پیچیدگی را واقعاً کاهش دهد."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"SOLID: single responsibility, open-closed, Liskov, interface segregation, dependency inversion.\";\n}\n",
        "SOLID: single responsibility, open-closed, Liskov, interface segregation, dependency inversion.",
        "به‌جای الگوهای سنگین، سادگی و تست‌پذیری را ملاک قرار دهید.",
        "cpp");

    add(1315,
        "Single Responsibility Principle",
        "در این درس «Single Responsibility Principle» را بررسی می‌کنیم؛ اصول طراحی و الگوهای معماری، کد C++ را قابل‌فهم و قابل‌نگهداری می‌کنند.",
        ["Single Responsibility Principle: اصول SOLID، ترکیب بر وراثت، RAII، PImpl و الگوهای سازنده/کارخانه/ناظر/استراتژی رایج‌اند.", "Single Responsibility Principle: معماری لایه‌ای، شش‌ضلعی و تمیز مرز مسئولیت‌ها را مشخص می‌کنند.", "کاربرد عملی: الگو را فقط وقتی به کار ببرید که پیچیدگی را واقعاً کاهش دهد."],
        "#include <string>\n#include <iostream>\n\nclass Report { public: std::string text() const { return \"report\"; } };\nclass Printer { public: void print(const Report& r) { std::cout << r.text(); } };\nint main() { Report r; Printer p; p.print(r); }\n",
        "report",
        "به‌جای الگوهای سنگین، سادگی و تست‌پذیری را ملاک قرار دهید.",
        "cpp");

    add(1316,
        "Open-Closed Principle",
        "در این درس «Open-Closed Principle» را بررسی می‌کنیم؛ اصول طراحی و الگوهای معماری، کد C++ را قابل‌فهم و قابل‌نگهداری می‌کنند.",
        ["Open-Closed Principle: اصول SOLID، ترکیب بر وراثت، RAII، PImpl و الگوهای سازنده/کارخانه/ناظر/استراتژی رایج‌اند.", "Open-Closed Principle: معماری لایه‌ای، شش‌ضلعی و تمیز مرز مسئولیت‌ها را مشخص می‌کنند.", "کاربرد عملی: الگو را فقط وقتی به کار ببرید که پیچیدگی را واقعاً کاهش دهد."],
        "#include <iostream>\n\nstruct Shape { virtual double area() const = 0; virtual ~Shape() = default; };\nstruct Square : Shape { double side; double area() const override { return side * side; } };\nint main() { Square s{4.0}; Shape& shape = s; std::cout << shape.area(); }\n",
        "16",
        "به‌جای الگوهای سنگین، سادگی و تست‌پذیری را ملاک قرار دهید.",
        "cpp");

    add(1317,
        "Liskov Substitution Principle",
        "در این درس «Liskov Substitution Principle» را بررسی می‌کنیم؛ اصول طراحی و الگوهای معماری، کد C++ را قابل‌فهم و قابل‌نگهداری می‌کنند.",
        ["Liskov Substitution Principle: اصول SOLID، ترکیب بر وراثت، RAII، PImpl و الگوهای سازنده/کارخانه/ناظر/استراتژی رایج‌اند.", "Liskov Substitution Principle: معماری لایه‌ای، شش‌ضلعی و تمیز مرز مسئولیت‌ها را مشخص می‌کنند.", "کاربرد عملی: الگو را فقط وقتی به کار ببرید که پیچیدگی را واقعاً کاهش دهد."],
        "#include <string>\n#include <iostream>\n\nstruct Bird { virtual std::string move() const { return \"walk\"; } virtual ~Bird() = default; };\nstruct Duck : Bird { std::string move() const override { return \"swim\"; } };\nint main() { Duck d; Bird& b = d; std::cout << b.move(); }\n",
        "swim",
        "به‌جای الگوهای سنگین، سادگی و تست‌پذیری را ملاک قرار دهید.",
        "cpp");

    add(1318,
        "Interface Segregation Principle",
        "در این درس «Interface Segregation Principle» را بررسی می‌کنیم؛ اصول طراحی و الگوهای معماری، کد C++ را قابل‌فهم و قابل‌نگهداری می‌کنند.",
        ["Interface Segregation Principle: اصول SOLID، ترکیب بر وراثت، RAII، PImpl و الگوهای سازنده/کارخانه/ناظر/استراتژی رایج‌اند.", "Interface Segregation Principle: معماری لایه‌ای، شش‌ضلعی و تمیز مرز مسئولیت‌ها را مشخص می‌کنند.", "کاربرد عملی: الگو را فقط وقتی به کار ببرید که پیچیدگی را واقعاً کاهش دهد."],
        "#include <iostream>\n\nstruct Reader { virtual int read() const = 0; virtual ~Reader() = default; };\nstruct Writer { virtual void write(int v) = 0; virtual ~Writer() = default; };\nstruct File : Reader, Writer { int value = 0; int read() const override { return value; } void write(int v) override { value = v; } };\nint main() { File f; f.write(7); std::cout << f.read(); }\n",
        "7",
        "به‌جای الگوهای سنگین، سادگی و تست‌پذیری را ملاک قرار دهید.",
        "cpp");

    add(1319,
        "Dependency Inversion Principle",
        "در این درس «Dependency Inversion Principle» را بررسی می‌کنیم؛ اصول طراحی و الگوهای معماری، کد C++ را قابل‌فهم و قابل‌نگهداری می‌کنند.",
        ["Dependency Inversion Principle: اصول SOLID، ترکیب بر وراثت، RAII، PImpl و الگوهای سازنده/کارخانه/ناظر/استراتژی رایج‌اند.", "Dependency Inversion Principle: معماری لایه‌ای، شش‌ضلعی و تمیز مرز مسئولیت‌ها را مشخص می‌کنند.", "کاربرد عملی: الگو را فقط وقتی به کار ببرید که پیچیدگی را واقعاً کاهش دهد."],
        "#include <iostream>\n\nstruct Engine { virtual int power() const = 0; virtual ~Engine() = default; };\nstruct Electric : Engine { int power() const override { return 150; } };\nclass Car { public: explicit Car(const Engine& e) : engine(e) {} int power() const { return engine.power(); } private: const Engine& engine; };\nint main() { Electric e; Car c(e); std::cout << c.power(); }\n",
        "150",
        "به‌جای الگوهای سنگین، سادگی و تست‌پذیری را ملاک قرار دهید.",
        "cpp");

    add(1320,
        "Composition over Inheritance",
        "در این درس «Composition over Inheritance» را بررسی می‌کنیم؛ اصول طراحی و الگوهای معماری، کد C++ را قابل‌فهم و قابل‌نگهداری می‌کنند.",
        ["Composition over Inheritance: اصول SOLID، ترکیب بر وراثت، RAII، PImpl و الگوهای سازنده/کارخانه/ناظر/استراتژی رایج‌اند.", "Composition over Inheritance: معماری لایه‌ای، شش‌ضلعی و تمیز مرز مسئولیت‌ها را مشخص می‌کنند.", "کاربرد عملی: الگو را فقط وقتی به کار ببرید که پیچیدگی را واقعاً کاهش دهد."],
        "#include <iostream>\n\nclass Engine { public: int power() const { return 200; } };\nclass Car { public: int power() const { return engine.power(); } private: Engine engine; };\nint main() { Car c; std::cout << c.power(); }\n",
        "200",
        "به‌جای الگوهای سنگین، سادگی و تست‌پذیری را ملاک قرار دهید.",
        "cpp");

    add(1321,
        "RAII Design Pattern",
        "در این درس «RAII Design Pattern» را بررسی می‌کنیم؛ اصول طراحی و الگوهای معماری، کد C++ را قابل‌فهم و قابل‌نگهداری می‌کنند.",
        ["RAII Design Pattern: اصول SOLID، ترکیب بر وراثت، RAII، PImpl و الگوهای سازنده/کارخانه/ناظر/استراتژی رایج‌اند.", "RAII Design Pattern: معماری لایه‌ای، شش‌ضلعی و تمیز مرز مسئولیت‌ها را مشخص می‌کنند.", "کاربرد عملی: الگو را فقط وقتی به کار ببرید که پیچیدگی را واقعاً کاهش دهد."],
        "#include <iostream>\n\nclass FileGuard { public: FileGuard() { std::cout << \"open \"; } ~FileGuard() { std::cout << \"close\"; } };\nint main() { FileGuard f; }\n",
        "open close",
        "به‌جای الگوهای سنگین، سادگی و تست‌پذیری را ملاک قرار دهید.",
        "cpp");

    add(1322,
        "PImpl Idiom",
        "در این درس «PImpl Idiom» را بررسی می‌کنیم؛ اصول طراحی و الگوهای معماری، کد C++ را قابل‌فهم و قابل‌نگهداری می‌کنند.",
        ["PImpl Idiom: اصول SOLID، ترکیب بر وراثت، RAII، PImpl و الگوهای سازنده/کارخانه/ناظر/استراتژی رایج‌اند.", "PImpl Idiom: معماری لایه‌ای، شش‌ضلعی و تمیز مرز مسئولیت‌ها را مشخص می‌کنند.", "کاربرد عملی: الگو را فقط وقتی به کار ببرید که پیچیدگی را واقعاً کاهش دهد."],
        "#include <iostream>\n\n#include <memory>\nclass Widget { public: Widget(); ~Widget(); int value() const; private: struct Impl; std::unique_ptr<Impl> impl; };\nstruct Widget::Impl { int value = 42; };\nWidget::Widget() : impl(std::make_unique<Impl>()) {} Widget::~Widget() = default; int Widget::value() const { return impl->value; }\nint main() { Widget w; std::cout << w.value(); }\n",
        "42",
        "به‌جای الگوهای سنگین، سادگی و تست‌پذیری را ملاک قرار دهید.",
        "cpp");

    add(1323,
        "Factory Pattern",
        "در این درس «Factory Pattern» را بررسی می‌کنیم؛ اصول طراحی و الگوهای معماری، کد C++ را قابل‌فهم و قابل‌نگهداری می‌کنند.",
        ["Factory Pattern: اصول SOLID، ترکیب بر وراثت، RAII، PImpl و الگوهای سازنده/کارخانه/ناظر/استراتژی رایج‌اند.", "Factory Pattern: معماری لایه‌ای، شش‌ضلعی و تمیز مرز مسئولیت‌ها را مشخص می‌کنند.", "کاربرد عملی: الگو را فقط وقتی به کار ببرید که پیچیدگی را واقعاً کاهش دهد."],
        "#include <string>\n#include <iostream>\n\n#include <memory>\nstruct Product { virtual std::string name() const = 0; virtual ~Product() = default; };\nstruct Book : Product { std::string name() const override { return \"book\"; } };\nstd::unique_ptr<Product> create() { return std::make_unique<Book>(); }\nint main() { auto p = create(); std::cout << p->name(); }\n",
        "book",
        "به‌جای الگوهای سنگین، سادگی و تست‌پذیری را ملاک قرار دهید.",
        "cpp");

    add(1324,
        "Abstract Factory Pattern",
        "در این درس «Abstract Factory Pattern» را بررسی می‌کنیم؛ اصول طراحی و الگوهای معماری، کد C++ را قابل‌فهم و قابل‌نگهداری می‌کنند.",
        ["Abstract Factory Pattern: اصول SOLID، ترکیب بر وراثت، RAII، PImpl و الگوهای سازنده/کارخانه/ناظر/استراتژی رایج‌اند.", "Abstract Factory Pattern: معماری لایه‌ای، شش‌ضلعی و تمیز مرز مسئولیت‌ها را مشخص می‌کنند.", "کاربرد عملی: الگو را فقط وقتی به کار ببرید که پیچیدگی را واقعاً کاهش دهد."],
        "#include <string>\n#include <iostream>\n\n#include <memory>\nstruct Button { virtual std::string render() const = 0; virtual ~Button() = default; };\nstruct LightButton : Button { std::string render() const override { return \"light\"; } };\nstruct Factory { virtual std::unique_ptr<Button> button() const = 0; };\nstruct LightFactory : Factory { std::unique_ptr<Button> button() const override { return std::make_unique<LightButton>(); } };\nint main() { LightFactory f; std::cout << f.button()->render(); }\n",
        "light",
        "به‌جای الگوهای سنگین، سادگی و تست‌پذیری را ملاک قرار دهید.",
        "cpp");

    add(1325,
        "Singleton Pattern",
        "در این درس «Singleton Pattern» را بررسی می‌کنیم؛ اصول طراحی و الگوهای معماری، کد C++ را قابل‌فهم و قابل‌نگهداری می‌کنند.",
        ["Singleton Pattern: اصول SOLID، ترکیب بر وراثت، RAII، PImpl و الگوهای سازنده/کارخانه/ناظر/استراتژی رایج‌اند.", "Singleton Pattern: معماری لایه‌ای، شش‌ضلعی و تمیز مرز مسئولیت‌ها را مشخص می‌کنند.", "کاربرد عملی: الگو را فقط وقتی به کار ببرید که پیچیدگی را واقعاً کاهش دهد."],
        "#include <iostream>\n\nclass Config { public: static Config& instance() { static Config c; return c; } int value = 7; private: Config() = default; };\nint main() { std::cout << Config::instance().value; }\n",
        "7",
        "به‌جای الگوهای سنگین، سادگی و تست‌پذیری را ملاک قرار دهید.",
        "cpp");

    add(1326,
        "Builder Pattern",
        "در این درس «Builder Pattern» را بررسی می‌کنیم؛ اصول طراحی و الگوهای معماری، کد C++ را قابل‌فهم و قابل‌نگهداری می‌کنند.",
        ["Builder Pattern: اصول SOLID، ترکیب بر وراثت، RAII، PImpl و الگوهای سازنده/کارخانه/ناظر/استراتژی رایج‌اند.", "Builder Pattern: معماری لایه‌ای، شش‌ضلعی و تمیز مرز مسئولیت‌ها را مشخص می‌کنند.", "کاربرد عملی: الگو را فقط وقتی به کار ببرید که پیچیدگی را واقعاً کاهش دهد."],
        "#include <string>\n#include <iostream>\n\nclass Url { public: Url& host(const std::string& h) { value += h; return *this; } Url& path(const std::string& p) { value += \"/\" + p; return *this; } std::string str() const { return value; } private: std::string value; };\nint main() { Url u; std::cout << u.host(\"example.com\").path(\"docs\").str(); }\n",
        "example.com/docs",
        "به‌جای الگوهای سنگین، سادگی و تست‌پذیری را ملاک قرار دهید.",
        "cpp");

    add(1327,
        "Adapter Pattern",
        "در این درس «Adapter Pattern» را بررسی می‌کنیم؛ اصول طراحی و الگوهای معماری، کد C++ را قابل‌فهم و قابل‌نگهداری می‌کنند.",
        ["Adapter Pattern: اصول SOLID، ترکیب بر وراثت، RAII، PImpl و الگوهای سازنده/کارخانه/ناظر/استراتژی رایج‌اند.", "Adapter Pattern: معماری لایه‌ای، شش‌ضلعی و تمیز مرز مسئولیت‌ها را مشخص می‌کنند.", "کاربرد عملی: الگو را فقط وقتی به کار ببرید که پیچیدگی را واقعاً کاهش دهد."],
        "#include <iostream>\n\nclass Legacy { public: int oldValue() const { return 9; } };\nclass Adapter { public: Adapter(Legacy& l) : legacy(l) {} int value() const { return legacy.oldValue(); } private: Legacy& legacy; };\nint main() { Legacy l; Adapter a(l); std::cout << a.value(); }\n",
        "9",
        "به‌جای الگوهای سنگین، سادگی و تست‌پذیری را ملاک قرار دهید.",
        "cpp");

    add(1328,
        "Decorator Pattern",
        "در این درس «Decorator Pattern» را بررسی می‌کنیم؛ اصول طراحی و الگوهای معماری، کد C++ را قابل‌فهم و قابل‌نگهداری می‌کنند.",
        ["Decorator Pattern: اصول SOLID، ترکیب بر وراثت، RAII، PImpl و الگوهای سازنده/کارخانه/ناظر/استراتژی رایج‌اند.", "Decorator Pattern: معماری لایه‌ای، شش‌ضلعی و تمیز مرز مسئولیت‌ها را مشخص می‌کنند.", "کاربرد عملی: الگو را فقط وقتی به کار ببرید که پیچیدگی را واقعاً کاهش دهد."],
        "#include <string>\n#include <utility>\n#include <iostream>\n\n#include <memory>\nstruct Text { virtual std::string get() const = 0; virtual ~Text() = default; };\nstruct Plain : Text { std::string get() const override { return \"hello\"; } };\nstruct Bold : Text { std::unique_ptr<Text> inner; explicit Bold(std::unique_ptr<Text> t) : inner(std::move(t)) {} std::string get() const override { return \"*\" + inner->get() + \"*\"; } };\nint main() { std::cout << Bold(std::make_unique<Plain>()).get(); }\n",
        "*hello*",
        "به‌جای الگوهای سنگین، سادگی و تست‌پذیری را ملاک قرار دهید.",
        "cpp");

    add(1329,
        "Facade Pattern",
        "در این درس «Facade Pattern» را بررسی می‌کنیم؛ اصول طراحی و الگوهای معماری، کد C++ را قابل‌فهم و قابل‌نگهداری می‌کنند.",
        ["Facade Pattern: اصول SOLID، ترکیب بر وراثت، RAII، PImpl و الگوهای سازنده/کارخانه/ناظر/استراتژی رایج‌اند.", "Facade Pattern: معماری لایه‌ای، شش‌ضلعی و تمیز مرز مسئولیت‌ها را مشخص می‌کنند.", "کاربرد عملی: الگو را فقط وقتی به کار ببرید که پیچیدگی را واقعاً کاهش دهد."],
        "#include <iostream>\n\nclass Cpu { public: void start() { std::cout << \"cpu \"; } };\nclass Memory { public: void load() { std::cout << \"memory\"; } };\nclass Computer { public: void boot() { cpu.start(); memory.load(); } private: Cpu cpu; Memory memory; };\nint main() { Computer c; c.boot(); }\n",
        "cpu memory",
        "به‌جای الگوهای سنگین، سادگی و تست‌پذیری را ملاک قرار دهید.",
        "cpp");

    add(1330,
        "Proxy Pattern",
        "در این درس «Proxy Pattern» را بررسی می‌کنیم؛ اصول طراحی و الگوهای معماری، کد C++ را قابل‌فهم و قابل‌نگهداری می‌کنند.",
        ["Proxy Pattern: اصول SOLID، ترکیب بر وراثت، RAII، PImpl و الگوهای سازنده/کارخانه/ناظر/استراتژی رایج‌اند.", "Proxy Pattern: معماری لایه‌ای، شش‌ضلعی و تمیز مرز مسئولیت‌ها را مشخص می‌کنند.", "کاربرد عملی: الگو را فقط وقتی به کار ببرید که پیچیدگی را واقعاً کاهش دهد."],
        "#include <string>\n#include <iostream>\n\nclass Service { public: virtual std::string fetch() const = 0; virtual ~Service() = default; };\nclass RealService : public Service { public: std::string fetch() const override { return \"data\"; } };\nclass Proxy : public Service { public: std::string fetch() const override { return cached ? cached : (cached = real.fetch()); } private: RealService real; mutable std::string cached; };\nint main() { Proxy p; std::cout << p.fetch() << p.fetch(); }\n",
        "datadata",
        "به‌جای الگوهای سنگین، سادگی و تست‌پذیری را ملاک قرار دهید.",
        "cpp");

    add(1331,
        "Observer Pattern",
        "در این درس «Observer Pattern» را بررسی می‌کنیم؛ اصول طراحی و الگوهای معماری، کد C++ را قابل‌فهم و قابل‌نگهداری می‌کنند.",
        ["Observer Pattern: اصول SOLID، ترکیب بر وراثت، RAII، PImpl و الگوهای سازنده/کارخانه/ناظر/استراتژی رایج‌اند.", "Observer Pattern: معماری لایه‌ای، شش‌ضلعی و تمیز مرز مسئولیت‌ها را مشخص می‌کنند.", "کاربرد عملی: الگو را فقط وقتی به کار ببرید که پیچیدگی را واقعاً کاهش دهد."],
        "#include <iostream>\n\n#include <vector>\n#include <functional>\nclass Subject { public: void subscribe(std::function<void(int)> fn) { listeners.push_back(fn); } void emit(int v) { for (auto& l : listeners) l(v); } private: std::vector<std::function<void(int)>> listeners; };\nint main() { Subject s; s.subscribe([](int v) { std::cout << v; }); s.emit(5); }\n",
        "5",
        "به‌جای الگوهای سنگین، سادگی و تست‌پذیری را ملاک قرار دهید.",
        "cpp");

    add(1332,
        "Strategy Pattern",
        "در این درس «Strategy Pattern» را بررسی می‌کنیم؛ اصول طراحی و الگوهای معماری، کد C++ را قابل‌فهم و قابل‌نگهداری می‌کنند.",
        ["Strategy Pattern: اصول SOLID، ترکیب بر وراثت، RAII، PImpl و الگوهای سازنده/کارخانه/ناظر/استراتژی رایج‌اند.", "Strategy Pattern: معماری لایه‌ای، شش‌ضلعی و تمیز مرز مسئولیت‌ها را مشخص می‌کنند.", "کاربرد عملی: الگو را فقط وقتی به کار ببرید که پیچیدگی را واقعاً کاهش دهد."],
        "#include <utility>\n#include <iostream>\n\n#include <memory>\nstruct Strategy { virtual int apply(int a, int b) const = 0; virtual ~Strategy() = default; };\nstruct Add : Strategy { int apply(int a, int b) const override { return a + b; } };\nclass Calculator { public: explicit Calculator(std::unique_ptr<Strategy> s) : strategy(std::move(s)) {} int run(int a, int b) const { return strategy->apply(a, b); } private: std::unique_ptr<Strategy> strategy; };\nint main() { Calculator c(std::make_unique<Add>()); std::cout << c.run(3, 4); }\n",
        "7",
        "به‌جای الگوهای سنگین، سادگی و تست‌پذیری را ملاک قرار دهید.",
        "cpp");

    add(1333,
        "Command Pattern",
        "در این درس «Command Pattern» را بررسی می‌کنیم؛ اصول طراحی و الگوهای معماری، کد C++ را قابل‌فهم و قابل‌نگهداری می‌کنند.",
        ["Command Pattern: اصول SOLID، ترکیب بر وراثت، RAII، PImpl و الگوهای سازنده/کارخانه/ناظر/استراتژی رایج‌اند.", "Command Pattern: معماری لایه‌ای، شش‌ضلعی و تمیز مرز مسئولیت‌ها را مشخص می‌کنند.", "کاربرد عملی: الگو را فقط وقتی به کار ببرید که پیچیدگی را واقعاً کاهش دهد."],
        "#include <iostream>\n\n#include <memory>\n#include <vector>\nstruct Command { virtual void execute() = 0; virtual ~Command() = default; };\nstruct Print : Command { int v; explicit Print(int v) : v(v) {} void execute() override { std::cout << v; } };\nint main() { std::vector<std::unique_ptr<Command>> q; q.push_back(std::make_unique<Print>(6)); for (auto& c : q) c->execute(); }\n",
        "6",
        "به‌جای الگوهای سنگین، سادگی و تست‌پذیری را ملاک قرار دهید.",
        "cpp");

    add(1334,
        "Visitor Pattern",
        "در این درس «Visitor Pattern» را بررسی می‌کنیم؛ اصول طراحی و الگوهای معماری، کد C++ را قابل‌فهم و قابل‌نگهداری می‌کنند.",
        ["Visitor Pattern: اصول SOLID، ترکیب بر وراثت، RAII، PImpl و الگوهای سازنده/کارخانه/ناظر/استراتژی رایج‌اند.", "Visitor Pattern: معماری لایه‌ای، شش‌ضلعی و تمیز مرز مسئولیت‌ها را مشخص می‌کنند.", "کاربرد عملی: الگو را فقط وقتی به کار ببرید که پیچیدگی را واقعاً کاهش دهد."],
        "#include <iostream>\n\nstruct Circle; struct Square; struct Visitor { virtual void visit(Circle&) = 0; virtual void visit(Square&) = 0; virtual ~Visitor() = default; };\nstruct Shape { virtual void accept(Visitor& v) = 0; virtual ~Shape() = default; };\nstruct Circle : Shape { int r = 2; void accept(Visitor& v) override { v.visit(*this); } };\nstruct Square : Shape { int side = 3; void accept(Visitor& v) override { v.visit(*this); } };\nstruct Area : Visitor { void visit(Circle& c) override { std::cout << c.r * c.r << \" \"; } void visit(Square& s) override { std::cout << s.side * s.side; } };\nint main() { Circle c; Square s; Area a; c.accept(a); s.accept(a); }\n",
        "4 9",
        "به‌جای الگوهای سنگین، سادگی و تست‌پذیری را ملاک قرار دهید.",
        "cpp");

    add(1335,
        "Template Method Pattern",
        "در این درس «Template Method Pattern» را بررسی می‌کنیم؛ اصول طراحی و الگوهای معماری، کد C++ را قابل‌فهم و قابل‌نگهداری می‌کنند.",
        ["Template Method Pattern: اصول SOLID، ترکیب بر وراثت، RAII، PImpl و الگوهای سازنده/کارخانه/ناظر/استراتژی رایج‌اند.", "Template Method Pattern: معماری لایه‌ای، شش‌ضلعی و تمیز مرز مسئولیت‌ها را مشخص می‌کنند.", "کاربرد عملی: الگو را فقط وقتی به کار ببرید که پیچیدگی را واقعاً کاهش دهد."],
        "#include <iostream>\n\nclass Workflow { public: void run() { first(); second(); } protected: void first() { std::cout << \"step1 \"; } virtual void second() = 0; };\nclass MyFlow : public Workflow { void second() override { std::cout << \"step2\"; } };\nint main() { MyFlow f; f.run(); }\n",
        "step1 step2",
        "به‌جای الگوهای سنگین، سادگی و تست‌پذیری را ملاک قرار دهید.",
        "cpp");

    add(1336,
        "Dependency Injection",
        "در این درس «Dependency Injection» را بررسی می‌کنیم؛ اصول طراحی و الگوهای معماری، کد C++ را قابل‌فهم و قابل‌نگهداری می‌کنند.",
        ["Dependency Injection: اصول SOLID، ترکیب بر وراثت، RAII، PImpl و الگوهای سازنده/کارخانه/ناظر/استراتژی رایج‌اند.", "Dependency Injection: معماری لایه‌ای، شش‌ضلعی و تمیز مرز مسئولیت‌ها را مشخص می‌کنند.", "کاربرد عملی: الگو را فقط وقتی به کار ببرید که پیچیدگی را واقعاً کاهش دهد."],
        "#include <iostream>\n\nclass Logger { public: void log() const { std::cout << \"logged\"; } };\nclass App { public: explicit App(const Logger& l) : logger(l) {} void run() const { logger.log(); } private: const Logger& logger; };\nint main() { Logger l; App a(l); a.run(); }\n",
        "logged",
        "به‌جای الگوهای سنگین، سادگی و تست‌پذیری را ملاک قرار دهید.",
        "cpp");

    add(1337,
        "Layered Architecture",
        "در این درس «Layered Architecture» را بررسی می‌کنیم؛ اصول طراحی و الگوهای معماری، کد C++ را قابل‌فهم و قابل‌نگهداری می‌کنند.",
        ["Layered Architecture: اصول SOLID، ترکیب بر وراثت، RAII، PImpl و الگوهای سازنده/کارخانه/ناظر/استراتژی رایج‌اند.", "Layered Architecture: معماری لایه‌ای، شش‌ضلعی و تمیز مرز مسئولیت‌ها را مشخص می‌کنند.", "کاربرد عملی: الگو را فقط وقتی به کار ببرید که پیچیدگی را واقعاً کاهش دهد."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Layered architecture separates presentation, application, domain, and infrastructure.\";\n}\n",
        "Layered architecture separates presentation, application, domain, and infrastructure.",
        "به‌جای الگوهای سنگین، سادگی و تست‌پذیری را ملاک قرار دهید.",
        "cpp");

    add(1338,
        "Hexagonal Architecture",
        "در این درس «Hexagonal Architecture» را بررسی می‌کنیم؛ اصول طراحی و الگوهای معماری، کد C++ را قابل‌فهم و قابل‌نگهداری می‌کنند.",
        ["Hexagonal Architecture: اصول SOLID، ترکیب بر وراثت، RAII، PImpl و الگوهای سازنده/کارخانه/ناظر/استراتژی رایج‌اند.", "Hexagonal Architecture: معماری لایه‌ای، شش‌ضلعی و تمیز مرز مسئولیت‌ها را مشخص می‌کنند.", "کاربرد عملی: الگو را فقط وقتی به کار ببرید که پیچیدگی را واقعاً کاهش دهد."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Hexagonal architecture keeps domain logic isolated behind ports and adapters.\";\n}\n",
        "Hexagonal architecture keeps domain logic isolated behind ports and adapters.",
        "به‌جای الگوهای سنگین، سادگی و تست‌پذیری را ملاک قرار دهید.",
        "cpp");

    add(1339,
        "Clean Architecture",
        "در این درس «Clean Architecture» را بررسی می‌کنیم؛ اصول طراحی و الگوهای معماری، کد C++ را قابل‌فهم و قابل‌نگهداری می‌کنند.",
        ["Clean Architecture: اصول SOLID، ترکیب بر وراثت، RAII، PImpl و الگوهای سازنده/کارخانه/ناظر/استراتژی رایج‌اند.", "Clean Architecture: معماری لایه‌ای، شش‌ضلعی و تمیز مرز مسئولیت‌ها را مشخص می‌کنند.", "کاربرد عملی: الگو را فقط وقتی به کار ببرید که پیچیدگی را واقعاً کاهش دهد."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Clean architecture points dependencies inward toward business rules.\";\n}\n",
        "Clean architecture points dependencies inward toward business rules.",
        "به‌جای الگوهای سنگین، سادگی و تست‌پذیری را ملاک قرار دهید.",
        "cpp");

    add(1340,
        "Domain-Driven Design Basics",
        "در این درس «Domain-Driven Design Basics» را بررسی می‌کنیم؛ اصول طراحی و الگوهای معماری، کد C++ را قابل‌فهم و قابل‌نگهداری می‌کنند.",
        ["Domain-Driven Design Basics: اصول SOLID، ترکیب بر وراثت، RAII، PImpl و الگوهای سازنده/کارخانه/ناظر/استراتژی رایج‌اند.", "Domain-Driven Design Basics: معماری لایه‌ای، شش‌ضلعی و تمیز مرز مسئولیت‌ها را مشخص می‌کنند.", "کاربرد عملی: الگو را فقط وقتی به کار ببرید که پیچیدگی را واقعاً کاهش دهد."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"DDD models entities, value objects, aggregates, and ubiquitous language around the domain.\";\n}\n",
        "DDD models entities, value objects, aggregates, and ubiquitous language around the domain.",
        "به‌جای الگوهای سنگین، سادگی و تست‌پذیری را ملاک قرار دهید.",
        "cpp");

    add(1341,
        "Refactoring and Maintainable C++",
        "در این درس «Refactoring and Maintainable C++» را بررسی می‌کنیم؛ اصول طراحی و الگوهای معماری، کد C++ را قابل‌فهم و قابل‌نگهداری می‌کنند.",
        ["Refactoring and Maintainable C++: اصول SOLID، ترکیب بر وراثت، RAII، PImpl و الگوهای سازنده/کارخانه/ناظر/استراتژی رایج‌اند.", "Refactoring and Maintainable C++: معماری لایه‌ای، شش‌ضلعی و تمیز مرز مسئولیت‌ها را مشخص می‌کنند.", "کاربرد عملی: الگو را فقط وقتی به کار ببرید که پیچیدگی را واقعاً کاهش دهد."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Refactor in small steps with tests, clear names, and minimal duplication.\";\n}\n",
        "Refactor in small steps with tests, clear names, and minimal duplication.",
        "به‌جای الگوهای سنگین، سادگی و تست‌پذیری را ملاک قرار دهید.",
        "cpp");

})();
