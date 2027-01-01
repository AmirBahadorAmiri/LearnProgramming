(function () {
    const add = sqlGroup("70. SQLite");

    add(1381,
        "Introduction to SQLite",
        "در این درس موضوع «Introduction to SQLite» را در بخش «SQLite، معماری، CLI، نوع‌ها، PRAGMA و FTS» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Introduction to SQLite: مفهوم اصلی و کاربرد آن را در «SQLite، معماری، CLI، نوع‌ها، PRAGMA و FTS» مشخص کنید.", "Introduction to SQLite: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT sqlite_version() AS sqlite_version;",
        "intro\nSQLite is an embedded, serverless SQL database",
        "در SQLite نوع‌ها انعطاف‌پذیرند؛ محدودیت‌ها و PRAGMAها را دقیق بشناسید و دادهٔ مهم را پشتیبان بگیرید.",
        "sql");

    add(1382,
        "SQLite Architecture",
        "در این درس موضوع «SQLite Architecture» را در بخش «SQLite، معماری، CLI، نوع‌ها، PRAGMA و FTS» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["SQLite Architecture: مفهوم اصلی و کاربرد آن را در «SQLite، معماری، CLI، نوع‌ها، PRAGMA و FTS» مشخص کنید.", "SQLite Architecture: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT 'single file + B-tree pages' AS architecture;",
        "architecture\nlibrary reads and writes database file directly",
        "در SQLite نوع‌ها انعطاف‌پذیرند؛ محدودیت‌ها و PRAGMAها را دقیق بشناسید و دادهٔ مهم را پشتیبان بگیرید.",
        "sql");

    add(1383,
        "SQLite Installation",
        "در این درس موضوع «SQLite Installation» را در بخش «SQLite، معماری، CLI، نوع‌ها، PRAGMA و FTS» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["SQLite Installation: مفهوم اصلی و کاربرد آن را در «SQLite، معماری، CLI، نوع‌ها، PRAGMA و FTS» مشخص کنید.", "SQLite Installation: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "sqlite3 --version",
        "3.45.1 2024-01-15 13:00:00",
        "در SQLite نوع‌ها انعطاف‌پذیرند؛ محدودیت‌ها و PRAGMAها را دقیق بشناسید و دادهٔ مهم را پشتیبان بگیرید.",
        "bash");

    add(1384,
        "SQLite Command-Line Shell",
        "در این درس موضوع «SQLite Command-Line Shell» را در بخش «SQLite، معماری، CLI، نوع‌ها، PRAGMA و FTS» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["SQLite Command-Line Shell: مفهوم اصلی و کاربرد آن را در «SQLite، معماری، CLI، نوع‌ها، PRAGMA و FTS» مشخص کنید.", "SQLite Command-Line Shell: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "sqlite3 shop.db\n.tables",
        "customers",
        "در SQLite نوع‌ها انعطاف‌پذیرند؛ محدودیت‌ها و PRAGMAها را دقیق بشناسید و دادهٔ مهم را پشتیبان بگیرید.",
        "bash");

    add(1385,
        "SQLite Database Files",
        "در این درس موضوع «SQLite Database Files» را در بخش «SQLite، معماری، CLI، نوع‌ها، PRAGMA و FTS» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["SQLite Database Files: مفهوم اصلی و کاربرد آن را در «SQLite، معماری، CLI، نوع‌ها، PRAGMA و FTS» مشخص کنید.", "SQLite Database Files: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "PRAGMA database_list;",
        "database_files\nsingle database file contains all objects",
        "در SQLite نوع‌ها انعطاف‌پذیرند؛ محدودیت‌ها و PRAGMAها را دقیق بشناسید و دادهٔ مهم را پشتیبان بگیرید.",
        "sql");

    add(1386,
        "SQLite Storage Classes",
        "در این درس موضوع «SQLite Storage Classes» را در بخش «SQLite، معماری، CLI، نوع‌ها، PRAGMA و FTS» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["SQLite Storage Classes: مفهوم اصلی و کاربرد آن را در «SQLite، معماری، CLI، نوع‌ها، PRAGMA و FTS» مشخص کنید.", "SQLite Storage Classes: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT typeof(42) AS int_type, typeof(3.14) AS real_type, typeof('SQL') AS text_type, typeof(x'01') AS blob_type, typeof(NULL) AS null_type;",
        "storage_classes\nINTEGER, REAL, TEXT, BLOB and NULL storage classes",
        "در SQLite نوع‌ها انعطاف‌پذیرند؛ محدودیت‌ها و PRAGMAها را دقیق بشناسید و دادهٔ مهم را پشتیبان بگیرید.",
        "sql");

    add(1387,
        "SQLite Type Affinity",
        "در این درس موضوع «SQLite Type Affinity» را در بخش «SQLite، معماری، CLI، نوع‌ها، PRAGMA و FTS» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["SQLite Type Affinity: مفهوم اصلی و کاربرد آن را در «SQLite، معماری، CLI، نوع‌ها، PRAGMA و FTS» مشخص کنید.", "SQLite Type Affinity: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TABLE items (id INTEGER, price NUMERIC, name TEXT);",
        "type_affinity\ntype names map to affinity; SQLite is flexible",
        "در SQLite نوع‌ها انعطاف‌پذیرند؛ محدودیت‌ها و PRAGMAها را دقیق بشناسید و دادهٔ مهم را پشتیبان بگیرید.",
        "sql");

    add(1388,
        "SQLite ROWID",
        "در این درس موضوع «SQLite ROWID» را در بخش «SQLite، معماری، CLI، نوع‌ها، PRAGMA و FTS» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["SQLite ROWID: مفهوم اصلی و کاربرد آن را در «SQLite، معماری، CLI، نوع‌ها، PRAGMA و FTS» مشخص کنید.", "SQLite ROWID: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT rowid, id FROM customers;",
        "rowid\nrowid is hidden internal row identifier",
        "در SQLite نوع‌ها انعطاف‌پذیرند؛ محدودیت‌ها و PRAGMAها را دقیق بشناسید و دادهٔ مهم را پشتیبان بگیرید.",
        "sql");

    add(1389,
        "INTEGER PRIMARY KEY",
        "در این درس موضوع «INTEGER PRIMARY KEY» را در بخش «SQLite، معماری، CLI، نوع‌ها، PRAGMA و FTS» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["INTEGER PRIMARY KEY: مفهوم اصلی و کاربرد آن را در «SQLite، معماری، CLI، نوع‌ها، PRAGMA و FTS» مشخص کنید.", "INTEGER PRIMARY KEY: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT);",
        "integer_primary_key\nINTEGER PRIMARY KEY aliases rowid",
        "در SQLite نوع‌ها انعطاف‌پذیرند؛ محدودیت‌ها و PRAGMAها را دقیق بشناسید و دادهٔ مهم را پشتیبان بگیرید.",
        "sql");

    add(1390,
        "AUTOINCREMENT",
        "در این درس موضوع «AUTOINCREMENT» را در بخش «SQLite، معماری، CLI، نوع‌ها، PRAGMA و FTS» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["AUTOINCREMENT: مفهوم اصلی و کاربرد آن را در «SQLite، معماری، CLI، نوع‌ها، PRAGMA و FTS» مشخص کنید.", "AUTOINCREMENT: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TABLE items (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT);",
        "autoincrement\nAUTOINCREMENT prevents reuse of deleted ids",
        "در SQLite نوع‌ها انعطاف‌پذیرند؛ محدودیت‌ها و PRAGMAها را دقیق بشناسید و دادهٔ مهم را پشتیبان بگیرید.",
        "sql");

    add(1391,
        "WITHOUT ROWID Tables",
        "در این درس موضوع «WITHOUT ROWID Tables» را در بخش «SQLite، معماری، CLI، نوع‌ها، PRAGMA و FTS» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["WITHOUT ROWID Tables: مفهوم اصلی و کاربرد آن را در «SQLite، معماری، CLI، نوع‌ها، PRAGMA و FTS» مشخص کنید.", "WITHOUT ROWID Tables: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TABLE logs (id INTEGER PRIMARY KEY, message TEXT) WITHOUT ROWID;",
        "without_rowid\ntable uses primary key as B-tree key; no rowid",
        "در SQLite نوع‌ها انعطاف‌پذیرند؛ محدودیت‌ها و PRAGMAها را دقیق بشناسید و دادهٔ مهم را پشتیبان بگیرید.",
        "sql");

    add(1392,
        "PRAGMA Statements",
        "در این درس موضوع «PRAGMA Statements» را در بخش «SQLite، معماری، CLI، نوع‌ها، PRAGMA و FTS» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["PRAGMA Statements: مفهوم اصلی و کاربرد آن را در «SQLite، معماری، CLI، نوع‌ها، PRAGMA و FTS» مشخص کنید.", "PRAGMA Statements: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "PRAGMA foreign_keys = ON;",
        "pragma\nPRAGMA configures SQLite behavior",
        "در SQLite نوع‌ها انعطاف‌پذیرند؛ محدودیت‌ها و PRAGMAها را دقیق بشناسید و دادهٔ مهم را پشتیبان بگیرید.",
        "sql");

    add(1393,
        "ATTACH DATABASE",
        "در این درس موضوع «ATTACH DATABASE» را در بخش «SQLite، معماری، CLI، نوع‌ها، PRAGMA و FTS» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["ATTACH DATABASE: مفهوم اصلی و کاربرد آن را در «SQLite، معماری، CLI، نوع‌ها، PRAGMA و FTS» مشخص کنید.", "ATTACH DATABASE: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "ATTACH DATABASE 'archive.db' AS archive;",
        "attach\nsecond database attached with alias",
        "در SQLite نوع‌ها انعطاف‌پذیرند؛ محدودیت‌ها و PRAGMAها را دقیق بشناسید و دادهٔ مهم را پشتیبان بگیرید.",
        "sql");

    add(1394,
        "DETACH DATABASE",
        "در این درس موضوع «DETACH DATABASE» را در بخش «SQLite، معماری، CLI، نوع‌ها، PRAGMA و FTS» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["DETACH DATABASE: مفهوم اصلی و کاربرد آن را در «SQLite، معماری، CLI، نوع‌ها، PRAGMA و FTS» مشخص کنید.", "DETACH DATABASE: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "DETACH DATABASE archive;",
        "detach\nattached database closed",
        "در SQLite نوع‌ها انعطاف‌پذیرند؛ محدودیت‌ها و PRAGMAها را دقیق بشناسید و دادهٔ مهم را پشتیبان بگیرید.",
        "sql");

    add(1395,
        "SQLite Transactions",
        "در این درس موضوع «SQLite Transactions» را در بخش «SQLite، معماری، CLI، نوع‌ها، PRAGMA و FTS» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["SQLite Transactions: مفهوم اصلی و کاربرد آن را در «SQLite، معماری، CLI، نوع‌ها، PRAGMA و FTS» مشخص کنید.", "SQLite Transactions: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "BEGIN; INSERT INTO notes (body) VALUES ('test'); COMMIT;",
        "transactions\nSQLite transactions support rollback and savepoints",
        "در SQLite نوع‌ها انعطاف‌پذیرند؛ محدودیت‌ها و PRAGMAها را دقیق بشناسید و دادهٔ مهم را پشتیبان بگیرید.",
        "sql");

    add(1396,
        "SQLite UPSERT",
        "در این درس موضوع «SQLite UPSERT» را در بخش «SQLite، معماری، CLI، نوع‌ها، PRAGMA و FTS» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["SQLite UPSERT: مفهوم اصلی و کاربرد آن را در «SQLite، معماری، CLI، نوع‌ها، PRAGMA و FTS» مشخص کنید.", "SQLite UPSERT: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "INSERT INTO products (id, price) VALUES (1, 20) ON CONFLICT (id) DO UPDATE SET price = excluded.price;",
        "upsert\nSQLite supports ON CONFLICT upsert",
        "در SQLite نوع‌ها انعطاف‌پذیرند؛ محدودیت‌ها و PRAGMAها را دقیق بشناسید و دادهٔ مهم را پشتیبان بگیرید.",
        "sql");

    add(1397,
        "SQLite JSON Functions",
        "در این درس موضوع «SQLite JSON Functions» را در بخش «SQLite، معماری، CLI، نوع‌ها، PRAGMA و FTS» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["SQLite JSON Functions: مفهوم اصلی و کاربرد آن را در «SQLite، معماری، CLI، نوع‌ها، PRAGMA و FTS» مشخص کنید.", "SQLite JSON Functions: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT json_extract('{\"name\": \"Sara\"}', '$.name') AS name;",
        "json_functions\nname\nSara",
        "در SQLite نوع‌ها انعطاف‌پذیرند؛ محدودیت‌ها و PRAGMAها را دقیق بشناسید و دادهٔ مهم را پشتیبان بگیرید.",
        "sql");

    add(1398,
        "SQLite Full-Text Search (FTS)",
        "در این درس موضوع «SQLite Full-Text Search (FTS)» را در بخش «SQLite، معماری، CLI، نوع‌ها، PRAGMA و FTS» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["SQLite Full-Text Search (FTS): مفهوم اصلی و کاربرد آن را در «SQLite، معماری، CLI، نوع‌ها، PRAGMA و FTS» مشخص کنید.", "SQLite Full-Text Search (FTS): نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE VIRTUAL TABLE product_fts USING fts5(name, description);",
        "fts\nFTS5 virtual table provides full-text search",
        "در SQLite نوع‌ها انعطاف‌پذیرند؛ محدودیت‌ها و PRAGMAها را دقیق بشناسید و دادهٔ مهم را پشتیبان بگیرید.",
        "sql");

    add(1399,
        "SQLite Virtual Tables and R-Tree",
        "در این درس موضوع «SQLite Virtual Tables and R-Tree» را در بخش «SQLite، معماری، CLI، نوع‌ها، PRAGMA و FTS» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["SQLite Virtual Tables and R-Tree: مفهوم اصلی و کاربرد آن را در «SQLite، معماری، CLI، نوع‌ها، PRAGMA و FTS» مشخص کنید.", "SQLite Virtual Tables and R-Tree: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE VIRTUAL TABLE places_rtree USING rtree(id, minx, maxx, miny, maxy);",
        "virtual_rtree\nR-Tree virtual table indexes bounding boxes",
        "در SQLite نوع‌ها انعطاف‌پذیرند؛ محدودیت‌ها و PRAGMAها را دقیق بشناسید و دادهٔ مهم را پشتیبان بگیرید.",
        "sql");

    add(1400,
        "EXPLAIN QUERY PLAN and VACUUM",
        "در این درس موضوع «EXPLAIN QUERY PLAN and VACUUM» را در بخش «SQLite، معماری، CLI، نوع‌ها، PRAGMA و FTS» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["EXPLAIN QUERY PLAN and VACUUM: مفهوم اصلی و کاربرد آن را در «SQLite، معماری، CLI، نوع‌ها، PRAGMA و FTS» مشخص کنید.", "EXPLAIN QUERY PLAN and VACUUM: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "EXPLAIN QUERY PLAN SELECT * FROM customers WHERE id = 1;\nVACUUM;",
        "explain_vacuum\nEXPLAIN QUERY PLAN shows scan/index choice; VACUUM compacts file",
        "در SQLite نوع‌ها انعطاف‌پذیرند؛ محدودیت‌ها و PRAGMAها را دقیق بشناسید و دادهٔ مهم را پشتیبان بگیرید.",
        "sql");

})();
