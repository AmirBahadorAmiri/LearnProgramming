(function () {
    const add = swiftGroup("21. Swift Optionals");

    add(685,
        "Swift Optionals",
        "Swift Optionals: Optional در Swift نبود مقدار را با nil مدل می‌کند و programmer را مجبور به مدیریت صریح حالت‌های خالی می‌کند.",
        ["Swift Optionals: Optional با ? یا Optional<T> اعلام می‌شود و باید با if let، guard let، optional chaining یا ?? باز شود.", "Swift Optionals: map و flatMap روی Optionalها زنجیرهٔ تبدیل را بدون unwrap دستی ممکن می‌کنند و IUO برای مقادیر دیرتر مقداردهی‌شده به کار می‌رود.", "این درس بخشی از «21. Swift Optionals» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Swift Optionals\nvar name: String? = nil\nname = \"Ali\"\nprint(name ?? \"unknown\")",
        "Ali",
        "از forced unwrap با ! جز در موارد قطعی پرهیز کن و به جای آن از if let، guard let یا ?? استفاده کن. (تمرین «Swift Optionals» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(686,
        "What is an Optional?",
        "What is an Optional?: Optional در Swift نبود مقدار را با nil مدل می‌کند و programmer را مجبور به مدیریت صریح حالت‌های خالی می‌کند.",
        ["What is an Optional?: Optional با ? یا Optional<T> اعلام می‌شود و باید با if let، guard let، optional chaining یا ?? باز شود.", "What is an Optional?: map و flatMap روی Optionalها زنجیرهٔ تبدیل را بدون unwrap دستی ممکن می‌کنند و IUO برای مقادیر دیرتر مقداردهی‌شده به کار می‌رود.", "این درس بخشی از «21. Swift Optionals» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// What is an Optional?\nvar name: String? = nil\nname = \"Ali\"\nprint(name ?? \"unknown\")",
        "Ali",
        "از forced unwrap با ! جز در موارد قطعی پرهیز کن و به جای آن از if let، guard let یا ?? استفاده کن. (تمرین «What is an Optional?» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(687,
        "Optional Types",
        "Optional Types: Optional در Swift نبود مقدار را با nil مدل می‌کند و programmer را مجبور به مدیریت صریح حالت‌های خالی می‌کند.",
        ["Optional Types: Optional با ? یا Optional<T> اعلام می‌شود و باید با if let، guard let، optional chaining یا ?? باز شود.", "Optional Types: map و flatMap روی Optionalها زنجیرهٔ تبدیل را بدون unwrap دستی ممکن می‌کنند و IUO برای مقادیر دیرتر مقداردهی‌شده به کار می‌رود.", "این درس بخشی از «21. Swift Optionals» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Optional Types\nvar name: String? = nil\nname = \"Ali\"\nprint(name ?? \"unknown\")",
        "Ali",
        "از forced unwrap با ! جز در موارد قطعی پرهیز کن و به جای آن از if let، guard let یا ?? استفاده کن. (تمرین «Optional Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(688,
        "Optional Declaration",
        "Optional Declaration: Optional در Swift نبود مقدار را با nil مدل می‌کند و programmer را مجبور به مدیریت صریح حالت‌های خالی می‌کند.",
        ["Optional Declaration: Optional با ? یا Optional<T> اعلام می‌شود و باید با if let، guard let، optional chaining یا ?? باز شود.", "Optional Declaration: map و flatMap روی Optionalها زنجیرهٔ تبدیل را بدون unwrap دستی ممکن می‌کنند و IUO برای مقادیر دیرتر مقداردهی‌شده به کار می‌رود.", "این درس بخشی از «21. Swift Optionals» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Optional Declaration\nvar name: String? = nil\nname = \"Ali\"\nprint(name ?? \"unknown\")",
        "Ali",
        "از forced unwrap با ! جز در موارد قطعی پرهیز کن و به جای آن از if let، guard let یا ?? استفاده کن. (تمرین «Optional Declaration» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(689,
        "Optional Initialization",
        "Optional Initialization: Optional در Swift نبود مقدار را با nil مدل می‌کند و programmer را مجبور به مدیریت صریح حالت‌های خالی می‌کند.",
        ["Optional Initialization: Optional با ? یا Optional<T> اعلام می‌شود و باید با if let، guard let، optional chaining یا ?? باز شود.", "Optional Initialization: map و flatMap روی Optionalها زنجیرهٔ تبدیل را بدون unwrap دستی ممکن می‌کنند و IUO برای مقادیر دیرتر مقداردهی‌شده به کار می‌رود.", "این درس بخشی از «21. Swift Optionals» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Optional Initialization\nvar name: String? = nil\nname = \"Ali\"\nprint(name ?? \"unknown\")",
        "Ali",
        "از forced unwrap با ! جز در موارد قطعی پرهیز کن و به جای آن از if let، guard let یا ?? استفاده کن. (تمرین «Optional Initialization» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(690,
        "nil Value",
        "nil Value: Optional در Swift نبود مقدار را با nil مدل می‌کند و programmer را مجبور به مدیریت صریح حالت‌های خالی می‌کند.",
        ["nil Value: Optional با ? یا Optional<T> اعلام می‌شود و باید با if let، guard let، optional chaining یا ?? باز شود.", "nil Value: map و flatMap روی Optionalها زنجیرهٔ تبدیل را بدون unwrap دستی ممکن می‌کنند و IUO برای مقادیر دیرتر مقداردهی‌شده به کار می‌رود.", "این درس بخشی از «21. Swift Optionals» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// nil Value\nvar name: String? = nil\nname = \"Ali\"\nprint(name ?? \"unknown\")",
        "Ali",
        "از forced unwrap با ! جز در موارد قطعی پرهیز کن و به جای آن از if let، guard let یا ?? استفاده کن. (تمرین «nil Value» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(691,
        "Optional Binding",
        "Optional Binding: Optional در Swift نبود مقدار را با nil مدل می‌کند و programmer را مجبور به مدیریت صریح حالت‌های خالی می‌کند.",
        ["Optional Binding: Optional با ? یا Optional<T> اعلام می‌شود و باید با if let، guard let، optional chaining یا ?? باز شود.", "Optional Binding: map و flatMap روی Optionalها زنجیرهٔ تبدیل را بدون unwrap دستی ممکن می‌کنند و IUO برای مقادیر دیرتر مقداردهی‌شده به کار می‌رود.", "این درس بخشی از «21. Swift Optionals» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Optional Binding\nlet value: Int? = 10\nif let value = value {\n    print(\"value:\", value)\n}",
        "value: 10",
        "از forced unwrap با ! جز در موارد قطعی پرهیز کن و به جای آن از if let، guard let یا ?? استفاده کن. (تمرین «Optional Binding» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(692,
        "if let",
        "if let: Optional در Swift نبود مقدار را با nil مدل می‌کند و programmer را مجبور به مدیریت صریح حالت‌های خالی می‌کند.",
        ["if let: Optional با ? یا Optional<T> اعلام می‌شود و باید با if let، guard let، optional chaining یا ?? باز شود.", "if let: map و flatMap روی Optionalها زنجیرهٔ تبدیل را بدون unwrap دستی ممکن می‌کنند و IUO برای مقادیر دیرتر مقداردهی‌شده به کار می‌رود.", "این درس بخشی از «21. Swift Optionals» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// if let\nlet value: Int? = 10\nif let value = value {\n    print(\"value:\", value)\n}",
        "value: 10",
        "از forced unwrap با ! جز در موارد قطعی پرهیز کن و به جای آن از if let، guard let یا ?? استفاده کن. (تمرین «if let» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(693,
        "if var",
        "if var: Optional در Swift نبود مقدار را با nil مدل می‌کند و programmer را مجبور به مدیریت صریح حالت‌های خالی می‌کند.",
        ["if var: Optional با ? یا Optional<T> اعلام می‌شود و باید با if let، guard let، optional chaining یا ?? باز شود.", "if var: map و flatMap روی Optionalها زنجیرهٔ تبدیل را بدون unwrap دستی ممکن می‌کنند و IUO برای مقادیر دیرتر مقداردهی‌شده به کار می‌رود.", "این درس بخشی از «21. Swift Optionals» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// if var\nlet stored: Int? = 1\nif var stored = stored {\n    stored += 1\n    print(stored)\n}",
        "2",
        "از forced unwrap با ! جز در موارد قطعی پرهیز کن و به جای آن از if let، guard let یا ?? استفاده کن. (تمرین «if var» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(694,
        "guard let",
        "guard let: Optional در Swift نبود مقدار را با nil مدل می‌کند و programmer را مجبور به مدیریت صریح حالت‌های خالی می‌کند.",
        ["guard let: Optional با ? یا Optional<T> اعلام می‌شود و باید با if let، guard let، optional chaining یا ?? باز شود.", "guard let: map و flatMap روی Optionalها زنجیرهٔ تبدیل را بدون unwrap دستی ممکن می‌کنند و IUO برای مقادیر دیرتر مقداردهی‌شده به کار می‌رود.", "این درس بخشی از «21. Swift Optionals» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// guard let\nfunc read(_ value: String?) {\n    guard let value = value else {\n        print(\"missing\")\n        return\n    }\n    print(value)\n}\nread(\"Swift\")",
        "Swift",
        "از forced unwrap با ! جز در موارد قطعی پرهیز کن و به جای آن از if let، guard let یا ?? استفاده کن. (تمرین «guard let» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(695,
        "Forced Unwrapping",
        "Forced Unwrapping: Optional در Swift نبود مقدار را با nil مدل می‌کند و programmer را مجبور به مدیریت صریح حالت‌های خالی می‌کند.",
        ["Forced Unwrapping: Optional با ? یا Optional<T> اعلام می‌شود و باید با if let، guard let، optional chaining یا ?? باز شود.", "Forced Unwrapping: map و flatMap روی Optionalها زنجیرهٔ تبدیل را بدون unwrap دستی ممکن می‌کنند و IUO برای مقادیر دیرتر مقداردهی‌شده به کار می‌رود.", "این درس بخشی از «21. Swift Optionals» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Forced Unwrapping\nlet value: Int? = 42\nprint(value!)",
        "42",
        "از forced unwrap با ! جز در موارد قطعی پرهیز کن و به جای آن از if let، guard let یا ?? استفاده کن. (تمرین «Forced Unwrapping» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(696,
        "Optional Chaining",
        "Optional Chaining: Optional در Swift نبود مقدار را با nil مدل می‌کند و programmer را مجبور به مدیریت صریح حالت‌های خالی می‌کند.",
        ["Optional Chaining: Optional با ? یا Optional<T> اعلام می‌شود و باید با if let، guard let، optional chaining یا ?? باز شود.", "Optional Chaining: map و flatMap روی Optionalها زنجیرهٔ تبدیل را بدون unwrap دستی ممکن می‌کنند و IUO برای مقادیر دیرتر مقداردهی‌شده به کار می‌رود.", "این درس بخشی از «21. Swift Optionals» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Optional Chaining\nstruct Address { let city: String }\nstruct Person { let address: Address? }\nlet person = Person(address: Address(city: \"Tehran\"))\nprint(person.address?.city ?? \"unknown\")",
        "Tehran",
        "از forced unwrap با ! جز در موارد قطعی پرهیز کن و به جای آن از if let، guard let یا ?? استفاده کن. (تمرین «Optional Chaining» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(697,
        "Optional Chaining Properties",
        "Optional Chaining Properties: Optional در Swift نبود مقدار را با nil مدل می‌کند و programmer را مجبور به مدیریت صریح حالت‌های خالی می‌کند.",
        ["Optional Chaining Properties: Optional با ? یا Optional<T> اعلام می‌شود و باید با if let، guard let، optional chaining یا ?? باز شود.", "Optional Chaining Properties: map و flatMap روی Optionalها زنجیرهٔ تبدیل را بدون unwrap دستی ممکن می‌کنند و IUO برای مقادیر دیرتر مقداردهی‌شده به کار می‌رود.", "این درس بخشی از «21. Swift Optionals» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Optional Chaining Properties\nstruct Address { let city: String }\nstruct Person { let address: Address? }\nlet person = Person(address: Address(city: \"Tehran\"))\nprint(person.address?.city ?? \"unknown\")",
        "Tehran",
        "از forced unwrap با ! جز در موارد قطعی پرهیز کن و به جای آن از if let، guard let یا ?? استفاده کن. (تمرین «Optional Chaining Properties» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(698,
        "Optional Chaining Methods",
        "Optional Chaining Methods: Optional در Swift نبود مقدار را با nil مدل می‌کند و programmer را مجبور به مدیریت صریح حالت‌های خالی می‌کند.",
        ["Optional Chaining Methods: Optional با ? یا Optional<T> اعلام می‌شود و باید با if let، guard let، optional chaining یا ?? باز شود.", "Optional Chaining Methods: map و flatMap روی Optionalها زنجیرهٔ تبدیل را بدون unwrap دستی ممکن می‌کنند و IUO برای مقادیر دیرتر مقداردهی‌شده به کار می‌رود.", "این درس بخشی از «21. Swift Optionals» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Optional Chaining Methods\nstruct Counter {\n    var value = 2\n    func doubled() -> Int { value * 2 }\n}\nlet counter: Counter? = Counter()\nprint(counter?.doubled() ?? 0)",
        "4",
        "از forced unwrap با ! جز در موارد قطعی پرهیز کن و به جای آن از if let، guard let یا ?? استفاده کن. (تمرین «Optional Chaining Methods» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(699,
        "Optional Chaining Subscripts",
        "Optional Chaining Subscripts: Optional در Swift نبود مقدار را با nil مدل می‌کند و programmer را مجبور به مدیریت صریح حالت‌های خالی می‌کند.",
        ["Optional Chaining Subscripts: Optional با ? یا Optional<T> اعلام می‌شود و باید با if let، guard let، optional chaining یا ?? باز شود.", "Optional Chaining Subscripts: map و flatMap روی Optionalها زنجیرهٔ تبدیل را بدون unwrap دستی ممکن می‌کنند و IUO برای مقادیر دیرتر مقداردهی‌شده به کار می‌رود.", "این درس بخشی از «21. Swift Optionals» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Optional Chaining Subscripts\nlet data: [String: [Int]]? = [\"a\": [1, 2]]\nprint(data?[\"a\"]?[0] ?? 0)",
        "1",
        "از forced unwrap با ! جز در موارد قطعی پرهیز کن و به جای آن از if let، guard let یا ?? استفاده کن. (تمرین «Optional Chaining Subscripts» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(700,
        "Nil-Coalescing Operator",
        "Nil-Coalescing Operator: Optional در Swift نبود مقدار را با nil مدل می‌کند و programmer را مجبور به مدیریت صریح حالت‌های خالی می‌کند.",
        ["Nil-Coalescing Operator: Optional با ? یا Optional<T> اعلام می‌شود و باید با if let، guard let، optional chaining یا ?? باز شود.", "Nil-Coalescing Operator: map و flatMap روی Optionalها زنجیرهٔ تبدیل را بدون unwrap دستی ممکن می‌کنند و IUO برای مقادیر دیرتر مقداردهی‌شده به کار می‌رود.", "این درس بخشی از «21. Swift Optionals» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Nil-Coalescing Operator\nlet provided: Int? = nil\nprint(provided ?? 7)",
        "7",
        "از forced unwrap با ! جز در موارد قطعی پرهیز کن و به جای آن از if let، guard let یا ?? استفاده کن. (تمرین «Nil-Coalescing Operator» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(701,
        "Optional Defaults",
        "Optional Defaults: Optional در Swift نبود مقدار را با nil مدل می‌کند و programmer را مجبور به مدیریت صریح حالت‌های خالی می‌کند.",
        ["Optional Defaults: Optional با ? یا Optional<T> اعلام می‌شود و باید با if let، guard let، optional chaining یا ?? باز شود.", "Optional Defaults: map و flatMap روی Optionalها زنجیرهٔ تبدیل را بدون unwrap دستی ممکن می‌کنند و IUO برای مقادیر دیرتر مقداردهی‌شده به کار می‌رود.", "این درس بخشی از «21. Swift Optionals» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Optional Defaults\nlet provided: Int? = nil\nprint(provided ?? 7)",
        "7",
        "از forced unwrap با ! جز در موارد قطعی پرهیز کن و به جای آن از if let، guard let یا ?? استفاده کن. (تمرین «Optional Defaults» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(702,
        "Optional Mapping",
        "Optional Mapping: Optional در Swift نبود مقدار را با nil مدل می‌کند و programmer را مجبور به مدیریت صریح حالت‌های خالی می‌کند.",
        ["Optional Mapping: Optional با ? یا Optional<T> اعلام می‌شود و باید با if let، guard let، optional chaining یا ?? باز شود.", "Optional Mapping: map و flatMap روی Optionalها زنجیرهٔ تبدیل را بدون unwrap دستی ممکن می‌کنند و IUO برای مقادیر دیرتر مقداردهی‌شده به کار می‌رود.", "این درس بخشی از «21. Swift Optionals» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Optional Mapping\nlet value: Int? = 3\nprint(value.map { $0 * 4 } ?? 0)",
        "12",
        "از forced unwrap با ! جز در موارد قطعی پرهیز کن و به جای آن از if let، guard let یا ?? استفاده کن. (تمرین «Optional Mapping» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(703,
        "Optional Flat Mapping",
        "Optional Flat Mapping: Optional در Swift نبود مقدار را با nil مدل می‌کند و programmer را مجبور به مدیریت صریح حالت‌های خالی می‌کند.",
        ["Optional Flat Mapping: Optional با ? یا Optional<T> اعلام می‌شود و باید با if let، guard let، optional chaining یا ?? باز شود.", "Optional Flat Mapping: map و flatMap روی Optionalها زنجیرهٔ تبدیل را بدون unwrap دستی ممکن می‌کنند و IUO برای مقادیر دیرتر مقداردهی‌شده به کار می‌رود.", "این درس بخشی از «21. Swift Optionals» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Optional Flat Mapping\nlet value: Int? = 3\nlet result = value.flatMap { Optional($0 + 1) }\nprint(result ?? 0)",
        "4",
        "از forced unwrap با ! جز در موارد قطعی پرهیز کن و به جای آن از if let، guard let یا ?? استفاده کن. (تمرین «Optional Flat Mapping» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(704,
        "map()",
        "map(): Optional در Swift نبود مقدار را با nil مدل می‌کند و programmer را مجبور به مدیریت صریح حالت‌های خالی می‌کند.",
        ["map(): Optional با ? یا Optional<T> اعلام می‌شود و باید با if let، guard let، optional chaining یا ?? باز شود.", "map(): map و flatMap روی Optionalها زنجیرهٔ تبدیل را بدون unwrap دستی ممکن می‌کنند و IUO برای مقادیر دیرتر مقداردهی‌شده به کار می‌رود.", "این درس بخشی از «21. Swift Optionals» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// map()\nlet value: Int? = 3\nprint(value.map { $0 * 4 } ?? 0)",
        "12",
        "از forced unwrap با ! جز در موارد قطعی پرهیز کن و به جای آن از if let، guard let یا ?? استفاده کن. (تمرین «map()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(705,
        "flatMap()",
        "flatMap(): Optional در Swift نبود مقدار را با nil مدل می‌کند و programmer را مجبور به مدیریت صریح حالت‌های خالی می‌کند.",
        ["flatMap(): Optional با ? یا Optional<T> اعلام می‌شود و باید با if let، guard let، optional chaining یا ?? باز شود.", "flatMap(): map و flatMap روی Optionalها زنجیرهٔ تبدیل را بدون unwrap دستی ممکن می‌کنند و IUO برای مقادیر دیرتر مقداردهی‌شده به کار می‌رود.", "این درس بخشی از «21. Swift Optionals» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// flatMap()\nlet value: Int? = 3\nlet result = value.flatMap { Optional($0 + 1) }\nprint(result ?? 0)",
        "4",
        "از forced unwrap با ! جز در موارد قطعی پرهیز کن و به جای آن از if let، guard let یا ?? استفاده کن. (تمرین «flatMap()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(706,
        "Optional Type Casting",
        "Optional Type Casting: Optional در Swift نبود مقدار را با nil مدل می‌کند و programmer را مجبور به مدیریت صریح حالت‌های خالی می‌کند.",
        ["Optional Type Casting: Optional با ? یا Optional<T> اعلام می‌شود و باید با if let، guard let، optional chaining یا ?? باز شود.", "Optional Type Casting: map و flatMap روی Optionalها زنجیرهٔ تبدیل را بدون unwrap دستی ممکن می‌کنند و IUO برای مقادیر دیرتر مقداردهی‌شده به کار می‌رود.", "این درس بخشی از «21. Swift Optionals» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Optional Type Casting\nlet value: Any = \"text\"\nprint((value as? String) ?? \"none\")\nfunc find(_ key: String) -> Int? { key == \"a\" ? 1 : nil }\nprint(find(\"a\") ?? 0)",
        "text\n1",
        "از forced unwrap با ! جز در موارد قطعی پرهیز کن و به جای آن از if let، guard let یا ?? استفاده کن. (تمرین «Optional Type Casting» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(707,
        "Optional Return Values",
        "Optional Return Values: Optional در Swift نبود مقدار را با nil مدل می‌کند و programmer را مجبور به مدیریت صریح حالت‌های خالی می‌کند.",
        ["Optional Return Values: Optional با ? یا Optional<T> اعلام می‌شود و باید با if let، guard let، optional chaining یا ?? باز شود.", "Optional Return Values: map و flatMap روی Optionalها زنجیرهٔ تبدیل را بدون unwrap دستی ممکن می‌کنند و IUO برای مقادیر دیرتر مقداردهی‌شده به کار می‌رود.", "این درس بخشی از «21. Swift Optionals» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Optional Return Values\nlet value: Any = \"text\"\nprint((value as? String) ?? \"none\")\nfunc find(_ key: String) -> Int? { key == \"a\" ? 1 : nil }\nprint(find(\"a\") ?? 0)",
        "text\n1",
        "از forced unwrap با ! جز در موارد قطعی پرهیز کن و به جای آن از if let، guard let یا ?? استفاده کن. (تمرین «Optional Return Values» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(708,
        "Implicitly Unwrapped Optionals",
        "Implicitly Unwrapped Optionals: Optional در Swift نبود مقدار را با nil مدل می‌کند و programmer را مجبور به مدیریت صریح حالت‌های خالی می‌کند.",
        ["Implicitly Unwrapped Optionals: Optional با ? یا Optional<T> اعلام می‌شود و باید با if let، guard let، optional chaining یا ?? باز شود.", "Implicitly Unwrapped Optionals: map و flatMap روی Optionalها زنجیرهٔ تبدیل را بدون unwrap دستی ممکن می‌کنند و IUO برای مقادیر دیرتر مقداردهی‌شده به کار می‌رود.", "این درس بخشی از «21. Swift Optionals» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Implicitly Unwrapped Optionals\nvar label: String! = \"ready\"\nprint(label)",
        "ready",
        "از forced unwrap با ! جز در موارد قطعی پرهیز کن و به جای آن از if let، guard let یا ?? استفاده کن. (تمرین «Implicitly Unwrapped Optionals» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(709,
        "IUO",
        "IUO: Optional در Swift نبود مقدار را با nil مدل می‌کند و programmer را مجبور به مدیریت صریح حالت‌های خالی می‌کند.",
        ["IUO: Optional با ? یا Optional<T> اعلام می‌شود و باید با if let، guard let، optional chaining یا ?? باز شود.", "IUO: map و flatMap روی Optionalها زنجیرهٔ تبدیل را بدون unwrap دستی ممکن می‌کنند و IUO برای مقادیر دیرتر مقداردهی‌شده به کار می‌رود.", "این درس بخشی از «21. Swift Optionals» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// IUO\nvar label: String! = \"ready\"\nprint(label)",
        "ready",
        "از forced unwrap با ! جز در موارد قطعی پرهیز کن و به جای آن از if let، guard let یا ?? استفاده کن. (تمرین «IUO» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(710,
        "Optional Pattern Matching",
        "Optional Pattern Matching: Optional در Swift نبود مقدار را با nil مدل می‌کند و programmer را مجبور به مدیریت صریح حالت‌های خالی می‌کند.",
        ["Optional Pattern Matching: Optional با ? یا Optional<T> اعلام می‌شود و باید با if let، guard let، optional chaining یا ?? باز شود.", "Optional Pattern Matching: map و flatMap روی Optionalها زنجیرهٔ تبدیل را بدون unwrap دستی ممکن می‌کنند و IUO برای مقادیر دیرتر مقداردهی‌شده به کار می‌رود.", "این درس بخشی از «21. Swift Optionals» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Optional Pattern Matching\nlet a: Int? = 1\nlet b: Int? = 2\nif let a = a, let b = b {\n    print(a + b)\n}",
        "3",
        "از forced unwrap با ! جز در موارد قطعی پرهیز کن و به جای آن از if let، guard let یا ?? استفاده کن. (تمرین «Optional Pattern Matching» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(711,
        "Multiple Optional Binding",
        "Multiple Optional Binding: Optional در Swift نبود مقدار را با nil مدل می‌کند و programmer را مجبور به مدیریت صریح حالت‌های خالی می‌کند.",
        ["Multiple Optional Binding: Optional با ? یا Optional<T> اعلام می‌شود و باید با if let، guard let، optional chaining یا ?? باز شود.", "Multiple Optional Binding: map و flatMap روی Optionalها زنجیرهٔ تبدیل را بدون unwrap دستی ممکن می‌کنند و IUO برای مقادیر دیرتر مقداردهی‌شده به کار می‌رود.", "این درس بخشی از «21. Swift Optionals» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Multiple Optional Binding\nlet a: Int? = 1\nlet b: Int? = 2\nif let a = a, let b = b {\n    print(a + b)\n}",
        "3",
        "از forced unwrap با ! جز در موارد قطعی پرهیز کن و به جای آن از if let، guard let یا ?? استفاده کن. (تمرین «Multiple Optional Binding» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(712,
        "Optional Error Handling",
        "Optional Error Handling: Optional در Swift نبود مقدار را با nil مدل می‌کند و programmer را مجبور به مدیریت صریح حالت‌های خالی می‌کند.",
        ["Optional Error Handling: Optional با ? یا Optional<T> اعلام می‌شود و باید با if let، guard let، optional chaining یا ?? باز شود.", "Optional Error Handling: map و flatMap روی Optionalها زنجیرهٔ تبدیل را بدون unwrap دستی ممکن می‌کنند و IUO برای مقادیر دیرتر مقداردهی‌شده به کار می‌رود.", "این درس بخشی از «21. Swift Optionals» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Optional Error Handling\nfunc parse(_ text: String) -> Int? { Int(text) }\nprint(parse(\"42\") ?? 0, parse(\"x\") == nil)",
        "42 true",
        "از forced unwrap با ! جز در موارد قطعی پرهیز کن و به جای آن از if let، guard let یا ?? استفاده کن. (تمرین «Optional Error Handling» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(713,
        "Optional Best Practices",
        "Optional Best Practices: Optional در Swift نبود مقدار را با nil مدل می‌کند و programmer را مجبور به مدیریت صریح حالت‌های خالی می‌کند.",
        ["Optional Best Practices: Optional با ? یا Optional<T> اعلام می‌شود و باید با if let، guard let، optional chaining یا ?? باز شود.", "Optional Best Practices: map و flatMap روی Optionalها زنجیرهٔ تبدیل را بدون unwrap دستی ممکن می‌کنند و IUO برای مقادیر دیرتر مقداردهی‌شده به کار می‌رود.", "این درس بخشی از «21. Swift Optionals» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Optional Best Practices\nfunc parse(_ text: String) -> Int? { Int(text) }\nprint(parse(\"42\") ?? 0, parse(\"x\") == nil)",
        "42 true",
        "از forced unwrap با ! جز در موارد قطعی پرهیز کن و به جای آن از if let، guard let یا ?? استفاده کن. (تمرین «Optional Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
