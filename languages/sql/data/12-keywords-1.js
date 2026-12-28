COURSE_LESSONS.push(
    {
        id: 'sql-keyword-add',
        num: '70',
        title: 'ADD',
        group: 'SQL Keyword Reference',
        summary: 'ADD یک کلمهٔ کلیدی در دستور ALTER TABLE است که برای افزودن ستون جدید یا افزودن یک محدودیت (Constraint) به جدول موجود استفاده می‌شود. خود ADD به‌تنهایی دستور کامل نیست و همیشه همراه ALTER TABLE می‌آید.',
        points: [
            'افزودن ستون: ALTER TABLE table_name ADD column_name data_type [constraints]; در MySQL نوشتن ADD COLUMN رایج‌تر و صریح‌تر است.',
            'برای افزودن محدودیت نام‌دار از ALTER TABLE table_name ADD CONSTRAINT constraint_name ... استفاده کنید؛ مثلاً UNIQUE، CHECK یا FOREIGN KEY.',
            'ستون جدید به ردیف‌های موجود مقدار NULL می‌دهد، مگر DEFAULT تعریف کنید یا NOT NULL همراه DEFAULT باشد؛ در غیر این صورت افزودن ستون NOT NULL به جدول دارای داده خطا می‌دهد.',
            'سینتکس افزودن چند ستون بین پایگاه‌داده‌ها متفاوت است: MySQL با کاما و هر کدام ADD COLUMN، SQL Server با کاما پس از ADD، و PostgreSQL با چند بند ADD COLUMN.',
            'افزودن ستون یا محدودیت ممکن است جدول را قفل کند و روی جدول‌های بزرگ زمان‌بر باشد؛ زمان مناسب و پشتیبان‌گیری را در نظر بگیرید.'
        ],
        table: {
            headers: ['پایگاه‌داده', 'افزودن ستون', 'نکته'],
            rows: [
                ['MySQL', 'ALTER TABLE customers ADD COLUMN phone VARCHAR(20);', 'ADD COLUMN صریح است'],
                ['PostgreSQL', 'ALTER TABLE customers ADD phone VARCHAR(20);', 'ADD COLUMN هم مجاز است'],
                ['SQL Server', 'ALTER TABLE dbo.customers ADD phone VARCHAR(20) NULL;', 'NULL صریح توصیه می‌شود'],
                ['افزودن محدودیت', 'ALTER TABLE orders ADD CONSTRAINT chk_amount CHECK (amount >= 0);', 'نام‌گذاری برای حذف بعدی لازم است']
            ]
        },
        code: {
            caption: 'افزودن ستون تلفن به جدول مشتریان',
            lang: 'sql',
            source: `ALTER TABLE customers
ADD phone VARCHAR(20);

-- بررسی ساختار جدید جدول
SELECT id, name, phone
FROM customers;`
        },
        extra: {
            caption: 'افزودن محدودیت CHECK به جدول سفارش‌ها',
            lang: 'sql',
            source: `ALTER TABLE orders
ADD CONSTRAINT chk_orders_amount
CHECK (amount >= 0);

-- در MySQL می‌توانید صریح‌تر بنویسید:
-- ALTER TABLE orders
-- ADD CONSTRAINT chk_orders_amount CHECK (amount >= 0);`
        },
        tip: 'پیش از افزودن ستون NOT NULL بدون DEFAULT، مقدار پیش‌فرض مناسب تعیین کنید یا ابتدا ستون را nullable اضافه کنید، داده‌ها را پر کنید و سپس NOT NULL را اعمال کنید.'
    },
    {
        id: 'sql-keyword-add-constraint',
        num: '71',
        title: 'ADD CONSTRAINT',
        group: 'SQL Keyword Reference',
        summary: 'ADD CONSTRAINT شکل نام‌دار افزودن محدودیت به جدول موجود است. با این دستور می‌توان PRIMARY KEY، FOREIGN KEY، UNIQUE، CHECK یا DEFAULT را روی جدول تعریف کرد و برای حذف یا مدیریت بعدی به محدودیت نام داد.',
        points: [
            'ساختار: ALTER TABLE table_name ADD CONSTRAINT constraint_name PRIMARY KEY (column_list); همین الگو برای UNIQUE، FOREIGN KEY ... REFERENCES و CHECK هم استفاده می‌شود.',
            'نام‌گذاری محدودیت بسیار مهم است؛ چون در PostgreSQL، SQL Server و Oracle برای حذف آن باید همان نام را در DROP CONSTRAINT بنویسید.',
            'افزودن محدودیت روی جدول دارای داده، همهٔ ردیف‌های موجود را اعتبارسنجی می‌کند؛ اگر داده‌ای ناقض شرط باشد دستور رد می‌شود.',
            'در SQL Server می‌توان با WITH NOCHECK محدودیت را بدون بررسی داده‌های قبلی اضافه کرد، اما بعداً باید با WITH CHECK اعتبارسنجی شود؛ این کار می‌تواند داده نامعتبر را پنهان کند.',
            'برخی پایگاه‌داده‌ها افزودن UNIQUE یا PRIMARY KEY را با ساخت ایندکس یکتا انجام می‌دهند؛ روی جدول بزرگ این کار زمان‌بر و قفل‌کننده است.'
        ],
        table: {
            headers: ['نوع محدودیت', 'نمونه دستور', 'کاربرد'],
            rows: [
                ['UNIQUE', 'ADD CONSTRAINT uq_email UNIQUE (email)', 'جلوگیری از ایمیل تکراری'],
                ['CHECK', 'ADD CONSTRAINT chk_age CHECK (age >= 0)', 'اعتبارسنجی بازه مقدار'],
                ['FOREIGN KEY', 'ADD CONSTRAINT fk_customer FOREIGN KEY (customer_id) REFERENCES customers(id)', 'یکپارچگی بین جدول‌ها'],
                ['PRIMARY KEY', 'ADD CONSTRAINT pk_orders PRIMARY KEY (id)', 'شناسه یکتای هر ردیف']
            ]
        },
        code: {
            caption: 'افزودن محدودیت یکتا و CHECK به جدول مشتریان',
            lang: 'sql',
            source: `ALTER TABLE customers
ADD CONSTRAINT uq_customers_email UNIQUE (email);

ALTER TABLE customers
ADD CONSTRAINT chk_customers_age CHECK (age >= 0);

-- ثبت یک ایمیل تکراری باید خطا بدهد:
-- INSERT INTO customers (name, email) VALUES ('Ali', 'ali@example.com');`
        },
        extra: {
            caption: 'افزودن کلید خارجی با نام مشخص',
            lang: 'sql',
            source: `ALTER TABLE orders
ADD CONSTRAINT fk_orders_customer
FOREIGN KEY (customer_id)
REFERENCES customers (id);

-- اگر داده‌ای در orders با customer_id ناموجود باشد،
-- افزودن این محدودیت تا اصلاح داده‌ها ناموفق می‌ماند.`
        },
        tip: 'برای حذف محدودیت‌های CHECK و UNIQUE در SQL Server و PostgreSQL از DROP CONSTRAINT نام استفاده کنید؛ در MySQL حذف هر نوع محدودیت دستور مخصوص خودش را دارد.'
    },
    {
        id: 'sql-keyword-all',
        num: '72',
        title: 'ALL',
        group: 'SQL Keyword Reference',
        summary: 'ALL یک کمیت‌سنج مقایسه‌ای (Quantifier) در SQL است که همراه عملگرهای مقایسه و یک زیرپرس‌وجو به کار می‌رود. شرط x > ALL (subquery) زمانی درست است که مقایسه با تمام ردیف‌های خروجی زیرپرس‌وجو برقرار باشد.',
        points: [
            'ساختار: expression operator ALL (SELECT ...); عملگر می‌تواند =، <>، !=، <، <=، > یا >= باشد؛ زیرپرس‌وجو باید دقیقاً یک ستون برگرداند.',
            'اگر زیرپرس‌وجو خالی باشد، شرط ALL برای هر عملگری درست است؛ این رفتار خلاف انتظار است و باید در منطق برنامه لحاظ شود.',
            'برای عملگر >، شرط > ALL معادل > بزرگ‌ترین مقدار زیرپرس‌وجو است؛ بنابراین می‌توان آن را با MAX نیز نوشت (به‌جز تفاوت‌های NULL).',
            'در عملگرهای تساوی، = ALL با IN تفاوت ظریف دارد و برای مجموعه‌های چندردیفی معمولاً = ANY یا IN خواناتر است؛ <> ALL تقریباً معادل NOT IN است.',
            'اگر زیرپرس‌وجو NULL برگرداند، نتیجه ممکن است UNKNOWN بشود؛ در مقایسه‌های حساس، ردیف‌های NULL را با WHERE فیلتر کنید.'
        ],
        table: {
            headers: ['مقایسه', 'معادل شهودی', 'نکته'],
            rows: [
                ['> ALL (subquery)', '> MAX(subquery)', 'ردیف‌های NULL را فیلتر کنید'],
                ['< ALL (subquery)', '< MIN(subquery)', 'زیرپرس‌وجوی خالی همیشه درست است'],
                ['= ANY (subquery)', 'IN (subquery)', 'خواناتر و رایج‌تر'],
                ['<> ALL (subquery)', 'NOT IN (subquery)', 'مراقب NULL باشید']
            ]
        },
        code: {
            caption: 'کارمندانی که حقوقشان از همهٔ کارمندان بخش فروش بیشتر است',
            lang: 'sql',
            source: `SELECT id, name, salary
FROM employees
WHERE salary > ALL (
    SELECT salary
    FROM employees
    WHERE department = 'Sales'
);`
        },
        extra: {
            caption: 'مقایسهٔ ALL با MAX به‌صورت خوانا',
            lang: 'sql',
            source: `SELECT id, name, salary
FROM employees
WHERE salary > (
    SELECT MAX(salary)
    FROM employees
    WHERE department = 'Sales'
);

-- خروجی هر دو پرس‌وجو در داده‌های بدون NULL یکسان است؛
-- نسخهٔ MAX معمولاً برای توسعه‌دهندگان قابل‌فهم‌تر است.`
        },
        tip: 'در عمل معمولاً MAX/MIN خواناتر از ALL است؛ ALL را زمانی به کار ببرید که می‌خواهید مفهوم «برای همهٔ مقادیر» را مستقیماً بیان کنید.'
    },
    {
        id: 'sql-keyword-alter',
        num: '73',
        title: 'ALTER',
        group: 'SQL Keyword Reference',
        summary: 'ALTER یک دستور DDL برای تغییر ساختار اشیای موجود پایگاه‌داده است. با ALTER می‌توان جدول، ستون‌ها، محدودیت‌ها، نما، ایندکس یا پایگاه‌داده را بدون حذف و ساخت مجدد تغییر داد.',
        points: [
            'کاربردهای رایج: ALTER TABLE (افزودن، حذف یا تغییر ستون و محدودیت)، ALTER VIEW (تغییر تعریف نما)، ALTER DATABASE و ALTER INDEX.',
            'ALTER TABLE معمولاً ترکیب چند عمل است: ADD، DROP، ALTER COLUMN، RENAME و ADD/DROP CONSTRAINT؛ سینتکس دقیق بین پایگاه‌داده‌ها متفاوت است.',
            'SQLite پشتیبانی محدودی از ALTER TABLE دارد: افزودن ستون، تغییر نام جدول/ستون و در نسخه‌های جدید حذف ستون؛ برای تغییرات پیچیده باید جدول را بازسازی کرد.',
            'دستورهای DDL در بسیاری از پایگاه‌داده‌ها (مثل MySQL و Oracle) به‌صورت خودکار تراکنش را تثبیت (Auto-Commit) می‌کنند و قابل Rollback نیستند.',
            'ALTER روی جدول‌های بزرگ می‌تواند قفل طولانی، مصرف I/O و زمان اجرای زیاد داشته باشد؛ در محیط تولید زمان‌بندی و پشتیبان‌گیری لازم است.'
        ],
        table: {
            headers: ['دستور', 'کاربرد', 'نکته'],
            rows: [
                ['ALTER TABLE', 'تغییر ستون‌ها و محدودیت‌های جدول', 'رایج‌ترین کاربرد'],
                ['ALTER VIEW', 'تغییر تعریف یک View', 'در SQL Server/MySQL/PostgreSQL'],
                ['ALTER DATABASE', 'تغییر تنظیمات یا نام پایگاه‌داده', 'محدودیت‌های امنیتی دارد'],
                ['ALTER INDEX', 'تغییر نام یا تنظیمات ایندکس', 'پشتیبانی بین موتورها متفاوت است']
            ]
        },
        code: {
            caption: 'افزودن ستون ایمیل به کارمندان',
            lang: 'sql',
            source: `ALTER TABLE employees
ADD email VARCHAR(255);

-- افزودن محدودیت یکتا روی ایمیل
ALTER TABLE employees
ADD CONSTRAINT uq_employees_email UNIQUE (email);`
        },
        extra: {
            caption: 'تغییر نوع ستون قیمت در MySQL',
            lang: 'sql',
            source: `ALTER TABLE products
MODIFY COLUMN price DECIMAL(14, 2) NOT NULL;

-- در SQL Server:
-- ALTER TABLE dbo.products
-- ALTER COLUMN price DECIMAL(14, 2) NOT NULL;`
        },
        tip: 'قبل از اجرای ALTER روی جدول تولیدی، نسخهٔ پشتیبان و یک محیط آزمایشی با داده‌های واقعی داشته باشید؛ تغییر ساختار جدول‌های بزرگ می‌تواند ساعت‌ها طول بکشد.'
    },
    {
        id: 'sql-keyword-alter-column',
        num: '74',
        title: 'ALTER COLUMN',
        group: 'SQL Keyword Reference',
        summary: 'ALTER COLUMN برای تغییر تعریف یک ستون موجود مانند نوع داده، طول، NULL بودن یا مقدار پیش‌فرض به کار می‌رود. این عمل روی داده‌های موجود اثر می‌گذارد و ممکن است نیاز به تبدیل یا پاک‌سازی داده داشته باشد.',
        points: [
            'در SQL Server و PostgreSQL ساختار عمدتاً به این شکل است: ALTER TABLE table_name ALTER COLUMN column_name new_type [NULL | NOT NULL]; در PostgreSQL کلمهٔ TYPE نیز استفاده می‌شود.',
            'در MySQL برای تغییر نوع و طول از MODIFY COLUMN (یا CHANGE COLUMN برای تغییر نام هم‌زمان) استفاده می‌شود؛ ALTER COLUMN در MySQL بیشتر برای DEFAULT است.',
            'تغییر نوع ستون باید با داده‌های موجود سازگار باشد؛ مثلاً کوچک‌کردن VARCHAR یا تبدیل رشتهٔ غیرعددی به INT خطا می‌دهد یا داده را از دست می‌دهد.',
            'محدودیت‌هایی مثل PRIMARY KEY، FOREIGN KEY، CHECK و ایندکس‌ها ممکن است مانع تغییر نوع شوند یا نیاز به حذف موقت و ساخت مجدد داشته باشند.',
            'تغییر NOT NULL به NULL معمولاً ساده‌تر است، اما تبدیل NULL به NOT NULL نیاز دارد هیچ مقدار NULL در داده‌ها نباشد.'
        ],
        table: {
            headers: ['پایگاه‌داده', 'تغییر نوع ستون', 'ملاحظه'],
            rows: [
                ['SQL Server', 'ALTER TABLE dbo.products ALTER COLUMN price DECIMAL(14,2) NOT NULL;', 'NULL/NOT NULL را صریح بنویسید'],
                ['PostgreSQL', 'ALTER TABLE products ALTER COLUMN price TYPE DECIMAL(14,2);', 'TYPE و USING برای تبدیل داده'],
                ['MySQL', 'ALTER TABLE products MODIFY COLUMN price DECIMAL(14,2) NOT NULL;', 'MODIFY تعریف کامل ستون را می‌گیرد'],
                ['Oracle', 'ALTER TABLE products MODIFY (price NUMBER(14,2));', 'سینتکس پرانتزی']
            ]
        },
        code: {
            caption: 'تغییر طول نام مشتری در SQL Server',
            lang: 'sql',
            source: `ALTER TABLE dbo.customers
ALTER COLUMN name NVARCHAR(150) NOT NULL;

-- تغییر نوع ستون قیمت
ALTER TABLE dbo.products
ALTER COLUMN price DECIMAL(14, 2) NOT NULL;`
        },
        extra: {
            caption: 'تبدیل امن در PostgreSQL با USING',
            lang: 'sql',
            source: `-- تغییر نوع با تبدیل صریح داده‌های موجود
ALTER TABLE products
ALTER COLUMN code TYPE VARCHAR(30) USING code::VARCHAR(30);

-- اگر داده‌های نامعتبر وجود داشته باشد، ابتدا بررسی کنید:
SELECT id, price FROM products WHERE price IS NULL;`
        },
        tip: 'قبل از کوچک‌کردن نوع یا اضافه‌کردن NOT NULL، داده‌های موجود را بررسی کنید؛ تغییر نوع ستون روی جدول بزرگ می‌تواند نیازمند بازنویسی کامل جدول باشد.'
    },
    {
        id: 'sql-keyword-alter-table',
        num: '75',
        title: 'ALTER TABLE',
        group: 'SQL Keyword Reference',
        summary: 'ALTER TABLE دستور اصلی DDL برای تغییر جدول موجود است: افزودن، حذف یا تغییر ستون‌ها، تغییر نام، و اضافه یا حذف محدودیت‌ها. با این دستور ساختار جدول بدون حذف جدول و داده‌های آن تغییر می‌کند.',
        points: [
            'افزودن ستون: ALTER TABLE table_name ADD column_name data_type; حذف ستون: ALTER TABLE table_name DROP COLUMN column_name (در برخی پایگاه‌داده‌ها COLUMN اختیاری است).',
            'افزودن و حذف محدودیت: ADD CONSTRAINT name ... و DROP CONSTRAINT name (سینتکس حذف در MySQL بین نوع محدودیت‌ها متفاوت است).',
            'تغییر نام جدول یا ستون در دستورهای متفاوتی انجام می‌شود: SQL Server با sp_rename، MySQL با RENAME TABLE/CHANGE COLUMN و PostgreSQL با ALTER TABLE ... RENAME TO/COLUMN.',
            'هر دستور ALTER TABLE ممکن است جدول را قفل کند و در پایگاه‌داده‌های بزرگ نیازمند زمان‌بندی، نسخهٔ پشتیبان و آزمایش روی داده‌های مشابه باشد.',
            'در SQLite برای تغییر ستون‌ها و محدودیت‌ها معمولاً باید جدول جدید بسازید، داده را کپی کنید، جدول قدیمی را حذف و جدول جدید را تغییر نام دهید.'
        ],
        table: {
            headers: ['عملیات', 'نمونه', 'نکته'],
            rows: [
                ['افزودن ستون', 'ALTER TABLE orders ADD note VARCHAR(200);', 'ستون جدید NULL می‌گیرد'],
                ['حذف ستون', 'ALTER TABLE orders DROP COLUMN note;', 'همواره داده‌ی آن ستون حذف می‌شود'],
                ['تغییر نوع', 'ALTER TABLE products ALTER COLUMN price DECIMAL(14,2);', 'در MySQL از MODIFY COLUMN'],
                ['حذف محدودیت', 'ALTER TABLE orders DROP CONSTRAINT chk_orders_amount;', 'نام محدودیت را باید بدانید']
            ]
        },
        code: {
            caption: 'افزودن و حذف ستون در جدول سفارش‌ها',
            lang: 'sql',
            source: `ALTER TABLE orders
ADD note VARCHAR(200);

UPDATE orders
SET note = 'ارسال فوری'
WHERE status = 'pending';

ALTER TABLE orders
DROP COLUMN note;`
        },
        extra: {
            caption: 'تغییر نام جدول در PostgreSQL و MySQL',
            lang: 'sql',
            source: `-- PostgreSQL
ALTER TABLE orders RENAME TO customer_orders;

-- MySQL
RENAME TABLE customer_orders TO orders;

-- SQL Server (با نام‌گذاری کامل و احتیاط)
-- EXEC sp_rename 'dbo.orders', 'customer_orders';`
        },
        tip: 'هر تغییر ساختار جدول را با پشتیبان‌گیری و تست روی محیط آزمایشی انجام دهید؛ در SQLite برای تغییرات پیچیده‌تر از الگوی بازسازی جدول استفاده کنید.'
    },
    {
        id: 'sql-keyword-alter-view',
        num: '76',
        title: 'ALTER VIEW',
        group: 'SQL Keyword Reference',
        summary: 'ALTER VIEW تعریف یک نمای موجود (View) را بدون حذف آن تغییر می‌دهد. در پایگاه‌داده‌هایی که این دستور را پشتیبانی می‌کنند، مجوزهای اعطاشده روی View معمولاً حفظ می‌شوند و وابستگی‌ها کمتر دچار مشکل می‌شوند.',
        points: [
            'ساختار رایج: ALTER VIEW view_name AS SELECT ...; در SQL Server، MySQL، PostgreSQL و Oracle پشتیبانی می‌شود.',
            'جایگزین قابل‌حمل‌تر برای برخی پایگاه‌داده‌ها CREATE OR REPLACE VIEW است؛ PostgreSQL، Oracle و MySQL از آن پشتیبانی می‌کنند، اما SQL Server دارد CREATE OR ALTER VIEW.',
            'ستون‌های خروجی View جدید باید با نام‌ها و ترتیب مورد انتظار مصرف‌کنندگان سازگار باشد؛ در غیر این صورت پرس‌وجوهای وابسته ممکن است بشکنند.',
            'SQLite دستور ALTER VIEW ندارد؛ باید View را DROP کنید و با CREATE VIEW دوباره بسازید (با در نظر گرفتن مجوزها و وابستگی‌ها).',
            'اگر View به جدول یا View دیگری وابسته باشد، تغییر ساختار آن‌ها ممکن است نیازمند بررسی و بازسازی View باشد.'
        ],
        table: {
            headers: ['پایگاه‌داده', 'تغییر View', 'نکته'],
            rows: [
                ['SQL Server', 'ALTER VIEW dbo.v AS SELECT ...;', 'یا CREATE OR ALTER VIEW'],
                ['PostgreSQL', 'ALTER VIEW v AS SELECT ...;', 'CREATE OR REPLACE VIEW هم رایج است'],
                ['MySQL', 'ALTER VIEW v AS SELECT ...;', 'یا CREATE OR REPLACE VIEW'],
                ['SQLite', 'DROP VIEW v; CREATE VIEW v AS ...;', 'ALTER VIEW پشتیبانی نمی‌شود']
            ]
        },
        code: {
            caption: 'به‌روزرسانی تعریف View مشتریان فعال',
            lang: 'sql',
            source: `CREATE VIEW active_customers AS
SELECT id, name, city
FROM customers
WHERE age >= 18;

ALTER VIEW active_customers AS
SELECT id, name, city, email
FROM customers
WHERE age >= 18 AND email IS NOT NULL;`
        },
        extra: {
            caption: 'معادل‌های CREATE OR REPLACE و SQL Server',
            lang: 'sql',
            source: `-- PostgreSQL / Oracle / MySQL
CREATE OR REPLACE VIEW active_customers AS
SELECT id, name, city, email
FROM customers
WHERE age >= 18;

-- SQL Server
-- CREATE OR ALTER VIEW dbo.active_customers AS
-- SELECT id, name, city, email
-- FROM dbo.customers
-- WHERE age >= 18;`
        },
        tip: 'قبل از تغییر نام یا حذف ستون‌های View، پرس‌وجوهای وابسته را جست‌وجو کنید؛ تغییر تعریف View می‌تواند مصرف‌کنندگان گزارش‌ها را بی‌صدا دچار خطا کند.'
    },
    {
        id: 'sql-keyword-and',
        num: '77',
        title: 'AND',
        group: 'SQL Keyword Reference',
        summary: 'AND یک عملگر منطقی است که دو یا چند شرط را به هم متصل می‌کند و فقط زمانی نتیجه TRUE می‌دهد که همهٔ شرط‌ها TRUE باشند. AND در WHERE، HAVING، شرط ON در JOIN و CHECK و CASE کاربرد دارد.',
        points: [
            'ساختار: condition1 AND condition2; برای ترکیب چند شرط می‌توانید زنجیره‌ای بنویسید؛ AND از OR اولویت بالاتری دارد، پس برای ترکیب آن‌ها از پرانتز استفاده کنید.',
            'در منطق سه‌مقداری SQL، TRUE AND NULL برابر UNKNOWN است و FALSE AND NULL برابر FALSE؛ UNKNOWN در WHERE مانند FALSE رفتار می‌شود و ردیف را حذف می‌کند.',
            'استفاده از AND بین دو بازه روی یک ستون را می‌توان با BETWEEN کوتاه‌تر نوشت، اما BETWEEN هم شامل هر دو مرز است.',
            'برای استفاده از ایندکس، هر شرط را روی ستون خام بنویسید؛ پرهیز از توابع روی ستون در سمت چپ شرط به بهینه‌ساز کمک می‌کند.',
            'در CHECK، ترکیب AND می‌تواند چند شرط را هم‌زمان روی یک ستون یا چند ستون اعمال کند؛ در JOIN شرط‌های اضافی معمولاً در ON می‌آیند.'
        ],
        table: {
            headers: ['عبارت', 'نتیجه', 'نکته'],
            rows: [
                ['TRUE AND TRUE', 'TRUE', 'شرط برقرار است'],
                ['TRUE AND FALSE', 'FALSE', 'ردیف حذف می‌شود'],
                ['TRUE AND NULL', 'UNKNOWN', 'در WHERE رد می‌شود'],
                ['FALSE AND NULL', 'FALSE', 'کوتاه‌مدار منطقی']
            ]
        },
        code: {
            caption: 'فیلتر مشتریان تهران در بازه سنی',
            lang: 'sql',
            source: `SELECT id, name, city, age
FROM customers
WHERE city = 'Tehran'
  AND age >= 18
  AND age <= 35;`
        },
        extra: {
            caption: 'اهمیت پرانتز در ترکیب AND و OR',
            lang: 'sql',
            source: `-- درست: هر دو شرط شهر و یکی از دو وضعیت
SELECT id, amount, status
FROM orders
WHERE status = 'paid'
  AND (amount >= 5000000 OR customer_id = 1);

-- بدون پرانتز، AND زودتر ارزیابی می‌شود و نتیجه متفاوت است.`
        },
        tip: 'در شرط‌های پیچیده همیشه پرانتز بگذارید؛ اولویت عملگرها را حفظ کنید و با EXPLAIN بررسی کنید که شرط‌ها از ایندکس بهره می‌برند یا نه.'
    },
    {
        id: 'sql-keyword-any',
        num: '78',
        title: 'ANY',
        group: 'SQL Keyword Reference',
        summary: 'ANY یک کمیت‌سنج مقایسه‌ای است که با یک زیرپرس‌وجوی تک‌ستونی و عملگر مقایسه به کار می‌رود. شرط x operator ANY (subquery) زمانی درست است که مقایسه با حداقل یکی از ردیف‌های خروجی زیرپرس‌وجو برقرار باشد.',
        points: [
            'ساختار: expression operator ANY (SELECT ...); عملگر می‌تواند =، <>، <، <=، > یا >= باشد؛ زیرپرس‌وجو باید فقط یک ستون برگرداند.',
            'اگر زیرپرس‌وجو خالی باشد، ANY همیشه نادرست است؛ این ویژگی آن را برای سناریوهای «حداقل یک ردیف وجود داشته باشد» امن می‌کند.',
            'برای عملگر >، شرط > ANY معادل > کوچک‌ترین مقدار زیرپرس‌وجو است؛ بنابراین می‌توان آن را با MIN جایگزین کرد (با در نظر گرفتن NULL).',
            'تساوی = ANY(subquery) معادل IN (subquery) است و خوانایی IN بیشتر است؛ <> ANY معادل «با حداقل یکی برابر نباشد» است و با NOT IN یکی نیست.',
            'در PostgreSQL می‌توان ANY را روی آرایه هم به کار برد: WHERE id = ANY(ARRAY[1, 2, 3])؛ این شکل مخصوص PostgreSQL است.'
        ],
        table: {
            headers: ['عبارت', 'معادل شهودی', 'نکته'],
            rows: [
                ['> ANY (subquery)', '> MIN(subquery)', 'یک ردیف کافی است'],
                ['= ANY (subquery)', 'IN (subquery)', 'خواناتر است'],
                ['< ANY (subquery)', '< MAX(subquery)', 'مراقب NULL باشید'],
                ['<> ANY (subquery)', 'معادل NOT IN نیست', 'برای رد کردن از NOT EXISTS استفاده کنید']
            ]
        },
        code: {
            caption: 'کارمندانی که حقوقشان از حداقل حقوق بخش فروش بیشتر است',
            lang: 'sql',
            source: `SELECT id, name, salary
FROM employees
WHERE salary > ANY (
    SELECT salary
    FROM employees
    WHERE department = 'Sales'
);`
        },
        extra: {
            caption: 'معادل ANY با MIN و شکل آرایه‌ای PostgreSQL',
            lang: 'sql',
            source: `SELECT id, name, salary
FROM employees
WHERE salary > (
    SELECT MIN(salary)
    FROM employees
    WHERE department = 'Sales'
);

-- PostgreSQL: بررسی عضویت در آرایه
-- SELECT id, name FROM customers WHERE id = ANY(ARRAY[1, 2, 3]);`
        },
        tip: 'برای تساوی از IN و برای «حداقل یک ردیف» از EXISTS استفاده کنید؛ ANY بیشتر برای مقایسه‌های نابرابری مثل > ANY یا < ANY معنا پیدا می‌کند.'
    },
    {
        id: 'sql-keyword-as',
        num: '79',
        title: 'AS',
        group: 'SQL Keyword Reference',
        summary: 'AS کلمهٔ کلیدی نام‌گذاری مستعار (Alias) است: با آن می‌توان به ستون خروجی، جدول، زیرپرس‌وجوی FROM یا عبارت‌های محاسباتی نام موقت و خوانا داد. نام مستعار فقط در طول اجرای همان پرس‌وجو معتبر است.',
        points: [
            'ساختار ستون: SELECT column_name AS alias_name ...؛ ساختار جدول: FROM table_name AS alias_name؛ برای ستون، AS اختیاری است اما برای خوانایی توصیه می‌شود.',
            'در SQL Server، PostgreSQL و MySQL نام مستعار ستون با فاصله یا کاراکتر خاص باید داخل نقل‌قول باشد: AS "Customer Name" (در MySQL با بک‌تیک هم می‌شود).',
            'جدول‌های مشتق‌شده در FROM (زیرپرس‌وجو) در MySQL، PostgreSQL و SQL Server باید نام مستعار داشته باشند؛ در Oracle نام مستعار اختیاری است اما همیشه بنویسید.',
            'در Oracle نمی‌توان از AS برای نام مستعار جدول استفاده کرد؛ باید بنویسید FROM customers c؛ برای ستون‌ها AS مجاز است.',
            'نام مستعار SELECT در WHERE معمولاً قابل استفاده نیست، اما ORDER BY در بیشتر پایگاه‌داده‌ها از آن پشتیبانی می‌کند؛ برای انتقال‌پذیری، در WHERE نام واقعی ستون را به کار ببرید.'
        ],
        table: {
            headers: ['کاربرد', 'نمونه', 'نکته'],
            rows: [
                ['نام ستون خروجی', 'SELECT name AS customer_name FROM customers;', 'در ORDER BY قابل استفاده است'],
                ['نام جدول', 'FROM customers AS c', 'در Oracle بدون AS: customers c'],
                ['زیرپرس‌وجو', 'FROM (SELECT ...) AS t', 'نام مستعار در اکثر موتورها لازم است'],
                ['نام با فاصله', 'SELECT name AS "Customer Name"', 'در MySQL از `Customer Name` هم می‌شود']
            ]
        },
        code: {
            caption: 'نام‌گذاری ستون‌ها و جدول‌ها در یک پرس‌وجوی JOIN',
            lang: 'sql',
            source: `SELECT c.name AS customer_name,
       COUNT(o.id) AS order_count,
       COALESCE(SUM(o.amount), 0) AS total_amount
FROM customers AS c
LEFT JOIN orders AS o
    ON o.customer_id = c.id
GROUP BY c.id, c.name
ORDER BY total_amount DESC;`
        },
        extra: {
            caption: 'نام مستعار برای یک جدول مشتق‌شده',
            lang: 'sql',
            source: `SELECT c.city,
       stats.customer_count
FROM (
    SELECT city, COUNT(*) AS customer_count
    FROM customers
    GROUP BY city
) AS stats
JOIN customers AS c ON c.city = stats.city
ORDER BY stats.customer_count DESC;`
        },
        tip: 'نام مستعار کوتاه و معنادار انتخاب کنید (c برای customers، o برای orders) و از نام مستعار یکسان برای دو جدول استفاده نکنید؛ در PostgreSQL نام‌های بدون AS در ORDER BY ممکن است با نام واقعی ستون تداخل کنند.'
    },
    {
        id: 'sql-keyword-asc',
        num: '80',
        title: 'ASC',
        group: 'SQL Keyword Reference',
        summary: 'ASC کوتاه‌شدهٔ Ascending و به معنی مرتب‌سازی صعودی است. این کلمه کلیدی بعد از ستون یا عبارت در ORDER BY می‌آید و ترتیب پیش‌فرض مرتب‌سازی نیز محسوب می‌شود؛ یعنی اگر جهت را ننویسید، ASC در نظر گرفته می‌شود.',
        points: [
            'ساختار: ORDER BY column_name ASC; برای اعداد از کوچک به بزرگ، برای تاریخ از قدیمی به جدید و برای رشته‌ها بر اساس Collation از ابتدای الفبا یا بایت‌ها مرتب می‌شود.',
            'در مرتب‌سازی چندستونی جهت هر ستون جداگانه تعیین می‌شود: ORDER BY city ASC, amount DESC دو ستون را با جهت‌های متفاوت مرتب می‌کند.',
            'جایگاه NULLها در ASC بین موتورها یکسان نیست: در SQL Server و MySQL معمولاً NULLها اول می‌آیند، اما در PostgreSQL و Oracle به‌طور پیش‌فرض آخر قرار می‌گیرند؛ PostgreSQL و Oracle گزینهٔ NULLS FIRST/LAST دارند.',
            'ASC و DESC را می‌توان در تعریف ایندکس هم به کار برد (MySQL 8+، PostgreSQL، SQL Server) تا مرتب‌سازی منطبق با ایندکس سریع‌تر انجام شود.',
            'ASC روی نتیجهٔ نهایی ORDER BY اثر می‌گذارد؛ اگر با LIMIT یا TOP کار می‌کنید، جهت مرتب‌سازی تعیین می‌کند کدام ردیف‌ها در خروجی بمانند.'
        ],
        table: {
            headers: ['عبارت', 'نتیجه', 'نکته'],
            rows: [
                ['ORDER BY amount ASC', 'کمترین مبلغ اول', 'ASC پیش‌فرض است'],
                ['ORDER BY amount', 'همان صعودی', 'برای خوانایی می‌توان ASC را حذف کرد'],
                ['ORDER BY city ASC, amount DESC', 'شهر صعودی، مبلغ نزولی', 'جهت هر ستون مستقل است'],
                ['ORDER BY created_at DESC', 'جدیدترین تاریخ اول', 'برای جدیدترین رکوردها']
            ]
        },
        code: {
            caption: 'مرتب‌سازی مشتریان بر اساس شهر و مبلغ سفارش',
            lang: 'sql',
            source: `SELECT c.name, c.city, o.amount
FROM customers AS c
JOIN orders AS o ON o.customer_id = c.id
ORDER BY c.city ASC, o.amount ASC;`
        },
        extra: {
            caption: 'مقایسهٔ ASC و DESC و جایگاه NULL',
            lang: 'sql',
            source: `-- کمترین مبلغ‌ها اول
SELECT id, amount FROM orders
ORDER BY amount ASC;

-- بیشترین مبلغ‌ها اول
SELECT id, amount FROM orders
ORDER BY amount DESC;

-- PostgreSQL / Oracle: کنترل صریح جایگاه NULL
-- ORDER BY amount ASC NULLS LAST;`
        },
        tip: 'در گزارش‌ها همیشه جهت مرتب‌سازی را صریح بنویسید و در صورت وجود NULL تصمیم بگیرید که اول یا آخر بیاید؛ برای صفحه‌بندی پایدار نیز یک ستون یکتا مثل id را به ORDER BY اضافه کنید.'
    },
    {
        id: 'sql-keyword-backup-database',
        num: '81',
        title: 'BACKUP DATABASE',
        group: 'SQL Keyword Reference',
        summary: 'BACKUP DATABASE دستور پشتیبان‌گیری در SQL Server است که از یک پایگاه‌داده نسخهٔ قابل بازیابی می‌سازد. سایر پایگاه‌داده‌ها دستور SQL مشترکی برای این کار ندارند و ابزار خط فرمان یا سرویس مدیریتی خودشان را دارند.',
        points: [
            'در SQL Server ساختار کامل: BACKUP DATABASE shop TO DISK = \'path\' WITH FORMAT, INIT, COMPRESSION, CHECKSUM, STATS = 10; گزینهٔ FORMAT رسانه را بازنویسی و INIT فایل پشتیبان قبلی را جایگزین می‌کند.',
            'انواع پشتیبان: Full (همهٔ داده‌ها)، Differential (تغییرات نسبت به آخرین Full) و Transaction Log (برای بازیابی نقطه‌ای در مدل Full/Bulk-Logged). بازیابی Log نیازمند زنجیرهٔ درست پشتیبان‌هاست.',
            'در MySQL ابزار mysqldump برای پشتیبان منطقی، mysqlbackup/MySQL Enterprise Backup و snapshotهای فایل‌سیستم استفاده می‌شود؛ در PostgreSQL ابزارهای pg_dump، pg_dumpall و pg_basebackup رایج‌اند.',
            'پشتیبان باید در محل جدا و امن نگهداری شود، رمزنگاری و کنترل دسترسی داشته باشد و مهم‌تر از همه، بازیابی آن روی محیط آزمایشی به‌طور دوره‌ای تست شود.',
            'پشتیبان‌گیری جایگزین مقیاس‌پذیری یا دسترس‌پذیری نیست و در ساعات پرترافیک می‌تواند I/O و لاگ را تحت فشار بگذارد؛ زمان‌بندی و نگهداری (Retention) را از قبل تعیین کنید.'
        ],
        table: {
            headers: ['پایگاه‌داده', 'ابزار / دستور', 'نکته'],
            rows: [
                ['SQL Server', 'BACKUP DATABASE ... TO DISK = ...', 'Full / Differential / Log'],
                ['MySQL', 'mysqldump --single-transaction shop > shop.sql', 'پشتیبان منطقی و قابل انتقال'],
                ['PostgreSQL', 'pg_dump -Fc shop > shop.dump', 'pg_basebackup برای پشتیبان فیزیکی'],
                ['Oracle', 'RMAN (بازیابی و پشتیبان‌گیری)', 'ابزار استاندارد سازمانی'],
                ['SQLite', 'cp shop.db backup.db یا دستور .backup', 'مراقب نوشتن هم‌زمان باشید']
            ]
        },
        code: {
            caption: 'پشتیبان‌گیری کامل و بررسی آن در SQL Server',
            lang: 'sql',
            source: `BACKUP DATABASE shop
TO DISK = 'C:\\\\Backup\\\\shop_full.bak'
WITH FORMAT,
     INIT,
     COMPRESSION,
     CHECKSUM,
     STATS = 10;

-- بررسی صحت فایل پشتیبان بدون بازیابی کامل
RESTORE VERIFYONLY
FROM DISK = 'C:\\\\Backup\\\\shop_full.bak';`
        },
        extra: {
            caption: 'پشتیبان‌گیری منطقی در MySQL و PostgreSQL',
            lang: 'sql',
            source: `-- MySQL: پشتیبان‌گیری سازگار بدون قفل‌کردن InnoDB
-- mysqldump --single-transaction --routines --triggers shop > shop.sql

-- PostgreSQL: قالب سفارشی فشرده برای pg_restore
-- pg_dump -Fc -f shop.dump shop

-- PostgreSQL: پشتیبان‌گیری کامل از کلاستر
-- pg_basebackup -D backup_dir -Ft -z -P`
        },
        tip: 'پشتیبان بدون تست بازیابی ارزش کمی دارد؛ حداقل ماهی یک بار فرایند RESTORE را روی سرور جدا تمرین کنید و مدت زمان بازیابی و از دست رفتن احتمالی داده‌ها را اندازه بگیرید.'
    },
    {
        id: 'sql-keyword-between',
        num: '82',
        title: 'BETWEEN',
        group: 'SQL Keyword Reference',
        summary: 'BETWEEN یک عملگر بازه‌ای در SQL است که بررسی می‌کند آیا مقدار یک عبارت در محدودهٔ دو مقدار قرار دارد یا نه. این بازه دو سر را نیز شامل می‌شود؛ یعنی مقدار برابر با مرز پایین یا بالا هم نتیجهٔ درست می‌دهد.',
        points: [
            'ساختار: expression BETWEEN low AND high معادل expression >= low AND expression <= high است. اگر low بزرگ‌تر از high باشد، بازه خالی است و هیچ ردیفی برنمی‌گردد.',
            'NOT BETWEEN برعکس آن عمل می‌کند و ردیف‌هایی را برمی‌گرداند که بیرون بازه باشند؛ رفتار آن با NULLها همچنان UNKNOWN است.',
            'برای ستون‌های DATE استفاده از BETWEEN با رشته‌های تاریخ امن است، اما برای DATETIME/TIMESTAMP مرز پایان روز را در نظر بگیرید؛ استفاده از >= شروع روز و < شروع روز بعد از خطای حذف‌شدن ساعت‌های آخر روز جلوگیری می‌کند.',
            'BETWEEN روی رشته‌ها بر اساس Collation و ترتیب الفبایی مقایسه می‌کند؛ ممکن است در زبان‌ها یا حروف بزرگ و کوچک نتیجهٔ مورد انتظار نباشد.',
            'اگر روی ستون ایندکس‌دار اعمال شود، معمولاً بهینه‌ساز می‌تواند از جست‌وجوی بازه‌ای ایندکس استفاده کند؛ انجام محاسبه یا تابع روی خود ستون در سمت چپ شرط این مزیت را از بین می‌برد.'
        ],
        table: {
            headers: ['عبارت', 'معادل منطقی', 'نکته'],
            rows: [
                ['age BETWEEN 18 AND 30', 'age >= 18 AND age <= 30', 'هر دو مرز شامل می‌شوند'],
                ['age NOT BETWEEN 18 AND 30', 'age < 18 OR age > 30', 'ردیف‌های NULL برنمی‌گردند'],
                ['order_date BETWEEN \'2026-01-01\' AND \'2026-01-31\'', 'دو شرط مقایسه', 'مناسب ستون DATE'],
                ['created_at >= \'2026-01-01\' AND created_at < \'2026-02-01\'', 'بازهٔ نیم‌باز', 'برای TIMESTAMP دقیق‌تر است']
            ]
        },
        code: {
            caption: 'فیلتر سفارش‌های یک ماه با بازهٔ تاریخ',
            lang: 'sql',
            source: `SELECT id, customer_id, amount, order_date
FROM orders
WHERE order_date BETWEEN '2026-01-01' AND '2026-01-31'
  AND amount BETWEEN 1000000 AND 5000000
ORDER BY order_date;`
        },
        extra: {
            caption: 'بازهٔ دقیق برای ستون تاریخ و زمان',
            lang: 'sql',
            source: `-- نادرست: سفارش‌های روز آخر بعد از ساعت 00:00 حذف می‌شوند
SELECT id, order_date
FROM orders
WHERE order_date BETWEEN '2026-01-01' AND '2026-01-31';

-- درست: بازهٔ نیم‌باز تا ابتدای روز بعد
SELECT id, order_date
FROM orders
WHERE order_date >= '2026-01-01'
  AND order_date <  '2026-02-01';`
        },
        tip: 'در ستون‌های TIMESTAMP همیشه بازهٔ نیم‌باز [شروع، بعد از پایان) بنویسید و از BETWEEN با رشتهٔ بدون ساعت برای پایان ماه استفاده نکنید؛ برای اعداد هم مطمئن شوید ترتیب low و high را جابه‌جا نکرده‌اید.'
    },
    {
        id: 'sql-keyword-case',
        num: '83',
        title: 'CASE',
        group: 'SQL Keyword Reference',
        summary: 'CASE یک عبارت شرطی در SQL است که مانند if/else در زبان‌های برنامه‌نویسی عمل می‌کند و در یک پرس‌وجو مقدار متفاوتی بر اساس شرایط تولید می‌کند. CASE یک دستور کنترلی نیست و داخل آن نمی‌توان دستورهای جداگانه اجرا کرد.',
        points: [
            'دو شکل دارد: CASE ساده مثل CASE status WHEN \'paid\' THEN \'پرداخت‌شده\' ELSE \'سایر\' END و CASE جست‌وجویی مثل CASE WHEN amount >= 10000000 THEN \'بزرگ\' ELSE \'کوچک\' END.',
            'شرط‌ها از بالا به پایین بررسی می‌شوند و اولین شرط درست اجرا می‌شود؛ اگر هیچ شرطی برقرار نباشد و ELSE نباشد، نتیجه NULL است، پس نوشتن ELSE صریح معمولاً خواناتر است.',
            'می‌توان از CASE در SELECT، WHERE، ORDER BY، GROUP BY و UPDATE SET استفاده کرد؛ همچنین درون توابع تجمعی مثل SUM(CASE WHEN status = \'paid\' THEN 1 ELSE 0 END) برای شمارش شرطی کاربرد دارد.',
            'همهٔ شاخه‌های THEN و ELSE باید نوع سازگار برگردانند؛ در غیر این صورت پایگاه‌داده تبدیل نوع انجام می‌دهد یا خطا می‌دهد. در CASE ساده، WHEN NULL هرگز تطبیق نمی‌کند و باید CASE WHEN col IS NULL THEN ... نوشت.',
            'CASE ارزیابی کوتاه‌مدار دارد؛ اگر شرط اول درست باشد معمولاً شرط‌های بعدی ارزیابی نمی‌شوند، اما نباید برای جلوگیری از خطای تقسیم بر صفر یا تبدیل نوع به شرط‌ها تکیهٔ کامل کرد.'
        ],
        table: {
            headers: ['نوع CASE', 'الگو', 'کاربرد'],
            rows: [
                ['Simple CASE', 'CASE col WHEN v1 THEN r1 ELSE r2 END', 'تبدیل مقدارهای مشخص'],
                ['Searched CASE', 'CASE WHEN cond1 THEN r1 WHEN cond2 THEN r2 ELSE r3 END', 'شرط‌های پیچیده و بازه‌ها'],
                ['Conditional SUM', 'SUM(CASE WHEN status = \'paid\' THEN amount ELSE 0 END)', 'گزارش تجمعی شرطی'],
                ['CASE در ORDER BY', 'ORDER BY CASE WHEN status = \'urgent\' THEN 0 ELSE 1 END', 'ترتیب دلخواه']
            ]
        },
        code: {
            caption: 'دسته‌بندی سفارش‌ها و محاسبهٔ جمع شرطی',
            lang: 'sql',
            source: `SELECT status,
       COUNT(*) AS order_count,
       SUM(CASE WHEN amount >= 10000000 THEN 1 ELSE 0 END) AS big_orders,
       SUM(CASE WHEN status = 'paid' THEN amount ELSE 0 END) AS paid_total
FROM orders
GROUP BY status
ORDER BY status;`
        },
        extra: {
            caption: 'ترتیب دلخواه در ORDER BY و تبدیل مقدار NULL',
            lang: 'sql',
            source: `SELECT id,
       COALESCE(phone, 'بدون تلفن') AS phone_label,
       CASE
           WHEN phone IS NULL THEN 'نامشخص'
           WHEN phone LIKE '09%' THEN 'موبایل'
           ELSE 'ثابت'
       END AS phone_type
FROM customers
ORDER BY CASE status
             WHEN 'pending' THEN 1
             WHEN 'paid' THEN 2
             ELSE 3
         END,
         id;`
        },
        tip: 'در CASEهای گزارش‌گیری همیشه ELSE را مشخص کنید و نوع خروجی همهٔ شاخه‌ها را یکسان نگه دارید؛ برای شرط‌های بازه‌ای یا NULL از شکل جست‌وجویی (CASE WHEN ...) استفاده کنید.'
    },
    {
        id: 'sql-keyword-check',
        num: '84',
        title: 'CHECK',
        group: 'SQL Keyword Reference',
        summary: 'CHECK یک محدودیت (Constraint) است که شرط منطقی روی داده‌های یک ردیف تعریف می‌کند. پایگاه‌داده هنگام INSERT یا UPDATE بررسی می‌کند که شرط CHECK برای مقدارهای جدید برقرار باشد و در غیر این صورت دستور را رد می‌کند.',
        points: [
            'CHECK می‌تواند در سطح ستون نوشته شود مثل age INT CHECK (age >= 0) یا در سطح جدول مثل CONSTRAINT chk_dates CHECK (start_date <= end_date)؛ اگر شرط چند ستون را درگیر کند باید در سطح جدول تعریف شود.',
            'اگر نتیجهٔ شرط CHECK برابر NULL یا UNKNOWN باشد، محدودیت نقض نمی‌شود و ردیف پذیرفته می‌شود؛ برای جلوگیری از NULL باید هم‌زمان NOT NULL تعریف کنید.',
            'CHECK نمی‌تواند به جدول یا ردیف دیگر ارجاع دهد، زیرپرس‌وجو داشته باشد یا از توابع غیرقطعی مثل CURRENT_TIMESTAMP و RAND() استفاده کند (در بیشتر موتورها).',
            'محدودیت را نام‌گذاری کنید: CONSTRAINT chk_orders_amount CHECK (amount > 0)؛ نام‌گذاری برای گزارش خطا و حذف بعدی با DROP CONSTRAINT ضروری است.',
            'در MySQL نسخه‌های پیش از 8.0.16 محدودیت CHECK تجزیه می‌شد اما اعمال نمی‌شد؛ در نسخه‌های جدید و در PostgreSQL، SQL Server، Oracle و SQLite اعمال می‌شود. افزودن CHECK به جدول دارای داده همهٔ ردیف‌ها را اعتبارسنجی می‌کند.'
        ],
        table: {
            headers: ['پایگاه‌داده', 'اعمال CHECK', 'نکته'],
            rows: [
                ['PostgreSQL', 'بله', 'CHECK روی NULL نقض نمی‌شود'],
                ['SQL Server', 'بله', 'با WITH NOCHECK می‌توان اعتبارسنجی را به تعویق انداخت'],
                ['MySQL 8.0.16+', 'بله', 'نسخه‌های قدیمی‌تر نادیده می‌گرفتند'],
                ['Oracle', 'بله', 'CHECK و NOT NULL هر دو پشتیبانی می‌شوند'],
                ['SQLite', 'بله', 'CHECK بخشی از تعریف جدول است']
            ]
        },
        code: {
            caption: 'تعریف جدول سفارش با چند محدودیت CHECK',
            lang: 'sql',
            source: `CREATE TABLE orders (
    id INT PRIMARY KEY,
    customer_id INT NOT NULL,
    amount DECIMAL(12, 2) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'pending',
    order_date DATE NOT NULL,
    CONSTRAINT chk_orders_amount CHECK (amount > 0),
    CONSTRAINT chk_orders_status
        CHECK (status IN ('pending', 'paid', 'cancelled'))
);`
        },
        extra: {
            caption: 'افزودن CHECK به جدول موجود و آزمون نقض آن',
            lang: 'sql',
            source: `ALTER TABLE customers
ADD CONSTRAINT chk_customers_age CHECK (age >= 18 OR age IS NULL);

-- این درج باید رد شود:
-- INSERT INTO customers (name, age) VALUES ('Ali', 15);

-- درج با age = NULL مجاز است چون شرط UNKNOWN می‌شود:
INSERT INTO customers (name, age) VALUES ('Sara', NULL);`
        },
        tip: 'CHECK برای قوانین ساده و درون‌ردیفی عالی است، اما جای منطق پیچیدهٔ کسب‌وکار یا بررسی وجود داده در جدول دیگر را نمی‌گیرد؛ برای آن از FOREIGN KEY، UNIQUE یا منطق برنامه/تریگر استفاده کنید.'
    },
    {
        id: 'sql-keyword-column',
        num: '85',
        title: 'COLUMN',
        group: 'SQL Keyword Reference',
        summary: 'COLUMN (ستون) یک میدان عمودی در جدول است که نام، نوع داده و محدودیت‌های مشخص دارد. هر ردیف جدول برای هر ستون یک مقدار نگه می‌دارد و ساختار ستون‌ها در CREATE TABLE یا با ALTER TABLE تعیین می‌شود.',
        points: [
            'ستون در CREATE TABLE با نام، نوع داده و گزینه‌هایی مثل NOT NULL، DEFAULT، PRIMARY KEY، UNIQUE، CHECK و REFERENCES تعریف می‌شود؛ مثال: price DECIMAL(12, 2) NOT NULL.',
            'برای تغییر ستون‌ها از ALTER TABLE استفاده می‌شود: ADD COLUMN برای افزودن، DROP COLUMN برای حذف، ALTER COLUMN برای تغییر نوع یا NULL بودن و RENAME COLUMN برای تغییر نام؛ سینتکس دقیق بین موتورها متفاوت است.',
            'در MySQL و برخی موتورها کلمهٔ COLUMN در ADD/DROP صریح و رایج است، در SQL Server و PostgreSQL معمولاً اختیاری است: ALTER TABLE orders ADD note VARCHAR(200); یا ADD COLUMN note VARCHAR(200);',
            'ستون می‌تواند محاسباتی (Generated/Computed) باشد؛ مثلاً total_price به‌صورت GENERATED ALWAYS AS (quantity * unit_price) STORED در MySQL/PostgreSQL یا ستون Computed در SQL Server. مقدار این ستون‌ها مستقیماً در INSERT/UPDATE نوشته نمی‌شود.',
            'ترتیب ستون‌ها در SELECT * دیده می‌شود، اما برای ثبات بهتر است ستون‌ها را در INSERT و SELECT صریح نام‌گذاری کنید؛ نام‌های رزروشده مثل order یا date را بدون نقل‌قول انتخاب نکنید.'
        ],
        table: {
            headers: ['عملیات', 'نمونه دستور', 'نکته'],
            rows: [
                ['تعریف ستون', 'CREATE TABLE t (id INT PRIMARY KEY, name VARCHAR(100) NOT NULL);', 'نام + نوع + محدودیت'],
                ['افزودن ستون', 'ALTER TABLE orders ADD COLUMN note VARCHAR(200);', 'ستون جدید NULL می‌گیرد'],
                ['حذف ستون', 'ALTER TABLE orders DROP COLUMN note;', 'دادهٔ ستون حذف می‌شود'],
                ['تغییر نوع', 'ALTER TABLE products ALTER COLUMN price DECIMAL(14, 2);', 'در MySQL از MODIFY COLUMN'],
                ['تغییر نام', 'ALTER TABLE customers RENAME COLUMN name TO full_name;', 'در SQL Server sp_rename']
            ]
        },
        code: {
            caption: 'ساخت جدول و مدیریت ستون‌ها',
            lang: 'sql',
            source: `CREATE TABLE order_items (
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL CHECK (quantity > 0),
    unit_price DECIMAL(12, 2) NOT NULL,
    total_price DECIMAL(14, 2) GENERATED ALWAYS AS (quantity * unit_price) STORED,
    PRIMARY KEY (order_id, product_id)
);

ALTER TABLE order_items
ADD COLUMN discount DECIMAL(5, 2) DEFAULT 0;

SELECT order_id, product_id, quantity, unit_price, total_price
FROM order_items;`
        },
        extra: {
            caption: 'ستون محاسباتی و محدودیت پیش‌فرض',
            lang: 'sql',
            source: `-- MySQL / PostgreSQL: ستون تولیدشده ذخیره‌شده
CREATE TABLE invoice_lines (
    id INT PRIMARY KEY,
    quantity INT NOT NULL,
    unit_price DECIMAL(12, 2) NOT NULL,
    line_total DECIMAL(14, 2) GENERATED ALWAYS AS (quantity * unit_price) STORED
);

-- SQL Server: ستون محاسباتی
-- line_total AS (quantity * unit_price) PERSISTED

-- نام ستون رزروشده باید نقل‌قول شود (بهتر است انتخاب نشود)
-- SELECT "order", "group" FROM downloads;`
        },
        tip: 'نام ستون‌ها را انگلیسی، معنادار و با سبک یکنواخت (مثل snake_case) انتخاب کنید؛ قبل از حذف یا تغییر نوع ستون روی جدول‌های بزرگ، وابستگی‌ها و داده‌های موجود را بررسی و از جدول نسخهٔ پشتیبان تهیه کنید.'
    },
    {
        id: 'sql-keyword-constraint',
        num: '86',
        title: 'CONSTRAINT',
        group: 'SQL Keyword Reference',
        summary: 'CONSTRAINT (محدودیت) قاعده‌ای است که روی یک ستون یا کل جدول تعریف می‌شود تا یکپارچگی و صحت داده تضمین شود. محدودیت‌ها بخشی از تعریف جدول هستند و پایگاه‌داده هر INSERT، UPDATE یا DELETE را بر اساس آن‌ها بررسی می‌کند.',
        points: [
            'محدودیت‌های اصلی: NOT NULL، UNIQUE، PRIMARY KEY، FOREIGN KEY و CHECK؛ DEFAULT نیز مقدار پیش‌فرض ستون را تعیین می‌کند و در SQL Server به‌عنوان نوعی محدودیت مدیریت می‌شود.',
            'محدودیت سطح ستون در کنار تعریف ستون می‌آید و محدودیت سطح جدول بعد از ستون‌ها نوشته می‌شود؛ کلیدهای ترکیبی (چند ستون) و شرط‌هایی که چند ستون را درگیر می‌کنند باید سطح جدول باشند.',
            'با CONSTRAINT constraint_name محدودیت نام‌گذاری می‌شود: CONSTRAINT pk_orders PRIMARY KEY (id), CONSTRAINT fk_orders_customer FOREIGN KEY (customer_id) REFERENCES customers (id).',
            'نام‌گذاری محدودیت‌ها برای مدیریت بعدی حیاتی است؛ برای حذف FOREIGN KEY یا CHECK در PostgreSQL، SQL Server، Oracle و MySQL (برای برخی انواع) باید نام محدودیت را بدانید و نام‌های تولیدشدهٔ خودکار پایگاه‌داده قابل پیش‌بینی نیستند.',
            'محدودیت‌ها را می‌توان با ALTER TABLE ADD CONSTRAINT اضافه یا با DROP CONSTRAINT حذف کرد؛ در PostgreSQL برخی محدودیت‌ها DEFERRABLE هستند و تا پایان تراکنش اعتبارسنجی می‌شوند؛ در SQL Server می‌توان آن‌ها را NOCHECK کرد اما باید مراقب داده‌های نامعتبر پنهان‌شده بود.'
        ],
        table: {
            headers: ['نوع محدودیت', 'هدف', 'نمونه'],
            rows: [
                ['NOT NULL', 'جلوگیری از مقدار NULL', 'name VARCHAR(100) NOT NULL'],
                ['UNIQUE', 'جلوگیری از مقدار تکراری', 'email VARCHAR(255) UNIQUE'],
                ['PRIMARY KEY', 'شناسهٔ یکتای ردیف', 'id INT PRIMARY KEY'],
                ['FOREIGN KEY', 'یکپارچگی ارجاعی بین جدول‌ها', 'FOREIGN KEY (customer_id) REFERENCES customers (id)'],
                ['CHECK', 'اعتبارسنجی شرط روی ردیف', 'CHECK (amount > 0)'],
                ['DEFAULT', 'مقدار پیش‌فرض هنگام درج', 'status VARCHAR(20) DEFAULT \'pending\'']
            ]
        },
        code: {
            caption: 'تعریف جدول با محدودیت‌های نام‌دار',
            lang: 'sql',
            source: `CREATE TABLE orders (
    id INT NOT NULL,
    customer_id INT NOT NULL,
    amount DECIMAL(12, 2) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'pending',
    order_date DATE NOT NULL,
    CONSTRAINT pk_orders PRIMARY KEY (id),
    CONSTRAINT uq_orders_id UNIQUE (id),
    CONSTRAINT fk_orders_customer
        FOREIGN KEY (customer_id) REFERENCES customers (id),
    CONSTRAINT chk_orders_amount CHECK (amount > 0),
    CONSTRAINT chk_orders_status
        CHECK (status IN ('pending', 'paid', 'cancelled'))
);`
        },
        extra: {
            caption: 'افزودن و حذف محدودیت',
            lang: 'sql',
            source: `ALTER TABLE orders
ADD CONSTRAINT fk_orders_customer
FOREIGN KEY (customer_id) REFERENCES customers (id);

-- حذف محدودیت (نام آن را باید بدانید)
ALTER TABLE orders
DROP CONSTRAINT fk_orders_customer;

-- MySQL برای کلید خارجی:
-- ALTER TABLE orders DROP FOREIGN KEY fk_orders_customer;`
        },
        tip: 'برای هر محدودیت مهم نام معنادار انتخاب کنید و از اعمال محدودیت روی جدول بزرگ در ساعات پرترافیک بپرهیزید؛ افزودن محدودیت ممکن است همهٔ داده‌های موجود را بررسی و جدول را موقتاً قفل کند.'
    },
    {
        id: 'sql-keyword-create',
        num: '87',
        title: 'CREATE',
        group: 'SQL Keyword Reference',
        summary: 'CREATE یک کلمه کلیدی DDL است که برای ساخت اشیای جدید در پایگاه‌داده به کار می‌رود: پایگاه‌داده، جدول، نما، ایندکس، رویه، تابع، تریگر یا اسکیما. هر دستور CREATE سینتکس و مجوز مخصوص خودش را دارد.',
        points: [
            'خانوادهٔ CREATE: CREATE DATABASE، CREATE TABLE، CREATE VIEW، CREATE INDEX، CREATE PROCEDURE، CREATE FUNCTION، CREATE TRIGGER و CREATE SCHEMA؛ هر کدام ساختار داخلی جداگانه‌ای دارند.',
            'بسیاری از موتورها گزینه‌های محافظ مثل IF NOT EXISTS (در MySQL، PostgreSQL و SQLite) یا CREATE OR REPLACE (برای نماها و رویه‌ها در PostgreSQL، MySQL و Oracle) دارند؛ SQL Server برای تغییر رویه/نما از CREATE OR ALTER استفاده می‌کند.',
            'CREATE دستور DDL است؛ در MySQL و Oracle معمولاً به‌صورت خودکار تراکنش را تثبیت می‌کند، اما در PostgreSQL و SQL Server می‌توان DDL را داخل تراکنش اجرا و در صورت خطا Rollback کرد.',
            'ایجاد شیء به مجوز CREATE روی اسکیما/پایگاه‌داده وابسته است؛ در محیط‌های چندکاربره اسکیما را صریح مشخص کنید (مثل dbo.orders در SQL Server) تا شیء در جای درست ساخته شود.',
            'IF NOT EXISTS فقط خطای وجود شیء را سرکوب می‌کند و بررسی نمی‌کند که ساختار موجود با تعریف موردنظر یکی است؛ برای مدیریت تغییرات از Migration و ابزار نسخه‌بندی اسکیما استفاده کنید.'
        ],
        table: {
            headers: ['شیء', 'دستور', 'نکته'],
            rows: [
                ['پایگاه‌داده', 'CREATE DATABASE shop;', 'در SQLite وجود ندارد'],
                ['جدول', 'CREATE TABLE customers (...);', 'ستون‌ها و محدودیت‌ها'],
                ['نما', 'CREATE VIEW active_customers AS SELECT ...;', 'OR REPLACE در برخی موتورها'],
                ['ایندکس', 'CREATE INDEX idx_orders_customer ON orders (customer_id);', 'افزایش سرعت خواندن'],
                ['رویه', 'CREATE PROCEDURE sp_name ...', 'سینتکس هر موتور متفاوت'],
                ['اسکیما', 'CREATE SCHEMA sales;', 'فضای نام اشیاء']
            ]
        },
        code: {
            caption: 'ساخت اسکیما، جدول و ایندکس',
            lang: 'sql',
            source: `CREATE SCHEMA sales;

CREATE TABLE sales.customers (
    id INT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    city VARCHAR(50)
);

CREATE INDEX idx_customers_city
ON sales.customers (city);

CREATE VIEW sales.active_customers AS
SELECT id, name, city
FROM sales.customers
WHERE name IS NOT NULL;`
        },
        extra: {
            caption: 'الگوی IF NOT EXISTS و OR REPLACE',
            lang: 'sql',
            source: `-- MySQL / PostgreSQL / SQLite
CREATE TABLE IF NOT EXISTS customers (
    id INT PRIMARY KEY,
    name VARCHAR(100) NOT NULL
);

-- PostgreSQL / MySQL / Oracle: جایگزینی تعریف نما
CREATE OR REPLACE VIEW active_customers AS
SELECT id, name FROM customers;

-- SQL Server: تغییر رویه یا نما
-- CREATE OR ALTER VIEW dbo.active_customers AS
-- SELECT id, name FROM dbo.customers;`
        },
        tip: 'قبل از اجرای CREATE در محیط عملیاتی، وجود شیء، اسکیما و مجوزها را بررسی کنید؛ برای اسکریپت‌های تکرارشدنی از IF NOT EXISTS یا ابزار Migration استفاده کنید و به خروجی آن به‌عنوان تضمین یکسان بودن ساختار اعتماد نکنید.'
    },
    {
        id: 'sql-keyword-create-database',
        num: '88',
        title: 'CREATE DATABASE',
        group: 'SQL Keyword Reference',
        summary: 'CREATE DATABASE دستور ساخت یک پایگاه‌داده جدید در نمونه (Instance) پایگاه‌داده است. پایگاه‌داده ظرف جدول‌ها، نماها، رویه‌ها، کاربران و تنظیمات است و نام آن باید در همان نمونه یکتا باشد.',
        points: [
            'در MySQL: CREATE DATABASE IF NOT EXISTS shop CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci; برای پشتیبانی کامل فارسی و ایموجی، utf8mb4 توصیه می‌شود.',
            'در SQL Server: CREATE DATABASE shop; و در صورت نیاز CREATE DATABASE shop ON PRIMARY (NAME = shop_data, FILENAME = \'C:\\\\Data\\\\shop.mdf\', SIZE = 100MB) LOG ON (NAME = shop_log, FILENAME = \'C:\\\\Data\\\\shop.ldf\'); مسیرها و حجم‌ها را متناسب با سرور تنظیم کنید.',
            'در PostgreSQL: CREATE DATABASE shop WITH ENCODING \'UTF8\' TEMPLATE template0 OWNER shop_user; این دستور باید بیرون از بلوک تراکنش و از اتصال به پایگاه‌دادهٔ maintenance مثل postgres اجرا شود.',
            'SQLite دستور CREATE DATABASE ندارد؛ پایگاه‌داده یک فایل است که هنگام باز کردن یا اتصال با یک فایل جدید ساخته می‌شود، مثلاً sqlite3 shop.db در خط فرمان.',
            'ساخت پایگاه‌داده به مجوز CREATE DATABASE نیاز دارد (MySQL)، SQL Server به نقش dbcreator یا مجوز CREATE ANY DATABASE و PostgreSQL به CREATEDB یا ابرکاربر وابسته است؛ نام‌های رزروشده و فاصله‌دار را انتخاب نکنید.'
        ],
        table: {
            headers: ['پایگاه‌داده', 'نمونه دستور', 'نکته'],
            rows: [
                ['MySQL', 'CREATE DATABASE shop CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;', 'IF NOT EXISTS هم مجاز است'],
                ['SQL Server', 'CREATE DATABASE shop;', 'فایل‌ها و حجم را می‌توان مشخص کرد'],
                ['PostgreSQL', 'CREATE DATABASE shop ENCODING \'UTF8\';', 'بیرون از تراکنش اجرا شود'],
                ['Oracle', 'پایگاه‌داده معمولاً با DBCA یا CREATE DATABASE ساخته می‌شود', 'سینتکس پیچیده و نصب‌محور'],
                ['SQLite', 'sqlite3 shop.db', 'دستور SQL برای ساخت ندارد']
            ]
        },
        code: {
            caption: 'ساخت پایگاه‌دادهٔ فروشگاه در MySQL و PostgreSQL',
            lang: 'sql',
            source: `-- MySQL
CREATE DATABASE IF NOT EXISTS shop
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE shop;

-- PostgreSQL (از اتصال به پایگاه‌دادهٔ postgres)
CREATE DATABASE shop
WITH ENCODING 'UTF8'
TEMPLATE template0
OWNER shop_user;`
        },
        extra: {
            caption: 'ساخت پایگاه‌داده در SQL Server و بررسی آن',
            lang: 'sql',
            source: `CREATE DATABASE shop
ON PRIMARY (
    NAME = shop_data,
    FILENAME = 'C:\\\\Data\\\\shop.mdf',
    SIZE = 100MB,
    FILEGROWTH = 64MB
)
LOG ON (
    NAME = shop_log,
    FILENAME = 'C:\\\\Data\\\\shop.ldf',
    SIZE = 32MB,
    FILEGROWTH = 32MB
);

SELECT name, create_date
FROM sys.databases
WHERE name = 'shop';`
        },
        tip: 'پیش از ساخت پایگاه‌داده، کدگذاری، Collation، مالک، مسیر فایل‌ها و سیاست پشتیبان‌گیری را مشخص کنید؛ ساخت پایگاه‌داده بدون انتخاب مالک یا محل ذخیرهٔ مناسب بعداً مدیریت را سخت می‌کند.'
    },
    {
        id: 'sql-keyword-create-index',
        num: '89',
        title: 'CREATE INDEX',
        group: 'SQL Keyword Reference',
        summary: 'CREATE INDEX ساختار ایندکس روی یک یا چند ستون جدول می‌سازد تا جست‌وجو، اتصال و مرتب‌سازی سریع‌تر انجام شود. ایندکس یک ساختار کمکی است که به داده‌های جدول اشاره می‌کند و دادهٔ جداگانه‌ای ذخیره نمی‌کند.',
        points: [
            'ساختار پایه: CREATE INDEX idx_orders_customer ON orders (customer_id); برای ایندکس ترکیبی ستون‌ها را با کاما بنویسید: ON orders (customer_id, order_date DESC).',
            'ترتیب ستون‌ها در ایندکس ترکیبی مهم است؛ ایندکس (customer_id, order_date) برای فیلتر یا مرتب‌سازی بر اساس customer_id و سپس order_date کارآمد است و «پیشوند چپ» قاعدهٔ اصلی است.',
            'ایندکس روی ستون‌های به‌شدت جست‌وجوشده و انتخابی مفید است؛ ایندکس روی ستون با تعداد مقادیر یکتای کم (مثل جنسیت یا وضعیت) معمولاً سود کمی دارد و بهینه‌ساز ممکن است از آن استفاده نکند.',
            'هزینهٔ ایندکس: فضای ذخیره‌سازی بیشتر و کندتر شدن INSERT/UPDATE/DELETE چون ایندکس هم باید به‌روزرسانی شود؛ ایندکس‌های اضافی و تکراری را حذف کنید.',
            'برای جدول‌های بزرگ، ساخت ایندکس را در زمان مناسب انجام دهید: PostgreSQL گزینهٔ CONCURRENTLY (بدون قفل نوشتن)، SQL Server Online Index Operations در نسخه‌های Enterprise و MySQL InnoDB معمولاً Online DDL دارد. نتیجه را با EXPLAIN یا Execution Plan بررسی کنید.'
        ],
        table: {
            headers: ['نوع کاربرد', 'ستون‌های پیشنهادی', 'توضیح'],
            rows: [
                ['جست‌وجوی دقیق', 'customer_id', 'ایندکس تک‌ستونی ساده'],
                ['فیلتر + مرتب‌سازی', '(customer_id, order_date DESC)', 'ترتیب ستون‌ها مهم است'],
                ['پوشش ستون‌های SELECT', '(customer_id) INCLUDE (amount)', 'ایندکس پوششی در SQL Server/PG'],
                ['یکتا بودن', 'CREATE UNIQUE INDEX ... ON customers (email)', 'جلوگیری از تکرار']
            ]
        },
        code: {
            caption: 'ساخت ایندکس ترکیبی برای گزارش سفارش‌ها',
            lang: 'sql',
            source: `CREATE INDEX idx_orders_customer_date
ON orders (customer_id, order_date DESC);

SELECT id, customer_id, order_date, amount
FROM orders
WHERE customer_id = 10
  AND order_date >= '2026-01-01'
ORDER BY order_date DESC;`
        },
        extra: {
            caption: 'ایندکس یکتا و ایندکس جزئی (Partial)',
            lang: 'sql',
            source: `-- یکتایی ایمیل در PostgreSQL / SQL Server / MySQL
CREATE UNIQUE INDEX uq_customers_email
ON customers (email);

-- PostgreSQL: ایندکس فقط برای سفارش‌های پرداخت‌شده
CREATE INDEX idx_orders_paid_date
ON orders (order_date)
WHERE status = 'paid';

-- MySQL: ایندکس با طول مشخص روی متن
-- CREATE INDEX idx_customers_name ON customers (name(100));`
        },
        tip: 'قبل از ساخت ایندکس، پرس‌وجوهای واقعی و Execution Plan را ببینید تا بدانید کدام ایندکس مصرف می‌شود؛ برای هر جدول چند ایندکس هدفمند بهتر از انبوهی از ایندکس‌های تکراری است و مصرف فضای دیسک و هزینهٔ نوشتن را هم بسنجید.'
    },
    {
        id: 'sql-keyword-create-or-replace-view',
        num: '90',
        title: 'CREATE OR REPLACE VIEW',
        group: 'SQL Keyword Reference',
        summary: 'CREATE OR REPLACE VIEW یک دستور رایج در چند پایگاه‌داده است که در یک مرحله نمای موجود را با تعریف جدید جایگزین می‌کند یا اگر نما وجود نداشته باشد آن را می‌سازد. این کار از حذف و ساخت مجدد نما و از دست رفتن مجوزها جلوگیری می‌کند.',
        points: [
            'در PostgreSQL، Oracle، MySQL و MariaDB پشتیبانی می‌شود: CREATE OR REPLACE VIEW active_customers AS SELECT ...; در SQL Server معادل آن CREATE OR ALTER VIEW است و SQLite هیچ‌کدام را ندارد و باید DROP VIEW سپس CREATE VIEW انجام شود.',
            'برای جلوگیری از خطا و حفظ مصرف‌کنندگان، نام و ترتیب ستون‌های خروجی را تغییر ندهید؛ اضافه‌کردن ستون جدید به انتهای SELECT امن‌تر است. در PostgreSQL اگر نام یا نوع ستون‌های موجود تغییر کند معمولاً خطا می‌دهد مگر اینکه نام ستون‌ها را صریح در سر VIEW بنویسید.',
            'در صورت امکان فهرست ستون‌ها را بعد از نام نما صریح بنویسید: CREATE OR REPLACE VIEW v (id, name) AS SELECT ...؛ این کار قرارداد نما را مستند می‌کند و تغییر نام ستون‌های جدول پایه را از مصرف‌کننده پنهان می‌کند.',
            'جایگزینی نما مجوزهای اعطاشده روی خود نما را (در موتورهایی که این دستور را پشتیبانی می‌کنند) حفظ می‌کند، اما اگر تعریف جدید به جدول‌هایی دسترسی داشته باشد که کاربران اجازهٔ خواندنشان را ندارند، وابستگی‌ها و مجوزها را بررسی کنید.',
            'CREATE OR REPLACE فقط برای نمای معمولی است؛ برای نمای مادی‌شده (Materialized View) در PostgreSQL باید REFRESH MATERIALIZED VIEW یا بازسازی انجام شود و در SQL Server Indexed View با CREATE OR ALTER VIEW مدیریت می‌شود.'
        ],
        table: {
            headers: ['پایگاه‌داده', 'دستور جایگزینی', 'نکته'],
            rows: [
                ['PostgreSQL', 'CREATE OR REPLACE VIEW v AS ...', 'نام و نوع ستون‌ها باید سازگار بماند'],
                ['MySQL / MariaDB', 'CREATE OR REPLACE VIEW v AS ...', 'مجوزها حفظ می‌شود'],
                ['Oracle', 'CREATE OR REPLACE VIEW v AS ...', 'پشتیبانی کامل'],
                ['SQL Server', 'CREATE OR ALTER VIEW dbo.v AS ...', 'OR REPLACE وجود ندارد'],
                ['SQLite', 'DROP VIEW v; CREATE VIEW v AS ...', 'هر دو دستور لازم است']
            ]
        },
        code: {
            caption: 'به‌روزرسانی تعریف یک نما با CREATE OR REPLACE VIEW',
            lang: 'sql',
            source: `CREATE OR REPLACE VIEW active_customers AS
SELECT c.id,
       c.name,
       c.city,
       COUNT(o.id) AS order_count
FROM customers AS c
LEFT JOIN orders AS o
    ON o.customer_id = c.id
   AND o.status = 'paid'
WHERE c.age >= 18
GROUP BY c.id, c.name, c.city;`
        },
        extra: {
            caption: 'نمای با فهرست ستون صریح و معادل SQL Server',
            lang: 'sql',
            source: `CREATE OR REPLACE VIEW active_customers (id, name, city, order_count) AS
SELECT c.id, c.name, c.city, COUNT(o.id)
FROM customers AS c
LEFT JOIN orders AS o ON o.customer_id = c.id
WHERE c.age >= 18
GROUP BY c.id, c.name, c.city;

-- SQL Server
-- CREATE OR ALTER VIEW dbo.active_customers AS
-- SELECT c.id, c.name, c.city, COUNT(o.id) AS order_count
-- FROM dbo.customers AS c
-- LEFT JOIN dbo.orders AS o ON o.customer_id = c.id
-- WHERE c.age >= 18
-- GROUP BY c.id, c.name, c.city;`
        },
        tip: 'قبل از جایگزینی نما، پرس‌وجوها و نماهای وابسته را بررسی کنید و قرارداد ستون‌های خروجی را تغییر ندهید؛ برای تغییرات ساختاری بزرگ‌تر، نام جدید بسازید، مصرف‌کنندگان را مهاجرت دهید و سپس نمای قدیمی را حذف کنید.'
    },
    {
        id: 'sql-keyword-create-table',
        num: '91',
        title: 'CREATE TABLE',
        group: 'SQL Keyword Reference',
        summary: 'CREATE TABLE دستور ساخت جدول جدید با ستون‌ها، نوع داده‌ها و محدودیت‌هاست. طراحی درست جدول از ابتدا، صحت داده، سرعت پرس‌وجو و سادگی نگهداری را تعیین می‌کند.',
        points: [
            'ساختار: CREATE TABLE [IF NOT EXISTS] schema.table (column_name data_type [constraints], ..., [table_constraints]); هر ستون نام، نوع و محدودیت‌های اختیاری دارد.',
            'محدودیت‌های سطح ستون مثل NOT NULL، UNIQUE، PRIMARY KEY، CHECK و REFERENCES و محدودیت‌های سطح جدول مثل PRIMARY KEY (a, b) و FOREIGN KEY (customer_id) REFERENCES customers (id) را می‌توان در همان دستور تعریف کرد.',
            'DEFAULT مقدار پیش‌فرض، AUTO_INCREMENT/IDENTITY/GENERATED AS IDENTITY برای ستون‌های خودافزا و نوع دادهٔ مناسب (مثل DECIMAL برای پول) را در تعریف جدول مشخص کنید.',
            'CREATE TABLE ... AS SELECT (CTAS) یا SELECT ... INTO در SQL Server می‌تواند جدول را از نتیجهٔ پرس‌وجو بسازد، اما معمولاً محدودیت‌ها و ایندکس‌ها منتقل نمی‌شوند؛ برای جدول موقت از CREATE TEMPORARY TABLE (MySQL/PostgreSQL) یا #temp (SQL Server) استفاده کنید.',
            'پیش از ساخت جدول در محیط واقعی، نام‌گذاری اسکیما، کلید اصلی، کلیدهای خارجی، ایندکس‌های لازم و مجوزها را بررسی کنید؛ اجرای دوبارهٔ اسکریپت با IF NOT EXISTS خطای وجود جدول را مهار می‌کند اما ساختار موجود را تغییر نمی‌دهد.'
        ],
        table: {
            headers: ['بخش', 'نمونه', 'نکته'],
            rows: [
                ['نام جدول و اسکیما', 'CREATE TABLE sales.orders (...)', 'نام معنادار و غیررزرو'],
                ['ستون‌ها و نوع داده', 'amount DECIMAL(12, 2) NOT NULL', 'نوع متناسب با داده'],
                ['کلید اصلی', 'PRIMARY KEY (id)', 'یکتا و غیرNULL'],
                ['کلید خارجی', 'FOREIGN KEY (customer_id) REFERENCES customers (id)', 'یکپارچگی ارجاعی'],
                ['مقدار پیش‌فرض', 'status VARCHAR(20) DEFAULT \'pending\'', 'برای ستون‌های پرتکرار'],
                ['ایندکس', 'CREATE INDEX ... (customer_id)', 'بعد یا هم‌زمان با جدول']
            ]
        },
        code: {
            caption: 'ساخت جدول سفارش‌ها با ستون‌ها و محدودیت‌ها',
            lang: 'sql',
            source: `CREATE TABLE orders (
    id INT PRIMARY KEY,
    customer_id INT NOT NULL,
    amount DECIMAL(12, 2) NOT NULL CHECK (amount >= 0),
    status VARCHAR(20) NOT NULL DEFAULT 'pending',
    order_date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_orders_customer
        FOREIGN KEY (customer_id) REFERENCES customers (id),
    CONSTRAINT chk_orders_status
        CHECK (status IN ('pending', 'paid', 'cancelled'))
);`
        },
        extra: {
            caption: 'ساخت جدول از پرس‌وجو و جدول موقت',
            lang: 'sql',
            source: `-- MySQL / PostgreSQL: ساخت جدول از نتیجهٔ SELECT
CREATE TABLE customers_tehran AS
SELECT id, name, city, age
FROM customers
WHERE city = 'Tehran';

-- SQL Server
-- SELECT id, name, city, age
-- INTO customers_tehran
-- FROM customers
-- WHERE city = 'Tehran';

-- PostgreSQL: جدول موقت فقط در همین اتصال
CREATE TEMPORARY TABLE temp_customer_ids AS
SELECT id FROM customers WHERE city = 'Tehran';`
        },
        tip: 'جدول را با کلید اصلی و کلیدهای خارجی معنادار طراحی کنید و برای جدول‌های بزرگ از ابتدا به اندازهٔ رشد، ایندکس‌ها و نوع ستون‌ها فکر کنید؛ تغییر ساختار بعدی همیشه هزینهٔ بیشتری از طراحی درست اولیه دارد.'
    },
    {
        id: 'sql-keyword-create-procedure',
        num: '92',
        title: 'CREATE PROCEDURE',
        group: 'SQL Keyword Reference',
        summary: 'CREATE PROCEDURE یک دستور DDL برای ذخیرهٔ مجموعه‌ای از دستورهای SQL با نام مشخص در پایگاه‌داده است. رویه را می‌توان با پارامترهای ورودی/خروجی فراخوانی کرد و سینتکس آن بین MySQL، SQL Server، PostgreSQL و Oracle تفاوت‌های زیادی دارد.',
        points: [
            'در MySQL ساختار: CREATE PROCEDURE proc_name(IN p_id INT) BEGIN ... END; به‌دلیل وجود سمی‌کالن داخل بدنه معمولاً DELIMITER را موقتاً تغییر می‌دهند و در پایان DELIMITER ; را برمی‌گردانند.',
            'در SQL Server: CREATE [OR ALTER] PROCEDURE dbo.proc_name @CustomerId INT AS BEGIN SET NOCOUNT ON; SELECT ...; END; و فراخوانی با EXEC dbo.proc_name @CustomerId = 1.',
            'در PostgreSQL: CREATE PROCEDURE proc_name(p_id INT) LANGUAGE plpgsql AS $$ BEGIN ...; END; $$; و فراخوانی با CALL proc_name(1)؛ برای برگرداندن مجموعه ردیف معمولاً از FUNCTION یا PROCEDURE با INOUT استفاده می‌شود.',
            'پارامترها می‌توانند IN (ورودی)، OUT یا INOUT باشند؛ در MySQL و SQL Server خروجی RETURN معمولاً کد وضعیت است و دادهٔ خروجی با OUT یا SELECT برمی‌گردد؛ برای تغییرات چندمرحله‌ای داخل رویه از تراکنش و مدیریت خطا استفاده کنید.',
            'رویه با DROP PROCEDURE حذف یا با CREATE OR REPLACE / CREATE OR ALTER جایگزین می‌شود؛ مجوز CREATE PROCEDURE برای ساخت و EXECUTE برای اجرا لازم است. از ساختن پویا با CONCAT ورودی کاربر پرهیز کنید چون خطر SQL Injection دارد.'
        ],
        table: {
            headers: ['پایگاه‌داده', 'ساختار نمونه', 'فراخوانی'],
            rows: [
                ['MySQL', 'CREATE PROCEDURE p(IN id INT) BEGIN ... END;', 'CALL p(1);'],
                ['SQL Server', 'CREATE PROCEDURE dbo.p @id INT AS BEGIN ... END;', 'EXEC dbo.p @id = 1;'],
                ['PostgreSQL', 'CREATE PROCEDURE p(id INT) LANGUAGE plpgsql AS $$ ... $$;', 'CALL p(1);'],
                ['Oracle', 'CREATE PROCEDURE p (id IN NUMBER) IS BEGIN ... END;', 'EXEC p(1);']
            ]
        },
        code: {
            caption: 'ساخت رویهٔ ساده در MySQL',
            lang: 'sql',
            source: `DELIMITER $$

CREATE PROCEDURE get_customer_orders(IN p_customer_id INT)
BEGIN
    SELECT id, amount, status, order_date
    FROM orders
    WHERE customer_id = p_customer_id
    ORDER BY order_date DESC;
END$$

DELIMITER ;

CALL get_customer_orders(1);`
        },
        extra: {
            caption: 'رویهٔ پارامتری در SQL Server با بررسی ورودی',
            lang: 'sql',
            source: `CREATE OR ALTER PROCEDURE dbo.get_customer_orders
    @CustomerId INT,
    @OnlyPaid BIT = 0
AS
BEGIN
    SET NOCOUNT ON;

    SELECT id, amount, status, order_date
    FROM dbo.orders
    WHERE customer_id = @CustomerId
      AND (@OnlyPaid = 0 OR status = 'paid')
    ORDER BY order_date DESC;
END;

EXEC dbo.get_customer_orders @CustomerId = 1, @OnlyPaid = 1;`
        },
        tip: 'رویه‌ها را برای منطق پایدار داده و کنترل دسترسی کاربران به جدول‌ها مفید بدانید، اما منطق کسب‌وکار پیچیده را بیش از حد داخل پایگاه‌داده متمرکز نکنید؛ سینتکس رویه‌ها بین موتورها منتقل نمی‌شود، پس وابستگی به یک پایگاه‌داده خاص را آگاهانه بپذیرید.'
    },
    {
        id: 'sql-keyword-create-unique-index',
        num: '93',
        title: 'CREATE UNIQUE INDEX',
        group: 'SQL Keyword Reference',
        summary: 'CREATE UNIQUE INDEX ایندکسی می‌سازد که هم برای جست‌وجوی سریع استفاده می‌شود و هم تضمین می‌کند مقدارهای ستون یا ترکیب ستون‌ها در جدول تکراری نباشند. این ایندکس معمولاً ابزار پیاده‌سازی محدودیت UNIQUE است، اما می‌تواند مستقل از آن هم ساخته شود.',
        points: [
            'ساختار: CREATE UNIQUE INDEX uq_customers_email ON customers (email); برای ترکیب چند ستون: ON order_items (order_id, product_id)؛ نام‌گذاری با پیشوند uq_ خوانایی را بهتر می‌کند.',
            'تفاوت با محدودیت UNIQUE: محدودیت بخشی از تعریف منطقی جدول است و معمولاً ایندکس یکتا را خودکار می‌سازد؛ ایندکس مستقل انعطاف بیشتری در حذف و مدیریت دارد اما در بعضی موتورها ابزارهای مدل‌سازی/ORM آن را به‌عنوان محدودیت نمی‌شناسند.',
            'رفتار با NULL بین موتورها متفاوت است: PostgreSQL، MySQL، SQLite و Oracle چندین NULL را مجاز می‌دانند (NULLها متمایز شمرده می‌شوند)، اما در SQL Server ایندکس یکتا معمولاً فقط یک NULL را می‌پذیرد؛ برای چند NULL در SQL Server از ایندکس فیلترشده USING WHERE email IS NOT NULL استفاده کنید.',
            'ایندکس یکتا روی جدول بزرگ ممکن است هنگام ساخت قفل ایجاد کند و اگر دادهٔ تکراری وجود داشته باشد دستور شکست می‌خورد؛ ابتدا با GROUP BY و HAVING COUNT(*) > 1 داده‌های تکراری را پیدا و پاک کنید. PostgreSQL گزینهٔ CONCURRENTLY دارد.',
            'هزینهٔ نوشتن و فضای ذخیره‌سازی را در نظر بگیرید؛ ایندکس یکتا روی ستون‌هایی که واقعاً باید یکتا باشند بگذارید و برای حذف آن از DROP INDEX (یا DROP CONSTRAINT اگر محدودیت ساخته شده) استفاده کنید.'
        ],
        table: {
            headers: ['ویژگی', 'ایندکس یکتا', 'محدودیت UNIQUE'],
            rows: [
                ['جلوگیری از تکرار', 'بله', 'بله'],
                ['ساخت ایندکس خودکار', 'خودش ایندکس است', 'معمولاً ایندکس یکتا می‌سازد'],
                ['اعمال در ORM/مدل داده', 'وابسته به ابزار', 'به‌طور مستقیم قابل تعریف'],
                ['ایندکس فیلترشده/جزئی', 'در PostgreSQL و SQL Server', 'معمولاً نه'],
                ['چند مقدار NULL', 'PG/MySQL/SQLite بله؛ SQL Server فقط یک NULL', 'معمولاً مانند ایندکس یکتا']
            ]
        },
        code: {
            caption: 'ساخت ایندکس یکتا برای ایمیل و شمارهٔ سفارش',
            lang: 'sql',
            source: `CREATE UNIQUE INDEX uq_customers_email
ON customers (email);

CREATE UNIQUE INDEX uq_orders_order_number
ON orders (order_number);`
        },
        extra: {
            caption: 'ایندکس یکتای ترکیبی و ایندکس فیلترشده',
            lang: 'sql',
            source: `-- هر مشتری در هر روز فقط یک سفارش فعال داشته باشد (PostgreSQL)
CREATE UNIQUE INDEX uq_customer_daily_order
ON orders (customer_id, order_date)
WHERE status <> 'cancelled';

-- SQL Server: اجازهٔ چند NULL با ایندکس فیلترشده
CREATE UNIQUE INDEX uq_customers_email_not_null
ON dbo.customers (email)
WHERE email IS NOT NULL;`
        },
        tip: 'قبل از ساخت ایندکس یکتا، داده‌های تکراری را با SELECT column, COUNT(*) FROM table GROUP BY column HAVING COUNT(*) > 1 بررسی کنید و رفتار NULL را در موتور هدف مشخص کنید؛ ایندکس یکتا بدون آگاهی از آن می‌تواند درج‌های معتبر را رد کند.'
    },
    {
        id: 'sql-keyword-create-view',
        num: '94',
        title: 'CREATE VIEW',
        group: 'SQL Keyword Reference',
        summary: 'CREATE VIEW یک جدول مجازی از نتیجهٔ یک پرس‌وجوی SELECT می‌سازد. نمای معمولی دادهٔ جداگانه‌ای ذخیره نمی‌کند و هر بار که از آن SELECT می‌کنید، پرس‌وجوی زیرین اجرا می‌شود؛ بنابراین نما می‌تواند پیچیدگی پرس‌وجوها را پنهان و دسترسی به ستون‌ها را محدود کند.',
        points: [
            'ساختار: CREATE VIEW schema.view_name AS SELECT ...; و برای جایگزینی در موتورهایی که پشتیبانی می‌کنند CREATE OR REPLACE VIEW؛ در SQL Server از CREATE OR ALTER VIEW و در SQLite از DROP VIEW سپس CREATE VIEW استفاده کنید.',
            'می‌توانید نام ستون‌های خروجی را صریح تعیین کنید: CREATE VIEW active_customers (id, name, city) AS SELECT id, name, city FROM customers WHERE age >= 18؛ این کار قرارداد خروجی را پایدارتر می‌کند.',
            'نما برای ساده‌سازی گزارش‌ها، پنهان‌کردن پیچیدگی JOINها، محدودکردن ستون‌های حساس و ایجاد لایهٔ سازگاری استفاده می‌شود؛ با GRANT SELECT روی نما می‌توان دسترسی را محدودتر از جدول پایه کنترل کرد.',
            'همهٔ نماها قابل به‌روزرسانی نیستند؛ اگر نما شامل GROUP BY، DISTINCT، توابع تجمعی، UNION، زیرپرس‌وجو یا JOIN چندجدولی باشد، INSERT/UPDATE/DELETE روی آن معمولاً محدود یا غیرمجاز است. WITH CHECK OPTION جلوی درج ردیف‌هایی را که شرط نما را نقض کنند می‌گیرد.',
            'نما به جدول‌های پایه وابسته است؛ حذف یا تغییر ستون پایه می‌تواند نما را نامعتبر کند. در PostgreSQL و Oracle نمای مادی‌شده (Materialized View) و در SQL Server Indexed View داده‌ها را ذخیره می‌کند و باید به‌روزرسانی/بازسازی شود.'
        ],
        table: {
            headers: ['کاربرد', 'مزیت', 'نکته'],
            rows: [
                ['ساده‌سازی گزارش', 'پنهان‌کردن JOINهای پیچیده', 'در SELECTهای روزمره کوتاه‌تر می‌شود'],
                ['امنیت ستون‌ها', 'محدودکردن ستون‌های قابل مشاهده', 'مجوز SELECT روی نما بدهید'],
                ['سازگاری عقب‌رو', 'پوشاندن تغییر نام ستون پایه', 'فهرست ستون را صریح بنویسید'],
                ['فیلتر ثابت', 'نمایش فقط ردیف‌های فعال', 'WITH CHECK OPTION برای درج'],
                ['خلاصه‌سازی', 'پیش‌محاسبه در Materialized View', 'نیازمند REFRESH است']
            ]
        },
        code: {
            caption: 'ساخت نمای مشتریان فعال و پرس‌وجو از آن',
            lang: 'sql',
            source: `CREATE VIEW active_customers AS
SELECT c.id,
       c.name,
       c.city,
       COUNT(o.id) AS paid_orders
FROM customers AS c
LEFT JOIN orders AS o
    ON o.customer_id = c.id
   AND o.status = 'paid'
WHERE c.age >= 18
GROUP BY c.id, c.name, c.city;

SELECT name, city, paid_orders
FROM active_customers
WHERE paid_orders > 1
ORDER BY paid_orders DESC;`
        },
        extra: {
            caption: 'نمای قابل به‌روزرسانی با WITH CHECK OPTION',
            lang: 'sql',
            source: `CREATE VIEW tehran_customers AS
SELECT id, name, city, age
FROM customers
WHERE city = 'Tehran'
WITH CHECK OPTION;

-- مجاز است چون شهر تهران است:
INSERT INTO tehran_customers (name, city, age)
VALUES ('Ali', 'Tehran', 25);

-- رد می‌شود چون شرط نما را نقض می‌کند:
-- INSERT INTO tehran_customers (name, city, age)
-- VALUES ('Sara', 'Shiraz', 22);

DROP VIEW tehran_customers;`
        },
        tip: 'نما را جایگزین بهینه‌سازی پرس‌وجو ندانید؛ نما فقط پرس‌وجوی زیرین را بسته‌بندی می‌کند. برای نماهای پرکاربرد روی جدول‌های بزرگ، وابستگی‌ها، Execution Plan و نیاز به Materialized View را بررسی کنید.'
    },
    {
        id: 'sql-keyword-database',
        num: '95',
        title: 'DATABASE',
        group: 'SQL Keyword Reference',
        summary: 'DATABASE یک ظرف منطقی برای نگهداری جدول‌ها، نماها، رویه‌ها، ایندکس‌ها، کاربران و تنظیمات است. در SQL Server و MySQL هر نمونه (Instance) می‌تواند چند پایگاه‌داده داشته باشد؛ در PostgreSQL هر اتصال به یک پایگاه‌دادهٔ مشخص برقرار می‌شود و اسکیماها داخل آن قرار می‌گیرند.',
        points: [
            'در MySQL انتخاب پایگاه‌داده با USE shop; انجام می‌شود؛ در SQL Server با USE shop; یا نام کامل سه‌بخشی shop.dbo.orders؛ در PostgreSQL پایگاه‌داده در رشتهٔ اتصال مشخص می‌شود و اسکیماها با search_path انتخاب می‌شوند.',
            'در Oracle مفهوم Database با Instance متفاوت است و معمولاً یک کاربر/اسکیما داخل پایگاه‌داده داریم؛ در SQLite هر پایگاه‌داده یک فایل مستقل است و اتصال به فایل یعنی انتخاب همان پایگاه‌داده.',
            'پایگاه‌داده‌های سیستمی مثل master، tempdb، model و msdb در SQL Server، پایگاه‌داده‌های mysql، performance_schema، sys و information_schema در MySQL و پایگاه‌داده‌های postgres/template در PostgreSQL را نباید با داده‌های کاری مخلوط کنید.',
            'برای ساخت، حذف، پشتیبان‌گیری و بازیابی پایگاه‌داده به مجوزهای مدیریتی نیاز دارید؛ ساخت پایگاه‌داده بدون تعیین مالک، کدگذاری و Collation مناسب می‌تواند بعداً دردسرساز شود.',
            'پیش از اجرای دستور روی پایگاه‌داده، همیشه نام پایگاه‌دادهٔ فعلی و سرور را بررسی کنید؛ اجرای UPDATE یا DROP روی پایگاه‌دادهٔ اشتباه یکی از خطرناک‌ترین اشتباهات رایج است.'
        ],
        table: {
            headers: ['پایگاه‌داده', 'مفهوم', 'انتخاب / بررسی'],
            rows: [
                ['MySQL', 'چند Database در هر Instance', 'USE shop; / SELECT DATABASE();'],
                ['SQL Server', 'چند Database در هر Instance', 'USE shop; / SELECT DB_NAME();'],
                ['PostgreSQL', 'Database شامل Schemaها', 'رشتهٔ اتصال / SELECT current_database();'],
                ['Oracle', 'Database و Schema کاربر', 'ALTER SESSION SET CURRENT_SCHEMA = ...'],
                ['SQLite', 'هر فایل یک Database', 'sqlite3 shop.db']
            ]
        },
        code: {
            caption: 'ساخت، انتخاب و بررسی پایگاه‌داده در MySQL',
            lang: 'sql',
            source: `CREATE DATABASE IF NOT EXISTS shop
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE shop;

SELECT DATABASE() AS current_db;

SHOW TABLES;`
        },
        extra: {
            caption: 'بررسی پایگاه‌داده‌ها در SQL Server و PostgreSQL',
            lang: 'sql',
            source: `-- SQL Server: فهرست پایگاه‌داده‌ها و پایگاه‌دادهٔ فعلی
SELECT name, create_date, state_desc
FROM sys.databases
ORDER BY name;

SELECT DB_NAME() AS current_db;

-- PostgreSQL: فهرست پایگاه‌داده‌ها (از اتصال به postgres)
-- SELECT datname, pg_size_pretty(pg_database_size(datname)) AS size
-- FROM pg_database
-- ORDER BY datname;

-- PostgreSQL: پایگاه‌دادهٔ فعلی
SELECT current_database() AS current_db;`
        },
        tip: 'قبل از اجرای دستورهای تغییر داده یا ساختار، نام سرور و پایگاه‌داده را بررسی کنید و در اسکریپت‌های عملیاتی نام پایگاه‌داده را صریح بنویسید؛ برای داده‌های حساس، پایگاه‌دادهٔ توسعه و تولید را جدا نگه دارید و پشتیبان‌گیری را فراموش نکنید.'
    }
);
