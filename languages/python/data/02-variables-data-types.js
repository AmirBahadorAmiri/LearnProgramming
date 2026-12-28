COURSE_LESSONS.push(
    {
        id: 'py-variables',
        num: '7',
        title: 'Python Variables',
        group: 'Variables and Data Types',
        summary: 'متغیر در پایتون نامی است که به یک مقدار در حافظه ارجاع می‌دهد و با عملگر = ساخته می‌شود. نوع متغیر پویا است، می‌توان چند مقدار را هم‌زمان به چند متغیر داد و دامنهٔ متغیرها محلی یا سراسری است.',
        points: [
            'متغیر با نوشتن نام و = و مقدار ساخته می‌شود: name = "Ali"؛ برخلاف بعضی زبان‌ها نیاز به اعلان نوع نیست و نوع بر اساس مقدار تعیین می‌شود.',
            'قواعد نام‌گذاری: نام با حرف یا زیرخط (_) شروع شود، از حروف، عدد و زیرخط تشکیل شود، به بزرگی و کوچکی حروف حساس باشد و کلمهٔ کلیدی پایتون نباشد.',
            'سبک توصیه‌شدهٔ PEP 8 برای متغیرها و توابع snake_case است: total_price، user_name. نام‌های معنادار بگذارید و از نام‌هایی مثل x یا a برای مقادیر مهم استفاده نکنید.',
            'چند مقدار را می‌توان در یک خط به چند متغیر داد: x, y, z = "چای", "قهوه", "شیر". تعداد متغیرها و مقادیر باید برابر باشد، وگرنه ValueError رخ می‌دهد.',
            'می‌توان به چند متغیر مقدار یکسان داد: a = b = c = 0؛ مقدار از راست به چپ ارزیابی و به همه ارجاع داده می‌شود.',
            'جابه‌جایی دو متغیر بدون متغیر موقت: a, b = b, a. همچنین می‌توان با * بخشی از مقادیر را در یک لیست جمع کرد: first, *rest = [1, 2, 3].',
            'برای چاپ متغیر می‌توان از print(x)، print("x") برای چاپ عبارت متنی، یا f-string برای ترکیب متن و مقدار استفاده کرد: print(f"x = {x}").',
            'متغیرهای تعریف‌شده داخل تابع محلی (Local) هستند و بیرون از آن دیده نمی‌شوند؛ متغیر تعریف‌شده در سطح ماژول سراسری (Global) است.',
            'برای تغییر متغیر سراسری از داخل تابع باید با کلیدواژهٔ global آن را اعلام کرد؛ بدون آن، انتساب یک متغیر محلی جدید می‌سازد. استفاده از متغیر سراسری در توابع معمولاً توصیه نمی‌شود.'
        ],
        table: {
            headers: ['نام‌گذاری', 'وضعیت', 'توضیح'],
            rows: [
                ['user_name', 'معتبر', 'سبک snake_case'],
                ['total2', 'معتبر', 'شامل عدد'],
                ['_count', 'معتبر', 'شروع با زیرخط'],
                ['2total', 'نامعتبر', 'شروع با عدد'],
                ['user-name', 'نامعتبر', 'خط تیره مجاز نیست'],
                ['first name', 'نامعتبر', 'فاصله مجاز نیست'],
                ['class', 'نامعتبر', 'کلمهٔ کلیدی پایتون'],
                ['Name / name', 'دو متغیر', 'حساس به حروف']
            ]
        },
        code: {
            caption: 'تعریف، انتساب چندگانه و چاپ متغیرها',
            lang: 'python',
            source: `name = "Ali"
age = 24
city = "Tehran"

# چند متغیر در یک خط
x, y, z = "چای", "قهوه", "شیر"
print(x, y, z)

# مقدار یکسان برای چند متغیر
a = b = c = 0
print(a, b, c)

# جابه‌جایی مقادیر
a, b = 5, 10
a, b = b, a
print(f"a = {a}, b = {b}")

# چاپ متغیر همراه با متن
print(f"{name} {age} ساله و ساکن {city} است.")`
        },
        extra: {
            caption: 'متغیر محلی، متغیر سراسری و ساختار Unpacking',
            lang: 'python',
            source: `count = 0  # متغیر سراسری

def show_count():
    # بدون global، این متغیر محلی است
    count = 99
    print("داخل تابع:", count)

show_count()
print("بیرون تابع:", count)

def increment():
    global count
    count += 1

increment()
print("پس از افزایش سراسری:", count)

first, *rest = [10, 20, 30, 40]
print(first, rest)  # 10 [20, 30, 40]`
        },
        tip: 'تا حد امکان متغیرها را داخل توابع تعریف کنید و مقدار خروجی را با return برگردانید؛ استفاده از global حالت‌های پنهان و اشکال‌زدایی را دشوار می‌کند.'
    },
    {
        id: 'py-data-types',
        num: '8',
        title: 'Python Data Types',
        group: 'Variables and Data Types',
        summary: 'نوع داده مشخص می‌کند یک مقدار چه ماهیتی دارد و چه عملیاتی روی آن مجاز است. پایتون مجموعه‌ای از نوع‌های آماده برای متن، عدد، بولی، دنباله‌ها، مجموعه‌ها و داده‌های دودویی دارد که بعضی تغییرپذیر و بعضی تغییرناپذیرند.',
        points: [
            'نوع‌های متنی: str برای رشته‌های یونیکد؛ رشته‌ها تغییرناپذیر (Immutable) هستند و هر عملیات روی آن‌ها رشتهٔ جدیدی می‌سازد.',
            'نوع‌های عددی: int برای عدد صحیح، float برای عدد اعشاری و complex برای عدد مختلط. bool نیز زیرنوع int است و True/False معادل ۱/۰ محسوب می‌شوند.',
            'نوع‌های دنباله‌ای (Sequence): list فهرست تغییرپذیر، tuple چندتایی تغییرناپذیر، range محدودهٔ اعداد و bytes دنبالهٔ بایتی تغییرناپذیر.',
            'نوع‌های مجموعه‌ای (Set): set مجموعهٔ تغییرپذیر با اعضای یکتا و frozenset نسخهٔ تغییرناپذیر آن؛ این نوع‌ها ترتیب مشخصی ندارند.',
            'نوع نگاشت (Mapping): dict که جفت‌های کلید-مقدار را نگه می‌دارد و از نسخهٔ ۳.۷ ترتیب درج را حفظ می‌کند.',
            'نوع‌های دیگر: NoneType با مقدار None برای «هیچ مقدار»، bytearray برای بایت‌های تغییرپذیر، memoryview برای دسترسی به حافظهٔ بافر.',
            'تابع type(value) نوع دقیق مقدار را برمی‌گرداند و isinstance(value, Type) بررسی می‌کند مقدار نمونه‌ای از آن نوع است یا زیرنوع آن؛ برای اعتبارسنجی معمولاً isinstance بهتر است.',
            'مقادیر تغییرناپذیر (immutable) شامل int، float، complex، bool، str، tuple، frozenset، bytes و None هستند؛ تغییرناپذیر یعنی نمی‌توان محتوای همان شیء را عوض کرد.',
            'پایتون به‌صورت پویا نوع‌گذاری می‌شود؛ می‌توان نوع متغیر را با مقدار جدید عوض کرد. برای کد پایدارتر می‌توان از Type Hint مثل name: str = "Ali" استفاده کرد.'
        ],
        table: {
            headers: ['نوع', 'نمونه', 'تغییرپذیر؟', 'کاربرد'],
            rows: [
                ['str', '"سلام"', 'خیر', 'متن و کاراکتر'],
                ['int', '42', 'خیر', 'عدد صحیح'],
                ['float', '3.14', 'خیر', 'عدد اعشاری'],
                ['complex', '2 + 3j', 'خیر', 'محاسبات مختلط'],
                ['bool', 'True', 'خیر', 'شرط درست/غلط'],
                ['list', '[1, 2, 3]', 'بله', 'فهرست مرتب'],
                ['tuple', '(1, 2, 3)', 'خیر', 'رکورد ثابت'],
                ['range', 'range(5)', 'خیر', 'محدودهٔ اعداد'],
                ['set', '{1, 2, 3}', 'بله', 'اعضای یکتا'],
                ['frozenset', 'frozenset({1, 2})', 'خیر', 'مجموعهٔ ثابت'],
                ['dict', '{"name": "Ali"}', 'بله', 'کلید-مقدار'],
                ['NoneType', 'None', 'خیر', 'نبود مقدار'],
                ['bytes', 'b"abc"', 'خیر', 'دادهٔ دودویی'],
                ['bytearray', 'bytearray(b"abc")', 'بله', 'بافر باینری تغییرپذیر']
            ]
        },
        code: {
            caption: 'بررسی نوع مقادیر با type و isinstance',
            lang: 'python',
            source: `values = [42, 3.14, "Python", True, [1, 2], (1, 2), {1, 2}, {"a": 1}, None]

for value in values:
    print(f"{value!r:<20} -> {type(value).__name__}")

print(isinstance(42, int))          # True
print(isinstance(True, int))        # True چون bool زیرنوع int است
print(isinstance("42", str))        # True
print(type(3.0) is float)           # True`
        },
        extra: {
            caption: 'تغییرناپذیری رشته و تغییرپذیری لیست',
            lang: 'python',
            source: `text = "Python"
# text[0] = "J"  # TypeError: str object does not support item assignment
new_text = "J" + text[1:]
print(new_text)  # Jython

items = [10, 20, 30]
items[0] = 99
print(items)     # [99, 20, 30]

# تبدیل نوع
print(int("15") + 5)
print(list("abc"))
print(set([1, 1, 2, 3]))`
        },
        tip: 'برای بررسی نوع ورودی از isinstance استفاده کنید؛ برای نام‌گذاری نوع‌ها در Type Hint از str، int، float، list[str] و dict[str, int] (Python 3.9+) استفاده کنید.'
    },
    {
        id: 'py-numbers',
        num: '9',
        title: 'Python Numbers',
        group: 'Variables and Data Types',
        summary: 'پایتون سه نوع عددی اصلی دارد: int برای اعداد صحیح با دقت نامحدود، float برای اعداد اعشاری با دقت دودویی و complex برای اعداد مختلط. انتخاب درست نوع عددی برای محاسبات مالی و علمی اهمیت زیادی دارد.',
        points: [
            'اعداد صحیح int در پایتون محدود به ۳۲ یا ۶۴ بیت نیستند و تا زمانی که حافظه اجازه دهد می‌توانند بزرگ شوند؛ مثلاً 2 ** 100 قابل محاسبه است.',
            'اعداد اعشاری float با استاندارد IEEE 754 ذخیره می‌شوند و ممکن است بعضی مقادیر اعشاری را دقیق نمایش ندهند؛ مثلاً 0.1 + 0.2 برابر 0.30000000000000004 است.',
            'اعداد مختلط complex با j یا J نوشته می‌شوند: 2 + 3j. اجزای آن با .real و .imag قابل دسترسی است و conjugate() مزدوج مختلط را برمی‌گرداند.',
            'عملگرهای عددی: + جمع، - تفریق، * ضرب، / تقسیم اعشاری، // تقسیم صحیح (کف)، % باقیمانده و ** توان.',
            'تبدیل نوع: int(x) اعشار را به سمت صفر می‌برد (ترانکیت)، float(x) عدد را اعشاری می‌کند و complex(x) عدد مختلط می‌سازد؛ int("42") رشتهٔ معتبر را تبدیل می‌کند.',
            'برای مبالغ مالی و محاسبات دقیق از decimal.Decimal یا کسر کسری fractions.Fraction استفاده کنید، نه float؛ Decimal دقت اعشار را کنترل می‌کند.',
            'اعداد علمی با e یا E نوشته می‌شوند: 1.5e3 برابر 1500.0 است. float می‌تواند مقادیر special مثل inf، -inf و nan داشته باشد.',
            'متد is_integer() روی float بررسی می‌کند مقدار اعشار عددی صحیح باشد؛ round(x, n) عدد را گرد می‌کند، اما برای گرد کردن مالی دقت Decimal را در نظر بگیرید.',
            'کتابخانهٔ math توابع پیشرفته‌تر ریاضی و کتابخانهٔ cmath توابع مختلط را فراهم می‌کند؛ برای عملیات روی آرایه‌ها نیز NumPy گزینهٔ رایج است.'
        ],
        table: {
            headers: ['نوع', 'نمونه', 'ویژگی', 'کاربرد'],
            rows: [
                ['int', '10, -7, 10_000, 0xff', 'دقت نامحدود', 'شمارش و شناسه'],
                ['float', '3.14, 1.5e3, .5', 'اعشار دودویی', 'محاسبات علمی'],
                ['complex', '2 + 3j', 'real و imag', 'مهندسی و سیگنال'],
                ['Decimal', 'Decimal("0.1")', 'اعشار دقیق', 'مالی و حسابداری'],
                ['Fraction', 'Fraction(1, 3)', 'کسر دقیق', 'محاسبات گویا']
            ]
        },
        code: {
            caption: 'انواع عددی و عملگرهای حساب',
            lang: 'python',
            source: `a = 17
b = 5

print("جمع:", a + b)        # 22
print("تقسیم اعشاری:", a / b)  # 3.4
print("تقسیم صحیح:", a // b)   # 3
print("باقیمانده:", a % b)     # 2
print("توان:", a ** 2)         # 289

z = 2 + 3j
print(z.real, z.imag, z.conjugate())

big = 2 ** 100
print(big)
print(1.5e3)`
        },
        extra: {
            caption: 'دقت اعشار، Decimal و توابع math',
            lang: 'python',
            source: `from decimal import Decimal
import math

print(0.1 + 0.2)                 # 0.30000000000000004
print(Decimal("0.1") + Decimal("0.2"))  # 0.3

price = Decimal("199.99")
tax = price * Decimal("0.09")
print(tax.quantize(Decimal("0.01")))    # 18.00

print(round(3.14159, 2))         # 3.14
print(math.floor(3.9), math.ceil(3.1))  # 3 4
print(math.sqrt(144), math.inf, math.nan)
print((3.0).is_integer(), (3.5).is_integer())`
        },
        tip: 'برای پول هرگز از float استفاده نکنید؛ Decimal را از رشته بسازید (Decimal("0.1")) و در محاسبات مالی از quantize برای تعیین ارقام اعشار استفاده کنید.'
    },
    {
        id: 'py-casting',
        num: '10',
        title: 'Python Casting',
        group: 'Variables and Data Types',
        summary: 'کستینگ یا تبدیل نوع یعنی تغییر نوع یک مقدار به نوع دیگر. پایتون گاهی تبدیل را خودکار انجام می‌دهد (implicit) و گاهی باید با توابعی مثل int، float، str، bool یا سازنده‌های مجموعه‌ها تبدیل را صریح (explicit) انجام دهید.',
        points: [
            'تبدیل خودکار (Implicit) در عملیات ترکیبی رخ می‌دهد؛ مثلاً جمع int و float نتیجهٔ float می‌دهد یا int در عملگرهای بولین به bool تبدیل می‌شود.',
            'تبدیل صریح (Explicit) با توابع سازنده انجام می‌شود: int()، float()، str()، bool()، list()، tuple()، set()، dict() و complex().',
            'int(number) بخش اعشاری float را حذف می‌کند (به سمت صفر گرد می‌کند): int(9.9) برابر 9 و int(-9.9) برابر -9 است.',
            'int("42") رشتهٔ عددی معتبر را تبدیل می‌کند، اما int("3.14") خطای ValueError می‌دهد؛ ابتدا باید float("3.14") و سپس int(...) را به کار برد.',
            'float("3.14") و str(3.14) تبدیل‌های رایج هستند؛ str(42) رشتهٔ "42" می‌سازد و با آن می‌توان عدد را با متن الحاق کرد.',
            'bool(value) بر اساس قواعد Truthiness کار می‌کند: مقادیر صفر، رشتهٔ خالی، لیست خالی، None، دیکشنری خالی و set خالی False و بقیه True هستند.',
            'تبدیل به مجموعه: list("abc") می‌شود ["a", "b", "c"]؛ tuple([1, 2]) می‌شود (1, 2)؛ set([1, 1, 2]) می‌شود {1, 2}؛ dict از جفت‌های کلید-مقدار ساخته می‌شود.',
            'تبدیل ناموفق معمولاً ValueError یا TypeError می‌دهد؛ هنگام تبدیل ورودی کاربر از input() که همیشه رشته است، از try/except استفاده کنید.',
            'برای تبدیل کاراکتر به کد یونیکد ord() و برای تبدیل کد به کاراکتر chr() استفاده می‌شود؛ مثلاً ord("A") برابر 65 است.'
        ],
        table: {
            headers: ['تابع', 'نمونه', 'نتیجه', 'نکته'],
            rows: [
                ['int()', 'int("42")', '42', 'رشته باید عدد صحیح معتبر باشد'],
                ['int() از float', 'int(9.9)', '9', 'حذف بخش اعشاری'],
                ['float()', 'float("3.5")', '3.5', 'از رشته یا عدد صحیح'],
                ['str()', 'str(2026)', '"2026"', 'تبدیل به رشته'],
                ['bool()', 'bool("")', 'False', 'رشتهٔ خالی غلط است'],
                ['bool()', 'bool("0")', 'True', 'رشتهٔ غیرخالی درست است'],
                ['list()', 'list("abc")', '[\'a\', \'b\', \'c\']', 'رشته قابل تکرار است'],
                ['tuple()', 'tuple([1, 2])', '(1, 2)', 'ساخت تاپل'],
                ['set()', 'set([1, 1, 2])', '{1, 2}', 'حذف تکراری‌ها'],
                ['dict()', 'dict([("a", 1)])', '{\'a\': 1}', 'جفت کلید-مقدار'],
                ['ord() / chr()', 'ord("A") / chr(65)', '65 / "A"', 'کد یونیکد']
            ]
        },
        code: {
            caption: 'کستینگ صریح بین نوع‌های پایه',
            lang: 'python',
            source: `number_text = "25"
age = int(number_text)
print(age + 5)           # 30

price = float("19.5")
print(price * 2)         # 39.0

label = "سن: " + str(age)
print(label)

print(int(9.7), int(-9.7))   # 9 -9
print(bool("سلام"), bool(""), bool(0), bool([1]))  # True False False True

print(list("abc"))
print(tuple([1, 2, 3]))
print(set([1, 2, 2, 3]))
print(dict([("name", "Ali"), ("age", 25)]))`
        },
        extra: {
            caption: 'تبدیل ورودی کاربر و ساخت دیکشنری با zip',
            lang: 'python',
            source: `raw = "42"
try:
    value = int(raw)
    print("عدد:", value)
except ValueError:
    print("ورودی عدد صحیح معتبر نیست")

# تبدیل امن رشتهٔ اعشاری به صحیح
text = "3.14"
print(int(float(text)))  # 3

keys = ["name", "city"]
values = ["Sara", "Shiraz"]
print(dict(zip(keys, values)))

print(bool(None), bool(0.0), bool([]), bool({}), bool(()))  # همه False
print(ord("A"), chr(65))`
        },
        tip: 'ورودی input() همیشه رشته است؛ قبل از عملیات عددی آن را با int یا float تبدیل و با try/except خطای ورودی نامعتبر را مدیریت کنید.'
    },
    {
        id: 'py-strings',
        num: '11',
        title: 'Python Strings',
        group: 'Variables and Data Types',
        summary: 'رشته‌ها دنباله‌ای از کاراکترهای یونیکد هستند که با نقل‌قول تک یا دوگانه ساخته می‌شوند. پایتون ابزارهای قدرتمندی برای برش، تغییر، الحاق، قالب‌بندی، کاراکترهای فرار و کار با متدهای رشته‌ای دارد.',
        points: [
            'ساخت رشته: "سلام" یا \'سلام\'؛ رشته‌های چندخطی با سه نقل‌قول ("""...""") ساخته می‌شوند. رشته‌ها تغییرناپذیرند و متدهایشان رشتهٔ جدید برمی‌گرداند.',
            'دسترسی با ایندکس از صفر شروع می‌شود: text[0] اولین کاراکتر و text[-1] آخرین کاراکتر است. ایندکس خارج از محدوده خطای IndexError می‌دهد.',
            'برش (Slicing): text[start:end:step] از start تا قبل از end با گام step برش می‌دهد. مثلاً text[1:4] کاراکترهای ۱ تا ۳ و text[::-1] رشته را برعکس می‌کند؛ حذف هر بخش اختیاری است.',
            'تغییر محتوای رشته: چون رشته تغییرناپذیر است، متدهایی مثل upper()، lower()، strip()، replace() و capitalize() نسخهٔ جدید برمی‌گردانند و باید نتیجه را در متغیر نگه دارید.',
            'الحاق (Concatenation) با + و تکرار با * انجام می‌شود: "Hi" + " " + "Ali" و "ab" * 3. الحاق در حلقه‌های بزرگ می‌تواند کند باشد؛ در این موارد لیست و join() بهتر است.',
            'قالب‌بندی رشته: f-string با f"سلام {name}" خواناترین روش است؛ متد format() با "{}".format(value) و عملگر % نیز رایج‌اند. f-string از عبارت‌های داخل آکولاد و قالب‌بندی مثل {price:.2f} پشتیبانی می‌کند.',
            'کاراکترهای فرار با بک‌اسلش: \\n خط جدید، \\t تب، \\\\ بک‌اسلش، \\" و \\\' نقل‌قول. برای مسیر ویندوز یا الگوهای regex از رشتهٔ خام r"..." استفاده کنید.',
            'متدهای پرکاربرد رشته: split() برای جداسازی، join() برای اتصال، find() و index() برای جستجو، startswith()/endswith() برای بررسی ابتدا و انتها، count() برای شمارش، strip() برای حذف فاصله‌ها و is...() برای بررسی محتوای رشته.',
            'متدهای isdigit()، isalpha()، isalnum()، isspace() و isupper()/islower() نوع محتوای رشته را بررسی می‌کنند و True/False برمی‌گردانند؛ این متدها برای اعتبارسنجی ورودی مفیدند.'
        ],
        table: {
            headers: ['عملیات', 'نمونه', 'نتیجه'],
            rows: [
                ['ایندکس', 's = "Python"; s[1]', 'y'],
                ['ایندکس منفی', 's[-1]', 'n'],
                ['برش', 's[0:3]', 'Pyt'],
                ['برش با گام', 's[::2]', 'Pto'],
                ['برعکس', 's[::-1]', 'nohtyP'],
                ['حروف بزرگ', 's.upper()', 'PYTHON'],
                ['حذف فاصله', '"  hi  ".strip()', 'hi'],
                ['جایگزینی', 's.replace("P", "J")', 'Jython'],
                ['جداسازی', '"a,b,c".split(",")', '[\'a\', \'b\', \'c\']'],
                ['اتصال', '"-".join(["a", "b"])', 'a-b'],
                ['الحاق', '"Hi" + "!"', 'Hi!'],
                ['تکرار', '"ab" * 2', 'abab'],
                ['f-string', 'f"{name} is {age}"', 'Ali is 25'],
                ['طول', 'len("سلام")', '4']
            ]
        },
        code: {
            caption: 'ایندکس، برش، تغییر، الحاق و قالب‌بندی رشته',
            lang: 'python',
            source: `text = "Python Programming"

print(text[0])          # P
print(text[-1])         # g
print(text[0:6])        # Python
print(text[7:])         # Programming
print(text[::2])        # Pto rgain
print(text[::-1])       # gnimmargorP nohtyP

print(text.lower())
print(text.upper())
print(text.replace("Python", "Java"))
print("  clean me  ".strip())

first = "Python"
second = "3"
print(first + " " + second)
print("=" * 30)

name = "Sara"
age = 25
print(f"{name} is {age} years old.")
print("{} is {} years old.".format(name, age))`
        },
        extra: {
            caption: 'کاراکترهای فرار، رشتهٔ خام و متدهای پرکاربرد',
            lang: 'python',
            source: `print("خط اول\\nخط دوم")
print("نام\\tسن")
print("مسیر: C:\\\\Users\\\\Ali")
print("او گفت: \\"سلام\\"")

print(r"C:\\new\\folder")  # رشتهٔ خام: بک‌اسلش‌ها تفسیر نمی‌شوند

sentence = "Python is easy to learn"
print(sentence.split())          # ['Python', 'is', 'easy', 'to', 'learn']
print("-".join(["a", "b", "c"]))
print(sentence.find("easy"))     # 10
print(sentence.count("a"))       # 2
print(sentence.startswith("Python"), sentence.endswith("learn"))
print("123".isdigit(), "abc".isalpha(), " ".isspace())
print(sentence.title())`
        },
        tip: 'برای ساخت متن از چند مقدار، f-string را ترجیح دهید؛ برای اتصال تعداد زیادی رشته در حلقه از لیست و join() استفاده کنید تا از ساخت مکرر رشته جلوگیری شود.'
    },
    {
        id: 'py-booleans',
        num: '12',
        title: 'Python Booleans',
        group: 'Variables and Data Types',
        summary: 'نوع بولی فقط دو مقدار True و False دارد و نتیجهٔ مقایسه‌ها و شرط‌ها را نشان می‌دهد. در پایتون تقریباً هر مقدار به بولین تبدیل می‌شود و مفهوم Truthiness پایهٔ تصمیم‌گیری در if و حلقه‌ها است.',
        points: [
            'مقادیر بولی با True و False (با حرف اول بزرگ) نوشته می‌شوند؛ true و false با حروف کوچک تعریف نشده‌اند و NameError می‌دهند.',
            'اکثر مقادیر در بافتار شرطی به True تفسیر می‌شوند؛ مقادیر خالی یا صفر مانند ""، []، {}، ()، set()، 0، 0.0 و None به False تبدیل می‌شوند.',
            'تابع bool(value) تبدیل صریح به بولین انجام می‌دهد: bool(10) برابر True و bool("") برابر False است. رشتهٔ "False" و "0" چون خالی نیستند True هستند.',
            'عملگرهای مقایسه‌ای (==، !=، >، <، >=، <=) مقدار بولی برمی‌گردانند و در شرط‌ها استفاده می‌شوند.',
            'bool در پایتون زیرنوع int است: True == 1 و False == 0؛ در جمع اعداد، True برابر ۱ محسوب می‌شود، اما برای خوانایی بهتر است صریح از bool استفاده کنید.',
            'برای بررسی وجود شرط‌ها از any() (حداقل یک عضو True) و all() (همهٔ اعضا True) استفاده می‌شود؛ هر دو روی هر دنبالهٔ قابل تکرار کار می‌کنند.',
            'در شرایط، مقدارهای truthy را می‌توان مستقیم به کار برد: if name: یعنی نام غیرخالی است. این الگو کوتاه است اما در APIها باید مقدار دقیق را در نظر گرفت.',
            'برای مقایسهٔ هویت از is و is not استفاده می‌شود، نه برای مقایسهٔ مقدار؛ مثلاً بررسی None با if value is None: انجام می‌شود.',
            'نتیجهٔ توابعی مثل startswith()، in و isinstance() بولی است و می‌توان آن را در شرط‌ها مستقیم استفاده کرد.'
        ],
        table: {
            headers: ['مقدار', 'bool()', 'توضیح'],
            rows: [
                ['True / False', 'True / False', 'خود مقدار بولی'],
                ['0 / 1', 'False / True', 'صفر غلط، یک درست'],
                ['0.0 / 3.14', 'False / True', 'صفر اعشاری غلط'],
                ['"" / "سلام"', 'False / True', 'رشتهٔ خالی غلط'],
                ['"False" / "0"', 'True / True', 'رشتهٔ غیرخالی درست است'],
                ['[] / [0]', 'False / True', 'لیست خالی غلط'],
                ['{} / {"a": 1}', 'False / True', 'دیکشنری خالی غلط'],
                ['None', 'False', 'نبود مقدار'],
                ['range(0) / range(1)', 'False / True', 'کاربرد در any/all']
            ]
        },
        code: {
            caption: 'مقایسه‌ها و تبدیل به بولین',
            lang: 'python',
            source: `is_ready = True
is_logged_in = False

age = 20
print(age >= 18)          # True
print(age < 18)           # False
print(age != 30)          # True

print(bool(1), bool(0))           # True False
print(bool("Python"), bool(""))   # True False
print(bool([1, 2]), bool([]))     # True False
print(bool(None))                 # False

print(True + 1)           # 2 (True مانند 1 است)
print(int(True), int(False))      # 1 0

name = ""
if not name:
    print("نام خالی است.")`
        },
        extra: {
            caption: 'any، all و بررسی None',
            lang: 'python',
            source: `scores = [18, 20, 15, 17]
print(any(score >= 20 for score in scores))   # True
print(all(score >= 10 for score in scores))   # True
print(all(scores))                             # True چون همه غیرصفرند

flags = [True, False, True]
print(any(flags), all(flags))                  # True False

user = None
if user is None:
    print("کاربر وارد نشده است.")

# بررسی نوع و مقدار
value = "42"
print(isinstance(value, str), value.isdigit())`
        },
        tip: 'برای بررسی None همیشه از is None استفاده کنید و برای مقایسهٔ مقادیر از ==؛ رشته‌های "False" و "0" در پایتون truthy هستند، پس ورودی‌های متنی را درست تفسیر کنید.'
    },
    {
        id: 'py-operators',
        num: '13',
        title: 'Python Operators',
        group: 'Variables and Data Types',
        summary: 'عملگرها برای انجام محاسبات، مقایسه، تصمیم منطقی، بررسی هویت و عضویت، دستکاری بیت‌ها و مقداردهی استفاده می‌شوند. شناخت دسته‌بندی و اولویت آن‌ها باعث می‌شود عبارت‌ها درست و خوانا نوشته شوند.',
        points: [
            'عملگرهای حسابی: + جمع، - تفریق، * ضرب، / تقسیم اعشاری (همیشه float)، // تقسیم صحیح (کف)، % باقیمانده و ** توان. مثلاً 7 / 2 برابر 3.5 و 7 // 2 برابر 3 است.',
            'عملگر - در دو نقش استفاده می‌شود: تفریق دو عملوند یا منفی‌کردن یک عدد (عملگر یکانی)؛ + یکانی نیز وجود دارد.',
            'عملگرهای انتساب (Assignment): = مقداردهی، += افزایش، -= کاهش، *= ضرب، /= تقسیم، //= تقسیم صحیح، %= باقیمانده، **= توان و := انتساب درون عبارت (Walrus) که در پایتون ۳.۸ اضافه شد.',
            'عملگرهای مقایسه: == مساوی، != نامساوی، > بزرگ‌تر، < کوچک‌تر، >= بزرگ‌تر یا مساوی و <= کوچک‌تر یا مساوی. نتیجهٔ آن‌ها True یا False است و مقایسه‌های زنجیره‌ای مثل 0 < x < 10 نیز پشتیبانی می‌شوند.',
            'عملگرهای منطقی: and (هر دو درست)، or (حداقل یکی درست)، not (نقیض). پایتون ارزیابی کوتاه‌مدت (Short-circuit) دارد و خروجی and/or همیشه بولی نیست، بلکه یکی از عملوندها را برمی‌گرداند.',
            'عملگرهای هویت (Identity): is و is not بررسی می‌کنند دو متغیر به یک شیء در حافظه اشاره می‌کنند یا نه؛ برای مقایسهٔ مقدار از == و برای None از is None استفاده کنید.',
            'عملگرهای عضویت (Membership): in و not in بررسی می‌کنند یک مقدار در دنباله یا مجموعه وجود دارد یا نه؛ روی رشته، لیست، تاپل، دیکشنری (کلیدها) و set کار می‌کنند.',
            'عملگرهای بیتی روی اعداد صحیح در نمایش دودویی عمل می‌کنند: & (AND)، | (OR)، ^ (XOR)، ~ (NOT بیتی)، << (شیفت چپ) و >> (شیفت راست).',
            'اولویت عملگرها: پرانتز، توان (**)، عملگرهای یکانی، ضرب و تقسیم، جمع و تفریق، شیفت، AND بیتی، XOR، OR، مقایسه‌ها، not، and، or و در انتها عملگرهای انتساب. پرانتزگذاری صریح خوانایی را بالا می‌برد.'
        ],
        table: {
            headers: ['دسته', 'عملگرها', 'نمونه', 'نتیجه'],
            rows: [
                ['حسابی', '+ - * / // % **', '7 // 2', '3'],
                ['حسابی', '/', '7 / 2', '3.5'],
                ['توان', '**', '2 ** 3', '8'],
                ['انتساب', '= += -= *= /= //= %= **=', 'x += 2', 'افزایش x'],
                ['مقایسه', '== != > < >= <=', '3 >= 3', 'True'],
                ['منطقی', 'and or not', 'True and False', 'False'],
                ['هویت', 'is, is not', 'x is None', 'True/False'],
                ['عضویت', 'in, not in', '"a" in "cat"', 'True'],
                ['بیتی', '& | ^ ~ << >>', '5 & 3', '1'],
                ['انتساب عبارت', ':=', 'if (n := len(s)) > 3:', 'n را می‌سازد']
            ]
        },
        code: {
            caption: 'عملگرهای حسابی، مقایسه‌ای، منطقی و انتساب',
            lang: 'python',
            source: `a = 17
b = 5

print("جمع:", a + b)
print("تفریق:", a - b)
print("ضرب:", a * b)
print("تقسیم:", a / b)
print("تقسیم صحیح:", a // b)
print("باقیمانده:", a % b)
print("توان:", a ** b)

print(0 < b < 10)          # True (مقایسهٔ زنجیره‌ای)
print(a == 17 and b != 0)  # True
print(not (a < b))         # True

score = 10
score += 5
score *= 2
print(score)               # 30`
        },
        extra: {
            caption: 'عملگرهای هویت، عضویت، بیتی و اولویت',
            lang: 'python',
            source: `x = [1, 2, 3]
y = [1, 2, 3]
z = x

print(x == y)       # True (مقادیر برابرند)
print(x is y)       # False (دو شیء جداگانه)
print(x is z)       # True (یک شیء مشترک)

print("Py" in "Python")        # True
print(9 not in [1, 2, 3])      # True
print("name" in {"name": "Ali"})  # True (کلیدها)

print(5 & 3)        # 1  (0101 & 0011 = 0001)
print(5 | 3)        # 7
print(5 ^ 3)        # 6
print(~5)           # -6
print(1 << 3)       # 8
print(16 >> 2)      # 4

# اولویت: پرانتز و توان و ضرب قبل از جمع
print(2 + 3 * 4)          # 14
print((2 + 3) * 4)        # 20
print(2 ** 3 ** 2)        # 512 (توان راست‌شرکت است)

text = "Python"
if (n := len(text)) > 4:
    print("طول متن:", n)`
        },
        tip: 'برای خوانایی از پرانتز استفاده کنید حتی وقتی اولویت را می‌دانید؛ برای بررسی None از is None، برای مقایسهٔ مقادیر از == و برای بررسی عضویت در مجموعه‌ها از set به‌جای لیست استفاده کنید.'
    },
    {
        id: 'py-none',
        num: '14',
        title: 'Python None',
        group: 'Variables and Data Types',
        summary: 'None تنها مقدار نوع NoneType است و نبودِ مقدار یا نتیجه را نشان می‌دهد. توابعی که return صریح ندارند None برمی‌گردانند و None با هر مقدار دیگری برابر نیست.',
        points: [
            'None یک شیء یگانه (Singleton) است؛ همهٔ Noneها همان شیء هستند، پس برای بررسی آن از is None و is not None استفاده کنید نه ==.',
            'کاربردها: مقدار پیش‌فرض پارامترها، مقدار بازگشتی توابع بدون return، مقداردهی اولیه به متغیرهایی که بعداً مقدار می‌گیرند و نگهدارندهٔ جای خالی در ساختار داده.',
            'تفاوت با مقادیر دیگر: None با 0، False، رشتهٔ خالی و لیست خالی برابر نیست؛ در شرط if، None غلط (Falsy) ارزیابی می‌شود.',
            'در توابع، None را به‌عنوان آرگومان پیش‌فرض امن به کار ببرید و داخل تابع مقدار واقعی را بسازید تا از شیء پیش‌فرض مشترک جلوگیری شود.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['None', 'شیء یگانهٔ NoneType', 'type(None) -> NoneType'],
                ['بررسی', 'x is None', 'بهتر از x == None'],
                ['نتیجهٔ تابع بدون return', 'None', 'return None هم صریح است'],
                ['شرط if', 'Falsy', 'bool(None) == False'],
                ['مقایسه', 'None == 0 -> False', 'None == False -> False']
            ]
        },
        code: {
            caption: 'بررسی None و مقدار پیش‌فرض',
            lang: 'python',
            source: `def find_user(db, username):
    for user in db:
        if user["name"] == username:
            return user
    return None

users = [{"name": "Sara"}, {"name": "Ali"}]
print(find_user(users, "Ali"))
print(find_user(users, "Reza") is None)

result = find_user(users, "Reza")
if result is None:
    print("کاربر پیدا نشد")
else:
    print("نام:", result["name"])`
        },
        extra: {
            caption: 'None در آرگومان پیش‌فرض و دیکشنری',
            lang: 'python',
            source: `def add_item(item, bucket=None):
    if bucket is None:
        bucket = []
    bucket.append(item)
    return bucket

print(add_item("a"))
print(add_item("b"))

data = {"name": "Sara", "nickname": None}
print("نام مستعار:", data.get("nickname") or "ندارد")
print([value for value in data.values() if value is not None])`
        },
        tip: 'برای بررسی None همیشه از is None استفاده کنید و در پارامترهای پیش‌فرض به‌جای لیست یا دیکشنری خالی، None بگذارید و داخل تابع بسازید.'
    }
);
