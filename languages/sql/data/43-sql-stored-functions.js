(function () {
    const add = sqlGroup("43. SQL Stored Functions");

    add(841,
        "Introduction to Stored Functions",
        "در این درس موضوع «Introduction to Stored Functions» را در بخش «توابع ذخیره‌شده، پارامترها، نوع بازگشت و توابع جدولی» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Introduction to Stored Functions: مفهوم اصلی و کاربرد آن را در «توابع ذخیره‌شده، پارامترها، نوع بازگشت و توابع جدولی» مشخص کنید.", "Introduction to Stored Functions: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE FUNCTION order_total(p_order_id INTEGER) RETURNS NUMERIC\nLANGUAGE SQL AS $$\nSELECT SUM(amount) FROM order_items WHERE order_id = p_order_id;\n$$;",
        "intro\nfunction returns a value or table",
        "توابع ذخیره‌شده را کوچک و تک‌منظوره نگه دارید و رفتار Deterministic را مشخص کنید.",
        "sql");

    add(842,
        "CREATE FUNCTION",
        "در این درس موضوع «CREATE FUNCTION» را در بخش «توابع ذخیره‌شده، پارامترها، نوع بازگشت و توابع جدولی» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["CREATE FUNCTION: مفهوم اصلی و کاربرد آن را در «توابع ذخیره‌شده، پارامترها، نوع بازگشت و توابع جدولی» مشخص کنید.", "CREATE FUNCTION: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE FUNCTION double_amount(p_amount NUMERIC) RETURNS NUMERIC\nLANGUAGE SQL AS $$\nSELECT p_amount * 2;\n$$;",
        "create_function\nfunction created",
        "توابع ذخیره‌شده را کوچک و تک‌منظوره نگه دارید و رفتار Deterministic را مشخص کنید.",
        "sql");

    add(843,
        "Function Parameters",
        "در این درس موضوع «Function Parameters» را در بخش «توابع ذخیره‌شده، پارامترها، نوع بازگشت و توابع جدولی» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Function Parameters: مفهوم اصلی و کاربرد آن را در «توابع ذخیره‌شده، پارامترها، نوع بازگشت و توابع جدولی» مشخص کنید.", "Function Parameters: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE FUNCTION customer_orders(p_customer_id INTEGER)\nRETURNS TABLE (id INTEGER, amount NUMERIC)\nLANGUAGE SQL AS $$\nSELECT id, amount FROM orders WHERE customer_id = p_customer_id;\n$$;",
        "parameters\nparameters accept typed arguments",
        "توابع ذخیره‌شده را کوچک و تک‌منظوره نگه دارید و رفتار Deterministic را مشخص کنید.",
        "sql");

    add(844,
        "Function Return Types",
        "در این درس موضوع «Function Return Types» را در بخش «توابع ذخیره‌شده، پارامترها، نوع بازگشت و توابع جدولی» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Function Return Types: مفهوم اصلی و کاربرد آن را در «توابع ذخیره‌شده، پارامترها، نوع بازگشت و توابع جدولی» مشخص کنید.", "Function Return Types: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE FUNCTION order_total(p_order_id INTEGER) RETURNS NUMERIC\nLANGUAGE SQL AS $$\nSELECT SUM(amount) FROM order_items WHERE order_id = p_order_id;\n$$;",
        "return_types\nRETURNS declares scalar or table type",
        "توابع ذخیره‌شده را کوچک و تک‌منظوره نگه دارید و رفتار Deterministic را مشخص کنید.",
        "sql");

    add(845,
        "Scalar Functions",
        "در این درس موضوع «Scalar Functions» را در بخش «توابع ذخیره‌شده، پارامترها، نوع بازگشت و توابع جدولی» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Scalar Functions: مفهوم اصلی و کاربرد آن را در «توابع ذخیره‌شده، پارامترها، نوع بازگشت و توابع جدولی» مشخص کنید.", "Scalar Functions: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT double_amount(21) AS doubled;",
        "scalar\ndoubled\n42",
        "توابع ذخیره‌شده را کوچک و تک‌منظوره نگه دارید و رفتار Deterministic را مشخص کنید.",
        "sql");

    add(846,
        "Table-Valued Functions",
        "در این درس موضوع «Table-Valued Functions» را در بخش «توابع ذخیره‌شده، پارامترها، نوع بازگشت و توابع جدولی» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Table-Valued Functions: مفهوم اصلی و کاربرد آن را در «توابع ذخیره‌شده، پارامترها، نوع بازگشت و توابع جدولی» مشخص کنید.", "Table-Valued Functions: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT * FROM customer_orders(1);",
        "table_valued\nid | amount\n1 | 250.00",
        "توابع ذخیره‌شده را کوچک و تک‌منظوره نگه دارید و رفتار Deterministic را مشخص کنید.",
        "sql");

    add(847,
        "Inline Table-Valued Functions",
        "در این درس موضوع «Inline Table-Valued Functions» را در بخش «توابع ذخیره‌شده، پارامترها، نوع بازگشت و توابع جدولی» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Inline Table-Valued Functions: مفهوم اصلی و کاربرد آن را در «توابع ذخیره‌شده، پارامترها، نوع بازگشت و توابع جدولی» مشخص کنید.", "Inline Table-Valued Functions: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE FUNCTION customer_orders_inline(p_customer_id INTEGER)\nRETURNS TABLE (id INTEGER, amount NUMERIC)\nLANGUAGE SQL AS $$\nSELECT id, amount FROM orders WHERE customer_id = p_customer_id;\n$$;",
        "inline_tvf\nsingle SELECT defines table function",
        "توابع ذخیره‌شده را کوچک و تک‌منظوره نگه دارید و رفتار Deterministic را مشخص کنید.",
        "sql");

    add(848,
        "Multi-Statement Table-Valued Functions",
        "در این درس موضوع «Multi-Statement Table-Valued Functions» را در بخش «توابع ذخیره‌شده، پارامترها، نوع بازگشت و توابع جدولی» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Multi-Statement Table-Valued Functions: مفهوم اصلی و کاربرد آن را در «توابع ذخیره‌شده، پارامترها، نوع بازگشت و توابع جدولی» مشخص کنید.", "Multi-Statement Table-Valued Functions: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE FUNCTION customer_orders_multi(p_customer_id INTEGER)\nRETURNS TABLE (id INTEGER, amount NUMERIC)\nLANGUAGE plpgsql AS $$\nBEGIN\n    RETURN QUERY SELECT id, amount FROM orders WHERE customer_id = p_customer_id;\nEND;\n$$;",
        "multi_statement_tvf\nPL/pgSQL body can run multiple statements",
        "توابع ذخیره‌شده را کوچک و تک‌منظوره نگه دارید و رفتار Deterministic را مشخص کنید.",
        "sql");

    add(849,
        "User-Defined Functions",
        "در این درس موضوع «User-Defined Functions» را در بخش «توابع ذخیره‌شده، پارامترها، نوع بازگشت و توابع جدولی» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["User-Defined Functions: مفهوم اصلی و کاربرد آن را در «توابع ذخیره‌شده، پارامترها، نوع بازگشت و توابع جدولی» مشخص کنید.", "User-Defined Functions: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE FUNCTION add_tax(p_amount NUMERIC) RETURNS NUMERIC\nLANGUAGE SQL AS $$\nSELECT p_amount * 1.09;\n$$;",
        "udf\nuser-defined function extends built-in functions",
        "توابع ذخیره‌شده را کوچک و تک‌منظوره نگه دارید و رفتار Deterministic را مشخص کنید.",
        "sql");

    add(850,
        "Deterministic Functions",
        "در این درس موضوع «Deterministic Functions» را در بخش «توابع ذخیره‌شده، پارامترها، نوع بازگشت و توابع جدولی» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Deterministic Functions: مفهوم اصلی و کاربرد آن را در «توابع ذخیره‌شده، پارامترها، نوع بازگشت و توابع جدولی» مشخص کنید.", "Deterministic Functions: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE FUNCTION add_tax(p_amount NUMERIC) RETURNS NUMERIC\nLANGUAGE SQL IMMUTABLE AS $$\nSELECT p_amount * 1.09;\n$$;",
        "deterministic\nsame input always gives same output",
        "توابع ذخیره‌شده را کوچک و تک‌منظوره نگه دارید و رفتار Deterministic را مشخص کنید.",
        "sql");

    add(851,
        "Non-Deterministic Functions",
        "در این درس موضوع «Non-Deterministic Functions» را در بخش «توابع ذخیره‌شده، پارامترها، نوع بازگشت و توابع جدولی» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Non-Deterministic Functions: مفهوم اصلی و کاربرد آن را در «توابع ذخیره‌شده، پارامترها، نوع بازگشت و توابع جدولی» مشخص کنید.", "Non-Deterministic Functions: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE FUNCTION current_stamp() RETURNS TIMESTAMP\nLANGUAGE SQL STABLE AS $$\nSELECT CURRENT_TIMESTAMP;\n$$;",
        "non_deterministic\ndepends on time; marked STABLE/VOLATILE",
        "توابع ذخیره‌شده را کوچک و تک‌منظوره نگه دارید و رفتار Deterministic را مشخص کنید.",
        "sql");

    add(852,
        "Function Variables",
        "در این درس موضوع «Function Variables» را در بخش «توابع ذخیره‌شده، پارامترها، نوع بازگشت و توابع جدولی» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Function Variables: مفهوم اصلی و کاربرد آن را در «توابع ذخیره‌شده، پارامترها، نوع بازگشت و توابع جدولی» مشخص کنید.", "Function Variables: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE FUNCTION full_name(p_first TEXT, p_last TEXT) RETURNS TEXT\nLANGUAGE plpgsql AS $$\nDECLARE\n    v_name TEXT;\nBEGIN\n    v_name := p_first || ' ' || p_last;\n    RETURN v_name;\nEND;\n$$;",
        "variables\nlocal variable holds intermediate value",
        "توابع ذخیره‌شده را کوچک و تک‌منظوره نگه دارید و رفتار Deterministic را مشخص کنید.",
        "sql");

    add(853,
        "Function Control Flow",
        "در این درس موضوع «Function Control Flow» را در بخش «توابع ذخیره‌شده، پارامترها، نوع بازگشت و توابع جدولی» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Function Control Flow: مفهوم اصلی و کاربرد آن را در «توابع ذخیره‌شده، پارامترها، نوع بازگشت و توابع جدولی» مشخص کنید.", "Function Control Flow: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE FUNCTION sign_label(p_value NUMERIC) RETURNS TEXT\nLANGUAGE plpgsql AS $$\nBEGIN\n    IF p_value > 0 THEN\n        RETURN 'positive';\n    ELSIF p_value < 0 THEN\n        RETURN 'negative';\n    END IF;\n    RETURN 'zero';\nEND;\n$$;",
        "control_flow\nIF/ELSIF controls return path",
        "توابع ذخیره‌شده را کوچک و تک‌منظوره نگه دارید و رفتار Deterministic را مشخص کنید.",
        "sql");

    add(854,
        "Function Error Handling",
        "در این درس موضوع «Function Error Handling» را در بخش «توابع ذخیره‌شده، پارامترها، نوع بازگشت و توابع جدولی» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Function Error Handling: مفهوم اصلی و کاربرد آن را در «توابع ذخیره‌شده، پارامترها، نوع بازگشت و توابع جدولی» مشخص کنید.", "Function Error Handling: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE FUNCTION safe_divide(p_a NUMERIC, p_b NUMERIC) RETURNS NUMERIC\nLANGUAGE plpgsql AS $$\nBEGIN\n    RETURN p_a / p_b;\nEXCEPTION WHEN division_by_zero THEN\n    RETURN NULL;\nEND;\n$$;",
        "error_handling\ndivision by zero returns NULL",
        "توابع ذخیره‌شده را کوچک و تک‌منظوره نگه دارید و رفتار Deterministic را مشخص کنید.",
        "sql");

    add(855,
        "Function Permissions",
        "در این درس موضوع «Function Permissions» را در بخش «توابع ذخیره‌شده، پارامترها، نوع بازگشت و توابع جدولی» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Function Permissions: مفهوم اصلی و کاربرد آن را در «توابع ذخیره‌شده، پارامترها، نوع بازگشت و توابع جدولی» مشخص کنید.", "Function Permissions: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "GRANT EXECUTE ON FUNCTION order_total(INTEGER) TO reporting_role;",
        "permissions\nEXECUTE privilege granted",
        "توابع ذخیره‌شده را کوچک و تک‌منظوره نگه دارید و رفتار Deterministic را مشخص کنید.",
        "sql");

    add(856,
        "Altering Functions",
        "در این درس موضوع «Altering Functions» را در بخش «توابع ذخیره‌شده، پارامترها، نوع بازگشت و توابع جدولی» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Altering Functions: مفهوم اصلی و کاربرد آن را در «توابع ذخیره‌شده، پارامترها، نوع بازگشت و توابع جدولی» مشخص کنید.", "Altering Functions: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE OR REPLACE FUNCTION double_amount(p_amount NUMERIC) RETURNS NUMERIC\nLANGUAGE SQL AS $$\nSELECT p_amount * 2;\n$$;",
        "altering\nCREATE OR REPLACE alters function",
        "توابع ذخیره‌شده را کوچک و تک‌منظوره نگه دارید و رفتار Deterministic را مشخص کنید.",
        "sql");

    add(857,
        "Dropping Functions",
        "در این درس موضوع «Dropping Functions» را در بخش «توابع ذخیره‌شده، پارامترها، نوع بازگشت و توابع جدولی» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Dropping Functions: مفهوم اصلی و کاربرد آن را در «توابع ذخیره‌شده، پارامترها، نوع بازگشت و توابع جدولی» مشخص کنید.", "Dropping Functions: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "DROP FUNCTION IF EXISTS double_amount(NUMERIC);",
        "dropping\nfunction signature must be specified",
        "توابع ذخیره‌شده را کوچک و تک‌منظوره نگه دارید و رفتار Deterministic را مشخص کنید.",
        "sql");

    add(858,
        "Function Dependencies",
        "در این درس موضوع «Function Dependencies» را در بخش «توابع ذخیره‌شده، پارامترها، نوع بازگشت و توابع جدولی» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Function Dependencies: مفهوم اصلی و کاربرد آن را در «توابع ذخیره‌شده، پارامترها، نوع بازگشت و توابع جدولی» مشخص کنید.", "Function Dependencies: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT view_name FROM information_schema.views WHERE view_definition LIKE '%order_total%';",
        "dependencies\nviews/procedures may depend on function",
        "توابع ذخیره‌شده را کوچک و تک‌منظوره نگه دارید و رفتار Deterministic را مشخص کنید.",
        "sql");

    add(859,
        "Built-in vs User-Defined Functions",
        "در این درس موضوع «Built-in vs User-Defined Functions» را در بخش «توابع ذخیره‌شده، پارامترها، نوع بازگشت و توابع جدولی» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Built-in vs User-Defined Functions: مفهوم اصلی و کاربرد آن را در «توابع ذخیره‌شده، پارامترها، نوع بازگشت و توابع جدولی» مشخص کنید.", "Built-in vs User-Defined Functions: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT ABS(-5) AS builtin, double_amount(5) AS custom;",
        "builtin_vs_udf\nbuiltin | custom\n5 | 10",
        "توابع ذخیره‌شده را کوچک و تک‌منظوره نگه دارید و رفتار Deterministic را مشخص کنید.",
        "sql");

    add(860,
        "Stored Function Performance",
        "در این درس موضوع «Stored Function Performance» را در بخش «توابع ذخیره‌شده، پارامترها، نوع بازگشت و توابع جدولی» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Stored Function Performance: مفهوم اصلی و کاربرد آن را در «توابع ذخیره‌شده، پارامترها، نوع بازگشت و توابع جدولی» مشخص کنید.", "Stored Function Performance: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "EXPLAIN SELECT double_amount(21);",
        "performance\nimmutable SQL functions may be inlined",
        "توابع ذخیره‌شده را کوچک و تک‌منظوره نگه دارید و رفتار Deterministic را مشخص کنید.",
        "sql");

})();
