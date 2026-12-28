COURSE_LESSONS.push(
    {
        id: 'py-file-handling',
        num: '48',
        title: 'Python File Handling',
        group: 'File Handling',
        summary: 'پایتون با تابع open و شیء فایل امکان خواندن، نوشتن و مدیریت فایل‌ها را فراهم می‌کند. استفاده از بلوک with برای بستن خودکار فایل و تعیین encoding مناسب برای متن‌های فارسی از اصول کار درست با فایل است.',
        points: [
            'باز کردن فایل: open(path, mode="r", encoding="utf-8") شیء فایل برمی‌گرداند؛ پسوند و مسیر فایل به‌صورت مطلق یا نسبی داده می‌شود. اگر فایل وجود نداشته باشد و حالت خواندن باشد FileNotFoundError رخ می‌دهد.',
            'حالت‌های اصلی: "r" خواندن (پیش‌فرض، خطای نبود فایل)، "w" نوشتن و بازنویسی کامل، "a" افزودن به انتهای فایل، "x" ساخت فایل جدید و خطا در صورت وجود فایل و "+" برای خواندن و نوشتن هم‌زمان.',
            'حالت دودویی با "b" به‌صورت rb، wb، ab و ab+ استفاده می‌شود؛ داده‌ها bytes هستند نه str و encoding در آن‌ها معنا ندارد (مگر برای مسیر).',
            'بلوک with open(...) as file: تضمین می‌کند فایل پس از پایان بلوک حتی در صورت خطا خودکار بسته شود؛ این روش به‌جای فراخوانی دستی close() توصیه می‌شود.',
            'متدهای اصلی فایل: read(size)، readline()، readlines() برای خواندن؛ write(text)، writelines(lines) برای نوشتن؛ seek(offset) و tell() برای جابه‌جایی مکان‌نما؛ و flush() برای تخلیهٔ بافر.',
            'encoding: در ویندوز پیش‌فرض ممکن است cp1252 باشد و متن فارسی را خراب کند؛ برای فایل‌های متنی همیشه encoding="utf-8" را صریح مشخص کنید.',
            'مدیریت خطا: FileNotFoundError، PermissionError، IsADirectoryError و UnicodeDecodeError از خطاهای رایج فایل هستند؛ آن‌ها را با try/except مدیریت کنید تا پیام مناسبی به کاربر نمایش دهید.',
            'مسیر فایل: برای مسیرهای نسبی/مطلق و ساخت مسیر قابل‌حمل در سیستم‌عامل‌های مختلف از pathlib.Path استفاده کنید؛ مثلاً Path("data") / "users.txt" به‌جای الحاق دستی رشته‌ها.',
            'فایل‌های متنی در پایتون دنباله‌ای از خطوط‌اند و حلقهٔ for line in file: هر خط را به‌ترتیب برمی‌گرداند؛ هر خط شامل کاراکتر پایان خط (\\n) است و در صورت نیاز باید strip() شود.',
            'برای کارهای ساده و سریع، Path.read_text() و Path.write_text() میان‌بر خوبی هستند؛ در فایل‌های بزرگ یا پردازش تکه‌تکه از open با with و حلقه استفاده کنید.',
            'پس از پایان کار، با فایل مانند یک منبع رفتار کنید: مسیر را معتبرسازی کنید، حالت درست را انتخاب کنید، encoding را تعیین کنید و از بستن خودکار با with مطمئن شوید.'
        ],
        table: {
            headers: ['حالت', 'معنی', 'رفتار'],
            rows: [
                ['r', 'خواندن', 'پیش‌فرض؛ نبود فایل خطا'],
                ['w', 'نوشتن', 'فایل جدید یا بازنویسی قبلی'],
                ['a', 'افزودن', 'نوشتن در انتهای فایل'],
                ['x', 'ساخت انحصاری', 'خطا اگر فایل وجود داشته باشد'],
                ['r+', 'خواندن و نوشتن', 'بروزرسانی از ابتدا'],
                ['w+', 'خواندن و نوشتن', 'پاک‌کردن و سپس نوشتن'],
                ['a+', 'خواندن و افزودن', 'نوشتن در انتها، خواندن از ابتدا'],
                ['rb / wb / ab', 'دودویی', 'بدون encoding، داده bytes'],
                ['rt / wt', 'متنی', 'پیش‌فرض؛ با encoding']
            ]
        },
        code: {
            caption: 'باز کردن فایل، نوشتن و خواندن با with',
            lang: 'python',
            source: `from pathlib import Path

path = Path("sample.txt")

# نوشتن متن در فایل (حالت w فایل قبلی را بازنویسی می‌کند)
with open(path, "w", encoding="utf-8") as file:
    file.write("خط اول\\n")
    file.write("خط دوم\\n")
    file.writelines(["خط سوم\\n", "خط چهارم\\n"])

# افزودن به انتهای فایل
with open(path, "a", encoding="utf-8") as file:
    file.write("خط پنجم\\n")

# خواندن کل محتوا
with open(path, "r", encoding="utf-8") as file:
    content = file.read()
    print(content)

# پیمایش خط به خط
with open(path, "r", encoding="utf-8") as file:
    for number, line in enumerate(file, start=1):
        print(number, line.rstrip())

print("فایل وجود دارد:", path.exists())
print("حجم فایل:", path.stat().st_size, "بایت")

# میان‌برهای pathlib
path.write_text("سلام پایتون", encoding="utf-8")
print(path.read_text(encoding="utf-8"))`
        },
        extra: {
            caption: 'حالت دودویی، مدیریت خطا و مسیرهای pathlib',
            lang: 'python',
            source: `from pathlib import Path

binary_path = Path("data.bin")
with open(binary_path, "wb") as file:
    file.write(bytes([0, 1, 2, 3, 255]))

with open(binary_path, "rb") as file:
    raw = file.read()
print(list(raw))  # [0, 1, 2, 3, 255]

try:
    with open("missing.txt", "r", encoding="utf-8") as file:
        print(file.read())
except FileNotFoundError:
    print("فایل پیدا نشد.")

folder = Path("folder")
folder.mkdir(exist_ok=True)
try:
    with open(folder, "r", encoding="utf-8") as file:
        print(file.read())
except (IsADirectoryError, PermissionError):
    print("مسیر یک پوشه است، نه فایل.")

# ساخت مسیر قابل‌حمل بدون نگرانی از \\ یا /
base = Path("data")
report = base / "reports" / "sales.txt"
print(report)
print(report.name, report.suffix, report.parent)
print(report.resolve())  # مسیر مطلق`
        },
        tip: 'همیشه از with open(..., encoding="utf-8") استفاده کنید و برای مسیرها Path به کار ببرید؛ حالت w محتوای قبلی فایل را پاک می‌کند، پس پیش از استفاده از آن ذخیرهٔ پشتیبان یا حالت a را در نظر بگیرید.'
    },
    {
        id: 'py-read-files',
        num: '49',
        title: 'Python Read Files',
        group: 'File Handling',
        summary: 'برای خواندن فایل از حالت r استفاده می‌شود و متدهای read، readline و readlines یا پیمایش مستقیم خطوط، داده را در اختیار می‌گذارند. انتخاب روش مناسب به حجم فایل و نحوهٔ پردازش آن بستگی دارد.',
        points: [
            'read() کل محتوای فایل (یا تعداد مشخصی کاراکتر با read(n)) را به‌صورت رشته برمی‌گرداند؛ در فایل‌های بزرگ مصرف حافظه بالا می‌رود.',
            'readline() یک خط از فایل را برمی‌گرداند و در پایان فایل رشتهٔ خالی "" برمی‌گرداند؛ این رفتار برای حلقه‌های while و بررسی if line == "": break قابل استفاده است.',
            'readlines() همهٔ خطوط را به‌صورت لیست رشته‌ها برمی‌گرداند؛ برای پردازش فهرست‌وار خطوط خوب است اما برای فایل‌های بزرگ حافظهٔ زیادی مصرف می‌کند.',
            'پیمایش مستقیم برای line in file: حافظهٔ کمتری مصرف می‌کند و خطوط را یکی‌یکی می‌دهد؛ برای فایل‌های بزرگ و خلاصه‌سازی این روش را ترجیح دهید.',
            'هر خط برگشتی کاراکترهای پایان خط (\\n یا \\r\\n) را دارد؛ برای مقایسه یا تبدیل به عدد از strip()/rstrip("\\n") استفاده کنید، اما مراقب حذف فاصله‌های معنادار باشید.',
            'مکان‌نمای فایل: tell() موقعیت فعلی (بر حسب بایت در حالت دودویی و کاراکتر/بایت در متنی) و seek(offset, whence) جابه‌جایی را نشان می‌دهد؛ برای خواندن دوبارهٔ فایل می‌توان seek(0) کرد.',
            'برای خواندن بخشی از فایل: read(size) تکه‌ای از داده را می‌خواند؛ می‌توان با حلقه تا رسیدن به "" آن را خواند یا فایل‌های باینری را در بلوک‌های مشخص پردازش کرد.',
            'encoding در حالت متنی برای اعتبارسنجی و نمایش درست متن ضروری است؛ با errors="ignore" یا "replace" می‌توان خطاهای کدگذاری را کنترل کرد، اما حذف خاموش داده معمولاً توصیه نمی‌شود.',
            'برای فایل‌های CSV از ماژول csv.reader/DictReader، برای JSON از json.load و برای متن‌های ساخت‌یافته از پردازش خط‌محور یا کتابخانه‌های تخصصی استفاده کنید تا پیچیدگی را در جای درست مدیریت کنید.',
            'پس از خواندن، دادهٔ ورودی را هرگز بدون اعتبارسنجی پردازش نکنید؛ خطاهای متنی، خطوط خالی و مقادیر غیرعددی را با try/except و شرط‌ها مدیریت کنید.'
        ],
        table: {
            headers: ['متد/روش', 'خروجی', 'حافظه/کاربرد'],
            rows: [
                ['file.read()', 'کل محتوا به str', 'فایل کوچک'],
                ['file.read(n)', 'n کاراکتر/بایت', 'خواندن بخشی'],
                ['file.readline()', 'یک خط', 'پیمایش دستی'],
                ['file.readlines()', 'لیست خطوط', 'فایل متوسط'],
                ['for line in file', 'خط به خط', 'فایل بزرگ، کم‌حافظه'],
                ['file.tell()', 'موقعیت فعلی', 'نشانگر'],
                ['file.seek(0)', 'بازگشت به ابتدا', 'خواندن دوباره'],
                ['file.readlines(n)', 'حداکثر n خط', 'محدودسازی'],
                ['text.splitlines()', 'لیست خطوط از رشته', 'پردازش متن']
            ]
        },
        code: {
            caption: 'خواندن فایل با read، readline، readlines و حلقه',
            lang: 'python',
            source: `from pathlib import Path

path = Path("notes.txt")
path.write_text("خط اول\\nخط دوم\\nخط سوم\\n", encoding="utf-8")

with open(path, "r", encoding="utf-8") as file:
    print("کل متن:")
    print(file.read())

with open(path, "r", encoding="utf-8") as file:
    print("یک خط:", file.readline().strip())
    rest = file.readlines()
    print("باقی خطوط:", rest)

with open(path, "r", encoding="utf-8") as file:
    for number, line in enumerate(file, start=1):
        print(f"{number}: {line.rstrip()}")

with open(path, "r", encoding="utf-8") as file:
    first_chunk = file.read(10)
    position = file.tell()
    file.seek(0)
    print("بخش اول:", repr(first_chunk))
    print("موقعیت:", position)
    print("ابتدا دوباره:", file.readline().strip())`
        },
        extra: {
            caption: 'فایل بزرگ، کنترل خطا و خواندن امن خطوط',
            lang: 'python',
            source: `from pathlib import Path

path = Path("numbers.txt")
path.write_text("10\\n20\\n30\\n\\nabc\\n", encoding="utf-8")

total = 0
with open(path, "r", encoding="utf-8") as file:
    for line in file:
        text = line.strip()
        if not text:
            continue
        try:
            total += int(text)
        except ValueError:
            print("مقدار نامعتبر:", text)
print("مجموع:", total)

# خواندن به‌صورت تکه‌تکه برای فایل بزرگ
with open(path, "r", encoding="utf-8") as file:
    chunk = file.read(4)
    while chunk:
        print(repr(chunk))
        chunk = file.read(4)

# خط خواندن امن تا پایان فایل
with open(path, "r", encoding="utf-8") as file:
    while True:
        line = file.readline()
        if line == "":
            break
        print("خط:", line.rstrip())

# مدیریت خطای کدگذاری
with open("bad.txt", "wb") as file:
    file.write(b"\\xff\\xfe")

try:
    Path("bad.txt").read_text(encoding="utf-8")
except (UnicodeDecodeError, FileNotFoundError) as error:
    print("خطای خواندن:", type(error).__name__)`
        },
        tip: 'برای فایل‌های بزرگ به‌جای readlines از پیمایش مستقیم فایل یا بلوک‌های read(n) استفاده کنید و متن خط را پیش از تبدیل به عدد strip و اعتبارسنجی کنید؛ برای فایل فارسی encoding را فراموش نکنید.'
    },
    {
        id: 'py-write-create-files',
        num: '50',
        title: 'Python Write/Create Files',
        group: 'File Handling',
        summary: 'برای نوشتن در فایل‌های متنی از حالت‌های w، a و x استفاده می‌شود و متدهای write و writelines داده را می‌نویسند. انتخاب درست حالت، تعیین encoding و بستن صحیح فایل از گم‌شدن یا خراب‌شدن داده جلوگیری می‌کند.',
        points: [
            'حالت "w": اگر فایل وجود داشته باشد محتوای آن را کاملاً پاک و از ابتدا می‌نویسد، اگر نباشد فایل را می‌سازد؛ بنابراین برای فایل‌های مهم باید با احتیاط استفاده شود.',
            'حالت "a": فایل را برای افزودن باز می‌کند و در صورت نبودن آن فایل را می‌سازد؛ نوشته‌ها به انتهای محتوای فعلی اضافه می‌شوند.',
            'حالت "x": فقط اگر فایل وجود نداشته باشد آن را برای نوشتن می‌سازد و در صورت وجود فایل خطای FileExistsError می‌دهد؛ برای جلوگیری از بازنویسی تصادفی مناسب است.',
            'متد write(text) یک رشته را می‌نویسد و تعداد کاراکترهای نوشته‌شده را برمی‌گرداند؛ اگر بخواهید هر مورد در خط جدید باشد باید \\n را خودتان اضافه کنید.',
            'متد writelines(iterable) چند رشته را پشت‌سرهم می‌نویسد و کاراکتر جدیدخط را خودکار اضافه نمی‌کند؛ بنابراین باید انتهای خطوط \\n داشته باشد.',
            'هر دو تابع فقط رشته (در حالت متنی) می‌پذیرند؛ برای نوشتن عدد یا شیء ابتدا آن را با str() یا json.dumps()/csv.writer تبدیل کنید.',
            'بافر و flush: نوشته‌ها ممکن است تا زمان بسته‌شدن فایل در بافر بمانند؛ با with فایل خودکار بسته و تخلیه می‌شود. در صورت نیاز فوری به ذخیره‌سازی می‌توان flush() یا os.fsync() کرد.',
            'encoding="utf-8" را همیشه صریح تعیین کنید تا متن فارسی در همهٔ سیستم‌ها یکسان نوشته شود؛ در حالت دودویی از "wb" و bytes استفاده کنید.',
            'نوشتن فایل اتمیک و ایمن: برای فایل‌های پیکربندی یا مهم، ابتدا در فایل موقت بنویسید و سپس جایگزین کنید تا در صورت قطع برق یا خطا، نسخهٔ نیمه‌کارهٔ فایل اصلی باقی نماند (با پشتیبان‌گیری یا tempfile/replace).',
            'برای داده‌های ساخت‌یافته از فرمت مناسب استفاده کنید: JSON با json.dump، CSV با csv.writer و فایل متنی خط‌محور برای گزارش‌ها؛ فرمت و encoding را در مستندات پروژه ثبت کنید.'
        ],
        table: {
            headers: ['حالت', 'ساخت فایل؟', 'نوشتن', 'رفع خطر'],
            rows: [
                ['w', 'بله', 'بازنویسی کامل', 'پاک‌شدن محتوای قبلی'],
                ['a', 'بله', 'افزودن به انتها', 'تکرار داده'],
                ['x', 'بله', 'نوشتن فایل جدید', 'FileExistsError در صورت وجود'],
                ['wb', 'بله', 'نوشتن bytes', 'داده دودویی'],
                ['w+', 'بله', 'خواندن و نوشتن', 'پاک‌شدن محتوا'],
                ['a+', 'بله', 'خواندن و افزودن', 'نقطهٔ خواندن در ابتدا'],
                ['writelines', '—', 'نوشتن چند رشته', '\\n خودکار نیست'],
                ['flush', '—', 'تخلیهٔ بافر', 'فایل باز می‌ماند']
            ]
        },
        code: {
            caption: 'ساخت فایل، نوشتن و افزودن داده',
            lang: 'python',
            source: `from pathlib import Path

path = Path("report.txt")

with open(path, "w", encoding="utf-8") as file:
    written = file.write("گزارش فروش\\n")
    file.write("---------------\\n")
    file.writelines(["کالا: Laptop\\n", "کالا: Mouse\\n"])
    print("تعداد کاراکتر نوشته‌شده:", written)

with open(path, "a", encoding="utf-8") as file:
    file.write("پایان گزارش\\n")

with open(path, "r", encoding="utf-8") as file:
    print(file.read())

# ساخت فایل جدید فقط در صورت نبودن
new_path = Path("new-file.txt")
try:
    with open(new_path, "x", encoding="utf-8") as file:
        file.write("فایل تازه ایجاد شد")
    print("فایل ساخته شد.")
except FileExistsError:
    print("فایل از قبل وجود دارد.")

print(new_path.read_text(encoding="utf-8"))

# میان‌بر pathlib
Path("summary.txt").write_text("خلاصهٔ گزارش", encoding="utf-8")
print(Path("summary.txt").read_text(encoding="utf-8"))`
        },
        extra: {
            caption: 'نوشتن چندخطی، JSON و باینری',
            lang: 'python',
            source: `import json
from pathlib import Path

lines = ["خط یک", "خط دو", "خط سه"]
with open("lines.txt", "w", encoding="utf-8") as file:
    file.writelines(f"{line}\\n" for line in lines)
print("طول فایل:", Path("lines.txt").stat().st_size)

data = {"name": "Ali", "scores": [18, 20, 17]}
with open("data.json", "w", encoding="utf-8") as file:
    json.dump(data, file, ensure_ascii=False, indent=2)
print("JSON ذخیره شد.")

with open("data.json", "r", encoding="utf-8") as file:
    loaded = json.load(file)
print(loaded["name"])

raw = bytes([10, 20, 30, 40])
with open("sample.bin", "wb") as file:
    file.write(raw)
with open("sample.bin", "rb") as file:
    print(list(file.read()))

# نوشتن در فایل موقت و سپس جایگزینی ساده (الگوی پیشنهادی برای فایل‌های مهم)
temp = Path("config.tmp")
target = Path("config.txt")
temp.write_text("debug=false\\n", encoding="utf-8")
temp.replace(target)
print(target.read_text(encoding="utf-8"))`
        },
        tip: 'برای جلوگیری از بازنویسی تصادفی تا حد امکان از حالت x یا نوشتن در فایل موقت و سپس replace استفاده کنید؛ متن‌ها را با encoding="utf-8" بنویسید و انتهای خطوط writelines را فراموش نکنید.'
    },
    {
        id: 'py-delete-files',
        num: '51',
        title: 'Python Delete Files',
        group: 'File Handling',
        summary: 'حذف فایل و پوشه در پایتون با ماژول‌های os، shutil و pathlib انجام می‌شود. حذف در بسیاری از سیستم‌ها به سطل بازیافت نمی‌رود و بازگشت‌ناپذیر است، بنابراین بررسی وجود مسیر، نوع آن و داشتن دسترسی پیش از حذف ضروری است.',
        points: [
            'حذف فایل با os.remove(path) یا Path(path).unlink() انجام می‌شود؛ اگر فایل وجود نداشته باشد FileNotFoundError و اگر مسیر پوشه باشد IsADirectoryError یا PermissionError رخ می‌دهد.',
            'پیش از حذف، وجود و نوع مسیر را بررسی کنید: os.path.exists/isfile/isdir یا Path.exists()/is_file()/is_dir()؛ این کار از حذف اشتباه یا خطای غیرمنتظره جلوگیری می‌کند.',
            'unlink(missing_ok=True) در پایتون ۳.۸+ به‌جای بررسی وجود فایل، خطای نبود فایل را نادیده می‌گیرد؛ همچنان باید مطمئن شوید مسیر هدف درست است.',
            'حذف پوشهٔ خالی با os.rmdir(path) یا Path(path).rmdir() انجام می‌شود؛ اگر پوشه خالی نباشد OSError (مثلاً OSError: Directory not empty) می‌دهد.',
            'حذف پوشهٔ محتوا‌دار با shutil.rmtree(path) انجام می‌شود که همهٔ فایل‌ها و زیرپوشه‌های آن را به‌صورت بازگشتی حذف می‌کند؛ این عملیات بسیار مخرب است و باید با مسیر تأییدشده و پشتیبان‌گیری انجام شود.',
            'برای حذف محتوای یک پوشه بدون حذف خود پوشه، می‌توان روی اعضای آن پیمایش کرد و بر اساس نوع فایل/پوشه unlink یا rmtree زد، یا از pathlib با بررسی مسیر استفاده کرد.',
            'خطاهای رایج: PermissionError به‌دلیل باز بودن فایل توسط برنامهٔ دیگر یا نبود دسترسی، FileNotFoundError، IsADirectoryError و OSError در پوشهٔ غیرخالی؛ آن‌ها را با try/except مدیریت کنید.',
            'حذف فایل‌های موقت: می‌توان از tempfile یا با بلاک finally فایل‌های موقت را پاک کرد؛ در برنامه‌های سرویس‌دهنده حذف خودکار فایل‌های قدیمی را با احتیاط و بر اساس قواعد مشخص انجام دهید.',
            'امنیت و ایمنی: هرگز مسیر حذف را مستقیماً از ورودی نامعتمد کاربر بدون اعتبارسنجی و محدودسازی به پوشهٔ مجاز نگیرید؛ جلوی path traversal مثل ../.. را بگیرید و عملیات حذف را لاگ کنید.',
            'در ویندوز، حذف فایل‌های باز یا فقط‌خواندنی ممکن است نیاز به تغییر دسترسی داشته باشد؛ shutil.rmtree با onerror/onexc قابل سفارشی‌سازی است و فایل‌های read-only را می‌توان قبل از حذف قابل‌نوشتن کرد.'
        ],
        table: {
            headers: ['عملیات', 'تابع os/shutil', 'معادل pathlib', 'نکته'],
            rows: [
                ['حذف فایل', 'os.remove(path)', 'Path.unlink()', 'فایل باید وجود داشته باشد'],
                ['حذف فایل بی‌خطا', '—', 'Path.unlink(missing_ok=True)', 'خطای نبود فایل نادیده'],
                ['حذف پوشه خالی', 'os.rmdir(path)', 'Path.rmdir()', 'باید خالی باشد'],
                ['حذف پوشه با محتوا', 'shutil.rmtree(path)', '—', 'بازگشتی و خطرناک'],
                ['تغییر نام/جابه‌جایی', 'os.rename(src, dst)', 'Path.rename(dst)', 'برای جایگزینی replace'],
                ['بررسی وجود', 'os.path.exists(path)', 'Path.exists()', 'پیش از حذف'],
                ['بررسی فایل بودن', 'os.path.isfile(path)', 'Path.is_file()', 'جلوگیری از حذف پوشه'],
                ['بررسی پوشه بودن', 'os.path.isdir(path)', 'Path.is_dir()', 'تشخیص نوع مسیر']
            ]
        },
        code: {
            caption: 'حذف امن فایل با بررسی وجود و مدیریت خطا',
            lang: 'python',
            source: `import os
from pathlib import Path

file_path = Path("temporary.txt")
file_path.write_text("محتوای موقت", encoding="utf-8")

if file_path.exists() and file_path.is_file():
    try:
        file_path.unlink()
        print("فایل حذف شد.")
    except PermissionError:
        print("فایل در حال استفاده است یا دسترسی نداریم.")
    except OSError as error:
        print("خطا در حذف:", error)
else:
    print("فایل وجود ندارد.")

# حذف با missing_ok (پایتون 3.8+)
file_path.unlink(missing_ok=True)

# حذف پوشهٔ خالی
empty_dir = Path("empty-folder")
empty_dir.mkdir(exist_ok=True)
try:
    empty_dir.rmdir()
    print("پوشهٔ خالی حذف شد.")
except OSError as error:
    print("حذف پوشه ممکن نشد:", error)

# بررسی وجود با os
legacy_path = "legacy.txt"
if os.path.exists(legacy_path):
    os.remove(legacy_path)
else:
    print("مسیر قدیمی وجود ندارد.")`
        },
        extra: {
            caption: 'حذف پوشهٔ دارای محتوا، فیلتر پوشهٔ امن و پاک‌سازی موقت',
            lang: 'python',
            source: `import shutil
import tempfile
from pathlib import Path

base = Path(tempfile.mkdtemp(prefix="cleanup-"))
(base / "a.txt").write_text("a", encoding="utf-8")
sub = base / "logs"
sub.mkdir()
(sub / "app.log").write_text("log", encoding="utf-8")

print("قبل از حذف:", sorted(p.name for p in base.rglob("*")))

# تابع حذف با محدودسازی به پوشهٔ مجاز
def safe_rmtree(target: Path, allowed_root: Path) -> None:
    target = target.resolve()
    allowed_root = allowed_root.resolve()
    if target == allowed_root or allowed_root not in target.parents:
        raise ValueError("مسیر خارج از محدودهٔ مجاز است")
    if target.exists():
        if target.is_dir():
            shutil.rmtree(target)
        else:
            target.unlink()

safe_rmtree(sub, base)
print("پس از حذف زیرپوشه:", sorted(p.name for p in base.rglob("*")))

# پاک‌سازی کل پوشهٔ موقت
safe_rmtree(base, base.parent)
print("پوشهٔ موقت حذف شد:", not base.exists())

# نمایش خطای حذف پوشهٔ غیرخالی
non_empty = Path(tempfile.mkdtemp(prefix="nonempty-"))
(non_empty / "file.txt").write_text("x", encoding="utf-8")
try:
    non_empty.rmdir()
except OSError as error:
    print("پوشه خالی نیست:", type(error).__name__)
finally:
    shutil.rmtree(non_empty)`
        },
        tip: 'قبل از حذف، وجود و نوع مسیر را بررسی کنید و هرگز مسیر ورودی کاربر را بدون محدودکردن به پوشهٔ مجاز به حذف نسپارید؛ shutil.rmtree قابل بازگشت نیست، پس برای فایل‌های مهم ابتدا پشتیبان بگیرید.'
    }
);
