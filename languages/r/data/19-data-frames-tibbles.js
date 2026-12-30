(function () {
    const add = rGroup("19. R Data Frames and Tibbles");

    add(695, "R Data Frames", "R Data Frames یکی از درس‌های دورهٔ R است. data frame جدولی از ستون‌های هم‌طول با انواع مستقل است و tibble نسخهٔ مدرن و سخت‌گیرانه‌تر آن در tidyverse است.",
        ["R Data Frames: data.frame() ستون‌ها را ترکیب می‌کند؛ دسترسی با $، [[ ]]، [ ] و subset() انجام می‌شود و الحاق با rbind/cbind یا merge/join صورت می‌گیرد.","در R Data Frames با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tibble چاپ خلاصه‌تر، subsetting سخت‌گیرانه‌تر و عدم تبدیل خودکار رشته به factor دارد و برای کار با dplyr مناسب است."],
        "# R Data Frames\ndf <- data.frame(id = 1:3, name = c(\"a\", \"b\", \"c\"))\ncat(dim(df), names(df), class(df), \"\\n\")",
        "3 2 id name data.frame",
        "برای انتخاب ستون به‌صورت بردار از df$col یا df[[col]] استفاده کن؛ df[col] data frame برمی‌گرداند.");

    add(696, "Creating Data Frames", "Creating Data Frames یکی از درس‌های دورهٔ R است. data frame جدولی از ستون‌های هم‌طول با انواع مستقل است و tibble نسخهٔ مدرن و سخت‌گیرانه‌تر آن در tidyverse است.",
        ["Creating Data Frames: data.frame() ستون‌ها را ترکیب می‌کند؛ دسترسی با $، [[ ]]، [ ] و subset() انجام می‌شود و الحاق با rbind/cbind یا merge/join صورت می‌گیرد.","در Creating Data Frames با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tibble چاپ خلاصه‌تر، subsetting سخت‌گیرانه‌تر و عدم تبدیل خودکار رشته به factor دارد و برای کار با dplyr مناسب است."],
        "# Creating Data Frames\ndf <- data.frame(id = 1:3, name = c(\"a\", \"b\", \"c\"))\ncat(dim(df), names(df), class(df), \"\\n\")",
        "3 2 id name data.frame",
        "برای انتخاب ستون به‌صورت بردار از df$col یا df[[col]] استفاده کن؛ df[col] data frame برمی‌گرداند.");

    add(697, "data.frame()", "data.frame() یکی از درس‌های دورهٔ R است. data frame جدولی از ستون‌های هم‌طول با انواع مستقل است و tibble نسخهٔ مدرن و سخت‌گیرانه‌تر آن در tidyverse است.",
        ["data.frame(): data.frame() ستون‌ها را ترکیب می‌کند؛ دسترسی با $، [[ ]]، [ ] و subset() انجام می‌شود و الحاق با rbind/cbind یا merge/join صورت می‌گیرد.","در data.frame() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tibble چاپ خلاصه‌تر، subsetting سخت‌گیرانه‌تر و عدم تبدیل خودکار رشته به factor دارد و برای کار با dplyr مناسب است."],
        "# data.frame()\ndf <- data.frame(id = 1:3, name = c(\"a\", \"b\", \"c\"))\ncat(dim(df), names(df), class(df), \"\\n\")",
        "3 2 id name data.frame",
        "برای انتخاب ستون به‌صورت بردار از df$col یا df[[col]] استفاده کن؛ df[col] data frame برمی‌گرداند.");

    add(698, "Data Frame Columns", "Data Frame Columns یکی از درس‌های دورهٔ R است. data frame جدولی از ستون‌های هم‌طول با انواع مستقل است و tibble نسخهٔ مدرن و سخت‌گیرانه‌تر آن در tidyverse است.",
        ["Data Frame Columns: data.frame() ستون‌ها را ترکیب می‌کند؛ دسترسی با $، [[ ]]، [ ] و subset() انجام می‌شود و الحاق با rbind/cbind یا merge/join صورت می‌گیرد.","در Data Frame Columns با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tibble چاپ خلاصه‌تر، subsetting سخت‌گیرانه‌تر و عدم تبدیل خودکار رشته به factor دارد و برای کار با dplyr مناسب است."],
        "# Data Frame Columns\ndf <- data.frame(x = 1:3, y = 4:6)\ncat(df$x, unlist(df[2, ]), \"\\n\")",
        "1 2 3 2 5",
        "برای انتخاب ستون به‌صورت بردار از df$col یا df[[col]] استفاده کن؛ df[col] data frame برمی‌گرداند.");

    add(699, "Data Frame Rows", "Data Frame Rows یکی از درس‌های دورهٔ R است. data frame جدولی از ستون‌های هم‌طول با انواع مستقل است و tibble نسخهٔ مدرن و سخت‌گیرانه‌تر آن در tidyverse است.",
        ["Data Frame Rows: data.frame() ستون‌ها را ترکیب می‌کند؛ دسترسی با $، [[ ]]، [ ] و subset() انجام می‌شود و الحاق با rbind/cbind یا merge/join صورت می‌گیرد.","در Data Frame Rows با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tibble چاپ خلاصه‌تر، subsetting سخت‌گیرانه‌تر و عدم تبدیل خودکار رشته به factor دارد و برای کار با dplyr مناسب است."],
        "# Data Frame Rows\ndf <- data.frame(x = 1:3, y = 4:6)\ncat(df$x, unlist(df[2, ]), \"\\n\")",
        "1 2 3 2 5",
        "برای انتخاب ستون به‌صورت بردار از df$col یا df[[col]] استفاده کن؛ df[col] data frame برمی‌گرداند.");

    add(700, "Column Names", "Column Names یکی از درس‌های دورهٔ R است. data frame جدولی از ستون‌های هم‌طول با انواع مستقل است و tibble نسخهٔ مدرن و سخت‌گیرانه‌تر آن در tidyverse است.",
        ["Column Names: data.frame() ستون‌ها را ترکیب می‌کند؛ دسترسی با $، [[ ]]، [ ] و subset() انجام می‌شود و الحاق با rbind/cbind یا merge/join صورت می‌گیرد.","در Column Names با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tibble چاپ خلاصه‌تر، subsetting سخت‌گیرانه‌تر و عدم تبدیل خودکار رشته به factor دارد و برای کار با dplyr مناسب است."],
        "# Column Names\ndf <- data.frame(x = 1, y = 2)\ncolnames(df) <- c(\"a\", \"b\")\ncat(names(df), \"\\n\")",
        "a b",
        "برای انتخاب ستون به‌صورت بردار از df$col یا df[[col]] استفاده کن؛ df[col] data frame برمی‌گرداند.");

    add(701, "Row Names", "Row Names یکی از درس‌های دورهٔ R است. data frame جدولی از ستون‌های هم‌طول با انواع مستقل است و tibble نسخهٔ مدرن و سخت‌گیرانه‌تر آن در tidyverse است.",
        ["Row Names: data.frame() ستون‌ها را ترکیب می‌کند؛ دسترسی با $، [[ ]]، [ ] و subset() انجام می‌شود و الحاق با rbind/cbind یا merge/join صورت می‌گیرد.","در Row Names با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tibble چاپ خلاصه‌تر، subsetting سخت‌گیرانه‌تر و عدم تبدیل خودکار رشته به factor دارد و برای کار با dplyr مناسب است."],
        "# Row Names\ndf <- data.frame(x = 1:2)\nrownames(df) <- c(\"r1\", \"r2\")\ncat(rownames(df), \"\\n\")",
        "r1 r2",
        "برای انتخاب ستون به‌صورت بردار از df$col یا df[[col]] استفاده کن؛ df[col] data frame برمی‌گرداند.");

    add(702, "Data Frame Dimensions", "Data Frame Dimensions یکی از درس‌های دورهٔ R است. data frame جدولی از ستون‌های هم‌طول با انواع مستقل است و tibble نسخهٔ مدرن و سخت‌گیرانه‌تر آن در tidyverse است.",
        ["Data Frame Dimensions: data.frame() ستون‌ها را ترکیب می‌کند؛ دسترسی با $، [[ ]]، [ ] و subset() انجام می‌شود و الحاق با rbind/cbind یا merge/join صورت می‌گیرد.","در Data Frame Dimensions با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tibble چاپ خلاصه‌تر، subsetting سخت‌گیرانه‌تر و عدم تبدیل خودکار رشته به factor دارد و برای کار با dplyr مناسب است."],
        "# Data Frame Dimensions\ndf <- data.frame(x = 1:3, y = c(4, 5, 6))\ncat(nrow(df), ncol(df), dim(df), \"\\n\")\ncat(names(df), rownames(df), \"\\n\")",
        "3 2 3 2\nx y 1 2 3",
        "برای انتخاب ستون به‌صورت بردار از df$col یا df[[col]] استفاده کن؛ df[col] data frame برمی‌گرداند.");

    add(703, "nrow()", "nrow() یکی از درس‌های دورهٔ R است. data frame جدولی از ستون‌های هم‌طول با انواع مستقل است و tibble نسخهٔ مدرن و سخت‌گیرانه‌تر آن در tidyverse است.",
        ["nrow(): data.frame() ستون‌ها را ترکیب می‌کند؛ دسترسی با $، [[ ]]، [ ] و subset() انجام می‌شود و الحاق با rbind/cbind یا merge/join صورت می‌گیرد.","در nrow() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tibble چاپ خلاصه‌تر، subsetting سخت‌گیرانه‌تر و عدم تبدیل خودکار رشته به factor دارد و برای کار با dplyr مناسب است."],
        "# nrow()\ndf <- data.frame(x = 1:3, y = c(4, 5, 6))\ncat(nrow(df), ncol(df), dim(df), \"\\n\")\ncat(names(df), rownames(df), \"\\n\")",
        "3 2 3 2\nx y 1 2 3",
        "برای انتخاب ستون به‌صورت بردار از df$col یا df[[col]] استفاده کن؛ df[col] data frame برمی‌گرداند.");

    add(704, "ncol()", "ncol() یکی از درس‌های دورهٔ R است. data frame جدولی از ستون‌های هم‌طول با انواع مستقل است و tibble نسخهٔ مدرن و سخت‌گیرانه‌تر آن در tidyverse است.",
        ["ncol(): data.frame() ستون‌ها را ترکیب می‌کند؛ دسترسی با $، [[ ]]، [ ] و subset() انجام می‌شود و الحاق با rbind/cbind یا merge/join صورت می‌گیرد.","در ncol() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tibble چاپ خلاصه‌تر، subsetting سخت‌گیرانه‌تر و عدم تبدیل خودکار رشته به factor دارد و برای کار با dplyr مناسب است."],
        "# ncol()\ndf <- data.frame(x = 1:3, y = c(4, 5, 6))\ncat(nrow(df), ncol(df), dim(df), \"\\n\")\ncat(names(df), rownames(df), \"\\n\")",
        "3 2 3 2\nx y 1 2 3",
        "برای انتخاب ستون به‌صورت بردار از df$col یا df[[col]] استفاده کن؛ df[col] data frame برمی‌گرداند.");

    add(705, "dim()", "dim() یکی از درس‌های دورهٔ R است. data frame جدولی از ستون‌های هم‌طول با انواع مستقل است و tibble نسخهٔ مدرن و سخت‌گیرانه‌تر آن در tidyverse است.",
        ["dim(): data.frame() ستون‌ها را ترکیب می‌کند؛ دسترسی با $، [[ ]]، [ ] و subset() انجام می‌شود و الحاق با rbind/cbind یا merge/join صورت می‌گیرد.","در dim() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tibble چاپ خلاصه‌تر، subsetting سخت‌گیرانه‌تر و عدم تبدیل خودکار رشته به factor دارد و برای کار با dplyr مناسب است."],
        "# dim()\ndf <- data.frame(x = 1:3, y = c(4, 5, 6))\ncat(nrow(df), ncol(df), dim(df), \"\\n\")\ncat(names(df), rownames(df), \"\\n\")",
        "3 2 3 2\nx y 1 2 3",
        "برای انتخاب ستون به‌صورت بردار از df$col یا df[[col]] استفاده کن؛ df[col] data frame برمی‌گرداند.");

    add(706, "names()", "names() یکی از درس‌های دورهٔ R است. data frame جدولی از ستون‌های هم‌طول با انواع مستقل است و tibble نسخهٔ مدرن و سخت‌گیرانه‌تر آن در tidyverse است.",
        ["names(): data.frame() ستون‌ها را ترکیب می‌کند؛ دسترسی با $، [[ ]]، [ ] و subset() انجام می‌شود و الحاق با rbind/cbind یا merge/join صورت می‌گیرد.","در names() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tibble چاپ خلاصه‌تر، subsetting سخت‌گیرانه‌تر و عدم تبدیل خودکار رشته به factor دارد و برای کار با dplyr مناسب است."],
        "# names()\ndf <- data.frame(x = 1:3, y = c(4, 5, 6))\ncat(nrow(df), ncol(df), dim(df), \"\\n\")\ncat(names(df), rownames(df), \"\\n\")",
        "3 2 3 2\nx y 1 2 3",
        "برای انتخاب ستون به‌صورت بردار از df$col یا df[[col]] استفاده کن؛ df[col] data frame برمی‌گرداند.");

    add(707, "rownames()", "rownames() یکی از درس‌های دورهٔ R است. data frame جدولی از ستون‌های هم‌طول با انواع مستقل است و tibble نسخهٔ مدرن و سخت‌گیرانه‌تر آن در tidyverse است.",
        ["rownames(): data.frame() ستون‌ها را ترکیب می‌کند؛ دسترسی با $، [[ ]]، [ ] و subset() انجام می‌شود و الحاق با rbind/cbind یا merge/join صورت می‌گیرد.","در rownames() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tibble چاپ خلاصه‌تر، subsetting سخت‌گیرانه‌تر و عدم تبدیل خودکار رشته به factor دارد و برای کار با dplyr مناسب است."],
        "# rownames()\ndf <- data.frame(x = 1:3, y = c(4, 5, 6))\ncat(nrow(df), ncol(df), dim(df), \"\\n\")\ncat(names(df), rownames(df), \"\\n\")",
        "3 2 3 2\nx y 1 2 3",
        "برای انتخاب ستون به‌صورت بردار از df$col یا df[[col]] استفاده کن؛ df[col] data frame برمی‌گرداند.");

    add(708, "colnames()", "colnames() یکی از درس‌های دورهٔ R است. data frame جدولی از ستون‌های هم‌طول با انواع مستقل است و tibble نسخهٔ مدرن و سخت‌گیرانه‌تر آن در tidyverse است.",
        ["colnames(): data.frame() ستون‌ها را ترکیب می‌کند؛ دسترسی با $، [[ ]]، [ ] و subset() انجام می‌شود و الحاق با rbind/cbind یا merge/join صورت می‌گیرد.","در colnames() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tibble چاپ خلاصه‌تر، subsetting سخت‌گیرانه‌تر و عدم تبدیل خودکار رشته به factor دارد و برای کار با dplyr مناسب است."],
        "# colnames()\ndf <- data.frame(x = 1:3, y = c(4, 5, 6))\ncat(nrow(df), ncol(df), dim(df), \"\\n\")\ncat(names(df), rownames(df), \"\\n\")",
        "3 2 3 2\nx y 1 2 3",
        "برای انتخاب ستون به‌صورت بردار از df$col یا df[[col]] استفاده کن؛ df[col] data frame برمی‌گرداند.");

    add(709, "Accessing Data Frame Columns", "Accessing Data Frame Columns یکی از درس‌های دورهٔ R است. data frame جدولی از ستون‌های هم‌طول با انواع مستقل است و tibble نسخهٔ مدرن و سخت‌گیرانه‌تر آن در tidyverse است.",
        ["Accessing Data Frame Columns: data.frame() ستون‌ها را ترکیب می‌کند؛ دسترسی با $، [[ ]]، [ ] و subset() انجام می‌شود و الحاق با rbind/cbind یا merge/join صورت می‌گیرد.","در Accessing Data Frame Columns با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tibble چاپ خلاصه‌تر، subsetting سخت‌گیرانه‌تر و عدم تبدیل خودکار رشته به factor دارد و برای کار با dplyr مناسب است."],
        "# Accessing Data Frame Columns\ndf <- data.frame(x = 1:3, y = 4:6)\ncat(df$x, unlist(df[2, ]), \"\\n\")",
        "1 2 3 2 5",
        "برای انتخاب ستون به‌صورت بردار از df$col یا df[[col]] استفاده کن؛ df[col] data frame برمی‌گرداند.");

    add(710, "Dollar Sign Access", "Dollar Sign Access یکی از درس‌های دورهٔ R است. data frame جدولی از ستون‌های هم‌طول با انواع مستقل است و tibble نسخهٔ مدرن و سخت‌گیرانه‌تر آن در tidyverse است.",
        ["Dollar Sign Access: data.frame() ستون‌ها را ترکیب می‌کند؛ دسترسی با $، [[ ]]، [ ] و subset() انجام می‌شود و الحاق با rbind/cbind یا merge/join صورت می‌گیرد.","در Dollar Sign Access با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tibble چاپ خلاصه‌تر، subsetting سخت‌گیرانه‌تر و عدم تبدیل خودکار رشته به factor دارد و برای کار با dplyr مناسب است."],
        "# Dollar Sign Access\ndf <- data.frame(price = c(10, 20))\ncat(df$price, \"\\n\")",
        "10 20",
        "برای انتخاب ستون به‌صورت بردار از df$col یا df[[col]] استفاده کن؛ df[col] data frame برمی‌گرداند.");

    add(711, "Bracket Access", "Bracket Access یکی از درس‌های دورهٔ R است. data frame جدولی از ستون‌های هم‌طول با انواع مستقل است و tibble نسخهٔ مدرن و سخت‌گیرانه‌تر آن در tidyverse است.",
        ["Bracket Access: data.frame() ستون‌ها را ترکیب می‌کند؛ دسترسی با $، [[ ]]، [ ] و subset() انجام می‌شود و الحاق با rbind/cbind یا merge/join صورت می‌گیرد.","در Bracket Access با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tibble چاپ خلاصه‌تر، subsetting سخت‌گیرانه‌تر و عدم تبدیل خودکار رشته به factor دارد و برای کار با dplyr مناسب است."],
        "# Bracket Access\ndf <- data.frame(a = 1:2, b = 3:4)\ncat(df[[\"b\"]], class(df[\"b\"]), \"\\n\")",
        "3 4 data.frame",
        "برای انتخاب ستون به‌صورت بردار از df$col یا df[[col]] استفاده کن؛ df[col] data frame برمی‌گرداند.");

    add(712, "Double Bracket Access", "Double Bracket Access یکی از درس‌های دورهٔ R است. data frame جدولی از ستون‌های هم‌طول با انواع مستقل است و tibble نسخهٔ مدرن و سخت‌گیرانه‌تر آن در tidyverse است.",
        ["Double Bracket Access: data.frame() ستون‌ها را ترکیب می‌کند؛ دسترسی با $، [[ ]]، [ ] و subset() انجام می‌شود و الحاق با rbind/cbind یا merge/join صورت می‌گیرد.","در Double Bracket Access با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tibble چاپ خلاصه‌تر، subsetting سخت‌گیرانه‌تر و عدم تبدیل خودکار رشته به factor دارد و برای کار با dplyr مناسب است."],
        "# Double Bracket Access\ndf <- data.frame(a = 1:2, b = 3:4)\ncat(df[[\"b\"]], class(df[\"b\"]), \"\\n\")",
        "3 4 data.frame",
        "برای انتخاب ستون به‌صورت بردار از df$col یا df[[col]] استفاده کن؛ df[col] data frame برمی‌گرداند.");

    add(713, "Data Frame Row Selection", "Data Frame Row Selection یکی از درس‌های دورهٔ R است. data frame جدولی از ستون‌های هم‌طول با انواع مستقل است و tibble نسخهٔ مدرن و سخت‌گیرانه‌تر آن در tidyverse است.",
        ["Data Frame Row Selection: data.frame() ستون‌ها را ترکیب می‌کند؛ دسترسی با $، [[ ]]، [ ] و subset() انجام می‌شود و الحاق با rbind/cbind یا merge/join صورت می‌گیرد.","در Data Frame Row Selection با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tibble چاپ خلاصه‌تر، subsetting سخت‌گیرانه‌تر و عدم تبدیل خودکار رشته به factor دارد و برای کار با dplyr مناسب است."],
        "# Data Frame Row Selection\ndf <- data.frame(a = 1:3, b = c(10, 20, 30))\ncat(df[df$a > 1, \"b\"], \"\\n\")\ncat(unlist(df[1:2, ]), \"\\n\")",
        "20 30\n1 2 10 20",
        "برای انتخاب ستون به‌صورت بردار از df$col یا df[[col]] استفاده کن؛ df[col] data frame برمی‌گرداند.");

    add(714, "Data Frame Column Selection", "Data Frame Column Selection یکی از درس‌های دورهٔ R است. data frame جدولی از ستون‌های هم‌طول با انواع مستقل است و tibble نسخهٔ مدرن و سخت‌گیرانه‌تر آن در tidyverse است.",
        ["Data Frame Column Selection: data.frame() ستون‌ها را ترکیب می‌کند؛ دسترسی با $، [[ ]]، [ ] و subset() انجام می‌شود و الحاق با rbind/cbind یا merge/join صورت می‌گیرد.","در Data Frame Column Selection با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tibble چاپ خلاصه‌تر، subsetting سخت‌گیرانه‌تر و عدم تبدیل خودکار رشته به factor دارد و برای کار با dplyr مناسب است."],
        "# Data Frame Column Selection\ndf <- data.frame(a = 1:3, b = c(10, 20, 30))\ncat(df[df$a > 1, \"b\"], \"\\n\")\ncat(unlist(df[1:2, ]), \"\\n\")",
        "20 30\n1 2 10 20",
        "برای انتخاب ستون به‌صورت بردار از df$col یا df[[col]] استفاده کن؛ df[col] data frame برمی‌گرداند.");

    add(715, "Data Frame Subsetting", "Data Frame Subsetting یکی از درس‌های دورهٔ R است. data frame جدولی از ستون‌های هم‌طول با انواع مستقل است و tibble نسخهٔ مدرن و سخت‌گیرانه‌تر آن در tidyverse است.",
        ["Data Frame Subsetting: data.frame() ستون‌ها را ترکیب می‌کند؛ دسترسی با $، [[ ]]، [ ] و subset() انجام می‌شود و الحاق با rbind/cbind یا merge/join صورت می‌گیرد.","در Data Frame Subsetting با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tibble چاپ خلاصه‌تر، subsetting سخت‌گیرانه‌تر و عدم تبدیل خودکار رشته به factor دارد و برای کار با dplyr مناسب است."],
        "# Data Frame Subsetting\ndf <- data.frame(a = 1:3, b = c(10, 20, 30))\ncat(df[df$a > 1, \"b\"], \"\\n\")\ncat(unlist(df[1:2, ]), \"\\n\")",
        "20 30\n1 2 10 20",
        "برای انتخاب ستون به‌صورت بردار از df$col یا df[[col]] استفاده کن؛ df[col] data frame برمی‌گرداند.");

    add(716, "subset()", "subset() یکی از درس‌های دورهٔ R است. data frame جدولی از ستون‌های هم‌طول با انواع مستقل است و tibble نسخهٔ مدرن و سخت‌گیرانه‌تر آن در tidyverse است.",
        ["subset(): data.frame() ستون‌ها را ترکیب می‌کند؛ دسترسی با $، [[ ]]، [ ] و subset() انجام می‌شود و الحاق با rbind/cbind یا merge/join صورت می‌گیرد.","در subset() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tibble چاپ خلاصه‌تر، subsetting سخت‌گیرانه‌تر و عدم تبدیل خودکار رشته به factor دارد و برای کار با dplyr مناسب است."],
        "# subset()\ndf <- data.frame(a = 1:3, b = 4:6)\ncat(subset(df, a >= 2)$b, \"\\n\")",
        "5 6",
        "برای انتخاب ستون به‌صورت بردار از df$col یا df[[col]] استفاده کن؛ df[col] data frame برمی‌گرداند.");

    add(717, "Data Frame Filtering", "Data Frame Filtering یکی از درس‌های دورهٔ R است. data frame جدولی از ستون‌های هم‌طول با انواع مستقل است و tibble نسخهٔ مدرن و سخت‌گیرانه‌تر آن در tidyverse است.",
        ["Data Frame Filtering: data.frame() ستون‌ها را ترکیب می‌کند؛ دسترسی با $، [[ ]]، [ ] و subset() انجام می‌شود و الحاق با rbind/cbind یا merge/join صورت می‌گیرد.","در Data Frame Filtering با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tibble چاپ خلاصه‌تر، subsetting سخت‌گیرانه‌تر و عدم تبدیل خودکار رشته به factor دارد و برای کار با dplyr مناسب است."],
        "# Data Frame Filtering\ndf <- data.frame(name = c(\"a\", \"b\", \"c\"), score = c(12, 18, 9))\ncat(df[df$score >= 12, \"name\"], \"\\n\")",
        "a b",
        "برای انتخاب ستون به‌صورت بردار از df$col یا df[[col]] استفاده کن؛ df[col] data frame برمی‌گرداند.");

    add(718, "Data Frame Sorting", "Data Frame Sorting یکی از درس‌های دورهٔ R است. data frame جدولی از ستون‌های هم‌طول با انواع مستقل است و tibble نسخهٔ مدرن و سخت‌گیرانه‌تر آن در tidyverse است.",
        ["Data Frame Sorting: data.frame() ستون‌ها را ترکیب می‌کند؛ دسترسی با $، [[ ]]، [ ] و subset() انجام می‌شود و الحاق با rbind/cbind یا merge/join صورت می‌گیرد.","در Data Frame Sorting با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tibble چاپ خلاصه‌تر، subsetting سخت‌گیرانه‌تر و عدم تبدیل خودکار رشته به factor دارد و برای کار با dplyr مناسب است."],
        "# Data Frame Sorting\ndf <- data.frame(name = c(\"a\", \"b\"), score = c(18, 12))\nprint(df[order(df$score), ])",
        "  name score\n2    b    12\n1    a    18",
        "برای انتخاب ستون به‌صورت بردار از df$col یا df[[col]] استفاده کن؛ df[col] data frame برمی‌گرداند.");

    add(719, "order()", "order() یکی از درس‌های دورهٔ R است. data frame جدولی از ستون‌های هم‌طول با انواع مستقل است و tibble نسخهٔ مدرن و سخت‌گیرانه‌تر آن در tidyverse است.",
        ["order(): data.frame() ستون‌ها را ترکیب می‌کند؛ دسترسی با $، [[ ]]، [ ] و subset() انجام می‌شود و الحاق با rbind/cbind یا merge/join صورت می‌گیرد.","در order() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tibble چاپ خلاصه‌تر، subsetting سخت‌گیرانه‌تر و عدم تبدیل خودکار رشته به factor دارد و برای کار با dplyr مناسب است."],
        "# order()\ndf <- data.frame(name = c(\"a\", \"b\"), score = c(18, 12))\nprint(df[order(df$score), ])",
        "  name score\n2    b    12\n1    a    18",
        "برای انتخاب ستون به‌صورت بردار از df$col یا df[[col]] استفاده کن؛ df[col] data frame برمی‌گرداند.");

    add(720, "Data Frame Modification", "Data Frame Modification یکی از درس‌های دورهٔ R است. data frame جدولی از ستون‌های هم‌طول با انواع مستقل است و tibble نسخهٔ مدرن و سخت‌گیرانه‌تر آن در tidyverse است.",
        ["Data Frame Modification: data.frame() ستون‌ها را ترکیب می‌کند؛ دسترسی با $، [[ ]]، [ ] و subset() انجام می‌شود و الحاق با rbind/cbind یا merge/join صورت می‌گیرد.","در Data Frame Modification با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tibble چاپ خلاصه‌تر، subsetting سخت‌گیرانه‌تر و عدم تبدیل خودکار رشته به factor دارد و برای کار با dplyr مناسب است."],
        "# Data Frame Modification\ndf <- data.frame(a = 1:2)\ndf$b <- 3:4\ndf$a <- NULL\ncat(names(df), \"\\n\")",
        "b",
        "برای انتخاب ستون به‌صورت بردار از df$col یا df[[col]] استفاده کن؛ df[col] data frame برمی‌گرداند.");

    add(721, "Adding Columns", "Adding Columns یکی از درس‌های دورهٔ R است. data frame جدولی از ستون‌های هم‌طول با انواع مستقل است و tibble نسخهٔ مدرن و سخت‌گیرانه‌تر آن در tidyverse است.",
        ["Adding Columns: data.frame() ستون‌ها را ترکیب می‌کند؛ دسترسی با $، [[ ]]، [ ] و subset() انجام می‌شود و الحاق با rbind/cbind یا merge/join صورت می‌گیرد.","در Adding Columns با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tibble چاپ خلاصه‌تر، subsetting سخت‌گیرانه‌تر و عدم تبدیل خودکار رشته به factor دارد و برای کار با dplyr مناسب است."],
        "# Adding Columns\ndf <- data.frame(a = 1:2)\ndf$b <- 3:4\ndf$a <- NULL\ncat(names(df), \"\\n\")",
        "b",
        "برای انتخاب ستون به‌صورت بردار از df$col یا df[[col]] استفاده کن؛ df[col] data frame برمی‌گرداند.");

    add(722, "Removing Columns", "Removing Columns یکی از درس‌های دورهٔ R است. data frame جدولی از ستون‌های هم‌طول با انواع مستقل است و tibble نسخهٔ مدرن و سخت‌گیرانه‌تر آن در tidyverse است.",
        ["Removing Columns: data.frame() ستون‌ها را ترکیب می‌کند؛ دسترسی با $، [[ ]]، [ ] و subset() انجام می‌شود و الحاق با rbind/cbind یا merge/join صورت می‌گیرد.","در Removing Columns با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tibble چاپ خلاصه‌تر، subsetting سخت‌گیرانه‌تر و عدم تبدیل خودکار رشته به factor دارد و برای کار با dplyr مناسب است."],
        "# Removing Columns\ndf <- data.frame(a = 1:2)\ndf$b <- 3:4\ndf$a <- NULL\ncat(names(df), \"\\n\")",
        "b",
        "برای انتخاب ستون به‌صورت بردار از df$col یا df[[col]] استفاده کن؛ df[col] data frame برمی‌گرداند.");

    add(723, "Adding Rows", "Adding Rows یکی از درس‌های دورهٔ R است. data frame جدولی از ستون‌های هم‌طول با انواع مستقل است و tibble نسخهٔ مدرن و سخت‌گیرانه‌تر آن در tidyverse است.",
        ["Adding Rows: data.frame() ستون‌ها را ترکیب می‌کند؛ دسترسی با $، [[ ]]، [ ] و subset() انجام می‌شود و الحاق با rbind/cbind یا merge/join صورت می‌گیرد.","در Adding Rows با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tibble چاپ خلاصه‌تر، subsetting سخت‌گیرانه‌تر و عدم تبدیل خودکار رشته به factor دارد و برای کار با dplyr مناسب است."],
        "# Adding Rows\ndf <- data.frame(a = 1:2, b = 3:4)\ndf <- rbind(df, data.frame(a = 3, b = 5))\ndf <- cbind(df, c = 6:8)\ndf <- df[-2, ]\ncat(dim(df), \"\\n\")",
        "2 3",
        "برای انتخاب ستون به‌صورت بردار از df$col یا df[[col]] استفاده کن؛ df[col] data frame برمی‌گرداند.");

    add(724, "Removing Rows", "Removing Rows یکی از درس‌های دورهٔ R است. data frame جدولی از ستون‌های هم‌طول با انواع مستقل است و tibble نسخهٔ مدرن و سخت‌گیرانه‌تر آن در tidyverse است.",
        ["Removing Rows: data.frame() ستون‌ها را ترکیب می‌کند؛ دسترسی با $، [[ ]]، [ ] و subset() انجام می‌شود و الحاق با rbind/cbind یا merge/join صورت می‌گیرد.","در Removing Rows با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tibble چاپ خلاصه‌تر، subsetting سخت‌گیرانه‌تر و عدم تبدیل خودکار رشته به factor دارد و برای کار با dplyr مناسب است."],
        "# Removing Rows\ndf <- data.frame(a = 1:2, b = 3:4)\ndf <- rbind(df, data.frame(a = 3, b = 5))\ndf <- cbind(df, c = 6:8)\ndf <- df[-2, ]\ncat(dim(df), \"\\n\")",
        "2 3",
        "برای انتخاب ستون به‌صورت بردار از df$col یا df[[col]] استفاده کن؛ df[col] data frame برمی‌گرداند.");

    add(725, "rbind()", "rbind() یکی از درس‌های دورهٔ R است. data frame جدولی از ستون‌های هم‌طول با انواع مستقل است و tibble نسخهٔ مدرن و سخت‌گیرانه‌تر آن در tidyverse است.",
        ["rbind(): data.frame() ستون‌ها را ترکیب می‌کند؛ دسترسی با $، [[ ]]، [ ] و subset() انجام می‌شود و الحاق با rbind/cbind یا merge/join صورت می‌گیرد.","در rbind() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tibble چاپ خلاصه‌تر، subsetting سخت‌گیرانه‌تر و عدم تبدیل خودکار رشته به factor دارد و برای کار با dplyr مناسب است."],
        "# rbind()\ndf <- data.frame(a = 1:2, b = 3:4)\ndf <- rbind(df, data.frame(a = 3, b = 5))\ndf <- cbind(df, c = 6:8)\ndf <- df[-2, ]\ncat(dim(df), \"\\n\")",
        "2 3",
        "برای انتخاب ستون به‌صورت بردار از df$col یا df[[col]] استفاده کن؛ df[col] data frame برمی‌گرداند.");

    add(726, "cbind()", "cbind() یکی از درس‌های دورهٔ R است. data frame جدولی از ستون‌های هم‌طول با انواع مستقل است و tibble نسخهٔ مدرن و سخت‌گیرانه‌تر آن در tidyverse است.",
        ["cbind(): data.frame() ستون‌ها را ترکیب می‌کند؛ دسترسی با $، [[ ]]، [ ] و subset() انجام می‌شود و الحاق با rbind/cbind یا merge/join صورت می‌گیرد.","در cbind() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tibble چاپ خلاصه‌تر، subsetting سخت‌گیرانه‌تر و عدم تبدیل خودکار رشته به factor دارد و برای کار با dplyr مناسب است."],
        "# cbind()\ndf <- data.frame(a = 1:2, b = 3:4)\ndf <- rbind(df, data.frame(a = 3, b = 5))\ndf <- cbind(df, c = 6:8)\ndf <- df[-2, ]\ncat(dim(df), \"\\n\")",
        "2 3",
        "برای انتخاب ستون به‌صورت بردار از df$col یا df[[col]] استفاده کن؛ df[col] data frame برمی‌گرداند.");

    add(727, "merge()", "merge() یکی از درس‌های دورهٔ R است. data frame جدولی از ستون‌های هم‌طول با انواع مستقل است و tibble نسخهٔ مدرن و سخت‌گیرانه‌تر آن در tidyverse است.",
        ["merge(): data.frame() ستون‌ها را ترکیب می‌کند؛ دسترسی با $، [[ ]]، [ ] و subset() انجام می‌شود و الحاق با rbind/cbind یا merge/join صورت می‌گیرد.","در merge() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tibble چاپ خلاصه‌تر، subsetting سخت‌گیرانه‌تر و عدم تبدیل خودکار رشته به factor دارد و برای کار با dplyr مناسب است."],
        "# merge()\na <- data.frame(id = 1:2, x = c(\"a\", \"b\"))\nb <- data.frame(id = 2:3, y = c(10, 20))\nm <- merge(a, b, by = \"id\")\ncat(m$id, m$x, m$y, \"\\n\")",
        "2 b 10",
        "برای انتخاب ستون به‌صورت بردار از df$col یا df[[col]] استفاده کن؛ df[col] data frame برمی‌گرداند.");

    add(728, "Data Frame Joining", "Data Frame Joining یکی از درس‌های دورهٔ R است. data frame جدولی از ستون‌های هم‌طول با انواع مستقل است و tibble نسخهٔ مدرن و سخت‌گیرانه‌تر آن در tidyverse است.",
        ["Data Frame Joining: data.frame() ستون‌ها را ترکیب می‌کند؛ دسترسی با $، [[ ]]، [ ] و subset() انجام می‌شود و الحاق با rbind/cbind یا merge/join صورت می‌گیرد.","در Data Frame Joining با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tibble چاپ خلاصه‌تر، subsetting سخت‌گیرانه‌تر و عدم تبدیل خودکار رشته به factor دارد و برای کار با dplyr مناسب است."],
        "# Data Frame Joining\na <- data.frame(id = 1:2, x = c(\"a\", \"b\"))\nb <- data.frame(id = 2:3, y = c(10, 20))\nm <- merge(a, b, by = \"id\")\ncat(m$id, m$x, m$y, \"\\n\")",
        "2 b 10",
        "برای انتخاب ستون به‌صورت بردار از df$col یا df[[col]] استفاده کن؛ df[col] data frame برمی‌گرداند.");

    add(729, "Data Frame Merging", "Data Frame Merging یکی از درس‌های دورهٔ R است. data frame جدولی از ستون‌های هم‌طول با انواع مستقل است و tibble نسخهٔ مدرن و سخت‌گیرانه‌تر آن در tidyverse است.",
        ["Data Frame Merging: data.frame() ستون‌ها را ترکیب می‌کند؛ دسترسی با $، [[ ]]، [ ] و subset() انجام می‌شود و الحاق با rbind/cbind یا merge/join صورت می‌گیرد.","در Data Frame Merging با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tibble چاپ خلاصه‌تر، subsetting سخت‌گیرانه‌تر و عدم تبدیل خودکار رشته به factor دارد و برای کار با dplyr مناسب است."],
        "# Data Frame Merging\na <- data.frame(id = 1:2, x = c(\"a\", \"b\"))\nb <- data.frame(id = 2:3, y = c(10, 20))\nm <- merge(a, b, by = \"id\")\ncat(m$id, m$x, m$y, \"\\n\")",
        "2 b 10",
        "برای انتخاب ستون به‌صورت بردار از df$col یا df[[col]] استفاده کن؛ df[col] data frame برمی‌گرداند.");

    add(730, "Data Frame Reshaping", "Data Frame Reshaping یکی از درس‌های دورهٔ R است. data frame جدولی از ستون‌های هم‌طول با انواع مستقل است و tibble نسخهٔ مدرن و سخت‌گیرانه‌تر آن در tidyverse است.",
        ["Data Frame Reshaping: data.frame() ستون‌ها را ترکیب می‌کند؛ دسترسی با $، [[ ]]، [ ] و subset() انجام می‌شود و الحاق با rbind/cbind یا merge/join صورت می‌گیرد.","در Data Frame Reshaping با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tibble چاپ خلاصه‌تر، subsetting سخت‌گیرانه‌تر و عدم تبدیل خودکار رشته به factor دارد و برای کار با dplyr مناسب است."],
        "# Data Frame Reshaping\ndf <- data.frame(id = 1:2, a = c(10, 20), b = c(30, 40))\nlong <- reshape(df, varying = c(\"a\", \"b\"), v.names = \"value\", timevar = \"col\", times = c(\"a\", \"b\"), direction = \"long\")\ncat(nrow(long), \"\\n\")",
        "4",
        "برای انتخاب ستون به‌صورت بردار از df$col یا df[[col]] استفاده کن؛ df[col] data frame برمی‌گرداند.");

    add(731, "Data Frame Summary", "Data Frame Summary یکی از درس‌های دورهٔ R است. data frame جدولی از ستون‌های هم‌طول با انواع مستقل است و tibble نسخهٔ مدرن و سخت‌گیرانه‌تر آن در tidyverse است.",
        ["Data Frame Summary: data.frame() ستون‌ها را ترکیب می‌کند؛ دسترسی با $، [[ ]]، [ ] و subset() انجام می‌شود و الحاق با rbind/cbind یا merge/join صورت می‌گیرد.","در Data Frame Summary با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tibble چاپ خلاصه‌تر، subsetting سخت‌گیرانه‌تر و عدم تبدیل خودکار رشته به factor دارد و برای کار با dplyr مناسب است."],
        "# Data Frame Summary\ndf <- data.frame(x = 1:3, y = c(4, 5, 6))\ncat(nrow(df), ncol(df), dim(df), \"\\n\")\ncat(names(df), rownames(df), \"\\n\")",
        "3 2 3 2\nx y 1 2 3",
        "برای انتخاب ستون به‌صورت بردار از df$col یا df[[col]] استفاده کن؛ df[col] data frame برمی‌گرداند.");

    add(732, "summary()", "summary() یکی از درس‌های دورهٔ R است. data frame جدولی از ستون‌های هم‌طول با انواع مستقل است و tibble نسخهٔ مدرن و سخت‌گیرانه‌تر آن در tidyverse است.",
        ["summary(): data.frame() ستون‌ها را ترکیب می‌کند؛ دسترسی با $، [[ ]]، [ ] و subset() انجام می‌شود و الحاق با rbind/cbind یا merge/join صورت می‌گیرد.","در summary() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tibble چاپ خلاصه‌تر، subsetting سخت‌گیرانه‌تر و عدم تبدیل خودکار رشته به factor دارد و برای کار با dplyr مناسب است."],
        "# summary()\ndf <- data.frame(x = c(1, 2, 100))\ncat(summary(df$x)[\"Median\"], \"\\n\")",
        "2",
        "برای انتخاب ستون به‌صورت بردار از df$col یا df[[col]] استفاده کن؛ df[col] data frame برمی‌گرداند.");

    add(733, "str()", "str() یکی از درس‌های دورهٔ R است. data frame جدولی از ستون‌های هم‌طول با انواع مستقل است و tibble نسخهٔ مدرن و سخت‌گیرانه‌تر آن در tidyverse است.",
        ["str(): data.frame() ستون‌ها را ترکیب می‌کند؛ دسترسی با $، [[ ]]، [ ] و subset() انجام می‌شود و الحاق با rbind/cbind یا merge/join صورت می‌گیرد.","در str() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tibble چاپ خلاصه‌تر، subsetting سخت‌گیرانه‌تر و عدم تبدیل خودکار رشته به factor دارد و برای کار با dplyr مناسب است."],
        "# str()\ndf <- data.frame(id = 1:2, name = c(\"a\", \"b\"))\nstr(df)",
        "'data.frame':\t2 obs. of  2 variables:\n $ id  : int  1 2\n $ name: chr  \"a\" \"b\"",
        "برای انتخاب ستون به‌صورت بردار از df$col یا df[[col]] استفاده کن؛ df[col] data frame برمی‌گرداند.");

    add(734, "head()", "head() یکی از درس‌های دورهٔ R است. data frame جدولی از ستون‌های هم‌طول با انواع مستقل است و tibble نسخهٔ مدرن و سخت‌گیرانه‌تر آن در tidyverse است.",
        ["head(): data.frame() ستون‌ها را ترکیب می‌کند؛ دسترسی با $، [[ ]]، [ ] و subset() انجام می‌شود و الحاق با rbind/cbind یا merge/join صورت می‌گیرد.","در head() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tibble چاپ خلاصه‌تر، subsetting سخت‌گیرانه‌تر و عدم تبدیل خودکار رشته به factor دارد و برای کار با dplyr مناسب است."],
        "# head()\nx <- 1:10\ncat(head(x, 2), tail(x, 2), \"\\n\")",
        "1 2 9 10",
        "برای انتخاب ستون به‌صورت بردار از df$col یا df[[col]] استفاده کن؛ df[col] data frame برمی‌گرداند.");

    add(735, "tail()", "tail() یکی از درس‌های دورهٔ R است. data frame جدولی از ستون‌های هم‌طول با انواع مستقل است و tibble نسخهٔ مدرن و سخت‌گیرانه‌تر آن در tidyverse است.",
        ["tail(): data.frame() ستون‌ها را ترکیب می‌کند؛ دسترسی با $، [[ ]]، [ ] و subset() انجام می‌شود و الحاق با rbind/cbind یا merge/join صورت می‌گیرد.","در tail() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tibble چاپ خلاصه‌تر، subsetting سخت‌گیرانه‌تر و عدم تبدیل خودکار رشته به factor دارد و برای کار با dplyr مناسب است."],
        "# tail()\nx <- 1:10\ncat(head(x, 2), tail(x, 2), \"\\n\")",
        "1 2 9 10",
        "برای انتخاب ستون به‌صورت بردار از df$col یا df[[col]] استفاده کن؛ df[col] data frame برمی‌گرداند.");

    add(736, "attach()", "attach() یکی از درس‌های دورهٔ R است. data frame جدولی از ستون‌های هم‌طول با انواع مستقل است و tibble نسخهٔ مدرن و سخت‌گیرانه‌تر آن در tidyverse است.",
        ["attach(): data.frame() ستون‌ها را ترکیب می‌کند؛ دسترسی با $، [[ ]]، [ ] و subset() انجام می‌شود و الحاق با rbind/cbind یا merge/join صورت می‌گیرد.","در attach() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tibble چاپ خلاصه‌تر، subsetting سخت‌گیرانه‌تر و عدم تبدیل خودکار رشته به factor دارد و برای کار با dplyr مناسب است."],
        "# attach()\ndf <- data.frame(x = 1:2, y = 3:4)\nattach(df)\ncat(x + y, \"\\n\")\ndetach(df)",
        "4 6",
        "برای انتخاب ستون به‌صورت بردار از df$col یا df[[col]] استفاده کن؛ df[col] data frame برمی‌گرداند.");

    add(737, "detach()", "detach() یکی از درس‌های دورهٔ R است. data frame جدولی از ستون‌های هم‌طول با انواع مستقل است و tibble نسخهٔ مدرن و سخت‌گیرانه‌تر آن در tidyverse است.",
        ["detach(): data.frame() ستون‌ها را ترکیب می‌کند؛ دسترسی با $، [[ ]]، [ ] و subset() انجام می‌شود و الحاق با rbind/cbind یا merge/join صورت می‌گیرد.","در detach() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tibble چاپ خلاصه‌تر، subsetting سخت‌گیرانه‌تر و عدم تبدیل خودکار رشته به factor دارد و برای کار با dplyr مناسب است."],
        "# detach()\ndf <- data.frame(x = 1:2, y = 3:4)\nattach(df)\ncat(x + y, \"\\n\")\ndetach(df)",
        "4 6",
        "برای انتخاب ستون به‌صورت بردار از df$col یا df[[col]] استفاده کن؛ df[col] data frame برمی‌گرداند.");

    add(738, "Tibbles", "Tibbles یکی از درس‌های دورهٔ R است. data frame جدولی از ستون‌های هم‌طول با انواع مستقل است و tibble نسخهٔ مدرن و سخت‌گیرانه‌تر آن در tidyverse است.",
        ["Tibbles: data.frame() ستون‌ها را ترکیب می‌کند؛ دسترسی با $، [[ ]]، [ ] و subset() انجام می‌شود و الحاق با rbind/cbind یا merge/join صورت می‌گیرد.","در Tibbles با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tibble چاپ خلاصه‌تر، subsetting سخت‌گیرانه‌تر و عدم تبدیل خودکار رشته به factor دارد و برای کار با dplyr مناسب است."],
        "# Tibbles\n# install.packages(\"tibble\")\nlibrary(tibble)\ntb <- tibble(id = 1:2, name = c(\"a\", \"b\"))\ncat(class(tb)[1], nrow(as_tibble(tb)), \"\\n\")",
        "tbl_df 2",
        "برای انتخاب ستون به‌صورت بردار از df$col یا df[[col]] استفاده کن؛ df[col] data frame برمی‌گرداند.");

    add(739, "tibble()", "tibble() یکی از درس‌های دورهٔ R است. data frame جدولی از ستون‌های هم‌طول با انواع مستقل است و tibble نسخهٔ مدرن و سخت‌گیرانه‌تر آن در tidyverse است.",
        ["tibble(): data.frame() ستون‌ها را ترکیب می‌کند؛ دسترسی با $، [[ ]]، [ ] و subset() انجام می‌شود و الحاق با rbind/cbind یا merge/join صورت می‌گیرد.","در tibble() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tibble چاپ خلاصه‌تر، subsetting سخت‌گیرانه‌تر و عدم تبدیل خودکار رشته به factor دارد و برای کار با dplyr مناسب است."],
        "# tibble()\n# install.packages(\"tibble\")\nlibrary(tibble)\ntb <- tibble(id = 1:2, name = c(\"a\", \"b\"))\ncat(class(tb)[1], nrow(as_tibble(tb)), \"\\n\")",
        "tbl_df 2",
        "برای انتخاب ستون به‌صورت بردار از df$col یا df[[col]] استفاده کن؛ df[col] data frame برمی‌گرداند.");

    add(740, "as_tibble()", "as_tibble() یکی از درس‌های دورهٔ R است. data frame جدولی از ستون‌های هم‌طول با انواع مستقل است و tibble نسخهٔ مدرن و سخت‌گیرانه‌تر آن در tidyverse است.",
        ["as_tibble(): data.frame() ستون‌ها را ترکیب می‌کند؛ دسترسی با $، [[ ]]، [ ] و subset() انجام می‌شود و الحاق با rbind/cbind یا merge/join صورت می‌گیرد.","در as_tibble() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tibble چاپ خلاصه‌تر، subsetting سخت‌گیرانه‌تر و عدم تبدیل خودکار رشته به factor دارد و برای کار با dplyr مناسب است."],
        "# as_tibble()\n# install.packages(\"tibble\")\nlibrary(tibble)\ntb <- tibble(id = 1:2, name = c(\"a\", \"b\"))\ncat(class(tb)[1], nrow(as_tibble(tb)), \"\\n\")",
        "tbl_df 2",
        "برای انتخاب ستون به‌صورت بردار از df$col یا df[[col]] استفاده کن؛ df[col] data frame برمی‌گرداند.");

    add(741, "Tidy Data", "Tidy Data یکی از درس‌های دورهٔ R است. data frame جدولی از ستون‌های هم‌طول با انواع مستقل است و tibble نسخهٔ مدرن و سخت‌گیرانه‌تر آن در tidyverse است.",
        ["Tidy Data: data.frame() ستون‌ها را ترکیب می‌کند؛ دسترسی با $، [[ ]]، [ ] و subset() انجام می‌شود و الحاق با rbind/cbind یا merge/join صورت می‌گیرد.","در Tidy Data با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tibble چاپ خلاصه‌تر، subsetting سخت‌گیرانه‌تر و عدم تبدیل خودکار رشته به factor دارد و برای کار با dplyr مناسب است."],
        "# Tidy Data\nlibrary(tibble)\ntb <- tibble(id = 1:3, value = c(4, 5, 6))\ncat(tb[[\"value\"]], \"\\n\")",
        "4 5 6",
        "برای انتخاب ستون به‌صورت بردار از df$col یا df[[col]] استفاده کن؛ df[col] data frame برمی‌گرداند.");

    add(742, "Tibble vs Data Frame", "Tibble vs Data Frame یکی از درس‌های دورهٔ R است. data frame جدولی از ستون‌های هم‌طول با انواع مستقل است و tibble نسخهٔ مدرن و سخت‌گیرانه‌تر آن در tidyverse است.",
        ["Tibble vs Data Frame: data.frame() ستون‌ها را ترکیب می‌کند؛ دسترسی با $، [[ ]]، [ ] و subset() انجام می‌شود و الحاق با rbind/cbind یا merge/join صورت می‌گیرد.","در Tibble vs Data Frame با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tibble چاپ خلاصه‌تر، subsetting سخت‌گیرانه‌تر و عدم تبدیل خودکار رشته به factor دارد و برای کار با dplyr مناسب است."],
        "# Tibble vs Data Frame\n# install.packages(\"tibble\")\nlibrary(tibble)\ntb <- tibble(id = 1:2, name = c(\"a\", \"b\"))\ncat(class(tb)[1], nrow(as_tibble(tb)), \"\\n\")",
        "tbl_df 2",
        "برای انتخاب ستون به‌صورت بردار از df$col یا df[[col]] استفاده کن؛ df[col] data frame برمی‌گرداند.");

    add(743, "Printing Tibbles", "Printing Tibbles یکی از درس‌های دورهٔ R است. data frame جدولی از ستون‌های هم‌طول با انواع مستقل است و tibble نسخهٔ مدرن و سخت‌گیرانه‌تر آن در tidyverse است.",
        ["Printing Tibbles: data.frame() ستون‌ها را ترکیب می‌کند؛ دسترسی با $، [[ ]]، [ ] و subset() انجام می‌شود و الحاق با rbind/cbind یا merge/join صورت می‌گیرد.","در Printing Tibbles با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tibble چاپ خلاصه‌تر، subsetting سخت‌گیرانه‌تر و عدم تبدیل خودکار رشته به factor دارد و برای کار با dplyr مناسب است."],
        "# Printing Tibbles\n# install.packages(\"tibble\")\nlibrary(tibble)\ntb <- tibble(id = 1:2, name = c(\"a\", \"b\"))\ncat(class(tb)[1], nrow(as_tibble(tb)), \"\\n\")",
        "tbl_df 2",
        "برای انتخاب ستون به‌صورت بردار از df$col یا df[[col]] استفاده کن؛ df[col] data frame برمی‌گرداند.");

    add(744, "Tibble Subsetting", "Tibble Subsetting یکی از درس‌های دورهٔ R است. data frame جدولی از ستون‌های هم‌طول با انواع مستقل است و tibble نسخهٔ مدرن و سخت‌گیرانه‌تر آن در tidyverse است.",
        ["Tibble Subsetting: data.frame() ستون‌ها را ترکیب می‌کند؛ دسترسی با $، [[ ]]، [ ] و subset() انجام می‌شود و الحاق با rbind/cbind یا merge/join صورت می‌گیرد.","در Tibble Subsetting با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tibble چاپ خلاصه‌تر، subsetting سخت‌گیرانه‌تر و عدم تبدیل خودکار رشته به factor دارد و برای کار با dplyr مناسب است."],
        "# Tibble Subsetting\nlibrary(tibble)\ntb <- tibble(id = 1:3, value = c(4, 5, 6))\ncat(tb[[\"value\"]], \"\\n\")",
        "4 5 6",
        "برای انتخاب ستون به‌صورت بردار از df$col یا df[[col]] استفاده کن؛ df[col] data frame برمی‌گرداند.");

    add(745, "Tibble Best Practices", "Tibble Best Practices یکی از درس‌های دورهٔ R است. data frame جدولی از ستون‌های هم‌طول با انواع مستقل است و tibble نسخهٔ مدرن و سخت‌گیرانه‌تر آن در tidyverse است.",
        ["Tibble Best Practices: data.frame() ستون‌ها را ترکیب می‌کند؛ دسترسی با $، [[ ]]، [ ] و subset() انجام می‌شود و الحاق با rbind/cbind یا merge/join صورت می‌گیرد.","در Tibble Best Practices با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","tibble چاپ خلاصه‌تر، subsetting سخت‌گیرانه‌تر و عدم تبدیل خودکار رشته به factor دارد و برای کار با dplyr مناسب است."],
        "# Tibble Best Practices\nlibrary(tibble)\ntb <- tibble(id = 1:3, value = c(4, 5, 6))\ncat(tb[[\"value\"]], \"\\n\")",
        "4 5 6",
        "برای انتخاب ستون به‌صورت بردار از df$col یا df[[col]] استفاده کن؛ df[col] data frame برمی‌گرداند.");

})();
