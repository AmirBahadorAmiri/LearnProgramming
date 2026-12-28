COURSE_LESSONS.push(
    {
        id: 'sql-mysql-functions',
        num: '149',
        title: 'MySQL Functions',
        group: 'SQL Function References',
        summary: 'توابع داخلی MySQL ابزارهای آمادهٔ سمت سرور برای کار با رشته‌ها، اعداد، تاریخ و زمان، مقادیر NULL، کنترل جریان، JSON و تجمیع هستند. این توابع در SELECT، WHERE، ORDER BY و UPDATE قابل استفاده‌اند و نام برخی از آن‌ها (مثل IFNULL، DATE_FORMAT و DATE_ADD) بین پایگاه‌داده‌ها یکتا نیست.',
        points: [
            'توابع رشته‌ای: CONCAT(s1, s2, ...) و CONCAT_WS(sep, s1, ...)، LENGTH/LOWER/UPPER، TRIM/LTRIM/RTRIM، SUBSTRING(str, pos, len) یا SUBSTR، LEFT/RIGHT، REPLACE، INSTR، LOCATE، LPAD/RPAD و REGEXP_REPLACE در MySQL 8.0+.',
            'توابع عددی و کنترل جریان: ROUND(x, d)، TRUNCATE(x, d)، CEIL/CEILING، FLOOR، ABS، MOD، POWER، SQRT، RAND؛ IF(cond, a, b)، IFNULL(a, b)، NULLIF(a, b)، COALESCE(...) و CASE WHEN ... THEN ... END.',
            'توابع تاریخ و زمان: CURDATE()/CURRENT_DATE، NOW()/CURRENT_TIMESTAMP، CURTIME()، DATE(order_date)، YEAR/MONTH/DAY، HOUR/MINUTE/SECOND، DATE_FORMAT(d, \'%Y-%m\')، STR_TO_DATE(str, fmt)، DATE_ADD/DATE_SUB(d, INTERVAL n unit)، DATEDIFF(d1, d2)، TIMESTAMPDIFF(unit, d1, d2) و UNIX_TIMESTAMP/FROM_UNIXTIME.',
            'توابع تبدیل و تجمیع: CAST(x AS type) و CONVERT(x, type)؛ GROUP_CONCAT(col ORDER BY col SEPARATOR \', \') برای چسباندن مقدارهای یک گروه و JSON_ARRAYAGG/JSON_OBJECTAGG (MySQL 5.7.22+)؛ COUNT/SUM/AVG/MIN/MAX توابع تجمعی هستند و با GROUP BY/HAVING می‌آیند.',
            'توابع JSON در MySQL 5.7+: JSON_EXTRACT(doc, \'$.key\') یا عملگر -> و ->>، JSON_UNQUOTE، JSON_OBJECT، JSON_ARRAY، JSON_CONTAINS و JSON_TABLE (MySQL 8.0+)؛ نوع دادهٔ JSON در MySQL ذخیره‌سازی باینری بهینه دارد اما اعتبارسنجی ساختار را خودتان باید با CHECK/برنامه انجام دهید.',
            'نکتهٔ کارایی: اعمال تابع روی ستون ایندکس‌دار در WHERE (مثل WHERE YEAR(order_date) = 2026) معمولاً جلوی استفاده از ایندکس را می‌گیرد؛ به‌جای آن شرط بازه‌ای بنویسید: order_date >= \'2026-01-01\' AND order_date < \'2027-01-01\'.'
        ],
        table: {
            headers: ['دسته', 'توابع پرکاربرد MySQL', 'نکته'],
            rows: [
                ['رشته', 'CONCAT, CONCAT_WS, LENGTH, SUBSTRING, TRIM, REPLACE, GROUP_CONCAT', 'SUBSTRING با ایندکس ۱ شروع می‌شود'],
                ['عدد', 'ROUND, TRUNCATE, CEIL, FLOOR, ABS, MOD, POWER', 'ROUND گرد می‌کند، TRUNCATE فقط می‌بُرد'],
                ['تاریخ', 'NOW, CURDATE, DATE_FORMAT, STR_TO_DATE, DATE_ADD, DATE_SUB, DATEDIFF, TIMESTAMPDIFF', 'بازه‌ها با INTERVAL n DAY/MONTH/YEAR'],
                ['NULL / شرط', 'IFNULL, NULLIF, COALESCE, IF, CASE', 'COALESCE استانداردتر است'],
                ['تبدیل', 'CAST, CONVERT', 'CONVERT شکل‌های اضافه دارد'],
                ['تجمیع', 'COUNT, SUM, AVG, MIN, MAX, GROUP_CONCAT', 'همراه GROUP BY/HAVING'],
                ['JSON', 'JSON_EXTRACT, JSON_UNQUOTE, JSON_OBJECT, JSON_ARRAY, JSON_TABLE', 'MySQL 5.7+/8.0+']
            ]
        },
        code: {
            caption: 'گزارش ماهانه و پاک‌سازی رشته‌ها با توابع MySQL',
            lang: 'sql',
            source: `SELECT c.city,
       DATE_FORMAT(o.order_date, '%Y-%m') AS sales_month,
       COUNT(*) AS order_count,
       SUM(o.amount) AS total_sales,
       ROUND(AVG(o.amount), 0) AS avg_sales
FROM orders AS o
JOIN customers AS c ON c.id = o.customer_id
WHERE o.status = 'paid'
  AND o.order_date >= '2026-01-01'
  AND o.order_date < '2027-01-01'
GROUP BY c.city, DATE_FORMAT(o.order_date, '%Y-%m')
ORDER BY sales_month, total_sales DESC;

SELECT id,
       UPPER(TRIM(name)) AS clean_name,
       IFNULL(phone, 'ثبت نشده') AS phone_display,
       CONCAT_WS(' - ', city, IFNULL(phone, 'بدون تلفن')) AS label
FROM customers;`
        },
        extra: {
            caption: 'تاریخ، NULL، تجمیع و JSON در MySQL',
            lang: 'sql',
            source: `-- تفاوت روزها و افزودن بازه
SELECT id,
       order_date,
       DATEDIFF(CURDATE(), order_date) AS days_since_order,
       DATE_ADD(order_date, INTERVAL 7 DAY) AS delivery_due
FROM orders
WHERE order_date >= DATE_SUB(CURDATE(), INTERVAL 30 DAY);

-- یک ردیف برای هر مشتری با فهرست محصولات
SELECT o.customer_id,
       COUNT(*) AS orders_count,
       GROUP_CONCAT(DISTINCT o.id ORDER BY o.id SEPARATOR ',') AS order_ids
FROM orders AS o
WHERE o.status = 'paid'
GROUP BY o.customer_id;

-- استفاده از JSON
SELECT id,
       JSON_UNQUOTE(JSON_EXTRACT(metadata, '$.source')) AS source,
       JSON_UNQUOTE(metadata ->> '$.campaign') AS campaign
FROM orders
WHERE JSON_CONTAINS(metadata, '"instagram"', '$.source');`
        },
        tip: 'نام توابع MySQL را با MySQL 8.0+ و مستندات همان نسخه بررسی کنید؛ برای کد قابل‌حمل بین موتورها تا حد امکان از COALESCE، CAST، CASE و CURRENT_TIMESTAMP استاندارد استفاده کنید و تفاوت‌های IFNULL/DATE_FORMAT/DATE_ADD را در لایهٔ دسترسی داده متمرکز کنید.'
    },
    {
        id: 'sql-sql-server-functions',
        num: '150',
        title: 'SQL Server Functions',
        group: 'SQL Function References',
        summary: 'توابع داخلی SQL Server (T-SQL) برای کار با رشته‌ها، تاریخ و زمان، اعداد، NULL، تبدیل نوع و داده‌های ساختاریافته استفاده می‌شوند. نام برخی توابع با MySQL متفاوت است: LEN به‌جای LENGTH، GETDATE() به‌جای NOW()، ISNULL به‌جای IFNULL، DATEADD/DATEDIFF و CONVERT.',
        points: [
            'توابع رشته‌ای: LEN(s) (فاصله‌های انتهایی را نمی‌شمارد)، DATALENGTH(s)، LEFT/RIGHT، SUBSTRING(s, start, len) با شروع از ۱، CHARINDEX(sub, s)، REPLACE(s, old, new)، TRIM/LTRIM/RTRIM (TRIM از SQL Server 2017)، CONCAT و CONCAT_WS، UPPER/LOWER، STRING_AGG(col, \',\') در SQL Server 2017+ و FORMAT(value, \'format\') برای خروجی رشته‌ای.',
            'توابع تاریخ و زمان: GETDATE()، SYSDATETIME()، SYSUTCDATETIME()، CURRENT_TIMESTAMP، CAST(GETDATE() AS date)، YEAR/MONTH/DAY، DATEPART(part, d)، DATENAME(part, d)، DATEADD(day, 7, d)، DATEDIFF(day, d1, d2)، EOMONTH(d)، DATEFROMPARTS(y, m, d) و SWITCHOFFSET/TODATETIMEOFFSET برای منطقهٔ زمانی.',
            'توابع عددی: ROUND(x, d)، CEILING(x)، FLOOR(x)، ABS(x)، POWER(x, y)، SQRT(x)، SQUARE(x)، SIGN(x)، RAND() و LOG/LOG10؛ برای اعداد اعشاری دقیق (مالی) از DECIMAL/NUMERIC و ROUND استفاده کنید نه FLOAT.',
            'NULL و شرطی: ISNULL(a, b) (فقط دو آرگومان و نوع خروجی را از آرگومان اول می‌گیرد؛ در SQL Server 2012+ بهتر است COALESCE یا CASE استفاده شود)، COALESCE، NULLIF، IIF(cond, a, b) (2012+)، CHOOSE(index, v1, v2, ...) و CASE WHEN ... THEN ... END.',
            'تبدیل نوع: CAST(x AS type) استاندارد؛ CONVERT(type, x [, style]) با Style برای تاریخ/عدد؛ TRY_CAST و TRY_CONVERT (2012+) در صورت شکست به‌جای خطا NULL برمی‌گردانند؛ PARSE و TRY_PARSE برای تبدیل رشته با Culture؛ FORMAT(value, format, culture) برای نمایش.',
            'تجمیع و پنجره‌ای: COUNT/SUM/AVG/MIN/MAX/COUNT_BIG؛ STRING_AGG؛ ROW_NUMBER() OVER (...)، RANK()/DENSE_RANK()، LAG/LEAD، FIRST_VALUE/LAST_VALUE و توابع تجمعی OVER (PARTITION BY ...)؛ در SQL Server 2016+ از JSON_VALUE/JSON_QUERY/FOR JSON و OPENJSON برای JSON استفاده کنید.'
        ],
        table: {
            headers: ['دسته', 'توابع پرکاربرد SQL Server', 'نکته'],
            rows: [
                ['رشته', 'LEN, SUBSTRING, CHARINDEX, REPLACE, CONCAT, CONCAT_WS, TRIM, STRING_AGG', 'LEN فاصله‌های انتهایی را نادیده می‌گیرد'],
                ['تاریخ', 'GETDATE, SYSDATETIME, DATEADD, DATEDIFF, DATEPART, EOMONTH, CAST(... AS date)', 'DATEADD(day, n, d) / DATEDIFF(day, d1, d2)'],
                ['عدد', 'ROUND, CEILING, FLOOR, ABS, POWER, SIGN, RAND', 'برای پول از DECIMAL استفاده کنید'],
                ['NULL / شرط', 'ISNULL, COALESCE, NULLIF, IIF, CHOOSE, CASE', 'IIF از 2012+؛ ISNULL فقط دو آرگومان'],
                ['تبدیل', 'CAST, CONVERT, TRY_CAST, TRY_CONVERT, PARSE, FORMAT', 'TRY_* در خطا NULL می‌دهد'],
                ['تجمیع و پنجره', 'COUNT, SUM, AVG, STRING_AGG, ROW_NUMBER, RANK, LAG, LEAD', 'OVER (PARTITION BY ... ORDER BY ...)'],
                ['JSON', 'JSON_VALUE, JSON_QUERY, OPENJSON, FOR JSON', 'SQL Server 2016+']
            ]
        },
        code: {
            caption: 'گزارش ماهانه با توابع SQL Server',
            lang: 'sql',
            source: `SELECT c.city,
       DATEFROMPARTS(YEAR(o.order_date), MONTH(o.order_date), 1) AS sales_month,
       COUNT(*) AS order_count,
       SUM(o.amount) AS total_sales,
       AVG(o.amount) AS avg_sales
FROM dbo.orders AS o
JOIN dbo.customers AS c ON c.id = o.customer_id
WHERE o.status = 'paid'
  AND o.order_date >= '2026-01-01'
  AND o.order_date < '2027-01-01'
GROUP BY c.city, DATEFROMPARTS(YEAR(o.order_date), MONTH(o.order_date), 1)
ORDER BY sales_month, total_sales DESC;

SELECT id,
       UPPER(TRIM(name)) AS clean_name,
       ISNULL(phone, N'ثبت نشده') AS phone_display,
       CONCAT(city, N' - ', ISNULL(phone, N'بدون تلفن')) AS label
FROM dbo.customers;`
        },
        extra: {
            caption: 'تاریخ، تبدیل امن، تجمیع رشته‌ای و JSON در SQL Server',
            lang: 'sql',
            source: `SELECT id,
       order_date,
       DATEDIFF(day, order_date, CAST(GETDATE() AS date)) AS days_since_order,
       DATEADD(day, 7, order_date) AS delivery_due,
       EOMONTH(order_date) AS end_of_month
FROM dbo.orders
WHERE order_date >= DATEADD(day, -30, CAST(GETDATE() AS date));

-- فهرست سفارش‌های هر مشتری در یک ستون (SQL Server 2017+)
SELECT customer_id,
       STRING_AGG(CAST(id AS VARCHAR(20)), ',') WITHIN GROUP (ORDER BY id) AS order_ids
FROM dbo.orders
WHERE status = 'paid'
GROUP BY customer_id;

-- تبدیل امن و استخراج JSON
SELECT TRY_CONVERT(DECIMAL(12, 2), 'not-a-number') AS safe_number;

SELECT id,
       JSON_VALUE(metadata, '$.source') AS source,
       JSON_QUERY(metadata, '$.tags') AS tags
FROM dbo.orders
WHERE JSON_VALUE(metadata, '$.source') = 'instagram';`
        },
        tip: 'در SQL Server همیشه نوع رشته‌های یونیکد را NVARCHAR و پیشوند N\'...\' را برای متن فارسی به کار ببرید، برای تبدیل ورودی نامطمئن از TRY_CAST/TRY_CONVERT استفاده کنید و به خاطر داشته باشید LEN فاصله‌های انتهایی را نمی‌شمارد؛ برای مقایسهٔ دقیق طول از DATALENGTH یا LEN(col + \'.\') کمک بگیرید.'
    },
    {
        id: 'sql-ms-access-functions',
        num: '151',
        title: 'MS Access Functions',
        group: 'SQL Function References',
        summary: 'Microsoft Access توابع داخلی مخصوص خود را در پرس‌وجوها و فرم‌ها/گزارش‌ها دارد که برای کار با رشته‌ها، تاریخ، اعداد، NULL و محاسبهٔ شرطی به کار می‌روند. سینتکس Access با T-SQL فرق دارد: الحاق رشته با &، محدودکردن تعداد ردیف با TOP، و تاریخ‌ها داخل #... # نوشته می‌شوند.',
        points: [
            'توابع رشته‌ای: Left(s, n)، Right(s, n)، Mid(s, start, len)، Len(s)، Trim/LTrim/RTrim، InStr(start, s1, s2)، Replace(s, old, new)، UCase/LCase، Space(n)، String(n, char) و StrConv؛ برای الحاق از & استفاده کنید (مثلاً [city] & \' - \' & [name]) چون + با NULL مشکل دارد.',
            'توابع تاریخ و زمان: Date() (تاریخ امروز)، Now() (تاریخ و زمان فعلی)، Time()، DateAdd(interval, n, date)، DateDiff(interval, d1, d2)، DatePart(interval, date)، Year/Month/Day، Weekday، Hour/Minute/Second و Format(date, \'yyyy-mm\')؛ حرف‌های بازه مثل "d"، "m"، "yyyy"، "q"، "w" و "h" هستند.',
            'توابع عددی و تبدیل: Int(x) (بُرش به پایین)، Fix(x) (بُرش به سمت صفر)، Round(x, d)، Abs(x)، Sgn(x)، Sqr(x)، Exp(x)، Log(x)، Val(text) (استخراج عدد از رشته)، Str(number)، CStr/CInt/CLng/CDbl/CDate/CCur برای تبدیل نوع.',
            'NULL و شرطی: Nz(value, replacement) معادل IFNULL/COALESCE برای دو مقدار؛ IsNull(expr)؛ IIf(cond, truepart, falsepart) برای شرط ساده؛ Switch(c1, v1, c2, v2, ...) برای چند شرط؛ Choose(index, v1, v2, ...)؛ در Access نیز عبارت‌های CASE پشتیبانی نمی‌شوند و به‌جای آن از IIf/Switch استفاده می‌شود.',
            'توابع دامنه‌ای (Domain Aggregate) مخصوص Access: DLookup(field, table, criteria) برای خواندن یک مقدار، DSum/DCount/DMin/DMax/DAvg برای محاسبه روی مجموعه رکوردها، DFirst/DLast؛ این توابع در پرس‌وجو/فرم/گزارش کار می‌کنند اما در موتورهای دیگر SQL وجود ندارند و برای داده‌های بزرگ کند هستند.',
            'تفاوت‌های مهم Access: تاریخ‌ها با # نوشته می‌شوند (#2026-01-15#)، نام جدول/ستون با فاصله یا کلمهٔ رزروشده در [] قرار می‌گیرد، TOP به‌جای LIMIT (SELECT TOP 10 ...)، و Access در پشت صحنه از موتور ACE/Jet استفاده می‌کند؛ اگر داده در SQL Server است، از توابع T-SQL استفاده کنید نه توابع Access.'
        ],
        table: {
            headers: ['دسته', 'توابع پرکاربرد Access', 'نکته'],
            rows: [
                ['رشته', 'Left, Right, Mid, Len, Trim, InStr, Replace, UCase, LCase', 'الحاق با & انجام دهید'],
                ['تاریخ', 'Date(), Now(), DateAdd, DateDiff, DatePart, Year, Month, Format', 'بازه‌ها با رشتهٔ "d", "m", "yyyy"'],
                ['عدد', 'Int, Fix, Round, Abs, Sgn, Val, Str', 'Int به پایین، Fix به سمت صفر'],
                ['NULL / شرط', 'Nz, IsNull, IIf, Switch, Choose', 'در Access CASE وجود ندارد'],
                ['دامنه‌ای', 'DLookup, DSum, DCount, DMin, DMax, DAvg', 'فقط در Access؛ در SQL Server معادل ندارد'],
                ['محدودکردن ردیف', 'SELECT TOP 10 ...', 'به‌جای LIMIT'],
                ['تاریخ ثابت', '#2026-01-15#', 'محدوده با # شروع و تمام می‌شود']
            ]
        },
        code: {
            caption: 'گزارش و پاک‌سازی داده با توابع Access',
            lang: 'sql',
            source: `SELECT UCase(Trim([name])) AS clean_name,
       [city] & ' - ' & Nz([phone], 'بدون تلفن') AS label,
       IIf([age] >= 18, 'بزرگسال', 'کودک') AS age_group
FROM customers
WHERE [city] = 'Tehran';

SELECT TOP 10 [id], [amount], [order_date]
FROM orders
WHERE [status] = 'paid'
ORDER BY [amount] DESC;`
        },
        extra: {
            caption: 'تاریخ، NULL، شرط چندگانه و توابع دامنه‌ای در Access',
            lang: 'sql',
            source: `-- بازهٔ تاریخ و قالب‌بندی
SELECT [id],
       [order_date],
       DateDiff('d', [order_date], Date()) AS days_since_order,
       DateAdd('d', 7, [order_date]) AS delivery_due,
       Format([order_date], 'yyyy-mm') AS sales_month
FROM orders
WHERE [order_date] >= #2026-01-01#;

-- شرط چندگانه با Switch
SELECT [id],
       [amount],
       Switch([amount] >= 10000000, 'vip',
              [amount] >= 1000000, 'regular',
              True, 'small') AS customer_group
FROM orders;

-- توابع دامنه‌ای (فقط در Access)
SELECT [id],
       DCount('*', 'orders', 'customer_id = ' & [id]) AS order_count,
       DSum('amount', 'orders', 'customer_id = ' & [id] & ' AND status = ''paid''') AS total_paid
FROM customers;`
        },
        tip: 'Access برای پایگاه‌داده‌های کوچک تا متوسط و فرم‌های سریع مناسب است، اما برای همکاری چندکاربره، داده‌های بزرگ و امنیت جدی‌تر به SQL Server مهاجرت کنید؛ در کد Access هم از Nz به‌جای مقایسهٔ مستقیم NULL و از پارامترهای Query برای ورودی کاربر استفاده کنید تا SQL Injection رخ ندهد.'
    }
);
