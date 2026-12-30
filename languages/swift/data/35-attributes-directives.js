(function () {
    const add = swiftGroup("35. Swift Attributes and Compiler Directives");

    add(1185,
        "Swift Attributes",
        "Swift Attributes: Attributeها و دستورهای کامپایلر به Swift اطلاعات اضافی دربارهٔ دسترس‌پذیری، رفتار، بهینه‌سازی و شرط کامپایل می‌دهند.",
        ["Swift Attributes: Attributeهایی مانند @available، @discardableResult، @MainActor، @objc و @propertyWrapper رفتار نوع یا عضو را تغییر می‌دهند.", "Swift Attributes: دستورهای #if، #available، #selector، #keyPath و #warning/#error در زمان کامپایل تصمیم‌گیری و تشخیص می‌دهند.", "این درس بخشی از «35. Swift Attributes and Compiler Directives» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Swift Attributes\n@available(macOS 10.15, *)\\npublic func modernFeature() -> String { \"available\" }\\n@discardableResult\\nfunc compute() -> Int { 42 }\\ncompute()\\nprint(modernFeature())",
        "available",
        "Attributeها را فقط با دلیل مشخص اضافه کن و بررسی‌های کامپایلری را به‌جای کد مردهٔ پیچیده به کار ببر. (تمرین «Swift Attributes» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1186,
        "Declaration Attributes",
        "Declaration Attributes: Attributeها و دستورهای کامپایلر به Swift اطلاعات اضافی دربارهٔ دسترس‌پذیری، رفتار، بهینه‌سازی و شرط کامپایل می‌دهند.",
        ["Declaration Attributes: Attributeهایی مانند @available، @discardableResult، @MainActor، @objc و @propertyWrapper رفتار نوع یا عضو را تغییر می‌دهند.", "Declaration Attributes: دستورهای #if، #available، #selector، #keyPath و #warning/#error در زمان کامپایل تصمیم‌گیری و تشخیص می‌دهند.", "این درس بخشی از «35. Swift Attributes and Compiler Directives» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Declaration Attributes\n@available(macOS 10.15, *)\\npublic func modernFeature() -> String { \"available\" }\\n@discardableResult\\nfunc compute() -> Int { 42 }\\ncompute()\\nprint(modernFeature())",
        "available",
        "Attributeها را فقط با دلیل مشخص اضافه کن و بررسی‌های کامپایلری را به‌جای کد مردهٔ پیچیده به کار ببر. (تمرین «Declaration Attributes» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1187,
        "Type Attributes",
        "Type Attributes: Attributeها و دستورهای کامپایلر به Swift اطلاعات اضافی دربارهٔ دسترس‌پذیری، رفتار، بهینه‌سازی و شرط کامپایل می‌دهند.",
        ["Type Attributes: Attributeهایی مانند @available، @discardableResult، @MainActor، @objc و @propertyWrapper رفتار نوع یا عضو را تغییر می‌دهند.", "Type Attributes: دستورهای #if، #available، #selector، #keyPath و #warning/#error در زمان کامپایل تصمیم‌گیری و تشخیص می‌دهند.", "این درس بخشی از «35. Swift Attributes and Compiler Directives» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Attributes\n@available(macOS 10.15, *)\\npublic func modernFeature() -> String { \"available\" }\\n@discardableResult\\nfunc compute() -> Int { 42 }\\ncompute()\\nprint(modernFeature())",
        "available",
        "Attributeها را فقط با دلیل مشخص اضافه کن و بررسی‌های کامپایلری را به‌جای کد مردهٔ پیچیده به کار ببر. (تمرین «Type Attributes» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1188,
        "Function Attributes",
        "Function Attributes: Attributeها و دستورهای کامپایلر به Swift اطلاعات اضافی دربارهٔ دسترس‌پذیری، رفتار، بهینه‌سازی و شرط کامپایل می‌دهند.",
        ["Function Attributes: Attributeهایی مانند @available، @discardableResult، @MainActor، @objc و @propertyWrapper رفتار نوع یا عضو را تغییر می‌دهند.", "Function Attributes: دستورهای #if، #available، #selector، #keyPath و #warning/#error در زمان کامپایل تصمیم‌گیری و تشخیص می‌دهند.", "این درس بخشی از «35. Swift Attributes and Compiler Directives» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Function Attributes\n@available(macOS 10.15, *)\\npublic func modernFeature() -> String { \"available\" }\\n@discardableResult\\nfunc compute() -> Int { 42 }\\ncompute()\\nprint(modernFeature())",
        "available",
        "Attributeها را فقط با دلیل مشخص اضافه کن و بررسی‌های کامپایلری را به‌جای کد مردهٔ پیچیده به کار ببر. (تمرین «Function Attributes» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1189,
        "Property Attributes",
        "Property Attributes: Attributeها و دستورهای کامپایلر به Swift اطلاعات اضافی دربارهٔ دسترس‌پذیری، رفتار، بهینه‌سازی و شرط کامپایل می‌دهند.",
        ["Property Attributes: Attributeهایی مانند @available، @discardableResult، @MainActor، @objc و @propertyWrapper رفتار نوع یا عضو را تغییر می‌دهند.", "Property Attributes: دستورهای #if، #available، #selector، #keyPath و #warning/#error در زمان کامپایل تصمیم‌گیری و تشخیص می‌دهند.", "این درس بخشی از «35. Swift Attributes and Compiler Directives» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Property Attributes\n@available(macOS 10.15, *)\\npublic func modernFeature() -> String { \"available\" }\\n@discardableResult\\nfunc compute() -> Int { 42 }\\ncompute()\\nprint(modernFeature())",
        "available",
        "Attributeها را فقط با دلیل مشخص اضافه کن و بررسی‌های کامپایلری را به‌جای کد مردهٔ پیچیده به کار ببر. (تمرین «Property Attributes» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1190,
        "Access Control Attributes",
        "Access Control Attributes: Attributeها و دستورهای کامپایلر به Swift اطلاعات اضافی دربارهٔ دسترس‌پذیری، رفتار، بهینه‌سازی و شرط کامپایل می‌دهند.",
        ["Access Control Attributes: Attributeهایی مانند @available، @discardableResult، @MainActor، @objc و @propertyWrapper رفتار نوع یا عضو را تغییر می‌دهند.", "Access Control Attributes: دستورهای #if، #available، #selector، #keyPath و #warning/#error در زمان کامپایل تصمیم‌گیری و تشخیص می‌دهند.", "این درس بخشی از «35. Swift Attributes and Compiler Directives» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Access Control Attributes\n@available(macOS 10.15, *)\\npublic func modernFeature() -> String { \"available\" }\\n@discardableResult\\nfunc compute() -> Int { 42 }\\ncompute()\\nprint(modernFeature())",
        "available",
        "Attributeها را فقط با دلیل مشخص اضافه کن و بررسی‌های کامپایلری را به‌جای کد مردهٔ پیچیده به کار ببر. (تمرین «Access Control Attributes» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1191,
        "@available",
        "@available: Attributeها و دستورهای کامپایلر به Swift اطلاعات اضافی دربارهٔ دسترس‌پذیری، رفتار، بهینه‌سازی و شرط کامپایل می‌دهند.",
        ["@available: Attributeهایی مانند @available، @discardableResult، @MainActor، @objc و @propertyWrapper رفتار نوع یا عضو را تغییر می‌دهند.", "@available: دستورهای #if، #available، #selector، #keyPath و #warning/#error در زمان کامپایل تصمیم‌گیری و تشخیص می‌دهند.", "این درس بخشی از «35. Swift Attributes and Compiler Directives» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// @available\n@available(macOS 14, *)\\nfunc newAPI() -> String { \"new\" }\\nprint(newAPI())",
        "new",
        "Attributeها را فقط با دلیل مشخص اضافه کن و بررسی‌های کامپایلری را به‌جای کد مردهٔ پیچیده به کار ببر. (تمرین «@available» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1192,
        "@unavailable",
        "@unavailable: Attributeها و دستورهای کامپایلر به Swift اطلاعات اضافی دربارهٔ دسترس‌پذیری، رفتار، بهینه‌سازی و شرط کامپایل می‌دهند.",
        ["@unavailable: Attributeهایی مانند @available، @discardableResult، @MainActor، @objc و @propertyWrapper رفتار نوع یا عضو را تغییر می‌دهند.", "@unavailable: دستورهای #if، #available، #selector، #keyPath و #warning/#error در زمان کامپایل تصمیم‌گیری و تشخیص می‌دهند.", "این درس بخشی از «35. Swift Attributes and Compiler Directives» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// @unavailable\n@available(*, unavailable, message: \"Use replacement\")\\nfunc oldAPI() {}\\nprint(\"deprecated API marked unavailable\")",
        "deprecated API marked unavailable",
        "Attributeها را فقط با دلیل مشخص اضافه کن و بررسی‌های کامپایلری را به‌جای کد مردهٔ پیچیده به کار ببر. (تمرین «@unavailable» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1193,
        "@discardableResult",
        "@discardableResult: Attributeها و دستورهای کامپایلر به Swift اطلاعات اضافی دربارهٔ دسترس‌پذیری، رفتار، بهینه‌سازی و شرط کامپایل می‌دهند.",
        ["@discardableResult: Attributeهایی مانند @available، @discardableResult، @MainActor، @objc و @propertyWrapper رفتار نوع یا عضو را تغییر می‌دهند.", "@discardableResult: دستورهای #if، #available، #selector، #keyPath و #warning/#error در زمان کامپایل تصمیم‌گیری و تشخیص می‌دهند.", "این درس بخشی از «35. Swift Attributes and Compiler Directives» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// @discardableResult\n@discardableResult\\nfunc save() -> Bool { true }\\nsave()\\nprint(\"saved\")",
        "saved",
        "Attributeها را فقط با دلیل مشخص اضافه کن و بررسی‌های کامپایلری را به‌جای کد مردهٔ پیچیده به کار ببر. (تمرین «@discardableResult» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1194,
        "@inlinable",
        "@inlinable: Attributeها و دستورهای کامپایلر به Swift اطلاعات اضافی دربارهٔ دسترس‌پذیری، رفتار، بهینه‌سازی و شرط کامپایل می‌دهند.",
        ["@inlinable: Attributeهایی مانند @available، @discardableResult، @MainActor، @objc و @propertyWrapper رفتار نوع یا عضو را تغییر می‌دهند.", "@inlinable: دستورهای #if، #available، #selector، #keyPath و #warning/#error در زمان کامپایل تصمیم‌گیری و تشخیص می‌دهند.", "این درس بخشی از «35. Swift Attributes and Compiler Directives» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// @inlinable\n@inlinable\\npublic func fastAdd(_ a: Int, _ b: Int) -> Int { a + b }\\nprint(fastAdd(2, 3))",
        "5",
        "Attributeها را فقط با دلیل مشخص اضافه کن و بررسی‌های کامپایلری را به‌جای کد مردهٔ پیچیده به کار ببر. (تمرین «@inlinable» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1195,
        "@usableFromInline",
        "@usableFromInline: Attributeها و دستورهای کامپایلر به Swift اطلاعات اضافی دربارهٔ دسترس‌پذیری، رفتار، بهینه‌سازی و شرط کامپایل می‌دهند.",
        ["@usableFromInline: Attributeهایی مانند @available، @discardableResult، @MainActor، @objc و @propertyWrapper رفتار نوع یا عضو را تغییر می‌دهند.", "@usableFromInline: دستورهای #if، #available، #selector، #keyPath و #warning/#error در زمان کامپایل تصمیم‌گیری و تشخیص می‌دهند.", "این درس بخشی از «35. Swift Attributes and Compiler Directives» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// @usableFromInline\n@inlinable\\npublic func fastAdd(_ a: Int, _ b: Int) -> Int { a + b }\\nprint(fastAdd(2, 3))",
        "5",
        "Attributeها را فقط با دلیل مشخص اضافه کن و بررسی‌های کامپایلری را به‌جای کد مردهٔ پیچیده به کار ببر. (تمرین «@usableFromInline» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1196,
        "@inline",
        "@inline: Attributeها و دستورهای کامپایلر به Swift اطلاعات اضافی دربارهٔ دسترس‌پذیری، رفتار، بهینه‌سازی و شرط کامپایل می‌دهند.",
        ["@inline: Attributeهایی مانند @available، @discardableResult، @MainActor، @objc و @propertyWrapper رفتار نوع یا عضو را تغییر می‌دهند.", "@inline: دستورهای #if، #available، #selector، #keyPath و #warning/#error در زمان کامپایل تصمیم‌گیری و تشخیص می‌دهند.", "این درس بخشی از «35. Swift Attributes and Compiler Directives» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// @inline\n@inlinable\\npublic func fastAdd(_ a: Int, _ b: Int) -> Int { a + b }\\nprint(fastAdd(2, 3))",
        "5",
        "Attributeها را فقط با دلیل مشخص اضافه کن و بررسی‌های کامپایلری را به‌جای کد مردهٔ پیچیده به کار ببر. (تمرین «@inline» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1197,
        "@MainActor",
        "@MainActor: Attributeها و دستورهای کامپایلر به Swift اطلاعات اضافی دربارهٔ دسترس‌پذیری، رفتار، بهینه‌سازی و شرط کامپایل می‌دهند.",
        ["@MainActor: Attributeهایی مانند @available، @discardableResult، @MainActor، @objc و @propertyWrapper رفتار نوع یا عضو را تغییر می‌دهند.", "@MainActor: دستورهای #if، #available، #selector، #keyPath و #warning/#error در زمان کامپایل تصمیم‌گیری و تشخیص می‌دهند.", "این درس بخشی از «35. Swift Attributes and Compiler Directives» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// @MainActor\n@MainActor\\nfunc updateUI() -> String { \"updated\" }\\nprint(await updateUI())",
        "updated",
        "Attributeها را فقط با دلیل مشخص اضافه کن و بررسی‌های کامپایلری را به‌جای کد مردهٔ پیچیده به کار ببر. (تمرین «@MainActor» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1198,
        "@Sendable",
        "@Sendable: Attributeها و دستورهای کامپایلر به Swift اطلاعات اضافی دربارهٔ دسترس‌پذیری، رفتار، بهینه‌سازی و شرط کامپایل می‌دهند.",
        ["@Sendable: Attributeهایی مانند @available، @discardableResult، @MainActor، @objc و @propertyWrapper رفتار نوع یا عضو را تغییر می‌دهند.", "@Sendable: دستورهای #if، #available، #selector، #keyPath و #warning/#error در زمان کامپایل تصمیم‌گیری و تشخیص می‌دهند.", "این درس بخشی از «35. Swift Attributes and Compiler Directives» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// @Sendable\nlet action: @Sendable (Int) -> Int = { $0 + 1 }\\nprint(action(1))",
        "2",
        "Attributeها را فقط با دلیل مشخص اضافه کن و بررسی‌های کامپایلری را به‌جای کد مردهٔ پیچیده به کار ببر. (تمرین «@Sendable» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1199,
        "@escaping",
        "@escaping: Attributeها و دستورهای کامپایلر به Swift اطلاعات اضافی دربارهٔ دسترس‌پذیری، رفتار، بهینه‌سازی و شرط کامپایل می‌دهند.",
        ["@escaping: Attributeهایی مانند @available، @discardableResult، @MainActor، @objc و @propertyWrapper رفتار نوع یا عضو را تغییر می‌دهند.", "@escaping: دستورهای #if، #available، #selector، #keyPath و #warning/#error در زمان کامپایل تصمیم‌گیری و تشخیص می‌دهند.", "این درس بخشی از «35. Swift Attributes and Compiler Directives» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// @escaping\nfunc store(_ action: @escaping () -> Int) -> () -> Int { action }\\nprint(store { 5 }())",
        "5",
        "Attributeها را فقط با دلیل مشخص اضافه کن و بررسی‌های کامپایلری را به‌جای کد مردهٔ پیچیده به کار ببر. (تمرین «@escaping» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1200,
        "@autoclosure",
        "@autoclosure: Attributeها و دستورهای کامپایلر به Swift اطلاعات اضافی دربارهٔ دسترس‌پذیری، رفتار، بهینه‌سازی و شرط کامپایل می‌دهند.",
        ["@autoclosure: Attributeهایی مانند @available، @discardableResult، @MainActor، @objc و @propertyWrapper رفتار نوع یا عضو را تغییر می‌دهند.", "@autoclosure: دستورهای #if، #available، #selector، #keyPath و #warning/#error در زمان کامپایل تصمیم‌گیری و تشخیص می‌دهند.", "این درس بخشی از «35. Swift Attributes and Compiler Directives» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// @autoclosure\nfunc evaluate(_ value: @autoclosure () -> Bool) -> Bool { value() }\\nprint(evaluate(3 > 2))",
        "true",
        "Attributeها را فقط با دلیل مشخص اضافه کن و بررسی‌های کامپایلری را به‌جای کد مردهٔ پیچیده به کار ببر. (تمرین «@autoclosure» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1201,
        "@objc",
        "@objc: Attributeها و دستورهای کامپایلر به Swift اطلاعات اضافی دربارهٔ دسترس‌پذیری، رفتار، بهینه‌سازی و شرط کامپایل می‌دهند.",
        ["@objc: Attributeهایی مانند @available، @discardableResult، @MainActor، @objc و @propertyWrapper رفتار نوع یا عضو را تغییر می‌دهند.", "@objc: دستورهای #if، #available، #selector، #keyPath و #warning/#error در زمان کامپایل تصمیم‌گیری و تشخیص می‌دهند.", "این درس بخشی از «35. Swift Attributes and Compiler Directives» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// @objc\n@objc class LegacyButton: NSObject {\\n    @objc func tapped() -> String { \"tapped\" }\\n}\\nprint(LegacyButton().tapped())",
        "tapped",
        "Attributeها را فقط با دلیل مشخص اضافه کن و بررسی‌های کامپایلری را به‌جای کد مردهٔ پیچیده به کار ببر. (تمرین «@objc» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1202,
        "@IBAction",
        "@IBAction: Attributeها و دستورهای کامپایلر به Swift اطلاعات اضافی دربارهٔ دسترس‌پذیری، رفتار، بهینه‌سازی و شرط کامپایل می‌دهند.",
        ["@IBAction: Attributeهایی مانند @available، @discardableResult، @MainActor، @objc و @propertyWrapper رفتار نوع یا عضو را تغییر می‌دهند.", "@IBAction: دستورهای #if، #available، #selector، #keyPath و #warning/#error در زمان کامپایل تصمیم‌گیری و تشخیص می‌دهند.", "این درس بخشی از «35. Swift Attributes and Compiler Directives» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// @IBAction\n@objc class LegacyButton: NSObject {\\n    @objc func tapped() -> String { \"tapped\" }\\n}\\nprint(LegacyButton().tapped())",
        "tapped",
        "Attributeها را فقط با دلیل مشخص اضافه کن و بررسی‌های کامپایلری را به‌جای کد مردهٔ پیچیده به کار ببر. (تمرین «@IBAction» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1203,
        "@IBOutlet",
        "@IBOutlet: Attributeها و دستورهای کامپایلر به Swift اطلاعات اضافی دربارهٔ دسترس‌پذیری، رفتار، بهینه‌سازی و شرط کامپایل می‌دهند.",
        ["@IBOutlet: Attributeهایی مانند @available، @discardableResult، @MainActor، @objc و @propertyWrapper رفتار نوع یا عضو را تغییر می‌دهند.", "@IBOutlet: دستورهای #if، #available، #selector، #keyPath و #warning/#error در زمان کامپایل تصمیم‌گیری و تشخیص می‌دهند.", "این درس بخشی از «35. Swift Attributes and Compiler Directives» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// @IBOutlet\n@objc class LegacyButton: NSObject {\\n    @objc func tapped() -> String { \"tapped\" }\\n}\\nprint(LegacyButton().tapped())",
        "tapped",
        "Attributeها را فقط با دلیل مشخص اضافه کن و بررسی‌های کامپایلری را به‌جای کد مردهٔ پیچیده به کار ببر. (تمرین «@IBOutlet» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1204,
        "@NSManaged",
        "@NSManaged: Attributeها و دستورهای کامپایلر به Swift اطلاعات اضافی دربارهٔ دسترس‌پذیری، رفتار، بهینه‌سازی و شرط کامپایل می‌دهند.",
        ["@NSManaged: Attributeهایی مانند @available، @discardableResult، @MainActor، @objc و @propertyWrapper رفتار نوع یا عضو را تغییر می‌دهند.", "@NSManaged: دستورهای #if، #available، #selector، #keyPath و #warning/#error در زمان کامپایل تصمیم‌گیری و تشخیص می‌دهند.", "این درس بخشی از «35. Swift Attributes and Compiler Directives» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// @NSManaged\n@objc class LegacyButton: NSObject {\\n    @objc func tapped() -> String { \"tapped\" }\\n}\\nprint(LegacyButton().tapped())",
        "tapped",
        "Attributeها را فقط با دلیل مشخص اضافه کن و بررسی‌های کامپایلری را به‌جای کد مردهٔ پیچیده به کار ببر. (تمرین «@NSManaged» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1205,
        "@dynamicMemberLookup",
        "@dynamicMemberLookup: Attributeها و دستورهای کامپایلر به Swift اطلاعات اضافی دربارهٔ دسترس‌پذیری، رفتار، بهینه‌سازی و شرط کامپایل می‌دهند.",
        ["@dynamicMemberLookup: Attributeهایی مانند @available، @discardableResult، @MainActor، @objc و @propertyWrapper رفتار نوع یا عضو را تغییر می‌دهند.", "@dynamicMemberLookup: دستورهای #if، #available، #selector، #keyPath و #warning/#error در زمان کامپایل تصمیم‌گیری و تشخیص می‌دهند.", "این درس بخشی از «35. Swift Attributes and Compiler Directives» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// @dynamicMemberLookup\n@dynamicMemberLookup\\nstruct JSON {\\n    let values: [String: String]\\n    subscript(dynamicMember key: String) -> String? { values[key] }\\n}\\nprint(JSON(values: [\"name\": \"Swift\"]).name ?? \"\")",
        "Swift",
        "Attributeها را فقط با دلیل مشخص اضافه کن و بررسی‌های کامپایلری را به‌جای کد مردهٔ پیچیده به کار ببر. (تمرین «@dynamicMemberLookup» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1206,
        "@dynamicCallable",
        "@dynamicCallable: Attributeها و دستورهای کامپایلر به Swift اطلاعات اضافی دربارهٔ دسترس‌پذیری، رفتار، بهینه‌سازی و شرط کامپایل می‌دهند.",
        ["@dynamicCallable: Attributeهایی مانند @available، @discardableResult، @MainActor، @objc و @propertyWrapper رفتار نوع یا عضو را تغییر می‌دهند.", "@dynamicCallable: دستورهای #if، #available، #selector، #keyPath و #warning/#error در زمان کامپایل تصمیم‌گیری و تشخیص می‌دهند.", "این درس بخشی از «35. Swift Attributes and Compiler Directives» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// @dynamicCallable\n@dynamicMemberLookup\\nstruct JSON {\\n    let values: [String: String]\\n    subscript(dynamicMember key: String) -> String? { values[key] }\\n}\\nprint(JSON(values: [\"name\": \"Swift\"]).name ?? \"\")",
        "Swift",
        "Attributeها را فقط با دلیل مشخص اضافه کن و بررسی‌های کامپایلری را به‌جای کد مردهٔ پیچیده به کار ببر. (تمرین «@dynamicCallable» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1207,
        "@propertyWrapper",
        "@propertyWrapper: Attributeها و دستورهای کامپایلر به Swift اطلاعات اضافی دربارهٔ دسترس‌پذیری، رفتار، بهینه‌سازی و شرط کامپایل می‌دهند.",
        ["@propertyWrapper: Attributeهایی مانند @available، @discardableResult، @MainActor، @objc و @propertyWrapper رفتار نوع یا عضو را تغییر می‌دهند.", "@propertyWrapper: دستورهای #if، #available، #selector، #keyPath و #warning/#error در زمان کامپایل تصمیم‌گیری و تشخیص می‌دهند.", "این درس بخشی از «35. Swift Attributes and Compiler Directives» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// @propertyWrapper\n@propertyWrapper\\nstruct Uppercased {\\n    var wrappedValue: String\\n}\\n@resultBuilder\\nstruct TextBuilder {\\n    static func buildBlock(_ parts: String...) -> String { parts.joined() }\\n}\\nstruct Label { @Uppercased var text = \"swift\" }\\nprint(Label().text)",
        "swift",
        "Attributeها را فقط با دلیل مشخص اضافه کن و بررسی‌های کامپایلری را به‌جای کد مردهٔ پیچیده به کار ببر. (تمرین «@propertyWrapper» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1208,
        "@resultBuilder",
        "@resultBuilder: Attributeها و دستورهای کامپایلر به Swift اطلاعات اضافی دربارهٔ دسترس‌پذیری، رفتار، بهینه‌سازی و شرط کامپایل می‌دهند.",
        ["@resultBuilder: Attributeهایی مانند @available، @discardableResult، @MainActor، @objc و @propertyWrapper رفتار نوع یا عضو را تغییر می‌دهند.", "@resultBuilder: دستورهای #if، #available، #selector، #keyPath و #warning/#error در زمان کامپایل تصمیم‌گیری و تشخیص می‌دهند.", "این درس بخشی از «35. Swift Attributes and Compiler Directives» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// @resultBuilder\n@propertyWrapper\\nstruct Uppercased {\\n    var wrappedValue: String\\n}\\n@resultBuilder\\nstruct TextBuilder {\\n    static func buildBlock(_ parts: String...) -> String { parts.joined() }\\n}\\nstruct Label { @Uppercased var text = \"swift\" }\\nprint(Label().text)",
        "swift",
        "Attributeها را فقط با دلیل مشخص اضافه کن و بررسی‌های کامپایلری را به‌جای کد مردهٔ پیچیده به کار ببر. (تمرین «@resultBuilder» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1209,
        "@frozen",
        "@frozen: Attributeها و دستورهای کامپایلر به Swift اطلاعات اضافی دربارهٔ دسترس‌پذیری، رفتار، بهینه‌سازی و شرط کامپایل می‌دهند.",
        ["@frozen: Attributeهایی مانند @available، @discardableResult، @MainActor، @objc و @propertyWrapper رفتار نوع یا عضو را تغییر می‌دهند.", "@frozen: دستورهای #if، #available، #selector، #keyPath و #warning/#error در زمان کامپایل تصمیم‌گیری و تشخیص می‌دهند.", "این درس بخشی از «35. Swift Attributes and Compiler Directives» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// @frozen\n@frozen enum Stable { case a, b }\\nprint(Stable.a, Stable.b)",
        "a b",
        "Attributeها را فقط با دلیل مشخص اضافه کن و بررسی‌های کامپایلری را به‌جای کد مردهٔ پیچیده به کار ببر. (تمرین «@frozen» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1210,
        "@nonobjc",
        "@nonobjc: Attributeها و دستورهای کامپایلر به Swift اطلاعات اضافی دربارهٔ دسترس‌پذیری، رفتار، بهینه‌سازی و شرط کامپایل می‌دهند.",
        ["@nonobjc: Attributeهایی مانند @available، @discardableResult، @MainActor، @objc و @propertyWrapper رفتار نوع یا عضو را تغییر می‌دهند.", "@nonobjc: دستورهای #if، #available، #selector، #keyPath و #warning/#error در زمان کامپایل تصمیم‌گیری و تشخیص می‌دهند.", "این درس بخشی از «35. Swift Attributes and Compiler Directives» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// @nonobjc\n@frozen enum Stable { case a, b }\\nprint(Stable.a, Stable.b)",
        "a b",
        "Attributeها را فقط با دلیل مشخص اضافه کن و بررسی‌های کامپایلری را به‌جای کد مردهٔ پیچیده به کار ببر. (تمرین «@nonobjc» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1211,
        "@preconcurrency",
        "@preconcurrency: Attributeها و دستورهای کامپایلر به Swift اطلاعات اضافی دربارهٔ دسترس‌پذیری، رفتار، بهینه‌سازی و شرط کامپایل می‌دهند.",
        ["@preconcurrency: Attributeهایی مانند @available، @discardableResult، @MainActor، @objc و @propertyWrapper رفتار نوع یا عضو را تغییر می‌دهند.", "@preconcurrency: دستورهای #if، #available، #selector، #keyPath و #warning/#error در زمان کامپایل تصمیم‌گیری و تشخیص می‌دهند.", "این درس بخشی از «35. Swift Attributes and Compiler Directives» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// @preconcurrency\n@frozen enum Stable { case a, b }\\nprint(Stable.a, Stable.b)",
        "a b",
        "Attributeها را فقط با دلیل مشخص اضافه کن و بررسی‌های کامپایلری را به‌جای کد مردهٔ پیچیده به کار ببر. (تمرین «@preconcurrency» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1212,
        "@unchecked",
        "@unchecked: Attributeها و دستورهای کامپایلر به Swift اطلاعات اضافی دربارهٔ دسترس‌پذیری، رفتار، بهینه‌سازی و شرط کامپایل می‌دهند.",
        ["@unchecked: Attributeهایی مانند @available، @discardableResult، @MainActor، @objc و @propertyWrapper رفتار نوع یا عضو را تغییر می‌دهند.", "@unchecked: دستورهای #if، #available، #selector، #keyPath و #warning/#error در زمان کامپایل تصمیم‌گیری و تشخیص می‌دهند.", "این درس بخشی از «35. Swift Attributes and Compiler Directives» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// @unchecked\n@frozen enum Stable { case a, b }\\nprint(Stable.a, Stable.b)",
        "a b",
        "Attributeها را فقط با دلیل مشخص اضافه کن و بررسی‌های کامپایلری را به‌جای کد مردهٔ پیچیده به کار ببر. (تمرین «@unchecked» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1213,
        "@unknown",
        "@unknown: Attributeها و دستورهای کامپایلر به Swift اطلاعات اضافی دربارهٔ دسترس‌پذیری، رفتار، بهینه‌سازی و شرط کامپایل می‌دهند.",
        ["@unknown: Attributeهایی مانند @available، @discardableResult، @MainActor، @objc و @propertyWrapper رفتار نوع یا عضو را تغییر می‌دهند.", "@unknown: دستورهای #if، #available، #selector، #keyPath و #warning/#error در زمان کامپایل تصمیم‌گیری و تشخیص می‌دهند.", "این درس بخشی از «35. Swift Attributes and Compiler Directives» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// @unknown\n@frozen enum Stable { case a, b }\\nprint(Stable.a, Stable.b)",
        "a b",
        "Attributeها را فقط با دلیل مشخص اضافه کن و بررسی‌های کامپایلری را به‌جای کد مردهٔ پیچیده به کار ببر. (تمرین «@unknown» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1214,
        "@retroactive",
        "@retroactive: Attributeها و دستورهای کامپایلر به Swift اطلاعات اضافی دربارهٔ دسترس‌پذیری، رفتار، بهینه‌سازی و شرط کامپایل می‌دهند.",
        ["@retroactive: Attributeهایی مانند @available، @discardableResult، @MainActor، @objc و @propertyWrapper رفتار نوع یا عضو را تغییر می‌دهند.", "@retroactive: دستورهای #if، #available، #selector، #keyPath و #warning/#error در زمان کامپایل تصمیم‌گیری و تشخیص می‌دهند.", "این درس بخشی از «35. Swift Attributes and Compiler Directives» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// @retroactive\n@frozen enum Stable { case a, b }\\nprint(Stable.a, Stable.b)",
        "a b",
        "Attributeها را فقط با دلیل مشخص اضافه کن و بررسی‌های کامپایلری را به‌جای کد مردهٔ پیچیده به کار ببر. (تمرین «@retroactive» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1215,
        "@convention",
        "@convention: Attributeها و دستورهای کامپایلر به Swift اطلاعات اضافی دربارهٔ دسترس‌پذیری، رفتار، بهینه‌سازی و شرط کامپایل می‌دهند.",
        ["@convention: Attributeهایی مانند @available، @discardableResult، @MainActor، @objc و @propertyWrapper رفتار نوع یا عضو را تغییر می‌دهند.", "@convention: دستورهای #if، #available، #selector، #keyPath و #warning/#error در زمان کامپایل تصمیم‌گیری و تشخیص می‌دهند.", "این درس بخشی از «35. Swift Attributes and Compiler Directives» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// @convention\n@frozen enum Stable { case a, b }\\nprint(Stable.a, Stable.b)",
        "a b",
        "Attributeها را فقط با دلیل مشخص اضافه کن و بررسی‌های کامپایلری را به‌جای کد مردهٔ پیچیده به کار ببر. (تمرین «@convention» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1216,
        "#if Directive",
        "#if Directive: Attributeها و دستورهای کامپایلر به Swift اطلاعات اضافی دربارهٔ دسترس‌پذیری، رفتار، بهینه‌سازی و شرط کامپایل می‌دهند.",
        ["#if Directive: Attributeهایی مانند @available، @discardableResult، @MainActor، @objc و @propertyWrapper رفتار نوع یا عضو را تغییر می‌دهند.", "#if Directive: دستورهای #if، #available، #selector، #keyPath و #warning/#error در زمان کامپایل تصمیم‌گیری و تشخیص می‌دهند.", "این درس بخشی از «35. Swift Attributes and Compiler Directives» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// #if Directive\n#if DEBUG\\nprint(\"debug\")\\n#elseif RELEASE\\nprint(\"release\")\\n#else\\nprint(\"default\")\\n#endif",
        "default",
        "Attributeها را فقط با دلیل مشخص اضافه کن و بررسی‌های کامپایلری را به‌جای کد مردهٔ پیچیده به کار ببر. (تمرین «#if Directive» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1217,
        "#elseif Directive",
        "#elseif Directive: Attributeها و دستورهای کامپایلر به Swift اطلاعات اضافی دربارهٔ دسترس‌پذیری، رفتار، بهینه‌سازی و شرط کامپایل می‌دهند.",
        ["#elseif Directive: Attributeهایی مانند @available، @discardableResult، @MainActor، @objc و @propertyWrapper رفتار نوع یا عضو را تغییر می‌دهند.", "#elseif Directive: دستورهای #if، #available، #selector، #keyPath و #warning/#error در زمان کامپایل تصمیم‌گیری و تشخیص می‌دهند.", "این درس بخشی از «35. Swift Attributes and Compiler Directives» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// #elseif Directive\n#if DEBUG\\nprint(\"debug\")\\n#elseif RELEASE\\nprint(\"release\")\\n#else\\nprint(\"default\")\\n#endif",
        "default",
        "Attributeها را فقط با دلیل مشخص اضافه کن و بررسی‌های کامپایلری را به‌جای کد مردهٔ پیچیده به کار ببر. (تمرین «#elseif Directive» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1218,
        "#else Directive",
        "#else Directive: Attributeها و دستورهای کامپایلر به Swift اطلاعات اضافی دربارهٔ دسترس‌پذیری، رفتار، بهینه‌سازی و شرط کامپایل می‌دهند.",
        ["#else Directive: Attributeهایی مانند @available، @discardableResult، @MainActor، @objc و @propertyWrapper رفتار نوع یا عضو را تغییر می‌دهند.", "#else Directive: دستورهای #if، #available، #selector، #keyPath و #warning/#error در زمان کامپایل تصمیم‌گیری و تشخیص می‌دهند.", "این درس بخشی از «35. Swift Attributes and Compiler Directives» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// #else Directive\n#if DEBUG\\nprint(\"debug\")\\n#elseif RELEASE\\nprint(\"release\")\\n#else\\nprint(\"default\")\\n#endif",
        "default",
        "Attributeها را فقط با دلیل مشخص اضافه کن و بررسی‌های کامپایلری را به‌جای کد مردهٔ پیچیده به کار ببر. (تمرین «#else Directive» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1219,
        "#endif Directive",
        "#endif Directive: Attributeها و دستورهای کامپایلر به Swift اطلاعات اضافی دربارهٔ دسترس‌پذیری، رفتار، بهینه‌سازی و شرط کامپایل می‌دهند.",
        ["#endif Directive: Attributeهایی مانند @available، @discardableResult، @MainActor، @objc و @propertyWrapper رفتار نوع یا عضو را تغییر می‌دهند.", "#endif Directive: دستورهای #if، #available، #selector، #keyPath و #warning/#error در زمان کامپایل تصمیم‌گیری و تشخیص می‌دهند.", "این درس بخشی از «35. Swift Attributes and Compiler Directives» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// #endif Directive\n#if DEBUG\\nprint(\"debug\")\\n#elseif RELEASE\\nprint(\"release\")\\n#else\\nprint(\"default\")\\n#endif",
        "default",
        "Attributeها را فقط با دلیل مشخص اضافه کن و بررسی‌های کامپایلری را به‌جای کد مردهٔ پیچیده به کار ببر. (تمرین «#endif Directive» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1220,
        "#available Directive",
        "#available Directive: Attributeها و دستورهای کامپایلر به Swift اطلاعات اضافی دربارهٔ دسترس‌پذیری، رفتار، بهینه‌سازی و شرط کامپایل می‌دهند.",
        ["#available Directive: Attributeهایی مانند @available، @discardableResult، @MainActor، @objc و @propertyWrapper رفتار نوع یا عضو را تغییر می‌دهند.", "#available Directive: دستورهای #if، #available، #selector، #keyPath و #warning/#error در زمان کامپایل تصمیم‌گیری و تشخیص می‌دهند.", "این درس بخشی از «35. Swift Attributes and Compiler Directives» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// #available Directive\nif #available(macOS 14, *) {\\n    print(\"available\")\\n} else {\\n    print(\"fallback\")\\n}",
        "available",
        "Attributeها را فقط با دلیل مشخص اضافه کن و بررسی‌های کامپایلری را به‌جای کد مردهٔ پیچیده به کار ببر. (تمرین «#available Directive» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1221,
        "#unavailable Directive",
        "#unavailable Directive: Attributeها و دستورهای کامپایلر به Swift اطلاعات اضافی دربارهٔ دسترس‌پذیری، رفتار، بهینه‌سازی و شرط کامپایل می‌دهند.",
        ["#unavailable Directive: Attributeهایی مانند @available، @discardableResult، @MainActor، @objc و @propertyWrapper رفتار نوع یا عضو را تغییر می‌دهند.", "#unavailable Directive: دستورهای #if، #available، #selector، #keyPath و #warning/#error در زمان کامپایل تصمیم‌گیری و تشخیص می‌دهند.", "این درس بخشی از «35. Swift Attributes and Compiler Directives» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// #unavailable Directive\nif #available(macOS 14, *) {\\n    print(\"available\")\\n} else {\\n    print(\"fallback\")\\n}",
        "available",
        "Attributeها را فقط با دلیل مشخص اضافه کن و بررسی‌های کامپایلری را به‌جای کد مردهٔ پیچیده به کار ببر. (تمرین «#unavailable Directive» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1222,
        "#selector Directive",
        "#selector Directive: Attributeها و دستورهای کامپایلر به Swift اطلاعات اضافی دربارهٔ دسترس‌پذیری، رفتار، بهینه‌سازی و شرط کامپایل می‌دهند.",
        ["#selector Directive: Attributeهایی مانند @available، @discardableResult، @MainActor، @objc و @propertyWrapper رفتار نوع یا عضو را تغییر می‌دهند.", "#selector Directive: دستورهای #if، #available، #selector، #keyPath و #warning/#error در زمان کامپایل تصمیم‌گیری و تشخیص می‌دهند.", "این درس بخشی از «35. Swift Attributes and Compiler Directives» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// #selector Directive\nclass Target: NSObject {\\n    @objc func action() {}\\n    var name = \"Swift\"\\n}\\nlet selector = #selector(Target.action)\\nlet path = \\\\Target.name\\nprint(selector, path)",
        "action Swift",
        "Attributeها را فقط با دلیل مشخص اضافه کن و بررسی‌های کامپایلری را به‌جای کد مردهٔ پیچیده به کار ببر. (تمرین «#selector Directive» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1223,
        "#keyPath Directive",
        "#keyPath Directive: Attributeها و دستورهای کامپایلر به Swift اطلاعات اضافی دربارهٔ دسترس‌پذیری، رفتار، بهینه‌سازی و شرط کامپایل می‌دهند.",
        ["#keyPath Directive: Attributeهایی مانند @available، @discardableResult، @MainActor، @objc و @propertyWrapper رفتار نوع یا عضو را تغییر می‌دهند.", "#keyPath Directive: دستورهای #if، #available، #selector، #keyPath و #warning/#error در زمان کامپایل تصمیم‌گیری و تشخیص می‌دهند.", "این درس بخشی از «35. Swift Attributes and Compiler Directives» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// #keyPath Directive\nclass Target: NSObject {\\n    @objc func action() {}\\n    var name = \"Swift\"\\n}\\nlet selector = #selector(Target.action)\\nlet path = \\\\Target.name\\nprint(selector, path)",
        "action Swift",
        "Attributeها را فقط با دلیل مشخص اضافه کن و بررسی‌های کامپایلری را به‌جای کد مردهٔ پیچیده به کار ببر. (تمرین «#keyPath Directive» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1224,
        "#function Directive",
        "#function Directive: Attributeها و دستورهای کامپایلر به Swift اطلاعات اضافی دربارهٔ دسترس‌پذیری، رفتار، بهینه‌سازی و شرط کامپایل می‌دهند.",
        ["#function Directive: Attributeهایی مانند @available، @discardableResult، @MainActor، @objc و @propertyWrapper رفتار نوع یا عضو را تغییر می‌دهند.", "#function Directive: دستورهای #if، #available، #selector، #keyPath و #warning/#error در زمان کامپایل تصمیم‌گیری و تشخیص می‌دهند.", "این درس بخشی از «35. Swift Attributes and Compiler Directives» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// #function Directive\nfunc location() -> String {\\n    \"\\#function in \\#file\"\\n}\\nprint(location().hasPrefix(\"location in \"))",
        "true",
        "Attributeها را فقط با دلیل مشخص اضافه کن و بررسی‌های کامپایلری را به‌جای کد مردهٔ پیچیده به کار ببر. (تمرین «#function Directive» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1225,
        "#file Directive",
        "#file Directive: Attributeها و دستورهای کامپایلر به Swift اطلاعات اضافی دربارهٔ دسترس‌پذیری، رفتار، بهینه‌سازی و شرط کامپایل می‌دهند.",
        ["#file Directive: Attributeهایی مانند @available، @discardableResult، @MainActor، @objc و @propertyWrapper رفتار نوع یا عضو را تغییر می‌دهند.", "#file Directive: دستورهای #if، #available، #selector، #keyPath و #warning/#error در زمان کامپایل تصمیم‌گیری و تشخیص می‌دهند.", "این درس بخشی از «35. Swift Attributes and Compiler Directives» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// #file Directive\nfunc location() -> String {\\n    \"\\#function in \\#file\"\\n}\\nprint(location().hasPrefix(\"location in \"))",
        "true",
        "Attributeها را فقط با دلیل مشخص اضافه کن و بررسی‌های کامپایلری را به‌جای کد مردهٔ پیچیده به کار ببر. (تمرین «#file Directive» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1226,
        "#line Directive",
        "#line Directive: Attributeها و دستورهای کامپایلر به Swift اطلاعات اضافی دربارهٔ دسترس‌پذیری، رفتار، بهینه‌سازی و شرط کامپایل می‌دهند.",
        ["#line Directive: Attributeهایی مانند @available، @discardableResult، @MainActor، @objc و @propertyWrapper رفتار نوع یا عضو را تغییر می‌دهند.", "#line Directive: دستورهای #if، #available، #selector، #keyPath و #warning/#error در زمان کامپایل تصمیم‌گیری و تشخیص می‌دهند.", "این درس بخشی از «35. Swift Attributes and Compiler Directives» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// #line Directive\nfunc location() -> String {\\n    \"\\#function in \\#file\"\\n}\\nprint(location().hasPrefix(\"location in \"))",
        "true",
        "Attributeها را فقط با دلیل مشخص اضافه کن و بررسی‌های کامپایلری را به‌جای کد مردهٔ پیچیده به کار ببر. (تمرین «#line Directive» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1227,
        "#column Directive",
        "#column Directive: Attributeها و دستورهای کامپایلر به Swift اطلاعات اضافی دربارهٔ دسترس‌پذیری، رفتار، بهینه‌سازی و شرط کامپایل می‌دهند.",
        ["#column Directive: Attributeهایی مانند @available، @discardableResult، @MainActor، @objc و @propertyWrapper رفتار نوع یا عضو را تغییر می‌دهند.", "#column Directive: دستورهای #if، #available، #selector، #keyPath و #warning/#error در زمان کامپایل تصمیم‌گیری و تشخیص می‌دهند.", "این درس بخشی از «35. Swift Attributes and Compiler Directives» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// #column Directive\nfunc location() -> String {\\n    \"\\#function in \\#file\"\\n}\\nprint(location().hasPrefix(\"location in \"))",
        "true",
        "Attributeها را فقط با دلیل مشخص اضافه کن و بررسی‌های کامپایلری را به‌جای کد مردهٔ پیچیده به کار ببر. (تمرین «#column Directive» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1228,
        "#warning Directive",
        "#warning Directive: Attributeها و دستورهای کامپایلر به Swift اطلاعات اضافی دربارهٔ دسترس‌پذیری، رفتار، بهینه‌سازی و شرط کامپایل می‌دهند.",
        ["#warning Directive: Attributeهایی مانند @available، @discardableResult، @MainActor، @objc و @propertyWrapper رفتار نوع یا عضو را تغییر می‌دهند.", "#warning Directive: دستورهای #if، #available، #selector، #keyPath و #warning/#error در زمان کامپایل تصمیم‌گیری و تشخیص می‌دهند.", "این درس بخشی از «35. Swift Attributes and Compiler Directives» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// #warning Directive\n#sourceLocation(file: \"Demo.swift\", line: 1)\\nlet file = #file\\n#sourceLocation()\\nprint(file)",
        "Demo.swift",
        "Attributeها را فقط با دلیل مشخص اضافه کن و بررسی‌های کامپایلری را به‌جای کد مردهٔ پیچیده به کار ببر. (تمرین «#warning Directive» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1229,
        "#error Directive",
        "#error Directive: Attributeها و دستورهای کامپایلر به Swift اطلاعات اضافی دربارهٔ دسترس‌پذیری، رفتار، بهینه‌سازی و شرط کامپایل می‌دهند.",
        ["#error Directive: Attributeهایی مانند @available، @discardableResult، @MainActor، @objc و @propertyWrapper رفتار نوع یا عضو را تغییر می‌دهند.", "#error Directive: دستورهای #if، #available، #selector، #keyPath و #warning/#error در زمان کامپایل تصمیم‌گیری و تشخیص می‌دهند.", "این درس بخشی از «35. Swift Attributes and Compiler Directives» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// #error Directive\n#sourceLocation(file: \"Demo.swift\", line: 1)\\nlet file = #file\\n#sourceLocation()\\nprint(file)",
        "Demo.swift",
        "Attributeها را فقط با دلیل مشخص اضافه کن و بررسی‌های کامپایلری را به‌جای کد مردهٔ پیچیده به کار ببر. (تمرین «#error Directive» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1230,
        "#sourceLocation Directive",
        "#sourceLocation Directive: Attributeها و دستورهای کامپایلر به Swift اطلاعات اضافی دربارهٔ دسترس‌پذیری، رفتار، بهینه‌سازی و شرط کامپایل می‌دهند.",
        ["#sourceLocation Directive: Attributeهایی مانند @available، @discardableResult، @MainActor، @objc و @propertyWrapper رفتار نوع یا عضو را تغییر می‌دهند.", "#sourceLocation Directive: دستورهای #if، #available، #selector، #keyPath و #warning/#error در زمان کامپایل تصمیم‌گیری و تشخیص می‌دهند.", "این درس بخشی از «35. Swift Attributes and Compiler Directives» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// #sourceLocation Directive\n#sourceLocation(file: \"Demo.swift\", line: 1)\\nlet file = #file\\n#sourceLocation()\\nprint(file)",
        "Demo.swift",
        "Attributeها را فقط با دلیل مشخص اضافه کن و بررسی‌های کامپایلری را به‌جای کد مردهٔ پیچیده به کار ببر. (تمرین «#sourceLocation Directive» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1231,
        "Compiler Directives Best Practices",
        "Compiler Directives Best Practices: Attributeها و دستورهای کامپایلر به Swift اطلاعات اضافی دربارهٔ دسترس‌پذیری، رفتار، بهینه‌سازی و شرط کامپایل می‌دهند.",
        ["Compiler Directives Best Practices: Attributeهایی مانند @available، @discardableResult، @MainActor، @objc و @propertyWrapper رفتار نوع یا عضو را تغییر می‌دهند.", "Compiler Directives Best Practices: دستورهای #if، #available، #selector، #keyPath و #warning/#error در زمان کامپایل تصمیم‌گیری و تشخیص می‌دهند.", "این درس بخشی از «35. Swift Attributes and Compiler Directives» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Compiler Directives Best Practices\n#if os(macOS) || os(iOS) || os(Linux)\\nprint(\"supported platform\")\\n#endif",
        "supported platform",
        "Attributeها را فقط با دلیل مشخص اضافه کن و بررسی‌های کامپایلری را به‌جای کد مردهٔ پیچیده به کار ببر. (تمرین «Compiler Directives Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
