COURSE_LESSONS.push(
    {
        id: 'py-dsa-intro',
        num: '121',
        title: 'Python DSA',
        group: 'Python Data Structures and Algorithms (DSA)',
        summary: 'ساختار داده شکل ذخیره و سازمان‌دهی داده و الگوریتم مجموعه‌ای از گام‌های حل مسئله است. انتخاب ساختار داده مناسب و تحلیل پیچیدگی زمانی/حافظه، پایهٔ نوشتن کد سریع و مقیاس‌پذیر در پایتون است.',
        points: [
            'ساختار داده: لیست، دیکشنری، مجموعه، پشته، صف، درخت و گراف هر کدام الگوی دسترسی و هزینهٔ عملیات متفاوتی دارند؛ انتخاب بر اساس نوع عملیات پرتکرار انجام می‌شود.',
            'پیچیدگی زمانی: نماد Big-O رشد زمان اجرا با اندازهٔ ورودی n را توصیف می‌کند: O(1) ثابت، O(log n) لگاریتمی، O(n) خطی، O(n log n) و O(n²)؛ الگوریتم‌ها را بر اساس بدترین حالت مقایسه می‌کنیم.',
            'پیچیدگی حافظه: علاوه بر زمان، فضای اضافی مصرفی مهم است؛ مرتب‌سازی درجا حافظهٔ O(1) و ادغام درجا O(log n) یا O(n) مصرف می‌کند.',
            'ابزار سنجش: timeit برای زمان‌گیری کوچک و cProfile برای پروفایل عملکرد؛ اما تحلیل Big-O مستقل از سخت‌افزار و ورودی خاص است.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['ساختار داده', 'ذخیره و سازمان‌دهی', 'انتخاب بر اساس عملیات'],
                ['الگوریتم', 'گام‌های حل مسئله', 'درستی + کارایی'],
                ['Big-O', 'رشد با n', 'بدترین حالت'],
                ['timeit', 'timeit.timeit(...)', 'اندازه‌گیری زمان']
            ]
        },
        code: {
            caption: 'مقایسهٔ جستجوی خطی O(n) و مجموعه O(1)',
            lang: 'python',
            source: `import timeit

data_list = list(range(100_000))
data_set = set(data_list)

def linear_search(items, target):
    for item in items:
        if item == target:
            return True
    return False

print("list search:", round(timeit.timeit(lambda: 99_999 in data_list, number=1000), 4))
print("set search: ", round(timeit.timeit(lambda: 99_999 in data_set, number=1000), 4))
print("linear func:", linear_search(data_list, 99_999))
`
        },
        extra: {
            caption: 'شمارش گام‌های یک الگوریتم ساده',
            lang: 'python',
            source: `def has_duplicate(values):
    seen = set()
    steps = 0
    for value in values:
        steps += 1
        if value in seen:
            return True, steps
        seen.add(value)
    return False, steps

print(has_duplicate([1, 2, 3, 4]))
print(has_duplicate([1, 2, 3, 2]))
# زمان O(n) به جای مقایسهٔ همهٔ جفت‌ها O(n²)
`
        },
        tip: 'قبل از بهینه‌سازی، پیچیدگی الگوریتم را تحلیل کنید: حذف یک حلقهٔ تودرتو یا جایگزینی جستجوی لیست با مجموعه اغلب بیشتر از ریزبهینه‌سازی کد سرعت می‌آورد.'
    },
    {
        id: 'py-dsa-lists-arrays',
        num: '122',
        title: 'Lists and Arrays',
        group: 'Python Data Structures and Algorithms (DSA)',
        summary: 'لیست پایتون آرایهٔ پویا از اشاره‌گرها است که دسترسی با اندیس O(1) دارد اما درج/حذف در میانه O(n) است. array.array و numpy.ndarray آرایه‌های پیوسته با نوع دادهٔ ثابت و حافظهٔ کاراتر هستند.',
        points: [
            'لیست: append و pop از انتها O(1) میانگین، دسترسی lst[i] و تغییر آن O(1)، insert/remove در میانه O(n) چون عناصر جابه‌جا می‌شوند.',
            'پیمایش و برش: حلقهٔ مستقیم یا enumerate برای خواندن، برش lst[a:b] کپی O(k) می‌سازد؛ در حلقه‌های بزرگ از برش‌های غیرضروری پرهیز کنید.',
            'array.array: آرایهٔ تایپ‌دار پیوسته مثل array("i", [1, 2, 3]) که حافظهٔ کمتری مصرف می‌کند اما تنها اعداد/کاراکتر هم‌نوع را نگه می‌دارد.',
            'NumPy: np.array برای محاسبات برداری و ماتریسی با کارایی بالا؛ برای عملیات عددی سنگین بسیار سریع‌تر از حلقه روی لیست است.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['دسترسی', 'lst[i]', 'O(1)'],
                ['افزودن انتها', 'append(x) / pop()', 'O(1) میانگین'],
                ['درج میانه', 'insert(i, x)', 'O(n)'],
                ['آرایهٔ تایپ‌دار', 'array(\'i\', [...])', 'حافظهٔ پیوسته'],
                ['محاسبات عددی', 'numpy.array', 'عملیات برداری']
            ]
        },
        code: {
            caption: 'مقایسهٔ هزینهٔ عملیات لیست و آرایه',
            lang: 'python',
            source: `import time
from array import array
import numpy as np

n = 200_000
lst = list(range(n))
arr = array("i", range(n))
np_arr = np.arange(n)

start = time.perf_counter()
_ = [x * 2 for x in lst]
print("list comprehension:", round(time.perf_counter() - start, 4))

start = time.perf_counter()
_ = arr[0]
print("array index:", round(time.perf_counter() - start, 6))

start = time.perf_counter()
_ = np_arr * 2
print("numpy vectorized:", round(time.perf_counter() - start, 4))

start = time.perf_counter()
lst.insert(0, -1)
print("list insert front:", round(time.perf_counter() - start, 6))
`
        },
        extra: {
            caption: 'حذف عناصر تکراری با حفظ ترتیب',
            lang: 'python',
            source: `def unique_ordered(items):
    seen = set()
    result = []
    for item in items:
        if item not in seen:
            seen.add(item)
            result.append(item)
    return result

values = [3, 1, 2, 3, 4, 1, 5]
print(unique_ordered(values))
print(unique_ordered(["a", "b", "a", "c"]))
`
        },
        tip: 'برای صف از list.pop(0) استفاده نکنید چون O(n) است؛ به جای آن از collections.deque با popleft در O(1) استفاده کنید.'
    },
    {
        id: 'py-dsa-stacks',
        num: '123',
        title: 'Stacks',
        group: 'Python Data Structures and Algorithms (DSA)',
        summary: 'پشته ساختار داده LIFO (آخرین ورودی، اولین خروجی) است. عملیات push، pop، peek و isEmpty در O(1) انجام می‌شوند و در پایتون با لیست یا deque به‌سادگی پیاده می‌شوند.',
        points: [
            'عملیات: push با append، pop با pop از انتها، peek با lst[-1] و بررسی خالی بودن با not lst؛ همه در O(1).',
            'پیاده‌سازی: کلاس Stack روی list یا collections.deque؛ لیست برای پشته مناسب است چون عملیات از انتها انجام می‌شود.',
            'کاربردها: بررسی تعادل پرانتزها، ارزیابی عبارت پسوندی (Postfix)، undo/redo، پیمایش DFS با پشته و بازگشت (call stack).',
            'خطاها: pop یا peek روی پشتهٔ خالی باید خطا بدهد یا None برگرداند؛ در پیاده‌سازی حرفه‌ای قبل از pop خالی نبودن را بررسی کنید.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['push', 'stack.append(x)', 'O(1)'],
                ['pop', 'stack.pop()', 'آخرین عنصر، O(1)'],
                ['peek', 'stack[-1]', 'بدون حذف'],
                ['خالی', 'len(stack) == 0', 'بررسی سریع']
            ]
        },
        code: {
            caption: 'بررسی تعادل پرانتزها با پشته',
            lang: 'python',
            source: `def is_balanced(text):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in text:
        if ch in "([{":
            stack.append(ch)
        elif ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
    return not stack

for sample in ["(a+b)*c", "{[(x)]}", "(a[b)]", "((()))"]:
    print(sample, "->", is_balanced(sample))
`
        },
        extra: {
            caption: 'کلاس Stack و ارزیابی عبارت پسوندی',
            lang: 'python',
            source: `class Stack:
    def __init__(self):
        self.items = []

    def push(self, item):
        self.items.append(item)

    def pop(self):
        if not self.items:
            raise IndexError("stack is empty")
        return self.items.pop()

    def peek(self):
        return self.items[-1] if self.items else None

    def __len__(self):
        return len(self.items)


def eval_postfix(expr):
    stack = Stack()
    for token in expr.split():
        if token in {"+", "-", "*", "/"}:
            b, a = stack.pop(), stack.pop()
            result = {"+": a + b, "-": a - b, "*": a * b, "/": a / b}[token]
            stack.push(result)
        else:
            stack.push(float(token))
    return stack.pop()

print(eval_postfix("3 4 + 2 *"))
print(len(Stack()))
`
        },
        tip: 'در پایتون list برای پشته کافی و سریع است؛ از insert(0) یا pop(0) به‌جای append/pop استفاده نکنید چون عملیات O(n) و کل مزیت پشته را از بین می‌برد.'
    },
    {
        id: 'py-dsa-queues',
        num: '124',
        title: 'Queues',
        group: 'Python Data Structures and Algorithms (DSA)',
        summary: 'صف ساختار داده FIFO (اولین ورودی، اولین خروجی) است. عناصر از انتها اضافه و از ابتدا حذف می‌شوند؛ collections.deque این عملیات را در O(1) انجام می‌دهد.',
        points: [
            'عملیات: enqueue با append، dequeue با popleft، peek با deque[0] و بررسی خالی بودن با not queue؛ همه O(1).',
            'چرا deque: list.pop(0) بقیهٔ عناصر را جابه‌جا می‌کند و O(n) است؛ deque آرایهٔ دوطرفهٔ پیاده‌سازی‌شده در C است و از هر دو سر سریع عمل می‌کند.',
            'کاربردها: صف پردازش کارها، BFS در گراف، مدیریت درخواست‌ها، صف چاپ و شبیه‌سازی صف بانک یا فروشگاه.',
            'انواع: deque دوطرفه اجازهٔ appendleft/pop را هم می‌دهد؛ PriorityQueue و heapq صف اولویت‌دار با هزینهٔ O(log n) ارائه می‌دهند.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['ورود', 'q.append(x)', 'به انتها، O(1)'],
                ['خروج', 'q.popleft()', 'از ابتدا، O(1)'],
                ['ابتدا', 'q[0]', 'بدون حذف'],
                ['صف اولویت‌دار', 'heapq / PriorityQueue', 'خروج بر اساس اولویت']
            ]
        },
        code: {
            caption: 'پیاده‌سازی صف با deque',
            lang: 'python',
            source: `from collections import deque

class Queue:
    def __init__(self):
        self.items = deque()

    def enqueue(self, item):
        self.items.append(item)

    def dequeue(self):
        if not self.items:
            raise IndexError("queue is empty")
        return self.items.popleft()

    def peek(self):
        return self.items[0] if self.items else None

    def __len__(self):
        return len(self.items)


q = Queue()
for value in [10, 20, 30]:
    q.enqueue(value)
print("peek:", q.peek())
print("dequeue:", q.dequeue())
print("remaining:", list(q.items))
`
        },
        extra: {
            caption: 'صف اولویت‌دار با heapq',
            lang: 'python',
            source: `import heapq

tasks = []
heapq.heappush(tasks, (3, "ارسال ایمیل"))
heapq.heappush(tasks, (1, "پاسخ به مشتری"))
heapq.heappush(tasks, (2, "پشتیبان‌گیری"))

while tasks:
    priority, name = heapq.heappop(tasks)
    print(priority, name)
`
        },
        tip: 'هیچ‌گاه در حلقه‌های سنگین از list.pop(0) برای صف استفاده نکنید؛ deque جایگزین مستقیم و استاندارد است و برای صف اولویت‌دار از heapq یا queue.PriorityQueue استفاده کنید.'
    },
    {
        id: 'py-dsa-linked-lists',
        num: '125',
        title: 'Linked Lists',
        group: 'Python Data Structures and Algorithms (DSA)',
        summary: 'لیست پیوندی مجموعه‌ای از گره‌ها است که هر گره داده و اشاره‌گر به گره بعدی را نگه می‌دارد. برخلاف آرایه، درج و حذف در ابتدا O(1) است اما دسترسی به اندیس i نیازمند پیمایش O(n) است.',
        points: [
            'گره: کلاس Node با دو ویژگی data و next؛ گره آخر next=None دارد و سر لیست (head) تنها نقطهٔ ورود است.',
            'لیست یک‌طرفه: درج در ابتدا O(1)، افزودن به انتها O(n) بدون نگه‌داشتن tail، جستجو و حذف گره با مقدار O(n).',
            'لیست دوطرفه: هر گره prev و next دارد؛ حذف گره معلوم و پیمایش دوطرفه را ممکن می‌کند اما حافظهٔ بیشتری مصرف می‌شود.',
            'کاربرد: پیاده‌سازی پشته/صف، مدیریت حافظه در زبان‌هایی مثل C، ساختارهای LRU Cache (با لیست دوطرفه + دیکشنری) و در پایتون بیشتر برای یادگیری مفاهیم.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['درج ابتدا', 'O(1)', 'تغییر head'],
                ['دسترسی اندیس', 'O(n)', 'پیمایش گره‌به‌گره'],
                ['جستجو/حذف', 'O(n)', 'بدون دسترسی تصادفی'],
                ['مزیت', 'درج/حذف پویا', 'بدون جابه‌جایی آرایه']
            ]
        },
        code: {
            caption: 'لیست پیوندی یک‌طرفه با درج و حذف',
            lang: 'python',
            source: `class Node:
    def __init__(self, data):
        self.data = data
        self.next = None


class LinkedList:
    def __init__(self):
        self.head = None

    def prepend(self, data):
        node = Node(data)
        node.next = self.head
        self.head = node

    def append(self, data):
        node = Node(data)
        if not self.head:
            self.head = node
            return
        current = self.head
        while current.next:
            current = current.next
        current.next = node

    def remove(self, data):
        if self.head and self.head.data == data:
            self.head = self.head.next
            return True
        current = self.head
        while current and current.next:
            if current.next.data == data:
                current.next = current.next.next
                return True
            current = current.next
        return False

    def to_list(self):
        result, current = [], self.head
        while current:
            result.append(current.data)
            current = current.next
        return result


ll = LinkedList()
ll.append("A")
ll.append("B")
ll.prepend("Z")
print(ll.to_list())
print("removed B:", ll.remove("B"))
print(ll.to_list())
`
        },
        extra: {
            caption: 'معکوس‌کردن لیست پیوندی در O(n)',
            lang: 'python',
            source: `class Node:
    def __init__(self, value, nxt=None):
        self.value = value
        self.next = nxt


def reverse(head):
    prev = None
    current = head
    while current:
        nxt = current.next
        current.next = prev
        prev = current
        current = nxt
    return prev


head = Node(1, Node(2, Node(3, Node(4))))
reversed_head = reverse(head)
values = []
while reversed_head:
    values.append(reversed_head.value)
    reversed_head = reversed_head.next
print(values)
`
        },
        tip: 'برای دسترسی تصادفی یا پیمایش ساده معمولاً list پایتون سریع‌تر و ساده‌تر است؛ لیست پیوندی را زمانی به کار ببرید که درج/حذف مکرر در ابتدا یا ارجاع پایدار به گره‌ها نیاز دارید.'
    },
    {
        id: 'py-dsa-hash-tables',
        num: '126',
        title: 'Hash Tables',
        group: 'Python Data Structures and Algorithms (DSA)',
        summary: 'جدول هش داده را با تابع هش به اندیس آرایه نگاشت می‌کند و جستجو، درج و حذف را به‌طور میانگین در O(1) انجام می‌دهد. dict و set در پایتون پیاده‌سازی جدول هش هستند.',
        points: [
            'مکانیزم: تابع هش کلید را به عددی تبدیل و با اندازهٔ جدول باقی‌مانده (mod) اندیس را می‌دهد؛ اگر دو کلید اندیس یکسان بگیرند، برخورد (Collision) رخ می‌دهد.',
            'روش‌های حل برخورد: زنجیره‌سازی (لیست پیوندی در هر خانه) یا آدرس‌دهی باز (کاوش خطی/درجه‌دو)؛ پایتون از روش آدرس‌دهی باز استفاده می‌کند.',
            'عملکرد: O(1) میانگین برای جستجو/درج/حذف و O(n) در بدترین حالت؛ وقتی ضریب بار (تعداد عناصر تقسیم بر ظرفیت) بالا برود جدول بازآرایی (resize) می‌شود.',
            'در پایتون: dict برای جفت کلید-مقدار، set برای اعضا، defaultdict و Counter؛ کلیدها باید hashable باشند (اعداد، رشته، تاپل) و لیست/دیکشنری نیستند.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['جستجو', 'key in dict', 'O(1) میانگین'],
                ['درج/به‌روزرسانی', 'd[key] = value', 'O(1) میانگین'],
                ['حذف', 'del d[key]', 'O(1) میانگین'],
                ['مجموعه', 'set([...])', 'عضویت سریع'],
                ['کلید hashable', 'int / str / tuple', 'نه list/dict']
            ]
        },
        code: {
            caption: 'دفعات تکرار کلمات با دیکشنری',
            lang: 'python',
            source: `from collections import Counter

sentence = "پایتون ساده است و پایتون سریع است"
words = sentence.split()
counts = {}
for word in words:
    counts[word] = counts.get(word, 0) + 1

print(counts)
print(Counter(words).most_common(2))
print("پایتون in counts:", "پایتون" in counts)
del counts["و"]
print("after delete:", counts)
`
        },
        extra: {
            caption: 'پیاده‌سازی سادهٔ جدول هش با زنجیره‌سازی',
            lang: 'python',
            source: `class HashTable:
    def __init__(self, size=7):
        self.size = size
        self.buckets = [[] for _ in range(size)]

    def _index(self, key):
        return hash(key) % self.size

    def put(self, key, value):
        bucket = self.buckets[self._index(key)]
        for i, (k, _) in enumerate(bucket):
            if k == key:
                bucket[i] = (key, value)
                return
        bucket.append((key, value))

    def get(self, key, default=None):
        for k, v in self.buckets[self._index(key)]:
            if k == key:
                return v
        return default

    def remove(self, key):
        bucket = self.buckets[self._index(key)]
        for i, (k, _) in enumerate(bucket):
            if k == key:
                bucket.pop(i)
                return True
        return False


table = HashTable()
table.put("ali", 20)
table.put("sara", 21)
print(table.get("ali"), table.get("unknown", -1))
print("remove sara:", table.remove("sara"), "| get:", table.get("sara"))
`
        },
        tip: 'از پایتون dict به‌عنوان جدول هش آماده استفاده کنید و پیاده‌سازی دستی را برای یادگیری نگه دارید؛ برای کلید ترکیبی از تاپل استفاده کنید و هرگز کلیدهای تغییرپذیر مثل list را به عنوان کلید نگذارید.'
    },
    {
        id: 'py-dsa-trees',
        num: '127',
        title: 'Trees',
        group: 'Python Data Structures and Algorithms (DSA)',
        summary: 'درخت ساختار داده سلسله‌مراتبی بدون چرخه است که از گره ریشه شروع می‌شود و هر گره می‌تواند فرزند داشته باشد. درخت‌ها برای نمایش سلسله‌مراتب، فایل‌سیستم، ساختار سازمانی و پایهٔ درخت‌های جستجو و هیپ به کار می‌روند.',
        points: [
            'اصطلاحات: ریشه (root) گره بدون والد، برگ (leaf) گره بدون فرزند، عمق (depth) تعداد یال از ریشه و ارتفاع درخت بیشترین عمق است.',
            'انواع: درخت دودویی (حداکثر دو فرزند)، درخت جستجوی دودویی، درخت AVL، هیپ (درخت کامل با ترتیب والد-فرزند) و درخت عمومی با لیست فرزندان.',
            'پیمایش: پیش‌ترتیب (ریشه-چپ-راست)، میان‌ترتیب (چپ-ریشه-راست)، پس‌ترتیب (چپ-راست-ریشه) و سطحی (BFS با صف).',
            'نمایش در پایتون: کلاس Node با مقدار و لیست فرزندان یا ارجاع چپ/راست؛ درخت عمومی را می‌توان با دیکشنری نیز نمایش داد.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['ریشه', 'root', 'بدون والد'],
                ['برگ', 'leaf', 'بدون فرزند'],
                ['ارتفاع', 'height', 'بیشترین عمق'],
                ['پیمایش سطحی', 'BFS با deque', 'سطح‌به‌سطح']
            ]
        },
        code: {
            caption: 'ساخت درخت عمومی و پیمایش‌ها',
            lang: 'python',
            source: `from collections import deque


class TreeNode:
    def __init__(self, value):
        self.value = value
        self.children = []

    def add_child(self, value):
        child = TreeNode(value)
        self.children.append(child)
        return child


root = TreeNode("ریشه")
it = root.add_child("فناوری")
root.add_child("فروش")
it.add_child("پایتون")
it.add_child("وب")


def preorder(node):
    result = [node.value]
    for child in node.children:
        result.extend(preorder(child))
    return result


def level_order(root):
    result, queue = [], deque([root])
    while queue:
        node = queue.popleft()
        result.append(node.value)
        queue.extend(node.children)
    return result


print("preorder:", preorder(root))
print("level:", level_order(root))
`
        },
        extra: {
            caption: 'ارتفاع درخت و پیمایش پس‌ترتیب',
            lang: 'python',
            source: `class Node:
    def __init__(self, value):
        self.value = value
        self.children = []

    def add(self, value):
        self.children.append(Node(value))
        return self


def height(node):
    if not node.children:
        return 0
    return 1 + max(height(child) for child in node.children)


def postorder(node):
    result = []
    for child in node.children:
        result.extend(postorder(child))
    result.append(node.value)
    return result


root = Node("a")
b = root.add("b")
root.add("c")
b.add("d")
print("height:", height(root))
print("postorder:", postorder(root))
`
        },
        tip: 'برای درخت‌های عمومی، پیمایش بازگشتی ساده و خوانا است اما در درخت‌های بسیار عمیق به محدودیت بازگشت پایتون می‌رسید؛ در آن حالت پیمایش مبتنی بر پشتهٔ صریح یا BFS را به کار ببرید.'
    },
    {
        id: 'py-dsa-binary-trees',
        num: '128',
        title: 'Binary Trees',
        group: 'Python Data Structures and Algorithms (DSA)',
        summary: 'درخت دودویی درختی است که هر گره حداکثر دو فرزند چپ و راست دارد. پیمایش‌های مختلف آن پایهٔ بسیاری از الگوریتم‌ها و ساختارهایی مانند درخت جستجوی دودویی و هیپ هستند.',
        points: [
            'گره: کلاس Node با value، left و right؛ گره بدون فرزند برگ است و می‌توان درخت خالی را با None نشان داد.',
            'پیمایش‌های عمقی: inorder (چپ-ریشه-راست)، preorder (ریشه-چپ-راست) و postorder (چپ-راست-ریشه)؛ هر سه O(n) هستند.',
            'پیمایش سطحی: BFS با صف از ریشه شروع و سطح‌به‌سطح فرزندان را بازدید می‌کند؛ برای یافتن کوتاه‌ترین مسیر در درخت مفید است.',
            'انواع ویژه: درخت کامل (همهٔ سطح‌ها پر جز آخرین)، درخت پُر (هر گره ۰ یا ۲ فرزند) و درخت متوازن که اختلاف ارتفاع زیردرخت‌های هر گره محدود است.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['inorder', 'چپ، ریشه، راست', 'در BST ترتیب صعودی'],
                ['preorder', 'ریشه، چپ، راست', 'کپی/سریال‌سازی درخت'],
                ['postorder', 'چپ، راست، ریشه', 'حذف/محاسبهٔ ارتفاع'],
                ['BFS', 'صف + سطح‌ها', 'کوتاه‌ترین مسیر']
            ]
        },
        code: {
            caption: 'پیمایش inorder، preorder و postorder',
            lang: 'python',
            source: `class Node:
    def __init__(self, value, left=None, right=None):
        self.value = value
        self.left = left
        self.right = right


root = Node(1, Node(2, Node(4), Node(5)), Node(3))


def inorder(node):
    return inorder(node.left) + [node.value] + inorder(node.right) if node else []


def preorder(node):
    return [node.value] + preorder(node.left) + preorder(node.right) if node else []


def postorder(node):
    return postorder(node.left) + postorder(node.right) + [node.value] if node else []


print("inorder:  ", inorder(root))
print("preorder: ", preorder(root))
print("postorder:", postorder(root))
`
        },
        extra: {
            caption: 'ارتفاع و پیمایش سطحی درخت دودویی',
            lang: 'python',
            source: `from collections import deque

class Node:
    def __init__(self, value, left=None, right=None):
        self.value = value
        self.left = left
        self.right = right


def height(node):
    if node is None:
        return 0
    return 1 + max(height(node.left), height(node.right))


def level_order(root):
    levels, queue = [], deque([root])
    while queue:
        level = []
        for _ in range(len(queue)):
            node = queue.popleft()
            level.append(node.value)
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)
        levels.append(level)
    return levels


root = Node(1, Node(2, Node(4), Node(5)), Node(3))
print("height:", height(root))
print("levels:", level_order(root))
`
        },
        tip: 'درخت دودویی حداکثر دو فرزند دارد اما لزوماً مرتب نیست؛ برای جستجوی سریع باید درخت جستجوی دودویی یا AVL باشد. پیمایش inorder در BST همیشه مقادیر را صعودی می‌دهد.'
    },
    {
        id: 'py-dsa-bst',
        num: '129',
        title: 'Binary Search Trees',
        group: 'Python Data Structures and Algorithms (DSA)',
        summary: 'درخت جستجوی دودویی (BST) درختی دودویی است که در آن همهٔ مقادیر زیردرخت چپ کوچک‌تر و همهٔ مقادیر زیردرخت راست بزرگ‌تر از گره هستند. این ویژگی جستجو، درج و حذف را در حالت متوازن O(log n) می‌کند.',
        points: [
            'جستجو: از ریشه شروع کنید؛ اگر مقدار برابر بود پیدا شد، اگر کمتر بود به چپ و اگر بیشتر بود به راست بروید؛ در بدترین حالت درخت کج O(n).',
            'درج: مانند جستجو مسیر را دنبال و مقدار جدید را به‌عنوان برگ اضافه می‌کنیم؛ ترتیب درج شکل درخت را تعیین می‌کند.',
            'حذف: برگ را مستقیم حذف کنید؛ گره یک فرزند با فرزندش جایگزین شود؛ گره دو فرزند با کوچک‌ترین گره زیردرخت راست (جانشین inorder) جایگزین شود.',
            'پیمایش inorder: مقادیر BST را به‌صورت صعودی می‌دهد؛ برای درخت متوازن ارتفاع O(log n) و برای درخت کج O(n) است.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['جستجو', 'O(log n) متوازن', 'بدترین O(n)'],
                ['درج', 'O(log n)', 'در انتهای مسیر'],
                ['حذف دو فرزند', 'جانشین inorder', 'کوچک‌ترین زیردرخت راست'],
                ['inorder', 'ترتیب صعودی', 'تأیید ویژگی BST']
            ]
        },
        code: {
            caption: 'درج، جستجو و inorder در BST',
            lang: 'python',
            source: `class BST:
    class Node:
        def __init__(self, value):
            self.value = value
            self.left = None
            self.right = None

    def __init__(self):
        self.root = None

    def insert(self, value):
        if self.root is None:
            self.root = self.Node(value)
            return
        current = self.root
        while True:
            if value < current.value:
                if current.left is None:
                    current.left = self.Node(value)
                    return
                current = current.left
            elif value > current.value:
                if current.right is None:
                    current.right = self.Node(value)
                    return
                current = current.right
            else:
                return

    def search(self, value):
        current = self.root
        while current:
            if value == current.value:
                return True
            current = current.left if value < current.value else current.right
        return False

    def inorder(self):
        result, stack, current = [], [], self.root
        while stack or current:
            while current:
                stack.append(current)
                current = current.left
            current = stack.pop()
            result.append(current.value)
            current = current.right
        return result


tree = BST()
for value in [8, 3, 10, 1, 6, 14, 4, 7]:
    tree.insert(value)
print("inorder:", tree.inorder())
print("search 6:", tree.search(6), "| search 5:", tree.search(5))
`
        },
        extra: {
            caption: 'حذف گره از BST',
            lang: 'python',
            source: `class Node:
    def __init__(self, value):
        self.value = value
        self.left = None
        self.right = None


def insert(root, value):
    if root is None:
        return Node(value)
    if value < root.value:
        root.left = insert(root.left, value)
    elif value > root.value:
        root.right = insert(root.right, value)
    return root


def delete(root, value):
    if root is None:
        return root
    if value < root.value:
        root.left = delete(root.left, value)
    elif value > root.value:
        root.right = delete(root.right, value)
    else:
        if root.left is None:
            return root.right
        if root.right is None:
            return root.left
        successor = root.right
        while successor.left:
            successor = successor.left
        root.value = successor.value
        root.right = delete(root.right, successor.value)
    return root


def inorder(node):
    return inorder(node.left) + [node.value] + inorder(node.right) if node else []


root = None
for value in [8, 3, 10, 1, 6, 14]:
    root = insert(root, value)
root = delete(root, 3)
print(inorder(root))
`
        },
        tip: 'درج داده‌های مرتب در BST آن را به یک لیست پیوندی کج تبدیل می‌کند و عملیات به O(n) می‌رسد؛ برای تضمین کارایی از درخت‌های خودمتوازن مانند AVL یا Red-Black استفاده کنید.'
    },
    {
        id: 'py-dsa-avl-trees',
        num: '130',
        title: 'AVL Trees',
        group: 'Python Data Structures and Algorithms (DSA)',
        summary: 'درخت AVL نوعی درخت جستجوی دودویی خودمتوازن است که در آن اختلاف ارتفاع زیردرخت‌های هر گره (ضریب تعادل) حداکثر ۱ است. چرخش‌ها پس از درج یا حذف تعادل را حفظ و ارتفاع را O(log n) نگه می‌دارند.',
        points: [
            'ضریب تعادل: balance = height(left) − height(right)؛ اگر مقدار ۲ یا بیشتر شود، گره نامتعادل است و باید چرخش انجام شود.',
            'چرخش‌ها: چرخش چپ/راست ساده برای حالت‌های LL و RR و چرخش‌های دوگانه LR و RL وقتی فرزند در سمت مخالف رشد کرده است.',
            'درج و حذف: ابتدا مانند BST درج/حذف می‌شود، سپس در مسیر بازگشت ارتفاع‌ها به‌روزرسانی و اولین گره نامتعادل با چرخش مناسب متعادل می‌شود.',
            'کاربرد و هزینه: جستجوی تضمینی O(log n) اما هر درج/حذف نیازمند محاسبهٔ ارتفاع و چرخش‌های اضافی است؛ در پایتون کتابخانه‌های آماده مثل sortedcontainers گزینهٔ عملی‌تری هستند.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['ویژگی', '|balance| ≤ 1', 'ارتفاع O(log n)'],
                ['چرخش LL/RR', 'چرخش راست/چپ', 'نامتعادلی یک‌طرفه'],
                ['چرخش LR/RL', 'دو چرخش', 'نامتعادلی زیگزاگی'],
                ['ارتفاع', 'max(left, right) + 1', 'پس از هر تغییر']
            ]
        },
        code: {
            caption: 'درج AVL با چرخش‌های ساده',
            lang: 'python',
            source: `class AVLNode:
    def __init__(self, value):
        self.value = value
        self.left = None
        self.right = None
        self.height = 1


def height(node):
    return node.height if node else 0


def update(node):
    node.height = 1 + max(height(node.left), height(node.right))


def balance_factor(node):
    return height(node.left) - height(node.right) if node else 0


def rotate_right(y):
    x = y.left
    y.left = x.right
    x.right = y
    update(y)
    update(x)
    return x


def rotate_left(x):
    y = x.right
    x.right = y.left
    y.left = x
    update(x)
    update(y)
    return y


def insert(node, value):
    if node is None:
        return AVLNode(value)
    if value < node.value:
        node.left = insert(node.left, value)
    elif value > node.value:
        node.right = insert(node.right, value)
    else:
        return node
    update(node)
    balance = balance_factor(node)
    if balance > 1 and value < node.left.value:
        return rotate_right(node)
    if balance < -1 and value > node.right.value:
        return rotate_left(node)
    if balance > 1 and value > node.left.value:
        node.left = rotate_left(node.left)
        return rotate_right(node)
    if balance < -1 and value < node.right.value:
        node.right = rotate_right(node.right)
        return rotate_left(node)
    return node


def inorder(node):
    return inorder(node.left) + [node.value] + inorder(node.right) if node else []


root = None
for value in [10, 20, 30, 40, 50, 25]:
    root = insert(root, value)
print("root:", root.value, "height:", root.height)
print("inorder:", inorder(root))
`
        },
        extra: {
            caption: 'بررسی تعادل درخت پس از درج',
            lang: 'python',
            source: `class Node:
    def __init__(self, value):
        self.value = value
        self.left = None
        self.right = None
        self.height = 1


def h(node):
    return node.height if node else 0


def check_balance(node):
    if node is None:
        return 0, True
    lh, ok_l = check_balance(node.left)
    rh, ok_r = check_balance(node.right)
    node.height = 1 + max(lh, rh)
    return node.height, ok_l and ok_r and abs(lh - rh) <= 1


root = Node(10)
root.left = Node(5)
root.right = Node(20)
root.left.left = Node(2)
height_val, balanced = check_balance(root)
print("height:", height_val, "balanced:", balanced)
`
        },
        tip: 'AVL را وقتی انتخاب کنید که جستجوهای مکرر و تضمین O(log n) اهمیت دارد؛ اگر تعداد درج/حذف خیلی زیاد است و درخت ممکن است کج شود، Red-Black یا درخت‌های آماده گزینهٔ کم‌هزینه‌تری هستند.'
    },
    {
        id: 'py-dsa-graphs',
        num: '131',
        title: 'Graphs',
        group: 'Python Data Structures and Algorithms (DSA)',
        summary: 'گراف مجموعه‌ای از رأس‌ها (Vertices) و یال‌ها (Edges) است و رابطهٔ بین موجودیت‌ها را مدل می‌کند. گراف می‌تواند جهت‌دار یا بی‌جهت، وزن‌دار یا بی‌وزن باشد و با لیست مجاورت نمایش داده می‌شود.',
        points: [
            'نمایش: لیست مجاورت دیکشنری {رأس: [همسایه‌ها]}، ماتریس مجاورت (حافظهٔ O(V²)) و لیست یال؛ برای گراف‌های تنک لیست مجاورت بهتر است.',
            'پیمایش: BFS با deque کوتاه‌ترین مسیر در گراف بی‌وزن را پیدا می‌کند؛ DFS با پشته یا بازگشت برای تشخیص چرخه، مؤلفه‌ها و مرتب‌سازی توپولوژیک به کار می‌رود.',
            'گراف وزن‌دار: دیکشنری {همسایه: وزن} یا تاپل (همسایه، وزن)؛ الگوریتم‌های Dijkstra و Prim روی گراف وزن‌دار اجرا می‌شوند.',
            'کاربردها: شبکه‌های اجتماعی، مسیریابی نقشه، توصیه‌گرها، وابستگی‌های بسته‌ها و تشخیص چرخه در گراف جهت‌دار.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['نمایش', 'adj = {u: [v, ...]}', 'لیست مجاورت'],
                ['افزودن یال', 'adj[u].append(v)', 'بی‌جهت: هر دو سو'],
                ['BFS', 'deque', 'کوتاه‌ترین مسیر بی‌وزن'],
                ['DFS', 'پشته/بازگشت', 'چرخه و مؤلفه‌ها']
            ]
        },
        code: {
            caption: 'ساخت گراف و پیمایش BFS/DFS',
            lang: 'python',
            source: `from collections import deque

graph = {
    "A": ["B", "C"],
    "B": ["D", "E"],
    "C": ["F"],
    "D": [],
    "E": ["F"],
    "F": [],
}

def bfs(start):
    visited, order, queue = {start}, [], deque([start])
    while queue:
        node = queue.popleft()
        order.append(node)
        for neighbor in graph[node]:
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append(neighbor)
    return order


def dfs(start, visited=None, order=None):
    visited = visited or set()
    order = order if order is not None else []
    visited.add(start)
    order.append(start)
    for neighbor in graph[start]:
        if neighbor not in visited:
            dfs(neighbor, visited, order)
    return order


print("BFS:", bfs("A"))
print("DFS:", dfs("A"))
`
        },
        extra: {
            caption: 'گراف ارتباطی و کوتاه‌ترین مسیر با BFS',
            lang: 'python',
            source: `from collections import deque

network = {
    "خانه": ["مدرسه", "فروشگاه"],
    "مدرسه": ["خانه", "پارک"],
    "فروشگاه": ["خانه", "پارک"],
    "پارک": ["مدرسه", "فروشگاه", "بیمارستان"],
    "بیمارستان": ["پارک"],
}

def shortest_path(graph, start, goal):
    queue = deque([(start, [start])])
    visited = {start}
    while queue:
        node, path = queue.popleft()
        if node == goal:
            return path
        for neighbor in graph[node]:
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append((neighbor, path + [neighbor]))
    return None

print(shortest_path(network, "خانه", "بیمارستان"))
`
        },
        tip: 'گراف‌های بدون وزن را با BFS و دیکشنری مسافت‌ها پیمایش کنید؛ برای گراف وزن‌دار از Dijkstra استفاده کنید و در گراف‌های بزرگ از ذخیرهٔ دوبار یال‌های بی‌جهت پرهیز کنید.'
    },
    {
        id: 'py-dsa-linear-search',
        num: '132',
        title: 'Linear Search',
        group: 'Python Data Structures and Algorithms (DSA)',
        summary: 'جستجوی خطی عناصر را از ابتدا تا انتها یکی‌یکی بررسی می‌کند تا مقدار هدف پیدا شود. این ساده‌ترین الگوریتم جستجو با پیچیدگی زمانی O(n) است و روی داده‌های نامرتب هم کار می‌کند.',
        points: [
            'الگوریتم: از شاخص ۰ تا n-1 حرکت کنید و اگر مقدار برابر هدف بود، شاخص آن را برگردانید؛ اگر به انتها رسیدید -۱ برگردانید.',
            'پیچیدگی: بهترین حالت O(1) اگر هدف اول باشد، بدترین و میانگین O(n)؛ حافظهٔ اضافی O(1).',
            'مزایا و معایب: بدون نیاز به مرتب‌بودن داده و پشتیبانی از انواع ساختارها؛ اما برای داده‌های بزرگ کند است.',
            'بهینه‌سازی‌ها: جستجوی هر دو سر هم‌زمان یا استفاده از set برای جستجوی O(1) در پایتون؛ در پایتون `in` روی لیست همان جستجوی خطی است.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['بهترین حالت', 'O(1)', 'هدف اول'],
                ['بدترین حالت', 'O(n)', 'هدف آخر/ناموجود'],
                ['دادهٔ مرتب', 'لازم نیست', 'روی هر نوع لیست'],
                ['جایگزین سریع', 'set / dict', 'عضویت O(1)']
            ]
        },
        code: {
            caption: 'جستجوی خطی و شمارش مقایسه‌ها',
            lang: 'python',
            source: `def linear_search(items, target):
    comparisons = 0
    for index, value in enumerate(items):
        comparisons += 1
        if value == target:
            return index, comparisons
    return -1, comparisons


data = [34, 7, 23, 32, 5, 62, 19]
print(linear_search(data, 32))
print(linear_search(data, 100))
print("in list:", 32 in data)
`
        },
        extra: {
            caption: 'جستجوی خطی روی لیست دیکشنری‌ها',
            lang: 'python',
            source: `users = [
    {"name": "سارا", "age": 28},
    {"name": "علی", "age": 34},
    {"name": "مریم", "age": 25},
]

def find_by_name(users, name):
    for user in users:
        if user["name"] == name:
            return user
    return None

print(find_by_name(users, "علی"))
print(find_by_name(users, "رضا"))
`
        },
        tip: 'روی لیست‌های بزرگ که جستجوی مکرر دارید، هر بار جستجوی خطی نکنید؛ اگر داده تغییر نمی‌کند آن را به set/dict تبدیل کنید و اگر جستجوی محدوده‌ای مهم است، داده را مرتب و از جستجوی دودویی استفاده کنید.'
    },
    {
        id: 'py-dsa-binary-search',
        num: '133',
        title: 'Binary Search',
        group: 'Python Data Structures and Algorithms (DSA)',
        summary: 'جستجوی دودویی روی دادهٔ مرتب کار می‌کند و در هر گام بازهٔ جستجو را نصف می‌کند. پیچیدگی زمانی O(log n) است و برای مجموعه‌های بزرگ بسیار سریع‌تر از جستجوی خطی است.',
        points: [
            'الگوریتم: دو اشاره‌گر left و right را نگه دارید؛ میانهٔ بازه را بررسی کنید و بر اساس مقایسه، نیمهٔ چپ یا راست را نگه دارید تا پیدا شود یا بازه خالی شود.',
            'پیاده‌سازی: حلقهٔ while left <= right یا بازگشتی؛ در پایتون از bisect_left و bisect_right برای درج/جستجوی دودویی آماده استفاده کنید.',
            'شرط اصلی: داده باید مرتب باشد؛ مرتب‌سازی یک بار O(n log n) هزینه دارد اما برای جستجوهای زیاد جبران می‌شود.',
            'پیچیدگی: O(log n) زمان، O(1) حافظه در نسخهٔ تکراری و O(log n) پشته در نسخهٔ بازگشتی.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['پیش‌شرط', 'دادهٔ مرتب', 'صعودی یا نزولی'],
                ['زمان', 'O(log n)', 'نصف‌کردن بازه'],
                ['حلقه', 'left <= right', 'شرط ادامه'],
                ['آماده', 'bisect_left / bisect_right', 'کتابخانهٔ استاندارد']
            ]
        },
        code: {
            caption: 'جستجوی دودویی تکراری و بازگشتی',
            lang: 'python',
            source: `def binary_search(items, target):
    left, right = 0, len(items) - 1
    while left <= right:
        mid = (left + right) // 2
        if items[mid] == target:
            return mid
        if items[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1


def binary_search_rec(items, target, left, right):
    if left > right:
        return -1
    mid = (left + right) // 2
    if items[mid] == target:
        return mid
    if items[mid] < target:
        return binary_search_rec(items, target, mid + 1, right)
    return binary_search_rec(items, target, left, mid - 1)


data = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]
print(binary_search(data, 23), binary_search(data, 50))
print(binary_search_rec(data, 72, 0, len(data) - 1))
`
        },
        extra: {
            caption: 'جستجو و درج با bisect',
            lang: 'python',
            source: `from bisect import bisect_left, insort

scores = [10, 20, 20, 30, 40, 50]
print("first >= 20:", bisect_left(scores, 20))
print("exists 30:", bisect_left(scores, 30) < len(scores) and scores[bisect_left(scores, 30)] == 30)
insort(scores, 25)
print("after insert:", scores)
`
        },
        tip: 'جستجوی دودویی را روی لیست نامرتب اجرا نکنید؛ اگر داده مرتب نیست و تنها یک بار جستجو می‌کنید، جستجوی خطی یا ساخت مجموعه ارزان‌تر است. برای محدوده یا تکرارها bisect دقیق‌تر است.'
    },
    {
        id: 'py-dsa-bubble-sort',
        num: '134',
        title: 'Bubble Sort',
        group: 'Python Data Structures and Algorithms (DSA)',
        summary: 'مرتب‌سازی حبابی عناصر مجاور را مقایسه و در صورت نیاز جابه‌جا می‌کند تا بزرگ‌ترین عنصر در هر دور به انتهای لیست برود. این الگوریتم سادهٔ آموزشی با پیچیدگی O(n²) است.',
        points: [
            'الگوریتم: در هر دور از ابتدا تا انتهای بخش مرتب‌نشده، جفت‌های مجاور را مقایسه و اگر ترتیبشان اشتباه است جابه‌جا کنید؛ پس از هر دور عنصر بزرگ‌تر در جای نهایی قرار می‌گیرد.',
            'بهینه‌سازی: با پرچم swapped مشخص کنید در یک دور هیچ جابه‌جایی رخ داده یا نه؛ اگر نه، لیست مرتب است و می‌توان زودتر خارج شد (بهترین حالت O(n)).',
            'پیچیدگی: O(n²) در بدترین و میانگین، O(1) حافظه؛ پایدار است (ترتیب عناصر مساوی حفظ می‌شود).',
            'کاربرد: آموزش مفاهیم مرتب‌سازی و تشخیص مرتب‌بودن؛ برای داده‌های واقعی از sorted پایتون (Timsort با O(n log n)) استفاده کنید.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['بدترین زمان', 'O(n²)', 'لیست نزولی'],
                ['بهترین زمان', 'O(n)', 'لیست مرتب با پرچم'],
                ['حافظه', 'O(1)', 'درجا'],
                ['پایداری', 'پایدار', 'ترتیب مساوی‌ها حفظ می‌شود']
            ]
        },
        code: {
            caption: 'مرتب‌سازی حبابی با بهینه‌سازی swapped',
            lang: 'python',
            source: `def bubble_sort(items):
    arr = items[:]
    n = len(arr)
    for i in range(n - 1):
        swapped = False
        for j in range(n - 1 - i):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                swapped = True
        if not swapped:
            break
    return arr


data = [64, 34, 25, 12, 22, 11, 90]
print(bubble_sort(data))
print("already sorted:", bubble_sort([1, 2, 3, 4]))
print("empty:", bubble_sort([]))
`
        },
        extra: {
            caption: 'شمارش جابه‌جایی‌ها در هر دور',
            lang: 'python',
            source: `def bubble_steps(values):
    arr = values[:]
    n = len(arr)
    for i in range(n - 1):
        swaps = 0
        for j in range(n - 1 - i):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                swaps += 1
        print(f"pass {i + 1}: {arr} swaps={swaps}")
        if swaps == 0:
            break
    return arr

bubble_steps([5, 1, 4, 2, 8])
`
        },
        tip: 'Bubble Sort را برای داده‌های بزرگ به کار نبرید؛ الگوریتم‌های O(n log n) مثل Merge Sort و Timsort پایتون سریع‌ترند. اگر هدف مرتب‌سازی است از sorted(list) استفاده کنید.'
    },
    {
        id: 'py-dsa-selection-sort',
        num: '135',
        title: 'Selection Sort',
        group: 'Python Data Structures and Algorithms (DSA)',
        summary: 'مرتب‌سازی انتخابی در هر دور کوچک‌ترین عنصر بخش مرتب‌نشده را پیدا و با عنصر اول آن بخش جابه‌جا می‌کند. تعداد جابه‌جایی‌ها کم است اما تعداد مقایسه‌ها همیشه O(n²) است.',
        points: [
            'الگوریتم: برای i از ۰ تا n-2، شاخص کمینه را از i تا n-1 پیدا کنید و اگر کمینه در جای دیگری بود آن را با arr[i] جابه‌جا کنید.',
            'پیچیدگی: همیشه O(n²) مقایسه حتی اگر لیست از قبل مرتب باشد؛ حافظهٔ O(1) و تعداد جابه‌جایی حداکثر n-1.',
            'پایداری: نسخهٔ ساده با جابه‌جایی ناپایدار است؛ اگر به پایداری نیاز دارید از Insertion Sort یا Bubble Sort استفاده کنید.',
            'کاربرد: مناسب برای داده‌های کوچک یا زمانی که هزینهٔ نوشتن/جابه‌جایی داده زیاد است و تعداد جابه‌جایی مهم‌تر از تعداد مقایسه است.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['زمان', 'O(n²)', 'همهٔ حالت‌ها'],
                ['جابه‌جایی', 'حداکثر n-1', 'کم'],
                ['حافظه', 'O(1)', 'درجا'],
                ['پایداری', 'ناپایدار', 'در نسخهٔ ساده']
            ]
        },
        code: {
            caption: 'مرتب‌سازی انتخابی',
            lang: 'python',
            source: `def selection_sort(items):
    arr = items[:]
    n = len(arr)
    for i in range(n - 1):
        min_index = i
        for j in range(i + 1, n):
            if arr[j] < arr[min_index]:
                min_index = j
        if min_index != i:
            arr[i], arr[min_index] = arr[min_index], arr[i]
    return arr


data = [29, 10, 14, 37, 13]
print(selection_sort(data))
print("sorted input:", selection_sort([1, 2, 3, 4]))
print("duplicates:", selection_sort([3, 1, 3, 2, 1]))
`
        },
        extra: {
            caption: 'پیگیری کمینهٔ هر دور',
            lang: 'python',
            source: `def selection_trace(values):
    arr = values[:]
    for i in range(len(arr) - 1):
        min_idx = min(range(i, len(arr)), key=lambda k: arr[k])
        arr[i], arr[min_idx] = arr[min_idx], arr[i]
        print(f"i={i} min={arr[i]} -> {arr}")
    return arr

selection_trace([8, 3, 5, 1, 9, 2])
`
        },
        tip: 'Selection Sort برای لیست‌های بزرگ کند است چون تعداد مقایسه‌ها را بدون توجه به مرتب‌بودن داده انجام می‌دهد؛ اگر داده تقریباً مرتب است Insertion Sort یا Timsort پایتون بسیار سریع‌تر خواهد بود.'
    },
    {
        id: 'py-dsa-insertion-sort',
        num: '136',
        title: 'Insertion Sort',
        group: 'Python Data Structures and Algorithms (DSA)',
        summary: 'مرتب‌سازی درجی عناصر را یکی‌یکی از بخش مرتب‌نشده برمی‌دارد و در جای درست در بخش مرتب‌شده قرار می‌دهد؛ رفتاری شبیه مرتب‌کردن ورق‌های بازی در دست دارد.',
        points: [
            'الگوریتم: برای i از ۱ تا n-1، کلید arr[i] را ذخیره کنید و عناصر بزرگ‌تر از آن را به راست جابه‌جا کنید تا جای درست خالی شود.',
            'پیچیدگی: بهترین حالت O(n) وقتی داده مرتب است، بدترین O(n²) برای دادهٔ نزولی؛ میانگین O(n²) اما با ثابت کوچک و برای داده‌های کوچک/تقریباً مرتب بسیار سریع.',
            'ویژگی‌ها: پایدار، درجا با O(1) حافظه و آنلاین (می‌تواند بدون داشتن کل داده مرتب کند).',
            'کاربرد: مراحل پایانی Timsort پایتون و الگوریتم‌های ترکیبی روی زیرآرایه‌های کوچک از Insertion Sort استفاده می‌کنند.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['بهترین حالت', 'O(n)', 'دادهٔ مرتب'],
                ['بدترین حالت', 'O(n²)', 'دادهٔ نزولی'],
                ['حافظه', 'O(1)', 'درجا'],
                ['پایداری', 'پایدار', 'ترتیب مساوی‌ها حفظ می‌شود']
            ]
        },
        code: {
            caption: 'مرتب‌سازی درجی با جابه‌جایی به راست',
            lang: 'python',
            source: `def insertion_sort(items):
    arr = items[:]
    for i in range(1, len(arr)):
        key = arr[i]
        j = i - 1
        while j >= 0 and arr[j] > key:
            arr[j + 1] = arr[j]
            j -= 1
        arr[j + 1] = key
    return arr


data = [12, 11, 13, 5, 6]
print(insertion_sort(data))
print("sorted:", insertion_sort([1, 2, 3, 4, 5]))
print("reverse:", insertion_sort([5, 4, 3, 2, 1]))
`
        },
        extra: {
            caption: 'درج در بخش مرتب و شمارش عملیات',
            lang: 'python',
            source: `def insertion_trace(values):
    arr = values[:]
    shifts = 0
    for i in range(1, len(arr)):
        key = arr[i]
        j = i - 1
        while j >= 0 and arr[j] > key:
            arr[j + 1] = arr[j]
            shifts += 1
            j -= 1
        arr[j + 1] = key
        print(f"i={i} key={key} -> {arr}")
    print("shifts:", shifts)
    return arr

insertion_trace([7, 2, 9, 1, 5])
`
        },
        tip: 'Insertion Sort روی داده‌های تقریباً مرتب یا تعداد کم عناصر عالی است؛ برای داده‌های بزرگ نامرتب از مرتب‌سازی ادغامی یا sorted استفاده کنید. در پیاده‌سازی شرط while را با > بنویسید تا پایداری حفظ شود.'
    },
    {
        id: 'py-dsa-quick-sort',
        num: '137',
        title: 'Quick Sort',
        group: 'Python Data Structures and Algorithms (DSA)',
        summary: 'مرتب‌سازی سریع (Quick Sort) با انتخاب یک عنصر محور (pivot) آرایه را به دو بخش کوچک‌تر و بزرگ‌تر تقسیم می‌کند و هر بخش را بازگشتی مرتب می‌کند. میانگین پیچیدگی O(n log n) و بسیار سریع است.',
        points: [
            'تقسیم (Partition): عنصر آخر یا میانی را محور بگیرید و عناصر کوچک‌تر را به چپ و بزرگ‌تر را به راست منتقل کنید؛ شاخص نهایی محور جای درست آن است. الگوریتم Lomuto یا Hoare رایج‌اند.',
            'بازگشت: تابع را روی بخش چپ و راست محور صدا بزنید تا زیرآرایه‌های تک‌عضوی برسند؛ در نسخهٔ درجا حافظهٔ اضافی O(log n) برای پشتهٔ بازگشت است.',
            'بدترین حالت: انتخاب محور بد (مثلاً آخرین عنصر روی دادهٔ مرتب) O(n²) می‌دهد؛ انتخاب تصادفی یا میانی محور این ریسک را کم می‌کند.',
            'پایداری: Quick Sort درجا معمولاً ناپایدار است؛ در پایتون sorted (Timsort) پایدار و تضمینی O(n log n) است.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['میانگین زمان', 'O(n log n)', 'محور متعادل'],
                ['بدترین زمان', 'O(n²)', 'محور نامتعادل'],
                ['حافظه', 'O(log n) پشته', 'درجا'],
                ['پایداری', 'معمولاً ناپایدار', 'بستگی به partition']
            ]
        },
        code: {
            caption: 'Quick Sort با محور آخر (Lomuto)',
            lang: 'python',
            source: `def quick_sort(items):
    arr = items[:]
    def _sort(low, high):
        if low >= high:
            return
        pivot = arr[high]
        i = low - 1
        for j in range(low, high):
            if arr[j] <= pivot:
                i += 1
                arr[i], arr[j] = arr[j], arr[i]
        arr[i + 1], arr[high] = arr[high], arr[i + 1]
        boundary = i + 1
        _sort(low, boundary - 1)
        _sort(boundary + 1, high)
    _sort(0, len(arr) - 1)
    return arr


data = [10, 7, 8, 9, 1, 5]
print(quick_sort(data))
print(quick_sort([3, 3, 1, 2]))
`
        },
        extra: {
            caption: 'Quick Sort با محور تصادفی',
            lang: 'python',
            source: `import random

def quick_sort_random(items):
    arr = items[:]
    def partition(low, high):
        idx = random.randint(low, high)
        arr[idx], arr[high] = arr[high], arr[idx]
        pivot = arr[high]
        i = low - 1
        for j in range(low, high):
            if arr[j] < pivot:
                i += 1
                arr[i], arr[j] = arr[j], arr[i]
        arr[i + 1], arr[high] = arr[high], arr[i + 1]
        return i + 1
    def sort(low, high):
        if low < high:
            p = partition(low, high)
            sort(low, p - 1)
            sort(p + 1, high)
    sort(0, len(arr) - 1)
    return arr

random.seed(1)
print(quick_sort_random([9, 4, 7, 1, 8, 2, 6]))
`
        },
        tip: 'برای جلوگیری از O(n²) روی داده‌های مرتب یا تکراری، محور تصادفی یا میانهٔ سه عنصر را انتخاب کنید و در صورت تکرار زیاد از سه‌بخشی (Dutch National Flag) استفاده کنید؛ در کد کاربردی به sorted پایتون اعتماد کنید.'
    },
    {
        id: 'py-dsa-counting-sort',
        num: '138',
        title: 'Counting Sort',
        group: 'Python Data Structures and Algorithms (DSA)',
        summary: 'مرتب‌سازی شمارشی (Counting Sort) به جای مقایسهٔ عناصر، تعداد تکرار هر مقدار را می‌شمارد و سپس آرایهٔ مرتب را می‌سازد. این الگوریتم برای اعداد صحیح در بازهٔ محدود با پیچیدگی O(n + k) بسیار سریع است.',
        points: [
            'شرط و مراحل: همهٔ کلیدها اعداد صحیح غیرمنفی در بازهٔ ۰ تا k هستند؛ ابتدا آرایهٔ شمارش به طول k+1 ساخته و تکرارها شمرده می‌شود، سپس جمع تجمعی و در نهایت آرایهٔ خروجی ساخته می‌شود.',
            'پیچیدگی: زمان O(n + k) و حافظهٔ O(n + k)؛ اگر k خیلی بزرگ‌تر از n باشد حافظه و زمان هدر می‌رود.',
            'پایداری: نسخهٔ درست با جمع تجمعی و پیمایش از انتها پایدار است و پایهٔ Radix Sort قرار می‌گیرد.',
            'کاربرد: مرتب‌سازی نمرات بین ۰ تا ۱۰۰، سن، شمارش فراوانی و به‌عنوان زیرروال در الگوریتم‌های دیگر.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['زمان', 'O(n + k)', 'k = بزرگ‌ترین کلید'],
                ['حافظه', 'O(n + k)', 'آرایهٔ شمارش'],
                ['شرط', 'اعداد صحیح محدود', 'غیرمنفی'],
                ['پایداری', 'پایدار', 'با نسخهٔ تجمعی']
            ]
        },
        code: {
            caption: 'مرتب‌سازی شمارشی پایه',
            lang: 'python',
            source: `def counting_sort(values):
    if not values:
        return []
    k = max(values)
    counts = [0] * (k + 1)
    for value in values:
        counts[value] += 1
    result = []
    for value, count in enumerate(counts):
        result.extend([value] * count)
    return result


print(counting_sort([4, 2, 2, 8, 3, 3, 1]))
print(counting_sort([0, 0, 1]))
print(counting_sort([]))
`
        },
        extra: {
            caption: 'نسخهٔ پایدار با جمع تجمعی و شمارش فراوانی',
            lang: 'python',
            source: `from collections import Counter

def counting_sort_stable(values):
    if not values:
        return []
    low = min(values)
    shifted = [v - low for v in values]
    k = max(shifted)
    counts = [0] * (k + 1)
    for value in shifted:
        counts[value] += 1
    total = 0
    for i in range(k + 1):
        total += counts[i]
        counts[i] = total
    output = [0] * len(values)
    for value in reversed(shifted):
        counts[value] -= 1
        output[counts[value]] = value + low
    return output


data = [5, 1, 4, 1, 2, 3]
print(counting_sort_stable(data))
print("frequencies:", Counter(data))
`
        },
        tip: 'Counting Sort را برای کلیدهای منفی مستقیم به کار نبرید؛ ابتدا کمینه را کم کنید یا از نسخهٔ عمومی استفاده کنید. اگر بازهٔ کلیدها بسیار بزرگ است، از مرتب‌سازی مقایسه‌ای O(n log n) استفاده کنید.'
    },
    {
        id: 'py-dsa-radix-sort',
        num: '139',
        title: 'Radix Sort',
        group: 'Python Data Structures and Algorithms (DSA)',
        summary: 'مرتب‌سازی مبنایی (Radix Sort) اعداد را رقم‌به‌رقم از کم‌ارزش‌ترین رقم مرتب می‌کند و در هر مرحله از یک مرتب‌سازی پایدار مثل Counting Sort استفاده می‌کند. پیچیدگی آن O(d·(n+b)) است که d تعداد ارقام و b مبنا است.',
        points: [
            'ایده: برای اعداد اعشاری، ابتدا بر اساس رقم یکان، سپس دهگان و ... مرتب کنید؛ چون هر مرحله پایدار است، ترتیب مراحل قبلی حفظ می‌شود.',
            'پایه (b): مبنای ۱۰ برای اعداد اعشاری رایج است اما مبناهای ۲۵۶ یا ۶۵۵۳۶ می‌توانند تعداد مراحل را کم کنند.',
            'پیچیدگی: با d رقم و مبنای b، زمان O(d(n + b)) و حافظهٔ O(n + b)؛ برای اعداد خیلی بزرگ یا رشته‌ها (LSD) هم قابل استفاده است.',
            'شرط: معمولاً روی اعداد صحیح غیرمنفی؛ برای اعداد منفی می‌توان مقادیر را جدا یا با offset جابه‌جا کرد.'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['ایده', 'رقم‌به‌رقم + پایداری', 'LSD'],
                ['زمان', 'O(d(n + b))', 'd ارقام، b مبنا'],
                ['پایداری', 'لازم است', 'Counting Sort در هر مرحله'],
                ['محدودیت', 'اعداد صحیح', 'معمولاً غیرمنفی']
            ]
        },
        code: {
            caption: 'مرتب‌سازی مبنایی پایه ۱۰',
            lang: 'python',
            source: `def counting_sort_by_digit(values, exp):
    n = len(values)
    output = [0] * n
    counts = [0] * 10
    for value in values:
        counts[(value // exp) % 10] += 1
    for i in range(1, 10):
        counts[i] += counts[i - 1]
    for i in range(n - 1, -1, -1):
        digit = (values[i] // exp) % 10
        counts[digit] -= 1
        output[counts[digit]] = values[i]
    return output


def radix_sort(values):
    arr = values[:]
    if not arr:
        return arr
    exp = 1
    while max(arr) // exp > 0:
        arr = counting_sort_by_digit(arr, exp)
        exp *= 10
    return arr


print(radix_sort([170, 45, 75, 90, 802, 24, 2, 66]))
print(radix_sort([5, 5, 1, 0]))
`
        },
        extra: {
            caption: 'پشتیبانی از اعداد منفی با جابه‌جایی offset',
            lang: 'python',
            source: `def radix_sort_signed(values):
    if not values:
        return []
    low = min(values)
    shifted = [v - low for v in values]
    result = radix_sort_unsigned(shifted)
    return [v + low for v in result]


def radix_sort_unsigned(values):
    arr = values[:]
    exp = 1
    while arr and max(arr) // exp > 0:
        buckets = [[] for _ in range(10)]
        for value in arr:
            buckets[(value // exp) % 10].append(value)
        arr = [v for bucket in buckets for v in bucket]
        exp *= 10
    return arr


print(radix_sort_signed([-5, 3, -1, 10, 0, -8, 7]))
`
        },
        tip: 'Radix Sort برای داده‌های کوچک یا تعداد ارقام کم سودمند است؛ اگر تعداد ارقام زیاد باشد ممکن است از Timsort کندتر شود. حتماً پایداری هر مرحله را حفظ کنید وگرنه ترتیب مراحل قبلی خراب می‌شود.'
    },
    {
        id: 'py-dsa-merge-sort',
        num: '140',
        title: 'Merge Sort',
        group: 'Python Data Structures and Algorithms (DSA)',
        summary: 'مرتب‌سازی ادغامی (Merge Sort) آرایه را تا رسیدن به زیرآرایه‌های تک‌عضوی تقسیم می‌کند و سپس زیرآرایه‌های مرتب را با ادغام دو لیست مرتب به هم می‌پیوندد. پیچیدگی آن در همهٔ حالت‌ها O(n log n) است.',
        points: [
            'تقسیم و غلبه: آرایه را از میانه به دو نیم تقسیم، هر نیم را بازگشتی مرتب و سپس دو نیمهٔ مرتب را ادغام می‌کنیم.',
            'ادغام: با دو اشاره‌گر روی دو نیمه، کوچک‌تر را در خروجی می‌گذاریم؛ عناصر باقی‌ماندهٔ هر نیمه در انتها کپی می‌شوند. زمان O(n).',
            'ویژگی‌ها: پیچیدگی تضمینی O(n log n) در بهترین، میانگین و بدترین حالت، پایدار و مناسب برای داده‌های بزرگ و لیست‌های پیوندی؛ حافظهٔ اضافی O(n) برای نسخهٔ آرایه‌ای دارد.',
            'کاربرد: مرتب‌سازی داده‌های بزرگ، مرتب‌سازی خارجی (External Sort) و الگوریتم‌های شمارش وارونگی (Inversion Count).'
        ],
        table: {
            headers: ['موضوع', 'توضیح', 'نکته'],
            rows: [
                ['زمان', 'O(n log n)', 'همهٔ حالت‌ها'],
                ['حافظه', 'O(n)', 'آرایهٔ کمکی'],
                ['پایداری', 'پایدار', 'با شرط <='],
                ['روش', 'تقسیم و غلبه', 'بازگشتی/تکراری']
            ]
        },
        code: {
            caption: 'مرتب‌سازی ادغامی بازگشتی',
            lang: 'python',
            source: `def merge_sort(items):
    if len(items) <= 1:
        return items[:]
    mid = len(items) // 2
    left = merge_sort(items[:mid])
    right = merge_sort(items[mid:])
    return merge(left, right)


def merge(left, right):
    result = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            result.append(left[i])
            i += 1
        else:
            result.append(right[j])
            j += 1
    result.extend(left[i:])
    result.extend(right[j:])
    return result


data = [38, 27, 43, 3, 9, 82, 10]
print(merge_sort(data))
print(merge_sort([2, 2, 1, 0]))
`
        },
        extra: {
            caption: 'شمارش وارونگی‌ها با Merge Sort',
            lang: 'python',
            source: `def count_inversions(values):
    if len(values) <= 1:
        return values, 0
    mid = len(values) // 2
    left, inv_l = count_inversions(values[:mid])
    right, inv_r = count_inversions(values[mid:])
    merged = []
    i = j = 0
    inversions = inv_l + inv_r
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            merged.append(left[i])
            i += 1
        else:
            merged.append(right[j])
            j += 1
            inversions += len(left) - i
    merged.extend(left[i:])
    merged.extend(right[j:])
    return merged, inversions

arr, inv = count_inversions([5, 3, 2, 4, 1])
print("sorted:", arr, "inversions:", inv)
`
        },
        tip: 'Merge Sort برای داده‌هایی که در حافظه جا نمی‌شوند (مرتب‌سازی خارجی) و لیست‌های پیوندی عالی است؛ اگر مصرف حافظه مهم‌تر از پایداری است می‌توانید Heap Sort را در نظر بگیرید.'
    }
);
