(function () {
    const add = sqlGroup("46. SQL Temporary Tables and Table Variables");

    add(901,
        "Introduction to Temporary Tables",
        "در این درس موضوع «Introduction to Temporary Tables» را در بخش «جدول‌های موقت، متغیرهای جدولی، Derived Table و VALUES» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Introduction to Temporary Tables: مفهوم اصلی و کاربرد آن را در «جدول‌های موقت، متغیرهای جدولی، Derived Table و VALUES» مشخص کنید.", "Introduction to Temporary Tables: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TEMPORARY TABLE temp_orders AS SELECT * FROM orders WHERE status = 'paid';",
        "intro\ntemporary table stores session-scoped data",
        "از جدول‌های موقت برای میانی‌سازی محدود استفاده کنید و دامنه و زمان حذف آن‌ها را بدانید.",
        "sql");

    add(902,
        "CREATE TEMPORARY TABLE",
        "در این درس موضوع «CREATE TEMPORARY TABLE» را در بخش «جدول‌های موقت، متغیرهای جدولی، Derived Table و VALUES» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["CREATE TEMPORARY TABLE: مفهوم اصلی و کاربرد آن را در «جدول‌های موقت، متغیرهای جدولی، Derived Table و VALUES» مشخص کنید.", "CREATE TEMPORARY TABLE: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TEMPORARY TABLE temp_orders (id INTEGER, amount NUMERIC);",
        "create_temp\ntemp table created for session",
        "از جدول‌های موقت برای میانی‌سازی محدود استفاده کنید و دامنه و زمان حذف آن‌ها را بدانید.",
        "sql");

    add(903,
        "Local Temporary Tables",
        "در این درس موضوع «Local Temporary Tables» را در بخش «جدول‌های موقت، متغیرهای جدولی، Derived Table و VALUES» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Local Temporary Tables: مفهوم اصلی و کاربرد آن را در «جدول‌های موقت، متغیرهای جدولی، Derived Table و VALUES» مشخص کنید.", "Local Temporary Tables: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TEMPORARY TABLE temp_orders (id INTEGER, amount NUMERIC);",
        "local\nlocal temp table visible only in current session",
        "از جدول‌های موقت برای میانی‌سازی محدود استفاده کنید و دامنه و زمان حذف آن‌ها را بدانید.",
        "sql");

    add(904,
        "Global Temporary Tables",
        "در این درس موضوع «Global Temporary Tables» را در بخش «جدول‌های موقت، متغیرهای جدولی، Derived Table و VALUES» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Global Temporary Tables: مفهوم اصلی و کاربرد آن را در «جدول‌های موقت، متغیرهای جدولی، Derived Table و VALUES» مشخص کنید.", "Global Temporary Tables: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE GLOBAL TEMPORARY TABLE temp_global (id INTEGER);",
        "global\nglobal temp table definition visible to all sessions",
        "از جدول‌های موقت برای میانی‌سازی محدود استفاده کنید و دامنه و زمان حذف آن‌ها را بدانید.",
        "sql");

    add(905,
        "Temporary Table Scope",
        "در این درس موضوع «Temporary Table Scope» را در بخش «جدول‌های موقت، متغیرهای جدولی، Derived Table و VALUES» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Temporary Table Scope: مفهوم اصلی و کاربرد آن را در «جدول‌های موقت، متغیرهای جدولی، Derived Table و VALUES» مشخص کنید.", "Temporary Table Scope: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TEMPORARY TABLE temp_orders AS SELECT * FROM orders; SELECT COUNT(*) FROM temp_orders;",
        "scope\ntable exists until session or transaction ends",
        "از جدول‌های موقت برای میانی‌سازی محدود استفاده کنید و دامنه و زمان حذف آن‌ها را بدانید.",
        "sql");

    add(906,
        "Temporary Table Lifetime",
        "در این درس موضوع «Temporary Table Lifetime» را در بخش «جدول‌های موقت، متغیرهای جدولی، Derived Table و VALUES» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Temporary Table Lifetime: مفهوم اصلی و کاربرد آن را در «جدول‌های موقت، متغیرهای جدولی، Derived Table و VALUES» مشخص کنید.", "Temporary Table Lifetime: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TEMPORARY TABLE temp_orders ON COMMIT DROP AS SELECT * FROM orders;",
        "lifetime\nON COMMIT DROP removes table at transaction end",
        "از جدول‌های موقت برای میانی‌سازی محدود استفاده کنید و دامنه و زمان حذف آن‌ها را بدانید.",
        "sql");

    add(907,
        "Temporary Table Indexes",
        "در این درس موضوع «Temporary Table Indexes» را در بخش «جدول‌های موقت، متغیرهای جدولی، Derived Table و VALUES» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Temporary Table Indexes: مفهوم اصلی و کاربرد آن را در «جدول‌های موقت، متغیرهای جدولی، Derived Table و VALUES» مشخص کنید.", "Temporary Table Indexes: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TEMPORARY TABLE temp_orders (id INTEGER PRIMARY KEY, amount NUMERIC);",
        "indexes\ntemp table can have indexes and keys",
        "از جدول‌های موقت برای میانی‌سازی محدود استفاده کنید و دامنه و زمان حذف آن‌ها را بدانید.",
        "sql");

    add(908,
        "Temporary Table Constraints",
        "در این درس موضوع «Temporary Table Constraints» را در بخش «جدول‌های موقت، متغیرهای جدولی، Derived Table و VALUES» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Temporary Table Constraints: مفهوم اصلی و کاربرد آن را در «جدول‌های موقت، متغیرهای جدولی، Derived Table و VALUES» مشخص کنید.", "Temporary Table Constraints: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TEMPORARY TABLE temp_orders (id INTEGER PRIMARY KEY, amount NUMERIC CHECK (amount >= 0));",
        "constraints\ntemp table can enforce constraints",
        "از جدول‌های موقت برای میانی‌سازی محدود استفاده کنید و دامنه و زمان حذف آن‌ها را بدانید.",
        "sql");

    add(909,
        "Temporary Table Transactions",
        "در این درس موضوع «Temporary Table Transactions» را در بخش «جدول‌های موقت، متغیرهای جدولی، Derived Table و VALUES» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Temporary Table Transactions: مفهوم اصلی و کاربرد آن را در «جدول‌های موقت، متغیرهای جدولی، Derived Table و VALUES» مشخص کنید.", "Temporary Table Transactions: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "BEGIN; CREATE TEMPORARY TABLE temp_orders AS SELECT * FROM orders; ROLLBACK;",
        "transactions\ntemp table creation rolled back with transaction",
        "از جدول‌های موقت برای میانی‌سازی محدود استفاده کنید و دامنه و زمان حذف آن‌ها را بدانید.",
        "sql");

    add(910,
        "Temporary Table Cleanup",
        "در این درس موضوع «Temporary Table Cleanup» را در بخش «جدول‌های موقت، متغیرهای جدولی، Derived Table و VALUES» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Temporary Table Cleanup: مفهوم اصلی و کاربرد آن را در «جدول‌های موقت، متغیرهای جدولی، Derived Table و VALUES» مشخص کنید.", "Temporary Table Cleanup: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "DROP TABLE IF EXISTS temp_orders;",
        "cleanup\nexplicitly remove temp table when done",
        "از جدول‌های موقت برای میانی‌سازی محدود استفاده کنید و دامنه و زمان حذف آن‌ها را بدانید.",
        "sql");

    add(911,
        "Table Variables",
        "در این درس موضوع «Table Variables» را در بخش «جدول‌های موقت، متغیرهای جدولی، Derived Table و VALUES» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Table Variables: مفهوم اصلی و کاربرد آن را در «جدول‌های موقت، متغیرهای جدولی، Derived Table و VALUES» مشخص کنید.", "Table Variables: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "DECLARE @orders TABLE (id INTEGER, amount NUMERIC); INSERT INTO @orders SELECT id, amount FROM orders;",
        "table_variables\nT-SQL table variable lasts for batch",
        "از جدول‌های موقت برای میانی‌سازی محدود استفاده کنید و دامنه و زمان حذف آن‌ها را بدانید.",
        "sql");

    add(912,
        "Table-Valued Parameters",
        "در این درس موضوع «Table-Valued Parameters» را در بخش «جدول‌های موقت، متغیرهای جدولی، Derived Table و VALUES» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Table-Valued Parameters: مفهوم اصلی و کاربرد آن را در «جدول‌های موقت، متغیرهای جدولی، Derived Table و VALUES» مشخص کنید.", "Table-Valued Parameters: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TYPE order_list AS TABLE (id INTEGER, amount NUMERIC);\nGO\nCREATE PROCEDURE add_orders @items order_list READONLY AS\nINSERT INTO orders (id, amount) SELECT id, amount FROM @items;",
        "tvp\ntable-valued parameter passes rows to procedure",
        "از جدول‌های موقت برای میانی‌سازی محدود استفاده کنید و دامنه و زمان حذف آن‌ها را بدانید.",
        "sql");

    add(913,
        "Common Table Expressions vs Temporary Tables",
        "در این درس موضوع «Common Table Expressions vs Temporary Tables» را در بخش «جدول‌های موقت، متغیرهای جدولی، Derived Table و VALUES» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Common Table Expressions vs Temporary Tables: مفهوم اصلی و کاربرد آن را در «جدول‌های موقت، متغیرهای جدولی، Derived Table و VALUES» مشخص کنید.", "Common Table Expressions vs Temporary Tables: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "WITH paid AS (SELECT * FROM orders WHERE status = 'paid') SELECT * FROM paid;",
        "cte_vs_temp\nCTE lasts one statement; temp table persists for session",
        "از جدول‌های موقت برای میانی‌سازی محدود استفاده کنید و دامنه و زمان حذف آن‌ها را بدانید.",
        "sql");

    add(914,
        "Temporary Tables vs Table Variables",
        "در این درس موضوع «Temporary Tables vs Table Variables» را در بخش «جدول‌های موقت، متغیرهای جدولی، Derived Table و VALUES» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Temporary Tables vs Table Variables: مفهوم اصلی و کاربرد آن را در «جدول‌های موقت، متغیرهای جدولی، Derived Table و VALUES» مشخص کنید.", "Temporary Tables vs Table Variables: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "DECLARE @t TABLE (id INTEGER); INSERT INTO @t VALUES (1); SELECT * FROM @t;",
        "temp_vs_var\ntable variable has narrower scope and no statistics",
        "از جدول‌های موقت برای میانی‌سازی محدود استفاده کنید و دامنه و زمان حذف آن‌ها را بدانید.",
        "sql");

    add(915,
        "Work Tables",
        "در این درس موضوع «Work Tables» را در بخش «جدول‌های موقت، متغیرهای جدولی، Derived Table و VALUES» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Work Tables: مفهوم اصلی و کاربرد آن را در «جدول‌های موقت، متغیرهای جدولی، Derived Table و VALUES» مشخص کنید.", "Work Tables: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TEMPORARY TABLE work_orders AS SELECT id, amount FROM orders WHERE amount > 100;",
        "work_tables\nwork table holds intermediate ETL data",
        "از جدول‌های موقت برای میانی‌سازی محدود استفاده کنید و دامنه و زمان حذف آن‌ها را بدانید.",
        "sql");

    add(916,
        "Derived Tables",
        "در این درس موضوع «Derived Tables» را در بخش «جدول‌های موقت، متغیرهای جدولی، Derived Table و VALUES» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Derived Tables: مفهوم اصلی و کاربرد آن را در «جدول‌های موقت، متغیرهای جدولی، Derived Table و VALUES» مشخص کنید.", "Derived Tables: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT t.customer_id, t.total FROM (SELECT customer_id, SUM(amount) AS total FROM orders GROUP BY customer_id) AS t;",
        "derived_tables\nderived table exists only inside the query",
        "از جدول‌های موقت برای میانی‌سازی محدود استفاده کنید و دامنه و زمان حذف آن‌ها را بدانید.",
        "sql");

    add(917,
        "VALUES Table Constructors",
        "در این درس موضوع «VALUES Table Constructors» را در بخش «جدول‌های موقت، متغیرهای جدولی، Derived Table و VALUES» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["VALUES Table Constructors: مفهوم اصلی و کاربرد آن را در «جدول‌های موقت، متغیرهای جدولی، Derived Table و VALUES» مشخص کنید.", "VALUES Table Constructors: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT * FROM (VALUES (1, 'new'), (2, 'paid')) AS statuses(id, status);",
        "values_constructor\nVALUES builds an inline table",
        "از جدول‌های موقت برای میانی‌سازی محدود استفاده کنید و دامنه و زمان حذف آن‌ها را بدانید.",
        "sql");

    add(918,
        "UNNEST Operations",
        "در این درس موضوع «UNNEST Operations» را در بخش «جدول‌های موقت، متغیرهای جدولی، Derived Table و VALUES» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["UNNEST Operations: مفهوم اصلی و کاربرد آن را در «جدول‌های موقت، متغیرهای جدولی، Derived Table و VALUES» مشخص کنید.", "UNNEST Operations: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT * FROM UNNEST(ARRAY['sql', 'data']) AS tags(tag);",
        "unnest\nUNNEST expands an array into rows",
        "از جدول‌های موقت برای میانی‌سازی محدود استفاده کنید و دامنه و زمان حذف آن‌ها را بدانید.",
        "sql");

    add(919,
        "Temporary Data Storage",
        "در این درس موضوع «Temporary Data Storage» را در بخش «جدول‌های موقت، متغیرهای جدولی، Derived Table و VALUES» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Temporary Data Storage: مفهوم اصلی و کاربرد آن را در «جدول‌های موقت، متغیرهای جدولی، Derived Table و VALUES» مشخص کنید.", "Temporary Data Storage: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TEMPORARY TABLE staging_orders AS SELECT * FROM orders WHERE order_date >= DATE '2026-01-01';",
        "temporary_storage\nstaging table holds imported data before validation",
        "از جدول‌های موقت برای میانی‌سازی محدود استفاده کنید و دامنه و زمان حذف آن‌ها را بدانید.",
        "sql");

    add(920,
        "Temporary Table Performance",
        "در این درس موضوع «Temporary Table Performance» را در بخش «جدول‌های موقت، متغیرهای جدولی، Derived Table و VALUES» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Temporary Table Performance: مفهوم اصلی و کاربرد آن را در «جدول‌های موقت، متغیرهای جدولی، Derived Table و VALUES» مشخص کنید.", "Temporary Table Performance: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "ANALYZE temp_orders;",
        "performance\nanalyze temp tables used in large queries",
        "از جدول‌های موقت برای میانی‌سازی محدود استفاده کنید و دامنه و زمان حذف آن‌ها را بدانید.",
        "sql");

})();
