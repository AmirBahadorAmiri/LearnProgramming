(function () {
    const add = rGroup("05. R Data Types");

    add(146, "R Data Types", "R Data Types یکی از درس‌های دورهٔ R است. R انواع اتمی، ساختارهای بازگشتی و انواع زبان را از هم جدا می‌کند و توابع is.* برای تشخیص نوع به کار می‌روند.",
        ["R Data Types: انواع اتمی شامل logical، integer، double، complex، character و raw هستند؛ NULL و NA و NaN حالت‌های خاص‌اند.","در R Data Types با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عبارت‌ها، فرمول‌ها، توابع و محیط‌ها اشیاء زبان و ساختارهای داده هستند و coercion نوع داده‌ها را هماهنگ می‌کند."],
        "# R Data Types\ncat(typeof(TRUE), typeof(1L), typeof(1), typeof(1 + 2i), typeof(\"a\"), typeof(as.raw(1)), \"\\n\")",
        "logical integer double complex character raw",
        "برای تشخیص نوع از typeof() و برای بررسی کلاس از class() استفاده کن؛ این دو همیشه یکسان نیستند.");

    add(147, "Atomic Types", "Atomic Types یکی از درس‌های دورهٔ R است. R انواع اتمی، ساختارهای بازگشتی و انواع زبان را از هم جدا می‌کند و توابع is.* برای تشخیص نوع به کار می‌روند.",
        ["Atomic Types: انواع اتمی شامل logical، integer، double، complex، character و raw هستند؛ NULL و NA و NaN حالت‌های خاص‌اند.","در Atomic Types با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عبارت‌ها، فرمول‌ها، توابع و محیط‌ها اشیاء زبان و ساختارهای داده هستند و coercion نوع داده‌ها را هماهنگ می‌کند."],
        "# Atomic Types\ncat(typeof(TRUE), typeof(1L), typeof(1), typeof(1 + 2i), typeof(\"a\"), typeof(as.raw(1)), \"\\n\")",
        "logical integer double complex character raw",
        "برای تشخیص نوع از typeof() و برای بررسی کلاس از class() استفاده کن؛ این دو همیشه یکسان نیستند.");

    add(148, "Logical Type", "Logical Type یکی از درس‌های دورهٔ R است. R انواع اتمی، ساختارهای بازگشتی و انواع زبان را از هم جدا می‌کند و توابع is.* برای تشخیص نوع به کار می‌روند.",
        ["Logical Type: انواع اتمی شامل logical، integer، double، complex، character و raw هستند؛ NULL و NA و NaN حالت‌های خاص‌اند.","در Logical Type با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عبارت‌ها، فرمول‌ها، توابع و محیط‌ها اشیاء زبان و ساختارهای داده هستند و coercion نوع داده‌ها را هماهنگ می‌کند."],
        "# Logical Type\ncat(typeof(TRUE), typeof(1L), typeof(1), typeof(1 + 2i), typeof(\"a\"), typeof(as.raw(1)), \"\\n\")",
        "logical integer double complex character raw",
        "برای تشخیص نوع از typeof() و برای بررسی کلاس از class() استفاده کن؛ این دو همیشه یکسان نیستند.");

    add(149, "Integer Type", "Integer Type یکی از درس‌های دورهٔ R است. R انواع اتمی، ساختارهای بازگشتی و انواع زبان را از هم جدا می‌کند و توابع is.* برای تشخیص نوع به کار می‌روند.",
        ["Integer Type: انواع اتمی شامل logical، integer، double، complex، character و raw هستند؛ NULL و NA و NaN حالت‌های خاص‌اند.","در Integer Type با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عبارت‌ها، فرمول‌ها، توابع و محیط‌ها اشیاء زبان و ساختارهای داده هستند و coercion نوع داده‌ها را هماهنگ می‌کند."],
        "# Integer Type\ncat(typeof(TRUE), typeof(1L), typeof(1), typeof(1 + 2i), typeof(\"a\"), typeof(as.raw(1)), \"\\n\")",
        "logical integer double complex character raw",
        "برای تشخیص نوع از typeof() و برای بررسی کلاس از class() استفاده کن؛ این دو همیشه یکسان نیستند.");

    add(150, "Double Type", "Double Type یکی از درس‌های دورهٔ R است. R انواع اتمی، ساختارهای بازگشتی و انواع زبان را از هم جدا می‌کند و توابع is.* برای تشخیص نوع به کار می‌روند.",
        ["Double Type: انواع اتمی شامل logical، integer، double، complex، character و raw هستند؛ NULL و NA و NaN حالت‌های خاص‌اند.","در Double Type با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عبارت‌ها، فرمول‌ها، توابع و محیط‌ها اشیاء زبان و ساختارهای داده هستند و coercion نوع داده‌ها را هماهنگ می‌کند."],
        "# Double Type\ncat(typeof(TRUE), typeof(1L), typeof(1), typeof(1 + 2i), typeof(\"a\"), typeof(as.raw(1)), \"\\n\")",
        "logical integer double complex character raw",
        "برای تشخیص نوع از typeof() و برای بررسی کلاس از class() استفاده کن؛ این دو همیشه یکسان نیستند.");

    add(151, "Numeric Type", "Numeric Type یکی از درس‌های دورهٔ R است. R انواع اتمی، ساختارهای بازگشتی و انواع زبان را از هم جدا می‌کند و توابع is.* برای تشخیص نوع به کار می‌روند.",
        ["Numeric Type: انواع اتمی شامل logical، integer، double، complex، character و raw هستند؛ NULL و NA و NaN حالت‌های خاص‌اند.","در Numeric Type با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عبارت‌ها، فرمول‌ها، توابع و محیط‌ها اشیاء زبان و ساختارهای داده هستند و coercion نوع داده‌ها را هماهنگ می‌کند."],
        "# Numeric Type\ncat(typeof(TRUE), typeof(1L), typeof(1), typeof(1 + 2i), typeof(\"a\"), typeof(as.raw(1)), \"\\n\")",
        "logical integer double complex character raw",
        "برای تشخیص نوع از typeof() و برای بررسی کلاس از class() استفاده کن؛ این دو همیشه یکسان نیستند.");

    add(152, "Complex Type", "Complex Type یکی از درس‌های دورهٔ R است. R انواع اتمی، ساختارهای بازگشتی و انواع زبان را از هم جدا می‌کند و توابع is.* برای تشخیص نوع به کار می‌روند.",
        ["Complex Type: انواع اتمی شامل logical، integer، double، complex، character و raw هستند؛ NULL و NA و NaN حالت‌های خاص‌اند.","در Complex Type با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عبارت‌ها، فرمول‌ها، توابع و محیط‌ها اشیاء زبان و ساختارهای داده هستند و coercion نوع داده‌ها را هماهنگ می‌کند."],
        "# Complex Type\ncat(typeof(TRUE), typeof(1L), typeof(1), typeof(1 + 2i), typeof(\"a\"), typeof(as.raw(1)), \"\\n\")",
        "logical integer double complex character raw",
        "برای تشخیص نوع از typeof() و برای بررسی کلاس از class() استفاده کن؛ این دو همیشه یکسان نیستند.");

    add(153, "Character Type", "Character Type یکی از درس‌های دورهٔ R است. R انواع اتمی، ساختارهای بازگشتی و انواع زبان را از هم جدا می‌کند و توابع is.* برای تشخیص نوع به کار می‌روند.",
        ["Character Type: انواع اتمی شامل logical، integer، double، complex، character و raw هستند؛ NULL و NA و NaN حالت‌های خاص‌اند.","در Character Type با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عبارت‌ها، فرمول‌ها، توابع و محیط‌ها اشیاء زبان و ساختارهای داده هستند و coercion نوع داده‌ها را هماهنگ می‌کند."],
        "# Character Type\ncat(typeof(TRUE), typeof(1L), typeof(1), typeof(1 + 2i), typeof(\"a\"), typeof(as.raw(1)), \"\\n\")",
        "logical integer double complex character raw",
        "برای تشخیص نوع از typeof() و برای بررسی کلاس از class() استفاده کن؛ این دو همیشه یکسان نیستند.");

    add(154, "Raw Type", "Raw Type یکی از درس‌های دورهٔ R است. R انواع اتمی، ساختارهای بازگشتی و انواع زبان را از هم جدا می‌کند و توابع is.* برای تشخیص نوع به کار می‌روند.",
        ["Raw Type: انواع اتمی شامل logical، integer، double، complex، character و raw هستند؛ NULL و NA و NaN حالت‌های خاص‌اند.","در Raw Type با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عبارت‌ها، فرمول‌ها، توابع و محیط‌ها اشیاء زبان و ساختارهای داده هستند و coercion نوع داده‌ها را هماهنگ می‌کند."],
        "# Raw Type\ncat(typeof(TRUE), typeof(1L), typeof(1), typeof(1 + 2i), typeof(\"a\"), typeof(as.raw(1)), \"\\n\")",
        "logical integer double complex character raw",
        "برای تشخیص نوع از typeof() و برای بررسی کلاس از class() استفاده کن؛ این دو همیشه یکسان نیستند.");

    add(155, "NULL Type", "NULL Type یکی از درس‌های دورهٔ R است. R انواع اتمی، ساختارهای بازگشتی و انواع زبان را از هم جدا می‌کند و توابع is.* برای تشخیص نوع به کار می‌روند.",
        ["NULL Type: انواع اتمی شامل logical، integer، double، complex، character و raw هستند؛ NULL و NA و NaN حالت‌های خاص‌اند.","در NULL Type با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عبارت‌ها، فرمول‌ها، توابع و محیط‌ها اشیاء زبان و ساختارهای داده هستند و coercion نوع داده‌ها را هماهنگ می‌کند."],
        "# NULL Type\nx <- c(NA, NaN, Inf, -Inf)\ncat(is.na(x), \"\\n\")\ncat(is.nan(NaN), is.finite(Inf), is.infinite(-Inf), \"\\n\")",
        "TRUE TRUE FALSE FALSE\nTRUE FALSE TRUE",
        "برای تشخیص نوع از typeof() و برای بررسی کلاس از class() استفاده کن؛ این دو همیشه یکسان نیستند.");

    add(156, "NA Values", "NA Values یکی از درس‌های دورهٔ R است. R انواع اتمی، ساختارهای بازگشتی و انواع زبان را از هم جدا می‌کند و توابع is.* برای تشخیص نوع به کار می‌روند.",
        ["NA Values: انواع اتمی شامل logical، integer، double، complex، character و raw هستند؛ NULL و NA و NaN حالت‌های خاص‌اند.","در NA Values با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عبارت‌ها، فرمول‌ها، توابع و محیط‌ها اشیاء زبان و ساختارهای داده هستند و coercion نوع داده‌ها را هماهنگ می‌کند."],
        "# NA Values\nx <- c(NA, NaN, Inf, -Inf)\ncat(is.na(x), \"\\n\")\ncat(is.nan(NaN), is.finite(Inf), is.infinite(-Inf), \"\\n\")",
        "TRUE TRUE FALSE FALSE\nTRUE FALSE TRUE",
        "برای تشخیص نوع از typeof() و برای بررسی کلاس از class() استفاده کن؛ این دو همیشه یکسان نیستند.");

    add(157, "NaN Values", "NaN Values یکی از درس‌های دورهٔ R است. R انواع اتمی، ساختارهای بازگشتی و انواع زبان را از هم جدا می‌کند و توابع is.* برای تشخیص نوع به کار می‌روند.",
        ["NaN Values: انواع اتمی شامل logical، integer، double، complex، character و raw هستند؛ NULL و NA و NaN حالت‌های خاص‌اند.","در NaN Values با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عبارت‌ها، فرمول‌ها، توابع و محیط‌ها اشیاء زبان و ساختارهای داده هستند و coercion نوع داده‌ها را هماهنگ می‌کند."],
        "# NaN Values\nx <- c(NA, NaN, Inf, -Inf)\ncat(is.na(x), \"\\n\")\ncat(is.nan(NaN), is.finite(Inf), is.infinite(-Inf), \"\\n\")",
        "TRUE TRUE FALSE FALSE\nTRUE FALSE TRUE",
        "برای تشخیص نوع از typeof() و برای بررسی کلاس از class() استفاده کن؛ این دو همیشه یکسان نیستند.");

    add(158, "Inf Values", "Inf Values یکی از درس‌های دورهٔ R است. R انواع اتمی، ساختارهای بازگشتی و انواع زبان را از هم جدا می‌کند و توابع is.* برای تشخیص نوع به کار می‌روند.",
        ["Inf Values: انواع اتمی شامل logical، integer، double، complex، character و raw هستند؛ NULL و NA و NaN حالت‌های خاص‌اند.","در Inf Values با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عبارت‌ها، فرمول‌ها، توابع و محیط‌ها اشیاء زبان و ساختارهای داده هستند و coercion نوع داده‌ها را هماهنگ می‌کند."],
        "# Inf Values\nx <- c(NA, NaN, Inf, -Inf)\ncat(is.na(x), \"\\n\")\ncat(is.nan(NaN), is.finite(Inf), is.infinite(-Inf), \"\\n\")",
        "TRUE TRUE FALSE FALSE\nTRUE FALSE TRUE",
        "برای تشخیص نوع از typeof() و برای بررسی کلاس از class() استفاده کن؛ این دو همیشه یکسان نیستند.");

    add(159, "-Inf Values", "-Inf Values یکی از درس‌های دورهٔ R است. R انواع اتمی، ساختارهای بازگشتی و انواع زبان را از هم جدا می‌کند و توابع is.* برای تشخیص نوع به کار می‌روند.",
        ["-Inf Values: انواع اتمی شامل logical، integer، double، complex، character و raw هستند؛ NULL و NA و NaN حالت‌های خاص‌اند.","در -Inf Values با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عبارت‌ها، فرمول‌ها، توابع و محیط‌ها اشیاء زبان و ساختارهای داده هستند و coercion نوع داده‌ها را هماهنگ می‌کند."],
        "# -Inf Values\nx <- c(NA, NaN, Inf, -Inf)\ncat(is.na(x), \"\\n\")\ncat(is.nan(NaN), is.finite(Inf), is.infinite(-Inf), \"\\n\")",
        "TRUE TRUE FALSE FALSE\nTRUE FALSE TRUE",
        "برای تشخیص نوع از typeof() و برای بررسی کلاس از class() استفاده کن؛ این دو همیشه یکسان نیستند.");

    add(160, "Factors", "Factors یکی از درس‌های دورهٔ R است. R انواع اتمی، ساختارهای بازگشتی و انواع زبان را از هم جدا می‌کند و توابع is.* برای تشخیص نوع به کار می‌روند.",
        ["Factors: انواع اتمی شامل logical، integer، double، complex، character و raw هستند؛ NULL و NA و NaN حالت‌های خاص‌اند.","در Factors با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عبارت‌ها، فرمول‌ها، توابع و محیط‌ها اشیاء زبان و ساختارهای داده هستند و coercion نوع داده‌ها را هماهنگ می‌کند."],
        "# Factors\nf <- factor(c(\"b\", \"a\", \"b\"))\ncat(class(f), paste(levels(f), collapse = \",\"), \"\\n\")",
        "factor a,b",
        "برای تشخیص نوع از typeof() و برای بررسی کلاس از class() استفاده کن؛ این دو همیشه یکسان نیستند.");

    add(161, "Lists", "Lists یکی از درس‌های دورهٔ R است. R انواع اتمی، ساختارهای بازگشتی و انواع زبان را از هم جدا می‌کند و توابع is.* برای تشخیص نوع به کار می‌روند.",
        ["Lists: انواع اتمی شامل logical، integer، double، complex، character و raw هستند؛ NULL و NA و NaN حالت‌های خاص‌اند.","در Lists با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عبارت‌ها، فرمول‌ها، توابع و محیط‌ها اشیاء زبان و ساختارهای داده هستند و coercion نوع داده‌ها را هماهنگ می‌کند."],
        "# Lists\nl <- list(a = 1, b = \"x\")\ncat(class(l), length(l), paste(names(l), collapse = \",\"), \"\\n\")",
        "list 2 a,b",
        "برای تشخیص نوع از typeof() و برای بررسی کلاس از class() استفاده کن؛ این دو همیشه یکسان نیستند.");

    add(162, "Expressions", "Expressions یکی از درس‌های دورهٔ R است. R انواع اتمی، ساختارهای بازگشتی و انواع زبان را از هم جدا می‌کند و توابع is.* برای تشخیص نوع به کار می‌روند.",
        ["Expressions: انواع اتمی شامل logical، integer، double، complex، character و raw هستند؛ NULL و NA و NaN حالت‌های خاص‌اند.","در Expressions با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عبارت‌ها، فرمول‌ها، توابع و محیط‌ها اشیاء زبان و ساختارهای داده هستند و coercion نوع داده‌ها را هماهنگ می‌کند."],
        "# Expressions\ne <- expression(1 + 2)\ncat(class(e), length(e), is.language(quote(x + 1)), \"\\n\")",
        "expression 1 TRUE",
        "برای تشخیص نوع از typeof() و برای بررسی کلاس از class() استفاده کن؛ این دو همیشه یکسان نیستند.");

    add(163, "Language Objects", "Language Objects یکی از درس‌های دورهٔ R است. R انواع اتمی، ساختارهای بازگشتی و انواع زبان را از هم جدا می‌کند و توابع is.* برای تشخیص نوع به کار می‌روند.",
        ["Language Objects: انواع اتمی شامل logical، integer، double، complex، character و raw هستند؛ NULL و NA و NaN حالت‌های خاص‌اند.","در Language Objects با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عبارت‌ها، فرمول‌ها، توابع و محیط‌ها اشیاء زبان و ساختارهای داده هستند و coercion نوع داده‌ها را هماهنگ می‌کند."],
        "# Language Objects\ne <- expression(1 + 2)\ncat(class(e), length(e), is.language(quote(x + 1)), \"\\n\")",
        "expression 1 TRUE",
        "برای تشخیص نوع از typeof() و برای بررسی کلاس از class() استفاده کن؛ این دو همیشه یکسان نیستند.");

    add(164, "Environments", "Environments یکی از درس‌های دورهٔ R است. R انواع اتمی، ساختارهای بازگشتی و انواع زبان را از هم جدا می‌کند و توابع is.* برای تشخیص نوع به کار می‌روند.",
        ["Environments: انواع اتمی شامل logical، integer، double، complex، character و raw هستند؛ NULL و NA و NaN حالت‌های خاص‌اند.","در Environments با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عبارت‌ها، فرمول‌ها، توابع و محیط‌ها اشیاء زبان و ساختارهای داده هستند و coercion نوع داده‌ها را هماهنگ می‌کند."],
        "# Environments\ne <- new.env()\ne$x <- 5\ncat(is.environment(e), e$x, \"\\n\")",
        "TRUE 5",
        "برای تشخیص نوع از typeof() و برای بررسی کلاس از class() استفاده کن؛ این دو همیشه یکسان نیستند.");

    add(165, "Functions", "Functions یکی از درس‌های دورهٔ R است. R انواع اتمی، ساختارهای بازگشتی و انواع زبان را از هم جدا می‌کند و توابع is.* برای تشخیص نوع به کار می‌روند.",
        ["Functions: انواع اتمی شامل logical، integer، double، complex، character و raw هستند؛ NULL و NA و NaN حالت‌های خاص‌اند.","در Functions با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عبارت‌ها، فرمول‌ها، توابع و محیط‌ها اشیاء زبان و ساختارهای داده هستند و coercion نوع داده‌ها را هماهنگ می‌کند."],
        "# Functions\nf <- function(x) x + 1\ncat(is.function(f), f(1), \"\\n\")",
        "TRUE 2",
        "برای تشخیص نوع از typeof() و برای بررسی کلاس از class() استفاده کن؛ این دو همیشه یکسان نیستند.");

    add(166, "Pairlists", "Pairlists یکی از درس‌های دورهٔ R است. R انواع اتمی، ساختارهای بازگشتی و انواع زبان را از هم جدا می‌کند و توابع is.* برای تشخیص نوع به کار می‌روند.",
        ["Pairlists: انواع اتمی شامل logical، integer، double، complex، character و raw هستند؛ NULL و NA و NaN حالت‌های خاص‌اند.","در Pairlists با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عبارت‌ها، فرمول‌ها، توابع و محیط‌ها اشیاء زبان و ساختارهای داده هستند و coercion نوع داده‌ها را هماهنگ می‌کند."],
        "# Pairlists\np <- as.pairlist(list(a = 1, b = 2))\ncat(typeof(p), length(p), \"\\n\")",
        "pairlist 2",
        "برای تشخیص نوع از typeof() و برای بررسی کلاس از class() استفاده کن؛ این دو همیشه یکسان نیستند.");

    add(167, "Symbols", "Symbols یکی از درس‌های دورهٔ R است. R انواع اتمی، ساختارهای بازگشتی و انواع زبان را از هم جدا می‌کند و توابع is.* برای تشخیص نوع به کار می‌روند.",
        ["Symbols: انواع اتمی شامل logical، integer، double، complex، character و raw هستند؛ NULL و NA و NaN حالت‌های خاص‌اند.","در Symbols با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عبارت‌ها، فرمول‌ها، توابع و محیط‌ها اشیاء زبان و ساختارهای داده هستند و coercion نوع داده‌ها را هماهنگ می‌کند."],
        "# Symbols\ne <- expression(1 + 2)\ncat(class(e), length(e), is.language(quote(x + 1)), \"\\n\")",
        "expression 1 TRUE",
        "برای تشخیص نوع از typeof() و برای بررسی کلاس از class() استفاده کن؛ این دو همیشه یکسان نیستند.");

    add(168, "Calls", "Calls یکی از درس‌های دورهٔ R است. R انواع اتمی، ساختارهای بازگشتی و انواع زبان را از هم جدا می‌کند و توابع is.* برای تشخیص نوع به کار می‌روند.",
        ["Calls: انواع اتمی شامل logical، integer، double، complex، character و raw هستند؛ NULL و NA و NaN حالت‌های خاص‌اند.","در Calls با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عبارت‌ها، فرمول‌ها، توابع و محیط‌ها اشیاء زبان و ساختارهای داده هستند و coercion نوع داده‌ها را هماهنگ می‌کند."],
        "# Calls\ne <- expression(1 + 2)\ncat(class(e), length(e), is.language(quote(x + 1)), \"\\n\")",
        "expression 1 TRUE",
        "برای تشخیص نوع از typeof() و برای بررسی کلاس از class() استفاده کن؛ این دو همیشه یکسان نیستند.");

    add(169, "Formulas", "Formulas یکی از درس‌های دورهٔ R است. R انواع اتمی، ساختارهای بازگشتی و انواع زبان را از هم جدا می‌کند و توابع is.* برای تشخیص نوع به کار می‌روند.",
        ["Formulas: انواع اتمی شامل logical، integer، double، complex، character و raw هستند؛ NULL و NA و NaN حالت‌های خاص‌اند.","در Formulas با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عبارت‌ها، فرمول‌ها، توابع و محیط‌ها اشیاء زبان و ساختارهای داده هستند و coercion نوع داده‌ها را هماهنگ می‌کند."],
        "# Formulas\nf <- y ~ x + z\ncat(class(f), length(f), \"\\n\")",
        "formula 3",
        "برای تشخیص نوع از typeof() و برای بررسی کلاس از class() استفاده کن؛ این دو همیشه یکسان نیستند.");

    add(170, "Data Types vs Classes", "Data Types vs Classes یکی از درس‌های دورهٔ R است. R انواع اتمی، ساختارهای بازگشتی و انواع زبان را از هم جدا می‌کند و توابع is.* برای تشخیص نوع به کار می‌روند.",
        ["Data Types vs Classes: انواع اتمی شامل logical، integer، double، complex، character و raw هستند؛ NULL و NA و NaN حالت‌های خاص‌اند.","در Data Types vs Classes با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عبارت‌ها، فرمول‌ها، توابع و محیط‌ها اشیاء زبان و ساختارهای داده هستند و coercion نوع داده‌ها را هماهنگ می‌کند."],
        "# Data Types vs Classes\ncat(typeof(1L), class(1L), \"\\n\")\ncat(typeof(factor(\"a\")), class(factor(\"a\")), \"\\n\")",
        "integer integer\ninteger factor",
        "برای تشخیص نوع از typeof() و برای بررسی کلاس از class() استفاده کن؛ این دو همیشه یکسان نیستند.");

    add(171, "Implicit Type Coercion", "Implicit Type Coercion یکی از درس‌های دورهٔ R است. R انواع اتمی، ساختارهای بازگشتی و انواع زبان را از هم جدا می‌کند و توابع is.* برای تشخیص نوع به کار می‌روند.",
        ["Implicit Type Coercion: انواع اتمی شامل logical، integer، double، complex، character و raw هستند؛ NULL و NA و NaN حالت‌های خاص‌اند.","در Implicit Type Coercion با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عبارت‌ها، فرمول‌ها، توابع و محیط‌ها اشیاء زبان و ساختارهای داده هستند و coercion نوع داده‌ها را هماهنگ می‌کند."],
        "# Implicit Type Coercion\ncat(class(c(1L, 2.5)), class(c(1, \"a\")), \"\\n\")\ncat(typeof(1L + 1), \"\\n\")",
        "numeric character\ndouble",
        "برای تشخیص نوع از typeof() و برای بررسی کلاس از class() استفاده کن؛ این دو همیشه یکسان نیستند.");

    add(172, "Explicit Type Conversion", "Explicit Type Conversion یکی از درس‌های دورهٔ R است. R انواع اتمی، ساختارهای بازگشتی و انواع زبان را از هم جدا می‌کند و توابع is.* برای تشخیص نوع به کار می‌روند.",
        ["Explicit Type Conversion: انواع اتمی شامل logical، integer، double، complex، character و raw هستند؛ NULL و NA و NaN حالت‌های خاص‌اند.","در Explicit Type Conversion با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عبارت‌ها، فرمول‌ها، توابع و محیط‌ها اشیاء زبان و ساختارهای داده هستند و coercion نوع داده‌ها را هماهنگ می‌کند."],
        "# Explicit Type Conversion\ncat(class(c(1L, 2.5)), class(c(1, \"a\")), \"\\n\")\ncat(typeof(1L + 1), \"\\n\")",
        "numeric character\ndouble",
        "برای تشخیص نوع از typeof() و برای بررسی کلاس از class() استفاده کن؛ این دو همیشه یکسان نیستند.");

    add(173, "Type Promotion", "Type Promotion یکی از درس‌های دورهٔ R است. R انواع اتمی، ساختارهای بازگشتی و انواع زبان را از هم جدا می‌کند و توابع is.* برای تشخیص نوع به کار می‌روند.",
        ["Type Promotion: انواع اتمی شامل logical، integer، double، complex، character و raw هستند؛ NULL و NA و NaN حالت‌های خاص‌اند.","در Type Promotion با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عبارت‌ها، فرمول‌ها، توابع و محیط‌ها اشیاء زبان و ساختارهای داده هستند و coercion نوع داده‌ها را هماهنگ می‌کند."],
        "# Type Promotion\ncat(class(c(1L, 2.5)), class(c(1, \"a\")), \"\\n\")\ncat(typeof(1L + 1), \"\\n\")",
        "numeric character\ndouble",
        "برای تشخیص نوع از typeof() و برای بررسی کلاس از class() استفاده کن؛ این دو همیشه یکسان نیستند.");

    add(174, "Type Compatibility", "Type Compatibility یکی از درس‌های دورهٔ R است. R انواع اتمی، ساختارهای بازگشتی و انواع زبان را از هم جدا می‌کند و توابع is.* برای تشخیص نوع به کار می‌روند.",
        ["Type Compatibility: انواع اتمی شامل logical، integer، double، complex، character و raw هستند؛ NULL و NA و NaN حالت‌های خاص‌اند.","در Type Compatibility با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عبارت‌ها، فرمول‌ها، توابع و محیط‌ها اشیاء زبان و ساختارهای داده هستند و coercion نوع داده‌ها را هماهنگ می‌کند."],
        "# Type Compatibility\ncat(class(c(1L, 2.5)), class(c(1, \"a\")), \"\\n\")\ncat(typeof(1L + 1), \"\\n\")",
        "numeric character\ndouble",
        "برای تشخیص نوع از typeof() و برای بررسی کلاس از class() استفاده کن؛ این دو همیشه یکسان نیستند.");

    add(175, "is.logical()", "is.logical() یکی از درس‌های دورهٔ R است. R انواع اتمی، ساختارهای بازگشتی و انواع زبان را از هم جدا می‌کند و توابع is.* برای تشخیص نوع به کار می‌روند.",
        ["is.logical(): انواع اتمی شامل logical، integer، double، complex، character و raw هستند؛ NULL و NA و NaN حالت‌های خاص‌اند.","در is.logical() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عبارت‌ها، فرمول‌ها، توابع و محیط‌ها اشیاء زبان و ساختارهای داده هستند و coercion نوع داده‌ها را هماهنگ می‌کند."],
        "# is.logical()\ncat(is.logical(TRUE), is.integer(1L), is.double(1), is.numeric(1L), \"\\n\")\ncat(is.complex(1i), is.character(\"a\"), is.raw(as.raw(1)), is.null(NULL), \"\\n\")",
        "TRUE TRUE TRUE TRUE\nTRUE TRUE TRUE TRUE",
        "برای تشخیص نوع از typeof() و برای بررسی کلاس از class() استفاده کن؛ این دو همیشه یکسان نیستند.");

    add(176, "is.integer()", "is.integer() یکی از درس‌های دورهٔ R است. R انواع اتمی، ساختارهای بازگشتی و انواع زبان را از هم جدا می‌کند و توابع is.* برای تشخیص نوع به کار می‌روند.",
        ["is.integer(): انواع اتمی شامل logical، integer، double، complex، character و raw هستند؛ NULL و NA و NaN حالت‌های خاص‌اند.","در is.integer() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عبارت‌ها، فرمول‌ها، توابع و محیط‌ها اشیاء زبان و ساختارهای داده هستند و coercion نوع داده‌ها را هماهنگ می‌کند."],
        "# is.integer()\ncat(is.logical(TRUE), is.integer(1L), is.double(1), is.numeric(1L), \"\\n\")\ncat(is.complex(1i), is.character(\"a\"), is.raw(as.raw(1)), is.null(NULL), \"\\n\")",
        "TRUE TRUE TRUE TRUE\nTRUE TRUE TRUE TRUE",
        "برای تشخیص نوع از typeof() و برای بررسی کلاس از class() استفاده کن؛ این دو همیشه یکسان نیستند.");

    add(177, "is.double()", "is.double() یکی از درس‌های دورهٔ R است. R انواع اتمی، ساختارهای بازگشتی و انواع زبان را از هم جدا می‌کند و توابع is.* برای تشخیص نوع به کار می‌روند.",
        ["is.double(): انواع اتمی شامل logical، integer، double، complex، character و raw هستند؛ NULL و NA و NaN حالت‌های خاص‌اند.","در is.double() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عبارت‌ها، فرمول‌ها، توابع و محیط‌ها اشیاء زبان و ساختارهای داده هستند و coercion نوع داده‌ها را هماهنگ می‌کند."],
        "# is.double()\ncat(is.logical(TRUE), is.integer(1L), is.double(1), is.numeric(1L), \"\\n\")\ncat(is.complex(1i), is.character(\"a\"), is.raw(as.raw(1)), is.null(NULL), \"\\n\")",
        "TRUE TRUE TRUE TRUE\nTRUE TRUE TRUE TRUE",
        "برای تشخیص نوع از typeof() و برای بررسی کلاس از class() استفاده کن؛ این دو همیشه یکسان نیستند.");

    add(178, "is.numeric()", "is.numeric() یکی از درس‌های دورهٔ R است. R انواع اتمی، ساختارهای بازگشتی و انواع زبان را از هم جدا می‌کند و توابع is.* برای تشخیص نوع به کار می‌روند.",
        ["is.numeric(): انواع اتمی شامل logical، integer، double، complex، character و raw هستند؛ NULL و NA و NaN حالت‌های خاص‌اند.","در is.numeric() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عبارت‌ها، فرمول‌ها، توابع و محیط‌ها اشیاء زبان و ساختارهای داده هستند و coercion نوع داده‌ها را هماهنگ می‌کند."],
        "# is.numeric()\ncat(is.logical(TRUE), is.integer(1L), is.double(1), is.numeric(1L), \"\\n\")\ncat(is.complex(1i), is.character(\"a\"), is.raw(as.raw(1)), is.null(NULL), \"\\n\")",
        "TRUE TRUE TRUE TRUE\nTRUE TRUE TRUE TRUE",
        "برای تشخیص نوع از typeof() و برای بررسی کلاس از class() استفاده کن؛ این دو همیشه یکسان نیستند.");

    add(179, "is.complex()", "is.complex() یکی از درس‌های دورهٔ R است. R انواع اتمی، ساختارهای بازگشتی و انواع زبان را از هم جدا می‌کند و توابع is.* برای تشخیص نوع به کار می‌روند.",
        ["is.complex(): انواع اتمی شامل logical، integer، double، complex، character و raw هستند؛ NULL و NA و NaN حالت‌های خاص‌اند.","در is.complex() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عبارت‌ها، فرمول‌ها، توابع و محیط‌ها اشیاء زبان و ساختارهای داده هستند و coercion نوع داده‌ها را هماهنگ می‌کند."],
        "# is.complex()\ncat(is.logical(TRUE), is.integer(1L), is.double(1), is.numeric(1L), \"\\n\")\ncat(is.complex(1i), is.character(\"a\"), is.raw(as.raw(1)), is.null(NULL), \"\\n\")",
        "TRUE TRUE TRUE TRUE\nTRUE TRUE TRUE TRUE",
        "برای تشخیص نوع از typeof() و برای بررسی کلاس از class() استفاده کن؛ این دو همیشه یکسان نیستند.");

    add(180, "is.character()", "is.character() یکی از درس‌های دورهٔ R است. R انواع اتمی، ساختارهای بازگشتی و انواع زبان را از هم جدا می‌کند و توابع is.* برای تشخیص نوع به کار می‌روند.",
        ["is.character(): انواع اتمی شامل logical، integer، double، complex، character و raw هستند؛ NULL و NA و NaN حالت‌های خاص‌اند.","در is.character() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عبارت‌ها، فرمول‌ها، توابع و محیط‌ها اشیاء زبان و ساختارهای داده هستند و coercion نوع داده‌ها را هماهنگ می‌کند."],
        "# is.character()\ncat(is.logical(TRUE), is.integer(1L), is.double(1), is.numeric(1L), \"\\n\")\ncat(is.complex(1i), is.character(\"a\"), is.raw(as.raw(1)), is.null(NULL), \"\\n\")",
        "TRUE TRUE TRUE TRUE\nTRUE TRUE TRUE TRUE",
        "برای تشخیص نوع از typeof() و برای بررسی کلاس از class() استفاده کن؛ این دو همیشه یکسان نیستند.");

    add(181, "is.raw()", "is.raw() یکی از درس‌های دورهٔ R است. R انواع اتمی، ساختارهای بازگشتی و انواع زبان را از هم جدا می‌کند و توابع is.* برای تشخیص نوع به کار می‌روند.",
        ["is.raw(): انواع اتمی شامل logical، integer، double، complex، character و raw هستند؛ NULL و NA و NaN حالت‌های خاص‌اند.","در is.raw() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عبارت‌ها، فرمول‌ها، توابع و محیط‌ها اشیاء زبان و ساختارهای داده هستند و coercion نوع داده‌ها را هماهنگ می‌کند."],
        "# is.raw()\ncat(is.logical(TRUE), is.integer(1L), is.double(1), is.numeric(1L), \"\\n\")\ncat(is.complex(1i), is.character(\"a\"), is.raw(as.raw(1)), is.null(NULL), \"\\n\")",
        "TRUE TRUE TRUE TRUE\nTRUE TRUE TRUE TRUE",
        "برای تشخیص نوع از typeof() و برای بررسی کلاس از class() استفاده کن؛ این دو همیشه یکسان نیستند.");

    add(182, "is.null()", "is.null() یکی از درس‌های دورهٔ R است. R انواع اتمی، ساختارهای بازگشتی و انواع زبان را از هم جدا می‌کند و توابع is.* برای تشخیص نوع به کار می‌روند.",
        ["is.null(): انواع اتمی شامل logical، integer، double، complex، character و raw هستند؛ NULL و NA و NaN حالت‌های خاص‌اند.","در is.null() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عبارت‌ها، فرمول‌ها، توابع و محیط‌ها اشیاء زبان و ساختارهای داده هستند و coercion نوع داده‌ها را هماهنگ می‌کند."],
        "# is.null()\ncat(is.logical(TRUE), is.integer(1L), is.double(1), is.numeric(1L), \"\\n\")\ncat(is.complex(1i), is.character(\"a\"), is.raw(as.raw(1)), is.null(NULL), \"\\n\")",
        "TRUE TRUE TRUE TRUE\nTRUE TRUE TRUE TRUE",
        "برای تشخیص نوع از typeof() و برای بررسی کلاس از class() استفاده کن؛ این دو همیشه یکسان نیستند.");

    add(183, "is.na()", "is.na() یکی از درس‌های دورهٔ R است. R انواع اتمی، ساختارهای بازگشتی و انواع زبان را از هم جدا می‌کند و توابع is.* برای تشخیص نوع به کار می‌روند.",
        ["is.na(): انواع اتمی شامل logical، integer، double، complex، character و raw هستند؛ NULL و NA و NaN حالت‌های خاص‌اند.","در is.na() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عبارت‌ها، فرمول‌ها، توابع و محیط‌ها اشیاء زبان و ساختارهای داده هستند و coercion نوع داده‌ها را هماهنگ می‌کند."],
        "# is.na()\ncat(is.na(NA), is.nan(NaN), is.finite(1), is.infinite(Inf), \"\\n\")",
        "TRUE TRUE TRUE TRUE",
        "برای تشخیص نوع از typeof() و برای بررسی کلاس از class() استفاده کن؛ این دو همیشه یکسان نیستند.");

    add(184, "is.nan()", "is.nan() یکی از درس‌های دورهٔ R است. R انواع اتمی، ساختارهای بازگشتی و انواع زبان را از هم جدا می‌کند و توابع is.* برای تشخیص نوع به کار می‌روند.",
        ["is.nan(): انواع اتمی شامل logical، integer، double، complex، character و raw هستند؛ NULL و NA و NaN حالت‌های خاص‌اند.","در is.nan() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عبارت‌ها، فرمول‌ها، توابع و محیط‌ها اشیاء زبان و ساختارهای داده هستند و coercion نوع داده‌ها را هماهنگ می‌کند."],
        "# is.nan()\ncat(is.na(NA), is.nan(NaN), is.finite(1), is.infinite(Inf), \"\\n\")",
        "TRUE TRUE TRUE TRUE",
        "برای تشخیص نوع از typeof() و برای بررسی کلاس از class() استفاده کن؛ این دو همیشه یکسان نیستند.");

    add(185, "is.finite()", "is.finite() یکی از درس‌های دورهٔ R است. R انواع اتمی، ساختارهای بازگشتی و انواع زبان را از هم جدا می‌کند و توابع is.* برای تشخیص نوع به کار می‌روند.",
        ["is.finite(): انواع اتمی شامل logical، integer، double، complex، character و raw هستند؛ NULL و NA و NaN حالت‌های خاص‌اند.","در is.finite() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عبارت‌ها، فرمول‌ها، توابع و محیط‌ها اشیاء زبان و ساختارهای داده هستند و coercion نوع داده‌ها را هماهنگ می‌کند."],
        "# is.finite()\ncat(is.na(NA), is.nan(NaN), is.finite(1), is.infinite(Inf), \"\\n\")",
        "TRUE TRUE TRUE TRUE",
        "برای تشخیص نوع از typeof() و برای بررسی کلاس از class() استفاده کن؛ این دو همیشه یکسان نیستند.");

    add(186, "is.infinite()", "is.infinite() یکی از درس‌های دورهٔ R است. R انواع اتمی، ساختارهای بازگشتی و انواع زبان را از هم جدا می‌کند و توابع is.* برای تشخیص نوع به کار می‌روند.",
        ["is.infinite(): انواع اتمی شامل logical، integer، double، complex، character و raw هستند؛ NULL و NA و NaN حالت‌های خاص‌اند.","در is.infinite() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عبارت‌ها، فرمول‌ها، توابع و محیط‌ها اشیاء زبان و ساختارهای داده هستند و coercion نوع داده‌ها را هماهنگ می‌کند."],
        "# is.infinite()\ncat(is.na(NA), is.nan(NaN), is.finite(1), is.infinite(Inf), \"\\n\")",
        "TRUE TRUE TRUE TRUE",
        "برای تشخیص نوع از typeof() و برای بررسی کلاس از class() استفاده کن؛ این دو همیشه یکسان نیستند.");

    add(187, "is.atomic()", "is.atomic() یکی از درس‌های دورهٔ R است. R انواع اتمی، ساختارهای بازگشتی و انواع زبان را از هم جدا می‌کند و توابع is.* برای تشخیص نوع به کار می‌روند.",
        ["is.atomic(): انواع اتمی شامل logical، integer، double، complex، character و raw هستند؛ NULL و NA و NaN حالت‌های خاص‌اند.","در is.atomic() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عبارت‌ها، فرمول‌ها، توابع و محیط‌ها اشیاء زبان و ساختارهای داده هستند و coercion نوع داده‌ها را هماهنگ می‌کند."],
        "# is.atomic()\ncat(is.atomic(1), is.object(factor(\"a\")), is.vector(1:3), \"\\n\")",
        "TRUE TRUE TRUE",
        "برای تشخیص نوع از typeof() و برای بررسی کلاس از class() استفاده کن؛ این دو همیشه یکسان نیستند.");

    add(188, "is.object()", "is.object() یکی از درس‌های دورهٔ R است. R انواع اتمی، ساختارهای بازگشتی و انواع زبان را از هم جدا می‌کند و توابع is.* برای تشخیص نوع به کار می‌روند.",
        ["is.object(): انواع اتمی شامل logical، integer، double، complex، character و raw هستند؛ NULL و NA و NaN حالت‌های خاص‌اند.","در is.object() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عبارت‌ها، فرمول‌ها، توابع و محیط‌ها اشیاء زبان و ساختارهای داده هستند و coercion نوع داده‌ها را هماهنگ می‌کند."],
        "# is.object()\ncat(is.atomic(1), is.object(factor(\"a\")), is.vector(1:3), \"\\n\")",
        "TRUE TRUE TRUE",
        "برای تشخیص نوع از typeof() و برای بررسی کلاس از class() استفاده کن؛ این دو همیشه یکسان نیستند.");

    add(189, "is.vector()", "is.vector() یکی از درس‌های دورهٔ R است. R انواع اتمی، ساختارهای بازگشتی و انواع زبان را از هم جدا می‌کند و توابع is.* برای تشخیص نوع به کار می‌روند.",
        ["is.vector(): انواع اتمی شامل logical، integer، double، complex، character و raw هستند؛ NULL و NA و NaN حالت‌های خاص‌اند.","در is.vector() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عبارت‌ها، فرمول‌ها، توابع و محیط‌ها اشیاء زبان و ساختارهای داده هستند و coercion نوع داده‌ها را هماهنگ می‌کند."],
        "# is.vector()\ncat(is.atomic(1), is.object(factor(\"a\")), is.vector(1:3), \"\\n\")",
        "TRUE TRUE TRUE",
        "برای تشخیص نوع از typeof() و برای بررسی کلاس از class() استفاده کن؛ این دو همیشه یکسان نیستند.");

    add(190, "is.list()", "is.list() یکی از درس‌های دورهٔ R است. R انواع اتمی، ساختارهای بازگشتی و انواع زبان را از هم جدا می‌کند و توابع is.* برای تشخیص نوع به کار می‌روند.",
        ["is.list(): انواع اتمی شامل logical، integer، double، complex، character و raw هستند؛ NULL و NA و NaN حالت‌های خاص‌اند.","در is.list() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عبارت‌ها، فرمول‌ها، توابع و محیط‌ها اشیاء زبان و ساختارهای داده هستند و coercion نوع داده‌ها را هماهنگ می‌کند."],
        "# is.list()\ncat(is.list(list()), is.factor(factor(\"a\")), is.data.frame(data.frame(a = 1)), \"\\n\")",
        "TRUE TRUE TRUE",
        "برای تشخیص نوع از typeof() و برای بررسی کلاس از class() استفاده کن؛ این دو همیشه یکسان نیستند.");

    add(191, "is.factor()", "is.factor() یکی از درس‌های دورهٔ R است. R انواع اتمی، ساختارهای بازگشتی و انواع زبان را از هم جدا می‌کند و توابع is.* برای تشخیص نوع به کار می‌روند.",
        ["is.factor(): انواع اتمی شامل logical، integer، double، complex، character و raw هستند؛ NULL و NA و NaN حالت‌های خاص‌اند.","در is.factor() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عبارت‌ها، فرمول‌ها، توابع و محیط‌ها اشیاء زبان و ساختارهای داده هستند و coercion نوع داده‌ها را هماهنگ می‌کند."],
        "# is.factor()\ncat(is.list(list()), is.factor(factor(\"a\")), is.data.frame(data.frame(a = 1)), \"\\n\")",
        "TRUE TRUE TRUE",
        "برای تشخیص نوع از typeof() و برای بررسی کلاس از class() استفاده کن؛ این دو همیشه یکسان نیستند.");

    add(192, "is.data.frame()", "is.data.frame() یکی از درس‌های دورهٔ R است. R انواع اتمی، ساختارهای بازگشتی و انواع زبان را از هم جدا می‌کند و توابع is.* برای تشخیص نوع به کار می‌روند.",
        ["is.data.frame(): انواع اتمی شامل logical، integer، double، complex، character و raw هستند؛ NULL و NA و NaN حالت‌های خاص‌اند.","در is.data.frame() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عبارت‌ها، فرمول‌ها، توابع و محیط‌ها اشیاء زبان و ساختارهای داده هستند و coercion نوع داده‌ها را هماهنگ می‌کند."],
        "# is.data.frame()\ncat(is.list(list()), is.factor(factor(\"a\")), is.data.frame(data.frame(a = 1)), \"\\n\")",
        "TRUE TRUE TRUE",
        "برای تشخیص نوع از typeof() و برای بررسی کلاس از class() استفاده کن؛ این دو همیشه یکسان نیستند.");

})();
