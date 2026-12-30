(function () {
    const add = swiftGroup("15. Swift Arrays");

    add(467,
        "Swift Arrays",
        "Swift Arrays: Array در Swift مجموعه‌ای مرتب و اندیس‌دار با نوع مقدار است که عملیات افزودن، حذف، جست‌وجو و تبدیل تابعی را پشتیبانی می‌کند.",
        ["Swift Arrays: آرایه‌ها با literal، initializer یا تکرار مقدار ساخته می‌شوند؛ اندیس از صفر شروع می‌شود و slicing نوع ArraySlice برمی‌گرداند.", "Swift Arrays: متدهای map، filter، reduce، sorted و contains عملیات رایج را بدون حلقهٔ دستی انجام می‌دهند.", "این درس بخشی از «15. Swift Arrays» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Swift Arrays\nlet numbers: [Int] = [1, 2, 3]\nlet inferred = [4, 5]\nprint(numbers, inferred)",
        "[1, 2, 3] [4, 5]",
        "برای آرایه‌های بزرگ از reserveCapacity و عملیات غیرتغییری مانند map و filter استفاده کن. (تمرین «Swift Arrays» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(468,
        "Array Declaration",
        "Array Declaration: Array در Swift مجموعه‌ای مرتب و اندیس‌دار با نوع مقدار است که عملیات افزودن، حذف، جست‌وجو و تبدیل تابعی را پشتیبانی می‌کند.",
        ["Array Declaration: آرایه‌ها با literal، initializer یا تکرار مقدار ساخته می‌شوند؛ اندیس از صفر شروع می‌شود و slicing نوع ArraySlice برمی‌گرداند.", "Array Declaration: متدهای map، filter، reduce، sorted و contains عملیات رایج را بدون حلقهٔ دستی انجام می‌دهند.", "این درس بخشی از «15. Swift Arrays» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Array Declaration\nlet numbers: [Int] = [1, 2, 3]\nlet inferred = [4, 5]\nprint(numbers, inferred)",
        "[1, 2, 3] [4, 5]",
        "برای آرایه‌های بزرگ از reserveCapacity و عملیات غیرتغییری مانند map و filter استفاده کن. (تمرین «Array Declaration» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(469,
        "Array Initialization",
        "Array Initialization: Array در Swift مجموعه‌ای مرتب و اندیس‌دار با نوع مقدار است که عملیات افزودن، حذف، جست‌وجو و تبدیل تابعی را پشتیبانی می‌کند.",
        ["Array Initialization: آرایه‌ها با literal، initializer یا تکرار مقدار ساخته می‌شوند؛ اندیس از صفر شروع می‌شود و slicing نوع ArraySlice برمی‌گرداند.", "Array Initialization: متدهای map، filter، reduce، sorted و contains عملیات رایج را بدون حلقهٔ دستی انجام می‌دهند.", "این درس بخشی از «15. Swift Arrays» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Array Initialization\nlet numbers: [Int] = [1, 2, 3]\nlet inferred = [4, 5]\nprint(numbers, inferred)",
        "[1, 2, 3] [4, 5]",
        "برای آرایه‌های بزرگ از reserveCapacity و عملیات غیرتغییری مانند map و filter استفاده کن. (تمرین «Array Initialization» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(470,
        "Empty Arrays",
        "Empty Arrays: Array در Swift مجموعه‌ای مرتب و اندیس‌دار با نوع مقدار است که عملیات افزودن، حذف، جست‌وجو و تبدیل تابعی را پشتیبانی می‌کند.",
        ["Empty Arrays: آرایه‌ها با literal، initializer یا تکرار مقدار ساخته می‌شوند؛ اندیس از صفر شروع می‌شود و slicing نوع ArraySlice برمی‌گرداند.", "Empty Arrays: متدهای map، filter، reduce، sorted و contains عملیات رایج را بدون حلقهٔ دستی انجام می‌دهند.", "این درس بخشی از «15. Swift Arrays» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Empty Arrays\nvar items: [String] = []\nprint(items.isEmpty, items.count)",
        "true 0",
        "برای آرایه‌های بزرگ از reserveCapacity و عملیات غیرتغییری مانند map و filter استفاده کن. (تمرین «Empty Arrays» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(471,
        "Array Literals",
        "Array Literals: Array در Swift مجموعه‌ای مرتب و اندیس‌دار با نوع مقدار است که عملیات افزودن، حذف، جست‌وجو و تبدیل تابعی را پشتیبانی می‌کند.",
        ["Array Literals: آرایه‌ها با literal، initializer یا تکرار مقدار ساخته می‌شوند؛ اندیس از صفر شروع می‌شود و slicing نوع ArraySlice برمی‌گرداند.", "Array Literals: متدهای map، filter، reduce، sorted و contains عملیات رایج را بدون حلقهٔ دستی انجام می‌دهند.", "این درس بخشی از «15. Swift Arrays» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Array Literals\nlet numbers: [Int] = [1, 2, 3]\nlet inferred = [4, 5]\nprint(numbers, inferred)",
        "[1, 2, 3] [4, 5]",
        "برای آرایه‌های بزرگ از reserveCapacity و عملیات غیرتغییری مانند map و filter استفاده کن. (تمرین «Array Literals» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(472,
        "Array Type Annotation",
        "Array Type Annotation: Array در Swift مجموعه‌ای مرتب و اندیس‌دار با نوع مقدار است که عملیات افزودن، حذف، جست‌وجو و تبدیل تابعی را پشتیبانی می‌کند.",
        ["Array Type Annotation: آرایه‌ها با literal، initializer یا تکرار مقدار ساخته می‌شوند؛ اندیس از صفر شروع می‌شود و slicing نوع ArraySlice برمی‌گرداند.", "Array Type Annotation: متدهای map، filter، reduce، sorted و contains عملیات رایج را بدون حلقهٔ دستی انجام می‌دهند.", "این درس بخشی از «15. Swift Arrays» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Array Type Annotation\nlet numbers: [Int] = [1, 2, 3]\nlet inferred = [4, 5]\nprint(numbers, inferred)",
        "[1, 2, 3] [4, 5]",
        "برای آرایه‌های بزرگ از reserveCapacity و عملیات غیرتغییری مانند map و filter استفاده کن. (تمرین «Array Type Annotation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(473,
        "Array Type Inference",
        "Array Type Inference: Array در Swift مجموعه‌ای مرتب و اندیس‌دار با نوع مقدار است که عملیات افزودن، حذف، جست‌وجو و تبدیل تابعی را پشتیبانی می‌کند.",
        ["Array Type Inference: آرایه‌ها با literal، initializer یا تکرار مقدار ساخته می‌شوند؛ اندیس از صفر شروع می‌شود و slicing نوع ArraySlice برمی‌گرداند.", "Array Type Inference: متدهای map، filter، reduce، sorted و contains عملیات رایج را بدون حلقهٔ دستی انجام می‌دهند.", "این درس بخشی از «15. Swift Arrays» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Array Type Inference\nlet numbers: [Int] = [1, 2, 3]\nlet inferred = [4, 5]\nprint(numbers, inferred)",
        "[1, 2, 3] [4, 5]",
        "برای آرایه‌های بزرگ از reserveCapacity و عملیات غیرتغییری مانند map و filter استفاده کن. (تمرین «Array Type Inference» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(474,
        "Array Elements",
        "Array Elements: Array در Swift مجموعه‌ای مرتب و اندیس‌دار با نوع مقدار است که عملیات افزودن، حذف، جست‌وجو و تبدیل تابعی را پشتیبانی می‌کند.",
        ["Array Elements: آرایه‌ها با literal، initializer یا تکرار مقدار ساخته می‌شوند؛ اندیس از صفر شروع می‌شود و slicing نوع ArraySlice برمی‌گرداند.", "Array Elements: متدهای map، filter، reduce، sorted و contains عملیات رایج را بدون حلقهٔ دستی انجام می‌دهند.", "این درس بخشی از «15. Swift Arrays» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Array Elements\nvar values = [10, 20, 30]\nvalues.reserveCapacity(5)\nprint(values[0], values.count, values.indices.last ?? 0)",
        "10 3 2",
        "برای آرایه‌های بزرگ از reserveCapacity و عملیات غیرتغییری مانند map و filter استفاده کن. (تمرین «Array Elements» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(475,
        "Array Count",
        "Array Count: Array در Swift مجموعه‌ای مرتب و اندیس‌دار با نوع مقدار است که عملیات افزودن، حذف، جست‌وجو و تبدیل تابعی را پشتیبانی می‌کند.",
        ["Array Count: آرایه‌ها با literal، initializer یا تکرار مقدار ساخته می‌شوند؛ اندیس از صفر شروع می‌شود و slicing نوع ArraySlice برمی‌گرداند.", "Array Count: متدهای map، filter، reduce، sorted و contains عملیات رایج را بدون حلقهٔ دستی انجام می‌دهند.", "این درس بخشی از «15. Swift Arrays» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Array Count\nvar values = [10, 20, 30]\nvalues.reserveCapacity(5)\nprint(values[0], values.count, values.indices.last ?? 0)",
        "10 3 2",
        "برای آرایه‌های بزرگ از reserveCapacity و عملیات غیرتغییری مانند map و filter استفاده کن. (تمرین «Array Count» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(476,
        "Array Capacity",
        "Array Capacity: Array در Swift مجموعه‌ای مرتب و اندیس‌دار با نوع مقدار است که عملیات افزودن، حذف، جست‌وجو و تبدیل تابعی را پشتیبانی می‌کند.",
        ["Array Capacity: آرایه‌ها با literal، initializer یا تکرار مقدار ساخته می‌شوند؛ اندیس از صفر شروع می‌شود و slicing نوع ArraySlice برمی‌گرداند.", "Array Capacity: متدهای map، filter، reduce، sorted و contains عملیات رایج را بدون حلقهٔ دستی انجام می‌دهند.", "این درس بخشی از «15. Swift Arrays» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Array Capacity\nvar values = [10, 20, 30]\nvalues.reserveCapacity(5)\nprint(values[0], values.count, values.indices.last ?? 0)",
        "10 3 2",
        "برای آرایه‌های بزرگ از reserveCapacity و عملیات غیرتغییری مانند map و filter استفاده کن. (تمرین «Array Capacity» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(477,
        "Array Indices",
        "Array Indices: Array در Swift مجموعه‌ای مرتب و اندیس‌دار با نوع مقدار است که عملیات افزودن، حذف، جست‌وجو و تبدیل تابعی را پشتیبانی می‌کند.",
        ["Array Indices: آرایه‌ها با literal، initializer یا تکرار مقدار ساخته می‌شوند؛ اندیس از صفر شروع می‌شود و slicing نوع ArraySlice برمی‌گرداند.", "Array Indices: متدهای map، filter، reduce، sorted و contains عملیات رایج را بدون حلقهٔ دستی انجام می‌دهند.", "این درس بخشی از «15. Swift Arrays» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Array Indices\nvar values = [10, 20, 30]\nvalues.reserveCapacity(5)\nprint(values[0], values.count, values.indices.last ?? 0)",
        "10 3 2",
        "برای آرایه‌های بزرگ از reserveCapacity و عملیات غیرتغییری مانند map و filter استفاده کن. (تمرین «Array Indices» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(478,
        "Array Indexing",
        "Array Indexing: Array در Swift مجموعه‌ای مرتب و اندیس‌دار با نوع مقدار است که عملیات افزودن، حذف، جست‌وجو و تبدیل تابعی را پشتیبانی می‌کند.",
        ["Array Indexing: آرایه‌ها با literal، initializer یا تکرار مقدار ساخته می‌شوند؛ اندیس از صفر شروع می‌شود و slicing نوع ArraySlice برمی‌گرداند.", "Array Indexing: متدهای map، filter، reduce، sorted و contains عملیات رایج را بدون حلقهٔ دستی انجام می‌دهند.", "این درس بخشی از «15. Swift Arrays» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Array Indexing\nvar values = [10, 20, 30]\nvalues.reserveCapacity(5)\nprint(values[0], values.count, values.indices.last ?? 0)",
        "10 3 2",
        "برای آرایه‌های بزرگ از reserveCapacity و عملیات غیرتغییری مانند map و filter استفاده کن. (تمرین «Array Indexing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(479,
        "Accessing Array Elements",
        "Accessing Array Elements: Array در Swift مجموعه‌ای مرتب و اندیس‌دار با نوع مقدار است که عملیات افزودن، حذف، جست‌وجو و تبدیل تابعی را پشتیبانی می‌کند.",
        ["Accessing Array Elements: آرایه‌ها با literal، initializer یا تکرار مقدار ساخته می‌شوند؛ اندیس از صفر شروع می‌شود و slicing نوع ArraySlice برمی‌گرداند.", "Accessing Array Elements: متدهای map، filter، reduce، sorted و contains عملیات رایج را بدون حلقهٔ دستی انجام می‌دهند.", "این درس بخشی از «15. Swift Arrays» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Accessing Array Elements\nvar values = [10, 20, 30]\nvalues.reserveCapacity(5)\nprint(values[0], values.count, values.indices.last ?? 0)",
        "10 3 2",
        "برای آرایه‌های بزرگ از reserveCapacity و عملیات غیرتغییری مانند map و filter استفاده کن. (تمرین «Accessing Array Elements» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(480,
        "Array Slicing",
        "Array Slicing: Array در Swift مجموعه‌ای مرتب و اندیس‌دار با نوع مقدار است که عملیات افزودن، حذف، جست‌وجو و تبدیل تابعی را پشتیبانی می‌کند.",
        ["Array Slicing: آرایه‌ها با literal، initializer یا تکرار مقدار ساخته می‌شوند؛ اندیس از صفر شروع می‌شود و slicing نوع ArraySlice برمی‌گرداند.", "Array Slicing: متدهای map، filter، reduce، sorted و contains عملیات رایج را بدون حلقهٔ دستی انجام می‌دهند.", "این درس بخشی از «15. Swift Arrays» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Array Slicing\nlet values = [1, 2, 3, 4]\nlet slice = values[1..<3]\nprint(Array(slice))",
        "[2, 3]",
        "برای آرایه‌های بزرگ از reserveCapacity و عملیات غیرتغییری مانند map و filter استفاده کن. (تمرین «Array Slicing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(481,
        "Array Subarrays",
        "Array Subarrays: Array در Swift مجموعه‌ای مرتب و اندیس‌دار با نوع مقدار است که عملیات افزودن، حذف، جست‌وجو و تبدیل تابعی را پشتیبانی می‌کند.",
        ["Array Subarrays: آرایه‌ها با literal، initializer یا تکرار مقدار ساخته می‌شوند؛ اندیس از صفر شروع می‌شود و slicing نوع ArraySlice برمی‌گرداند.", "Array Subarrays: متدهای map، filter، reduce، sorted و contains عملیات رایج را بدون حلقهٔ دستی انجام می‌دهند.", "این درس بخشی از «15. Swift Arrays» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Array Subarrays\nlet values = [1, 2, 3, 4]\nlet slice = values[1..<3]\nprint(Array(slice))",
        "[2, 3]",
        "برای آرایه‌های بزرگ از reserveCapacity و عملیات غیرتغییری مانند map و filter استفاده کن. (تمرین «Array Subarrays» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(482,
        "Array Modification",
        "Array Modification: Array در Swift مجموعه‌ای مرتب و اندیس‌دار با نوع مقدار است که عملیات افزودن، حذف، جست‌وجو و تبدیل تابعی را پشتیبانی می‌کند.",
        ["Array Modification: آرایه‌ها با literal، initializer یا تکرار مقدار ساخته می‌شوند؛ اندیس از صفر شروع می‌شود و slicing نوع ArraySlice برمی‌گرداند.", "Array Modification: متدهای map، filter، reduce، sorted و contains عملیات رایج را بدون حلقهٔ دستی انجام می‌دهند.", "این درس بخشی از «15. Swift Arrays» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Array Modification\nvar values = [1, 2]\nvalues.append(3)\nvalues.insert(0, at: 0)\nprint(values)",
        "[0, 1, 2, 3]",
        "برای آرایه‌های بزرگ از reserveCapacity و عملیات غیرتغییری مانند map و filter استفاده کن. (تمرین «Array Modification» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(483,
        "Adding Array Elements",
        "Adding Array Elements: Array در Swift مجموعه‌ای مرتب و اندیس‌دار با نوع مقدار است که عملیات افزودن، حذف، جست‌وجو و تبدیل تابعی را پشتیبانی می‌کند.",
        ["Adding Array Elements: آرایه‌ها با literal، initializer یا تکرار مقدار ساخته می‌شوند؛ اندیس از صفر شروع می‌شود و slicing نوع ArraySlice برمی‌گرداند.", "Adding Array Elements: متدهای map، filter، reduce، sorted و contains عملیات رایج را بدون حلقهٔ دستی انجام می‌دهند.", "این درس بخشی از «15. Swift Arrays» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Adding Array Elements\nvar values = [1, 2]\nvalues.append(3)\nvalues.insert(0, at: 0)\nprint(values)",
        "[0, 1, 2, 3]",
        "برای آرایه‌های بزرگ از reserveCapacity و عملیات غیرتغییری مانند map و filter استفاده کن. (تمرین «Adding Array Elements» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(484,
        "append()",
        "append(): Array در Swift مجموعه‌ای مرتب و اندیس‌دار با نوع مقدار است که عملیات افزودن، حذف، جست‌وجو و تبدیل تابعی را پشتیبانی می‌کند.",
        ["append(): آرایه‌ها با literal، initializer یا تکرار مقدار ساخته می‌شوند؛ اندیس از صفر شروع می‌شود و slicing نوع ArraySlice برمی‌گرداند.", "append(): متدهای map، filter، reduce، sorted و contains عملیات رایج را بدون حلقهٔ دستی انجام می‌دهند.", "این درس بخشی از «15. Swift Arrays» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// append()\nvar values = [1, 2]\nvalues.append(3)\nvalues.insert(0, at: 0)\nprint(values)",
        "[0, 1, 2, 3]",
        "برای آرایه‌های بزرگ از reserveCapacity و عملیات غیرتغییری مانند map و filter استفاده کن. (تمرین «append()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(485,
        "insert()",
        "insert(): Array در Swift مجموعه‌ای مرتب و اندیس‌دار با نوع مقدار است که عملیات افزودن، حذف، جست‌وجو و تبدیل تابعی را پشتیبانی می‌کند.",
        ["insert(): آرایه‌ها با literal، initializer یا تکرار مقدار ساخته می‌شوند؛ اندیس از صفر شروع می‌شود و slicing نوع ArraySlice برمی‌گرداند.", "insert(): متدهای map، filter، reduce، sorted و contains عملیات رایج را بدون حلقهٔ دستی انجام می‌دهند.", "این درس بخشی از «15. Swift Arrays» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// insert()\nvar values = [1, 2]\nvalues.append(3)\nvalues.insert(0, at: 0)\nprint(values)",
        "[0, 1, 2, 3]",
        "برای آرایه‌های بزرگ از reserveCapacity و عملیات غیرتغییری مانند map و filter استفاده کن. (تمرین «insert()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(486,
        "Removing Array Elements",
        "Removing Array Elements: Array در Swift مجموعه‌ای مرتب و اندیس‌دار با نوع مقدار است که عملیات افزودن، حذف، جست‌وجو و تبدیل تابعی را پشتیبانی می‌کند.",
        ["Removing Array Elements: آرایه‌ها با literal، initializer یا تکرار مقدار ساخته می‌شوند؛ اندیس از صفر شروع می‌شود و slicing نوع ArraySlice برمی‌گرداند.", "Removing Array Elements: متدهای map، filter، reduce، sorted و contains عملیات رایج را بدون حلقهٔ دستی انجام می‌دهند.", "این درس بخشی از «15. Swift Arrays» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Removing Array Elements\nvar values = [1, 2, 3]\nvalues.removeFirst()\nvalues.removeLast()\nprint(values)\nvalues.removeAll()\nprint(values.isEmpty)",
        "[2]\ntrue",
        "برای آرایه‌های بزرگ از reserveCapacity و عملیات غیرتغییری مانند map و filter استفاده کن. (تمرین «Removing Array Elements» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(487,
        "remove()",
        "remove(): Array در Swift مجموعه‌ای مرتب و اندیس‌دار با نوع مقدار است که عملیات افزودن، حذف، جست‌وجو و تبدیل تابعی را پشتیبانی می‌کند.",
        ["remove(): آرایه‌ها با literal، initializer یا تکرار مقدار ساخته می‌شوند؛ اندیس از صفر شروع می‌شود و slicing نوع ArraySlice برمی‌گرداند.", "remove(): متدهای map، filter، reduce، sorted و contains عملیات رایج را بدون حلقهٔ دستی انجام می‌دهند.", "این درس بخشی از «15. Swift Arrays» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// remove()\nvar values = [1, 2, 3]\nvalues.removeFirst()\nvalues.removeLast()\nprint(values)\nvalues.removeAll()\nprint(values.isEmpty)",
        "[2]\ntrue",
        "برای آرایه‌های بزرگ از reserveCapacity و عملیات غیرتغییری مانند map و filter استفاده کن. (تمرین «remove()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(488,
        "removeFirst()",
        "removeFirst(): Array در Swift مجموعه‌ای مرتب و اندیس‌دار با نوع مقدار است که عملیات افزودن، حذف، جست‌وجو و تبدیل تابعی را پشتیبانی می‌کند.",
        ["removeFirst(): آرایه‌ها با literal، initializer یا تکرار مقدار ساخته می‌شوند؛ اندیس از صفر شروع می‌شود و slicing نوع ArraySlice برمی‌گرداند.", "removeFirst(): متدهای map، filter، reduce، sorted و contains عملیات رایج را بدون حلقهٔ دستی انجام می‌دهند.", "این درس بخشی از «15. Swift Arrays» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// removeFirst()\nvar values = [1, 2, 3]\nvalues.removeFirst()\nvalues.removeLast()\nprint(values)\nvalues.removeAll()\nprint(values.isEmpty)",
        "[2]\ntrue",
        "برای آرایه‌های بزرگ از reserveCapacity و عملیات غیرتغییری مانند map و filter استفاده کن. (تمرین «removeFirst()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(489,
        "removeLast()",
        "removeLast(): Array در Swift مجموعه‌ای مرتب و اندیس‌دار با نوع مقدار است که عملیات افزودن، حذف، جست‌وجو و تبدیل تابعی را پشتیبانی می‌کند.",
        ["removeLast(): آرایه‌ها با literal، initializer یا تکرار مقدار ساخته می‌شوند؛ اندیس از صفر شروع می‌شود و slicing نوع ArraySlice برمی‌گرداند.", "removeLast(): متدهای map، filter، reduce، sorted و contains عملیات رایج را بدون حلقهٔ دستی انجام می‌دهند.", "این درس بخشی از «15. Swift Arrays» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// removeLast()\nvar values = [1, 2, 3]\nvalues.removeFirst()\nvalues.removeLast()\nprint(values)\nvalues.removeAll()\nprint(values.isEmpty)",
        "[2]\ntrue",
        "برای آرایه‌های بزرگ از reserveCapacity و عملیات غیرتغییری مانند map و filter استفاده کن. (تمرین «removeLast()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(490,
        "removeAll()",
        "removeAll(): Array در Swift مجموعه‌ای مرتب و اندیس‌دار با نوع مقدار است که عملیات افزودن، حذف، جست‌وجو و تبدیل تابعی را پشتیبانی می‌کند.",
        ["removeAll(): آرایه‌ها با literal، initializer یا تکرار مقدار ساخته می‌شوند؛ اندیس از صفر شروع می‌شود و slicing نوع ArraySlice برمی‌گرداند.", "removeAll(): متدهای map، filter، reduce، sorted و contains عملیات رایج را بدون حلقهٔ دستی انجام می‌دهند.", "این درس بخشی از «15. Swift Arrays» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// removeAll()\nvar values = [1, 2, 3]\nvalues.removeFirst()\nvalues.removeLast()\nprint(values)\nvalues.removeAll()\nprint(values.isEmpty)",
        "[2]\ntrue",
        "برای آرایه‌های بزرگ از reserveCapacity و عملیات غیرتغییری مانند map و filter استفاده کن. (تمرین «removeAll()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(491,
        "Array Replacement",
        "Array Replacement: Array در Swift مجموعه‌ای مرتب و اندیس‌دار با نوع مقدار است که عملیات افزودن، حذف، جست‌وجو و تبدیل تابعی را پشتیبانی می‌کند.",
        ["Array Replacement: آرایه‌ها با literal، initializer یا تکرار مقدار ساخته می‌شوند؛ اندیس از صفر شروع می‌شود و slicing نوع ArraySlice برمی‌گرداند.", "Array Replacement: متدهای map، filter، reduce، sorted و contains عملیات رایج را بدون حلقهٔ دستی انجام می‌دهند.", "این درس بخشی از «15. Swift Arrays» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Array Replacement\nvar first = [1, 2]\nfirst[1] = 9\nlet combined = first + [3, 4]\nprint(combined)",
        "[1, 9, 3, 4]",
        "برای آرایه‌های بزرگ از reserveCapacity و عملیات غیرتغییری مانند map و filter استفاده کن. (تمرین «Array Replacement» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(492,
        "Array Concatenation",
        "Array Concatenation: Array در Swift مجموعه‌ای مرتب و اندیس‌دار با نوع مقدار است که عملیات افزودن، حذف، جست‌وجو و تبدیل تابعی را پشتیبانی می‌کند.",
        ["Array Concatenation: آرایه‌ها با literal، initializer یا تکرار مقدار ساخته می‌شوند؛ اندیس از صفر شروع می‌شود و slicing نوع ArraySlice برمی‌گرداند.", "Array Concatenation: متدهای map، filter، reduce، sorted و contains عملیات رایج را بدون حلقهٔ دستی انجام می‌دهند.", "این درس بخشی از «15. Swift Arrays» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Array Concatenation\nvar first = [1, 2]\nfirst[1] = 9\nlet combined = first + [3, 4]\nprint(combined)",
        "[1, 9, 3, 4]",
        "برای آرایه‌های بزرگ از reserveCapacity و عملیات غیرتغییری مانند map و filter استفاده کن. (تمرین «Array Concatenation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(493,
        "Array Sorting",
        "Array Sorting: Array در Swift مجموعه‌ای مرتب و اندیس‌دار با نوع مقدار است که عملیات افزودن، حذف، جست‌وجو و تبدیل تابعی را پشتیبانی می‌کند.",
        ["Array Sorting: آرایه‌ها با literal، initializer یا تکرار مقدار ساخته می‌شوند؛ اندیس از صفر شروع می‌شود و slicing نوع ArraySlice برمی‌گرداند.", "Array Sorting: متدهای map، filter، reduce، sorted و contains عملیات رایج را بدون حلقهٔ دستی انجام می‌دهند.", "این درس بخشی از «15. Swift Arrays» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Array Sorting\nvar values = [3, 1, 2]\nlet sortedCopy = values.sorted()\nvalues.sort()\nprint(sortedCopy, values)",
        "[1, 2, 3] [1, 2, 3]",
        "برای آرایه‌های بزرگ از reserveCapacity و عملیات غیرتغییری مانند map و filter استفاده کن. (تمرین «Array Sorting» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(494,
        "sort()",
        "sort(): Array در Swift مجموعه‌ای مرتب و اندیس‌دار با نوع مقدار است که عملیات افزودن، حذف، جست‌وجو و تبدیل تابعی را پشتیبانی می‌کند.",
        ["sort(): آرایه‌ها با literal، initializer یا تکرار مقدار ساخته می‌شوند؛ اندیس از صفر شروع می‌شود و slicing نوع ArraySlice برمی‌گرداند.", "sort(): متدهای map، filter، reduce، sorted و contains عملیات رایج را بدون حلقهٔ دستی انجام می‌دهند.", "این درس بخشی از «15. Swift Arrays» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// sort()\nvar values = [3, 1, 2]\nlet sortedCopy = values.sorted()\nvalues.sort()\nprint(sortedCopy, values)",
        "[1, 2, 3] [1, 2, 3]",
        "برای آرایه‌های بزرگ از reserveCapacity و عملیات غیرتغییری مانند map و filter استفاده کن. (تمرین «sort()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(495,
        "sorted()",
        "sorted(): Array در Swift مجموعه‌ای مرتب و اندیس‌دار با نوع مقدار است که عملیات افزودن، حذف، جست‌وجو و تبدیل تابعی را پشتیبانی می‌کند.",
        ["sorted(): آرایه‌ها با literal، initializer یا تکرار مقدار ساخته می‌شوند؛ اندیس از صفر شروع می‌شود و slicing نوع ArraySlice برمی‌گرداند.", "sorted(): متدهای map، filter، reduce، sorted و contains عملیات رایج را بدون حلقهٔ دستی انجام می‌دهند.", "این درس بخشی از «15. Swift Arrays» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// sorted()\nvar values = [3, 1, 2]\nlet sortedCopy = values.sorted()\nvalues.sort()\nprint(sortedCopy, values)",
        "[1, 2, 3] [1, 2, 3]",
        "برای آرایه‌های بزرگ از reserveCapacity و عملیات غیرتغییری مانند map و filter استفاده کن. (تمرین «sorted()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(496,
        "Array Reversal",
        "Array Reversal: Array در Swift مجموعه‌ای مرتب و اندیس‌دار با نوع مقدار است که عملیات افزودن، حذف، جست‌وجو و تبدیل تابعی را پشتیبانی می‌کند.",
        ["Array Reversal: آرایه‌ها با literal، initializer یا تکرار مقدار ساخته می‌شوند؛ اندیس از صفر شروع می‌شود و slicing نوع ArraySlice برمی‌گرداند.", "Array Reversal: متدهای map، filter، reduce، sorted و contains عملیات رایج را بدون حلقهٔ دستی انجام می‌دهند.", "این درس بخشی از «15. Swift Arrays» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Array Reversal\nlet values = [1, 2, 3]\nprint(Array(values.reversed()))",
        "[3, 2, 1]",
        "برای آرایه‌های بزرگ از reserveCapacity و عملیات غیرتغییری مانند map و filter استفاده کن. (تمرین «Array Reversal» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(497,
        "reversed()",
        "reversed(): Array در Swift مجموعه‌ای مرتب و اندیس‌دار با نوع مقدار است که عملیات افزودن، حذف، جست‌وجو و تبدیل تابعی را پشتیبانی می‌کند.",
        ["reversed(): آرایه‌ها با literal، initializer یا تکرار مقدار ساخته می‌شوند؛ اندیس از صفر شروع می‌شود و slicing نوع ArraySlice برمی‌گرداند.", "reversed(): متدهای map، filter، reduce، sorted و contains عملیات رایج را بدون حلقهٔ دستی انجام می‌دهند.", "این درس بخشی از «15. Swift Arrays» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// reversed()\nlet values = [1, 2, 3]\nprint(Array(values.reversed()))",
        "[3, 2, 1]",
        "برای آرایه‌های بزرگ از reserveCapacity و عملیات غیرتغییری مانند map و filter استفاده کن. (تمرین «reversed()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(498,
        "Array Filtering",
        "Array Filtering: Array در Swift مجموعه‌ای مرتب و اندیس‌دار با نوع مقدار است که عملیات افزودن، حذف، جست‌وجو و تبدیل تابعی را پشتیبانی می‌کند.",
        ["Array Filtering: آرایه‌ها با literal، initializer یا تکرار مقدار ساخته می‌شوند؛ اندیس از صفر شروع می‌شود و slicing نوع ArraySlice برمی‌گرداند.", "Array Filtering: متدهای map، filter، reduce، sorted و contains عملیات رایج را بدون حلقهٔ دستی انجام می‌دهند.", "این درس بخشی از «15. Swift Arrays» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Array Filtering\nlet values = [1, 2, 3, 4]\nprint(values.filter { $0 % 2 == 0 }.map { $0 * $0 })",
        "[4, 16]",
        "برای آرایه‌های بزرگ از reserveCapacity و عملیات غیرتغییری مانند map و filter استفاده کن. (تمرین «Array Filtering» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(499,
        "filter()",
        "filter(): Array در Swift مجموعه‌ای مرتب و اندیس‌دار با نوع مقدار است که عملیات افزودن، حذف، جست‌وجو و تبدیل تابعی را پشتیبانی می‌کند.",
        ["filter(): آرایه‌ها با literal، initializer یا تکرار مقدار ساخته می‌شوند؛ اندیس از صفر شروع می‌شود و slicing نوع ArraySlice برمی‌گرداند.", "filter(): متدهای map، filter، reduce، sorted و contains عملیات رایج را بدون حلقهٔ دستی انجام می‌دهند.", "این درس بخشی از «15. Swift Arrays» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// filter()\nlet values = [1, 2, 3, 4]\nprint(values.filter { $0 % 2 == 0 }.map { $0 * $0 })",
        "[4, 16]",
        "برای آرایه‌های بزرگ از reserveCapacity و عملیات غیرتغییری مانند map و filter استفاده کن. (تمرین «filter()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(500,
        "Array Mapping",
        "Array Mapping: Array در Swift مجموعه‌ای مرتب و اندیس‌دار با نوع مقدار است که عملیات افزودن، حذف، جست‌وجو و تبدیل تابعی را پشتیبانی می‌کند.",
        ["Array Mapping: آرایه‌ها با literal، initializer یا تکرار مقدار ساخته می‌شوند؛ اندیس از صفر شروع می‌شود و slicing نوع ArraySlice برمی‌گرداند.", "Array Mapping: متدهای map، filter، reduce، sorted و contains عملیات رایج را بدون حلقهٔ دستی انجام می‌دهند.", "این درس بخشی از «15. Swift Arrays» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Array Mapping\nlet values = [1, 2, 3, 4]\nprint(values.filter { $0 % 2 == 0 }.map { $0 * $0 })",
        "[4, 16]",
        "برای آرایه‌های بزرگ از reserveCapacity و عملیات غیرتغییری مانند map و filter استفاده کن. (تمرین «Array Mapping» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(501,
        "map()",
        "map(): Array در Swift مجموعه‌ای مرتب و اندیس‌دار با نوع مقدار است که عملیات افزودن، حذف، جست‌وجو و تبدیل تابعی را پشتیبانی می‌کند.",
        ["map(): آرایه‌ها با literal، initializer یا تکرار مقدار ساخته می‌شوند؛ اندیس از صفر شروع می‌شود و slicing نوع ArraySlice برمی‌گرداند.", "map(): متدهای map، filter، reduce، sorted و contains عملیات رایج را بدون حلقهٔ دستی انجام می‌دهند.", "این درس بخشی از «15. Swift Arrays» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// map()\nlet values = [1, 2, 3, 4]\nprint(values.filter { $0 % 2 == 0 }.map { $0 * $0 })",
        "[4, 16]",
        "برای آرایه‌های بزرگ از reserveCapacity و عملیات غیرتغییری مانند map و filter استفاده کن. (تمرین «map()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(502,
        "compactMap()",
        "compactMap(): Array در Swift مجموعه‌ای مرتب و اندیس‌دار با نوع مقدار است که عملیات افزودن، حذف، جست‌وجو و تبدیل تابعی را پشتیبانی می‌کند.",
        ["compactMap(): آرایه‌ها با literal، initializer یا تکرار مقدار ساخته می‌شوند؛ اندیس از صفر شروع می‌شود و slicing نوع ArraySlice برمی‌گرداند.", "compactMap(): متدهای map، filter، reduce، sorted و contains عملیات رایج را بدون حلقهٔ دستی انجام می‌دهند.", "این درس بخشی از «15. Swift Arrays» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// compactMap()\nlet strings = [\"1\", \"x\", \"2\"]\nlet numbers = strings.compactMap { Int($0) }\nlet flat = [[1, 2], [3]].flatMap { $0 }\nprint(numbers, flat)",
        "[1, 2] [1, 2, 3]",
        "برای آرایه‌های بزرگ از reserveCapacity و عملیات غیرتغییری مانند map و filter استفاده کن. (تمرین «compactMap()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(503,
        "flatMap()",
        "flatMap(): Array در Swift مجموعه‌ای مرتب و اندیس‌دار با نوع مقدار است که عملیات افزودن، حذف، جست‌وجو و تبدیل تابعی را پشتیبانی می‌کند.",
        ["flatMap(): آرایه‌ها با literal، initializer یا تکرار مقدار ساخته می‌شوند؛ اندیس از صفر شروع می‌شود و slicing نوع ArraySlice برمی‌گرداند.", "flatMap(): متدهای map، filter، reduce، sorted و contains عملیات رایج را بدون حلقهٔ دستی انجام می‌دهند.", "این درس بخشی از «15. Swift Arrays» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// flatMap()\nlet strings = [\"1\", \"x\", \"2\"]\nlet numbers = strings.compactMap { Int($0) }\nlet flat = [[1, 2], [3]].flatMap { $0 }\nprint(numbers, flat)",
        "[1, 2] [1, 2, 3]",
        "برای آرایه‌های بزرگ از reserveCapacity و عملیات غیرتغییری مانند map و filter استفاده کن. (تمرین «flatMap()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(504,
        "Array Reduction",
        "Array Reduction: Array در Swift مجموعه‌ای مرتب و اندیس‌دار با نوع مقدار است که عملیات افزودن، حذف، جست‌وجو و تبدیل تابعی را پشتیبانی می‌کند.",
        ["Array Reduction: آرایه‌ها با literal، initializer یا تکرار مقدار ساخته می‌شوند؛ اندیس از صفر شروع می‌شود و slicing نوع ArraySlice برمی‌گرداند.", "Array Reduction: متدهای map، filter، reduce، sorted و contains عملیات رایج را بدون حلقهٔ دستی انجام می‌دهند.", "این درس بخشی از «15. Swift Arrays» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Array Reduction\nlet values = [1, 2, 3, 4]\nprint(values.reduce(0, +))",
        "10",
        "برای آرایه‌های بزرگ از reserveCapacity و عملیات غیرتغییری مانند map و filter استفاده کن. (تمرین «Array Reduction» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(505,
        "reduce()",
        "reduce(): Array در Swift مجموعه‌ای مرتب و اندیس‌دار با نوع مقدار است که عملیات افزودن، حذف، جست‌وجو و تبدیل تابعی را پشتیبانی می‌کند.",
        ["reduce(): آرایه‌ها با literal، initializer یا تکرار مقدار ساخته می‌شوند؛ اندیس از صفر شروع می‌شود و slicing نوع ArraySlice برمی‌گرداند.", "reduce(): متدهای map، filter، reduce، sorted و contains عملیات رایج را بدون حلقهٔ دستی انجام می‌دهند.", "این درس بخشی از «15. Swift Arrays» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// reduce()\nlet values = [1, 2, 3, 4]\nprint(values.reduce(0, +))",
        "10",
        "برای آرایه‌های بزرگ از reserveCapacity و عملیات غیرتغییری مانند map و filter استفاده کن. (تمرین «reduce()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(506,
        "Array Searching",
        "Array Searching: Array در Swift مجموعه‌ای مرتب و اندیس‌دار با نوع مقدار است که عملیات افزودن، حذف، جست‌وجو و تبدیل تابعی را پشتیبانی می‌کند.",
        ["Array Searching: آرایه‌ها با literal، initializer یا تکرار مقدار ساخته می‌شوند؛ اندیس از صفر شروع می‌شود و slicing نوع ArraySlice برمی‌گرداند.", "Array Searching: متدهای map، filter، reduce، sorted و contains عملیات رایج را بدون حلقهٔ دستی انجام می‌دهند.", "این درس بخشی از «15. Swift Arrays» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Array Searching\nlet values = [10, 20, 30]\nprint(values.contains(20), values.first(where: { $0 > 15 }) ?? 0, values.firstIndex(of: 30) ?? -1)",
        "true 20 2",
        "برای آرایه‌های بزرگ از reserveCapacity و عملیات غیرتغییری مانند map و filter استفاده کن. (تمرین «Array Searching» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(507,
        "contains()",
        "contains(): Array در Swift مجموعه‌ای مرتب و اندیس‌دار با نوع مقدار است که عملیات افزودن، حذف، جست‌وجو و تبدیل تابعی را پشتیبانی می‌کند.",
        ["contains(): آرایه‌ها با literal، initializer یا تکرار مقدار ساخته می‌شوند؛ اندیس از صفر شروع می‌شود و slicing نوع ArraySlice برمی‌گرداند.", "contains(): متدهای map، filter، reduce، sorted و contains عملیات رایج را بدون حلقهٔ دستی انجام می‌دهند.", "این درس بخشی از «15. Swift Arrays» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// contains()\nlet values = [10, 20, 30]\nprint(values.contains(20), values.first(where: { $0 > 15 }) ?? 0, values.firstIndex(of: 30) ?? -1)",
        "true 20 2",
        "برای آرایه‌های بزرگ از reserveCapacity و عملیات غیرتغییری مانند map و filter استفاده کن. (تمرین «contains()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(508,
        "first(where:)",
        "first(where:): Array در Swift مجموعه‌ای مرتب و اندیس‌دار با نوع مقدار است که عملیات افزودن، حذف، جست‌وجو و تبدیل تابعی را پشتیبانی می‌کند.",
        ["first(where:): آرایه‌ها با literal، initializer یا تکرار مقدار ساخته می‌شوند؛ اندیس از صفر شروع می‌شود و slicing نوع ArraySlice برمی‌گرداند.", "first(where:): متدهای map، filter، reduce، sorted و contains عملیات رایج را بدون حلقهٔ دستی انجام می‌دهند.", "این درس بخشی از «15. Swift Arrays» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// first(where:)\nlet values = [10, 20, 30]\nprint(values.contains(20), values.first(where: { $0 > 15 }) ?? 0, values.firstIndex(of: 30) ?? -1)",
        "true 20 2",
        "برای آرایه‌های بزرگ از reserveCapacity و عملیات غیرتغییری مانند map و filter استفاده کن. (تمرین «first(where:)» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(509,
        "firstIndex(of:)",
        "firstIndex(of:): Array در Swift مجموعه‌ای مرتب و اندیس‌دار با نوع مقدار است که عملیات افزودن، حذف، جست‌وجو و تبدیل تابعی را پشتیبانی می‌کند.",
        ["firstIndex(of:): آرایه‌ها با literal، initializer یا تکرار مقدار ساخته می‌شوند؛ اندیس از صفر شروع می‌شود و slicing نوع ArraySlice برمی‌گرداند.", "firstIndex(of:): متدهای map، filter، reduce، sorted و contains عملیات رایج را بدون حلقهٔ دستی انجام می‌دهند.", "این درس بخشی از «15. Swift Arrays» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// firstIndex(of:)\nlet values = [10, 20, 30]\nprint(values.contains(20), values.first(where: { $0 > 15 }) ?? 0, values.firstIndex(of: 30) ?? -1)",
        "true 20 2",
        "برای آرایه‌های بزرگ از reserveCapacity و عملیات غیرتغییری مانند map و filter استفاده کن. (تمرین «firstIndex(of:)» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(510,
        "Array Enumeration",
        "Array Enumeration: Array در Swift مجموعه‌ای مرتب و اندیس‌دار با نوع مقدار است که عملیات افزودن، حذف، جست‌وجو و تبدیل تابعی را پشتیبانی می‌کند.",
        ["Array Enumeration: آرایه‌ها با literal، initializer یا تکرار مقدار ساخته می‌شوند؛ اندیس از صفر شروع می‌شود و slicing نوع ArraySlice برمی‌گرداند.", "Array Enumeration: متدهای map، filter، reduce، sorted و contains عملیات رایج را بدون حلقهٔ دستی انجام می‌دهند.", "این درس بخشی از «15. Swift Arrays» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Array Enumeration\nfor (index, value) in [\"a\", \"b\"].enumerated() {\n    print(index, value)\n}",
        "0 a\n1 b",
        "برای آرایه‌های بزرگ از reserveCapacity و عملیات غیرتغییری مانند map و filter استفاده کن. (تمرین «Array Enumeration» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(511,
        "enumerated()",
        "enumerated(): Array در Swift مجموعه‌ای مرتب و اندیس‌دار با نوع مقدار است که عملیات افزودن، حذف، جست‌وجو و تبدیل تابعی را پشتیبانی می‌کند.",
        ["enumerated(): آرایه‌ها با literal، initializer یا تکرار مقدار ساخته می‌شوند؛ اندیس از صفر شروع می‌شود و slicing نوع ArraySlice برمی‌گرداند.", "enumerated(): متدهای map، filter، reduce، sorted و contains عملیات رایج را بدون حلقهٔ دستی انجام می‌دهند.", "این درس بخشی از «15. Swift Arrays» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// enumerated()\nfor (index, value) in [\"a\", \"b\"].enumerated() {\n    print(index, value)\n}",
        "0 a\n1 b",
        "برای آرایه‌های بزرگ از reserveCapacity و عملیات غیرتغییری مانند map و filter استفاده کن. (تمرین «enumerated()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(512,
        "Array Comparison",
        "Array Comparison: Array در Swift مجموعه‌ای مرتب و اندیس‌دار با نوع مقدار است که عملیات افزودن، حذف، جست‌وجو و تبدیل تابعی را پشتیبانی می‌کند.",
        ["Array Comparison: آرایه‌ها با literal، initializer یا تکرار مقدار ساخته می‌شوند؛ اندیس از صفر شروع می‌شود و slicing نوع ArraySlice برمی‌گرداند.", "Array Comparison: متدهای map، filter، reduce، sorted و contains عملیات رایج را بدون حلقهٔ دستی انجام می‌دهند.", "این درس بخشی از «15. Swift Arrays» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Array Comparison\nvar grid = [[1, 2], [3, 4]]\ngrid[0][1] = 5\nvar copy = grid\ncopy[0][0] = 9\nprint(grid == [[1, 5], [3, 4]], grid[0][0])",
        "true 1",
        "برای آرایه‌های بزرگ از reserveCapacity و عملیات غیرتغییری مانند map و filter استفاده کن. (تمرین «Array Comparison» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(513,
        "Array Equality",
        "Array Equality: Array در Swift مجموعه‌ای مرتب و اندیس‌دار با نوع مقدار است که عملیات افزودن، حذف، جست‌وجو و تبدیل تابعی را پشتیبانی می‌کند.",
        ["Array Equality: آرایه‌ها با literal، initializer یا تکرار مقدار ساخته می‌شوند؛ اندیس از صفر شروع می‌شود و slicing نوع ArraySlice برمی‌گرداند.", "Array Equality: متدهای map، filter، reduce، sorted و contains عملیات رایج را بدون حلقهٔ دستی انجام می‌دهند.", "این درس بخشی از «15. Swift Arrays» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Array Equality\nvar grid = [[1, 2], [3, 4]]\ngrid[0][1] = 5\nvar copy = grid\ncopy[0][0] = 9\nprint(grid == [[1, 5], [3, 4]], grid[0][0])",
        "true 1",
        "برای آرایه‌های بزرگ از reserveCapacity و عملیات غیرتغییری مانند map و filter استفاده کن. (تمرین «Array Equality» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(514,
        "Multidimensional Arrays",
        "Multidimensional Arrays: Array در Swift مجموعه‌ای مرتب و اندیس‌دار با نوع مقدار است که عملیات افزودن، حذف، جست‌وجو و تبدیل تابعی را پشتیبانی می‌کند.",
        ["Multidimensional Arrays: آرایه‌ها با literal، initializer یا تکرار مقدار ساخته می‌شوند؛ اندیس از صفر شروع می‌شود و slicing نوع ArraySlice برمی‌گرداند.", "Multidimensional Arrays: متدهای map، filter، reduce، sorted و contains عملیات رایج را بدون حلقهٔ دستی انجام می‌دهند.", "این درس بخشی از «15. Swift Arrays» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Multidimensional Arrays\nvar grid = [[1, 2], [3, 4]]\ngrid[0][1] = 5\nvar copy = grid\ncopy[0][0] = 9\nprint(grid == [[1, 5], [3, 4]], grid[0][0])",
        "true 1",
        "برای آرایه‌های بزرگ از reserveCapacity و عملیات غیرتغییری مانند map و filter استفاده کن. (تمرین «Multidimensional Arrays» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(515,
        "Nested Arrays",
        "Nested Arrays: Array در Swift مجموعه‌ای مرتب و اندیس‌دار با نوع مقدار است که عملیات افزودن، حذف، جست‌وجو و تبدیل تابعی را پشتیبانی می‌کند.",
        ["Nested Arrays: آرایه‌ها با literal، initializer یا تکرار مقدار ساخته می‌شوند؛ اندیس از صفر شروع می‌شود و slicing نوع ArraySlice برمی‌گرداند.", "Nested Arrays: متدهای map، filter، reduce، sorted و contains عملیات رایج را بدون حلقهٔ دستی انجام می‌دهند.", "این درس بخشی از «15. Swift Arrays» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Nested Arrays\nvar grid = [[1, 2], [3, 4]]\ngrid[0][1] = 5\nvar copy = grid\ncopy[0][0] = 9\nprint(grid == [[1, 5], [3, 4]], grid[0][0])",
        "true 1",
        "برای آرایه‌های بزرگ از reserveCapacity و عملیات غیرتغییری مانند map و filter استفاده کن. (تمرین «Nested Arrays» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(516,
        "Array Copying",
        "Array Copying: Array در Swift مجموعه‌ای مرتب و اندیس‌دار با نوع مقدار است که عملیات افزودن، حذف، جست‌وجو و تبدیل تابعی را پشتیبانی می‌کند.",
        ["Array Copying: آرایه‌ها با literal، initializer یا تکرار مقدار ساخته می‌شوند؛ اندیس از صفر شروع می‌شود و slicing نوع ArraySlice برمی‌گرداند.", "Array Copying: متدهای map، filter، reduce، sorted و contains عملیات رایج را بدون حلقهٔ دستی انجام می‌دهند.", "این درس بخشی از «15. Swift Arrays» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Array Copying\nvar grid = [[1, 2], [3, 4]]\ngrid[0][1] = 5\nvar copy = grid\ncopy[0][0] = 9\nprint(grid == [[1, 5], [3, 4]], grid[0][0])",
        "true 1",
        "برای آرایه‌های بزرگ از reserveCapacity و عملیات غیرتغییری مانند map و filter استفاده کن. (تمرین «Array Copying» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(517,
        "Array Mutability",
        "Array Mutability: Array در Swift مجموعه‌ای مرتب و اندیس‌دار با نوع مقدار است که عملیات افزودن، حذف، جست‌وجو و تبدیل تابعی را پشتیبانی می‌کند.",
        ["Array Mutability: آرایه‌ها با literal، initializer یا تکرار مقدار ساخته می‌شوند؛ اندیس از صفر شروع می‌شود و slicing نوع ArraySlice برمی‌گرداند.", "Array Mutability: متدهای map، filter، reduce، sorted و contains عملیات رایج را بدون حلقهٔ دستی انجام می‌دهند.", "این درس بخشی از «15. Swift Arrays» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Array Mutability\nvar grid = [[1, 2], [3, 4]]\ngrid[0][1] = 5\nvar copy = grid\ncopy[0][0] = 9\nprint(grid == [[1, 5], [3, 4]], grid[0][0])",
        "true 1",
        "برای آرایه‌های بزرگ از reserveCapacity و عملیات غیرتغییری مانند map و filter استفاده کن. (تمرین «Array Mutability» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(518,
        "Array Performance",
        "Array Performance: Array در Swift مجموعه‌ای مرتب و اندیس‌دار با نوع مقدار است که عملیات افزودن، حذف، جست‌وجو و تبدیل تابعی را پشتیبانی می‌کند.",
        ["Array Performance: آرایه‌ها با literal، initializer یا تکرار مقدار ساخته می‌شوند؛ اندیس از صفر شروع می‌شود و slicing نوع ArraySlice برمی‌گرداند.", "Array Performance: متدهای map، filter، reduce، sorted و contains عملیات رایج را بدون حلقهٔ دستی انجام می‌دهند.", "این درس بخشی از «15. Swift Arrays» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Array Performance\nvar grid = [[1, 2], [3, 4]]\ngrid[0][1] = 5\nvar copy = grid\ncopy[0][0] = 9\nprint(grid == [[1, 5], [3, 4]], grid[0][0])",
        "true 1",
        "برای آرایه‌های بزرگ از reserveCapacity و عملیات غیرتغییری مانند map و filter استفاده کن. (تمرین «Array Performance» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(519,
        "Array Best Practices",
        "Array Best Practices: Array در Swift مجموعه‌ای مرتب و اندیس‌دار با نوع مقدار است که عملیات افزودن، حذف، جست‌وجو و تبدیل تابعی را پشتیبانی می‌کند.",
        ["Array Best Practices: آرایه‌ها با literal، initializer یا تکرار مقدار ساخته می‌شوند؛ اندیس از صفر شروع می‌شود و slicing نوع ArraySlice برمی‌گرداند.", "Array Best Practices: متدهای map، filter، reduce، sorted و contains عملیات رایج را بدون حلقهٔ دستی انجام می‌دهند.", "این درس بخشی از «15. Swift Arrays» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Array Best Practices\nvar grid = [[1, 2], [3, 4]]\ngrid[0][1] = 5\nvar copy = grid\ncopy[0][0] = 9\nprint(grid == [[1, 5], [3, 4]], grid[0][0])",
        "true 1",
        "برای آرایه‌های بزرگ از reserveCapacity و عملیات غیرتغییری مانند map و filter استفاده کن. (تمرین «Array Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
