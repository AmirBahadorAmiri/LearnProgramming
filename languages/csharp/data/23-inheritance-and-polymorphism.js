(function () {
    const add = csharpGroup("23. Inheritance and Polymorphism");

    add(486,
        "Introduction to Inheritance",
        "در این درس «Introduction to Inheritance» را بررسی می‌کنیم؛ وراثت رفتار مشترک را بازاستفاده می‌کند و چندریختی رفتار را در زمان اجرا انتخاب می‌کند.",
        ["Introduction to Inheritance: virtual و override امکان بازنویسی متد را می‌دهند و abstract قرارداد را تعریف می‌کند.", "Introduction to Inheritance: upcasting ایمن است و downcasting نیاز به بررسی is/as دارد.", "کاربرد عملی: برای رفتارهای جایگزین از interface یا composition نیز استفاده کنید."],
        "using System;\n\nAnimal a = new Dog();\nConsole.WriteLine(a.Sound());\nclass Animal { public virtual string Sound() => \"...\"; }\nclass Dog : Animal { public override string Sound() => \"woof\"; }",
        "woof",
        "از وراثت چندسطحی و سلسله‌مراتب عمیق پرهیز کنید.",
        "csharp");

    add(487,
        "Base Classes",
        "در این درس «Base Classes» را بررسی می‌کنیم؛ وراثت رفتار مشترک را بازاستفاده می‌کند و چندریختی رفتار را در زمان اجرا انتخاب می‌کند.",
        ["Base Classes: virtual و override امکان بازنویسی متد را می‌دهند و abstract قرارداد را تعریف می‌کند.", "Base Classes: upcasting ایمن است و downcasting نیاز به بررسی is/as دارد.", "کاربرد عملی: برای رفتارهای جایگزین از interface یا composition نیز استفاده کنید."],
        "using System;\n\nvar dog = new Dog();\nConsole.WriteLine(dog.Sound());\nclass Animal { public virtual string Sound() => \"animal\"; }\nclass Dog : Animal { }",
        "animal",
        "از وراثت چندسطحی و سلسله‌مراتب عمیق پرهیز کنید.",
        "csharp");

    add(488,
        "Derived Classes",
        "در این درس «Derived Classes» را بررسی می‌کنیم؛ وراثت رفتار مشترک را بازاستفاده می‌کند و چندریختی رفتار را در زمان اجرا انتخاب می‌کند.",
        ["Derived Classes: virtual و override امکان بازنویسی متد را می‌دهند و abstract قرارداد را تعریف می‌کند.", "Derived Classes: upcasting ایمن است و downcasting نیاز به بررسی is/as دارد.", "کاربرد عملی: برای رفتارهای جایگزین از interface یا composition نیز استفاده کنید."],
        "// Focus: Derived Classes\nusing System;\n\nvar dog = new Dog();\nConsole.WriteLine(dog.Sound());\nclass Animal { public virtual string Sound() => \"animal\"; }\nclass Dog : Animal { }",
        "animal",
        "از وراثت چندسطحی و سلسله‌مراتب عمیق پرهیز کنید.",
        "csharp");

    add(489,
        "extends Concepts in C#",
        "در این درس «extends Concepts in C#» را بررسی می‌کنیم؛ وراثت رفتار مشترک را بازاستفاده می‌کند و چندریختی رفتار را در زمان اجرا انتخاب می‌کند.",
        ["extends Concepts in C#: virtual و override امکان بازنویسی متد را می‌دهند و abstract قرارداد را تعریف می‌کند.", "extends Concepts in C#: upcasting ایمن است و downcasting نیاز به بررسی is/as دارد.", "کاربرد عملی: برای رفتارهای جایگزین از interface یا composition نیز استفاده کنید."],
        "// Focus: extends Concepts in C#\nusing System;\n\nvar dog = new Dog();\nConsole.WriteLine(dog.Sound());\nclass Animal { public virtual string Sound() => \"animal\"; }\nclass Dog : Animal { }",
        "animal",
        "از وراثت چندسطحی و سلسله‌مراتب عمیق پرهیز کنید.",
        "csharp");

    add(490,
        "base Keyword",
        "در این درس «base Keyword» را بررسی می‌کنیم؛ وراثت رفتار مشترک را بازاستفاده می‌کند و چندریختی رفتار را در زمان اجرا انتخاب می‌کند.",
        ["base Keyword: virtual و override امکان بازنویسی متد را می‌دهند و abstract قرارداد را تعریف می‌کند.", "base Keyword: upcasting ایمن است و downcasting نیاز به بررسی is/as دارد.", "کاربرد عملی: برای رفتارهای جایگزین از interface یا composition نیز استفاده کنید."],
        "using System;\n\nvar d = new Dog();\nConsole.WriteLine(d.Describe());\nclass Animal { public virtual string Sound() => \"animal\"; }\nclass Dog : Animal { public override string Sound() => \"woof\"; public string Describe() => base.Sound() + \"/\" + Sound(); }",
        "animal/woof",
        "از وراثت چندسطحی و سلسله‌مراتب عمیق پرهیز کنید.",
        "csharp");

    add(491,
        "Method Inheritance",
        "در این درس «Method Inheritance» را بررسی می‌کنیم؛ وراثت رفتار مشترک را بازاستفاده می‌کند و چندریختی رفتار را در زمان اجرا انتخاب می‌کند.",
        ["Method Inheritance: virtual و override امکان بازنویسی متد را می‌دهند و abstract قرارداد را تعریف می‌کند.", "Method Inheritance: upcasting ایمن است و downcasting نیاز به بررسی is/as دارد.", "کاربرد عملی: برای رفتارهای جایگزین از interface یا composition نیز استفاده کنید."],
        "// Focus: Method Inheritance\nusing System;\n\nvar dog = new Dog();\nConsole.WriteLine(dog.Sound());\nclass Animal { public virtual string Sound() => \"animal\"; }\nclass Dog : Animal { }",
        "animal",
        "از وراثت چندسطحی و سلسله‌مراتب عمیق پرهیز کنید.",
        "csharp");

    add(492,
        "Method Overriding",
        "در این درس «Method Overriding» را بررسی می‌کنیم؛ وراثت رفتار مشترک را بازاستفاده می‌کند و چندریختی رفتار را در زمان اجرا انتخاب می‌کند.",
        ["Method Overriding: virtual و override امکان بازنویسی متد را می‌دهند و abstract قرارداد را تعریف می‌کند.", "Method Overriding: upcasting ایمن است و downcasting نیاز به بررسی is/as دارد.", "کاربرد عملی: برای رفتارهای جایگزین از interface یا composition نیز استفاده کنید."],
        "using System;\n\nAnimal a = new Dog();\nConsole.WriteLine(a.Sound());\nclass Animal { public virtual string Sound() => \"animal\"; }\nclass Dog : Animal { public override string Sound() => \"woof\"; }",
        "woof",
        "از وراثت چندسطحی و سلسله‌مراتب عمیق پرهیز کنید.",
        "csharp");

    add(493,
        "virtual Methods",
        "در این درس «virtual Methods» را بررسی می‌کنیم؛ وراثت رفتار مشترک را بازاستفاده می‌کند و چندریختی رفتار را در زمان اجرا انتخاب می‌کند.",
        ["virtual Methods: virtual و override امکان بازنویسی متد را می‌دهند و abstract قرارداد را تعریف می‌کند.", "virtual Methods: upcasting ایمن است و downcasting نیاز به بررسی is/as دارد.", "کاربرد عملی: برای رفتارهای جایگزین از interface یا composition نیز استفاده کنید."],
        "// Focus: virtual Methods\nusing System;\n\nAnimal a = new Dog();\nConsole.WriteLine(a.Sound());\nclass Animal { public virtual string Sound() => \"animal\"; }\nclass Dog : Animal { public override string Sound() => \"woof\"; }",
        "woof",
        "از وراثت چندسطحی و سلسله‌مراتب عمیق پرهیز کنید.",
        "csharp");

    add(494,
        "override Methods",
        "در این درس «override Methods» را بررسی می‌کنیم؛ وراثت رفتار مشترک را بازاستفاده می‌کند و چندریختی رفتار را در زمان اجرا انتخاب می‌کند.",
        ["override Methods: virtual و override امکان بازنویسی متد را می‌دهند و abstract قرارداد را تعریف می‌کند.", "override Methods: upcasting ایمن است و downcasting نیاز به بررسی is/as دارد.", "کاربرد عملی: برای رفتارهای جایگزین از interface یا composition نیز استفاده کنید."],
        "// Focus: override Methods\nusing System;\n\nAnimal a = new Dog();\nConsole.WriteLine(a.Sound());\nclass Animal { public virtual string Sound() => \"animal\"; }\nclass Dog : Animal { public override string Sound() => \"woof\"; }",
        "woof",
        "از وراثت چندسطحی و سلسله‌مراتب عمیق پرهیز کنید.",
        "csharp");

    add(495,
        "abstract Methods",
        "در این درس «abstract Methods» را بررسی می‌کنیم؛ وراثت رفتار مشترک را بازاستفاده می‌کند و چندریختی رفتار را در زمان اجرا انتخاب می‌کند.",
        ["abstract Methods: virtual و override امکان بازنویسی متد را می‌دهند و abstract قرارداد را تعریف می‌کند.", "abstract Methods: upcasting ایمن است و downcasting نیاز به بررسی is/as دارد.", "کاربرد عملی: برای رفتارهای جایگزین از interface یا composition نیز استفاده کنید."],
        "using System;\n\nAnimal a = new Cat();\nConsole.WriteLine(a.Sound());\nabstract class Animal { public abstract string Sound(); }\nclass Cat : Animal { public override string Sound() => \"meow\"; }",
        "meow",
        "از وراثت چندسطحی و سلسله‌مراتب عمیق پرهیز کنید.",
        "csharp");

    add(496,
        "new Modifier",
        "در این درس «new Modifier» را بررسی می‌کنیم؛ وراثت رفتار مشترک را بازاستفاده می‌کند و چندریختی رفتار را در زمان اجرا انتخاب می‌کند.",
        ["new Modifier: virtual و override امکان بازنویسی متد را می‌دهند و abstract قرارداد را تعریف می‌کند.", "new Modifier: upcasting ایمن است و downcasting نیاز به بررسی is/as دارد.", "کاربرد عملی: برای رفتارهای جایگزین از interface یا composition نیز استفاده کنید."],
        "using System;\n\nBase b = new Derived();\nConsole.WriteLine(b.Show());\nclass Base { public string Show() => \"base\"; }\nclass Derived : Base { public new string Show() => \"derived\"; }",
        "base",
        "از وراثت چندسطحی و سلسله‌مراتب عمیق پرهیز کنید.",
        "csharp");

    add(497,
        "Method Hiding",
        "در این درس «Method Hiding» را بررسی می‌کنیم؛ وراثت رفتار مشترک را بازاستفاده می‌کند و چندریختی رفتار را در زمان اجرا انتخاب می‌کند.",
        ["Method Hiding: virtual و override امکان بازنویسی متد را می‌دهند و abstract قرارداد را تعریف می‌کند.", "Method Hiding: upcasting ایمن است و downcasting نیاز به بررسی is/as دارد.", "کاربرد عملی: برای رفتارهای جایگزین از interface یا composition نیز استفاده کنید."],
        "using System;\n\nvar d = new Derived();\nConsole.WriteLine(d.Show());\nclass Base { public string Show() => \"base\"; }\nclass Derived : Base { public new string Show() => \"derived\"; }",
        "derived",
        "از وراثت چندسطحی و سلسله‌مراتب عمیق پرهیز کنید.",
        "csharp");

    add(498,
        "Runtime Polymorphism",
        "در این درس «Runtime Polymorphism» را بررسی می‌کنیم؛ وراثت رفتار مشترک را بازاستفاده می‌کند و چندریختی رفتار را در زمان اجرا انتخاب می‌کند.",
        ["Runtime Polymorphism: virtual و override امکان بازنویسی متد را می‌دهند و abstract قرارداد را تعریف می‌کند.", "Runtime Polymorphism: upcasting ایمن است و downcasting نیاز به بررسی is/as دارد.", "کاربرد عملی: برای رفتارهای جایگزین از interface یا composition نیز استفاده کنید."],
        "// Focus: Runtime Polymorphism\nusing System;\n\nAnimal a = new Dog();\nConsole.WriteLine(a.Sound());\nclass Animal { public virtual string Sound() => \"...\"; }\nclass Dog : Animal { public override string Sound() => \"woof\"; }",
        "woof",
        "از وراثت چندسطحی و سلسله‌مراتب عمیق پرهیز کنید.",
        "csharp");

    add(499,
        "Compile-Time Polymorphism",
        "در این درس «Compile-Time Polymorphism» را بررسی می‌کنیم؛ وراثت رفتار مشترک را بازاستفاده می‌کند و چندریختی رفتار را در زمان اجرا انتخاب می‌کند.",
        ["Compile-Time Polymorphism: virtual و override امکان بازنویسی متد را می‌دهند و abstract قرارداد را تعریف می‌کند.", "Compile-Time Polymorphism: upcasting ایمن است و downcasting نیاز به بررسی is/as دارد.", "کاربرد عملی: برای رفتارهای جایگزین از interface یا composition نیز استفاده کنید."],
        "using System;\n\nvar calc = new Calculator();\nConsole.WriteLine(calc.Add(2, 3) + \" \" + calc.Add(2.5, 3.5));\nclass Calculator { public int Add(int a, int b) => a + b; public double Add(double a, double b) => a + b; }",
        "5 6",
        "از وراثت چندسطحی و سلسله‌مراتب عمیق پرهیز کنید.",
        "csharp");

    add(500,
        "Upcasting",
        "در این درس «Upcasting» را بررسی می‌کنیم؛ وراثت رفتار مشترک را بازاستفاده می‌کند و چندریختی رفتار را در زمان اجرا انتخاب می‌کند.",
        ["Upcasting: virtual و override امکان بازنویسی متد را می‌دهند و abstract قرارداد را تعریف می‌کند.", "Upcasting: upcasting ایمن است و downcasting نیاز به بررسی is/as دارد.", "کاربرد عملی: برای رفتارهای جایگزین از interface یا composition نیز استفاده کنید."],
        "using System;\n\nDog dog = new Dog();\nAnimal animal = dog;\nConsole.WriteLine(animal.GetType().Name);\nclass Animal { }\nclass Dog : Animal { }",
        "Dog",
        "از وراثت چندسطحی و سلسله‌مراتب عمیق پرهیز کنید.",
        "csharp");

    add(501,
        "Downcasting",
        "در این درس «Downcasting» را بررسی می‌کنیم؛ وراثت رفتار مشترک را بازاستفاده می‌کند و چندریختی رفتار را در زمان اجرا انتخاب می‌کند.",
        ["Downcasting: virtual و override امکان بازنویسی متد را می‌دهند و abstract قرارداد را تعریف می‌کند.", "Downcasting: upcasting ایمن است و downcasting نیاز به بررسی is/as دارد.", "کاربرد عملی: برای رفتارهای جایگزین از interface یا composition نیز استفاده کنید."],
        "using System;\n\nAnimal animal = new Dog();\nDog dog = (Dog)animal;\nConsole.WriteLine(dog is Dog);\nclass Animal { }\nclass Dog : Animal { }",
        "True",
        "از وراثت چندسطحی و سلسله‌مراتب عمیق پرهیز کنید.",
        "csharp");

    add(502,
        "is and as with Inheritance",
        "در این درس «is and as with Inheritance» را بررسی می‌کنیم؛ وراثت رفتار مشترک را بازاستفاده می‌کند و چندریختی رفتار را در زمان اجرا انتخاب می‌کند.",
        ["is and as with Inheritance: virtual و override امکان بازنویسی متد را می‌دهند و abstract قرارداد را تعریف می‌کند.", "is and as with Inheritance: upcasting ایمن است و downcasting نیاز به بررسی is/as دارد.", "کاربرد عملی: برای رفتارهای جایگزین از interface یا composition نیز استفاده کنید."],
        "using System;\n\nAnimal a = new Dog();\nConsole.WriteLine(a is Dog);\nvar d = a as Dog;\nConsole.WriteLine(d != null);\nclass Animal { }\nclass Dog : Animal { }",
        "True\nTrue",
        "از وراثت چندسطحی و سلسله‌مراتب عمیق پرهیز کنید.",
        "csharp");

    add(503,
        "Sealed Methods",
        "در این درس «Sealed Methods» را بررسی می‌کنیم؛ وراثت رفتار مشترک را بازاستفاده می‌کند و چندریختی رفتار را در زمان اجرا انتخاب می‌کند.",
        ["Sealed Methods: virtual و override امکان بازنویسی متد را می‌دهند و abstract قرارداد را تعریف می‌کند.", "Sealed Methods: upcasting ایمن است و downcasting نیاز به بررسی is/as دارد.", "کاربرد عملی: برای رفتارهای جایگزین از interface یا composition نیز استفاده کنید."],
        "using System;\n\nvar d = new Dog();\nConsole.WriteLine(d.Sound());\nclass Animal { public virtual string Sound() => \"...\"; }\nclass Dog : Animal { public sealed override string Sound() => \"woof\"; }",
        "woof",
        "از وراثت چندسطحی و سلسله‌مراتب عمیق پرهیز کنید.",
        "csharp");

    add(504,
        "Sealed Classes",
        "در این درس «Sealed Classes» را بررسی می‌کنیم؛ وراثت رفتار مشترک را بازاستفاده می‌کند و چندریختی رفتار را در زمان اجرا انتخاب می‌کند.",
        ["Sealed Classes: virtual و override امکان بازنویسی متد را می‌دهند و abstract قرارداد را تعریف می‌کند.", "Sealed Classes: upcasting ایمن است و downcasting نیاز به بررسی is/as دارد.", "کاربرد عملی: برای رفتارهای جایگزین از interface یا composition نیز استفاده کنید."],
        "// Focus: Sealed Classes\nusing System;\n\nvar dog = new Dog();\nConsole.WriteLine(dog.Sound());\nclass Animal { public virtual string Sound() => \"...\"; }\nsealed class Dog : Animal { public override string Sound() => \"woof\"; }",
        "woof",
        "از وراثت چندسطحی و سلسله‌مراتب عمیق پرهیز کنید.",
        "csharp");

    add(505,
        "Object Class",
        "در این درس «Object Class» را بررسی می‌کنیم؛ وراثت رفتار مشترک را بازاستفاده می‌کند و چندریختی رفتار را در زمان اجرا انتخاب می‌کند.",
        ["Object Class: virtual و override امکان بازنویسی متد را می‌دهند و abstract قرارداد را تعریف می‌کند.", "Object Class: upcasting ایمن است و downcasting نیاز به بررسی is/as دارد.", "کاربرد عملی: برای رفتارهای جایگزین از interface یا composition نیز استفاده کنید."],
        "using System;\n\nvar p = new Point(3, 4);\nConsole.WriteLine(p.ToString());\nrecord Point(int X, int Y);",
        "Point { X = 3, Y = 4 }",
        "از وراثت چندسطحی و سلسله‌مراتب عمیق پرهیز کنید.",
        "csharp");

    add(506,
        "ToString()",
        "در این درس «ToString()» را بررسی می‌کنیم؛ وراثت رفتار مشترک را بازاستفاده می‌کند و چندریختی رفتار را در زمان اجرا انتخاب می‌کند.",
        ["ToString(): virtual و override امکان بازنویسی متد را می‌دهند و abstract قرارداد را تعریف می‌کند.", "ToString(): upcasting ایمن است و downcasting نیاز به بررسی is/as دارد.", "کاربرد عملی: برای رفتارهای جایگزین از interface یا composition نیز استفاده کنید."],
        "// Focus: ToString()\nusing System;\n\nvar p = new Point(3, 4);\nConsole.WriteLine(p.ToString());\nrecord Point(int X, int Y);",
        "Point { X = 3, Y = 4 }",
        "از وراثت چندسطحی و سلسله‌مراتب عمیق پرهیز کنید.",
        "csharp");

    add(507,
        "Equals()",
        "در این درس «Equals()» را بررسی می‌کنیم؛ وراثت رفتار مشترک را بازاستفاده می‌کند و چندریختی رفتار را در زمان اجرا انتخاب می‌کند.",
        ["Equals(): virtual و override امکان بازنویسی متد را می‌دهند و abstract قرارداد را تعریف می‌کند.", "Equals(): upcasting ایمن است و downcasting نیاز به بررسی is/as دارد.", "کاربرد عملی: برای رفتارهای جایگزین از interface یا composition نیز استفاده کنید."],
        "using System;\n\nvar a = new Point(1, 2); var b = new Point(1, 2);\nConsole.WriteLine(a.Equals(b));\nrecord Point(int X, int Y);",
        "True",
        "از وراثت چندسطحی و سلسله‌مراتب عمیق پرهیز کنید.",
        "csharp");

    add(508,
        "GetHashCode()",
        "در این درس «GetHashCode()» را بررسی می‌کنیم؛ وراثت رفتار مشترک را بازاستفاده می‌کند و چندریختی رفتار را در زمان اجرا انتخاب می‌کند.",
        ["GetHashCode(): virtual و override امکان بازنویسی متد را می‌دهند و abstract قرارداد را تعریف می‌کند.", "GetHashCode(): upcasting ایمن است و downcasting نیاز به بررسی is/as دارد.", "کاربرد عملی: برای رفتارهای جایگزین از interface یا composition نیز استفاده کنید."],
        "using System;\n\nvar a = new Point(1, 2); var b = new Point(1, 2);\nConsole.WriteLine(a.GetHashCode() == b.GetHashCode());\nrecord Point(int X, int Y);",
        "True",
        "از وراثت چندسطحی و سلسله‌مراتب عمیق پرهیز کنید.",
        "csharp");

    add(509,
        "Inheritance Best Practices",
        "در این درس «Inheritance Best Practices» را بررسی می‌کنیم؛ وراثت رفتار مشترک را بازاستفاده می‌کند و چندریختی رفتار را در زمان اجرا انتخاب می‌کند.",
        ["Inheritance Best Practices: virtual و override امکان بازنویسی متد را می‌دهند و abstract قرارداد را تعریف می‌کند.", "Inheritance Best Practices: upcasting ایمن است و downcasting نیاز به بررسی is/as دارد.", "کاربرد عملی: برای رفتارهای جایگزین از interface یا composition نیز استفاده کنید."],
        "// Focus: Inheritance Best Practices\nusing System;\n\nAnimal a = new Dog();\nConsole.WriteLine(a.Sound());\nclass Animal { public virtual string Sound() => \"...\"; }\nclass Dog : Animal { public override string Sound() => \"woof\"; }",
        "woof",
        "از وراثت چندسطحی و سلسله‌مراتب عمیق پرهیز کنید.",
        "csharp");

})();
