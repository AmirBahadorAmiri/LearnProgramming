(function () {
    const add = rGroup("24. R Packages and Libraries");

    add(908, "R Packages", "R Packages یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["R Packages: base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در R Packages با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# R Packages\npkgs <- rownames(installed.packages())\ncat(\"stats\" %in% pkgs, \"MASS\" %in% pkgs, \"\\n\")",
        "TRUE TRUE",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

    add(909, "What is a Package?", "What is a Package? یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["What is a Package?: base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در What is a Package? با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# What is a Package?\npkgs <- rownames(installed.packages())\ncat(\"stats\" %in% pkgs, \"MASS\" %in% pkgs, \"\\n\")",
        "TRUE TRUE",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

    add(910, "Base Packages", "Base Packages یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["Base Packages: base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در Base Packages با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# Base Packages\npkgs <- rownames(installed.packages())\ncat(\"stats\" %in% pkgs, \"MASS\" %in% pkgs, \"\\n\")",
        "TRUE TRUE",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

    add(911, "Recommended Packages", "Recommended Packages یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["Recommended Packages: base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در Recommended Packages با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# Recommended Packages\npkgs <- rownames(installed.packages())\ncat(\"stats\" %in% pkgs, \"MASS\" %in% pkgs, \"\\n\")",
        "TRUE TRUE",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

    add(912, "Contributed Packages", "Contributed Packages یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["Contributed Packages: base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در Contributed Packages با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# Contributed Packages\npkgs <- rownames(installed.packages())\ncat(\"stats\" %in% pkgs, \"MASS\" %in% pkgs, \"\\n\")",
        "TRUE TRUE",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

    add(913, "CRAN", "CRAN یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["CRAN: base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در CRAN با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# CRAN\ncat(getOption(\"repos\")[[\"CRAN\"]] != \"\", \"\\n\")",
        "TRUE",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

    add(914, "Bioconductor", "Bioconductor یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["Bioconductor: base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در Bioconductor با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# Bioconductor\ncat(getOption(\"repos\")[[\"CRAN\"]] != \"\", \"\\n\")",
        "TRUE",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

    add(915, "GitHub Packages", "GitHub Packages یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["GitHub Packages: base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در GitHub Packages با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# GitHub Packages\ncat(getOption(\"repos\")[[\"CRAN\"]] != \"\", \"\\n\")",
        "TRUE",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

    add(916, "Package Repositories", "Package Repositories یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["Package Repositories: base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در Package Repositories با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# Package Repositories\ncat(getOption(\"repos\")[[\"CRAN\"]] != \"\", \"\\n\")",
        "TRUE",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

    add(917, "Installing Packages", "Installing Packages یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["Installing Packages: base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در Installing Packages با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# Installing Packages\n# install.packages(\"dplyr\")\n# update.packages(ask = FALSE)\n# remove.packages(\"dplyr\")\ncat(\"package lifecycle commands are available\\n\")",
        "package lifecycle commands are available",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

    add(918, "install.packages()", "install.packages() یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["install.packages(): base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در install.packages() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# install.packages()\n# install.packages(\"dplyr\")\n# update.packages(ask = FALSE)\n# remove.packages(\"dplyr\")\ncat(\"package lifecycle commands are available\\n\")",
        "package lifecycle commands are available",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

    add(919, "Updating Packages", "Updating Packages یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["Updating Packages: base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در Updating Packages با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# Updating Packages\n# install.packages(\"dplyr\")\n# update.packages(ask = FALSE)\n# remove.packages(\"dplyr\")\ncat(\"package lifecycle commands are available\\n\")",
        "package lifecycle commands are available",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

    add(920, "update.packages()", "update.packages() یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["update.packages(): base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در update.packages() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# update.packages()\n# install.packages(\"dplyr\")\n# update.packages(ask = FALSE)\n# remove.packages(\"dplyr\")\ncat(\"package lifecycle commands are available\\n\")",
        "package lifecycle commands are available",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

    add(921, "Removing Packages", "Removing Packages یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["Removing Packages: base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در Removing Packages با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# Removing Packages\n# install.packages(\"dplyr\")\n# update.packages(ask = FALSE)\n# remove.packages(\"dplyr\")\ncat(\"package lifecycle commands are available\\n\")",
        "package lifecycle commands are available",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

    add(922, "remove.packages()", "remove.packages() یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["remove.packages(): base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در remove.packages() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# remove.packages()\n# install.packages(\"dplyr\")\n# update.packages(ask = FALSE)\n# remove.packages(\"dplyr\")\ncat(\"package lifecycle commands are available\\n\")",
        "package lifecycle commands are available",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

    add(923, "Loading Packages", "Loading Packages یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["Loading Packages: base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در Loading Packages با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# Loading Packages\nlibrary(stats)\ncat(\"package:stats\" %in% search(), \"\\n\")\ncat(requireNamespace(\"stats\", quietly = TRUE), \"\\n\")",
        "TRUE\nTRUE",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

    add(924, "library()", "library() یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["library(): base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در library() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# library()\nlibrary(stats)\ncat(\"package:stats\" %in% search(), \"\\n\")\ncat(requireNamespace(\"stats\", quietly = TRUE), \"\\n\")",
        "TRUE\nTRUE",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

    add(925, "require()", "require() یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["require(): base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در require() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# require()\nlibrary(stats)\ncat(\"package:stats\" %in% search(), \"\\n\")\ncat(requireNamespace(\"stats\", quietly = TRUE), \"\\n\")",
        "TRUE\nTRUE",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

    add(926, "Detaching Packages", "Detaching Packages یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["Detaching Packages: base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در Detaching Packages با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# Detaching Packages\nlibrary(stats)\ncat(\"package:stats\" %in% search(), \"\\n\")\ncat(requireNamespace(\"stats\", quietly = TRUE), \"\\n\")",
        "TRUE\nTRUE",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

    add(927, "detach()", "detach() یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["detach(): base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در detach() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# detach()\nlibrary(stats)\ncat(\"package:stats\" %in% search(), \"\\n\")\ncat(requireNamespace(\"stats\", quietly = TRUE), \"\\n\")",
        "TRUE\nTRUE",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

    add(928, "Package Namespaces", "Package Namespaces یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["Package Namespaces: base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در Package Namespaces با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# Package Namespaces\ncat(requireNamespace(\"stats\", quietly = TRUE), length(getNamespaceExports(\"stats\")) > 0, \"\\n\")\ncat(exists(\"median\", envir = asNamespace(\"stats\"), inherits = FALSE), \"\\n\")",
        "TRUE TRUE\nTRUE",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

    add(929, "requireNamespace()", "requireNamespace() یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["requireNamespace(): base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در requireNamespace() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# requireNamespace()\ncat(requireNamespace(\"stats\", quietly = TRUE), length(getNamespaceExports(\"stats\")) > 0, \"\\n\")\ncat(exists(\"median\", envir = asNamespace(\"stats\"), inherits = FALSE), \"\\n\")",
        "TRUE TRUE\nTRUE",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

    add(930, "getNamespace()", "getNamespace() یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["getNamespace(): base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در getNamespace() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# getNamespace()\ncat(requireNamespace(\"stats\", quietly = TRUE), length(getNamespaceExports(\"stats\")) > 0, \"\\n\")\ncat(exists(\"median\", envir = asNamespace(\"stats\"), inherits = FALSE), \"\\n\")",
        "TRUE TRUE\nTRUE",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

    add(931, "Namespace Imports", "Namespace Imports یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["Namespace Imports: base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در Namespace Imports با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# Namespace Imports\ncat(requireNamespace(\"stats\", quietly = TRUE), length(getNamespaceExports(\"stats\")) > 0, \"\\n\")\ncat(exists(\"median\", envir = asNamespace(\"stats\"), inherits = FALSE), \"\\n\")",
        "TRUE TRUE\nTRUE",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

    add(932, "Namespace Exports", "Namespace Exports یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["Namespace Exports: base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در Namespace Exports با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# Namespace Exports\ncat(requireNamespace(\"stats\", quietly = TRUE), length(getNamespaceExports(\"stats\")) > 0, \"\\n\")\ncat(exists(\"median\", envir = asNamespace(\"stats\"), inherits = FALSE), \"\\n\")",
        "TRUE TRUE\nTRUE",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

    add(933, "Package Dependencies", "Package Dependencies یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["Package Dependencies: base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در Package Dependencies با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# Package Dependencies\ncat(nzchar(as.character(packageVersion(\"stats\"))), length(find.package(\"stats\")) > 0, \"\\n\")\ncat(\"stats\" %in% rownames(installed.packages()), \"\\n\")",
        "TRUE TRUE\nTRUE",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

    add(934, "Package Versions", "Package Versions یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["Package Versions: base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در Package Versions با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# Package Versions\ncat(nzchar(as.character(packageVersion(\"stats\"))), length(find.package(\"stats\")) > 0, \"\\n\")\ncat(\"stats\" %in% rownames(installed.packages()), \"\\n\")",
        "TRUE TRUE\nTRUE",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

    add(935, "packageVersion()", "packageVersion() یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["packageVersion(): base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در packageVersion() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# packageVersion()\ncat(nzchar(as.character(packageVersion(\"stats\"))), length(find.package(\"stats\")) > 0, \"\\n\")\ncat(\"stats\" %in% rownames(installed.packages()), \"\\n\")",
        "TRUE TRUE\nTRUE",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

    add(936, "installed.packages()", "installed.packages() یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["installed.packages(): base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در installed.packages() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# installed.packages()\ncat(nzchar(as.character(packageVersion(\"stats\"))), length(find.package(\"stats\")) > 0, \"\\n\")\ncat(\"stats\" %in% rownames(installed.packages()), \"\\n\")",
        "TRUE TRUE\nTRUE",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

    add(937, "available.packages()", "available.packages() یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["available.packages(): base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در available.packages() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# available.packages()\ncat(nzchar(as.character(packageVersion(\"stats\"))), length(find.package(\"stats\")) > 0, \"\\n\")\ncat(\"stats\" %in% rownames(installed.packages()), \"\\n\")",
        "TRUE TRUE\nTRUE",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

    add(938, "find.package()", "find.package() یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["find.package(): base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در find.package() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# find.package()\ncat(nzchar(as.character(packageVersion(\"stats\"))), length(find.package(\"stats\")) > 0, \"\\n\")\ncat(\"stats\" %in% rownames(installed.packages()), \"\\n\")",
        "TRUE TRUE\nTRUE",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

    add(939, "Package Documentation", "Package Documentation یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["Package Documentation: base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در Package Documentation با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# Package Documentation\ncat(length(help(package = \"stats\")) > 0, \"\\n\")\ncat(length(vignette(package = \"stats\")$results) >= 0, \"\\n\")",
        "TRUE\nTRUE",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

    add(940, "help(package = ...)", "help(package = ...) یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["help(package = ...): base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در help(package = ...) با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# help(package = ...)\ncat(length(help(package = \"stats\")) > 0, \"\\n\")\ncat(length(vignette(package = \"stats\")$results) >= 0, \"\\n\")",
        "TRUE\nTRUE",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

    add(941, "Package Vignettes", "Package Vignettes یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["Package Vignettes: base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در Package Vignettes با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# Package Vignettes\ncat(length(help(package = \"stats\")) > 0, \"\\n\")\ncat(length(vignette(package = \"stats\")$results) >= 0, \"\\n\")",
        "TRUE\nTRUE",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

    add(942, "browseVignettes()", "browseVignettes() یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["browseVignettes(): base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در browseVignettes() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# browseVignettes()\ncat(length(help(package = \"stats\")) > 0, \"\\n\")\ncat(length(vignette(package = \"stats\")$results) >= 0, \"\\n\")",
        "TRUE\nTRUE",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

    add(943, "RDocumentation", "RDocumentation یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["RDocumentation: base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در RDocumentation با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# RDocumentation\ncat(length(help(package = \"stats\")) > 0, \"\\n\")\ncat(length(vignette(package = \"stats\")$results) >= 0, \"\\n\")",
        "TRUE\nTRUE",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

    add(944, "Searching R Packages", "Searching R Packages یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["Searching R Packages: base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در Searching R Packages با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# Searching R Packages\ncat(nrow(help.search(\"regression\", package = \"stats\")$matches) > 0, \"\\n\")",
        "TRUE",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

    add(945, "Searching R Functions", "Searching R Functions یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["Searching R Functions: base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در Searching R Functions با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# Searching R Functions\ncat(nrow(help.search(\"regression\", package = \"stats\")$matches) > 0, \"\\n\")",
        "TRUE",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

    add(946, "CRAN Task Views", "CRAN Task Views یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["CRAN Task Views: base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در CRAN Task Views با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# CRAN Task Views\ncat(nrow(help.search(\"regression\", package = \"stats\")$matches) > 0, \"\\n\")",
        "TRUE",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

    add(947, "Package Development", "Package Development یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["Package Development: base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در Package Development با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# Package Development\np <- file.path(tempdir(), \"demo\")\ndir.create(file.path(p, c(\"R\", \"man\", \"data\", \"tests\")), recursive = TRUE, showWarnings = FALSE)\nwriteLines(c(\"Package: demo\", \"Version: 0.1.0\"), file.path(p, \"DESCRIPTION\"))\nwriteLines(\"export(add)\", file.path(p, \"NAMESPACE\"))\nwriteLines(\"add <- function(a, b) a + b\", file.path(p, \"R\", \"add.R\"))\ncat(file.exists(file.path(p, \"DESCRIPTION\")), dir.exists(file.path(p, \"R\")), \"\\n\")\nunlink(p, recursive = TRUE)",
        "TRUE TRUE",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

    add(948, "Creating Packages", "Creating Packages یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["Creating Packages: base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در Creating Packages با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# Creating Packages\np <- file.path(tempdir(), \"demo\")\ndir.create(file.path(p, c(\"R\", \"man\", \"data\", \"tests\")), recursive = TRUE, showWarnings = FALSE)\nwriteLines(c(\"Package: demo\", \"Version: 0.1.0\"), file.path(p, \"DESCRIPTION\"))\nwriteLines(\"export(add)\", file.path(p, \"NAMESPACE\"))\nwriteLines(\"add <- function(a, b) a + b\", file.path(p, \"R\", \"add.R\"))\ncat(file.exists(file.path(p, \"DESCRIPTION\")), dir.exists(file.path(p, \"R\")), \"\\n\")\nunlink(p, recursive = TRUE)",
        "TRUE TRUE",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

    add(949, "Package Structure", "Package Structure یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["Package Structure: base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در Package Structure با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# Package Structure\np <- file.path(tempdir(), \"demo\")\ndir.create(file.path(p, c(\"R\", \"man\", \"data\", \"tests\")), recursive = TRUE, showWarnings = FALSE)\nwriteLines(c(\"Package: demo\", \"Version: 0.1.0\"), file.path(p, \"DESCRIPTION\"))\nwriteLines(\"export(add)\", file.path(p, \"NAMESPACE\"))\nwriteLines(\"add <- function(a, b) a + b\", file.path(p, \"R\", \"add.R\"))\ncat(file.exists(file.path(p, \"DESCRIPTION\")), dir.exists(file.path(p, \"R\")), \"\\n\")\nunlink(p, recursive = TRUE)",
        "TRUE TRUE",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

    add(950, "DESCRIPTION File", "DESCRIPTION File یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["DESCRIPTION File: base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در DESCRIPTION File با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# DESCRIPTION File\np <- file.path(tempdir(), \"demo\")\ndir.create(file.path(p, c(\"R\", \"man\", \"data\", \"tests\")), recursive = TRUE, showWarnings = FALSE)\nwriteLines(c(\"Package: demo\", \"Version: 0.1.0\"), file.path(p, \"DESCRIPTION\"))\nwriteLines(\"export(add)\", file.path(p, \"NAMESPACE\"))\nwriteLines(\"add <- function(a, b) a + b\", file.path(p, \"R\", \"add.R\"))\ncat(file.exists(file.path(p, \"DESCRIPTION\")), dir.exists(file.path(p, \"R\")), \"\\n\")\nunlink(p, recursive = TRUE)",
        "TRUE TRUE",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

    add(951, "NAMESPACE File", "NAMESPACE File یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["NAMESPACE File: base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در NAMESPACE File با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# NAMESPACE File\np <- file.path(tempdir(), \"demo\")\ndir.create(file.path(p, c(\"R\", \"man\", \"data\", \"tests\")), recursive = TRUE, showWarnings = FALSE)\nwriteLines(c(\"Package: demo\", \"Version: 0.1.0\"), file.path(p, \"DESCRIPTION\"))\nwriteLines(\"export(add)\", file.path(p, \"NAMESPACE\"))\nwriteLines(\"add <- function(a, b) a + b\", file.path(p, \"R\", \"add.R\"))\ncat(file.exists(file.path(p, \"DESCRIPTION\")), dir.exists(file.path(p, \"R\")), \"\\n\")\nunlink(p, recursive = TRUE)",
        "TRUE TRUE",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

    add(952, "R Directory", "R Directory یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["R Directory: base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در R Directory با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# R Directory\np <- file.path(tempdir(), \"demo\")\ndir.create(file.path(p, c(\"R\", \"man\", \"data\", \"tests\")), recursive = TRUE, showWarnings = FALSE)\nwriteLines(c(\"Package: demo\", \"Version: 0.1.0\"), file.path(p, \"DESCRIPTION\"))\nwriteLines(\"export(add)\", file.path(p, \"NAMESPACE\"))\nwriteLines(\"add <- function(a, b) a + b\", file.path(p, \"R\", \"add.R\"))\ncat(file.exists(file.path(p, \"DESCRIPTION\")), dir.exists(file.path(p, \"R\")), \"\\n\")\nunlink(p, recursive = TRUE)",
        "TRUE TRUE",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

    add(953, "man Directory", "man Directory یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["man Directory: base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در man Directory با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# man Directory\np <- file.path(tempdir(), \"demo\")\ndir.create(file.path(p, c(\"R\", \"man\", \"data\", \"tests\")), recursive = TRUE, showWarnings = FALSE)\nwriteLines(c(\"Package: demo\", \"Version: 0.1.0\"), file.path(p, \"DESCRIPTION\"))\nwriteLines(\"export(add)\", file.path(p, \"NAMESPACE\"))\nwriteLines(\"add <- function(a, b) a + b\", file.path(p, \"R\", \"add.R\"))\ncat(file.exists(file.path(p, \"DESCRIPTION\")), dir.exists(file.path(p, \"R\")), \"\\n\")\nunlink(p, recursive = TRUE)",
        "TRUE TRUE",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

    add(954, "data Directory", "data Directory یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["data Directory: base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در data Directory با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# data Directory\np <- file.path(tempdir(), \"demo\")\ndir.create(file.path(p, c(\"R\", \"man\", \"data\", \"tests\")), recursive = TRUE, showWarnings = FALSE)\nwriteLines(c(\"Package: demo\", \"Version: 0.1.0\"), file.path(p, \"DESCRIPTION\"))\nwriteLines(\"export(add)\", file.path(p, \"NAMESPACE\"))\nwriteLines(\"add <- function(a, b) a + b\", file.path(p, \"R\", \"add.R\"))\ncat(file.exists(file.path(p, \"DESCRIPTION\")), dir.exists(file.path(p, \"R\")), \"\\n\")\nunlink(p, recursive = TRUE)",
        "TRUE TRUE",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

    add(955, "tests Directory", "tests Directory یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["tests Directory: base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در tests Directory با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# tests Directory\np <- file.path(tempdir(), \"demo\")\ndir.create(file.path(p, c(\"R\", \"man\", \"data\", \"tests\")), recursive = TRUE, showWarnings = FALSE)\nwriteLines(c(\"Package: demo\", \"Version: 0.1.0\"), file.path(p, \"DESCRIPTION\"))\nwriteLines(\"export(add)\", file.path(p, \"NAMESPACE\"))\nwriteLines(\"add <- function(a, b) a + b\", file.path(p, \"R\", \"add.R\"))\ncat(file.exists(file.path(p, \"DESCRIPTION\")), dir.exists(file.path(p, \"R\")), \"\\n\")\nunlink(p, recursive = TRUE)",
        "TRUE TRUE",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

    add(956, "Roxygen2", "Roxygen2 یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["Roxygen2: base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در Roxygen2 با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# Roxygen2\ncat(\"roxygen2 turns #' comments into man pages and NAMESPACE entries\\n\")",
        "roxygen2 turns #' comments into man pages and NAMESPACE entries",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

    add(957, "Documenting Packages", "Documenting Packages یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["Documenting Packages: base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در Documenting Packages با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# Documenting Packages\ncat(\"roxygen2 turns #' comments into man pages and NAMESPACE entries\\n\")",
        "roxygen2 turns #' comments into man pages and NAMESPACE entries",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

    add(958, "Building Packages", "Building Packages یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["Building Packages: base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در Building Packages با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# Building Packages\ncat(\"R CMD build pkg; R CMD check pkg_0.1.0.tar.gz; R CMD INSTALL pkg\\n\")",
        "R CMD build pkg; R CMD check pkg_0.1.0.tar.gz; R CMD INSTALL pkg",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

    add(959, "Checking Packages", "Checking Packages یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["Checking Packages: base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در Checking Packages با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# Checking Packages\ncat(\"R CMD build pkg; R CMD check pkg_0.1.0.tar.gz; R CMD INSTALL pkg\\n\")",
        "R CMD build pkg; R CMD check pkg_0.1.0.tar.gz; R CMD INSTALL pkg",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

    add(960, "R CMD build", "R CMD build یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["R CMD build: base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در R CMD build با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# R CMD build\ncat(\"R CMD build pkg; R CMD check pkg_0.1.0.tar.gz; R CMD INSTALL pkg\\n\")",
        "R CMD build pkg; R CMD check pkg_0.1.0.tar.gz; R CMD INSTALL pkg",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

    add(961, "R CMD check", "R CMD check یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["R CMD check: base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در R CMD check با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# R CMD check\ncat(\"R CMD build pkg; R CMD check pkg_0.1.0.tar.gz; R CMD INSTALL pkg\\n\")",
        "R CMD build pkg; R CMD check pkg_0.1.0.tar.gz; R CMD INSTALL pkg",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

    add(962, "Installing Local Packages", "Installing Local Packages یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["Installing Local Packages: base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در Installing Local Packages با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# Installing Local Packages\ncat(\"R CMD build pkg; R CMD check pkg_0.1.0.tar.gz; R CMD INSTALL pkg\\n\")",
        "R CMD build pkg; R CMD check pkg_0.1.0.tar.gz; R CMD INSTALL pkg",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

    add(963, "Publishing Packages", "Publishing Packages یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["Publishing Packages: base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در Publishing Packages با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# Publishing Packages\ncat(\"R CMD build pkg; R CMD check pkg_0.1.0.tar.gz; R CMD INSTALL pkg\\n\")",
        "R CMD build pkg; R CMD check pkg_0.1.0.tar.gz; R CMD INSTALL pkg",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

    add(964, "Package Maintenance", "Package Maintenance یکی از درس‌های دورهٔ R است. بسته‌ها واحدهای توزیع کد، داده و مستندات در R هستند و CRAN، Bioconductor و GitHub اصلی‌ترین منابع تأمین آن‌ها هستند.",
        ["Package Maintenance: base و recommended همراه R نصب می‌شوند و بسته‌های مشارکتی با install.packages نصب و با library/require بارگذاری می‌شوند.","در Package Maintenance با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","namespaceها نام‌های داخلی و صادرشده را جدا می‌کنند و ساخت بسته با ساختار DESCRIPTION، NAMESPACE، R/، man/، data/ و tests/ انجام می‌شود."],
        "# Package Maintenance\ncat(\"R CMD build pkg; R CMD check pkg_0.1.0.tar.gz; R CMD INSTALL pkg\\n\")",
        "R CMD build pkg; R CMD check pkg_0.1.0.tar.gz; R CMD INSTALL pkg",
        "بسته‌ها را در پروژه با renv ثبت کن و در اسکریپت‌ها از فراخوانی صریح package::function برای جلوگیری از تداخل نام استفاده کن.");

})();
