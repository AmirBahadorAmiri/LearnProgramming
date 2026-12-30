(function () {
    const add = rGroup("34. R Error Handling and Debugging");

    add(1463, "R Errors", "R Errors یکی از درس‌های دورهٔ R است. R خطاها، هشدارها و پیام‌ها را به‌صورت condition مدیریت می‌کند و ابزارهای تعاملی برای ردیابی و رفع اشکال دارد.",
        ["R Errors: stop/warning/message شرط تولید می‌کنند و tryCatch/withCallingHandlers آن‌ها را می‌گیرند یا کنترل می‌کنند؛ finally و on.exit پاک‌سازی را تضمین می‌کنند.","در R Errors با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","debug/undebug، browser، traceback، trace و RStudio Debugger اجرای تابع را متوقف و گام‌به‌گام بررسی می‌کنند."],
        "# R Errors\nok <- tryCatch({ parse(text = \"x <-\"); FALSE }, error = function(e) TRUE)\ncat(ok, \"\\n\")",
        "TRUE",
        "خطا را در مرز ورودی‌های غیرقابل‌اعتماد با پیام روشن بگیر و در finally یا on.exit منابع مثل فایل و اتصال را ببند.");

    add(1464, "Syntax Errors", "Syntax Errors یکی از درس‌های دورهٔ R است. R خطاها، هشدارها و پیام‌ها را به‌صورت condition مدیریت می‌کند و ابزارهای تعاملی برای ردیابی و رفع اشکال دارد.",
        ["Syntax Errors: stop/warning/message شرط تولید می‌کنند و tryCatch/withCallingHandlers آن‌ها را می‌گیرند یا کنترل می‌کنند؛ finally و on.exit پاک‌سازی را تضمین می‌کنند.","در Syntax Errors با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","debug/undebug، browser، traceback، trace و RStudio Debugger اجرای تابع را متوقف و گام‌به‌گام بررسی می‌کنند."],
        "# Syntax Errors\nok <- tryCatch({ parse(text = \"x <-\"); FALSE }, error = function(e) TRUE)\ncat(ok, \"\\n\")",
        "TRUE",
        "خطا را در مرز ورودی‌های غیرقابل‌اعتماد با پیام روشن بگیر و در finally یا on.exit منابع مثل فایل و اتصال را ببند.");

    add(1465, "Runtime Errors", "Runtime Errors یکی از درس‌های دورهٔ R است. R خطاها، هشدارها و پیام‌ها را به‌صورت condition مدیریت می‌کند و ابزارهای تعاملی برای ردیابی و رفع اشکال دارد.",
        ["Runtime Errors: stop/warning/message شرط تولید می‌کنند و tryCatch/withCallingHandlers آن‌ها را می‌گیرند یا کنترل می‌کنند؛ finally و on.exit پاک‌سازی را تضمین می‌کنند.","در Runtime Errors با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","debug/undebug، browser، traceback، trace و RStudio Debugger اجرای تابع را متوقف و گام‌به‌گام بررسی می‌کنند."],
        "# Runtime Errors\nok <- tryCatch({ parse(text = \"x <-\"); FALSE }, error = function(e) TRUE)\ncat(ok, \"\\n\")",
        "TRUE",
        "خطا را در مرز ورودی‌های غیرقابل‌اعتماد با پیام روشن بگیر و در finally یا on.exit منابع مثل فایل و اتصال را ببند.");

    add(1466, "Logical Errors", "Logical Errors یکی از درس‌های دورهٔ R است. R خطاها، هشدارها و پیام‌ها را به‌صورت condition مدیریت می‌کند و ابزارهای تعاملی برای ردیابی و رفع اشکال دارد.",
        ["Logical Errors: stop/warning/message شرط تولید می‌کنند و tryCatch/withCallingHandlers آن‌ها را می‌گیرند یا کنترل می‌کنند؛ finally و on.exit پاک‌سازی را تضمین می‌کنند.","در Logical Errors با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","debug/undebug، browser، traceback، trace و RStudio Debugger اجرای تابع را متوقف و گام‌به‌گام بررسی می‌کنند."],
        "# Logical Errors\nok <- tryCatch({ parse(text = \"x <-\"); FALSE }, error = function(e) TRUE)\ncat(ok, \"\\n\")",
        "TRUE",
        "خطا را در مرز ورودی‌های غیرقابل‌اعتماد با پیام روشن بگیر و در finally یا on.exit منابع مثل فایل و اتصال را ببند.");

    add(1467, "Warnings", "Warnings یکی از درس‌های دورهٔ R است. R خطاها، هشدارها و پیام‌ها را به‌صورت condition مدیریت می‌کند و ابزارهای تعاملی برای ردیابی و رفع اشکال دارد.",
        ["Warnings: stop/warning/message شرط تولید می‌کنند و tryCatch/withCallingHandlers آن‌ها را می‌گیرند یا کنترل می‌کنند؛ finally و on.exit پاک‌سازی را تضمین می‌کنند.","در Warnings با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","debug/undebug، browser، traceback، trace و RStudio Debugger اجرای تابع را متوقف و گام‌به‌گام بررسی می‌کنند."],
        "# Warnings\ncat(tryCatch({ warning(\"w\"); \"none\" }, warning = function(w) \"caught warning\"), \"\\n\")\ncat(tryCatch({ message(\"m\"); \"none\" }, message = function(m) \"caught message\"), \"\\n\")",
        "caught warning\ncaught message",
        "خطا را در مرز ورودی‌های غیرقابل‌اعتماد با پیام روشن بگیر و در finally یا on.exit منابع مثل فایل و اتصال را ببند.");

    add(1468, "Messages", "Messages یکی از درس‌های دورهٔ R است. R خطاها، هشدارها و پیام‌ها را به‌صورت condition مدیریت می‌کند و ابزارهای تعاملی برای ردیابی و رفع اشکال دارد.",
        ["Messages: stop/warning/message شرط تولید می‌کنند و tryCatch/withCallingHandlers آن‌ها را می‌گیرند یا کنترل می‌کنند؛ finally و on.exit پاک‌سازی را تضمین می‌کنند.","در Messages با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","debug/undebug، browser، traceback، trace و RStudio Debugger اجرای تابع را متوقف و گام‌به‌گام بررسی می‌کنند."],
        "# Messages\ncat(tryCatch({ warning(\"w\"); \"none\" }, warning = function(w) \"caught warning\"), \"\\n\")\ncat(tryCatch({ message(\"m\"); \"none\" }, message = function(m) \"caught message\"), \"\\n\")",
        "caught warning\ncaught message",
        "خطا را در مرز ورودی‌های غیرقابل‌اعتماد با پیام روشن بگیر و در finally یا on.exit منابع مثل فایل و اتصال را ببند.");

    add(1469, "Conditions", "Conditions یکی از درس‌های دورهٔ R است. R خطاها، هشدارها و پیام‌ها را به‌صورت condition مدیریت می‌کند و ابزارهای تعاملی برای ردیابی و رفع اشکال دارد.",
        ["Conditions: stop/warning/message شرط تولید می‌کنند و tryCatch/withCallingHandlers آن‌ها را می‌گیرند یا کنترل می‌کنند؛ finally و on.exit پاک‌سازی را تضمین می‌کنند.","در Conditions با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","debug/undebug، browser، traceback، trace و RStudio Debugger اجرای تابع را متوقف و گام‌به‌گام بررسی می‌کنند."],
        "# Conditions\ncat(tryCatch({ warning(\"w\"); \"none\" }, warning = function(w) \"caught warning\"), \"\\n\")\ncat(tryCatch({ message(\"m\"); \"none\" }, message = function(m) \"caught message\"), \"\\n\")",
        "caught warning\ncaught message",
        "خطا را در مرز ورودی‌های غیرقابل‌اعتماد با پیام روشن بگیر و در finally یا on.exit منابع مثل فایل و اتصال را ببند.");

    add(1470, "Error Conditions", "Error Conditions یکی از درس‌های دورهٔ R است. R خطاها، هشدارها و پیام‌ها را به‌صورت condition مدیریت می‌کند و ابزارهای تعاملی برای ردیابی و رفع اشکال دارد.",
        ["Error Conditions: stop/warning/message شرط تولید می‌کنند و tryCatch/withCallingHandlers آن‌ها را می‌گیرند یا کنترل می‌کنند؛ finally و on.exit پاک‌سازی را تضمین می‌کنند.","در Error Conditions با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","debug/undebug، browser، traceback، trace و RStudio Debugger اجرای تابع را متوقف و گام‌به‌گام بررسی می‌کنند."],
        "# Error Conditions\ncat(inherits(try(stop(\"x\"), silent = TRUE), \"try-error\"), \"\\n\")",
        "TRUE",
        "خطا را در مرز ورودی‌های غیرقابل‌اعتماد با پیام روشن بگیر و در finally یا on.exit منابع مثل فایل و اتصال را ببند.");

    add(1471, "Warning Conditions", "Warning Conditions یکی از درس‌های دورهٔ R است. R خطاها، هشدارها و پیام‌ها را به‌صورت condition مدیریت می‌کند و ابزارهای تعاملی برای ردیابی و رفع اشکال دارد.",
        ["Warning Conditions: stop/warning/message شرط تولید می‌کنند و tryCatch/withCallingHandlers آن‌ها را می‌گیرند یا کنترل می‌کنند؛ finally و on.exit پاک‌سازی را تضمین می‌کنند.","در Warning Conditions با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","debug/undebug، browser، traceback، trace و RStudio Debugger اجرای تابع را متوقف و گام‌به‌گام بررسی می‌کنند."],
        "# Warning Conditions\ncat(inherits(try(stop(\"x\"), silent = TRUE), \"try-error\"), \"\\n\")",
        "TRUE",
        "خطا را در مرز ورودی‌های غیرقابل‌اعتماد با پیام روشن بگیر و در finally یا on.exit منابع مثل فایل و اتصال را ببند.");

    add(1472, "Message Conditions", "Message Conditions یکی از درس‌های دورهٔ R است. R خطاها، هشدارها و پیام‌ها را به‌صورت condition مدیریت می‌کند و ابزارهای تعاملی برای ردیابی و رفع اشکال دارد.",
        ["Message Conditions: stop/warning/message شرط تولید می‌کنند و tryCatch/withCallingHandlers آن‌ها را می‌گیرند یا کنترل می‌کنند؛ finally و on.exit پاک‌سازی را تضمین می‌کنند.","در Message Conditions با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","debug/undebug، browser، traceback، trace و RStudio Debugger اجرای تابع را متوقف و گام‌به‌گام بررسی می‌کنند."],
        "# Message Conditions\ncat(inherits(try(stop(\"x\"), silent = TRUE), \"try-error\"), \"\\n\")",
        "TRUE",
        "خطا را در مرز ورودی‌های غیرقابل‌اعتماد با پیام روشن بگیر و در finally یا on.exit منابع مثل فایل و اتصال را ببند.");

    add(1473, "stop()", "stop() یکی از درس‌های دورهٔ R است. R خطاها، هشدارها و پیام‌ها را به‌صورت condition مدیریت می‌کند و ابزارهای تعاملی برای ردیابی و رفع اشکال دارد.",
        ["stop(): stop/warning/message شرط تولید می‌کنند و tryCatch/withCallingHandlers آن‌ها را می‌گیرند یا کنترل می‌کنند؛ finally و on.exit پاک‌سازی را تضمین می‌کنند.","در stop() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","debug/undebug، browser، traceback، trace و RStudio Debugger اجرای تابع را متوقف و گام‌به‌گام بررسی می‌کنند."],
        "# stop()\ncat(tryCatch(stop(\"bad\"), error = function(e) conditionMessage(e)), \"\\n\")",
        "bad",
        "خطا را در مرز ورودی‌های غیرقابل‌اعتماد با پیام روشن بگیر و در finally یا on.exit منابع مثل فایل و اتصال را ببند.");

    add(1474, "warning()", "warning() یکی از درس‌های دورهٔ R است. R خطاها، هشدارها و پیام‌ها را به‌صورت condition مدیریت می‌کند و ابزارهای تعاملی برای ردیابی و رفع اشکال دارد.",
        ["warning(): stop/warning/message شرط تولید می‌کنند و tryCatch/withCallingHandlers آن‌ها را می‌گیرند یا کنترل می‌کنند؛ finally و on.exit پاک‌سازی را تضمین می‌کنند.","در warning() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","debug/undebug، browser، traceback، trace و RStudio Debugger اجرای تابع را متوقف و گام‌به‌گام بررسی می‌کنند."],
        "# warning()\ncat(tryCatch(warning(\"careful\"), warning = function(w) conditionMessage(w)), \"\\n\")",
        "careful",
        "خطا را در مرز ورودی‌های غیرقابل‌اعتماد با پیام روشن بگیر و در finally یا on.exit منابع مثل فایل و اتصال را ببند.");

    add(1475, "message()", "message() یکی از درس‌های دورهٔ R است. R خطاها، هشدارها و پیام‌ها را به‌صورت condition مدیریت می‌کند و ابزارهای تعاملی برای ردیابی و رفع اشکال دارد.",
        ["message(): stop/warning/message شرط تولید می‌کنند و tryCatch/withCallingHandlers آن‌ها را می‌گیرند یا کنترل می‌کنند؛ finally و on.exit پاک‌سازی را تضمین می‌کنند.","در message() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","debug/undebug، browser، traceback، trace و RStudio Debugger اجرای تابع را متوقف و گام‌به‌گام بررسی می‌کنند."],
        "# message()\ncat(tryCatch(message(\"info\"), message = function(m) conditionMessage(m)), \"\\n\")",
        "info",
        "خطا را در مرز ورودی‌های غیرقابل‌اعتماد با پیام روشن بگیر و در finally یا on.exit منابع مثل فایل و اتصال را ببند.");

    add(1476, "try()", "try() یکی از درس‌های دورهٔ R است. R خطاها، هشدارها و پیام‌ها را به‌صورت condition مدیریت می‌کند و ابزارهای تعاملی برای ردیابی و رفع اشکال دارد.",
        ["try(): stop/warning/message شرط تولید می‌کنند و tryCatch/withCallingHandlers آن‌ها را می‌گیرند یا کنترل می‌کنند؛ finally و on.exit پاک‌سازی را تضمین می‌کنند.","در try() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","debug/undebug، browser، traceback، trace و RStudio Debugger اجرای تابع را متوقف و گام‌به‌گام بررسی می‌کنند."],
        "# try()\nx <- try(stop(\"fail\"), silent = TRUE)\ncat(inherits(x, \"try-error\"), \"\\n\")",
        "TRUE",
        "خطا را در مرز ورودی‌های غیرقابل‌اعتماد با پیام روشن بگیر و در finally یا on.exit منابع مثل فایل و اتصال را ببند.");

    add(1477, "tryCatch()", "tryCatch() یکی از درس‌های دورهٔ R است. R خطاها، هشدارها و پیام‌ها را به‌صورت condition مدیریت می‌کند و ابزارهای تعاملی برای ردیابی و رفع اشکال دارد.",
        ["tryCatch(): stop/warning/message شرط تولید می‌کنند و tryCatch/withCallingHandlers آن‌ها را می‌گیرند یا کنترل می‌کنند؛ finally و on.exit پاک‌سازی را تضمین می‌کنند.","در tryCatch() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","debug/undebug، browser، traceback، trace و RStudio Debugger اجرای تابع را متوقف و گام‌به‌گام بررسی می‌کنند."],
        "# tryCatch()\nx <- tryCatch(stop(\"fail\"), error = function(e) 42)\ncat(x, \"\\n\")",
        "42",
        "خطا را در مرز ورودی‌های غیرقابل‌اعتماد با پیام روشن بگیر و در finally یا on.exit منابع مثل فایل و اتصال را ببند.");

    add(1478, "withCallingHandlers()", "withCallingHandlers() یکی از درس‌های دورهٔ R است. R خطاها، هشدارها و پیام‌ها را به‌صورت condition مدیریت می‌کند و ابزارهای تعاملی برای ردیابی و رفع اشکال دارد.",
        ["withCallingHandlers(): stop/warning/message شرط تولید می‌کنند و tryCatch/withCallingHandlers آن‌ها را می‌گیرند یا کنترل می‌کنند؛ finally و on.exit پاک‌سازی را تضمین می‌کنند.","در withCallingHandlers() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","debug/undebug، browser، traceback، trace و RStudio Debugger اجرای تابع را متوقف و گام‌به‌گام بررسی می‌کنند."],
        "# withCallingHandlers()\nx <- withCallingHandlers({ warning(\"w\"); \"ok\" }, warning = function(w) invokeRestart(\"muffleWarning\"))\ncat(x, \"\\n\")",
        "ok",
        "خطا را در مرز ورودی‌های غیرقابل‌اعتماد با پیام روشن بگیر و در finally یا on.exit منابع مثل فایل و اتصال را ببند.");

    add(1479, "signalCondition()", "signalCondition() یکی از درس‌های دورهٔ R است. R خطاها، هشدارها و پیام‌ها را به‌صورت condition مدیریت می‌کند و ابزارهای تعاملی برای ردیابی و رفع اشکال دارد.",
        ["signalCondition(): stop/warning/message شرط تولید می‌کنند و tryCatch/withCallingHandlers آن‌ها را می‌گیرند یا کنترل می‌کنند؛ finally و on.exit پاک‌سازی را تضمین می‌کنند.","در signalCondition() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","debug/undebug، browser، traceback، trace و RStudio Debugger اجرای تابع را متوقف و گام‌به‌گام بررسی می‌کنند."],
        "# signalCondition()\nx <- tryCatch({ signalCondition(simpleCondition(\"hi\")); \"done\" }, condition = function(c) conditionMessage(c))\ncat(x, \"\\n\")",
        "hi",
        "خطا را در مرز ورودی‌های غیرقابل‌اعتماد با پیام روشن بگیر و در finally یا on.exit منابع مثل فایل و اتصال را ببند.");

    add(1480, "conditionMessage()", "conditionMessage() یکی از درس‌های دورهٔ R است. R خطاها، هشدارها و پیام‌ها را به‌صورت condition مدیریت می‌کند و ابزارهای تعاملی برای ردیابی و رفع اشکال دارد.",
        ["conditionMessage(): stop/warning/message شرط تولید می‌کنند و tryCatch/withCallingHandlers آن‌ها را می‌گیرند یا کنترل می‌کنند؛ finally و on.exit پاک‌سازی را تضمین می‌کنند.","در conditionMessage() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","debug/undebug، browser، traceback، trace و RStudio Debugger اجرای تابع را متوقف و گام‌به‌گام بررسی می‌کنند."],
        "# conditionMessage()\ne <- simpleError(\"boom\", call(\"f\", 1))\ncat(conditionMessage(e), deparse(conditionCall(e)), \"\\n\")",
        "boom f(1)",
        "خطا را در مرز ورودی‌های غیرقابل‌اعتماد با پیام روشن بگیر و در finally یا on.exit منابع مثل فایل و اتصال را ببند.");

    add(1481, "conditionCall()", "conditionCall() یکی از درس‌های دورهٔ R است. R خطاها، هشدارها و پیام‌ها را به‌صورت condition مدیریت می‌کند و ابزارهای تعاملی برای ردیابی و رفع اشکال دارد.",
        ["conditionCall(): stop/warning/message شرط تولید می‌کنند و tryCatch/withCallingHandlers آن‌ها را می‌گیرند یا کنترل می‌کنند؛ finally و on.exit پاک‌سازی را تضمین می‌کنند.","در conditionCall() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","debug/undebug، browser، traceback، trace و RStudio Debugger اجرای تابع را متوقف و گام‌به‌گام بررسی می‌کنند."],
        "# conditionCall()\ne <- simpleError(\"boom\", call(\"f\", 1))\ncat(conditionMessage(e), deparse(conditionCall(e)), \"\\n\")",
        "boom f(1)",
        "خطا را در مرز ورودی‌های غیرقابل‌اعتماد با پیام روشن بگیر و در finally یا on.exit منابع مثل فایل و اتصال را ببند.");

    add(1482, "Custom Conditions", "Custom Conditions یکی از درس‌های دورهٔ R است. R خطاها، هشدارها و پیام‌ها را به‌صورت condition مدیریت می‌کند و ابزارهای تعاملی برای ردیابی و رفع اشکال دارد.",
        ["Custom Conditions: stop/warning/message شرط تولید می‌کنند و tryCatch/withCallingHandlers آن‌ها را می‌گیرند یا کنترل می‌کنند؛ finally و on.exit پاک‌سازی را تضمین می‌کنند.","در Custom Conditions با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","debug/undebug، browser، traceback، trace و RStudio Debugger اجرای تابع را متوقف و گام‌به‌گام بررسی می‌کنند."],
        "# Custom Conditions\nmy_stop <- function(msg) stop(structure(class = c(\"my_error\", \"error\", \"condition\"), list(message = msg, call = NULL)))\nx <- tryCatch(my_stop(\"oops\"), my_error = function(e) conditionMessage(e))\ncat(x, \"\\n\")",
        "oops",
        "خطا را در مرز ورودی‌های غیرقابل‌اعتماد با پیام روشن بگیر و در finally یا on.exit منابع مثل فایل و اتصال را ببند.");

    add(1483, "Custom Error Classes", "Custom Error Classes یکی از درس‌های دورهٔ R است. R خطاها، هشدارها و پیام‌ها را به‌صورت condition مدیریت می‌کند و ابزارهای تعاملی برای ردیابی و رفع اشکال دارد.",
        ["Custom Error Classes: stop/warning/message شرط تولید می‌کنند و tryCatch/withCallingHandlers آن‌ها را می‌گیرند یا کنترل می‌کنند؛ finally و on.exit پاک‌سازی را تضمین می‌کنند.","در Custom Error Classes با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","debug/undebug، browser، traceback، trace و RStudio Debugger اجرای تابع را متوقف و گام‌به‌گام بررسی می‌کنند."],
        "# Custom Error Classes\nmy_stop <- function(msg) stop(structure(class = c(\"my_error\", \"error\", \"condition\"), list(message = msg, call = NULL)))\nx <- tryCatch(my_stop(\"oops\"), my_error = function(e) conditionMessage(e))\ncat(x, \"\\n\")",
        "oops",
        "خطا را در مرز ورودی‌های غیرقابل‌اعتماد با پیام روشن بگیر و در finally یا on.exit منابع مثل فایل و اتصال را ببند.");

    add(1484, "Error Recovery", "Error Recovery یکی از درس‌های دورهٔ R است. R خطاها، هشدارها و پیام‌ها را به‌صورت condition مدیریت می‌کند و ابزارهای تعاملی برای ردیابی و رفع اشکال دارد.",
        ["Error Recovery: stop/warning/message شرط تولید می‌کنند و tryCatch/withCallingHandlers آن‌ها را می‌گیرند یا کنترل می‌کنند؛ finally و on.exit پاک‌سازی را تضمین می‌کنند.","در Error Recovery با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","debug/undebug، browser، traceback، trace و RStudio Debugger اجرای تابع را متوقف و گام‌به‌گام بررسی می‌کنند."],
        "# Error Recovery\nx <- tryCatch(stop(\"fail\"), error = function(e) 42)\ncat(x, \"\\n\")",
        "42",
        "خطا را در مرز ورودی‌های غیرقابل‌اعتماد با پیام روشن بگیر و در finally یا on.exit منابع مثل فایل و اتصال را ببند.");

    add(1485, "finally Expressions", "finally Expressions یکی از درس‌های دورهٔ R است. R خطاها، هشدارها و پیام‌ها را به‌صورت condition مدیریت می‌کند و ابزارهای تعاملی برای ردیابی و رفع اشکال دارد.",
        ["finally Expressions: stop/warning/message شرط تولید می‌کنند و tryCatch/withCallingHandlers آن‌ها را می‌گیرند یا کنترل می‌کنند؛ finally و on.exit پاک‌سازی را تضمین می‌کنند.","در finally Expressions با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","debug/undebug، browser، traceback، trace و RStudio Debugger اجرای تابع را متوقف و گام‌به‌گام بررسی می‌کنند."],
        "# finally Expressions\nf <- function() { on.exit(cat(\"cleanup\\n\")); cat(\"work\\n\") }\nf()",
        "work\ncleanup",
        "خطا را در مرز ورودی‌های غیرقابل‌اعتماد با پیام روشن بگیر و در finally یا on.exit منابع مثل فایل و اتصال را ببند.");

    add(1486, "Debugging R Code", "Debugging R Code یکی از درس‌های دورهٔ R است. R خطاها، هشدارها و پیام‌ها را به‌صورت condition مدیریت می‌کند و ابزارهای تعاملی برای ردیابی و رفع اشکال دارد.",
        ["Debugging R Code: stop/warning/message شرط تولید می‌کنند و tryCatch/withCallingHandlers آن‌ها را می‌گیرند یا کنترل می‌کنند؛ finally و on.exit پاک‌سازی را تضمین می‌کنند.","در Debugging R Code با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","debug/undebug، browser، traceback، trace و RStudio Debugger اجرای تابع را متوقف و گام‌به‌گام بررسی می‌کنند."],
        "# Debugging R Code\ncat(\"after an uncaught error, call traceback() or options(error = recover)\\n\")",
        "after an uncaught error, call traceback() or options(error = recover)",
        "خطا را در مرز ورودی‌های غیرقابل‌اعتماد با پیام روشن بگیر و در finally یا on.exit منابع مثل فایل و اتصال را ببند.");

    add(1487, "traceback()", "traceback() یکی از درس‌های دورهٔ R است. R خطاها، هشدارها و پیام‌ها را به‌صورت condition مدیریت می‌کند و ابزارهای تعاملی برای ردیابی و رفع اشکال دارد.",
        ["traceback(): stop/warning/message شرط تولید می‌کنند و tryCatch/withCallingHandlers آن‌ها را می‌گیرند یا کنترل می‌کنند؛ finally و on.exit پاک‌سازی را تضمین می‌کنند.","در traceback() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","debug/undebug، browser، traceback، trace و RStudio Debugger اجرای تابع را متوقف و گام‌به‌گام بررسی می‌کنند."],
        "# traceback()\ncat(\"after an uncaught error, call traceback() or options(error = recover)\\n\")",
        "after an uncaught error, call traceback() or options(error = recover)",
        "خطا را در مرز ورودی‌های غیرقابل‌اعتماد با پیام روشن بگیر و در finally یا on.exit منابع مثل فایل و اتصال را ببند.");

    add(1488, "browser()", "browser() یکی از درس‌های دورهٔ R است. R خطاها، هشدارها و پیام‌ها را به‌صورت condition مدیریت می‌کند و ابزارهای تعاملی برای ردیابی و رفع اشکال دارد.",
        ["browser(): stop/warning/message شرط تولید می‌کنند و tryCatch/withCallingHandlers آن‌ها را می‌گیرند یا کنترل می‌کنند؛ finally و on.exit پاک‌سازی را تضمین می‌کنند.","در browser() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","debug/undebug، browser، traceback، trace و RStudio Debugger اجرای تابع را متوقف و گام‌به‌گام بررسی می‌کنند."],
        "# browser()\n# browser() pauses interactive execution\ncat(\"interactive debugging available\\n\")",
        "interactive debugging available",
        "خطا را در مرز ورودی‌های غیرقابل‌اعتماد با پیام روشن بگیر و در finally یا on.exit منابع مثل فایل و اتصال را ببند.");

    add(1489, "debug()", "debug() یکی از درس‌های دورهٔ R است. R خطاها، هشدارها و پیام‌ها را به‌صورت condition مدیریت می‌کند و ابزارهای تعاملی برای ردیابی و رفع اشکال دارد.",
        ["debug(): stop/warning/message شرط تولید می‌کنند و tryCatch/withCallingHandlers آن‌ها را می‌گیرند یا کنترل می‌کنند؛ finally و on.exit پاک‌سازی را تضمین می‌کنند.","در debug() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","debug/undebug، browser، traceback، trace و RStudio Debugger اجرای تابع را متوقف و گام‌به‌گام بررسی می‌کنند."],
        "# debug()\nf <- function(x) x + 1\ndebug(f)\nundebug(f)\ncat(f(1), isdebugged(f), \"\\n\")",
        "2 FALSE",
        "خطا را در مرز ورودی‌های غیرقابل‌اعتماد با پیام روشن بگیر و در finally یا on.exit منابع مثل فایل و اتصال را ببند.");

    add(1490, "undebug()", "undebug() یکی از درس‌های دورهٔ R است. R خطاها، هشدارها و پیام‌ها را به‌صورت condition مدیریت می‌کند و ابزارهای تعاملی برای ردیابی و رفع اشکال دارد.",
        ["undebug(): stop/warning/message شرط تولید می‌کنند و tryCatch/withCallingHandlers آن‌ها را می‌گیرند یا کنترل می‌کنند؛ finally و on.exit پاک‌سازی را تضمین می‌کنند.","در undebug() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","debug/undebug، browser، traceback، trace و RStudio Debugger اجرای تابع را متوقف و گام‌به‌گام بررسی می‌کنند."],
        "# undebug()\nf <- function(x) x + 1\ndebug(f)\nundebug(f)\ncat(f(1), isdebugged(f), \"\\n\")",
        "2 FALSE",
        "خطا را در مرز ورودی‌های غیرقابل‌اعتماد با پیام روشن بگیر و در finally یا on.exit منابع مثل فایل و اتصال را ببند.");

    add(1491, "recover()", "recover() یکی از درس‌های دورهٔ R است. R خطاها، هشدارها و پیام‌ها را به‌صورت condition مدیریت می‌کند و ابزارهای تعاملی برای ردیابی و رفع اشکال دارد.",
        ["recover(): stop/warning/message شرط تولید می‌کنند و tryCatch/withCallingHandlers آن‌ها را می‌گیرند یا کنترل می‌کنند؛ finally و on.exit پاک‌سازی را تضمین می‌کنند.","در recover() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","debug/undebug، browser، traceback، trace و RStudio Debugger اجرای تابع را متوقف و گام‌به‌گام بررسی می‌کنند."],
        "# recover()\ncat(\"after an uncaught error, call traceback() or options(error = recover)\\n\")",
        "after an uncaught error, call traceback() or options(error = recover)",
        "خطا را در مرز ورودی‌های غیرقابل‌اعتماد با پیام روشن بگیر و در finally یا on.exit منابع مثل فایل و اتصال را ببند.");

    add(1492, "trace()", "trace() یکی از درس‌های دورهٔ R است. R خطاها، هشدارها و پیام‌ها را به‌صورت condition مدیریت می‌کند و ابزارهای تعاملی برای ردیابی و رفع اشکال دارد.",
        ["trace(): stop/warning/message شرط تولید می‌کنند و tryCatch/withCallingHandlers آن‌ها را می‌گیرند یا کنترل می‌کنند؛ finally و on.exit پاک‌سازی را تضمین می‌کنند.","در trace() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","debug/undebug، browser، traceback، trace و RStudio Debugger اجرای تابع را متوقف و گام‌به‌گام بررسی می‌کنند."],
        "# trace()\nf <- function(x) x + 1\ntrace(f, quote(cat(\"called\\n\")), print = FALSE)\ninvisible(f(1))\nuntrace(f)",
        "called",
        "خطا را در مرز ورودی‌های غیرقابل‌اعتماد با پیام روشن بگیر و در finally یا on.exit منابع مثل فایل و اتصال را ببند.");

    add(1493, "untrace()", "untrace() یکی از درس‌های دورهٔ R است. R خطاها، هشدارها و پیام‌ها را به‌صورت condition مدیریت می‌کند و ابزارهای تعاملی برای ردیابی و رفع اشکال دارد.",
        ["untrace(): stop/warning/message شرط تولید می‌کنند و tryCatch/withCallingHandlers آن‌ها را می‌گیرند یا کنترل می‌کنند؛ finally و on.exit پاک‌سازی را تضمین می‌کنند.","در untrace() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","debug/undebug، browser، traceback، trace و RStudio Debugger اجرای تابع را متوقف و گام‌به‌گام بررسی می‌کنند."],
        "# untrace()\nf <- function(x) x + 1\ntrace(f, quote(cat(\"called\\n\")), print = FALSE)\ninvisible(f(1))\nuntrace(f)",
        "called",
        "خطا را در مرز ورودی‌های غیرقابل‌اعتماد با پیام روشن بگیر و در finally یا on.exit منابع مثل فایل و اتصال را ببند.");

    add(1494, "options(error = ...)", "options(error = ...) یکی از درس‌های دورهٔ R است. R خطاها، هشدارها و پیام‌ها را به‌صورت condition مدیریت می‌کند و ابزارهای تعاملی برای ردیابی و رفع اشکال دارد.",
        ["options(error = ...): stop/warning/message شرط تولید می‌کنند و tryCatch/withCallingHandlers آن‌ها را می‌گیرند یا کنترل می‌کنند؛ finally و on.exit پاک‌سازی را تضمین می‌کنند.","در options(error = ...) با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","debug/undebug، browser، traceback، trace و RStudio Debugger اجرای تابع را متوقف و گام‌به‌گام بررسی می‌کنند."],
        "# options(error = ...)\nold <- getOption(\"error\")\noptions(error = recover)\ncat(identical(getOption(\"error\"), recover), \"\\n\")\noptions(error = old)",
        "TRUE",
        "خطا را در مرز ورودی‌های غیرقابل‌اعتماد با پیام روشن بگیر و در finally یا on.exit منابع مثل فایل و اتصال را ببند.");

    add(1495, "RStudio Debugger", "RStudio Debugger یکی از درس‌های دورهٔ R است. R خطاها، هشدارها و پیام‌ها را به‌صورت condition مدیریت می‌کند و ابزارهای تعاملی برای ردیابی و رفع اشکال دارد.",
        ["RStudio Debugger: stop/warning/message شرط تولید می‌کنند و tryCatch/withCallingHandlers آن‌ها را می‌گیرند یا کنترل می‌کنند؛ finally و on.exit پاک‌سازی را تضمین می‌کنند.","در RStudio Debugger با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","debug/undebug، browser، traceback، trace و RStudio Debugger اجرای تابع را متوقف و گام‌به‌گام بررسی می‌کنند."],
        "# RStudio Debugger\nold <- getOption(\"error\")\noptions(error = recover)\ncat(identical(getOption(\"error\"), recover), \"\\n\")\noptions(error = old)",
        "TRUE",
        "خطا را در مرز ورودی‌های غیرقابل‌اعتماد با پیام روشن بگیر و در finally یا on.exit منابع مثل فایل و اتصال را ببند.");

    add(1496, "Breakpoints", "Breakpoints یکی از درس‌های دورهٔ R است. R خطاها، هشدارها و پیام‌ها را به‌صورت condition مدیریت می‌کند و ابزارهای تعاملی برای ردیابی و رفع اشکال دارد.",
        ["Breakpoints: stop/warning/message شرط تولید می‌کنند و tryCatch/withCallingHandlers آن‌ها را می‌گیرند یا کنترل می‌کنند؛ finally و on.exit پاک‌سازی را تضمین می‌کنند.","در Breakpoints با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","debug/undebug، browser، traceback، trace و RStudio Debugger اجرای تابع را متوقف و گام‌به‌گام بررسی می‌کنند."],
        "# Breakpoints\nold <- getOption(\"error\")\noptions(error = recover)\ncat(identical(getOption(\"error\"), recover), \"\\n\")\noptions(error = old)",
        "TRUE",
        "خطا را در مرز ورودی‌های غیرقابل‌اعتماد با پیام روشن بگیر و در finally یا on.exit منابع مثل فایل و اتصال را ببند.");

    add(1497, "Step Into", "Step Into یکی از درس‌های دورهٔ R است. R خطاها، هشدارها و پیام‌ها را به‌صورت condition مدیریت می‌کند و ابزارهای تعاملی برای ردیابی و رفع اشکال دارد.",
        ["Step Into: stop/warning/message شرط تولید می‌کنند و tryCatch/withCallingHandlers آن‌ها را می‌گیرند یا کنترل می‌کنند؛ finally و on.exit پاک‌سازی را تضمین می‌کنند.","در Step Into با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","debug/undebug، browser، traceback، trace و RStudio Debugger اجرای تابع را متوقف و گام‌به‌گام بررسی می‌کنند."],
        "# Step Into\nold <- getOption(\"error\")\noptions(error = recover)\ncat(identical(getOption(\"error\"), recover), \"\\n\")\noptions(error = old)",
        "TRUE",
        "خطا را در مرز ورودی‌های غیرقابل‌اعتماد با پیام روشن بگیر و در finally یا on.exit منابع مثل فایل و اتصال را ببند.");

    add(1498, "Step Over", "Step Over یکی از درس‌های دورهٔ R است. R خطاها، هشدارها و پیام‌ها را به‌صورت condition مدیریت می‌کند و ابزارهای تعاملی برای ردیابی و رفع اشکال دارد.",
        ["Step Over: stop/warning/message شرط تولید می‌کنند و tryCatch/withCallingHandlers آن‌ها را می‌گیرند یا کنترل می‌کنند؛ finally و on.exit پاک‌سازی را تضمین می‌کنند.","در Step Over با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","debug/undebug، browser، traceback، trace و RStudio Debugger اجرای تابع را متوقف و گام‌به‌گام بررسی می‌کنند."],
        "# Step Over\nold <- getOption(\"error\")\noptions(error = recover)\ncat(identical(getOption(\"error\"), recover), \"\\n\")\noptions(error = old)",
        "TRUE",
        "خطا را در مرز ورودی‌های غیرقابل‌اعتماد با پیام روشن بگیر و در finally یا on.exit منابع مثل فایل و اتصال را ببند.");

    add(1499, "Step Out", "Step Out یکی از درس‌های دورهٔ R است. R خطاها، هشدارها و پیام‌ها را به‌صورت condition مدیریت می‌کند و ابزارهای تعاملی برای ردیابی و رفع اشکال دارد.",
        ["Step Out: stop/warning/message شرط تولید می‌کنند و tryCatch/withCallingHandlers آن‌ها را می‌گیرند یا کنترل می‌کنند؛ finally و on.exit پاک‌سازی را تضمین می‌کنند.","در Step Out با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","debug/undebug، browser، traceback، trace و RStudio Debugger اجرای تابع را متوقف و گام‌به‌گام بررسی می‌کنند."],
        "# Step Out\nold <- getOption(\"error\")\noptions(error = recover)\ncat(identical(getOption(\"error\"), recover), \"\\n\")\noptions(error = old)",
        "TRUE",
        "خطا را در مرز ورودی‌های غیرقابل‌اعتماد با پیام روشن بگیر و در finally یا on.exit منابع مثل فایل و اتصال را ببند.");

    add(1500, "Debugging Functions", "Debugging Functions یکی از درس‌های دورهٔ R است. R خطاها، هشدارها و پیام‌ها را به‌صورت condition مدیریت می‌کند و ابزارهای تعاملی برای ردیابی و رفع اشکال دارد.",
        ["Debugging Functions: stop/warning/message شرط تولید می‌کنند و tryCatch/withCallingHandlers آن‌ها را می‌گیرند یا کنترل می‌کنند؛ finally و on.exit پاک‌سازی را تضمین می‌کنند.","در Debugging Functions با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","debug/undebug، browser، traceback، trace و RStudio Debugger اجرای تابع را متوقف و گام‌به‌گام بررسی می‌کنند."],
        "# Debugging Functions\nf <- function(x) x + 1\ndebug(f)\nundebug(f)\ncat(f(1), isdebugged(f), \"\\n\")",
        "2 FALSE",
        "خطا را در مرز ورودی‌های غیرقابل‌اعتماد با پیام روشن بگیر و در finally یا on.exit منابع مثل فایل و اتصال را ببند.");

    add(1501, "Profiling Errors", "Profiling Errors یکی از درس‌های دورهٔ R است. R خطاها، هشدارها و پیام‌ها را به‌صورت condition مدیریت می‌کند و ابزارهای تعاملی برای ردیابی و رفع اشکال دارد.",
        ["Profiling Errors: stop/warning/message شرط تولید می‌کنند و tryCatch/withCallingHandlers آن‌ها را می‌گیرند یا کنترل می‌کنند؛ finally و on.exit پاک‌سازی را تضمین می‌کنند.","در Profiling Errors با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","debug/undebug، browser، traceback، trace و RStudio Debugger اجرای تابع را متوقف و گام‌به‌گام بررسی می‌کنند."],
        "# Profiling Errors\nold <- getOption(\"warn\")\noptions(warn = 2)\ncat(inherits(try(warning(\"w\"), silent = TRUE), \"try-error\"), \"\\n\")\noptions(warn = old)",
        "TRUE",
        "خطا را در مرز ورودی‌های غیرقابل‌اعتماد با پیام روشن بگیر و در finally یا on.exit منابع مثل فایل و اتصال را ببند.");

    add(1502, "Error Handling Best Practices", "Error Handling Best Practices یکی از درس‌های دورهٔ R است. R خطاها، هشدارها و پیام‌ها را به‌صورت condition مدیریت می‌کند و ابزارهای تعاملی برای ردیابی و رفع اشکال دارد.",
        ["Error Handling Best Practices: stop/warning/message شرط تولید می‌کنند و tryCatch/withCallingHandlers آن‌ها را می‌گیرند یا کنترل می‌کنند؛ finally و on.exit پاک‌سازی را تضمین می‌کنند.","در Error Handling Best Practices با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","debug/undebug، browser، traceback، trace و RStudio Debugger اجرای تابع را متوقف و گام‌به‌گام بررسی می‌کنند."],
        "# Error Handling Best Practices\nold <- getOption(\"warn\")\noptions(warn = 2)\ncat(inherits(try(warning(\"w\"), silent = TRUE), \"try-error\"), \"\\n\")\noptions(warn = old)",
        "TRUE",
        "خطا را در مرز ورودی‌های غیرقابل‌اعتماد با پیام روشن بگیر و در finally یا on.exit منابع مثل فایل و اتصال را ببند.");

})();
