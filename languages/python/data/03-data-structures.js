COURSE_LESSONS.push(
    {
        id: 'py-lists',
        num: '15',
        title: 'Python Lists',
        group: 'Data Structures',
        summary: 'لیست‌ها دنباله‌های مرتب و تغییرپذیر هستند که چند مقدار با نوع‌های مختلف را در یک متغیر نگه می‌دارند. دسترسی با ایندکس، تغییر، افزودن، حذف، پیمایش، درک لیستی (List Comprehension)، مرتب‌سازی، کپی و ترکیب از مهم‌ترین عملیات روی لیست‌ها هستند.',
        points: [
            'دسترسی به اعضا: ایندکس از صفر شروع می‌شود (items[0])، ایندکس منفی از انتها می‌شمارد (items[-1]) و برش با items[start:end:step] اعضای بازه را برمی‌گرداند؛ خروج از محدوده در ایندکس خطای IndexError می‌دهد.',
            'تغییر اعضا: با انتساب مستقیم items[1] = "new" یا با انتساب به برش می‌توان یک یا چند عضو را عوض کرد؛ مثلاً items[1:3] = ["a", "b"] جایگزین می‌شود و طول لیست هم می‌تواند تغییر کند.',
            'افزودن اعضا: append(x) یک عضو به انتها اضافه می‌کند، insert(i, x) در موقعیت مشخص وارد می‌کند و extend(iterable) اعضای یک دنبالهٔ دیگر را به انتها می‌چسباند؛ عملگر + لیست‌ها را الحاق می‌کند.',
            'حذف اعضا: remove(x) اولین مقدار برابر x را حذف می‌کند (اگر نباشد ValueError)، pop(i) عضو i را حذف و برمی‌گرداند، del items[i] یا del items[start:end] حذف می‌کند و clear() همهٔ اعضا را پاک می‌کند.',
            'پیمایش لیست: برای خواندن اعضا از for item in items، برای نیاز به ایندکس از enumerate(items, start=1) و برای پیمایش هم‌زمان چند لیست از zip() استفاده کنید؛ پیمایش با while و ایندکس نیز ممکن است.',
            'درک لیستی (List Comprehension): [expression for item in iterable if condition] روش فشردهٔ ساخت لیست است؛ مثلاً [n * n for n in range(1, 6)] مربع اعداد ۱ تا ۵ را می‌سازد و می‌توان شرط و حلقهٔ تودرتو نیز افزود.',
            'مرتب‌سازی: sort() لیست را درجا مرتب می‌کند و None برمی‌گرداند؛ sorted() نسخهٔ مرتب جدید برمی‌گرداند. پارامترهای reverse=True و key=func برای جهت و معیار مرتب‌سازی کاربرد دارند.',
            'کپی لیست: برای کپی سطحی از copy()، list() یا برش [:] استفاده کنید؛ انتساب سادهٔ b = a فقط ارجاع را کپی می‌کند و تغییر b روی a هم اثر می‌گذارد. برای کپی عمیق ساختارهای تودرتو از copy.deepcopy() استفاده کنید.',
            'ترکیب لیست‌ها: عملگر + لیست‌ها را در یک لیست جدید الحاق می‌کند، extend() درجا اضافه می‌کند، * تکرار می‌کند و join() برای اتصال اعضای رشته‌ای به یک رشته مناسب است؛ برای اعداد ابتدا map(str, ...) لازم است.',
            'متدهای اصلی لیست: append، clear، copy، count، extend، index، insert، pop، remove، reverse و sort. عملگرهای in، len()، max()، min() و sum() نیز روی لیست‌ها کار می‌کنند.'
        ],
        table: {
            headers: ['عملیات', 'کد نمونه', 'نتیجه/توضیح'],
            rows: [
                ['دسترسی', 'items[0] / items[-1]', 'اولین / آخرین عضو'],
                ['برش', 'items[1:4]', 'اعضای ایندکس ۱ تا ۳'],
                ['افزودن', 'items.append(9)', 'افزودن به انتها'],
                ['درج', 'items.insert(1, 9)', 'درج در ایندکس ۱'],
                ['ترکیب', 'items.extend([7, 8])', 'افزودن چند عضو'],
                ['حذف', 'items.remove(9)', 'حذف اولین ۹'],
                ['حذف با ایندکس', 'items.pop(0)', 'حذف و برگرداندن عضو'],
                ['مرتب‌سازی', 'items.sort(reverse=True)', 'مرتب‌سازی نزولی درجا'],
                ['کپی', 'new = items.copy()', 'کپی سطحی'],
                ['درک لیستی', '[x * 2 for x in items]', 'لیست جدید'],
                ['ترکیب با +', 'a + b', 'لیست جدید بدون تغییر اصلی'],
                ['اتصال رشته‌ای', '"، ".join(names)', 'ساخت رشته از لیست']
            ]
        },
        code: {
            caption: 'دسترسی، تغییر، افزودن، حذف و پیمایش لیست',
            lang: 'python',
            source: `fruits = ["apple", "banana", "cherry"]
print(fruits[0], fruits[-1])    # apple cherry
print(fruits[1:3])              # ['banana', 'cherry']

fruits[1] = "mango"
fruits.append("orange")
fruits.insert(1, "kiwi")
fruits.extend(["grape", "pear"])
print(fruits)

fruits.remove("kiwi")
removed = fruits.pop()
print("حذف شد:", removed)
del fruits[0]
print(fruits)

for index, fruit in enumerate(fruits, start=1):
    print(f"{index}. {fruit}")

while fruits:
    print("حذف از پایان:", fruits.pop())`
        },
        extra: {
            caption: 'List Comprehension، مرتب‌سازی، کپی و ترکیب',
            lang: 'python',
            source: `import copy

numbers = [5, 2, 9, 1, 7]

squares = [n * n for n in numbers]
evens = [n for n in numbers if n % 2 == 0]
print(squares, evens)  # [25, 4, 81, 1, 49] [2]

backup = numbers[:]
numbers.sort(reverse=True)
print(numbers)         # [9, 7, 5, 2, 1]
print(backup)          # [5, 2, 9, 1, 7]

words = ["apple", "Banana", "cherry"]
print(sorted(words, key=str.lower))  # ['apple', 'Banana', 'cherry']

alias = words
shallow = words.copy()
alias.append("date")
print(words, shallow)  # shallow تغییر نکرده است

left = [1, 2]
right = [3, 4]
print(left + right)         # [1, 2, 3, 4]
print(right * 2)            # [3, 4, 3, 4]
print(", ".join(words))
print(", ".join(map(str, [1, 2, 3])))

nested = [[1, 2], [3, 4]]
deep = copy.deepcopy(nested)
nested[0][0] = 99
print(deep)  # [[1, 2], [3, 4]]`
        },
        tip: 'هنگام پیمایش لیست از حذف یا افزودن عضو به همان لیست در داخل حلقه بپرهیزید؛ روی کپی لیست پیمایش کنید یا درک لیستی بسازید تا ایندکس‌ها جابه‌جا نشوند.'
    },
    {
        id: 'py-tuples',
        num: '16',
        title: 'Python Tuples',
        group: 'Data Structures',
        summary: 'تاپل‌ها دنباله‌های مرتب و تغییرناپذیر هستند؛ پس از ساخت نمی‌توان اعضای آن‌ها را عوض، اضافه یا حذف کرد. تاپل‌ها برای نگهداری رکوردهای ثابت، بازگشت چند مقدار از تابع و کلیدهای دیکشنری مناسب‌اند.',
        points: [
            'ساخت تاپل: با پرانتز و کاما (1, 2, 3) یا سازندهٔ tuple([1, 2, 3]). تاپل تک‌عضوی به کاما نیاز دارد: (5,)؛ بدون کاما (5) فقط عدد 5 است.',
            'دسترسی: مانند لیست با ایندکس و برش انجام می‌شود؛ items[0]، items[-1]، items[1:3] و بررسی عضویت با in. ایندکس خارج از محدوده IndexError می‌دهد.',
            'تغییرناپذیری: انتساب به عضو تاپل TypeError می‌دهد. برای «به‌روزرسانی» می‌توان تاپل را به لیست تبدیل و پس از تغییر دوباره به تاپل تبدیل کرد، یا تاپل جدیدی از قطعه‌ها ساخت.',
            'حذف کامل تاپل با del tuple_name ممکن است؛ اما حذف یک عضو به‌تنهایی مجاز نیست. در عمل اگر به دادهٔ قابل‌تغییر نیاز دارید از لیست استفاده کنید.',
            'باز کردن (Unpacking): a, b, c = (1, 2, 3)؛ تعداد متغیرها باید با اعضا برابر باشد. می‌توان با *rest و *_ بخشی را در لیست جمع کرد و از _ برای مقادیر بی‌استفاده بهره برد.',
            'جابه‌جایی دو متغیر بدون متغیر موقت با a, b = b, a در واقع از تاپل استفاده می‌کند؛ همچنین بازگشت چند مقدار از تابع به‌صورت تاپل انجام می‌شود.',
            'پیمایش تاپل با for و enumerate یا while و ایندکس انجام می‌شود؛ تاپل‌های تودرتو نیز با unpacking تودرتو مثل for (name, age) in people: قابل پیمایش‌اند.',
            'ترکیب تاپل‌ها با + (ساخت تاپل جدید)، تکرار با * و تبدیل از لیست با tuple(list) انجام می‌شود؛ tuple([...]) اعضا را کپی می‌کند و تاپل جداگانه می‌سازد.',
            'متدهای تاپل فقط count(value) برای شمارش و index(value) برای یافتن ایندکس اول هستند؛ توابع درونی len()، min()، max()، sum() و sorted() (که لیست برمی‌گرداند) نیز کاربرد دارند.',
            'تاپل‌ها چون تغییرناپذیرند قابل هش‌کردن هستند و می‌توانند کلید دیکشنری یا عضو set باشند؛ برای رکوردهای دارای نام می‌توان از collections.namedtuple استفاده کرد.'
        ],
        table: {
            headers: ['عملیات', 'نمونه', 'توضیح'],
            rows: [
                ['ساخت', 't = (1, 2, 3)', 'تاپل سه‌عضوی'],
                ['تک‌عضوی', 't = (5,)', 'کاما اجباری است'],
                ['دسترسی', 't[0], t[-1]', 'اولین و آخرین عضو'],
                ['برش', 't[1:3]', 'تاپل جدید'],
                ['شمارش', 't.count(2)', 'تعداد تکرار'],
                ['ایندکس', 't.index(3)', 'موقعیت اولین تطابق'],
                ['باز کردن', 'a, b, c = t', 'انتساب اعضا به متغیرها'],
                ['جمع', 't + (4, 5)', 'تاپل جدید'],
                ['تبدیل', 'list(t), tuple([1, 2])', 'تبدیل نوع'],
                ['عضو', '2 in t', 'بررسی عضویت'],
                ['طول', 'len(t)', 'تعداد اعضا']
            ]
        },
        code: {
            caption: 'دسترسی، پیمایش و ترکیب تاپل',
            lang: 'python',
            source: `point = (10, 20, 30)
print(point[0], point[-1])   # 10 30
print(point[1:])             # (20, 30)
print(len(point))            # 3
print(20 in point)           # True

# point[0] = 99  # TypeError: tuple does not support item assignment

for value in point:
    print(value)

for index, value in enumerate(point):
    print(index, value)

# ساخت تاپل جدید از قطعه‌ها (به‌روزرسانی)
updated = point[:1] + (99,) + point[2:]
print(updated)               # (10, 99, 30)

combined = point + (40, 50)
print(combined)              # (10, 20, 30, 40, 50)
print(point * 2)             # (10, 20, 30, 10, 20, 30)

# تاپل تک‌عضوی
single = (5,)
print(type(single), len(single))  # <class 'tuple'> 1`
        },
        extra: {
            caption: 'Unpacking، متدهای تاپل و namedtuple',
            lang: 'python',
            source: `from collections import namedtuple

person = ("Sara", 28, "Shiraz")
name, age, city = person
print(name, age, city)

first, *middle, last = (1, 2, 3, 4, 5)
print(first, middle, last)   # 1 [2, 3, 4] 5

scores = (18, 20, 18, 15, 18)
print(scores.count(18))      # 3
print(scores.index(20))      # 1
print(sum(scores), min(scores), max(scores))

# تبدیل برای ویرایش
as_list = list(scores)
as_list.append(19)
scores2 = tuple(as_list)
print(scores2)

Student = namedtuple("Student", ["name", "score"])
student = Student("Ali", 19)
print(student.name, student.score)  # Ali 19

# استفاده به‌عنوان کلید دیکشنری (چون تغییرناپذیر است)
locations = {(35.7, 51.4): "Tehran", (29.6, 52.5): "Shiraz"}
print(locations[(35.7, 51.4)])`
        },
        tip: 'برای رکوردهای ثابت و بازگشت چند مقدار از تابع تاپل را ترجیح دهید؛ اگر بعداً نیاز به تغییر اعضا پیدا کردید، لیست انتخاب درست‌تری است.'
    },
    {
        id: 'py-sets',
        num: '17',
        title: 'Python Sets',
        group: 'Data Structures',
        summary: 'مجموعه‌ها (Set) مجموعه‌ای از اعضای یکتا و بدون ترتیب مشخص هستند. برای حذف تکراری‌ها، بررسی سریع عضویت و انجام عملیات ریاضی مجموعه‌ها مثل اجتماع، اشتراک و تفاضل استفاده می‌شوند. نوع frozenset نسخهٔ تغییرناپذیر مجموعه است.',
        points: [
            'ساخت مجموعه: set = {1, 2, 3} یا set(iterable). مجموعهٔ خالی فقط با set() ساخته می‌شود، چون {} دیکشنری خالی است. اعضای تکراری به‌طور خودکار حذف می‌شوند.',
            'دسترسی به اعضای مجموعه با ایندکس ممکن نیست چون ترتیب مشخصی ندارد؛ برای بررسی وجود از in استفاده کنید و برای دیدن اعضا مجموعه را پیمایش کنید یا به لیست تبدیل کنید.',
            'افزودن اعضا: add(x) یک عضو اضافه می‌کند و update(iterable) چند عضو را اضافه می‌کند. افزودن عضو تکراری اثری ندارد و خطا نمی‌دهد.',
            'حذف اعضا: remove(x) عضو را حذف می‌کند و اگر نباشد KeyError می‌دهد؛ discard(x) بدون خطا حذف می‌کند؛ pop() عضوی تصادفی را حذف و برمی‌گرداند و clear() همه را پاک می‌کند.',
            'پیمایش مجموعه با for item in my_set انجام می‌شود؛ ترتیب خروجی تضمین‌شده نیست و ممکن است بین اجراها تغییر کند، پس منطق برنامه را به ترتیب اعضا وابسته نکنید.',
            'ترکیب مجموعه‌ها: union() یا عملگر | اجتماع، intersection() یا & اشتراک، difference() یا - تفاضل، symmetric_difference() یا ^ اعضای غیرمشترک را برمی‌گردانند؛ نسخه‌های *_update نیز مجموعه را درجا تغییر می‌دهند.',
            'متدهای مقایسه: issubset() بررسی می‌کند همهٔ اعضای مجموعه در دیگری باشد، issuperset() عکس آن و isdisjoint() بررسی می‌کند اشتراکی نداشته باشند. عملگرهای < و > نیز برای زیرمجموعه بودن به کار می‌روند.',
            'frozenset نوع تغییرناپذیر مجموعه است؛ قابل هش‌کردن است و می‌تواند کلید دیکشنری یا عضو مجموعهٔ دیگر شود. برای ساخت آن از frozenset(iterable) استفاده کنید و عملیات مجموعه‌ای روی آن نتیجهٔ frozenset می‌دهد.',
            'متدهای اصلی مجموعه: add، clear، copy، difference، difference_update، discard، intersection، intersection_update، isdisjoint، issubset، issuperset، pop، remove، symmetric_difference، symmetric_difference_update، union و update.'
        ],
        table: {
            headers: ['عملیات', 'عملگر', 'متد معادل', 'نتیجه'],
            rows: [
                ['اجتماع', 'a | b', 'a.union(b)', 'اعضای هر دو'],
                ['اشتراک', 'a & b', 'a.intersection(b)', 'اعضای مشترک'],
                ['تفاضل', 'a - b', 'a.difference(b)', 'اعضای a که در b نیستند'],
                ['تفاضل متقارن', 'a ^ b', 'a.symmetric_difference(b)', 'اعضای غیرمشترک'],
                ['افزودن', '—', 'a.add(x)', 'افزودن یک عضو'],
                ['افزودن چندتا', '—', 'a.update(b)', 'افزودن اعضای b'],
                ['حذف بی‌خطر', '—', 'a.discard(x)', 'حذف در صورت وجود'],
                ['حذف با خطا', '—', 'a.remove(x)', 'KeyError اگر نباشد'],
                ['زیرمجموعه', 'a <= b', 'a.issubset(b)', 'همهٔ a در b'],
                ['ابر‌مجموعه', 'a >= b', 'a.issuperset(b)', 'همهٔ b در a'],
                ['بی‌اشتراک', '—', 'a.isdisjoint(b)', 'اشتراک خالی']
            ]
        },
        code: {
            caption: 'ساخت مجموعه، افزودن، حذف، پیمایش و عملیات مجموعه‌ای',
            lang: 'python',
            source: `fruits = {"apple", "banana", "cherry", "apple"}
print(fruits)  # مجموعه تکراری‌ها را حذف می‌کند

fruits.add("orange")
fruits.update(["kiwi", "pear"])
print("banana" in fruits)  # True

fruits.discard("kiwi")
fruits.remove("orange")
print(fruits)

for fruit in fruits:
    print(fruit)

a = {1, 2, 3, 4}
b = {3, 4, 5, 6}
print(a | b)   # {1, 2, 3, 4, 5, 6}
print(a & b)   # {3, 4}
print(a - b)   # {1, 2}
print(a ^ b)   # {1, 2, 5, 6}

print(a.issubset({1, 2, 3, 4, 5}))  # True
print(a.isdisjoint({9, 10}))         # True`
        },
        extra: {
            caption: 'به‌روزرسانی درجا، frozenset و حذف تکراری‌های لیست',
            lang: 'python',
            source: `first = {1, 2, 3}
second = {3, 4, 5}

first.update(second)
print(first)  # {1, 2, 3, 4, 5}

numbers = {1, 2, 3, 4}
numbers.difference_update({2, 4})
print(numbers)  # {1, 3}

numbers.symmetric_difference_update({1, 5})
print(numbers)  # {3, 5}

frozen = frozenset([1, 2, 3])
print(type(frozen), frozen | {4})
# frozen.add(4)  # AttributeError: frozenset تغییرناپذیر است

items = ["a", "b", "a", "c", "b"]
unique = set(items)
print(unique, len(unique))

# مجموعه اعضای تغییرناپذیر می‌پذیرد؛ لیست یا دیکشنری قابل عضو شدن نیست
# bad = {[1, 2]}  # TypeError: unhashable type: 'list'
valid = {frozenset({1, 2}), frozenset({3})}
print(valid)`
        },
        tip: 'برای بررسی عضویت در داده‌های بزرگ set سریع‌تر از list است؛ اگر به ترتیب پایدار نیاز دارید از لیست یا دیکشنری مرتب‌شده استفاده کنید و به ترتیب پیمایش set تکیه نکنید.'
    },
    {
        id: 'py-dictionaries',
        num: '18',
        title: 'Python Dictionaries',
        group: 'Data Structures',
        summary: 'دیکشنری نگاشته‌ای از کلید به مقدار است که با کلیدهای یکتا و قابل هش دسترسی سریع می‌دهد و از پایتون ۳.۷ ترتیب درج را حفظ می‌کند. دسترسی، تغییر، افزودن، حذف، پیمایش، کپی، ساختار تودرتو و متدهای دیکشنری از مباحث اصلی آن هستند.',
        points: [
            'ساخت دیکشنری: {"name": "Ali", "age": 25} یا dict(name="Ali", age=25) یا dict([("name", "Ali")]). کلیدها باید یکتا و قابل هش باشند؛ کلید تکراری مقدار قبلی را بازنویسی می‌کند.',
            'دسترسی به مقدار: با brackets مثل person["name"] یا با get("name")؛ get برای کلید ناموجود به‌جای KeyError مقدار پیش‌فرض (پیش‌فرض None) برمی‌گرداند: person.get("phone", "ثبت نشده").',
            'تغییر مقدار موجود با d["name"] = "Sara" یا update({"city": "Tehran"})؛ افزودن کلید جدید نیز با همین انتساب انجام می‌شود. از پایتون ۳.۹ عملگر | دیکشنری جدید از ادغام دو دیکشنری می‌سازد و |= درجا ادغام می‌کند.',
            'حذف: del d["key"] (KeyError در نبود کلید)، pop("key", default) حذف و برگرداندن مقدار، popitem() حذف آخرین جفت درج‌شده و clear() پاک‌سازی کامل.',
            'پیمایش: for key in d روی کلیدها، for value in d.values() روی مقدارها و for key, value in d.items() روی جفت‌ها؛ d.keys() و d.values() و d.items() نمای پویا (View) از دیکشنری هستند.',
            'کپی دیکشنری: copy() یا dict(d) کپی سطحی می‌سازد؛ مقدارهای تودرتو (مثل لیست یا دیکشنری داخلی) همچنان مشترک‌اند. برای کپی کامل ساختار تودرتو از copy.deepcopy() استفاده کنید.',
            'دیکشنری‌های تودرتو: مقدار هر کلید می‌تواند دیکشنری دیگری باشد؛ دسترسی با d["user"]["name"] انجام می‌شود و برای اعضای اختیاری زنجیرهٔ get مثل d.get("user", {}).get("name") امن‌تر است.',
            'درک دیکشنری (Dict Comprehension): {key: value for item in iterable if condition} ساخت دیکشنری را فشرده می‌کند؛ مثلاً {n: n * n for n in range(1, 5)}.',
            'متدهای اصلی: clear، copy، fromkeys، get، items، keys، pop، popitem، setdefault، update و values. setdefault(key, default) اگر کلید نبود آن را با مقدار پیش‌فرض می‌سازد و برمی‌گرداند.',
            'دیکشنری برای نگاشت داده‌های ساخت‌یافته مثل رکورد کاربر، تنظیمات و JSON بسیار مناسب است؛ ترتیب درج حفظ می‌شود اما برای مرتب‌سازی نمایشی می‌توانید از sorted(d.items()) استفاده کنید.'
        ],
        table: {
            headers: ['عملیات', 'نمونه', 'نتیجه/توضیح'],
            rows: [
                ['دسترسی امن', 'd.get("phone", "-")', 'مقدار یا پیش‌فرض'],
                ['تغییر/افزودن', 'd["city"] = "Shiraz"', 'به‌روزرسانی یا درج'],
                ['ادغام', 'd | {"active": True}', 'دیکشنری جدید (3.9+)'],
                ['ادغام درجا', 'd.update(new_data)', 'تغییر d'],
                ['حذف', 'd.pop("age", None)', 'حذف و برگرداندن مقدار'],
                ['آخرین جفت', 'd.popitem()', 'حذف آخرین عضو درج‌شده'],
                ['کلیدها', 'list(d.keys())', 'فهرست کلیدها'],
                ['مقدارها', 'list(d.values())', 'فهرست مقدارها'],
                ['جفت‌ها', 'list(d.items())', 'فهرست (کلید، مقدار)'],
                ['پیش‌فرض', 'd.setdefault("views", 0)', 'درج در صورت نبود کلید'],
                ['کپی', 'd.copy()', 'کپی سطحی'],
                ['ساخت از کلیدها', 'dict.fromkeys(["a", "b"], 0)', '{"a": 0, "b": 0}']
            ]
        },
        code: {
            caption: 'ساخت، دسترسی، تغییر، حذف و پیمایش دیکشنری',
            lang: 'python',
            source: `person = {"name": "Ali", "age": 25, "city": "Tehran"}

print(person["name"])             # Ali
print(person.get("phone", "ثبت نشده"))

person["age"] = 26                 # تغییر
person["email"] = "ali@example.com"  # افزودن
person.update({"city": "Shiraz"})

for key in person:
    print(key, "->", person[key])

for key, value in person.items():
    print(f"{key}: {value}")

print(person.pop("email"))
print(person)

removed_key, removed_value = person.popitem()
print("آخرین جفت حذف‌شده:", removed_key, removed_value)`
        },
        extra: {
            caption: 'دیکشنری تودرتو، کپی، comprehension و ادغام',
            lang: 'python',
            source: `import copy

user = {
    "name": "Sara",
    "address": {"city": "Isfahan", "zip": "8134567890"},
    "roles": ["admin", "editor"]
}

print(user["address"]["city"])
print(user.get("phone", {}).get("number", "ندارد"))

shallow = user.copy()
deep = copy.deepcopy(user)
user["address"]["city"] = "Tehran"
user["roles"].append("viewer")

print("shallow:", shallow["address"]["city"], shallow["roles"])
print("deep:", deep["address"]["city"], deep["roles"])

squares = {n: n * n for n in range(1, 6)}
print(squares)

defaults = {"theme": "light", "lang": "fa"}
settings = {"theme": "dark"}
merged = defaults | settings
print(merged)

counts = {}
for word in "apple banana apple cherry banana apple".split():
    counts[word] = counts.get(word, 0) + 1
print(counts)

print(dict.fromkeys(["a", "b", "c"], 0))
print(list(squares.keys()), list(squares.values()))`
        },
        tip: 'برای کلیدهای احتمالی از get یا setdefault استفاده کنید تا KeyError رخ ندهد؛ در ساختارهای تودرتو به کپی سطحی اکتفا نکنید و در صورت نیاز deepcopy بگیرید.'
    }
);
