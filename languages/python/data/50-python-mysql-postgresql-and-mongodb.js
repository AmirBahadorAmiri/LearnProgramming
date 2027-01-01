(function () {
    const add = pythonGroup("50. Python MySQL, PostgreSQL and MongoDB");

    add(1471,
        "Python MySQL Integration",
        "در این درس موضوع «Python MySQL Integration» را در بخش «MySQL، PostgreSQL و MongoDB» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Python MySQL Integration: جایگاه و کاربرد این موضوع را در «MySQL، PostgreSQL و MongoDB» تشخیص دهید.", "Python MySQL Integration: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: MySQL، PostgreSQL و MongoDB را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import mysql.connector\n\nconnection = mysql.connector.connect(\n    host=\"localhost\", user=\"app\", password=\"secret\", database=\"shop\"\n)\ncursor = connection.cursor()\ncursor.execute(\"SELECT DATABASE()\")\nprint(cursor.fetchone())\nconnection.close()",
        "خروجی نمونه:\n('shop',)",
        "اعتبارنامه‌ها را از محیط بخوانید، از پارامترهای کوئری استفاده کنید و اتصال‌ها را ببندید.",
        "python");

    add(1472,
        "MySQL Connector",
        "در این درس موضوع «MySQL Connector» را در بخش «MySQL، PostgreSQL و MongoDB» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["MySQL Connector: جایگاه و کاربرد این موضوع را در «MySQL، PostgreSQL و MongoDB» تشخیص دهید.", "MySQL Connector: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: MySQL، PostgreSQL و MongoDB را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import mysql.connector\n\nconnection = mysql.connector.connect(\n    host=\"localhost\", user=\"app\", password=\"secret\", database=\"shop\"\n)\ncursor = connection.cursor()\ncursor.execute(\"SELECT DATABASE()\")\nprint(cursor.fetchone())\nconnection.close()",
        "خروجی نمونه:\n('shop',)",
        "اعتبارنامه‌ها را از محیط بخوانید، از پارامترهای کوئری استفاده کنید و اتصال‌ها را ببندید.",
        "python");

    add(1473,
        "Connecting to MySQL",
        "در این درس موضوع «Connecting to MySQL» را در بخش «MySQL، PostgreSQL و MongoDB» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Connecting to MySQL: جایگاه و کاربرد این موضوع را در «MySQL، PostgreSQL و MongoDB» تشخیص دهید.", "Connecting to MySQL: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: MySQL، PostgreSQL و MongoDB را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import mysql.connector\n\nconnection = mysql.connector.connect(\n    host=\"localhost\", user=\"app\", password=\"secret\", database=\"shop\"\n)\ncursor = connection.cursor()\ncursor.execute(\"SELECT DATABASE()\")\nprint(cursor.fetchone())\nconnection.close()",
        "خروجی نمونه:\n('shop',)",
        "اعتبارنامه‌ها را از محیط بخوانید، از پارامترهای کوئری استفاده کنید و اتصال‌ها را ببندید.",
        "python");

    add(1474,
        "Creating MySQL Databases",
        "در این درس موضوع «Creating MySQL Databases» را در بخش «MySQL، PostgreSQL و MongoDB» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Creating MySQL Databases: جایگاه و کاربرد این موضوع را در «MySQL، PostgreSQL و MongoDB» تشخیص دهید.", "Creating MySQL Databases: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: MySQL، PostgreSQL و MongoDB را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import mysql.connector\n\nconnection = mysql.connector.connect(\n    host=\"localhost\", user=\"app\", password=\"secret\", database=\"shop\"\n)\ncursor = connection.cursor()\ncursor.execute(\"SELECT DATABASE()\")\nprint(cursor.fetchone())\nconnection.close()",
        "خروجی نمونه:\n('shop',)",
        "اعتبارنامه‌ها را از محیط بخوانید، از پارامترهای کوئری استفاده کنید و اتصال‌ها را ببندید.",
        "python");

    add(1475,
        "Creating Tables",
        "در این درس موضوع «Creating Tables» را در بخش «MySQL، PostgreSQL و MongoDB» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Creating Tables: جایگاه و کاربرد این موضوع را در «MySQL، PostgreSQL و MongoDB» تشخیص دهید.", "Creating Tables: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: MySQL، PostgreSQL و MongoDB را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import mysql.connector\n\nconnection = mysql.connector.connect(host=\"localhost\", user=\"app\", password=\"secret\", database=\"shop\")\ncursor = connection.cursor()\ncursor.execute(\"\"\"\nCREATE TABLE IF NOT EXISTS users (\n    id INT AUTO_INCREMENT PRIMARY KEY,\n    name VARCHAR(100) NOT NULL\n)\n\"\"\")\nprint(\"table ready\")\nconnection.close()",
        "خروجی نمونه:\ntable ready",
        "اعتبارنامه‌ها را از محیط بخوانید، از پارامترهای کوئری استفاده کنید و اتصال‌ها را ببندید.",
        "python");

    add(1476,
        "Inserting Records",
        "در این درس موضوع «Inserting Records» را در بخش «MySQL، PostgreSQL و MongoDB» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Inserting Records: جایگاه و کاربرد این موضوع را در «MySQL، PostgreSQL و MongoDB» تشخیص دهید.", "Inserting Records: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: MySQL، PostgreSQL و MongoDB را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import mysql.connector\n\nconnection = mysql.connector.connect(host=\"localhost\", user=\"app\", password=\"secret\", database=\"shop\")\ncursor = connection.cursor()\ncursor.execute(\"INSERT INTO users (name) VALUES (%s)\", (\"Sara\",)); connection.commit()\nprint(cursor.lastrowid)\nconnection.close()",
        "خروجی نمونه:\n1",
        "اعتبارنامه‌ها را از محیط بخوانید، از پارامترهای کوئری استفاده کنید و اتصال‌ها را ببندید.",
        "python");

    add(1477,
        "Selecting Records",
        "در این درس موضوع «Selecting Records» را در بخش «MySQL، PostgreSQL و MongoDB» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Selecting Records: جایگاه و کاربرد این موضوع را در «MySQL، PostgreSQL و MongoDB» تشخیص دهید.", "Selecting Records: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: MySQL، PostgreSQL و MongoDB را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import mysql.connector\n\nconnection = mysql.connector.connect(host=\"localhost\", user=\"app\", password=\"secret\", database=\"shop\")\ncursor = connection.cursor()\ncursor.execute(\"SELECT id, name FROM users ORDER BY id\"); print(cursor.fetchall())\nconnection.close()",
        "خروجی نمونه:\n[('Sara', 100)]",
        "اعتبارنامه‌ها را از محیط بخوانید، از پارامترهای کوئری استفاده کنید و اتصال‌ها را ببندید.",
        "python");

    add(1478,
        "Filtering Records",
        "در این درس موضوع «Filtering Records» را در بخش «MySQL، PostgreSQL و MongoDB» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Filtering Records: جایگاه و کاربرد این موضوع را در «MySQL، PostgreSQL و MongoDB» تشخیص دهید.", "Filtering Records: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: MySQL، PostgreSQL و MongoDB را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import mysql.connector\n\nconnection = mysql.connector.connect(host=\"localhost\", user=\"app\", password=\"secret\", database=\"shop\")\ncursor = connection.cursor()\ncursor.execute(\"SELECT name FROM users WHERE id > %s\", (1,)); print(cursor.fetchall())\nconnection.close()",
        "خروجی نمونه:\n[('Mina',)]",
        "اعتبارنامه‌ها را از محیط بخوانید، از پارامترهای کوئری استفاده کنید و اتصال‌ها را ببندید.",
        "python");

    add(1479,
        "Updating Records",
        "در این درس موضوع «Updating Records» را در بخش «MySQL، PostgreSQL و MongoDB» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Updating Records: جایگاه و کاربرد این موضوع را در «MySQL، PostgreSQL و MongoDB» تشخیص دهید.", "Updating Records: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: MySQL، PostgreSQL و MongoDB را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import mysql.connector\n\nconnection = mysql.connector.connect(host=\"localhost\", user=\"app\", password=\"secret\", database=\"shop\")\ncursor = connection.cursor()\ncursor.execute(\"UPDATE users SET name = %s WHERE id = %s\", (\"Ali\", 2)); connection.commit()\nprint(cursor.rowcount)\nconnection.close()",
        "خروجی نمونه:\n1",
        "اعتبارنامه‌ها را از محیط بخوانید، از پارامترهای کوئری استفاده کنید و اتصال‌ها را ببندید.",
        "python");

    add(1480,
        "Deleting Records",
        "در این درس موضوع «Deleting Records» را در بخش «MySQL، PostgreSQL و MongoDB» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Deleting Records: جایگاه و کاربرد این موضوع را در «MySQL، PostgreSQL و MongoDB» تشخیص دهید.", "Deleting Records: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: MySQL، PostgreSQL و MongoDB را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import mysql.connector\n\nconnection = mysql.connector.connect(host=\"localhost\", user=\"app\", password=\"secret\", database=\"shop\")\ncursor = connection.cursor()\ncursor.execute(\"DELETE FROM users WHERE id = %s\", (2,)); connection.commit()\nprint(cursor.rowcount)\nconnection.close()",
        "خروجی نمونه:\n1",
        "اعتبارنامه‌ها را از محیط بخوانید، از پارامترهای کوئری استفاده کنید و اتصال‌ها را ببندید.",
        "python");

    add(1481,
        "SQL Joins with Python",
        "در این درس موضوع «SQL Joins with Python» را در بخش «MySQL، PostgreSQL و MongoDB» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["SQL Joins with Python: جایگاه و کاربرد این موضوع را در «MySQL، PostgreSQL و MongoDB» تشخیص دهید.", "SQL Joins with Python: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: MySQL، PostgreSQL و MongoDB را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import mysql.connector\n\nconnection = mysql.connector.connect(host=\"localhost\", user=\"app\", password=\"secret\", database=\"shop\")\ncursor = connection.cursor()\ncursor.execute(\"SELECT u.name, SUM(o.total) FROM users u JOIN orders o ON u.id = o.user_id GROUP BY u.id\"); print(cursor.fetchall())\nconnection.close()",
        "خروجی نمونه:\n[('Sara', 100)]",
        "اعتبارنامه‌ها را از محیط بخوانید، از پارامترهای کوئری استفاده کنید و اتصال‌ها را ببندید.",
        "python");

    add(1482,
        "MySQL Transactions",
        "در این درس موضوع «MySQL Transactions» را در بخش «MySQL، PostgreSQL و MongoDB» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["MySQL Transactions: جایگاه و کاربرد این موضوع را در «MySQL، PostgreSQL و MongoDB» تشخیص دهید.", "MySQL Transactions: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: MySQL، PostgreSQL و MongoDB را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import mysql.connector\n\nconnection = mysql.connector.connect(host=\"localhost\", user=\"app\", password=\"secret\", database=\"shop\")\ntry:\n    connection.start_transaction()\n    with connection.cursor() as cursor:\n        cursor.execute(\"UPDATE accounts SET balance = balance - 50 WHERE id = %s\", (1,))\n    connection.commit()\nexcept mysql.connector.Error as exc:\n    connection.rollback()\n    print(\"mysql error:\", exc.errno)\nfinally:\n    connection.close()",
        "خروجی نمونه:\nmysql error: 2003",
        "اعتبارنامه‌ها را از محیط بخوانید، از پارامترهای کوئری استفاده کنید و اتصال‌ها را ببندید.",
        "python");

    add(1483,
        "MySQL Error Handling",
        "در این درس موضوع «MySQL Error Handling» را در بخش «MySQL، PostgreSQL و MongoDB» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["MySQL Error Handling: جایگاه و کاربرد این موضوع را در «MySQL، PostgreSQL و MongoDB» تشخیص دهید.", "MySQL Error Handling: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: MySQL، PostgreSQL و MongoDB را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import mysql.connector\n\nconnection = mysql.connector.connect(host=\"localhost\", user=\"app\", password=\"secret\", database=\"shop\")\ntry:\n    connection.start_transaction()\n    with connection.cursor() as cursor:\n        cursor.execute(\"UPDATE accounts SET balance = balance - 50 WHERE id = %s\", (1,))\n    connection.commit()\nexcept mysql.connector.Error as exc:\n    connection.rollback()\n    print(\"mysql error:\", exc.errno)\nfinally:\n    connection.close()",
        "خروجی نمونه:\nmysql error: 2003",
        "اعتبارنامه‌ها را از محیط بخوانید، از پارامترهای کوئری استفاده کنید و اتصال‌ها را ببندید.",
        "python");

    add(1484,
        "Python PostgreSQL Integration",
        "در این درس موضوع «Python PostgreSQL Integration» را در بخش «MySQL، PostgreSQL و MongoDB» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Python PostgreSQL Integration: جایگاه و کاربرد این موضوع را در «MySQL، PostgreSQL و MongoDB» تشخیص دهید.", "Python PostgreSQL Integration: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: MySQL، PostgreSQL و MongoDB را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import psycopg\n\nwith psycopg.connect(\"dbname=app user=app password=secret host=localhost\") as connection:\n    with connection.cursor() as cursor:\n        cursor.execute(\"SELECT version()\")\n        print(cursor.fetchone()[0].split(\",\")[0])",
        "خروجی نمونه:\nPostgreSQL 16",
        "اعتبارنامه‌ها را از محیط بخوانید، از پارامترهای کوئری استفاده کنید و اتصال‌ها را ببندید.",
        "python");

    add(1485,
        "Psycopg",
        "در این درس موضوع «Psycopg» را در بخش «MySQL، PostgreSQL و MongoDB» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Psycopg: جایگاه و کاربرد این موضوع را در «MySQL، PostgreSQL و MongoDB» تشخیص دهید.", "Psycopg: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: MySQL، PostgreSQL و MongoDB را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import psycopg\n\nwith psycopg.connect(\"dbname=app user=app password=secret host=localhost\") as connection:\n    with connection.cursor() as cursor:\n        cursor.execute(\"SELECT version()\")\n        print(cursor.fetchone()[0].split(\",\")[0])",
        "خروجی نمونه:\nPostgreSQL 16",
        "اعتبارنامه‌ها را از محیط بخوانید، از پارامترهای کوئری استفاده کنید و اتصال‌ها را ببندید.",
        "python");

    add(1486,
        "PostgreSQL Connections",
        "در این درس موضوع «PostgreSQL Connections» را در بخش «MySQL، PostgreSQL و MongoDB» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["PostgreSQL Connections: جایگاه و کاربرد این موضوع را در «MySQL، PostgreSQL و MongoDB» تشخیص دهید.", "PostgreSQL Connections: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: MySQL، PostgreSQL و MongoDB را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import psycopg\n\nwith psycopg.connect(\"dbname=app user=app password=secret host=localhost\") as connection:\n    with connection.cursor() as cursor:\n        cursor.execute(\"SELECT version()\")\n        print(cursor.fetchone()[0].split(\",\")[0])",
        "خروجی نمونه:\nPostgreSQL 16",
        "اعتبارنامه‌ها را از محیط بخوانید، از پارامترهای کوئری استفاده کنید و اتصال‌ها را ببندید.",
        "python");

    add(1487,
        "PostgreSQL CRUD Operations",
        "در این درس موضوع «PostgreSQL CRUD Operations» را در بخش «MySQL، PostgreSQL و MongoDB» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["PostgreSQL CRUD Operations: جایگاه و کاربرد این موضوع را در «MySQL، PostgreSQL و MongoDB» تشخیص دهید.", "PostgreSQL CRUD Operations: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: MySQL، PostgreSQL و MongoDB را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import psycopg\n\nwith psycopg.connect(\"dbname=app user=app password=secret host=localhost\") as connection:\n    with connection.cursor() as cursor:\n        cursor.execute(\"CREATE TABLE IF NOT EXISTS users (id SERIAL PRIMARY KEY, name TEXT)\")\n        cursor.execute(\"INSERT INTO users (name) VALUES (%s) RETURNING id\", (\"Sara\",))\n        print(cursor.fetchone()[0])\n    connection.commit()",
        "خروجی نمونه:\n1",
        "اعتبارنامه‌ها را از محیط بخوانید، از پارامترهای کوئری استفاده کنید و اتصال‌ها را ببندید.",
        "python");

    add(1488,
        "PostgreSQL Transactions",
        "در این درس موضوع «PostgreSQL Transactions» را در بخش «MySQL، PostgreSQL و MongoDB» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["PostgreSQL Transactions: جایگاه و کاربرد این موضوع را در «MySQL، PostgreSQL و MongoDB» تشخیص دهید.", "PostgreSQL Transactions: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: MySQL، PostgreSQL و MongoDB را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import psycopg\n\nwith psycopg.connect(\"dbname=app user=app password=secret host=localhost\") as connection:\n    try:\n        with connection.transaction():\n            connection.execute(\"UPDATE accounts SET balance = balance - 10 WHERE id = 1\")\n        print(\"committed\")\n    except psycopg.Error as exc:\n        print(\"rolled back:\", type(exc).__name__)",
        "خروجی نمونه:\ncommitted",
        "اعتبارنامه‌ها را از محیط بخوانید، از پارامترهای کوئری استفاده کنید و اتصال‌ها را ببندید.",
        "python");

    add(1489,
        "NoSQL Databases",
        "در این درس موضوع «NoSQL Databases» را در بخش «MySQL، PostgreSQL و MongoDB» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["NoSQL Databases: جایگاه و کاربرد این موضوع را در «MySQL، PostgreSQL و MongoDB» تشخیص دهید.", "NoSQL Databases: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: MySQL، PostgreSQL و MongoDB را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from pymongo import MongoClient\n\nclient = MongoClient(\"mongodb://localhost:27017/\")\nprint(client.server_info()[\"version\"] >= \"\")\ndb = client[\"shop\"]\nprint(db.name)",
        "خروجی نمونه:\nTrue\nshop",
        "اعتبارنامه‌ها را از محیط بخوانید، از پارامترهای کوئری استفاده کنید و اتصال‌ها را ببندید.",
        "python");

    add(1490,
        "MongoDB",
        "در این درس موضوع «MongoDB» را در بخش «MySQL، PostgreSQL و MongoDB» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["MongoDB: جایگاه و کاربرد این موضوع را در «MySQL، PostgreSQL و MongoDB» تشخیص دهید.", "MongoDB: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: MySQL، PostgreSQL و MongoDB را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from pymongo import MongoClient\n\nclient = MongoClient(\"mongodb://localhost:27017/\")\nprint(client.server_info()[\"version\"] >= \"\")\ndb = client[\"shop\"]\nprint(db.name)",
        "خروجی نمونه:\nTrue\nshop",
        "اعتبارنامه‌ها را از محیط بخوانید، از پارامترهای کوئری استفاده کنید و اتصال‌ها را ببندید.",
        "python");

    add(1491,
        "PyMongo",
        "در این درس موضوع «PyMongo» را در بخش «MySQL، PostgreSQL و MongoDB» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["PyMongo: جایگاه و کاربرد این موضوع را در «MySQL، PostgreSQL و MongoDB» تشخیص دهید.", "PyMongo: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: MySQL، PostgreSQL و MongoDB را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from pymongo import MongoClient\n\nclient = MongoClient(\"mongodb://localhost:27017/\")\nprint(client.server_info()[\"version\"] >= \"\")\ndb = client[\"shop\"]\nprint(db.name)",
        "خروجی نمونه:\nTrue\nshop",
        "اعتبارنامه‌ها را از محیط بخوانید، از پارامترهای کوئری استفاده کنید و اتصال‌ها را ببندید.",
        "python");

    add(1492,
        "MongoDB Connections",
        "در این درس موضوع «MongoDB Connections» را در بخش «MySQL، PostgreSQL و MongoDB» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["MongoDB Connections: جایگاه و کاربرد این موضوع را در «MySQL، PostgreSQL و MongoDB» تشخیص دهید.", "MongoDB Connections: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: MySQL، PostgreSQL و MongoDB را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from pymongo import MongoClient\n\nclient = MongoClient(\"mongodb://localhost:27017/\")\nprint(client.server_info()[\"version\"] >= \"\")\ndb = client[\"shop\"]\nprint(db.name)",
        "خروجی نمونه:\nTrue\nshop",
        "اعتبارنامه‌ها را از محیط بخوانید، از پارامترهای کوئری استفاده کنید و اتصال‌ها را ببندید.",
        "python");

    add(1493,
        "Creating Databases",
        "در این درس موضوع «Creating Databases» را در بخش «MySQL، PostgreSQL و MongoDB» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Creating Databases: جایگاه و کاربرد این موضوع را در «MySQL، PostgreSQL و MongoDB» تشخیص دهید.", "Creating Databases: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: MySQL، PostgreSQL و MongoDB را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from pymongo import MongoClient\n\nclient = MongoClient(\"mongodb://localhost:27017/\")\ncollection = client[\"shop\"][\"products\"]\ncollection.insert_one({\"name\": \"Book\", \"price\": 20})\nprint(collection.count_documents({}))",
        "خروجی نمونه:\n1",
        "اعتبارنامه‌ها را از محیط بخوانید، از پارامترهای کوئری استفاده کنید و اتصال‌ها را ببندید.",
        "python");

    add(1494,
        "Creating Collections",
        "در این درس موضوع «Creating Collections» را در بخش «MySQL، PostgreSQL و MongoDB» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Creating Collections: جایگاه و کاربرد این موضوع را در «MySQL، PostgreSQL و MongoDB» تشخیص دهید.", "Creating Collections: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: MySQL، PostgreSQL و MongoDB را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from pymongo import MongoClient\n\nclient = MongoClient(\"mongodb://localhost:27017/\")\ncollection = client[\"shop\"][\"products\"]\ncollection.insert_one({\"name\": \"Book\", \"price\": 20})\nprint(collection.count_documents({}))",
        "خروجی نمونه:\n1",
        "اعتبارنامه‌ها را از محیط بخوانید، از پارامترهای کوئری استفاده کنید و اتصال‌ها را ببندید.",
        "python");

    add(1495,
        "Inserting Documents",
        "در این درس موضوع «Inserting Documents» را در بخش «MySQL، PostgreSQL و MongoDB» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Inserting Documents: جایگاه و کاربرد این موضوع را در «MySQL، PostgreSQL و MongoDB» تشخیص دهید.", "Inserting Documents: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: MySQL، PostgreSQL و MongoDB را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from pymongo import MongoClient\n\ncollection = MongoClient(\"mongodb://localhost:27017/\")[\"shop\"][\"products\"]\nresult = collection.insert_many([{\"name\": \"Book\", \"price\": 20}, {\"name\": \"Pen\", \"price\": 2}])\nprint(len(result.inserted_ids))",
        "خروجی نمونه:\n2",
        "اعتبارنامه‌ها را از محیط بخوانید، از پارامترهای کوئری استفاده کنید و اتصال‌ها را ببندید.",
        "python");

    add(1496,
        "Finding Documents",
        "در این درس موضوع «Finding Documents» را در بخش «MySQL، PostgreSQL و MongoDB» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Finding Documents: جایگاه و کاربرد این موضوع را در «MySQL، PostgreSQL و MongoDB» تشخیص دهید.", "Finding Documents: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: MySQL، PostgreSQL و MongoDB را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from pymongo import MongoClient\n\ncollection = MongoClient(\"mongodb://localhost:27017/\")[\"shop\"][\"products\"]\nfor doc in collection.find({\"price\": {\"$lt\": 10}}, {\"_id\": 0}).sort(\"price\", 1):\n    print(doc)",
        "خروجی نمونه:\n{'name': 'Pen', 'price': 2}",
        "اعتبارنامه‌ها را از محیط بخوانید، از پارامترهای کوئری استفاده کنید و اتصال‌ها را ببندید.",
        "python");

    add(1497,
        "Updating Documents",
        "در این درس موضوع «Updating Documents» را در بخش «MySQL، PostgreSQL و MongoDB» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Updating Documents: جایگاه و کاربرد این موضوع را در «MySQL، PostgreSQL و MongoDB» تشخیص دهید.", "Updating Documents: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: MySQL، PostgreSQL و MongoDB را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from pymongo import MongoClient\n\ncollection = MongoClient(\"mongodb://localhost:27017/\")[\"shop\"][\"products\"]\nresult = collection.update_one({\"name\": \"Book\"}, {\"$set\": {\"price\": 25}})\nprint(result.modified_count)",
        "خروجی نمونه:\n1",
        "اعتبارنامه‌ها را از محیط بخوانید، از پارامترهای کوئری استفاده کنید و اتصال‌ها را ببندید.",
        "python");

    add(1498,
        "Deleting Documents",
        "در این درس موضوع «Deleting Documents» را در بخش «MySQL، PostgreSQL و MongoDB» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Deleting Documents: جایگاه و کاربرد این موضوع را در «MySQL، PostgreSQL و MongoDB» تشخیص دهید.", "Deleting Documents: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: MySQL، PostgreSQL و MongoDB را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from pymongo import MongoClient\n\ncollection = MongoClient(\"mongodb://localhost:27017/\")[\"shop\"][\"products\"]\nresult = collection.delete_one({\"name\": \"Pen\"})\nprint(result.deleted_count)",
        "خروجی نمونه:\n1",
        "اعتبارنامه‌ها را از محیط بخوانید، از پارامترهای کوئری استفاده کنید و اتصال‌ها را ببندید.",
        "python");

    add(1499,
        "MongoDB Queries",
        "در این درس موضوع «MongoDB Queries» را در بخش «MySQL، PostgreSQL و MongoDB» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["MongoDB Queries: جایگاه و کاربرد این موضوع را در «MySQL، PostgreSQL و MongoDB» تشخیص دهید.", "MongoDB Queries: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: MySQL، PostgreSQL و MongoDB را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from pymongo import MongoClient\n\ncollection = MongoClient(\"mongodb://localhost:27017/\")[\"shop\"][\"products\"]\nfor doc in collection.find({\"price\": {\"$lt\": 10}}, {\"_id\": 0}).sort(\"price\", 1):\n    print(doc)",
        "خروجی نمونه:\n{'name': 'Pen', 'price': 2}",
        "اعتبارنامه‌ها را از محیط بخوانید، از پارامترهای کوئری استفاده کنید و اتصال‌ها را ببندید.",
        "python");

    add(1500,
        "MongoDB Aggregation",
        "در این درس موضوع «MongoDB Aggregation» را در بخش «MySQL، PostgreSQL و MongoDB» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["MongoDB Aggregation: جایگاه و کاربرد این موضوع را در «MySQL، PostgreSQL و MongoDB» تشخیص دهید.", "MongoDB Aggregation: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: MySQL، PostgreSQL و MongoDB را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from pymongo import MongoClient\n\ncollection = MongoClient(\"mongodb://localhost:27017/\")[\"shop\"][\"orders\"]\npipeline = [\n    {\"$group\": {\"_id\": \"$category\", \"total\": {\"$sum\": \"$amount\"}}},\n    {\"$sort\": {\"total\": -1}},\n]\nfor row in collection.aggregate(pipeline):\n    print(row)",
        "خروجی نمونه:\n{'_id': 'books', 'total': 120}",
        "اعتبارنامه‌ها را از محیط بخوانید، از پارامترهای کوئری استفاده کنید و اتصال‌ها را ببندید.",
        "python");

})();
