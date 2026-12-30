(function () {
    const add = rGroup("22. R Data Import and Export");

    add(808, "R Data Import and Export", "R Data Import and Export یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["R Data Import and Export: توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در R Data Import and Export با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# R Data Import and Export\nf <- tempfile(fileext = \".csv\")\nd <- data.frame(x = 1:2, y = c(\"a\", \"b\"))\nwrite.csv(d, f, row.names = FALSE)\nr <- read.csv(f)\ncat(nrow(r), names(r), \"\\n\")\nunlink(f)",
        "2 x y",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

    add(809, "Reading Data from Files", "Reading Data from Files یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["Reading Data from Files: توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در Reading Data from Files با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# Reading Data from Files\nf <- tempfile(fileext = \".csv\")\nd <- data.frame(x = 1:2, y = c(\"a\", \"b\"))\nwrite.csv(d, f, row.names = FALSE)\nr <- read.csv(f)\ncat(nrow(r), names(r), \"\\n\")\nunlink(f)",
        "2 x y",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

    add(810, "Writing Data to Files", "Writing Data to Files یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["Writing Data to Files: توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در Writing Data to Files با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# Writing Data to Files\nf <- tempfile(fileext = \".csv\")\nd <- data.frame(x = 1:2, y = c(\"a\", \"b\"))\nwrite.csv(d, f, row.names = FALSE)\nr <- read.csv(f)\ncat(nrow(r), names(r), \"\\n\")\nunlink(f)",
        "2 x y",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

    add(811, "Working with File Paths", "Working with File Paths یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["Working with File Paths: توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در Working with File Paths با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# Working with File Paths\nold <- getwd()\nsetwd(tempdir())\ncat(basename(getwd()) == basename(tempdir()), file.exists(tempdir()), \"\\n\")\nsetwd(old)",
        "TRUE TRUE",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

    add(812, "getwd()", "getwd() یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["getwd(): توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در getwd() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# getwd()\nold <- getwd()\nsetwd(tempdir())\ncat(basename(getwd()) == basename(tempdir()), file.exists(tempdir()), \"\\n\")\nsetwd(old)",
        "TRUE TRUE",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

    add(813, "setwd()", "setwd() یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["setwd(): توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در setwd() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# setwd()\nold <- getwd()\nsetwd(tempdir())\ncat(basename(getwd()) == basename(tempdir()), file.exists(tempdir()), \"\\n\")\nsetwd(old)",
        "TRUE TRUE",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

    add(814, "file()", "file() یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["file(): توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در file() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# file()\nf <- tempfile()\ncon <- file(f, \"w\")\nwriteLines(\"a\", con)\nclose(con)\ncat(file.exists(f), \"\\n\")\nunlink(f)",
        "TRUE",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

    add(815, "file.exists()", "file.exists() یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["file.exists(): توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در file.exists() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# file.exists()\nf <- tempfile()\nfile.create(f)\ncat(file.exists(f), \"\\n\")\nunlink(f)",
        "TRUE",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

    add(816, "file.choose()", "file.choose() یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["file.choose(): توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در file.choose() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# file.choose()\nf <- tempfile()\nfile.create(f)\ncat(file.exists(f), \"\\n\")\nunlink(f)",
        "TRUE",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

    add(817, "read.table()", "read.table() یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["read.table(): توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در read.table() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# read.table()\nf <- tempfile()\nd <- data.frame(a = 1:2, b = c(\"x\", \"y\"))\nwrite.table(d, f, sep = \"\\t\", row.names = FALSE, quote = FALSE)\nr <- read.table(f, header = TRUE, sep = \"\\t\")\ncat(nrow(r), r$b, \"\\n\")\nunlink(f)",
        "2 x y",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

    add(818, "write.table()", "write.table() یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["write.table(): توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در write.table() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# write.table()\nf <- tempfile()\nd <- data.frame(a = 1:2, b = c(\"x\", \"y\"))\nwrite.table(d, f, sep = \"\\t\", row.names = FALSE, quote = FALSE)\nr <- read.table(f, header = TRUE, sep = \"\\t\")\ncat(nrow(r), r$b, \"\\n\")\nunlink(f)",
        "2 x y",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

    add(819, "read.csv()", "read.csv() یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["read.csv(): توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در read.csv() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# read.csv()\nf <- tempfile(fileext = \".csv\")\nwrite.csv(data.frame(id = 1:2, v = c(3, 4)), f, row.names = FALSE)\nr <- read.csv(f)\ncat(r$v, \"\\n\")\nunlink(f)",
        "3 4",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

    add(820, "write.csv()", "write.csv() یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["write.csv(): توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در write.csv() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# write.csv()\nf <- tempfile(fileext = \".csv\")\nwrite.csv(data.frame(id = 1:2, v = c(3, 4)), f, row.names = FALSE)\nr <- read.csv(f)\ncat(r$v, \"\\n\")\nunlink(f)",
        "3 4",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

    add(821, "read.delim()", "read.delim() یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["read.delim(): توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در read.delim() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# read.delim()\nf <- tempfile()\nwriteLines(c(\"a\\tb\", \"1\\t2\"), f)\nr <- read.delim(f)\ncat(names(r), r$a, \"\\n\")\nunlink(f)",
        "a b 1",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

    add(822, "read.fwf()", "read.fwf() یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["read.fwf(): توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در read.fwf() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# read.fwf()\nf <- tempfile()\nwriteLines(c(\"ab12\", \"cd34\"), f)\nr <- read.fwf(f, widths = c(2, 2), col.names = c(\"k\", \"v\"))\ncat(r$k, r$v, \"\\n\")\nunlink(f)",
        "ab cd 12 34",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

    add(823, "scan()", "scan() یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["scan(): توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در scan() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# scan()\nf <- tempfile()\nwriteLines(c(\"1 2 3\"), f)\ncat(scan(f, quiet = TRUE), \"\\n\")\nunlink(f)",
        "1 2 3",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

    add(824, "readLines()", "readLines() یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["readLines(): توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در readLines() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# readLines()\nf <- tempfile()\nwriteLines(c(\"line1\", \"line2\"), f)\nx <- readLines(f)\ncat(length(x), x[2], \"\\n\")\nunlink(f)",
        "2 line2",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

    add(825, "writeLines()", "writeLines() یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["writeLines(): توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در writeLines() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# writeLines()\nf <- tempfile()\nwriteLines(c(\"a\", \"b\"), f)\ncat(length(readLines(f)), \"\\n\")\nunlink(f)",
        "2",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

    add(826, "readRDS()", "readRDS() یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["readRDS(): توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در readRDS() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# readRDS()\nf <- tempfile(fileext = \".rds\")\nsaveRDS(list(a = 1), f)\nx <- readRDS(f)\ncat(x$a, \"\\n\")\nunlink(f)",
        "1",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

    add(827, "saveRDS()", "saveRDS() یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["saveRDS(): توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در saveRDS() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# saveRDS()\nf <- tempfile(fileext = \".rds\")\nsaveRDS(list(a = 1), f)\nx <- readRDS(f)\ncat(x$a, \"\\n\")\nunlink(f)",
        "1",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

    add(828, "load()", "load() یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["load(): توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در load() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# load()\nf <- tempfile()\nx <- 42\nsave(x, file = f)\nrm(x)\nload(f)\ncat(x, \"\\n\")\nunlink(f)",
        "42",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

    add(829, "save()", "save() یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["save(): توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در save() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# save()\nf <- tempfile()\nx <- 42\nsave(x, file = f)\nrm(x)\nload(f)\ncat(x, \"\\n\")\nunlink(f)",
        "42",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

    add(830, "loadNamespace()", "loadNamespace() یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["loadNamespace(): توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در loadNamespace() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# loadNamespace()\ncat(requireNamespace(\"stats\", quietly = TRUE), \"\\n\")\ncat(length(getNamespaceExports(\"stats\")) > 0, \"\\n\")",
        "TRUE\nTRUE",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

    add(831, "Reading Text Files", "Reading Text Files یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["Reading Text Files: توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در Reading Text Files با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# Reading Text Files\nf <- tempfile()\nwriteLines(c(\"line1\", \"line2\"), f)\nx <- readLines(f)\ncat(length(x), x[2], \"\\n\")\nunlink(f)",
        "2 line2",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

    add(832, "Writing Text Files", "Writing Text Files یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["Writing Text Files: توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در Writing Text Files با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# Writing Text Files\nf <- tempfile()\nwriteLines(c(\"line1\", \"line2\"), f)\nx <- readLines(f)\ncat(length(x), x[2], \"\\n\")\nunlink(f)",
        "2 line2",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

    add(833, "Reading CSV Files", "Reading CSV Files یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["Reading CSV Files: توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در Reading CSV Files با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# Reading CSV Files\nf <- tempfile(fileext = \".csv\")\nwrite.csv(data.frame(id = 1:2, v = c(3, 4)), f, row.names = FALSE)\nr <- read.csv(f)\ncat(r$v, \"\\n\")\nunlink(f)",
        "3 4",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

    add(834, "Writing CSV Files", "Writing CSV Files یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["Writing CSV Files: توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در Writing CSV Files با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# Writing CSV Files\nf <- tempfile(fileext = \".csv\")\nwrite.csv(data.frame(id = 1:2, v = c(3, 4)), f, row.names = FALSE)\nr <- read.csv(f)\ncat(r$v, \"\\n\")\nunlink(f)",
        "3 4",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

    add(835, "Reading TSV Files", "Reading TSV Files یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["Reading TSV Files: توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در Reading TSV Files با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# Reading TSV Files\nf <- tempfile()\nwriteLines(c(\"a\\tb\", \"1\\t2\"), f)\nr <- read.delim(f)\ncat(names(r), r$a, \"\\n\")\nunlink(f)",
        "a b 1",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

    add(836, "Writing TSV Files", "Writing TSV Files یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["Writing TSV Files: توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در Writing TSV Files با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# Writing TSV Files\nf <- tempfile()\nwriteLines(c(\"a\\tb\", \"1\\t2\"), f)\nr <- read.delim(f)\ncat(names(r), r$a, \"\\n\")\nunlink(f)",
        "a b 1",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

    add(837, "Reading Excel Files", "Reading Excel Files یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["Reading Excel Files: توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در Reading Excel Files با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# Reading Excel Files\n# install.packages(c(\"readxl\", \"openxlsx\"))\n# library(readxl); library(openxlsx)\nf <- file.path(tempdir(), \"demo.xlsx\")\ncat(\"use readxl::read_excel / openxlsx::write.xlsx for\", basename(f), \"\\n\")",
        "use readxl::read_excel / openxlsx::write.xlsx for demo.xlsx",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

    add(838, "Writing Excel Files", "Writing Excel Files یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["Writing Excel Files: توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در Writing Excel Files با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# Writing Excel Files\n# install.packages(c(\"readxl\", \"openxlsx\"))\n# library(readxl); library(openxlsx)\nf <- file.path(tempdir(), \"demo.xlsx\")\ncat(\"use readxl::read_excel / openxlsx::write.xlsx for\", basename(f), \"\\n\")",
        "use readxl::read_excel / openxlsx::write.xlsx for demo.xlsx",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

    add(839, "readxl Package", "readxl Package یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["readxl Package: توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در readxl Package با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# readxl Package\n# install.packages(c(\"readxl\", \"openxlsx\"))\n# library(readxl); library(openxlsx)\nf <- file.path(tempdir(), \"demo.xlsx\")\ncat(\"use readxl::read_excel / openxlsx::write.xlsx for\", basename(f), \"\\n\")",
        "use readxl::read_excel / openxlsx::write.xlsx for demo.xlsx",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

    add(840, "openxlsx Package", "openxlsx Package یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["openxlsx Package: توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در openxlsx Package با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# openxlsx Package\n# install.packages(c(\"readxl\", \"openxlsx\"))\n# library(readxl); library(openxlsx)\nf <- file.path(tempdir(), \"demo.xlsx\")\ncat(\"use readxl::read_excel / openxlsx::write.xlsx for\", basename(f), \"\\n\")",
        "use readxl::read_excel / openxlsx::write.xlsx for demo.xlsx",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

    add(841, "Reading JSON", "Reading JSON یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["Reading JSON: توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در Reading JSON با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# Reading JSON\n# install.packages(\"jsonlite\")\nlibrary(jsonlite)\ntxt <- toJSON(list(a = 1, b = \"x\"), auto_unbox = TRUE)\nx <- fromJSON(txt)\ncat(x$a, x$b, \"\\n\")",
        "1 x",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

    add(842, "Writing JSON", "Writing JSON یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["Writing JSON: توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در Writing JSON با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# Writing JSON\n# install.packages(\"jsonlite\")\nlibrary(jsonlite)\ntxt <- toJSON(list(a = 1, b = \"x\"), auto_unbox = TRUE)\nx <- fromJSON(txt)\ncat(x$a, x$b, \"\\n\")",
        "1 x",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

    add(843, "jsonlite Package", "jsonlite Package یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["jsonlite Package: توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در jsonlite Package با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# jsonlite Package\n# install.packages(\"jsonlite\")\nlibrary(jsonlite)\ntxt <- toJSON(list(a = 1, b = \"x\"), auto_unbox = TRUE)\nx <- fromJSON(txt)\ncat(x$a, x$b, \"\\n\")",
        "1 x",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

    add(844, "Reading XML", "Reading XML یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["Reading XML: توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در Reading XML با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# Reading XML\n# install.packages(\"xml2\")\nlibrary(xml2)\ndoc <- read_xml(\"<books><book id='1'>R</book></books>\")\ncat(xml_text(xml_find_first(doc, \"//book\")), xml_attr(xml_find_first(doc, \"//book\"), \"id\"), \"\\n\")",
        "R 1",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

    add(845, "Writing XML", "Writing XML یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["Writing XML: توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در Writing XML با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# Writing XML\n# install.packages(\"xml2\")\nlibrary(xml2)\ndoc <- read_xml(\"<books><book id='1'>R</book></books>\")\ncat(xml_text(xml_find_first(doc, \"//book\")), xml_attr(xml_find_first(doc, \"//book\"), \"id\"), \"\\n\")",
        "R 1",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

    add(846, "xml2 Package", "xml2 Package یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["xml2 Package: توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در xml2 Package با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# xml2 Package\n# install.packages(\"xml2\")\nlibrary(xml2)\ndoc <- read_xml(\"<books><book id='1'>R</book></books>\")\ncat(xml_text(xml_find_first(doc, \"//book\")), xml_attr(xml_find_first(doc, \"//book\"), \"id\"), \"\\n\")",
        "R 1",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

    add(847, "Reading HTML Tables", "Reading HTML Tables یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["Reading HTML Tables: توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در Reading HTML Tables با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# Reading HTML Tables\n# install.packages(\"xml2\")\nlibrary(xml2)\ndoc <- read_xml(\"<books><book id='1'>R</book></books>\")\ncat(xml_text(xml_find_first(doc, \"//book\")), xml_attr(xml_find_first(doc, \"//book\"), \"id\"), \"\\n\")",
        "R 1",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

    add(848, "Reading Database Data", "Reading Database Data یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["Reading Database Data: توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در Reading Database Data با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# Reading Database Data\n# install.packages(c(\"DBI\", \"RSQLite\"))\nlibrary(DBI)\ncon <- dbConnect(RSQLite::SQLite(), \":memory:\")\ndbWriteTable(con, \"t\", data.frame(x = 1:2))\nr <- dbReadTable(con, \"t\")\ndbDisconnect(con)\ncat(nrow(r), \"\\n\")",
        "2",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

    add(849, "Writing Database Data", "Writing Database Data یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["Writing Database Data: توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در Writing Database Data با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# Writing Database Data\n# install.packages(c(\"DBI\", \"RSQLite\"))\nlibrary(DBI)\ncon <- dbConnect(RSQLite::SQLite(), \":memory:\")\ndbWriteTable(con, \"t\", data.frame(x = 1:2))\nr <- dbReadTable(con, \"t\")\ndbDisconnect(con)\ncat(nrow(r), \"\\n\")",
        "2",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

    add(850, "Importing SPSS Data", "Importing SPSS Data یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["Importing SPSS Data: توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در Importing SPSS Data با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# Importing SPSS Data\n# install.packages(\"haven\")\n# library(haven)\n# read_sav(), read_sas(), read_dta() import SPSS/SAS/Stata files\ncat(\"use haven readers for statistical exchange formats\\n\")",
        "use haven readers for statistical exchange formats",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

    add(851, "Importing SAS Data", "Importing SAS Data یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["Importing SAS Data: توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در Importing SAS Data با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# Importing SAS Data\n# install.packages(\"haven\")\n# library(haven)\n# read_sav(), read_sas(), read_dta() import SPSS/SAS/Stata files\ncat(\"use haven readers for statistical exchange formats\\n\")",
        "use haven readers for statistical exchange formats",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

    add(852, "Importing Stata Data", "Importing Stata Data یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["Importing Stata Data: توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در Importing Stata Data با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# Importing Stata Data\n# install.packages(\"haven\")\n# library(haven)\n# read_sav(), read_sas(), read_dta() import SPSS/SAS/Stata files\ncat(\"use haven readers for statistical exchange formats\\n\")",
        "use haven readers for statistical exchange formats",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

    add(853, "haven Package", "haven Package یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["haven Package: توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در haven Package با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# haven Package\n# install.packages(\"haven\")\n# library(haven)\n# read_sav(), read_sas(), read_dta() import SPSS/SAS/Stata files\ncat(\"use haven readers for statistical exchange formats\\n\")",
        "use haven readers for statistical exchange formats",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

    add(854, "Importing Large Datasets", "Importing Large Datasets یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["Importing Large Datasets: توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در Importing Large Datasets با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# Importing Large Datasets\ncat(\"data.table::fread or readr::read_csv handle large files efficiently\\n\")",
        "data.table::fread or readr::read_csv handle large files efficiently",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

    add(855, "Data Encoding", "Data Encoding یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["Data Encoding: توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در Data Encoding با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# Data Encoding\nf <- tempfile()\nwriteLines(c(\"id;value\", \"1;NA\", \"2;3\"), f)\nr <- read.table(f, header = TRUE, sep = \";\", na.strings = \"NA\", colClasses = c(\"integer\", \"numeric\"))\ncat(sum(is.na(r$value)), typeof(r$id), \"\\n\")\nunlink(f)",
        "1 integer",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

    add(856, "Delimiters", "Delimiters یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["Delimiters: توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در Delimiters با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# Delimiters\nf <- tempfile()\nwriteLines(c(\"a\\tb\", \"1\\t2\"), f)\nr <- read.delim(f)\ncat(names(r), r$a, \"\\n\")\nunlink(f)",
        "a b 1",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

    add(857, "Headers", "Headers یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["Headers: توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در Headers با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# Headers\nf <- tempfile()\nwriteLines(c(\"id;value\", \"1;NA\", \"2;3\"), f)\nr <- read.table(f, header = TRUE, sep = \";\", na.strings = \"NA\", colClasses = c(\"integer\", \"numeric\"))\ncat(sum(is.na(r$value)), typeof(r$id), \"\\n\")\nunlink(f)",
        "1 integer",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

    add(858, "Missing Value Markers", "Missing Value Markers یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["Missing Value Markers: توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در Missing Value Markers با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# Missing Value Markers\nf <- tempfile()\nwriteLines(c(\"id;value\", \"1;NA\", \"2;3\"), f)\nr <- read.table(f, header = TRUE, sep = \";\", na.strings = \"NA\", colClasses = c(\"integer\", \"numeric\"))\ncat(sum(is.na(r$value)), typeof(r$id), \"\\n\")\nunlink(f)",
        "1 integer",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

    add(859, "Column Types", "Column Types یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["Column Types: توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در Column Types با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# Column Types\nf <- tempfile()\nwriteLines(c(\"id;value\", \"1;NA\", \"2;3\"), f)\nr <- read.table(f, header = TRUE, sep = \";\", na.strings = \"NA\", colClasses = c(\"integer\", \"numeric\"))\ncat(sum(is.na(r$value)), typeof(r$id), \"\\n\")\nunlink(f)",
        "1 integer",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

    add(860, "Data Import Errors", "Data Import Errors یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["Data Import Errors: توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در Data Import Errors با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# Data Import Errors\nf <- tempfile(fileext = \".csv.gz\")\ncon <- gzfile(f, \"w\")\nwrite.csv(data.frame(x = 1), con, row.names = FALSE)\nclose(con)\nr <- read.csv(gzfile(f))\ncat(r$x, \"\\n\")\nunlink(f)",
        "1",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

    add(861, "Data Export Options", "Data Export Options یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["Data Export Options: توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در Data Export Options با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# Data Export Options\nf <- tempfile(fileext = \".csv.gz\")\ncon <- gzfile(f, \"w\")\nwrite.csv(data.frame(x = 1), con, row.names = FALSE)\nclose(con)\nr <- read.csv(gzfile(f))\ncat(r$x, \"\\n\")\nunlink(f)",
        "1",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

    add(862, "Compression", "Compression یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["Compression: توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در Compression با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# Compression\nf <- tempfile(fileext = \".csv.gz\")\ncon <- gzfile(f, \"w\")\nwrite.csv(data.frame(x = 1), con, row.names = FALSE)\nclose(con)\nr <- read.csv(gzfile(f))\ncat(r$x, \"\\n\")\nunlink(f)",
        "1",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

    add(863, "Archives", "Archives یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["Archives: توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در Archives با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# Archives\nf <- tempfile(fileext = \".csv.gz\")\ncon <- gzfile(f, \"w\")\nwrite.csv(data.frame(x = 1), con, row.names = FALSE)\nclose(con)\nr <- read.csv(gzfile(f))\ncat(r$x, \"\\n\")\nunlink(f)",
        "1",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

    add(864, "File Connections", "File Connections یکی از درس‌های دورهٔ R است. R داده‌ها را از فایل‌های متنی، اکسل، JSON، XML، پایگاه‌داده و فرمت‌های آماری می‌خواند و به همان شکل‌ها ذخیره می‌کند.",
        ["File Connections: توابع read.table/read.csv/read.delim و write.* برای فایل‌های متنی و readRDS/saveRDS برای اشیای R استفاده می‌شوند.","در File Connections با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","بسته‌های readxl، openxlsx، jsonlite، xml2 و haven قالب‌های خاص را پوشش می‌دهند و تنظیمات encoding، header، sep و na.strings کیفیت ورود داده را تعیین می‌کنند."],
        "# File Connections\nf <- tempfile()\ncon <- file(f, \"w\")\nwriteLines(\"a\", con)\nclose(con)\ncat(file.exists(f), \"\\n\")\nunlink(f)",
        "TRUE",
        "پس از هر ورود داده، ابعاد، نام ستون‌ها، نوع داده‌ها و تعداد NA را بررسی کن و مسیرهای فایل را نسبی و قابل‌حمل نگه دار.");

})();
