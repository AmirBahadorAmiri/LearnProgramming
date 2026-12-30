(function () {
    const add = swiftGroup("40. Swift Performance and Optimization");

    add(1408,
        "Swift Performance",
        "Swift Performance: عملکرد Swift به بهینه‌سازی کامپایلر، انتخاب نوع مقدار/مرجع، مدیریت حافظه، الگوریتم مناسب و اندازه‌گیری با Instruments وابسته است.",
        ["Swift Performance: حالت Release با سطوح -O و -Osize و Whole Module Optimization کد را بهینه می‌کند؛ inlining و generic specialization هزینهٔ abstraction را کاهش می‌دهند.", "Swift Performance: Value typeها معمولاً روی stack قرار می‌گیرند، Copy-on-Write کپی را کم‌هزینه می‌کند و ARC هزینهٔ reference typeها را مدیریت می‌کند.", "این درس بخشی از «40. Swift Performance and Optimization» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Swift Performance\nlet mode = \"-O enables optimizations in release builds\"\\nprint(mode)",
        "-O enables optimizations in release builds",
        "ابتدا با Instruments اندازه‌گیری کن، سپس گلوگاه واقعی را با الگوریتم بهتر یا کاهش تخصیص حافظه برطرف کن. (تمرین «Swift Performance» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1409,
        "Compiler Optimization",
        "Compiler Optimization: عملکرد Swift به بهینه‌سازی کامپایلر، انتخاب نوع مقدار/مرجع، مدیریت حافظه، الگوریتم مناسب و اندازه‌گیری با Instruments وابسته است.",
        ["Compiler Optimization: حالت Release با سطوح -O و -Osize و Whole Module Optimization کد را بهینه می‌کند؛ inlining و generic specialization هزینهٔ abstraction را کاهش می‌دهند.", "Compiler Optimization: Value typeها معمولاً روی stack قرار می‌گیرند، Copy-on-Write کپی را کم‌هزینه می‌کند و ARC هزینهٔ reference typeها را مدیریت می‌کند.", "این درس بخشی از «40. Swift Performance and Optimization» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Compiler Optimization\nlet mode = \"-O enables optimizations in release builds\"\\nprint(mode)",
        "-O enables optimizations in release builds",
        "ابتدا با Instruments اندازه‌گیری کن، سپس گلوگاه واقعی را با الگوریتم بهتر یا کاهش تخصیص حافظه برطرف کن. (تمرین «Compiler Optimization» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1410,
        "Debug vs Release Builds",
        "Debug vs Release Builds: عملکرد Swift به بهینه‌سازی کامپایلر، انتخاب نوع مقدار/مرجع، مدیریت حافظه، الگوریتم مناسب و اندازه‌گیری با Instruments وابسته است.",
        ["Debug vs Release Builds: حالت Release با سطوح -O و -Osize و Whole Module Optimization کد را بهینه می‌کند؛ inlining و generic specialization هزینهٔ abstraction را کاهش می‌دهند.", "Debug vs Release Builds: Value typeها معمولاً روی stack قرار می‌گیرند، Copy-on-Write کپی را کم‌هزینه می‌کند و ARC هزینهٔ reference typeها را مدیریت می‌کند.", "این درس بخشی از «40. Swift Performance and Optimization» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Debug vs Release Builds\nlet mode = \"-O enables optimizations in release builds\"\\nprint(mode)",
        "-O enables optimizations in release builds",
        "ابتدا با Instruments اندازه‌گیری کن، سپس گلوگاه واقعی را با الگوریتم بهتر یا کاهش تخصیص حافظه برطرف کن. (تمرین «Debug vs Release Builds» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1411,
        "Optimization Levels",
        "Optimization Levels: عملکرد Swift به بهینه‌سازی کامپایلر، انتخاب نوع مقدار/مرجع، مدیریت حافظه، الگوریتم مناسب و اندازه‌گیری با Instruments وابسته است.",
        ["Optimization Levels: حالت Release با سطوح -O و -Osize و Whole Module Optimization کد را بهینه می‌کند؛ inlining و generic specialization هزینهٔ abstraction را کاهش می‌دهند.", "Optimization Levels: Value typeها معمولاً روی stack قرار می‌گیرند، Copy-on-Write کپی را کم‌هزینه می‌کند و ARC هزینهٔ reference typeها را مدیریت می‌کند.", "این درس بخشی از «40. Swift Performance and Optimization» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Optimization Levels\nlet mode = \"-O enables optimizations in release builds\"\\nprint(mode)",
        "-O enables optimizations in release builds",
        "ابتدا با Instruments اندازه‌گیری کن، سپس گلوگاه واقعی را با الگوریتم بهتر یا کاهش تخصیص حافظه برطرف کن. (تمرین «Optimization Levels» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1412,
        "-Onone",
        "-Onone: عملکرد Swift به بهینه‌سازی کامپایلر، انتخاب نوع مقدار/مرجع، مدیریت حافظه، الگوریتم مناسب و اندازه‌گیری با Instruments وابسته است.",
        ["-Onone: حالت Release با سطوح -O و -Osize و Whole Module Optimization کد را بهینه می‌کند؛ inlining و generic specialization هزینهٔ abstraction را کاهش می‌دهند.", "-Onone: Value typeها معمولاً روی stack قرار می‌گیرند، Copy-on-Write کپی را کم‌هزینه می‌کند و ARC هزینهٔ reference typeها را مدیریت می‌کند.", "این درس بخشی از «40. Swift Performance and Optimization» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// -Onone\nlet mode = \"-O enables optimizations in release builds\"\\nprint(mode)",
        "-O enables optimizations in release builds",
        "ابتدا با Instruments اندازه‌گیری کن، سپس گلوگاه واقعی را با الگوریتم بهتر یا کاهش تخصیص حافظه برطرف کن. (تمرین «-Onone» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1413,
        "-O",
        "-O: عملکرد Swift به بهینه‌سازی کامپایلر، انتخاب نوع مقدار/مرجع، مدیریت حافظه، الگوریتم مناسب و اندازه‌گیری با Instruments وابسته است.",
        ["-O: حالت Release با سطوح -O و -Osize و Whole Module Optimization کد را بهینه می‌کند؛ inlining و generic specialization هزینهٔ abstraction را کاهش می‌دهند.", "-O: Value typeها معمولاً روی stack قرار می‌گیرند، Copy-on-Write کپی را کم‌هزینه می‌کند و ARC هزینهٔ reference typeها را مدیریت می‌کند.", "این درس بخشی از «40. Swift Performance and Optimization» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// -O\nlet mode = \"-O enables optimizations in release builds\"\\nprint(mode)",
        "-O enables optimizations in release builds",
        "ابتدا با Instruments اندازه‌گیری کن، سپس گلوگاه واقعی را با الگوریتم بهتر یا کاهش تخصیص حافظه برطرف کن. (تمرین «-O» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1414,
        "-Osize",
        "-Osize: عملکرد Swift به بهینه‌سازی کامپایلر، انتخاب نوع مقدار/مرجع، مدیریت حافظه، الگوریتم مناسب و اندازه‌گیری با Instruments وابسته است.",
        ["-Osize: حالت Release با سطوح -O و -Osize و Whole Module Optimization کد را بهینه می‌کند؛ inlining و generic specialization هزینهٔ abstraction را کاهش می‌دهند.", "-Osize: Value typeها معمولاً روی stack قرار می‌گیرند، Copy-on-Write کپی را کم‌هزینه می‌کند و ARC هزینهٔ reference typeها را مدیریت می‌کند.", "این درس بخشی از «40. Swift Performance and Optimization» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// -Osize\nlet mode = \"-O enables optimizations in release builds\"\\nprint(mode)",
        "-O enables optimizations in release builds",
        "ابتدا با Instruments اندازه‌گیری کن، سپس گلوگاه واقعی را با الگوریتم بهتر یا کاهش تخصیص حافظه برطرف کن. (تمرین «-Osize» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1415,
        "Whole Module Optimization",
        "Whole Module Optimization: عملکرد Swift به بهینه‌سازی کامپایلر، انتخاب نوع مقدار/مرجع، مدیریت حافظه، الگوریتم مناسب و اندازه‌گیری با Instruments وابسته است.",
        ["Whole Module Optimization: حالت Release با سطوح -O و -Osize و Whole Module Optimization کد را بهینه می‌کند؛ inlining و generic specialization هزینهٔ abstraction را کاهش می‌دهند.", "Whole Module Optimization: Value typeها معمولاً روی stack قرار می‌گیرند، Copy-on-Write کپی را کم‌هزینه می‌کند و ARC هزینهٔ reference typeها را مدیریت می‌کند.", "این درس بخشی از «40. Swift Performance and Optimization» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Whole Module Optimization\nlet mode = \"-O enables optimizations in release builds\"\\nprint(mode)",
        "-O enables optimizations in release builds",
        "ابتدا با Instruments اندازه‌گیری کن، سپس گلوگاه واقعی را با الگوریتم بهتر یا کاهش تخصیص حافظه برطرف کن. (تمرین «Whole Module Optimization» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1416,
        "Inlining",
        "Inlining: عملکرد Swift به بهینه‌سازی کامپایلر، انتخاب نوع مقدار/مرجع، مدیریت حافظه، الگوریتم مناسب و اندازه‌گیری با Instruments وابسته است.",
        ["Inlining: حالت Release با سطوح -O و -Osize و Whole Module Optimization کد را بهینه می‌کند؛ inlining و generic specialization هزینهٔ abstraction را کاهش می‌دهند.", "Inlining: Value typeها معمولاً روی stack قرار می‌گیرند، Copy-on-Write کپی را کم‌هزینه می‌کند و ARC هزینهٔ reference typeها را مدیریت می‌کند.", "این درس بخشی از «40. Swift Performance and Optimization» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Inlining\n@inline(__always)\\nfunc double(_ value: Int) -> Int { value * 2 }\\nprint(double(21))",
        "42",
        "ابتدا با Instruments اندازه‌گیری کن، سپس گلوگاه واقعی را با الگوریتم بهتر یا کاهش تخصیص حافظه برطرف کن. (تمرین «Inlining» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1417,
        "Generic Specialization",
        "Generic Specialization: عملکرد Swift به بهینه‌سازی کامپایلر، انتخاب نوع مقدار/مرجع، مدیریت حافظه، الگوریتم مناسب و اندازه‌گیری با Instruments وابسته است.",
        ["Generic Specialization: حالت Release با سطوح -O و -Osize و Whole Module Optimization کد را بهینه می‌کند؛ inlining و generic specialization هزینهٔ abstraction را کاهش می‌دهند.", "Generic Specialization: Value typeها معمولاً روی stack قرار می‌گیرند، Copy-on-Write کپی را کم‌هزینه می‌کند و ARC هزینهٔ reference typeها را مدیریت می‌کند.", "این درس بخشی از «40. Swift Performance and Optimization» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Generic Specialization\n@inline(__always)\\nfunc double(_ value: Int) -> Int { value * 2 }\\nprint(double(21))",
        "42",
        "ابتدا با Instruments اندازه‌گیری کن، سپس گلوگاه واقعی را با الگوریتم بهتر یا کاهش تخصیص حافظه برطرف کن. (تمرین «Generic Specialization» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1418,
        "Copy-on-Write Optimization",
        "Copy-on-Write Optimization: عملکرد Swift به بهینه‌سازی کامپایلر، انتخاب نوع مقدار/مرجع، مدیریت حافظه، الگوریتم مناسب و اندازه‌گیری با Instruments وابسته است.",
        ["Copy-on-Write Optimization: حالت Release با سطوح -O و -Osize و Whole Module Optimization کد را بهینه می‌کند؛ inlining و generic specialization هزینهٔ abstraction را کاهش می‌دهند.", "Copy-on-Write Optimization: Value typeها معمولاً روی stack قرار می‌گیرند، Copy-on-Write کپی را کم‌هزینه می‌کند و ARC هزینهٔ reference typeها را مدیریت می‌کند.", "این درس بخشی از «40. Swift Performance and Optimization» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Copy-on-Write Optimization\nvar first = [1, 2, 3]\\nvar second = first\\nsecond.append(4)\\nprint(first.count, second.count)",
        "3 4",
        "ابتدا با Instruments اندازه‌گیری کن، سپس گلوگاه واقعی را با الگوریتم بهتر یا کاهش تخصیص حافظه برطرف کن. (تمرین «Copy-on-Write Optimization» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1419,
        "Value Type Optimization",
        "Value Type Optimization: عملکرد Swift به بهینه‌سازی کامپایلر، انتخاب نوع مقدار/مرجع، مدیریت حافظه، الگوریتم مناسب و اندازه‌گیری با Instruments وابسته است.",
        ["Value Type Optimization: حالت Release با سطوح -O و -Osize و Whole Module Optimization کد را بهینه می‌کند؛ inlining و generic specialization هزینهٔ abstraction را کاهش می‌دهند.", "Value Type Optimization: Value typeها معمولاً روی stack قرار می‌گیرند، Copy-on-Write کپی را کم‌هزینه می‌کند و ARC هزینهٔ reference typeها را مدیریت می‌کند.", "این درس بخشی از «40. Swift Performance and Optimization» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Value Type Optimization\nvar first = [1, 2, 3]\\nvar second = first\\nsecond.append(4)\\nprint(first.count, second.count)",
        "3 4",
        "ابتدا با Instruments اندازه‌گیری کن، سپس گلوگاه واقعی را با الگوریتم بهتر یا کاهش تخصیص حافظه برطرف کن. (تمرین «Value Type Optimization» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1420,
        "Reference Type Performance",
        "Reference Type Performance: عملکرد Swift به بهینه‌سازی کامپایلر، انتخاب نوع مقدار/مرجع، مدیریت حافظه، الگوریتم مناسب و اندازه‌گیری با Instruments وابسته است.",
        ["Reference Type Performance: حالت Release با سطوح -O و -Osize و Whole Module Optimization کد را بهینه می‌کند؛ inlining و generic specialization هزینهٔ abstraction را کاهش می‌دهند.", "Reference Type Performance: Value typeها معمولاً روی stack قرار می‌گیرند، Copy-on-Write کپی را کم‌هزینه می‌کند و ARC هزینهٔ reference typeها را مدیریت می‌کند.", "این درس بخشی از «40. Swift Performance and Optimization» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Reference Type Performance\nfinal class Node {\\n    let value: Int\\n    init(value: Int) { self.value = value }\\n}\\nprint(Node(value: 1).value)",
        "1",
        "ابتدا با Instruments اندازه‌گیری کن، سپس گلوگاه واقعی را با الگوریتم بهتر یا کاهش تخصیص حافظه برطرف کن. (تمرین «Reference Type Performance» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1421,
        "ARC Optimization",
        "ARC Optimization: عملکرد Swift به بهینه‌سازی کامپایلر، انتخاب نوع مقدار/مرجع، مدیریت حافظه، الگوریتم مناسب و اندازه‌گیری با Instruments وابسته است.",
        ["ARC Optimization: حالت Release با سطوح -O و -Osize و Whole Module Optimization کد را بهینه می‌کند؛ inlining و generic specialization هزینهٔ abstraction را کاهش می‌دهند.", "ARC Optimization: Value typeها معمولاً روی stack قرار می‌گیرند، Copy-on-Write کپی را کم‌هزینه می‌کند و ARC هزینهٔ reference typeها را مدیریت می‌کند.", "این درس بخشی از «40. Swift Performance and Optimization» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// ARC Optimization\nfinal class Node {\\n    let value: Int\\n    init(value: Int) { self.value = value }\\n}\\nprint(Node(value: 1).value)",
        "1",
        "ابتدا با Instruments اندازه‌گیری کن، سپس گلوگاه واقعی را با الگوریتم بهتر یا کاهش تخصیص حافظه برطرف کن. (تمرین «ARC Optimization» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1422,
        "Memory Allocation",
        "Memory Allocation: عملکرد Swift به بهینه‌سازی کامپایلر، انتخاب نوع مقدار/مرجع، مدیریت حافظه، الگوریتم مناسب و اندازه‌گیری با Instruments وابسته است.",
        ["Memory Allocation: حالت Release با سطوح -O و -Osize و Whole Module Optimization کد را بهینه می‌کند؛ inlining و generic specialization هزینهٔ abstraction را کاهش می‌دهند.", "Memory Allocation: Value typeها معمولاً روی stack قرار می‌گیرند، Copy-on-Write کپی را کم‌هزینه می‌کند و ARC هزینهٔ reference typeها را مدیریت می‌کند.", "این درس بخشی از «40. Swift Performance and Optimization» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Memory Allocation\nstruct Point { var x = 1; var y = 2 }\\nvar point = Point()\\npoint.x = 3\\nprint(point.x)",
        "3",
        "ابتدا با Instruments اندازه‌گیری کن، سپس گلوگاه واقعی را با الگوریتم بهتر یا کاهش تخصیص حافظه برطرف کن. (تمرین «Memory Allocation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1423,
        "Heap Allocation",
        "Heap Allocation: عملکرد Swift به بهینه‌سازی کامپایلر، انتخاب نوع مقدار/مرجع، مدیریت حافظه، الگوریتم مناسب و اندازه‌گیری با Instruments وابسته است.",
        ["Heap Allocation: حالت Release با سطوح -O و -Osize و Whole Module Optimization کد را بهینه می‌کند؛ inlining و generic specialization هزینهٔ abstraction را کاهش می‌دهند.", "Heap Allocation: Value typeها معمولاً روی stack قرار می‌گیرند، Copy-on-Write کپی را کم‌هزینه می‌کند و ARC هزینهٔ reference typeها را مدیریت می‌کند.", "این درس بخشی از «40. Swift Performance and Optimization» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Heap Allocation\nstruct Point { var x = 1; var y = 2 }\\nvar point = Point()\\npoint.x = 3\\nprint(point.x)",
        "3",
        "ابتدا با Instruments اندازه‌گیری کن، سپس گلوگاه واقعی را با الگوریتم بهتر یا کاهش تخصیص حافظه برطرف کن. (تمرین «Heap Allocation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1424,
        "Stack Allocation",
        "Stack Allocation: عملکرد Swift به بهینه‌سازی کامپایلر، انتخاب نوع مقدار/مرجع، مدیریت حافظه، الگوریتم مناسب و اندازه‌گیری با Instruments وابسته است.",
        ["Stack Allocation: حالت Release با سطوح -O و -Osize و Whole Module Optimization کد را بهینه می‌کند؛ inlining و generic specialization هزینهٔ abstraction را کاهش می‌دهند.", "Stack Allocation: Value typeها معمولاً روی stack قرار می‌گیرند، Copy-on-Write کپی را کم‌هزینه می‌کند و ARC هزینهٔ reference typeها را مدیریت می‌کند.", "این درس بخشی از «40. Swift Performance and Optimization» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Stack Allocation\nstruct Point { var x = 1; var y = 2 }\\nvar point = Point()\\npoint.x = 3\\nprint(point.x)",
        "3",
        "ابتدا با Instruments اندازه‌گیری کن، سپس گلوگاه واقعی را با الگوریتم بهتر یا کاهش تخصیص حافظه برطرف کن. (تمرین «Stack Allocation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1425,
        "Object Allocation",
        "Object Allocation: عملکرد Swift به بهینه‌سازی کامپایلر، انتخاب نوع مقدار/مرجع، مدیریت حافظه، الگوریتم مناسب و اندازه‌گیری با Instruments وابسته است.",
        ["Object Allocation: حالت Release با سطوح -O و -Osize و Whole Module Optimization کد را بهینه می‌کند؛ inlining و generic specialization هزینهٔ abstraction را کاهش می‌دهند.", "Object Allocation: Value typeها معمولاً روی stack قرار می‌گیرند، Copy-on-Write کپی را کم‌هزینه می‌کند و ARC هزینهٔ reference typeها را مدیریت می‌کند.", "این درس بخشی از «40. Swift Performance and Optimization» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Object Allocation\nstruct Point { var x = 1; var y = 2 }\\nvar point = Point()\\npoint.x = 3\\nprint(point.x)",
        "3",
        "ابتدا با Instruments اندازه‌گیری کن، سپس گلوگاه واقعی را با الگوریتم بهتر یا کاهش تخصیص حافظه برطرف کن. (تمرین «Object Allocation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1426,
        "Memory Layout",
        "Memory Layout: عملکرد Swift به بهینه‌سازی کامپایلر، انتخاب نوع مقدار/مرجع، مدیریت حافظه، الگوریتم مناسب و اندازه‌گیری با Instruments وابسته است.",
        ["Memory Layout: حالت Release با سطوح -O و -Osize و Whole Module Optimization کد را بهینه می‌کند؛ inlining و generic specialization هزینهٔ abstraction را کاهش می‌دهند.", "Memory Layout: Value typeها معمولاً روی stack قرار می‌گیرند، Copy-on-Write کپی را کم‌هزینه می‌کند و ARC هزینهٔ reference typeها را مدیریت می‌کند.", "این درس بخشی از «40. Swift Performance and Optimization» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Memory Layout\nstruct Packed { let a: Int8; let b: Int8 }\\nenum State { case ready, done }\\nprint(MemoryLayout<Packed>.size, MemoryLayout<State>.size)",
        "2 1",
        "ابتدا با Instruments اندازه‌گیری کن، سپس گلوگاه واقعی را با الگوریتم بهتر یا کاهش تخصیص حافظه برطرف کن. (تمرین «Memory Layout» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1427,
        "Memory Alignment",
        "Memory Alignment: عملکرد Swift به بهینه‌سازی کامپایلر، انتخاب نوع مقدار/مرجع، مدیریت حافظه، الگوریتم مناسب و اندازه‌گیری با Instruments وابسته است.",
        ["Memory Alignment: حالت Release با سطوح -O و -Osize و Whole Module Optimization کد را بهینه می‌کند؛ inlining و generic specialization هزینهٔ abstraction را کاهش می‌دهند.", "Memory Alignment: Value typeها معمولاً روی stack قرار می‌گیرند، Copy-on-Write کپی را کم‌هزینه می‌کند و ARC هزینهٔ reference typeها را مدیریت می‌کند.", "این درس بخشی از «40. Swift Performance and Optimization» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Memory Alignment\nstruct Packed { let a: Int8; let b: Int8 }\\nenum State { case ready, done }\\nprint(MemoryLayout<Packed>.size, MemoryLayout<State>.size)",
        "2 1",
        "ابتدا با Instruments اندازه‌گیری کن، سپس گلوگاه واقعی را با الگوریتم بهتر یا کاهش تخصیص حافظه برطرف کن. (تمرین «Memory Alignment» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1428,
        "Struct Memory Layout",
        "Struct Memory Layout: عملکرد Swift به بهینه‌سازی کامپایلر، انتخاب نوع مقدار/مرجع، مدیریت حافظه، الگوریتم مناسب و اندازه‌گیری با Instruments وابسته است.",
        ["Struct Memory Layout: حالت Release با سطوح -O و -Osize و Whole Module Optimization کد را بهینه می‌کند؛ inlining و generic specialization هزینهٔ abstraction را کاهش می‌دهند.", "Struct Memory Layout: Value typeها معمولاً روی stack قرار می‌گیرند، Copy-on-Write کپی را کم‌هزینه می‌کند و ARC هزینهٔ reference typeها را مدیریت می‌کند.", "این درس بخشی از «40. Swift Performance and Optimization» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Struct Memory Layout\nstruct Packed { let a: Int8; let b: Int8 }\\nenum State { case ready, done }\\nprint(MemoryLayout<Packed>.size, MemoryLayout<State>.size)",
        "2 1",
        "ابتدا با Instruments اندازه‌گیری کن، سپس گلوگاه واقعی را با الگوریتم بهتر یا کاهش تخصیص حافظه برطرف کن. (تمرین «Struct Memory Layout» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1429,
        "Class Memory Layout",
        "Class Memory Layout: عملکرد Swift به بهینه‌سازی کامپایلر، انتخاب نوع مقدار/مرجع، مدیریت حافظه، الگوریتم مناسب و اندازه‌گیری با Instruments وابسته است.",
        ["Class Memory Layout: حالت Release با سطوح -O و -Osize و Whole Module Optimization کد را بهینه می‌کند؛ inlining و generic specialization هزینهٔ abstraction را کاهش می‌دهند.", "Class Memory Layout: Value typeها معمولاً روی stack قرار می‌گیرند، Copy-on-Write کپی را کم‌هزینه می‌کند و ARC هزینهٔ reference typeها را مدیریت می‌کند.", "این درس بخشی از «40. Swift Performance and Optimization» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Class Memory Layout\nstruct Packed { let a: Int8; let b: Int8 }\\nenum State { case ready, done }\\nprint(MemoryLayout<Packed>.size, MemoryLayout<State>.size)",
        "2 1",
        "ابتدا با Instruments اندازه‌گیری کن، سپس گلوگاه واقعی را با الگوریتم بهتر یا کاهش تخصیص حافظه برطرف کن. (تمرین «Class Memory Layout» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1430,
        "Enum Memory Layout",
        "Enum Memory Layout: عملکرد Swift به بهینه‌سازی کامپایلر، انتخاب نوع مقدار/مرجع، مدیریت حافظه، الگوریتم مناسب و اندازه‌گیری با Instruments وابسته است.",
        ["Enum Memory Layout: حالت Release با سطوح -O و -Osize و Whole Module Optimization کد را بهینه می‌کند؛ inlining و generic specialization هزینهٔ abstraction را کاهش می‌دهند.", "Enum Memory Layout: Value typeها معمولاً روی stack قرار می‌گیرند، Copy-on-Write کپی را کم‌هزینه می‌کند و ARC هزینهٔ reference typeها را مدیریت می‌کند.", "این درس بخشی از «40. Swift Performance and Optimization» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Enum Memory Layout\nstruct Packed { let a: Int8; let b: Int8 }\\nenum State { case ready, done }\\nprint(MemoryLayout<Packed>.size, MemoryLayout<State>.size)",
        "2 1",
        "ابتدا با Instruments اندازه‌گیری کن، سپس گلوگاه واقعی را با الگوریتم بهتر یا کاهش تخصیص حافظه برطرف کن. (تمرین «Enum Memory Layout» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1431,
        "Copying and Mutation",
        "Copying and Mutation: عملکرد Swift به بهینه‌سازی کامپایلر، انتخاب نوع مقدار/مرجع، مدیریت حافظه، الگوریتم مناسب و اندازه‌گیری با Instruments وابسته است.",
        ["Copying and Mutation: حالت Release با سطوح -O و -Osize و Whole Module Optimization کد را بهینه می‌کند؛ inlining و generic specialization هزینهٔ abstraction را کاهش می‌دهند.", "Copying and Mutation: Value typeها معمولاً روی stack قرار می‌گیرند، Copy-on-Write کپی را کم‌هزینه می‌کند و ARC هزینهٔ reference typeها را مدیریت می‌کند.", "این درس بخشی از «40. Swift Performance and Optimization» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Copying and Mutation\nvar first = [1, 2, 3]\\nvar second = first\\nsecond.append(4)\\nprint(first.count, second.count)",
        "3 4",
        "ابتدا با Instruments اندازه‌گیری کن، سپس گلوگاه واقعی را با الگوریتم بهتر یا کاهش تخصیص حافظه برطرف کن. (تمرین «Copying and Mutation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1432,
        "Collection Performance",
        "Collection Performance: عملکرد Swift به بهینه‌سازی کامپایلر، انتخاب نوع مقدار/مرجع، مدیریت حافظه، الگوریتم مناسب و اندازه‌گیری با Instruments وابسته است.",
        ["Collection Performance: حالت Release با سطوح -O و -Osize و Whole Module Optimization کد را بهینه می‌کند؛ inlining و generic specialization هزینهٔ abstraction را کاهش می‌دهند.", "Collection Performance: Value typeها معمولاً روی stack قرار می‌گیرند، Copy-on-Write کپی را کم‌هزینه می‌کند و ARC هزینهٔ reference typeها را مدیریت می‌کند.", "این درس بخشی از «40. Swift Performance and Optimization» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Collection Performance\nvar values: [Int] = []\\nvalues.reserveCapacity(100)\\nfor value in 0..<100 { values.append(value) }\\nprint(values.count)",
        "100",
        "ابتدا با Instruments اندازه‌گیری کن، سپس گلوگاه واقعی را با الگوریتم بهتر یا کاهش تخصیص حافظه برطرف کن. (تمرین «Collection Performance» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1433,
        "String Performance",
        "String Performance: عملکرد Swift به بهینه‌سازی کامپایلر، انتخاب نوع مقدار/مرجع، مدیریت حافظه، الگوریتم مناسب و اندازه‌گیری با Instruments وابسته است.",
        ["String Performance: حالت Release با سطوح -O و -Osize و Whole Module Optimization کد را بهینه می‌کند؛ inlining و generic specialization هزینهٔ abstraction را کاهش می‌دهند.", "String Performance: Value typeها معمولاً روی stack قرار می‌گیرند، Copy-on-Write کپی را کم‌هزینه می‌کند و ARC هزینهٔ reference typeها را مدیریت می‌کند.", "این درس بخشی از «40. Swift Performance and Optimization» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// String Performance\nvar text = \"\"\\ntext.reserveCapacity(50)\\ntext.append(\"Swift\")\\nprint(text.count)",
        "5",
        "ابتدا با Instruments اندازه‌گیری کن، سپس گلوگاه واقعی را با الگوریتم بهتر یا کاهش تخصیص حافظه برطرف کن. (تمرین «String Performance» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1434,
        "Lazy Evaluation",
        "Lazy Evaluation: عملکرد Swift به بهینه‌سازی کامپایلر، انتخاب نوع مقدار/مرجع، مدیریت حافظه، الگوریتم مناسب و اندازه‌گیری با Instruments وابسته است.",
        ["Lazy Evaluation: حالت Release با سطوح -O و -Osize و Whole Module Optimization کد را بهینه می‌کند؛ inlining و generic specialization هزینهٔ abstraction را کاهش می‌دهند.", "Lazy Evaluation: Value typeها معمولاً روی stack قرار می‌گیرند، Copy-on-Write کپی را کم‌هزینه می‌کند و ARC هزینهٔ reference typeها را مدیریت می‌کند.", "این درس بخشی از «40. Swift Performance and Optimization» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Lazy Evaluation\nlet result = (1...1_000).lazy.filter { $0 % 2 == 0 }.prefix(3)\\nprint(Array(result))",
        "[2, 4, 6]",
        "ابتدا با Instruments اندازه‌گیری کن، سپس گلوگاه واقعی را با الگوریتم بهتر یا کاهش تخصیص حافظه برطرف کن. (تمرین «Lazy Evaluation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1435,
        "Sequence Performance",
        "Sequence Performance: عملکرد Swift به بهینه‌سازی کامپایلر، انتخاب نوع مقدار/مرجع، مدیریت حافظه، الگوریتم مناسب و اندازه‌گیری با Instruments وابسته است.",
        ["Sequence Performance: حالت Release با سطوح -O و -Osize و Whole Module Optimization کد را بهینه می‌کند؛ inlining و generic specialization هزینهٔ abstraction را کاهش می‌دهند.", "Sequence Performance: Value typeها معمولاً روی stack قرار می‌گیرند، Copy-on-Write کپی را کم‌هزینه می‌کند و ARC هزینهٔ reference typeها را مدیریت می‌کند.", "این درس بخشی از «40. Swift Performance and Optimization» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Sequence Performance\nlet result = (1...1_000).lazy.filter { $0 % 2 == 0 }.prefix(3)\\nprint(Array(result))",
        "[2, 4, 6]",
        "ابتدا با Instruments اندازه‌گیری کن، سپس گلوگاه واقعی را با الگوریتم بهتر یا کاهش تخصیص حافظه برطرف کن. (تمرین «Sequence Performance» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1436,
        "Algorithm Complexity",
        "Algorithm Complexity: عملکرد Swift به بهینه‌سازی کامپایلر، انتخاب نوع مقدار/مرجع، مدیریت حافظه، الگوریتم مناسب و اندازه‌گیری با Instruments وابسته است.",
        ["Algorithm Complexity: حالت Release با سطوح -O و -Osize و Whole Module Optimization کد را بهینه می‌کند؛ inlining و generic specialization هزینهٔ abstraction را کاهش می‌دهند.", "Algorithm Complexity: Value typeها معمولاً روی stack قرار می‌گیرند، Copy-on-Write کپی را کم‌هزینه می‌کند و ARC هزینهٔ reference typeها را مدیریت می‌کند.", "این درس بخشی از «40. Swift Performance and Optimization» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Algorithm Complexity\nlet numbers = Array(1...100)\\nlet target = 73\\nlet found = numbers.contains(target)\\nprint(found)",
        "true",
        "ابتدا با Instruments اندازه‌گیری کن، سپس گلوگاه واقعی را با الگوریتم بهتر یا کاهش تخصیص حافظه برطرف کن. (تمرین «Algorithm Complexity» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1437,
        "Big O Notation",
        "Big O Notation: عملکرد Swift به بهینه‌سازی کامپایلر، انتخاب نوع مقدار/مرجع، مدیریت حافظه، الگوریتم مناسب و اندازه‌گیری با Instruments وابسته است.",
        ["Big O Notation: حالت Release با سطوح -O و -Osize و Whole Module Optimization کد را بهینه می‌کند؛ inlining و generic specialization هزینهٔ abstraction را کاهش می‌دهند.", "Big O Notation: Value typeها معمولاً روی stack قرار می‌گیرند، Copy-on-Write کپی را کم‌هزینه می‌کند و ARC هزینهٔ reference typeها را مدیریت می‌کند.", "این درس بخشی از «40. Swift Performance and Optimization» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Big O Notation\nlet numbers = Array(1...100)\\nlet target = 73\\nlet found = numbers.contains(target)\\nprint(found)",
        "true",
        "ابتدا با Instruments اندازه‌گیری کن، سپس گلوگاه واقعی را با الگوریتم بهتر یا کاهش تخصیص حافظه برطرف کن. (تمرین «Big O Notation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1438,
        "Benchmarking",
        "Benchmarking: عملکرد Swift به بهینه‌سازی کامپایلر، انتخاب نوع مقدار/مرجع، مدیریت حافظه، الگوریتم مناسب و اندازه‌گیری با Instruments وابسته است.",
        ["Benchmarking: حالت Release با سطوح -O و -Osize و Whole Module Optimization کد را بهینه می‌کند؛ inlining و generic specialization هزینهٔ abstraction را کاهش می‌دهند.", "Benchmarking: Value typeها معمولاً روی stack قرار می‌گیرند، Copy-on-Write کپی را کم‌هزینه می‌کند و ARC هزینهٔ reference typeها را مدیریت می‌کند.", "این درس بخشی از «40. Swift Performance and Optimization» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Benchmarking\nimport Foundation\\nlet start = Date()\\nlet sum = (1...10_000).reduce(0, +)\\nlet elapsed = Date().timeIntervalSince(start)\\nprint(sum, elapsed >= 0)",
        "50005000 true",
        "ابتدا با Instruments اندازه‌گیری کن، سپس گلوگاه واقعی را با الگوریتم بهتر یا کاهش تخصیص حافظه برطرف کن. (تمرین «Benchmarking» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1439,
        "Performance Profiling",
        "Performance Profiling: عملکرد Swift به بهینه‌سازی کامپایلر، انتخاب نوع مقدار/مرجع، مدیریت حافظه، الگوریتم مناسب و اندازه‌گیری با Instruments وابسته است.",
        ["Performance Profiling: حالت Release با سطوح -O و -Osize و Whole Module Optimization کد را بهینه می‌کند؛ inlining و generic specialization هزینهٔ abstraction را کاهش می‌دهند.", "Performance Profiling: Value typeها معمولاً روی stack قرار می‌گیرند، Copy-on-Write کپی را کم‌هزینه می‌کند و ARC هزینهٔ reference typeها را مدیریت می‌کند.", "این درس بخشی از «40. Swift Performance and Optimization» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Performance Profiling\nimport Foundation\\nlet start = Date()\\nlet sum = (1...10_000).reduce(0, +)\\nlet elapsed = Date().timeIntervalSince(start)\\nprint(sum, elapsed >= 0)",
        "50005000 true",
        "ابتدا با Instruments اندازه‌گیری کن، سپس گلوگاه واقعی را با الگوریتم بهتر یا کاهش تخصیص حافظه برطرف کن. (تمرین «Performance Profiling» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1440,
        "Instruments",
        "Instruments: عملکرد Swift به بهینه‌سازی کامپایلر، انتخاب نوع مقدار/مرجع، مدیریت حافظه، الگوریتم مناسب و اندازه‌گیری با Instruments وابسته است.",
        ["Instruments: حالت Release با سطوح -O و -Osize و Whole Module Optimization کد را بهینه می‌کند؛ inlining و generic specialization هزینهٔ abstraction را کاهش می‌دهند.", "Instruments: Value typeها معمولاً روی stack قرار می‌گیرند، Copy-on-Write کپی را کم‌هزینه می‌کند و ARC هزینهٔ reference typeها را مدیریت می‌کند.", "این درس بخشی از «40. Swift Performance and Optimization» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Instruments\nimport os\\nlet log = OSLog(subsystem: \"demo\", category: \"pointsOfInterest\")\\nos_signpost(id: \"work\", log: log, \"start\")\\nprint(\"signpost recorded\")",
        "signpost recorded",
        "ابتدا با Instruments اندازه‌گیری کن، سپس گلوگاه واقعی را با الگوریتم بهتر یا کاهش تخصیص حافظه برطرف کن. (تمرین «Instruments» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1441,
        "Time Profiler",
        "Time Profiler: عملکرد Swift به بهینه‌سازی کامپایلر، انتخاب نوع مقدار/مرجع، مدیریت حافظه، الگوریتم مناسب و اندازه‌گیری با Instruments وابسته است.",
        ["Time Profiler: حالت Release با سطوح -O و -Osize و Whole Module Optimization کد را بهینه می‌کند؛ inlining و generic specialization هزینهٔ abstraction را کاهش می‌دهند.", "Time Profiler: Value typeها معمولاً روی stack قرار می‌گیرند، Copy-on-Write کپی را کم‌هزینه می‌کند و ARC هزینهٔ reference typeها را مدیریت می‌کند.", "این درس بخشی از «40. Swift Performance and Optimization» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Time Profiler\nimport os\\nlet log = OSLog(subsystem: \"demo\", category: \"pointsOfInterest\")\\nos_signpost(id: \"work\", log: log, \"start\")\\nprint(\"signpost recorded\")",
        "signpost recorded",
        "ابتدا با Instruments اندازه‌گیری کن، سپس گلوگاه واقعی را با الگوریتم بهتر یا کاهش تخصیص حافظه برطرف کن. (تمرین «Time Profiler» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1442,
        "Allocations",
        "Allocations: عملکرد Swift به بهینه‌سازی کامپایلر، انتخاب نوع مقدار/مرجع، مدیریت حافظه، الگوریتم مناسب و اندازه‌گیری با Instruments وابسته است.",
        ["Allocations: حالت Release با سطوح -O و -Osize و Whole Module Optimization کد را بهینه می‌کند؛ inlining و generic specialization هزینهٔ abstraction را کاهش می‌دهند.", "Allocations: Value typeها معمولاً روی stack قرار می‌گیرند، Copy-on-Write کپی را کم‌هزینه می‌کند و ARC هزینهٔ reference typeها را مدیریت می‌کند.", "این درس بخشی از «40. Swift Performance and Optimization» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Allocations\nimport os\\nlet log = OSLog(subsystem: \"demo\", category: \"pointsOfInterest\")\\nos_signpost(id: \"work\", log: log, \"start\")\\nprint(\"signpost recorded\")",
        "signpost recorded",
        "ابتدا با Instruments اندازه‌گیری کن، سپس گلوگاه واقعی را با الگوریتم بهتر یا کاهش تخصیص حافظه برطرف کن. (تمرین «Allocations» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1443,
        "Leaks",
        "Leaks: عملکرد Swift به بهینه‌سازی کامپایلر، انتخاب نوع مقدار/مرجع، مدیریت حافظه، الگوریتم مناسب و اندازه‌گیری با Instruments وابسته است.",
        ["Leaks: حالت Release با سطوح -O و -Osize و Whole Module Optimization کد را بهینه می‌کند؛ inlining و generic specialization هزینهٔ abstraction را کاهش می‌دهند.", "Leaks: Value typeها معمولاً روی stack قرار می‌گیرند، Copy-on-Write کپی را کم‌هزینه می‌کند و ARC هزینهٔ reference typeها را مدیریت می‌کند.", "این درس بخشی از «40. Swift Performance and Optimization» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Leaks\nimport os\\nlet log = OSLog(subsystem: \"demo\", category: \"pointsOfInterest\")\\nos_signpost(id: \"work\", log: log, \"start\")\\nprint(\"signpost recorded\")",
        "signpost recorded",
        "ابتدا با Instruments اندازه‌گیری کن، سپس گلوگاه واقعی را با الگوریتم بهتر یا کاهش تخصیص حافظه برطرف کن. (تمرین «Leaks» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1444,
        "Signposts",
        "Signposts: عملکرد Swift به بهینه‌سازی کامپایلر، انتخاب نوع مقدار/مرجع، مدیریت حافظه، الگوریتم مناسب و اندازه‌گیری با Instruments وابسته است.",
        ["Signposts: حالت Release با سطوح -O و -Osize و Whole Module Optimization کد را بهینه می‌کند؛ inlining و generic specialization هزینهٔ abstraction را کاهش می‌دهند.", "Signposts: Value typeها معمولاً روی stack قرار می‌گیرند، Copy-on-Write کپی را کم‌هزینه می‌کند و ARC هزینهٔ reference typeها را مدیریت می‌کند.", "این درس بخشی از «40. Swift Performance and Optimization» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Signposts\nimport os\\nlet log = OSLog(subsystem: \"demo\", category: \"pointsOfInterest\")\\nos_signpost(id: \"work\", log: log, \"start\")\\nprint(\"signpost recorded\")",
        "signpost recorded",
        "ابتدا با Instruments اندازه‌گیری کن، سپس گلوگاه واقعی را با الگوریتم بهتر یا کاهش تخصیص حافظه برطرف کن. (تمرین «Signposts» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1445,
        "os_signpost",
        "os_signpost: عملکرد Swift به بهینه‌سازی کامپایلر، انتخاب نوع مقدار/مرجع، مدیریت حافظه، الگوریتم مناسب و اندازه‌گیری با Instruments وابسته است.",
        ["os_signpost: حالت Release با سطوح -O و -Osize و Whole Module Optimization کد را بهینه می‌کند؛ inlining و generic specialization هزینهٔ abstraction را کاهش می‌دهند.", "os_signpost: Value typeها معمولاً روی stack قرار می‌گیرند، Copy-on-Write کپی را کم‌هزینه می‌کند و ARC هزینهٔ reference typeها را مدیریت می‌کند.", "این درس بخشی از «40. Swift Performance and Optimization» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// os_signpost\nimport os\\nlet log = OSLog(subsystem: \"demo\", category: \"pointsOfInterest\")\\nos_signpost(id: \"work\", log: log, \"start\")\\nprint(\"signpost recorded\")",
        "signpost recorded",
        "ابتدا با Instruments اندازه‌گیری کن، سپس گلوگاه واقعی را با الگوریتم بهتر یا کاهش تخصیص حافظه برطرف کن. (تمرین «os_signpost» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1446,
        "Swift Optimization Best Practices",
        "Swift Optimization Best Practices: عملکرد Swift به بهینه‌سازی کامپایلر، انتخاب نوع مقدار/مرجع، مدیریت حافظه، الگوریتم مناسب و اندازه‌گیری با Instruments وابسته است.",
        ["Swift Optimization Best Practices: حالت Release با سطوح -O و -Osize و Whole Module Optimization کد را بهینه می‌کند؛ inlining و generic specialization هزینهٔ abstraction را کاهش می‌دهند.", "Swift Optimization Best Practices: Value typeها معمولاً روی stack قرار می‌گیرند، Copy-on-Write کپی را کم‌هزینه می‌کند و ARC هزینهٔ reference typeها را مدیریت می‌کند.", "این درس بخشی از «40. Swift Performance and Optimization» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Swift Optimization Best Practices\nlet best = [\"profile first\", \"avoid unnecessary allocations\", \"use value types\"]\\nprint(best.count)",
        "3",
        "ابتدا با Instruments اندازه‌گیری کن، سپس گلوگاه واقعی را با الگوریتم بهتر یا کاهش تخصیص حافظه برطرف کن. (تمرین «Swift Optimization Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
