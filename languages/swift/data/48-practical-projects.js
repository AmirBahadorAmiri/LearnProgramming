(function () {
    const add = swiftGroup("48. Swift Practical Projects");

    add(1804,
        "Hello World Application",
        "Hello World Application: پروژه‌های عملی Swift مفاهیم زبان، SwiftUI، شبکه، ذخیره‌سازی و سرور را در نمونه‌های واقعی ترکیب می‌کنند.",
        ["Hello World Application: پروژه‌های کوچک مانند ماشین‌حساب، مبدل، لیست کار، مدیریت هزینه و JSON parser منطق، state و ورودی/خروجی را آموزش می‌دهند.", "Hello World Application: پروژه‌های اپلیکیشنی شامل SwiftUI Dashboard، فروشگاه، چت، اپ آب‌وهوا، نقشه، SQLite/SwiftData، Push Notification و Widget هستند و پروژه‌های سروری API با Vapor می‌سازند.", "این درس بخشی از «48. Swift Practical Projects» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Hello World Application\nprint(\"Hello, World!\")",
        "Hello, World!",
        "هر پروژه را با کوچک‌ترین نسخهٔ کامل شروع کن، تست‌های ساده بنویس و بعد قابلیت‌ها را یکی‌یکی اضافه کن. (تمرین «Hello World Application» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1805,
        "Basic Calculator",
        "Basic Calculator: پروژه‌های عملی Swift مفاهیم زبان، SwiftUI، شبکه، ذخیره‌سازی و سرور را در نمونه‌های واقعی ترکیب می‌کنند.",
        ["Basic Calculator: پروژه‌های کوچک مانند ماشین‌حساب، مبدل، لیست کار، مدیریت هزینه و JSON parser منطق، state و ورودی/خروجی را آموزش می‌دهند.", "Basic Calculator: پروژه‌های اپلیکیشنی شامل SwiftUI Dashboard، فروشگاه، چت، اپ آب‌وهوا، نقشه، SQLite/SwiftData، Push Notification و Widget هستند و پروژه‌های سروری API با Vapor می‌سازند.", "این درس بخشی از «48. Swift Practical Projects» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Basic Calculator\nfunc add(_ a: Int, _ b: Int) -> Int { a + b }\\nprint(add(4, 5))",
        "9",
        "هر پروژه را با کوچک‌ترین نسخهٔ کامل شروع کن، تست‌های ساده بنویس و بعد قابلیت‌ها را یکی‌یکی اضافه کن. (تمرین «Basic Calculator» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1806,
        "Unit Converter",
        "Unit Converter: پروژه‌های عملی Swift مفاهیم زبان، SwiftUI، شبکه، ذخیره‌سازی و سرور را در نمونه‌های واقعی ترکیب می‌کنند.",
        ["Unit Converter: پروژه‌های کوچک مانند ماشین‌حساب، مبدل، لیست کار، مدیریت هزینه و JSON parser منطق، state و ورودی/خروجی را آموزش می‌دهند.", "Unit Converter: پروژه‌های اپلیکیشنی شامل SwiftUI Dashboard، فروشگاه، چت، اپ آب‌وهوا، نقشه، SQLite/SwiftData، Push Notification و Widget هستند و پروژه‌های سروری API با Vapor می‌سازند.", "این درس بخشی از «48. Swift Practical Projects» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Unit Converter\nlet kilometers = 5.0\\nlet meters = kilometers * 1000\\nprint(\"\\(kilometers) km = \\(meters) m\")",
        "5.0 km = 5000.0 m",
        "هر پروژه را با کوچک‌ترین نسخهٔ کامل شروع کن، تست‌های ساده بنویس و بعد قابلیت‌ها را یکی‌یکی اضافه کن. (تمرین «Unit Converter» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1807,
        "Temperature Converter",
        "Temperature Converter: پروژه‌های عملی Swift مفاهیم زبان، SwiftUI، شبکه، ذخیره‌سازی و سرور را در نمونه‌های واقعی ترکیب می‌کنند.",
        ["Temperature Converter: پروژه‌های کوچک مانند ماشین‌حساب، مبدل، لیست کار، مدیریت هزینه و JSON parser منطق، state و ورودی/خروجی را آموزش می‌دهند.", "Temperature Converter: پروژه‌های اپلیکیشنی شامل SwiftUI Dashboard، فروشگاه، چت، اپ آب‌وهوا، نقشه، SQLite/SwiftData، Push Notification و Widget هستند و پروژه‌های سروری API با Vapor می‌سازند.", "این درس بخشی از «48. Swift Practical Projects» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Temperature Converter\nlet celsius = 25.0\\nlet fahrenheit = celsius * 9 / 5 + 32\\nprint(\"\\(celsius)C = \\(fahrenheit)F\")",
        "25.0C = 77.0F",
        "هر پروژه را با کوچک‌ترین نسخهٔ کامل شروع کن، تست‌های ساده بنویس و بعد قابلیت‌ها را یکی‌یکی اضافه کن. (تمرین «Temperature Converter» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1808,
        "Number Guessing Game",
        "Number Guessing Game: پروژه‌های عملی Swift مفاهیم زبان، SwiftUI، شبکه، ذخیره‌سازی و سرور را در نمونه‌های واقعی ترکیب می‌کنند.",
        ["Number Guessing Game: پروژه‌های کوچک مانند ماشین‌حساب، مبدل، لیست کار، مدیریت هزینه و JSON parser منطق، state و ورودی/خروجی را آموزش می‌دهند.", "Number Guessing Game: پروژه‌های اپلیکیشنی شامل SwiftUI Dashboard، فروشگاه، چت، اپ آب‌وهوا، نقشه، SQLite/SwiftData، Push Notification و Widget هستند و پروژه‌های سروری API با Vapor می‌سازند.", "این درس بخشی از «48. Swift Practical Projects» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Number Guessing Game\nvar target = 7\\nvar guess = 7\\nprint(guess == target ? \"Correct!\" : \"Try again\")",
        "Correct!",
        "هر پروژه را با کوچک‌ترین نسخهٔ کامل شروع کن، تست‌های ساده بنویس و بعد قابلیت‌ها را یکی‌یکی اضافه کن. (تمرین «Number Guessing Game» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1809,
        "Text Formatter",
        "Text Formatter: پروژه‌های عملی Swift مفاهیم زبان، SwiftUI، شبکه، ذخیره‌سازی و سرور را در نمونه‌های واقعی ترکیب می‌کنند.",
        ["Text Formatter: پروژه‌های کوچک مانند ماشین‌حساب، مبدل، لیست کار، مدیریت هزینه و JSON parser منطق، state و ورودی/خروجی را آموزش می‌دهند.", "Text Formatter: پروژه‌های اپلیکیشنی شامل SwiftUI Dashboard، فروشگاه، چت، اپ آب‌وهوا، نقشه، SQLite/SwiftData، Push Notification و Widget هستند و پروژه‌های سروری API با Vapor می‌سازند.", "این درس بخشی از «48. Swift Practical Projects» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Text Formatter\nimport Foundation\\nlet text = \"  hello Swift  \"\\nprint(text.trimmingCharacters(in: .whitespaces).capitalized)",
        "Hello Swift",
        "هر پروژه را با کوچک‌ترین نسخهٔ کامل شروع کن، تست‌های ساده بنویس و بعد قابلیت‌ها را یکی‌یکی اضافه کن. (تمرین «Text Formatter» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1810,
        "String Utility Library",
        "String Utility Library: پروژه‌های عملی Swift مفاهیم زبان، SwiftUI، شبکه، ذخیره‌سازی و سرور را در نمونه‌های واقعی ترکیب می‌کنند.",
        ["String Utility Library: پروژه‌های کوچک مانند ماشین‌حساب، مبدل، لیست کار، مدیریت هزینه و JSON parser منطق، state و ورودی/خروجی را آموزش می‌دهند.", "String Utility Library: پروژه‌های اپلیکیشنی شامل SwiftUI Dashboard، فروشگاه، چت، اپ آب‌وهوا، نقشه، SQLite/SwiftData، Push Notification و Widget هستند و پروژه‌های سروری API با Vapor می‌سازند.", "این درس بخشی از «48. Swift Practical Projects» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// String Utility Library\nextension String {\\n    func reversedWords() -> String { split(separator: \" \").reversed().joined(separator: \" \") }\\n}\\nprint(\"hello swift world\".reversedWords())",
        "world swift hello",
        "هر پروژه را با کوچک‌ترین نسخهٔ کامل شروع کن، تست‌های ساده بنویس و بعد قابلیت‌ها را یکی‌یکی اضافه کن. (تمرین «String Utility Library» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1811,
        "Password Generator",
        "Password Generator: پروژه‌های عملی Swift مفاهیم زبان، SwiftUI، شبکه، ذخیره‌سازی و سرور را در نمونه‌های واقعی ترکیب می‌کنند.",
        ["Password Generator: پروژه‌های کوچک مانند ماشین‌حساب، مبدل، لیست کار، مدیریت هزینه و JSON parser منطق، state و ورودی/خروجی را آموزش می‌دهند.", "Password Generator: پروژه‌های اپلیکیشنی شامل SwiftUI Dashboard، فروشگاه، چت، اپ آب‌وهوا، نقشه، SQLite/SwiftData، Push Notification و Widget هستند و پروژه‌های سروری API با Vapor می‌سازند.", "این درس بخشی از «48. Swift Practical Projects» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Password Generator\nimport Foundation\\nlet characters = Array(\"abcdefghijklmnopqrstuvwxyz0123456789\")\\nlet password = (0..<8).map { _ in characters.randomElement()! }\\nprint(password.filter { $0.isLetter || $0.isNumber }.count == 8)",
        "true",
        "هر پروژه را با کوچک‌ترین نسخهٔ کامل شروع کن، تست‌های ساده بنویس و بعد قابلیت‌ها را یکی‌یکی اضافه کن. (تمرین «Password Generator» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1812,
        "To-Do List Application",
        "To-Do List Application: پروژه‌های عملی Swift مفاهیم زبان، SwiftUI، شبکه، ذخیره‌سازی و سرور را در نمونه‌های واقعی ترکیب می‌کنند.",
        ["To-Do List Application: پروژه‌های کوچک مانند ماشین‌حساب، مبدل، لیست کار، مدیریت هزینه و JSON parser منطق، state و ورودی/خروجی را آموزش می‌دهند.", "To-Do List Application: پروژه‌های اپلیکیشنی شامل SwiftUI Dashboard، فروشگاه، چت، اپ آب‌وهوا، نقشه، SQLite/SwiftData، Push Notification و Widget هستند و پروژه‌های سروری API با Vapor می‌سازند.", "این درس بخشی از «48. Swift Practical Projects» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// To-Do List Application\nstruct Todo { var title: String; var done = false }\\nvar todos = [Todo(title: \"Learn Swift\")]\\ntodos[0].done = true\\nprint(todos[0].title, todos[0].done)",
        "Learn Swift true",
        "هر پروژه را با کوچک‌ترین نسخهٔ کامل شروع کن، تست‌های ساده بنویس و بعد قابلیت‌ها را یکی‌یکی اضافه کن. (تمرین «To-Do List Application» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1813,
        "Contact Management System",
        "Contact Management System: پروژه‌های عملی Swift مفاهیم زبان، SwiftUI، شبکه، ذخیره‌سازی و سرور را در نمونه‌های واقعی ترکیب می‌کنند.",
        ["Contact Management System: پروژه‌های کوچک مانند ماشین‌حساب، مبدل، لیست کار، مدیریت هزینه و JSON parser منطق، state و ورودی/خروجی را آموزش می‌دهند.", "Contact Management System: پروژه‌های اپلیکیشنی شامل SwiftUI Dashboard، فروشگاه، چت، اپ آب‌وهوا، نقشه، SQLite/SwiftData، Push Notification و Widget هستند و پروژه‌های سروری API با Vapor می‌سازند.", "این درس بخشی از «48. Swift Practical Projects» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Contact Management System\nstruct Contact { let name: String; let phone: String }\\nlet contacts = [Contact(name: \"Ali\", phone: \"123\")]\\nprint(contacts.first?.name ?? \"\")",
        "Ali",
        "هر پروژه را با کوچک‌ترین نسخهٔ کامل شروع کن، تست‌های ساده بنویس و بعد قابلیت‌ها را یکی‌یکی اضافه کن. (تمرین «Contact Management System» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1814,
        "Student Management System",
        "Student Management System: پروژه‌های عملی Swift مفاهیم زبان، SwiftUI، شبکه، ذخیره‌سازی و سرور را در نمونه‌های واقعی ترکیب می‌کنند.",
        ["Student Management System: پروژه‌های کوچک مانند ماشین‌حساب، مبدل، لیست کار، مدیریت هزینه و JSON parser منطق، state و ورودی/خروجی را آموزش می‌دهند.", "Student Management System: پروژه‌های اپلیکیشنی شامل SwiftUI Dashboard، فروشگاه، چت، اپ آب‌وهوا، نقشه، SQLite/SwiftData، Push Notification و Widget هستند و پروژه‌های سروری API با Vapor می‌سازند.", "این درس بخشی از «48. Swift Practical Projects» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Student Management System\nstruct Student { let name: String; var grade: Int }\\nlet students = [Student(name: \"Sara\", grade: 18)]\\nprint(students.map { \"\\($0.name): \\($0.grade)\" })",
        "[\"Sara: 18\"]",
        "هر پروژه را با کوچک‌ترین نسخهٔ کامل شروع کن، تست‌های ساده بنویس و بعد قابلیت‌ها را یکی‌یکی اضافه کن. (تمرین «Student Management System» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1815,
        "Expense Tracker",
        "Expense Tracker: پروژه‌های عملی Swift مفاهیم زبان، SwiftUI، شبکه، ذخیره‌سازی و سرور را در نمونه‌های واقعی ترکیب می‌کنند.",
        ["Expense Tracker: پروژه‌های کوچک مانند ماشین‌حساب، مبدل، لیست کار، مدیریت هزینه و JSON parser منطق، state و ورودی/خروجی را آموزش می‌دهند.", "Expense Tracker: پروژه‌های اپلیکیشنی شامل SwiftUI Dashboard، فروشگاه، چت، اپ آب‌وهوا، نقشه، SQLite/SwiftData، Push Notification و Widget هستند و پروژه‌های سروری API با Vapor می‌سازند.", "این درس بخشی از «48. Swift Practical Projects» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Expense Tracker\nlet expenses = [12.5, 7.0, 30.0]\\nprint(expenses.reduce(0, +))",
        "49.5",
        "هر پروژه را با کوچک‌ترین نسخهٔ کامل شروع کن، تست‌های ساده بنویس و بعد قابلیت‌ها را یکی‌یکی اضافه کن. (تمرین «Expense Tracker» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1816,
        "Notes Application",
        "Notes Application: پروژه‌های عملی Swift مفاهیم زبان، SwiftUI، شبکه، ذخیره‌سازی و سرور را در نمونه‌های واقعی ترکیب می‌کنند.",
        ["Notes Application: پروژه‌های کوچک مانند ماشین‌حساب، مبدل، لیست کار، مدیریت هزینه و JSON parser منطق، state و ورودی/خروجی را آموزش می‌دهند.", "Notes Application: پروژه‌های اپلیکیشنی شامل SwiftUI Dashboard، فروشگاه، چت، اپ آب‌وهوا، نقشه، SQLite/SwiftData، Push Notification و Widget هستند و پروژه‌های سروری API با Vapor می‌سازند.", "این درس بخشی از «48. Swift Practical Projects» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Notes Application\nvar notes: [String: String] = [:]\\nnotes[\"swift\"] = \"Learn value types\"\\nprint(notes[\"swift\"] ?? \"\")",
        "Learn value types",
        "هر پروژه را با کوچک‌ترین نسخهٔ کامل شروع کن، تست‌های ساده بنویس و بعد قابلیت‌ها را یکی‌یکی اضافه کن. (تمرین «Notes Application» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1817,
        "File Manager",
        "File Manager: پروژه‌های عملی Swift مفاهیم زبان، SwiftUI، شبکه، ذخیره‌سازی و سرور را در نمونه‌های واقعی ترکیب می‌کنند.",
        ["File Manager: پروژه‌های کوچک مانند ماشین‌حساب، مبدل، لیست کار، مدیریت هزینه و JSON parser منطق، state و ورودی/خروجی را آموزش می‌دهند.", "File Manager: پروژه‌های اپلیکیشنی شامل SwiftUI Dashboard، فروشگاه، چت، اپ آب‌وهوا، نقشه، SQLite/SwiftData، Push Notification و Widget هستند و پروژه‌های سروری API با Vapor می‌سازند.", "این درس بخشی از «48. Swift Practical Projects» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// File Manager\nimport Foundation\\nlet base = FileManager.default.temporaryDirectory\\nlet file = base.appendingPathComponent(\"note.txt\")\\nprint(file.lastPathComponent)",
        "note.txt",
        "هر پروژه را با کوچک‌ترین نسخهٔ کامل شروع کن، تست‌های ساده بنویس و بعد قابلیت‌ها را یکی‌یکی اضافه کن. (تمرین «File Manager» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1818,
        "JSON Parser",
        "JSON Parser: پروژه‌های عملی Swift مفاهیم زبان، SwiftUI، شبکه، ذخیره‌سازی و سرور را در نمونه‌های واقعی ترکیب می‌کنند.",
        ["JSON Parser: پروژه‌های کوچک مانند ماشین‌حساب، مبدل، لیست کار، مدیریت هزینه و JSON parser منطق، state و ورودی/خروجی را آموزش می‌دهند.", "JSON Parser: پروژه‌های اپلیکیشنی شامل SwiftUI Dashboard، فروشگاه، چت، اپ آب‌وهوا، نقشه، SQLite/SwiftData، Push Notification و Widget هستند و پروژه‌های سروری API با Vapor می‌سازند.", "این درس بخشی از «48. Swift Practical Projects» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// JSON Parser\nimport Foundation\\nlet data = \"{\\\"name\\\":\\\"Ali\\\",\\\"age\\\":22}\".data(using: .utf8)!\\nstruct User: Codable { let name: String; let age: Int }\\nlet user = try JSONDecoder().decode(User.self, from: data)\\nprint(user.name, user.age)",
        "Ali 22",
        "هر پروژه را با کوچک‌ترین نسخهٔ کامل شروع کن، تست‌های ساده بنویس و بعد قابلیت‌ها را یکی‌یکی اضافه کن. (تمرین «JSON Parser» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1819,
        "REST API Client",
        "REST API Client: پروژه‌های عملی Swift مفاهیم زبان، SwiftUI، شبکه، ذخیره‌سازی و سرور را در نمونه‌های واقعی ترکیب می‌کنند.",
        ["REST API Client: پروژه‌های کوچک مانند ماشین‌حساب، مبدل، لیست کار، مدیریت هزینه و JSON parser منطق، state و ورودی/خروجی را آموزش می‌دهند.", "REST API Client: پروژه‌های اپلیکیشنی شامل SwiftUI Dashboard، فروشگاه، چت، اپ آب‌وهوا، نقشه، SQLite/SwiftData، Push Notification و Widget هستند و پروژه‌های سروری API با Vapor می‌سازند.", "این درس بخشی از «48. Swift Practical Projects» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// REST API Client\nimport Foundation\\nlet url = URL(string: \"https://api.example.com/items\")!\\nlet request = URLRequest(url: url)\\nprint(request.httpMethod ?? \"GET\")",
        "GET",
        "هر پروژه را با کوچک‌ترین نسخهٔ کامل شروع کن، تست‌های ساده بنویس و بعد قابلیت‌ها را یکی‌یکی اضافه کن. (تمرین «REST API Client» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1820,
        "Weather Application",
        "Weather Application: پروژه‌های عملی Swift مفاهیم زبان، SwiftUI، شبکه، ذخیره‌سازی و سرور را در نمونه‌های واقعی ترکیب می‌کنند.",
        ["Weather Application: پروژه‌های کوچک مانند ماشین‌حساب، مبدل، لیست کار، مدیریت هزینه و JSON parser منطق، state و ورودی/خروجی را آموزش می‌دهند.", "Weather Application: پروژه‌های اپلیکیشنی شامل SwiftUI Dashboard، فروشگاه، چت، اپ آب‌وهوا، نقشه، SQLite/SwiftData، Push Notification و Widget هستند و پروژه‌های سروری API با Vapor می‌سازند.", "این درس بخشی از «48. Swift Practical Projects» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Weather Application\nstruct Weather { let city: String; let temperature: Int }\\nlet weather = Weather(city: \"Tehran\", temperature: 24)\\nprint(\"\\(weather.city): \\(weather.temperature)C\")",
        "Tehran: 24C",
        "هر پروژه را با کوچک‌ترین نسخهٔ کامل شروع کن، تست‌های ساده بنویس و بعد قابلیت‌ها را یکی‌یکی اضافه کن. (تمرین «Weather Application» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1821,
        "Currency Converter",
        "Currency Converter: پروژه‌های عملی Swift مفاهیم زبان، SwiftUI، شبکه، ذخیره‌سازی و سرور را در نمونه‌های واقعی ترکیب می‌کنند.",
        ["Currency Converter: پروژه‌های کوچک مانند ماشین‌حساب، مبدل، لیست کار، مدیریت هزینه و JSON parser منطق، state و ورودی/خروجی را آموزش می‌دهند.", "Currency Converter: پروژه‌های اپلیکیشنی شامل SwiftUI Dashboard، فروشگاه، چت، اپ آب‌وهوا، نقشه، SQLite/SwiftData، Push Notification و Widget هستند و پروژه‌های سروری API با Vapor می‌سازند.", "این درس بخشی از «48. Swift Practical Projects» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Currency Converter\nlet usd = 10.0\\nlet rate = 50_000.0\\nprint(usd * rate)",
        "500000.0",
        "هر پروژه را با کوچک‌ترین نسخهٔ کامل شروع کن، تست‌های ساده بنویس و بعد قابلیت‌ها را یکی‌یکی اضافه کن. (تمرین «Currency Converter» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1822,
        "Image Gallery",
        "Image Gallery: پروژه‌های عملی Swift مفاهیم زبان، SwiftUI، شبکه، ذخیره‌سازی و سرور را در نمونه‌های واقعی ترکیب می‌کنند.",
        ["Image Gallery: پروژه‌های کوچک مانند ماشین‌حساب، مبدل، لیست کار، مدیریت هزینه و JSON parser منطق، state و ورودی/خروجی را آموزش می‌دهند.", "Image Gallery: پروژه‌های اپلیکیشنی شامل SwiftUI Dashboard، فروشگاه، چت، اپ آب‌وهوا، نقشه، SQLite/SwiftData، Push Notification و Widget هستند و پروژه‌های سروری API با Vapor می‌سازند.", "این درس بخشی از «48. Swift Practical Projects» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Image Gallery\nimport SwiftUI\\nstruct Gallery: View {\\n    let images = [\"photo1\", \"photo2\"]\\n    var body: some View { ScrollView(.horizontal) { HStack { ForEach(images, id: \\.self) { Image($0) } } } }\\n}\\nprint(\"Gallery ready\")",
        "Gallery ready",
        "هر پروژه را با کوچک‌ترین نسخهٔ کامل شروع کن، تست‌های ساده بنویس و بعد قابلیت‌ها را یکی‌یکی اضافه کن. (تمرین «Image Gallery» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1823,
        "Audio Player",
        "Audio Player: پروژه‌های عملی Swift مفاهیم زبان، SwiftUI، شبکه، ذخیره‌سازی و سرور را در نمونه‌های واقعی ترکیب می‌کنند.",
        ["Audio Player: پروژه‌های کوچک مانند ماشین‌حساب، مبدل، لیست کار، مدیریت هزینه و JSON parser منطق، state و ورودی/خروجی را آموزش می‌دهند.", "Audio Player: پروژه‌های اپلیکیشنی شامل SwiftUI Dashboard، فروشگاه، چت، اپ آب‌وهوا، نقشه، SQLite/SwiftData، Push Notification و Widget هستند و پروژه‌های سروری API با Vapor می‌سازند.", "این درس بخشی از «48. Swift Practical Projects» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Audio Player\nimport AVFoundation\\nlet player = AVAudioPlayer()\\nprint(type(of: player))",
        "AVAudioPlayer",
        "هر پروژه را با کوچک‌ترین نسخهٔ کامل شروع کن، تست‌های ساده بنویس و بعد قابلیت‌ها را یکی‌یکی اضافه کن. (تمرین «Audio Player» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1824,
        "Video Player",
        "Video Player: پروژه‌های عملی Swift مفاهیم زبان، SwiftUI، شبکه، ذخیره‌سازی و سرور را در نمونه‌های واقعی ترکیب می‌کنند.",
        ["Video Player: پروژه‌های کوچک مانند ماشین‌حساب، مبدل، لیست کار، مدیریت هزینه و JSON parser منطق، state و ورودی/خروجی را آموزش می‌دهند.", "Video Player: پروژه‌های اپلیکیشنی شامل SwiftUI Dashboard، فروشگاه، چت، اپ آب‌وهوا، نقشه، SQLite/SwiftData، Push Notification و Widget هستند و پروژه‌های سروری API با Vapor می‌سازند.", "این درس بخشی از «48. Swift Practical Projects» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Video Player\nimport AVFoundation\\nimport AVKit\\nprint(\"AVPlayer supports video playback\")",
        "AVPlayer supports video playback",
        "هر پروژه را با کوچک‌ترین نسخهٔ کامل شروع کن، تست‌های ساده بنویس و بعد قابلیت‌ها را یکی‌یکی اضافه کن. (تمرین «Video Player» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1825,
        "Location-Based Application",
        "Location-Based Application: پروژه‌های عملی Swift مفاهیم زبان، SwiftUI، شبکه، ذخیره‌سازی و سرور را در نمونه‌های واقعی ترکیب می‌کنند.",
        ["Location-Based Application: پروژه‌های کوچک مانند ماشین‌حساب، مبدل، لیست کار، مدیریت هزینه و JSON parser منطق، state و ورودی/خروجی را آموزش می‌دهند.", "Location-Based Application: پروژه‌های اپلیکیشنی شامل SwiftUI Dashboard، فروشگاه، چت، اپ آب‌وهوا، نقشه، SQLite/SwiftData، Push Notification و Widget هستند و پروژه‌های سروری API با Vapor می‌سازند.", "این درس بخشی از «48. Swift Practical Projects» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Location-Based Application\nimport MapKit\\nlet coordinate = CLLocationCoordinate2D(latitude: 35.6892, longitude: 51.3890)\\nprint(coordinate.latitude, coordinate.longitude)",
        "35.6892 51.389",
        "هر پروژه را با کوچک‌ترین نسخهٔ کامل شروع کن، تست‌های ساده بنویس و بعد قابلیت‌ها را یکی‌یکی اضافه کن. (تمرین «Location-Based Application» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1826,
        "Map Application",
        "Map Application: پروژه‌های عملی Swift مفاهیم زبان، SwiftUI، شبکه، ذخیره‌سازی و سرور را در نمونه‌های واقعی ترکیب می‌کنند.",
        ["Map Application: پروژه‌های کوچک مانند ماشین‌حساب، مبدل، لیست کار، مدیریت هزینه و JSON parser منطق، state و ورودی/خروجی را آموزش می‌دهند.", "Map Application: پروژه‌های اپلیکیشنی شامل SwiftUI Dashboard، فروشگاه، چت، اپ آب‌وهوا، نقشه، SQLite/SwiftData، Push Notification و Widget هستند و پروژه‌های سروری API با Vapor می‌سازند.", "این درس بخشی از «48. Swift Practical Projects» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Map Application\nimport MapKit\\nlet coordinate = CLLocationCoordinate2D(latitude: 35.6892, longitude: 51.3890)\\nprint(coordinate.latitude, coordinate.longitude)",
        "35.6892 51.389",
        "هر پروژه را با کوچک‌ترین نسخهٔ کامل شروع کن، تست‌های ساده بنویس و بعد قابلیت‌ها را یکی‌یکی اضافه کن. (تمرین «Map Application» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1827,
        "SQLite Database Application",
        "SQLite Database Application: پروژه‌های عملی Swift مفاهیم زبان، SwiftUI، شبکه، ذخیره‌سازی و سرور را در نمونه‌های واقعی ترکیب می‌کنند.",
        ["SQLite Database Application: پروژه‌های کوچک مانند ماشین‌حساب، مبدل، لیست کار، مدیریت هزینه و JSON parser منطق، state و ورودی/خروجی را آموزش می‌دهند.", "SQLite Database Application: پروژه‌های اپلیکیشنی شامل SwiftUI Dashboard، فروشگاه، چت، اپ آب‌وهوا، نقشه، SQLite/SwiftData، Push Notification و Widget هستند و پروژه‌های سروری API با Vapor می‌سازند.", "این درس بخشی از «48. Swift Practical Projects» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// SQLite Database Application\nimport SQLite3\\nvar db: OpaquePointer?\\nprint(db == nil ? \"Open a database handle\" : \"open\")",
        "Open a database handle",
        "هر پروژه را با کوچک‌ترین نسخهٔ کامل شروع کن، تست‌های ساده بنویس و بعد قابلیت‌ها را یکی‌یکی اضافه کن. (تمرین «SQLite Database Application» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1828,
        "Core Data Application",
        "Core Data Application: پروژه‌های عملی Swift مفاهیم زبان، SwiftUI، شبکه، ذخیره‌سازی و سرور را در نمونه‌های واقعی ترکیب می‌کنند.",
        ["Core Data Application: پروژه‌های کوچک مانند ماشین‌حساب، مبدل، لیست کار، مدیریت هزینه و JSON parser منطق، state و ورودی/خروجی را آموزش می‌دهند.", "Core Data Application: پروژه‌های اپلیکیشنی شامل SwiftUI Dashboard، فروشگاه، چت، اپ آب‌وهوا، نقشه، SQLite/SwiftData، Push Notification و Widget هستند و پروژه‌های سروری API با Vapor می‌سازند.", "این درس بخشی از «48. Swift Practical Projects» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Core Data Application\nimport CoreData\\nlet container = NSPersistentContainer(name: \"Model\")\\nprint(container.name)",
        "Model",
        "هر پروژه را با کوچک‌ترین نسخهٔ کامل شروع کن، تست‌های ساده بنویس و بعد قابلیت‌ها را یکی‌یکی اضافه کن. (تمرین «Core Data Application» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1829,
        "SwiftData Application",
        "SwiftData Application: پروژه‌های عملی Swift مفاهیم زبان، SwiftUI، شبکه، ذخیره‌سازی و سرور را در نمونه‌های واقعی ترکیب می‌کنند.",
        ["SwiftData Application: پروژه‌های کوچک مانند ماشین‌حساب، مبدل، لیست کار، مدیریت هزینه و JSON parser منطق، state و ورودی/خروجی را آموزش می‌دهند.", "SwiftData Application: پروژه‌های اپلیکیشنی شامل SwiftUI Dashboard، فروشگاه، چت، اپ آب‌وهوا، نقشه، SQLite/SwiftData، Push Notification و Widget هستند و پروژه‌های سروری API با Vapor می‌سازند.", "این درس بخشی از «48. Swift Practical Projects» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// SwiftData Application\nimport SwiftData\\n@Model final class Note { var text: String; init(text: String) { self.text = text } }\\nprint(\"SwiftData Note ready\")",
        "SwiftData Note ready",
        "هر پروژه را با کوچک‌ترین نسخهٔ کامل شروع کن، تست‌های ساده بنویس و بعد قابلیت‌ها را یکی‌یکی اضافه کن. (تمرین «SwiftData Application» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1830,
        "Authentication Application",
        "Authentication Application: پروژه‌های عملی Swift مفاهیم زبان، SwiftUI، شبکه، ذخیره‌سازی و سرور را در نمونه‌های واقعی ترکیب می‌کنند.",
        ["Authentication Application: پروژه‌های کوچک مانند ماشین‌حساب، مبدل، لیست کار، مدیریت هزینه و JSON parser منطق، state و ورودی/خروجی را آموزش می‌دهند.", "Authentication Application: پروژه‌های اپلیکیشنی شامل SwiftUI Dashboard، فروشگاه، چت، اپ آب‌وهوا، نقشه، SQLite/SwiftData، Push Notification و Widget هستند و پروژه‌های سروری API با Vapor می‌سازند.", "این درس بخشی از «48. Swift Practical Projects» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Authentication Application\nimport LocalAuthentication\\nlet context = LAContext()\\nprint(context.canEvaluatePolicy(.deviceOwnerAuthenticationWithBiometrics, error: nil))",
        "false",
        "هر پروژه را با کوچک‌ترین نسخهٔ کامل شروع کن، تست‌های ساده بنویس و بعد قابلیت‌ها را یکی‌یکی اضافه کن. (تمرین «Authentication Application» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1831,
        "Push Notification Demo",
        "Push Notification Demo: پروژه‌های عملی Swift مفاهیم زبان، SwiftUI، شبکه، ذخیره‌سازی و سرور را در نمونه‌های واقعی ترکیب می‌کنند.",
        ["Push Notification Demo: پروژه‌های کوچک مانند ماشین‌حساب، مبدل، لیست کار، مدیریت هزینه و JSON parser منطق، state و ورودی/خروجی را آموزش می‌دهند.", "Push Notification Demo: پروژه‌های اپلیکیشنی شامل SwiftUI Dashboard، فروشگاه، چت، اپ آب‌وهوا، نقشه، SQLite/SwiftData، Push Notification و Widget هستند و پروژه‌های سروری API با Vapor می‌سازند.", "این درس بخشی از «48. Swift Practical Projects» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Push Notification Demo\nimport UserNotifications\\nlet request = UNNotificationRequest(identifier: \"demo\", content: UNMutableNotificationContent(), trigger: nil)\\nprint(request.identifier)",
        "demo",
        "هر پروژه را با کوچک‌ترین نسخهٔ کامل شروع کن، تست‌های ساده بنویس و بعد قابلیت‌ها را یکی‌یکی اضافه کن. (تمرین «Push Notification Demo» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1832,
        "Widget Application",
        "Widget Application: پروژه‌های عملی Swift مفاهیم زبان، SwiftUI، شبکه، ذخیره‌سازی و سرور را در نمونه‌های واقعی ترکیب می‌کنند.",
        ["Widget Application: پروژه‌های کوچک مانند ماشین‌حساب، مبدل، لیست کار، مدیریت هزینه و JSON parser منطق، state و ورودی/خروجی را آموزش می‌دهند.", "Widget Application: پروژه‌های اپلیکیشنی شامل SwiftUI Dashboard، فروشگاه، چت، اپ آب‌وهوا، نقشه، SQLite/SwiftData، Push Notification و Widget هستند و پروژه‌های سروری API با Vapor می‌سازند.", "این درس بخشی از «48. Swift Practical Projects» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Widget Application\nimport WidgetKit\\nprint(\"WidgetKit timeline provider powers widgets\")",
        "WidgetKit timeline provider powers widgets",
        "هر پروژه را با کوچک‌ترین نسخهٔ کامل شروع کن، تست‌های ساده بنویس و بعد قابلیت‌ها را یکی‌یکی اضافه کن. (تمرین «Widget Application» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1833,
        "SwiftUI Dashboard",
        "SwiftUI Dashboard: پروژه‌های عملی Swift مفاهیم زبان، SwiftUI، شبکه، ذخیره‌سازی و سرور را در نمونه‌های واقعی ترکیب می‌کنند.",
        ["SwiftUI Dashboard: پروژه‌های کوچک مانند ماشین‌حساب، مبدل، لیست کار، مدیریت هزینه و JSON parser منطق، state و ورودی/خروجی را آموزش می‌دهند.", "SwiftUI Dashboard: پروژه‌های اپلیکیشنی شامل SwiftUI Dashboard، فروشگاه، چت، اپ آب‌وهوا، نقشه، SQLite/SwiftData، Push Notification و Widget هستند و پروژه‌های سروری API با Vapor می‌سازند.", "این درس بخشی از «48. Swift Practical Projects» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// SwiftUI Dashboard\nimport SwiftUI\\nstruct Dashboard: View {\\n    var body: some View { LazyVGrid(columns: [GridItem(.adaptive(minimum: 100))]) { ForEach(0..<4, id: \\.self) { Text(\"Card \\($0)\") } } }\\n}\\nprint(\"Dashboard ready\")",
        "Dashboard ready",
        "هر پروژه را با کوچک‌ترین نسخهٔ کامل شروع کن، تست‌های ساده بنویس و بعد قابلیت‌ها را یکی‌یکی اضافه کن. (تمرین «SwiftUI Dashboard» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1834,
        "SwiftUI Shopping Application",
        "SwiftUI Shopping Application: پروژه‌های عملی Swift مفاهیم زبان، SwiftUI، شبکه، ذخیره‌سازی و سرور را در نمونه‌های واقعی ترکیب می‌کنند.",
        ["SwiftUI Shopping Application: پروژه‌های کوچک مانند ماشین‌حساب، مبدل، لیست کار، مدیریت هزینه و JSON parser منطق، state و ورودی/خروجی را آموزش می‌دهند.", "SwiftUI Shopping Application: پروژه‌های اپلیکیشنی شامل SwiftUI Dashboard، فروشگاه، چت، اپ آب‌وهوا، نقشه، SQLite/SwiftData، Push Notification و Widget هستند و پروژه‌های سروری API با Vapor می‌سازند.", "این درس بخشی از «48. Swift Practical Projects» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// SwiftUI Shopping Application\nimport SwiftUI\\nstruct Product: Identifiable { let id = UUID(); let name: String; let price: Double }\\nstruct ShopView: View {\\n    let products = [Product(name: \"Book\", price: 20)]\\n    var body: some View { List(products) { Text(\"\\($0.name): $\\($0.price)\") } }\\n}\\nprint(\"Shop ready\")",
        "Shop ready",
        "هر پروژه را با کوچک‌ترین نسخهٔ کامل شروع کن، تست‌های ساده بنویس و بعد قابلیت‌ها را یکی‌یکی اضافه کن. (تمرین «SwiftUI Shopping Application» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1835,
        "SwiftUI Chat Application",
        "SwiftUI Chat Application: پروژه‌های عملی Swift مفاهیم زبان، SwiftUI، شبکه، ذخیره‌سازی و سرور را در نمونه‌های واقعی ترکیب می‌کنند.",
        ["SwiftUI Chat Application: پروژه‌های کوچک مانند ماشین‌حساب، مبدل، لیست کار، مدیریت هزینه و JSON parser منطق، state و ورودی/خروجی را آموزش می‌دهند.", "SwiftUI Chat Application: پروژه‌های اپلیکیشنی شامل SwiftUI Dashboard، فروشگاه، چت، اپ آب‌وهوا، نقشه، SQLite/SwiftData، Push Notification و Widget هستند و پروژه‌های سروری API با Vapor می‌سازند.", "این درس بخشی از «48. Swift Practical Projects» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// SwiftUI Chat Application\nimport SwiftUI\\nstruct Message: Identifiable { let id = UUID(); let text: String; let isMine: Bool }\\nstruct ChatView: View {\\n    let messages = [Message(text: \"Hi\", isMine: true)]\\n    var body: some View { List(messages) { Text($0.text) } }\\n}\\nprint(\"Chat ready\")",
        "Chat ready",
        "هر پروژه را با کوچک‌ترین نسخهٔ کامل شروع کن، تست‌های ساده بنویس و بعد قابلیت‌ها را یکی‌یکی اضافه کن. (تمرین «SwiftUI Chat Application» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1836,
        "SwiftUI Social Application",
        "SwiftUI Social Application: پروژه‌های عملی Swift مفاهیم زبان، SwiftUI، شبکه، ذخیره‌سازی و سرور را در نمونه‌های واقعی ترکیب می‌کنند.",
        ["SwiftUI Social Application: پروژه‌های کوچک مانند ماشین‌حساب، مبدل، لیست کار، مدیریت هزینه و JSON parser منطق، state و ورودی/خروجی را آموزش می‌دهند.", "SwiftUI Social Application: پروژه‌های اپلیکیشنی شامل SwiftUI Dashboard، فروشگاه، چت، اپ آب‌وهوا، نقشه، SQLite/SwiftData، Push Notification و Widget هستند و پروژه‌های سروری API با Vapor می‌سازند.", "این درس بخشی از «48. Swift Practical Projects» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// SwiftUI Social Application\nimport SwiftUI\\nstruct Post: Identifiable { let id = UUID(); let author: String; let likes: Int }\\nlet post = Post(author: \"Ali\", likes: 10)\\nprint(post.author, post.likes)",
        "Ali 10",
        "هر پروژه را با کوچک‌ترین نسخهٔ کامل شروع کن، تست‌های ساده بنویس و بعد قابلیت‌ها را یکی‌یکی اضافه کن. (تمرین «SwiftUI Social Application» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1837,
        "Server-Side Swift API",
        "Server-Side Swift API: پروژه‌های عملی Swift مفاهیم زبان، SwiftUI، شبکه، ذخیره‌سازی و سرور را در نمونه‌های واقعی ترکیب می‌کنند.",
        ["Server-Side Swift API: پروژه‌های کوچک مانند ماشین‌حساب، مبدل، لیست کار، مدیریت هزینه و JSON parser منطق، state و ورودی/خروجی را آموزش می‌دهند.", "Server-Side Swift API: پروژه‌های اپلیکیشنی شامل SwiftUI Dashboard، فروشگاه، چت، اپ آب‌وهوا، نقشه، SQLite/SwiftData، Push Notification و Widget هستند و پروژه‌های سروری API با Vapor می‌سازند.", "این درس بخشی از «48. Swift Practical Projects» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Server-Side Swift API\nlet route = \"GET /api/items\"\\nprint(route)",
        "GET /api/items",
        "هر پروژه را با کوچک‌ترین نسخهٔ کامل شروع کن، تست‌های ساده بنویس و بعد قابلیت‌ها را یکی‌یکی اضافه کن. (تمرین «Server-Side Swift API» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1838,
        "Vapor REST API",
        "Vapor REST API: پروژه‌های عملی Swift مفاهیم زبان، SwiftUI، شبکه، ذخیره‌سازی و سرور را در نمونه‌های واقعی ترکیب می‌کنند.",
        ["Vapor REST API: پروژه‌های کوچک مانند ماشین‌حساب، مبدل، لیست کار، مدیریت هزینه و JSON parser منطق، state و ورودی/خروجی را آموزش می‌دهند.", "Vapor REST API: پروژه‌های اپلیکیشنی شامل SwiftUI Dashboard، فروشگاه، چت، اپ آب‌وهوا، نقشه، SQLite/SwiftData، Push Notification و Widget هستند و پروژه‌های سروری API با Vapor می‌سازند.", "این درس بخشی از «48. Swift Practical Projects» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Vapor REST API\nlet vapor = \"Vapor defines routes with app.get/post\"\\nprint(vapor.contains(\"Vapor\"))",
        "true",
        "هر پروژه را با کوچک‌ترین نسخهٔ کامل شروع کن، تست‌های ساده بنویس و بعد قابلیت‌ها را یکی‌یکی اضافه کن. (تمرین «Vapor REST API» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1839,
        "Swift Package Library",
        "Swift Package Library: پروژه‌های عملی Swift مفاهیم زبان، SwiftUI، شبکه، ذخیره‌سازی و سرور را در نمونه‌های واقعی ترکیب می‌کنند.",
        ["Swift Package Library: پروژه‌های کوچک مانند ماشین‌حساب، مبدل، لیست کار، مدیریت هزینه و JSON parser منطق، state و ورودی/خروجی را آموزش می‌دهند.", "Swift Package Library: پروژه‌های اپلیکیشنی شامل SwiftUI Dashboard، فروشگاه، چت، اپ آب‌وهوا، نقشه، SQLite/SwiftData، Push Notification و Widget هستند و پروژه‌های سروری API با Vapor می‌سازند.", "این درس بخشی از «48. Swift Practical Projects» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Swift Package Library\nlet library = [\"Sources/MyLib\", \"Tests/MyLibTests\"]\\nprint(library.count)",
        "2",
        "هر پروژه را با کوچک‌ترین نسخهٔ کامل شروع کن، تست‌های ساده بنویس و بعد قابلیت‌ها را یکی‌یکی اضافه کن. (تمرین «Swift Package Library» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1840,
        "Multiplatform Swift Application",
        "Multiplatform Swift Application: پروژه‌های عملی Swift مفاهیم زبان، SwiftUI، شبکه، ذخیره‌سازی و سرور را در نمونه‌های واقعی ترکیب می‌کنند.",
        ["Multiplatform Swift Application: پروژه‌های کوچک مانند ماشین‌حساب، مبدل، لیست کار، مدیریت هزینه و JSON parser منطق، state و ورودی/خروجی را آموزش می‌دهند.", "Multiplatform Swift Application: پروژه‌های اپلیکیشنی شامل SwiftUI Dashboard، فروشگاه، چت، اپ آب‌وهوا، نقشه، SQLite/SwiftData، Push Notification و Widget هستند و پروژه‌های سروری API با Vapor می‌سازند.", "این درس بخشی از «48. Swift Practical Projects» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Multiplatform Swift Application\nlet targets = [\"iOS\", \"macOS\", \"watchOS\"]\\nprint(targets.joined(separator: \" / \"))",
        "iOS / macOS / watchOS",
        "هر پروژه را با کوچک‌ترین نسخهٔ کامل شروع کن، تست‌های ساده بنویس و بعد قابلیت‌ها را یکی‌یکی اضافه کن. (تمرین «Multiplatform Swift Application» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
