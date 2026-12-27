COURSE_LESSONS.push(
    {
        id: 'sql-data-types',
        num: '67',
        title: 'SQL Data Types',
        group: 'SQL References',
        summary: 'نوع داده مشخص می‌کند هر ستون چه نوع مقداری را ذخیره می‌کند و چه عملیاتی روی آن مجاز است. انتخاب نوع درست، مصرف حافظه، سرعت پرس‌وجو و صحت داده را از همان ابتدا تعیین می‌کند.',
        points: [
            'نوع‌های عددی: INTEGER/INT برای اعداد صحیح، BIGINT برای اعداد صحیح بزرگ، SMALLINT برای اعداد کوچک، DECIMAL/NUMERIC برای اعداد اعشاری دقیق (مثل پول)، FLOAT/REAL/DOUBLE برای اعداد اعشاری تقریبی و علمی.',
            'نوع‌های رشته‌ای: CHAR(n) برای رشته با طول ثابت، VARCHAR(n) یا VARCHAR(MAX) برای طول متغیر، TEXT/CLOB برای متن‌های بلند؛ NVARCHAR و NCHAR در SQL Server برای پشتیبانی کامل یونیکد.',
            'نوع‌های تاریخ و زمان: DATE برای تاریخ، TIME برای ساعت، DATETIME یا TIMESTAMP برای تاریخ و زمان و TIMESTAMPTZ در PostgreSQL برای نگهداری منطقه زمانی.',
            'نوع‌های بولی: BOOLEAN در PostgreSQL و MySQL (که TINYINT(1) هم رایج است) و SQLite (به صورت عدد 0/1 ذخیره می‌شود)؛ SQL Server نوع BIT دارد و Oracle برای Boolean در جدول‌ها محدودیت دارد.',
            'نوع‌های دیگر: BLOB/BYTEA/VARBINARY برای داده باینری مثل تصویر و فایل، JSON برای داده نیمه‌ساخت‌یافته (PostgreSQL، MySQL، SQL Server)، XML برای داده XML (SQL Server) و UUID/UNIQUEIDENTIFIER برای شناسه‌های یکتا.',
            'برای مبلغ مالی از FLOAT استفاده نکنید چون خطای گرد کردن دارد؛ DECIMAL(12, 2) دو رقم اعشار دقیق نگه می‌دارد. طول VARCHAR را واقع‌بینانه انتخاب کنید، نه همیشه 255 یا MAX.',
            'نام نوع‌ها بین پایگاه‌داده‌ها متفاوت است: AUTO_INCREMENT در MySQL معادل IDENTITY در SQL Server و GENERATED AS IDENTITY یا SERIAL در PostgreSQL است؛ SQLite هم نوع‌ها را پویا و انعطاف‌پذیرتر مدیریت می‌کند.',
            'تبدیل نوع با CAST(expression AS type) یا CONVERT(type, expression) انجام می‌شود؛ تبدیل ناموفق ممکن است خطا بدهد یا در بعضی پایگاه‌داده‌ها مقدار پیش‌فرض/NULL برگرداند.'
        ],
        table: {
            headers: ['دسته', 'نوع‌های رایج', 'کاربرد نمونه'],
            rows: [
                ['عدد صحیح', 'INT, BIGINT, SMALLINT', 'شناسه، تعداد، سن'],
                ['عدد اعشاری دقیق', 'DECIMAL(p, s), NUMERIC(p, s)', 'قیمت و مبلغ سفارش'],
                ['عدد اعشاری تقریبی', 'FLOAT, REAL, DOUBLE', 'محاسبات علمی و آماری'],
                ['رشته کوتاه', 'VARCHAR(n), CHAR(n)', 'نام، شهر، ایمیل'],
                ['متن بلند', 'TEXT, CLOB, VARCHAR(MAX)', 'توضیحات و مقاله'],
                ['تاریخ و زمان', 'DATE, TIME, TIMESTAMP, DATETIME', 'تاریخ سفارش و زمان ثبت'],
                ['بولی', 'BOOLEAN, BIT, TINYINT(1)', 'فعال/غیرفعال، پرداخت‌شده'],
                ['باینری', 'BLOB, BYTEA, VARBINARY(MAX)', 'تصویر، فایل، اثر انگشت'],
                ['نیمه‌ساخت‌یافته', 'JSON, JSONB, XML', 'تنظیمات، داده API'],
                ['شناسه یکتا', 'UUID, UNIQUEIDENTIFIER', 'کلیدهای توزیع‌شده']
            ]
        },
        code: {
            caption: 'تعریف جدول با نوع‌های داده رایج در MySQL / PostgreSQL / SQL Server',
            lang: 'sql',
            source: `CREATE TABLE products (
    id INT PRIMARY KEY,
    code VARCHAR(20) NOT NULL UNIQUE,
    name VARCHAR(100) NOT NULL,
    category VARCHAR(50),
    description TEXT,
    price DECIMAL(12, 2) NOT NULL CHECK (price >= 0),
    stock INT NOT NULL DEFAULT 0,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- SQL Server: نوع‌های معادل
-- id INT IDENTITY(1,1) PRIMARY KEY
-- code VARCHAR(20) NOT NULL UNIQUE
-- name NVARCHAR(100) NOT NULL
-- category NVARCHAR(50)
-- description NVARCHAR(MAX)
-- is_active BIT NOT NULL DEFAULT 1
-- created_at DATETIME2 DEFAULT SYSDATETIME()`
        },
        extra: {
            caption: 'تبدیل نوع با CAST و نمونه JSON / UUID',
            lang: 'sql',
            source: `-- تبدیل مبلغ به رشته و گرد کردن میانگین
SELECT CAST(price AS CHAR(20)) AS price_text,
       CAST(AVG(price) AS DECIMAL(12, 2)) AS avg_price
FROM products;

-- PostgreSQL: JSONB و UUID
-- CREATE TABLE events (
--     id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
--     payload JSONB NOT NULL,
--     created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
-- );

-- MySQL: JSON و CHECK
-- CREATE TABLE events (
--     id CHAR(36) PRIMARY KEY,
--     payload JSON NOT NULL,
--     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
-- );`
        },
        tip: 'نوع داده را بر اساس ماهیت واقعی داده انتخاب کنید: پول DECIMAL، شناسه یکتا UUID یا BIGINT، تاریخ DATE/TIMESTAMP و متن با طول محدود VARCHAR. تغییر نوع بعدی روی جدول‌های بزرگ می‌تواند پرهزینه باشد.'
    },
    {
        id: 'sql-keywords',
        num: '68',
        title: 'SQL Keywords',
        group: 'SQL References',
        summary: 'کلمات کلیدی SQL واژه‌های رزروشده‌ای هستند که معنی خاصی در دستورها دارند؛ مثل SELECT، FROM، WHERE، JOIN، GROUP BY و CREATE. شناخت آن‌ها به خواندن، نوشتن و عیب‌یابی پرس‌وجوها کمک می‌کند.',
        points: [
            'دستورهای داده (DML): SELECT، INSERT، UPDATE، DELETE، MERGE؛ این‌ها داده را می‌خوانند یا تغییر می‌دهند.',
            'دستورهای تعریف ساختار (DDL): CREATE، ALTER، DROP، TRUNCATE، RENAME؛ این‌ها جدول، پایگاه‌داده، نما و ایندکس می‌سازند یا تغییر می‌دهند.',
            'کنترل دسترسی (DCL): GRANT برای دادن مجوز و REVOKE برای گرفتن مجوز؛ تراکنش‌ها (TCL) با BEGIN/START TRANSACTION، COMMIT، ROLLBACK و SAVEPOINT مدیریت می‌شوند.',
            'کلمات مربوط به پرس‌وجو: SELECT، DISTINCT، FROM، JOIN، INNER، LEFT، RIGHT، FULL، CROSS، ON، USING، WHERE، AND، OR، NOT، BETWEEN، IN، LIKE، IS NULL، GROUP BY، HAVING، ORDER BY، ASC، DESC، LIMIT/TOP، UNION، INTERSECT، EXCEPT، WITH، CASE، EXISTS، ANY، ALL.',
            'کلمات تعریف و محدودیت: CREATE، TABLE، VIEW، INDEX، DATABASE، PROCEDURE، TRIGGER، PRIMARY KEY، FOREIGN KEY، REFERENCES، UNIQUE، CHECK، DEFAULT، NOT NULL، CONSTRAINT، AUTO_INCREMENT/IDENTITY، ALTER، ADD، DROP، COLUMN، RENAME.',
            'کلمه کلیدی بودن به معنی حساسیت به بزرگی و کوچکی حروف نیست؛ SELECT و select معمولاً یکی هستند، اما نوشتن با حروف بزرگ استاندارد و خواناتر است. نام جدول و ستون را با همان سبک پروژه بنویسید.',
            'کلمات رزروشده را به عنوان نام جدول یا ستون انتخاب نکنید؛ نام‌هایی مثل order، group، select، user و date می‌توانند باعث خطا یا نیاز به نقل‌قول شوند. در صورت اجبار، شناسه را نقل‌قول کنید: "order" یا در MySQL با بک‌تیک.',
            'همه کلمات کلیدی در همه پایگاه‌داده‌ها یکسان نیستند؛ TOP مخصوص SQL Server، LIMIT رایج در MySQL/PostgreSQL/SQLite، ILIKE مخصوص PostgreSQL و AUTOINCREMENT مخصوص SQLite است.'
        ],
        table: {
            headers: ['دسته', 'کلمات کلیدی نمونه', 'نقش'],
            rows: [
                ['خواندن داده', 'SELECT, DISTINCT, FROM, WHERE, ORDER BY', 'ساخت پرس‌وجو'],
                ['تغییر داده', 'INSERT, UPDATE, DELETE, SET, VALUES, MERGE', 'DML'],
                ['تعریف ساختار', 'CREATE, ALTER, DROP, TRUNCATE, RENAME', 'DDL'],
                ['اتصال و ترکیب', 'JOIN, INNER, LEFT, RIGHT, FULL, UNION, INTERSECT, EXCEPT', 'ترکیب جدول‌ها یا نتیجه‌ها'],
                ['تجمیع', 'GROUP BY, HAVING, COUNT, SUM, AVG, MIN, MAX', 'خلاصه‌سازی داده'],
                ['شرط و مقایسه', 'AND, OR, NOT, IN, BETWEEN, LIKE, EXISTS, ANY, ALL', 'فیلتر منطقی'],
                ['محدودیت‌ها', 'PRIMARY KEY, FOREIGN KEY, UNIQUE, CHECK, DEFAULT, NOT NULL', 'یکپارچگی داده'],
                ['تراکنش و دسترسی', 'COMMIT, ROLLBACK, SAVEPOINT, GRANT, REVOKE', 'کنترل تراکنش و امنیت']
            ]
        },
        code: {
            caption: 'کلمات کلیدی در یک پرس‌وجوی کامل',
            lang: 'sql',
            source: `SELECT c.city,
       COUNT(*) AS customer_count
FROM customers AS c
WHERE c.age >= 18
  AND c.city IS NOT NULL
GROUP BY c.city
HAVING COUNT(*) > 1
ORDER BY customer_count DESC
LIMIT 5;

-- همان پرس‌وجو در SQL Server
-- SELECT TOP (5) c.city, COUNT(*) AS customer_count
-- FROM dbo.customers AS c
-- WHERE c.age >= 18 AND c.city IS NOT NULL
-- GROUP BY c.city
-- HAVING COUNT(*) > 1
-- ORDER BY customer_count DESC;`
        },
        extra: {
            caption: 'کلمات کلیدی DDL، DML و تراکنش',
            lang: 'sql',
            source: `-- DDL: ساخت جدول و ایندکس
CREATE TABLE suppliers (
    id INT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    city VARCHAR(50)
);

CREATE INDEX idx_suppliers_city ON suppliers (city);

-- DML: درج، ویرایش و حذف
INSERT INTO suppliers (id, name, city)
VALUES (1, 'Pars Supply', 'Tehran');

UPDATE suppliers
SET city = 'Shiraz'
WHERE id = 1;

DELETE FROM suppliers
WHERE id = 1;

-- تراکنش
BEGIN;
UPDATE suppliers SET city = 'Isfahan' WHERE id = 1;
-- اگر نتیجه درست بود: COMMIT; در غیر این صورت: ROLLBACK;
ROLLBACK;`
        },
        tip: 'نام ستون‌ها و جدول‌ها را انگلیسی، معنادار و غیررزرو انتخاب کنید؛ مثلاً orders به جای order و customer_name به جای name در جدول‌های مشترک. برای یافتن کلمات رزروشده هر پایگاه‌داده، مستندات همان موتور را ببینید.'
    },
    {
        id: 'sql-functions',
        num: '69',
        title: 'SQL Functions',
        group: 'SQL References',
        summary: 'توابع SQL برای محاسبه، دستکاری متن، کار با تاریخ و تبدیل نوع به کار می‌روند. علاوه بر توابع تجمعی، توابع تک‌مقداری (Scalar) روی هر ردیف جداگانه عمل می‌کنند و خروجی محاسبه‌شده می‌دهند.',
        points: [
            'توابع رشته‌ای: CONCAT برای الحاق، LENGTH/LEN برای طول، UPPER و LOWER برای حروف بزرگ و کوچک، SUBSTRING یا SUBSTR برای برش متن، TRIM/LTRIM/RTRIM برای حذف فاصله، REPLACE برای جایگزینی و LEFT/RIGHT در SQL Server و MySQL.',
            'توابع عددی: ROUND برای گرد کردن، ABS برای قدر مطلق، CEIL/CEILING و FLOOR برای گرد کردن به بالا/پایین، MOD یا % برای باقیمانده، POWER برای توان و SQRT برای جذر؛ نام بعضی توابع بین پایگاه‌داده‌ها متفاوت است.',
            'توابع تاریخ: CURRENT_DATE، CURRENT_TIMESTAMP، YEAR/MONTH/DAY، EXTRACT، DATEDIFF یا AGE برای تفاوت تاریخ و DATEADD/DATE_ADD/INTERVAL برای افزودن بازه زمانی.',
            'توابع NULL: COALESCE برای اولین مقدار غیرNULL و NULLIF برای تبدیل مقدار برابر به NULL؛ توابع اختصاصی مثل IFNULL (MySQL/SQLite)، ISNULL (SQL Server) و NVL (Oracle) نیز وجود دارند.',
            'توابع تبدیل نوع: CAST(value AS type) استاندارد است و CONVERT در SQL Server و MySQL شکل‌های اضافه دارد؛ برای فرمت تاریخ یا عدد در MySQL از DATE_FORMAT و FORMAT و در SQL Server از FORMAT و CONVERT با Style استفاده می‌شود.',
            'توابع شرطی: CASE استاندارد است؛ IIF در SQL Server و Access و IF در MySQL برای شرط‌های ساده وجود دارند، اما CASE قابل‌حمل‌تر و خواناتر است.',
            'تفاوت مهم: توابع تک‌مقداری به ازای هر ردیف یک خروجی می‌دهند و می‌توانند در SELECT و WHERE و ORDER BY بیایند؛ توابع تجمعی چند ردیف را به یک مقدار تبدیل می‌کنند و در WHERE مجاز نیستند.',
            'اعمال تابع روی ستون ایندکس‌دار در WHERE مثل WHERE YEAR(order_date) = 2026 معمولاً جلوی استفاده از ایندکس را می‌گیرد؛ در صورت امکان شرط را به بازه روی ستون خام تبدیل کنید.'
        ],
        table: {
            headers: ['دسته', 'نمونه استاندارد / رایج', 'نکته سازگاری'],
            rows: [
                ['رشته', 'CONCAT(a, b), UPPER(s), LOWER(s), TRIM(s), SUBSTRING(s, 1, 3)', 'طول رشته: LENGTH در MySQL/PG، LEN در SQL Server'],
                ['عدد', 'ROUND(x, 2), ABS(x), FLOOR(x), CEIL(x)', 'باقیمانده: MOD(a, b) یا %'],
                ['تاریخ', 'CURRENT_DATE, EXTRACT(YEAR FROM d)', 'افزودن روز: INTERVAL / DATE_ADD / DATEADD'],
                ['NULL', 'COALESCE(a, b), NULLIF(a, b)', 'IFNULL در MySQL/SQLite، ISNULL در SQL Server'],
                ['تبدیل نوع', 'CAST(x AS DECIMAL(10,2))', 'CONVERT در SQL Server/MySQL'],
                ['شرطی', 'CASE WHEN ... THEN ... ELSE ... END', 'IIF در SQL Server، IF در MySQL'],
                ['تجمعی', 'COUNT, SUM, AVG, MIN, MAX', 'در WHERE قابل استفاده نیست؛ همراه GROUP BY/HAVING']
            ]
        },
        code: {
            caption: 'توابع رشته‌ای، عددی و شرطی روی داده مشتریان و محصولات',
            lang: 'sql',
            source: `SELECT UPPER(TRIM(name)) AS clean_name,
       CONCAT(city, ' - ', name) AS label,
       LENGTH(TRIM(name)) AS name_length
FROM customers
WHERE city IS NOT NULL;

SELECT name,
       price,
       ROUND(price * 0.90, 2) AS price_with_10_percent_off,
       CASE
           WHEN price >= 10000000 THEN 'premium'
           ELSE 'regular'
       END AS price_group
FROM products
ORDER BY price DESC;`
        },
        extra: {
            caption: 'توابع تاریخ و NULL و تفاوت‌های پایگاه‌داده',
            lang: 'sql',
            source: `-- PostgreSQL / MySQL / Oracle: استخراج سال و نمایش NULL جایگزین
SELECT COALESCE(phone, 'ثبت نشده') AS phone_display,
       EXTRACT(YEAR FROM created_at) AS created_year
FROM customers;

-- MySQL: تفاوت تاریخ و افزودن بازه
SELECT DATEDIFF(CURDATE(), order_date) AS days_since_order,
       DATE_ADD(order_date, INTERVAL 7 DAY) AS delivery_due
FROM orders;

-- SQL Server: طول رشته، سال و افزودن روز
-- SELECT LEN(name) AS name_length,
--        YEAR(created_at) AS created_year,
--        DATEADD(day, 7, order_date) AS delivery_due
-- FROM dbo.orders;

-- SQLite: طول رشته و تاریخ
-- SELECT LENGTH(name) AS name_length,
--        strftime('%Y', created_at) AS created_year,
--        date(order_date, '+7 days') AS delivery_due
-- FROM orders;`
        },
        tip: 'برای کد قابل‌حمل بین MySQL، PostgreSQL و SQL Server تا حد امکان از توابع استاندارد مثل COALESCE، CAST، CASE و CURRENT_TIMESTAMP استفاده کنید و تفاوت‌ها را در لایه دسترسی داده یا مستندات پروژه مستند کنید.'
    },
    {
        id: 'sql-quick-reference',
        num: '70',
        title: 'SQL Quick Reference',
        group: 'SQL References',
        summary: 'این درس یک مرور سریع از دستورها، ترتیب بندها و الگوهای پرکاربرد SQL است تا هنگام نوشتن پرس‌وجو یا مطالعه کد، ساختار درست را سریع پیدا کنید.',
        points: [
            'ترتیب نوشتن SELECT: SELECT [DISTINCT] ستون‌ها FROM جدول [JOIN ... ON ...] [WHERE شرط] [GROUP BY ستون‌ها] [HAVING شرط گروه] [ORDER BY ستون [ASC|DESC]] [LIMIT عدد / TOP (عدد)]؛ هر بند باید در جای درست خود بنشیند.',
            'ترتیب منطقی اجرا: FROM و JOIN، سپس WHERE، سپس GROUP BY، سپس تجمیع و HAVING، سپس SELECT و DISTINCT، سپس ORDER BY و در آخر LIMIT/TOP. به همین دلیل نمی‌توان از نام مستعار SELECT در WHERE استفاده کرد.',
            'الگوی درج: INSERT INTO table (columns) VALUES (values); یا INSERT INTO table (columns) SELECT ...; برای چند ردیف، چند مجموعه VALUES را با کاما جدا کنید.',
            'الگوی ویرایش: UPDATE table SET column = value WHERE condition; هرگز WHERE را فراموش نکنید؛ UPDATE بدون WHERE همه ردیف‌ها را تغییر می‌دهد.',
            'الگوی حذف: DELETE FROM table WHERE condition; برای پاک‌کردن ساختار جدول از DROP TABLE و برای پاک‌کردن سریع همه ردیف‌ها با حفظ ساختار از TRUNCATE TABLE استفاده کنید.',
            'الگوی ساخت: CREATE TABLE table (columns, constraints); تغییر: ALTER TABLE table ADD/DROP/ALTER ...; حذف: DROP TABLE table;',
            'الگوی JOIN: SELECT ... FROM table1 AS a JOIN table2 AS b ON b.a_id = a.id; انواع رایج INNER JOIN، LEFT JOIN، RIGHT JOIN، FULL OUTER JOIN و CROSS JOIN هستند.',
            'الگوی تجمیع: SELECT group_column, COUNT(*) AS total FROM table WHERE condition GROUP BY group_column HAVING COUNT(*) > 1 ORDER BY total DESC;',
            'الگوی ترکیب نتیجه‌ها: SELECT ... UNION SELECT ... برای حذف تکراری‌ها، UNION ALL برای حفظ تکراری‌ها؛ تعداد و نوع ستون‌ها باید یکی باشد.',
            'برای محدودکردن ردیف‌ها: MySQL/PostgreSQL/SQLite از LIMIT n [OFFSET m]، SQL Server از TOP (n) یا OFFSET ... FETCH NEXT و Oracle (نسخه‌های جدید) از FETCH FIRST n ROWS ONLY استفاده می‌کنند.'
        ],
        table: {
            headers: ['کار', 'الگوی سریع'],
            rows: [
                ['خواندن ستون‌ها', 'SELECT col1, col2 FROM table WHERE condition ORDER BY col1 DESC;'],
                ['حذف تکراری‌ها', 'SELECT DISTINCT city FROM customers;'],
                ['درج ردیف', 'INSERT INTO table (col1, col2) VALUES (v1, v2);'],
                ['ویرایش امن', 'UPDATE table SET col1 = v1 WHERE id = 10;'],
                ['حذف امن', 'DELETE FROM table WHERE id = 10;'],
                ['ساخت جدول', 'CREATE TABLE table (id INT PRIMARY KEY, name VARCHAR(100) NOT NULL);'],
                ['تغییر جدول', 'ALTER TABLE table ADD COLUMN phone VARCHAR(20);'],
                ['اتصال جدول‌ها', 'SELECT ... FROM a JOIN b ON b.a_id = a.id;'],
                ['گروه‌بندی و فیلتر', 'SELECT status, COUNT(*) FROM orders GROUP BY status HAVING COUNT(*) > 2;'],
                ['ترکیب نتیجه‌ها', 'SELECT city FROM customers UNION ALL SELECT city FROM suppliers;'],
                ['محدودکردن خروجی', 'SELECT * FROM products ORDER BY price DESC LIMIT 10; -- TOP (10) در SQL Server'],
                ['پشتیبان‌گیری SQL Server', 'BACKUP DATABASE shop TO DISK = \'shop.bak\';'],
                ['ساخت ایندکس', 'CREATE INDEX idx_orders_customer ON orders (customer_id, order_date);']
            ]
        },
        code: {
            caption: 'الگوی کامل پرس‌وجوی تحلیلی با ترتیب درست بندها',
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
HAVING COALESCE(SUM(o.amount), 0) > 1000000
ORDER BY total_amount DESC
LIMIT 10;`
        },
        extra: {
            caption: 'الگوهای سریع DDL، DML و محدودکردن ردیف در SQL Server',
            lang: 'sql',
            source: `-- ساخت جدول با محدودیت‌های پایه
CREATE TABLE order_items (
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL CHECK (quantity > 0),
    unit_price DECIMAL(12, 2) NOT NULL,
    PRIMARY KEY (order_id, product_id),
    FOREIGN KEY (order_id) REFERENCES orders (id),
    FOREIGN KEY (product_id) REFERENCES products (id)
);

-- درج چندردیفی
INSERT INTO products (id, name, price)
VALUES (1, 'Laptop', 45000000),
       (2, 'Mouse', 800000);

-- SQL Server: TOP به جای LIMIT
SELECT TOP (10) name, price
FROM dbo.products
ORDER BY price DESC;

-- SQL Server 2012+: صفحه‌بندی با OFFSET/FETCH
SELECT name, price
FROM dbo.products
ORDER BY price DESC
OFFSET 0 ROWS FETCH NEXT 10 ROWS ONLY;`
        },
        tip: 'این درس را مثل برگه تقلب استفاده کنید، اما ترتیب بندها را با تمرین حفظ کنید: FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT/TOP. بیشتر خطاهای نحوی از جابه‌جا شدن همین ترتیب می‌آید.'
    },
    {
        id: 'sql-certificate',
        num: '71',
        title: 'SQL Certificate',
        group: 'SQL Certification',
        summary: 'مدرک SQL (SQL Certificate) نشان‌دهنده تسلط شما بر مفاهیم پایه و میانی پایگاه‌داده، نوشتن پرس‌وجو و طراحی جدول است. این درس مسیر آماده‌سازی، ساختار آزمون‌ها و چک‌لیست مهارت‌های لازم را مرور می‌کند.',
        points: [
            'ارائه‌دهندگان مختلفی مثل W3Schools، Microsoft، Oracle، PostgreSQL و پلتفرم‌های آموزشی آنلاین آزمون SQL دارند؛ سطح، هزینه، اعتبار و زبان هر کدام متفاوت است. قبل از ثبت‌نام، سرفصل و نمونه سؤال همان آزمون را دقیق بررسی کنید.',
            'آزمون‌های پایه معمولاً روی SELECT، WHERE، ORDER BY، JOINها، GROUP BY، HAVING، INSERT/UPDATE/DELETE، CREATE TABLE و محدودیت‌ها تمرکز دارند؛ آزمون‌های حرفه‌ای‌تر ایندکس، بهینه‌سازی، تراکنش، ROLLBACK/COMMIT و امنیت را هم می‌سنجند.',
            'برای آماده‌سازی، هر مفهوم را با کد اجرا کنید: یک پایگاه‌داده نمونه با جدول‌های customers و orders بسازید، داده وارد کنید و پرس‌وجوهای درس‌های قبل را از روی خروجی واقعی تمرین کنید.',
            'سؤال‌های سناریومحور مهم‌ترند: مثلاً «مشتریانی که هیچ سفارشی ندارند»، «جمع فروش هر ماه»، «پیدا کردن ردیف‌های یتیم» یا «بیشترین فروش هر شهر». برای هر سناریو، قبل از نوشتن کد، خروجی مورد انتظار را روی کاغذ بنویسید.',
            'در آزمون‌های عملی زمان‌بندی مهم است: ابتدا صورت سؤال را با دقت بخوانید و نوع JOIN، شرط NULL و سطح تجمیع را مشخص کنید. برای JOINهای چندجدولی از Alias استفاده کنید و ORDER BY/LIMIT را در جای درست بنویسید.',
            'هنگام تمرین، فقط نتیجه درست کافی نیست؛ باید بتوانید دلیل نادرست بودن یک پرس‌وجو را توضیح دهید: استفاده از WHERE به جای HAVING، فراموشی GROUP BY، COUNT(column) در برابر COUNT(*)، LEFT JOIN با شرط در WHERE، یا NOT IN در حضور NULL.',
            'مدرک برای غربالگری رزومه مفید است، اما جایگزین نمونه‌کار و پروژه واقعی نمی‌شود. یک پروژه کوچک شامل طراحی Schema، ساخت جدول‌ها، نوشتن پرس‌وجوهای گزارشی و بهینه‌سازی یک پرس‌وجوی کند را در کنار مدرک آماده کنید.',
            'قبل از ثبت‌نام، تاریخ انقضا، امکان آزمون مجدد، تعداد تلاش‌ها، هزینه و پشتیبانی زبان را بررسی کنید؛ بعضی مدارک چند سال اعتبار دارند و بعضی دائمی هستند.'
        ],
        steps: [
            'سطح آزمون و سرفصل رسمی آن را از وب‌سایت ارائه‌دهنده بردارید.',
            'درس‌های ۱ تا ۶۶ همین دوره را با اجرای کد تمرین کنید و جدول‌های نمونه بسازید.',
            'چک‌لیست موضوعات را با پرس‌وجوهای واقعی تست کنید و اشتباه‌ها را در یک فهرست بنویسید.',
            'چند آزمون آزمایشی با محدودیت زمان و بدون جستجو در اینترنت بدهید.',
            'قبل از آزمون اصلی، محیط آزمون، قوانین تقلب و تجهیزات موردنیاز را بررسی کنید.'
        ],
        table: {
            headers: ['مهارت', 'سطح مورد انتظار در آزمون', 'تمرین پیشنهادی'],
            rows: [
                ['SELECT و WHERE', 'فیلتر، مرتب‌سازی، DISTINCT و عملگرها', 'گزارش مشتریان یک شهر با شرط سنی'],
                ['JOINها', 'INNER، LEFT، RIGHT، SELF و شرط ON', 'سفارش‌ها همراه نام مشتری و مشتریان بدون سفارش'],
                ['تجمیع', 'COUNT/SUM/AVG با GROUP BY و HAVING', 'جمع فروش هر وضعیت سفارش'],
                ['زیرپرس‌وجو', 'EXISTS، IN، ANY، ALL و زیرپرس‌وجوی همبسته', 'مشتریان دارای سفارش پرداخت‌شده'],
                ['DML و DDL', 'INSERT/UPDATE/DELETE و CREATE/ALTER/DROP TABLE', 'ساخت جدول سفارش با کلید خارجی'],
                ['محدودیت‌ها', 'PRIMARY KEY، FOREIGN KEY، UNIQUE، CHECK، DEFAULT', 'تعریف جدول order_items'],
                ['ترکیب و شرط', 'UNION، UNION ALL، CASE و NULL Functions', 'ترکیب شهر مشتریان و تأمین‌کنندگان'],
                ['کارایی و امنیت', 'ایندکس، EXPLAIN و پارامترسازی', 'ساخت ایندکس و پرس‌وجوی پارامتری']
            ]
        },
        code: {
            caption: 'آزمون خودارزیابی: پرس‌وجوی مشتریان تهران با بیش از یک سفارش پرداخت‌شده',
            lang: 'sql',
            source: `SELECT c.id AS customer_id,
       c.name AS customer_name,
       COUNT(o.id) AS paid_order_count,
       SUM(o.amount) AS total_paid
FROM customers AS c
INNER JOIN orders AS o
    ON o.customer_id = c.id
   AND o.status = 'paid'
WHERE c.city = 'Tehran'
GROUP BY c.id, c.name
HAVING COUNT(o.id) > 1
ORDER BY total_paid DESC;

-- سؤال تمرینی دوم: شهرهایی که هیچ مشتری‌ای ندارند را از جدول cities پیدا کنید
-- (با LEFT JOIN و شرط IS NULL یا NOT EXISTS)`
        },
        extra: {
            caption: 'پرس‌وجوی تحلیلی برای نمونه‌کار: فروش ماهانه و سهم شهرها',
            lang: 'sql',
            source: `SELECT c.city,
       EXTRACT(YEAR FROM o.order_date) AS sales_year,
       EXTRACT(MONTH FROM o.order_date) AS sales_month,
       COUNT(*) AS order_count,
       SUM(o.amount) AS total_sales
FROM orders AS o
INNER JOIN customers AS c ON c.id = o.customer_id
WHERE o.status = 'paid'
GROUP BY c.city,
         EXTRACT(YEAR FROM o.order_date),
         EXTRACT(MONTH FROM o.order_date)
ORDER BY sales_year DESC, sales_month DESC, total_sales DESC;

-- در SQL Server به جای EXTRACT از YEAR() و MONTH() استفاده کنید.`
        },
        tip: 'مدرک را هدف نهایی ندانید؛ هدف اصلی توانایی نوشتن پرس‌وجوی درست، خوانا و قابل تست است. اگر هر درس را با کد اجراشده و یک پروژه کوچک تمرین کنید، هم آزمون آسان‌تر می‌شود و هم مهارت واقعی‌تان محکم‌تر خواهد بود.'
    }
);
