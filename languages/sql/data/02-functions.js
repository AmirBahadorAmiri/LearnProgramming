COURSE_LESSONS.push(
    {
        id: 'sql-aggregate-functions',
        num: '15',
        title: 'SQL Aggregate Functions',
        group: 'SQL Aggregate Functions',
        summary: 'توابع تجمعی چند ردیف را به یک مقدار خلاصه تبدیل می‌کنند. MIN، MAX، COUNT، SUM و AVG پرکاربردترین آن‌ها هستند و معمولاً همراه GROUP BY برای گزارش‌گیری استفاده می‌شوند.',
        points: [
            'توابع تجمعی روی مجموعه‌ای از ردیف‌ها کار می‌کنند و یک مقدار برمی‌گردانند؛ مثلاً COUNT(*) تعداد ردیف‌ها، SUM(amount) جمع مبلغ‌ها و AVG(age) میانگین سن را می‌دهد.',
            'همه توابع تجمعی به جز COUNT(*) مقادیر NULL را نادیده می‌گیرند؛ COUNT(column) فقط ردیف‌های غیرNULL را می‌شمارد.',
            'اگر همراه با ستون‌های معمولی در SELECT استفاده شوند، باید آن ستون‌ها در GROUP BY بیایند؛ در غیر این صورت بیشتر پایگاه‌داده‌ها خطا می‌دهند یا نتیجه نامعتبر می‌سازند.',
            'توابع تجمعی را نمی‌توان مستقیماً در WHERE به کار برد؛ چون WHERE قبل از تجمیع اجرا می‌شود. برای فیلتر نتیجه تجمیع از HAVING استفاده کنید.',
            'می‌توانید چند تابع تجمعی را در یک SELECT ترکیب کنید و با AS نام‌گذاری کنید تا خروجی گزارش خوانا شود.',
            'در پایگاه‌داده‌های خالی یا نتیجه بدون ردیف، COUNT مقدار 0 برمی‌گرداند اما SUM و AVG معمولاً NULL می‌دهند؛ برای نمایش صفر از COALESCE استفاده کنید.'
        ],
        table: {
            headers: ['تابع', 'کاری که می‌کند', 'NULLها'],
            rows: [
                ['MIN(column)', 'کوچک‌ترین مقدار', 'نادیده گرفته می‌شوند'],
                ['MAX(column)', 'بزرگ‌ترین مقدار', 'نادیده گرفته می‌شوند'],
                ['COUNT(*)', 'تعداد همه ردیف‌ها', 'شمرده می‌شوند'],
                ['COUNT(column)', 'تعداد ردیف‌های غیرNULL', 'نادیده گرفته می‌شوند'],
                ['SUM(column)', 'جمع مقادیر عددی', 'نادیده گرفته می‌شوند'],
                ['AVG(column)', 'میانگین مقادیر عددی', 'نادیده گرفته می‌شوند']
            ]
        },
        code: {
            caption: 'چند تابع تجمعی در یک گزارش',
            lang: 'sql',
            source: `SELECT
    COUNT(*) AS total_customers,
    MIN(age) AS youngest_age,
    MAX(age) AS oldest_age,
    AVG(age) AS average_age
FROM customers;

SELECT
    COUNT(*) AS order_count,
    SUM(amount) AS total_sales,
    AVG(amount) AS average_order,
    MIN(amount) AS smallest_order,
    MAX(amount) AS largest_order
FROM orders
WHERE status = 'paid';`
        },
        extra: {
            caption: 'ترکیب تجمع با GROUP BY',
            lang: 'sql',
            source: `SELECT city, COUNT(*) AS customer_count
FROM customers
GROUP BY city
ORDER BY customer_count DESC;`
        },
        tip: 'هر ستون غیرتجمعی که در SELECT می‌آورید باید در GROUP BY هم باشد؛ اگر فقط یک مقدار کلی می‌خواهید، GROUP BY را حذف کنید.'
    },
    {
        id: 'sql-min',
        num: '16',
        title: 'SQL MIN()',
        group: 'SQL Aggregate Functions',
        summary: 'تابع MIN کوچک‌ترین مقدار غیرNULL یک ستون را برمی‌گرداند. روی اعداد، تاریخ‌ها و رشته‌ها (بر اساس ترتیب Collation) کار می‌کند.',
        points: [
            'ساختار: SELECT MIN(column) FROM table WHERE condition; شرط WHERE قبل از محاسبه MIN اعمال می‌شود.',
            'MIN مقادیر NULL را نادیده می‌گیرد؛ اگر همه مقادیر ستون NULL باشند، نتیجه NULL است.',
            'روی تاریخ‌ها MIN قدیمی‌ترین تاریخ و روی رشته‌ها کوچک‌ترین مقدار بر اساس ترتیب حروف پایگاه‌داده را می‌دهد؛ ترتیب رشته‌ها به Collation بستگی دارد.',
            'MIN(DISTINCT column) از نظر نتیجه با MIN(column) معمولاً یکسان است، چون کوچک‌ترین مقدار با حذف تکراری‌ها تغییر نمی‌کند.',
            'نمی‌توانید MIN را مستقیماً در WHERE بنویسید؛ اگر می‌خواهید ردیف دارای کمترین مقدار را پیدا کنید، از زیرپرس‌وجو یا ORDER BY همراه LIMIT/TOP استفاده کنید.',
            'اگر جدول خالی باشد یا هیچ ردیفی شرط WHERE را برآورده نکند، MIN مقدار NULL برمی‌گرداند، نه صفر.'
        ],
        code: {
            caption: 'کمترین قیمت محصول و کمترین مبلغ سفارش پرداخت‌شده',
            lang: 'sql',
            source: `SELECT MIN(price) AS cheapest_price
FROM products;

SELECT MIN(amount) AS smallest_paid_order
FROM orders
WHERE status = 'paid';`
        },
        extra: {
            caption: 'پیدا کردن محصول با کمترین قیمت',
            lang: 'sql',
            source: `SELECT name, price
FROM products
ORDER BY price ASC
LIMIT 1;

-- SQL Server
SELECT TOP (1) name, price
FROM products
ORDER BY price ASC;`
        },
        tip: 'برای پیدا کردن ردیف کاملِ دارای کمترین مقدار، فقط MIN را انتخاب نکنید؛ نام محصول یا شناسه را باید با زیرپرس‌وجو یا ORDER BY و LIMIT به دست آورید.'
    },
    {
        id: 'sql-max',
        num: '17',
        title: 'SQL MAX()',
        group: 'SQL Aggregate Functions',
        summary: 'تابع MAX بزرگ‌ترین مقدار غیرNULL یک ستون را برمی‌گرداند. برای پیدا کردن بیشترین مبلغ، جدیدترین تاریخ یا بزرگ‌ترین مقدار عددی کاربرد دارد.',
        points: [
            'ساختار: SELECT MAX(column) FROM table WHERE condition; مانند MIN، ابتدا ردیف‌ها با WHERE محدود می‌شوند و سپس MAX محاسبه می‌شود.',
            'MAX مقادیر NULL را نادیده می‌گیرد و اگر هیچ مقدار غیرNULLی وجود نداشته باشد، NULL برمی‌گرداند.',
            'روی ستون تاریخ، MAX جدیدترین تاریخ را می‌دهد؛ مثلاً MAX(order_date) آخرین تاریخ سفارش را نشان می‌دهد.',
            'ترکیب MAX با GROUP BY بیشترین مقدار را به تفکیک هر گروه محاسبه می‌کند؛ مثلاً بیشترین حقوق در هر دپارتمان.',
            'برای برگرداندن ردیف کاملِ دارای بیشترین مقدار، MAX به تنهایی کافی نیست؛ باید با زیرپرس‌وجو یا ORDER BY DESC و LIMIT/TOP ردیف را پیدا کنید.',
            'در صورت برابر بودن چند ردیف در بیشترین مقدار، MAX فقط خود مقدار را یک بار برمی‌گرداند؛ برای دیدن همه ردیف‌های هم‌مقدار باید شرط را روی مقدار بیشینه بگذارید.'
        ],
        code: {
            caption: 'بیشترین مبلغ سفارش و جدیدترین تاریخ سفارش',
            lang: 'sql',
            source: `SELECT MAX(amount) AS largest_order,
       MAX(order_date) AS latest_order_date
FROM orders;

SELECT MAX(salary) AS highest_salary
FROM employees
WHERE department = 'Engineering';`
        },
        extra: {
            caption: 'بیشترین مقدار به تفکیک گروه',
            lang: 'sql',
            source: `SELECT department, MAX(salary) AS max_salary
FROM employees
GROUP BY department
ORDER BY max_salary DESC;`
        },
        tip: 'برای گزارش «آخرین سفارش هر مشتری» به MAX(order_date) در SELECT و GROUP BY بسنده نکنید؛ شناسه سفارش با آن هماهنگ نیست. از پنجره‌ای (Window Functions) یا زیرپرس‌وجو استفاده کنید.'
    },
    {
        id: 'sql-count',
        num: '18',
        title: 'SQL COUNT()',
        group: 'SQL Aggregate Functions',
        summary: 'تابع COUNT تعداد ردیف‌ها یا مقادیر غیرNULL را می‌شمارد. تفاوت COUNT(*) با COUNT(column) و COUNT(DISTINCT column) یکی از پرتکرارترین سوال‌های SQL است.',
        points: [
            'COUNT(*) همه ردیف‌های نتیجه را می‌شمارد، حتی اگر بعضی یا همه ستون‌های آن‌ها NULL باشد.',
            'COUNT(column) فقط ردیف‌هایی را می‌شمارد که مقدار آن ستون NULL نیست؛ بنابراین روی ستون‌های دارای NULL عدد کمتری می‌دهد.',
            'COUNT(DISTINCT column) تعداد مقادیر یکتای غیرNULL را برمی‌گرداند؛ مثلاً تعداد شهرهای متفاوت مشتریان.',
            'COUNT(1) در عمل معادل COUNT(*) است و تفاوت عملکردی معناداری ندارد؛ COUNT(*) خواناتر است.',
            'COUNT هیچ‌وقت NULL برنمی‌گرداند؛ روی نتیجه خالی مقدار 0 می‌دهد. این رفتار برخلاف SUM و AVG است.',
            'COUNT با GROUP BY تعداد اعضای هر گروه را می‌دهد و می‌تواند در HAVING برای فیلتر گروه‌ها استفاده شود.'
        ],
        table: {
            headers: ['عبارت', 'چه چیزی را می‌شمارد', 'NULLها'],
            rows: [
                ['COUNT(*)', 'همه ردیف‌ها', 'شمرده می‌شوند'],
                ['COUNT(phone)', 'ردیف‌های دارای phone غیرNULL', 'نادیده گرفته می‌شوند'],
                ['COUNT(DISTINCT city)', 'شهرهای یکتا و غیرNULL', 'نادیده گرفته می‌شوند'],
                ['COUNT(1)', 'همه ردیف‌ها (مثل COUNT(*))', 'شمرده می‌شوند']
            ]
        },
        code: {
            caption: 'انواع شمارش در یک گزارش',
            lang: 'sql',
            source: `SELECT
    COUNT(*) AS total_customers,
    COUNT(phone) AS with_phone,
    COUNT(DISTINCT city) AS unique_cities
FROM customers;

SELECT COUNT(*) AS paid_orders
FROM orders
WHERE status = 'paid';`
        },
        extra: {
            caption: 'شمارش اعضای هر گروه',
            lang: 'sql',
            source: `SELECT city, COUNT(*) AS customer_count
FROM customers
GROUP BY city
ORDER BY customer_count DESC;`
        },
        tip: 'برای «تعداد کل ردیف‌ها» از COUNT(*) استفاده کنید؛ اگر COUNT(column) به کار ببرید و آن ستون NULL داشته باشد، عدد کمتری می‌گیرید و ممکن است گزارش‌تان اشتباه شود.'
    },
    {
        id: 'sql-sum',
        num: '19',
        title: 'SQL SUM()',
        group: 'SQL Aggregate Functions',
        summary: 'تابع SUM جمع مقادیر عددی یک ستون را محاسبه می‌کند. این تابع NULLها را نادیده می‌گیرد و برای جمع فروش، بودجه، موجودی و مقادیر مشابه کاربرد دارد.',
        points: [
            'ساختار: SELECT SUM(column) FROM table WHERE condition; فقط ردیف‌هایی که WHERE آن‌ها را تأیید کند در جمع وارد می‌شوند.',
            'SUM فقط برای ستون‌های عددی مناسب است؛ جمع‌زدن رشته‌ها یا تاریخ‌ها در بیشتر پایگاه‌داده‌ها معنی ندارد یا خطا می‌دهد.',
            'SUM مقادیر NULL را نادیده می‌گیرد؛ اگر هیچ ردیفی نباشد یا همه مقادیر NULL باشند، نتیجه NULL است. برای نمایش صفر از COALESCE(SUM(amount), 0) استفاده کنید.',
            'SUM(DISTINCT column) مقادیر یکتا را جمع می‌زند؛ در گزارش‌های عادی معمولاً SUM(column) لازم است، نه SUM(DISTINCT).',
            'اگر JOIN ردیف‌ها را تکثیر کند، SUM ممکن است چند برابر واقعی شود؛ قبل از جمع‌زدن روی داده‌های متصل، سطح دانه‌بندی (Granularity) را بررسی کنید.',
            'ترکیب SUM با GROUP BY جمع هر گروه را جداگانه محاسبه می‌کند؛ مثلاً فروش هر ماه یا هر وضعیت سفارش.'
        ],
        code: {
            caption: 'جمع فروش سفارش‌های پرداخت‌شده',
            lang: 'sql',
            source: `SELECT SUM(amount) AS total_sales
FROM orders
WHERE status = 'paid';

SELECT COALESCE(SUM(amount), 0) AS total_cancelled
FROM orders
WHERE status = 'cancelled';`
        },
        extra: {
            caption: 'جمع فروش به تفکیک وضعیت سفارش',
            lang: 'sql',
            source: `SELECT status, SUM(amount) AS total_amount
FROM orders
GROUP BY status
ORDER BY total_amount DESC;`
        },
        tip: 'وقتی SUM را همراه JOIN به کار می‌برید، بررسی کنید که هر ردیف اصلی دقیقاً یک بار شمرده شود؛ در غیر این صورت جمع شما بزرگ‌تر از واقعیت خواهد بود.'
    },
    {
        id: 'sql-avg',
        num: '20',
        title: 'SQL AVG()',
        group: 'SQL Aggregate Functions',
        summary: 'تابع AVG میانگین مقادیر عددی غیرNULL یک ستون را برمی‌گرداند. چون NULLها در صورت و مخرج لحاظ نمی‌شوند، درک رفتار آن برای گزارش‌های درست اهمیت زیادی دارد.',
        points: [
            'ساختار: SELECT AVG(column) FROM table WHERE condition; میانگین فقط از ردیف‌هایی محاسبه می‌شود که شرط WHERE را دارند.',
            'AVG مقادیر NULL را کاملاً نادیده می‌گیرد: اگر سه ردیف با مقدارهای 10، 20 و NULL داشته باشید، میانگین (10+20)/2 = 15 است، نه (10+20+0)/3.',
            'اگر هیچ ردیفی یا هیچ مقدار غیرNULLی وجود نداشته باشد، AVG مقدار NULL برمی‌گرداند؛ برای نمایش صفر از COALESCE(AVG(column), 0) استفاده کنید.',
            'AVG(DISTINCT column) میانگین مقادیر یکتا را حساب می‌کند، اما در گزارش‌های معمولی معمولاً AVG(column) مدنظر است.',
            'نوع داده می‌تواند روی نتیجه اثر بگذارد؛ در بعضی پایگاه‌داده‌ها تقسیم اعداد صحیح گرد می‌شود و در بعضی دیگر نتیجه اعشاری است. برای دقت بیشتر، ستون را به DECIMAL تبدیل کنید یا مقدار اعشاری بدهید.',
            'برای میانگین وزنی، AVG به تنهایی کافی نیست؛ باید جمع حاصل‌ضرب‌ها را بر جمع وزن‌ها تقسیم کنید: SUM(value * weight) / SUM(weight).'
        ],
        code: {
            caption: 'میانگین سن مشتریان و مبلغ سفارش‌ها',
            lang: 'sql',
            source: `SELECT AVG(age) AS average_age
FROM customers;

SELECT AVG(amount) AS average_paid_order
FROM orders
WHERE status = 'paid';

SELECT ROUND(AVG(amount), 2) AS average_order_rounded
FROM orders;`
        },
        extra: {
            caption: 'میانگین به تفکیک گروه',
            lang: 'sql',
            source: `SELECT department, AVG(salary) AS average_salary
FROM employees
GROUP BY department
ORDER BY average_salary DESC;

-- مقایسه AVG با NULL: فقط ردیف‌های دارای امتیاز
-- میانگین (80 + 90) / 2 = 85 است
SELECT AVG(score) AS avg_score
FROM (SELECT 80 AS score UNION ALL SELECT 90 UNION ALL SELECT NULL) AS t;`
        },
        tip: 'اگر می‌خواهید NULLها در میانگین مثل صفر حساب شوند، از AVG(COALESCE(column, 0)) استفاده کنید؛ اما اول مطمئن شوید که این کار از نظر منطق کسب‌وکار درست است.'
    }
);
