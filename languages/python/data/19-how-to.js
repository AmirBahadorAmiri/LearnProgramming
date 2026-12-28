COURSE_LESSONS.push(
    {
        id: 'py-howto-remove-list-duplicates',
        num: '174',
        title: 'Remove List Duplicates',
        group: 'Python How To',
        summary: 'حذف مقادیر تکراری از لیست در پایتون چند راه دارد: استفاده از set برای حذف سریع، دیکشنری یا حلقه برای حفظ ترتیب، و انتخاب دستی بر اساس شرط. انتخاب روش به نیاز به ترتیب و نوع داده بستگی دارد.',
        points: [
            'سریع بدون حفظ ترتیب: list(set(items)) تکراری‌ها را حذف می‌کند اما ترتیب اصلی حفظ نمی‌شود و عناصر باید hashable باشند.',
            'حفظ ترتیب: list(dict.fromkeys(items)) در پایتون ۳.۷+ ترتیب اولین ظهور را حفظ می‌کند و برای رشته، عدد و تاپل مناسب است.',
            'لیست دیکشنری‌ها: چون دیکشنری hashable نیست، با کلید یکتا مثل id از دیکشنری کمکی یا حلقه با مجموعهٔ شناسه‌ها استفاده کنید.',
            'نسخهٔ شرطی: با حلقه و مجموعهٔ seen هر عنصر را فقط اگر قبلاً دیده نشده اضافه کنید؛ این روش قابل تعمیم به شرط‌های خاص است.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['set', 'list(set(items))', 'سریع، بدون ترتیب'],
                ['dict.fromkeys', 'list(dict.fromkeys(items))', 'حفظ ترتیب'],
                ['حلقه + seen', 'اگر item not in seen', 'قابل تعمیم'],
                ['دیکشنری‌ها', 'کلید یکتا مثل id', 'نیازمند hashable']
            ]
        },
        code: {
            caption: 'سه روش حذف تکراری با حفظ ترتیب',
            lang: 'python',
            source: `items = ["a", "b", "a", "c", "b", "d"]

fast = list(set(items))
ordered = list(dict.fromkeys(items))

seen = set()
manual = []
for item in items:
    if item not in seen:
        seen.add(item)
        manual.append(item)

print("set:", fast)
print("dict:", ordered)
print("manual:", manual)
print("equal:", ordered == manual)
`
        },
        extra: {
            caption: 'حذف تکراری از لیست دیکشنری‌ها بر اساس کلید',
            lang: 'python',
            source: `users = [
    {"id": 1, "name": "سارا"},
    {"id": 2, "name": "علی"},
    {"id": 1, "name": "سارا (تکراری)"},
    {"id": 3, "name": "مریم"},
]

seen_ids = set()
unique_users = []
for user in users:
    if user["id"] not in seen_ids:
        seen_ids.add(user["id"])
        unique_users.append(user)

print(unique_users)
print("count:", len(unique_users))
`
        },
        tip: 'اگر داده نامرتب است و به ترتیب اهمیت نمی‌دهید set سریع‌ترین گزینه است؛ در غیر این صورت dict.fromkeys خواناترین راه است. عناصر unhashable مثل لیست را نمی‌توان در set گذاشت و باید با کلید یا حلقهٔ شرطی حذف کرد.'
    },
    {
        id: 'py-howto-reverse-string',
        num: '175',
        title: 'Reverse a String',
        group: 'Python How To',
        summary: 'معکوس‌کردن رشته در پایتون با برش [::-1] در یک خط انجام می‌شود. روش‌های دیگری مثل reversed و join یا حلقه برای شرایط خاص و رشته‌های طولانی‌تر وجود دارند.',
        points: [
            'برش: text[::-1] رشته را از انتها به ابتدا برمی‌گرداند؛ این روش سریع‌ترین و رایج‌ترین راه است و رشتهٔ خالی را هم درست برمی‌گرداند.',
            'reversed و join: "".join(reversed(text)) با تکرار برعکس می‌سازد؛ برای نمایش عمومی یا اتصال با جداکنندهٔ دلخواه قابل استفاده است.',
            'حلقه: حلقهٔ ساده یا list comprehension با accumulate/کاهیدن رشته می‌تواند باشد اما در پایتون معمولاً کندتر از برش است.',
            'کلمه‌ها: برای معکوس‌کردن ترتیب کلمات جمله از split و join استفاده کنید: " ".join(text.split()[::-1])؛ معکوس‌کردن کاراکترها داخل هر کلمه را تغییر نمی‌دهد.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['برش', 'text[::-1]', 'سریع و کوتاه'],
                ['reversed', '"".join(reversed(text))', 'خوانا'],
                ['کلمات', '" ".join(text.split()[::-1])', 'معکوس ترتیب کلمات'],
                ['پالیندروم', 'text == text[::-1]', 'بررسی تقارن رشته']
            ]
        },
        code: {
            caption: 'معکوس‌کردن رشته و بررسی پالیندروم',
            lang: 'python',
            source: `def reverse_string(text):
    return text[::-1]

def is_palindrome(text):
    cleaned = "".join(ch.lower() for ch in text if ch.isalnum())
    return cleaned == cleaned[::-1]

print(reverse_string("Python"))
print(reverse_string(""))
print("".join(reversed("سلام")))
print(is_palindrome("رادار"))
print(is_palindrome("سلام"))
`
        },
        extra: {
            caption: 'معکوس‌کردن ترتیب کلمات و کاراکترها',
            lang: 'python',
            source: `sentence = "پایتون یک زبان است"
print("chars:", sentence[::-1])
print("words:", " ".join(sentence.split()[::-1]))

words = sentence.split()
reversed_words = " ".join(word[::-1] for word in words)
print("each word reversed:", reversed_words)

text = "abc"
result = ""
for ch in text:
    result = ch + result
print("loop:", result)
`
        },
        tip: 'برای معکوس‌کردن رشتهٔ معمولی برش [::-1] را به کار ببرید و از تبدیل بی‌دلیل به لیست پرهیز کنید؛ اگر می‌خواهید ترتیب کلمات را برعکس کنید، split و join را با معکوس‌کردن برش ترکیب نکنید.'
    },
    {
        id: 'py-howto-add-two-numbers',
        num: '176',
        title: 'Add Two Numbers',
        group: 'Python How To',
        summary: 'جمع دو عدد در پایتون با عملگر + انجام می‌شود و برای دریافت از کاربر باید ورودی رشته‌ای را با int یا float تبدیل کرد. مدیریت خطای ورودی نامعتبر بخش مهم یک برنامهٔ درست است.',
        points: [
            'جمع مستقیم: number1 = 5 و number2 = 3 و print(number1 + number2)؛ برای اعداد اعشاری float و برای اعداد بزرگ int پایتون دقت دلخواه دارد.',
            'ورودی کاربر: input() همیشه رشته برمی‌گرداند؛ int(input("...")) یا float(...) برای تبدیل است و جمع دو رشته بدون تبدیل فقط آن‌ها را به هم می‌چسباند.',
            'مدیریت خطا: اگر کاربر مقدار غیرعددی وارد کند ValueError رخ می‌دهد؛ با try/except و حلقه می‌توان ورودی را دوباره پرسید.',
            'تابع جمع: def add(a, b): return a + b برای تست‌پذیری و استفادهٔ مجدد؛ برای جمع چند عدد از sum([...]) استفاده کنید.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['عملگر', 'a + b', 'جمع عددی'],
                ['ورودی', 'int(input(...))', 'تبدیل از رشته'],
                ['اعشار', 'float(input(...))', 'عدد اعشاری'],
                ['جمع چند عدد', 'sum(numbers)', 'لیست/تاپل'],
                ['خطا', 'ValueError', 'ورودی نامعتبر']
            ]
        },
        code: {
            caption: 'جمع دو عدد با ورودی کاربر و مدیریت خطا',
            lang: 'python',
            source: `def read_number(prompt):
    while True:
        raw = input(prompt)
        try:
            return float(raw)
        except ValueError:
            print("لطفاً یک عدد معتبر وارد کنید.")

def add(a, b):
    return a + b

if __name__ == "__main__":
    first = read_number("عدد اول: ")
    second = read_number("عدد دوم: ")
    total = add(first, second)
    if total.is_integer():
        print("جمع:", int(total))
    else:
        print("جمع:", total)
`
        },
        extra: {
            caption: 'جمع ساده، اعداد بزرگ و چند عدد',
            lang: 'python',
            source: `a = 125
b = 38
print("sum:", a + b)

big1 = 10 ** 30
big2 = 5 * 10 ** 29
print("big sum:", big1 + big2)

numbers = [12, 7.5, 3]
print("sum list:", sum(numbers))

def add_numbers(*values):
    return sum(values)

print("add_numbers:", add_numbers(1, 2, 3, 4))
`
        },
        tip: 'اگر ورودی کاربر را بدون تبدیل با + جمع کنید نتیجه الحاق رشته است نه جمع عددی؛ همیشه ورودی را اعتبارسنجی و با try/except خطای ValueError را مدیریت کنید.'
    }
);
