(function () {
    const add = csharpGroup("20. Classes and Objects");

    add(419,
        "Introduction to Classes",
        "در این درس «Introduction to Classes» را بررسی می‌کنیم؛ کلاس‌ها طرح اشیاء با داده و رفتار هستند و اشیاء نمونه‌های آن‌ها هستند.",
        ["Introduction to Classes: فیلدها، ویژگی‌ها، متدها، رویدادها و سازنده‌ها اعضای کلاس‌اند.", "Introduction to Classes: کلاس‌ها می‌توانند static، abstract، sealed، partial یا generic باشند.", "کاربرد عملی: مرز عمومی کلاس را کوچک و پایدار نگه دارید."],
        "using System;\n\nvar item = new Item(\"book\", 12);\nConsole.WriteLine($\"{item.Name}:{item.Price}\");\nclass Item { public string Name { get; } public decimal Price { get; } public Item(string name, decimal price) { Name = name; Price = price; } }",
        "book:12",
        "جزئیات پیاده‌سازی را با اعضای private پنهان کنید.",
        "csharp");

    add(420,
        "Defining Classes",
        "در این درس «Defining Classes» را بررسی می‌کنیم؛ کلاس‌ها طرح اشیاء با داده و رفتار هستند و اشیاء نمونه‌های آن‌ها هستند.",
        ["Defining Classes: فیلدها، ویژگی‌ها، متدها، رویدادها و سازنده‌ها اعضای کلاس‌اند.", "Defining Classes: کلاس‌ها می‌توانند static، abstract، sealed، partial یا generic باشند.", "کاربرد عملی: مرز عمومی کلاس را کوچک و پایدار نگه دارید."],
        "using System;\n\nvar p1 = new Point(1, 2);\nvar p2 = new Point(3, 4);\nConsole.WriteLine($\"{p1.X},{p1.Y} {p2.X},{p2.Y}\");\nclass Point { public int X { get; } public int Y { get; } public Point(int x, int y) { X = x; Y = y; } }",
        "1,2 3,4",
        "جزئیات پیاده‌سازی را با اعضای private پنهان کنید.",
        "csharp");

    add(421,
        "Creating Objects",
        "در این درس «Creating Objects» را بررسی می‌کنیم؛ کلاس‌ها طرح اشیاء با داده و رفتار هستند و اشیاء نمونه‌های آن‌ها هستند.",
        ["Creating Objects: فیلدها، ویژگی‌ها، متدها، رویدادها و سازنده‌ها اعضای کلاس‌اند.", "Creating Objects: کلاس‌ها می‌توانند static، abstract، sealed، partial یا generic باشند.", "کاربرد عملی: مرز عمومی کلاس را کوچک و پایدار نگه دارید."],
        "// Focus: Creating Objects\nusing System;\n\nvar p1 = new Point(1, 2);\nvar p2 = new Point(3, 4);\nConsole.WriteLine($\"{p1.X},{p1.Y} {p2.X},{p2.Y}\");\nclass Point { public int X { get; } public int Y { get; } public Point(int x, int y) { X = x; Y = y; } }",
        "1,2 3,4",
        "جزئیات پیاده‌سازی را با اعضای private پنهان کنید.",
        "csharp");

    add(422,
        "Instantiating Classes",
        "در این درس «Instantiating Classes» را بررسی می‌کنیم؛ کلاس‌ها طرح اشیاء با داده و رفتار هستند و اشیاء نمونه‌های آن‌ها هستند.",
        ["Instantiating Classes: فیلدها، ویژگی‌ها، متدها، رویدادها و سازنده‌ها اعضای کلاس‌اند.", "Instantiating Classes: کلاس‌ها می‌توانند static، abstract، sealed، partial یا generic باشند.", "کاربرد عملی: مرز عمومی کلاس را کوچک و پایدار نگه دارید."],
        "// Focus: Instantiating Classes\nusing System;\n\nvar p1 = new Point(1, 2);\nvar p2 = new Point(3, 4);\nConsole.WriteLine($\"{p1.X},{p1.Y} {p2.X},{p2.Y}\");\nclass Point { public int X { get; } public int Y { get; } public Point(int x, int y) { X = x; Y = y; } }",
        "1,2 3,4",
        "جزئیات پیاده‌سازی را با اعضای private پنهان کنید.",
        "csharp");

    add(423,
        "Multiple Objects",
        "در این درس «Multiple Objects» را بررسی می‌کنیم؛ کلاس‌ها طرح اشیاء با داده و رفتار هستند و اشیاء نمونه‌های آن‌ها هستند.",
        ["Multiple Objects: فیلدها، ویژگی‌ها، متدها، رویدادها و سازنده‌ها اعضای کلاس‌اند.", "Multiple Objects: کلاس‌ها می‌توانند static، abstract، sealed، partial یا generic باشند.", "کاربرد عملی: مرز عمومی کلاس را کوچک و پایدار نگه دارید."],
        "// Focus: Multiple Objects\nusing System;\n\nvar p1 = new Point(1, 2);\nvar p2 = new Point(3, 4);\nConsole.WriteLine($\"{p1.X},{p1.Y} {p2.X},{p2.Y}\");\nclass Point { public int X { get; } public int Y { get; } public Point(int x, int y) { X = x; Y = y; } }",
        "1,2 3,4",
        "جزئیات پیاده‌سازی را با اعضای private پنهان کنید.",
        "csharp");

    add(424,
        "Class Members",
        "در این درس «Class Members» را بررسی می‌کنیم؛ کلاس‌ها طرح اشیاء با داده و رفتار هستند و اشیاء نمونه‌های آن‌ها هستند.",
        ["Class Members: فیلدها، ویژگی‌ها، متدها، رویدادها و سازنده‌ها اعضای کلاس‌اند.", "Class Members: کلاس‌ها می‌توانند static، abstract، sealed، partial یا generic باشند.", "کاربرد عملی: مرز عمومی کلاس را کوچک و پایدار نگه دارید."],
        "// Focus: Class Members\nusing System;\n\nvar item = new Item(\"book\", 12);\nConsole.WriteLine($\"{item.Name}:{item.Price}\");\nclass Item { public string Name { get; } public decimal Price { get; } public Item(string name, decimal price) { Name = name; Price = price; } }",
        "book:12",
        "جزئیات پیاده‌سازی را با اعضای private پنهان کنید.",
        "csharp");

    add(425,
        "Fields",
        "در این درس «Fields» را بررسی می‌کنیم؛ کلاس‌ها طرح اشیاء با داده و رفتار هستند و اشیاء نمونه‌های آن‌ها هستند.",
        ["Fields: فیلدها، ویژگی‌ها، متدها، رویدادها و سازنده‌ها اعضای کلاس‌اند.", "Fields: کلاس‌ها می‌توانند static، abstract، sealed، partial یا generic باشند.", "کاربرد عملی: مرز عمومی کلاس را کوچک و پایدار نگه دارید."],
        "using System;\n\nvar p = new Person(); p.Name = \"Ali\";\nConsole.WriteLine(p.Name);\nclass Person { public string Name = \"\"; }",
        "Ali",
        "جزئیات پیاده‌سازی را با اعضای private پنهان کنید.",
        "csharp");

    add(426,
        "Methods",
        "در این درس «Methods» را بررسی می‌کنیم؛ کلاس‌ها طرح اشیاء با داده و رفتار هستند و اشیاء نمونه‌های آن‌ها هستند.",
        ["Methods: فیلدها، ویژگی‌ها، متدها، رویدادها و سازنده‌ها اعضای کلاس‌اند.", "Methods: کلاس‌ها می‌توانند static، abstract، sealed، partial یا generic باشند.", "کاربرد عملی: مرز عمومی کلاس را کوچک و پایدار نگه دارید."],
        "using System;\n\nvar calc = new Calculator();\nConsole.WriteLine(calc.Add(2, 3));\nclass Calculator { public int Add(int a, int b) => a + b; }",
        "5",
        "جزئیات پیاده‌سازی را با اعضای private پنهان کنید.",
        "csharp");

    add(427,
        "Properties",
        "در این درس «Properties» را بررسی می‌کنیم؛ کلاس‌ها طرح اشیاء با داده و رفتار هستند و اشیاء نمونه‌های آن‌ها هستند.",
        ["Properties: فیلدها، ویژگی‌ها، متدها، رویدادها و سازنده‌ها اعضای کلاس‌اند.", "Properties: کلاس‌ها می‌توانند static، abstract، sealed، partial یا generic باشند.", "کاربرد عملی: مرز عمومی کلاس را کوچک و پایدار نگه دارید."],
        "using System;\n\nvar user = new User(); user.Name = \"Sara\";\nConsole.WriteLine(user.Name);\nclass User { public string Name { get; set; } = \"\"; }",
        "Sara",
        "جزئیات پیاده‌سازی را با اعضای private پنهان کنید.",
        "csharp");

    add(428,
        "Events",
        "در این درس «Events» را بررسی می‌کنیم؛ کلاس‌ها طرح اشیاء با داده و رفتار هستند و اشیاء نمونه‌های آن‌ها هستند.",
        ["Events: فیلدها، ویژگی‌ها، متدها، رویدادها و سازنده‌ها اعضای کلاس‌اند.", "Events: کلاس‌ها می‌توانند static، abstract، sealed، partial یا generic باشند.", "کاربرد عملی: مرز عمومی کلاس را کوچک و پایدار نگه دارید."],
        "using System;\n\nvar button = new Button();\nbutton.Clicked += () => Console.WriteLine(\"clicked\");\nbutton.Click();\nclass Button { public event Action? Clicked; public void Click() => Clicked?.Invoke(); }",
        "clicked",
        "جزئیات پیاده‌سازی را با اعضای private پنهان کنید.",
        "csharp");

    add(429,
        "Constructors",
        "در این درس «Constructors» را بررسی می‌کنیم؛ کلاس‌ها طرح اشیاء با داده و رفتار هستند و اشیاء نمونه‌های آن‌ها هستند.",
        ["Constructors: فیلدها، ویژگی‌ها، متدها، رویدادها و سازنده‌ها اعضای کلاس‌اند.", "Constructors: کلاس‌ها می‌توانند static، abstract، sealed، partial یا generic باشند.", "کاربرد عملی: مرز عمومی کلاس را کوچک و پایدار نگه دارید."],
        "using System;\n\nvar p = new Person { Name = \"Reza\", Age = 28 };\nConsole.WriteLine($\"{p.Name} {p.Age}\");\nclass Person { public string Name { get; set; } = \"\"; public int Age { get; set; } }",
        "Reza 28",
        "جزئیات پیاده‌سازی را با اعضای private پنهان کنید.",
        "csharp");

    add(430,
        "Destructors and Finalizers",
        "در این درس «Destructors and Finalizers» را بررسی می‌کنیم؛ کلاس‌ها طرح اشیاء با داده و رفتار هستند و اشیاء نمونه‌های آن‌ها هستند.",
        ["Destructors and Finalizers: فیلدها، ویژگی‌ها، متدها، رویدادها و سازنده‌ها اعضای کلاس‌اند.", "Destructors and Finalizers: کلاس‌ها می‌توانند static، abstract، sealed، partial یا generic باشند.", "کاربرد عملی: مرز عمومی کلاس را کوچک و پایدار نگه دارید."],
        "using System;\n\nConsole.WriteLine(\"Use IDisposable and using for deterministic cleanup.\");",
        "Use IDisposable and using for deterministic cleanup.",
        "جزئیات پیاده‌سازی را با اعضای private پنهان کنید.",
        "csharp");

    add(431,
        "this Keyword",
        "در این درس «this Keyword» را بررسی می‌کنیم؛ کلاس‌ها طرح اشیاء با داده و رفتار هستند و اشیاء نمونه‌های آن‌ها هستند.",
        ["this Keyword: فیلدها، ویژگی‌ها، متدها، رویدادها و سازنده‌ها اعضای کلاس‌اند.", "this Keyword: کلاس‌ها می‌توانند static، abstract، sealed، partial یا generic باشند.", "کاربرد عملی: مرز عمومی کلاس را کوچک و پایدار نگه دارید."],
        "using System;\n\nvar box = new Box(7);\nConsole.WriteLine(box.Value);\nclass Box { public int Value { get; } public Box(int value) => this.Value = value; }",
        "7",
        "جزئیات پیاده‌سازی را با اعضای private پنهان کنید.",
        "csharp");

    add(432,
        "Object Initializers",
        "در این درس «Object Initializers» را بررسی می‌کنیم؛ کلاس‌ها طرح اشیاء با داده و رفتار هستند و اشیاء نمونه‌های آن‌ها هستند.",
        ["Object Initializers: فیلدها، ویژگی‌ها، متدها، رویدادها و سازنده‌ها اعضای کلاس‌اند.", "Object Initializers: کلاس‌ها می‌توانند static، abstract، sealed، partial یا generic باشند.", "کاربرد عملی: مرز عمومی کلاس را کوچک و پایدار نگه دارید."],
        "// Focus: Object Initializers\nusing System;\n\nvar p = new Person { Name = \"Reza\", Age = 28 };\nConsole.WriteLine($\"{p.Name} {p.Age}\");\nclass Person { public string Name { get; set; } = \"\"; public int Age { get; set; } }",
        "Reza 28",
        "جزئیات پیاده‌سازی را با اعضای private پنهان کنید.",
        "csharp");

    add(433,
        "Collection Initializers",
        "در این درس «Collection Initializers» را بررسی می‌کنیم؛ کلاس‌ها طرح اشیاء با داده و رفتار هستند و اشیاء نمونه‌های آن‌ها هستند.",
        ["Collection Initializers: فیلدها، ویژگی‌ها، متدها، رویدادها و سازنده‌ها اعضای کلاس‌اند.", "Collection Initializers: کلاس‌ها می‌توانند static، abstract، sealed، partial یا generic باشند.", "کاربرد عملی: مرز عمومی کلاس را کوچک و پایدار نگه دارید."],
        "// Focus: Collection Initializers\nusing System;\nusing System.Collections.Generic;\n\nvar values = new List<int> { 1, 2, 3 };\nConsole.WriteLine(string.Join(\",\", values));",
        "1,2,3",
        "جزئیات پیاده‌سازی را با اعضای private پنهان کنید.",
        "csharp");

    add(434,
        "Nested Classes",
        "در این درس «Nested Classes» را بررسی می‌کنیم؛ کلاس‌ها طرح اشیاء با داده و رفتار هستند و اشیاء نمونه‌های آن‌ها هستند.",
        ["Nested Classes: فیلدها، ویژگی‌ها، متدها، رویدادها و سازنده‌ها اعضای کلاس‌اند.", "Nested Classes: کلاس‌ها می‌توانند static، abstract، sealed، partial یا generic باشند.", "کاربرد عملی: مرز عمومی کلاس را کوچک و پایدار نگه دارید."],
        "using System;\n\nvar outer = new Outer();\nConsole.WriteLine(outer.Create().Value);\nclass Outer { public Inner Create() => new Inner(); public class Inner { public int Value => 5; } }",
        "5",
        "جزئیات پیاده‌سازی را با اعضای private پنهان کنید.",
        "csharp");

    add(435,
        "Partial Classes",
        "در این درس «Partial Classes» را بررسی می‌کنیم؛ کلاس‌ها طرح اشیاء با داده و رفتار هستند و اشیاء نمونه‌های آن‌ها هستند.",
        ["Partial Classes: فیلدها، ویژگی‌ها، متدها، رویدادها و سازنده‌ها اعضای کلاس‌اند.", "Partial Classes: کلاس‌ها می‌توانند static، abstract، sealed، partial یا generic باشند.", "کاربرد عملی: مرز عمومی کلاس را کوچک و پایدار نگه دارید."],
        "using System;\n\nvar p = new Person(); p.First = \"Ali\"; p.Last = \"Reza\";\nConsole.WriteLine(p.First + \" \" + p.Last);\npartial class Person { public string First { get; set; } = \"\"; }\npartial class Person { public string Last { get; set; } = \"\"; }",
        "Ali Reza",
        "جزئیات پیاده‌سازی را با اعضای private پنهان کنید.",
        "csharp");

    add(436,
        "Static Classes",
        "در این درس «Static Classes» را بررسی می‌کنیم؛ کلاس‌ها طرح اشیاء با داده و رفتار هستند و اشیاء نمونه‌های آن‌ها هستند.",
        ["Static Classes: فیلدها، ویژگی‌ها، متدها، رویدادها و سازنده‌ها اعضای کلاس‌اند.", "Static Classes: کلاس‌ها می‌توانند static، abstract، sealed، partial یا generic باشند.", "کاربرد عملی: مرز عمومی کلاس را کوچک و پایدار نگه دارید."],
        "using System;\n\nConsole.WriteLine(MathHelper.Double(4));\nstatic class MathHelper { public static int Double(int n) => n * 2; }",
        "8",
        "جزئیات پیاده‌سازی را با اعضای private پنهان کنید.",
        "csharp");

    add(437,
        "Abstract Classes",
        "در این درس «Abstract Classes» را بررسی می‌کنیم؛ کلاس‌ها طرح اشیاء با داده و رفتار هستند و اشیاء نمونه‌های آن‌ها هستند.",
        ["Abstract Classes: فیلدها، ویژگی‌ها، متدها، رویدادها و سازنده‌ها اعضای کلاس‌اند.", "Abstract Classes: کلاس‌ها می‌توانند static، abstract، sealed، partial یا generic باشند.", "کاربرد عملی: مرز عمومی کلاس را کوچک و پایدار نگه دارید."],
        "using System;\n\nShape shape = new Circle(2);\nConsole.WriteLine(shape.Area().ToString(\"F2\"));\nabstract class Shape { public abstract double Area(); }\nclass Circle : Shape { private readonly double _r; public Circle(double r) => _r = r; public override double Area() => Math.PI * _r * _r; }",
        "12.57",
        "جزئیات پیاده‌سازی را با اعضای private پنهان کنید.",
        "csharp");

    add(438,
        "Sealed Classes",
        "در این درس «Sealed Classes» را بررسی می‌کنیم؛ کلاس‌ها طرح اشیاء با داده و رفتار هستند و اشیاء نمونه‌های آن‌ها هستند.",
        ["Sealed Classes: فیلدها، ویژگی‌ها، متدها، رویدادها و سازنده‌ها اعضای کلاس‌اند.", "Sealed Classes: کلاس‌ها می‌توانند static، abstract، sealed، partial یا generic باشند.", "کاربرد عملی: مرز عمومی کلاس را کوچک و پایدار نگه دارید."],
        "using System;\n\nvar dog = new Dog();\nConsole.WriteLine(dog.Sound());\nclass Animal { public virtual string Sound() => \"...\"; }\nsealed class Dog : Animal { public override string Sound() => \"woof\"; }",
        "woof",
        "جزئیات پیاده‌سازی را با اعضای private پنهان کنید.",
        "csharp");

    add(439,
        "Generic Classes",
        "در این درس «Generic Classes» را بررسی می‌کنیم؛ کلاس‌ها طرح اشیاء با داده و رفتار هستند و اشیاء نمونه‌های آن‌ها هستند.",
        ["Generic Classes: فیلدها، ویژگی‌ها، متدها، رویدادها و سازنده‌ها اعضای کلاس‌اند.", "Generic Classes: کلاس‌ها می‌توانند static، abstract، sealed، partial یا generic باشند.", "کاربرد عملی: مرز عمومی کلاس را کوچک و پایدار نگه دارید."],
        "using System;\n\nvar box = new Box<int>(42);\nConsole.WriteLine(box.Value);\nclass Box<T> { public T Value { get; } public Box(T value) => Value = value; }",
        "42",
        "جزئیات پیاده‌سازی را با اعضای private پنهان کنید.",
        "csharp");

    add(440,
        "Class Type Parameters",
        "در این درس «Class Type Parameters» را بررسی می‌کنیم؛ کلاس‌ها طرح اشیاء با داده و رفتار هستند و اشیاء نمونه‌های آن‌ها هستند.",
        ["Class Type Parameters: فیلدها، ویژگی‌ها، متدها، رویدادها و سازنده‌ها اعضای کلاس‌اند.", "Class Type Parameters: کلاس‌ها می‌توانند static، abstract، sealed، partial یا generic باشند.", "کاربرد عملی: مرز عمومی کلاس را کوچک و پایدار نگه دارید."],
        "// Focus: Class Type Parameters\nusing System;\n\nvar box = new Box<int>(42);\nConsole.WriteLine(box.Value);\nclass Box<T> { public T Value { get; } public Box(T value) => Value = value; }",
        "42",
        "جزئیات پیاده‌سازی را با اعضای private پنهان کنید.",
        "csharp");

    add(441,
        "Class Design Best Practices",
        "در این درس «Class Design Best Practices» را بررسی می‌کنیم؛ کلاس‌ها طرح اشیاء با داده و رفتار هستند و اشیاء نمونه‌های آن‌ها هستند.",
        ["Class Design Best Practices: فیلدها، ویژگی‌ها، متدها، رویدادها و سازنده‌ها اعضای کلاس‌اند.", "Class Design Best Practices: کلاس‌ها می‌توانند static، abstract، sealed، partial یا generic باشند.", "کاربرد عملی: مرز عمومی کلاس را کوچک و پایدار نگه دارید."],
        "// Focus: Class Design Best Practices\nusing System;\n\nvar item = new Item(\"book\", 12);\nConsole.WriteLine($\"{item.Name}:{item.Price}\");\nclass Item { public string Name { get; } public decimal Price { get; } public Item(string name, decimal price) { Name = name; Price = price; } }",
        "book:12",
        "جزئیات پیاده‌سازی را با اعضای private پنهان کنید.",
        "csharp");

})();
