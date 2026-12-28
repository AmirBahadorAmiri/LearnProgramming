COURSE_LESSONS.push(
    {
        id: 'py-arrays',
        num: '25',
        title: 'Python Arrays',
        group: 'Advanced Python',
        summary: 'ماژول array در پایتون آرایه‌های پوشیده (Typed Array) از نوع مشخص ارائه می‌دهد که برخلاف لیست فقط یک نوع داده را نگه می‌دارند و حافظهٔ کمتری مصرف می‌کنند. آرایه‌ها برای داده‌های عددی فشرده و تبادل بایت‌ها مناسب‌اند.',
        points: [
            'ساخت آرایه: from array import array و array(typecode, initializer)؛ مثلاً array("i", [1, 2, 3]) آرایه‌ای از اعداد صحیح. اگر مقدارها با نوع نخوانند TypeError رخ می‌دهد.',
            'کد نوع (typecode) نوع عضوها را تعیین می‌کند: b (int ۱ بایت)، B (uint ۱ بایت)، u (کاراکتر یونیکد)، h/H (short)، i/I (int)، l/L (long)، q/Q (long long)، f (float)، d (double). اندازهٔ دقیق در پلتفرم‌ها ممکن است متفاوت باشد.',
            'آرایه مانند لیست با ایندکس و برش دسترسی می‌دهد: arr[0]، arr[-1]، arr[1:3]. اما عضوهای آن باید با typecode سازگار باشند.',
            'افزودن اعضا: append(x) به انتها، insert(i, x) در موقعیت مشخص، extend(iterable) افزودن چند عضو و fromlist(list) افزودن از لیست. عملگر + آرایه را با آرایهٔ هم‌نوع ترکیب می‌کند.',
            'حذف اعضا: pop(i) حذف و برگرداندن عضو، remove(x) حذف اولین مقدار، del arr[i] حذف با ایندکس و del arr[start:end] حذف برشی؛ clear() در نسخه‌های جدید نیز وجود دارد.',
            'پیمایش آرایه با for و enumerate یا while انجام می‌شود؛ آرایه iterable است و len(arr)، sum(arr)، min(arr) و max(arr) روی آن کار می‌کنند.',
            'تبدیل و بایت‌ها: tolist() به لیست، tobytes() به bytes و frombytes() از bytes، buffer_info() آدرس و طول بافر را برمی‌گرداند؛ برای فایل‌های باینری و پروتکل‌های شبکه کاربرد دارد.',
            'ساخت از رشته/بایت: array("b", b"abc") یا array("u", "سلام"). برای آرایه‌های عددی سنگین و عملیات برداری از NumPy استفاده کنید که بسیار سریع‌تر و کامل‌تر است.',
            'آرایه در جاهایی که به ساختار پیچیده و نوع‌های مختلط نیاز دارید مناسب نیست؛ لیست انعطاف‌پذیرتر است. آرایه برای حافظهٔ کم، ساختار همگن و ذخیرهٔ دودویی انتخاب خوبی است.'
        ],
        table: {
            headers: ['Typecode', 'نوع', 'اندازهٔ معمول', 'نمونه'],
            rows: [
                ['b', 'signed char', '۱ بایت', 'array("b", [1, -2, 3])'],
                ['B', 'unsigned char', '۱ بایت', 'array("B", [0, 255])'],
                ['u', 'Unicode', '۲ یا ۴ بایت', 'array("u", "سلام")'],
                ['h / H', 'short', '۲ بایت', 'array("h", [100, 200])'],
                ['i / I', 'int', '۲ یا ۴ بایت', 'array("i", [1, 2, 3])'],
                ['l / L', 'long', '۴ یا ۸ بایت', 'array("l", [10, 20])'],
                ['q / Q', 'long long', '۸ بایت', 'array("q", [10**12])'],
                ['f', 'float', '۴ بایت', 'array("f", [1.5, 2.5])'],
                ['d', 'double', '۸ بایت', 'array("d", [3.14])']
            ]
        },
        code: {
            caption: 'ساخت آرایه و عملیات پایه',
            lang: 'python',
            source: `from array import array

numbers = array("i", [10, 20, 30, 40])
print(numbers)             # array('i', [10, 20, 30, 40])
print(numbers[0], numbers[-1])
print(numbers[1:3])

numbers.append(50)
numbers.insert(1, 15)
print(numbers)

removed = numbers.pop()
print("حذف شد:", removed)
numbers.remove(20)
print(numbers)

for index, value in enumerate(numbers):
    print(index, value)

print("طول:", len(numbers))
print("مجموع:", sum(numbers))
print("بیشینه:", max(numbers))

as_list = numbers.tolist()
print(as_list, type(as_list))`
        },
        extra: {
            caption: 'تبدیل باینری، buffer_info و ساخت از رشته',
            lang: 'python',
            source: `from array import array

data = array("d", [1.5, 2.25, 3.75])
print(data)
print(data.buffer_info())  # (address, length)

raw = array("B", [65, 66, 67, 68])
print(raw.tobytes())       # b'ABCD'

characters = array("u", "سلام")
print(characters)
print("".join(characters))

# ساخت آرایه از بایت‌ها و بازگشت
rebuilt = array("B")
rebuilt.frombytes(b"\\x01\\x02\\x03")
print(rebuilt.tolist())    # [1, 2, 3]

# محدودیت نوع
try:
    bad = array("i", [1, "two"])
except TypeError as error:
    print("خطای نوع:", error)`
        },
        tip: 'برای داده‌های همگن و مصرف حافظهٔ کم، ماژول array خوب است؛ اما برای محاسبات علمی، برش برداری و سرعت بالا NumPy را انتخاب کنید و برای داده‌های نامتجانس از لیست استفاده کنید.'
    },
    {
        id: 'py-iterators',
        num: '26',
        title: 'Python Iterators',
        group: 'Advanced Python',
        summary: 'مهر (Iterator) شیئی است که اعضای یک دنباله را یکی‌یکی برمی‌گرداند و با رسیدن به انتها StopIteration می‌دهد. هر شیء قابل تکرار (Iterable) با iter() به مهر تبدیل می‌شود و پروتکل __iter__ و __next__ پایهٔ حلقهٔ for و ژنراتورها است.',
        points: [
            'Iterable شیئی است که می‌توان روی آن حلقه زد (مثل list، tuple، str، dict، set و file) و متد __iter__ دارد؛ Iterator خود مهر است و علاوه بر __iter__ متد __next__ دارد.',
            'تابع iter(iterable) مهر می‌سازد و next(iterator) عضو بعدی را برمی‌گرداند؛ در پایان دنباله next خطای StopIteration می‌دهد. حلقهٔ for به‌طور خودکار این چرخه را مدیریت می‌کند.',
            'یک مهر تک‌مصرف است؛ پس از پیمایش کامل، دوباره از ابتدا شروع نمی‌شود. برای پیمایش دوباره باید از خود iterable مهر جدید بسازید: it = iter(numbers).',
            'پروتکل سفارشی: کلاس iterator باید متد __iter__(self) داشته باشد که self را برگرداند و متد __next__(self) که عضو بعدی یا StopIteration برگرداند.',
            'در پیاده‌سازی __next__ باید وضعیت داخلی (مثلاً ایندکس) را ذخیره و به‌روزرسانی کنید؛ در پایان مقداردهی و پرتاب StopIteration شرط پایان است.',
            'ژنراتور (Generator) راه سادهٔ ساخت مهر با yield است: تابعی که yield دارد هنگام فراخوانی تابع اجرا نمی‌شود، بلکه مهر برمی‌گرداند و با هر next تا رسیدن به yield بعدی اجرا می‌شود.',
            'ژنراتورها حافظهٔ کمی مصرف می‌کنند و برای دنباله‌های بزرگ یا بی‌نهایت مناسب‌اند؛ با stop در صورت نیاز می‌توان مهر بی‌نهایت را محدود کرد (مثلاً itertools.islice).',
            'توابع مفید ماژول itertools: count، cycle، repeat برای دنباله‌های بی‌نهایت/تکراری؛ chain، zip_longest برای ترکیب؛ islice برای برش؛ tee برای کپی مهر؛ accumulate و groupby برای پردازش.',
            'مهرها پایهٔ کارایی پایتون در پردازش داده هستند: map، filter، zip و enumerate همگی مهر یا قابل تکرار برمی‌گردانند و در حلقه‌ها بدون ساخت لیست میانی کار می‌کنند.',
            'هنگام نوشتن کلاس مهر سفارشی، اگر هم‌زمان iterable است بهتر است __iter__ هر بار مهر جدید بسازد تا پیمایش مجدد ممکن باشد؛ برای مهرهای تک‌مصرف، iter(self) برگرداندن self رایج است.'
        ],
        table: {
            headers: ['مفهوم/تابع', 'نقش', 'نمونه'],
            rows: [
                ['iterable', 'قابل پیمایش', 'list، str، dict'],
                ['iterator', 'تولید عضو بعدی', 'iter([1, 2, 3])'],
                ['iter()', 'ساخت مهر', 'it = iter(items)'],
                ['next()', 'عضو بعدی', 'next(it)'],
                ['StopIteration', 'پایان تکرار', 'پایان حلقهٔ for'],
                ['__iter__', 'بازگرداندن مهر', 'def __iter__(self): return self'],
                ['__next__', 'تولید عضو بعدی', 'def __next__(self): ...'],
                ['yield', 'ساخت ژنراتور', 'yield n'],
                ['itertools.islice', 'محدودکردن مهر', 'islice(count(), 5)'],
                ['itertools.chain', 'ترکیب چند مهر', 'chain([1, 2], [3])']
            ]
        },
        code: {
            caption: 'ساخت مهر سفارشی با __iter__ و __next__',
            lang: 'python',
            source: `class Countdown:
    def __init__(self, start):
        self.current = start

    def __iter__(self):
        return self

    def __next__(self):
        if self.current <= 0:
            raise StopIteration
        value = self.current
        self.current -= 1
        return value

counter = Countdown(4)
for number in counter:
    print(number, end=" ")
print()

# پیمایش دستی یک مهر
items = [10, 20, 30]
it = iter(items)
print(next(it))   # 10
print(next(it))   # 20
print(next(it))   # 30

try:
    print(next(it))
except StopIteration:
    print("پایان دنباله")`
        },
        extra: {
            caption: 'ژنراتور، مهر بی‌نهایت و ابزارهای itertools',
            lang: 'python',
            source: `import itertools

def evens(limit):
    for number in range(0, limit, 2):
        yield number

print(list(evens(10)))          # [0, 2, 4, 6, 8]
gen = evens(6)
print(next(gen), next(gen))     # 0 2
print(list(gen))                # [4] (ژنراتور از جای فعلی ادامه می‌دهد)

# مهر بی‌نهایت و محدودکردن آن با islice
zeros = itertools.repeat("0")
print(list(itertools.islice(zeros, 5)))  # ['0', '0', '0', '0', '0']

counter = itertools.count(start=10, step=5)
print(list(itertools.islice(counter, 4)))  # [10, 15, 20, 25]

letters = itertools.cycle(["A", "B", "C"])
print([next(letters) for _ in range(5)])

combined = itertools.chain([1, 2], (3, 4), {5, 6})
print(list(combined))`
        },
        tip: 'از ژنراتورها برای داده‌های بزرگ و جریان‌های بی‌نهایت استفاده کنید و به یاد داشته باشید که مهرها یک‌بار مصرف‌اند؛ در صورت نیاز به پیمایش دوباره، از iterable اصلی دوباره iter() بگیرید.'
    },
    {
        id: 'py-modules',
        num: '27',
        title: 'Python Modules',
        group: 'Advanced Python',
        summary: 'ماژول یک فایل پایتون با پسوند .py است که کدهای مرتبط را در یک فضای نام سازمان‌دهی می‌کند. با import می‌توان از ماژول‌های استاندارد، بسته‌های pip و فایل‌های پروژهٔ خود استفاده کرد و با ساختار پکیج، چند ماژول را سازمان‌دهی کرد.',
        points: [
            'import module_name کل ماژول را بارگذاری می‌کند و دسترسی به اعضا با نقطه انجام می‌شود: import math; math.sqrt(16). نام ماژول در فضای نام فعلی اضافه می‌شود.',
            'from module_name import item1, item2 اعضای مشخص را مستقیم وارد می‌کند: from math import sqrt, pi. استفاده از from module import * توصیه نمی‌شود چون فضای نام را شلوغ و تداخل نام ایجاد می‌کند.',
            'نام مستعار با as ساخته می‌شود: import numpy as np یا from datetime import datetime as dt؛ این کار خواندن کد را کوتاه‌تر می‌کند.',
            'تابع dir(module) فهرست نام‌های داخلی ماژول را نشان می‌دهد و help(module) یا help(module.function) مستندات آن را نمایش می‌دهد.',
            'ساخت ماژول شخصی: یک فایل مثل utils.py در پوشهٔ پروژه بسازید، توابع و کلاس‌ها را در آن بنویسید و در فایل دیگر import utils یا from utils import greet استفاده کنید.',
            'بلوک if __name__ == "__main__": کد را فقط هنگام اجرای مستقیم فایل اجرا می‌کند؛ وقتی فایل به‌عنوان ماژول import شود، __name__ نام ماژول است و این کد اجرا نمی‌شود.',
            'پکیج (Package) پوشه‌ای از ماژول‌ها است که با فایل __init__.py (در پایتون ۳.۳+ حتی بدون آن نیز namespace package پشتیبانی می‌شود) مشخص می‌شود؛ import package.module یا from package import module.',
            'ماژول‌های استاندارد پایتون در کتابخانهٔ استاندارد قرار دارند: math، datetime، json، re، random، os، sys، pathlib، collections و ...؛ برای نصب ماژول‌های جانبی از pip استفاده می‌شود.',
            'پایتون محل جستجوی ماژول‌ها را از sys.path می‌گیرد که شامل پوشهٔ فایل جاری و مسیرهای نصب است؛ نام فایل یا پوشهٔ خود را با ماژول‌های استاندارد یکسان نگذارید تا import اشتباه نشود.',
            'ساختار پروژه‌های بزرگ‌تر معمولاً به‌صورت پکیج‌های تودرتو با نام‌های کوتاه و معنادار است؛ import نسبی (from . import helper) فقط داخل پکیج‌ها کار می‌کند.'
        ],
        table: {
            headers: ['نحو import', 'کاربرد', 'نمونه'],
            rows: [
                ['import module', 'دسترسی با نام ماژول', 'import math; math.pi'],
                ['import module as alias', 'نام کوتاه‌تر', 'import numpy as np'],
                ['from module import name', 'واردکردن عضو خاص', 'from math import sqrt'],
                ['from module import name as alias', 'نام مستعار عضو', 'from math import pi as p'],
                ['import package.module', 'واردکردن زیرماژول', 'import urllib.parse'],
                ['from package import module', 'واردکردن زیرماژول مستقیم', 'from urllib import parse'],
                ['if __name__ == "__main__"', 'محافظ اجرای اسکریپت', 'فقط هنگام اجرای مستقیم'],
                ['dir(module)', 'دیدن اعضای ماژول', 'dir(math)'],
                ['help(module)', 'مستندات', 'help(json)']
            ]
        },
        code: {
            caption: 'استفاده از ماژول‌های استاندارد با import و alias',
            lang: 'python',
            source: `import math
import statistics as stats
from datetime import date
from math import sqrt, pi

print(math.sqrt(81))
print(pi)
print(sqrt(16))
print(round(math.sin(math.pi / 2), 2))
print(stats.mean([10, 20, 30]))
print(date.today())

print(dir(math)[:8])
print(round(math.e, 4))

if __name__ == "__main__":
    print("این خط فقط هنگام اجرای مستقیم فایل نمایش داده می‌شود.")`
        },
        extra: {
            caption: 'ساخت ماژول پروژه و ساختار پکیج',
            lang: 'python',
            source: `# --- فایل utils.py ---
# def greet(name):
#     return f"سلام {name}"
#
# PI = 3.14159


# --- فایل main.py ---
# import utils
# from utils import greet
# import utils as u
#
# print(utils.greet("Ali"))
# print(greet("Sara"))
# print(u.PI)


# --- ساختار یک پکیج ---
# myapp/
#   __init__.py
#   services/
#     __init__.py
#     orders.py
#     users.py
#   main.py
#
# از داخل main.py:
# from services.orders import create_order
# from services import users
#
# نکته: نام فایل را math.py یا random.py نگذارید تا import سراسری را خراب نکند.

# شبیه‌سازی ساده برای اجرای این قطعه
def greet(name):
    return f"سلام {name}"

print(greet("Ali"))`
        },
        tip: 'نام ماژول‌ها را کوتاه، lowercase و معنادار انتخاب کنید و منطق اجرایی را زیر if __name__ == "__main__": بگذارید تا فایل هم به‌عنوان ماژول قابل import باشد و هم مستقیم اجرا شود.'
    },
    {
        id: 'py-dates',
        num: '28',
        title: 'Python Dates',
        group: 'Advanced Python',
        summary: 'پایتون برای کار با تاریخ و زمان ماژول datetime را دارد که کلاس‌های date، time، datetime، timedelta و timezone را ارائه می‌دهد. با این ابزارها می‌توان تاریخ ساخت، مقایسه، قالب‌بندی، تبدیل و محاسبات بازه‌ای انجام داد.',
        points: [
            'پایتون نوع تاریخ داخلی ندارد؛ ماژول datetime رایج‌ترین ابزار است و کلاس‌های date (سال/ماه/روز)، time (ساعت/دقیقه/ثانیه/ریزنمونه) و datetime (ترکیب هر دو) را دارد.',
            'ساخت تاریخ: date(1405, 1, 1) برای تاریخ میلادی، datetime(2026, 12, 27, 14, 30)؛ دریافت تاریخ جاری با date.today() و datetime.now(). برای UTC زمان‌دار از datetime.now(timezone.utc) استفاده کنید.',
            'تاریخ‌ها با strftime(format) به رشته و با datetime.strptime(string, format) از رشته به تاریخ تبدیل می‌شوند؛ isoformat() و fromisoformat() برای قالب استاندارد ISO 8601 مناسب‌اند.',
            'کدهای قالب‌بندی رایج: %Y سال چهاررقمی، %m ماه دو رقمی، %d روز، %H ساعت ۲۴ساعته، %I ساعت ۱۲ساعته، %M دقیقه، %S ثانیه، %p AM/PM، %A نام کامل روز هفته و %B نام کامل ماه.',
            'محاسبات بازه‌ای با timedelta انجام می‌شود: delta = date(2027, 1, 1) - date(2026, 12, 27) نتیجهٔ timedelta(days=5) می‌دهد؛ با + و - می‌توان به تاریخ اضافه یا از آن کم کرد و دلتا را در عدد ضرب کرد.',
            'تاریخ‌ها و زمان‌ها قابل مقایسه هستند: date1 < date2، == و !=؛ ترتیب زمانی با همین عملگرها سنجیده می‌شود.',
            'منطقهٔ زمانی (Timezone): datetime.now(timezone.utc) زمان آگاه (Aware) برمی‌گرداند، در حالی که datetime.now() بدون مشخصات زمانی (Naive) است؛ برای ذخیره‌سازی و مقایسهٔ بین‌المللی زمان UTC یا مبتنی بر منطقهٔ زمانی آگاه بهتر است.',
            'تبدیل به/از timestamp با .timestamp() و datetime.fromtimestamp(ts, tz=timezone.utc) انجام می‌شود؛ برای دقت بیشتر در میلی‌ثانیه از time.time() یا datetime.now(timezone.utc).timestamp() استفاده کنید.',
            'فقط تاریخ و فقط ساعت: date برای تاریخ بدون زمان و time برای ساعت بدون تاریخ؛ combine(date, time) آن‌ها را ترکیب می‌کند و .date() و .time() از datetime اجزای آن را می‌گیرند.',
            'برای کار با تقویم شمسی یا جلالی از کتابخانه‌های شخص ثالث مثل jdatetime استفاده می‌شود، چون datetime استاندارد میلادی است؛ برای تاریخ و زمان کنونی هم همیشه وابستگی به منطقهٔ زمانی را در نظر بگیرید.'
        ],
        table: {
            headers: ['کد/کلاس', 'معنی', 'مثال'],
            rows: [
                ['%Y', 'سال چهار رقمی', '2026'],
                ['%y', 'سال دو رقمی', '26'],
                ['%m', 'ماه دو رقمی', '12'],
                ['%B / %b', 'نام کامل / کوتاه ماه', 'December / Dec'],
                ['%d', 'روز ماه', '27'],
                ['%A / %a', 'نام کامل / کوتاه روز هفته', 'Sunday / Sun'],
                ['%H / %I', 'ساعت ۲۴ساعته / ۱۲ساعته', '14 / 02'],
                ['%M / %S', 'دقیقه / ثانیه', '30 / 05'],
                ['%f', 'ریزنمونه', '123456'],
                ['%p', 'AM/PM', 'PM'],
                ['date / time / datetime', 'کلاس‌های تاریخ و زمان', 'from datetime import ...'],
                ['timedelta', 'بازهٔ زمانی', 'days=5, hours=2'],
                ['timezone.utc', 'زمان جهانی هماهنگ', 'tz=timezone.utc']
            ]
        },
        code: {
            caption: 'تاریخ جاری، ساخت تاریخ، مقایسه و قالب‌بندی',
            lang: 'python',
            source: `from datetime import date, time, datetime, timedelta, timezone

today = date.today()
now = datetime.now()
print("امروز:", today)
print("اکنون:", now)

meeting = datetime(2026, 12, 27, 14, 30)
print(meeting.isoformat())
print(meeting.strftime("%Y/%m/%d %H:%M"))
print(meeting.strftime("%A, %d %B %Y"))

deadline = date(2027, 1, 5)
print("باقی‌مانده:", (deadline - today).days, "روز")

print(meeting.time(), meeting.date())
combined = datetime.combine(today, time(9, 0))
print(combined)

utc_now = datetime.now(timezone.utc)
print("UTC:", utc_now)`
        },
        extra: {
            caption: 'Parsing، timedelta، منطقهٔ زمانی و timestamp',
            lang: 'python',
            source: `from datetime import datetime, timedelta, timezone

text = "2026-12-27 14:30"
parsed = datetime.strptime(text, "%Y-%m-%d %H:%M")
print(parsed)
print(parsed.strftime("%d %B %Y - %H:%M"))

delivery = parsed + timedelta(days=3, hours=5)
print("تحویل:", delivery)
print("فاصله:", delivery - parsed)

# مقایسهٔ تاریخ‌ها
print(parsed < delivery)  # True

# زمان آگاه از منطقهٔ زمانی
aware = datetime.now(timezone.utc)
print(aware.isoformat())
print(aware.astimezone(timezone(timedelta(hours=3, minutes=30))).isoformat())

# تبدیل timestamp
timestamp = aware.timestamp()
restored = datetime.fromtimestamp(timestamp, tz=timezone.utc)
print(restored == aware)

# تاریخ بدون زمان
print(datetime.fromisoformat("2026-12-27").date())`
        },
        tip: 'برای داده‌های تاریخی در پایگاه‌داده و API از ISO 8601 و زمان آگاه UTC استفاده کنید؛ برای قالب‌بندی فارسی یا شمسی کتابخانه‌های مخصوص را به کار ببرید و از اتکا به زمان محلی سرور پرهیز کنید.'
    },
    {
        id: 'py-math',
        num: '29',
        title: 'Python Math',
        group: 'Advanced Python',
        summary: 'پایتون توابع ریاضی داخلی مثل abs، min، max، round و pow دارد و ماژول math توابع پیشرفته‌تری مثل sqrt، trig، log، factorial، gcd و isclose را فراهم می‌کند. برای اعداد مختلط ماژول cmath و برای آرایه‌ها NumPy کاربرد دارد.',
        points: [
            'توابع داخلی: abs(x) قدر مطلق، min(a, b, ...) کمینه، max(...) بیشینه، round(x, n) گرد کردن، pow(x, y) توان و sum(iterable) مجموع. divmod(a, b) خروجی (a // b, a % b) می‌دهد.',
            'ماژول math با import math وارد می‌شود و ثابت‌های pi، e، tau و inf و nan را دارد؛ برای неск‌کردن نام‌ها می‌توان از from math import sqrt, pi استفاده کرد.',
            'توابع گرد کردن: math.ceil(x) به بالا، math.floor(x) به پایین، math.trunc(x) حذف بخش اعشاری، math.isqrt(x) ریشهٔ دوم صحیح و math.comb(n, k) ترکیب و math.perm(n, k) جایگشت.',
            'ریشه و توان: math.sqrt(x) (برای x منفی ValueError)، math.pow(x, y) (برخلاف ** همیشه float)، math.exp(x)، math.cbrt(x) (نسخه‌های ۳.۱۱+).',
            'توابع مثلثاتی: sin، cos، tan و معکوس‌های asin، acos، atan، atan2(y, x) با واحد رادیان؛ degrees(x) و radians(x) برای تبدیل درجه و رادیان. hyperbolics نیز مثل sinh/cosh/tanh موجودند.',
            'لگاریتم و نمایی: math.log(x, base) لگاریتم با پایهٔ دلخواه، log2(x)، log10(x)، log1p(x) برای مقادیر نزدیک صفر؛ دامنهٔ نامعتبر ValueError می‌دهد.',
            'توابع عدد صحیح و نظریه اعداد: math.gcd(a, b, ...) بزرگ‌ترین مقسوم‌علیه مشترک، math.lcm(...) کوچک‌ترین مضرب مشترک، math.factorial(n)، math.isqrt(n) و math.prod(iterable).',
            'دقت اعشار: برای مقایسهٔ دو عدد اعشاری از math.isclose(a, b, rel_tol=1e-9) استفاده کنید، نه ==؛ math.fsum(iterable) خطای جمع اعداد اعشاری را کاهش می‌دهد.',
            'بررسی ویژه‌ها: math.isnan(x)، math.isinf(x)، math.isfinite(x) و math.fabs(x) قدر مطلق اعشاری؛ math.copysign(x, y) علامت y را به x می‌دهد.',
            'توابع مثلثاتی و هذلولی و تبدیل درجه/رادیان در math و توابع مختلط در cmath هستند؛ توابع آمار در statistics و عملیات آرایه‌ای در NumPy قرار دارند.'
        ],
        table: {
            headers: ['دسته', 'توابع', 'نمونه'],
            rows: [
                ['ثابت‌ها', 'pi, e, tau, inf, nan', 'math.pi'],
                ['گرد کردن', 'ceil, floor, trunc, isqrt', 'math.ceil(3.2)'],
                ['توان و ریشه', 'sqrt, pow, cbrt, exp', 'math.sqrt(81)'],
                ['لگاریتم', 'log, log2, log10, log1p', 'math.log(8, 2)'],
                ['مثلثات', 'sin, cos, tan, atan2', 'math.sin(math.pi / 2)'],
                ['تبدیل زاویه', 'degrees, radians', 'math.degrees(math.pi)'],
                ['نظریه اعداد', 'gcd, lcm, factorial, comb, perm', 'math.gcd(12, 18)'],
                ['سایر', 'fabs, fsum, prod, isclose', 'math.isclose(0.1 + 0.2, 0.3)'],
                ['بررسی', 'isnan, isinf, isfinite', 'math.isfinite(3.14)']
            ]
        },
        code: {
            caption: 'توابع داخلی و ماژول math',
            lang: 'python',
            source: `import math

print(abs(-7), round(3.14159, 2))
print(min(4, 1, 9), max(4, 1, 9), sum([1, 2, 3, 4]))
print(divmod(17, 5))          # (3, 2)
print(pow(2, 10))             # 1024

print(math.pi, math.e)
print(math.sqrt(81))          # 9.0
print(math.ceil(3.1), math.floor(3.9), math.trunc(-3.9))
print(math.gcd(24, 36), math.lcm(4, 6))
print(math.factorial(5))      # 120
print(math.comb(5, 2))        # 10
print(math.log(8, 2))         # 3.0

angle = math.pi / 6
print(round(math.sin(angle), 4))
print(math.degrees(angle))    # 30.0`
        },
        extra: {
            caption: 'دقت اعشار، توابع علمی و بررسی NaN/Inf',
            lang: 'python',
            source: `import math

print(0.1 + 0.2 == 0.3)                  # False
print(math.isclose(0.1 + 0.2, 0.3))      # True

print(math.fsum([0.1] * 10))             # جمع دقیق‌تر
print(math.prod([1, 2, 3, 4]))           # 24

print(math.atan2(1, 1))                  # pi/4
print(math.radians(180) == math.pi)
print(math.hypot(3, 4))                  # 5.0
print(math.copysign(5, -1))              # -5.0

invalid = float("nan")  # math.sqrt(-1) به‌جای NaN خطای ValueError می‌دهد
print(math.isnan(invalid), math.isfinite(3.0), math.isinf(math.inf))

print(math.log1p(0.0001))
print(math.comb(10, 3), math.perm(5, 2))

# مقدارهای بزرگ: isqrt و factorial
print(math.isqrt(10**20))
print(len(str(math.factorial(100))))     # 158 رقم`
        },
        tip: 'برای مقایسهٔ اعداد اعشاری از math.isclose استفاده کنید و برای مسائل مالی و دقت اعشار Decimal را در نظر بگیرید؛ math.sqrt روی عدد منفی خطا می‌دهد و برای آن cmath را به کار ببرید.'
    },
    {
        id: 'py-json',
        num: '30',
        title: 'Python JSON',
        group: 'Advanced Python',
        summary: 'JSON قالب سبک تبادل داده است و ماژول json در پایتون تبدیل بین داده‌های پایتون و رشته/فایل JSON را فراهم می‌کند. توابع loads، dumps، load و dump برای خواندن و نوشتن JSON و گزینه‌های قالب‌بندی مثل indent و ensure_ascii کاربرد دارند.',
        points: [
            'import json برای کار با JSON کافی است؛ json.loads(text) رشتهٔ JSON را به ساختار پایتون (معمولاً دیکشنری یا لیست) تبدیل می‌کند و json.dumps(obj) برعکس آن را انجام می‌دهد.',
            'توابع فایل‌محور: json.load(file_obj) از فایل می‌خواند و json.dump(obj, file_obj) در فایل می‌نویسد؛ این توابع به شیء فایل بازشده نیاز دارند و بهتر است داخل with open(...) استفاده شوند.',
            'نگاشت نوع‌ها: JSON object به dict، array به list، string به str، number به int/float، true/false به True/False و null به None تبدیل می‌شود؛ کلیدهای دیکشنری در JSON باید رشته باشند.',
            'گزینه‌های dumps: indent برای خوانایی و تورفتگی، sort_keys=True برای مرتب‌سازی کلیدها، ensure_ascii=False برای حفظ حروف فارسی، separators برای فشرده‌سازی و allow_nan برای کنترل NaN/Infinity.',
            'برای فشرده‌سازی خروجی از separators=(",", ":") استفاده کنید؛ برای نمایش فارسی در JSON از ensure_ascii=False بهره ببرید، چون پیش‌فرض پایتون کاراکترهای غیرASCII را \\uXXXX می‌کند.',
            'خطاهای JSON: json.JSONDecodeError (زیرکلاس ValueError) هنگام ورودی نامعتبر رخ می‌دهد؛ هنگام serialize نوع‌های غیرقابل‌تبدیل مثل set، datetime یا شیء سفارشی TypeError می‌دهد.',
            'برای سریال‌سازی اشیای سفارشی یا datetime می‌توان پارامتر default تابع dumps را با یک تابع تبدیل تعیین کرد: default=lambda obj: obj.isoformat() if isinstance(obj, datetime) else list(obj).',
            'خواندن داده‌های JSON بزرگ: به‌جای load کامل می‌توان از کتابخانه‌های جریانی مثل ijson استفاده کرد؛ برای کارهای سبک معمولاً load/dump کافی است.',
            'برای نگاشت به ساختار نوع‌دار می‌توان از dataclass یا Pydantic استفاده کرد؛ json.loads خروجی دیکشنری/لیست خام می‌دهد و اعتبارسنجی نوع‌ها با شماست.',
            'هنگام نوشتن JSON برای API یا فایل، همیشه داده‌های حساس را حذف کنید و در پاسخ‌های HTTP از MIME type مناسب application/json استفاده کنید.'
        ],
        table: {
            headers: ['JSON', 'Python', 'نکته'],
            rows: [
                ['object { }', 'dict', 'کلیدها رشته هستند'],
                ['array [ ]', 'list', 'ترتیب حفظ می‌شود'],
                ['string "..."', 'str', 'پشتیبانی یونیکد'],
                ['number 10', 'int', 'عدد صحیح'],
                ['number 3.14', 'float', 'عدد اعشاری'],
                ['true / false', 'True / False', 'بولی'],
                ['null', 'None', 'مقدار خالی'],
                ['tuple', 'list', 'در JSON آرایه می‌شود'],
                ['set', 'خطا', 'با default=list تبدیل کنید']
            ]
        },
        code: {
            caption: 'تبدیل بین رشتهٔ JSON و دادهٔ پایتون',
            lang: 'python',
            source: `import json

json_text = '{"name": "Ali", "age": 25, "skills": ["Python", "SQL"], "active": true}'
data = json.loads(json_text)
print(data)
print(data["name"], data["skills"][0])
print(type(data), type(data["age"]))

person = {
    "name": "Sara",
    "city": "تهران",
    "languages": ["فارسی", "انگلیسی"],
    "active": True,
    "score": None
}

compact = json.dumps(person)
pretty = json.dumps(person, indent=2, ensure_ascii=False, sort_keys=True)
print(compact)
print(pretty)

print(json.dumps({"name": "سارا"}, ensure_ascii=False))
print(json.dumps([1, 2, 3], separators=(",", ":")))`
        },
        extra: {
            caption: 'خواندن و نوشتن فایل JSON، خطا و سریال‌سازی سفارشی',
            lang: 'python',
            source: `import json
import io
from datetime import datetime, date

# شبیه‌سازی فایل با StringIO برای اجرای مستقل
buffer = io.StringIO()
data = {"users": [{"name": "Ali"}, {"name": "Sara"}]}
json.dump(data, buffer, ensure_ascii=False, indent=2)
buffer.seek(0)
loaded = json.load(buffer)
print(loaded)

# نمونهٔ واقعی فایل (در کد خود به‌جای StringIO از open استفاده کنید):
# with open("data.json", "w", encoding="utf-8") as file:
#     json.dump(data, file, ensure_ascii=False, indent=2)
# with open("data.json", "r", encoding="utf-8") as file:
#     data = json.load(file)

try:
    json.loads('{"name": "Ali",}')
except json.JSONDecodeError as error:
    print("JSON نامعتبر:", error.msg)

def converter(obj):
    if isinstance(obj, datetime):
        return obj.isoformat()
    if isinstance(obj, set):
        return sorted(obj)
    raise TypeError(f"نوع {type(obj).__name__} قابل تبدیل نیست")

record = {"created": datetime(2026, 12, 27, 10, 30), "tags": {"python", "json"}}
print(json.dumps(record, ensure_ascii=False, default=converter))

try:
    json.dumps({"bad": {1, 2}})
except TypeError as error:
    print("خطای تبدیل:", error)

print(json.loads("null"), json.loads("true"), json.loads("3.14"))`
        },
        tip: 'برای داده‌های فارسی همیشه ensure_ascii=False را در نظر بگیرید و هنگام خواندن فایل از encoding="utf-8" استفاده کنید؛ ورودی JSON نامعتبر را با JSONDecodeError مدیریت کنید.'
    },
    {
        id: 'py-regex',
        num: '31',
        title: 'Python RegEx',
        group: 'Advanced Python',
        summary: 'عبارات منظم (RegEx) زبان الگوهای متنی هستند و ماژول re در پایتون امکان جستجو، تطبیق، استخراج، جایگزینی و تقسیم رشته‌ها را می‌دهد. آشنایی با متاکاراکترها، گروه‌ها، پرچم‌ها و پرکاربردترین توابع re پایهٔ پردازش متن است.',
        points: [
            'توابع اصلی re: search(pattern, text) اولین تطابق در هر جای رشته را برمی‌گرداند، match فقط ابتدای رشته را بررسی می‌کند، fullmatch کل رشته را تطبیق می‌دهد و findall همهٔ تطابق‌ها را لیست می‌کند.',
            'finditer(pattern, text) برای هر تطابق شیء Match می‌دهد که می‌توان با .group()، .start()، .end() و .span() از آن استفاده کرد؛ sub(pattern, repl, text) جایگزینی و split(pattern, text) تقسیم‌بندی انجام می‌دهد.',
            're.compile(pattern, flags) الگو را پیش‌کامپایل می‌کند و برای استفادهٔ مکرر کارایی و خوانایی بهتری می‌دهد؛ متدهای match، search، findall و sub روی شیء الگو نیز موجودند.',
            'متاکاراکترها: . هر کاراکتر به‌جز خط جدید، ^ شروع رشته (در MULTILINE شروع خط)، $ پایان رشته/خط، [] کلاس کاراکتر، | انتخاب (یا)، \\\\ فرار دادن کاراکترهای ویژه.',
            'محدودکننده‌ها: * صفر یا بیشتر، + یک یا بیشتر، ? صفر یا یک، {m} دقیقاً m بار، {m,n} بین m تا n بار؛ با افزودن ? بعد از محدودکننده (مثل *?) تطبیق تنبل (غیرحریص) می‌شود.',
            'میان‌برهای کلاس‌کاراکتر: \\\\d رقم، \\\\D غیررقم، \\\\w کاراکتر کلمه (حرف، عدد، زیرخط)، \\\\W غیرکلمه، \\\\s فاصله/تب/خط جدید، \\\\S غیرفاصله؛ \\\\b مرز کلمه و \\\\B غیرمرز است.',
            'گروه‌ها با (...) ساخته می‌شوند و با group(1) یا groups() قابل استخراج‌اند؛ گروه نام‌دار با (?P<name>...) و دسترسی با group("name"). lookahead با (?=...) و lookbehind با (?<=...) بررسی شرطی بدون مصرف متن است.',
            'پرچم‌ها (flags): re.IGNORECASE یا re.I برای بی‌توجهی به بزرگی حروف، re.MULTILINE یا re.M برای چندخطی شدن ^ و $، re.DOTALL یا re.S برای اینکه . خط جدید را هم بگیرد و re.VERBOSE یا re.X برای الگوهای چندخطی خوانا.',
            'همیشه الگوی RegEx را به‌صورت رشتهٔ خام r"..." بنویسید تا بک‌اسلش‌ها پیش از رسیدن به re تفسیر نشوند؛ مثلاً r"\\\\d+" به‌جای "\\\\d+" که نیازمند دوبل‌کردن است.',
            'RegEx برای متن‌های ساده ممکن است ساده‌تر از روش‌های رشته‌ای باشد (مثل in و startswith)، اما برای اعتبارسنجی ایمیل/URL کامل بهتر است از کتابخانه‌های اختصاصی یا اعتبارسنجی سمت سرور استفاده شود؛ از الگوهای با پس‌گرد شدید (Catastrophic Backtracking) پرهیز کنید.'
        ],
        table: {
            headers: ['الگو/تابع', 'معنی', 'نمونه'],
            rows: [
                ['re.search', 'اولین تطابق در هر جای رشته', 'search(r"\\d+", "abc123")'],
                ['re.match', 'تطابق از ابتدای رشته', 'match(r"\\w+", "hello")'],
                ['re.findall', 'لیست همهٔ تطابق‌ها', 'findall(r"\\d+", "a1b22")'],
                ['re.finditer', 'تکرارکنندهٔ Match', 'finditer(r"\\w+", text)'],
                ['re.sub', 'جایگزینی', 'sub(r"\\s+", " ", text)'],
                ['re.split', 'تقسیم با الگو', 'split(r"[,;]\\s*", text)'],
                ['.', 'هر کاراکتر', 'r"a.c"'],
                ['^ / $', 'شروع / پایان', 'r"^\\d+$"'],
                ['* + ? {m,n}', 'تکرار', 'r"ab+"'],
                ['[abc] [^abc]', 'کلاس کاراکتر', 'r"[A-Z]"'],
                ['\\\\d \\\\w \\\\s', 'رقم/کلمه/فاصله', 'r"\\d{5}"'],
                ['( )', 'گروه', 'r"(\\d{4})-(\\d{2})"'],
                ['(?P<name>...)', 'گروه نام‌دار', 'r"(?P<year>\\d{4})"'],
                ['re.I / re.M / re.S', 'پرچم‌ها', 're.search(..., re.I)']
            ]
        },
        code: {
            caption: 'جستجو، استخراج و جایگزینی با ماژول re',
            lang: 'python',
            source: `import re

text = "تماس: 09121234567 یا 09351112233"
matches = re.findall(r"\\d{11}", text)
print(matches)  # ['09121234567', '09351112233']

first = re.search(r"(\\d{4})-(\\d{2})-(\\d{2})", "تاریخ ثبت: 2026-12-27")
if first:
    print(first.group())        # 2026-12-27
    print(first.groups())       # ('2026', '12', '27')
    print(first.span())

email = "sara@example.com"
pattern = re.compile(r"^[\\w.+-]+@[\\w-]+\\.[\\w.]+$")
print(bool(pattern.match(email)))  # True

cleaned = re.sub(r"\\s+", " ", "چند    فاصله    اضافه")
print(cleaned)

parts = re.split(r"[,;]\\s*", "Ali, Sara; Reza ,  Nima")
print(parts)

for match in re.finditer(r"\\w+", "Python is fun"):
    print(match.group(), match.start())`
        },
        extra: {
            caption: 'گروه نام‌دار، پرچم‌ها و الگوی چندخطی',
            lang: 'python',
            source: `import re

log = """2026-01-15 ERROR failed to connect
2026-02-20 INFO started successfully
2026-03-05 ERROR timeout"""

pattern = re.compile(r"^(?P<date>\\d{4}-\\d{2}-\\d{2})\\s+(?P<level>\\w+)\\s+(?P<message>.+)$", re.MULTILINE)
for match in pattern.finditer(log):
    print(match.group("date"), match.group("level"), "->", match.group("message"))

print(re.findall(r"ab", "AB ab Ab", re.IGNORECASE))
print(re.findall(r"^\\w+", "first\\nsecond\\nthird", re.MULTILINE))
print(re.findall(r"a.c", "abc\\na\\nc", re.DOTALL))

# تطبیق تا اولین جداکننده (تنبل)
print(re.search(r"<.*?>", "<b>bold</b>").group())  # <b>
# تطبیق حریص تا آخرین جداکننده
print(re.search(r"<.*>", "<b>bold</b>").group())   # <b>bold</b>

# اعتبارسنجی کد پستی
postal = "1234567890"
print(bool(re.fullmatch(r"\\d{10}", postal)))

# پاک‌سازی و جایگزینی با گروه
dates = "2026-12-27"
print(re.sub(r"(\\d{4})-(\\d{2})-(\\d{2})", r"\\3/\\2/\\1", dates))  # 27/12/2026`
        },
        tip: 'الگوهای RegEx را با رشتهٔ خام بنویسید و برای اعتبارسنجی‌های پیچیده مثل ایمیل و شماره تلفن قواعد واقعی کسب‌وکار را بسنجید؛ الگوهای حریص می‌توانند بخش بیش از حد متن را بگیرند.'
    },
    {
        id: 'py-pip',
        num: '32',
        title: 'Python PIP',
        group: 'Advanced Python',
        summary: 'PIP مدیر بستهٔ استاندارد پایتون است که بسته‌ها را از مخزن PyPI نصب، به‌روزرسانی و حذف می‌کند. آشنایی با دستورهای pip، فایل requirements.txt، محیط مجازی و مدیریت نسخه‌ها برای پروژه‌های واقعی ضروری است.',
        points: [
            'PIP همراه بیشتر نصب‌های پایتون نصب می‌شود؛ با pip --version یا python -m pip --version نسخه و مسیر آن را بررسی کنید. استفاده از python -m pip مطمئن‌تر است تا pip متعلق به همان مفسر اجرا شود.',
            'نصب بسته: pip install package_name یا python -m pip install requests. می‌توان نسخهٔ دقیق یا محدوده تعیین کرد: requests==2.32.3 یا "requests>=2.30,<3".',
            'به‌روزرسانی و حذف: pip install --upgrade package، pip uninstall package. برای ارتقای خود pip و pip/setuptools/wheel از pip install --upgrade pip استفاده کنید.',
            'مشاهدهٔ بسته‌ها: pip list بسته‌های نصب‌شده را نشان می‌دهد، pip show package اطلاعات نسخه، مجوز و وابستگی‌ها را می‌دهد و pip freeze فهرست دقیق نسخه‌ها را برای requirements.txt تولید می‌کند.',
            'requirements.txt: فایل متنی حاوی بسته‌ها و نسخه‌ها؛ با pip install -r requirements.txt نصب و با pip freeze > requirements.txt ثبت می‌شود. برای محیط توسعه می‌توان requirements-dev.txt جداگانه داشت.',
            'محیط مجازی (venv): با python -m venv .venv محیط جداگانه بسازید، آن را فعال کنید و سپس pip install را در همان محیط اجرا کنید تا وابستگی‌های پروژه با پایتون سیستم تداخل نکند.',
            'منابع بسته: PyPI پیش‌فرض است؛ برای آینه یا مخزن داخلی می‌توان از --index-url یا --extra-index-url استفاده کرد. نصب از GitHub با git+https و از فایل محلی با مسیر فایل یا --editable برای پروژه‌های در حال توسعه ممکن است.',
            'PIP ابزارهای خط فرمان را به‌صورت سراسری نصب می‌کند؛ برای ابزارهای CLI مانند Ruff یا Poetry بهتر است از pipx استفاده شود تا هر ابزار محیط مجزای خود را داشته باشد.',
            'خطاهای رایج: دسترسی رد شده در ویندوز (اجرای ترمینال با دسترسی مناسب یا --user)، پیدا نشدن بسته (نام اشتباه یا نیاز به آینه)، تداخل نسخه‌ها (وابستگی‌های متضاد) و خطای شبکه. هیچ‌گاه pip را با sudo روی پایتون سیستم اجرا نکنید.',
            'امنیت زنجیرهٔ تأمین: نام بسته‌ها را دقیق بررسی کنید، از نسخه‌های شناخته‌شده و به‌روز استفاده کنید، فایل requirements را در گیت نگه دارید و در پروژه‌های حساس دستورهای مشکوک نصب را اجرا نکنید؛ نصب بسته کد دلخواه را روی سیستم اجرا می‌کند.'
        ],
        table: {
            headers: ['کار', 'دستور', 'توضیح'],
            rows: [
                ['بررسی نسخه', 'python -m pip --version', 'نسخه و مفسر مرتبط'],
                ['نصب بسته', 'python -m pip install requests', 'دریافت از PyPI'],
                ['نصب نسخهٔ خاص', 'python -m pip install requests==2.32.3', 'قفل نسخه'],
                ['ارتقا', 'python -m pip install --upgrade requests', 'آخرین نسخه'],
                ['حذف', 'python -m pip uninstall requests', 'حذف بسته'],
                ['فهرست بسته‌ها', 'python -m pip list', 'بسته‌های محیط فعلی'],
                ['جزئیات بسته', 'python -m pip show requests', 'نسخه و وابستگی‌ها'],
                ['تولید requirements', 'python -m pip freeze > requirements.txt', 'ذخیرهٔ نسخه‌ها'],
                ['نصب از requirements', 'python -m pip install -r requirements.txt', 'بازسازی محیط'],
                ['ساخت venv', 'python -m venv .venv', 'محیط مجازی پروژه']
            ]
        },
        code: {
            caption: 'نصب، بررسی و مدیریت بسته‌ها با pip',
            lang: 'bash',
            source: `# بررسی نصب pip و نسخهٔ آن
python -m pip --version

# نصب بسته‌ها با نسخهٔ مشخص
python -m pip install requests==2.32.3
python -m pip install "pandas>=2.2,<3"

# دیدن بسته‌های نصب‌شده
python -m pip list

# اطلاعات یک بسته
python -m pip show requests

# ارتقای بسته
python -m pip install --upgrade requests

# حذف بسته
python -m pip uninstall requests`
        },
        extra: {
            caption: 'محیط مجازی، requirements.txt و نصب از فایل',
            lang: 'bash',
            source: `# ساخت و فعال‌سازی محیط مجازی
python -m venv .venv
# Windows PowerShell:
.venv\\Scripts\\Activate.ps1
# macOS / Linux:
source .venv/bin/activate

# نصب کتابخانه‌ها و ثبت نسخه‌ها
python -m pip install numpy pandas matplotlib
python -m pip freeze > requirements.txt

# بازسازی محیط در سیستم دیگر
python -m pip install -r requirements.txt

# نصب نسخهٔ در حال توسعه از مخزن گیت
python -m pip install "git+https://github.com/example/tool.git@main"

# نصب از فایل wheel محلی
python -m pip install ./dist/mytool-1.0.0-py3-none-any.whl

# خروج از محیط مجازی
deactivate`
        },
        tip: 'همیشه داخل محیط مجازی پروژه نصب کنید، نسخه‌ها را در requirements.txt ثبت کنید و نام بسته را پیش از نصب بررسی کنید؛ نصب بستهٔ ناشناس می‌تواند امنیت سیستم را به خطر بیندازد.'
    },
    {
        id: 'py-virtualenv',
        num: '33',
        title: 'Python VirtualEnv',
        group: 'Advanced Python',
        summary: 'محیط مجازی (Virtual Environment) یک محیط پایتون جداگانه با مفسر و بسته‌های مستقل می‌سازد تا نصب کتابخانه‌های هر پروژه روی محیط سیستم یا پروژه‌های دیگر اثر نگذارد. ابزار استاندارد venv در خود پایتون ۳ تعبیه شده است.',
        points: [
            'ساخت محیط: python -m venv .venv در ریشهٔ پروژه پوشه‌ای شامل مفسر و pip جداگانه می‌سازد؛ نام .venv یک قرارداد رایج است.',
            'فعال‌سازی: در ویندوز .venv\\Scripts\\activate، در لینوکس و macOS source .venv/bin/activate؛ پس از فعال‌سازی pip و python به محیط مجازی اشاره می‌کنند.',
            'نصب و ثبت بسته‌ها: pip install requests بسته را در محیط نصب می‌کند؛ pip freeze > requirements.txt نسخه‌ها را ثبت و pip install -r requirements.txt آن‌ها را بازسازی می‌کند.',
            'غیرفعال‌سازی و حذف: deactivate از محیط خارج می‌شود و حذف پوشهٔ .venv محیط را پاک می‌کند. هرگز پوشهٔ محیط مجازی را در Git کامیت نکنید و آن را در .gitignore قرار دهید.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['ساخت', 'python -m venv .venv', 'پوشهٔ محیط مجازی'],
                ['فعال‌سازی ویندوز', '.venv\\Scripts\\activate', 'PowerShell/CMD'],
                ['فعال‌سازی لینوکس/macOS', 'source .venv/bin/activate', 'bash/zsh'],
                ['خروج', 'deactivate', 'بازگشت به محیط سیستم'],
                ['ثبت وابستگی‌ها', 'pip freeze > requirements.txt', 'نصب با -r requirements.txt']
            ]
        },
        code: {
            caption: 'بررسی محیط مجازی در پایتون (اجرا در ترمینال)',
            lang: 'python',
            source: `# این دستورها در ترمینال اجرا می‌شوند (نه داخل فایل .py)
# python -m venv .venv
# .venv\\Scripts\\activate        (Windows)
# source .venv/bin/activate     (Linux/macOS)
# python -m pip install --upgrade pip
# python -m pip install requests
# python -m pip freeze > requirements.txt
# deactivate

# برای بررسی اینکه کد داخل محیط مجازی اجرا می‌شود:
import sys
print("مفسر:", sys.executable)
print("مسیر بسته‌ها:", [p for p in sys.path if "site-packages" in p])`
        },
        extra: {
            caption: 'ساخت محیط با ماژول venv از داخل پایتون',
            lang: 'python',
            source: `import sys
from pathlib import Path

# ساخت محیط مجازی معمولاً در ترمینال انجام می‌شود؛
# این کد مسیر مفسر و وضعیت محیط فعال را بررسی می‌کند.
print("مفسر فعلی:", sys.executable)
in_venv = sys.prefix != sys.base_prefix
print("محیط مجازی فعال است؟", in_venv)
print("ریشهٔ محیط:", Path(sys.prefix).name)

# نکته: برای حذف محیط کافی است پوشهٔ .venv حذف شود.`
        },
        tip: 'برای هر پروژه یک محیط مجازی جدا بسازید، فایل requirements.txt را کامیت کنید و پوشهٔ .venv را در .gitignore قرار دهید.'
    }
);
