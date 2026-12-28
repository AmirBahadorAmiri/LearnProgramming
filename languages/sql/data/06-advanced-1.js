COURSE_LESSONS.push(
    {
        id: 'sql-exists',
        num: '36',
        title: 'SQL EXISTS',
        group: 'SQL Grouping and Advanced Queries',
        summary: 'عملگر EXISTS بررسی می‌کند که آیا زیرپرس‌وجوی همبسته حداقل یک ردیف برمی‌گرداند یا نه. نتیجه آن فقط true یا false است و برای بررسی وجود رابطه بین جدول‌ها بسیار مناسب است.',
        points: [
            'ساختار: WHERE EXISTS (SELECT 1 FROM related_table WHERE related_table.key = outer_table.key); زیرپرس‌وجو به جدول بیرونی ارجاع می‌دهد و به همین دلیل همبسته (Correlated) نام دارد.',
            'EXISTS فقط وجود حداقل یک ردیف را بررسی می‌کند و به ستون‌های SELECT زیرپرس‌وجو اهمیتی نمی‌دهد؛ نوشتن SELECT 1 یا SELECT * تفاوتی در نتیجه ندارد.',
            'اگر زیرپرس‌وجو ردیفی برگرداند، شرط EXISTS true است؛ اگر هیچ ردیفی برنگرداند، false است. در WHERE فقط ردیف‌های true انتخاب می‌شوند.',
            'NOT EXISTS برعکس آن است و ردیف‌هایی را برمی‌گرداند که زیرپرس‌وجو برایشان هیچ ردیفی ندارد؛ این الگو در برابر NULL امن‌تر از NOT IN است.',
            'بسیاری از موتورها IN و EXISTS را به هم بازنویسی می‌کنند، اما در زیرپرس‌وجوهای همبسته و روابط پیچیده، EXISTS معمولاً خواناتر و گاهی سریع‌تر است؛ به‌ویژه وقتی ستون بررسی‌شده NULLپذیر است.',
            'EXISTS را می‌توان در WHERE، HAVING و حتی SELECT (به صورت عبارت بولی) استفاده کرد، اما رایج‌ترین کاربردش در WHERE است.',
            'برای کارایی، ستون‌های رابطه مثل orders.customer_id باید ایندکس داشته باشند تا زیرپرس‌وجوی همبسته سریع اجرا شود.'
        ],
        table: {
            headers: ['هدف', 'الگو', 'نکته'],
            rows: [
                ['مشتریانی که سفارش دارند', 'WHERE EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id)', 'وجود حداقل یک سفارش'],
                ['مشتریان بدون سفارش', 'WHERE NOT EXISTS (...)', 'در برابر NULL امن'],
                ['کارمندانی که زیردست دارند', 'WHERE EXISTS (SELECT 1 FROM employees e2 WHERE e2.manager_id = e.id)', 'SELF JOIN همبسته'],
                ['سفارش‌های دارای آیتم', 'WHERE EXISTS (SELECT 1 FROM order_items oi WHERE oi.order_id = o.id)', 'بررسی جدول واسط']
            ]
        },
        code: {
            caption: 'مشتریانی که حداقل یک سفارش ثبت کرده‌اند',
            lang: 'sql',
            source: `SELECT c.id, c.name, c.city
FROM customers AS c
WHERE EXISTS (
    SELECT 1
    FROM orders AS o
    WHERE o.customer_id = c.id
)
ORDER BY c.name;`
        },
        extra: {
            caption: 'مشتریان بدون سفارش و مقایسه با NOT IN',
            lang: 'sql',
            source: `SELECT c.id, c.name
FROM customers AS c
WHERE NOT EXISTS (
    SELECT 1
    FROM orders AS o
    WHERE o.customer_id = c.id
)
ORDER BY c.name;

-- EXISTS با شرط اضافه: مشتریانی که سفارش پرداخت‌شده دارند
SELECT c.name
FROM customers AS c
WHERE EXISTS (
    SELECT 1
    FROM orders AS o
    WHERE o.customer_id = c.id
      AND o.status = 'paid'
);`
        },
        tip: 'برای «ردیف‌هایی که رابطه‌ای ندارند» از NOT EXISTS استفاده کنید؛ NOT IN با ستون‌های NULLپذیر می‌تواند نتیجه خالی بدهد، در حالی که NOT EXISTS رفتار قابل پیش‌بینی دارد.'
    },
    {
        id: 'sql-any',
        num: '37',
        title: 'SQL ANY',
        group: 'SQL Grouping and Advanced Queries',
        summary: 'عملگر ANY یک مقدار را با مجموعه‌ای از مقادیر برگشتی از زیرپرس‌وجو مقایسه می‌کند و وقتی true می‌شود که مقایسه با حداقل یکی از آن‌ها برقرار باشد. SOME نام دیگر همان عملگر است.',
        points: [
            'ساختار: WHERE value operator ANY (subquery); عملگر می‌تواند =، <>، >، <، >= یا <= باشد؛ مثلاً salary > ANY (SELECT salary FROM ...).',
            'معنی x > ANY (S) این است که x از حداقل یک عضو S بزرگ‌تر باشد؛ یعنی معادل x > MIN(S) است، نه x > MAX(S).',
            'عملگر = ANY معادل IN است و با NULLها رفتار مشابهی دارد؛ SOME نیز دقیقاً همان ANY است و فقط نام دیگری دارد.',
            'اگر زیرپرس‌وجو خالی باشد، ANY برای هیچ مقداری true نمی‌شود؛ بنابراین WHERE ... ANY (نتیجه خالی) هیچ ردیفی برنمی‌گرداند.',
            'اگر زیرپرس‌وجو NULL تولید کند، مقایسه ممکن است UNKNOWN شود؛ ANY فقط وقتی true می‌شود که دست‌کم یک مقایسه true باشد.',
            'بسیاری از موتورها ANY را به MIN/MAX یا EXISTS بازنویسی می‌کنند؛ برای خوانایی می‌توانید از ANY استفاده کنید یا مستقیم با زیرپرس‌وجوی MIN/MAX بنویسید.'
        ],
        table: {
            headers: ['عبارت', 'true می‌شود وقتی', 'معادل تقریبی'],
            rows: [
                ['x > ANY (S)', 'x از حداقل یک عضو S بزرگ‌تر باشد', 'x > MIN(S)'],
                ['x < ANY (S)', 'x از حداقل یک عضو S کوچک‌تر باشد', 'x < MAX(S)'],
                ['x = ANY (S)', 'x با حداقل یک عضو S برابر باشد', 'x IN (S)'],
                ['x <> ANY (S)', 'x با حداقل یک عضو S نامساوی باشد', 'معمولاً true اگر S بیش از یک مقدار متفاوت داشته باشد'],
                ['x >= ALL (S)', 'x از همه اعضای S بزرگ‌تر یا مساوی باشد', 'x >= MAX(S)']
            ]
        },
        code: {
            caption: 'کارمندانی که حقوقشان از حداقل یکی از کارمندان فروش بیشتر است',
            lang: 'sql',
            source: `SELECT name, department, salary
FROM employees
WHERE salary > ANY (
    SELECT salary
    FROM employees
    WHERE department = 'Sales'
)
ORDER BY salary DESC;`
        },
        extra: {
            caption: 'معادل با MIN و مقایسه = ANY با IN',
            lang: 'sql',
            source: `-- معادل پرس‌وجوی بالا
SELECT name, department, salary
FROM employees
WHERE salary > (
    SELECT MIN(salary)
    FROM employees
    WHERE department = 'Sales'
)
ORDER BY salary DESC;

-- = ANY همان IN است
SELECT name
FROM customers
WHERE city = ANY (SELECT city FROM suppliers);`
        },
        tip: 'برای نوشتن شرط‌های واضح‌تر، x > ANY(S) را با x > MIN(S) مقایسه کنید؛ اگر هدف «بزرگ‌تر از همه» است، به جای ANY از ALL استفاده کنید.'
    },
    {
        id: 'sql-all',
        num: '38',
        title: 'SQL ALL',
        group: 'SQL Grouping and Advanced Queries',
        summary: 'عملگر ALL یک مقدار را با همه مقادیر برگشتی از زیرپرس‌وجو مقایسه می‌کند و فقط وقتی true می‌شود که مقایسه با تک‌تک آن‌ها برقرار باشد. برای «بزرگ‌تر از همه» یا «کوچک‌تر از همه» کاربرد دارد.',
        points: [
            'ساختار: WHERE value operator ALL (subquery); مثلاً salary > ALL (SELECT salary FROM employees WHERE department = \'Sales\') یعنی حقوق از همه کارمندان فروش بیشتر است.',
            'x > ALL (S) معادل x > MAX(S) است و x < ALL (S) معادل x < MIN(S) است؛ در عمل می‌توانید از ALL یا از MAX/MIN استفاده کنید.',
            'اگر زیرپرس‌وجو خالی باشد، ALL برای هر مقایسه‌ای true می‌شود؛ این رفتار ممکن است غیرشهودی باشد و باید در منطق برنامه به آن توجه کنید. مقایسه با MAX روی مجموعه خالی NULL می‌دهد و true نمی‌شود.',
            'عملگر <> ALL تقریباً معادل NOT IN است، اما در حضور NULLها رفتار متفاوتی دارد؛ اگر احتمال NULL وجود دارد، NOT EXISTS معمولاً انتخاب امن‌تری است.',
            'مانند ANY، عملگر ALL را می‌توان با =، <>، >، <، >= و <= به کار برد؛ = ALL فقط وقتی true است که مقدار با همه ردیف‌ها برابر باشد و در عمل کمتر استفاده می‌شود.',
            'پایگاه‌داده‌ها ممکن است ALL را به تجمیع MIN/MAX بازنویسی کنند؛ برای بیان منطق کسب‌وکار، هر دو شکل قابل قبول است.'
        ],
        table: {
            headers: ['عبارت', 'true می‌شود وقتی', 'معادل با تجمیع'],
            rows: [
                ['x > ALL (S)', 'x از همه اعضای S بزرگ‌تر باشد', 'x > MAX(S)'],
                ['x >= ALL (S)', 'x از همه بزرگ‌تر یا مساوی باشد', 'x >= MAX(S)'],
                ['x < ALL (S)', 'x از همه کوچک‌تر باشد', 'x < MIN(S)'],
                ['x <= ALL (S)', 'x از همه کوچک‌تر یا مساوی باشد', 'x <= MIN(S)'],
                ['x <> ALL (S)', 'x با هیچ عضوی برابر نباشد', 'شبیه NOT IN، با تفاوت در NULL']
            ]
        },
        code: {
            caption: 'کارمندانی با حقوق بیشتر از همه کارمندان فروش',
            lang: 'sql',
            source: `SELECT name, department, salary
FROM employees
WHERE salary > ALL (
    SELECT salary
    FROM employees
    WHERE department = 'Sales'
)
ORDER BY salary DESC;`
        },
        extra: {
            caption: 'معادل MAX و مقایسه با ANY',
            lang: 'sql',
            source: `SELECT name, department, salary
FROM employees
WHERE salary > (
    SELECT MAX(salary)
    FROM employees
    WHERE department = 'Sales'
)
ORDER BY salary DESC;

-- اگر زیرپرس‌وجوی ALL خالی باشد، این شرط برای همه ردیف‌ها true می‌شود
SELECT name
FROM employees
WHERE salary > ALL (
    SELECT salary FROM employees WHERE department = 'NoSuchDepartment'
);`
        },
        tip: 'وقتی زیرپرس‌وجو ممکن است خالی باشد، رفتار ALL با MAX متفاوت است؛ اگر می‌خواهید در نبود داده هیچ ردیفی برنگردد، مقایسه مستقیم با MAX یا MIN انتخاب روشن‌تری است.'
    },
    {
        id: 'sql-select-into',
        num: '39',
        title: 'SQL SELECT INTO',
        group: 'SQL Grouping and Advanced Queries',
        summary: 'دستور SELECT INTO نتیجه یک پرس‌وجو را در یک جدول جدید کپی می‌کند. این دستور در SQL Server و PostgreSQL پشتیبانی می‌شود و برای ساخت سریع نسخه پشتیبان یا جدول خلاصه کاربرد دارد.',
        points: [
            'ساختار در SQL Server: SELECT column_list INTO new_table FROM source_table WHERE condition; جدول new_table نباید از قبل وجود داشته باشد.',
            'ستون‌های جدول جدید از روی نوع داده ستون‌های SELECT ساخته می‌شوند؛ می‌توانید با CAST یا تبدیل نوع، نوع ستون مقصد را تغییر دهید.',
            'SELECT INTO معمولاً فقط ستون‌ها و داده‌ها را کپی می‌کند، نه همه محدودیت‌ها، کلیدها، ایندکس‌ها و تریگرها؛ اگر جدول مقصد به کلید اصلی یا ایندکس نیاز دارد، باید بعداً آن‌ها را اضافه کنید.',
            'اگر بخواهید به جدولی که از قبل ساخته‌اید داده اضافه کنید، SELECT INTO ابزار درستی نیست؛ باید از INSERT INTO ... SELECT استفاده کنید.',
            'در SQL Server می‌توان با SELECT ... INTO #temp_table یک جدول موقت ساخت؛ این جدول فقط در همان اتصال/جلسه قابل دسترسی است.',
            'در MySQL و اغلب پایگاه‌داده‌ها به جای SELECT INTO از CREATE TABLE new_table AS SELECT ... استفاده می‌شود؛ در PostgreSQL هم همین شکل یا SELECT INTO پشتیبانی می‌شود.'
        ],
        table: {
            headers: ['پایگاه‌داده', 'ساخت جدول جدید از پرس‌وجو', 'توضیح'],
            rows: [
                ['SQL Server', 'SELECT ... INTO new_table FROM ...', 'جدول مقصد نباید وجود داشته باشد'],
                ['PostgreSQL', 'CREATE TABLE new_table AS SELECT ...', 'روش توصیه‌شده؛ SELECT INTO هم هست'],
                ['MySQL', 'CREATE TABLE new_table AS SELECT ...', 'SELECT INTO کاربردهای متفاوتی مثل OUTFILE دارد'],
                ['SQLite', 'CREATE TABLE new_table AS SELECT ...', 'ساختار جدول جدید ساده است'],
                ['همه (موقت)', 'CREATE TEMPORARY TABLE ... AS SELECT ...', 'جدول موقت جلسه']
            ]
        },
        code: {
            caption: 'ساخت جدول جدید از مشتریان تهران در SQL Server',
            lang: 'sql',
            source: `SELECT id, name, city, age
INTO customers_tehran
FROM customers
WHERE city = 'Tehran';

SELECT COUNT(*) AS tehran_customer_count
FROM customers_tehran;`
        },
        extra: {
            caption: 'نسخه قابل حمل‌تر با CREATE TABLE AS و جدول موقت',
            lang: 'sql',
            source: `-- MySQL / PostgreSQL / SQLite
CREATE TABLE customers_tehran AS
SELECT id, name, city, age
FROM customers
WHERE city = 'Tehran';

-- SQL Server: جدول موقت برای گزارش‌گیری
SELECT o.customer_id, SUM(o.amount) AS total_amount
INTO #customer_totals
FROM orders AS o
WHERE o.status = 'paid'
GROUP BY o.customer_id;

SELECT * FROM #customer_totals ORDER BY total_amount DESC;`
        },
        tip: 'بعد از SELECT INTO حتماً کلید اصلی، محدودیت‌ها و ایندکس‌های لازم را روی جدول جدید بسازید؛ این دستور ساختار کامل جدول مبدأ را کپی نمی‌کند.'
    },
    {
        id: 'sql-insert-into-select',
        num: '40',
        title: 'SQL INSERT INTO SELECT',
        group: 'SQL Grouping and Advanced Queries',
        summary: 'دستور INSERT INTO ... SELECT ردیف‌های حاصل از یک پرس‌وجو را در جدول موجود دیگری وارد می‌کند. برای انتقال داده، ساخت آرشیو، پرکردن جدول خلاصه یا کپی بین جدول‌ها استفاده می‌شود.',
        points: [
            'ساختار: INSERT INTO target_table (column1, column2) SELECT source_column1, source_column2 FROM source_table WHERE condition; تعداد و ترتیب ستون‌ها باید هماهنگ باشد.',
            'جدول مقصد باید از قبل وجود داشته باشد و محدودیت‌های آن مثل PRIMARY KEY، UNIQUE، NOT NULL و FOREIGN KEY روی ردیف‌های جدید اعمال می‌شوند.',
            'اگر نام ستون‌های مقصد را ننویسید، SELECT باید دقیقاً به تعداد و ترتیب ستون‌های جدول مقصد مقدار بدهد؛ نوشتن صریح ستون‌ها امن‌تر است.',
            'می‌توانید از WHERE، JOIN، GROUP BY و توابع تجمعی در SELECT استفاده کنید تا فقط داده‌های دلخواه منتقل شوند.',
            'اگر جدول مبدأ و مقصد یکی باشند، INSERT INTO table SELECT ... می‌تواند ردیف‌های جدول را تکرار کند یا با UNIQUE خطا بدهد؛ این کار را فقط با شرط دقیق انجام دهید.',
            'برای انتقال حجم زیاد داده، دستور را در تراکنش اجرا کنید و بعد از INSERT تعداد ردیف‌های مقصد را بررسی کنید؛ در صورت خطا می‌توانید ROLLBACK کنید.',
            'برای جلوگیری از درج تکراری در آرشیو، از WHERE NOT EXISTS یا LEFT JOIN ... WHERE target.id IS NULL استفاده کنید.'
        ],
        table: {
            headers: ['دستور', 'جدول مقصد', 'کاربرد اصلی'],
            rows: [
                ['SELECT ... INTO new_table', 'نباید وجود داشته باشد', 'ساخت جدول جدید از نتیجه پرس‌وجو'],
                ['INSERT INTO target SELECT ...', 'باید از قبل وجود داشته باشد', 'افزودن داده به جدول موجود'],
                ['CREATE TABLE target AS SELECT ...', 'نباید وجود داشته باشد', 'ساخت جدول جدید در MySQL/PostgreSQL/SQLite'],
                ['INSERT INTO target VALUES ...', 'باید وجود داشته باشد', 'درج مقادیر ثابت']
            ]
        },
        code: {
            caption: 'آرشیو کردن سفارش‌های قدیمی در جدول orders_archive',
            lang: 'sql',
            source: `INSERT INTO orders_archive (id, customer_id, amount, order_date, status)
SELECT id, customer_id, amount, order_date, status
FROM orders
WHERE order_date < '2025-01-01';

SELECT COUNT(*) AS archived_orders
FROM orders_archive;`
        },
        extra: {
            caption: 'انتقال امن و جلوگیری از درج تکراری',
            lang: 'sql',
            source: `BEGIN;

INSERT INTO orders_archive (id, customer_id, amount, order_date, status)
SELECT o.id, o.customer_id, o.amount, o.order_date, o.status
FROM orders AS o
WHERE o.order_date < '2025-01-01'
  AND NOT EXISTS (
      SELECT 1 FROM orders_archive AS a WHERE a.id = o.id
  );

-- تعداد ردیف‌های اضافه‌شده را بررسی کنید، سپس COMMIT یا ROLLBACK
COMMIT;`
        },
        tip: 'در INSERT INTO ... SELECT همیشه فهرست ستون‌های مقصد را صریح بنویسید و قبل از اجرا همان SELECT را جداگانه اجرا کنید تا تعداد و نوع داده‌های منتقل‌شده را ببینید.'
    }
);
