(function () {
    const add = sqlGroup("26. SQL Recursive Queries and Advanced CTEs");

    add(501,
        "Recursive Query Fundamentals",
        "در این درس موضوع «Recursive Query Fundamentals» را در بخش «پرس‌وجوهای بازگشتی، پیمایش سلسله‌مراتب، تولید سری و کنترل عمق» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Recursive Query Fundamentals: مفهوم اصلی و کاربرد آن را در «پرس‌وجوهای بازگشتی، پیمایش سلسله‌مراتب، تولید سری و کنترل عمق» مشخص کنید.", "Recursive Query Fundamentals: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "WITH RECURSIVE seq(n) AS (SELECT 1 UNION ALL SELECT n + 1 FROM seq WHERE n < 5) SELECT n FROM seq;",
        "fundamentals\nanchor + recursive member + termination",
        "در پرس‌وجوی بازگشتی، شرط توقف و جلوگیری از چرخه را حتماً پیاده‌سازی کنید.",
        "sql");

    add(502,
        "Hierarchical Data Queries",
        "در این درس موضوع «Hierarchical Data Queries» را در بخش «پرس‌وجوهای بازگشتی، پیمایش سلسله‌مراتب، تولید سری و کنترل عمق» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Hierarchical Data Queries: مفهوم اصلی و کاربرد آن را در «پرس‌وجوهای بازگشتی، پیمایش سلسله‌مراتب، تولید سری و کنترل عمق» مشخص کنید.", "Hierarchical Data Queries: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "WITH RECURSIVE tree(id, parent_id, depth) AS (\n    SELECT id, parent_id, 0 FROM categories WHERE parent_id IS NULL\n    UNION ALL\n    SELECT c.id, c.parent_id, t.depth + 1 FROM categories c JOIN tree t ON c.parent_id = t.id\n) SELECT * FROM tree;",
        "hierarchy\nid | parent_id | depth\n1 | NULL | 0\n2 | 1 | 1",
        "در پرس‌وجوی بازگشتی، شرط توقف و جلوگیری از چرخه را حتماً پیاده‌سازی کنید.",
        "sql");

    add(503,
        "Tree Traversal",
        "در این درس موضوع «Tree Traversal» را در بخش «پرس‌وجوهای بازگشتی، پیمایش سلسله‌مراتب، تولید سری و کنترل عمق» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Tree Traversal: مفهوم اصلی و کاربرد آن را در «پرس‌وجوهای بازگشتی، پیمایش سلسله‌مراتب، تولید سری و کنترل عمق» مشخص کنید.", "Tree Traversal: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "WITH RECURSIVE tree(id, path) AS (\n    SELECT id, CAST(name AS VARCHAR(255)) FROM categories WHERE parent_id IS NULL\n    UNION ALL\n    SELECT c.id, t.path || '/' || c.name FROM categories c JOIN tree t ON c.parent_id = t.id\n) SELECT id, path FROM tree;",
        "tree_traversal\n1 | root/child",
        "در پرس‌وجوی بازگشتی، شرط توقف و جلوگیری از چرخه را حتماً پیاده‌سازی کنید.",
        "sql");

    add(504,
        "Parent-Child Relationships",
        "در این درس موضوع «Parent-Child Relationships» را در بخش «پرس‌وجوهای بازگشتی، پیمایش سلسله‌مراتب، تولید سری و کنترل عمق» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Parent-Child Relationships: مفهوم اصلی و کاربرد آن را در «پرس‌وجوهای بازگشتی، پیمایش سلسله‌مراتب، تولید سری و کنترل عمق» مشخص کنید.", "Parent-Child Relationships: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "WITH RECURSIVE descendants AS (\n    SELECT id, parent_id FROM categories WHERE id = 1\n    UNION ALL\n    SELECT c.id, c.parent_id FROM categories c JOIN descendants d ON c.parent_id = d.id\n) SELECT id FROM descendants;",
        "parent_child\ndescendant ids",
        "در پرس‌وجوی بازگشتی، شرط توقف و جلوگیری از چرخه را حتماً پیاده‌سازی کنید.",
        "sql");

    add(505,
        "Organizational Hierarchies",
        "در این درس موضوع «Organizational Hierarchies» را در بخش «پرس‌وجوهای بازگشتی، پیمایش سلسله‌مراتب، تولید سری و کنترل عمق» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Organizational Hierarchies: مفهوم اصلی و کاربرد آن را در «پرس‌وجوهای بازگشتی، پیمایش سلسله‌مراتب، تولید سری و کنترل عمق» مشخص کنید.", "Organizational Hierarchies: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "WITH RECURSIVE org(id, name, manager_id, level) AS (\n    SELECT id, name, manager_id, 0 FROM employees WHERE manager_id IS NULL\n    UNION ALL\n    SELECT e.id, e.name, e.manager_id, o.level + 1 FROM employees e JOIN org o ON e.manager_id = o.id\n) SELECT name, level FROM org ORDER BY level;",
        "org_hierarchy\nname | level\nMina | 0\nSara | 1",
        "در پرس‌وجوی بازگشتی، شرط توقف و جلوگیری از چرخه را حتماً پیاده‌سازی کنید.",
        "sql");

    add(506,
        "Bill of Materials Queries",
        "در این درس موضوع «Bill of Materials Queries» را در بخش «پرس‌وجوهای بازگشتی، پیمایش سلسله‌مراتب، تولید سری و کنترل عمق» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Bill of Materials Queries: مفهوم اصلی و کاربرد آن را در «پرس‌وجوهای بازگشتی، پیمایش سلسله‌مراتب، تولید سری و کنترل عمق» مشخص کنید.", "Bill of Materials Queries: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "WITH RECURSIVE bom(part_id, parent_id, quantity) AS (\n    SELECT part_id, parent_id, quantity FROM bill_of_materials WHERE parent_id IS NULL\n    UNION ALL\n    SELECT b.part_id, b.parent_id, b.quantity FROM bill_of_materials b JOIN bom ON b.parent_id = bom.part_id\n) SELECT part_id, quantity FROM bom;",
        "bom\ncomponent explosion with quantities",
        "در پرس‌وجوی بازگشتی، شرط توقف و جلوگیری از چرخه را حتماً پیاده‌سازی کنید.",
        "sql");

    add(507,
        "Graph Traversal with CTEs",
        "در این درس موضوع «Graph Traversal with CTEs» را در بخش «پرس‌وجوهای بازگشتی، پیمایش سلسله‌مراتب، تولید سری و کنترل عمق» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Graph Traversal with CTEs: مفهوم اصلی و کاربرد آن را در «پرس‌وجوهای بازگشتی، پیمایش سلسله‌مراتب، تولید سری و کنترل عمق» مشخص کنید.", "Graph Traversal with CTEs: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "WITH RECURSIVE reachable(node) AS (\n    SELECT 'A' UNION ALL\n    SELECT e.to_node FROM edges e JOIN reachable r ON e.from_node = r.node\n) SELECT DISTINCT node FROM reachable;",
        "graph_traversal\nnodes reachable from A",
        "در پرس‌وجوی بازگشتی، شرط توقف و جلوگیری از چرخه را حتماً پیاده‌سازی کنید.",
        "sql");

    add(508,
        "Generating Number Sequences",
        "در این درس موضوع «Generating Number Sequences» را در بخش «پرس‌وجوهای بازگشتی، پیمایش سلسله‌مراتب، تولید سری و کنترل عمق» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Generating Number Sequences: مفهوم اصلی و کاربرد آن را در «پرس‌وجوهای بازگشتی، پیمایش سلسله‌مراتب، تولید سری و کنترل عمق» مشخص کنید.", "Generating Number Sequences: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "WITH RECURSIVE nums(n) AS (SELECT 1 UNION ALL SELECT n + 1 FROM nums WHERE n < 10) SELECT n FROM nums;",
        "number_sequence\n1..10",
        "در پرس‌وجوی بازگشتی، شرط توقف و جلوگیری از چرخه را حتماً پیاده‌سازی کنید.",
        "sql");

    add(509,
        "Generating Date Series",
        "در این درس موضوع «Generating Date Series» را در بخش «پرس‌وجوهای بازگشتی، پیمایش سلسله‌مراتب، تولید سری و کنترل عمق» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Generating Date Series: مفهوم اصلی و کاربرد آن را در «پرس‌وجوهای بازگشتی، پیمایش سلسله‌مراتب، تولید سری و کنترل عمق» مشخص کنید.", "Generating Date Series: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "WITH RECURSIVE dates(d) AS (\n    SELECT DATE '2026-01-01' UNION ALL SELECT d + INTERVAL '1 day' FROM dates WHERE d < DATE '2026-01-05'\n) SELECT d FROM dates;",
        "date_series\n2026-01-01 through 2026-01-05",
        "در پرس‌وجوی بازگشتی، شرط توقف و جلوگیری از چرخه را حتماً پیاده‌سازی کنید.",
        "sql");

    add(510,
        "Recursive Path Tracking",
        "در این درس موضوع «Recursive Path Tracking» را در بخش «پرس‌وجوهای بازگشتی، پیمایش سلسله‌مراتب، تولید سری و کنترل عمق» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Recursive Path Tracking: مفهوم اصلی و کاربرد آن را در «پرس‌وجوهای بازگشتی، پیمایش سلسله‌مراتب، تولید سری و کنترل عمق» مشخص کنید.", "Recursive Path Tracking: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "WITH RECURSIVE paths(node, path) AS (\n    SELECT 'A', 'A' UNION ALL SELECT e.to_node, p.path || '->' || e.to_node FROM edges e JOIN paths p ON e.from_node = p.node\n) SELECT path FROM paths;",
        "path_tracking\nA->B->C",
        "در پرس‌وجوی بازگشتی، شرط توقف و جلوگیری از چرخه را حتماً پیاده‌سازی کنید.",
        "sql");

    add(511,
        "Cycle Detection",
        "در این درس موضوع «Cycle Detection» را در بخش «پرس‌وجوهای بازگشتی، پیمایش سلسله‌مراتب، تولید سری و کنترل عمق» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Cycle Detection: مفهوم اصلی و کاربرد آن را در «پرس‌وجوهای بازگشتی، پیمایش سلسله‌مراتب، تولید سری و کنترل عمق» مشخص کنید.", "Cycle Detection: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "WITH RECURSIVE walk(node, visited) AS (\n    SELECT 'A', 'A' UNION ALL SELECT e.to_node, w.visited || ',' || e.to_node\n    FROM edges e JOIN walk w ON e.from_node = w.node WHERE INSTR(w.visited, e.to_node) = 0\n) SELECT * FROM walk;",
        "cycle_detection\nprevents revisiting nodes",
        "در پرس‌وجوی بازگشتی، شرط توقف و جلوگیری از چرخه را حتماً پیاده‌سازی کنید.",
        "sql");

    add(512,
        "SEARCH Clause",
        "در این درس موضوع «SEARCH Clause» را در بخش «پرس‌وجوهای بازگشتی، پیمایش سلسله‌مراتب، تولید سری و کنترل عمق» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["SEARCH Clause: مفهوم اصلی و کاربرد آن را در «پرس‌وجوهای بازگشتی، پیمایش سلسله‌مراتب، تولید سری و کنترل عمق» مشخص کنید.", "SEARCH Clause: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "WITH RECURSIVE tree AS (\n    SELECT id, parent_id FROM categories WHERE id = 1\n    UNION ALL SELECT c.id, c.parent_id FROM categories c JOIN tree t ON c.parent_id = t.id\n) SEARCH DEPTH FIRST BY id SET order_column SELECT * FROM tree;",
        "search_clause\nSQL standard SEARCH controls traversal order",
        "در پرس‌وجوی بازگشتی، شرط توقف و جلوگیری از چرخه را حتماً پیاده‌سازی کنید.",
        "sql");

    add(513,
        "CYCLE Clause",
        "در این درس موضوع «CYCLE Clause» را در بخش «پرس‌وجوهای بازگشتی، پیمایش سلسله‌مراتب، تولید سری و کنترل عمق» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["CYCLE Clause: مفهوم اصلی و کاربرد آن را در «پرس‌وجوهای بازگشتی، پیمایش سلسله‌مراتب، تولید سری و کنترل عمق» مشخص کنید.", "CYCLE Clause: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "WITH RECURSIVE tree AS (\n    SELECT id, parent_id FROM categories WHERE id = 1\n    UNION ALL SELECT c.id, c.parent_id FROM categories c JOIN tree t ON c.parent_id = t.id\n) CYCLE id SET is_cycle USING path SELECT * FROM tree;",
        "cycle_clause\nmarks cycles without infinite loops",
        "در پرس‌وجوی بازگشتی، شرط توقف و جلوگیری از چرخه را حتماً پیاده‌سازی کنید.",
        "sql");

    add(514,
        "Recursive Query Depth",
        "در این درس موضوع «Recursive Query Depth» را در بخش «پرس‌وجوهای بازگشتی، پیمایش سلسله‌مراتب، تولید سری و کنترل عمق» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Recursive Query Depth: مفهوم اصلی و کاربرد آن را در «پرس‌وجوهای بازگشتی، پیمایش سلسله‌مراتب، تولید سری و کنترل عمق» مشخص کنید.", "Recursive Query Depth: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "WITH RECURSIVE seq(n) AS (SELECT 1 UNION ALL SELECT n + 1 FROM seq WHERE n < 5) SELECT MAX(n) AS max_depth FROM seq;",
        "depth_control\nWHERE clause bounds recursion depth",
        "در پرس‌وجوی بازگشتی، شرط توقف و جلوگیری از چرخه را حتماً پیاده‌سازی کنید.",
        "sql");

    add(515,
        "Recursive Query Performance",
        "در این درس موضوع «Recursive Query Performance» را در بخش «پرس‌وجوهای بازگشتی، پیمایش سلسله‌مراتب، تولید سری و کنترل عمق» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["Recursive Query Performance: مفهوم اصلی و کاربرد آن را در «پرس‌وجوهای بازگشتی، پیمایش سلسله‌مراتب، تولید سری و کنترل عمق» مشخص کنید.", "Recursive Query Performance: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "WITH RECURSIVE seq(n) AS (SELECT 1 UNION ALL SELECT n + 1 FROM seq WHERE n < 1000) SELECT COUNT(*) FROM seq;",
        "recursive_performance\ncap result size and index join keys",
        "در پرس‌وجوی بازگشتی، شرط توقف و جلوگیری از چرخه را حتماً پیاده‌سازی کنید.",
        "sql");

    add(516,
        "CTE Materialization Hints",
        "در این درس موضوع «CTE Materialization Hints» را در بخش «پرس‌وجوهای بازگشتی، پیمایش سلسله‌مراتب، تولید سری و کنترل عمق» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["CTE Materialization Hints: مفهوم اصلی و کاربرد آن را در «پرس‌وجوهای بازگشتی، پیمایش سلسله‌مراتب، تولید سری و کنترل عمق» مشخص کنید.", "CTE Materialization Hints: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "WITH RECURSIVE seq(n) AS MATERIALIZED (SELECT 1 UNION ALL SELECT n + 1 FROM seq WHERE n < 5) SELECT n FROM seq;",
        "materialization_hint\nMATERIALIZED forces a stored CTE result",
        "در پرس‌وجوی بازگشتی، شرط توقف و جلوگیری از چرخه را حتماً پیاده‌سازی کنید.",
        "sql");

    add(517,
        "NOT MATERIALIZED",
        "در این درس موضوع «NOT MATERIALIZED» را در بخش «پرس‌وجوهای بازگشتی، پیمایش سلسله‌مراتب، تولید سری و کنترل عمق» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["NOT MATERIALIZED: مفهوم اصلی و کاربرد آن را در «پرس‌وجوهای بازگشتی، پیمایش سلسله‌مراتب، تولید سری و کنترل عمق» مشخص کنید.", "NOT MATERIALIZED: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "WITH recent AS NOT MATERIALIZED (SELECT * FROM orders WHERE status = 'paid') SELECT * FROM recent;",
        "not_materialized\nNOT MATERIALIZED allows inlining when supported",
        "در پرس‌وجوی بازگشتی، شرط توقف و جلوگیری از چرخه را حتماً پیاده‌سازی کنید.",
        "sql");

    add(518,
        "MATERIALIZED",
        "در این درس موضوع «MATERIALIZED» را در بخش «پرس‌وجوهای بازگشتی، پیمایش سلسله‌مراتب، تولید سری و کنترل عمق» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["MATERIALIZED: مفهوم اصلی و کاربرد آن را در «پرس‌وجوهای بازگشتی، پیمایش سلسله‌مراتب، تولید سری و کنترل عمق» مشخص کنید.", "MATERIALIZED: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "WITH recent AS MATERIALIZED (SELECT * FROM orders WHERE status = 'paid') SELECT * FROM recent;",
        "materialized\navoids recomputing an expensive CTE",
        "در پرس‌وجوی بازگشتی، شرط توقف و جلوگیری از چرخه را حتماً پیاده‌سازی کنید.",
        "sql");

    add(519,
        "CTE vs Temporary Tables",
        "در این درس موضوع «CTE vs Temporary Tables» را در بخش «پرس‌وجوهای بازگشتی، پیمایش سلسله‌مراتب، تولید سری و کنترل عمق» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["CTE vs Temporary Tables: مفهوم اصلی و کاربرد آن را در «پرس‌وجوهای بازگشتی، پیمایش سلسله‌مراتب، تولید سری و کنترل عمق» مشخص کنید.", "CTE vs Temporary Tables: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "CREATE TEMPORARY TABLE temp_paid AS SELECT * FROM orders WHERE status = 'paid';",
        "cte_vs_temp\ntemp table persists for the session; CTE lasts one statement",
        "در پرس‌وجوی بازگشتی، شرط توقف و جلوگیری از چرخه را حتماً پیاده‌سازی کنید.",
        "sql");

    add(520,
        "CTE Best Practices",
        "در این درس موضوع «CTE Best Practices» را در بخش «پرس‌وجوهای بازگشتی، پیمایش سلسله‌مراتب، تولید سری و کنترل عمق» یاد می‌گیرید؛ مفهوم، الگوی SQL مرتبط، یک نمونهٔ اجرایی و نکتهٔ کاربردی آن را بررسی می‌کنید.",
        ["CTE Best Practices: مفهوم اصلی و کاربرد آن را در «پرس‌وجوهای بازگشتی، پیمایش سلسله‌مراتب، تولید سری و کنترل عمق» مشخص کنید.", "CTE Best Practices: نحو، اجزا و قراردادهای SQL مربوط به این موضوع را با یک مثال کوچک تمرین کنید.", "نتیجهٔ نمونه را با خروجی مورد انتظار مقایسه کنید و حالت‌های مرزی، NULL و داده‌های تکراری را بسنجید.", "دستور یا الگو را در یک سناریوی واقعی به‌کار بگیرید و در صورت نیاز با EXPLAIN یا تست کوچک بررسی نمایید."],
        "WITH totals AS (SELECT customer_id, SUM(amount) AS total FROM orders GROUP BY customer_id) SELECT * FROM totals ORDER BY total DESC;",
        "best_practice\nkeep CTEs focused and named clearly",
        "در پرس‌وجوی بازگشتی، شرط توقف و جلوگیری از چرخه را حتماً پیاده‌سازی کنید.",
        "sql");

})();
