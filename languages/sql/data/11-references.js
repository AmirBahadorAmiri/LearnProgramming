COURSE_LESSONS.push(
    {
        id: 'sql-certificate',
        num: '67',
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
    },
    {
        id: 'sql-data-types',
        num: '68',
        title: 'SQL Data Types',
        group: 'SQL Data Types Reference',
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
        num: '69',
        title: 'SQL Keywords',
        group: 'SQL Keywords Reference',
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
    }
);
