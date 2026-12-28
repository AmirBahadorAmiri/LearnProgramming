COURSE_LESSONS.push(
    {
        id: 'sql-introduction',
        num: '1',
        title: 'SQL Introduction',
        group: 'Introduction',
        summary: 'SQL یا Structured Query Language زبان استاندارد کار با پایگاه‌های داده رابطه‌ای است. با SQL داده‌ها را تعریف، جستجو، اضافه، ویرایش و حذف می‌کنیم و پایگاه‌داده‌هایی مثل MySQL، PostgreSQL، SQL Server، Oracle و SQLite از آن پشتیبانی می‌کنند.',
        points: [
            'SQL یک زبان اعلامی (Declarative) است: می‌گوییم «چه داده‌ای می‌خواهیم»، نه اینکه دقیقاً با چه الگوریتمی پردازش شود؛ موتور پایگاه‌داده بهترین مسیر اجرا را انتخاب می‌کند.',
            'دستورهای SQL در چند خانواده اصلی قرار می‌گیرند: DQL برای پرس‌وجو مثل SELECT، DML برای تغییر داده مثل INSERT و UPDATE و DELETE، DDL برای ساختار مثل CREATE و ALTER و DROP، DCL برای دسترسی مثل GRANT و REVOKE و TCL برای تراکنش مثل COMMIT و ROLLBACK.',
            'SQL یک استاندارد بین‌المللی است، اما هر پایگاه‌داده لهجه (Dialect) خودش را دارد؛ برای نمونه SQL Server از TOP استفاده می‌کند و MySQL و PostgreSQL از LIMIT.',
            'نام جدول‌ها و ستون‌ها در مثال‌های این درسنامه ثابت است: customers، orders، employees، products، order_items و suppliers؛ در هر درس فقط بخشی از آن‌ها را می‌بینید.',
            'SQL فقط برای توسعه‌دهندگان نیست؛ تحلیل‌گر داده، مدیر پایگاه‌داده و متخصص امنیت هم برای گزارش‌گیری، نگهداری و محافظت از داده به آن نیاز دارند.'
        ],
        table: {
            headers: ['دسته', 'کاربرد', 'دستورهای نمونه'],
            rows: [
                ['DQL', 'پرس‌وجو و خواندن داده', 'SELECT'],
                ['DML', 'افزودن، تغییر و حذف داده', 'INSERT, UPDATE, DELETE'],
                ['DDL', 'ساخت و تغییر ساختار پایگاه‌داده', 'CREATE, ALTER, DROP, TRUNCATE'],
                ['DCL', 'مدیریت مجوزها', 'GRANT, REVOKE'],
                ['TCL', 'مدیریت تراکنش‌ها', 'COMMIT, ROLLBACK, SAVEPOINT']
            ]
        },
        code: {
            caption: 'ساخت یک جدول ساده، درج داده و پرس‌وجوی آن',
            lang: 'sql',
            source: `-- ساخت جدول مشتریان
CREATE TABLE customers (
    id INT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    city VARCHAR(50)
);

-- افزودن دو مشتری
INSERT INTO customers (id, name, city) VALUES
(1, 'Ali', 'Tehran'),
(2, 'Sara', 'Shiraz');

-- خواندن مشتریان تهران
SELECT name, city
FROM customers
WHERE city = 'Tehran';`
        },
        extra: {
            caption: 'مرتب‌کردن نتیجه بر اساس نام',
            lang: 'sql',
            source: `SELECT name, city
FROM customers
ORDER BY name ASC;

-- خروجی تقریبی:
-- name | city
-- Ali  | Tehran
-- Sara | Shiraz`
        },
        tip: 'برای تمرین کافی است با SQLite یا یک پایگاه‌داده رایگان مثل PostgreSQL شروع کنید؛ همه مثال‌های این درسنامه روی یک پایگاه‌داده فروشگاهی فرضی اجرا می‌شوند.'
    },
    {
        id: 'sql-syntax',
        num: '2',
        title: 'SQL Syntax',
        group: 'Introduction',
        summary: 'هر دستور SQL از کلمات کلیدی، نام جدول‌ها و ستون‌ها، عملگرها و مقدارها تشکیل می‌شود. رعایت ترتیب بندها، نقل‌قول رشته‌ها و پایان‌دادن دستور با سمی‌کالن، از خطاهای رایج جلوگیری می‌کند.',
        points: [
            'کلمات کلیدی SQL مثل SELECT، FROM و WHERE به بزرگی و کوچکی حروف حساس نیستند؛ select و SELECT یکی هستند، اما نوشتن کلمات کلیدی با حروف بزرگ خوانایی را بیشتر می‌کند.',
            'رشته‌ها و مقادیر متنی داخل نقل‌قول تک (Single Quote) قرار می‌گیرند؛ نوشتن "Tehran" با نقل‌قول دوگانه در برخی پایگاه‌داده‌ها به معنی نام ستون یا شناسه است، نه مقدار متنی.',
            'اعداد بدون نقل‌قول نوشته می‌شوند و برای ارقام اعشاری از نقطه استفاده می‌شود؛ مثلاً 19.99.',
            'بیشتر دستورها با سمی‌کالن (;) تمام می‌شوند. در برخی ابزارها سمی‌کالن آخرین دستور اختیاری است، اما در اسکریپت‌ها و هنگام اجرای چند دستور پشت‌سرهم، گذاشتن آن ضروری است.',
            'ترتیب منطقی بندهای یک پرس‌وجو ثابت است: SELECT، FROM، WHERE، GROUP BY، HAVING، ORDER BY و در انتها بند محدودکننده تعداد ردیف‌ها.',
            'کامنت تک‌خطی با -- و کامنت چندخطی بین /* و */ نوشته می‌شود؛ پایگاه‌داده کامنت‌ها را نادیده می‌گیرد.',
            'فاصله‌ها، تب‌ها و شکست خطوط معمولاً روی نتیجه اثری ندارند، اما برای خوانایی دستورهای طولانی، هر بند را در یک خط جدا بنویسید.'
        ],
        table: {
            headers: ['بند', 'نقش', 'اجباری؟'],
            rows: [
                ['SELECT', 'انتخاب ستون‌ها و عبارات خروجی', 'بله'],
                ['FROM', 'تعیین جدولی که داده از آن خوانده می‌شود', 'در پرس‌وجوی جدول‌دار بله'],
                ['WHERE', 'فیلتر کردن ردیف‌ها پیش از گروه‌بندی', 'خیر'],
                ['GROUP BY', 'گروه‌بندی ردیف‌ها برای توابع تجمعی', 'خیر'],
                ['HAVING', 'فیلتر کردن گروه‌ها پس از گروه‌بندی', 'خیر'],
                ['ORDER BY', 'مرتب‌سازی نتیجه نهایی', 'خیر']
            ]
        },
        code: {
            caption: 'ساختار یک پرس‌وجوی پایه',
            lang: 'sql',
            source: `-- انتخاب ستون‌ها از جدول
SELECT name, city, age
FROM customers
WHERE age >= 18
ORDER BY name ASC;

-- رشته‌ها با نقل‌قول تک و اعداد بدون نقل‌قول
SELECT 'Hello' AS greeting, 2 + 3 AS result;`
        },
        extra: {
            caption: 'کامنت‌ها و شکستن دستور طولانی',
            lang: 'sql',
            source: `/*
    این یک کامنت چندخطی است.
    پایگاه‌داده آن را اجرا نمی‌کند.
*/
SELECT name,
       city,
       age
FROM customers
WHERE city = 'Tehran'
  AND age >= 20
ORDER BY age DESC;`
        },
        tip: 'نام ستون‌ها و جدول‌ها را کوتاه و معنادار انتخاب کنید؛ از نام‌های رزروشده مثل order بدون نقل‌قول استفاده نکنید، چون order بخشی از عبارت ORDER BY است.'
    },
    {
        id: 'sql-select',
        num: '3',
        title: 'SQL SELECT',
        group: 'SQL SELECT Statements',
        summary: 'دستور SELECT داده‌ها را از یک یا چند جدول می‌خواند. می‌توانید فقط ستون‌های لازم را انتخاب کنید، از ستاره برای همه ستون‌ها استفاده کنید یا با عبارات محاسباتی مقدارهای جدید بسازید.',
        points: [
            'ساختار پایه: SELECT column1, column2 FROM table_name; ترتیب ستون‌ها در خروجی همان ترتیبی است که در SELECT می‌نویسید.',
            'استفاده از * همه ستون‌های جدول را برمی‌گرداند و برای بررسی سریع داده مناسب است، اما در کد واقعی بهتر است ستون‌ها را صریح نام ببرید تا سرعت و پایداری بیشتری داشته باشید.',
            'در SELECT می‌توانید عبارت محاسباتی بنویسید: price * 1.10، age + 1 یا concatenation ستون‌ها؛ برای نام‌گذاری نتیجه از AS استفاده کنید.',
            'SELECT بدون FROM در بسیاری از پایگاه‌داده‌ها برای محاسبه مقدار ثابت کار می‌کند، اما Oracle به جدول کمکی DUAL نیاز دارد.',
            'SELECT فقط داده را می‌خواند و تغییری در جدول ایجاد نمی‌کند؛ اگر جدول یا ستون اشتباه باشد، خطا دریافت می‌کنید.'
        ],
        table: {
            headers: ['نوشتار', 'نتیجه'],
            rows: [
                ['SELECT name, city FROM customers;', 'فقط ستون‌های name و city'],
                ['SELECT * FROM customers;', 'همه ستون‌ها'],
                ['SELECT price * 2 FROM products;', 'یک ستون محاسباتی بدون نام'],
                ['SELECT price * 2 AS double_price FROM products;', 'ستون محاسباتی با نام double_price'],
                ['SELECT 2 + 3;', 'مقدار ثابت 5 در بیشتر پایگاه‌داده‌ها']
            ]
        },
        code: {
            caption: 'انتخاب ستون‌های مشخص و ساخت ستون محاسباتی',
            lang: 'sql',
            source: `SELECT name, price
FROM products;

SELECT name,
       price,
       price * 1.10 AS price_with_tax
FROM products;`
        },
        extra: {
            caption: 'خواندن همه ستون‌ها برای بررسی سریع جدول',
            lang: 'sql',
            source: `SELECT *
FROM customers;

-- ترتیب ستون‌های خروجی همان ترتیب تعریف جدول است`
        },
        tip: 'در برنامه‌های واقعی به جای SELECT * نام ستون‌ها را بنویسید؛ اگر ساختار جدول بعداً تغییر کند، برنامه شما به ستون‌های اضافه وابسته نمی‌شود.'
    },
    {
        id: 'sql-select-distinct',
        num: '4',
        title: 'SQL SELECT DISTINCT',
        group: 'SQL SELECT Statements',
        summary: 'کلمه کلیدی DISTINCT ردیف‌های تکراری خروجی را حذف می‌کند. این حذف روی کل ستون‌های انتخاب‌شده اعمال می‌شود، نه فقط روی یک ستون.',
        points: [
            'DISTINCT بعد از SELECT می‌آید: SELECT DISTINCT city FROM customers; و شهرهای تکراری را فقط یک بار برمی‌گرداند.',
            'وقتی چند ستون انتخاب می‌کنید، DISTINCT ترکیب آن‌ها را یکتا می‌کند؛ دو مشتری از یک شهر با سن متفاوت دو ردیف جدا هستند.',
            'DISTINCT تابع نیست؛ روی کل ردیف خروجی اعمال می‌شود. برای شمارش مقادیر یکتا از COUNT(DISTINCT column) استفاده می‌شود.',
            'در بیشتر پایگاه‌داده‌ها NULL به عنوان یک مقدار در نظر گرفته می‌شود؛ پس چند NULL در یک ستون در خروجی DISTINCT فقط یک بار دیده می‌شوند.',
            'حذف تکراری‌ها هزینه پردازش دارد؛ DISTINCT را فقط وقتی لازم است به کار ببرید، نه برای پنهان‌کردن تکرار ناشی از JOIN اشتباه.'
        ],
        table: {
            headers: ['پرس‌وجو', 'نتیجه'],
            rows: [
                ['SELECT DISTINCT city FROM customers;', 'فهرست شهرهای یکتا'],
                ['SELECT DISTINCT city, age FROM customers;', 'ترکیب‌های یکتای شهر و سن'],
                ['SELECT COUNT(DISTINCT city) FROM customers;', 'تعداد شهرهای متفاوت'],
                ['SELECT status, COUNT(*) FROM orders GROUP BY status;', 'گروه‌بندی به جای DISTINCT برای شمارش']
            ]
        },
        code: {
            caption: 'حذف شهرهای تکراری',
            lang: 'sql',
            source: `SELECT DISTINCT city
FROM customers
ORDER BY city;

-- اگر شهرها Tehran، Tehran، Shiraz و NULL باشند،
-- خروجی شامل Tehran، Shiraz و یک NULL است`
        },
        extra: {
            caption: 'ترکیب چند ستون و شمارش مقادیر یکتا',
            lang: 'sql',
            source: `SELECT DISTINCT city, age
FROM customers;

SELECT COUNT(DISTINCT city) AS city_count
FROM customers;`
        },
        tip: 'اگر خروجی بعد از JOIN ناگهان تکراری شد، اول شرط اتصال و سطح داده را بررسی کنید؛ DISTINCT معمولاً راه‌حل ریشه‌ای نیست.'
    },
    {
        id: 'sql-where',
        num: '5',
        title: 'SQL WHERE',
        group: 'SQL SELECT Statements',
        summary: 'بند WHERE ردیف‌ها را قبل از هرگونه گروه‌بندی یا مرتب‌سازی فیلتر می‌کند. فقط ردیف‌هایی که شرط آن‌ها true باشد به مراحل بعد می‌روند.',
        points: [
            'ساختار: SELECT ... FROM table WHERE condition; شرط می‌تواند مقایسه ساده، ترکیب چند شرط با AND و OR یا بررسی NULL باشد.',
            'عملگرهای مقایسه رایج عبارت‌اند از =، <> یا !=، >، <، >= و <=؛ در SQL برای «نامساوی» استاندارد <> است و != در بیشتر پایگاه‌داده‌ها پشتیبانی می‌شود.',
            'مقادیر متنی و تاریخ باید در نقل‌قول تک باشند؛ مثلاً city = \'Tehran\' یا order_date >= \'2026-01-01\'. اعداد را بدون نقل‌قول بنویسید.',
            'برای مقایسه با NULL از = یا != استفاده نکنید؛ چون NULL با هیچ چیزی برابر نیست. به جای آن از IS NULL و IS NOT NULL استفاده کنید.',
            'WHERE پیش از SELECT اجرا می‌شود؛ بنابراین معمولاً نمی‌توانید از نام مستعار (Alias) ستون‌های SELECT در WHERE استفاده کنید.',
            'شرط WHERE روی ردیف‌های خام اعمال می‌شود؛ فیلتر بعد از گروه‌بندی و توابع تجمعی کار متفاوتی است و با HAVING انجام می‌شود.'
        ],
        table: {
            headers: ['عملگر', 'معنی', 'نمونه'],
            rows: [
                ['=', 'برابر بودن', 'city = \'Tehran\''],
                ['<> یا !=', 'نامساوی', 'status <> \'cancelled\''],
                ['>', 'بزرگ‌تر', 'amount > 100000'],
                ['<=', 'کوچک‌تر یا مساوی', 'age <= 30'],
                ['IS NULL', 'تهی بودن', 'phone IS NULL'],
                ['IS NOT NULL', 'تهی نبودن', 'email IS NOT NULL']
            ]
        },
        code: {
            caption: 'فیلتر مشتریان بزرگسال',
            lang: 'sql',
            source: `SELECT name, city, age
FROM customers
WHERE age >= 18
ORDER BY name;`
        },
        extra: {
            caption: 'فیلتر متنی، عددی و بررسی NULL',
            lang: 'sql',
            source: `SELECT name, city
FROM customers
WHERE city = 'Tehran';

SELECT id, amount, status
FROM orders
WHERE status <> 'cancelled'
  AND amount > 1000000;

SELECT name, phone
FROM customers
WHERE phone IS NULL;`
        },
        tip: 'قبل از اجرای WHERE روی داده‌های واقعی، همان شرط را با SELECT و چند ردیف نمونه آزمایش کنید تا مطمئن شوید ردیف‌های درست انتخاب می‌شوند.'
    },
    {
        id: 'sql-order-by',
        num: '6',
        title: 'SQL ORDER BY',
        group: 'SQL SELECT Statements',
        summary: 'بند ORDER BY ردیف‌های نتیجه را مرتب می‌کند. می‌توانید صعودی یا نزولی مرتب کنید و ترتیب را بر اساس چند ستون با جهت‌های متفاوت تعیین کنید.',
        points: [
            'ساختار: SELECT ... FROM table ORDER BY column1 ASC, column2 DESC; حالت ASC صعودی است و پیش‌فرض به شمار می‌رود، DESC نزولی است.',
            'وقتی چند ستون در ORDER BY می‌آیند، اول بر اساس ستون اول مرتب می‌شود و در مقدارهای مساوی، ستون دوم تصمیم می‌گیرد و به همین ترتیب ادامه پیدا می‌کند.',
            'بدون ORDER BY، پایگاه‌داده هیچ تضمینی برای ترتیب خروجی ندارد؛ حتی اگر به نظر برسد داده‌ها به ترتیب درج برگشته‌اند، به آن تکیه نکنید.',
            'می‌توانید در ORDER BY از نام مستعار ستون در SELECT استفاده کنید؛ ارجاع با شماره ستون (مثل ORDER BY 2) در بعضی پایگاه‌داده‌ها مجاز است اما خوانایی را کم می‌کند.',
            'جایگاه NULLها در ترتیب بین پایگاه‌داده‌ها متفاوت است؛ PostgreSQL و Oracle به‌صورت پیش‌فرض NULLها را در انتهای صعودی و ابتدای نزولی می‌آورند، در حالی که MySQL و SQL Server رفتار متفاوتی دارند.',
            'ORDER BY آخرین مرحله اصلی پرس‌وجو است و پس از آن محدودکننده تعداد ردیف‌ها مثل TOP یا LIMIT اعمال می‌شود؛ پس برای انتخاب «گران‌ترین‌ها» اول باید ORDER BY درست باشد.'
        ],
        table: {
            headers: ['نمونه ORDER BY', 'نتیجه'],
            rows: [
                ['ORDER BY name', 'صعودی بر اساس نام (ASC پیش‌فرض)'],
                ['ORDER BY age DESC', 'از بزرگ‌ترین سن به کوچک‌ترین'],
                ['ORDER BY city ASC, age DESC', 'اول شهر صعودی، سپس سن نزولی در هر شهر'],
                ['ORDER BY total_spent DESC', 'مرتب‌سازی بر اساس نام مستعار ستون']
            ]
        },
        code: {
            caption: 'مرتب‌سازی بر اساس دو ستون',
            lang: 'sql',
            source: `SELECT name, city, age
FROM customers
ORDER BY city ASC, age DESC;`
        },
        extra: {
            caption: 'مرتب‌سازی نزولی و استفاده از نام مستعار',
            lang: 'sql',
            source: `SELECT name, amount
FROM orders
ORDER BY amount DESC;

SELECT name, price * 1.10 AS price_with_tax
FROM products
ORDER BY price_with_tax DESC;`
        },
        tip: 'اگر مرتب‌سازی چند ستون را می‌خواهید، جهت هر ستون را جدا بنویسید: ORDER BY city ASC, age DESC؛ فراموش نکنید ASC پیش‌فرض است.'
    },
    {
        id: 'sql-and',
        num: '7',
        title: 'SQL AND',
        group: 'SQL SELECT Statements',
        summary: 'عملگر AND دو یا چند شرط را ترکیب می‌کند و فقط وقتی ردیف را برمی‌گرداند که همه شرط‌ها همزمان true باشند. این عملگر ستون فقرات فیلترهای دقیق در WHERE است.',
        points: [
            'ساختار: WHERE condition1 AND condition2; هر دو شرط باید برقرار باشند تا ردیف انتخاب شود.',
            'می‌توانید چند شرط AND را زنجیره‌ای بنویسید: city = \'Tehran\' AND age >= 20 AND phone IS NOT NULL.',
            'AND از OR اولویت بالاتری دارد؛ یعنی A OR B AND C به صورت A OR (B AND C) تفسیر می‌شود. برای جلوگیری از اشتباه همیشه در ترکیب AND و OR از پرانتز استفاده کنید.',
            'اگر یکی از شرط‌ها NULL ارزیابی شود، نتیجه AND می‌تواند NULL باشد و ردیف در WHERE برنمی‌گردد؛ چون WHERE فقط نتیجه true را می‌پذیرد.',
            'برای محدوده‌ها و مجموعه‌ها، ترکیب‌های رایج AND را می‌توان بعداً با BETWEEN و IN کوتاه‌تر نوشت.'
        ],
        table: {
            headers: ['شرط اول', 'شرط دوم', 'نتیجه AND'],
            rows: [
                ['true', 'true', 'true'],
                ['true', 'false', 'false'],
                ['false', 'true', 'false'],
                ['false', 'false', 'false'],
                ['true', 'NULL', 'NULL (ردیف انتخاب نمی‌شود)']
            ]
        },
        code: {
            caption: 'ترکیب دو شرط با AND',
            lang: 'sql',
            source: `SELECT name, city, age
FROM customers
WHERE city = 'Tehran'
  AND age >= 20;`
        },
        extra: {
            caption: 'ترکیب سه شرط و بررسی NULL',
            lang: 'sql',
            source: `SELECT name, city, age, phone
FROM customers
WHERE city = 'Tehran'
  AND age >= 20
  AND phone IS NOT NULL;

SELECT id, amount, status
FROM orders
WHERE status = 'paid'
  AND amount >= 500000;`
        },
        tip: 'وقتی شرط‌ها را روی چند خط می‌نویسید، هر شرط را با AND در ابتدای خط بعدی قرار دهید و پرانتز را برای ترکیب با OR فراموش نکنید.'
    }
);
