COURSE_LESSONS.push(
    {
        id: 'py-sqlite-intro',
        num: '141',
        title: 'SQLite Introduction',
        group: 'Python SQLite',
        summary: 'ماژول sqlite3 در کتابخانهٔ استاندارد پایتون رابط پایگاه‌دادهٔ سبک SQLite است که بدون سرور داده را در یک فایل ذخیره می‌کند. اتصال، اجرای دستور و تراکنش با چند خط کد انجام می‌شود.',
        points: [
            'اتصال: sqlite3.connect("school.db") فایل را باز یا می‌سازد و connect(":memory:") پایگاه‌دادهٔ موقت در حافظه می‌سازد.',
            'مکان‌نما و اجرا: conn.cursor() شیء cursor می‌سازد و cursor.execute(sql, params) دستور را با پارامتر امن اجرا می‌کند؛ fetchone/fetchall نتیجه را برمی‌گردانند.',
            'تراکنش: تغییرات DML تا conn.commit() ذخیره نمی‌شوند و در صورت خطا conn.rollback() آن‌ها را لغو می‌کند؛ با context manager (`with sqlite3.connect(...) as conn`) commit/rollback خودکار است.',
            'بستن اتصال: conn.close() منابع را آزاد می‌کند؛ در برنامه‌های واقعی اتصال را کوتاه نگه دارید و هرگز رشتهٔ SQL را با f-string از ورودی نسازید.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['اتصال', 'sqlite3.connect(\'app.db\')', 'فایل یا :memory:'],
                ['مکان‌نما', 'conn.cursor()', 'اجرای دستور'],
                ['اجرا', 'cursor.execute(sql, params)', 'پارامتری و امن'],
                ['تأیید', 'conn.commit()', 'ذخیرهٔ تغییرات'],
                ['بستن', 'conn.close()', 'آزادسازی منابع']
            ]
        },
        code: {
            caption: 'اتصال به SQLite و ساخت جدول ساده',
            lang: 'python',
            source: `import sqlite3

conn = sqlite3.connect(":memory:")
cursor = conn.cursor()
cursor.execute("CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT, age INTEGER)")
cursor.execute("INSERT INTO students (name, age) VALUES (?, ?)", ("سارا", 20))
cursor.execute("INSERT INTO students (name, age) VALUES (?, ?)", ("علی", 22))
conn.commit()

cursor.execute("SELECT id, name, age FROM students")
print(cursor.fetchall())
print("sqlite version:", sqlite3.sqlite_version)
conn.close()
`
        },
        extra: {
            caption: 'اتصال به فایل و مدیریت خطا',
            lang: 'python',
            source: `import sqlite3

try:
    conn = sqlite3.connect("demo.db")
    conn.execute("CREATE TABLE IF NOT EXISTS notes (id INTEGER PRIMARY KEY, text TEXT)")
    conn.execute("INSERT INTO notes (text) VALUES (?)", ("اولین یادداشت",))
    conn.commit()
    rows = conn.execute("SELECT id, text FROM notes").fetchall()
    print(rows)
except sqlite3.Error as error:
    print("database error:", error)
finally:
    if "conn" in locals():
        conn.close()
`
        },
        tip: 'sqlite3 به‌صورت پیش‌فرض تراکنش را به‌صورت خودکار شروع می‌کند؛ در برنامه‌های چندرشته‌ای هر thread باید اتصال خودش را داشته باشد یا از check_same_thread با مدیریت قفل مناسب استفاده کنید.'
    },
    {
        id: 'py-sqlite-create-table',
        num: '142',
        title: 'SQLite Create Table',
        group: 'Python SQLite',
        summary: 'ساخت جدول در SQLite با دستور CREATE TABLE و انواع دادهٔ INTEGER، REAL، TEXT، BLOB و NUMERIC انجام می‌شود. تعریف کلید اصلی، NOT NULL، DEFAULT و UNIQUE یکپارچگی داده را از ابتدا تضمین می‌کند.',
        points: [
            'ستون‌ها: INTEGER PRIMARY KEY به‌صورت خودکار شمارنده (AUTOINCREMENT-like) است؛ TEXT برای رشته، REAL برای اعشار، BLOB برای باینری و NUMERIC برای مقادیر عددی عمومی.',
            'محدودیت‌ها: NOT NULL اجازهٔ خالی بودن نمی‌دهد، UNIQUE تکراری بودن را منع می‌کند، DEFAULT مقدار پیش‌فرض تعیین می‌کند و CHECK شرط معتبر بودن می‌گذارد.',
            'کلید خارجی: FOREIGN KEY REFERENCES جدول_دیگر(id) نیازمند فعال‌کردن PRAGMA foreign_keys = ON در هر اتصال است.',
            'ایمنی: از CREATE TABLE IF NOT EXISTS برای اجرای مکرر استفاده کنید و مکان‌نمای جدول‌ها را با SELECT name FROM sqlite_master WHERE type=\'table\' ببینید.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['کلیات', 'CREATE TABLE IF NOT EXISTS', 'اجرای مکرر ایمن'],
                ['کلید اصلی', 'id INTEGER PRIMARY KEY', 'خودافزایشی'],
                ['نه تهی', 'name TEXT NOT NULL', 'الزام مقدار'],
                ['یکتا', 'email TEXT UNIQUE', 'بدون تکرار'],
                ['کلید خارجی', 'FOREIGN KEY ... REFERENCES', 'با PRAGMA فعال شود']
            ]
        },
        code: {
            caption: 'ساخت جدول با محدودیت‌ها',
            lang: 'python',
            source: `import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("PRAGMA foreign_keys = ON")
conn.executescript("""
CREATE TABLE categories (
    id INTEGER PRIMARY KEY,
    title TEXT NOT NULL UNIQUE
);

CREATE TABLE products (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    price REAL NOT NULL CHECK (price >= 0),
    category_id INTEGER,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id)
);
""")

conn.execute("INSERT INTO categories (title) VALUES (?)", ("کتاب",))
try:
    conn.execute("INSERT INTO categories (title) VALUES (?)", ("کتاب",))
except sqlite3.IntegrityError as error:
    print("duplicate prevented:", error)

tables = conn.execute(
    "SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY name"
).fetchall()
print(tables)
conn.close()
`
        },
        extra: {
            caption: 'ساخت جدول در فایل و بررسی ساختار',
            lang: 'python',
            source: `import sqlite3
from pathlib import Path

path = Path("library.db")
conn = sqlite3.connect(path)
conn.execute("""
CREATE TABLE IF NOT EXISTS books (
    id INTEGER PRIMARY KEY,
    title TEXT NOT NULL,
    author TEXT,
    year INTEGER DEFAULT 2024
)
""")
conn.commit()

info = conn.execute("PRAGMA table_info(books)").fetchall()
for column in info:
    print(column)
conn.close()
`
        },
        tip: 'SQLite نوع داده را انعطاف‌پذیر (Type Affinity) بررسی می‌کند و ممکن است رشتهٔ عددی را به عدد تبدیل کند؛ تاریخ را به‌صورت رشتهٔ ISO 8601 (YYYY-MM-DD) ذخیره کنید تا مرتب‌سازی متنی درست کار کند.'
    },
    {
        id: 'py-sqlite-insert',
        num: '143',
        title: 'SQLite Insert',
        group: 'Python SQLite',
        summary: 'درج داده در SQLite با INSERT INTO انجام می‌شود و در پایتون باید مقادیر را با علامت ? به‌صورت پارامتر پاس داد. executemany برای افزودن چند رکورد و lastrowid برای گرفتن شناسهٔ رکورد جدید به کار می‌رود.',
        points: [
            'درج تکی: cursor.execute("INSERT INTO students (name, age) VALUES (?, ?)", ("سارا", 20)) و سپس conn.commit()؛ علامت ? جای مقادیر را امن پر می‌کند.',
            'درج چندتایی: cursor.executemany("INSERT INTO students (name, age) VALUES (?, ?)", rows) با لیستی از تاپل‌ها؛ برای حجم زیاد سریع‌تر از حلقهٔ execute است.',
            'شناسه و تعداد: cursor.lastrowid شناسهٔ آخرین درج و cursor.rowcount تعداد رکوردهای تأثیرگرفته را می‌دهد.',
            'خطاهای یکپارچگی: نقض UNIQUE یا NOT NULL خطای sqlite3.IntegrityError می‌دهد؛ در کد آن را مدیریت کنید یا از INSERT OR IGNORE / INSERT OR REPLACE با آگاهی استفاده کنید.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['درج تکی', 'execute(sql, tuple)', 'امن با ?'],
                ['درج چندتایی', 'executemany(sql, rows)', 'سریع‌تر'],
                ['شناسه', 'cursor.lastrowid', 'ID رکورد جدید'],
                ['خطای یکتا', 'sqlite3.IntegrityError', 'مدیریت در except']
            ]
        },
        code: {
            caption: 'درج تکی و چندتایی با گزارش شناسه‌ها',
            lang: 'python',
            source: `import sqlite3

conn = sqlite3.connect(":memory:")
cursor = conn.cursor()
cursor.execute("CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT UNIQUE, age INTEGER)")

cursor.execute("INSERT INTO students (name, age) VALUES (?, ?)", ("سارا", 20))
first_id = cursor.lastrowid

rows = [("علی", 22), ("مریم", 19), ("رضا", 21)]
cursor.executemany("INSERT INTO students (name, age) VALUES (?, ?)", rows)
print("first id:", first_id, "rowcount:", cursor.rowcount)
conn.commit()

print(cursor.execute("SELECT id, name, age FROM students").fetchall())

try:
    cursor.execute("INSERT INTO students (name, age) VALUES (?, ?)", ("سارا", 30))
except sqlite3.IntegrityError as error:
    print("duplicate:", error)
conn.close()
`
        },
        extra: {
            caption: 'درج ایمن از دیکشنری با نام‌گذاری پارامتر',
            lang: 'python',
            source: `import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, email TEXT UNIQUE)")
users = [
    {"name": "مینا", "email": "mina@example.com"},
    {"name": "حسن", "email": "hasan@example.com"},
]
conn.executemany(
    "INSERT INTO users (name, email) VALUES (:name, :email)",
    users,
)
conn.commit()
for row in conn.execute("SELECT * FROM users WHERE name LIKE ?", ("%a%",)):
    print(row)
conn.close()
`
        },
        tip: 'هرگز مقادیر را با f-string داخل دستور SQL نچسبانید چون خطر SQL Injection دارد؛ برای داده‌های زیاد در یک تراکنش executemany کنید و پس از اتمام commit بزنید.'
    },
    {
        id: 'py-sqlite-select',
        num: '144',
        title: 'SQLite Select',
        group: 'Python SQLite',
        summary: 'دستور SELECT در SQLite داده‌ها را از جدول می‌خواند و در پایتون با fetchone، fetchmany و fetchall به دست می‌آید. استفاده از cursor به‌عنوان حلقه و row_factory خواندن نتیجه را راحت‌تر می‌کند.',
        points: [
            'اجرا و واکشی: cursor.execute("SELECT * FROM students") سپس cursor.fetchone() یک سطر یا None، fetchmany(n) تعدادی و fetchall() همهٔ سطرها را می‌دهد.',
            'حلقه روی cursor: `for row in cursor:` برای نتیجه‌های بزرگ حافظهٔ کمتری مصرف می‌کند چون سطرها یکی‌یکی خوانده می‌شوند.',
            'شکل سطر: پیش‌فرض تاپل است؛ conn.row_factory = sqlite3.Row به هر سطر دسترسی نام‌دار مثل row["name"] می‌دهد و ستون‌ها با keys() قابل مشاهده‌اند.',
            'انتخاب ستون: به جای SELECT * فقط ستون‌های لازم را بیاورید و با LIMIT/OFFSET یا WHERE نتیجه را محدود کنید.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['یک سطر', 'fetchone()', 'یا None'],
                ['چند سطر', 'fetchmany(n)', 'لیست تاپل‌ها'],
                ['همه', 'fetchall()', 'برای نتایج کوچک'],
                ['حلقه', 'for row in cursor', 'حافظهٔ کم'],
                ['سطر نام‌دار', 'sqlite3.Row', 'row[\'name\']']
            ]
        },
        code: {
            caption: 'خواندن با fetchone، fetchall و sqlite3.Row',
            lang: 'python',
            source: `import sqlite3

conn = sqlite3.connect(":memory:")
conn.row_factory = sqlite3.Row
conn.execute("CREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT, pages INTEGER)")
books = [("پایتون مقدماتی", 320), ("ساختار داده", 450), ("پایگاه‌داده", 280)]
conn.executemany("INSERT INTO books (title, pages) VALUES (?, ?)", books)
conn.commit()

cursor = conn.execute("SELECT id, title, pages FROM books ORDER BY pages DESC")
first = cursor.fetchone()
print(dict(first))
print("first title:", first["title"])

cursor = conn.execute("SELECT title, pages FROM books")
for row in cursor:
    print(row["title"], row["pages"])

cursor.execute("SELECT COUNT(*) AS total, AVG(pages) AS avg_pages FROM books")
summary = cursor.fetchone()
print("count:", summary["total"], "avg:", round(summary["avg_pages"], 1))
conn.close()
`
        },
        extra: {
            caption: 'واکشی تدریجی با fetchmany و پارامتر',
            lang: 'python',
            source: `import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE logs (id INTEGER PRIMARY KEY, level TEXT, message TEXT)")
conn.executemany(
    "INSERT INTO logs (level, message) VALUES (?, ?)",
    [(f"L{i % 3}", f"message {i}") for i in range(10)],
)

cursor = conn.execute("SELECT id, message FROM logs WHERE level = ? LIMIT ?", ("L0", 6))
while True:
    batch = cursor.fetchmany(2)
    if not batch:
        break
    print(batch)
conn.close()
`
        },
        tip: 'برای جدول‌های بزرگ fetchall نکنید چون همهٔ نتیجه را در حافظه جمع می‌کند؛ روی cursor حلقه بزنید یا fetchmany با اندازهٔ ثابت استفاده کنید و همیشه cursor.execute را دوباره روی همان cursor قبل از واکشی کامل بررسی کنید.'
    },
    {
        id: 'py-sqlite-where',
        num: '145',
        title: 'SQLite Where',
        group: 'Python SQLite',
        summary: 'شرط WHERE سطرها را بر اساس مقایسه و عملگرهای منطقی فیلتر می‌کند. برای جلوگیری از تزریق SQL، مقادیر شرط را با پارامتر ? پاس دهید و نام ستون‌ها را از ورودی کاربر دریافت نکنید.',
        points: [
            'عملگرها: =، != یا <>، <، >، <=، >=، BETWEEN، IN (list)، LIKE با % و _، IS NULL و IS NOT NULL.',
            'منطقی: AND، OR، NOT و پرانتزگذاری برای اولویت؛ برای جستجوی الگو می‌توان از LIKE ? با مقدار "%متن%" استفاده کرد.',
            'پارامتر امن: execute("SELECT * FROM students WHERE age > ? AND name LIKE ?", (18, "%س%"))؛ هیچ‌گاه رشتهٔ شرط را با f-string نسازید.',
            'تعداد و تجمیع: SELECT COUNT(*) FROM ... WHERE ... تعداد رکوردهای منطبق را می‌دهد؛ WHERE قبل از GROUP BY و ORDER BY اجرا می‌شود.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['برابری', 'WHERE age = ?', 'مقدار پارامتری'],
                ['بازه', 'WHERE age BETWEEN ? AND ?', 'شامل مرزها'],
                ['عضویت', 'WHERE city IN (?, ?)', 'چند مقدار'],
                ['الگو', 'WHERE name LIKE ?', '% و _'],
                ['تهی', 'WHERE email IS NULL', 'نه = NULL']
            ]
        },
        code: {
            caption: 'فیلتر با عملگرها و پارامتر امن',
            lang: 'python',
            source: `import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, category TEXT, price REAL)")
rows = [
    ("لپ‌تاپ", "الکترونیک", 45000000),
    ("موبایل", "الکترونیک", 20000000),
    ("کتاب پایتون", "کتاب", 250000),
    ("هدفون", "الکترونیک", 1500000),
    ("رمان", "کتاب", 180000),
]
conn.executemany("INSERT INTO products (name, category, price) VALUES (?, ?, ?)", rows)

query = "SELECT name, price FROM products WHERE category = ? AND price BETWEEN ? AND ?"
for row in conn.execute(query, ("الکترونیک", 1_000_000, 30_000_000)):
    print(row)

print("count cheap:", conn.execute(
    "SELECT COUNT(*) FROM products WHERE price < ?", (1_000_000,)).fetchone()[0])
conn.close()
`
        },
        extra: {
            caption: 'LIKE و IN و مقدار NULL',
            lang: 'python',
            source: `import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, email TEXT, city TEXT)")
conn.executemany(
    "INSERT INTO users (name, email, city) VALUES (?, ?, ?)",
    [
        ("سارا", "sara@example.com", "تهران"),
        ("علی", None, "شیراز"),
        ("مریم", "maryam@example.com", "تهران"),
        ("رضا", None, "رشت"),
    ],
)
print("تهران یا شیراز:", conn.execute(
    "SELECT name FROM users WHERE city IN (?, ?)", ("تهران", "شیراز")).fetchall())
print("بدون ایمیل:", conn.execute(
    "SELECT name FROM users WHERE email IS NULL").fetchall())
print("شروع با س:", conn.execute(
    "SELECT name FROM users WHERE name LIKE ?", ("س%",)).fetchall())
conn.close()
`
        },
        tip: 'برای مقایسهٔ NULL از IS NULL یا IS NOT NULL استفاده کنید چون NULL = NULL در SQL نتیجهٔ درست نمی‌دهد؛ پارامترهای ? را با تاپل پاس دهید حتی برای یک مقدار تا اشتباه رایج تک‌مقداری رخ ندهد.'
    },
    {
        id: 'py-sqlite-order-by',
        num: '146',
        title: 'SQLite Order By',
        group: 'Python SQLite',
        summary: 'ORDER BY نتیجهٔ کوئری را بر اساس یک یا چند ستون صعودی (ASC) یا نزولی (DESC) مرتب می‌کند. معمولاً همراه LIMIT برای گرفتن چند رکورد اول یا آخر به کار می‌رود.',
        points: [
            'مرتب‌سازی: SELECT * FROM products ORDER BY price DESC؛ پیش‌فرض ASC است و می‌توان چند ستون را با کاما تعیین کرد: ORDER BY category ASC, price DESC.',
            'محدودکردن: LIMIT n تعداد سطرها و OFFSET m شروع را تعیین می‌کند؛ ORDER BY id DESC LIMIT 3 برای سه رکورد آخر یا صدرنشین‌ها استفاده می‌شود.',
            'NULLها: در SQLite NULLها در ASC اول و در DESC آخر می‌آیند؛ در صورت نیاز با ORDER BY price IS NULL, price مرتب‌سازی صریح کنید.',
            'تجمیع: ORDER BY پس از GROUP BY اعمال می‌شود و می‌توان بر اساس نام مستعار (alias) یا شمارهٔ ستون مرتب کرد؛ برای کارایی روی ستون مرتب‌سازی ایندکس بسازید.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['صعودی', 'ORDER BY age ASC', 'پیش‌فرض'],
                ['نزولی', 'ORDER BY score DESC', 'بزرگ به کوچک'],
                ['چند ستون', 'ORDER BY cat, price DESC', 'اولویت ترتیبی'],
                ['محدودیت', 'LIMIT 5 OFFSET 10', 'صفحه‌بندی'],
                ['ایندکس', 'CREATE INDEX ON table(col)', 'سرعت مرتب‌سازی/فیلتر']
            ]
        },
        code: {
            caption: 'مرتب‌سازی و صفحه‌بندی نتایج',
            lang: 'python',
            source: `import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE scores (id INTEGER PRIMARY KEY, name TEXT, team TEXT, score INTEGER)")
rows = [
    ("سارا", "A", 85), ("علی", "B", 92), ("مریم", "A", 92),
    ("رضا", "B", 78), ("مینا", "A", 95), ("حسن", "B", 85),
]
conn.executemany("INSERT INTO scores (name, team, score) VALUES (?, ?, ?)", rows)

print("top 3:")
for row in conn.execute(
    "SELECT name, team, score FROM scores ORDER BY score DESC, name ASC LIMIT 3"
):
    print(row)

print("page 2:")
for row in conn.execute(
    "SELECT name, score FROM scores ORDER BY score DESC, name LIMIT 2 OFFSET 2"
):
    print(row)

conn.execute("CREATE INDEX idx_scores_score ON scores(score)")
conn.close()
`
        },
        extra: {
            caption: 'مرتب‌سازی گروهی و تجمیعی',
            lang: 'python',
            source: `import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE sales (id INTEGER PRIMARY KEY, city TEXT, amount INTEGER)")
conn.executemany("INSERT INTO sales (city, amount) VALUES (?, ?)", [
    ("تهران", 100), ("شیراز", 80), ("تهران", 120),
    ("شیراز", 150), ("رشت", 90),
])
query = """
SELECT city, SUM(amount) AS total
FROM sales
GROUP BY city
ORDER BY total DESC
"""
for city, total in conn.execute(query):
    print(city, total)
conn.close()
`
        },
        tip: 'بدون ORDER BY ترتیب سطرهای خروجی تضمین‌شده نیست حتی اگر به نظر مرتب باشد؛ هر جا ترتیب مهم است ORDER BY صریح بنویسید و برای صفحه‌بندی پایدار ترتیب را با یک ستون یکتا (مثل id) قطعی کنید.'
    },
    {
        id: 'py-sqlite-update',
        num: '147',
        title: 'SQLite Update',
        group: 'Python SQLite',
        summary: 'دستور UPDATE مقدار ستون‌های سطرهای منطبق با شرط WHERE را تغییر می‌دهد. اجرای UPDATE بدون WHERE همهٔ سطرها را تغییر می‌دهد، پس همیشه شرط را بررسی و پارامترها را امن پاس دهید.',
        points: [
            'ساختار: UPDATE students SET age = ? WHERE id = ?؛ می‌توان چند ستون را با کاما تغییر داد: SET age = ?, city = ?.',
            'تغییر نسبی: SET score = score + ? برای افزایش امن؛ برای جدول‌های بزرگ بررسی rowcount نشان می‌دهد چند سطر تغییر کرده است.',
            'تراکنش: پس از UPDATE باید conn.commit() بزنید؛ در صورت خطا rollback تغییرات را برمی‌گرداند. UPDATE چندمرحله‌ای را در یک تراکنش نگه دارید.',
            'ایمنی: شرط WHERE را با ? پاس دهید و پیش از به‌روزرسانی گروهی با SELECT همان شرط، تعداد سطرهای هدف را بررسی کنید.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['ساختار', 'UPDATE table SET col = ? WHERE ...', 'تغییر مقدار'],
                ['چند ستون', 'SET a = ?, b = ?', 'با کاما'],
                ['تعداد تغییر', 'cursor.rowcount', 'سطرهای تأثیرگرفته'],
                ['تأیید', 'conn.commit()', 'ذخیرهٔ تغییر']
            ]
        },
        code: {
            caption: 'به‌روزرسانی امن با شرط و پارامتر',
            lang: 'python',
            source: `import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT, age INTEGER, grade REAL)")
conn.executemany(
    "INSERT INTO students (name, age, grade) VALUES (?, ?, ?)",
    [("سارا", 19, 18.5), ("علی", 21, 15.0), ("مریم", 20, 17.25), ("رضا", 22, 12.0)],
)

cursor = conn.execute(
    "UPDATE students SET grade = grade + ? WHERE grade < ?", (1.5, 15)
)
print("updated rows:", cursor.rowcount)
conn.commit()

cursor.execute("UPDATE students SET age = ? WHERE name = ?", (23, "رضا"))
print("رضا rows:", cursor.rowcount)
conn.commit()

for row in conn.execute("SELECT name, age, grade FROM students ORDER BY id"):
    print(row)
conn.close()
`
        },
        extra: {
            caption: 'به‌روزرسانی چند ستونی و بازگشت در خطا',
            lang: 'python',
            source: `import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE accounts (id INTEGER PRIMARY KEY, name TEXT, balance INTEGER)")
conn.executemany("INSERT INTO accounts (name, balance) VALUES (?, ?)", [
    ("الف", 1000), ("ب", 500),
])
try:
    conn.execute("UPDATE accounts SET balance = balance - ? WHERE id = ?", (200, 1))
    conn.execute("UPDATE accounts SET balance = balance + ? WHERE id = ?", (200, 2))
    conn.execute("UPDATE accounts SET name = ? WHERE id = ?", ("الف (فعال)", 1))
    conn.commit()
except sqlite3.Error:
    conn.rollback()
    raise
for row in conn.execute("SELECT id, name, balance FROM accounts"):
    print(row)
conn.close()
`
        },
        tip: 'فراموش‌کردن WHERE در UPDATE می‌تواند کل جدول را تغییر دهد؛ پیش از اجرا با SELECT همان شرط را آزمایش کنید و برای تغییرات حیاتی از تراکنش و پشتیبان‌گیری استفاده کنید.'
    },
    {
        id: 'py-sqlite-delete',
        num: '148',
        title: 'SQLite Delete',
        group: 'Python SQLite',
        summary: 'دستور DELETE سطرهای منطبق با شرط WHERE را حذف می‌کند. حذف بدون WHERE کل داده‌های جدول را پاک می‌کند و برگشت‌ناپذیر است، بنابراین باید با تأیید و تراکنش انجام شود.',
        points: [
            'حذف شرطی: DELETE FROM students WHERE id = ? یا WHERE age < ?؛ cursor.rowcount تعداد سطرهای حذف‌شده را می‌دهد.',
            'حذف همه: DELETE FROM logs بدون WHERE همهٔ سطرها را پاک می‌کند اما ساختار جدول باقی می‌ماند؛ DROP TABLE ساختار را هم حذف می‌کند.',
            'تراکنش و کلید خارجی: حذف والد با ON DELETE CASCADE فرزندان را پاک می‌کند اگر PRAGMA foreign_keys = ON باشد؛ در غیر این صورت ارجاع‌های بی‌والد باقی می‌مانند.',
            'بازپس‌گیری فضا: فضای آزادشده به‌طور خودکار به سیستم برنمی‌گردد؛ با VACUUM یا PRAGMA auto_vacuum فضای فایل فشرده می‌شود.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['حذف شرطی', 'DELETE FROM t WHERE ...', 'امن با شرط'],
                ['حذف همه', 'DELETE FROM t', 'ساختار می‌ماند'],
                ['تعداد حذف', 'cursor.rowcount', 'سطرهای حذف‌شده'],
                ['حذف جدول', 'DROP TABLE t', 'ساختار هم می‌رود']
            ]
        },
        code: {
            caption: 'حذف سطر با شرط و تأیید تعداد',
            lang: 'python',
            source: `import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE tasks (id INTEGER PRIMARY KEY, title TEXT, done INTEGER DEFAULT 0)")
conn.executemany("INSERT INTO tasks (title, done) VALUES (?, ?)", [
    ("خرید", 1), ("تمیزکاری", 0), ("گزارش", 1), ("تمرین", 0),
])

cursor = conn.execute("DELETE FROM tasks WHERE done = ? AND id > ?", (1, 1))
print("deleted rows:", cursor.rowcount)
conn.commit()
print("remaining:", conn.execute("SELECT id, title FROM tasks").fetchall())
conn.close()
`
        },
        extra: {
            caption: 'کاسکید حذف با کلید خارجی',
            lang: 'python',
            source: `import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("PRAGMA foreign_keys = ON")
conn.executescript("""
CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE posts (
    id INTEGER PRIMARY KEY,
    user_id INTEGER NOT NULL,
    title TEXT,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
""")
conn.execute("INSERT INTO users (name) VALUES (?)", ("سارا",))
user_id = conn.execute("SELECT id FROM users WHERE name = ?", ("سارا",)).fetchone()[0]
conn.executemany("INSERT INTO posts (user_id, title) VALUES (?, ?)",
                 [(user_id, "پست ۱"), (user_id, "پست ۲")])
conn.commit()

conn.execute("DELETE FROM users WHERE id = ?", (user_id,))
conn.commit()
print("posts left:", conn.execute("SELECT COUNT(*) FROM posts").fetchone()[0])
conn.close()
`
        },
        tip: 'قبل از DELETE همان شرط را با SELECT COUNT(*) بسنجید و برای حذف‌های مهم پشتیبان بگیرید؛ در SQLite پیاده‌سازی ON DELETE CASCADE فقط وقتی کار می‌کند که PRAGMA foreign_keys = ON در آن اتصال فعال باشد.'
    },
    {
        id: 'py-sqlite-save-file',
        num: '149',
        title: 'SQLite Save to File',
        group: 'Python SQLite',
        summary: 'SQLite داده را در یک فایل واحد روی دیسک نگه می‌دارد و تفاوت اصلی آن با پایگاه‌دادهٔ در حافظه همین پایداری است. با commit، پشتیبان‌گیری (backup) و ابزارهای export می‌توان داده را ذخیره، کپی یا منتقل کرد.',
        points: [
            'فایل پایدار: sqlite3.connect("data/app.db") فایل را می‌سازد و تغییرات پس از commit در دیسک باقی می‌مانند؛ :memory: با بستن اتصال از بین می‌رود.',
            'پشتیبان‌گیری آنلاین: source.backup(destination) یا sqlite3.Connection.backup فایل امن کپی می‌کند حتی وقتی پایگاه‌داده در حال استفاده است؛ از کپی خام فایل در حال نوشتن پرهیز کنید.',
            'انتقال و export: برای خروجی متنی، داده را با SELECT بخوانید و با csv.writer یا json.dump بنویسید؛ برای بکاپ کامل می‌توان فایل .db را پس از بستن اتصال کپی کرد.',
            'تنظیمات: WAL mode (PRAGMA journal_mode=WAL) هم‌زمانی خواندن/نوشتن را بهتر می‌کند و PRAGMA integrity_check سلامت فایل را می‌سنجد.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['فایل', 'connect(\'app.db\')', 'ذخیرهٔ پایدار'],
                ['حافظه', 'connect(\':memory:\')', 'موقت'],
                ['پشتیبان', 'source.backup(target)', 'کپی امن آنلاین'],
                ['خروجی', 'csv / json', 'خواندن با SELECT'],
                ['سلامت', 'PRAGMA integrity_check', 'بررسی فایل']
            ]
        },
        code: {
            caption: 'ذخیره در فایل و پشتیبان‌گیری آنلاین',
            lang: 'python',
            source: `import sqlite3
from pathlib import Path

folder = Path("data")
folder.mkdir(exist_ok=True)
source_path = folder / "app.db"
backup_path = folder / "app-backup.db"

source = sqlite3.connect(source_path)
source.execute("CREATE TABLE IF NOT EXISTS visits (id INTEGER PRIMARY KEY, page TEXT)")
source.execute("INSERT INTO visits (page) VALUES (?)", ("خانه",))
source.commit()

backup = sqlite3.connect(backup_path)
source.backup(backup)
backup.close()

print("main rows:", source.execute("SELECT COUNT(*) FROM visits").fetchone()[0])
print("backup rows:", sqlite3.connect(backup_path).execute("SELECT COUNT(*) FROM visits").fetchone()[0])
print("integrity:", source.execute("PRAGMA integrity_check").fetchone()[0])
source.close()
`
        },
        extra: {
            caption: 'خروجی CSV و JSON از پایگاه‌داده',
            lang: 'python',
            source: `import csv
import json
import sqlite3

conn = sqlite3.connect(":memory:")
conn.row_factory = sqlite3.Row
conn.execute("CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, price INTEGER)")
conn.executemany("INSERT INTO products (name, price) VALUES (?, ?)",
                 [("کتاب", 120), ("دفتر", 60)])
rows = conn.execute("SELECT id, name, price FROM products").fetchall()

with open("products.csv", "w", newline="", encoding="utf-8") as file:
    writer = csv.writer(file)
    writer.writerow(["id", "name", "price"])
    writer.writerows([tuple(row) for row in rows])

data = [dict(row) for row in rows]
with open("products.json", "w", encoding="utf-8") as file:
    json.dump(data, file, ensure_ascii=False, indent=2)
print("exported", len(rows), "rows")
conn.close()
`
        },
        tip: 'برای پشتیبان‌گیری از فایل .db در حال استفاده کپی مستقیم فایل کافی نیست چون ممکن است تغییرات نیمه‌کاره کپی شوند؛ از backup API یا ابزار sqlite3 .backup استفاده کنید و مسیر فایل داده را در پوشهٔ قابل‌نوشتن برنامه قرار دهید.'
    },
    {
        id: 'py-sqlite-project',
        num: '150',
        title: 'SQLite Project',
        group: 'Python SQLite',
        summary: 'پروژهٔ پایگاه‌داده در SQLite ترکیب اتصال، ساخت جدول، عملیات CRUD، پارامترگذاری امن، تراکنش و مدیریت خطا است. ساخت یک برنامهٔ مدیریت هزینه یا کتابخانه با لایهٔ توابع، نمونهٔ مناسبی برای تمرین همهٔ این مفاهیم است.',
        points: [
            'طراحی: جدول‌ها را با کلید اصلی، محدودیت‌ها و کلید خارجی طراحی کنید؛ منطق دسترسی به داده را در کلاس یا مجموعه توابع جدا از رابط کاربری قرار دهید.',
            'عملیات CRUD: افزودن با INSERT و executemany، خواندن با SELECT و فیلتر/مرتب‌سازی، به‌روزرسانی با UPDATE شرطی و حذف با DELETE و تأیید؛ همه با پارامتر ?.',
            'اتصال و تراکنش: با context manager یا try/commit/rollback کار کنید؛ اتصال را در finally ببندید و خطاهای sqlite3.Error را مدیریت کنید.',
            'گزارش‌گیری: با GROUP BY و SUM/COUNT گزارش‌های تجمیعی بسازید؛ برای دادهٔ زیاد ایندکس بگذارید و از SELECT * غیرضروری پرهیز کنید.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['طراحی', 'جدول + محدودیت‌ها', 'کلید اصلی و خارجی'],
                ['CRUD', 'INSERT/SELECT/UPDATE/DELETE', 'پارامتری و امن'],
                ['تراکنش', 'commit / rollback', 'یکپارچگی داده'],
                ['گزارش', 'GROUP BY + SUM/COUNT', 'جمع‌بندی داده']
            ]
        },
        code: {
            caption: 'پروژهٔ مدیریت هزینه با SQLite',
            lang: 'python',
            source: `import sqlite3
from pathlib import Path

DB_PATH = Path("expenses.db")


def get_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON")
    conn.execute("""
        CREATE TABLE IF NOT EXISTS expenses (
            id INTEGER PRIMARY KEY,
            title TEXT NOT NULL,
            amount REAL NOT NULL CHECK (amount > 0),
            category TEXT NOT NULL DEFAULT 'عمومی',
            created_at TEXT DEFAULT CURRENT_TIMESTAMP
        )
    """)
    return conn


def add_expense(title, amount, category="عمومی"):
    with get_connection() as conn:
        cursor = conn.execute(
            "INSERT INTO expenses (title, amount, category) VALUES (?, ?, ?)",
            (title, amount, category),
        )
        return cursor.lastrowid


def list_expenses(limit=10):
    with get_connection() as conn:
        rows = conn.execute(
            "SELECT id, title, amount, category FROM expenses ORDER BY id DESC LIMIT ?",
            (limit,),
        ).fetchall()
        return [dict(row) for row in rows]


def category_totals():
    with get_connection() as conn:
        rows = conn.execute(
            "SELECT category, SUM(amount) AS total FROM expenses GROUP BY category ORDER BY total DESC"
        ).fetchall()
        return [(row["category"], row["total"]) for row in rows]


def remove_expense(expense_id):
    with get_connection() as conn:
        cursor = conn.execute("DELETE FROM expenses WHERE id = ?", (expense_id,))
        return cursor.rowcount


if __name__ == "__main__":
    if DB_PATH.exists():
        DB_PATH.unlink()
    add_expense("خرید کتاب", 250000, "کتاب")
    add_expense("ناهار", 120000, "خوراک")
    add_expense("دفتر", 60000, "کتاب")
    print(list_expenses())
    print(category_totals())
    print("removed rows:", remove_expense(1))
    print("total:", sum(item["amount"] for item in list_expenses()))
`
        },
        extra: {
            caption: 'به‌روزرسانی/حذف با مدیریت خطا و تراکنش',
            lang: 'python',
            source: `import sqlite3

def transfer(conn, from_id, to_id, amount):
    try:
        conn.execute("BEGIN")
        row = conn.execute("SELECT balance FROM accounts WHERE id = ?", (from_id,)).fetchone()
        if row is None or row[0] < amount:
            raise ValueError("موجودی کافی نیست")
        conn.execute("UPDATE accounts SET balance = balance - ? WHERE id = ?", (amount, from_id))
        conn.execute("UPDATE accounts SET balance = balance + ? WHERE id = ?", (amount, to_id))
        conn.commit()
        return True
    except (sqlite3.Error, ValueError) as error:
        conn.rollback()
        print("failed:", error)
        return False


conn = sqlite3.connect(":memory:")
conn.execute("CREATE TABLE accounts (id INTEGER PRIMARY KEY, name TEXT, balance INTEGER)")
conn.executemany("INSERT INTO accounts (name, balance) VALUES (?, ?)",
                 [("سارا", 500), ("علی", 100)])
conn.commit()
print(transfer(conn, 1, 2, 200))
print(transfer(conn, 2, 1, 500))
print(conn.execute("SELECT name, balance FROM accounts").fetchall())
conn.close()
`
        },
        tip: 'در پروژه‌های واقعی مسیر پایگاه‌داده را از تنظیمات یا متغیر محیطی بخوانید، پشتیبان‌گیری دوره‌ای بگیرید و ورودی کاربر را پیش از درج اعتبارسنجی کنید؛ برای عملیات حساس همیشه تراکنش و rollback داشته باشید.'
    }
);
