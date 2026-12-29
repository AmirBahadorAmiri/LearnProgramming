COURSE_LESSONS.push(
    {
        id: 'csharp-data-structures',
        num: '45',
        title: 'C# Data Structures',
        group: 'C# Data Structures',
        summary: 'ساختار داده (Data Structure) روش ذخیره و سازمان‌دهی داده‌ها برای دسترسی و تغییر کاراست. C# مجموعه‌ای غنی از ساختارهای دادهٔ عمومی (Generic) در فضای نام System.Collections.Generic دارد که هر کدام برای الگوی دسترسی خاصی بهینه شده‌اند.',
        points: [
            'آرایه (Array): اندازهٔ ثابت و دسترسی O(1) با اندیس؛ برای داده‌هایی با تعداد مشخص مناسب است.',
            'List<T>: آرایهٔ پویا با اندازهٔ قابل رشد؛ برای فهرست‌های ترتیبی که انتهای آن‌ها زیاد تغییر می‌کند.',
            'Dictionary<TKey, TValue>: نگاشت کلید به مقدار با جستجوی سریع میانگین O(1)؛ کلیدها باید یکتا باشند.',
            'HashSet<T>: مجموعهٔ مقادیر یکتا بدون ترتیب خاص با جستجوی سریع؛ برای حذف تکراری‌ها و عملیات مجموعه‌ای.',
            'Stack<T>: ساختار LIFO (آخرین ورودی، اولین خروجی)؛ برای Undo، ارزیابی عبارت و پیمایش عمق‌اول.',
            'Queue<T>: ساختار FIFO (اولین ورودی، اولین خروجی)؛ برای صف کار، پشتیبانی مشتری و پیمایش سطح‌اول.',
            'انواع پیوندی: LinkedList<T> برای درج و حذف سریع در گره‌های مشخص و PriorityQueue در .NET 6 به بعد برای صف اولویت‌دار.',
            'انتخاب ساختار: بر اساس نوع عملیات غالب (جستجو، درج، حذف، ترتیب و یکتایی) تصمیم بگیرید نه بر اساس عادت.'
        ],
        table: {
            headers: ['ساختار', 'دسترسی/جستجو', 'درج/حذف', 'کاربرد اصلی'],
            rows: [
                ['Array', 'O(1) با اندیس / O(n) جستجو', 'اندازه ثابت', 'دادهٔ ثابت و سریع'],
                ['List<T>', 'O(1) اندیس / O(n) جستجو', 'O(1) در انتها، O(n) وسط', 'فهرست ترتیبی'],
                ['Dictionary', 'O(1) میانگین', 'O(1) میانگین', 'نگاشت کلید-مقدار'],
                ['HashSet<T>', 'O(1) میانگین', 'O(1) میانگین', 'یکتایی و مجموعه'],
                ['Stack<T>', 'O(1) بالا', 'O(1) Push/Pop', 'LIFO و Undo'],
                ['Queue<T>', 'O(1) جلو', 'O(1) Enqueue/Dequeue', 'FIFO و صف'],
                ['LinkedList<T>', 'O(n) جستجو', 'O(1) در گره مشخص', 'درج و حذف زیاد']
            ]
        },
        code: {
            caption: 'مرور سریع مجموعه‌های پرکاربرد C#',
            lang: 'csharp',
            source: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        int[] array = { 1, 2, 3 };

        List<string> list = new List<string> { "A", "B" };
        list.Add("C");

        Dictionary<string, int> ages = new Dictionary<string, int>
        {
            ["Ali"] = 30,
            ["Sara"] = 28
        };

        HashSet<int> set = new HashSet<int> { 1, 2, 2, 3 };

        Stack<int> stack = new Stack<int>();
        stack.Push(1);
        stack.Push(2);

        Queue<string> queue = new Queue<string>();
        queue.Enqueue("first");
        queue.Enqueue("second");

        Console.WriteLine($"Array: {string.Join(",", array)}");
        Console.WriteLine($"List: {string.Join(",", list)}");
        Console.WriteLine($"Dict: {ages["Ali"]}, {ages["Sara"]}");
        Console.WriteLine($"Set count: {set.Count}, Contains 2: {set.Contains(2)}");
        Console.WriteLine($"Stack pop: {stack.Pop()}");
        Console.WriteLine($"Queue dequeue: {queue.Dequeue()}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Array: 1,2,3
List: A,B,C
Dict: 30, 28
Set count: 3, Contains 2: True
Stack pop: 2
Queue dequeue: first`
        },
        tip: 'برای اکثر کارها List<T>، Dictionary<TKey,TValue> و HashSet<T> کافی‌اند. مجموعهٔ مناسب را بر اساس پرتکرارترین عملیات انتخاب کنید و پیچیدگی زمانی میانگین را در نظر بگیرید؛ همهٔ عملیات O(1) در بدترین حالت هم O(1) نیستند.'
    },
    {
        id: 'csharp-list',
        num: '46',
        title: 'C# List',
        group: 'C# Data Structures',
        summary: 'کلاس List<T> در فضای نام System.Collections.Generic یک آرایهٔ پویا و نوع‌دار است که اندازهٔ آن به‌طور خودکار رشد می‌کند. List<T> برای فهرست‌های ترتیبی با درج و حذف مکرر در انتها و دسترسی سریع با اندیس بهترین انتخاب است.',
        points: [
            'ساخت: new List<int>() یا new List<string> { "A", "B" }؛ نوع T مشخص است و نوع‌های ناسازگار در زمان کامپایل خطا می‌دهند.',
            'افزودن: Add یک عنصر به انتها، AddRange چند عنصر، Insert در اندیس مشخص و InsertRange برای چند عنصر اضافه می‌کند.',
            'دسترسی: list[i] با اندیس و Count تعداد عناصر را می‌دهد؛ Capacity ظرفیت فعلی آرایهٔ داخلی است و همیشه بزرگ‌تر یا مساوی Count.',
            'جستجو: Contains، IndexOf، LastIndexOf، Find و FindAll با Predicate کار می‌کنند؛ LINQ هم متدهای بیشتری مثل Any و Where دارد.',
            'حذف: Remove اولین مقدار منطبق، RemoveAt اندیس، RemoveAll همهٔ عناصر منطبق با شرط و Clear همهٔ عناصر را حذف می‌کند.',
            'مرتب‌سازی: Sort() برای انواع قابل مقایسه و Sort(Comparison) برای ترتیب دلخواه؛ Reverse ترتیب را برعکس می‌کند.',
            'پیمایش: for برای دسترسی به اندیس و foreach برای خواندن ساده؛ تغییر مجموعه داخل foreach استثنای InvalidOperationException می‌دهد.',
            'تبدیل: ToArray برای گرفتن آرایه و string.Join برای چاپ سریع فهرست؛ List<T> آرایهٔ پویا است نه مجموعهٔ همگام برای چندنخ.'
        ],
        table: {
            headers: ['متد', 'کار', 'پیچیدگی معمول'],
            rows: [
                ['Add(value)', 'افزودن به انتها', 'O(1) سرشکن'],
                ['Insert(i, value)', 'درج در اندیس i', 'O(n)'],
                ['Remove(value)', 'حذف اولین مقدار', 'O(n)'],
                ['RemoveAt(i)', 'حذف با اندیس', 'O(n)'],
                ['RemoveAll(predicate)', 'حذف همهٔ منطبق‌ها', 'O(n)'],
                ['Contains(value)', 'بررسی وجود', 'O(n)'],
                ['Sort()', 'مرتب‌سازی صعودی', 'O(n log n)'],
                ['Clear()', 'خالی‌کردن فهرست', 'O(n)']
            ]
        },
        code: {
            caption: 'عملیات رایج List<T>',
            lang: 'csharp',
            source: `using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    static void Main()
    {
        List<string> tasks = new List<string> { "Write code", "Test app" };
        tasks.Add("Review");
        tasks.Insert(1, "Read docs");

        Console.WriteLine($"Count: {tasks.Count}");
        Console.WriteLine($"Contains Test app: {tasks.Contains("Test app")}");
        Console.WriteLine($"Index of Review: {tasks.IndexOf("Review")}");

        tasks.Remove("Read docs");
        tasks.Sort();
        Console.WriteLine($"Sorted: {string.Join(" | ", tasks)}");

        List<int> numbers = new List<int> { 5, 2, 8, 1 };
        numbers.Sort();
        Console.WriteLine($"Sum: {numbers.Sum()}, Max: {numbers.Max()}");

        numbers.RemoveAll(n => n % 2 == 0);
        Console.WriteLine($"Odds: {string.Join(", ", numbers)}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Count: 4
Contains Test app: True
Index of Review: 3
Sorted: Review | Test app | Write code
Sum: 16, Max: 8
Odds: 1, 5`
        },
        tip: 'اگر تعداد عناصر را از قبل می‌دانید، با Capacity اولیه از افزایش مکرر آرایهٔ داخلی جلوگیری کنید. هرگز داخل foreach عنصر حذف نکنید؛ از RemoveAll یا حلقهٔ معکوس استفاده کنید.'
    },
    {
        id: 'csharp-dictionary',
        num: '47',
        title: 'C# Dictionary',
        group: 'C# Data Structures',
        summary: 'کلاس Dictionary<TKey, TValue> مجموعه‌ای از جفت‌های کلید-مقدار با کلیدهای یکتا و جستجوی سریع است. Dictionary بر اساس هش کلید کار می‌کند و میانگین زمان دسترسی، درج و حذف آن O(1) است.',
        points: [
            'تعریف: new Dictionary<string, int>() یا مقداردهی اولیه با { ["Ali"] = 30, ["Sara"] = 28 }؛ کلید و مقدار هر دو نوع مشخص دارند.',
            'دسترسی با ایندکس: dict[key] مقدار را برمی‌گرداند و اگر کلید نباشد KeyNotFoundException پرتاب می‌کند؛ dict[key] = value مقدار را اضافه یا به‌روزرسانی می‌کند.',
            'Add: مقدار جدید اضافه می‌کند اما اگر کلید تکراری باشد ArgumentException می‌دهد؛ روش ایندکس برای افزودن یا به‌روزرسانی امن‌تر است.',
            'TryGetValue: برای خواندن امن مقدار با یک جستجوی واحد؛ اگر کلید نبود false برمی‌گرداند و مقدار پیش‌فرض نوع را می‌دهد.',
            'بررسی و حذف: ContainsKey وجود کلید، ContainsValue وجود مقدار و Remove حذف با کلید را انجام می‌دهد و bool برمی‌گرداند.',
            'پیمایش: foreach روی KeyValuePair<TKey, TValue>، یا روی Keys و Values؛ ترتیب پیمایش Dictionary در قرارداد زبان تضمین نشده است.',
            'ترتیب: اگر ترتیب کلیدها لازم است از SortedDictionary یا مرتب‌سازی با OrderBy استفاده کنید؛ اگر کلیدها از نوع enum یا رشتهٔ محدودند Dictionary معمولاً سریع‌تر است.',
            'کاربردها: شمارش تکرار، نگاشت نام به سن، ذخیرهٔ تنظیمات، گروه‌بندی داده‌ها و کش کردن نتایج.'
        ],
        table: {
            headers: ['عملیات', 'نمونه', 'رفتار'],
            rows: [
                ['افزودن/به‌روزرسانی', 'dict["Apple"] = 10;', 'اضافه یا جایگزین'],
                ['Add', 'dict.Add("Pear", 4);', 'خطا در کلید تکراری'],
                ['خواندن امن', 'TryGetValue("Banana", out int n)', 'false اگر کلید نبود'],
                ['جستجو', 'ContainsKey("Grape")', 'بررسی وجود کلید'],
                ['حذف', 'Remove("Banana")', 'bool برگشتی'],
                ['پیمایش', 'foreach (var pair in dict)', 'KeyValuePair'],
                ['مرتب‌سازی', 'dict.OrderBy(p => p.Key)', 'با System.Linq']
            ]
        },
        code: {
            caption: 'Dictionary برای موجودی انبار و شمارش',
            lang: 'csharp',
            source: `using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    static void Main()
    {
        Dictionary<string, int> stock = new Dictionary<string, int>
        {
            ["Apple"] = 10,
            ["Banana"] = 5
        };

        stock["Orange"] = 7;
        stock["Apple"] += 2;

        if (stock.TryGetValue("Banana", out int bananas))
        {
            Console.WriteLine($"Bananas: {bananas}");
        }

        Console.WriteLine($"Has Grape: {stock.ContainsKey("Grape")}");
        stock.Remove("Banana");

        foreach (KeyValuePair<string, int> item in stock.OrderBy(pair => pair.Key))
        {
            Console.WriteLine($"{item.Key}: {item.Value}");
        }

        Console.WriteLine($"Total stock: {stock.Values.Sum()}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Bananas: 5
Has Grape: False
Apple: 12
Orange: 7
Total stock: 19`
        },
        tip: 'برای کلیدهایی که وجودشان تضمینی نیست همیشه TryGetValue یا ContainsKey را بررسی کنید و از dict[key] بدون بررسی پرهیز کنید. کلیدها باید تغییرناپذیر (Immutable) و هش پایدار داشته باشند؛ از شیء قابل‌تغییر به‌عنوان کلید استفاده نکنید.'
    },
    {
        id: 'csharp-hashset',
        num: '48',
        title: 'C# HashSet',
        group: 'C# Data Structures',
        summary: 'کلاس HashSet<T> مجموعه‌ای از عناصر یکتا و بدون ترتیب تضمین‌شده است که بر اساس جدول هش پیاده‌سازی شده و جستجو، درج و حذف را میانگین در O(1) انجام می‌دهد. این کلاس برای حذف تکراری‌ها و عملیات مجموعه‌ای بسیار مناسب است.',
        points: [
            'یکتایی: افزودن مقدار تکراری نادیده گرفته می‌شود و Add مقدار false برمی‌گرداند؛ مقدار جدید true برمی‌گرداند.',
            'عملیات پایه: Contains، Remove و Clear با رفتار مشابه سایر مجموعه‌ها و Count تعداد عناصر را می‌دهد.',
            'عملیات مجموعه‌ای: UnionWith اجتماع، IntersectWith اشتراک، ExceptWith تفاوت و SymmetricExceptWith تفاوت متقارن را انجام می‌دهند.',
            'مقایسه: SetEquals بررسی می‌کند دو مجموعه دقیقاً عناصر یکسانی دارند؛ IsSubsetOf و IsSupersetOf برای مقایسهٔ زیرمجموعه و ابرمجموعه‌اند.',
            'HashSet در برابر List: List ترتیب و اندیس دارد اما جستجوی آن O(n) است؛ HashSet یکتایی و جستجوی سریع دارد اما اندیس‌دهی ندارد.',
            'مرتب‌سازی: اگر خروجی مرتب لازم است از OrderBy استفاده کنید یا در صورت نیاز از SortedSet<T> که ترتیب درختی حفظ می‌کند.',
            'کاربردها: حذف تکراری‌ها، بررسی عضویت سریع، اشتراک و تفاضل مجموعه‌ها، گراف با فهرست مجاورت و تشخیص چرخه.',
            'نکته: استفاده از شیء قابل‌تغییر به‌عنوان عضو HashSet می‌تواند موجب از دست رفتن قابلیت جستجو شود؛ نوع عضو باید هش پایدار داشته باشد.'
        ],
        table: {
            headers: ['عملیات', 'متد', 'نکته'],
            rows: [
                ['افزودن یکتا', 'Add(value)', 'true اگر جدید باشد'],
                ['بررسی عضویت', 'Contains(value)', 'میانگین O(1)'],
                ['حذف', 'Remove(value)', 'true اگر حذف شود'],
                ['اجتماع', 'UnionWith(other)', 'همهٔ عناصر'],
                ['اشتراک', 'IntersectWith(other)', 'عناصر مشترک'],
                ['تفاوت', 'ExceptWith(other)', 'حذف عناصر other'],
                ['برابری مجموعه', 'SetEquals(other)', 'بدون توجه به ترتیب']
            ]
        },
        code: {
            caption: 'یکتایی، اجتماع، اشتراک و تفاوت مجموعه‌ها',
            lang: 'csharp',
            source: `using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    static void Main()
    {
        HashSet<string> tags = new HashSet<string> { "csharp", "dotnet", "csharp" };
        bool added = tags.Add("linq");
        bool duplicate = tags.Add("dotnet");

        Console.WriteLine($"Count: {tags.Count}, Added linq: {added}, Duplicate dotnet: {duplicate}");

        HashSet<int> first = new HashSet<int> { 1, 2, 3, 4 };
        HashSet<int> second = new HashSet<int> { 3, 4, 5 };

        HashSet<int> union = new HashSet<int>(first);
        union.UnionWith(second);
        Console.WriteLine($"Union: {string.Join(", ", union.OrderBy(x => x))}");

        HashSet<int> intersection = new HashSet<int>(first);
        intersection.IntersectWith(second);
        Console.WriteLine($"Intersection: {string.Join(", ", intersection.OrderBy(x => x))}");

        HashSet<int> onlyFirst = new HashSet<int>(first);
        onlyFirst.ExceptWith(second);
        Console.WriteLine($"Only first: {string.Join(", ", onlyFirst.OrderBy(x => x))}");

        bool equal = new HashSet<int>(new[] { 1, 2 }).SetEquals(new[] { 2, 1 });
        Console.WriteLine($"Equal sets: {equal}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Count: 3, Added linq: True, Duplicate dotnet: False
Union: 1, 2, 3, 4, 5
Intersection: 3, 4
Only first: 1, 2
Equal sets: True`
        },
        tip: 'وقتی فقط می‌خواهید بدانید یک مقدار قبلاً دیده شده یا نه از HashSet استفاده کنید نه List؛ بررسی Contains در List روی دادهٔ بزرگ به‌شدت کند می‌شود. ترتیب پیمایش HashSet را در خروجی و منطق برنامه فرض نکنید.'
    },
    {
        id: 'csharp-stack',
        num: '49',
        title: 'C# Stack',
        group: 'C# Data Structures',
        summary: 'پشته (Stack<T>) ساختار دادهٔ LIFO است: آخرین عنصری که اضافه شده اولین عنصری است که خارج می‌شود. C# پیاده‌سازی پشته را در System.Collections.Generic به شکل کلاس Stack<T> با عملیات Push، Pop، Peek و TryPop ارائه می‌دهد.',
        points: [
            'Push: عنصری را به بالای پشته اضافه می‌کند؛ برای افزودن چند عنصر می‌توانید آن‌ها را در حلقه Push کنید یا از سازندهٔ آرایه‌ای Stack استفاده نمایید.',
            'Pop: عنصر بالای پشته را برمی‌گرداند و حذف می‌کند؛ روی پشتهٔ خالی InvalidOperationException پرتاب می‌شود.',
            'Peek: عنصر بالای پشته را بدون حذف برمی‌گرداند؛ برای بررسی قبل از Pop مناسب است.',
            'TryPop و TryPeek: نسخه‌های ایمن که به‌جای استثنا در پشتهٔ خالی false برمی‌گردانند و از الگوی out استفاده می‌کنند.',
            'پیمایش: foreach از بالا به پایین عناصر را می‌دهد و ToArray ترتیب LIFO را برمی‌گرداند؛ Count تعداد عناصر است.',
            'کاربردها: Undo/Redo، ارزیابی عبارت پسوندی، بررسی پرانتزهای متوازن، پیمایش عمق‌اول (DFS) در گراف و درخت و مدیریت فراخوانی متدها.',
            'مقایسه: Stack<T> ترتیب LIFO دارد اما جستجوی Contains در آن O(n) است؛ اگر جستجوی مکرر لازم است ساختار دیگری انتخاب کنید.',
            'پیچیدگی: Push، Pop، Peek و Count میانگین O(1) هستند و حافظه متناسب با تعداد عناصر است.'
        ],
        table: {
            headers: ['متد', 'کار', 'پشتهٔ خالی'],
            rows: [
                ['Push(x)', 'افزودن به بالا', '—'],
                ['Pop()', 'حذف و برگرداندن بالا', 'InvalidOperationException'],
                ['Peek()', 'دیدن بالای پشته', 'InvalidOperationException'],
                ['TryPop(out x)', 'Pop ایمن', 'false و x = default'],
                ['TryPeek(out x)', 'Peek ایمن', 'false و x = default'],
                ['Count', 'تعداد عناصر', '0'],
                ['Contains(x)', 'جستجو', 'O(n)']
            ]
        },
        code: {
            caption: 'Stack برای شمارش معکوس و بررسی پرانتزهای متوازن',
            lang: 'csharp',
            source: `using System;
using System.Collections.Generic;

class Program
{
    static bool IsBalanced(string text)
    {
        Stack<char> stack = new Stack<char>();

        foreach (char c in text)
        {
            if (c == '(' || c == '[' || c == '{')
            {
                stack.Push(c);
            }
            else if (c == ')' || c == ']' || c == '}')
            {
                if (stack.Count == 0) return false;

                char open = stack.Pop();
                if ((c == ')' && open != '(') ||
                    (c == ']' && open != '[') ||
                    (c == '}' && open != '{'))
                {
                    return false;
                }
            }
        }

        return stack.Count == 0;
    }

    static void Main()
    {
        Stack<int> numbers = new Stack<int>();
        numbers.Push(10);
        numbers.Push(20);
        numbers.Push(30);

        Console.WriteLine($"Peek: {numbers.Peek()}");
        Console.WriteLine($"Pop: {numbers.Pop()}");
        Console.WriteLine($"Remaining: {numbers.Count}");

        Console.WriteLine($"Balanced: {IsBalanced("(a + [b * c))")}");
        Console.WriteLine($"Balanced: {IsBalanced("([{}])")}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Peek: 30
Pop: 30
Remaining: 2
Balanced: False
Balanced: True`
        },
        tip: 'قبل از Pop یا Peek روی پشته‌ای که ممکن است خالی باشد از TryPop یا TryPeek استفاده کنید. اگر پشته را با foreach پیمایش می‌کنید به یاد داشته باشید ترتیب آن از آخرین عنصر به اولین است.'
    },
    {
        id: 'csharp-queue',
        num: '50',
        title: 'C# Queue',
        group: 'C# Data Structures',
        summary: 'صف (Queue<T>) ساختار دادهٔ FIFO است: اولین عنصری که وارد می‌شود اولین عنصری است که خارج می‌شود. C# کلاس Queue<T> را با عملیات Enqueue، Dequeue، Peek و TryDequeue در System.Collections.Generic فراهم می‌کند.',
        points: [
            'Enqueue: عنصری را به انتهای صف اضافه می‌کند.',
            'Dequeue: عنصر ابتدای صف را برمی‌گرداند و حذف می‌کند؛ روی صف خالی InvalidOperationException پرتاب می‌شود.',
            'Peek: عنصر ابتدای صف را بدون حذف برمی‌گرداند.',
            'TryDequeue و TryPeek: نسخه‌های ایمن که در صف خالی false برمی‌گردانند و استثنا پرتاب نمی‌کنند.',
            'پیمایش: foreach عناصر را به ترتیب ورود از ابتدا به انتها می‌دهد؛ Count تعداد و ToArray ترتیب FIFO را می‌دهد.',
            'کاربردها: صف پشتیبانی مشتری، زمان‌بندی کارها، پیمایش سطح‌اول (BFS) در گراف، بافر پیام و صف چاپ.',
            'صف اولویت‌دار: در .NET 6 به بعد PriorityQueue<TElement, TPriority> وجود دارد که عنصر با کمترین اولویت را اول خارج می‌کند.',
            'پیچیدگی: Enqueue، Dequeue و Peek میانگین O(1) هستند؛ Contains خطی است.'
        ],
        table: {
            headers: ['متد', 'کار', 'صف خالی'],
            rows: [
                ['Enqueue(x)', 'افزودن به انتها', '—'],
                ['Dequeue()', 'حذف و برگرداندن ابتدا', 'InvalidOperationException'],
                ['Peek()', 'دیدن ابتدای صف', 'InvalidOperationException'],
                ['TryDequeue(out x)', 'حذف ایمن', 'false و x = default'],
                ['TryPeek(out x)', 'دیدن ایمن', 'false و x = default'],
                ['Count', 'تعداد عناصر', '0'],
                ['Contains(x)', 'جستجو', 'O(n)']
            ]
        },
        code: {
            caption: 'صف پذیرش مشتری با Queue<T>',
            lang: 'csharp',
            source: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        Queue<string> queue = new Queue<string>();
        queue.Enqueue("Ali");
        queue.Enqueue("Sara");
        queue.Enqueue("Nima");

        Console.WriteLine($"Front: {queue.Peek()}");
        Console.WriteLine($"Served: {queue.Dequeue()}");
        Console.WriteLine($"Next: {queue.Peek()}");

        while (queue.Count > 0)
        {
            Console.WriteLine($"Serving: {queue.Dequeue()}");
        }

        queue.Enqueue("Zahra");
        if (queue.TryDequeue(out string person))
        {
            Console.WriteLine($"TryDequeue: {person}");
        }
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Front: Ali
Served: Ali
Next: Sara
Serving: Sara
Serving: Nima
TryDequeue: Zahra`
        },
        tip: 'Queue ترتیب ورود را حفظ می‌کند اما دسترسی تصادفی با اندیس ندارد؛ اگر به اندیس نیاز دارید از List استفاده کنید. برای کارهای با اولویت، صف معمولی را دستی مرتب نکنید و PriorityQueue را در نظر بگیرید.'
    }
);
