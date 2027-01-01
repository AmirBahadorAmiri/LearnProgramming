(function () {
    const add = sqlGroup("30. SQL UPDATE, DELETE and UPSERT");

    add(581,
        "Introduction to UPDATE",
        "در این درس موضوع «Introduction to UPDATE» را در بخش «تغییر و حذف داده با UPDATE/DELETE، UPSERT و MERGE» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Introduction to UPDATE: مفهوم اصلی و کاربرد آن را در «تغییر و حذف داده با UPDATE/DELETE، UPSERT و MERGE» مشخص کنید.", "Introduction to UPDATE: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "UPDATE customers SET city = 'Mashhad' WHERE id = 2;",
        "intro\nmodifies existing rows",
        "همیشه پیش از UPDATE/DELETE شرط WHERE را با SELECT آزمایش کنید و در صورت نیاز تراکنش ببندید.",
        "sql");

    add(582,
        "UPDATE Statement",
        "در این درس موضوع «UPDATE Statement» را در بخش «تغییر و حذف داده با UPDATE/DELETE، UPSERT و MERGE» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["UPDATE Statement: مفهوم اصلی و کاربرد آن را در «تغییر و حذف داده با UPDATE/DELETE، UPSERT و MERGE» مشخص کنید.", "UPDATE Statement: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "UPDATE customers SET city = 'Mashhad' WHERE id = 2;",
        "statement\nUPDATE table SET column = value WHERE condition",
        "همیشه پیش از UPDATE/DELETE شرط WHERE را با SELECT آزمایش کنید و در صورت نیاز تراکنش ببندید.",
        "sql");

    add(583,
        "Updating One Column",
        "در این درس موضوع «Updating One Column» را در بخش «تغییر و حذف داده با UPDATE/DELETE، UPSERT و MERGE» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Updating One Column: مفهوم اصلی و کاربرد آن را در «تغییر و حذف داده با UPDATE/DELETE، UPSERT و MERGE» مشخص کنید.", "Updating One Column: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "UPDATE customers SET active = TRUE WHERE id = 1;",
        "one_column\n1 row updated",
        "همیشه پیش از UPDATE/DELETE شرط WHERE را با SELECT آزمایش کنید و در صورت نیاز تراکنش ببندید.",
        "sql");

    add(584,
        "Updating Multiple Columns",
        "در این درس موضوع «Updating Multiple Columns» را در بخش «تغییر و حذف داده با UPDATE/DELETE، UPSERT و MERGE» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Updating Multiple Columns: مفهوم اصلی و کاربرد آن را در «تغییر و حذف داده با UPDATE/DELETE، UPSERT و MERGE» مشخص کنید.", "Updating Multiple Columns: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "UPDATE customers SET city = 'Tehran', active = TRUE WHERE id = 1;",
        "multiple_columns\nmultiple assignments separated by commas",
        "همیشه پیش از UPDATE/DELETE شرط WHERE را با SELECT آزمایش کنید و در صورت نیاز تراکنش ببندید.",
        "sql");

    add(585,
        "UPDATE with WHERE",
        "در این درس موضوع «UPDATE with WHERE» را در بخش «تغییر و حذف داده با UPDATE/DELETE، UPSERT و MERGE» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["UPDATE with WHERE: مفهوم اصلی و کاربرد آن را در «تغییر و حذف داده با UPDATE/DELETE، UPSERT و MERGE» مشخص کنید.", "UPDATE with WHERE: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "UPDATE orders SET status = 'paid' WHERE amount >= 100;",
        "where\nfilters which rows change",
        "همیشه پیش از UPDATE/DELETE شرط WHERE را با SELECT آزمایش کنید و در صورت نیاز تراکنش ببندید.",
        "sql");

    add(586,
        "UPDATE with Expressions",
        "در این درس موضوع «UPDATE with Expressions» را در بخش «تغییر و حذف داده با UPDATE/DELETE، UPSERT و MERGE» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["UPDATE with Expressions: مفهوم اصلی و کاربرد آن را در «تغییر و حذف داده با UPDATE/DELETE، UPSERT و MERGE» مشخص کنید.", "UPDATE with Expressions: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "UPDATE orders SET amount = amount * 1.1 WHERE id = 1;",
        "expressions\namount increased by 10 percent",
        "همیشه پیش از UPDATE/DELETE شرط WHERE را با SELECT آزمایش کنید و در صورت نیاز تراکنش ببندید.",
        "sql");

    add(587,
        "UPDATE with Subqueries",
        "در این درس موضوع «UPDATE with Subqueries» را در بخش «تغییر و حذف داده با UPDATE/DELETE، UPSERT و MERGE» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["UPDATE with Subqueries: مفهوم اصلی و کاربرد آن را در «تغییر و حذف داده با UPDATE/DELETE، UPSERT و MERGE» مشخص کنید.", "UPDATE with Subqueries: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "UPDATE orders SET customer_id = (SELECT id FROM customers WHERE name = 'Sara') WHERE customer_id IS NULL;",
        "subqueries\nderives target value",
        "همیشه پیش از UPDATE/DELETE شرط WHERE را با SELECT آزمایش کنید و در صورت نیاز تراکنش ببندید.",
        "sql");

    add(588,
        "UPDATE with JOIN",
        "در این درس موضوع «UPDATE with JOIN» را در بخش «تغییر و حذف داده با UPDATE/DELETE، UPSERT و MERGE» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["UPDATE with JOIN: مفهوم اصلی و کاربرد آن را در «تغییر و حذف داده با UPDATE/DELETE، UPSERT و MERGE» مشخص کنید.", "UPDATE with JOIN: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "UPDATE orders o SET status = 'vip' FROM customers c WHERE o.customer_id = c.id AND c.city = 'Tehran';",
        "join_update\nPostgreSQL UPDATE ... FROM",
        "همیشه پیش از UPDATE/DELETE شرط WHERE را با SELECT آزمایش کنید و در صورت نیاز تراکنش ببندید.",
        "sql");

    add(589,
        "UPDATE with FROM",
        "در این درس موضوع «UPDATE with FROM» را در بخش «تغییر و حذف داده با UPDATE/DELETE، UPSERT و MERGE» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["UPDATE with FROM: مفهوم اصلی و کاربرد آن را در «تغییر و حذف داده با UPDATE/DELETE، UPSERT و MERGE» مشخص کنید.", "UPDATE with FROM: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "UPDATE orders SET status = 'vip' WHERE customer_id IN (SELECT id FROM customers WHERE city = 'Tehran');",
        "from_clause\nportable subquery alternative",
        "همیشه پیش از UPDATE/DELETE شرط WHERE را با SELECT آزمایش کنید و در صورت نیاز تراکنش ببندید.",
        "sql");

    add(590,
        "UPDATE RETURNING",
        "در این درس موضوع «UPDATE RETURNING» را در بخش «تغییر و حذف داده با UPDATE/DELETE، UPSERT و MERGE» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["UPDATE RETURNING: مفهوم اصلی و کاربرد آن را در «تغییر و حذف داده با UPDATE/DELETE، UPSERT و MERGE» مشخص کنید.", "UPDATE RETURNING: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "UPDATE orders SET status = 'paid' WHERE id = 1 RETURNING id, status;",
        "update_returning\nid | status\n1 | paid",
        "همیشه پیش از UPDATE/DELETE شرط WHERE را با SELECT آزمایش کنید و در صورت نیاز تراکنش ببندید.",
        "sql");

    add(591,
        "Introduction to DELETE",
        "در این درس موضوع «Introduction to DELETE» را در بخش «تغییر و حذف داده با UPDATE/DELETE، UPSERT و MERGE» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Introduction to DELETE: مفهوم اصلی و کاربرد آن را در «تغییر و حذف داده با UPDATE/DELETE، UPSERT و MERGE» مشخص کنید.", "Introduction to DELETE: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "DELETE FROM orders WHERE status = 'cancelled';",
        "delete_intro\nremoves matching rows",
        "همیشه پیش از UPDATE/DELETE شرط WHERE را با SELECT آزمایش کنید و در صورت نیاز تراکنش ببندید.",
        "sql");

    add(592,
        "DELETE Statement",
        "در این درس موضوع «DELETE Statement» را در بخش «تغییر و حذف داده با UPDATE/DELETE، UPSERT و MERGE» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["DELETE Statement: مفهوم اصلی و کاربرد آن را در «تغییر و حذف داده با UPDATE/DELETE، UPSERT و MERGE» مشخص کنید.", "DELETE Statement: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "DELETE FROM orders WHERE status = 'cancelled';",
        "delete_statement\nDELETE FROM table WHERE condition",
        "همیشه پیش از UPDATE/DELETE شرط WHERE را با SELECT آزمایش کنید و در صورت نیاز تراکنش ببندید.",
        "sql");

    add(593,
        "DELETE with WHERE",
        "در این درس موضوع «DELETE with WHERE» را در بخش «تغییر و حذف داده با UPDATE/DELETE، UPSERT و MERGE» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["DELETE with WHERE: مفهوم اصلی و کاربرد آن را در «تغییر و حذف داده با UPDATE/DELETE، UPSERT و MERGE» مشخص کنید.", "DELETE with WHERE: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "DELETE FROM orders WHERE amount < 50;",
        "delete_where\nonly low-value rows removed",
        "همیشه پیش از UPDATE/DELETE شرط WHERE را با SELECT آزمایش کنید و در صورت نیاز تراکنش ببندید.",
        "sql");

    add(594,
        "DELETE with Subqueries",
        "در این درس موضوع «DELETE with Subqueries» را در بخش «تغییر و حذف داده با UPDATE/DELETE، UPSERT و MERGE» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["DELETE with Subqueries: مفهوم اصلی و کاربرد آن را در «تغییر و حذف داده با UPDATE/DELETE، UPSERT و MERGE» مشخص کنید.", "DELETE with Subqueries: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "DELETE FROM orders WHERE customer_id IN (SELECT id FROM customers WHERE active = FALSE);",
        "delete_subquery\nremoves inactive customers' orders",
        "همیشه پیش از UPDATE/DELETE شرط WHERE را با SELECT آزمایش کنید و در صورت نیاز تراکنش ببندید.",
        "sql");

    add(595,
        "DELETE with JOIN",
        "در این درس موضوع «DELETE with JOIN» را در بخش «تغییر و حذف داده با UPDATE/DELETE، UPSERT و MERGE» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["DELETE with JOIN: مفهوم اصلی و کاربرد آن را در «تغییر و حذف داده با UPDATE/DELETE، UPSERT و MERGE» مشخص کنید.", "DELETE with JOIN: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "DELETE FROM orders o USING customers c WHERE o.customer_id = c.id AND c.active = FALSE;",
        "delete_join\nPostgreSQL DELETE ... USING",
        "همیشه پیش از UPDATE/DELETE شرط WHERE را با SELECT آزمایش کنید و در صورت نیاز تراکنش ببندید.",
        "sql");

    add(596,
        "DELETE RETURNING",
        "در این درس موضوع «DELETE RETURNING» را در بخش «تغییر و حذف داده با UPDATE/DELETE، UPSERT و MERGE» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["DELETE RETURNING: مفهوم اصلی و کاربرد آن را در «تغییر و حذف داده با UPDATE/DELETE، UPSERT و MERGE» مشخص کنید.", "DELETE RETURNING: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "DELETE FROM orders WHERE id = 3 RETURNING id, amount;",
        "delete_returning\nid | amount\n3 | 80.00",
        "همیشه پیش از UPDATE/DELETE شرط WHERE را با SELECT آزمایش کنید و در صورت نیاز تراکنش ببندید.",
        "sql");

    add(597,
        "TRUNCATE TABLE",
        "در این درس موضوع «TRUNCATE TABLE» را در بخش «تغییر و حذف داده با UPDATE/DELETE، UPSERT و MERGE» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["TRUNCATE TABLE: مفهوم اصلی و کاربرد آن را در «تغییر و حذف داده با UPDATE/DELETE، UPSERT و MERGE» مشخص کنید.", "TRUNCATE TABLE: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "TRUNCATE TABLE order_items;",
        "truncate\nremoves all rows faster than DELETE",
        "همیشه پیش از UPDATE/DELETE شرط WHERE را با SELECT آزمایش کنید و در صورت نیاز تراکنش ببندید.",
        "sql");

    add(598,
        "UPSERT Concepts",
        "در این درس موضوع «UPSERT Concepts» را در بخش «تغییر و حذف داده با UPDATE/DELETE، UPSERT و MERGE» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["UPSERT Concepts: مفهوم اصلی و کاربرد آن را در «تغییر و حذف داده با UPDATE/DELETE، UPSERT و MERGE» مشخص کنید.", "UPSERT Concepts: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "INSERT INTO customers (id, name, city) VALUES (1, 'Sara', 'Tehran')\nON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, city = EXCLUDED.city;",
        "upsert_concepts\ninsert or update on key conflict",
        "همیشه پیش از UPDATE/DELETE شرط WHERE را با SELECT آزمایش کنید و در صورت نیاز تراکنش ببندید.",
        "sql");

    add(599,
        "INSERT ON CONFLICT",
        "در این درس موضوع «INSERT ON CONFLICT» را در بخش «تغییر و حذف داده با UPDATE/DELETE، UPSERT و MERGE» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["INSERT ON CONFLICT: مفهوم اصلی و کاربرد آن را در «تغییر و حذف داده با UPDATE/DELETE، UPSERT و MERGE» مشخص کنید.", "INSERT ON CONFLICT: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "INSERT INTO products (id, name, price) VALUES (1, 'Book', 20)\nON CONFLICT (id) DO UPDATE SET price = EXCLUDED.price;",
        "on_conflict\nPostgreSQL/SQLite upsert syntax",
        "همیشه پیش از UPDATE/DELETE شرط WHERE را با SELECT آزمایش کنید و در صورت نیاز تراکنش ببندید.",
        "sql");

    add(600,
        "MERGE Statement",
        "در این درس موضوع «MERGE Statement» را در بخش «تغییر و حذف داده با UPDATE/DELETE، UPSERT و MERGE» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["MERGE Statement: مفهوم اصلی و کاربرد آن را در «تغییر و حذف داده با UPDATE/DELETE، UPSERT و MERGE» مشخص کنید.", "MERGE Statement: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "MERGE INTO products AS p\nUSING (SELECT 1 AS id, 'Book' AS name, 22.00 AS price) AS src ON p.id = src.id\nWHEN MATCHED THEN UPDATE SET price = src.price\nWHEN NOT MATCHED THEN INSERT (id, name, price) VALUES (src.id, src.name, src.price);",
        "merge\nconditional insert/update in one statement",
        "همیشه پیش از UPDATE/DELETE شرط WHERE را با SELECT آزمایش کنید و در صورت نیاز تراکنش ببندید.",
        "sql");

})();
