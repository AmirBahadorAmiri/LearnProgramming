(function () {
    const add = goGroup("Go Variables and Constants");

    add(48, "Go Variables", "در این درس «Go Variables» را در Go بررسی می‌کنیم. این بخش نحوهٔ تعریف متغیر، مقدار صفر، دامنه، سایه‌انداختن و ثابت‌ها را در Go نشان می‌دهد.",
        ["Go Variables: از var برای اعلان صریح و از := برای اعلان کوتاه درون تابع استفاده کنید.","مثال «Go Variables» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","مقدار صفر نوع‌ها، قواعد نام‌گذاری و تفاوت const با متغیر را رعایت کنید."],
        "// Go Variables\npackage main\n\nimport \"fmt\"\n\nvar packageLevel = \"package\"\n\nfunc main() {\n    var name string = \"Go\"\n    count := 3\n    fmt.Println(packageLevel, name, count)\n}",
        "package Go 3",
        "متغیرهای استفاده‌نشده در Go خطای کامپایل می‌دهند؛ از _ برای مقادیر نادیده استفاده کنید.");

    add(49, "Variable Declaration", "در این درس «Variable Declaration» را در Go بررسی می‌کنیم. این بخش نحوهٔ تعریف متغیر، مقدار صفر، دامنه، سایه‌انداختن و ثابت‌ها را در Go نشان می‌دهد.",
        ["Variable Declaration: از var برای اعلان صریح و از := برای اعلان کوتاه درون تابع استفاده کنید.","مثال «Variable Declaration» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","مقدار صفر نوع‌ها، قواعد نام‌گذاری و تفاوت const با متغیر را رعایت کنید."],
        "// Variable Declaration\npackage main\n\nimport \"fmt\"\n\nvar packageLevel = \"package\"\n\nfunc main() {\n    var name string = \"Go\"\n    count := 3\n    fmt.Println(packageLevel, name, count)\n}",
        "package Go 3",
        "متغیرهای استفاده‌نشده در Go خطای کامپایل می‌دهند؛ از _ برای مقادیر نادیده استفاده کنید.");

    add(50, "Short Variable Declaration", "در این درس «Short Variable Declaration» را در Go بررسی می‌کنیم. این بخش نحوهٔ تعریف متغیر، مقدار صفر، دامنه، سایه‌انداختن و ثابت‌ها را در Go نشان می‌دهد.",
        ["Short Variable Declaration: از var برای اعلان صریح و از := برای اعلان کوتاه درون تابع استفاده کنید.","مثال «Short Variable Declaration» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","مقدار صفر نوع‌ها، قواعد نام‌گذاری و تفاوت const با متغیر را رعایت کنید."],
        "// Short Variable Declaration\npackage main\n\nimport \"fmt\"\n\nvar packageLevel = \"package\"\n\nfunc main() {\n    var name string = \"Go\"\n    count := 3\n    fmt.Println(packageLevel, name, count)\n}",
        "package Go 3",
        "متغیرهای استفاده‌نشده در Go خطای کامپایل می‌دهند؛ از _ برای مقادیر نادیده استفاده کنید.");

    add(51, "Declare Multiple Variables", "در این درس «Declare Multiple Variables» را در Go بررسی می‌کنیم. این بخش نحوهٔ تعریف متغیر، مقدار صفر، دامنه، سایه‌انداختن و ثابت‌ها را در Go نشان می‌دهد.",
        ["Declare Multiple Variables: از var برای اعلان صریح و از := برای اعلان کوتاه درون تابع استفاده کنید.","مثال «Declare Multiple Variables» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","مقدار صفر نوع‌ها، قواعد نام‌گذاری و تفاوت const با متغیر را رعایت کنید."],
        "// Declare Multiple Variables\npackage main\n\nimport \"fmt\"\n\nvar packageLevel = \"package\"\n\nfunc main() {\n    var name string = \"Go\"\n    count := 3\n    fmt.Println(packageLevel, name, count)\n}",
        "package Go 3",
        "متغیرهای استفاده‌نشده در Go خطای کامپایل می‌دهند؛ از _ برای مقادیر نادیده استفاده کنید.");

    add(52, "Variable Initialization", "در این درس «Variable Initialization» را در Go بررسی می‌کنیم. این بخش نحوهٔ تعریف متغیر، مقدار صفر، دامنه، سایه‌انداختن و ثابت‌ها را در Go نشان می‌دهد.",
        ["Variable Initialization: از var برای اعلان صریح و از := برای اعلان کوتاه درون تابع استفاده کنید.","مثال «Variable Initialization» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","مقدار صفر نوع‌ها، قواعد نام‌گذاری و تفاوت const با متغیر را رعایت کنید."],
        "// Variable Initialization\npackage main\n\nimport \"fmt\"\n\nvar packageLevel = \"package\"\n\nfunc main() {\n    var name string = \"Go\"\n    count := 3\n    fmt.Println(packageLevel, name, count)\n}",
        "package Go 3",
        "متغیرهای استفاده‌نشده در Go خطای کامپایل می‌دهند؛ از _ برای مقادیر نادیده استفاده کنید.");

    add(53, "Zero Values", "در این درس «Zero Values» را در Go بررسی می‌کنیم. این بخش نحوهٔ تعریف متغیر، مقدار صفر، دامنه، سایه‌انداختن و ثابت‌ها را در Go نشان می‌دهد.",
        ["Zero Values: از var برای اعلان صریح و از := برای اعلان کوتاه درون تابع استفاده کنید.","مثال «Zero Values» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","مقدار صفر نوع‌ها، قواعد نام‌گذاری و تفاوت const با متغیر را رعایت کنید."],
        "// Zero Values\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    var number int\n    var text string\n    var flag bool\n    fmt.Println(number, text == \"\", flag)\n}",
        "0 true false",
        "متغیرهای استفاده‌نشده در Go خطای کامپایل می‌دهند؛ از _ برای مقادیر نادیده استفاده کنید.");

    add(54, "Variable Scope", "در این درس «Variable Scope» را در Go بررسی می‌کنیم. این بخش نحوهٔ تعریف متغیر، مقدار صفر، دامنه، سایه‌انداختن و ثابت‌ها را در Go نشان می‌دهد.",
        ["Variable Scope: از var برای اعلان صریح و از := برای اعلان کوتاه درون تابع استفاده کنید.","مثال «Variable Scope» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","مقدار صفر نوع‌ها، قواعد نام‌گذاری و تفاوت const با متغیر را رعایت کنید."],
        "// Variable Scope\npackage main\n\nimport \"fmt\"\n\nvar packageLevel = \"package\"\n\nfunc main() {\n    var name string = \"Go\"\n    count := 3\n    fmt.Println(packageLevel, name, count)\n}",
        "package Go 3",
        "متغیرهای استفاده‌نشده در Go خطای کامپایل می‌دهند؛ از _ برای مقادیر نادیده استفاده کنید.");

    add(55, "Local Variables", "در این درس «Local Variables» را در Go بررسی می‌کنیم. این بخش نحوهٔ تعریف متغیر، مقدار صفر، دامنه، سایه‌انداختن و ثابت‌ها را در Go نشان می‌دهد.",
        ["Local Variables: از var برای اعلان صریح و از := برای اعلان کوتاه درون تابع استفاده کنید.","مثال «Local Variables» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","مقدار صفر نوع‌ها، قواعد نام‌گذاری و تفاوت const با متغیر را رعایت کنید."],
        "// Local Variables\npackage main\n\nimport \"fmt\"\n\nvar packageLevel = \"package\"\n\nfunc main() {\n    var name string = \"Go\"\n    count := 3\n    fmt.Println(packageLevel, name, count)\n}",
        "package Go 3",
        "متغیرهای استفاده‌نشده در Go خطای کامپایل می‌دهند؛ از _ برای مقادیر نادیده استفاده کنید.");

    add(56, "Package-Level Variables", "در این درس «Package-Level Variables» را در Go بررسی می‌کنیم. این بخش نحوهٔ تعریف متغیر، مقدار صفر، دامنه، سایه‌انداختن و ثابت‌ها را در Go نشان می‌دهد.",
        ["Package-Level Variables: از var برای اعلان صریح و از := برای اعلان کوتاه درون تابع استفاده کنید.","مثال «Package-Level Variables» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","مقدار صفر نوع‌ها، قواعد نام‌گذاری و تفاوت const با متغیر را رعایت کنید."],
        "// Package-Level Variables\npackage main\n\nimport \"fmt\"\n\nvar packageLevel = \"package\"\n\nfunc main() {\n    var name string = \"Go\"\n    count := 3\n    fmt.Println(packageLevel, name, count)\n}",
        "package Go 3",
        "متغیرهای استفاده‌نشده در Go خطای کامپایل می‌دهند؛ از _ برای مقادیر نادیده استفاده کنید.");

    add(57, "Variable Naming Rules", "در این درس «Variable Naming Rules» را در Go بررسی می‌کنیم. این بخش نحوهٔ تعریف متغیر، مقدار صفر، دامنه، سایه‌انداختن و ثابت‌ها را در Go نشان می‌دهد.",
        ["Variable Naming Rules: از var برای اعلان صریح و از := برای اعلان کوتاه درون تابع استفاده کنید.","مثال «Variable Naming Rules» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","مقدار صفر نوع‌ها، قواعد نام‌گذاری و تفاوت const با متغیر را رعایت کنید."],
        "// Variable Naming Rules\npackage main\n\nimport \"fmt\"\n\nvar packageLevel = \"package\"\n\nfunc main() {\n    var name string = \"Go\"\n    count := 3\n    fmt.Println(packageLevel, name, count)\n}",
        "package Go 3",
        "متغیرهای استفاده‌نشده در Go خطای کامپایل می‌دهند؛ از _ برای مقادیر نادیده استفاده کنید.");

    add(58, "Blank Identifier", "در این درس «Blank Identifier» را در Go بررسی می‌کنیم. این بخش نحوهٔ تعریف متغیر، مقدار صفر، دامنه، سایه‌انداختن و ثابت‌ها را در Go نشان می‌دهد.",
        ["Blank Identifier: از var برای اعلان صریح و از := برای اعلان کوتاه درون تابع استفاده کنید.","مثال «Blank Identifier» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","مقدار صفر نوع‌ها، قواعد نام‌گذاری و تفاوت const با متغیر را رعایت کنید."],
        "// Blank Identifier\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    a, b := 1, 2\n    a, b = b, a\n    _, second := 10, 20\n    fmt.Println(a, b, second)\n}",
        "2 1 20",
        "متغیرهای استفاده‌نشده در Go خطای کامپایل می‌دهند؛ از _ برای مقادیر نادیده استفاده کنید.");

    add(59, "Go Constants", "در این درس «Go Constants» را در Go بررسی می‌کنیم. این بخش نحوهٔ تعریف متغیر، مقدار صفر، دامنه، سایه‌انداختن و ثابت‌ها را در Go نشان می‌دهد.",
        ["Go Constants: از var برای اعلان صریح و از := برای اعلان کوتاه درون تابع استفاده کنید.","مثال «Go Constants» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","مقدار صفر نوع‌ها، قواعد نام‌گذاری و تفاوت const با متغیر را رعایت کنید."],
        "// Go Constants\npackage main\n\nimport \"fmt\"\n\nconst (\n    AppName = \"GoCourse\"\n    MaxSize = 10\n)\n\nfunc main() {\n    fmt.Println(AppName, MaxSize * 2)\n}",
        "GoCourse 20",
        "متغیرهای استفاده‌نشده در Go خطای کامپایل می‌دهند؛ از _ برای مقادیر نادیده استفاده کنید.");

    add(60, "Constant Declaration", "در این درس «Constant Declaration» را در Go بررسی می‌کنیم. این بخش نحوهٔ تعریف متغیر، مقدار صفر، دامنه، سایه‌انداختن و ثابت‌ها را در Go نشان می‌دهد.",
        ["Constant Declaration: از var برای اعلان صریح و از := برای اعلان کوتاه درون تابع استفاده کنید.","مثال «Constant Declaration» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","مقدار صفر نوع‌ها، قواعد نام‌گذاری و تفاوت const با متغیر را رعایت کنید."],
        "// Constant Declaration\npackage main\n\nimport \"fmt\"\n\nvar packageLevel = \"package\"\n\nfunc main() {\n    var name string = \"Go\"\n    count := 3\n    fmt.Println(packageLevel, name, count)\n}",
        "package Go 3",
        "متغیرهای استفاده‌نشده در Go خطای کامپایل می‌دهند؛ از _ برای مقادیر نادیده استفاده کنید.");

    add(61, "Typed Constants", "در این درس «Typed Constants» را در Go بررسی می‌کنیم. این بخش نحوهٔ تعریف متغیر، مقدار صفر، دامنه، سایه‌انداختن و ثابت‌ها را در Go نشان می‌دهد.",
        ["Typed Constants: از var برای اعلان صریح و از := برای اعلان کوتاه درون تابع استفاده کنید.","مثال «Typed Constants» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","مقدار صفر نوع‌ها، قواعد نام‌گذاری و تفاوت const با متغیر را رعایت کنید."],
        "// Typed Constants\npackage main\n\nimport \"fmt\"\n\nconst (\n    AppName = \"GoCourse\"\n    MaxSize = 10\n)\n\nfunc main() {\n    fmt.Println(AppName, MaxSize * 2)\n}",
        "GoCourse 20",
        "متغیرهای استفاده‌نشده در Go خطای کامپایل می‌دهند؛ از _ برای مقادیر نادیده استفاده کنید.");

    add(62, "Untyped Constants", "در این درس «Untyped Constants» را در Go بررسی می‌کنیم. این بخش نحوهٔ تعریف متغیر، مقدار صفر، دامنه، سایه‌انداختن و ثابت‌ها را در Go نشان می‌دهد.",
        ["Untyped Constants: از var برای اعلان صریح و از := برای اعلان کوتاه درون تابع استفاده کنید.","مثال «Untyped Constants» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","مقدار صفر نوع‌ها، قواعد نام‌گذاری و تفاوت const با متغیر را رعایت کنید."],
        "// Untyped Constants\npackage main\n\nimport \"fmt\"\n\nconst (\n    AppName = \"GoCourse\"\n    MaxSize = 10\n)\n\nfunc main() {\n    fmt.Println(AppName, MaxSize * 2)\n}",
        "GoCourse 20",
        "متغیرهای استفاده‌نشده در Go خطای کامپایل می‌دهند؛ از _ برای مقادیر نادیده استفاده کنید.");

    add(63, "Constant Expressions", "در این درس «Constant Expressions» را در Go بررسی می‌کنیم. این بخش نحوهٔ تعریف متغیر، مقدار صفر، دامنه، سایه‌انداختن و ثابت‌ها را در Go نشان می‌دهد.",
        ["Constant Expressions: از var برای اعلان صریح و از := برای اعلان کوتاه درون تابع استفاده کنید.","مثال «Constant Expressions» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","مقدار صفر نوع‌ها، قواعد نام‌گذاری و تفاوت const با متغیر را رعایت کنید."],
        "// Constant Expressions\npackage main\n\nimport \"fmt\"\n\nconst (\n    AppName = \"GoCourse\"\n    MaxSize = 10\n)\n\nfunc main() {\n    fmt.Println(AppName, MaxSize * 2)\n}",
        "GoCourse 20",
        "متغیرهای استفاده‌نشده در Go خطای کامپایل می‌دهند؛ از _ برای مقادیر نادیده استفاده کنید.");

    add(64, "iota", "در این درس «iota» را در Go بررسی می‌کنیم. این بخش نحوهٔ تعریف متغیر، مقدار صفر، دامنه، سایه‌انداختن و ثابت‌ها را در Go نشان می‌دهد.",
        ["iota: از var برای اعلان صریح و از := برای اعلان کوتاه درون تابع استفاده کنید.","مثال «iota» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","مقدار صفر نوع‌ها، قواعد نام‌گذاری و تفاوت const با متغیر را رعایت کنید."],
        "// iota\npackage main\n\nimport \"fmt\"\n\nconst (\n    StatusNew = iota\n    StatusActive\n    StatusDone\n)\n\nfunc main() {\n    fmt.Println(StatusNew, StatusActive, StatusDone)\n}",
        "0 1 2",
        "متغیرهای استفاده‌نشده در Go خطای کامپایل می‌دهند؛ از _ برای مقادیر نادیده استفاده کنید.");

    add(65, "Constant Blocks", "در این درس «Constant Blocks» را در Go بررسی می‌کنیم. این بخش نحوهٔ تعریف متغیر، مقدار صفر، دامنه، سایه‌انداختن و ثابت‌ها را در Go نشان می‌دهد.",
        ["Constant Blocks: از var برای اعلان صریح و از := برای اعلان کوتاه درون تابع استفاده کنید.","مثال «Constant Blocks» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","مقدار صفر نوع‌ها، قواعد نام‌گذاری و تفاوت const با متغیر را رعایت کنید."],
        "// Constant Blocks\npackage main\n\nimport \"fmt\"\n\nconst (\n    AppName = \"GoCourse\"\n    MaxSize = 10\n)\n\nfunc main() {\n    fmt.Println(AppName, MaxSize * 2)\n}",
        "GoCourse 20",
        "متغیرهای استفاده‌نشده در Go خطای کامپایل می‌دهند؛ از _ برای مقادیر نادیده استفاده کنید.");

    add(66, "Multiple Assignment", "در این درس «Multiple Assignment» را در Go بررسی می‌کنیم. این بخش نحوهٔ تعریف متغیر، مقدار صفر، دامنه، سایه‌انداختن و ثابت‌ها را در Go نشان می‌دهد.",
        ["Multiple Assignment: از var برای اعلان صریح و از := برای اعلان کوتاه درون تابع استفاده کنید.","مثال «Multiple Assignment» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","مقدار صفر نوع‌ها، قواعد نام‌گذاری و تفاوت const با متغیر را رعایت کنید."],
        "// Multiple Assignment\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    a, b := 1, 2\n    a, b = b, a\n    _, second := 10, 20\n    fmt.Println(a, b, second)\n}",
        "2 1 20",
        "متغیرهای استفاده‌نشده در Go خطای کامپایل می‌دهند؛ از _ برای مقادیر نادیده استفاده کنید.");

    add(67, "Variable Assignment", "در این درس «Variable Assignment» را در Go بررسی می‌کنیم. این بخش نحوهٔ تعریف متغیر، مقدار صفر، دامنه، سایه‌انداختن و ثابت‌ها را در Go نشان می‌دهد.",
        ["Variable Assignment: از var برای اعلان صریح و از := برای اعلان کوتاه درون تابع استفاده کنید.","مثال «Variable Assignment» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","مقدار صفر نوع‌ها، قواعد نام‌گذاری و تفاوت const با متغیر را رعایت کنید."],
        "// Variable Assignment\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    a, b := 1, 2\n    a, b = b, a\n    _, second := 10, 20\n    fmt.Println(a, b, second)\n}",
        "2 1 20",
        "متغیرهای استفاده‌نشده در Go خطای کامپایل می‌دهند؛ از _ برای مقادیر نادیده استفاده کنید.");

    add(68, "Variable Shadowing", "در این درس «Variable Shadowing» را در Go بررسی می‌کنیم. این بخش نحوهٔ تعریف متغیر، مقدار صفر، دامنه، سایه‌انداختن و ثابت‌ها را در Go نشان می‌دهد.",
        ["Variable Shadowing: از var برای اعلان صریح و از := برای اعلان کوتاه درون تابع استفاده کنید.","مثال «Variable Shadowing» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","مقدار صفر نوع‌ها، قواعد نام‌گذاری و تفاوت const با متغیر را رعایت کنید."],
        "// Variable Shadowing\npackage main\n\nimport \"fmt\"\n\nvar packageLevel = \"package\"\n\nfunc main() {\n    var name string = \"Go\"\n    count := 3\n    fmt.Println(packageLevel, name, count)\n}",
        "package Go 3",
        "متغیرهای استفاده‌نشده در Go خطای کامپایل می‌دهند؛ از _ برای مقادیر نادیده استفاده کنید.");

})();
