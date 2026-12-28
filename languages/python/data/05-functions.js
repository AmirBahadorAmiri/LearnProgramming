COURSE_LESSONS.push(
    {
        id: 'py-functions',
        num: '24',
        title: 'Python Functions',
        group: 'Functions',
        summary: 'توابع بلوک‌های کد قابل‌استفادهٔ مجدد هستند که با def تعریف می‌شوند، ورودی می‌گیرند و در صورت نیاز مقدار برمی‌گردانند. این درس جامع، آرگومان‌ها، *args و **kwargs، دامنهٔ متغیرها (Scope)، دکوراتورها، lambda، بازگشت (Recursion) و مولدها (Generators) را پوشش می‌دهد.',
        points: [
            'Functions: تعریف تابع با def name(parameters): و بدنهٔ تورفته انجام می‌شود؛ با return مقدار برمی‌گردد و در نبود return مقدار None است. تابع می‌تواند docstring و Type Hint داشته باشد.',
            'Arguments: آرگومان‌های موقعیتی به ترتیب، کلیدواژه‌ای با نام پارامتر و دارای مقدار پیش‌فرض هستند؛ پارامترهای دارای پیش‌فرض باید بعد از بدون پیش‌فرض بیایند و مقدار پیش‌فرض تغییرپذیر مثل لیست ممنوع است (به‌جای آن None بگذارید).',
            '*args / **kwargs: *args هر تعداد آرگومان موقعیتی اضافی را به‌صورت تاپل و **kwargs آرگومان‌های کلیدواژه‌ای اضافی را به‌صورت دیکشنری جمع می‌کند؛ می‌توان آن‌ها را در فراخوانی نیز با * و ** باز کرد.',
            'Scope: پایتون از قاعدهٔ LEGB (Local، Enclosing، Global، Built-in) پیروی می‌کند؛ global متغیر سراسری را تغییر می‌دهد، nonlocal متغیر تابع بیرونی را و انتساب بدون این کلیدواژه‌ها متغیر محلی می‌سازد.',
            'Decorators: دکوراتور تابعی است که تابع دیگری را می‌گیرد و نسخهٔ پوشش‌دادهٔ آن را برمی‌گرداند؛ با @decorator بالای def اعمال می‌شود و برای لاگ، زمان‌سنجی، احراز هویت و کش استفاده می‌شود. از functools.wraps برای حفظ نام و docstring استفاده کنید.',
            'Lambda: lambda arguments: expression تابع بی‌نام یک‌عبارتی می‌سازد؛ برای key در sorted/min/max و map/filter مناسب است اما برای منطق چندخطی، مستندسازی یا نام‌گذاری def خواناتر است.',
            'Recursion: تابع بازگشتی خودش را فراخوانی می‌کند و باید شرط پایان (Base Case) داشته باشد وگرنه RecursionError رخ می‌دهد؛ برای محاسبات تکراری از memoization یا @lru_cache استفاده کنید.',
            'Generators: تابعی که yield دارد به‌جای ساخت کل لیست، مقادیر را تنبل و یکی‌یکی تولید می‌کند؛ حافظهٔ کمتری مصرف می‌کند، با next() یا for پیمایش می‌شود و در pipelineهای داده کاربرد دارد. عبارت مولد (x*x for x in range(10)) نیز وجود دارد.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['Functions', 'def و return', 'بدون return مقدار None'],
                ['Arguments', 'positional / keyword / default', 'پیش‌فرض تغییرپذیر ممنوع'],
                ['*args / **kwargs', 'تاپل / دیکشنری آرگومان‌های اضافه', 'انعطاف در امضای تابع'],
                ['Scope', 'LEGB و global/nonlocal', 'جلوگیری از UnboundLocalError'],
                ['Decorators', '@decorator', 'functools.wraps'],
                ['Lambda', 'lambda x: x * 2', 'فقط یک عبارت'],
                ['Recursion', 'شرط پایان + فراخوانی خود', 'lru_cache برای کارایی'],
                ['Generators', 'yield', 'ارزیابی تنبل و مصرف کم حافظه']
            ]
        },
        code: {
            caption: 'توابع، آرگومان‌ها، *args/**kwargs و return چندگانه',
            lang: 'python',
            source: `def greet(name, greeting="سلام"):
    return f"{greeting}، {name}!"

def total(*numbers):
    return sum(numbers)

def profile(**info):
    return ", ".join(f"{key}={value}" for key, value in info.items())

def min_max(numbers):
    return min(numbers), max(numbers)

print(greet("سارا"))
print(greet("علی", greeting="درود"))
print("جمع:", total(1, 2, 3, 4, 5))
print(profile(name="مریم", age=24, city="تهران"))

low, high = min_max([7, 2, 9, 4])
print("کمینه و بیشینه:", low, high)`
        },
        extra: {
            caption: 'Scope، Decorator، Lambda، Recursion و Generator',
            lang: 'python',
            source: `import functools

counter = 0

def bump():
    global counter
    counter += 1

def make_counter():
    count = 0
    def increment():
        nonlocal count
        count += 1
        return count
    return increment

def logged(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        print("فراخوانی:", func.__name__)
        return func(*args, **kwargs)
    return wrapper

@logged
def add(a, b):
    return a + b

def factorial(n):
    return 1 if n <= 1 else n * factorial(n - 1)

def fibonacci(limit):
    a, b = 0, 1
    while a <= limit:
        yield a
        a, b = b, a + b

bump(); bump()
print("counter:", counter)
inc = make_counter()
print("increment:", inc(), inc())
print("add:", add(3, 4))
print("lambda:", (lambda x: x * x)(6))
print(sorted(["Python", "Go", "JavaScript"], key=lambda value: len(value)))
print("factorial(5):", factorial(5))
print("fibonacci:", list(fibonacci(50)))`
        },
        tip: 'برای منطق چندخطی، مستندسازی و تست از def استفاده کنید و lambda را برای عبارت‌های کوتاه نگه دارید؛ در دکوراتورها همیشه functools.wraps را به کار ببرید.'
    }
);
