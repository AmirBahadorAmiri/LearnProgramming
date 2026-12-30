(function () {
    const add = rGroup("36. R Database and External Data Connections");

    add(1545, "R Database Connectivity", "R Database Connectivity یکی از درس‌های دورهٔ R است. R از طریق DBI و بسته‌های راننده به پایگاه‌داده‌های رابطه‌ای متصل می‌شود و داده را با SQL می‌خواند، می‌نویسد و در تراکنش قرار می‌دهد.",
        ["R Database Connectivity: DBI رابط مشترک است و RSQLite، RPostgres، RMySQL، RMariaDB و odbc رانندگان پایگاه‌داده‌های مختلف هستند.","در R Database Connectivity با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","dbConnect/dbDisconnect اتصال را مدیریت می‌کنند، dbGetQuery/dbSendQuery/dbFetch نتیجه را می‌آورند و dbBegin/dbCommit/dbRollback تراکنش را کنترل می‌کنند."],
        "# R Database Connectivity\nlibrary(DBI)\ncon <- dbConnect(RSQLite::SQLite(), \":memory:\")\ncat(inherits(con, \"DBIConnection\"), \"\\n\")\ndbDisconnect(con)",
        "TRUE",
        "همیشه از پرس‌وجوهای پارامتری استفاده کن، اتصال‌ها را با on.exit یا pool ببند و اطلاعات محرمانه را در متغیر محیطی یا مدیر رمز نگه دار، نه در کد.");

    add(1546, "DBI Package", "DBI Package یکی از درس‌های دورهٔ R است. R از طریق DBI و بسته‌های راننده به پایگاه‌داده‌های رابطه‌ای متصل می‌شود و داده را با SQL می‌خواند، می‌نویسد و در تراکنش قرار می‌دهد.",
        ["DBI Package: DBI رابط مشترک است و RSQLite، RPostgres، RMySQL، RMariaDB و odbc رانندگان پایگاه‌داده‌های مختلف هستند.","در DBI Package با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","dbConnect/dbDisconnect اتصال را مدیریت می‌کنند، dbGetQuery/dbSendQuery/dbFetch نتیجه را می‌آورند و dbBegin/dbCommit/dbRollback تراکنش را کنترل می‌کنند."],
        "# DBI Package\nlibrary(DBI)\ncon <- dbConnect(RSQLite::SQLite(), \":memory:\")\ncat(inherits(con, \"DBIConnection\"), \"\\n\")\ndbDisconnect(con)",
        "TRUE",
        "همیشه از پرس‌وجوهای پارامتری استفاده کن، اتصال‌ها را با on.exit یا pool ببند و اطلاعات محرمانه را در متغیر محیطی یا مدیر رمز نگه دار، نه در کد.");

    add(1547, "Database Drivers", "Database Drivers یکی از درس‌های دورهٔ R است. R از طریق DBI و بسته‌های راننده به پایگاه‌داده‌های رابطه‌ای متصل می‌شود و داده را با SQL می‌خواند، می‌نویسد و در تراکنش قرار می‌دهد.",
        ["Database Drivers: DBI رابط مشترک است و RSQLite، RPostgres، RMySQL، RMariaDB و odbc رانندگان پایگاه‌داده‌های مختلف هستند.","در Database Drivers با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","dbConnect/dbDisconnect اتصال را مدیریت می‌کنند، dbGetQuery/dbSendQuery/dbFetch نتیجه را می‌آورند و dbBegin/dbCommit/dbRollback تراکنش را کنترل می‌کنند."],
        "# Database Drivers\nlibrary(DBI)\ncon <- dbConnect(RSQLite::SQLite(), \":memory:\")\ncat(inherits(con, \"DBIConnection\"), \"\\n\")\ndbDisconnect(con)",
        "TRUE",
        "همیشه از پرس‌وجوهای پارامتری استفاده کن، اتصال‌ها را با on.exit یا pool ببند و اطلاعات محرمانه را در متغیر محیطی یا مدیر رمز نگه دار، نه در کد.");

    add(1548, "RSQLite", "RSQLite یکی از درس‌های دورهٔ R است. R از طریق DBI و بسته‌های راننده به پایگاه‌داده‌های رابطه‌ای متصل می‌شود و داده را با SQL می‌خواند، می‌نویسد و در تراکنش قرار می‌دهد.",
        ["RSQLite: DBI رابط مشترک است و RSQLite، RPostgres، RMySQL، RMariaDB و odbc رانندگان پایگاه‌داده‌های مختلف هستند.","در RSQLite با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","dbConnect/dbDisconnect اتصال را مدیریت می‌کنند، dbGetQuery/dbSendQuery/dbFetch نتیجه را می‌آورند و dbBegin/dbCommit/dbRollback تراکنش را کنترل می‌کنند."],
        "# RSQLite\nlibrary(DBI)\ncon <- dbConnect(RSQLite::SQLite(), \":memory:\")\ncat(dbIsValid(con), \"\\n\")\ndbDisconnect(con)",
        "TRUE",
        "همیشه از پرس‌وجوهای پارامتری استفاده کن، اتصال‌ها را با on.exit یا pool ببند و اطلاعات محرمانه را در متغیر محیطی یا مدیر رمز نگه دار، نه در کد.");

    add(1549, "RPostgres", "RPostgres یکی از درس‌های دورهٔ R است. R از طریق DBI و بسته‌های راننده به پایگاه‌داده‌های رابطه‌ای متصل می‌شود و داده را با SQL می‌خواند، می‌نویسد و در تراکنش قرار می‌دهد.",
        ["RPostgres: DBI رابط مشترک است و RSQLite، RPostgres، RMySQL، RMariaDB و odbc رانندگان پایگاه‌داده‌های مختلف هستند.","در RPostgres با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","dbConnect/dbDisconnect اتصال را مدیریت می‌کنند، dbGetQuery/dbSendQuery/dbFetch نتیجه را می‌آورند و dbBegin/dbCommit/dbRollback تراکنش را کنترل می‌کنند."],
        "# RPostgres\nlibrary(DBI)\ncon <- dbConnect(RSQLite::SQLite(), \":memory:\")\ncat(dbIsValid(con), \"\\n\")\ndbDisconnect(con)",
        "TRUE",
        "همیشه از پرس‌وجوهای پارامتری استفاده کن، اتصال‌ها را با on.exit یا pool ببند و اطلاعات محرمانه را در متغیر محیطی یا مدیر رمز نگه دار، نه در کد.");

    add(1550, "RMySQL", "RMySQL یکی از درس‌های دورهٔ R است. R از طریق DBI و بسته‌های راننده به پایگاه‌داده‌های رابطه‌ای متصل می‌شود و داده را با SQL می‌خواند، می‌نویسد و در تراکنش قرار می‌دهد.",
        ["RMySQL: DBI رابط مشترک است و RSQLite، RPostgres، RMySQL، RMariaDB و odbc رانندگان پایگاه‌داده‌های مختلف هستند.","در RMySQL با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","dbConnect/dbDisconnect اتصال را مدیریت می‌کنند، dbGetQuery/dbSendQuery/dbFetch نتیجه را می‌آورند و dbBegin/dbCommit/dbRollback تراکنش را کنترل می‌کنند."],
        "# RMySQL\nlibrary(DBI)\ncon <- dbConnect(RSQLite::SQLite(), \":memory:\")\ncat(dbIsValid(con), \"\\n\")\ndbDisconnect(con)",
        "TRUE",
        "همیشه از پرس‌وجوهای پارامتری استفاده کن، اتصال‌ها را با on.exit یا pool ببند و اطلاعات محرمانه را در متغیر محیطی یا مدیر رمز نگه دار، نه در کد.");

    add(1551, "RMariaDB", "RMariaDB یکی از درس‌های دورهٔ R است. R از طریق DBI و بسته‌های راننده به پایگاه‌داده‌های رابطه‌ای متصل می‌شود و داده را با SQL می‌خواند، می‌نویسد و در تراکنش قرار می‌دهد.",
        ["RMariaDB: DBI رابط مشترک است و RSQLite، RPostgres، RMySQL، RMariaDB و odbc رانندگان پایگاه‌داده‌های مختلف هستند.","در RMariaDB با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","dbConnect/dbDisconnect اتصال را مدیریت می‌کنند، dbGetQuery/dbSendQuery/dbFetch نتیجه را می‌آورند و dbBegin/dbCommit/dbRollback تراکنش را کنترل می‌کنند."],
        "# RMariaDB\nlibrary(DBI)\ncon <- dbConnect(RSQLite::SQLite(), \":memory:\")\ncat(dbIsValid(con), \"\\n\")\ndbDisconnect(con)",
        "TRUE",
        "همیشه از پرس‌وجوهای پارامتری استفاده کن، اتصال‌ها را با on.exit یا pool ببند و اطلاعات محرمانه را در متغیر محیطی یا مدیر رمز نگه دار، نه در کد.");

    add(1552, "ODBC", "ODBC یکی از درس‌های دورهٔ R است. R از طریق DBI و بسته‌های راننده به پایگاه‌داده‌های رابطه‌ای متصل می‌شود و داده را با SQL می‌خواند، می‌نویسد و در تراکنش قرار می‌دهد.",
        ["ODBC: DBI رابط مشترک است و RSQLite، RPostgres، RMySQL، RMariaDB و odbc رانندگان پایگاه‌داده‌های مختلف هستند.","در ODBC با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","dbConnect/dbDisconnect اتصال را مدیریت می‌کنند، dbGetQuery/dbSendQuery/dbFetch نتیجه را می‌آورند و dbBegin/dbCommit/dbRollback تراکنش را کنترل می‌کنند."],
        "# ODBC\nlibrary(DBI)\ncon <- dbConnect(RSQLite::SQLite(), \":memory:\")\ncat(dbIsValid(con), \"\\n\")\ndbDisconnect(con)",
        "TRUE",
        "همیشه از پرس‌وجوهای پارامتری استفاده کن، اتصال‌ها را با on.exit یا pool ببند و اطلاعات محرمانه را در متغیر محیطی یا مدیر رمز نگه دار، نه در کد.");

    add(1553, "odbc Package", "odbc Package یکی از درس‌های دورهٔ R است. R از طریق DBI و بسته‌های راننده به پایگاه‌داده‌های رابطه‌ای متصل می‌شود و داده را با SQL می‌خواند، می‌نویسد و در تراکنش قرار می‌دهد.",
        ["odbc Package: DBI رابط مشترک است و RSQLite، RPostgres، RMySQL، RMariaDB و odbc رانندگان پایگاه‌داده‌های مختلف هستند.","در odbc Package با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","dbConnect/dbDisconnect اتصال را مدیریت می‌کنند، dbGetQuery/dbSendQuery/dbFetch نتیجه را می‌آورند و dbBegin/dbCommit/dbRollback تراکنش را کنترل می‌کنند."],
        "# odbc Package\nlibrary(DBI)\ncon <- dbConnect(RSQLite::SQLite(), \":memory:\")\ncat(dbIsValid(con), \"\\n\")\ndbDisconnect(con)",
        "TRUE",
        "همیشه از پرس‌وجوهای پارامتری استفاده کن، اتصال‌ها را با on.exit یا pool ببند و اطلاعات محرمانه را در متغیر محیطی یا مدیر رمز نگه دار، نه در کد.");

    add(1554, "Connecting to Databases", "Connecting to Databases یکی از درس‌های دورهٔ R است. R از طریق DBI و بسته‌های راننده به پایگاه‌داده‌های رابطه‌ای متصل می‌شود و داده را با SQL می‌خواند، می‌نویسد و در تراکنش قرار می‌دهد.",
        ["Connecting to Databases: DBI رابط مشترک است و RSQLite، RPostgres، RMySQL، RMariaDB و odbc رانندگان پایگاه‌داده‌های مختلف هستند.","در Connecting to Databases با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","dbConnect/dbDisconnect اتصال را مدیریت می‌کنند، dbGetQuery/dbSendQuery/dbFetch نتیجه را می‌آورند و dbBegin/dbCommit/dbRollback تراکنش را کنترل می‌کنند."],
        "# Connecting to Databases\nlibrary(DBI)\ncon <- dbConnect(RSQLite::SQLite(), \":memory:\")\ncat(dbIsValid(con), \"\\n\")\ndbDisconnect(con)",
        "TRUE",
        "همیشه از پرس‌وجوهای پارامتری استفاده کن، اتصال‌ها را با on.exit یا pool ببند و اطلاعات محرمانه را در متغیر محیطی یا مدیر رمز نگه دار، نه در کد.");

    add(1555, "dbConnect()", "dbConnect() یکی از درس‌های دورهٔ R است. R از طریق DBI و بسته‌های راننده به پایگاه‌داده‌های رابطه‌ای متصل می‌شود و داده را با SQL می‌خواند، می‌نویسد و در تراکنش قرار می‌دهد.",
        ["dbConnect(): DBI رابط مشترک است و RSQLite، RPostgres، RMySQL، RMariaDB و odbc رانندگان پایگاه‌داده‌های مختلف هستند.","در dbConnect() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","dbConnect/dbDisconnect اتصال را مدیریت می‌کنند، dbGetQuery/dbSendQuery/dbFetch نتیجه را می‌آورند و dbBegin/dbCommit/dbRollback تراکنش را کنترل می‌کنند."],
        "# dbConnect()\nlibrary(DBI)\ncon <- dbConnect(RSQLite::SQLite(), \":memory:\")\ncat(dbIsValid(con), \"\\n\")\ndbDisconnect(con)",
        "TRUE",
        "همیشه از پرس‌وجوهای پارامتری استفاده کن، اتصال‌ها را با on.exit یا pool ببند و اطلاعات محرمانه را در متغیر محیطی یا مدیر رمز نگه دار، نه در کد.");

    add(1556, "dbDisconnect()", "dbDisconnect() یکی از درس‌های دورهٔ R است. R از طریق DBI و بسته‌های راننده به پایگاه‌داده‌های رابطه‌ای متصل می‌شود و داده را با SQL می‌خواند، می‌نویسد و در تراکنش قرار می‌دهد.",
        ["dbDisconnect(): DBI رابط مشترک است و RSQLite، RPostgres، RMySQL، RMariaDB و odbc رانندگان پایگاه‌داده‌های مختلف هستند.","در dbDisconnect() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","dbConnect/dbDisconnect اتصال را مدیریت می‌کنند، dbGetQuery/dbSendQuery/dbFetch نتیجه را می‌آورند و dbBegin/dbCommit/dbRollback تراکنش را کنترل می‌کنند."],
        "# dbDisconnect()\nlibrary(DBI)\ncon <- dbConnect(RSQLite::SQLite(), \":memory:\")\ncat(dbDisconnect(con), \"\\n\")",
        "TRUE",
        "همیشه از پرس‌وجوهای پارامتری استفاده کن، اتصال‌ها را با on.exit یا pool ببند و اطلاعات محرمانه را در متغیر محیطی یا مدیر رمز نگه دار، نه در کد.");

    add(1557, "dbListTables()", "dbListTables() یکی از درس‌های دورهٔ R است. R از طریق DBI و بسته‌های راننده به پایگاه‌داده‌های رابطه‌ای متصل می‌شود و داده را با SQL می‌خواند، می‌نویسد و در تراکنش قرار می‌دهد.",
        ["dbListTables(): DBI رابط مشترک است و RSQLite، RPostgres، RMySQL، RMariaDB و odbc رانندگان پایگاه‌داده‌های مختلف هستند.","در dbListTables() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","dbConnect/dbDisconnect اتصال را مدیریت می‌کنند، dbGetQuery/dbSendQuery/dbFetch نتیجه را می‌آورند و dbBegin/dbCommit/dbRollback تراکنش را کنترل می‌کنند."],
        "# dbListTables()\nlibrary(DBI)\ncon <- dbConnect(RSQLite::SQLite(), \":memory:\")\ndbWriteTable(con, \"users\", data.frame(id = 1:2, name = c(\"a\", \"b\")))\ncat(dbListTables(con), dbListFields(con, \"users\"), \"\\n\")\ndbDisconnect(con)",
        "users id name",
        "همیشه از پرس‌وجوهای پارامتری استفاده کن، اتصال‌ها را با on.exit یا pool ببند و اطلاعات محرمانه را در متغیر محیطی یا مدیر رمز نگه دار، نه در کد.");

    add(1558, "dbListFields()", "dbListFields() یکی از درس‌های دورهٔ R است. R از طریق DBI و بسته‌های راننده به پایگاه‌داده‌های رابطه‌ای متصل می‌شود و داده را با SQL می‌خواند، می‌نویسد و در تراکنش قرار می‌دهد.",
        ["dbListFields(): DBI رابط مشترک است و RSQLite، RPostgres، RMySQL، RMariaDB و odbc رانندگان پایگاه‌داده‌های مختلف هستند.","در dbListFields() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","dbConnect/dbDisconnect اتصال را مدیریت می‌کنند، dbGetQuery/dbSendQuery/dbFetch نتیجه را می‌آورند و dbBegin/dbCommit/dbRollback تراکنش را کنترل می‌کنند."],
        "# dbListFields()\nlibrary(DBI)\ncon <- dbConnect(RSQLite::SQLite(), \":memory:\")\ndbWriteTable(con, \"users\", data.frame(id = 1:2, name = c(\"a\", \"b\")))\ncat(dbListTables(con), dbListFields(con, \"users\"), \"\\n\")\ndbDisconnect(con)",
        "users id name",
        "همیشه از پرس‌وجوهای پارامتری استفاده کن، اتصال‌ها را با on.exit یا pool ببند و اطلاعات محرمانه را در متغیر محیطی یا مدیر رمز نگه دار، نه در کد.");

    add(1559, "dbReadTable()", "dbReadTable() یکی از درس‌های دورهٔ R است. R از طریق DBI و بسته‌های راننده به پایگاه‌داده‌های رابطه‌ای متصل می‌شود و داده را با SQL می‌خواند، می‌نویسد و در تراکنش قرار می‌دهد.",
        ["dbReadTable(): DBI رابط مشترک است و RSQLite، RPostgres، RMySQL، RMariaDB و odbc رانندگان پایگاه‌داده‌های مختلف هستند.","در dbReadTable() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","dbConnect/dbDisconnect اتصال را مدیریت می‌کنند، dbGetQuery/dbSendQuery/dbFetch نتیجه را می‌آورند و dbBegin/dbCommit/dbRollback تراکنش را کنترل می‌کنند."],
        "# dbReadTable()\nlibrary(DBI)\ncon <- dbConnect(RSQLite::SQLite(), \":memory:\")\ndbWriteTable(con, \"t\", data.frame(x = 1:2))\nr <- dbReadTable(con, \"t\")\ndbDisconnect(con)\ncat(nrow(r), r$x, \"\\n\")",
        "2 1 2",
        "همیشه از پرس‌وجوهای پارامتری استفاده کن، اتصال‌ها را با on.exit یا pool ببند و اطلاعات محرمانه را در متغیر محیطی یا مدیر رمز نگه دار، نه در کد.");

    add(1560, "dbWriteTable()", "dbWriteTable() یکی از درس‌های دورهٔ R است. R از طریق DBI و بسته‌های راننده به پایگاه‌داده‌های رابطه‌ای متصل می‌شود و داده را با SQL می‌خواند، می‌نویسد و در تراکنش قرار می‌دهد.",
        ["dbWriteTable(): DBI رابط مشترک است و RSQLite، RPostgres، RMySQL، RMariaDB و odbc رانندگان پایگاه‌داده‌های مختلف هستند.","در dbWriteTable() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","dbConnect/dbDisconnect اتصال را مدیریت می‌کنند، dbGetQuery/dbSendQuery/dbFetch نتیجه را می‌آورند و dbBegin/dbCommit/dbRollback تراکنش را کنترل می‌کنند."],
        "# dbWriteTable()\nlibrary(DBI)\ncon <- dbConnect(RSQLite::SQLite(), \":memory:\")\ndbWriteTable(con, \"t\", data.frame(x = 1:2))\nr <- dbReadTable(con, \"t\")\ndbDisconnect(con)\ncat(nrow(r), r$x, \"\\n\")",
        "2 1 2",
        "همیشه از پرس‌وجوهای پارامتری استفاده کن، اتصال‌ها را با on.exit یا pool ببند و اطلاعات محرمانه را در متغیر محیطی یا مدیر رمز نگه دار، نه در کد.");

    add(1561, "dbGetQuery()", "dbGetQuery() یکی از درس‌های دورهٔ R است. R از طریق DBI و بسته‌های راننده به پایگاه‌داده‌های رابطه‌ای متصل می‌شود و داده را با SQL می‌خواند، می‌نویسد و در تراکنش قرار می‌دهد.",
        ["dbGetQuery(): DBI رابط مشترک است و RSQLite، RPostgres، RMySQL، RMariaDB و odbc رانندگان پایگاه‌داده‌های مختلف هستند.","در dbGetQuery() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","dbConnect/dbDisconnect اتصال را مدیریت می‌کنند، dbGetQuery/dbSendQuery/dbFetch نتیجه را می‌آورند و dbBegin/dbCommit/dbRollback تراکنش را کنترل می‌کنند."],
        "# dbGetQuery()\nlibrary(DBI)\ncon <- dbConnect(RSQLite::SQLite(), \":memory:\")\ndbWriteTable(con, \"t\", data.frame(id = 1:3, v = c(10, 20, 30)))\nr <- dbGetQuery(con, \"SELECT v FROM t WHERE id >= 2 ORDER BY id\")\ndbDisconnect(con)\ncat(r$v, \"\\n\")",
        "20 30",
        "همیشه از پرس‌وجوهای پارامتری استفاده کن، اتصال‌ها را با on.exit یا pool ببند و اطلاعات محرمانه را در متغیر محیطی یا مدیر رمز نگه دار، نه در کد.");

    add(1562, "dbSendQuery()", "dbSendQuery() یکی از درس‌های دورهٔ R است. R از طریق DBI و بسته‌های راننده به پایگاه‌داده‌های رابطه‌ای متصل می‌شود و داده را با SQL می‌خواند، می‌نویسد و در تراکنش قرار می‌دهد.",
        ["dbSendQuery(): DBI رابط مشترک است و RSQLite، RPostgres، RMySQL، RMariaDB و odbc رانندگان پایگاه‌داده‌های مختلف هستند.","در dbSendQuery() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","dbConnect/dbDisconnect اتصال را مدیریت می‌کنند، dbGetQuery/dbSendQuery/dbFetch نتیجه را می‌آورند و dbBegin/dbCommit/dbRollback تراکنش را کنترل می‌کنند."],
        "# dbSendQuery()\nlibrary(DBI)\ncon <- dbConnect(RSQLite::SQLite(), \":memory:\")\ndbWriteTable(con, \"t\", data.frame(x = 1:3))\nres <- dbSendQuery(con, \"SELECT x FROM t\")\nr <- dbFetch(res, n = 2)\ndbClearResult(res)\ndbDisconnect(con)\ncat(r$x, \"\\n\")",
        "1 2",
        "همیشه از پرس‌وجوهای پارامتری استفاده کن، اتصال‌ها را با on.exit یا pool ببند و اطلاعات محرمانه را در متغیر محیطی یا مدیر رمز نگه دار، نه در کد.");

    add(1563, "dbFetch()", "dbFetch() یکی از درس‌های دورهٔ R است. R از طریق DBI و بسته‌های راننده به پایگاه‌داده‌های رابطه‌ای متصل می‌شود و داده را با SQL می‌خواند، می‌نویسد و در تراکنش قرار می‌دهد.",
        ["dbFetch(): DBI رابط مشترک است و RSQLite، RPostgres، RMySQL، RMariaDB و odbc رانندگان پایگاه‌داده‌های مختلف هستند.","در dbFetch() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","dbConnect/dbDisconnect اتصال را مدیریت می‌کنند، dbGetQuery/dbSendQuery/dbFetch نتیجه را می‌آورند و dbBegin/dbCommit/dbRollback تراکنش را کنترل می‌کنند."],
        "# dbFetch()\nlibrary(DBI)\ncon <- dbConnect(RSQLite::SQLite(), \":memory:\")\ndbWriteTable(con, \"t\", data.frame(x = 1:3))\nres <- dbSendQuery(con, \"SELECT x FROM t\")\nr <- dbFetch(res, n = 2)\ndbClearResult(res)\ndbDisconnect(con)\ncat(r$x, \"\\n\")",
        "1 2",
        "همیشه از پرس‌وجوهای پارامتری استفاده کن، اتصال‌ها را با on.exit یا pool ببند و اطلاعات محرمانه را در متغیر محیطی یا مدیر رمز نگه دار، نه در کد.");

    add(1564, "dbClearResult()", "dbClearResult() یکی از درس‌های دورهٔ R است. R از طریق DBI و بسته‌های راننده به پایگاه‌داده‌های رابطه‌ای متصل می‌شود و داده را با SQL می‌خواند، می‌نویسد و در تراکنش قرار می‌دهد.",
        ["dbClearResult(): DBI رابط مشترک است و RSQLite، RPostgres، RMySQL، RMariaDB و odbc رانندگان پایگاه‌داده‌های مختلف هستند.","در dbClearResult() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","dbConnect/dbDisconnect اتصال را مدیریت می‌کنند، dbGetQuery/dbSendQuery/dbFetch نتیجه را می‌آورند و dbBegin/dbCommit/dbRollback تراکنش را کنترل می‌کنند."],
        "# dbClearResult()\nlibrary(DBI)\ncon <- dbConnect(RSQLite::SQLite(), \":memory:\")\ndbWriteTable(con, \"t\", data.frame(x = 1:3))\nres <- dbSendQuery(con, \"SELECT x FROM t\")\nr <- dbFetch(res, n = 2)\ndbClearResult(res)\ndbDisconnect(con)\ncat(r$x, \"\\n\")",
        "1 2",
        "همیشه از پرس‌وجوهای پارامتری استفاده کن، اتصال‌ها را با on.exit یا pool ببند و اطلاعات محرمانه را در متغیر محیطی یا مدیر رمز نگه دار، نه در کد.");

    add(1565, "dbExecute()", "dbExecute() یکی از درس‌های دورهٔ R است. R از طریق DBI و بسته‌های راننده به پایگاه‌داده‌های رابطه‌ای متصل می‌شود و داده را با SQL می‌خواند، می‌نویسد و در تراکنش قرار می‌دهد.",
        ["dbExecute(): DBI رابط مشترک است و RSQLite، RPostgres، RMySQL، RMariaDB و odbc رانندگان پایگاه‌داده‌های مختلف هستند.","در dbExecute() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","dbConnect/dbDisconnect اتصال را مدیریت می‌کنند، dbGetQuery/dbSendQuery/dbFetch نتیجه را می‌آورند و dbBegin/dbCommit/dbRollback تراکنش را کنترل می‌کنند."],
        "# dbExecute()\nlibrary(DBI)\ncon <- dbConnect(RSQLite::SQLite(), \":memory:\")\ndbWriteTable(con, \"t\", data.frame(x = 1:2))\nn <- dbExecute(con, \"UPDATE t SET x = x + 1\")\ndbDisconnect(con)\ncat(n, \"\\n\")",
        "2",
        "همیشه از پرس‌وجوهای پارامتری استفاده کن، اتصال‌ها را با on.exit یا pool ببند و اطلاعات محرمانه را در متغیر محیطی یا مدیر رمز نگه دار، نه در کد.");

    add(1566, "dbAppendTable()", "dbAppendTable() یکی از درس‌های دورهٔ R است. R از طریق DBI و بسته‌های راننده به پایگاه‌داده‌های رابطه‌ای متصل می‌شود و داده را با SQL می‌خواند، می‌نویسد و در تراکنش قرار می‌دهد.",
        ["dbAppendTable(): DBI رابط مشترک است و RSQLite، RPostgres، RMySQL، RMariaDB و odbc رانندگان پایگاه‌داده‌های مختلف هستند.","در dbAppendTable() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","dbConnect/dbDisconnect اتصال را مدیریت می‌کنند، dbGetQuery/dbSendQuery/dbFetch نتیجه را می‌آورند و dbBegin/dbCommit/dbRollback تراکنش را کنترل می‌کنند."],
        "# dbAppendTable()\nlibrary(DBI)\ncon <- dbConnect(RSQLite::SQLite(), \":memory:\")\ndbWriteTable(con, \"t\", data.frame(x = 1:2))\nn <- dbAppendTable(con, \"t\", data.frame(x = 3))\ndbDisconnect(con)\ncat(n, \"\\n\")",
        "1",
        "همیشه از پرس‌وجوهای پارامتری استفاده کن، اتصال‌ها را با on.exit یا pool ببند و اطلاعات محرمانه را در متغیر محیطی یا مدیر رمز نگه دار، نه در کد.");

    add(1567, "dbRemoveTable()", "dbRemoveTable() یکی از درس‌های دورهٔ R است. R از طریق DBI و بسته‌های راننده به پایگاه‌داده‌های رابطه‌ای متصل می‌شود و داده را با SQL می‌خواند، می‌نویسد و در تراکنش قرار می‌دهد.",
        ["dbRemoveTable(): DBI رابط مشترک است و RSQLite، RPostgres، RMySQL، RMariaDB و odbc رانندگان پایگاه‌داده‌های مختلف هستند.","در dbRemoveTable() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","dbConnect/dbDisconnect اتصال را مدیریت می‌کنند، dbGetQuery/dbSendQuery/dbFetch نتیجه را می‌آورند و dbBegin/dbCommit/dbRollback تراکنش را کنترل می‌کنند."],
        "# dbRemoveTable()\nlibrary(DBI)\ncon <- dbConnect(RSQLite::SQLite(), \":memory:\")\ndbWriteTable(con, \"t\", data.frame(x = 1))\nok <- dbRemoveTable(con, \"t\")\ncat(ok, length(dbListTables(con)), \"\\n\")\ndbDisconnect(con)",
        "TRUE 0",
        "همیشه از پرس‌وجوهای پارامتری استفاده کن، اتصال‌ها را با on.exit یا pool ببند و اطلاعات محرمانه را در متغیر محیطی یا مدیر رمز نگه دار، نه در کد.");

    add(1568, "SQL Queries", "SQL Queries یکی از درس‌های دورهٔ R است. R از طریق DBI و بسته‌های راننده به پایگاه‌داده‌های رابطه‌ای متصل می‌شود و داده را با SQL می‌خواند، می‌نویسد و در تراکنش قرار می‌دهد.",
        ["SQL Queries: DBI رابط مشترک است و RSQLite، RPostgres، RMySQL، RMariaDB و odbc رانندگان پایگاه‌داده‌های مختلف هستند.","در SQL Queries با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","dbConnect/dbDisconnect اتصال را مدیریت می‌کنند، dbGetQuery/dbSendQuery/dbFetch نتیجه را می‌آورند و dbBegin/dbCommit/dbRollback تراکنش را کنترل می‌کنند."],
        "# SQL Queries\nlibrary(DBI)\ncon <- dbConnect(RSQLite::SQLite(), \":memory:\")\ndbWriteTable(con, \"t\", data.frame(id = 1:3, v = c(10, 20, 30)))\nr <- dbGetQuery(con, \"SELECT v FROM t WHERE id >= 2 ORDER BY id\")\ndbDisconnect(con)\ncat(r$v, \"\\n\")",
        "20 30",
        "همیشه از پرس‌وجوهای پارامتری استفاده کن، اتصال‌ها را با on.exit یا pool ببند و اطلاعات محرمانه را در متغیر محیطی یا مدیر رمز نگه دار، نه در کد.");

    add(1569, "Parameterized Queries", "Parameterized Queries یکی از درس‌های دورهٔ R است. R از طریق DBI و بسته‌های راننده به پایگاه‌داده‌های رابطه‌ای متصل می‌شود و داده را با SQL می‌خواند، می‌نویسد و در تراکنش قرار می‌دهد.",
        ["Parameterized Queries: DBI رابط مشترک است و RSQLite، RPostgres، RMySQL، RMariaDB و odbc رانندگان پایگاه‌داده‌های مختلف هستند.","در Parameterized Queries با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","dbConnect/dbDisconnect اتصال را مدیریت می‌کنند، dbGetQuery/dbSendQuery/dbFetch نتیجه را می‌آورند و dbBegin/dbCommit/dbRollback تراکنش را کنترل می‌کنند."],
        "# Parameterized Queries\nlibrary(DBI)\ncon <- dbConnect(RSQLite::SQLite(), \":memory:\")\ndbWriteTable(con, \"t\", data.frame(id = 1:3, v = c(\"a\", \"b\", \"c\")))\nr <- dbGetQuery(con, \"SELECT v FROM t WHERE id = ?\", params = list(2))\ndbDisconnect(con)\ncat(r$v, \"\\n\")",
        "b",
        "همیشه از پرس‌وجوهای پارامتری استفاده کن، اتصال‌ها را با on.exit یا pool ببند و اطلاعات محرمانه را در متغیر محیطی یا مدیر رمز نگه دار، نه در کد.");

    add(1570, "Prepared Statements", "Prepared Statements یکی از درس‌های دورهٔ R است. R از طریق DBI و بسته‌های راننده به پایگاه‌داده‌های رابطه‌ای متصل می‌شود و داده را با SQL می‌خواند، می‌نویسد و در تراکنش قرار می‌دهد.",
        ["Prepared Statements: DBI رابط مشترک است و RSQLite، RPostgres، RMySQL، RMariaDB و odbc رانندگان پایگاه‌داده‌های مختلف هستند.","در Prepared Statements با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","dbConnect/dbDisconnect اتصال را مدیریت می‌کنند، dbGetQuery/dbSendQuery/dbFetch نتیجه را می‌آورند و dbBegin/dbCommit/dbRollback تراکنش را کنترل می‌کنند."],
        "# Prepared Statements\nlibrary(DBI)\ncon <- dbConnect(RSQLite::SQLite(), \":memory:\")\ndbWriteTable(con, \"t\", data.frame(id = 1:3, v = c(\"a\", \"b\", \"c\")))\nr <- dbGetQuery(con, \"SELECT v FROM t WHERE id = ?\", params = list(2))\ndbDisconnect(con)\ncat(r$v, \"\\n\")",
        "b",
        "همیشه از پرس‌وجوهای پارامتری استفاده کن، اتصال‌ها را با on.exit یا pool ببند و اطلاعات محرمانه را در متغیر محیطی یا مدیر رمز نگه دار، نه در کد.");

    add(1571, "Database Transactions", "Database Transactions یکی از درس‌های دورهٔ R است. R از طریق DBI و بسته‌های راننده به پایگاه‌داده‌های رابطه‌ای متصل می‌شود و داده را با SQL می‌خواند، می‌نویسد و در تراکنش قرار می‌دهد.",
        ["Database Transactions: DBI رابط مشترک است و RSQLite، RPostgres، RMySQL، RMariaDB و odbc رانندگان پایگاه‌داده‌های مختلف هستند.","در Database Transactions با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","dbConnect/dbDisconnect اتصال را مدیریت می‌کنند، dbGetQuery/dbSendQuery/dbFetch نتیجه را می‌آورند و dbBegin/dbCommit/dbRollback تراکنش را کنترل می‌کنند."],
        "# Database Transactions\nlibrary(DBI)\ncon <- dbConnect(RSQLite::SQLite(), \":memory:\")\ndbWriteTable(con, \"t\", data.frame(x = 1:2))\ndbBegin(con)\ndbExecute(con, \"INSERT INTO t VALUES (3)\")\ndbRollback(con)\ncat(dbGetQuery(con, \"SELECT COUNT(*) AS n FROM t\")$n, \"\\n\")\ndbDisconnect(con)",
        "2",
        "همیشه از پرس‌وجوهای پارامتری استفاده کن، اتصال‌ها را با on.exit یا pool ببند و اطلاعات محرمانه را در متغیر محیطی یا مدیر رمز نگه دار، نه در کد.");

    add(1572, "dbBegin()", "dbBegin() یکی از درس‌های دورهٔ R است. R از طریق DBI و بسته‌های راننده به پایگاه‌داده‌های رابطه‌ای متصل می‌شود و داده را با SQL می‌خواند، می‌نویسد و در تراکنش قرار می‌دهد.",
        ["dbBegin(): DBI رابط مشترک است و RSQLite، RPostgres، RMySQL، RMariaDB و odbc رانندگان پایگاه‌داده‌های مختلف هستند.","در dbBegin() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","dbConnect/dbDisconnect اتصال را مدیریت می‌کنند، dbGetQuery/dbSendQuery/dbFetch نتیجه را می‌آورند و dbBegin/dbCommit/dbRollback تراکنش را کنترل می‌کنند."],
        "# dbBegin()\nlibrary(DBI)\ncon <- dbConnect(RSQLite::SQLite(), \":memory:\")\ndbWriteTable(con, \"t\", data.frame(x = 1:2))\ndbBegin(con)\ndbExecute(con, \"INSERT INTO t VALUES (3)\")\ndbRollback(con)\ncat(dbGetQuery(con, \"SELECT COUNT(*) AS n FROM t\")$n, \"\\n\")\ndbDisconnect(con)",
        "2",
        "همیشه از پرس‌وجوهای پارامتری استفاده کن، اتصال‌ها را با on.exit یا pool ببند و اطلاعات محرمانه را در متغیر محیطی یا مدیر رمز نگه دار، نه در کد.");

    add(1573, "dbCommit()", "dbCommit() یکی از درس‌های دورهٔ R است. R از طریق DBI و بسته‌های راننده به پایگاه‌داده‌های رابطه‌ای متصل می‌شود و داده را با SQL می‌خواند، می‌نویسد و در تراکنش قرار می‌دهد.",
        ["dbCommit(): DBI رابط مشترک است و RSQLite، RPostgres، RMySQL، RMariaDB و odbc رانندگان پایگاه‌داده‌های مختلف هستند.","در dbCommit() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","dbConnect/dbDisconnect اتصال را مدیریت می‌کنند، dbGetQuery/dbSendQuery/dbFetch نتیجه را می‌آورند و dbBegin/dbCommit/dbRollback تراکنش را کنترل می‌کنند."],
        "# dbCommit()\nlibrary(DBI)\ncon <- dbConnect(RSQLite::SQLite(), \":memory:\")\ndbWriteTable(con, \"t\", data.frame(x = 1:2))\ndbBegin(con)\ndbExecute(con, \"INSERT INTO t VALUES (3)\")\ndbRollback(con)\ncat(dbGetQuery(con, \"SELECT COUNT(*) AS n FROM t\")$n, \"\\n\")\ndbDisconnect(con)",
        "2",
        "همیشه از پرس‌وجوهای پارامتری استفاده کن، اتصال‌ها را با on.exit یا pool ببند و اطلاعات محرمانه را در متغیر محیطی یا مدیر رمز نگه دار، نه در کد.");

    add(1574, "dbRollback()", "dbRollback() یکی از درس‌های دورهٔ R است. R از طریق DBI و بسته‌های راننده به پایگاه‌داده‌های رابطه‌ای متصل می‌شود و داده را با SQL می‌خواند، می‌نویسد و در تراکنش قرار می‌دهد.",
        ["dbRollback(): DBI رابط مشترک است و RSQLite، RPostgres، RMySQL، RMariaDB و odbc رانندگان پایگاه‌داده‌های مختلف هستند.","در dbRollback() با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","dbConnect/dbDisconnect اتصال را مدیریت می‌کنند، dbGetQuery/dbSendQuery/dbFetch نتیجه را می‌آورند و dbBegin/dbCommit/dbRollback تراکنش را کنترل می‌کنند."],
        "# dbRollback()\nlibrary(DBI)\ncon <- dbConnect(RSQLite::SQLite(), \":memory:\")\ndbWriteTable(con, \"t\", data.frame(x = 1:2))\ndbBegin(con)\ndbExecute(con, \"INSERT INTO t VALUES (3)\")\ndbRollback(con)\ncat(dbGetQuery(con, \"SELECT COUNT(*) AS n FROM t\")$n, \"\\n\")\ndbDisconnect(con)",
        "2",
        "همیشه از پرس‌وجوهای پارامتری استفاده کن، اتصال‌ها را با on.exit یا pool ببند و اطلاعات محرمانه را در متغیر محیطی یا مدیر رمز نگه دار، نه در کد.");

    add(1575, "Database Connection Pools", "Database Connection Pools یکی از درس‌های دورهٔ R است. R از طریق DBI و بسته‌های راننده به پایگاه‌داده‌های رابطه‌ای متصل می‌شود و داده را با SQL می‌خواند، می‌نویسد و در تراکنش قرار می‌دهد.",
        ["Database Connection Pools: DBI رابط مشترک است و RSQLite، RPostgres، RMySQL، RMariaDB و odbc رانندگان پایگاه‌داده‌های مختلف هستند.","در Database Connection Pools با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","dbConnect/dbDisconnect اتصال را مدیریت می‌کنند، dbGetQuery/dbSendQuery/dbFetch نتیجه را می‌آورند و dbBegin/dbCommit/dbRollback تراکنش را کنترل می‌کنند."],
        "# Database Connection Pools\n# install.packages(\"pool\")\nlibrary(pool)\npool <- dbPool(RSQLite::SQLite(), dbname = \":memory:\")\ncon <- poolCheckout(pool)\ncat(DBI::dbIsValid(con), \"\\n\")\npoolReturn(con)\npoolClose(pool)",
        "TRUE",
        "همیشه از پرس‌وجوهای پارامتری استفاده کن، اتصال‌ها را با on.exit یا pool ببند و اطلاعات محرمانه را در متغیر محیطی یا مدیر رمز نگه دار، نه در کد.");

    add(1576, "pool Package", "pool Package یکی از درس‌های دورهٔ R است. R از طریق DBI و بسته‌های راننده به پایگاه‌داده‌های رابطه‌ای متصل می‌شود و داده را با SQL می‌خواند، می‌نویسد و در تراکنش قرار می‌دهد.",
        ["pool Package: DBI رابط مشترک است و RSQLite، RPostgres، RMySQL، RMariaDB و odbc رانندگان پایگاه‌داده‌های مختلف هستند.","در pool Package با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","dbConnect/dbDisconnect اتصال را مدیریت می‌کنند، dbGetQuery/dbSendQuery/dbFetch نتیجه را می‌آورند و dbBegin/dbCommit/dbRollback تراکنش را کنترل می‌کنند."],
        "# pool Package\n# install.packages(\"pool\")\nlibrary(pool)\npool <- dbPool(RSQLite::SQLite(), dbname = \":memory:\")\ncon <- poolCheckout(pool)\ncat(DBI::dbIsValid(con), \"\\n\")\npoolReturn(con)\npoolClose(pool)",
        "TRUE",
        "همیشه از پرس‌وجوهای پارامتری استفاده کن، اتصال‌ها را با on.exit یا pool ببند و اطلاعات محرمانه را در متغیر محیطی یا مدیر رمز نگه دار، نه در کد.");

    add(1577, "Database Security", "Database Security یکی از درس‌های دورهٔ R است. R از طریق DBI و بسته‌های راننده به پایگاه‌داده‌های رابطه‌ای متصل می‌شود و داده را با SQL می‌خواند، می‌نویسد و در تراکنش قرار می‌دهد.",
        ["Database Security: DBI رابط مشترک است و RSQLite، RPostgres، RMySQL، RMariaDB و odbc رانندگان پایگاه‌داده‌های مختلف هستند.","در Database Security با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","dbConnect/dbDisconnect اتصال را مدیریت می‌کنند، dbGetQuery/dbSendQuery/dbFetch نتیجه را می‌آورند و dbBegin/dbCommit/dbRollback تراکنش را کنترل می‌کنند."],
        "# Database Security\nlibrary(DBI)\ncon <- dbConnect(RSQLite::SQLite(), \":memory:\")\ndbWriteTable(con, \"t\", data.frame(id = 1:2))\nid <- 2\nr <- dbGetQuery(con, \"SELECT * FROM t WHERE id = ?\", params = list(id))\ndbDisconnect(con)\ncat(nrow(r), \"\\n\")",
        "1",
        "همیشه از پرس‌وجوهای پارامتری استفاده کن، اتصال‌ها را با on.exit یا pool ببند و اطلاعات محرمانه را در متغیر محیطی یا مدیر رمز نگه دار، نه در کد.");

    add(1578, "Database Error Handling", "Database Error Handling یکی از درس‌های دورهٔ R است. R از طریق DBI و بسته‌های راننده به پایگاه‌داده‌های رابطه‌ای متصل می‌شود و داده را با SQL می‌خواند، می‌نویسد و در تراکنش قرار می‌دهد.",
        ["Database Error Handling: DBI رابط مشترک است و RSQLite، RPostgres، RMySQL، RMariaDB و odbc رانندگان پایگاه‌داده‌های مختلف هستند.","در Database Error Handling با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","dbConnect/dbDisconnect اتصال را مدیریت می‌کنند، dbGetQuery/dbSendQuery/dbFetch نتیجه را می‌آورند و dbBegin/dbCommit/dbRollback تراکنش را کنترل می‌کنند."],
        "# Database Error Handling\nlibrary(DBI)\ncon <- dbConnect(RSQLite::SQLite(), \":memory:\")\nmsg <- tryCatch(dbGetQuery(con, \"SELECT * FROM missing\"), error = function(e) \"query failed\")\ndbDisconnect(con)\ncat(msg, \"\\n\")",
        "query failed",
        "همیشه از پرس‌وجوهای پارامتری استفاده کن، اتصال‌ها را با on.exit یا pool ببند و اطلاعات محرمانه را در متغیر محیطی یا مدیر رمز نگه دار، نه در کد.");

    add(1579, "Database Performance", "Database Performance یکی از درس‌های دورهٔ R است. R از طریق DBI و بسته‌های راننده به پایگاه‌داده‌های رابطه‌ای متصل می‌شود و داده را با SQL می‌خواند، می‌نویسد و در تراکنش قرار می‌دهد.",
        ["Database Performance: DBI رابط مشترک است و RSQLite، RPostgres، RMySQL، RMariaDB و odbc رانندگان پایگاه‌داده‌های مختلف هستند.","در Database Performance با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","dbConnect/dbDisconnect اتصال را مدیریت می‌کنند، dbGetQuery/dbSendQuery/dbFetch نتیجه را می‌آورند و dbBegin/dbCommit/dbRollback تراکنش را کنترل می‌کنند."],
        "# Database Performance\nlibrary(DBI)\ncon <- dbConnect(RSQLite::SQLite(), \":memory:\")\ndbWriteTable(con, \"t\", data.frame(id = 1:3, v = 1:3))\ndbExecute(con, \"CREATE INDEX idx_t_id ON t(id)\")\nr <- dbGetQuery(con, \"SELECT v FROM t WHERE id = 3\")\ndbDisconnect(con)\ncat(r$v, \"\\n\")",
        "3",
        "همیشه از پرس‌وجوهای پارامتری استفاده کن، اتصال‌ها را با on.exit یا pool ببند و اطلاعات محرمانه را در متغیر محیطی یا مدیر رمز نگه دار، نه در کد.");

    add(1580, "Database Best Practices", "Database Best Practices یکی از درس‌های دورهٔ R است. R از طریق DBI و بسته‌های راننده به پایگاه‌داده‌های رابطه‌ای متصل می‌شود و داده را با SQL می‌خواند، می‌نویسد و در تراکنش قرار می‌دهد.",
        ["Database Best Practices: DBI رابط مشترک است و RSQLite، RPostgres، RMySQL، RMariaDB و odbc رانندگان پایگاه‌داده‌های مختلف هستند.","در Database Best Practices با مثال کوتاه R و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","dbConnect/dbDisconnect اتصال را مدیریت می‌کنند، dbGetQuery/dbSendQuery/dbFetch نتیجه را می‌آورند و dbBegin/dbCommit/dbRollback تراکنش را کنترل می‌کنند."],
        "# Database Best Practices\ncat(\"parameterize queries, close connections, index joins and avoid SELECT * in production\\n\")",
        "parameterize queries, close connections, index joins and avoid SELECT * in production",
        "همیشه از پرس‌وجوهای پارامتری استفاده کن، اتصال‌ها را با on.exit یا pool ببند و اطلاعات محرمانه را در متغیر محیطی یا مدیر رمز نگه دار، نه در کد.");

})();
