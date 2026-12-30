(function () {
    const add = rGroup("35. R Performance and Memory Management");

    add(1503, "R Performance", "R Performance یکی از درس‌های دورهٔ R است. R کد را برداری و با مدیریت حافظهٔ کپی‌هنگام‌تغییر اجرا می‌کند؛ شناخت حافظه، پروفایل، کامپایل و موازی‌سازی برای برنامه‌های سریع ضروری است.",
        ["R Performance: object.size، gc و Rprof/Rprofmem مصرف حافظه و زمان را اندازه می‌گیرند و preallocation، vectorization و byte compilation معمولاً سریع‌ترین بهبودها هستند.","در R Performance با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های parallel، foreach/doParallel و future/furrr محاسبات را روی چند هسته یا کلاستر توزیع می‌کنند."],
        "# R Performance\nx <- numeric(100)\ncat(length(x), object.size(x) > 0, \"\\n\")",
        "100 TRUE",
        "اول اندازه‌گیری کن سپس بهینه کن؛ بیشتر کدهای کند R با برداری‌سازی، حذف کپی‌های غیرضروری و preallocation سریع می‌شوند.");

    add(1504, "Memory Management", "Memory Management یکی از درس‌های دورهٔ R است. R کد را برداری و با مدیریت حافظهٔ کپی‌هنگام‌تغییر اجرا می‌کند؛ شناخت حافظه، پروفایل، کامپایل و موازی‌سازی برای برنامه‌های سریع ضروری است.",
        ["Memory Management: object.size، gc و Rprof/Rprofmem مصرف حافظه و زمان را اندازه می‌گیرند و preallocation، vectorization و byte compilation معمولاً سریع‌ترین بهبودها هستند.","در Memory Management با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های parallel، foreach/doParallel و future/furrr محاسبات را روی چند هسته یا کلاستر توزیع می‌کنند."],
        "# Memory Management\nx <- numeric(100)\ncat(length(x), object.size(x) > 0, \"\\n\")",
        "100 TRUE",
        "اول اندازه‌گیری کن سپس بهینه کن؛ بیشتر کدهای کند R با برداری‌سازی، حذف کپی‌های غیرضروری و preallocation سریع می‌شوند.");

    add(1505, "Object Allocation", "Object Allocation یکی از درس‌های دورهٔ R است. R کد را برداری و با مدیریت حافظهٔ کپی‌هنگام‌تغییر اجرا می‌کند؛ شناخت حافظه، پروفایل، کامپایل و موازی‌سازی برای برنامه‌های سریع ضروری است.",
        ["Object Allocation: object.size، gc و Rprof/Rprofmem مصرف حافظه و زمان را اندازه می‌گیرند و preallocation، vectorization و byte compilation معمولاً سریع‌ترین بهبودها هستند.","در Object Allocation با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های parallel، foreach/doParallel و future/furrr محاسبات را روی چند هسته یا کلاستر توزیع می‌کنند."],
        "# Object Allocation\nx <- numeric(100)\ncat(length(x), object.size(x) > 0, \"\\n\")",
        "100 TRUE",
        "اول اندازه‌گیری کن سپس بهینه کن؛ بیشتر کدهای کند R با برداری‌سازی، حذف کپی‌های غیرضروری و preallocation سریع می‌شوند.");

    add(1506, "Garbage Collection", "Garbage Collection یکی از درس‌های دورهٔ R است. R کد را برداری و با مدیریت حافظهٔ کپی‌هنگام‌تغییر اجرا می‌کند؛ شناخت حافظه، پروفایل، کامپایل و موازی‌سازی برای برنامه‌های سریع ضروری است.",
        ["Garbage Collection: object.size، gc و Rprof/Rprofmem مصرف حافظه و زمان را اندازه می‌گیرند و preallocation، vectorization و byte compilation معمولاً سریع‌ترین بهبودها هستند.","در Garbage Collection با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های parallel، foreach/doParallel و future/furrr محاسبات را روی چند هسته یا کلاستر توزیع می‌کنند."],
        "# Garbage Collection\ninvisible(gc())\ncat(\"garbage collection completed\\n\")",
        "garbage collection completed",
        "اول اندازه‌گیری کن سپس بهینه کن؛ بیشتر کدهای کند R با برداری‌سازی، حذف کپی‌های غیرضروری و preallocation سریع می‌شوند.");

    add(1507, "gc()", "gc() یکی از درس‌های دورهٔ R است. R کد را برداری و با مدیریت حافظهٔ کپی‌هنگام‌تغییر اجرا می‌کند؛ شناخت حافظه، پروفایل، کامپایل و موازی‌سازی برای برنامه‌های سریع ضروری است.",
        ["gc(): object.size، gc و Rprof/Rprofmem مصرف حافظه و زمان را اندازه می‌گیرند و preallocation، vectorization و byte compilation معمولاً سریع‌ترین بهبودها هستند.","در gc() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های parallel، foreach/doParallel و future/furrr محاسبات را روی چند هسته یا کلاستر توزیع می‌کنند."],
        "# gc()\ninvisible(gc())\ncat(\"garbage collection completed\\n\")",
        "garbage collection completed",
        "اول اندازه‌گیری کن سپس بهینه کن؛ بیشتر کدهای کند R با برداری‌سازی، حذف کپی‌های غیرضروری و preallocation سریع می‌شوند.");

    add(1508, "Memory Usage", "Memory Usage یکی از درس‌های دورهٔ R است. R کد را برداری و با مدیریت حافظهٔ کپی‌هنگام‌تغییر اجرا می‌کند؛ شناخت حافظه، پروفایل، کامپایل و موازی‌سازی برای برنامه‌های سریع ضروری است.",
        ["Memory Usage: object.size، gc و Rprof/Rprofmem مصرف حافظه و زمان را اندازه می‌گیرند و preallocation، vectorization و byte compilation معمولاً سریع‌ترین بهبودها هستند.","در Memory Usage با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های parallel، foreach/doParallel و future/furrr محاسبات را روی چند هسته یا کلاستر توزیع می‌کنند."],
        "# Memory Usage\ncat(object.size(1:1000) > object.size(1:10), \"\\n\")",
        "TRUE",
        "اول اندازه‌گیری کن سپس بهینه کن؛ بیشتر کدهای کند R با برداری‌سازی، حذف کپی‌های غیرضروری و preallocation سریع می‌شوند.");

    add(1509, "object.size()", "object.size() یکی از درس‌های دورهٔ R است. R کد را برداری و با مدیریت حافظهٔ کپی‌هنگام‌تغییر اجرا می‌کند؛ شناخت حافظه، پروفایل، کامپایل و موازی‌سازی برای برنامه‌های سریع ضروری است.",
        ["object.size(): object.size، gc و Rprof/Rprofmem مصرف حافظه و زمان را اندازه می‌گیرند و preallocation، vectorization و byte compilation معمولاً سریع‌ترین بهبودها هستند.","در object.size() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های parallel، foreach/doParallel و future/furrr محاسبات را روی چند هسته یا کلاستر توزیع می‌کنند."],
        "# object.size()\ncat(object.size(1:1000) > object.size(1:10), \"\\n\")",
        "TRUE",
        "اول اندازه‌گیری کن سپس بهینه کن؛ بیشتر کدهای کند R با برداری‌سازی، حذف کپی‌های غیرضروری و preallocation سریع می‌شوند.");

    add(1510, "Memory Profiling", "Memory Profiling یکی از درس‌های دورهٔ R است. R کد را برداری و با مدیریت حافظهٔ کپی‌هنگام‌تغییر اجرا می‌کند؛ شناخت حافظه، پروفایل، کامپایل و موازی‌سازی برای برنامه‌های سریع ضروری است.",
        ["Memory Profiling: object.size، gc و Rprof/Rprofmem مصرف حافظه و زمان را اندازه می‌گیرند و preallocation، vectorization و byte compilation معمولاً سریع‌ترین بهبودها هستند.","در Memory Profiling با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های parallel، foreach/doParallel و future/furrr محاسبات را روی چند هسته یا کلاستر توزیع می‌کنند."],
        "# Memory Profiling\n# Rprofmem() requires capabilities(\"profmem\") == TRUE\ncat(is.logical(capabilities(\"profmem\")), is.function(Rprof), \"\\n\")",
        "TRUE TRUE",
        "اول اندازه‌گیری کن سپس بهینه کن؛ بیشتر کدهای کند R با برداری‌سازی، حذف کپی‌های غیرضروری و preallocation سریع می‌شوند.");

    add(1511, "Copy-on-Modify", "Copy-on-Modify یکی از درس‌های دورهٔ R است. R کد را برداری و با مدیریت حافظهٔ کپی‌هنگام‌تغییر اجرا می‌کند؛ شناخت حافظه، پروفایل، کامپایل و موازی‌سازی برای برنامه‌های سریع ضروری است.",
        ["Copy-on-Modify: object.size، gc و Rprof/Rprofmem مصرف حافظه و زمان را اندازه می‌گیرند و preallocation، vectorization و byte compilation معمولاً سریع‌ترین بهبودها هستند.","در Copy-on-Modify با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های parallel، foreach/doParallel و future/furrr محاسبات را روی چند هسته یا کلاستر توزیع می‌کنند."],
        "# Copy-on-Modify\nx <- 1:3\ny <- x\ny[1] <- 99\ncat(x[1], y[1], \"\\n\")",
        "1 99",
        "اول اندازه‌گیری کن سپس بهینه کن؛ بیشتر کدهای کند R با برداری‌سازی، حذف کپی‌های غیرضروری و preallocation سریع می‌شوند.");

    add(1512, "Reference Semantics", "Reference Semantics یکی از درس‌های دورهٔ R است. R کد را برداری و با مدیریت حافظهٔ کپی‌هنگام‌تغییر اجرا می‌کند؛ شناخت حافظه، پروفایل، کامپایل و موازی‌سازی برای برنامه‌های سریع ضروری است.",
        ["Reference Semantics: object.size، gc و Rprof/Rprofmem مصرف حافظه و زمان را اندازه می‌گیرند و preallocation، vectorization و byte compilation معمولاً سریع‌ترین بهبودها هستند.","در Reference Semantics با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های parallel، foreach/doParallel و future/furrr محاسبات را روی چند هسته یا کلاستر توزیع می‌کنند."],
        "# Reference Semantics\nx <- 1:3\ny <- x\ny[1] <- 99\ncat(x[1], y[1], \"\\n\")",
        "1 99",
        "اول اندازه‌گیری کن سپس بهینه کن؛ بیشتر کدهای کند R با برداری‌سازی، حذف کپی‌های غیرضروری و preallocation سریع می‌شوند.");

    add(1513, "Shared Objects", "Shared Objects یکی از درس‌های دورهٔ R است. R کد را برداری و با مدیریت حافظهٔ کپی‌هنگام‌تغییر اجرا می‌کند؛ شناخت حافظه، پروفایل، کامپایل و موازی‌سازی برای برنامه‌های سریع ضروری است.",
        ["Shared Objects: object.size، gc و Rprof/Rprofmem مصرف حافظه و زمان را اندازه می‌گیرند و preallocation، vectorization و byte compilation معمولاً سریع‌ترین بهبودها هستند.","در Shared Objects با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های parallel، foreach/doParallel و future/furrr محاسبات را روی چند هسته یا کلاستر توزیع می‌کنند."],
        "# Shared Objects\nx <- 1:3\ny <- x\ny[1] <- 99\ncat(x[1], y[1], \"\\n\")",
        "1 99",
        "اول اندازه‌گیری کن سپس بهینه کن؛ بیشتر کدهای کند R با برداری‌سازی، حذف کپی‌های غیرضروری و preallocation سریع می‌شوند.");

    add(1514, "ALTREP", "ALTREP یکی از درس‌های دورهٔ R است. R کد را برداری و با مدیریت حافظهٔ کپی‌هنگام‌تغییر اجرا می‌کند؛ شناخت حافظه، پروفایل، کامپایل و موازی‌سازی برای برنامه‌های سریع ضروری است.",
        ["ALTREP: object.size، gc و Rprof/Rprofmem مصرف حافظه و زمان را اندازه می‌گیرند و preallocation، vectorization و byte compilation معمولاً سریع‌ترین بهبودها هستند.","در ALTREP با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های parallel، foreach/doParallel و future/furrr محاسبات را روی چند هسته یا کلاستر توزیع می‌کنند."],
        "# ALTREP\nx <- 1:1000000\ncat(typeof(x), length(x), \"\\n\")",
        "integer 1000000",
        "اول اندازه‌گیری کن سپس بهینه کن؛ بیشتر کدهای کند R با برداری‌سازی، حذف کپی‌های غیرضروری و preallocation سریع می‌شوند.");

    add(1515, "Lazy Evaluation Performance", "Lazy Evaluation Performance یکی از درس‌های دورهٔ R است. R کد را برداری و با مدیریت حافظهٔ کپی‌هنگام‌تغییر اجرا می‌کند؛ شناخت حافظه، پروفایل، کامپایل و موازی‌سازی برای برنامه‌های سریع ضروری است.",
        ["Lazy Evaluation Performance: object.size، gc و Rprof/Rprofmem مصرف حافظه و زمان را اندازه می‌گیرند و preallocation، vectorization و byte compilation معمولاً سریع‌ترین بهبودها هستند.","در Lazy Evaluation Performance با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های parallel، foreach/doParallel و future/furrr محاسبات را روی چند هسته یا کلاستر توزیع می‌کنند."],
        "# Lazy Evaluation Performance\nx <- 1:1000000\ncat(typeof(x), length(x), \"\\n\")",
        "integer 1000000",
        "اول اندازه‌گیری کن سپس بهینه کن؛ بیشتر کدهای کند R با برداری‌سازی، حذف کپی‌های غیرضروری و preallocation سریع می‌شوند.");

    add(1516, "Vectorization", "Vectorization یکی از درس‌های دورهٔ R است. R کد را برداری و با مدیریت حافظهٔ کپی‌هنگام‌تغییر اجرا می‌کند؛ شناخت حافظه، پروفایل، کامپایل و موازی‌سازی برای برنامه‌های سریع ضروری است.",
        ["Vectorization: object.size، gc و Rprof/Rprofmem مصرف حافظه و زمان را اندازه می‌گیرند و preallocation، vectorization و byte compilation معمولاً سریع‌ترین بهبودها هستند.","در Vectorization با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های parallel، foreach/doParallel و future/furrr محاسبات را روی چند هسته یا کلاستر توزیع می‌کنند."],
        "# Vectorization\nx <- 1:1000\ncat(sum(x * 2), sum(vapply(x, function(v) v * 2, numeric(1))), \"\\n\")",
        "1001000 1001000",
        "اول اندازه‌گیری کن سپس بهینه کن؛ بیشتر کدهای کند R با برداری‌سازی، حذف کپی‌های غیرضروری و preallocation سریع می‌شوند.");

    add(1517, "Preallocation", "Preallocation یکی از درس‌های دورهٔ R است. R کد را برداری و با مدیریت حافظهٔ کپی‌هنگام‌تغییر اجرا می‌کند؛ شناخت حافظه، پروفایل، کامپایل و موازی‌سازی برای برنامه‌های سریع ضروری است.",
        ["Preallocation: object.size، gc و Rprof/Rprofmem مصرف حافظه و زمان را اندازه می‌گیرند و preallocation، vectorization و byte compilation معمولاً سریع‌ترین بهبودها هستند.","در Preallocation با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های parallel، foreach/doParallel و future/furrr محاسبات را روی چند هسته یا کلاستر توزیع می‌کنند."],
        "# Preallocation\nx <- numeric(5)\nfor (i in 1:5) x[i] <- i\ncat(x, \"\\n\")",
        "1 2 3 4 5",
        "اول اندازه‌گیری کن سپس بهینه کن؛ بیشتر کدهای کند R با برداری‌سازی، حذف کپی‌های غیرضروری و preallocation سریع می‌شوند.");

    add(1518, "Loop Optimization", "Loop Optimization یکی از درس‌های دورهٔ R است. R کد را برداری و با مدیریت حافظهٔ کپی‌هنگام‌تغییر اجرا می‌کند؛ شناخت حافظه، پروفایل، کامپایل و موازی‌سازی برای برنامه‌های سریع ضروری است.",
        ["Loop Optimization: object.size، gc و Rprof/Rprofmem مصرف حافظه و زمان را اندازه می‌گیرند و preallocation، vectorization و byte compilation معمولاً سریع‌ترین بهبودها هستند.","در Loop Optimization با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های parallel، foreach/doParallel و future/furrr محاسبات را روی چند هسته یا کلاستر توزیع می‌کنند."],
        "# Loop Optimization\nx <- 1:1000\ncat(sum(x * 2), sum(vapply(x, function(v) v * 2, numeric(1))), \"\\n\")",
        "1001000 1001000",
        "اول اندازه‌گیری کن سپس بهینه کن؛ بیشتر کدهای کند R با برداری‌سازی، حذف کپی‌های غیرضروری و preallocation سریع می‌شوند.");

    add(1519, "Function Optimization", "Function Optimization یکی از درس‌های دورهٔ R است. R کد را برداری و با مدیریت حافظهٔ کپی‌هنگام‌تغییر اجرا می‌کند؛ شناخت حافظه، پروفایل، کامپایل و موازی‌سازی برای برنامه‌های سریع ضروری است.",
        ["Function Optimization: object.size، gc و Rprof/Rprofmem مصرف حافظه و زمان را اندازه می‌گیرند و preallocation، vectorization و byte compilation معمولاً سریع‌ترین بهبودها هستند.","در Function Optimization با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های parallel، foreach/doParallel و future/furrr محاسبات را روی چند هسته یا کلاستر توزیع می‌کنند."],
        "# Function Optimization\nx <- 1:1000\ncat(sum(x * 2), sum(vapply(x, function(v) v * 2, numeric(1))), \"\\n\")",
        "1001000 1001000",
        "اول اندازه‌گیری کن سپس بهینه کن؛ بیشتر کدهای کند R با برداری‌سازی، حذف کپی‌های غیرضروری و preallocation سریع می‌شوند.");

    add(1520, "Byte Compilation", "Byte Compilation یکی از درس‌های دورهٔ R است. R کد را برداری و با مدیریت حافظهٔ کپی‌هنگام‌تغییر اجرا می‌کند؛ شناخت حافظه، پروفایل، کامپایل و موازی‌سازی برای برنامه‌های سریع ضروری است.",
        ["Byte Compilation: object.size، gc و Rprof/Rprofmem مصرف حافظه و زمان را اندازه می‌گیرند و preallocation، vectorization و byte compilation معمولاً سریع‌ترین بهبودها هستند.","در Byte Compilation با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های parallel، foreach/doParallel و future/furrr محاسبات را روی چند هسته یا کلاستر توزیع می‌کنند."],
        "# Byte Compilation\nlibrary(compiler)\nf <- function(x) x + 1\ncf <- cmpfun(f)\ncat(cf(1), \"\\n\")",
        "2",
        "اول اندازه‌گیری کن سپس بهینه کن؛ بیشتر کدهای کند R با برداری‌سازی، حذف کپی‌های غیرضروری و preallocation سریع می‌شوند.");

    add(1521, "compiler Package", "compiler Package یکی از درس‌های دورهٔ R است. R کد را برداری و با مدیریت حافظهٔ کپی‌هنگام‌تغییر اجرا می‌کند؛ شناخت حافظه، پروفایل، کامپایل و موازی‌سازی برای برنامه‌های سریع ضروری است.",
        ["compiler Package: object.size، gc و Rprof/Rprofmem مصرف حافظه و زمان را اندازه می‌گیرند و preallocation، vectorization و byte compilation معمولاً سریع‌ترین بهبودها هستند.","در compiler Package با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های parallel، foreach/doParallel و future/furrr محاسبات را روی چند هسته یا کلاستر توزیع می‌کنند."],
        "# compiler Package\nlibrary(compiler)\nf <- function(x) x + 1\ncf <- cmpfun(f)\ncat(cf(1), \"\\n\")",
        "2",
        "اول اندازه‌گیری کن سپس بهینه کن؛ بیشتر کدهای کند R با برداری‌سازی، حذف کپی‌های غیرضروری و preallocation سریع می‌شوند.");

    add(1522, "Compiler Functions", "Compiler Functions یکی از درس‌های دورهٔ R است. R کد را برداری و با مدیریت حافظهٔ کپی‌هنگام‌تغییر اجرا می‌کند؛ شناخت حافظه، پروفایل، کامپایل و موازی‌سازی برای برنامه‌های سریع ضروری است.",
        ["Compiler Functions: object.size، gc و Rprof/Rprofmem مصرف حافظه و زمان را اندازه می‌گیرند و preallocation، vectorization و byte compilation معمولاً سریع‌ترین بهبودها هستند.","در Compiler Functions با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های parallel، foreach/doParallel و future/furrr محاسبات را روی چند هسته یا کلاستر توزیع می‌کنند."],
        "# Compiler Functions\nlibrary(compiler)\nf <- function(x) x + 1\ncf <- cmpfun(f)\ncat(cf(1), \"\\n\")",
        "2",
        "اول اندازه‌گیری کن سپس بهینه کن؛ بیشتر کدهای کند R با برداری‌سازی، حذف کپی‌های غیرضروری و preallocation سریع می‌شوند.");

    add(1523, "cmpfun()", "cmpfun() یکی از درس‌های دورهٔ R است. R کد را برداری و با مدیریت حافظهٔ کپی‌هنگام‌تغییر اجرا می‌کند؛ شناخت حافظه، پروفایل، کامپایل و موازی‌سازی برای برنامه‌های سریع ضروری است.",
        ["cmpfun(): object.size، gc و Rprof/Rprofmem مصرف حافظه و زمان را اندازه می‌گیرند و preallocation، vectorization و byte compilation معمولاً سریع‌ترین بهبودها هستند.","در cmpfun() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های parallel، foreach/doParallel و future/furrr محاسبات را روی چند هسته یا کلاستر توزیع می‌کنند."],
        "# cmpfun()\nlibrary(compiler)\nf <- function(x) x + 1\ncf <- cmpfun(f)\ncat(cf(1), \"\\n\")",
        "2",
        "اول اندازه‌گیری کن سپس بهینه کن؛ بیشتر کدهای کند R با برداری‌سازی، حذف کپی‌های غیرضروری و preallocation سریع می‌شوند.");

    add(1524, "Rprof()", "Rprof() یکی از درس‌های دورهٔ R است. R کد را برداری و با مدیریت حافظهٔ کپی‌هنگام‌تغییر اجرا می‌کند؛ شناخت حافظه، پروفایل، کامپایل و موازی‌سازی برای برنامه‌های سریع ضروری است.",
        ["Rprof(): object.size، gc و Rprof/Rprofmem مصرف حافظه و زمان را اندازه می‌گیرند و preallocation، vectorization و byte compilation معمولاً سریع‌ترین بهبودها هستند.","در Rprof() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های parallel، foreach/doParallel و future/furrr محاسبات را روی چند هسته یا کلاستر توزیع می‌کنند."],
        "# Rprof()\n# Rprofmem() requires capabilities(\"profmem\") == TRUE\ncat(is.logical(capabilities(\"profmem\")), is.function(Rprof), \"\\n\")",
        "TRUE TRUE",
        "اول اندازه‌گیری کن سپس بهینه کن؛ بیشتر کدهای کند R با برداری‌سازی، حذف کپی‌های غیرضروری و preallocation سریع می‌شوند.");

    add(1525, "Rprofmem()", "Rprofmem() یکی از درس‌های دورهٔ R است. R کد را برداری و با مدیریت حافظهٔ کپی‌هنگام‌تغییر اجرا می‌کند؛ شناخت حافظه، پروفایل، کامپایل و موازی‌سازی برای برنامه‌های سریع ضروری است.",
        ["Rprofmem(): object.size، gc و Rprof/Rprofmem مصرف حافظه و زمان را اندازه می‌گیرند و preallocation، vectorization و byte compilation معمولاً سریع‌ترین بهبودها هستند.","در Rprofmem() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های parallel، foreach/doParallel و future/furrr محاسبات را روی چند هسته یا کلاستر توزیع می‌کنند."],
        "# Rprofmem()\n# Rprofmem() requires capabilities(\"profmem\") == TRUE\ncat(is.logical(capabilities(\"profmem\")), is.function(Rprof), \"\\n\")",
        "TRUE TRUE",
        "اول اندازه‌گیری کن سپس بهینه کن؛ بیشتر کدهای کند R با برداری‌سازی، حذف کپی‌های غیرضروری و preallocation سریع می‌شوند.");

    add(1526, "profvis", "profvis یکی از درس‌های دورهٔ R است. R کد را برداری و با مدیریت حافظهٔ کپی‌هنگام‌تغییر اجرا می‌کند؛ شناخت حافظه، پروفایل، کامپایل و موازی‌سازی برای برنامه‌های سریع ضروری است.",
        ["profvis: object.size، gc و Rprof/Rprofmem مصرف حافظه و زمان را اندازه می‌گیرند و preallocation، vectorization و byte compilation معمولاً سریع‌ترین بهبودها هستند.","در profvis با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های parallel، foreach/doParallel و future/furrr محاسبات را روی چند هسته یا کلاستر توزیع می‌کنند."],
        "# profvis\n# install.packages(\"profvis\")\ncat(\"profvis(expr) opens an interactive flame graph\\n\")",
        "profvis(expr) opens an interactive flame graph",
        "اول اندازه‌گیری کن سپس بهینه کن؛ بیشتر کدهای کند R با برداری‌سازی، حذف کپی‌های غیرضروری و preallocation سریع می‌شوند.");

    add(1527, "Benchmarking", "Benchmarking یکی از درس‌های دورهٔ R است. R کد را برداری و با مدیریت حافظهٔ کپی‌هنگام‌تغییر اجرا می‌کند؛ شناخت حافظه، پروفایل، کامپایل و موازی‌سازی برای برنامه‌های سریع ضروری است.",
        ["Benchmarking: object.size، gc و Rprof/Rprofmem مصرف حافظه و زمان را اندازه می‌گیرند و preallocation، vectorization و byte compilation معمولاً سریع‌ترین بهبودها هستند.","در Benchmarking با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های parallel، foreach/doParallel و future/furrr محاسبات را روی چند هسته یا کلاستر توزیع می‌کنند."],
        "# Benchmarking\nelapsed <- system.time(sum(1:100000))[[\"elapsed\"]]\ncat(elapsed >= 0, \"\\n\")",
        "TRUE",
        "اول اندازه‌گیری کن سپس بهینه کن؛ بیشتر کدهای کند R با برداری‌سازی، حذف کپی‌های غیرضروری و preallocation سریع می‌شوند.");

    add(1528, "system.time()", "system.time() یکی از درس‌های دورهٔ R است. R کد را برداری و با مدیریت حافظهٔ کپی‌هنگام‌تغییر اجرا می‌کند؛ شناخت حافظه، پروفایل، کامپایل و موازی‌سازی برای برنامه‌های سریع ضروری است.",
        ["system.time(): object.size، gc و Rprof/Rprofmem مصرف حافظه و زمان را اندازه می‌گیرند و preallocation، vectorization و byte compilation معمولاً سریع‌ترین بهبودها هستند.","در system.time() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های parallel، foreach/doParallel و future/furrr محاسبات را روی چند هسته یا کلاستر توزیع می‌کنند."],
        "# system.time()\nelapsed <- system.time(sum(1:100000))[[\"elapsed\"]]\ncat(elapsed >= 0, \"\\n\")",
        "TRUE",
        "اول اندازه‌گیری کن سپس بهینه کن؛ بیشتر کدهای کند R با برداری‌سازی، حذف کپی‌های غیرضروری و preallocation سریع می‌شوند.");

    add(1529, "microbenchmark", "microbenchmark یکی از درس‌های دورهٔ R است. R کد را برداری و با مدیریت حافظهٔ کپی‌هنگام‌تغییر اجرا می‌کند؛ شناخت حافظه، پروفایل، کامپایل و موازی‌سازی برای برنامه‌های سریع ضروری است.",
        ["microbenchmark: object.size، gc و Rprof/Rprofmem مصرف حافظه و زمان را اندازه می‌گیرند و preallocation، vectorization و byte compilation معمولاً سریع‌ترین بهبودها هستند.","در microbenchmark با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های parallel، foreach/doParallel و future/furrr محاسبات را روی چند هسته یا کلاستر توزیع می‌کنند."],
        "# microbenchmark\n# install.packages(c(\"microbenchmark\", \"bench\"))\ncat(\"microbenchmark() and bench::mark() compare repeated timings\\n\")",
        "microbenchmark() and bench::mark() compare repeated timings",
        "اول اندازه‌گیری کن سپس بهینه کن؛ بیشتر کدهای کند R با برداری‌سازی، حذف کپی‌های غیرضروری و preallocation سریع می‌شوند.");

    add(1530, "bench Package", "bench Package یکی از درس‌های دورهٔ R است. R کد را برداری و با مدیریت حافظهٔ کپی‌هنگام‌تغییر اجرا می‌کند؛ شناخت حافظه، پروفایل، کامپایل و موازی‌سازی برای برنامه‌های سریع ضروری است.",
        ["bench Package: object.size، gc و Rprof/Rprofmem مصرف حافظه و زمان را اندازه می‌گیرند و preallocation، vectorization و byte compilation معمولاً سریع‌ترین بهبودها هستند.","در bench Package با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های parallel، foreach/doParallel و future/furrr محاسبات را روی چند هسته یا کلاستر توزیع می‌کنند."],
        "# bench Package\n# install.packages(c(\"microbenchmark\", \"bench\"))\ncat(\"microbenchmark() and bench::mark() compare repeated timings\\n\")",
        "microbenchmark() and bench::mark() compare repeated timings",
        "اول اندازه‌گیری کن سپس بهینه کن؛ بیشتر کدهای کند R با برداری‌سازی، حذف کپی‌های غیرضروری و preallocation سریع می‌شوند.");

    add(1531, "Parallel Computing", "Parallel Computing یکی از درس‌های دورهٔ R است. R کد را برداری و با مدیریت حافظهٔ کپی‌هنگام‌تغییر اجرا می‌کند؛ شناخت حافظه، پروفایل، کامپایل و موازی‌سازی برای برنامه‌های سریع ضروری است.",
        ["Parallel Computing: object.size، gc و Rprof/Rprofmem مصرف حافظه و زمان را اندازه می‌گیرند و preallocation، vectorization و byte compilation معمولاً سریع‌ترین بهبودها هستند.","در Parallel Computing با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های parallel، foreach/doParallel و future/furrr محاسبات را روی چند هسته یا کلاستر توزیع می‌کنند."],
        "# Parallel Computing\nx <- parallel::mclapply(1:3, function(i) i * 2, mc.cores = 1)\ncat(unlist(x), \"\\n\")",
        "2 4 6",
        "اول اندازه‌گیری کن سپس بهینه کن؛ بیشتر کدهای کند R با برداری‌سازی، حذف کپی‌های غیرضروری و preallocation سریع می‌شوند.");

    add(1532, "parallel Package", "parallel Package یکی از درس‌های دورهٔ R است. R کد را برداری و با مدیریت حافظهٔ کپی‌هنگام‌تغییر اجرا می‌کند؛ شناخت حافظه، پروفایل، کامپایل و موازی‌سازی برای برنامه‌های سریع ضروری است.",
        ["parallel Package: object.size، gc و Rprof/Rprofmem مصرف حافظه و زمان را اندازه می‌گیرند و preallocation، vectorization و byte compilation معمولاً سریع‌ترین بهبودها هستند.","در parallel Package با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های parallel، foreach/doParallel و future/furrr محاسبات را روی چند هسته یا کلاستر توزیع می‌کنند."],
        "# parallel Package\nx <- parallel::mclapply(1:3, function(i) i * 2, mc.cores = 1)\ncat(unlist(x), \"\\n\")",
        "2 4 6",
        "اول اندازه‌گیری کن سپس بهینه کن؛ بیشتر کدهای کند R با برداری‌سازی، حذف کپی‌های غیرضروری و preallocation سریع می‌شوند.");

    add(1533, "mclapply()", "mclapply() یکی از درس‌های دورهٔ R است. R کد را برداری و با مدیریت حافظهٔ کپی‌هنگام‌تغییر اجرا می‌کند؛ شناخت حافظه، پروفایل، کامپایل و موازی‌سازی برای برنامه‌های سریع ضروری است.",
        ["mclapply(): object.size، gc و Rprof/Rprofmem مصرف حافظه و زمان را اندازه می‌گیرند و preallocation، vectorization و byte compilation معمولاً سریع‌ترین بهبودها هستند.","در mclapply() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های parallel، foreach/doParallel و future/furrr محاسبات را روی چند هسته یا کلاستر توزیع می‌کنند."],
        "# mclapply()\ncat(unlist(parallel::mclapply(1:2, function(i) i + 1, mc.cores = 1)), \"\\n\")",
        "2 3",
        "اول اندازه‌گیری کن سپس بهینه کن؛ بیشتر کدهای کند R با برداری‌سازی، حذف کپی‌های غیرضروری و preallocation سریع می‌شوند.");

    add(1534, "parLapply()", "parLapply() یکی از درس‌های دورهٔ R است. R کد را برداری و با مدیریت حافظهٔ کپی‌هنگام‌تغییر اجرا می‌کند؛ شناخت حافظه، پروفایل، کامپایل و موازی‌سازی برای برنامه‌های سریع ضروری است.",
        ["parLapply(): object.size، gc و Rprof/Rprofmem مصرف حافظه و زمان را اندازه می‌گیرند و preallocation، vectorization و byte compilation معمولاً سریع‌ترین بهبودها هستند.","در parLapply() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های parallel، foreach/doParallel و future/furrr محاسبات را روی چند هسته یا کلاستر توزیع می‌کنند."],
        "# parLapply()\ncl <- parallel::makeCluster(1)\nx <- parallel::parLapply(cl, 1:3, function(i) i * 2)\nparallel::stopCluster(cl)\ncat(unlist(x), \"\\n\")",
        "2 4 6",
        "اول اندازه‌گیری کن سپس بهینه کن؛ بیشتر کدهای کند R با برداری‌سازی، حذف کپی‌های غیرضروری و preallocation سریع می‌شوند.");

    add(1535, "makeCluster()", "makeCluster() یکی از درس‌های دورهٔ R است. R کد را برداری و با مدیریت حافظهٔ کپی‌هنگام‌تغییر اجرا می‌کند؛ شناخت حافظه، پروفایل، کامپایل و موازی‌سازی برای برنامه‌های سریع ضروری است.",
        ["makeCluster(): object.size، gc و Rprof/Rprofmem مصرف حافظه و زمان را اندازه می‌گیرند و preallocation، vectorization و byte compilation معمولاً سریع‌ترین بهبودها هستند.","در makeCluster() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های parallel، foreach/doParallel و future/furrr محاسبات را روی چند هسته یا کلاستر توزیع می‌کنند."],
        "# makeCluster()\ncl <- parallel::makeCluster(1)\nx <- parallel::parLapply(cl, 1:3, function(i) i * 2)\nparallel::stopCluster(cl)\ncat(unlist(x), \"\\n\")",
        "2 4 6",
        "اول اندازه‌گیری کن سپس بهینه کن؛ بیشتر کدهای کند R با برداری‌سازی، حذف کپی‌های غیرضروری و preallocation سریع می‌شوند.");

    add(1536, "stopCluster()", "stopCluster() یکی از درس‌های دورهٔ R است. R کد را برداری و با مدیریت حافظهٔ کپی‌هنگام‌تغییر اجرا می‌کند؛ شناخت حافظه، پروفایل، کامپایل و موازی‌سازی برای برنامه‌های سریع ضروری است.",
        ["stopCluster(): object.size، gc و Rprof/Rprofmem مصرف حافظه و زمان را اندازه می‌گیرند و preallocation، vectorization و byte compilation معمولاً سریع‌ترین بهبودها هستند.","در stopCluster() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های parallel، foreach/doParallel و future/furrr محاسبات را روی چند هسته یا کلاستر توزیع می‌کنند."],
        "# stopCluster()\ncl <- parallel::makeCluster(1)\nx <- parallel::parLapply(cl, 1:3, function(i) i * 2)\nparallel::stopCluster(cl)\ncat(unlist(x), \"\\n\")",
        "2 4 6",
        "اول اندازه‌گیری کن سپس بهینه کن؛ بیشتر کدهای کند R با برداری‌سازی، حذف کپی‌های غیرضروری و preallocation سریع می‌شوند.");

    add(1537, "foreach Package", "foreach Package یکی از درس‌های دورهٔ R است. R کد را برداری و با مدیریت حافظهٔ کپی‌هنگام‌تغییر اجرا می‌کند؛ شناخت حافظه، پروفایل، کامپایل و موازی‌سازی برای برنامه‌های سریع ضروری است.",
        ["foreach Package: object.size، gc و Rprof/Rprofmem مصرف حافظه و زمان را اندازه می‌گیرند و preallocation، vectorization و byte compilation معمولاً سریع‌ترین بهبودها هستند.","در foreach Package با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های parallel، foreach/doParallel و future/furrr محاسبات را روی چند هسته یا کلاستر توزیع می‌کنند."],
        "# foreach Package\n# install.packages(\"doParallel\")\nlibrary(foreach)\nlibrary(doParallel)\ncl <- parallel::makeCluster(1); registerDoParallel(cl)\nx <- foreach(i = 1:3, .combine = c) %dopar% { i * 2 }\nparallel::stopCluster(cl)\ncat(x, \"\\n\")",
        "2 4 6",
        "اول اندازه‌گیری کن سپس بهینه کن؛ بیشتر کدهای کند R با برداری‌سازی، حذف کپی‌های غیرضروری و preallocation سریع می‌شوند.");

    add(1538, "doParallel", "doParallel یکی از درس‌های دورهٔ R است. R کد را برداری و با مدیریت حافظهٔ کپی‌هنگام‌تغییر اجرا می‌کند؛ شناخت حافظه، پروفایل، کامپایل و موازی‌سازی برای برنامه‌های سریع ضروری است.",
        ["doParallel: object.size، gc و Rprof/Rprofmem مصرف حافظه و زمان را اندازه می‌گیرند و preallocation، vectorization و byte compilation معمولاً سریع‌ترین بهبودها هستند.","در doParallel با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های parallel، foreach/doParallel و future/furrr محاسبات را روی چند هسته یا کلاستر توزیع می‌کنند."],
        "# doParallel\n# install.packages(\"doParallel\")\nlibrary(foreach)\nlibrary(doParallel)\ncl <- parallel::makeCluster(1); registerDoParallel(cl)\nx <- foreach(i = 1:3, .combine = c) %dopar% { i * 2 }\nparallel::stopCluster(cl)\ncat(x, \"\\n\")",
        "2 4 6",
        "اول اندازه‌گیری کن سپس بهینه کن؛ بیشتر کدهای کند R با برداری‌سازی، حذف کپی‌های غیرضروری و preallocation سریع می‌شوند.");

    add(1539, "Future Framework", "Future Framework یکی از درس‌های دورهٔ R است. R کد را برداری و با مدیریت حافظهٔ کپی‌هنگام‌تغییر اجرا می‌کند؛ شناخت حافظه، پروفایل، کامپایل و موازی‌سازی برای برنامه‌های سریع ضروری است.",
        ["Future Framework: object.size، gc و Rprof/Rprofmem مصرف حافظه و زمان را اندازه می‌گیرند و preallocation، vectorization و byte compilation معمولاً سریع‌ترین بهبودها هستند.","در Future Framework با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های parallel، foreach/doParallel و future/furrr محاسبات را روی چند هسته یا کلاستر توزیع می‌کنند."],
        "# Future Framework\n# install.packages(\"future\")\nlibrary(future)\nplan(sequential)\nx <- future(1 + 1)\ncat(value(x), \"\\n\")",
        "2",
        "اول اندازه‌گیری کن سپس بهینه کن؛ بیشتر کدهای کند R با برداری‌سازی، حذف کپی‌های غیرضروری و preallocation سریع می‌شوند.");

    add(1540, "future Package", "future Package یکی از درس‌های دورهٔ R است. R کد را برداری و با مدیریت حافظهٔ کپی‌هنگام‌تغییر اجرا می‌کند؛ شناخت حافظه، پروفایل، کامپایل و موازی‌سازی برای برنامه‌های سریع ضروری است.",
        ["future Package: object.size، gc و Rprof/Rprofmem مصرف حافظه و زمان را اندازه می‌گیرند و preallocation، vectorization و byte compilation معمولاً سریع‌ترین بهبودها هستند.","در future Package با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های parallel، foreach/doParallel و future/furrr محاسبات را روی چند هسته یا کلاستر توزیع می‌کنند."],
        "# future Package\n# install.packages(\"future\")\nlibrary(future)\nplan(sequential)\nx <- future(1 + 1)\ncat(value(x), \"\\n\")",
        "2",
        "اول اندازه‌گیری کن سپس بهینه کن؛ بیشتر کدهای کند R با برداری‌سازی، حذف کپی‌های غیرضروری و preallocation سریع می‌شوند.");

    add(1541, "furrr Package", "furrr Package یکی از درس‌های دورهٔ R است. R کد را برداری و با مدیریت حافظهٔ کپی‌هنگام‌تغییر اجرا می‌کند؛ شناخت حافظه، پروفایل، کامپایل و موازی‌سازی برای برنامه‌های سریع ضروری است.",
        ["furrr Package: object.size، gc و Rprof/Rprofmem مصرف حافظه و زمان را اندازه می‌گیرند و preallocation، vectorization و byte compilation معمولاً سریع‌ترین بهبودها هستند.","در furrr Package با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های parallel، foreach/doParallel و future/furrr محاسبات را روی چند هسته یا کلاستر توزیع می‌کنند."],
        "# furrr Package\n# install.packages(\"furrr\")\nlibrary(furrr)\nfuture::plan(future::sequential)\ncat(unlist(future_map(1:3, ~ .x * 2)), \"\\n\")",
        "2 4 6",
        "اول اندازه‌گیری کن سپس بهینه کن؛ بیشتر کدهای کند R با برداری‌سازی، حذف کپی‌های غیرضروری و preallocation سریع می‌شوند.");

    add(1542, "Multicore Processing", "Multicore Processing یکی از درس‌های دورهٔ R است. R کد را برداری و با مدیریت حافظهٔ کپی‌هنگام‌تغییر اجرا می‌کند؛ شناخت حافظه، پروفایل، کامپایل و موازی‌سازی برای برنامه‌های سریع ضروری است.",
        ["Multicore Processing: object.size، gc و Rprof/Rprofmem مصرف حافظه و زمان را اندازه می‌گیرند و preallocation، vectorization و byte compilation معمولاً سریع‌ترین بهبودها هستند.","در Multicore Processing با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های parallel، foreach/doParallel و future/furrr محاسبات را روی چند هسته یا کلاستر توزیع می‌کنند."],
        "# Multicore Processing\nx <- parallel::mclapply(1:3, function(i) i * 2, mc.cores = 1)\ncat(unlist(x), \"\\n\")",
        "2 4 6",
        "اول اندازه‌گیری کن سپس بهینه کن؛ بیشتر کدهای کند R با برداری‌سازی، حذف کپی‌های غیرضروری و preallocation سریع می‌شوند.");

    add(1543, "Cluster Computing", "Cluster Computing یکی از درس‌های دورهٔ R است. R کد را برداری و با مدیریت حافظهٔ کپی‌هنگام‌تغییر اجرا می‌کند؛ شناخت حافظه، پروفایل، کامپایل و موازی‌سازی برای برنامه‌های سریع ضروری است.",
        ["Cluster Computing: object.size، gc و Rprof/Rprofmem مصرف حافظه و زمان را اندازه می‌گیرند و preallocation، vectorization و byte compilation معمولاً سریع‌ترین بهبودها هستند.","در Cluster Computing با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های parallel، foreach/doParallel و future/furrr محاسبات را روی چند هسته یا کلاستر توزیع می‌کنند."],
        "# Cluster Computing\ncl <- parallel::makeCluster(1)\nx <- parallel::parLapply(cl, 1:3, function(i) i * 2)\nparallel::stopCluster(cl)\ncat(unlist(x), \"\\n\")",
        "2 4 6",
        "اول اندازه‌گیری کن سپس بهینه کن؛ بیشتر کدهای کند R با برداری‌سازی، حذف کپی‌های غیرضروری و preallocation سریع می‌شوند.");

    add(1544, "Performance Best Practices", "Performance Best Practices یکی از درس‌های دورهٔ R است. R کد را برداری و با مدیریت حافظهٔ کپی‌هنگام‌تغییر اجرا می‌کند؛ شناخت حافظه، پروفایل، کامپایل و موازی‌سازی برای برنامه‌های سریع ضروری است.",
        ["Performance Best Practices: object.size، gc و Rprof/Rprofmem مصرف حافظه و زمان را اندازه می‌گیرند و preallocation، vectorization و byte compilation معمولاً سریع‌ترین بهبودها هستند.","در Performance Best Practices با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های parallel، foreach/doParallel و future/furrr محاسبات را روی چند هسته یا کلاستر توزیع می‌کنند."],
        "# Performance Best Practices\ncat(\"measure, vectorize, preallocate and parallelize only proven bottlenecks\\n\")",
        "measure, vectorize, preallocate and parallelize only proven bottlenecks",
        "اول اندازه‌گیری کن سپس بهینه کن؛ بیشتر کدهای کند R با برداری‌سازی، حذف کپی‌های غیرضروری و preallocation سریع می‌شوند.");

})();
