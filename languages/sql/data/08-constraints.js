COURSE_LESSONS.push(
    {
        id: 'sql-constraints',
        num: '52',
        title: 'SQL Constraints',
        group: 'SQL Constraints',
        summary: 'محدودیت‌ها (Constraints) قوانینی هستند که روی ستون‌ها یا جدول تعریف می‌شوند تا پایگاه‌داده از صحت و یکپارچگی داده محافظت کند. هر INSERT، UPDATE یا DELETE باید این قوانین را رعایت کند.',
        points: [
            'محدودیت‌های اصلی عبارت‌اند از NOT NULL (اجباری‌بودن مقدار)، UNIQUE (یکتایی)، PRIMARY KEY (شناسه یکتا و غیرNULL)، FOREIGN KEY (ارتباط معتبر با جدول دیگر)، CHECK (شرط اعتبار) و DEFAULT (مقدار پیش‌فرض).',
            'محدودیت ستونی کنار تعریف همان ستون نوشته می‌شود: email VARCHAR(255) UNIQUE؛ محدودیت سطح جدول بعد از تعریف ستون‌ها می‌آید و برای کلیدهای مرکب یا نام‌گذاری صریح مناسب است.',
            'نام‌گذاری محدودیت‌ها با CONSTRAINT name ... توصیه می‌شود؛ مثلاً CONSTRAINT uq_customers_email UNIQUE (email). بدون نام، پایگاه‌داده نام خودکار می‌سازد که پیدا کردن و حذف آن سخت‌تر است.',
            'محدودیت‌ها هنگام درج و ویرایش داده اعمال می‌شوند؛ داده نامعتبر با خطا رد می‌شود و در صورت استفاده از تراکنش می‌توانید خطا را مدیریت کنید.',
            'قبل از افزودن محدودیت به جدول موجود، باید داده‌های فعلی آن را بررسی کنید؛ اگر ردیف‌های ناقض قانون وجود داشته باشند، ALTER TABLE ... ADD CONSTRAINT ناموفق می‌شود.',
            'اعتبارسنجی در برنامه و پایگاه‌داده مکمل هم هستند، نه جایگزین یکدیگر؛ برنامه پیام کاربرپسند می‌دهد و محدودیت پایگاه‌داده از ورود داده نامعتبر از هر مسیری جلوگیری می‌کند.',
            'پشتیبانی CHECK در MySQL از نسخه 8.0.16 واقعاً اعمال می‌شود؛ در نسخه‌های قدیمی‌تر این عبارت پذیرفته می‌شد اما نادیده گرفته می‌شد. در SQL Server، Oracle، PostgreSQL و SQLite اعمال می‌شود.',
            'DEFAULT از نظر فنی یک مقدار پیش‌فرض است و در برخی پایگاه‌داده‌ها به عنوان محدودیت دسته‌بندی نمی‌شود، اما در کنار سایر محدودیت‌ها آموزش داده می‌شود.'
        ],
        table: {
            headers: ['محدودیت', 'هدف', 'NULL مجاز است؟', 'تعداد در جدول'],
            rows: [
                ['NOT NULL', 'مقدار ستون نباید NULL باشد', 'خیر', 'چند ستون'],
                ['UNIQUE', 'مقدار یا ترکیب مقادیر یکتا باشد', 'بستگی به پایگاه‌داده دارد', 'چند محدودیت'],
                ['PRIMARY KEY', 'شناسه یکتای هر ردیف', 'خیر', 'فقط یک مورد (می‌تواند مرکب باشد)'],
                ['FOREIGN KEY', 'ارجاع به ردیف معتبر جدول دیگر', 'بله اگر ستون NULLپذیر باشد', 'چند محدودیت'],
                ['CHECK', 'شرط اعتبار روی همان ردیف', 'در صورت UNKNOWN عبور می‌کند', 'چند محدودیت'],
                ['DEFAULT', 'مقدار جایگزین هنگام حذف ستون از INSERT', 'به NOT NULL ستون بستگی دارد', 'برای هر ستون']
            ]
        },
        code: {
            caption: 'ساخت جدول با محدودیت‌های نام‌گذاری‌شده',
            lang: 'sql',
            source: `CREATE TABLE customers (
    id INT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL,
    city VARCHAR(50) DEFAULT 'Tehran',
    age INT,
    CONSTRAINT pk_customers PRIMARY KEY (id),
    CONSTRAINT uq_customers_email UNIQUE (email),
    CONSTRAINT chk_customers_age CHECK (age >= 0)
);`
        },
        extra: {
            caption: 'افزودن محدودیت به جدول موجود و بررسی داده ناقض',
            lang: 'sql',
            source: `-- بررسی داده‌هایی که افزودن CHECK را ناموفق می‌کنند
SELECT id, name, age
FROM customers
WHERE age < 0;

ALTER TABLE customers
ADD CONSTRAINT chk_customers_age CHECK (age IS NULL OR age >= 0);

-- حذف محدودیت در PostgreSQL / SQL Server
-- ALTER TABLE customers DROP CONSTRAINT chk_customers_age;`
        },
        tip: 'قبل از افزودن هر محدودیت به جدول بزرگ، با پرس‌وجوی SELECT ردیف‌های ناقض قانون را پیدا و اصلاح کنید؛ سپس محدودیت را اضافه کنید تا عملیات بدون خطا انجام شود.'
    },
    {
        id: 'sql-not-null',
        num: '53',
        title: 'SQL NOT NULL',
        group: 'SQL Constraints',
        summary: 'محدودیت NOT NULL اجبار می‌کند که یک ستون همیشه مقدار داشته باشد و نتواند NULL بپذیرد. این محدودیت برای ستون‌های کلیدی مثل نام، ایمیل، تاریخ ثبت و کلیدها ضروری است.',
        points: [
            'ساختار در CREATE TABLE: column_name TYPE NOT NULL; هر INSERT باید برای این ستون مقدار بدهد یا ستون DEFAULT داشته باشد، وگرنه خطا رخ می‌دهد.',
            'NOT NULL فقط NULL را رد می‌کند؛ رشته خالی (\'\')، صفر یا فاصله همچنان مقدار معتبر محسوب می‌شوند. اگر این‌ها هم نامعتبرند، باید CHECK یا اعتبارسنجی اضافه کنید.',
            'DEFAULT به تنهایی NOT NULL ایجاد نمی‌کند؛ ستونی که DEFAULT دارد اما NOT NULL ندارد می‌تواند صراحتاً NULL بگیرد.',
            'اگر UPDATE مقدار ستون NOT NULL را NULL کند، دستور رد می‌شود؛ همین قانون روی UPDATE کردن ستون کلید اصلی یا FOREIGN KEY هم اثر دارد.',
            'برای افزودن NOT NULL به ستون موجود، ابتدا ردیف‌های NULL را با مقدار مناسب پر کنید؛ سپس ساختار را تغییر دهید. در غیر این صورت دستور خطا می‌دهد.',
            'نحوه تغییر NOT NULL بین پایگاه‌داده‌ها متفاوت است: PostgreSQL از ALTER COLUMN ... SET NOT NULL، SQL Server از ALTER COLUMN ... NOT NULL و MySQL از MODIFY COLUMN ... NOT NULL استفاده می‌کند؛ SQLite برای تغییر آن نیاز به بازسازی جدول دارد.',
            'در بیشتر پایگاه‌داده‌ها PRIMARY KEY خودش NOT NULL را تحمیل می‌کند؛ نوشتن صریح NOT NULL برای وضوح بیشتر بد نیست.'
        ],
        table: {
            headers: ['مقدار', 'در ستون NOT NULL', 'در ستون nullable'],
            rows: [
                ['\'Ali\'', 'پذیرفته می‌شود', 'پذیرفته می‌شود'],
                ['\'\' (رشته خالی)', 'پذیرفته می‌شود', 'پذیرفته می‌شود'],
                ['0', 'پذیرفته می‌شود', 'پذیرفته می‌شود'],
                ['NULL', 'رد می‌شود', 'پذیرفته می‌شود'],
                ['حذف ستون از INSERT بدون DEFAULT', 'رد می‌شود', 'NULL ذخیره می‌شود']
            ]
        },
        code: {
            caption: 'تعریف ستون‌های اجباری و آزمون درج',
            lang: 'sql',
            source: `CREATE TABLE customers (
    id INT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(20)
);

-- درست: phone اختیاری است
INSERT INTO customers (id, name, email)
VALUES (1, 'Ali', 'ali@example.com');

-- خطا: name نمی‌تواند NULL باشد
-- INSERT INTO customers (id, name, email)
-- VALUES (2, NULL, 'sara@example.com');`
        },
        extra: {
            caption: 'پرکردن NULLها و افزودن NOT NULL در PostgreSQL / SQL Server / MySQL',
            lang: 'sql',
            source: `-- ابتدا داده‌های NULL را اصلاح کنید
UPDATE customers
SET email = 'unknown@example.com'
WHERE email IS NULL;

-- PostgreSQL
ALTER TABLE customers
ALTER COLUMN email SET NOT NULL;

-- SQL Server
-- ALTER TABLE dbo.customers
-- ALTER COLUMN email VARCHAR(255) NOT NULL;

-- MySQL
-- ALTER TABLE customers
-- MODIFY COLUMN email VARCHAR(255) NOT NULL;`
        },
        tip: 'برای جلوگیری از ورود رشته خالی به ستون اجباری، در کنار NOT NULL یک CHECK مثل CHECK (LEN(TRIM(name)) > 0) یا CHECK (name <> \'\') اضافه کنید.'
    },
    {
        id: 'sql-unique',
        num: '54',
        title: 'SQL UNIQUE',
        group: 'SQL Constraints',
        summary: 'محدودیت UNIQUE تضمین می‌کند که مقدار یک ستون یا ترکیب چند ستون در جدول تکراری نباشد. پایگاه‌داده معمولاً برای اعمال آن یک ایندکس یکتا می‌سازد.',
        points: [
            'ساختار ستونی: email VARCHAR(255) UNIQUE; ساختار سطح جدول: CONSTRAINT uq_customers_email UNIQUE (email); برای ترکیب ستون‌ها حتماً از شکل سطح جدول استفاده کنید.',
            'UNIQUE روی چند ستون یعنی ترکیب آن‌ها یکتاست، نه هر ستون به تنهایی؛ مثلاً UNIQUE (customer_id, product_id) در جدول order_items اجازه می‌دهد یک مشتری چند محصول داشته باشد اما یک محصول را دوبار در یک سفارش ثبت نکند.',
            'در PostgreSQL، MySQL، SQLite و Oracle چند NULL در ستون UNIQUE مجاز است (NULL با NULL برابر نیست)؛ در SQL Server یک UNIQUE constraint معمولی فقط یک NULL را در هر ستون اجازه می‌دهد و برای چند NULL باید از Filtered Unique Index استفاده کرد.',
            'UNIQUE با PRIMARY KEY تفاوت دارد: PRIMARY KEY ستون را غیرNULL می‌کند و فقط یکی در هر جدول است؛ UNIQUE می‌تواند چند مورد در جدول باشد و در بیشتر پایگاه‌داده‌ها NULL را می‌پذیرد.',
            'اعمال UNIQUE روی ایمیل با حروف بزرگ و کوچک به Collation بستگی دارد؛ برای یکتایی بدون حساسیت به حروف می‌توانید داده را نرمال کنید یا در PostgreSQL از ایندکس یکتای lower(email) استفاده کنید.',
            'خطای UNIQUE را نمی‌توان با بررسی SELECT قبل از INSERT به‌طور کامل حل کرد، چون در محیط هم‌روند دو درخواست می‌توانند همزمان عبور کنند؛ محدودیت پایگاه‌داده تضمین نهایی است.',
            'نام‌گذاری محدودیت و استفاده از آن برای حذف/تغییر بعدی مهم است؛ حذف UNIQUE با DROP CONSTRAINT (در PostgreSQL و SQL Server) یا DROP INDEX/DROP CONSTRAINT بسته به پایگاه‌داده انجام می‌شود.',
            'اگر داده تکراری موجود باشد، افزودن UNIQUE ممکن است شکست بخورد؛ ابتدا با GROUP BY و HAVING تکراری‌ها را پیدا و پاک‌سازی کنید.'
        ],
        table: {
            headers: ['سناریو', 'PostgreSQL / MySQL / SQLite / Oracle', 'SQL Server'],
            rows: [
                ['دو مقدار یکسان غیرNULL', 'خطای UNIQUE', 'خطای UNIQUE'],
                ['دو NULL در یک ستون', 'مجاز است', 'فقط یک NULL مجاز است'],
                ['ترکیب (customer_id, product_id)', 'ترکیب تکراری رد می‌شود', 'ترکیب تکراری رد می‌شود'],
                ['NULL + NULL در UNIQUE مرکب', 'در PostgreSQL مجاز است', 'بستگی به ستون‌ها و ایندکس دارد'],
                ['ساخت ایندکس', 'ایندکس یکتا ساخته می‌شود', 'ایندکس یکتا ساخته می‌شود']
            ]
        },
        code: {
            caption: 'ایمیل یکتا و ترکیب یکتا در جدول واسط',
            lang: 'sql',
            source: `CREATE TABLE customers (
    id INT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL,
    CONSTRAINT uq_customers_email UNIQUE (email)
);

CREATE TABLE order_items (
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL CHECK (quantity > 0),
    unit_price DECIMAL(12, 2) NOT NULL,
    CONSTRAINT uq_order_product UNIQUE (order_id, product_id)
);`
        },
        extra: {
            caption: 'پیدا کردن داده تکراری و افزودن UNIQUE به جدول موجود',
            lang: 'sql',
            source: `-- پیدا کردن ایمیل‌های تکراری
SELECT email, COUNT(*) AS duplicate_count
FROM customers
GROUP BY email
HAVING COUNT(*) > 1;

-- افزودن محدودیت به جدول موجود (بعد از پاک‌سازی تکراری‌ها)
ALTER TABLE customers
ADD CONSTRAINT uq_customers_email UNIQUE (email);`
        },
        tip: 'برای جلوگیری از ثبت ایمیل تکراری با حروف بزرگ و کوچک متفاوت، قبل از ذخیره ایمیل را به حروف کوچک تبدیل کنید یا از Collation غیرحساس و ایندکس مناسب استفاده کنید.'
    },
    {
        id: 'sql-primary-key',
        num: '55',
        title: 'SQL PRIMARY KEY',
        group: 'SQL Constraints',
        summary: 'کلید اصلی (Primary Key) ستون یا ترکیبی از ستون‌هاست که هر ردیف جدول را به‌طور یکتا شناسایی می‌کند. کلید اصلی نمی‌تواند NULL باشد و هر جدول فقط یک محدودیت PRIMARY KEY دارد.',
        points: [
            'ساختار ستونی: id INT PRIMARY KEY; ساختار سطح جدول: CONSTRAINT pk_customers PRIMARY KEY (id); هر دو یک نتیجه دارند، اما شکل سطح جدول برای کلیدهای مرکب و نام‌گذاری مناسب‌تر است.',
            'PRIMARY KEY به‌طور خودکار یکتایی و غیرNULL بودن را تضمین می‌کند و پایگاه‌داده معمولاً یک ایندکس یکتا برای آن می‌سازد.',
            'کلید اصلی می‌تواند مرکب باشد: PRIMARY KEY (order_id, product_id) در جدول order_items؛ در این حالت ترکیب دو ستون یکتاست، نه هر ستون به تنهایی.',
            'یک جدول فقط یک PRIMARY KEY دارد، اما می‌تواند چندین UNIQUE داشته باشد؛ برای شناسه ردیف معمولاً از کلید مصنوعی (Surrogate) مثل id عددی استفاده می‌شود و ایمیل یا کد ملی را به عنوان UNIQUE نگه می‌دارند.',
            'FOREIGN KEY جدول‌های دیگر معمولاً به PRIMARY KEY یا ستون UNIQUE جدول والد ارجاع می‌دهد؛ بنابراین انتخاب نوع و طول ستون کلید باید با ستون ارجاع‌دهنده سازگار باشد.',
            'برای شناسه‌های خودافزا معمولاً PRIMARY KEY را با AUTO_INCREMENT (MySQL)، IDENTITY (SQL Server) یا GENERATED AS IDENTITY (PostgreSQL) ترکیب می‌کنند.',
            'تغییر کلید اصلی جدول موجود نیازمند حذف/تغییر FOREIGN KEYهای وابسته، پاک‌سازی داده تکراری و NULL و سپس افزودن محدودیت جدید است؛ این کار را در تراکنش و با پشتیبان انجام دهید.',
            'انتخاب کلید اصلی که ممکن است تغییر کند (مثل شماره تلفن یا ایمیل) توصیه نمی‌شود؛ شناسه‌های عددی ثابت و بدون معنی کسب‌وکار مدیریت را ساده‌تر می‌کنند.'
        ],
        table: {
            headers: ['ویژگی', 'PRIMARY KEY', 'UNIQUE'],
            rows: [
                ['NULL', 'مجاز نیست', 'در بیشتر پایگاه‌داده‌ها مجاز است'],
                ['تعداد در جدول', 'فقط یکی', 'چند مورد'],
                ['ایندکس خودکار', 'بله، یکتا و معمولاً Clustered', 'بله، یکتا'],
                ['هدف اصلی', 'شناسه یکتای ردیف', 'عدم تکرار مقدار یک یا چند ستون'],
                ['ارجاع FOREIGN KEY', 'رایج‌ترین مرجع', 'در صورت یکتا بودن قابل ارجاع است'],
                ['مرکب', 'بله', 'بله']
            ]
        },
        code: {
            caption: 'کلید اصلی ساده و کلید اصلی مرکب',
            lang: 'sql',
            source: `CREATE TABLE customers (
    id INT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL,
    CONSTRAINT pk_customers PRIMARY KEY (id),
    CONSTRAINT uq_customers_email UNIQUE (email)
);

CREATE TABLE order_items (
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL,
    unit_price DECIMAL(12, 2) NOT NULL,
    CONSTRAINT pk_order_items PRIMARY KEY (order_id, product_id)
);`
        },
        extra: {
            caption: 'افزودن PRIMARY KEY به جدول موجود بعد از پاک‌سازی داده',
            lang: 'sql',
            source: `-- بررسی NULL و تکراری بودن
SELECT id, COUNT(*) AS c
FROM customers
GROUP BY id
HAVING COUNT(*) > 1 OR id IS NULL;

-- اگر داده تکراری یا NULL وجود داشت، ابتدا اصلاح کنید
ALTER TABLE customers
ADD CONSTRAINT pk_customers PRIMARY KEY (id);`
        },
        tip: 'برای شناسه ردیف از کلید اصلی عددی و خودافزا استفاده کنید و فیلدهای یکتای کسب‌وکار مثل ایمیل یا کد ملی را با UNIQUE جداگانه محافظت کنید؛ این کار تغییرات آینده را ساده می‌کند.'
    },
    {
        id: 'sql-foreign-key',
        num: '56',
        title: 'SQL FOREIGN KEY',
        group: 'SQL Constraints',
        summary: 'کلید خارجی (Foreign Key) ستون یا ستون‌هایی در جدول فرزند هستند که به کلید اصلی یا ستون یکتای جدول والد ارجاع می‌دهند. این محدودیت یکپارچگی ارجاعی داده را تضمین می‌کند.',
        points: [
            'ساختار: CONSTRAINT fk_orders_customer FOREIGN KEY (customer_id) REFERENCES customers (id); ستون ارجاع‌دهنده و ستون مرجع باید نوع داده سازگار داشته باشند.',
            'والد باید ستون PRIMARY KEY یا UNIQUE داشته باشد؛ در غیر این صورت پایگاه‌داده اجازه تعریف FOREIGN KEY را نمی‌دهد.',
            'هنگام INSERT یا UPDATE در جدول فرزند، مقدار ستون FOREIGN KEY باید در جدول والد وجود داشته باشد یا NULL باشد (اگر ستون NULLپذیر باشد).',
            'هنگام DELETE یا UPDATE رکورد والد، رفتار با ON DELETE و ON UPDATE کنترل می‌شود: NO ACTION (خطا در صورت وجود فرزند)، RESTRICT (جلوگیری فوری)، CASCADE (حذف/تغییر خودکار فرزندان)، SET NULL (NULL کردن ستون فرزند) و SET DEFAULT (در پایگاه‌داده‌های پشتیبانی‌کننده).',
            'CASCADE می‌تواند راحت باشد اما خطرناک است: حذف یک مشتری می‌تواند همه سفارش‌ها و آیتم‌های آن‌ها را پاک کند. برای داده‌های مالی معمولاً RESTRICT یا NO ACTION امن‌تر است.',
            'ستون FOREIGN KEY خودش به‌طور خودکار در همه پایگاه‌داده‌ها ایندکس نمی‌گیرد؛ در SQL Server و PostgreSQL بهتر است برای آن ایندکس بسازید، در حالی که InnoDB در MySQL معمولاً ایندکس لازم را خودکار می‌سازد.',
            'برای افزودن FOREIGN KEY به جدول موجود، ابتدا ردیف‌های یتیم (Orphan) را پیدا کنید که مقدارشان در جدول والد وجود ندارد و آن‌ها را اصلاح یا حذف کنید.',
            'حذف جدول والد پیش از حذف FOREIGN KEY یا حذف جدول فرزند ممکن نیست؛ در Migrationها ترتیب حذف و ایجاد جدول‌ها را رعایت کنید.'
        ],
        table: {
            headers: ['گزینه ON DELETE / ON UPDATE', 'وقتی ردیف والد حذف/تغییر کند', 'کاربرد'],
            rows: [
                ['NO ACTION', 'اگر فرزندی باشد خطا می‌دهد (بررسی در پایان دستور)', 'رفتار پیش‌فرض و امن'],
                ['RESTRICT', 'فوراً از حذف/تغییر والد جلوگیری می‌کند', 'محافظت سخت‌گیرانه'],
                ['CASCADE', 'فرزندان هم حذف/به‌روزرسانی می‌شوند', 'داده‌های وابسته مثل order_items'],
                ['SET NULL', 'ستون فرزند NULL می‌شود', 'وقتی رابطه اختیاری است'],
                ['SET DEFAULT', 'ستون فرزند به DEFAULT می‌رود', 'در صورت پشتیبانی پایگاه‌داده']
            ]
        },
        code: {
            caption: 'تعریف کلید خارجی در جدول orders و order_items',
            lang: 'sql',
            source: `CREATE TABLE orders (
    id INT PRIMARY KEY,
    customer_id INT NOT NULL,
    amount DECIMAL(12, 2) NOT NULL,
    order_date DATE NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'pending',
    CONSTRAINT fk_orders_customer
        FOREIGN KEY (customer_id)
        REFERENCES customers (id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE
);

CREATE TABLE order_items (
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL,
    unit_price DECIMAL(12, 2) NOT NULL,
    CONSTRAINT pk_order_items PRIMARY KEY (order_id, product_id),
    CONSTRAINT fk_items_order
        FOREIGN KEY (order_id)
        REFERENCES orders (id)
        ON DELETE CASCADE,
    CONSTRAINT fk_items_product
        FOREIGN KEY (product_id)
        REFERENCES products (id)
        ON DELETE RESTRICT
);`
        },
        extra: {
            caption: 'پیدا کردن ردیف‌های یتیم قبل از افزودن FOREIGN KEY',
            lang: 'sql',
            source: `-- سفارش‌هایی که customer_id آن‌ها در customers وجود ندارد
SELECT o.id, o.customer_id
FROM orders AS o
LEFT JOIN customers AS c ON c.id = o.customer_id
WHERE c.id IS NULL;

-- بعد از اصلاح داده‌های یتیم
ALTER TABLE orders
ADD CONSTRAINT fk_orders_customer
FOREIGN KEY (customer_id)
REFERENCES customers (id);`
        },
        tip: 'برای داده‌های مالی و سفارش‌ها از ON DELETE CASCADE روی رابطه مشتری به سفارش استفاده نکنید؛ حذف اشتباهی یک مشتری می‌تواند تاریخچه فروش را از بین ببرد. RESTRICT و آرشیو کردن گزینه امن‌تری است.'
    },
    {
        id: 'sql-check',
        num: '57',
        title: 'SQL CHECK',
        group: 'SQL Constraints',
        summary: 'محدودیت CHECK یک شرط منطقی روی مقدار ستون‌ها تعریف می‌کند و اجازه نمی‌دهد داده‌ای وارد یا به‌روزرسانی شود که شرط را نقض کند. برای اعتبارسنجی دامنه مقادیر مثل سن، قیمت و تاریخ بسیار مفید است.',
        points: [
            'ساختار ستونی: age INT CHECK (age >= 0); ساختار سطح جدول: CONSTRAINT chk_orders_amount CHECK (amount >= 0); شکل سطح جدول برای شرط‌های چندستونی و نام‌گذاری مناسب‌تر است.',
            'CHECK می‌تواند به چند ستون از همان ردیف ارجاع دهد: CHECK (end_date >= start_date) یا CHECK (discount >= 0 AND discount <= price).',
            'CHECK نمی‌تواند به جدول‌های دیگر یا زیرپرس‌وجو ارجاع دهد و نباید از توابع غیرقطعی مثل RANDOM یا NOW استفاده کند؛ برای قوانین بین جدول‌ها از FOREIGN KEY، تریگر یا منطق برنامه استفاده کنید.',
            'در SQL سه‌مقداری، اگر شرط CHECK برای یک ردیف UNKNOWN شود (مثلاً ستون NULL باشد)، محدودیت نقض نمی‌شود و ردیف پذیرفته می‌شود. برای اجباری‌کردن مقدار در کنار CHECK از NOT NULL استفاده کنید.',
            'محدودیت‌های CHECK متعدد روی یک ستون مجاز است و همه باید true یا UNKNOWN باشند؛ نام‌گذاری آن‌ها به مدیریت تغییرات کمک می‌کند.',
            'در MySQL از نسخه 8.0.16 به بعد CHECK واقعاً اعمال می‌شود؛ در نسخه‌های قدیمی‌تر عبارت CHECK پارس می‌شد اما نادیده گرفته می‌شد. PostgreSQL، SQL Server، Oracle و SQLite از CHECK پشتیبانی و آن را اعمال می‌کنند.',
            'برای افزودن CHECK به جدول موجود، ابتدا ردیف‌های ناقض شرط را پیدا و اصلاح کنید؛ در غیر این صورت ALTER TABLE خطا می‌دهد.',
            'حذف محدودیت CHECK با DROP CONSTRAINT در PostgreSQL و SQL Server، با DROP CHECK یا DROP CONSTRAINT (بسته به نسخه) در MySQL و با بازسازی جدول در SQLite انجام می‌شود.'
        ],
        table: {
            headers: ['CHECK', 'داده مجاز', 'داده ردشده'],
            rows: [
                ['age INT CHECK (age >= 18)', '18, 25, 40', '17, -1'],
                ['price DECIMAL CHECK (price > 0)', '0.01, 1000', '0, -5'],
                ['status IN (\'pending\', \'paid\', \'cancelled\')', 'pending, paid', 'unknown؛ NULL به خودی خود از CHECK عبور می‌کند'],
                ['CHECK (end_date >= start_date)', 'پایان بعد از شروع', 'پایان قبل از شروع'],
                ['CHECK (discount BETWEEN 0 AND price)', 'تخفیف معتبر', 'تخفیف بیشتر از قیمت']
            ]
        },
        code: {
            caption: 'تعریف CHECK روی قیمت، موجودی و وضعیت سفارش',
            lang: 'sql',
            source: `CREATE TABLE products (
    id INT PRIMARY KEY,
    code VARCHAR(20) UNIQUE,
    name VARCHAR(100) NOT NULL,
    category VARCHAR(50),
    price DECIMAL(12, 2) NOT NULL,
    stock INT NOT NULL DEFAULT 0,
    CONSTRAINT chk_products_price CHECK (price > 0),
    CONSTRAINT chk_products_stock CHECK (stock >= 0)
);

CREATE TABLE orders (
    id INT PRIMARY KEY,
    customer_id INT NOT NULL,
    amount DECIMAL(12, 2) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'pending',
    order_date DATE NOT NULL,
    CONSTRAINT chk_orders_amount CHECK (amount >= 0),
    CONSTRAINT chk_orders_status
        CHECK (status IN ('pending', 'paid', 'cancelled'))
);`
        },
        extra: {
            caption: 'CHECK چندستونی و افزودن آن به جدول موجود',
            lang: 'sql',
            source: `CREATE TABLE reservations (
    id INT PRIMARY KEY,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    guests INT NOT NULL,
    CONSTRAINT chk_reservation_dates CHECK (end_date >= start_date),
    CONSTRAINT chk_reservation_guests CHECK (guests > 0)
);

-- بررسی داده ناقض قبل از افزودن CHECK
SELECT id, price
FROM products
WHERE price <= 0;

ALTER TABLE products
ADD CONSTRAINT chk_products_price CHECK (price > 0);`
        },
        tip: 'اگر می‌خواهید ستون هم اجباری باشد و هم در محدوده مشخص، هر دو محدودیت را با هم به کار ببرید: age INT NOT NULL CHECK (age >= 18)؛ بدون NOT NULL مقدار NULL از CHECK عبور می‌کند.'
    },
    {
        id: 'sql-default',
        num: '58',
        title: 'SQL DEFAULT',
        group: 'SQL Constraints',
        summary: 'مقدار پیش‌فرض (DEFAULT) مقداری است که پایگاه‌داده هنگام درج ردیف جدید، اگر آن ستون در INSERT ذکر نشود، به‌طور خودکار قرار می‌دهد. DEFAULT برای تاریخ ثبت، وضعیت اولیه و شمارنده‌ها رایج است.',
        points: [
            'ساختار: column_name TYPE DEFAULT value; مقدار می‌تواند عدد، رشته، عبارت ثابت یا تابعی مثل CURRENT_TIMESTAMP باشد.',
            'DEFAULT فقط وقتی اعمال می‌شود که ستون در INSERT حذف شود. اگر ستون را صراحتاً با NULL وارد کنید و ستون NOT NULL نباشد، NULL ذخیره می‌شود، نه مقدار پیش‌فرض.',
            'DEFAULT به‌خودی‌خود ستون را NOT NULL نمی‌کند؛ برای اجباری‌شدن مقدار باید NOT NULL را هم اضافه کنید.',
            'مقدارهای پویا: CURRENT_DATE و CURRENT_TIMESTAMP در استاندارد SQL رایج‌اند؛ برای UUID می‌توان در PostgreSQL از gen_random_uuid()، در MySQL 8 از UUID() و در SQL Server از NEWID() استفاده کرد.',
            'تغییر DEFAULT روی ردیف‌های موجود اثری ندارد و فقط INSERTهای بعدی را تغییر می‌دهد؛ برای به‌روزرسانی داده‌های قبلی باید UPDATE اجرا کنید.',
            'افزودن ستون با DEFAULT به جدول موجود در بسیاری از پایگاه‌داده‌ها مقدار پیش‌فرض را برای ردیف‌های قبلی هم نشان می‌دهد (در PostgreSQL 11+ بدون بازنویسی جدول)، اما حذف DEFAULT بعدی آن مقدارها را تغییر نمی‌دهد.',
            'حذف DEFAULT در PostgreSQL با ALTER COLUMN ... DROP DEFAULT، در MySQL با ALTER COLUMN ... DROP DEFAULT و در SQL Server با حذف Default Constraint نام‌دار انجام می‌شود؛ در SQL Server بهتر است Default Constraint را نام‌گذاری کنید.',
            'DEFAULT جایگزین اعتبارسنجی نیست؛ اگر مقدار پیش‌فرض با CHECK یا FOREIGN KEY سازگار نباشد، INSERT خالی هم می‌تواند خطا بدهد.'
        ],
        table: {
            headers: ['کاربرد', 'تعریف نمونه', 'نکته'],
            rows: [
                ['وضعیت اولیه', 'status VARCHAR(20) DEFAULT \'pending\'', 'ثبت سفارش جدید'],
                ['تاریخ ثبت', 'created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP', 'در PostgreSQL/MySQL/SQL Server'],
                ['موجودی اولیه', 'stock INT NOT NULL DEFAULT 0', 'جلوگیری از NULL'],
                ['تخفیف', 'discount DECIMAL(5,2) DEFAULT 0', 'قیمت بدون تخفیف'],
                ['شناسه یکتا', 'id UUID DEFAULT gen_random_uuid()', 'PostgreSQL'],
                ['UUID در SQL Server', 'id UNIQUEIDENTIFIER DEFAULT NEWID()', 'SQL Server']
            ]
        },
        code: {
            caption: 'تعریف DEFAULT برای وضعیت، تاریخ و موجودی',
            lang: 'sql',
            source: `CREATE TABLE orders (
    id INT PRIMARY KEY,
    customer_id INT NOT NULL,
    amount DECIMAL(12, 2) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'pending',
    order_date DATE NOT NULL DEFAULT CURRENT_DATE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO orders (id, customer_id, amount)
VALUES (101, 1, 850000);

SELECT id, customer_id, amount, status, order_date
FROM orders
WHERE id = 101;`
        },
        extra: {
            caption: 'تغییر DEFAULT و تفاوت آن با درج صریح NULL',
            lang: 'sql',
            source: `CREATE TABLE tickets (
    id INT PRIMARY KEY,
    title VARCHAR(100) NOT NULL,
    priority VARCHAR(10) DEFAULT 'normal',
    note VARCHAR(200)
);

INSERT INTO tickets (id, title) VALUES (1, 'ورود نمی‌شود');
-- priority = 'normal', note = NULL

INSERT INTO tickets (id, title, note) VALUES (2, 'کندی سایت', NULL);
-- با اینکه note DEFAULT ندارد، NULL صریح ذخیره می‌شود

ALTER TABLE tickets
ALTER COLUMN priority SET DEFAULT 'medium';

INSERT INTO tickets (id, title) VALUES (3, 'خطای پرداخت');
-- priority = 'medium'`

        },
        tip: 'مقدار DEFAULT را با CHECK هماهنگ کنید؛ مثلاً اگر status فقط pending، paid و cancelled را می‌پذیرد، DEFAULT باید یکی از همین مقادیر باشد تا INSERTهای بدون ستون وضعیت خطا ندهند.'
    }
);
