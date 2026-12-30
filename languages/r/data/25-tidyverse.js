(function () {
    const add = rGroup("25. R Data Manipulation and Tidyverse");

    add(965, "Data Manipulation", "Data Manipulation یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["Data Manipulation: dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در Data Manipulation با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# Data Manipulation\ncat(\"tidyverse packages load with library(tidyverse)\\n\")",
        "tidyverse packages load with library(tidyverse)",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(966, "Tidyverse", "Tidyverse یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["Tidyverse: dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در Tidyverse با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# Tidyverse\ncat(\"tidyverse packages load with library(tidyverse)\\n\")",
        "tidyverse packages load with library(tidyverse)",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(967, "Tidy Data Principles", "Tidy Data Principles یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["Tidy Data Principles: dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در Tidy Data Principles با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# Tidy Data Principles\ncat(\"tidyverse packages load with library(tidyverse)\\n\")",
        "tidyverse packages load with library(tidyverse)",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(968, "dplyr", "dplyr یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["dplyr: dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در dplyr با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# dplyr\n# install.packages(\"tidyverse\")\nlibrary(dplyr)\ncat(1:3 |> sum(), \"\\n\")",
        "6",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(969, "tibble", "tibble یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["tibble: dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در tibble با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# tibble\n# install.packages(\"tidyverse\")\nlibrary(dplyr)\ncat(1:3 |> sum(), \"\\n\")",
        "6",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(970, "tidyr", "tidyr یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["tidyr: dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در tidyr با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# tidyr\n# install.packages(\"tidyverse\")\nlibrary(dplyr)\ncat(1:3 |> sum(), \"\\n\")",
        "6",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(971, "readr", "readr یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["readr: dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در readr با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# readr\n# install.packages(\"tidyverse\")\nlibrary(dplyr)\ncat(1:3 |> sum(), \"\\n\")",
        "6",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(972, "purrr", "purrr یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["purrr: dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در purrr با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# purrr\n# install.packages(\"tidyverse\")\nlibrary(dplyr)\ncat(1:3 |> sum(), \"\\n\")",
        "6",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(973, "stringr", "stringr یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["stringr: dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در stringr با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# stringr\n# install.packages(\"tidyverse\")\nlibrary(dplyr)\ncat(1:3 |> sum(), \"\\n\")",
        "6",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(974, "forcats", "forcats یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["forcats: dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در forcats با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# forcats\n# install.packages(\"tidyverse\")\nlibrary(dplyr)\ncat(1:3 |> sum(), \"\\n\")",
        "6",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(975, "ggplot2", "ggplot2 یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["ggplot2: dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در ggplot2 با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# ggplot2\n# install.packages(\"tidyverse\")\nlibrary(dplyr)\ncat(1:3 |> sum(), \"\\n\")",
        "6",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(976, "magrittr", "magrittr یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["magrittr: dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در magrittr با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# magrittr\n# install.packages(\"tidyverse\")\nlibrary(dplyr)\ncat(1:3 |> sum(), \"\\n\")",
        "6",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(977, "Pipe Operators", "Pipe Operators یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["Pipe Operators: dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در Pipe Operators با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# Pipe Operators\n# install.packages(\"tidyverse\")\nlibrary(dplyr)\ncat(1:3 |> sum(), \"\\n\")",
        "6",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(978, "Native Pipe Operator", "Native Pipe Operator یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["Native Pipe Operator: dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در Native Pipe Operator با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# Native Pipe Operator\n# install.packages(\"tidyverse\")\nlibrary(dplyr)\ncat(1:3 |> sum(), \"\\n\")",
        "6",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(979, "%>% Pipe Operator", "%>% Pipe Operator یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["%>% Pipe Operator: dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در %>% Pipe Operator با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# %>% Pipe Operator\nlibrary(magrittr)\ncat(1:3 %>% sum(), \"\\n\")",
        "6",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(980, "dplyr Verbs", "dplyr Verbs یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["dplyr Verbs: dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در dplyr Verbs با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# dplyr Verbs\nlibrary(dplyr)\nd <- data.frame(x = c(1, 2, 3), g = c(\"a\", \"a\", \"b\"))\ncat(d %>% filter(x > 1) %>% nrow(), \"\\n\")",
        "2",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(981, "select()", "select() یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["select(): dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در select() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# select()\nlibrary(dplyr)\nd <- data.frame(a = 1, b = 2, c = 3)\ncat(names(select(d, a, c)), \"\\n\")",
        "a c",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(982, "filter()", "filter() یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["filter(): dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در filter() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# filter()\nlibrary(dplyr)\nd <- data.frame(x = 1:4)\ncat(filter(d, x %% 2 == 0)$x, \"\\n\")",
        "2 4",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(983, "arrange()", "arrange() یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["arrange(): dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در arrange() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# arrange()\nlibrary(dplyr)\nd <- data.frame(x = c(3, 1, 2))\ncat(arrange(d, x)$x, \"\\n\")",
        "1 2 3",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(984, "mutate()", "mutate() یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["mutate(): dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در mutate() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# mutate()\nlibrary(dplyr)\nd <- data.frame(x = 1:3)\ncat(mutate(d, y = x * 2)$y, \"\\n\")",
        "2 4 6",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(985, "transmute()", "transmute() یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["transmute(): dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در transmute() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# transmute()\nlibrary(dplyr)\nd <- data.frame(x = 1:3, z = 9)\ncat(names(transmute(d, y = x + 1)), \"\\n\")",
        "y",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(986, "summarise()", "summarise() یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["summarise(): dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در summarise() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# summarise()\nlibrary(dplyr)\nd <- data.frame(x = c(1, 2, 3, 4))\ncat(summarise(d, total = sum(x), avg = mean(x))$total, \"\\n\")",
        "10",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(987, "summarize()", "summarize() یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["summarize(): dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در summarize() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# summarize()\nlibrary(dplyr)\nd <- data.frame(x = c(1, 2, 3, 4))\ncat(summarise(d, total = sum(x), avg = mean(x))$total, \"\\n\")",
        "10",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(988, "group_by()", "group_by() یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["group_by(): dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در group_by() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# group_by()\nlibrary(dplyr)\nd <- data.frame(g = c(\"a\", \"a\", \"b\"), x = c(1, 2, 5))\nr <- d %>% group_by(g) %>% summarise(s = sum(x), .groups = \"drop\")\ncat(r$g, r$s, \"\\n\")",
        "a b 3 5",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(989, "ungroup()", "ungroup() یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["ungroup(): dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در ungroup() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# ungroup()\nlibrary(dplyr)\nd <- data.frame(g = c(\"a\", \"a\", \"b\"), x = c(1, 2, 5))\nr <- d %>% group_by(g) %>% summarise(s = sum(x), .groups = \"drop\")\ncat(r$g, r$s, \"\\n\")",
        "a b 3 5",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(990, "rename()", "rename() یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["rename(): dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در rename() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# rename()\nlibrary(dplyr)\nd <- data.frame(old = 1)\ncat(names(rename(d, new = old)), \"\\n\")\ncat(names(rename_with(data.frame(a = 1), toupper)), \"\\n\")",
        "new\nA",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(991, "rename_with()", "rename_with() یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["rename_with(): dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در rename_with() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# rename_with()\nlibrary(dplyr)\nd <- data.frame(old = 1)\ncat(names(rename(d, new = old)), \"\\n\")\ncat(names(rename_with(data.frame(a = 1), toupper)), \"\\n\")",
        "new\nA",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(992, "distinct()", "distinct() یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["distinct(): dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در distinct() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# distinct()\nlibrary(dplyr)\nd <- data.frame(x = c(1, 1, 2))\ncat(distinct(d)$x, \"\\n\")",
        "1 2",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(993, "slice()", "slice() یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["slice(): dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در slice() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# slice()\nlibrary(dplyr)\nd <- data.frame(x = 1:5)\ncat(slice(d, 2:3)$x, slice_head(d, n = 2)$x, slice_tail(d, n = 2)$x, \"\\n\")\nset.seed(1)\ncat(nrow(slice_sample(d, n = 1)), \"\\n\")",
        "2 3 1 2 4 5\n1",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(994, "slice_head()", "slice_head() یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["slice_head(): dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در slice_head() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# slice_head()\nlibrary(dplyr)\nd <- data.frame(x = 1:5)\ncat(slice(d, 2:3)$x, slice_head(d, n = 2)$x, slice_tail(d, n = 2)$x, \"\\n\")\nset.seed(1)\ncat(nrow(slice_sample(d, n = 1)), \"\\n\")",
        "2 3 1 2 4 5\n1",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(995, "slice_tail()", "slice_tail() یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["slice_tail(): dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در slice_tail() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# slice_tail()\nlibrary(dplyr)\nd <- data.frame(x = 1:5)\ncat(slice(d, 2:3)$x, slice_head(d, n = 2)$x, slice_tail(d, n = 2)$x, \"\\n\")\nset.seed(1)\ncat(nrow(slice_sample(d, n = 1)), \"\\n\")",
        "2 3 1 2 4 5\n1",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(996, "slice_sample()", "slice_sample() یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["slice_sample(): dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در slice_sample() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# slice_sample()\nlibrary(dplyr)\nd <- data.frame(x = 1:5)\ncat(slice(d, 2:3)$x, slice_head(d, n = 2)$x, slice_tail(d, n = 2)$x, \"\\n\")\nset.seed(1)\ncat(nrow(slice_sample(d, n = 1)), \"\\n\")",
        "2 3 1 2 4 5\n1",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(997, "across()", "across() یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["across(): dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در across() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# across()\nlibrary(dplyr)\nd <- data.frame(a = 1:2, b = 3:4)\nr <- summarise(d, across(c(a, b), sum))\ncat(r$a, r$b, \"\\n\")",
        "3 7",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(998, "rowwise()", "rowwise() یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["rowwise(): dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در rowwise() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# rowwise()\nlibrary(dplyr)\nd <- data.frame(a = 1:2, b = 3:4)\nr <- rowwise(d) %>% mutate(s = sum(c_across(a:b))) %>% ungroup()\ncat(r$s, \"\\n\")",
        "4 6",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(999, "count()", "count() یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["count(): dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در count() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# count()\nlibrary(dplyr)\nd <- data.frame(g = c(\"a\", \"a\", \"b\"))\ncat(count(d, g)$n, \"\\n\")\ncat(add_count(d, g)$n, \"\\n\")",
        "2 1\n2 2 1",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(1000, "add_count()", "add_count() یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["add_count(): dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در add_count() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# add_count()\nlibrary(dplyr)\nd <- data.frame(g = c(\"a\", \"a\", \"b\"))\ncat(count(d, g)$n, \"\\n\")\ncat(add_count(d, g)$n, \"\\n\")",
        "2 1\n2 2 1",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(1001, "pull()", "pull() یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["pull(): dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در pull() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# pull()\nlibrary(dplyr)\nd <- data.frame(a = 1:2, b = 3:4)\ncat(pull(d, b), names(relocate(d, b)), \"\\n\")",
        "3 4 b a",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(1002, "relocate()", "relocate() یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["relocate(): dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در relocate() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# relocate()\nlibrary(dplyr)\nd <- data.frame(a = 1:2, b = 3:4)\ncat(pull(d, b), names(relocate(d, b)), \"\\n\")",
        "3 4 b a",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(1003, "Data Filtering", "Data Filtering یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["Data Filtering: dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در Data Filtering با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# Data Filtering\nlibrary(dplyr)\nd <- data.frame(x = 1:4)\ncat(filter(d, x %% 2 == 0)$x, \"\\n\")",
        "2 4",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(1004, "Data Sorting", "Data Sorting یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["Data Sorting: dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در Data Sorting با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# Data Sorting\nlibrary(dplyr)\nd <- data.frame(x = c(3, 1, 2))\ncat(arrange(d, x)$x, \"\\n\")",
        "1 2 3",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(1005, "Data Grouping", "Data Grouping یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["Data Grouping: dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در Data Grouping با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# Data Grouping\nlibrary(dplyr)\nd <- data.frame(g = c(\"a\", \"a\", \"b\"), x = c(1, 2, 5))\nr <- d %>% group_by(g) %>% summarise(s = sum(x), .groups = \"drop\")\ncat(r$g, r$s, \"\\n\")",
        "a b 3 5",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(1006, "Data Aggregation", "Data Aggregation یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["Data Aggregation: dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در Data Aggregation با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# Data Aggregation\nlibrary(dplyr)\nd <- data.frame(x = c(1, 2, 3, 4))\ncat(summarise(d, total = sum(x), avg = mean(x))$total, \"\\n\")",
        "10",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(1007, "Data Transformation", "Data Transformation یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["Data Transformation: dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در Data Transformation با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# Data Transformation\nlibrary(dplyr)\nd <- data.frame(x = 1:3)\ncat(mutate(d, y = x * 2)$y, \"\\n\")",
        "2 4 6",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(1008, "Data Selection", "Data Selection یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["Data Selection: dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در Data Selection با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# Data Selection\nlibrary(dplyr)\nd <- data.frame(a = 1, b = 2, c = 3)\ncat(names(select(d, a, c)), \"\\n\")",
        "a c",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(1009, "Data Reshaping", "Data Reshaping یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["Data Reshaping: dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در Data Reshaping با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# Data Reshaping\nlibrary(tidyr)\nd <- data.frame(id = 1:2, a = c(10, 20), b = c(30, 40))\nlong <- pivot_longer(d, c(a, b), names_to = \"key\", values_to = \"value\")\nwide <- pivot_wider(long, names_from = key, values_from = value)\ncat(nrow(long), names(wide), \"\\n\")",
        "4 id a b",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(1010, "pivot_longer()", "pivot_longer() یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["pivot_longer(): dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در pivot_longer() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# pivot_longer()\nlibrary(tidyr)\nd <- data.frame(id = 1:2, a = c(10, 20), b = c(30, 40))\nlong <- pivot_longer(d, c(a, b), names_to = \"key\", values_to = \"value\")\nwide <- pivot_wider(long, names_from = key, values_from = value)\ncat(nrow(long), names(wide), \"\\n\")",
        "4 id a b",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(1011, "pivot_wider()", "pivot_wider() یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["pivot_wider(): dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در pivot_wider() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# pivot_wider()\nlibrary(tidyr)\nd <- data.frame(id = 1:2, a = c(10, 20), b = c(30, 40))\nlong <- pivot_longer(d, c(a, b), names_to = \"key\", values_to = \"value\")\nwide <- pivot_wider(long, names_from = key, values_from = value)\ncat(nrow(long), names(wide), \"\\n\")",
        "4 id a b",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(1012, "separate()", "separate() یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["separate(): dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در separate() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# separate()\nlibrary(tidyr)\nd <- data.frame(code = c(\"a-1\", \"b-2\"))\ns <- separate(d, code, into = c(\"k\", \"v\"), sep = \"-\")\ncat(s$k, s$v, \"\\n\")\nu <- unite(s, code, k, v, sep = \":\")\ncat(u$code, \"\\n\")",
        "a b 1 2\na:1 b:2",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(1013, "unite()", "unite() یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["unite(): dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در unite() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# unite()\nlibrary(tidyr)\nd <- data.frame(code = c(\"a-1\", \"b-2\"))\ns <- separate(d, code, into = c(\"k\", \"v\"), sep = \"-\")\ncat(s$k, s$v, \"\\n\")\nu <- unite(s, code, k, v, sep = \":\")\ncat(u$code, \"\\n\")",
        "a b 1 2\na:1 b:2",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(1014, "separate_rows()", "separate_rows() یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["separate_rows(): dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در separate_rows() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# separate_rows()\nlibrary(tidyr)\nd <- data.frame(code = c(\"a-1\", \"b-2\"))\ns <- separate(d, code, into = c(\"k\", \"v\"), sep = \"-\")\ncat(s$k, s$v, \"\\n\")\nu <- unite(s, code, k, v, sep = \":\")\ncat(u$code, \"\\n\")",
        "a b 1 2\na:1 b:2",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(1015, "fill()", "fill() یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["fill(): dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در fill() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# fill()\nlibrary(tidyr)\nd <- data.frame(x = c(1, NA, 3))\ncat(drop_na(d)$x, replace_na(d, list(x = 0))$x, \"\\n\")\ncat(nrow(expand_grid(a = 1:2, b = 1:3)), nrow(crossing(a = 1:2, b = 1:3)), \"\\n\")",
        "1 3 1 0 3\n6 6",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(1016, "drop_na()", "drop_na() یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["drop_na(): dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در drop_na() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# drop_na()\nlibrary(tidyr)\nd <- data.frame(x = c(1, NA, 3))\ncat(drop_na(d)$x, replace_na(d, list(x = 0))$x, \"\\n\")\ncat(nrow(expand_grid(a = 1:2, b = 1:3)), nrow(crossing(a = 1:2, b = 1:3)), \"\\n\")",
        "1 3 1 0 3\n6 6",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(1017, "replace_na()", "replace_na() یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["replace_na(): dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در replace_na() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# replace_na()\nlibrary(tidyr)\nd <- data.frame(x = c(1, NA, 3))\ncat(drop_na(d)$x, replace_na(d, list(x = 0))$x, \"\\n\")\ncat(nrow(expand_grid(a = 1:2, b = 1:3)), nrow(crossing(a = 1:2, b = 1:3)), \"\\n\")",
        "1 3 1 0 3\n6 6",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(1018, "complete()", "complete() یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["complete(): dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در complete() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# complete()\nlibrary(tidyr)\nd <- data.frame(x = c(1, NA, 3))\ncat(drop_na(d)$x, replace_na(d, list(x = 0))$x, \"\\n\")\ncat(nrow(expand_grid(a = 1:2, b = 1:3)), nrow(crossing(a = 1:2, b = 1:3)), \"\\n\")",
        "1 3 1 0 3\n6 6",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(1019, "expand()", "expand() یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["expand(): dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در expand() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# expand()\nlibrary(tidyr)\nd <- data.frame(x = c(1, NA, 3))\ncat(drop_na(d)$x, replace_na(d, list(x = 0))$x, \"\\n\")\ncat(nrow(expand_grid(a = 1:2, b = 1:3)), nrow(crossing(a = 1:2, b = 1:3)), \"\\n\")",
        "1 3 1 0 3\n6 6",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(1020, "Crossing", "Crossing یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["Crossing: dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در Crossing با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# Crossing\nlibrary(tidyr)\nd <- data.frame(x = c(1, NA, 3))\ncat(drop_na(d)$x, replace_na(d, list(x = 0))$x, \"\\n\")\ncat(nrow(expand_grid(a = 1:2, b = 1:3)), nrow(crossing(a = 1:2, b = 1:3)), \"\\n\")",
        "1 3 1 0 3\n6 6",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(1021, "Data Joins", "Data Joins یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["Data Joins: dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در Data Joins با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# Data Joins\nlibrary(dplyr)\na <- data.frame(id = 1:2, x = c(\"a\", \"b\"))\nb <- data.frame(id = 2:3, y = c(10, 20))\ncat(left_join(a, b, by = \"id\")$y, \"\\n\")\ncat(nrow(inner_join(a, b, by = \"id\")), nrow(full_join(a, b, by = \"id\")), \"\\n\")",
        "NA 10\n1 3",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(1022, "left_join()", "left_join() یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["left_join(): dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در left_join() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# left_join()\nlibrary(dplyr)\na <- data.frame(id = 1:2, x = c(\"a\", \"b\"))\nb <- data.frame(id = 2:3, y = c(10, 20))\ncat(left_join(a, b, by = \"id\")$y, \"\\n\")\ncat(nrow(inner_join(a, b, by = \"id\")), nrow(full_join(a, b, by = \"id\")), \"\\n\")",
        "NA 10\n1 3",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(1023, "right_join()", "right_join() یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["right_join(): dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در right_join() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# right_join()\nlibrary(dplyr)\na <- data.frame(id = 1:2, x = c(\"a\", \"b\"))\nb <- data.frame(id = 2:3, y = c(10, 20))\ncat(left_join(a, b, by = \"id\")$y, \"\\n\")\ncat(nrow(inner_join(a, b, by = \"id\")), nrow(full_join(a, b, by = \"id\")), \"\\n\")",
        "NA 10\n1 3",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(1024, "inner_join()", "inner_join() یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["inner_join(): dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در inner_join() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# inner_join()\nlibrary(dplyr)\na <- data.frame(id = 1:2, x = c(\"a\", \"b\"))\nb <- data.frame(id = 2:3, y = c(10, 20))\ncat(left_join(a, b, by = \"id\")$y, \"\\n\")\ncat(nrow(inner_join(a, b, by = \"id\")), nrow(full_join(a, b, by = \"id\")), \"\\n\")",
        "NA 10\n1 3",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(1025, "full_join()", "full_join() یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["full_join(): dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در full_join() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# full_join()\nlibrary(dplyr)\na <- data.frame(id = 1:2, x = c(\"a\", \"b\"))\nb <- data.frame(id = 2:3, y = c(10, 20))\ncat(left_join(a, b, by = \"id\")$y, \"\\n\")\ncat(nrow(inner_join(a, b, by = \"id\")), nrow(full_join(a, b, by = \"id\")), \"\\n\")",
        "NA 10\n1 3",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(1026, "semi_join()", "semi_join() یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["semi_join(): dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در semi_join() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# semi_join()\nlibrary(dplyr)\na <- data.frame(id = 1:2, x = c(\"a\", \"b\"))\nb <- data.frame(id = 2:3, y = c(10, 20))\ncat(left_join(a, b, by = \"id\")$y, \"\\n\")\ncat(nrow(inner_join(a, b, by = \"id\")), nrow(full_join(a, b, by = \"id\")), \"\\n\")",
        "NA 10\n1 3",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(1027, "anti_join()", "anti_join() یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["anti_join(): dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در anti_join() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# anti_join()\nlibrary(dplyr)\na <- data.frame(id = 1:2, x = c(\"a\", \"b\"))\nb <- data.frame(id = 2:3, y = c(10, 20))\ncat(left_join(a, b, by = \"id\")$y, \"\\n\")\ncat(nrow(inner_join(a, b, by = \"id\")), nrow(full_join(a, b, by = \"id\")), \"\\n\")",
        "NA 10\n1 3",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(1028, "cross_join()", "cross_join() یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["cross_join(): dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در cross_join() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# cross_join()\nlibrary(dplyr)\na <- data.frame(id = 1:2, x = c(\"a\", \"b\"))\nb <- data.frame(id = 2:3, y = c(10, 20))\ncat(left_join(a, b, by = \"id\")$y, \"\\n\")\ncat(nrow(inner_join(a, b, by = \"id\")), nrow(full_join(a, b, by = \"id\")), \"\\n\")",
        "NA 10\n1 3",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(1029, "bind_rows()", "bind_rows() یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["bind_rows(): dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در bind_rows() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# bind_rows()\nlibrary(dplyr)\ncat(nrow(bind_rows(data.frame(x = 1), data.frame(x = 2))), ncol(bind_cols(data.frame(x = 1), data.frame(y = 2))), \"\\n\")",
        "2 2",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(1030, "bind_cols()", "bind_cols() یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["bind_cols(): dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در bind_cols() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# bind_cols()\nlibrary(dplyr)\ncat(nrow(bind_rows(data.frame(x = 1), data.frame(x = 2))), ncol(bind_cols(data.frame(x = 1), data.frame(y = 2))), \"\\n\")",
        "2 2",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(1031, "Data Pipelines", "Data Pipelines یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["Data Pipelines: dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در Data Pipelines با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# Data Pipelines\nlibrary(dplyr)\ncol <- \"x\"\nd <- data.frame(x = 1:3, y = 4:6)\ncat(sum(d %>% filter(.data[[col]] > 1) %>% pull(.data[[col]])), \"\\n\")",
        "5",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(1032, "Tidy Evaluation", "Tidy Evaluation یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["Tidy Evaluation: dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در Tidy Evaluation با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# Tidy Evaluation\nlibrary(dplyr)\ncol <- \"x\"\nd <- data.frame(x = 1:3, y = 4:6)\ncat(sum(d %>% filter(.data[[col]] > 1) %>% pull(.data[[col]])), \"\\n\")",
        "5",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(1033, "Data Masking", "Data Masking یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["Data Masking: dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در Data Masking با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# Data Masking\nlibrary(dplyr)\ncol <- \"x\"\nd <- data.frame(x = 1:3, y = 4:6)\ncat(sum(d %>% filter(.data[[col]] > 1) %>% pull(.data[[col]])), \"\\n\")",
        "5",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(1034, "Quasiquotation", "Quasiquotation یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["Quasiquotation: dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در Quasiquotation با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# Quasiquotation\nlibrary(dplyr)\ncol <- \"x\"\nd <- data.frame(x = 1:3, y = 4:6)\ncat(sum(d %>% filter(.data[[col]] > 1) %>% pull(.data[[col]])), \"\\n\")",
        "5",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(1035, "Tidyselect", "Tidyselect یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["Tidyselect: dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در Tidyselect با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# Tidyselect\nlibrary(dplyr)\ncol <- \"x\"\nd <- data.frame(x = 1:3, y = 4:6)\ncat(sum(d %>% filter(.data[[col]] > 1) %>% pull(.data[[col]])), \"\\n\")",
        "5",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

    add(1036, "Data Manipulation Best Practices", "Data Manipulation Best Practices یکی از درس‌های دورهٔ R است. tidyverse مجموعه‌ای هماهنگ از بسته‌ها برای وارد کردن، پاک‌سازی، تبدیل، گروه‌بندی و رسم داده‌های tidy است.",
        ["Data Manipulation Best Practices: dplyr با افعال select/filter/arrange/mutate/summarise/group_by و tidyr با pivot/separate/complete داده را مرحله‌به‌مرحله تبدیل می‌کنند.","در Data Manipulation Best Practices با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","pipeها زنجیرهٔ عملیات را خواناتر می‌کنند و tidy evaluation با data masking، tidyselect و quasiquotation نوشتن توابع عمومی داده را ممکن می‌سازد."],
        "# Data Manipulation Best Practices\nlibrary(dplyr)\ncol <- \"x\"\nd <- data.frame(x = 1:3, y = 4:6)\ncat(sum(d %>% filter(.data[[col]] > 1) %>% pull(.data[[col]])), \"\\n\")",
        "5",
        "داده را tidy نگه دار: هر مشاهده یک سطر، هر متغیر یک ستون و هر نوع مشاهده یک جدول؛ سپس با pipe مراحل را مستند کن.");

})();
