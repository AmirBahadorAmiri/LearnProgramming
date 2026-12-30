(function () {
    const add = swiftGroup("26. Swift Protocols");

    add(863,
        "Swift Protocols",
        "Swift Protocols: Protocol در Swift قراردادی از property، method، initializer و subscript است که نوع‌ها آن را می‌پذیرند و می‌توانند پیاده‌سازی پیش‌فرض بگیرند.",
        ["Swift Protocols: Protocolها با extension پیاده‌سازی پیش‌فرض، composition، associatedtype و conditional conformance به دست می‌آورند.", "Swift Protocols: Swift با some و any تفاوت opaque type و existential را مشخص می‌کند و برنامه‌نویسی protocol-oriented را ممکن می‌سازد.", "این درس بخشی از «26. Swift Protocols» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Swift Protocols\nprotocol Greeter {\n    var name: String { get }\n    func greet() -> String\n}\nstruct Person: Greeter {\n    let name: String\n    func greet() -> String { \"Hello, \\(name)\" }\n}\nprint(Person(name: \"Ali\").greet())",
        "Hello, Ali",
        "قراردادهای کوچک و متمرکز تعریف کن و رفتار مشترک را در protocol extension قرار بده. (تمرین «Swift Protocols» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(864,
        "What is a Protocol?",
        "What is a Protocol?: Protocol در Swift قراردادی از property، method، initializer و subscript است که نوع‌ها آن را می‌پذیرند و می‌توانند پیاده‌سازی پیش‌فرض بگیرند.",
        ["What is a Protocol?: Protocolها با extension پیاده‌سازی پیش‌فرض، composition، associatedtype و conditional conformance به دست می‌آورند.", "What is a Protocol?: Swift با some و any تفاوت opaque type و existential را مشخص می‌کند و برنامه‌نویسی protocol-oriented را ممکن می‌سازد.", "این درس بخشی از «26. Swift Protocols» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// What is a Protocol?\nprotocol Greeter {\n    var name: String { get }\n    func greet() -> String\n}\nstruct Person: Greeter {\n    let name: String\n    func greet() -> String { \"Hello, \\(name)\" }\n}\nprint(Person(name: \"Ali\").greet())",
        "Hello, Ali",
        "قراردادهای کوچک و متمرکز تعریف کن و رفتار مشترک را در protocol extension قرار بده. (تمرین «What is a Protocol?» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(865,
        "Defining Protocols",
        "Defining Protocols: Protocol در Swift قراردادی از property، method، initializer و subscript است که نوع‌ها آن را می‌پذیرند و می‌توانند پیاده‌سازی پیش‌فرض بگیرند.",
        ["Defining Protocols: Protocolها با extension پیاده‌سازی پیش‌فرض، composition، associatedtype و conditional conformance به دست می‌آورند.", "Defining Protocols: Swift با some و any تفاوت opaque type و existential را مشخص می‌کند و برنامه‌نویسی protocol-oriented را ممکن می‌سازد.", "این درس بخشی از «26. Swift Protocols» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Defining Protocols\nprotocol Greeter {\n    var name: String { get }\n    func greet() -> String\n}\nstruct Person: Greeter {\n    let name: String\n    func greet() -> String { \"Hello, \\(name)\" }\n}\nprint(Person(name: \"Ali\").greet())",
        "Hello, Ali",
        "قراردادهای کوچک و متمرکز تعریف کن و رفتار مشترک را در protocol extension قرار بده. (تمرین «Defining Protocols» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(866,
        "Protocol Requirements",
        "Protocol Requirements: Protocol در Swift قراردادی از property، method، initializer و subscript است که نوع‌ها آن را می‌پذیرند و می‌توانند پیاده‌سازی پیش‌فرض بگیرند.",
        ["Protocol Requirements: Protocolها با extension پیاده‌سازی پیش‌فرض، composition، associatedtype و conditional conformance به دست می‌آورند.", "Protocol Requirements: Swift با some و any تفاوت opaque type و existential را مشخص می‌کند و برنامه‌نویسی protocol-oriented را ممکن می‌سازد.", "این درس بخشی از «26. Swift Protocols» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Protocol Requirements\nprotocol Greeter {\n    var name: String { get }\n    func greet() -> String\n}\nstruct Person: Greeter {\n    let name: String\n    func greet() -> String { \"Hello, \\(name)\" }\n}\nprint(Person(name: \"Ali\").greet())",
        "Hello, Ali",
        "قراردادهای کوچک و متمرکز تعریف کن و رفتار مشترک را در protocol extension قرار بده. (تمرین «Protocol Requirements» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(867,
        "Property Requirements",
        "Property Requirements: Protocol در Swift قراردادی از property، method، initializer و subscript است که نوع‌ها آن را می‌پذیرند و می‌توانند پیاده‌سازی پیش‌فرض بگیرند.",
        ["Property Requirements: Protocolها با extension پیاده‌سازی پیش‌فرض، composition، associatedtype و conditional conformance به دست می‌آورند.", "Property Requirements: Swift با some و any تفاوت opaque type و existential را مشخص می‌کند و برنامه‌نویسی protocol-oriented را ممکن می‌سازد.", "این درس بخشی از «26. Swift Protocols» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Property Requirements\nprotocol Greeter {\n    var name: String { get }\n    func greet() -> String\n}\nstruct Person: Greeter {\n    let name: String\n    func greet() -> String { \"Hello, \\(name)\" }\n}\nprint(Person(name: \"Ali\").greet())",
        "Hello, Ali",
        "قراردادهای کوچک و متمرکز تعریف کن و رفتار مشترک را در protocol extension قرار بده. (تمرین «Property Requirements» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(868,
        "Method Requirements",
        "Method Requirements: Protocol در Swift قراردادی از property، method، initializer و subscript است که نوع‌ها آن را می‌پذیرند و می‌توانند پیاده‌سازی پیش‌فرض بگیرند.",
        ["Method Requirements: Protocolها با extension پیاده‌سازی پیش‌فرض، composition، associatedtype و conditional conformance به دست می‌آورند.", "Method Requirements: Swift با some و any تفاوت opaque type و existential را مشخص می‌کند و برنامه‌نویسی protocol-oriented را ممکن می‌سازد.", "این درس بخشی از «26. Swift Protocols» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Method Requirements\nprotocol Greeter {\n    var name: String { get }\n    func greet() -> String\n}\nstruct Person: Greeter {\n    let name: String\n    func greet() -> String { \"Hello, \\(name)\" }\n}\nprint(Person(name: \"Ali\").greet())",
        "Hello, Ali",
        "قراردادهای کوچک و متمرکز تعریف کن و رفتار مشترک را در protocol extension قرار بده. (تمرین «Method Requirements» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(869,
        "Initializer Requirements",
        "Initializer Requirements: Protocol در Swift قراردادی از property، method، initializer و subscript است که نوع‌ها آن را می‌پذیرند و می‌توانند پیاده‌سازی پیش‌فرض بگیرند.",
        ["Initializer Requirements: Protocolها با extension پیاده‌سازی پیش‌فرض، composition، associatedtype و conditional conformance به دست می‌آورند.", "Initializer Requirements: Swift با some و any تفاوت opaque type و existential را مشخص می‌کند و برنامه‌نویسی protocol-oriented را ممکن می‌سازد.", "این درس بخشی از «26. Swift Protocols» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Initializer Requirements\nprotocol Parser {\n    init?(raw: String)\n}\nstruct NumberParser: Parser {\n    let value: Int\n    init?(raw: String) {\n        guard let value = Int(raw) else { return nil }\n        self.value = value\n    }\n}\nprint(NumberParser(raw: \"42\")?.value ?? 0)",
        "42",
        "قراردادهای کوچک و متمرکز تعریف کن و رفتار مشترک را در protocol extension قرار بده. (تمرین «Initializer Requirements» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(870,
        "Subscript Requirements",
        "Subscript Requirements: Protocol در Swift قراردادی از property، method، initializer و subscript است که نوع‌ها آن را می‌پذیرند و می‌توانند پیاده‌سازی پیش‌فرض بگیرند.",
        ["Subscript Requirements: Protocolها با extension پیاده‌سازی پیش‌فرض، composition، associatedtype و conditional conformance به دست می‌آورند.", "Subscript Requirements: Swift با some و any تفاوت opaque type و existential را مشخص می‌کند و برنامه‌نویسی protocol-oriented را ممکن می‌سازد.", "این درس بخشی از «26. Swift Protocols» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Subscript Requirements\nprotocol Store {\n    subscript(key: String) -> Int? { get set }\n}\nstruct MemoryStore: Store {\n    var data: [String: Int] = [:]\n    subscript(key: String) -> Int? {\n        get { data[key] }\n        set { data[key] = newValue }\n    }\n}\nvar store = MemoryStore()\nstore[\"a\"] = 1\nprint(store[\"a\"] ?? 0)",
        "1",
        "قراردادهای کوچک و متمرکز تعریف کن و رفتار مشترک را در protocol extension قرار بده. (تمرین «Subscript Requirements» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(871,
        "Protocol Conformance",
        "Protocol Conformance: Protocol در Swift قراردادی از property، method، initializer و subscript است که نوع‌ها آن را می‌پذیرند و می‌توانند پیاده‌سازی پیش‌فرض بگیرند.",
        ["Protocol Conformance: Protocolها با extension پیاده‌سازی پیش‌فرض، composition، associatedtype و conditional conformance به دست می‌آورند.", "Protocol Conformance: Swift با some و any تفاوت opaque type و existential را مشخص می‌کند و برنامه‌نویسی protocol-oriented را ممکن می‌سازد.", "این درس بخشی از «26. Swift Protocols» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Protocol Conformance\nprotocol Greeter {\n    var name: String { get }\n    func greet() -> String\n}\nstruct Person: Greeter {\n    let name: String\n    func greet() -> String { \"Hello, \\(name)\" }\n}\nprint(Person(name: \"Ali\").greet())",
        "Hello, Ali",
        "قراردادهای کوچک و متمرکز تعریف کن و رفتار مشترک را در protocol extension قرار بده. (تمرین «Protocol Conformance» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(872,
        "Protocol Adoption",
        "Protocol Adoption: Protocol در Swift قراردادی از property، method، initializer و subscript است که نوع‌ها آن را می‌پذیرند و می‌توانند پیاده‌سازی پیش‌فرض بگیرند.",
        ["Protocol Adoption: Protocolها با extension پیاده‌سازی پیش‌فرض، composition، associatedtype و conditional conformance به دست می‌آورند.", "Protocol Adoption: Swift با some و any تفاوت opaque type و existential را مشخص می‌کند و برنامه‌نویسی protocol-oriented را ممکن می‌سازد.", "این درس بخشی از «26. Swift Protocols» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Protocol Adoption\nprotocol Greeter {\n    var name: String { get }\n    func greet() -> String\n}\nstruct Person: Greeter {\n    let name: String\n    func greet() -> String { \"Hello, \\(name)\" }\n}\nprint(Person(name: \"Ali\").greet())",
        "Hello, Ali",
        "قراردادهای کوچک و متمرکز تعریف کن و رفتار مشترک را در protocol extension قرار بده. (تمرین «Protocol Adoption» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(873,
        "Protocol Extensions",
        "Protocol Extensions: Protocol در Swift قراردادی از property، method، initializer و subscript است که نوع‌ها آن را می‌پذیرند و می‌توانند پیاده‌سازی پیش‌فرض بگیرند.",
        ["Protocol Extensions: Protocolها با extension پیاده‌سازی پیش‌فرض، composition، associatedtype و conditional conformance به دست می‌آورند.", "Protocol Extensions: Swift با some و any تفاوت opaque type و existential را مشخص می‌کند و برنامه‌نویسی protocol-oriented را ممکن می‌سازد.", "این درس بخشی از «26. Swift Protocols» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Protocol Extensions\nprotocol Describable {\n    var label: String { get }\n}\nextension Describable {\n    func describe() -> String { \"Item: \\(label)\" }\n}\nstruct Book: Describable {\n    let label: String\n}\nprint(Book(label: \"Swift\").describe())",
        "Item: Swift",
        "قراردادهای کوچک و متمرکز تعریف کن و رفتار مشترک را در protocol extension قرار بده. (تمرین «Protocol Extensions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(874,
        "Default Implementations",
        "Default Implementations: Protocol در Swift قراردادی از property، method، initializer و subscript است که نوع‌ها آن را می‌پذیرند و می‌توانند پیاده‌سازی پیش‌فرض بگیرند.",
        ["Default Implementations: Protocolها با extension پیاده‌سازی پیش‌فرض، composition، associatedtype و conditional conformance به دست می‌آورند.", "Default Implementations: Swift با some و any تفاوت opaque type و existential را مشخص می‌کند و برنامه‌نویسی protocol-oriented را ممکن می‌سازد.", "این درس بخشی از «26. Swift Protocols» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Default Implementations\nprotocol Describable {\n    var label: String { get }\n}\nextension Describable {\n    func describe() -> String { \"Item: \\(label)\" }\n}\nstruct Book: Describable {\n    let label: String\n}\nprint(Book(label: \"Swift\").describe())",
        "Item: Swift",
        "قراردادهای کوچک و متمرکز تعریف کن و رفتار مشترک را در protocol extension قرار بده. (تمرین «Default Implementations» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(875,
        "Protocol Inheritance",
        "Protocol Inheritance: Protocol در Swift قراردادی از property، method، initializer و subscript است که نوع‌ها آن را می‌پذیرند و می‌توانند پیاده‌سازی پیش‌فرض بگیرند.",
        ["Protocol Inheritance: Protocolها با extension پیاده‌سازی پیش‌فرض، composition، associatedtype و conditional conformance به دست می‌آورند.", "Protocol Inheritance: Swift با some و any تفاوت opaque type و existential را مشخص می‌کند و برنامه‌نویسی protocol-oriented را ممکن می‌سازد.", "این درس بخشی از «26. Swift Protocols» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Protocol Inheritance\nprotocol A { var a: String { get } }\nprotocol B: A { var b: String { get } }\nstruct AB: B {\n    let a = \"a\"\n    let b = \"b\"\n}\nlet item: any A & B = AB()\nprint(item.a, item.b)",
        "a b",
        "قراردادهای کوچک و متمرکز تعریف کن و رفتار مشترک را در protocol extension قرار بده. (تمرین «Protocol Inheritance» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(876,
        "Multiple Protocol Conformance",
        "Multiple Protocol Conformance: Protocol در Swift قراردادی از property، method، initializer و subscript است که نوع‌ها آن را می‌پذیرند و می‌توانند پیاده‌سازی پیش‌فرض بگیرند.",
        ["Multiple Protocol Conformance: Protocolها با extension پیاده‌سازی پیش‌فرض، composition، associatedtype و conditional conformance به دست می‌آورند.", "Multiple Protocol Conformance: Swift با some و any تفاوت opaque type و existential را مشخص می‌کند و برنامه‌نویسی protocol-oriented را ممکن می‌سازد.", "این درس بخشی از «26. Swift Protocols» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Multiple Protocol Conformance\nprotocol A { var a: String { get } }\nprotocol B: A { var b: String { get } }\nstruct AB: B {\n    let a = \"a\"\n    let b = \"b\"\n}\nlet item: any A & B = AB()\nprint(item.a, item.b)",
        "a b",
        "قراردادهای کوچک و متمرکز تعریف کن و رفتار مشترک را در protocol extension قرار بده. (تمرین «Multiple Protocol Conformance» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(877,
        "Protocol Composition",
        "Protocol Composition: Protocol در Swift قراردادی از property، method، initializer و subscript است که نوع‌ها آن را می‌پذیرند و می‌توانند پیاده‌سازی پیش‌فرض بگیرند.",
        ["Protocol Composition: Protocolها با extension پیاده‌سازی پیش‌فرض، composition، associatedtype و conditional conformance به دست می‌آورند.", "Protocol Composition: Swift با some و any تفاوت opaque type و existential را مشخص می‌کند و برنامه‌نویسی protocol-oriented را ممکن می‌سازد.", "این درس بخشی از «26. Swift Protocols» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Protocol Composition\nprotocol A { var a: String { get } }\nprotocol B: A { var b: String { get } }\nstruct AB: B {\n    let a = \"a\"\n    let b = \"b\"\n}\nlet item: any A & B = AB()\nprint(item.a, item.b)",
        "a b",
        "قراردادهای کوچک و متمرکز تعریف کن و رفتار مشترک را در protocol extension قرار بده. (تمرین «Protocol Composition» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(878,
        "Protocol Types",
        "Protocol Types: Protocol در Swift قراردادی از property، method، initializer و subscript است که نوع‌ها آن را می‌پذیرند و می‌توانند پیاده‌سازی پیش‌فرض بگیرند.",
        ["Protocol Types: Protocolها با extension پیاده‌سازی پیش‌فرض، composition، associatedtype و conditional conformance به دست می‌آورند.", "Protocol Types: Swift با some و any تفاوت opaque type و existential را مشخص می‌کند و برنامه‌نویسی protocol-oriented را ممکن می‌سازد.", "این درس بخشی از «26. Swift Protocols» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Protocol Types\nprotocol Shape {\n    func area() -> Int\n}\nstruct Square: Shape {\n    let side: Int\n    func area() -> Int { side * side }\n}\nlet shape: any Shape = Square(side: 3)\nprint(shape.area())",
        "9",
        "قراردادهای کوچک و متمرکز تعریف کن و رفتار مشترک را در protocol extension قرار بده. (تمرین «Protocol Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(879,
        "Protocol as a Type",
        "Protocol as a Type: Protocol در Swift قراردادی از property، method، initializer و subscript است که نوع‌ها آن را می‌پذیرند و می‌توانند پیاده‌سازی پیش‌فرض بگیرند.",
        ["Protocol as a Type: Protocolها با extension پیاده‌سازی پیش‌فرض، composition، associatedtype و conditional conformance به دست می‌آورند.", "Protocol as a Type: Swift با some و any تفاوت opaque type و existential را مشخص می‌کند و برنامه‌نویسی protocol-oriented را ممکن می‌سازد.", "این درس بخشی از «26. Swift Protocols» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Protocol as a Type\nprotocol Shape {\n    func area() -> Int\n}\nstruct Square: Shape {\n    let side: Int\n    func area() -> Int { side * side }\n}\nlet shape: any Shape = Square(side: 3)\nprint(shape.area())",
        "9",
        "قراردادهای کوچک و متمرکز تعریف کن و رفتار مشترک را در protocol extension قرار بده. (تمرین «Protocol as a Type» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(880,
        "Protocol Existentials",
        "Protocol Existentials: Protocol در Swift قراردادی از property، method، initializer و subscript است که نوع‌ها آن را می‌پذیرند و می‌توانند پیاده‌سازی پیش‌فرض بگیرند.",
        ["Protocol Existentials: Protocolها با extension پیاده‌سازی پیش‌فرض، composition، associatedtype و conditional conformance به دست می‌آورند.", "Protocol Existentials: Swift با some و any تفاوت opaque type و existential را مشخص می‌کند و برنامه‌نویسی protocol-oriented را ممکن می‌سازد.", "این درس بخشی از «26. Swift Protocols» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Protocol Existentials\nprotocol Shape {\n    func area() -> Int\n}\nstruct Square: Shape {\n    let side: Int\n    func area() -> Int { side * side }\n}\nlet shape: any Shape = Square(side: 3)\nprint(shape.area())",
        "9",
        "قراردادهای کوچک و متمرکز تعریف کن و رفتار مشترک را در protocol extension قرار بده. (تمرین «Protocol Existentials» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(881,
        "any Keyword",
        "any Keyword: Protocol در Swift قراردادی از property، method، initializer و subscript است که نوع‌ها آن را می‌پذیرند و می‌توانند پیاده‌سازی پیش‌فرض بگیرند.",
        ["any Keyword: Protocolها با extension پیاده‌سازی پیش‌فرض، composition، associatedtype و conditional conformance به دست می‌آورند.", "any Keyword: Swift با some و any تفاوت opaque type و existential را مشخص می‌کند و برنامه‌نویسی protocol-oriented را ممکن می‌سازد.", "این درس بخشی از «26. Swift Protocols» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// any Keyword\nprotocol Shape {\n    func area() -> Int\n}\nstruct Square: Shape {\n    let side: Int\n    func area() -> Int { side * side }\n}\nlet shape: any Shape = Square(side: 3)\nprint(shape.area())",
        "9",
        "قراردادهای کوچک و متمرکز تعریف کن و رفتار مشترک را در protocol extension قرار بده. (تمرین «any Keyword» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(882,
        "some Keyword",
        "some Keyword: Protocol در Swift قراردادی از property، method، initializer و subscript است که نوع‌ها آن را می‌پذیرند و می‌توانند پیاده‌سازی پیش‌فرض بگیرند.",
        ["some Keyword: Protocolها با extension پیاده‌سازی پیش‌فرض، composition، associatedtype و conditional conformance به دست می‌آورند.", "some Keyword: Swift با some و any تفاوت opaque type و existential را مشخص می‌کند و برنامه‌نویسی protocol-oriented را ممکن می‌سازد.", "این درس بخشی از «26. Swift Protocols» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// some Keyword\nprotocol Shape2 {\n    func area() -> Int\n}\nstruct Rectangle: Shape2 {\n    let width: Int\n    let height: Int\n    func area() -> Int { width * height }\n}\nfunc makeShape() -> some Shape2 {\n    Rectangle(width: 2, height: 4)\n}\nprint(makeShape().area())",
        "8",
        "قراردادهای کوچک و متمرکز تعریف کن و رفتار مشترک را در protocol extension قرار بده. (تمرین «some Keyword» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(883,
        "Opaque Types",
        "Opaque Types: Protocol در Swift قراردادی از property، method، initializer و subscript است که نوع‌ها آن را می‌پذیرند و می‌توانند پیاده‌سازی پیش‌فرض بگیرند.",
        ["Opaque Types: Protocolها با extension پیاده‌سازی پیش‌فرض، composition، associatedtype و conditional conformance به دست می‌آورند.", "Opaque Types: Swift با some و any تفاوت opaque type و existential را مشخص می‌کند و برنامه‌نویسی protocol-oriented را ممکن می‌سازد.", "این درس بخشی از «26. Swift Protocols» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Opaque Types\nprotocol Shape2 {\n    func area() -> Int\n}\nstruct Rectangle: Shape2 {\n    let width: Int\n    let height: Int\n    func area() -> Int { width * height }\n}\nfunc makeShape() -> some Shape2 {\n    Rectangle(width: 2, height: 4)\n}\nprint(makeShape().area())",
        "8",
        "قراردادهای کوچک و متمرکز تعریف کن و رفتار مشترک را در protocol extension قرار بده. (تمرین «Opaque Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(884,
        "Existential Types",
        "Existential Types: Protocol در Swift قراردادی از property، method، initializer و subscript است که نوع‌ها آن را می‌پذیرند و می‌توانند پیاده‌سازی پیش‌فرض بگیرند.",
        ["Existential Types: Protocolها با extension پیاده‌سازی پیش‌فرض، composition، associatedtype و conditional conformance به دست می‌آورند.", "Existential Types: Swift با some و any تفاوت opaque type و existential را مشخص می‌کند و برنامه‌نویسی protocol-oriented را ممکن می‌سازد.", "این درس بخشی از «26. Swift Protocols» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Existential Types\nprotocol Shape {\n    func area() -> Int\n}\nstruct Square: Shape {\n    let side: Int\n    func area() -> Int { side * side }\n}\nlet shape: any Shape = Square(side: 3)\nprint(shape.area())",
        "9",
        "قراردادهای کوچک و متمرکز تعریف کن و رفتار مشترک را در protocol extension قرار بده. (تمرین «Existential Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(885,
        "Protocol-Oriented Programming",
        "Protocol-Oriented Programming: Protocol در Swift قراردادی از property، method، initializer و subscript است که نوع‌ها آن را می‌پذیرند و می‌توانند پیاده‌سازی پیش‌فرض بگیرند.",
        ["Protocol-Oriented Programming: Protocolها با extension پیاده‌سازی پیش‌فرض، composition، associatedtype و conditional conformance به دست می‌آورند.", "Protocol-Oriented Programming: Swift با some و any تفاوت opaque type و existential را مشخص می‌کند و برنامه‌نویسی protocol-oriented را ممکن می‌سازد.", "این درس بخشی از «26. Swift Protocols» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Protocol-Oriented Programming\nprotocol Movable {\n    func move() -> String\n}\nextension Movable {\n    func stop() -> String { \"stopped\" }\n}\nstruct Car: Movable {\n    func move() -> String { \"driving\" }\n}\nprint(Car().move(), Car().stop())",
        "driving stopped",
        "قراردادهای کوچک و متمرکز تعریف کن و رفتار مشترک را در protocol extension قرار بده. (تمرین «Protocol-Oriented Programming» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(886,
        "Protocol Delegation",
        "Protocol Delegation: Protocol در Swift قراردادی از property، method، initializer و subscript است که نوع‌ها آن را می‌پذیرند و می‌توانند پیاده‌سازی پیش‌فرض بگیرند.",
        ["Protocol Delegation: Protocolها با extension پیاده‌سازی پیش‌فرض، composition، associatedtype و conditional conformance به دست می‌آورند.", "Protocol Delegation: Swift با some و any تفاوت opaque type و existential را مشخص می‌کند و برنامه‌نویسی protocol-oriented را ممکن می‌سازد.", "این درس بخشی از «26. Swift Protocols» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Protocol Delegation\nprotocol TaskDelegate: AnyObject {\n    func didFinish(_ result: String)\n}\nfinal class Worker {\n    weak var delegate: TaskDelegate?\n    func run() { delegate?.didFinish(\"done\") }\n}\nfinal class Manager: TaskDelegate {\n    func didFinish(_ result: String) { print(\"received\", result) }\n}\nlet worker = Worker()\nlet manager = Manager()\nworker.delegate = manager\nworker.run()",
        "received done",
        "قراردادهای کوچک و متمرکز تعریف کن و رفتار مشترک را در protocol extension قرار بده. (تمرین «Protocol Delegation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(887,
        "Delegation Pattern",
        "Delegation Pattern: Protocol در Swift قراردادی از property، method، initializer و subscript است که نوع‌ها آن را می‌پذیرند و می‌توانند پیاده‌سازی پیش‌فرض بگیرند.",
        ["Delegation Pattern: Protocolها با extension پیاده‌سازی پیش‌فرض، composition، associatedtype و conditional conformance به دست می‌آورند.", "Delegation Pattern: Swift با some و any تفاوت opaque type و existential را مشخص می‌کند و برنامه‌نویسی protocol-oriented را ممکن می‌سازد.", "این درس بخشی از «26. Swift Protocols» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Delegation Pattern\nprotocol TaskDelegate: AnyObject {\n    func didFinish(_ result: String)\n}\nfinal class Worker {\n    weak var delegate: TaskDelegate?\n    func run() { delegate?.didFinish(\"done\") }\n}\nfinal class Manager: TaskDelegate {\n    func didFinish(_ result: String) { print(\"received\", result) }\n}\nlet worker = Worker()\nlet manager = Manager()\nworker.delegate = manager\nworker.run()",
        "received done",
        "قراردادهای کوچک و متمرکز تعریف کن و رفتار مشترک را در protocol extension قرار بده. (تمرین «Delegation Pattern» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(888,
        "Class-Only Protocols",
        "Class-Only Protocols: Protocol در Swift قراردادی از property، method، initializer و subscript است که نوع‌ها آن را می‌پذیرند و می‌توانند پیاده‌سازی پیش‌فرض بگیرند.",
        ["Class-Only Protocols: Protocolها با extension پیاده‌سازی پیش‌فرض، composition، associatedtype و conditional conformance به دست می‌آورند.", "Class-Only Protocols: Swift با some و any تفاوت opaque type و existential را مشخص می‌کند و برنامه‌نویسی protocol-oriented را ممکن می‌سازد.", "این درس بخشی از «26. Swift Protocols» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Class-Only Protocols\nprotocol Controllable: AnyObject {\n    func start()\n}\nfinal class Engine: Controllable {\n    func start() { print(\"started\") }\n}\nEngine().start()",
        "started",
        "قراردادهای کوچک و متمرکز تعریف کن و رفتار مشترک را در protocol extension قرار بده. (تمرین «Class-Only Protocols» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(889,
        "AnyObject Protocol",
        "AnyObject Protocol: Protocol در Swift قراردادی از property، method، initializer و subscript است که نوع‌ها آن را می‌پذیرند و می‌توانند پیاده‌سازی پیش‌فرض بگیرند.",
        ["AnyObject Protocol: Protocolها با extension پیاده‌سازی پیش‌فرض، composition، associatedtype و conditional conformance به دست می‌آورند.", "AnyObject Protocol: Swift با some و any تفاوت opaque type و existential را مشخص می‌کند و برنامه‌نویسی protocol-oriented را ممکن می‌سازد.", "این درس بخشی از «26. Swift Protocols» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// AnyObject Protocol\nprotocol Controllable: AnyObject {\n    func start()\n}\nfinal class Engine: Controllable {\n    func start() { print(\"started\") }\n}\nEngine().start()",
        "started",
        "قراردادهای کوچک و متمرکز تعریف کن و رفتار مشترک را در protocol extension قرار بده. (تمرین «AnyObject Protocol» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(890,
        "Mutating Protocol Requirements",
        "Mutating Protocol Requirements: Protocol در Swift قراردادی از property، method، initializer و subscript است که نوع‌ها آن را می‌پذیرند و می‌توانند پیاده‌سازی پیش‌فرض بگیرند.",
        ["Mutating Protocol Requirements: Protocolها با extension پیاده‌سازی پیش‌فرض، composition، associatedtype و conditional conformance به دست می‌آورند.", "Mutating Protocol Requirements: Swift با some و any تفاوت opaque type و existential را مشخص می‌کند و برنامه‌نویسی protocol-oriented را ممکن می‌سازد.", "این درس بخشی از «26. Swift Protocols» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Mutating Protocol Requirements\nprotocol Incrementable {\n    mutating func increment()\n}\nstruct Counter: Incrementable {\n    var value = 0\n    mutating func increment() { value += 1 }\n}\nvar counter = Counter()\ncounter.increment()\nprint(counter.value)",
        "1",
        "قراردادهای کوچک و متمرکز تعریف کن و رفتار مشترک را در protocol extension قرار بده. (تمرین «Mutating Protocol Requirements» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(891,
        "Initializer Protocol Requirements",
        "Initializer Protocol Requirements: Protocol در Swift قراردادی از property، method، initializer و subscript است که نوع‌ها آن را می‌پذیرند و می‌توانند پیاده‌سازی پیش‌فرض بگیرند.",
        ["Initializer Protocol Requirements: Protocolها با extension پیاده‌سازی پیش‌فرض، composition، associatedtype و conditional conformance به دست می‌آورند.", "Initializer Protocol Requirements: Swift با some و any تفاوت opaque type و existential را مشخص می‌کند و برنامه‌نویسی protocol-oriented را ممکن می‌سازد.", "این درس بخشی از «26. Swift Protocols» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Initializer Protocol Requirements\nprotocol Parser {\n    init?(raw: String)\n}\nstruct NumberParser: Parser {\n    let value: Int\n    init?(raw: String) {\n        guard let value = Int(raw) else { return nil }\n        self.value = value\n    }\n}\nprint(NumberParser(raw: \"42\")?.value ?? 0)",
        "42",
        "قراردادهای کوچک و متمرکز تعریف کن و رفتار مشترک را در protocol extension قرار بده. (تمرین «Initializer Protocol Requirements» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(892,
        "Failable Initializer Requirements",
        "Failable Initializer Requirements: Protocol در Swift قراردادی از property، method، initializer و subscript است که نوع‌ها آن را می‌پذیرند و می‌توانند پیاده‌سازی پیش‌فرض بگیرند.",
        ["Failable Initializer Requirements: Protocolها با extension پیاده‌سازی پیش‌فرض، composition، associatedtype و conditional conformance به دست می‌آورند.", "Failable Initializer Requirements: Swift با some و any تفاوت opaque type و existential را مشخص می‌کند و برنامه‌نویسی protocol-oriented را ممکن می‌سازد.", "این درس بخشی از «26. Swift Protocols» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Failable Initializer Requirements\nprotocol Parser {\n    init?(raw: String)\n}\nstruct NumberParser: Parser {\n    let value: Int\n    init?(raw: String) {\n        guard let value = Int(raw) else { return nil }\n        self.value = value\n    }\n}\nprint(NumberParser(raw: \"42\")?.value ?? 0)",
        "42",
        "قراردادهای کوچک و متمرکز تعریف کن و رفتار مشترک را در protocol extension قرار بده. (تمرین «Failable Initializer Requirements» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(893,
        "Associated Types",
        "Associated Types: Protocol در Swift قراردادی از property، method، initializer و subscript است که نوع‌ها آن را می‌پذیرند و می‌توانند پیاده‌سازی پیش‌فرض بگیرند.",
        ["Associated Types: Protocolها با extension پیاده‌سازی پیش‌فرض، composition، associatedtype و conditional conformance به دست می‌آورند.", "Associated Types: Swift با some و any تفاوت opaque type و existential را مشخص می‌کند و برنامه‌نویسی protocol-oriented را ممکن می‌سازد.", "این درس بخشی از «26. Swift Protocols» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Associated Types\nprotocol Container {\n    associatedtype Item\n    var count: Int { get }\n    mutating func append(_ item: Item)\n}\nstruct Box: Container {\n    var items: [Int] = []\n    var count: Int { items.count }\n    mutating func append(_ item: Int) { items.append(item) }\n}\nvar box = Box()\nbox.append(1)\nprint(box.count)",
        "1",
        "قراردادهای کوچک و متمرکز تعریف کن و رفتار مشترک را در protocol extension قرار بده. (تمرین «Associated Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(894,
        "associatedtype",
        "associatedtype: Protocol در Swift قراردادی از property، method، initializer و subscript است که نوع‌ها آن را می‌پذیرند و می‌توانند پیاده‌سازی پیش‌فرض بگیرند.",
        ["associatedtype: Protocolها با extension پیاده‌سازی پیش‌فرض، composition، associatedtype و conditional conformance به دست می‌آورند.", "associatedtype: Swift با some و any تفاوت opaque type و existential را مشخص می‌کند و برنامه‌نویسی protocol-oriented را ممکن می‌سازد.", "این درس بخشی از «26. Swift Protocols» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// associatedtype\nprotocol Container {\n    associatedtype Item\n    var count: Int { get }\n    mutating func append(_ item: Item)\n}\nstruct Box: Container {\n    var items: [Int] = []\n    var count: Int { items.count }\n    mutating func append(_ item: Int) { items.append(item) }\n}\nvar box = Box()\nbox.append(1)\nprint(box.count)",
        "1",
        "قراردادهای کوچک و متمرکز تعریف کن و رفتار مشترک را در protocol extension قرار بده. (تمرین «associatedtype» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(895,
        "Type Constraints",
        "Type Constraints: Protocol در Swift قراردادی از property، method، initializer و subscript است که نوع‌ها آن را می‌پذیرند و می‌توانند پیاده‌سازی پیش‌فرض بگیرند.",
        ["Type Constraints: Protocolها با extension پیاده‌سازی پیش‌فرض، composition، associatedtype و conditional conformance به دست می‌آورند.", "Type Constraints: Swift با some و any تفاوت opaque type و existential را مشخص می‌کند و برنامه‌نویسی protocol-oriented را ممکن می‌سازد.", "این درس بخشی از «26. Swift Protocols» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Constraints\nstruct Wrapper<T> {\n    let value: T\n}\nextension Wrapper: Equatable where T: Equatable {\n    static func == (lhs: Wrapper<T>, rhs: Wrapper<T>) -> Bool {\n        lhs.value == rhs.value\n    }\n}\nprint(Wrapper(value: 2) == Wrapper(value: 2))",
        "true",
        "قراردادهای کوچک و متمرکز تعریف کن و رفتار مشترک را در protocol extension قرار بده. (تمرین «Type Constraints» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(896,
        "Protocol Extensions with where",
        "Protocol Extensions with where: Protocol در Swift قراردادی از property، method، initializer و subscript است که نوع‌ها آن را می‌پذیرند و می‌توانند پیاده‌سازی پیش‌فرض بگیرند.",
        ["Protocol Extensions with where: Protocolها با extension پیاده‌سازی پیش‌فرض، composition، associatedtype و conditional conformance به دست می‌آورند.", "Protocol Extensions with where: Swift با some و any تفاوت opaque type و existential را مشخص می‌کند و برنامه‌نویسی protocol-oriented را ممکن می‌سازد.", "این درس بخشی از «26. Swift Protocols» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Protocol Extensions with where\nstruct Wrapper<T> {\n    let value: T\n}\nextension Wrapper: Equatable where T: Equatable {\n    static func == (lhs: Wrapper<T>, rhs: Wrapper<T>) -> Bool {\n        lhs.value == rhs.value\n    }\n}\nprint(Wrapper(value: 2) == Wrapper(value: 2))",
        "true",
        "قراردادهای کوچک و متمرکز تعریف کن و رفتار مشترک را در protocol extension قرار بده. (تمرین «Protocol Extensions with where» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(897,
        "Conditional Conformance",
        "Conditional Conformance: Protocol در Swift قراردادی از property، method، initializer و subscript است که نوع‌ها آن را می‌پذیرند و می‌توانند پیاده‌سازی پیش‌فرض بگیرند.",
        ["Conditional Conformance: Protocolها با extension پیاده‌سازی پیش‌فرض، composition، associatedtype و conditional conformance به دست می‌آورند.", "Conditional Conformance: Swift با some و any تفاوت opaque type و existential را مشخص می‌کند و برنامه‌نویسی protocol-oriented را ممکن می‌سازد.", "این درس بخشی از «26. Swift Protocols» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Conditional Conformance\nstruct Wrapper<T> {\n    let value: T\n}\nextension Wrapper: Equatable where T: Equatable {\n    static func == (lhs: Wrapper<T>, rhs: Wrapper<T>) -> Bool {\n        lhs.value == rhs.value\n    }\n}\nprint(Wrapper(value: 2) == Wrapper(value: 2))",
        "true",
        "قراردادهای کوچک و متمرکز تعریف کن و رفتار مشترک را در protocol extension قرار بده. (تمرین «Conditional Conformance» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(898,
        "Protocol Witnesses",
        "Protocol Witnesses: Protocol در Swift قراردادی از property، method، initializer و subscript است که نوع‌ها آن را می‌پذیرند و می‌توانند پیاده‌سازی پیش‌فرض بگیرند.",
        ["Protocol Witnesses: Protocolها با extension پیاده‌سازی پیش‌فرض، composition، associatedtype و conditional conformance به دست می‌آورند.", "Protocol Witnesses: Swift با some و any تفاوت opaque type و existential را مشخص می‌کند و برنامه‌نویسی protocol-oriented را ممکن می‌سازد.", "این درس بخشی از «26. Swift Protocols» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Protocol Witnesses\nprotocol Named {\n    var name: String { get }\n}\nstruct User: Named {\n    let name: String\n}\nfunc greet<T: Named>(_ item: T) -> String { \"Hi \" + item.name }\nprint(greet(User(name: \"Sara\")))",
        "Hi Sara",
        "قراردادهای کوچک و متمرکز تعریف کن و رفتار مشترک را در protocol extension قرار بده. (تمرین «Protocol Witnesses» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(899,
        "Protocol Dispatch",
        "Protocol Dispatch: Protocol در Swift قراردادی از property، method، initializer و subscript است که نوع‌ها آن را می‌پذیرند و می‌توانند پیاده‌سازی پیش‌فرض بگیرند.",
        ["Protocol Dispatch: Protocolها با extension پیاده‌سازی پیش‌فرض، composition، associatedtype و conditional conformance به دست می‌آورند.", "Protocol Dispatch: Swift با some و any تفاوت opaque type و existential را مشخص می‌کند و برنامه‌نویسی protocol-oriented را ممکن می‌سازد.", "این درس بخشی از «26. Swift Protocols» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Protocol Dispatch\nprotocol Named {\n    var name: String { get }\n}\nstruct User: Named {\n    let name: String\n}\nfunc greet<T: Named>(_ item: T) -> String { \"Hi \" + item.name }\nprint(greet(User(name: \"Sara\")))",
        "Hi Sara",
        "قراردادهای کوچک و متمرکز تعریف کن و رفتار مشترک را در protocol extension قرار بده. (تمرین «Protocol Dispatch» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(900,
        "Protocol Best Practices",
        "Protocol Best Practices: Protocol در Swift قراردادی از property، method، initializer و subscript است که نوع‌ها آن را می‌پذیرند و می‌توانند پیاده‌سازی پیش‌فرض بگیرند.",
        ["Protocol Best Practices: Protocolها با extension پیاده‌سازی پیش‌فرض، composition، associatedtype و conditional conformance به دست می‌آورند.", "Protocol Best Practices: Swift با some و any تفاوت opaque type و existential را مشخص می‌کند و برنامه‌نویسی protocol-oriented را ممکن می‌سازد.", "این درس بخشی از «26. Swift Protocols» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Protocol Best Practices\nprotocol Named {\n    var name: String { get }\n}\nstruct User: Named {\n    let name: String\n}\nfunc greet<T: Named>(_ item: T) -> String { \"Hi \" + item.name }\nprint(greet(User(name: \"Sara\")))",
        "Hi Sara",
        "قراردادهای کوچک و متمرکز تعریف کن و رفتار مشترک را در protocol extension قرار بده. (تمرین «Protocol Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
