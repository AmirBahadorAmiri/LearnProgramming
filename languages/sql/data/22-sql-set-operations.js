(function () {
    const add = sqlGroup("22. SQL Set Operations");

    add(421,
        "Introduction to Set Operations",
        "در این درس موضوع «Introduction to Set Operations» را در بخش «عملیات مجموعه‌ای مانند UNION، INTERSECT و EXCEPT و قواعد سازگاری» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Introduction to Set Operations: مفهوم اصلی و کاربرد آن را در «عملیات مجموعه‌ای مانند UNION، INTERSECT و EXCEPT و قواعد سازگاری» مشخص کنید.", "Introduction to Set Operations: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT city FROM customers WHERE city = 'Tehran' UNION SELECT city FROM customers WHERE city = 'Shiraz';",
        "set_operation\ncombines result sets vertically",
        "تعداد و نوع ستون‌های مجموعه‌ها را یکسان نگه دارید و برای حذف/حفظ تکراری‌ها آگاهانه تصمیم بگیرید.",
        "sql");

    add(422,
        "UNION Operator",
        "در این درس موضوع «UNION Operator» را در بخش «عملیات مجموعه‌ای مانند UNION، INTERSECT و EXCEPT و قواعد سازگاری» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["UNION Operator: مفهوم اصلی و کاربرد آن را در «عملیات مجموعه‌ای مانند UNION، INTERSECT و EXCEPT و قواعد سازگاری» مشخص کنید.", "UNION Operator: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT city FROM customers WHERE city = 'Tehran' UNION SELECT city FROM customers WHERE city = 'Shiraz';",
        "city\nShiraz\nTehran",
        "تعداد و نوع ستون‌های مجموعه‌ها را یکسان نگه دارید و برای حذف/حفظ تکراری‌ها آگاهانه تصمیم بگیرید.",
        "sql");

    add(423,
        "UNION ALL",
        "در این درس موضوع «UNION ALL» را در بخش «عملیات مجموعه‌ای مانند UNION، INTERSECT و EXCEPT و قواعد سازگاری» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["UNION ALL: مفهوم اصلی و کاربرد آن را در «عملیات مجموعه‌ای مانند UNION، INTERSECT و EXCEPT و قواعد سازگاری» مشخص کنید.", "UNION ALL: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT city FROM customers UNION ALL SELECT city FROM customers;",
        "union_all\nkeeps duplicates",
        "تعداد و نوع ستون‌های مجموعه‌ها را یکسان نگه دارید و برای حذف/حفظ تکراری‌ها آگاهانه تصمیم بگیرید.",
        "sql");

    add(424,
        "UNION vs UNION ALL",
        "در این درس موضوع «UNION vs UNION ALL» را در بخش «عملیات مجموعه‌ای مانند UNION، INTERSECT و EXCEPT و قواعد سازگاری» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["UNION vs UNION ALL: مفهوم اصلی و کاربرد آن را در «عملیات مجموعه‌ای مانند UNION، INTERSECT و EXCEPT و قواعد سازگاری» مشخص کنید.", "UNION vs UNION ALL: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT 'UNION removes duplicates' AS note UNION ALL SELECT 'UNION ALL keeps duplicates';",
        "union_vs_union_all\nrow count differs with duplicates",
        "تعداد و نوع ستون‌های مجموعه‌ها را یکسان نگه دارید و برای حذف/حفظ تکراری‌ها آگاهانه تصمیم بگیرید.",
        "sql");

    add(425,
        "INTERSECT",
        "در این درس موضوع «INTERSECT» را در بخش «عملیات مجموعه‌ای مانند UNION، INTERSECT و EXCEPT و قواعد سازگاری» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["INTERSECT: مفهوم اصلی و کاربرد آن را در «عملیات مجموعه‌ای مانند UNION، INTERSECT و EXCEPT و قواعد سازگاری» مشخص کنید.", "INTERSECT: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT city FROM customers INTERSECT SELECT city FROM orders;",
        "intersect\nrows present in both queries",
        "تعداد و نوع ستون‌های مجموعه‌ها را یکسان نگه دارید و برای حذف/حفظ تکراری‌ها آگاهانه تصمیم بگیرید.",
        "sql");

    add(426,
        "INTERSECT ALL",
        "در این درس موضوع «INTERSECT ALL» را در بخش «عملیات مجموعه‌ای مانند UNION، INTERSECT و EXCEPT و قواعد سازگاری» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["INTERSECT ALL: مفهوم اصلی و کاربرد آن را در «عملیات مجموعه‌ای مانند UNION، INTERSECT و EXCEPT و قواعد سازگاری» مشخص کنید.", "INTERSECT ALL: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT city FROM customers INTERSECT ALL SELECT city FROM orders;",
        "intersect_all\nkeeps overlapping duplicates (dialect permitting)",
        "تعداد و نوع ستون‌های مجموعه‌ها را یکسان نگه دارید و برای حذف/حفظ تکراری‌ها آگاهانه تصمیم بگیرید.",
        "sql");

    add(427,
        "EXCEPT",
        "در این درس موضوع «EXCEPT» را در بخش «عملیات مجموعه‌ای مانند UNION، INTERSECT و EXCEPT و قواعد سازگاری» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["EXCEPT: مفهوم اصلی و کاربرد آن را در «عملیات مجموعه‌ای مانند UNION، INTERSECT و EXCEPT و قواعد سازگاری» مشخص کنید.", "EXCEPT: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT city FROM customers EXCEPT SELECT city FROM orders;",
        "except\nrows in first but not second",
        "تعداد و نوع ستون‌های مجموعه‌ها را یکسان نگه دارید و برای حذف/حفظ تکراری‌ها آگاهانه تصمیم بگیرید.",
        "sql");

    add(428,
        "EXCEPT ALL",
        "در این درس موضوع «EXCEPT ALL» را در بخش «عملیات مجموعه‌ای مانند UNION، INTERSECT و EXCEPT و قواعد سازگاری» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["EXCEPT ALL: مفهوم اصلی و کاربرد آن را در «عملیات مجموعه‌ای مانند UNION، INTERSECT و EXCEPT و قواعد سازگاری» مشخص کنید.", "EXCEPT ALL: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT city FROM customers EXCEPT ALL SELECT city FROM orders;",
        "except_all\nsubtracts duplicate counts",
        "تعداد و نوع ستون‌های مجموعه‌ها را یکسان نگه دارید و برای حذف/حفظ تکراری‌ها آگاهانه تصمیم بگیرید.",
        "sql");

    add(429,
        "MINUS Operator",
        "در این درس موضوع «MINUS Operator» را در بخش «عملیات مجموعه‌ای مانند UNION، INTERSECT و EXCEPT و قواعد سازگاری» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["MINUS Operator: مفهوم اصلی و کاربرد آن را در «عملیات مجموعه‌ای مانند UNION، INTERSECT و EXCEPT و قواعد سازگاری» مشخص کنید.", "MINUS Operator: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT city FROM customers MINUS SELECT city FROM orders;",
        "minus\nOracle equivalent of EXCEPT",
        "تعداد و نوع ستون‌های مجموعه‌ها را یکسان نگه دارید و برای حذف/حفظ تکراری‌ها آگاهانه تصمیم بگیرید.",
        "sql");

    add(430,
        "Combining Multiple Queries",
        "در این درس موضوع «Combining Multiple Queries» را در بخش «عملیات مجموعه‌ای مانند UNION، INTERSECT و EXCEPT و قواعد سازگاری» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Combining Multiple Queries: مفهوم اصلی و کاربرد آن را در «عملیات مجموعه‌ای مانند UNION، INTERSECT و EXCEPT و قواعد سازگاری» مشخص کنید.", "Combining Multiple Queries: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT city FROM customers UNION SELECT city FROM suppliers ORDER BY city;",
        "combining_multiple\ncombined ordered result",
        "تعداد و نوع ستون‌های مجموعه‌ها را یکسان نگه دارید و برای حذف/حفظ تکراری‌ها آگاهانه تصمیم بگیرید.",
        "sql");

    add(431,
        "Combining Different Tables",
        "در این درس موضوع «Combining Different Tables» را در بخش «عملیات مجموعه‌ای مانند UNION، INTERSECT و EXCEPT و قواعد سازگاری» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Combining Different Tables: مفهوم اصلی و کاربرد آن را در «عملیات مجموعه‌ای مانند UNION، INTERSECT و EXCEPT و قواعد سازگاری» مشخص کنید.", "Combining Different Tables: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT name, 'customer' AS source FROM customers UNION ALL SELECT name, 'supplier' FROM suppliers;",
        "different_tables\nadds source label",
        "تعداد و نوع ستون‌های مجموعه‌ها را یکسان نگه دارید و برای حذف/حفظ تکراری‌ها آگاهانه تصمیم بگیرید.",
        "sql");

    add(432,
        "Column Compatibility",
        "در این درس موضوع «Column Compatibility» را در بخش «عملیات مجموعه‌ای مانند UNION، INTERSECT و EXCEPT و قواعد سازگاری» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Column Compatibility: مفهوم اصلی و کاربرد آن را در «عملیات مجموعه‌ای مانند UNION، INTERSECT و EXCEPT و قواعد سازگاری» مشخص کنید.", "Column Compatibility: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT name AS label FROM customers UNION SELECT company_name AS label FROM suppliers;",
        "column_compatibility\nsame column count and compatible types",
        "تعداد و نوع ستون‌های مجموعه‌ها را یکسان نگه دارید و برای حذف/حفظ تکراری‌ها آگاهانه تصمیم بگیرید.",
        "sql");

    add(433,
        "Data Type Compatibility",
        "در این درس موضوع «Data Type Compatibility» را در بخش «عملیات مجموعه‌ای مانند UNION، INTERSECT و EXCEPT و قواعد سازگاری» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Data Type Compatibility: مفهوم اصلی و کاربرد آن را در «عملیات مجموعه‌ای مانند UNION، INTERSECT و EXCEPT و قواعد سازگاری» مشخص کنید.", "Data Type Compatibility: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT CAST(id AS VARCHAR(10)) AS key FROM customers UNION SELECT code AS key FROM regions;",
        "type_compatibility\ntypes aligned with CAST",
        "تعداد و نوع ستون‌های مجموعه‌ها را یکسان نگه دارید و برای حذف/حفظ تکراری‌ها آگاهانه تصمیم بگیرید.",
        "sql");

    add(434,
        "Column Ordering in Set Operations",
        "در این درس موضوع «Column Ordering in Set Operations» را در بخش «عملیات مجموعه‌ای مانند UNION، INTERSECT و EXCEPT و قواعد سازگاری» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Column Ordering in Set Operations: مفهوم اصلی و کاربرد آن را در «عملیات مجموعه‌ای مانند UNION، INTERSECT و EXCEPT و قواعد سازگاری» مشخص کنید.", "Column Ordering in Set Operations: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT name, city FROM customers UNION SELECT company_name, city FROM suppliers;",
        "column_ordering\ncolumns matched by position",
        "تعداد و نوع ستون‌های مجموعه‌ها را یکسان نگه دارید و برای حذف/حفظ تکراری‌ها آگاهانه تصمیم بگیرید.",
        "sql");

    add(435,
        "ORDER BY with Set Operations",
        "در این درس موضوع «ORDER BY with Set Operations» را در بخش «عملیات مجموعه‌ای مانند UNION، INTERSECT و EXCEPT و قواعد سازگاری» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["ORDER BY with Set Operations: مفهوم اصلی و کاربرد آن را در «عملیات مجموعه‌ای مانند UNION، INTERSECT و EXCEPT و قواعد سازگاری» مشخص کنید.", "ORDER BY with Set Operations: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT city FROM customers UNION SELECT city FROM suppliers ORDER BY city DESC;",
        "city\nTehran\nShiraz",
        "تعداد و نوع ستون‌های مجموعه‌ها را یکسان نگه دارید و برای حذف/حفظ تکراری‌ها آگاهانه تصمیم بگیرید.",
        "sql");

    add(436,
        "Set Operations and NULL",
        "در این درس موضوع «Set Operations and NULL» را در بخش «عملیات مجموعه‌ای مانند UNION، INTERSECT و EXCEPT و قواعد سازگاری» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Set Operations and NULL: مفهوم اصلی و کاربرد آن را در «عملیات مجموعه‌ای مانند UNION، INTERSECT و EXCEPT و قواعد سازگاری» مشخص کنید.", "Set Operations and NULL: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT NULL AS value UNION SELECT 'SQL';",
        "null_handling\nNULL | SQL",
        "تعداد و نوع ستون‌های مجموعه‌ها را یکسان نگه دارید و برای حذف/حفظ تکراری‌ها آگاهانه تصمیم بگیرید.",
        "sql");

    add(437,
        "Duplicate Elimination",
        "در این درس موضوع «Duplicate Elimination» را در بخش «عملیات مجموعه‌ای مانند UNION، INTERSECT و EXCEPT و قواعد سازگاری» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Duplicate Elimination: مفهوم اصلی و کاربرد آن را در «عملیات مجموعه‌ای مانند UNION، INTERSECT و EXCEPT و قواعد سازگاری» مشخص کنید.", "Duplicate Elimination: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT city FROM customers UNION SELECT city FROM customers;",
        "duplicate_elimination\nUNION removes duplicates",
        "تعداد و نوع ستون‌های مجموعه‌ها را یکسان نگه دارید و برای حذف/حفظ تکراری‌ها آگاهانه تصمیم بگیرید.",
        "sql");

    add(438,
        "Query Result Compatibility",
        "در این درس موضوع «Query Result Compatibility» را در بخش «عملیات مجموعه‌ای مانند UNION، INTERSECT و EXCEPT و قواعد سازگاری» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Query Result Compatibility: مفهوم اصلی و کاربرد آن را در «عملیات مجموعه‌ای مانند UNION، INTERSECT و EXCEPT و قواعد سازگاری» مشخص کنید.", "Query Result Compatibility: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT name, city FROM customers UNION ALL SELECT company_name, city FROM suppliers;",
        "result_compatibility\ncolumn count must match in all queries",
        "تعداد و نوع ستون‌های مجموعه‌ها را یکسان نگه دارید و برای حذف/حفظ تکراری‌ها آگاهانه تصمیم بگیرید.",
        "sql");

    add(439,
        "Set Operations vs JOIN",
        "در این درس موضوع «Set Operations vs JOIN» را در بخش «عملیات مجموعه‌ای مانند UNION، INTERSECT و EXCEPT و قواعد سازگاری» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Set Operations vs JOIN: مفهوم اصلی و کاربرد آن را در «عملیات مجموعه‌ای مانند UNION، INTERSECT و EXCEPT و قواعد سازگاری» مشخص کنید.", "Set Operations vs JOIN: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT c.name FROM customers c JOIN orders o ON o.customer_id = c.id;",
        "set_vs_join\nJOIN adds horizontal columns; set operators add rows",
        "تعداد و نوع ستون‌های مجموعه‌ها را یکسان نگه دارید و برای حذف/حفظ تکراری‌ها آگاهانه تصمیم بگیرید.",
        "sql");

    add(440,
        "Set Operation Performance",
        "در این درس موضوع «Set Operation Performance» را در بخش «عملیات مجموعه‌ای مانند UNION، INTERSECT و EXCEPT و قواعد سازگاری» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Set Operation Performance: مفهوم اصلی و کاربرد آن را در «عملیات مجموعه‌ای مانند UNION، INTERSECT و EXCEPT و قواعد سازگاری» مشخص کنید.", "Set Operation Performance: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT city FROM customers WHERE city = 'Tehran' UNION ALL SELECT city FROM suppliers WHERE city = 'Tehran';",
        "performance\nUNION ALL avoids duplicate sort",
        "تعداد و نوع ستون‌های مجموعه‌ها را یکسان نگه دارید و برای حذف/حفظ تکراری‌ها آگاهانه تصمیم بگیرید.",
        "sql");

})();
