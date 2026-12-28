COURSE_LESSONS.push(
    {
        id: 'sql-or',
        num: '8',
        title: 'SQL OR',
        group: 'SQL SELECT Statements',
        summary: 'عملگر OR وقتی ردیف را برمی‌گرداند که حداقل یکی از شرط‌ها true باشد. از آن برای انتخاب ردیف‌هایی استفاده می‌کنیم که به هر یک از چند حالت ممکن تعلق دارند.',
        points: [
            'ساختار: WHERE condition1 OR condition2; اگر شرط اول درست باشد، شرط دوم هم بررسی می‌شود ولی نتیجه همچنان true است.',
            'OR برای «یا منطقی» است؛ برای «و منطقی» از AND استفاده کنید. ترکیب این دو بدون پرانتز می‌تواند نتیجه غیرمنتظره بدهد، چون AND اولویت بالاتری دارد.',
            'وقتی چند مقدار از یک ستون را می‌خواهید، OR طولانی را می‌توان با IN کوتاه‌تر نوشت: city = \'Tehran\' OR city = \'Shiraz\' معادل city IN (\'Tehran\', \'Shiraz\') است.',
            'اگر یکی از عملگرها NULL باشد و دیگری true، نتیجه OR برابر true است؛ اگر دیگری false یا NULL باشد، نتیجه NULL می‌شود و ردیف انتخاب نمی‌شود.',
            'OR روی ستون‌های مختلف ممکن است استفاده از ایندکس را محدود کند؛ برای پرس‌وجوهای پرتکرار، ایندکس مناسب ستون‌های فیلتر را بررسی کنید.'
        ],
        table: {
            headers: ['شرط اول', 'شرط دوم', 'نتیجه OR'],
            rows: [
                ['true', 'true', 'true'],
                ['true', 'false', 'true'],
                ['false', 'true', 'true'],
                ['false', 'false', 'false'],
                ['false', 'NULL', 'NULL (ردیف انتخاب نمی‌شود)']
            ]
        },
        code: {
            caption: 'انتخاب مشتریان دو شهر با OR',
            lang: 'sql',
            source: `SELECT name, city
FROM customers
WHERE city = 'Tehran'
   OR city = 'Shiraz'
ORDER BY name;`
        },
        extra: {
            caption: 'ترکیب OR با AND با استفاده از پرانتز',
            lang: 'sql',
            source: `SELECT name, city, age
FROM customers
WHERE (city = 'Tehran' OR city = 'Shiraz')
  AND age >= 20;

-- همان شرط با IN کوتاه‌تر نوشته می‌شود
SELECT name, city, age
FROM customers
WHERE city IN ('Tehran', 'Shiraz')
  AND age >= 20;`
        },
        tip: 'در ترکیب AND و OR همیشه پرانتز بگذارید: (A OR B) AND C با A OR (B AND C) کاملاً متفاوت است.'
    },
    {
        id: 'sql-not',
        num: '9',
        title: 'SQL NOT',
        group: 'SQL SELECT Statements',
        summary: 'عملگر NOT نتیجه یک شرط منطقی را برعکس می‌کند. از آن برای انتخاب ردیف‌هایی استفاده می‌کنیم که شرط مشخصی برقرار نیست، اما باید مراقب رفتار NULL بود.',
        points: [
            'ساختار: WHERE NOT (condition); پرانتز مشخص می‌کند کدام بخش شرط باید برعکس شود.',
            'NOT را می‌توان با عملگرهای دیگر ترکیب کرد: NOT LIKE، NOT IN، NOT BETWEEN و IS NOT NULL.',
            'NOT روی مقایسه‌ها هم کار می‌کند: NOT (age < 18) معادل age >= 18 برای مقادیر غیرNULL است.',
            'در منطق سه‌مقداری SQL، NOT NULL همچنان NULL است؛ پس WHERE NOT (phone = \'123\') ردیف‌هایی با phone برابر NULL را برنمی‌گرداند. برای آن‌ها باید IS NULL را جداگانه بررسی کنید.',
            'NOT IN با فهرستی که NULL دارد می‌تواند هیچ ردیفی برنگرداند؛ زیرا مقایسه با NULL به UNKNOWN تبدیل می‌شود. در این موارد NOT EXISTS انتخاب امن‌تری است.'
        ],
        table: {
            headers: ['شرط', 'نتیجه NOT'],
            rows: [
                ['true', 'false'],
                ['false', 'true'],
                ['NULL', 'NULL'],
                ['age < 18', 'age >= 18 برای مقادیر غیرNULL'],
                ['phone IS NULL', 'phone IS NOT NULL']
            ]
        },
        code: {
            caption: 'برعکس‌کردن یک شرط ساده',
            lang: 'sql',
            source: `SELECT name, city
FROM customers
WHERE NOT (city = 'Tehran')
ORDER BY name;`
        },
        extra: {
            caption: 'ترکیب NOT با NOT NULL و NOT BETWEEN',
            lang: 'sql',
            source: `SELECT name, phone
FROM customers
WHERE phone IS NOT NULL;

SELECT name, age
FROM customers
WHERE age NOT BETWEEN 18 AND 25;

SELECT name, city
FROM customers
WHERE city NOT IN ('Tehran', 'Shiraz');`
        },
        tip: 'برای نامساوی ساده، نوشتن city <> \'Tehran\' خواناتر از NOT (city = \'Tehran\') است؛ NOT را برای کل عبارت‌های منطقی یا NOT IN و NOT EXISTS نگه دارید.'
    },
    {
        id: 'sql-select-top',
        num: '10',
        title: 'SQL SELECT TOP',
        group: 'SQL SELECT Statements',
        summary: 'بند TOP در SQL Server و Microsoft Access تعداد ردیف‌های خروجی را محدود می‌کند. MySQL، PostgreSQL و SQLite از LIMIT استفاده می‌کنند و استاندارد SQL نیز FETCH FIRST را دارد.',
        points: [
            'ساختار در SQL Server: SELECT TOP (n) column_list FROM table ORDER BY ...; پرانتز دور تعداد اختیاری است اما در SQL Server مدرن توصیه می‌شود.',
            'TOP بدون ORDER BY هیچ تضمینی ندارد که کدام ردیف‌ها برگردند؛ برای «گران‌ترین سفارش‌ها» یا «جدیدترین مشتریان» باید ORDER BY مناسب بنویسید.',
            'TOP n WITH TIES ردیف‌های هم‌رتبه با آخرین ردیف را هم برمی‌گرداند؛ مثلاً اگر دو نفر نفر سوم باشند، هر دو نمایش داده می‌شوند.',
            'TOP (n) PERCENT درصدی از ردیف‌ها را برمی‌گرداند؛ مثلاً TOP (10) PERCENT حدود ده درصد نتایج را می‌دهد.',
            'معادل‌ها: MySQL، PostgreSQL و SQLite از LIMIT n (و برای صفحه‌بندی LIMIT n OFFSET m) استفاده می‌کنند؛ Oracle و استاندارد SQL از FETCH FIRST n ROWS ONLY پشتیبانی می‌کنند.',
            'محدودکننده تعداد ردیف باید بعد از ORDER BY بیاید و در انتهای پرس‌وجو قرار می‌گیرد.'
        ],
        table: {
            headers: ['پایگاه‌داده', 'محدودکردن تعداد', 'صفحه‌بندی'],
            rows: [
                ['SQL Server / Access', 'SELECT TOP (3) ...', 'OFFSET 10 ROWS FETCH NEXT 5 ROWS ONLY'],
                ['MySQL / PostgreSQL / SQLite', 'SELECT ... LIMIT 3', 'LIMIT 5 OFFSET 10'],
                ['Oracle / استاندارد SQL', 'FETCH FIRST 3 ROWS ONLY', 'OFFSET 10 ROWS FETCH NEXT 5 ROWS ONLY']
            ]
        },
        code: {
            caption: 'سه سفارش با بیشترین مبلغ در SQL Server',
            lang: 'sql',
            source: `SELECT TOP (3) id, customer_id, amount, order_date
FROM orders
ORDER BY amount DESC;`
        },
        extra: {
            caption: 'معادل‌های LIMIT و FETCH FIRST',
            lang: 'sql',
            source: `-- MySQL / PostgreSQL / SQLite
SELECT id, customer_id, amount
FROM orders
ORDER BY amount DESC
LIMIT 3;

-- Oracle / PostgreSQL / SQL Server 2012+
SELECT id, customer_id, amount
FROM orders
ORDER BY amount DESC
FETCH FIRST 3 ROWS ONLY;

-- SQL Server: ردیف‌های هم‌رتبه با نفر سوم
SELECT TOP (3) WITH TIES id, amount
FROM orders
ORDER BY amount DESC;`
        },
        tip: 'TOP یا LIMIT بدون ORDER BY معنی قابل اتکایی ندارد؛ همیشه مشخص کنید بر اساس چه ستونی و صعودی یا نزولی مرتب می‌شود.'
    },
    {
        id: 'sql-insert-into',
        num: '11',
        title: 'SQL INSERT INTO',
        group: 'SQL Data Manipulation',
        summary: 'دستور INSERT INTO ردیف‌های جدید به جدول اضافه می‌کند. می‌توانید ستون‌ها را صریح مشخص کنید یا در صورت وجود مقدار برای همه ستون‌ها، نام ستون‌ها را ننویسید.',
        points: [
            'ساختار کامل: INSERT INTO table_name (column1, column2) VALUES (value1, value2); نام ستون‌ها و مقدارها باید به همان ترتیب باشند.',
            'می‌توانید چند ردیف را در یک دستور با کاما جدا کنید؛ این کار از چند INSERT جدا سریع‌تر و خواناتر است.',
            'اگر ستونی را در فهرست ستون‌ها نیاورید، پایگاه‌داده مقدار DEFAULT آن را می‌گذارد یا اگر NOT NULL بدون DEFAULT باشد خطا می‌دهد.',
            'ستون‌های تولیدشده مثل شناسه AUTO INCREMENT یا IDENTITY را معمولاً نباید در INSERT وارد کرد؛ پایگاه‌داده خودش مقدار می‌سازد.',
            'همه محدودیت‌ها (PRIMARY KEY، UNIQUE، NOT NULL، CHECK و FOREIGN KEY) هنگام INSERT بررسی می‌شوند؛ تخلف از هرکدام باعث رد شدن دستور می‌شود.',
            'اگر ستون‌ها را صریح بنویسید، تغییر ترتیب یا اضافه‌شدن ستون جدید در آینده کد شما را نمی‌شکند.'
        ],
        table: {
            headers: ['سبک INSERT', 'نمونه'],
            rows: [
                ['همه ستون‌ها با نام', 'INSERT INTO customers (id, name, city) VALUES (1, \'Ali\', \'Tehran\');'],
                ['چند ردیف', 'INSERT INTO customers (name, city) VALUES (\'Ali\', \'Tehran\'), (\'Sara\', \'Shiraz\');'],
                ['بدون فهرست ستون‌ها', 'INSERT INTO customers VALUES (3, \'Reza\', \'Mashhad\');'],
                ['ستون‌های انتخابی', 'INSERT INTO customers (name, city) VALUES (\'Nima\', \'Isfahan\');']
            ]
        },
        code: {
            caption: 'افزودن چند مشتری با فهرست ستون‌ها',
            lang: 'sql',
            source: `INSERT INTO customers (id, name, city, age, email)
VALUES
(1, 'Ali', 'Tehran', 28, 'ali@example.com'),
(2, 'Sara', 'Shiraz', 24, 'sara@example.com'),
(3, 'Reza', 'Mashhad', 35, 'reza@example.com');

SELECT id, name, city, age
FROM customers;`
        },
        extra: {
            caption: 'درج ردیف با ستون‌های انتخابی و مقدار پیش‌فرض',
            lang: 'sql',
            source: `-- ستون phone ذکر نشده و NULL یا DEFAULT می‌گیرد
INSERT INTO customers (id, name, city, age, email)
VALUES (4, 'Nima', 'Isfahan', 30, 'nima@example.com');

-- درج چند سفارش در یک دستور
INSERT INTO orders (id, customer_id, amount, order_date, status)
VALUES
(101, 1, 850000, '2026-01-10', 'paid'),
(102, 2, 420000, '2026-01-11', 'pending'),
(103, 1, 1250000, '2026-01-12', 'paid');`
        },
        tip: 'بعد از INSERT همیشه با SELECT ردیف‌های درج‌شده را بررسی کنید و در کد برنامه‌ها از پارامتر استفاده کنید، نه چسباندن مستقیم مقدارهای کاربر به متن SQL.'
    },
    {
        id: 'sql-null-values',
        num: '12',
        title: 'SQL NULL Values',
        group: 'SQL Data Manipulation',
        summary: 'NULL به معنی «مقدار نامعلوم، ناموجود یا نامرتبط» است، نه صفر و نه رشته خالی. مقایسه با NULL با عملگرهای معمول نتیجه UNKNOWN می‌دهد و باید با IS NULL یا IS NOT NULL بررسی شود.',
        points: [
            'هیچ دو NULLی با هم برابر نیستند؛ حتی NULL = NULL هم true نمی‌شود. برای بررسی NULL از IS NULL و IS NOT NULL استفاده کنید.',
            'در عملگرهای محاسباتی و رشته‌ای، هر عبارتی که با NULL ترکیب شود معمولاً NULL می‌دهد: NULL + 5 برابر NULL و CONCAT(\'A\', NULL) در بسیاری از پایگاه‌داده‌ها NULL است.',
            'توابع تجمعی مثل SUM، AVG، MIN، MAX و COUNT(column) مقادیر NULL را نادیده می‌گیرند؛ اما COUNT(*) همه ردیف‌ها را حتی با NULL می‌شمارد.',
            'در CONSTRAINTها، NOT NULL جلوی NULL را می‌گیرد؛ UNIQUE در بیشتر پایگاه‌داده‌ها چند NULL را مجاز می‌داند؛ CHECK روی NULL معمولاً UNKNOWN می‌شود و اگر NOT NULL نباشد، NULL از CHECK عبور می‌کند.',
            'برای جایگزین‌کردن NULL با مقدار پیش‌فرض از COALESCE، IFNULL یا ISNULL استفاده کنید؛ این توابع در بخش NULL Functions کامل معرفی می‌شوند.',
            'مرتب‌سازی NULLها بین پایگاه‌داده‌ها متفاوت است و در GROUP BY همه NULLها در یک گروه قرار می‌گیرند.'
        ],
        table: {
            headers: ['عبارت', 'نتیجه'],
            rows: [
                ['NULL = NULL', 'UNKNOWN (نه true)'],
                ['NULL <> 1', 'UNKNOWN'],
                ['NULL + 5', 'NULL'],
                ['phone IS NULL', 'true اگر phone تهی باشد'],
                ['COUNT(*)', 'شمارش همه ردیف‌ها'],
                ['COUNT(phone)', 'شمارش فقط ردیف‌های غیرNULL'],
                ['COALESCE(NULL, \'ندارد\')', 'ندارد']
            ]
        },
        code: {
            caption: 'یافتن ردیف‌های دارای NULL',
            lang: 'sql',
            source: `SELECT id, name, phone
FROM customers
WHERE phone IS NULL;

SELECT id, name, email
FROM customers
WHERE email IS NOT NULL;`
        },
        extra: {
            caption: 'اثر NULL در مقایسه و شمارش',
            lang: 'sql',
            source: `-- این شرط برای NULLها هرگز true نمی‌شود
SELECT name FROM customers WHERE phone <> '09120000000';

-- دو ردیف: یکی با نام Ali و یکی با نام Sara که phone آن NULL است
SELECT COUNT(*) AS all_customers,
       COUNT(phone) AS customers_with_phone
FROM customers;`
        },
        tip: 'NULL را با رشته خالی (\'\') یا صفر اشتباه نگیرید؛ اگر «نداشتن شماره تلفن» را با رشته خالی ذخیره کنید، IS NULL دیگر آن را پیدا نمی‌کند.'
    },
    {
        id: 'sql-update',
        num: '13',
        title: 'SQL UPDATE',
        group: 'SQL Data Manipulation',
        summary: 'دستور UPDATE مقدار ستون‌های ردیف‌های موجود را تغییر می‌دهد. مهم‌ترین نکته استفاده از شرط WHERE درست و آزمایش دستور پیش از اجرای واقعی است.',
        points: [
            'ساختار: UPDATE table_name SET column1 = value1, column2 = value2 WHERE condition; چند ستون با کاما از هم جدا می‌شوند.',
            'اگر WHERE را فراموش کنید، همه ردیف‌های جدول تغییر می‌کنند؛ این اشتباه در محیط واقعی می‌تواند فاجعه‌بار باشد.',
            'قبل از UPDATE، همان شرط WHERE را با SELECT اجرا کنید تا مطمئن شوید دقیقاً کدام ردیف‌ها تغییر می‌کنند.',
            'UPDATE می‌تواند از مقدار فعلی ستون هم استفاده کند: SET salary = salary * 1.10 یا amount = amount + 1000.',
            'محدودیت‌ها مثل UNIQUE، CHECK و FOREIGN KEY روی مقدار جدید هم اعمال می‌شوند؛ ممکن است UPDATE به دلیل تخلف از آن‌ها رد شود.',
            'برای تغییرات حساس، UPDATE را داخل تراکنش اجرا کنید تا در صورت اشتباه بتوانید ROLLBACK کنید؛ در MySQL از START TRANSACTION و در SQL Server از BEGIN TRANSACTION استفاده می‌شود.'
        ],
        code: {
            caption: 'به‌روزرسانی امن یک مشتری مشخص',
            lang: 'sql',
            source: `-- اول بررسی می‌کنیم کدام ردیف‌ها هدف هستند
SELECT id, name, city, age
FROM customers
WHERE id = 2;

-- سپس همان شرط را در UPDATE به کار می‌بریم
UPDATE customers
SET city = 'Isfahan',
    age = 25
WHERE id = 2;

SELECT id, name, city, age
FROM customers
WHERE id = 2;`
        },
        extra: {
            caption: 'الگوی تراکنش برای تغییر حساس',
            lang: 'sql',
            source: `-- PostgreSQL / SQLite
BEGIN;
UPDATE employees
SET salary = salary * 1.10
WHERE department = 'Sales';
SELECT id, name, salary
FROM employees
WHERE department = 'Sales';
-- اگر نتیجه درست بود: COMMIT;  در غیر این صورت: ROLLBACK;
ROLLBACK;`
        },
        tip: 'هر UPDATE را ابتدا با SELECT همان WHERE آزمایش کنید و در صورت امکان کلید اصلی (Primary Key) را در شرط قرار دهید تا فقط یک ردیف هدف باشد.'
    },
    {
        id: 'sql-delete',
        num: '14',
        title: 'SQL DELETE',
        group: 'SQL Data Manipulation',
        summary: 'دستور DELETE ردیف‌های جدول را حذف می‌کند. مثل UPDATE، بدون WHERE همه ردیف‌ها حذف می‌شوند؛ بنابراین بررسی شرط و ساختار جدول‌های مرتبط ضروری است.',
        points: [
            'ساختار: DELETE FROM table_name WHERE condition; برای حذف ردیف‌های انتخاب‌شده استفاده کنید.',
            'DELETE FROM table_name; بدون WHERE همه ردیف‌ها را حذف می‌کند، اما ساختار جدول و ایندکس‌ها باقی می‌ماند.',
            'DELETE یک دستور DML است و می‌تواند داخل تراکنش باشد؛ به همین دلیل امکان بازگشت با ROLLBACK وجود دارد (در موتورهای تراکنشی مثل InnoDB یا PostgreSQL).',
            'TRUNCATE TABLE سریع‌تر است و همه ردیف‌ها را پاک می‌کند، اما معمولاً DDL محسوب می‌شود، در برخی پایگاه‌داده‌ها قابل ROLLBACK نیست و تریگرها را اجرا نمی‌کند.',
            'اگر جدول فرزند با FOREIGN KEY به ردیف‌های این جدول اشاره کند، DELETE ممکن است به دلیل نقض محدودیت رد شود، مگر اینکه ON DELETE CASCADE تعریف شده باشد.',
            'حذف فیزیکی همیشه بهترین گزینه نیست؛ برای داده‌های مهم می‌توان به جای DELETE از ستون وضعیت مثل is_deleted یا جدول آرشیو استفاده کرد.'
        ],
        table: {
            headers: ['دستور', 'حذف ردیف‌ها', 'حذف ساختار', 'تراکنشی', 'سرعت'],
            rows: [
                ['DELETE با WHERE', 'انتخابی', 'خیر', 'بله', 'متوسط'],
                ['DELETE بدون WHERE', 'همه', 'خیر', 'بله', 'متوسط'],
                ['TRUNCATE TABLE', 'همه', 'خیر', 'در برخی پایگاه‌داده‌ها بله', 'سریع'],
                ['DROP TABLE', 'همه', 'بله', 'خیر', 'سریع']
            ]
        },
        code: {
            caption: 'حذف سفارش‌های لغوشده قدیمی',
            lang: 'sql',
            source: `-- بررسی ردیف‌های هدف
SELECT id, customer_id, status, order_date
FROM orders
WHERE status = 'cancelled'
  AND order_date < '2025-01-01';

DELETE FROM orders
WHERE status = 'cancelled'
  AND order_date < '2025-01-01';`
        },
        extra: {
            caption: 'حذف امن داخل تراکنش',
            lang: 'sql',
            source: `BEGIN;

DELETE FROM order_items
WHERE order_id IN (
    SELECT id FROM orders WHERE status = 'cancelled'
);

DELETE FROM orders
WHERE status = 'cancelled';

-- بعد از بررسی نتیجه: COMMIT; یا ROLLBACK;
ROLLBACK;`
        },
        tip: 'هرگز DELETE بدون WHERE را روی جدول واقعی اجرا نکنید؛ ابتدا با SELECT همان شرط، تعداد و محتوای ردیف‌ها را ببینید و در صورت نیاز از تراکنش استفاده کنید.'
    }
);
