COURSE_LESSONS.push(
    {
        id: 'py-if-else',
        num: '19',
        title: 'Python If...Else',
        group: 'Conditions and Loops',
        summary: 'دستورهای شرطی به برنامه اجازه می‌دهند بر اساس درستی یک شرط مسیر متفاوتی را اجرا کند. پایتون از if، elif و else به‌همراه عملگرهای منطقی، شرط‌های تودرتو، شکل کوتاه (Ternary) و دستور pass پشتیبانی می‌کند.',
        points: [
            'ساختار if: دستور if CONDITION: پس از دو نقطه، بدنهٔ تو‌رفته اجرا می‌شود اگر شرط True باشد. در پایتون پرانتز اجباری نیست و تو رفتگی بخشی از نحو است.',
            'دستور elif برای بررسی شرط‌های اضافی استفاده می‌شود و فقط اولین شرط درست اجرا می‌شود؛ می‌توان چند elif پشت‌سرهم نوشت.',
            'دستور else در صورت غلط بودن همهٔ شرط‌های قبلی اجرا می‌شود، شرط نمی‌گیرد و باید آخرین بخش زنجیره باشد؛ وجود else اختیاری است.',
            'شکل کوتاه (Ternary/Shorthand If): value = "قبول" if score >= 10 else "رد"؛ همچنین می‌توان دستور ساده را در یک خط نوشت: if score >= 10: print("قبول").',
            'در شرط‌ها می‌توان از عملگرهای منطقی and (هر دو درست)، or (حداقل یکی درست) و not (نقیض) استفاده کرد؛ پرانتزها اولویت را روشن می‌کنند.',
            'شرط‌های تودرتو (Nested If): یک if می‌تواند داخل بلوک if دیگر قرار بگیرد؛ تو رفتگی هر سطح باید دقیق باشد. در صورت زیاد شدن سطوح، ترکیب شرط‌ها یا استخراج تابع بهتر است.',
            'دستور pass یک دستور خالی است که هیچ کاری انجام نمی‌دهد و به‌عنوان نگهدارندهٔ محل (Placeholder) استفاده می‌شود؛ مثلاً وقتی بدنهٔ شرط هنوز نوشته نشده اما نحو باید کامل باشد.',
            'شرط می‌تواند هر عبارت با ارزیابی درست/غلط باشد: مقدارهای غیرصفر، رشته‌های غیرخالی و مجموعه‌های غیرخالی درست محسوب می‌شوند؛ برابری با == و هویت با is سنجیده می‌شود.',
            'ارزیابی کوتاه‌مدت (Short-circuit): در A and B اگر A غلط باشد B اجرا نمی‌شود و در A or B اگر A درست باشد B بررسی نمی‌شود؛ این ویژگی برای بررسی ایمن مثل if user and user.active کاربرد دارد.'
        ],
        table: {
            headers: ['دستور', 'نقش', 'نمونه'],
            rows: [
                ['if', 'بررسی شرط اصلی', 'if age >= 18:'],
                ['elif', 'بررسی شرط‌های بعدی', 'elif age >= 13:'],
                ['else', 'حالت پیش‌فرض', 'else:'],
                ['Ternary', 'انتخاب یک مقدار در یک خط', 'x = 1 if flag else 0'],
                ['and / or / not', 'ترکیب یا نقیض شرط‌ها', 'if age > 0 and age < 120:'],
                ['Nested If', 'شرط داخل شرط', 'if user:\n    if user.active:'],
                ['pass', 'بدنهٔ خالی موقت', 'if ready:\n    pass'],
                ['یک‌خطی', 'اجرای ساده بدون بدنهٔ چندخطی', 'if done: print("ok")']
            ]
        },
        code: {
            caption: 'زنجیرهٔ if / elif / else و عملگرهای منطقی',
            lang: 'python',
            source: `score = 17

if score >= 18:
    print("عالی")
elif score >= 14:
    print("خوب")
elif score >= 10:
    print("قابل قبول")
else:
    print("نیاز به تلاش بیشتر")

age = 20
has_ticket = True
if age >= 18 and has_ticket:
    print("ورود مجاز است")

if not has_ticket:
    print("ابتدا بلیت تهیه کنید")`
        },
        extra: {
            caption: 'شرط کوتاه، شرط تودرتو و pass',
            lang: 'python',
            source: `score = 15
status = "قبول" if score >= 10 else "رد"
print(status)

is_admin = False
is_owner = True
if is_admin or is_owner:
    print("دسترسی مدیریتی")

temperature = 38
if temperature > 37:
    if temperature > 40:
        print("تب بسیار بالا")
    else:
        print("تب دارد")
else:
    print("دمای بدن نرمال است")

# pass برای نوشتن بدنهٔ موقت
todo_ready = False
if todo_ready:
    pass  # بعداً تکمیل می‌شود
else:
    print("هنوز آماده نیست")`
        },
        tip: 'شرط‌های تودرتو و زنجیره‌های بلند elif را با تابع یا دیکشنری نگاشت ساده کنید؛ همچنین در شرط‌های دسترسی از if user and user.active استفاده کنید تا از خطای None جلوگیری شود.'
    },
    {
        id: 'py-match',
        num: '20',
        title: 'Python Match',
        group: 'Conditions and Loops',
        summary: 'دستور match/case از پایتون ۳.۱۰ الگومطابقی ساختاری را فراهم می‌کند: یک مقدار را با چند الگو مقایسه می‌کنید و اولین الگوی منطبق اجرا می‌شود. این دستور جایگزین خواناتر زنجیره‌های طولانی if/elif برای مقادیر و ساختارها است.',
        points: [
            'ساختار پایه: match subject: و سپس case pattern: با بدنهٔ تورفته؛ الگوی case _ همه‌چیز را می‌گیرد و مانند else عمل می‌کند.',
            'الگوها: مقدار ثابت، چند مقدار با | (OR)، الگوی دنباله مثل [a, b]، الگوی دیکشنری مثل {"name": name}، الگوی کلاس و guard با if بعد از الگو.',
            'نام‌گذاری و unpack: الگو می‌تواند مقدارها را در متغیرها باز کند؛ مثل case [x, y] یا case {"x": x, "y": y} و سپس در بدنه استفاده کند.',
            'نکته: match برابری مقدار را بررسی می‌کند نه هویت؛ case _ همیشه منطبق می‌شود و باید آخرین case باشد؛ برای بازه‌ها از guard مثل case n if n > 10 استفاده کنید.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['match/case', 'الگومطابقی ساختاری', 'پایتون ۳.۱۰+'],
                ['case _', 'الگوی پیش‌فرض', 'مانند else'],
                ['الگوی OR', 'case 1 | 2:', 'چند مقدار'],
                ['الگوی دنباله', 'case [first, *rest]:', 'باز کردن لیست'],
                ['Guard', 'case n if n > 0:', 'شرط اضافه']
            ]
        },
        code: {
            caption: 'match ساده روی وضعیت سفارش',
            lang: 'python',
            source: `def describe_status(status):
    match status:
        case "pending":
            return "در انتظار پردازش"
        case "paid" | "completed":
            return "پرداخت‌شده"
        case "cancelled":
            return "لغو شده"
        case _:
            return "وضعیت ناشناخته"

for status in ["pending", "paid", "cancelled", "unknown"]:
    print(status, "->", describe_status(status))`
        },
        extra: {
            caption: 'الگوی دنباله، دیکشنری و guard',
            lang: 'python',
            source: `def handle_command(command):
    match command.split():
        case ["go", direction]:
            return f"حرکت به {direction}"
        case ["pick", *items]:
            return f"برداشتن: {', '.join(items)}"
        case ["repeat", count, text] if count.isdigit():
            return " ".join([text] * int(count))
        case _:
            return "دستور نامعتبر"

print(handle_command("go north"))
print(handle_command("pick book pen"))
print(handle_command("repeat 3 hi"))
print(handle_command("unknown"))

point = {"x": 4, "y": 7}
match point:
    case {"x": x, "y": y}:
        print(f"نقطه: ({x}, {y})")`
        },
        tip: 'match را برای مقادیر و ساختارهای گسسته به کار ببرید؛ برای بازه‌های عددی یا منطق پیچیده، if/elif یا guard خواناتر است.'
    },
    {
        id: 'py-while-loops',
        num: '21',
        title: 'Python While Loops',
        group: 'Conditions and Loops',
        summary: 'حلقهٔ while تا زمانی که شرط آن برقرار باشد دستورهای بدنه را تکرار می‌کند. برای کنترل اجرا می‌توان از break و continue استفاده کرد و بخش else پس از پایان عادی حلقه اجرا می‌شود.',
        points: [
            'ساختار while CONDITION: بدنه تا وقتی شرط True است اجرا می‌شود. باید متغیر شرط در بدنه تغییر کند، وگرنه حلقهٔ بی‌پایان رخ می‌دهد.',
            'الگوی رایج شمارنده: تعریف i = 0 قبل از حلقه، افزایش i += 1 در بدنه و شرط i < n. اگر شرط از ابتدا غلط باشد بدنه هرگز اجرا نمی‌شود.',
            'دستور break حلقه را فوراً تمام می‌کند و اجرای برنامه از اولین دستور بعد از حلقه ادامه می‌یابد؛ در حلقه‌های تودرتو فقط از داخلی‌ترین حلقه خارج می‌شود.',
            'دستور continue از تکرار جاری صرف‌نظر می‌کند و به ارزیابی دوبارهٔ شرط while می‌رود؛ برای جلوگیری از حلقهٔ بی‌پایان، متغیر شمارنده را پیش از continue به‌روزرسانی کنید.',
            'بخش else در while پس از پایان طبیعی حلقه (یعنی وقتی شرط False شود) اجرا می‌شود؛ اگر حلقه با break خارج شود، else اجرا نمی‌شود.',
            'الگوی while True همراه break برای حلقه‌های نامعلوم مانند دریافت ورودی تا رسیدن به مقدار درست رایج است؛ شرط خروج را داخل حلقه مشخص کنید.',
            'برای انتظار روی رویداد یا پردازش گام‌به‌گام می‌توان از while استفاده کرد، اما برای پردازش دنباله‌های معلوم معمولاً for خواناتر است.',
            'هنگام کار با لیست در while بهتر است از for استفاده کنید یا در صورت حذف عضو، ایندکس را بعد از pop دوباره تنظیم کنید تا اعضا جا نیفتند.',
            'در پایتون حلقهٔ do...while نداریم؛ اگر بدنه باید حداقل یک بار اجرا شود، از while True و break شرطی استفاده کنید.'
        ],
        table: {
            headers: ['عنصر', 'اثر', 'نکته'],
            rows: [
                ['while condition', 'اجرای بدنه تا برقراری شرط', 'شرط باید در بدنه تغییر کند'],
                ['break', 'خروج فوری از حلقه', 'else اجرا نمی‌شود'],
                ['continue', 'پرش به تکرار بعدی', 'شمارنده را به‌روزرسانی کنید'],
                ['while ... else', 'اجرا پس از پایان طبیعی', 'با break اجرا نمی‌شود'],
                ['while True', 'حلقهٔ نامعلوم تا break', 'شرط خروج روشن باشد'],
                ['شمارنده', 'i += 1', 'جلوگیری از حلقهٔ بی‌پایان'],
                ['رویداد حداقل یک‌بار', 'while True + break', 'جایگزین do...while']
            ]
        },
        code: {
            caption: 'شمارش با while، break و continue',
            lang: 'python',
            source: `count = 1
while count <= 5:
    print("شمارش:", count)
    count += 1

number = 0
while True:
    number += 1
    if number == 3:
        continue
    if number > 5:
        break
    print("عدد:", number)

print("پایان حلقه:", number)`
        },
        extra: {
            caption: 'while...else و ترکیب با ورودی',
            lang: 'python',
            source: `target = 4
attempt = 0

while attempt < 3:
    attempt += 1
    print("تلاش شمارهٔ", attempt)
    if attempt == target:
        print("پیدا شد!")
        break
else:
    print("پس از سه تلاش پیدا نشد.")

# while...else در حالت پایان طبیعی
n = 3
while n > 0:
    print("n =", n)
    n -= 1
else:
    print("حلقه به پایان رسید")

# حذف اعضای یک لیست با while
queue = ["Ali", "Sara", "Reza"]
while queue:
    person = queue.pop()
    print("پردازش:", person)`
        },
        tip: 'برای جلوگیری از حلقهٔ بی‌پایان شرط پایان را صریح بررسی کنید و در صورت نیاز با break خروج را قطعی کنید؛ در حلقهٔ while...else به یاد داشته باشید که break بخش else را اجرا نمی‌کند.'
    },
    {
        id: 'py-for-loops',
        num: '22',
        title: 'Python For Loops',
        group: 'Conditions and Loops',
        summary: 'حلقهٔ for برای پیمایش اعضای یک دنباله یا هر شیء قابل تکرار (Iterable) مثل لیست، تاپل، رشته، دیکشنری و range استفاده می‌شود. break، continue، range، else، حلقه‌های تودرتو و pass کنترل کامل اجرای آن را فراهم می‌کنند.',
        points: [
            'ساختار for item in iterable: بدنه را برای هر عضو اجرا می‌کند؛ متغیر حلقه در هر تکرار مقدار عضو بعدی را می‌گیرد و پس از پایان، آخرین مقدار را نگه می‌دارد.',
            'پیمایش رشته: برای for char in "Python": هر کاراکتر به‌ترتیب پیمایش می‌شود؛ می‌توان رشته را برعکس (reversed) یا با ایندکس و range پیمایش کرد.',
            'دستور break از حلقهٔ for خارج می‌شود و در حلقه‌های تودرتو فقط حلقهٔ داخلی را قطع می‌کند؛ برای خروج از هر دو می‌توان از flag یا تابع استفاده کرد.',
            'دستور continue از تکرار جاری صرف‌نظر می‌کند و به عضو بعدی می‌رود؛ در حلقه‌های برای اعضای ناخواسته (مثل اعداد زوج) کاربرد دارد.',
            'تابع range(start, stop, step) دنباله‌ای از اعداد می‌سازد: range(5) یعنی 0 تا 4، range(1, 6) یعنی 1 تا 5 و range(10, 0, -2) اعداد نزولی با گام ۲. مقدار stop شامل نمی‌شود.',
            'بخش else در for پس از پایان طبیعی همهٔ اعضا اجرا می‌شود؛ اگر حلقه با break قطع شود، else اجرا نمی‌شود. این ویژگی برای جستجو و اعلام «پیدا نشد» مناسب است.',
            'حلقه‌های تودرتو: for داخل for برای ترکیب اعضا (مثل جدول ضرب، زوج‌های مختصات یا ماتریس) استفاده می‌شود؛ تعداد کل تکرارها حاصل‌ضرب تعداد اعضای دو حلقه است.',
            'دستور pass بدنهٔ حلقه را خالی نگه می‌دارد و هیچ کاری انجام نمی‌دهد؛ برای نوشتن ساختار موقت حلقه مفید است.',
            'توابع کمکی: enumerate(iterable, start) هم‌زمان ایندکس و مقدار می‌دهد، zip(a, b) چند دنباله را موازی پیمایش می‌کند، reversed() ترتیب را برعکس می‌کند و sorted() نسخهٔ مرتب برمی‌گرداند.',
            'برای پیمایش دیکشنری، for key in d روی کلیدها، d.values() روی مقدارها و d.items() روی جفت کلید-مقدار تکرار می‌کند؛ برای تغییر دیکشنری حین پیمایش از کپی یا لیست جداگانه استفاده کنید.'
        ],
        table: {
            headers: ['الگو', 'کد', 'خروجی/توضیح'],
            rows: [
                ['پیمایش لیست', 'for x in [1, 2, 3]:', '۱ سپس ۲ سپس ۳'],
                ['پیمایش رشته', 'for ch in "abc":', 'a b c'],
                ['range ساده', 'range(4)', '0, 1, 2, 3'],
                ['range با شروع', 'range(2, 6)', '2, 3, 4, 5'],
                ['range با گام', 'range(1, 10, 2)', '1, 3, 5, 7, 9'],
                ['range نزولی', 'range(5, 0, -1)', '5, 4, 3, 2, 1'],
                ['ایندکس و مقدار', 'enumerate(["a", "b"], 1)', '(1, "a"), (2, "b")'],
                ['پیمایش موازی', 'zip([1, 2], ["a", "b"])', '(1, "a"), (2, "b")'],
                ['حلقهٔ تودرتو', 'for i in range(2):\n    for j in range(2):', 'چهار ترکیب'],
                ['for...else', 'for ...:\n    ...\nelse:', 'در پایان بدون break']
            ]
        },
        code: {
            caption: 'پیمایش لیست، رشته و range همراه با break و continue',
            lang: 'python',
            source: `fruits = ["apple", "banana", "cherry"]
for fruit in fruits:
    print(fruit)

for char in "Python":
    print(char, end=" ")
print()

for i in range(1, 6):
    if i == 2:
        continue
    if i == 5:
        break
    print("عدد:", i)

for index, fruit in enumerate(fruits, start=1):
    print(index, fruit)`
        },
        extra: {
            caption: 'for...else، حلقه‌های تودرتو و pass',
            lang: 'python',
            source: `numbers = [3, 7, 11, 15]
target = 11

for number in numbers:
    if number == target:
        print("پیدا شد:", number)
        break
else:
    print("پیدا نشد")

# حلقهٔ تودرتو: جدول ضرب
for i in range(1, 4):
    for j in range(1, 4):
        print(f"{i}*{j}={i * j}", end="  ")
    print()

# پیمایش دیکشنری
scores = {"Ali": 18, "Sara": 20}
for name, score in scores.items():
    print(name, score)

# pass برای بدنهٔ موقت
for _ in range(3):
    pass
print("حلقهٔ خالی تمام شد")

# پیمایش معکوس و موازی
for ch in reversed("abc"):
    print(ch)
for num, letter in zip([1, 2], ["a", "b"]):
    print(num, letter)`
        },
        tip: 'برای شمارش از range و برای دسترسی هم‌زمان به ایندکس و مقدار از enumerate استفاده کنید؛ عضوی که stop در range است هرگز اجرا نمی‌شود و در حلقه‌های تودرتو break فقط داخلی‌ترین حلقه را می‌شکند.'
    },
    {
        id: 'py-range',
        num: '23',
        title: 'Python Range',
        group: 'Conditions and Loops',
        summary: 'range دنباله‌ای تنبل از اعداد صحیح می‌سازد و در حلقه‌ها، لیست‌ها و برش‌ها پرکاربرد است. این تابع مقادیر را یک‌جا در حافظه نمی‌سازد و با شروع، پایان و گام کنترل می‌شود.',
        points: [
            'نحو: range(stop) از ۰ تا stop-1، range(start, stop) از start تا stop-1 و range(start, stop, step) با گام step؛ مقدار stop هرگز شامل نمی‌شود.',
            'گام منفی: range(10, 0, -2) اعداد 10، 8، 6، 4، 2 را می‌دهد؛ در گام منفی start باید بزرگ‌تر از stop باشد و step نمی‌تواند صفر باشد.',
            'ویژگی‌ها: range یک شیء تنبل (Lazy) و قابل تکرار است؛ با len() اندازه، با in بررسی عضویت و با لیست به لیست تبدیل می‌شود.',
            'کاربردها: شمارش با for، پیمایش با ایندکس، ساخت لیست مربع‌ها با list comprehension و برش رشته‌ها یا لیست‌ها با slice(start, stop, step).'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['range(stop)', '۰ تا stop-1', 'range(5) -> 0..4'],
                ['range(start, stop)', 'start تا stop-1', 'range(1, 6) -> 1..5'],
                ['range(start, stop, step)', 'گام دلخواه', 'range(0, 10, 2)'],
                ['گام منفی', 'شمارش نزولی', 'range(5, 0, -1)'],
                ['len(range(...))', 'اندازهٔ دنباله', 'بدون ساخت لیست']
            ]
        },
        code: {
            caption: 'ساخت دنباله‌ها و پیمایش با range',
            lang: 'python',
            source: `print(list(range(5)))
print(list(range(2, 8)))
print(list(range(1, 10, 2)))
print(list(range(10, 0, -2)))
print("تعداد:", len(range(0, 100, 5)))

for i in range(3):
    print(f"تکرار {i + 1}")

total = sum(range(1, 101))
print("جمع ۱ تا ۱۰۰:", total)`
        },
        extra: {
            caption: 'پیمایش با ایندکس و ساخت لیست',
            lang: 'python',
            source: `colors = ["قرمز", "سبز", "آبی", "زرد"]
for index in range(len(colors)):
    print(index, colors[index])

squares = [n * n for n in range(1, 8)]
print("مربع‌ها:", squares)

evens = list(range(0, 21, 2))
print("زوج‌ها:", evens)

text = "Python"
print("برعکس:", text[::-1])
print("هر دو کاراکتر:", text[::2])`
        },
        tip: 'به‌جای range(len(items)) تا حد امکان از enumerate(items) استفاده کنید؛ اگر فقط خود اعضا لازم است for item in items خواناتر است.'
    }
);
