(function () {
    const add = rGroup("02. R Installation and Environment");

    add(23, "Installing R", "Installing R یکی از درس‌های دورهٔ R است. این بخش محیط اجرای R، RStudio، پروژه‌ها، فایل‌های راه‌اندازی و روش اجرای اسکریپت‌ها را معرفی می‌کند.",
        ["Installing R: R از طریق نصب‌کنندهٔ سیستم‌عامل یا ساخت از سورس نصب می‌شود و RStudio/VS Code محیط توسعه را فراهم می‌کنند.","در Installing R با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","مسیر کاری، workspace، فایل‌های .Rprofile و .Renviron رفتار نشست R را کنترل می‌کنند."],
        "# Installing R\ncat(\"R version available:\", nzchar(R.version.string), \"\\n\")\ncat(\"R console is ready\\n\")",
        "R version available: TRUE\nR console is ready",
        "برای هر پروژه یک پوشه و پروژهٔ جداگانه بساز تا فایل‌های کاری و خروجی‌ها روی هم نیفتند.");

    add(24, "Installing R on Windows", "Installing R on Windows یکی از درس‌های دورهٔ R است. این بخش محیط اجرای R، RStudio، پروژه‌ها، فایل‌های راه‌اندازی و روش اجرای اسکریپت‌ها را معرفی می‌کند.",
        ["Installing R on Windows: R از طریق نصب‌کنندهٔ سیستم‌عامل یا ساخت از سورس نصب می‌شود و RStudio/VS Code محیط توسعه را فراهم می‌کنند.","در Installing R on Windows با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","مسیر کاری، workspace، فایل‌های .Rprofile و .Renviron رفتار نشست R را کنترل می‌کنند."],
        "# Installing R on Windows\ncat(\"R version available:\", nzchar(R.version.string), \"\\n\")\ncat(\"R console is ready\\n\")",
        "R version available: TRUE\nR console is ready",
        "برای هر پروژه یک پوشه و پروژهٔ جداگانه بساز تا فایل‌های کاری و خروجی‌ها روی هم نیفتند.");

    add(25, "Installing R on Linux", "Installing R on Linux یکی از درس‌های دورهٔ R است. این بخش محیط اجرای R، RStudio، پروژه‌ها، فایل‌های راه‌اندازی و روش اجرای اسکریپت‌ها را معرفی می‌کند.",
        ["Installing R on Linux: R از طریق نصب‌کنندهٔ سیستم‌عامل یا ساخت از سورس نصب می‌شود و RStudio/VS Code محیط توسعه را فراهم می‌کنند.","در Installing R on Linux با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","مسیر کاری، workspace، فایل‌های .Rprofile و .Renviron رفتار نشست R را کنترل می‌کنند."],
        "# Installing R on Linux\ncat(\"R version available:\", nzchar(R.version.string), \"\\n\")\ncat(\"R console is ready\\n\")",
        "R version available: TRUE\nR console is ready",
        "برای هر پروژه یک پوشه و پروژهٔ جداگانه بساز تا فایل‌های کاری و خروجی‌ها روی هم نیفتند.");

    add(26, "Installing R on macOS", "Installing R on macOS یکی از درس‌های دورهٔ R است. این بخش محیط اجرای R، RStudio، پروژه‌ها، فایل‌های راه‌اندازی و روش اجرای اسکریپت‌ها را معرفی می‌کند.",
        ["Installing R on macOS: R از طریق نصب‌کنندهٔ سیستم‌عامل یا ساخت از سورس نصب می‌شود و RStudio/VS Code محیط توسعه را فراهم می‌کنند.","در Installing R on macOS با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","مسیر کاری، workspace، فایل‌های .Rprofile و .Renviron رفتار نشست R را کنترل می‌کنند."],
        "# Installing R on macOS\ncat(\"R version available:\", nzchar(R.version.string), \"\\n\")\ncat(\"R console is ready\\n\")",
        "R version available: TRUE\nR console is ready",
        "برای هر پروژه یک پوشه و پروژهٔ جداگانه بساز تا فایل‌های کاری و خروجی‌ها روی هم نیفتند.");

    add(27, "Installing R from Source", "Installing R from Source یکی از درس‌های دورهٔ R است. این بخش محیط اجرای R، RStudio، پروژه‌ها، فایل‌های راه‌اندازی و روش اجرای اسکریپت‌ها را معرفی می‌کند.",
        ["Installing R from Source: R از طریق نصب‌کنندهٔ سیستم‌عامل یا ساخت از سورس نصب می‌شود و RStudio/VS Code محیط توسعه را فراهم می‌کنند.","در Installing R from Source با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","مسیر کاری، workspace، فایل‌های .Rprofile و .Renviron رفتار نشست R را کنترل می‌کنند."],
        "# Installing R from Source\ncat(\"R version available:\", nzchar(R.version.string), \"\\n\")\ncat(\"R console is ready\\n\")",
        "R version available: TRUE\nR console is ready",
        "برای هر پروژه یک پوشه و پروژهٔ جداگانه بساز تا فایل‌های کاری و خروجی‌ها روی هم نیفتند.");

    add(28, "Updating R", "Updating R یکی از درس‌های دورهٔ R است. این بخش محیط اجرای R، RStudio، پروژه‌ها، فایل‌های راه‌اندازی و روش اجرای اسکریپت‌ها را معرفی می‌کند.",
        ["Updating R: R از طریق نصب‌کنندهٔ سیستم‌عامل یا ساخت از سورس نصب می‌شود و RStudio/VS Code محیط توسعه را فراهم می‌کنند.","در Updating R با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","مسیر کاری، workspace، فایل‌های .Rprofile و .Renviron رفتار نشست R را کنترل می‌کنند."],
        "# Updating R\ncat(\"R version available:\", nzchar(R.version.string), \"\\n\")\ncat(\"R console is ready\\n\")",
        "R version available: TRUE\nR console is ready",
        "برای هر پروژه یک پوشه و پروژهٔ جداگانه بساز تا فایل‌های کاری و خروجی‌ها روی هم نیفتند.");

    add(29, "Removing R", "Removing R یکی از درس‌های دورهٔ R است. این بخش محیط اجرای R، RStudio، پروژه‌ها، فایل‌های راه‌اندازی و روش اجرای اسکریپت‌ها را معرفی می‌کند.",
        ["Removing R: R از طریق نصب‌کنندهٔ سیستم‌عامل یا ساخت از سورس نصب می‌شود و RStudio/VS Code محیط توسعه را فراهم می‌کنند.","در Removing R با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","مسیر کاری، workspace، فایل‌های .Rprofile و .Renviron رفتار نشست R را کنترل می‌کنند."],
        "# Removing R\ncat(\"R version available:\", nzchar(R.version.string), \"\\n\")\ncat(\"R console is ready\\n\")",
        "R version available: TRUE\nR console is ready",
        "برای هر پروژه یک پوشه و پروژهٔ جداگانه بساز تا فایل‌های کاری و خروجی‌ها روی هم نیفتند.");

    add(30, "R GUI", "R GUI یکی از درس‌های دورهٔ R است. این بخش محیط اجرای R، RStudio، پروژه‌ها، فایل‌های راه‌اندازی و روش اجرای اسکریپت‌ها را معرفی می‌کند.",
        ["R GUI: R از طریق نصب‌کنندهٔ سیستم‌عامل یا ساخت از سورس نصب می‌شود و RStudio/VS Code محیط توسعه را فراهم می‌کنند.","در R GUI با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","مسیر کاری، workspace، فایل‌های .Rprofile و .Renviron رفتار نشست R را کنترل می‌کنند."],
        "# R GUI\ncat(\"R version available:\", nzchar(R.version.string), \"\\n\")\ncat(\"R console is ready\\n\")",
        "R version available: TRUE\nR console is ready",
        "برای هر پروژه یک پوشه و پروژهٔ جداگانه بساز تا فایل‌های کاری و خروجی‌ها روی هم نیفتند.");

    add(31, "R Console", "R Console یکی از درس‌های دورهٔ R است. این بخش محیط اجرای R، RStudio، پروژه‌ها، فایل‌های راه‌اندازی و روش اجرای اسکریپت‌ها را معرفی می‌کند.",
        ["R Console: R از طریق نصب‌کنندهٔ سیستم‌عامل یا ساخت از سورس نصب می‌شود و RStudio/VS Code محیط توسعه را فراهم می‌کنند.","در R Console با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","مسیر کاری، workspace، فایل‌های .Rprofile و .Renviron رفتار نشست R را کنترل می‌کنند."],
        "# R Console\ncat(\"R version available:\", nzchar(R.version.string), \"\\n\")\ncat(\"R console is ready\\n\")",
        "R version available: TRUE\nR console is ready",
        "برای هر پروژه یک پوشه و پروژهٔ جداگانه بساز تا فایل‌های کاری و خروجی‌ها روی هم نیفتند.");

    add(32, "R Terminal", "R Terminal یکی از درس‌های دورهٔ R است. این بخش محیط اجرای R، RStudio، پروژه‌ها، فایل‌های راه‌اندازی و روش اجرای اسکریپت‌ها را معرفی می‌کند.",
        ["R Terminal: R از طریق نصب‌کنندهٔ سیستم‌عامل یا ساخت از سورس نصب می‌شود و RStudio/VS Code محیط توسعه را فراهم می‌کنند.","در R Terminal با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","مسیر کاری، workspace، فایل‌های .Rprofile و .Renviron رفتار نشست R را کنترل می‌کنند."],
        "# R Terminal\ncat(\"R version available:\", nzchar(R.version.string), \"\\n\")\ncat(\"R console is ready\\n\")",
        "R version available: TRUE\nR console is ready",
        "برای هر پروژه یک پوشه و پروژهٔ جداگانه بساز تا فایل‌های کاری و خروجی‌ها روی هم نیفتند.");

    add(33, "RStudio", "RStudio یکی از درس‌های دورهٔ R است. این بخش محیط اجرای R، RStudio، پروژه‌ها، فایل‌های راه‌اندازی و روش اجرای اسکریپت‌ها را معرفی می‌کند.",
        ["RStudio: R از طریق نصب‌کنندهٔ سیستم‌عامل یا ساخت از سورس نصب می‌شود و RStudio/VS Code محیط توسعه را فراهم می‌کنند.","در RStudio با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","مسیر کاری، workspace، فایل‌های .Rprofile و .Renviron رفتار نشست R را کنترل می‌کنند."],
        "# RStudio\nproject <- list(name = \"demo\", type = \"RStudio Project\")\ncat(project$name, \"-\", project$type, \"\\n\")",
        "demo - RStudio Project",
        "برای هر پروژه یک پوشه و پروژهٔ جداگانه بساز تا فایل‌های کاری و خروجی‌ها روی هم نیفتند.");

    add(34, "Posit RStudio IDE", "Posit RStudio IDE یکی از درس‌های دورهٔ R است. این بخش محیط اجرای R، RStudio، پروژه‌ها، فایل‌های راه‌اندازی و روش اجرای اسکریپت‌ها را معرفی می‌کند.",
        ["Posit RStudio IDE: R از طریق نصب‌کنندهٔ سیستم‌عامل یا ساخت از سورس نصب می‌شود و RStudio/VS Code محیط توسعه را فراهم می‌کنند.","در Posit RStudio IDE با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","مسیر کاری، workspace، فایل‌های .Rprofile و .Renviron رفتار نشست R را کنترل می‌کنند."],
        "# Posit RStudio IDE\nproject <- list(name = \"demo\", type = \"RStudio Project\")\ncat(project$name, \"-\", project$type, \"\\n\")",
        "demo - RStudio Project",
        "برای هر پروژه یک پوشه و پروژهٔ جداگانه بساز تا فایل‌های کاری و خروجی‌ها روی هم نیفتند.");

    add(35, "RStudio Projects", "RStudio Projects یکی از درس‌های دورهٔ R است. این بخش محیط اجرای R، RStudio، پروژه‌ها، فایل‌های راه‌اندازی و روش اجرای اسکریپت‌ها را معرفی می‌کند.",
        ["RStudio Projects: R از طریق نصب‌کنندهٔ سیستم‌عامل یا ساخت از سورس نصب می‌شود و RStudio/VS Code محیط توسعه را فراهم می‌کنند.","در RStudio Projects با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","مسیر کاری، workspace، فایل‌های .Rprofile و .Renviron رفتار نشست R را کنترل می‌کنند."],
        "# RStudio Projects\nproject <- list(name = \"demo\", type = \"RStudio Project\")\ncat(project$name, \"-\", project$type, \"\\n\")",
        "demo - RStudio Project",
        "برای هر پروژه یک پوشه و پروژهٔ جداگانه بساز تا فایل‌های کاری و خروجی‌ها روی هم نیفتند.");

    add(36, "RStudio Editor", "RStudio Editor یکی از درس‌های دورهٔ R است. این بخش محیط اجرای R، RStudio، پروژه‌ها، فایل‌های راه‌اندازی و روش اجرای اسکریپت‌ها را معرفی می‌کند.",
        ["RStudio Editor: R از طریق نصب‌کنندهٔ سیستم‌عامل یا ساخت از سورس نصب می‌شود و RStudio/VS Code محیط توسعه را فراهم می‌کنند.","در RStudio Editor با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","مسیر کاری، workspace، فایل‌های .Rprofile و .Renviron رفتار نشست R را کنترل می‌کنند."],
        "# RStudio Editor\nproject <- list(name = \"demo\", type = \"RStudio Project\")\ncat(project$name, \"-\", project$type, \"\\n\")",
        "demo - RStudio Project",
        "برای هر پروژه یک پوشه و پروژهٔ جداگانه بساز تا فایل‌های کاری و خروجی‌ها روی هم نیفتند.");

    add(37, "RStudio Environment Pane", "RStudio Environment Pane یکی از درس‌های دورهٔ R است. این بخش محیط اجرای R، RStudio، پروژه‌ها، فایل‌های راه‌اندازی و روش اجرای اسکریپت‌ها را معرفی می‌کند.",
        ["RStudio Environment Pane: R از طریق نصب‌کنندهٔ سیستم‌عامل یا ساخت از سورس نصب می‌شود و RStudio/VS Code محیط توسعه را فراهم می‌کنند.","در RStudio Environment Pane با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","مسیر کاری، workspace، فایل‌های .Rprofile و .Renviron رفتار نشست R را کنترل می‌کنند."],
        "# RStudio Environment Pane\nproject <- list(name = \"demo\", type = \"RStudio Project\")\ncat(project$name, \"-\", project$type, \"\\n\")",
        "demo - RStudio Project",
        "برای هر پروژه یک پوشه و پروژهٔ جداگانه بساز تا فایل‌های کاری و خروجی‌ها روی هم نیفتند.");

    add(38, "RStudio Console", "RStudio Console یکی از درس‌های دورهٔ R است. این بخش محیط اجرای R، RStudio، پروژه‌ها، فایل‌های راه‌اندازی و روش اجرای اسکریپت‌ها را معرفی می‌کند.",
        ["RStudio Console: R از طریق نصب‌کنندهٔ سیستم‌عامل یا ساخت از سورس نصب می‌شود و RStudio/VS Code محیط توسعه را فراهم می‌کنند.","در RStudio Console با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","مسیر کاری، workspace، فایل‌های .Rprofile و .Renviron رفتار نشست R را کنترل می‌کنند."],
        "# RStudio Console\nproject <- list(name = \"demo\", type = \"RStudio Project\")\ncat(project$name, \"-\", project$type, \"\\n\")",
        "demo - RStudio Project",
        "برای هر پروژه یک پوشه و پروژهٔ جداگانه بساز تا فایل‌های کاری و خروجی‌ها روی هم نیفتند.");

    add(39, "RStudio Files Pane", "RStudio Files Pane یکی از درس‌های دورهٔ R است. این بخش محیط اجرای R، RStudio، پروژه‌ها، فایل‌های راه‌اندازی و روش اجرای اسکریپت‌ها را معرفی می‌کند.",
        ["RStudio Files Pane: R از طریق نصب‌کنندهٔ سیستم‌عامل یا ساخت از سورس نصب می‌شود و RStudio/VS Code محیط توسعه را فراهم می‌کنند.","در RStudio Files Pane با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","مسیر کاری، workspace، فایل‌های .Rprofile و .Renviron رفتار نشست R را کنترل می‌کنند."],
        "# RStudio Files Pane\nproject <- list(name = \"demo\", type = \"RStudio Project\")\ncat(project$name, \"-\", project$type, \"\\n\")",
        "demo - RStudio Project",
        "برای هر پروژه یک پوشه و پروژهٔ جداگانه بساز تا فایل‌های کاری و خروجی‌ها روی هم نیفتند.");

    add(40, "RStudio Plots Pane", "RStudio Plots Pane یکی از درس‌های دورهٔ R است. این بخش محیط اجرای R، RStudio، پروژه‌ها، فایل‌های راه‌اندازی و روش اجرای اسکریپت‌ها را معرفی می‌کند.",
        ["RStudio Plots Pane: R از طریق نصب‌کنندهٔ سیستم‌عامل یا ساخت از سورس نصب می‌شود و RStudio/VS Code محیط توسعه را فراهم می‌کنند.","در RStudio Plots Pane با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","مسیر کاری، workspace، فایل‌های .Rprofile و .Renviron رفتار نشست R را کنترل می‌کنند."],
        "# RStudio Plots Pane\nproject <- list(name = \"demo\", type = \"RStudio Project\")\ncat(project$name, \"-\", project$type, \"\\n\")",
        "demo - RStudio Project",
        "برای هر پروژه یک پوشه و پروژهٔ جداگانه بساز تا فایل‌های کاری و خروجی‌ها روی هم نیفتند.");

    add(41, "RStudio Packages Pane", "RStudio Packages Pane یکی از درس‌های دورهٔ R است. این بخش محیط اجرای R، RStudio، پروژه‌ها، فایل‌های راه‌اندازی و روش اجرای اسکریپت‌ها را معرفی می‌کند.",
        ["RStudio Packages Pane: R از طریق نصب‌کنندهٔ سیستم‌عامل یا ساخت از سورس نصب می‌شود و RStudio/VS Code محیط توسعه را فراهم می‌کنند.","در RStudio Packages Pane با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","مسیر کاری، workspace، فایل‌های .Rprofile و .Renviron رفتار نشست R را کنترل می‌کنند."],
        "# RStudio Packages Pane\nproject <- list(name = \"demo\", type = \"RStudio Project\")\ncat(project$name, \"-\", project$type, \"\\n\")",
        "demo - RStudio Project",
        "برای هر پروژه یک پوشه و پروژهٔ جداگانه بساز تا فایل‌های کاری و خروجی‌ها روی هم نیفتند.");

    add(42, "RStudio Help Pane", "RStudio Help Pane یکی از درس‌های دورهٔ R است. این بخش محیط اجرای R، RStudio، پروژه‌ها، فایل‌های راه‌اندازی و روش اجرای اسکریپت‌ها را معرفی می‌کند.",
        ["RStudio Help Pane: R از طریق نصب‌کنندهٔ سیستم‌عامل یا ساخت از سورس نصب می‌شود و RStudio/VS Code محیط توسعه را فراهم می‌کنند.","در RStudio Help Pane با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","مسیر کاری، workspace، فایل‌های .Rprofile و .Renviron رفتار نشست R را کنترل می‌کنند."],
        "# RStudio Help Pane\nproject <- list(name = \"demo\", type = \"RStudio Project\")\ncat(project$name, \"-\", project$type, \"\\n\")",
        "demo - RStudio Project",
        "برای هر پروژه یک پوشه و پروژهٔ جداگانه بساز تا فایل‌های کاری و خروجی‌ها روی هم نیفتند.");

    add(43, "RStudio Keyboard Shortcuts", "RStudio Keyboard Shortcuts یکی از درس‌های دورهٔ R است. این بخش محیط اجرای R، RStudio، پروژه‌ها، فایل‌های راه‌اندازی و روش اجرای اسکریپت‌ها را معرفی می‌کند.",
        ["RStudio Keyboard Shortcuts: R از طریق نصب‌کنندهٔ سیستم‌عامل یا ساخت از سورس نصب می‌شود و RStudio/VS Code محیط توسعه را فراهم می‌کنند.","در RStudio Keyboard Shortcuts با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","مسیر کاری، workspace، فایل‌های .Rprofile و .Renviron رفتار نشست R را کنترل می‌کنند."],
        "# RStudio Keyboard Shortcuts\nproject <- list(name = \"demo\", type = \"RStudio Project\")\ncat(project$name, \"-\", project$type, \"\\n\")",
        "demo - RStudio Project",
        "برای هر پروژه یک پوشه و پروژهٔ جداگانه بساز تا فایل‌های کاری و خروجی‌ها روی هم نیفتند.");

    add(44, "RStudio Configuration", "RStudio Configuration یکی از درس‌های دورهٔ R است. این بخش محیط اجرای R، RStudio، پروژه‌ها، فایل‌های راه‌اندازی و روش اجرای اسکریپت‌ها را معرفی می‌کند.",
        ["RStudio Configuration: R از طریق نصب‌کنندهٔ سیستم‌عامل یا ساخت از سورس نصب می‌شود و RStudio/VS Code محیط توسعه را فراهم می‌کنند.","در RStudio Configuration با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","مسیر کاری، workspace، فایل‌های .Rprofile و .Renviron رفتار نشست R را کنترل می‌کنند."],
        "# RStudio Configuration\nproject <- list(name = \"demo\", type = \"RStudio Project\")\ncat(project$name, \"-\", project$type, \"\\n\")",
        "demo - RStudio Project",
        "برای هر پروژه یک پوشه و پروژهٔ جداگانه بساز تا فایل‌های کاری و خروجی‌ها روی هم نیفتند.");

    add(45, "Visual Studio Code for R", "Visual Studio Code for R یکی از درس‌های دورهٔ R است. این بخش محیط اجرای R، RStudio، پروژه‌ها، فایل‌های راه‌اندازی و روش اجرای اسکریپت‌ها را معرفی می‌کند.",
        ["Visual Studio Code for R: R از طریق نصب‌کنندهٔ سیستم‌عامل یا ساخت از سورس نصب می‌شود و RStudio/VS Code محیط توسعه را فراهم می‌کنند.","در Visual Studio Code for R با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","مسیر کاری، workspace، فایل‌های .Rprofile و .Renviron رفتار نشست R را کنترل می‌کنند."],
        "# Visual Studio Code for R\nproject <- list(name = \"demo\", type = \"RStudio Project\")\ncat(project$name, \"-\", project$type, \"\\n\")",
        "demo - RStudio Project",
        "برای هر پروژه یک پوشه و پروژهٔ جداگانه بساز تا فایل‌های کاری و خروجی‌ها روی هم نیفتند.");

    add(46, "R Extensions", "R Extensions یکی از درس‌های دورهٔ R است. این بخش محیط اجرای R، RStudio، پروژه‌ها، فایل‌های راه‌اندازی و روش اجرای اسکریپت‌ها را معرفی می‌کند.",
        ["R Extensions: R از طریق نصب‌کنندهٔ سیستم‌عامل یا ساخت از سورس نصب می‌شود و RStudio/VS Code محیط توسعه را فراهم می‌کنند.","در R Extensions با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","مسیر کاری، workspace، فایل‌های .Rprofile و .Renviron رفتار نشست R را کنترل می‌کنند."],
        "# R Extensions\nproject <- list(name = \"demo\", type = \"RStudio Project\")\ncat(project$name, \"-\", project$type, \"\\n\")",
        "demo - RStudio Project",
        "برای هر پروژه یک پوشه و پروژهٔ جداگانه بساز تا فایل‌های کاری و خروجی‌ها روی هم نیفتند.");

    add(47, "R Notebooks", "R Notebooks یکی از درس‌های دورهٔ R است. این بخش محیط اجرای R، RStudio، پروژه‌ها، فایل‌های راه‌اندازی و روش اجرای اسکریپت‌ها را معرفی می‌کند.",
        ["R Notebooks: R از طریق نصب‌کنندهٔ سیستم‌عامل یا ساخت از سورس نصب می‌شود و RStudio/VS Code محیط توسعه را فراهم می‌کنند.","در R Notebooks با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","مسیر کاری، workspace، فایل‌های .Rprofile و .Renviron رفتار نشست R را کنترل می‌کنند."],
        "# R Notebooks\nreport <- c(\"# Report\", \"\", \"```{r}\", \"1 + 1\", \"```\")\ncat(\"document lines:\", length(report), \"\\n\")",
        "document lines: 5",
        "برای هر پروژه یک پوشه و پروژهٔ جداگانه بساز تا فایل‌های کاری و خروجی‌ها روی هم نیفتند.");

    add(48, "R Markdown", "R Markdown یکی از درس‌های دورهٔ R است. این بخش محیط اجرای R، RStudio، پروژه‌ها، فایل‌های راه‌اندازی و روش اجرای اسکریپت‌ها را معرفی می‌کند.",
        ["R Markdown: R از طریق نصب‌کنندهٔ سیستم‌عامل یا ساخت از سورس نصب می‌شود و RStudio/VS Code محیط توسعه را فراهم می‌کنند.","در R Markdown با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","مسیر کاری، workspace، فایل‌های .Rprofile و .Renviron رفتار نشست R را کنترل می‌کنند."],
        "# R Markdown\nreport <- c(\"# Report\", \"\", \"```{r}\", \"1 + 1\", \"```\")\ncat(\"document lines:\", length(report), \"\\n\")",
        "document lines: 5",
        "برای هر پروژه یک پوشه و پروژهٔ جداگانه بساز تا فایل‌های کاری و خروجی‌ها روی هم نیفتند.");

    add(49, "Quarto", "Quarto یکی از درس‌های دورهٔ R است. این بخش محیط اجرای R، RStudio، پروژه‌ها، فایل‌های راه‌اندازی و روش اجرای اسکریپت‌ها را معرفی می‌کند.",
        ["Quarto: R از طریق نصب‌کنندهٔ سیستم‌عامل یا ساخت از سورس نصب می‌شود و RStudio/VS Code محیط توسعه را فراهم می‌کنند.","در Quarto با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","مسیر کاری، workspace، فایل‌های .Rprofile و .Renviron رفتار نشست R را کنترل می‌کنند."],
        "# Quarto\nreport <- c(\"# Report\", \"\", \"```{r}\", \"1 + 1\", \"```\")\ncat(\"document lines:\", length(report), \"\\n\")",
        "document lines: 5",
        "برای هر پروژه یک پوشه و پروژهٔ جداگانه بساز تا فایل‌های کاری و خروجی‌ها روی هم نیفتند.");

    add(50, "R Interactive Sessions", "R Interactive Sessions یکی از درس‌های دورهٔ R است. این بخش محیط اجرای R، RStudio، پروژه‌ها، فایل‌های راه‌اندازی و روش اجرای اسکریپت‌ها را معرفی می‌کند.",
        ["R Interactive Sessions: R از طریق نصب‌کنندهٔ سیستم‌عامل یا ساخت از سورس نصب می‌شود و RStudio/VS Code محیط توسعه را فراهم می‌کنند.","در R Interactive Sessions با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","مسیر کاری، workspace، فایل‌های .Rprofile و .Renviron رفتار نشست R را کنترل می‌کنند."],
        "# R Interactive Sessions\ncat(\"R version available:\", nzchar(R.version.string), \"\\n\")\ncat(\"R console is ready\\n\")",
        "R version available: TRUE\nR console is ready",
        "برای هر پروژه یک پوشه و پروژهٔ جداگانه بساز تا فایل‌های کاری و خروجی‌ها روی هم نیفتند.");

    add(51, "R Scripts", "R Scripts یکی از درس‌های دورهٔ R است. این بخش محیط اجرای R، RStudio، پروژه‌ها، فایل‌های راه‌اندازی و روش اجرای اسکریپت‌ها را معرفی می‌کند.",
        ["R Scripts: R از طریق نصب‌کنندهٔ سیستم‌عامل یا ساخت از سورس نصب می‌شود و RStudio/VS Code محیط توسعه را فراهم می‌کنند.","در R Scripts با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","مسیر کاری، workspace، فایل‌های .Rprofile و .Renviron رفتار نشست R را کنترل می‌کنند."],
        "# R Scripts\n# save as demo.R and run: Rscript demo.R\ncat(\"script executed\\n\")",
        "script executed",
        "برای هر پروژه یک پوشه و پروژهٔ جداگانه بساز تا فایل‌های کاری و خروجی‌ها روی هم نیفتند.");

    add(52, "Running R Scripts", "Running R Scripts یکی از درس‌های دورهٔ R است. این بخش محیط اجرای R، RStudio، پروژه‌ها، فایل‌های راه‌اندازی و روش اجرای اسکریپت‌ها را معرفی می‌کند.",
        ["Running R Scripts: R از طریق نصب‌کنندهٔ سیستم‌عامل یا ساخت از سورس نصب می‌شود و RStudio/VS Code محیط توسعه را فراهم می‌کنند.","در Running R Scripts با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","مسیر کاری، workspace، فایل‌های .Rprofile و .Renviron رفتار نشست R را کنترل می‌کنند."],
        "# Running R Scripts\n# save as demo.R and run: Rscript demo.R\ncat(\"script executed\\n\")",
        "script executed",
        "برای هر پروژه یک پوشه و پروژهٔ جداگانه بساز تا فایل‌های کاری و خروجی‌ها روی هم نیفتند.");

    add(53, "Saving R Workspaces", "Saving R Workspaces یکی از درس‌های دورهٔ R است. این بخش محیط اجرای R، RStudio، پروژه‌ها، فایل‌های راه‌اندازی و روش اجرای اسکریپت‌ها را معرفی می‌کند.",
        ["Saving R Workspaces: R از طریق نصب‌کنندهٔ سیستم‌عامل یا ساخت از سورس نصب می‌شود و RStudio/VS Code محیط توسعه را فراهم می‌کنند.","در Saving R Workspaces با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","مسیر کاری، workspace، فایل‌های .Rprofile و .Renviron رفتار نشست R را کنترل می‌کنند."],
        "# Saving R Workspaces\nx <- 42\nf <- tempfile(fileext = \".RData\")\nsave.image(f)\nrm(x)\nload(f)\ncat(\"restored x:\", x, \"\\n\")\nunlink(f)",
        "restored x: 42",
        "برای هر پروژه یک پوشه و پروژهٔ جداگانه بساز تا فایل‌های کاری و خروجی‌ها روی هم نیفتند.");

    add(54, "Loading R Workspaces", "Loading R Workspaces یکی از درس‌های دورهٔ R است. این بخش محیط اجرای R، RStudio، پروژه‌ها، فایل‌های راه‌اندازی و روش اجرای اسکریپت‌ها را معرفی می‌کند.",
        ["Loading R Workspaces: R از طریق نصب‌کنندهٔ سیستم‌عامل یا ساخت از سورس نصب می‌شود و RStudio/VS Code محیط توسعه را فراهم می‌کنند.","در Loading R Workspaces با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","مسیر کاری، workspace، فایل‌های .Rprofile و .Renviron رفتار نشست R را کنترل می‌کنند."],
        "# Loading R Workspaces\nx <- 42\nf <- tempfile(fileext = \".RData\")\nsave.image(f)\nrm(x)\nload(f)\ncat(\"restored x:\", x, \"\\n\")\nunlink(f)",
        "restored x: 42",
        "برای هر پروژه یک پوشه و پروژهٔ جداگانه بساز تا فایل‌های کاری و خروجی‌ها روی هم نیفتند.");

    add(55, "R Working Directory", "R Working Directory یکی از درس‌های دورهٔ R است. این بخش محیط اجرای R، RStudio، پروژه‌ها، فایل‌های راه‌اندازی و روش اجرای اسکریپت‌ها را معرفی می‌کند.",
        ["R Working Directory: R از طریق نصب‌کنندهٔ سیستم‌عامل یا ساخت از سورس نصب می‌شود و RStudio/VS Code محیط توسعه را فراهم می‌کنند.","در R Working Directory با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","مسیر کاری، workspace، فایل‌های .Rprofile و .Renviron رفتار نشست R را کنترل می‌کنند."],
        "# R Working Directory\nold <- getwd()\nsetwd(tempdir())\ncat(\"inside temp:\", normalizePath(getwd()) == normalizePath(tempdir()), \"\\n\")\nsetwd(old)",
        "inside temp: TRUE",
        "برای هر پروژه یک پوشه و پروژهٔ جداگانه بساز تا فایل‌های کاری و خروجی‌ها روی هم نیفتند.");

    add(56, "getwd()", "getwd() یکی از درس‌های دورهٔ R است. این بخش محیط اجرای R، RStudio، پروژه‌ها، فایل‌های راه‌اندازی و روش اجرای اسکریپت‌ها را معرفی می‌کند.",
        ["getwd(): R از طریق نصب‌کنندهٔ سیستم‌عامل یا ساخت از سورس نصب می‌شود و RStudio/VS Code محیط توسعه را فراهم می‌کنند.","در getwd() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","مسیر کاری، workspace، فایل‌های .Rprofile و .Renviron رفتار نشست R را کنترل می‌کنند."],
        "# getwd()\nold <- getwd()\nsetwd(tempdir())\ncat(\"inside temp:\", normalizePath(getwd()) == normalizePath(tempdir()), \"\\n\")\nsetwd(old)",
        "inside temp: TRUE",
        "برای هر پروژه یک پوشه و پروژهٔ جداگانه بساز تا فایل‌های کاری و خروجی‌ها روی هم نیفتند.");

    add(57, "setwd()", "setwd() یکی از درس‌های دورهٔ R است. این بخش محیط اجرای R، RStudio، پروژه‌ها، فایل‌های راه‌اندازی و روش اجرای اسکریپت‌ها را معرفی می‌کند.",
        ["setwd(): R از طریق نصب‌کنندهٔ سیستم‌عامل یا ساخت از سورس نصب می‌شود و RStudio/VS Code محیط توسعه را فراهم می‌کنند.","در setwd() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","مسیر کاری، workspace، فایل‌های .Rprofile و .Renviron رفتار نشست R را کنترل می‌کنند."],
        "# setwd()\nold <- getwd()\nsetwd(tempdir())\ncat(\"inside temp:\", normalizePath(getwd()) == normalizePath(tempdir()), \"\\n\")\nsetwd(old)",
        "inside temp: TRUE",
        "برای هر پروژه یک پوشه و پروژهٔ جداگانه بساز تا فایل‌های کاری و خروجی‌ها روی هم نیفتند.");

    add(58, "R Search Path", "R Search Path یکی از درس‌های دورهٔ R است. این بخش محیط اجرای R، RStudio، پروژه‌ها، فایل‌های راه‌اندازی و روش اجرای اسکریپت‌ها را معرفی می‌کند.",
        ["R Search Path: R از طریق نصب‌کنندهٔ سیستم‌عامل یا ساخت از سورس نصب می‌شود و RStudio/VS Code محیط توسعه را فراهم می‌کنند.","در R Search Path با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","مسیر کاری، workspace، فایل‌های .Rprofile و .Renviron رفتار نشست R را کنترل می‌کنند."],
        "# R Search Path\nprofile <- file.path(tempdir(), \".Rprofile\")\nwriteLines(\"options(digits = 3)\", profile)\ncat(\"profile exists:\", file.exists(profile), \"\\n\")\nunlink(profile)",
        "profile exists: TRUE",
        "برای هر پروژه یک پوشه و پروژهٔ جداگانه بساز تا فایل‌های کاری و خروجی‌ها روی هم نیفتند.");

    add(59, "R Startup Files", "R Startup Files یکی از درس‌های دورهٔ R است. این بخش محیط اجرای R، RStudio، پروژه‌ها، فایل‌های راه‌اندازی و روش اجرای اسکریپت‌ها را معرفی می‌کند.",
        ["R Startup Files: R از طریق نصب‌کنندهٔ سیستم‌عامل یا ساخت از سورس نصب می‌شود و RStudio/VS Code محیط توسعه را فراهم می‌کنند.","در R Startup Files با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","مسیر کاری، workspace، فایل‌های .Rprofile و .Renviron رفتار نشست R را کنترل می‌کنند."],
        "# R Startup Files\nprofile <- file.path(tempdir(), \".Rprofile\")\nwriteLines(\"options(digits = 3)\", profile)\ncat(\"profile exists:\", file.exists(profile), \"\\n\")\nunlink(profile)",
        "profile exists: TRUE",
        "برای هر پروژه یک پوشه و پروژهٔ جداگانه بساز تا فایل‌های کاری و خروجی‌ها روی هم نیفتند.");

    add(60, ".Rprofile", ".Rprofile یکی از درس‌های دورهٔ R است. این بخش محیط اجرای R، RStudio، پروژه‌ها، فایل‌های راه‌اندازی و روش اجرای اسکریپت‌ها را معرفی می‌کند.",
        [".Rprofile: R از طریق نصب‌کنندهٔ سیستم‌عامل یا ساخت از سورس نصب می‌شود و RStudio/VS Code محیط توسعه را فراهم می‌کنند.","در .Rprofile با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","مسیر کاری، workspace، فایل‌های .Rprofile و .Renviron رفتار نشست R را کنترل می‌کنند."],
        "# .Rprofile\nprofile <- file.path(tempdir(), \".Rprofile\")\nwriteLines(\"options(digits = 3)\", profile)\ncat(\"profile exists:\", file.exists(profile), \"\\n\")\nunlink(profile)",
        "profile exists: TRUE",
        "برای هر پروژه یک پوشه و پروژهٔ جداگانه بساز تا فایل‌های کاری و خروجی‌ها روی هم نیفتند.");

    add(61, ".Renviron", ".Renviron یکی از درس‌های دورهٔ R است. این بخش محیط اجرای R، RStudio، پروژه‌ها، فایل‌های راه‌اندازی و روش اجرای اسکریپت‌ها را معرفی می‌کند.",
        [".Renviron: R از طریق نصب‌کنندهٔ سیستم‌عامل یا ساخت از سورس نصب می‌شود و RStudio/VS Code محیط توسعه را فراهم می‌کنند.","در .Renviron با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","مسیر کاری، workspace، فایل‌های .Rprofile و .Renviron رفتار نشست R را کنترل می‌کنند."],
        "# .Renviron\nprofile <- file.path(tempdir(), \".Rprofile\")\nwriteLines(\"options(digits = 3)\", profile)\ncat(\"profile exists:\", file.exists(profile), \"\\n\")\nunlink(profile)",
        "profile exists: TRUE",
        "برای هر پروژه یک پوشه و پروژهٔ جداگانه بساز تا فایل‌های کاری و خروجی‌ها روی هم نیفتند.");

    add(62, "R Environment Variables", "R Environment Variables یکی از درس‌های دورهٔ R است. این بخش محیط اجرای R، RStudio، پروژه‌ها، فایل‌های راه‌اندازی و روش اجرای اسکریپت‌ها را معرفی می‌کند.",
        ["R Environment Variables: R از طریق نصب‌کنندهٔ سیستم‌عامل یا ساخت از سورس نصب می‌شود و RStudio/VS Code محیط توسعه را فراهم می‌کنند.","در R Environment Variables با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","مسیر کاری، workspace، فایل‌های .Rprofile و .Renviron رفتار نشست R را کنترل می‌کنند."],
        "# R Environment Variables\nprofile <- file.path(tempdir(), \".Rprofile\")\nwriteLines(\"options(digits = 3)\", profile)\ncat(\"profile exists:\", file.exists(profile), \"\\n\")\nunlink(profile)",
        "profile exists: TRUE",
        "برای هر پروژه یک پوشه و پروژهٔ جداگانه بساز تا فایل‌های کاری و خروجی‌ها روی هم نیفتند.");

})();
