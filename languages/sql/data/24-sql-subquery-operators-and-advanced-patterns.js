(function () {
    const add = sqlGroup("24. SQL Subquery Operators and Advanced Patterns");

    add(461,
        "EXISTS Operator",
        "در این درس موضوع «EXISTS Operator» را در بخش «عملگرهای EXISTS، IN، ANY، ALL و الگوهای پیشرفته زیرپرس‌وجو» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["EXISTS Operator: مفهوم اصلی و کاربرد آن را در «عملگرهای EXISTS، IN، ANY، ALL و الگوهای پیشرفته زیرپرس‌وجو» مشخص کنید.", "EXISTS Operator: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT c.name FROM customers c WHERE EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id);",
        "exists\nreturns true when a row exists",
        "برای مقایسه با مجموعه‌ها، EXISTS را در برابر IN و NULL بررسی کنید.",
        "sql");

    add(462,
        "NOT EXISTS",
        "در این درس موضوع «NOT EXISTS» را در بخش «عملگرهای EXISTS، IN، ANY، ALL و الگوهای پیشرفته زیرپرس‌وجو» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["NOT EXISTS: مفهوم اصلی و کاربرد آن را در «عملگرهای EXISTS، IN، ANY، ALL و الگوهای پیشرفته زیرپرس‌وجو» مشخص کنید.", "NOT EXISTS: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT c.name FROM customers c WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id);",
        "not_exists\ncustomers with no orders",
        "برای مقایسه با مجموعه‌ها، EXISTS را در برابر IN و NULL بررسی کنید.",
        "sql");

    add(463,
        "IN with Subqueries",
        "در این درس موضوع «IN with Subqueries» را در بخش «عملگرهای EXISTS، IN، ANY، ALL و الگوهای پیشرفته زیرپرس‌وجو» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["IN with Subqueries: مفهوم اصلی و کاربرد آن را در «عملگرهای EXISTS، IN، ANY، ALL و الگوهای پیشرفته زیرپرس‌وجو» مشخص کنید.", "IN with Subqueries: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT name FROM customers WHERE id IN (SELECT customer_id FROM orders WHERE amount > 100);",
        "in_subquery\nname\nSara",
        "برای مقایسه با مجموعه‌ها، EXISTS را در برابر IN و NULL بررسی کنید.",
        "sql");

    add(464,
        "NOT IN with Subqueries",
        "در این درس موضوع «NOT IN with Subqueries» را در بخش «عملگرهای EXISTS، IN، ANY، ALL و الگوهای پیشرفته زیرپرس‌وجو» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["NOT IN with Subqueries: مفهوم اصلی و کاربرد آن را در «عملگرهای EXISTS، IN، ANY، ALL و الگوهای پیشرفته زیرپرس‌وجو» مشخص کنید.", "NOT IN with Subqueries: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT name FROM customers WHERE id NOT IN (SELECT customer_id FROM orders WHERE amount > 100);",
        "not_in_subquery\nwatch NULLs in the subquery list",
        "برای مقایسه با مجموعه‌ها، EXISTS را در برابر IN و NULL بررسی کنید.",
        "sql");

    add(465,
        "ANY Operator",
        "در این درس موضوع «ANY Operator» را در بخش «عملگرهای EXISTS، IN، ANY، ALL و الگوهای پیشرفته زیرپرس‌وجو» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["ANY Operator: مفهوم اصلی و کاربرد آن را در «عملگرهای EXISTS، IN، ANY، ALL و الگوهای پیشرفته زیرپرس‌وجو» مشخص کنید.", "ANY Operator: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT amount FROM orders WHERE amount > ANY (SELECT amount FROM orders WHERE customer_id = 2);",
        "any\ngreater than at least one value",
        "برای مقایسه با مجموعه‌ها، EXISTS را در برابر IN و NULL بررسی کنید.",
        "sql");

    add(466,
        "SOME Operator",
        "در این درس موضوع «SOME Operator» را در بخش «عملگرهای EXISTS، IN، ANY، ALL و الگوهای پیشرفته زیرپرس‌وجو» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["SOME Operator: مفهوم اصلی و کاربرد آن را در «عملگرهای EXISTS، IN، ANY، ALL و الگوهای پیشرفته زیرپرس‌وجو» مشخص کنید.", "SOME Operator: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT amount FROM orders WHERE amount > SOME (SELECT amount FROM orders WHERE customer_id = 2);",
        "some\nSOME is synonym for ANY",
        "برای مقایسه با مجموعه‌ها، EXISTS را در برابر IN و NULL بررسی کنید.",
        "sql");

    add(467,
        "ALL Operator",
        "در این درس موضوع «ALL Operator» را در بخش «عملگرهای EXISTS، IN، ANY، ALL و الگوهای پیشرفته زیرپرس‌وجو» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["ALL Operator: مفهوم اصلی و کاربرد آن را در «عملگرهای EXISTS، IN، ANY، ALL و الگوهای پیشرفته زیرپرس‌وجو» مشخص کنید.", "ALL Operator: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT amount FROM orders WHERE amount > ALL (SELECT amount FROM orders WHERE customer_id = 2);",
        "all\ngreater than every value",
        "برای مقایسه با مجموعه‌ها، EXISTS را در برابر IN و NULL بررسی کنید.",
        "sql");

    add(468,
        "Scalar Subquery Comparisons",
        "در این درس موضوع «Scalar Subquery Comparisons» را در بخش «عملگرهای EXISTS، IN، ANY، ALL و الگوهای پیشرفته زیرپرس‌وجو» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Scalar Subquery Comparisons: مفهوم اصلی و کاربرد آن را در «عملگرهای EXISTS، IN، ANY، ALL و الگوهای پیشرفته زیرپرس‌وجو» مشخص کنید.", "Scalar Subquery Comparisons: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT name FROM customers WHERE (SELECT COUNT(*) FROM orders o WHERE o.customer_id = customers.id) > 0;",
        "scalar_comparison\nname\nSara\nAli",
        "برای مقایسه با مجموعه‌ها، EXISTS را در برابر IN و NULL بررسی کنید.",
        "sql");

    add(469,
        "Row Subqueries",
        "در این درس موضوع «Row Subqueries» را در بخش «عملگرهای EXISTS، IN، ANY، ALL و الگوهای پیشرفته زیرپرس‌وجو» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Row Subqueries: مفهوم اصلی و کاربرد آن را در «عملگرهای EXISTS، IN، ANY، ALL و الگوهای پیشرفته زیرپرس‌وجو» مشخص کنید.", "Row Subqueries: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT name FROM customers WHERE (id, city) IN (SELECT customer_id, city FROM orders);",
        "row_subquery\ncompares a row value",
        "برای مقایسه با مجموعه‌ها، EXISTS را در برابر IN و NULL بررسی کنید.",
        "sql");

    add(470,
        "Table Subqueries",
        "در این درس موضوع «Table Subqueries» را در بخش «عملگرهای EXISTS، IN، ANY، ALL و الگوهای پیشرفته زیرپرس‌وجو» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Table Subqueries: مفهوم اصلی و کاربرد آن را در «عملگرهای EXISTS، IN، ANY، ALL و الگوهای پیشرفته زیرپرس‌وجو» مشخص کنید.", "Table Subqueries: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT total.customer_id, total.amount FROM (SELECT customer_id, SUM(amount) AS amount FROM orders GROUP BY customer_id) total;",
        "table_subquery\nresult used as a table",
        "برای مقایسه با مجموعه‌ها، EXISTS را در برابر IN و NULL بررسی کنید.",
        "sql");

    add(471,
        "Correlated EXISTS",
        "در این درس موضوع «Correlated EXISTS» را در بخش «عملگرهای EXISTS، IN، ANY، ALL و الگوهای پیشرفته زیرپرس‌وجو» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Correlated EXISTS: مفهوم اصلی و کاربرد آن را در «عملگرهای EXISTS، IN، ANY، ALL و الگوهای پیشرفته زیرپرس‌وجو» مشخص کنید.", "Correlated EXISTS: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT c.name FROM customers c WHERE EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id AND o.status = 'paid');",
        "correlated_exists\ncorrelated condition with status",
        "برای مقایسه با مجموعه‌ها، EXISTS را در برابر IN و NULL بررسی کنید.",
        "sql");

    add(472,
        "Correlated NOT EXISTS",
        "در این درس موضوع «Correlated NOT EXISTS» را در بخش «عملگرهای EXISTS، IN، ANY، ALL و الگوهای پیشرفته زیرپرس‌وجو» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Correlated NOT EXISTS: مفهوم اصلی و کاربرد آن را در «عملگرهای EXISTS، IN، ANY، ALL و الگوهای پیشرفته زیرپرس‌وجو» مشخص کنید.", "Correlated NOT EXISTS: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT c.name FROM customers c WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id);",
        "correlated_not_exists\nanti-semi pattern",
        "برای مقایسه با مجموعه‌ها، EXISTS را در برابر IN و NULL بررسی کنید.",
        "sql");

    add(473,
        "Subqueries with Aggregates",
        "در این درس موضوع «Subqueries with Aggregates» را در بخش «عملگرهای EXISTS، IN، ANY، ALL و الگوهای پیشرفته زیرپرس‌وجو» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Subqueries with Aggregates: مفهوم اصلی و کاربرد آن را در «عملگرهای EXISTS، IN، ANY، ALL و الگوهای پیشرفته زیرپرس‌وجو» مشخص کنید.", "Subqueries with Aggregates: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT name, (SELECT SUM(amount) FROM orders o WHERE o.customer_id = c.id) AS total FROM customers c;",
        "aggregates\ncorrelated aggregate in SELECT",
        "برای مقایسه با مجموعه‌ها، EXISTS را در برابر IN و NULL بررسی کنید.",
        "sql");

    add(474,
        "Subqueries with GROUP BY",
        "در این درس موضوع «Subqueries with GROUP BY» را در بخش «عملگرهای EXISTS، IN، ANY، ALL و الگوهای پیشرفته زیرپرس‌وجو» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Subqueries with GROUP BY: مفهوم اصلی و کاربرد آن را در «عملگرهای EXISTS، IN، ANY، ALL و الگوهای پیشرفته زیرپرس‌وجو» مشخص کنید.", "Subqueries with GROUP BY: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT status, COUNT(*) AS total FROM orders o WHERE customer_id IN (SELECT id FROM customers WHERE city = 'Tehran') GROUP BY status;",
        "group_by\nsubquery filters before grouping",
        "برای مقایسه با مجموعه‌ها، EXISTS را در برابر IN و NULL بررسی کنید.",
        "sql");

    add(475,
        "Subqueries with JOIN",
        "در این درس موضوع «Subqueries with JOIN» را در بخش «عملگرهای EXISTS، IN، ANY، ALL و الگوهای پیشرفته زیرپرس‌وجو» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Subqueries with JOIN: مفهوم اصلی و کاربرد آن را در «عملگرهای EXISTS، IN، ANY، ALL و الگوهای پیشرفته زیرپرس‌وجو» مشخص کنید.", "Subqueries with JOIN: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT c.name, o.amount FROM customers c JOIN orders o ON o.customer_id = c.id WHERE o.id IN (SELECT id FROM orders WHERE amount > 100);",
        "join\nsubquery combined with join",
        "برای مقایسه با مجموعه‌ها، EXISTS را در برابر IN و NULL بررسی کنید.",
        "sql");

    add(476,
        "Subqueries with CASE",
        "در این درس موضوع «Subqueries with CASE» را در بخش «عملگرهای EXISTS، IN، ANY، ALL و الگوهای پیشرفته زیرپرس‌وجو» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Subqueries with CASE: مفهوم اصلی و کاربرد آن را در «عملگرهای EXISTS، IN، ANY، ALL و الگوهای پیشرفته زیرپرس‌وجو» مشخص کنید.", "Subqueries with CASE: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT id, CASE WHEN customer_id IN (SELECT id FROM customers WHERE city = 'Tehran') THEN 'local' ELSE 'other' END AS zone FROM orders;",
        "case\nconditional classification with subquery",
        "برای مقایسه با مجموعه‌ها، EXISTS را در برابر IN و NULL بررسی کنید.",
        "sql");

    add(477,
        "Finding Duplicate Records",
        "در این درس موضوع «Finding Duplicate Records» را در بخش «عملگرهای EXISTS، IN، ANY، ALL و الگوهای پیشرفته زیرپرس‌وجو» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Finding Duplicate Records: مفهوم اصلی و کاربرد آن را در «عملگرهای EXISTS، IN، ANY، ALL و الگوهای پیشرفته زیرپرس‌وجو» مشخص کنید.", "Finding Duplicate Records: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT customer_id, COUNT(*) AS cnt FROM orders GROUP BY customer_id HAVING COUNT(*) > 1;",
        "duplicates\ncustomer_id | cnt\n1 | 2",
        "برای مقایسه با مجموعه‌ها، EXISTS را در برابر IN و NULL بررسی کنید.",
        "sql");

    add(478,
        "Finding Missing Records",
        "در این درس موضوع «Finding Missing Records» را در بخش «عملگرهای EXISTS، IN، ANY، ALL و الگوهای پیشرفته زیرپرس‌وجو» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Finding Missing Records: مفهوم اصلی و کاربرد آن را در «عملگرهای EXISTS، IN، ANY، ALL و الگوهای پیشرفته زیرپرس‌وجو» مشخص کنید.", "Finding Missing Records: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT c.id FROM customers c LEFT JOIN orders o ON o.customer_id = c.id WHERE o.id IS NULL;",
        "missing_records\nfind customers without orders",
        "برای مقایسه با مجموعه‌ها، EXISTS را در برابر IN و NULL بررسی کنید.",
        "sql");

    add(479,
        "Top-N per Group with Subqueries",
        "در این درس موضوع «Top-N per Group with Subqueries» را در بخش «عملگرهای EXISTS، IN، ANY، ALL و الگوهای پیشرفته زیرپرس‌وجو» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Top-N per Group with Subqueries: مفهوم اصلی و کاربرد آن را در «عملگرهای EXISTS، IN، ANY، ALL و الگوهای پیشرفته زیرپرس‌وجو» مشخص کنید.", "Top-N per Group with Subqueries: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT * FROM (SELECT customer_id, amount, ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY amount DESC) AS rn FROM orders) t WHERE rn = 1;",
        "top_n_per_group\nlatest/highest order per customer",
        "برای مقایسه با مجموعه‌ها، EXISTS را در برابر IN و NULL بررسی کنید.",
        "sql");

    add(480,
        "Advanced Subquery Optimization",
        "در این درس موضوع «Advanced Subquery Optimization» را در بخش «عملگرهای EXISTS، IN، ANY، ALL و الگوهای پیشرفته زیرپرس‌وجو» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Advanced Subquery Optimization: مفهوم اصلی و کاربرد آن را در «عملگرهای EXISTS، IN، ANY، ALL و الگوهای پیشرفته زیرپرس‌وجو» مشخص کنید.", "Advanced Subquery Optimization: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE INDEX idx_orders_customer_amount ON orders (customer_id, amount);",
        "optimization\ncomposite index supports correlated lookups",
        "برای مقایسه با مجموعه‌ها، EXISTS را در برابر IN و NULL بررسی کنید.",
        "sql");

})();
