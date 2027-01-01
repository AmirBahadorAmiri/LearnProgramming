(function () {
    const add = sqlGroup("21. SQL Advanced JOIN Operations");

    add(401,
        "Self JOIN",
        "در این درس موضوع «Self JOIN» را در بخش «الگوهای پیشرفته JOIN، Self Join، Lateral/Apply و بهینه‌سازی اتصال‌ها» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Self JOIN: مفهوم اصلی و کاربرد آن را در «الگوهای پیشرفته JOIN، Self Join، Lateral/Apply و بهینه‌سازی اتصال‌ها» مشخص کنید.", "Self JOIN: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT e.name AS employee, m.name AS manager\nFROM employees e LEFT JOIN employees m ON e.manager_id = m.id;",
        "employee | manager\nSara | Mina",
        "از تکرار غیرضروری ردیف‌ها در JOIN پرهیز کنید و برنامهٔ اجرای پرس‌وجو را بررسی نمایید.",
        "sql");

    add(402,
        "Self-Referencing Tables",
        "در این درس موضوع «Self-Referencing Tables» را در بخش «الگوهای پیشرفته JOIN، Self Join، Lateral/Apply و بهینه‌سازی اتصال‌ها» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Self-Referencing Tables: مفهوم اصلی و کاربرد آن را در «الگوهای پیشرفته JOIN، Self Join، Lateral/Apply و بهینه‌سازی اتصال‌ها» مشخص کنید.", "Self-Referencing Tables: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT e.name, m.name AS manager FROM employees e JOIN employees m ON e.manager_id = m.id;",
        "self_reference\nemployees.manager_id -> employees.id",
        "از تکرار غیرضروری ردیف‌ها در JOIN پرهیز کنید و برنامهٔ اجرای پرس‌وجو را بررسی نمایید.",
        "sql");

    add(403,
        "Equi JOIN",
        "در این درس موضوع «Equi JOIN» را در بخش «الگوهای پیشرفته JOIN، Self Join، Lateral/Apply و بهینه‌سازی اتصال‌ها» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Equi JOIN: مفهوم اصلی و کاربرد آن را در «الگوهای پیشرفته JOIN، Self Join، Lateral/Apply و بهینه‌سازی اتصال‌ها» مشخص کنید.", "Equi JOIN: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT c.name, o.amount FROM customers c JOIN orders o ON o.customer_id = c.id;",
        "equi_join\nuses equality between keys",
        "از تکرار غیرضروری ردیف‌ها در JOIN پرهیز کنید و برنامهٔ اجرای پرس‌وجو را بررسی نمایید.",
        "sql");

    add(404,
        "Non-Equi JOIN",
        "در این درس موضوع «Non-Equi JOIN» را در بخش «الگوهای پیشرفته JOIN، Self Join، Lateral/Apply و بهینه‌سازی اتصال‌ها» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Non-Equi JOIN: مفهوم اصلی و کاربرد آن را در «الگوهای پیشرفته JOIN، Self Join، Lateral/Apply و بهینه‌سازی اتصال‌ها» مشخص کنید.", "Non-Equi JOIN: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT c.name, o.amount FROM customers c JOIN orders o ON o.amount >= 100 AND o.customer_id = c.id;",
        "non_equi\nadditional inequality/range condition",
        "از تکرار غیرضروری ردیف‌ها در JOIN پرهیز کنید و برنامهٔ اجرای پرس‌وجو را بررسی نمایید.",
        "sql");

    add(405,
        "Natural JOIN",
        "در این درس موضوع «Natural JOIN» را در بخش «الگوهای پیشرفته JOIN، Self Join، Lateral/Apply و بهینه‌سازی اتصال‌ها» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Natural JOIN: مفهوم اصلی و کاربرد آن را در «الگوهای پیشرفته JOIN، Self Join، Lateral/Apply و بهینه‌سازی اتصال‌ها» مشخص کنید.", "Natural JOIN: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT *\nFROM (SELECT 1 AS customer_id, 'Sara' AS name) c\nNATURAL JOIN (SELECT 1 AS customer_id, 100 AS amount) o;",
        "natural_join\ncustomer_id | name | amount\n1 | Sara | 100",
        "از تکرار غیرضروری ردیف‌ها در JOIN پرهیز کنید و برنامهٔ اجرای پرس‌وجو را بررسی نمایید.",
        "sql");

    add(406,
        "Lateral JOIN",
        "در این درس موضوع «Lateral JOIN» را در بخش «الگوهای پیشرفته JOIN، Self Join، Lateral/Apply و بهینه‌سازی اتصال‌ها» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Lateral JOIN: مفهوم اصلی و کاربرد آن را در «الگوهای پیشرفته JOIN، Self Join، Lateral/Apply و بهینه‌سازی اتصال‌ها» مشخص کنید.", "Lateral JOIN: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT c.name, recent.amount\nFROM customers c\nJOIN LATERAL (SELECT amount FROM orders o WHERE o.customer_id = c.id ORDER BY amount DESC LIMIT 1) recent ON TRUE;",
        "lateral\nsubquery references left table",
        "از تکرار غیرضروری ردیف‌ها در JOIN پرهیز کنید و برنامهٔ اجرای پرس‌وجو را بررسی نمایید.",
        "sql");

    add(407,
        "LATERAL Subqueries",
        "در این درس موضوع «LATERAL Subqueries» را در بخش «الگوهای پیشرفته JOIN، Self Join، Lateral/Apply و بهینه‌سازی اتصال‌ها» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["LATERAL Subqueries: مفهوم اصلی و کاربرد آن را در «الگوهای پیشرفته JOIN، Self Join، Lateral/Apply و بهینه‌سازی اتصال‌ها» مشخص کنید.", "LATERAL Subqueries: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT c.name, x.amount\nFROM customers c CROSS JOIN LATERAL (SELECT amount FROM orders o WHERE o.customer_id = c.id) x;",
        "lateral_subquery\nper-customer aggregate/row",
        "از تکرار غیرضروری ردیف‌ها در JOIN پرهیز کنید و برنامهٔ اجرای پرس‌وجو را بررسی نمایید.",
        "sql");

    add(408,
        "CROSS APPLY",
        "در این درس موضوع «CROSS APPLY» را در بخش «الگوهای پیشرفته JOIN، Self Join، Lateral/Apply و بهینه‌سازی اتصال‌ها» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["CROSS APPLY: مفهوم اصلی و کاربرد آن را در «الگوهای پیشرفته JOIN، Self Join، Lateral/Apply و بهینه‌سازی اتصال‌ها» مشخص کنید.", "CROSS APPLY: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT c.name, x.amount\nFROM customers c CROSS APPLY (SELECT TOP 1 amount FROM orders o WHERE o.customer_id = c.id ORDER BY amount DESC) x;",
        "cross_apply\nSQL Server lateral equivalent",
        "از تکرار غیرضروری ردیف‌ها در JOIN پرهیز کنید و برنامهٔ اجرای پرس‌وجو را بررسی نمایید.",
        "sql");

    add(409,
        "OUTER APPLY",
        "در این درس موضوع «OUTER APPLY» را در بخش «الگوهای پیشرفته JOIN، Self Join، Lateral/Apply و بهینه‌سازی اتصال‌ها» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["OUTER APPLY: مفهوم اصلی و کاربرد آن را در «الگوهای پیشرفته JOIN، Self Join، Lateral/Apply و بهینه‌سازی اتصال‌ها» مشخص کنید.", "OUTER APPLY: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT c.name, x.amount\nFROM customers c OUTER APPLY (SELECT TOP 1 amount FROM orders o WHERE o.customer_id = c.id) x;",
        "outer_apply\nkeeps customers without matches",
        "از تکرار غیرضروری ردیف‌ها در JOIN پرهیز کنید و برنامهٔ اجرای پرس‌وجو را بررسی نمایید.",
        "sql");

    add(410,
        "APPLY Operator in SQL Server",
        "در این درس موضوع «APPLY Operator in SQL Server» را در بخش «الگوهای پیشرفته JOIN، Self Join، Lateral/Apply و بهینه‌سازی اتصال‌ها» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["APPLY Operator in SQL Server: مفهوم اصلی و کاربرد آن را در «الگوهای پیشرفته JOIN، Self Join، Lateral/Apply و بهینه‌سازی اتصال‌ها» مشخص کنید.", "APPLY Operator in SQL Server: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT c.name, x.amount\nFROM customers c CROSS APPLY (SELECT amount FROM orders o WHERE o.customer_id = c.id) x;",
        "apply_operator\nT-SQL CROSS/OUTER APPLY",
        "از تکرار غیرضروری ردیف‌ها در JOIN پرهیز کنید و برنامهٔ اجرای پرس‌وجو را بررسی نمایید.",
        "sql");

    add(411,
        "JOIN with Aggregate Queries",
        "در این درس موضوع «JOIN with Aggregate Queries» را در بخش «الگوهای پیشرفته JOIN، Self Join، Lateral/Apply و بهینه‌سازی اتصال‌ها» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["JOIN with Aggregate Queries: مفهوم اصلی و کاربرد آن را در «الگوهای پیشرفته JOIN، Self Join، Lateral/Apply و بهینه‌سازی اتصال‌ها» مشخص کنید.", "JOIN with Aggregate Queries: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT c.name, totals.total\nFROM customers c JOIN (SELECT customer_id, SUM(amount) AS total FROM orders GROUP BY customer_id) totals ON totals.customer_id = c.id;",
        "aggregate_join\njoin pre-aggregated values",
        "از تکرار غیرضروری ردیف‌ها در JOIN پرهیز کنید و برنامهٔ اجرای پرس‌وجو را بررسی نمایید.",
        "sql");

    add(412,
        "JOIN with Subqueries",
        "در این درس موضوع «JOIN with Subqueries» را در بخش «الگوهای پیشرفته JOIN، Self Join، Lateral/Apply و بهینه‌سازی اتصال‌ها» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["JOIN with Subqueries: مفهوم اصلی و کاربرد آن را در «الگوهای پیشرفته JOIN، Self Join، Lateral/Apply و بهینه‌سازی اتصال‌ها» مشخص کنید.", "JOIN with Subqueries: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT c.name, o.amount\nFROM customers c JOIN (SELECT customer_id, amount FROM orders WHERE amount > 100) o ON o.customer_id = c.id;",
        "subquery_join\nderived table joined to customers",
        "از تکرار غیرضروری ردیف‌ها در JOIN پرهیز کنید و برنامهٔ اجرای پرس‌وجو را بررسی نمایید.",
        "sql");

    add(413,
        "JOIN with CTEs",
        "در این درس موضوع «JOIN with CTEs» را در بخش «الگوهای پیشرفته JOIN، Self Join، Lateral/Apply و بهینه‌سازی اتصال‌ها» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["JOIN with CTEs: مفهوم اصلی و کاربرد آن را در «الگوهای پیشرفته JOIN، Self Join، Lateral/Apply و بهینه‌سازی اتصال‌ها» مشخص کنید.", "JOIN with CTEs: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "WITH paid AS (SELECT * FROM orders WHERE status = 'paid')\nSELECT c.name, p.amount FROM customers c JOIN paid p ON p.customer_id = c.id;",
        "cte_join\nname | amount\nSara | 250.00",
        "از تکرار غیرضروری ردیف‌ها در JOIN پرهیز کنید و برنامهٔ اجرای پرس‌وجو را بررسی نمایید.",
        "sql");

    add(414,
        "JOIN with Multiple Relationships",
        "در این درس موضوع «JOIN with Multiple Relationships» را در بخش «الگوهای پیشرفته JOIN، Self Join، Lateral/Apply و بهینه‌سازی اتصال‌ها» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["JOIN with Multiple Relationships: مفهوم اصلی و کاربرد آن را در «الگوهای پیشرفته JOIN، Self Join، Lateral/Apply و بهینه‌سازی اتصال‌ها» مشخص کنید.", "JOIN with Multiple Relationships: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT c.name, o.amount, p.name AS product\nFROM customers c\nJOIN orders o ON o.customer_id = c.id\nJOIN order_items oi ON oi.order_id = o.id\nJOIN products p ON p.id = oi.product_id;",
        "multiple_relationships\ncustomer -> order -> item -> product",
        "از تکرار غیرضروری ردیف‌ها در JOIN پرهیز کنید و برنامهٔ اجرای پرس‌وجو را بررسی نمایید.",
        "sql");

    add(415,
        "Anti JOIN",
        "در این درس موضوع «Anti JOIN» را در بخش «الگوهای پیشرفته JOIN، Self Join، Lateral/Apply و بهینه‌سازی اتصال‌ها» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Anti JOIN: مفهوم اصلی و کاربرد آن را در «الگوهای پیشرفته JOIN، Self Join، Lateral/Apply و بهینه‌سازی اتصال‌ها» مشخص کنید.", "Anti JOIN: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT c.name FROM customers c LEFT JOIN orders o ON o.customer_id = c.id WHERE o.id IS NULL;",
        "anti_join\ncustomers without orders",
        "از تکرار غیرضروری ردیف‌ها در JOIN پرهیز کنید و برنامهٔ اجرای پرس‌وجو را بررسی نمایید.",
        "sql");

    add(416,
        "Semi JOIN",
        "در این درس موضوع «Semi JOIN» را در بخش «الگوهای پیشرفته JOIN، Self Join، Lateral/Apply و بهینه‌سازی اتصال‌ها» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Semi JOIN: مفهوم اصلی و کاربرد آن را در «الگوهای پیشرفته JOIN، Self Join، Lateral/Apply و بهینه‌سازی اتصال‌ها» مشخص کنید.", "Semi JOIN: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT c.name FROM customers c WHERE EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id);",
        "semi_join\ncustomers with at least one order",
        "از تکرار غیرضروری ردیف‌ها در JOIN پرهیز کنید و برنامهٔ اجرای پرس‌وجو را بررسی نمایید.",
        "sql");

    add(417,
        "Anti-Semi JOIN",
        "در این درس موضوع «Anti-Semi JOIN» را در بخش «الگوهای پیشرفته JOIN، Self Join، Lateral/Apply و بهینه‌سازی اتصال‌ها» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Anti-Semi JOIN: مفهوم اصلی و کاربرد آن را در «الگوهای پیشرفته JOIN، Self Join، Lateral/Apply و بهینه‌سازی اتصال‌ها» مشخص کنید.", "Anti-Semi JOIN: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT c.name FROM customers c WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id);",
        "anti_semi\nmissing relationship query",
        "از تکرار غیرضروری ردیف‌ها در JOIN پرهیز کنید و برنامهٔ اجرای پرس‌وجو را بررسی نمایید.",
        "sql");

    add(418,
        "Finding Missing Relationships",
        "در این درس موضوع «Finding Missing Relationships» را در بخش «الگوهای پیشرفته JOIN، Self Join، Lateral/Apply و بهینه‌سازی اتصال‌ها» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Finding Missing Relationships: مفهوم اصلی و کاربرد آن را در «الگوهای پیشرفته JOIN، Self Join، Lateral/Apply و بهینه‌سازی اتصال‌ها» مشخص کنید.", "Finding Missing Relationships: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT p.name FROM products p LEFT JOIN order_items oi ON oi.product_id = p.id WHERE oi.product_id IS NULL;",
        "missing_relationships\nproducts never ordered",
        "از تکرار غیرضروری ردیف‌ها در JOIN پرهیز کنید و برنامهٔ اجرای پرس‌وجو را بررسی نمایید.",
        "sql");

    add(419,
        "Handling Duplicate Rows in JOINs",
        "در این درس موضوع «Handling Duplicate Rows in JOINs» را در بخش «الگوهای پیشرفته JOIN، Self Join، Lateral/Apply و بهینه‌سازی اتصال‌ها» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Handling Duplicate Rows in JOINs: مفهوم اصلی و کاربرد آن را در «الگوهای پیشرفته JOIN، Self Join، Lateral/Apply و بهینه‌سازی اتصال‌ها» مشخص کنید.", "Handling Duplicate Rows in JOINs: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT DISTINCT c.id, c.name FROM customers c JOIN orders o ON o.customer_id = c.id;",
        "duplicate_handling\nDISTINCT removes join duplicates",
        "از تکرار غیرضروری ردیف‌ها در JOIN پرهیز کنید و برنامهٔ اجرای پرس‌وجو را بررسی نمایید.",
        "sql");

    add(420,
        "JOIN Performance and Optimization",
        "در این درس موضوع «JOIN Performance and Optimization» را در بخش «الگوهای پیشرفته JOIN، Self Join، Lateral/Apply و بهینه‌سازی اتصال‌ها» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["JOIN Performance and Optimization: مفهوم اصلی و کاربرد آن را در «الگوهای پیشرفته JOIN، Self Join، Lateral/Apply و بهینه‌سازی اتصال‌ها» مشخص کنید.", "JOIN Performance and Optimization: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE INDEX idx_orders_customer_id ON orders (customer_id);",
        "optimization\nindex join key on the many side",
        "از تکرار غیرضروری ردیف‌ها در JOIN پرهیز کنید و برنامهٔ اجرای پرس‌وجو را بررسی نمایید.",
        "sql");

})();
