(function () {
    const add = pythonGroup("49. Python Database Programming with SQLite");

    add(1441,
        "Introduction to Databases",
        "در این درس موضوع «Introduction to Databases» را در بخش «sqlite3، تراکنش، کوئری پارامتری و پروژه» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Introduction to Databases: جایگاه و کاربرد این موضوع را در «sqlite3، تراکنش، کوئری پارامتری و پروژه» تشخیص دهید.", "Introduction to Databases: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: sqlite3، تراکنش، کوئری پارامتری و پروژه را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import sqlite3\n\nconnection = sqlite3.connect(\":memory:\")\ncursor = connection.cursor()\ncursor.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT)\")\nprint(type(connection).__name__, type(cursor).__name__)\nconnection.close()",
        "خروجی نمونه:\nConnection Cursor",
        "برای جلوگیری از SQL Injection همیشه از کوئری پارامتری استفاده کنید و تراکنش‌ها را درست مدیریت نمایید.",
        "python");

    add(1442,
        "Relational Databases",
        "در این درس موضوع «Relational Databases» را در بخش «sqlite3، تراکنش، کوئری پارامتری و پروژه» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Relational Databases: جایگاه و کاربرد این موضوع را در «sqlite3، تراکنش، کوئری پارامتری و پروژه» تشخیص دهید.", "Relational Databases: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: sqlite3، تراکنش، کوئری پارامتری و پروژه را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import sqlite3\n\nconnection = sqlite3.connect(\":memory:\")\ncursor = connection.cursor()\ncursor.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT)\")\nprint(type(connection).__name__, type(cursor).__name__)\nconnection.close()",
        "خروجی نمونه:\nConnection Cursor",
        "برای جلوگیری از SQL Injection همیشه از کوئری پارامتری استفاده کنید و تراکنش‌ها را درست مدیریت نمایید.",
        "python");

    add(1443,
        "SQL Fundamentals",
        "در این درس موضوع «SQL Fundamentals» را در بخش «sqlite3، تراکنش، کوئری پارامتری و پروژه» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["SQL Fundamentals: جایگاه و کاربرد این موضوع را در «sqlite3، تراکنش، کوئری پارامتری و پروژه» تشخیص دهید.", "SQL Fundamentals: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: sqlite3، تراکنش، کوئری پارامتری و پروژه را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import sqlite3\n\nconnection = sqlite3.connect(\":memory:\")\ncursor = connection.cursor()\ncursor.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT)\")\nprint(type(connection).__name__, type(cursor).__name__)\nconnection.close()",
        "خروجی نمونه:\nConnection Cursor",
        "برای جلوگیری از SQL Injection همیشه از کوئری پارامتری استفاده کنید و تراکنش‌ها را درست مدیریت نمایید.",
        "python");

    add(1444,
        "SQLite",
        "در این درس موضوع «SQLite» را در بخش «sqlite3، تراکنش، کوئری پارامتری و پروژه» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["SQLite: جایگاه و کاربرد این موضوع را در «sqlite3، تراکنش، کوئری پارامتری و پروژه» تشخیص دهید.", "SQLite: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: sqlite3، تراکنش، کوئری پارامتری و پروژه را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import sqlite3\n\nconnection = sqlite3.connect(\":memory:\")\ncursor = connection.cursor()\ncursor.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT)\")\nprint(type(connection).__name__, type(cursor).__name__)\nconnection.close()",
        "خروجی نمونه:\nConnection Cursor",
        "برای جلوگیری از SQL Injection همیشه از کوئری پارامتری استفاده کنید و تراکنش‌ها را درست مدیریت نمایید.",
        "python");

    add(1445,
        "sqlite3 Module",
        "در این درس موضوع «sqlite3 Module» را در بخش «sqlite3، تراکنش، کوئری پارامتری و پروژه» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["sqlite3 Module: جایگاه و کاربرد این موضوع را در «sqlite3، تراکنش، کوئری پارامتری و پروژه» تشخیص دهید.", "sqlite3 Module: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: sqlite3، تراکنش، کوئری پارامتری و پروژه را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import sqlite3\n\nconnection = sqlite3.connect(\":memory:\")\ncursor = connection.cursor()\ncursor.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT)\")\nprint(type(connection).__name__, type(cursor).__name__)\nconnection.close()",
        "خروجی نمونه:\nConnection Cursor",
        "برای جلوگیری از SQL Injection همیشه از کوئری پارامتری استفاده کنید و تراکنش‌ها را درست مدیریت نمایید.",
        "python");

    add(1446,
        "Connecting to SQLite",
        "در این درس موضوع «Connecting to SQLite» را در بخش «sqlite3، تراکنش، کوئری پارامتری و پروژه» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Connecting to SQLite: جایگاه و کاربرد این موضوع را در «sqlite3، تراکنش، کوئری پارامتری و پروژه» تشخیص دهید.", "Connecting to SQLite: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: sqlite3، تراکنش، کوئری پارامتری و پروژه را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import sqlite3\n\nconnection = sqlite3.connect(\":memory:\")\ncursor = connection.cursor()\ncursor.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT)\")\nprint(type(connection).__name__, type(cursor).__name__)\nconnection.close()",
        "خروجی نمونه:\nConnection Cursor",
        "برای جلوگیری از SQL Injection همیشه از کوئری پارامتری استفاده کنید و تراکنش‌ها را درست مدیریت نمایید.",
        "python");

    add(1447,
        "Creating Databases",
        "در این درس موضوع «Creating Databases» را در بخش «sqlite3، تراکنش، کوئری پارامتری و پروژه» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Creating Databases: جایگاه و کاربرد این موضوع را در «sqlite3، تراکنش، کوئری پارامتری و پروژه» تشخیص دهید.", "Creating Databases: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: sqlite3، تراکنش، کوئری پارامتری و پروژه را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import sqlite3\n\nconnection = sqlite3.connect(\":memory:\")\ncursor = connection.cursor()\ncursor.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT)\")\nprint(type(connection).__name__, type(cursor).__name__)\nconnection.close()",
        "خروجی نمونه:\nConnection Cursor",
        "برای جلوگیری از SQL Injection همیشه از کوئری پارامتری استفاده کنید و تراکنش‌ها را درست مدیریت نمایید.",
        "python");

    add(1448,
        "Database Connections",
        "در این درس موضوع «Database Connections» را در بخش «sqlite3، تراکنش، کوئری پارامتری و پروژه» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Database Connections: جایگاه و کاربرد این موضوع را در «sqlite3، تراکنش، کوئری پارامتری و پروژه» تشخیص دهید.", "Database Connections: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: sqlite3، تراکنش، کوئری پارامتری و پروژه را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import sqlite3\n\nconnection = sqlite3.connect(\":memory:\")\ncursor = connection.cursor()\ncursor.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT)\")\nprint(type(connection).__name__, type(cursor).__name__)\nconnection.close()",
        "خروجی نمونه:\nConnection Cursor",
        "برای جلوگیری از SQL Injection همیشه از کوئری پارامتری استفاده کنید و تراکنش‌ها را درست مدیریت نمایید.",
        "python");

    add(1449,
        "Database Cursors",
        "در این درس موضوع «Database Cursors» را در بخش «sqlite3، تراکنش، کوئری پارامتری و پروژه» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Database Cursors: جایگاه و کاربرد این موضوع را در «sqlite3، تراکنش، کوئری پارامتری و پروژه» تشخیص دهید.", "Database Cursors: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: sqlite3، تراکنش، کوئری پارامتری و پروژه را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import sqlite3\n\nconnection = sqlite3.connect(\":memory:\")\ncursor = connection.cursor()\ncursor.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT)\")\nprint(type(connection).__name__, type(cursor).__name__)\nconnection.close()",
        "خروجی نمونه:\nConnection Cursor",
        "برای جلوگیری از SQL Injection همیشه از کوئری پارامتری استفاده کنید و تراکنش‌ها را درست مدیریت نمایید.",
        "python");

    add(1450,
        "Executing SQL Queries",
        "در این درس موضوع «Executing SQL Queries» را در بخش «sqlite3، تراکنش، کوئری پارامتری و پروژه» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Executing SQL Queries: جایگاه و کاربرد این موضوع را در «sqlite3، تراکنش، کوئری پارامتری و پروژه» تشخیص دهید.", "Executing SQL Queries: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: sqlite3، تراکنش، کوئری پارامتری و پروژه را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import sqlite3\n\nwith sqlite3.connect(\":memory:\") as connection:\n    connection.execute(\"CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, price REAL)\")\n    tables = connection.execute(\"SELECT name FROM sqlite_master WHERE type='table'\").fetchall()\n    print(tables)",
        "خروجی نمونه:\n[('products',)]",
        "برای جلوگیری از SQL Injection همیشه از کوئری پارامتری استفاده کنید و تراکنش‌ها را درست مدیریت نمایید.",
        "python");

    add(1451,
        "Creating Tables",
        "در این درس موضوع «Creating Tables» را در بخش «sqlite3، تراکنش، کوئری پارامتری و پروژه» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Creating Tables: جایگاه و کاربرد این موضوع را در «sqlite3، تراکنش، کوئری پارامتری و پروژه» تشخیص دهید.", "Creating Tables: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: sqlite3، تراکنش، کوئری پارامتری و پروژه را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import sqlite3\n\nwith sqlite3.connect(\":memory:\") as connection:\n    connection.execute(\"CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, price REAL)\")\n    tables = connection.execute(\"SELECT name FROM sqlite_master WHERE type='table'\").fetchall()\n    print(tables)",
        "خروجی نمونه:\n[('products',)]",
        "برای جلوگیری از SQL Injection همیشه از کوئری پارامتری استفاده کنید و تراکنش‌ها را درست مدیریت نمایید.",
        "python");

    add(1452,
        "Inserting Records",
        "در این درس موضوع «Inserting Records» را در بخش «sqlite3، تراکنش، کوئری پارامتری و پروژه» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Inserting Records: جایگاه و کاربرد این موضوع را در «sqlite3، تراکنش، کوئری پارامتری و پروژه» تشخیص دهید.", "Inserting Records: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: sqlite3، تراکنش، کوئری پارامتری و پروژه را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import sqlite3\n\nwith sqlite3.connect(\":memory:\") as connection:\n    connection.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT)\")\n    connection.execute(\"INSERT INTO users (name) VALUES (?)\", (\"Sara\",))\n    connection.execute(\"INSERT INTO users (name) VALUES (?)\", (\"Ali\",))\n    print(connection.total_changes)",
        "خروجی نمونه:\n2",
        "برای جلوگیری از SQL Injection همیشه از کوئری پارامتری استفاده کنید و تراکنش‌ها را درست مدیریت نمایید.",
        "python");

    add(1453,
        "Selecting Records",
        "در این درس موضوع «Selecting Records» را در بخش «sqlite3، تراکنش، کوئری پارامتری و پروژه» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Selecting Records: جایگاه و کاربرد این موضوع را در «sqlite3، تراکنش، کوئری پارامتری و پروژه» تشخیص دهید.", "Selecting Records: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: sqlite3، تراکنش، کوئری پارامتری و پروژه را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import sqlite3\n\nwith sqlite3.connect(\":memory:\") as connection:\n    connection.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, age INTEGER)\")\n    connection.executemany(\"INSERT INTO users (name, age) VALUES (?, ?)\", [(\"Sara\", 25), (\"Ali\", 17), (\"Mina\", 30)])\n    rows = connection.execute(\"SELECT name, age FROM users WHERE age >= ? ORDER BY age DESC\", (18,)).fetchall()\n    print(rows)",
        "خروجی نمونه:\n[('Mina', 30), ('Sara', 25)]",
        "برای جلوگیری از SQL Injection همیشه از کوئری پارامتری استفاده کنید و تراکنش‌ها را درست مدیریت نمایید.",
        "python");

    add(1454,
        "Updating Records",
        "در این درس موضوع «Updating Records» را در بخش «sqlite3، تراکنش، کوئری پارامتری و پروژه» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Updating Records: جایگاه و کاربرد این موضوع را در «sqlite3، تراکنش، کوئری پارامتری و پروژه» تشخیص دهید.", "Updating Records: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: sqlite3، تراکنش، کوئری پارامتری و پروژه را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import sqlite3\n\nwith sqlite3.connect(\":memory:\") as connection:\n    connection.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT)\")\n    connection.execute(\"INSERT INTO users (name) VALUES (?)\", (\"Sara\",))\n    connection.execute(\"UPDATE users SET name = ? WHERE id = ?\", (\"Sara Ahmadi\", 1))\n    print(connection.execute(\"SELECT name FROM users WHERE id = 1\").fetchone()[0])",
        "خروجی نمونه:\nSara Ahmadi",
        "برای جلوگیری از SQL Injection همیشه از کوئری پارامتری استفاده کنید و تراکنش‌ها را درست مدیریت نمایید.",
        "python");

    add(1455,
        "Deleting Records",
        "در این درس موضوع «Deleting Records» را در بخش «sqlite3، تراکنش، کوئری پارامتری و پروژه» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Deleting Records: جایگاه و کاربرد این موضوع را در «sqlite3، تراکنش، کوئری پارامتری و پروژه» تشخیص دهید.", "Deleting Records: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: sqlite3، تراکنش، کوئری پارامتری و پروژه را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import sqlite3\n\nwith sqlite3.connect(\":memory:\") as connection:\n    connection.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT)\")\n    connection.executemany(\"INSERT INTO users (name) VALUES (?)\", [(\"Sara\",), (\"Ali\",)])\n    connection.execute(\"DELETE FROM users WHERE name = ?\", (\"Ali\",))\n    print(connection.execute(\"SELECT COUNT(*) FROM users\").fetchone()[0])",
        "خروجی نمونه:\n1",
        "برای جلوگیری از SQL Injection همیشه از کوئری پارامتری استفاده کنید و تراکنش‌ها را درست مدیریت نمایید.",
        "python");

    add(1456,
        "Filtering Records",
        "در این درس موضوع «Filtering Records» را در بخش «sqlite3، تراکنش، کوئری پارامتری و پروژه» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Filtering Records: جایگاه و کاربرد این موضوع را در «sqlite3، تراکنش، کوئری پارامتری و پروژه» تشخیص دهید.", "Filtering Records: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: sqlite3، تراکنش، کوئری پارامتری و پروژه را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import sqlite3\n\nwith sqlite3.connect(\":memory:\") as connection:\n    connection.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, age INTEGER)\")\n    connection.executemany(\"INSERT INTO users (name, age) VALUES (?, ?)\", [(\"Sara\", 25), (\"Ali\", 17), (\"Mina\", 30)])\n    rows = connection.execute(\"SELECT name, age FROM users WHERE age >= ? ORDER BY age DESC\", (18,)).fetchall()\n    print(rows)",
        "خروجی نمونه:\n[('Mina', 30), ('Sara', 25)]",
        "برای جلوگیری از SQL Injection همیشه از کوئری پارامتری استفاده کنید و تراکنش‌ها را درست مدیریت نمایید.",
        "python");

    add(1457,
        "Sorting Query Results",
        "در این درس موضوع «Sorting Query Results» را در بخش «sqlite3، تراکنش، کوئری پارامتری و پروژه» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Sorting Query Results: جایگاه و کاربرد این موضوع را در «sqlite3، تراکنش، کوئری پارامتری و پروژه» تشخیص دهید.", "Sorting Query Results: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: sqlite3، تراکنش، کوئری پارامتری و پروژه را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import sqlite3\n\nwith sqlite3.connect(\":memory:\") as connection:\n    connection.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, age INTEGER)\")\n    connection.executemany(\"INSERT INTO users (name, age) VALUES (?, ?)\", [(\"Sara\", 25), (\"Ali\", 17), (\"Mina\", 30)])\n    rows = connection.execute(\"SELECT name, age FROM users WHERE age >= ? ORDER BY age DESC\", (18,)).fetchall()\n    print(rows)",
        "خروجی نمونه:\n[('Mina', 30), ('Sara', 25)]",
        "برای جلوگیری از SQL Injection همیشه از کوئری پارامتری استفاده کنید و تراکنش‌ها را درست مدیریت نمایید.",
        "python");

    add(1458,
        "SQL Joins",
        "در این درس موضوع «SQL Joins» را در بخش «sqlite3، تراکنش، کوئری پارامتری و پروژه» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["SQL Joins: جایگاه و کاربرد این موضوع را در «sqlite3، تراکنش، کوئری پارامتری و پروژه» تشخیص دهید.", "SQL Joins: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: sqlite3، تراکنش، کوئری پارامتری و پروژه را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import sqlite3\n\nwith sqlite3.connect(\":memory:\") as connection:\n    connection.executescript(\"\"\"\n        CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT);\n        CREATE TABLE orders (id INTEGER PRIMARY KEY, user_id INTEGER, total REAL);\n        INSERT INTO users (name) VALUES ('Sara'), ('Ali');\n        INSERT INTO orders (user_id, total) VALUES (1, 90), (1, 40), (2, 60);\n    \"\"\")\n    rows = connection.execute(\"\"\"\n        SELECT users.name, SUM(orders.total)\n        FROM users JOIN orders ON users.id = orders.user_id\n        GROUP BY users.name ORDER BY users.name\n    \"\"\").fetchall()\n    print(rows)",
        "خروجی نمونه:\n[('Ali', 60.0), ('Sara', 130.0)]",
        "برای جلوگیری از SQL Injection همیشه از کوئری پارامتری استفاده کنید و تراکنش‌ها را درست مدیریت نمایید.",
        "python");

    add(1459,
        "Fetching Database Rows",
        "در این درس موضوع «Fetching Database Rows» را در بخش «sqlite3، تراکنش، کوئری پارامتری و پروژه» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Fetching Database Rows: جایگاه و کاربرد این موضوع را در «sqlite3، تراکنش، کوئری پارامتری و پروژه» تشخیص دهید.", "Fetching Database Rows: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: sqlite3، تراکنش، کوئری پارامتری و پروژه را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import sqlite3\n\nwith sqlite3.connect(\":memory:\") as connection:\n    connection.execute(\"CREATE TABLE numbers (n INTEGER)\")\n    connection.executemany(\"INSERT INTO numbers VALUES (?)\", [(1,), (2,), (3,)])\n    cursor = connection.execute(\"SELECT n FROM numbers ORDER BY n\")\n    result = cursor.fetchall()\n    print(result)",
        "خروجی نمونه:\n[(1,), (2,), (3,)]",
        "برای جلوگیری از SQL Injection همیشه از کوئری پارامتری استفاده کنید و تراکنش‌ها را درست مدیریت نمایید.",
        "python");

    add(1460,
        "fetchone()",
        "در این درس موضوع «fetchone()» را در بخش «sqlite3، تراکنش، کوئری پارامتری و پروژه» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["fetchone(): جایگاه و کاربرد این موضوع را در «sqlite3، تراکنش، کوئری پارامتری و پروژه» تشخیص دهید.", "fetchone(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: sqlite3، تراکنش، کوئری پارامتری و پروژه را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import sqlite3\n\nwith sqlite3.connect(\":memory:\") as connection:\n    connection.execute(\"CREATE TABLE numbers (n INTEGER)\")\n    connection.executemany(\"INSERT INTO numbers VALUES (?)\", [(1,), (2,), (3,)])\n    cursor = connection.execute(\"SELECT n FROM numbers ORDER BY n\")\n    result = cursor.fetchone()\n    print(result)",
        "خروجی نمونه:\n1",
        "برای جلوگیری از SQL Injection همیشه از کوئری پارامتری استفاده کنید و تراکنش‌ها را درست مدیریت نمایید.",
        "python");

    add(1461,
        "fetchmany()",
        "در این درس موضوع «fetchmany()» را در بخش «sqlite3، تراکنش، کوئری پارامتری و پروژه» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["fetchmany(): جایگاه و کاربرد این موضوع را در «sqlite3، تراکنش، کوئری پارامتری و پروژه» تشخیص دهید.", "fetchmany(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: sqlite3، تراکنش، کوئری پارامتری و پروژه را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import sqlite3\n\nwith sqlite3.connect(\":memory:\") as connection:\n    connection.execute(\"CREATE TABLE numbers (n INTEGER)\")\n    connection.executemany(\"INSERT INTO numbers VALUES (?)\", [(1,), (2,), (3,)])\n    cursor = connection.execute(\"SELECT n FROM numbers ORDER BY n\")\n    result = cursor.fetchmany(2)()\n    print(result)",
        "خروجی نمونه:\n[(1,), (2,)]",
        "برای جلوگیری از SQL Injection همیشه از کوئری پارامتری استفاده کنید و تراکنش‌ها را درست مدیریت نمایید.",
        "python");

    add(1462,
        "fetchall()",
        "در این درس موضوع «fetchall()» را در بخش «sqlite3، تراکنش، کوئری پارامتری و پروژه» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["fetchall(): جایگاه و کاربرد این موضوع را در «sqlite3، تراکنش، کوئری پارامتری و پروژه» تشخیص دهید.", "fetchall(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: sqlite3، تراکنش، کوئری پارامتری و پروژه را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import sqlite3\n\nwith sqlite3.connect(\":memory:\") as connection:\n    connection.execute(\"CREATE TABLE numbers (n INTEGER)\")\n    connection.executemany(\"INSERT INTO numbers VALUES (?)\", [(1,), (2,), (3,)])\n    cursor = connection.execute(\"SELECT n FROM numbers ORDER BY n\")\n    result = cursor.fetchall()\n    print(result)",
        "خروجی نمونه:\n[(1,), (2,), (3,)]",
        "برای جلوگیری از SQL Injection همیشه از کوئری پارامتری استفاده کنید و تراکنش‌ها را درست مدیریت نمایید.",
        "python");

    add(1463,
        "Parameterized Queries",
        "در این درس موضوع «Parameterized Queries» را در بخش «sqlite3، تراکنش، کوئری پارامتری و پروژه» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Parameterized Queries: جایگاه و کاربرد این موضوع را در «sqlite3، تراکنش، کوئری پارامتری و پروژه» تشخیص دهید.", "Parameterized Queries: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: sqlite3، تراکنش، کوئری پارامتری و پروژه را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import sqlite3\n\nwith sqlite3.connect(\":memory:\") as connection:\n    connection.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT)\")\n    connection.execute(\"INSERT INTO users (name) VALUES (?)\", (\"Sara\",))\n    untrusted = \"Sara' OR '1'='1\"\n    rows = connection.execute(\"SELECT * FROM users WHERE name = ?\", (untrusted,)).fetchall()\n    print(rows)",
        "خروجی نمونه:\n[]",
        "برای جلوگیری از SQL Injection همیشه از کوئری پارامتری استفاده کنید و تراکنش‌ها را درست مدیریت نمایید.",
        "python");

    add(1464,
        "SQL Injection Prevention",
        "در این درس موضوع «SQL Injection Prevention» را در بخش «sqlite3، تراکنش، کوئری پارامتری و پروژه» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["SQL Injection Prevention: جایگاه و کاربرد این موضوع را در «sqlite3، تراکنش، کوئری پارامتری و پروژه» تشخیص دهید.", "SQL Injection Prevention: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: sqlite3، تراکنش، کوئری پارامتری و پروژه را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import sqlite3\n\nwith sqlite3.connect(\":memory:\") as connection:\n    connection.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT)\")\n    connection.execute(\"INSERT INTO users (name) VALUES (?)\", (\"Sara\",))\n    untrusted = \"Sara' OR '1'='1\"\n    rows = connection.execute(\"SELECT * FROM users WHERE name = ?\", (untrusted,)).fetchall()\n    print(rows)",
        "خروجی نمونه:\n[]",
        "برای جلوگیری از SQL Injection همیشه از کوئری پارامتری استفاده کنید و تراکنش‌ها را درست مدیریت نمایید.",
        "python");

    add(1465,
        "Database Transactions",
        "در این درس موضوع «Database Transactions» را در بخش «sqlite3، تراکنش، کوئری پارامتری و پروژه» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Database Transactions: جایگاه و کاربرد این موضوع را در «sqlite3، تراکنش، کوئری پارامتری و پروژه» تشخیص دهید.", "Database Transactions: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: sqlite3، تراکنش، کوئری پارامتری و پروژه را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import sqlite3\n\nconnection = sqlite3.connect(\":memory:\")\nconnection.execute(\"CREATE TABLE accounts (name TEXT, balance INTEGER)\")\nconnection.execute(\"INSERT INTO accounts VALUES (?, ?)\", (\"Sara\", 100))\ntry:\n    connection.execute(\"UPDATE accounts SET balance = balance - 50 WHERE name = ?\", (\"Sara\",))\n    connection.commit()\nexcept Exception:\n    connection.rollback()\nprint(connection.execute(\"SELECT balance FROM accounts\").fetchone()[0])\nconnection.close()",
        "خروجی نمونه:\n50",
        "برای جلوگیری از SQL Injection همیشه از کوئری پارامتری استفاده کنید و تراکنش‌ها را درست مدیریت نمایید.",
        "python");

    add(1466,
        "commit()",
        "در این درس موضوع «commit()» را در بخش «sqlite3، تراکنش، کوئری پارامتری و پروژه» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["commit(): جایگاه و کاربرد این موضوع را در «sqlite3، تراکنش، کوئری پارامتری و پروژه» تشخیص دهید.", "commit(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: sqlite3، تراکنش، کوئری پارامتری و پروژه را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import sqlite3\n\nconnection = sqlite3.connect(\":memory:\")\nconnection.execute(\"CREATE TABLE accounts (name TEXT, balance INTEGER)\")\nconnection.execute(\"INSERT INTO accounts VALUES (?, ?)\", (\"Sara\", 100))\ntry:\n    connection.execute(\"UPDATE accounts SET balance = balance - 50 WHERE name = ?\", (\"Sara\",))\n    connection.commit()\nexcept Exception:\n    connection.rollback()\nprint(connection.execute(\"SELECT balance FROM accounts\").fetchone()[0])\nconnection.close()",
        "خروجی نمونه:\n50",
        "برای جلوگیری از SQL Injection همیشه از کوئری پارامتری استفاده کنید و تراکنش‌ها را درست مدیریت نمایید.",
        "python");

    add(1467,
        "rollback()",
        "در این درس موضوع «rollback()» را در بخش «sqlite3، تراکنش، کوئری پارامتری و پروژه» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["rollback(): جایگاه و کاربرد این موضوع را در «sqlite3، تراکنش، کوئری پارامتری و پروژه» تشخیص دهید.", "rollback(): نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: sqlite3، تراکنش، کوئری پارامتری و پروژه را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import sqlite3\n\nconnection = sqlite3.connect(\":memory:\")\nconnection.execute(\"CREATE TABLE accounts (name TEXT, balance INTEGER)\")\nconnection.execute(\"INSERT INTO accounts VALUES (?, ?)\", (\"Sara\", 100))\ntry:\n    connection.execute(\"UPDATE accounts SET balance = balance - 50 WHERE name = ?\", (\"Sara\",))\n    connection.commit()\nexcept Exception:\n    connection.rollback()\nprint(connection.execute(\"SELECT balance FROM accounts\").fetchone()[0])\nconnection.close()",
        "خروجی نمونه:\n50",
        "برای جلوگیری از SQL Injection همیشه از کوئری پارامتری استفاده کنید و تراکنش‌ها را درست مدیریت نمایید.",
        "python");

    add(1468,
        "Database Context Managers",
        "در این درس موضوع «Database Context Managers» را در بخش «sqlite3، تراکنش، کوئری پارامتری و پروژه» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Database Context Managers: جایگاه و کاربرد این موضوع را در «sqlite3، تراکنش، کوئری پارامتری و پروژه» تشخیص دهید.", "Database Context Managers: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: sqlite3، تراکنش، کوئری پارامتری و پروژه را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import sqlite3\n\nwith sqlite3.connect(\":memory:\") as connection:\n    connection.execute(\"CREATE TABLE notes (body TEXT)\")\n    connection.execute(\"INSERT INTO notes VALUES (?)\", (\"hello\",))\n    print(connection.execute(\"SELECT body FROM notes\").fetchone()[0])",
        "خروجی نمونه:\nhello",
        "برای جلوگیری از SQL Injection همیشه از کوئری پارامتری استفاده کنید و تراکنش‌ها را درست مدیریت نمایید.",
        "python");

    add(1469,
        "SQLite Row Factories",
        "در این درس موضوع «SQLite Row Factories» را در بخش «sqlite3، تراکنش، کوئری پارامتری و پروژه» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["SQLite Row Factories: جایگاه و کاربرد این موضوع را در «sqlite3، تراکنش، کوئری پارامتری و پروژه» تشخیص دهید.", "SQLite Row Factories: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: sqlite3، تراکنش، کوئری پارامتری و پروژه را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import sqlite3\n\nwith sqlite3.connect(\":memory:\") as connection:\n    connection.row_factory = sqlite3.Row\n    connection.execute(\"CREATE TABLE users (name TEXT, age INTEGER)\")\n    connection.execute(\"INSERT INTO users VALUES (?, ?)\", (\"Sara\", 25))\n    row = connection.execute(\"SELECT name, age FROM users\").fetchone()\n    print(row[\"name\"], row[\"age\"], tuple(row))",
        "خروجی نمونه:\nSara 25 ('Sara', 25)",
        "برای جلوگیری از SQL Injection همیشه از کوئری پارامتری استفاده کنید و تراکنش‌ها را درست مدیریت نمایید.",
        "python");

    add(1470,
        "SQLite Project Development",
        "در این درس موضوع «SQLite Project Development» را در بخش «sqlite3، تراکنش، کوئری پارامتری و پروژه» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["SQLite Project Development: جایگاه و کاربرد این موضوع را در «sqlite3، تراکنش، کوئری پارامتری و پروژه» تشخیص دهید.", "SQLite Project Development: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: sqlite3، تراکنش، کوئری پارامتری و پروژه را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import sqlite3\n\nwith sqlite3.connect(\":memory:\") as connection:\n    connection.execute(\"CREATE TABLE tasks (id INTEGER PRIMARY KEY, title TEXT, done INTEGER DEFAULT 0)\")\n    connection.execute(\"INSERT INTO tasks (title) VALUES (?)\", (\"study\",))\n    connection.execute(\"UPDATE tasks SET done = 1 WHERE id = ?\", (1,))\n    print(connection.execute(\"SELECT title, done FROM tasks\").fetchone())",
        "خروجی نمونه:\n('study', 1)",
        "برای جلوگیری از SQL Injection همیشه از کوئری پارامتری استفاده کنید و تراکنش‌ها را درست مدیریت نمایید.",
        "python");

})();
