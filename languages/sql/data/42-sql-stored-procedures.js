(function () {
    const add = sqlGroup("42. SQL Stored Procedures");

    add(821,
        "Introduction to Stored Procedures",
        "در این درس موضوع «Introduction to Stored Procedures» را در بخش «رویه‌های ذخیره‌شده، پارامترها، کنترل جریان و مدیریت خطا» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Introduction to Stored Procedures: مفهوم اصلی و کاربرد آن را در «رویه‌های ذخیره‌شده، پارامترها، کنترل جریان و مدیریت خطا» مشخص کنید.", "Introduction to Stored Procedures: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE PROCEDURE add_order(IN p_customer_id INTEGER, IN p_amount NUMERIC)\nLANGUAGE SQL AS $$\nINSERT INTO orders (customer_id, amount) VALUES (p_customer_id, p_amount);\n$$;",
        "intro\nstored procedure encapsulates SQL logic",
        "رویه‌های ذخیره‌شده را برای منطق پایگاه‌داده با ورودی معتبر و مدیریت خطا بنویسید.",
        "sql");

    add(822,
        "Stored Procedure Fundamentals",
        "در این درس موضوع «Stored Procedure Fundamentals» را در بخش «رویه‌های ذخیره‌شده، پارامترها، کنترل جریان و مدیریت خطا» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Stored Procedure Fundamentals: مفهوم اصلی و کاربرد آن را در «رویه‌های ذخیره‌شده، پارامترها، کنترل جریان و مدیریت خطا» مشخص کنید.", "Stored Procedure Fundamentals: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE OR REPLACE PROCEDURE mark_paid(p_order_id INTEGER)\nLANGUAGE SQL AS $$\nUPDATE orders SET status = 'paid' WHERE id = p_order_id;\n$$;",
        "fundamentals\nprocedure stored and executed on server",
        "رویه‌های ذخیره‌شده را برای منطق پایگاه‌داده با ورودی معتبر و مدیریت خطا بنویسید.",
        "sql");

    add(823,
        "CREATE PROCEDURE",
        "در این درس موضوع «CREATE PROCEDURE» را در بخش «رویه‌های ذخیره‌شده، پارامترها، کنترل جریان و مدیریت خطا» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["CREATE PROCEDURE: مفهوم اصلی و کاربرد آن را در «رویه‌های ذخیره‌شده، پارامترها، کنترل جریان و مدیریت خطا» مشخص کنید.", "CREATE PROCEDURE: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE PROCEDURE add_customer(IN p_name VARCHAR(100))\nLANGUAGE SQL AS $$\nINSERT INTO customers (name) VALUES (p_name);\n$$;",
        "create_procedure\nprocedure created",
        "رویه‌های ذخیره‌شده را برای منطق پایگاه‌داده با ورودی معتبر و مدیریت خطا بنویسید.",
        "sql");

    add(824,
        "Executing Stored Procedures",
        "در این درس موضوع «Executing Stored Procedures» را در بخش «رویه‌های ذخیره‌شده، پارامترها، کنترل جریان و مدیریت خطا» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Executing Stored Procedures: مفهوم اصلی و کاربرد آن را در «رویه‌های ذخیره‌شده، پارامترها، کنترل جریان و مدیریت خطا» مشخص کنید.", "Executing Stored Procedures: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CALL add_customer('Reza');",
        "executing\nprocedure executed",
        "رویه‌های ذخیره‌شده را برای منطق پایگاه‌داده با ورودی معتبر و مدیریت خطا بنویسید.",
        "sql");

    add(825,
        "CALL Statement",
        "در این درس موضوع «CALL Statement» را در بخش «رویه‌های ذخیره‌شده، پارامترها، کنترل جریان و مدیریت خطا» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["CALL Statement: مفهوم اصلی و کاربرد آن را در «رویه‌های ذخیره‌شده، پارامترها، کنترل جریان و مدیریت خطا» مشخص کنید.", "CALL Statement: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CALL add_customer('Reza');",
        "call\nCALL invokes procedure in PostgreSQL/MySQL",
        "رویه‌های ذخیره‌شده را برای منطق پایگاه‌داده با ورودی معتبر و مدیریت خطا بنویسید.",
        "sql");

    add(826,
        "EXEC Statement",
        "در این درس موضوع «EXEC Statement» را در بخش «رویه‌های ذخیره‌شده، پارامترها، کنترل جریان و مدیریت خطا» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["EXEC Statement: مفهوم اصلی و کاربرد آن را در «رویه‌های ذخیره‌شده، پارامترها، کنترل جریان و مدیریت خطا» مشخص کنید.", "EXEC Statement: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "EXEC dbo.add_customer 'Reza';",
        "exec\nEXEC invokes procedure in SQL Server",
        "رویه‌های ذخیره‌شده را برای منطق پایگاه‌داده با ورودی معتبر و مدیریت خطا بنویسید.",
        "sql");

    add(827,
        "Procedure Parameters",
        "در این درس موضوع «Procedure Parameters» را در بخش «رویه‌های ذخیره‌شده، پارامترها، کنترل جریان و مدیریت خطا» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Procedure Parameters: مفهوم اصلی و کاربرد آن را در «رویه‌های ذخیره‌شده، پارامترها، کنترل جریان و مدیریت خطا» مشخص کنید.", "Procedure Parameters: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE PROCEDURE find_orders(IN p_customer_id INTEGER)\nLANGUAGE SQL AS $$\nSELECT id, amount FROM orders WHERE customer_id = p_customer_id;\n$$;",
        "parameters\nparameters pass values into and out of procedure",
        "رویه‌های ذخیره‌شده را برای منطق پایگاه‌داده با ورودی معتبر و مدیریت خطا بنویسید.",
        "sql");

    add(828,
        "Input Parameters",
        "در این درس موضوع «Input Parameters» را در بخش «رویه‌های ذخیره‌شده، پارامترها، کنترل جریان و مدیریت خطا» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Input Parameters: مفهوم اصلی و کاربرد آن را در «رویه‌های ذخیره‌شده، پارامترها، کنترل جریان و مدیریت خطا» مشخص کنید.", "Input Parameters: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE PROCEDURE add_note(IN p_body TEXT)\nLANGUAGE SQL AS $$\nINSERT INTO notes (body) VALUES (p_body);\n$$;",
        "input\nIN parameter is read-only input",
        "رویه‌های ذخیره‌شده را برای منطق پایگاه‌داده با ورودی معتبر و مدیریت خطا بنویسید.",
        "sql");

    add(829,
        "Output Parameters",
        "در این درس موضوع «Output Parameters» را در بخش «رویه‌های ذخیره‌شده، پارامترها، کنترل جریان و مدیریت خطا» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Output Parameters: مفهوم اصلی و کاربرد آن را در «رویه‌های ذخیره‌شده، پارامترها، کنترل جریان و مدیریت خطا» مشخص کنید.", "Output Parameters: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE PROCEDURE get_order_total(IN p_order_id INTEGER, OUT p_total NUMERIC)\nLANGUAGE plpgsql AS $$\nBEGIN\n    SELECT SUM(amount) INTO p_total FROM order_items WHERE order_id = p_order_id;\nEND;\n$$;",
        "output\nOUT parameter returns a value",
        "رویه‌های ذخیره‌شده را برای منطق پایگاه‌داده با ورودی معتبر و مدیریت خطا بنویسید.",
        "sql");

    add(830,
        "Input-Output Parameters",
        "در این درس موضوع «Input-Output Parameters» را در بخش «رویه‌های ذخیره‌شده، پارامترها، کنترل جریان و مدیریت خطا» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Input-Output Parameters: مفهوم اصلی و کاربرد آن را در «رویه‌های ذخیره‌شده، پارامترها، کنترل جریان و مدیریت خطا» مشخص کنید.", "Input-Output Parameters: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE PROCEDURE adjust_amount(INOUT p_amount NUMERIC)\nLANGUAGE SQL AS $$\nSELECT p_amount * 1.1;\n$$;",
        "inout\nINOUT parameter receives and returns a value",
        "رویه‌های ذخیره‌شده را برای منطق پایگاه‌داده با ورودی معتبر و مدیریت خطا بنویسید.",
        "sql");

    add(831,
        "Default Parameter Values",
        "در این درس موضوع «Default Parameter Values» را در بخش «رویه‌های ذخیره‌شده، پارامترها، کنترل جریان و مدیریت خطا» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Default Parameter Values: مفهوم اصلی و کاربرد آن را در «رویه‌های ذخیره‌شده، پارامترها، کنترل جریان و مدیریت خطا» مشخص کنید.", "Default Parameter Values: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE PROCEDURE list_orders(IN p_limit INTEGER DEFAULT 10)\nLANGUAGE SQL AS $$\nSELECT id, amount FROM orders ORDER BY id LIMIT p_limit;\n$$;",
        "defaults\ncaller may omit p_limit",
        "رویه‌های ذخیره‌شده را برای منطق پایگاه‌داده با ورودی معتبر و مدیریت خطا بنویسید.",
        "sql");

    add(832,
        "Procedure Variables",
        "در این درس موضوع «Procedure Variables» را در بخش «رویه‌های ذخیره‌شده، پارامترها، کنترل جریان و مدیریت خطا» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Procedure Variables: مفهوم اصلی و کاربرد آن را در «رویه‌های ذخیره‌شده، پارامترها، کنترل جریان و مدیریت خطا» مشخص کنید.", "Procedure Variables: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE PROCEDURE count_customers()\nLANGUAGE plpgsql AS $$\nDECLARE\n    v_count INTEGER;\nBEGIN\n    SELECT COUNT(*) INTO v_count FROM customers;\n    RAISE NOTICE 'customers: %', v_count;\nEND;\n$$;",
        "variables\nDECLARE defines local variables",
        "رویه‌های ذخیره‌شده را برای منطق پایگاه‌داده با ورودی معتبر و مدیریت خطا بنویسید.",
        "sql");

    add(833,
        "Procedure Control Flow",
        "در این درس موضوع «Procedure Control Flow» را در بخش «رویه‌های ذخیره‌شده، پارامترها، کنترل جریان و مدیریت خطا» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Procedure Control Flow: مفهوم اصلی و کاربرد آن را در «رویه‌های ذخیره‌شده، پارامترها، کنترل جریان و مدیریت خطا» مشخص کنید.", "Procedure Control Flow: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE PROCEDURE update_status(IN p_id INTEGER)\nLANGUAGE plpgsql AS $$\nBEGIN\n    IF p_id > 0 THEN\n        UPDATE orders SET status = 'paid' WHERE id = p_id;\n    ELSE\n        RAISE NOTICE 'invalid id';\n    END IF;\nEND;\n$$;",
        "control_flow\nIF controls statement execution",
        "رویه‌های ذخیره‌شده را برای منطق پایگاه‌داده با ورودی معتبر و مدیریت خطا بنویسید.",
        "sql");

    add(834,
        "Conditional Logic in Procedures",
        "در این درس موضوع «Conditional Logic in Procedures» را در بخش «رویه‌های ذخیره‌شده، پارامترها، کنترل جریان و مدیریت خطا» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Conditional Logic in Procedures: مفهوم اصلی و کاربرد آن را در «رویه‌های ذخیره‌شده، پارامترها، کنترل جریان و مدیریت خطا» مشخص کنید.", "Conditional Logic in Procedures: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE PROCEDURE classify(IN p_amount NUMERIC)\nLANGUAGE plpgsql AS $$\nBEGIN\n    IF p_amount >= 100 THEN\n        RAISE NOTICE 'large';\n    ELSE\n        RAISE NOTICE 'small';\n    END IF;\nEND;\n$$;",
        "conditional\nIF/ELSE branches in procedure",
        "رویه‌های ذخیره‌شده را برای منطق پایگاه‌داده با ورودی معتبر و مدیریت خطا بنویسید.",
        "sql");

    add(835,
        "Loops in Procedures",
        "در این درس موضوع «Loops in Procedures» را در بخش «رویه‌های ذخیره‌شده، پارامترها، کنترل جریان و مدیریت خطا» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Loops in Procedures: مفهوم اصلی و کاربرد آن را در «رویه‌های ذخیره‌شده، پارامترها، کنترل جریان و مدیریت خطا» مشخص کنید.", "Loops in Procedures: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE PROCEDURE seed_notes()\nLANGUAGE plpgsql AS $$\nBEGIN\n    FOR i IN 1..3 LOOP\n        INSERT INTO notes (body) VALUES ('note ' || i);\n    END LOOP;\nEND;\n$$;",
        "loops\nFOR loop inserts three notes",
        "رویه‌های ذخیره‌شده را برای منطق پایگاه‌داده با ورودی معتبر و مدیریت خطا بنویسید.",
        "sql");

    add(836,
        "Error Handling in Procedures",
        "در این درس موضوع «Error Handling in Procedures» را در بخش «رویه‌های ذخیره‌شده، پارامترها، کنترل جریان و مدیریت خطا» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Error Handling in Procedures: مفهوم اصلی و کاربرد آن را در «رویه‌های ذخیره‌شده، پارامترها، کنترل جریان و مدیریت خطا» مشخص کنید.", "Error Handling in Procedures: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE PROCEDURE safe_update(IN p_id INTEGER)\nLANGUAGE plpgsql AS $$\nBEGIN\n    UPDATE orders SET status = 'paid' WHERE id = p_id;\nEXCEPTION WHEN others THEN\n    RAISE NOTICE 'update failed';\nEND;\n$$;",
        "error_handling\nEXCEPTION block handles runtime errors",
        "رویه‌های ذخیره‌شده را برای منطق پایگاه‌داده با ورودی معتبر و مدیریت خطا بنویسید.",
        "sql");

    add(837,
        "Transaction Handling in Procedures",
        "در این درس موضوع «Transaction Handling in Procedures» را در بخش «رویه‌های ذخیره‌شده، پارامترها، کنترل جریان و مدیریت خطا» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Transaction Handling in Procedures: مفهوم اصلی و کاربرد آن را در «رویه‌های ذخیره‌شده، پارامترها، کنترل جریان و مدیریت خطا» مشخص کنید.", "Transaction Handling in Procedures: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE PROCEDURE transfer(IN p_from INTEGER, IN p_to INTEGER, IN p_amount NUMERIC)\nLANGUAGE plpgsql AS $$\nBEGIN\n    UPDATE accounts SET balance = balance - p_amount WHERE id = p_from;\n    UPDATE accounts SET balance = balance + p_amount WHERE id = p_to;\nEXCEPTION WHEN others THEN\n    RAISE;\nEND;\n$$;",
        "transactions\nprocedure runs inside caller transaction; rollback on error",
        "رویه‌های ذخیره‌شده را برای منطق پایگاه‌داده با ورودی معتبر و مدیریت خطا بنویسید.",
        "sql");

    add(838,
        "Altering Stored Procedures",
        "در این درس موضوع «Altering Stored Procedures» را در بخش «رویه‌های ذخیره‌شده، پارامترها، کنترل جریان و مدیریت خطا» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Altering Stored Procedures: مفهوم اصلی و کاربرد آن را در «رویه‌های ذخیره‌شده، پارامترها، کنترل جریان و مدیریت خطا» مشخص کنید.", "Altering Stored Procedures: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE OR REPLACE PROCEDURE mark_paid(p_order_id INTEGER)\nLANGUAGE SQL AS $$\nUPDATE orders SET status = 'paid' WHERE id = p_order_id;\n$$;",
        "altering\nCREATE OR REPLACE updates procedure definition",
        "رویه‌های ذخیره‌شده را برای منطق پایگاه‌داده با ورودی معتبر و مدیریت خطا بنویسید.",
        "sql");

    add(839,
        "Dropping Stored Procedures",
        "در این درس موضوع «Dropping Stored Procedures» را در بخش «رویه‌های ذخیره‌شده، پارامترها، کنترل جریان و مدیریت خطا» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Dropping Stored Procedures: مفهوم اصلی و کاربرد آن را در «رویه‌های ذخیره‌شده، پارامترها، کنترل جریان و مدیریت خطا» مشخص کنید.", "Dropping Stored Procedures: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "DROP PROCEDURE IF EXISTS mark_paid(INTEGER);",
        "dropping\nprocedure removed",
        "رویه‌های ذخیره‌شده را برای منطق پایگاه‌داده با ورودی معتبر و مدیریت خطا بنویسید.",
        "sql");

    add(840,
        "Stored Procedure Best Practices",
        "در این درس موضوع «Stored Procedure Best Practices» را در بخش «رویه‌های ذخیره‌شده، پارامترها، کنترل جریان و مدیریت خطا» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Stored Procedure Best Practices: مفهوم اصلی و کاربرد آن را در «رویه‌های ذخیره‌شده، پارامترها، کنترل جریان و مدیریت خطا» مشخص کنید.", "Stored Procedure Best Practices: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "-- Keep procedures focused, validate input and avoid hidden side effects.\nCREATE PROCEDURE archive_order(IN p_id INTEGER)\nLANGUAGE SQL AS $$\nINSERT INTO archived_orders SELECT * FROM orders WHERE id = p_id;\n$$;",
        "best_practice\nprocedure has one clear purpose",
        "رویه‌های ذخیره‌شده را برای منطق پایگاه‌داده با ورودی معتبر و مدیریت خطا بنویسید.",
        "sql");

})();
