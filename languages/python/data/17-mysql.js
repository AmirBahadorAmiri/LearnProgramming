COURSE_LESSONS.push(
    {
        id: 'py-mysql',
        num: '151',
        title: 'MySQL Get Started',
        group: 'Python MySQL',
        summary: 'برای اتصال پایتون به MySQL از درایور mysql-connector-python (یا PyMySQL) استفاده می‌شود. اتصال، اجرای دستور با پارامتر، تراکنش، خواندن نتیجه و مدیریت خطا اصول کار با پایگاه‌دادهٔ MySQL از پایتون هستند.',
        points: [
            'نصب و ورود: pip install mysql-connector-python سپس import mysql.connector. اتصال با mysql.connector.connect(host="localhost", user="root", password="...", database="school", port=3306) برقرار می‌شود؛ در پروژهٔ واقعی مشخصات اتصال را از متغیر محیطی یا فایل تنظیمات امن بخوانید.',
            'اتصال و مکان‌نما: connection.cursor() شیء cursor را می‌سازد که execute(query, params) را اجرا می‌کند؛ پس از پایان cursor.close() و connection.close() را صدا بزنید یا از try/finally استفاده کنید. اتصال‌ها می‌توانند با autocommit=True به‌صورت خودکار کامیت شوند.',
            'پارامترگذاری امن: به‌جای چسباندن مستقیم ورودی در رشتهٔ SQL از placeholder علامت %s استفاده کنید: cursor.execute("SELECT * FROM students WHERE age > %s", (18,)). این کار از SQL Injection جلوگیری می‌کند؛ علامت %s حتی برای رشته و عدد در MySQL Connector به کار می‌رود.',
            'اجرای DDL/DML: cursor.execute("CREATE TABLE IF NOT EXISTS students (...)")، INSERT با VALUES (%s, %s, %s)، UPDATE و DELETE. عملیات نوشتن تا فراخوانی connection.commit() پایدار نمی‌شوند و در صورت خطا می‌توان connection.rollback() کرد.',
            'درج چندتایی و شناسه: cursor.executemany("INSERT INTO students (name, age) VALUES (%s, %s)", rows) برای چند رکورد، cursor.lastrowid شناسهٔ آخرین درج و cursor.rowcount تعداد سطرهای تأثیرگرفته را برمی‌گرداند.',
            'خواندن نتیجه: cursor.fetchone() یک سطر (یا None)، cursor.fetchall() همهٔ سطرها و cursor.fetchmany(size) بخشی از آن‌ها را برمی‌گرداند. پیش‌فرض هر سطر tuple است؛ با cursor(dictionary=True) یا MySQLCursorDict می‌توان هر سطر را به‌صورت دیکشنری گرفت.',
            'تراکنش: عملیات مرتبط را با شروع تراکنش، commit در پایان و rollback در except مدیریت کنید. موتور InnoDB از تراکنش و کلید خارجی پشتیبانی می‌کند و برای داده‌های ضروری باید جدول را با ENGINE=InnoDB ساخت.',
            'مدیریت خطا: خطاهای اتصال و SQL از mysql.connector.Error ارث می‌برند؛ با try/except خطا را لاگ کنید، در پیام به کاربر جزئیات حساس (پسورد/ساختار داخلی) را افشا نکنید و در finally اتصال را ببندید. خطای Duplicate entry برای کلید یکتا نمونهٔ رایج است.',
            'پیکربندی و کارایی: می‌توان از connection pooling در برنامه‌های وب استفاده کرد، کوئری‌ها را با INDEX بهینه کرد، فقط ستون‌های لازم را SELECT کرد و از fetchall برای جدول‌های بسیار بزرگ پرهیز نمود. MySQL با utf8mb4 برای پشتیبانی کامل یونیکد و ایموجی تنظیم شود.',
            'امنیت: هرگز رمز عبور را در کد یا مخزن گیت قرار ندهید؛ از کاربر پایگاه‌داده با حداقل دسترسی (نه root) استفاده کنید، ورودی‌ها را با placeholder پاس دهید، خطاها را در لاگ سرور ثبت کنید و دسترسی شبکه‌ای MySQL را محدود کنید.'
        ],
        table: {
            headers: ['عملیات', 'کد/الگو', 'توضیح'],
            rows: [
                ['نصب', 'pip install mysql-connector-python', 'درایور رسمی MySQL'],
                ['اتصال', 'mysql.connector.connect(...)', 'host/user/password/database'],
                ['مکان‌نما', 'conn.cursor()', 'اجرای دستور'],
                ['اجرا', 'cursor.execute(sql, params)', 'پارامتردار و امن'],
                ['درج چندتایی', 'cursor.executemany(sql, rows)', 'افزودن چند رکورد'],
                ['تأیید تغییر', 'conn.commit()', 'ذخیرهٔ تراکنش'],
                ['بازگردانی', 'conn.rollback()', 'لغو تراکنش'],
                ['یک سطر', 'cursor.fetchone()', 'tuple یا dict'],
                ['همه سطرها', 'cursor.fetchall()', 'لیست نتایج'],
                ['تعداد/شناسه', 'cursor.rowcount / lastrowid', 'نتیجهٔ DML'],
                ['خطا', 'mysql.connector.Error', 'اتصال یا SQL'],
                ['اتصال dict', 'conn.cursor(dictionary=True)', 'خوانایی بیشتر']
            ]
        },
        code: {
            caption: 'اتصال، ساخت جدول، درج پارامتری و خواندن داده از MySQL',
            lang: 'python',
            source: `import mysql.connector
from mysql.connector import Error

connection = None

try:
    connection = mysql.connector.connect(
        host="localhost",
        user="root",
        password="YOUR_PASSWORD",
        database="school",
        port=3306,
    )

    cursor = connection.cursor(dictionary=True)

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS students (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            age INT NOT NULL,
            city VARCHAR(100)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    """)

    students = [
        ("Ali", 25, "Tehran"),
        ("Sara", 30, "Shiraz"),
        ("Reza", 17, "Tehran"),
    ]
    cursor.executemany(
        "INSERT INTO students (name, age, city) VALUES (%s, %s, %s)",
        students,
    )
    connection.commit()
    print("رکوردهای درج‌شده:", cursor.rowcount)

    cursor.execute(
        "SELECT id, name, age, city FROM students WHERE age >= %s ORDER BY age",
        (18,),
    )
    for row in cursor.fetchall():
        print(row["id"], row["name"], row["age"], row["city"])

    cursor.close()

except Error as error:
    if connection is not None:
        connection.rollback()
    print("خطای پایگاه‌داده:", error)
finally:
    if connection is not None and connection.is_connected():
        connection.close()
        print("اتصال بسته شد.")`
        },
        extra: {
            caption: 'به‌روزرسانی، حذف و تراکنش با rollback',
            lang: 'python',
            source: `import mysql.connector
from mysql.connector import Error

connection = mysql.connector.connect(
    host="localhost",
    user="root",
    password="YOUR_PASSWORD",
    database="school",
)

cursor = connection.cursor()

try:
    connection.start_transaction()

    cursor.execute(
        "UPDATE students SET city = %s WHERE name = %s",
        ("Isfahan", "Ali"),
    )
    print("سطرهای به‌روزرسانی‌شده:", cursor.rowcount)

    # عملیات دوم عمداً روی ناموجود اجرا می‌شود یا می‌تواند خطا بدهد
    cursor.execute(
        "INSERT INTO students (name, age, city) VALUES (%s, %s, %s)",
        ("Mina", 28, "Shiraz"),
    )
    new_id = cursor.lastrowid
    print("شناسهٔ جدید:", new_id)

    connection.commit()
    print("تراکنش ذخیره شد.")

    cursor.execute("SELECT COUNT(*) FROM students")
    print("تعداد کل دانشجویان:", cursor.fetchone()[0])

    # حذف یک رکورد مشخص
except Error as error:
    connection.rollback()
    print("عملیات لغو شد:", error)
finally:
    cursor.close()
    connection.close()

# نمونهٔ اتصال با PyMySQL (درایور جایگزین):
# import pymysql
# conn = pymysql.connect(host="localhost", user="root", password="...", database="school", cursorclass=pymysql.cursors.DictCursor)`
        },
        tip: 'همهٔ ورودی‌ها را با placeholder %s پاس دهید و هرگز کوئری را با f-string از ورودی کاربر نسازید؛ مشخصات اتصال را در متغیر محیطی نگه دارید و عملیات چندمرحله‌ای را داخل تراکنش با commit/rollback مدیریت کنید.'
    },
    {
        id: 'py-mysql-create-database',
        num: '152',
        title: 'MySQL Create Database',
        group: 'Python MySQL',
        summary: 'برای ساخت پایگاه‌دادهٔ MySQL از پایتون، ابتدا اتصال بدون نام پایگاه‌داده برقرار می‌شود و سپس دستور CREATE DATABASE با مکان‌نما اجرا می‌شود. مشخصات اتصال باید از تنظیمات امن یا متغیر محیطی بیاید.',
        points: [
            'اتصال سرور: mysql.connector.connect(host="localhost", user="root", password="...") بدون پارامتر database؛ سپس cursor = conn.cursor().',
            'ساخت پایگاه‌داده: cursor.execute("CREATE DATABASE IF NOT EXISTS school CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci")؛ IF NOT EXISTS از خطای وجود قبلی جلوگیری می‌کند.',
            'بررسی و انتخاب: SHOW DATABASES لیست را می‌دهد و USE school یا پارامتر database="school" در اتصال، پایگاه‌دادهٔ فعال را تعیین می‌کند.',
            'ایمنی: نام پایگاه‌داده را از ورودی آزاد کاربر نسازید؛ در صورت نیاز آن را با فهرست مجاز بررسی کنید. تغییرات DDL در MySQL معمولاً خودکار commit می‌شوند.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['اتصال بدون db', 'connect(host, user, password)', 'ساخت پایگاه‌داده'],
                ['ساخت', 'CREATE DATABASE IF NOT EXISTS', 'با کدگذاری utf8mb4'],
                ['لیست', 'SHOW DATABASES', 'بررسی وجود'],
                ['انتخاب', 'USE school / database=', 'پایگاه‌دادهٔ فعال']
            ]
        },
        code: {
            caption: 'ساخت پایگاه‌داده و انتخاب آن',
            lang: 'python',
            source: `import mysql.connector
from mysql.connector import Error

try:
    conn = mysql.connector.connect(
        host="localhost",
        user="root",
        password="secret",
    )
    cursor = conn.cursor()
    cursor.execute(
        "CREATE DATABASE IF NOT EXISTS school "
        "CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci"
    )
    cursor.execute("SHOW DATABASES")
    databases = [row[0] for row in cursor.fetchall()]
    print("school exists:", "school" in databases)

    conn.database = "school"
    print("current database:", conn.database)
except Error as error:
    print("mysql error:", error)
finally:
    if "cursor" in locals():
        cursor.close()
    if "conn" in locals() and conn.is_connected():
        conn.close()
`
        },
        extra: {
            caption: 'بررسی وجود پایگاه‌داده با اطلاعات_SCHEMA',
            lang: 'python',
            source: `import mysql.connector

conn = mysql.connector.connect(host="localhost", user="root", password="secret")
cursor = conn.cursor()
cursor.execute(
    "SELECT SCHEMA_NAME FROM INFORMATION_SCHEMA.SCHEMATA WHERE SCHEMA_NAME = %s",
    ("school",),
)
exists = cursor.fetchone() is not None
if not exists:
    cursor.execute("CREATE DATABASE school")
    print("database created")
else:
    print("database already exists")
cursor.close()
conn.close()
`
        },
        tip: 'نام پایگاه‌داده و شناسه‌ها را نمی‌توان با placeholder پارامتری کرد؛ آن‌ها را فقط از مقادیر ثابت یا فهرست مجاز انتخاب کنید و مقادیر داده را همیشه با %s پاس دهید.'
    },
    {
        id: 'py-mysql-create-table',
        num: '153',
        title: 'MySQL Create Table',
        group: 'Python MySQL',
        summary: 'ساخت جدول در MySQL با CREATE TABLE انجام می‌شود و باید نوع داده، کلید اصلی، محدودیت‌ها و موتور InnoDB را مشخص کرد. جدول‌ها را با utf8mb4 بسازید تا متن فارسی و یونیکد کامل پشتیبانی شود.',
        points: [
            'انواع رایج: INT، BIGINT، VARCHAR(n)، TEXT، DECIMAL(p, s) برای پول، DATE/DATETIME/TIMESTAMP و BOOLEAN؛ برای پول از FLOAT پرهیز کنید.',
            'کلید و محدودیت: id INT AUTO_INCREMENT PRIMARY KEY، NOT NULL، UNIQUE، DEFAULT و CHECK؛ برای روابط از FOREIGN KEY استفاده کنید.',
            'موتور و کدگذاری: ENGINE=InnoDB و DEFAULT CHARSET=utf8mb4 COLLATE utf8mb4_unicode_ci؛ InnoDB کلید خارجی و تراکنش را پشتیبانی می‌کند.',
            'تغییر ساختار: ALTER TABLE برای افزودن/حذف ستون یا ایندکس و SHOW TABLES / DESCRIBE برای بررسی ساختار؛ در پایتون با cursor.execute و پارامتر %s برای مقادیر استفاده کنید.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['کلیات', 'CREATE TABLE IF NOT EXISTS', 'اجرای ایمن'],
                ['شناسه', 'INT AUTO_INCREMENT PRIMARY KEY', 'کلید اصلی'],
                ['متن', 'VARCHAR(100)', 'کوتاه؛ TEXT بلند'],
                ['پول', 'DECIMAL(10, 2)', 'دقت اعشار'],
                ['موتور', 'ENGINE=InnoDB', 'تراکنش و کلید خارجی']
            ]
        },
        code: {
            caption: 'ساخت جدول دانشجویان و ثبت ساختار',
            lang: 'python',
            source: `import mysql.connector

conn = mysql.connector.connect(
    host="localhost", user="root", password="secret", database="school"
)
cursor = conn.cursor()

cursor.execute("""
CREATE TABLE IF NOT EXISTS students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE,
    age INT CHECK (age >= 0),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
""")

cursor.execute("SHOW TABLES")
print("tables:", cursor.fetchall())
cursor.execute("DESCRIBE students")
for column in cursor.fetchall():
    print(column[0], column[1], column[2], column[3])

cursor.close()
conn.close()
`
        },
        extra: {
            caption: 'افزودن ستون و استفاده از Decimal برای پول',
            lang: 'python',
            source: `import mysql.connector
from decimal import Decimal

conn = mysql.connector.connect(
    host="localhost", user="root", password="secret", database="school"
)
cursor = conn.cursor()
cursor.execute("""
CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(120) NOT NULL,
    price DECIMAL(10, 2) NOT NULL DEFAULT 0.00
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
""")
cursor.execute("SHOW COLUMNS FROM products LIKE 'stock'")
if cursor.fetchone() is None:
    cursor.execute("ALTER TABLE products ADD COLUMN stock INT NOT NULL DEFAULT 0")
cursor.execute("INSERT INTO products (title, price, stock) VALUES (%s, %s, %s)",
               ("دفتر", Decimal("45000.50"), 12))
conn.commit()
print("inserted id:", cursor.lastrowid)
cursor.close()
conn.close()
`
        },
        tip: 'از CREATE TABLE IF NOT EXISTS استفاده کنید اما از ساخت خودکار جدول بدون بررسی طرح پرهیز کنید؛ ساختار جدول را در کد یا فایل migration نگه دارید و از DECIMAL برای مبالغ و ذخیرهٔ تاریخ به‌وقت محلی/UTC آگاهانه استفاده کنید.'
    },
    {
        id: 'py-mysql-insert',
        num: '154',
        title: 'MySQL Insert',
        group: 'Python MySQL',
        summary: 'درج داده در MySQL با INSERT INTO و placeholder %s انجام می‌شود. برای چند رکورد از executemany و برای دریافت شناسهٔ رکورد جدید از lastrowid استفاده کنید.',
        points: [
            'درج تکی: cursor.execute("INSERT INTO students (name, email, age) VALUES (%s, %s, %s)", ("سارا", "sara@example.com", 20)) و سپس conn.commit().',
            'درج چندتایی: cursor.executemany(sql, rows) با لیست تاپل‌ها؛ سریع‌تر و در یک تراکنش انجام می‌شود. cursor.rowcount تعداد رکوردها را می‌دهد.',
            'شناسه و خطا: cursor.lastrowid شناسهٔ آخرین درج است؛ نقض UNIQUE یا NOT NULL خطای mysql.connector.IntegrityError می‌دهد که باید مدیریت شود.',
            'امنیت: هرگز مقادیر را با f-string به SQL نچسبانید؛ علامت %s در MySQL Connector برای انواع مختلف (رشته، عدد، تاریخ) کار می‌کند.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['درج تکی', 'execute(sql, params)', 'placeholder %s'],
                ['درج چندتایی', 'executemany(sql, rows)', 'سریع‌تر'],
                ['شناسه', 'cursor.lastrowid', 'رکورد جدید'],
                ['تأیید', 'conn.commit()', 'ذخیرهٔ تراکنش'],
                ['خطای یکتا', 'IntegrityError', 'مدیریت در except']
            ]
        },
        code: {
            caption: 'درج تکی و چندتایی در MySQL',
            lang: 'python',
            source: `import mysql.connector
from mysql.connector import Error

conn = mysql.connector.connect(
    host="localhost", user="root", password="secret", database="school"
)
cursor = conn.cursor()

cursor.execute("""
CREATE TABLE IF NOT EXISTS students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE,
    age INT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
""")

cursor.execute(
    "INSERT INTO students (name, email, age) VALUES (%s, %s, %s)",
    ("سارا", "sara@example.com", 20),
)
print("new id:", cursor.lastrowid)

rows = [("علی", "ali@example.com", 22), ("مریم", "maryam@example.com", 19)]
cursor.executemany("INSERT INTO students (name, email, age) VALUES (%s, %s, %s)", rows)
print("inserted:", cursor.rowcount)
conn.commit()

try:
    cursor.execute("INSERT INTO students (name, email, age) VALUES (%s, %s, %s)",
                   ("سارا", "sara@example.com", 21))
    conn.commit()
except Error as error:
    conn.rollback()
    print("insert failed:", error)

cursor.close()
conn.close()
`
        },
        extra: {
            caption: 'درج ایمن از دیکشنری',
            lang: 'python',
            source: `import mysql.connector

conn = mysql.connector.connect(
    host="localhost", user="root", password="secret", database="school"
)
cursor = conn.cursor(dictionary=True)
students = [
    {"name": "رضا", "email": "reza@example.com", "age": 21},
    {"name": "مینا", "email": "mina@example.com", "age": 19},
]
cursor.executemany(
    "INSERT INTO students (name, email, age) VALUES (%(name)s, %(email)s, %(age)s)",
    students,
)
conn.commit()
cursor.execute("SELECT id, name FROM students ORDER BY id DESC LIMIT 2")
print(cursor.fetchall())
cursor.close()
conn.close()
`
        },
        tip: 'در MySQL عملیات نوشتن تا commit پایدار نمی‌شوند؛ اگر autocommit را روشن نکرده‌اید حتماً commit یا rollback کنید و برای درج انبوه (چند هزار رکورد) از executemany و تراکنش‌های بزرگ‌تر استفاده کنید.'
    },
    {
        id: 'py-mysql-select',
        num: '155',
        title: 'MySQL Select',
        group: 'Python MySQL',
        summary: 'دستور SELECT داده‌ها را از جدول MySQL می‌خواند. مکان‌نما با fetchone، fetchmany و fetchall نتیجه را برمی‌گرداند و با dictionary=True می‌توان هر سطر را به‌صورت دیکشنری گرفت.',
        points: [
            'اجرا و واکشی: cursor.execute("SELECT id, name, age FROM students") و سپس fetchone() یک سطر/None، fetchall() لیست تاپل‌ها و fetchmany(n) چند سطر.',
            'سطر دیکشنری: conn.cursor(dictionary=True) یا MySQLCursorDict نام ستون‌ها را کلید می‌کند و خواندن کد را خواناتر می‌کند.',
            'انتخاب ستون: به جای SELECT * فقط ستون‌های لازم را بیاورید، با LIMIT نتیجه را محدود کنید و از fetchall روی جدول‌های بزرگ پرهیز کنید.',
            'مشخصات اتصال: connect با database="school" و charset="utf8mb4" تا متن فارسی درست برگردد؛ خطاهای اتصال و SQL در mysql.connector.Error مدیریت شوند.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['یک سطر', 'cursor.fetchone()', 'تاپل یا دیکشنری'],
                ['همه سطرها', 'cursor.fetchall()', 'برای نتایج کوچک'],
                ['سطر دیکشنری', 'conn.cursor(dictionary=True)', 'دسترسی با نام ستون'],
                ['تعداد', 'SELECT COUNT(*)', 'یک سطر یک‌مقداری']
            ]
        },
        code: {
            caption: 'خواندن داده با مکان‌نمای دیکشنری',
            lang: 'python',
            source: `import mysql.connector

conn = mysql.connector.connect(
    host="localhost", user="root", password="secret",
    database="school", charset="utf8mb4",
)
cursor = conn.cursor(dictionary=True)
cursor.execute("SELECT id, name, age FROM students ORDER BY id LIMIT %s", (5,))
for row in cursor.fetchall():
    print(row["id"], row["name"], row["age"])

cursor.execute("SELECT COUNT(*) AS total, AVG(age) AS avg_age FROM students")
summary = cursor.fetchone()
print("total:", summary["total"], "avg:", round(summary["avg_age"] or 0, 1))

cursor.close()
conn.close()
`
        },
        extra: {
            caption: 'واکشی تدریجی با fetchmany و پارامتر',
            lang: 'python',
            source: `import mysql.connector

conn = mysql.connector.connect(
    host="localhost", user="root", password="secret", database="school"
)
cursor = conn.cursor()
cursor.execute("SELECT id, name FROM students WHERE age >= %s ORDER BY id", (18,))
while True:
    rows = cursor.fetchmany(3)
    if not rows:
        break
    print(rows)

cursor.execute("SELECT name FROM students WHERE id = %s", (99999,))
print("not found:", cursor.fetchone())
cursor.close()
conn.close()
`
        },
        tip: 'بعد از fetchall داده‌ها آزاد نمی‌شوند تا cursor را ببندید؛ برای پرس‌وجوهای تکراری پارامتر %s را با تاپل بدهید و هرگز LIMIT را با چسباندن رشتهٔ کاربر نسازید (مقدار عددی را اعتبارسنجی یا با %s پاس دهید).'
    },
    {
        id: 'py-mysql-where',
        num: '156',
        title: 'MySQL Where',
        group: 'Python MySQL',
        summary: 'شرط WHERE در MySQL برای فیلتر سطرها بر اساس مقایسه، الگو و مقدار NULL به کار می‌رود. مقادیر را همیشه با %s پاس دهید تا SQL Injection رخ ندهد.',
        points: [
            'عملگرها: =، !=، <>، <، >، <=، >=، BETWEEN ... AND ...، IN (%s, %s)، LIKE با % و _ و IS NULL / IS NOT NULL.',
            'ترکیب شرط‌ها: AND، OR، NOT با پرانتز برای اولویت‌بندی؛ WHERE قبل از GROUP BY و ORDER BY اعمال می‌شود.',
            'پارامتر امن: cursor.execute("SELECT * FROM students WHERE age >= %s AND name LIKE %s", (18, "%س%"))؛ مقدار LIKE را به‌عنوان پارامتر بفرستید.',
            'عملگرهای متنی: MySQL LIKE به‌طور پیش‌فرض به بزرگی/کوچکی حروف حساس نیست (بسته به collation)؛ برای حساسیت از BINARY یا collation مشخص استفاده کنید.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['مقایسه', 'WHERE age >= %s', 'پارامتری'],
                ['بازه', 'BETWEEN %s AND %s', 'شامل دو سر'],
                ['الگو', 'LIKE %s', '% و _'],
                ['مجموعه', 'IN (%s, %s)', 'چند مقدار'],
                ['NULL', 'IS NULL / IS NOT NULL', 'نه = NULL']
            ]
        },
        code: {
            caption: 'فیلتر با WHERE و پارامترهای امن',
            lang: 'python',
            source: `import mysql.connector

conn = mysql.connector.connect(
    host="localhost", user="root", password="secret", database="school"
)
cursor = conn.cursor(dictionary=True)

query = """
SELECT id, name, age, email
FROM students
WHERE age >= %s AND (name LIKE %s OR email IS NULL)
ORDER BY age DESC
"""
cursor.execute(query, (18, "%س%"))
for row in cursor.fetchall():
    print(row)

cursor.execute("SELECT COUNT(*) AS total FROM students WHERE age BETWEEN %s AND %s", (18, 30))
print("count:", cursor.fetchone()["total"])
cursor.close()
conn.close()
`
        },
        extra: {
            caption: 'استفاده از IN و شرط ترکیبی',
            lang: 'python',
            source: `import mysql.connector

conn = mysql.connector.connect(
    host="localhost", user="root", password="secret", database="school"
)
cursor = conn.cursor()
cursor.execute("""
CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    customer VARCHAR(100),
    status VARCHAR(20),
    total DECIMAL(10, 2)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
""")
cursor.execute(
    "SELECT id, customer, total FROM orders WHERE status IN (%s, %s) AND total > %s",
    ("paid", "shipped", 100000),
)
print(cursor.fetchall())
cursor.close()
conn.close()
`
        },
        tip: 'در MySQL نیز NULL = NULL مقدار درست نمی‌دهد؛ از IS NULL استفاده کنید. برای فیلتر عددی/متنی مقدار را با %s بدهید و از قرار دادن مستقیم رشتهٔ کاربر در ORDER BY یا نام ستون خودداری کنید.'
    },
    {
        id: 'py-mysql-order-by',
        num: '157',
        title: 'MySQL Order By',
        group: 'Python MySQL',
        summary: 'دستور ORDER BY نتیجهٔ کوئری MySQL را بر اساس یک یا چند ستون صعودی یا نزولی مرتب می‌کند. ترکیب آن با LIMIT برای صفحه‌بندی و گرفتن رکوردهای برتر رایج است.',
        points: [
            'ساختار: SELECT name, age FROM students ORDER BY age DESC, name ASC؛ ASC پیش‌فرض است و هر ستون جهت جداگانه دارد.',
            'صفحه‌بندی: LIMIT %s OFFSET %s؛ برای پیمایش پایدار ترتیب را با یک ستون یکتا مثل id قطعی کنید.',
            'NULLها: در MySQL NULL در ASC اول و در DESC آخر می‌آید؛ برای ترتیب دلخواه از ORDER BY col IS NULL, col استفاده کنید.',
            'کارایی: ایندکس مناسب روی ستون‌های ORDER BY/WHERE سرعت را زیاد می‌کند؛ مرتب‌سازی ستون‌های محاسباتی یا توابع ممکن است نتواند از ایندکس استفاده کند.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['صعودی', 'ORDER BY age ASC', 'پیش‌فرض'],
                ['نزولی', 'ORDER BY score DESC', 'بزرگ به کوچک'],
                ['چند ستون', 'ORDER BY team, score DESC', 'اولویت'],
                ['صفحه‌بندی', 'LIMIT %s OFFSET %s', 'ترکیب با ترتیب']
            ]
        },
        code: {
            caption: 'مرتب‌سازی و صفحه‌بندی نتایج MySQL',
            lang: 'python',
            source: `import mysql.connector

conn = mysql.connector.connect(
    host="localhost", user="root", password="secret", database="school"
)
cursor = conn.cursor(dictionary=True)

cursor.execute("""
SELECT id, name, age FROM students
ORDER BY age DESC, name ASC
LIMIT %s
""", (5,))
print(cursor.fetchall())

page, size = 2, 3
cursor.execute("""
SELECT id, name, age FROM students
ORDER BY id ASC
LIMIT %s OFFSET %s
""", (size, (page - 1) * size))
print("page", page, cursor.fetchall())
cursor.close()
conn.close()
`
        },
        extra: {
            caption: 'مرتب‌سازی گروهی با تجمیع',
            lang: 'python',
            source: `import mysql.connector

conn = mysql.connector.connect(
    host="localhost", user="root", password="secret", database="school"
)
cursor = conn.cursor()
cursor.execute("""
SELECT status, COUNT(*) AS cnt, SUM(total) AS revenue
FROM orders
GROUP BY status
ORDER BY revenue DESC
""")
for status, cnt, revenue in cursor.fetchall():
    print(status, cnt, revenue)
cursor.close()
conn.close()
`
        },
        tip: 'بدون ORDER BY ترتیب نتایج تضمین‌شده نیست؛ در صفحه‌بندی با OFFSET زیاد کارایی کاهش می‌یابد و می‌توان از cursor-based pagination (WHERE id > last_id ORDER BY id LIMIT n) استفاده کرد.'
    },
    {
        id: 'py-mysql-delete',
        num: '158',
        title: 'MySQL Delete',
        group: 'Python MySQL',
        summary: 'دستور DELETE سطرهای منطبق با شرط را از جدول MySQL حذف می‌کند. حذف بدون WHERE همهٔ رکوردها را پاک می‌کند و اگر جدول با ON DELETE CASCADE مرتبط باشد، حذف والد روی فرزندان اثر می‌گذارد.',
        points: [
            'حذف شرطی: cursor.execute("DELETE FROM students WHERE id = %s", (student_id,)) و سپس conn.commit()؛ cursor.rowcount تعداد سطرهای حذف‌شده را می‌دهد.',
            'حذف گروهی: DELETE FROM logs WHERE created_at < %s؛ قبل از اجرا با SELECT COUNT(*) تعداد رکوردهای هدف را بررسی کنید.',
            'کلید خارجی: در InnoDB اگر ON DELETE CASCADE تعریف شده باشد فرزندان حذف می‌شوند و اگر RESTRICT باشد حذف والد با خطای کلید خارجی متوقف می‌شود.',
            'بازگردانی: DELETE قابل rollback است اگر پیش از commit باشد؛ پس از commit فقط با پشتیبان قابل بازگشت است. برای پاک‌سازی کامل و سریع گاهی TRUNCATE TABLE استفاده می‌شود که DDL است و rollback نمی‌شود.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['شرطی', 'DELETE FROM t WHERE ...', 'حذف انتخابی'],
                ['تعداد', 'cursor.rowcount', 'سطرهای حذف‌شده'],
                ['تأیید', 'conn.commit()', 'ثبت تغییر'],
                ['کاسکید', 'ON DELETE CASCADE', 'حذف فرزندان']
            ]
        },
        code: {
            caption: 'حذف امن با شرط و بررسی تعداد',
            lang: 'python',
            source: `import mysql.connector

conn = mysql.connector.connect(
    host="localhost", user="root", password="secret", database="school"
)
cursor = conn.cursor()

cursor.execute("SELECT COUNT(*) FROM students WHERE age < %s", (15,))
print("to delete:", cursor.fetchone()[0])

cursor.execute("DELETE FROM students WHERE age < %s", (15,))
print("deleted:", cursor.rowcount)
conn.commit()

cursor.execute("DELETE FROM students WHERE id = %s", (999999,))
print("missing deleted:", cursor.rowcount)
conn.commit()
cursor.close()
conn.close()
`
        },
        extra: {
            caption: 'حذف با تراکنش و rollback',
            lang: 'python',
            source: `import mysql.connector
from mysql.connector import Error

conn = mysql.connector.connect(
    host="localhost", user="root", password="secret", database="school"
)
cursor = conn.cursor()
try:
    cursor.execute("DELETE FROM orders WHERE status = %s", ("cancelled",))
    print("pending delete:", cursor.rowcount)
    # اگر شرط کسب‌وکار برقرار نیست، تغییر را لغو می‌کنیم
    should_commit = cursor.rowcount < 100
    if should_commit:
        conn.commit()
        print("committed")
    else:
        conn.rollback()
        print("rolled back")
except Error as error:
    conn.rollback()
    print("delete failed:", error)
finally:
    cursor.close()
    conn.close()
`
        },
        tip: 'قبل از DELETE همان شرط را با SELECT اجرا کنید و پشتیبان داشته باشید؛ برای حذف‌های انبوه در چند دسته و با تراکنش‌های کوچک‌تر عمل کنید تا قفل طولانی و لاگ زیاد ایجاد نشود.'
    },
    {
        id: 'py-mysql-drop-table',
        num: '159',
        title: 'MySQL Drop Table',
        group: 'Python MySQL',
        summary: 'دستور DROP TABLE جدول و داده‌های آن را به‌طور کامل حذف می‌کند. این عملیات برگشت‌ناپذیر است و ساختار جدول نیز از بین می‌رود؛ برخلاف DELETE که فقط سطرها را پاک می‌کند.',
        points: [
            'ساختار: DROP TABLE IF EXISTS students؛ IF EXISTS از خطای نبود جدول جلوگیری می‌کند و DROP TABLE بدون آن در صورت نبود جدول خطا می‌دهد.',
            'تفاوت‌ها: TRUNCATE TABLE سطرها را پاک و ساختار را نگه می‌دارد؛ DROP TABLE ساختار و ایندکس‌ها را هم حذف می‌کند؛ DELETE شرطی و قابل rollback است.',
            'کلید خارجی: اگر جدول دیگری به این جدول ارجاع دهد، MySQL حذف را متوقف می‌کند مگر FOREIGN_KEY_CHECKS غیرفعال شود که خطرناک است؛ ابتدا جدول‌های فرزند را حذف یا رابطه را تغییر دهید.',
            'در پایتون: cursor.execute("DROP TABLE IF EXISTS temp_data")؛ حذف پایگاه‌داده با DROP DATABASE انجام می‌شود که حتی خطرناک‌تر است و باید با احتیاط و مجوز انجام شود.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['حذف جدول', 'DROP TABLE IF EXISTS', 'ساختار + داده'],
                ['خالی‌کردن', 'TRUNCATE TABLE', 'فقط داده'],
                ['حذف شرطی', 'DELETE ... WHERE', 'قابل rollback تا commit'],
                ['پایگاه‌داده', 'DROP DATABASE', 'حذف کل پایگاه‌داده']
            ]
        },
        code: {
            caption: 'بررسی وجود جدول و حذف امن',
            lang: 'python',
            source: `import mysql.connector

conn = mysql.connector.connect(
    host="localhost", user="root", password="secret", database="school"
)
cursor = conn.cursor()

cursor.execute("""
SELECT COUNT(*) FROM INFORMATION_SCHEMA.TABLES
WHERE TABLE_SCHEMA = %s AND TABLE_NAME = %s
""", ("school", "temp_data"))
exists = cursor.fetchone()[0] > 0
print("exists before:", exists)

cursor.execute("DROP TABLE IF EXISTS temp_data")
cursor.execute("""
SELECT COUNT(*) FROM INFORMATION_SCHEMA.TABLES
WHERE TABLE_SCHEMA = %s AND TABLE_NAME = %s
""", ("school", "temp_data"))
print("exists after:", cursor.fetchone()[0] > 0)
cursor.close()
conn.close()
`
        },
        extra: {
            caption: 'ساخت و حذف جدول موقت',
            lang: 'python',
            source: `import mysql.connector

conn = mysql.connector.connect(
    host="localhost", user="root", password="secret", database="school"
)
cursor = conn.cursor()
cursor.execute("DROP TEMPORARY TABLE IF EXISTS summary_tmp")
cursor.execute("CREATE TEMPORARY TABLE summary_tmp (id INT, total DECIMAL(10, 2))")
cursor.execute("INSERT INTO summary_tmp VALUES (%s, %s)", (1, 5000))
cursor.execute("SELECT * FROM summary_tmp")
print(cursor.fetchall())
cursor.execute("DROP TEMPORARY TABLE summary_tmp")
cursor.close()
conn.close()
`
        },
        tip: 'DROP را فقط روی جدول‌هایی اجرا کنید که مطمئنید داده‌هایشان پشتیبان شده یا موقتی هستند؛ در محیط تولید از حساب کاربری با دسترسی محدود (بدون DROP) استفاده کنید و نام جدول را از ورودی کاربر نپذیرید.'
    },
    {
        id: 'py-mysql-update',
        num: '160',
        title: 'MySQL Update',
        group: 'Python MySQL',
        summary: 'دستور UPDATE مقدار ستون‌های سطرهای منطبق با شرط WHERE را در MySQL تغییر می‌دهد. همهٔ مقادیر باید با placeholder %s پاس داده شوند و تغییرات با commit ثبت شوند.',
        points: [
            'ساختار: cursor.execute("UPDATE students SET age = %s WHERE id = %s", (21, 5))؛ چند ستون با کاما: SET age = %s, email = %s.',
            'تغییر نسبی و امنیت: SET balance = balance + %s مقدار را نسبت به مقدار فعلی تغییر می‌دهد؛ شرط WHERE را همیشه با پارامتر بدهید تا همهٔ سطرها ناخواسته تغییر نکنند.',
            'تعداد تغییر: cursor.rowcount تعداد سطرهای منطبق را برمی‌گرداند (حتی اگر مقدار جدید با قبلی یکی باشد در MySQL به‌طور پیش‌فرض سطر تغییر یافته محسوب نمی‌شود مگر CLIENT_FOUND_ROWS).',
            'تراکنش: در except خطا rollback و در پایان commit کنید؛ برای به‌روزرسانی هم‌زمان چند جدول از تراکنش و قفل‌های مناسب استفاده کنید.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['ساختار', 'UPDATE t SET col = %s WHERE ...', 'مقدار پارامتری'],
                ['چند ستون', 'SET a = %s, b = %s', 'با کاما'],
                ['افزایش نسبی', 'SET x = x + %s', 'مقدار فعلی'],
                ['تعداد', 'cursor.rowcount', 'سطرهای تأثیرگرفته']
            ]
        },
        code: {
            caption: 'به‌روزرسانی امن در MySQL',
            lang: 'python',
            source: `import mysql.connector

conn = mysql.connector.connect(
    host="localhost", user="root", password="secret", database="school"
)
cursor = conn.cursor()
try:
    cursor.execute(
        "UPDATE students SET age = %s WHERE email = %s",
        (23, "sara@example.com"),
    )
    print("updated rows:", cursor.rowcount)
    conn.commit()

    cursor.execute(
        "UPDATE students SET age = age + %s WHERE age < %s",
        (1, 18),
    )
    print("batch updated:", cursor.rowcount)
    conn.commit()
except mysql.connector.Error as error:
    conn.rollback()
    print("update failed:", error)
finally:
    cursor.close()
    conn.close()
`
        },
        extra: {
            caption: 'تغییر چند ستون و بررسی با SELECT',
            lang: 'python',
            source: `import mysql.connector

conn = mysql.connector.connect(
    host="localhost", user="root", password="secret", database="school"
)
cursor = conn.cursor(dictionary=True)
cursor.execute("SELECT name, age FROM students WHERE id = %s", (1,))
before = cursor.fetchone()
print("before:", before)

cursor.execute(
    "UPDATE students SET name = %s, age = %s WHERE id = %s",
    ("سارا محمدی", 21, 1),
)
conn.commit()
cursor.execute("SELECT name, age FROM students WHERE id = %s", (1,))
print("after:", cursor.fetchone())
cursor.close()
conn.close()
`
        },
        tip: 'UPDATE بدون WHERE کل جدول را تغییر می‌دهد؛ ابتدا همان شرط را با SELECT آزمایش کنید و تغییرات مهم را در تراکنش نگه دارید. برای به‌روزرسانی بر اساس دادهٔ جدول دیگر از UPDATE JOIN استفاده کنید.'
    },
    {
        id: 'py-mysql-limit',
        num: '161',
        title: 'MySQL Limit',
        group: 'Python MySQL',
        summary: 'محدودکنندهٔ LIMIT تعداد سطرهای برگشتی را کنترل می‌کند و همراه OFFSET یا شکل کوتاه LIMIT offset, count برای صفحه‌بندی به کار می‌رود. ORDER BY همراه آن ترتیب صفحه‌بندی را قطعی می‌کند.',
        points: [
            'شکل‌ها: LIMIT 5 برای پنج سطر اول، LIMIT 5 OFFSET 10 یا LIMIT 10, 5 (ابتدا offset سپس count) برای صفحهٔ سوم با اندازهٔ ۵.',
            'پارامتردهی: در MySQL Connector می‌توان LIMIT %s OFFSET %s را با اعداد صحیح پاس داد؛ نوع را int تبدیل کنید چون رشته ممکن است باعث خطای نحو شود.',
            'صفحه‌بندی پایدار: ORDER BY id ASC را اضافه کنید؛ بدون ترتیب، صفحه‌های متوالی می‌توانند رکورد تکراری یا حذف‌شده نشان دهند.',
            'کارایی OFFSET زیاد: MySQL باید offset + count سطر را بخواند و دور بریزد؛ برای صفحه‌های عمیق از keyset pagination (WHERE id > last_id ORDER BY id LIMIT n) استفاده کنید.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['مقدار ثابت', 'LIMIT 5', 'پنج سطر'],
                ['صفحه', 'LIMIT %s OFFSET %s', 'count و offset'],
                ['شکل کوتاه', 'LIMIT offset, count', 'ترتیب برعکس'],
                ['صفحهٔ پایدار', 'ORDER BY id + LIMIT', 'بدون نتیجهٔ تکراری'],
                ['Keyset', 'WHERE id > %s LIMIT %s', 'برای صفحه‌های عمیق']
            ]
        },
        code: {
            caption: 'صفحه‌بندی نتایج MySQL',
            lang: 'python',
            source: `import mysql.connector

conn = mysql.connector.connect(
    host="localhost", user="root", password="secret", database="school"
)
cursor = conn.cursor(dictionary=True)

page_size = 3
page_number = 1

def fetch_page(page):
    offset = (page - 1) * page_size
    cursor.execute(
        "SELECT id, name, age FROM students ORDER BY id ASC LIMIT %s OFFSET %s",
        (page_size, offset),
    )
    return cursor.fetchall()

print("page 1:", fetch_page(1))
print("page 2:", fetch_page(2))
cursor.close()
conn.close()
`
        },
        extra: {
            caption: 'صفحه‌بندی Keyset با LIMIT و شرط',
            lang: 'python',
            source: `import mysql.connector

conn = mysql.connector.connect(
    host="localhost", user="root", password="secret", database="school"
)
cursor = conn.cursor(dictionary=True)

def next_page(last_id, size=5):
    cursor.execute(
        "SELECT id, name FROM students WHERE id > %s ORDER BY id ASC LIMIT %s",
        (last_id, size),
    )
    rows = cursor.fetchall()
    new_last = rows[-1]["id"] if rows else last_id
    return rows, new_last

first_page, cursor_id = next_page(0)
second_page, _ = next_page(cursor_id)
print("first:", len(first_page), "second:", len(second_page))
cursor.close()
conn.close()
`
        },
        tip: 'برای صفحه‌بندی همیشه ORDER BY اضافه کنید و مقدار OFFSET را از ورودی عدد صحیح معتبر بسازید؛ در جدول‌های بزرگ OFFSET خیلی بزرگ کند است و keyset pagination جایگزین بهتری است.'
    },
    {
        id: 'py-mysql-join',
        num: '162',
        title: 'MySQL Join',
        group: 'Python MySQL',
        summary: 'JOIN جدول‌های مرتبط MySQL را بر اساس کلید مشترک ترکیب می‌کند. INNER JOIN فقط تطابق‌ها، LEFT JOIN همهٔ سطرهای جدول چپ و تطابق‌های راست و RIGHT JOIN برعکس آن را برمی‌گرداند.',
        points: [
            'INNER JOIN: SELECT s.name, c.title FROM students s INNER JOIN courses c ON s.course_id = c.id؛ فقط سطرهایی که در هر دو جدول تطابق دارند.',
            'LEFT JOIN: همهٔ دانشجویان حتی بدون دوره را برمی‌گرداند: LEFT JOIN enrollments e ON s.id = e.student_id؛ مقدار NULL در ستون‌های جدول راست نشانهٔ نبود تطابق است.',
            'جمع‌بندی با JOIN: SELECT s.name, COUNT(e.course_id) AS courses FROM students s LEFT JOIN enrollments e ON s.id = e.student_id GROUP BY s.id, s.name.',
            'کارایی و نام‌گذاری: با alias (مثل s و e) کوئری خواناتر شود؛ FOREIGN KEY و ایندکس روی ستون‌های JOIN سرعت را تضمین می‌کنند و parser SQL از JOIN تودرتو به‌جای where قدیمی بهتر پشتیبانی می‌کند.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['INNER JOIN', 'ON s.id = e.student_id', 'فقط تطابق‌ها'],
                ['LEFT JOIN', 'همهٔ چپ + تطابق‌ها', 'NULL برای بی‌تطابق'],
                ['RIGHT JOIN', 'همهٔ راست', 'معکوس LEFT'],
                ['جمع‌بندی', 'GROUP BY + COUNT', 'گزارش ترکیبی']
            ]
        },
        code: {
            caption: 'ساخت جدول‌ها و استفاده از INNER/LEFT JOIN',
            lang: 'python',
            source: `import mysql.connector

conn = mysql.connector.connect(
    host="localhost", user="root", password="secret", database="school"
)
cursor = conn.cursor()
cursor.execute("SET FOREIGN_KEY_CHECKS = 1")
cursor.execute("""
CREATE TABLE IF NOT EXISTS courses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
""")
cursor.execute("""
CREATE TABLE IF NOT EXISTS enrollments (
    student_id INT NOT NULL,
    course_id INT NOT NULL,
    PRIMARY KEY (student_id, course_id),
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
""")

cursor.execute("SELECT s.name, c.title FROM enrollments e "
               "JOIN students s ON s.id = e.student_id "
               "JOIN courses c ON c.id = e.course_id")
print("joined:", cursor.fetchall())

cursor.execute("""
SELECT s.name, COUNT(e.course_id) AS course_count
FROM students s
LEFT JOIN enrollments e ON e.student_id = s.id
GROUP BY s.id, s.name
ORDER BY course_count DESC
LIMIT %s
""", (5,))
print(cursor.fetchall())
cursor.close()
conn.close()
`
        },
        extra: {
            caption: 'جستجوی دانشجویان بدون دوره با LEFT JOIN',
            lang: 'python',
            source: `import mysql.connector

conn = mysql.connector.connect(
    host="localhost", user="root", password="secret", database="school"
)
cursor = conn.cursor()
cursor.execute("""
SELECT s.id, s.name
FROM students s
LEFT JOIN enrollments e ON e.student_id = s.id
WHERE e.student_id IS NULL
ORDER BY s.id
""")
print("students without courses:", cursor.fetchall())

cursor.execute("""
SELECT c.title, COUNT(e.student_id) AS students
FROM courses c
RIGHT JOIN enrollments e ON e.course_id = c.id
GROUP BY c.id, c.title
""")
print(cursor.fetchall())
cursor.close()
conn.close()
`
        },
        tip: 'پیش از JOIN نوع رابطه و ستون کلید را بررسی کنید؛ LEFT JOIN + WHERE IS NULL برای یافتن رکوردهای بی‌تطابق مفید است، اما شرط روی جدول راست را اگر در WHERE بگذارید عملاً به INNER JOIN تبدیل می‌شود (باید در ON باشد).'
    }
);
