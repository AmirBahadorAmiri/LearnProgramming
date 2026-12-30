(function () {
    const add = swiftGroup("20. Swift Closures");

    add(659,
        "Swift Closures",
        "Swift Closures: Closure در Swift بلوک خودکفای کد است که می‌تواند مقدارها را از محیط اطراف خود capture کند و به‌عنوان مقدار منتقل شود.",
        ["Swift Closures: Closureها نحو کوتاه، استنتاج نوع و نام‌های اختصاری $0 را پشتیبانی می‌کنند؛ trailing closure خوانایی فراخوانی را بالا می‌برد.", "Swift Closures: Closureهای escaping پس از بازگشت تابع زنده می‌مانند و در چرخه‌های مرجع باید با capture list و weak/unowned مدیریت شوند.", "این درس بخشی از «20. Swift Closures» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Swift Closures\nlet multiply = { (a: Int, b: Int) -> Int in\n    a * b\n}\nprint(multiply(3, 4))",
        "12",
        "در closureهایی که به self ارجاع می‌دهند از capture list و weak self استفاده کن تا چرخهٔ حافظه ایجاد نشود. (تمرین «Swift Closures» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(660,
        "What is a Closure?",
        "What is a Closure?: Closure در Swift بلوک خودکفای کد است که می‌تواند مقدارها را از محیط اطراف خود capture کند و به‌عنوان مقدار منتقل شود.",
        ["What is a Closure?: Closureها نحو کوتاه، استنتاج نوع و نام‌های اختصاری $0 را پشتیبانی می‌کنند؛ trailing closure خوانایی فراخوانی را بالا می‌برد.", "What is a Closure?: Closureهای escaping پس از بازگشت تابع زنده می‌مانند و در چرخه‌های مرجع باید با capture list و weak/unowned مدیریت شوند.", "این درس بخشی از «20. Swift Closures» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// What is a Closure?\nlet multiply = { (a: Int, b: Int) -> Int in\n    a * b\n}\nprint(multiply(3, 4))",
        "12",
        "در closureهایی که به self ارجاع می‌دهند از capture list و weak self استفاده کن تا چرخهٔ حافظه ایجاد نشود. (تمرین «What is a Closure?» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(661,
        "Closure Expressions",
        "Closure Expressions: Closure در Swift بلوک خودکفای کد است که می‌تواند مقدارها را از محیط اطراف خود capture کند و به‌عنوان مقدار منتقل شود.",
        ["Closure Expressions: Closureها نحو کوتاه، استنتاج نوع و نام‌های اختصاری $0 را پشتیبانی می‌کنند؛ trailing closure خوانایی فراخوانی را بالا می‌برد.", "Closure Expressions: Closureهای escaping پس از بازگشت تابع زنده می‌مانند و در چرخه‌های مرجع باید با capture list و weak/unowned مدیریت شوند.", "این درس بخشی از «20. Swift Closures» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Closure Expressions\nlet multiply = { (a: Int, b: Int) -> Int in\n    a * b\n}\nprint(multiply(3, 4))",
        "12",
        "در closureهایی که به self ارجاع می‌دهند از capture list و weak self استفاده کن تا چرخهٔ حافظه ایجاد نشود. (تمرین «Closure Expressions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(662,
        "Closure Syntax",
        "Closure Syntax: Closure در Swift بلوک خودکفای کد است که می‌تواند مقدارها را از محیط اطراف خود capture کند و به‌عنوان مقدار منتقل شود.",
        ["Closure Syntax: Closureها نحو کوتاه، استنتاج نوع و نام‌های اختصاری $0 را پشتیبانی می‌کنند؛ trailing closure خوانایی فراخوانی را بالا می‌برد.", "Closure Syntax: Closureهای escaping پس از بازگشت تابع زنده می‌مانند و در چرخه‌های مرجع باید با capture list و weak/unowned مدیریت شوند.", "این درس بخشی از «20. Swift Closures» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Closure Syntax\nlet multiply = { (a: Int, b: Int) -> Int in\n    a * b\n}\nprint(multiply(3, 4))",
        "12",
        "در closureهایی که به self ارجاع می‌دهند از capture list و weak self استفاده کن تا چرخهٔ حافظه ایجاد نشود. (تمرین «Closure Syntax» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(663,
        "Closure Parameters",
        "Closure Parameters: Closure در Swift بلوک خودکفای کد است که می‌تواند مقدارها را از محیط اطراف خود capture کند و به‌عنوان مقدار منتقل شود.",
        ["Closure Parameters: Closureها نحو کوتاه، استنتاج نوع و نام‌های اختصاری $0 را پشتیبانی می‌کنند؛ trailing closure خوانایی فراخوانی را بالا می‌برد.", "Closure Parameters: Closureهای escaping پس از بازگشت تابع زنده می‌مانند و در چرخه‌های مرجع باید با capture list و weak/unowned مدیریت شوند.", "این درس بخشی از «20. Swift Closures» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Closure Parameters\nlet multiply = { (a: Int, b: Int) -> Int in\n    a * b\n}\nprint(multiply(3, 4))",
        "12",
        "در closureهایی که به self ارجاع می‌دهند از capture list و weak self استفاده کن تا چرخهٔ حافظه ایجاد نشود. (تمرین «Closure Parameters» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(664,
        "Closure Return Types",
        "Closure Return Types: Closure در Swift بلوک خودکفای کد است که می‌تواند مقدارها را از محیط اطراف خود capture کند و به‌عنوان مقدار منتقل شود.",
        ["Closure Return Types: Closureها نحو کوتاه، استنتاج نوع و نام‌های اختصاری $0 را پشتیبانی می‌کنند؛ trailing closure خوانایی فراخوانی را بالا می‌برد.", "Closure Return Types: Closureهای escaping پس از بازگشت تابع زنده می‌مانند و در چرخه‌های مرجع باید با capture list و weak/unowned مدیریت شوند.", "این درس بخشی از «20. Swift Closures» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Closure Return Types\nlet multiply = { (a: Int, b: Int) -> Int in\n    a * b\n}\nprint(multiply(3, 4))",
        "12",
        "در closureهایی که به self ارجاع می‌دهند از capture list و weak self استفاده کن تا چرخهٔ حافظه ایجاد نشود. (تمرین «Closure Return Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(665,
        "Closure Type Inference",
        "Closure Type Inference: Closure در Swift بلوک خودکفای کد است که می‌تواند مقدارها را از محیط اطراف خود capture کند و به‌عنوان مقدار منتقل شود.",
        ["Closure Type Inference: Closureها نحو کوتاه، استنتاج نوع و نام‌های اختصاری $0 را پشتیبانی می‌کنند؛ trailing closure خوانایی فراخوانی را بالا می‌برد.", "Closure Type Inference: Closureهای escaping پس از بازگشت تابع زنده می‌مانند و در چرخه‌های مرجع باید با capture list و weak/unowned مدیریت شوند.", "این درس بخشی از «20. Swift Closures» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Closure Type Inference\nlet multiply = { (a: Int, b: Int) -> Int in\n    a * b\n}\nprint(multiply(3, 4))",
        "12",
        "در closureهایی که به self ارجاع می‌دهند از capture list و weak self استفاده کن تا چرخهٔ حافظه ایجاد نشود. (تمرین «Closure Type Inference» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(666,
        "Closure Shorthand Argument Names",
        "Closure Shorthand Argument Names: Closure در Swift بلوک خودکفای کد است که می‌تواند مقدارها را از محیط اطراف خود capture کند و به‌عنوان مقدار منتقل شود.",
        ["Closure Shorthand Argument Names: Closureها نحو کوتاه، استنتاج نوع و نام‌های اختصاری $0 را پشتیبانی می‌کنند؛ trailing closure خوانایی فراخوانی را بالا می‌برد.", "Closure Shorthand Argument Names: Closureهای escaping پس از بازگشت تابع زنده می‌مانند و در چرخه‌های مرجع باید با capture list و weak/unowned مدیریت شوند.", "این درس بخشی از «20. Swift Closures» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Closure Shorthand Argument Names\nlet numbers = [1, 2, 3].map { $0 * 2 }\nprint(numbers)",
        "[2, 4, 6]",
        "در closureهایی که به self ارجاع می‌دهند از capture list و weak self استفاده کن تا چرخهٔ حافظه ایجاد نشود. (تمرین «Closure Shorthand Argument Names» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(667,
        "Shorthand Arguments",
        "Shorthand Arguments: Closure در Swift بلوک خودکفای کد است که می‌تواند مقدارها را از محیط اطراف خود capture کند و به‌عنوان مقدار منتقل شود.",
        ["Shorthand Arguments: Closureها نحو کوتاه، استنتاج نوع و نام‌های اختصاری $0 را پشتیبانی می‌کنند؛ trailing closure خوانایی فراخوانی را بالا می‌برد.", "Shorthand Arguments: Closureهای escaping پس از بازگشت تابع زنده می‌مانند و در چرخه‌های مرجع باید با capture list و weak/unowned مدیریت شوند.", "این درس بخشی از «20. Swift Closures» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Shorthand Arguments\nlet numbers = [1, 2, 3].map { $0 * 2 }\nprint(numbers)",
        "[2, 4, 6]",
        "در closureهایی که به self ارجاع می‌دهند از capture list و weak self استفاده کن تا چرخهٔ حافظه ایجاد نشود. (تمرین «Shorthand Arguments» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(668,
        "Trailing Closures",
        "Trailing Closures: Closure در Swift بلوک خودکفای کد است که می‌تواند مقدارها را از محیط اطراف خود capture کند و به‌عنوان مقدار منتقل شود.",
        ["Trailing Closures: Closureها نحو کوتاه، استنتاج نوع و نام‌های اختصاری $0 را پشتیبانی می‌کنند؛ trailing closure خوانایی فراخوانی را بالا می‌برد.", "Trailing Closures: Closureهای escaping پس از بازگشت تابع زنده می‌مانند و در چرخه‌های مرجع باید با capture list و weak/unowned مدیریت شوند.", "این درس بخشی از «20. Swift Closures» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Trailing Closures\nfunc perform(_ action: () -> String) -> String {\n    action()\n}\nprint(perform {\n    \"trailing closure\"\n})",
        "trailing closure",
        "در closureهایی که به self ارجاع می‌دهند از capture list و weak self استفاده کن تا چرخهٔ حافظه ایجاد نشود. (تمرین «Trailing Closures» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(669,
        "Multiple Trailing Closures",
        "Multiple Trailing Closures: Closure در Swift بلوک خودکفای کد است که می‌تواند مقدارها را از محیط اطراف خود capture کند و به‌عنوان مقدار منتقل شود.",
        ["Multiple Trailing Closures: Closureها نحو کوتاه، استنتاج نوع و نام‌های اختصاری $0 را پشتیبانی می‌کنند؛ trailing closure خوانایی فراخوانی را بالا می‌برد.", "Multiple Trailing Closures: Closureهای escaping پس از بازگشت تابع زنده می‌مانند و در چرخه‌های مرجع باید با capture list و weak/unowned مدیریت شوند.", "این درس بخشی از «20. Swift Closures» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Multiple Trailing Closures\nfunc combine(first: () -> Int, second: () -> Int) -> Int {\n    first() + second()\n}\nprint(combine { 1 } second: { 2 })",
        "3",
        "در closureهایی که به self ارجاع می‌دهند از capture list و weak self استفاده کن تا چرخهٔ حافظه ایجاد نشود. (تمرین «Multiple Trailing Closures» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(670,
        "Closure Capturing",
        "Closure Capturing: Closure در Swift بلوک خودکفای کد است که می‌تواند مقدارها را از محیط اطراف خود capture کند و به‌عنوان مقدار منتقل شود.",
        ["Closure Capturing: Closureها نحو کوتاه، استنتاج نوع و نام‌های اختصاری $0 را پشتیبانی می‌کنند؛ trailing closure خوانایی فراخوانی را بالا می‌برد.", "Closure Capturing: Closureهای escaping پس از بازگشت تابع زنده می‌مانند و در چرخه‌های مرجع باید با capture list و weak/unowned مدیریت شوند.", "این درس بخشی از «20. Swift Closures» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Closure Capturing\nfunc makeCounter() -> () -> Int {\n    var count = 0\n    return {\n        count += 1\n        return count\n    }\n}\nlet counter = makeCounter()\nprint(counter(), counter())",
        "1 2",
        "در closureهایی که به self ارجاع می‌دهند از capture list و weak self استفاده کن تا چرخهٔ حافظه ایجاد نشود. (تمرین «Closure Capturing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(671,
        "Capturing Values",
        "Capturing Values: Closure در Swift بلوک خودکفای کد است که می‌تواند مقدارها را از محیط اطراف خود capture کند و به‌عنوان مقدار منتقل شود.",
        ["Capturing Values: Closureها نحو کوتاه، استنتاج نوع و نام‌های اختصاری $0 را پشتیبانی می‌کنند؛ trailing closure خوانایی فراخوانی را بالا می‌برد.", "Capturing Values: Closureهای escaping پس از بازگشت تابع زنده می‌مانند و در چرخه‌های مرجع باید با capture list و weak/unowned مدیریت شوند.", "این درس بخشی از «20. Swift Closures» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Capturing Values\nfunc makeCounter() -> () -> Int {\n    var count = 0\n    return {\n        count += 1\n        return count\n    }\n}\nlet counter = makeCounter()\nprint(counter(), counter())",
        "1 2",
        "در closureهایی که به self ارجاع می‌دهند از capture list و weak self استفاده کن تا چرخهٔ حافظه ایجاد نشود. (تمرین «Capturing Values» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(672,
        "Capturing Variables",
        "Capturing Variables: Closure در Swift بلوک خودکفای کد است که می‌تواند مقدارها را از محیط اطراف خود capture کند و به‌عنوان مقدار منتقل شود.",
        ["Capturing Variables: Closureها نحو کوتاه، استنتاج نوع و نام‌های اختصاری $0 را پشتیبانی می‌کنند؛ trailing closure خوانایی فراخوانی را بالا می‌برد.", "Capturing Variables: Closureهای escaping پس از بازگشت تابع زنده می‌مانند و در چرخه‌های مرجع باید با capture list و weak/unowned مدیریت شوند.", "این درس بخشی از «20. Swift Closures» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Capturing Variables\nfunc makeCounter() -> () -> Int {\n    var count = 0\n    return {\n        count += 1\n        return count\n    }\n}\nlet counter = makeCounter()\nprint(counter(), counter())",
        "1 2",
        "در closureهایی که به self ارجاع می‌دهند از capture list و weak self استفاده کن تا چرخهٔ حافظه ایجاد نشود. (تمرین «Capturing Variables» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(673,
        "Closure Capture Lists",
        "Closure Capture Lists: Closure در Swift بلوک خودکفای کد است که می‌تواند مقدارها را از محیط اطراف خود capture کند و به‌عنوان مقدار منتقل شود.",
        ["Closure Capture Lists: Closureها نحو کوتاه، استنتاج نوع و نام‌های اختصاری $0 را پشتیبانی می‌کنند؛ trailing closure خوانایی فراخوانی را بالا می‌برد.", "Closure Capture Lists: Closureهای escaping پس از بازگشت تابع زنده می‌مانند و در چرخه‌های مرجع باید با capture list و weak/unowned مدیریت شوند.", "این درس بخشی از «20. Swift Closures» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Closure Capture Lists\nlet value = 10\nlet closure = { [value] in\n    value * 2\n}\nprint(closure())",
        "20",
        "در closureهایی که به self ارجاع می‌دهند از capture list و weak self استفاده کن تا چرخهٔ حافظه ایجاد نشود. (تمرین «Closure Capture Lists» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(674,
        "Escaping Closures",
        "Escaping Closures: Closure در Swift بلوک خودکفای کد است که می‌تواند مقدارها را از محیط اطراف خود capture کند و به‌عنوان مقدار منتقل شود.",
        ["Escaping Closures: Closureها نحو کوتاه، استنتاج نوع و نام‌های اختصاری $0 را پشتیبانی می‌کنند؛ trailing closure خوانایی فراخوانی را بالا می‌برد.", "Escaping Closures: Closureهای escaping پس از بازگشت تابع زنده می‌مانند و در چرخه‌های مرجع باید با capture list و weak/unowned مدیریت شوند.", "این درس بخشی از «20. Swift Closures» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Escaping Closures\nclass Runner {\n    var action: () -> Void = {}\n    func set(_ action: @escaping () -> Void) {\n        self.action = action\n    }\n}\nlet runner = Runner()\nrunner.set { print(\"run\") }\nrunner.action()",
        "run",
        "در closureهایی که به self ارجاع می‌دهند از capture list و weak self استفاده کن تا چرخهٔ حافظه ایجاد نشود. (تمرین «Escaping Closures» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(675,
        "@escaping",
        "@escaping: Closure در Swift بلوک خودکفای کد است که می‌تواند مقدارها را از محیط اطراف خود capture کند و به‌عنوان مقدار منتقل شود.",
        ["@escaping: Closureها نحو کوتاه، استنتاج نوع و نام‌های اختصاری $0 را پشتیبانی می‌کنند؛ trailing closure خوانایی فراخوانی را بالا می‌برد.", "@escaping: Closureهای escaping پس از بازگشت تابع زنده می‌مانند و در چرخه‌های مرجع باید با capture list و weak/unowned مدیریت شوند.", "این درس بخشی از «20. Swift Closures» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// @escaping\nclass Runner {\n    var action: () -> Void = {}\n    func set(_ action: @escaping () -> Void) {\n        self.action = action\n    }\n}\nlet runner = Runner()\nrunner.set { print(\"run\") }\nrunner.action()",
        "run",
        "در closureهایی که به self ارجاع می‌دهند از capture list و weak self استفاده کن تا چرخهٔ حافظه ایجاد نشود. (تمرین «@escaping» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(676,
        "Non-Escaping Closures",
        "Non-Escaping Closures: Closure در Swift بلوک خودکفای کد است که می‌تواند مقدارها را از محیط اطراف خود capture کند و به‌عنوان مقدار منتقل شود.",
        ["Non-Escaping Closures: Closureها نحو کوتاه، استنتاج نوع و نام‌های اختصاری $0 را پشتیبانی می‌کنند؛ trailing closure خوانایی فراخوانی را بالا می‌برد.", "Non-Escaping Closures: Closureهای escaping پس از بازگشت تابع زنده می‌مانند و در چرخه‌های مرجع باید با capture list و weak/unowned مدیریت شوند.", "این درس بخشی از «20. Swift Closures» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Non-Escaping Closures\nclass Runner {\n    var action: () -> Void = {}\n    func set(_ action: @escaping () -> Void) {\n        self.action = action\n    }\n}\nlet runner = Runner()\nrunner.set { print(\"run\") }\nrunner.action()",
        "run",
        "در closureهایی که به self ارجاع می‌دهند از capture list و weak self استفاده کن تا چرخهٔ حافظه ایجاد نشود. (تمرین «Non-Escaping Closures» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(677,
        "@autoclosure",
        "@autoclosure: Closure در Swift بلوک خودکفای کد است که می‌تواند مقدارها را از محیط اطراف خود capture کند و به‌عنوان مقدار منتقل شود.",
        ["@autoclosure: Closureها نحو کوتاه، استنتاج نوع و نام‌های اختصاری $0 را پشتیبانی می‌کنند؛ trailing closure خوانایی فراخوانی را بالا می‌برد.", "@autoclosure: Closureهای escaping پس از بازگشت تابع زنده می‌مانند و در چرخه‌های مرجع باید با capture list و weak/unowned مدیریت شوند.", "این درس بخشی از «20. Swift Closures» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// @autoclosure\nfunc check(_ condition: @autoclosure () -> Bool) -> Bool {\n    condition()\n}\nprint(check(true))",
        "true",
        "در closureهایی که به self ارجاع می‌دهند از capture list و weak self استفاده کن تا چرخهٔ حافظه ایجاد نشود. (تمرین «@autoclosure» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(678,
        "Closure as Function Argument",
        "Closure as Function Argument: Closure در Swift بلوک خودکفای کد است که می‌تواند مقدارها را از محیط اطراف خود capture کند و به‌عنوان مقدار منتقل شود.",
        ["Closure as Function Argument: Closureها نحو کوتاه، استنتاج نوع و نام‌های اختصاری $0 را پشتیبانی می‌کنند؛ trailing closure خوانایی فراخوانی را بالا می‌برد.", "Closure as Function Argument: Closureهای escaping پس از بازگشت تابع زنده می‌مانند و در چرخه‌های مرجع باید با capture list و weak/unowned مدیریت شوند.", "این درس بخشی از «20. Swift Closures» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Closure as Function Argument\nfunc makeTransformer() -> (Int) -> Int {\n    { $0 + 1 }\n}\nlet transform = makeTransformer()\nprint(transform(4))",
        "5",
        "در closureهایی که به self ارجاع می‌دهند از capture list و weak self استفاده کن تا چرخهٔ حافظه ایجاد نشود. (تمرین «Closure as Function Argument» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(679,
        "Closure as Return Value",
        "Closure as Return Value: Closure در Swift بلوک خودکفای کد است که می‌تواند مقدارها را از محیط اطراف خود capture کند و به‌عنوان مقدار منتقل شود.",
        ["Closure as Return Value: Closureها نحو کوتاه، استنتاج نوع و نام‌های اختصاری $0 را پشتیبانی می‌کنند؛ trailing closure خوانایی فراخوانی را بالا می‌برد.", "Closure as Return Value: Closureهای escaping پس از بازگشت تابع زنده می‌مانند و در چرخه‌های مرجع باید با capture list و weak/unowned مدیریت شوند.", "این درس بخشی از «20. Swift Closures» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Closure as Return Value\nfunc makeTransformer() -> (Int) -> Int {\n    { $0 + 1 }\n}\nlet transform = makeTransformer()\nprint(transform(4))",
        "5",
        "در closureهایی که به self ارجاع می‌دهند از capture list و weak self استفاده کن تا چرخهٔ حافظه ایجاد نشود. (تمرین «Closure as Return Value» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(680,
        "Closure Type",
        "Closure Type: Closure در Swift بلوک خودکفای کد است که می‌تواند مقدارها را از محیط اطراف خود capture کند و به‌عنوان مقدار منتقل شود.",
        ["Closure Type: Closureها نحو کوتاه، استنتاج نوع و نام‌های اختصاری $0 را پشتیبانی می‌کنند؛ trailing closure خوانایی فراخوانی را بالا می‌برد.", "Closure Type: Closureهای escaping پس از بازگشت تابع زنده می‌مانند و در چرخه‌های مرجع باید با capture list و weak/unowned مدیریت شوند.", "این درس بخشی از «20. Swift Closures» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Closure Type\nfunc makeTransformer() -> (Int) -> Int {\n    { $0 + 1 }\n}\nlet transform = makeTransformer()\nprint(transform(4))",
        "5",
        "در closureهایی که به self ارجاع می‌دهند از capture list و weak self استفاده کن تا چرخهٔ حافظه ایجاد نشود. (تمرین «Closure Type» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(681,
        "Closure Composition",
        "Closure Composition: Closure در Swift بلوک خودکفای کد است که می‌تواند مقدارها را از محیط اطراف خود capture کند و به‌عنوان مقدار منتقل شود.",
        ["Closure Composition: Closureها نحو کوتاه، استنتاج نوع و نام‌های اختصاری $0 را پشتیبانی می‌کنند؛ trailing closure خوانایی فراخوانی را بالا می‌برد.", "Closure Composition: Closureهای escaping پس از بازگشت تابع زنده می‌مانند و در چرخه‌های مرجع باید با capture list و weak/unowned مدیریت شوند.", "این درس بخشی از «20. Swift Closures» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Closure Composition\nlet addOne: (Int) -> Int = { $0 + 1 }\nlet double: (Int) -> Int = { $0 * 2 }\nlet composed = { double(addOne($0)) }\nprint(composed(2))",
        "6",
        "در closureهایی که به self ارجاع می‌دهند از capture list و weak self استفاده کن تا چرخهٔ حافظه ایجاد نشود. (تمرین «Closure Composition» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(682,
        "Closure Memory Management",
        "Closure Memory Management: Closure در Swift بلوک خودکفای کد است که می‌تواند مقدارها را از محیط اطراف خود capture کند و به‌عنوان مقدار منتقل شود.",
        ["Closure Memory Management: Closureها نحو کوتاه، استنتاج نوع و نام‌های اختصاری $0 را پشتیبانی می‌کنند؛ trailing closure خوانایی فراخوانی را بالا می‌برد.", "Closure Memory Management: Closureهای escaping پس از بازگشت تابع زنده می‌مانند و در چرخه‌های مرجع باید با capture list و weak/unowned مدیریت شوند.", "این درس بخشی از «20. Swift Closures» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Closure Memory Management\nclass Owner {\n    var action: (() -> Void)?\n    func setup() {\n        action = { [weak self] in\n            print(self == nil ? \"released\" : \"alive\")\n        }\n    }\n}\nlet owner = Owner()\nowner.setup()\nowner.action?()",
        "alive",
        "در closureهایی که به self ارجاع می‌دهند از capture list و weak self استفاده کن تا چرخهٔ حافظه ایجاد نشود. (تمرین «Closure Memory Management» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(683,
        "Strong Reference Cycles",
        "Strong Reference Cycles: Closure در Swift بلوک خودکفای کد است که می‌تواند مقدارها را از محیط اطراف خود capture کند و به‌عنوان مقدار منتقل شود.",
        ["Strong Reference Cycles: Closureها نحو کوتاه، استنتاج نوع و نام‌های اختصاری $0 را پشتیبانی می‌کنند؛ trailing closure خوانایی فراخوانی را بالا می‌برد.", "Strong Reference Cycles: Closureهای escaping پس از بازگشت تابع زنده می‌مانند و در چرخه‌های مرجع باید با capture list و weak/unowned مدیریت شوند.", "این درس بخشی از «20. Swift Closures» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Strong Reference Cycles\nclass Owner {\n    var action: (() -> Void)?\n    func setup() {\n        action = { [weak self] in\n            print(self == nil ? \"released\" : \"alive\")\n        }\n    }\n}\nlet owner = Owner()\nowner.setup()\nowner.action?()",
        "alive",
        "در closureهایی که به self ارجاع می‌دهند از capture list و weak self استفاده کن تا چرخهٔ حافظه ایجاد نشود. (تمرین «Strong Reference Cycles» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(684,
        "Closure Best Practices",
        "Closure Best Practices: Closure در Swift بلوک خودکفای کد است که می‌تواند مقدارها را از محیط اطراف خود capture کند و به‌عنوان مقدار منتقل شود.",
        ["Closure Best Practices: Closureها نحو کوتاه، استنتاج نوع و نام‌های اختصاری $0 را پشتیبانی می‌کنند؛ trailing closure خوانایی فراخوانی را بالا می‌برد.", "Closure Best Practices: Closureهای escaping پس از بازگشت تابع زنده می‌مانند و در چرخه‌های مرجع باید با capture list و weak/unowned مدیریت شوند.", "این درس بخشی از «20. Swift Closures» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Closure Best Practices\nclass Owner {\n    var action: (() -> Void)?\n    func setup() {\n        action = { [weak self] in\n            print(self == nil ? \"released\" : \"alive\")\n        }\n    }\n}\nlet owner = Owner()\nowner.setup()\nowner.action?()",
        "alive",
        "در closureهایی که به self ارجاع می‌دهند از capture list و weak self استفاده کن تا چرخهٔ حافظه ایجاد نشود. (تمرین «Closure Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
