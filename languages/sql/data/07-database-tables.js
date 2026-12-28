COURSE_LESSONS.push(
    {
        id: 'sql-create-database',
        num: '46',
        title: 'SQL CREATE DATABASE',
        group: 'SQL Database Management',
        summary: 'دستور CREATE DATABASE یک پایگاه‌داده جدید در نمونه (Instance) پایگاه‌داده می‌سازد. پایگاه‌داده ظرف جدول‌ها، نماها، رویه‌ها، کاربران و تنظیمات است.',
        points: [
            'ساختار پایه: CREATE DATABASE database_name; نام پایگاه‌داده باید در آن نمونه یکتا باشد و بهتر است فقط از حروف کوچک انگلیسی، عدد و زیرخط تشکیل شود.',
            'برای ساخت پایگاه‌داده به مجوز مناسب نیاز دارید؛ در SQL Server نقش dbcreator یا sysadmin و در MySQL مجوز CREATE روی سرور لازم است.',
            'در MySQL می‌توان مجموعه کاراکتر و Collation را مشخص کرد: CREATE DATABASE shop CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci; برای متن فارسی و ایموجی، utf8mb4 انتخاب مناسبی است.',
            'در PostgreSQL می‌توان Encoding، Collation و Template را تعیین کرد؛ اگر مشخص نشود از تنظیمات نمونه استفاده می‌شود.',
            'برخلاف جدول‌ها، CREATE DATABASE در بسیاری از پایگاه‌داده‌ها قابل بازگشت با ROLLBACK نیست و در MySQL باعث Commit ضمنی می‌شود؛ پس نام و تنظیمات را قبل از اجرا بررسی کنید.',
            'پس از ساخت باید به پایگاه‌داده متصل شوید: در MySQL و SQL Server با USE shop;، در PostgreSQL در psql با \\c shop و در برنامه‌ها با تغییر نام پایگاه‌داده در Connection String.',
            'در SQLite مفهوم CREATE DATABASE وجود ندارد؛ پایگاه‌داده همان یک فایل است و با باز کردن مسیر فایل مثل shop.db ساخته می‌شود.',
            'در محیط ابری ممکن است ساخت پایگاه‌داده از طریق پنل مدیریت یا سرویس مدیریت‌شده انجام شود و دسترسی مستقیم CREATE DATABASE نداشته باشید.'
        ],
        table: {
            headers: ['پایگاه‌داده', 'ساخت پایگاه‌داده', 'اتصال/انتخاب'],
            rows: [
                ['MySQL', 'CREATE DATABASE shop;', 'USE shop;'],
                ['PostgreSQL', 'CREATE DATABASE shop;', '\\c shop در psql'],
                ['SQL Server', 'CREATE DATABASE shop;', 'USE shop;'],
                ['Oracle', 'پایگاه‌داده با ابزار DBCA یا CREATE DATABASE', 'اتصال با نام سرویس'],
                ['SQLite', 'باز کردن فایل shop.db', 'همان فایل پایگاه‌داده است']
            ]
        },
        code: {
            caption: 'ساخت پایگاه‌داده فروشگاه در MySQL',
            lang: 'sql',
            source: `CREATE DATABASE shop
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE shop;

SELECT DATABASE() AS current_database;`
        },
        extra: {
            caption: 'نمونه PostgreSQL، SQL Server و SQLite',
            lang: 'sql',
            source: `-- PostgreSQL
CREATE DATABASE shop
WITH ENCODING 'UTF8';

-- SQL Server (بررسی وجود قبل از ساخت)
IF DB_ID('shop') IS NULL
BEGIN
    CREATE DATABASE shop;
END;

USE shop;

-- SQLite: با ابزار خط فرمان یا کد برنامه فایل را باز کنید
-- sqlite3 shop.db`
        },
        tip: 'برای متن فارسی، Collation و Encoding را از ابتدا درست انتخاب کنید؛ تغییر Collation بعد از انباشته‌شدن داده‌ها می‌تواند پرنکلفت و پرریسک باشد.'
    },
    {
        id: 'sql-drop-database',
        num: '47',
        title: 'SQL DROP DATABASE',
        group: 'SQL Database Management',
        summary: 'دستور DROP DATABASE کل پایگاه‌داده را همراه همه جدول‌ها، داده‌ها، نماها و اشیای درون آن برای همیشه حذف می‌کند. این عملیات برگشت‌ناپذیر است و باید با احتیاط بسیار انجام شود.',
        points: [
            'ساختار: DROP DATABASE database_name; در MySQL و PostgreSQL می‌توان از IF EXISTS استفاده کرد تا اگر پایگاه‌داده وجود نداشت خطا ندهد.',
            'حذف پایگاه‌داده همه اشیای درون آن را پاک می‌کند؛ بازگرداندن آن فقط از طریق نسخه پشتیبان یا Snapshot امکان‌پذیر است.',
            'در PostgreSQL نمی‌توان پایگاه‌داده فعلی یا پایگاه‌داده‌ای که اتصال فعال دارد را حذف کرد؛ باید ابتدا اتصال‌ها را ببندید یا از ابزارهایی مثل dropdb استفاده کنید.',
            'در SQL Server اگر پایگاه‌داده در حال استفاده باشد، DROP DATABASE خطا می‌دهد؛ می‌توان با ALTER DATABASE ... SET SINGLE_USER WITH ROLLBACK IMMEDIATE اتصال‌ها را قطع کرد، اما این کار کاربران فعال را بیرون می‌کند.',
            'در MySQL حذف پایگاه‌داده‌ای که در حال استفاده است معمولاً مجاز است، اما همه جدول‌ها از دست می‌روند و برنامه‌های متصل خطا می‌گیرند.',
            'در SQLite دستور DROP DATABASE وجود ندارد؛ حذف پایگاه‌داده یعنی حذف فایل پایگاه‌داده از سیستم‌عامل یا حذف جدول‌ها به‌صورت جداگانه.',
            'به‌جای حذف فوری در محیط عملیاتی، ابتدا پایگاه‌داده را غیرفعال یا Rename کنید، مدتی صبر کنید، از نسخه پشتیبان تست‌شده مطمئن شوید و سپس حذف نهایی را انجام دهید.',
            'برای حذف نیاز به مجوز سطح بالا دارید (مثل DROP در MySQL یا dbcreator/sysadmin در SQL Server)؛ این مجوز را به کاربران عادی ندهید.'
        ],
        steps: [
            'بررسی کنید پایگاه‌داده واقعاً همان پایگاه‌داده هدف است و در محیط تولیدی نیست.',
            'نسخه پشتیبان کامل تهیه کنید و یک بار بازیابی آن را روی محیط آزمایشی تست کنید.',
            'برنامه‌ها و کاربران متصل به پایگاه‌داده را شناسایی و متوقف کنید.',
            'در صورت نیاز پایگاه‌داده را Rename یا غیرفعال کنید و مدتی صبر کنید.',
            'دستور DROP DATABASE را اجرا کنید و حذف را از فهرست پایگاه‌داده‌ها تأیید کنید.'
        ],
        code: {
            caption: 'حذف پایگاه‌داده در MySQL و PostgreSQL',
            lang: 'sql',
            source: `-- MySQL / PostgreSQL
DROP DATABASE IF EXISTS shop;

-- MySQL: بررسی فهرست پایگاه‌داده‌ها
SHOW DATABASES;

-- PostgreSQL: بررسی فهرست پایگاه‌داده‌ها
SELECT datname FROM pg_database;`
        },
        extra: {
            caption: 'حذف پایگاه‌داده در SQL Server با قطع اتصال‌ها',
            lang: 'sql',
            source: `-- هشدار: اتصال کاربران فعال قطع می‌شود
ALTER DATABASE shop
SET SINGLE_USER
WITH ROLLBACK IMMEDIATE;

DROP DATABASE shop;

-- SQLite: حذف فایل پایگاه‌داده از سیستم‌عامل
-- Windows: del shop.db
-- Linux/macOS: rm shop.db`
        },
        tip: 'هیچ‌وقت DROP DATABASE را به‌صورت آزمایشی روی پایگاه‌داده واقعی اجرا نکنید؛ اگر فقط می‌خواهید داده‌ها را پاک کنید، حذف جدول‌ها یا DELETE کنترل‌شده گزینه‌های کم‌خطرتری هستند.'
    },
    {
        id: 'sql-backup-database',
        num: '48',
        title: 'SQL BACKUP DATABASE',
        group: 'SQL Database Management',
        summary: 'پشتیبان‌گیری (Backup) از پایگاه‌داده نسخه‌ای قابل بازیابی از داده‌ها و ساختار آن می‌سازد تا در برابر حذف اشتباه، خرابی سخت‌افزار، حمله یا خطای برنامه محافظت شود. هر پایگاه‌داده ابزار و دستور مخصوص خود را دارد.',
        points: [
            'در SQL Server دستور BACKUP DATABASE database_name TO DISK = \'path.bak\'; یک نسخه پشتیبان کامل (Full) می‌سازد؛ بازیابی با RESTORE DATABASE انجام می‌شود.',
            'پشتیبان‌گیری کامل همه داده‌ها را کپی می‌کند؛ پشتیبان دیفرانسیل تغییرات نسبت به آخرین Full را ذخیره می‌کند و پشتیبان لاگ تراکنش تغییرات را برای بازیابی نقطه‌ای (Point-in-Time) نگه می‌دارد.',
            'در MySQL ابزار mysqldump برای پشتیبان منطقی به کار می‌رود؛ گزینه --single-transaction برای جدول‌های InnoDB پشتیبان سازگار بدون قفل‌کردن طولانی می‌گیرد و --routines --triggers اشیای برنامه‌ای را هم شامل می‌شود.',
            'در PostgreSQL ابزار pg_dump با فرمت سفارشی -Fc پشتیبان می‌گیرد و pg_restore آن را بازیابی می‌کند؛ برای پشتیبان فیزیکی و بازیابی نقطه‌ای معمولاً pg_basebackup و آرشیو WAL استفاده می‌شود.',
            'در SQLite می‌توان از دستور .backup در ابزار خط فرمان یا VACUUM INTO \'backup.db\' استفاده کرد؛ کپی‌کردن فایل هنگام نوشتن فعال ممکن است پشتیبان ناسازگار بدهد.',
            'پشتیبان باید در محیطی جدا از سرور اصلی (Offsite یا ابری) و در صورت نیاز رمزگذاری‌شده نگهداری شود؛ پشتیبان روی همان دیسک در برابر خرابی دیسک محافظت نمی‌کند.',
            'فقط گرفتن پشتیبان کافی نیست؛ باید بازیابی (Restore) را به‌طور دوره‌ای روی محیط آزمایشی تمرین کنید و از سالم‌بودن فایل و کامل بودن آن مطمئن شوید.',
            'در سرویس‌های مدیریت‌شده ابری معمولاً پشتیبان‌گیری خودکار، Snapshot و بازیابی نقطه‌ای قابل تنظیم است؛ سیاست نگهداری و زمان‌بندی را بررسی کنید.',
            'رمز عبور و کلید رمزنگاری را داخل اسکریپت یا مخزن کد قرار ندهید؛ از متغیر محیطی، فایل محافظت‌شده یا مدیر اسرار استفاده کنید.'
        ],
        table: {
            headers: ['پایگاه‌داده', 'پشتیبان‌گیری', 'بازیابی'],
            rows: [
                ['SQL Server', 'BACKUP DATABASE shop TO DISK = \'shop.bak\'', 'RESTORE DATABASE shop FROM DISK = \'shop.bak\''],
                ['MySQL', 'mysqldump --single-transaction shop > shop.sql', 'mysql shop < shop.sql'],
                ['PostgreSQL', 'pg_dump -Fc shop > shop.dump', 'pg_restore -d shop_new shop.dump'],
                ['SQLite', '.backup shop_backup.db یا VACUUM INTO', 'کپی فایل پشتیبان به مسیر جدید'],
                ['مدیریت‌شده ابری', 'پشتیبان خودکار / Snapshot', 'بازیابی از پنل یا API']
            ]
        },
        code: {
            caption: 'پشتیبان کامل در SQL Server',
            lang: 'sql',
            source: `BACKUP DATABASE shop
TO DISK = 'C:\\backups\\shop_full_2026-01-15.bak'
WITH FORMAT,
     NAME = 'shop full backup',
     STATS = 10;

-- بررسی فایل‌های پشتیبان موجود در همان پایگاه‌داده
RESTORE VERIFYONLY
FROM DISK = 'C:\\backups\\shop_full_2026-01-15.bak';`
        },
        extra: {
            caption: 'پشتیبان‌گیری MySQL، PostgreSQL و SQLite از خط فرمان',
            lang: 'bash',
            source: `# MySQL: پشتیبان منطقی سازگار برای InnoDB
mysqldump -u backup_user -p --single-transaction --routines --triggers shop > shop_backup.sql

# PostgreSQL: فرمت سفارشی برای pg_restore
pg_dump -U backup_user -Fc shop > shop_backup.dump
pg_restore -U admin_user -d shop_new shop_backup.dump

# SQLite: در ابزار sqlite3
sqlite3 shop.db ".backup 'shop_backup.db'"

# SQLite 3.27+ : پشتیبان سازگار با VACUUM INTO
sqlite3 shop.db "VACUUM INTO 'shop_backup.db';"`
        },
        tip: 'پشتیبان بدون تست بازیابی ارزش کمی دارد؛ حداقل دوره‌ای یک بار فایل پشتیبان را روی محیط جداگانه بازیابی کنید و صحت داده‌ها و زمان بازیابی را اندازه بگیرید.'
    },
    {
        id: 'sql-create-table',
        num: '49',
        title: 'SQL CREATE TABLE',
        group: 'SQL Table Management',
        summary: 'دستور CREATE TABLE یک جدول جدید با ستون‌ها، نوع داده‌ها و محدودیت‌ها می‌سازد. طراحی درست جدول از همان ابتدا، کیفیت داده و کارایی پرس‌وجوها را تعیین می‌کند.',
        points: [
            'ساختار پایه: CREATE TABLE table_name (column1 TYPE constraints, column2 TYPE constraints, ...); هر ستون نام، نوع داده و در صورت نیاز محدودیت دارد.',
            'محدودیت‌های رایج: PRIMARY KEY برای شناسه یکتا، NOT NULL برای اجباری‌بودن مقدار، UNIQUE برای یکتایی، CHECK برای اعتبارسنجی، DEFAULT برای مقدار پیش‌فرض و FOREIGN KEY برای ارتباط با جدول دیگر.',
            'نام ستون‌ها را معنادار و کوتاه انتخاب کنید؛ از کلمات رزروشده مثل order، group یا select بدون نقل‌قول استفاده نکنید. نام جدول‌ها معمولاً جمع و انگلیسی مثل customers نوشته می‌شود.',
            'نوع داده را دقیق انتخاب کنید: INT برای شناسه، VARCHAR برای متن با طول محدود، DECIMAL برای پول، DATE یا TIMESTAMP برای تاریخ و زمان و BOOLEAN برای true/false (در پایگاه‌داده‌هایی که پشتیبانی می‌کنند).',
            'در MySQL، PostgreSQL و SQLite می‌توان از CREATE TABLE IF NOT EXISTS استفاده کرد تا در صورت وجود جدول خطا ندهد؛ SQL Server این عبارت را مستقیم ندارد و باید وجود جدول را با OBJECT_ID بررسی کرد.',
            'ساخت جدول در MySQL باعث Commit ضمنی می‌شود، اما در PostgreSQL داخل تراکنش قابل بازگشت است؛ این تفاوت را در Migrationها در نظر بگیرید.',
            'جدول‌های موقت با CREATE TEMPORARY TABLE (یا #temp در SQL Server) فقط در جلسه فعلی یا تا زمان حذف دستی باقی می‌مانند و برای گزارش‌های میانی مفیدند.',
            'برای ارتباط جدول‌ها، کلید اصلی جدول والد را در جدول فرزند به عنوان FOREIGN KEY تعریف کنید؛ مثال orders.customer_id به customers.id اشاره می‌کند.'
        ],
        table: {
            headers: ['ستون', 'نوع نمونه', 'محدودیت', 'دلیل'],
            rows: [
                ['id', 'INT', 'PRIMARY KEY', 'شناسه یکتای هر مشتری'],
                ['name', 'VARCHAR(100)', 'NOT NULL', 'نام مشتری نباید خالی باشد'],
                ['city', 'VARCHAR(50)', 'DEFAULT \'Tehran\'', 'مقدار پیش‌فرض شهر'],
                ['age', 'INT', 'CHECK (age >= 0)', 'سن منفی مجاز نیست'],
                ['email', 'VARCHAR(255)', 'UNIQUE', 'ایمیل تکراری مجاز نیست'],
                ['created_at', 'TIMESTAMP', 'DEFAULT CURRENT_TIMESTAMP', 'زمان ثبت ردیف']
            ]
        },
        code: {
            caption: 'ساخت جدول customers با محدودیت‌های پایه',
            lang: 'sql',
            source: `CREATE TABLE customers (
    id INT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    city VARCHAR(50) DEFAULT 'Tehran',
    age INT CHECK (age >= 0),
    email VARCHAR(255) UNIQUE,
    phone VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- در MySQL / PostgreSQL / SQLite می‌توانید IF NOT EXISTS را اضافه کنید
-- CREATE TABLE IF NOT EXISTS customers ( ... );`
        },
        extra: {
            caption: 'ساخت جدول orders با کلید خارجی به customers',
            lang: 'sql',
            source: `CREATE TABLE orders (
    id INT PRIMARY KEY,
    customer_id INT NOT NULL,
    amount DECIMAL(12, 2) NOT NULL CHECK (amount >= 0),
    order_date DATE NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'pending',
    CONSTRAINT fk_orders_customer
        FOREIGN KEY (customer_id)
        REFERENCES customers (id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE
);`
        },
        tip: 'برای پول از FLOAT استفاده نکنید؛ DECIMAL یا NUMERIC دقت دقیق را حفظ می‌کند. برای شناسه‌ها هم INT یا BIGINT با PRIMARY KEY انتخاب استاندارد است.'
    },
    {
        id: 'sql-drop-table',
        num: '50',
        title: 'SQL DROP TABLE',
        group: 'SQL Table Management',
        summary: 'دستور DROP TABLE جدول را با تمام داده‌ها، ایندکس‌ها، تریگرها و مجوزهایش برای همیشه حذف می‌کند. این دستور با DELETE و TRUNCATE تفاوت اساسی دارد.',
        points: [
            'ساختار: DROP TABLE table_name; برای جلوگیری از خطا در صورت نبود جدول از DROP TABLE IF EXISTS table_name; استفاده کنید (در MySQL، PostgreSQL و SQLite).',
            'DROP TABLE هم داده و هم ساختار جدول را حذف می‌کند؛ بعد از آن دیگر نمی‌توانید از جدول SELECT بگیرید یا ردیف جدید درج کنید.',
            'اگر جدول دیگری با FOREIGN KEY به جدول شما ارجاع دهد، حذف جدول ممکن است خطا بدهد؛ ابتدا جدول فرزند یا محدودیت کلید خارجی را حذف/تغییر دهید.',
            'برای حذف چند جدول مرتبط، ترتیب مهم است: اول جدول فرزند مثل order_items و orders، سپس جدول والد مثل customers. می‌توانید چند جدول را با کاما در یک دستور حذف کنید.',
            'در PostgreSQL و بعضی پایگاه‌داده‌ها می‌توان از CASCADE استفاده کرد تا اشیای وابسته هم حذف شوند، اما این کار خطرناک است و در SQL Server و MySQL به شکل استاندارد پشتیبانی نمی‌شود.',
            'DROP TABLE یک دستور DDL است؛ در PostgreSQL تراکنشی است و می‌تواند ROLLBACK شود، اما در MySQL معمولاً Commit ضمنی دارد. در هر حال قبل از اجرا پشتیبان بگیرید.',
            'تفاوت با DELETE: DELETE فقط ردیف‌ها را پاک می‌کند و جدول باقی می‌ماند. تفاوت با TRUNCATE: TRUNCATE همه ردیف‌ها را سریع پاک می‌کند اما ساختار جدول باقی می‌ماند و مجوزها و ایندکس‌ها حفظ می‌شوند.',
            'برای حذف جدول به مجوز DROP روی آن جدول و پایگاه‌داده نیاز دارید؛ این مجوز را به همه کاربران برنامه ندهید.'
        ],
        table: {
            headers: ['دستور', 'داده‌ها', 'ساختار جدول', 'ایندکس‌ها و مجوزها', 'قابل بازگشت در PostgreSQL'],
            rows: [
                ['DELETE FROM table WHERE ...', 'ردیف‌های انتخابی', 'باقی می‌ماند', 'حفظ می‌شوند', 'بله'],
                ['TRUNCATE TABLE table', 'همه ردیف‌ها', 'باقی می‌ماند', 'معمولاً حفظ می‌شوند', 'بله'],
                ['DROP TABLE table', 'همه ردیف‌ها', 'حذف می‌شود', 'حذف می‌شوند', 'بله'],
                ['DROP TABLE IF EXISTS table', 'همه ردیف‌ها', 'حذف می‌شود', 'حذف می‌شوند', 'بله']
            ]
        },
        code: {
            caption: 'حذف جدول‌های موقت یا قدیمی با ترتیب درست',
            lang: 'sql',
            source: `-- اول جدول‌های فرزند که FOREIGN KEY دارند
DROP TABLE IF EXISTS order_items;
DROP TABLE IF EXISTS orders;

-- سپس جدول‌های والد
DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS customers;`
        },
        extra: {
            caption: 'حذف چند جدول در یک دستور و بررسی وجود جدول',
            lang: 'sql',
            source: `-- MySQL / PostgreSQL / SQLite
DROP TABLE IF EXISTS order_items, orders;

-- SQL Server: بررسی وجود جدول قبل از حذف
IF OBJECT_ID('dbo.orders', 'U') IS NOT NULL
BEGIN
    DROP TABLE dbo.orders;
END;

-- MySQL / PostgreSQL: حذف جدول و اشیای وابسته (با احتیاط)
-- DROP TABLE customers CASCADE;`
        },
        tip: 'قبل از DROP TABLE مطمئن شوید جدول واقعاً قابل حذف است و نسخه پشتیبان دارید؛ اگر فقط می‌خواهید داده‌ها را پاک کنید، DELETE یا TRUNCATE را بررسی کنید.'
    },
    {
        id: 'sql-alter-table',
        num: '51',
        title: 'SQL ALTER TABLE',
        group: 'SQL Table Management',
        summary: 'دستور ALTER TABLE ساختار جدول موجود را تغییر می‌دهد: افزودن یا حذف ستون، تغییر نوع داده، تغییر نام ستون یا جدول و افزودن یا حذف محدودیت‌ها.',
        points: [
            'افزودن ستون: ALTER TABLE customers ADD COLUMN phone VARCHAR(20); در MySQL، PostgreSQL و SQLite؛ در SQL Server کلمه COLUMN را نمی‌نویسند: ALTER TABLE customers ADD phone VARCHAR(20);',
            'حذف ستون: ALTER TABLE customers DROP COLUMN phone; تمام داده‌های آن ستون از بین می‌رود و در SQLite فقط از نسخه 3.35 به بعد پشتیبانی می‌شود.',
            'تغییر نوع داده: در PostgreSQL از ALTER COLUMN age TYPE BIGINT; در SQL Server از ALTER COLUMN age BIGINT; و در MySQL از MODIFY COLUMN age BIGINT; استفاده می‌شود.',
            'تغییر نام ستون و جدول بین پایگاه‌داده‌ها متفاوت است: PostgreSQL و MySQL 8+ از RENAME COLUMN استفاده می‌کنند، SQL Server دستور sp_rename دارد و SQLite از نسخه 3.25 به بعد RENAME COLUMN را پشتیبانی می‌کند.',
            'افزودن محدودیت: ALTER TABLE orders ADD CONSTRAINT chk_amount CHECK (amount >= 0); نام‌گذاری محدودیت‌ها باعث می‌شود بعداً حذف یا تغییر آن ساده‌تر باشد.',
            'حذف محدودیت در PostgreSQL و SQL Server با DROP CONSTRAINT name; است؛ در MySQL برای CHECK از DROP CHECK و برای کلید خارجی از DROP FOREIGN KEY و برای UNIQUE از DROP INDEX استفاده می‌شود (نسخه‌ها ممکن است متفاوت باشند).',
            'افزودن ستون NOT NULL به جدولی که داده دارد بدون DEFAULT ممکن است خطا بدهد یا در برخی پایگاه‌داده‌ها مقدار پیش‌فرض بگیرد؛ ابتدا ستون را nullable اضافه کنید، داده‌ها را پر کنید و بعد NOT NULL را اعمال کنید.',
            'ALTER TABLE روی جدول‌های بزرگ ممکن است قفل ایجاد کند، زمان ببرد یا در حین تغییر نوع داده، داده را قطع/تبدیل کند؛ در محیط عملیاتی ابتدا پشتیبان بگیرید و روی کپی جدول آزمایش کنید.'
        ],
        steps: [
            'ساختار فعلی جدول را با DESCRIBE، \\d یا ابزار مدیریتی بررسی کنید.',
            'پشتیبان بگیرید و تغییر را روی جدول آزمایشی اجرا کنید.',
            'اگر ستون NOT NULL اضافه می‌کنید، اول با DEFAULT یا مقداردهی مرحله‌ای داده‌ها را آماده کنید.',
            'دستور ALTER TABLE مناسب پایگاه‌داده خود را اجرا کنید.',
            'ساختار جدید و داده‌ها را با SELECT و ابزار مدیریتی بررسی کنید.'
        ],
        code: {
            caption: 'افزودن ستون و محدودیت به جدول customers',
            lang: 'sql',
            source: `ALTER TABLE customers
ADD COLUMN phone VARCHAR(20);

ALTER TABLE customers
ADD CONSTRAINT chk_customers_age CHECK (age >= 0);

-- حذف ستون در MySQL / PostgreSQL / SQLite 3.35+
ALTER TABLE customers
DROP COLUMN phone;`
        },
        extra: {
            caption: 'تفاوت‌های نحوی در SQL Server، PostgreSQL و MySQL',
            lang: 'sql',
            source: `-- SQL Server: افزودن ستون بدون کلمه COLUMN
ALTER TABLE dbo.customers
ADD mobile VARCHAR(20) NULL;

-- PostgreSQL: تغییر نوع داده
ALTER TABLE customers
ALTER COLUMN age TYPE BIGINT;

-- MySQL: تغییر نوع داده
ALTER TABLE customers
MODIFY COLUMN age BIGINT;

-- PostgreSQL: تغییر نام ستون
ALTER TABLE customers
RENAME COLUMN mobile TO phone;

-- SQL Server: تغییر نام ستون
EXEC sp_rename 'dbo.customers.mobile', 'phone', 'COLUMN';`
        },
        tip: 'قبل از حذف ستون یا تغییر نوع داده، وابستگی‌ها (نماها، رویه‌ها، ایندکس‌ها و کد برنامه) را جستجو کنید؛ حذف ستون می‌تواند برنامه‌ها را از کار بیندازد.'
    }
);
