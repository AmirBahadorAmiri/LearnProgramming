COURSE_LESSONS.push(
    {
        id: 'php-mysql-database',
        num: '56',
        title: 'MySQL Database',
        group: 'PHP MySQL Database',
        summary: 'MySQL یکی از محبوب‌ترین پایگاه‌داده‌های رابطه‌ای متن‌باز است که همراه PHP در بستهٔ XAMPP نصب می‌شود. داده‌ها در جدول‌هایی با سطر و ستون ذخیره می‌شوند و PHP از طریق افزونه‌های mysqli یا PDO به آن متصل و کوئری اجرا می‌کند.',
        points: [
            'پایگاه‌داده رابطه‌ای داده‌ها را در جدول‌ها ذخیره می‌کند و بین جدول‌ها ارتباط با کلید خارجی برقرار می‌شود.',
            'کوئری‌های SQL شامل CREATE، INSERT، SELECT، UPDATE و DELETE هستند.',
            'PHP با mysqli (رویه‌ای یا شیءگرا) و PDO به MySQL متصل می‌شود؛ PDO از چند نوع پایگاه‌داده پشتیبانی می‌کند.',
            'بستهٔ XAMPP شامل MySQL/MariaDB و phpMyAdmin است و در درس‌ها معمولاً کاربر root بدون رمز روی localhost استفاده می‌شود.',
            'برای امنیت در محیط واقعی باید رمز قوی، کاربر محدود و پورت غیرعمومی یا دسترسی شبکه‌ای محدود تنظیم شود.',
            'کدگذاری جدول‌ها را utf8mb4 بگذارید تا ایموجی و متن‌های فارسی بدون مشکل ذخیره شوند.'
        ],
        table: {
            headers: ['دستور SQL', 'کار', 'نمونه'],
            rows: [
                ['CREATE DATABASE', 'ساخت پایگاه‌داده', 'CREATE DATABASE php_course'],
                ['CREATE TABLE', 'ساخت جدول', 'CREATE TABLE users (...)'],
                ['INSERT', 'افزودن سطر', 'INSERT INTO users ...'],
                ['SELECT', 'خواندن داده', 'SELECT * FROM users'],
                ['UPDATE', 'تغییر داده', 'UPDATE users SET ...'],
                ['DELETE', 'حذف داده', 'DELETE FROM users WHERE id = 1']
            ]
        },
        code: {
            caption: 'اتصال به MySQL و اجرای یک کوئری ساده',
            lang: 'php',
            source: String.raw`<?php
$conn = new mysqli("localhost", "root", "");

if ($conn->connect_error) {
    die("Connection failed\n");
}

echo "Connected to MySQL server\n";

$result = $conn->query("SELECT 1 + 1 AS result");
$row = $result->fetch_assoc();
echo "Query result: " . $row["result"] . "\n";

$conn->close();
?>`
        },
        extra: {
            caption: 'خروجی با MySQL روشن در XAMPP',
            lang: 'text',
            source: String.raw`Connected to MySQL server
Query result: 2`
        },
        tip: 'اگر اتصال برقرار نشد، ابتدا روشن بودن MySQL در کنترل پنل XAMPP و درست بودن پورت 3306 را بررسی کنید؛ در محیط واقعی هرگز پیام خطای کامل اتصال را به کاربر نشان ندهید.'
    },
    {
        id: 'php-mysql-connect',
        num: '57',
        title: 'MySQL Connect',
        group: 'PHP MySQL Database',
        summary: 'برای کار با پایگاه‌داده ابتدا باید اتصال برقرار شود. در شیوهٔ شیءگرای mysqli یک شیء mysqli با نام میزبان، نام کاربری، رمز و در صورت نیاز نام پایگاه‌داده ساخته می‌شود و در صورت خطا باید اتصال را متوقف و خطا را مدیریت کرد.',
        points: [
            'ساخت اتصال با new mysqli($host, $user, $password, $database) انجام می‌شود.',
            'مقدار $conn->connect_error در صورت خطا توضیح خطا را دارد و null بودن آن یعنی اتصال موفق است.',
            'با set_charset("utf8mb4") کدگذاری ارتباط را تنظیم کنید.',
            'نام پایگاه‌داده را می‌توان در زمان اتصال داد یا بعداً با select_db انتخاب کرد.',
            'پس از پایان کار، اتصال را با $conn->close() ببندید.',
            'در محیط واقعی اطلاعات اتصال را از متغیرهای محیطی یا فایل تنظیمات بیرون از وب‌روت بخوانید، نه hardcode.',
            'PDO نیز گزینهٔ خوبی است: new PDO("mysql:host=...;dbname=...;charset=utf8mb4", $user, $pass).'
        ],
        table: {
            headers: ['پارامتر/متد', 'نقش', 'نمونه'],
            rows: [
                ['host', 'نام میزبان', 'localhost'],
                ['user', 'نام کاربری', 'root'],
                ['password', 'رمز عبور', '"" در XAMPP'],
                ['database', 'پایگاه‌داده', 'php_course'],
                ['connect_error', 'خطای اتصال', 'null یعنی موفق'],
                ['set_charset', 'کدگذاری', 'utf8mb4'],
                ['close', 'بستن اتصال', '$conn->close()']
            ]
        },
        code: {
            caption: 'برقراری اتصال امن‌تر و بستن آن',
            lang: 'php',
            source: String.raw`<?php
$host = "localhost";
$user = "root";
$password = "";

$conn = new mysqli($host, $user, $password);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

$conn->set_charset("utf8mb4");

echo "Connected successfully\n";
echo "Charset: " . $conn->character_set_name() . "\n";

$conn->close();
echo "Connection closed\n";
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Connected successfully
Charset: utf8mb4
Connection closed`
        },
        tip: 'در محیط تولید جزئیات خطای اتصال را در لاگ سرور ثبت کنید و به کاربر پیام عمومی «خطای پایگاه‌داده» نشان دهید تا نام کاربری یا ساختار پایگاه‌داده فاش نشود.'
    },
    {
        id: 'php-mysql-create-db',
        num: '58',
        title: 'MySQL Create DB',
        group: 'PHP MySQL Database',
        summary: 'برای ساخت پایگاه‌داده با PHP کافی است کوئری CREATE DATABASE را با mysqli اجرا کنیم. استفاده از IF NOT EXISTS و تعیین کدگذاری utf8mb4 باعث می‌شود اسکریپت چند بار بدون خطا اجرا شود و متن‌های فارسی درست ذخیره شوند.',
        points: [
            'کوئری CREATE DATABASE نام پایگاه‌داده را می‌سازد و برای اجرا به کاربر با مجوز مناسب نیاز دارد.',
            'عبارت IF NOT EXISTS از خطای ساخت دوبارهٔ پایگاه‌داده جلوگیری می‌کند.',
            'با CHARACTER SET utf8mb4 و COLLATE utf8mb4_unicode_ci می‌توان کدگذاری و ترتیب مقایسه را تعیین کرد.',
            'برای انتخاب پایگاه‌داده پس از ساخت از $conn->select_db("name") یا آرگومان چهارم mysqli استفاده کنید.',
            'متد query برای دستورهای بدون خروجی جدولی مقدار true یا false برمی‌گرداند.',
            'پس از خطا می‌توان با $conn->error متن خطا را برای لاگ خواند، اما آن را به کاربر نشان نداد.',
            'ساخت پایگاه‌داده معمولاً یک عملیات راه‌اندازی است و در کد هر درخواست تکرار نمی‌شود.'
        ],
        table: {
            headers: ['بخش', 'نمونه', 'نکته'],
            rows: [
                ['دستور', 'CREATE DATABASE', 'نیازمند مجوز'],
                ['ایمن‌سازی', 'IF NOT EXISTS', 'قابل اجرای مکرر'],
                ['کدگذاری', 'utf8mb4', 'پشتیبانی ایموجی و فارسی'],
                ['ترتیب مقایسه', 'utf8mb4_unicode_ci', 'بی‌حساسیت به بزرگی حروف'],
                ['انتخاب', '$conn->select_db("php_course")', 'اتصال به همان DB'],
                ['بررسی', '$conn->query(...) === true', 'نتیجهٔ اجرا']
            ]
        },
        code: {
            caption: 'ساخت و انتخاب پایگاه‌داده php_course',
            lang: 'php',
            source: String.raw`<?php
$conn = new mysqli("localhost", "root", "");

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

$sql = "CREATE DATABASE IF NOT EXISTS php_course
        CHARACTER SET utf8mb4
        COLLATE utf8mb4_unicode_ci";

if ($conn->query($sql) === true) {
    echo "Database ready\n";
} else {
    echo "Error: " . $conn->error . "\n";
}

$conn->select_db("php_course");
$result = $conn->query("SELECT DATABASE() AS db");
echo "Selected DB: " . $result->fetch_row()[0] . "\n";

$conn->close();
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Database ready
Selected DB: php_course`
        },
        tip: 'در پروژه‌های واقعی ساخت پایگاه‌داده و جدول‌ها را در ابزار Migration یا اسکریپت راه‌اندازی انجام دهید، نه در کدی که با هر بازدید کاربر اجرا می‌شود.'
    },
    {
        id: 'php-mysql-create-table',
        num: '59',
        title: 'MySQL Create Table',
        group: 'PHP MySQL Database',
        summary: 'جدول‌ها داده‌های واقعی را نگه می‌دارند و با CREATE TABLE ساخته می‌شوند. در این درس جدول users با کلید اصلی خودافزا، نام، ایمیل یکتا، سن اختیاری و زمان ایجاد ساخته می‌شود.',
        points: [
            'INT AUTO_INCREMENT PRIMARY KEY شناسهٔ یکتا و خودکار برای هر سطر می‌سازد.',
            'VARCHAR(100) برای متن کوتاه متغیر و INT برای عدد صحیح استفاده می‌شود.',
            'NOT NULL وجود مقدار را اجباری و UNIQUE یکتا بودن مقدار را الزامی می‌کند.',
            'DEFAULT CURRENT_TIMESTAMP زمان ایجاد سطر را به‌صورت خودکار ثبت می‌کند.',
            'موتور InnoDB از کلید خارجی و تراکنش پشتیبانی می‌کند و برای بیشتر جدول‌ها انتخاب پیش‌فرض است.',
            'IF NOT EXISTS و CHARACTER SET utf8mb4 ساخت مکرر و متن فارسی را ایمن می‌کنند.',
            'در phpMyAdmin یا ابزار Migration طراحی جدول را نسخه‌بندی کنید تا تغییرات قابل پیگیری باشند.'
        ],
        table: {
            headers: ['ستون', 'نوع', 'ویژگی'],
            rows: [
                ['id', 'INT', 'AUTO_INCREMENT PRIMARY KEY'],
                ['name', 'VARCHAR(100)', 'NOT NULL'],
                ['email', 'VARCHAR(150)', 'NOT NULL UNIQUE'],
                ['age', 'INT', 'NULL'],
                ['created_at', 'TIMESTAMP', 'DEFAULT CURRENT_TIMESTAMP'],
                ['موتور', 'InnoDB', 'کلید خارجی و تراکنش'],
                ['کدگذاری', 'utf8mb4', 'فارسی و ایموجی']
            ]
        },
        code: {
            caption: 'ساخت جدول users',
            lang: 'php',
            source: String.raw`<?php
$conn = new mysqli("localhost", "root", "", "php_course");

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

$conn->set_charset("utf8mb4");

$sql = "CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    age INT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci";

if ($conn->query($sql) === true) {
    echo "Table ready\n";
} else {
    echo "Error: " . $conn->error . "\n";
}

$result = $conn->query("SHOW TABLES LIKE 'users'");
echo "users table exists: " . ($result->num_rows === 1 ? "yes" : "no") . "\n";

$conn->close();
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Table ready
users table exists: yes`
        },
        tip: 'نام ستون‌ها و نوع آن‌ها را با دقت انتخاب کنید؛ تغییر بعدی ساختار جدول در پایگاه‌دادهٔ پرشده نیازمند مهاجرت و مراقبت بیشتری است.'
    },
    {
        id: 'php-mysql-insert-into',
        num: '60',
        title: 'MySQL Insert Data',
        group: 'PHP MySQL Database',
        summary: 'برای افزودن سطر جدید از دستور INSERT INTO استفاده می‌شود. در PHP می‌توان کوئری ساده را با query اجرا کرد، اما برای داده‌های کاربر همیشه باید از prepared statement استفاده کرد تا تزریق SQL ممکن نشود.',
        points: [
            'ساختار پایه: INSERT INTO table (columns) VALUES (values).',
            'اگر ستون‌ها را نام ببرید، فقط همان ستون‌ها مقدار می‌گیرند و ستون‌های دیگر پیش‌فرض یا خودکار پر می‌شوند.',
            'در مثال آموزشی مقدارها مستقیم در کوئری نوشته شده‌اند؛ در کد واقعی از prepared statement استفاده کنید.',
            'متد query برای INSERT مقدار true در موفقیت و false در خطا برمی‌گرداند.',
            '$conn->affected_rows تعداد سطرهای درج‌شده و $conn->error متن خطا را می‌دهد.',
            'برای داده‌های حاوی تک‌نقل‌قول اگر ناچار به استفاده از کوئری ساده‌اید، از $conn->real_escape_string استفاده کنید، ولی جایگزین prepared نیست.',
            'مقدار NULL باید بدون نقل‌قول نوشته شود تا به‌عنوان مقدار null ذخیره شود.'
        ],
        table: {
            headers: ['بخش', 'نمونه', 'نکته'],
            rows: [
                ['جدول', 'INSERT INTO users', 'نام جدول'],
                ['ستون‌ها', '(name, email, age)', 'اختیاری ولی توصیه‌شده'],
                ['مقادیر', 'VALUES ("Sara", ...)', 'یا placeholder با ?'],
                ['نتیجه', '$conn->query($sql)', 'true یا false'],
                ['اثر', '$conn->affected_rows', 'تعداد سطرهای درج‌شده'],
                ['خطا', '$conn->error', 'برای لاگ']
            ]
        },
        code: {
            caption: 'درج اولین کاربر در جدول',
            lang: 'php',
            source: String.raw`<?php
$conn = new mysqli("localhost", "root", "", "php_course");

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

$conn->set_charset("utf8mb4");

$sql = "INSERT INTO users (name, email, age)
        VALUES ('Sara', 'sara@example.com', 28)";

if ($conn->query($sql) === true) {
    echo "New record created\n";
    echo "Rows affected: " . $conn->affected_rows . "\n";
} else {
    echo "Error: " . $conn->error . "\n";
}

$conn->close();
?>`
        },
        extra: {
            caption: 'خروجی در اجرای اول',
            lang: 'text',
            source: String.raw`New record created
Rows affected: 1`
        },
        tip: 'چون ستون email یکتا است، اجرای دوبارهٔ همین کد خطای Duplicate entry می‌دهد؛ در برنامه‌های واقعی این خطا را با پیام مناسب مدیریت کنید یا از INSERT با بررسی وجود قبلی استفاده نمایید.'
    },
    {
        id: 'php-mysql-last-id',
        num: '61',
        title: 'MySQL Get Last ID',
        group: 'PHP MySQL Database',
        summary: 'پس از درج سطری که ستون AUTO_INCREMENT دارد، می‌توان شناسهٔ تولیدشده را با ویژگی insert_id از شیء mysqli یا تابع LAST_INSERT_ID() در SQL گرفت. این مقدار برای ارتباط جدول‌ها یا برگرداندن شناسه به کاربر ضروری است.',
        points: [
            'ویژگی $conn->insert_id شناسهٔ آخرین سطر درج‌شده در همان اتصال را برمی‌گرداند.',
            'این مقدار فقط بلافاصله بعد از INSERT معتبر است و با کوئری بعدی تغییر می‌کند.',
            'در SQL می‌توان از LAST_INSERT_ID() استفاده کرد؛ این مقدار در سطح اتصال نگهداری می‌شود.',
            'در درج چندسطری، insert_id شناسهٔ اولین سطر درج‌شده است، نه آخرین سطر.',
            'اگر جدول ستون AUTO_INCREMENT نداشته باشد یا درج ناموفق باشد، مقدار insert_id صفر خواهد بود.',
            'مقدار insert_id را به‌عنوان عدد صحیح برگردانید و از آن برای ساخت رابط کاربری یا درج در جدول وابسته استفاده کنید.'
        ],
        table: {
            headers: ['روش', 'محل', 'نکته'],
            rows: [
                ['$conn->insert_id', 'ویژگی mysqli', 'متعلق به همان اتصال'],
                ['LAST_INSERT_ID()', 'کوئری SQL', 'برای ادامهٔ کوئری'],
                ['$pdo->lastInsertId()', 'متد PDO', 'معادل در PDO'],
                ['درج چندسطری', 'insert_id', 'شناسهٔ اولین سطر'],
                ['درج ناموفق', 'insert_id = 0', 'بررسی نتیجهٔ query'],
                ['سطح اتصال', 'per connection', 'در اتصال دیگر متفاوت است']
            ]
        },
        code: {
            caption: 'گرفتن شناسهٔ سطر جدید',
            lang: 'php',
            source: String.raw`<?php
$conn = new mysqli("localhost", "root", "", "php_course");

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

$conn->set_charset("utf8mb4");

$sql = "INSERT INTO users (name, email, age)
        VALUES ('Ali', 'ali@example.com', 24)";

if ($conn->query($sql) === true) {
    $newId = $conn->insert_id;
    echo "New user ID: $newId\n";
    echo "Is positive: " . ($newId > 0 ? "yes" : "no") . "\n";
} else {
    echo "Error: " . $conn->error . "\n";
}

$conn->close();
?>`
        },
        extra: {
            caption: 'خروجی پس از اجرای درج قبلی Sara با شناسهٔ 1',
            lang: 'text',
            source: String.raw`New user ID: 2
Is positive: yes`
        },
        tip: 'برای دریافت شناسه در یک کوئری ترکیبی می‌توانید از $conn->query("SELECT LAST_INSERT_ID()") هم استفاده کنید، اما ویژگی insert_id ساده‌تر و مستقیم‌تر است.'
    },
    {
        id: 'php-mysql-insert-multiple',
        num: '62',
        title: 'MySQL Insert Multiple',
        group: 'PHP MySQL Database',
        summary: 'برای درج چند سطر می‌توان یک INSERT با چند مجموعه مقدار نوشت یا از prepared statement در حلقه استفاده کرد. درج گروهی در یک کوئری سریع‌تر از اجرای جداگانهٔ چند INSERT است، اما برای داده‌های کاربری باید prepared statement و تراکنش را در نظر گرفت.',
        points: [
            'ساختار چندسطری: INSERT INTO table (columns) VALUES (...), (...), (...).',
            'متد affected_rows تعداد کل سطرهای درج‌شده را نشان می‌دهد.',
            'یک INSERT چندسطری در صورت خطا (مثلاً ایمیل تکراری) معمولاً هیچ سطری درج نمی‌کند؛ پس داده‌ها را از قبل اعتبارسنجی کنید.',
            'برای درج امن چند رکورد، یک prepared statement را بسازید و در حلقه با bind_param و execute اجرا کنید.',
            'درج‌های وابسته را داخل تراکنش انجام دهید تا در صورت خطا همه برگردند.',
            'مقدار NULL در لیست VALUES بدون نقل‌قول نوشته می‌شود و در ستون‌های اختیاری می‌نشیند.'
        ],
        table: {
            headers: ['روش', 'مزیت', 'نکته'],
            rows: [
                ['INSERT چندسطری', 'یک رفت‌وبرگشت به سرور', 'همه یا هیچ'],
                ['حلقهٔ prepared', 'امن در برابر تزریق', 'کمی کندتر ولی مطمئن'],
                ['affected_rows', 'تعداد درج‌شده', '3 برای سه سطر'],
                ['تراکنش', 'همه یا هیچ', 'begin_transaction/commit'],
                ['خطای UNIQUE', 'نقض یکتایی', 'مدیریت با try یا بررسی'],
                ['NULL', 'مقدار خالی', 'بدون نقل‌قول']
            ]
        },
        code: {
            caption: 'درج سه کاربر در یک کوئری',
            lang: 'php',
            source: String.raw`<?php
$conn = new mysqli("localhost", "root", "", "php_course");

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

$conn->set_charset("utf8mb4");

$sql = "INSERT INTO users (name, email, age) VALUES
        ('Mina', 'mina@example.com', 31),
        ('Reza', 'reza@example.com', NULL),
        ('Nima', 'nima@example.com', 27)";

if ($conn->query($sql) === true) {
    echo "Rows inserted: " . $conn->affected_rows . "\n";
} else {
    echo "Error: " . $conn->error . "\n";
}

$result = $conn->query("SELECT COUNT(*) AS total FROM users");
echo "Total users: " . $result->fetch_assoc()["total"] . "\n";

$conn->close();
?>`
        },
        extra: {
            caption: 'خروجی پس از درج‌های قبلی Sara و Ali',
            lang: 'text',
            source: String.raw`Rows inserted: 3
Total users: 5`
        },
        tip: 'برای تعداد زیاد رکورد، درج در دسته‌های چندصدتایی و داخل تراکنش را در نظر بگیرید تا هم سرعت بهتر شود و هم مصرف حافظه کنترل گردد.'
    },
    {
        id: 'php-mysql-prepared',
        num: '63',
        title: 'MySQL Prepared',
        group: 'PHP MySQL Database',
        summary: 'Prepared Statement کوئری را یک بار آماده می‌کند و سپس مقدارها را جدا از ساختار SQL به آن می‌فرستد. این روش از تزریق SQL جلوگیری می‌کند و برای اجرای مکرر یک کوئری با مقدارهای مختلف سریع و امن است.',
        points: [
            'متد prepare کوئری را با علامت ? برای هر مقدار آماده می‌کند و یک شیء mysqli_stmt برمی‌گرداند.',
            'bind_param نوع مقدارها را با رشته‌ای از i (عدد صحیح)، d (اعشاری)، s (رشته) و b (دودویی) و سپس متغیرها تعیین می‌کند.',
            'execute کوئری را با مقدارهای فعلی متغیرها اجرا می‌کند؛ چون متغیرها با ارجاع بسته می‌شوند، تغییر آن‌ها در حلقه اثر می‌گذارد.',
            'برای SELECT از get_result و fetch_assoc استفاده می‌شود یا با bind_result متغیرها بسته می‌شوند.',
            'در mysqli مقدارهای placeholder فقط با bind_param ارسال می‌شوند و نمی‌توان آن‌ها را مستقیم داخل execute گذاشت.',
            'در پایان stmt->close() را صدا بزنید و خطای prepare/execute را بررسی کنید.',
            'PDO با نام‌های :name نیز از جایگزین‌های نام‌دار پشتیبانی می‌کند.'
        ],
        table: {
            headers: ['نوع', 'حرف', 'مقدار'],
            rows: [
                ['عدد صحیح', 'i', '27'],
                ['عدد اعشاری', 'd', '3.5'],
                ['رشته', 's', '"Sara"'],
                ['دودویی', 'b', 'دادهٔ blob'],
                ['SELECT', 'get_result()', 'نتیجهٔ mysqli_result'],
                ['اجرای دوباره', 'execute()', 'با تغییر متغیرها'],
                ['بستن', 'close()', 'آزادسازی منبع']
            ]
        },
        code: {
            caption: 'درج و خواندن با prepared statement',
            lang: 'php',
            source: String.raw`<?php
$conn = new mysqli("localhost", "root", "", "php_course");

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

$conn->set_charset("utf8mb4");

$stmt = $conn->prepare("INSERT INTO users (name, email, age) VALUES (?, ?, ?)");
$stmt->bind_param("ssi", $name, $email, $age);

$users = [
    ["Laleh", "laleh@example.com", 35],
    ["Omid", "omid@example.com", 22],
];
$count = 0;
foreach ($users as [$name, $email, $age]) {
    if ($stmt->execute()) {
        $count++;
    }
}
echo "Prepared rows inserted: $count\n";
$stmt->close();

$stmt = $conn->prepare("SELECT name, email FROM users WHERE age >= ? ORDER BY age");
$minAge = 30;
$stmt->bind_param("i", $minAge);
$stmt->execute();
$result = $stmt->get_result();

while ($row = $result->fetch_assoc()) {
    echo $row["name"] . ": " . $row["email"] . "\n";
}

$stmt->close();
$conn->close();
?>`
        },
        extra: {
            caption: 'خروجی پس از داده‌های درس‌های قبل',
            lang: 'text',
            source: String.raw`Prepared rows inserted: 2
Mina: mina@example.com
Laleh: laleh@example.com`
        },
        tip: 'همیشه نوع درست را در bind_param انتخاب کنید؛ مثلاً برای LIMIT و OFFSET باید i بفرستید و نمی‌توانید آن‌ها را در رشته قرار دهید.'
    },
    {
        id: 'php-mysql-select',
        num: '64',
        title: 'MySQL Select Data',
        group: 'PHP MySQL Database',
        summary: 'دستور SELECT داده‌ها را از جدول می‌خواند و در mysqli نتیجه به‌صورت شیء mysqli_result برمی‌گردد. با num_rows تعداد سطرها و با fetch_assoc هر سطر را به‌صورت آرایهٔ انجمنی می‌خوانیم.',
        points: [
            'متد query برای SELECT یک شیء mysqli_result یا در خطا false برمی‌گرداند.',
            'num_rows تعداد سطرهای نتیجه را می‌دهد و برای بررسی خالی بودن نتیجه مفید است.',
            'fetch_assoc هر سطر را به آرایه‌ای با کلید نام ستون‌ها برمی‌گرداند و پس از پایان null می‌دهد.',
            'fetch_row سطر را به‌صورت آرایهٔ عددی و fetch_all(MYSQLI_ASSOC) همهٔ سطرها را یک‌جا برمی‌گرداند.',
            'نام ستون‌ها را در SELECT صریح بنویسید تا کد به تغییرات آیندهٔ جدول وابسته نشود.',
            'پس از استفاده، free() را برای آزادسازی حافظهٔ نتیجه صدا بزنید.',
            'برای SELECT با ورودی کاربر از prepared statement استفاده کنید، نه الحاق مستقیم رشته.'
        ],
        table: {
            headers: ['متد', 'خروجی', 'کاربرد'],
            rows: [
                ['query', 'mysqli_result یا false', 'اجرای SELECT'],
                ['num_rows', 'تعداد سطرها', 'بررسی وجود نتیجه'],
                ['fetch_assoc', 'آرایهٔ انجمنی', 'خواندن یک سطر'],
                ['fetch_row', 'آرایهٔ عددی', 'دسترسی با اندیس'],
                ['fetch_all(MYSQLI_ASSOC)', 'آرایهٔ دوبعدی', 'نتیجهٔ کامل'],
                ['free()', 'آزادسازی', 'پایان کار با نتیجه']
            ]
        },
        code: {
            caption: 'خواندن کاربران با fetch_assoc',
            lang: 'php',
            source: String.raw`<?php
$conn = new mysqli("localhost", "root", "", "php_course");

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

$conn->set_charset("utf8mb4");

$result = $conn->query("SELECT id, name, email FROM users ORDER BY id LIMIT 5");

if ($result && $result->num_rows > 0) {
    echo "Rows: " . $result->num_rows . "\n";
    while ($row = $result->fetch_assoc()) {
        echo $row["id"] . " | " . $row["name"] . " | " . $row["email"] . "\n";
    }
} else {
    echo "No users found\n";
}

if ($result) {
    $result->free();
}
$conn->close();
?>`
        },
        extra: {
            caption: 'خروجی با پنج کاربر اول جدول',
            lang: 'text',
            source: String.raw`Rows: 5
1 | Sara | sara@example.com
2 | Ali | ali@example.com
3 | Mina | mina@example.com
4 | Reza | reza@example.com
5 | Nima | nima@example.com`
        },
        tip: 'برای نمایش تعداد زیاد رکورد از LIMIT و صفحه‌بندی استفاده کنید؛ خواندن کل جدول در یک درخواست می‌تواند حافظه و زمان پاسخ را به‌شدت افزایش دهد.'
    },
    {
        id: 'php-mysql-where',
        num: '65',
        title: 'MySQL Where',
        group: 'PHP MySQL Database',
        summary: 'بند WHERE سطرهایی را که باید خوانده، تغییر یا حذف شوند محدود می‌کند. در PHP مقادیر شرط را با prepared statement و placeholder می‌فرستیم تا ورودی کاربر نتواند ساختار کوئری را تغییر دهد.',
        points: [
            'ساختار: SELECT columns FROM table WHERE condition.',
            'عملگرهای مقایسه‌ای شامل =، <>، !=، <، <=، > و >= هستند.',
            'با AND، OR و NOT می‌توان چند شرط را ترکیب کرد و با پرانتز اولویت را مشخص نمود.',
            'IN (list) عضویت در مجموعه، BETWEEN دو مقدار بازه و LIKE جستجوی الگویی را ممکن می‌کند.',
            'برای بررسی NULL از IS NULL یا IS NOT NULL استفاده می‌شود، نه = NULL.',
            'مقدارهای شرط را با ? در کوئری و bind_param ارسال کنید و هرگز رشتهٔ کاربر را مستقیم الحاق نکنید.',
            'اگر شرط روی ستون ایندکس‌دار باشد، پایگاه‌داده می‌تواند سریع‌تر نتیجه را پیدا کند.'
        ],
        table: {
            headers: ['عملگر', 'معنی', 'نمونه'],
            rows: [
                ['>=', 'بزرگ‌تر یا مساوی', 'age >= ?'],
                ['<>', 'نامساوی', 'name <> ?'],
                ['IN', 'عضو مجموعه', 'age IN (20, 30)'],
                ['BETWEEN', 'در بازه', 'age BETWEEN 18 AND 30'],
                ['LIKE', 'جستجوی الگو', 'name LIKE "S%"'],
                ['IS NULL', 'خالی بودن', 'age IS NULL'],
                ['AND / OR', 'ترکیب شرط', 'age >= 18 AND ...']
            ]
        },
        code: {
            caption: 'فیلتر کاربران با شرط‌های پارامتری',
            lang: 'php',
            source: String.raw`<?php
$conn = new mysqli("localhost", "root", "", "php_course");

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

$conn->set_charset("utf8mb4");

$minAge = 25;
$excludedName = "Reza";

$stmt = $conn->prepare(
    "SELECT name, age FROM users WHERE age >= ? AND name <> ? ORDER BY age"
);
$stmt->bind_param("is", $minAge, $excludedName);
$stmt->execute();
$result = $stmt->get_result();

echo "Matches: " . $result->num_rows . "\n";
while ($row = $result->fetch_assoc()) {
    echo $row["name"] . " (" . $row["age"] . ")\n";
}
echo "Null ages: ";
$nullResult = $conn->query("SELECT COUNT(*) AS total FROM users WHERE age IS NULL");
echo $nullResult->fetch_assoc()["total"] . "\n";

$stmt->close();
$conn->close();
?>`
        },
        extra: {
            caption: 'خروجی با داده‌های درس‌های قبل',
            lang: 'text',
            source: String.raw`Matches: 4
Nima (27)
Sara (28)
Mina (31)
Laleh (35)
Null ages: 1`
        },
        tip: 'در کد واقعی کاربر را همیشه از دسترسی به همهٔ ستون‌ها و سطرها منع کنید؛ شرط مالکیت مانند user_id = ? را هم به WHERE اضافه کنید تا دادهٔ دیگران دیده نشود.'
    },
    {
        id: 'php-mysql-order-by',
        num: '66',
        title: 'MySQL Order By',
        group: 'PHP MySQL Database',
        summary: 'بند ORDER BY نتیجهٔ SELECT را بر اساس یک یا چند ستون مرتب می‌کند. به‌طور پیش‌فرض ترتیب صعودی (ASC) است و با DESC می‌توان نزولی مرتب کرد؛ اگر ترتیب مشخص نشود، ترتیب سطرها تضمینی نیست.',
        points: [
            'ساختار: SELECT columns FROM table ORDER BY column ASC یا DESC.',
            'می‌توان چند ستون را با کاما داد تا در صورت تساوی ستون اول، ستون دوم ترتیب را تعیین کند.',
            'در MySQL مقدارهای NULL در ترتیب صعودی اول و در نزولی آخر قرار می‌گیرند.',
            'ORDER BY پس از WHERE و پیش از LIMIT می‌آید.',
            'برای صفحه‌بندی پایدار (Pagination) همیشه ORDER BY داشته باشید تا ترتیب سطرها بین درخواست‌ها تغییر نکند.',
            'نام ستون ORDER BY را نمی‌توان با placeholder جایگزین کرد؛ باید از بین نام‌های مجاز فهرست سفید انتخاب شود.',
            'مرتب‌سازی روی ستون‌های ایندکس‌دار سریع‌تر انجام می‌شود.'
        ],
        table: {
            headers: ['عبارت', 'نتیجه', 'نکته'],
            rows: [
                ['ORDER BY age', 'صعودی', 'پیش‌فرض ASC'],
                ['ORDER BY age DESC', 'نزولی', 'بزرگ به کوچک'],
                ['ORDER BY age DESC, name ASC', 'چندستونی', 'رفع تساوی'],
                ['WHERE ... ORDER BY ...', 'فیلتر سپس مرتب‌سازی', 'ترتیب بندها'],
                ['ORDER BY ... LIMIT 5', 'پنج مورد اول', 'LIMIT بعد از ORDER'],
                ['ترتیب نبودن', 'نامشخص', 'بهینه‌ساز آزاد است']
            ]
        },
        code: {
            caption: 'مرتب‌سازی کاربران بر اساس سن نزولی',
            lang: 'php',
            source: String.raw`<?php
$conn = new mysqli("localhost", "root", "", "php_course");

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

$conn->set_charset("utf8mb4");

$sql = "SELECT name, age FROM users
        WHERE age IS NOT NULL
        ORDER BY age DESC, name ASC
        LIMIT 5";

$result = $conn->query($sql);

while ($row = $result->fetch_assoc()) {
    echo $row["name"] . " (" . $row["age"] . ")\n";
}

$result->free();
$conn->close();
?>`
        },
        extra: {
            caption: 'خروجی با داده‌های درس‌های قبل',
            lang: 'text',
            source: String.raw`Laleh (35)
Mina (31)
Sara (28)
Nima (27)
Ali (24)`
        },
        tip: 'برای جستجوی کاربر با مرتب‌سازی دلخواه، نام ستون را با switch یا آرایهٔ سفید به یکی از ستون‌های مجاز نگاشت کنید؛ هرگز نام ستون را مستقیم از ورودی کاربر در ORDER BY قرار ندهید.'
    },
    {
        id: 'php-mysql-delete',
        num: '67',
        title: 'MySQL Delete Data',
        group: 'PHP MySQL Database',
        summary: 'دستور DELETE FROM سطرهای جدول را حذف می‌کند و بند WHERE مشخص می‌کند کدام سطرها حذف شوند. حذف بدون WHERE همهٔ سطرهای جدول را پاک می‌کند، بنابراین همیشه باید با شناسه یا شرط دقیق و ترجیحاً داخل تراکنش انجام شود.',
        points: [
            'ساختار امن: DELETE FROM table WHERE id = ? با prepared statement.',
            'حذف بدون WHERE تمام جدول را خالی می‌کند؛ ابتدا با SELECT بررسی کنید کدام سطرها هدف‌اند.',
            'affected_rows تعداد سطرهای حذف‌شده را نشان می‌دهد و برای تأیید عملیات مفید است.',
            'برای حذف نرم (Soft Delete) می‌توان به‌جای حذف فیزیکی، ستون deleted_at یا is_deleted را به‌روزرسانی کرد.',
            'جدول‌های وابسته با FOREIGN KEY و ON DELETE CASCADE یا RESTRICT رفتار مشخصی دارند.',
            'حذف حجم زیاد داده را در دسته‌های کوچک انجام دهید تا قفل طولانی جدول ایجاد نشود.',
            'TRUNCATE TABLE سریع‌تر از DELETE بدون WHERE است اما شناسهٔ AUTO_INCREMENT را هم بازنشانی می‌کند.'
        ],
        table: {
            headers: ['عملیات', 'اثر', 'نکته'],
            rows: [
                ['DELETE ... WHERE id = ?', 'حذف یک یا چند سطر مشخص', 'امن'],
                ['DELETE FROM table', 'حذف همهٔ سطرها', 'خطرناک'],
                ['affected_rows', 'تعداد حذف‌شده', 'بررسی نتیجه'],
                ['Soft Delete', 'علامت‌گذاری به‌جای حذف', 'قابل بازیابی'],
                ['ON DELETE CASCADE', 'حذف وابسته‌ها', 'کلید خارجی'],
                ['TRUNCATE TABLE', 'خالی کردن سریع', 'بازنشانی AUTO_INCREMENT']
            ]
        },
        code: {
            caption: 'حذف یک کاربر با prepared statement',
            lang: 'php',
            source: String.raw`<?php
$conn = new mysqli("localhost", "root", "", "php_course");

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

$conn->set_charset("utf8mb4");

$id = 6;

$stmt = $conn->prepare("DELETE FROM users WHERE id = ?");
$stmt->bind_param("i", $id);

if ($stmt->execute()) {
    echo "Deleted rows: " . $stmt->affected_rows . "\n";
} else {
    echo "Error: " . $stmt->error . "\n";
}
$stmt->close();

$result = $conn->query("SELECT COUNT(*) AS total FROM users");
echo "Remaining users: " . $result->fetch_assoc()["total"] . "\n";

$conn->close();
?>`
        },
        extra: {
            caption: 'خروجی پس از حذف کاربر id=6',
            lang: 'text',
            source: String.raw`Deleted rows: 1
Remaining users: 6`
        },
        tip: 'در جدول‌های مهم به‌جای حذف فیزیکی از Soft Delete استفاده کنید و پیش از عملیات حذف دسته‌ای، نسخهٔ پشتیبان یا امکان بازیابی در نظر بگیرید.'
    },
    {
        id: 'php-mysql-update',
        num: '68',
        title: 'MySQL Update Data',
        group: 'PHP MySQL Database',
        summary: 'دستور UPDATE مقادیر ستون‌های یک یا چند سطر را تغییر می‌دهد. در PHP با prepared statement مقدارها را می‌فرستیم و با affected_rows می‌فهمیم چند سطر واقعاً تغییر کرده است.',
        points: [
            'ساختار: UPDATE table SET col1 = ?, col2 = ? WHERE id = ?.',
            'بند WHERE تعیین می‌کند کدام سطرها به‌روزرسانی شوند؛ فراموش کردن آن همهٔ سطرها را تغییر می‌دهد.',
            'ترتیب نوع‌ها در bind_param باید با ترتیب علامت‌های ? در کوئری یکی باشد.',
            'affected_rows تعداد سطرهای تغییرکرده را برمی‌گرداند؛ اگر مقدار جدید با قبلی یکسان باشد ممکن است صفر باشد.',
            'پیش از به‌روزرسانی، مقادیر فعلی را با SELECT بگیرید تا بتوانید تغییر را بررسی یا برگردانید.',
            'می‌توان از CURRENT_TIMESTAMP برای ثبت زمان به‌روزرسانی در ستون updated_at استفاده کرد.',
            'به‌روزرسانی چند جدول مرتبط را در یک تراکنش انجام دهید تا داده نیمه‌کاره نماند.'
        ],
        table: {
            headers: ['بخش', 'نمونه', 'نکته'],
            rows: [
                ['جدول', 'UPDATE users', 'تعیین جدول'],
                ['مقادیر', 'SET age = ?, email = ?', 'همراه با ?'],
                ['شرط', 'WHERE id = ?', 'الزامی'],
                ['انواع', 'bind_param("isi", ...)', 'ترتیب مهم است'],
                ['نتیجه', 'affected_rows', 'تعداد تغییرکرده'],
                ['بررسی', 'SELECT پس از UPDATE', 'تأیید نتیجه']
            ]
        },
        code: {
            caption: 'به‌روزرسانی سن و ایمیل یک کاربر',
            lang: 'php',
            source: String.raw`<?php
$conn = new mysqli("localhost", "root", "", "php_course");

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

$conn->set_charset("utf8mb4");

$age = 29;
$email = "sara.new@example.com";
$id = 1;

$stmt = $conn->prepare("UPDATE users SET age = ?, email = ? WHERE id = ?");
$stmt->bind_param("isi", $age, $email, $id);

if ($stmt->execute()) {
    echo "Updated rows: " . $stmt->affected_rows . "\n";
} else {
    echo "Error: " . $stmt->error . "\n";
}
$stmt->close();

$result = $conn->query("SELECT name, age, email FROM users WHERE id = 1");
$row = $result->fetch_assoc();
echo $row["name"] . " | " . $row["age"] . " | " . $row["email"] . "\n";

$conn->close();
?>`
        },
        extra: {
            caption: 'خروجی',
            lang: 'text',
            source: String.raw`Updated rows: 1
Sara | 29 | sara.new@example.com`
        },
        tip: 'اگر می‌خواهید تعداد سطرهای منطبق را حتی وقتی مقدار تغییر نکرده بدانید، در mysqli گزینهٔ CLIENT_FOUND_ROWS یا در PDO گزینهٔ PDO::MYSQL_ATTR_FOUND_ROWS را فعال کنید.'
    },
    {
        id: 'php-mysql-limit',
        num: '69',
        title: 'MySQL Limit Data',
        group: 'PHP MySQL Database',
        summary: 'بند LIMIT تعداد سطرهای برگشتی را محدود می‌کند و با OFFSET می‌توان از یک نقطه جلوتر رفت. ترکیب ORDER BY با LIMIT و OFFSET پایهٔ صفحه‌بندی (Pagination) نتایج است.',
        points: [
            'ساختار: SELECT ... FROM table ORDER BY column LIMIT تعداد OFFSET شروع.',
            'شمارش OFFSET از صفر شروع می‌شود؛ مثلاً LIMIT 2 OFFSET 2 سطرهای سوم و چهارم را می‌دهد.',
            'می‌توان از شکل کوتاه LIMIT offset, count هم استفاده کرد، اما شکل استاندارد با OFFSET خواناتر است.',
            'در prepared statement می‌توان LIMIT و OFFSET را با ? و نوع i فرستاد.',
            'برای صفحه‌بندی پایدار باید ORDER BY یکتایی مانند id یا ستون یکتا داشته باشید.',
            'تعداد کل صفحات از ceil(تعداد کل سطرها / تعداد هر صفحه) به دست می‌آید.',
            'OFFSETهای بسیار بزرگ کند می‌شوند؛ برای صفحه‌های انتهایی می‌توان از کلید صفحه‌بندی (Keyset Pagination) با WHERE id > ? استفاده کرد.'
        ],
        table: {
            headers: ['عبارت', 'معنی', 'نمونه'],
            rows: [
                ['LIMIT 5', 'حداکثر 5 سطر', 'SELECT ... LIMIT 5'],
                ['LIMIT 2 OFFSET 2', 'دو سطر از سطر سوم', 'صفحهٔ دوم'],
                ['LIMIT 2, 2', 'شکل کوتاه', 'offset, count'],
                ['ORDER BY id', 'ترتیب پایدار', 'لازم برای صفحه‌بندی'],
                ['COUNT(*)', 'تعداد کل', 'محاسبهٔ تعداد صفحه‌ها'],
                ['WHERE id > ?', 'صفحه‌بندی کلیدی', 'سریع‌تر برای صفحات بزرگ']
            ]
        },
        code: {
            caption: 'صفحهٔ دوم نتایج با LIMIT و OFFSET',
            lang: 'php',
            source: String.raw`<?php
$conn = new mysqli("localhost", "root", "", "php_course");

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

$conn->set_charset("utf8mb4");

$page = 2;
$perPage = 2;
$offset = ($page - 1) * $perPage;

$stmt = $conn->prepare(
    "SELECT id, name FROM users ORDER BY id LIMIT ? OFFSET ?"
);
$stmt->bind_param("ii", $perPage, $offset);
$stmt->execute();
$result = $stmt->get_result();

echo "Page $page:\n";
while ($row = $result->fetch_assoc()) {
    echo $row["id"] . " | " . $row["name"] . "\n";
}

$total = $conn->query("SELECT COUNT(*) AS c FROM users")->fetch_assoc()["c"];
$pages = (int) ceil($total / $perPage);
echo "Total users: $total\n";
echo "Total pages: $pages\n";

$stmt->close();
$conn->close();
?>`
        },
        extra: {
            caption: 'خروجی پس از حذف کاربر id=6 و با شش کاربر باقی‌مانده',
            lang: 'text',
            source: String.raw`Page 2:
3 | Mina
4 | Reza
Total users: 6
Total pages: 3`
        },
        tip: 'شمارهٔ صفحه را از ورودی کاربر همیشه به عدد صحیح مثبت تبدیل و محدود کنید تا OFFSET منفی یا بسیار بزرگ باعث خطا یا کندی نشود.'
    }
);
