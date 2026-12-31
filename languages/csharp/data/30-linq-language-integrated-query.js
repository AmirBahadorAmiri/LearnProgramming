(function () {
    const add = csharpGroup("30. LINQ (Language Integrated Query)");

    add(643,
        "Introduction to LINQ",
        "در این درس «Introduction to LINQ» را بررسی می‌کنیم؛ LINQ پرس‌وجوی یکپارچه روی مجموعه‌ها، XML و بانک اطلاعاتی فراهم می‌کند.",
        ["Introduction to LINQ: query syntax و method syntax دو شکل نوشتن LINQ هستند.", "Introduction to LINQ: اجرای deferred تا زمان enumeration به تعویق می‌افتد.", "کاربرد عملی: با Where، Select، OrderBy و GroupBy داده را پردازش کنید."],
        "using System;\nusing System.Linq;\n\nint[] numbers = { 1, 2, 3, 4 };\nConsole.WriteLine($\"sum={numbers.Sum()} max={numbers.Max()}\");",
        "sum=10 max=4",
        "برای جلوگیری از enumeration مکرر نتیجه را با ToList ذخیره کنید.",
        "csharp");

    add(644,
        "LINQ Architecture",
        "در این درس «LINQ Architecture» را بررسی می‌کنیم؛ LINQ پرس‌وجوی یکپارچه روی مجموعه‌ها، XML و بانک اطلاعاتی فراهم می‌کند.",
        ["LINQ Architecture: query syntax و method syntax دو شکل نوشتن LINQ هستند.", "LINQ Architecture: اجرای deferred تا زمان enumeration به تعویق می‌افتد.", "کاربرد عملی: با Where، Select، OrderBy و GroupBy داده را پردازش کنید."],
        "// Focus: LINQ Architecture\nusing System;\nusing System.Linq;\n\nint[] numbers = { 1, 2, 3, 4 };\nConsole.WriteLine($\"sum={numbers.Sum()} max={numbers.Max()}\");",
        "sum=10 max=4",
        "برای جلوگیری از enumeration مکرر نتیجه را با ToList ذخیره کنید.",
        "csharp");

    add(645,
        "LINQ Query Syntax",
        "در این درس «LINQ Query Syntax» را بررسی می‌کنیم؛ LINQ پرس‌وجوی یکپارچه روی مجموعه‌ها، XML و بانک اطلاعاتی فراهم می‌کند.",
        ["LINQ Query Syntax: query syntax و method syntax دو شکل نوشتن LINQ هستند.", "LINQ Query Syntax: اجرای deferred تا زمان enumeration به تعویق می‌افتد.", "کاربرد عملی: با Where، Select، OrderBy و GroupBy داده را پردازش کنید."],
        "using System;\nusing System.Linq;\n\nint[] numbers = { 1, 2, 3, 4, 5, 6 };\nvar evens = from n in numbers where n % 2 == 0 select n * 10;\nConsole.WriteLine(string.Join(\",\", evens));",
        "20,40,60",
        "برای جلوگیری از enumeration مکرر نتیجه را با ToList ذخیره کنید.",
        "csharp");

    add(646,
        "LINQ Method Syntax",
        "در این درس «LINQ Method Syntax» را بررسی می‌کنیم؛ LINQ پرس‌وجوی یکپارچه روی مجموعه‌ها، XML و بانک اطلاعاتی فراهم می‌کند.",
        ["LINQ Method Syntax: query syntax و method syntax دو شکل نوشتن LINQ هستند.", "LINQ Method Syntax: اجرای deferred تا زمان enumeration به تعویق می‌افتد.", "کاربرد عملی: با Where، Select، OrderBy و GroupBy داده را پردازش کنید."],
        "using System;\nusing System.Linq;\n\nint[] numbers = { 1, 2, 3, 4, 5 };\nvar result = numbers.Where(n => n > 3);\nConsole.WriteLine(string.Join(\",\", result));",
        "4,5",
        "برای جلوگیری از enumeration مکرر نتیجه را با ToList ذخیره کنید.",
        "csharp");

    add(647,
        "Deferred Execution",
        "در این درس «Deferred Execution» را بررسی می‌کنیم؛ LINQ پرس‌وجوی یکپارچه روی مجموعه‌ها، XML و بانک اطلاعاتی فراهم می‌کند.",
        ["Deferred Execution: query syntax و method syntax دو شکل نوشتن LINQ هستند.", "Deferred Execution: اجرای deferred تا زمان enumeration به تعویق می‌افتد.", "کاربرد عملی: با Where، Select، OrderBy و GroupBy داده را پردازش کنید."],
        "using System;\nusing System.Collections.Generic;\nusing System.Linq;\n\nvar numbers = new List<int> { 1, 2 };\nvar query = numbers.Where(n => n > 1);\nnumbers.Add(3);\nConsole.WriteLine(string.Join(\",\", query));",
        "2,3",
        "برای جلوگیری از enumeration مکرر نتیجه را با ToList ذخیره کنید.",
        "csharp");

    add(648,
        "Immediate Execution",
        "در این درس «Immediate Execution» را بررسی می‌کنیم؛ LINQ پرس‌وجوی یکپارچه روی مجموعه‌ها، XML و بانک اطلاعاتی فراهم می‌کند.",
        ["Immediate Execution: query syntax و method syntax دو شکل نوشتن LINQ هستند.", "Immediate Execution: اجرای deferred تا زمان enumeration به تعویق می‌افتد.", "کاربرد عملی: با Where، Select، OrderBy و GroupBy داده را پردازش کنید."],
        "using System;\nusing System.Linq;\n\nint[] values = { 1, 2, 3 };\nvar list = values.Where(n => n > 1).ToList();\nConsole.WriteLine(list.Count);",
        "2",
        "برای جلوگیری از enumeration مکرر نتیجه را با ToList ذخیره کنید.",
        "csharp");

    add(649,
        "IEnumerable and IQueryable",
        "در این درس «IEnumerable and IQueryable» را بررسی می‌کنیم؛ LINQ پرس‌وجوی یکپارچه روی مجموعه‌ها، XML و بانک اطلاعاتی فراهم می‌کند.",
        ["IEnumerable and IQueryable: query syntax و method syntax دو شکل نوشتن LINQ هستند.", "IEnumerable and IQueryable: اجرای deferred تا زمان enumeration به تعویق می‌افتد.", "کاربرد عملی: با Where، Select، OrderBy و GroupBy داده را پردازش کنید."],
        "using System;\nusing System.Collections.Generic;\nusing System.Linq;\n\nIEnumerable<int> data = new[] { 1, 2, 3 };\nConsole.WriteLine(data.Where(n => n > 1).Count());",
        "2",
        "برای جلوگیری از enumeration مکرر نتیجه را با ToList ذخیره کنید.",
        "csharp");

    add(650,
        "LINQ to Objects",
        "در این درس «LINQ to Objects» را بررسی می‌کنیم؛ LINQ پرس‌وجوی یکپارچه روی مجموعه‌ها، XML و بانک اطلاعاتی فراهم می‌کند.",
        ["LINQ to Objects: query syntax و method syntax دو شکل نوشتن LINQ هستند.", "LINQ to Objects: اجرای deferred تا زمان enumeration به تعویق می‌افتد.", "کاربرد عملی: با Where، Select، OrderBy و GroupBy داده را پردازش کنید."],
        "using System;\nusing System.Linq;\n\nvar words = new[] { \"apple\", \"ant\", \"banana\" };\nvar result = words.Where(w => w.StartsWith(\"a\"));\nConsole.WriteLine(string.Join(\",\", result));",
        "apple,ant",
        "برای جلوگیری از enumeration مکرر نتیجه را با ToList ذخیره کنید.",
        "csharp");

    add(651,
        "LINQ to XML",
        "در این درس «LINQ to XML» را بررسی می‌کنیم؛ LINQ پرس‌وجوی یکپارچه روی مجموعه‌ها، XML و بانک اطلاعاتی فراهم می‌کند.",
        ["LINQ to XML: query syntax و method syntax دو شکل نوشتن LINQ هستند.", "LINQ to XML: اجرای deferred تا زمان enumeration به تعویق می‌افتد.", "کاربرد عملی: با Where، Select، OrderBy و GroupBy داده را پردازش کنید."],
        "using System;\nusing System.Linq;\nusing System.Xml.Linq;\n\nvar doc = System.Xml.Linq.XElement.Parse(\"<items><item>a</item><item>b</item></items>\");\nConsole.WriteLine(string.Join(\",\", doc.Elements(\"item\").Select(e => e.Value)));",
        "a,b",
        "برای جلوگیری از enumeration مکرر نتیجه را با ToList ذخیره کنید.",
        "csharp");

    add(652,
        "LINQ to Entities",
        "در این درس «LINQ to Entities» را بررسی می‌کنیم؛ LINQ پرس‌وجوی یکپارچه روی مجموعه‌ها، XML و بانک اطلاعاتی فراهم می‌کند.",
        ["LINQ to Entities: query syntax و method syntax دو شکل نوشتن LINQ هستند.", "LINQ to Entities: اجرای deferred تا زمان enumeration به تعویق می‌افتد.", "کاربرد عملی: با Where، Select، OrderBy و GroupBy داده را پردازش کنید."],
        "using System;\n\nConsole.WriteLine(\"EF Core translates LINQ expressions into SQL queries.\");",
        "EF Core translates LINQ expressions into SQL queries.",
        "برای جلوگیری از enumeration مکرر نتیجه را با ToList ذخیره کنید.",
        "csharp");

    add(653,
        "from Clause",
        "در این درس «from Clause» را بررسی می‌کنیم؛ LINQ پرس‌وجوی یکپارچه روی مجموعه‌ها، XML و بانک اطلاعاتی فراهم می‌کند.",
        ["from Clause: query syntax و method syntax دو شکل نوشتن LINQ هستند.", "from Clause: اجرای deferred تا زمان enumeration به تعویق می‌افتد.", "کاربرد عملی: با Where، Select، OrderBy و GroupBy داده را پردازش کنید."],
        "// Focus: from Clause\nusing System;\nusing System.Linq;\n\nint[] numbers = { 1, 2, 3, 4, 5, 6 };\nvar evens = from n in numbers where n % 2 == 0 select n * 10;\nConsole.WriteLine(string.Join(\",\", evens));",
        "20,40,60",
        "برای جلوگیری از enumeration مکرر نتیجه را با ToList ذخیره کنید.",
        "csharp");

    add(654,
        "where Clause",
        "در این درس «where Clause» را بررسی می‌کنیم؛ LINQ پرس‌وجوی یکپارچه روی مجموعه‌ها، XML و بانک اطلاعاتی فراهم می‌کند.",
        ["where Clause: query syntax و method syntax دو شکل نوشتن LINQ هستند.", "where Clause: اجرای deferred تا زمان enumeration به تعویق می‌افتد.", "کاربرد عملی: با Where، Select، OrderBy و GroupBy داده را پردازش کنید."],
        "// Focus: where Clause\nusing System;\nusing System.Linq;\n\nint[] numbers = { 1, 2, 3, 4, 5, 6 };\nvar evens = from n in numbers where n % 2 == 0 select n * 10;\nConsole.WriteLine(string.Join(\",\", evens));",
        "20,40,60",
        "برای جلوگیری از enumeration مکرر نتیجه را با ToList ذخیره کنید.",
        "csharp");

    add(655,
        "select Clause",
        "در این درس «select Clause» را بررسی می‌کنیم؛ LINQ پرس‌وجوی یکپارچه روی مجموعه‌ها، XML و بانک اطلاعاتی فراهم می‌کند.",
        ["select Clause: query syntax و method syntax دو شکل نوشتن LINQ هستند.", "select Clause: اجرای deferred تا زمان enumeration به تعویق می‌افتد.", "کاربرد عملی: با Where، Select، OrderBy و GroupBy داده را پردازش کنید."],
        "// Focus: select Clause\nusing System;\nusing System.Linq;\n\nint[] numbers = { 1, 2, 3, 4, 5, 6 };\nvar evens = from n in numbers where n % 2 == 0 select n * 10;\nConsole.WriteLine(string.Join(\",\", evens));",
        "20,40,60",
        "برای جلوگیری از enumeration مکرر نتیجه را با ToList ذخیره کنید.",
        "csharp");

    add(656,
        "orderby Clause",
        "در این درس «orderby Clause» را بررسی می‌کنیم؛ LINQ پرس‌وجوی یکپارچه روی مجموعه‌ها، XML و بانک اطلاعاتی فراهم می‌کند.",
        ["orderby Clause: query syntax و method syntax دو شکل نوشتن LINQ هستند.", "orderby Clause: اجرای deferred تا زمان enumeration به تعویق می‌افتد.", "کاربرد عملی: با Where، Select، OrderBy و GroupBy داده را پردازش کنید."],
        "using System;\nusing System.Linq;\n\nint[] numbers = { 3, 1, 4, 2 };\nvar sorted = from n in numbers orderby n descending select n;\nConsole.WriteLine(string.Join(\",\", sorted));",
        "4,3,2,1",
        "برای جلوگیری از enumeration مکرر نتیجه را با ToList ذخیره کنید.",
        "csharp");

    add(657,
        "ascending and descending",
        "در این درس «ascending and descending» را بررسی می‌کنیم؛ LINQ پرس‌وجوی یکپارچه روی مجموعه‌ها، XML و بانک اطلاعاتی فراهم می‌کند.",
        ["ascending and descending: query syntax و method syntax دو شکل نوشتن LINQ هستند.", "ascending and descending: اجرای deferred تا زمان enumeration به تعویق می‌افتد.", "کاربرد عملی: با Where، Select، OrderBy و GroupBy داده را پردازش کنید."],
        "// Focus: ascending and descending\nusing System;\nusing System.Linq;\n\nint[] numbers = { 3, 1, 4, 2 };\nvar sorted = from n in numbers orderby n descending select n;\nConsole.WriteLine(string.Join(\",\", sorted));",
        "4,3,2,1",
        "برای جلوگیری از enumeration مکرر نتیجه را با ToList ذخیره کنید.",
        "csharp");

    add(658,
        "group by Clause",
        "در این درس «group by Clause» را بررسی می‌کنیم؛ LINQ پرس‌وجوی یکپارچه روی مجموعه‌ها، XML و بانک اطلاعاتی فراهم می‌کند.",
        ["group by Clause: query syntax و method syntax دو شکل نوشتن LINQ هستند.", "group by Clause: اجرای deferred تا زمان enumeration به تعویق می‌افتد.", "کاربرد عملی: با Where، Select، OrderBy و GroupBy داده را پردازش کنید."],
        "using System;\nusing System.Linq;\n\nint[] numbers = { 1, 2, 3, 4 };\nvar groups = from n in numbers group n by n % 2 into g select $\"{g.Key}:{g.Count()}\";\nConsole.WriteLine(string.Join(\" \", groups));",
        "1:2 0:2",
        "برای جلوگیری از enumeration مکرر نتیجه را با ToList ذخیره کنید.",
        "csharp");

    add(659,
        "into Clause",
        "در این درس «into Clause» را بررسی می‌کنیم؛ LINQ پرس‌وجوی یکپارچه روی مجموعه‌ها، XML و بانک اطلاعاتی فراهم می‌کند.",
        ["into Clause: query syntax و method syntax دو شکل نوشتن LINQ هستند.", "into Clause: اجرای deferred تا زمان enumeration به تعویق می‌افتد.", "کاربرد عملی: با Where، Select، OrderBy و GroupBy داده را پردازش کنید."],
        "using System;\nusing System.Linq;\n\nint[] numbers = { 1, 2, 3, 4 };\nvar result = from n in numbers group n by n % 2 into g select $\"{g.Key}={g.Count()}\";\nConsole.WriteLine(string.Join(\",\", result));",
        "1=2,0=2",
        "برای جلوگیری از enumeration مکرر نتیجه را با ToList ذخیره کنید.",
        "csharp");

    add(660,
        "join Clause",
        "در این درس «join Clause» را بررسی می‌کنیم؛ LINQ پرس‌وجوی یکپارچه روی مجموعه‌ها، XML و بانک اطلاعاتی فراهم می‌کند.",
        ["join Clause: query syntax و method syntax دو شکل نوشتن LINQ هستند.", "join Clause: اجرای deferred تا زمان enumeration به تعویق می‌افتد.", "کاربرد عملی: با Where، Select، OrderBy و GroupBy داده را پردازش کنید."],
        "using System;\nusing System.Linq;\n\nvar people = new[] { (Id: 1, Name: \"Ali\"), (Id: 2, Name: \"Sara\") };\nvar names = new[] { (Id: 2, Name: \"Sara A\") };\nvar joined = from p in people join n in names on p.Id equals n.Id select $\"{p.Name}:{n.Name}\";\nConsole.WriteLine(string.Join(\",\", joined));",
        "Sara:Sara A",
        "برای جلوگیری از enumeration مکرر نتیجه را با ToList ذخیره کنید.",
        "csharp");

    add(661,
        "let Clause",
        "در این درس «let Clause» را بررسی می‌کنیم؛ LINQ پرس‌وجوی یکپارچه روی مجموعه‌ها، XML و بانک اطلاعاتی فراهم می‌کند.",
        ["let Clause: query syntax و method syntax دو شکل نوشتن LINQ هستند.", "let Clause: اجرای deferred تا زمان enumeration به تعویق می‌افتد.", "کاربرد عملی: با Where، Select، OrderBy و GroupBy داده را پردازش کنید."],
        "using System;\nusing System.Linq;\n\nint[] numbers = { 1, 2, 3 };\nvar result = from n in numbers let doubled = n * 2 select doubled;\nConsole.WriteLine(string.Join(\",\", result));",
        "2,4,6",
        "برای جلوگیری از enumeration مکرر نتیجه را با ToList ذخیره کنید.",
        "csharp");

    add(662,
        "Aggregate Operators",
        "در این درس «Aggregate Operators» را بررسی می‌کنیم؛ LINQ پرس‌وجوی یکپارچه روی مجموعه‌ها، XML و بانک اطلاعاتی فراهم می‌کند.",
        ["Aggregate Operators: query syntax و method syntax دو شکل نوشتن LINQ هستند.", "Aggregate Operators: اجرای deferred تا زمان enumeration به تعویق می‌افتد.", "کاربرد عملی: با Where، Select، OrderBy و GroupBy داده را پردازش کنید."],
        "// Focus: Aggregate Operators\nusing System;\nusing System.Linq;\n\nint[] numbers = { 1, 2, 3, 4 };\nConsole.WriteLine($\"sum={numbers.Sum()} max={numbers.Max()}\");",
        "sum=10 max=4",
        "برای جلوگیری از enumeration مکرر نتیجه را با ToList ذخیره کنید.",
        "csharp");

    add(663,
        "Count()",
        "در این درس «Count()» را بررسی می‌کنیم؛ LINQ پرس‌وجوی یکپارچه روی مجموعه‌ها، XML و بانک اطلاعاتی فراهم می‌کند.",
        ["Count(): query syntax و method syntax دو شکل نوشتن LINQ هستند.", "Count(): اجرای deferred تا زمان enumeration به تعویق می‌افتد.", "کاربرد عملی: با Where، Select، OrderBy و GroupBy داده را پردازش کنید."],
        "using System;\nusing System.Linq;\n\nint[] numbers = { 1, 2, 3, 4 };\nConsole.WriteLine($\"{numbers.Count()} {numbers.Sum()} {numbers.Average()}\");",
        "4 10 2.5",
        "برای جلوگیری از enumeration مکرر نتیجه را با ToList ذخیره کنید.",
        "csharp");

    add(664,
        "Sum()",
        "در این درس «Sum()» را بررسی می‌کنیم؛ LINQ پرس‌وجوی یکپارچه روی مجموعه‌ها، XML و بانک اطلاعاتی فراهم می‌کند.",
        ["Sum(): query syntax و method syntax دو شکل نوشتن LINQ هستند.", "Sum(): اجرای deferred تا زمان enumeration به تعویق می‌افتد.", "کاربرد عملی: با Where، Select، OrderBy و GroupBy داده را پردازش کنید."],
        "// Focus: Sum()\nusing System;\nusing System.Linq;\n\nint[] numbers = { 1, 2, 3, 4 };\nConsole.WriteLine($\"{numbers.Count()} {numbers.Sum()} {numbers.Average()}\");",
        "4 10 2.5",
        "برای جلوگیری از enumeration مکرر نتیجه را با ToList ذخیره کنید.",
        "csharp");

    add(665,
        "Average()",
        "در این درس «Average()» را بررسی می‌کنیم؛ LINQ پرس‌وجوی یکپارچه روی مجموعه‌ها، XML و بانک اطلاعاتی فراهم می‌کند.",
        ["Average(): query syntax و method syntax دو شکل نوشتن LINQ هستند.", "Average(): اجرای deferred تا زمان enumeration به تعویق می‌افتد.", "کاربرد عملی: با Where، Select، OrderBy و GroupBy داده را پردازش کنید."],
        "// Focus: Average()\nusing System;\nusing System.Linq;\n\nint[] numbers = { 1, 2, 3, 4 };\nConsole.WriteLine($\"{numbers.Count()} {numbers.Sum()} {numbers.Average()}\");",
        "4 10 2.5",
        "برای جلوگیری از enumeration مکرر نتیجه را با ToList ذخیره کنید.",
        "csharp");

    add(666,
        "Min() and Max()",
        "در این درس «Min() and Max()» را بررسی می‌کنیم؛ LINQ پرس‌وجوی یکپارچه روی مجموعه‌ها، XML و بانک اطلاعاتی فراهم می‌کند.",
        ["Min() and Max(): query syntax و method syntax دو شکل نوشتن LINQ هستند.", "Min() and Max(): اجرای deferred تا زمان enumeration به تعویق می‌افتد.", "کاربرد عملی: با Where، Select، OrderBy و GroupBy داده را پردازش کنید."],
        "using System;\nusing System.Linq;\n\nint[] numbers = { 5, 2, 9 };\nConsole.WriteLine($\"{numbers.Min()} {numbers.Max()}\");",
        "2 9",
        "برای جلوگیری از enumeration مکرر نتیجه را با ToList ذخیره کنید.",
        "csharp");

    add(667,
        "Any() and All()",
        "در این درس «Any() and All()» را بررسی می‌کنیم؛ LINQ پرس‌وجوی یکپارچه روی مجموعه‌ها، XML و بانک اطلاعاتی فراهم می‌کند.",
        ["Any() and All(): query syntax و method syntax دو شکل نوشتن LINQ هستند.", "Any() and All(): اجرای deferred تا زمان enumeration به تعویق می‌افتد.", "کاربرد عملی: با Where، Select، OrderBy و GroupBy داده را پردازش کنید."],
        "using System;\nusing System.Linq;\n\nint[] numbers = { 2, 4, 6 };\nConsole.WriteLine($\"anyOdd={numbers.Any(n => n % 2 != 0)} allEven={numbers.All(n => n % 2 == 0)}\");",
        "anyOdd=False allEven=True",
        "برای جلوگیری از enumeration مکرر نتیجه را با ToList ذخیره کنید.",
        "csharp");

    add(668,
        "First() and FirstOrDefault()",
        "در این درس «First() and FirstOrDefault()» را بررسی می‌کنیم؛ LINQ پرس‌وجوی یکپارچه روی مجموعه‌ها، XML و بانک اطلاعاتی فراهم می‌کند.",
        ["First() and FirstOrDefault(): query syntax و method syntax دو شکل نوشتن LINQ هستند.", "First() and FirstOrDefault(): اجرای deferred تا زمان enumeration به تعویق می‌افتد.", "کاربرد عملی: با Where، Select، OrderBy و GroupBy داده را پردازش کنید."],
        "using System;\nusing System.Linq;\n\nint[] empty = Array.Empty<int>();\nConsole.WriteLine(empty.FirstOrDefault());",
        "0",
        "برای جلوگیری از enumeration مکرر نتیجه را با ToList ذخیره کنید.",
        "csharp");

    add(669,
        "Single() and SingleOrDefault()",
        "در این درس «Single() and SingleOrDefault()» را بررسی می‌کنیم؛ LINQ پرس‌وجوی یکپارچه روی مجموعه‌ها، XML و بانک اطلاعاتی فراهم می‌کند.",
        ["Single() and SingleOrDefault(): query syntax و method syntax دو شکل نوشتن LINQ هستند.", "Single() and SingleOrDefault(): اجرای deferred تا زمان enumeration به تعویق می‌افتد.", "کاربرد عملی: با Where، Select، OrderBy و GroupBy داده را پردازش کنید."],
        "using System;\nusing System.Linq;\n\nint[] numbers = { 7 };\nConsole.WriteLine(numbers.Single());",
        "7",
        "برای جلوگیری از enumeration مکرر نتیجه را با ToList ذخیره کنید.",
        "csharp");

    add(670,
        "Select() and SelectMany()",
        "در این درس «Select() and SelectMany()» را بررسی می‌کنیم؛ LINQ پرس‌وجوی یکپارچه روی مجموعه‌ها، XML و بانک اطلاعاتی فراهم می‌کند.",
        ["Select() and SelectMany(): query syntax و method syntax دو شکل نوشتن LINQ هستند.", "Select() and SelectMany(): اجرای deferred تا زمان enumeration به تعویق می‌افتد.", "کاربرد عملی: با Where، Select، OrderBy و GroupBy داده را پردازش کنید."],
        "using System;\nusing System.Linq;\n\nint[][] data = { new[] { 1, 2 }, new[] { 3 } };\nvar flat = data.SelectMany(x => x).Select(x => x * 10);\nConsole.WriteLine(string.Join(\",\", flat));",
        "10,20,30",
        "برای جلوگیری از enumeration مکرر نتیجه را با ToList ذخیره کنید.",
        "csharp");

    add(671,
        "Where()",
        "در این درس «Where()» را بررسی می‌کنیم؛ LINQ پرس‌وجوی یکپارچه روی مجموعه‌ها، XML و بانک اطلاعاتی فراهم می‌کند.",
        ["Where(): query syntax و method syntax دو شکل نوشتن LINQ هستند.", "Where(): اجرای deferred تا زمان enumeration به تعویق می‌افتد.", "کاربرد عملی: با Where، Select، OrderBy و GroupBy داده را پردازش کنید."],
        "// Focus: Where()\nusing System;\nusing System.Linq;\n\nint[] numbers = { 1, 2, 3, 4, 5 };\nvar result = numbers.Where(n => n > 3);\nConsole.WriteLine(string.Join(\",\", result));",
        "4,5",
        "برای جلوگیری از enumeration مکرر نتیجه را با ToList ذخیره کنید.",
        "csharp");

    add(672,
        "OrderBy() and ThenBy()",
        "در این درس «OrderBy() and ThenBy()» را بررسی می‌کنیم؛ LINQ پرس‌وجوی یکپارچه روی مجموعه‌ها، XML و بانک اطلاعاتی فراهم می‌کند.",
        ["OrderBy() and ThenBy(): query syntax و method syntax دو شکل نوشتن LINQ هستند.", "OrderBy() and ThenBy(): اجرای deferred تا زمان enumeration به تعویق می‌افتد.", "کاربرد عملی: با Where، Select، OrderBy و GroupBy داده را پردازش کنید."],
        "using System;\nusing System.Linq;\n\nvar words = new[] { \"bb\", \"a\", \"cc\", \"b\" };\nvar result = words.OrderBy(w => w.Length).ThenBy(w => w);\nConsole.WriteLine(string.Join(\",\", result));",
        "a,b,bb,cc",
        "برای جلوگیری از enumeration مکرر نتیجه را با ToList ذخیره کنید.",
        "csharp");

    add(673,
        "GroupBy()",
        "در این درس «GroupBy()» را بررسی می‌کنیم؛ LINQ پرس‌وجوی یکپارچه روی مجموعه‌ها، XML و بانک اطلاعاتی فراهم می‌کند.",
        ["GroupBy(): query syntax و method syntax دو شکل نوشتن LINQ هستند.", "GroupBy(): اجرای deferred تا زمان enumeration به تعویق می‌افتد.", "کاربرد عملی: با Where، Select، OrderBy و GroupBy داده را پردازش کنید."],
        "using System;\nusing System.Linq;\n\nvar groups = new[] { 1, 2, 3, 4 }.GroupBy(n => n % 2);\nConsole.WriteLine(string.Join(\" \", groups.Select(g => $\"{g.Key}:{g.Count()}\")));",
        "1:2 0:2",
        "برای جلوگیری از enumeration مکرر نتیجه را با ToList ذخیره کنید.",
        "csharp");

    add(674,
        "Join() and GroupJoin()",
        "در این درس «Join() and GroupJoin()» را بررسی می‌کنیم؛ LINQ پرس‌وجوی یکپارچه روی مجموعه‌ها، XML و بانک اطلاعاتی فراهم می‌کند.",
        ["Join() and GroupJoin(): query syntax و method syntax دو شکل نوشتن LINQ هستند.", "Join() and GroupJoin(): اجرای deferred تا زمان enumeration به تعویق می‌افتد.", "کاربرد عملی: با Where، Select، OrderBy و GroupBy داده را پردازش کنید."],
        "using System;\nusing System.Linq;\n\nvar a = new[] { 1, 2 };\nvar b = new[] { 2, 3 };\nvar result = a.Join(b, x => x, y => y, (x, y) => x + y);\nConsole.WriteLine(string.Join(\",\", result));",
        "4",
        "برای جلوگیری از enumeration مکرر نتیجه را با ToList ذخیره کنید.",
        "csharp");

    add(675,
        "Distinct()",
        "در این درس «Distinct()» را بررسی می‌کنیم؛ LINQ پرس‌وجوی یکپارچه روی مجموعه‌ها، XML و بانک اطلاعاتی فراهم می‌کند.",
        ["Distinct(): query syntax و method syntax دو شکل نوشتن LINQ هستند.", "Distinct(): اجرای deferred تا زمان enumeration به تعویق می‌افتد.", "کاربرد عملی: با Where، Select، OrderBy و GroupBy داده را پردازش کنید."],
        "using System;\nusing System.Linq;\n\nint[] values = { 1, 2, 2, 3, 1 };\nConsole.WriteLine(string.Join(\",\", values.Distinct()));",
        "1,2,3",
        "برای جلوگیری از enumeration مکرر نتیجه را با ToList ذخیره کنید.",
        "csharp");

    add(676,
        "Skip() and Take()",
        "در این درس «Skip() and Take()» را بررسی می‌کنیم؛ LINQ پرس‌وجوی یکپارچه روی مجموعه‌ها، XML و بانک اطلاعاتی فراهم می‌کند.",
        ["Skip() and Take(): query syntax و method syntax دو شکل نوشتن LINQ هستند.", "Skip() and Take(): اجرای deferred تا زمان enumeration به تعویق می‌افتد.", "کاربرد عملی: با Where، Select، OrderBy و GroupBy داده را پردازش کنید."],
        "using System;\nusing System.Linq;\n\nint[] values = { 1, 2, 3, 4, 5 };\nConsole.WriteLine(string.Join(\",\", values.Skip(1).Take(3)));",
        "2,3,4",
        "برای جلوگیری از enumeration مکرر نتیجه را با ToList ذخیره کنید.",
        "csharp");

    add(677,
        "Aggregate()",
        "در این درس «Aggregate()» را بررسی می‌کنیم؛ LINQ پرس‌وجوی یکپارچه روی مجموعه‌ها، XML و بانک اطلاعاتی فراهم می‌کند.",
        ["Aggregate(): query syntax و method syntax دو شکل نوشتن LINQ هستند.", "Aggregate(): اجرای deferred تا زمان enumeration به تعویق می‌افتد.", "کاربرد عملی: با Where، Select، OrderBy و GroupBy داده را پردازش کنید."],
        "using System;\nusing System.Linq;\n\nint[] values = { 1, 2, 3, 4 };\nConsole.WriteLine(values.Aggregate((a, b) => a * b));",
        "24",
        "برای جلوگیری از enumeration مکرر نتیجه را با ToList ذخیره کنید.",
        "csharp");

    add(678,
        "ToList() and ToArray()",
        "در این درس «ToList() and ToArray()» را بررسی می‌کنیم؛ LINQ پرس‌وجوی یکپارچه روی مجموعه‌ها، XML و بانک اطلاعاتی فراهم می‌کند.",
        ["ToList() and ToArray(): query syntax و method syntax دو شکل نوشتن LINQ هستند.", "ToList() and ToArray(): اجرای deferred تا زمان enumeration به تعویق می‌افتد.", "کاربرد عملی: با Where، Select، OrderBy و GroupBy داده را پردازش کنید."],
        "using System;\nusing System.Linq;\n\nint[] values = { 1, 2, 3 };\nvar list = values.Where(n => n > 1).ToList();\nConsole.WriteLine($\"{list.Count} {list[0]}\");",
        "2 2",
        "برای جلوگیری از enumeration مکرر نتیجه را با ToList ذخیره کنید.",
        "csharp");

})();
