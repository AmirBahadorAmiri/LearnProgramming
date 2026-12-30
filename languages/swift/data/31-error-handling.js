(function () {
    const add = swiftGroup("31. Swift Error Handling");

    add(1011,
        "Swift Error Handling",
        "Swift Error Handling: Error Handling در Swift خطاهای قابل‌بازیابی را با پروتکل Error، پرتاب خطا و do-catch مدیریت می‌کند.",
        ["Swift Error Handling: توابع throws خطا را پرتاب می‌کنند و فراخواننده با try، try? یا try! آن را مدیریت می‌کند؛ defer برای پاک‌سازی تضمینی است.", "Swift Error Handling: Result خطا را به‌عنوان مقدار منتقل می‌کند و LocalizedError توضیح خطا را برای کاربر فراهم می‌کند.", "این درس بخشی از «31. Swift Error Handling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Swift Error Handling\nenum InputError: Error {\\n    case empty\\n    case invalid(String)\\n}\\nprint(InputError.invalid(\"age\"))",
        "invalid(\"age\")",
        "خطاها را نوع‌محور و مشخص تعریف کن و از catch خالی یا try! در مسیرهای ورودی کاربر پرهیز کن. (تمرین «Swift Error Handling» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1012,
        "Error Protocol",
        "Error Protocol: Error Handling در Swift خطاهای قابل‌بازیابی را با پروتکل Error، پرتاب خطا و do-catch مدیریت می‌کند.",
        ["Error Protocol: توابع throws خطا را پرتاب می‌کنند و فراخواننده با try، try? یا try! آن را مدیریت می‌کند؛ defer برای پاک‌سازی تضمینی است.", "Error Protocol: Result خطا را به‌عنوان مقدار منتقل می‌کند و LocalizedError توضیح خطا را برای کاربر فراهم می‌کند.", "این درس بخشی از «31. Swift Error Handling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Error Protocol\nenum InputError: Error {\\n    case empty\\n    case invalid(String)\\n}\\nprint(InputError.invalid(\"age\"))",
        "invalid(\"age\")",
        "خطاها را نوع‌محور و مشخص تعریف کن و از catch خالی یا try! در مسیرهای ورودی کاربر پرهیز کن. (تمرین «Error Protocol» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1013,
        "Defining Custom Errors",
        "Defining Custom Errors: Error Handling در Swift خطاهای قابل‌بازیابی را با پروتکل Error، پرتاب خطا و do-catch مدیریت می‌کند.",
        ["Defining Custom Errors: توابع throws خطا را پرتاب می‌کنند و فراخواننده با try، try? یا try! آن را مدیریت می‌کند؛ defer برای پاک‌سازی تضمینی است.", "Defining Custom Errors: Result خطا را به‌عنوان مقدار منتقل می‌کند و LocalizedError توضیح خطا را برای کاربر فراهم می‌کند.", "این درس بخشی از «31. Swift Error Handling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Defining Custom Errors\nenum InputError: Error {\\n    case empty\\n    case invalid(String)\\n}\\nprint(InputError.invalid(\"age\"))",
        "invalid(\"age\")",
        "خطاها را نوع‌محور و مشخص تعریف کن و از catch خالی یا try! در مسیرهای ورودی کاربر پرهیز کن. (تمرین «Defining Custom Errors» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1014,
        "Error Types",
        "Error Types: Error Handling در Swift خطاهای قابل‌بازیابی را با پروتکل Error، پرتاب خطا و do-catch مدیریت می‌کند.",
        ["Error Types: توابع throws خطا را پرتاب می‌کنند و فراخواننده با try، try? یا try! آن را مدیریت می‌کند؛ defer برای پاک‌سازی تضمینی است.", "Error Types: Result خطا را به‌عنوان مقدار منتقل می‌کند و LocalizedError توضیح خطا را برای کاربر فراهم می‌کند.", "این درس بخشی از «31. Swift Error Handling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Error Types\nenum InputError: Error {\\n    case empty\\n    case invalid(String)\\n}\\nprint(InputError.invalid(\"age\"))",
        "invalid(\"age\")",
        "خطاها را نوع‌محور و مشخص تعریف کن و از catch خالی یا try! در مسیرهای ورودی کاربر پرهیز کن. (تمرین «Error Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1015,
        "Throwing Functions",
        "Throwing Functions: Error Handling در Swift خطاهای قابل‌بازیابی را با پروتکل Error، پرتاب خطا و do-catch مدیریت می‌کند.",
        ["Throwing Functions: توابع throws خطا را پرتاب می‌کنند و فراخواننده با try، try? یا try! آن را مدیریت می‌کند؛ defer برای پاک‌سازی تضمینی است.", "Throwing Functions: Result خطا را به‌عنوان مقدار منتقل می‌کند و LocalizedError توضیح خطا را برای کاربر فراهم می‌کند.", "این درس بخشی از «31. Swift Error Handling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Throwing Functions\nenum MathError: Error { case divisionByZero }\\nfunc divide(_ a: Int, by b: Int) throws -> Int {\\n    guard b != 0 else { throw MathError.divisionByZero }\\n    return a / b\\n}\\nprint(try divide(10, by: 2))",
        "5",
        "خطاها را نوع‌محور و مشخص تعریف کن و از catch خالی یا try! در مسیرهای ورودی کاربر پرهیز کن. (تمرین «Throwing Functions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1016,
        "throws Keyword",
        "throws Keyword: Error Handling در Swift خطاهای قابل‌بازیابی را با پروتکل Error، پرتاب خطا و do-catch مدیریت می‌کند.",
        ["throws Keyword: توابع throws خطا را پرتاب می‌کنند و فراخواننده با try، try? یا try! آن را مدیریت می‌کند؛ defer برای پاک‌سازی تضمینی است.", "throws Keyword: Result خطا را به‌عنوان مقدار منتقل می‌کند و LocalizedError توضیح خطا را برای کاربر فراهم می‌کند.", "این درس بخشی از «31. Swift Error Handling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// throws Keyword\nenum MathError: Error { case divisionByZero }\\nfunc divide(_ a: Int, by b: Int) throws -> Int {\\n    guard b != 0 else { throw MathError.divisionByZero }\\n    return a / b\\n}\\nprint(try divide(10, by: 2))",
        "5",
        "خطاها را نوع‌محور و مشخص تعریف کن و از catch خالی یا try! در مسیرهای ورودی کاربر پرهیز کن. (تمرین «throws Keyword» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1017,
        "throw Keyword",
        "throw Keyword: Error Handling در Swift خطاهای قابل‌بازیابی را با پروتکل Error، پرتاب خطا و do-catch مدیریت می‌کند.",
        ["throw Keyword: توابع throws خطا را پرتاب می‌کنند و فراخواننده با try، try? یا try! آن را مدیریت می‌کند؛ defer برای پاک‌سازی تضمینی است.", "throw Keyword: Result خطا را به‌عنوان مقدار منتقل می‌کند و LocalizedError توضیح خطا را برای کاربر فراهم می‌کند.", "این درس بخشی از «31. Swift Error Handling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// throw Keyword\nenum MathError: Error { case divisionByZero }\\nfunc divide(_ a: Int, by b: Int) throws -> Int {\\n    guard b != 0 else { throw MathError.divisionByZero }\\n    return a / b\\n}\\nprint(try divide(10, by: 2))",
        "5",
        "خطاها را نوع‌محور و مشخص تعریف کن و از catch خالی یا try! در مسیرهای ورودی کاربر پرهیز کن. (تمرین «throw Keyword» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1018,
        "try Keyword",
        "try Keyword: Error Handling در Swift خطاهای قابل‌بازیابی را با پروتکل Error، پرتاب خطا و do-catch مدیریت می‌کند.",
        ["try Keyword: توابع throws خطا را پرتاب می‌کنند و فراخواننده با try، try? یا try! آن را مدیریت می‌کند؛ defer برای پاک‌سازی تضمینی است.", "try Keyword: Result خطا را به‌عنوان مقدار منتقل می‌کند و LocalizedError توضیح خطا را برای کاربر فراهم می‌کند.", "این درس بخشی از «31. Swift Error Handling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// try Keyword\nenum AgeError: Error { case negative }\\nfunc validate(_ age: Int) throws {\\n    if age < 0 { throw AgeError.negative }\\n}\\ndo {\\n    try validate(20)\\n    print(\"valid\")\\n} catch {\\n    print(\"invalid\")\\n}",
        "valid",
        "خطاها را نوع‌محور و مشخص تعریف کن و از catch خالی یا try! در مسیرهای ورودی کاربر پرهیز کن. (تمرین «try Keyword» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1019,
        "try?",
        "try?: Error Handling در Swift خطاهای قابل‌بازیابی را با پروتکل Error، پرتاب خطا و do-catch مدیریت می‌کند.",
        ["try?: توابع throws خطا را پرتاب می‌کنند و فراخواننده با try، try? یا try! آن را مدیریت می‌کند؛ defer برای پاک‌سازی تضمینی است.", "try?: Result خطا را به‌عنوان مقدار منتقل می‌کند و LocalizedError توضیح خطا را برای کاربر فراهم می‌کند.", "این درس بخشی از «31. Swift Error Handling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// try?\nlet value = try! Int(\"7\")\\nprint(value)",
        "7",
        "خطاها را نوع‌محور و مشخص تعریف کن و از catch خالی یا try! در مسیرهای ورودی کاربر پرهیز کن. (تمرین «try?» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1020,
        "try!",
        "try!: Error Handling در Swift خطاهای قابل‌بازیابی را با پروتکل Error، پرتاب خطا و do-catch مدیریت می‌کند.",
        ["try!: توابع throws خطا را پرتاب می‌کنند و فراخواننده با try، try? یا try! آن را مدیریت می‌کند؛ defer برای پاک‌سازی تضمینی است.", "try!: Result خطا را به‌عنوان مقدار منتقل می‌کند و LocalizedError توضیح خطا را برای کاربر فراهم می‌کند.", "این درس بخشی از «31. Swift Error Handling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// try!\nlet value = try! Int(\"7\")\\nprint(value)",
        "7",
        "خطاها را نوع‌محور و مشخص تعریف کن و از catch خالی یا try! در مسیرهای ورودی کاربر پرهیز کن. (تمرین «try!» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1021,
        "do-catch Statements",
        "do-catch Statements: Error Handling در Swift خطاهای قابل‌بازیابی را با پروتکل Error، پرتاب خطا و do-catch مدیریت می‌کند.",
        ["do-catch Statements: توابع throws خطا را پرتاب می‌کنند و فراخواننده با try، try? یا try! آن را مدیریت می‌کند؛ defer برای پاک‌سازی تضمینی است.", "do-catch Statements: Result خطا را به‌عنوان مقدار منتقل می‌کند و LocalizedError توضیح خطا را برای کاربر فراهم می‌کند.", "این درس بخشی از «31. Swift Error Handling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// do-catch Statements\nenum AgeError: Error { case negative }\\nfunc validate(_ age: Int) throws {\\n    if age < 0 { throw AgeError.negative }\\n}\\ndo {\\n    try validate(20)\\n    print(\"valid\")\\n} catch {\\n    print(\"invalid\")\\n}",
        "valid",
        "خطاها را نوع‌محور و مشخص تعریف کن و از catch خالی یا try! در مسیرهای ورودی کاربر پرهیز کن. (تمرین «do-catch Statements» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1022,
        "Catching Errors",
        "Catching Errors: Error Handling در Swift خطاهای قابل‌بازیابی را با پروتکل Error، پرتاب خطا و do-catch مدیریت می‌کند.",
        ["Catching Errors: توابع throws خطا را پرتاب می‌کنند و فراخواننده با try، try? یا try! آن را مدیریت می‌کند؛ defer برای پاک‌سازی تضمینی است.", "Catching Errors: Result خطا را به‌عنوان مقدار منتقل می‌کند و LocalizedError توضیح خطا را برای کاربر فراهم می‌کند.", "این درس بخشی از «31. Swift Error Handling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Catching Errors\nenum AgeError: Error { case negative }\\nfunc validate(_ age: Int) throws {\\n    if age < 0 { throw AgeError.negative }\\n}\\ndo {\\n    try validate(20)\\n    print(\"valid\")\\n} catch {\\n    print(\"invalid\")\\n}",
        "valid",
        "خطاها را نوع‌محور و مشخص تعریف کن و از catch خالی یا try! در مسیرهای ورودی کاربر پرهیز کن. (تمرین «Catching Errors» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1023,
        "Multiple Catch Blocks",
        "Multiple Catch Blocks: Error Handling در Swift خطاهای قابل‌بازیابی را با پروتکل Error، پرتاب خطا و do-catch مدیریت می‌کند.",
        ["Multiple Catch Blocks: توابع throws خطا را پرتاب می‌کنند و فراخواننده با try، try? یا try! آن را مدیریت می‌کند؛ defer برای پاک‌سازی تضمینی است.", "Multiple Catch Blocks: Result خطا را به‌عنوان مقدار منتقل می‌کند و LocalizedError توضیح خطا را برای کاربر فراهم می‌کند.", "این درس بخشی از «31. Swift Error Handling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Multiple Catch Blocks\nenum ParseError: Error { case empty, invalid }\\nfunc parse(_ text: String) throws -> Int {\\n    if text.isEmpty { throw ParseError.empty }\\n    guard let value = Int(text) else { throw ParseError.invalid }\\n    return value\\n}\\ndo {\\n    print(try parse(\"abc\"))\\n} catch ParseError.empty {\\n    print(\"empty\")\\n} catch ParseError.invalid {\\n    print(\"invalid\")\\n} catch {\\n    print(\"other\")\\n}",
        "invalid",
        "خطاها را نوع‌محور و مشخص تعریف کن و از catch خالی یا try! در مسیرهای ورودی کاربر پرهیز کن. (تمرین «Multiple Catch Blocks» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1024,
        "Catch Patterns",
        "Catch Patterns: Error Handling در Swift خطاهای قابل‌بازیابی را با پروتکل Error، پرتاب خطا و do-catch مدیریت می‌کند.",
        ["Catch Patterns: توابع throws خطا را پرتاب می‌کنند و فراخواننده با try، try? یا try! آن را مدیریت می‌کند؛ defer برای پاک‌سازی تضمینی است.", "Catch Patterns: Result خطا را به‌عنوان مقدار منتقل می‌کند و LocalizedError توضیح خطا را برای کاربر فراهم می‌کند.", "این درس بخشی از «31. Swift Error Handling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Catch Patterns\nenum ParseError: Error { case empty, invalid }\\nfunc parse(_ text: String) throws -> Int {\\n    if text.isEmpty { throw ParseError.empty }\\n    guard let value = Int(text) else { throw ParseError.invalid }\\n    return value\\n}\\ndo {\\n    print(try parse(\"abc\"))\\n} catch ParseError.empty {\\n    print(\"empty\")\\n} catch ParseError.invalid {\\n    print(\"invalid\")\\n} catch {\\n    print(\"other\")\\n}",
        "invalid",
        "خطاها را نوع‌محور و مشخص تعریف کن و از catch خالی یا try! در مسیرهای ورودی کاربر پرهیز کن. (تمرین «Catch Patterns» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1025,
        "Error Propagation",
        "Error Propagation: Error Handling در Swift خطاهای قابل‌بازیابی را با پروتکل Error، پرتاب خطا و do-catch مدیریت می‌کند.",
        ["Error Propagation: توابع throws خطا را پرتاب می‌کنند و فراخواننده با try، try? یا try! آن را مدیریت می‌کند؛ defer برای پاک‌سازی تضمینی است.", "Error Propagation: Result خطا را به‌عنوان مقدار منتقل می‌کند و LocalizedError توضیح خطا را برای کاربر فراهم می‌کند.", "این درس بخشی از «31. Swift Error Handling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Error Propagation\nfunc run(_ action: () throws -> Int) rethrows -> Int {\\n    try action()\\n}\\nprint(try run { 3 + 4 })",
        "7",
        "خطاها را نوع‌محور و مشخص تعریف کن و از catch خالی یا try! در مسیرهای ورودی کاربر پرهیز کن. (تمرین «Error Propagation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1026,
        "Rethrowing Functions",
        "Rethrowing Functions: Error Handling در Swift خطاهای قابل‌بازیابی را با پروتکل Error، پرتاب خطا و do-catch مدیریت می‌کند.",
        ["Rethrowing Functions: توابع throws خطا را پرتاب می‌کنند و فراخواننده با try، try? یا try! آن را مدیریت می‌کند؛ defer برای پاک‌سازی تضمینی است.", "Rethrowing Functions: Result خطا را به‌عنوان مقدار منتقل می‌کند و LocalizedError توضیح خطا را برای کاربر فراهم می‌کند.", "این درس بخشی از «31. Swift Error Handling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Rethrowing Functions\nfunc execute(_ work: () throws -> String) rethrows -> String {\\n    try work()\\n}\\nprint(try execute { \"ok\" })",
        "ok",
        "خطاها را نوع‌محور و مشخص تعریف کن و از catch خالی یا try! در مسیرهای ورودی کاربر پرهیز کن. (تمرین «Rethrowing Functions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1027,
        "rethrows Keyword",
        "rethrows Keyword: Error Handling در Swift خطاهای قابل‌بازیابی را با پروتکل Error، پرتاب خطا و do-catch مدیریت می‌کند.",
        ["rethrows Keyword: توابع throws خطا را پرتاب می‌کنند و فراخواننده با try، try? یا try! آن را مدیریت می‌کند؛ defer برای پاک‌سازی تضمینی است.", "rethrows Keyword: Result خطا را به‌عنوان مقدار منتقل می‌کند و LocalizedError توضیح خطا را برای کاربر فراهم می‌کند.", "این درس بخشی از «31. Swift Error Handling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// rethrows Keyword\nfunc execute(_ work: () throws -> String) rethrows -> String {\\n    try work()\\n}\\nprint(try execute { \"ok\" })",
        "ok",
        "خطاها را نوع‌محور و مشخص تعریف کن و از catch خالی یا try! در مسیرهای ورودی کاربر پرهیز کن. (تمرین «rethrows Keyword» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1028,
        "defer Statement",
        "defer Statement: Error Handling در Swift خطاهای قابل‌بازیابی را با پروتکل Error، پرتاب خطا و do-catch مدیریت می‌کند.",
        ["defer Statement: توابع throws خطا را پرتاب می‌کنند و فراخواننده با try، try? یا try! آن را مدیریت می‌کند؛ defer برای پاک‌سازی تضمینی است.", "defer Statement: Result خطا را به‌عنوان مقدار منتقل می‌کند و LocalizedError توضیح خطا را برای کاربر فراهم می‌کند.", "این درس بخشی از «31. Swift Error Handling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// defer Statement\nfunc demo() {\\n    defer { print(\"cleanup\") }\\n    print(\"work\")\\n}\\ndemo()",
        "work\\ncleanup",
        "خطاها را نوع‌محور و مشخص تعریف کن و از catch خالی یا try! در مسیرهای ورودی کاربر پرهیز کن. (تمرین «defer Statement» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1029,
        "Error Handling with Optionals",
        "Error Handling with Optionals: Error Handling در Swift خطاهای قابل‌بازیابی را با پروتکل Error، پرتاب خطا و do-catch مدیریت می‌کند.",
        ["Error Handling with Optionals: توابع throws خطا را پرتاب می‌کنند و فراخواننده با try، try? یا try! آن را مدیریت می‌کند؛ defer برای پاک‌سازی تضمینی است.", "Error Handling with Optionals: Result خطا را به‌عنوان مقدار منتقل می‌کند و LocalizedError توضیح خطا را برای کاربر فراهم می‌کند.", "این درس بخشی از «31. Swift Error Handling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Error Handling with Optionals\nlet number = try? Int(\"42\")\\nprint(number ?? 0, (try? Int(\"x\")) == nil)",
        "42 true",
        "خطاها را نوع‌محور و مشخص تعریف کن و از catch خالی یا try! در مسیرهای ورودی کاربر پرهیز کن. (تمرین «Error Handling with Optionals» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1030,
        "Result Type",
        "Result Type: Error Handling در Swift خطاهای قابل‌بازیابی را با پروتکل Error، پرتاب خطا و do-catch مدیریت می‌کند.",
        ["Result Type: توابع throws خطا را پرتاب می‌کنند و فراخواننده با try، try? یا try! آن را مدیریت می‌کند؛ defer برای پاک‌سازی تضمینی است.", "Result Type: Result خطا را به‌عنوان مقدار منتقل می‌کند و LocalizedError توضیح خطا را برای کاربر فراهم می‌کند.", "این درس بخشی از «31. Swift Error Handling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Result Type\nlet result: Result<Int, Error> = .success(5)\\nif case .success(let value) = result {\\n    print(value)\\n}",
        "5",
        "خطاها را نوع‌محور و مشخص تعریف کن و از catch خالی یا try! در مسیرهای ورودی کاربر پرهیز کن. (تمرین «Result Type» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1031,
        "Result.success",
        "Result.success: Error Handling در Swift خطاهای قابل‌بازیابی را با پروتکل Error، پرتاب خطا و do-catch مدیریت می‌کند.",
        ["Result.success: توابع throws خطا را پرتاب می‌کنند و فراخواننده با try، try? یا try! آن را مدیریت می‌کند؛ defer برای پاک‌سازی تضمینی است.", "Result.success: Result خطا را به‌عنوان مقدار منتقل می‌کند و LocalizedError توضیح خطا را برای کاربر فراهم می‌کند.", "این درس بخشی از «31. Swift Error Handling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Result.success\nlet success = Result<Int, Error>.success(1)\\nlet failure = Result<Int, Error>.failure(InputError.empty)\\nprint(success, failure)",
        "success(1)\\nfailure(empty)",
        "خطاها را نوع‌محور و مشخص تعریف کن و از catch خالی یا try! در مسیرهای ورودی کاربر پرهیز کن. (تمرین «Result.success» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1032,
        "Result.failure",
        "Result.failure: Error Handling در Swift خطاهای قابل‌بازیابی را با پروتکل Error، پرتاب خطا و do-catch مدیریت می‌کند.",
        ["Result.failure: توابع throws خطا را پرتاب می‌کنند و فراخواننده با try، try? یا try! آن را مدیریت می‌کند؛ defer برای پاک‌سازی تضمینی است.", "Result.failure: Result خطا را به‌عنوان مقدار منتقل می‌کند و LocalizedError توضیح خطا را برای کاربر فراهم می‌کند.", "این درس بخشی از «31. Swift Error Handling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Result.failure\nlet success = Result<Int, Error>.success(1)\\nlet failure = Result<Int, Error>.failure(InputError.empty)\\nprint(success, failure)",
        "success(1)\\nfailure(empty)",
        "خطاها را نوع‌محور و مشخص تعریف کن و از catch خالی یا try! در مسیرهای ورودی کاربر پرهیز کن. (تمرین «Result.failure» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1033,
        "Result Handling",
        "Result Handling: Error Handling در Swift خطاهای قابل‌بازیابی را با پروتکل Error، پرتاب خطا و do-catch مدیریت می‌کند.",
        ["Result Handling: توابع throws خطا را پرتاب می‌کنند و فراخواننده با try، try? یا try! آن را مدیریت می‌کند؛ defer برای پاک‌سازی تضمینی است.", "Result Handling: Result خطا را به‌عنوان مقدار منتقل می‌کند و LocalizedError توضیح خطا را برای کاربر فراهم می‌کند.", "این درس بخشی از «31. Swift Error Handling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Result Handling\nlet result: Result<Int, InputError> = .success(2)\\nprint((try? result.get()) ?? 0)",
        "2",
        "خطاها را نوع‌محور و مشخص تعریف کن و از catch خالی یا try! در مسیرهای ورودی کاربر پرهیز کن. (تمرین «Result Handling» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1034,
        "Error Conversion",
        "Error Conversion: Error Handling در Swift خطاهای قابل‌بازیابی را با پروتکل Error، پرتاب خطا و do-catch مدیریت می‌کند.",
        ["Error Conversion: توابع throws خطا را پرتاب می‌کنند و فراخواننده با try، try? یا try! آن را مدیریت می‌کند؛ defer برای پاک‌سازی تضمینی است.", "Error Conversion: Result خطا را به‌عنوان مقدار منتقل می‌کند و LocalizedError توضیح خطا را برای کاربر فراهم می‌کند.", "این درس بخشی از «31. Swift Error Handling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Error Conversion\nlet result: Result<Int, InputError> = .success(2)\\nprint((try? result.get()) ?? 0)",
        "2",
        "خطاها را نوع‌محور و مشخص تعریف کن و از catch خالی یا try! در مسیرهای ورودی کاربر پرهیز کن. (تمرین «Error Conversion» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1035,
        "LocalizedError",
        "LocalizedError: Error Handling در Swift خطاهای قابل‌بازیابی را با پروتکل Error، پرتاب خطا و do-catch مدیریت می‌کند.",
        ["LocalizedError: توابع throws خطا را پرتاب می‌کنند و فراخواننده با try، try? یا try! آن را مدیریت می‌کند؛ defer برای پاک‌سازی تضمینی است.", "LocalizedError: Result خطا را به‌عنوان مقدار منتقل می‌کند و LocalizedError توضیح خطا را برای کاربر فراهم می‌کند.", "این درس بخشی از «31. Swift Error Handling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// LocalizedError\nenum FileError: LocalizedError {\\n    case missing\\n    var errorDescription: String? { \"File not found\" }\\n}\\nprint(FileError.missing.localizedDescription)",
        "File not found",
        "خطاها را نوع‌محور و مشخص تعریف کن و از catch خالی یا try! در مسیرهای ورودی کاربر پرهیز کن. (تمرین «LocalizedError» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1036,
        "Custom Error Descriptions",
        "Custom Error Descriptions: Error Handling در Swift خطاهای قابل‌بازیابی را با پروتکل Error، پرتاب خطا و do-catch مدیریت می‌کند.",
        ["Custom Error Descriptions: توابع throws خطا را پرتاب می‌کنند و فراخواننده با try، try? یا try! آن را مدیریت می‌کند؛ defer برای پاک‌سازی تضمینی است.", "Custom Error Descriptions: Result خطا را به‌عنوان مقدار منتقل می‌کند و LocalizedError توضیح خطا را برای کاربر فراهم می‌کند.", "این درس بخشی از «31. Swift Error Handling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Custom Error Descriptions\nenum FileError: LocalizedError {\\n    case missing\\n    var errorDescription: String? { \"File not found\" }\\n}\\nprint(FileError.missing.localizedDescription)",
        "File not found",
        "خطاها را نوع‌محور و مشخص تعریف کن و از catch خالی یا try! در مسیرهای ورودی کاربر پرهیز کن. (تمرین «Custom Error Descriptions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1037,
        "Error Recovery",
        "Error Recovery: Error Handling در Swift خطاهای قابل‌بازیابی را با پروتکل Error، پرتاب خطا و do-catch مدیریت می‌کند.",
        ["Error Recovery: توابع throws خطا را پرتاب می‌کنند و فراخواننده با try، try? یا try! آن را مدیریت می‌کند؛ defer برای پاک‌سازی تضمینی است.", "Error Recovery: Result خطا را به‌عنوان مقدار منتقل می‌کند و LocalizedError توضیح خطا را برای کاربر فراهم می‌کند.", "این درس بخشی از «31. Swift Error Handling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Error Recovery\nfunc load(_ values: [Int]) -> Int {\\n    values.first ?? 0\\n}\\nprint(load([]), load([9]))",
        "0 9",
        "خطاها را نوع‌محور و مشخص تعریف کن و از catch خالی یا try! در مسیرهای ورودی کاربر پرهیز کن. (تمرین «Error Recovery» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1038,
        "Error Handling Best Practices",
        "Error Handling Best Practices: Error Handling در Swift خطاهای قابل‌بازیابی را با پروتکل Error، پرتاب خطا و do-catch مدیریت می‌کند.",
        ["Error Handling Best Practices: توابع throws خطا را پرتاب می‌کنند و فراخواننده با try، try? یا try! آن را مدیریت می‌کند؛ defer برای پاک‌سازی تضمینی است.", "Error Handling Best Practices: Result خطا را به‌عنوان مقدار منتقل می‌کند و LocalizedError توضیح خطا را برای کاربر فراهم می‌کند.", "این درس بخشی از «31. Swift Error Handling» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Error Handling Best Practices\nfunc load(_ values: [Int]) -> Int {\\n    values.first ?? 0\\n}\\nprint(load([]), load([9]))",
        "0 9",
        "خطاها را نوع‌محور و مشخص تعریف کن و از catch خالی یا try! در مسیرهای ورودی کاربر پرهیز کن. (تمرین «Error Handling Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
