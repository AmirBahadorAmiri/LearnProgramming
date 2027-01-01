(function () {
    const add = sqlGroup("27. SQL Window Functions");

    add(521,
        "Introduction to Window Functions",
        "در این درس موضوع «Introduction to Window Functions» را در بخش «توابع پنجره‌ای، OVER، PARTITION BY، قاب‌های پنجره و بند WINDOW» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Introduction to Window Functions: مفهوم اصلی و کاربرد آن را در «توابع پنجره‌ای، OVER، PARTITION BY، قاب‌های پنجره و بند WINDOW» مشخص کنید.", "Introduction to Window Functions: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT id, amount, SUM(amount) OVER (ORDER BY id) AS running_total FROM orders;",
        "intro\nwindow function keeps row detail",
        "برای تحلیل‌های رتبه‌ای و تجمعی از پنجره‌ها با PARTITION و ORDER BY دقیق استفاده کنید.",
        "sql");

    add(522,
        "OVER Clause",
        "در این درس موضوع «OVER Clause» را در بخش «توابع پنجره‌ای، OVER، PARTITION BY، قاب‌های پنجره و بند WINDOW» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["OVER Clause: مفهوم اصلی و کاربرد آن را در «توابع پنجره‌ای، OVER، PARTITION BY، قاب‌های پنجره و بند WINDOW» مشخص کنید.", "OVER Clause: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT id, SUM(amount) OVER () AS total FROM orders;",
        "over_clause\nempty OVER defines whole-result window",
        "برای تحلیل‌های رتبه‌ای و تجمعی از پنجره‌ها با PARTITION و ORDER BY دقیق استفاده کنید.",
        "sql");

    add(523,
        "PARTITION BY",
        "در این درس موضوع «PARTITION BY» را در بخش «توابع پنجره‌ای، OVER، PARTITION BY، قاب‌های پنجره و بند WINDOW» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["PARTITION BY: مفهوم اصلی و کاربرد آن را در «توابع پنجره‌ای، OVER، PARTITION BY، قاب‌های پنجره و بند WINDOW» مشخص کنید.", "PARTITION BY: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT id, customer_id, SUM(amount) OVER (PARTITION BY customer_id) AS customer_total FROM orders;",
        "partition_by\nseparate window per customer",
        "برای تحلیل‌های رتبه‌ای و تجمعی از پنجره‌ها با PARTITION و ORDER BY دقیق استفاده کنید.",
        "sql");

    add(524,
        "ORDER BY in Window Functions",
        "در این درس موضوع «ORDER BY in Window Functions» را در بخش «توابع پنجره‌ای، OVER، PARTITION BY، قاب‌های پنجره و بند WINDOW» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["ORDER BY in Window Functions: مفهوم اصلی و کاربرد آن را در «توابع پنجره‌ای، OVER، PARTITION BY، قاب‌های پنجره و بند WINDOW» مشخص کنید.", "ORDER BY in Window Functions: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT id, amount, ROW_NUMBER() OVER (ORDER BY amount DESC) AS rn FROM orders;",
        "order_by_window\norder determines rank/sequence",
        "برای تحلیل‌های رتبه‌ای و تجمعی از پنجره‌ها با PARTITION و ORDER BY دقیق استفاده کنید.",
        "sql");

    add(525,
        "Window Frames",
        "در این درس موضوع «Window Frames» را در بخش «توابع پنجره‌ای، OVER، PARTITION BY، قاب‌های پنجره و بند WINDOW» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Window Frames: مفهوم اصلی و کاربرد آن را در «توابع پنجره‌ای، OVER، PARTITION BY، قاب‌های پنجره و بند WINDOW» مشخص کنید.", "Window Frames: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT id, amount, SUM(amount) OVER (ORDER BY id ROWS BETWEEN 1 PRECEDING AND CURRENT ROW) AS frame_total FROM orders;",
        "window_frame\nframe defines rows visible to aggregate",
        "برای تحلیل‌های رتبه‌ای و تجمعی از پنجره‌ها با PARTITION و ORDER BY دقیق استفاده کنید.",
        "sql");

    add(526,
        "ROWS Frame",
        "در این درس موضوع «ROWS Frame» را در بخش «توابع پنجره‌ای، OVER، PARTITION BY، قاب‌های پنجره و بند WINDOW» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["ROWS Frame: مفهوم اصلی و کاربرد آن را در «توابع پنجره‌ای، OVER، PARTITION BY، قاب‌های پنجره و بند WINDOW» مشخص کنید.", "ROWS Frame: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT id, SUM(amount) OVER (ORDER BY id ROWS BETWEEN 1 PRECEDING AND CURRENT ROW) AS total FROM orders;",
        "rows_frame\nphysical row offsets",
        "برای تحلیل‌های رتبه‌ای و تجمعی از پنجره‌ها با PARTITION و ORDER BY دقیق استفاده کنید.",
        "sql");

    add(527,
        "RANGE Frame",
        "در این درس موضوع «RANGE Frame» را در بخش «توابع پنجره‌ای، OVER، PARTITION BY، قاب‌های پنجره و بند WINDOW» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["RANGE Frame: مفهوم اصلی و کاربرد آن را در «توابع پنجره‌ای، OVER، PARTITION BY، قاب‌های پنجره و بند WINDOW» مشخص کنید.", "RANGE Frame: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT id, SUM(amount) OVER (ORDER BY order_date RANGE BETWEEN INTERVAL '7 days' PRECEDING AND CURRENT ROW) AS week_total FROM orders;",
        "range_frame\nvalue-based frame on order date",
        "برای تحلیل‌های رتبه‌ای و تجمعی از پنجره‌ها با PARTITION و ORDER BY دقیق استفاده کنید.",
        "sql");

    add(528,
        "GROUPS Frame",
        "در این درس موضوع «GROUPS Frame» را در بخش «توابع پنجره‌ای، OVER، PARTITION BY، قاب‌های پنجره و بند WINDOW» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["GROUPS Frame: مفهوم اصلی و کاربرد آن را در «توابع پنجره‌ای، OVER، PARTITION BY، قاب‌های پنجره و بند WINDOW» مشخص کنید.", "GROUPS Frame: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT id, SUM(amount) OVER (ORDER BY customer_id GROUPS BETWEEN 1 PRECEDING AND CURRENT ROW) AS total FROM orders;",
        "groups_frame\npeer-group based frame",
        "برای تحلیل‌های رتبه‌ای و تجمعی از پنجره‌ها با PARTITION و ORDER BY دقیق استفاده کنید.",
        "sql");

    add(529,
        "UNBOUNDED PRECEDING",
        "در این درس موضوع «UNBOUNDED PRECEDING» را در بخش «توابع پنجره‌ای، OVER، PARTITION BY، قاب‌های پنجره و بند WINDOW» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["UNBOUNDED PRECEDING: مفهوم اصلی و کاربرد آن را در «توابع پنجره‌ای، OVER، PARTITION BY، قاب‌های پنجره و بند WINDOW» مشخص کنید.", "UNBOUNDED PRECEDING: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT id, SUM(amount) OVER (ORDER BY id ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS running FROM orders;",
        "unbounded_preceding\nstarts at first row",
        "برای تحلیل‌های رتبه‌ای و تجمعی از پنجره‌ها با PARTITION و ORDER BY دقیق استفاده کنید.",
        "sql");

    add(530,
        "CURRENT ROW",
        "در این درس موضوع «CURRENT ROW» را در بخش «توابع پنجره‌ای، OVER، PARTITION BY، قاب‌های پنجره و بند WINDOW» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["CURRENT ROW: مفهوم اصلی و کاربرد آن را در «توابع پنجره‌ای، OVER، PARTITION BY، قاب‌های پنجره و بند WINDOW» مشخص کنید.", "CURRENT ROW: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT id, SUM(amount) OVER (ORDER BY id ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS running FROM orders;",
        "current_row\nincludes current row",
        "برای تحلیل‌های رتبه‌ای و تجمعی از پنجره‌ها با PARTITION و ORDER BY دقیق استفاده کنید.",
        "sql");

    add(531,
        "UNBOUNDED FOLLOWING",
        "در این درس موضوع «UNBOUNDED FOLLOWING» را در بخش «توابع پنجره‌ای، OVER، PARTITION BY، قاب‌های پنجره و بند WINDOW» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["UNBOUNDED FOLLOWING: مفهوم اصلی و کاربرد آن را در «توابع پنجره‌ای، OVER، PARTITION BY، قاب‌های پنجره و بند WINDOW» مشخص کنید.", "UNBOUNDED FOLLOWING: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT id, SUM(amount) OVER (ORDER BY id ROWS BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING) AS remaining FROM orders;",
        "unbounded_following\nruns to final row",
        "برای تحلیل‌های رتبه‌ای و تجمعی از پنجره‌ها با PARTITION و ORDER BY دقیق استفاده کنید.",
        "sql");

    add(532,
        "PRECEDING",
        "در این درس موضوع «PRECEDING» را در بخش «توابع پنجره‌ای، OVER، PARTITION BY، قاب‌های پنجره و بند WINDOW» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["PRECEDING: مفهوم اصلی و کاربرد آن را در «توابع پنجره‌ای، OVER، PARTITION BY، قاب‌های پنجره و بند WINDOW» مشخص کنید.", "PRECEDING: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT id, AVG(amount) OVER (ORDER BY id ROWS BETWEEN 1 PRECEDING AND CURRENT ROW) AS avg_two FROM orders;",
        "preceding\ncurrent and previous row",
        "برای تحلیل‌های رتبه‌ای و تجمعی از پنجره‌ها با PARTITION و ORDER BY دقیق استفاده کنید.",
        "sql");

    add(533,
        "FOLLOWING",
        "در این درس موضوع «FOLLOWING» را در بخش «توابع پنجره‌ای، OVER، PARTITION BY، قاب‌های پنجره و بند WINDOW» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["FOLLOWING: مفهوم اصلی و کاربرد آن را در «توابع پنجره‌ای، OVER، PARTITION BY، قاب‌های پنجره و بند WINDOW» مشخص کنید.", "FOLLOWING: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT id, AVG(amount) OVER (ORDER BY id ROWS BETWEEN CURRENT ROW AND 1 FOLLOWING) AS avg_two FROM orders;",
        "following\ncurrent and next row",
        "برای تحلیل‌های رتبه‌ای و تجمعی از پنجره‌ها با PARTITION و ORDER BY دقیق استفاده کنید.",
        "sql");

    add(534,
        "Window Frame Boundaries",
        "در این درس موضوع «Window Frame Boundaries» را در بخش «توابع پنجره‌ای، OVER، PARTITION BY، قاب‌های پنجره و بند WINDOW» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Window Frame Boundaries: مفهوم اصلی و کاربرد آن را در «توابع پنجره‌ای، OVER، PARTITION BY، قاب‌های پنجره و بند WINDOW» مشخص کنید.", "Window Frame Boundaries: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT id, SUM(amount) OVER (ORDER BY id ROWS BETWEEN 1 PRECEDING AND 1 FOLLOWING) AS centered FROM orders;",
        "boundaries\nstart and end bound the frame",
        "برای تحلیل‌های رتبه‌ای و تجمعی از پنجره‌ها با PARTITION و ORDER BY دقیق استفاده کنید.",
        "sql");

    add(535,
        "Named Windows",
        "در این درس موضوع «Named Windows» را در بخش «توابع پنجره‌ای، OVER، PARTITION BY، قاب‌های پنجره و بند WINDOW» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Named Windows: مفهوم اصلی و کاربرد آن را در «توابع پنجره‌ای، OVER، PARTITION BY، قاب‌های پنجره و بند WINDOW» مشخص کنید.", "Named Windows: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT id, SUM(amount) OVER w AS running FROM orders WINDOW w AS (ORDER BY id ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW);",
        "named_window\nw names a reusable window spec",
        "برای تحلیل‌های رتبه‌ای و تجمعی از پنجره‌ها با PARTITION و ORDER BY دقیق استفاده کنید.",
        "sql");

    add(536,
        "WINDOW Clause",
        "در این درس موضوع «WINDOW Clause» را در بخش «توابع پنجره‌ای، OVER، PARTITION BY، قاب‌های پنجره و بند WINDOW» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["WINDOW Clause: مفهوم اصلی و کاربرد آن را در «توابع پنجره‌ای، OVER، PARTITION BY، قاب‌های پنجره و بند WINDOW» مشخص کنید.", "WINDOW Clause: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT id, SUM(amount) OVER w, AVG(amount) OVER w FROM orders WINDOW w AS (ORDER BY id);",
        "window_clause\nWINDOW defines named windows",
        "برای تحلیل‌های رتبه‌ای و تجمعی از پنجره‌ها با PARTITION و ORDER BY دقیق استفاده کنید.",
        "sql");

    add(537,
        "Multiple Window Definitions",
        "در این درس موضوع «Multiple Window Definitions» را در بخش «توابع پنجره‌ای، OVER، PARTITION BY، قاب‌های پنجره و بند WINDOW» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Multiple Window Definitions: مفهوم اصلی و کاربرد آن را در «توابع پنجره‌ای، OVER، PARTITION BY، قاب‌های پنجره و بند WINDOW» مشخص کنید.", "Multiple Window Definitions: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT id, ROW_NUMBER() OVER w AS rn, SUM(amount) OVER w AS total FROM orders WINDOW w AS (ORDER BY id);",
        "multiple_definitions\nmultiple functions share one window",
        "برای تحلیل‌های رتبه‌ای و تجمعی از پنجره‌ها با PARTITION و ORDER BY دقیق استفاده کنید.",
        "sql");

    add(538,
        "Window Functions vs Aggregate Functions",
        "در این درس موضوع «Window Functions vs Aggregate Functions» را در بخش «توابع پنجره‌ای، OVER، PARTITION BY، قاب‌های پنجره و بند WINDOW» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Window Functions vs Aggregate Functions: مفهوم اصلی و کاربرد آن را در «توابع پنجره‌ای، OVER، PARTITION BY، قاب‌های پنجره و بند WINDOW» مشخص کنید.", "Window Functions vs Aggregate Functions: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT city, COUNT(*) AS customers, (SELECT COUNT(*) FROM customers) AS all_customers FROM customers GROUP BY city;",
        "vs_aggregate\naggregate collapses rows; window preserves rows",
        "برای تحلیل‌های رتبه‌ای و تجمعی از پنجره‌ها با PARTITION و ORDER BY دقیق استفاده کنید.",
        "sql");

    add(539,
        "Window Function Execution",
        "در این درس موضوع «Window Function Execution» را در بخش «توابع پنجره‌ای، OVER، PARTITION BY، قاب‌های پنجره و بند WINDOW» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Window Function Execution: مفهوم اصلی و کاربرد آن را در «توابع پنجره‌ای، OVER، PARTITION BY، قاب‌های پنجره و بند WINDOW» مشخص کنید.", "Window Function Execution: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "EXPLAIN SELECT id, SUM(amount) OVER (PARTITION BY customer_id ORDER BY id) FROM orders;",
        "execution\nwindow sort/partition happens after joins/filters",
        "برای تحلیل‌های رتبه‌ای و تجمعی از پنجره‌ها با PARTITION و ORDER BY دقیق استفاده کنید.",
        "sql");

    add(540,
        "Window Function Performance",
        "در این درس موضوع «Window Function Performance» را در بخش «توابع پنجره‌ای، OVER، PARTITION BY، قاب‌های پنجره و بند WINDOW» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Window Function Performance: مفهوم اصلی و کاربرد آن را در «توابع پنجره‌ای، OVER، PARTITION BY، قاب‌های پنجره و بند WINDOW» مشخص کنید.", "Window Function Performance: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE INDEX idx_orders_customer_id_order ON orders (customer_id, id);",
        "performance\nsupport partition/order keys with an index",
        "برای تحلیل‌های رتبه‌ای و تجمعی از پنجره‌ها با PARTITION و ORDER BY دقیق استفاده کنید.",
        "sql");

})();
