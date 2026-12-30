(function () {
    const add = swiftGroup("33. Swift Advanced Language Features");

    add(1100,
        "Advanced Swift Features",
        "Advanced Swift Features: این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["Advanced Swift Features: Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "Advanced Swift Features: Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Advanced Swift Features\nlet features = [\"property wrappers\", \"result builders\", \"key paths\"]\\nprint(features.joined(separator: \", \"))",
        "property wrappers, result builders, key paths",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «Advanced Swift Features» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1101,
        "Property Wrappers",
        "Property Wrappers: این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["Property Wrappers: Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "Property Wrappers: Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Property Wrappers\n@propertyWrapper\\nstruct Clamped {\\n    var value: Int\\n    let range: ClosedRange<Int>\\n    init(wrappedValue: Int, _ range: ClosedRange<Int>) {\\n        self.range = range\\n        value = min(max(wrappedValue, range.lowerBound), range.upperBound)\\n    }\\n    var wrappedValue: Int {\\n        get { value }\\n        set { value = min(max(newValue, range.lowerBound), range.upperBound) }\\n    }\\n}\\nstruct Score {\\n    @Clamped(0...100) var value = 120\\n}\\nprint(Score().value)",
        "100",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «Property Wrappers» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1102,
        "@propertyWrapper",
        "@propertyWrapper: این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["@propertyWrapper: Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "@propertyWrapper: Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// @propertyWrapper\n@propertyWrapper\\nstruct Clamped {\\n    var value: Int\\n    let range: ClosedRange<Int>\\n    init(wrappedValue: Int, _ range: ClosedRange<Int>) {\\n        self.range = range\\n        value = min(max(wrappedValue, range.lowerBound), range.upperBound)\\n    }\\n    var wrappedValue: Int {\\n        get { value }\\n        set { value = min(max(newValue, range.lowerBound), range.upperBound) }\\n    }\\n}\\nstruct Score {\\n    @Clamped(0...100) var value = 120\\n}\\nprint(Score().value)",
        "100",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «@propertyWrapper» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1103,
        "Defining Property Wrappers",
        "Defining Property Wrappers: این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["Defining Property Wrappers: Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "Defining Property Wrappers: Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Defining Property Wrappers\n@propertyWrapper\\nstruct Clamped {\\n    var value: Int\\n    let range: ClosedRange<Int>\\n    init(wrappedValue: Int, _ range: ClosedRange<Int>) {\\n        self.range = range\\n        value = min(max(wrappedValue, range.lowerBound), range.upperBound)\\n    }\\n    var wrappedValue: Int {\\n        get { value }\\n        set { value = min(max(newValue, range.lowerBound), range.upperBound) }\\n    }\\n}\\nstruct Score {\\n    @Clamped(0...100) var value = 120\\n}\\nprint(Score().value)",
        "100",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «Defining Property Wrappers» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1104,
        "Projected Values",
        "Projected Values: این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["Projected Values: Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "Projected Values: Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Projected Values\n@propertyWrapper\\nstruct Boxed<T> {\\n    var wrappedValue: T\\n    var projectedValue: String { \"boxed(\\(wrappedValue))\" }\\n}\\nstruct Demo {\\n    @Boxed var value = 3\\n}\\nlet demo = Demo()\\nprint(demo.$value)",
        "boxed(3)",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «Projected Values» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1105,
        "Wrapper Initialization",
        "Wrapper Initialization: این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["Wrapper Initialization: Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "Wrapper Initialization: Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Wrapper Initialization\n@propertyWrapper\\nstruct Boxed<T> {\\n    var wrappedValue: T\\n    var projectedValue: String { \"boxed(\\(wrappedValue))\" }\\n}\\nstruct Demo {\\n    @Boxed var value = 3\\n}\\nlet demo = Demo()\\nprint(demo.$value)",
        "boxed(3)",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «Wrapper Initialization» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1106,
        "Wrapper Composition",
        "Wrapper Composition: این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["Wrapper Composition: Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "Wrapper Composition: Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Wrapper Composition\n@propertyWrapper\\nstruct Doubled {\\n    var wrappedValue: Int\\n}\\n@propertyWrapper\\nstruct PlusOne {\\n    var wrappedValue: Int\\n}\\nstruct Value {\\n    @PlusOne @Doubled var number = 3\\n}\\nprint(Value().number)",
        "7",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «Wrapper Composition» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1107,
        "Result Builders",
        "Result Builders: این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["Result Builders: Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "Result Builders: Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Result Builders\n@resultBuilder\\nstruct StringBuilder {\\n    static func buildBlock(_ parts: String...) -> String {\\n        parts.joined(separator: \" \")\\n    }\\n}\\n@StringBuilder\\nfunc sentence() -> String {\\n    \"Swift\"\\n    \"is\"\\n    \"expressive\"\\n}\\nprint(sentence())",
        "Swift is expressive",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «Result Builders» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1108,
        "@resultBuilder",
        "@resultBuilder: این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["@resultBuilder: Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "@resultBuilder: Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// @resultBuilder\n@resultBuilder\\nstruct StringBuilder {\\n    static func buildBlock(_ parts: String...) -> String {\\n        parts.joined(separator: \" \")\\n    }\\n}\\n@StringBuilder\\nfunc sentence() -> String {\\n    \"Swift\"\\n    \"is\"\\n    \"expressive\"\\n}\\nprint(sentence())",
        "Swift is expressive",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «@resultBuilder» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1109,
        "Builder Methods",
        "Builder Methods: این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["Builder Methods: Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "Builder Methods: Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Builder Methods\n@resultBuilder\\nstruct StringBuilder {\\n    static func buildBlock(_ parts: String...) -> String {\\n        parts.joined(separator: \" \")\\n    }\\n}\\n@StringBuilder\\nfunc sentence() -> String {\\n    \"Swift\"\\n    \"is\"\\n    \"expressive\"\\n}\\nprint(sentence())",
        "Swift is expressive",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «Builder Methods» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1110,
        "buildBlock()",
        "buildBlock(): این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["buildBlock(): Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "buildBlock(): Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// buildBlock()\n@resultBuilder\\nstruct StringBuilder {\\n    static func buildBlock(_ parts: String...) -> String {\\n        parts.joined(separator: \" \")\\n    }\\n}\\n@StringBuilder\\nfunc sentence() -> String {\\n    \"Swift\"\\n    \"is\"\\n    \"expressive\"\\n}\\nprint(sentence())",
        "Swift is expressive",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «buildBlock()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1111,
        "buildExpression()",
        "buildExpression(): این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["buildExpression(): Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "buildExpression(): Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// buildExpression()\n@resultBuilder\\nstruct NumberBuilder {\\n    static func buildExpression(_ value: Int) -> Int { value * 2 }\\n    static func buildBlock(_ values: Int...) -> Int { values.reduce(0, +) }\\n}\\n@NumberBuilder\\nfunc total() -> Int {\\n    2\\n    3\\n}\\nprint(total())",
        "10",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «buildExpression()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1112,
        "buildOptional()",
        "buildOptional(): این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["buildOptional(): Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "buildOptional(): Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// buildOptional()\n@resultBuilder\\nstruct ListBuilder {\\n    static func buildBlock(_ items: String...) -> [String] { items }\\n    static func buildOptional(_ items: [String]?) -> [String] { items ?? [] }\\n    static func buildEither(first: [String]) -> [String] { first }\\n    static func buildEither(second: [String]) -> [String] { second }\\n}\\n@ListBuilder\\nfunc items(includeSecond: Bool) -> [String] {\\n    \"first\"\\n    if includeSecond {\\n        \"second\"\\n    }\\n}\\nprint(items(includeSecond: true))",
        "[\"first\", \"second\"]",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «buildOptional()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1113,
        "buildEither()",
        "buildEither(): این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["buildEither(): Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "buildEither(): Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// buildEither()\n@resultBuilder\\nstruct ListBuilder {\\n    static func buildBlock(_ items: String...) -> [String] { items }\\n    static func buildOptional(_ items: [String]?) -> [String] { items ?? [] }\\n    static func buildEither(first: [String]) -> [String] { first }\\n    static func buildEither(second: [String]) -> [String] { second }\\n}\\n@ListBuilder\\nfunc items(includeSecond: Bool) -> [String] {\\n    \"first\"\\n    if includeSecond {\\n        \"second\"\\n    }\\n}\\nprint(items(includeSecond: true))",
        "[\"first\", \"second\"]",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «buildEither()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1114,
        "buildArray()",
        "buildArray(): این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["buildArray(): Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "buildArray(): Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// buildArray()\n@resultBuilder\\nstruct LinesBuilder {\\n    static func buildBlock(_ items: String...) -> [String] { items }\\n    static func buildArray(_ items: [[String]]) -> [String] { items.flatMap { $0 } }\\n    static func buildFinalResult(_ items: [String]) -> String { items.joined(separator: \",\") }\\n}\\n@LinesBuilder\\nfunc csv() -> String {\\n    \"a\"\\n    for letter in [\"b\", \"c\"] {\\n        letter\\n    }\\n}\\nprint(csv())",
        "a,b,c",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «buildArray()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1115,
        "buildFinalResult()",
        "buildFinalResult(): این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["buildFinalResult(): Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "buildFinalResult(): Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// buildFinalResult()\n@resultBuilder\\nstruct LinesBuilder {\\n    static func buildBlock(_ items: String...) -> [String] { items }\\n    static func buildArray(_ items: [[String]]) -> [String] { items.flatMap { $0 } }\\n    static func buildFinalResult(_ items: [String]) -> String { items.joined(separator: \",\") }\\n}\\n@LinesBuilder\\nfunc csv() -> String {\\n    \"a\"\\n    for letter in [\"b\", \"c\"] {\\n        letter\\n    }\\n}\\nprint(csv())",
        "a,b,c",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «buildFinalResult()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1116,
        "Opaque Types",
        "Opaque Types: این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["Opaque Types: Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "Opaque Types: Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Opaque Types\nprotocol Named { var name: String { get } }\\nstruct User: Named { let name: String }\\nfunc makeNamed() -> some Named { User(name: \"Ali\") }\\nlet named: any Named = User(name: \"Sara\")\\nprint(makeNamed().name, named.name)",
        "Ali Sara",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «Opaque Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1117,
        "Existential Types",
        "Existential Types: این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["Existential Types: Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "Existential Types: Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Existential Types\nprotocol Named { var name: String { get } }\\nstruct User: Named { let name: String }\\nfunc makeNamed() -> some Named { User(name: \"Ali\") }\\nlet named: any Named = User(name: \"Sara\")\\nprint(makeNamed().name, named.name)",
        "Ali Sara",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «Existential Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1118,
        "Type Erasure",
        "Type Erasure: این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["Type Erasure: Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "Type Erasure: Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Erasure\nprotocol Named { var name: String { get } }\\nstruct User: Named { let name: String }\\nfunc makeNamed() -> some Named { User(name: \"Ali\") }\\nlet named: any Named = User(name: \"Sara\")\\nprint(makeNamed().name, named.name)",
        "Ali Sara",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «Type Erasure» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1119,
        "Metatypes",
        "Metatypes: این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["Metatypes: Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "Metatypes: Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Metatypes\nlet type: Any.Type = String.self\\nprint(type, String.self == type)",
        "String true",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «Metatypes» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1120,
        "Any.Type",
        "Any.Type: این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["Any.Type: Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "Any.Type: Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Any.Type\nlet type: Any.Type = String.self\\nprint(type, String.self == type)",
        "String true",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «Any.Type» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1121,
        "Self.Type",
        "Self.Type: این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["Self.Type: Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "Self.Type: Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Self.Type\nlet type: Any.Type = String.self\\nprint(type, String.self == type)",
        "String true",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «Self.Type» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1122,
        "Dynamic Type",
        "Dynamic Type: این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["Dynamic Type: Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "Dynamic Type: Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Dynamic Type\nlet type: Any.Type = String.self\\nprint(type, String.self == type)",
        "String true",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «Dynamic Type» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1123,
        "Reflection",
        "Reflection: این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["Reflection: Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "Reflection: Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Reflection\nstruct User2 { let name = \"Ali\"; let age = 22 }\\nlet mirror = Mirror(reflecting: User2())\\nprint(mirror.children.map { $0.label ?? \"\" })",
        "[\"name\", \"age\"]",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «Reflection» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1124,
        "Mirror",
        "Mirror: این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["Mirror: Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "Mirror: Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Mirror\nstruct User2 { let name = \"Ali\"; let age = 22 }\\nlet mirror = Mirror(reflecting: User2())\\nprint(mirror.children.map { $0.label ?? \"\" })",
        "[\"name\", \"age\"]",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «Mirror» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1125,
        "Key Paths",
        "Key Paths: این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["Key Paths: Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "Key Paths: Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Key Paths\nclass Profile {\\n    var name = \"Ali\"\\n}\\nlet path = \\\\Profile.name\\nlet profile = Profile()\\nprofile[keyPath: path] = \"Sara\"\\nprint(profile.name)",
        "Sara",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «Key Paths» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1126,
        "KeyPath",
        "KeyPath: این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["KeyPath: Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "KeyPath: Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// KeyPath\nclass Profile {\\n    var name = \"Ali\"\\n}\\nlet path = \\\\Profile.name\\nlet profile = Profile()\\nprofile[keyPath: path] = \"Sara\"\\nprint(profile.name)",
        "Sara",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «KeyPath» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1127,
        "WritableKeyPath",
        "WritableKeyPath: این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["WritableKeyPath: Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "WritableKeyPath: Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// WritableKeyPath\nclass Profile {\\n    var name = \"Ali\"\\n}\\nlet path = \\\\Profile.name\\nlet profile = Profile()\\nprofile[keyPath: path] = \"Sara\"\\nprint(profile.name)",
        "Sara",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «WritableKeyPath» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1128,
        "ReferenceWritableKeyPath",
        "ReferenceWritableKeyPath: این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["ReferenceWritableKeyPath: Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "ReferenceWritableKeyPath: Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// ReferenceWritableKeyPath\nclass Profile {\\n    var name = \"Ali\"\\n}\\nlet path = \\\\Profile.name\\nlet profile = Profile()\\nprofile[keyPath: path] = \"Sara\"\\nprint(profile.name)",
        "Sara",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «ReferenceWritableKeyPath» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1129,
        "Key-Path Expressions",
        "Key-Path Expressions: این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["Key-Path Expressions: Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "Key-Path Expressions: Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Key-Path Expressions\nclass Profile {\\n    var name = \"Ali\"\\n}\\nlet path = \\\\Profile.name\\nlet profile = Profile()\\nprofile[keyPath: path] = \"Sara\"\\nprint(profile.name)",
        "Sara",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «Key-Path Expressions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1130,
        "Dynamic Member Lookup",
        "Dynamic Member Lookup: این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["Dynamic Member Lookup: Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "Dynamic Member Lookup: Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Dynamic Member Lookup\n@dynamicMemberLookup\\nstruct Record {\\n    let data: [String: String]\\n    subscript(dynamicMember key: String) -> String? { data[key] }\\n}\\nlet record = Record(data: [\"name\": \"Swift\"])\\nprint(record.name ?? \"none\")",
        "Swift",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «Dynamic Member Lookup» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1131,
        "@dynamicMemberLookup",
        "@dynamicMemberLookup: این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["@dynamicMemberLookup: Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "@dynamicMemberLookup: Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// @dynamicMemberLookup\n@dynamicMemberLookup\\nstruct Record {\\n    let data: [String: String]\\n    subscript(dynamicMember key: String) -> String? { data[key] }\\n}\\nlet record = Record(data: [\"name\": \"Swift\"])\\nprint(record.name ?? \"none\")",
        "Swift",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «@dynamicMemberLookup» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1132,
        "Dynamic Callable",
        "Dynamic Callable: این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["Dynamic Callable: Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "Dynamic Callable: Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Dynamic Callable\n@dynamicCallable\\nstruct Adder {\\n    func dynamicallyCall(withArguments arguments: [Int]) -> Int {\\n        arguments.reduce(0, +)\\n    }\\n}\\nprint(Adder()(1, 2, 3))",
        "6",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «Dynamic Callable» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1133,
        "@dynamicCallable",
        "@dynamicCallable: این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["@dynamicCallable: Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "@dynamicCallable: Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// @dynamicCallable\n@dynamicCallable\\nstruct Adder {\\n    func dynamicallyCall(withArguments arguments: [Int]) -> Int {\\n        arguments.reduce(0, +)\\n    }\\n}\\nprint(Adder()(1, 2, 3))",
        "6",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «@dynamicCallable» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1134,
        "Subscripts",
        "Subscripts: این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["Subscripts: Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "Subscripts: Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Subscripts\nstruct Grid {\\n    let values = [1, 2, 3, 4]\\n    subscript(row: Int, column: Int) -> Int {\\n        values[row * 2 + column]\\n    }\\n}\\nprint(Grid()[1, 0])",
        "3",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «Subscripts» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1135,
        "Custom Subscripts",
        "Custom Subscripts: این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["Custom Subscripts: Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "Custom Subscripts: Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Custom Subscripts\nstruct Grid {\\n    let values = [1, 2, 3, 4]\\n    subscript(row: Int, column: Int) -> Int {\\n        values[row * 2 + column]\\n    }\\n}\\nprint(Grid()[1, 0])",
        "3",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «Custom Subscripts» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1136,
        "Static Subscripts",
        "Static Subscripts: این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["Static Subscripts: Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "Static Subscripts: Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Static Subscripts\nstruct Accessor {\\n    static subscript(index: Int) -> String { \"item-\\(index)\" }\\n}\\nprint(Accessor[2])",
        "item-2",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «Static Subscripts» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1137,
        "Subscript Overloading",
        "Subscript Overloading: این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["Subscript Overloading: Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "Subscript Overloading: Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Subscript Overloading\nstruct Accessor {\\n    static subscript(index: Int) -> String { \"item-\\(index)\" }\\n}\\nprint(Accessor[2])",
        "item-2",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «Subscript Overloading» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1138,
        "Nested Types",
        "Nested Types: این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["Nested Types: Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "Nested Types: Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Nested Types\nstruct App {\\n    enum Screen { case home }\\n    struct User { let name: String }\\n    protocol Delegate { func changed() }\\n}\\nlet user = App.User(name: \"Ali\")\\nprint(user.name, App.Screen.home)\\nlet _: App.Delegate? = nil\\nprint(\"nested ok\")",
        "Ali home\\nnested ok",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «Nested Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1139,
        "Nested Structures",
        "Nested Structures: این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["Nested Structures: Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "Nested Structures: Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Nested Structures\nstruct App {\\n    enum Screen { case home }\\n    struct User { let name: String }\\n    protocol Delegate { func changed() }\\n}\\nlet user = App.User(name: \"Ali\")\\nprint(user.name, App.Screen.home)\\nlet _: App.Delegate? = nil\\nprint(\"nested ok\")",
        "Ali home\\nnested ok",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «Nested Structures» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1140,
        "Nested Classes",
        "Nested Classes: این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["Nested Classes: Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "Nested Classes: Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Nested Classes\nstruct App {\\n    enum Screen { case home }\\n    struct User { let name: String }\\n    protocol Delegate { func changed() }\\n}\\nlet user = App.User(name: \"Ali\")\\nprint(user.name, App.Screen.home)\\nlet _: App.Delegate? = nil\\nprint(\"nested ok\")",
        "Ali home\\nnested ok",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «Nested Classes» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1141,
        "Nested Enumerations",
        "Nested Enumerations: این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["Nested Enumerations: Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "Nested Enumerations: Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Nested Enumerations\nstruct App {\\n    enum Screen { case home }\\n    struct User { let name: String }\\n    protocol Delegate { func changed() }\\n}\\nlet user = App.User(name: \"Ali\")\\nprint(user.name, App.Screen.home)\\nlet _: App.Delegate? = nil\\nprint(\"nested ok\")",
        "Ali home\\nnested ok",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «Nested Enumerations» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1142,
        "Nested Protocols",
        "Nested Protocols: این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["Nested Protocols: Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "Nested Protocols: Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Nested Protocols\nstruct App {\\n    enum Screen { case home }\\n    struct User { let name: String }\\n    protocol Delegate { func changed() }\\n}\\nlet user = App.User(name: \"Ali\")\\nprint(user.name, App.Screen.home)\\nlet _: App.Delegate? = nil\\nprint(\"nested ok\")",
        "Ali home\\nnested ok",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «Nested Protocols» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1143,
        "Property Observers",
        "Property Observers: این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["Property Observers: Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "Property Observers: Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Property Observers\nstruct Temp {\\n    var value = 0 {\\n        willSet { print(\"will\", newValue) }\\n        didSet { print(\"did\", oldValue) }\\n    }\\n}\\nvar temp = Temp()\\ntemp.value = 3",
        "will 3\\ndid 0",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «Property Observers» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1144,
        "willSet",
        "willSet: این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["willSet: Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "willSet: Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// willSet\nstruct Temp {\\n    var value = 0 {\\n        willSet { print(\"will\", newValue) }\\n        didSet { print(\"did\", oldValue) }\\n    }\\n}\\nvar temp = Temp()\\ntemp.value = 3",
        "will 3\\ndid 0",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «willSet» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1145,
        "didSet",
        "didSet: این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["didSet: Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "didSet: Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// didSet\nstruct Temp {\\n    var value = 0 {\\n        willSet { print(\"will\", newValue) }\\n        didSet { print(\"did\", oldValue) }\\n    }\\n}\\nvar temp = Temp()\\ntemp.value = 3",
        "will 3\\ndid 0",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «didSet» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1146,
        "Lazy Properties",
        "Lazy Properties: این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["Lazy Properties: Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "Lazy Properties: Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Lazy Properties\nstruct Config {\\n    static let name = \"App\"\\n    var stored = 2\\n    var computed: Int { stored * 2 }\\n    lazy var extra: String = \"loaded\"\\n}\\nvar config = Config()\\nprint(Config.name, config.computed, config.extra)",
        "App 4 loaded",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «Lazy Properties» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1147,
        "Computed Properties",
        "Computed Properties: این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["Computed Properties: Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "Computed Properties: Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Computed Properties\nstruct Config {\\n    static let name = \"App\"\\n    var stored = 2\\n    var computed: Int { stored * 2 }\\n    lazy var extra: String = \"loaded\"\\n}\\nvar config = Config()\\nprint(Config.name, config.computed, config.extra)",
        "App 4 loaded",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «Computed Properties» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1148,
        "Stored Properties",
        "Stored Properties: این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["Stored Properties: Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "Stored Properties: Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Stored Properties\nstruct Config {\\n    static let name = \"App\"\\n    var stored = 2\\n    var computed: Int { stored * 2 }\\n    lazy var extra: String = \"loaded\"\\n}\\nvar config = Config()\\nprint(Config.name, config.computed, config.extra)",
        "App 4 loaded",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «Stored Properties» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1149,
        "Type Properties",
        "Type Properties: این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["Type Properties: Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "Type Properties: Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Properties\nstruct Config {\\n    static let name = \"App\"\\n    var stored = 2\\n    var computed: Int { stored * 2 }\\n    lazy var extra: String = \"loaded\"\\n}\\nvar config = Config()\\nprint(Config.name, config.computed, config.extra)",
        "App 4 loaded",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «Type Properties» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1150,
        "Static Members",
        "Static Members: این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["Static Members: Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "Static Members: Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Static Members\nstruct Config {\\n    static let name = \"App\"\\n    var stored = 2\\n    var computed: Int { stored * 2 }\\n    lazy var extra: String = \"loaded\"\\n}\\nvar config = Config()\\nprint(Config.name, config.computed, config.extra)",
        "App 4 loaded",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «Static Members» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1151,
        "Self Requirements",
        "Self Requirements: این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["Self Requirements: Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "Self Requirements: Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Self Requirements\nprotocol Copyable {\\n    func copy() -> Self\\n}\\nstruct Value: Copyable {\\n    let number: Int\\n    func copy() -> Value { Value(number: number) }\\n}\\nprint(Value(number: 4).copy().number)",
        "4",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «Self Requirements» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1152,
        "Opaque Parameter Types",
        "Opaque Parameter Types: این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["Opaque Parameter Types: Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "Opaque Parameter Types: Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Opaque Parameter Types\nprotocol Copyable {\\n    func copy() -> Self\\n}\\nstruct Value: Copyable {\\n    let number: Int\\n    func copy() -> Value { Value(number: number) }\\n}\\nprint(Value(number: 4).copy().number)",
        "4",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «Opaque Parameter Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1153,
        "Variadic Generics",
        "Variadic Generics: این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["Variadic Generics: Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "Variadic Generics: Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Variadic Generics\nfunc countPack<each T>(_ values: repeat each T) -> Int {\\n    var count = 0\\n    for _ in repeat each values { count += 1 }\\n    return count\\n}\\nprint(countPack(1, \"a\", true))",
        "3",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «Variadic Generics» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1154,
        "Parameter Packs",
        "Parameter Packs: این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["Parameter Packs: Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "Parameter Packs: Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Parameter Packs\nfunc countPack<each T>(_ values: repeat each T) -> Int {\\n    var count = 0\\n    for _ in repeat each values { count += 1 }\\n    return count\\n}\\nprint(countPack(1, \"a\", true))",
        "3",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «Parameter Packs» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1155,
        "Pack Expansion",
        "Pack Expansion: این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["Pack Expansion: Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "Pack Expansion: Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Pack Expansion\nfunc countPack<each T>(_ values: repeat each T) -> Int {\\n    var count = 0\\n    for _ in repeat each values { count += 1 }\\n    return count\\n}\\nprint(countPack(1, \"a\", true))",
        "3",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «Pack Expansion» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1156,
        "repeat each",
        "repeat each: این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["repeat each: Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "repeat each: Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// repeat each\nfunc countPack<each T>(_ values: repeat each T) -> Int {\\n    var count = 0\\n    for _ in repeat each values { count += 1 }\\n    return count\\n}\\nprint(countPack(1, \"a\", true))",
        "3",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «repeat each» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1157,
        "each Keyword",
        "each Keyword: این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["each Keyword: Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "each Keyword: Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// each Keyword\nfunc countPack<each T>(_ values: repeat each T) -> Int {\\n    var count = 0\\n    for _ in repeat each values { count += 1 }\\n    return count\\n}\\nprint(countPack(1, \"a\", true))",
        "3",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «each Keyword» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1158,
        "Pack Iteration",
        "Pack Iteration: این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["Pack Iteration: Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "Pack Iteration: Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Pack Iteration\nfunc countPack<each T>(_ values: repeat each T) -> Int {\\n    var count = 0\\n    for _ in repeat each values { count += 1 }\\n    return count\\n}\\nprint(countPack(1, \"a\", true))",
        "3",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «Pack Iteration» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1159,
        "Advanced Type System",
        "Advanced Type System: این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["Advanced Type System: Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "Advanced Type System: Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Advanced Type System\nfunc describe<T>(_ value: T) -> String { \"\\(T.self): \\(value)\" }\\nprint(describe(42))",
        "Int: 42",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «Advanced Type System» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1160,
        "Advanced Language Best Practices",
        "Advanced Language Best Practices: این بخش ویژگی‌های پیشرفتهٔ Swift مانند property wrapper، result builder، key path، dynamic member lookup و parameter pack را معرفی می‌کند.",
        ["Advanced Language Best Practices: Property wrapperها منطق ذخیره‌سازی و اعتبارسنجی property را کپسوله می‌کنند و result builderها DSLهای اعلانی می‌سازند.", "Advanced Language Best Practices: Metatype، Mirror، key path، dynamic member/callable، subscriptهای سفارشی، nested type و generic packها قدرت نوع‌سیستم Swift را نشان می‌دهند.", "این درس بخشی از «33. Swift Advanced Language Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Advanced Language Best Practices\nfunc describe<T>(_ value: T) -> String { \"\\(T.self): \\(value)\" }\\nprint(describe(42))",
        "Int: 42",
        "این قابلیت‌ها را فقط وقتی به کار ببر که خوانایی یا حذف تکرار واقعی را بهتر کنند، نه برای پیچیده‌تر کردن کد. (تمرین «Advanced Language Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
