COURSE_LESSONS.push(
    {
        id: 'sql-joins',
        num: '26',
        title: 'SQL Joins',
        group: 'SQL Joins',
        summary: 'JOIN ردیف‌های دو یا چند جدول را بر اساس ارتباط منطقی بین آن‌ها ترکیب می‌کند. در پایگاه‌داده رابطه‌ای معمولاً داده‌ها در جدول‌های جدا نگهداری می‌شوند و JOIN ابزار اصلی اتصال آن‌هاست.',
        points: [
            'ساختار پایه: SELECT ... FROM table1 JOIN table2 ON table1.column = table2.column; شرط ON مشخص می‌کند ردیف‌ها چطور به هم متصل شوند.',
            'اگر JOIN را بدون شرط ON بنویسید یا شرط اتصال اشتباه باشد، نتیجه می‌تواند حاصل‌ضرب دکارتی (Cartesian Product) شود؛ یعنی هر ردیف جدول اول با همه ردیف‌های جدول دوم ترکیب می‌شود.',
            'انواع اصلی JOIN عبارت‌اند از INNER JOIN (فقط تطبیق‌ها)، LEFT JOIN (همه ردیف‌های چپ)، RIGHT JOIN (همه ردیف‌های راست) و FULL JOIN (همه ردیف‌های دو طرف).',
            'برای خوانایی و جلوگیری از ابهام ستون‌های هم‌نام مثل id، از Alias جدول استفاده کنید: customers AS c و orders AS o، سپس c.id و o.customer_id.',
            'در سناریوی فروشگاه، customers با orders از طریق orders.customer_id = customers.id، و orders با products از طریق جدول واسط order_items متصل می‌شوند.',
            'JOIN معمولاً از زیرپرس‌وجوهای همبسته سریع‌تر و خواناتر است، اما همیشه باید نوع اتصال و دانه‌بندی ردیف‌های خروجی را بررسی کنید.'
        ],
        table: {
            headers: ['نوع JOIN', 'کدام ردیف‌ها برمی‌گردند', 'ستون‌های بی‌تطبیق'],
            rows: [
                ['INNER JOIN', 'فقط ردیف‌های دارای تطبیق در دو طرف', 'حذف می‌شوند'],
                ['LEFT JOIN', 'همه ردیف‌های جدول چپ + تطبیق‌های راست', 'سمت راست NULL می‌شود'],
                ['RIGHT JOIN', 'همه ردیف‌های جدول راست + تطبیق‌های چپ', 'سمت چپ NULL می‌شود'],
                ['FULL JOIN', 'همه ردیف‌های دو طرف', 'هر طرف که تطبیق ندارد NULL می‌شود'],
                ['CROSS JOIN', 'همه ترکیب‌های ممکن دو جدول', 'بدون شرط تطبیق']
            ]
        },
        code: {
            caption: 'اتصال مشتریان به سفارش‌هایشان',
            lang: 'sql',
            source: `SELECT c.name AS customer_name,
       o.id AS order_id,
       o.amount,
       o.status
FROM customers AS c
INNER JOIN orders AS o
    ON o.customer_id = c.id
ORDER BY o.id;`
        },
        extra: {
            caption: 'اتصال سه جدول: سفارش، آیتم سفارش و محصول',
            lang: 'sql',
            source: `SELECT o.id AS order_id,
       c.name AS customer_name,
       p.name AS product_name,
       oi.quantity,
       oi.unit_price
FROM orders AS o
INNER JOIN customers AS c ON c.id = o.customer_id
INNER JOIN order_items AS oi ON oi.order_id = o.id
INNER JOIN products AS p ON p.id = oi.product_id
ORDER BY o.id, p.name;`
        },
        tip: 'همیشه بعد از JOIN تعداد ردیف‌ها را با تعداد ردیف‌های مورد انتظار مقایسه کنید؛ اگر تعداد ناگهان زیاد شد، احتمالاً رابطه یک‌به‌چند است یا شرط ON ناقص است.'
    },
    {
        id: 'sql-inner-join',
        num: '27',
        title: 'SQL INNER JOIN',
        group: 'SQL Joins',
        summary: 'INNER JOIN فقط ردیف‌هایی را برمی‌گرداند که در هر دو جدول تطبیق دارند. این رایج‌ترین نوع JOIN است و وقتی می‌خواهید فقط داده‌های مرتبط را ببینید مناسب است.',
        points: [
            'ساختار: SELECT ... FROM table1 INNER JOIN table2 ON table1.key = table2.foreign_key; کلمه INNER اختیاری است و JOIN به تنهایی همان INNER JOIN است.',
            'اگر ردیفی در جدول چپ تطبیقی در جدول راست نداشته باشد، در خروجی INNER JOIN دیده نمی‌شود؛ همین قانون برای ردیف‌های بی‌تطبیق جدول راست هم برقرار است.',
            'برای اتصال بیش از دو جدول، JOINهای بعدی را پشت سر هم بنویسید؛ هر JOIN یک جدول جدید را به نتیجه قبلی متصل می‌کند.',
            'می‌توانید به جای ON از USING استفاده کنید، اگر نام ستون در دو جدول یکسان باشد: JOIN table2 USING (id). USING ستون تکراری را فقط یک بار در خروجی نگه می‌دارد.',
            'شرط فیلتر روی جدول‌ها را می‌توان در ON یا WHERE گذاشت؛ در INNER JOIN نتیجه معمولاً یکی است، اما گذاشتن شرایط اتصال در ON و شرایط فیلتر در WHERE خواناتر است.',
            'در JOINهای یک‌به‌چند، ردیف والد در خروجی تکرار می‌شود؛ این رفتار طبیعی است و برای جمع‌زدن (SUM) باید مراقب دوباره‌شماری باشید.'
        ],
        table: {
            headers: ['وضعیت مشتری', 'وضعیت سفارش', 'نتیجه INNER JOIN'],
            rows: [
                ['مشتری با ۲ سفارش', '۲ ردیف', '۲ ردیف خروجی'],
                ['مشتری بدون سفارش', 'ندارد', 'در خروجی نیست'],
                ['مشتری با سفارش لغوشده', '۱ ردیف', 'نمایش داده می‌شود مگر با WHERE فیلتر شود'],
                ['سفارش بدون مشتری معتبر', '۱ ردیف', 'در خروجی نیست']
            ]
        },
        code: {
            caption: 'فقط سفارش‌هایی که مشتری معتبر دارند',
            lang: 'sql',
            source: `SELECT c.id AS customer_id,
       c.name AS customer_name,
       o.id AS order_id,
       o.amount,
       o.status
FROM customers AS c
INNER JOIN orders AS o
    ON o.customer_id = c.id
WHERE o.status = 'paid'
ORDER BY o.amount DESC;`
        },
        extra: {
            caption: 'INNER JOIN با USING و شرط اضافه',
            lang: 'sql',
            source: `-- وقتی نام ستون کلید در دو جدول یکسان است
SELECT o.id, o.amount, p.name, oi.quantity
FROM orders AS o
INNER JOIN order_items AS oi ON oi.order_id = o.id
INNER JOIN products AS p ON p.id = oi.product_id
WHERE o.order_date >= '2026-01-01';

-- USING برای ستون هم‌نام (اینجا id در جدول‌های فرضی هم‌نام)
-- SELECT * FROM customers INNER JOIN orders USING (id);`
        },
        tip: 'برای فیلتر جدول راست در INNER JOIN، می‌توانید شرط را در WHERE بنویسید؛ اما در LEFT JOIN محل شرط اهمیت زیادی دارد و باید در ON باشد تا ردیف‌های چپ حذف نشوند.'
    },
    {
        id: 'sql-left-join',
        num: '28',
        title: 'SQL LEFT JOIN',
        group: 'SQL Joins',
        summary: 'LEFT JOIN همه ردیف‌های جدول سمت چپ را برمی‌گرداند و در صورت وجود تطبیق در جدول راست، ستون‌های آن را کنارشان قرار می‌دهد. اگر تطبیقی نباشد، ستون‌های راست NULL می‌شوند.',
        points: [
            'ساختار: SELECT ... FROM table1 LEFT JOIN table2 ON table1.key = table2.foreign_key; table1 جدول چپ و table2 جدول راست است.',
            'همه ردیف‌های جدول چپ حفظ می‌شوند؛ حتی اگر در جدول راست چند تطبیق یا هیچ تطبیقی نداشته باشند. در نبود تطبیق، ستون‌های راست NULL هستند.',
            'برای پیدا کردن ردیف‌های بی‌تطبیق از الگوی ضدپیوند (Anti Join) استفاده کنید: LEFT JOIN ... WHERE right_table.key IS NULL.',
            'شرط روی جدول راست را باید در ON گذاشت، نه WHERE؛ اگر در WHERE شرطی مثل o.status = \'paid\' بگذارید، ردیف‌های بدون سفارش که مقدار NULL دارند حذف می‌شوند و JOIN عملاً به INNER تبدیل می‌شود.',
            'اگر هر ردیف چپ با چند ردیف راست تطبیق داشته باشد، LEFT JOIN چند ردیف برای همان ردیف چپ تولید می‌کند؛ برای شمارش سفارش‌های هر مشتری با COUNT(o.id) این تکرار مدیریت می‌شود.',
            'RIGHT JOIN نسخه آینه‌ای LEFT JOIN است؛ معمولاً LEFT JOIN خواناتر است چون جدول اصلی را اول می‌نویسید.'
        ],
        table: {
            headers: ['مشتری', 'سفارش‌ها', 'خروجی LEFT JOIN'],
            rows: [
                ['Ali', '۲ سفارش', '۲ ردیف با اطلاعات سفارش'],
                ['Sara', 'بدون سفارش', '۱ ردیف با NULL در ستون‌های سفارش'],
                ['Reza', '۱ سفارش لغوشده', '۱ ردیف؛ اگر فیلتر status در ON باشد همچنان دیده می‌شود']
            ]
        },
        code: {
            caption: 'همه مشتریان همراه با سفارش‌هایشان',
            lang: 'sql',
            source: `SELECT c.id AS customer_id,
       c.name AS customer_name,
       o.id AS order_id,
       o.amount,
       o.status
FROM customers AS c
LEFT JOIN orders AS o
    ON o.customer_id = c.id
ORDER BY c.name, o.id;`
        },
        extra: {
            caption: 'شمارش سفارش هر مشتری و پیدا کردن مشتریان بدون سفارش',
            lang: 'sql',
            source: `SELECT c.name,
       COUNT(o.id) AS order_count,
       COALESCE(SUM(o.amount), 0) AS total_amount
FROM customers AS c
LEFT JOIN orders AS o ON o.customer_id = c.id
GROUP BY c.id, c.name
ORDER BY order_count DESC;

-- مشتریانی که هیچ سفارشی ندارند
SELECT c.id, c.name
FROM customers AS c
LEFT JOIN orders AS o ON o.customer_id = c.id
WHERE o.id IS NULL;`
        },
        tip: 'در LEFT JOIN، شرط مربوط به جدول راست را در ON بنویسید و شرط جدول چپ را در WHERE؛ جابه‌جا کردن این دو یکی از رایج‌ترین اشتباهات گزارش‌گیری است.'
    },
    {
        id: 'sql-right-join',
        num: '29',
        title: 'SQL RIGHT JOIN',
        group: 'SQL Joins',
        summary: 'RIGHT JOIN همه ردیف‌های جدول سمت راست را نگه می‌دارد و در صورت وجود تطبیق، ستون‌های جدول چپ را اضافه می‌کند. این JOIN آینه LEFT JOIN است و می‌توان آن را با جابه‌جایی جدول‌ها به LEFT JOIN تبدیل کرد.',
        points: [
            'ساختار: SELECT ... FROM table1 RIGHT JOIN table2 ON table1.key = table2.foreign_key; همه ردیف‌های table2 حفظ می‌شوند.',
            'اگر ردیفی در جدول راست تطبیقی در جدول چپ نداشته باشد، ستون‌های جدول چپ برای آن ردیف NULL می‌شوند.',
            'LEFT JOIN و RIGHT JOIN از نظر قدرت یکسان‌اند: A RIGHT JOIN B معادل B LEFT JOIN A است. برای خوانایی معمولاً LEFT JOIN را ترجیح می‌دهند و جدول اصلی را اول می‌نویسند.',
            'شرط فیلتر روی جدول چپ در RIGHT JOIN باید در ON قرار بگیرد تا ردیف‌های راست از دست نروند؛ شرط در WHERE می‌تواند رفتار را به INNER JOIN نزدیک کند.',
            'برخی پایگاه‌داده‌های قدیمی مثل SQLite پیش از نسخه 3.39 از RIGHT JOIN پشتیبانی نمی‌کردند؛ در این موارد جدول‌ها را جابه‌جا کنید و LEFT JOIN بنویسید.',
            'برای پیدا کردن ردیف‌های بی‌تطبیق جدول چپ، از RIGHT JOIN همراه WHERE left_table.key IS NULL استفاده می‌شود.'
        ],
        code: {
            caption: 'همه سفارش‌ها حتی اگر مشتری آن‌ها وجود نداشته باشد',
            lang: 'sql',
            source: `SELECT c.name AS customer_name,
       o.id AS order_id,
       o.customer_id,
       o.amount
FROM customers AS c
RIGHT JOIN orders AS o
    ON o.customer_id = c.id
ORDER BY o.id;`
        },
        extra: {
            caption: 'معادل RIGHT JOIN با LEFT JOIN و پیدا کردن سفارش‌های بی‌مشتری',
            lang: 'sql',
            source: `-- معادل پرس‌وجوی بالا با LEFT JOIN
SELECT c.name AS customer_name,
       o.id AS order_id,
       o.customer_id,
       o.amount
FROM orders AS o
LEFT JOIN customers AS c
    ON c.id = o.customer_id
ORDER BY o.id;

-- سفارش‌هایی که مشتری متناظرشان پیدا نشد
SELECT o.id, o.customer_id, o.amount
FROM customers AS c
RIGHT JOIN orders AS o ON o.customer_id = c.id
WHERE c.id IS NULL;`
        },
        tip: 'وقتی RIGHT JOIN را به LEFT JOIN تبدیل می‌کنید، ترتیب جدول‌ها را عوض کنید اما شرط ON را درست نگه دارید: o.customer_id = c.id همان رابطه است.'
    },
    {
        id: 'sql-full-join',
        num: '30',
        title: 'SQL FULL JOIN',
        group: 'SQL Joins',
        summary: 'FULL OUTER JOIN همه ردیف‌های هر دو جدول را برمی‌گرداند و هر جا تطبیقی وجود نداشته باشد، ستون‌های طرف مقابل را NULL می‌گذارد. برای دیدن همه داده‌ها از دو طرف رابطه مناسب است.',
        points: [
            'ساختار: SELECT ... FROM table1 FULL OUTER JOIN table2 ON table1.key = table2.foreign_key; کلمه OUTER اختیاری است و FULL JOIN همان معنی را می‌دهد.',
            'نتیجه شامل سه گروه است: ردیف‌های دارای تطبیق، ردیف‌های فقط سمت چپ و ردیف‌های فقط سمت راست.',
            'برای ادغام کلید دو طرف از COALESCE استفاده کنید: COALESCE(c.id, o.customer_id) AS customer_id تا کلید از هر طرفی که موجود است نمایش داده شود.',
            'MySQL از FULL OUTER JOIN پشتیبانی نمی‌کند؛ معادل آن ترکیب LEFT JOIN و RIGHT JOIN با UNION است. SQLite از نسخه 3.39 به بعد FULL JOIN را پشتیبانی می‌کند.',
            'برای پیدا کردن ردیف‌های بدون تطبیق در هر دو طرف، از FULL JOIN همراه شرط WHERE c.id IS NULL OR o.customer_id IS NULL استفاده کنید.',
            'FULL JOIN معمولاً روی جدول‌های بزرگ گران‌تر از INNER و LEFT است؛ اگر فقط یک طرف بی‌تطبیق‌ها را می‌خواهید، LEFT یا RIGHT کافی است.'
        ],
        table: {
            headers: ['ردیف', 'در customers', 'در orders', 'خروجی FULL JOIN'],
            rows: [
                ['مشتری با سفارش', 'بله', 'بله', 'تطبیق با ستون‌های هر دو طرف'],
                ['مشتری بدون سفارش', 'بله', 'خیر', 'ستون‌های سفارش NULL'],
                ['سفارش بدون مشتری معتبر', 'خیر', 'بله', 'ستون‌های مشتری NULL']
            ]
        },
        code: {
            caption: 'نمایش همه مشتریان و سفارش‌ها در PostgreSQL و SQL Server',
            lang: 'sql',
            source: `SELECT COALESCE(c.id, o.customer_id) AS customer_id,
       c.name AS customer_name,
       o.id AS order_id,
       o.amount
FROM customers AS c
FULL OUTER JOIN orders AS o
    ON o.customer_id = c.id
ORDER BY customer_id, order_id;`
        },
        extra: {
            caption: 'معادل FULL JOIN در MySQL با UNION',
            lang: 'sql',
            source: `SELECT c.id AS customer_id,
       c.name AS customer_name,
       o.id AS order_id,
       o.amount
FROM customers AS c
LEFT JOIN orders AS o ON o.customer_id = c.id

UNION

SELECT c.id AS customer_id,
       c.name AS customer_name,
       o.id AS order_id,
       o.amount
FROM customers AS c
RIGHT JOIN orders AS o ON o.customer_id = c.id;`
        },
        tip: 'در MySQL به جای FULL OUTER JOIN از UNION دو LEFT و RIGHT JOIN استفاده کنید؛ UNION ردیف‌های تکراری را حذف می‌کند و نتیجه‌ای معادل FULL JOIN می‌دهد.'
    },
    {
        id: 'sql-self-join',
        num: '31',
        title: 'SQL SELF JOIN',
        group: 'SQL Joins',
        summary: 'SELF JOIN یعنی اتصال یک جدول به خودش. این کار با Aliasهای متفاوت انجام می‌شود و برای روابط سلسله‌مراتبی مثل مدیر و کارمند یا مقایسه ردیف‌های یک جدول با هم کاربرد دارد.',
        points: [
            'SELF JOIN کلمه کلیدی جداگانه‌ای ندارد؛ کافی است یک جدول را دو بار با دو Alias متفاوت در JOIN بیاورید: FROM employees AS e JOIN employees AS m ON e.manager_id = m.id.',
            'بدون Alias نمی‌توان یک جدول را دوبار در یک پرس‌وجو به کار برد، چون نام جدول تکراری مبهم می‌شود؛ Aliasها نقش دو نسخه مستقل از جدول را بازی می‌کنند.',
            'برای نمایش همه کارمندان حتی کسانی که مدیر ندارند (مدیر NULL)، از LEFT JOIN استفاده کنید: FROM employees AS e LEFT JOIN employees AS m ON e.manager_id = m.id.',
            'برای مقایسه ردیف‌ها با هم (مثلاً کارمندانی با یک دپارتمان) از SELF JOIN و شرط نابرابری استفاده کنید: e1.department = e2.department AND e1.id < e2.id تا جفت‌های تکراری ساخته نشوند.',
            'در روابط سلسله‌مراتبی چندسطحی، SELF JOIN فقط یک سطح رابطه را نشان می‌دهد؛ برای چند سطح باید JOINهای بیشتری اضافه کنید یا از WITH RECURSIVE (CTE بازگشتی) استفاده کنید.',
            'SELF JOIN می‌تواند روی جدول‌های بزرگ گران باشد؛ ایندکس بودن ستون manager_id به کارایی کمک می‌کند.'
        ],
        table: {
            headers: ['هدف', 'نوع JOIN', 'شرط'],
            rows: [
                ['کارمند و نام مدیرش', 'LEFT JOIN', 'e.manager_id = m.id'],
                ['فقط کارمندانی که مدیر دارند', 'INNER JOIN', 'e.manager_id = m.id'],
                ['کارمندانی که مدیرشان در جدول نیست', 'LEFT JOIN + WHERE', 'e.manager_id = m.id WHERE m.id IS NULL'],
                ['همکاران در یک دپارتمان', 'INNER JOIN', 'e1.department = e2.department AND e1.id < e2.id']
            ]
        },
        code: {
            caption: 'نمایش هر کارمند همراه با نام مدیرش',
            lang: 'sql',
            source: `SELECT e.id AS employee_id,
       e.name AS employee_name,
       e.department,
       m.name AS manager_name
FROM employees AS e
LEFT JOIN employees AS m
    ON e.manager_id = m.id
ORDER BY e.id;`
        },
        extra: {
            caption: 'پیدا کردن همکاران هم‌دپارتمان بدون جفت تکراری',
            lang: 'sql',
            source: `SELECT e1.name AS employee_a,
       e2.name AS employee_b,
       e1.department
FROM employees AS e1
INNER JOIN employees AS e2
    ON e1.department = e2.department
   AND e1.id < e2.id
ORDER BY e1.department, e1.name;`
        },
        tip: 'در SELF JOIN حتماً هر دو نسخه جدول را Alias بدهید و در SELECT نام ستون‌ها را با Alias مشخص کنید؛ وگرنه خطای ستون مبهم می‌گیرید یا نتیجه اشتباه می‌سازید.'
    }
);
