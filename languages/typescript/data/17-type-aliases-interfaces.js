(function () {
    const add = typescriptGroup("17. Type Aliases and Interfaces");

    add(305,
        "Introduction to Type Aliases",
        "Introduction to Type Aliases: Type alias و interface دو روش نام‌گذاری نوع‌ها هستند و هر کدام قابلیت‌های متفاوتی برای ترکیب و توسعهٔ نوع دارند.",
        ["Introduction to Type Aliases: Type alias می‌تواند به هر نوعی از جمله union، intersection و generic اشاره کند، در حالی که interface بیشتر برای شکل اشیاء و قراردادهای قابل توسعه استفاده می‌شود.", "Introduction to Type Aliases: Interface از extends و declaration merging پشتیبانی می‌کند و کلاس‌ها می‌توانند آن را implement کنند؛ هر دو از structural typing پیروی می‌کنند.", "این درس بخشی از «17. Type Aliases and Interfaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Introduction to Type Aliases\ntype UserId = string;\nconst id: UserId = \"u-1\";\nconsole.log(id);",
        "u-1",
        "برای قرارداد اشیاء و APIهای قابل توسعه interface و برای unionها، typeهای ترکیبی و genericهای پیچیده type alias را انتخاب کن. (تمرین «Introduction to Type Aliases» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(306,
        "Creating Type Aliases",
        "Creating Type Aliases: Type alias و interface دو روش نام‌گذاری نوع‌ها هستند و هر کدام قابلیت‌های متفاوتی برای ترکیب و توسعهٔ نوع دارند.",
        ["Creating Type Aliases: Type alias می‌تواند به هر نوعی از جمله union، intersection و generic اشاره کند، در حالی که interface بیشتر برای شکل اشیاء و قراردادهای قابل توسعه استفاده می‌شود.", "Creating Type Aliases: Interface از extends و declaration merging پشتیبانی می‌کند و کلاس‌ها می‌توانند آن را implement کنند؛ هر دو از structural typing پیروی می‌کنند.", "این درس بخشی از «17. Type Aliases and Interfaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Creating Type Aliases\ntype UserId = string;\nconst id: UserId = \"u-1\";\nconsole.log(id);",
        "u-1",
        "برای قرارداد اشیاء و APIهای قابل توسعه interface و برای unionها، typeهای ترکیبی و genericهای پیچیده type alias را انتخاب کن. (تمرین «Creating Type Aliases» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(307,
        "Primitive Type Aliases",
        "Primitive Type Aliases: Type alias و interface دو روش نام‌گذاری نوع‌ها هستند و هر کدام قابلیت‌های متفاوتی برای ترکیب و توسعهٔ نوع دارند.",
        ["Primitive Type Aliases: Type alias می‌تواند به هر نوعی از جمله union، intersection و generic اشاره کند، در حالی که interface بیشتر برای شکل اشیاء و قراردادهای قابل توسعه استفاده می‌شود.", "Primitive Type Aliases: Interface از extends و declaration merging پشتیبانی می‌کند و کلاس‌ها می‌توانند آن را implement کنند؛ هر دو از structural typing پیروی می‌کنند.", "این درس بخشی از «17. Type Aliases and Interfaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Primitive Type Aliases\ntype UserId = string;\nconst id: UserId = \"u-1\";\nconsole.log(id);",
        "u-1",
        "برای قرارداد اشیاء و APIهای قابل توسعه interface و برای unionها، typeهای ترکیبی و genericهای پیچیده type alias را انتخاب کن. (تمرین «Primitive Type Aliases» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(308,
        "Object Type Aliases",
        "Object Type Aliases: Type alias و interface دو روش نام‌گذاری نوع‌ها هستند و هر کدام قابلیت‌های متفاوتی برای ترکیب و توسعهٔ نوع دارند.",
        ["Object Type Aliases: Type alias می‌تواند به هر نوعی از جمله union، intersection و generic اشاره کند، در حالی که interface بیشتر برای شکل اشیاء و قراردادهای قابل توسعه استفاده می‌شود.", "Object Type Aliases: Interface از extends و declaration merging پشتیبانی می‌کند و کلاس‌ها می‌توانند آن را implement کنند؛ هر دو از structural typing پیروی می‌کنند.", "این درس بخشی از «17. Type Aliases and Interfaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Object Type Aliases\ntype Point = { x: number; y: number };\nconst point: Point = { x: 1, y: 2 };\nconsole.log(point.x + point.y);",
        "3",
        "برای قرارداد اشیاء و APIهای قابل توسعه interface و برای unionها، typeهای ترکیبی و genericهای پیچیده type alias را انتخاب کن. (تمرین «Object Type Aliases» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(309,
        "Union Type Aliases",
        "Union Type Aliases: Type alias و interface دو روش نام‌گذاری نوع‌ها هستند و هر کدام قابلیت‌های متفاوتی برای ترکیب و توسعهٔ نوع دارند.",
        ["Union Type Aliases: Type alias می‌تواند به هر نوعی از جمله union، intersection و generic اشاره کند، در حالی که interface بیشتر برای شکل اشیاء و قراردادهای قابل توسعه استفاده می‌شود.", "Union Type Aliases: Interface از extends و declaration merging پشتیبانی می‌کند و کلاس‌ها می‌توانند آن را implement کنند؛ هر دو از structural typing پیروی می‌کنند.", "این درس بخشی از «17. Type Aliases and Interfaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Union Type Aliases\ntype Result = string | number;\nconst result: Result = 42;\nconsole.log(result);",
        "42",
        "برای قرارداد اشیاء و APIهای قابل توسعه interface و برای unionها، typeهای ترکیبی و genericهای پیچیده type alias را انتخاب کن. (تمرین «Union Type Aliases» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(310,
        "Intersection Type Aliases",
        "Intersection Type Aliases: Type alias و interface دو روش نام‌گذاری نوع‌ها هستند و هر کدام قابلیت‌های متفاوتی برای ترکیب و توسعهٔ نوع دارند.",
        ["Intersection Type Aliases: Type alias می‌تواند به هر نوعی از جمله union، intersection و generic اشاره کند، در حالی که interface بیشتر برای شکل اشیاء و قراردادهای قابل توسعه استفاده می‌شود.", "Intersection Type Aliases: Interface از extends و declaration merging پشتیبانی می‌کند و کلاس‌ها می‌توانند آن را implement کنند؛ هر دو از structural typing پیروی می‌کنند.", "این درس بخشی از «17. Type Aliases and Interfaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Intersection Type Aliases\ntype Named = { name: string };\ntype Aged = { age: number };\ntype Person = Named & Aged;\nconst person: Person = { name: \"Ali\", age: 20 };\nconsole.log(person.name, person.age);",
        "Ali 20",
        "برای قرارداد اشیاء و APIهای قابل توسعه interface و برای unionها، typeهای ترکیبی و genericهای پیچیده type alias را انتخاب کن. (تمرین «Intersection Type Aliases» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(311,
        "Generic Type Aliases",
        "Generic Type Aliases: Type alias و interface دو روش نام‌گذاری نوع‌ها هستند و هر کدام قابلیت‌های متفاوتی برای ترکیب و توسعهٔ نوع دارند.",
        ["Generic Type Aliases: Type alias می‌تواند به هر نوعی از جمله union، intersection و generic اشاره کند، در حالی که interface بیشتر برای شکل اشیاء و قراردادهای قابل توسعه استفاده می‌شود.", "Generic Type Aliases: Interface از extends و declaration merging پشتیبانی می‌کند و کلاس‌ها می‌توانند آن را implement کنند؛ هر دو از structural typing پیروی می‌کنند.", "این درس بخشی از «17. Type Aliases and Interfaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Generic Type Aliases\ntype Box<T> = { value: T };\nconst box: Box<number> = { value: 5 };\nconsole.log(box.value);",
        "5",
        "برای قرارداد اشیاء و APIهای قابل توسعه interface و برای unionها، typeهای ترکیبی و genericهای پیچیده type alias را انتخاب کن. (تمرین «Generic Type Aliases» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(312,
        "Recursive Type Aliases",
        "Recursive Type Aliases: Type alias و interface دو روش نام‌گذاری نوع‌ها هستند و هر کدام قابلیت‌های متفاوتی برای ترکیب و توسعهٔ نوع دارند.",
        ["Recursive Type Aliases: Type alias می‌تواند به هر نوعی از جمله union، intersection و generic اشاره کند، در حالی که interface بیشتر برای شکل اشیاء و قراردادهای قابل توسعه استفاده می‌شود.", "Recursive Type Aliases: Interface از extends و declaration merging پشتیبانی می‌کند و کلاس‌ها می‌توانند آن را implement کنند؛ هر دو از structural typing پیروی می‌کنند.", "این درس بخشی از «17. Type Aliases and Interfaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Recursive Type Aliases\ntype Json = string | number | boolean | null | Json[] | { [key: string]: Json };\nconst value: Json = { name: \"Ali\", tags: [\"ts\"] };\nconsole.log(JSON.stringify(value));",
        "{\"name\":\"Ali\",\"tags\":[\"ts\"]}",
        "برای قرارداد اشیاء و APIهای قابل توسعه interface و برای unionها، typeهای ترکیبی و genericهای پیچیده type alias را انتخاب کن. (تمرین «Recursive Type Aliases» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(313,
        "Introduction to Interfaces",
        "Introduction to Interfaces: Type alias و interface دو روش نام‌گذاری نوع‌ها هستند و هر کدام قابلیت‌های متفاوتی برای ترکیب و توسعهٔ نوع دارند.",
        ["Introduction to Interfaces: Type alias می‌تواند به هر نوعی از جمله union، intersection و generic اشاره کند، در حالی که interface بیشتر برای شکل اشیاء و قراردادهای قابل توسعه استفاده می‌شود.", "Introduction to Interfaces: Interface از extends و declaration merging پشتیبانی می‌کند و کلاس‌ها می‌توانند آن را implement کنند؛ هر دو از structural typing پیروی می‌کنند.", "این درس بخشی از «17. Type Aliases and Interfaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Introduction to Interfaces\ninterface User {\n  readonly id: number;\n  name: string;\n  nickname?: string;\n  greet(): string;\n}\nconst user: User = { id: 1, name: \"Ali\", greet() { return \"Hi \" + this.name; } };\nconsole.log(user.greet());",
        "Hi Ali",
        "برای قرارداد اشیاء و APIهای قابل توسعه interface و برای unionها، typeهای ترکیبی و genericهای پیچیده type alias را انتخاب کن. (تمرین «Introduction to Interfaces» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(314,
        "Creating Interfaces",
        "Creating Interfaces: Type alias و interface دو روش نام‌گذاری نوع‌ها هستند و هر کدام قابلیت‌های متفاوتی برای ترکیب و توسعهٔ نوع دارند.",
        ["Creating Interfaces: Type alias می‌تواند به هر نوعی از جمله union، intersection و generic اشاره کند، در حالی که interface بیشتر برای شکل اشیاء و قراردادهای قابل توسعه استفاده می‌شود.", "Creating Interfaces: Interface از extends و declaration merging پشتیبانی می‌کند و کلاس‌ها می‌توانند آن را implement کنند؛ هر دو از structural typing پیروی می‌کنند.", "این درس بخشی از «17. Type Aliases and Interfaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Creating Interfaces\ninterface User {\n  readonly id: number;\n  name: string;\n  nickname?: string;\n  greet(): string;\n}\nconst user: User = { id: 1, name: \"Ali\", greet() { return \"Hi \" + this.name; } };\nconsole.log(user.greet());",
        "Hi Ali",
        "برای قرارداد اشیاء و APIهای قابل توسعه interface و برای unionها، typeهای ترکیبی و genericهای پیچیده type alias را انتخاب کن. (تمرین «Creating Interfaces» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(315,
        "Interface Properties",
        "Interface Properties: Type alias و interface دو روش نام‌گذاری نوع‌ها هستند و هر کدام قابلیت‌های متفاوتی برای ترکیب و توسعهٔ نوع دارند.",
        ["Interface Properties: Type alias می‌تواند به هر نوعی از جمله union، intersection و generic اشاره کند، در حالی که interface بیشتر برای شکل اشیاء و قراردادهای قابل توسعه استفاده می‌شود.", "Interface Properties: Interface از extends و declaration merging پشتیبانی می‌کند و کلاس‌ها می‌توانند آن را implement کنند؛ هر دو از structural typing پیروی می‌کنند.", "این درس بخشی از «17. Type Aliases and Interfaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Interface Properties\ninterface User {\n  readonly id: number;\n  name: string;\n  nickname?: string;\n  greet(): string;\n}\nconst user: User = { id: 1, name: \"Ali\", greet() { return \"Hi \" + this.name; } };\nconsole.log(user.greet());",
        "Hi Ali",
        "برای قرارداد اشیاء و APIهای قابل توسعه interface و برای unionها، typeهای ترکیبی و genericهای پیچیده type alias را انتخاب کن. (تمرین «Interface Properties» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(316,
        "Optional Interface Properties",
        "Optional Interface Properties: Type alias و interface دو روش نام‌گذاری نوع‌ها هستند و هر کدام قابلیت‌های متفاوتی برای ترکیب و توسعهٔ نوع دارند.",
        ["Optional Interface Properties: Type alias می‌تواند به هر نوعی از جمله union، intersection و generic اشاره کند، در حالی که interface بیشتر برای شکل اشیاء و قراردادهای قابل توسعه استفاده می‌شود.", "Optional Interface Properties: Interface از extends و declaration merging پشتیبانی می‌کند و کلاس‌ها می‌توانند آن را implement کنند؛ هر دو از structural typing پیروی می‌کنند.", "این درس بخشی از «17. Type Aliases and Interfaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Optional Interface Properties\ninterface User {\n  readonly id: number;\n  name: string;\n  nickname?: string;\n  greet(): string;\n}\nconst user: User = { id: 1, name: \"Ali\", greet() { return \"Hi \" + this.name; } };\nconsole.log(user.greet());",
        "Hi Ali",
        "برای قرارداد اشیاء و APIهای قابل توسعه interface و برای unionها، typeهای ترکیبی و genericهای پیچیده type alias را انتخاب کن. (تمرین «Optional Interface Properties» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(317,
        "Readonly Interface Properties",
        "Readonly Interface Properties: Type alias و interface دو روش نام‌گذاری نوع‌ها هستند و هر کدام قابلیت‌های متفاوتی برای ترکیب و توسعهٔ نوع دارند.",
        ["Readonly Interface Properties: Type alias می‌تواند به هر نوعی از جمله union، intersection و generic اشاره کند، در حالی که interface بیشتر برای شکل اشیاء و قراردادهای قابل توسعه استفاده می‌شود.", "Readonly Interface Properties: Interface از extends و declaration merging پشتیبانی می‌کند و کلاس‌ها می‌توانند آن را implement کنند؛ هر دو از structural typing پیروی می‌کنند.", "این درس بخشی از «17. Type Aliases and Interfaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Readonly Interface Properties\ninterface User {\n  readonly id: number;\n  name: string;\n  nickname?: string;\n  greet(): string;\n}\nconst user: User = { id: 1, name: \"Ali\", greet() { return \"Hi \" + this.name; } };\nconsole.log(user.greet());",
        "Hi Ali",
        "برای قرارداد اشیاء و APIهای قابل توسعه interface و برای unionها، typeهای ترکیبی و genericهای پیچیده type alias را انتخاب کن. (تمرین «Readonly Interface Properties» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(318,
        "Interface Methods",
        "Interface Methods: Type alias و interface دو روش نام‌گذاری نوع‌ها هستند و هر کدام قابلیت‌های متفاوتی برای ترکیب و توسعهٔ نوع دارند.",
        ["Interface Methods: Type alias می‌تواند به هر نوعی از جمله union، intersection و generic اشاره کند، در حالی که interface بیشتر برای شکل اشیاء و قراردادهای قابل توسعه استفاده می‌شود.", "Interface Methods: Interface از extends و declaration merging پشتیبانی می‌کند و کلاس‌ها می‌توانند آن را implement کنند؛ هر دو از structural typing پیروی می‌کنند.", "این درس بخشی از «17. Type Aliases and Interfaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Interface Methods\ninterface User {\n  readonly id: number;\n  name: string;\n  nickname?: string;\n  greet(): string;\n}\nconst user: User = { id: 1, name: \"Ali\", greet() { return \"Hi \" + this.name; } };\nconsole.log(user.greet());",
        "Hi Ali",
        "برای قرارداد اشیاء و APIهای قابل توسعه interface و برای unionها، typeهای ترکیبی و genericهای پیچیده type alias را انتخاب کن. (تمرین «Interface Methods» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(319,
        "Function Interfaces",
        "Function Interfaces: Type alias و interface دو روش نام‌گذاری نوع‌ها هستند و هر کدام قابلیت‌های متفاوتی برای ترکیب و توسعهٔ نوع دارند.",
        ["Function Interfaces: Type alias می‌تواند به هر نوعی از جمله union، intersection و generic اشاره کند، در حالی که interface بیشتر برای شکل اشیاء و قراردادهای قابل توسعه استفاده می‌شود.", "Function Interfaces: Interface از extends و declaration merging پشتیبانی می‌کند و کلاس‌ها می‌توانند آن را implement کنند؛ هر دو از structural typing پیروی می‌کنند.", "این درس بخشی از «17. Type Aliases and Interfaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Function Interfaces\ninterface Formatter { (value: string): string; }\nconst upper: Formatter = value => value.toUpperCase();\nconsole.log(upper(\"ts\"));",
        "TS",
        "برای قرارداد اشیاء و APIهای قابل توسعه interface و برای unionها، typeهای ترکیبی و genericهای پیچیده type alias را انتخاب کن. (تمرین «Function Interfaces» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(320,
        "Indexable Interfaces",
        "Indexable Interfaces: Type alias و interface دو روش نام‌گذاری نوع‌ها هستند و هر کدام قابلیت‌های متفاوتی برای ترکیب و توسعهٔ نوع دارند.",
        ["Indexable Interfaces: Type alias می‌تواند به هر نوعی از جمله union، intersection و generic اشاره کند، در حالی که interface بیشتر برای شکل اشیاء و قراردادهای قابل توسعه استفاده می‌شود.", "Indexable Interfaces: Interface از extends و declaration merging پشتیبانی می‌کند و کلاس‌ها می‌توانند آن را implement کنند؛ هر دو از structural typing پیروی می‌کنند.", "این درس بخشی از «17. Type Aliases and Interfaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Indexable Interfaces\ninterface Dictionary { [key: string]: number; }\nconst dictionary: Dictionary = { a: 1 };\nconsole.log(dictionary.a);",
        "1",
        "برای قرارداد اشیاء و APIهای قابل توسعه interface و برای unionها، typeهای ترکیبی و genericهای پیچیده type alias را انتخاب کن. (تمرین «Indexable Interfaces» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(321,
        "Extending Interfaces",
        "Extending Interfaces: Type alias و interface دو روش نام‌گذاری نوع‌ها هستند و هر کدام قابلیت‌های متفاوتی برای ترکیب و توسعهٔ نوع دارند.",
        ["Extending Interfaces: Type alias می‌تواند به هر نوعی از جمله union، intersection و generic اشاره کند، در حالی که interface بیشتر برای شکل اشیاء و قراردادهای قابل توسعه استفاده می‌شود.", "Extending Interfaces: Interface از extends و declaration merging پشتیبانی می‌کند و کلاس‌ها می‌توانند آن را implement کنند؛ هر دو از structural typing پیروی می‌کنند.", "این درس بخشی از «17. Type Aliases and Interfaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Extending Interfaces\ninterface Person { name: string; }\ninterface Employee extends Person { role: string; }\nconst employee: Employee = { name: \"Sara\", role: \"developer\" };\nconsole.log(employee.name, employee.role);",
        "Sara developer",
        "برای قرارداد اشیاء و APIهای قابل توسعه interface و برای unionها، typeهای ترکیبی و genericهای پیچیده type alias را انتخاب کن. (تمرین «Extending Interfaces» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(322,
        "Multiple Interface Inheritance",
        "Multiple Interface Inheritance: Type alias و interface دو روش نام‌گذاری نوع‌ها هستند و هر کدام قابلیت‌های متفاوتی برای ترکیب و توسعهٔ نوع دارند.",
        ["Multiple Interface Inheritance: Type alias می‌تواند به هر نوعی از جمله union، intersection و generic اشاره کند، در حالی که interface بیشتر برای شکل اشیاء و قراردادهای قابل توسعه استفاده می‌شود.", "Multiple Interface Inheritance: Interface از extends و declaration merging پشتیبانی می‌کند و کلاس‌ها می‌توانند آن را implement کنند؛ هر دو از structural typing پیروی می‌کنند.", "این درس بخشی از «17. Type Aliases and Interfaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Multiple Interface Inheritance\ninterface A { a: number; }\ninterface B { b: number; }\ninterface C extends A, B { c: number; }\nconst value: C = { a: 1, b: 2, c: 3 };\nconsole.log(value.a + value.b + value.c);",
        "6",
        "برای قرارداد اشیاء و APIهای قابل توسعه interface و برای unionها، typeهای ترکیبی و genericهای پیچیده type alias را انتخاب کن. (تمرین «Multiple Interface Inheritance» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(323,
        "Interface Implementation",
        "Interface Implementation: Type alias و interface دو روش نام‌گذاری نوع‌ها هستند و هر کدام قابلیت‌های متفاوتی برای ترکیب و توسعهٔ نوع دارند.",
        ["Interface Implementation: Type alias می‌تواند به هر نوعی از جمله union، intersection و generic اشاره کند، در حالی که interface بیشتر برای شکل اشیاء و قراردادهای قابل توسعه استفاده می‌شود.", "Interface Implementation: Interface از extends و declaration merging پشتیبانی می‌کند و کلاس‌ها می‌توانند آن را implement کنند؛ هر دو از structural typing پیروی می‌کنند.", "این درس بخشی از «17. Type Aliases and Interfaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Interface Implementation\ninterface Printable { print(): string; }\nclass Report implements Printable { print() { return \"report\"; } }\nconsole.log(new Report().print());",
        "report",
        "برای قرارداد اشیاء و APIهای قابل توسعه interface و برای unionها، typeهای ترکیبی و genericهای پیچیده type alias را انتخاب کن. (تمرین «Interface Implementation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(324,
        "Interface Declaration Merging",
        "Interface Declaration Merging: Type alias و interface دو روش نام‌گذاری نوع‌ها هستند و هر کدام قابلیت‌های متفاوتی برای ترکیب و توسعهٔ نوع دارند.",
        ["Interface Declaration Merging: Type alias می‌تواند به هر نوعی از جمله union، intersection و generic اشاره کند، در حالی که interface بیشتر برای شکل اشیاء و قراردادهای قابل توسعه استفاده می‌شود.", "Interface Declaration Merging: Interface از extends و declaration merging پشتیبانی می‌کند و کلاس‌ها می‌توانند آن را implement کنند؛ هر دو از structural typing پیروی می‌کنند.", "این درس بخشی از «17. Type Aliases and Interfaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Interface Declaration Merging\ninterface Config { name: string; }\ninterface Config { version: number; }\nconst config: Config = { name: \"app\", version: 2 };\nconsole.log(config.name, config.version);",
        "app 2",
        "برای قرارداد اشیاء و APIهای قابل توسعه interface و برای unionها، typeهای ترکیبی و genericهای پیچیده type alias را انتخاب کن. (تمرین «Interface Declaration Merging» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(325,
        "Extending Type Aliases",
        "Extending Type Aliases: Type alias و interface دو روش نام‌گذاری نوع‌ها هستند و هر کدام قابلیت‌های متفاوتی برای ترکیب و توسعهٔ نوع دارند.",
        ["Extending Type Aliases: Type alias می‌تواند به هر نوعی از جمله union، intersection و generic اشاره کند، در حالی که interface بیشتر برای شکل اشیاء و قراردادهای قابل توسعه استفاده می‌شود.", "Extending Type Aliases: Interface از extends و declaration merging پشتیبانی می‌کند و کلاس‌ها می‌توانند آن را implement کنند؛ هر دو از structural typing پیروی می‌کنند.", "این درس بخشی از «17. Type Aliases and Interfaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Extending Type Aliases\ntype Base = { id: number; };\ninterface User extends Base { name: string; }\nconst user: User = { id: 1, name: \"Ali\" };\nconsole.log(user.id, user.name);",
        "1 Ali",
        "برای قرارداد اشیاء و APIهای قابل توسعه interface و برای unionها، typeهای ترکیبی و genericهای پیچیده type alias را انتخاب کن. (تمرین «Extending Type Aliases» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(326,
        "Type Alias vs Interface",
        "Type Alias vs Interface: Type alias و interface دو روش نام‌گذاری نوع‌ها هستند و هر کدام قابلیت‌های متفاوتی برای ترکیب و توسعهٔ نوع دارند.",
        ["Type Alias vs Interface: Type alias می‌تواند به هر نوعی از جمله union، intersection و generic اشاره کند، در حالی که interface بیشتر برای شکل اشیاء و قراردادهای قابل توسعه استفاده می‌شود.", "Type Alias vs Interface: Interface از extends و declaration merging پشتیبانی می‌کند و کلاس‌ها می‌توانند آن را implement کنند؛ هر دو از structural typing پیروی می‌کنند.", "این درس بخشی از «17. Type Aliases and Interfaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Alias vs Interface\ntype Id = string | number;\ninterface Entity { id: Id; }\nconst entity: Entity = { id: 7 };\nconsole.log(entity.id);",
        "7",
        "برای قرارداد اشیاء و APIهای قابل توسعه interface و برای unionها، typeهای ترکیبی و genericهای پیچیده type alias را انتخاب کن. (تمرین «Type Alias vs Interface» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(327,
        "Interfaces and Structural Typing",
        "Interfaces and Structural Typing: Type alias و interface دو روش نام‌گذاری نوع‌ها هستند و هر کدام قابلیت‌های متفاوتی برای ترکیب و توسعهٔ نوع دارند.",
        ["Interfaces and Structural Typing: Type alias می‌تواند به هر نوعی از جمله union، intersection و generic اشاره کند، در حالی که interface بیشتر برای شکل اشیاء و قراردادهای قابل توسعه استفاده می‌شود.", "Interfaces and Structural Typing: Interface از extends و declaration merging پشتیبانی می‌کند و کلاس‌ها می‌توانند آن را implement کنند؛ هر دو از structural typing پیروی می‌کنند.", "این درس بخشی از «17. Type Aliases and Interfaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Interfaces and Structural Typing\ninterface Point { x: number; y: number; }\nconst source = { x: 1, y: 2, z: 3 };\nconst point: Point = source;\nconsole.log(point.x, point.y);",
        "1 2",
        "برای قرارداد اشیاء و APIهای قابل توسعه interface و برای unionها، typeهای ترکیبی و genericهای پیچیده type alias را انتخاب کن. (تمرین «Interfaces and Structural Typing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(328,
        "Interface Best Practices",
        "Interface Best Practices: Type alias و interface دو روش نام‌گذاری نوع‌ها هستند و هر کدام قابلیت‌های متفاوتی برای ترکیب و توسعهٔ نوع دارند.",
        ["Interface Best Practices: Type alias می‌تواند به هر نوعی از جمله union، intersection و generic اشاره کند، در حالی که interface بیشتر برای شکل اشیاء و قراردادهای قابل توسعه استفاده می‌شود.", "Interface Best Practices: Interface از extends و declaration merging پشتیبانی می‌کند و کلاس‌ها می‌توانند آن را implement کنند؛ هر دو از structural typing پیروی می‌کنند.", "این درس بخشی از «17. Type Aliases and Interfaces» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Interface Best Practices\ninterface Point { x: number; y: number; }\nconst source = { x: 1, y: 2, z: 3 };\nconst point: Point = source;\nconsole.log(point.x, point.y);",
        "1 2",
        "برای قرارداد اشیاء و APIهای قابل توسعه interface و برای unionها، typeهای ترکیبی و genericهای پیچیده type alias را انتخاب کن. (تمرین «Interface Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
