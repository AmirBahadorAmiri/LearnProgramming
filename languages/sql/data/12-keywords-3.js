COURSE_LESSONS.push(
    {
        id: 'sql-keyword-left-join',
        num: '123',
        title: 'LEFT JOIN',
        group: 'SQL Keyword Reference',
        summary: 'LEFT JOIN (یا LEFT OUTER JOIN) همهٔ ردیف‌های جدول سمت چپ را برمی‌گرداند و اگر برای ردیفی تطبیقی در جدول سمت راست وجود داشته باشد، ستون‌های آن را کنارش قرار می‌دهد؛ در غیر این صورت ستون‌های جدول راست NULL می‌شوند.',
        points: [
            'ساختار: SELECT ... FROM customers AS c LEFT JOIN orders AS o ON o.customer_id = c.id; شرط اتصال در ON می‌آید. کلمهٔ OUTER اختیاری است و LEFT JOIN معادل LEFT OUTER JOIN است.',
            'شرط‌های مربوط به جدول راست را در ON بگذارید اگر می‌خواهید همهٔ ردیف‌های چپ حفظ شوند: ON o.customer_id = c.id AND o.status = \'paid\'. اگر همان شرط را در WHERE بگذارید (مثل WHERE o.status = \'paid\')، ردیف‌های بدون تطبیق که o.status آن‌ها NULL است حذف می‌شوند و LEFT JOIN عملاً به INNER JOIN تبدیل می‌شود.',
            'برای پیدا کردن ردیف‌های بدون تطبیق (Anti-Join) از LEFT JOIN + WHERE right.key IS NULL استفاده کنید: WHERE o.id IS NULL مشتریان بدون سفارش را برمی‌گرداند. این روش ایمن و رایج است و با NULLها مشکل NOT IN را ندارد.',
            'اگر هر ردیف چپ چند تطبیق راست داشته باشد، LEFT JOIN ردیف چپ را تکرار می‌کند؛ برای شمارش یا جمع از GROUP BY و COUNT(o.id) (نه COUNT(*)) استفاده کنید، چون COUNT(*) ردیف‌های بدون تطبیق را هم می‌شمارد.',
            'تمام موتورهای اصلی از LEFT JOIN پشتیبانی می‌کنند. از نظر کارایی، LEFT JOIN ممکن است ترتیب اتصال را محدودتر کند و ایندکس روی ستون راست ضروری است؛ برای گزارش‌های «همهٔ مشتریان با سفارش‌های اختیاری» بسیار مناسب است.'
        ],
        table: {
            headers: ['الگو', 'نتیجه', 'نکته'],
            rows: [
                ['LEFT JOIN + ON', 'همهٔ چپ، راست اختیاری', 'شرط راست را در ON بگذارید'],
                ['LEFT JOIN + WHERE o.id IS NULL', 'چپ‌های بدون تطبیق', 'Anti-Join'],
                ['LEFT JOIN + COUNT(o.id)', 'تعداد تطبیق‌ها', 'COUNT(*) ردیف چپ را هم می‌شمارد'],
                ['LEFT JOIN + WHERE o.status = \'paid\'', 'عملاً INNER JOIN', 'ردیف‌های NULL حذف می‌شوند']
            ]
        },
        code: {
            caption: 'همهٔ مشتریان همراه با تعداد سفارش‌های پرداخت‌شده',
            lang: 'sql',
            source: `SELECT c.id,
       c.name,
       COUNT(o.id) AS paid_orders,
       COALESCE(SUM(o.amount), 0) AS total_paid
FROM customers AS c
LEFT JOIN orders AS o
    ON o.customer_id = c.id
   AND o.status = 'paid'
GROUP BY c.id, c.name
ORDER BY total_paid DESC;`
        },
        extra: {
            caption: 'مشتریان بدون سفارش و شرط در ON',
            lang: 'sql',
            source: `-- مشتریانی که هیچ سفارشی ندارند
SELECT c.id, c.name
FROM customers AS c
LEFT JOIN orders AS o
    ON o.customer_id = c.id
WHERE o.id IS NULL;

-- مشتریان تهران و سفارش‌های لغوشدهٔ آن‌ها (حفظ مشتریان بدون سفارش لغوشده)
SELECT c.id, c.name, o.id AS cancelled_order_id
FROM customers AS c
LEFT JOIN orders AS o
    ON o.customer_id = c.id
   AND o.status = 'cancelled'
WHERE c.city = 'Tehran';`
        },
        tip: 'قبل از اجرای LEFT JOIN تصمیم بگیرید کدام جدول باید کامل حفظ شود و شرط‌های فیلتر را در جای درست (ON برای حفظ ردیف‌های چپ، WHERE برای حذف ردیف‌های بی‌تطبیق) قرار دهید؛ برای شمارش از COUNT(col سمت راست) استفاده کنید.'
    },
    {
        id: 'sql-keyword-like',
        num: '124',
        title: 'LIKE',
        group: 'SQL Keyword Reference',
        summary: 'LIKE عملگری برای تطبیق الگوی متنی در بند WHERE است. با ترکیب آن با کاراکترهای عام % (هر دنباله از صفر یا چند کاراکتر) و _ (یک کاراکتر) می‌توانید نام‌هایی را پیدا کنید که با بخشی از یک عبارت مطابقت دارند.',
        points: [
            'ساختار: WHERE name LIKE \'Ali%\' (شروع با Ali)، LIKE \'%zadeh\' (پایان با zadeh)، LIKE \'%Teh%\' (شامل Teh)، LIKE \'A_li\' (A، هر یک کاراکتر، li). علامت % می‌تواند صفر یا چند کاراکتر باشد و _ دقیقاً یک کاراکتر.',
            'حساسیت به بزرگی و کوچکی حروف به Collation بستگی دارد: در MySQL به‌طور پیش‌فرض معمولاً غیرحساس است، در SQL Server به Collation پایگاه‌داده/ستون وابسته است و در PostgreSQL LIKE حساس است و برای غیرحساس ILIKE وجود دارد.',
            'برای جست‌وجوی مقدارهای حاوی % یا _ واقعی از ESCAPE استفاده کنید: WHERE code LIKE \'10!%%\' ESCAPE \'!\'؛ در SQL Server کاراکترهای [abc] و [^abc] هم برای کلاس کاراکتر پشتیبانی می‌شوند، اما در MySQL/PostgreSQL این نقش را REGEXP/عبارت‌های منظم دارند.',
            'نفی الگو با NOT LIKE انجام می‌شود: WHERE email NOT LIKE \'%@test.com\'؛ اگر ستون NULL باشد نتیجه UNKNOWN می‌شود و ردیف برنمی‌گردد، مگر با OR column IS NULL.',
            'کارایی: الگوهایی که با % شروع می‌شوند (مثل \'%Teh%\') معمولاً نمی‌توانند از ایندکس B-Tree معمولی استفاده کنند و جدول را اسکن می‌کنند؛ برای جست‌وجوی زیررشته‌ای روی داده زیاد از Full-Text Search، ایندکس Trigram (PostgreSQL) یا جست‌وجوی برداری/موتور جست‌وجوی جدا استفاده کنید. برای تطبیق دقیق از = استفاده کنید نه LIKE.'
        ],
        table: {
            headers: ['الگو', 'معنی', 'مثال'],
            rows: [
                ['\'Ali%\'', 'شروع با Ali', 'Ali, Alireza'],
                ['\'%zadeh\'', 'پایان با zadeh', 'Ahmadi‌zadeh'],
                ['\'%Teh%\'', 'شامل Teh', 'Tehran, Tehransar'],
                ['\'A_li\'', 'یک کاراکتر بین A و li', 'A1li, Abli'],
                ['\'10!%%\' ESCAPE \'!\'', 'شامل % واقعی', '10% تخفیف']
            ]
        },
        code: {
            caption: 'جست‌وجوی مشتریان با الگوهای مختلف',
            lang: 'sql',
            source: `SELECT id, name, email
FROM customers
WHERE name LIKE 'A%'
ORDER BY name;

SELECT id, name
FROM customers
WHERE city LIKE '%Teh%'
   OR email LIKE '%@example.com';`
        },
        extra: {
            caption: 'فرار از کاراکترهای عام و جست‌وجوی غیرحساس',
            lang: 'sql',
            source: `-- PostgreSQL: جست‌وجوی غیرحساس به حروف بزرگ و کوچک
SELECT id, name
FROM customers
WHERE name ILIKE '%ali%';

-- فرار از % برای جست‌وجوی دقیق
SELECT id, code
FROM products
WHERE code LIKE '10!%%' ESCAPE '!';

-- MySQL / PostgreSQL: جست‌وجوی الگوی منظم
-- SELECT id, name FROM customers WHERE name REGEXP '^A.*zadeh$';
-- PostgreSQL: WHERE name ~ '^A.*zadeh$';`
        },
        tip: 'برای الگوهای پرکاربرد، ایندکس و نوع جست‌وجو را بررسی کنید؛ LIKE با پیشوند ثابت (مثل \'Ali%\') معمولاً ایندکس‌پذیر است اما LIKE با % ابتدایی روی جدول بزرگ کند است. ورودی کاربر را برای % و _ پاک‌سازی یا پارامتری کنید.'
    },
    {
        id: 'sql-keyword-limit',
        num: '125',
        title: 'LIMIT',
        group: 'SQL Keyword Reference',
        summary: 'LIMIT بندی است که تعداد ردیف‌های خروجی یک پرس‌وجو را محدود می‌کند و معمولاً همراه OFFSET برای صفحه‌بندی استفاده می‌شود. این بند در MySQL، PostgreSQL و SQLite رایج است و معادل آن در SQL Server گزینهٔ TOP یا OFFSET ... FETCH و در Oracle گزینهٔ FETCH FIRST است.',
        points: [
            'ساختار: SELECT ... FROM ... ORDER BY ... LIMIT 10; و برای صفحه‌بندی: LIMIT 10 OFFSET 20; (۱۰ ردیف پس از رد کردن ۲۰ ردیف). MySQL شکل LIMIT 20, 10 را هم می‌پذیرد که ترتیب آن offset, count است و با PostgreSQL فرق دارد.',
            'LIMIT بدون ORDER BY نتیجهٔ قطعی و قابل‌تکرار ندارد؛ پایگاه‌داده می‌تواند هر ترتیبی برگرداند. برای صفحه‌بندی پایدار همیشه ORDER BY با ستون یکتا (مثل id) یا ترکیب ستون‌های یکتا بگذارید.',
            'صفحه‌بندی با OFFSET بزرگ روی جدول‌های بزرگ کند است چون پایگاه‌داده باید ردیف‌های ردشده را هم تولید/پیمایش کند؛ Keyset Pagination با شرط WHERE id > last_seen_id ORDER BY id LIMIT 10 معمولاً سریع‌تر و پایدارتر است.',
            'در PostgreSQL برابر LIMIT ALL همهٔ ردیف‌ها را برمی‌گرداند و LIMIT 0 فقط ساختار/نام ستون‌ها را بدون ردیف می‌دهد (برای آزمایش). LIMIT در SQL Server نیست و باید TOP (n) یا OFFSET ... FETCH NEXT n ROWS ONLY استفاده کنید (که OFFSET را هم دارد).',
            'LIMIT در انتهای دستور SELECT می‌آید؛ در UPDATE/DELETE توسط MySQL پشتیبانی می‌شود (LIMIT) و در SQL Server TOP در UPDATE/DELETE کاربرد دارد. برای استفادهٔ پارامتری از LIMIT، در اکثر موتورها مقدار را به‌صورت پارامتر بفرستید یا در صورت محدودیت موتور، مقدار عددی اعتبارسنجی‌شده را تزریق کنید.'
        ],
        table: {
            headers: ['پایگاه‌داده', 'محدودکردن', 'صفحه‌بندی'],
            rows: [
                ['MySQL / PostgreSQL / SQLite', 'LIMIT 10 OFFSET 20', 'MySQL: LIMIT 20, 10'],
                ['SQL Server', 'TOP (10) یا OFFSET 20 ROWS FETCH NEXT 10 ROWS ONLY', 'OFFSET نیاز به ORDER BY دارد'],
                ['Oracle 12c+', 'FETCH FIRST 10 ROWS ONLY', 'OFFSET 20 ROWS FETCH NEXT 10 ROWS ONLY'],
                ['PostgreSQL', 'LIMIT ALL', 'همهٔ ردیف‌ها']
            ]
        },
        code: {
            caption: 'ده سفارش آخر با صفحه‌بندی پایه',
            lang: 'sql',
            source: `SELECT id, customer_id, amount, order_date
FROM orders
WHERE status = 'paid'
ORDER BY order_date DESC, id DESC
LIMIT 10 OFFSET 0;`
        },
        extra: {
            caption: 'صفحه‌بندی پایدار با Keyset و معادل SQL Server',
            lang: 'sql',
            source: `-- صفحهٔ بعدی بر اساس آخرین رکورد دیده‌شده
SELECT id, order_date, amount
FROM orders
WHERE status = 'paid'
  AND (order_date, id) < ('2026-01-15', 120)
ORDER BY order_date DESC, id DESC
LIMIT 10;

-- SQL Server: ده سفارش آخر
-- SELECT TOP (10) id, order_date, amount
-- FROM dbo.orders
-- WHERE status = 'paid'
-- ORDER BY order_date DESC, id DESC;`
        },
        tip: 'در صفحه‌بندی همیشه ORDER BY پایدار (شامل ستون یکتا) داشته باشید و برای صفحه‌های عمیق از OFFSET بزرگ پرهیز کنید؛ اگر خروجی باید قابل‌تکرار باشد، محدودیت تعداد را به‌عنوان بخشی از قرارداد API مستند و پارامتری کنید.'
    },
    {
        id: 'sql-keyword-not',
        num: '126',
        title: 'NOT',
        group: 'SQL Keyword Reference',
        summary: 'NOT یک عملگر منطقی برای نقیض کردن شرط است: نتیجهٔ TRUE را FALSE، FALSE را TRUE و UNKNOWN را UNKNOWN می‌کند. NOT در ترکیب با عملگرها به شکل NOT IN، NOT LIKE، NOT BETWEEN، NOT EXISTS و NOT NULL دیده می‌شود.',
        points: [
            'ساختار: WHERE NOT (status = \'cancelled\'); یا WHERE NOT EXISTS (...); NOT نسبت به AND و OR اولویت بالاتری دارد (NOT > AND > OR)؛ برای خوانایی و پیشگیری از خطا از پرانتز استفاده کنید: NOT (a OR b).',
            'منطق سه‌مقداری: NOT TRUE = FALSE، NOT FALSE = TRUE و NOT UNKNOWN = UNKNOWN؛ در WHERE ردیف‌های UNKNOWN حذف می‌شوند. بنابراین WHERE NOT (phone = \'0912\') ردیف‌های phone IS NULL را برنمی‌گرداند؛ اگر آن‌ها را هم می‌خواهید باید WHERE phone IS NULL OR phone <> \'0912\' بنویسید.',
            'NOT IN با NULL خطرناک است: اگر زیرپرس‌وجو یا فهرست شامل NULL باشد، NOT IN برای همهٔ ردیف‌ها UNKNOWN می‌شود و ممکن است خروجی خالی بدهد؛ برای نفی عضویت از NOT EXISTS یا حذف NULL استفاده کنید.',
            'NOT در نام‌گذاری‌ها: NOT NULL یک محدودیت ستونی است (جلوگیری از NULL) و با عملگر منطقی NOT فرق دارد؛ NOT LIKE الگو را نفی می‌کند و NOT BETWEEN بیرون بازه را انتخاب می‌کند (مرزها را شامل نمی‌شود).',
            'از نظر کارایی، NOT گاهی مانع استفادهٔ بهینه از ایندکس نمی‌شود (مثلاً <> یا NOT EXISTS می‌توانند از ایندکس استفاده کنند)، اما نفی روی شرط‌های پیچیده/توابع می‌تواند پلن را بدتر کند؛ در پرس‌وجوهای حساس، پلن اجرا را با EXPLAIN بررسی کنید.'
        ],
        table: {
            headers: ['عبارت', 'معنی', 'نکته'],
            rows: [
                ['NOT (a AND b)', 'نقیض هر دو شرط', 'معادل (NOT a) OR (NOT b)'],
                ['NOT IN (...)', 'عضو فهرست نیست', 'مراقب NULL باشید'],
                ['NOT EXISTS (...)', 'زیرپرس‌وجو ردیفی ندارد', 'جایگزین امن NOT IN'],
                ['NOT LIKE \'A%\'', 'با الگو مطابقت ندارد', 'NULL برنمی‌گردد'],
                ['NOT BETWEEN 1 AND 10', 'کمتر از ۱ یا بیشتر از ۱۰', 'مرزها را رد می‌کند']
            ]
        },
        code: {
            caption: 'استفادهٔ درست از NOT با NULL و جایگزین NOT IN',
            lang: 'sql',
            source: `-- ردیف‌هایی که وضعیت لغو نشده دارند
SELECT id, status
FROM orders
WHERE NOT (status = 'cancelled');

-- شامل کردن NULLهای احتمالی هم در نظر بگیرید
SELECT id, phone
FROM customers
WHERE phone IS NULL OR NOT (phone = '09120000000');

-- جایگزین امن NOT IN
SELECT c.id, c.name
FROM customers AS c
WHERE NOT EXISTS (
    SELECT 1 FROM orders AS o
    WHERE o.customer_id = c.id
);`
        },
        extra: {
            caption: 'اولویت NOT و AND و OR و نفی الگو',
            lang: 'sql',
            source: `-- با پرانتز مشخص کنید چه چیزی نفی می‌شود
SELECT id, status, amount
FROM orders
WHERE NOT (status = 'cancelled' OR status = 'refunded');

-- نفی الگو
SELECT id, email
FROM customers
WHERE email NOT LIKE '%@test.com';

-- معادل NOT EXISTS با LEFT JOIN
SELECT c.id, c.name
FROM customers AS c
LEFT JOIN orders AS o ON o.customer_id = c.id
WHERE o.id IS NULL;`
        },
        tip: 'در شرط‌های منفی همیشه به NULL فکر کنید و برای NOT IN از NOT EXISTS استفاده کنید؛ پرانتزگذاری را فراموش نکنید و قبل از بهینه‌سازی، درستی نتیجه با داده‌های نمونه (شامل NULL) را تست کنید.'
    },
    {
        id: 'sql-keyword-not-null',
        num: '127',
        title: 'NOT NULL',
        group: 'SQL Keyword Reference',
        summary: 'NOT NULL یک محدودیت ستونی است که اجازه نمی‌دهد مقدار NULL در ستون ذخیره شود؛ بنابراین هر INSERT یا UPDATE باید برای آن ستون مقدار غیرNULL بدهد یا مقدار DEFAULT قابل استفاده باشد. این محدودیت با CHECK تفاوت دارد و شرط خاصی نمی‌پذیرد.',
        points: [
            'تعریف: name VARCHAR(100) NOT NULL; یا در ALTER TABLE برای جدول موجود. PRIMARY KEY به‌طور خودکار NOT NULL است، اما بقیهٔ ستون‌های اجباری باید صریح NOT NULL شوند.',
            'NULL به معنی «نامعلوم یا ناموجود» است و با رشتهٔ خالی \'\'، عدد صفر یا FALSE یکی نیست (البته در Oracle رشتهٔ خالی \'\' به NULL تبدیل می‌شود). اگر ستون NOT NULL باشد، درج NULL خطا می‌دهد و درج بدون ستون فقط وقتی مجاز است که DEFAULT داشته باشد.',
            'افزودن NOT NULL به ستون موجود نیازمند نبودن هیچ NULL در داده‌هاست: ابتدا NULLها را با UPDATE پر کنید، سپس ALTER TABLE ... ALTER COLUMN ... SET NOT NULL (PostgreSQL) یا MODIFY COLUMN (MySQL) / ALTER COLUMN (SQL Server) را اجرا کنید.',
            'همهٔ ستون‌ها نباید NOT NULL باشند: برای داده‌هایی که واقعاً نامشخص یا اختیاری‌اند (مثل تاریخ حذف، نام میانی، شماره تلفن ثابت) NULL معنای درستی دارد. زیاده‌روی در NOT NULL برنامه را مجبور می‌کند مقدار جعلی مثل \'\' یا 0 ذخیره کند و کیفیت داده را پایین می‌آورد.',
            'NOT NULL به‌خودی‌خود کارایی را زیاد تغییر نمی‌دهد، اما بهینه‌ساز را ساده‌تر می‌کند و از منطق سه‌مقداری غیرضروری جلوگیری می‌کند؛ همراه با DEFAULT برای ستون‌های تاریخ/وضعیت و همراه با CHECK برای اعتبارسنجی دامنه مفید است.'
        ],
        table: {
            headers: ['ستون', 'NOT NULL؟', 'دلیل'],
            rows: [
                ['id / کلید اصلی', 'بله (اجباری)', 'شناسهٔ هر ردیف'],
                ['name / email', 'بله', 'اطلاعات هویتی ضروری'],
                ['order_date / created_at', 'بله + DEFAULT', 'زمان ثبت'],
                ['phone', 'معمولاً خیر', 'ممکن است ثبت نشده باشد'],
                ['deleted_at', 'خیر', 'NULL یعنی حذف نشده'],
                ['discount_amount', 'بله + DEFAULT 0', 'نبود تخفیف = صفر']
            ]
        },
        code: {
            caption: 'تعریف ستون‌های اجباری و افزودن NOT NULL به جدول موجود',
            lang: 'sql',
            source: `CREATE TABLE customers (
    id INT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    phone VARCHAR(20),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- PostgreSQL: افزودن NOT NULL پس از پرکردن NULLها
UPDATE customers SET phone = 'نامشخص' WHERE phone IS NULL;
ALTER TABLE customers
ALTER COLUMN phone SET NOT NULL;`
        },
        extra: {
            caption: 'اعتبارسنجی پیش از افزودن NOT NULL و رفتار درج',
            lang: 'sql',
            source: `-- شمارش NULLهای موجود پیش از تغییر ساختار
SELECT COUNT(*) AS null_phones
FROM customers
WHERE phone IS NULL;

-- این درج باید خطا بدهد چون name اجباری است:
-- INSERT INTO customers (email) VALUES ('test@example.com');

-- این درج مجاز است چون created_at مقدار پیش‌فرض دارد:
INSERT INTO customers (name, email)
VALUES ('Ali', 'ali@example.com');

SELECT id, name, created_at FROM customers;`
        },
        tip: 'فقط ستون‌هایی را NOT NULL کنید که واقعاً باید همیشه مقدار داشته باشند و برای ستون‌های اختیاری/نامشخص NULL را بپذیرید؛ پیش از تغییر جدول موجود، NULLها را بشمارید و داده را پاک‌سازی کنید تا Migration شکست نخورد.'
    },
    {
        id: 'sql-keyword-or',
        num: '128',
        title: 'OR',
        group: 'SQL Keyword Reference',
        summary: 'OR یک عملگر منطقی است که دو یا چند شرط را ترکیب می‌کند و اگر حداقل یکی از آن‌ها TRUE باشد نتیجه TRUE می‌دهد. OR برای انتخاب ردیف‌هایی استفاده می‌شود که به هر یک از چند حالت ممکن تعلق دارند و در WHERE، HAVING، JOIN و CHECK کاربرد دارد.',
        points: [
            'ساختار: WHERE city = \'Tehran\' OR city = \'Shiraz\'; و برای چند شرط می‌توان زنجیره ساخت. اولویت عملگرها: AND بالاتر از OR است، پس WHERE city = \'Tehran\' OR city = \'Shiraz\' AND status = \'paid\' به معنی city = \'Tehran\' OR (city = \'Shiraz\' AND status = \'paid\') است؛ برای مقصود دیگر پرانتز بگذارید.',
            'منطق سه‌مقداری: TRUE OR هرچیزی = TRUE؛ FALSE OR FALSE = FALSE؛ FALSE OR UNKNOWN = UNKNOWN؛ UNKNOWN OR UNKNOWN = UNKNOWN. در WHERE فقط TRUE عبور می‌کند؛ بنابراین اگر یکی از شرط‌ها TRUE باشد، NULL بودن شرط دیگر مانع نتیجه نمی‌شود.',
            'برای همان ستون، ORهای زنجیره‌ای را کوتاه‌تر با IN بنویسید: WHERE city IN (\'Tehran\', \'Shiraz\') خوانا و کم‌خطاتر است. برای OR روی ستون‌های مختلف، بهینه‌ساز ممکن است از Index Merge/Bitmap OR استفاده کند (به‌ویژه MySQL/PostgreSQL/Oracle)، اما روی جدول‌های بزرگ همیشه از ایندکس‌ها استفاده نمی‌شود.',
            'OR در JOIN: شرط‌هایی که با OR ترکیب می‌شوند اگر در ON باشند روی تطبیق اثر می‌گذارند و اگر در WHERE باشند ردیف‌های نهایی را فیلتر می‌کنند؛ در LEFT JOIN مراقب جایگاه شرط باشید چون WHERE می‌تواند ردیف‌های NULLپذیر را حذف کند.',
            'نفی OR با قانون دمورگان: NOT (a OR b) = (NOT a) AND (NOT b) و NOT (a AND b) = (NOT a) OR (NOT b)؛ این تبدیل برای ساده‌سازی شرط‌های پیچیده و بازنویسی پرس‌وجو مفید است.'
        ],
        table: {
            headers: ['شرط', 'نتیجه', 'توضیح'],
            rows: [
                ['TRUE OR FALSE', 'TRUE', 'یکی از شرط‌ها برقرار است'],
                ['FALSE OR FALSE', 'FALSE', 'هیچ‌کدام برقرار نیست'],
                ['FALSE OR UNKNOWN', 'UNKNOWN', 'در WHERE حذف می‌شود'],
                ['TRUE OR UNKNOWN', 'TRUE', 'کوتاه‌مدار منطقی'],
                ['a OR b AND c', 'a OR (b AND c)', 'AND اولویت بیشتری دارد']
            ]
        },
        code: {
            caption: 'ترکیب درست OR و AND با پرانتز',
            lang: 'sql',
            source: `SELECT id, city, amount, status
FROM orders
WHERE (city = 'Tehran' OR city = 'Shiraz')
  AND status = 'paid'
  AND amount >= 1000000;`
        },
        extra: {
            caption: 'کوتاه‌نویسی با IN و بازنویسی OR با UNION',
            lang: 'sql',
            source: `-- ساده‌تر و خوانا‌تر با IN
SELECT id, name, city
FROM customers
WHERE city IN ('Tehran', 'Shiraz');

-- OR روی دو ستون مختلف؛ گاهی UNION ALL پلن بهتری می‌دهد
SELECT id, name FROM customers WHERE city = 'Tehran'
UNION ALL
SELECT id, name FROM customers WHERE city = 'Shiraz';`
        },
        tip: 'در ترکیب AND و OR همیشه پرانتز بگذارید، برای ORهای هم‌ستون از IN استفاده کنید و وقتی NULL درگیر است نتیجهٔ UNKNOWN را در نظر بگیرید؛ اگر پرس‌وجوی ORدار کند شد، پلن اجرا و امکان استفاده از UNION ALL یا ایندکس‌های ترکیبی را بررسی کنید.'
    },
    {
        id: 'sql-keyword-order-by',
        num: '129',
        title: 'ORDER BY',
        group: 'SQL Keyword Reference',
        summary: 'ORDER BY بندی است که ترتیب ردیف‌های نتیجه را مشخص می‌کند. می‌توانید بر اساس یک یا چند ستون یا عبارت صعودی/نزولی مرتب کنید و جایگاه NULLها را در موتورهایی که پشتیبانی می‌کنند تعیین کنید.',
        points: [
            'ساختار: ORDER BY col1 ASC, col2 DESC; مرتب‌سازی صعودی پیش‌فرض است. برای عبارت‌ها می‌توانید بنویسید ORDER BY LENGTH(name), LOWER(email) و در SQL Server/PostgreSQL/Oracle جایگاه NULL را با NULLS FIRST/LAST تنظیم کنید (MySQL/سینتکس مشابه ندارد).',
            'نام مستعار ستون تعریف‌شده در SELECT را می‌توان در ORDER BY به کار برد (در همهٔ موتورهای اصلی معمولاً مجاز است)؛ شمارهٔ ستون (ORDER BY 2) نیز در بعضی موتورها پشتیبانی می‌شود اما با تغییر SELECT شکننده است و توصیه نمی‌شود.',
            'ترتیب منطقی اجرا: FROM/JOIN → WHERE → GROUP BY → تجمیع/HAVING → SELECT/DISTINCT → ORDER BY → LIMIT/TOP/OFFSET. بنابراین ORDER BY بعد از DISTINCT و تجمیع اجرا می‌شود؛ در SELECTهای دارای DISTINCT/UNION در بیشتر موتورها ستون ORDER BY باید در فهرست SELECT باشد.',
            'NULLها جایگاه پیش‌فرض متفاوتی دارند: در SQL Server/MySQL در ASC اول و در DESC آخر؛ در PostgreSQL/Oracle در ASC آخر و DESC اول (قابل تغییر با NULLS FIRST/LAST در PostgreSQL/Oracle). رشته‌ها بر اساس Collation مرتب می‌شوند و حساسیت به حروف بزرگ/کوچک و زبان به همان وابسته است.',
            'کارایی: اگر ایندکس روی ستون‌های ORDER BY با همان ترتیب و جهت وجود داشته باشد، پایگاه‌داده می‌تواند از مرتب‌سازی جلوگیری کند؛ وگرنه Sort/Hash در حافظه یا دیسک انجام می‌شود که روی نتیجه‌های بزرگ هزینه‌بر است. اعمال تابع روی ستون مرتب‌سازی معمولاً استفاده از ایندکس را از بین می‌برد.'
        ],
        table: {
            headers: ['الگو', 'نتیجه', 'نکته'],
            rows: [
                ['ORDER BY name', 'صعودی (ASC پیش‌فرض)', 'برای صفحه‌بندی پایدار id اضافه کنید'],
                ['ORDER BY amount DESC', 'بیشترین اول', 'همراه LIMIT/TOP'],
                ['ORDER BY city, amount DESC', 'شهر صعودی، مبلغ نزولی', 'چند ستون مستقل'],
                ['ORDER BY LENGTH(name)', 'بر اساس طول نام', 'مرتب‌سازی عبارتی'],
                ['ORDER BY amount DESC NULLS LAST', 'NULL آخر', 'PostgreSQL / Oracle']
            ]
        },
        code: {
            caption: 'مرتب‌سازی چندستونی با جهت‌های متفاوت',
            lang: 'sql',
            source: `SELECT id, customer_id, amount, order_date
FROM orders
WHERE status = 'paid'
ORDER BY order_date DESC, amount DESC, id ASC
LIMIT 20;`
        },
        extra: {
            caption: 'مرتب‌سازی با عبارت، CASE و کنترل NULL',
            lang: 'sql',
            source: `SELECT id, name
FROM customers
ORDER BY LENGTH(name) DESC, name ASC;

SELECT id, status, amount
FROM orders
ORDER BY CASE status
             WHEN 'pending' THEN 1
             WHEN 'paid' THEN 2
             ELSE 3
         END,
         amount DESC;

-- PostgreSQL / Oracle: NULLها همیشه اول بیایند
SELECT id, amount
FROM orders
ORDER BY amount DESC NULLS FIRST;`
        },
        tip: 'برای گزارش‌های top-N و صفحه‌بندی، ORDER BY را با ستون یکتا و جهت مشخص بنویسید؛ اگر مرتب‌سازی روی نتیجهٔ بزرگ کند است، ایندکس متناظر (از جمله جهت ASC/DESC) را بررسی کنید و از مرتب‌سازی با شمارهٔ ستون/عبارت‌های پیچیده در کد تولیدی پرهیز کنید.'
    },
    {
        id: 'sql-keyword-outer-join',
        num: '130',
        title: 'OUTER JOIN',
        group: 'SQL Keyword Reference',
        summary: 'OUTER JOIN اصطلاح کلی برای اتصال‌های بیرونی است: LEFT OUTER JOIN، RIGHT OUTER JOIN و FULL OUTER JOIN. در این اتصال‌ها ردیف‌های بدون تطبیق یکی از طرفین (یا هر دو طرف) حفظ می‌شوند و ستون‌های طرف مقابل با NULL پر می‌شوند؛ کلمهٔ OUTER در نوشتار SQL اختیاری است.',
        points: [
            'LEFT OUTER JOIN همهٔ ردیف‌های جدول چپ را نگه می‌دارد؛ RIGHT OUTER JOIN همهٔ ردیف‌های جدول راست را؛ FULL OUTER JOIN همهٔ ردیف‌های هر دو طرف را. INNER JOIN هیچ‌کدام را نگه نمی‌دارد و CROSS JOIN اتصال بیرونی نیست.',
            'ساختار: FROM a LEFT OUTER JOIN b ON a.id = b.a_id; کلمهٔ OUTER فقط خوانایی را نشان می‌دهد و LEFT JOIN معادل LEFT OUTER JOIN است. FULL OUTER JOIN در MySQL و MariaDB پشتیبانی نمی‌شود و باید با LEFT JOIN UNION RIGHT JOIN شبیه‌سازی شود؛ SQLite آن را از نسخهٔ 3.39.0 دارد.',
            'جایگاه شرط‌ها در اتصال بیرونی حیاتی است: شرط مربوط به جدول nullable را در ON بگذارید تا ردیف‌های طرف مقابل حفظ شوند؛ اگر همان شرط در WHERE بیاید، ردیف‌های NULLپذیر حذف می‌شوند و اتصال عملاً به INNER تبدیل می‌شود. برای فیلتر کردن ردیف‌های بدون تطبیق از WHERE b.id IS NULL استفاده کنید.',
            'برای پیدا کردن ردیف‌های ناموجود در طرف دیگر، اتصال بیرونی + IS NULL یا NOT EXISTS مناسب است؛ در FULL JOIN برای نمایش کلید از COALESCE(a.id, b.id) استفاده کنید تا مشخص شود ردیف از کدام طرف آمده است.',
            'از نظر کارایی، اتصال‌های بیرونی می‌توانند بهینه‌ساز را در جابه‌جایی ترتیب جدول‌ها محدود کنند و روی جدول‌های بزرگ پرهزینه باشند؛ ایندکس ستون‌های اتصال و فیلتر زودهنگام ردیف‌ها ضروری است و باید خروجی را با داده‌های شامل NULL بررسی کنید.'
        ],
        table: {
            headers: ['نوع', 'ردیف‌های حفظ‌شده', 'مورد استفاده'],
            rows: [
                ['LEFT OUTER JOIN', 'همهٔ چپ + تطبیق‌های راست', 'گزارش همهٔ مشتریان با سفارش‌های اختیاری'],
                ['RIGHT OUTER JOIN', 'همهٔ راست + تطبیق‌های چپ', 'معادل جابه‌جایی LEFT JOIN'],
                ['FULL OUTER JOIN', 'همهٔ هر دو طرف', 'آشتی دو منبع داده'],
                ['INNER JOIN', 'فقط تطبیق‌ها', 'اتصال کامل نیست']
            ]
        },
        code: {
            caption: 'LEFT JOIN در برابر INNER JOIN روی سفارش‌های اختیاری',
            lang: 'sql',
            source: `-- همهٔ مشتریان، حتی بدون سفارش
SELECT c.id, c.name, COUNT(o.id) AS paid_orders
FROM customers AS c
LEFT OUTER JOIN orders AS o
    ON o.customer_id = c.id
   AND o.status = 'paid'
GROUP BY c.id, c.name
ORDER BY paid_orders DESC;`
        },
        extra: {
            caption: 'پیدا کردن ردیف‌های بدون تطبیق و شبیه‌سازی FULL JOIN',
            lang: 'sql',
            source: `-- مشتریان بدون سفارش لغوشده (اتصال بیرونی با شرط در WHERE)
SELECT c.id, c.name
FROM customers AS c
LEFT OUTER JOIN orders AS o
    ON o.customer_id = c.id
WHERE o.id IS NULL;

-- MySQL: شبیه‌سازی FULL OUTER JOIN
SELECT o.id, o.amount, p.paid_amount
FROM orders AS o
LEFT JOIN payments AS p ON p.order_id = o.id
UNION
SELECT o.id, o.amount, p.paid_amount
FROM orders AS o
RIGHT JOIN payments AS p ON p.order_id = o.id;`
        },
        tip: 'هر بار که از LEFT/RIGHT/FULL استفاده می‌کنید، مشخص کنید کدام ردیف‌ها باید حفظ شوند و آیا شرط فیلتر باید در ON باشد یا WHERE؛ برای پیدا کردن داده‌های ناموجود، ستون غیرNULL طرف مقابل را با IS NULL بررسی کنید.'
    },
    {
        id: 'sql-keyword-primary-key',
        num: '131',
        title: 'PRIMARY KEY',
        group: 'SQL Keyword Reference',
        summary: 'PRIMARY KEY (کلید اصلی) محدودیتی است که هر ردیف جدول را به‌طور یکتا شناسایی می‌کند. کلید اصلی به‌طور خودکار UNIQUE و NOT NULL است و هر جدول فقط یک محدودیت PRIMARY KEY می‌تواند داشته باشد که می‌تواند یک ستون یا ترکیبی از چند ستون باشد.',
        points: [
            'ساختار ستونی: id INT PRIMARY KEY; ساختار جدولی برای کلید ترکیبی یا نام‌گذاری: CONSTRAINT pk_order_items PRIMARY KEY (order_id, product_id). کلید ترکیبی ترکیب ستون‌ها را یکتا می‌کند و هر ستون به‌تنهایی می‌تواند تکراری باشد.',
            'انتخاب نوع کلید: کلید جانشین (Surrogate) مثل عدد خودافزا یا UUID ساده و پایدار است؛ کلید طبیعی (Natural) مثل کد ملی یا ایمیل معنا دارد اما ممکن است تغییر کند یا طولانی باشد. کلید اصلی باید تا حد امکان تغییرناپذیر، کوتاه و غیرحساس باشد.',
            'پیاده‌سازی در موتورها: در MySQL/InnoDB کلید اصلی معمولاً ایندکس خوشه‌ای (Clustered) است؛ در SQL Server اگر خوشه‌ای دیگری تعریف نشده باشد PRIMARY KEY به‌صورت پیش‌فرض Clustered می‌شود؛ در PostgreSQL یک ایندکس یکتای B-Tree ساخته می‌شود؛ در Oracle با CONSTRAINT نام‌دار و ایندکس همراه است.',
            'کلیدهای خارجی جدول‌های دیگر به PRIMARY KEY یا ستون UNIQUE والد ارجاع می‌دهند؛ بنابراین تغییر یا حذف کلید اصلی می‌تواند کل رابطه‌ها را تحت تأثیر قرار دهد. اگر نیاز به تغییر کلید دارید، ابتدا کلیدهای خارجی وابسته را بررسی کنید.',
            'کلید خودافزا: MySQL با AUTO_INCREMENT، SQL Server با IDENTITY(1,1)، PostgreSQL با GENERATED BY DEFAULT AS IDENTITY یا SERIAL و Oracle 12c+ با GENERATED AS IDENTITY تعریف می‌شود. برای حذف کلید اصلی: MySQL با ALTER TABLE t DROP PRIMARY KEY; و PostgreSQL/SQL Server/Oracle با ALTER TABLE t DROP CONSTRAINT pk_name;.'
        ],
        table: {
            headers: ['ویژگی', 'PRIMARY KEY', 'UNIQUE'],
            rows: [
                ['NULL مجاز', 'خیر', 'بله (با رفتار متفاوت موتورها)'],
                ['تعداد در جدول', 'فقط یک محدودیت', 'چندین محدودیت'],
                ['هدف اصلی', 'شناسهٔ یکتای ردیف', 'جلوگیری از تکرار مقدار'],
                ['ارجاع FOREIGN KEY', 'مرجع اصلی', 'در صورت UNIQUE قابل ارجاع است'],
                ['ایندکس خودکار', 'بله', 'بله']
            ]
        },
        code: {
            caption: 'ساخت جدول با کلید اصلی خودافزا و کلید ترکیبی',
            lang: 'sql',
            source: `CREATE TABLE orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    customer_id INT NOT NULL,
    amount DECIMAL(12, 2) NOT NULL,
    order_date DATE NOT NULL
);

CREATE TABLE order_items (
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL CHECK (quantity > 0),
    CONSTRAINT pk_order_items PRIMARY KEY (order_id, product_id),
    CONSTRAINT fk_order_items_order
        FOREIGN KEY (order_id) REFERENCES orders (id)
        ON DELETE CASCADE
);`
        },
        extra: {
            caption: 'معادل‌های کلید خودافزا و تغییر کلید اصلی',
            lang: 'sql',
            source: `-- PostgreSQL
CREATE TABLE customers (
    id INT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
    name VARCHAR(100) NOT NULL
);

-- SQL Server
-- id INT IDENTITY(1,1) PRIMARY KEY

-- Oracle 12c+
-- id NUMBER GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY

-- حذف کلید اصلی
-- PostgreSQL: ALTER TABLE orders DROP CONSTRAINT orders_pkey;
-- MySQL:      ALTER TABLE orders DROP PRIMARY KEY;`
        },
        tip: 'برای هر جدول یک کلید اصلی پایدار و حداقل‌طول انتخاب کنید و نوع کلید (عدد خودافزا یا UUID) را با نیاز توزیع‌شدگی و حجم داده هماهنگ کنید؛ در صورت نیاز به یکتایی چند ستون، کلید ترکیبی یا محدودیت UNIQUE جداگانه تعریف کنید.'
    },
    {
        id: 'sql-keyword-procedure',
        num: '132',
        title: 'PROCEDURE',
        group: 'SQL Keyword Reference',
        summary: 'PROCEDURE کلمه‌ای برای شیء برنامه‌ای ذخیره‌شده در پایگاه‌داده است که مجموعه‌ای از دستورهای SQL و منطق را با نام مشخص اجرا می‌کند. رویه‌ها می‌توانند پارامتر ورودی/خروجی داشته باشند، تراکنش و مدیریت خطا انجام دهند و از برنامه‌ها با CALL یا EXEC فراخوانی شوند.',
        points: [
            'رویه در برابر تابع: PROCEDURE معمولاً برای انجام یک کار/تراکنش است و می‌تواند پارامتر OUT داشته باشد، اما در SELECT استفاده نمی‌شود؛ FUNCTION باید مقدار برگرداند و می‌تواند در SELECT/WHERE به کار رود. VIEW فقط یک پرس‌وجوی ذخیره‌شده است و پارامتر ندارد.',
            'سینتکس ساخت و فراخوانی بین موتورها متفاوت است: MySQL با DELIMITER و CALL؛ SQL Server با CREATE PROCEDURE ... AS BEGIN ... END و EXEC؛ PostgreSQL با CREATE PROCEDURE ... LANGUAGE plpgsql و CALL (در نسخه‌های قدیمی‌تر FUNCTION با SELECT)؛ Oracle با CREATE PROCEDURE و BEGIN proc; END;.',
            'پارامترها می‌توانند IN (فقط خواندنی)، OUT (خروجی) و INOUT باشند؛ در SQL Server با @param و OUTPUT مدیریت می‌شوند و RETURN معمولاً کد وضعیت برمی‌گرداند. بارگذاری/برگرداندن مجموعه ردیف با SELECT داخل رویه انجام می‌شود.',
            'از رویه برای متمرکزکردن منطق تغییر داده، اعمال کنترل دسترسی (GRANT EXECUTE بدون دادن دسترسی مستقیم جدول) و کاهش رفت‌وبرگشت شبکه استفاده می‌شود؛ اما منطق کسب‌وکار زیاد در پایگاه‌داده، تست و نسخه‌بندی و انتقال بین موتورها را سخت می‌کند.',
            'امنیت رویه: از ساخت SQL پویا با ورودی کاربر پرهیز کنید، پارامترها را اعتبارسنجی کنید و حداقل مجوز را بدهید. رویه را با CREATE OR ALTER / CREATE OR REPLACE یا DROP PROCEDURE مدیریت کنید و اسکریپت ساخت آن را در نسخه‌بندی کد نگه دارید.'
        ],
        table: {
            headers: ['شیء', 'خروجی در SELECT', 'پارامتر ورودی/خروجی', 'فراخوانی'],
            rows: [
                ['PROCEDURE', 'معمولاً خیر (SELECT داخلی دارد)', 'IN / OUT / INOUT', 'CALL یا EXEC'],
                ['FUNCTION', 'بله', 'ورودی و مقدار بازگشتی', 'در SELECT یا CALL'],
                ['VIEW', 'بله (پرس‌وجوی ذخیره‌شده)', 'ندارد', 'SELECT FROM view']
            ]
        },
        code: {
            caption: 'ساخت و فراخوانی رویه در PostgreSQL',
            lang: 'sql',
            source: `CREATE OR REPLACE PROCEDURE create_order(
    p_customer_id INT,
    p_amount DECIMAL(12, 2)
)
LANGUAGE plpgsql
AS $$
BEGIN
    IF p_amount <= 0 THEN
        RAISE EXCEPTION 'amount must be positive';
    END IF;

    INSERT INTO orders (customer_id, amount, status, order_date)
    VALUES (p_customer_id, p_amount, 'pending', CURRENT_DATE);
END;
$$;

CALL create_order(1, 2500000);`
        },
        extra: {
            caption: 'رویه با تراکنش و مدیریت خطا در SQL Server',
            lang: 'sql',
            source: `CREATE OR ALTER PROCEDURE dbo.cancel_order
    @OrderId INT
AS
BEGIN
    SET NOCOUNT ON;
    SET XACT_ABORT ON;

    BEGIN TRY
        BEGIN TRANSACTION;

        UPDATE dbo.orders
        SET status = 'cancelled'
        WHERE id = @OrderId
          AND status = 'pending';

        IF @@ROWCOUNT = 0
        BEGIN
            RAISERROR('Order not found or cannot be cancelled', 16, 1);
        END

        COMMIT TRANSACTION;
    END TRY
    BEGIN CATCH
        IF @@TRANCOUNT > 0 ROLLBACK TRANSACTION;
        THROW;
    END CATCH
END;

EXEC dbo.cancel_order @OrderId = 15;`
        },
        tip: 'رویه‌ها را برای عملیات پایدار و قابل کنترل دسترسی مفید بدانید، اما منطق پیچیدهٔ برنامه را داخل پایگاه‌داده دفن نکنید؛ هر رویه را در نسخه‌بندی کد نگه دارید، خطاها/تراکنش‌ها را صریح مدیریت کنید و از SQL پویا با ورودی غیرپارامتری پرهیز کنید.'
    },
    {
        id: 'sql-keyword-right-join',
        num: '133',
        title: 'RIGHT JOIN',
        group: 'SQL Keyword Reference',
        summary: 'RIGHT JOIN (یا RIGHT OUTER JOIN) همهٔ ردیف‌های جدول سمت راست را برمی‌گرداند و در صورت وجود تطبیق در جدول سمت چپ، ستون‌های آن را کنارشان قرار می‌دهد؛ اگر تطبیقی نباشد، ستون‌های جدول چپ NULL می‌شوند.',
        points: [
            'ساختار: SELECT ... FROM orders AS o RIGHT JOIN payments AS p ON p.order_id = o.id; کلمهٔ OUTER اختیاری است. RIGHT JOIN آینهٔ LEFT JOIN است و می‌توانید با جابه‌جایی جدول‌ها همان نتیجه را با LEFT JOIN بگیرید: FROM payments p LEFT JOIN orders o ON ... .',
            'شرط‌های مربوط به جدول چپ (طرف nullable در RIGHT JOIN) را در ON بگذارید تا همهٔ ردیف‌های جدول راست حفظ شوند؛ اگر شرط طرف چپ را در WHERE بنویسید، ردیف‌های بدون تطبیق که مقدار چپ آن‌ها NULL است حذف می‌شوند و اتصال عملاً INNER می‌شود.',
            'برای پیدا کردن ردیف‌های جدول راست که در جدول چپ تطبیق ندارند از RIGHT JOIN + WHERE left.key IS NULL استفاده کنید (Anti-Join)؛ معادل آن LEFT JOIN با جابه‌جایی جدول‌هاست که معمولاً خواناتر است.',
            'پشتیبانی: MySQL، PostgreSQL، SQL Server و Oracle از RIGHT JOIN پشتیبانی می‌کنند؛ SQLite از نسخهٔ 3.39.0 به بعد این پشتیبانی را دارد و در نسخه‌های قدیمی‌تر باید با جابه‌جایی به LEFT JOIN بازنویسی شود.',
            'از نظر کارایی، ایندکس روی ستون اتصال در جدول سمت چپ لازم است و اتصال‌های بیرونی ممکن است پلن را محدود کنند؛ اگر هر ردیف راست چند تطبیق چپ داشته باشد، ردیف‌های راست تکرار می‌شوند و برای شمارش/جمع از GROUP BY و COUNT(col چپ) استفاده کنید.'
        ],
        table: {
            headers: ['الگو', 'خروجی', 'نکته'],
            rows: [
                ['RIGHT JOIN + ON', 'همهٔ راست + تطبیق‌های چپ', 'شرط چپ را در ON بگذارید'],
                ['RIGHT JOIN + WHERE left.id IS NULL', 'راست‌های بدون تطبیق', 'Anti-Join'],
                ['معادل LEFT JOIN', 'FROM right LEFT JOIN left', 'خوانا‌تر و رایج‌تر'],
                ['FULL JOIN', 'همهٔ دو طرف', 'متفاوت با RIGHT JOIN']
            ]
        },
        code: {
            caption: 'همهٔ پرداخت‌ها همراه با سفارش‌های اختیاری',
            lang: 'sql',
            source: `SELECT p.id AS payment_id,
       p.amount AS paid_amount,
       o.id AS order_id,
       o.status AS order_status
FROM orders AS o
RIGHT JOIN payments AS p
    ON p.order_id = o.id
ORDER BY p.created_at DESC;`
        },
        extra: {
            caption: 'پرداخت‌های بدون سفارش و معادل LEFT JOIN',
            lang: 'sql',
            source: `-- پرداخت‌هایی که سفارش متناظر ندارند
SELECT p.id, p.order_id, p.amount
FROM orders AS o
RIGHT JOIN payments AS p
    ON p.order_id = o.id
WHERE o.id IS NULL;

-- همان نتیجه با جابه‌جایی جدول‌ها و LEFT JOIN (خوانا‌تر)
SELECT p.id, p.order_id, p.amount
FROM payments AS p
LEFT JOIN orders AS o
    ON o.id = p.order_id
WHERE o.id IS NULL;`
        },
        tip: 'در عمل LEFT JOIN را ترجیح دهید و اگر از RIGHT JOIN استفاده می‌کنید، جدول حفظ‌شده را همیشه سمت راست و شرط‌های فیلتر آن را در ON به خاطر بسپارید؛ پیش از اجرا خروجی را با داده‌های بدون تطبیق تست کنید.'
    },
    {
        id: 'sql-keyword-rownum',
        num: '134',
        title: 'ROWNUM',
        group: 'SQL Keyword Reference',
        summary: 'ROWNUM یک شبه‌ستون (Pseudocolumn) مخصوص Oracle است که شمارهٔ ترتیبی ردیف‌های خروجی را هنگام انتخاب مشخص می‌کند. از آن برای محدودکردن تعداد ردیف‌ها (مثل WHERE ROWNUM <= 10) یا شماره‌گذاری استفاده می‌شود، اما رفتار آن با ORDER BY و صفحه‌بندی نکات مهمی دارد.',
        points: [
            'ROWNUM هنگام تولید ردیف‌ها و قبل از ORDER BY مقدار می‌گیرد (در مرحلهٔ قبل از مرتب‌سازی نهایی): SELECT * FROM orders WHERE ROWNUM <= 10 ORDER BY amount DESC ابتدا ۱۰ ردیف دلخواه را برمی‌دارد و سپس آن‌ها را مرتب می‌کند، نه اینکه ۱۰ سفارش با بیشترین مبلغ را بدهد.',
            'برای گرفتن top-N صحیح در Oracle 12c+ از FETCH FIRST n ROWS ONLY استفاده کنید: SELECT ... FROM orders ORDER BY amount DESC FETCH FIRST 10 ROWS ONLY; در نسخه‌های قدیمی‌تر باید ORDER BY را در زیرپرس‌وجو انجام دهید و سپس ROWNUM را در پرس‌وجوی بیرونی اعمال کنید.',
            'شرط ROWNUM = 1 کار می‌کند (اولین ردیف)، اما ROWNUM > 1 یا ROWNUM = 2 در WHERE هرگز ردیفی برنمی‌گرداند چون ROWNUM فقط برای ردیف‌هایی که شرط را رد کنند شماره می‌گیرد؛ برای ردیف‌های بعدی از زیرپرس‌وجو یا ROW_NUMBER() استفاده کنید.',
            'ROWNUM مثل TOP و LIMIT یک قابلیت اختصاصی Oracle است و در MySQL/PostgreSQL/SQLite معادل LIMIT و در SQL Server معادل TOP دارد؛ استاندارد SQL و Oracle 12c+ گزینهٔ OFFSET ... FETCH NEXT را برای انتقال‌پذیری بهتر فراهم می‌کند.',
            'توابع پنجره‌ای مثل ROW_NUMBER() OVER (ORDER BY amount DESC) شماره‌گذاری قطعی و قابل‌پیش‌بینی می‌دهند و برای صفحه‌بندی/رتبه‌بندی بهتر از ROWNUM هستند؛ ROWNUM در هر پرس‌وجو و در JOINها باید با احتیاط استفاده شود و در SELECT با نام مستعار RN قابل ارجاع است.'
        ],
        table: {
            headers: ['هدف', 'Oracle قدیمی', 'Oracle 12c+ / سایر موتورها'],
            rows: [
                ['N ردیف اول', 'WHERE ROWNUM <= 10', 'FETCH FIRST 10 ROWS ONLY'],
                ['Top-N با ترتیب', 'SELECT * FROM (SELECT ... ORDER BY ...) WHERE ROWNUM <= 10', 'ORDER BY ... FETCH FIRST 10 ROWS ONLY'],
                ['صفحه‌بندی', 'ROWNUM BETWEEN ... با زیرپرس‌وجو', 'OFFSET m ROWS FETCH NEXT n ROWS ONLY'],
                ['ردیف دوم', 'ROWNUM = 2 کار نمی‌کند', 'ROW_NUMBER() یا OFFSET']
            ]
        },
        code: {
            caption: 'استفادهٔ درست از ROWNUM برای محدودکردن ردیف‌ها',
            lang: 'sql',
            source: `-- پنج ردیف اول بدون ترتیب مشخص (نتیجه ممکن است متفاوت باشد)
SELECT id, amount
FROM orders
WHERE ROWNUM <= 5;

-- top-N صحیح در Oracle 12c+
SELECT id, amount
FROM orders
ORDER BY amount DESC
FETCH FIRST 5 ROWS ONLY;`
        },
        extra: {
            caption: 'top-N درست در نسخه‌های قدیمی‌تر Oracle و شماره‌گذاری با ROW_NUMBER',
            lang: 'sql',
            source: `-- Oracle قدیمی: ابتدا مرتب‌سازی، سپس ROWNUM
SELECT id, amount
FROM (
    SELECT id, amount
    FROM orders
    ORDER BY amount DESC
)
WHERE ROWNUM <= 5;

-- شماره‌گذاری و صفحه‌بندی با تابع پنجره‌ای
SELECT id, amount, rn
FROM (
    SELECT id, amount,
           ROW_NUMBER() OVER (ORDER BY amount DESC) AS rn
    FROM orders
)
WHERE rn BETWEEN 11 AND 20;`
        },
        tip: 'ROWNUM را با ORDER BY در یک سطح به کار نبرید و برای top-N و صفحه‌بندی از FETCH FIRST یا ROW_NUMBER() استفاده کنید؛ اگر کد را بین پایگاه‌داده‌ها منتقل می‌کنید، ROWNUM را به معادل استاندارد یا LIMIT/TOP مخصوص موتور مقصد تبدیل کنید.'
    },
    {
        id: 'sql-keyword-select',
        num: '135',
        title: 'SELECT',
        group: 'SQL Keyword Reference',
        summary: 'SELECT دستور اصلی خواندن داده در SQL است که ستون‌ها و عبارت‌های موردنظر را از جدول‌ها یا منابع دیگر برمی‌گرداند. این دستور ساختار مشخصی دارد و با بندهای WHERE، GROUP BY، HAVING، ORDER BY و LIMIT/TOP کنترل می‌شود؛ در این درس به‌عنوان مدخل مرجع کلمهٔ کلیدی SELECT، اجزای آن را مرور می‌کنیم.',
        points: [
            'ساختار کلی: SELECT [DISTINCT] column_list FROM table [JOIN ...] [WHERE condition] [GROUP BY ...] [HAVING ...] [ORDER BY ...] [LIMIT/TOP ...]; فهرست SELECT می‌تواند شامل ستون‌ها، *، عبارت‌های محاسباتی، توابع تجمعی و CASE باشد.',
            'ترتیب منطقی اجرا با ترتیب نوشتن متفاوت است: FROM/JOIN → WHERE → GROUP BY → تجمیع/HAVING → SELECT/DISTINCT → ORDER BY → LIMIT/TOP/OFFSET. به همین دلیل نام مستعاری که در SELECT تعریف می‌شود در WHERE قابل استفاده نیست (در ORDER BY/HAVING بسته به موتور قابل استفاده است).',
            'SELECT * برای کاوش سریع مناسب است اما در کد تولیدی بهتر است ستون‌های لازم را صریح بنویسید تا با تغییر ساختار جدول، حجم داده و قرارداد خروجی غیرمنتظره تغییر نکند. نام ستون‌های خروجی را با AS مستعار کنید تا API/گزارش‌ها پایدار بمانند.',
            'SELECT بدون FROM در برخی موتورها (PostgreSQL، SQL Server) مجاز است (مثل SELECT 1, CURRENT_DATE) اما در Oracle باید از FROM DUAL استفاده کنید. SELECT INTO در SQL Server/PostgreSQL جدول جدید می‌سازد، INSERT INTO SELECT در جدول موجود درج می‌کند و SELECT ... INTO var در PL/SQL مقدار متغیر را پر می‌کند.',
            'SELECT فقط داده می‌خواند و تغییر نمی‌دهد؛ با این حال پرس‌وجوهای سنگین می‌توانند منابع زیادی مصرف کنند (Full Scan، Sort، Hash Join). برای کارایی از ایندکس‌ها، فیلتر زودهنگام، ستون‌های مشخص و EXPLAIN/Execution Plan استفاده کنید و برای دسترسی به داده‌های حساس مجوز SELECT محدود بدهید.'
        ],
        table: {
            headers: ['بخش / دستور', 'نقش', 'نکته'],
            rows: [
                ['SELECT list', 'ستون‌ها و عبارت‌های خروجی', 'از * در کد تولیدی پرهیز کنید'],
                ['SELECT DISTINCT', 'حذف ردیف‌های تکراری', 'روی کل فهرست ستون‌ها'],
                ['SELECT TOP/LIMIT', 'محدودکردن تعداد ردیف‌ها', 'معادل‌های موتور-dependent'],
                ['SELECT INTO', 'ساخت جدول جدید از نتیجه', 'SQL Server / PostgreSQL'],
                ['INSERT INTO ... SELECT', 'درج نتیجه در جدول موجود', 'همهٔ موتورها']
            ]
        },
        code: {
            caption: 'پرس‌وجوی خواندن با نام مستعار و مرتب‌سازی',
            lang: 'sql',
            source: `SELECT c.id AS customer_id,
       c.name AS customer_name,
       COUNT(o.id) AS paid_orders,
       COALESCE(SUM(o.amount), 0) AS total_paid
FROM customers AS c
LEFT JOIN orders AS o
    ON o.customer_id = c.id
   AND o.status = 'paid'
WHERE c.city = 'Tehran'
GROUP BY c.id, c.name
HAVING COUNT(o.id) >= 1
ORDER BY total_paid DESC
LIMIT 20;`
        },
        extra: {
            caption: 'SELECT بدون FROM و ساخت جدول با SELECT INTO',
            lang: 'sql',
            source: `-- PostgreSQL / SQL Server: انتخاب مقدار بدون جدول
SELECT 1 AS one, CURRENT_DATE AS today;

-- Oracle
-- SELECT 1 AS one, SYSDATE AS today FROM DUAL;

-- SQL Server: ساخت جدول جدید از نتیجه
SELECT id, name, city
INTO customers_tehran
FROM customers
WHERE city = 'Tehran';`
        },
        tip: 'ستون‌ها را صریح انتخاب کنید، ترتیب منطقی بندها را رعایت کنید و برای پرس‌وجوهای پرتکرار/سنگین پلن اجرا و ایندکس را بررسی کنید؛ دستور SELECT را با SELECT INTO/TEMP تفکیک کنید تا بدانید فقط می‌خوانید یا داده/ساختار جدید می‌سازید.'
    },
    {
        id: 'sql-keyword-select-distinct',
        num: '136',
        title: 'SELECT DISTINCT',
        group: 'SQL Keyword Reference',
        summary: 'SELECT DISTINCT شکل مخصوصی از دستور SELECT است که ردیف‌های تکراری خروجی را حذف می‌کند. کلمهٔ DISTINCT بلافاصله بعد از SELECT می‌آید و یکتایی را روی ترکیب کامل ستون‌های انتخاب‌شده اعمال می‌کند، نه فقط روی اولین ستون.',
        points: [
            'ساختار: SELECT DISTINCT city FROM customers; یا چندستونی: SELECT DISTINCT city, status FROM orders; اگر دو ردیف در همهٔ ستون‌های SELECT برابر باشند یکی از آن‌ها حذف می‌شود.',
            'NULL در SELECT DISTINCT مانند یک مقدار در نظر گرفته می‌شود؛ چند ردیف با مقدار NULL در ستون انتخابی به یک ردیف تبدیل می‌شوند. اگر می‌خواهید NULLها را جدا شمارش یا فیلتر کنید از WHERE col IS NOT NULL استفاده کنید.',
            'ترکیب با ORDER BY: در بیشتر موتورها (به‌ویژه PostgreSQL/SQL Server) ستون‌های ORDER BY باید در فهرست SELECT DISTINCT باشند؛ در PostgreSQL می‌توان با DISTINCT ON (col) اولین ردیف هر گروه را بر اساس ORDER BY انتخاب کرد.',
            'شمارش یکتا با توابع تجمعی: COUNT(DISTINCT customer_id) تعداد مقادیر یکتای غیرNULL را می‌شمارد؛ برای ترکیب چند ستون MySQL شکل COUNT(DISTINCT col1, col2)، PostgreSQL شکل COUNT(DISTINCT (col1, col2)) با پرانتز ردیف و SQL Server زیرپرس‌وجو یا CONCAT/EXISTS را می‌پذیرد.',
            'از نظر کارایی، SELECT DISTINCT نیاز به مرتب‌سازی یا هش دارد و روی نتیجه‌های بزرگ هزینه‌بر است؛ اگر داده از قبل یکتاست یا GROUP BY/EXISTS کافی است از آن استفاده نکنید. ایندکس روی ستون‌های انتخابی می‌تواند به پوشش سریع‌تر کمک کند.'
        ],
        table: {
            headers: ['عبارت', 'نتیجه', 'نکته'],
            rows: [
                ['SELECT DISTINCT city', 'شهرهای یکتا', 'NULL یک ردیف'],
                ['SELECT DISTINCT city, status', 'ترکیب‌های یکتا', 'کل ردیف مقایسه می‌شود'],
                ['COUNT(DISTINCT customer_id)', 'تعداد مشتریان یکتا', 'NULL شمرده نمی‌شود'],
                ['DISTINCT ON (customer_id) ... (PostgreSQL)', 'اولین ردیف هر گروه', 'نیازمند ORDER BY']
            ]
        },
        code: {
            caption: 'شهرهای یکتا و ترکیب یکتای شهر و وضعیت سفارش',
            lang: 'sql',
            source: `SELECT DISTINCT city
FROM customers
ORDER BY city;

SELECT DISTINCT c.city, o.status
FROM customers AS c
JOIN orders AS o ON o.customer_id = c.id
ORDER BY c.city, o.status;`
        },
        extra: {
            caption: 'شمارش یکتا و DISTINCT ON در PostgreSQL',
            lang: 'sql',
            source: `-- تعداد شهرهای یکتا و مشتریان یکتای خریدار
SELECT COUNT(DISTINCT city) AS unique_cities
FROM customers;

SELECT COUNT(DISTINCT customer_id) AS buyers
FROM orders
WHERE status = 'paid';

-- PostgreSQL: جدیدترین سفارش هر مشتری
SELECT DISTINCT ON (customer_id)
       customer_id, id, order_date, amount
FROM orders
ORDER BY customer_id, order_date DESC;`
        },
        tip: 'DISTINCT را راه‌حل پیش‌فرض برای حذف تکرار ندانید: ابتدا بپرسید چرا ردیف تکراری تولید می‌شود (مثلاً JOIN چندبه‌چند) و ریشه را اصلاح کنید؛ برای شمارش/گزارش‌های دقیق از COUNT(DISTINCT) و GROUP BY استفاده کنید.'
    },
    {
        id: 'sql-keyword-select-into',
        num: '137',
        title: 'SELECT INTO',
        group: 'SQL Keyword Reference',
        summary: 'SELECT INTO در SQL Server و PostgreSQL برای ساخت جدول جدید بر اساس نتیجهٔ یک پرس‌وجوی SELECT استفاده می‌شود: ستون‌ها و داده‌ها از نتیجه ساخته می‌شوند و جدول مقصد نباید از قبل وجود داشته باشد. این دستور با INSERT INTO SELECT که در جدول موجود درج می‌کند متفاوت است.',
        points: [
            'در SQL Server: SELECT column_list INTO new_table FROM source WHERE ...; ستون‌ها از روی فهرست SELECT و نام/نوع آن‌ها ساخته می‌شوند؛ برای جدول موقت از INTO #temp_table استفاده کنید. وجود جدول از قبل باعث خطا می‌شود و محدودیت‌ها، ایندکس‌ها و تریگرهای جدول مبدأ منتقل نمی‌شوند.',
            'در PostgreSQL: SELECT ... INTO new_table FROM ...; جدول جدید می‌سازد اما این شکل در مستندات به‌عنوان سبک قدیمی معرفی شده و CREATE TABLE AS SELECT (CTAS) ترجیح داده می‌شود؛ با CREATE TEMP TABLE ... AS SELECT هم می‌توان جدول موقت ساخت.',
            'در MySQL دستور SELECT ... INTO table پشتیبانی نمی‌شود؛ معادل آن CREATE TABLE new_table AS SELECT ... است. SELECT ... INTO OUTFILE در MySQL برای خروجی فایل و SELECT ... INTO @var برای متغیر است و با ساخت جدول فرق دارد.',
            'در Oracle دستور SELECT ... INTO در PL/SQL برای پرکردن متغیرهای تعریف‌شده به کار می‌رود؛ برای ساخت جدول از نتیجه از CREATE TABLE ... AS SELECT استفاده کنید. بنابراین SELECT INTO بین موتورها یکسان نیست.',
            'نکات ایمنی و کارایی: SELECT INTO ممکن است فقط بخشی از ویژگی‌ها (مثل collation و nullability) را منتقل کند و ایندکس/کلید اصلی نمی‌سازد، پس بعداً محدودیت‌ها و ایندکس‌های لازم را اضافه کنید؛ جدول‌های بزرگ را دسته‌بندی کنید و به مجوز CREATE TABLE و فضای موردنیاز دقت داشته باشید.'
        ],
        table: {
            headers: ['پایگاه‌داده', 'دستور معادل', 'نکته'],
            rows: [
                ['SQL Server', 'SELECT ... INTO new_table FROM ...', 'پشتیبانی از #temp'],
                ['PostgreSQL', 'SELECT ... INTO / CREATE TABLE AS', 'CTAS ترجیح داده می‌شود'],
                ['MySQL', 'CREATE TABLE new_table AS SELECT ...', 'SELECT INTO table ندارد'],
                ['Oracle', 'CREATE TABLE ... AS SELECT ...', 'SELECT INTO در PL/SQL برای متغیر'],
                ['SQLite', 'CREATE TABLE ... AS SELECT ...', 'SELECT INTO ندارد']
            ]
        },
        code: {
            caption: 'ساخت جدول خلاصه با SELECT INTO در SQL Server',
            lang: 'sql',
            source: `SELECT c.id AS customer_id,
       c.name AS customer_name,
       COUNT(o.id) AS paid_orders,
       COALESCE(SUM(o.amount), 0) AS total_paid
INTO customer_summary
FROM customers AS c
LEFT JOIN orders AS o
    ON o.customer_id = c.id
   AND o.status = 'paid'
GROUP BY c.id, c.name;`
        },
        extra: {
            caption: 'معادل PostgreSQL و MySQL و جدول موقت',
            lang: 'sql',
            source: `-- PostgreSQL: روش ترجیحی CTAS
CREATE TABLE customer_summary AS
SELECT c.id AS customer_id,
       c.name AS customer_name,
       COUNT(o.id) AS paid_orders
FROM customers AS c
LEFT JOIN orders AS o ON o.customer_id = c.id
GROUP BY c.id, c.name;

-- MySQL
CREATE TABLE customer_summary AS
SELECT city, COUNT(*) AS customer_count
FROM customers
GROUP BY city;

-- PostgreSQL: جدول موقت
CREATE TEMP TABLE temp_customer_ids AS
SELECT id FROM customers WHERE city = 'Tehran';`
        },
        tip: 'اگر ساختار جدول مهم است (کلید اصلی، محدودیت‌ها، ایندکس‌ها) CREATE TABLE صریح و سپس INSERT INTO SELECT را ترجیح دهید؛ SELECT INTO/CTAS برای جدول موقت و خلاصه‌های سریع مناسب است، اما وابستگی‌های موردنیاز را فراموش نکنید.'
    },
    {
        id: 'sql-keyword-select-top',
        num: '138',
        title: 'SELECT TOP',
        group: 'SQL Keyword Reference',
        summary: 'SELECT TOP در SQL Server و Microsoft Access تعداد یا درصدی از ردیف‌های خروجی را محدود می‌کند. این بند جای LIMIT در MySQL/PostgreSQL/SQLite را می‌گیرد و در SQL Server می‌تواند همراه ORDER BY برای گرفتن N ردیف اول/آخر یا همراه WITH TIES برای حفظ ردیف‌های برابر استفاده شود.',
        points: [
            'ساختار: SELECT TOP (10) ... FROM orders ORDER BY amount DESC; پرانتز در SQL Server برای TOP توصیه می‌شود و وقتی از عبارت/پارامتر استفاده می‌کنید ضروری است. TOP 10 PERCENT درصدی از ردیف‌ها (با گردکردن به بالا) برمی‌گرداند.',
            'ORDER BY برای TOP معنادار و قطعی حیاتی است: TOP 10 بدون ORDER BY هر ۱۰ ردیف دلخواه را برمی‌گرداند. اگر برای ردیف دهم چند ردیف مساوی وجود دارد، TOP (10) WITH TIES همهٔ آن‌ها را برمی‌گرداند و ممکن است تعداد خروجی بیشتر از ۱۰ شود (نیازمند ORDER BY).',
            'در SQL Server 2005+ می‌توان TOP را پارامتری کرد: TOP (@n) که برای صفحه‌بندی و API امن است؛ TOP در INSERT/UPDATE/DELETE هم پشتیبانی می‌شود (مثلاً UPDATE TOP (100) ...). در SQL Server 2012+ صفحه‌بندی استاندارد با ORDER BY ... OFFSET m ROWS FETCH NEXT n ROWS ONLY انجام می‌شود.',
            'معادل‌ها در سایر موتورها: MySQL/PostgreSQL/SQLite از LIMIT n استفاده می‌کنند، Oracle 12c+ از FETCH FIRST n ROWS ONLY و PostgreSQL/Oracle از گزینهٔ استاندارد FETCH FIRST هم پشتیبانی می‌کنند؛ TOP مخصوص SQL Server/Access است و در MySQL/PostgreSQL وجود ندارد.',
            'از نظر کارایی، TOP می‌تواند به پایگاه‌داده اجازه دهد پس از یافتن N ردیف متوقف شود، به‌ویژه اگر ایندکس با ORDER BY همخوانی داشته باشد؛ اما بدون ORDER BY یا با مرتب‌سازی روی ستون بدون ایندکس ممکن است کل نتیجه مرتب و سپس بریده شود.'
        ],
        table: {
            headers: ['عبارت', 'کاربرد', 'نکته'],
            rows: [
                ['TOP (10)', '۱۰ ردیف اول', 'همراه ORDER BY'],
                ['TOP (10) PERCENT', '۱۰ درصد ردیف‌ها', 'گرد به بالا'],
                ['TOP (10) WITH TIES', '۱۰ ردیف + ردیف‌های مساوی', 'نیازمند ORDER BY'],
                ['TOP (@n)', 'مقدار پارامتری', 'SQL Server 2005+'],
                ['OFFSET ... FETCH NEXT', 'صفحه‌بندی', 'SQL Server 2012+']
            ]
        },
        code: {
            caption: 'گرفتن ده سفارش با بیشترین مبلغ در SQL Server',
            lang: 'sql',
            source: `SELECT TOP (10)
       id, customer_id, amount, order_date
FROM dbo.orders
WHERE status = 'paid'
ORDER BY amount DESC, id ASC;`
        },
        extra: {
            caption: 'TOP پارامتری، WITH TIES و صفحه‌بندی',
            lang: 'sql',
            source: `DECLARE @n INT = 10;

SELECT TOP (@n) WITH TIES
       id, amount
FROM dbo.orders
ORDER BY amount DESC;

-- صفحه‌بندی استاندارد SQL Server 2012+
SELECT id, amount, order_date
FROM dbo.orders
ORDER BY order_date DESC, id DESC
OFFSET 20 ROWS FETCH NEXT 10 ROWS ONLY;`
        },
        tip: 'TOP را همیشه با ORDER BY و در صورت ممکن با پرانتز و پارامتر بنویسید؛ برای صفحه‌بندی به جای TOP های بزرگ و پیچیده از OFFSET/FETCH استفاده کنید و اگر کد را بین موتورها منتقل می‌کنید، TOP را به LIMIT یا FETCH FIRST تبدیل کنید.'
    },
    {
        id: 'sql-keyword-set',
        num: '139',
        title: 'SET',
        group: 'SQL Keyword Reference',
        summary: 'SET کلمه کلیدی‌ای است که در UPDATE برای تعیین ستون‌ها و مقدارهای جدید به کار می‌رود: UPDATE table SET column1 = value1, column2 = value2 WHERE condition; کلمه SET در زمینه‌های دیگری مثل SET متغیر/تنظیمات جلسه در موتورها هم دیده می‌شود.',
        points: [
            'در UPDATE می‌توان چند ستون را با کاما هم‌زمان تغییر داد: SET status = \'paid\', amount = amount * 1.05, updated_at = CURRENT_TIMESTAMP؛ مقدار می‌تواند ثابت، عبارت، CASE، زیرپرس‌وجو یا DEFAULT باشد (SET column = DEFAULT مقدار پیش‌فرض را قرار می‌دهد).',
            'همیشه WHERE را فراموش نکنید: UPDATE بدون WHERE همهٔ ردیف‌های جدول را تغییر می‌دهد. پیش از اجرا همان شرط را با SELECT بررسی کنید و برای تغییرهای حساس از تراکنش و پشتیبان استفاده کنید؛ MySQL حالت Safe Updates و SQL Server می‌تواند با @@ROWCOUNT/TRIGGER محافظت کند.',
            'ترتیب ارزیابی مقدارها: در SQL استاندارد، PostgreSQL و SQL Server سمت راست عبارات معمولاً بر اساس مقدارهای قدیمی ردیف ارزیابی می‌شود، اما در MySQL تک‌جدولی مقداردهی‌ها معمولاً از چپ به راست ارزیابی می‌شوند؛ برای جابه‌جایی دو ستون یا وابستگی بین ستون‌ها از متغیر موقت یا دو UPDATE جداگانه استفاده کنید.',
            'UPDATE با جدول دیگر: PostgreSQL از UPDATE ... FROM، SQL Server از UPDATE alias ... FROM ... JOIN و MySQL از UPDATE table JOIN ... SET ... پشتیبانی می‌کنند؛ در همهٔ آن‌ها شرط اتصال و WHERE را دقیق بنویسید تا ردیف‌های ناخواسته تغییر نکنند. SQL Server از UPDATE TOP (n) و MySQL از UPDATE ... LIMIT برای محدودکردن تعداد استفاده می‌کنند.',
            'SET در خارج از UPDATE: MySQL در SET @var = expr برای متغیر جلسه و دستور SET برای تنظیمات جلسه، SQL Server در SET @var = value و SET NOCOUNT ON، PostgreSQL در SET search_path/تنظیمات پارامترها. این کاربردها با UPDATE SET فرق دارند و باید مستند و محدود باشند.'
        ],
        table: {
            headers: ['کاربرد', 'نمونه', 'نکته'],
            rows: [
                ['UPDATE ساده', 'UPDATE orders SET status = \'paid\' WHERE id = 10;', 'همیشه WHERE'],
                ['چند ستون', 'SET amount = amount * 1.1, updated_at = CURRENT_TIMESTAMP', 'وابستگی مقدارها را بسنجید'],
                ['DEFAULT', 'SET discount = DEFAULT', 'مقدار پیش‌فرض ستون'],
                ['UPDATE با JOIN', 'UPDATE o SET ... FROM orders o JOIN ...', 'سینتکس موتور-dependent'],
                ['SET جلسه', 'SET NOCOUNT ON; / SET @x = 1;', 'با UPDATE SET اشتباه نشود']
            ]
        },
        code: {
            caption: 'به‌روزرسانی امن چند ستون با تراکنش',
            lang: 'sql',
            source: `BEGIN;

UPDATE orders
SET status = 'paid',
    amount = amount * 1.05,
    updated_at = CURRENT_TIMESTAMP
WHERE status = 'pending'
  AND order_date < '2026-01-01';

-- تعداد ردیف‌های تغییرکرده را بررسی کنید
-- PostgreSQL: GET DIAGNOSTICS یا RETURNING id
-- MySQL: SELECT ROW_COUNT();
-- SQL Server: SELECT @@ROWCOUNT;

COMMIT;`
        },
        extra: {
            caption: 'UPDATE با JOIN در SQL Server و PostgreSQL',
            lang: 'sql',
            source: `-- SQL Server: به‌روزرسانی بر اساس جدول مشتری
UPDATE o
SET o.discount = 10
FROM dbo.orders AS o
JOIN dbo.customers AS c ON c.id = o.customer_id
WHERE c.city = 'Tehran';

-- PostgreSQL: UPDATE ... FROM
UPDATE orders AS o
SET status = 'vip'
FROM customers AS c
WHERE c.id = o.customer_id
  AND c.city = 'Tehran'
  AND o.amount > 10000000;`
        },
        tip: 'برای UPDATE همیشه ابتدا SELECT با همان WHERE بزنید و تغییر را در تراکنش انجام دهید؛ در به‌روزرسانی چندستونی به وابستگی مقدارها و ترتیب ارزیابی در موتور هدف دقت کنید و از UPDATE بدون WHERE یا با شرط مبهم بپرهیزید.'
    },
    {
        id: 'sql-keyword-table',
        num: '140',
        title: 'TABLE',
        group: 'SQL Keyword Reference',
        summary: 'TABLE (جدول) واحد اصلی ذخیره‌سازی داده در پایگاه‌داده رابطه‌ای است که داده‌ها را در ردیف‌ها (سطرها) و ستون‌ها (فیلدها) سازمان می‌دهد. هر جدول با نام و اسکیما مشخص می‌شود و ساختار، نوع داده‌ها و محدودیت‌های آن در CREATE TABLE تعریف می‌شود.',
        points: [
            'جدول پایه (Base Table) داده‌ها را فیزیکی ذخیره می‌کند؛ در مقابل VIEW یک جدول مجازی است که تعریف پرس‌وجوی ذخیره‌شده دارد. جدول موقت (Temporary Table) فقط در جلسه/اتصال فعلی یا تا پایان تراکنش وجود دارد و جدول سیستمی داده‌های کاتالوگ موتور را نگه می‌دارد.',
            'کلمهٔ TABLE در دستورهای DDL دیده می‌شود: CREATE TABLE برای ساخت، ALTER TABLE برای تغییر ستون/محدودیت، DROP TABLE برای حذف کامل و TRUNCATE TABLE برای خالی‌کردن سریع. هر کدام مجوز و اثر متفاوتی دارند.',
            'ساختار جدول شامل نام ستون، نوع داده، DEFAULT، NOT NULL و محدودیت‌هایی مثل PRIMARY KEY، UNIQUE، FOREIGN KEY و CHECK است؛ طراحی درست (کلید اصلی، نوع مناسب، نرمال‌سازی و ایندکس‌های لازم) کیفیت و کارایی را از ابتدا تعیین می‌کند.',
            'موتورهای مختلف جدول‌ها را متفاوت ذخیره می‌کنند: InnoDB در MySQL با ایندکس خوشه‌ای روی کلید اصلی، Heap یا Clustered در SQL Server، جدول‌های Heap/TOAST در PostgreSQL، جدول‌های سازمان‌یافته با ایندکس در Oracle و فایل‌های ساده در SQLite؛ گزینه‌های Partitioning برای جدول‌های بزرگ هم وجود دارد.',
            'برای بررسی ساختار جدول از کاتالوگ‌ها استفاده کنید: information_schema.columns/Information_schema.tables، PRAGMA table_info در SQLite، sp_help یا sys.columns در SQL Server و \\d در psql؛ نام TABLE کلمهٔ رزروشده است، پس برای جدول‌ها/ستون‌ها از نام‌هایی مثل orders یا order_items استفاده کنید نه table.'
        ],
        table: {
            headers: ['مفهوم', 'توضیح', 'نکته'],
            rows: [
                ['جدول پایه', 'ذخیرهٔ فیزیکی ردیف‌ها و ستون‌ها', 'موضوع CREATE/ALTER/DROP'],
                ['جدول موقت', 'عمر محدود به جلسه/تراکنش', 'TEMPORARY TABLE یا #temp'],
                ['جدول سیستمی', 'کاتالوگ و تنظیمات موتور', 'فقط خواندن معمولاً'],
                ['جدول پارتیشن‌شده', 'تقسیم داده بر اساس بازه/لیست/هش', 'برای حجم و نگهداری داده'],
                ['VIEW', 'جدول مجازی از SELECT', 'دادهٔ جدا ذخیره نمی‌کند']
            ]
        },
        code: {
            caption: 'ساخت جدول، تغییر و بررسی ساختار آن',
            lang: 'sql',
            source: `CREATE TABLE products (
    id INT PRIMARY KEY,
    code VARCHAR(20) NOT NULL UNIQUE,
    name VARCHAR(100) NOT NULL,
    price DECIMAL(12, 2) NOT NULL CHECK (price >= 0),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- افزودن ستون
ALTER TABLE products ADD COLUMN stock INT NOT NULL DEFAULT 0;

-- بررسی ساختار در PostgreSQL
SELECT column_name, data_type, is_nullable
FROM information_schema.columns
WHERE table_schema = 'public'
  AND table_name = 'products'
ORDER BY ordinal_position;`
        },
        extra: {
            caption: 'بررسی جدول‌ها در SQL Server و MySQL',
            lang: 'sql',
            source: `-- SQL Server: فهرست جدول‌های کاربر در اسکیما dbo
SELECT name, create_date
FROM sys.tables
WHERE schema_id = SCHEMA_ID('dbo')
ORDER BY name;

-- SQL Server: ساختار ستون‌ها
SELECT name, type_name(system_type_id) AS data_type, is_nullable
FROM sys.columns
WHERE object_id = OBJECT_ID('dbo.products');

-- MySQL: فهرست جدول‌ها
SHOW TABLES;

-- MySQL: ساختار جدول
DESCRIBE products;`
        },
        tip: 'برای هر جدول یک کلید اصلی، انواع دادهٔ متناسب و نام‌گذاری یکنواخت مشخص کنید و ساختار آن را در اسکریپت‌های نسخه‌بندی‌شده نگه دارید؛ قبل از تغییر جدول‌های بزرگ، حجم، ایندکس‌ها، وابستگی‌ها و نیاز به پارتیشن‌بندی را بررسی کنید.'
    },
    {
        id: 'sql-keyword-top',
        num: '141',
        title: 'TOP',
        group: 'SQL Keyword Reference',
        summary: 'TOP یک کلمه کلیدی و بند محدودکننده در SQL Server و Access است که تعداد یا درصدی از ردیف‌های نتیجه را برمی‌گرداند. این بند بعد از SELECT و قبل از فهرست ستون‌ها می‌آید و در SQL Server می‌توان از آن در زیرپرس‌وجوها و دستورهای UPDATE/INSERT/DELETE نیز استفاده کرد.',
        points: [
            'شکل‌های SQL Server: TOP (10)، TOP (@n)، TOP (10) PERCENT و TOP (10) WITH TIES. پرانتز در SQL Server برای مقدار متغیر/عبارت الزامی است و برای عدد ثابت نیز توصیه می‌شود؛ در Access معمولاً TOP 10 بدون پرانتز نوشته می‌شود.',
            'TOP بدون ORDER BY ترتیب و انتخاب ردیف‌ها را تضمین نمی‌کند؛ ORDER BY باید تعیین کند کدام ردیف‌ها «اول» هستند. WITH TIES فقط با ORDER BY معنا دارد و ردیف‌های مساوی با آخرین ردیف انتخاب‌شده را هم برمی‌گرداند، بنابراین ممکن است بیش از n ردیف بدهد.',
            'TOP با مقدار پارامتری در SQL Server از نسخهٔ 2005 پشتیبانی می‌شود: SELECT TOP (@limit) ... و می‌توان آن را با sp_executesql امن فرستاد. TOP PERCENT درصد ردیف‌ها را برمی‌گرداند و در SQL Server تعداد را به بالا گرد می‌کند (مثلاً 10 درصد از 101 ردیف = 11 ردیف).',
            'در دستورهای تغییر داده: SQL Server از UPDATE TOP (100) ...، DELETE TOP (1000) ... و INSERT TOP (10) INTO ... پشتیبانی می‌کند؛ در این‌ها هم ORDER BY ندارید وگرنه باید در زیرپرس‌وجو/CTE مشخص شود؛ برای صفحه‌بندی از ORDER BY ... OFFSET m ROWS FETCH NEXT n ROWS ONLY استفاده کنید.',
            'TOP مخصوص SQL Server/Access است و استاندارد SQL نیست؛ معادل‌های آن LIMIT n در MySQL/PostgreSQL/SQLite و FETCH FIRST n ROWS ONLY در Oracle 12c+/استاندارد است. برای کارایی، TOP را با ایندکسی هماهنگ کنید که ORDER BY را پوشش می‌دهد تا موتور بتواند زودتر متوقف شود.'
        ],
        table: {
            headers: ['شکل / موتور', 'نمونه', 'نکته'],
            rows: [
                ['SQL Server', 'SELECT TOP (10) ... ORDER BY ...', 'پرانتز توصیه می‌شود'],
                ['SQL Server پارامتری', 'SELECT TOP (@n) ...', 'امن با پارامتر'],
                ['SQL Server ties', 'TOP (10) WITH TIES', 'ممکن است >۱۰ ردیف'],
                ['SQL Server update/delete', 'UPDATE TOP (100) ...', 'بدون ORDER BY مستقیم'],
                ['Access', 'SELECT TOP 10 ...', 'بدون پرانتز رایج است']
            ]
        },
        code: {
            caption: 'TOP با پارامتر و WITH TIES در SQL Server',
            lang: 'sql',
            source: `DECLARE @limit INT = 5;

SELECT TOP (@limit) WITH TIES
       id, customer_id, amount
FROM dbo.orders
WHERE status = 'paid'
ORDER BY amount DESC;

-- درصدی: ۱۰ درصد سفارش‌ها
SELECT TOP (10) PERCENT id, amount
FROM dbo.orders
ORDER BY amount DESC;`
        },
        extra: {
            caption: 'TOP در UPDATE/DELETE و صفحه‌بندی استاندارد',
            lang: 'sql',
            source: `-- به‌روزرسانی حداکثر ۱۰۰ سفارش قدیمی
UPDATE TOP (100) dbo.orders
SET status = 'archived'
WHERE order_date < '2025-01-01';

-- حذف حداکثر ۱۰۰۰ ردیف
DELETE TOP (1000) FROM dbo.orders
WHERE status = 'cancelled';

-- صفحه‌بندی بهتر از TOP با OFFSET/FETCH
SELECT id, order_date, amount
FROM dbo.orders
ORDER BY order_date DESC, id DESC
OFFSET 20 ROWS FETCH NEXT 10 ROWS ONLY;`
        },
        tip: 'TOP را همیشه با ORDER BY مشخص و در صورت امکان پارامتری بنویسید؛ برای صفحه‌بندی از OFFSET/FETCH استفاده کنید و در صورت انتقال پرس‌وجو به MySQL/PostgreSQL، TOP را به LIMIT (و WITH TIES را به منطق معادل با RANK) تبدیل کنید.'
    },
    {
        id: 'sql-keyword-truncate-table',
        num: '142',
        title: 'TRUNCATE TABLE',
        group: 'SQL Keyword Reference',
        summary: 'TRUNCATE TABLE دستوری برای حذف سریع همهٔ ردیف‌های یک جدول است که ساختار جدول، ستون‌ها، ایندکس‌ها و محدودیت‌ها را حفظ می‌کند. برخلاف DELETE، شرط WHERE نمی‌پذیرد و معمولاً با لاگ‌برداری کمتری نسبت به حذف ردیف‌به‌ردیف انجام می‌شود.',
        points: [
            'ساختار: TRUNCATE TABLE table_name; در PostgreSQL می‌توان TRUNCATE TABLE t RESTART IDENTITY CASCADE نوشت (ریست شمارنده و حذف آبشاری آبجکت‌های وابسته). در MySQL و SQL Server دستور TRUNCATE TABLE ساده است.',
            'برخلاف DELETE، TRUNCATE TABLE نمی‌تواند ردیف‌های انتخابی را حذف کند و تریگرهای DELETE را اجرا نمی‌کند (در MySQL/PostgreSQL/SQL Server). همچنین معمولاً محدودیت FOREIGN KEY دارد: اگر جدول دیگری با FOREIGN KEY به آن ارجاع دهد، MySQL و SQL Server از TRUNCATE جلوگیری می‌کنند؛ PostgreSQL فقط با CASCADE اجازه می‌دهد.',
            'رفتار تراکنشی: در PostgreSQL و SQL Server می‌توان TRUNCATE را داخل تراکنش برگرداند (Rollback)، اما در MySQL/Oracle معمولاً DDL است و به‌صورت خودکار تثبیت می‌شود؛ در برخی موتورها (مثل MySQL) TRUNCATE باعث implicit commit می‌شود.',
            'شمارنده‌های خودافزا: در SQL Server TRUNCATE مقدار IDENTITY را به seed اولیه برمی‌گرداند؛ در MySQL مقدار AUTO_INCREMENT را ریست می‌کند؛ در PostgreSQL بدون RESTART IDENTITY شمارنده را تغییر نمی‌دهد. این تفاوت می‌تواند روی شناسه‌های بعدی اثر بگذارد.',
            'مجوزها: در SQL Server به مجوز ALTER روی جدول نیاز دارد (نه فقط DELETE)، در MySQL به مجوز DROP، در PostgreSQL به TRUNCATE یا مالکیت؛ TRUNCATE روی جدول دارای قفل طولانی می‌تواند مانع پرس‌وجوهای هم‌زمان شود. برای خالی‌کردن جدول موقت/استیجینگ رایج است، اما برای حذف ساختار از DROP TABLE استفاده کنید.'
        ],
        table: {
            headers: ['دستور', 'حذف چه چیزی', 'شرط WHERE', 'سرعت/لاگ', 'بازگشت'],
            rows: [
                ['DELETE FROM t', 'ردیف‌های انتخابی', 'دارد', 'لاگ زیاد', 'در تراکنش بله'],
                ['TRUNCATE TABLE t', 'همهٔ ردیف‌ها، ساختار می‌ماند', 'ندارد', 'سریع‌تر و کم‌لاگ‌تر', 'بسته به موتور'],
                ['DROP TABLE t', 'جدول و همهٔ داده‌ها', 'ندارد', 'متادیتا/فایل', 'خیر (مگر در تراکنش)']
            ]
        },
        code: {
            caption: 'خالی‌کردن جدول موقت و استیجینگ',
            lang: 'sql',
            source: `-- خالی‌کردن جدول مرحله‌بندی پیش از بارگذاری جدید
TRUNCATE TABLE staging_orders;

-- PostgreSQL: حذف همهٔ ردیف‌ها و ریست شمارنده
TRUNCATE TABLE staging_orders RESTART IDENTITY;

-- بررسی اینکه ساختار جدول سالم است
SELECT COUNT(*) FROM staging_orders;`
        },
        extra: {
            caption: 'مقایسهٔ رفتار تراکنشی و محدودیت FOREIGN KEY',
            lang: 'sql',
            source: `-- PostgreSQL: TRUNCATE داخل تراکنش و بازگشت
BEGIN;
TRUNCATE TABLE staging_orders;
-- در صورت اشتباه: ROLLBACK;
COMMIT;

-- PostgreSQL: اگر جدول وابستگی FOREIGN KEY دارد
-- TRUNCATE TABLE customers RESTART IDENTITY CASCADE; -- آبشاری و خطرناک

-- MySQL: اگر جدول فرزند دارد، ابتدا بررسی کنید
-- SET FOREIGN_KEY_CHECKS = 0;
-- TRUNCATE TABLE orders;
-- SET FOREIGN_KEY_CHECKS = 1;`
        },
        tip: 'TRUNCATE را وقتی به کار ببرید که مطمئنید همهٔ ردیف‌ها باید حذف شوند و وابستگی FK/تریگرها مشکلی ایجاد نمی‌کند؛ در محیط عملیاتی ابتدا در تراکنش/محیط تست بررسی کنید و در صورت نیاز به شرط یا حذف انتخابی از DELETE استفاده کنید.'
    },
    {
        id: 'sql-keyword-union',
        num: '143',
        title: 'UNION',
        group: 'SQL Keyword Reference',
        summary: 'UNION عملگر ترکیب مجموعه‌ای است که نتیجهٔ دو یا چند پرس‌وجوی SELECT را به‌صورت عمودی زیر هم قرار می‌دهد و ردیف‌های کاملاً تکراری را حذف می‌کند. برخلاف JOIN که جدول‌ها را افقی کنار هم می‌آورد، UNION نتیجه‌ها را روی هم می‌گذارد.',
        points: [
            'ساختار: SELECT col1, col2 FROM query1 UNION SELECT col1, col2 FROM query2; تعداد ستون‌ها در همهٔ SELECTها باید یکسان و نوع‌ها سازگار (یا قابل تبدیل) باشند؛ نام ستون‌های خروجی از اولین SELECT گرفته می‌شود.',
            'UNION به‌طور پیش‌فرض ردیف‌های کاملاً تکراری را حذف می‌کند (مانند DISTINCT روی نتیجهٔ نهایی). اگر می‌خواهید تکراری‌ها حفظ شوند از UNION ALL استفاده کنید که معمولاً سریع‌تر است.',
            'ORDER BY و LIMIT/TOP در پایان کل عبارت UNION اعمال می‌شوند و برای نتیجهٔ نهایی هستند: ... UNION ... ORDER BY col; برای مرتب‌سازی هر بخش باید آن بخش را در پرانتز/زیرپرس‌وجو قرار دهید (سینتکس وابسته به موتور است).',
            'UNION با NULLها مانند DISTINCT رفتار می‌کند: دو ردیف که همهٔ ستون‌هایشان یکی است ولی مقدار NULL دارند تکراری محسوب می‌شوند و یکی حذف می‌شود. برای ترکیب داده‌های مشابه از منابع مختلف (مثل مشتریان و تأمین‌کنندگان) و بدون نیاز به تطبیق کلید، مناسب است.',
            'کارایی: حذف تکراری‌ها نیازمند مرتب‌سازی/هش است؛ اگر مطمئنید نتایج تکراری ندارند یا تکرار مجاز است، از UNION ALL استفاده کنید. هر شاخه را با WHERE فیلتر کنید و فقط ستون‌های لازم را انتخاب کنید؛ در UNIONهای پیچیده، ترتیب/پرانتزها و سازگاری نوع‌ها را بررسی کنید.'
        ],
        table: {
            headers: ['عملگر', 'تکراری‌ها', 'نوع ترکیب', 'کارایی'],
            rows: [
                ['UNION', 'حذف می‌شوند', 'عمودی (نتایج زیر هم)', 'نیازمند حذف تکراری'],
                ['UNION ALL', 'حفظ می‌شوند', 'عمودی', 'سریع‌تر'],
                ['JOIN', 'بسته به نوع', 'افقی (ستون‌ها کنار هم)', 'وابسته به ایندکس'],
                ['INTERSECT / EXCEPT', 'اشتراک / تفاضل مجموعه‌ها', 'عمودی', 'در SQL Server/PG/Oracle/MySQL 8.0.31+']
            ]
        },
        code: {
            caption: 'ترکیب شهر مشتریان و تأمین‌کنندگان بدون تکرار',
            lang: 'sql',
            source: `SELECT city FROM customers
UNION
SELECT city FROM suppliers
ORDER BY city;`
        },
        extra: {
            caption: 'UNION با شرط و نوع سازگار و UNION ALL',
            lang: 'sql',
            source: `SELECT 'customer' AS source_type, id, name
FROM customers
WHERE city = 'Tehran'

UNION

SELECT 'supplier' AS source_type, id, name
FROM suppliers
WHERE city = 'Tehran'
ORDER BY source_type, id;

-- حفظ تکراری‌ها و اجرای سریع‌تر
SELECT city FROM customers
UNION ALL
SELECT city FROM suppliers;`
        },
        tip: 'ستون‌های هر دو SELECT را هم‌تعداد و هم‌نوع نگه دارید و فقط در صورت نیاز واقعی به حذف تکراری از UNION (نه UNION ALL) استفاده کنید؛ ORDER BY را فقط در انتهای کل ترکیب بنویسید و برای بخش‌های داخلی از زیرپرس‌وجو استفاده کنید.'
    },
    {
        id: 'sql-keyword-union-all',
        num: '144',
        title: 'UNION ALL',
        group: 'SQL Keyword Reference',
        summary: 'UNION ALL نسخه‌ای از عملگر UNION است که همهٔ ردیف‌های نتیجهٔ چند SELECT را بدون حذف تکراری‌ها ترکیب می‌کند. چون مرحلهٔ تشخیص و حذف تکراری را انجام نمی‌دهد، معمولاً سریع‌تر از UNION است و برای داده‌هایی که تکراری نیستند یا تکرار در آن‌ها معنا دارد مناسب است.',
        points: [
            'ساختار: SELECT col1 FROM a WHERE ... UNION ALL SELECT col1 FROM b WHERE ...; تعداد و ترتیب ستون‌ها و نوع سازگار در همهٔ شاخه‌ها الزامی است و نام ستون‌ها از اولین SELECT گرفته می‌شود.',
            'ORDER BY و LIMIT/TOP/OFFSET در انتهای کل عبارت می‌آیند و روی نتیجهٔ نهایی اعمال می‌شوند: ... UNION ALL ... ORDER BY col LIMIT 10; برای محدودکردن هر شاخه باید هر SELECT را در پرانتز/زیرپرس‌وجو قرار دهید.',
            'اگر بعداً نیاز به حذف تکراری‌ها داشتید، می‌توانید نتیجهٔ UNION ALL را در یک زیرپرس‌وجو بپیچید و SELECT DISTINCT یا GROUP BY بزنید؛ اما اگر از ابتدا UNION کافی است، مستقیم از UNION استفاده کنید.',
            'کاربردها: گزارش‌های ترکیبی از منابع غیرهمپوشان (مثل فروش داخلی و صادراتی)، چسباندن ردیف‌های آرشیو به داده‌های جاری، تولید مجموعه‌های عددی با CTE بازگشتی (در PostgreSQL/SQL Server/Oracle) و حفظ رخدادهای تکراری مثل لاگ‌ها.',
            'کارایی: UNION ALL نیازی به Sort/Hash برای یکتاسازی ندارد و در موتورهایی مثل PostgreSQL/SQL Server/Oracle می‌تواند شاخه‌ها را موازی‌تر اجرا کند؛ با این حال تعداد ردیف‌های خروجی را کنترل کنید و فیلترها را در هر شاخه پیش از ترکیب اعمال کنید.'
        ],
        table: {
            headers: ['عبارت', 'تکراری‌ها', 'نکته'],
            rows: [
                ['UNION ALL', 'همه حفظ می‌شوند', 'سریع‌تر و بدون یکتاسازی'],
                ['UNION', 'حذف می‌شوند', 'هزینهٔ Sort/Hash'],
                ['SELECT DISTINCT FROM (UNION ALL)', 'حذف بعد از ترکیب', 'در صورت نیاز به یکتاسازی بعدی'],
                ['WITH RECURSIVE ... UNION ALL', 'تولید بازگشتی', 'با شرط توقف']
            ]
        },
        code: {
            caption: 'ترکیب ردیف‌های فروش داخلی و صادراتی با حفظ تکرار',
            lang: 'sql',
            source: `SELECT 'domestic' AS channel, id, amount
FROM domestic_orders
WHERE order_date >= '2026-01-01'

UNION ALL

SELECT 'export' AS channel, id, amount
FROM export_orders
WHERE order_date >= '2026-01-01'

ORDER BY channel, id;`
        },
        extra: {
            caption: 'محدودکردن هر شاخه و یکتاسازی بعدی',
            lang: 'sql',
            source: `-- پنج سفارش آخر هر دو منبع، سپس پنج ردیف آخر کل
SELECT *
FROM (
    (SELECT id, order_date FROM domestic_orders ORDER BY order_date DESC LIMIT 5)
    UNION ALL
    (SELECT id, order_date FROM export_orders ORDER BY order_date DESC LIMIT 5)
) AS recent
ORDER BY order_date DESC
LIMIT 5;

-- PostgreSQL: تولید اعداد ۱ تا ۵ با CTE بازگشتی
WITH RECURSIVE nums(n) AS (
    SELECT 1
    UNION ALL
    SELECT n + 1 FROM nums WHERE n < 5
)
SELECT n FROM nums;`
        },
        tip: 'اگر تکراری‌ها مهم نیستند یا می‌دانید شاخه‌ها همپوشانی ندارند، UNION ALL را به UNION ترجیح دهید؛ در گزارش‌های ترکیبی، منبع هر ردیف را با یک ستون ثابت مشخص کنید و ORDER BY/LIMIT را در انتهای کل عبارت قرار دهید.'
    },
    {
        id: 'sql-keyword-unique',
        num: '145',
        title: 'UNIQUE',
        group: 'SQL Keyword Reference',
        summary: 'UNIQUE یک محدودیت (Constraint) است که تضمین می‌کند مقدار یک ستون یا ترکیب چند ستون در جدول تکراری نباشد. پایگاه‌داده برای اعمال UNIQUE معمولاً یک ایندکس یکتا می‌سازد و هر تلاش برای درج/به‌روزرسانی مقدار تکراری با خطا رد می‌شود.',
        points: [
            'ساختار ستونی: email VARCHAR(255) UNIQUE؛ ساختار جدولی برای ترکیب: CONSTRAINT uq_customer_email UNIQUE (customer_id, email). ترکیب ستون‌ها باید یکتا باشد، نه لزوماً هر ستون به‌تنهایی.',
            'UNIQUE با NULL: در استاندارد SQL و PostgreSQL/MySQL/SQLite/Oracle چندین ردیف با NULL در ستون یکتا مجاز است (NULLها با هم برابر شمرده نمی‌شوند)، اما در SQL Server یک محدودیت UNIQUE معمولاً فقط یک NULL را در ستون می‌پذیرد؛ برای چند NULL در SQL Server از ایندکس یکتای فیلترشده (WHERE col IS NOT NULL) استفاده کنید.',
            'UNIQUE در برابر PRIMARY KEY: کلید اصلی همیشه NOT NULL است و هر جدول فقط یک PRIMARY KEY دارد، اما چند محدودیت UNIQUE می‌تواند وجود داشته باشد و ستون‌های UNIQUE می‌توانند NULL بپذیرند؛ هر دو نوع می‌توانند مرجع FOREIGN KEY باشند.',
            'نام‌گذاری و مدیریت: CONSTRAINT uq_customers_email UNIQUE (email) نام را مشخص می‌کند؛ برای حذف در PostgreSQL/SQL Server/Oracle از ALTER TABLE ... DROP CONSTRAINT uq_name و در MySQL برای ایندکس یکتا از DROP INDEX استفاده می‌شود (محدودیت UNIQUE در MySQL با ALTER TABLE DROP INDEX یا DROP KEY حذف می‌شود).',
            'هزینه و کاربرد: UNIQUE فضای ایندکس و هزینهٔ نوشتن دارد؛ روی ستون‌هایی که واقعاً یکتا هستند (ایمیل، کد ملی، شماره فاکتور) تعریف کنید و پیش از افزودن به جدول دارای داده، تکراری‌ها را با GROUP BY/HAVING پیدا و رفع کنید. در SQLite/MySQL برای چند NULL نیازی به کار خاص نیست، اما رفتار موتور هدف را بدانید.'
        ],
        table: {
            headers: ['ویژگی', 'UNIQUE', 'PRIMARY KEY'],
            rows: [
                ['NULL مجاز', 'بله (SQL Server فقط یک NULL)', 'خیر'],
                ['تعداد در جدول', 'چندین محدودیت', 'فقط یک محدودیت'],
                ['ایندکس خودکار', 'بله', 'بله'],
                ['ارجاع FOREIGN KEY', 'بله', 'بله (مرجع اصلی)'],
                ['هدف', 'جلوگیری از تکرار مقدار', 'شناسهٔ یکتای ردیف']
            ]
        },
        code: {
            caption: 'تعریف UNIQUE روی ایمیل و ترکیب مشتری/محصول',
            lang: 'sql',
            source: `CREATE TABLE customers (
    id INT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL,
    CONSTRAINT uq_customers_email UNIQUE (email)
);

CREATE TABLE product_reviews (
    id INT PRIMARY KEY,
    product_id INT NOT NULL,
    customer_id INT NOT NULL,
    rating INT NOT NULL CHECK (rating BETWEEN 1 AND 5),
    CONSTRAINT uq_review_once UNIQUE (product_id, customer_id)
);`
        },
        extra: {
            caption: 'پیدا کردن دادهٔ تکراری و حذف محدودیت',
            lang: 'sql',
            source: `-- پیدا کردن ایمیل‌های تکراری قبل از افزودن UNIQUE
SELECT email, COUNT(*) AS cnt
FROM customers
GROUP BY email
HAVING COUNT(*) > 1;

-- PostgreSQL / SQL Server / Oracle: حذف محدودیت نام‌دار
ALTER TABLE customers
DROP CONSTRAINT uq_customers_email;

-- MySQL: حذف ایندکس یکتا
-- ALTER TABLE customers DROP INDEX uq_customers_email;`
        },
        tip: 'UNIQUE را فقط روی ترکیب یا ستونی تعریف کنید که واقعاً باید یکتا باشد و نام معنادار برایش بگذارید؛ رفتار NULL را در موتور خود بدانید، قبل از افزودن محدودیت داده‌های تکراری را پاک کنید و برای یکتایی شرطی از ایندکس فیلترشده/جزئی استفاده کنید.'
    },
    {
        id: 'sql-keyword-update',
        num: '146',
        title: 'UPDATE',
        group: 'SQL Keyword Reference',
        summary: 'UPDATE دستور DML برای تغییر مقدار ستون‌های ردیف‌های موجود جدول است. UPDATE ردیف جدید اضافه نمی‌کند و ساختار جدول را تغییر نمی‌دهد؛ می‌توانید یک یا چند ستون را با مقدار ثابت، عبارت، CASE یا نتیجهٔ زیرپرس‌وجو به‌روزرسانی کنید.',
        points: [
            'ساختار: UPDATE table SET col1 = value1, col2 = value2 WHERE condition; بدون WHERE همهٔ ردیف‌ها تغییر می‌کنند. همیشه ابتدا با SELECT بررسی کنید چه ردیف‌هایی هدف هستند و برای تغییرهای مهم از تراکنش و پشتیبان استفاده کنید.',
            'مقادیر می‌توانند محاسبه شوند: SET price = price * 1.10، SET status = CASE WHEN ... END، SET col = DEFAULT یا نتیجهٔ زیرپرس‌وجوی همبسته؛ مراقب باشید زیرپرس‌وجو بیش از یک ردیف برنگرداند (در SQL Server خطا می‌دهد، در MySQL/PG می‌توان از JOIN یا LIMIT استفاده کرد).',
            'UPDATE با جدول‌های دیگر: PostgreSQL از UPDATE ... FROM، SQL Server از UPDATE alias ... FROM ... JOIN، MySQL از UPDATE ... JOIN ... SET ... و Oracle از UPDATE ... SET (SELECT ...) یا MERGE استفاده می‌کند؛ در همهٔ آن‌ها شرط اتصال را دقیق بنویسید تا ردیف‌های اشتباه تغییر نکنند.',
            'گزارش نتیجه و هم‌زمانی: RETURNING (PostgreSQL/SQLite)، OUTPUT INSERTED/ DELETED (SQL Server)، ROW_COUNT() (MySQL) و @@ROWCOUNT (SQL Server) تعداد/ردیف‌های تغییرکرده را برمی‌گردانند. در محیط‌های هم‌زمان، برای جلوگیری از گم شدن تغییرات از تراکنش، قفل ردیف (SELECT ... FOR UPDATE) یا ستون نسخه (Optimistic Locking) استفاده کنید.',
            'کارایی: WHERE باید روی ستون ایندکس‌دار باشد؛ به‌روزرسانی ستون‌های ایندکس‌دار همهٔ ایندکس‌ها را به‌روز می‌کند و می‌تواند پرهزینه باشد. برای حجم زیاد، به‌روزرسانی را دسته‌بندی کنید، از SET بدون نیاز به تغییر همهٔ ستون‌ها پرهیز کنید و در SQL Server/MySQL از TOP/LIMIT یا شرط کلید بازه‌ای استفاده کنید.'
        ],
        table: {
            headers: ['نیاز', 'سینتکس / نکته', 'مثال'],
            rows: [
                ['به‌روزرسانی یک ستون', 'UPDATE t SET col = val WHERE ...', 'UPDATE orders SET status = \'paid\' WHERE id = 1'],
                ['چند ستون', 'SET col1 = v1, col2 = v2', 'مقدارها با کاما جدا می‌شوند'],
                ['مقدار پیش‌فرض', 'SET col = DEFAULT', 'بازگشت به مقدار پیش‌فرض'],
                ['UPDATE با JOIN/از جدول دیگر', 'UPDATE ... FROM / JOIN', 'سینتکس موتور-dependent'],
                ['دریافت ردیف‌های تغییرکرده', 'RETURNING / OUTPUT / ROW_COUNT()', 'برای بررسی نتیجه']
            ]
        },
        code: {
            caption: 'به‌روزرسانی امن سفارش‌ها با تراکنش',
            lang: 'sql',
            source: `BEGIN;

SELECT id, status, amount
FROM orders
WHERE status = 'pending'
  AND order_date < '2026-01-01';

UPDATE orders
SET status = 'cancelled',
    updated_at = CURRENT_TIMESTAMP
WHERE status = 'pending'
  AND order_date < '2026-01-01';

COMMIT;`
        },
        extra: {
            caption: 'UPDATE با زیرپرس‌وجو، RETURNING و CASE در PostgreSQL',
            lang: 'sql',
            source: `UPDATE orders AS o
SET amount = o.amount * 1.05,
    status = CASE
                 WHEN o.amount > 10000000 THEN 'vip'
                 ELSE o.status
             END
WHERE o.customer_id IN (
    SELECT id FROM customers WHERE city = 'Tehran'
)
RETURNING id, amount, status;

-- به‌روزرسانی از جدول دیگر با FROM
UPDATE orders AS o
SET status = 'cancelled'
FROM customers AS c
WHERE c.id = o.customer_id
  AND c.city = 'Shiraz'
  AND o.status = 'pending';`
        },
        tip: 'UPDATE را همیشه با WHERE دقیق و پس از SELECT آزمایشی اجرا کنید؛ برای تغییرهای حساس تراکنش و RETURNING/OUTPUT بگذارید و در جدول‌های بزرگ به حجم لاگ، قفل‌ها و ایندکس‌های ستون‌های تغییرکرده توجه کنید.'
    },
    {
        id: 'sql-keyword-values',
        num: '147',
        title: 'VALUES',
        group: 'SQL Keyword Reference',
        summary: 'VALUES کلمه کلیدی‌ای است که در INSERT INTO برای تعیین مقدارهای ردیف‌های جدید به کار می‌رود. با VALUES می‌توان یک ردیف یا چند ردیف را هم‌زمان درج کرد و در هر ستون مقدار ثابت، DEFAULT، عبارت یا تابع قرار داد.',
        points: [
            'ساختار: INSERT INTO table (col1, col2) VALUES (v1, v2); چندردیفی: VALUES (...), (...), (...); فهرست ستون‌ها را صریح بنویسید تا ترتیب/تعداد مقادیر برای خواننده و کد روشن باشد.',
            'در VALUES می‌توان DEFAULT را برای استفاده از مقدار پیش‌فرض ستون نوشت: VALUES (1, DEFAULT, \'pending\'); و در PostgreSQL/SQL Server برای درج ردیفی که همهٔ ستون‌هایش DEFAULT هستند از INSERT INTO table DEFAULT VALUES; استفاده کرد.',
            'VALUES در برخی موتورها به‌عنوان سازندهٔ جدول مقدار (Table Value Constructor) در FROM/ MERGE هم استفاده می‌شود: SQL Server `FROM (VALUES (1,\'Ali\'),(2,\'Sara\')) AS v(id, name)` و PostgreSQL `SELECT * FROM (VALUES (1,\'Ali\')) AS v(id, name)`؛ این ابزار برای ساخت جدول‌های کوچک ثابت و اتصال آن‌ها مفید است.',
            'تفاوت‌های موتورها: SQL Server از نسخهٔ 2008 چندردیفی VALUES را دارد؛ MySQL از 8.0.19 شکل `VALUES ROW(...), ROW(...)` را برای درج پشتیبانی می‌کند؛ Oracle به‌شکل سنتی برای درج چندردیفی از INSERT ALL یا INSERT INTO ... SELECT ... UNION ALL استفاده می‌کند؛ SQLite و PostgreSQL چندردیفی VALUES را پشتیبانی می‌کنند.',
            'نکات ایمنی/کارایی: مقدارهای رشته‌ای را داخل تک‌نقل‌قول بگذارید و تک‌نقل‌قول داخل متن را با دو تک‌نقل‌قول فرار دهید (\'Ali\'\'s\')؛ در برنامه‌ها از پارامترهای Prepared Statement استفاده کنید نه ساخت دستی VALUES. درج چندردیفی معمولاً سریع‌تر از چند INSERT جداگانه است، اما برای حجم خیلی زیاد از Bulk Loading استفاده کنید.'
        ],
        table: {
            headers: ['کاربرد', 'نمونه', 'نکته'],
            rows: [
                ['درج یک ردیف', 'INSERT INTO t (a, b) VALUES (1, \'x\');', 'ستون‌ها را صریح بنویسید'],
                ['درج چندردیفی', 'VALUES (1,\'x\'), (2,\'y\');', 'سریع‌تر از INSERTهای جدا'],
                ['مقدار پیش‌فرض', 'VALUES (1, DEFAULT);', 'DEFAULT VALUES برای همهٔ ستون‌ها'],
                ['سازندهٔ جدول در FROM', 'FROM (VALUES (1,\'x\')) AS v(id, name)', 'SQL Server / PostgreSQL'],
                ['درج از SELECT', 'INSERT INTO t SELECT ...', 'به جای VALUES']
            ]
        },
        code: {
            caption: 'درج چندردیفی با VALUES و DEFAULT',
            lang: 'sql',
            source: `INSERT INTO customers (id, name, city, age, email)
VALUES
    (1, 'Ali', 'Tehran', 32, 'ali@example.com'),
    (2, 'Sara', 'Shiraz', 28, 'sara@example.com'),
    (3, 'Reza', 'Isfahan', NULL, 'reza@example.com');

-- استفاده از DEFAULT برای ستون‌های دارای مقدار پیش‌فرض
INSERT INTO orders (customer_id, amount, status)
VALUES (1, 2500000, DEFAULT);

-- درج ردیف با همهٔ مقدارهای پیش‌فرض (PostgreSQL / SQL Server)
-- INSERT INTO order_status_log DEFAULT VALUES;`
        },
        extra: {
            caption: 'ساخت جدول موقت با VALUES در FROM و درج چندردیفی در MySQL',
            lang: 'sql',
            source: `-- PostgreSQL / SQL Server: اتصال به یک جدول مقدار ثابت
SELECT v.id, v.name, c.city
FROM (VALUES (1, 'Ali'), (2, 'Sara')) AS v(id, name)
LEFT JOIN customers AS c ON c.id = v.id;

-- MySQL 8.0.19+
-- INSERT INTO customers (name, city)
-- VALUES ROW('Ali', 'Tehran'), ROW('Sara', 'Shiraz');

-- فرار از تک‌نقل‌قول در مقدار رشته‌ای (یا بهتر: پارامتر در برنامه)
INSERT INTO notes (body)
VALUES ('Ali''s order is ready');`
        },
        tip: 'مقادیر را همیشه با ستون‌های صریح و در برنامه‌ها با پارامتر بفرستید؛ اگر چند ردیف را از منبع دیگری وارد می‌کنید از INSERT INTO ... SELECT استفاده کنید و برای درج‌های خیلی زیاد ابزار Bulk Load را در نظر بگیرید.'
    },
    {
        id: 'sql-keyword-view',
        num: '148',
        title: 'VIEW',
        group: 'SQL Keyword Reference',
        summary: 'VIEW (نما) یک جدول مجازی است که از نتیجهٔ یک پرس‌وجوی SELECT ساخته می‌شود. نمای معمولی دادهٔ جداگانه‌ای ذخیره نمی‌کند و هر بار که از آن استفاده می‌کنید، پرس‌وجوی تعریف‌شدهٔ زیرین اجرا می‌شود؛ بنابراین می‌تواند پیچیدگی پرس‌وجوها را پنهان و دسترسی به داده را کنترل کند.',
        points: [
            'ساختار: CREATE VIEW [schema.]view_name [(col1, col2, ...)] AS SELECT ...; برای جایگزینی در PostgreSQL/Oracle/MySQL از CREATE OR REPLACE VIEW، در SQL Server از CREATE OR ALTER VIEW و در SQLite از DROP VIEW + CREATE VIEW استفاده کنید. برای حذف نما DROP VIEW و برای تغییر تعریف ALTER VIEW (در موتورهای پشتیبان).',
            'نما برای ساده‌سازی گزارش‌ها، پنهان‌کردن JOINهای پیچیده، محدودکردن ستون‌های حساس و ارائهٔ لایهٔ سازگاری هنگام تغییر ساختار جدول‌ها استفاده می‌شود؛ با GRANT SELECT روی نما می‌توان دسترسی را محدودتر از جدول پایه کنترل کرد.',
            'نماهای معمولی قابل به‌روزرسانی هستند اگر به یک جدول پایه ساده، بدون GROUP BY/DISTINCT/توابع تجمعی/UNION/زیرپرس‌وجو در SELECT باشند؛ در غیر این صورت INSERT/UPDATE/DELETE روی آن‌ها محدود یا غیرمجاز است. گزینهٔ WITH CHECK OPTION جلوی درج/ویرایش ردیف‌هایی که شرط WHERE نما را نقض کنند می‌گیرد.',
            'نماهای مادی‌شده (Materialized View) در PostgreSQL و Oracle داده‌ها را فیزیکی ذخیره می‌کنند و باید با REFRESH MATERIALIZED VIEW (یا REFRESH در Oracle) به‌روزرسانی شوند؛ در SQL Server معادل آن Indexed View است که با ساخت ایندکس یکتای خوشه‌ای داده را ذخیره می‌کند و به‌روزرسانی خودکار دارد.',
            'کارایی و وابستگی: بهینه‌سازها معمولاً شرط‌های پرس‌وجوی بیرونی را به داخل نما منتقل می‌کنند (View Merging) اما نماهای پیچیده/تجمیعی ممکن است پلن را سنگین‌تر کنند؛ نما به جدول‌ها وابسته است و حذف/تغییر ستون پایه می‌تواند آن را نامعتبر کند، پس وابستگی‌ها را قبل از تغییر پایه بررسی کنید.'
        ],
        table: {
            headers: ['ویژگی', 'VIEW معمولی', 'Materialized View / Indexed View'],
            rows: [
                ['ذخیرهٔ داده', 'خیر، پرس‌وجوی زنده', 'بله، داده ذخیره می‌شود'],
                ['تازه‌سازی', 'همیشه به‌روز', 'نیازمند REFRESH یا خودکار (SQL Server)'],
                ['به‌روزرسانی از طریق نما', 'در موارد ساده بله', 'معمولاً خیر'],
                ['کاربرد', 'ساده‌سازی و امنیت', 'گزارش‌های سنگین و پرتکرار'],
                ['پشتیبانی', 'همهٔ موتورها', 'PostgreSQL / Oracle / SQL Server (Indexed View)']
            ]
        },
        code: {
            caption: 'تعریف نما، محدودکردن ستون‌ها و پرس‌وجو از آن',
            lang: 'sql',
            source: `CREATE VIEW active_customers (id, name, city, order_count) AS
SELECT c.id,
       c.name,
       c.city,
       COUNT(o.id)
FROM customers AS c
LEFT JOIN orders AS o
    ON o.customer_id = c.id
   AND o.status = 'paid'
WHERE c.age >= 18
GROUP BY c.id, c.name, c.city;

SELECT id, name, order_count
FROM active_customers
WHERE city = 'Tehran'
ORDER BY order_count DESC;`
        },
        extra: {
            caption: 'نمای قابل به‌روزرسانی با CHECK OPTION و نمای مادی‌شده',
            lang: 'sql',
            source: `-- نمای ساده و قابل به‌روزرسانی
CREATE VIEW tehran_customers AS
SELECT id, name, city, age
FROM customers
WHERE city = 'Tehran'
WITH CHECK OPTION;

-- PostgreSQL: نمای مادی‌شده و تازه‌سازی
CREATE MATERIALIZED VIEW monthly_sales AS
SELECT EXTRACT(YEAR FROM order_date) AS y,
       EXTRACT(MONTH FROM order_date) AS m,
       SUM(amount) AS total
FROM orders
WHERE status = 'paid'
GROUP BY EXTRACT(YEAR FROM order_date),
         EXTRACT(MONTH FROM order_date);

REFRESH MATERIALIZED VIEW monthly_sales;`
        },
        tip: 'نما را برای ساده‌سازی و کنترل دسترسی استفاده کنید و برای گزارش‌های بسیار سنگین و پرتکرار، Materialized View/Indexed View را با سیاست تازه‌سازی مشخص در نظر بگیرید؛ قبل از تغییر جدول‌های پایه، وابستگی نماها و مجوزهای اعطاشده را بررسی کنید.'
    }
);
