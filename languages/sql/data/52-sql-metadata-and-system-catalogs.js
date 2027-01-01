(function () {
    const add = sqlGroup("52. SQL Metadata and System Catalogs");

    add(1021,
        "Introduction to Database Metadata",
        "در این درس موضوع «Introduction to Database Metadata» را در بخش «فراداده، کاتالوگ‌های سیستمی و INFORMATION_SCHEMA» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Introduction to Database Metadata: مفهوم اصلی و کاربرد آن را در «فراداده، کاتالوگ‌های سیستمی و INFORMATION_SCHEMA» مشخص کنید.", "Introduction to Database Metadata: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT table_name, table_type FROM information_schema.tables WHERE table_schema = 'public';",
        "intro\nmetadata describes database objects",
        "فراداده و کاتالوگ‌ها را برای مستندسازی، بررسی وابستگی و خودکارسازی مدیریت به‌کار ببرید.",
        "sql");

    add(1022,
        "System Catalogs",
        "در این درس موضوع «System Catalogs» را در بخش «فراداده، کاتالوگ‌های سیستمی و INFORMATION_SCHEMA» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["System Catalogs: مفهوم اصلی و کاربرد آن را در «فراداده، کاتالوگ‌های سیستمی و INFORMATION_SCHEMA» مشخص کنید.", "System Catalogs: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT catalog_name FROM information_schema.schemata WHERE schema_name = 'public';",
        "catalog_name\nshop_db",
        "فراداده و کاتالوگ‌ها را برای مستندسازی، بررسی وابستگی و خودکارسازی مدیریت به‌کار ببرید.",
        "sql");

    add(1023,
        "INFORMATION_SCHEMA",
        "در این درس موضوع «INFORMATION_SCHEMA» را در بخش «فراداده، کاتالوگ‌های سیستمی و INFORMATION_SCHEMA» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["INFORMATION_SCHEMA: مفهوم اصلی و کاربرد آن را در «فراداده، کاتالوگ‌های سیستمی و INFORMATION_SCHEMA» مشخص کنید.", "INFORMATION_SCHEMA: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT table_schema, table_name FROM information_schema.tables WHERE table_type = 'BASE TABLE';",
        "information_schema\nstandard metadata views",
        "فراداده و کاتالوگ‌ها را برای مستندسازی، بررسی وابستگی و خودکارسازی مدیریت به‌کار ببرید.",
        "sql");

    add(1024,
        "Database Catalogs",
        "در این درس موضوع «Database Catalogs» را در بخش «فراداده، کاتالوگ‌های سیستمی و INFORMATION_SCHEMA» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Database Catalogs: مفهوم اصلی و کاربرد آن را در «فراداده، کاتالوگ‌های سیستمی و INFORMATION_SCHEMA» مشخص کنید.", "Database Catalogs: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT current_database() AS database_name, current_catalog AS catalog_name;",
        "database_catalogs\ndatabase_name | catalog_name\nshop_db | shop_db",
        "فراداده و کاتالوگ‌ها را برای مستندسازی، بررسی وابستگی و خودکارسازی مدیریت به‌کار ببرید.",
        "sql");

    add(1025,
        "Schema Metadata",
        "در این درس موضوع «Schema Metadata» را در بخش «فراداده، کاتالوگ‌های سیستمی و INFORMATION_SCHEMA» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Schema Metadata: مفهوم اصلی و کاربرد آن را در «فراداده، کاتالوگ‌های سیستمی و INFORMATION_SCHEMA» مشخص کنید.", "Schema Metadata: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT schema_name FROM information_schema.schemata;",
        "schema_metadata\nlists schemas",
        "فراداده و کاتالوگ‌ها را برای مستندسازی، بررسی وابستگی و خودکارسازی مدیریت به‌کار ببرید.",
        "sql");

    add(1026,
        "Table Metadata",
        "در این درس موضوع «Table Metadata» را در بخش «فراداده، کاتالوگ‌های سیستمی و INFORMATION_SCHEMA» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Table Metadata: مفهوم اصلی و کاربرد آن را در «فراداده، کاتالوگ‌های سیستمی و INFORMATION_SCHEMA» مشخص کنید.", "Table Metadata: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT table_name FROM information_schema.tables WHERE table_schema = 'sales';",
        "table_metadata\nlists tables in schema",
        "فراداده و کاتالوگ‌ها را برای مستندسازی، بررسی وابستگی و خودکارسازی مدیریت به‌کار ببرید.",
        "sql");

    add(1027,
        "Column Metadata",
        "در این درس موضوع «Column Metadata» را در بخش «فراداده، کاتالوگ‌های سیستمی و INFORMATION_SCHEMA» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Column Metadata: مفهوم اصلی و کاربرد آن را در «فراداده، کاتالوگ‌های سیستمی و INFORMATION_SCHEMA» مشخص کنید.", "Column Metadata: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT column_name, data_type, is_nullable FROM information_schema.columns WHERE table_name = 'orders';",
        "column_metadata\ncolumn names, types and nullability",
        "فراداده و کاتالوگ‌ها را برای مستندسازی، بررسی وابستگی و خودکارسازی مدیریت به‌کار ببرید.",
        "sql");

    add(1028,
        "Constraint Metadata",
        "در این درس موضوع «Constraint Metadata» را در بخش «فراداده، کاتالوگ‌های سیستمی و INFORMATION_SCHEMA» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Constraint Metadata: مفهوم اصلی و کاربرد آن را در «فراداده، کاتالوگ‌های سیستمی و INFORMATION_SCHEMA» مشخص کنید.", "Constraint Metadata: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT constraint_name, constraint_type FROM information_schema.table_constraints WHERE table_name = 'orders';",
        "constraint_metadata\nprimary, foreign, unique and check keys",
        "فراداده و کاتالوگ‌ها را برای مستندسازی، بررسی وابستگی و خودکارسازی مدیریت به‌کار ببرید.",
        "sql");

    add(1029,
        "Index Metadata",
        "در این درس موضوع «Index Metadata» را در بخش «فراداده، کاتالوگ‌های سیستمی و INFORMATION_SCHEMA» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Index Metadata: مفهوم اصلی و کاربرد آن را در «فراداده، کاتالوگ‌های سیستمی و INFORMATION_SCHEMA» مشخص کنید.", "Index Metadata: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT indexname, indexdef FROM pg_indexes WHERE tablename = 'orders';",
        "index_metadata\nindex definitions",
        "فراداده و کاتالوگ‌ها را برای مستندسازی، بررسی وابستگی و خودکارسازی مدیریت به‌کار ببرید.",
        "sql");

    add(1030,
        "View Metadata",
        "در این درس موضوع «View Metadata» را در بخش «فراداده، کاتالوگ‌های سیستمی و INFORMATION_SCHEMA» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["View Metadata: مفهوم اصلی و کاربرد آن را در «فراداده، کاتالوگ‌های سیستمی و INFORMATION_SCHEMA» مشخص کنید.", "View Metadata: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT table_name, view_definition FROM information_schema.views;",
        "view_metadata\nview definitions",
        "فراداده و کاتالوگ‌ها را برای مستندسازی، بررسی وابستگی و خودکارسازی مدیریت به‌کار ببرید.",
        "sql");

    add(1031,
        "Routine Metadata",
        "در این درس موضوع «Routine Metadata» را در بخش «فراداده، کاتالوگ‌های سیستمی و INFORMATION_SCHEMA» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Routine Metadata: مفهوم اصلی و کاربرد آن را در «فراداده، کاتالوگ‌های سیستمی و INFORMATION_SCHEMA» مشخص کنید.", "Routine Metadata: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT routine_name, routine_type FROM information_schema.routines;",
        "routine_metadata\nprocedures and functions",
        "فراداده و کاتالوگ‌ها را برای مستندسازی، بررسی وابستگی و خودکارسازی مدیریت به‌کار ببرید.",
        "sql");

    add(1032,
        "Trigger Metadata",
        "در این درس موضوع «Trigger Metadata» را در بخش «فراداده، کاتالوگ‌های سیستمی و INFORMATION_SCHEMA» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Trigger Metadata: مفهوم اصلی و کاربرد آن را در «فراداده، کاتالوگ‌های سیستمی و INFORMATION_SCHEMA» مشخص کنید.", "Trigger Metadata: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT trigger_name, event_manipulation FROM information_schema.triggers;",
        "trigger_metadata\ntrigger events",
        "فراداده و کاتالوگ‌ها را برای مستندسازی، بررسی وابستگی و خودکارسازی مدیریت به‌کار ببرید.",
        "sql");

    add(1033,
        "User Metadata",
        "در این درس موضوع «User Metadata» را در بخش «فراداده، کاتالوگ‌های سیستمی و INFORMATION_SCHEMA» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["User Metadata: مفهوم اصلی و کاربرد آن را در «فراداده، کاتالوگ‌های سیستمی و INFORMATION_SCHEMA» مشخص کنید.", "User Metadata: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT usename FROM pg_user;",
        "user_metadata\ndatabase users",
        "فراداده و کاتالوگ‌ها را برای مستندسازی، بررسی وابستگی و خودکارسازی مدیریت به‌کار ببرید.",
        "sql");

    add(1034,
        "Role Metadata",
        "در این درس موضوع «Role Metadata» را در بخش «فراداده، کاتالوگ‌های سیستمی و INFORMATION_SCHEMA» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Role Metadata: مفهوم اصلی و کاربرد آن را در «فراداده، کاتالوگ‌های سیستمی و INFORMATION_SCHEMA» مشخص کنید.", "Role Metadata: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT rolname, rolsuper FROM pg_roles;",
        "role_metadata\nroles and attributes",
        "فراداده و کاتالوگ‌ها را برای مستندسازی، بررسی وابستگی و خودکارسازی مدیریت به‌کار ببرید.",
        "sql");

    add(1035,
        "Database Object Dependencies",
        "در این درس موضوع «Database Object Dependencies» را در بخش «فراداده، کاتالوگ‌های سیستمی و INFORMATION_SCHEMA» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Database Object Dependencies: مفهوم اصلی و کاربرد آن را در «فراداده، کاتالوگ‌های سیستمی و INFORMATION_SCHEMA» مشخص کنید.", "Database Object Dependencies: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT dependent_ns.nspname AS schema, dependent_view.relname AS view_name FROM pg_depend d JOIN pg_rewrite r ON r.oid = d.objid JOIN pg_class dependent_view ON dependent_view.oid = r.ev_class JOIN pg_namespace dependent_ns ON dependent_ns.oid = dependent_view.relnamespace WHERE d.refobjid = 'orders'::regclass;",
        "dependencies\nviews that depend on a table",
        "فراداده و کاتالوگ‌ها را برای مستندسازی، بررسی وابستگی و خودکارسازی مدیریت به‌کار ببرید.",
        "sql");

    add(1036,
        "Querying INFORMATION_SCHEMA",
        "در این درس موضوع «Querying INFORMATION_SCHEMA» را در بخش «فراداده، کاتالوگ‌های سیستمی و INFORMATION_SCHEMA» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Querying INFORMATION_SCHEMA: مفهوم اصلی و کاربرد آن را در «فراداده، کاتالوگ‌های سیستمی و INFORMATION_SCHEMA» مشخص کنید.", "Querying INFORMATION_SCHEMA: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT table_name FROM information_schema.tables WHERE table_schema = 'public' AND table_type = 'BASE TABLE';",
        "querying_is\nstandard metadata query",
        "فراداده و کاتالوگ‌ها را برای مستندسازی، بررسی وابستگی و خودکارسازی مدیریت به‌کار ببرید.",
        "sql");

    add(1037,
        "Database System Views",
        "در این درس موضوع «Database System Views» را در بخش «فراداده، کاتالوگ‌های سیستمی و INFORMATION_SCHEMA» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Database System Views: مفهوم اصلی و کاربرد آن را در «فراداده، کاتالوگ‌های سیستمی و INFORMATION_SCHEMA» مشخص کنید.", "Database System Views: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT name FROM sys.views WHERE is_ms_shipped = 0;",
        "system_views\nSQL Server sys.views lists user views",
        "فراداده و کاتالوگ‌ها را برای مستندسازی، بررسی وابستگی و خودکارسازی مدیریت به‌کار ببرید.",
        "sql");

    add(1038,
        "System Tables",
        "در این درس موضوع «System Tables» را در بخش «فراداده، کاتالوگ‌های سیستمی و INFORMATION_SCHEMA» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["System Tables: مفهوم اصلی و کاربرد آن را در «فراداده، کاتالوگ‌های سیستمی و INFORMATION_SCHEMA» مشخص کنید.", "System Tables: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT name FROM sys.tables;",
        "system_tables\nSQL Server sys.tables",
        "فراداده و کاتالوگ‌ها را برای مستندسازی، بررسی وابستگی و خودکارسازی مدیریت به‌کار ببرید.",
        "sql");

    add(1039,
        "Database Statistics",
        "در این درس موضوع «Database Statistics» را در بخش «فراداده، کاتالوگ‌های سیستمی و INFORMATION_SCHEMA» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Database Statistics: مفهوم اصلی و کاربرد آن را در «فراداده، کاتالوگ‌های سیستمی و INFORMATION_SCHEMA» مشخص کنید.", "Database Statistics: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT relname, n_live_tup, last_analyze FROM pg_stat_user_tables;",
        "statistics\nrow counts and analyze times",
        "فراداده و کاتالوگ‌ها را برای مستندسازی، بررسی وابستگی و خودکارسازی مدیریت به‌کار ببرید.",
        "sql");

    add(1040,
        "Metadata Management",
        "در این درس موضوع «Metadata Management» را در بخش «فراداده، کاتالوگ‌های سیستمی و INFORMATION_SCHEMA» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Metadata Management: مفهوم اصلی و کاربرد آن را در «فراداده، کاتالوگ‌های سیستمی و INFORMATION_SCHEMA» مشخص کنید.", "Metadata Management: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "-- Use catalog queries to automate schema checks and drift detection.\nSELECT table_name FROM information_schema.tables ORDER BY table_name;",
        "management\nmetadata drives documentation and automation",
        "فراداده و کاتالوگ‌ها را برای مستندسازی، بررسی وابستگی و خودکارسازی مدیریت به‌کار ببرید.",
        "sql");

})();
