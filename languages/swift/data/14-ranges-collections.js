(function () {
    const add = swiftGroup("14. Swift Ranges and Collections");

    add(443,
        "Swift Collections",
        "Swift Collections: مجموعه‌ها در Swift بر پایهٔ پروتکل‌های Sequence و Collection ساخته شده‌اند و Array، Set و Dictionary پیاده‌سازی‌های اصلی آن‌اند.",
        ["Swift Collections: پروتکل Collection دسترسی اندیسی، count، first، last و slicing را فراهم می‌کند و Sequence پیمایش یک‌بارمصرف را.", "Swift Collections: مجموعه‌های Swift نوع مقدار هستند، کپی کم‌هزینه با Copy-on-Write دارند و mutation فقط روی نسخهٔ محلی اثر می‌گذارد.", "این درس بخشی از «14. Swift Ranges and Collections» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Swift Collections\nfunc total<C: Collection>(_ items: C) -> Int where C.Element == Int {\n    items.reduce(0, +)\n}\nprint(total([1, 2, 3]))",
        "6",
        "نوع مجموعه را بر اساس نیاز به ترتیب، یکتایی و جست‌وجوی سریع انتخاب کن. (تمرین «Swift Collections» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(444,
        "Collection Protocol",
        "Collection Protocol: مجموعه‌ها در Swift بر پایهٔ پروتکل‌های Sequence و Collection ساخته شده‌اند و Array، Set و Dictionary پیاده‌سازی‌های اصلی آن‌اند.",
        ["Collection Protocol: پروتکل Collection دسترسی اندیسی، count، first، last و slicing را فراهم می‌کند و Sequence پیمایش یک‌بارمصرف را.", "Collection Protocol: مجموعه‌های Swift نوع مقدار هستند، کپی کم‌هزینه با Copy-on-Write دارند و mutation فقط روی نسخهٔ محلی اثر می‌گذارد.", "این درس بخشی از «14. Swift Ranges and Collections» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Collection Protocol\nfunc total<C: Collection>(_ items: C) -> Int where C.Element == Int {\n    items.reduce(0, +)\n}\nprint(total([1, 2, 3]))",
        "6",
        "نوع مجموعه را بر اساس نیاز به ترتیب، یکتایی و جست‌وجوی سریع انتخاب کن. (تمرین «Collection Protocol» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(445,
        "Sequence Protocol",
        "Sequence Protocol: مجموعه‌ها در Swift بر پایهٔ پروتکل‌های Sequence و Collection ساخته شده‌اند و Array، Set و Dictionary پیاده‌سازی‌های اصلی آن‌اند.",
        ["Sequence Protocol: پروتکل Collection دسترسی اندیسی، count، first، last و slicing را فراهم می‌کند و Sequence پیمایش یک‌بارمصرف را.", "Sequence Protocol: مجموعه‌های Swift نوع مقدار هستند، کپی کم‌هزینه با Copy-on-Write دارند و mutation فقط روی نسخهٔ محلی اثر می‌گذارد.", "این درس بخشی از «14. Swift Ranges and Collections» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Sequence Protocol\nfunc total<C: Collection>(_ items: C) -> Int where C.Element == Int {\n    items.reduce(0, +)\n}\nprint(total([1, 2, 3]))",
        "6",
        "نوع مجموعه را بر اساس نیاز به ترتیب، یکتایی و جست‌وجوی سریع انتخاب کن. (تمرین «Sequence Protocol» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(446,
        "Collection Types",
        "Collection Types: مجموعه‌ها در Swift بر پایهٔ پروتکل‌های Sequence و Collection ساخته شده‌اند و Array، Set و Dictionary پیاده‌سازی‌های اصلی آن‌اند.",
        ["Collection Types: پروتکل Collection دسترسی اندیسی، count، first، last و slicing را فراهم می‌کند و Sequence پیمایش یک‌بارمصرف را.", "Collection Types: مجموعه‌های Swift نوع مقدار هستند، کپی کم‌هزینه با Copy-on-Write دارند و mutation فقط روی نسخهٔ محلی اثر می‌گذارد.", "این درس بخشی از «14. Swift Ranges and Collections» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Collection Types\nfunc total<C: Collection>(_ items: C) -> Int where C.Element == Int {\n    items.reduce(0, +)\n}\nprint(total([1, 2, 3]))",
        "6",
        "نوع مجموعه را بر اساس نیاز به ترتیب، یکتایی و جست‌وجوی سریع انتخاب کن. (تمرین «Collection Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(447,
        "Collection Indexing",
        "Collection Indexing: مجموعه‌ها در Swift بر پایهٔ پروتکل‌های Sequence و Collection ساخته شده‌اند و Array، Set و Dictionary پیاده‌سازی‌های اصلی آن‌اند.",
        ["Collection Indexing: پروتکل Collection دسترسی اندیسی، count، first، last و slicing را فراهم می‌کند و Sequence پیمایش یک‌بارمصرف را.", "Collection Indexing: مجموعه‌های Swift نوع مقدار هستند، کپی کم‌هزینه با Copy-on-Write دارند و mutation فقط روی نسخهٔ محلی اثر می‌گذارد.", "این درس بخشی از «14. Swift Ranges and Collections» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Collection Indexing\nlet items = [\"a\", \"b\", \"c\"]\nlet index = items.index(items.startIndex, offsetBy: 1)\nprint(items[index], items.count, items.indices.count)",
        "b 3 3",
        "نوع مجموعه را بر اساس نیاز به ترتیب، یکتایی و جست‌وجوی سریع انتخاب کن. (تمرین «Collection Indexing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(448,
        "Collection Iteration",
        "Collection Iteration: مجموعه‌ها در Swift بر پایهٔ پروتکل‌های Sequence و Collection ساخته شده‌اند و Array، Set و Dictionary پیاده‌سازی‌های اصلی آن‌اند.",
        ["Collection Iteration: پروتکل Collection دسترسی اندیسی، count، first، last و slicing را فراهم می‌کند و Sequence پیمایش یک‌بارمصرف را.", "Collection Iteration: مجموعه‌های Swift نوع مقدار هستند، کپی کم‌هزینه با Copy-on-Write دارند و mutation فقط روی نسخهٔ محلی اثر می‌گذارد.", "این درس بخشی از «14. Swift Ranges and Collections» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Collection Iteration\nfor item in [1, 2] {\n    print(item)\n}",
        "1\n2",
        "نوع مجموعه را بر اساس نیاز به ترتیب، یکتایی و جست‌وجوی سریع انتخاب کن. (تمرین «Collection Iteration» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(449,
        "Collection Slicing",
        "Collection Slicing: مجموعه‌ها در Swift بر پایهٔ پروتکل‌های Sequence و Collection ساخته شده‌اند و Array، Set و Dictionary پیاده‌سازی‌های اصلی آن‌اند.",
        ["Collection Slicing: پروتکل Collection دسترسی اندیسی، count، first، last و slicing را فراهم می‌کند و Sequence پیمایش یک‌بارمصرف را.", "Collection Slicing: مجموعه‌های Swift نوع مقدار هستند، کپی کم‌هزینه با Copy-on-Write دارند و mutation فقط روی نسخهٔ محلی اثر می‌گذارد.", "این درس بخشی از «14. Swift Ranges and Collections» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Collection Slicing\nlet values = [1, 2, 3, 4]\nprint(Array(values[1...2]))",
        "[2, 3]",
        "نوع مجموعه را بر اساس نیاز به ترتیب، یکتایی و جست‌وجوی سریع انتخاب کن. (تمرین «Collection Slicing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(450,
        "Collection Mutability",
        "Collection Mutability: مجموعه‌ها در Swift بر پایهٔ پروتکل‌های Sequence و Collection ساخته شده‌اند و Array، Set و Dictionary پیاده‌سازی‌های اصلی آن‌اند.",
        ["Collection Mutability: پروتکل Collection دسترسی اندیسی، count، first، last و slicing را فراهم می‌کند و Sequence پیمایش یک‌بارمصرف را.", "Collection Mutability: مجموعه‌های Swift نوع مقدار هستند، کپی کم‌هزینه با Copy-on-Write دارند و mutation فقط روی نسخهٔ محلی اثر می‌گذارد.", "این درس بخشی از «14. Swift Ranges and Collections» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Collection Mutability\nvar first = [1, 2]\nvar second = first\nsecond.append(3)\nprint(first, second)",
        "[1, 2] [1, 2, 3]",
        "نوع مجموعه را بر اساس نیاز به ترتیب، یکتایی و جست‌وجوی سریع انتخاب کن. (تمرین «Collection Mutability» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(451,
        "Collection Immutability",
        "Collection Immutability: مجموعه‌ها در Swift بر پایهٔ پروتکل‌های Sequence و Collection ساخته شده‌اند و Array، Set و Dictionary پیاده‌سازی‌های اصلی آن‌اند.",
        ["Collection Immutability: پروتکل Collection دسترسی اندیسی، count، first، last و slicing را فراهم می‌کند و Sequence پیمایش یک‌بارمصرف را.", "Collection Immutability: مجموعه‌های Swift نوع مقدار هستند، کپی کم‌هزینه با Copy-on-Write دارند و mutation فقط روی نسخهٔ محلی اثر می‌گذارد.", "این درس بخشی از «14. Swift Ranges and Collections» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Collection Immutability\nvar first = [1, 2]\nvar second = first\nsecond.append(3)\nprint(first, second)",
        "[1, 2] [1, 2, 3]",
        "نوع مجموعه را بر اساس نیاز به ترتیب، یکتایی و جست‌وجوی سریع انتخاب کن. (تمرین «Collection Immutability» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(452,
        "Collection Copying",
        "Collection Copying: مجموعه‌ها در Swift بر پایهٔ پروتکل‌های Sequence و Collection ساخته شده‌اند و Array، Set و Dictionary پیاده‌سازی‌های اصلی آن‌اند.",
        ["Collection Copying: پروتکل Collection دسترسی اندیسی، count، first، last و slicing را فراهم می‌کند و Sequence پیمایش یک‌بارمصرف را.", "Collection Copying: مجموعه‌های Swift نوع مقدار هستند، کپی کم‌هزینه با Copy-on-Write دارند و mutation فقط روی نسخهٔ محلی اثر می‌گذارد.", "این درس بخشی از «14. Swift Ranges and Collections» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Collection Copying\nvar first = [1, 2]\nvar second = first\nsecond.append(3)\nprint(first, second)",
        "[1, 2] [1, 2, 3]",
        "نوع مجموعه را بر اساس نیاز به ترتیب، یکتایی و جست‌وجوی سریع انتخاب کن. (تمرین «Collection Copying» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(453,
        "Collection Value Semantics",
        "Collection Value Semantics: مجموعه‌ها در Swift بر پایهٔ پروتکل‌های Sequence و Collection ساخته شده‌اند و Array، Set و Dictionary پیاده‌سازی‌های اصلی آن‌اند.",
        ["Collection Value Semantics: پروتکل Collection دسترسی اندیسی، count، first، last و slicing را فراهم می‌کند و Sequence پیمایش یک‌بارمصرف را.", "Collection Value Semantics: مجموعه‌های Swift نوع مقدار هستند، کپی کم‌هزینه با Copy-on-Write دارند و mutation فقط روی نسخهٔ محلی اثر می‌گذارد.", "این درس بخشی از «14. Swift Ranges and Collections» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Collection Value Semantics\nvar first = [1, 2]\nvar second = first\nsecond.append(3)\nprint(first, second)",
        "[1, 2] [1, 2, 3]",
        "نوع مجموعه را بر اساس نیاز به ترتیب، یکتایی و جست‌وجوی سریع انتخاب کن. (تمرین «Collection Value Semantics» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(454,
        "Collection Copy-on-Write",
        "Collection Copy-on-Write: مجموعه‌ها در Swift بر پایهٔ پروتکل‌های Sequence و Collection ساخته شده‌اند و Array، Set و Dictionary پیاده‌سازی‌های اصلی آن‌اند.",
        ["Collection Copy-on-Write: پروتکل Collection دسترسی اندیسی، count، first، last و slicing را فراهم می‌کند و Sequence پیمایش یک‌بارمصرف را.", "Collection Copy-on-Write: مجموعه‌های Swift نوع مقدار هستند، کپی کم‌هزینه با Copy-on-Write دارند و mutation فقط روی نسخهٔ محلی اثر می‌گذارد.", "این درس بخشی از «14. Swift Ranges and Collections» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Collection Copy-on-Write\nvar first = [1, 2]\nvar second = first\nsecond.append(3)\nprint(first, second)",
        "[1, 2] [1, 2, 3]",
        "نوع مجموعه را بر اساس نیاز به ترتیب، یکتایی و جست‌وجوی سریع انتخاب کن. (تمرین «Collection Copy-on-Write» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(455,
        "Collection Capacity",
        "Collection Capacity: مجموعه‌ها در Swift بر پایهٔ پروتکل‌های Sequence و Collection ساخته شده‌اند و Array، Set و Dictionary پیاده‌سازی‌های اصلی آن‌اند.",
        ["Collection Capacity: پروتکل Collection دسترسی اندیسی، count، first، last و slicing را فراهم می‌کند و Sequence پیمایش یک‌بارمصرف را.", "Collection Capacity: مجموعه‌های Swift نوع مقدار هستند، کپی کم‌هزینه با Copy-on-Write دارند و mutation فقط روی نسخهٔ محلی اثر می‌گذارد.", "این درس بخشی از «14. Swift Ranges and Collections» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Collection Capacity\nvar buffer: [Int] = []\nbuffer.reserveCapacity(10)\nbuffer.append(1)\nprint(buffer.count)",
        "1",
        "نوع مجموعه را بر اساس نیاز به ترتیب، یکتایی و جست‌وجوی سریع انتخاب کن. (تمرین «Collection Capacity» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(456,
        "Collection Count",
        "Collection Count: مجموعه‌ها در Swift بر پایهٔ پروتکل‌های Sequence و Collection ساخته شده‌اند و Array، Set و Dictionary پیاده‌سازی‌های اصلی آن‌اند.",
        ["Collection Count: پروتکل Collection دسترسی اندیسی، count، first، last و slicing را فراهم می‌کند و Sequence پیمایش یک‌بارمصرف را.", "Collection Count: مجموعه‌های Swift نوع مقدار هستند، کپی کم‌هزینه با Copy-on-Write دارند و mutation فقط روی نسخهٔ محلی اثر می‌گذارد.", "این درس بخشی از «14. Swift Ranges and Collections» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Collection Count\nlet items = [\"a\", \"b\", \"c\"]\nlet index = items.index(items.startIndex, offsetBy: 1)\nprint(items[index], items.count, items.indices.count)",
        "b 3 3",
        "نوع مجموعه را بر اساس نیاز به ترتیب، یکتایی و جست‌وجوی سریع انتخاب کن. (تمرین «Collection Count» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(457,
        "Collection Indices",
        "Collection Indices: مجموعه‌ها در Swift بر پایهٔ پروتکل‌های Sequence و Collection ساخته شده‌اند و Array، Set و Dictionary پیاده‌سازی‌های اصلی آن‌اند.",
        ["Collection Indices: پروتکل Collection دسترسی اندیسی، count، first، last و slicing را فراهم می‌کند و Sequence پیمایش یک‌بارمصرف را.", "Collection Indices: مجموعه‌های Swift نوع مقدار هستند، کپی کم‌هزینه با Copy-on-Write دارند و mutation فقط روی نسخهٔ محلی اثر می‌گذارد.", "این درس بخشی از «14. Swift Ranges and Collections» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Collection Indices\nlet items = [\"a\", \"b\", \"c\"]\nlet index = items.index(items.startIndex, offsetBy: 1)\nprint(items[index], items.count, items.indices.count)",
        "b 3 3",
        "نوع مجموعه را بر اساس نیاز به ترتیب، یکتایی و جست‌وجوی سریع انتخاب کن. (تمرین «Collection Indices» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(458,
        "Collection First and Last",
        "Collection First and Last: مجموعه‌ها در Swift بر پایهٔ پروتکل‌های Sequence و Collection ساخته شده‌اند و Array، Set و Dictionary پیاده‌سازی‌های اصلی آن‌اند.",
        ["Collection First and Last: پروتکل Collection دسترسی اندیسی، count، first، last و slicing را فراهم می‌کند و Sequence پیمایش یک‌بارمصرف را.", "Collection First and Last: مجموعه‌های Swift نوع مقدار هستند، کپی کم‌هزینه با Copy-on-Write دارند و mutation فقط روی نسخهٔ محلی اثر می‌گذارد.", "این درس بخشی از «14. Swift Ranges and Collections» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Collection First and Last\nprint([1, 2, 3].first ?? 0, [1, 2, 3].last ?? 0)",
        "1 3",
        "نوع مجموعه را بر اساس نیاز به ترتیب، یکتایی و جست‌وجوی سریع انتخاب کن. (تمرین «Collection First and Last» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(459,
        "Collection Subscripts",
        "Collection Subscripts: مجموعه‌ها در Swift بر پایهٔ پروتکل‌های Sequence و Collection ساخته شده‌اند و Array، Set و Dictionary پیاده‌سازی‌های اصلی آن‌اند.",
        ["Collection Subscripts: پروتکل Collection دسترسی اندیسی، count، first، last و slicing را فراهم می‌کند و Sequence پیمایش یک‌بارمصرف را.", "Collection Subscripts: مجموعه‌های Swift نوع مقدار هستند، کپی کم‌هزینه با Copy-on-Write دارند و mutation فقط روی نسخهٔ محلی اثر می‌گذارد.", "این درس بخشی از «14. Swift Ranges and Collections» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Collection Subscripts\nlet items = [\"a\", \"b\", \"c\"]\nlet index = items.index(items.startIndex, offsetBy: 1)\nprint(items[index], items.count, items.indices.count)",
        "b 3 3",
        "نوع مجموعه را بر اساس نیاز به ترتیب، یکتایی و جست‌وجوی سریع انتخاب کن. (تمرین «Collection Subscripts» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(460,
        "Collection Filtering",
        "Collection Filtering: مجموعه‌ها در Swift بر پایهٔ پروتکل‌های Sequence و Collection ساخته شده‌اند و Array، Set و Dictionary پیاده‌سازی‌های اصلی آن‌اند.",
        ["Collection Filtering: پروتکل Collection دسترسی اندیسی، count، first، last و slicing را فراهم می‌کند و Sequence پیمایش یک‌بارمصرف را.", "Collection Filtering: مجموعه‌های Swift نوع مقدار هستند، کپی کم‌هزینه با Copy-on-Write دارند و mutation فقط روی نسخهٔ محلی اثر می‌گذارد.", "این درس بخشی از «14. Swift Ranges and Collections» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Collection Filtering\nlet numbers = [1, 2, 3, 4]\nprint(numbers.filter { $0 % 2 == 0 }.map { $0 * 10 })",
        "[20, 40]",
        "نوع مجموعه را بر اساس نیاز به ترتیب، یکتایی و جست‌وجوی سریع انتخاب کن. (تمرین «Collection Filtering» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(461,
        "Collection Transformation",
        "Collection Transformation: مجموعه‌ها در Swift بر پایهٔ پروتکل‌های Sequence و Collection ساخته شده‌اند و Array، Set و Dictionary پیاده‌سازی‌های اصلی آن‌اند.",
        ["Collection Transformation: پروتکل Collection دسترسی اندیسی، count، first، last و slicing را فراهم می‌کند و Sequence پیمایش یک‌بارمصرف را.", "Collection Transformation: مجموعه‌های Swift نوع مقدار هستند، کپی کم‌هزینه با Copy-on-Write دارند و mutation فقط روی نسخهٔ محلی اثر می‌گذارد.", "این درس بخشی از «14. Swift Ranges and Collections» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Collection Transformation\nlet numbers = [1, 2, 3, 4]\nprint(numbers.filter { $0 % 2 == 0 }.map { $0 * 10 })",
        "[20, 40]",
        "نوع مجموعه را بر اساس نیاز به ترتیب، یکتایی و جست‌وجوی سریع انتخاب کن. (تمرین «Collection Transformation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(462,
        "Collection Sorting",
        "Collection Sorting: مجموعه‌ها در Swift بر پایهٔ پروتکل‌های Sequence و Collection ساخته شده‌اند و Array، Set و Dictionary پیاده‌سازی‌های اصلی آن‌اند.",
        ["Collection Sorting: پروتکل Collection دسترسی اندیسی، count، first، last و slicing را فراهم می‌کند و Sequence پیمایش یک‌بارمصرف را.", "Collection Sorting: مجموعه‌های Swift نوع مقدار هستند، کپی کم‌هزینه با Copy-on-Write دارند و mutation فقط روی نسخهٔ محلی اثر می‌گذارد.", "این درس بخشی از «14. Swift Ranges and Collections» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Collection Sorting\nlet values = [3, 1, 2]\nprint(values.sorted(), values.contains(2), values == [3, 1, 2])",
        "[1, 2, 3] true true",
        "نوع مجموعه را بر اساس نیاز به ترتیب، یکتایی و جست‌وجوی سریع انتخاب کن. (تمرین «Collection Sorting» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(463,
        "Collection Searching",
        "Collection Searching: مجموعه‌ها در Swift بر پایهٔ پروتکل‌های Sequence و Collection ساخته شده‌اند و Array، Set و Dictionary پیاده‌سازی‌های اصلی آن‌اند.",
        ["Collection Searching: پروتکل Collection دسترسی اندیسی، count، first، last و slicing را فراهم می‌کند و Sequence پیمایش یک‌بارمصرف را.", "Collection Searching: مجموعه‌های Swift نوع مقدار هستند، کپی کم‌هزینه با Copy-on-Write دارند و mutation فقط روی نسخهٔ محلی اثر می‌گذارد.", "این درس بخشی از «14. Swift Ranges and Collections» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Collection Searching\nlet values = [3, 1, 2]\nprint(values.sorted(), values.contains(2), values == [3, 1, 2])",
        "[1, 2, 3] true true",
        "نوع مجموعه را بر اساس نیاز به ترتیب، یکتایی و جست‌وجوی سریع انتخاب کن. (تمرین «Collection Searching» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(464,
        "Collection Comparison",
        "Collection Comparison: مجموعه‌ها در Swift بر پایهٔ پروتکل‌های Sequence و Collection ساخته شده‌اند و Array، Set و Dictionary پیاده‌سازی‌های اصلی آن‌اند.",
        ["Collection Comparison: پروتکل Collection دسترسی اندیسی، count، first، last و slicing را فراهم می‌کند و Sequence پیمایش یک‌بارمصرف را.", "Collection Comparison: مجموعه‌های Swift نوع مقدار هستند، کپی کم‌هزینه با Copy-on-Write دارند و mutation فقط روی نسخهٔ محلی اثر می‌گذارد.", "این درس بخشی از «14. Swift Ranges and Collections» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Collection Comparison\nlet values = [3, 1, 2]\nprint(values.sorted(), values.contains(2), values == [3, 1, 2])",
        "[1, 2, 3] true true",
        "نوع مجموعه را بر اساس نیاز به ترتیب، یکتایی و جست‌وجوی سریع انتخاب کن. (تمرین «Collection Comparison» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(465,
        "Collection Performance",
        "Collection Performance: مجموعه‌ها در Swift بر پایهٔ پروتکل‌های Sequence و Collection ساخته شده‌اند و Array، Set و Dictionary پیاده‌سازی‌های اصلی آن‌اند.",
        ["Collection Performance: پروتکل Collection دسترسی اندیسی، count، first، last و slicing را فراهم می‌کند و Sequence پیمایش یک‌بارمصرف را.", "Collection Performance: مجموعه‌های Swift نوع مقدار هستند، کپی کم‌هزینه با Copy-on-Write دارند و mutation فقط روی نسخهٔ محلی اثر می‌گذارد.", "این درس بخشی از «14. Swift Ranges and Collections» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Collection Performance\nlet unique = Set([1, 2, 2, 3])\nprint(unique.count)",
        "3",
        "نوع مجموعه را بر اساس نیاز به ترتیب، یکتایی و جست‌وجوی سریع انتخاب کن. (تمرین «Collection Performance» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(466,
        "Collection Best Practices",
        "Collection Best Practices: مجموعه‌ها در Swift بر پایهٔ پروتکل‌های Sequence و Collection ساخته شده‌اند و Array، Set و Dictionary پیاده‌سازی‌های اصلی آن‌اند.",
        ["Collection Best Practices: پروتکل Collection دسترسی اندیسی، count، first، last و slicing را فراهم می‌کند و Sequence پیمایش یک‌بارمصرف را.", "Collection Best Practices: مجموعه‌های Swift نوع مقدار هستند، کپی کم‌هزینه با Copy-on-Write دارند و mutation فقط روی نسخهٔ محلی اثر می‌گذارد.", "این درس بخشی از «14. Swift Ranges and Collections» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Collection Best Practices\nlet unique = Set([1, 2, 2, 3])\nprint(unique.count)",
        "3",
        "نوع مجموعه را بر اساس نیاز به ترتیب، یکتایی و جست‌وجوی سریع انتخاب کن. (تمرین «Collection Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
