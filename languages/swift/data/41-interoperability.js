(function () {
    const add = swiftGroup("41. Swift Interoperability");

    add(1447,
        "Swift Interoperability",
        "Swift Interoperability: Swift با Objective-C، C و C++ و تا حدی زبان‌های دیگر از طریق bridging، ماژول‌ها و pointerها تعامل می‌کند.",
        ["Swift Interoperability: Objective-C با @objc، NSObject، bridging header و nullability به Swift می‌آید و @objcMembers و dynamic دسترسی را گسترش می‌دهند.", "Swift Interoperability: C با pointerهای Unsafe، struct/enum/function و callbackها در دسترس است و C++ Interop اعلان‌های C++ را به Swift می‌آورد.", "این درس بخشی از «41. Swift Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Swift Interoperability\nlet languages = [\"Objective-C\", \"C\", \"C++\"]\\nprint(\"Swift interops with\", languages.joined(separator: \", \"))",
        "Swift interops with Objective-C, C, C++",
        "در مرزهای interop مالکیت حافظه و nullability را دقیق مشخص کن و تا حد ممکن لایهٔ Swift ایمن دور کد خارجی بساز. (تمرین «Swift Interoperability» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1448,
        "Objective-C Interoperability",
        "Objective-C Interoperability: Swift با Objective-C، C و C++ و تا حدی زبان‌های دیگر از طریق bridging، ماژول‌ها و pointerها تعامل می‌کند.",
        ["Objective-C Interoperability: Objective-C با @objc، NSObject، bridging header و nullability به Swift می‌آید و @objcMembers و dynamic دسترسی را گسترش می‌دهند.", "Objective-C Interoperability: C با pointerهای Unsafe، struct/enum/function و callbackها در دسترس است و C++ Interop اعلان‌های C++ را به Swift می‌آورد.", "این درس بخشی از «41. Swift Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Objective-C Interoperability\nimport Foundation\\n@objc class Bridge: NSObject {\\n    @objc func message() -> String { \"from Swift\" }\\n}\\nprint(Bridge().message())",
        "from Swift",
        "در مرزهای interop مالکیت حافظه و nullability را دقیق مشخص کن و تا حد ممکن لایهٔ Swift ایمن دور کد خارجی بساز. (تمرین «Objective-C Interoperability» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1449,
        "Swift and Objective-C",
        "Swift and Objective-C: Swift با Objective-C، C و C++ و تا حدی زبان‌های دیگر از طریق bridging، ماژول‌ها و pointerها تعامل می‌کند.",
        ["Swift and Objective-C: Objective-C با @objc، NSObject، bridging header و nullability به Swift می‌آید و @objcMembers و dynamic دسترسی را گسترش می‌دهند.", "Swift and Objective-C: C با pointerهای Unsafe، struct/enum/function و callbackها در دسترس است و C++ Interop اعلان‌های C++ را به Swift می‌آورد.", "این درس بخشی از «41. Swift Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Swift and Objective-C\nimport Foundation\\n@objc class Bridge: NSObject {\\n    @objc func message() -> String { \"from Swift\" }\\n}\\nprint(Bridge().message())",
        "from Swift",
        "در مرزهای interop مالکیت حافظه و nullability را دقیق مشخص کن و تا حد ممکن لایهٔ Swift ایمن دور کد خارجی بساز. (تمرین «Swift and Objective-C» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1450,
        "Calling Objective-C from Swift",
        "Calling Objective-C from Swift: Swift با Objective-C، C و C++ و تا حدی زبان‌های دیگر از طریق bridging، ماژول‌ها و pointerها تعامل می‌کند.",
        ["Calling Objective-C from Swift: Objective-C با @objc، NSObject، bridging header و nullability به Swift می‌آید و @objcMembers و dynamic دسترسی را گسترش می‌دهند.", "Calling Objective-C from Swift: C با pointerهای Unsafe، struct/enum/function و callbackها در دسترس است و C++ Interop اعلان‌های C++ را به Swift می‌آورد.", "این درس بخشی از «41. Swift Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Calling Objective-C from Swift\nimport Foundation\\n@objc class Bridge: NSObject {\\n    @objc func message() -> String { \"from Swift\" }\\n}\\nprint(Bridge().message())",
        "from Swift",
        "در مرزهای interop مالکیت حافظه و nullability را دقیق مشخص کن و تا حد ممکن لایهٔ Swift ایمن دور کد خارجی بساز. (تمرین «Calling Objective-C from Swift» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1451,
        "Calling Swift from Objective-C",
        "Calling Swift from Objective-C: Swift با Objective-C، C و C++ و تا حدی زبان‌های دیگر از طریق bridging، ماژول‌ها و pointerها تعامل می‌کند.",
        ["Calling Swift from Objective-C: Objective-C با @objc، NSObject، bridging header و nullability به Swift می‌آید و @objcMembers و dynamic دسترسی را گسترش می‌دهند.", "Calling Swift from Objective-C: C با pointerهای Unsafe، struct/enum/function و callbackها در دسترس است و C++ Interop اعلان‌های C++ را به Swift می‌آورد.", "این درس بخشی از «41. Swift Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Calling Swift from Objective-C\nimport Foundation\\n@objc class Bridge: NSObject {\\n    @objc func message() -> String { \"from Swift\" }\\n}\\nprint(Bridge().message())",
        "from Swift",
        "در مرزهای interop مالکیت حافظه و nullability را دقیق مشخص کن و تا حد ممکن لایهٔ Swift ایمن دور کد خارجی بساز. (تمرین «Calling Swift from Objective-C» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1452,
        "Objective-C Runtime",
        "Objective-C Runtime: Swift با Objective-C، C و C++ و تا حدی زبان‌های دیگر از طریق bridging، ماژول‌ها و pointerها تعامل می‌کند.",
        ["Objective-C Runtime: Objective-C با @objc، NSObject، bridging header و nullability به Swift می‌آید و @objcMembers و dynamic دسترسی را گسترش می‌دهند.", "Objective-C Runtime: C با pointerهای Unsafe، struct/enum/function و callbackها در دسترس است و C++ Interop اعلان‌های C++ را به Swift می‌آورد.", "این درس بخشی از «41. Swift Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Objective-C Runtime\nimport Foundation\\n@objcMembers class Legacy: NSObject {\\n    dynamic func value() -> Int { 7 }\\n}\\nprint(Legacy().value())",
        "7",
        "در مرزهای interop مالکیت حافظه و nullability را دقیق مشخص کن و تا حد ممکن لایهٔ Swift ایمن دور کد خارجی بساز. (تمرین «Objective-C Runtime» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1453,
        "@objc Attribute",
        "@objc Attribute: Swift با Objective-C، C و C++ و تا حدی زبان‌های دیگر از طریق bridging، ماژول‌ها و pointerها تعامل می‌کند.",
        ["@objc Attribute: Objective-C با @objc، NSObject، bridging header و nullability به Swift می‌آید و @objcMembers و dynamic دسترسی را گسترش می‌دهند.", "@objc Attribute: C با pointerهای Unsafe، struct/enum/function و callbackها در دسترس است و C++ Interop اعلان‌های C++ را به Swift می‌آورد.", "این درس بخشی از «41. Swift Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// @objc Attribute\nimport Foundation\\n@objcMembers class Legacy: NSObject {\\n    dynamic func value() -> Int { 7 }\\n}\\nprint(Legacy().value())",
        "7",
        "در مرزهای interop مالکیت حافظه و nullability را دقیق مشخص کن و تا حد ممکن لایهٔ Swift ایمن دور کد خارجی بساز. (تمرین «@objc Attribute» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1454,
        "@objcMembers",
        "@objcMembers: Swift با Objective-C، C و C++ و تا حدی زبان‌های دیگر از طریق bridging، ماژول‌ها و pointerها تعامل می‌کند.",
        ["@objcMembers: Objective-C با @objc، NSObject، bridging header و nullability به Swift می‌آید و @objcMembers و dynamic دسترسی را گسترش می‌دهند.", "@objcMembers: C با pointerهای Unsafe، struct/enum/function و callbackها در دسترس است و C++ Interop اعلان‌های C++ را به Swift می‌آورد.", "این درس بخشی از «41. Swift Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// @objcMembers\nimport Foundation\\n@objcMembers class Legacy: NSObject {\\n    dynamic func value() -> Int { 7 }\\n}\\nprint(Legacy().value())",
        "7",
        "در مرزهای interop مالکیت حافظه و nullability را دقیق مشخص کن و تا حد ممکن لایهٔ Swift ایمن دور کد خارجی بساز. (تمرین «@objcMembers» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1455,
        "@objc Dynamic",
        "@objc Dynamic: Swift با Objective-C، C و C++ و تا حدی زبان‌های دیگر از طریق bridging، ماژول‌ها و pointerها تعامل می‌کند.",
        ["@objc Dynamic: Objective-C با @objc، NSObject، bridging header و nullability به Swift می‌آید و @objcMembers و dynamic دسترسی را گسترش می‌دهند.", "@objc Dynamic: C با pointerهای Unsafe، struct/enum/function و callbackها در دسترس است و C++ Interop اعلان‌های C++ را به Swift می‌آورد.", "این درس بخشی از «41. Swift Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// @objc Dynamic\nimport Foundation\\n@objcMembers class Legacy: NSObject {\\n    dynamic func value() -> Int { 7 }\\n}\\nprint(Legacy().value())",
        "7",
        "در مرزهای interop مالکیت حافظه و nullability را دقیق مشخص کن و تا حد ممکن لایهٔ Swift ایمن دور کد خارجی بساز. (تمرین «@objc Dynamic» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1456,
        "Dynamic Dispatch",
        "Dynamic Dispatch: Swift با Objective-C، C و C++ و تا حدی زبان‌های دیگر از طریق bridging، ماژول‌ها و pointerها تعامل می‌کند.",
        ["Dynamic Dispatch: Objective-C با @objc، NSObject، bridging header و nullability به Swift می‌آید و @objcMembers و dynamic دسترسی را گسترش می‌دهند.", "Dynamic Dispatch: C با pointerهای Unsafe، struct/enum/function و callbackها در دسترس است و C++ Interop اعلان‌های C++ را به Swift می‌آورد.", "این درس بخشی از «41. Swift Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Dynamic Dispatch\nimport Foundation\\nclass Base: NSObject {\\n    @objc dynamic func name() -> String { \"base\" }\\n}\\nclass Child: Base {\\n    override func name() -> String { \"child\" }\\n}\\nprint(Child().name())",
        "child",
        "در مرزهای interop مالکیت حافظه و nullability را دقیق مشخص کن و تا حد ممکن لایهٔ Swift ایمن دور کد خارجی بساز. (تمرین «Dynamic Dispatch» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1457,
        "NSObject",
        "NSObject: Swift با Objective-C، C و C++ و تا حدی زبان‌های دیگر از طریق bridging، ماژول‌ها و pointerها تعامل می‌کند.",
        ["NSObject: Objective-C با @objc، NSObject، bridging header و nullability به Swift می‌آید و @objcMembers و dynamic دسترسی را گسترش می‌دهند.", "NSObject: C با pointerهای Unsafe، struct/enum/function و callbackها در دسترس است و C++ Interop اعلان‌های C++ را به Swift می‌آورد.", "این درس بخشی از «41. Swift Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// NSObject\nimport Foundation\\nlet date = Date(timeIntervalSince1970: 0)\\nprint(date.timeIntervalSince1970, NSObject().description.isEmpty == false)",
        "0.0 true",
        "در مرزهای interop مالکیت حافظه و nullability را دقیق مشخص کن و تا حد ممکن لایهٔ Swift ایمن دور کد خارجی بساز. (تمرین «NSObject» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1458,
        "Foundation Framework",
        "Foundation Framework: Swift با Objective-C، C و C++ و تا حدی زبان‌های دیگر از طریق bridging، ماژول‌ها و pointerها تعامل می‌کند.",
        ["Foundation Framework: Objective-C با @objc، NSObject، bridging header و nullability به Swift می‌آید و @objcMembers و dynamic دسترسی را گسترش می‌دهند.", "Foundation Framework: C با pointerهای Unsafe، struct/enum/function و callbackها در دسترس است و C++ Interop اعلان‌های C++ را به Swift می‌آورد.", "این درس بخشی از «41. Swift Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Foundation Framework\nimport Foundation\\nlet date = Date(timeIntervalSince1970: 0)\\nprint(date.timeIntervalSince1970, NSObject().description.isEmpty == false)",
        "0.0 true",
        "در مرزهای interop مالکیت حافظه و nullability را دقیق مشخص کن و تا حد ممکن لایهٔ Swift ایمن دور کد خارجی بساز. (تمرین «Foundation Framework» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1459,
        "Cocoa Frameworks",
        "Cocoa Frameworks: Swift با Objective-C، C و C++ و تا حدی زبان‌های دیگر از طریق bridging، ماژول‌ها و pointerها تعامل می‌کند.",
        ["Cocoa Frameworks: Objective-C با @objc، NSObject، bridging header و nullability به Swift می‌آید و @objcMembers و dynamic دسترسی را گسترش می‌دهند.", "Cocoa Frameworks: C با pointerهای Unsafe، struct/enum/function و callbackها در دسترس است و C++ Interop اعلان‌های C++ را به Swift می‌آورد.", "این درس بخشی از «41. Swift Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Cocoa Frameworks\nimport Foundation\\nlet date = Date(timeIntervalSince1970: 0)\\nprint(date.timeIntervalSince1970, NSObject().description.isEmpty == false)",
        "0.0 true",
        "در مرزهای interop مالکیت حافظه و nullability را دقیق مشخص کن و تا حد ممکن لایهٔ Swift ایمن دور کد خارجی بساز. (تمرین «Cocoa Frameworks» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1460,
        "Cocoa Touch",
        "Cocoa Touch: Swift با Objective-C، C و C++ و تا حدی زبان‌های دیگر از طریق bridging، ماژول‌ها و pointerها تعامل می‌کند.",
        ["Cocoa Touch: Objective-C با @objc، NSObject، bridging header و nullability به Swift می‌آید و @objcMembers و dynamic دسترسی را گسترش می‌دهند.", "Cocoa Touch: C با pointerهای Unsafe، struct/enum/function و callbackها در دسترس است و C++ Interop اعلان‌های C++ را به Swift می‌آورد.", "این درس بخشی از «41. Swift Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Cocoa Touch\nimport Foundation\\nlet date = Date(timeIntervalSince1970: 0)\\nprint(date.timeIntervalSince1970, NSObject().description.isEmpty == false)",
        "0.0 true",
        "در مرزهای interop مالکیت حافظه و nullability را دقیق مشخص کن و تا حد ممکن لایهٔ Swift ایمن دور کد خارجی بساز. (تمرین «Cocoa Touch» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1461,
        "Bridging Headers",
        "Bridging Headers: Swift با Objective-C، C و C++ و تا حدی زبان‌های دیگر از طریق bridging، ماژول‌ها و pointerها تعامل می‌کند.",
        ["Bridging Headers: Objective-C با @objc، NSObject، bridging header و nullability به Swift می‌آید و @objcMembers و dynamic دسترسی را گسترش می‌دهند.", "Bridging Headers: C با pointerهای Unsafe، struct/enum/function و callbackها در دسترس است و C++ Interop اعلان‌های C++ را به Swift می‌آورد.", "این درس بخشی از «41. Swift Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Bridging Headers\nimport Foundation\\nlet text: String = \"bridged\"\\nlet object: NSString = text as NSString\\nprint(object.length)",
        "7",
        "در مرزهای interop مالکیت حافظه و nullability را دقیق مشخص کن و تا حد ممکن لایهٔ Swift ایمن دور کد خارجی بساز. (تمرین «Bridging Headers» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1462,
        "Objective-C Modules",
        "Objective-C Modules: Swift با Objective-C، C و C++ و تا حدی زبان‌های دیگر از طریق bridging، ماژول‌ها و pointerها تعامل می‌کند.",
        ["Objective-C Modules: Objective-C با @objc، NSObject، bridging header و nullability به Swift می‌آید و @objcMembers و dynamic دسترسی را گسترش می‌دهند.", "Objective-C Modules: C با pointerهای Unsafe، struct/enum/function و callbackها در دسترس است و C++ Interop اعلان‌های C++ را به Swift می‌آورد.", "این درس بخشی از «41. Swift Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Objective-C Modules\nimport Foundation\\nlet text: String = \"bridged\"\\nlet object: NSString = text as NSString\\nprint(object.length)",
        "7",
        "در مرزهای interop مالکیت حافظه و nullability را دقیق مشخص کن و تا حد ممکن لایهٔ Swift ایمن دور کد خارجی بساز. (تمرین «Objective-C Modules» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1463,
        "Module Maps",
        "Module Maps: Swift با Objective-C، C و C++ و تا حدی زبان‌های دیگر از طریق bridging، ماژول‌ها و pointerها تعامل می‌کند.",
        ["Module Maps: Objective-C با @objc، NSObject، bridging header و nullability به Swift می‌آید و @objcMembers و dynamic دسترسی را گسترش می‌دهند.", "Module Maps: C با pointerهای Unsafe، struct/enum/function و callbackها در دسترس است و C++ Interop اعلان‌های C++ را به Swift می‌آورد.", "این درس بخشی از «41. Swift Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Module Maps\nimport Foundation\\nlet text: String = \"bridged\"\\nlet object: NSString = text as NSString\\nprint(object.length)",
        "7",
        "در مرزهای interop مالکیت حافظه و nullability را دقیق مشخص کن و تا حد ممکن لایهٔ Swift ایمن دور کد خارجی بساز. (تمرین «Module Maps» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1464,
        "Nullability Annotations",
        "Nullability Annotations: Swift با Objective-C، C و C++ و تا حدی زبان‌های دیگر از طریق bridging، ماژول‌ها و pointerها تعامل می‌کند.",
        ["Nullability Annotations: Objective-C با @objc، NSObject، bridging header و nullability به Swift می‌آید و @objcMembers و dynamic دسترسی را گسترش می‌دهند.", "Nullability Annotations: C با pointerهای Unsafe، struct/enum/function و callbackها در دسترس است و C++ Interop اعلان‌های C++ را به Swift می‌آورد.", "این درس بخشی از «41. Swift Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Nullability Annotations\nimport Foundation\\nlet text: String = \"bridged\"\\nlet object: NSString = text as NSString\\nprint(object.length)",
        "7",
        "در مرزهای interop مالکیت حافظه و nullability را دقیق مشخص کن و تا حد ممکن لایهٔ Swift ایمن دور کد خارجی بساز. (تمرین «Nullability Annotations» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1465,
        "Optional Interoperability",
        "Optional Interoperability: Swift با Objective-C، C و C++ و تا حدی زبان‌های دیگر از طریق bridging، ماژول‌ها و pointerها تعامل می‌کند.",
        ["Optional Interoperability: Objective-C با @objc، NSObject، bridging header و nullability به Swift می‌آید و @objcMembers و dynamic دسترسی را گسترش می‌دهند.", "Optional Interoperability: C با pointerهای Unsafe، struct/enum/function و callbackها در دسترس است و C++ Interop اعلان‌های C++ را به Swift می‌آورد.", "این درس بخشی از «41. Swift Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Optional Interoperability\nimport Foundation\\nlet error = NSError(domain: \"demo\", code: 1)\\nlet optional: String? = nil\\nprint(error.code, optional == nil)",
        "1 true",
        "در مرزهای interop مالکیت حافظه و nullability را دقیق مشخص کن و تا حد ممکن لایهٔ Swift ایمن دور کد خارجی بساز. (تمرین «Optional Interoperability» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1466,
        "NSError Interoperability",
        "NSError Interoperability: Swift با Objective-C، C و C++ و تا حدی زبان‌های دیگر از طریق bridging، ماژول‌ها و pointerها تعامل می‌کند.",
        ["NSError Interoperability: Objective-C با @objc، NSObject، bridging header و nullability به Swift می‌آید و @objcMembers و dynamic دسترسی را گسترش می‌دهند.", "NSError Interoperability: C با pointerهای Unsafe، struct/enum/function و callbackها در دسترس است و C++ Interop اعلان‌های C++ را به Swift می‌آورد.", "این درس بخشی از «41. Swift Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// NSError Interoperability\nimport Foundation\\nlet error = NSError(domain: \"demo\", code: 1)\\nlet optional: String? = nil\\nprint(error.code, optional == nil)",
        "1 true",
        "در مرزهای interop مالکیت حافظه و nullability را دقیق مشخص کن و تا حد ممکن لایهٔ Swift ایمن دور کد خارجی بساز. (تمرین «NSError Interoperability» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1467,
        "Blocks and Closures",
        "Blocks and Closures: Swift با Objective-C، C و C++ و تا حدی زبان‌های دیگر از طریق bridging، ماژول‌ها و pointerها تعامل می‌کند.",
        ["Blocks and Closures: Objective-C با @objc، NSObject، bridging header و nullability به Swift می‌آید و @objcMembers و dynamic دسترسی را گسترش می‌دهند.", "Blocks and Closures: C با pointerهای Unsafe، struct/enum/function و callbackها در دسترس است و C++ Interop اعلان‌های C++ را به Swift می‌آورد.", "این درس بخشی از «41. Swift Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Blocks and Closures\nlet closure = { (value: Int) -> Int in value + 1 }\\nprint(closure(1))",
        "2",
        "در مرزهای interop مالکیت حافظه و nullability را دقیق مشخص کن و تا حد ممکن لایهٔ Swift ایمن دور کد خارجی بساز. (تمرین «Blocks and Closures» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1468,
        "C Interoperability",
        "C Interoperability: Swift با Objective-C، C و C++ و تا حدی زبان‌های دیگر از طریق bridging، ماژول‌ها و pointerها تعامل می‌کند.",
        ["C Interoperability: Objective-C با @objc، NSObject، bridging header و nullability به Swift می‌آید و @objcMembers و dynamic دسترسی را گسترش می‌دهند.", "C Interoperability: C با pointerهای Unsafe، struct/enum/function و callbackها در دسترس است و C++ Interop اعلان‌های C++ را به Swift می‌آورد.", "این درس بخشی از «41. Swift Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// C Interoperability\nstruct CppStyle { let value: Int }\\nprint(CppStyle(value: 5).value)",
        "5",
        "در مرزهای interop مالکیت حافظه و nullability را دقیق مشخص کن و تا حد ممکن لایهٔ Swift ایمن دور کد خارجی بساز. (تمرین «C Interoperability» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1469,
        "Calling C from Swift",
        "Calling C from Swift: Swift با Objective-C، C و C++ و تا حدی زبان‌های دیگر از طریق bridging، ماژول‌ها و pointerها تعامل می‌کند.",
        ["Calling C from Swift: Objective-C با @objc، NSObject، bridging header و nullability به Swift می‌آید و @objcMembers و dynamic دسترسی را گسترش می‌دهند.", "Calling C from Swift: C با pointerهای Unsafe، struct/enum/function و callbackها در دسترس است و C++ Interop اعلان‌های C++ را به Swift می‌آورد.", "این درس بخشی از «41. Swift Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Calling C from Swift\nstruct CppStyle { let value: Int }\\nprint(CppStyle(value: 5).value)",
        "5",
        "در مرزهای interop مالکیت حافظه و nullability را دقیق مشخص کن و تا حد ممکن لایهٔ Swift ایمن دور کد خارجی بساز. (تمرین «Calling C from Swift» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1470,
        "Calling Swift from C",
        "Calling Swift from C: Swift با Objective-C، C و C++ و تا حدی زبان‌های دیگر از طریق bridging، ماژول‌ها و pointerها تعامل می‌کند.",
        ["Calling Swift from C: Objective-C با @objc، NSObject، bridging header و nullability به Swift می‌آید و @objcMembers و dynamic دسترسی را گسترش می‌دهند.", "Calling Swift from C: C با pointerهای Unsafe، struct/enum/function و callbackها در دسترس است و C++ Interop اعلان‌های C++ را به Swift می‌آورد.", "این درس بخشی از «41. Swift Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Calling Swift from C\nstruct CppStyle { let value: Int }\\nprint(CppStyle(value: 5).value)",
        "5",
        "در مرزهای interop مالکیت حافظه و nullability را دقیق مشخص کن و تا حد ممکن لایهٔ Swift ایمن دور کد خارجی بساز. (تمرین «Calling Swift from C» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1471,
        "C Pointers",
        "C Pointers: Swift با Objective-C، C و C++ و تا حدی زبان‌های دیگر از طریق bridging، ماژول‌ها و pointerها تعامل می‌کند.",
        ["C Pointers: Objective-C با @objc، NSObject، bridging header و nullability به Swift می‌آید و @objcMembers و dynamic دسترسی را گسترش می‌دهند.", "C Pointers: C با pointerهای Unsafe، struct/enum/function و callbackها در دسترس است و C++ Interop اعلان‌های C++ را به Swift می‌آورد.", "این درس بخشی از «41. Swift Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// C Pointers\nvar value = 10\\nwithUnsafePointer(to: &value) { pointer in\\n    print(pointer.pointee)\\n}",
        "10",
        "در مرزهای interop مالکیت حافظه و nullability را دقیق مشخص کن و تا حد ممکن لایهٔ Swift ایمن دور کد خارجی بساز. (تمرین «C Pointers» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1472,
        "UnsafePointer",
        "UnsafePointer: Swift با Objective-C، C و C++ و تا حدی زبان‌های دیگر از طریق bridging، ماژول‌ها و pointerها تعامل می‌کند.",
        ["UnsafePointer: Objective-C با @objc، NSObject، bridging header و nullability به Swift می‌آید و @objcMembers و dynamic دسترسی را گسترش می‌دهند.", "UnsafePointer: C با pointerهای Unsafe، struct/enum/function و callbackها در دسترس است و C++ Interop اعلان‌های C++ را به Swift می‌آورد.", "این درس بخشی از «41. Swift Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// UnsafePointer\nvar value = 10\\nwithUnsafePointer(to: &value) { pointer in\\n    print(pointer.pointee)\\n}",
        "10",
        "در مرزهای interop مالکیت حافظه و nullability را دقیق مشخص کن و تا حد ممکن لایهٔ Swift ایمن دور کد خارجی بساز. (تمرین «UnsafePointer» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1473,
        "UnsafeMutablePointer",
        "UnsafeMutablePointer: Swift با Objective-C، C و C++ و تا حدی زبان‌های دیگر از طریق bridging، ماژول‌ها و pointerها تعامل می‌کند.",
        ["UnsafeMutablePointer: Objective-C با @objc، NSObject، bridging header و nullability به Swift می‌آید و @objcMembers و dynamic دسترسی را گسترش می‌دهند.", "UnsafeMutablePointer: C با pointerهای Unsafe، struct/enum/function و callbackها در دسترس است و C++ Interop اعلان‌های C++ را به Swift می‌آورد.", "این درس بخشی از «41. Swift Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// UnsafeMutablePointer\nvar value = 10\\nwithUnsafePointer(to: &value) { pointer in\\n    print(pointer.pointee)\\n}",
        "10",
        "در مرزهای interop مالکیت حافظه و nullability را دقیق مشخص کن و تا حد ممکن لایهٔ Swift ایمن دور کد خارجی بساز. (تمرین «UnsafeMutablePointer» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1474,
        "UnsafeRawPointer",
        "UnsafeRawPointer: Swift با Objective-C، C و C++ و تا حدی زبان‌های دیگر از طریق bridging، ماژول‌ها و pointerها تعامل می‌کند.",
        ["UnsafeRawPointer: Objective-C با @objc، NSObject، bridging header و nullability به Swift می‌آید و @objcMembers و dynamic دسترسی را گسترش می‌دهند.", "UnsafeRawPointer: C با pointerهای Unsafe، struct/enum/function و callbackها در دسترس است و C++ Interop اعلان‌های C++ را به Swift می‌آورد.", "این درس بخشی از «41. Swift Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// UnsafeRawPointer\nvar value = 10\\nwithUnsafePointer(to: &value) { pointer in\\n    print(pointer.pointee)\\n}",
        "10",
        "در مرزهای interop مالکیت حافظه و nullability را دقیق مشخص کن و تا حد ممکن لایهٔ Swift ایمن دور کد خارجی بساز. (تمرین «UnsafeRawPointer» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1475,
        "UnsafeMutableRawPointer",
        "UnsafeMutableRawPointer: Swift با Objective-C، C و C++ و تا حدی زبان‌های دیگر از طریق bridging، ماژول‌ها و pointerها تعامل می‌کند.",
        ["UnsafeMutableRawPointer: Objective-C با @objc، NSObject، bridging header و nullability به Swift می‌آید و @objcMembers و dynamic دسترسی را گسترش می‌دهند.", "UnsafeMutableRawPointer: C با pointerهای Unsafe، struct/enum/function و callbackها در دسترس است و C++ Interop اعلان‌های C++ را به Swift می‌آورد.", "این درس بخشی از «41. Swift Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// UnsafeMutableRawPointer\nvar value = 10\\nwithUnsafePointer(to: &value) { pointer in\\n    print(pointer.pointee)\\n}",
        "10",
        "در مرزهای interop مالکیت حافظه و nullability را دقیق مشخص کن و تا حد ممکن لایهٔ Swift ایمن دور کد خارجی بساز. (تمرین «UnsafeMutableRawPointer» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1476,
        "Buffer Pointers",
        "Buffer Pointers: Swift با Objective-C، C و C++ و تا حدی زبان‌های دیگر از طریق bridging، ماژول‌ها و pointerها تعامل می‌کند.",
        ["Buffer Pointers: Objective-C با @objc، NSObject، bridging header و nullability به Swift می‌آید و @objcMembers و dynamic دسترسی را گسترش می‌دهند.", "Buffer Pointers: C با pointerهای Unsafe، struct/enum/function و callbackها در دسترس است و C++ Interop اعلان‌های C++ را به Swift می‌آورد.", "این درس بخشی از «41. Swift Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Buffer Pointers\nvar values = [1, 2, 3]\\nvalues.withUnsafeBufferPointer { buffer in\\n    print(buffer.count, buffer[0])\\n}",
        "3 1",
        "در مرزهای interop مالکیت حافظه و nullability را دقیق مشخص کن و تا حد ممکن لایهٔ Swift ایمن دور کد خارجی بساز. (تمرین «Buffer Pointers» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1477,
        "Opaque Pointers",
        "Opaque Pointers: Swift با Objective-C، C و C++ و تا حدی زبان‌های دیگر از طریق bridging، ماژول‌ها و pointerها تعامل می‌کند.",
        ["Opaque Pointers: Objective-C با @objc، NSObject، bridging header و nullability به Swift می‌آید و @objcMembers و dynamic دسترسی را گسترش می‌دهند.", "Opaque Pointers: C با pointerهای Unsafe، struct/enum/function و callbackها در دسترس است و C++ Interop اعلان‌های C++ را به Swift می‌آورد.", "این درس بخشی از «41. Swift Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Opaque Pointers\nvar values = [1, 2, 3]\\nvalues.withUnsafeBufferPointer { buffer in\\n    print(buffer.count, buffer[0])\\n}",
        "3 1",
        "در مرزهای interop مالکیت حافظه و nullability را دقیق مشخص کن و تا حد ممکن لایهٔ Swift ایمن دور کد خارجی بساز. (تمرین «Opaque Pointers» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1478,
        "C Structs",
        "C Structs: Swift با Objective-C، C و C++ و تا حدی زبان‌های دیگر از طریق bridging، ماژول‌ها و pointerها تعامل می‌کند.",
        ["C Structs: Objective-C با @objc، NSObject، bridging header و nullability به Swift می‌آید و @objcMembers و dynamic دسترسی را گسترش می‌دهند.", "C Structs: C با pointerهای Unsafe، struct/enum/function و callbackها در دسترس است و C++ Interop اعلان‌های C++ را به Swift می‌آورد.", "این درس بخشی از «41. Swift Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// C Structs\nvar values = [1, 2, 3]\\nvalues.withUnsafeBufferPointer { buffer in\\n    print(buffer.count, buffer[0])\\n}",
        "3 1",
        "در مرزهای interop مالکیت حافظه و nullability را دقیق مشخص کن و تا حد ممکن لایهٔ Swift ایمن دور کد خارجی بساز. (تمرین «C Structs» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1479,
        "C Enums",
        "C Enums: Swift با Objective-C، C و C++ و تا حدی زبان‌های دیگر از طریق bridging، ماژول‌ها و pointerها تعامل می‌کند.",
        ["C Enums: Objective-C با @objc، NSObject، bridging header و nullability به Swift می‌آید و @objcMembers و dynamic دسترسی را گسترش می‌دهند.", "C Enums: C با pointerهای Unsafe، struct/enum/function و callbackها در دسترس است و C++ Interop اعلان‌های C++ را به Swift می‌آورد.", "این درس بخشی از «41. Swift Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// C Enums\nvar values = [1, 2, 3]\\nvalues.withUnsafeBufferPointer { buffer in\\n    print(buffer.count, buffer[0])\\n}",
        "3 1",
        "در مرزهای interop مالکیت حافظه و nullability را دقیق مشخص کن و تا حد ممکن لایهٔ Swift ایمن دور کد خارجی بساز. (تمرین «C Enums» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1480,
        "C Functions",
        "C Functions: Swift با Objective-C، C و C++ و تا حدی زبان‌های دیگر از طریق bridging، ماژول‌ها و pointerها تعامل می‌کند.",
        ["C Functions: Objective-C با @objc، NSObject، bridging header و nullability به Swift می‌آید و @objcMembers و dynamic دسترسی را گسترش می‌دهند.", "C Functions: C با pointerهای Unsafe، struct/enum/function و callbackها در دسترس است و C++ Interop اعلان‌های C++ را به Swift می‌آورد.", "این درس بخشی از «41. Swift Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// C Functions\nfunc apply(_ value: Int, _ transform: (Int) -> Int) -> Int { transform(value) }\\nprint(apply(3, { $0 * $0 }))",
        "9",
        "در مرزهای interop مالکیت حافظه و nullability را دقیق مشخص کن و تا حد ممکن لایهٔ Swift ایمن دور کد خارجی بساز. (تمرین «C Functions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1481,
        "C Callbacks",
        "C Callbacks: Swift با Objective-C، C و C++ و تا حدی زبان‌های دیگر از طریق bridging، ماژول‌ها و pointerها تعامل می‌کند.",
        ["C Callbacks: Objective-C با @objc، NSObject، bridging header و nullability به Swift می‌آید و @objcMembers و dynamic دسترسی را گسترش می‌دهند.", "C Callbacks: C با pointerهای Unsafe، struct/enum/function و callbackها در دسترس است و C++ Interop اعلان‌های C++ را به Swift می‌آورد.", "این درس بخشی از «41. Swift Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// C Callbacks\nfunc apply(_ value: Int, _ transform: (Int) -> Int) -> Int { transform(value) }\\nprint(apply(3, { $0 * $0 }))",
        "9",
        "در مرزهای interop مالکیت حافظه و nullability را دقیق مشخص کن و تا حد ممکن لایهٔ Swift ایمن دور کد خارجی بساز. (تمرین «C Callbacks» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1482,
        "C Function Pointers",
        "C Function Pointers: Swift با Objective-C، C و C++ و تا حدی زبان‌های دیگر از طریق bridging، ماژول‌ها و pointerها تعامل می‌کند.",
        ["C Function Pointers: Objective-C با @objc، NSObject، bridging header و nullability به Swift می‌آید و @objcMembers و dynamic دسترسی را گسترش می‌دهند.", "C Function Pointers: C با pointerهای Unsafe، struct/enum/function و callbackها در دسترس است و C++ Interop اعلان‌های C++ را به Swift می‌آورد.", "این درس بخشی از «41. Swift Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// C Function Pointers\nfunc apply(_ value: Int, _ transform: (Int) -> Int) -> Int { transform(value) }\\nprint(apply(3, { $0 * $0 }))",
        "9",
        "در مرزهای interop مالکیت حافظه و nullability را دقیق مشخص کن و تا حد ممکن لایهٔ Swift ایمن دور کد خارجی بساز. (تمرین «C Function Pointers» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1483,
        "C Variadic Functions",
        "C Variadic Functions: Swift با Objective-C، C و C++ و تا حدی زبان‌های دیگر از طریق bridging، ماژول‌ها و pointerها تعامل می‌کند.",
        ["C Variadic Functions: Objective-C با @objc، NSObject، bridging header و nullability به Swift می‌آید و @objcMembers و dynamic دسترسی را گسترش می‌دهند.", "C Variadic Functions: C با pointerهای Unsafe، struct/enum/function و callbackها در دسترس است و C++ Interop اعلان‌های C++ را به Swift می‌آورد.", "این درس بخشی از «41. Swift Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// C Variadic Functions\nfunc apply(_ value: Int, _ transform: (Int) -> Int) -> Int { transform(value) }\\nprint(apply(3, { $0 * $0 }))",
        "9",
        "در مرزهای interop مالکیت حافظه و nullability را دقیق مشخص کن و تا حد ممکن لایهٔ Swift ایمن دور کد خارجی بساز. (تمرین «C Variadic Functions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1484,
        "C Memory Management",
        "C Memory Management: Swift با Objective-C، C و C++ و تا حدی زبان‌های دیگر از طریق bridging، ماژول‌ها و pointerها تعامل می‌کند.",
        ["C Memory Management: Objective-C با @objc، NSObject، bridging header و nullability به Swift می‌آید و @objcMembers و dynamic دسترسی را گسترش می‌دهند.", "C Memory Management: C با pointerهای Unsafe، struct/enum/function و callbackها در دسترس است و C++ Interop اعلان‌های C++ را به Swift می‌آورد.", "این درس بخشی از «41. Swift Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// C Memory Management\nfunc apply(_ value: Int, _ transform: (Int) -> Int) -> Int { transform(value) }\\nprint(apply(3, { $0 * $0 }))",
        "9",
        "در مرزهای interop مالکیت حافظه و nullability را دقیق مشخص کن و تا حد ممکن لایهٔ Swift ایمن دور کد خارجی بساز. (تمرین «C Memory Management» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1485,
        "C++ Interoperability",
        "C++ Interoperability: Swift با Objective-C، C و C++ و تا حدی زبان‌های دیگر از طریق bridging، ماژول‌ها و pointerها تعامل می‌کند.",
        ["C++ Interoperability: Objective-C با @objc، NSObject، bridging header و nullability به Swift می‌آید و @objcMembers و dynamic دسترسی را گسترش می‌دهند.", "C++ Interoperability: C با pointerهای Unsafe، struct/enum/function و callbackها در دسترس است و C++ Interop اعلان‌های C++ را به Swift می‌آورد.", "این درس بخشی از «41. Swift Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// C++ Interoperability\nstruct CppStyle { let value: Int }\\nprint(CppStyle(value: 5).value)",
        "5",
        "در مرزهای interop مالکیت حافظه و nullability را دقیق مشخص کن و تا حد ممکن لایهٔ Swift ایمن دور کد خارجی بساز. (تمرین «C++ Interoperability» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1486,
        "Calling C++ from Swift",
        "Calling C++ from Swift: Swift با Objective-C، C و C++ و تا حدی زبان‌های دیگر از طریق bridging، ماژول‌ها و pointerها تعامل می‌کند.",
        ["Calling C++ from Swift: Objective-C با @objc، NSObject، bridging header و nullability به Swift می‌آید و @objcMembers و dynamic دسترسی را گسترش می‌دهند.", "Calling C++ from Swift: C با pointerهای Unsafe، struct/enum/function و callbackها در دسترس است و C++ Interop اعلان‌های C++ را به Swift می‌آورد.", "این درس بخشی از «41. Swift Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Calling C++ from Swift\nstruct CppStyle { let value: Int }\\nprint(CppStyle(value: 5).value)",
        "5",
        "در مرزهای interop مالکیت حافظه و nullability را دقیق مشخص کن و تا حد ممکن لایهٔ Swift ایمن دور کد خارجی بساز. (تمرین «Calling C++ from Swift» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1487,
        "Calling Swift from C++",
        "Calling Swift from C++: Swift با Objective-C، C و C++ و تا حدی زبان‌های دیگر از طریق bridging، ماژول‌ها و pointerها تعامل می‌کند.",
        ["Calling Swift from C++: Objective-C با @objc، NSObject، bridging header و nullability به Swift می‌آید و @objcMembers و dynamic دسترسی را گسترش می‌دهند.", "Calling Swift from C++: C با pointerهای Unsafe، struct/enum/function و callbackها در دسترس است و C++ Interop اعلان‌های C++ را به Swift می‌آورد.", "این درس بخشی از «41. Swift Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Calling Swift from C++\nstruct CppStyle { let value: Int }\\nprint(CppStyle(value: 5).value)",
        "5",
        "در مرزهای interop مالکیت حافظه و nullability را دقیق مشخص کن و تا حد ممکن لایهٔ Swift ایمن دور کد خارجی بساز. (تمرین «Calling Swift from C++» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1488,
        "C++ Types in Swift",
        "C++ Types in Swift: Swift با Objective-C، C و C++ و تا حدی زبان‌های دیگر از طریق bridging، ماژول‌ها و pointerها تعامل می‌کند.",
        ["C++ Types in Swift: Objective-C با @objc، NSObject، bridging header و nullability به Swift می‌آید و @objcMembers و dynamic دسترسی را گسترش می‌دهند.", "C++ Types in Swift: C با pointerهای Unsafe، struct/enum/function و callbackها در دسترس است و C++ Interop اعلان‌های C++ را به Swift می‌آورد.", "این درس بخشی از «41. Swift Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// C++ Types in Swift\nstruct CppStyle { let value: Int }\\nprint(CppStyle(value: 5).value)",
        "5",
        "در مرزهای interop مالکیت حافظه و nullability را دقیق مشخص کن و تا حد ممکن لایهٔ Swift ایمن دور کد خارجی بساز. (تمرین «C++ Types in Swift» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1489,
        "C++ Standard Library Interoperability",
        "C++ Standard Library Interoperability: Swift با Objective-C، C و C++ و تا حدی زبان‌های دیگر از طریق bridging، ماژول‌ها و pointerها تعامل می‌کند.",
        ["C++ Standard Library Interoperability: Objective-C با @objc، NSObject، bridging header و nullability به Swift می‌آید و @objcMembers و dynamic دسترسی را گسترش می‌دهند.", "C++ Standard Library Interoperability: C با pointerهای Unsafe، struct/enum/function و callbackها در دسترس است و C++ Interop اعلان‌های C++ را به Swift می‌آورد.", "این درس بخشی از «41. Swift Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// C++ Standard Library Interoperability\nstruct CppStyle { let value: Int }\\nprint(CppStyle(value: 5).value)",
        "5",
        "در مرزهای interop مالکیت حافظه و nullability را دقیق مشخص کن و تا حد ممکن لایهٔ Swift ایمن دور کد خارجی بساز. (تمرین «C++ Standard Library Interoperability» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1490,
        "Swift and Rust Interoperability",
        "Swift and Rust Interoperability: Swift با Objective-C، C و C++ و تا حدی زبان‌های دیگر از طریق bridging، ماژول‌ها و pointerها تعامل می‌کند.",
        ["Swift and Rust Interoperability: Objective-C با @objc، NSObject، bridging header و nullability به Swift می‌آید و @objcMembers و dynamic دسترسی را گسترش می‌دهند.", "Swift and Rust Interoperability: C با pointerهای Unsafe، struct/enum/function و callbackها در دسترس است و C++ Interop اعلان‌های C++ را به Swift می‌آورد.", "این درس بخشی از «41. Swift Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Swift and Rust Interoperability\nlet ffiNote = \"FFI crosses language boundaries with explicit layouts and ownership\"\\nprint(ffiNote.hasPrefix(\"FFI\"))",
        "true",
        "در مرزهای interop مالکیت حافظه و nullability را دقیق مشخص کن و تا حد ممکن لایهٔ Swift ایمن دور کد خارجی بساز. (تمرین «Swift and Rust Interoperability» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1491,
        "Foreign Function Interfaces",
        "Foreign Function Interfaces: Swift با Objective-C، C و C++ و تا حدی زبان‌های دیگر از طریق bridging، ماژول‌ها و pointerها تعامل می‌کند.",
        ["Foreign Function Interfaces: Objective-C با @objc، NSObject، bridging header و nullability به Swift می‌آید و @objcMembers و dynamic دسترسی را گسترش می‌دهند.", "Foreign Function Interfaces: C با pointerهای Unsafe، struct/enum/function و callbackها در دسترس است و C++ Interop اعلان‌های C++ را به Swift می‌آورد.", "این درس بخشی از «41. Swift Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Foreign Function Interfaces\nlet ffiNote = \"FFI crosses language boundaries with explicit layouts and ownership\"\\nprint(ffiNote.hasPrefix(\"FFI\"))",
        "true",
        "در مرزهای interop مالکیت حافظه و nullability را دقیق مشخص کن و تا حد ممکن لایهٔ Swift ایمن دور کد خارجی بساز. (تمرین «Foreign Function Interfaces» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1492,
        "Interoperability Best Practices",
        "Interoperability Best Practices: Swift با Objective-C، C و C++ و تا حدی زبان‌های دیگر از طریق bridging، ماژول‌ها و pointerها تعامل می‌کند.",
        ["Interoperability Best Practices: Objective-C با @objc، NSObject، bridging header و nullability به Swift می‌آید و @objcMembers و dynamic دسترسی را گسترش می‌دهند.", "Interoperability Best Practices: C با pointerهای Unsafe، struct/enum/function و callbackها در دسترس است و C++ Interop اعلان‌های C++ را به Swift می‌آورد.", "این درس بخشی از «41. Swift Interoperability» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Interoperability Best Practices\nlet ffiNote = \"FFI crosses language boundaries with explicit layouts and ownership\"\\nprint(ffiNote.hasPrefix(\"FFI\"))",
        "true",
        "در مرزهای interop مالکیت حافظه و nullability را دقیق مشخص کن و تا حد ممکن لایهٔ Swift ایمن دور کد خارجی بساز. (تمرین «Interoperability Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
