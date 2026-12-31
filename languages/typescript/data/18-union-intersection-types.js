(function () {
    const add = typescriptGroup("18. Union and Intersection Types");

    add(329,
        "Introduction to Union Types",
        "Introduction to Union Types: Union typeها «یکی از چند نوع» و intersection typeها «همهٔ چند نوع با هم» را مدل می‌کنند و ترکیب نوع‌ها را ممکن می‌سازند.",
        ["Introduction to Union Types: Union با | نوع‌های جایگزین را می‌سازد و برای استفادهٔ ایمن باید narrow شود؛ intersection با & ویژگی‌های چند نوع را در یک نوع جمع می‌کند.", "Introduction to Union Types: Discriminated union با یک ویژگی مشترک مانند kind یا type و بررسی exhaustive، کنترل جریان را دقیق و امن می‌کند.", "این درس بخشی از «18. Union and Intersection Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Introduction to Union Types\ntype Id = string | number;\nconst id: Id = 42;\nconsole.log(id);",
        "42",
        "به‌جای booleanهای پراکنده برای حالت‌ها، یک discriminating field و union از نوع‌های مشخص طراحی کن. (تمرین «Introduction to Union Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(330,
        "Union Type Syntax",
        "Union Type Syntax: Union typeها «یکی از چند نوع» و intersection typeها «همهٔ چند نوع با هم» را مدل می‌کنند و ترکیب نوع‌ها را ممکن می‌سازند.",
        ["Union Type Syntax: Union با | نوع‌های جایگزین را می‌سازد و برای استفادهٔ ایمن باید narrow شود؛ intersection با & ویژگی‌های چند نوع را در یک نوع جمع می‌کند.", "Union Type Syntax: Discriminated union با یک ویژگی مشترک مانند kind یا type و بررسی exhaustive، کنترل جریان را دقیق و امن می‌کند.", "این درس بخشی از «18. Union and Intersection Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Union Type Syntax\ntype Id = string | number;\nconst id: Id = 42;\nconsole.log(id);",
        "42",
        "به‌جای booleanهای پراکنده برای حالت‌ها، یک discriminating field و union از نوع‌های مشخص طراحی کن. (تمرین «Union Type Syntax» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(331,
        "Union Type Members",
        "Union Type Members: Union typeها «یکی از چند نوع» و intersection typeها «همهٔ چند نوع با هم» را مدل می‌کنند و ترکیب نوع‌ها را ممکن می‌سازند.",
        ["Union Type Members: Union با | نوع‌های جایگزین را می‌سازد و برای استفادهٔ ایمن باید narrow شود؛ intersection با & ویژگی‌های چند نوع را در یک نوع جمع می‌کند.", "Union Type Members: Discriminated union با یک ویژگی مشترک مانند kind یا type و بررسی exhaustive، کنترل جریان را دقیق و امن می‌کند.", "این درس بخشی از «18. Union and Intersection Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Union Type Members\ntype Id = string | number;\nconst id: Id = 42;\nconsole.log(id);",
        "42",
        "به‌جای booleanهای پراکنده برای حالت‌ها، یک discriminating field و union از نوع‌های مشخص طراحی کن. (تمرین «Union Type Members» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(332,
        "Union Types with Primitive Types",
        "Union Types with Primitive Types: Union typeها «یکی از چند نوع» و intersection typeها «همهٔ چند نوع با هم» را مدل می‌کنند و ترکیب نوع‌ها را ممکن می‌سازند.",
        ["Union Types with Primitive Types: Union با | نوع‌های جایگزین را می‌سازد و برای استفادهٔ ایمن باید narrow شود؛ intersection با & ویژگی‌های چند نوع را در یک نوع جمع می‌کند.", "Union Types with Primitive Types: Discriminated union با یک ویژگی مشترک مانند kind یا type و بررسی exhaustive، کنترل جریان را دقیق و امن می‌کند.", "این درس بخشی از «18. Union and Intersection Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Union Types with Primitive Types\nfunction format(value: string | number | boolean): string {\n  return String(value);\n}\nconsole.log(format(true));",
        "true",
        "به‌جای booleanهای پراکنده برای حالت‌ها، یک discriminating field و union از نوع‌های مشخص طراحی کن. (تمرین «Union Types with Primitive Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(333,
        "Union Types with Objects",
        "Union Types with Objects: Union typeها «یکی از چند نوع» و intersection typeها «همهٔ چند نوع با هم» را مدل می‌کنند و ترکیب نوع‌ها را ممکن می‌سازند.",
        ["Union Types with Objects: Union با | نوع‌های جایگزین را می‌سازد و برای استفادهٔ ایمن باید narrow شود؛ intersection با & ویژگی‌های چند نوع را در یک نوع جمع می‌کند.", "Union Types with Objects: Discriminated union با یک ویژگی مشترک مانند kind یا type و بررسی exhaustive، کنترل جریان را دقیق و امن می‌کند.", "این درس بخشی از «18. Union and Intersection Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Union Types with Objects\ntype Admin = { role: \"admin\"; permissions: string[] };\ntype Guest = { role: \"guest\" };\ntype User = Admin | Guest;\nconst user: User = { role: \"guest\" };\nconsole.log(user.role);",
        "guest",
        "به‌جای booleanهای پراکنده برای حالت‌ها، یک discriminating field و union از نوع‌های مشخص طراحی کن. (تمرین «Union Types with Objects» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(334,
        "Union Types with Functions",
        "Union Types with Functions: Union typeها «یکی از چند نوع» و intersection typeها «همهٔ چند نوع با هم» را مدل می‌کنند و ترکیب نوع‌ها را ممکن می‌سازند.",
        ["Union Types with Functions: Union با | نوع‌های جایگزین را می‌سازد و برای استفادهٔ ایمن باید narrow شود؛ intersection با & ویژگی‌های چند نوع را در یک نوع جمع می‌کند.", "Union Types with Functions: Discriminated union با یک ویژگی مشترک مانند kind یا type و بررسی exhaustive، کنترل جریان را دقیق و امن می‌کند.", "این درس بخشی از «18. Union and Intersection Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Union Types with Functions\ntype Formatter = (value: string) => string;\ntype LengthFn = (value: string) => number;\nfunction use(fn: Formatter | LengthFn, value: string): string | number {\n  return fn(value);\n}\nconst upper: Formatter = value => value.toUpperCase();\nconsole.log(use(upper, \"ts\"));",
        "TS",
        "به‌جای booleanهای پراکنده برای حالت‌ها، یک discriminating field و union از نوع‌های مشخص طراحی کن. (تمرین «Union Types with Functions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(335,
        "Union Type Narrowing",
        "Union Type Narrowing: Union typeها «یکی از چند نوع» و intersection typeها «همهٔ چند نوع با هم» را مدل می‌کنند و ترکیب نوع‌ها را ممکن می‌سازند.",
        ["Union Type Narrowing: Union با | نوع‌های جایگزین را می‌سازد و برای استفادهٔ ایمن باید narrow شود؛ intersection با & ویژگی‌های چند نوع را در یک نوع جمع می‌کند.", "Union Type Narrowing: Discriminated union با یک ویژگی مشترک مانند kind یا type و بررسی exhaustive، کنترل جریان را دقیق و امن می‌کند.", "این درس بخشی از «18. Union and Intersection Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Union Type Narrowing\nfunction format(value: string | number): string {\n  if (typeof value === \"number\") return value.toFixed(1);\n  return value.toUpperCase();\n}\nconsole.log(format(2));",
        "2.0",
        "به‌جای booleanهای پراکنده برای حالت‌ها، یک discriminating field و union از نوع‌های مشخص طراحی کن. (تمرین «Union Type Narrowing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(336,
        "Discriminated Unions",
        "Discriminated Unions: Union typeها «یکی از چند نوع» و intersection typeها «همهٔ چند نوع با هم» را مدل می‌کنند و ترکیب نوع‌ها را ممکن می‌سازند.",
        ["Discriminated Unions: Union با | نوع‌های جایگزین را می‌سازد و برای استفادهٔ ایمن باید narrow شود؛ intersection با & ویژگی‌های چند نوع را در یک نوع جمع می‌کند.", "Discriminated Unions: Discriminated union با یک ویژگی مشترک مانند kind یا type و بررسی exhaustive، کنترل جریان را دقیق و امن می‌کند.", "این درس بخشی از «18. Union and Intersection Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Discriminated Unions\ntype Shape = { kind: \"circle\"; radius: number } | { kind: \"square\"; size: number };\nfunction area(shape: Shape): number {\n  if (shape.kind === \"circle\") return 3 * shape.radius * shape.radius;\n  return shape.size * shape.size;\n}\nconsole.log(area({ kind: \"square\", size: 3 }));",
        "9",
        "به‌جای booleanهای پراکنده برای حالت‌ها، یک discriminating field و union از نوع‌های مشخص طراحی کن. (تمرین «Discriminated Unions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(337,
        "Tagged Unions",
        "Tagged Unions: Union typeها «یکی از چند نوع» و intersection typeها «همهٔ چند نوع با هم» را مدل می‌کنند و ترکیب نوع‌ها را ممکن می‌سازند.",
        ["Tagged Unions: Union با | نوع‌های جایگزین را می‌سازد و برای استفادهٔ ایمن باید narrow شود؛ intersection با & ویژگی‌های چند نوع را در یک نوع جمع می‌کند.", "Tagged Unions: Discriminated union با یک ویژگی مشترک مانند kind یا type و بررسی exhaustive، کنترل جریان را دقیق و امن می‌کند.", "این درس بخشی از «18. Union and Intersection Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Tagged Unions\ntype Result = { tag: \"ok\"; value: string } | { tag: \"error\"; message: string };\nconst result: Result = { tag: \"ok\", value: \"saved\" };\nconsole.log(result.tag === \"ok\" ? result.value : result.message);",
        "saved",
        "به‌جای booleanهای پراکنده برای حالت‌ها، یک discriminating field و union از نوع‌های مشخص طراحی کن. (تمرین «Tagged Unions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(338,
        "Exhaustive Union Checking",
        "Exhaustive Union Checking: Union typeها «یکی از چند نوع» و intersection typeها «همهٔ چند نوع با هم» را مدل می‌کنند و ترکیب نوع‌ها را ممکن می‌سازند.",
        ["Exhaustive Union Checking: Union با | نوع‌های جایگزین را می‌سازد و برای استفادهٔ ایمن باید narrow شود؛ intersection با & ویژگی‌های چند نوع را در یک نوع جمع می‌کند.", "Exhaustive Union Checking: Discriminated union با یک ویژگی مشترک مانند kind یا type و بررسی exhaustive، کنترل جریان را دقیق و امن می‌کند.", "این درس بخشی از «18. Union and Intersection Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Exhaustive Union Checking\ntype Action = { type: \"add\" } | { type: \"reset\" };\nfunction handle(action: Action): string {\n  switch (action.type) {\n    case \"add\": return \"added\";\n    case \"reset\": return \"reset\";\n    default: {\n      const neverAction: never = action;\n      return neverAction;\n    }\n  }\n}\nconsole.log(handle({ type: \"add\" }));",
        "added",
        "به‌جای booleanهای پراکنده برای حالت‌ها، یک discriminating field و union از نوع‌های مشخص طراحی کن. (تمرین «Exhaustive Union Checking» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(339,
        "Introduction to Intersection Types",
        "Introduction to Intersection Types: Union typeها «یکی از چند نوع» و intersection typeها «همهٔ چند نوع با هم» را مدل می‌کنند و ترکیب نوع‌ها را ممکن می‌سازند.",
        ["Introduction to Intersection Types: Union با | نوع‌های جایگزین را می‌سازد و برای استفادهٔ ایمن باید narrow شود؛ intersection با & ویژگی‌های چند نوع را در یک نوع جمع می‌کند.", "Introduction to Intersection Types: Discriminated union با یک ویژگی مشترک مانند kind یا type و بررسی exhaustive، کنترل جریان را دقیق و امن می‌کند.", "این درس بخشی از «18. Union and Intersection Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Introduction to Intersection Types\ntype Named = { name: string };\ntype Aged = { age: number };\ntype Person = Named & Aged;\nconst person: Person = { name: \"Ali\", age: 20 };\nconsole.log(person.name, person.age);",
        "Ali 20",
        "به‌جای booleanهای پراکنده برای حالت‌ها، یک discriminating field و union از نوع‌های مشخص طراحی کن. (تمرین «Introduction to Intersection Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(340,
        "Intersection Type Syntax",
        "Intersection Type Syntax: Union typeها «یکی از چند نوع» و intersection typeها «همهٔ چند نوع با هم» را مدل می‌کنند و ترکیب نوع‌ها را ممکن می‌سازند.",
        ["Intersection Type Syntax: Union با | نوع‌های جایگزین را می‌سازد و برای استفادهٔ ایمن باید narrow شود؛ intersection با & ویژگی‌های چند نوع را در یک نوع جمع می‌کند.", "Intersection Type Syntax: Discriminated union با یک ویژگی مشترک مانند kind یا type و بررسی exhaustive، کنترل جریان را دقیق و امن می‌کند.", "این درس بخشی از «18. Union and Intersection Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Intersection Type Syntax\ntype Named = { name: string };\ntype Aged = { age: number };\ntype Person = Named & Aged;\nconst person: Person = { name: \"Ali\", age: 20 };\nconsole.log(person.name, person.age);",
        "Ali 20",
        "به‌جای booleanهای پراکنده برای حالت‌ها، یک discriminating field و union از نوع‌های مشخص طراحی کن. (تمرین «Intersection Type Syntax» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(341,
        "Combining Object Types",
        "Combining Object Types: Union typeها «یکی از چند نوع» و intersection typeها «همهٔ چند نوع با هم» را مدل می‌کنند و ترکیب نوع‌ها را ممکن می‌سازند.",
        ["Combining Object Types: Union با | نوع‌های جایگزین را می‌سازد و برای استفادهٔ ایمن باید narrow شود؛ intersection با & ویژگی‌های چند نوع را در یک نوع جمع می‌کند.", "Combining Object Types: Discriminated union با یک ویژگی مشترک مانند kind یا type و بررسی exhaustive، کنترل جریان را دقیق و امن می‌کند.", "این درس بخشی از «18. Union and Intersection Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Combining Object Types\ntype Named = { name: string };\ntype Aged = { age: number };\ntype Person = Named & Aged;\nconst person: Person = { name: \"Ali\", age: 20 };\nconsole.log(person.name, person.age);",
        "Ali 20",
        "به‌جای booleanهای پراکنده برای حالت‌ها، یک discriminating field و union از نوع‌های مشخص طراحی کن. (تمرین «Combining Object Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(342,
        "Intersection Type Conflicts",
        "Intersection Type Conflicts: Union typeها «یکی از چند نوع» و intersection typeها «همهٔ چند نوع با هم» را مدل می‌کنند و ترکیب نوع‌ها را ممکن می‌سازند.",
        ["Intersection Type Conflicts: Union با | نوع‌های جایگزین را می‌سازد و برای استفادهٔ ایمن باید narrow شود؛ intersection با & ویژگی‌های چند نوع را در یک نوع جمع می‌کند.", "Intersection Type Conflicts: Discriminated union با یک ویژگی مشترک مانند kind یا type و بررسی exhaustive، کنترل جریان را دقیق و امن می‌کند.", "این درس بخشی از «18. Union and Intersection Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Intersection Type Conflicts\ntype Impossible = { id: string } & { id: number };\n// const value: Impossible = { id: 1 }; is rejected\nconsole.log(\"conflicting intersection is never\");",
        "conflicting intersection is never",
        "به‌جای booleanهای پراکنده برای حالت‌ها، یک discriminating field و union از نوع‌های مشخص طراحی کن. (تمرین «Intersection Type Conflicts» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(343,
        "Union vs Intersection Types",
        "Union vs Intersection Types: Union typeها «یکی از چند نوع» و intersection typeها «همهٔ چند نوع با هم» را مدل می‌کنند و ترکیب نوع‌ها را ممکن می‌سازند.",
        ["Union vs Intersection Types: Union با | نوع‌های جایگزین را می‌سازد و برای استفادهٔ ایمن باید narrow شود؛ intersection با & ویژگی‌های چند نوع را در یک نوع جمع می‌کند.", "Union vs Intersection Types: Discriminated union با یک ویژگی مشترک مانند kind یا type و بررسی exhaustive، کنترل جریان را دقیق و امن می‌کند.", "این درس بخشی از «18. Union and Intersection Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Union vs Intersection Types\ntype Union = { a: number } | { b: number };\ntype Both = { a: number } & { b: number };\nconst both: Both = { a: 1, b: 2 };\nconsole.log(both.a + both.b);",
        "3",
        "به‌جای booleanهای پراکنده برای حالت‌ها، یک discriminating field و union از نوع‌های مشخص طراحی کن. (تمرین «Union vs Intersection Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(344,
        "Type Composition Best Practices",
        "Type Composition Best Practices: Union typeها «یکی از چند نوع» و intersection typeها «همهٔ چند نوع با هم» را مدل می‌کنند و ترکیب نوع‌ها را ممکن می‌سازند.",
        ["Type Composition Best Practices: Union با | نوع‌های جایگزین را می‌سازد و برای استفادهٔ ایمن باید narrow شود؛ intersection با & ویژگی‌های چند نوع را در یک نوع جمع می‌کند.", "Type Composition Best Practices: Discriminated union با یک ویژگی مشترک مانند kind یا type و بررسی exhaustive، کنترل جریان را دقیق و امن می‌کند.", "این درس بخشی از «18. Union and Intersection Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Composition Best Practices\ntype Union = { a: number } | { b: number };\ntype Both = { a: number } & { b: number };\nconst both: Both = { a: 1, b: 2 };\nconsole.log(both.a + both.b);",
        "3",
        "به‌جای booleanهای پراکنده برای حالت‌ها، یک discriminating field و union از نوع‌های مشخص طراحی کن. (تمرین «Type Composition Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
