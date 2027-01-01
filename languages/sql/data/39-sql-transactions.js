(function () {
    const add = sqlGroup("39. SQL Transactions");

    add(761,
        "Introduction to Transactions",
        "در این درس موضوع «Introduction to Transactions» را در بخش «تراکنش‌ها، ACID، COMMIT، ROLLBACK و ذخیره‌گاه‌ها» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Introduction to Transactions: مفهوم اصلی و کاربرد آن را در «تراکنش‌ها، ACID، COMMIT، ROLLBACK و ذخیره‌گاه‌ها» مشخص کنید.", "Introduction to Transactions: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "BEGIN; INSERT INTO audit_log (id, message) VALUES (1, 'started'); COMMIT;",
        "intro\ntransaction groups statements atomically",
        "تراکنش را کوتاه نگه دارید، خطاها را مدیریت کنید و در پایان COMMIT یا ROLLBACK را صریح انجام دهید.",
        "sql");

    add(762,
        "Transaction Fundamentals",
        "در این درس موضوع «Transaction Fundamentals» را در بخش «تراکنش‌ها، ACID، COMMIT، ROLLBACK و ذخیره‌گاه‌ها» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Transaction Fundamentals: مفهوم اصلی و کاربرد آن را در «تراکنش‌ها، ACID، COMMIT، ROLLBACK و ذخیره‌گاه‌ها» مشخص کنید.", "Transaction Fundamentals: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "BEGIN; UPDATE accounts SET balance = balance - 100 WHERE id = 1; UPDATE accounts SET balance = balance + 100 WHERE id = 2; COMMIT;",
        "fundamentals\ntransfer succeeds together or not at all",
        "تراکنش را کوتاه نگه دارید، خطاها را مدیریت کنید و در پایان COMMIT یا ROLLBACK را صریح انجام دهید.",
        "sql");

    add(763,
        "Transaction Control Language",
        "در این درس موضوع «Transaction Control Language» را در بخش «تراکنش‌ها، ACID، COMMIT، ROLLBACK و ذخیره‌گاه‌ها» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Transaction Control Language: مفهوم اصلی و کاربرد آن را در «تراکنش‌ها، ACID، COMMIT، ROLLBACK و ذخیره‌گاه‌ها» مشخص کنید.", "Transaction Control Language: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "BEGIN; INSERT INTO orders (id, amount) VALUES (1, 100); COMMIT;",
        "tcl\nBEGIN, COMMIT and ROLLBACK control transactions",
        "تراکنش را کوتاه نگه دارید، خطاها را مدیریت کنید و در پایان COMMIT یا ROLLBACK را صریح انجام دهید.",
        "sql");

    add(764,
        "BEGIN TRANSACTION",
        "در این درس موضوع «BEGIN TRANSACTION» را در بخش «تراکنش‌ها، ACID، COMMIT، ROLLBACK و ذخیره‌گاه‌ها» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["BEGIN TRANSACTION: مفهوم اصلی و کاربرد آن را در «تراکنش‌ها، ACID، COMMIT، ROLLBACK و ذخیره‌گاه‌ها» مشخص کنید.", "BEGIN TRANSACTION: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "BEGIN TRANSACTION; UPDATE orders SET status = 'paid' WHERE id = 1; COMMIT;",
        "begin_transaction\nSQL Server/PostgreSQL start syntax",
        "تراکنش را کوتاه نگه دارید، خطاها را مدیریت کنید و در پایان COMMIT یا ROLLBACK را صریح انجام دهید.",
        "sql");

    add(765,
        "START TRANSACTION",
        "در این درس موضوع «START TRANSACTION» را در بخش «تراکنش‌ها، ACID، COMMIT، ROLLBACK و ذخیره‌گاه‌ها» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["START TRANSACTION: مفهوم اصلی و کاربرد آن را در «تراکنش‌ها، ACID، COMMIT، ROLLBACK و ذخیره‌گاه‌ها» مشخص کنید.", "START TRANSACTION: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "START TRANSACTION; UPDATE orders SET status = 'paid' WHERE id = 1; COMMIT;",
        "start_transaction\nMySQL/PostgreSQL start syntax",
        "تراکنش را کوتاه نگه دارید، خطاها را مدیریت کنید و در پایان COMMIT یا ROLLBACK را صریح انجام دهید.",
        "sql");

    add(766,
        "COMMIT",
        "در این درس موضوع «COMMIT» را در بخش «تراکنش‌ها، ACID، COMMIT، ROLLBACK و ذخیره‌گاه‌ها» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["COMMIT: مفهوم اصلی و کاربرد آن را در «تراکنش‌ها، ACID، COMMIT، ROLLBACK و ذخیره‌گاه‌ها» مشخص کنید.", "COMMIT: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "BEGIN; UPDATE orders SET status = 'paid' WHERE id = 1; COMMIT;",
        "commit\nchanges made permanent",
        "تراکنش را کوتاه نگه دارید، خطاها را مدیریت کنید و در پایان COMMIT یا ROLLBACK را صریح انجام دهید.",
        "sql");

    add(767,
        "ROLLBACK",
        "در این درس موضوع «ROLLBACK» را در بخش «تراکنش‌ها، ACID، COMMIT، ROLLBACK و ذخیره‌گاه‌ها» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["ROLLBACK: مفهوم اصلی و کاربرد آن را در «تراکنش‌ها، ACID، COMMIT، ROLLBACK و ذخیره‌گاه‌ها» مشخص کنید.", "ROLLBACK: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "BEGIN; UPDATE orders SET status = 'paid' WHERE id = 1; ROLLBACK;",
        "rollback\nchanges undone since BEGIN",
        "تراکنش را کوتاه نگه دارید، خطاها را مدیریت کنید و در پایان COMMIT یا ROLLBACK را صریح انجام دهید.",
        "sql");

    add(768,
        "SAVEPOINT",
        "در این درس موضوع «SAVEPOINT» را در بخش «تراکنش‌ها، ACID، COMMIT، ROLLBACK و ذخیره‌گاه‌ها» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["SAVEPOINT: مفهوم اصلی و کاربرد آن را در «تراکنش‌ها، ACID، COMMIT، ROLLBACK و ذخیره‌گاه‌ها» مشخص کنید.", "SAVEPOINT: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "BEGIN; INSERT INTO orders (id, amount) VALUES (1, 100); SAVEPOINT sp1; DELETE FROM orders WHERE id = 1; ROLLBACK TO SAVEPOINT sp1; COMMIT;",
        "savepoint\nnamed point inside transaction",
        "تراکنش را کوتاه نگه دارید، خطاها را مدیریت کنید و در پایان COMMIT یا ROLLBACK را صریح انجام دهید.",
        "sql");

    add(769,
        "ROLLBACK TO SAVEPOINT",
        "در این درس موضوع «ROLLBACK TO SAVEPOINT» را در بخش «تراکنش‌ها، ACID، COMMIT، ROLLBACK و ذخیره‌گاه‌ها» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["ROLLBACK TO SAVEPOINT: مفهوم اصلی و کاربرد آن را در «تراکنش‌ها، ACID، COMMIT، ROLLBACK و ذخیره‌گاه‌ها» مشخص کنید.", "ROLLBACK TO SAVEPOINT: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "BEGIN; INSERT INTO customers (id, name) VALUES (1, 'Sara'); SAVEPOINT after_customer; INSERT INTO orders (id, amount) VALUES (1, 100); ROLLBACK TO SAVEPOINT after_customer; COMMIT;",
        "rollback_to_savepoint\nonly work after savepoint is undone",
        "تراکنش را کوتاه نگه دارید، خطاها را مدیریت کنید و در پایان COMMIT یا ROLLBACK را صریح انجام دهید.",
        "sql");

    add(770,
        "RELEASE SAVEPOINT",
        "در این درس موضوع «RELEASE SAVEPOINT» را در بخش «تراکنش‌ها، ACID، COMMIT، ROLLBACK و ذخیره‌گاه‌ها» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["RELEASE SAVEPOINT: مفهوم اصلی و کاربرد آن را در «تراکنش‌ها، ACID، COMMIT، ROLLBACK و ذخیره‌گاه‌ها» مشخص کنید.", "RELEASE SAVEPOINT: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "BEGIN; SAVEPOINT sp1; DELETE FROM orders WHERE id = 1; RELEASE SAVEPOINT sp1; COMMIT;",
        "release_savepoint\nsavepoint removed but changes remain part of transaction",
        "تراکنش را کوتاه نگه دارید، خطاها را مدیریت کنید و در پایان COMMIT یا ROLLBACK را صریح انجام دهید.",
        "sql");

    add(771,
        "Nested Transaction Concepts",
        "در این درس موضوع «Nested Transaction Concepts» را در بخش «تراکنش‌ها، ACID، COMMIT، ROLLBACK و ذخیره‌گاه‌ها» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Nested Transaction Concepts: مفهوم اصلی و کاربرد آن را در «تراکنش‌ها، ACID، COMMIT، ROLLBACK و ذخیره‌گاه‌ها» مشخص کنید.", "Nested Transaction Concepts: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "BEGIN; SAVEPOINT inner_sp; SAVEPOINT outer_sp; ROLLBACK TO SAVEPOINT outer_sp; COMMIT;",
        "nested\nsavepoints simulate nested transaction scopes",
        "تراکنش را کوتاه نگه دارید، خطاها را مدیریت کنید و در پایان COMMIT یا ROLLBACK را صریح انجام دهید.",
        "sql");

    add(772,
        "Transaction Boundaries",
        "در این درس موضوع «Transaction Boundaries» را در بخش «تراکنش‌ها، ACID، COMMIT، ROLLBACK و ذخیره‌گاه‌ها» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Transaction Boundaries: مفهوم اصلی و کاربرد آن را در «تراکنش‌ها، ACID، COMMIT، ROLLBACK و ذخیره‌گاه‌ها» مشخص کنید.", "Transaction Boundaries: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "BEGIN; UPDATE accounts SET balance = balance - 50 WHERE id = 1; COMMIT;",
        "boundaries\ntransaction begins at BEGIN and ends at COMMIT/ROLLBACK",
        "تراکنش را کوتاه نگه دارید، خطاها را مدیریت کنید و در پایان COMMIT یا ROLLBACK را صریح انجام دهید.",
        "sql");

    add(773,
        "Transaction Autocommit",
        "در این درس موضوع «Transaction Autocommit» را در بخش «تراکنش‌ها، ACID، COMMIT، ROLLBACK و ذخیره‌گاه‌ها» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Transaction Autocommit: مفهوم اصلی و کاربرد آن را در «تراکنش‌ها، ACID، COMMIT، ROLLBACK و ذخیره‌گاه‌ها» مشخص کنید.", "Transaction Autocommit: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SET autocommit = TRUE; UPDATE orders SET status = 'paid' WHERE id = 1;",
        "autocommit\neach statement commits immediately",
        "تراکنش را کوتاه نگه دارید، خطاها را مدیریت کنید و در پایان COMMIT یا ROLLBACK را صریح انجام دهید.",
        "sql");

    add(774,
        "Explicit Transactions",
        "در این درس موضوع «Explicit Transactions» را در بخش «تراکنش‌ها، ACID، COMMIT، ROLLBACK و ذخیره‌گاه‌ها» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Explicit Transactions: مفهوم اصلی و کاربرد آن را در «تراکنش‌ها، ACID، COMMIT، ROLLBACK و ذخیره‌گاه‌ها» مشخص کنید.", "Explicit Transactions: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "START TRANSACTION; UPDATE orders SET status = 'paid' WHERE id = 1; COMMIT;",
        "explicit\nexplicit transaction wraps multiple statements",
        "تراکنش را کوتاه نگه دارید، خطاها را مدیریت کنید و در پایان COMMIT یا ROLLBACK را صریح انجام دهید.",
        "sql");

    add(775,
        "Implicit Transactions",
        "در این درس موضوع «Implicit Transactions» را در بخش «تراکنش‌ها، ACID، COMMIT، ROLLBACK و ذخیره‌گاه‌ها» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Implicit Transactions: مفهوم اصلی و کاربرد آن را در «تراکنش‌ها، ACID، COMMIT، ROLLBACK و ذخیره‌گاه‌ها» مشخص کنید.", "Implicit Transactions: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "-- Some databases use implicit transaction for each statement.\nSET autocommit = FALSE;",
        "implicit\nautocommit settings differ by database",
        "تراکنش را کوتاه نگه دارید، خطاها را مدیریت کنید و در پایان COMMIT یا ROLLBACK را صریح انجام دهید.",
        "sql");

    add(776,
        "Transaction Errors",
        "در این درس موضوع «Transaction Errors» را در بخش «تراکنش‌ها، ACID، COMMIT، ROLLBACK و ذخیره‌گاه‌ها» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Transaction Errors: مفهوم اصلی و کاربرد آن را در «تراکنش‌ها، ACID، COMMIT، ROLLBACK و ذخیره‌گاه‌ها» مشخص کنید.", "Transaction Errors: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "BEGIN; UPDATE accounts SET balance = balance - 100 WHERE id = 1; UPDATE accounts SET balance = balance + 100 WHERE id = 2; COMMIT;",
        "errors\non error, application should ROLLBACK",
        "تراکنش را کوتاه نگه دارید، خطاها را مدیریت کنید و در پایان COMMIT یا ROLLBACK را صریح انجام دهید.",
        "sql");

    add(777,
        "Transaction Consistency",
        "در این درس موضوع «Transaction Consistency» را در بخش «تراکنش‌ها، ACID، COMMIT، ROLLBACK و ذخیره‌گاه‌ها» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Transaction Consistency: مفهوم اصلی و کاربرد آن را در «تراکنش‌ها، ACID، COMMIT، ROLLBACK و ذخیره‌گاه‌ها» مشخص کنید.", "Transaction Consistency: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "BEGIN; INSERT INTO customers (id, name) VALUES (1, 'Sara'); COMMIT;",
        "consistency\nconstraints are observed inside transaction",
        "تراکنش را کوتاه نگه دارید، خطاها را مدیریت کنید و در پایان COMMIT یا ROLLBACK را صریح انجام دهید.",
        "sql");

    add(778,
        "Atomic Operations",
        "در این درس موضوع «Atomic Operations» را در بخش «تراکنش‌ها، ACID، COMMIT، ROLLBACK و ذخیره‌گاه‌ها» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Atomic Operations: مفهوم اصلی و کاربرد آن را در «تراکنش‌ها، ACID، COMMIT، ROLLBACK و ذخیره‌گاه‌ها» مشخص کنید.", "Atomic Operations: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "BEGIN; UPDATE accounts SET balance = balance - 100 WHERE id = 1; UPDATE accounts SET balance = balance + 100 WHERE id = 2; ROLLBACK;",
        "atomic_operations\nall-or-nothing write",
        "تراکنش را کوتاه نگه دارید، خطاها را مدیریت کنید و در پایان COMMIT یا ROLLBACK را صریح انجام دهید.",
        "sql");

    add(779,
        "ACID Properties",
        "در این درس موضوع «ACID Properties» را در بخش «تراکنش‌ها، ACID، COMMIT، ROLLBACK و ذخیره‌گاه‌ها» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["ACID Properties: مفهوم اصلی و کاربرد آن را در «تراکنش‌ها، ACID، COMMIT، ROLLBACK و ذخیره‌گاه‌ها» مشخص کنید.", "ACID Properties: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "BEGIN; UPDATE accounts SET balance = balance - 100 WHERE id = 1; UPDATE accounts SET balance = balance + 100 WHERE id = 2; COMMIT;",
        "acid\nAtomicity, Consistency, Isolation, Durability",
        "تراکنش را کوتاه نگه دارید، خطاها را مدیریت کنید و در پایان COMMIT یا ROLLBACK را صریح انجام دهید.",
        "sql");

    add(780,
        "Transaction Best Practices",
        "در این درس موضوع «Transaction Best Practices» را در بخش «تراکنش‌ها، ACID، COMMIT، ROLLBACK و ذخیره‌گاه‌ها» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Transaction Best Practices: مفهوم اصلی و کاربرد آن را در «تراکنش‌ها، ACID، COMMIT، ROLLBACK و ذخیره‌گاه‌ها» مشخص کنید.", "Transaction Best Practices: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "-- Keep transactions short and handle errors with ROLLBACK.\nBEGIN; UPDATE orders SET status = 'paid' WHERE id = 1; COMMIT;",
        "best_practice\navoid long-running locks and idle transactions",
        "تراکنش را کوتاه نگه دارید، خطاها را مدیریت کنید و در پایان COMMIT یا ROLLBACK را صریح انجام دهید.",
        "sql");

})();
