(function () {
    const add = swiftGroup("28. Swift Extensions");

    add(937,
        "Swift Extensions",
        "Swift Extensions: Extension به نوع موجود امکان افزودن computed property، method، initializer، subscript، nested type و conformance را بدون دستکاری تعریف اصلی می‌دهد.",
        ["Swift Extensions: Extensionها روی struct، class، enum، protocol و نوع‌های استاندارد کتابخانه کار می‌کنند و می‌توانند شرطی یا محدود به where باشند.", "Swift Extensions: Extension نمی‌تواند stored property اضافه کند یا deinitializer داشته باشد و برای conformance پروتکل می‌تواند سازمان‌دهی کد را بهتر کند.", "این درس بخشی از «28. Swift Extensions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Swift Extensions\nextension Int {\n    var squared: Int { self * self }\n}\nprint(3.squared)",
        "9",
        "کدهای مرتبط با یک قابلیت را در extension همان قابلیت گروه‌بندی کن و از افزودن رفتار نامرتبط به نوع پرهیز کن. (تمرین «Swift Extensions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(938,
        "Defining Extensions",
        "Defining Extensions: Extension به نوع موجود امکان افزودن computed property، method، initializer، subscript، nested type و conformance را بدون دستکاری تعریف اصلی می‌دهد.",
        ["Defining Extensions: Extensionها روی struct، class، enum، protocol و نوع‌های استاندارد کتابخانه کار می‌کنند و می‌توانند شرطی یا محدود به where باشند.", "Defining Extensions: Extension نمی‌تواند stored property اضافه کند یا deinitializer داشته باشد و برای conformance پروتکل می‌تواند سازمان‌دهی کد را بهتر کند.", "این درس بخشی از «28. Swift Extensions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Defining Extensions\nextension Int {\n    var squared: Int { self * self }\n}\nprint(3.squared)",
        "9",
        "کدهای مرتبط با یک قابلیت را در extension همان قابلیت گروه‌بندی کن و از افزودن رفتار نامرتبط به نوع پرهیز کن. (تمرین «Defining Extensions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(939,
        "Extension Syntax",
        "Extension Syntax: Extension به نوع موجود امکان افزودن computed property، method، initializer، subscript، nested type و conformance را بدون دستکاری تعریف اصلی می‌دهد.",
        ["Extension Syntax: Extensionها روی struct، class، enum، protocol و نوع‌های استاندارد کتابخانه کار می‌کنند و می‌توانند شرطی یا محدود به where باشند.", "Extension Syntax: Extension نمی‌تواند stored property اضافه کند یا deinitializer داشته باشد و برای conformance پروتکل می‌تواند سازمان‌دهی کد را بهتر کند.", "این درس بخشی از «28. Swift Extensions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Extension Syntax\nextension Int {\n    var squared: Int { self * self }\n}\nprint(3.squared)",
        "9",
        "کدهای مرتبط با یک قابلیت را در extension همان قابلیت گروه‌بندی کن و از افزودن رفتار نامرتبط به نوع پرهیز کن. (تمرین «Extension Syntax» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(940,
        "Extending Existing Types",
        "Extending Existing Types: Extension به نوع موجود امکان افزودن computed property، method، initializer، subscript، nested type و conformance را بدون دستکاری تعریف اصلی می‌دهد.",
        ["Extending Existing Types: Extensionها روی struct، class، enum، protocol و نوع‌های استاندارد کتابخانه کار می‌کنند و می‌توانند شرطی یا محدود به where باشند.", "Extending Existing Types: Extension نمی‌تواند stored property اضافه کند یا deinitializer داشته باشد و برای conformance پروتکل می‌تواند سازمان‌دهی کد را بهتر کند.", "این درس بخشی از «28. Swift Extensions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Extending Existing Types\nextension Int {\n    var squared: Int { self * self }\n}\nprint(3.squared)",
        "9",
        "کدهای مرتبط با یک قابلیت را در extension همان قابلیت گروه‌بندی کن و از افزودن رفتار نامرتبط به نوع پرهیز کن. (تمرین «Extending Existing Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(941,
        "Extending Structures",
        "Extending Structures: Extension به نوع موجود امکان افزودن computed property، method، initializer، subscript، nested type و conformance را بدون دستکاری تعریف اصلی می‌دهد.",
        ["Extending Structures: Extensionها روی struct، class، enum، protocol و نوع‌های استاندارد کتابخانه کار می‌کنند و می‌توانند شرطی یا محدود به where باشند.", "Extending Structures: Extension نمی‌تواند stored property اضافه کند یا deinitializer داشته باشد و برای conformance پروتکل می‌تواند سازمان‌دهی کد را بهتر کند.", "این درس بخشی از «28. Swift Extensions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Extending Structures\nstruct Point {\n    var x: Int\n    var y: Int\n}\nextension Point {\n    var sum: Int { x + y }\n}\nprint(Point(x: 2, y: 3).sum)",
        "5",
        "کدهای مرتبط با یک قابلیت را در extension همان قابلیت گروه‌بندی کن و از افزودن رفتار نامرتبط به نوع پرهیز کن. (تمرین «Extending Structures» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(942,
        "Extending Classes",
        "Extending Classes: Extension به نوع موجود امکان افزودن computed property، method، initializer، subscript، nested type و conformance را بدون دستکاری تعریف اصلی می‌دهد.",
        ["Extending Classes: Extensionها روی struct، class، enum، protocol و نوع‌های استاندارد کتابخانه کار می‌کنند و می‌توانند شرطی یا محدود به where باشند.", "Extending Classes: Extension نمی‌تواند stored property اضافه کند یا deinitializer داشته باشد و برای conformance پروتکل می‌تواند سازمان‌دهی کد را بهتر کند.", "این درس بخشی از «28. Swift Extensions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Extending Classes\nclass Counter {\n    var value = 0\n}\nextension Counter {\n    func increment() { value += 1 }\n}\nlet counter = Counter()\ncounter.increment()\nprint(counter.value)",
        "1",
        "کدهای مرتبط با یک قابلیت را در extension همان قابلیت گروه‌بندی کن و از افزودن رفتار نامرتبط به نوع پرهیز کن. (تمرین «Extending Classes» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(943,
        "Extending Enumerations",
        "Extending Enumerations: Extension به نوع موجود امکان افزودن computed property، method، initializer، subscript، nested type و conformance را بدون دستکاری تعریف اصلی می‌دهد.",
        ["Extending Enumerations: Extensionها روی struct، class، enum، protocol و نوع‌های استاندارد کتابخانه کار می‌کنند و می‌توانند شرطی یا محدود به where باشند.", "Extending Enumerations: Extension نمی‌تواند stored property اضافه کند یا deinitializer داشته باشد و برای conformance پروتکل می‌تواند سازمان‌دهی کد را بهتر کند.", "این درس بخشی از «28. Swift Extensions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Extending Enumerations\nenum Direction: Equatable {\n    case north, south\n}\nextension Direction {\n    var opposite: Direction {\n        switch self {\n        case .north: return .south\n        case .south: return .north\n        }\n    }\n}\nprint(Direction.north.opposite == .south)",
        "true",
        "کدهای مرتبط با یک قابلیت را در extension همان قابلیت گروه‌بندی کن و از افزودن رفتار نامرتبط به نوع پرهیز کن. (تمرین «Extending Enumerations» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(944,
        "Extending Protocols",
        "Extending Protocols: Extension به نوع موجود امکان افزودن computed property، method، initializer، subscript، nested type و conformance را بدون دستکاری تعریف اصلی می‌دهد.",
        ["Extending Protocols: Extensionها روی struct، class، enum، protocol و نوع‌های استاندارد کتابخانه کار می‌کنند و می‌توانند شرطی یا محدود به where باشند.", "Extending Protocols: Extension نمی‌تواند stored property اضافه کند یا deinitializer داشته باشد و برای conformance پروتکل می‌تواند سازمان‌دهی کد را بهتر کند.", "این درس بخشی از «28. Swift Extensions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Extending Protocols\nprotocol Runner {\n    func run() -> String\n}\nextension Runner {\n    func run() -> String { \"default run\" }\n}\nstruct Bot: Runner {}\nprint(Bot().run())",
        "default run",
        "کدهای مرتبط با یک قابلیت را در extension همان قابلیت گروه‌بندی کن و از افزودن رفتار نامرتبط به نوع پرهیز کن. (تمرین «Extending Protocols» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(945,
        "Computed Properties in Extensions",
        "Computed Properties in Extensions: Extension به نوع موجود امکان افزودن computed property، method، initializer، subscript، nested type و conformance را بدون دستکاری تعریف اصلی می‌دهد.",
        ["Computed Properties in Extensions: Extensionها روی struct، class، enum، protocol و نوع‌های استاندارد کتابخانه کار می‌کنند و می‌توانند شرطی یا محدود به where باشند.", "Computed Properties in Extensions: Extension نمی‌تواند stored property اضافه کند یا deinitializer داشته باشد و برای conformance پروتکل می‌تواند سازمان‌دهی کد را بهتر کند.", "این درس بخشی از «28. Swift Extensions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Computed Properties in Extensions\nextension String {\n    var firstLetter: String { String(prefix(1)) }\n}\nprint(\"Swift\".firstLetter)",
        "S",
        "کدهای مرتبط با یک قابلیت را در extension همان قابلیت گروه‌بندی کن و از افزودن رفتار نامرتبط به نوع پرهیز کن. (تمرین «Computed Properties in Extensions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(946,
        "Methods in Extensions",
        "Methods in Extensions: Extension به نوع موجود امکان افزودن computed property، method، initializer، subscript، nested type و conformance را بدون دستکاری تعریف اصلی می‌دهد.",
        ["Methods in Extensions: Extensionها روی struct، class، enum، protocol و نوع‌های استاندارد کتابخانه کار می‌کنند و می‌توانند شرطی یا محدود به where باشند.", "Methods in Extensions: Extension نمی‌تواند stored property اضافه کند یا deinitializer داشته باشد و برای conformance پروتکل می‌تواند سازمان‌دهی کد را بهتر کند.", "این درس بخشی از «28. Swift Extensions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Methods in Extensions\nextension String {\n    func shout() -> String { uppercased() + \"!\" }\n}\nprint(\"swift\".shout())",
        "SWIFT!",
        "کدهای مرتبط با یک قابلیت را در extension همان قابلیت گروه‌بندی کن و از افزودن رفتار نامرتبط به نوع پرهیز کن. (تمرین «Methods in Extensions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(947,
        "Initializers in Extensions",
        "Initializers in Extensions: Extension به نوع موجود امکان افزودن computed property، method، initializer، subscript، nested type و conformance را بدون دستکاری تعریف اصلی می‌دهد.",
        ["Initializers in Extensions: Extensionها روی struct، class، enum، protocol و نوع‌های استاندارد کتابخانه کار می‌کنند و می‌توانند شرطی یا محدود به where باشند.", "Initializers in Extensions: Extension نمی‌تواند stored property اضافه کند یا deinitializer داشته باشد و برای conformance پروتکل می‌تواند سازمان‌دهی کد را بهتر کند.", "این درس بخشی از «28. Swift Extensions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Initializers in Extensions\nstruct Size {\n    var width: Int\n    var height: Int\n}\nextension Size {\n    init(width: Int) {\n        self.init(width: width, height: 0)\n    }\n}\nprint(Size(width: 4).height)",
        "0",
        "کدهای مرتبط با یک قابلیت را در extension همان قابلیت گروه‌بندی کن و از افزودن رفتار نامرتبط به نوع پرهیز کن. (تمرین «Initializers in Extensions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(948,
        "Subscripts in Extensions",
        "Subscripts in Extensions: Extension به نوع موجود امکان افزودن computed property، method، initializer، subscript، nested type و conformance را بدون دستکاری تعریف اصلی می‌دهد.",
        ["Subscripts in Extensions: Extensionها روی struct، class، enum، protocol و نوع‌های استاندارد کتابخانه کار می‌کنند و می‌توانند شرطی یا محدود به where باشند.", "Subscripts in Extensions: Extension نمی‌تواند stored property اضافه کند یا deinitializer داشته باشد و برای conformance پروتکل می‌تواند سازمان‌دهی کد را بهتر کند.", "این درس بخشی از «28. Swift Extensions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Subscripts in Extensions\nextension Array {\n    subscript(safe index: Int) -> Element? {\n        indices.contains(index) ? self[index] : nil\n    }\n}\nprint([1, 2][safe: 5] == nil)",
        "true",
        "کدهای مرتبط با یک قابلیت را در extension همان قابلیت گروه‌بندی کن و از افزودن رفتار نامرتبط به نوع پرهیز کن. (تمرین «Subscripts in Extensions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(949,
        "Nested Types in Extensions",
        "Nested Types in Extensions: Extension به نوع موجود امکان افزودن computed property، method، initializer، subscript، nested type و conformance را بدون دستکاری تعریف اصلی می‌دهد.",
        ["Nested Types in Extensions: Extensionها روی struct، class، enum، protocol و نوع‌های استاندارد کتابخانه کار می‌کنند و می‌توانند شرطی یا محدود به where باشند.", "Nested Types in Extensions: Extension نمی‌تواند stored property اضافه کند یا deinitializer داشته باشد و برای conformance پروتکل می‌تواند سازمان‌دهی کد را بهتر کند.", "این درس بخشی از «28. Swift Extensions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Nested Types in Extensions\nextension String {\n    struct Info { let length: Int }\n}\nprint(String.Info(length: 5).length)",
        "5",
        "کدهای مرتبط با یک قابلیت را در extension همان قابلیت گروه‌بندی کن و از افزودن رفتار نامرتبط به نوع پرهیز کن. (تمرین «Nested Types in Extensions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(950,
        "Protocol Conformance through Extensions",
        "Protocol Conformance through Extensions: Extension به نوع موجود امکان افزودن computed property، method، initializer، subscript، nested type و conformance را بدون دستکاری تعریف اصلی می‌دهد.",
        ["Protocol Conformance through Extensions: Extensionها روی struct، class، enum، protocol و نوع‌های استاندارد کتابخانه کار می‌کنند و می‌توانند شرطی یا محدود به where باشند.", "Protocol Conformance through Extensions: Extension نمی‌تواند stored property اضافه کند یا deinitializer داشته باشد و برای conformance پروتکل می‌تواند سازمان‌دهی کد را بهتر کند.", "این درس بخشی از «28. Swift Extensions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Protocol Conformance through Extensions\nprotocol Runner {\n    func run() -> String\n}\nextension Runner {\n    func run() -> String { \"default run\" }\n}\nstruct Bot: Runner {}\nprint(Bot().run())",
        "default run",
        "کدهای مرتبط با یک قابلیت را در extension همان قابلیت گروه‌بندی کن و از افزودن رفتار نامرتبط به نوع پرهیز کن. (تمرین «Protocol Conformance through Extensions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(951,
        "Conditional Extensions",
        "Conditional Extensions: Extension به نوع موجود امکان افزودن computed property، method، initializer، subscript، nested type و conformance را بدون دستکاری تعریف اصلی می‌دهد.",
        ["Conditional Extensions: Extensionها روی struct، class، enum، protocol و نوع‌های استاندارد کتابخانه کار می‌کنند و می‌توانند شرطی یا محدود به where باشند.", "Conditional Extensions: Extension نمی‌تواند stored property اضافه کند یا deinitializer داشته باشد و برای conformance پروتکل می‌تواند سازمان‌دهی کد را بهتر کند.", "این درس بخشی از «28. Swift Extensions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Conditional Extensions\nextension Array where Element == Int {\n    func sum() -> Int { reduce(0, +) }\n}\nprint([1, 2, 3].sum())",
        "6",
        "کدهای مرتبط با یک قابلیت را در extension همان قابلیت گروه‌بندی کن و از افزودن رفتار نامرتبط به نوع پرهیز کن. (تمرین «Conditional Extensions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(952,
        "Extensions with where Clauses",
        "Extensions with where Clauses: Extension به نوع موجود امکان افزودن computed property، method، initializer، subscript، nested type و conformance را بدون دستکاری تعریف اصلی می‌دهد.",
        ["Extensions with where Clauses: Extensionها روی struct، class، enum، protocol و نوع‌های استاندارد کتابخانه کار می‌کنند و می‌توانند شرطی یا محدود به where باشند.", "Extensions with where Clauses: Extension نمی‌تواند stored property اضافه کند یا deinitializer داشته باشد و برای conformance پروتکل می‌تواند سازمان‌دهی کد را بهتر کند.", "این درس بخشی از «28. Swift Extensions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Extensions with where Clauses\nextension Array where Element == Int {\n    func sum() -> Int { reduce(0, +) }\n}\nprint([1, 2, 3].sum())",
        "6",
        "کدهای مرتبط با یک قابلیت را در extension همان قابلیت گروه‌بندی کن و از افزودن رفتار نامرتبط به نوع پرهیز کن. (تمرین «Extensions with where Clauses» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(953,
        "Extension Access Control",
        "Extension Access Control: Extension به نوع موجود امکان افزودن computed property، method، initializer، subscript، nested type و conformance را بدون دستکاری تعریف اصلی می‌دهد.",
        ["Extension Access Control: Extensionها روی struct، class، enum، protocol و نوع‌های استاندارد کتابخانه کار می‌کنند و می‌توانند شرطی یا محدود به where باشند.", "Extension Access Control: Extension نمی‌تواند stored property اضافه کند یا deinitializer داشته باشد و برای conformance پروتکل می‌تواند سازمان‌دهی کد را بهتر کند.", "این درس بخشی از «28. Swift Extensions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Extension Access Control\nextension Int {\n    static let answer = 42\n}\nprint(Int.answer)",
        "42",
        "کدهای مرتبط با یک قابلیت را در extension همان قابلیت گروه‌بندی کن و از افزودن رفتار نامرتبط به نوع پرهیز کن. (تمرین «Extension Access Control» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(954,
        "Extension Limitations",
        "Extension Limitations: Extension به نوع موجود امکان افزودن computed property، method، initializer، subscript، nested type و conformance را بدون دستکاری تعریف اصلی می‌دهد.",
        ["Extension Limitations: Extensionها روی struct، class، enum، protocol و نوع‌های استاندارد کتابخانه کار می‌کنند و می‌توانند شرطی یا محدود به where باشند.", "Extension Limitations: Extension نمی‌تواند stored property اضافه کند یا deinitializer داشته باشد و برای conformance پروتکل می‌تواند سازمان‌دهی کد را بهتر کند.", "این درس بخشی از «28. Swift Extensions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Extension Limitations\nextension Int {\n    static let answer = 42\n}\nprint(Int.answer)",
        "42",
        "کدهای مرتبط با یک قابلیت را در extension همان قابلیت گروه‌بندی کن و از افزودن رفتار نامرتبط به نوع پرهیز کن. (تمرین «Extension Limitations» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(955,
        "Retroactive Conformance",
        "Retroactive Conformance: Extension به نوع موجود امکان افزودن computed property، method، initializer، subscript، nested type و conformance را بدون دستکاری تعریف اصلی می‌دهد.",
        ["Retroactive Conformance: Extensionها روی struct، class، enum، protocol و نوع‌های استاندارد کتابخانه کار می‌کنند و می‌توانند شرطی یا محدود به where باشند.", "Retroactive Conformance: Extension نمی‌تواند stored property اضافه کند یا deinitializer داشته باشد و برای conformance پروتکل می‌تواند سازمان‌دهی کد را بهتر کند.", "این درس بخشی از «28. Swift Extensions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Retroactive Conformance\nprotocol Describable {\n    func describe() -> String\n}\nextension Int: Describable {\n    func describe() -> String { \"number \\(self)\" }\n}\nprint(5.describe())",
        "number 5",
        "کدهای مرتبط با یک قابلیت را در extension همان قابلیت گروه‌بندی کن و از افزودن رفتار نامرتبط به نوع پرهیز کن. (تمرین «Retroactive Conformance» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(956,
        "Extension Best Practices",
        "Extension Best Practices: Extension به نوع موجود امکان افزودن computed property، method، initializer، subscript، nested type و conformance را بدون دستکاری تعریف اصلی می‌دهد.",
        ["Extension Best Practices: Extensionها روی struct، class، enum، protocol و نوع‌های استاندارد کتابخانه کار می‌کنند و می‌توانند شرطی یا محدود به where باشند.", "Extension Best Practices: Extension نمی‌تواند stored property اضافه کند یا deinitializer داشته باشد و برای conformance پروتکل می‌تواند سازمان‌دهی کد را بهتر کند.", "این درس بخشی از «28. Swift Extensions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Extension Best Practices\nextension Array {\n    var middle: Element? { isEmpty ? nil : self[count / 2] }\n}\nprint([1, 2, 3].middle ?? 0)",
        "2",
        "کدهای مرتبط با یک قابلیت را در extension همان قابلیت گروه‌بندی کن و از افزودن رفتار نامرتبط به نوع پرهیز کن. (تمرین «Extension Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
