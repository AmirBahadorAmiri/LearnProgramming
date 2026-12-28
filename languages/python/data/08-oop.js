COURSE_LESSONS.push(
    {
        id: 'py-oop',
        num: '37',
        title: 'Python OOP',
        group: 'Object-Oriented Programming',
        summary: 'برنامه‌نویسی شیءگرا (OOP) مدل‌سازی برنامه با کلاس‌ها و شیءها است؛ کلاس نقشهٔ ساختار و رفتار و شیء نمونه‌ای از آن با داده و متدهای خودش است. اصول اصلی OOP شامل کپسوله‌سازی، ارث‌بری، چندریختی و انتزاع است.',
        points: [
            'کلاس و شیء: کلاس با class Name: تعریف می‌شود و شیء با فراخوانی سازندهٔ کلاس ساخته می‌شود؛ هر شیء دارای حالت (ویژگی‌ها) و رفتار (متدها) مستقل است.',
            'چهار ستون OOP: کپسوله‌سازی (مخفی‌کردن جزئیات)، ارث‌بری (استفادهٔ مجدد از کلاس والد)، چندریختی (رفتار یکسان با پیاده‌سازی‌های متفاوت) و انتزاع (نمایش ویژگی‌های مهم و پنهان‌کردن جزئیات).',
            'اجزای کلاس: __init__ برای مقداردهی اولیه، self برای ارجاع به نمونهٔ جاری، متدهای نمونه (instance methods)، متدهای کلاس (@classmethod)، متدهای استاتیک (@staticmethod) و ویژگی‌ها (@property).',
            'نکات طراحی: هر کلاس یک مسئولیت اصلی داشته باشد، از اعضای عمومی غیرضروری پرهیز کنید و برای رفتار وابسته به نوع از ارث‌بری یا ترکیب (Composition) درست استفاده کنید؛ ذخیرهٔ حالت در ویژگی‌های نمونه و مستندسازی متدها به نگهداری کمک می‌کند.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['Class', 'نقشهٔ ساخت شیء', 'class User:'],
                ['Object', 'نمونهٔ ساخته‌شده', 'user = User(...)'],
                ['Encapsulation', 'مخفی‌کردن جزئیات', 'ویژگی‌های خصوصی و متدها'],
                ['Inheritance', 'استفادهٔ مجدد', 'class Admin(User):'],
                ['Polymorphism', 'رفتار یکسان', 'بازنویسی متدها'],
                ['Abstraction', 'نمایش جنبه‌های مهم', 'ABC و @abstractmethod']
            ]
        },
        code: {
            caption: 'تعریف کلاس و ساخت شیء',
            lang: 'python',
            source: `class BankAccount:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self.balance = balance

    def deposit(self, amount):
        if amount <= 0:
            raise ValueError("مبلغ باید مثبت باشد")
        self.balance += amount
        return self.balance

    def withdraw(self, amount):
        if amount > self.balance:
            raise ValueError("موجودی کافی نیست")
        self.balance -= amount
        return self.balance

    def __str__(self):
        return f"{self.owner}: {self.balance:,} ریال"

account = BankAccount("سارا", 500_000)
print(account.deposit(150_000))
print(account.withdraw(200_000))
print(account)`
        },
        extra: {
            caption: 'چند شیء مستقل و ترکیب',
            lang: 'python',
            source: `class Engine:
    def __init__(self, horsepower):
        self.horsepower = horsepower

    def start(self):
        return f"موتور {self.horsepower} اسب بخار روشن شد"

class Car:
    def __init__(self, model, engine):
        self.model = model
        self.engine = engine

    def start(self):
        return f"{self.model}: {self.engine.start()}"

first = Car("PARS", Engine(120))
second = Car("Dena", Engine(150))
print(first.start())
print(second.start())
print("موتورها متفاوت‌اند؟", first.engine is not second.engine)`
        },
        tip: 'قبل از ساخت کلاس‌های پیچیده، مسئولیت‌های آن را روشن کنید؛ ترکیب (has-a) را زمانی که رابطهٔ «داشتن» وجود دارد به ارث‌بری (is-a) ترجیح دهید.'
    },
    {
        id: 'py-classes-objects',
        num: '38',
        title: 'Python Classes/Objects',
        group: 'Object-Oriented Programming',
        summary: 'کلاس‌ها قالب ساخت اشیا هستند و شیء نمونه‌ای از کلاس با داده‌ها (ویژگی‌ها) و رفتارها (متدها) است. در پایتون __init__ سازندهٔ شیء، self ارجاع به نمونه، ویژگی‌های کلاس و متدهای کلاس/استاتیک و متدهای جادویی (Magic Methods) ستون‌های برنامه‌نویسی شیءگرا هستند.',
        points: [
            'تعریف کلاس با class ClassName: انجام می‌شود. با فراخوانی ClassName() نمونه (Object) ساخته می‌شود و نام‌گذاری کلاس‌ها طبق PEP 8 با PascalCase است.',
            'متد __init__(self, ...) سازندهٔ کلاس است و هنگام ساخت نمونه به‌طور خودکار اجرا می‌شود؛ در آن ویژگی‌های نمونه مثل self.name = name مقداردهی می‌شوند.',
            'پارامتر self اولین پارامتر متدهای نمونه است و به خود شیء اشاره می‌کند؛ پایتون هنگام فراخوانی obj.method() شیء را خودکار برای self می‌فرستد و نیازی به پاس دادن دستی آن نیست.',
            'ویژگی‌های نمونه از طریق self ساخته می‌شوند و برای هر شیء جدا هستند؛ ویژگی‌های کلاس (Class Attributes) مستقیماً داخل بدنهٔ کلاس تعریف می‌شوند و بین همهٔ نمونه‌ها مشترک‌اند.',
            'متدهای نمونه با self کار می‌کنند؛ متد کلاس با @classmethod تعریف می‌شود و پارامتر cls کلاس را دریافت می‌کند و معمولاً برای سازنده‌های جایگزین یا تغییر وضعیت کلاس به کار می‌رود؛ متد استاتیک با @staticmethod تعریف می‌شود و نه self می‌گیرد و نه cls.',
            'خاصیت (Property) با @property تعریف می‌شود و شبیه ویژگی قابل خواندن از بیرون عمل می‌کند، اما پشت صحنه یک متد اجرا می‌شود؛ با نام.setter می‌توان مقداردهی را کنترل و اعتبارسنجی کرد.',
            'متدهای جادویی (Dunder) با دو زیرخط شروع و تمام می‌شوند و رفتار شیء را برای عملیات‌های داخلی پایتون تغییر می‌دهند: __str__ برای نمایش خوانا، __repr__ برای نمایش قابل بازسازی و عیب‌یابی، __eq__ برای برابری، __add__ برای جمع، __len__ برای طول، __lt__ برای کوچک‌تر بودن، __contains__ برای in و __call__ برای فراخوانی شیء مانند تابع.',
            'متدهای جادویی باید مقدار مناسب برگردانند و در صورت عدم پشتیبانی از نوع دیگر، NotImplemented را از مقایسه‌ها برگردانند تا پایتون فرصت امتحان طرف مقابل را داشته باشد.',
            'ساختار اصولی یک کلاس: نام‌گذاری معنادار، مقداردهی همهٔ ویژگی‌ها در __init__، پیاده‌سازی __repr__ برای اشکال‌زدایی و __str__ برای نمایش کاربر، و پرهیز از تغییر مستقیم وضعیت از بیرون.',
            'برای کلاس‌های داده‌ای ساده می‌توان از @dataclass (پایتون ۳.۷+) استفاده کرد که __init__، __repr__ و __eq__ را خودکار می‌سازد؛ برای منطق‌های پیچیده‌تر کلاس معمولی مناسب‌تر است.'
        ],
        table: {
            headers: ['ابزار', 'نحو', 'کاربرد'],
            rows: [
                ['ساخت نمونه', 'obj = Product("Laptop", 1000)', 'فراخوانی کلاس'],
                ['سازنده', 'def __init__(self, name):', 'مقداردهی اولیه'],
                ['ویژگی نمونه', 'self.name = name', 'دادهٔ مخصوص شیء'],
                ['ویژگی کلاس', 'store = "فروشگاه"', 'مشترک بین نمونه‌ها'],
                ['متد نمونه', 'def price_with_tax(self):', 'دسترسی به self'],
                ['classmethod', '@classmethod\ndef total(cls):', 'دسترسی به cls'],
                ['staticmethod', '@staticmethod\ndef info():', 'تابع کمکی بدون self/cls'],
                ['property', '@property\ndef label(self):', 'ویژگی محاسباتی'],
                ['__str__', 'str(obj)', 'نمایش خوانا'],
                ['__repr__', 'repr(obj)', 'نمایش عیب‌یابی'],
                ['__eq__', 'obj1 == obj2', 'مقایسهٔ برابری'],
                ['__add__', 'obj1 + obj2', 'بارگذاری عملگر'],
                ['__len__', 'len(obj)', 'طول شیء'],
                ['__lt__', 'obj1 < obj2', 'مقایسه'],
                ['__contains__', 'item in obj', 'بررسی عضویت'],
                ['__call__', 'obj(args)', 'فراخوانی شیء']
            ]
        },
        code: {
            caption: 'تعریف کلاس، سازنده، self، ویژگی کلاس و متدها',
            lang: 'python',
            source: `class Product:
    store = "فروشگاه نمونه"   # ویژگی کلاس

    def __init__(self, name, price, stock=0):
        self.name = name
        self.price = price
        self.stock = stock

    @property
    def label(self):
        return f"{self.store} - {self.name}"

    def sell(self, quantity=1):
        if quantity > self.stock:
            raise ValueError("موجودی کافی نیست")
        self.stock -= quantity
        return quantity * self.price

    @classmethod
    def from_text(cls, text):
        name, price = text.split(",")
        return cls(name.strip(), int(price))

    @staticmethod
    def format_price(amount):
        return f"{amount:,} تومان"

    def __str__(self):
        return f"{self.name} ({self.price:,} تومان)"

    def __repr__(self):
        return f"Product({self.name!r}, {self.price!r}, stock={self.stock!r})"

    def __eq__(self, other):
        if not isinstance(other, Product):
            return NotImplemented
        return self.name == other.name and self.price == other.price

    def __lt__(self, other):
        return self.price < other.price

    def __add__(self, other):
        return Product(f"{self.name} + {other.name}", self.price + other.price)

    def __len__(self):
        return len(self.name)

    def __contains__(self, item):
        return item in self.name

    def __call__(self, discount=0):
        return round(self.price * (1 - discount), 2)

laptop = Product("Laptop", 45_000_000, 5)
mouse = Product("Mouse", 800_000, 10)

print(laptop)
print(repr(laptop))
print(laptop.label)
print(laptop.sell(2), "موجودی:", laptop.stock)
print(laptop == Product("Laptop", 45_000_000))
print(mouse < laptop)
print(laptop + mouse)
print(len(laptop), "Lab" in laptop)
print(laptop(0.1))

custom = Product.from_text("Keyboard, 1200000")
print(custom, Product.format_price(custom.price))`
        },
        extra: {
            caption: 'ویژگی کلاس، شمارنده و دسترسی به متدهای کلاس/استاتیک',
            lang: 'python',
            source: `class Counter:
    count = 0

    def __init__(self, name):
        self.name = name
        Counter.count += 1

    @classmethod
    def total(cls):
        return cls.count

    @classmethod
    def create(cls, name):
        return cls(name)

    @staticmethod
    def describe():
        return "شمارنده‌ای برای نمونه‌سازی اشیا"

c1 = Counter("first")
c2 = Counter.create("second")

print(c1.name, c2.name)
print(Counter.total())        # 2
print(Counter.count)          # 2
print(Counter.describe())

print(c1)  # بدون __str__ نمایش پیش‌فرض شیء
print(c1.__dict__)

# بررسی تفاوت ویژگی نمونه و کلاس
c1.count = 99
print(c1.count, Counter.count, c2.count)  # 99 2 2`
        },
        tip: 'ویژگی‌ها را در __init__ مقداردهی کنید، __repr__ را برای عیب‌یابی و __str__ را برای کاربر بنویسید و در متدهای مقایسه‌ای NotImplemented برگردانید تا رفتار پایتون درست بماند.'
    },
    {
        id: 'py-init-method',
        num: '39',
        title: 'Python __init__ Method',
        group: 'Object-Oriented Programming',
        summary: '__init__ سازندهٔ کلاس است و هنگام ساخت شیء به‌طور خودکار اجرا می‌شود تا ویژگی‌های نمونه را مقداردهی کند. این متد مانند سایر متدها self را به‌عنوان اولین پارامتر می‌گیرد و مقدار بازگشتی ندارد.',
        points: [
            'اجرای خودکار: با فراخوانی ClassName(args) پایتون ابتدا شیء را می‌سازد و سپس __init__(self, args) را روی آن اجرا می‌کند؛ نیازی به صدا زدن دستی نیست.',
            'ویژگی‌های نمونه: درون __init__ با self.name = value ویژگی‌های مخصوص هر شیء ساخته می‌شوند؛ مقدارهای پیش‌فرض، اعتبارسنجی ورودی و تبدیل نوع را می‌توان همین‌جا انجام داد.',
            'مقدار پیش‌فرض و خطا: می‌توان برای پارامترها مقدار پیش‌فرض گذاشت؛ برای ورودی نامعتبر مقدار ValueError یا TypeError پرتاب کنید تا شیء نامعتبر ساخته نشود.',
            'نکته: __init__ مقداردهنده است نه سازندهٔ واقعی (سازندهٔ واقعی __new__ است)؛ از کارهای سنگین یا I/O در آن پرهیز کنید و برای ساخت از @classmethod جایگزین استفاده کنید.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['__init__', 'مقداردهی اولیهٔ شیء', 'هنگام ساخت خودکار اجرا می‌شود'],
                ['self', 'ارجاع به نمونه', 'اولین پارامتر متد'],
                ['ویژگی نمونه', 'self.x = x', 'برای هر شیء مستقل است'],
                ['اعتبارسنجی', 'raise ValueError', 'جلوگیری از شیء نامعتبر'],
                ['مقدار پیش‌فرض', 'def __init__(self, x=0)', 'بعد از پارامترهای اجباری']
            ]
        },
        code: {
            caption: 'سازنده با مقداردهی اولیه و اعتبارسنجی',
            lang: 'python',
            source: `class Product:
    def __init__(self, name, price, quantity=1):
        if not name.strip():
            raise ValueError("نام کالا نمی‌تواند خالی باشد")
        if price < 0:
            raise ValueError("قیمت نمی‌تواند منفی باشد")
        self.name = name.strip()
        self.price = price
        self.quantity = quantity

    def total(self):
        return self.price * self.quantity

    def __str__(self):
        return f"{self.name} × {self.quantity} = {self.total():,}"

print(Product("دفتر", 45_000, 3))
try:
    Product("", 1000)
except ValueError as error:
    print("خطا:", error)`
        },
        extra: {
            caption: 'ویژگی‌های مستقل هر نمونه و متد جایگزین',
            lang: 'python',
            source: `class Employee:
    def __init__(self, name, salary):
        self.name = name
        self.salary = salary

    @classmethod
    def from_string(cls, record):
        name, salary = record.split(",")
        return cls(name.strip(), float(salary.strip()))

first = Employee("سارا", 85_000_000)
second = Employee("علی", 70_000_000)
second.salary = 75_000_000
print(first.name, first.salary)
print(second.name, second.salary)
third = Employee.from_string("مریم, 92,000,000".replace(",", "", 1) if False else "مریم, 92000000")
print(third.name, third.salary)`
        },
        tip: 'اعتبارسنجی ورودی را در __init__ انجام دهید تا هیچ شیئی با وضعیت نامعتبر ساخته نشود؛ برای ساخت از رشته یا دیکشنری، کلاس‌متدهای جایگزین (مثل from_dict) تعریف کنید.'
    },
    {
        id: 'py-self-parameter',
        num: '40',
        title: 'Python self Parameter',
        group: 'Object-Oriented Programming',
        summary: 'self اولین پارامتر متدهای نمونه است و به شیئی اشاره می‌کند که متد روی آن فراخوانی شده است. با self به ویژگی‌ها و سایر متدهای همان نمونه دسترسی داریم و پایتون خودش این ارجاع را هنگام فراخوانی می‌فرستد.',
        points: [
            'ارسال خودکار: هنگام تعریف def method(self, x): باید self را بنویسید؛ هنگام فراخوانی obj.method(5) پایتون معادل Class.method(obj, 5) عمل می‌کند و نیازی به پاس دادن دستی self نیست.',
            'دسترسی به اعضا: self.name ویژگی نمونه را می‌خواند یا تغییر می‌دهد و self.other_method() متد دیگری روی همان شیء را صدا می‌زند؛ بدون self متغیر محلی موقت ساخته می‌شود.',
            'نام self یک قرارداد است نه کلیدواژه: از نظر زبان می‌توان نام دیگری انتخاب کرد اما اجتماع پایتون self را به کار می‌برد و رعایت آن خوانایی را حفظ می‌کند.',
            'تفکیک از متدهای کلاس و استاتیک: @classmethod به‌جای self مقدار cls را می‌گیرد و @staticmethod هیچ ارجاع خودکاری ندارد؛ متد عادی همیشه self را دریافت می‌کند.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['self', 'ارجاع به نمونهٔ جاری', 'اولین پارامتر متد نمونه'],
                ['فراخوانی', 'obj.method(x)', 'پایتون obj را به self می‌دهد'],
                ['ویژگی', 'self.value', 'مخصوص همان شیء'],
                ['فراخوانی متد دیگر', 'self.compute()', 'روی همان نمونه'],
                ['classmethod', 'cls', 'ارجاع به کلاس'],
                ['staticmethod', 'بدون self/cls', 'رفتار مانند تابع معمولی']
            ]
        },
        code: {
            caption: 'self در ویژگی‌ها و فراخوانی متدها',
            lang: 'python',
            source: `class Counter:
    def __init__(self, start=0):
        self.value = start

    def increment(self, step=1):
        self.value += step
        return self

    def show(self):
        print("مقدار فعلی:", self.value)
        return self

counter = Counter(10)
counter.increment().increment(5).show()

class Circle:
    def __init__(self, radius):
        self.radius = radius

    def area(self):
        return 3.14159 * self.radius ** 2

    def describe(self):
        return f"شعاع {self.radius} -> مساحت {self.area():.2f}"

print(Circle(4).describe())`
        },
        extra: {
            caption: 'مقایسهٔ instance، class و static method',
            lang: 'python',
            source: `class Temperature:
    unit = "C"

    def __init__(self, celsius):
        self.celsius = celsius

    def as_fahrenheit(self):
        return self.celsius * 9 / 5 + 32

    @classmethod
    def from_fahrenheit(cls, value):
        return cls((value - 32) * 5 / 9)

    @staticmethod
    def is_freezing(value):
        return value <= 0

temp = Temperature(25)
print("فارنهایت:", temp.as_fahrenheit())
print("از 77°F:", Temperature.from_fahrenheit(77).celsius)
print("یخبندان؟", Temperature.is_freezing(-3))
print("واحد:", Temperature.unit, temp.unit)`
        },
        tip: 'در هر متد نمونه که به حالت شیء نیاز دارد self را بنویسید؛ اگر متد به وضعیت شیء وابسته نیست، staticmethod یا تابع سطح ماژول را در نظر بگیرید.'
    },
    {
        id: 'py-class-properties',
        num: '41',
        title: 'Python Class Properties',
        group: 'Object-Oriented Programming',
        summary: 'ویژگی‌ها (Properties) امکان دسترسی کنترل‌شده به داده‌های کلاس را با نحو ویژگی عادی فراهم می‌کنند. با @property و decoratorهای setter و deleter می‌توان اعتبارسنجی و محاسبه را بدون تغییر ظاهر کد فراخواننده پیاده کرد.',
        points: [
            'ویژگی محاسباتی: با @property روی متدی بدون پارامتر، آن متد مانند ویژگی خوانده می‌شود؛ مثلاً full_name = first + last یا area = pi * r ** 2 که همیشه مقدار به‌روز را محاسبه می‌کند.',
            'Setter و delegater: با @name.setter می‌توان مقداردهی را با اعتبارسنجی کنترل کرد و با @name.deleter حذف را مدیریت کرد؛ در setter مقدار را در ویژگی خصوصی مثل self._name نگه می‌داریم.',
            'ویژگی کلاس در برابر نمونه: ویژگی‌های تعریف‌شده در بدنهٔ کلاس بین همهٔ نمونه‌ها مشترک‌اند؛ مقدار تغییرپذیر (لیست/دیکشنری) در سطح کلاس نباید مستقیم تغییر داده شود و باید در __init__ برای هر نمونه ساخته شود.',
            'property() و @cached_property: property جایگزین قدیمی دکوراتورهاست و از functools.cached_property برای محاسبهٔ سنگین که فقط یک بار لازم است استفاده می‌شود؛ خواندن ویژگی نباید اثر جانبی نامنتظره داشته باشد.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['@property', 'خواندن ویژگی', 'بدون پرانتز استفاده می‌شود'],
                ['@name.setter', 'کنترل مقداردهی', 'اعتبارسنجی و تبدیل'],
                ['@name.deleter', 'کنترل حذف', 'del obj.name'],
                ['ویژگی کلاس', 'مشترک بین نمونه‌ها', 'مقدار تغییرپذیر را در __init__ بسازید'],
                ['cached_property', 'کش نتیجه', 'functools.cached_property']
            ]
        },
        code: {
            caption: 'ویژگی محاسباتی و setter با اعتبارسنجی',
            lang: 'python',
            source: `class Person:
    def __init__(self, first_name, last_name, age):
        self.first_name = first_name
        self.last_name = last_name
        self.age = age

    @property
    def full_name(self):
        return f"{self.first_name} {self.last_name}"

    @property
    def age(self):
        return self._age

    @age.setter
    def age(self, value):
        if not isinstance(value, int):
            raise TypeError("سن باید عدد صحیح باشد")
        if not 0 <= value <= 150:
            raise ValueError("سن نامعتبر است")
        self._age = value

person = Person("سارا", "کریمی", 24)
print(person.full_name)
person.age = 25
print("سن:", person.age)
try:
    person.age = -5
except ValueError as error:
    print("خطا:", error)`
        },
        extra: {
            caption: 'ویژگی کلاس، cached_property و deleter',
            lang: 'python',
            source: `from functools import cached_property

class Rectangle:
    def __init__(self, width, height):
        self.width = width
        self.height = height

    @property
    def area(self):
        return self.width * self.height

    @cached_property
    def diagonal(self):
        return (self.width ** 2 + self.height ** 2) ** 0.5

    @property
    def width(self):
        return self._width

    @width.setter
    def width(self, value):
        if value <= 0:
            raise ValueError("عرض باید مثبت باشد")
        self._width = value

rect = Rectangle(3, 4)
print("مساحت:", rect.area, "| قطر:", rect.diagonal)
rect.width = 6
print("مساحت جدید:", rect.area)

class Circle:
    kind = "circle"
    def __init__(self, radius):
        self.radius = radius

print(Circle.kind, Circle(2).kind)`
        },
        tip: 'برای فیلدهایی که اعتبارسنجی یا محاسبه دارند از property استفاده کنید و نام ویژگی داخلی را با پیشوند _ نگه دارید؛ در setter همیشه مقدار را قبل از انتساب اعتبارسنجی کنید.'
    },
    {
        id: 'py-class-methods',
        num: '42',
        title: 'Python Class Methods',
        group: 'Object-Oriented Programming',
        summary: 'متدهای کلاس به‌جای نمونه به خود کلاس متصل‌اند و با @classmethod تعریف می‌شوند. اولین پارامتر آن‌ها cls است و برای ساخت جایگزین (Factory)، دسترسی به تنظیمات کلاس و کار با ارث‌بری مناسب‌اند؛ متدهای استاتیک با @staticmethod رفتار تابع معمولی دارند.',
        points: [
            '@classmethod: متد با @classmethod و پارامتر cls تعریف می‌شود؛ هنگام فراخوانی از کلاس یا نمونه، پایتون کلاس را به cls می‌دهد و به همین دلیل در زیرکلاس‌ها کلاس واقعی را می‌شناسد.',
            'Factory method: الگوی رایج از_classmethod برای ساخت شیء از قالب دیگری مثل رشته، دیکشنری یا فایل است: @classmethod def from_dict(cls, data): return cls(**data).',
            '@staticmethod: متد بدون دریافت self یا cls است و برای تابع‌های کمکی مرتبط با کلاس به کار می‌رود که به حالت کلاس یا نمونه نیاز ندارند؛ با ClassName.method() یا obj.method() قابل فراخوانی است.',
            'تفاوت‌ها: متد نمونه به self و حالت شیء نیاز دارد، متد کلاس به cls و قابلیت ارث‌بری دارد و متد استاتیک فقط در namespace کلاس قرار گرفته است؛ برای تغییر حالت کلاس از class attribute و cls استفاده کنید.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['@classmethod', 'اولین پارامتر cls', 'مناسب Factory و ارث‌بری'],
                ['@staticmethod', 'بدون self/cls', 'تابع کمکی مرتبط'],
                ['متد نمونه', 'اولین پارامتر self', 'دسترسی به حالت شیء'],
                ['from_dict', 'ساخت از دیکشنری', 'return cls(**data)'],
                ['class attribute', 'مشترک بین نمونه‌ها', 'تغییر با cls.attr']
            ]
        },
        code: {
            caption: 'متد کلاس برای ساخت جایگزین و شمارش نمونه‌ها',
            lang: 'python',
            source: `class User:
    count = 0

    def __init__(self, name, role="member"):
        self.name = name
        self.role = role
        User.count += 1

    @classmethod
    def from_record(cls, record):
        name, role = record.split(":")
        return cls(name.strip(), role.strip())

    @classmethod
    def demo(cls):
        return cls("کاربر نمونه", "guest")

    @staticmethod
    def valid_role(role):
        return role in {"admin", "member", "guest"}

one = User("سارا", "admin")
two = User.from_record("علی:member")
three = User.demo()
print(one.name, one.role)
print(two.name, two.role)
print(three.name, User.count)
print("نقش معتبر؟", User.valid_role("admin"), User.valid_role("owner"))`
        },
        extra: {
            caption: 'ارث‌بری کلاس‌متد و متد استاتیک',
            lang: 'python',
            source: `class Shape:
    def __init__(self, name):
        self.name = name

    @classmethod
    def create(cls, name):
        return cls(name)

    @staticmethod
    def normalize(text):
        return text.strip().lower()

    def describe(self):
        return f"شکل: {self.name}"

class Circle(Shape):
    def __init__(self, name="دایره"):
        super().__init__(name)

created = Circle.create("دایرهٔ بزرگ")
print(created.describe())
print("نوع:", type(created).__name__)
print(Shape.normalize("  Hello  "))`
        },
        tip: 'برای ساخت شیء از دادهٔ خارجی، classmethod با cls بنویسید تا زیرکلاس‌ها هم درست کار کنند؛ اگر متد هیچ ارتباطی با cls یا self ندارد، @staticmethod کافی است.'
    },
    {
        id: 'py-magic-methods',
        num: '43',
        title: 'Python Magic Methods',
        group: 'Object-Oriented Programming',
        summary: 'متدهای جادویی (Dunder Methods) متدهایی با نام دوطرف‌خط‌زیر هستند که به کلاس‌ها رفتار بومی پایتون را می‌دهند: چاپ، مقایسه، جمع، طول، عضویت و فراخوانی. با پیاده‌سازی آن‌ها اشیای سفارشی مانند نوع‌های داخلی رفتار می‌کنند.',
        points: [
            '__str__ و __repr__: __str__ نمای خوانا برای کاربر و __repr__ نمای دقیق برای توسعه‌دهنده را برمی‌گردانند؛ اگر __str__ تعریف نشود پایتون از __repr__ استفاده می‌کند و repr باید تا حد امکان قابل بازسازی باشد.',
            '__eq__ و __lt__: برای مقایسهٔ اشیا استفاده می‌شوند؛ __eq__(self, other) برابری منطقی را تعیین می‌کند و __lt__(self, other) مقایسهٔ کوچک‌تر بودن را برای مرتب‌سازی و عملگرهای مقایسه‌ای فراهم می‌کند. برای قابلیت هش باید __hash__ را هم هماهنگ تعریف کنید.',
            '__add__ و __len__: __add__(self, other) عملگر + را برای شیء سفارشی پیاده می‌کند و __len__(self) طول را برای len() برمی‌گرداند؛ مقدار __len__ باید عدد صحیح نامنفی باشد.',
            '__contains__ و __call__: __contains__(self, item) عملگر in را برای بررسی عضویت پیاده می‌کند و __call__(self, *args, **kwargs) شیء را قابل فراخوانی می‌کند تا مانند تابع رفتار کند؛ هر دو کنترل کامل روی رفتار شیء می‌دهند.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['__str__', 'نمایش خوانا', 'print(obj)'],
                ['__repr__', 'نمایش برای توسعه‌دهنده', 'repr(obj)'],
                ['__eq__', 'برابری', 'obj1 == obj2'],
                ['__add__', 'جمع و الحاق', 'obj1 + obj2'],
                ['__len__', 'طول', 'len(obj)'],
                ['__lt__', 'مقایسه', 'obj1 < obj2'],
                ['__contains__', 'عضویت', 'item in obj'],
                ['__call__', 'فراخوانی شیء', 'obj(args)']
            ]
        },
        code: {
            caption: 'پیاده‌سازی __str__، __repr__، __eq__، __add__ و __len__',
            lang: 'python',
            source: `class Playlist:
    def __init__(self, name, songs=None):
        self.name = name
        self.songs = list(songs or [])

    def add(self, song):
        self.songs.append(song)
        return self

    def __str__(self):
        return f"پلی‌لیست {self.name} ({len(self.songs)} آهنگ)"

    def __repr__(self):
        return f"Playlist({self.name!r}, {self.songs!r})"

    def __eq__(self, other):
        if not isinstance(other, Playlist):
            return NotImplemented
        return self.songs == other.songs

    def __add__(self, other):
        if not isinstance(other, Playlist):
            return NotImplemented
        return Playlist(f"{self.name} + {other.name}", self.songs + other.songs)

    def __len__(self):
        return len(self.songs)

first = Playlist("صبحگاهی", ["آهنگ ۱", "آهنگ ۲"])
second = Playlist("شبانه", ["آهنگ ۳"])
merged = first + second
print(merged)
print(repr(merged))
print("تعداد:", len(merged))
print("برابر؟", first == Playlist("صبحگاهی", ["آهنگ ۱", "آهنگ ۲"]))`
        },
        extra: {
            caption: '__lt__، __contains__ و __call__',
            lang: 'python',
            source: `class Team:
    def __init__(self, name, members):
        self.name = name
        self.members = list(members)

    def __lt__(self, other):
        return len(self.members) < len(other.members)

    def __contains__(self, member):
        return member in self.members

    def __call__(self, prefix="عضو"):
        return [f"{prefix}: {member}" for member in self.members]

alpha = Team("آلفا", ["سارا", "علی", "مریم"])
beta = Team("بتا", ["رضا"])
print("آلفا کوچک‌تر است؟", alpha < beta)
print("سارا عضو است؟", "سارا" in alpha)
print("خروجی فراخوانی:", alpha("تیم‌دار"))
print("تیم‌های مرتب:", [team.name for team in sorted([alpha, beta])])`
        },
        tip: 'برای کلاس‌هایی که در مجموعه یا دیکشنری قرار می‌گیرند، اگر __eq__ را تعریف کردید __hash__ را هم هماهنگ تعریف کنید؛ در __eq__ برای نوع ناسازگار NotImplemented برگردانید.'
    },
    {
        id: 'py-inheritance',
        num: '44',
        title: 'Python Inheritance',
        group: 'Object-Oriented Programming',
        summary: 'ارث‌بری به کلاس فرزند اجازه می‌دهد ویژگی‌ها و متدهای کلاس والد را به ارث ببرد و در صورت نیاز آن‌ها را بازنویسی یا گسترش دهد. super() دسترسی به پیاده‌سازی والد را فراهم می‌کند و ارث‌بری چندگانه با ترتیب MRO مدیریت می‌شود.',
        points: [
            'کلاس والد (Base/Parent) با class Parent: و کلاس فرزند (Child) با class Child(Parent): تعریف می‌شود؛ فرزند همهٔ متدها و ویژگی‌های قابل دسترس والد را دریافت می‌کند.',
            'بازنویسی متد (Method Overriding): اگر فرزند متدی با همان نام تعریف کند، نسخهٔ فرزند جایگزین نسخهٔ والد می‌شود.',
            'برای گسترش متد والد به‌جای جایگزینی کامل، از super() استفاده کنید: super().__init__(...) یا super().method(). این کار زنجیرهٔ مقداردهی را حفظ می‌کند و در ارث‌بری چندگانه درست عمل می‌کند.',
            'اگر فرزند __init__ تعریف کند، سازندهٔ والد به‌طور خودکار فراخوانی نمی‌شود؛ باید super().__init__(...) را صریح صدا بزنید.',
            'کلاس فرزند می‌تواند متدها و ویژگی‌های جدید اضافه کند؛ همچنین می‌تواند از متدهای والد استفاده کند. توابع isinstance(obj, Parent) و issubclass(Child, Parent) رابطهٔ ارث‌بری را بررسی می‌کنند.',
            'ارث‌بری چندگانه: class Child(A, B): و پایتون ترتیب حل متد (MRO) را با الگوریتم C3 محاسبه می‌کند؛ Child.mro() یا Child.__mro__ ترتیب جستجو را نشان می‌دهد.',
            'ارث‌بری چندسطحی: GrandChild(Child) که Child از Parent ارث برده باشد نیز مجاز است؛ زنجیرهٔ ارث‌بری طولانی می‌تواند پیچیدگی را افزایش دهد.',
            'ترکیب (Composition) یعنی شیء شامل شیء دیگر باشد (has-a) و اغلب از ارث‌بری طولانی انعطاف‌پذیرتر است؛ ارث‌بری برای رابطهٔ «is-a» مناسب است.',
            'در پایتون دسترسی سطح‌های _protected و __private قراردادی است؛ متدهای داخلی را با یک زیرخط شروع می‌کنیم و فرزندان می‌توانند از آن‌ها استفاده کنند، اما این محدودیت واقعی امنیتی نیست.',
            'متدهای جادویی مانند __str__ و __eq__ نیز به ارث می‌رسند و فرزند می‌تواند آن‌ها را بازنویسی کند تا رفتار مناسب‌تری داشته باشد.'
        ],
        table: {
            headers: ['مفهوم', 'نحو', 'توضیح'],
            rows: [
                ['کلاس فرزند', 'class Car(Vehicle):', 'ارث‌بری از والد'],
                ['فراخوانی والد', 'super().__init__(...)', 'اجرای سازندهٔ والد'],
                ['بازنویسی', 'def move(self): ...', 'جایگزینی متد والد'],
                ['گسترش متد', 'super().move()', 'استفاده از رفتار والد'],
                ['افزودن متد', 'def honk(self):', 'قابلیت جدید'],
                ['بررسی نمونه', 'isinstance(car, Vehicle)', 'True'],
                ['بررسی کلاس', 'issubclass(Car, Vehicle)', 'True'],
                ['ترتیب MRO', 'Car.__mro__', 'ترتیب جستجوی متد'],
                ['ارث‌بری چندگانه', 'class C(A, B):', 'چند والد با MRO']
            ]
        },
        code: {
            caption: 'ارث‌بری، بازنویسی متد و super()',
            lang: 'python',
            source: `class Vehicle:
    def __init__(self, brand, speed):
        self.brand = brand
        self.speed = speed

    def describe(self):
        return f"{self.brand} با سرعت {self.speed} کیلومتر بر ساعت"

    def move(self):
        return "در حال حرکت است"

class Car(Vehicle):
    def __init__(self, brand, speed, doors):
        super().__init__(brand, speed)
        self.doors = doors

    def move(self):
        return f"خودروی {self.brand} روی جاده حرکت می‌کند"

    def describe(self):
        return super().describe() + f" و {self.doors} در دارد"

car = Car("Peugeot", 180, 4)
print(car.describe())
print(car.move())
print(isinstance(car, Car), isinstance(car, Vehicle))
print(issubclass(Car, Vehicle))`
        },
        extra: {
            caption: 'ارث‌بری چندگانه، MRO و متد افزوده',
            lang: 'python',
            source: `# وراثت چندگانه، MRO و متد افزوده
class Swimmer:
    def move(self):
        return "شنا می‌کند"

class Flyer:
    def move(self):
        return "پرواز می‌کند"

class Duck(Swimmer, Flyer):
    def __init__(self, name):
        self.name = name

    def move(self):
        return f"{self.name}: " + super().move()

duck = Duck("Donald")
print(duck.move())        # Donald: شنا می‌کند
print(Duck.__mro__)

class Car:
    def __init__(self, brand, speed, doors):
        self.brand = brand
        self.speed = speed
        self.doors = doors

    def describe(self):
        return f"{self.brand} با سرعت {self.speed} و {self.doors} در"

class ElectricCar(Car):
    def __init__(self, brand, speed, doors, battery):
        super().__init__(brand, speed, doors)
        self.battery = battery

    def battery_info(self):
        return f"باتری {self.battery} کیلووات‌ساعت"

ev = ElectricCar("Kia", 160, 4, 64)
print(ev.describe())
print(ev.battery_info())`
        },
        tip: 'ارث‌بری را فقط برای رابطهٔ واقعی «is-a» استفاده کنید و برای ترکیب قابلیت‌ها ترکیب (Composition) را در نظر بگیرید؛ در سازندهٔ فرزند همیشه super().__init__ را صدا بزنید.'
    },
    {
        id: 'py-polymorphism',
        num: '45',
        title: 'Python Polymorphism',
        group: 'Object-Oriented Programming',
        summary: 'چندریختی یعنی یک نام یا رابط مشترک می‌تواند رفتارهای متفاوتی متناسب با نوع شیء داشته باشد. پایتون این مفهوم را با بازنویسی متد، تایپ‌داکی، بارگذاری عملگرها و کلاس‌های انتزاعی پیاده می‌کند.',
        points: [
            'بازنویسی متد در کلاس‌های فرزند: اگر چند کلاس متد هم‌نامی داشته باشند، فراخوانی از طریق متغیر شیء پیاده‌سازی همان کلاس را اجرا می‌کند؛ مثلاً همهٔ شکل‌ها متد area() دارند اما هر کدام آن را متفاوت محاسبه می‌کنند.',
            'پیمایش چندریختی: می‌توان اشیای کلاس‌های مختلف را در یک لیست قرار داد و متد مشترک را روی همه صدا زد؛ حلقه به نوع دقیق شیء کاری ندارد و فقط به وجود متد نیاز دارد.',
            'تایپ‌داکی (Duck Typing): «اگر مثل اردک راه می‌رود و مثل اردک صدا می‌دهد، اردک است.» در پایتون نیازی به ارث‌بری از یک اینترفیس خاص نیست؛ اگر شیء متد موردنیاز را داشته باشد، کد کار می‌کند.',
            'توابع چندریخت: توابع داخلی مثل len() و str() نیز چندریخت هستند؛ len روی رشته، لیست، دیکشنری و هر شیء دارای __len__ کار می‌کند.',
            'بارگذاری عملگر (Operator Overloading): با متدهای جادویی مثل __add__، __eq__، __lt__ و __len__ می‌توان برای اشیای سفارشی رفتار عملگرهای +، ==، < و len را تعریف کرد.',
            'کلاس‌های انتزاعی (Abstract Base Class): با ABC و @abstractmethod از ماژول abc می‌توان قالبی تعریف کرد که کلاس‌های فرزند مجبور به پیاده‌سازی متدهای مشخص باشند؛ نمونه‌سازی مستقیم کلاس انتزاعی ممنوع است.',
            'کلاس انتزاعی برای تعریف قرارداد (Interface) مناسب است، اما در پایتون می‌توان با Protocol از typing نیز اینترفیس ساختاری تعریف کرد (Structural Subtyping).',
            'بازنویسی با super() برای استفاده از رفتار والد و افزودن جزئیات یا تغییر رفتار در فرزند به‌کار می‌رود.',
            'چندریختی کدهای تکراری را کاهش می‌دهد و افزودن نوع جدید را ساده می‌کند؛ کافی است نوع جدید همان رابط را پیاده کند و نیازی به تغییر کد مصرف‌کننده نیست.',
            'پایتون از Overload واقعی متدها بر اساس تعداد/نوع آرگومان پشتیبانی نمی‌کند؛ این کار با آرگومان‌های پیش‌فرض، *args/**kwargs یا functools.singledispatch شبیه‌سازی می‌شود.'
        ],
        table: {
            headers: ['نوع چندریختی', 'ابزار', 'نمونه'],
            rows: [
                ['بازنویسی متد', 'تعریف دوباره در فرزند', 'Car.move / Vehicle.move'],
                ['پیمایش چندریختی', 'لیست اشیای مختلف', 'for obj in shapes: obj.area()'],
                ['تایپ‌داکی', 'متد مشترک بدون ارث‌بری', 'obj.speak()'],
                ['بارگذاری عملگر', '__add__, __eq__', 'a + b'],
                ['توابع داخلی', 'len, str, sorted', 'len(shapes)'],
                ['کلاس انتزاعی', 'ABC + @abstractmethod', 'کلاس Shape'],
                ['پروتکل', 'typing.Protocol', 'اینترفیس ساختاری'],
                ['شبیه‌سازی Overload', 'آرگومان پیش‌فرض / *args', 'def draw(x, y=0):']
            ]
        },
        code: {
            caption: 'بازنویسی متد و پیمایش چندریختی',
            lang: 'python',
            source: `class Shape:
    def area(self):
        raise NotImplementedError("زیرکلاس‌ها باید area را پیاده‌سازی کنند")

    def describe(self):
        return f"{type(self).__name__}: مساحت {self.area():.2f}"

class Rectangle(Shape):
    def __init__(self, width, height):
        self.width = width
        self.height = height

    def area(self):
        return self.width * self.height

class Circle(Shape):
    def __init__(self, radius):
        self.radius = radius

    def area(self):
        return 3.14159 * self.radius ** 2

shapes = [Rectangle(4, 5), Circle(3), Rectangle(2, 2)]
for shape in shapes:
    print(shape.describe())

print(sum(shape.area() for shape in shapes))`
        },
        extra: {
            caption: 'کلاس انتزاعی، تایپ‌داکی و بارگذاری عملگر',
            lang: 'python',
            source: `from abc import ABC, abstractmethod

class PaymentMethod(ABC):
    @abstractmethod
    def pay(self, amount):
        ...

class CreditCard(PaymentMethod):
    def pay(self, amount):
        return f"پرداخت {amount:,} تومان با کارت"

class Wallet(PaymentMethod):
    def pay(self, amount):
        return f"پرداخت {amount:,} تومان از کیف پول"

# payment = PaymentMethod()  # TypeError: کلاس انتزاعی قابل نمونه‌سازی نیست

for method in [CreditCard(), Wallet()]:
    print(method.pay(150_000))

# تایپ‌داکی: بدون ارث‌بری، فقط کافی است متد speak وجود داشته باشد
class Robot:
    def speak(self):
        return "beep"

def talk(entity):
    return entity.speak()

print(talk(Wallet()) if False else talk(Robot()))

class Money:
    def __init__(self, amount):
        self.amount = amount

    def __add__(self, other):
        return Money(self.amount + other.amount)

    def __eq__(self, other):
        return isinstance(other, Money) and self.amount == other.amount

    def __str__(self):
        return f"{self.amount:,} تومان"

    def __len__(self):
        return self.amount

print(Money(1000) + Money(2500) == Money(3500))
print(len(Money(5000)))`
        },
        tip: 'برای چندریختی، قرارداد مشترک (نام متدها و امضای آن‌ها) را روشن نگه دارید؛ وقتی رابط مشترک مهم است از ABC یا Protocol و وقتی انعطاف‌پذیری پویا کافی است از تایپ‌داکی استفاده کنید.'
    },
    {
        id: 'py-encapsulation',
        num: '46',
        title: 'Python Encapsulation',
        group: 'Object-Oriented Programming',
        summary: 'کپسوله‌سازی داده‌ها و منطق دستکاری آن‌ها را در یک کلاس جمع می‌کند و دسترسی مستقیم به وضعیت داخلی را محدود می‌سازد. پایتون با قراردادهای _ و __ و استفاده از property راهی انعطاف‌پذیر برای کنترل دسترسی فراهم می‌کند.',
        points: [
            'دسترسی عمومی (Public): ویژگی‌ها و متدهایی که با نام معمولی تعریف می‌شوند از بیرون کلاس قابل دسترسی و تغییر هستند؛ این حالت پیش‌فرض پایتون است.',
            'دسترسی محافظت‌شده (Protected): نام‌هایی که با یک زیرخط شروع می‌شوند مثل _balance نشانهٔ «داخلی/قابل ارث‌بری» هستند؛ پایتون دسترسی را مسدود نمی‌کند، اما قرارداد می‌گوید بیرون کلاس مستقیم با آن‌ها کار نکند.',
            'دسترسی خصوصی (Private): نام‌هایی که با دو زیرخط شروع می‌شوند (بدون دو زیرخط پایان) توسط پایتون با نام‌ابری (Name Mangling) به _ClassName__name تبدیل می‌شوند؛ این کار دسترسی تصادفی را دشوار می‌کند، نه امنیت واقعی.',
            'property: با @property یک متد به‌صورت ویژگی فقط‌خواندنی ارائه می‌شود و با @name.setter می‌توان مقداردهی را با اعتبارسنجی کنترل کرد؛ این روش، رفتار شبیه ویژگی با منطق داخلی می‌سازد.',
            'برای محاسبهٔ مقدارهای وابسته از property خواندنی استفاده کنید؛ مثلاً total_price می‌تواند حاصل price * quantity را برگرداند بدون آن‌که در همهٔ متدها به‌روزرسانی شود.',
            'در setter می‌توان قواعد را اعمال کرد و در صورت نامعتبر بودن مقدار، ValueError یا TypeError پرتاب کرد؛ مقدار معتبر را در ویژگی داخلی _name نگه دارید تا از بازگشت بی‌نهایت به setter جلوگیری شود.',
            'متدهای عمومی کلاس باید عملیات سطح بالا مثل deposit و withdraw را ارائه دهند و جزئیات تغییر موجودی را در خود پنهان کنند؛ این کار استفاده‌های نادرست از کلاس را کاهش می‌دهد.',
            'با __slots__ = ("name", ...) می‌توان مجموعهٔ ویژگی‌های مجاز نمونه را محدود و مصرف حافظه را کم کرد؛ این ویژگی جلوی ساخت ویژگی‌های جدید را می‌گیرد اما کپسوله‌سازی امنیتی ایجاد نمی‌کند.',
            'قواعد سبک پایتون (PEP 8): نام ویژگی‌های خصوصی با یک زیرخط شروع می‌شود؛ دو زیرخط بیشتر برای جلوگیری از تداخل نام در ارث‌بری استفاده می‌شود. برای دسترسی از بیرون، property یا متد عمومی بهتر است.',
            'کپسوله‌سازی فقط پنهان‌کردن نیست؛ هدف محافظت از یکپارچگی داده و کاهش وابستگی کد بیرونی به جزئیات پیاده‌سازی است تا تغییرات آیندهٔ کلاس، کد مصرف‌کننده را نشکند.'
        ],
        table: {
            headers: ['سطح', 'نحو', 'دسترسی از بیرون', 'کاربرد'],
            rows: [
                ['عمومی', 'name', 'آزاد', 'رابط اصلی کلاس'],
                ['محافظت‌شده', '_name', 'قرارداداً محترمانه', 'دسترسی داخلی/فرزند'],
                ['خصوصی', '__name', 'مشکل (نام‌ابری)', 'جزئیات کاملاً داخلی'],
                ['Getter', '@property', 'فقط خواندن', 'محاسبه یا پنهان‌سازی'],
                ['Setter', '@name.setter', 'با اعتبارسنجی', 'کنترل مقدار'],
                ['Deleter', '@name.deleter', 'با کنترل', 'حذف مقدار'],
                ['محدودیت حافظه', '__slots__', 'ویژگی‌های ثابت', 'کاهش حافظه']
            ]
        },
        code: {
            caption: 'کپسوله‌سازی حساب بانکی با property و اعتبارسنجی',
            lang: 'python',
            source: `class BankAccount:
    bank_name = "بانک نمونه"

    def __init__(self, owner, balance=0):
        self.owner = owner
        self._balance = 0
        self.balance = balance   # از طریق setter اعتبارسنجی می‌شود

    @property
    def balance(self):
        return self._balance

    @balance.setter
    def balance(self, value):
        if not isinstance(value, (int, float)):
            raise TypeError("موجودی باید عدد باشد")
        if value < 0:
            raise ValueError("موجودی نمی‌تواند منفی باشد")
        self._balance = value

    def deposit(self, amount):
        if amount <= 0:
            raise ValueError("مبلغ واریز باید مثبت باشد")
        self._balance += amount

    def withdraw(self, amount):
        if amount <= 0:
            raise ValueError("مبلغ برداشت باید مثبت باشد")
        if amount > self._balance:
            raise ValueError("موجودی کافی نیست")
        self._balance -= amount

    def __str__(self):
        return f"{self.owner}: {self._balance:,} تومان"

account = BankAccount("Ali", 500_000)
account.deposit(200_000)
account.withdraw(100_000)
print(account)

try:
    account.balance = -10
except ValueError as error:
    print("خطا:", error)

# account.__balance  # AttributeError
print(account._balance)  # دسترسی قراردادی، توصیه نمی‌شود`
        },
        extra: {
            caption: 'نام‌ابری، property محاسباتی و __slots__',
            lang: 'python',
            source: `class Product:
    __slots__ = ("_name", "_price", "quantity")

    def __init__(self, name, price, quantity=1):
        self._name = name
        self._price = price
        self.quantity = quantity

    @property
    def name(self):
        return self._name

    @property
    def price(self):
        return self._price

    @price.setter
    def price(self, value):
        if value < 0:
            raise ValueError("قیمت منفی نیست")
        self._price = value

    @property
    def total(self):
        return self._price * self.quantity

p = Product("Book", 150_000, 3)
print(p.name, p.total)

# نام‌ابری در پایتون
class Secret:
    def __init__(self):
        self.__code = 1234

obj = Secret()
# print(obj.__code)  # AttributeError
print(obj._Secret__code)  # دسترسی فنی ممکن است اما قرارداد را می‌شکند

# p.discount = 0.1  # AttributeError چون __slots__ اجازه نمی‌دهد`
        },
        tip: 'برای داده‌های داخلی از یک زیرخط و برای کنترل دسترسی از property استفاده کنید؛ به یاد داشته باشید کپسوله‌سازی در پایتون بیشتر قرارداد و طراحی است تا مرز امنیتی اجراشده.'
    },
    {
        id: 'py-inner-classes',
        num: '47',
        title: 'Python Inner Classes',
        group: 'Object-Oriented Programming',
        summary: 'کلاس درونی کلاسی است که داخل کلاس دیگری تعریف می‌شود و معمولاً برای سازمان‌دهی منطق کمکی یا ساخت جزء وابسته به کلاس بیرونی به کار می‌رود. کلاس درونی به‌صورت خودکار به نمونهٔ کلاس بیرونی دسترسی ندارد و باید صریحاً به آن پاس داده شود.',
        points: [
            'تعریف کلاس درونی مانند کلاس معمولی است، فقط داخل بدنهٔ کلاس بیرونی نوشته می‌شود: class Outer: class Inner: ...',
            'دسترسی به کلاس درونی از بیرون: Outer.Inner() یا از طریق نمونه: outer = Outer(); outer.Inner(). نام کامل کلاس با نقطه مشخص می‌شود.',
            'محدودهٔ نام (Scope): کلاس درونی به متغیرها و نمونهٔ کلاس بیرونی دسترسی خودکار ندارد، چون کلاس‌ها در پایتون مانند توابع closure نمی‌سازند؛ برای دسترسی باید نمونهٔ بیرونی یا دادهٔ لازم را به آن پاس داد.',
            'استفادهٔ رایج: وقتی یک کلاس جزء فقط در خدمت کلاس بیرونی است (مثل Node داخلی در LinkedList یا Settings داخلی در Client)، تعریف آن به‌صورت درونی وابستگی را نزدیک می‌کند.',
            'ساخت نمونه در سازندهٔ کلاس بیرونی: self.inner = self.Inner(self) یا self.Inner()؛ در این الگو کلاس درونی می‌تواند از طریق ارجاع به بیرون با متدها و ویژگی‌های آن کار کند.',
            'کلاس درونی می‌تواند متد، ویژگی، سازنده و حتی متدهای جادویی خودش را داشته باشد؛ هیچ محدودیت ویژه‌ای ندارد و مثل دیگر کلاس‌ها رفتار می‌کند.',
            'ارث‌بری و کلاس درونی: می‌توان از Outer.Inner ارث برد یا کلاس درونی را در فرزند بازنویسی کرد؛ اما استفادهٔ بیش از حد از این ساختار خوانایی را کاهش می‌دهد.',
            'کلاس درونی برای پیاده‌سازی الگوهای Builder یا Factory مفید است، اما در بیشتر موارد تعریف کلاس در سطح ماژول با نام‌گذاری روشن ساده‌تر و قابل‌تست‌تر است.',
            'دسترسی به کلاس درونی در زمان اجرا با type(outer.inner) یا outer.inner.__class__ ممکن است؛ همچنین می‌توان با introspection مثل dir() اعضای آن را دید.',
            'برای جلوگیری از پیچیدگی، تنها زمانی از کلاس درونی استفاده کنید که واقعاً جزئی از کلاس بیرونی است و بیرون از آن معنا یا استفادهٔ مستقلی ندارد.'
        ],
        table: {
            headers: ['عملیات', 'کد', 'توضیح'],
            rows: [
                ['تعریف', 'class Outer:\n    class Inner:', 'کلاس داخل کلاس'],
                ['ساخت از کلاس بیرونی', 'Outer.Inner()', 'دسترسی با نام کامل'],
                ['ساخت از نمونه', 'outer.Inner()', 'دسترسی از طریق نمونه'],
                ['ارجاع به بیرون', 'self.Inner(self)', 'پاس دادن نمونهٔ والد'],
                ['ساخت جزء در سازنده', 'self.inner = self.Inner(self)', 'ترکیب خودکار'],
                ['بررسی نوع', 'type(outer.inner)', 'کلاس درونی'],
                ['ارث‌بری', 'class Child(Outer):', 'کلاس درونی قابل ارث‌بری است']
            ]
        },
        code: {
            caption: 'کلاس درونی برای نگهداری جزئیات یک سفارش',
            lang: 'python',
            source: `class Order:
    tax_rate = 0.09

    class Item:
        def __init__(self, name, price, quantity=1):
            self.name = name
            self.price = price
            self.quantity = quantity

        def total(self):
            return self.price * self.quantity

        def __str__(self):
            return f"{self.name} × {self.quantity}"

    def __init__(self, customer):
        self.customer = customer
        self.items = []

    def add_item(self, name, price, quantity=1):
        item = self.Item(name, price, quantity)
        self.items.append(item)
        return item

    def total(self):
        subtotal = sum(item.total() for item in self.items)
        return subtotal * (1 + self.tax_rate)

order = Order("Sara")
order.add_item("Laptop", 45_000_000)
order.add_item("Mouse", 800_000, 2)

print(order.customer)
for item in order.items:
    print(item, item.total())
print(f"مبلغ نهایی: {order.total():,.2f}")

direct = Order.Item("Keyboard", 1_200_000)
print(type(direct).__qualname__)  # Order.Item`
        },
        extra: {
            caption: 'پاس دادن نمونهٔ بیرونی به کلاس درونی',
            lang: 'python',
            source: `class Thermostat:
    class Sensor:
        def __init__(self, owner):
            self.owner = owner

        def status(self):
            return f"دما: {self.owner.temperature}°C"

    def __init__(self, temperature=20):
        self.temperature = temperature
        self.sensor = self.Sensor(self)

    def heat(self, amount):
        self.temperature += amount
        return self.sensor.status()

t = Thermostat()
print(t.sensor.status())
print(t.heat(5))

# نمونه‌سازی مستقیم کلاس درونی با ارجاع به والد
other_owner = Thermostat(30)
sensor = Thermostat.Sensor(other_owner)
print(sensor.status())

# بدون ارجاع به نمونهٔ بیرونی، کلاس درونی به ویژگی‌های آن دسترسی ندارد
print("نام کلاس کامل:", Thermostat.Sensor.__qualname__)`
        },
        tip: 'کلاس درونی را فقط برای اجزای کاملاً وابسته به کلاس بیرونی به کار ببرید؛ اگر کلاس بیرون کلاس درونی هم معنا دارد، آن را در سطح ماژول تعریف کنید تا تست و استفاده از آن ساده‌تر باشد.'
    }
);
