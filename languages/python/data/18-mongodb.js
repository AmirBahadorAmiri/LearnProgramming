COURSE_LESSONS.push(
    {
        id: 'py-mongodb',
        num: '163',
        title: 'MongoDB Get Started',
        group: 'Python MongoDB',
        summary: 'MongoDB پایگاه‌دادهٔ سندمحور NoSQL است که داده را در قالب سندهای شبیه JSON ذخیره می‌کند. درایور رسمی pymongo امکان اتصال، درج، جستجو، به‌روزرسانی، حذف، ایندکس و تجمیع (Aggregation) را از پایتون فراهم می‌کند.',
        points: [
            'نصب و اتصال: pip install pymongo سپس from pymongo import MongoClient. اتصال محلی MongoClient("mongodb://localhost:27017/") یا MongoClient("localhost", 27017)؛ انتخاب پایگاه‌داده و مجموعه با db = client["school"] و collection = db["students"]. اتصال به‌صورت lazy برقرار می‌شود.',
            'سند و شناسه: هر سند یک دیکشنری پایتون است و در صورت نبود _id، MongoDB به‌طور خودکار ObjectId اضافه می‌کند. insert_one(doc) نتیجه‌ای شامل inserted_id و insert_many(list) شامل inserted_ids برمی‌گرداند.',
            'جستجو: find_one(filter) یک سند یا None و find(filter) مکان‌نمای سندها را برمی‌گرداند. فیلتر خالی {} همه را می‌دهد؛ ترکیب شرط‌ها با $gt، $gte، $lt، $lte، $ne، $in، $nin، $regex و $and/$or انجام می‌شود.',
            'تصویرسازی و صفحه‌بندی: find(filter, {"name": 1, "age": 1, "_id": 0}) فقط فیلدهای انتخابی را برمی‌گرداند؛ sort("age", -1) نزولی، limit(n) و skip(n) برای صفحه‌بندی. برای داده‌های بزرگ از مکان‌نما به‌جای list(find(...)) استفاده کنید.',
            'به‌روزرسانی: update_one(filter, {"$set": {...}}) و update_many؛ عملگرهای $set، $unset، $inc، $push، $pull، $addToSet و $rename. replace_one کل سند (به‌جز _id) را جایگزین می‌کند و find_one_and_update می‌تواند سند قبل/بعد را برگرداند.',
            'حذف: delete_one(filter) اولین تطابق و delete_many(filter) همهٔ تطابق‌ها را حذف می‌کند؛ result.deleted_count تعداد را می‌دهد. حذف مجموعه با collection.drop() و پایگاه‌داده با client.drop_database(name) انجام می‌شود و بازگشت‌ناپذیر است.',
            'آپدیت/درج اتمیک: update_one(..., upsert=True) اگر سندی مطابق نباشد آن را می‌سازد. برای شمارنده‌ها و افزایش‌های هم‌زمان از $inc استفاده کنید تا race condition رخ ندهد؛ تراکنش‌های چندسندی در MongoDB replica set با session پشتیبانی می‌شوند.',
            'ایندکس و کارایی: create_index("email", unique=True) یا create_index([("city", 1), ("age", -1)]) جستجو را سریع می‌کند؛ unique از دادهٔ تکراری جلوگیری می‌کند. با explain() می‌توان از استفادهٔ ایندکس مطمئن شد و از ایندکس‌های بی‌مورد پرهیز کرد.',
            'تجمیع (Aggregation): pipeline فهرستی از مراحل است: collection.aggregate([{"$match": ...}, {"$group": {"_id": "$city", "total": {"$sum": "$amount"}}}, {"$sort": {"total": -1}}]). مراحل رایج $match، $project، $group، $sort، $limit، $lookup و $unwind هستند.',
            'مدیریت خطا و امنیت: خطاهای PyMongo از PyMongoError ارث می‌برند؛ DuplicateKeyError برای نقض یکتایی، OperationFailure برای مجوز/کوئری و ConnectionFailure برای اتصال. فیلتر را از ورودی کاربر بدون ساخت عملگر دلخواه نپذیرید تا NoSQL Injection رخ ندهد؛ اعتبارسنجی، احراز هویت و حداقل دسترسی را رعایت کنید و رشتهٔ اتصال را در متغیر محیطی نگه دارید.'
        ],
        table: {
            headers: ['عملیات', 'متد pymongo', 'نمونه'],
            rows: [
                ['اتصال', 'MongoClient', 'MongoClient("mongodb://localhost:27017/")'],
                ['درج یکی', 'insert_one', 'collection.insert_one({"name": "Ali"})'],
                ['درج چندتا', 'insert_many', 'collection.insert_many(list_of_dicts)'],
                ['یافتن یکی', 'find_one', 'collection.find_one({"name": "Ali"})'],
                ['جستجو', 'find', 'collection.find({"age": {"$gte": 18}})'],
                ['فیلدهای انتخابی', 'projection', '{"name": 1, "_id": 0}'],
                ['مرتب‌سازی', 'sort', '.sort("age", -1)'],
                ['محدودکردن', 'limit / skip', '.limit(10).skip(20)'],
                ['به‌روزرسانی', 'update_one / update_many', '{"$set": {"city": "Tehran"}}'],
                ['افزایش', '$inc', '{"$inc": {"age": 1}}'],
                ['حذف', 'delete_one / delete_many', 'collection.delete_one({"name": "Ali"})'],
                ['ایندکس', 'create_index', 'collection.create_index("email", unique=True)'],
                ['تجمیع', 'aggregate', '[{"$group": ...}]'],
                ['خطا', 'PyMongoError', 'DuplicateKeyError / ConnectionFailure']
            ]
        },
        code: {
            caption: 'اتصال، درج، جستجو، به‌روزرسانی و حذف در MongoDB',
            lang: 'python',
            source: `from pymongo import MongoClient
from pymongo.errors import ConnectionFailure, DuplicateKeyError, PyMongoError

client = MongoClient("mongodb://localhost:27017/", serverSelectionTimeoutMS=5000)

# بررسی اتصال
try:
    client.admin.command("ping")
except ConnectionFailure as error:
    raise SystemExit(f"اتصال به MongoDB برقرار نشد: {error}")

db = client["school"]
students = db["students"]
students.create_index("email", unique=True)

students.delete_many({})  # پاک‌سازی نمونه (فقط در محیط آموزشی)

result = students.insert_one({
    "name": "Ali",
    "email": "ali@example.com",
    "age": 25,
    "city": "Tehran",
    "skills": ["Python", "SQL"],
})
print("شناسهٔ سند:", result.inserted_id)

result = students.insert_many([
    {"name": "Sara", "email": "sara@example.com", "age": 30, "city": "Shiraz", "skills": ["Python"]},
    {"name": "Reza", "email": "reza@example.com", "age": 17, "city": "Tehran", "skills": ["Java"]},
])
print("تعداد درج:", len(result.inserted_ids))

print("دانشجویان بالای ۱۸ سال:")
for student in students.find({"age": {"$gte": 18}}, {"_id": 0, "name": 1, "age": 1}).sort("age", -1):
    print(student)

students.update_one({"name": "Ali"}, {"$set": {"city": "Isfahan"}, "$inc": {"age": 1}})
print("پس از به‌روزرسانی:", students.find_one({"name": "Ali"}, {"_id": 0}))

students.delete_one({"name": "Reza"})
print("تعداد باقی‌مانده:", students.count_documents({}))

client.close()`
        },
        extra: {
            caption: 'Aggregation، upsert و مدیریت خطای ایندکس یکتا',
            lang: 'python',
            source: `from pymongo import MongoClient
from pymongo.errors import DuplicateKeyError

client = MongoClient("mongodb://localhost:27017/")
orders = client["shop"]["orders"]
orders.drop()  # فقط برای نمونهٔ آموزشی

orders.insert_many([
    {"customer": "Ali", "city": "Tehran", "amount": 1200, "status": "paid"},
    {"customer": "Sara", "city": "Shiraz", "amount": 2500, "status": "paid"},
    {"customer": "Reza", "city": "Tehran", "amount": 800, "status": "pending"},
    {"customer": "Ali", "city": "Tehran", "amount": 600, "status": "paid"},
])

pipeline = [
    {"$match": {"status": "paid"}},
    {"$group": {
        "_id": "$city",
        "total_amount": {"$sum": "$amount"},
        "orders": {"$sum": 1},
        "avg_amount": {"$avg": "$amount"},
    }},
    {"$sort": {"total_amount": -1}},
]

for row in orders.aggregate(pipeline):
    print(row)

# upsert: اگر پیدا نشد، سند جدید ساخته می‌شود
orders.update_one(
    {"customer": "Mina", "status": "pending"},
    {"$set": {"city": "Isfahan"}, "$inc": {"amount": 300}},
    upsert=True,
)

orders.create_index([("customer", 1), ("status", 1)], unique=True)
try:
    orders.insert_one({"customer": "Ali", "status": "paid", "amount": 100, "city": "Tehran"})
except DuplicateKeyError as error:
    print("سند تکراری است:", error)

print("تعداد سفارش‌ها:", orders.count_documents({}))
print("توضیح اجرای کوئری:", orders.find({"city": "Tehran"}).explain().get("queryPlanner", {}).get("winningPlan", {}).get("stage"))
client.close()`
        },
        tip: 'برای جلوگیری از NoSQL Injection، ساختار فیلتر را خودتان تعیین کنید و دیکشنری خام کاربر را مستقیم به find/update ندهید؛ ایندکس‌های لازم را روی فیلدهای پرجستجو بسازید و عملیات حذف/درگ را فقط در محیط تأییدشده اجرا کنید.'
    },
    {
        id: 'py-mongodb-create-database',
        num: '164',
        title: 'MongoDB Create Database',
        group: 'Python MongoDB',
        summary: 'MongoDB پایگاه‌داده را در اولین درج داده به‌صورت خودکار می‌سازد. در PyMongo با انتخاب نام پایگاه‌داده از طریق client["name"] و نوشتن یک سند، پایگاه‌داده ایجاد می‌شود.',
        points: [
            'اتصال: client = MongoClient("mongodb://localhost:27017/")؛ اتصال تنبل (lazy) است و تا اولین عملیات برقرار نمی‌شود.',
            'ساخت خودکار: db = client["school"] فقط ارجاع می‌سازد؛ با db.students.insert_one({...}) پایگاه‌داده و مجموعه واقعاً ایجاد می‌شوند.',
            'بررسی وجود: client.list_database_names() نام پایگاه‌داده‌های موجود را برمی‌گرداند؛ پیش و پس از درج آن را بررسی کنید.',
            'پیکربندی: رشتهٔ اتصال را از متغیر محیطی بخوانید و در صورت نیاز نام پایگاه‌داده را با فهرست مجاز اعتبارسنجی کنید؛ برای اتصال امن از احراز هویت و TLS استفاده کنید.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['اتصال', 'MongoClient(uri)', 'lazy و رشته‌ای'],
                ['انتخاب db', 'client[\'school\']', 'فقط ارجاع'],
                ['ساخت واقعی', 'insert_one(...)', 'در اولین نوشتن'],
                ['لیست', 'client.list_database_names()', 'بررسی وجود']
            ]
        },
        code: {
            caption: 'ساخت پایگاه‌داده با اولین درج',
            lang: 'python',
            source: `from pymongo import MongoClient

client = MongoClient("mongodb://localhost:27017/")
print("before:", "school" in client.list_database_names())

db = client["school"]
result = db.students.insert_one({"name": "سارا", "age": 20})
print("inserted id:", result.inserted_id)
print("after:", "school" in client.list_database_names())

print("databases:", client.list_database_names())
print("collections:", db.list_collection_names())
client.close()
`
        },
        extra: {
            caption: 'بررسی وجود پایگاه‌داده و ساخت نامعتبر',
            lang: 'python',
            source: `from pymongo import MongoClient
import re

client = MongoClient("mongodb://localhost:27017/")

def valid_db_name(name):
    return bool(re.fullmatch(r"[A-Za-z0-9_-]{1,38}", name))

name = "shop_db"
if valid_db_name(name):
    db = client[name]
    db.products.insert_one({"title": "دفتر", "price": 60000})
    print(name, "exists:", name in client.list_database_names())
else:
    print("invalid database name")

print(client.drop_database("shop_db"))
print("after drop:", "shop_db" in client.list_database_names())
client.close()
`
        },
        tip: 'نام پایگاه‌داده MongoDB محدودیت‌هایی دارد (بدون فاصله و برخی کاراکترها) و در اولین درج ساخته می‌شود؛ برای پاک‌کردن پایگاه‌داده در محیط واقعی حتماً پشتیبان بگیرید چون drop_database برگشت‌ناپذیر است.'
    },
    {
        id: 'py-mongodb-collection',
        num: '165',
        title: 'MongoDB Collection',
        group: 'Python MongoDB',
        summary: 'مجموعه (Collection) در MongoDB معادل جدول در پایگاه‌داده‌های رابطه‌ای است و گروهی از سندها (Document) را نگه می‌دارد. مجموعه در اولین درج ساخته می‌شود و می‌توان آن را با create_collection صریح ساخت.',
        points: [
            'دسترسی: db = client["school"] و collection = db["students"] یا db.students؛ اگر مجموعه وجود نداشته باشد در اولین درج ساخته می‌شود.',
            'ساخت صریح: db.create_collection("students", validator={...}) امکان اعتبارسنجی سند با JSON Schema را می‌دهد؛ برای مجموعه‌های خاص مفید است.',
            'لیست و شمارش: db.list_collection_names() فهرست مجموعه‌ها و collection.estimated_document_count() تعداد تقریبی سندها را می‌دهد؛ count_documents دقیق‌تر است.',
            'نام‌گذاری: نام‌ها به بزرگی/کوچکی حروف حساس‌اند و نباید با system. شروع شوند یا شامل $ یا کاراکتر تهی باشند.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['دسترسی', 'db[\'students\']', 'ساخت ضمنی'],
                ['ساخت صریح', 'db.create_collection()', 'با اختیار validator'],
                ['لیست', 'db.list_collection_names()', 'نام مجموعه‌ها'],
                ['شمارش', 'count_documents({})', 'تعداد دقیق']
            ]
        },
        code: {
            caption: 'ساخت مجموعه و بررسی آن',
            lang: 'python',
            source: `from pymongo import MongoClient

client = MongoClient("mongodb://localhost:27017/")
db = client["school"]

# ساخت ضمنی با اولین درج
students = db["students"]
students.insert_one({"name": "علی", "age": 22})

# ساخت صریح
if "courses" not in db.list_collection_names():
    db.create_collection("courses")
db["courses"].insert_one({"title": "پایتون", "hours": 30})

print("collections:", db.list_collection_names())
print("students count:", students.count_documents({}))
print("courses count:", db["courses"].estimated_document_count())
client.close()
`
        },
        extra: {
            caption: 'اعتبارسنجی ساده با validator',
            lang: 'python',
            source: `from pymongo import MongoClient
from pymongo.errors import WriteError

client = MongoClient("mongodb://localhost:27017/")
db = client["shop"]

schema = {
    "$jsonSchema": {
        "bsonType": "object",
        "required": ["title", "price"],
        "properties": {
            "title": {"bsonType": "string"},
            "price": {"bsonType": "number", "minimum": 0},
        },
    }
}
if "products" not in db.list_collection_names():
    db.create_collection("products", validator=schema)

db.products.insert_one({"title": "کتاب", "price": 120000})
try:
    db.products.insert_one({"title": "بدون قیمت"})
except WriteError as error:
    print("validation failed:", type(error).__name__)
print("count:", db.products.count_documents({}))
client.close()
`
        },
        tip: 'برای مجموعه‌های مهم از validator و ایندکس استفاده کنید؛ نام مجموعه را از ورودی کاربر مستقیم نسازید و به یاد داشته باشید MongoDB طرح انعطاف‌پذیر دارد و نبود اعتبارسنجی می‌تواند به سندهای ناهمگون منجر شود.'
    },
    {
        id: 'py-mongodb-insert',
        num: '166',
        title: 'MongoDB Insert',
        group: 'Python MongoDB',
        summary: 'درج سند در MongoDB با insert_one برای یک سند و insert_many برای چند سند انجام می‌شود. هر سند یک دیکشنری پایتون است و در صورت نبود _id، MongoDB به‌طور خودکار ObjectId اضافه می‌کند.',
        points: [
            'درج تکی: result = collection.insert_one({"name": "سارا", "age": 20})؛ result.inserted_id شناسهٔ سند جدید است (ObjectId).',
            'درج چندتایی: result = collection.insert_many([doc1, doc2], ordered=False)؛ result.inserted_ids لیست شناسه‌هاست؛ ordered=False ادامه را پس از خطا ممکن می‌کند.',
            'شناسهٔ دستی: می‌توان _id دلخواه (مثل رشته یا عدد) داد اما باید یکتا باشد؛ ObjectId شامل زمان، ماشین و شمارنده است و مرتب‌سازی تقریبی زمانی می‌دهد.',
            'خطا و بررسی: نقض _id تکراری خطای DuplicateKeyError می‌دهد؛ فیلدهای اضافی آزادند اما برای جستجوی بهتر ساختار سند را یکدست نگه دارید.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['درج یکی', 'insert_one(doc)', 'یک سند'],
                ['درج چندتا', 'insert_many(list)', 'چند سند'],
                ['شناسه', 'inserted_id / inserted_ids', 'ObjectId'],
                ['ترتیب', 'ordered=False', 'ادامه پس از خطا'],
                ['خطای تکراری', 'DuplicateKeyError', '_id تکراری']
            ]
        },
        code: {
            caption: 'درج تکی و چندتایی با دریافت شناسه‌ها',
            lang: 'python',
            source: `from pymongo import MongoClient

client = MongoClient("mongodb://localhost:27017/")
db = client["school"]
students = db["students"]
students.delete_many({})

one = students.insert_one({"name": "سارا", "age": 20, "city": "تهران"})
print("inserted id:", one.inserted_id)

many = students.insert_many([
    {"name": "علی", "age": 22, "city": "شیراز"},
    {"name": "مریم", "age": 19, "city": "تهران"},
    {"name": "رضا", "age": 21, "city": "رشت"},
])
print("ids:", [str(i) for i in many.inserted_ids])

print("count:", students.count_documents({}))
print("last:", students.find_one({"name": "مریم"}))
client.close()
`
        },
        extra: {
            caption: 'شناسهٔ دستی و مدیریت خطای تکراری',
            lang: 'python',
            source: `from pymongo import MongoClient
from pymongo.errors import DuplicateKeyError

client = MongoClient("mongodb://localhost:27017/")
items = client["school"]["items"]
items.delete_many({})

items.insert_one({"_id": "sku-001", "name": "دفتر", "price": 60000})
try:
    items.insert_one({"_id": "sku-001", "name": "دفتر دیگر"})
except DuplicateKeyError as error:
    print("duplicate id:", error.details.get("keyPattern", {}))

results = items.insert_many([
    {"_id": "sku-002", "name": "مداد"},
    {"_id": "sku-003", "name": "پاک‌کن"},
])
print("inserted:", results.inserted_ids)
print("total:", items.count_documents({}))
client.close()
`
        },
        tip: 'سندها را از ورودی کاربر مستقیم ذخیره نکنید؛ کلیدها و ساختار را کنترل کنید تا فیلد مخرب یا عملگر Mongo ($) به سند تزریق نشود. برای درج انبوه به جای حلقهٔ insert_one از insert_many استفاده کنید.'
    },
    {
        id: 'py-mongodb-find',
        num: '167',
        title: 'MongoDB Find',
        group: 'Python MongoDB',
        summary: 'متد find_one یک سند و find مکان‌نمای سندها را برمی‌گرداند. با فیلتر، projection و تنظیمات مکان‌نما می‌توان فقط فیلدهای لازم را خواند و نتیجه را محدود کرد.',
        points: [
            'یافتن یکی: collection.find_one({"name": "سارا"}) سند اول یا None؛ find_one() با فیلتر خالی اولین سند مجموعه را می‌دهد.',
            'یافتن همه/فیلترشده: for doc in collection.find({"city": "تهران"}): ...؛ find یک Cursor است که با تکرار یا list() مصرف می‌شود و برای حجم زیاد مستقیماً پیمایش شود.',
            'انتخاب فیلدها: find({}, {"name": 1, "age": 1, "_id": 0}) فقط نام و سن را برمی‌گرداند؛ ترکیب ۱ (نمایش) و ۰ (مخفی) به جز _id مجاز نیست.',
            'تنظیمات مکان‌نما: sort، limit، skip و projection را می‌توان به‌صورت متد زنجیره‌ای روی cursor اعمال کرد؛ Cursor فقط یک بار مصرف می‌شود مگر دوباره clone یا execute شود.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['یکی', 'find_one(filter)', 'سند یا None'],
                ['چندتا', 'find(filter)', 'Cursor'],
                ['projection', 'find({}, {\'name\': 1, \'_id\': 0})', 'فیلدهای انتخابی'],
                ['پیمایش', 'for doc in collection.find()', 'حافظه‌کارا']
            ]
        },
        code: {
            caption: 'جستجو و انتخاب فیلدها با projection',
            lang: 'python',
            source: `from pymongo import MongoClient

client = MongoClient("mongodb://localhost:27017/")
students = client["school"]["students"]

print("first:", students.find_one())
print("sara:", students.find_one({"name": "سارا"}, {"_id": 0, "name": 1, "city": 1}))
print("missing:", students.find_one({"name": "ناموجود"}))

print("tehran students:")
for doc in students.find({"city": "تهران"}, {"_id": 0, "name": 1, "age": 1}):
    print(" ", doc)

all_docs = list(students.find({}, {"name": 1}).limit(5))
print("first names:", [doc["name"] for doc in all_docs])
client.close()
`
        },
        extra: {
            caption: 'مکان‌نما و بررسی نوع آن',
            lang: 'python',
            source: `from pymongo import MongoClient

client = MongoClient("mongodb://localhost:27017/")
collection = client["school"]["students"]

cursor = collection.find({"age": {"$gte": 20}})
print("cursor type:", type(cursor).__name__)
for document in cursor:
    print(document.get("name"), document.get("age"))

# مکان‌نما پس از مصرف خالی است؛ یک کوئری جدید بسازید
cursor = collection.find({"age": {"$gte": 20}})
print("count:", len(list(cursor)))
client.close()
`
        },
        tip: 'Cursor را برای داده‌های بزرگ با list() به یکجا تبدیل نکنید؛ مستقیماً روی آن حلقه بزنید. فیلتر را از ورودی کاربر خام نپذیرید و پروجکشن مناسب بگذارید تا داده‌های حساس بی‌دلیل خوانده نشوند.'
    },
    {
        id: 'py-mongodb-query',
        num: '168',
        title: 'MongoDB Query',
        group: 'Python MongoDB',
        summary: 'پرس‌وجوی MongoDB با فیلترهای دیکشنری و عملگرهای مقایسه و منطقی انجام می‌شود. عملگرهایی مثل $gt و $in امکان جستجوی پیشرفته بدون نوشتن کد اضافی فراهم می‌کنند.',
        points: [
            'مقایسه: {"age": {"$gt": 18, "$lt": 30}}، $gte/$lte/$ne/$eq؛ ترکیب چند شرط روی یک فیلد در یک دیکشنری معنی AND دارد.',
            'منطقی و مجموعه: $and / $or / $not و $in / $nin؛ مثال {"$or": [{"city": "تهران"}, {"age": {"$lt": 20}}]}.',
            'درون آرایه و وجود فیلد: {"tags": "python"} عضویت در آرایه، {"field": {"$exists": True}} وجود فیلد و $regex برای الگو (با ^ و $).',
            'تزریق: فیلتر را از دیکشنری خام کاربر نسازید؛ عملگرهای دلخواه را از ورودی قبول نکنید و فیلدهای مجاز را مشخص کنید تا NoSQL Injection رخ ندهد.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['بزرگ‌تر', '$gt / $gte', 'age > 18'],
                ['کوچک‌تر', '$lt / $lte', 'age < 30'],
                ['عضویت', '$in / $nin', 'مقدار در لیست'],
                ['منطقی', '$or / $and', 'ترکیب فیلترها'],
                ['وجود', '$exists', 'فیلد هست یا نه']
            ]
        },
        code: {
            caption: 'پرس‌وجوهای مقایسه‌ای و منطقی',
            lang: 'python',
            source: `from pymongo import MongoClient

client = MongoClient("mongodb://localhost:27017/")
students = client["school"]["students"]

print("18 to 21:", list(students.find({"age": {"$gte": 18, "$lte": 21}}, {"_id": 0})))
print("tehran or under 20:", list(students.find({
    "$or": [{"city": "تهران"}, {"age": {"$lt": 20}}]
}, {"_id": 0, "name": 1})))
print("not rasht:", students.count_documents({"city": {"$ne": "رشت"}}))
print("in list:", [d["name"] for d in students.find({"city": {"$in": ["تهران", "شیراز"]}})])
`
        },
        extra: {
            caption: 'جستجوی regex و آرایه',
            lang: 'python',
            source: `from pymongo import MongoClient

client = MongoClient("mongodb://localhost:27017/")
db = client["shop"]
products = db["products"]
products.delete_many({})
products.insert_many([
    {"name": "لپ‌تاپ گیمینگ", "tags": ["الکترونیک", "کامپیوتر"], "price": 50000000},
    {"name": "ماوس بی‌سیم", "tags": ["الکترونیک"], "price": 1200000},
    {"name": "کتاب پایتون", "tags": ["کتاب", "برنامه‌نویسی"], "price": 300000},
])

print("tag computer:", [p["name"] for p in products.find({"tags": "کامپیوتر"})])
pattern = "^ماوس"
print("regex:", [p["name"] for p in products.find({"name": {"$regex": pattern}})])
print("has discount field:", list(products.find({"discount": {"$exists": True}})))
print("cheap books:", products.count_documents({"tags": "کتاب", "price": {"$lt": 500000}}))
client.close()
`
        },
        tip: 'در ورودی کاربر فقط مقادیر را بپذیرید نه ساختار فیلتر را؛ اگر کاربر فیلد جستجو را انتخاب می‌کند آن را با فهرست مجاز بررسی کنید. با ایندکس روی فیلدهای پرتکرار جستجو را سریع کنید.'
    },
    {
        id: 'py-mongodb-sort',
        num: '169',
        title: 'MongoDB Sort',
        group: 'Python MongoDB',
        summary: 'مرتب‌سازی در MongoDB با متد sort روی مکان‌نما انجام می‌شود. جهت ۱ صعودی و -۱ نزولی است و می‌توان بر اساس چند فیلد به‌ترتیب اولویت مرتب کرد.',
        points: [
            'ساختار: collection.find().sort("age", 1) یا sort([("age", 1), ("name", -1)])؛ در PyMongo هر دو شکل پشتیبانی می‌شود.',
            'ترکیب با فیلتر: collection.find({"city": "تهران"}).sort("age", -1).limit(5)؛ ترتیب اعمال متدها روی Cursor زنجیره‌ای است.',
            'ترتیب کلیدها: دیکشنری پایتون ترتیب درج را حفظ می‌کند اما برای وضوح از لیست تاپل‌ها استفاده کنید؛ جهت‌ها باید ۱ یا -۱ باشند.',
            'کارایی: ایندکس هم‌جهت (مثلاً {age: -1}) مرتب‌سازی را بدون sort در حافظه ممکن می‌کند؛ sort روی مجموعهٔ بزرگ بدون ایندکس می‌تواند خطای حافظه بدهد.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['صعودی', 'sort(\'age\', 1)', 'کوچک به بزرگ'],
                ['نزولی', 'sort(\'age\', -1)', 'بزرگ به کوچک'],
                ['چند فیلد', 'sort([(\'age\', 1), (\'name\', -1)])', 'اولویت ترتیبی'],
                ['ایندکس', 'create_index([(\'age\', 1)])', 'سرعت مرتب‌سازی']
            ]
        },
        code: {
            caption: 'مرتب‌سازی صعودی و نزولی',
            lang: 'python',
            source: `from pymongo import MongoClient

client = MongoClient("mongodb://localhost:27017/")
students = client["school"]["students"]

print("by age asc:")
for doc in students.find({}, {"_id": 0, "name": 1, "age": 1}).sort("age", 1):
    print(" ", doc)

print("top 2 oldest:")
for doc in students.find({}, {"_id": 0, "name": 1, "age": 1}).sort("age", -1).limit(2):
    print(" ", doc)

print("city then age:")
for doc in students.find({}, {"_id": 0}).sort([("city", 1), ("age", -1)]):
    print(" ", doc["city"], doc["name"], doc["age"])
client.close()
`
        },
        extra: {
            caption: 'مرتب‌سازی با ایندکس روی چند فیلد',
            lang: 'python',
            source: `from pymongo import MongoClient

client = MongoClient("mongodb://localhost:27017/")
products = client["shop"]["products"]
products.delete_many({})
products.insert_many([
    {"name": "A", "price": 300, "category": "book"},
    {"name": "B", "price": 100, "category": "tech"},
    {"name": "C", "price": 200, "category": "book"},
    {"name": "D", "price": 100, "category": "book"},
])
products.create_index([("price", 1)])

print("cheapest first:")
for doc in products.find({}, {"_id": 0}).sort("price", 1):
    print(doc)
print("category asc price desc:")
print(list(products.find({}, {"_id": 0}).sort([("category", 1), ("price", -1)])))
client.close()
`
        },
        tip: 'sort را همیشه قبل از limit اعمال کنید (در زنجیرهٔ متدها ترتیب منطقی خودش حفظ می‌شود اما خوانایی مهم است)؛ روی مجموعه‌های بزرگ ایندکس مناسب بسازید و از sort بدون ایندکس و بدون limit روی میلیون‌ها سند پرهیز کنید.'
    },
    {
        id: 'py-mongodb-delete',
        num: '170',
        title: 'MongoDB Delete',
        group: 'Python MongoDB',
        summary: 'حذف سند در MongoDB با delete_one برای اولین تطابق و delete_many برای همهٔ تطابق‌ها انجام می‌شود. نتیجه شامل deleted_count است و این عملیات برگشت‌ناپذیر است.',
        points: [
            'حذف یکی: result = collection.delete_one({"name": "علی"})؛ result.deleted_count برابر ۰ یا ۱ است.',
            'حذف چندتا: result = collection.delete_many({"age": {"$lt": 18}})؛ با فیلتر خالی {} همهٔ اسناد مجموعه پاک می‌شوند.',
            'یافتن قبل از حذف: find_one_and_delete(filter) سند حذف‌شده را برمی‌گرداند و برای گزارش یا تأیید مفید است.',
            'خطا و امنیت: فیلتر را از ورودی خام نسازید؛ در محیط تولید قبل از حذف انبوه پشتیبان بگیرید و با حداقل دسترسی و کنترل مجوز کار کنید.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['حذف یکی', 'delete_one(filter)', 'اولین تطابق'],
                ['حذف همه', 'delete_many(filter)', 'همهٔ تطابق‌ها'],
                ['تعداد', 'result.deleted_count', 'تعداد حذف‌شده'],
                ['بازگرداندن سند', 'find_one_and_delete', 'سند حذف‌شده']
            ]
        },
        code: {
            caption: 'حذف شرطی و گزارش تعداد',
            lang: 'python',
            source: `from pymongo import MongoClient

client = MongoClient("mongodb://localhost:27017/")
students = client["school"]["students"]

result = students.delete_one({"name": "علی"})
print("deleted one:", result.deleted_count)

result = students.delete_many({"age": {"$lt": 20}})
print("deleted under 20:", result.deleted_count)

before = students.count_documents({"city": "رشت"})
removed = students.find_one_and_delete({"city": "رشت"}, {"_id": 0, "name": 1})
print("removed doc:", removed, "before:", before)
print("remaining:", students.count_documents({}))
client.close()
`
        },
        extra: {
            caption: 'پاک‌سازی تلاش‌ها با فیلتر زمانی',
            lang: 'python',
            source: `from datetime import datetime, timedelta, timezone
from pymongo import MongoClient

client = MongoClient("mongodb://localhost:27017/")
logs = client["app"]["logs"]
logs.delete_many({})
now = datetime.now(timezone.utc)
logs.insert_many([
    {"event": "login", "created_at": now - timedelta(days=40)},
    {"event": "login", "created_at": now - timedelta(days=10)},
    {"event": "error", "created_at": now - timedelta(days=35)},
])
cutoff = now - timedelta(days=30)
result = logs.delete_many({"created_at": {"$lt": cutoff}, "event": "login"})
print("old logs removed:", result.deleted_count)
print("left:", [doc["event"] for doc in logs.find()])
client.close()
`
        },
        tip: 'هرگز حذف انبوه را بدون فیلتر صریح و بررسی تعداد هدف انجام ندهید؛ تاریخ‌ها را با timezone ذخیره کنید تا مقایسه درست باشد و برای حذف‌های مهم ابتدا با find تعداد و نمونه‌ای از اسناد را ببینید.'
    },
    {
        id: 'py-mongodb-drop-collection',
        num: '171',
        title: 'MongoDB Drop Collection',
        group: 'Python MongoDB',
        summary: 'حذف کامل یک مجموعه با drop() انجام می‌شود که همهٔ اسناد، ایندکس‌ها و تنظیمات مجموعه را از بین می‌برد. این عملیات برگشت‌ناپذیر است و با delete_many({}) که فقط اسناد را پاک می‌کند تفاوت دارد.',
        points: [
            'حذف مجموعه: db.products.drop() یا collection.drop()؛ اگر مجموعه وجود نداشته باشد PyMongo خطای OperationFailure یا خطای مشابه می‌دهد پس می‌توان با list_collection_names وجود آن را بررسی کرد.',
            'تفاوت با پاک‌سازی: delete_many({}) اسناد را حذف می‌کند اما مجموعه و ایندکس‌ها باقی می‌مانند؛ drop() ساختار و ایندکس‌ها را هم حذف می‌کند.',
            'تأیید وجود: if "products" in db.list_collection_names(): db.drop_collection("products") روش امن‌تری است.',
            'خطر: حذف مجموعه در محیط واقعی باید با پشتیبان‌گیری و مجوز انجام شود؛ نام مجموعه را از ورودی کاربر مستقیم نپذیرید.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['حذف مجموعه', 'collection.drop()', 'ساختار + اسناد'],
                ['حذف با نام', 'db.drop_collection(\'name\')', 'مشابه drop'],
                ['پاک‌کردن اسناد', 'delete_many({})', 'ساختار می‌ماند'],
                ['بررسی وجود', 'list_collection_names()', 'قبل از حذف']
            ]
        },
        code: {
            caption: 'حذف مجموعه با بررسی وجود',
            lang: 'python',
            source: `from pymongo import MongoClient

client = MongoClient("mongodb://localhost:27017/")
db = client["school"]

db["temp_import"].insert_many([
    {"row": 1, "ok": True},
    {"row": 2, "ok": False},
])
print("collections before:", db.list_collection_names())
if "temp_import" in db.list_collection_names():
    db.drop_collection("temp_import")
print("collections after:", db.list_collection_names())
print("exists:", "temp_import" in db.list_collection_names())
client.close()
`
        },
        extra: {
            caption: 'تفاوت delete_many و drop',
            lang: 'python',
            source: `from pymongo import MongoClient

client = MongoClient("mongodb://localhost:27017/")
db = client["school"]
name = "notes"
db.drop_collection(name)
notes = db[name]
notes.insert_many([{"text": "الف"}, {"text": "ب"}])
notes.create_index("text")

notes.delete_many({})
print("after delete_many count:", notes.count_documents({}))
print("still exists:", name in db.list_collection_names())
print("indexes:", list(notes.list_indexes()))

db.drop_collection(name)
print("after drop exists:", name in db.list_collection_names())
client.close()
`
        },
        tip: 'قبل از drop در محیط واقعی بررسی کنید که مجموعه مورد نظر است و پشتیبان دارید؛ برای پاک‌سازی دوره‌ای از TTL Index یا حذف شرطی استفاده کنید نه drop کامل مکرر.'
    },
    {
        id: 'py-mongodb-update',
        num: '172',
        title: 'MongoDB Update',
        group: 'Python MongoDB',
        summary: 'به‌روزرسانی در MongoDB با update_one و update_many و عملگرهایی مثل $set، $inc، $push و $unset انجام می‌شود. جایگزینی کل سند با replace_one انجام می‌گیرد که _id را حفظ می‌کند.',
        points: [
            'update_one: collection.update_one({"name": "سارا"}, {"$set": {"age": 21}}) تنها اولین سند منطبق را تغییر می‌دهد؛ update_many همهٔ منطبق‌ها را.',
            'عملگرها: $set مقدار فیلد، $unset حذف فیلد، $inc افزایش عددی اتمیک، $push/$pull/$addToSet برای آرایه‌ها؛ بدون عملگر، جایگزینی کل سند رخ می‌دهد.',
            'upsert: گزینهٔ upsert=True اگر سندی مطابق نبود سند جدید می‌سازد؛ برای ذخیرهٔ تنظیمات یا شمارنده‌ها مفید است.',
            'بازگرداندن سند: find_one_and_update با return_document=ReturnDocument.AFTER سند بعد از تغییر را برمی‌گرداند؛ result.modified_count تعداد تغییرها و matched_count تطابق‌ها را می‌دهد.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['یکی', 'update_one(filter, update)', 'اولین تطابق'],
                ['همه', 'update_many(filter, update)', 'همهٔ تطابق‌ها'],
                ['تنظیم فیلد', '$set / $unset', 'تغییر/حذف فیلد'],
                ['افزایش', '$inc', 'افزایش اتمیک'],
                ['آرایه', '$push / $pull / $addToSet', 'به‌روزرسانی لیست']
            ]
        },
        code: {
            caption: 'به‌روزرسانی با عملگرها و upsert',
            lang: 'python',
            source: `from pymongo import MongoClient

client = MongoClient("mongodb://localhost:27017/")
students = client["school"]["students"]

result = students.update_one({"name": "سارا"}, {"$set": {"age": 21, "city": "تهران"}})
print("matched:", result.matched_count, "modified:", result.modified_count)

result = students.update_many({"age": {"lt": 20}}, {"$inc": {"age": 1}})
print("promoted:", result.modified_count)

result = students.update_one(
    {"name": "ناموجود"},
    {"$set": {"name": "ناموجود", "age": 18}, "$setOnInsert": {"created": True}},
    upsert=True,
)
print("upserted_id:", result.upserted_id)
client.close()
`
        },
        extra: {
            caption: 'به‌روزرسانی آرایه و find_one_and_update',
            lang: 'python',
            source: `from pymongo import MongoClient, ReturnDocument

client = MongoClient("mongodb://localhost:27017/")
db = client["shop"]
products = db["products"]
products.delete_many({})
products.insert_one({"name": "لپ‌تاپ", "tags": ["الکترونیک"], "stock": 5})

products.update_one({"name": "لپ‌تاپ"}, {"$addToSet": {"tags": "کامپیوتر"}})
products.update_one({"name": "لپ‌تاپ"}, {"$push": {"tags": "پرفروش"}})
products.update_one({"name": "لپ‌تاپ"}, {"$pull": {"tags": "پرفروش"}})

updated = products.find_one_and_update(
    {"name": "لپ‌تاپ"},
    {"$inc": {"stock": -1}, "$unset": {"discount": ""}},
    return_document=ReturnDocument.AFTER,
)
print(updated.get("tags"), updated.get("stock"), "discount" in updated)
products.update_many({}, {"$set": {"active": True}})
print("active count:", products.count_documents({"active": True}))
client.close()
`
        },
        tip: 'برای به‌روزرسانی جزئی از عملگرها استفاده کنید و فیلتر را دقیق انتخاب کنید؛ update با بدنهٔ خالی یا بدون عملگر ممکن است سند را جایگزین کند. برای تغییر هم‌زمان چند فیلد از $set و $inc در یک دستور استفاده کنید.'
    },
    {
        id: 'py-mongodb-limit',
        num: '173',
        title: 'MongoDB Limit',
        group: 'Python MongoDB',
        summary: 'متد limit تعداد اسناد برگشتی را محدود می‌کند و skip برای رد کردن تعداد مشخصی سند به کار می‌رود. ترکیب sort، limit و skip پایهٔ صفحه‌بندی در MongoDB است.',
        points: [
            'محدودکردن: collection.find().limit(5) پنج سند اول را می‌دهد؛ limit با مقدار ۰ به معنی بدون محدودیت است.',
            'صفحه‌بندی: collection.find().sort("_id", 1).skip((page - 1) * size).limit(size)؛ ترتیب ثابت برای جلوگیری از تکرار/حذف در صفحه‌ها لازم است.',
            'کارایی: skip بزرگ کند است چون MongoDB سندها را رد می‌کند؛ برای صفحه‌بندی عمیق از شرط range روی فیلد مرتب مثل {"_id": {"$gt": last_id}} استفاده کنید.',
            'شمارش و ترکیب: count_documents فیلتر را می‌شمارد؛ limit روی count اثر ندارد. متدهای sort/skip/limit روی Cursor قابل زنجیره‌ای هستند.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['محدودکردن', 'find().limit(n)', 'حداکثر n سند'],
                ['رد کردن', 'find().skip(m)', 'اولین m سند'],
                ['صفحه', 'skip((p-1)*size).limit(size)', 'با sort ثابت'],
                ['Keyset', 'find({\'_id\': {\'$gt\': last_id}})', 'برای صفحه‌های عمیق']
            ]
        },
        code: {
            caption: 'صفحه‌بندی ساده با skip و limit',
            lang: 'python',
            source: `from pymongo import MongoClient

client = MongoClient("mongodb://localhost:27017/")
collection = client["school"]["numbers"]
collection.delete_many({})
collection.insert_many([{"n": i} for i in range(1, 21)])

page_size = 5
for page in range(1, 3):
    docs = (
        collection.find({}, {"_id": 0})
        .sort("n", 1)
        .skip((page - 1) * page_size)
        .limit(page_size)
    )
    print("page", page, [doc["n"] for doc in docs])

print("first 3:", [doc["n"] for doc in collection.find({}, {"_id": 0}).sort("n", 1).limit(3)])
print("total:", collection.count_documents({}))
client.close()
`
        },
        extra: {
            caption: 'صفحه‌بندی Keyset با فیلد یکتا',
            lang: 'python',
            source: `from pymongo import MongoClient

client = MongoClient("mongodb://localhost:27017/")
collection = client["school"]["events"]
collection.delete_many({})
collection.insert_many([{"seq": i, "type": "click"} for i in range(1, 13)])

def next_batch(last_seq, size=4):
    docs = list(
        collection.find({"seq": {"$gt": last_seq}}, {"_id": 0})
        .sort("seq", 1)
        .limit(size)
    )
    new_last = docs[-1]["seq"] if docs else last_seq
    return docs, new_last

last = 0
for _ in range(3):
    batch, last = next_batch(last)
    print([doc["seq"] for doc in batch], "last:", last)
client.close()
`
        },
        tip: 'limit را همراه sort به کار ببرید تا نتیجهٔ قطعی باشد؛ skip را برای صفحه‌های اول یا مجموعه‌های کوچک نگه دارید و در API واقعی اندازهٔ صفحه را سقف‌دار کنید تا کاربر نتواند میلیون‌ها سند را یکجا درخواست کند.'
    }
);
