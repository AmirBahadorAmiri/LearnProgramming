(function () {
    const add = rGroup("33. R Environments and Metaprogramming");

    add(1407, "R Environments", "R Environments یکی از درس‌های دورهٔ R است. محیط‌ها (environments) جدول‌های نام‌به‌مقدار هستند که قواعد دامنهٔ دید R را می‌سازند و ابزارهای metaprogramming کد را به‌عنوان داده دستکاری می‌کنند.",
        ["R Environments: new.env() محیط تازه می‌سازد؛ parent.env() زنجیرهٔ والد را نشان می‌دهد و get/assign/exists/ls و قفل‌کردن bindingها دسترسی را کنترل می‌کنند.","در R Environments با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","quote/substitute/expression کد را بدون ارزیابی نگه می‌دارند و eval/parse/deparse/do.call آن را ارزیابی یا بازسازی می‌کنند؛ rlang tidy evaluation را برای dplyr فراهم می‌کند."],
        "# R Environments\ne <- new.env()\ne$x <- 1\ne$y <- 2\ncat(is.environment(e), length(ls(e)), \"\\n\")",
        "TRUE 2",
        "metaprogramming قدرت زیاد اما پیچیدگی نگهداری هم دارد؛ فقط وقتی API یا DSL واقعاً به آن نیاز دارد از NSE و ارزیابی غیراستاندارد استفاده کن.");

    add(1408, "Environment Objects", "Environment Objects یکی از درس‌های دورهٔ R است. محیط‌ها (environments) جدول‌های نام‌به‌مقدار هستند که قواعد دامنهٔ دید R را می‌سازند و ابزارهای metaprogramming کد را به‌عنوان داده دستکاری می‌کنند.",
        ["Environment Objects: new.env() محیط تازه می‌سازد؛ parent.env() زنجیرهٔ والد را نشان می‌دهد و get/assign/exists/ls و قفل‌کردن bindingها دسترسی را کنترل می‌کنند.","در Environment Objects با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","quote/substitute/expression کد را بدون ارزیابی نگه می‌دارند و eval/parse/deparse/do.call آن را ارزیابی یا بازسازی می‌کنند؛ rlang tidy evaluation را برای dplyr فراهم می‌کند."],
        "# Environment Objects\ne <- new.env()\ne$x <- 1\ne$y <- 2\ncat(is.environment(e), length(ls(e)), \"\\n\")",
        "TRUE 2",
        "metaprogramming قدرت زیاد اما پیچیدگی نگهداری هم دارد؛ فقط وقتی API یا DSL واقعاً به آن نیاز دارد از NSE و ارزیابی غیراستاندارد استفاده کن.");

    add(1409, "Global Environment", "Global Environment یکی از درس‌های دورهٔ R است. محیط‌ها (environments) جدول‌های نام‌به‌مقدار هستند که قواعد دامنهٔ دید R را می‌سازند و ابزارهای metaprogramming کد را به‌عنوان داده دستکاری می‌کنند.",
        ["Global Environment: new.env() محیط تازه می‌سازد؛ parent.env() زنجیرهٔ والد را نشان می‌دهد و get/assign/exists/ls و قفل‌کردن bindingها دسترسی را کنترل می‌کنند.","در Global Environment با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","quote/substitute/expression کد را بدون ارزیابی نگه می‌دارند و eval/parse/deparse/do.call آن را ارزیابی یا بازسازی می‌کنند؛ rlang tidy evaluation را برای dplyr فراهم می‌کند."],
        "# Global Environment\ncat(environmentName(globalenv()), environmentName(baseenv()), identical(emptyenv(), emptyenv()), \"\\n\")",
        "R_GlobalEnv base TRUE",
        "metaprogramming قدرت زیاد اما پیچیدگی نگهداری هم دارد؛ فقط وقتی API یا DSL واقعاً به آن نیاز دارد از NSE و ارزیابی غیراستاندارد استفاده کن.");

    add(1410, "Base Environment", "Base Environment یکی از درس‌های دورهٔ R است. محیط‌ها (environments) جدول‌های نام‌به‌مقدار هستند که قواعد دامنهٔ دید R را می‌سازند و ابزارهای metaprogramming کد را به‌عنوان داده دستکاری می‌کنند.",
        ["Base Environment: new.env() محیط تازه می‌سازد؛ parent.env() زنجیرهٔ والد را نشان می‌دهد و get/assign/exists/ls و قفل‌کردن bindingها دسترسی را کنترل می‌کنند.","در Base Environment با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","quote/substitute/expression کد را بدون ارزیابی نگه می‌دارند و eval/parse/deparse/do.call آن را ارزیابی یا بازسازی می‌کنند؛ rlang tidy evaluation را برای dplyr فراهم می‌کند."],
        "# Base Environment\ncat(environmentName(globalenv()), environmentName(baseenv()), identical(emptyenv(), emptyenv()), \"\\n\")",
        "R_GlobalEnv base TRUE",
        "metaprogramming قدرت زیاد اما پیچیدگی نگهداری هم دارد؛ فقط وقتی API یا DSL واقعاً به آن نیاز دارد از NSE و ارزیابی غیراستاندارد استفاده کن.");

    add(1411, "Empty Environment", "Empty Environment یکی از درس‌های دورهٔ R است. محیط‌ها (environments) جدول‌های نام‌به‌مقدار هستند که قواعد دامنهٔ دید R را می‌سازند و ابزارهای metaprogramming کد را به‌عنوان داده دستکاری می‌کنند.",
        ["Empty Environment: new.env() محیط تازه می‌سازد؛ parent.env() زنجیرهٔ والد را نشان می‌دهد و get/assign/exists/ls و قفل‌کردن bindingها دسترسی را کنترل می‌کنند.","در Empty Environment با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","quote/substitute/expression کد را بدون ارزیابی نگه می‌دارند و eval/parse/deparse/do.call آن را ارزیابی یا بازسازی می‌کنند؛ rlang tidy evaluation را برای dplyr فراهم می‌کند."],
        "# Empty Environment\ncat(environmentName(globalenv()), environmentName(baseenv()), identical(emptyenv(), emptyenv()), \"\\n\")",
        "R_GlobalEnv base TRUE",
        "metaprogramming قدرت زیاد اما پیچیدگی نگهداری هم دارد؛ فقط وقتی API یا DSL واقعاً به آن نیاز دارد از NSE و ارزیابی غیراستاندارد استفاده کن.");

    add(1412, "Parent Environments", "Parent Environments یکی از درس‌های دورهٔ R است. محیط‌ها (environments) جدول‌های نام‌به‌مقدار هستند که قواعد دامنهٔ دید R را می‌سازند و ابزارهای metaprogramming کد را به‌عنوان داده دستکاری می‌کنند.",
        ["Parent Environments: new.env() محیط تازه می‌سازد؛ parent.env() زنجیرهٔ والد را نشان می‌دهد و get/assign/exists/ls و قفل‌کردن bindingها دسترسی را کنترل می‌کنند.","در Parent Environments با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","quote/substitute/expression کد را بدون ارزیابی نگه می‌دارند و eval/parse/deparse/do.call آن را ارزیابی یا بازسازی می‌کنند؛ rlang tidy evaluation را برای dplyr فراهم می‌کند."],
        "# Parent Environments\ne <- new.env(parent = baseenv())\ncat(identical(parent.env(e), baseenv()), \"\\n\")",
        "TRUE",
        "metaprogramming قدرت زیاد اما پیچیدگی نگهداری هم دارد؛ فقط وقتی API یا DSL واقعاً به آن نیاز دارد از NSE و ارزیابی غیراستاندارد استفاده کن.");

    add(1413, "Environment Chains", "Environment Chains یکی از درس‌های دورهٔ R است. محیط‌ها (environments) جدول‌های نام‌به‌مقدار هستند که قواعد دامنهٔ دید R را می‌سازند و ابزارهای metaprogramming کد را به‌عنوان داده دستکاری می‌کنند.",
        ["Environment Chains: new.env() محیط تازه می‌سازد؛ parent.env() زنجیرهٔ والد را نشان می‌دهد و get/assign/exists/ls و قفل‌کردن bindingها دسترسی را کنترل می‌کنند.","در Environment Chains با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","quote/substitute/expression کد را بدون ارزیابی نگه می‌دارند و eval/parse/deparse/do.call آن را ارزیابی یا بازسازی می‌کنند؛ rlang tidy evaluation را برای dplyr فراهم می‌کند."],
        "# Environment Chains\ne <- new.env(parent = baseenv())\ncat(identical(parent.env(e), baseenv()), \"\\n\")",
        "TRUE",
        "metaprogramming قدرت زیاد اما پیچیدگی نگهداری هم دارد؛ فقط وقتی API یا DSL واقعاً به آن نیاز دارد از NSE و ارزیابی غیراستاندارد استفاده کن.");

    add(1414, "Environment Creation", "Environment Creation یکی از درس‌های دورهٔ R است. محیط‌ها (environments) جدول‌های نام‌به‌مقدار هستند که قواعد دامنهٔ دید R را می‌سازند و ابزارهای metaprogramming کد را به‌عنوان داده دستکاری می‌کنند.",
        ["Environment Creation: new.env() محیط تازه می‌سازد؛ parent.env() زنجیرهٔ والد را نشان می‌دهد و get/assign/exists/ls و قفل‌کردن bindingها دسترسی را کنترل می‌کنند.","در Environment Creation با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","quote/substitute/expression کد را بدون ارزیابی نگه می‌دارند و eval/parse/deparse/do.call آن را ارزیابی یا بازسازی می‌کنند؛ rlang tidy evaluation را برای dplyr فراهم می‌کند."],
        "# Environment Creation\ne <- new.env()\ne$x <- 1\ne$y <- 2\ncat(is.environment(e), length(ls(e)), \"\\n\")",
        "TRUE 2",
        "metaprogramming قدرت زیاد اما پیچیدگی نگهداری هم دارد؛ فقط وقتی API یا DSL واقعاً به آن نیاز دارد از NSE و ارزیابی غیراستاندارد استفاده کن.");

    add(1415, "new.env()", "new.env() یکی از درس‌های دورهٔ R است. محیط‌ها (environments) جدول‌های نام‌به‌مقدار هستند که قواعد دامنهٔ دید R را می‌سازند و ابزارهای metaprogramming کد را به‌عنوان داده دستکاری می‌کنند.",
        ["new.env(): new.env() محیط تازه می‌سازد؛ parent.env() زنجیرهٔ والد را نشان می‌دهد و get/assign/exists/ls و قفل‌کردن bindingها دسترسی را کنترل می‌کنند.","در new.env() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","quote/substitute/expression کد را بدون ارزیابی نگه می‌دارند و eval/parse/deparse/do.call آن را ارزیابی یا بازسازی می‌کنند؛ rlang tidy evaluation را برای dplyr فراهم می‌کند."],
        "# new.env()\ne <- new.env()\ne$x <- 1\ne$y <- 2\ncat(is.environment(e), length(ls(e)), \"\\n\")",
        "TRUE 2",
        "metaprogramming قدرت زیاد اما پیچیدگی نگهداری هم دارد؛ فقط وقتی API یا DSL واقعاً به آن نیاز دارد از NSE و ارزیابی غیراستاندارد استفاده کن.");

    add(1416, "parent.env()", "parent.env() یکی از درس‌های دورهٔ R است. محیط‌ها (environments) جدول‌های نام‌به‌مقدار هستند که قواعد دامنهٔ دید R را می‌سازند و ابزارهای metaprogramming کد را به‌عنوان داده دستکاری می‌کنند.",
        ["parent.env(): new.env() محیط تازه می‌سازد؛ parent.env() زنجیرهٔ والد را نشان می‌دهد و get/assign/exists/ls و قفل‌کردن bindingها دسترسی را کنترل می‌کنند.","در parent.env() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","quote/substitute/expression کد را بدون ارزیابی نگه می‌دارند و eval/parse/deparse/do.call آن را ارزیابی یا بازسازی می‌کنند؛ rlang tidy evaluation را برای dplyr فراهم می‌کند."],
        "# parent.env()\ne <- new.env(parent = baseenv())\ncat(identical(parent.env(e), baseenv()), \"\\n\")",
        "TRUE",
        "metaprogramming قدرت زیاد اما پیچیدگی نگهداری هم دارد؛ فقط وقتی API یا DSL واقعاً به آن نیاز دارد از NSE و ارزیابی غیراستاندارد استفاده کن.");

    add(1417, "environment()", "environment() یکی از درس‌های دورهٔ R است. محیط‌ها (environments) جدول‌های نام‌به‌مقدار هستند که قواعد دامنهٔ دید R را می‌سازند و ابزارهای metaprogramming کد را به‌عنوان داده دستکاری می‌کنند.",
        ["environment(): new.env() محیط تازه می‌سازد؛ parent.env() زنجیرهٔ والد را نشان می‌دهد و get/assign/exists/ls و قفل‌کردن bindingها دسترسی را کنترل می‌کنند.","در environment() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","quote/substitute/expression کد را بدون ارزیابی نگه می‌دارند و eval/parse/deparse/do.call آن را ارزیابی یا بازسازی می‌کنند؛ rlang tidy evaluation را برای dplyr فراهم می‌کند."],
        "# environment()\nf <- function() environment()\ncat(is.environment(f()), \"\\n\")",
        "TRUE",
        "metaprogramming قدرت زیاد اما پیچیدگی نگهداری هم دارد؛ فقط وقتی API یا DSL واقعاً به آن نیاز دارد از NSE و ارزیابی غیراستاندارد استفاده کن.");

    add(1418, "environmentName()", "environmentName() یکی از درس‌های دورهٔ R است. محیط‌ها (environments) جدول‌های نام‌به‌مقدار هستند که قواعد دامنهٔ دید R را می‌سازند و ابزارهای metaprogramming کد را به‌عنوان داده دستکاری می‌کنند.",
        ["environmentName(): new.env() محیط تازه می‌سازد؛ parent.env() زنجیرهٔ والد را نشان می‌دهد و get/assign/exists/ls و قفل‌کردن bindingها دسترسی را کنترل می‌کنند.","در environmentName() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","quote/substitute/expression کد را بدون ارزیابی نگه می‌دارند و eval/parse/deparse/do.call آن را ارزیابی یا بازسازی می‌کنند؛ rlang tidy evaluation را برای dplyr فراهم می‌کند."],
        "# environmentName()\ncat(environmentName(globalenv()), identical(environment(f <- function() NULL), globalenv()), \"\\n\")",
        "R_GlobalEnv TRUE",
        "metaprogramming قدرت زیاد اما پیچیدگی نگهداری هم دارد؛ فقط وقتی API یا DSL واقعاً به آن نیاز دارد از NSE و ارزیابی غیراستاندارد استفاده کن.");

    add(1419, "ls() in Environments", "ls() in Environments یکی از درس‌های دورهٔ R است. محیط‌ها (environments) جدول‌های نام‌به‌مقدار هستند که قواعد دامنهٔ دید R را می‌سازند و ابزارهای metaprogramming کد را به‌عنوان داده دستکاری می‌کنند.",
        ["ls() in Environments: new.env() محیط تازه می‌سازد؛ parent.env() زنجیرهٔ والد را نشان می‌دهد و get/assign/exists/ls و قفل‌کردن bindingها دسترسی را کنترل می‌کنند.","در ls() in Environments با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","quote/substitute/expression کد را بدون ارزیابی نگه می‌دارند و eval/parse/deparse/do.call آن را ارزیابی یا بازسازی می‌کنند؛ rlang tidy evaluation را برای dplyr فراهم می‌کند."],
        "# ls() in Environments\ne <- new.env(); e$a <- 1; e$b <- 2\ncat(sort(ls(e)), \"\\n\")",
        "a b",
        "metaprogramming قدرت زیاد اما پیچیدگی نگهداری هم دارد؛ فقط وقتی API یا DSL واقعاً به آن نیاز دارد از NSE و ارزیابی غیراستاندارد استفاده کن.");

    add(1420, "get()", "get() یکی از درس‌های دورهٔ R است. محیط‌ها (environments) جدول‌های نام‌به‌مقدار هستند که قواعد دامنهٔ دید R را می‌سازند و ابزارهای metaprogramming کد را به‌عنوان داده دستکاری می‌کنند.",
        ["get(): new.env() محیط تازه می‌سازد؛ parent.env() زنجیرهٔ والد را نشان می‌دهد و get/assign/exists/ls و قفل‌کردن bindingها دسترسی را کنترل می‌کنند.","در get() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","quote/substitute/expression کد را بدون ارزیابی نگه می‌دارند و eval/parse/deparse/do.call آن را ارزیابی یا بازسازی می‌کنند؛ rlang tidy evaluation را برای dplyr فراهم می‌کند."],
        "# get()\ne <- new.env()\nassign(\"x\", 10, envir = e)\ncat(exists(\"x\", envir = e, inherits = FALSE), get(\"x\", envir = e), unlist(mget(\"x\", envir = e)), \"\\n\")",
        "TRUE 10 10",
        "metaprogramming قدرت زیاد اما پیچیدگی نگهداری هم دارد؛ فقط وقتی API یا DSL واقعاً به آن نیاز دارد از NSE و ارزیابی غیراستاندارد استفاده کن.");

    add(1421, "assign()", "assign() یکی از درس‌های دورهٔ R است. محیط‌ها (environments) جدول‌های نام‌به‌مقدار هستند که قواعد دامنهٔ دید R را می‌سازند و ابزارهای metaprogramming کد را به‌عنوان داده دستکاری می‌کنند.",
        ["assign(): new.env() محیط تازه می‌سازد؛ parent.env() زنجیرهٔ والد را نشان می‌دهد و get/assign/exists/ls و قفل‌کردن bindingها دسترسی را کنترل می‌کنند.","در assign() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","quote/substitute/expression کد را بدون ارزیابی نگه می‌دارند و eval/parse/deparse/do.call آن را ارزیابی یا بازسازی می‌کنند؛ rlang tidy evaluation را برای dplyr فراهم می‌کند."],
        "# assign()\ne <- new.env()\nassign(\"x\", 10, envir = e)\ncat(exists(\"x\", envir = e, inherits = FALSE), get(\"x\", envir = e), unlist(mget(\"x\", envir = e)), \"\\n\")",
        "TRUE 10 10",
        "metaprogramming قدرت زیاد اما پیچیدگی نگهداری هم دارد؛ فقط وقتی API یا DSL واقعاً به آن نیاز دارد از NSE و ارزیابی غیراستاندارد استفاده کن.");

    add(1422, "exists()", "exists() یکی از درس‌های دورهٔ R است. محیط‌ها (environments) جدول‌های نام‌به‌مقدار هستند که قواعد دامنهٔ دید R را می‌سازند و ابزارهای metaprogramming کد را به‌عنوان داده دستکاری می‌کنند.",
        ["exists(): new.env() محیط تازه می‌سازد؛ parent.env() زنجیرهٔ والد را نشان می‌دهد و get/assign/exists/ls و قفل‌کردن bindingها دسترسی را کنترل می‌کنند.","در exists() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","quote/substitute/expression کد را بدون ارزیابی نگه می‌دارند و eval/parse/deparse/do.call آن را ارزیابی یا بازسازی می‌کنند؛ rlang tidy evaluation را برای dplyr فراهم می‌کند."],
        "# exists()\ne <- new.env()\nassign(\"x\", 10, envir = e)\ncat(exists(\"x\", envir = e, inherits = FALSE), get(\"x\", envir = e), unlist(mget(\"x\", envir = e)), \"\\n\")",
        "TRUE 10 10",
        "metaprogramming قدرت زیاد اما پیچیدگی نگهداری هم دارد؛ فقط وقتی API یا DSL واقعاً به آن نیاز دارد از NSE و ارزیابی غیراستاندارد استفاده کن.");

    add(1423, "mget()", "mget() یکی از درس‌های دورهٔ R است. محیط‌ها (environments) جدول‌های نام‌به‌مقدار هستند که قواعد دامنهٔ دید R را می‌سازند و ابزارهای metaprogramming کد را به‌عنوان داده دستکاری می‌کنند.",
        ["mget(): new.env() محیط تازه می‌سازد؛ parent.env() زنجیرهٔ والد را نشان می‌دهد و get/assign/exists/ls و قفل‌کردن bindingها دسترسی را کنترل می‌کنند.","در mget() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","quote/substitute/expression کد را بدون ارزیابی نگه می‌دارند و eval/parse/deparse/do.call آن را ارزیابی یا بازسازی می‌کنند؛ rlang tidy evaluation را برای dplyr فراهم می‌کند."],
        "# mget()\ne <- new.env()\nassign(\"x\", 10, envir = e)\ncat(exists(\"x\", envir = e, inherits = FALSE), get(\"x\", envir = e), unlist(mget(\"x\", envir = e)), \"\\n\")",
        "TRUE 10 10",
        "metaprogramming قدرت زیاد اما پیچیدگی نگهداری هم دارد؛ فقط وقتی API یا DSL واقعاً به آن نیاز دارد از NSE و ارزیابی غیراستاندارد استفاده کن.");

    add(1424, "bindingIsLocked()", "bindingIsLocked() یکی از درس‌های دورهٔ R است. محیط‌ها (environments) جدول‌های نام‌به‌مقدار هستند که قواعد دامنهٔ دید R را می‌سازند و ابزارهای metaprogramming کد را به‌عنوان داده دستکاری می‌کنند.",
        ["bindingIsLocked(): new.env() محیط تازه می‌سازد؛ parent.env() زنجیرهٔ والد را نشان می‌دهد و get/assign/exists/ls و قفل‌کردن bindingها دسترسی را کنترل می‌کنند.","در bindingIsLocked() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","quote/substitute/expression کد را بدون ارزیابی نگه می‌دارند و eval/parse/deparse/do.call آن را ارزیابی یا بازسازی می‌کنند؛ rlang tidy evaluation را برای dplyr فراهم می‌کند."],
        "# bindingIsLocked()\ne <- new.env(); e$x <- 1\nlockBinding(\"x\", e)\ncat(bindingIsLocked(\"x\", e), \"\\n\")\nunlockBinding(\"x\", e)\ncat(bindingIsLocked(\"x\", e), \"\\n\")",
        "TRUE\nFALSE",
        "metaprogramming قدرت زیاد اما پیچیدگی نگهداری هم دارد؛ فقط وقتی API یا DSL واقعاً به آن نیاز دارد از NSE و ارزیابی غیراستاندارد استفاده کن.");

    add(1425, "lockBinding()", "lockBinding() یکی از درس‌های دورهٔ R است. محیط‌ها (environments) جدول‌های نام‌به‌مقدار هستند که قواعد دامنهٔ دید R را می‌سازند و ابزارهای metaprogramming کد را به‌عنوان داده دستکاری می‌کنند.",
        ["lockBinding(): new.env() محیط تازه می‌سازد؛ parent.env() زنجیرهٔ والد را نشان می‌دهد و get/assign/exists/ls و قفل‌کردن bindingها دسترسی را کنترل می‌کنند.","در lockBinding() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","quote/substitute/expression کد را بدون ارزیابی نگه می‌دارند و eval/parse/deparse/do.call آن را ارزیابی یا بازسازی می‌کنند؛ rlang tidy evaluation را برای dplyr فراهم می‌کند."],
        "# lockBinding()\ne <- new.env(); e$x <- 1\nlockBinding(\"x\", e)\ncat(bindingIsLocked(\"x\", e), \"\\n\")\nunlockBinding(\"x\", e)\ncat(bindingIsLocked(\"x\", e), \"\\n\")",
        "TRUE\nFALSE",
        "metaprogramming قدرت زیاد اما پیچیدگی نگهداری هم دارد؛ فقط وقتی API یا DSL واقعاً به آن نیاز دارد از NSE و ارزیابی غیراستاندارد استفاده کن.");

    add(1426, "unlockBinding()", "unlockBinding() یکی از درس‌های دورهٔ R است. محیط‌ها (environments) جدول‌های نام‌به‌مقدار هستند که قواعد دامنهٔ دید R را می‌سازند و ابزارهای metaprogramming کد را به‌عنوان داده دستکاری می‌کنند.",
        ["unlockBinding(): new.env() محیط تازه می‌سازد؛ parent.env() زنجیرهٔ والد را نشان می‌دهد و get/assign/exists/ls و قفل‌کردن bindingها دسترسی را کنترل می‌کنند.","در unlockBinding() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","quote/substitute/expression کد را بدون ارزیابی نگه می‌دارند و eval/parse/deparse/do.call آن را ارزیابی یا بازسازی می‌کنند؛ rlang tidy evaluation را برای dplyr فراهم می‌کند."],
        "# unlockBinding()\ne <- new.env(); e$x <- 1\nlockBinding(\"x\", e)\ncat(bindingIsLocked(\"x\", e), \"\\n\")\nunlockBinding(\"x\", e)\ncat(bindingIsLocked(\"x\", e), \"\\n\")",
        "TRUE\nFALSE",
        "metaprogramming قدرت زیاد اما پیچیدگی نگهداری هم دارد؛ فقط وقتی API یا DSL واقعاً به آن نیاز دارد از NSE و ارزیابی غیراستاندارد استفاده کن.");

    add(1427, "activeBinding()", "activeBinding() یکی از درس‌های دورهٔ R است. محیط‌ها (environments) جدول‌های نام‌به‌مقدار هستند که قواعد دامنهٔ دید R را می‌سازند و ابزارهای metaprogramming کد را به‌عنوان داده دستکاری می‌کنند.",
        ["activeBinding(): new.env() محیط تازه می‌سازد؛ parent.env() زنجیرهٔ والد را نشان می‌دهد و get/assign/exists/ls و قفل‌کردن bindingها دسترسی را کنترل می‌کنند.","در activeBinding() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","quote/substitute/expression کد را بدون ارزیابی نگه می‌دارند و eval/parse/deparse/do.call آن را ارزیابی یا بازسازی می‌کنند؛ rlang tidy evaluation را برای dplyr فراهم می‌کند."],
        "# activeBinding()\ne <- new.env()\nactiveBinding(\"double\", function(v) if (missing(v)) 21 * 2 else invisible(NULL), e)\ncat(e$double, \"\\n\")",
        "42",
        "metaprogramming قدرت زیاد اما پیچیدگی نگهداری هم دارد؛ فقط وقتی API یا DSL واقعاً به آن نیاز دارد از NSE و ارزیابی غیراستاندارد استفاده کن.");

    add(1428, "Binding Environments", "Binding Environments یکی از درس‌های دورهٔ R است. محیط‌ها (environments) جدول‌های نام‌به‌مقدار هستند که قواعد دامنهٔ دید R را می‌سازند و ابزارهای metaprogramming کد را به‌عنوان داده دستکاری می‌کنند.",
        ["Binding Environments: new.env() محیط تازه می‌سازد؛ parent.env() زنجیرهٔ والد را نشان می‌دهد و get/assign/exists/ls و قفل‌کردن bindingها دسترسی را کنترل می‌کنند.","در Binding Environments با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","quote/substitute/expression کد را بدون ارزیابی نگه می‌دارند و eval/parse/deparse/do.call آن را ارزیابی یا بازسازی می‌کنند؛ rlang tidy evaluation را برای dplyr فراهم می‌کند."],
        "# Binding Environments\ncat(environmentName(globalenv()), identical(environment(f <- function() NULL), globalenv()), \"\\n\")",
        "R_GlobalEnv TRUE",
        "metaprogramming قدرت زیاد اما پیچیدگی نگهداری هم دارد؛ فقط وقتی API یا DSL واقعاً به آن نیاز دارد از NSE و ارزیابی غیراستاندارد استفاده کن.");

    add(1429, "Lexical Scoping", "Lexical Scoping یکی از درس‌های دورهٔ R است. محیط‌ها (environments) جدول‌های نام‌به‌مقدار هستند که قواعد دامنهٔ دید R را می‌سازند و ابزارهای metaprogramming کد را به‌عنوان داده دستکاری می‌کنند.",
        ["Lexical Scoping: new.env() محیط تازه می‌سازد؛ parent.env() زنجیرهٔ والد را نشان می‌دهد و get/assign/exists/ls و قفل‌کردن bindingها دسترسی را کنترل می‌کنند.","در Lexical Scoping با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","quote/substitute/expression کد را بدون ارزیابی نگه می‌دارند و eval/parse/deparse/do.call آن را ارزیابی یا بازسازی می‌کنند؛ rlang tidy evaluation را برای dplyr فراهم می‌کند."],
        "# Lexical Scoping\nx <- 1\nf <- function() x\nx <- 2\ncat(f(), \"\\n\")",
        "2",
        "metaprogramming قدرت زیاد اما پیچیدگی نگهداری هم دارد؛ فقط وقتی API یا DSL واقعاً به آن نیاز دارد از NSE و ارزیابی غیراستاندارد استفاده کن.");

    add(1430, "Dynamic Lookup", "Dynamic Lookup یکی از درس‌های دورهٔ R است. محیط‌ها (environments) جدول‌های نام‌به‌مقدار هستند که قواعد دامنهٔ دید R را می‌سازند و ابزارهای metaprogramming کد را به‌عنوان داده دستکاری می‌کنند.",
        ["Dynamic Lookup: new.env() محیط تازه می‌سازد؛ parent.env() زنجیرهٔ والد را نشان می‌دهد و get/assign/exists/ls و قفل‌کردن bindingها دسترسی را کنترل می‌کنند.","در Dynamic Lookup با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","quote/substitute/expression کد را بدون ارزیابی نگه می‌دارند و eval/parse/deparse/do.call آن را ارزیابی یا بازسازی می‌کنند؛ rlang tidy evaluation را برای dplyr فراهم می‌کند."],
        "# Dynamic Lookup\nf <- function(x) x + y\ny <- 10\ncat(f(1), \"\\n\")",
        "11",
        "metaprogramming قدرت زیاد اما پیچیدگی نگهداری هم دارد؛ فقط وقتی API یا DSL واقعاً به آن نیاز دارد از NSE و ارزیابی غیراستاندارد استفاده کن.");

    add(1431, "Evaluation Model", "Evaluation Model یکی از درس‌های دورهٔ R است. محیط‌ها (environments) جدول‌های نام‌به‌مقدار هستند که قواعد دامنهٔ دید R را می‌سازند و ابزارهای metaprogramming کد را به‌عنوان داده دستکاری می‌کنند.",
        ["Evaluation Model: new.env() محیط تازه می‌سازد؛ parent.env() زنجیرهٔ والد را نشان می‌دهد و get/assign/exists/ls و قفل‌کردن bindingها دسترسی را کنترل می‌کنند.","در Evaluation Model با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","quote/substitute/expression کد را بدون ارزیابی نگه می‌دارند و eval/parse/deparse/do.call آن را ارزیابی یا بازسازی می‌کنند؛ rlang tidy evaluation را برای dplyr فراهم می‌کند."],
        "# Evaluation Model\nf <- function(x) x + y\ny <- 10\ncat(f(1), \"\\n\")",
        "11",
        "metaprogramming قدرت زیاد اما پیچیدگی نگهداری هم دارد؛ فقط وقتی API یا DSL واقعاً به آن نیاز دارد از NSE و ارزیابی غیراستاندارد استفاده کن.");

    add(1432, "Lazy Evaluation", "Lazy Evaluation یکی از درس‌های دورهٔ R است. محیط‌ها (environments) جدول‌های نام‌به‌مقدار هستند که قواعد دامنهٔ دید R را می‌سازند و ابزارهای metaprogramming کد را به‌عنوان داده دستکاری می‌کنند.",
        ["Lazy Evaluation: new.env() محیط تازه می‌سازد؛ parent.env() زنجیرهٔ والد را نشان می‌دهد و get/assign/exists/ls و قفل‌کردن bindingها دسترسی را کنترل می‌کنند.","در Lazy Evaluation با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","quote/substitute/expression کد را بدون ارزیابی نگه می‌دارند و eval/parse/deparse/do.call آن را ارزیابی یا بازسازی می‌کنند؛ rlang tidy evaluation را برای dplyr فراهم می‌کند."],
        "# Lazy Evaluation\nf <- function(x) 1\ncat(f(stop(\"never evaluated\")), \"\\n\")",
        "1",
        "metaprogramming قدرت زیاد اما پیچیدگی نگهداری هم دارد؛ فقط وقتی API یا DSL واقعاً به آن نیاز دارد از NSE و ارزیابی غیراستاندارد استفاده کن.");

    add(1433, "Promises", "Promises یکی از درس‌های دورهٔ R است. محیط‌ها (environments) جدول‌های نام‌به‌مقدار هستند که قواعد دامنهٔ دید R را می‌سازند و ابزارهای metaprogramming کد را به‌عنوان داده دستکاری می‌کنند.",
        ["Promises: new.env() محیط تازه می‌سازد؛ parent.env() زنجیرهٔ والد را نشان می‌دهد و get/assign/exists/ls و قفل‌کردن bindingها دسترسی را کنترل می‌کنند.","در Promises با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","quote/substitute/expression کد را بدون ارزیابی نگه می‌دارند و eval/parse/deparse/do.call آن را ارزیابی یا بازسازی می‌کنند؛ rlang tidy evaluation را برای dplyr فراهم می‌کند."],
        "# Promises\nf <- function(x) 1\ncat(f(stop(\"never evaluated\")), \"\\n\")",
        "1",
        "metaprogramming قدرت زیاد اما پیچیدگی نگهداری هم دارد؛ فقط وقتی API یا DSL واقعاً به آن نیاز دارد از NSE و ارزیابی غیراستاندارد استفاده کن.");

    add(1434, "Expressions", "Expressions یکی از درس‌های دورهٔ R است. محیط‌ها (environments) جدول‌های نام‌به‌مقدار هستند که قواعد دامنهٔ دید R را می‌سازند و ابزارهای metaprogramming کد را به‌عنوان داده دستکاری می‌کنند.",
        ["Expressions: new.env() محیط تازه می‌سازد؛ parent.env() زنجیرهٔ والد را نشان می‌دهد و get/assign/exists/ls و قفل‌کردن bindingها دسترسی را کنترل می‌کنند.","در Expressions با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","quote/substitute/expression کد را بدون ارزیابی نگه می‌دارند و eval/parse/deparse/do.call آن را ارزیابی یا بازسازی می‌کنند؛ rlang tidy evaluation را برای dplyr فراهم می‌کند."],
        "# Expressions\ne <- expression(1 + 2)\ns <- as.name(\"x\")\ncl <- quote(x + 1)\np <- as.pairlist(list(a = 1))\ncat(class(e), is.symbol(s), is.call(cl), typeof(p), \"\\n\")",
        "expression TRUE TRUE pairlist",
        "metaprogramming قدرت زیاد اما پیچیدگی نگهداری هم دارد؛ فقط وقتی API یا DSL واقعاً به آن نیاز دارد از NSE و ارزیابی غیراستاندارد استفاده کن.");

    add(1435, "Language Objects", "Language Objects یکی از درس‌های دورهٔ R است. محیط‌ها (environments) جدول‌های نام‌به‌مقدار هستند که قواعد دامنهٔ دید R را می‌سازند و ابزارهای metaprogramming کد را به‌عنوان داده دستکاری می‌کنند.",
        ["Language Objects: new.env() محیط تازه می‌سازد؛ parent.env() زنجیرهٔ والد را نشان می‌دهد و get/assign/exists/ls و قفل‌کردن bindingها دسترسی را کنترل می‌کنند.","در Language Objects با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","quote/substitute/expression کد را بدون ارزیابی نگه می‌دارند و eval/parse/deparse/do.call آن را ارزیابی یا بازسازی می‌کنند؛ rlang tidy evaluation را برای dplyr فراهم می‌کند."],
        "# Language Objects\ne <- expression(1 + 2)\ns <- as.name(\"x\")\ncl <- quote(x + 1)\np <- as.pairlist(list(a = 1))\ncat(class(e), is.symbol(s), is.call(cl), typeof(p), \"\\n\")",
        "expression TRUE TRUE pairlist",
        "metaprogramming قدرت زیاد اما پیچیدگی نگهداری هم دارد؛ فقط وقتی API یا DSL واقعاً به آن نیاز دارد از NSE و ارزیابی غیراستاندارد استفاده کن.");

    add(1436, "Symbols", "Symbols یکی از درس‌های دورهٔ R است. محیط‌ها (environments) جدول‌های نام‌به‌مقدار هستند که قواعد دامنهٔ دید R را می‌سازند و ابزارهای metaprogramming کد را به‌عنوان داده دستکاری می‌کنند.",
        ["Symbols: new.env() محیط تازه می‌سازد؛ parent.env() زنجیرهٔ والد را نشان می‌دهد و get/assign/exists/ls و قفل‌کردن bindingها دسترسی را کنترل می‌کنند.","در Symbols با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","quote/substitute/expression کد را بدون ارزیابی نگه می‌دارند و eval/parse/deparse/do.call آن را ارزیابی یا بازسازی می‌کنند؛ rlang tidy evaluation را برای dplyr فراهم می‌کند."],
        "# Symbols\ne <- expression(1 + 2)\ns <- as.name(\"x\")\ncl <- quote(x + 1)\np <- as.pairlist(list(a = 1))\ncat(class(e), is.symbol(s), is.call(cl), typeof(p), \"\\n\")",
        "expression TRUE TRUE pairlist",
        "metaprogramming قدرت زیاد اما پیچیدگی نگهداری هم دارد؛ فقط وقتی API یا DSL واقعاً به آن نیاز دارد از NSE و ارزیابی غیراستاندارد استفاده کن.");

    add(1437, "Calls", "Calls یکی از درس‌های دورهٔ R است. محیط‌ها (environments) جدول‌های نام‌به‌مقدار هستند که قواعد دامنهٔ دید R را می‌سازند و ابزارهای metaprogramming کد را به‌عنوان داده دستکاری می‌کنند.",
        ["Calls: new.env() محیط تازه می‌سازد؛ parent.env() زنجیرهٔ والد را نشان می‌دهد و get/assign/exists/ls و قفل‌کردن bindingها دسترسی را کنترل می‌کنند.","در Calls با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","quote/substitute/expression کد را بدون ارزیابی نگه می‌دارند و eval/parse/deparse/do.call آن را ارزیابی یا بازسازی می‌کنند؛ rlang tidy evaluation را برای dplyr فراهم می‌کند."],
        "# Calls\ne <- expression(1 + 2)\ns <- as.name(\"x\")\ncl <- quote(x + 1)\np <- as.pairlist(list(a = 1))\ncat(class(e), is.symbol(s), is.call(cl), typeof(p), \"\\n\")",
        "expression TRUE TRUE pairlist",
        "metaprogramming قدرت زیاد اما پیچیدگی نگهداری هم دارد؛ فقط وقتی API یا DSL واقعاً به آن نیاز دارد از NSE و ارزیابی غیراستاندارد استفاده کن.");

    add(1438, "Pairlists", "Pairlists یکی از درس‌های دورهٔ R است. محیط‌ها (environments) جدول‌های نام‌به‌مقدار هستند که قواعد دامنهٔ دید R را می‌سازند و ابزارهای metaprogramming کد را به‌عنوان داده دستکاری می‌کنند.",
        ["Pairlists: new.env() محیط تازه می‌سازد؛ parent.env() زنجیرهٔ والد را نشان می‌دهد و get/assign/exists/ls و قفل‌کردن bindingها دسترسی را کنترل می‌کنند.","در Pairlists با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","quote/substitute/expression کد را بدون ارزیابی نگه می‌دارند و eval/parse/deparse/do.call آن را ارزیابی یا بازسازی می‌کنند؛ rlang tidy evaluation را برای dplyr فراهم می‌کند."],
        "# Pairlists\ne <- expression(1 + 2)\ns <- as.name(\"x\")\ncl <- quote(x + 1)\np <- as.pairlist(list(a = 1))\ncat(class(e), is.symbol(s), is.call(cl), typeof(p), \"\\n\")",
        "expression TRUE TRUE pairlist",
        "metaprogramming قدرت زیاد اما پیچیدگی نگهداری هم دارد؛ فقط وقتی API یا DSL واقعاً به آن نیاز دارد از NSE و ارزیابی غیراستاندارد استفاده کن.");

    add(1439, "Quoting and Unquoting", "Quoting and Unquoting یکی از درس‌های دورهٔ R است. محیط‌ها (environments) جدول‌های نام‌به‌مقدار هستند که قواعد دامنهٔ دید R را می‌سازند و ابزارهای metaprogramming کد را به‌عنوان داده دستکاری می‌کنند.",
        ["Quoting and Unquoting: new.env() محیط تازه می‌سازد؛ parent.env() زنجیرهٔ والد را نشان می‌دهد و get/assign/exists/ls و قفل‌کردن bindingها دسترسی را کنترل می‌کنند.","در Quoting and Unquoting با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","quote/substitute/expression کد را بدون ارزیابی نگه می‌دارند و eval/parse/deparse/do.call آن را ارزیابی یا بازسازی می‌کنند؛ rlang tidy evaluation را برای dplyr فراهم می‌کند."],
        "# Quoting and Unquoting\ncl <- quote(2 + 3)\ncat(is.call(cl), eval(cl), \"\\n\")",
        "TRUE 5",
        "metaprogramming قدرت زیاد اما پیچیدگی نگهداری هم دارد؛ فقط وقتی API یا DSL واقعاً به آن نیاز دارد از NSE و ارزیابی غیراستاندارد استفاده کن.");

    add(1440, "quote()", "quote() یکی از درس‌های دورهٔ R است. محیط‌ها (environments) جدول‌های نام‌به‌مقدار هستند که قواعد دامنهٔ دید R را می‌سازند و ابزارهای metaprogramming کد را به‌عنوان داده دستکاری می‌کنند.",
        ["quote(): new.env() محیط تازه می‌سازد؛ parent.env() زنجیرهٔ والد را نشان می‌دهد و get/assign/exists/ls و قفل‌کردن bindingها دسترسی را کنترل می‌کنند.","در quote() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","quote/substitute/expression کد را بدون ارزیابی نگه می‌دارند و eval/parse/deparse/do.call آن را ارزیابی یا بازسازی می‌کنند؛ rlang tidy evaluation را برای dplyr فراهم می‌کند."],
        "# quote()\ncl <- quote(2 + 3)\ncat(is.call(cl), eval(cl), \"\\n\")",
        "TRUE 5",
        "metaprogramming قدرت زیاد اما پیچیدگی نگهداری هم دارد؛ فقط وقتی API یا DSL واقعاً به آن نیاز دارد از NSE و ارزیابی غیراستاندارد استفاده کن.");

    add(1441, "substitute()", "substitute() یکی از درس‌های دورهٔ R است. محیط‌ها (environments) جدول‌های نام‌به‌مقدار هستند که قواعد دامنهٔ دید R را می‌سازند و ابزارهای metaprogramming کد را به‌عنوان داده دستکاری می‌کنند.",
        ["substitute(): new.env() محیط تازه می‌سازد؛ parent.env() زنجیرهٔ والد را نشان می‌دهد و get/assign/exists/ls و قفل‌کردن bindingها دسترسی را کنترل می‌کنند.","در substitute() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","quote/substitute/expression کد را بدون ارزیابی نگه می‌دارند و eval/parse/deparse/do.call آن را ارزیابی یا بازسازی می‌کنند؛ rlang tidy evaluation را برای dplyr فراهم می‌کند."],
        "# substitute()\nf <- function(x) deparse(substitute(x))\ncat(f(a + b), \"\\n\")",
        "a + b",
        "metaprogramming قدرت زیاد اما پیچیدگی نگهداری هم دارد؛ فقط وقتی API یا DSL واقعاً به آن نیاز دارد از NSE و ارزیابی غیراستاندارد استفاده کن.");

    add(1442, "bquote()", "bquote() یکی از درس‌های دورهٔ R است. محیط‌ها (environments) جدول‌های نام‌به‌مقدار هستند که قواعد دامنهٔ دید R را می‌سازند و ابزارهای metaprogramming کد را به‌عنوان داده دستکاری می‌کنند.",
        ["bquote(): new.env() محیط تازه می‌سازد؛ parent.env() زنجیرهٔ والد را نشان می‌دهد و get/assign/exists/ls و قفل‌کردن bindingها دسترسی را کنترل می‌کنند.","در bquote() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","quote/substitute/expression کد را بدون ارزیابی نگه می‌دارند و eval/parse/deparse/do.call آن را ارزیابی یا بازسازی می‌کنند؛ rlang tidy evaluation را برای dplyr فراهم می‌کند."],
        "# bquote()\nx <- 5\ncl <- bquote(.(x) + 1)\ncat(deparse(cl), eval(cl), \"\\n\")",
        "5 + 1 6",
        "metaprogramming قدرت زیاد اما پیچیدگی نگهداری هم دارد؛ فقط وقتی API یا DSL واقعاً به آن نیاز دارد از NSE و ارزیابی غیراستاندارد استفاده کن.");

    add(1443, "expression()", "expression() یکی از درس‌های دورهٔ R است. محیط‌ها (environments) جدول‌های نام‌به‌مقدار هستند که قواعد دامنهٔ دید R را می‌سازند و ابزارهای metaprogramming کد را به‌عنوان داده دستکاری می‌کنند.",
        ["expression(): new.env() محیط تازه می‌سازد؛ parent.env() زنجیرهٔ والد را نشان می‌دهد و get/assign/exists/ls و قفل‌کردن bindingها دسترسی را کنترل می‌کنند.","در expression() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","quote/substitute/expression کد را بدون ارزیابی نگه می‌دارند و eval/parse/deparse/do.call آن را ارزیابی یا بازسازی می‌کنند؛ rlang tidy evaluation را برای dplyr فراهم می‌کند."],
        "# expression()\nex <- expression(1 + 2)\ncat(eval(ex[[1]]), evalq(3 + 4), eval(parse(text = \"5 + 6\")), \"\\n\")",
        "3 7 11",
        "metaprogramming قدرت زیاد اما پیچیدگی نگهداری هم دارد؛ فقط وقتی API یا DSL واقعاً به آن نیاز دارد از NSE و ارزیابی غیراستاندارد استفاده کن.");

    add(1444, "eval()", "eval() یکی از درس‌های دورهٔ R است. محیط‌ها (environments) جدول‌های نام‌به‌مقدار هستند که قواعد دامنهٔ دید R را می‌سازند و ابزارهای metaprogramming کد را به‌عنوان داده دستکاری می‌کنند.",
        ["eval(): new.env() محیط تازه می‌سازد؛ parent.env() زنجیرهٔ والد را نشان می‌دهد و get/assign/exists/ls و قفل‌کردن bindingها دسترسی را کنترل می‌کنند.","در eval() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","quote/substitute/expression کد را بدون ارزیابی نگه می‌دارند و eval/parse/deparse/do.call آن را ارزیابی یا بازسازی می‌کنند؛ rlang tidy evaluation را برای dplyr فراهم می‌کند."],
        "# eval()\ncl <- quote(2 + 3)\ncat(is.call(cl), eval(cl), \"\\n\")",
        "TRUE 5",
        "metaprogramming قدرت زیاد اما پیچیدگی نگهداری هم دارد؛ فقط وقتی API یا DSL واقعاً به آن نیاز دارد از NSE و ارزیابی غیراستاندارد استفاده کن.");

    add(1445, "evalq()", "evalq() یکی از درس‌های دورهٔ R است. محیط‌ها (environments) جدول‌های نام‌به‌مقدار هستند که قواعد دامنهٔ دید R را می‌سازند و ابزارهای metaprogramming کد را به‌عنوان داده دستکاری می‌کنند.",
        ["evalq(): new.env() محیط تازه می‌سازد؛ parent.env() زنجیرهٔ والد را نشان می‌دهد و get/assign/exists/ls و قفل‌کردن bindingها دسترسی را کنترل می‌کنند.","در evalq() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","quote/substitute/expression کد را بدون ارزیابی نگه می‌دارند و eval/parse/deparse/do.call آن را ارزیابی یا بازسازی می‌کنند؛ rlang tidy evaluation را برای dplyr فراهم می‌کند."],
        "# evalq()\nex <- expression(1 + 2)\ncat(eval(ex[[1]]), evalq(3 + 4), eval(parse(text = \"5 + 6\")), \"\\n\")",
        "3 7 11",
        "metaprogramming قدرت زیاد اما پیچیدگی نگهداری هم دارد؛ فقط وقتی API یا DSL واقعاً به آن نیاز دارد از NSE و ارزیابی غیراستاندارد استفاده کن.");

    add(1446, "parse()", "parse() یکی از درس‌های دورهٔ R است. محیط‌ها (environments) جدول‌های نام‌به‌مقدار هستند که قواعد دامنهٔ دید R را می‌سازند و ابزارهای metaprogramming کد را به‌عنوان داده دستکاری می‌کنند.",
        ["parse(): new.env() محیط تازه می‌سازد؛ parent.env() زنجیرهٔ والد را نشان می‌دهد و get/assign/exists/ls و قفل‌کردن bindingها دسترسی را کنترل می‌کنند.","در parse() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","quote/substitute/expression کد را بدون ارزیابی نگه می‌دارند و eval/parse/deparse/do.call آن را ارزیابی یا بازسازی می‌کنند؛ rlang tidy evaluation را برای dplyr فراهم می‌کند."],
        "# parse()\nex <- expression(1 + 2)\ncat(eval(ex[[1]]), evalq(3 + 4), eval(parse(text = \"5 + 6\")), \"\\n\")",
        "3 7 11",
        "metaprogramming قدرت زیاد اما پیچیدگی نگهداری هم دارد؛ فقط وقتی API یا DSL واقعاً به آن نیاز دارد از NSE و ارزیابی غیراستاندارد استفاده کن.");

    add(1447, "deparse()", "deparse() یکی از درس‌های دورهٔ R است. محیط‌ها (environments) جدول‌های نام‌به‌مقدار هستند که قواعد دامنهٔ دید R را می‌سازند و ابزارهای metaprogramming کد را به‌عنوان داده دستکاری می‌کنند.",
        ["deparse(): new.env() محیط تازه می‌سازد؛ parent.env() زنجیرهٔ والد را نشان می‌دهد و get/assign/exists/ls و قفل‌کردن bindingها دسترسی را کنترل می‌کنند.","در deparse() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","quote/substitute/expression کد را بدون ارزیابی نگه می‌دارند و eval/parse/deparse/do.call آن را ارزیابی یا بازسازی می‌کنند؛ rlang tidy evaluation را برای dplyr فراهم می‌کند."],
        "# deparse()\nf <- function(x) deparse(substitute(x))\ncat(f(a + b), \"\\n\")",
        "a + b",
        "metaprogramming قدرت زیاد اما پیچیدگی نگهداری هم دارد؛ فقط وقتی API یا DSL واقعاً به آن نیاز دارد از NSE و ارزیابی غیراستاندارد استفاده کن.");

    add(1448, "as.call()", "as.call() یکی از درس‌های دورهٔ R است. محیط‌ها (environments) جدول‌های نام‌به‌مقدار هستند که قواعد دامنهٔ دید R را می‌سازند و ابزارهای metaprogramming کد را به‌عنوان داده دستکاری می‌کنند.",
        ["as.call(): new.env() محیط تازه می‌سازد؛ parent.env() زنجیرهٔ والد را نشان می‌دهد و get/assign/exists/ls و قفل‌کردن bindingها دسترسی را کنترل می‌کنند.","در as.call() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","quote/substitute/expression کد را بدون ارزیابی نگه می‌دارند و eval/parse/deparse/do.call آن را ارزیابی یا بازسازی می‌کنند؛ rlang tidy evaluation را برای dplyr فراهم می‌کند."],
        "# as.call()\ncl <- as.call(list(as.name(\"+\"), 1, 2))\ncat(eval(cl), is.symbol(as.symbol(\"x\")), \"\\n\")",
        "3 TRUE",
        "metaprogramming قدرت زیاد اما پیچیدگی نگهداری هم دارد؛ فقط وقتی API یا DSL واقعاً به آن نیاز دارد از NSE و ارزیابی غیراستاندارد استفاده کن.");

    add(1449, "as.name()", "as.name() یکی از درس‌های دورهٔ R است. محیط‌ها (environments) جدول‌های نام‌به‌مقدار هستند که قواعد دامنهٔ دید R را می‌سازند و ابزارهای metaprogramming کد را به‌عنوان داده دستکاری می‌کنند.",
        ["as.name(): new.env() محیط تازه می‌سازد؛ parent.env() زنجیرهٔ والد را نشان می‌دهد و get/assign/exists/ls و قفل‌کردن bindingها دسترسی را کنترل می‌کنند.","در as.name() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","quote/substitute/expression کد را بدون ارزیابی نگه می‌دارند و eval/parse/deparse/do.call آن را ارزیابی یا بازسازی می‌کنند؛ rlang tidy evaluation را برای dplyr فراهم می‌کند."],
        "# as.name()\ncl <- as.call(list(as.name(\"+\"), 1, 2))\ncat(eval(cl), is.symbol(as.symbol(\"x\")), \"\\n\")",
        "3 TRUE",
        "metaprogramming قدرت زیاد اما پیچیدگی نگهداری هم دارد؛ فقط وقتی API یا DSL واقعاً به آن نیاز دارد از NSE و ارزیابی غیراستاندارد استفاده کن.");

    add(1450, "as.symbol()", "as.symbol() یکی از درس‌های دورهٔ R است. محیط‌ها (environments) جدول‌های نام‌به‌مقدار هستند که قواعد دامنهٔ دید R را می‌سازند و ابزارهای metaprogramming کد را به‌عنوان داده دستکاری می‌کنند.",
        ["as.symbol(): new.env() محیط تازه می‌سازد؛ parent.env() زنجیرهٔ والد را نشان می‌دهد و get/assign/exists/ls و قفل‌کردن bindingها دسترسی را کنترل می‌کنند.","در as.symbol() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","quote/substitute/expression کد را بدون ارزیابی نگه می‌دارند و eval/parse/deparse/do.call آن را ارزیابی یا بازسازی می‌کنند؛ rlang tidy evaluation را برای dplyr فراهم می‌کند."],
        "# as.symbol()\ncl <- as.call(list(as.name(\"+\"), 1, 2))\ncat(eval(cl), is.symbol(as.symbol(\"x\")), \"\\n\")",
        "3 TRUE",
        "metaprogramming قدرت زیاد اما پیچیدگی نگهداری هم دارد؛ فقط وقتی API یا DSL واقعاً به آن نیاز دارد از NSE و ارزیابی غیراستاندارد استفاده کن.");

    add(1451, "do.call()", "do.call() یکی از درس‌های دورهٔ R است. محیط‌ها (environments) جدول‌های نام‌به‌مقدار هستند که قواعد دامنهٔ دید R را می‌سازند و ابزارهای metaprogramming کد را به‌عنوان داده دستکاری می‌کنند.",
        ["do.call(): new.env() محیط تازه می‌سازد؛ parent.env() زنجیرهٔ والد را نشان می‌دهد و get/assign/exists/ls و قفل‌کردن bindingها دسترسی را کنترل می‌کنند.","در do.call() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","quote/substitute/expression کد را بدون ارزیابی نگه می‌دارند و eval/parse/deparse/do.call آن را ارزیابی یا بازسازی می‌کنند؛ rlang tidy evaluation را برای dplyr فراهم می‌کند."],
        "# do.call()\ncat(do.call(\"+\", list(1, 2)), eval(call(\"+\", 3, 4)), \"\\n\")",
        "3 7",
        "metaprogramming قدرت زیاد اما پیچیدگی نگهداری هم دارد؛ فقط وقتی API یا DSL واقعاً به آن نیاز دارد از NSE و ارزیابی غیراستاندارد استفاده کن.");

    add(1452, "call()", "call() یکی از درس‌های دورهٔ R است. محیط‌ها (environments) جدول‌های نام‌به‌مقدار هستند که قواعد دامنهٔ دید R را می‌سازند و ابزارهای metaprogramming کد را به‌عنوان داده دستکاری می‌کنند.",
        ["call(): new.env() محیط تازه می‌سازد؛ parent.env() زنجیرهٔ والد را نشان می‌دهد و get/assign/exists/ls و قفل‌کردن bindingها دسترسی را کنترل می‌کنند.","در call() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","quote/substitute/expression کد را بدون ارزیابی نگه می‌دارند و eval/parse/deparse/do.call آن را ارزیابی یا بازسازی می‌کنند؛ rlang tidy evaluation را برای dplyr فراهم می‌کند."],
        "# call()\ncat(do.call(\"+\", list(1, 2)), eval(call(\"+\", 3, 4)), \"\\n\")",
        "3 7",
        "metaprogramming قدرت زیاد اما پیچیدگی نگهداری هم دارد؛ فقط وقتی API یا DSL واقعاً به آن نیاز دارد از NSE و ارزیابی غیراستاندارد استفاده کن.");

    add(1453, "match.call()", "match.call() یکی از درس‌های دورهٔ R است. محیط‌ها (environments) جدول‌های نام‌به‌مقدار هستند که قواعد دامنهٔ دید R را می‌سازند و ابزارهای metaprogramming کد را به‌عنوان داده دستکاری می‌کنند.",
        ["match.call(): new.env() محیط تازه می‌سازد؛ parent.env() زنجیرهٔ والد را نشان می‌دهد و get/assign/exists/ls و قفل‌کردن bindingها دسترسی را کنترل می‌کنند.","در match.call() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","quote/substitute/expression کد را بدون ارزیابی نگه می‌دارند و eval/parse/deparse/do.call آن را ارزیابی یا بازسازی می‌کنند؛ rlang tidy evaluation را برای dplyr فراهم می‌کند."],
        "# match.call()\nf <- function(a, b) deparse(match.call())\ncat(f(1, 2), \"\\n\")",
        "f(a = 1, b = 2)",
        "metaprogramming قدرت زیاد اما پیچیدگی نگهداری هم دارد؛ فقط وقتی API یا DSL واقعاً به آن نیاز دارد از NSE و ارزیابی غیراستاندارد استفاده کن.");

    add(1454, "Non-Standard Evaluation", "Non-Standard Evaluation یکی از درس‌های دورهٔ R است. محیط‌ها (environments) جدول‌های نام‌به‌مقدار هستند که قواعد دامنهٔ دید R را می‌سازند و ابزارهای metaprogramming کد را به‌عنوان داده دستکاری می‌کنند.",
        ["Non-Standard Evaluation: new.env() محیط تازه می‌سازد؛ parent.env() زنجیرهٔ والد را نشان می‌دهد و get/assign/exists/ls و قفل‌کردن bindingها دسترسی را کنترل می‌کنند.","در Non-Standard Evaluation با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","quote/substitute/expression کد را بدون ارزیابی نگه می‌دارند و eval/parse/deparse/do.call آن را ارزیابی یا بازسازی می‌کنند؛ rlang tidy evaluation را برای dplyr فراهم می‌کند."],
        "# Non-Standard Evaluation\nast <- as.list(quote(a + b))\ncat(length(ast), as.character(ast[[1]]), \"\\n\")",
        "3 +",
        "metaprogramming قدرت زیاد اما پیچیدگی نگهداری هم دارد؛ فقط وقتی API یا DSL واقعاً به آن نیاز دارد از NSE و ارزیابی غیراستاندارد استفاده کن.");

    add(1455, "Metaprogramming", "Metaprogramming یکی از درس‌های دورهٔ R است. محیط‌ها (environments) جدول‌های نام‌به‌مقدار هستند که قواعد دامنهٔ دید R را می‌سازند و ابزارهای metaprogramming کد را به‌عنوان داده دستکاری می‌کنند.",
        ["Metaprogramming: new.env() محیط تازه می‌سازد؛ parent.env() زنجیرهٔ والد را نشان می‌دهد و get/assign/exists/ls و قفل‌کردن bindingها دسترسی را کنترل می‌کنند.","در Metaprogramming با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","quote/substitute/expression کد را بدون ارزیابی نگه می‌دارند و eval/parse/deparse/do.call آن را ارزیابی یا بازسازی می‌کنند؛ rlang tidy evaluation را برای dplyr فراهم می‌کند."],
        "# Metaprogramming\nast <- as.list(quote(a + b))\ncat(length(ast), as.character(ast[[1]]), \"\\n\")",
        "3 +",
        "metaprogramming قدرت زیاد اما پیچیدگی نگهداری هم دارد؛ فقط وقتی API یا DSL واقعاً به آن نیاز دارد از NSE و ارزیابی غیراستاندارد استفاده کن.");

    add(1456, "Abstract Syntax Trees", "Abstract Syntax Trees یکی از درس‌های دورهٔ R است. محیط‌ها (environments) جدول‌های نام‌به‌مقدار هستند که قواعد دامنهٔ دید R را می‌سازند و ابزارهای metaprogramming کد را به‌عنوان داده دستکاری می‌کنند.",
        ["Abstract Syntax Trees: new.env() محیط تازه می‌سازد؛ parent.env() زنجیرهٔ والد را نشان می‌دهد و get/assign/exists/ls و قفل‌کردن bindingها دسترسی را کنترل می‌کنند.","در Abstract Syntax Trees با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","quote/substitute/expression کد را بدون ارزیابی نگه می‌دارند و eval/parse/deparse/do.call آن را ارزیابی یا بازسازی می‌کنند؛ rlang tidy evaluation را برای dplyr فراهم می‌کند."],
        "# Abstract Syntax Trees\nast <- as.list(quote(a + b))\ncat(length(ast), as.character(ast[[1]]), \"\\n\")",
        "3 +",
        "metaprogramming قدرت زیاد اما پیچیدگی نگهداری هم دارد؛ فقط وقتی API یا DSL واقعاً به آن نیاز دارد از NSE و ارزیابی غیراستاندارد استفاده کن.");

    add(1457, "Language Manipulation", "Language Manipulation یکی از درس‌های دورهٔ R است. محیط‌ها (environments) جدول‌های نام‌به‌مقدار هستند که قواعد دامنهٔ دید R را می‌سازند و ابزارهای metaprogramming کد را به‌عنوان داده دستکاری می‌کنند.",
        ["Language Manipulation: new.env() محیط تازه می‌سازد؛ parent.env() زنجیرهٔ والد را نشان می‌دهد و get/assign/exists/ls و قفل‌کردن bindingها دسترسی را کنترل می‌کنند.","در Language Manipulation با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","quote/substitute/expression کد را بدون ارزیابی نگه می‌دارند و eval/parse/deparse/do.call آن را ارزیابی یا بازسازی می‌کنند؛ rlang tidy evaluation را برای dplyr فراهم می‌کند."],
        "# Language Manipulation\nast <- as.list(quote(a + b))\ncat(length(ast), as.character(ast[[1]]), \"\\n\")",
        "3 +",
        "metaprogramming قدرت زیاد اما پیچیدگی نگهداری هم دارد؛ فقط وقتی API یا DSL واقعاً به آن نیاز دارد از NSE و ارزیابی غیراستاندارد استفاده کن.");

    add(1458, "Tidy Evaluation", "Tidy Evaluation یکی از درس‌های دورهٔ R است. محیط‌ها (environments) جدول‌های نام‌به‌مقدار هستند که قواعد دامنهٔ دید R را می‌سازند و ابزارهای metaprogramming کد را به‌عنوان داده دستکاری می‌کنند.",
        ["Tidy Evaluation: new.env() محیط تازه می‌سازد؛ parent.env() زنجیرهٔ والد را نشان می‌دهد و get/assign/exists/ls و قفل‌کردن bindingها دسترسی را کنترل می‌کنند.","در Tidy Evaluation با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","quote/substitute/expression کد را بدون ارزیابی نگه می‌دارند و eval/parse/deparse/do.call آن را ارزیابی یا بازسازی می‌کنند؛ rlang tidy evaluation را برای dplyr فراهم می‌کند."],
        "# Tidy Evaluation\n# install.packages(\"rlang\")\nlibrary(rlang)\nq <- quo(x + 1)\ncat(eval_tidy(q, list(x = 4)), eval_tidy(expr(1 + !!2)), \"\\n\")",
        "5 3",
        "metaprogramming قدرت زیاد اما پیچیدگی نگهداری هم دارد؛ فقط وقتی API یا DSL واقعاً به آن نیاز دارد از NSE و ارزیابی غیراستاندارد استفاده کن.");

    add(1459, "Quosures", "Quosures یکی از درس‌های دورهٔ R است. محیط‌ها (environments) جدول‌های نام‌به‌مقدار هستند که قواعد دامنهٔ دید R را می‌سازند و ابزارهای metaprogramming کد را به‌عنوان داده دستکاری می‌کنند.",
        ["Quosures: new.env() محیط تازه می‌سازد؛ parent.env() زنجیرهٔ والد را نشان می‌دهد و get/assign/exists/ls و قفل‌کردن bindingها دسترسی را کنترل می‌کنند.","در Quosures با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","quote/substitute/expression کد را بدون ارزیابی نگه می‌دارند و eval/parse/deparse/do.call آن را ارزیابی یا بازسازی می‌کنند؛ rlang tidy evaluation را برای dplyr فراهم می‌کند."],
        "# Quosures\n# install.packages(\"rlang\")\nlibrary(rlang)\nq <- quo(x + 1)\ncat(eval_tidy(q, list(x = 4)), eval_tidy(expr(1 + !!2)), \"\\n\")",
        "5 3",
        "metaprogramming قدرت زیاد اما پیچیدگی نگهداری هم دارد؛ فقط وقتی API یا DSL واقعاً به آن نیاز دارد از NSE و ارزیابی غیراستاندارد استفاده کن.");

    add(1460, "rlang Package", "rlang Package یکی از درس‌های دورهٔ R است. محیط‌ها (environments) جدول‌های نام‌به‌مقدار هستند که قواعد دامنهٔ دید R را می‌سازند و ابزارهای metaprogramming کد را به‌عنوان داده دستکاری می‌کنند.",
        ["rlang Package: new.env() محیط تازه می‌سازد؛ parent.env() زنجیرهٔ والد را نشان می‌دهد و get/assign/exists/ls و قفل‌کردن bindingها دسترسی را کنترل می‌کنند.","در rlang Package با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","quote/substitute/expression کد را بدون ارزیابی نگه می‌دارند و eval/parse/deparse/do.call آن را ارزیابی یا بازسازی می‌کنند؛ rlang tidy evaluation را برای dplyr فراهم می‌کند."],
        "# rlang Package\n# install.packages(\"rlang\")\nlibrary(rlang)\nq <- quo(x + 1)\ncat(eval_tidy(q, list(x = 4)), eval_tidy(expr(1 + !!2)), \"\\n\")",
        "5 3",
        "metaprogramming قدرت زیاد اما پیچیدگی نگهداری هم دارد؛ فقط وقتی API یا DSL واقعاً به آن نیاز دارد از NSE و ارزیابی غیراستاندارد استفاده کن.");

    add(1461, "Expression Injection", "Expression Injection یکی از درس‌های دورهٔ R است. محیط‌ها (environments) جدول‌های نام‌به‌مقدار هستند که قواعد دامنهٔ دید R را می‌سازند و ابزارهای metaprogramming کد را به‌عنوان داده دستکاری می‌کنند.",
        ["Expression Injection: new.env() محیط تازه می‌سازد؛ parent.env() زنجیرهٔ والد را نشان می‌دهد و get/assign/exists/ls و قفل‌کردن bindingها دسترسی را کنترل می‌کنند.","در Expression Injection با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","quote/substitute/expression کد را بدون ارزیابی نگه می‌دارند و eval/parse/deparse/do.call آن را ارزیابی یا بازسازی می‌کنند؛ rlang tidy evaluation را برای dplyr فراهم می‌کند."],
        "# Expression Injection\n# install.packages(\"rlang\")\nlibrary(rlang)\nq <- quo(x + 1)\ncat(eval_tidy(q, list(x = 4)), eval_tidy(expr(1 + !!2)), \"\\n\")",
        "5 3",
        "metaprogramming قدرت زیاد اما پیچیدگی نگهداری هم دارد؛ فقط وقتی API یا DSL واقعاً به آن نیاز دارد از NSE و ارزیابی غیراستاندارد استفاده کن.");

    add(1462, "Metaprogramming Best Practices", "Metaprogramming Best Practices یکی از درس‌های دورهٔ R است. محیط‌ها (environments) جدول‌های نام‌به‌مقدار هستند که قواعد دامنهٔ دید R را می‌سازند و ابزارهای metaprogramming کد را به‌عنوان داده دستکاری می‌کنند.",
        ["Metaprogramming Best Practices: new.env() محیط تازه می‌سازد؛ parent.env() زنجیرهٔ والد را نشان می‌دهد و get/assign/exists/ls و قفل‌کردن bindingها دسترسی را کنترل می‌کنند.","در Metaprogramming Best Practices با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","quote/substitute/expression کد را بدون ارزیابی نگه می‌دارند و eval/parse/deparse/do.call آن را ارزیابی یا بازسازی می‌کنند؛ rlang tidy evaluation را برای dplyr فراهم می‌کند."],
        "# Metaprogramming Best Practices\ncat(\"keep quoted code small, document inputs and test evaluation contexts\\n\")",
        "keep quoted code small, document inputs and test evaluation contexts",
        "metaprogramming قدرت زیاد اما پیچیدگی نگهداری هم دارد؛ فقط وقتی API یا DSL واقعاً به آن نیاز دارد از NSE و ارزیابی غیراستاندارد استفاده کن.");

})();
