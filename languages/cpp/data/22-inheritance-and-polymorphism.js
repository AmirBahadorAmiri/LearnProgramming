(function () {
    const add = cppGroup("22. Inheritance and Polymorphism");

    add(558,
        "Introduction to Inheritance",
        "در این درس «Introduction to Inheritance» را بررسی می‌کنیم؛ وراثت و چندریختی رفتار مشترک و جایگزینی پویا را فراهم می‌کنند.",
        ["Introduction to Inheritance: وراثت عمومی رابطهٔ is-a می‌سازد و virtual/override امکان بازنویسی را می‌دهد.", "Introduction to Inheritance: کلاس‌های انتزاعی، dynamic_cast و virtual inheritance جنبه‌های پیشرفته‌تر هستند.", "کاربرد عملی: ترکیب را بر وراثت ترجیح دهید و از برش شیء (object slicing) پرهیز کنید."],
        "#include <iostream>\n\nstruct Animal { void speak() { std::cout << \"animal\"; } };\nstruct Dog : Animal { };\nint main() { Dog d; d.speak(); }\n",
        "animal",
        "همواره سازندهٔ تخریب کلاس پایهٔ چندریختی را virtual کنید.",
        "cpp");

    add(559,
        "Base Classes",
        "در این درس «Base Classes» را بررسی می‌کنیم؛ وراثت و چندریختی رفتار مشترک و جایگزینی پویا را فراهم می‌کنند.",
        ["Base Classes: وراثت عمومی رابطهٔ is-a می‌سازد و virtual/override امکان بازنویسی را می‌دهد.", "Base Classes: کلاس‌های انتزاعی، dynamic_cast و virtual inheritance جنبه‌های پیشرفته‌تر هستند.", "کاربرد عملی: ترکیب را بر وراثت ترجیح دهید و از برش شیء (object slicing) پرهیز کنید."],
        "#include <iostream>\n\nclass Base { public: int value = 5; };\nclass Derived : public Base { public: int read() const { return value; } };\nint main() { Derived d; std::cout << d.read(); }\n",
        "5",
        "همواره سازندهٔ تخریب کلاس پایهٔ چندریختی را virtual کنید.",
        "cpp");

    add(560,
        "Derived Classes",
        "در این درس «Derived Classes» را بررسی می‌کنیم؛ وراثت و چندریختی رفتار مشترک و جایگزینی پویا را فراهم می‌کنند.",
        ["Derived Classes: وراثت عمومی رابطهٔ is-a می‌سازد و virtual/override امکان بازنویسی را می‌دهد.", "Derived Classes: کلاس‌های انتزاعی، dynamic_cast و virtual inheritance جنبه‌های پیشرفته‌تر هستند.", "کاربرد عملی: ترکیب را بر وراثت ترجیح دهید و از برش شیء (object slicing) پرهیز کنید."],
        "#include <iostream>\n\nclass Base { public: int a = 2; };\nclass Derived : public Base { public: int b = 3; };\nint main() { Derived d; std::cout << d.a + d.b; }\n",
        "5",
        "همواره سازندهٔ تخریب کلاس پایهٔ چندریختی را virtual کنید.",
        "cpp");

    add(561,
        "Single Inheritance",
        "در این درس «Single Inheritance» را بررسی می‌کنیم؛ وراثت و چندریختی رفتار مشترک و جایگزینی پویا را فراهم می‌کنند.",
        ["Single Inheritance: وراثت عمومی رابطهٔ is-a می‌سازد و virtual/override امکان بازنویسی را می‌دهد.", "Single Inheritance: کلاس‌های انتزاعی، dynamic_cast و virtual inheritance جنبه‌های پیشرفته‌تر هستند.", "کاربرد عملی: ترکیب را بر وراثت ترجیح دهید و از برش شیء (object slicing) پرهیز کنید."],
        "#include <iostream>\n\nstruct A { int x = 1; };\nstruct B : A { int y = 2; };\nint main() { B b; std::cout << b.x + b.y; }\n",
        "3",
        "همواره سازندهٔ تخریب کلاس پایهٔ چندریختی را virtual کنید.",
        "cpp");

    add(562,
        "Multilevel Inheritance",
        "در این درس «Multilevel Inheritance» را بررسی می‌کنیم؛ وراثت و چندریختی رفتار مشترک و جایگزینی پویا را فراهم می‌کنند.",
        ["Multilevel Inheritance: وراثت عمومی رابطهٔ is-a می‌سازد و virtual/override امکان بازنویسی را می‌دهد.", "Multilevel Inheritance: کلاس‌های انتزاعی، dynamic_cast و virtual inheritance جنبه‌های پیشرفته‌تر هستند.", "کاربرد عملی: ترکیب را بر وراثت ترجیح دهید و از برش شیء (object slicing) پرهیز کنید."],
        "#include <iostream>\n\nstruct A { int a = 1; };\nstruct B : A { int b = 2; };\nstruct C : B { int c = 3; };\nint main() { C c; std::cout << c.a + c.b + c.c; }\n",
        "6",
        "همواره سازندهٔ تخریب کلاس پایهٔ چندریختی را virtual کنید.",
        "cpp");

    add(563,
        "Multiple Inheritance",
        "در این درس «Multiple Inheritance» را بررسی می‌کنیم؛ وراثت و چندریختی رفتار مشترک و جایگزینی پویا را فراهم می‌کنند.",
        ["Multiple Inheritance: وراثت عمومی رابطهٔ is-a می‌سازد و virtual/override امکان بازنویسی را می‌دهد.", "Multiple Inheritance: کلاس‌های انتزاعی، dynamic_cast و virtual inheritance جنبه‌های پیشرفته‌تر هستند.", "کاربرد عملی: ترکیب را بر وراثت ترجیح دهید و از برش شیء (object slicing) پرهیز کنید."],
        "#include <iostream>\n\nstruct A { int a = 1; };\nstruct B { int b = 2; };\nstruct C : A, B { int sum() const { return a + b; } };\nint main() { C c; std::cout << c.sum(); }\n",
        "3",
        "همواره سازندهٔ تخریب کلاس پایهٔ چندریختی را virtual کنید.",
        "cpp");

    add(564,
        "Hierarchical Inheritance",
        "در این درس «Hierarchical Inheritance» را بررسی می‌کنیم؛ وراثت و چندریختی رفتار مشترک و جایگزینی پویا را فراهم می‌کنند.",
        ["Hierarchical Inheritance: وراثت عمومی رابطهٔ is-a می‌سازد و virtual/override امکان بازنویسی را می‌دهد.", "Hierarchical Inheritance: کلاس‌های انتزاعی، dynamic_cast و virtual inheritance جنبه‌های پیشرفته‌تر هستند.", "کاربرد عملی: ترکیب را بر وراثت ترجیح دهید و از برش شیء (object slicing) پرهیز کنید."],
        "#include <iostream>\n\nstruct Animal { int legs = 4; };\nstruct Dog : Animal { void bark() { std::cout << \"woof \"; } };\nstruct Cat : Animal { void meow() { std::cout << \"meow\"; } };\nint main() { Dog d; d.bark(); Cat c; c.meow(); }\n",
        "woof meow",
        "همواره سازندهٔ تخریب کلاس پایهٔ چندریختی را virtual کنید.",
        "cpp");

    add(565,
        "Hybrid Inheritance",
        "در این درس «Hybrid Inheritance» را بررسی می‌کنیم؛ وراثت و چندریختی رفتار مشترک و جایگزینی پویا را فراهم می‌کنند.",
        ["Hybrid Inheritance: وراثت عمومی رابطهٔ is-a می‌سازد و virtual/override امکان بازنویسی را می‌دهد.", "Hybrid Inheritance: کلاس‌های انتزاعی، dynamic_cast و virtual inheritance جنبه‌های پیشرفته‌تر هستند.", "کاربرد عملی: ترکیب را بر وراثت ترجیح دهید و از برش شیء (object slicing) پرهیز کنید."],
        "#include <iostream>\n\nstruct Base { int value = 2; };\nstruct Left : virtual Base { };\nstruct Right : virtual Base { };\nstruct Final : Left, Right { };\nint main() { Final f; std::cout << f.value; }\n",
        "2",
        "همواره سازندهٔ تخریب کلاس پایهٔ چندریختی را virtual کنید.",
        "cpp");

    add(566,
        "Access Modes in Inheritance",
        "در این درس «Access Modes in Inheritance» را بررسی می‌کنیم؛ وراثت و چندریختی رفتار مشترک و جایگزینی پویا را فراهم می‌کنند.",
        ["Access Modes in Inheritance: وراثت عمومی رابطهٔ is-a می‌سازد و virtual/override امکان بازنویسی را می‌دهد.", "Access Modes in Inheritance: کلاس‌های انتزاعی، dynamic_cast و virtual inheritance جنبه‌های پیشرفته‌تر هستند.", "کاربرد عملی: ترکیب را بر وراثت ترجیح دهید و از برش شیء (object slicing) پرهیز کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"public, protected, and private inheritance change access in derived classes.\";\n}\n",
        "public, protected, and private inheritance change access in derived classes.",
        "همواره سازندهٔ تخریب کلاس پایهٔ چندریختی را virtual کنید.",
        "cpp");

    add(567,
        "public Inheritance",
        "در این درس «public Inheritance» را بررسی می‌کنیم؛ وراثت و چندریختی رفتار مشترک و جایگزینی پویا را فراهم می‌کنند.",
        ["public Inheritance: وراثت عمومی رابطهٔ is-a می‌سازد و virtual/override امکان بازنویسی را می‌دهد.", "public Inheritance: کلاس‌های انتزاعی، dynamic_cast و virtual inheritance جنبه‌های پیشرفته‌تر هستند.", "کاربرد عملی: ترکیب را بر وراثت ترجیح دهید و از برش شیء (object slicing) پرهیز کنید."],
        "#include <iostream>\n\nstruct Base { public: int value = 3; };\nstruct Derived : public Base { };\nint main() { Derived d; std::cout << d.value; }\n",
        "3",
        "همواره سازندهٔ تخریب کلاس پایهٔ چندریختی را virtual کنید.",
        "cpp");

    add(568,
        "protected Inheritance",
        "در این درس «protected Inheritance» را بررسی می‌کنیم؛ وراثت و چندریختی رفتار مشترک و جایگزینی پویا را فراهم می‌کنند.",
        ["protected Inheritance: وراثت عمومی رابطهٔ is-a می‌سازد و virtual/override امکان بازنویسی را می‌دهد.", "protected Inheritance: کلاس‌های انتزاعی، dynamic_cast و virtual inheritance جنبه‌های پیشرفته‌تر هستند.", "کاربرد عملی: ترکیب را بر وراثت ترجیح دهید و از برش شیء (object slicing) پرهیز کنید."],
        "#include <iostream>\n\nstruct Base { protected: int value = 4; };\nstruct Derived : protected Base { public: int get() const { return value; } };\nint main() { Derived d; std::cout << d.get(); }\n",
        "4",
        "همواره سازندهٔ تخریب کلاس پایهٔ چندریختی را virtual کنید.",
        "cpp");

    add(569,
        "private Inheritance",
        "در این درس «private Inheritance» را بررسی می‌کنیم؛ وراثت و چندریختی رفتار مشترک و جایگزینی پویا را فراهم می‌کنند.",
        ["private Inheritance: وراثت عمومی رابطهٔ is-a می‌سازد و virtual/override امکان بازنویسی را می‌دهد.", "private Inheritance: کلاس‌های انتزاعی، dynamic_cast و virtual inheritance جنبه‌های پیشرفته‌تر هستند.", "کاربرد عملی: ترکیب را بر وراثت ترجیح دهید و از برش شیء (object slicing) پرهیز کنید."],
        "#include <iostream>\n\nstruct Base { protected: int value = 5; };\nstruct Derived : private Base { public: int get() const { return value; } };\nint main() { Derived d; std::cout << d.get(); }\n",
        "5",
        "همواره سازندهٔ تخریب کلاس پایهٔ چندریختی را virtual کنید.",
        "cpp");

    add(570,
        "Base Class Constructors",
        "در این درس «Base Class Constructors» را بررسی می‌کنیم؛ وراثت و چندریختی رفتار مشترک و جایگزینی پویا را فراهم می‌کنند.",
        ["Base Class Constructors: وراثت عمومی رابطهٔ is-a می‌سازد و virtual/override امکان بازنویسی را می‌دهد.", "Base Class Constructors: کلاس‌های انتزاعی، dynamic_cast و virtual inheritance جنبه‌های پیشرفته‌تر هستند.", "کاربرد عملی: ترکیب را بر وراثت ترجیح دهید و از برش شیء (object slicing) پرهیز کنید."],
        "#include <iostream>\n\nclass Base { public: Base(int v) : value(v) {} int get() const { return value; } private: int value; };\nclass Derived : public Base { public: Derived(int v) : Base(v) {} };\nint main() { Derived d(7); std::cout << d.get(); }\n",
        "7",
        "همواره سازندهٔ تخریب کلاس پایهٔ چندریختی را virtual کنید.",
        "cpp");

    add(571,
        "Derived Class Constructors",
        "در این درس «Derived Class Constructors» را بررسی می‌کنیم؛ وراثت و چندریختی رفتار مشترک و جایگزینی پویا را فراهم می‌کنند.",
        ["Derived Class Constructors: وراثت عمومی رابطهٔ is-a می‌سازد و virtual/override امکان بازنویسی را می‌دهد.", "Derived Class Constructors: کلاس‌های انتزاعی، dynamic_cast و virtual inheritance جنبه‌های پیشرفته‌تر هستند.", "کاربرد عملی: ترکیب را بر وراثت ترجیح دهید و از برش شیء (object slicing) پرهیز کنید."],
        "#include <iostream>\n\nclass Base { public: Base(int v) : value(v) {} int value; };\nclass Derived : public Base { public: Derived(int v, int extra) : Base(v), extra(extra) {} int extra; };\nint main() { Derived d(3, 4); std::cout << d.value + d.extra; }\n",
        "7",
        "همواره سازندهٔ تخریب کلاس پایهٔ چندریختی را virtual کنید.",
        "cpp");

    add(572,
        "base Class Initialization Concepts",
        "در این درس «base Class Initialization Concepts» را بررسی می‌کنیم؛ وراثت و چندریختی رفتار مشترک و جایگزینی پویا را فراهم می‌کنند.",
        ["base Class Initialization Concepts: وراثت عمومی رابطهٔ is-a می‌سازد و virtual/override امکان بازنویسی را می‌دهد.", "base Class Initialization Concepts: کلاس‌های انتزاعی، dynamic_cast و virtual inheritance جنبه‌های پیشرفته‌تر هستند.", "کاربرد عملی: ترکیب را بر وراثت ترجیح دهید و از برش شیء (object slicing) پرهیز کنید."],
        "#include <iostream>\n\nclass Base { public: Base(int v) : value(v) {} int value; };\nclass Derived : public Base { public: Derived() : Base(9) {} };\nint main() { Derived d; std::cout << d.value; }\n",
        "9",
        "همواره سازندهٔ تخریب کلاس پایهٔ چندریختی را virtual کنید.",
        "cpp");

    add(573,
        "Method Overriding",
        "در این درس «Method Overriding» را بررسی می‌کنیم؛ وراثت و چندریختی رفتار مشترک و جایگزینی پویا را فراهم می‌کنند.",
        ["Method Overriding: وراثت عمومی رابطهٔ is-a می‌سازد و virtual/override امکان بازنویسی را می‌دهد.", "Method Overriding: کلاس‌های انتزاعی، dynamic_cast و virtual inheritance جنبه‌های پیشرفته‌تر هستند.", "کاربرد عملی: ترکیب را بر وراثت ترجیح دهید و از برش شیء (object slicing) پرهیز کنید."],
        "#include <iostream>\n\nstruct Base { virtual void show() const { std::cout << \"base\"; } };\nstruct Derived : Base { void show() const override { std::cout << \"derived\"; } };\nint main() { Derived d; d.show(); }\n",
        "derived",
        "همواره سازندهٔ تخریب کلاس پایهٔ چندریختی را virtual کنید.",
        "cpp");

    add(574,
        "Function Hiding",
        "در این درس «Function Hiding» را بررسی می‌کنیم؛ وراثت و چندریختی رفتار مشترک و جایگزینی پویا را فراهم می‌کنند.",
        ["Function Hiding: وراثت عمومی رابطهٔ is-a می‌سازد و virtual/override امکان بازنویسی را می‌دهد.", "Function Hiding: کلاس‌های انتزاعی، dynamic_cast و virtual inheritance جنبه‌های پیشرفته‌تر هستند.", "کاربرد عملی: ترکیب را بر وراثت ترجیح دهید و از برش شیء (object slicing) پرهیز کنید."],
        "#include <iostream>\n\nstruct Base { void show() { std::cout << \"base\"; } };\nstruct Derived : Base { void show() { std::cout << \"derived\"; } };\nint main() { Derived d; d.show(); }\n",
        "derived",
        "همواره سازندهٔ تخریب کلاس پایهٔ چندریختی را virtual کنید.",
        "cpp");

    add(575,
        "Virtual Functions",
        "در این درس «Virtual Functions» را بررسی می‌کنیم؛ وراثت و چندریختی رفتار مشترک و جایگزینی پویا را فراهم می‌کنند.",
        ["Virtual Functions: وراثت عمومی رابطهٔ is-a می‌سازد و virtual/override امکان بازنویسی را می‌دهد.", "Virtual Functions: کلاس‌های انتزاعی، dynamic_cast و virtual inheritance جنبه‌های پیشرفته‌تر هستند.", "کاربرد عملی: ترکیب را بر وراثت ترجیح دهید و از برش شیء (object slicing) پرهیز کنید."],
        "#include <iostream>\n\nstruct Base { virtual void show() const { std::cout << \"base\"; } };\nstruct Derived : Base { void show() const override { std::cout << \"derived\"; } };\nint main() { Derived d; Base& p = d; p.show(); }\n",
        "derived",
        "همواره سازندهٔ تخریب کلاس پایهٔ چندریختی را virtual کنید.",
        "cpp");

    add(576,
        "Pure Virtual Functions",
        "در این درس «Pure Virtual Functions» را بررسی می‌کنیم؛ وراثت و چندریختی رفتار مشترک و جایگزینی پویا را فراهم می‌کنند.",
        ["Pure Virtual Functions: وراثت عمومی رابطهٔ is-a می‌سازد و virtual/override امکان بازنویسی را می‌دهد.", "Pure Virtual Functions: کلاس‌های انتزاعی، dynamic_cast و virtual inheritance جنبه‌های پیشرفته‌تر هستند.", "کاربرد عملی: ترکیب را بر وراثت ترجیح دهید و از برش شیء (object slicing) پرهیز کنید."],
        "#include <iostream>\n\nstruct Shape { virtual int area() const = 0; };\nstruct Square : Shape { int area() const override { return 16; } };\nint main() { Square s; std::cout << s.area(); }\n",
        "16",
        "همواره سازندهٔ تخریب کلاس پایهٔ چندریختی را virtual کنید.",
        "cpp");

    add(577,
        "Abstract Classes",
        "در این درس «Abstract Classes» را بررسی می‌کنیم؛ وراثت و چندریختی رفتار مشترک و جایگزینی پویا را فراهم می‌کنند.",
        ["Abstract Classes: وراثت عمومی رابطهٔ is-a می‌سازد و virtual/override امکان بازنویسی را می‌دهد.", "Abstract Classes: کلاس‌های انتزاعی، dynamic_cast و virtual inheritance جنبه‌های پیشرفته‌تر هستند.", "کاربرد عملی: ترکیب را بر وراثت ترجیح دهید و از برش شیء (object slicing) پرهیز کنید."],
        "#include <iostream>\n\nstruct Vehicle { virtual void start() const = 0; };\nstruct Car : Vehicle { void start() const override { std::cout << \"car started\"; } };\nint main() { Car c; c.start(); }\n",
        "car started",
        "همواره سازندهٔ تخریب کلاس پایهٔ چندریختی را virtual کنید.",
        "cpp");

    add(578,
        "Virtual Destructors",
        "در این درس «Virtual Destructors» را بررسی می‌کنیم؛ وراثت و چندریختی رفتار مشترک و جایگزینی پویا را فراهم می‌کنند.",
        ["Virtual Destructors: وراثت عمومی رابطهٔ is-a می‌سازد و virtual/override امکان بازنویسی را می‌دهد.", "Virtual Destructors: کلاس‌های انتزاعی، dynamic_cast و virtual inheritance جنبه‌های پیشرفته‌تر هستند.", "کاربرد عملی: ترکیب را بر وراثت ترجیح دهید و از برش شیء (object slicing) پرهیز کنید."],
        "// Focus: Virtual Destructors\n#include <iostream>\n\nstruct Base { virtual ~Base() { std::cout << \"base\"; } };\nstruct Derived : Base { ~Derived() override { std::cout << \"derived\"; } };\nint main() { Base* p = new Derived(); delete p; }\n",
        "derivedbase",
        "همواره سازندهٔ تخریب کلاس پایهٔ چندریختی را virtual کنید.",
        "cpp");

    add(579,
        "Runtime Polymorphism",
        "در این درس «Runtime Polymorphism» را بررسی می‌کنیم؛ وراثت و چندریختی رفتار مشترک و جایگزینی پویا را فراهم می‌کنند.",
        ["Runtime Polymorphism: وراثت عمومی رابطهٔ is-a می‌سازد و virtual/override امکان بازنویسی را می‌دهد.", "Runtime Polymorphism: کلاس‌های انتزاعی، dynamic_cast و virtual inheritance جنبه‌های پیشرفته‌تر هستند.", "کاربرد عملی: ترکیب را بر وراثت ترجیح دهید و از برش شیء (object slicing) پرهیز کنید."],
        "#include <iostream>\n\nstruct Animal { virtual void sound() const { std::cout << \"...\"; } };\nstruct Cat : Animal { void sound() const override { std::cout << \"meow\"; } };\nint main() { Cat c; Animal& a = c; a.sound(); }\n",
        "meow",
        "همواره سازندهٔ تخریب کلاس پایهٔ چندریختی را virtual کنید.",
        "cpp");

    add(580,
        "Dynamic Binding",
        "در این درس «Dynamic Binding» را بررسی می‌کنیم؛ وراثت و چندریختی رفتار مشترک و جایگزینی پویا را فراهم می‌کنند.",
        ["Dynamic Binding: وراثت عمومی رابطهٔ is-a می‌سازد و virtual/override امکان بازنویسی را می‌دهد.", "Dynamic Binding: کلاس‌های انتزاعی، dynamic_cast و virtual inheritance جنبه‌های پیشرفته‌تر هستند.", "کاربرد عملی: ترکیب را بر وراثت ترجیح دهید و از برش شیء (object slicing) پرهیز کنید."],
        "#include <iostream>\n\nstruct Base { virtual int get() const { return 1; } };\nstruct Derived : Base { int get() const override { return 2; } };\nint main() { Derived d; Base& p = d; std::cout << p.get(); }\n",
        "2",
        "همواره سازندهٔ تخریب کلاس پایهٔ چندریختی را virtual کنید.",
        "cpp");

    add(581,
        "Static Binding",
        "در این درس «Static Binding» را بررسی می‌کنیم؛ وراثت و چندریختی رفتار مشترک و جایگزینی پویا را فراهم می‌کنند.",
        ["Static Binding: وراثت عمومی رابطهٔ is-a می‌سازد و virtual/override امکان بازنویسی را می‌دهد.", "Static Binding: کلاس‌های انتزاعی، dynamic_cast و virtual inheritance جنبه‌های پیشرفته‌تر هستند.", "کاربرد عملی: ترکیب را بر وراثت ترجیح دهید و از برش شیء (object slicing) پرهیز کنید."],
        "#include <iostream>\n\nstruct Base { int get() const { return 1; } };\nstruct Derived : Base { int get() const { return 2; } };\nint main() { Base b = Derived(); std::cout << b.get(); }\n",
        "1",
        "همواره سازندهٔ تخریب کلاس پایهٔ چندریختی را virtual کنید.",
        "cpp");

    add(582,
        "Override Specifier",
        "در این درس «Override Specifier» را بررسی می‌کنیم؛ وراثت و چندریختی رفتار مشترک و جایگزینی پویا را فراهم می‌کنند.",
        ["Override Specifier: وراثت عمومی رابطهٔ is-a می‌سازد و virtual/override امکان بازنویسی را می‌دهد.", "Override Specifier: کلاس‌های انتزاعی، dynamic_cast و virtual inheritance جنبه‌های پیشرفته‌تر هستند.", "کاربرد عملی: ترکیب را بر وراثت ترجیح دهید و از برش شیء (object slicing) پرهیز کنید."],
        "#include <iostream>\n\nstruct Base { virtual int value() const { return 1; } };\nstruct Derived : Base { int value() const override { return 5; } };\nint main() { Derived d; std::cout << d.value(); }\n",
        "5",
        "همواره سازندهٔ تخریب کلاس پایهٔ چندریختی را virtual کنید.",
        "cpp");

    add(583,
        "final Specifier",
        "در این درس «final Specifier» را بررسی می‌کنیم؛ وراثت و چندریختی رفتار مشترک و جایگزینی پویا را فراهم می‌کنند.",
        ["final Specifier: وراثت عمومی رابطهٔ is-a می‌سازد و virtual/override امکان بازنویسی را می‌دهد.", "final Specifier: کلاس‌های انتزاعی، dynamic_cast و virtual inheritance جنبه‌های پیشرفته‌تر هستند.", "کاربرد عملی: ترکیب را بر وراثت ترجیح دهید و از برش شیء (object slicing) پرهیز کنید."],
        "#include <iostream>\n\nstruct Base final { int value = 3; };\nint main() { Base b; std::cout << b.value; }\n",
        "3",
        "همواره سازندهٔ تخریب کلاس پایهٔ چندریختی را virtual کنید.",
        "cpp");

    add(584,
        "Virtual Function Tables Concepts",
        "در این درس «Virtual Function Tables Concepts» را بررسی می‌کنیم؛ وراثت و چندریختی رفتار مشترک و جایگزینی پویا را فراهم می‌کنند.",
        ["Virtual Function Tables Concepts: وراثت عمومی رابطهٔ is-a می‌سازد و virtual/override امکان بازنویسی را می‌دهد.", "Virtual Function Tables Concepts: کلاس‌های انتزاعی، dynamic_cast و virtual inheritance جنبه‌های پیشرفته‌تر هستند.", "کاربرد عملی: ترکیب را بر وراثت ترجیح دهید و از برش شیء (object slicing) پرهیز کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Virtual dispatch is typically implemented with a vtable pointer per polymorphic object.\";\n}\n",
        "Virtual dispatch is typically implemented with a vtable pointer per polymorphic object.",
        "همواره سازندهٔ تخریب کلاس پایهٔ چندریختی را virtual کنید.",
        "cpp");

    add(585,
        "Upcasting",
        "در این درس «Upcasting» را بررسی می‌کنیم؛ وراثت و چندریختی رفتار مشترک و جایگزینی پویا را فراهم می‌کنند.",
        ["Upcasting: وراثت عمومی رابطهٔ is-a می‌سازد و virtual/override امکان بازنویسی را می‌دهد.", "Upcasting: کلاس‌های انتزاعی، dynamic_cast و virtual inheritance جنبه‌های پیشرفته‌تر هستند.", "کاربرد عملی: ترکیب را بر وراثت ترجیح دهید و از برش شیء (object slicing) پرهیز کنید."],
        "#include <iostream>\n\nstruct Base { virtual ~Base() = default; };\nstruct Derived : Base { int value = 4; };\nint main() { Derived d; Base& b = d; std::cout << dynamic_cast<Derived&>(b).value; }\n",
        "4",
        "همواره سازندهٔ تخریب کلاس پایهٔ چندریختی را virtual کنید.",
        "cpp");

    add(586,
        "Downcasting",
        "در این درس «Downcasting» را بررسی می‌کنیم؛ وراثت و چندریختی رفتار مشترک و جایگزینی پویا را فراهم می‌کنند.",
        ["Downcasting: وراثت عمومی رابطهٔ is-a می‌سازد و virtual/override امکان بازنویسی را می‌دهد.", "Downcasting: کلاس‌های انتزاعی، dynamic_cast و virtual inheritance جنبه‌های پیشرفته‌تر هستند.", "کاربرد عملی: ترکیب را بر وراثت ترجیح دهید و از برش شیء (object slicing) پرهیز کنید."],
        "#include <iostream>\n\nstruct Base { virtual ~Base() = default; };\nstruct Derived : Base { int value = 6; };\nint main() { Base* b = new Derived(); Derived* d = dynamic_cast<Derived*>(b); std::cout << d->value; delete b; }\n",
        "6",
        "همواره سازندهٔ تخریب کلاس پایهٔ چندریختی را virtual کنید.",
        "cpp");

    add(587,
        "dynamic_cast",
        "در این درس «dynamic_cast» را بررسی می‌کنیم؛ وراثت و چندریختی رفتار مشترک و جایگزینی پویا را فراهم می‌کنند.",
        ["dynamic_cast: وراثت عمومی رابطهٔ is-a می‌سازد و virtual/override امکان بازنویسی را می‌دهد.", "dynamic_cast: کلاس‌های انتزاعی، dynamic_cast و virtual inheritance جنبه‌های پیشرفته‌تر هستند.", "کاربرد عملی: ترکیب را بر وراثت ترجیح دهید و از برش شیء (object slicing) پرهیز کنید."],
        "// Focus: dynamic_cast\n#include <iostream>\n\nstruct Base { virtual ~Base() = default; };\nstruct Derived : Base { int value = 7; };\nint main() { Base* b = new Derived(); auto* d = dynamic_cast<Derived*>(b); std::cout << d->value; delete b; }\n",
        "7",
        "همواره سازندهٔ تخریب کلاس پایهٔ چندریختی را virtual کنید.",
        "cpp");

    add(588,
        "Multiple Inheritance Ambiguity",
        "در این درس «Multiple Inheritance Ambiguity» را بررسی می‌کنیم؛ وراثت و چندریختی رفتار مشترک و جایگزینی پویا را فراهم می‌کنند.",
        ["Multiple Inheritance Ambiguity: وراثت عمومی رابطهٔ is-a می‌سازد و virtual/override امکان بازنویسی را می‌دهد.", "Multiple Inheritance Ambiguity: کلاس‌های انتزاعی، dynamic_cast و virtual inheritance جنبه‌های پیشرفته‌تر هستند.", "کاربرد عملی: ترکیب را بر وراثت ترجیح دهید و از برش شیء (object slicing) پرهیز کنید."],
        "#include <iostream>\n\nstruct A { int value() const { return 1; } };\nstruct B { int value() const { return 2; } };\nstruct C : A, B { };\nint main() { C c; std::cout << c.A::value() << \" \" << c.B::value(); }\n",
        "1 2",
        "همواره سازندهٔ تخریب کلاس پایهٔ چندریختی را virtual کنید.",
        "cpp");

    add(589,
        "Virtual Inheritance",
        "در این درس «Virtual Inheritance» را بررسی می‌کنیم؛ وراثت و چندریختی رفتار مشترک و جایگزینی پویا را فراهم می‌کنند.",
        ["Virtual Inheritance: وراثت عمومی رابطهٔ is-a می‌سازد و virtual/override امکان بازنویسی را می‌دهد.", "Virtual Inheritance: کلاس‌های انتزاعی، dynamic_cast و virtual inheritance جنبه‌های پیشرفته‌تر هستند.", "کاربرد عملی: ترکیب را بر وراثت ترجیح دهید و از برش شیء (object slicing) پرهیز کنید."],
        "#include <iostream>\n\nstruct Base { int value = 8; };\nstruct Left : virtual Base { };\nstruct Right : virtual Base { };\nstruct Join : Left, Right { };\nint main() { Join j; std::cout << j.value; }\n",
        "8",
        "همواره سازندهٔ تخریب کلاس پایهٔ چندریختی را virtual کنید.",
        "cpp");

    add(590,
        "Diamond Problem",
        "در این درس «Diamond Problem» را بررسی می‌کنیم؛ وراثت و چندریختی رفتار مشترک و جایگزینی پویا را فراهم می‌کنند.",
        ["Diamond Problem: وراثت عمومی رابطهٔ is-a می‌سازد و virtual/override امکان بازنویسی را می‌دهد.", "Diamond Problem: کلاس‌های انتزاعی، dynamic_cast و virtual inheritance جنبه‌های پیشرفته‌تر هستند.", "کاربرد عملی: ترکیب را بر وراثت ترجیح دهید و از برش شیء (object slicing) پرهیز کنید."],
        "#include <iostream>\n\nstruct Base { int value = 2; };\nstruct A : virtual Base { };\nstruct B : virtual Base { };\nstruct C : A, B { };\nint main() { C c; std::cout << c.value; }\n",
        "2",
        "همواره سازندهٔ تخریب کلاس پایهٔ چندریختی را virtual کنید.",
        "cpp");

    add(591,
        "Object Slicing",
        "در این درس «Object Slicing» را بررسی می‌کنیم؛ وراثت و چندریختی رفتار مشترک و جایگزینی پویا را فراهم می‌کنند.",
        ["Object Slicing: وراثت عمومی رابطهٔ is-a می‌سازد و virtual/override امکان بازنویسی را می‌دهد.", "Object Slicing: کلاس‌های انتزاعی، dynamic_cast و virtual inheritance جنبه‌های پیشرفته‌تر هستند.", "کاربرد عملی: ترکیب را بر وراثت ترجیح دهید و از برش شیء (object slicing) پرهیز کنید."],
        "#include <iostream>\n\nstruct Base { int value = 1; };\nstruct Derived : Base { Derived() { value = 9; } };\nint main() { Derived d; Base b = d; std::cout << b.value; }\n",
        "9",
        "همواره سازندهٔ تخریب کلاس پایهٔ چندریختی را virtual کنید.",
        "cpp");

    add(592,
        "Interface-Like Classes",
        "در این درس «Interface-Like Classes» را بررسی می‌کنیم؛ وراثت و چندریختی رفتار مشترک و جایگزینی پویا را فراهم می‌کنند.",
        ["Interface-Like Classes: وراثت عمومی رابطهٔ is-a می‌سازد و virtual/override امکان بازنویسی را می‌دهد.", "Interface-Like Classes: کلاس‌های انتزاعی، dynamic_cast و virtual inheritance جنبه‌های پیشرفته‌تر هستند.", "کاربرد عملی: ترکیب را بر وراثت ترجیح دهید و از برش شیء (object slicing) پرهیز کنید."],
        "#include <iostream>\n\nstruct Printable { virtual void print() const = 0; virtual ~Printable() = default; };\nstruct Text : Printable { void print() const override { std::cout << \"text\"; } };\nint main() { Text t; Printable& p = t; p.print(); }\n",
        "text",
        "همواره سازندهٔ تخریب کلاس پایهٔ چندریختی را virtual کنید.",
        "cpp");

    add(593,
        "Inheritance vs Composition",
        "در این درس «Inheritance vs Composition» را بررسی می‌کنیم؛ وراثت و چندریختی رفتار مشترک و جایگزینی پویا را فراهم می‌کنند.",
        ["Inheritance vs Composition: وراثت عمومی رابطهٔ is-a می‌سازد و virtual/override امکان بازنویسی را می‌دهد.", "Inheritance vs Composition: کلاس‌های انتزاعی، dynamic_cast و virtual inheritance جنبه‌های پیشرفته‌تر هستند.", "کاربرد عملی: ترکیب را بر وراثت ترجیح دهید و از برش شیء (object slicing) پرهیز کنید."],
        "#include <iostream>\n\nclass Engine { public: void start() const { std::cout << \"engine\"; } };\nclass Car { public: void start() const { engine.start(); } private: Engine engine; };\nint main() { Car c; c.start(); }\n",
        "engine",
        "همواره سازندهٔ تخریب کلاس پایهٔ چندریختی را virtual کنید.",
        "cpp");

    add(594,
        "Polymorphism Best Practices",
        "در این درس «Polymorphism Best Practices» را بررسی می‌کنیم؛ وراثت و چندریختی رفتار مشترک و جایگزینی پویا را فراهم می‌کنند.",
        ["Polymorphism Best Practices: وراثت عمومی رابطهٔ is-a می‌سازد و virtual/override امکان بازنویسی را می‌دهد.", "Polymorphism Best Practices: کلاس‌های انتزاعی، dynamic_cast و virtual inheritance جنبه‌های پیشرفته‌تر هستند.", "کاربرد عملی: ترکیب را بر وراثت ترجیح دهید و از برش شیء (object slicing) پرهیز کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Use virtual destructors and prefer composition when inheritance adds no is-a relationship.\";\n}\n",
        "Use virtual destructors and prefer composition when inheritance adds no is-a relationship.",
        "همواره سازندهٔ تخریب کلاس پایهٔ چندریختی را virtual کنید.",
        "cpp");

    add(595,
        "Inheritance Best Practices",
        "در این درس «Inheritance Best Practices» را بررسی می‌کنیم؛ وراثت و چندریختی رفتار مشترک و جایگزینی پویا را فراهم می‌کنند.",
        ["Inheritance Best Practices: وراثت عمومی رابطهٔ is-a می‌سازد و virtual/override امکان بازنویسی را می‌دهد.", "Inheritance Best Practices: کلاس‌های انتزاعی، dynamic_cast و virtual inheritance جنبه‌های پیشرفته‌تر هستند.", "کاربرد عملی: ترکیب را بر وراثت ترجیح دهید و از برش شیء (object slicing) پرهیز کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Keep base classes small, stable, and designed for extension.\";\n}\n",
        "Keep base classes small, stable, and designed for extension.",
        "همواره سازندهٔ تخریب کلاس پایهٔ چندریختی را virtual کنید.",
        "cpp");

})();
