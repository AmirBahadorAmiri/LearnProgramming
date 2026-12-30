(function () {
    const add = rGroup("32. R Object-Oriented Programming");

    add(1366, "R Classes and Objects", "R Classes and Objects یکی از درس‌های دورهٔ R است. R سه نظام شی‌گرا دارد: S3 ساده و پویا، S4 رسمی و چندتابعی، و R6/Reference Classes مبتنی بر ارجاع و تغییرپذیر.",
        ["R Classes and Objects: در S3 کلاس فقط ویژگی class است و generic با UseMethod بر اساس کلاس شیء متد مناسب را صدا می‌زند؛ S4 کلاس، اسلات و اعتبارسنجی را صریح تعریف می‌کند.","در R Classes and Objects با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","R6 و Reference Classes اشیای تغییرپذیر با متد و وضعیت مشترک می‌سازند و برای وضعیت‌های پیچیده و برنامه‌نویسی کاربردی مناسب‌اند."],
        "# R Classes and Objects\ncat(class(1), class(1L), class(data.frame()), \"\\n\")",
        "numeric integer data.frame",
        "برای بیشتر تحلیل‌های داده S3 کافی است؛ وقتی اعتبارسنجی نوعی و چندتابعی بودن واقعاً لازم شد به S4 یا R6 برو.");

    add(1367, "Object-Oriented Programming", "Object-Oriented Programming یکی از درس‌های دورهٔ R است. R سه نظام شی‌گرا دارد: S3 ساده و پویا، S4 رسمی و چندتابعی، و R6/Reference Classes مبتنی بر ارجاع و تغییرپذیر.",
        ["Object-Oriented Programming: در S3 کلاس فقط ویژگی class است و generic با UseMethod بر اساس کلاس شیء متد مناسب را صدا می‌زند؛ S4 کلاس، اسلات و اعتبارسنجی را صریح تعریف می‌کند.","در Object-Oriented Programming با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","R6 و Reference Classes اشیای تغییرپذیر با متد و وضعیت مشترک می‌سازند و برای وضعیت‌های پیچیده و برنامه‌نویسی کاربردی مناسب‌اند."],
        "# Object-Oriented Programming\ncat(class(1), class(1L), class(data.frame()), \"\\n\")",
        "numeric integer data.frame",
        "برای بیشتر تحلیل‌های داده S3 کافی است؛ وقتی اعتبارسنجی نوعی و چندتابعی بودن واقعاً لازم شد به S4 یا R6 برو.");

    add(1368, "R Object Systems", "R Object Systems یکی از درس‌های دورهٔ R است. R سه نظام شی‌گرا دارد: S3 ساده و پویا، S4 رسمی و چندتابعی، و R6/Reference Classes مبتنی بر ارجاع و تغییرپذیر.",
        ["R Object Systems: در S3 کلاس فقط ویژگی class است و generic با UseMethod بر اساس کلاس شیء متد مناسب را صدا می‌زند؛ S4 کلاس، اسلات و اعتبارسنجی را صریح تعریف می‌کند.","در R Object Systems با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","R6 و Reference Classes اشیای تغییرپذیر با متد و وضعیت مشترک می‌سازند و برای وضعیت‌های پیچیده و برنامه‌نویسی کاربردی مناسب‌اند."],
        "# R Object Systems\ncat(class(1), class(1L), class(data.frame()), \"\\n\")",
        "numeric integer data.frame",
        "برای بیشتر تحلیل‌های داده S3 کافی است؛ وقتی اعتبارسنجی نوعی و چندتابعی بودن واقعاً لازم شد به S4 یا R6 برو.");

    add(1369, "S3 Classes", "S3 Classes یکی از درس‌های دورهٔ R است. R سه نظام شی‌گرا دارد: S3 ساده و پویا، S4 رسمی و چندتابعی، و R6/Reference Classes مبتنی بر ارجاع و تغییرپذیر.",
        ["S3 Classes: در S3 کلاس فقط ویژگی class است و generic با UseMethod بر اساس کلاس شیء متد مناسب را صدا می‌زند؛ S4 کلاس، اسلات و اعتبارسنجی را صریح تعریف می‌کند.","در S3 Classes با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","R6 و Reference Classes اشیای تغییرپذیر با متد و وضعیت مشترک می‌سازند و برای وضعیت‌های پیچیده و برنامه‌نویسی کاربردی مناسب‌اند."],
        "# S3 Classes\nx <- structure(list(a = 1), class = \"demo\")\ncat(class(x), x$a, inherits(x, \"demo\"), \"\\n\")",
        "demo 1 TRUE",
        "برای بیشتر تحلیل‌های داده S3 کافی است؛ وقتی اعتبارسنجی نوعی و چندتابعی بودن واقعاً لازم شد به S4 یا R6 برو.");

    add(1370, "Creating S3 Classes", "Creating S3 Classes یکی از درس‌های دورهٔ R است. R سه نظام شی‌گرا دارد: S3 ساده و پویا، S4 رسمی و چندتابعی، و R6/Reference Classes مبتنی بر ارجاع و تغییرپذیر.",
        ["Creating S3 Classes: در S3 کلاس فقط ویژگی class است و generic با UseMethod بر اساس کلاس شیء متد مناسب را صدا می‌زند؛ S4 کلاس، اسلات و اعتبارسنجی را صریح تعریف می‌کند.","در Creating S3 Classes با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","R6 و Reference Classes اشیای تغییرپذیر با متد و وضعیت مشترک می‌سازند و برای وضعیت‌های پیچیده و برنامه‌نویسی کاربردی مناسب‌اند."],
        "# Creating S3 Classes\nx <- structure(list(a = 1), class = \"demo\")\ncat(class(x), x$a, inherits(x, \"demo\"), \"\\n\")",
        "demo 1 TRUE",
        "برای بیشتر تحلیل‌های داده S3 کافی است؛ وقتی اعتبارسنجی نوعی و چندتابعی بودن واقعاً لازم شد به S4 یا R6 برو.");

    add(1371, "class()", "class() یکی از درس‌های دورهٔ R است. R سه نظام شی‌گرا دارد: S3 ساده و پویا، S4 رسمی و چندتابعی، و R6/Reference Classes مبتنی بر ارجاع و تغییرپذیر.",
        ["class(): در S3 کلاس فقط ویژگی class است و generic با UseMethod بر اساس کلاس شیء متد مناسب را صدا می‌زند؛ S4 کلاس، اسلات و اعتبارسنجی را صریح تعریف می‌کند.","در class() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","R6 و Reference Classes اشیای تغییرپذیر با متد و وضعیت مشترک می‌سازند و برای وضعیت‌های پیچیده و برنامه‌نویسی کاربردی مناسب‌اند."],
        "# class()\nx <- structure(list(a = 1), class = \"demo\")\ncat(class(x), x$a, inherits(x, \"demo\"), \"\\n\")",
        "demo 1 TRUE",
        "برای بیشتر تحلیل‌های داده S3 کافی است؛ وقتی اعتبارسنجی نوعی و چندتابعی بودن واقعاً لازم شد به S4 یا R6 برو.");

    add(1372, "structure()", "structure() یکی از درس‌های دورهٔ R است. R سه نظام شی‌گرا دارد: S3 ساده و پویا، S4 رسمی و چندتابعی، و R6/Reference Classes مبتنی بر ارجاع و تغییرپذیر.",
        ["structure(): در S3 کلاس فقط ویژگی class است و generic با UseMethod بر اساس کلاس شیء متد مناسب را صدا می‌زند؛ S4 کلاس، اسلات و اعتبارسنجی را صریح تعریف می‌کند.","در structure() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","R6 و Reference Classes اشیای تغییرپذیر با متد و وضعیت مشترک می‌سازند و برای وضعیت‌های پیچیده و برنامه‌نویسی کاربردی مناسب‌اند."],
        "# structure()\nx <- structure(list(a = 1), class = \"demo\")\ncat(class(x), x$a, inherits(x, \"demo\"), \"\\n\")",
        "demo 1 TRUE",
        "برای بیشتر تحلیل‌های داده S3 کافی است؛ وقتی اعتبارسنجی نوعی و چندتابعی بودن واقعاً لازم شد به S4 یا R6 برو.");

    add(1373, "S3 Objects", "S3 Objects یکی از درس‌های دورهٔ R است. R سه نظام شی‌گرا دارد: S3 ساده و پویا، S4 رسمی و چندتابعی، و R6/Reference Classes مبتنی بر ارجاع و تغییرپذیر.",
        ["S3 Objects: در S3 کلاس فقط ویژگی class است و generic با UseMethod بر اساس کلاس شیء متد مناسب را صدا می‌زند؛ S4 کلاس، اسلات و اعتبارسنجی را صریح تعریف می‌کند.","در S3 Objects با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","R6 و Reference Classes اشیای تغییرپذیر با متد و وضعیت مشترک می‌سازند و برای وضعیت‌های پیچیده و برنامه‌نویسی کاربردی مناسب‌اند."],
        "# S3 Objects\nx <- structure(list(a = 1), class = \"demo\")\ncat(class(x), x$a, inherits(x, \"demo\"), \"\\n\")",
        "demo 1 TRUE",
        "برای بیشتر تحلیل‌های داده S3 کافی است؛ وقتی اعتبارسنجی نوعی و چندتابعی بودن واقعاً لازم شد به S4 یا R6 برو.");

    add(1374, "S3 Generic Functions", "S3 Generic Functions یکی از درس‌های دورهٔ R است. R سه نظام شی‌گرا دارد: S3 ساده و پویا، S4 رسمی و چندتابعی، و R6/Reference Classes مبتنی بر ارجاع و تغییرپذیر.",
        ["S3 Generic Functions: در S3 کلاس فقط ویژگی class است و generic با UseMethod بر اساس کلاس شیء متد مناسب را صدا می‌زند؛ S4 کلاس، اسلات و اعتبارسنجی را صریح تعریف می‌کند.","در S3 Generic Functions با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","R6 و Reference Classes اشیای تغییرپذیر با متد و وضعیت مشترک می‌سازند و برای وضعیت‌های پیچیده و برنامه‌نویسی کاربردی مناسب‌اند."],
        "# S3 Generic Functions\narea <- function(x) UseMethod(\"area\")\narea.default <- function(x) 0\narea.square <- function(x) x$side^2\ncat(area(structure(list(side = 3), class = \"square\")), area(1), \"\\n\")",
        "9 0",
        "برای بیشتر تحلیل‌های داده S3 کافی است؛ وقتی اعتبارسنجی نوعی و چندتابعی بودن واقعاً لازم شد به S4 یا R6 برو.");

    add(1375, "UseMethod()", "UseMethod() یکی از درس‌های دورهٔ R است. R سه نظام شی‌گرا دارد: S3 ساده و پویا، S4 رسمی و چندتابعی، و R6/Reference Classes مبتنی بر ارجاع و تغییرپذیر.",
        ["UseMethod(): در S3 کلاس فقط ویژگی class است و generic با UseMethod بر اساس کلاس شیء متد مناسب را صدا می‌زند؛ S4 کلاس، اسلات و اعتبارسنجی را صریح تعریف می‌کند.","در UseMethod() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","R6 و Reference Classes اشیای تغییرپذیر با متد و وضعیت مشترک می‌سازند و برای وضعیت‌های پیچیده و برنامه‌نویسی کاربردی مناسب‌اند."],
        "# UseMethod()\narea <- function(x) UseMethod(\"area\")\narea.default <- function(x) 0\narea.square <- function(x) x$side^2\ncat(area(structure(list(side = 3), class = \"square\")), area(1), \"\\n\")",
        "9 0",
        "برای بیشتر تحلیل‌های داده S3 کافی است؛ وقتی اعتبارسنجی نوعی و چندتابعی بودن واقعاً لازم شد به S4 یا R6 برو.");

    add(1376, "NextMethod()", "NextMethod() یکی از درس‌های دورهٔ R است. R سه نظام شی‌گرا دارد: S3 ساده و پویا، S4 رسمی و چندتابعی، و R6/Reference Classes مبتنی بر ارجاع و تغییرپذیر.",
        ["NextMethod(): در S3 کلاس فقط ویژگی class است و generic با UseMethod بر اساس کلاس شیء متد مناسب را صدا می‌زند؛ S4 کلاس، اسلات و اعتبارسنجی را صریح تعریف می‌کند.","در NextMethod() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","R6 و Reference Classes اشیای تغییرپذیر با متد و وضعیت مشترک می‌سازند و برای وضعیت‌های پیچیده و برنامه‌نویسی کاربردی مناسب‌اند."],
        "# NextMethod()\nf <- function(x) UseMethod(\"f\")\nf.parent <- function(x) \"parent\"\nf.child <- function(x) NextMethod()\ncat(f(structure(list(), class = c(\"child\", \"parent\"))), \"\\n\")",
        "parent",
        "برای بیشتر تحلیل‌های داده S3 کافی است؛ وقتی اعتبارسنجی نوعی و چندتابعی بودن واقعاً لازم شد به S4 یا R6 برو.");

    add(1377, "S3 Methods", "S3 Methods یکی از درس‌های دورهٔ R است. R سه نظام شی‌گرا دارد: S3 ساده و پویا، S4 رسمی و چندتابعی، و R6/Reference Classes مبتنی بر ارجاع و تغییرپذیر.",
        ["S3 Methods: در S3 کلاس فقط ویژگی class است و generic با UseMethod بر اساس کلاس شیء متد مناسب را صدا می‌زند؛ S4 کلاس، اسلات و اعتبارسنجی را صریح تعریف می‌کند.","در S3 Methods با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","R6 و Reference Classes اشیای تغییرپذیر با متد و وضعیت مشترک می‌سازند و برای وضعیت‌های پیچیده و برنامه‌نویسی کاربردی مناسب‌اند."],
        "# S3 Methods\narea <- function(x) UseMethod(\"area\")\narea.default <- function(x) 0\narea.square <- function(x) x$side^2\ncat(area(structure(list(side = 3), class = \"square\")), area(1), \"\\n\")",
        "9 0",
        "برای بیشتر تحلیل‌های داده S3 کافی است؛ وقتی اعتبارسنجی نوعی و چندتابعی بودن واقعاً لازم شد به S4 یا R6 برو.");

    add(1378, "Method Dispatch", "Method Dispatch یکی از درس‌های دورهٔ R است. R سه نظام شی‌گرا دارد: S3 ساده و پویا، S4 رسمی و چندتابعی، و R6/Reference Classes مبتنی بر ارجاع و تغییرپذیر.",
        ["Method Dispatch: در S3 کلاس فقط ویژگی class است و generic با UseMethod بر اساس کلاس شیء متد مناسب را صدا می‌زند؛ S4 کلاس، اسلات و اعتبارسنجی را صریح تعریف می‌کند.","در Method Dispatch با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","R6 و Reference Classes اشیای تغییرپذیر با متد و وضعیت مشترک می‌سازند و برای وضعیت‌های پیچیده و برنامه‌نویسی کاربردی مناسب‌اند."],
        "# Method Dispatch\narea <- function(x) UseMethod(\"area\")\narea.default <- function(x) 0\narea.square <- function(x) x$side^2\ncat(area(structure(list(side = 3), class = \"square\")), area(1), \"\\n\")",
        "9 0",
        "برای بیشتر تحلیل‌های داده S3 کافی است؛ وقتی اعتبارسنجی نوعی و چندتابعی بودن واقعاً لازم شد به S4 یا R6 برو.");

    add(1379, "print() Methods", "print() Methods یکی از درس‌های دورهٔ R است. R سه نظام شی‌گرا دارد: S3 ساده و پویا، S4 رسمی و چندتابعی، و R6/Reference Classes مبتنی بر ارجاع و تغییرپذیر.",
        ["print() Methods: در S3 کلاس فقط ویژگی class است و generic با UseMethod بر اساس کلاس شیء متد مناسب را صدا می‌زند؛ S4 کلاس، اسلات و اعتبارسنجی را صریح تعریف می‌کند.","در print() Methods با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","R6 و Reference Classes اشیای تغییرپذیر با متد و وضعیت مشترک می‌سازند و برای وضعیت‌های پیچیده و برنامه‌نویسی کاربردی مناسب‌اند."],
        "# print() Methods\nprint.demo <- function(x, ...) cat(\"demo:\", x$v, \"\\n\")\nsummary.demo <- function(object, ...) list(mean = object$v)\nx <- structure(list(v = 5), class = \"demo\")\nprint(x)\ncat(summary(x)$mean, \"\\n\")",
        "demo: 5\n5",
        "برای بیشتر تحلیل‌های داده S3 کافی است؛ وقتی اعتبارسنجی نوعی و چندتابعی بودن واقعاً لازم شد به S4 یا R6 برو.");

    add(1380, "summary() Methods", "summary() Methods یکی از درس‌های دورهٔ R است. R سه نظام شی‌گرا دارد: S3 ساده و پویا، S4 رسمی و چندتابعی، و R6/Reference Classes مبتنی بر ارجاع و تغییرپذیر.",
        ["summary() Methods: در S3 کلاس فقط ویژگی class است و generic با UseMethod بر اساس کلاس شیء متد مناسب را صدا می‌زند؛ S4 کلاس، اسلات و اعتبارسنجی را صریح تعریف می‌کند.","در summary() Methods با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","R6 و Reference Classes اشیای تغییرپذیر با متد و وضعیت مشترک می‌سازند و برای وضعیت‌های پیچیده و برنامه‌نویسی کاربردی مناسب‌اند."],
        "# summary() Methods\nprint.demo <- function(x, ...) cat(\"demo:\", x$v, \"\\n\")\nsummary.demo <- function(object, ...) list(mean = object$v)\nx <- structure(list(v = 5), class = \"demo\")\nprint(x)\ncat(summary(x)$mean, \"\\n\")",
        "demo: 5\n5",
        "برای بیشتر تحلیل‌های داده S3 کافی است؛ وقتی اعتبارسنجی نوعی و چندتابعی بودن واقعاً لازم شد به S4 یا R6 برو.");

    add(1381, "plot() Methods", "plot() Methods یکی از درس‌های دورهٔ R است. R سه نظام شی‌گرا دارد: S3 ساده و پویا، S4 رسمی و چندتابعی، و R6/Reference Classes مبتنی بر ارجاع و تغییرپذیر.",
        ["plot() Methods: در S3 کلاس فقط ویژگی class است و generic با UseMethod بر اساس کلاس شیء متد مناسب را صدا می‌زند؛ S4 کلاس، اسلات و اعتبارسنجی را صریح تعریف می‌کند.","در plot() Methods با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","R6 و Reference Classes اشیای تغییرپذیر با متد و وضعیت مشترک می‌سازند و برای وضعیت‌های پیچیده و برنامه‌نویسی کاربردی مناسب‌اند."],
        "# plot() Methods\nprint.demo <- function(x, ...) cat(\"demo:\", x$v, \"\\n\")\nsummary.demo <- function(object, ...) list(mean = object$v)\nx <- structure(list(v = 5), class = \"demo\")\nprint(x)\ncat(summary(x)$mean, \"\\n\")",
        "demo: 5\n5",
        "برای بیشتر تحلیل‌های داده S3 کافی است؛ وقتی اعتبارسنجی نوعی و چندتابعی بودن واقعاً لازم شد به S4 یا R6 برو.");

    add(1382, "Writing S3 Methods", "Writing S3 Methods یکی از درس‌های دورهٔ R است. R سه نظام شی‌گرا دارد: S3 ساده و پویا، S4 رسمی و چندتابعی، و R6/Reference Classes مبتنی بر ارجاع و تغییرپذیر.",
        ["Writing S3 Methods: در S3 کلاس فقط ویژگی class است و generic با UseMethod بر اساس کلاس شیء متد مناسب را صدا می‌زند؛ S4 کلاس، اسلات و اعتبارسنجی را صریح تعریف می‌کند.","در Writing S3 Methods با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","R6 و Reference Classes اشیای تغییرپذیر با متد و وضعیت مشترک می‌سازند و برای وضعیت‌های پیچیده و برنامه‌نویسی کاربردی مناسب‌اند."],
        "# Writing S3 Methods\nprint.demo <- function(x, ...) cat(\"demo:\", x$v, \"\\n\")\nsummary.demo <- function(object, ...) list(mean = object$v)\nx <- structure(list(v = 5), class = \"demo\")\nprint(x)\ncat(summary(x)$mean, \"\\n\")",
        "demo: 5\n5",
        "برای بیشتر تحلیل‌های داده S3 کافی است؛ وقتی اعتبارسنجی نوعی و چندتابعی بودن واقعاً لازم شد به S4 یا R6 برو.");

    add(1383, "S3 Inheritance", "S3 Inheritance یکی از درس‌های دورهٔ R است. R سه نظام شی‌گرا دارد: S3 ساده و پویا، S4 رسمی و چندتابعی، و R6/Reference Classes مبتنی بر ارجاع و تغییرپذیر.",
        ["S3 Inheritance: در S3 کلاس فقط ویژگی class است و generic با UseMethod بر اساس کلاس شیء متد مناسب را صدا می‌زند؛ S4 کلاس، اسلات و اعتبارسنجی را صریح تعریف می‌کند.","در S3 Inheritance با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","R6 و Reference Classes اشیای تغییرپذیر با متد و وضعیت مشترک می‌سازند و برای وضعیت‌های پیچیده و برنامه‌نویسی کاربردی مناسب‌اند."],
        "# S3 Inheritance\nf <- function(x) UseMethod(\"f\")\nf.parent <- function(x) \"parent\"\nf.child <- function(x) NextMethod()\ncat(f(structure(list(), class = c(\"child\", \"parent\"))), \"\\n\")",
        "parent",
        "برای بیشتر تحلیل‌های داده S3 کافی است؛ وقتی اعتبارسنجی نوعی و چندتابعی بودن واقعاً لازم شد به S4 یا R6 برو.");

    add(1384, "S3 Class Validation", "S3 Class Validation یکی از درس‌های دورهٔ R است. R سه نظام شی‌گرا دارد: S3 ساده و پویا، S4 رسمی و چندتابعی، و R6/Reference Classes مبتنی بر ارجاع و تغییرپذیر.",
        ["S3 Class Validation: در S3 کلاس فقط ویژگی class است و generic با UseMethod بر اساس کلاس شیء متد مناسب را صدا می‌زند؛ S4 کلاس، اسلات و اعتبارسنجی را صریح تعریف می‌کند.","در S3 Class Validation با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","R6 و Reference Classes اشیای تغییرپذیر با متد و وضعیت مشترک می‌سازند و برای وضعیت‌های پیچیده و برنامه‌نویسی کاربردی مناسب‌اند."],
        "# S3 Class Validation\nis_demo <- function(x) inherits(x, \"demo\") && is.numeric(x$v)\ncat(is_demo(structure(list(v = 1), class = \"demo\")), \"\\n\")",
        "TRUE",
        "برای بیشتر تحلیل‌های داده S3 کافی است؛ وقتی اعتبارسنجی نوعی و چندتابعی بودن واقعاً لازم شد به S4 یا R6 برو.");

    add(1385, "S4 Classes", "S4 Classes یکی از درس‌های دورهٔ R است. R سه نظام شی‌گرا دارد: S3 ساده و پویا، S4 رسمی و چندتابعی، و R6/Reference Classes مبتنی بر ارجاع و تغییرپذیر.",
        ["S4 Classes: در S3 کلاس فقط ویژگی class است و generic با UseMethod بر اساس کلاس شیء متد مناسب را صدا می‌زند؛ S4 کلاس، اسلات و اعتبارسنجی را صریح تعریف می‌کند.","در S4 Classes با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","R6 و Reference Classes اشیای تغییرپذیر با متد و وضعیت مشترک می‌سازند و برای وضعیت‌های پیچیده و برنامه‌نویسی کاربردی مناسب‌اند."],
        "# S4 Classes\nsetClass(\"Person\", slots = c(name = \"character\", age = \"numeric\"))\np <- new(\"Person\", name = \"Ali\", age = 30)\ncat(is(p, \"Person\"), p@name, p@age, \"\\n\")",
        "TRUE Ali 30",
        "برای بیشتر تحلیل‌های داده S3 کافی است؛ وقتی اعتبارسنجی نوعی و چندتابعی بودن واقعاً لازم شد به S4 یا R6 برو.");

    add(1386, "setClass()", "setClass() یکی از درس‌های دورهٔ R است. R سه نظام شی‌گرا دارد: S3 ساده و پویا، S4 رسمی و چندتابعی، و R6/Reference Classes مبتنی بر ارجاع و تغییرپذیر.",
        ["setClass(): در S3 کلاس فقط ویژگی class است و generic با UseMethod بر اساس کلاس شیء متد مناسب را صدا می‌زند؛ S4 کلاس، اسلات و اعتبارسنجی را صریح تعریف می‌کند.","در setClass() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","R6 و Reference Classes اشیای تغییرپذیر با متد و وضعیت مشترک می‌سازند و برای وضعیت‌های پیچیده و برنامه‌نویسی کاربردی مناسب‌اند."],
        "# setClass()\nsetClass(\"Person\", slots = c(name = \"character\", age = \"numeric\"))\np <- new(\"Person\", name = \"Ali\", age = 30)\ncat(is(p, \"Person\"), p@name, p@age, \"\\n\")",
        "TRUE Ali 30",
        "برای بیشتر تحلیل‌های داده S3 کافی است؛ وقتی اعتبارسنجی نوعی و چندتابعی بودن واقعاً لازم شد به S4 یا R6 برو.");

    add(1387, "new()", "new() یکی از درس‌های دورهٔ R است. R سه نظام شی‌گرا دارد: S3 ساده و پویا، S4 رسمی و چندتابعی، و R6/Reference Classes مبتنی بر ارجاع و تغییرپذیر.",
        ["new(): در S3 کلاس فقط ویژگی class است و generic با UseMethod بر اساس کلاس شیء متد مناسب را صدا می‌زند؛ S4 کلاس، اسلات و اعتبارسنجی را صریح تعریف می‌کند.","در new() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","R6 و Reference Classes اشیای تغییرپذیر با متد و وضعیت مشترک می‌سازند و برای وضعیت‌های پیچیده و برنامه‌نویسی کاربردی مناسب‌اند."],
        "# new()\nsetClass(\"Person\", slots = c(name = \"character\", age = \"numeric\"))\np <- new(\"Person\", name = \"Ali\", age = 30)\ncat(is(p, \"Person\"), p@name, p@age, \"\\n\")",
        "TRUE Ali 30",
        "برای بیشتر تحلیل‌های داده S3 کافی است؛ وقتی اعتبارسنجی نوعی و چندتابعی بودن واقعاً لازم شد به S4 یا R6 برو.");

    add(1388, "setMethod()", "setMethod() یکی از درس‌های دورهٔ R است. R سه نظام شی‌گرا دارد: S3 ساده و پویا، S4 رسمی و چندتابعی، و R6/Reference Classes مبتنی بر ارجاع و تغییرپذیر.",
        ["setMethod(): در S3 کلاس فقط ویژگی class است و generic با UseMethod بر اساس کلاس شیء متد مناسب را صدا می‌زند؛ S4 کلاس، اسلات و اعتبارسنجی را صریح تعریف می‌کند.","در setMethod() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","R6 و Reference Classes اشیای تغییرپذیر با متد و وضعیت مشترک می‌سازند و برای وضعیت‌های پیچیده و برنامه‌نویسی کاربردی مناسب‌اند."],
        "# setMethod()\nsetClass(\"Person\", slots = c(name = \"character\"))\nsetGeneric(\"greet\", function(obj) standardGeneric(\"greet\"))\nsetMethod(\"greet\", \"Person\", function(obj) paste(\"hi\", obj@name))\ncat(greet(new(\"Person\", name = \"Sara\")), \"\\n\")",
        "hi Sara",
        "برای بیشتر تحلیل‌های داده S3 کافی است؛ وقتی اعتبارسنجی نوعی و چندتابعی بودن واقعاً لازم شد به S4 یا R6 برو.");

    add(1389, "setGeneric()", "setGeneric() یکی از درس‌های دورهٔ R است. R سه نظام شی‌گرا دارد: S3 ساده و پویا، S4 رسمی و چندتابعی، و R6/Reference Classes مبتنی بر ارجاع و تغییرپذیر.",
        ["setGeneric(): در S3 کلاس فقط ویژگی class است و generic با UseMethod بر اساس کلاس شیء متد مناسب را صدا می‌زند؛ S4 کلاس، اسلات و اعتبارسنجی را صریح تعریف می‌کند.","در setGeneric() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","R6 و Reference Classes اشیای تغییرپذیر با متد و وضعیت مشترک می‌سازند و برای وضعیت‌های پیچیده و برنامه‌نویسی کاربردی مناسب‌اند."],
        "# setGeneric()\nsetClass(\"Person\", slots = c(name = \"character\"))\nsetGeneric(\"greet\", function(obj) standardGeneric(\"greet\"))\nsetMethod(\"greet\", \"Person\", function(obj) paste(\"hi\", obj@name))\ncat(greet(new(\"Person\", name = \"Sara\")), \"\\n\")",
        "hi Sara",
        "برای بیشتر تحلیل‌های داده S3 کافی است؛ وقتی اعتبارسنجی نوعی و چندتابعی بودن واقعاً لازم شد به S4 یا R6 برو.");

    add(1390, "setValidity()", "setValidity() یکی از درس‌های دورهٔ R است. R سه نظام شی‌گرا دارد: S3 ساده و پویا، S4 رسمی و چندتابعی، و R6/Reference Classes مبتنی بر ارجاع و تغییرپذیر.",
        ["setValidity(): در S3 کلاس فقط ویژگی class است و generic با UseMethod بر اساس کلاس شیء متد مناسب را صدا می‌زند؛ S4 کلاس، اسلات و اعتبارسنجی را صریح تعریف می‌کند.","در setValidity() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","R6 و Reference Classes اشیای تغییرپذیر با متد و وضعیت مشترک می‌سازند و برای وضعیت‌های پیچیده و برنامه‌نویسی کاربردی مناسب‌اند."],
        "# setValidity()\nsetClass(\"Age\", slots = c(value = \"numeric\"))\nsetValidity(\"Age\", function(object) object@value >= 0)\na <- new(\"Age\", value = 5)\ncat(validObject(a), \"\\n\")",
        "TRUE",
        "برای بیشتر تحلیل‌های داده S3 کافی است؛ وقتی اعتبارسنجی نوعی و چندتابعی بودن واقعاً لازم شد به S4 یا R6 برو.");

    add(1391, "S4 Slots", "S4 Slots یکی از درس‌های دورهٔ R است. R سه نظام شی‌گرا دارد: S3 ساده و پویا، S4 رسمی و چندتابعی، و R6/Reference Classes مبتنی بر ارجاع و تغییرپذیر.",
        ["S4 Slots: در S3 کلاس فقط ویژگی class است و generic با UseMethod بر اساس کلاس شیء متد مناسب را صدا می‌زند؛ S4 کلاس، اسلات و اعتبارسنجی را صریح تعریف می‌کند.","در S4 Slots با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","R6 و Reference Classes اشیای تغییرپذیر با متد و وضعیت مشترک می‌سازند و برای وضعیت‌های پیچیده و برنامه‌نویسی کاربردی مناسب‌اند."],
        "# S4 Slots\nsetClass(\"Person\", slots = c(name = \"character\", age = \"numeric\"))\np <- new(\"Person\", name = \"Ali\", age = 30)\ncat(is(p, \"Person\"), p@name, p@age, \"\\n\")",
        "TRUE Ali 30",
        "برای بیشتر تحلیل‌های داده S3 کافی است؛ وقتی اعتبارسنجی نوعی و چندتابعی بودن واقعاً لازم شد به S4 یا R6 برو.");

    add(1392, "S4 Objects", "S4 Objects یکی از درس‌های دورهٔ R است. R سه نظام شی‌گرا دارد: S3 ساده و پویا، S4 رسمی و چندتابعی، و R6/Reference Classes مبتنی بر ارجاع و تغییرپذیر.",
        ["S4 Objects: در S3 کلاس فقط ویژگی class است و generic با UseMethod بر اساس کلاس شیء متد مناسب را صدا می‌زند؛ S4 کلاس، اسلات و اعتبارسنجی را صریح تعریف می‌کند.","در S4 Objects با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","R6 و Reference Classes اشیای تغییرپذیر با متد و وضعیت مشترک می‌سازند و برای وضعیت‌های پیچیده و برنامه‌نویسی کاربردی مناسب‌اند."],
        "# S4 Objects\nsetClass(\"Person\", slots = c(name = \"character\", age = \"numeric\"))\np <- new(\"Person\", name = \"Ali\", age = 30)\ncat(is(p, \"Person\"), p@name, p@age, \"\\n\")",
        "TRUE Ali 30",
        "برای بیشتر تحلیل‌های داده S3 کافی است؛ وقتی اعتبارسنجی نوعی و چندتابعی بودن واقعاً لازم شد به S4 یا R6 برو.");

    add(1393, "S4 Methods", "S4 Methods یکی از درس‌های دورهٔ R است. R سه نظام شی‌گرا دارد: S3 ساده و پویا، S4 رسمی و چندتابعی، و R6/Reference Classes مبتنی بر ارجاع و تغییرپذیر.",
        ["S4 Methods: در S3 کلاس فقط ویژگی class است و generic با UseMethod بر اساس کلاس شیء متد مناسب را صدا می‌زند؛ S4 کلاس، اسلات و اعتبارسنجی را صریح تعریف می‌کند.","در S4 Methods با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","R6 و Reference Classes اشیای تغییرپذیر با متد و وضعیت مشترک می‌سازند و برای وضعیت‌های پیچیده و برنامه‌نویسی کاربردی مناسب‌اند."],
        "# S4 Methods\nsetClass(\"Person\", slots = c(name = \"character\"))\nsetGeneric(\"greet\", function(obj) standardGeneric(\"greet\"))\nsetMethod(\"greet\", \"Person\", function(obj) paste(\"hi\", obj@name))\ncat(greet(new(\"Person\", name = \"Sara\")), \"\\n\")",
        "hi Sara",
        "برای بیشتر تحلیل‌های داده S3 کافی است؛ وقتی اعتبارسنجی نوعی و چندتابعی بودن واقعاً لازم شد به S4 یا R6 برو.");

    add(1394, "S4 Inheritance", "S4 Inheritance یکی از درس‌های دورهٔ R است. R سه نظام شی‌گرا دارد: S3 ساده و پویا، S4 رسمی و چندتابعی، و R6/Reference Classes مبتنی بر ارجاع و تغییرپذیر.",
        ["S4 Inheritance: در S3 کلاس فقط ویژگی class است و generic با UseMethod بر اساس کلاس شیء متد مناسب را صدا می‌زند؛ S4 کلاس، اسلات و اعتبارسنجی را صریح تعریف می‌کند.","در S4 Inheritance با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","R6 و Reference Classes اشیای تغییرپذیر با متد و وضعیت مشترک می‌سازند و برای وضعیت‌های پیچیده و برنامه‌نویسی کاربردی مناسب‌اند."],
        "# S4 Inheritance\nsetClass(\"Animal\", slots = c(name = \"character\"))\nsetClass(\"Dog\", contains = \"Animal\")\nd <- new(\"Dog\", name = \"Rex\")\ncat(is(d, \"Animal\"), d@name, \"\\n\")",
        "TRUE Rex",
        "برای بیشتر تحلیل‌های داده S3 کافی است؛ وقتی اعتبارسنجی نوعی و چندتابعی بودن واقعاً لازم شد به S4 یا R6 برو.");

    add(1395, "S4 Multiple Dispatch", "S4 Multiple Dispatch یکی از درس‌های دورهٔ R است. R سه نظام شی‌گرا دارد: S3 ساده و پویا، S4 رسمی و چندتابعی، و R6/Reference Classes مبتنی بر ارجاع و تغییرپذیر.",
        ["S4 Multiple Dispatch: در S3 کلاس فقط ویژگی class است و generic با UseMethod بر اساس کلاس شیء متد مناسب را صدا می‌زند؛ S4 کلاس، اسلات و اعتبارسنجی را صریح تعریف می‌کند.","در S4 Multiple Dispatch با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","R6 و Reference Classes اشیای تغییرپذیر با متد و وضعیت مشترک می‌سازند و برای وضعیت‌های پیچیده و برنامه‌نویسی کاربردی مناسب‌اند."],
        "# S4 Multiple Dispatch\nsetClass(\"Animal\", slots = c(name = \"character\"))\nsetClass(\"Dog\", contains = \"Animal\")\nd <- new(\"Dog\", name = \"Rex\")\ncat(is(d, \"Animal\"), d@name, \"\\n\")",
        "TRUE Rex",
        "برای بیشتر تحلیل‌های داده S3 کافی است؛ وقتی اعتبارسنجی نوعی و چندتابعی بودن واقعاً لازم شد به S4 یا R6 برو.");

    add(1396, "S4 Class Unions", "S4 Class Unions یکی از درس‌های دورهٔ R است. R سه نظام شی‌گرا دارد: S3 ساده و پویا، S4 رسمی و چندتابعی، و R6/Reference Classes مبتنی بر ارجاع و تغییرپذیر.",
        ["S4 Class Unions: در S3 کلاس فقط ویژگی class است و generic با UseMethod بر اساس کلاس شیء متد مناسب را صدا می‌زند؛ S4 کلاس، اسلات و اعتبارسنجی را صریح تعریف می‌کند.","در S4 Class Unions با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","R6 و Reference Classes اشیای تغییرپذیر با متد و وضعیت مشترک می‌سازند و برای وضعیت‌های پیچیده و برنامه‌نویسی کاربردی مناسب‌اند."],
        "# S4 Class Unions\nsetClass(\"Animal\", slots = c(name = \"character\"))\nsetClass(\"Dog\", contains = \"Animal\")\nd <- new(\"Dog\", name = \"Rex\")\ncat(is(d, \"Animal\"), d@name, \"\\n\")",
        "TRUE Rex",
        "برای بیشتر تحلیل‌های داده S3 کافی است؛ وقتی اعتبارسنجی نوعی و چندتابعی بودن واقعاً لازم شد به S4 یا R6 برو.");

    add(1397, "S4 Validity", "S4 Validity یکی از درس‌های دورهٔ R است. R سه نظام شی‌گرا دارد: S3 ساده و پویا، S4 رسمی و چندتابعی، و R6/Reference Classes مبتنی بر ارجاع و تغییرپذیر.",
        ["S4 Validity: در S3 کلاس فقط ویژگی class است و generic با UseMethod بر اساس کلاس شیء متد مناسب را صدا می‌زند؛ S4 کلاس، اسلات و اعتبارسنجی را صریح تعریف می‌کند.","در S4 Validity با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","R6 و Reference Classes اشیای تغییرپذیر با متد و وضعیت مشترک می‌سازند و برای وضعیت‌های پیچیده و برنامه‌نویسی کاربردی مناسب‌اند."],
        "# S4 Validity\nsetClass(\"Age\", slots = c(value = \"numeric\"))\nsetValidity(\"Age\", function(object) object@value >= 0)\na <- new(\"Age\", value = 5)\ncat(validObject(a), \"\\n\")",
        "TRUE",
        "برای بیشتر تحلیل‌های داده S3 کافی است؛ وقتی اعتبارسنجی نوعی و چندتابعی بودن واقعاً لازم شد به S4 یا R6 برو.");

    add(1398, "Reference Classes", "Reference Classes یکی از درس‌های دورهٔ R است. R سه نظام شی‌گرا دارد: S3 ساده و پویا، S4 رسمی و چندتابعی، و R6/Reference Classes مبتنی بر ارجاع و تغییرپذیر.",
        ["Reference Classes: در S3 کلاس فقط ویژگی class است و generic با UseMethod بر اساس کلاس شیء متد مناسب را صدا می‌زند؛ S4 کلاس، اسلات و اعتبارسنجی را صریح تعریف می‌کند.","در Reference Classes با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","R6 و Reference Classes اشیای تغییرپذیر با متد و وضعیت مشترک می‌سازند و برای وضعیت‌های پیچیده و برنامه‌نویسی کاربردی مناسب‌اند."],
        "# Reference Classes\nAccount <- setRefClass(\"Account\", fields = list(balance = \"numeric\"), methods = list(deposit = function(x) { balance <<- balance + x }))\na <- Account$new(balance = 0)\na$deposit(10)\ncat(a$balance, \"\\n\")",
        "10",
        "برای بیشتر تحلیل‌های داده S3 کافی است؛ وقتی اعتبارسنجی نوعی و چندتابعی بودن واقعاً لازم شد به S4 یا R6 برو.");

    add(1399, "ReferenceClass", "ReferenceClass یکی از درس‌های دورهٔ R است. R سه نظام شی‌گرا دارد: S3 ساده و پویا، S4 رسمی و چندتابعی، و R6/Reference Classes مبتنی بر ارجاع و تغییرپذیر.",
        ["ReferenceClass: در S3 کلاس فقط ویژگی class است و generic با UseMethod بر اساس کلاس شیء متد مناسب را صدا می‌زند؛ S4 کلاس، اسلات و اعتبارسنجی را صریح تعریف می‌کند.","در ReferenceClass با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","R6 و Reference Classes اشیای تغییرپذیر با متد و وضعیت مشترک می‌سازند و برای وضعیت‌های پیچیده و برنامه‌نویسی کاربردی مناسب‌اند."],
        "# ReferenceClass\nAccount <- setRefClass(\"Account\", fields = list(balance = \"numeric\"), methods = list(deposit = function(x) { balance <<- balance + x }))\na <- Account$new(balance = 0)\na$deposit(10)\ncat(a$balance, \"\\n\")",
        "10",
        "برای بیشتر تحلیل‌های داده S3 کافی است؛ وقتی اعتبارسنجی نوعی و چندتابعی بودن واقعاً لازم شد به S4 یا R6 برو.");

    add(1400, "R6 Classes", "R6 Classes یکی از درس‌های دورهٔ R است. R سه نظام شی‌گرا دارد: S3 ساده و پویا، S4 رسمی و چندتابعی، و R6/Reference Classes مبتنی بر ارجاع و تغییرپذیر.",
        ["R6 Classes: در S3 کلاس فقط ویژگی class است و generic با UseMethod بر اساس کلاس شیء متد مناسب را صدا می‌زند؛ S4 کلاس، اسلات و اعتبارسنجی را صریح تعریف می‌کند.","در R6 Classes با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","R6 و Reference Classes اشیای تغییرپذیر با متد و وضعیت مشترک می‌سازند و برای وضعیت‌های پیچیده و برنامه‌نویسی کاربردی مناسب‌اند."],
        "# R6 Classes\n# install.packages(\"R6\")\nlibrary(R6)\nCounter <- R6Class(\"Counter\", public = list(count = 0, add = function(n = 1) self$count <- self$count + n))\nx <- Counter$new()\nx$add(2)\ncat(x$count, \"\\n\")",
        "2",
        "برای بیشتر تحلیل‌های داده S3 کافی است؛ وقتی اعتبارسنجی نوعی و چندتابعی بودن واقعاً لازم شد به S4 یا R6 برو.");

    add(1401, "R6 Objects", "R6 Objects یکی از درس‌های دورهٔ R است. R سه نظام شی‌گرا دارد: S3 ساده و پویا، S4 رسمی و چندتابعی، و R6/Reference Classes مبتنی بر ارجاع و تغییرپذیر.",
        ["R6 Objects: در S3 کلاس فقط ویژگی class است و generic با UseMethod بر اساس کلاس شیء متد مناسب را صدا می‌زند؛ S4 کلاس، اسلات و اعتبارسنجی را صریح تعریف می‌کند.","در R6 Objects با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","R6 و Reference Classes اشیای تغییرپذیر با متد و وضعیت مشترک می‌سازند و برای وضعیت‌های پیچیده و برنامه‌نویسی کاربردی مناسب‌اند."],
        "# R6 Objects\n# install.packages(\"R6\")\nlibrary(R6)\nCounter <- R6Class(\"Counter\", public = list(count = 0, add = function(n = 1) self$count <- self$count + n))\nx <- Counter$new()\nx$add(2)\ncat(x$count, \"\\n\")",
        "2",
        "برای بیشتر تحلیل‌های داده S3 کافی است؛ وقتی اعتبارسنجی نوعی و چندتابعی بودن واقعاً لازم شد به S4 یا R6 برو.");

    add(1402, "R6 Methods", "R6 Methods یکی از درس‌های دورهٔ R است. R سه نظام شی‌گرا دارد: S3 ساده و پویا، S4 رسمی و چندتابعی، و R6/Reference Classes مبتنی بر ارجاع و تغییرپذیر.",
        ["R6 Methods: در S3 کلاس فقط ویژگی class است و generic با UseMethod بر اساس کلاس شیء متد مناسب را صدا می‌زند؛ S4 کلاس، اسلات و اعتبارسنجی را صریح تعریف می‌کند.","در R6 Methods با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","R6 و Reference Classes اشیای تغییرپذیر با متد و وضعیت مشترک می‌سازند و برای وضعیت‌های پیچیده و برنامه‌نویسی کاربردی مناسب‌اند."],
        "# R6 Methods\n# install.packages(\"R6\")\nlibrary(R6)\nCounter <- R6Class(\"Counter\", public = list(count = 0, add = function(n = 1) self$count <- self$count + n))\nx <- Counter$new()\nx$add(2)\ncat(x$count, \"\\n\")",
        "2",
        "برای بیشتر تحلیل‌های داده S3 کافی است؛ وقتی اعتبارسنجی نوعی و چندتابعی بودن واقعاً لازم شد به S4 یا R6 برو.");

    add(1403, "R6 Inheritance", "R6 Inheritance یکی از درس‌های دورهٔ R است. R سه نظام شی‌گرا دارد: S3 ساده و پویا، S4 رسمی و چندتابعی، و R6/Reference Classes مبتنی بر ارجاع و تغییرپذیر.",
        ["R6 Inheritance: در S3 کلاس فقط ویژگی class است و generic با UseMethod بر اساس کلاس شیء متد مناسب را صدا می‌زند؛ S4 کلاس، اسلات و اعتبارسنجی را صریح تعریف می‌کند.","در R6 Inheritance با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","R6 و Reference Classes اشیای تغییرپذیر با متد و وضعیت مشترک می‌سازند و برای وضعیت‌های پیچیده و برنامه‌نویسی کاربردی مناسب‌اند."],
        "# R6 Inheritance\n# install.packages(\"R6\")\nlibrary(R6)\nCounter <- R6Class(\"Counter\", public = list(count = 0, add = function(n = 1) self$count <- self$count + n))\nx <- Counter$new()\nx$add(2)\ncat(x$count, \"\\n\")",
        "2",
        "برای بیشتر تحلیل‌های داده S3 کافی است؛ وقتی اعتبارسنجی نوعی و چندتابعی بودن واقعاً لازم شد به S4 یا R6 برو.");

    add(1404, "R6 Encapsulation", "R6 Encapsulation یکی از درس‌های دورهٔ R است. R سه نظام شی‌گرا دارد: S3 ساده و پویا، S4 رسمی و چندتابعی، و R6/Reference Classes مبتنی بر ارجاع و تغییرپذیر.",
        ["R6 Encapsulation: در S3 کلاس فقط ویژگی class است و generic با UseMethod بر اساس کلاس شیء متد مناسب را صدا می‌زند؛ S4 کلاس، اسلات و اعتبارسنجی را صریح تعریف می‌کند.","در R6 Encapsulation با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","R6 و Reference Classes اشیای تغییرپذیر با متد و وضعیت مشترک می‌سازند و برای وضعیت‌های پیچیده و برنامه‌نویسی کاربردی مناسب‌اند."],
        "# R6 Encapsulation\n# install.packages(\"R6\")\nlibrary(R6)\nCounter <- R6Class(\"Counter\", public = list(count = 0, add = function(n = 1) self$count <- self$count + n))\nx <- Counter$new()\nx$add(2)\ncat(x$count, \"\\n\")",
        "2",
        "برای بیشتر تحلیل‌های داده S3 کافی است؛ وقتی اعتبارسنجی نوعی و چندتابعی بودن واقعاً لازم شد به S4 یا R6 برو.");

    add(1405, "S3 vs S4 vs R6", "S3 vs S4 vs R6 یکی از درس‌های دورهٔ R است. R سه نظام شی‌گرا دارد: S3 ساده و پویا، S4 رسمی و چندتابعی، و R6/Reference Classes مبتنی بر ارجاع و تغییرپذیر.",
        ["S3 vs S4 vs R6: در S3 کلاس فقط ویژگی class است و generic با UseMethod بر اساس کلاس شیء متد مناسب را صدا می‌زند؛ S4 کلاس، اسلات و اعتبارسنجی را صریح تعریف می‌کند.","در S3 vs S4 vs R6 با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","R6 و Reference Classes اشیای تغییرپذیر با متد و وضعیت مشترک می‌سازند و برای وضعیت‌های پیچیده و برنامه‌نویسی کاربردی مناسب‌اند."],
        "# S3 vs S4 vs R6\ncat(\"use S3 by default, S4 for formal contracts and R6 for mutable state\\n\")",
        "use S3 by default, S4 for formal contracts and R6 for mutable state",
        "برای بیشتر تحلیل‌های داده S3 کافی است؛ وقتی اعتبارسنجی نوعی و چندتابعی بودن واقعاً لازم شد به S4 یا R6 برو.");

    add(1406, "Object-Oriented Best Practices", "Object-Oriented Best Practices یکی از درس‌های دورهٔ R است. R سه نظام شی‌گرا دارد: S3 ساده و پویا، S4 رسمی و چندتابعی، و R6/Reference Classes مبتنی بر ارجاع و تغییرپذیر.",
        ["Object-Oriented Best Practices: در S3 کلاس فقط ویژگی class است و generic با UseMethod بر اساس کلاس شیء متد مناسب را صدا می‌زند؛ S4 کلاس، اسلات و اعتبارسنجی را صریح تعریف می‌کند.","در Object-Oriented Best Practices با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","R6 و Reference Classes اشیای تغییرپذیر با متد و وضعیت مشترک می‌سازند و برای وضعیت‌های پیچیده و برنامه‌نویسی کاربردی مناسب‌اند."],
        "# Object-Oriented Best Practices\ncat(\"use S3 by default, S4 for formal contracts and R6 for mutable state\\n\")",
        "use S3 by default, S4 for formal contracts and R6 for mutable state",
        "برای بیشتر تحلیل‌های داده S3 کافی است؛ وقتی اعتبارسنجی نوعی و چندتابعی بودن واقعاً لازم شد به S4 یا R6 برو.");

})();
