(function () {
    const add = sqlGroup("28. SQL Ranking and Analytical Window Functions");

    add(541,
        "ROW_NUMBER()",
        "در این درس موضوع «ROW_NUMBER()» را در بخش «توابع رتبه‌بندی و تحلیلی مانند ROW_NUMBER، LAG و مجموع تجمعی» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["ROW_NUMBER(): مفهوم اصلی و کاربرد آن را در «توابع رتبه‌بندی و تحلیلی مانند ROW_NUMBER، LAG و مجموع تجمعی» مشخص کنید.", "ROW_NUMBER(): نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT id, ROW_NUMBER() OVER (ORDER BY amount DESC) AS rn FROM orders;",
        "row_number\nunique sequential number",
        "تفاوت RANK، DENSE_RANK و ROW_NUMBER را بشناسید و برای هر گزارش مناسب‌ترین را انتخاب کنید.",
        "sql");

    add(542,
        "RANK()",
        "در این درس موضوع «RANK()» را در بخش «توابع رتبه‌بندی و تحلیلی مانند ROW_NUMBER، LAG و مجموع تجمعی» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["RANK(): مفهوم اصلی و کاربرد آن را در «توابع رتبه‌بندی و تحلیلی مانند ROW_NUMBER، LAG و مجموع تجمعی» مشخص کنید.", "RANK(): نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT id, RANK() OVER (ORDER BY amount DESC) AS rnk FROM orders;",
        "rank\nties share rank with gaps",
        "تفاوت RANK، DENSE_RANK و ROW_NUMBER را بشناسید و برای هر گزارش مناسب‌ترین را انتخاب کنید.",
        "sql");

    add(543,
        "DENSE_RANK()",
        "در این درس موضوع «DENSE_RANK()» را در بخش «توابع رتبه‌بندی و تحلیلی مانند ROW_NUMBER، LAG و مجموع تجمعی» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["DENSE_RANK(): مفهوم اصلی و کاربرد آن را در «توابع رتبه‌بندی و تحلیلی مانند ROW_NUMBER، LAG و مجموع تجمعی» مشخص کنید.", "DENSE_RANK(): نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT id, DENSE_RANK() OVER (ORDER BY amount DESC) AS dense_rnk FROM orders;",
        "dense_rank\nties share rank without gaps",
        "تفاوت RANK، DENSE_RANK و ROW_NUMBER را بشناسید و برای هر گزارش مناسب‌ترین را انتخاب کنید.",
        "sql");

    add(544,
        "NTILE()",
        "در این درس موضوع «NTILE()» را در بخش «توابع رتبه‌بندی و تحلیلی مانند ROW_NUMBER، LAG و مجموع تجمعی» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["NTILE(): مفهوم اصلی و کاربرد آن را در «توابع رتبه‌بندی و تحلیلی مانند ROW_NUMBER، LAG و مجموع تجمعی» مشخص کنید.", "NTILE(): نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT id, NTILE(2) OVER (ORDER BY amount DESC) AS bucket FROM orders;",
        "ntile\nsplit rows into 2 buckets",
        "تفاوت RANK، DENSE_RANK و ROW_NUMBER را بشناسید و برای هر گزارش مناسب‌ترین را انتخاب کنید.",
        "sql");

    add(545,
        "PERCENT_RANK()",
        "در این درس موضوع «PERCENT_RANK()» را در بخش «توابع رتبه‌بندی و تحلیلی مانند ROW_NUMBER، LAG و مجموع تجمعی» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["PERCENT_RANK(): مفهوم اصلی و کاربرد آن را در «توابع رتبه‌بندی و تحلیلی مانند ROW_NUMBER، LAG و مجموع تجمعی» مشخص کنید.", "PERCENT_RANK(): نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT id, ROUND((PERCENT_RANK() OVER (ORDER BY amount))::numeric, 2) AS pct FROM orders;",
        "percent_rank\nrelative rank from 0 to 1",
        "تفاوت RANK، DENSE_RANK و ROW_NUMBER را بشناسید و برای هر گزارش مناسب‌ترین را انتخاب کنید.",
        "sql");

    add(546,
        "CUME_DIST()",
        "در این درس موضوع «CUME_DIST()» را در بخش «توابع رتبه‌بندی و تحلیلی مانند ROW_NUMBER، LAG و مجموع تجمعی» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["CUME_DIST(): مفهوم اصلی و کاربرد آن را در «توابع رتبه‌بندی و تحلیلی مانند ROW_NUMBER، LAG و مجموع تجمعی» مشخص کنید.", "CUME_DIST(): نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT id, ROUND((CUME_DIST() OVER (ORDER BY amount))::numeric, 2) AS cd FROM orders;",
        "cume_dist\ncumulative distribution",
        "تفاوت RANK، DENSE_RANK و ROW_NUMBER را بشناسید و برای هر گزارش مناسب‌ترین را انتخاب کنید.",
        "sql");

    add(547,
        "LAG()",
        "در این درس موضوع «LAG()» را در بخش «توابع رتبه‌بندی و تحلیلی مانند ROW_NUMBER، LAG و مجموع تجمعی» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["LAG(): مفهوم اصلی و کاربرد آن را در «توابع رتبه‌بندی و تحلیلی مانند ROW_NUMBER، LAG و مجموع تجمعی» مشخص کنید.", "LAG(): نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT id, amount, LAG(amount, 1) OVER (ORDER BY id) AS previous_amount FROM orders;",
        "lag\nlooks at previous row",
        "تفاوت RANK، DENSE_RANK و ROW_NUMBER را بشناسید و برای هر گزارش مناسب‌ترین را انتخاب کنید.",
        "sql");

    add(548,
        "LEAD()",
        "در این درس موضوع «LEAD()» را در بخش «توابع رتبه‌بندی و تحلیلی مانند ROW_NUMBER، LAG و مجموع تجمعی» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["LEAD(): مفهوم اصلی و کاربرد آن را در «توابع رتبه‌بندی و تحلیلی مانند ROW_NUMBER، LAG و مجموع تجمعی» مشخص کنید.", "LEAD(): نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT id, amount, LEAD(amount, 1) OVER (ORDER BY id) AS next_amount FROM orders;",
        "lead\nlooks at next row",
        "تفاوت RANK، DENSE_RANK و ROW_NUMBER را بشناسید و برای هر گزارش مناسب‌ترین را انتخاب کنید.",
        "sql");

    add(549,
        "FIRST_VALUE()",
        "در این درس موضوع «FIRST_VALUE()» را در بخش «توابع رتبه‌بندی و تحلیلی مانند ROW_NUMBER، LAG و مجموع تجمعی» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["FIRST_VALUE(): مفهوم اصلی و کاربرد آن را در «توابع رتبه‌بندی و تحلیلی مانند ROW_NUMBER، LAG و مجموع تجمعی» مشخص کنید.", "FIRST_VALUE(): نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT id, FIRST_VALUE(amount) OVER (PARTITION BY customer_id ORDER BY id) AS first_amount FROM orders;",
        "first_value\nfirst value in each partition",
        "تفاوت RANK، DENSE_RANK و ROW_NUMBER را بشناسید و برای هر گزارش مناسب‌ترین را انتخاب کنید.",
        "sql");

    add(550,
        "LAST_VALUE()",
        "در این درس موضوع «LAST_VALUE()» را در بخش «توابع رتبه‌بندی و تحلیلی مانند ROW_NUMBER، LAG و مجموع تجمعی» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["LAST_VALUE(): مفهوم اصلی و کاربرد آن را در «توابع رتبه‌بندی و تحلیلی مانند ROW_NUMBER، LAG و مجموع تجمعی» مشخص کنید.", "LAST_VALUE(): نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT id, LAST_VALUE(amount) OVER (PARTITION BY customer_id ORDER BY id ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING) AS last_amount FROM orders;",
        "last_value\nlast value over full partition",
        "تفاوت RANK، DENSE_RANK و ROW_NUMBER را بشناسید و برای هر گزارش مناسب‌ترین را انتخاب کنید.",
        "sql");

    add(551,
        "NTH_VALUE()",
        "در این درس موضوع «NTH_VALUE()» را در بخش «توابع رتبه‌بندی و تحلیلی مانند ROW_NUMBER، LAG و مجموع تجمعی» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["NTH_VALUE(): مفهوم اصلی و کاربرد آن را در «توابع رتبه‌بندی و تحلیلی مانند ROW_NUMBER، LAG و مجموع تجمعی» مشخص کنید.", "NTH_VALUE(): نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT id, NTH_VALUE(amount, 2) OVER (PARTITION BY customer_id ORDER BY id ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING) AS second_amount FROM orders;",
        "nth_value\nsecond value per partition",
        "تفاوت RANK، DENSE_RANK و ROW_NUMBER را بشناسید و برای هر گزارش مناسب‌ترین را انتخاب کنید.",
        "sql");

    add(552,
        "Running Totals",
        "در این درس موضوع «Running Totals» را در بخش «توابع رتبه‌بندی و تحلیلی مانند ROW_NUMBER، LAG و مجموع تجمعی» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Running Totals: مفهوم اصلی و کاربرد آن را در «توابع رتبه‌بندی و تحلیلی مانند ROW_NUMBER، LAG و مجموع تجمعی» مشخص کنید.", "Running Totals: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT id, amount, SUM(amount) OVER (ORDER BY id) AS running_total FROM orders;",
        "running_totals\ncumulative sum in id order",
        "تفاوت RANK، DENSE_RANK و ROW_NUMBER را بشناسید و برای هر گزارش مناسب‌ترین را انتخاب کنید.",
        "sql");

    add(553,
        "Moving Averages",
        "در این درس موضوع «Moving Averages» را در بخش «توابع رتبه‌بندی و تحلیلی مانند ROW_NUMBER، LAG و مجموع تجمعی» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Moving Averages: مفهوم اصلی و کاربرد آن را در «توابع رتبه‌بندی و تحلیلی مانند ROW_NUMBER، LAG و مجموع تجمعی» مشخص کنید.", "Moving Averages: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT id, order_date, AVG(amount) OVER (ORDER BY order_date ROWS BETWEEN 2 PRECEDING AND CURRENT ROW) AS moving_avg FROM orders;",
        "moving_averages\n3-row moving average",
        "تفاوت RANK، DENSE_RANK و ROW_NUMBER را بشناسید و برای هر گزارش مناسب‌ترین را انتخاب کنید.",
        "sql");

    add(554,
        "Cumulative Aggregates",
        "در این درس موضوع «Cumulative Aggregates» را در بخش «توابع رتبه‌بندی و تحلیلی مانند ROW_NUMBER، LAG و مجموع تجمعی» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Cumulative Aggregates: مفهوم اصلی و کاربرد آن را در «توابع رتبه‌بندی و تحلیلی مانند ROW_NUMBER، LAG و مجموع تجمعی» مشخص کنید.", "Cumulative Aggregates: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT id, SUM(amount) OVER (ORDER BY order_date) AS cumulative FROM orders;",
        "cumulative_aggregates\naggregate grows over ordered rows",
        "تفاوت RANK، DENSE_RANK و ROW_NUMBER را بشناسید و برای هر گزارش مناسب‌ترین را انتخاب کنید.",
        "sql");

    add(555,
        "Partitioned Aggregates",
        "در این درس موضوع «Partitioned Aggregates» را در بخش «توابع رتبه‌بندی و تحلیلی مانند ROW_NUMBER، LAG و مجموع تجمعی» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Partitioned Aggregates: مفهوم اصلی و کاربرد آن را در «توابع رتبه‌بندی و تحلیلی مانند ROW_NUMBER، LAG و مجموع تجمعی» مشخص کنید.", "Partitioned Aggregates: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT id, customer_id, SUM(amount) OVER (PARTITION BY customer_id) AS customer_total FROM orders;",
        "partitioned_aggregates\ntotal per customer repeated on rows",
        "تفاوت RANK، DENSE_RANK و ROW_NUMBER را بشناسید و برای هر گزارش مناسب‌ترین را انتخاب کنید.",
        "sql");

    add(556,
        "Top-N per Group",
        "در این درس موضوع «Top-N per Group» را در بخش «توابع رتبه‌بندی و تحلیلی مانند ROW_NUMBER، LAG و مجموع تجمعی» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Top-N per Group: مفهوم اصلی و کاربرد آن را در «توابع رتبه‌بندی و تحلیلی مانند ROW_NUMBER، LAG و مجموع تجمعی» مشخص کنید.", "Top-N per Group: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT * FROM (SELECT id, customer_id, amount, ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY amount DESC) AS rn FROM orders) t WHERE rn = 1;",
        "top_n_per_group\nhighest order per customer",
        "تفاوت RANK، DENSE_RANK و ROW_NUMBER را بشناسید و برای هر گزارش مناسب‌ترین را انتخاب کنید.",
        "sql");

    add(557,
        "Ranking Within Groups",
        "در این درس موضوع «Ranking Within Groups» را در بخش «توابع رتبه‌بندی و تحلیلی مانند ROW_NUMBER، LAG و مجموع تجمعی» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Ranking Within Groups: مفهوم اصلی و کاربرد آن را در «توابع رتبه‌بندی و تحلیلی مانند ROW_NUMBER، LAG و مجموع تجمعی» مشخص کنید.", "Ranking Within Groups: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT id, customer_id, RANK() OVER (PARTITION BY customer_id ORDER BY amount DESC) AS rnk FROM orders;",
        "ranking_within_groups\nrank resets per customer",
        "تفاوت RANK، DENSE_RANK و ROW_NUMBER را بشناسید و برای هر گزارش مناسب‌ترین را انتخاب کنید.",
        "sql");

    add(558,
        "Year-over-Year Analysis",
        "در این درس موضوع «Year-over-Year Analysis» را در بخش «توابع رتبه‌بندی و تحلیلی مانند ROW_NUMBER، LAG و مجموع تجمعی» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Year-over-Year Analysis: مفهوم اصلی و کاربرد آن را در «توابع رتبه‌بندی و تحلیلی مانند ROW_NUMBER، LAG و مجموع تجمعی» مشخص کنید.", "Year-over-Year Analysis: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT YEAR(order_date) AS yr, SUM(amount) AS total, LAG(SUM(amount)) OVER (ORDER BY YEAR(order_date)) AS prev_year FROM orders GROUP BY YEAR(order_date);",
        "yoy\nyear-over-year comparison with LAG",
        "تفاوت RANK، DENSE_RANK و ROW_NUMBER را بشناسید و برای هر گزارش مناسب‌ترین را انتخاب کنید.",
        "sql");

    add(559,
        "Month-over-Month Analysis",
        "در این درس موضوع «Month-over-Month Analysis» را در بخش «توابع رتبه‌بندی و تحلیلی مانند ROW_NUMBER، LAG و مجموع تجمعی» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Month-over-Month Analysis: مفهوم اصلی و کاربرد آن را در «توابع رتبه‌بندی و تحلیلی مانند ROW_NUMBER، LAG و مجموع تجمعی» مشخص کنید.", "Month-over-Month Analysis: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT DATE_TRUNC('month', order_date) AS month, SUM(amount) AS total, LAG(SUM(amount)) OVER (ORDER BY DATE_TRUNC('month', order_date)) AS prev_month FROM orders GROUP BY DATE_TRUNC('month', order_date);",
        "mom\nmonth-over-month trend",
        "تفاوت RANK، DENSE_RANK و ROW_NUMBER را بشناسید و برای هر گزارش مناسب‌ترین را انتخاب کنید.",
        "sql");

    add(560,
        "Advanced Window Query Patterns",
        "در این درس موضوع «Advanced Window Query Patterns» را در بخش «توابع رتبه‌بندی و تحلیلی مانند ROW_NUMBER، LAG و مجموع تجمعی» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Advanced Window Query Patterns: مفهوم اصلی و کاربرد آن را در «توابع رتبه‌بندی و تحلیلی مانند ROW_NUMBER، LAG و مجموع تجمعی» مشخص کنید.", "Advanced Window Query Patterns: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "SELECT id, amount, SUM(amount) OVER (ORDER BY id) AS running, AVG(amount) OVER (ORDER BY id ROWS BETWEEN 1 PRECEDING AND 1 FOLLOWING) AS centered FROM orders;",
        "advanced_patterns\ncombine window metrics in one query",
        "تفاوت RANK، DENSE_RANK و ROW_NUMBER را بشناسید و برای هر گزارش مناسب‌ترین را انتخاب کنید.",
        "sql");

})();
