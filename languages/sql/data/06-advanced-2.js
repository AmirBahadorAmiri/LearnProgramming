COURSE_LESSONS.push(
    {
        id: 'sql-case',
        num: '41',
        title: 'SQL CASE',
        group: 'SQL Grouping and Advanced Queries',
        summary: 'عبارت CASE امکان شرط‌گذاری درون پرس‌وجو را فراهم می‌کند؛ مثل if/else در زبان‌های برنامه‌نویسی. می‌توانید بر اساس شرط‌ها مقدار، برچسب یا محاسبه متفاوتی تولید کنید.',
        points: [
            'دو شکل اصلی دارد: CASE جستجوپذیر (Searched) مثل CASE WHEN amount >= 1000000 THEN \'large\' ELSE \'small\' END و CASE ساده مثل CASE status WHEN \'paid\' THEN \'پرداخت‌شده\' ELSE \'سایر\' END.',
            'شرط‌ها به ترتیب بررسی می‌شوند و اولین WHEN که true باشد انتخاب می‌شود؛ بنابراین ترتیب WHENها مهم است.',
            'بند ELSE اختیاری است؛ اگر هیچ شرطی برقرار نباشد و ELSE نباشد، نتیجه NULL می‌شود.',
            'همه شاخه‌های THEN و ELSE باید نوع داده سازگار یا قابل تبدیل برگردانند تا ستون خروجی نوع مشخصی داشته باشد.',
            'CASE را می‌توان در SELECT، WHERE، ORDER BY، GROUP BY و داخل توابع تجمعی به کار برد؛ ترکیب CASE با SUM برای گزارش‌های شرطی بسیار رایج است.',
            'در CASE ساده، اگر مقدار مورد بررسی NULL باشد، WHEN NULL هرگز تطبیق نمی‌کند؛ برای مدیریت NULL از شکل جستجوپذیر با WHEN column IS NULL استفاده کنید.',
            'CASE یک عبارت است نه دستور کنترلی؛ نمی‌تواند چند دستور SQL مثل INSERT یا UPDATE را اجرا کند.'
        ],
        table: {
            headers: ['شکل', 'ساختار', 'کاربرد'],
            rows: [
                ['CASE ساده', 'CASE column WHEN value1 THEN result1 ELSE result2 END', 'تطبیق مقدار با فهرست ثابت'],
                ['CASE جستجوپذیر', 'CASE WHEN condition THEN result ELSE result END', 'شرط‌های پیچیده و مقایسه‌ها'],
                ['بدون ELSE', 'CASE WHEN ... THEN ... END', 'در نبود تطبیق NULL برمی‌گرداند'],
                ['داخل تجمیع', 'SUM(CASE WHEN status = \'paid\' THEN amount ELSE 0 END)', 'جمع شرطی'],
                ['در ORDER BY', 'ORDER BY CASE WHEN priority = \'high\' THEN 1 ELSE 2 END', 'ترتیب سفارشی']
            ]
        },
        code: {
            caption: 'دسته‌بندی سفارش‌ها بر اساس مبلغ و وضعیت',
            lang: 'sql',
            source: `SELECT id,
       amount,
       status,
       CASE
           WHEN amount >= 1000000 THEN 'large'
           WHEN amount >= 500000 THEN 'medium'
           ELSE 'small'
       END AS order_size,
       CASE status
           WHEN 'paid' THEN 'پرداخت‌شده'
           WHEN 'pending' THEN 'در انتظار'
           WHEN 'cancelled' THEN 'لغوشده'
           ELSE 'نامشخص'
       END AS status_fa
FROM orders
ORDER BY amount DESC;`
        },
        extra: {
            caption: 'جمع شرطی با CASE داخل SUM',
            lang: 'sql',
            source: `SELECT
    SUM(CASE WHEN status = 'paid' THEN amount ELSE 0 END) AS paid_total,
    SUM(CASE WHEN status = 'pending' THEN amount ELSE 0 END) AS pending_total,
    SUM(CASE WHEN status = 'cancelled' THEN amount ELSE 0 END) AS cancelled_total,
    COUNT(CASE WHEN status = 'paid' THEN 1 END) AS paid_order_count
FROM orders;`
        },
        tip: 'برای جمع شرطی، ELSE 0 را فراموش نکنید یا به جای آن از SUM(CASE WHEN ... THEN amount END) استفاده کنید؛ دومی ردیف‌های غیرمنطبق را NULL می‌کند و SUM آن‌ها را نادیده می‌گیرد.'
    },
    {
        id: 'sql-null-functions',
        num: '42',
        title: 'SQL NULL Functions',
        group: 'SQL Grouping and Advanced Queries',
        summary: 'توابع NULL برای جایگزین‌کردن، تبدیل یا مدیریت مقادیر NULL ساخته شده‌اند. COALESCE و NULLIF استاندارد هستند و هر پایگاه‌داده نیز تابع اختصاصی خود مثل ISNULL، IFNULL یا NVL دارد.',
        points: [
            'COALESCE(value1, value2, ...) اولین مقدار غیرNULL را برمی‌گرداند؛ اگر همه NULL باشند، NULL برمی‌گرداند. این تابع استاندارد SQL است و در MySQL، PostgreSQL، SQL Server، Oracle و SQLite پشتیبانی می‌شود.',
            'NULLIF(value1, value2) اگر دو مقدار برابر باشند NULL برمی‌گرداند و در غیر این صورت value1 را برمی‌گرداند؛ برای جلوگیری از تقسیم بر صفر بسیار مفید است.',
            'در SQL Server تابع ISNULL(value, replacement) فقط دو آرگومان دارد و جایگزین را برمی‌گرداند؛ در MySQL تابع ISNULL(value) فقط 0 یا 1 برمی‌گرداند و برای جایگزینی مقدار باید از IFNULL(value, replacement) استفاده کرد.',
            'در Oracle تابع NVL(value, replacement) و در SQLite و MySQL تابع IFNULL(value, replacement) رایج است؛ COALESCE معمولاً جایگزین قابل‌حمل‌تری برای همه آن‌هاست.',
            'COALESCE را می‌توان معادل CASE WHEN value1 IS NOT NULL THEN value1 WHEN value2 IS NOT NULL THEN value2 ... END دانست و می‌تواند چند ستون یا مقدار fallback را بررسی کند.',
            'این توابع مقدار ذخیره‌شده در جدول را تغییر نمی‌دهند و فقط روی خروجی پرس‌وجو اثر می‌گذارند؛ برای اصلاح دائمی داده باید UPDATE انجام دهید.',
            'در COALESCE بهتر است همه آرگومان‌ها نوع سازگار داشته باشند؛ در غیر این صورت پایگاه‌داده ممکن است تبدیل نوع انجام دهد یا خطا بدهد.'
        ],
        table: {
            headers: ['پایگاه‌داده', 'جایگزینی NULL', 'توضیح'],
            rows: [
                ['استاندارد SQL', 'COALESCE(a, b, ...)', 'اولین مقدار غیرNULL'],
                ['SQL Server', 'ISNULL(a, b)', 'فقط دو آرگومان'],
                ['MySQL / SQLite', 'IFNULL(a, b)', 'جایگزین دوآرگومانی'],
                ['Oracle', 'NVL(a, b)', 'جایگزین دوآرگومانی'],
                ['همه', 'NULLIF(a, b)', 'اگر a = b باشد NULL برمی‌گرداند']
            ]
        },
        code: {
            caption: 'نمایش مقدار جایگزین برای تلفن و ایمیل خالی',
            lang: 'sql',
            source: `SELECT name,
       COALESCE(phone, 'ثبت نشده') AS phone_display,
       COALESCE(email, phone, 'راه ارتباطی ثبت نشده') AS contact
FROM customers
ORDER BY name;`
        },
        extra: {
            caption: 'NULLIF برای جلوگیری از تقسیم بر صفر',
            lang: 'sql',
            source: `SELECT name,
       NULLIF(phone, '') AS phone_without_empty_string
FROM customers;

SELECT order_id,
       product_id,
       quantity,
       unit_price * quantity AS line_total,
       (unit_price * quantity) / NULLIF(quantity, 0) AS unit_price_check
FROM order_items;

-- SQL Server
-- SELECT ISNULL(phone, 'ثبت نشده') AS phone_display FROM customers;

-- MySQL / SQLite
-- SELECT IFNULL(phone, 'ثبت نشده') AS phone_display FROM customers;`
        },
        tip: 'COALESCE اولین مقدار غیرNULL را انتخاب می‌کند، پس ترتیب آرگومان‌ها را بر اساس اولویت نمایش تنظیم کنید؛ مثلاً اول phone بعد email بعد متن پیش‌فرض.'
    },
    {
        id: 'sql-stored-procedures',
        num: '43',
        title: 'SQL Stored Procedures',
        group: 'SQL Grouping and Advanced Queries',
        summary: 'Stored Procedure یک برنامه SQL است که با نام مشخص در پایگاه‌داده ذخیره می‌شود و می‌توان آن را با پارامترهای ورودی/خروجی فراخوانی کرد. برای متمرکزکردن منطق داده و کنترل دسترسی کاربرد دارد.',
        points: [
            'مزایا: یک بار نوشتن و چند بار فراخوانی، کاهش رفت‌وبرگشت شبکه (چند دستور در یک فراخوانی)، کنترل مجوزها بدون دادن دسترسی مستقیم به جدول‌ها و امکان استفاده از تراکنش و منطق شرطی.',
            'معایب: وابستگی به لهجه پایگاه‌داده، سخت‌تر شدن نسخه‌بندی و تست در مقایسه با کد برنامه، و ریسک پیچیدگی زیاد در رویه‌های غول‌آسا؛ منطق کسب‌وکار را بیش از حد داخل دیتابیس قرار ندهید.',
            'ساختار در MySQL: CREATE PROCEDURE name(IN param TYPE) BEGIN ... END; و فراخوانی با CALL name(value); در SQL Server با CREATE PROCEDURE و EXEC name @param = value; و در PostgreSQL با CREATE PROCEDURE ... LANGUAGE plpgsql و CALL.',
            'پارامترها می‌توانند IN (ورودی)، OUT (خروجی) یا INOUT باشند؛ MySQL و SQL Server و PostgreSQL در جزئیات نحوی تفاوت دارند.',
            'داخل رویه می‌توانید SELECT، INSERT، UPDATE، DELETE، IF، LOOP، تراکنش و مدیریت خطا داشته باشید؛ در MySQL برای جداکردن بدنه از ; باید DELIMITER را موقتاً تغییر دهید (این دستور مربوط به کلاینت است، نه موتور SQL).',
            'برای حذف رویه از DROP PROCEDURE name; استفاده کنید؛ در SQL Server می‌توانید با CREATE OR ALTER PROCEDURE نسخه جدید را جایگزین کنید.',
            'رویه‌ها در برابر SQL Injection مصونیت خودکار ندارند؛ اگر داخل آن‌ها SQL پویا با چسباندن ورودی بسازید، همچنان آسیب‌پذیر خواهید بود. تا حد امکان از پارامترها و دستورهای آماده استفاده کنید.',
            'برای تغییر رویه در محیط واقعی، نسخه‌بندی و تست داشته باشید و مجوز EXECUTE را فقط به کاربران لازم بدهید.'
        ],
        steps: [
            'نام رویه و پارامترهای ورودی/خروجی را مشخص کنید.',
            'بدنه را با دستورهای SQL و کنترل خطا بنویسید.',
            'در MySQL با DELIMITER // رویه را بسازید و بعد DELIMITER ; را برگردانید.',
            'با CALL یا EXEC رویه را اجرا کنید و نتیجه را بررسی کنید.',
            'مجوز اجرای رویه را به نقش‌های لازم بدهید و نسخه‌ای از کد را نگه دارید.'
        ],
        code: {
            caption: 'ساخت و فراخوانی یک رویه در MySQL',
            lang: 'sql',
            source: `DELIMITER //

CREATE PROCEDURE GetCustomersByCity(IN p_city VARCHAR(50))
BEGIN
    SELECT id, name, city, age
    FROM customers
    WHERE city = p_city
    ORDER BY name;
END //

DELIMITER ;

CALL GetCustomersByCity('Tehran');`
        },
        extra: {
            caption: 'نمونه SQL Server و PostgreSQL',
            lang: 'sql',
            source: `-- SQL Server
CREATE OR ALTER PROCEDURE dbo.GetCustomersByCity
    @City VARCHAR(50)
AS
BEGIN
    SET NOCOUNT ON;

    SELECT id, name, city, age
    FROM dbo.customers
    WHERE city = @City
    ORDER BY name;
END;
GO

EXEC dbo.GetCustomersByCity @City = 'Shiraz';

-- PostgreSQL (حداقل نسخه 11)
CREATE OR REPLACE PROCEDURE add_customer(
    p_id INT,
    p_name VARCHAR,
    p_city VARCHAR
)
LANGUAGE plpgsql
AS $$
BEGIN
    INSERT INTO customers (id, name, city)
    VALUES (p_id, p_name, p_city);
END;
$$;

CALL add_customer(10, 'Nima', 'Isfahan');`
        },
        tip: 'رویه ذخیره‌شده را برای عملیات مکرر و اتمی مناسب بدانید، نه جای همه منطق برنامه؛ اگر منطق کسب‌وکار زیاد است، آن را در کد برنامه با دستورهای ساده و قابل تست نگه دارید.'
    },
    {
        id: 'sql-comments',
        num: '44',
        title: 'SQL Comments',
        group: 'SQL Comments and Operators',
        summary: 'کامنت‌ها یادداشت‌هایی هستند که موتور پایگاه‌داده آن‌ها را نادیده می‌گیرد. برای توضیح تصمیم‌ها، مستندسازی موقت و غیرفعال‌کردن بخشی از کد در حین توسعه استفاده می‌شوند.',
        points: [
            'کامنت تک‌خطی با -- شروع می‌شود و تا پایان همان خط ادامه دارد؛ در MySQL پس از -- باید حداقل یک فاصله یا کاراکتر کنترل‌شده بیاید.',
            'کامنت چندخطی بین /* و */ قرار می‌گیرد و می‌تواند چند خط را بپوشاند.',
            'در MySQL علامت # هم کامنت تک‌خطی است، اما استاندارد نیست و در پایگاه‌داده‌های دیگر پشتیبانی نمی‌شود؛ برای سازگاری از -- استفاده کنید.',
            'کامنت‌های چندخطی در بیشتر پایگاه‌داده‌ها تودرتو پشتیبانی نمی‌شوند؛ اولین */ کامنت را می‌بندد. PostgreSQL تودرتویی را مجاز می‌داند ولی برای کد قابل حمل روی آن حساب نکنید.',
            'کامنت‌های بهینه‌ساز (Optimizer Hints) در بعضی پایگاه‌داده‌ها مثل Oracle با /*+ ... */ یا MySQL با /*+ ... */ نوشته می‌شوند و روی برنامه اجرای پرس‌وجو اثر می‌گذارند؛ این‌ها کامنت معمولی نیستند.',
            'کامنت‌ها در فایل‌های SQL، خروجی ابزارها و مخازن کد ذخیره می‌شوند؛ هرگز رمز عبور، توکن، آدرس حساس یا اطلاعات شخصی را در کامنت ننویسید.',
            'کامنت‌کردن موقت کد برای آزمایش سریع در ابزارها رایج است، اما کد مرده را در نسخه نهایی حذف کنید یا با Git تاریخچه‌اش را نگه دارید.'
        ],
        code: {
            caption: 'کامنت تک‌خطی و چندخطی در یک اسکریپت',
            lang: 'sql',
            source: `-- این پرس‌وجو مشتریان تهران را برمی‌گرداند
SELECT id, name, city
FROM customers
WHERE city = 'Tehran';

/*
    گزارش سفارش‌های پرداخت‌شده
    تاریخ تهیه: 2026-01-15
*/
SELECT status, COUNT(*) AS order_count
FROM orders
WHERE status = 'paid' -- فقط سفارش‌های پرداخت‌شده
GROUP BY status;`
        },
        extra: {
            caption: 'غیرفعال‌کردن موقت بخشی از پرس‌وجو',
            lang: 'sql',
            source: `SELECT id, name, city
FROM customers
WHERE city = 'Tehran'
--  AND age < 18  (موقتاً غیرفعال شده برای آزمون)
ORDER BY name;

/*
SELECT * FROM orders;
SELECT * FROM products;
*/`
        },
        tip: 'برای توضیح «چرا» یک تصمیم غیربدیهی کامنت بنویسید، نه برای تکرار «چه کاری» که خود کد نشان می‌دهد؛ مثلاً توضیح دهید چرا یک شرط خاص لازم است.'
    },
    {
        id: 'sql-operators',
        num: '45',
        title: 'SQL Operators',
        group: 'SQL Comments and Operators',
        summary: 'عملگرها در SQL برای محاسبه، مقایسه، ترکیب شرط‌ها و کار با مجموعه‌ها استفاده می‌شوند. شناخت دسته‌بندی و اولویت آن‌ها به نوشتن عبارات درست و خوانا کمک می‌کند.',
        points: [
            'عملگرهای محاسباتی: + (جمع)، - (تفریق)، * (ضرب)، / (تقسیم) و % (باقیمانده)؛ تقسیم اعداد صحیح در برخی پایگاه‌داده‌ها نتیجه صحیح می‌دهد، پس برای دقت اعشاری از CAST یا مقدار اعشاری استفاده کنید.',
            'عملگرهای مقایسه: =، <> یا !=، >، <، >= و <=؛ نتیجه مقایسه true، false یا UNKNOWN (وقتی NULL دخیل باشد) است.',
            'عملگرهای منطقی: AND، OR و NOT؛ AND از OR اولویت بالاتری دارد، پس برای جلوگیری از ابهام از پرانتز استفاده کنید.',
            'عملگرهای ویژه: BETWEEN (بازه)، IN (عضویت در فهرست)، LIKE (الگوی متنی) و IS NULL / IS NOT NULL (بررسی تهی‌بودن).',
            'الحاق رشته‌ها در استاندارد SQL و PostgreSQL، Oracle و SQLite با || انجام می‌شود؛ در SQL Server با + و در MySQL با CONCAT() یا در صورت فعال‌بودن PIPES_AS_CONCAT با ||.',
            'عملگرهای مجموعه‌ای مثل UNION، INTERSECT و EXCEPT (یا MINUS در Oracle) نتیجه دو پرس‌وجو را ترکیب یا مقایسه می‌کنند؛ این‌ها با عملگرهای منطقی ردیف‌به‌ردیف متفاوت‌اند.',
            'اولویت کلی: پرانتز، سپس محاسبات (* / % قبل از + -)، سپس مقایسه، سپس NOT، سپس AND و در آخر OR؛ برای خوانایی همیشه عبارات پیچیده را با پرانتز شفاف کنید.',
            'در SQL Server و PostgreSQL عملگر + برای جمع عددی است و در SQL Server الحاق رشته هم انجام می‌دهد؛ رفتار آن با NULL می‌تواند متفاوت باشد، پس برای الحاق قابل‌حمل از CONCAT استفاده کنید.'
        ],
        table: {
            headers: ['دسته', 'عملگرها', 'نمونه'],
            rows: [
                ['محاسباتی', '+ - * / %', 'price * 1.10'],
                ['مقایسه', '= <> != > < >= <=', 'amount >= 500000'],
                ['منطقی', 'AND OR NOT', 'city = \'Tehran\' AND age >= 18'],
                ['بازه و عضویت', 'BETWEEN IN', 'age BETWEEN 18 AND 30'],
                ['الگو و NULL', 'LIKE IS NULL IS NOT NULL', 'name LIKE \'A%\''],
                ['الحاق رشته', '|| + CONCAT()', 'CONCAT(name, \' - \', city)'],
                ['مجموعه‌ای', 'UNION INTERSECT EXCEPT', 'SELECT ... UNION SELECT ...']
            ]
        },
        code: {
            caption: 'ترکیب عملگرهای محاسباتی، مقایسه و منطقی',
            lang: 'sql',
            source: `SELECT name,
       price,
       price * 1.10 AS price_with_tax,
       price % 1000 AS remainder
FROM products
WHERE (category = 'Laptop' OR category = 'Tablet')
  AND price * 1.10 < 50000000
ORDER BY price DESC;`
        },
        extra: {
            caption: 'اولویت AND و OR و الحاق رشته‌ها',
            lang: 'sql',
            source: `-- نتیجه این دو پرس‌وجو متفاوت است
SELECT name, city, age
FROM customers
WHERE city = 'Tehran' OR city = 'Shiraz' AND age >= 20;

SELECT name, city, age
FROM customers
WHERE (city = 'Tehran' OR city = 'Shiraz') AND age >= 20;

-- الحاق رشته به شکل قابل‌حمل
SELECT CONCAT(name, ' - ', city) AS customer_label
FROM customers;`
        },
        tip: 'اگر عبارت شما بیش از دو عملگر منطقی دارد، پرانتز بگذارید؛ حتی اگر اولویت را حفظ کنید، پرانتزها قصد شما را برای خواننده بعدی روشن می‌کنند.'
    }
);
