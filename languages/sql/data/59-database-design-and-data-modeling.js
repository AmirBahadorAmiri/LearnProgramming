(function () {
    const add = sqlGroup("59. Database Design and Data Modeling");

    add(1161,
        "Introduction to Database Design",
        "در این درس موضوع «Introduction to Database Design» را در بخش «طراحی پایگاه‌داده، مدل‌سازی داده، ERD، کلیدها و روابط» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Introduction to Database Design: مفهوم اصلی و کاربرد آن را در «طراحی پایگاه‌داده، مدل‌سازی داده، ERD، کلیدها و روابط» مشخص کنید.", "Introduction to Database Design: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "-- Database design turns requirements into a schema.\nCREATE TABLE customers (id INTEGER PRIMARY KEY, name VARCHAR(100));",
        "intro\ndesign balances integrity, query needs and maintenance",
        "مدل داده را از نیازهای کسب‌وکار بسازید و نمودار ERD و قواعد نام‌گذاری را مستند کنید.",
        "sql");

    add(1162,
        "Data Modeling Fundamentals",
        "در این درس موضوع «Data Modeling Fundamentals» را در بخش «طراحی پایگاه‌داده، مدل‌سازی داده، ERD، کلیدها و روابط» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Data Modeling Fundamentals: مفهوم اصلی و کاربرد آن را در «طراحی پایگاه‌داده، مدل‌سازی داده، ERD، کلیدها و روابط» مشخص کنید.", "Data Modeling Fundamentals: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "-- Data model: entities, attributes and relationships.\nSELECT 'entity' AS element, 'customer' AS example;",
        "fundamentals\nelement | example\nentity | customer",
        "مدل داده را از نیازهای کسب‌وکار بسازید و نمودار ERD و قواعد نام‌گذاری را مستند کنید.",
        "sql");

    add(1163,
        "Conceptual Data Models",
        "در این درس موضوع «Conceptual Data Models» را در بخش «طراحی پایگاه‌داده، مدل‌سازی داده، ERD، کلیدها و روابط» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Conceptual Data Models: مفهوم اصلی و کاربرد آن را در «طراحی پایگاه‌داده، مدل‌سازی داده، ERD، کلیدها و روابط» مشخص کنید.", "Conceptual Data Models: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "-- Conceptual model: high-level entities and relationships.\nSELECT 'Customer places Order' AS relationship;",
        "conceptual\nrelationship\nCustomer places Order",
        "مدل داده را از نیازهای کسب‌وکار بسازید و نمودار ERD و قواعد نام‌گذاری را مستند کنید.",
        "sql");

    add(1164,
        "Logical Data Models",
        "در این درس موضوع «Logical Data Models» را در بخش «طراحی پایگاه‌داده، مدل‌سازی داده، ERD، کلیدها و روابط» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Logical Data Models: مفهوم اصلی و کاربرد آن را در «طراحی پایگاه‌داده، مدل‌سازی داده، ERD، کلیدها و روابط» مشخص کنید.", "Logical Data Models: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "-- Logical model: attributes, keys and normalized relations.\nCREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER REFERENCES customers (id));",
        "logical\nlogical model adds keys and types",
        "مدل داده را از نیازهای کسب‌وکار بسازید و نمودار ERD و قواعد نام‌گذاری را مستند کنید.",
        "sql");

    add(1165,
        "Physical Data Models",
        "در این درس موضوع «Physical Data Models» را در بخش «طراحی پایگاه‌داده، مدل‌سازی داده، ERD، کلیدها و روابط» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Physical Data Models: مفهوم اصلی و کاربرد آن را در «طراحی پایگاه‌داده، مدل‌سازی داده، ERD، کلیدها و روابط» مشخص کنید.", "Physical Data Models: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "-- Physical model: tables, indexes, partitions and storage.\nCREATE INDEX idx_orders_customer_id ON orders (customer_id);",
        "physical\nphysical model targets a specific DBMS",
        "مدل داده را از نیازهای کسب‌وکار بسازید و نمودار ERD و قواعد نام‌گذاری را مستند کنید.",
        "sql");

    add(1166,
        "Entity-Relationship Model",
        "در این درس موضوع «Entity-Relationship Model» را در بخش «طراحی پایگاه‌داده، مدل‌سازی داده، ERD، کلیدها و روابط» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Entity-Relationship Model: مفهوم اصلی و کاربرد آن را در «طراحی پایگاه‌داده، مدل‌سازی داده، ERD، کلیدها و روابط» مشخص کنید.", "Entity-Relationship Model: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "-- ER model represents entities, attributes and relationships.\nSELECT 'customers 1 --- N orders' AS er_relationship;",
        "er_model\ner_relationship\ncustomers 1 --- N orders",
        "مدل داده را از نیازهای کسب‌وکار بسازید و نمودار ERD و قواعد نام‌گذاری را مستند کنید.",
        "sql");

    add(1167,
        "Entities",
        "در این درس موضوع «Entities» را در بخش «طراحی پایگاه‌داده، مدل‌سازی داده، ERD، کلیدها و روابط» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Entities: مفهوم اصلی و کاربرد آن را در «طراحی پایگاه‌داده، مدل‌سازی داده، ERD، کلیدها و روابط» مشخص کنید.", "Entities: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TABLE customers (id INTEGER PRIMARY KEY, name VARCHAR(100) NOT NULL);",
        "entities\nentity becomes a table",
        "مدل داده را از نیازهای کسب‌وکار بسازید و نمودار ERD و قواعد نام‌گذاری را مستند کنید.",
        "sql");

    add(1168,
        "Attributes",
        "در این درس موضوع «Attributes» را در بخش «طراحی پایگاه‌داده، مدل‌سازی داده، ERD، کلیدها و روابط» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Attributes: مفهوم اصلی و کاربرد آن را در «طراحی پایگاه‌داده، مدل‌سازی داده، ERD، کلیدها و روابط» مشخص کنید.", "Attributes: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TABLE customers (\n    id INTEGER PRIMARY KEY,\n    name VARCHAR(100) NOT NULL,\n    city VARCHAR(50)\n);",
        "attributes\nattributes become columns",
        "مدل داده را از نیازهای کسب‌وکار بسازید و نمودار ERD و قواعد نام‌گذاری را مستند کنید.",
        "sql");

    add(1169,
        "Relationships",
        "در این درس موضوع «Relationships» را در بخش «طراحی پایگاه‌داده، مدل‌سازی داده، ERD، کلیدها و روابط» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Relationships: مفهوم اصلی و کاربرد آن را در «طراحی پایگاه‌داده، مدل‌سازی داده، ERD، کلیدها و روابط» مشخص کنید.", "Relationships: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TABLE orders (\n    id INTEGER PRIMARY KEY,\n    customer_id INTEGER NOT NULL REFERENCES customers (id)\n);",
        "relationships\nrelationship becomes a foreign key",
        "مدل داده را از نیازهای کسب‌وکار بسازید و نمودار ERD و قواعد نام‌گذاری را مستند کنید.",
        "sql");

    add(1170,
        "Entity-Relationship Diagrams",
        "در این درس موضوع «Entity-Relationship Diagrams» را در بخش «طراحی پایگاه‌داده، مدل‌سازی داده، ERD، کلیدها و روابط» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Entity-Relationship Diagrams: مفهوم اصلی و کاربرد آن را در «طراحی پایگاه‌داده، مدل‌سازی داده، ERD، کلیدها و روابط» مشخص کنید.", "Entity-Relationship Diagrams: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "-- ERD boxes: customers, orders, order_items, products.\nSELECT 'customers --< orders --< order_items >-- products' AS erd;",
        "erd\nERD shows entities and cardinality",
        "مدل داده را از نیازهای کسب‌وکار بسازید و نمودار ERD و قواعد نام‌گذاری را مستند کنید.",
        "sql");

    add(1171,
        "Primary Key Design",
        "در این درس موضوع «Primary Key Design» را در بخش «طراحی پایگاه‌داده، مدل‌سازی داده، ERD، کلیدها و روابط» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Primary Key Design: مفهوم اصلی و کاربرد آن را در «طراحی پایگاه‌داده، مدل‌سازی داده، ERD، کلیدها و روابط» مشخص کنید.", "Primary Key Design: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TABLE customers (id INTEGER PRIMARY KEY, email VARCHAR(255) UNIQUE NOT NULL);",
        "pk_design\nprefer stable surrogate key plus unique business keys",
        "مدل داده را از نیازهای کسب‌وکار بسازید و نمودار ERD و قواعد نام‌گذاری را مستند کنید.",
        "sql");

    add(1172,
        "Foreign Key Design",
        "در این درس موضوع «Foreign Key Design» را در بخش «طراحی پایگاه‌داده، مدل‌سازی داده، ERD، کلیدها و روابط» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Foreign Key Design: مفهوم اصلی و کاربرد آن را در «طراحی پایگاه‌داده، مدل‌سازی داده، ERD، کلیدها و روابط» مشخص کنید.", "Foreign Key Design: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TABLE orders (\n    id INTEGER PRIMARY KEY,\n    customer_id INTEGER NOT NULL REFERENCES customers (id) ON DELETE RESTRICT\n);",
        "fk_design\nforeign key type must match referenced key",
        "مدل داده را از نیازهای کسب‌وکار بسازید و نمودار ERD و قواعد نام‌گذاری را مستند کنید.",
        "sql");

    add(1173,
        "Relationship Cardinality",
        "در این درس موضوع «Relationship Cardinality» را در بخش «طراحی پایگاه‌داده، مدل‌سازی داده، ERD، کلیدها و روابط» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Relationship Cardinality: مفهوم اصلی و کاربرد آن را در «طراحی پایگاه‌داده، مدل‌سازی داده، ERD، کلیدها و روابط» مشخص کنید.", "Relationship Cardinality: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT 'one customer -> many orders' AS cardinality;",
        "cardinality\ncardinality\none customer -> many orders",
        "مدل داده را از نیازهای کسب‌وکار بسازید و نمودار ERD و قواعد نام‌گذاری را مستند کنید.",
        "sql");

    add(1174,
        "Relationship Optionality",
        "در این درس موضوع «Relationship Optionality» را در بخش «طراحی پایگاه‌داده، مدل‌سازی داده، ERD، کلیدها و روابط» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Relationship Optionality: مفهوم اصلی و کاربرد آن را در «طراحی پایگاه‌داده، مدل‌سازی داده، ERD، کلیدها و روابط» مشخص کنید.", "Relationship Optionality: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TABLE orders (\n    id INTEGER PRIMARY KEY,\n    customer_id INTEGER REFERENCES customers (id)\n);",
        "optionality\nnullable FK means relationship is optional",
        "مدل داده را از نیازهای کسب‌وکار بسازید و نمودار ERD و قواعد نام‌گذاری را مستند کنید.",
        "sql");

    add(1175,
        "Associative Entities",
        "در این درس موضوع «Associative Entities» را در بخش «طراحی پایگاه‌داده، مدل‌سازی داده، ERD، کلیدها و روابط» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Associative Entities: مفهوم اصلی و کاربرد آن را در «طراحی پایگاه‌داده، مدل‌سازی داده، ERD، کلیدها و روابط» مشخص کنید.", "Associative Entities: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TABLE order_items (\n    order_id INTEGER NOT NULL REFERENCES orders (id),\n    product_id INTEGER NOT NULL REFERENCES products (id),\n    quantity INTEGER NOT NULL,\n    PRIMARY KEY (order_id, product_id)\n);",
        "associative\nassociative entity resolves many-to-many",
        "مدل داده را از نیازهای کسب‌وکار بسازید و نمودار ERD و قواعد نام‌گذاری را مستند کنید.",
        "sql");

    add(1176,
        "Weak Entities",
        "در این درس موضوع «Weak Entities» را در بخش «طراحی پایگاه‌داده، مدل‌سازی داده، ERD، کلیدها و روابط» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Weak Entities: مفهوم اصلی و کاربرد آن را در «طراحی پایگاه‌داده، مدل‌سازی داده، ERD، کلیدها و روابط» مشخص کنید.", "Weak Entities: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TABLE order_items (\n    order_id INTEGER NOT NULL REFERENCES orders (id),\n    product_id INTEGER NOT NULL REFERENCES products (id),\n    quantity INTEGER NOT NULL,\n    PRIMARY KEY (order_id, product_id)\n);",
        "weak_entity\nexistence depends on parent entities",
        "مدل داده را از نیازهای کسب‌وکار بسازید و نمودار ERD و قواعد نام‌گذاری را مستند کنید.",
        "sql");

    add(1177,
        "Recursive Relationships",
        "در این درس موضوع «Recursive Relationships» را در بخش «طراحی پایگاه‌داده، مدل‌سازی داده، ERD، کلیدها و روابط» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Recursive Relationships: مفهوم اصلی و کاربرد آن را در «طراحی پایگاه‌داده، مدل‌سازی داده، ERD، کلیدها و روابط» مشخص کنید.", "Recursive Relationships: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TABLE employees (\n    id INTEGER PRIMARY KEY,\n    name VARCHAR(100),\n    manager_id INTEGER REFERENCES employees (id)\n);",
        "recursive\nemployee manages other employees",
        "مدل داده را از نیازهای کسب‌وکار بسازید و نمودار ERD و قواعد نام‌گذاری را مستند کنید.",
        "sql");

    add(1178,
        "Database Naming Conventions",
        "در این درس موضوع «Database Naming Conventions» را در بخش «طراحی پایگاه‌داده، مدل‌سازی داده، ERD، کلیدها و روابط» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Database Naming Conventions: مفهوم اصلی و کاربرد آن را در «طراحی پایگاه‌داده، مدل‌سازی داده، ERD، کلیدها و روابط» مشخص کنید.", "Database Naming Conventions: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "-- Use snake_case, singular table names and consistent key names.\nCREATE TABLE customer_orders (order_id INTEGER PRIMARY KEY, customer_id INTEGER);",
        "naming\nconsistent naming reduces confusion",
        "مدل داده را از نیازهای کسب‌وکار بسازید و نمودار ERD و قواعد نام‌گذاری را مستند کنید.",
        "sql");

    add(1179,
        "Schema Design",
        "در این درس موضوع «Schema Design» را در بخش «طراحی پایگاه‌داده، مدل‌سازی داده، ERD، کلیدها و روابط» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Schema Design: مفهوم اصلی و کاربرد آن را در «طراحی پایگاه‌داده، مدل‌سازی داده، ERD، کلیدها و روابط» مشخص کنید.", "Schema Design: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE SCHEMA sales;\nCREATE TABLE sales.orders (id INTEGER PRIMARY KEY, amount NUMERIC);",
        "schema_design\nseparate bounded contexts into schemas",
        "مدل داده را از نیازهای کسب‌وکار بسازید و نمودار ERD و قواعد نام‌گذاری را مستند کنید.",
        "sql");

    add(1180,
        "Data Modeling Best Practices",
        "در این درس موضوع «Data Modeling Best Practices» را در بخش «طراحی پایگاه‌داده، مدل‌سازی داده، ERD، کلیدها و روابط» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Data Modeling Best Practices: مفهوم اصلی و کاربرد آن را در «طراحی پایگاه‌داده، مدل‌سازی داده، ERD، کلیدها و روابط» مشخص کنید.", "Data Modeling Best Practices: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "-- Validate the model against real queries before finalizing.\nEXPLAIN SELECT c.name, o.amount FROM customers c JOIN orders o ON o.customer_id = c.id;",
        "best_practice\ndesign for integrity first, performance second",
        "مدل داده را از نیازهای کسب‌وکار بسازید و نمودار ERD و قواعد نام‌گذاری را مستند کنید.",
        "sql");

})();
