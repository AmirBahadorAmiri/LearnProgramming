COURSE_LESSONS.push(
    {
        id: 'py-try-except',
        num: '34',
        title: 'Python Try...Except',
        group: 'Error Handling and Input',
        summary: 'مدیریت خطا در پایتون با try، except، else و finally انجام می‌شود و از توقف ناگهانی برنامه جلوگیری می‌کند. می‌توان خطاهای مشخص را گرفت، خطای جدید raise کرد و با ساخت کلاس استثنا خطاهای سفارشی و معنادار تعریف کرد.',
        points: [
            'ساختار پایه: try حاوی کدی است که ممکن است خطا بدهد و except نوع خطا و کاری که در صورت رخداد انجام می‌شود را مشخص می‌کند؛ except عمومی Exception نیز هست اما بهتر است نوع خطا مشخص باشد.',
            'چند except: می‌توان چند بلوک برای انواع مختلف (مثل ValueError و ZeroDivisionError) یا یک تاپل (ValueError, TypeError) نوشت؛ exceptها به ترتیب بررسی می‌شوند و فقط اولین تطابق اجرا می‌شود.',
            'گرفتن پیام خطا: except ValueError as error یا except Exception as error، شیء exception را می‌گیرد و می‌توان str(error) یا type(error) را دید؛ از بازنویسی نام error در بلوک و استفادهٔ بعدی آن پرهیز کنید.',
            'بلوک else فقط وقتی اجرا می‌شود که هیچ خطایی در try رخ نداده باشد؛ برای کدی که باید در حالت موفقیت اجرا شود مناسب است تا از قرار گرفتن آن در try (و گرفتن خطای ناخواسته) جلوگیری شود.',
            'بلوک finally در هر حالت (موفق، خطا، return یا break) اجرا می‌شود و برای آزادسازی منابع مثل بستن فایل یا اتصال شبکه کاربرد دارد؛ با دستور with در بسیاری موارد نیاز به finally کم می‌شود.',
            'پرتاب خطا با raise خطا = ... یا raise ValueError("پیام") انجام می‌شود؛ خطای گرفته‌شده را می‌توان با raise دوباره پرتاب کرد یا با raise NewError(...) from error زنجیرهٔ علت را حفظ کرد.',
            'استثناهای سفارشی با ارث‌بری از Exception ساخته می‌شوند: class InsufficientBalance(Exception): pass؛ سپس می‌توان آن‌ها را مطرح و در جای مناسب گرفت؛ معمولاً در __init__ پیام و دادهٔ اضافه نگه می‌دارند.',
            'از گرفتن بی‌قید BaseException، KeyboardInterrupt یا SystemExit پرهیز کنید؛ این‌ها برای کنترل خروج برنامه و توقف کاربر هستند و گرفتن آن‌ها برنامه را غیرقابل‌توقف می‌کند.',
            'وقتی خطا را نمی‌گیرید، Python traceback را چاپ می‌کند؛ در لاگ‌ها از logging.exception استفاده کنید تا نوع خطا، پیام و stack trace ثبت شود و از افشای اطلاعات حساس در پاسخ کاربر خودداری کنید.',
            'الگوی ایمن: عملیات پرخطر را محدود به کمترین خطوط داخل try کنید، خطاهای مورد انتظار را نام ببرید، پیام یا لاگ مناسب بدهید و در finally یا with منابع را آزاد کنید.'
        ],
        table: {
            headers: ['بخش', 'زمان اجرا', 'کاربرد'],
            rows: [
                ['try', 'همیشه', 'کدی که ممکن است خطا بدهد'],
                ['except', 'در صورت خطای تطبیق‌یافته', 'مدیریت خطا'],
                ['except SpecificError as e', 'نوع خاص خطا', 'دسترسی به پیام/جزئیات'],
                ['except (A, B) as e', 'یکی از چند نوع خطا', 'گروه‌بندی خطاها'],
                ['else', 'اگر خطایی رخ ندهد', 'اجرای موفقیت'],
                ['finally', 'در همه حال', 'آزادسازی منابع'],
                ['raise', 'دستی', 'پرتاب خطا'],
                ['raise ... from ...', 'دستی', 'حفظ زنجیرهٔ علت'],
                ['کلاس سفارشی', 'ارث‌بری از Exception', 'خطای دامنه‌محور']
            ]
        },
        code: {
            caption: 'مدیریت خطای تقسیم بر صفر و تبدیل ورودی',
            lang: 'python',
            source: `def divide(a, b):
    try:
        result = a / b
    except ZeroDivisionError:
        print("تقسیم بر صفر مجاز نیست.")
        return None
    except TypeError as error:
        print("نوع نامعتبر:", error)
        return None
    else:
        print("عملیات موفق بود.")
        return result
    finally:
        print("پایان تابع divide")

print(divide(10, 2))
print(divide(10, 0))

try:
    number = int("سلام")
except ValueError as error:
    print("ورودی عددی نیست:", error)

values = ["10", "abc", "20"]
for text in values:
    try:
        print(int(text))
    except ValueError:
        print("رد شد:", text)`
        },
        extra: {
            caption: 'خطای سفارشی، raise و زنجیرهٔ خطا',
            lang: 'python',
            source: `class InsufficientBalance(Exception):
    """خطای موجودی ناکافی"""
    def __init__(self, balance, amount):
        self.balance = balance
        self.amount = amount
        super().__init__(f"موجودی {balance} برای برداشت {amount} کافی نیست")

class BankAccount:
    def __init__(self, balance):
        self.balance = balance

    def withdraw(self, amount):
        if amount > self.balance:
            raise InsufficientBalance(self.balance, amount)
        self.balance -= amount
        return self.balance

account = BankAccount(100_000)
print(account.withdraw(40_000))

try:
    account.withdraw(90_000)
except InsufficientBalance as error:
    print("خطای برداشت:", error)
    print("موجودی فعلی:", error.balance)

# مدیریت چند خطا با هم
def parse_pair(text):
    try:
        left, right = text.split(",")
        return int(left) / int(right)
    except (ValueError, ZeroDivisionError) as error:
        raise RuntimeError("تجزیه ناموفق بود") from error

try:
    parse_pair("10,0")
except RuntimeError as error:
    print("پیام:", error)
    print("علت:", type(error.__cause__).__name__)

try:
    with open("not-exists.txt", encoding="utf-8") as file:
        content = file.read()
except FileNotFoundError:
    print("فایل وجود ندارد")
except PermissionError:
    print("دسترسی به فایل مجاز نیست")
else:
    print("فایل خوانده شد")
finally:
    print("پایان بررسی فایل")`
        },
        tip: 'همیشه مشخص‌ترین نوع خطا را بگیرید و خطاهای ناخواسته را پنهان نکنید؛ برای بستن فایل و اتصال از with یا finally استفاده کنید و در لاگ‌ها stack trace را ثبت کنید.'
    },
    {
        id: 'py-user-input',
        num: '35',
        title: 'Python User Input',
        group: 'Error Handling and Input',
        summary: 'ورودی کاربر با تابع input() گرفته می‌شود که همیشه رشته برمی‌گرداند و باید به نوع مناسب تبدیل شود. برای ورودی‌های ایمن و قابل‌اعتماد باید اعتبارسنجی، مدیریت خطا و گزینه‌های مناسب مثل getpass و argparse را بشناسید.',
        points: [
            'input(prompt) متن راهنما را نمایش می‌دهد، خطی از ورودی کاربر را می‌خواند و به‌صورت رشته (بدون \\n انتهای خط) برمی‌گرداند.',
            'تبدیل نوع: برای عدد از int(input("سن: ")) یا float(input("قیمت: ")) استفاده کنید؛ اگر ورودی معتبر نباشد ValueError رخ می‌دهد و برنامه را متوقف می‌کند، پس آن را داخل try/except بگذارید.',
            'اعتبارسنجی حلقه‌ای: برای گرفتن ورودی معتبر می‌توان داخل while True مقداری را گرفت، تبدیل/بررسی کرد و در صورت خطا continue زد و در صورت موفقیت break کرد.',
            'بررسی محدوده: پس از تبدیل می‌توان شرط‌هایی مثل age > 0 یا score بین ۰ تا ۱۰۰ را چک کرد و در صورت نامعتبر بودن، پیام مناسب به کاربر داد.',
            'ورودی رشته‌ای را پاک‌سازی کنید: strip() برای حذف فاصله‌ها، lower() برای مقایسه‌های حساس‌نبودن به حروف بزرگ و بررسی خالی نبودن رشته.',
            'ورودی چندمقداری: می‌توان از split() برای جدا کردن با فاصله یا جداکنندهٔ دلخواه استفاده کرد و سپس هر بخش را جداگانه تبدیل و اعتبارسنجی کرد؛ تعداد مقادیر را هم بررسی کنید.',
            'هرگز از eval(input(...)) برای تبدیل ورودی استفاده نکنید، چون کد دلخواه روی سیستم اجرا می‌شود؛ برای تبدیل امن از int، float، ast.literal_eval برای داده‌های ساختاری از نوع literal یا json.loads استفاده کنید.',
            'دریافت رمز عبور با getpass.getpass() انجام می‌شود تا در ترمینال نمایش داده نشود؛ ورودی رمز در محیط‌های خودکار را از متغیر محیطی یا فایل امن بخوانید و در کد ذخیره نکنید.',
            'آرگومان‌های خط فرمان با sys.argv (لیست رشته‌ها) یا بهتر با argparse (تعریف گزینه‌ها، Help و اعتبارسنجی) خوانده می‌شوند؛ input() برای تعامل تعاملی داخل ترمینال است.',
            'در scripts یا سرویس‌های خودکار، input() ممکن است باعث بلوکه‌شدن یا EOFError شود؛ طراحی کنید که ورودی اختیاری باشد یا از پارامتر/آرگومان/فایل خوانده شود.'
        ],
        table: {
            headers: ['نیاز', 'الگو', 'نکته'],
            rows: [
                ['متن ساده', 'name = input("نام: ")', 'همیشه str'],
                ['عدد صحیح', 'int(input("سن: "))', 'ممکن است ValueError بدهد'],
                ['عدد اعشاری', 'float(input("قیمت: "))', 'اعشار با نقطه'],
                ['اعتبارسنجی حلقه‌ای', 'while True: ... try/except', 'تا ورودی معتبر'],
                ['پاک‌سازی متن', 'name.strip().title()', 'حذف فاصله و قالب‌بندی'],
                ['چند مقدار', 'a, b = input().split()', 'تعداد را بررسی کنید'],
                ['رمز عبور', 'getpass.getpass("رمز: ")', 'بدون نمایش در ترمینال'],
                ['تبدیل امن ساختاری', 'ast.literal_eval(text)', 'به‌جای eval'],
                ['آرگومان خط فرمان', 'argparse.ArgumentParser()', 'بهتر از sys.argv خام']
            ]
        },
        code: {
            caption: 'گرفتن ورودی، تبدیل امن و اعتبارسنجی با حلقه',
            lang: 'python',
            source: `name = input("نام خود را وارد کنید: ").strip()
print(f"سلام {name or 'کاربر'}!")

def read_int(message, minimum=None, maximum=None):
    while True:
        raw = input(message).strip()
        try:
            value = int(raw)
        except ValueError:
            print("لطفاً یک عدد صحیح وارد کنید.")
            continue
        if minimum is not None and value < minimum:
            print(f"عدد باید حداقل {minimum} باشد.")
            continue
        if maximum is not None and value > maximum:
            print(f"عدد باید حداکثر {maximum} باشد.")
            continue
        return value

age = read_int("سن خود را وارد کنید: ", minimum=1, maximum=120)
print("سن ثبت شد:", age)

scores_text = input("نمرات را با فاصله وارد کنید: ")
try:
    scores = [float(part) for part in scores_text.split()]
    print("میانگین:", sum(scores) / len(scores))
except ValueError:
    print("حداقل یکی از نمرات عدد معتبر نیست.")
except ZeroDivisionError:
    print("هیچ نمره‌ای وارد نشد.")`
        },
        extra: {
            caption: 'ورودی امن، getpass، sys.argv و argparse',
            lang: 'python',
            source: `import ast
import getpass
import sys

# تبدیل امن داده‌های ساختاری ساده
raw_list = "[1, 2, {'a': 3}]"
parsed = ast.literal_eval(raw_list)
print(parsed)

# رمز عبور (در ترمینال واقعی اجرا کنید)
# password = getpass.getpass("رمز عبور: ")

# آرگومان‌های خط فرمان
print("نام برنامه:", sys.argv[0])
print("تعداد آرگومان‌ها:", len(sys.argv) - 1)

# نمونهٔ argparse (برای اسکریپت‌های واقعی)
from argparse import ArgumentParser

parser = ArgumentParser(description="محاسبهٔ مجموع دو عدد")
parser.add_argument("first", type=int, help="عدد اول")
parser.add_argument("second", type=int, help="عدد دوم")
parser.add_argument("--verbose", action="store_true")

# args = parser.parse_args()  # هنگام اجرای اسکریپت واقعی فعال شود
# print(args.first + args.second if args.verbose else args.first + args.second)`
        },
        tip: 'ورودی کاربر را همیشه نامعتبر فرض کنید: آن را تبدیل، اعتبارسنجی و در صورت خطا مدیریت کنید و هرگز از eval برای ورودی استفاده نکنید.'
    },
    {
        id: 'py-string-formatting',
        num: '36',
        title: 'Python String Formatting',
        group: 'Error Handling and Input',
        summary: 'پایتون سه روش اصلی برای قالب‌بندی رشته دارد: f-string، متد format() و عملگر % قدیمی. با مشخصات قالب‌بندی می‌توان تراز، عرض، دقت اعشار، جداکنندهٔ هزارگان، نوع نمایش و تاریخ را دقیق کنترل کرد.',
        points: [
            'f-string: با f"سلام {name}" یا f"{price:.2f}" متغیرها و عبارت‌ها مستقیم داخل رشته قرار می‌گیرند؛ این روش خواناترین و سریع‌ترین گزینه در پایتون ۳.۶+ است.',
            'متد format(): "سلام {}".format(name) و "{1} {0}".format(first, second)؛ همچنین می‌توان از آرگومان نام‌دار "{name}".format(name="Ali") استفاده کرد. در پایتون ۳.۸+ می‌توان f-string را با = برای چاپ عبارت و مقدار به کار برد: f"{price=}".',
            'عملگر %: "%s %d" % (name, age) و "%05.2f" % value روش قدیمی (شبیه printf) است؛ در کد جدید f-string ترجیح دارد اما در کدهای قدیمی دیده می‌شود.',
            'ساختار مشخصات قالب‌بندی در آکولاد: [[fill]align][sign][#][0][width][grouping][.precision][type]؛ مثال: f"{value:0>10,.2f}" مقدار را با پرکردن صفر، عرض ۱۰، جداکنندهٔ هزارگان و دو رقم اعشار نشان می‌دهد.',
            'تراز و عرض: > راست‌چین، < چپ‌چین و ^ وسط‌چین؛ عرض را با عدد تعیین می‌کنیم: f"{name:>10}" یا f"{name:*^15}". کاراکتر قبل از علامت تراز، پرکننده است.',
            'قالب عددی: d/q برای عدد صحیح، f برای اعشاری، e برای نماد علمی، % برای درصد (عدد را در ۱۰۰ ضرب می‌کند)، b برای دودویی، o برای هشت‌هشتی، x/X برای شانزده‌هشتی و c برای کاراکتر.',
            'کنترل علامت و جداکننده: + همیشه علامت را نشان می‌دهد، - فقط منفی، فاصله برای مثبت‌ها فاصله می‌گذارد؛ کاما یا _ برای جداکنندهٔ هزارگان به کار می‌رود: f"{1_234_567:,}" و f"{1234.5:_>10}".',
            'دقت اعشار با .n تعیین می‌شود: f"{3.14159:.2f}" خروجی 3.14 و f"{0.25:.1%}" خروجی 25.0% می‌دهد؛ برای رشته‌ها .n طول را محدود می‌کند.',
            'تبدیل‌ها: !r برای repr، !s برای str و !a برای ascii؛ در f-string می‌توان قالب را دودرهملت (nested) کرد: f"{value:{width}.{precision}f}" و تاریخ را با strftime یا format قالب‌بندی کرد.',
            'کوچک‌ترین عرض/دقت از متغیر پشتیبانی می‌شود: f"{value:.{digits}f}"؛ همچنین f-string در نسخه‌های ۳.۱۲+ نقل‌قول‌های تودرتو و خط‌های چندگانه را روان‌تر پشتیبانی می‌کند، اما برای کد سازگار با نسخه‌های قبل‌تر ساده بنویسید.'
        ],
        table: {
            headers: ['مشخصه', 'معنی', 'نمونه', 'خروجی'],
            rows: [
                [':.2f', 'دو رقم اعشار', 'f"{3.14159:.2f}"', '3.14'],
                [':,.0f', 'جداکنندهٔ هزارگان', 'f"{1234567:,.0f}"', '1,234,567'],
                [':>10', 'راست‌چین با عرض ۱۰', 'f"{\'Ali\':>10}"', '       Ali'],
                [':<10', 'چپ‌چین', 'f"{\'Ali\':<10}"', 'Ali       '],
                [':^10', 'وسط‌چین', 'f"{\'Ali\':^10}"', '   Ali   '],
                [':0>6', 'پرکردن با صفر از چپ', 'f"{42:0>6}"', '000042'],
                [':+.1f', 'نمایش علامت', 'f"{3.5:+.1f}"', '+3.5'],
                [':.1%', 'درصد', 'f"{0.256:.1%}"', '25.6%'],
                [':x', 'شانزده‌هشتی', 'f"{255:x}"', 'ff'],
                [':b', 'دودویی', 'f"{10:b}"', '1010'],
                [':e', 'نماد علمی', 'f"{12345:.2e}"', '1.23e+04'],
                ['!r', 'نمایش repr', 'f"{text!r}"', '\'سلام\''],
                ['=', 'چاپ عبارت و مقدار', 'f"{price=}"', 'price=1200'],
                [':%Y-%m-%d', 'تاریخ', 'f"{today:%Y-%m-%d}"', '2026-12-27']
            ]
        },
        code: {
            caption: 'قالب‌بندی متن و عدد با f-string، format و %',
            lang: 'python',
            source: `name = "سارا"
age = 28
price = 1234567.891

print(f"نام: {name}، سن: {age}")
print(f"قیمت: {price:,.2f} تومان")
print(f"درصد تخفیف: {0.15:.1%}")
print(f"کد: {255:x} / باینری: {10:b}")
print(f"{name:*^20}")
print(f"{age:05d}")
print(f"{price=:.1f}")

template = "سلام {}، سن شما {} سال است."
print(template.format(name, age))
print("{0} {1} {0}".format("A", "B"))
print("{name} - {score:.2f}".format(name="Ali", score=18.5))

print("%s %d سال دارد و حقوقش %.2f است." % (name, age, price))

value = 3.14159
digits = 3
print(f"{value:.{digits}f}")`
        },
        extra: {
            caption: 'تراز، تاریخ، تبدیل repr و قالب‌بندی داینامیک',
            lang: 'python',
            source: `from datetime import datetime

products = [("Laptop", 45000000), ("Mouse", 800000), ("Keyboard", 1200000)]
print(f"{'نام کالا':<12}{'قیمت':>15}")
print("-" * 27)
for title, amount in products:
    print(f"{title:<12}{amount:>15,}")

now = datetime(2026, 12, 27, 14, 30)
print(f"{now:%Y/%m/%d %H:%M}")
print(f"{now:%A, %d %B %Y}")

text = "Python"
print(f"{text!r} -> {text!s}")
print(f"{'  hi  '!r}")

number = 42
print(f"{number:#x} {number:#b} {number:#o}")

# تراز با پرکننده و علامت
print(f"{7:0>4} | {7:+d} | {-7:+d} | {7: d}")
print(f"{1234567.5:,.2f}")
print(f"{0.25:.0%}")

# قالب‌بندی پویا
width = 10
precision = 3
print(f"{3.14159265:{width}.{precision}f}")

# format_map با دیکشنری
data = {"first": "Ali", "last": "Rezaei"}
print("{first} {last}".format_map(data))`
        },
        tip: 'f-string را روش پیش‌فرض قرار دهید؛ برای نمایش مبالغ از :,.2f و برای درصد از :.1% استفاده کنید و قبل از ساختن رشته‌های قیمتی/گزارشی با قالب‌بندی، نوع داده را مشخص نگه دارید.'
    }
);
