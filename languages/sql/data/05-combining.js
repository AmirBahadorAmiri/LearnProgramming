COURSE_LESSONS.push(
    {
        id: 'sql-union',
        num: '32',
        title: 'SQL UNION',
        group: 'SQL Combining Data',
        summary: 'عملگر UNION نتیجه دو یا چند پرس‌وجوی SELECT را زیر هم قرار می‌دهد و ردیف‌های کاملاً تکراری را حذف می‌کند. برای ترکیب داده‌های هم‌ساختار از منابع مختلف استفاده می‌شود.',
        points: [
            'ساختار: SELECT column_list FROM table1 UNION SELECT column_list FROM table2; هر SELECT باید همان تعداد ستون و نوع داده سازگار داشته باشد.',
            'نام ستون‌های خروجی از اولین SELECT گرفته می‌شود؛ نام ستون‌های SELECTهای بعدی روی سرستون‌های نهایی اثری ندارد.',
            'UNION ردیف‌های کاملاً تکراری را حذف می‌کند؛ یعنی برای حذف تکراری، همه ستون‌های انتخاب‌شده باید در دو ردیف برابر باشند.',
            'برای مرتب‌سازی نتیجه نهایی، ORDER BY را فقط یک بار در انتهای آخرین SELECT بنویسید؛ ORDER BY در SELECTهای میانی معنی ندارد یا خطا می‌دهد.',
            'تعداد ستون‌ها باید یکسان باشد و نوع داده‌ها باید قابل تبدیل باشند؛ مثلاً نمی‌توان ستون عددی را با چند ستون متنی در یک UNION ترکیب کرد.',
            'UNION به‌طور پیش‌فرض DISTINCT است و برای حذف تکراری‌ها هزینه مرتب‌سازی یا هش دارد؛ اگر تکراری‌ها را نمی‌خواهید یا از قبل یکتا هستند، UNION ALL سریع‌تر است.',
            'برای حفظ منبع هر ردیف می‌توانید یک ستون ثابت متنی اضافه کنید: SELECT city, \'customer\' AS source FROM customers.'
        ],
        table: {
            headers: ['شرط', 'UNION', 'UNION ALL'],
            rows: [
                ['تعداد ستون‌ها', 'باید یکسان باشد', 'باید یکسان باشد'],
                ['نوع داده ستون‌ها', 'باید سازگار و قابل تبدیل باشد', 'باید سازگار و قابل تبدیل باشد'],
                ['ردیف‌های تکراری', 'حذف می‌شوند', 'حفظ می‌شوند'],
                ['سرعت', 'کندتر (حذف تکراری)', 'سریع‌تر'],
                ['نام ستون‌های خروجی', 'از SELECT اول', 'از SELECT اول']
            ]
        },
        code: {
            caption: 'ترکیب شهرهای مشتریان و تأمین‌کنندگان بدون تکرار',
            lang: 'sql',
            source: `SELECT city FROM customers
UNION
SELECT city FROM suppliers
ORDER BY city;`
        },
        extra: {
            caption: 'افزودن ستون منبع و مرتب‌سازی نتیجه نهایی',
            lang: 'sql',
            source: `SELECT city, 'customer' AS source
FROM customers

UNION

SELECT city, 'supplier' AS source
FROM suppliers
ORDER BY city, source;

-- اگر تعداد ستون‌ها متفاوت باشد خطا می‌گیرید:
-- SELECT city FROM customers
-- UNION
-- SELECT name, city FROM suppliers;`
        },
        tip: 'ORDER BY را فقط برای نتیجه نهایی و بعد از آخرین SELECT بنویسید؛ اگر می‌خواهید هر بخش جدا مرتب شود، هر SELECT را در پرانتز بگذارید و در پایان دوباره ORDER BY نهایی را اضافه کنید.'
    },
    {
        id: 'sql-union-all',
        num: '33',
        title: 'SQL UNION ALL',
        group: 'SQL Combining Data',
        summary: 'UNION ALL همه ردیف‌های نتیجه چند SELECT را بدون حذف تکراری‌ها ترکیب می‌کند. چون مرحله حذف تکراری را انجام نمی‌دهد، معمولاً سریع‌تر از UNION است.',
        points: [
            'ساختار: SELECT ... FROM table1 UNION ALL SELECT ... FROM table2; قوانین تعداد و نوع ستون‌ها مثل UNION است.',
            'UNION ALL ردیف‌های تکراری را حفظ می‌کند؛ اگر دو SELECT یک ردیف یکسان برگردانند، آن ردیف دو بار در خروجی می‌آید.',
            'وقتی می‌دانید نتیجه‌ها از قبل یکتا هستند یا عمداً تکرار را می‌خواهید (مثل گزارش رخدادها یا ترکیب چند دوره)، UNION ALL انتخاب درست‌تر و سریع‌تر است.',
            'UNION (بدون ALL) باید داده‌ها را برای حذف تکراری مقایسه یا مرتب کند؛ به همین دلیل روی مجموعه‌های بزرگ، UNION ALL می‌تواند تفاوت کارایی محسوسی داشته باشد.',
            'ORDER BY نهایی روی کل نتیجه UNION ALL اعمال می‌شود؛ اگر ترتیب بخش‌ها مهم است، از ستون مرتب‌سازی ثابت یا شماره بخش استفاده کنید.',
            'LIMIT یا TOP فقط روی کل نتیجه اعمال می‌شود مگر اینکه هر SELECT را در پرانتز جدا محدود کنید؛ برای ترکیب «سه ردیف آخر هر دسته» معمولاً به روش‌های پیشرفته‌تر مثل UNION ALL با زیرپرس‌وجو نیاز دارید.'
        ],
        table: {
            headers: ['مجموعه A', 'مجموعه B', 'UNION', 'UNION ALL'],
            rows: [
                ['Tehran, Shiraz', 'Shiraz, Mashhad', 'Tehran, Shiraz, Mashhad', 'Tehran, Shiraz, Shiraz, Mashhad'],
                ['1, 2, 2', '2, 3', '1, 2, 3', '1, 2, 2, 2, 3'],
                ['خالی', '1, 2', '1, 2', '1, 2']
            ]
        },
        code: {
            caption: 'ترکیب همه شهرها با حفظ تکرار',
            lang: 'sql',
            source: `SELECT city, 'customer' AS source
FROM customers

UNION ALL

SELECT city, 'supplier' AS source
FROM suppliers
ORDER BY city;`
        },
        extra: {
            caption: 'ترکیب رخدادهای فروش و لغو سفارش',
            lang: 'sql',
            source: `-- گزارش همه سفارش‌ها با برچسب نوع رخداد
SELECT id AS order_id,
       'created' AS event_type,
       order_date
FROM orders

UNION ALL

SELECT id AS order_id,
       'cancelled' AS event_type,
       order_date
FROM orders
WHERE status = 'cancelled'
ORDER BY order_date DESC, order_id;`
        },
        tip: 'اگر تکرارها را نمی‌خواهید و مطمئن نیستید داده‌ها یکتا هستند، اول با UNION ALL اجرا کنید و بعد در صورت نیاز به UNION تغییر دهید؛ اما حذف تکراری را فقط وقتی انجام دهید که از نظر منطقی لازم است.'
    },
    {
        id: 'sql-group-by',
        num: '34',
        title: 'SQL GROUP BY',
        group: 'SQL Grouping and Advanced Queries',
        summary: 'بند GROUP BY ردیف‌هایی را که در ستون‌های مشخص مقدار یکسان دارند در یک گروه قرار می‌دهد. سپس می‌توانید برای هر گروه توابع تجمعی مثل COUNT، SUM و AVG را محاسبه کنید.',
        points: [
            'ساختار: SELECT group_column, AGGREGATE(column) FROM table WHERE condition GROUP BY group_column ORDER BY ...; هر ستون غیرتجمعی در SELECT باید در GROUP BY باشد.',
            'GROUP BY بعد از WHERE و قبل از HAVING و ORDER BY اجرا می‌شود؛ یعنی ابتدا ردیف‌ها فیلتر می‌شوند، سپس گروه‌بندی و در نهایت گروه‌ها فیلتر می‌شوند.',
            'می‌توانید بر اساس چند ستون گروه‌بندی کنید: GROUP BY city, status؛ نتیجه برای هر ترکیب یکتای شهر و وضعیت یک ردیف خواهد داشت.',
            'مقادیر NULL در یک ستون در GROUP BY همه در یک گروه قرار می‌گیرند؛ یعنی NULLها با هم گروه می‌شوند.',
            'برای شمارش اعضای هر گروه از COUNT(*) استفاده کنید؛ اگر ستون دارای NULL را بشمارید، NULLها در شمارش آن ستون نمی‌آیند.',
            'در بیشتر پایگاه‌داده‌ها می‌توانید بر اساس نام مستعار ستون یا شماره ستون گروه‌بندی کنید، اما نوشتن نام واقعی ستون قابل‌حمل‌تر و خواناتر است.',
            'نتیجه GROUP BY مرتب نیست؛ برای ترتیب دلخواه حتماً ORDER BY بنویسید.'
        ],
        table: {
            headers: ['پرس‌وجو', 'سطح جزئیات نتیجه', 'کاربرد'],
            rows: [
                ['GROUP BY status', 'یک ردیف برای هر وضعیت سفارش', 'تعداد و جمع مبلغ هر وضعیت'],
                ['GROUP BY city', 'یک ردیف برای هر شهر', 'تعداد مشتریان هر شهر'],
                ['GROUP BY customer_id', 'یک ردیف برای هر مشتری', 'جمع خرید هر مشتری'],
                ['GROUP BY city, status', 'یک ردیف برای هر ترکیب شهر و وضعیت', 'گزارش ترکیبی']
            ]
        },
        code: {
            caption: 'گزارش تعداد و جمع مبلغ سفارش‌ها به تفکیک وضعیت',
            lang: 'sql',
            source: `SELECT status,
       COUNT(*) AS order_count,
       SUM(amount) AS total_amount,
       AVG(amount) AS average_amount
FROM orders
GROUP BY status
ORDER BY total_amount DESC;`
        },
        extra: {
            caption: 'گروه‌بندی بر اساس چند ستون و استفاده از نام مستعار',
            lang: 'sql',
            source: `SELECT city, COUNT(*) AS customer_count
FROM customers
GROUP BY city
ORDER BY customer_count DESC, city ASC;

-- در PostgreSQL می‌توانید با Alias هم گروه‌بندی کنید
-- SELECT city AS customer_city, COUNT(*) FROM customers GROUP BY customer_city;`
        },
        tip: 'اگر ستون غیرتجمعی را در SELECT بیاورید اما در GROUP BY نگذارید، بیشتر پایگاه‌داده‌ها خطا می‌دهند یا نتیجه نامعتبر می‌سازند؛ قاعده طلایی: هر ستون غیرتجمعی در GROUP BY.'
    },
    {
        id: 'sql-having',
        num: '35',
        title: 'SQL HAVING',
        group: 'SQL Grouping and Advanced Queries',
        summary: 'بند HAVING گروه‌های ساخته‌شده با GROUP BY را فیلتر می‌کند. تفاوت اصلی آن با WHERE این است که WHERE ردیف‌های خام را قبل از گروه‌بندی فیلتر می‌کند، اما HAVING گروه‌ها را بعد از تجمیع.',
        points: [
            'ساختار: SELECT group_column, AGGREGATE(column) FROM table WHERE row_condition GROUP BY group_column HAVING aggregate_condition;',
            'در HAVING می‌توانید مستقیماً از توابع تجمعی استفاده کنید: HAVING COUNT(*) > 2 یا HAVING SUM(amount) >= 1000000؛ در WHERE این کار مجاز نیست.',
            'WHERE قبل از GROUP BY اجرا می‌شود و ردیف‌ها را کم می‌کند؛ HAVING بعد از GROUP BY اجرا می‌شود و گروه‌ها را حذف می‌کند.',
            'برای کارایی بهتر، شرط‌های ساده روی ستون‌های خام را در WHERE بگذارید و HAVING را فقط برای شرایط تجمعی نگه دارید؛ چون WHERE تعداد ردیف‌های ورودی گروه‌بندی را کم می‌کند.',
            'اگر GROUP BY نباشد، HAVING کل نتیجه را به عنوان یک گروه در نظر می‌گیرد؛ مثلاً SELECT COUNT(*) FROM orders HAVING COUNT(*) > 0.',
            'استفاده از نام مستعار ستون در HAVING در همه پایگاه‌داده‌ها پشتیبانی نمی‌شود؛ برای سازگاری بیشتر، تابع تجمعی را دوباره در HAVING تکرار کنید یا از یک پرس‌وجوی بیرونی استفاده کنید.'
        ],
        table: {
            headers: ['ویژگی', 'WHERE', 'HAVING'],
            rows: [
                ['زمان اجرا', 'قبل از GROUP BY', 'بعد از GROUP BY'],
                ['هدف فیلتر', 'ردیف‌های خام', 'گروه‌های تجمعی'],
                ['تابع تجمعی', 'مجاز نیست', 'مجاز است'],
                ['نام مستعار SELECT', 'معمولاً مجاز نیست', 'در برخی پایگاه‌داده‌ها مجاز است'],
                ['نیاز به GROUP BY', 'خیر', 'خیر، اما معمولاً همراه آن است']
            ]
        },
        code: {
            caption: 'مشتریانی که بیش از دو سفارش دارند',
            lang: 'sql',
            source: `SELECT customer_id,
       COUNT(*) AS order_count,
       SUM(amount) AS total_amount
FROM orders
GROUP BY customer_id
HAVING COUNT(*) > 2
ORDER BY order_count DESC;`
        },
        extra: {
            caption: 'ترکیب WHERE و HAVING',
            lang: 'sql',
            source: `-- اول فقط سفارش‌های پرداخت‌شده را نگه می‌داریم،
-- سپس مشتریانی را که جمع خریدشان از یک میلیون بیشتر است برمی‌گردانیم
SELECT customer_id,
       COUNT(*) AS paid_order_count,
       SUM(amount) AS total_paid
FROM orders
WHERE status = 'paid'
GROUP BY customer_id
HAVING SUM(amount) > 1000000
ORDER BY total_paid DESC;`
        },
        tip: 'برای فیلتر عددی روی ردیف‌های خام از WHERE استفاده کنید و برای فیلتر روی نتیجه تجمیع از HAVING؛ جابه‌جا کردن این دو یا نتیجه را عوض می‌کند یا خطای اجرایی می‌دهد.'
    }
);
