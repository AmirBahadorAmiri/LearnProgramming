COURSE_LESSONS.push(
    {
        id: 'sql-quick-reference',
        num: '152',
        title: 'SQL Quick Reference',
        group: 'SQL Quick Reference',
        summary: 'این درس یک مرور سریع از دستورها، ترتیب بندها و الگوهای پرکاربرد SQL است تا هنگام نوشتن پرس‌وجو یا مطالعه کد، ساختار درست را سریع پیدا کنید.',
        points: [
            'ترتیب نوشتن SELECT: SELECT [DISTINCT] ستون‌ها FROM جدول [JOIN ... ON ...] [WHERE شرط] [GROUP BY ستون‌ها] [HAVING شرط گروه] [ORDER BY ستون [ASC|DESC]] [LIMIT عدد / TOP (عدد)]؛ هر بند باید در جای درست خود بنشیند.',
            'ترتیب منطقی اجرا: FROM و JOIN، سپس WHERE، سپس GROUP BY، سپس تجمیع و HAVING، سپس SELECT و DISTINCT، سپس ORDER BY و در آخر LIMIT/TOP. به همین دلیل نمی‌توان از نام مستعار SELECT در WHERE استفاده کرد.',
            'الگوی درج: INSERT INTO table (columns) VALUES (values); یا INSERT INTO table (columns) SELECT ...; برای چند ردیف، چند مجموعه VALUES را با کاما جدا کنید.',
            'الگوی ویرایش: UPDATE table SET column = value WHERE condition; هرگز WHERE را فراموش نکنید؛ UPDATE بدون WHERE همه ردیف‌ها را تغییر می‌دهد.',
            'الگوی حذف: DELETE FROM table WHERE condition; برای پاک‌کردن ساختار جدول از DROP TABLE و برای پاک‌کردن سریع همه ردیف‌ها با حفظ ساختار از TRUNCATE TABLE استفاده کنید.',
            'الگوی ساخت: CREATE TABLE table (columns, constraints); تغییر: ALTER TABLE table ADD/DROP/ALTER ...; حذف: DROP TABLE table;',
            'الگوی JOIN: SELECT ... FROM table1 AS a JOIN table2 AS b ON b.a_id = a.id; انواع رایج INNER JOIN، LEFT JOIN، RIGHT JOIN، FULL OUTER JOIN و CROSS JOIN هستند.',
            'الگوی تجمیع: SELECT group_column, COUNT(*) AS total FROM table WHERE condition GROUP BY group_column HAVING COUNT(*) > 1 ORDER BY total DESC;',
            'الگوی ترکیب نتیجه‌ها: SELECT ... UNION SELECT ... برای حذف تکراری‌ها، UNION ALL برای حفظ تکراری‌ها؛ تعداد و نوع ستون‌ها باید یکی باشد.',
            'برای محدودکردن ردیف‌ها: MySQL/PostgreSQL/SQLite از LIMIT n [OFFSET m]، SQL Server از TOP (n) یا OFFSET ... FETCH NEXT و Oracle (نسخه‌های جدید) از FETCH FIRST n ROWS ONLY استفاده می‌کنند.'
        ],
        table: {
            headers: ['کار', 'الگوی سریع'],
            rows: [
                ['خواندن ستون‌ها', 'SELECT col1, col2 FROM table WHERE condition ORDER BY col1 DESC;'],
                ['حذف تکراری‌ها', 'SELECT DISTINCT city FROM customers;'],
                ['درج ردیف', 'INSERT INTO table (col1, col2) VALUES (v1, v2);'],
                ['ویرایش امن', 'UPDATE table SET col1 = v1 WHERE id = 10;'],
                ['حذف امن', 'DELETE FROM table WHERE id = 10;'],
                ['ساخت جدول', 'CREATE TABLE table (id INT PRIMARY KEY, name VARCHAR(100) NOT NULL);'],
                ['تغییر جدول', 'ALTER TABLE table ADD COLUMN phone VARCHAR(20);'],
                ['اتصال جدول‌ها', 'SELECT ... FROM a JOIN b ON b.a_id = a.id;'],
                ['گروه‌بندی و فیلتر', 'SELECT status, COUNT(*) FROM orders GROUP BY status HAVING COUNT(*) > 2;'],
                ['ترکیب نتیجه‌ها', 'SELECT city FROM customers UNION ALL SELECT city FROM suppliers;'],
                ['محدودکردن خروجی', 'SELECT * FROM products ORDER BY price DESC LIMIT 10; -- TOP (10) در SQL Server'],
                ['پشتیبان‌گیری SQL Server', 'BACKUP DATABASE shop TO DISK = \'shop.bak\';'],
                ['ساخت ایندکس', 'CREATE INDEX idx_orders_customer ON orders (customer_id, order_date);']
            ]
        },
        code: {
            caption: 'الگوی کامل پرس‌وجوی تحلیلی با ترتیب درست بندها',
            lang: 'sql',
            source: `SELECT c.name AS customer_name,
       COUNT(o.id) AS order_count,
       COALESCE(SUM(o.amount), 0) AS total_amount
FROM customers AS c
LEFT JOIN orders AS o
    ON o.customer_id = c.id
   AND o.status = 'paid'
WHERE c.city = 'Tehran'
GROUP BY c.id, c.name
HAVING COALESCE(SUM(o.amount), 0) > 1000000
ORDER BY total_amount DESC
LIMIT 10;`
        },
        extra: {
            caption: 'الگوهای سریع DDL، DML و محدودکردن ردیف در SQL Server',
            lang: 'sql',
            source: `-- ساخت جدول با محدودیت‌های پایه
CREATE TABLE order_items (
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL CHECK (quantity > 0),
    unit_price DECIMAL(12, 2) NOT NULL,
    PRIMARY KEY (order_id, product_id),
    FOREIGN KEY (order_id) REFERENCES orders (id),
    FOREIGN KEY (product_id) REFERENCES products (id)
);

-- درج چندردیفی
INSERT INTO products (id, name, price)
VALUES (1, 'Laptop', 45000000),
       (2, 'Mouse', 800000);

-- SQL Server: TOP به جای LIMIT
SELECT TOP (10) name, price
FROM dbo.products
ORDER BY price DESC;

-- SQL Server 2012+: صفحه‌بندی با OFFSET/FETCH
SELECT name, price
FROM dbo.products
ORDER BY price DESC
OFFSET 0 ROWS FETCH NEXT 10 ROWS ONLY;`
        },
        tip: 'این درس را مثل برگه تقلب استفاده کنید، اما ترتیب بندها را با تمرین حفظ کنید: FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT/TOP. بیشتر خطاهای نحوی از جابه‌جا شدن همین ترتیب می‌آید.'
    }
);
