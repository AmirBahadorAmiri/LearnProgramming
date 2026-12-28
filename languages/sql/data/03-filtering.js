COURSE_LESSONS.push(
    {
        id: 'sql-like',
        num: '21',
        title: 'SQL LIKE',
        group: 'SQL Filtering and Aliases',
        summary: 'عملگر LIKE برای تطبیق الگوی متنی در بند WHERE استفاده می‌شود. با ترکیب آن با کاراکترهای عام (Wildcards) می‌توانید نام‌هایی که با عبارت خاصی شروع، تمام یا شامل بخشی هستند را پیدا کنید.',
        points: [
            'ساختار: WHERE column LIKE \'pattern\'; الگو داخل نقل‌قول تک نوشته می‌شود و می‌تواند شامل متن ثابت و کاراکترهای عام باشد.',
            'دو کاراکتر عام اصلی وجود دارد: علامت درصد (%) برای هر دنباله از صفر یا چند کاراکتر و زیرخط (_) برای دقیقاً یک کاراکتر.',
            'LIKE معمولاً فقط برای ستون‌های متنی استفاده می‌شود؛ در بعضی پایگاه‌داده‌ها روی تاریخ یا عدد هم کار می‌کند اما بهتر است نوع داده مناسب انتخاب شود.',
            'حساسیت به بزرگی و کوچکی حروف به پایگاه‌داده و Collation بستگی دارد؛ MySQL با Collation پیش‌فرض معمولاً حساس نیست، PostgreSQL در LIKE حساس است و ILIKE برای مقایسه غیرحساس دارد.',
            'برای منفی‌کردن الگو از NOT LIKE استفاده کنید: WHERE name NOT LIKE \'A%\'.',
            'اگر خود داده شامل % یا _ باشد، باید آن را با ESCAPE فرار دهید؛ مثلاً WHERE code LIKE \'A\\_1%\' ESCAPE \'\\\'.',
            'الگوهایی که با % شروع می‌شوند (مثل \'%ali%\') معمولاً نمی‌توانند از ایندکس معمولی استفاده کنند و روی جدول‌های بزرگ کند هستند.'
        ],
        table: {
            headers: ['الگو', 'معنی', 'مثال تطبیقی'],
            rows: [
                ['A%', 'شروع با A', 'Ali, Ahmed'],
                ['%a', 'پایان با a', 'Sara, Nima'],
                ['%li%', 'شامل li', 'Ali, Khalil'],
                ['_li', 'دقیقاً سه کاراکتر و پایان با li', 'Ali'],
                ['A_%', 'شروع با A و حداقل دو کاراکتر', 'Ali, Amir'],
                ['NOT LIKE \'A%\'', 'شروع نشدن با A', 'Sara, Reza']
            ]
        },
        code: {
            caption: 'الگوهای رایج LIKE',
            lang: 'sql',
            source: `-- نام‌هایی که با A شروع می‌شوند
SELECT name
FROM customers
WHERE name LIKE 'A%';

-- نام‌هایی که حرف a دارند
SELECT name
FROM customers
WHERE name LIKE '%a%';

-- ایمیل‌های سایت example.com
SELECT name, email
FROM customers
WHERE email LIKE '%@example.com';`
        },
        extra: {
            caption: 'NOT LIKE و فرار دادن کاراکترهای عام',
            lang: 'sql',
            source: `-- نام‌هایی که با A شروع نمی‌شوند
SELECT name
FROM customers
WHERE name NOT LIKE 'A%';

-- کدهایی که با A_ شروع می‌شوند (زیرخط بخشی از داده است)
SELECT code
FROM products
WHERE code LIKE 'A\\_%' ESCAPE '\\';

-- در PostgreSQL برای جستجوی غیرحساس به حروف کوچک و بزرگ
-- SELECT name FROM customers WHERE name ILIKE '%ali%';`
        },
        tip: 'الگو را با داده واقعی آزمایش کنید و از % در ابتدای الگو فقط وقتی استفاده کنید که جستجوی «شامل بودن» لازم است؛ در غیر این صورت ایندکس ستون بهتر استفاده می‌شود.'
    },
    {
        id: 'sql-wildcards',
        num: '22',
        title: 'SQL Wildcards',
        group: 'SQL Filtering and Aliases',
        summary: 'کاراکترهای عام در LIKE جایگزین بخش‌های نامشخص الگو می‌شوند. % و _ استاندارد هستند و برخی پایگاه‌داده‌ها مثل SQL Server کلاس‌های کاراکتری [abc] را هم پشتیبانی می‌کنند.',
        points: [
            '% (Percent) هر تعداد کاراکتر از صفر تا بی‌نهایت را نمایندگی می‌کند؛ \'A%\' یعنی شروع با A و \'%A\' یعنی پایان با A.',
            '_ (Underscore) دقیقاً یک کاراکتر را نمایندگی می‌کند؛ \'A_1\' با A و یک کاراکتر دلخواه و 1 تطبیق دارد.',
            'می‌توانید چند کاراکتر عام را در یک الگو ترکیب کنید: \'%a_\' هر متنی که حداقل دو کاراکتر داشته باشد، حرف a در جایگاه یکی‌مانده‌آخر و یک کاراکتر بعد از آن دارد.',
            'در SQL Server و Access براکت‌ها کلاس کاراکتر می‌سازند: [abc] یکی از حروف a، b یا c؛ [a-z] محدوده و [^abc] یا [!abc] نفی کلاس است. این قابلیت در MySQL، PostgreSQL و SQLite به صورت استاندارد پشتیبانی نمی‌شود.',
            'برای جستجوی خودِ % یا _ باید کاراکتر را با ESCAPE فرار دهید؛ مثلاً LIKE \'100\\%%\' ESCAPE \'\\\' یعنی رشته‌ای که با 100% شروع می‌شود.',
            'کاراکترهای عام فقط در LIKE معنی خاص دارند؛ در مقایسه تساوی مثل = \'%\'، درصد یک کاراکتر معمولی است.'
        ],
        table: {
            headers: ['الگو', 'تطبیق می‌دهد', 'تطبیق نمی‌دهد'],
            rows: [
                ['%', 'هر رشته‌ای حتی رشته خالی', '—'],
                ['A%', 'Ali, Amir, A', 'Sara, ali (در PostgreSQL)'],
                ['%z', 'Reza, Az', 'Sara'],
                ['_a_', 'Sara, Nima, Sad', 'Ali'],
                ['a_c', 'abc, adc', 'ac, abbc'],
                ['[AB]% (SQL Server)', 'Ali, Babak', 'Sara, Nima']
            ]
        },
        code: {
            caption: 'ترکیب درصد و زیرخط',
            lang: 'sql',
            source: `-- نام‌هایی که با A شروع می‌شوند و حداقل سه کاراکتر دارند
SELECT name
FROM customers
WHERE name LIKE 'A__%';

-- نام‌هایی که حرف دوم آن‌ها a است
SELECT name
FROM customers
WHERE name LIKE '_a%';

-- کد محصولاتی که با P شروع می‌شوند و 4 کاراکتر دارند
SELECT code
FROM products
WHERE code LIKE 'P___';`
        },
        extra: {
            caption: 'کلاس کاراکتر در SQL Server و فرار دادن کاراکتر عام',
            lang: 'sql',
            source: `-- SQL Server / Access: نام‌هایی که با A یا B شروع می‌شوند
SELECT name
FROM customers
WHERE name LIKE '[AB]%';

-- SQL Server: نام‌هایی که با A یا B شروع نمی‌شوند
SELECT name
FROM customers
WHERE name LIKE '[^AB]%';

-- جستجوی نام محصولاتی که شامل عبارت 50% هستند
SELECT name
FROM products
WHERE name LIKE '50\\%%' ESCAPE '\\';`
        },
        tip: 'در کدهای قابل حمل بین پایگاه‌داده‌ها فقط از % و _ استفاده کنید؛ کلاس‌های [abc] مخصوص SQL Server هستند و برای MySQL یا PostgreSQL باید از عبارات منظم یا چند شرط استفاده کنید.'
    },
    {
        id: 'sql-in',
        num: '23',
        title: 'SQL IN',
        group: 'SQL Filtering and Aliases',
        summary: 'عملگر IN بررسی می‌کند که آیا مقدار یک ستون با یکی از مقادیر فهرست یا نتیجه یک زیرپرس‌وجو برابر است. IN جایگزین کوتاه‌تری برای زنجیره‌ای از ORهاست.',
        points: [
            'ساختار: WHERE column IN (value1, value2, value3); اگر مقدار ستون با هر یک از مقادیر برابر باشد، شرط true است.',
            'IN می‌تواند به جای OR روی یک ستون استفاده شود: city IN (\'Tehran\', \'Shiraz\') معادل city = \'Tehran\' OR city = \'Shiraz\' است.',
            'IN با زیرپرس‌وجو هم کار می‌کند: WHERE customer_id IN (SELECT id FROM customers WHERE city = \'Tehran\'). زیرپرس‌وجو باید فقط یک ستون برگرداند.',
            'NOT IN برای «در فهرست نبودن» است، اما اگر فهرست یا زیرپرس‌وجوی NOT IN شامل NULL باشد، نتیجه می‌تواند برای همه ردیف‌ها UNKNOWN شود و خروجی خالی بماند.',
            'فهرست خالی IN () در برخی پایگاه‌داده‌ها خطای نحوی می‌دهد؛ اگر فهرست پویا است، در برنامه‌تان حالت خالی را جداگانه مدیریت کنید.',
            'IN معمولاً خواناتر از ORهای زیاد است، اما برای فهرست‌های بسیار بزرگ ممکن است محدودیت طول دستور یا کارایی ایجاد شود؛ در این موارد JOIN یا جدول موقت را بررسی کنید.'
        ],
        table: {
            headers: ['عبارت', 'معنی'],
            rows: [
                ['city IN (\'Tehran\', \'Shiraz\')', 'شهر تهران یا شیراز'],
                ['age IN (18, 20, 22)', 'سن دقیقاً یکی از این سه مقدار'],
                ['id NOT IN (1, 2, 3)', 'شناسه جزو این سه مقدار نیست'],
                ['status IN (\'paid\', \'pending\')', 'وضعیت پرداخت‌شده یا در انتظار'],
                ['customer_id IN (SELECT id FROM customers WHERE city = \'Tehran\')', 'سفارش‌های مشتریان تهران']
            ]
        },
        code: {
            caption: 'استفاده از IN با فهرست مقادیر',
            lang: 'sql',
            source: `SELECT name, city
FROM customers
WHERE city IN ('Tehran', 'Shiraz', 'Mashhad')
ORDER BY city, name;

SELECT id, amount, status
FROM orders
WHERE status IN ('paid', 'pending');`
        },
        extra: {
            caption: 'IN با زیرپرس‌وجو و خطر NOT IN با NULL',
            lang: 'sql',
            source: `SELECT id, customer_id, amount
FROM orders
WHERE customer_id IN (
    SELECT id FROM customers WHERE city = 'Tehran'
);

-- اگر ستون phone در نتیجه زیرپرس‌وجو NULL داشته باشد،
-- این پرس‌وجو ممکن است هیچ ردیفی برنگرداند:
SELECT name
FROM customers
WHERE phone NOT IN (
    SELECT phone FROM customers WHERE city = 'Shiraz'
);

-- جایگزین امن برای NOT IN با احتمال NULL:
SELECT c.name
FROM customers c
WHERE NOT EXISTS (
    SELECT 1
    FROM customers s
    WHERE s.city = 'Shiraz'
      AND s.phone = c.phone
);`
        },
        tip: 'اگر مقادیر IN از ورودی کاربر می‌آیند، تعداد و نوع آن‌ها را اعتبارسنجی کنید و به جای چسباندن مستقیم در متن SQL از پارامتر یا Prepared Statement استفاده کنید.'
    },
    {
        id: 'sql-between',
        num: '24',
        title: 'SQL BETWEEN',
        group: 'SQL Filtering and Aliases',
        summary: 'عملگر BETWEEN بررسی می‌کند که مقدار یک ستون در یک بازه باشد. این بازه در دو سر شامل مقدار شروع و پایان است و برای اعداد و تاریخ‌ها کاربرد زیادی دارد.',
        points: [
            'ساختار: WHERE column BETWEEN value1 AND value2; معادل column >= value1 AND column <= value2 است؛ یعنی هر دو مرز شامل می‌شوند.',
            'BETWEEN برای اعداد، تاریخ‌ها و حتی رشته‌ها (بر اساس ترتیب Collation) کار می‌کند، اما برای تاریخ‌ها و زمان‌ها باید مراقب نوع داده و ساعت روز باشید.',
            'اگر value1 بزرگ‌تر از value2 باشد، BETWEEN هیچ ردیفی برنمی‌گرداند؛ همیشه مقدار کوچک‌تر را اول بنویسید.',
            'NOT BETWEEN ردیف‌های بیرون بازه را برمی‌گرداند؛ ردیف‌هایی که مقدار NULL دارند در هیچ‌کدام از BETWEEN و NOT BETWEEN انتخاب نمی‌شوند.',
            'برای ستون‌های تاریخ-زمان (DATETIME/TIMESTAMP)، استفاده از BETWEEN \'2026-01-01\' AND \'2026-01-31\' ممکن است رکوردهای ساعت‌های بعدازظهر روز آخر را از دست بدهد؛ بهتر است بازه نیم‌باز بنویسید: >= \'2026-01-01\' AND < \'2026-02-01\'.',
            'BETWEEN معمولاً می‌تواند از ایندکس استفاده کند و جایگزین خواناتری برای دو شرط مقایسه‌ای است.'
        ],
        table: {
            headers: ['عبارت', 'معادل', 'نکته'],
            rows: [
                ['age BETWEEN 18 AND 30', 'age >= 18 AND age <= 30', 'هر دو مرز شامل'],
                ['age NOT BETWEEN 18 AND 30', 'age < 18 OR age > 30', 'NULLها انتخاب نمی‌شوند'],
                ['amount BETWEEN 1000 AND 5000', 'amount >= 1000 AND amount <= 5000', 'مقادیر اعشاری هم پوشش داده می‌شوند'],
                ['order_date >= \'2026-01-01\' AND order_date < \'2026-02-01\'', 'همه لحظه‌های دی ۱۴۰۴', 'برای DATETIME دقیق‌تر است']
            ]
        },
        code: {
            caption: 'فیلتر بازه سنی و مبلغ سفارش',
            lang: 'sql',
            source: `SELECT name, age
FROM customers
WHERE age BETWEEN 18 AND 30
ORDER BY age;

SELECT id, amount
FROM orders
WHERE amount BETWEEN 100000 AND 500000;`
        },
        extra: {
            caption: 'بازه تاریخ و جایگزین نیم‌باز برای DATETIME',
            lang: 'sql',
            source: `-- سفارش‌های سال ۲۰۲۶ (برای ستون DATE)
SELECT id, order_date, amount
FROM orders
WHERE order_date BETWEEN '2026-01-01' AND '2026-12-31';

-- دقیق‌تر برای ستون TIMESTAMP: شروع ژانویه تا پیش از شروع فوریه
SELECT id, order_date, amount
FROM orders
WHERE order_date >= '2026-01-01'
  AND order_date < '2026-02-01';`
        },
        tip: 'برای تاریخ-زمان، مرز پایان را روز بعد و با عملگر کوچک‌تر (<) بگیرید؛ BETWEEN با تاریخ پایان معمولاً رکوردهای بعد از ساعت 00:00 همان روز را حذف می‌کند.'
    },
    {
        id: 'sql-aliases',
        num: '25',
        title: 'SQL Aliases',
        group: 'SQL Filtering and Aliases',
        summary: 'نام مستعار (Alias) یک نام موقت و خوانا برای ستون یا جدول است. برای ستون‌ها ظاهر خروجی و نام ستون‌های محاسباتی را بهتر می‌کند و برای جدول‌ها نوشتن JOINهای کوتاه و خوانا را ممکن می‌سازد.',
        points: [
            'ساختار نام مستعار ستون: SELECT column_name AS alias_name FROM table; کلمه AS اختیاری است و می‌توان آن را حذف کرد، اما نوشتنش خوانایی را بیشتر می‌کند.',
            'نام مستعار ستون فقط در خروجی همان پرس‌وجو و در برخی بندها مثل ORDER BY و GROUP BY قابل استفاده است؛ معمولاً نمی‌توان از آن در WHERE استفاده کرد چون WHERE قبل از SELECT اجرا می‌شود.',
            'نام مستعار جدول: FROM customers AS c; بعد از آن می‌توانید به ستون‌ها با c.name ارجاع دهید. اگر Alias بدهید، در بیشتر پایگاه‌داده‌ها باید از همان Alias استفاده کنید نه نام اصلی جدول.',
            'برای نام‌های دارای فاصله یا کلمات رزروشده، Alias را با نقل‌قول دوگانه استاندارد، بک‌تیک در MySQL یا براکت در SQL Server بنویسید؛ نقل‌قول تک برای رشته است نه نام مستعار.',
            'در JOINها همیشه از Alias کوتاه برای جدول‌ها استفاده کنید تا ستون‌های مشترک مثل id مبهم نشوند و شرط اتصال خواناتر شود.',
            'Alias دائمی نیست و فقط در طول اجرای همان پرس‌وجو معتبر است؛ برای تغییر نام واقعی ستون یا جدول باید از ALTER TABLE استفاده کنید.'
        ],
        table: {
            headers: ['نوع Alias', 'نمونه', 'کاربرد'],
            rows: [
                ['ستون با AS', 'SELECT name AS customer_name FROM customers;', 'نام‌گذاری خروجی'],
                ['ستون بدون AS', 'SELECT name customer_name FROM customers;', 'کوتاه اما کمتر خوانا'],
                ['عبارت محاسباتی', 'SELECT price * 1.10 AS price_with_tax FROM products;', 'نام‌گذاری ستون محاسبه‌شده'],
                ['جدول', 'FROM customers AS c', 'ارجاع کوتاه c.name'],
                ['نام دارای فاصله', 'SELECT name AS "Customer Name" FROM customers;', 'نقل‌قول شناسه']
            ]
        },
        code: {
            caption: 'نام مستعار ستون و جدول',
            lang: 'sql',
            source: `SELECT name AS customer_name,
       city AS customer_city,
       age AS customer_age
FROM customers AS c
WHERE c.city = 'Tehran'
ORDER BY customer_age DESC;`
        },
        extra: {
            caption: 'Alias در JOIN و عبارت‌های محاسباتی',
            lang: 'sql',
            source: `SELECT c.name AS customer_name,
       o.id AS order_id,
       o.amount AS order_amount
FROM customers AS c
INNER JOIN orders AS o ON o.customer_id = c.id
ORDER BY o.amount DESC;

SELECT name AS "Product Name",
       price * 1.10 AS "Price With Tax"
FROM products;`
        },
        tip: 'برای جدول‌ها Alias کوتاه و معنادار انتخاب کنید (c برای customers، o برای orders) و در همه بخش‌های پرس‌وجو همان Alias را به کار ببرید.'
    }
);
