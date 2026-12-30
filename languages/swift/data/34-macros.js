(function () {
    const add = swiftGroup("34. Swift Macros");

    add(1161,
        "Swift Macros",
        "Swift Macros: Macros در Swift کد را در زمان کامپایل تولید یا تغییر می‌دهند و با SwiftSyntax و پلاگین کامپایلر پیاده‌سازی می‌شوند.",
        ["Swift Macros: Macroها به freestanding و attached تقسیم می‌شوند؛ attached شامل declaration، expression، accessor، member، peer و extension macro است.", "Swift Macros: پیاده‌سازی macro در پکیج جدا با SwiftSyntax و SwiftCompilerPlugin انجام می‌شود و امکان تست و دیباگ تخصصی دارد.", "این درس بخشی از «34. Swift Macros» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Swift Macros\nlet expansion = \"macro expands at compile time\"\\nprint(expansion)",
        "macro expands at compile time",
        "منطق تکراری و قابل‌تولید در زمان کامپایل را به macro بسپار و همیشه تست و تشخیص خطای مناسب برای آن بنویس. (تمرین «Swift Macros» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1162,
        "Macro System",
        "Macro System: Macros در Swift کد را در زمان کامپایل تولید یا تغییر می‌دهند و با SwiftSyntax و پلاگین کامپایلر پیاده‌سازی می‌شوند.",
        ["Macro System: Macroها به freestanding و attached تقسیم می‌شوند؛ attached شامل declaration، expression، accessor، member، peer و extension macro است.", "Macro System: پیاده‌سازی macro در پکیج جدا با SwiftSyntax و SwiftCompilerPlugin انجام می‌شود و امکان تست و دیباگ تخصصی دارد.", "این درس بخشی از «34. Swift Macros» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Macro System\nlet expansion = \"macro expands at compile time\"\\nprint(expansion)",
        "macro expands at compile time",
        "منطق تکراری و قابل‌تولید در زمان کامپایل را به macro بسپار و همیشه تست و تشخیص خطای مناسب برای آن بنویس. (تمرین «Macro System» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1163,
        "Compile-Time Code Generation",
        "Compile-Time Code Generation: Macros در Swift کد را در زمان کامپایل تولید یا تغییر می‌دهند و با SwiftSyntax و پلاگین کامپایلر پیاده‌سازی می‌شوند.",
        ["Compile-Time Code Generation: Macroها به freestanding و attached تقسیم می‌شوند؛ attached شامل declaration، expression، accessor، member، peer و extension macro است.", "Compile-Time Code Generation: پیاده‌سازی macro در پکیج جدا با SwiftSyntax و SwiftCompilerPlugin انجام می‌شود و امکان تست و دیباگ تخصصی دارد.", "این درس بخشی از «34. Swift Macros» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Compile-Time Code Generation\nlet expansion = \"macro expands at compile time\"\\nprint(expansion)",
        "macro expands at compile time",
        "منطق تکراری و قابل‌تولید در زمان کامپایل را به macro بسپار و همیشه تست و تشخیص خطای مناسب برای آن بنویس. (تمرین «Compile-Time Code Generation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1164,
        "Macro Expansion",
        "Macro Expansion: Macros در Swift کد را در زمان کامپایل تولید یا تغییر می‌دهند و با SwiftSyntax و پلاگین کامپایلر پیاده‌سازی می‌شوند.",
        ["Macro Expansion: Macroها به freestanding و attached تقسیم می‌شوند؛ attached شامل declaration، expression، accessor، member، peer و extension macro است.", "Macro Expansion: پیاده‌سازی macro در پکیج جدا با SwiftSyntax و SwiftCompilerPlugin انجام می‌شود و امکان تست و دیباگ تخصصی دارد.", "این درس بخشی از «34. Swift Macros» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Macro Expansion\nlet expansion = \"macro expands at compile time\"\\nprint(expansion)",
        "macro expands at compile time",
        "منطق تکراری و قابل‌تولید در زمان کامپایل را به macro بسپار و همیشه تست و تشخیص خطای مناسب برای آن بنویس. (تمرین «Macro Expansion» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1165,
        "Freestanding Macros",
        "Freestanding Macros: Macros در Swift کد را در زمان کامپایل تولید یا تغییر می‌دهند و با SwiftSyntax و پلاگین کامپایلر پیاده‌سازی می‌شوند.",
        ["Freestanding Macros: Macroها به freestanding و attached تقسیم می‌شوند؛ attached شامل declaration، expression، accessor، member، peer و extension macro است.", "Freestanding Macros: پیاده‌سازی macro در پکیج جدا با SwiftSyntax و SwiftCompilerPlugin انجام می‌شود و امکان تست و دیباگ تخصصی دارد.", "این درس بخشی از «34. Swift Macros» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Freestanding Macros\nfunc runtimeValue() -> Int { 7 }\\nprint(runtimeValue())",
        "7",
        "منطق تکراری و قابل‌تولید در زمان کامپایل را به macro بسپار و همیشه تست و تشخیص خطای مناسب برای آن بنویس. (تمرین «Freestanding Macros» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1166,
        "Attached Macros",
        "Attached Macros: Macros در Swift کد را در زمان کامپایل تولید یا تغییر می‌دهند و با SwiftSyntax و پلاگین کامپایلر پیاده‌سازی می‌شوند.",
        ["Attached Macros: Macroها به freestanding و attached تقسیم می‌شوند؛ attached شامل declaration، expression، accessor، member، peer و extension macro است.", "Attached Macros: پیاده‌سازی macro در پکیج جدا با SwiftSyntax و SwiftCompilerPlugin انجام می‌شود و امکان تست و دیباگ تخصصی دارد.", "این درس بخشی از «34. Swift Macros» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Attached Macros\nstruct Manual { let value = 1 }\\nprint(Manual().value)",
        "1",
        "منطق تکراری و قابل‌تولید در زمان کامپایل را به macro بسپار و همیشه تست و تشخیص خطای مناسب برای آن بنویس. (تمرین «Attached Macros» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1167,
        "Declaration Macros",
        "Declaration Macros: Macros در Swift کد را در زمان کامپایل تولید یا تغییر می‌دهند و با SwiftSyntax و پلاگین کامپایلر پیاده‌سازی می‌شوند.",
        ["Declaration Macros: Macroها به freestanding و attached تقسیم می‌شوند؛ attached شامل declaration، expression، accessor، member، peer و extension macro است.", "Declaration Macros: پیاده‌سازی macro در پکیج جدا با SwiftSyntax و SwiftCompilerPlugin انجام می‌شود و امکان تست و دیباگ تخصصی دارد.", "این درس بخشی از «34. Swift Macros» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Declaration Macros\nstruct Manual { let value = 1 }\\nprint(Manual().value)",
        "1",
        "منطق تکراری و قابل‌تولید در زمان کامپایل را به macro بسپار و همیشه تست و تشخیص خطای مناسب برای آن بنویس. (تمرین «Declaration Macros» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1168,
        "Expression Macros",
        "Expression Macros: Macros در Swift کد را در زمان کامپایل تولید یا تغییر می‌دهند و با SwiftSyntax و پلاگین کامپایلر پیاده‌سازی می‌شوند.",
        ["Expression Macros: Macroها به freestanding و attached تقسیم می‌شوند؛ attached شامل declaration، expression، accessor، member، peer و extension macro است.", "Expression Macros: پیاده‌سازی macro در پکیج جدا با SwiftSyntax و SwiftCompilerPlugin انجام می‌شود و امکان تست و دیباگ تخصصی دارد.", "این درس بخشی از «34. Swift Macros» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Expression Macros\nlet doubled = 3 * 2\\nprint(doubled)",
        "6",
        "منطق تکراری و قابل‌تولید در زمان کامپایل را به macro بسپار و همیشه تست و تشخیص خطای مناسب برای آن بنویس. (تمرین «Expression Macros» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1169,
        "Accessor Macros",
        "Accessor Macros: Macros در Swift کد را در زمان کامپایل تولید یا تغییر می‌دهند و با SwiftSyntax و پلاگین کامپایلر پیاده‌سازی می‌شوند.",
        ["Accessor Macros: Macroها به freestanding و attached تقسیم می‌شوند؛ attached شامل declaration، expression، accessor، member، peer و extension macro است.", "Accessor Macros: پیاده‌سازی macro در پکیج جدا با SwiftSyntax و SwiftCompilerPlugin انجام می‌شود و امکان تست و دیباگ تخصصی دارد.", "این درس بخشی از «34. Swift Macros» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Accessor Macros\nstruct Stored {\\n    var value: Int\\n    init(value: Int) { self.value = value }\\n}\\nprint(Stored(value: 3).value)",
        "3",
        "منطق تکراری و قابل‌تولید در زمان کامپایل را به macro بسپار و همیشه تست و تشخیص خطای مناسب برای آن بنویس. (تمرین «Accessor Macros» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1170,
        "Member Attribute Macros",
        "Member Attribute Macros: Macros در Swift کد را در زمان کامپایل تولید یا تغییر می‌دهند و با SwiftSyntax و پلاگین کامپایلر پیاده‌سازی می‌شوند.",
        ["Member Attribute Macros: Macroها به freestanding و attached تقسیم می‌شوند؛ attached شامل declaration، expression، accessor، member، peer و extension macro است.", "Member Attribute Macros: پیاده‌سازی macro در پکیج جدا با SwiftSyntax و SwiftCompilerPlugin انجام می‌شود و امکان تست و دیباگ تخصصی دارد.", "این درس بخشی از «34. Swift Macros» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Member Attribute Macros\nstruct Generated {\\n    let name: String\\n}\\nextension Generated {\\n    var upper: String { name.uppercased() }\\n}\\nprint(Generated(name: \"swift\").upper)",
        "SWIFT",
        "منطق تکراری و قابل‌تولید در زمان کامپایل را به macro بسپار و همیشه تست و تشخیص خطای مناسب برای آن بنویس. (تمرین «Member Attribute Macros» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1171,
        "Member Macros",
        "Member Macros: Macros در Swift کد را در زمان کامپایل تولید یا تغییر می‌دهند و با SwiftSyntax و پلاگین کامپایلر پیاده‌سازی می‌شوند.",
        ["Member Macros: Macroها به freestanding و attached تقسیم می‌شوند؛ attached شامل declaration، expression، accessor، member، peer و extension macro است.", "Member Macros: پیاده‌سازی macro در پکیج جدا با SwiftSyntax و SwiftCompilerPlugin انجام می‌شود و امکان تست و دیباگ تخصصی دارد.", "این درس بخشی از «34. Swift Macros» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Member Macros\nstruct Generated {\\n    let name: String\\n}\\nextension Generated {\\n    var upper: String { name.uppercased() }\\n}\\nprint(Generated(name: \"swift\").upper)",
        "SWIFT",
        "منطق تکراری و قابل‌تولید در زمان کامپایل را به macro بسپار و همیشه تست و تشخیص خطای مناسب برای آن بنویس. (تمرین «Member Macros» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1172,
        "Peer Macros",
        "Peer Macros: Macros در Swift کد را در زمان کامپایل تولید یا تغییر می‌دهند و با SwiftSyntax و پلاگین کامپایلر پیاده‌سازی می‌شوند.",
        ["Peer Macros: Macroها به freestanding و attached تقسیم می‌شوند؛ attached شامل declaration، expression، accessor، member، peer و extension macro است.", "Peer Macros: پیاده‌سازی macro در پکیج جدا با SwiftSyntax و SwiftCompilerPlugin انجام می‌شود و امکان تست و دیباگ تخصصی دارد.", "این درس بخشی از «34. Swift Macros» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Peer Macros\nstruct Generated {\\n    let name: String\\n}\\nextension Generated {\\n    var upper: String { name.uppercased() }\\n}\\nprint(Generated(name: \"swift\").upper)",
        "SWIFT",
        "منطق تکراری و قابل‌تولید در زمان کامپایل را به macro بسپار و همیشه تست و تشخیص خطای مناسب برای آن بنویس. (تمرین «Peer Macros» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1173,
        "Extension Macros",
        "Extension Macros: Macros در Swift کد را در زمان کامپایل تولید یا تغییر می‌دهند و با SwiftSyntax و پلاگین کامپایلر پیاده‌سازی می‌شوند.",
        ["Extension Macros: Macroها به freestanding و attached تقسیم می‌شوند؛ attached شامل declaration، expression، accessor، member، peer و extension macro است.", "Extension Macros: پیاده‌سازی macro در پکیج جدا با SwiftSyntax و SwiftCompilerPlugin انجام می‌شود و امکان تست و دیباگ تخصصی دارد.", "این درس بخشی از «34. Swift Macros» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Extension Macros\nstruct Generated {\\n    let name: String\\n}\\nextension Generated {\\n    var upper: String { name.uppercased() }\\n}\\nprint(Generated(name: \"swift\").upper)",
        "SWIFT",
        "منطق تکراری و قابل‌تولید در زمان کامپایل را به macro بسپار و همیشه تست و تشخیص خطای مناسب برای آن بنویس. (تمرین «Extension Macros» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1174,
        "Macro Parameters",
        "Macro Parameters: Macros در Swift کد را در زمان کامپایل تولید یا تغییر می‌دهند و با SwiftSyntax و پلاگین کامپایلر پیاده‌سازی می‌شوند.",
        ["Macro Parameters: Macroها به freestanding و attached تقسیم می‌شوند؛ attached شامل declaration، expression، accessor، member، peer و extension macro است.", "Macro Parameters: پیاده‌سازی macro در پکیج جدا با SwiftSyntax و SwiftCompilerPlugin انجام می‌شود و امکان تست و دیباگ تخصصی دارد.", "این درس بخشی از «34. Swift Macros» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Macro Parameters\nstruct Role {\\n    let name: String\\n}\\nlet role = Role(name: \"member\")\\nprint(role.name)",
        "member",
        "منطق تکراری و قابل‌تولید در زمان کامپایل را به macro بسپار و همیشه تست و تشخیص خطای مناسب برای آن بنویس. (تمرین «Macro Parameters» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1175,
        "Macro Arguments",
        "Macro Arguments: Macros در Swift کد را در زمان کامپایل تولید یا تغییر می‌دهند و با SwiftSyntax و پلاگین کامپایلر پیاده‌سازی می‌شوند.",
        ["Macro Arguments: Macroها به freestanding و attached تقسیم می‌شوند؛ attached شامل declaration، expression، accessor، member، peer و extension macro است.", "Macro Arguments: پیاده‌سازی macro در پکیج جدا با SwiftSyntax و SwiftCompilerPlugin انجام می‌شود و امکان تست و دیباگ تخصصی دارد.", "این درس بخشی از «34. Swift Macros» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Macro Arguments\nstruct Role {\\n    let name: String\\n}\\nlet role = Role(name: \"member\")\\nprint(role.name)",
        "member",
        "منطق تکراری و قابل‌تولید در زمان کامپایل را به macro بسپار و همیشه تست و تشخیص خطای مناسب برای آن بنویس. (تمرین «Macro Arguments» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1176,
        "Macro Roles",
        "Macro Roles: Macros در Swift کد را در زمان کامپایل تولید یا تغییر می‌دهند و با SwiftSyntax و پلاگین کامپایلر پیاده‌سازی می‌شوند.",
        ["Macro Roles: Macroها به freestanding و attached تقسیم می‌شوند؛ attached شامل declaration، expression، accessor، member، peer و extension macro است.", "Macro Roles: پیاده‌سازی macro در پکیج جدا با SwiftSyntax و SwiftCompilerPlugin انجام می‌شود و امکان تست و دیباگ تخصصی دارد.", "این درس بخشی از «34. Swift Macros» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Macro Roles\nstruct Role {\\n    let name: String\\n}\\nlet role = Role(name: \"member\")\\nprint(role.name)",
        "member",
        "منطق تکراری و قابل‌تولید در زمان کامپایل را به macro بسپار و همیشه تست و تشخیص خطای مناسب برای آن بنویس. (تمرین «Macro Roles» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1177,
        "Macro Implementation",
        "Macro Implementation: Macros در Swift کد را در زمان کامپایل تولید یا تغییر می‌دهند و با SwiftSyntax و پلاگین کامپایلر پیاده‌سازی می‌شوند.",
        ["Macro Implementation: Macroها به freestanding و attached تقسیم می‌شوند؛ attached شامل declaration، expression، accessor، member، peer و extension macro است.", "Macro Implementation: پیاده‌سازی macro در پکیج جدا با SwiftSyntax و SwiftCompilerPlugin انجام می‌شود و امکان تست و دیباگ تخصصی دارد.", "این درس بخشی از «34. Swift Macros» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Macro Implementation\nprint(\"A macro plugin imports SwiftSyntax and SwiftCompilerPlugin\")",
        "A macro plugin imports SwiftSyntax and SwiftCompilerPlugin",
        "منطق تکراری و قابل‌تولید در زمان کامپایل را به macro بسپار و همیشه تست و تشخیص خطای مناسب برای آن بنویس. (تمرین «Macro Implementation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1178,
        "SwiftSyntax",
        "SwiftSyntax: Macros در Swift کد را در زمان کامپایل تولید یا تغییر می‌دهند و با SwiftSyntax و پلاگین کامپایلر پیاده‌سازی می‌شوند.",
        ["SwiftSyntax: Macroها به freestanding و attached تقسیم می‌شوند؛ attached شامل declaration، expression، accessor، member، peer و extension macro است.", "SwiftSyntax: پیاده‌سازی macro در پکیج جدا با SwiftSyntax و SwiftCompilerPlugin انجام می‌شود و امکان تست و دیباگ تخصصی دارد.", "این درس بخشی از «34. Swift Macros» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// SwiftSyntax\nprint(\"A macro plugin imports SwiftSyntax and SwiftCompilerPlugin\")",
        "A macro plugin imports SwiftSyntax and SwiftCompilerPlugin",
        "منطق تکراری و قابل‌تولید در زمان کامپایل را به macro بسپار و همیشه تست و تشخیص خطای مناسب برای آن بنویس. (تمرین «SwiftSyntax» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1179,
        "SwiftCompilerPlugin",
        "SwiftCompilerPlugin: Macros در Swift کد را در زمان کامپایل تولید یا تغییر می‌دهند و با SwiftSyntax و پلاگین کامپایلر پیاده‌سازی می‌شوند.",
        ["SwiftCompilerPlugin: Macroها به freestanding و attached تقسیم می‌شوند؛ attached شامل declaration، expression، accessor، member، peer و extension macro است.", "SwiftCompilerPlugin: پیاده‌سازی macro در پکیج جدا با SwiftSyntax و SwiftCompilerPlugin انجام می‌شود و امکان تست و دیباگ تخصصی دارد.", "این درس بخشی از «34. Swift Macros» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// SwiftCompilerPlugin\nprint(\"A macro plugin imports SwiftSyntax and SwiftCompilerPlugin\")",
        "A macro plugin imports SwiftSyntax and SwiftCompilerPlugin",
        "منطق تکراری و قابل‌تولید در زمان کامپایل را به macro بسپار و همیشه تست و تشخیص خطای مناسب برای آن بنویس. (تمرین «SwiftCompilerPlugin» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1180,
        "Macro Testing",
        "Macro Testing: Macros در Swift کد را در زمان کامپایل تولید یا تغییر می‌دهند و با SwiftSyntax و پلاگین کامپایلر پیاده‌سازی می‌شوند.",
        ["Macro Testing: Macroها به freestanding و attached تقسیم می‌شوند؛ attached شامل declaration، expression، accessor، member، peer و extension macro است.", "Macro Testing: پیاده‌سازی macro در پکیج جدا با SwiftSyntax و SwiftCompilerPlugin انجام می‌شود و امکان تست و دیباگ تخصصی دارد.", "این درس بخشی از «34. Swift Macros» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Macro Testing\nprint(\"Test macro expansion with assertions on generated source\")",
        "Test macro expansion with assertions on generated source",
        "منطق تکراری و قابل‌تولید در زمان کامپایل را به macro بسپار و همیشه تست و تشخیص خطای مناسب برای آن بنویس. (تمرین «Macro Testing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1181,
        "Macro Debugging",
        "Macro Debugging: Macros در Swift کد را در زمان کامپایل تولید یا تغییر می‌دهند و با SwiftSyntax و پلاگین کامپایلر پیاده‌سازی می‌شوند.",
        ["Macro Debugging: Macroها به freestanding و attached تقسیم می‌شوند؛ attached شامل declaration، expression، accessor، member، peer و extension macro است.", "Macro Debugging: پیاده‌سازی macro در پکیج جدا با SwiftSyntax و SwiftCompilerPlugin انجام می‌شود و امکان تست و دیباگ تخصصی دارد.", "این درس بخشی از «34. Swift Macros» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Macro Debugging\nprint(\"Test macro expansion with assertions on generated source\")",
        "Test macro expansion with assertions on generated source",
        "منطق تکراری و قابل‌تولید در زمان کامپایل را به macro بسپار و همیشه تست و تشخیص خطای مناسب برای آن بنویس. (تمرین «Macro Debugging» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1182,
        "Macro Diagnostics",
        "Macro Diagnostics: Macros در Swift کد را در زمان کامپایل تولید یا تغییر می‌دهند و با SwiftSyntax و پلاگین کامپایلر پیاده‌سازی می‌شوند.",
        ["Macro Diagnostics: Macroها به freestanding و attached تقسیم می‌شوند؛ attached شامل declaration، expression، accessor، member، peer و extension macro است.", "Macro Diagnostics: پیاده‌سازی macro در پکیج جدا با SwiftSyntax و SwiftCompilerPlugin انجام می‌شود و امکان تست و دیباگ تخصصی دارد.", "این درس بخشی از «34. Swift Macros» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Macro Diagnostics\nprint(\"Test macro expansion with assertions on generated source\")",
        "Test macro expansion with assertions on generated source",
        "منطق تکراری و قابل‌تولید در زمان کامپایل را به macro بسپار و همیشه تست و تشخیص خطای مناسب برای آن بنویس. (تمرین «Macro Diagnostics» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1183,
        "Custom Macro Development",
        "Custom Macro Development: Macros در Swift کد را در زمان کامپایل تولید یا تغییر می‌دهند و با SwiftSyntax و پلاگین کامپایلر پیاده‌سازی می‌شوند.",
        ["Custom Macro Development: Macroها به freestanding و attached تقسیم می‌شوند؛ attached شامل declaration، expression، accessor، member، peer و extension macro است.", "Custom Macro Development: پیاده‌سازی macro در پکیج جدا با SwiftSyntax و SwiftCompilerPlugin انجام می‌شود و امکان تست و دیباگ تخصصی دارد.", "این درس بخشی از «34. Swift Macros» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Custom Macro Development\nlet checklist = [\"small role\", \"clear diagnostics\", \"expansion tests\"]\\nprint(checklist.joined(separator: \", \"))",
        "small role, clear diagnostics, expansion tests",
        "منطق تکراری و قابل‌تولید در زمان کامپایل را به macro بسپار و همیشه تست و تشخیص خطای مناسب برای آن بنویس. (تمرین «Custom Macro Development» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1184,
        "Macro Best Practices",
        "Macro Best Practices: Macros در Swift کد را در زمان کامپایل تولید یا تغییر می‌دهند و با SwiftSyntax و پلاگین کامپایلر پیاده‌سازی می‌شوند.",
        ["Macro Best Practices: Macroها به freestanding و attached تقسیم می‌شوند؛ attached شامل declaration، expression، accessor، member، peer و extension macro است.", "Macro Best Practices: پیاده‌سازی macro در پکیج جدا با SwiftSyntax و SwiftCompilerPlugin انجام می‌شود و امکان تست و دیباگ تخصصی دارد.", "این درس بخشی از «34. Swift Macros» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Macro Best Practices\nlet checklist = [\"small role\", \"clear diagnostics\", \"expansion tests\"]\\nprint(checklist.joined(separator: \", \"))",
        "small role, clear diagnostics, expansion tests",
        "منطق تکراری و قابل‌تولید در زمان کامپایل را به macro بسپار و همیشه تست و تشخیص خطای مناسب برای آن بنویس. (تمرین «Macro Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
