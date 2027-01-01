(function () {
    const add = sqlGroup("67. PostgreSQL");

    add(1321,
        "Introduction to PostgreSQL",
        "در این درس موضوع «Introduction to PostgreSQL» را در بخش «ویژگی‌های PostgreSQL، psql، انواع داده، ایندکس و PL/pgSQL» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Introduction to PostgreSQL: مفهوم اصلی و کاربرد آن را در «ویژگی‌های PostgreSQL، psql، انواع داده، ایندکس و PL/pgSQL» مشخص کنید.", "Introduction to PostgreSQL: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT version() AS postgres_version;",
        "intro\nPostgreSQL is an open-source object-relational database",
        "از ویژگی‌های PostgreSQL آگاهانه استفاده کنید و پرس‌وجوها را با EXPLAIN ANALYZE بررسی نمایید.",
        "sql");

    add(1322,
        "PostgreSQL Architecture",
        "در این درس موضوع «PostgreSQL Architecture» را در بخش «ویژگی‌های PostgreSQL، psql، انواع داده، ایندکس و PL/pgSQL» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["PostgreSQL Architecture: مفهوم اصلی و کاربرد آن را در «ویژگی‌های PostgreSQL، psql، انواع داده، ایندکس و PL/pgSQL» مشخص کنید.", "PostgreSQL Architecture: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT 'client -> postmaster -> backend -> shared buffers/files' AS architecture;",
        "architecture\nprocess-per-connection with shared memory",
        "از ویژگی‌های PostgreSQL آگاهانه استفاده کنید و پرس‌وجوها را با EXPLAIN ANALYZE بررسی نمایید.",
        "sql");

    add(1323,
        "PostgreSQL Installation",
        "در این درس موضوع «PostgreSQL Installation» را در بخش «ویژگی‌های PostgreSQL، psql، انواع داده، ایندکس و PL/pgSQL» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["PostgreSQL Installation: مفهوم اصلی و کاربرد آن را در «ویژگی‌های PostgreSQL، psql، انواع داده، ایندکس و PL/pgSQL» مشخص کنید.", "PostgreSQL Installation: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "pg_ctl --version",
        "installation\nPostgreSQL installed with initdb and pg_ctl",
        "از ویژگی‌های PostgreSQL آگاهانه استفاده کنید و پرس‌وجوها را با EXPLAIN ANALYZE بررسی نمایید.",
        "sql");

    add(1324,
        "PostgreSQL Command-Line Tool (psql)",
        "در این درس موضوع «PostgreSQL Command-Line Tool (psql)» را در بخش «ویژگی‌های PostgreSQL، psql، انواع داده، ایندکس و PL/pgSQL» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["PostgreSQL Command-Line Tool (psql): مفهوم اصلی و کاربرد آن را در «ویژگی‌های PostgreSQL، psql، انواع داده، ایندکس و PL/pgSQL» مشخص کنید.", "PostgreSQL Command-Line Tool (psql): نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "psql -h localhost -U postgres -d shop_db -c \"SELECT current_database();\"",
        "shop_db",
        "از ویژگی‌های PostgreSQL آگاهانه استفاده کنید و پرس‌وجوها را با EXPLAIN ANALYZE بررسی نمایید.",
        "bash");

    add(1325,
        "PostgreSQL Schemas",
        "در این درس موضوع «PostgreSQL Schemas» را در بخش «ویژگی‌های PostgreSQL، psql، انواع داده، ایندکس و PL/pgSQL» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["PostgreSQL Schemas: مفهوم اصلی و کاربرد آن را در «ویژگی‌های PostgreSQL، psql، انواع داده، ایندکس و PL/pgSQL» مشخص کنید.", "PostgreSQL Schemas: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE SCHEMA sales;",
        "schemas\nPostgreSQL schema groups objects",
        "از ویژگی‌های PostgreSQL آگاهانه استفاده کنید و پرس‌وجوها را با EXPLAIN ANALYZE بررسی نمایید.",
        "sql");

    add(1326,
        "PostgreSQL Data Types",
        "در این درس موضوع «PostgreSQL Data Types» را در بخش «ویژگی‌های PostgreSQL، psql، انواع داده، ایندکس و PL/pgSQL» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["PostgreSQL Data Types: مفهوم اصلی و کاربرد آن را در «ویژگی‌های PostgreSQL، psql، انواع داده، ایندکس و PL/pgSQL» مشخص کنید.", "PostgreSQL Data Types: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TABLE type_demo (\n    id SERIAL PRIMARY KEY,\n    name TEXT,\n    active BOOLEAN,\n    tags TEXT[],\n    data JSONB,\n    created_at TIMESTAMPTZ\n);",
        "data_types\nTEXT, BOOLEAN, arrays, JSONB and timestamps",
        "از ویژگی‌های PostgreSQL آگاهانه استفاده کنید و پرس‌وجوها را با EXPLAIN ANALYZE بررسی نمایید.",
        "sql");

    add(1327,
        "SERIAL and BIGSERIAL",
        "در این درس موضوع «SERIAL and BIGSERIAL» را در بخش «ویژگی‌های PostgreSQL، psql، انواع داده، ایندکس و PL/pgSQL» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["SERIAL and BIGSERIAL: مفهوم اصلی و کاربرد آن را در «ویژگی‌های PostgreSQL، psql، انواع داده، ایندکس و PL/pgSQL» مشخص کنید.", "SERIAL and BIGSERIAL: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TABLE items (id SERIAL PRIMARY KEY, name VARCHAR(100));",
        "serial\nSERIAL is PostgreSQL auto-increment shorthand",
        "از ویژگی‌های PostgreSQL آگاهانه استفاده کنید و پرس‌وجوها را با EXPLAIN ANALYZE بررسی نمایید.",
        "sql");

    add(1328,
        "Identity Columns in PostgreSQL",
        "در این درس موضوع «Identity Columns in PostgreSQL» را در بخش «ویژگی‌های PostgreSQL، psql، انواع داده، ایندکس و PL/pgSQL» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Identity Columns in PostgreSQL: مفهوم اصلی و کاربرد آن را در «ویژگی‌های PostgreSQL، psql، انواع داده، ایندکس و PL/pgSQL» مشخص کنید.", "Identity Columns in PostgreSQL: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TABLE items (id BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY, name VARCHAR(100));",
        "identity\nidentity columns are the standard modern approach",
        "از ویژگی‌های PostgreSQL آگاهانه استفاده کنید و پرس‌وجوها را با EXPLAIN ANALYZE بررسی نمایید.",
        "sql");

    add(1329,
        "PostgreSQL Arrays",
        "در این درس موضوع «PostgreSQL Arrays» را در بخش «ویژگی‌های PostgreSQL، psql، انواع داده، ایندکس و PL/pgSQL» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["PostgreSQL Arrays: مفهوم اصلی و کاربرد آن را در «ویژگی‌های PostgreSQL، psql، انواع داده، ایندکس و PL/pgSQL» مشخص کنید.", "PostgreSQL Arrays: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT ARRAY['sql', 'postgres'] AS tags;",
        "arrays\nPostgreSQL arrays store multiple values per column",
        "از ویژگی‌های PostgreSQL آگاهانه استفاده کنید و پرس‌وجوها را با EXPLAIN ANALYZE بررسی نمایید.",
        "sql");

    add(1330,
        "JSON and JSONB",
        "در این درس موضوع «JSON and JSONB» را در بخش «ویژگی‌های PostgreSQL، psql، انواع داده، ایندکس و PL/pgSQL» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["JSON and JSONB: مفهوم اصلی و کاربرد آن را در «ویژگی‌های PostgreSQL، psql، انواع داده، ایندکس و PL/pgSQL» مشخص کنید.", "JSON and JSONB: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT '{\"name\": \"Sara\"}'::jsonb ->> 'name' AS name;",
        "json_jsonb\nname\nSara",
        "از ویژگی‌های PostgreSQL آگاهانه استفاده کنید و پرس‌وجوها را با EXPLAIN ANALYZE بررسی نمایید.",
        "sql");

    add(1331,
        "RETURNING Clause",
        "در این درس موضوع «RETURNING Clause» را در بخش «ویژگی‌های PostgreSQL، psql، انواع داده، ایندکس و PL/pgSQL» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["RETURNING Clause: مفهوم اصلی و کاربرد آن را در «ویژگی‌های PostgreSQL، psql، انواع داده، ایندکس و PL/pgSQL» مشخص کنید.", "RETURNING Clause: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "INSERT INTO customers (name) VALUES ('Reza') RETURNING id;",
        "returning\nid\n4",
        "از ویژگی‌های PostgreSQL آگاهانه استفاده کنید و پرس‌وجوها را با EXPLAIN ANALYZE بررسی نمایید.",
        "sql");

    add(1332,
        "ON CONFLICT Clause",
        "در این درس موضوع «ON CONFLICT Clause» را در بخش «ویژگی‌های PostgreSQL، psql، انواع داده، ایندکس و PL/pgSQL» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["ON CONFLICT Clause: مفهوم اصلی و کاربرد آن را در «ویژگی‌های PostgreSQL، psql، انواع داده، ایندکس و PL/pgSQL» مشخص کنید.", "ON CONFLICT Clause: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "INSERT INTO products (id, price) VALUES (1, 20) ON CONFLICT (id) DO UPDATE SET price = EXCLUDED.price;",
        "on_conflict\nPostgreSQL upsert",
        "از ویژگی‌های PostgreSQL آگاهانه استفاده کنید و پرس‌وجوها را با EXPLAIN ANALYZE بررسی نمایید.",
        "sql");

    add(1333,
        "DISTINCT ON",
        "در این درس موضوع «DISTINCT ON» را در بخش «ویژگی‌های PostgreSQL، psql، انواع داده، ایندکس و PL/pgSQL» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["DISTINCT ON: مفهوم اصلی و کاربرد آن را در «ویژگی‌های PostgreSQL، psql، انواع داده، ایندکس و PL/pgSQL» مشخص کنید.", "DISTINCT ON: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT DISTINCT ON (customer_id) customer_id, id, amount FROM orders ORDER BY customer_id, amount DESC;",
        "distinct_on\nPostgreSQL DISTINCT ON returns first row per group",
        "از ویژگی‌های PostgreSQL آگاهانه استفاده کنید و پرس‌وجوها را با EXPLAIN ANALYZE بررسی نمایید.",
        "sql");

    add(1334,
        "FILTER Clause for Aggregates",
        "در این درس موضوع «FILTER Clause for Aggregates» را در بخش «ویژگی‌های PostgreSQL، psql، انواع داده، ایندکس و PL/pgSQL» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["FILTER Clause for Aggregates: مفهوم اصلی و کاربرد آن را در «ویژگی‌های PostgreSQL، psql، انواع داده، ایندکس و PL/pgSQL» مشخص کنید.", "FILTER Clause for Aggregates: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT COUNT(*) FILTER (WHERE status = 'paid') AS paid, COUNT(*) AS total FROM orders;",
        "filter\naggregate FILTER applies condition per aggregate",
        "از ویژگی‌های PostgreSQL آگاهانه استفاده کنید و پرس‌وجوها را با EXPLAIN ANALYZE بررسی نمایید.",
        "sql");

    add(1335,
        "generate_series()",
        "در این درس موضوع «generate_series()» را در بخش «ویژگی‌های PostgreSQL، psql، انواع داده، ایندکس و PL/pgSQL» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["generate_series(): مفهوم اصلی و کاربرد آن را در «ویژگی‌های PostgreSQL، psql، انواع داده، ایندکس و PL/pgSQL» مشخص کنید.", "generate_series(): نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT generate_series(1, 5) AS n;",
        "generate_series\nn\n1\n2\n3\n4\n5",
        "از ویژگی‌های PostgreSQL آگاهانه استفاده کنید و پرس‌وجوها را با EXPLAIN ANALYZE بررسی نمایید.",
        "sql");

    add(1336,
        "PL/pgSQL",
        "در این درس موضوع «PL/pgSQL» را در بخش «ویژگی‌های PostgreSQL، psql، انواع داده، ایندکس و PL/pgSQL» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["PL/pgSQL: مفهوم اصلی و کاربرد آن را در «ویژگی‌های PostgreSQL، psql، انواع داده، ایندکس و PL/pgSQL» مشخص کنید.", "PL/pgSQL: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE FUNCTION double_amount(p NUMERIC) RETURNS NUMERIC LANGUAGE plpgsql AS $$\nBEGIN RETURN p * 2; END; $$;",
        "plpgsql\nPL/pgSQL procedural language",
        "از ویژگی‌های PostgreSQL آگاهانه استفاده کنید و پرس‌وجوها را با EXPLAIN ANALYZE بررسی نمایید.",
        "sql");

    add(1337,
        "PostgreSQL Functions and Triggers",
        "در این درس موضوع «PostgreSQL Functions and Triggers» را در بخش «ویژگی‌های PostgreSQL، psql، انواع داده، ایندکس و PL/pgSQL» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["PostgreSQL Functions and Triggers: مفهوم اصلی و کاربرد آن را در «ویژگی‌های PostgreSQL، psql، انواع داده، ایندکس و PL/pgSQL» مشخص کنید.", "PostgreSQL Functions and Triggers: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE FUNCTION touch_updated_at() RETURNS TRIGGER LANGUAGE plpgsql AS $$\nBEGIN NEW.updated_at := CURRENT_TIMESTAMP; RETURN NEW; END; $$;",
        "functions_triggers\nPostgreSQL functions and trigger functions",
        "از ویژگی‌های PostgreSQL آگاهانه استفاده کنید و پرس‌وجوها را با EXPLAIN ANALYZE بررسی نمایید.",
        "sql");

    add(1338,
        "Row-Level Security",
        "در این درس موضوع «Row-Level Security» را در بخش «ویژگی‌های PostgreSQL، psql، انواع داده، ایندکس و PL/pgSQL» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Row-Level Security: مفهوم اصلی و کاربرد آن را در «ویژگی‌های PostgreSQL، psql، انواع داده، ایندکس و PL/pgSQL» مشخص کنید.", "Row-Level Security: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "ALTER TABLE orders ENABLE ROW LEVEL SECURITY;\nCREATE POLICY order_owner ON orders USING (customer_id = current_user_id());",
        "rls\nrow-level security policies filter rows",
        "از ویژگی‌های PostgreSQL آگاهانه استفاده کنید و پرس‌وجوها را با EXPLAIN ANALYZE بررسی نمایید.",
        "sql");

    add(1339,
        "GIN, GiST and BRIN Indexes",
        "در این درس موضوع «GIN, GiST and BRIN Indexes» را در بخش «ویژگی‌های PostgreSQL، psql، انواع داده، ایندکس و PL/pgSQL» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["GIN, GiST and BRIN Indexes: مفهوم اصلی و کاربرد آن را در «ویژگی‌های PostgreSQL، psql، انواع داده، ایندکس و PL/pgSQL» مشخص کنید.", "GIN, GiST and BRIN Indexes: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE INDEX idx_profiles_data ON profiles USING GIN (data);",
        "gin_gist_brin\nGIN for JSONB/arrays/fulltext, GiST for geometry, BRIN for large ordered tables",
        "از ویژگی‌های PostgreSQL آگاهانه استفاده کنید و پرس‌وجوها را با EXPLAIN ANALYZE بررسی نمایید.",
        "sql");

    add(1340,
        "EXPLAIN ANALYZE and VACUUM",
        "در این درس موضوع «EXPLAIN ANALYZE and VACUUM» را در بخش «ویژگی‌های PostgreSQL، psql، انواع داده، ایندکس و PL/pgSQL» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["EXPLAIN ANALYZE and VACUUM: مفهوم اصلی و کاربرد آن را در «ویژگی‌های PostgreSQL، psql، انواع داده، ایندکس و PL/pgSQL» مشخص کنید.", "EXPLAIN ANALYZE and VACUUM: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "EXPLAIN ANALYZE SELECT * FROM orders WHERE customer_id = 1;\nVACUUM ANALYZE orders;",
        "explain_vacuum\nEXPLAIN ANALYZE measures plans; VACUUM reclaims dead rows",
        "از ویژگی‌های PostgreSQL آگاهانه استفاده کنید و پرس‌وجوها را با EXPLAIN ANALYZE بررسی نمایید.",
        "sql");

})();
