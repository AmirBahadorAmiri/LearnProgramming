(function () {
    const add = swiftGroup("04. Swift Output and Comments");

    add(91,
        "Swift Output",
        "Swift Output: در Swift خروجی با print، debugPrint و dump کنترل می‌شود و کامنت‌ها و مستندات DocC کد را خوانا و قابل انتشار می‌کنند.",
        ["Swift Output: print پارامترهای separator و terminator دارد و رشته‌ها با interpolation مقدارها را در متن جای می‌دهند.", "Swift Output: پروتکل‌های CustomStringConvertible و CustomDebugStringConvertible نمایش متنی نوع‌ها را سفارشی می‌کنند و DocC از کامنت‌های /// مستندات می‌سازد.", "این درس بخشی از «04. Swift Output and Comments» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Swift Output\nprint(\"Hello\", \"Swift\")",
        "Hello Swift",
        "برای داده‌های دیباگ از dump و برای خروجی کاربرپسند از print و CustomStringConvertible استفاده کن. (تمرین «Swift Output» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(92,
        "print()",
        "print(): در Swift خروجی با print، debugPrint و dump کنترل می‌شود و کامنت‌ها و مستندات DocC کد را خوانا و قابل انتشار می‌کنند.",
        ["print(): print پارامترهای separator و terminator دارد و رشته‌ها با interpolation مقدارها را در متن جای می‌دهند.", "print(): پروتکل‌های CustomStringConvertible و CustomDebugStringConvertible نمایش متنی نوع‌ها را سفارشی می‌کنند و DocC از کامنت‌های /// مستندات می‌سازد.", "این درس بخشی از «04. Swift Output and Comments» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// print()\nprint(\"Hello\", \"Swift\")",
        "Hello Swift",
        "برای داده‌های دیباگ از dump و برای خروجی کاربرپسند از print و CustomStringConvertible استفاده کن. (تمرین «print()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(93,
        "debugPrint()",
        "debugPrint(): در Swift خروجی با print، debugPrint و dump کنترل می‌شود و کامنت‌ها و مستندات DocC کد را خوانا و قابل انتشار می‌کنند.",
        ["debugPrint(): print پارامترهای separator و terminator دارد و رشته‌ها با interpolation مقدارها را در متن جای می‌دهند.", "debugPrint(): پروتکل‌های CustomStringConvertible و CustomDebugStringConvertible نمایش متنی نوع‌ها را سفارشی می‌کنند و DocC از کامنت‌های /// مستندات می‌سازد.", "این درس بخشی از «04. Swift Output and Comments» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// debugPrint()\nlet items = [\"a\", \"b\"]\ndebugPrint(items)\nprint(\"debug output ready\")",
        "[\"a\", \"b\"]\ndebug output ready",
        "برای داده‌های دیباگ از dump و برای خروجی کاربرپسند از print و CustomStringConvertible استفاده کن. (تمرین «debugPrint()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(94,
        "dump()",
        "dump(): در Swift خروجی با print، debugPrint و dump کنترل می‌شود و کامنت‌ها و مستندات DocC کد را خوانا و قابل انتشار می‌کنند.",
        ["dump(): print پارامترهای separator و terminator دارد و رشته‌ها با interpolation مقدارها را در متن جای می‌دهند.", "dump(): پروتکل‌های CustomStringConvertible و CustomDebugStringConvertible نمایش متنی نوع‌ها را سفارشی می‌کنند و DocC از کامنت‌های /// مستندات می‌سازد.", "این درس بخشی از «04. Swift Output and Comments» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// dump()\nlet items = [\"a\", \"b\"]\ndebugPrint(items)\nprint(\"debug output ready\")",
        "[\"a\", \"b\"]\ndebug output ready",
        "برای داده‌های دیباگ از dump و برای خروجی کاربرپسند از print و CustomStringConvertible استفاده کن. (تمرین «dump()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(95,
        "String Interpolation",
        "String Interpolation: در Swift خروجی با print، debugPrint و dump کنترل می‌شود و کامنت‌ها و مستندات DocC کد را خوانا و قابل انتشار می‌کنند.",
        ["String Interpolation: print پارامترهای separator و terminator دارد و رشته‌ها با interpolation مقدارها را در متن جای می‌دهند.", "String Interpolation: پروتکل‌های CustomStringConvertible و CustomDebugStringConvertible نمایش متنی نوع‌ها را سفارشی می‌کنند و DocC از کامنت‌های /// مستندات می‌سازد.", "این درس بخشی از «04. Swift Output and Comments» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// String Interpolation\nlet name = \"Ali\"\nlet age = 20\nprint(\"Name: \\(name), Age: \\(age)\")",
        "Name: Ali, Age: 20",
        "برای داده‌های دیباگ از dump و برای خروجی کاربرپسند از print و CustomStringConvertible استفاده کن. (تمرین «String Interpolation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(96,
        "print() Parameters",
        "print() Parameters: در Swift خروجی با print، debugPrint و dump کنترل می‌شود و کامنت‌ها و مستندات DocC کد را خوانا و قابل انتشار می‌کنند.",
        ["print() Parameters: print پارامترهای separator و terminator دارد و رشته‌ها با interpolation مقدارها را در متن جای می‌دهند.", "print() Parameters: پروتکل‌های CustomStringConvertible و CustomDebugStringConvertible نمایش متنی نوع‌ها را سفارشی می‌کنند و DocC از کامنت‌های /// مستندات می‌سازد.", "این درس بخشی از «04. Swift Output and Comments» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// print() Parameters\nprint(\"Hello\", \"Swift\")",
        "Hello Swift",
        "برای داده‌های دیباگ از dump و برای خروجی کاربرپسند از print و CustomStringConvertible استفاده کن. (تمرین «print() Parameters» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(97,
        "Terminator Parameter",
        "Terminator Parameter: در Swift خروجی با print، debugPrint و dump کنترل می‌شود و کامنت‌ها و مستندات DocC کد را خوانا و قابل انتشار می‌کنند.",
        ["Terminator Parameter: print پارامترهای separator و terminator دارد و رشته‌ها با interpolation مقدارها را در متن جای می‌دهند.", "Terminator Parameter: پروتکل‌های CustomStringConvertible و CustomDebugStringConvertible نمایش متنی نوع‌ها را سفارشی می‌کنند و DocC از کامنت‌های /// مستندات می‌سازد.", "این درس بخشی از «04. Swift Output and Comments» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Terminator Parameter\nprint(\"A\", terminator: \":\")\nprint(\"B\")",
        "A:B",
        "برای داده‌های دیباگ از dump و برای خروجی کاربرپسند از print و CustomStringConvertible استفاده کن. (تمرین «Terminator Parameter» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(98,
        "Separator Parameter",
        "Separator Parameter: در Swift خروجی با print، debugPrint و dump کنترل می‌شود و کامنت‌ها و مستندات DocC کد را خوانا و قابل انتشار می‌کنند.",
        ["Separator Parameter: print پارامترهای separator و terminator دارد و رشته‌ها با interpolation مقدارها را در متن جای می‌دهند.", "Separator Parameter: پروتکل‌های CustomStringConvertible و CustomDebugStringConvertible نمایش متنی نوع‌ها را سفارشی می‌کنند و DocC از کامنت‌های /// مستندات می‌سازد.", "این درس بخشی از «04. Swift Output and Comments» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Separator Parameter\nprint(\"A\", \"B\", \"C\", separator: \"-\")",
        "A-B-C",
        "برای داده‌های دیباگ از dump و برای خروجی کاربرپسند از print و CustomStringConvertible استفاده کن. (تمرین «Separator Parameter» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(99,
        "CustomStringConvertible",
        "CustomStringConvertible: در Swift خروجی با print، debugPrint و dump کنترل می‌شود و کامنت‌ها و مستندات DocC کد را خوانا و قابل انتشار می‌کنند.",
        ["CustomStringConvertible: print پارامترهای separator و terminator دارد و رشته‌ها با interpolation مقدارها را در متن جای می‌دهند.", "CustomStringConvertible: پروتکل‌های CustomStringConvertible و CustomDebugStringConvertible نمایش متنی نوع‌ها را سفارشی می‌کنند و DocC از کامنت‌های /// مستندات می‌سازد.", "این درس بخشی از «04. Swift Output and Comments» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// CustomStringConvertible\nstruct Point: CustomStringConvertible {\n    let x: Int\n    let y: Int\n    var description: String { \"(\\(x), \\(y))\" }\n}\nprint(Point(x: 1, y: 2))",
        "(1, 2)",
        "برای داده‌های دیباگ از dump و برای خروجی کاربرپسند از print و CustomStringConvertible استفاده کن. (تمرین «CustomStringConvertible» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(100,
        "CustomDebugStringConvertible",
        "CustomDebugStringConvertible: در Swift خروجی با print، debugPrint و dump کنترل می‌شود و کامنت‌ها و مستندات DocC کد را خوانا و قابل انتشار می‌کنند.",
        ["CustomDebugStringConvertible: print پارامترهای separator و terminator دارد و رشته‌ها با interpolation مقدارها را در متن جای می‌دهند.", "CustomDebugStringConvertible: پروتکل‌های CustomStringConvertible و CustomDebugStringConvertible نمایش متنی نوع‌ها را سفارشی می‌کنند و DocC از کامنت‌های /// مستندات می‌سازد.", "این درس بخشی از «04. Swift Output and Comments» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// CustomDebugStringConvertible\nstruct Tag: CustomDebugStringConvertible {\n    let name: String\n    var debugDescription: String { \"Tag(\\(name))\" }\n}\nprint(Tag(name: \"swift\").debugDescription)",
        "Tag(swift)",
        "برای داده‌های دیباگ از dump و برای خروجی کاربرپسند از print و CustomStringConvertible استفاده کن. (تمرین «CustomDebugStringConvertible» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(101,
        "Swift Comments",
        "Swift Comments: در Swift خروجی با print، debugPrint و dump کنترل می‌شود و کامنت‌ها و مستندات DocC کد را خوانا و قابل انتشار می‌کنند.",
        ["Swift Comments: print پارامترهای separator و terminator دارد و رشته‌ها با interpolation مقدارها را در متن جای می‌دهند.", "Swift Comments: پروتکل‌های CustomStringConvertible و CustomDebugStringConvertible نمایش متنی نوع‌ها را سفارشی می‌کنند و DocC از کامنت‌های /// مستندات می‌سازد.", "این درس بخشی از «04. Swift Output and Comments» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Swift Comments\n// This is a single-line comment\n/* This is a\n   multi-line comment */\nprint(\"comments are ignored\")",
        "comments are ignored",
        "برای داده‌های دیباگ از dump و برای خروجی کاربرپسند از print و CustomStringConvertible استفاده کن. (تمرین «Swift Comments» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(102,
        "Single-Line Comments",
        "Single-Line Comments: در Swift خروجی با print، debugPrint و dump کنترل می‌شود و کامنت‌ها و مستندات DocC کد را خوانا و قابل انتشار می‌کنند.",
        ["Single-Line Comments: print پارامترهای separator و terminator دارد و رشته‌ها با interpolation مقدارها را در متن جای می‌دهند.", "Single-Line Comments: پروتکل‌های CustomStringConvertible و CustomDebugStringConvertible نمایش متنی نوع‌ها را سفارشی می‌کنند و DocC از کامنت‌های /// مستندات می‌سازد.", "این درس بخشی از «04. Swift Output and Comments» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Single-Line Comments\n// This is a single-line comment\n/* This is a\n   multi-line comment */\nprint(\"comments are ignored\")",
        "comments are ignored",
        "برای داده‌های دیباگ از dump و برای خروجی کاربرپسند از print و CustomStringConvertible استفاده کن. (تمرین «Single-Line Comments» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(103,
        "Multi-Line Comments",
        "Multi-Line Comments: در Swift خروجی با print، debugPrint و dump کنترل می‌شود و کامنت‌ها و مستندات DocC کد را خوانا و قابل انتشار می‌کنند.",
        ["Multi-Line Comments: print پارامترهای separator و terminator دارد و رشته‌ها با interpolation مقدارها را در متن جای می‌دهند.", "Multi-Line Comments: پروتکل‌های CustomStringConvertible و CustomDebugStringConvertible نمایش متنی نوع‌ها را سفارشی می‌کنند و DocC از کامنت‌های /// مستندات می‌سازد.", "این درس بخشی از «04. Swift Output and Comments» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Multi-Line Comments\n// This is a single-line comment\n/* This is a\n   multi-line comment */\nprint(\"comments are ignored\")",
        "comments are ignored",
        "برای داده‌های دیباگ از dump و برای خروجی کاربرپسند از print و CustomStringConvertible استفاده کن. (تمرین «Multi-Line Comments» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(104,
        "Nested Comments",
        "Nested Comments: در Swift خروجی با print، debugPrint و dump کنترل می‌شود و کامنت‌ها و مستندات DocC کد را خوانا و قابل انتشار می‌کنند.",
        ["Nested Comments: print پارامترهای separator و terminator دارد و رشته‌ها با interpolation مقدارها را در متن جای می‌دهند.", "Nested Comments: پروتکل‌های CustomStringConvertible و CustomDebugStringConvertible نمایش متنی نوع‌ها را سفارشی می‌کنند و DocC از کامنت‌های /// مستندات می‌سازد.", "این درس بخشی از «04. Swift Output and Comments» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Nested Comments\n// This is a single-line comment\n/* This is a\n   multi-line comment */\nprint(\"comments are ignored\")",
        "comments are ignored",
        "برای داده‌های دیباگ از dump و برای خروجی کاربرپسند از print و CustomStringConvertible استفاده کن. (تمرین «Nested Comments» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(105,
        "Documentation Comments",
        "Documentation Comments: در Swift خروجی با print، debugPrint و dump کنترل می‌شود و کامنت‌ها و مستندات DocC کد را خوانا و قابل انتشار می‌کنند.",
        ["Documentation Comments: print پارامترهای separator و terminator دارد و رشته‌ها با interpolation مقدارها را در متن جای می‌دهند.", "Documentation Comments: پروتکل‌های CustomStringConvertible و CustomDebugStringConvertible نمایش متنی نوع‌ها را سفارشی می‌کنند و DocC از کامنت‌های /// مستندات می‌سازد.", "این درس بخشی از «04. Swift Output and Comments» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Documentation Comments\n// This is a single-line comment\n/* This is a\n   multi-line comment */\nprint(\"comments are ignored\")",
        "comments are ignored",
        "برای داده‌های دیباگ از dump و برای خروجی کاربرپسند از print و CustomStringConvertible استفاده کن. (تمرین «Documentation Comments» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(106,
        "DocC Documentation",
        "DocC Documentation: در Swift خروجی با print، debugPrint و dump کنترل می‌شود و کامنت‌ها و مستندات DocC کد را خوانا و قابل انتشار می‌کنند.",
        ["DocC Documentation: print پارامترهای separator و terminator دارد و رشته‌ها با interpolation مقدارها را در متن جای می‌دهند.", "DocC Documentation: پروتکل‌های CustomStringConvertible و CustomDebugStringConvertible نمایش متنی نوع‌ها را سفارشی می‌کنند و DocC از کامنت‌های /// مستندات می‌سازد.", "این درس بخشی از «04. Swift Output and Comments» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// DocC Documentation\n/// Returns a greeting for a name.\nfunc greet(_ name: String) -> String {\n    \"Hello, \\(name)!\"\n}\nprint(greet(\"Swift\"))",
        "Hello, Swift!",
        "برای داده‌های دیباگ از dump و برای خروجی کاربرپسند از print و CustomStringConvertible استفاده کن. (تمرین «DocC Documentation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(107,
        "Documentation Markup",
        "Documentation Markup: در Swift خروجی با print، debugPrint و dump کنترل می‌شود و کامنت‌ها و مستندات DocC کد را خوانا و قابل انتشار می‌کنند.",
        ["Documentation Markup: print پارامترهای separator و terminator دارد و رشته‌ها با interpolation مقدارها را در متن جای می‌دهند.", "Documentation Markup: پروتکل‌های CustomStringConvertible و CustomDebugStringConvertible نمایش متنی نوع‌ها را سفارشی می‌کنند و DocC از کامنت‌های /// مستندات می‌سازد.", "این درس بخشی از «04. Swift Output and Comments» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Documentation Markup\n/// Returns a greeting for a name.\nfunc greet(_ name: String) -> String {\n    \"Hello, \\(name)!\"\n}\nprint(greet(\"Swift\"))",
        "Hello, Swift!",
        "برای داده‌های دیباگ از dump و برای خروجی کاربرپسند از print و CustomStringConvertible استفاده کن. (تمرین «Documentation Markup» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(108,
        "Documentation Symbols",
        "Documentation Symbols: در Swift خروجی با print، debugPrint و dump کنترل می‌شود و کامنت‌ها و مستندات DocC کد را خوانا و قابل انتشار می‌کنند.",
        ["Documentation Symbols: print پارامترهای separator و terminator دارد و رشته‌ها با interpolation مقدارها را در متن جای می‌دهند.", "Documentation Symbols: پروتکل‌های CustomStringConvertible و CustomDebugStringConvertible نمایش متنی نوع‌ها را سفارشی می‌کنند و DocC از کامنت‌های /// مستندات می‌سازد.", "این درس بخشی از «04. Swift Output and Comments» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Documentation Symbols\n/// Returns a greeting for a name.\nfunc greet(_ name: String) -> String {\n    \"Hello, \\(name)!\"\n}\nprint(greet(\"Swift\"))",
        "Hello, Swift!",
        "برای داده‌های دیباگ از dump و برای خروجی کاربرپسند از print و CustomStringConvertible استفاده کن. (تمرین «Documentation Symbols» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(109,
        "Documentation Articles",
        "Documentation Articles: در Swift خروجی با print، debugPrint و dump کنترل می‌شود و کامنت‌ها و مستندات DocC کد را خوانا و قابل انتشار می‌کنند.",
        ["Documentation Articles: print پارامترهای separator و terminator دارد و رشته‌ها با interpolation مقدارها را در متن جای می‌دهند.", "Documentation Articles: پروتکل‌های CustomStringConvertible و CustomDebugStringConvertible نمایش متنی نوع‌ها را سفارشی می‌کنند و DocC از کامنت‌های /// مستندات می‌سازد.", "این درس بخشی از «04. Swift Output and Comments» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Documentation Articles\n/// Returns a greeting for a name.\nfunc greet(_ name: String) -> String {\n    \"Hello, \\(name)!\"\n}\nprint(greet(\"Swift\"))",
        "Hello, Swift!",
        "برای داده‌های دیباگ از dump و برای خروجی کاربرپسند از print و CustomStringConvertible استفاده کن. (تمرین «Documentation Articles» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(110,
        "Documentation Tutorials",
        "Documentation Tutorials: در Swift خروجی با print، debugPrint و dump کنترل می‌شود و کامنت‌ها و مستندات DocC کد را خوانا و قابل انتشار می‌کنند.",
        ["Documentation Tutorials: print پارامترهای separator و terminator دارد و رشته‌ها با interpolation مقدارها را در متن جای می‌دهند.", "Documentation Tutorials: پروتکل‌های CustomStringConvertible و CustomDebugStringConvertible نمایش متنی نوع‌ها را سفارشی می‌کنند و DocC از کامنت‌های /// مستندات می‌سازد.", "این درس بخشی از «04. Swift Output and Comments» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Documentation Tutorials\n/// Returns a greeting for a name.\nfunc greet(_ name: String) -> String {\n    \"Hello, \\(name)!\"\n}\nprint(greet(\"Swift\"))",
        "Hello, Swift!",
        "برای داده‌های دیباگ از dump و برای خروجی کاربرپسند از print و CustomStringConvertible استفاده کن. (تمرین «Documentation Tutorials» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(111,
        "Documentation Catalogs",
        "Documentation Catalogs: در Swift خروجی با print، debugPrint و dump کنترل می‌شود و کامنت‌ها و مستندات DocC کد را خوانا و قابل انتشار می‌کنند.",
        ["Documentation Catalogs: print پارامترهای separator و terminator دارد و رشته‌ها با interpolation مقدارها را در متن جای می‌دهند.", "Documentation Catalogs: پروتکل‌های CustomStringConvertible و CustomDebugStringConvertible نمایش متنی نوع‌ها را سفارشی می‌کنند و DocC از کامنت‌های /// مستندات می‌سازد.", "این درس بخشی از «04. Swift Output and Comments» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Documentation Catalogs\n/// Returns a greeting for a name.\nfunc greet(_ name: String) -> String {\n    \"Hello, \\(name)!\"\n}\nprint(greet(\"Swift\"))",
        "Hello, Swift!",
        "برای داده‌های دیباگ از dump و برای خروجی کاربرپسند از print و CustomStringConvertible استفاده کن. (تمرین «Documentation Catalogs» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(112,
        "Swift Documentation Best Practices",
        "Swift Documentation Best Practices: در Swift خروجی با print، debugPrint و dump کنترل می‌شود و کامنت‌ها و مستندات DocC کد را خوانا و قابل انتشار می‌کنند.",
        ["Swift Documentation Best Practices: print پارامترهای separator و terminator دارد و رشته‌ها با interpolation مقدارها را در متن جای می‌دهند.", "Swift Documentation Best Practices: پروتکل‌های CustomStringConvertible و CustomDebugStringConvertible نمایش متنی نوع‌ها را سفارشی می‌کنند و DocC از کامنت‌های /// مستندات می‌سازد.", "این درس بخشی از «04. Swift Output and Comments» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Swift Documentation Best Practices\n/// Returns a greeting for a name.\nfunc greet(_ name: String) -> String {\n    \"Hello, \\(name)!\"\n}\nprint(greet(\"Swift\"))",
        "Hello, Swift!",
        "برای داده‌های دیباگ از dump و برای خروجی کاربرپسند از print و CustomStringConvertible استفاده کن. (تمرین «Swift Documentation Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
