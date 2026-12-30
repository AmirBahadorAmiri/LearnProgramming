(function () {
    const add = swiftGroup("22. Swift Enumerations and Patterns");

    add(714,
        "Swift Enumerations",
        "Swift Enumerations: Enum در Swift نوعی بسته از حالت‌هاست که می‌تواند raw value، associated value، متد و property داشته باشد و با الگوها تطبیق داده شود.",
        ["Swift Enumerations: Enumها می‌توانند CaseIterable، CustomStringConvertible و پروتکل‌های دیگر را پیاده کنند و حالت بازگشتی با indirect تعریف شود.", "Swift Enumerations: Patternها در switch، if case، guard case و for case مقدارها را باز می‌کنند؛ الگوهای tuple، optional، type-casting و where این قدرت را کامل می‌کنند.", "این درس بخشی از «22. Swift Enumerations and Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Swift Enumerations\nenum Direction {\n    case north, south, east, west\n}\nlet direction = Direction.north\nprint(direction == .north)",
        "true",
        "برای حالت‌های داده‌محور از enum با associated value و برای مجموعه‌های ثابت از raw value استفاده کن. (تمرین «Swift Enumerations» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(715,
        "Defining Enums",
        "Defining Enums: Enum در Swift نوعی بسته از حالت‌هاست که می‌تواند raw value، associated value، متد و property داشته باشد و با الگوها تطبیق داده شود.",
        ["Defining Enums: Enumها می‌توانند CaseIterable، CustomStringConvertible و پروتکل‌های دیگر را پیاده کنند و حالت بازگشتی با indirect تعریف شود.", "Defining Enums: Patternها در switch، if case، guard case و for case مقدارها را باز می‌کنند؛ الگوهای tuple، optional، type-casting و where این قدرت را کامل می‌کنند.", "این درس بخشی از «22. Swift Enumerations and Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Defining Enums\nenum Direction {\n    case north, south, east, west\n}\nlet direction = Direction.north\nprint(direction == .north)",
        "true",
        "برای حالت‌های داده‌محور از enum با associated value و برای مجموعه‌های ثابت از raw value استفاده کن. (تمرین «Defining Enums» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(716,
        "Enum Cases",
        "Enum Cases: Enum در Swift نوعی بسته از حالت‌هاست که می‌تواند raw value، associated value، متد و property داشته باشد و با الگوها تطبیق داده شود.",
        ["Enum Cases: Enumها می‌توانند CaseIterable، CustomStringConvertible و پروتکل‌های دیگر را پیاده کنند و حالت بازگشتی با indirect تعریف شود.", "Enum Cases: Patternها در switch، if case، guard case و for case مقدارها را باز می‌کنند؛ الگوهای tuple، optional، type-casting و where این قدرت را کامل می‌کنند.", "این درس بخشی از «22. Swift Enumerations and Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Enum Cases\nenum Direction {\n    case north, south, east, west\n}\nlet direction = Direction.north\nprint(direction == .north)",
        "true",
        "برای حالت‌های داده‌محور از enum با associated value و برای مجموعه‌های ثابت از raw value استفاده کن. (تمرین «Enum Cases» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(717,
        "Enum Values",
        "Enum Values: Enum در Swift نوعی بسته از حالت‌هاست که می‌تواند raw value، associated value، متد و property داشته باشد و با الگوها تطبیق داده شود.",
        ["Enum Values: Enumها می‌توانند CaseIterable، CustomStringConvertible و پروتکل‌های دیگر را پیاده کنند و حالت بازگشتی با indirect تعریف شود.", "Enum Values: Patternها در switch، if case، guard case و for case مقدارها را باز می‌کنند؛ الگوهای tuple، optional، type-casting و where این قدرت را کامل می‌کنند.", "این درس بخشی از «22. Swift Enumerations and Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Enum Values\nenum Direction {\n    case north, south, east, west\n}\nlet direction = Direction.north\nprint(direction == .north)",
        "true",
        "برای حالت‌های داده‌محور از enum با associated value و برای مجموعه‌های ثابت از raw value استفاده کن. (تمرین «Enum Values» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(718,
        "Enum Initialization",
        "Enum Initialization: Enum در Swift نوعی بسته از حالت‌هاست که می‌تواند raw value، associated value، متد و property داشته باشد و با الگوها تطبیق داده شود.",
        ["Enum Initialization: Enumها می‌توانند CaseIterable، CustomStringConvertible و پروتکل‌های دیگر را پیاده کنند و حالت بازگشتی با indirect تعریف شود.", "Enum Initialization: Patternها در switch، if case، guard case و for case مقدارها را باز می‌کنند؛ الگوهای tuple، optional، type-casting و where این قدرت را کامل می‌کنند.", "این درس بخشی از «22. Swift Enumerations and Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Enum Initialization\nenum Direction {\n    case north, south, east, west\n}\nlet direction = Direction.north\nprint(direction == .north)",
        "true",
        "برای حالت‌های داده‌محور از enum با associated value و برای مجموعه‌های ثابت از raw value استفاده کن. (تمرین «Enum Initialization» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(719,
        "Raw Values",
        "Raw Values: Enum در Swift نوعی بسته از حالت‌هاست که می‌تواند raw value، associated value، متد و property داشته باشد و با الگوها تطبیق داده شود.",
        ["Raw Values: Enumها می‌توانند CaseIterable، CustomStringConvertible و پروتکل‌های دیگر را پیاده کنند و حالت بازگشتی با indirect تعریف شود.", "Raw Values: Patternها در switch، if case، guard case و for case مقدارها را باز می‌کنند؛ الگوهای tuple، optional، type-casting و where این قدرت را کامل می‌کنند.", "این درس بخشی از «22. Swift Enumerations and Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Raw Values\nenum Status: String {\n    case active = \"active\"\n    case inactive = \"inactive\"\n}\nlet status = Status(rawValue: \"active\")\nprint(status?.rawValue ?? \"unknown\")",
        "active",
        "برای حالت‌های داده‌محور از enum با associated value و برای مجموعه‌های ثابت از raw value استفاده کن. (تمرین «Raw Values» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(720,
        "Raw Value Types",
        "Raw Value Types: Enum در Swift نوعی بسته از حالت‌هاست که می‌تواند raw value، associated value، متد و property داشته باشد و با الگوها تطبیق داده شود.",
        ["Raw Value Types: Enumها می‌توانند CaseIterable، CustomStringConvertible و پروتکل‌های دیگر را پیاده کنند و حالت بازگشتی با indirect تعریف شود.", "Raw Value Types: Patternها در switch، if case، guard case و for case مقدارها را باز می‌کنند؛ الگوهای tuple، optional، type-casting و where این قدرت را کامل می‌کنند.", "این درس بخشی از «22. Swift Enumerations and Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Raw Value Types\nenum Status: String {\n    case active = \"active\"\n    case inactive = \"inactive\"\n}\nlet status = Status(rawValue: \"active\")\nprint(status?.rawValue ?? \"unknown\")",
        "active",
        "برای حالت‌های داده‌محور از enum با associated value و برای مجموعه‌های ثابت از raw value استفاده کن. (تمرین «Raw Value Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(721,
        "Raw Value Access",
        "Raw Value Access: Enum در Swift نوعی بسته از حالت‌هاست که می‌تواند raw value، associated value، متد و property داشته باشد و با الگوها تطبیق داده شود.",
        ["Raw Value Access: Enumها می‌توانند CaseIterable، CustomStringConvertible و پروتکل‌های دیگر را پیاده کنند و حالت بازگشتی با indirect تعریف شود.", "Raw Value Access: Patternها در switch، if case، guard case و for case مقدارها را باز می‌کنند؛ الگوهای tuple، optional، type-casting و where این قدرت را کامل می‌کنند.", "این درس بخشی از «22. Swift Enumerations and Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Raw Value Access\nenum Status: String {\n    case active = \"active\"\n    case inactive = \"inactive\"\n}\nlet status = Status(rawValue: \"active\")\nprint(status?.rawValue ?? \"unknown\")",
        "active",
        "برای حالت‌های داده‌محور از enum با associated value و برای مجموعه‌های ثابت از raw value استفاده کن. (تمرین «Raw Value Access» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(722,
        "Raw Value Initialization",
        "Raw Value Initialization: Enum در Swift نوعی بسته از حالت‌هاست که می‌تواند raw value، associated value، متد و property داشته باشد و با الگوها تطبیق داده شود.",
        ["Raw Value Initialization: Enumها می‌توانند CaseIterable، CustomStringConvertible و پروتکل‌های دیگر را پیاده کنند و حالت بازگشتی با indirect تعریف شود.", "Raw Value Initialization: Patternها در switch، if case، guard case و for case مقدارها را باز می‌کنند؛ الگوهای tuple، optional، type-casting و where این قدرت را کامل می‌کنند.", "این درس بخشی از «22. Swift Enumerations and Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Raw Value Initialization\nenum Status: String {\n    case active = \"active\"\n    case inactive = \"inactive\"\n}\nlet status = Status(rawValue: \"active\")\nprint(status?.rawValue ?? \"unknown\")",
        "active",
        "برای حالت‌های داده‌محور از enum با associated value و برای مجموعه‌های ثابت از raw value استفاده کن. (تمرین «Raw Value Initialization» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(723,
        "Associated Values",
        "Associated Values: Enum در Swift نوعی بسته از حالت‌هاست که می‌تواند raw value، associated value، متد و property داشته باشد و با الگوها تطبیق داده شود.",
        ["Associated Values: Enumها می‌توانند CaseIterable، CustomStringConvertible و پروتکل‌های دیگر را پیاده کنند و حالت بازگشتی با indirect تعریف شود.", "Associated Values: Patternها در switch، if case، guard case و for case مقدارها را باز می‌کنند؛ الگوهای tuple، optional، type-casting و where این قدرت را کامل می‌کنند.", "این درس بخشی از «22. Swift Enumerations and Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Associated Values\nenum Event {\n    case message(String, Int)\n    case quit\n}\nlet event = Event.message(\"hello\", 2)\nswitch event {\ncase .message(let text, let count):\n    print(text, count)\ncase .quit:\n    print(\"quit\")\n}",
        "hello 2",
        "برای حالت‌های داده‌محور از enum با associated value و برای مجموعه‌های ثابت از raw value استفاده کن. (تمرین «Associated Values» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(724,
        "Enum Associated Data",
        "Enum Associated Data: Enum در Swift نوعی بسته از حالت‌هاست که می‌تواند raw value، associated value، متد و property داشته باشد و با الگوها تطبیق داده شود.",
        ["Enum Associated Data: Enumها می‌توانند CaseIterable، CustomStringConvertible و پروتکل‌های دیگر را پیاده کنند و حالت بازگشتی با indirect تعریف شود.", "Enum Associated Data: Patternها در switch، if case، guard case و for case مقدارها را باز می‌کنند؛ الگوهای tuple، optional، type-casting و where این قدرت را کامل می‌کنند.", "این درس بخشی از «22. Swift Enumerations and Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Enum Associated Data\nenum Event {\n    case message(String, Int)\n    case quit\n}\nlet event = Event.message(\"hello\", 2)\nswitch event {\ncase .message(let text, let count):\n    print(text, count)\ncase .quit:\n    print(\"quit\")\n}",
        "hello 2",
        "برای حالت‌های داده‌محور از enum با associated value و برای مجموعه‌های ثابت از raw value استفاده کن. (تمرین «Enum Associated Data» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(725,
        "Multiple Associated Values",
        "Multiple Associated Values: Enum در Swift نوعی بسته از حالت‌هاست که می‌تواند raw value، associated value، متد و property داشته باشد و با الگوها تطبیق داده شود.",
        ["Multiple Associated Values: Enumها می‌توانند CaseIterable، CustomStringConvertible و پروتکل‌های دیگر را پیاده کنند و حالت بازگشتی با indirect تعریف شود.", "Multiple Associated Values: Patternها در switch، if case، guard case و for case مقدارها را باز می‌کنند؛ الگوهای tuple، optional، type-casting و where این قدرت را کامل می‌کنند.", "این درس بخشی از «22. Swift Enumerations and Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Multiple Associated Values\nenum Event {\n    case message(String, Int)\n    case quit\n}\nlet event = Event.message(\"hello\", 2)\nswitch event {\ncase .message(let text, let count):\n    print(text, count)\ncase .quit:\n    print(\"quit\")\n}",
        "hello 2",
        "برای حالت‌های داده‌محور از enum با associated value و برای مجموعه‌های ثابت از raw value استفاده کن. (تمرین «Multiple Associated Values» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(726,
        "Enum Methods",
        "Enum Methods: Enum در Swift نوعی بسته از حالت‌هاست که می‌تواند raw value، associated value، متد و property داشته باشد و با الگوها تطبیق داده شود.",
        ["Enum Methods: Enumها می‌توانند CaseIterable، CustomStringConvertible و پروتکل‌های دیگر را پیاده کنند و حالت بازگشتی با indirect تعریف شود.", "Enum Methods: Patternها در switch، if case، guard case و for case مقدارها را باز می‌کنند؛ الگوهای tuple، optional، type-casting و where این قدرت را کامل می‌کنند.", "این درس بخشی از «22. Swift Enumerations and Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Enum Methods\nenum Planet {\n    case earth\n    static let home = \"Earth\"\n    var name: String {\n        switch self {\n        case .earth: return \"earth\"\n        }\n    }\n    func describe() -> String { \"Planet: \" + name }\n}\nprint(Planet.earth.describe(), Planet.home)",
        "Planet: earth Earth",
        "برای حالت‌های داده‌محور از enum با associated value و برای مجموعه‌های ثابت از raw value استفاده کن. (تمرین «Enum Methods» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(727,
        "Enum Properties",
        "Enum Properties: Enum در Swift نوعی بسته از حالت‌هاست که می‌تواند raw value، associated value، متد و property داشته باشد و با الگوها تطبیق داده شود.",
        ["Enum Properties: Enumها می‌توانند CaseIterable، CustomStringConvertible و پروتکل‌های دیگر را پیاده کنند و حالت بازگشتی با indirect تعریف شود.", "Enum Properties: Patternها در switch، if case، guard case و for case مقدارها را باز می‌کنند؛ الگوهای tuple، optional، type-casting و where این قدرت را کامل می‌کنند.", "این درس بخشی از «22. Swift Enumerations and Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Enum Properties\nenum Planet {\n    case earth\n    static let home = \"Earth\"\n    var name: String {\n        switch self {\n        case .earth: return \"earth\"\n        }\n    }\n    func describe() -> String { \"Planet: \" + name }\n}\nprint(Planet.earth.describe(), Planet.home)",
        "Planet: earth Earth",
        "برای حالت‌های داده‌محور از enum با associated value و برای مجموعه‌های ثابت از raw value استفاده کن. (تمرین «Enum Properties» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(728,
        "Computed Properties in Enums",
        "Computed Properties in Enums: Enum در Swift نوعی بسته از حالت‌هاست که می‌تواند raw value، associated value، متد و property داشته باشد و با الگوها تطبیق داده شود.",
        ["Computed Properties in Enums: Enumها می‌توانند CaseIterable، CustomStringConvertible و پروتکل‌های دیگر را پیاده کنند و حالت بازگشتی با indirect تعریف شود.", "Computed Properties in Enums: Patternها در switch، if case، guard case و for case مقدارها را باز می‌کنند؛ الگوهای tuple، optional، type-casting و where این قدرت را کامل می‌کنند.", "این درس بخشی از «22. Swift Enumerations and Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Computed Properties in Enums\nenum Planet {\n    case earth\n    static let home = \"Earth\"\n    var name: String {\n        switch self {\n        case .earth: return \"earth\"\n        }\n    }\n    func describe() -> String { \"Planet: \" + name }\n}\nprint(Planet.earth.describe(), Planet.home)",
        "Planet: earth Earth",
        "برای حالت‌های داده‌محور از enum با associated value و برای مجموعه‌های ثابت از raw value استفاده کن. (تمرین «Computed Properties in Enums» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(729,
        "Static Properties in Enums",
        "Static Properties in Enums: Enum در Swift نوعی بسته از حالت‌هاست که می‌تواند raw value، associated value، متد و property داشته باشد و با الگوها تطبیق داده شود.",
        ["Static Properties in Enums: Enumها می‌توانند CaseIterable، CustomStringConvertible و پروتکل‌های دیگر را پیاده کنند و حالت بازگشتی با indirect تعریف شود.", "Static Properties in Enums: Patternها در switch، if case، guard case و for case مقدارها را باز می‌کنند؛ الگوهای tuple، optional، type-casting و where این قدرت را کامل می‌کنند.", "این درس بخشی از «22. Swift Enumerations and Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Static Properties in Enums\nenum Planet {\n    case earth\n    static let home = \"Earth\"\n    var name: String {\n        switch self {\n        case .earth: return \"earth\"\n        }\n    }\n    func describe() -> String { \"Planet: \" + name }\n}\nprint(Planet.earth.describe(), Planet.home)",
        "Planet: earth Earth",
        "برای حالت‌های داده‌محور از enum با associated value و برای مجموعه‌های ثابت از raw value استفاده کن. (تمرین «Static Properties in Enums» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(730,
        "Enum Initializers",
        "Enum Initializers: Enum در Swift نوعی بسته از حالت‌هاست که می‌تواند raw value، associated value، متد و property داشته باشد و با الگوها تطبیق داده شود.",
        ["Enum Initializers: Enumها می‌توانند CaseIterable، CustomStringConvertible و پروتکل‌های دیگر را پیاده کنند و حالت بازگشتی با indirect تعریف شود.", "Enum Initializers: Patternها در switch، if case، guard case و for case مقدارها را باز می‌کنند؛ الگوهای tuple، optional، type-casting و where این قدرت را کامل می‌کنند.", "این درس بخشی از «22. Swift Enumerations and Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Enum Initializers\nenum Toggle: Equatable {\n    case off, on\n    mutating func flip() {\n        self = self == .off ? .on : .off\n    }\n}\nvar toggle = Toggle.off\ntoggle.flip()\nprint(toggle == .on)",
        "true",
        "برای حالت‌های داده‌محور از enum با associated value و برای مجموعه‌های ثابت از raw value استفاده کن. (تمرین «Enum Initializers» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(731,
        "Enum Mutating Methods",
        "Enum Mutating Methods: Enum در Swift نوعی بسته از حالت‌هاست که می‌تواند raw value، associated value، متد و property داشته باشد و با الگوها تطبیق داده شود.",
        ["Enum Mutating Methods: Enumها می‌توانند CaseIterable، CustomStringConvertible و پروتکل‌های دیگر را پیاده کنند و حالت بازگشتی با indirect تعریف شود.", "Enum Mutating Methods: Patternها در switch، if case، guard case و for case مقدارها را باز می‌کنند؛ الگوهای tuple، optional، type-casting و where این قدرت را کامل می‌کنند.", "این درس بخشی از «22. Swift Enumerations and Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Enum Mutating Methods\nenum Toggle: Equatable {\n    case off, on\n    mutating func flip() {\n        self = self == .off ? .on : .off\n    }\n}\nvar toggle = Toggle.off\ntoggle.flip()\nprint(toggle == .on)",
        "true",
        "برای حالت‌های داده‌محور از enum با associated value و برای مجموعه‌های ثابت از raw value استفاده کن. (تمرین «Enum Mutating Methods» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(732,
        "Enum Pattern Matching",
        "Enum Pattern Matching: Enum در Swift نوعی بسته از حالت‌هاست که می‌تواند raw value، associated value، متد و property داشته باشد و با الگوها تطبیق داده شود.",
        ["Enum Pattern Matching: Enumها می‌توانند CaseIterable، CustomStringConvertible و پروتکل‌های دیگر را پیاده کنند و حالت بازگشتی با indirect تعریف شود.", "Enum Pattern Matching: Patternها در switch، if case، guard case و for case مقدارها را باز می‌کنند؛ الگوهای tuple، optional، type-casting و where این قدرت را کامل می‌کنند.", "این درس بخشی از «22. Swift Enumerations and Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Enum Pattern Matching\nenum Result2 {\n    case success(Int)\n    case failure(String)\n}\nfunc show(_ result: Result2) {\n    switch result {\n    case .success(let value): print(\"ok\", value)\n    case .failure(let message): print(\"error\", message)\n    }\n}\nshow(.success(3))",
        "ok 3",
        "برای حالت‌های داده‌محور از enum با associated value و برای مجموعه‌های ثابت از raw value استفاده کن. (تمرین «Enum Pattern Matching» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(733,
        "Enum with Switch",
        "Enum with Switch: Enum در Swift نوعی بسته از حالت‌هاست که می‌تواند raw value، associated value، متد و property داشته باشد و با الگوها تطبیق داده شود.",
        ["Enum with Switch: Enumها می‌توانند CaseIterable، CustomStringConvertible و پروتکل‌های دیگر را پیاده کنند و حالت بازگشتی با indirect تعریف شود.", "Enum with Switch: Patternها در switch، if case، guard case و for case مقدارها را باز می‌کنند؛ الگوهای tuple، optional، type-casting و where این قدرت را کامل می‌کنند.", "این درس بخشی از «22. Swift Enumerations and Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Enum with Switch\nenum Result2 {\n    case success(Int)\n    case failure(String)\n}\nfunc show(_ result: Result2) {\n    switch result {\n    case .success(let value): print(\"ok\", value)\n    case .failure(let message): print(\"error\", message)\n    }\n}\nshow(.success(3))",
        "ok 3",
        "برای حالت‌های داده‌محور از enum با associated value و برای مجموعه‌های ثابت از raw value استفاده کن. (تمرین «Enum with Switch» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(734,
        "Enum with if case",
        "Enum with if case: Enum در Swift نوعی بسته از حالت‌هاست که می‌تواند raw value، associated value، متد و property داشته باشد و با الگوها تطبیق داده شود.",
        ["Enum with if case: Enumها می‌توانند CaseIterable، CustomStringConvertible و پروتکل‌های دیگر را پیاده کنند و حالت بازگشتی با indirect تعریف شود.", "Enum with if case: Patternها در switch، if case، guard case و for case مقدارها را باز می‌کنند؛ الگوهای tuple، optional، type-casting و where این قدرت را کامل می‌کنند.", "این درس بخشی از «22. Swift Enumerations and Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Enum with if case\nenum Token { case word(String), number(Int) }\nlet token = Token.word(\"Swift\")\nif case .word(let value) = token {\n    print(value)\n}",
        "Swift",
        "برای حالت‌های داده‌محور از enum با associated value و برای مجموعه‌های ثابت از raw value استفاده کن. (تمرین «Enum with if case» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(735,
        "Enum with guard case",
        "Enum with guard case: Enum در Swift نوعی بسته از حالت‌هاست که می‌تواند raw value، associated value، متد و property داشته باشد و با الگوها تطبیق داده شود.",
        ["Enum with guard case: Enumها می‌توانند CaseIterable، CustomStringConvertible و پروتکل‌های دیگر را پیاده کنند و حالت بازگشتی با indirect تعریف شود.", "Enum with guard case: Patternها در switch، if case، guard case و for case مقدارها را باز می‌کنند؛ الگوهای tuple، optional، type-casting و where این قدرت را کامل می‌کنند.", "این درس بخشی از «22. Swift Enumerations and Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Enum with guard case\nenum Token { case word(String), number(Int) }\nlet token = Token.word(\"Swift\")\nif case .word(let value) = token {\n    print(value)\n}",
        "Swift",
        "برای حالت‌های داده‌محور از enum با associated value و برای مجموعه‌های ثابت از raw value استفاده کن. (تمرین «Enum with guard case» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(736,
        "Enum with for case",
        "Enum with for case: Enum در Swift نوعی بسته از حالت‌هاست که می‌تواند raw value، associated value، متد و property داشته باشد و با الگوها تطبیق داده شود.",
        ["Enum with for case: Enumها می‌توانند CaseIterable، CustomStringConvertible و پروتکل‌های دیگر را پیاده کنند و حالت بازگشتی با indirect تعریف شود.", "Enum with for case: Patternها در switch، if case، guard case و for case مقدارها را باز می‌کنند؛ الگوهای tuple، optional، type-casting و where این قدرت را کامل می‌کنند.", "این درس بخشی از «22. Swift Enumerations and Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Enum with for case\nenum Slot { case filled(Int), empty }\nlet slots: [Slot] = [.filled(1), .empty, .filled(2)]\nfor case .filled(let value) in slots {\n    print(value)\n}",
        "1\n2",
        "برای حالت‌های داده‌محور از enum با associated value و برای مجموعه‌های ثابت از raw value استفاده کن. (تمرین «Enum with for case» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(737,
        "Recursive Enumerations",
        "Recursive Enumerations: Enum در Swift نوعی بسته از حالت‌هاست که می‌تواند raw value، associated value، متد و property داشته باشد و با الگوها تطبیق داده شود.",
        ["Recursive Enumerations: Enumها می‌توانند CaseIterable، CustomStringConvertible و پروتکل‌های دیگر را پیاده کنند و حالت بازگشتی با indirect تعریف شود.", "Recursive Enumerations: Patternها در switch، if case، guard case و for case مقدارها را باز می‌کنند؛ الگوهای tuple، optional، type-casting و where این قدرت را کامل می‌کنند.", "این درس بخشی از «22. Swift Enumerations and Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Recursive Enumerations\nindirect enum Tree {\n    case leaf(Int)\n    case node(Tree, Tree)\n}\nfunc sum(_ tree: Tree) -> Int {\n    switch tree {\n    case .leaf(let value): return value\n    case .node(let left, let right): return sum(left) + sum(right)\n    }\n}\nprint(sum(.node(.leaf(1), .leaf(2))))",
        "3",
        "برای حالت‌های داده‌محور از enum با associated value و برای مجموعه‌های ثابت از raw value استفاده کن. (تمرین «Recursive Enumerations» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(738,
        "indirect Keyword",
        "indirect Keyword: Enum در Swift نوعی بسته از حالت‌هاست که می‌تواند raw value، associated value، متد و property داشته باشد و با الگوها تطبیق داده شود.",
        ["indirect Keyword: Enumها می‌توانند CaseIterable، CustomStringConvertible و پروتکل‌های دیگر را پیاده کنند و حالت بازگشتی با indirect تعریف شود.", "indirect Keyword: Patternها در switch، if case، guard case و for case مقدارها را باز می‌کنند؛ الگوهای tuple، optional، type-casting و where این قدرت را کامل می‌کنند.", "این درس بخشی از «22. Swift Enumerations and Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// indirect Keyword\nindirect enum Tree {\n    case leaf(Int)\n    case node(Tree, Tree)\n}\nfunc sum(_ tree: Tree) -> Int {\n    switch tree {\n    case .leaf(let value): return value\n    case .node(let left, let right): return sum(left) + sum(right)\n    }\n}\nprint(sum(.node(.leaf(1), .leaf(2))))",
        "3",
        "برای حالت‌های داده‌محور از enum با associated value و برای مجموعه‌های ثابت از raw value استفاده کن. (تمرین «indirect Keyword» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(739,
        "Nested Enums",
        "Nested Enums: Enum در Swift نوعی بسته از حالت‌هاست که می‌تواند raw value، associated value، متد و property داشته باشد و با الگوها تطبیق داده شود.",
        ["Nested Enums: Enumها می‌توانند CaseIterable، CustomStringConvertible و پروتکل‌های دیگر را پیاده کنند و حالت بازگشتی با indirect تعریف شود.", "Nested Enums: Patternها در switch، if case، guard case و for case مقدارها را باز می‌کنند؛ الگوهای tuple، optional، type-casting و where این قدرت را کامل می‌کنند.", "این درس بخشی از «22. Swift Enumerations and Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Nested Enums\nenum App {\n    enum Screen { case home, settings }\n}\nprint(App.Screen.home == .home)",
        "true",
        "برای حالت‌های داده‌محور از enum با associated value و برای مجموعه‌های ثابت از raw value استفاده کن. (تمرین «Nested Enums» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(740,
        "Enum Protocol Conformance",
        "Enum Protocol Conformance: Enum در Swift نوعی بسته از حالت‌هاست که می‌تواند raw value، associated value، متد و property داشته باشد و با الگوها تطبیق داده شود.",
        ["Enum Protocol Conformance: Enumها می‌توانند CaseIterable، CustomStringConvertible و پروتکل‌های دیگر را پیاده کنند و حالت بازگشتی با indirect تعریف شود.", "Enum Protocol Conformance: Patternها در switch، if case، guard case و for case مقدارها را باز می‌کنند؛ الگوهای tuple، optional، type-casting و where این قدرت را کامل می‌کنند.", "این درس بخشی از «22. Swift Enumerations and Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Enum Protocol Conformance\nenum Color: String, CaseIterable {\n    case red, green\n}\nprint(Color.allCases.map { $0.rawValue })",
        "[\"red\", \"green\"]",
        "برای حالت‌های داده‌محور از enum با associated value و برای مجموعه‌های ثابت از raw value استفاده کن. (تمرین «Enum Protocol Conformance» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(741,
        "CaseIterable",
        "CaseIterable: Enum در Swift نوعی بسته از حالت‌هاست که می‌تواند raw value، associated value، متد و property داشته باشد و با الگوها تطبیق داده شود.",
        ["CaseIterable: Enumها می‌توانند CaseIterable، CustomStringConvertible و پروتکل‌های دیگر را پیاده کنند و حالت بازگشتی با indirect تعریف شود.", "CaseIterable: Patternها در switch، if case، guard case و for case مقدارها را باز می‌کنند؛ الگوهای tuple، optional، type-casting و where این قدرت را کامل می‌کنند.", "این درس بخشی از «22. Swift Enumerations and Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// CaseIterable\nenum Color: String, CaseIterable {\n    case red, green\n}\nprint(Color.allCases.map { $0.rawValue })",
        "[\"red\", \"green\"]",
        "برای حالت‌های داده‌محور از enum با associated value و برای مجموعه‌های ثابت از raw value استفاده کن. (تمرین «CaseIterable» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(742,
        "allCases",
        "allCases: Enum در Swift نوعی بسته از حالت‌هاست که می‌تواند raw value، associated value، متد و property داشته باشد و با الگوها تطبیق داده شود.",
        ["allCases: Enumها می‌توانند CaseIterable، CustomStringConvertible و پروتکل‌های دیگر را پیاده کنند و حالت بازگشتی با indirect تعریف شود.", "allCases: Patternها در switch، if case، guard case و for case مقدارها را باز می‌کنند؛ الگوهای tuple، optional، type-casting و where این قدرت را کامل می‌کنند.", "این درس بخشی از «22. Swift Enumerations and Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// allCases\nenum Color: String, CaseIterable {\n    case red, green\n}\nprint(Color.allCases.map { $0.rawValue })",
        "[\"red\", \"green\"]",
        "برای حالت‌های داده‌محور از enum با associated value و برای مجموعه‌های ثابت از raw value استفاده کن. (تمرین «allCases» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(743,
        "CustomStringConvertible",
        "CustomStringConvertible: Enum در Swift نوعی بسته از حالت‌هاست که می‌تواند raw value، associated value، متد و property داشته باشد و با الگوها تطبیق داده شود.",
        ["CustomStringConvertible: Enumها می‌توانند CaseIterable، CustomStringConvertible و پروتکل‌های دیگر را پیاده کنند و حالت بازگشتی با indirect تعریف شود.", "CustomStringConvertible: Patternها در switch، if case، guard case و for case مقدارها را باز می‌کنند؛ الگوهای tuple، optional، type-casting و where این قدرت را کامل می‌کنند.", "این درس بخشی از «22. Swift Enumerations and Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// CustomStringConvertible\nenum Flag: CustomStringConvertible {\n    case on, off\n    var description: String {\n        switch self {\n        case .on: return \"ON\"\n        case .off: return \"OFF\"\n        }\n    }\n}\nprint(Flag.on)",
        "ON",
        "برای حالت‌های داده‌محور از enum با associated value و برای مجموعه‌های ثابت از raw value استفاده کن. (تمرین «CustomStringConvertible» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(744,
        "Enum Best Practices",
        "Enum Best Practices: Enum در Swift نوعی بسته از حالت‌هاست که می‌تواند raw value، associated value، متد و property داشته باشد و با الگوها تطبیق داده شود.",
        ["Enum Best Practices: Enumها می‌توانند CaseIterable، CustomStringConvertible و پروتکل‌های دیگر را پیاده کنند و حالت بازگشتی با indirect تعریف شود.", "Enum Best Practices: Patternها در switch، if case، guard case و for case مقدارها را باز می‌کنند؛ الگوهای tuple، optional، type-casting و where این قدرت را کامل می‌کنند.", "این درس بخشی از «22. Swift Enumerations and Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Enum Best Practices\nenum Flag: CustomStringConvertible {\n    case on, off\n    var description: String {\n        switch self {\n        case .on: return \"ON\"\n        case .off: return \"OFF\"\n        }\n    }\n}\nprint(Flag.on)",
        "ON",
        "برای حالت‌های داده‌محور از enum با associated value و برای مجموعه‌های ثابت از raw value استفاده کن. (تمرین «Enum Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(745,
        "Swift Patterns",
        "Swift Patterns: Enum در Swift نوعی بسته از حالت‌هاست که می‌تواند raw value، associated value، متد و property داشته باشد و با الگوها تطبیق داده شود.",
        ["Swift Patterns: Enumها می‌توانند CaseIterable، CustomStringConvertible و پروتکل‌های دیگر را پیاده کنند و حالت بازگشتی با indirect تعریف شود.", "Swift Patterns: Patternها در switch، if case، guard case و for case مقدارها را باز می‌کنند؛ الگوهای tuple، optional، type-casting و where این قدرت را کامل می‌کنند.", "این درس بخشی از «22. Swift Enumerations and Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Swift Patterns\nlet pair = (1, \"Swift\")\nswitch pair {\ncase (1, let name):\n    print(name)\ndefault:\n    print(\"other\")\n}",
        "Swift",
        "برای حالت‌های داده‌محور از enum با associated value و برای مجموعه‌های ثابت از raw value استفاده کن. (تمرین «Swift Patterns» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(746,
        "Expression Patterns",
        "Expression Patterns: Enum در Swift نوعی بسته از حالت‌هاست که می‌تواند raw value، associated value، متد و property داشته باشد و با الگوها تطبیق داده شود.",
        ["Expression Patterns: Enumها می‌توانند CaseIterable، CustomStringConvertible و پروتکل‌های دیگر را پیاده کنند و حالت بازگشتی با indirect تعریف شود.", "Expression Patterns: Patternها در switch، if case، guard case و for case مقدارها را باز می‌کنند؛ الگوهای tuple، optional، type-casting و where این قدرت را کامل می‌کنند.", "این درس بخشی از «22. Swift Enumerations and Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Expression Patterns\nlet pair = (1, \"Swift\")\nswitch pair {\ncase (1, let name):\n    print(name)\ndefault:\n    print(\"other\")\n}",
        "Swift",
        "برای حالت‌های داده‌محور از enum با associated value و برای مجموعه‌های ثابت از raw value استفاده کن. (تمرین «Expression Patterns» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(747,
        "Value-Binding Patterns",
        "Value-Binding Patterns: Enum در Swift نوعی بسته از حالت‌هاست که می‌تواند raw value، associated value، متد و property داشته باشد و با الگوها تطبیق داده شود.",
        ["Value-Binding Patterns: Enumها می‌توانند CaseIterable، CustomStringConvertible و پروتکل‌های دیگر را پیاده کنند و حالت بازگشتی با indirect تعریف شود.", "Value-Binding Patterns: Patternها در switch، if case، guard case و for case مقدارها را باز می‌کنند؛ الگوهای tuple، optional، type-casting و where این قدرت را کامل می‌کنند.", "این درس بخشی از «22. Swift Enumerations and Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Value-Binding Patterns\nlet values: [Any] = [1, \"two\", 3]\nfor value in values {\n    switch value {\n    case let number as Int where number > 1:\n        print(\"int\", number)\n    case let text as String:\n        print(\"text\", text)\n    default:\n        break\n    }\n}",
        "text two\nint 3",
        "برای حالت‌های داده‌محور از enum با associated value و برای مجموعه‌های ثابت از raw value استفاده کن. (تمرین «Value-Binding Patterns» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(748,
        "Tuple Patterns",
        "Tuple Patterns: Enum در Swift نوعی بسته از حالت‌هاست که می‌تواند raw value، associated value، متد و property داشته باشد و با الگوها تطبیق داده شود.",
        ["Tuple Patterns: Enumها می‌توانند CaseIterable، CustomStringConvertible و پروتکل‌های دیگر را پیاده کنند و حالت بازگشتی با indirect تعریف شود.", "Tuple Patterns: Patternها در switch، if case، guard case و for case مقدارها را باز می‌کنند؛ الگوهای tuple، optional، type-casting و where این قدرت را کامل می‌کنند.", "این درس بخشی از «22. Swift Enumerations and Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Tuple Patterns\nlet pair = (1, \"Swift\")\nswitch pair {\ncase (1, let name):\n    print(name)\ndefault:\n    print(\"other\")\n}",
        "Swift",
        "برای حالت‌های داده‌محور از enum با associated value و برای مجموعه‌های ثابت از raw value استفاده کن. (تمرین «Tuple Patterns» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(749,
        "Enumeration Case Patterns",
        "Enumeration Case Patterns: Enum در Swift نوعی بسته از حالت‌هاست که می‌تواند raw value، associated value، متد و property داشته باشد و با الگوها تطبیق داده شود.",
        ["Enumeration Case Patterns: Enumها می‌توانند CaseIterable، CustomStringConvertible و پروتکل‌های دیگر را پیاده کنند و حالت بازگشتی با indirect تعریف شود.", "Enumeration Case Patterns: Patternها در switch، if case، guard case و for case مقدارها را باز می‌کنند؛ الگوهای tuple، optional، type-casting و where این قدرت را کامل می‌کنند.", "این درس بخشی از «22. Swift Enumerations and Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Enumeration Case Patterns\nlet pair = (1, \"Swift\")\nswitch pair {\ncase (1, let name):\n    print(name)\ndefault:\n    print(\"other\")\n}",
        "Swift",
        "برای حالت‌های داده‌محور از enum با associated value و برای مجموعه‌های ثابت از raw value استفاده کن. (تمرین «Enumeration Case Patterns» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(750,
        "Optional Patterns",
        "Optional Patterns: Enum در Swift نوعی بسته از حالت‌هاست که می‌تواند raw value، associated value، متد و property داشته باشد و با الگوها تطبیق داده شود.",
        ["Optional Patterns: Enumها می‌توانند CaseIterable، CustomStringConvertible و پروتکل‌های دیگر را پیاده کنند و حالت بازگشتی با indirect تعریف شود.", "Optional Patterns: Patternها در switch، if case، guard case و for case مقدارها را باز می‌کنند؛ الگوهای tuple، optional، type-casting و where این قدرت را کامل می‌کنند.", "این درس بخشی از «22. Swift Enumerations and Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Optional Patterns\nlet pair = (1, \"Swift\")\nswitch pair {\ncase (1, let name):\n    print(name)\ndefault:\n    print(\"other\")\n}",
        "Swift",
        "برای حالت‌های داده‌محور از enum با associated value و برای مجموعه‌های ثابت از raw value استفاده کن. (تمرین «Optional Patterns» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(751,
        "Type-Casting Patterns",
        "Type-Casting Patterns: Enum در Swift نوعی بسته از حالت‌هاست که می‌تواند raw value، associated value، متد و property داشته باشد و با الگوها تطبیق داده شود.",
        ["Type-Casting Patterns: Enumها می‌توانند CaseIterable، CustomStringConvertible و پروتکل‌های دیگر را پیاده کنند و حالت بازگشتی با indirect تعریف شود.", "Type-Casting Patterns: Patternها در switch، if case، guard case و for case مقدارها را باز می‌کنند؛ الگوهای tuple، optional، type-casting و where این قدرت را کامل می‌کنند.", "این درس بخشی از «22. Swift Enumerations and Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type-Casting Patterns\nlet values: [Any] = [1, \"two\", 3]\nfor value in values {\n    switch value {\n    case let number as Int where number > 1:\n        print(\"int\", number)\n    case let text as String:\n        print(\"text\", text)\n    default:\n        break\n    }\n}",
        "text two\nint 3",
        "برای حالت‌های داده‌محور از enum با associated value و برای مجموعه‌های ثابت از raw value استفاده کن. (تمرین «Type-Casting Patterns» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(752,
        "Wildcard Patterns",
        "Wildcard Patterns: Enum در Swift نوعی بسته از حالت‌هاست که می‌تواند raw value، associated value، متد و property داشته باشد و با الگوها تطبیق داده شود.",
        ["Wildcard Patterns: Enumها می‌توانند CaseIterable، CustomStringConvertible و پروتکل‌های دیگر را پیاده کنند و حالت بازگشتی با indirect تعریف شود.", "Wildcard Patterns: Patternها در switch، if case، guard case و for case مقدارها را باز می‌کنند؛ الگوهای tuple، optional، type-casting و where این قدرت را کامل می‌کنند.", "این درس بخشی از «22. Swift Enumerations and Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Wildcard Patterns\nlet values: [Any] = [1, \"two\", 3]\nfor value in values {\n    switch value {\n    case let number as Int where number > 1:\n        print(\"int\", number)\n    case let text as String:\n        print(\"text\", text)\n    default:\n        break\n    }\n}",
        "text two\nint 3",
        "برای حالت‌های داده‌محور از enum با associated value و برای مجموعه‌های ثابت از raw value استفاده کن. (تمرین «Wildcard Patterns» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(753,
        "Identifier Patterns",
        "Identifier Patterns: Enum در Swift نوعی بسته از حالت‌هاست که می‌تواند raw value، associated value، متد و property داشته باشد و با الگوها تطبیق داده شود.",
        ["Identifier Patterns: Enumها می‌توانند CaseIterable، CustomStringConvertible و پروتکل‌های دیگر را پیاده کنند و حالت بازگشتی با indirect تعریف شود.", "Identifier Patterns: Patternها در switch، if case، guard case و for case مقدارها را باز می‌کنند؛ الگوهای tuple، optional، type-casting و where این قدرت را کامل می‌کنند.", "این درس بخشی از «22. Swift Enumerations and Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Identifier Patterns\nlet values: [Any] = [1, \"two\", 3]\nfor value in values {\n    switch value {\n    case let number as Int where number > 1:\n        print(\"int\", number)\n    case let text as String:\n        print(\"text\", text)\n    default:\n        break\n    }\n}",
        "text two\nint 3",
        "برای حالت‌های داده‌محور از enum با associated value و برای مجموعه‌های ثابت از raw value استفاده کن. (تمرین «Identifier Patterns» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(754,
        "Pattern Matching with where",
        "Pattern Matching with where: Enum در Swift نوعی بسته از حالت‌هاست که می‌تواند raw value، associated value، متد و property داشته باشد و با الگوها تطبیق داده شود.",
        ["Pattern Matching with where: Enumها می‌توانند CaseIterable، CustomStringConvertible و پروتکل‌های دیگر را پیاده کنند و حالت بازگشتی با indirect تعریف شود.", "Pattern Matching with where: Patternها در switch، if case، guard case و for case مقدارها را باز می‌کنند؛ الگوهای tuple، optional، type-casting و where این قدرت را کامل می‌کنند.", "این درس بخشی از «22. Swift Enumerations and Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Pattern Matching with where\nlet values: [Any] = [1, \"two\", 3]\nfor value in values {\n    switch value {\n    case let number as Int where number > 1:\n        print(\"int\", number)\n    case let text as String:\n        print(\"text\", text)\n    default:\n        break\n    }\n}",
        "text two\nint 3",
        "برای حالت‌های داده‌محور از enum با associated value و برای مجموعه‌های ثابت از raw value استفاده کن. (تمرین «Pattern Matching with where» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
