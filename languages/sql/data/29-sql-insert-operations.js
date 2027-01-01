(function () {
    const add = sqlGroup("29. SQL INSERT Operations");

    add(561,
        "Introduction to INSERT",
        "در این درس موضوع «Introduction to INSERT» را در بخش «افزودن داده با INSERT، درج چندردیفی، INSERT SELECT و RETURNING» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Introduction to INSERT: مفهوم اصلی و کاربرد آن را در «افزودن داده با INSERT، درج چندردیفی، INSERT SELECT و RETURNING» مشخص کنید.", "Introduction to INSERT: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "INSERT INTO customers (id, name, city) VALUES (4, 'Reza', 'Mashhad');",
        "intro\nadds a new row to a table",
        "درج داده را با فهرست صریح ستون‌ها و مقادیر امن انجام دهید و از RETURNING برای دریافت نتیجه استفاده کنید.",
        "sql");

    add(562,
        "INSERT Statement",
        "در این درس موضوع «INSERT Statement» را در بخش «افزودن داده با INSERT، درج چندردیفی، INSERT SELECT و RETURNING» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["INSERT Statement: مفهوم اصلی و کاربرد آن را در «افزودن داده با INSERT، درج چندردیفی، INSERT SELECT و RETURNING» مشخص کنید.", "INSERT Statement: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "INSERT INTO customers (id, name, city) VALUES (4, 'Reza', 'Mashhad');",
        "statement\nINSERT INTO table (columns) VALUES (...)",
        "درج داده را با فهرست صریح ستون‌ها و مقادیر امن انجام دهید و از RETURNING برای دریافت نتیجه استفاده کنید.",
        "sql");

    add(563,
        "INSERT INTO",
        "در این درس موضوع «INSERT INTO» را در بخش «افزودن داده با INSERT، درج چندردیفی، INSERT SELECT و RETURNING» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["INSERT INTO: مفهوم اصلی و کاربرد آن را در «افزودن داده با INSERT، درج چندردیفی، INSERT SELECT و RETURNING» مشخص کنید.", "INSERT INTO: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "INSERT INTO customers (id, name, city) VALUES (4, 'Reza', 'Mashhad');",
        "insert_into\nQuery OK\n1 row affected",
        "درج داده را با فهرست صریح ستون‌ها و مقادیر امن انجام دهید و از RETURNING برای دریافت نتیجه استفاده کنید.",
        "sql");

    add(564,
        "Inserting Single Rows",
        "در این درس موضوع «Inserting Single Rows» را در بخش «افزودن داده با INSERT، درج چندردیفی، INSERT SELECT و RETURNING» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Inserting Single Rows: مفهوم اصلی و کاربرد آن را در «افزودن داده با INSERT، درج چندردیفی، INSERT SELECT و RETURNING» مشخص کنید.", "Inserting Single Rows: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "INSERT INTO customers (id, name, city) VALUES (4, 'Reza', 'Mashhad'); SELECT * FROM customers WHERE id = 4;",
        "single_row\nid | name | city\n4 | Reza | Mashhad",
        "درج داده را با فهرست صریح ستون‌ها و مقادیر امن انجام دهید و از RETURNING برای دریافت نتیجه استفاده کنید.",
        "sql");

    add(565,
        "Inserting Multiple Rows",
        "در این درس موضوع «Inserting Multiple Rows» را در بخش «افزودن داده با INSERT، درج چندردیفی، INSERT SELECT و RETURNING» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Inserting Multiple Rows: مفهوم اصلی و کاربرد آن را در «افزودن داده با INSERT، درج چندردیفی، INSERT SELECT و RETURNING» مشخص کنید.", "Inserting Multiple Rows: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "INSERT INTO customers (id, name, city) VALUES (4, 'Reza', 'Mashhad'), (5, 'Neda', 'Qom');",
        "multiple_rows\n2 rows inserted",
        "درج داده را با فهرست صریح ستون‌ها و مقادیر امن انجام دهید و از RETURNING برای دریافت نتیجه استفاده کنید.",
        "sql");

    add(566,
        "INSERT with Column Lists",
        "در این درس موضوع «INSERT with Column Lists» را در بخش «افزودن داده با INSERT، درج چندردیفی، INSERT SELECT و RETURNING» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["INSERT with Column Lists: مفهوم اصلی و کاربرد آن را در «افزودن داده با INSERT، درج چندردیفی، INSERT SELECT و RETURNING» مشخص کنید.", "INSERT with Column Lists: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "INSERT INTO customers (name, city) VALUES ('Reza', 'Mashhad');",
        "column_list\nexplicit column list avoids order dependence",
        "درج داده را با فهرست صریح ستون‌ها و مقادیر امن انجام دهید و از RETURNING برای دریافت نتیجه استفاده کنید.",
        "sql");

    add(567,
        "INSERT with Default Values",
        "در این درس موضوع «INSERT with Default Values» را در بخش «افزودن داده با INSERT، درج چندردیفی، INSERT SELECT و RETURNING» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["INSERT with Default Values: مفهوم اصلی و کاربرد آن را در «افزودن داده با INSERT، درج چندردیفی، INSERT SELECT و RETURNING» مشخص کنید.", "INSERT with Default Values: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "INSERT INTO customers (id, name, city, active) VALUES (4, 'Reza', 'Mashhad', DEFAULT);",
        "default_values\nDEFAULT applies column default",
        "درج داده را با فهرست صریح ستون‌ها و مقادیر امن انجام دهید و از RETURNING برای دریافت نتیجه استفاده کنید.",
        "sql");

    add(568,
        "DEFAULT Keyword",
        "در این درس موضوع «DEFAULT Keyword» را در بخش «افزودن داده با INSERT، درج چندردیفی، INSERT SELECT و RETURNING» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["DEFAULT Keyword: مفهوم اصلی و کاربرد آن را در «افزودن داده با INSERT، درج چندردیفی، INSERT SELECT و RETURNING» مشخص کنید.", "DEFAULT Keyword: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TABLE tasks (id INTEGER PRIMARY KEY, status VARCHAR(20) DEFAULT 'new'); INSERT INTO tasks (id) VALUES (1);",
        "default_keyword\nstatus uses default value 'new'",
        "درج داده را با فهرست صریح ستون‌ها و مقادیر امن انجام دهید و از RETURNING برای دریافت نتیجه استفاده کنید.",
        "sql");

    add(569,
        "INSERT with NULL Values",
        "در این درس موضوع «INSERT with NULL Values» را در بخش «افزودن داده با INSERT، درج چندردیفی، INSERT SELECT و RETURNING» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["INSERT with NULL Values: مفهوم اصلی و کاربرد آن را در «افزودن داده با INSERT، درج چندردیفی، INSERT SELECT و RETURNING» مشخص کنید.", "INSERT with NULL Values: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "INSERT INTO customers (id, name, email) VALUES (4, 'Reza', NULL);",
        "null_values\nexplicit NULL stores missing email",
        "درج داده را با فهرست صریح ستون‌ها و مقادیر امن انجام دهید و از RETURNING برای دریافت نتیجه استفاده کنید.",
        "sql");

    add(570,
        "INSERT with Expressions",
        "در این درس موضوع «INSERT with Expressions» را در بخش «افزودن داده با INSERT، درج چندردیفی، INSERT SELECT و RETURNING» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["INSERT with Expressions: مفهوم اصلی و کاربرد آن را در «افزودن داده با INSERT، درج چندردیفی، INSERT SELECT و RETURNING» مشخص کنید.", "INSERT with Expressions: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "INSERT INTO orders (id, customer_id, amount, status) VALUES (4, 1, 100 * 1.1, UPPER('new'));",
        "expressions\namount = 110.00, status = NEW",
        "درج داده را با فهرست صریح ستون‌ها و مقادیر امن انجام دهید و از RETURNING برای دریافت نتیجه استفاده کنید.",
        "sql");

    add(571,
        "INSERT with SELECT",
        "در این درس موضوع «INSERT with SELECT» را در بخش «افزودن داده با INSERT، درج چندردیفی، INSERT SELECT و RETURNING» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["INSERT with SELECT: مفهوم اصلی و کاربرد آن را در «افزودن داده با INSERT، درج چندردیفی، INSERT SELECT و RETURNING» مشخص کنید.", "INSERT with SELECT: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "INSERT INTO customers (name, city) SELECT name, city FROM leads WHERE city = 'Tehran';",
        "insert_select\ninserts rows from query result",
        "درج داده را با فهرست صریح ستون‌ها و مقادیر امن انجام دهید و از RETURNING برای دریافت نتیجه استفاده کنید.",
        "sql");

    add(572,
        "INSERT INTO SELECT",
        "در این درس موضوع «INSERT INTO SELECT» را در بخش «افزودن داده با INSERT، درج چندردیفی، INSERT SELECT و RETURNING» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["INSERT INTO SELECT: مفهوم اصلی و کاربرد آن را در «افزودن داده با INSERT، درج چندردیفی، INSERT SELECT و RETURNING» مشخص کنید.", "INSERT INTO SELECT: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "INSERT INTO customers (name, city) SELECT name, city FROM leads;",
        "insert_into_select\nINSERT INTO ... SELECT ...",
        "درج داده را با فهرست صریح ستون‌ها و مقادیر امن انجام دهید و از RETURNING برای دریافت نتیجه استفاده کنید.",
        "sql");

    add(573,
        "INSERT from Another Table",
        "در این درس موضوع «INSERT from Another Table» را در بخش «افزودن داده با INSERT، درج چندردیفی، INSERT SELECT و RETURNING» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["INSERT from Another Table: مفهوم اصلی و کاربرد آن را در «افزودن داده با INSERT، درج چندردیفی، INSERT SELECT و RETURNING» مشخص کنید.", "INSERT from Another Table: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "INSERT INTO customer_archive (id, name, city) SELECT id, name, city FROM customers;",
        "another_table\ncopies data across tables",
        "درج داده را با فهرست صریح ستون‌ها و مقادیر امن انجام دهید و از RETURNING برای دریافت نتیجه استفاده کنید.",
        "sql");

    add(574,
        "INSERT with Subqueries",
        "در این درس موضوع «INSERT with Subqueries» را در بخش «افزودن داده با INSERT، درج چندردیفی، INSERT SELECT و RETURNING» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["INSERT with Subqueries: مفهوم اصلی و کاربرد آن را در «افزودن داده با INSERT، درج چندردیفی، INSERT SELECT و RETURNING» مشخص کنید.", "INSERT with Subqueries: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "INSERT INTO big_orders (id, amount) SELECT id, amount FROM orders WHERE amount > (SELECT AVG(amount) FROM orders);",
        "subquery\nsubquery filters inserted rows",
        "درج داده را با فهرست صریح ستون‌ها و مقادیر امن انجام دهید و از RETURNING برای دریافت نتیجه استفاده کنید.",
        "sql");

    add(575,
        "INSERT with CTE",
        "در این درس موضوع «INSERT with CTE» را در بخش «افزودن داده با INSERT، درج چندردیفی، INSERT SELECT و RETURNING» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["INSERT with CTE: مفهوم اصلی و کاربرد آن را در «افزودن داده با INSERT، درج چندردیفی، INSERT SELECT و RETURNING» مشخص کنید.", "INSERT with CTE: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "WITH recent AS (SELECT id, amount FROM orders WHERE order_date >= DATE '2026-01-01') INSERT INTO recent_orders SELECT * FROM recent;",
        "cte\nCTE prepares rows before insert",
        "درج داده را با فهرست صریح ستون‌ها و مقادیر امن انجام دهید و از RETURNING برای دریافت نتیجه استفاده کنید.",
        "sql");

    add(576,
        "INSERT RETURNING",
        "در این درس موضوع «INSERT RETURNING» را در بخش «افزودن داده با INSERT، درج چندردیفی، INSERT SELECT و RETURNING» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["INSERT RETURNING: مفهوم اصلی و کاربرد آن را در «افزودن داده با INSERT، درج چندردیفی، INSERT SELECT و RETURNING» مشخص کنید.", "INSERT RETURNING: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "INSERT INTO customers (name, city) VALUES ('Reza', 'Mashhad') RETURNING id;",
        "returning\nid\n4",
        "درج داده را با فهرست صریح ستون‌ها و مقادیر امن انجام دهید و از RETURNING برای دریافت نتیجه استفاده کنید.",
        "sql");

    add(577,
        "OUTPUT Clause in SQL Server",
        "در این درس موضوع «OUTPUT Clause in SQL Server» را در بخش «افزودن داده با INSERT، درج چندردیفی، INSERT SELECT و RETURNING» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["OUTPUT Clause in SQL Server: مفهوم اصلی و کاربرد آن را در «افزودن داده با INSERT، درج چندردیفی، INSERT SELECT و RETURNING» مشخص کنید.", "OUTPUT Clause in SQL Server: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "INSERT INTO customers (name, city) OUTPUT INSERTED.id VALUES ('Reza', 'Mashhad');",
        "output_clause\nSQL Server returns inserted values",
        "درج داده را با فهرست صریح ستون‌ها و مقادیر امن انجام دهید و از RETURNING برای دریافت نتیجه استفاده کنید.",
        "sql");

    add(578,
        "INSERT with Generated Keys",
        "در این درس موضوع «INSERT with Generated Keys» را در بخش «افزودن داده با INSERT، درج چندردیفی، INSERT SELECT و RETURNING» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["INSERT with Generated Keys: مفهوم اصلی و کاربرد آن را در «افزودن داده با INSERT، درج چندردیفی، INSERT SELECT و RETURNING» مشخص کنید.", "INSERT with Generated Keys: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "INSERT INTO customers (name, city) VALUES ('Reza', 'Mashhad') RETURNING id AS generated_id;",
        "generated_keys\ngenerated_id\n4",
        "درج داده را با فهرست صریح ستون‌ها و مقادیر امن انجام دهید و از RETURNING برای دریافت نتیجه استفاده کنید.",
        "sql");

    add(579,
        "Bulk INSERT Concepts",
        "در این درس موضوع «Bulk INSERT Concepts» را در بخش «افزودن داده با INSERT، درج چندردیفی، INSERT SELECT و RETURNING» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Bulk INSERT Concepts: مفهوم اصلی و کاربرد آن را در «افزودن داده با INSERT، درج چندردیفی، INSERT SELECT و RETURNING» مشخص کنید.", "Bulk INSERT Concepts: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "INSERT INTO customers (name, city) VALUES ('A', 'Qom'), ('B', 'Qom'), ('C', 'Qom');",
        "bulk_insert\nsingle multi-row statement is often faster",
        "درج داده را با فهرست صریح ستون‌ها و مقادیر امن انجام دهید و از RETURNING برای دریافت نتیجه استفاده کنید.",
        "sql");

    add(580,
        "INSERT Error Handling",
        "در این درس موضوع «INSERT Error Handling» را در بخش «افزودن داده با INSERT، درج چندردیفی، INSERT SELECT و RETURNING» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["INSERT Error Handling: مفهوم اصلی و کاربرد آن را در «افزودن داده با INSERT، درج چندردیفی، INSERT SELECT و RETURNING» مشخص کنید.", "INSERT Error Handling: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "INSERT INTO customers (id, name, city) VALUES (1, 'Duplicate', 'Tehran');",
        "error_handling\nprimary key violation error; handle or validate",
        "درج داده را با فهرست صریح ستون‌ها و مقادیر امن انجام دهید و از RETURNING برای دریافت نتیجه استفاده کنید.",
        "sql");

})();
