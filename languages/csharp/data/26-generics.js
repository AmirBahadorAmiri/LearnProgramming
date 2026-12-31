(function () {
    const add = csharpGroup("26. Generics");

    add(558,
        "Introduction to Generics",
        "در این درس «Introduction to Generics» را بررسی می‌کنیم؛ جنریک‌ها کد قابل استفادهٔ مجدد و type-safe بدون تکرار می‌سازند.",
        ["Introduction to Generics: کلاس، متد، interface و delegate می‌توانند پارامتر نوع داشته باشند.", "Introduction to Generics: قیدهای where محدودیت‌های نوع را در زمان کامپایل اعمال می‌کنند.", "کاربرد عملی: برای عملیات عددی از generic math استفاده کنید."],
        "using System;\nusing System.Collections.Generic;\n\nvar values = new List<int> { 1, 2 };\nConsole.WriteLine(values.Count);",
        "2",
        "قیدها را فقط به میزان نیاز واقعی اضافه کنید.",
        "csharp");

    add(559,
        "Generic Classes",
        "در این درس «Generic Classes» را بررسی می‌کنیم؛ جنریک‌ها کد قابل استفادهٔ مجدد و type-safe بدون تکرار می‌سازند.",
        ["Generic Classes: کلاس، متد، interface و delegate می‌توانند پارامتر نوع داشته باشند.", "Generic Classes: قیدهای where محدودیت‌های نوع را در زمان کامپایل اعمال می‌کنند.", "کاربرد عملی: برای عملیات عددی از generic math استفاده کنید."],
        "// Focus: Generic Classes\nusing System;\n\nvar box = new Box<int>(42);\nConsole.WriteLine(box.Value);\nclass Box<T> { public T Value { get; } public Box(T value) => Value = value; }",
        "42",
        "قیدها را فقط به میزان نیاز واقعی اضافه کنید.",
        "csharp");

    add(560,
        "Generic Methods",
        "در این درس «Generic Methods» را بررسی می‌کنیم؛ جنریک‌ها کد قابل استفادهٔ مجدد و type-safe بدون تکرار می‌سازند.",
        ["Generic Methods: کلاس، متد، interface و delegate می‌توانند پارامتر نوع داشته باشند.", "Generic Methods: قیدهای where محدودیت‌های نوع را در زمان کامپایل اعمال می‌کنند.", "کاربرد عملی: برای عملیات عددی از generic math استفاده کنید."],
        "// Focus: Generic Methods\nusing System;\n\nT Identity<T>(T value) => value;\nConsole.WriteLine(Identity(42));",
        "42",
        "قیدها را فقط به میزان نیاز واقعی اضافه کنید.",
        "csharp");

    add(561,
        "Generic Interfaces",
        "در این درس «Generic Interfaces» را بررسی می‌کنیم؛ جنریک‌ها کد قابل استفادهٔ مجدد و type-safe بدون تکرار می‌سازند.",
        ["Generic Interfaces: کلاس، متد، interface و delegate می‌توانند پارامتر نوع داشته باشند.", "Generic Interfaces: قیدهای where محدودیت‌های نوع را در زمان کامپایل اعمال می‌کنند.", "کاربرد عملی: برای عملیات عددی از generic math استفاده کنید."],
        "using System;\nusing System.Collections.Generic;\n\nIRepository<string> repo = new MemoryRepository<string>();\nrepo.Add(\"item\");\nConsole.WriteLine(repo.Count);\ninterface IRepository<T> { void Add(T item); int Count { get; } }\nclass MemoryRepository<T> : IRepository<T> { private readonly List<T> _items = new(); public void Add(T item) => _items.Add(item); public int Count => _items.Count; }",
        "1",
        "قیدها را فقط به میزان نیاز واقعی اضافه کنید.",
        "csharp");

    add(562,
        "Generic Structs",
        "در این درس «Generic Structs» را بررسی می‌کنیم؛ جنریک‌ها کد قابل استفادهٔ مجدد و type-safe بدون تکرار می‌سازند.",
        ["Generic Structs: کلاس، متد، interface و delegate می‌توانند پارامتر نوع داشته باشند.", "Generic Structs: قیدهای where محدودیت‌های نوع را در زمان کامپایل اعمال می‌کنند.", "کاربرد عملی: برای عملیات عددی از generic math استفاده کنید."],
        "using System;\n\nvar pair = new Pair<int, string>(1, \"one\");\nConsole.WriteLine($\"{pair.First}:{pair.Second}\");\nstruct Pair<T1, T2> { public T1 First { get; } public T2 Second { get; } public Pair(T1 a, T2 b) { First = a; Second = b; } }",
        "1:one",
        "قیدها را فقط به میزان نیاز واقعی اضافه کنید.",
        "csharp");

    add(563,
        "Generic Delegates",
        "در این درس «Generic Delegates» را بررسی می‌کنیم؛ جنریک‌ها کد قابل استفادهٔ مجدد و type-safe بدون تکرار می‌سازند.",
        ["Generic Delegates: کلاس، متد، interface و delegate می‌توانند پارامتر نوع داشته باشند.", "Generic Delegates: قیدهای where محدودیت‌های نوع را در زمان کامپایل اعمال می‌کنند.", "کاربرد عملی: برای عملیات عددی از generic math استفاده کنید."],
        "using System;\n\nTransformer<int, int> doubleIt = x => x * 2;\nConsole.WriteLine(doubleIt(5));\ndelegate TResult Transformer<T, TResult>(T value);",
        "10",
        "قیدها را فقط به میزان نیاز واقعی اضافه کنید.",
        "csharp");

    add(564,
        "Generic Constraints",
        "در این درس «Generic Constraints» را بررسی می‌کنیم؛ جنریک‌ها کد قابل استفادهٔ مجدد و type-safe بدون تکرار می‌سازند.",
        ["Generic Constraints: کلاس، متد، interface و delegate می‌توانند پارامتر نوع داشته باشند.", "Generic Constraints: قیدهای where محدودیت‌های نوع را در زمان کامپایل اعمال می‌کنند.", "کاربرد عملی: برای عملیات عددی از generic math استفاده کنید."],
        "using System;\n\nT MaxOf<T>(T a, T b) where T : IComparable<T> => a.CompareTo(b) >= 0 ? a : b;\nConsole.WriteLine(MaxOf(3, 9));",
        "9",
        "قیدها را فقط به میزان نیاز واقعی اضافه کنید.",
        "csharp");

    add(565,
        "where Constraints",
        "در این درس «where Constraints» را بررسی می‌کنیم؛ جنریک‌ها کد قابل استفادهٔ مجدد و type-safe بدون تکرار می‌سازند.",
        ["where Constraints: کلاس، متد، interface و delegate می‌توانند پارامتر نوع داشته باشند.", "where Constraints: قیدهای where محدودیت‌های نوع را در زمان کامپایل اعمال می‌کنند.", "کاربرد عملی: برای عملیات عددی از generic math استفاده کنید."],
        "// Focus: where Constraints\nusing System;\n\nT MaxOf<T>(T a, T b) where T : IComparable<T> => a.CompareTo(b) >= 0 ? a : b;\nConsole.WriteLine(MaxOf(3, 9));",
        "9",
        "قیدها را فقط به میزان نیاز واقعی اضافه کنید.",
        "csharp");

    add(566,
        "Class Constraints",
        "در این درس «Class Constraints» را بررسی می‌کنیم؛ جنریک‌ها کد قابل استفادهٔ مجدد و type-safe بدون تکرار می‌سازند.",
        ["Class Constraints: کلاس، متد، interface و delegate می‌توانند پارامتر نوع داشته باشند.", "Class Constraints: قیدهای where محدودیت‌های نوع را در زمان کامپایل اعمال می‌کنند.", "کاربرد عملی: برای عملیات عددی از generic math استفاده کنید."],
        "using System;\n\nstring? Describe<T>(T value) where T : class => value?.ToString();\nConsole.WriteLine(Describe(\"class\"));",
        "class",
        "قیدها را فقط به میزان نیاز واقعی اضافه کنید.",
        "csharp");

    add(567,
        "Struct Constraints",
        "در این درس «Struct Constraints» را بررسی می‌کنیم؛ جنریک‌ها کد قابل استفادهٔ مجدد و type-safe بدون تکرار می‌سازند.",
        ["Struct Constraints: کلاس، متد، interface و delegate می‌توانند پارامتر نوع داشته باشند.", "Struct Constraints: قیدهای where محدودیت‌های نوع را در زمان کامپایل اعمال می‌کنند.", "کاربرد عملی: برای عملیات عددی از generic math استفاده کنید."],
        "using System;\n\nint SizeOf<T>() where T : struct => 1;\nConsole.WriteLine(SizeOf<int>());",
        "1",
        "قیدها را فقط به میزان نیاز واقعی اضافه کنید.",
        "csharp");

    add(568,
        "Interface Constraints",
        "در این درس «Interface Constraints» را بررسی می‌کنیم؛ جنریک‌ها کد قابل استفادهٔ مجدد و type-safe بدون تکرار می‌سازند.",
        ["Interface Constraints: کلاس، متد، interface و delegate می‌توانند پارامتر نوع داشته باشند.", "Interface Constraints: قیدهای where محدودیت‌های نوع را در زمان کامپایل اعمال می‌کنند.", "کاربرد عملی: برای عملیات عددی از generic math استفاده کنید."],
        "using System;\nusing System.Collections.Generic;\nusing System.Linq;\n\nint CountItems<T>(IEnumerable<T> items) where T : IEnumerable<int> => items.Count();\nConsole.WriteLine(CountItems(new[] { new[] { 1, 2 }, new[] { 3 } }));",
        "2",
        "قیدها را فقط به میزان نیاز واقعی اضافه کنید.",
        "csharp");

    add(569,
        "Base Class Constraints",
        "در این درس «Base Class Constraints» را بررسی می‌کنیم؛ جنریک‌ها کد قابل استفادهٔ مجدد و type-safe بدون تکرار می‌سازند.",
        ["Base Class Constraints: کلاس، متد، interface و delegate می‌توانند پارامتر نوع داشته باشند.", "Base Class Constraints: قیدهای where محدودیت‌های نوع را در زمان کامپایل اعمال می‌کنند.", "کاربرد عملی: برای عملیات عددی از generic math استفاده کنید."],
        "using System;\n\nstring NameOf<T>(T item) where T : Animal => item.Name;\nConsole.WriteLine(NameOf(new Dog()));\nclass Animal { public string Name => \"animal\"; }\nclass Dog : Animal { }",
        "animal",
        "قیدها را فقط به میزان نیاز واقعی اضافه کنید.",
        "csharp");

    add(570,
        "Notnull Constraint",
        "در این درس «Notnull Constraint» را بررسی می‌کنیم؛ جنریک‌ها کد قابل استفادهٔ مجدد و type-safe بدون تکرار می‌سازند.",
        ["Notnull Constraint: کلاس، متد، interface و delegate می‌توانند پارامتر نوع داشته باشند.", "Notnull Constraint: قیدهای where محدودیت‌های نوع را در زمان کامپایل اعمال می‌کنند.", "کاربرد عملی: برای عملیات عددی از generic math استفاده کنید."],
        "using System;\n\nint LengthOf<T>(T value) where T : notnull => value.ToString()!.Length;\nConsole.WriteLine(LengthOf(\"C#\"));",
        "2",
        "قیدها را فقط به میزان نیاز واقعی اضافه کنید.",
        "csharp");

    add(571,
        "Unmanaged Constraint",
        "در این درس «Unmanaged Constraint» را بررسی می‌کنیم؛ جنریک‌ها کد قابل استفادهٔ مجدد و type-safe بدون تکرار می‌سازند.",
        ["Unmanaged Constraint: کلاس، متد، interface و delegate می‌توانند پارامتر نوع داشته باشند.", "Unmanaged Constraint: قیدهای where محدودیت‌های نوع را در زمان کامپایل اعمال می‌کنند.", "کاربرد عملی: برای عملیات عددی از generic math استفاده کنید."],
        "using System;\n\nint Bytes<T>() where T : unmanaged => 1;\nConsole.WriteLine(Bytes<int>());",
        "1",
        "قیدها را فقط به میزان نیاز واقعی اضافه کنید.",
        "csharp");

    add(572,
        "new() Constraint",
        "در این درس «new() Constraint» را بررسی می‌کنیم؛ جنریک‌ها کد قابل استفادهٔ مجدد و type-safe بدون تکرار می‌سازند.",
        ["new() Constraint: کلاس، متد، interface و delegate می‌توانند پارامتر نوع داشته باشند.", "new() Constraint: قیدهای where محدودیت‌های نوع را در زمان کامپایل اعمال می‌کنند.", "کاربرد عملی: برای عملیات عددی از generic math استفاده کنید."],
        "using System;\n\nT Create<T>() where T : new() => new T();\nConsole.WriteLine(Create<Thing>().Name);\nclass Thing { public string Name => \"created\"; }",
        "created",
        "قیدها را فقط به میزان نیاز واقعی اضافه کنید.",
        "csharp");

    add(573,
        "Default Constraint",
        "در این درس «Default Constraint» را بررسی می‌کنیم؛ جنریک‌ها کد قابل استفادهٔ مجدد و type-safe بدون تکرار می‌سازند.",
        ["Default Constraint: کلاس، متد، interface و delegate می‌توانند پارامتر نوع داشته باشند.", "Default Constraint: قیدهای where محدودیت‌های نوع را در زمان کامپایل اعمال می‌کنند.", "کاربرد عملی: برای عملیات عددی از generic math استفاده کنید."],
        "using System;\n\nT? DefaultOf<T>() => default;\nConsole.WriteLine(DefaultOf<int>());",
        "0",
        "قیدها را فقط به میزان نیاز واقعی اضافه کنید.",
        "csharp");

    add(574,
        "Generic Type Inference",
        "در این درس «Generic Type Inference» را بررسی می‌کنیم؛ جنریک‌ها کد قابل استفادهٔ مجدد و type-safe بدون تکرار می‌سازند.",
        ["Generic Type Inference: کلاس، متد، interface و delegate می‌توانند پارامتر نوع داشته باشند.", "Generic Type Inference: قیدهای where محدودیت‌های نوع را در زمان کامپایل اعمال می‌کنند.", "کاربرد عملی: برای عملیات عددی از generic math استفاده کنید."],
        "using System;\n\nstring Join<T>(T a, T b) => $\"{a}-{b}\";\nConsole.WriteLine(Join(1, 2));",
        "1-2",
        "قیدها را فقط به میزان نیاز واقعی اضافه کنید.",
        "csharp");

    add(575,
        "Generic Type Parameters",
        "در این درس «Generic Type Parameters» را بررسی می‌کنیم؛ جنریک‌ها کد قابل استفادهٔ مجدد و type-safe بدون تکرار می‌سازند.",
        ["Generic Type Parameters: کلاس، متد، interface و delegate می‌توانند پارامتر نوع داشته باشند.", "Generic Type Parameters: قیدهای where محدودیت‌های نوع را در زمان کامپایل اعمال می‌کنند.", "کاربرد عملی: برای عملیات عددی از generic math استفاده کنید."],
        "using System;\nusing System.Collections.Generic;\n\nvar list = new List<string> { \"a\" };\nConsole.WriteLine(list[0]);",
        "a",
        "قیدها را فقط به میزان نیاز واقعی اضافه کنید.",
        "csharp");

    add(576,
        "Generic Variance",
        "در این درس «Generic Variance» را بررسی می‌کنیم؛ جنریک‌ها کد قابل استفادهٔ مجدد و type-safe بدون تکرار می‌سازند.",
        ["Generic Variance: کلاس، متد، interface و delegate می‌توانند پارامتر نوع داشته باشند.", "Generic Variance: قیدهای where محدودیت‌های نوع را در زمان کامپایل اعمال می‌کنند.", "کاربرد عملی: برای عملیات عددی از generic math استفاده کنید."],
        "using System;\nusing System.Collections.Generic;\nusing System.Linq;\n\nIEnumerable<object> values = new List<string> { \"x\" };\nConsole.WriteLine(values.First());",
        "x",
        "قیدها را فقط به میزان نیاز واقعی اضافه کنید.",
        "csharp");

    add(577,
        "Covariance",
        "در این درس «Covariance» را بررسی می‌کنیم؛ جنریک‌ها کد قابل استفادهٔ مجدد و type-safe بدون تکرار می‌سازند.",
        ["Covariance: کلاس، متد، interface و delegate می‌توانند پارامتر نوع داشته باشند.", "Covariance: قیدهای where محدودیت‌های نوع را در زمان کامپایل اعمال می‌کنند.", "کاربرد عملی: برای عملیات عددی از generic math استفاده کنید."],
        "// Focus: Covariance\nusing System;\nusing System.Collections.Generic;\nusing System.Linq;\n\nIEnumerable<object> values = new List<string> { \"x\" };\nConsole.WriteLine(values.First());",
        "x",
        "قیدها را فقط به میزان نیاز واقعی اضافه کنید.",
        "csharp");

    add(578,
        "Contravariance",
        "در این درس «Contravariance» را بررسی می‌کنیم؛ جنریک‌ها کد قابل استفادهٔ مجدد و type-safe بدون تکرار می‌سازند.",
        ["Contravariance: کلاس، متد، interface و delegate می‌توانند پارامتر نوع داشته باشند.", "Contravariance: قیدهای where محدودیت‌های نوع را در زمان کامپایل اعمال می‌کنند.", "کاربرد عملی: برای عملیات عددی از generic math استفاده کنید."],
        "using System;\n\nAction<object> notify = o => Console.WriteLine(o);\nAction<string> stringNotify = notify;\nstringNotify(\"contravariant\");",
        "contravariant",
        "قیدها را فقط به میزان نیاز واقعی اضافه کنید.",
        "csharp");

    add(579,
        "Generic Math",
        "در این درس «Generic Math» را بررسی می‌کنیم؛ جنریک‌ها کد قابل استفادهٔ مجدد و type-safe بدون تکرار می‌سازند.",
        ["Generic Math: کلاس، متد، interface و delegate می‌توانند پارامتر نوع داشته باشند.", "Generic Math: قیدهای where محدودیت‌های نوع را در زمان کامپایل اعمال می‌کنند.", "کاربرد عملی: برای عملیات عددی از generic math استفاده کنید."],
        "using System;\n\nT Add<T>(T a, T b) where T : System.Numerics.INumber<T> => a + b;\nConsole.WriteLine(Add(2, 3));",
        "5",
        "قیدها را فقط به میزان نیاز واقعی اضافه کنید.",
        "csharp");

    add(580,
        "Generic Best Practices",
        "در این درس «Generic Best Practices» را بررسی می‌کنیم؛ جنریک‌ها کد قابل استفادهٔ مجدد و type-safe بدون تکرار می‌سازند.",
        ["Generic Best Practices: کلاس، متد، interface و delegate می‌توانند پارامتر نوع داشته باشند.", "Generic Best Practices: قیدهای where محدودیت‌های نوع را در زمان کامپایل اعمال می‌کنند.", "کاربرد عملی: برای عملیات عددی از generic math استفاده کنید."],
        "// Focus: Generic Best Practices\nusing System;\nusing System.Collections.Generic;\n\nvar values = new List<int> { 1, 2 };\nConsole.WriteLine(values.Count);",
        "2",
        "قیدها را فقط به میزان نیاز واقعی اضافه کنید.",
        "csharp");

})();
