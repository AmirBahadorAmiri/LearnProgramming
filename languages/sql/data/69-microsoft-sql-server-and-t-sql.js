(function () {
    const add = sqlGroup("69. Microsoft SQL Server and T-SQL");

    add(1361,
        "Introduction to SQL Server",
        "در این درس موضوع «Introduction to SQL Server» را در بخش «SQL Server و T-SQL، ابزارها، داده‌ها، رویه‌ها و مدیریت» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Introduction to SQL Server: مفهوم اصلی و کاربرد آن را در «SQL Server و T-SQL، ابزارها، داده‌ها، رویه‌ها و مدیریت» مشخص کنید.", "Introduction to SQL Server: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT @@VERSION AS sql_server_version;",
        "intro\nMicrosoft SQL Server is a relational database with T-SQL",
        "در SQL Server به نوع داده، ایندکس، برنامهٔ اجرا و مدیریت خطای T-SQL توجه کنید.",
        "sql");

    add(1362,
        "SQL Server Architecture",
        "در این درس موضوع «SQL Server Architecture» را در بخش «SQL Server و T-SQL، ابزارها، داده‌ها، رویه‌ها و مدیریت» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["SQL Server Architecture: مفهوم اصلی و کاربرد آن را در «SQL Server و T-SQL، ابزارها، داده‌ها، رویه‌ها و مدیریت» مشخص کنید.", "SQL Server Architecture: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT 'protocol -> database engine -> storage' AS architecture;",
        "architecture\nSQL Server has relational engine and storage engine",
        "در SQL Server به نوع داده، ایندکس، برنامهٔ اجرا و مدیریت خطای T-SQL توجه کنید.",
        "sql");

    add(1363,
        "SQL Server Management Studio",
        "در این درس موضوع «SQL Server Management Studio» را در بخش «SQL Server و T-SQL، ابزارها، داده‌ها، رویه‌ها و مدیریت» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["SQL Server Management Studio: مفهوم اصلی و کاربرد آن را در «SQL Server و T-SQL، ابزارها، داده‌ها، رویه‌ها و مدیریت» مشخص کنید.", "SQL Server Management Studio: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT SERVERPROPERTY('ProductVersion') AS version;",
        "ssms\nSQL Server Management Studio manages instances",
        "در SQL Server به نوع داده، ایندکس، برنامهٔ اجرا و مدیریت خطای T-SQL توجه کنید.",
        "sql");

    add(1364,
        "Transact-SQL (T-SQL)",
        "در این درس موضوع «Transact-SQL (T-SQL)» را در بخش «SQL Server و T-SQL، ابزارها، داده‌ها، رویه‌ها و مدیریت» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Transact-SQL (T-SQL): مفهوم اصلی و کاربرد آن را در «SQL Server و T-SQL، ابزارها، داده‌ها، رویه‌ها و مدیریت» مشخص کنید.", "Transact-SQL (T-SQL): نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT TOP 2 name FROM customers ORDER BY id;",
        "tsql\nTransact-SQL extends standard SQL",
        "در SQL Server به نوع داده، ایندکس، برنامهٔ اجرا و مدیریت خطای T-SQL توجه کنید.",
        "sql");

    add(1365,
        "SQL Server Data Types",
        "در این درس موضوع «SQL Server Data Types» را در بخش «SQL Server و T-SQL، ابزارها، داده‌ها، رویه‌ها و مدیریت» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["SQL Server Data Types: مفهوم اصلی و کاربرد آن را در «SQL Server و T-SQL، ابزارها، داده‌ها، رویه‌ها و مدیریت» مشخص کنید.", "SQL Server Data Types: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT CAST('42' AS INT) AS int_value;",
        "data_types\nSQL Server types include INT, DECIMAL, DATE, UNIQUEIDENTIFIER",
        "در SQL Server به نوع داده، ایندکس، برنامهٔ اجرا و مدیریت خطای T-SQL توجه کنید.",
        "sql");

    add(1366,
        "NVARCHAR and NCHAR",
        "در این درس موضوع «NVARCHAR and NCHAR» را در بخش «SQL Server و T-SQL، ابزارها، داده‌ها، رویه‌ها و مدیریت» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["NVARCHAR and NCHAR: مفهوم اصلی و کاربرد آن را در «SQL Server و T-SQL، ابزارها، داده‌ها، رویه‌ها و مدیریت» مشخص کنید.", "NVARCHAR and NCHAR: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TABLE customers (id INT PRIMARY KEY, name NVARCHAR(100) NOT NULL, code NCHAR(3));",
        "nvarchar_nchar\nNVARCHAR/NCHAR store Unicode",
        "در SQL Server به نوع داده، ایندکس، برنامهٔ اجرا و مدیریت خطای T-SQL توجه کنید.",
        "sql");

    add(1367,
        "DATETIME2 and DATETIMEOFFSET",
        "در این درس موضوع «DATETIME2 and DATETIMEOFFSET» را در بخش «SQL Server و T-SQL، ابزارها، داده‌ها، رویه‌ها و مدیریت» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["DATETIME2 and DATETIMEOFFSET: مفهوم اصلی و کاربرد آن را در «SQL Server و T-SQL، ابزارها، داده‌ها، رویه‌ها و مدیریت» مشخص کنید.", "DATETIME2 and DATETIMEOFFSET: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT SYSDATETIMEOFFSET() AS now_with_offset;",
        "datetime2\nDATETIME2 and DATETIMEOFFSET have wider precision and timezone",
        "در SQL Server به نوع داده، ایندکس، برنامهٔ اجرا و مدیریت خطای T-SQL توجه کنید.",
        "sql");

    add(1368,
        "IDENTITY Columns",
        "در این درس موضوع «IDENTITY Columns» را در بخش «SQL Server و T-SQL، ابزارها، داده‌ها، رویه‌ها و مدیریت» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["IDENTITY Columns: مفهوم اصلی و کاربرد آن را در «SQL Server و T-SQL، ابزارها، داده‌ها، رویه‌ها و مدیریت» مشخص کنید.", "IDENTITY Columns: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TABLE orders (id INT IDENTITY(1, 1) PRIMARY KEY, amount DECIMAL(10, 2));",
        "identity\nIDENTITY generates numeric values",
        "در SQL Server به نوع داده، ایندکس، برنامهٔ اجرا و مدیریت خطای T-SQL توجه کنید.",
        "sql");

    add(1369,
        "TOP Clause",
        "در این درس موضوع «TOP Clause» را در بخش «SQL Server و T-SQL، ابزارها، داده‌ها، رویه‌ها و مدیریت» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["TOP Clause: مفهوم اصلی و کاربرد آن را در «SQL Server و T-SQL، ابزارها، داده‌ها، رویه‌ها و مدیریت» مشخص کنید.", "TOP Clause: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT TOP 2 name FROM customers ORDER BY id;",
        "top\nTOP limits rows",
        "در SQL Server به نوع داده، ایندکس، برنامهٔ اجرا و مدیریت خطای T-SQL توجه کنید.",
        "sql");

    add(1370,
        "OFFSET and FETCH",
        "در این درس موضوع «OFFSET and FETCH» را در بخش «SQL Server و T-SQL، ابزارها، داده‌ها، رویه‌ها و مدیریت» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["OFFSET and FETCH: مفهوم اصلی و کاربرد آن را در «SQL Server و T-SQL، ابزارها، داده‌ها، رویه‌ها و مدیریت» مشخص کنید.", "OFFSET and FETCH: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT name FROM customers ORDER BY id OFFSET 1 ROWS FETCH NEXT 2 ROWS ONLY;",
        "offset_fetch\npagination in SQL Server",
        "در SQL Server به نوع داده، ایندکس، برنامهٔ اجرا و مدیریت خطای T-SQL توجه کنید.",
        "sql");

    add(1371,
        "ISNULL() and IIF()",
        "در این درس موضوع «ISNULL() and IIF()» را در بخش «SQL Server و T-SQL، ابزارها، داده‌ها، رویه‌ها و مدیریت» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["ISNULL() and IIF(): مفهوم اصلی و کاربرد آن را در «SQL Server و T-SQL، ابزارها، داده‌ها، رویه‌ها و مدیریت» مشخص کنید.", "ISNULL() and IIF(): نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT ISNULL(email, 'unknown') AS email, IIF(amount > 100, 'large', 'small') AS size FROM customers CROSS JOIN (SELECT CAST(100 AS DECIMAL(10,2)) AS amount) x;",
        "isnull_iif\nISNULL replaces NULL; IIF is shorthand CASE",
        "در SQL Server به نوع داده، ایندکس، برنامهٔ اجرا و مدیریت خطای T-SQL توجه کنید.",
        "sql");

    add(1372,
        "DATEADD() and DATEDIFF()",
        "در این درس موضوع «DATEADD() and DATEDIFF()» را در بخش «SQL Server و T-SQL، ابزارها، داده‌ها، رویه‌ها و مدیریت» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["DATEADD() and DATEDIFF(): مفهوم اصلی و کاربرد آن را در «SQL Server و T-SQL، ابزارها، داده‌ها، رویه‌ها و مدیریت» مشخص کنید.", "DATEADD() and DATEDIFF(): نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT DATEADD(DAY, 7, '2026-01-01') AS next_week, DATEDIFF(DAY, '2026-01-01', '2026-01-10') AS days;",
        "dateadd_datediff\nDATEADD adds intervals; DATEDIFF counts boundaries",
        "در SQL Server به نوع داده، ایندکس، برنامهٔ اجرا و مدیریت خطای T-SQL توجه کنید.",
        "sql");

    add(1373,
        "CROSS APPLY and OUTER APPLY",
        "در این درس موضوع «CROSS APPLY and OUTER APPLY» را در بخش «SQL Server و T-SQL، ابزارها، داده‌ها، رویه‌ها و مدیریت» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["CROSS APPLY and OUTER APPLY: مفهوم اصلی و کاربرد آن را در «SQL Server و T-SQL، ابزارها، داده‌ها، رویه‌ها و مدیریت» مشخص کنید.", "CROSS APPLY and OUTER APPLY: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT c.name, x.amount FROM customers c CROSS APPLY (SELECT TOP 1 amount FROM orders o WHERE o.customer_id = c.id ORDER BY amount DESC) x;",
        "cross_apply\nCROSS APPLY runs table expression per outer row",
        "در SQL Server به نوع داده، ایندکس، برنامهٔ اجرا و مدیریت خطای T-SQL توجه کنید.",
        "sql");

    add(1374,
        "OUTPUT Clause",
        "در این درس موضوع «OUTPUT Clause» را در بخش «SQL Server و T-SQL، ابزارها، داده‌ها، رویه‌ها و مدیریت» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["OUTPUT Clause: مفهوم اصلی و کاربرد آن را در «SQL Server و T-SQL، ابزارها، داده‌ها، رویه‌ها و مدیریت» مشخص کنید.", "OUTPUT Clause: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "INSERT INTO customers (name) OUTPUT INSERTED.id VALUES ('Sara');",
        "output\nOUTPUT returns inserted/updated/deleted columns",
        "در SQL Server به نوع داده، ایندکس، برنامهٔ اجرا و مدیریت خطای T-SQL توجه کنید.",
        "sql");

    add(1375,
        "TRY...CATCH Error Handling",
        "در این درس موضوع «TRY...CATCH Error Handling» را در بخش «SQL Server و T-SQL، ابزارها، داده‌ها، رویه‌ها و مدیریت» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["TRY...CATCH Error Handling: مفهوم اصلی و کاربرد آن را در «SQL Server و T-SQL، ابزارها، داده‌ها، رویه‌ها و مدیریت» مشخص کنید.", "TRY...CATCH Error Handling: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "BEGIN TRY\n    INSERT INTO products (id, price) VALUES (1, 10);\nEND TRY\nBEGIN CATCH\n    SELECT ERROR_MESSAGE() AS error_message;\nEND CATCH",
        "try_catch\nTRY...CATCH handles errors",
        "در SQL Server به نوع داده، ایندکس، برنامهٔ اجرا و مدیریت خطای T-SQL توجه کنید.",
        "sql");

    add(1376,
        "Temporary Tables and Table Variables",
        "در این درس موضوع «Temporary Tables and Table Variables» را در بخش «SQL Server و T-SQL، ابزارها، داده‌ها، رویه‌ها و مدیریت» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Temporary Tables and Table Variables: مفهوم اصلی و کاربرد آن را در «SQL Server و T-SQL، ابزارها، داده‌ها، رویه‌ها و مدیریت» مشخص کنید.", "Temporary Tables and Table Variables: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TABLE #temp_orders (id INT, amount DECIMAL(10, 2));\nDECLARE @orders TABLE (id INT, amount DECIMAL(10, 2));",
        "temp_tables\n#temp is session-scoped; @table variable is batch-scoped",
        "در SQL Server به نوع داده، ایندکس، برنامهٔ اجرا و مدیریت خطای T-SQL توجه کنید.",
        "sql");

    add(1377,
        "T-SQL Stored Procedures and Functions",
        "در این درس موضوع «T-SQL Stored Procedures and Functions» را در بخش «SQL Server و T-SQL، ابزارها، داده‌ها، رویه‌ها و مدیریت» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["T-SQL Stored Procedures and Functions: مفهوم اصلی و کاربرد آن را در «SQL Server و T-SQL، ابزارها، داده‌ها، رویه‌ها و مدیریت» مشخص کنید.", "T-SQL Stored Procedures and Functions: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE PROCEDURE add_customer @name NVARCHAR(100) AS\nINSERT INTO customers (name) VALUES (@name);",
        "procedures_functions\nT-SQL procedures and scalar/table functions",
        "در SQL Server به نوع داده، ایندکس، برنامهٔ اجرا و مدیریت خطای T-SQL توجه کنید.",
        "sql");

    add(1378,
        "SQL Server Execution Plans and Query Store",
        "در این درس موضوع «SQL Server Execution Plans and Query Store» را در بخش «SQL Server و T-SQL، ابزارها، داده‌ها، رویه‌ها و مدیریت» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["SQL Server Execution Plans and Query Store: مفهوم اصلی و کاربرد آن را در «SQL Server و T-SQL، ابزارها، داده‌ها، رویه‌ها و مدیریت» مشخص کنید.", "SQL Server Execution Plans and Query Store: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SET STATISTICS IO ON; SELECT * FROM orders WHERE customer_id = 1;",
        "query_store\nexecution plans and Query Store analyze performance",
        "در SQL Server به نوع داده، ایندکس، برنامهٔ اجرا و مدیریت خطای T-SQL توجه کنید.",
        "sql");

    add(1379,
        "SQL Server Roles and Permissions",
        "در این درس موضوع «SQL Server Roles and Permissions» را در بخش «SQL Server و T-SQL، ابزارها، داده‌ها، رویه‌ها و مدیریت» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["SQL Server Roles and Permissions: مفهوم اصلی و کاربرد آن را در «SQL Server و T-SQL، ابزارها، داده‌ها، رویه‌ها و مدیریت» مشخص کنید.", "SQL Server Roles and Permissions: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE ROLE report_reader; GRANT SELECT ON orders TO report_reader;",
        "roles_permissions\nSQL Server roles and permissions",
        "در SQL Server به نوع داده، ایندکس، برنامهٔ اجرا و مدیریت خطای T-SQL توجه کنید.",
        "sql");

    add(1380,
        "SQL Server Backup and Restore",
        "در این درس موضوع «SQL Server Backup and Restore» را در بخش «SQL Server و T-SQL، ابزارها، داده‌ها، رویه‌ها و مدیریت» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["SQL Server Backup and Restore: مفهوم اصلی و کاربرد آن را در «SQL Server و T-SQL، ابزارها، داده‌ها، رویه‌ها و مدیریت» مشخص کنید.", "SQL Server Backup and Restore: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "BACKUP DATABASE shop_db TO DISK = 'shop_db_full.bak';",
        "backup_restore\nBACKUP and RESTORE manage recovery",
        "در SQL Server به نوع داده، ایندکس، برنامهٔ اجرا و مدیریت خطای T-SQL توجه کنید.",
        "sql");

})();
