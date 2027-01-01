(function () {
    const add = sqlGroup("32. SQL Constraints");

    add(621,
        "Introduction to Constraints",
        "در این درس موضوع «Introduction to Constraints» را در بخش «محدودیت‌های NOT NULL، UNIQUE، PRIMARY KEY، FOREIGN KEY و CHECK» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Introduction to Constraints: مفهوم اصلی و کاربرد آن را در «محدودیت‌های NOT NULL، UNIQUE، PRIMARY KEY، FOREIGN KEY و CHECK» مشخص کنید.", "Introduction to Constraints: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "-- Constraints enforce data rules inside the database.\nCREATE TABLE customers (\n    id INTEGER PRIMARY KEY,\n    name VARCHAR(100) NOT NULL\n);",
        "purpose\nrules enforced on every write",
        "محدودیت‌ها را در سطح پایگاه‌داده تعریف کنید تا قوانین کسب‌وکار حتی با خطای برنامه حفظ شوند.",
        "sql");

    add(622,
        "NOT NULL Constraint",
        "در این درس موضوع «NOT NULL Constraint» را در بخش «محدودیت‌های NOT NULL، UNIQUE، PRIMARY KEY، FOREIGN KEY و CHECK» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["NOT NULL Constraint: مفهوم اصلی و کاربرد آن را در «محدودیت‌های NOT NULL، UNIQUE، PRIMARY KEY، FOREIGN KEY و CHECK» مشخص کنید.", "NOT NULL Constraint: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TABLE customers (\n    id INTEGER PRIMARY KEY,\n    name VARCHAR(100) NOT NULL\n);",
        "result\nNOT NULL rejects missing names",
        "محدودیت‌ها را در سطح پایگاه‌داده تعریف کنید تا قوانین کسب‌وکار حتی با خطای برنامه حفظ شوند.",
        "sql");

    add(623,
        "UNIQUE Constraint",
        "در این درس موضوع «UNIQUE Constraint» را در بخش «محدودیت‌های NOT NULL، UNIQUE، PRIMARY KEY، FOREIGN KEY و CHECK» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["UNIQUE Constraint: مفهوم اصلی و کاربرد آن را در «محدودیت‌های NOT NULL، UNIQUE، PRIMARY KEY، FOREIGN KEY و CHECK» مشخص کنید.", "UNIQUE Constraint: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TABLE users (\n    id INTEGER PRIMARY KEY,\n    email VARCHAR(255) UNIQUE\n);",
        "result\nduplicate email rejected",
        "محدودیت‌ها را در سطح پایگاه‌داده تعریف کنید تا قوانین کسب‌وکار حتی با خطای برنامه حفظ شوند.",
        "sql");

    add(624,
        "PRIMARY KEY Constraint",
        "در این درس موضوع «PRIMARY KEY Constraint» را در بخش «محدودیت‌های NOT NULL، UNIQUE، PRIMARY KEY، FOREIGN KEY و CHECK» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["PRIMARY KEY Constraint: مفهوم اصلی و کاربرد آن را در «محدودیت‌های NOT NULL، UNIQUE، PRIMARY KEY، FOREIGN KEY و CHECK» مشخص کنید.", "PRIMARY KEY Constraint: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TABLE products (\n    id INTEGER PRIMARY KEY,\n    name VARCHAR(100) NOT NULL\n);",
        "result\nprimary key uniquely identifies each row",
        "محدودیت‌ها را در سطح پایگاه‌داده تعریف کنید تا قوانین کسب‌وکار حتی با خطای برنامه حفظ شوند.",
        "sql");

    add(625,
        "FOREIGN KEY Constraint",
        "در این درس موضوع «FOREIGN KEY Constraint» را در بخش «محدودیت‌های NOT NULL، UNIQUE، PRIMARY KEY، FOREIGN KEY و CHECK» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["FOREIGN KEY Constraint: مفهوم اصلی و کاربرد آن را در «محدودیت‌های NOT NULL، UNIQUE، PRIMARY KEY، FOREIGN KEY و CHECK» مشخص کنید.", "FOREIGN KEY Constraint: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TABLE orders (\n    id INTEGER PRIMARY KEY,\n    customer_id INTEGER NOT NULL,\n    CONSTRAINT fk_orders_customer\n        FOREIGN KEY (customer_id) REFERENCES customers (id)\n);",
        "result\nforeign key enforces valid customer",
        "محدودیت‌ها را در سطح پایگاه‌داده تعریف کنید تا قوانین کسب‌وکار حتی با خطای برنامه حفظ شوند.",
        "sql");

    add(626,
        "CHECK Constraint",
        "در این درس موضوع «CHECK Constraint» را در بخش «محدودیت‌های NOT NULL، UNIQUE، PRIMARY KEY، FOREIGN KEY و CHECK» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["CHECK Constraint: مفهوم اصلی و کاربرد آن را در «محدودیت‌های NOT NULL، UNIQUE، PRIMARY KEY، FOREIGN KEY و CHECK» مشخص کنید.", "CHECK Constraint: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TABLE products (\n    id INTEGER PRIMARY KEY,\n    price NUMERIC(10, 2) CHECK (price >= 0)\n);",
        "result\nnegative price rejected",
        "محدودیت‌ها را در سطح پایگاه‌داده تعریف کنید تا قوانین کسب‌وکار حتی با خطای برنامه حفظ شوند.",
        "sql");

    add(627,
        "DEFAULT Constraint",
        "در این درس موضوع «DEFAULT Constraint» را در بخش «محدودیت‌های NOT NULL، UNIQUE، PRIMARY KEY، FOREIGN KEY و CHECK» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["DEFAULT Constraint: مفهوم اصلی و کاربرد آن را در «محدودیت‌های NOT NULL، UNIQUE، PRIMARY KEY، FOREIGN KEY و CHECK» مشخص کنید.", "DEFAULT Constraint: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TABLE tasks (\n    id INTEGER PRIMARY KEY,\n    status VARCHAR(20) DEFAULT 'new'\n);",
        "result\nmissing status becomes 'new'",
        "محدودیت‌ها را در سطح پایگاه‌داده تعریف کنید تا قوانین کسب‌وکار حتی با خطای برنامه حفظ شوند.",
        "sql");

    add(628,
        "Named Constraints",
        "در این درس موضوع «Named Constraints» را در بخش «محدودیت‌های NOT NULL، UNIQUE، PRIMARY KEY، FOREIGN KEY و CHECK» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Named Constraints: مفهوم اصلی و کاربرد آن را در «محدودیت‌های NOT NULL، UNIQUE، PRIMARY KEY، FOREIGN KEY و CHECK» مشخص کنید.", "Named Constraints: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TABLE orders (\n    id INTEGER PRIMARY KEY,\n    customer_id INTEGER,\n    CONSTRAINT fk_orders_customer FOREIGN KEY (customer_id) REFERENCES customers (id),\n    CONSTRAINT chk_orders_id CHECK (id > 0)\n);",
        "named\nexplicit names make errors and drops clear",
        "محدودیت‌ها را در سطح پایگاه‌داده تعریف کنید تا قوانین کسب‌وکار حتی با خطای برنامه حفظ شوند.",
        "sql");

    add(629,
        "Column-Level Constraints",
        "در این درس موضوع «Column-Level Constraints» را در بخش «محدودیت‌های NOT NULL، UNIQUE، PRIMARY KEY، FOREIGN KEY و CHECK» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Column-Level Constraints: مفهوم اصلی و کاربرد آن را در «محدودیت‌های NOT NULL، UNIQUE، PRIMARY KEY، FOREIGN KEY و CHECK» مشخص کنید.", "Column-Level Constraints: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TABLE products (\n    id INTEGER PRIMARY KEY,\n    name VARCHAR(100) NOT NULL,\n    price NUMERIC(10, 2) CHECK (price >= 0)\n);",
        "column_level\nconstraints attached to column definitions",
        "محدودیت‌ها را در سطح پایگاه‌داده تعریف کنید تا قوانین کسب‌وکار حتی با خطای برنامه حفظ شوند.",
        "sql");

    add(630,
        "Table-Level Constraints",
        "در این درس موضوع «Table-Level Constraints» را در بخش «محدودیت‌های NOT NULL، UNIQUE، PRIMARY KEY، FOREIGN KEY و CHECK» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Table-Level Constraints: مفهوم اصلی و کاربرد آن را در «محدودیت‌های NOT NULL، UNIQUE، PRIMARY KEY، FOREIGN KEY و CHECK» مشخص کنید.", "Table-Level Constraints: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TABLE enrollments (\n    student_id INTEGER,\n    course_id INTEGER,\n    PRIMARY KEY (student_id, course_id),\n    UNIQUE (student_id, course_id)\n);",
        "table_level\nconstraints listed after all columns",
        "محدودیت‌ها را در سطح پایگاه‌داده تعریف کنید تا قوانین کسب‌وکار حتی با خطای برنامه حفظ شوند.",
        "sql");

    add(631,
        "Adding Constraints",
        "در این درس موضوع «Adding Constraints» را در بخش «محدودیت‌های NOT NULL، UNIQUE، PRIMARY KEY، FOREIGN KEY و CHECK» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Adding Constraints: مفهوم اصلی و کاربرد آن را در «محدودیت‌های NOT NULL، UNIQUE، PRIMARY KEY، FOREIGN KEY و CHECK» مشخص کنید.", "Adding Constraints: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "ALTER TABLE products\nADD CONSTRAINT chk_products_price CHECK (price >= 0);",
        "result\nconstraint added",
        "محدودیت‌ها را در سطح پایگاه‌داده تعریف کنید تا قوانین کسب‌وکار حتی با خطای برنامه حفظ شوند.",
        "sql");

    add(632,
        "Dropping Constraints",
        "در این درس موضوع «Dropping Constraints» را در بخش «محدودیت‌های NOT NULL، UNIQUE، PRIMARY KEY، FOREIGN KEY و CHECK» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Dropping Constraints: مفهوم اصلی و کاربرد آن را در «محدودیت‌های NOT NULL، UNIQUE، PRIMARY KEY، FOREIGN KEY و CHECK» مشخص کنید.", "Dropping Constraints: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "ALTER TABLE products\nDROP CONSTRAINT chk_products_price;",
        "result\nconstraint dropped",
        "محدودیت‌ها را در سطح پایگاه‌داده تعریف کنید تا قوانین کسب‌وکار حتی با خطای برنامه حفظ شوند.",
        "sql");

    add(633,
        "Composite Constraints",
        "در این درس موضوع «Composite Constraints» را در بخش «محدودیت‌های NOT NULL، UNIQUE، PRIMARY KEY، FOREIGN KEY و CHECK» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Composite Constraints: مفهوم اصلی و کاربرد آن را در «محدودیت‌های NOT NULL، UNIQUE، PRIMARY KEY، FOREIGN KEY و CHECK» مشخص کنید.", "Composite Constraints: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TABLE inventory (\n    warehouse_id INTEGER,\n    product_id INTEGER,\n    quantity INTEGER NOT NULL,\n    PRIMARY KEY (warehouse_id, product_id)\n);",
        "composite\nmultiple columns form one key",
        "محدودیت‌ها را در سطح پایگاه‌داده تعریف کنید تا قوانین کسب‌وکار حتی با خطای برنامه حفظ شوند.",
        "sql");

    add(634,
        "Composite UNIQUE Constraints",
        "در این درس موضوع «Composite UNIQUE Constraints» را در بخش «محدودیت‌های NOT NULL، UNIQUE، PRIMARY KEY، FOREIGN KEY و CHECK» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Composite UNIQUE Constraints: مفهوم اصلی و کاربرد آن را در «محدودیت‌های NOT NULL، UNIQUE، PRIMARY KEY، FOREIGN KEY و CHECK» مشخص کنید.", "Composite UNIQUE Constraints: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TABLE shipments (\n    warehouse_id INTEGER NOT NULL,\n    product_id INTEGER NOT NULL,\n    batch_no INTEGER NOT NULL,\n    UNIQUE (warehouse_id, product_id, batch_no)\n);",
        "composite_unique\nsame batch cannot duplicate in a warehouse",
        "محدودیت‌ها را در سطح پایگاه‌داده تعریف کنید تا قوانین کسب‌وکار حتی با خطای برنامه حفظ شوند.",
        "sql");

    add(635,
        "Composite PRIMARY KEY",
        "در این درس موضوع «Composite PRIMARY KEY» را در بخش «محدودیت‌های NOT NULL، UNIQUE، PRIMARY KEY، FOREIGN KEY و CHECK» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Composite PRIMARY KEY: مفهوم اصلی و کاربرد آن را در «محدودیت‌های NOT NULL، UNIQUE، PRIMARY KEY، FOREIGN KEY و CHECK» مشخص کنید.", "Composite PRIMARY KEY: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TABLE enrollments (\n    student_id INTEGER NOT NULL,\n    course_id INTEGER NOT NULL,\n    PRIMARY KEY (student_id, course_id)\n);",
        "composite_pk\npair uniquely identifies enrollment",
        "محدودیت‌ها را در سطح پایگاه‌داده تعریف کنید تا قوانین کسب‌وکار حتی با خطای برنامه حفظ شوند.",
        "sql");

    add(636,
        "Constraint Validation",
        "در این درس موضوع «Constraint Validation» را در بخش «محدودیت‌های NOT NULL، UNIQUE، PRIMARY KEY، FOREIGN KEY و CHECK» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Constraint Validation: مفهوم اصلی و کاربرد آن را در «محدودیت‌های NOT NULL، UNIQUE، PRIMARY KEY، FOREIGN KEY و CHECK» مشخص کنید.", "Constraint Validation: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "-- Validation checks new data; use NOVALIDATE only for existing legacy rows when supported.\nALTER TABLE products VALIDATE CONSTRAINT chk_products_price;",
        "validation\nexisting rows checked against constraint",
        "محدودیت‌ها را در سطح پایگاه‌داده تعریف کنید تا قوانین کسب‌وکار حتی با خطای برنامه حفظ شوند.",
        "sql");

    add(637,
        "Constraint Enforcement",
        "در این درس موضوع «Constraint Enforcement» را در بخش «محدودیت‌های NOT NULL، UNIQUE، PRIMARY KEY، FOREIGN KEY و CHECK» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Constraint Enforcement: مفهوم اصلی و کاربرد آن را در «محدودیت‌های NOT NULL، UNIQUE، PRIMARY KEY، FOREIGN KEY و CHECK» مشخص کنید.", "Constraint Enforcement: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "-- Enforcement happens on INSERT/UPDATE/DELETE.\nINSERT INTO products (id, name, price) VALUES (1, 'Book', -5);",
        "enforcement\nERROR: check constraint violated",
        "محدودیت‌ها را در سطح پایگاه‌داده تعریف کنید تا قوانین کسب‌وکار حتی با خطای برنامه حفظ شوند.",
        "sql");

    add(638,
        "Constraint Dependencies",
        "در این درس موضوع «Constraint Dependencies» را در بخش «محدودیت‌های NOT NULL، UNIQUE، PRIMARY KEY، FOREIGN KEY و CHECK» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Constraint Dependencies: مفهوم اصلی و کاربرد آن را در «محدودیت‌های NOT NULL، UNIQUE، PRIMARY KEY، FOREIGN KEY و CHECK» مشخص کنید.", "Constraint Dependencies: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "-- Find constraints that reference a table before dropping it.\nSELECT constraint_name, table_name\nFROM information_schema.table_constraints\nWHERE table_name = 'customers';",
        "dependencies\nconstraints depend on columns and tables",
        "محدودیت‌ها را در سطح پایگاه‌داده تعریف کنید تا قوانین کسب‌وکار حتی با خطای برنامه حفظ شوند.",
        "sql");

    add(639,
        "Constraint Violations",
        "در این درس موضوع «Constraint Violations» را در بخش «محدودیت‌های NOT NULL، UNIQUE، PRIMARY KEY، FOREIGN KEY و CHECK» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Constraint Violations: مفهوم اصلی و کاربرد آن را در «محدودیت‌های NOT NULL، UNIQUE، PRIMARY KEY، FOREIGN KEY و CHECK» مشخص کنید.", "Constraint Violations: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "-- Simulate and inspect the violation message.\nINSERT INTO products (id, name, price) VALUES (1, 'Book', -5);",
        "violation\nERROR: new row violates check constraint",
        "محدودیت‌ها را در سطح پایگاه‌داده تعریف کنید تا قوانین کسب‌وکار حتی با خطای برنامه حفظ شوند.",
        "sql");

    add(640,
        "Constraint Design Best Practices",
        "در این درس موضوع «Constraint Design Best Practices» را در بخش «محدودیت‌های NOT NULL، UNIQUE، PRIMARY KEY، FOREIGN KEY و CHECK» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Constraint Design Best Practices: مفهوم اصلی و کاربرد آن را در «محدودیت‌های NOT NULL، UNIQUE، PRIMARY KEY، FOREIGN KEY و CHECK» مشخص کنید.", "Constraint Design Best Practices: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "-- Prefer named constraints and keep rules in the database.\nCREATE TABLE accounts (\n    id INTEGER PRIMARY KEY,\n    balance NUMERIC(12, 2) NOT NULL DEFAULT 0 CHECK (balance >= 0)\n);",
        "result\ntable created with named business rule",
        "محدودیت‌ها را در سطح پایگاه‌داده تعریف کنید تا قوانین کسب‌وکار حتی با خطای برنامه حفظ شوند.",
        "sql");

})();
