COURSE_LESSONS.push(
    {
        id: 'sql-keyword-default',
        num: '96',
        title: 'DEFAULT',
        group: 'SQL Keyword Reference',
        summary: 'DEFAULT مقدار پیش‌فرضی است که هنگام درج ردیف جدید، اگر آن ستون در INSERT ذکر نشود یا مقدار DEFAULT برایش نوشته شود، به‌طور خودکار قرار می‌گیرد. DEFAULT با NOT NULL تفاوت دارد؛ DEFAULT فقط مقدار نبودن ستون را تعیین می‌کند.',
        points: [
            'تعریف در CREATE TABLE: status VARCHAR(20) NOT NULL DEFAULT \'pending\', created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP؛ مقدار می‌تواند ثابت (عدد، رشته، TRUE/FALSE) یا تابعی مثل CURRENT_TIMESTAMP، GETDATE()، SYSDATETIME() یا NEWID() باشد.',
            'اگر ستون NOT NULL باشد و ستون در INSERT حذف شود، DEFAULT استفاده می‌شود؛ اما اگر صریحاً NULL درج کنید و NOT NULL نباشد، NULL ذخیره می‌شود و DEFAULT اعمال نمی‌شود.',
            'برای درج ردیفی که همهٔ ستون‌هایش مقدار پیش‌فرض بگیرند، در SQL Server از INSERT INTO table DEFAULT VALUES; و در MySQL از INSERT INTO table () VALUES (); استفاده کنید (در PostgreSQL هم DEFAULT VALUES پشتیبانی می‌شود).',
            'تغییر یا حذف DEFAULT بین موتورها متفاوت است: PostgreSQL با ALTER TABLE t ALTER COLUMN c SET DEFAULT ... / DROP DEFAULT؛ MySQL با ALTER COLUMN c SET/DROP DEFAULT؛ SQL Server DEFAULT را به‌صورت محدودیت نام‌دار می‌سازد و برای حذف باید نام آن را از sys.default_constraints پیدا و با DROP CONSTRAINT حذف کرد.',
            'DEFAULT مقدار ردیف‌های موجود را تغییر نمی‌دهد و نمی‌تواند به ستون‌های دیگر همان ردیف ارجاع دهد (در بیشتر موتورها)؛ برای مقدارهای پیچیده یا وابسته به ردیف از تریگر، محاسبه در برنامه یا ستون تولیدشده استفاده کنید.'
        ],
        table: {
            headers: ['پایگاه‌داده', 'تغییر DEFAULT', 'نکته'],
            rows: [
                ['PostgreSQL', 'ALTER COLUMN c SET DEFAULT / DROP DEFAULT', 'ساده و صریح'],
                ['MySQL', 'ALTER COLUMN c SET DEFAULT / DROP DEFAULT', 'DEFAULT (expr) در نسخه‌های جدید'],
                ['SQL Server', 'DEFAULT محدودیت نام‌دار است', 'با sys.default_constraints نام را پیدا کنید'],
                ['Oracle', 'DEFAULT در CREATE/ALTER TABLE', 'DEFAULT ON NULL هم وجود دارد'],
                ['SQLite', 'فقط در CREATE TABLE یا بازسازی جدول', 'ALTER DEFAULT پشتیبانی نمی‌شود']
            ]
        },
        code: {
            caption: 'تعریف ستون‌های پیش‌فرض هنگام ساخت و درج',
            lang: 'sql',
            source: `CREATE TABLE orders (
    id INT PRIMARY KEY,
    customer_id INT NOT NULL,
    amount DECIMAL(12, 2) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'pending',
    order_date DATE DEFAULT CURRENT_DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ستون‌هایی که ذکر نشوند مقدار DEFAULT می‌گیرند
INSERT INTO orders (id, customer_id, amount)
VALUES (1, 1, 2500000);

SELECT id, status, order_date, created_at
FROM orders
WHERE id = 1;`
        },
        extra: {
            caption: 'ویرایش و حذف DEFAULT در PostgreSQL و SQL Server',
            lang: 'sql',
            source: `-- PostgreSQL
ALTER TABLE orders
ALTER COLUMN status SET DEFAULT 'pending';

ALTER TABLE orders
ALTER COLUMN status DROP DEFAULT;

-- SQL Server: پیدا کردن نام محدودیت DEFAULT
SELECT name, object_name(parent_object_id) AS table_name
FROM sys.default_constraints
WHERE parent_object_id = OBJECT_ID('dbo.orders');

-- حذف محدودیت DEFAULT با نام واقعی
-- ALTER TABLE dbo.orders DROP CONSTRAINT DF__orders__status__123456;`
        },
        tip: 'برای ستون‌های تاریخ/زمان و وضعیت اولیه DEFAULT بگذارید، اما منطق کسب‌وکار مهم را فقط به DEFAULT نسپارید؛ برنامه باید مقدارهای معتبر را هم اعتبارسنجی کند و در Migrationها تغییر DEFAULT را همراه با داده‌های موجود در نظر بگیرد.'
    },
    {
        id: 'sql-keyword-delete',
        num: '97',
        title: 'DELETE',
        group: 'SQL Keyword Reference',
        summary: 'DELETE یک دستور DML برای حذف ردیف‌های جدول بر اساس شرط WHERE است. DELETE ساختار جدول را از بین نمی‌برد و برخلاف TRUNCATE، می‌تواند ردیف‌های انتخابی را حذف کند و در پایگاه‌داده‌های تراکنشی قابل بازگشت (Rollback) باشد.',
        points: [
            'ساختار: DELETE FROM table_name WHERE condition; اگر WHERE را فراموش کنید همهٔ ردیف‌های جدول حذف می‌شوند. برای حذف امن، ابتدا همان شرط را با SELECT COUNT(*) آزمایش کنید.',
            'DELETE از قیدهای FOREIGN KEY پیروی می‌کند: اگر ردیف والد ارجاع داشته باشد، حذف بسته به ON DELETE (RESTRICT/NO ACTION، CASCADE، SET NULL، SET DEFAULT) رد یا اعمال می‌شود؛ حذف آبشاری می‌تواند داده‌های وابسته را هم پاک کند.',
            'در جدول‌های تراکنشی (InnoDB در MySQL، PostgreSQL، SQL Server) DELETE داخل تراکنش قابل Rollback است؛ در MySQL با موتور MyISAM قابل بازگشت نیست. تریگرهای DELETE (در صورت وجود) برای هر ردیف اجرا می‌شوند.',
            'برای حذف تعداد زیاد ردیف، بسته‌بندی به دسته‌های کوچک‌تر با شرط بازه/شناسه و LIMIT (MySQL) یا TOP (SQL Server) فشار لاگ و قفل را کم می‌کند؛ حذف همهٔ ردیف‌ها با TRUNCATE سریع‌تر و کم‌هزینه‌تر است اما شرط نمی‌پذیرد.',
            'مقایسهٔ سریع: DELETE ردیف‌ها را با WHERE و تریگر حذف می‌کند؛ TRUNCATE جدول را خالی می‌کند و ساختار را نگه می‌دارد؛ DROP TABLE کل جدول را حذف می‌کند. قبل از DELETE روی جدول بزرگ، پشتیبان و Execution Plan را بررسی کنید.'
        ],
        table: {
            headers: ['دستور', 'ساختار', 'تراکنش‌پذیری'],
            rows: [
                ['DELETE FROM t WHERE ...', 'حذف ردیف‌های انتخابی، ساختار می‌ماند', 'معمولاً قابل Rollback'],
                ['DELETE FROM t', 'حذف همهٔ ردیف‌ها', 'قابل Rollback در موتور تراکنشی'],
                ['TRUNCATE TABLE t', 'خالی‌کردن سریع کل جدول', 'در MySQL/SQL Server معمولاً غیرقابل Rollback'],
                ['DROP TABLE t', 'حذف جدول و داده‌ها', 'بسته به موتور متفاوت']
            ]
        },
        code: {
            caption: 'حذف امن سفارش‌های لغوشده با بررسی قبلی',
            lang: 'sql',
            source: `-- ۱) شمارش و بررسی ردیف‌های هدف
SELECT COUNT(*) AS to_delete
FROM orders
WHERE status = 'cancelled'
  AND order_date < '2025-01-01';

-- ۲) حذف داخل تراکنش
BEGIN;

DELETE FROM orders
WHERE status = 'cancelled'
  AND order_date < '2025-01-01';

-- نتیجه را بررسی کنید؛ در صورت اشتباه ROLLBACK کنید
-- ROLLBACK;
COMMIT;`
        },
        extra: {
            caption: 'حذف دسته‌ای و حذف با JOIN',
            lang: 'sql',
            source: `-- MySQL: حذف تدریجی برای جلوگیری از تراکنش بزرگ
DELETE FROM orders
WHERE status = 'cancelled'
ORDER BY id
LIMIT 1000;

-- PostgreSQL: حذف با USING (مشترک با SQL Server با FROM)
DELETE FROM order_items AS oi
USING orders AS o
WHERE oi.order_id = o.id
  AND o.status = 'cancelled';

-- SQL Server
-- DELETE oi
-- FROM dbo.order_items AS oi
-- JOIN dbo.orders AS o ON o.id = oi.order_id
-- WHERE o.status = 'cancelled';`
        },
        tip: 'هرگز بدون WHERE روی جدول واقعی DELETE اجرا نکنید؛ اگر حذف زیاد است، ابتدا با SELECT بررسی کنید، داخل تراکنش اجرا کنید و برای حذف کل جدول از TRUNCATE (با آگاهی از اثر FK) یا برای حذف ساختار از DROP TABLE استفاده کنید.'
    },
    {
        id: 'sql-keyword-desc',
        num: '98',
        title: 'DESC',
        group: 'SQL Keyword Reference',
        summary: 'DESC کوتاه‌شدهٔ Descending و به معنی مرتب‌سازی نزولی است. این کلمه کلیدی بعد از ستون یا عبارت در ORDER BY قرار می‌گیرد و ترتیب را از بزرگ به کوچک، از جدید به قدیم یا در رشته‌ها برعکس ترتیب Collation برمی‌گرداند.',
        points: [
            'ساختار: ORDER BY column_name DESC; و در چند ستون: ORDER BY amount DESC, order_date ASC؛ جهت هر ستون مستقل است و می‌توان ترکیب ASC و DESC نوشت.',
            'برای اعداد بیشترین به کمترین، برای تاریخ جدیدترین به قدیمی‌ترین و برای رشته‌ها بر اساس Collation معکوس مرتب می‌شود؛ برای ترتیب بر اساس طول رشته باید عبارت بنویسید: ORDER BY LENGTH(name) DESC.',
            'جایگاه NULLها در DESC برعکس ASC است: در SQL Server و MySQL معمولاً NULLها آخر می‌آیند، در PostgreSQL و Oracle به‌طور پیش‌فرض اول؛ در PostgreSQL و Oracle با NULLS LAST/FIRST قابل کنترل است.',
            'DESC همراه با LIMIT/TOP برای گرفتن «۱۰ مورد آخر/بیشترین» ضروری است؛ بدون ORDER BY جهت مشخص نیست کدام ردیف‌ها برگردند.',
            'ایندکس‌های نزولی (DESC) در موتورهایی که پشتیبانی می‌کنند می‌توانند مرتب‌سازی نزولی و هم‌زمان فیلتر/اتصال را سریع‌تر کنند؛ برای صفحه‌بندی پایدار، ستون یکتا مثل id را به انتهای ORDER BY اضافه کنید.'
        ],
        table: {
            headers: ['عبارت', 'نتیجه', 'نکته'],
            rows: [
                ['ORDER BY amount DESC', 'بیشترین مبلغ اول', 'معکوس ASC'],
                ['ORDER BY created_at DESC', 'جدیدترین رکوردها اول', 'رایج برای فید و گزارش'],
                ['ORDER BY city DESC, amount ASC', 'شهر نزولی، مبلغ صعودی', 'جهت هر ستون مستقل'],
                ['ORDER BY 1 DESC', 'ستون اول نزولی', 'بهتر است نام ستون نوشته شود']
            ]
        },
        code: {
            caption: 'مرتب‌سازی سفارش‌ها از بیشترین مبلغ و جدیدترین',
            lang: 'sql',
            source: `SELECT id, customer_id, amount, order_date
FROM orders
ORDER BY amount DESC, order_date DESC;`
        },
        extra: {
            caption: 'ده سفارش آخر و کنترل NULL در PostgreSQL',
            lang: 'sql',
            source: `-- ده سفارش آخر بر اساس تاریخ ثبت
SELECT id, order_date, amount
FROM orders
ORDER BY created_at DESC
LIMIT 10;

-- PostgreSQL / Oracle: NULLها همیشه آخر بیایند
SELECT id, amount
FROM orders
ORDER BY amount DESC NULLS LAST;`
        },
        tip: 'برای گزارش‌های top-N همیشه ORDER BY ... DESC را با LIMIT یا TOP همراه کنید و اگر چند ردیف مقدار یکسان دارند، ستون tie-breaker مثل id اضافه کنید تا خروجی صفحه‌بندی و تست پایدار بماند.'
    },
    {
        id: 'sql-keyword-distinct',
        num: '99',
        title: 'DISTINCT',
        group: 'SQL Keyword Reference',
        summary: 'DISTINCT کلمه کلیدی‌ای است که ردیف‌های کاملاً تکراری خروجی SELECT را حذف می‌کند. این حذف روی کل ستون‌های انتخاب‌شده اعمال می‌شود، نه فقط روی یک ستون؛ یعنی اگر دو ردیف در یک ستون یکسان و در ستون دیگر متفاوت باشند، هر دو باقی می‌مانند.',
        points: [
            'ساختار: SELECT DISTINCT column1, column2 FROM table; و می‌توان همراه WHERE و ORDER BY استفاده کرد. DISTINCT همیشه بلافاصله بعد از SELECT می‌آید.',
            'در ترکیب چند ستون، پایگاه‌داده کل ترکیب را یکتا می‌کند: SELECT DISTINCT city, status FROM orders شهر-وضعیت‌های یکتا را برمی‌گرداند، نه شهرهای یکتا.',
            'NULL در DISTINCT مانند یک مقدار در نظر گرفته می‌شود؛ چند ردیف که ستون آن‌ها NULL است به یک ردیف تبدیل می‌شوند، هرچند NULL = NULL در WHERE درست نیست.',
            'با توابع تجمعی: COUNT(DISTINCT customer_id) تعداد مشتریان یکتا را می‌شمارد و NULLها را نادیده می‌گیرد؛ شمارش ترکیب چند ستون در MySQL با COUNT(DISTINCT col1, col2)، در PostgreSQL با COUNT(DISTINCT (col1, col2)) (پرانتز ردیف) و در SQL Server با زیرپرس‌وجو یا CONCAT/ترکیب انجام می‌شود.',
            'DISTINCT معمولاً نیاز به مرتب‌سازی یا هش دارد و روی نتیجه‌های بزرگ هزینه‌بر است؛ اگر داده از قبل یکتاست یا GROUP BY کافی است، از آن استفاده نکنید. در PostgreSQL، DISTINCT ON (col) یک ویژگی مفید برای انتخاب اولین ردیف هر گروه است.'
        ],
        table: {
            headers: ['کاربرد', 'نمونه', 'نکته'],
            rows: [
                ['مقادیر یکتای یک ستون', 'SELECT DISTINCT city FROM customers;', 'NULLها یک ردیف می‌شوند'],
                ['ترکیب یکتای چند ستون', 'SELECT DISTINCT city, status FROM orders;', 'ترکیب کامل مقایسه می‌شود'],
                ['شمارش یکتا', 'SELECT COUNT(DISTINCT customer_id) FROM orders;', 'NULL شمرده نمی‌شود'],
                ['حذف تکراری‌های نتیجهٔ ORDER BY', 'SELECT DISTINCT city FROM customers ORDER BY city;', 'ستون ORDER BY باید در SELECT باشد']
            ]
        },
        code: {
            caption: 'استخراج شهرهای یکتا و ترکیب شهر/وضعیت',
            lang: 'sql',
            source: `SELECT DISTINCT city
FROM customers
ORDER BY city;

SELECT DISTINCT city, status
FROM orders AS o
JOIN customers AS c ON c.id = o.customer_id
ORDER BY city, status;`
        },
        extra: {
            caption: 'شمارش مشتریان یکتای خریدار و DISTINCT ON در PostgreSQL',
            lang: 'sql',
            source: `-- تعداد مشتریانی که حداقل یک سفارش پرداخت‌شده دارند
SELECT COUNT(DISTINCT customer_id) AS unique_buyers
FROM orders
WHERE status = 'paid';

-- PostgreSQL: جدیدترین سفارش هر مشتری
SELECT DISTINCT ON (customer_id)
       customer_id, id, order_date, amount
FROM orders
ORDER BY customer_id, order_date DESC;`
        },
        tip: 'DISTINCT را روی ستون‌هایی که برای آنها تضمین یکتایی دارید به کار ببرید و اگر فقط یک مقدار از هر گروه می‌خواهید (مثل جدیدترین سفارش هر مشتری) به‌جای DISTINCT عادی از ROW_NUMBER/DISTINCT ON یا زیرپرس‌وجو استفاده کنید.'
    },
    {
        id: 'sql-keyword-drop',
        num: '100',
        title: 'DROP',
        group: 'SQL Keyword Reference',
        summary: 'DROP یک کلمه کلیدی DDL برای حذف کامل اشیای پایگاه‌داده است: DROP DATABASE، DROP TABLE، DROP VIEW، DROP INDEX، DROP PROCEDURE، DROP CONSTRAINT و غیره. این عملیات معمولاً برگشت‌ناپذیر است و ساختار و داده‌های شیء را از بین می‌برد.',
        points: [
            'DROP TABLE جدول را با همهٔ ردیف‌ها، ایندکس‌ها، تریگرها و مجوزهایش حذف می‌کند؛ DROP VIEW فقط تعریف نما را پاک می‌کند و به جدول‌های پایه صدمه نمی‌زند؛ DROP INDEX ایندکس را حذف می‌کند.',
            'برای جلوگیری از خطای «شیء وجود ندارد» از IF EXISTS استفاده کنید: DROP TABLE IF EXISTS temp_table; در MySQL، PostgreSQL، SQLite و SQL Server پشتیبانی می‌شود؛ برای DROP DATABASE هم مشابه است.',
            'وابستگی‌ها را در نظر بگیرید: اگر جدولی با FOREIGN KEY ارجاع داده شود، DROP TABLE در MySQL/SQL Server ممکن است رد شود تا کلید خارجی حذف شود؛ PostgreSQL و Oracle در صورت وجود وابستگی نیاز به DROP ... CASCADE دارند که می‌تواند اشیای وابسته را هم پاک کند.',
            'بیشتر موتورها اجازهٔ حذف شیء را فقط به مالک یا کاربر دارای مجوز DROP می‌دهند؛ حذف اشیای سیستمی یا پایگاه‌داده‌های سیستمی ممنوع است. در PostgreSQL و SQL Server می‌توان DROP را در تراکنش برگرداند، اما در MySQL/Oracle معمولاً DDL فوراً تثبیت می‌شود.',
            'پیش از DROP در محیط واقعی، پشتیبان بگیرید، نام شیء و اسکیما را بررسی کنید و اسکریپت‌های ساخت مجدد را آماده داشته باشید؛ برای حذف داده‌های جزئی از DELETE یا TRUNCATE استفاده کنید، نه DROP TABLE.'
        ],
        table: {
            headers: ['شیء', 'دستور حذف', 'نکته'],
            rows: [
                ['جدول', 'DROP TABLE orders;', 'داده‌ها و ساختار حذف می‌شود'],
                ['نما', 'DROP VIEW active_customers;', 'جدول پایه دست‌نخورده می‌ماند'],
                ['ایندکس', 'DROP INDEX idx_orders_customer;', 'سینتکس در MySQL/SQL Server متفاوت است'],
                ['پایگاه‌داده', 'DROP DATABASE shop;', 'بسیار خطرناک و برگشت‌ناپذیر'],
                ['رویه', 'DROP PROCEDURE proc_name;', 'در PostgreSQL ممکن است امضای پارامتر لازم باشد'],
                ['محدودیت', 'ALTER TABLE t DROP CONSTRAINT name;', 'نیازمند نام محدودیت']
            ]
        },
        code: {
            caption: 'حذف ایمن اشیا با IF EXISTS',
            lang: 'sql',
            source: `DROP TABLE IF EXISTS temp_customer_ids;

DROP VIEW IF EXISTS active_customers;

-- PostgreSQL / MySQL / SQLite
DROP INDEX IF EXISTS idx_orders_customer;

-- SQL Server / MySQL: نام جدول برای ایندکس لازم است
-- SQL Server: DROP INDEX idx_orders_customer ON dbo.orders;
-- MySQL:      DROP INDEX idx_orders_customer ON orders;`
        },
        extra: {
            caption: 'بررسی وابستگی‌ها پیش از حذف جدول',
            lang: 'sql',
            source: `-- PostgreSQL: نماهای وابسته به جدول
SELECT dependent_ns.nspname AS schema_name,
       dependent_view.relname AS view_name
FROM pg_depend
JOIN pg_rewrite ON pg_depend.objid = pg_rewrite.oid
JOIN pg_class AS dependent_view ON pg_rewrite.ev_class = dependent_view.oid
JOIN pg_class AS source_table ON pg_depend.refobjid = source_table.oid
JOIN pg_namespace AS dependent_ns ON dependent_view.relnamespace = dependent_ns.oid
WHERE source_table.relname = 'customers';

-- PostgreSQL: حذف با آگاهی از Cascade (خطرناک)
-- DROP TABLE customers CASCADE;`
        },
        tip: 'DROP را آخرین ابزار برای داده‌های جدول در نظر بگیرید؛ برای پاک‌کردن ردیف‌ها DELETE یا TRUNCATE و برای حذف یک نما DROP VIEW کافی است. همیشه نام اسکیما را کامل بنویسید و قبل از اجرا پشتیبان قابل بازیابی داشته باشید.'
    },
    {
        id: 'sql-keyword-drop-column',
        num: '101',
        title: 'DROP COLUMN',
        group: 'SQL Keyword Reference',
        summary: 'DROP COLUMN بخشی از دستور ALTER TABLE است که یک ستون و همهٔ داده‌های آن را از جدول موجود برای همیشه حذف می‌کند. سینتکس آن بین موتورها کمی متفاوت است و حذف ستون می‌تواند محدودیت‌ها، ایندکس‌ها و نماهای وابسته را تحت تأثیر قرار دهد.',
        points: [
            'ساختار رایج: ALTER TABLE orders DROP COLUMN note; در SQL Server نوشتن COLUMN لازم است، در MySQL رایج است و در PostgreSQL اختیاری است: DROP note هم پذیرفته می‌شود.',
            'حذف ستون داده‌های آن ستون را از بین می‌برد و قابل بازگشت نیست مگر با بازیابی از پشتیبان؛ مقدار فضای آزادشده هم به موتور وابسته است و ممکن است نیاز به بازسازی/OPTIMIZE TABLE باشد.',
            'وابستگی‌ها: اگر ایندکس، محدودیت UNIQUE/CHECK/FOREIGN KEY، نما یا رویه به ستون وابسته باشد، حذف معمولاً خطا می‌دهد یا نیاز به DROP/index/constraint قبلی دارد؛ در PostgreSQL می‌توان DROP COLUMN ... CASCADE نوشت اما این کار اشیای وابسته را هم حذف می‌کند.',
            'SQLite حذف ستون را از نسخهٔ 3.35.0 پشتیبانی می‌کند و برخی محدودیت‌ها دارد (ستون کلید اصلی، یکتا، ایندکس‌شده یا کلید خارجی ممکن است حذف نشود)؛ در نسخه‌های قدیمی‌تر باید جدول جدید بسازید، داده را کپی کنید و جدول را جایگزین کنید.',
            'حذف ستون روی جدول بزرگ ممکن است قفل طولانی و I/O زیاد ایجاد کند؛ پیش از آن ستون را در کد برنامه، گزارش‌ها و Migrationها جست‌وجو کنید و مطمئن شوید مصرف‌کننده‌ای باقی نمانده است.'
        ],
        table: {
            headers: ['پایگاه‌داده', 'سینتکس حذف ستون', 'نکته'],
            rows: [
                ['MySQL', 'ALTER TABLE t DROP COLUMN c;', 'COLUMN صریح رایج است'],
                ['PostgreSQL', 'ALTER TABLE t DROP COLUMN c;', 'COLUMN اختیاری؛ CASCADE خطرناک'],
                ['SQL Server', 'ALTER TABLE dbo.t DROP COLUMN c;', 'COLUMN الزامی است'],
                ['Oracle', 'ALTER TABLE t DROP COLUMN c;', 'ستون‌های بزرگ امکان SET UNUSED هم دارند'],
                ['SQLite 3.35+', 'ALTER TABLE t DROP COLUMN c;', 'محدودیت‌های وابستگی دارد']
            ]
        },
        code: {
            caption: 'حذف ستون یادداشت از جدول سفارش‌ها',
            lang: 'sql',
            source: `-- ابتدا وابستگی‌ها و داده‌های ستون را بررسی کنید
SELECT id, note
FROM orders
WHERE note IS NOT NULL
LIMIT 10;

-- حذف ستون
ALTER TABLE orders
DROP COLUMN note;

-- بررسی ساختار جدید
SELECT column_name, data_type
FROM information_schema.columns
WHERE table_name = 'orders'
ORDER BY ordinal_position;`
        },
        extra: {
            caption: 'حذف ستون در نسخه‌های مختلف',
            lang: 'sql',
            source: `-- PostgreSQL
ALTER TABLE orders DROP COLUMN IF EXISTS note;

-- SQL Server: وجود ستون را بررسی کنید (ستون‌های محاسباتی وابسته را هم بررسی کنید)
ALTER TABLE dbo.orders DROP COLUMN note;

-- MySQL
ALTER TABLE orders DROP COLUMN note;

-- PostgreSQL: حذف ستون با وابستگی‌ها (بسیار خطرناک)
-- ALTER TABLE orders DROP COLUMN note CASCADE;`
        },
        tip: 'حذف ستون را یک تغییر ساختاری غیرقابل‌بازگشت در نظر بگیرید: ابتدا پشتیبان بگیرید، وابستگی‌ها و کد برنامه را بررسی کنید و اگر فقط می‌خواهید ستون را از خروجی SELECT حذف کنید، آن را از فهرست SELECT بردارید نه از جدول.'
    },
    {
        id: 'sql-keyword-drop-constraint',
        num: '102',
        title: 'DROP CONSTRAINT',
        group: 'SQL Keyword Reference',
        summary: 'DROP CONSTRAINT بخشی از ALTER TABLE است که یک محدودیت نام‌دار مثل CHECK، UNIQUE، FOREIGN KEY یا PRIMARY KEY را از جدول حذف می‌کند. برای استفاده از آن باید نام دقیق محدودیت را بدانید، چون سینتکس آن با نام کار می‌کند نه با تعریف شرط.',
        points: [
            'ساختار استاندارد در PostgreSQL، SQL Server و Oracle: ALTER TABLE table_name DROP CONSTRAINT constraint_name; پس از حذف، دیگر قاعدهٔ آن محدودیت اعمال نمی‌شود و داده‌های قبلی دست‌نخورده می‌مانند.',
            'نام محدودیت را از کاتالوگ سیستم پیدا کنید: در PostgreSQL از pg_constraint یا information_schema.table_constraints، در SQL Server از sys.objects/sys.foreign_keys/sys.check_constraints و در MySQL از information_schema.table_constraints.',
            'در MySQL حذف هر نوع محدودیت دستور جداگانه دارد: کلید خارجی با DROP FOREIGN KEY fk_name، CHECK با DROP CHECK chk_name (نسخه‌های 8.0.16+)، ایندکس یکتا با DROP INDEX index_name و کلید اصلی با DROP PRIMARY KEY.',
            'حذف کلید اصلی یا UNIQUE که کلید خارجی دیگری به آن ارجاع می‌دهد معمولاً تا حذف آن FOREIGN KEY ممکن نیست؛ حذف FOREIGN KEY کنترل یکپارچگی ارجاعی بین جدول‌ها را از بین می‌برد و باید آگاهانه انجام شود.',
            'در SQL Server محدودیت DEFAULT با DROP CONSTRAINT حذف می‌شود و باید نام آن را از sys.default_constraints پیدا کنید؛ در PostgreSQL می‌توان از DROP CONSTRAINT IF EXISTS استفاده کرد. پس از حذف، در صورت نیاز با ADD CONSTRAINT دوباره محدودیت را اضافه کنید.'
        ],
        table: {
            headers: ['پایگاه‌داده', 'حذف محدودیت', 'نکته'],
            rows: [
                ['PostgreSQL', 'ALTER TABLE t DROP CONSTRAINT name;', 'IF EXISTS پشتیبانی می‌شود'],
                ['SQL Server', 'ALTER TABLE dbo.t DROP CONSTRAINT name;', 'شامل DEFAULT و CHECK'],
                ['Oracle', 'ALTER TABLE t DROP CONSTRAINT name;', 'CASCADE برای حذف وابسته‌ها'],
                ['MySQL (FK)', 'ALTER TABLE t DROP FOREIGN KEY fk_name;', 'نام محدودیت کلید خارجی'],
                ['MySQL (CHECK)', 'ALTER TABLE t DROP CHECK chk_name;', 'MySQL 8.0.16+'],
                ['MySQL (PK)', 'ALTER TABLE t DROP PRIMARY KEY;', 'نام جداگانه نمی‌گیرد']
            ]
        },
        code: {
            caption: 'حذف محدودیت CHECK و FOREIGN KEY در PostgreSQL',
            lang: 'sql',
            source: `ALTER TABLE orders
ADD CONSTRAINT chk_orders_amount CHECK (amount > 0);

-- حذف محدودیت CHECK
ALTER TABLE orders
DROP CONSTRAINT chk_orders_amount;

ALTER TABLE orders
DROP CONSTRAINT IF EXISTS fk_orders_customer;`
        },
        extra: {
            caption: 'پیدا کردن نام محدودیت و حذف در SQL Server',
            lang: 'sql',
            source: `-- فهرست محدودیت‌های جدول سفارش‌ها
SELECT name, type_desc
FROM sys.objects
WHERE parent_object_id = OBJECT_ID('dbo.orders')
  AND type IN ('C', 'F', 'PK', 'UQ', 'D');

-- حذف کلید خارجی با نام واقعی
-- ALTER TABLE dbo.orders DROP CONSTRAINT fk_orders_customer;

-- حذف محدودیت DEFAULT
SELECT name
FROM sys.default_constraints
WHERE parent_object_id = OBJECT_ID('dbo.orders');
-- ALTER TABLE dbo.orders DROP CONSTRAINT DF__orders__status__12345;`
        },
        tip: 'پیش از حذف محدودیت مطمئن شوید داده‌های موجود همچنان معتبرند و کد برنامه به آن قاعده وابسته نیست؛ بعد از حذف، در صورت امکان محدودیت را با نام معنادار دوباره اضافه کنید و در اسکریپت Migration هم حذف و هم بازگردانی را مستند کنید.'
    },
    {
        id: 'sql-keyword-drop-database',
        num: '103',
        title: 'DROP DATABASE',
        group: 'SQL Keyword Reference',
        summary: 'DROP DATABASE یک دستور DDL بسیار خطرناک است که یک پایگاه‌داده را با همهٔ جدول‌ها، داده‌ها، نماها، رویه‌ها و تنظیماتش برای همیشه حذف می‌کند. این عملیات معمولاً برگشت‌ناپذیر است و فقط با بازیابی از پشتیبان می‌توان آن را جبران کرد.',
        points: [
            'ساختار: DROP DATABASE [IF EXISTS] database_name; در MySQL و PostgreSQL و SQL Server به همین شکل است (PostgreSQL نسخه‌های جدید WITH (FORCE) هم دارد که اتصال‌های فعال را قطع می‌کند).',
            'در PostgreSQL نمی‌توان به پایگاه‌داده‌ای که قصد حذفش را دارید متصل بود؛ باید به postgres یا پایگاه‌دادهٔ دیگری وصل شوید. در SQL Server اگر پایگاه‌داده در حال استفاده باشد دستور خطا می‌دهد و باید ابتدا اتصال‌ها بسته یا پایگاه‌داده offline/single_user شود.',
            'در MySQL حذف پایگاه‌داده فایل‌های دادهٔ آن (در InnoDB جداول و tablespaceها) را هم پاک می‌کند؛ در Oracle دستور DROP DATABASE بسیار پرخطر است و کل پایگاه‌داده/فایل‌های کنترلی را حذف می‌کند و در سناریوی معمول باید با ابزار DBCA/RMAN مدیریت شود.',
            'مجوزها: MySQL به مجوز DROP روی پایگاه‌داده، SQL Server به نقش dbcreator/sysadmin یا مالکیت، PostgreSQL به مالک یا SUPERUSER نیاز دارد. پایگاه‌داده‌های سیستمی مثل mysql، postgres، master، tempdb قابل حذف نیستند.',
            'پیش از اجرا: پشتیبان کامل بگیرید، نام سرور و پایگاه‌داده را دوبار بررسی کنید، مطمئن شوید اسکریپت‌های ساخت و Migration در جای دیگری نگهداری می‌شوند و در صورت امکان ابتدا پایگاه‌داده را در محیط آزمایشی حذف و بازیابی را تمرین کنید.'
        ],
        table: {
            headers: ['پایگاه‌داده', 'دستور', 'نکته'],
            rows: [
                ['MySQL', 'DROP DATABASE IF EXISTS shop;', 'فایل‌های داده هم پاک می‌شوند'],
                ['PostgreSQL', 'DROP DATABASE shop;', 'نباید به همان DB متصل باشید'],
                ['SQL Server', 'DROP DATABASE shop;', 'اتصال‌های فعال مانع می‌شوند'],
                ['Oracle', 'DROP DATABASE', 'بسیار پرخطر و نیازمند احتیاط ویژه'],
                ['SQLite', 'حذف فایل پایگاه‌داده', 'دستور SQL برای DROP DATABASE ندارد']
            ]
        },
        code: {
            caption: 'بررسی و حذف پایگاه‌داده در MySQL',
            lang: 'sql',
            source: `-- قبل از حذف، وجود و اندازهٔ تقریبی را ببینید
SHOW DATABASES LIKE 'shop%';

-- فقط پس از تهیهٔ پشتیبان کامل و تأیید نام
DROP DATABASE IF EXISTS shop_test;

SHOW DATABASES LIKE 'shop%';`
        },
        extra: {
            caption: 'حذف پایگاه‌داده در SQL Server و PostgreSQL',
            lang: 'sql',
            source: `-- SQL Server: بررسی اتصال‌ها و وضعیت
SELECT name, state_desc
FROM sys.databases
WHERE name = 'shop_test';

-- در صورت نیاز، پایگاه‌داده را single_user کنید (با احتیاط)
-- ALTER DATABASE shop_test SET SINGLE_USER WITH ROLLBACK IMMEDIATE;
DROP DATABASE IF EXISTS shop_test;

-- PostgreSQL: از اتصال به postgres اجرا کنید
-- DROP DATABASE IF EXISTS shop_test;
-- PostgreSQL 13+: قطع اتصال‌های فعال
-- DROP DATABASE IF EXISTS shop_test WITH (FORCE);`
        },
        tip: 'برای حذف یک پایگاه‌دادهٔ آزمایشی، نام آن را در متغیر/اسکریپت مشخص کنید و از اجرای دستور با نام دستی و کپی‌شده روی سرور تولید بپرهیزید؛ IF EXISTS خطای نبودن را مدیریت می‌کند اما جلوی حذف اشتباهی پایگاه‌دادهٔ موجود را نمی‌گیرد.'
    },
    {
        id: 'sql-keyword-drop-default',
        num: '104',
        title: 'DROP DEFAULT',
        group: 'SQL Keyword Reference',
        summary: 'DROP DEFAULT اصطلاح عمومی برای حذف مقدار پیش‌فرض یک ستون است و دستور استاندارد یکسانی در همهٔ موتورها ندارد. بعد از حذف DEFAULT، اگر ستون در INSERT ذکر نشود و NOT NULL نباشد مقدار NULL می‌گیرد و اگر NOT NULL باشد درج بدون مقدار خطا می‌دهد.',
        points: [
            'در PostgreSQL: ALTER TABLE orders ALTER COLUMN status DROP DEFAULT; ساده‌ترین و صریح‌ترین شکل است و می‌توان SET DEFAULT را هم برای تعریف دوباره به کار برد.',
            'در MySQL: ALTER TABLE orders ALTER COLUMN status DROP DEFAULT; (در نسخه‌های جدید 8.0.13+ شکل ALTER COLUMN ... SET/DROP DEFAULT رایج است).',
            'در SQL Server، DEFAULT یک محدودیت نام‌دار است؛ برای حذف آن نام محدودیت را از sys.default_constraints یا sys.columns/default_object_id پیدا کنید و سپس ALTER TABLE dbo.orders DROP CONSTRAINT DF_name; اجرا کنید.',
            'در SQLite نمی‌توان DEFAULT را با ALTER TABLE تغییر داد یا حذف کرد؛ باید جدول جدید با تعریف ستون موردنظر بسازید، داده‌ها را کپی کنید، جدول قدیمی را حذف و جدول جدید را تغییر نام دهید (با رعایت کلیدهای خارجی و تراکنش).',
            'حذف DEFAULT مقدارهای موجود در ردیف‌های قبلی را تغییر نمی‌دهد و فقط روی درج‌های بعدی اثر دارد؛ اگر ستون NOT NULL است، برنامه باید همیشه مقدار را در INSERT بفرستد یا DEFAULT جدید تعریف کنید، وگرنه درج‌ها شکست می‌خورند.'
        ],
        table: {
            headers: ['پایگاه‌داده', 'حذف DEFAULT', 'نکته'],
            rows: [
                ['PostgreSQL', 'ALTER COLUMN c DROP DEFAULT', 'SET DEFAULT هم دارد'],
                ['MySQL 8.0+', 'ALTER COLUMN c DROP DEFAULT', 'در نسخه‌های قدیمی‌تر ممکن است متفاوت باشد'],
                ['SQL Server', 'DROP CONSTRAINT DF_name', 'نام را از sys.default_constraints بگیرید'],
                ['Oracle', 'MODIFY c DEFAULT NULL', 'DEFAULT روی مقدار NULL اثر ندارد'],
                ['SQLite', 'بازسازی جدول', 'ALTER TABLE DROP DEFAULT ندارد']
            ]
        },
        code: {
            caption: 'حذف و تنظیم مجدد DEFAULT در PostgreSQL و MySQL',
            lang: 'sql',
            source: `-- PostgreSQL
ALTER TABLE orders
ALTER COLUMN status DROP DEFAULT;

-- ستون NOT NULL است؛ حالا INSERT باید مقدار status را بفرستد
INSERT INTO orders (id, customer_id, amount, status)
VALUES (1, 1, 2500000, 'pending');

-- تنظیم دوبارهٔ DEFAULT
ALTER TABLE orders
ALTER COLUMN status SET DEFAULT 'pending';

-- MySQL
ALTER TABLE orders ALTER COLUMN status DROP DEFAULT;
ALTER TABLE orders ALTER COLUMN status SET DEFAULT 'pending';`
        },
        extra: {
            caption: 'حذف محدودیت DEFAULT در SQL Server',
            lang: 'sql',
            source: `-- نام محدودیت DEFAULT روی ستون status را پیدا کنید
SELECT dc.name AS default_name,
       c.name AS column_name
FROM sys.default_constraints AS dc
JOIN sys.columns AS c
  ON c.object_id = dc.parent_object_id
 AND c.column_id = dc.parent_column_id
WHERE dc.parent_object_id = OBJECT_ID('dbo.orders');

-- نام به‌دست‌آمده را جایگزین کنید
ALTER TABLE dbo.orders
DROP CONSTRAINT DF__orders__status__1A2B3C4D;`
        },
        tip: 'قبل از حذف DEFAULT بررسی کنید که منطق برنامه یا اسکریپت‌های درج به آن وابسته نباشند؛ اگر ستون NOT NULL است، در همان Migration مقدار جدید را در کد/INSERTها یا DEFAULT جایگزین مشخص کنید تا درج‌ها بعد از تغییر ناموفق نشوند.'
    },
    {
        id: 'sql-keyword-drop-index',
        num: '105',
        title: 'DROP INDEX',
        group: 'SQL Keyword Reference',
        summary: 'DROP INDEX ایندکس را از جدول یا اسکیما حذف می‌کند و ساختار کمکی جست‌وجو را از بین می‌برد. خود داده‌های جدول دست‌نخورده می‌مانند، اما پرس‌وجوهایی که به آن ایندکس تکیه داشتند ممکن است کندتر شوند.',
        points: [
            'سینتکس بین موتورها متفاوت است: PostgreSQL و Oracle و SQLite: DROP INDEX idx_name; در MySQL: DROP INDEX idx_name ON table_name; و در SQL Server: DROP INDEX idx_name ON schema.table_name;.',
            'در PostgreSQL و SQLite می‌توان IF EXISTS نوشت تا خطای نبودن ایندکس رخ ندهد؛ در PostgreSQL نسخه‌های جدید DROP INDEX CONCURRENTLY بدون قفل نوشتن روی جدول کار می‌کند اما نمی‌تواند داخل تراکنش اجرا شود.',
            'اگر ایندکس پشت یک محدودیت UNIQUE یا PRIMARY KEY ساخته شده باشد، معمولاً نمی‌توان آن را مستقیم با DROP INDEX حذف کرد؛ در PostgreSQL خطای وابستگی می‌دهد و باید DROP CONSTRAINT یا ALTER TABLE انجام شود. در SQL Server حذف ایندکس یکتا/کلید اصلی پشت محدودیت هم محدودیت دارد.',
            'حذف ایندکس روی جدول بزرگ ممکن است قفل و زمان‌بر باشد؛ در SQL Server گزینهٔ ONLINE = ON و در MySQL 8+ الگوریتم‌های Online DDL در صورت پشتیبانی قابل استفاده است.',
            'پیش از حذف، با Execution Plan یا EXPLAIN بررسی کنید پرس‌وجوهای مهم از این ایندکس استفاده نمی‌کنند یا ایندکس دیگری جایگزین دارد؛ تعریف ایندکس را برای بازسازی در Migration/مستندات نگه دارید.'
        ],
        table: {
            headers: ['پایگاه‌داده', 'سینتکس حذف', 'نکته'],
            rows: [
                ['PostgreSQL', 'DROP INDEX IF EXISTS idx_name;', 'CONCURRENTLY ممکن است'],
                ['MySQL', 'DROP INDEX idx_name ON orders;', 'یا ALTER TABLE orders DROP INDEX idx_name'],
                ['SQL Server', 'DROP INDEX idx_name ON dbo.orders;', 'ONLINE = ON برای جدول بزرگ'],
                ['SQLite', 'DROP INDEX IF EXISTS idx_name;', 'نام ایندکس در سطح پایگاه‌داده یکتاست'],
                ['Oracle', 'DROP INDEX idx_name;', 'ایندکس محدودیت را باید با ALTER TABLE حذف کرد']
            ]
        },
        code: {
            caption: 'حذف ایندکس در MySQL و PostgreSQL',
            lang: 'sql',
            source: `-- MySQL
DROP INDEX idx_orders_customer_date ON orders;

-- PostgreSQL
DROP INDEX IF EXISTS idx_orders_customer_date;

-- بررسی ایندکس‌های باقی‌مانده
-- MySQL: SHOW INDEX FROM orders;
-- PostgreSQL:
SELECT indexname, indexdef
FROM pg_indexes
WHERE tablename = 'orders';`
        },
        extra: {
            caption: 'حذف ایندکس در SQL Server و ساخت مجدد',
            lang: 'sql',
            source: `-- SQL Server: حذف ایندکس با ذکر جدول و اسکیما
DROP INDEX idx_orders_customer_date
ON dbo.orders;

-- اگر ایندکس برای بازسازی لازم شد:
CREATE INDEX idx_orders_customer_date
ON dbo.orders (customer_id, order_date DESC);`
        },
        tip: 'ایندکس را فقط پس از بررسی مصرف واقعی حذف کنید؛ ایندکس‌های بی‌استفاده فضای دیسک و هزینهٔ نوشتن دارند، اما حذف ایندکس پرکاربرد می‌تواند چند پرس‌وجوی حیاتی را به‌طور ناگهانی کند کند. تغییر را در محیط آزمایشی با حجم دادهٔ واقعی بسنجید.'
    },
    {
        id: 'sql-keyword-drop-table',
        num: '106',
        title: 'DROP TABLE',
        group: 'SQL Keyword Reference',
        summary: 'DROP TABLE جدول را با تمام ردیف‌ها، ایندکس‌ها، تریگرها، محدودیت‌ها و مجوزهایش برای همیشه از پایگاه‌داده حذف می‌کند. برخلاف DELETE و TRUNCATE که فقط داده‌ها را حذف می‌کنند، DROP TABLE خود ساختار جدول را هم از بین می‌برد.',
        points: [
            'ساختار پایه: DROP TABLE [IF EXISTS] [schema.]table_name; در PostgreSQL و Oracle می‌توان CASCADE یا RESTRICT نوشت: RESTRICT در صورت وجود وابستگی خطا می‌دهد و CASCADE اشیای وابسته را هم حذف می‌کند.',
            'کلیدهای خارجی: اگر جدول دیگری با FOREIGN KEY به این جدول ارجاع دهد، MySQL و SQL Server معمولاً حذف جدول والد را رد می‌کنند تا ابتدا کلید خارجی حذف شود؛ در PostgreSQL می‌توان از CASCADE استفاده کرد اما همهٔ کلیدهای خارجی وابسته را حذف می‌کند. در Oracle گزینهٔ CASCADE CONSTRAINTS وجود دارد.',
            'در SQL Server می‌توان با DROP TABLE IF EXISTS از خطای نبودن جدول جلوگیری کرد؛ در MySQL، PostgreSQL و SQLite نیز همین گزینه پشتیبانی می‌شود. در MySQL برای جدول موقت می‌توان DROP TEMPORARY TABLE table_name; نوشت.',
            'در PostgreSQL و SQL Server می‌توان DROP TABLE را داخل تراکنش برگرداند، اما در MySQL/Oracle معمولاً DDL خودکار تثبیت می‌شود و بازگشت ندارد. حذف جدول بزرگ ممکن است قفل و I/O زیاد ایجاد کند و فایل‌های داده بلافاصله در سیستم‌عامل آزاد نشوند.',
            'پیش از اجرا: پشتیبان بگیرید، جدول‌های وابسته و نماها را بررسی کنید، نام اسکیما را کامل بنویسید و مطمئن شوید جدول تولیدی یا سیستمی را هدف نگرفته‌اید. برای پاک‌کردن فقط داده‌ها در صورت امکان از TRUNCATE یا DELETE استفاده کنید.'
        ],
        table: {
            headers: ['دستور', 'ساختار', 'داده‌ها'],
            rows: [
                ['DROP TABLE orders;', 'ساختار و داده حذف می‌شود', 'بازگشت‌ناپذیر'],
                ['DROP TABLE IF EXISTS orders;', 'اگر جدول نباشد خطا نمی‌دهد', 'برای اسکریپت‌های تکرارشدنی'],
                ['DROP TABLE orders CASCADE;', 'حذف جدول و وابستگی‌ها (PG/Oracle)', 'بسیار خطرناک'],
                ['DROP TEMPORARY TABLE tmp;', 'حذف جدول موقت (MySQL/PG)', 'SQL Server: DROP TABLE #tmp']
            ]
        },
        code: {
            caption: 'حذف ایمن جدول موقت و بررسی وابستگی‌ها',
            lang: 'sql',
            source: `-- بررسی وجود جدول در PostgreSQL
SELECT to_regclass('public.temp_customer_ids') AS table_name;

DROP TABLE IF EXISTS temp_customer_ids;

-- MySQL: بررسی و حذف جدول موقت
-- SHOW TABLES LIKE 'temp_customer_ids';
-- DROP TEMPORARY TABLE IF EXISTS temp_customer_ids;`
        },
        extra: {
            caption: 'حذف جدول با بررسی محدودیت‌های خارجی در MySQL و SQL Server',
            lang: 'sql',
            source: `-- MySQL: قبل از حذف، جدول‌های ارجاع‌دهنده را پیدا کنید
SELECT table_name, constraint_name
FROM information_schema.key_column_usage
WHERE referenced_table_name = 'customers'
  AND table_schema = DATABASE();

-- پس از حذف کلید خارجی وابسته:
DROP TABLE IF EXISTS customers;

-- SQL Server: حذف کلید خارجی وابسته و سپس جدول
-- ALTER TABLE dbo.orders DROP CONSTRAINT fk_orders_customer;
-- DROP TABLE IF EXISTS dbo.customers;`
        },
        tip: 'DROP TABLE را برای حذف کامل و نهایی جدول به کار ببرید، نه به‌عنوان روش تمیزکاری روزمره؛ اگر هدف پاک‌کردن داده است، DELETE یا TRUNCATE امن‌ترند. همیشه فهرست اشیای وابسته و پشتیبان قابل بازیابی را قبل از اجرا آماده کنید.'
    },
    {
        id: 'sql-keyword-drop-view',
        num: '107',
        title: 'DROP VIEW',
        group: 'SQL Keyword Reference',
        summary: 'DROP VIEW یک دستور DDL برای حذف تعریف یک نمای موجود است. این دستور فقط خود نما را حذف می‌کند و به جدول‌های پایه و داده‌های آن‌ها کاری ندارد؛ اما هر پرس‌وجو یا شیء وابسته‌ای که از آن نما استفاده می‌کرد ممکن است از کار بیفتد.',
        points: [
            'ساختار: DROP VIEW [IF EXISTS] [schema.]view_name; در PostgreSQL و Oracle می‌توان CASCADE یا RESTRICT اضافه کرد؛ RESTRICT در صورت وجود وابستگی خطا می‌دهد و CASCADE نماهای وابسته را هم حذف می‌کند.',
            'در MySQL و SQL Server معمولاً نمی‌توان CASCADE نوشت؛ در SQL Server اگر نمای دیگری به این نما وابسته باشد باید ترتیب حذف را از وابسته‌ترین به پایه‌ترین رعایت کنید. در MySQL و SQLite گزینهٔ IF EXISTS پشتیبانی می‌شود.',
            'برای نمای مادی‌شده در PostgreSQL و Oracle از DROP MATERIALIZED VIEW استفاده می‌شود، نه DROP VIEW؛ در SQL Server نمای ایندکس‌شده (Indexed View) با DROP VIEW حذف می‌شود اما قبل از حذف باید محدودیت‌های وابسته و ایندکس‌های روی آن را در نظر بگیرید.',
            'مجوزهای اعطاشده روی نما با حذف آن از بین می‌روند؛ اگر بعداً نما را دوباره بسازید باید GRANTها را دوباره اعمال کنید. پیش از حذف، تعریف نما را با pg_get_viewdef (PostgreSQL)، SHOW CREATE VIEW (MySQL)، sys.sql_modules (SQL Server) یا ALL_VIEWS (Oracle) ذخیره کنید.',
            'حذف نما در PostgreSQL و SQL Server قابل بازگشت در تراکنش است، اما در MySQL/Oracle معمولاً DDL خودکار تثبیت می‌شود؛ برای جایگزینی امن‌تر در موتورهای پشتیبان از CREATE OR REPLACE VIEW یا CREATE OR ALTER VIEW استفاده کنید.'
        ],
        table: {
            headers: ['پایگاه‌داده', 'دستور / نکته', 'نکته'],
            rows: [
                ['PostgreSQL', 'DROP VIEW IF EXISTS v CASCADE;', 'CASCADE نماهای وابسته را حذف می‌کند'],
                ['MySQL', 'DROP VIEW IF EXISTS v;', 'CASCADE ندارد'],
                ['SQL Server', 'DROP VIEW IF EXISTS dbo.v;', 'وابستگی‌ها را دستی حذف کنید'],
                ['Oracle', 'DROP VIEW v;', 'CASCADE CONSTRAINTS برای وابستگی‌ها'],
                ['SQLite', 'DROP VIEW IF EXISTS v;', 'پشتیبانی کامل']
            ]
        },
        code: {
            caption: 'ذخیرهٔ تعریف نما و حذف آن در PostgreSQL',
            lang: 'sql',
            source: `-- ذخیرهٔ تعریف نما قبل از حذف
SELECT pg_get_viewdef('active_customers'::regclass, true);

DROP VIEW IF EXISTS active_customers;

-- ساخت دوبارهٔ نما در صورت نیاز
CREATE VIEW active_customers AS
SELECT id, name, city
FROM customers
WHERE age >= 18;`
        },
        extra: {
            caption: 'حذف نما در SQL Server و MySQL',
            lang: 'sql',
            source: `-- SQL Server: دیدن تعریف و حذف نما
SELECT OBJECT_DEFINITION(OBJECT_ID('dbo.active_customers')) AS view_definition;

DROP VIEW IF EXISTS dbo.active_customers;

-- MySQL: دیدن تعریف و حذف نما
-- SHOW CREATE VIEW active_customers;
DROP VIEW IF EXISTS active_customers;`
        },
        tip: 'اگر فقط می‌خواهید تعریف نما را به‌روز کنید، به‌جای DROP VIEW از CREATE OR REPLACE VIEW / CREATE OR ALTER VIEW استفاده کنید تا مجوزها و وابستگی‌ها کمتر آسیب ببینند؛ قبل از حذف قطعی هم تعریف نما را در مستندات یا Migration ذخیره کنید.'
    },
    {
        id: 'sql-keyword-exec',
        num: '108',
        title: 'EXEC',
        group: 'SQL Keyword Reference',
        summary: 'EXEC یا EXECUTE کلمه‌ای برای اجرای یک شیء یا دستور است. در SQL Server با EXEC می‌توان رویهٔ ذخیره‌شده را فراخوانی کرد یا یک رشتهٔ SQL پویا را اجرا کرد؛ در Oracle دستور EXEC در محیط SQL*Plus برای اجرای بلوک‌های PL/SQL و رویه‌ها به کار می‌رود. در MySQL و PostgreSQL فراخوانی رویه معمولاً با CALL انجام می‌شود.',
        points: [
            'در SQL Server: EXEC dbo.get_customer_orders @CustomerId = 1; و اگر پارامتر خروجی باشد: EXEC dbo.proc @CustomerId = 1, @Total = @sum OUTPUT; مقدار بازگشتی رویه را می‌توان با DECLARE @rc INT; EXEC @rc = dbo.proc ... گرفت.',
            'در SQL Server دستور EXEC(\'SELECT * FROM orders\') یک رشتهٔ SQL را به‌صورت پویا اجرا می‌کند؛ هرگز ورودی کاربر را با + به این رشته نچسبانید چون خطر SQL Injection دارد. برای SQL پویا پارامتری از sp_executesql با پارامترهای typed استفاده کنید.',
            'در Oracle دستور EXEC proc_name(1); در واقع کوتاه‌نویسی SQL*Plus برای BEGIN proc_name(1); END; است؛ در MySQL از CALL proc_name(1); و در PostgreSQL از CALL proc_name(1); استفاده می‌شود.',
            'اجرای رویه به مجوز EXECUTE روی آن نیاز دارد؛ اگر رویه در اسکیما/database دیگری است از نام کامل (schema.proc) استفاده کنید. خطاها و تراکنش‌های داخل رویه را با TRY/CATCH در SQL Server یا EXCEPTION در PL/SQL مدیریت کنید.',
            'EXEC را با EXECUTE AS در SQL Server اشتباه نگیرید؛ EXECUTE AS برای تغییر زمینهٔ امنیتی اجراست و کاربرد امنیتی جداگانه‌ای دارد و باید با احتیاط و حداقل مجوز تنظیم شود.'
        ],
        table: {
            headers: ['پایگاه‌داده', 'فراخوانی رویه', 'اجرای SQL پویا'],
            rows: [
                ['SQL Server', 'EXEC dbo.proc @id = 1;', 'EXEC(\'...\') یا sp_executesql'],
                ['Oracle', 'EXEC proc(1); (SQL*Plus)', 'EXECUTE IMMEDIATE در PL/SQL'],
                ['MySQL', 'CALL proc(1);', 'PREPARE/EXECUTE برای SQL پویا'],
                ['PostgreSQL', 'CALL proc(1);', 'EXECUTE در PL/pgSQL']
            ]
        },
        code: {
            caption: 'فراخوانی رویه با پارامتر در SQL Server',
            lang: 'sql',
            source: `CREATE OR ALTER PROCEDURE dbo.get_customer_orders
    @CustomerId INT
AS
BEGIN
    SET NOCOUNT ON;
    SELECT id, amount, status, order_date
    FROM dbo.orders
    WHERE customer_id = @CustomerId
    ORDER BY order_date DESC;
END;

EXEC dbo.get_customer_orders @CustomerId = 1;`
        },
        extra: {
            caption: 'SQL پویا با پارامتر امن و فراخوانی در MySQL',
            lang: 'sql',
            source: `-- SQL Server: پارامتری کردن SQL پویا
DECLARE @sql NVARCHAR(MAX) =
    N'SELECT id, name, city FROM dbo.customers WHERE city = @city';

EXEC sp_executesql
    @sql,
    N'@city NVARCHAR(50)',
    @city = N'Tehran';

-- MySQL
DELIMITER $$
CREATE PROCEDURE get_orders_by_status(IN p_status VARCHAR(20))
BEGIN
    SELECT id, amount, status
    FROM orders
    WHERE status = p_status;
END$$
DELIMITER ;

CALL get_orders_by_status('paid');`
        },
        tip: 'تا حد امکان SQL پویا را حذف کنید و اگر لازم شد از پارامترهای امن و sp_executesql/EXECUTE USING استفاده کنید؛ رشته‌سازی دستی یا چسباندن نام جدول/ستون از ورودی کاربر حتی با EXEC هم خطرناک است.'
    },
    {
        id: 'sql-keyword-exists',
        num: '109',
        title: 'EXISTS',
        group: 'SQL Keyword Reference',
        summary: 'EXISTS یک عملگر منطقی برای بررسی وجود حداقل یک ردیف در نتیجهٔ یک زیرپرس‌وجوی همبسته است. خروجی EXISTS فقط TRUE یا FALSE است (هرگز NULL نمی‌دهد) و برای پیدا کردن ردیف‌هایی که در جدول دیگر رابطه‌ای دارند یا ندارند کاربرد دارد.',
        points: [
            'ساختار: WHERE EXISTS (SELECT 1 FROM orders AS o WHERE o.customer_id = c.id); ستون‌های SELECT در EXISTS اهمیتی ندارند و فقط وجود ردیف بررسی می‌شود؛ نوشتن SELECT 1 یا SELECT * رایج است.',
            'زیرپرس‌وجو معمولاً همبسته است و به ردیف بیرونی ارجاع می‌دهد؛ به محض پیدا شدن اولین ردیف منطبق، ارزیابی متوقف می‌شود (Semi-Join) و این ویژگی آن را برای بررسی وجود مناسب می‌کند.',
            'NOT EXISTS برای پیدا کردن ردیف‌های بدون تطبیق (Anti-Join) استفاده می‌شود و برخلاف NOT IN در برابر NULL ایمن است؛ اگر زیرپرس‌وجو NULL برگرداند NOT IN ممکن است هیچ ردیفی برنگرداند، اما NOT EXISTS رفتار درستی دارد.',
            'EXISTS ردیف‌های تکراری ایجاد نمی‌کند، در حالی که JOIN مستقیم اگر در جدول دیگر چند تطبیق باشد می‌تواند ردیف‌های بیرونی را تکرار کند؛ در صورت استفاده از JOIN برای همین هدف باید DISTINCT یا GROUP BY اضافه کنید.',
            'بهینه‌سازها می‌توانند EXISTS را به JOIN یا Semi-Join تبدیل کنند؛ وجود ایندکس روی ستون همبستگی (مثل orders(customer_id)) برای کارایی بسیار مهم است. برای مقایسه با IN، اگر زیرپرس‌وجوی غیرهمبسته و کوچک دارید IN خواناتر است و اگر NULL یا زیرپرس‌وجوی بزرگ مطرح است EXISTS/NOT EXISTS ارجح است.'
        ],
        table: {
            headers: ['عبارت', 'معنی', 'نکته'],
            rows: [
                ['EXISTS (SELECT 1 ...)', 'حداقل یک ردیف وجود دارد', 'خروجی هرگز NULL نیست'],
                ['NOT EXISTS (SELECT 1 ...)', 'هیچ ردیفی وجود ندارد', 'جای امن NOT IN'],
                ['EXISTS در SELECT', 'می‌تواند ستون محاسباتی بسازد', 'CASE WHEN EXISTS (...) THEN 1 ELSE 0 END'],
                ['EXISTS + JOIN', 'بهینه‌ساز ممکن است Semi-Join بسازد', 'ایندکس روی ستون همبستگی']
            ]
        },
        code: {
            caption: 'مشتریانی که حداقل یک سفارش پرداخت‌شده دارند',
            lang: 'sql',
            source: `SELECT c.id, c.name, c.city
FROM customers AS c
WHERE EXISTS (
    SELECT 1
    FROM orders AS o
    WHERE o.customer_id = c.id
      AND o.status = 'paid'
)
ORDER BY c.name;`
        },
        extra: {
            caption: 'مشتریان بدون سفارش و تفاوت با NOT IN',
            lang: 'sql',
            source: `-- درست و ایمن در برابر NULL
SELECT c.id, c.name
FROM customers AS c
WHERE NOT EXISTS (
    SELECT 1 FROM orders AS o
    WHERE o.customer_id = c.id
);

-- خطر NOT IN: اگر در orders ستون customer_id مقدار NULL داشته باشد،
-- این پرس‌وجو ممکن است هیچ ردیفی برنگرداند:
-- SELECT c.id, c.name FROM customers AS c
-- WHERE c.id NOT IN (SELECT customer_id FROM orders);`
        },
        tip: 'برای «وجود رابطه» از EXISTS و برای «نبود رابطه» از NOT EXISTS استفاده کنید؛ در زیرپرس‌وجوی همبسته، ایندکس روی ترکیب ستون همبستگی و شرط‌های داخلی (مثل (customer_id, status)) را بررسی کنید و رفتار NULL را با دادهٔ آزمایشی بسنجید.'
    },
    {
        id: 'sql-keyword-foreign-key',
        num: '110',
        title: 'FOREIGN KEY',
        group: 'SQL Keyword Reference',
        summary: 'FOREIGN KEY (کلید خارجی) یک محدودیت یکپارچگی ارجاعی است که ستون یا ستون‌هایی از جدول فرزند را به کلید اصلی یا ستون یکتای جدول والد مرتبط می‌کند. مقدارهای غیرNULL در جدول فرزند باید در جدول والد وجود داشته باشند و در غیر این صورت درج یا ویرایش رد می‌شود.',
        points: [
            'ساختار سطح ستون: customer_id INT REFERENCES customers (id)؛ ساختار سطح جدول برای چند ستون یا نام‌گذاری: CONSTRAINT fk_orders_customer FOREIGN KEY (customer_id) REFERENCES customers (id).',
            'ستون‌های کلید خارجی می‌توانند NULL باشند (مگر NOT NULL تعریف شده باشد)؛ مقدار NULL به معنی «ارتباط نامشخص» است و بررسی ارجاع برای آن انجام نمی‌شود. نوع داده و Collation ستون‌های دو طرف باید سازگار باشد و ستون والد باید PRIMARY KEY یا UNIQUE باشد.',
            'رفتار حذف/ویرایش والد با ON DELETE و ON UPDATE کنترل می‌شود: NO ACTION/RESTRICT (پیش‌فرض، جلوگیری از عملیات)، CASCADE (حذف/ویرایش ردیف‌های فرزند)، SET NULL (قراردادن NULL در فرزند، ستون باید nullable باشد) و SET DEFAULT (قراردادن مقدار پیش‌فرض معتبر).',
            'برخلاف PRIMARY KEY، موتورها معمولاً برای ستون FOREIGN KEY به‌طور خودکار ایندکس نمی‌سازند (PostgreSQL و SQL Server نمی‌سازند؛ MySQL InnoDB ایندکس لازم را خودکار می‌سازد). برای حذف والد، اتصال و بررسی یکپارچگی، ایندکس روی ستون کلید خارجی توصیه می‌شود.',
            'حذف محدودیت با DROP FOREIGN KEY (MySQL) یا ALTER TABLE ... DROP CONSTRAINT (PostgreSQL/SQL Server/Oracle) انجام می‌شود. غیرفعال‌کردن موقت بررسی FOREIGN KEY (مثل FOREIGN_KEY_CHECKS=0 در MySQL) فقط برای بارگذاری کنترل‌شده و با اعتبارسنجی مجدد داده‌ها مجاز است، نه برای دور زدن همیشگی قواعد.'
        ],
        table: {
            headers: ['گزینه', 'اثر روی حذف والد', 'نکته'],
            rows: [
                ['NO ACTION / RESTRICT', 'اگر فرزند داشته باشد حذف رد می‌شود', 'پیش‌فرض ایمن'],
                ['CASCADE', 'فرزندها هم حذف می‌شوند', 'خطر حذف زنجیره‌ای'],
                ['SET NULL', 'ستون فرزند NULL می‌شود', 'ستون باید NULLپذیر باشد'],
                ['SET DEFAULT', 'مقدار پیش‌فرض فرزند قرار می‌گیرد', 'مقدار پیش‌فرض باید در والد باشد']
            ]
        },
        code: {
            caption: 'تعریف کلید خارجی نام‌دار بین سفارش و مشتری',
            lang: 'sql',
            source: `CREATE TABLE orders (
    id INT PRIMARY KEY,
    customer_id INT NOT NULL,
    amount DECIMAL(12, 2) NOT NULL,
    order_date DATE NOT NULL,
    CONSTRAINT fk_orders_customer
        FOREIGN KEY (customer_id)
        REFERENCES customers (id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE
);

-- ایندکس روی ستون کلید خارجی برای کارایی
CREATE INDEX idx_orders_customer ON orders (customer_id);`
        },
        extra: {
            caption: 'محدودیت ترکیبی و رفتار SET NULL',
            lang: 'sql',
            source: `CREATE TABLE order_items (
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL CHECK (quantity > 0),
    PRIMARY KEY (order_id, product_id),
    CONSTRAINT fk_items_order
        FOREIGN KEY (order_id) REFERENCES orders (id)
        ON DELETE CASCADE,
    CONSTRAINT fk_items_product
        FOREIGN KEY (product_id) REFERENCES products (id)
        ON DELETE RESTRICT
);

-- حذف کلید خارجی در PostgreSQL
ALTER TABLE order_items
DROP CONSTRAINT fk_items_order;`
        },
        tip: 'برای هر کلید خارجی نام معنادار و ایندکس بسازید و رفتار ON DELETE را آگاهانه انتخاب کنید؛ CASCADE راحت است اما می‌تواند حذف یک ردیف را به پاک‌شدن داده‌های زیاد تبدیل کند. پیش از اعمال کلید خارجی روی داده‌های موجود، ردیف‌های یتیم را پیدا و اصلاح کنید.'
    },
    {
        id: 'sql-keyword-from',
        num: '111',
        title: 'FROM',
        group: 'SQL Keyword Reference',
        summary: 'FROM بندی است که جدول‌ها، نماها یا زیرپرس‌وجوهای منبع داده را در SELECT مشخص می‌کند. این بند از نظر ترتیب منطقی اجرا، پیش از WHERE و GROUP BY ارزیابی می‌شود و مبنای اتصال‌ها و انتخاب ایندکس‌هاست.',
        points: [
            'ساختار: SELECT ... FROM table_name [AS alias] [JOIN ...]؛ برای اتصال دو جدول از FROM customers AS c JOIN orders AS o ON o.customer_id = c.id استفاده کنید و نام مستعار کوتاه، نوشتن شرط‌ها را خواناتر می‌کند.',
            'نوشتن چند جدول با کاما (FROM customers, orders) یک اتصال ضربدری (Cross Join) می‌سازد و فیلتر ارتباطی باید در WHERE بیاید؛ این سبک قدیمی و مستعد فراموش‌شدن شرط است، پس JOIN صریح را ترجیح دهید.',
            'در FROM می‌توان از زیرپرس‌وجو (Derived Table)، تابع جدولی، CTE یا VALUES استفاده کرد: FROM (SELECT ... ) AS t؛ در MySQL، PostgreSQL و SQL Server نام مستعار برای جدول مشتق‌شده الزامی است.',
            'FROM در دستورهای دیگر هم به کار می‌رود: PostgreSQL در UPDATE ... FROM و DELETE ... USING؛ SQL Server در DELETE o FROM orders AS o JOIN ...؛ MySQL در DELETE t FROM ... یا UPDATE ... JOIN ...؛ سینتکس را با موتور هدف تطبیق دهید.',
            'ترتیب JOINها و نام اسکیما روی انتخاب ایندکس و Execution Plan اثر دارد؛ همیشه ستون‌های اتصال را با ایندکس مناسب پوشش دهید و از SELECT * در JOINهای بزرگ پرهیز کنید تا داده‌های غیرضروری منتقل نشوند.'
        ],
        table: {
            headers: ['بند / سازه', 'نمونه', 'نکته'],
            rows: [
                ['جدول ساده', 'FROM customers', 'نام اسکیما را می‌توان کامل نوشت'],
                ['نام مستعار', 'FROM customers AS c', 'AS در Oracle برای جدول مجاز نیست'],
                ['JOIN صریح', 'FROM orders o JOIN customers c ON c.id = o.customer_id', 'روش توصیه‌شده'],
                ['جدول مشتق‌شده', 'FROM (SELECT ... ) AS t', 'نام مستعار در اکثر موتورها الزامی است'],
                ['چند جدول با کاما', 'FROM customers, orders', 'Cross Join؛ کمتر خوانا و پرخطر']
            ]
        },
        code: {
            caption: 'پرس‌وجوی JOIN با نام مستعار در FROM',
            lang: 'sql',
            source: `SELECT c.name AS customer_name,
       COUNT(o.id) AS order_count,
       COALESCE(SUM(o.amount), 0) AS total_amount
FROM customers AS c
LEFT JOIN orders AS o
    ON o.customer_id = c.id
   AND o.status = 'paid'
WHERE c.city = 'Tehran'
GROUP BY c.id, c.name
ORDER BY total_amount DESC;`
        },
        extra: {
            caption: 'جدول مشتق‌شده در FROM و DELETE چندجدولی',
            lang: 'sql',
            source: `-- جمع سفارش هر مشتری به‌عنوان یک جدول مشتق‌شده
SELECT c.name, stats.order_count
FROM customers AS c
JOIN (
    SELECT customer_id, COUNT(*) AS order_count
    FROM orders
    WHERE status = 'paid'
    GROUP BY customer_id
) AS stats ON stats.customer_id = c.id
ORDER BY stats.order_count DESC;

-- MySQL: حذف با JOIN در FROM
-- DELETE o FROM orders AS o
-- JOIN customers AS c ON c.id = o.customer_id
-- WHERE c.city = 'Shiraz' AND o.status = 'cancelled';`
        },
        tip: 'در پرس‌وجوهای چندجدولی همیشه JOIN صریح و نام مستعار معنادار بنویسید؛ قبل از اجرا ستون‌های اتصال و ایندکس‌هایشان را بررسی کنید و در جدول‌های مشتق‌شده فقط ستون‌های لازم را انتخاب کنید تا حجم دادهٔ میانی کم بماند.'
    },
    {
        id: 'sql-keyword-full-outer-join',
        num: '112',
        title: 'FULL OUTER JOIN',
        group: 'SQL Keyword Reference',
        summary: 'FULL OUTER JOIN (یا FULL JOIN) نوعی اتصال بیرونی است که همهٔ ردیف‌های هر دو جدول را برمی‌گرداند: ردیف‌های منطبق با هم ترکیب می‌شوند و ردیف‌های بدون تطبیق از هر طرف با مقدار NULL در ستون‌های طرف مقابل ظاهر می‌شوند.',
        points: [
            'ساختار: SELECT ... FROM a FULL OUTER JOIN b ON a.id = b.id; کلمهٔ OUTER اختیاری است و FULL JOIN معادل آن است. شرط اتصال در ON می‌آید و می‌تواند شرط‌های اضافی مثل AND b.status = \'paid\' داشته باشد.',
            'پشتیبانی: PostgreSQL، SQL Server، Oracle و SQLite (از نسخهٔ 3.39.0) از FULL OUTER JOIN پشتیبانی می‌کنند؛ MySQL و MariaDB پشتیبانی ندارند و باید با LEFT JOIN + RIGHT JOIN و UNION شبیه‌سازی شود.',
            'شبیه‌سازی در MySQL: SELECT ... FROM a LEFT JOIN b ON ... UNION SELECT ... FROM a RIGHT JOIN b ON ...؛ استفاده از UNION (نه UNION ALL) ردیف‌های منطبق که در هر دو بخش تکرار شده‌اند را حذف می‌کند.',
            'شرط فیلتر در WHERE می‌تواند ردیف‌های NULLپذیر طرفین را حذف کند و FULL JOIN را عملاً به INNER JOIN تبدیل کند؛ اگر می‌خواهید فقط یک طرف را فیلتر کنید، شرط مربوط به آن طرف را در ON بگذارید یا با احتیاط از COALESCE/IS NULL استفاده کنید.',
            'کاربرد اصلی FULL JOIN آشتی داده‌ها (Reconciliation) است: پیدا کردن رکوردهایی که در یک منبع هستند و در دیگری نیستند، مقایسهٔ دو نسخهٔ جدول یا گزارش اختلاف بین دو سیستم. برای جدول‌های بزرگ هزینهٔ اسکن/هش بالا دارد، پس فیلترهای لازم را پیش از اتصال اعمال کنید.'
        ],
        table: {
            headers: ['پایگاه‌داده', 'پشتیبانی FULL OUTER JOIN', 'جایگزین'],
            rows: [
                ['PostgreSQL / SQL Server / Oracle', 'بله', 'استفادهٔ مستقیم'],
                ['SQLite 3.39+', 'بله', 'نسخه‌های قدیمی‌تر ندارند'],
                ['MySQL / MariaDB', 'خیر', 'LEFT JOIN UNION RIGHT JOIN'],
                ['کاربرد اصلی', 'آشتی دو جدول', 'COALESCE برای نمایش کلید']
            ]
        },
        code: {
            caption: 'اتصال کامل دو منبع سفارش و پرداخت',
            lang: 'sql',
            source: `SELECT COALESCE(o.id, p.order_id) AS order_id,
       o.amount AS order_amount,
       p.paid_amount
FROM orders AS o
FULL OUTER JOIN payments AS p
    ON p.order_id = o.id
WHERE o.status = 'paid'
   OR p.paid_amount IS NOT NULL
ORDER BY order_id;`
        },
        extra: {
            caption: 'شبیه‌سازی FULL JOIN در MySQL',
            lang: 'sql',
            source: `SELECT o.id AS order_id, o.amount, p.paid_amount
FROM orders AS o
LEFT JOIN payments AS p ON p.order_id = o.id

UNION

SELECT o.id AS order_id, o.amount, p.paid_amount
FROM orders AS o
RIGHT JOIN payments AS p ON p.order_id = o.id;`
        },
        tip: 'از FULL OUTER JOIN بیشتر برای پیدا کردن اختلاف بین دو مجموعه استفاده کنید و همیشه با COALESCE کلید مشترک را نمایش دهید تا بدانید ردیف از کدام طرف آمده است؛ اگر فقط می‌خواهید همهٔ ردیف‌های یک جدول را نگه دارید، LEFT JOIN کافی و ارزان‌تر است.'
    },
    {
        id: 'sql-keyword-group-by',
        num: '113',
        title: 'GROUP BY',
        group: 'SQL Keyword Reference',
        summary: 'GROUP BY بندی است که ردیف‌های نتیجه را بر اساس مقدار مشترک یک یا چند ستون یا عبارت در گروه‌ها دسته‌بندی می‌کند. معمولاً همراه توابع تجمعی مثل COUNT، SUM، AVG، MIN و MAX می‌آید تا برای هر گروه یک مقدار خلاصه تولید شود.',
        points: [
            'ساختار: SELECT city, COUNT(*) AS customer_count FROM customers GROUP BY city; هر ستون غیرتجمیعی در SELECT باید در GROUP BY بیاید یا داخل تابع تجمعی باشد؛ MySQL با ONLY_FULL_GROUP_BY، PostgreSQL و SQL Server این قاعده را اعمال می‌کنند.',
            'گروه‌بندی می‌تواند روی عبارت باشد: GROUP BY EXTRACT(YEAR FROM order_date), EXTRACT(MONTH FROM order_date) یا در PostgreSQL/MySQL روی نام مستعار (SQL Server نام مستعار را در GROUP BY نمی‌پذیرد). برای انتقال‌پذیری، عبارت یا نام ستون را تکرار کنید.',
            'NULLها در GROUP BY یک گروه جداگانه می‌سازند؛ همهٔ ردیف‌هایی که مقدار ستون گروه‌بندی آن‌ها NULL است یک گروه واحد را تشکیل می‌دهند (مثلاً شهر نامشخص).',
            'برای فیلتر کردن گروه‌ها از HAVING استفاده کنید؛ WHERE قبل از GROUP BY ردیف‌های خام را فیلتر می‌کند و کارآمدتر است. بندهای GROUPING SETS، ROLLUP و CUBE (در PostgreSQL، SQL Server، Oracle و MySQL با WITH ROLLUP) امکان تولید زیرجمع‌ها را فراهم می‌کنند.',
            'کارایی GROUP BY به تعداد گروه‌ها و حجم داده وابسته است و ممکن است از مرتب‌سازی یا هش استفاده کند؛ ایندکس روی ستون‌های گروه‌بندی و فیلتر می‌تواند کمک کند، اما فیلترهای WHERE را پیش از گروه‌بندی اعمال کنید تا دادهٔ کمتری گروه‌بندی شود.'
        ],
        table: {
            headers: ['عبارت', 'نتیجه', 'نکته'],
            rows: [
                ['GROUP BY city', 'یک ردیف برای هر شهر', 'NULL یک گروه است'],
                ['GROUP BY city, status', 'یک ردیف برای هر ترکیب', 'ترکیب ستون‌ها یکتاست'],
                ['GROUP BY YEAR(order_date)', 'گروه‌بندی سالانه', 'در PG از DATE_TRUNC هم استفاده می‌شود'],
                ['GROUP BY ... WITH ROLLUP', 'جمع کل و زیرجمع‌ها', 'پشتیبانی MySQL/PG/SQL Server']
            ]
        },
        code: {
            caption: 'گزارش فروش هر وضعیت سفارش',
            lang: 'sql',
            source: `SELECT status,
       COUNT(*) AS order_count,
       SUM(amount) AS total_amount,
       ROUND(AVG(amount), 0) AS avg_amount
FROM orders
WHERE order_date >= '2026-01-01'
GROUP BY status
ORDER BY total_amount DESC;`
        },
        extra: {
            caption: 'گروه‌بندی ماهانه و زیرجمع با ROLLUP',
            lang: 'sql',
            source: `-- گزارش سالانه و ماهانه (PostgreSQL/MySQL)
SELECT EXTRACT(YEAR FROM order_date) AS sales_year,
       EXTRACT(MONTH FROM order_date) AS sales_month,
       COUNT(*) AS order_count,
       SUM(amount) AS total_sales
FROM orders
WHERE status = 'paid'
GROUP BY EXTRACT(YEAR FROM order_date),
         EXTRACT(MONTH FROM order_date)
ORDER BY sales_year, sales_month;

-- MySQL: زیرجمع و جمع کل
SELECT status, SUM(amount) AS total
FROM orders
GROUP BY status WITH ROLLUP;`
        },
        tip: 'هر ستون غیرتجمیعی SELECT را در GROUP BY قرار دهید و برای انتقال‌پذیری، نام مستعار SELECT را در GROUP BY به کار نبرید؛ قبل از نوشتن HAVING بررسی کنید آیا می‌توان شرط را به WHERE منتقل کرد تا حجم دادهٔ گروه‌بندی‌شده کمتر شود.'
    },
    {
        id: 'sql-keyword-having',
        num: '114',
        title: 'HAVING',
        group: 'SQL Keyword Reference',
        summary: 'HAVING بندی است که نتیجهٔ گروه‌بندی‌شده با GROUP BY را فیلتر می‌کند. برخلاف WHERE که ردیف‌های خام را پیش از تجمیع فیلتر می‌کند، HAVING بعد از محاسبهٔ توابع تجمعی اجرا می‌شود و می‌تواند در شرط خود از COUNT، SUM، AVG، MIN و MAX استفاده کند.',
        points: [
            'ساختار: SELECT city, COUNT(*) AS cnt FROM customers GROUP BY city HAVING COUNT(*) > 5; و برای چند شرط می‌توان از AND و OR و مقایسه با توابع تجمعی استفاده کرد.',
            'شرط‌های سطح ردیف را به WHERE منتقل کنید: WHERE status = \'paid\' GROUP BY customer_id HAVING SUM(amount) > 1000000؛ فیلتر زودتر اجرا می‌شود و حجم دادهٔ گروه‌بندی را کاهش می‌دهد.',
            'HAVING بدون GROUP BY کل نتیجه را یک گروه می‌داند؛ مثلاً SELECT COUNT(*) FROM orders HAVING COUNT(*) > 10 یک ردیف برمی‌گرداند اگر تعداد کل بیش از ۱۰ باشد و در غیر این صورت هیچ ردیفی.',
            'استفاده از نام مستعار ستون تجمعی در HAVING قابل حمل نیست: MySQL اجازه می‌دهد، اما SQL Server و PostgreSQL نام مستعار خروجی را در HAVING نمی‌پذیرند (در PostgreSQL باید عبارت تجمعی یا زیرپرس‌وجو تکرار شود). برای سازگاری، عبارت تجمعی را تکرار کنید.',
            'HAVING معمولاً بعد از هش/مرتب‌سازی گروه‌ها اعمال می‌شود و روی همهٔ گروه‌های ساخته‌شده کار می‌کند؛ اگر هدف حذف سریع ردیف‌هاست ابتدا WHERE و اگر هدف حذف گروه‌های کم‌اهمیت است HAVING مناسب است.'
        ],
        table: {
            headers: ['بند', 'زمان اجرا', 'مثال'],
            rows: [
                ['WHERE', 'قبل از GROUP BY', 'WHERE status = \'paid\''],
                ['HAVING', 'بعد از GROUP BY و تجمیع', 'HAVING SUM(amount) > 1000000'],
                ['هر دو', 'ترکیب فیلتر ردیف و گروه', 'WHERE ... GROUP BY ... HAVING ...'],
                ['HAVING بدون GROUP BY', 'کل جدول یک گروه', 'SELECT COUNT(*) FROM orders HAVING COUNT(*) > 0']
            ]
        },
        code: {
            caption: 'مشتریان با بیش از یک سفارش پرداخت‌شده',
            lang: 'sql',
            source: `SELECT c.id,
       c.name,
       COUNT(o.id) AS paid_orders,
       SUM(o.amount) AS total_paid
FROM customers AS c
JOIN orders AS o
    ON o.customer_id = c.id
   AND o.status = 'paid'
WHERE c.city = 'Tehran'
GROUP BY c.id, c.name
HAVING COUNT(o.id) > 1
   AND SUM(o.amount) >= 5000000
ORDER BY total_paid DESC;`
        },
        extra: {
            caption: 'مقایسهٔ WHERE و HAVING و تکرار عبارت تجمعی',
            lang: 'sql',
            source: `-- نادرست در PostgreSQL/SQL Server: استفاده از نام مستعار در HAVING
-- SELECT customer_id, SUM(amount) AS total
-- FROM orders GROUP BY customer_id HAVING total > 1000000;

-- درست و قابل حمل
SELECT customer_id, SUM(amount) AS total
FROM orders
WHERE status = 'paid'
GROUP BY customer_id
HAVING SUM(amount) > 1000000
ORDER BY total DESC;`
        },
        tip: 'شرط‌های مربوط به ستون‌های معمولی را در WHERE بگذارید و HAVING را فقط برای شرط‌های تجمعی/گروهی نگه دارید؛ برای سازگاری بین موتورها نام مستعار را در HAVING تکرار نکنید و عبارت تجمعی را دوباره بنویسید.'
    },
    {
        id: 'sql-keyword-in',
        num: '115',
        title: 'IN',
        group: 'SQL Keyword Reference',
        summary: 'IN یک عملگر عضویت در SQL است که بررسی می‌کند آیا مقدار یک عبارت با یکی از مقدارهای یک فهرست یا نتیجهٔ یک زیرپرس‌وجو برابر است یا نه. IN جایگزین کوتاه‌تری برای زنجیرهٔ OR است و برای فیلتر کردن مجموعه‌ای از مقادیر کاربرد دارد.',
        points: [
            'ساختار فهرست: WHERE city IN (\'Tehran\', \'Shiraz\', \'Isfahan\') معادل city = \'Tehran\' OR city = \'Shiraz\' OR city = \'Isfahan\' است؛ فهرست می‌تواند اعداد، رشته‌ها، تاریخ‌ها یا NULL داشته باشد.',
            'ساختار زیرپرس‌وجو: WHERE customer_id IN (SELECT id FROM customers WHERE city = \'Tehran\')؛ زیرپرس‌وجو باید فقط یک ستون برگرداند (به‌جز مقایسه‌های چندستونی که در برخی موتورها پشتیبانی می‌شود).',
            'تلهٔ NULL در NOT IN: اگر فهرست یا نتیجهٔ زیرپرس‌وجو شامل NULL باشد، شرط NOT IN برای هر ردیفی به UNKNOWN تبدیل می‌شود و ممکن است هیچ ردیفی برنگردد. برای «نیست» از NOT EXISTS استفاده کنید یا با WHERE column IS NOT NULL مقدار NULL را حذف کنید.',
            'IN در برابر EXISTS: IN برای فهرست کوتاه ثابت ساده و خواناست؛ EXISTS برای زیرپرس‌وجوهای همبسته و بزرگ و در برابر NULL ایمن‌تر است. بهینه‌سازها معمولاً IN را هم به Semi-Join تبدیل می‌کنند، اما نتیجهٔ NULL تفاوت مهم دارد.',
            'از نظر کارایی، IN با فهرست خیلی بزرگ ممکن است محدودیت اندازهٔ دستور/پارامتر ایجاد کند و به جای آن جدول موقت، JOIN یا جدول مقدارها (با پارامترسازی) بهتر است؛ IN روی ستون ایندکس‌دار می‌تواند از جست‌وجوهای متعدد ایندکس استفاده کند.'
        ],
        table: {
            headers: ['عبارت', 'معنی', 'نکته'],
            rows: [
                ['city IN (\'Tehran\', \'Shiraz\')', 'برابری با یکی از مقادیر', 'معادل OR'],
                ['id IN (SELECT ...)', 'عضویت در نتیجهٔ زیرپرس‌وجو', 'زیرپرس‌وجو تک‌ستونی'],
                ['id NOT IN (\'a\', NULL)', 'هیچ ردیفی برنمی‌گرداند', 'تلهٔ NULL'],
                ['NOT EXISTS (...)', 'جایگزین امن NOT IN', 'برای زیرپرس‌وجو']
            ]
        },
        code: {
            caption: 'فیلتر چند شهر و سفارش‌های مشتریان تهران',
            lang: 'sql',
            source: `SELECT id, name, city
FROM customers
WHERE city IN ('Tehran', 'Shiraz', 'Isfahan')
ORDER BY name;

SELECT id, customer_id, amount
FROM orders
WHERE customer_id IN (
    SELECT id
    FROM customers
    WHERE city = 'Tehran'
)
AND status = 'paid';`
        },
        extra: {
            caption: 'پرهیز از تلهٔ NULL در NOT IN',
            lang: 'sql',
            source: `-- اگر ستون customer_id در orders مقدار NULL داشته باشد،
-- این پرس‌وجو ممکن است خروجی خالی بدهد:
SELECT id, name
FROM customers
WHERE id NOT IN (SELECT customer_id FROM orders);

-- راه امن: حذف NULL یا استفاده از NOT EXISTS
SELECT id, name
FROM customers
WHERE id NOT IN (
    SELECT customer_id
    FROM orders
    WHERE customer_id IS NOT NULL
);

SELECT c.id, c.name
FROM customers AS c
WHERE NOT EXISTS (
    SELECT 1 FROM orders AS o
    WHERE o.customer_id = c.id
);`
        },
        tip: 'برای فهرست‌های کوچک و ثابت IN خواناتر است؛ برای زیرپرس‌وجوها و به‌ویژه شرط‌های منفی، EXISTS/NOT EXISTS را ترجیح دهید. هر بار که NOT IN می‌نویسید، NULLپذیر بودن ستون زیرپرس‌وجو را بررسی کنید.'
    },
    {
        id: 'sql-keyword-index',
        num: '116',
        title: 'INDEX',
        group: 'SQL Keyword Reference',
        summary: 'INDEX یک ساختار داده کمکی روی یک یا چند ستون جدول است که جست‌وجو، فیلتر، اتصال و مرتب‌سازی را سریع‌تر می‌کند. ایندکس مانند فهرست کتاب است: به‌جای خواندن کل جدول، پایگاه‌داده مسیر سریع‌تری به ردیف‌های موردنظر پیدا می‌کند.',
        points: [
            'ایندکس‌های رایج از ساختار B-Tree استفاده می‌کنند؛ هر موتور ممکن است نوع‌های دیگری هم داشته باشد: Hash، Full-Text، Spatial، GIN/GiST در PostgreSQL و Bitmap در Oracle.',
            'ایندکس تک‌ستونی برای شرط روی یک ستون است؛ ایندکس ترکیبی (Composite) روی چند ستون با ترتیب مشخص ساخته می‌شود و برای شرط‌هایی که از ستون‌های ابتدایی (پیشوند چپ) استفاده می‌کنند کارآمد است. ایندکس پوششی (INCLUDE) می‌تواند ستون‌های اضافی SELECT را بدون تغییر کلید بیاورد.',
            'ایندکس یکتا (Unique) از تکرار مقدارها جلوگیری می‌کند؛ ایندکس فیلترشده/جزئی (Partial/Filtered) فقط ردیف‌های مطابق شرط را ایندکس می‌کند و در SQL Server و PostgreSQL پشتیبانی می‌شود.',
            'هزینهٔ ایندکس: فضای ذخیره‌سازی بیشتر، کندتر شدن INSERT/UPDATE/DELETE و نیاز به نگهداری/آماری‌های به‌روز؛ ایندکس‌های بی‌استفاده یا تکراری باید شناسایی و حذف شوند.',
            'ایندکس مناسب را از روی الگوهای واقعی انتخاب کنید: ستون‌هایی که در WHERE و JOIN و ORDER BY پرتکرارند، گزینش‌پذیری بالا دارند و نوع/کالیشن دو طرف JOIN یکسان است. اعمال تابع روی ستون ایندکس‌دار (مثل WHERE YEAR(order_date) = 2026) معمولاً استفاده از ایندکس را از بین می‌برد.'
        ],
        table: {
            headers: ['ویژگی', 'ایندکس', 'نکته'],
            rows: [
                ['تک‌ستونی', 'CREATE INDEX idx ON orders (customer_id);', 'فیلتر و اتصال ساده'],
                ['ترکیبی', 'CREATE INDEX idx ON orders (customer_id, order_date);', 'ترتیب ستون‌ها مهم است'],
                ['یکتا', 'CREATE UNIQUE INDEX uq ON customers (email);', 'جلوگیری از تکرار'],
                ['پوششی', 'CREATE INDEX idx ON orders (customer_id) INCLUDE (amount);', 'SQL Server / PostgreSQL'],
                ['جزئی', 'CREATE INDEX ... WHERE status = \'paid\';', 'PostgreSQL / SQL Server']
            ]
        },
        code: {
            caption: 'ساخت ایندکس و بررسی استفاده در پرس‌وجو',
            lang: 'sql',
            source: `CREATE INDEX idx_orders_customer_date
ON orders (customer_id, order_date DESC);

SELECT id, amount, order_date
FROM orders
WHERE customer_id = 1
  AND order_date >= '2026-01-01'
ORDER BY order_date DESC;`
        },
        extra: {
            caption: 'ایندکس پوششی و بررسی پلن اجرا',
            lang: 'sql',
            source: `-- SQL Server: ستون amount در برگه‌های ایندکس هم هست
CREATE INDEX idx_orders_customer_cover
ON dbo.orders (customer_id)
INCLUDE (amount, order_date);

-- PostgreSQL: INCLUDE نیز پشتیبانی می‌شود
CREATE INDEX idx_orders_customer_cover
ON orders (customer_id)
INCLUDE (amount, order_date);

-- بررسی پلن اجرا (سینتکس متفاوت است)
-- PostgreSQL: EXPLAIN ANALYZE SELECT ...;
-- SQL Server: SET SHOWPLAN_ALL ON; GO
-- MySQL: EXPLAIN SELECT ...;`
        },
        tip: 'به جای ایندکس‌سازی همهٔ ستون‌ها، پرس‌وجوهای کند و واقعی را با EXPLAIN/Execution Plan بررسی کنید و ایندکس را هدفمند بسازید؛ هر ایندکس اضافه هزینهٔ نوشتن و فضا دارد و گاهی بهینه‌ساز ترجیح می‌دهد از آن استفاده نکند.'
    },
    {
        id: 'sql-keyword-inner-join',
        num: '117',
        title: 'INNER JOIN',
        group: 'SQL Keyword Reference',
        summary: 'INNER JOIN نوعی اتصال است که فقط ردیف‌هایی را از دو جدول برمی‌گرداند که شرط اتصال (ON) در هر دو طرف تطبیق داشته باشند. کلمهٔ JOIN به‌تنهایی در SQL به معنی INNER JOIN است و رایج‌ترین نوع اتصال محسوب می‌شود.',
        points: [
            'ساختار: SELECT ... FROM customers AS c INNER JOIN orders AS o ON o.customer_id = c.id; شرط ON می‌تواند تساوی یا شرط‌های دیگر باشد؛ برای اتصال طبیعی روی ستون‌های هم‌نام، MySQL/PostgreSQL/Oracle از USING (customer_id) هم پشتیبانی می‌کنند اما SQL Server از USING پشتیبانی نمی‌کند.',
            'می‌توان چند جدول را به صورت زنجیره‌ای JOIN کرد: FROM orders o JOIN customers c ON ... JOIN order_items oi ON ...؛ ترتیب اتصال را بهینه‌ساز انتخاب می‌کند، اما نبود ایندکس می‌تواند اتصال‌های بزرگ و کند بسازد.',
            'در INNER JOIN، شرط روی جدول راست را می‌توان در ON یا WHERE گذاشت و نتیجه یکی است؛ قراردادن شرط‌های مربوط به هر جدول در WHERE معمولاً خواناتر است. برای اتصال‌های غیرتساوی مثل بازه‌ها هم ON می‌تواند شرط داشته باشد، اما برای جدول‌های بزرگ باید کارایی را سنجید.',
            'اتصال یک‌به‌چند می‌تواند ردیف‌های سمت «یک» را تکرار کند؛ اگر تعداد یکتا یا خلاصه می‌خواهید از GROUP BY، DISTINCT یا EXISTS استفاده کنید. ستون‌های هم‌نام را با نام مستعار مشخص کنید تا ابهام پیش نیاید.',
            'برای کارایی: ستون‌های JOIN را ایندکس کنید، نوع داده و Collation ستون‌های دو طرف را یکی نگه دارید و از اعمال تابع روی ستون اتصال بپرهیزید (مثلاً ON DATE(o.created_at) = c.signup_date جلوی ایندکس را می‌گیرد).'
        ],
        table: {
            headers: ['نوع شرط', 'نمونه', 'نکته'],
            rows: [
                ['تساوی کلید', 'ON o.customer_id = c.id', 'رایج‌ترین و بهینه‌ترین'],
                ['چند شرط', 'ON o.customer_id = c.id AND o.status = \'paid\'', 'فیلتر هم‌زمان در اتصال'],
                ['USING', 'USING (customer_id)', 'SQL Server ندارد'],
                ['غیرتساوی', 'ON o.amount BETWEEN ... AND ...', 'برای داده‌های کوچک/بازه‌ای']
            ]
        },
        code: {
            caption: 'اتصال سفارش‌های پرداخت‌شده به مشتریان',
            lang: 'sql',
            source: `SELECT c.id AS customer_id,
       c.name AS customer_name,
       o.id AS order_id,
       o.amount,
       o.order_date
FROM customers AS c
INNER JOIN orders AS o
    ON o.customer_id = c.id
WHERE o.status = 'paid'
  AND c.city = 'Tehran'
ORDER BY o.order_date DESC;`
        },
        extra: {
            caption: 'اتصال سه جدول با جمع‌بندی',
            lang: 'sql',
            source: `SELECT c.name AS customer_name,
       COUNT(DISTINCT o.id) AS order_count,
       SUM(oi.quantity * oi.unit_price) AS total_items_value
FROM customers AS c
INNER JOIN orders AS o ON o.customer_id = c.id
INNER JOIN order_items AS oi ON oi.order_id = o.id
WHERE o.status = 'paid'
GROUP BY c.id, c.name
ORDER BY total_items_value DESC;`
        },
        tip: 'شرط اتصال را همیشه واضح و روی ستون‌های هم‌نوع بنویسید؛ در اتصال چندجدولی نام جدول را جلوی ستون‌ها بیاورید و برای جلوگیری از انفجار تعداد ردیف‌ها، رابطهٔ جداول (یک‌به‌یک، یک‌به‌چند) را قبل از JOIN بررسی کنید.'
    },
    {
        id: 'sql-keyword-insert-into',
        num: '118',
        title: 'INSERT INTO',
        group: 'SQL Keyword Reference',
        summary: 'INSERT INTO دستور DML برای افزودن یک یا چند ردیف جدید به جدول است. می‌توانید ستون‌ها را صریح مشخص کنید و برای هر ستون مقدار بدهید، یا از نتیجهٔ یک SELECT برای درج استفاده کنید.',
        points: [
            'ساختار پایه: INSERT INTO table_name (column1, column2) VALUES (value1, value2); درج چندردیفی: VALUES (...), (...), (...); فهرست ستون‌ها را همیشه صریح بنویسید تا تغییر ترتیب/افزودن ستون‌های جدید برنامه را نشکند.',
            'ستون‌های حذف‌شده از فهرست INSERT مقدار DEFAULT می‌گیرند (اگر DEFAULT نداشته باشند و NULLپذیر باشند NULL، و اگر NOT NULL بدون DEFAULT باشند خطا می‌دهد). ستون‌های AUTO_INCREMENT/IDENTITY/GENERATED AS IDENTITY را معمولاً نباید در INSERT بیاورید.',
            'مقدار DEFAULT را می‌توان صریح در VALUES نوشت: INSERT INTO orders (id, status) VALUES (1, DEFAULT); و برای درج ردیفی که همهٔ ستون‌ها مقدار پیش‌فرض بگیرند در PostgreSQL/SQL Server از INSERT INTO table DEFAULT VALUES; استفاده کنید.',
            'محدودیت‌های CHECK، UNIQUE، FOREIGN KEY و NOT NULL هنگام درج بررسی می‌شوند و نقض هرکدام دستور را رد می‌کند؛ تریگرها (در صورت وجود) هم اجرا می‌شوند. در موتورهای تراکنشی، یک دستور چندردیفی معمولاً همه یا هیچ اعمال می‌شود.',
            'برای دریافت شناسه‌های تولیدشده: RETURNING id در PostgreSQL/SQLite، OUTPUT INSERTED.id در SQL Server و LAST_INSERT_ID() در MySQL. در برنامه‌ها از پارامترهای Prepared Statement استفاده کنید، نه چسباندن مقدار به متن SQL.'
        ],
        table: {
            headers: ['پایگاه‌داده', 'بازیابی شناسه', 'نکته'],
            rows: [
                ['PostgreSQL', 'INSERT ... RETURNING id;', 'پشتیبانی از چندردیفی'],
                ['SQLite 3.35+', 'INSERT ... RETURNING id;', 'نسخه‌های قدیمی‌تر last_insert_rowid()'],
                ['SQL Server', 'INSERT ... OUTPUT INSERTED.id;', 'IDENTITY'],
                ['MySQL', 'SELECT LAST_INSERT_ID();', 'برای چندردیفی، اولین شناسه']
            ]
        },
        code: {
            caption: 'درج چند مشتری و چند سفارش با ستون‌های صریح',
            lang: 'sql',
            source: `INSERT INTO customers (id, name, city, age, email)
VALUES
    (1, 'Ali', 'Tehran', 32, 'ali@example.com'),
    (2, 'Sara', 'Shiraz', 28, 'sara@example.com'),
    (3, 'Reza', 'Isfahan', 35, 'reza@example.com');

INSERT INTO orders (customer_id, amount, status, order_date)
VALUES
    (1, 2500000, 'paid', '2026-01-15'),
    (2, 1800000, 'pending', '2026-01-16');`
        },
        extra: {
            caption: 'درج با DEFAULT و بازیابی شناسهٔ تولیدشده',
            lang: 'sql',
            source: `-- PostgreSQL: درج با مقدار پیش‌فرض و برگرداندن شناسه
INSERT INTO orders (customer_id, amount)
VALUES (1, 3500000)
RETURNING id, status, order_date;

-- SQL Server
-- INSERT INTO dbo.orders (customer_id, amount, status, order_date)
-- OUTPUT INSERTED.id
-- VALUES (1, 3500000, 'pending', '2026-01-17');

-- MySQL: درج و دریافت شناسهٔ خودافزا
-- INSERT INTO orders (customer_id, amount) VALUES (1, 3500000);
-- SELECT LAST_INSERT_ID();`
        },
        tip: 'همیشه نام ستون‌ها را در INSERT بیاورید و مقادیر را از برنامه به‌صورت پارامتری بفرستید؛ برای درج انبوه، دسته‌ای کردن ردیف‌ها یا ابزارهای Bulk Insert را در نظر بگیرید و خطاهای محدودیت‌ها را در سمت برنامه مدیریت کنید.'
    },
    {
        id: 'sql-keyword-insert-into-select',
        num: '119',
        title: 'INSERT INTO SELECT',
        group: 'SQL Keyword Reference',
        summary: 'INSERT INTO SELECT دستوری است که ردیف‌های نتیجهٔ یک پرس‌وجوی SELECT را در یک جدول موجود درج می‌کند. این دستور برای کپی کردن داده بین جدول‌ها، انتقال داده به جدول آرشیو یا پرکردن جدول خلاصه استفاده می‌شود.',
        points: [
            'ساختار: INSERT INTO dest_table (col1, col2) SELECT expr1, expr2 FROM source_table WHERE ...; تعداد ستون‌ها و ترتیب آن‌ها باید یکسان و نوع‌ها سازگار باشد؛ نام ستون‌های مقصد را صریح مشخص کنید.',
            'ستون‌های حذف‌شده از فهرست مقصد مقدار DEFAULT یا NULL می‌گیرند؛ اگر NOT NULL بدون DEFAULT باشند خطا می‌دهد. SELECT می‌تواند شامل محاسبات، تبدیل نوع، CASE و JOIN باشد.',
            'برای جلوگیری از درج تکراری از WHERE NOT EXISTS یا LEFT JOIN ... WHERE dest.id IS NULL استفاده کنید؛ اگر کلید یکتا وجود داشته باشد، درج تکراری خطا می‌دهد. عملیات را داخل تراکنش انجام دهید تا در صورت خطا تغییری اعمال نشود.',
            'درج حجم زیاد می‌تواند لاگ تراکنش را پر کند، جدول را قفل کند و ایندکس‌ها را کند کند؛ داده را دسته‌بندی کنید، در صورت نیاز ابتدا ایندکس‌های غیرضروری را موقتاً حذف/تعویق کنید و برای حجم‌های خیلی بزرگ از ابزارهای Bulk Copy (مثل SQL Server BCP/BULK INSERT، PostgreSQL COPY یا MySQL LOAD DATA) استفاده کنید.',
            'تفاوت با SELECT INTO: INSERT INTO SELECT در جدول موجود درج می‌کند و ساختار جدول را تغییر نمی‌دهد؛ SELECT INTO (در SQL Server/PostgreSQL) جدول جدید می‌سازد. در MySQL معادل SELECT INTO برای ساخت جدول، CREATE TABLE ... AS SELECT است.'
        ],
        table: {
            headers: ['دستور', 'جدول مقصد', 'کاربرد'],
            rows: [
                ['INSERT INTO t SELECT ...', 'باید از قبل وجود داشته باشد', 'درج در جدول موجود'],
                ['SELECT ... INTO t', 'جدول جدید ساخته می‌شود', 'SQL Server / PostgreSQL'],
                ['CREATE TABLE t AS SELECT ...', 'جدول جدید ساخته می‌شود', 'MySQL / PostgreSQL / Oracle'],
                ['INSERT INTO t VALUES ...', 'جدول موجود، مقدارهای ثابت', 'درج مستقیم']
            ]
        },
        code: {
            caption: 'آرشیو سفارش‌های سال قبل در جدول آرشیو',
            lang: 'sql',
            source: `INSERT INTO orders_archive (id, customer_id, amount, status, order_date)
SELECT id, customer_id, amount, status, order_date
FROM orders
WHERE order_date < '2025-01-01'
  AND status IN ('paid', 'cancelled');

-- بررسی تعداد ردیف‌های منتقل‌شده
SELECT COUNT(*) AS archived_count
FROM orders_archive
WHERE order_date < '2025-01-01';`
        },
        extra: {
            caption: 'کپی بدون تکرار با NOT EXISTS در PostgreSQL و MySQL',
            lang: 'sql',
            source: `INSERT INTO customers_tehran (id, name, city, age)
SELECT c.id, c.name, c.city, c.age
FROM customers AS c
WHERE c.city = 'Tehran'
  AND NOT EXISTS (
      SELECT 1
      FROM customers_tehran AS t
      WHERE t.id = c.id
  );

-- SQL Server: درج از SELECT با OUTPUT
-- INSERT INTO dbo.customers_tehran (id, name, city, age)
-- OUTPUT INSERTED.id
-- SELECT id, name, city, age
-- FROM dbo.customers
-- WHERE city = 'Tehran';`
        },
        tip: 'قبل از INSERT INTO SELECT، با همان SELECT تعداد و نمونهٔ ردیف‌ها را بررسی کنید، جدول مقصد و محدودیت‌های یکتایی را چک کنید و کل عملیات را تراکنشی نگه دارید؛ برای کپی‌های بزرگ، دسته‌بندی و اندازه‌گیری لاگ و زمان اجرا را فراموش نکنید.'
    },
    {
        id: 'sql-keyword-is-null',
        num: '120',
        title: 'IS NULL',
        group: 'SQL Keyword Reference',
        summary: 'IS NULL عملگر استانداردی است که بررسی می‌کند آیا مقدار یک عبارت NULL است یا نه. از آنجا که NULL به معنی «نامعلوم یا ناموجود» است، مقایسه‌هایی مثل column = NULL نتیجهٔ UNKNOWN می‌دهند و هیچ ردیفی برنمی‌گردانند؛ بنابراین باید از IS NULL استفاده شود.',
        points: [
            'ساختار: WHERE phone IS NULL; نتیجهٔ آن TRUE یا FALSE است (برخلاف = NULL که UNKNOWN می‌دهد). نقیض آن IS NOT NULL است و NOT (phone IS NULL) هم همان معنی را دارد.',
            'در منطق سه‌مقداری SQL، NULL در عملگرهای محاسباتی و مقایسه‌ای غالباً UNKNOWN تولید می‌کند: NULL + 5 برابر NULL، \'Ali\' = NULL برابر UNKNOWN و NULL = NULL هم UNKNOWN است. در WHERE فقط ردیف‌هایی عبور می‌کنند که نتیجهٔ شرط TRUE باشد.',
            'توابع تجمعی رفتار متفاوتی با NULL دارند: COUNT(*) همهٔ ردیف‌ها را می‌شمارد، اما COUNT(column) و SUM و AVG و MIN و MAX مقادیر NULL را نادیده می‌گیرند؛ AVG مخرج را با تعداد مقادیر غیرNULL حساب می‌کند.',
            'برای جایگزینی یا مدیریت NULL از COALESCE(phone, \'بدون تلفن\')، NULLIF برای تبدیل مقدار خاص به NULL و توابع اختصاصی IFNULL (MySQL/SQLite)، ISNULL (SQL Server) و NVL (Oracle) استفاده کنید؛ در UPDATE نیز SET phone = NULL مقدار را NULL می‌کند.',
            'در JOIN، NULLها با تساوی تطبیق نمی‌کنند؛ LEFT JOIN + WHERE right.id IS NULL برای پیدا کردن ردیف‌های بدون تطبیق (Anti-Join) کاربرد دارد. برای پیشگیری از NULL غیرضروری، محدودیت NOT NULL و DEFAULT تعریف کنید و رشتهٔ خالی \'\' را با NULL اشتباه نگیرید (البته در Oracle رشتهٔ خالی معادل NULL است).'
        ],
        table: {
            headers: ['عبارت', 'نتیجه', 'توضیح'],
            rows: [
                ['phone = NULL', 'UNKNOWN', 'هیچ ردیفی برنمی‌گرداند'],
                ['phone IS NULL', 'TRUE/FALSE', 'روش درست بررسی NULL'],
                ['COALESCE(phone, \'ندارد\')', 'مقدار جایگزین', 'اولین غیرNULL'],
                ['COUNT(phone)', 'تعداد غیرNULLها', 'NULL شمرده نمی‌شود']
            ]
        },
        code: {
            caption: 'پیدا کردن مشتریان بدون شماره تلفن و مقدار جایگزین',
            lang: 'sql',
            source: `SELECT id, name, city
FROM customers
WHERE phone IS NULL
ORDER BY name;

SELECT id,
       name,
       COALESCE(phone, 'ثبت نشده') AS phone_display
FROM customers
WHERE city = 'Tehran';`
        },
        extra: {
            caption: 'پیدا کردن ردیف‌های بدون تطبیق با LEFT JOIN',
            lang: 'sql',
            source: `-- مشتریانی که هیچ سفارشی ندارند
SELECT c.id, c.name
FROM customers AS c
LEFT JOIN orders AS o
    ON o.customer_id = c.id
WHERE o.id IS NULL;

-- به‌روزرسانی امن: خالی‌کردن مقدار یک ستون
UPDATE customers
SET phone = NULL
WHERE id = 5;`
        },
        tip: 'هرگز برای مقایسهٔ NULL از = یا <> استفاده نکنید و در برنامه‌ها NULL را از رشتهٔ خالی و صفر تفکیک کنید؛ اگر ستونی نباید NULL باشد، از همان طراحی جدول با NOT NULL و DEFAULT جلوی آن را بگیرید.'
    },
    {
        id: 'sql-keyword-is-not-null',
        num: '121',
        title: 'IS NOT NULL',
        group: 'SQL Keyword Reference',
        summary: 'IS NOT NULL عملگر استانداردی است که بررسی می‌کند مقدار یک عبارت NULL نیست و مقدار واقعی دارد. این عملگر نقیض IS NULL است و برای فیلتر کردن ردیف‌های دارای مقدار یا شرط‌های ضروری روی ستون‌های nullable استفاده می‌شود.',
        points: [
            'ساختار: WHERE phone IS NOT NULL; خروجی آن TRUE یا FALSE است و برخلاف phone <> NULL رفتار قابل پیش‌بینی دارد؛ NOT (phone IS NULL) معادل آن است.',
            'در WHERE برای حذف ردیف‌های NULL پیش از عملیات‌هایی مثل NOT IN یا محاسبات استفاده کنید: WHERE customer_id IS NOT NULL AND customer_id NOT IN (...). این کار از تلهٔ NULL در NOT IN جلوگیری می‌کند.',
            'در LEFT JOIN برای پیدا کردن تطبیق‌های موجود می‌توان از WHERE right.id IS NOT NULL استفاده کرد، اما دقت کنید که این شرط روی جدول راست، LEFT JOIN را عملاً به INNER JOIN تبدیل می‌کند؛ اگر می‌خواهید همهٔ ردیف‌های چپ بمانند، چنین شرطی را نگذارید.',
            'تفاوت با COUNT: COUNT(column) ردیف‌های NULL را نمی‌شمارد، در حالی که COUNT(*) همه را؛ IS NOT NULL در SELECT می‌تواند برای شمارش شرطی با SUM(CASE WHEN col IS NOT NULL THEN 1 ELSE 0 END) هم استفاده شود.',
            'از نظر کارایی، ایندکس معمولی می‌تواند به فیلتر IS NOT NULL کمک کند، اما در بعضی موتورها/شرایط بهینه‌ساز ممکن است کل جدول را اسکن کند؛ برای ستون‌هایی که همیشه مقدار دارند از NOT NULL در طراحی جدول استفاده کنید و رشتهٔ خالی را با NULL یکسان نگیرید (به‌جز Oracle).'
        ],
        table: {
            headers: ['عبارت', 'نتیجه', 'کاربرد'],
            rows: [
                ['phone IS NOT NULL', 'TRUE اگر مقدار داشته باشد', 'فیلتر ستون‌های nullable'],
                ['NOT (phone IS NULL)', 'همان IS NOT NULL', 'خوانایی کمتر'],
                ['COUNT(phone)', 'تعداد مقادیر غیرNULL', 'معادل شمارش IS NOT NULL'],
                ['WHERE right.id IS NOT NULL', 'حذف ردیف‌های بدون تطبیق', 'توجه: LEFT JOIN را به INNER نزدیک می‌کند']
            ]
        },
        code: {
            caption: 'گزارش مشتریان دارای ایمیل و شمارش ستون‌های پرشده',
            lang: 'sql',
            source: `SELECT id, name, email
FROM customers
WHERE email IS NOT NULL
  AND TRIM(email) <> ''
ORDER BY name;

SELECT COUNT(*) AS total_customers,
       COUNT(phone) AS customers_with_phone,
       COUNT(email) AS customers_with_email
FROM customers;`
        },
        extra: {
            caption: 'پاک‌سازی داده پیش از NOT IN و محاسبهٔ نرخ تکمیل',
            lang: 'sql',
            source: `SELECT id, name
FROM customers
WHERE phone IS NOT NULL
  AND id NOT IN (
      SELECT customer_id
      FROM orders
      WHERE customer_id IS NOT NULL
  );

-- درصد مشتریانی که ایمیل دارند
SELECT ROUND(
           100.0 * COUNT(email) / NULLIF(COUNT(*), 0),
           1
       ) AS email_completion_rate
FROM customers;`
        },
        tip: 'در طراحی جدول، ستون‌های اجباری را NOT NULL کنید و فقط جایی که NULL معنی واقعی «نامشخص» دارد اجازهٔ NULL بدهید؛ در پرس‌وجوها وقتی NULL ممکن است، همیشه عمداً تصمیم بگیرید که آن ردیف‌ها حذف شوند یا با COALESCE جایگزین شوند.'
    },
    {
        id: 'sql-keyword-join',
        num: '122',
        title: 'JOIN',
        group: 'SQL Keyword Reference',
        summary: 'JOIN اتصال ردیف‌های دو یا چند جدول بر اساس یک ارتباط منطقی بین ستون‌های آن‌هاست. در پایگاه‌داده رابطه‌ای داده‌ها معمولاً در جدول‌های جدا نگهداری می‌شوند و JOIN ابزار اصلی ترکیب آن‌ها در یک نتیجه است.',
        points: [
            'شکل‌های اصلی: INNER JOIN (فقط تطبیق‌ها)، LEFT JOIN (همهٔ چپ + تطبیق‌ها)، RIGHT JOIN (همهٔ راست + تطبیق‌ها)، FULL OUTER JOIN (همهٔ دو طرف)، CROSS JOIN (ضرب دکارتی) و SELF JOIN (اتصال جدول به خودش با دو نام مستعار).',
            'ساختار صریح: FROM table1 AS t1 JOIN table2 AS t2 ON t2.t1_id = t1.id; شرط اتصال در ON می‌آید؛ JOIN بدون INNER در عمل INNER JOIN است. USING (col) برای ستون‌های هم‌نام در MySQL/PostgreSQL/Oracle وجود دارد، اما SQL Server آن را ندارد.',
            'نام‌های مستعار جدول‌ها را کوتاه و معنادار انتخاب کنید و هر ستون را با نام جدول/مستعار مشخص کنید تا ابهام (ambiguous column) پیش نیاید؛ در SELECT * از JOINهای بزرگ پرهیز کنید و ستون‌های لازم را بنویسید.',
            'اتصال یک‌به‌چند باعث تکرار ردیف‌ها می‌شود و ممکن است جمع‌ها را چند برابر کند؛ اگر حاصل جمع را محاسبه می‌کنید مطمئن شوید JOIN به جدول جزئیات مسیر درستی دارد یا از زیرپرس‌وجوی تجمیع‌شده استفاده کنید. JOIN با EXISTS متفاوت است: EXISTS فقط وجود را بررسی می‌کند و ردیف تکراری نمی‌سازد.',
            'برای کارایی: ایندکس روی ستون‌های اتصال، یکسان بودن نوع/کالیشن، پرهیز از تابع روی ستون اتصال و فیلتر زودهنگام ردیف‌ها. بهینه‌ساز می‌تواند ترتیب اتصال را تغییر دهد، اما طراحی ایندکس و نوشتن شرط درست مهم‌ترین عامل است.'
        ],
        table: {
            headers: ['نوع JOIN', 'خروجی', 'کاربرد'],
            rows: [
                ['INNER JOIN', 'فقط ردیف‌های منطبق', 'ارتباط‌های موجود'],
                ['LEFT JOIN', 'همهٔ چپ + منطبق‌های راست', 'حفظ همهٔ ردیف‌های چپ'],
                ['RIGHT JOIN', 'همهٔ راست + منطبق‌های چپ', 'آینهٔ LEFT JOIN'],
                ['FULL OUTER JOIN', 'همهٔ دو طرف', 'آشتی داده‌ها'],
                ['CROSS JOIN', 'ضرب دکارتی همهٔ ردیف‌ها', 'تولید ترکیب‌ها']
            ]
        },
        code: {
            caption: 'گزارش سفارش‌ها با نام مشتری و جمع اقلام',
            lang: 'sql',
            source: `SELECT o.id AS order_id,
       c.name AS customer_name,
       o.status,
       o.amount AS order_amount,
       COUNT(oi.product_id) AS item_count
FROM orders AS o
INNER JOIN customers AS c
    ON c.id = o.customer_id
LEFT JOIN order_items AS oi
    ON oi.order_id = o.id
WHERE o.status = 'paid'
GROUP BY o.id, c.name, o.status, o.amount
ORDER BY o.order_date DESC;`
        },
        extra: {
            caption: 'SELF JOIN برای مدیر و کارمند و JOIN سه‌جدولی',
            lang: 'sql',
            source: `SELECT e.name AS employee_name,
       m.name AS manager_name
FROM employees AS e
LEFT JOIN employees AS m
    ON m.id = e.manager_id
ORDER BY e.name;

SELECT c.name, o.id AS order_id, oi.quantity, p.name AS product_name
FROM customers AS c
JOIN orders AS o ON o.customer_id = c.id
JOIN order_items AS oi ON oi.order_id = o.id
JOIN products AS p ON p.id = oi.product_id
WHERE o.status = 'paid';`
        },
        tip: 'پیش از نوشتن JOIN نوع رابطه (یک‌به‌یک/یک‌به‌چند/چندبه‌چند) و سطح خروجی موردنیاز را مشخص کنید؛ برای گزارش‌های تجمیعی از اتصال مستقیم چند جدول جزئیات پرهیز کنید تا جمع‌ها چند برابر نشوند.'
    }
);
