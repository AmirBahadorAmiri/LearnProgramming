(function () {
    const add = sqlGroup("71. Oracle Database and Oracle SQL");

    add(1401,
        "Introduction to Oracle Database",
        "در این درس موضوع «Introduction to Oracle Database» را در بخش «Oracle Database، SQL*Plus، انواع داده، PL/SQL و مدیریت» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Introduction to Oracle Database: مفهوم اصلی و کاربرد آن را در «Oracle Database، SQL*Plus، انواع داده، PL/SQL و مدیریت» مشخص کنید.", "Introduction to Oracle Database: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT 'Oracle Database' AS database_name FROM dual;",
        "intro\nOracle Database is an enterprise relational database",
        "در Oracle به مدل اسکیما/کاربر، نوع‌های داده، PL/SQL و برنامهٔ اجرا توجه کنید.",
        "sql");

    add(1402,
        "Oracle Database Architecture",
        "در این درس موضوع «Oracle Database Architecture» را در بخش «Oracle Database، SQL*Plus، انواع داده، PL/SQL و مدیریت» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Oracle Database Architecture: مفهوم اصلی و کاربرد آن را در «Oracle Database، SQL*Plus، انواع داده، PL/SQL و مدیریت» مشخص کنید.", "Oracle Database Architecture: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT name, value FROM v$parameter WHERE name = 'db_name';",
        "architecture\nOracle instance = memory + background processes; database = files",
        "در Oracle به مدل اسکیما/کاربر، نوع‌های داده، PL/SQL و برنامهٔ اجرا توجه کنید.",
        "sql");

    add(1403,
        "Oracle SQL Developer",
        "در این درس موضوع «Oracle SQL Developer» را در بخش «Oracle Database، SQL*Plus، انواع داده، PL/SQL و مدیریت» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Oracle SQL Developer: مفهوم اصلی و کاربرد آن را در «Oracle Database، SQL*Plus، انواع داده، PL/SQL و مدیریت» مشخص کنید.", "Oracle SQL Developer: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT 'SQL Developer' AS gui_tool FROM dual;",
        "sql_developer\nOracle SQL Developer GUI client",
        "در Oracle به مدل اسکیما/کاربر، نوع‌های داده، PL/SQL و برنامهٔ اجرا توجه کنید.",
        "sql");

    add(1404,
        "SQL*Plus",
        "در این درس موضوع «SQL*Plus» را در بخش «Oracle Database، SQL*Plus، انواع داده، PL/SQL و مدیریت» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["SQL*Plus: مفهوم اصلی و کاربرد آن را در «Oracle Database، SQL*Plus، انواع داده، PL/SQL و مدیریت» مشخص کنید.", "SQL*Plus: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT 'SQL*Plus' AS cli_tool FROM dual;",
        "sqlplus\nSQL*Plus command-line interface",
        "در Oracle به مدل اسکیما/کاربر، نوع‌های داده، PL/SQL و برنامهٔ اجرا توجه کنید.",
        "sql");

    add(1405,
        "Oracle Schemas and Users",
        "در این درس موضوع «Oracle Schemas and Users» را در بخش «Oracle Database، SQL*Plus، انواع داده، PL/SQL و مدیریت» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Oracle Schemas and Users: مفهوم اصلی و کاربرد آن را در «Oracle Database، SQL*Plus، انواع داده، PL/SQL و مدیریت» مشخص کنید.", "Oracle Schemas and Users: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT user FROM dual;",
        "schemas_users\nschema is the user's set of objects",
        "در Oracle به مدل اسکیما/کاربر، نوع‌های داده، PL/SQL و برنامهٔ اجرا توجه کنید.",
        "sql");

    add(1406,
        "Oracle Data Types",
        "در این درس موضوع «Oracle Data Types» را در بخش «Oracle Database، SQL*Plus، انواع داده، PL/SQL و مدیریت» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Oracle Data Types: مفهوم اصلی و کاربرد آن را در «Oracle Database، SQL*Plus، انواع داده، PL/SQL و مدیریت» مشخص کنید.", "Oracle Data Types: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT 'NUMBER, VARCHAR2, DATE, TIMESTAMP, CLOB, BLOB' AS oracle_types FROM dual;",
        "data_types\nOracle data types",
        "در Oracle به مدل اسکیما/کاربر، نوع‌های داده، PL/SQL و برنامهٔ اجرا توجه کنید.",
        "sql");

    add(1407,
        "NUMBER",
        "در این درس موضوع «NUMBER» را در بخش «Oracle Database، SQL*Plus، انواع داده، PL/SQL و مدیریت» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["NUMBER: مفهوم اصلی و کاربرد آن را در «Oracle Database، SQL*Plus، انواع داده، PL/SQL و مدیریت» مشخص کنید.", "NUMBER: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT CAST(12345.678 AS NUMBER(10, 3)) AS number_value FROM dual;",
        "number\nNUMBER(p, s) stores exact numeric values",
        "در Oracle به مدل اسکیما/کاربر، نوع‌های داده، PL/SQL و برنامهٔ اجرا توجه کنید.",
        "sql");

    add(1408,
        "VARCHAR2 and NVARCHAR2",
        "در این درس موضوع «VARCHAR2 and NVARCHAR2» را در بخش «Oracle Database، SQL*Plus، انواع داده، PL/SQL و مدیریت» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["VARCHAR2 and NVARCHAR2: مفهوم اصلی و کاربرد آن را در «Oracle Database، SQL*Plus، انواع داده، PL/SQL و مدیریت» مشخص کنید.", "VARCHAR2 and NVARCHAR2: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TABLE items (id NUMBER, name VARCHAR2(100), code NVARCHAR2(20));",
        "varchar2\nVARCHAR2 stores variable-length characters",
        "در Oracle به مدل اسکیما/کاربر، نوع‌های داده، PL/SQL و برنامهٔ اجرا توجه کنید.",
        "sql");

    add(1409,
        "CLOB and BLOB",
        "در این درس موضوع «CLOB and BLOB» را در بخش «Oracle Database، SQL*Plus، انواع داده، PL/SQL و مدیریت» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["CLOB and BLOB: مفهوم اصلی و کاربرد آن را در «Oracle Database، SQL*Plus، انواع داده، PL/SQL و مدیریت» مشخص کنید.", "CLOB and BLOB: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TABLE docs (body CLOB, payload BLOB);",
        "clob_blob\nCLOB for large text, BLOB for large binary",
        "در Oracle به مدل اسکیما/کاربر، نوع‌های داده، PL/SQL و برنامهٔ اجرا توجه کنید.",
        "sql");

    add(1410,
        "Oracle DATE and TIMESTAMP",
        "در این درس موضوع «Oracle DATE and TIMESTAMP» را در بخش «Oracle Database، SQL*Plus، انواع داده، PL/SQL و مدیریت» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Oracle DATE and TIMESTAMP: مفهوم اصلی و کاربرد آن را در «Oracle Database، SQL*Plus، انواع داده، PL/SQL و مدیریت» مشخص کنید.", "Oracle DATE and TIMESTAMP: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT SYSTIMESTAMP AS ts, CURRENT_DATE AS dt FROM dual;",
        "date_timestamp\nDATE stores date/time; TIMESTAMP adds fractional precision",
        "در Oracle به مدل اسکیما/کاربر، نوع‌های داده، PL/SQL و برنامهٔ اجرا توجه کنید.",
        "sql");

    add(1411,
        "DUAL Table",
        "در این درس موضوع «DUAL Table» را در بخش «Oracle Database، SQL*Plus، انواع داده، PL/SQL و مدیریت» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["DUAL Table: مفهوم اصلی و کاربرد آن را در «Oracle Database، SQL*Plus، انواع داده، PL/SQL و مدیریت» مشخص کنید.", "DUAL Table: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT 'dual rows' AS source, sysdate AS today FROM dual;",
        "dual\nDUAL is a one-row table used in scalar queries",
        "در Oracle به مدل اسکیما/کاربر، نوع‌های داده، PL/SQL و برنامهٔ اجرا توجه کنید.",
        "sql");

    add(1412,
        "Oracle Sequences",
        "در این درس موضوع «Oracle Sequences» را در بخش «Oracle Database، SQL*Plus، انواع داده، PL/SQL و مدیریت» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Oracle Sequences: مفهوم اصلی و کاربرد آن را در «Oracle Database، SQL*Plus، انواع داده، PL/SQL و مدیریت» مشخص کنید.", "Oracle Sequences: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE SEQUENCE order_id_seq START WITH 1 INCREMENT BY 1 NOCACHE;",
        "sequences\nOracle sequences generate numbers",
        "در Oracle به مدل اسکیما/کاربر، نوع‌های داده، PL/SQL و برنامهٔ اجرا توجه کنید.",
        "sql");

    add(1413,
        "Identity Columns in Oracle",
        "در این درس موضوع «Identity Columns in Oracle» را در بخش «Oracle Database، SQL*Plus، انواع داده، PL/SQL و مدیریت» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Identity Columns in Oracle: مفهوم اصلی و کاربرد آن را در «Oracle Database، SQL*Plus، انواع داده، PL/SQL و مدیریت» مشخص کنید.", "Identity Columns in Oracle: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TABLE orders (id NUMBER GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY, amount NUMBER);",
        "identity\nOracle identity columns auto-generate values",
        "در Oracle به مدل اسکیما/کاربر، نوع‌های داده، PL/SQL و برنامهٔ اجرا توجه کنید.",
        "sql");

    add(1414,
        "ROWNUM",
        "در این درس موضوع «ROWNUM» را در بخش «Oracle Database، SQL*Plus، انواع داده، PL/SQL و مدیریت» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["ROWNUM: مفهوم اصلی و کاربرد آن را در «Oracle Database، SQL*Plus، انواع داده، PL/SQL و مدیریت» مشخص کنید.", "ROWNUM: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT * FROM customers WHERE ROWNUM <= 2;",
        "rownum\nROWNUM limits rows before ORDER BY is applied",
        "در Oracle به مدل اسکیما/کاربر، نوع‌های داده، PL/SQL و برنامهٔ اجرا توجه کنید.",
        "sql");

    add(1415,
        "FETCH FIRST and OFFSET",
        "در این درس موضوع «FETCH FIRST and OFFSET» را در بخش «Oracle Database، SQL*Plus، انواع داده، PL/SQL و مدیریت» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["FETCH FIRST and OFFSET: مفهوم اصلی و کاربرد آن را در «Oracle Database، SQL*Plus، انواع داده، PL/SQL و مدیریت» مشخص کنید.", "FETCH FIRST and OFFSET: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT name FROM customers ORDER BY id FETCH FIRST 2 ROWS ONLY;",
        "fetch_first\nOracle 12c+ supports FETCH FIRST/OFFSET",
        "در Oracle به مدل اسکیما/کاربر، نوع‌های داده، PL/SQL و برنامهٔ اجرا توجه کنید.",
        "sql");

    add(1416,
        "CONNECT BY and Hierarchical Queries",
        "در این درس موضوع «CONNECT BY and Hierarchical Queries» را در بخش «Oracle Database، SQL*Plus، انواع داده، PL/SQL و مدیریت» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["CONNECT BY and Hierarchical Queries: مفهوم اصلی و کاربرد آن را در «Oracle Database، SQL*Plus، انواع داده، PL/SQL و مدیریت» مشخص کنید.", "CONNECT BY and Hierarchical Queries: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT employee_id, manager_id, LEVEL FROM employees START WITH manager_id IS NULL CONNECT BY PRIOR employee_id = manager_id;",
        "connect_by\nhierarchical query uses START WITH/CONNECT BY PRIOR",
        "در Oracle به مدل اسکیما/کاربر، نوع‌های داده، PL/SQL و برنامهٔ اجرا توجه کنید.",
        "sql");

    add(1417,
        "NVL() and DECODE()",
        "در این درس موضوع «NVL() and DECODE()» را در بخش «Oracle Database، SQL*Plus، انواع داده، PL/SQL و مدیریت» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["NVL() and DECODE(): مفهوم اصلی و کاربرد آن را در «Oracle Database، SQL*Plus، انواع داده، PL/SQL و مدیریت» مشخص کنید.", "NVL() and DECODE(): نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT NVL(email, 'unknown') AS contact, DECODE(city, 'Tehran', 'capital', 'other') AS city_type FROM customers;",
        "nvl_decode\nNVL replaces NULL; DECODE is shorthand CASE",
        "در Oracle به مدل اسکیما/کاربر، نوع‌های داده، PL/SQL و برنامهٔ اجرا توجه کنید.",
        "sql");

    add(1418,
        "PL/SQL Procedures, Functions and Packages",
        "در این درس موضوع «PL/SQL Procedures, Functions and Packages» را در بخش «Oracle Database، SQL*Plus، انواع داده، PL/SQL و مدیریت» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["PL/SQL Procedures, Functions and Packages: مفهوم اصلی و کاربرد آن را در «Oracle Database، SQL*Plus، انواع داده، PL/SQL و مدیریت» مشخص کنید.", "PL/SQL Procedures, Functions and Packages: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE OR REPLACE PROCEDURE mark_paid(p_id NUMBER) AS BEGIN UPDATE orders SET status = 'paid' WHERE id = p_id; END;",
        "plsql\nPL/SQL procedures, functions and packages",
        "در Oracle به مدل اسکیما/کاربر، نوع‌های داده، PL/SQL و برنامهٔ اجرا توجه کنید.",
        "sql");

    add(1419,
        "REF CURSOR and Materialized Views",
        "در این درس موضوع «REF CURSOR and Materialized Views» را در بخش «Oracle Database، SQL*Plus، انواع داده، PL/SQL و مدیریت» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["REF CURSOR and Materialized Views: مفهوم اصلی و کاربرد آن را در «Oracle Database، SQL*Plus، انواع داده، PL/SQL و مدیریت» مشخص کنید.", "REF CURSOR and Materialized Views: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE MATERIALIZED VIEW sales_summary AS\nSELECT customer_id, SUM(amount) AS total FROM orders GROUP BY customer_id;\n\nDECLARE\n    TYPE order_cursor IS REF CURSOR;\n    c order_cursor;\nBEGIN\n    OPEN c FOR SELECT * FROM sales_summary;\n    CLOSE c;\nEND;",
        "ref_cursor_mview\nREF CURSOR returns result sets; materialized views store query results",
        "در Oracle به مدل اسکیما/کاربر، نوع‌های داده، PL/SQL و برنامهٔ اجرا توجه کنید.",
        "sql");

    add(1420,
        "Flashback Technology and Execution Plans",
        "در این درس موضوع «Flashback Technology and Execution Plans» را در بخش «Oracle Database، SQL*Plus، انواع داده، PL/SQL و مدیریت» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Flashback Technology and Execution Plans: مفهوم اصلی و کاربرد آن را در «Oracle Database، SQL*Plus، انواع داده، PL/SQL و مدیریت» مشخص کنید.", "Flashback Technology and Execution Plans: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT original_amount FROM orders AS OF TIMESTAMP (SYSTIMESTAMP - INTERVAL '10' MINUTE) WHERE id = 1;\nEXPLAIN PLAN FOR SELECT * FROM orders WHERE id = 1;\nSELECT * FROM TABLE(DBMS_XPLAN.DISPLAY);",
        "flashback_plans\nFlashback recovers previous row versions; EXPLAIN PLAN shows plan",
        "در Oracle به مدل اسکیما/کاربر، نوع‌های داده، PL/SQL و برنامهٔ اجرا توجه کنید.",
        "sql");

})();
