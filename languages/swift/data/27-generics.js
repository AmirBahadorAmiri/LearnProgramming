(function () {
    const add = swiftGroup("27. Swift Generics");

    add(901,
        "Swift Generics",
        "Swift Generics: Generics در Swift کد را بدون تکرار برای نوع‌های مختلف می‌نویسد و type safety را در زمان کامپایل حفظ می‌کند.",
        ["Swift Generics: توابع، structها، classها، enumها و متدها می‌توانند پارامتر نوع داشته باشند و با constraints، where و protocolها محدود شوند.", "Swift Generics: some نوع opaque را پنهان می‌کند و any existential است؛ primary associated typeها و conditional conformance انعطاف generics را بیشتر می‌کنند.", "این درس بخشی از «27. Swift Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Swift Generics\nfunc identity<T>(_ value: T) -> T { value }\nprint(identity(\"Swift\"), identity(42))",
        "Swift 42",
        "constraintها را تا حد نیاز محدود نگه دار و برای پنهان‌سازی نوع پیاده‌سازی از some استفاده کن. (تمرین «Swift Generics» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(902,
        "Generic Functions",
        "Generic Functions: Generics در Swift کد را بدون تکرار برای نوع‌های مختلف می‌نویسد و type safety را در زمان کامپایل حفظ می‌کند.",
        ["Generic Functions: توابع، structها، classها، enumها و متدها می‌توانند پارامتر نوع داشته باشند و با constraints، where و protocolها محدود شوند.", "Generic Functions: some نوع opaque را پنهان می‌کند و any existential است؛ primary associated typeها و conditional conformance انعطاف generics را بیشتر می‌کنند.", "این درس بخشی از «27. Swift Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Generic Functions\nfunc identity<T>(_ value: T) -> T { value }\nprint(identity(\"Swift\"), identity(42))",
        "Swift 42",
        "constraintها را تا حد نیاز محدود نگه دار و برای پنهان‌سازی نوع پیاده‌سازی از some استفاده کن. (تمرین «Generic Functions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(903,
        "Generic Types",
        "Generic Types: Generics در Swift کد را بدون تکرار برای نوع‌های مختلف می‌نویسد و type safety را در زمان کامپایل حفظ می‌کند.",
        ["Generic Types: توابع، structها، classها، enumها و متدها می‌توانند پارامتر نوع داشته باشند و با constraints، where و protocolها محدود شوند.", "Generic Types: some نوع opaque را پنهان می‌کند و any existential است؛ primary associated typeها و conditional conformance انعطاف generics را بیشتر می‌کنند.", "این درس بخشی از «27. Swift Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Generic Types\nstruct Box<T> {\n    var value: T\n}\nprint(Box(value: 7).value)",
        "7",
        "constraintها را تا حد نیاز محدود نگه دار و برای پنهان‌سازی نوع پیاده‌سازی از some استفاده کن. (تمرین «Generic Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(904,
        "Generic Structures",
        "Generic Structures: Generics در Swift کد را بدون تکرار برای نوع‌های مختلف می‌نویسد و type safety را در زمان کامپایل حفظ می‌کند.",
        ["Generic Structures: توابع، structها، classها، enumها و متدها می‌توانند پارامتر نوع داشته باشند و با constraints، where و protocolها محدود شوند.", "Generic Structures: some نوع opaque را پنهان می‌کند و any existential است؛ primary associated typeها و conditional conformance انعطاف generics را بیشتر می‌کنند.", "این درس بخشی از «27. Swift Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Generic Structures\nstruct Box<T> {\n    var value: T\n}\nprint(Box(value: 7).value)",
        "7",
        "constraintها را تا حد نیاز محدود نگه دار و برای پنهان‌سازی نوع پیاده‌سازی از some استفاده کن. (تمرین «Generic Structures» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(905,
        "Generic Classes",
        "Generic Classes: Generics در Swift کد را بدون تکرار برای نوع‌های مختلف می‌نویسد و type safety را در زمان کامپایل حفظ می‌کند.",
        ["Generic Classes: توابع، structها، classها، enumها و متدها می‌توانند پارامتر نوع داشته باشند و با constraints، where و protocolها محدود شوند.", "Generic Classes: some نوع opaque را پنهان می‌کند و any existential است؛ primary associated typeها و conditional conformance انعطاف generics را بیشتر می‌کنند.", "این درس بخشی از «27. Swift Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Generic Classes\nfinal class Stack<Element> {\n    var items: [Element] = []\n    func push(_ item: Element) { items.append(item) }\n    func pop() -> Element? { items.popLast() }\n}\nlet stack = Stack<Int>()\nstack.push(3)\nprint(stack.pop() ?? 0)",
        "3",
        "constraintها را تا حد نیاز محدود نگه دار و برای پنهان‌سازی نوع پیاده‌سازی از some استفاده کن. (تمرین «Generic Classes» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(906,
        "Generic Enumerations",
        "Generic Enumerations: Generics در Swift کد را بدون تکرار برای نوع‌های مختلف می‌نویسد و type safety را در زمان کامپایل حفظ می‌کند.",
        ["Generic Enumerations: توابع، structها، classها، enumها و متدها می‌توانند پارامتر نوع داشته باشند و با constraints، where و protocolها محدود شوند.", "Generic Enumerations: some نوع opaque را پنهان می‌کند و any existential است؛ primary associated typeها و conditional conformance انعطاف generics را بیشتر می‌کنند.", "این درس بخشی از «27. Swift Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Generic Enumerations\nenum ResultBox<T> {\n    case success(T)\n    case empty\n}\nlet box = ResultBox.success(5)\nif case .success(let value) = box {\n    print(value)\n}",
        "5",
        "constraintها را تا حد نیاز محدود نگه دار و برای پنهان‌سازی نوع پیاده‌سازی از some استفاده کن. (تمرین «Generic Enumerations» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(907,
        "Generic Methods",
        "Generic Methods: Generics در Swift کد را بدون تکرار برای نوع‌های مختلف می‌نویسد و type safety را در زمان کامپایل حفظ می‌کند.",
        ["Generic Methods: توابع، structها، classها، enumها و متدها می‌توانند پارامتر نوع داشته باشند و با constraints، where و protocolها محدود شوند.", "Generic Methods: some نوع opaque را پنهان می‌کند و any existential است؛ primary associated typeها و conditional conformance انعطاف generics را بیشتر می‌کنند.", "این درس بخشی از «27. Swift Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Generic Methods\nstruct Pair {\n    func swapped<A, B>(_ first: A, _ second: B) -> (B, A) {\n        (second, first)\n    }\n}\nlet result = Pair().swapped(1, \"a\")\nprint(result.0, result.1)",
        "a 1",
        "constraintها را تا حد نیاز محدود نگه دار و برای پنهان‌سازی نوع پیاده‌سازی از some استفاده کن. (تمرین «Generic Methods» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(908,
        "Generic Parameters",
        "Generic Parameters: Generics در Swift کد را بدون تکرار برای نوع‌های مختلف می‌نویسد و type safety را در زمان کامپایل حفظ می‌کند.",
        ["Generic Parameters: توابع، structها، classها، enumها و متدها می‌توانند پارامتر نوع داشته باشند و با constraints، where و protocolها محدود شوند.", "Generic Parameters: some نوع opaque را پنهان می‌کند و any existential است؛ primary associated typeها و conditional conformance انعطاف generics را بیشتر می‌کنند.", "این درس بخشی از «27. Swift Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Generic Parameters\nfunc identity<T>(_ value: T) -> T { value }\nprint(identity(\"Swift\"), identity(42))",
        "Swift 42",
        "constraintها را تا حد نیاز محدود نگه دار و برای پنهان‌سازی نوع پیاده‌سازی از some استفاده کن. (تمرین «Generic Parameters» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(909,
        "Generic Arguments",
        "Generic Arguments: Generics در Swift کد را بدون تکرار برای نوع‌های مختلف می‌نویسد و type safety را در زمان کامپایل حفظ می‌کند.",
        ["Generic Arguments: توابع، structها، classها، enumها و متدها می‌توانند پارامتر نوع داشته باشند و با constraints، where و protocolها محدود شوند.", "Generic Arguments: some نوع opaque را پنهان می‌کند و any existential است؛ primary associated typeها و conditional conformance انعطاف generics را بیشتر می‌کنند.", "این درس بخشی از «27. Swift Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Generic Arguments\nfunc identity<T>(_ value: T) -> T { value }\nprint(identity(\"Swift\"), identity(42))",
        "Swift 42",
        "constraintها را تا حد نیاز محدود نگه دار و برای پنهان‌سازی نوع پیاده‌سازی از some استفاده کن. (تمرین «Generic Arguments» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(910,
        "Type Parameters",
        "Type Parameters: Generics در Swift کد را بدون تکرار برای نوع‌های مختلف می‌نویسد و type safety را در زمان کامپایل حفظ می‌کند.",
        ["Type Parameters: توابع، structها، classها، enumها و متدها می‌توانند پارامتر نوع داشته باشند و با constraints، where و protocolها محدود شوند.", "Type Parameters: some نوع opaque را پنهان می‌کند و any existential است؛ primary associated typeها و conditional conformance انعطاف generics را بیشتر می‌کنند.", "این درس بخشی از «27. Swift Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Parameters\nfunc identity<T>(_ value: T) -> T { value }\nprint(identity(\"Swift\"), identity(42))",
        "Swift 42",
        "constraintها را تا حد نیاز محدود نگه دار و برای پنهان‌سازی نوع پیاده‌سازی از some استفاده کن. (تمرین «Type Parameters» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(911,
        "Type Constraints",
        "Type Constraints: Generics در Swift کد را بدون تکرار برای نوع‌های مختلف می‌نویسد و type safety را در زمان کامپایل حفظ می‌کند.",
        ["Type Constraints: توابع، structها، classها، enumها و متدها می‌توانند پارامتر نوع داشته باشند و با constraints، where و protocolها محدود شوند.", "Type Constraints: some نوع opaque را پنهان می‌کند و any existential است؛ primary associated typeها و conditional conformance انعطاف generics را بیشتر می‌کنند.", "این درس بخشی از «27. Swift Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Constraints\nfunc largest<T: Comparable>(_ values: [T]) -> T? {\n    values.max()\n}\nprint(largest([3, 1, 2]) ?? 0)",
        "3",
        "constraintها را تا حد نیاز محدود نگه دار و برای پنهان‌سازی نوع پیاده‌سازی از some استفاده کن. (تمرین «Type Constraints» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(912,
        "Generic Constraints",
        "Generic Constraints: Generics در Swift کد را بدون تکرار برای نوع‌های مختلف می‌نویسد و type safety را در زمان کامپایل حفظ می‌کند.",
        ["Generic Constraints: توابع، structها، classها، enumها و متدها می‌توانند پارامتر نوع داشته باشند و با constraints، where و protocolها محدود شوند.", "Generic Constraints: some نوع opaque را پنهان می‌کند و any existential است؛ primary associated typeها و conditional conformance انعطاف generics را بیشتر می‌کنند.", "این درس بخشی از «27. Swift Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Generic Constraints\nfunc largest<T: Comparable>(_ values: [T]) -> T? {\n    values.max()\n}\nprint(largest([3, 1, 2]) ?? 0)",
        "3",
        "constraintها را تا حد نیاز محدود نگه دار و برای پنهان‌سازی نوع پیاده‌سازی از some استفاده کن. (تمرین «Generic Constraints» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(913,
        "Generic Where Clauses",
        "Generic Where Clauses: Generics در Swift کد را بدون تکرار برای نوع‌های مختلف می‌نویسد و type safety را در زمان کامپایل حفظ می‌کند.",
        ["Generic Where Clauses: توابع، structها، classها، enumها و متدها می‌توانند پارامتر نوع داشته باشند و با constraints، where و protocolها محدود شوند.", "Generic Where Clauses: some نوع opaque را پنهان می‌کند و any existential است؛ primary associated typeها و conditional conformance انعطاف generics را بیشتر می‌کنند.", "این درس بخشی از «27. Swift Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Generic Where Clauses\nfunc largest<T: Comparable>(_ values: [T]) -> T? {\n    values.max()\n}\nprint(largest([3, 1, 2]) ?? 0)",
        "3",
        "constraintها را تا حد نیاز محدود نگه دار و برای پنهان‌سازی نوع پیاده‌سازی از some استفاده کن. (تمرین «Generic Where Clauses» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(914,
        "where Keyword",
        "where Keyword: Generics در Swift کد را بدون تکرار برای نوع‌های مختلف می‌نویسد و type safety را در زمان کامپایل حفظ می‌کند.",
        ["where Keyword: توابع، structها، classها، enumها و متدها می‌توانند پارامتر نوع داشته باشند و با constraints، where و protocolها محدود شوند.", "where Keyword: some نوع opaque را پنهان می‌کند و any existential است؛ primary associated typeها و conditional conformance انعطاف generics را بیشتر می‌کنند.", "این درس بخشی از «27. Swift Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// where Keyword\nfunc largest<T: Comparable>(_ values: [T]) -> T? {\n    values.max()\n}\nprint(largest([3, 1, 2]) ?? 0)",
        "3",
        "constraintها را تا حد نیاز محدود نگه دار و برای پنهان‌سازی نوع پیاده‌سازی از some استفاده کن. (تمرین «where Keyword» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(915,
        "Multiple Type Constraints",
        "Multiple Type Constraints: Generics در Swift کد را بدون تکرار برای نوع‌های مختلف می‌نویسد و type safety را در زمان کامپایل حفظ می‌کند.",
        ["Multiple Type Constraints: توابع، structها، classها، enumها و متدها می‌توانند پارامتر نوع داشته باشند و با constraints، where و protocolها محدود شوند.", "Multiple Type Constraints: some نوع opaque را پنهان می‌کند و any existential است؛ primary associated typeها و conditional conformance انعطاف generics را بیشتر می‌کنند.", "این درس بخشی از «27. Swift Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Multiple Type Constraints\nfunc describe<T: Equatable & CustomStringConvertible>(_ value: T) -> String {\n    \"\\(value): \\(value == value)\"\n}\nprint(describe(5))",
        "5: true",
        "constraintها را تا حد نیاز محدود نگه دار و برای پنهان‌سازی نوع پیاده‌سازی از some استفاده کن. (تمرین «Multiple Type Constraints» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(916,
        "Protocol Constraints",
        "Protocol Constraints: Generics در Swift کد را بدون تکرار برای نوع‌های مختلف می‌نویسد و type safety را در زمان کامپایل حفظ می‌کند.",
        ["Protocol Constraints: توابع، structها، classها، enumها و متدها می‌توانند پارامتر نوع داشته باشند و با constraints، where و protocolها محدود شوند.", "Protocol Constraints: some نوع opaque را پنهان می‌کند و any existential است؛ primary associated typeها و conditional conformance انعطاف generics را بیشتر می‌کنند.", "این درس بخشی از «27. Swift Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Protocol Constraints\nfunc largest<T: Comparable>(_ values: [T]) -> T? {\n    values.max()\n}\nprint(largest([3, 1, 2]) ?? 0)",
        "3",
        "constraintها را تا حد نیاز محدود نگه دار و برای پنهان‌سازی نوع پیاده‌سازی از some استفاده کن. (تمرین «Protocol Constraints» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(917,
        "Associated Type Constraints",
        "Associated Type Constraints: Generics در Swift کد را بدون تکرار برای نوع‌های مختلف می‌نویسد و type safety را در زمان کامپایل حفظ می‌کند.",
        ["Associated Type Constraints: توابع، structها، classها، enumها و متدها می‌توانند پارامتر نوع داشته باشند و با constraints، where و protocolها محدود شوند.", "Associated Type Constraints: some نوع opaque را پنهان می‌کند و any existential است؛ primary associated typeها و conditional conformance انعطاف generics را بیشتر می‌کنند.", "این درس بخشی از «27. Swift Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Associated Type Constraints\nfunc describe<T: Equatable & CustomStringConvertible>(_ value: T) -> String {\n    \"\\(value): \\(value == value)\"\n}\nprint(describe(5))",
        "5: true",
        "constraintها را تا حد نیاز محدود نگه دار و برای پنهان‌سازی نوع پیاده‌سازی از some استفاده کن. (تمرین «Associated Type Constraints» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(918,
        "Generic Extensions",
        "Generic Extensions: Generics در Swift کد را بدون تکرار برای نوع‌های مختلف می‌نویسد و type safety را در زمان کامپایل حفظ می‌کند.",
        ["Generic Extensions: توابع، structها، classها، enumها و متدها می‌توانند پارامتر نوع داشته باشند و با constraints، where و protocolها محدود شوند.", "Generic Extensions: some نوع opaque را پنهان می‌کند و any existential است؛ primary associated typeها و conditional conformance انعطاف generics را بیشتر می‌کنند.", "این درس بخشی از «27. Swift Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Generic Extensions\nstruct Box2<T> {\n    let value: T\n}\nextension Box2 {\n    func describe() -> String { \"Box(\\(value))\" }\n}\nprint(Box2(value: 1).describe())",
        "Box(1)",
        "constraintها را تا حد نیاز محدود نگه دار و برای پنهان‌سازی نوع پیاده‌سازی از some استفاده کن. (تمرین «Generic Extensions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(919,
        "Generic Protocols",
        "Generic Protocols: Generics در Swift کد را بدون تکرار برای نوع‌های مختلف می‌نویسد و type safety را در زمان کامپایل حفظ می‌کند.",
        ["Generic Protocols: توابع، structها، classها، enumها و متدها می‌توانند پارامتر نوع داشته باشند و با constraints، where و protocolها محدود شوند.", "Generic Protocols: some نوع opaque را پنهان می‌کند و any existential است؛ primary associated typeها و conditional conformance انعطاف generics را بیشتر می‌کنند.", "این درس بخشی از «27. Swift Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Generic Protocols\nprotocol Repository {\n    associatedtype Entity\n    func all() -> [Entity]\n}\nstruct Users: Repository {\n    func all() -> [String] { [\"Ali\", \"Sara\"] }\n}\nprint(Users().all())",
        "[\"Ali\", \"Sara\"]",
        "constraintها را تا حد نیاز محدود نگه دار و برای پنهان‌سازی نوع پیاده‌سازی از some استفاده کن. (تمرین «Generic Protocols» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(920,
        "Generic Subscripts",
        "Generic Subscripts: Generics در Swift کد را بدون تکرار برای نوع‌های مختلف می‌نویسد و type safety را در زمان کامپایل حفظ می‌کند.",
        ["Generic Subscripts: توابع، structها، classها، enumها و متدها می‌توانند پارامتر نوع داشته باشند و با constraints، where و protocolها محدود شوند.", "Generic Subscripts: some نوع opaque را پنهان می‌کند و any existential است؛ primary associated typeها و conditional conformance انعطاف generics را بیشتر می‌کنند.", "این درس بخشی از «27. Swift Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Generic Subscripts\nstruct Matrix<T> {\n    var rows: [[T]]\n    subscript(row: Int, column: Int) -> T {\n        rows[row][column]\n    }\n}\nprint(Matrix(rows: [[1, 2], [3, 4]])[1, 0])",
        "3",
        "constraintها را تا حد نیاز محدود نگه دار و برای پنهان‌سازی نوع پیاده‌سازی از some استفاده کن. (تمرین «Generic Subscripts» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(921,
        "Generic Initializers",
        "Generic Initializers: Generics در Swift کد را بدون تکرار برای نوع‌های مختلف می‌نویسد و type safety را در زمان کامپایل حفظ می‌کند.",
        ["Generic Initializers: توابع، structها، classها، enumها و متدها می‌توانند پارامتر نوع داشته باشند و با constraints، where و protocolها محدود شوند.", "Generic Initializers: some نوع opaque را پنهان می‌کند و any existential است؛ primary associated typeها و conditional conformance انعطاف generics را بیشتر می‌کنند.", "این درس بخشی از «27. Swift Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Generic Initializers\nstruct Holder<T> {\n    let value: T\n    init(_ value: T) { self.value = value }\n}\nprint(Holder(\"Swift\").value)",
        "Swift",
        "constraintها را تا حد نیاز محدود نگه دار و برای پنهان‌سازی نوع پیاده‌سازی از some استفاده کن. (تمرین «Generic Initializers» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(922,
        "Generic Type Inference",
        "Generic Type Inference: Generics در Swift کد را بدون تکرار برای نوع‌های مختلف می‌نویسد و type safety را در زمان کامپایل حفظ می‌کند.",
        ["Generic Type Inference: توابع، structها، classها، enumها و متدها می‌توانند پارامتر نوع داشته باشند و با constraints، where و protocolها محدود شوند.", "Generic Type Inference: some نوع opaque را پنهان می‌کند و any existential است؛ primary associated typeها و conditional conformance انعطاف generics را بیشتر می‌کنند.", "این درس بخشی از «27. Swift Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Generic Type Inference\nstruct Holder<T> {\n    let value: T\n    init(_ value: T) { self.value = value }\n}\nprint(Holder(\"Swift\").value)",
        "Swift",
        "constraintها را تا حد نیاز محدود نگه دار و برای پنهان‌سازی نوع پیاده‌سازی از some استفاده کن. (تمرین «Generic Type Inference» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(923,
        "Generic Specialization",
        "Generic Specialization: Generics در Swift کد را بدون تکرار برای نوع‌های مختلف می‌نویسد و type safety را در زمان کامپایل حفظ می‌کند.",
        ["Generic Specialization: توابع، structها، classها، enumها و متدها می‌توانند پارامتر نوع داشته باشند و با constraints، where و protocolها محدود شوند.", "Generic Specialization: some نوع opaque را پنهان می‌کند و any existential است؛ primary associated typeها و conditional conformance انعطاف generics را بیشتر می‌کنند.", "این درس بخشی از «27. Swift Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Generic Specialization\nfunc double<T: Numeric>(_ value: T) -> T { value * 2 }\nprint(double(3), double(2.5))",
        "6 5.0",
        "constraintها را تا حد نیاز محدود نگه دار و برای پنهان‌سازی نوع پیاده‌سازی از some استفاده کن. (تمرین «Generic Specialization» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(924,
        "Generic Code Reuse",
        "Generic Code Reuse: Generics در Swift کد را بدون تکرار برای نوع‌های مختلف می‌نویسد و type safety را در زمان کامپایل حفظ می‌کند.",
        ["Generic Code Reuse: توابع، structها، classها، enumها و متدها می‌توانند پارامتر نوع داشته باشند و با constraints، where و protocolها محدود شوند.", "Generic Code Reuse: some نوع opaque را پنهان می‌کند و any existential است؛ primary associated typeها و conditional conformance انعطاف generics را بیشتر می‌کنند.", "این درس بخشی از «27. Swift Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Generic Code Reuse\nfunc double<T: Numeric>(_ value: T) -> T { value * 2 }\nprint(double(3), double(2.5))",
        "6 5.0",
        "constraintها را تا حد نیاز محدود نگه دار و برای پنهان‌سازی نوع پیاده‌سازی از some استفاده کن. (تمرین «Generic Code Reuse» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(925,
        "Opaque Types",
        "Opaque Types: Generics در Swift کد را بدون تکرار برای نوع‌های مختلف می‌نویسد و type safety را در زمان کامپایل حفظ می‌کند.",
        ["Opaque Types: توابع، structها، classها، enumها و متدها می‌توانند پارامتر نوع داشته باشند و با constraints، where و protocolها محدود شوند.", "Opaque Types: some نوع opaque را پنهان می‌کند و any existential است؛ primary associated typeها و conditional conformance انعطاف generics را بیشتر می‌کنند.", "این درس بخشی از «27. Swift Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Opaque Types\nfunc makeNumber() -> some Equatable { 42 }\nprint(makeNumber() == 42)",
        "true",
        "constraintها را تا حد نیاز محدود نگه دار و برای پنهان‌سازی نوع پیاده‌سازی از some استفاده کن. (تمرین «Opaque Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(926,
        "some Keyword",
        "some Keyword: Generics در Swift کد را بدون تکرار برای نوع‌های مختلف می‌نویسد و type safety را در زمان کامپایل حفظ می‌کند.",
        ["some Keyword: توابع، structها، classها، enumها و متدها می‌توانند پارامتر نوع داشته باشند و با constraints، where و protocolها محدود شوند.", "some Keyword: some نوع opaque را پنهان می‌کند و any existential است؛ primary associated typeها و conditional conformance انعطاف generics را بیشتر می‌کنند.", "این درس بخشی از «27. Swift Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// some Keyword\nfunc makeNumber() -> some Equatable { 42 }\nprint(makeNumber() == 42)",
        "true",
        "constraintها را تا حد نیاز محدود نگه دار و برای پنهان‌سازی نوع پیاده‌سازی از some استفاده کن. (تمرین «some Keyword» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(927,
        "Opaque Return Types",
        "Opaque Return Types: Generics در Swift کد را بدون تکرار برای نوع‌های مختلف می‌نویسد و type safety را در زمان کامپایل حفظ می‌کند.",
        ["Opaque Return Types: توابع، structها، classها، enumها و متدها می‌توانند پارامتر نوع داشته باشند و با constraints، where و protocolها محدود شوند.", "Opaque Return Types: some نوع opaque را پنهان می‌کند و any existential است؛ primary associated typeها و conditional conformance انعطاف generics را بیشتر می‌کنند.", "این درس بخشی از «27. Swift Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Opaque Return Types\nfunc makeNumber() -> some Equatable { 42 }\nprint(makeNumber() == 42)",
        "true",
        "constraintها را تا حد نیاز محدود نگه دار و برای پنهان‌سازی نوع پیاده‌سازی از some استفاده کن. (تمرین «Opaque Return Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(928,
        "Opaque Parameter Types",
        "Opaque Parameter Types: Generics در Swift کد را بدون تکرار برای نوع‌های مختلف می‌نویسد و type safety را در زمان کامپایل حفظ می‌کند.",
        ["Opaque Parameter Types: توابع، structها، classها، enumها و متدها می‌توانند پارامتر نوع داشته باشند و با constraints، where و protocolها محدود شوند.", "Opaque Parameter Types: some نوع opaque را پنهان می‌کند و any existential است؛ primary associated typeها و conditional conformance انعطاف generics را بیشتر می‌کنند.", "این درس بخشی از «27. Swift Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Opaque Parameter Types\nfunc isAnswer(_ value: some Equatable) -> Bool {\n    value == 42\n}\nprint(isAnswer(42))",
        "true",
        "constraintها را تا حد نیاز محدود نگه دار و برای پنهان‌سازی نوع پیاده‌سازی از some استفاده کن. (تمرین «Opaque Parameter Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(929,
        "Boxed Protocol Types",
        "Boxed Protocol Types: Generics در Swift کد را بدون تکرار برای نوع‌های مختلف می‌نویسد و type safety را در زمان کامپایل حفظ می‌کند.",
        ["Boxed Protocol Types: توابع، structها، classها، enumها و متدها می‌توانند پارامتر نوع داشته باشند و با constraints، where و protocolها محدود شوند.", "Boxed Protocol Types: some نوع opaque را پنهان می‌کند و any existential است؛ primary associated typeها و conditional conformance انعطاف generics را بیشتر می‌کنند.", "این درس بخشی از «27. Swift Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Boxed Protocol Types\nlet values: [any CustomStringConvertible] = [1, \"two\"]\nprint(values.map { $0.description })",
        "[\"1\", \"two\"]",
        "constraintها را تا حد نیاز محدود نگه دار و برای پنهان‌سازی نوع پیاده‌سازی از some استفاده کن. (تمرین «Boxed Protocol Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(930,
        "any Keyword",
        "any Keyword: Generics در Swift کد را بدون تکرار برای نوع‌های مختلف می‌نویسد و type safety را در زمان کامپایل حفظ می‌کند.",
        ["any Keyword: توابع، structها، classها، enumها و متدها می‌توانند پارامتر نوع داشته باشند و با constraints، where و protocolها محدود شوند.", "any Keyword: some نوع opaque را پنهان می‌کند و any existential است؛ primary associated typeها و conditional conformance انعطاف generics را بیشتر می‌کنند.", "این درس بخشی از «27. Swift Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// any Keyword\nlet values: [any CustomStringConvertible] = [1, \"two\"]\nprint(values.map { $0.description })",
        "[\"1\", \"two\"]",
        "constraintها را تا حد نیاز محدود نگه دار و برای پنهان‌سازی نوع پیاده‌سازی از some استفاده کن. (تمرین «any Keyword» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(931,
        "Existential Containers",
        "Existential Containers: Generics در Swift کد را بدون تکرار برای نوع‌های مختلف می‌نویسد و type safety را در زمان کامپایل حفظ می‌کند.",
        ["Existential Containers: توابع، structها، classها، enumها و متدها می‌توانند پارامتر نوع داشته باشند و با constraints، where و protocolها محدود شوند.", "Existential Containers: some نوع opaque را پنهان می‌کند و any existential است؛ primary associated typeها و conditional conformance انعطاف generics را بیشتر می‌کنند.", "این درس بخشی از «27. Swift Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Existential Containers\nlet values: [any CustomStringConvertible] = [1, \"two\"]\nprint(values.map { $0.description })",
        "[\"1\", \"two\"]",
        "constraintها را تا حد نیاز محدود نگه دار و برای پنهان‌سازی نوع پیاده‌سازی از some استفاده کن. (تمرین «Existential Containers» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(932,
        "Type Erasure",
        "Type Erasure: Generics در Swift کد را بدون تکرار برای نوع‌های مختلف می‌نویسد و type safety را در زمان کامپایل حفظ می‌کند.",
        ["Type Erasure: توابع، structها، classها، enumها و متدها می‌توانند پارامتر نوع داشته باشند و با constraints، where و protocolها محدود شوند.", "Type Erasure: some نوع opaque را پنهان می‌کند و any existential است؛ primary associated typeها و conditional conformance انعطاف generics را بیشتر می‌کنند.", "این درس بخشی از «27. Swift Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Erasure\nprotocol Greeter {\n    func greet() -> String\n}\nstruct Person: Greeter {\n    func greet() -> String { \"hi\" }\n}\nstruct AnyGreeter {\n    let greet: () -> String\n    init<T: Greeter>(_ item: T) { greet = item.greet }\n}\nprint(AnyGreeter(Person()).greet())",
        "hi",
        "constraintها را تا حد نیاز محدود نگه دار و برای پنهان‌سازی نوع پیاده‌سازی از some استفاده کن. (تمرین «Type Erasure» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(933,
        "Primary Associated Types",
        "Primary Associated Types: Generics در Swift کد را بدون تکرار برای نوع‌های مختلف می‌نویسد و type safety را در زمان کامپایل حفظ می‌کند.",
        ["Primary Associated Types: توابع، structها، classها، enumها و متدها می‌توانند پارامتر نوع داشته باشند و با constraints، where و protocolها محدود شوند.", "Primary Associated Types: some نوع opaque را پنهان می‌کند و any existential است؛ primary associated typeها و conditional conformance انعطاف generics را بیشتر می‌کنند.", "این درس بخشی از «27. Swift Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Primary Associated Types\nprotocol CollectionLike<Element> {\n    associatedtype Element\n    var count: Int { get }\n}\nstruct IntList: CollectionLike {\n    typealias Element = Int\n    var count: Int { 3 }\n}\nfunc countOf<C: CollectionLike<Int>>(_ value: C) -> Int { value.count }\nprint(countOf(IntList()))",
        "3",
        "constraintها را تا حد نیاز محدود نگه دار و برای پنهان‌سازی نوع پیاده‌سازی از some استفاده کن. (تمرین «Primary Associated Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(934,
        "Generic Associated Types",
        "Generic Associated Types: Generics در Swift کد را بدون تکرار برای نوع‌های مختلف می‌نویسد و type safety را در زمان کامپایل حفظ می‌کند.",
        ["Generic Associated Types: توابع، structها، classها، enumها و متدها می‌توانند پارامتر نوع داشته باشند و با constraints، where و protocolها محدود شوند.", "Generic Associated Types: some نوع opaque را پنهان می‌کند و any existential است؛ primary associated typeها و conditional conformance انعطاف generics را بیشتر می‌کنند.", "این درس بخشی از «27. Swift Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Generic Associated Types\nprotocol CollectionLike<Element> {\n    associatedtype Element\n    var count: Int { get }\n}\nstruct IntList: CollectionLike {\n    typealias Element = Int\n    var count: Int { 3 }\n}\nfunc countOf<C: CollectionLike<Int>>(_ value: C) -> Int { value.count }\nprint(countOf(IntList()))",
        "3",
        "constraintها را تا حد نیاز محدود نگه دار و برای پنهان‌سازی نوع پیاده‌سازی از some استفاده کن. (تمرین «Generic Associated Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(935,
        "Conditional Conformance",
        "Conditional Conformance: Generics در Swift کد را بدون تکرار برای نوع‌های مختلف می‌نویسد و type safety را در زمان کامپایل حفظ می‌کند.",
        ["Conditional Conformance: توابع، structها، classها، enumها و متدها می‌توانند پارامتر نوع داشته باشند و با constraints، where و protocolها محدود شوند.", "Conditional Conformance: some نوع opaque را پنهان می‌کند و any existential است؛ primary associated typeها و conditional conformance انعطاف generics را بیشتر می‌کنند.", "این درس بخشی از «27. Swift Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Conditional Conformance\nstruct Wrapper2<T> { let value: T }\nextension Wrapper2: Equatable where T: Equatable {\n    static func == (lhs: Wrapper2<T>, rhs: Wrapper2<T>) -> Bool {\n        lhs.value == rhs.value\n    }\n}\nprint(Wrapper2(value: \"a\") == Wrapper2(value: \"a\"))",
        "true",
        "constraintها را تا حد نیاز محدود نگه دار و برای پنهان‌سازی نوع پیاده‌سازی از some استفاده کن. (تمرین «Conditional Conformance» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(936,
        "Generic Best Practices",
        "Generic Best Practices: Generics در Swift کد را بدون تکرار برای نوع‌های مختلف می‌نویسد و type safety را در زمان کامپایل حفظ می‌کند.",
        ["Generic Best Practices: توابع، structها، classها، enumها و متدها می‌توانند پارامتر نوع داشته باشند و با constraints، where و protocolها محدود شوند.", "Generic Best Practices: some نوع opaque را پنهان می‌کند و any existential است؛ primary associated typeها و conditional conformance انعطاف generics را بیشتر می‌کنند.", "این درس بخشی از «27. Swift Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Generic Best Practices\nstruct Wrapper2<T> { let value: T }\nextension Wrapper2: Equatable where T: Equatable {\n    static func == (lhs: Wrapper2<T>, rhs: Wrapper2<T>) -> Bool {\n        lhs.value == rhs.value\n    }\n}\nprint(Wrapper2(value: \"a\") == Wrapper2(value: \"a\"))",
        "true",
        "constraintها را تا حد نیاز محدود نگه دار و برای پنهان‌سازی نوع پیاده‌سازی از some استفاده کن. (تمرین «Generic Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
