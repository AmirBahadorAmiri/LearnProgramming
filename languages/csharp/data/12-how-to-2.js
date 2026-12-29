COURSE_LESSONS.push(
    {
        id: 'csharp-howto-split-string',
        num: '74',
        title: 'C# How To Split a String',
        group: 'C# How To',
        summary: 'متد string.Split یک رشته را بر اساس یک یا چند جداکننده به آرایه‌ای از زیررشته‌ها تقسیم می‌کند. با StringSplitOptions.RemoveEmptyEntries می‌توان قطعات خالی ناشی از جداکننده‌های پشت‌سرهم را حذف کرد و با مشخص‌کردن تعداد، تعداد قطعات خروجی را محدود نمود.',
        points: [
            'تک جداکننده: text.Split(\',\') رشته را از محل ویرگول‌ها تقسیم می‌کند.',
            'چند جداکننده: text.Split(new[] { \',\', \';\', \' \' }, StringSplitOptions.RemoveEmptyEntries) همه را هم‌زمان در نظر می‌گیرد.',
            'حذف قطعات خالی: برای ورودی‌هایی مثل "a,,b" یا فاصله‌های اضافی، RemoveEmptyEntries لازم است.',
            'محدودیت تعداد: text.Split(separator, 2) حداکثر دو قطعه برمی‌گرداند؛ قطعهٔ دوم بقیهٔ رشته را نگه می‌دارد.',
            'Trim: برای حذف فاصله‌های اطراف هر قطعه از TrimEntries (.NET 5+) یا Select(part => part.Trim()) استفاده کنید.',
            'تجزیهٔ CSV: Split برای CSV ساده مناسب است اما برای فیلدهای دارای ویرگول داخل نقل‌قول یا خطوط چندخطی باید از کتابخانهٔ تخصصی استفاده کرد.'
        ],
        table: {
            headers: ['ورودی', 'جداکننده', 'خروجی'],
            rows: [
                ['"red,green,blue"', '\',\'', 'red / green / blue'],
                ['"a,,b"', '\',\' با RemoveEmptyEntries', 'a / b'],
                ['"one two  three"', 'فاصله', 'one / two / three'],
                ['"name=Ali;age=30"', '\'=\' و \';\'', 'name / Ali / age / 30'],
                ['"a-b-c" با count=2', '\'-\'', 'a / b-c']
            ]
        },
        code: {
            caption: 'تقسیم رشته با چند جداکننده و حذف قطعات خالی',
            lang: 'csharp',
            source: `using System;

class Program
{
    static void Main()
    {
        string data = "apple, banana; cherry,  date";
        char[] separators = { ',', ';', ' ' };

        string[] parts = data.Split(separators, StringSplitOptions.RemoveEmptyEntries);

        Console.WriteLine($"Count: {parts.Length}");
        foreach (string part in parts)
        {
            Console.WriteLine(part);
        }

        string[] limited = "a-b-c".Split('-', 2);
        Console.WriteLine($"Limited: {string.Join(" | ", limited)}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Count: 4
apple
banana
cherry
date
Limited: a | b-c`
        },
        tip: 'جداکننده‌ها را دقیق انتخاب کنید؛ اگر ورودی کاربر ممکن است چند فاصله یا ویرگول پشت‌سرهم داشته باشد، RemoveEmptyEntries را فراموش نکنید. برای متن آزاد با تعریف پیچیده‌تر از کلمه، Regex گزینهٔ دقیق‌تری است.'
    },
    {
        id: 'csharp-howto-remove-whitespace',
        num: '75',
        title: 'C# How To Remove Whitespace',
        group: 'C# How To',
        summary: 'حذف فاصله‌های سفید از رشته دو حالت رایج دارد: حذف فاصله‌های ابتدا و انتهای رشته با Trim، و حذف همهٔ فاصله‌ها، تب‌ها و خطوط جدید با پیمایش کاراکترها یا Regex. انتخاب روش به این بستگی دارد که آیا فاصله‌های داخلی باید حفظ شوند یا نه.',
        points: [
            'Trim: فقط فاصله‌های ابتدا و انتها را حذف می‌کند و فاصله‌های داخلی را نگه می‌دارد؛ TrimStart و TrimEnd هر سمت را جدا حذف می‌کنند.',
            'حذف همهٔ فاصله‌ها: با Where(c => !char.IsWhiteSpace(c)) یا StringBuilder همهٔ کاراکترهای سفید حذف می‌شوند.',
            'Regex: Regex.Replace(text, @"\\s+", "") فاصله‌های سفید را حذف می‌کند و برای فاصله‌های تکراری در متن‌های بزرگ مناسب است.',
            'تبدیل فاصله‌های تکراری به یک فاصله: Regex.Replace(text, @"\\s+", " ").Trim() فاصله‌های داخلی را استاندارد می‌کند.',
            'انواع کاراکتر سفید: char.IsWhiteSpace شامل فاصله، تب، خط جدید و برخی کاراکترهای یونیکد است.',
            'کارایی: الحاق مکرر رشته در حلقه با + تخصیص زیاد دارد؛ برای رشته‌های بزرگ از StringBuilder یا Regex استفاده کنید.'
        ],
        table: {
            headers: ['هدف', 'روش', 'نتیجه روی "  C#  is  fun  "'],
            rows: [
                ['حذف ابتدا و انتها', 'text.Trim()', '"C#  is  fun"'],
                ['حذف همهٔ فاصله‌ها', 'Where(!IsWhiteSpace)', '"C#isfun"'],
                ['تبدیل به فاصلهٔ تک', 'Regex \\s+ → " "', '"C# is fun"'],
                ['حذف فقط ابتدا', 'TrimStart()', '"C#  is  fun  "'],
                ['حذف فقط انتها', 'TrimEnd()', '"  C#  is  fun"']
            ]
        },
        code: {
            caption: 'حذف فاصله‌های اطراف و حذف همهٔ فاصله‌ها',
            lang: 'csharp',
            source: `using System;
using System.Linq;

class Program
{
    static string RemoveAllWhitespace(string text)
    {
        return new string(text.Where(c => !char.IsWhiteSpace(c)).ToArray());
    }

    static void Main()
    {
        string text = "  C#  is  fun  ";

        Console.WriteLine($"Trimmed: '{text.Trim()}'");
        Console.WriteLine($"No spaces: '{RemoveAllWhitespace(text)}'");
        Console.WriteLine($"Length before: {text.Length}, after Trim: {text.Trim().Length}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Trimmed: 'C#  is  fun'
No spaces: 'C#isfun'
Length before: 15, after Trim: 11`
        },
        tip: 'قبل از انتخاب روش مشخص کنید آیا فاصله‌های داخلی باید حفظ شوند یا نه؛ برای پاک‌سازی ورودی فرم معمولاً Trim کافی است اما برای مقایسهٔ رشته‌ها ممکن است حذف همهٔ فاصله‌ها لازم باشد.'
    },
    {
        id: 'csharp-howto-count-character-frequency',
        num: '76',
        title: 'C# How To Count Character Frequency',
        group: 'C# How To',
        summary: 'برای شمردن تکرار هر کاراکتر در یک رشته از Dictionary<char, int> استفاده می‌کنیم. برای هر کاراکتر اگر کلید در دیکشنری باشد مقدار آن را یک واحد افزایش می‌دهیم وگرنه آن را با مقدار ۱ اضافه می‌کنیم.',
        points: [
            'ساختار داده: Dictionary<char, int> برای نگاشت هر کاراکتر به تعداد تکرار آن مناسب است و جستجوی آن میانگین O(1) است.',
            'الگوی شمارش: if (map.ContainsKey(c)) map[c]++; else map[c] = 1; یا با TryGetValue مقدار قبلی را بخوانید.',
            'حساسیت به بزرگی و کوچکی: اگر A و a یکی حساب می‌شوند، قبل از شمارش char.ToLowerInvariant اعمال کنید.',
            'نادیده‌گرفتن فاصله و علائم: با char.IsLetterOrDigit یا شرط دلخواه می‌توانید کاراکترهای نامربوط را رد کنید.',
            'ترتیب خروجی: Dictionary ترتیب پیمایش تضمین‌شده ندارد؛ برای گزارش پایدار با OrderByKey یا OrderByDescending مرتب کنید.',
            'کارایی: برای رشته‌های بزرگ یک‌بار پیمایش O(n) انجام می‌شود و نیازی به مرتب‌سازی کل رشته نیست.'
        ],
        table: {
            headers: ['ورودی', 'کاراکترهای شمرده‌شده', 'بیشترین تکرار'],
            rows: [
                ['"hello world"', 'بدون فاصله', 'l: 3'],
                ['"CSharp"', 'همه (حساس به بزرگی)', 'C، S، h، a، r، p هر کدام ۱'],
                ['"aabbcc"', 'همه', 'a: 2، b: 2، c: 2'],
                ['""', '—', 'دیکشنری خالی']
            ]
        },
        code: {
            caption: 'شمارش تکرار کاراکترها با Dictionary و نمایش مرتب',
            lang: 'csharp',
            source: `using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    static Dictionary<char, int> CountCharacters(string text)
    {
        Dictionary<char, int> frequency = new Dictionary<char, int>();

        foreach (char c in text)
        {
            if (char.IsWhiteSpace(c)) continue;

            char key = char.ToLowerInvariant(c);

            if (frequency.TryGetValue(key, out int count))
            {
                frequency[key] = count + 1;
            }
            else
            {
                frequency[key] = 1;
            }
        }

        return frequency;
    }

    static void Main()
    {
        Dictionary<char, int> result = CountCharacters("Hello World");

        foreach (KeyValuePair<char, int> pair in result.OrderBy(p => p.Key))
        {
            Console.WriteLine($"{pair.Key}: {pair.Value}");
        }
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `d: 1
e: 1
h: 1
l: 3
o: 2
r: 1
w: 1`
        },
        tip: 'برای گزارش قابل تکرار، همیشه خروجی Dictionary را مرتب کنید. اگر فقط می‌خواهید پرشمارترین کاراکتر را پیدا کنید می‌توانید هنگام شمارش بیشینه را هم نگه دارید و از مرتب‌سازی کامل صرف‌نظر کنید.'
    },
    {
        id: 'csharp-howto-sum-array',
        num: '77',
        title: 'C# How To Sum Array Elements',
        group: 'C# How To',
        summary: 'جمع عناصر آرایه با یک حلقه و متغیر جمع انجام می‌شود یا با متد LINQ به نام Sum. برای آرایهٔ خالی جمع برابر صفر است و برای داده‌های بزرگ باید نوع جمع را long یا decimal انتخاب کنید تا سرریز رخ ندهد.',
        points: [
            'حلقه: int sum = 0; foreach (int value in numbers) sum += value;',
            'LINQ: using System.Linq; سپس numbers.Sum() نتیجه را برمی‌گرداند.',
            'آرایهٔ خالی: هر دو روش برای int[] خالی مقدار 0 می‌دهند.',
            'سرریز: جمع چند int بزرگ می‌تواند از محدودهٔ int خارج شود؛ از long یا checked استفاده کنید.',
            'انواع اعشاری: برای double و decimal هم Sum وجود دارد؛ برای پول decimal دقیق‌تر است.',
            'کارایی: هر دو روش O(n) هستند؛ LINQ کد کوتاه‌تر و حلقه کنترل بیشتری می‌دهد.'
        ],
        table: {
            headers: ['ورودی', 'روش', 'نتیجه'],
            rows: [
                ['{ 4, 8, 15, 16, 23, 42 }', 'حلقه', '108'],
                ['{ 4, 8, 15, 16, 23, 42 }', 'LINQ Sum', '108'],
                ['{ } (خالی)', 'هر دو', '0'],
                ['{ -5, 10, -2 }', 'حلقه', '3']
            ]
        },
        code: {
            caption: 'جمع عناصر آرایه با حلقه و LINQ',
            lang: 'csharp',
            source: `using System;
using System.Linq;

class Program
{
    static long SumWithLoop(int[] values)
    {
        long total = 0;
        foreach (int value in values)
        {
            total += value;
        }
        return total;
    }

    static void Main()
    {
        int[] numbers = { 4, 8, 15, 16, 23, 42 };
        int[] empty = Array.Empty<int>();

        Console.WriteLine($"Loop sum: {SumWithLoop(numbers)}");
        Console.WriteLine($"LINQ sum: {numbers.Sum()}");
        Console.WriteLine($"Empty sum: {SumWithLoop(empty)}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Loop sum: 108
LINQ sum: 108
Empty sum: 0`
        },
        tip: 'اگر فقط جمع را لازم دارید و نوع عناصر int است، numbers.Sum() کوتاه‌ترین گزینه است. اگر احتمال سرریز می‌دهید، پیش از جمع به long تبدیل کنید: numbers.Sum(x => (long)x).'
    },
    {
        id: 'csharp-howto-average-array',
        num: '78',
        title: 'C# How To Calculate Average of Array',
        group: 'C# How To',
        summary: 'میانگین آرایه برابر مجموع عناصر تقسیم بر تعداد آن‌هاست. چون تقسیم صحیح در C# باقی‌مانده را حذف می‌کند، باید یکی از دو مقدار را به double تبدیل کنید. آرایهٔ خالی میانگین ندارد و باید جدا مدیریت شود.',
        points: [
            'فرمول: average = (double)sum / values.Length؛ تبدیل به double قبل از تقسیم ضروری است.',
            'آرایهٔ خالی: Length برابر صفر است و تقسیم بر صفر در double نتیجهٔ NaN یا Infinity می‌دهد؛ بهتر است null برگردانید یا پیام بدهید.',
            'LINQ: numbers.Average() میانگین را برمی‌گرداند اما روی مجموعهٔ خالی InvalidOperationException می‌دهد.',
            'سرریز: جمع را در long نگه دارید و سپس تقسیم کنید تا جمع میانی سرریز نکند.',
            'قالب‌بندی: برای نمایش با تعداد اعشار مشخص از F2 یا F1 استفاده کنید.',
            'دقت: برای محاسبات مالی از decimal و برای اندازه‌گیری‌های علمی معمولاً double مناسب است.'
        ],
        table: {
            headers: ['آرایه', 'جمع', 'تعداد', 'میانگین'],
            rows: [
                ['{ 10, 20, 5, 10 }', '45', '4', '11.25'],
                ['{ 2, 4, 6 }', '12', '3', '4'],
                ['{ }', '0', '0', 'تعریف‌نشده'],
                ['{ -5, 5, 10 }', '10', '3', '3.33']
            ]
        },
        code: {
            caption: 'محاسبهٔ میانگین با مدیریت آرایهٔ خالی',
            lang: 'csharp',
            source: `using System;

class Program
{
    static double? Average(int[] values)
    {
        if (values.Length == 0)
        {
            return null;
        }

        long sum = 0;
        foreach (int value in values)
        {
            sum += value;
        }

        return (double)sum / values.Length;
    }

    static void Main()
    {
        double? result = Average(new[] { 10, 20, 5, 10 });
        double? emptyResult = Average(Array.Empty<int>());

        Console.WriteLine($"Average: {result:F2}");
        Console.WriteLine($"Empty: {(emptyResult.HasValue ? emptyResult.Value.ToString("F2") : "no average")}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Average: 11.25
Empty: no average`
        },
        tip: 'خطای رایج این است که sum و Length هر دو int باشند و نتیجهٔ تقسیم صحیح برگردد؛ حتماً قبل از تقسیم تبدیل به double انجام دهید. برای ورودی خالی از قبل تصمیم بگیرید که null، پیام یا استثنا برگردانید.'
    },
    {
        id: 'csharp-howto-sort-array',
        num: '79',
        title: 'C# How To Sort an Array',
        group: 'C# How To',
        summary: 'متد Array.Sort آرایه را به‌صورت صعودی و درجا مرتب می‌کند. برای ترتیب نزولی می‌توانید بعد از Sort از Array.Reverse استفاده کنید یا به Array.Sort یک Comparison یا IComparer بدهید. LINQ نیز با OrderBy و OrderByDescending نسخهٔ مرتب جدید برمی‌گرداند.',
        points: [
            'صعودی درجا: Array.Sort(numbers) آرایه را تغییر می‌دهد و برای اعداد و انواع قابل مقایسه کار می‌کند.',
            'نزولی: Array.Sort(numbers); Array.Reverse(numbers); یا Array.Sort(numbers, (a, b) => b.CompareTo(a)).',
            'LINQ: numbers.OrderBy(n => n).ToArray() نسخهٔ مرتب برمی‌گرداند و آرایهٔ اصلی را تغییر نمی‌دهد.',
            'مرتب‌سازی سفارشی: Array.Sort با Comparison<T> یا کلاس پیاده‌ساز IComparer<T> امکان ترتیب دلخواه را می‌دهد.',
            'پیچیدگی: Array.Sort معمولاً O(n log n) است؛ مقایسهٔ رشته‌ها به Culture وابسته است و برای ترتیب بایتی از StringComparer.Ordinal استفاده کنید.',
            'پایداری: Array.Sort پایدار نیست؛ اگر ترتیب عناصر مساوی مهم است از OrderBy استفاده کنید که پایدار است.'
        ],
        table: {
            headers: ['روش', 'کد', 'ویژگی'],
            rows: [
                ['صعودی', 'Array.Sort(a)', 'درجا، O(n log n)'],
                ['نزولی', 'Array.Sort(a); Array.Reverse(a);', 'درجا'],
                ['سفارشی', 'Array.Sort(a, (x, y) => y.CompareTo(x))', 'با مقایسه‌گر'],
                ['LINQ صعودی', 'a.OrderBy(x => x).ToArray()', 'نسخهٔ جدید'],
                ['LINQ نزولی', 'a.OrderByDescending(x => x).ToArray()', 'نسخهٔ جدید'],
                ['رشته‌ها', 'Array.Sort(names, StringComparer.Ordinal)', 'ترتیب مستقل از Culture']
            ]
        },
        code: {
            caption: 'مرتب‌سازی صعودی، نزولی و با LINQ',
            lang: 'csharp',
            source: `using System;
using System.Linq;

class Program
{
    static void Main()
    {
        int[] numbers = { 5, 2, 9, 1 };

        Array.Sort(numbers);
        Console.WriteLine($"Ascending: {string.Join(", ", numbers)}");

        Array.Reverse(numbers);
        Console.WriteLine($"Descending: {string.Join(", ", numbers)}");

        int[] original = { 7, 3, 8, 3, 1 };
        int[] sortedCopy = original.OrderBy(n => n).ToArray();

        Console.WriteLine($"Original: {string.Join(", ", original)}");
        Console.WriteLine($"Sorted copy: {string.Join(", ", sortedCopy)}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Ascending: 1, 2, 5, 9
Descending: 9, 5, 2, 1
Original: 7, 3, 8, 3, 1
Sorted copy: 1, 3, 3, 7, 8`
        },
        tip: 'Array.Sort آرایهٔ اصلی را تغییر می‌دهد؛ اگر به نسخهٔ اصلی نیاز دارید اول کپی بگیرید یا از OrderBy استفاده کنید. برای رشته‌های کاربر، مشخص کنید ترتیب الفبایی فرهنگ‌محور می‌خواهید یا مقایسهٔ بایتی.'
    },
    {
        id: 'csharp-howto-min-max-array',
        num: '80',
        title: 'C# How To Find Min and Max in Array',
        group: 'C# How To',
        summary: 'برای یافتن کمینه و بیشینه یک آرایه می‌توان در یک پاس همهٔ عناصر را با مقدارهای فعلی مقایسه کرد. مقدار اولیه باید از خود عناصر آرایه باشد نه صفر، وگرنه برای آرایه‌های همگی مثبت کمینه صفر می‌شود یا برای همگی منفی بیشینه صفر.',
        points: [
            'الگوریتم یک‌پاس: min و max را با اولین عنصر مقداردهی کنید و از عنصر دوم مقایسه کنید؛ O(n) و بدون مرتب‌سازی.',
            'آرایهٔ خالی: Min/Max تعریف‌شده نیست؛ باید null برگردانید یا استثنا/پیام مناسب بدهید.',
            'LINQ: numbers.Min() و numbers.Max() کوتاه هستند اما روی آرایهٔ خالی InvalidOperationException می‌دهند.',
            'مقایسهٔ صحیح: برای انواع اعشاری و decimal هم همین الگو کار می‌کند؛ برای رشته‌ها بر اساس مقایسه‌گر تصمیم بگیرید.',
            'بازگشت چند مقدار: با Tuple یا یک کلاس کوچک می‌توانید هر دو مقدار را برگردانید.',
            'کارایی: مرتب‌سازی برای یافتن کمینه و بیشینه O(n log n) است و از پیمایش سادهٔ O(n) کندتر است.'
        ],
        table: {
            headers: ['آرایه', 'Min', 'Max'],
            rows: [
                ['{ 7, -3, 12, 0, 5 }', '-3', '12'],
                ['{ -8, -2, -11 }', '-11', '-2'],
                ['{ 4, 4, 4 }', '4', '4'],
                ['{ }', 'تعریف‌نشده', 'تعریف‌نشده']
            ]
        },
        code: {
            caption: 'یافتن کمینه و بیشینه در یک پاس',
            lang: 'csharp',
            source: `using System;

class Program
{
    static (int Min, int Max)? FindMinMax(int[] values)
    {
        if (values.Length == 0)
        {
            return null;
        }

        int min = values[0];
        int max = values[0];

        for (int i = 1; i < values.Length; i++)
        {
            if (values[i] < min) min = values[i];
            if (values[i] > max) max = values[i];
        }

        return (min, max);
    }

    static void Main()
    {
        var result = FindMinMax(new[] { 7, -3, 12, 0, 5 });
        Console.WriteLine($"Min: {result?.Min}, Max: {result?.Max}");

        var empty = FindMinMax(Array.Empty<int>());
        Console.WriteLine($"Empty result: {empty == null}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Min: -3, Max: 12
Empty result: True`
        },
        tip: 'هرگز min را با 0 یا int.MaxValue مقداردهی نکنید مگر الگوریتم و حالت خالی را دقیق کنترل کرده باشید؛ مقداردهی از اولین عنصر ساده‌ترین راه جلوگیری از اشتباه در آرایه‌های مثبت یا منفی است.'
    },
    {
        id: 'csharp-howto-merge-arrays',
        num: '81',
        title: 'C# How To Merge Arrays',
        group: 'C# How To',
        summary: 'ادغام دو آرایه یعنی ساختن آرایه‌ای جدید شامل همهٔ عناصر هر دو. اگر فقط به الحاق نیاز است، کپی عناصر با Array.Copy یا LINQ Concat کافی است؛ اگر دو آرایه از قبل مرتب‌اند و خروجی نیز باید مرتب باشد، الگوریتم ادغام دو اشاره‌گر سریع‌تر و بدون مرتب‌سازی مجدد است.',
        points: [
            'روش پایه: آرایه‌ای با طول مجموع بسازید و عناصر هر دو را با Array.Copy یا حلقه کپی کنید.',
            'LINQ: first.Concat(second).ToArray() کوتاه است و آرایه‌های اصلی را تغییر نمی‌دهد.',
            'ادغام مرتب: اگر هر دو آرایه مرتب‌اند، با دو اشاره‌گر عنصر کوچک‌تر را انتخاب کنید تا خروجی در O(n + m) مرتب بماند.',
            'مرتب‌سازی پس از ادغام: اگر ترتیب مهم است اما ورودی‌ها مرتب نیستند، Array.Sort(merged) بزنید.',
            'نوع‌ها: دو آرایه باید نوع سازگار داشته باشند؛ برای انواع مختلف می‌توان به object یا نوع پایه تبدیل کرد اما معمولاً طراحی بهتری لازم است.',
            'کارایی: Concat و Array.Copy در سطح حافظه کارآمدند؛ در حلقه‌های بزرگ از الحاق مکرر آرایه‌های کوچک به یک آرایهٔ بزرگ پرهیز کنید.'
        ],
        table: {
            headers: ['روش', 'ترتیب خروجی', 'پیچیدگی'],
            rows: [
                ['Array.Copy', 'اول آرایهٔ اول، سپس دوم', 'O(n + m)'],
                ['Concat', 'اول آرایهٔ اول، سپس دوم', 'O(n + m)'],
                ['Merge دو لیست مرتب', 'مرتب‌شده', 'O(n + m)'],
                ['ادغام سپس Sort', 'مرتب‌شده', 'O((n + m) log(n + m))']
            ]
        },
        code: {
            caption: 'ادغام دو آرایه با Array.Copy و مرتب‌سازی',
            lang: 'csharp',
            source: `using System;

class Program
{
    static int[] Merge(int[] first, int[] second)
    {
        int[] merged = new int[first.Length + second.Length];
        Array.Copy(first, 0, merged, 0, first.Length);
        Array.Copy(second, 0, merged, first.Length, second.Length);
        return merged;
    }

    static void Main()
    {
        int[] first = { 1, 3, 5 };
        int[] second = { 2, 4, 6 };

        int[] merged = Merge(first, second);
        Console.WriteLine($"Merged: {string.Join(", ", merged)}");

        int[] sorted = (int[])merged.Clone();
        Array.Sort(sorted);
        Console.WriteLine($"Merged and sorted: {string.Join(", ", sorted)}");

        Console.WriteLine($"First unchanged: {string.Join(", ", first)}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Merged: 1, 3, 5, 2, 4, 6
Merged and sorted: 1, 2, 3, 4, 5, 6
First unchanged: 1, 3, 5`
        },
        tip: 'اگر آرایه‌ها از قبل مرتب‌اند و خروجی باید مرتب باشد، ادغام دو اشاره‌گر از مرتب‌سازی مجدد سریع‌تر است. در غیر این صورت روش سادهٔ کپی و مرتب‌سازی خواناتر و کم‌خطاتر است.'
    },
    {
        id: 'csharp-howto-remove-duplicates-array',
        num: '82',
        title: 'C# How To Remove Duplicates from Array',
        group: 'C# How To',
        summary: 'برای حذف عناصر تکراری یک آرایه می‌توان از HashSet برای تشخیص تکرار و List برای حفظ ترتیب استفاده کرد. LINQ نیز با Distinct نسخهٔ بدون تکرار را برمی‌گرداند. آرایه در C# اندازهٔ ثابت دارد پس خروجی معمولاً آرایه یا فهرست جدید است.',
        points: [
            'حفظ ترتیب: با HashSet<int> seen و List<int> unique، هر عنصر فقط اگر new به seen اضافه شد به unique اضافه می‌شود.',
            'LINQ: numbers.Distinct().ToArray() کوتاه‌ترین راه است و ترتیب اولین ظهور را حفظ می‌کند.',
            'HashSet: اگر ترتیب مهم نیست مستقیماً new HashSet<int>(numbers) کافی است اما ترتیب تضمین نمی‌شود.',
            'کارایی: روش HashSet و Distinct میانگین O(n) هستند؛ بررسی هر عنصر با جستجوی خطی در List خروجی O(n²) می‌شود.',
            'آرایهٔ خالی: خروجی آرایهٔ خالی است.',
            'انواع پیچیده: برای کلاس‌ها، Distinct بر اساس Equals و GetHashCode تصمیم می‌گیرد؛ در صورت نیاز IEqualityComparer سفارشی بدهید.'
        ],
        table: {
            headers: ['ورودی', 'خروجی با حفظ ترتیب', 'تعداد یکتا'],
            rows: [
                ['{ 3, 1, 3, 2, 1, 4 }', '3, 1, 2, 4', '4'],
                ['{ 5, 5, 5 }', '5', '1'],
                ['{ }', 'خالی', '0'],
                ['{ 1, 2, 3 }', '1, 2, 3', '3']
            ]
        },
        code: {
            caption: 'حذف تکراری‌ها با HashSet و حفظ ترتیب',
            lang: 'csharp',
            source: `using System;
using System.Collections.Generic;

class Program
{
    static int[] RemoveDuplicates(int[] values)
    {
        HashSet<int> seen = new HashSet<int>();
        List<int> unique = new List<int>();

        foreach (int value in values)
        {
            if (seen.Add(value))
            {
                unique.Add(value);
            }
        }

        return unique.ToArray();
    }

    static void Main()
    {
        int[] numbers = { 3, 1, 3, 2, 1, 4 };
        int[] unique = RemoveDuplicates(numbers);

        Console.WriteLine($"Result: {string.Join(", ", unique)}");
        Console.WriteLine($"Count: {unique.Length}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Result: 3, 1, 2, 4
Count: 4`
        },
        tip: 'اگر ترتیب عناصر مهم نیست، HashSet کوتاه‌ترین راه است؛ اگر ترتیب اولین ظهور مهم است، Distinct در LINQ یا الگوی HashSet + List را انتخاب کنید. از حلقهٔ حذف در حین پیمایش آرایه بپرهیزید چون اندازهٔ آرایه ثابت است.'
    },
    {
        id: 'csharp-howto-factorial',
        num: '83',
        title: 'C# How To Find Factorial',
        group: 'C# How To',
        summary: 'فاکتوریل عدد صحیح نامنفی n برابر حاصل‌ضرب همهٔ اعداد ۱ تا n است و 0! = 1 تعریف می‌شود. فاکتوریل را می‌توان با حلقه یا بازگشت محاسبه کرد اما برای مقادیر بزرگ باید مراقب سرریز نوع داده بود.',
        points: [
            'تعریف: n! = 1 × 2 × ... × n و 0! = 1.',
            'حلقه: result = 1; for (int i = 2; i <= n; i++) result *= i;',
            'بازگشت: Factorial(n) = n * Factorial(n - 1) با حالت پایه n <= 1 → 1.',
            'ورودی منفی: فاکتوریل برای اعداد منفی تعریف نشده و باید ArgumentOutOfRangeException بدهید.',
            'سرریز: 20! در long جا می‌شود اما 21! سرریز می‌کند؛ برای اعداد بزرگ‌تر از System.Numerics.BigInteger استفاده کنید.',
            'کارایی: روش حلقه‌ای معمولاً از بازگشت سریع‌تر و کم‌مصرف‌تر است و برای n بزرگ عمق پشته ایجاد نمی‌کند.'
        ],
        table: {
            headers: ['n', 'n!', 'نکته'],
            rows: [
                ['0', '1', 'تعریف'],
                ['1', '1', 'حالت پایه'],
                ['5', '120', '1×2×3×4×5'],
                ['10', '3628800', 'در محدودهٔ int'],
                ['20', '2432902008176640000', 'حداکثر در long'],
                ['25', 'BigInteger لازم است', 'long سرریز می‌کند']
            ]
        },
        code: {
            caption: 'محاسبهٔ فاکتوریل با حلقه و بررسی ورودی',
            lang: 'csharp',
            source: `using System;

class Program
{
    static long Factorial(int n)
    {
        if (n < 0)
        {
            throw new ArgumentOutOfRangeException(nameof(n), "Factorial is not defined for negative numbers.");
        }

        long result = 1;
        for (int i = 2; i <= n; i++)
        {
            result *= i;
        }
        return result;
    }

    static void Main()
    {
        Console.WriteLine($"5! = {Factorial(5)}");
        Console.WriteLine($"0! = {Factorial(0)}");
        Console.WriteLine($"10! = {Factorial(10)}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `5! = 120
0! = 1
10! = 3628800`
        },
        tip: 'اگر ورودی می‌تواند بزرگ باشد از همان ابتدا BigInteger را در نظر بگیرید یا محدودهٔ مجاز n را مشخص کنید. برای اعداد منفی و مقادیر خیلی بزرگ پیام خطای روشن بدهید.'
    },
    {
        id: 'csharp-howto-fibonacci-series',
        num: '84',
        title: 'C# How To Generate Fibonacci Series',
        group: 'C# How To',
        summary: 'دنبالهٔ فیبوناچی با دو مقدار اولیهٔ 0 و 1 شروع می‌شود و هر جمله برابر مجموع دو جملهٔ قبلی است: 0, 1, 1, 2, 3, 5, 8, ... . برای تولید n جمله اول از حلقه با دو متغیر نگه‌دارندهٔ مقادیر قبلی استفاده می‌کنیم.',
        points: [
            'الگوریتم: a = 0، b = 1؛ در هر گام next = a + b را چاپ کنید و سپس a = b و b = next.',
            'تعداد جمله: برای n <= 0 خروجی خالی و برای n = 1 فقط 0 برگردانید.',
            'نسخهٔ بازگشتی: Fib(n) = Fib(n - 1) + Fib(n - 2) ساده است اما بدون Memoization زمان نمایی دارد و برای n بزرگ کند می‌شود.',
            'سرریز: فیبوناچی به‌سرعت رشد می‌کند؛ جملهٔ F(93) از محدودهٔ long خارج می‌شود و برای ادامهٔ دنباله BigInteger لازم است.',
            'کارایی: روش حلقه‌ای O(n) زمان و O(1) حافظهٔ کمکی دارد و برای تولید دنباله بهترین انتخاب است.',
            'کاربرد: آموزش بازگشت و حلقه، نسب طلایی، مسائل الگوریتمی و مدل‌سازی رشد.'
        ],
        table: {
            headers: ['n', 'جمله‌ها', 'آخرین مقدار'],
            rows: [
                ['0', '(خالی)', '—'],
                ['1', '0', '0'],
                ['2', '0, 1', '1'],
                ['5', '0, 1, 1, 2, 3', '3'],
                ['10', '0, 1, 1, 2, 3, 5, 8, 13, 21, 34', '34'],
                ['93', '0 تا F(92)', 'آخرین محدودهٔ امن long'],
                ['94', 'F(93) بزرگ‌تر از long است', 'سرریز long']
            ]
        },
        code: {
            caption: 'تولید n جمله اول فیبوناچی با حلقه',
            lang: 'csharp',
            source: `using System;

class Program
{
    static long[] Fibonacci(int count)
    {
        if (count <= 0) return Array.Empty<long>();

        long[] series = new long[count];
        long a = 0;
        long b = 1;

        for (int i = 0; i < count; i++)
        {
            series[i] = a;
            long next = a + b;
            a = b;
            b = next;
        }

        return series;
    }

    static void Main()
    {
        Console.WriteLine($"10 terms: {string.Join(", ", Fibonacci(10))}");
        Console.WriteLine($"5 terms: {string.Join(", ", Fibonacci(5))}");
        Console.WriteLine($"0 terms: {Fibonacci(0).Length}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `10 terms: 0, 1, 1, 2, 3, 5, 8, 13, 21, 34
5 terms: 0, 1, 1, 2, 3
0 terms: 0`
        },
        tip: 'برای تولید دنباله از نسخهٔ حلقه‌ای استفاده کنید و بازگشت را برای آموزش یا مسائل با n کوچک نگه دارید. اگر n از ۹۳ بیشتر است از BigInteger استفاده کنید یا فقط چند جملهٔ اول را نمایش دهید.'
    },
    {
        id: 'csharp-howto-gcd',
        num: '85',
        title: 'C# How To Find GCD',
        group: 'C# How To',
        summary: 'بزرگ‌ترین مقسوم‌علیه مشترک (GCD) دو عدد، بزرگ‌ترین عددی است که هر دو را بدون باقی‌مانده تقسیم می‌کند. الگوریتم اقلیدس با تکرار عمل باقی‌ماندهٔ تقسیم، سریع‌ترین روش ساده برای محاسبهٔ آن است. در .NET کلاس BigInteger متد آمادهٔ GreatestCommonDivisor دارد.',
        points: [
            'الگوریتم اقلیدس: تا وقتی b != 0، باقی‌ماندهٔ a % b را حساب کنید، a = b و b = باقی‌مانده.',
            'نتیجه: وقتی b صفر شد، a مقدار GCD است؛ برای اعداد منفی از Math.Abs استفاده کنید.',
            'حالت‌های خاص: GCD(x, 0) = |x| و GCD(0, 0) = 0.',
            'ب.م.م: lcm = a / gcd * b؛ اول تقسیم را انجام دهید تا سرریز کمتر شود.',
            'متد آماده: BigInteger.GreatestCommonDivisor در فضای نام System.Numerics برای اعداد بزرگ وجود دارد؛ برای int معمولاً همان الگوریتم اقلیدس ساده و کافی است.',
            'کارایی: اقلیدس O(log(min(a, b))) است و برای اعداد بزرگ بسیار سریع‌تر از حلقهٔ شمارش معکوس است.'
        ],
        table: {
            headers: ['a', 'b', 'مراحل باقی‌مانده', 'GCD'],
            rows: [
                ['48', '18', '48%18=12 → 18%12=6 → 12%6=0', '6'],
                ['270', '192', '270%192=78 → ... → 6', '6'],
                ['7', '13', '13%7=6 → ... → 1', '1'],
                ['12', '0', 'b صفر است', '12'],
                ['-48', '18', 'قدر مطلق', '6']
            ]
        },
        code: {
            caption: 'محاسبهٔ GCD با الگوریتم اقلیدس',
            lang: 'csharp',
            source: `using System;

class Program
{
    static int Gcd(int a, int b)
    {
        a = Math.Abs(a);
        b = Math.Abs(b);

        while (b != 0)
        {
            int remainder = a % b;
            a = b;
            b = remainder;
        }

        return a;
    }

    static void Main()
    {
        Console.WriteLine($"GCD(48, 18) = {Gcd(48, 18)}");
        Console.WriteLine($"GCD(270, 192) = {Gcd(270, 192)}");
        Console.WriteLine($"GCD(7, 13) = {Gcd(7, 13)}");
        Console.WriteLine($"GCD(12, 0) = {Gcd(12, 0)}");
        Console.WriteLine($"GCD(-48, 18) = {Gcd(-48, 18)}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `GCD(48, 18) = 6
GCD(270, 192) = 6
GCD(7, 13) = 1
GCD(12, 0) = 12
GCD(-48, 18) = 6`
        },
        tip: 'الگوریتم اقلیدس را با کسر و باقی‌مانده بنویسید نه با کم‌کردن مکرر؛ نسخهٔ تفریق برای اعداد بزرگ بسیار کند می‌شود. برای محاسبهٔ ک.م.م همیشه ابتدا تقسیم و سپس ضرب کنید تا سرریز دیرتر رخ دهد.'
    },
    {
        id: 'csharp-howto-prime-number',
        num: '86',
        title: 'C# How To Check Prime Number',
        group: 'C# How To',
        summary: 'عدد اول عددی طبیعی بزرگ‌تر از ۱ است که فقط بر ۱ و خودش بخش‌پذیر باشد. برای بررسی کافی است تا جذر عدد (i * i <= n) تقسیم‌پذیری را آزمایش کنیم؛ اگر مقسوم‌علیهی پیدا شود عدد مرکب است. عدد ۲ تنها عدد اول زوج است.',
        points: [
            'شرط پایه: اعداد کمتر از ۲ اول نیستند؛ ۲ اول است.',
            'بررسی زوج: اگر n زوج باشد فقط ۲ اول است و بقیه زوج‌ها مرکب‌اند.',
            'حلقهٔ بهینه: از 3 شروع کنید و با گام 2 تا i <= n / i ادامه دهید؛ شرط n / i از سرریز i * i جلوگیری می‌کند.',
            'پیچیدگی: بدترین حالت O(√n) است؛ برای بررسی اعداد بسیار بزرگ آزمون‌های احتمالی مانند Miller–Rabin به کار می‌رود.',
            'غربال اراتوستن: برای یافتن همهٔ اعداد اول تا N، الگوریتم غربال سریع‌تر از تست تک‌تک است.',
            'کاربرد: رمزنگاری، مسائل ریاضی، هش و الگوریتم‌های نظریهٔ اعداد (با دقت به محدودیت‌های پیاده‌سازی).'
        ],
        table: {
            headers: ['عدد', 'نتیجه', 'دلیل'],
            rows: [
                ['1', 'اول نیست', 'کمتر از ۲'],
                ['2', 'اول', 'تنها عدد اول زوج'],
                ['17', 'اول', 'مقسوم‌علیهی تا √17 نیست'],
                ['21', 'مرکب', 'بر 3 و 7 بخش‌پذیر است'],
                ['97', 'اول', 'آزمایش تا 9 کافی است'],
                ['100', 'مرکب', 'زوج و بزرگ‌تر از 2']
            ]
        },
        code: {
            caption: 'بررسی عدد اول با بهینه‌سازی زوج‌ها و جذر',
            lang: 'csharp',
            source: `using System;

class Program
{
    static bool IsPrime(int n)
    {
        if (n < 2) return false;
        if (n % 2 == 0) return n == 2;

        for (int i = 3; i <= n / i; i += 2)
        {
            if (n % i == 0)
            {
                return false;
            }
        }

        return true;
    }

    static void Main()
    {
        int[] numbers = { 1, 2, 17, 21, 97, 100 };

        foreach (int number in numbers)
        {
            Console.WriteLine($"{number}: {IsPrime(number)}");
        }
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `1: False
2: True
17: True
21: False
97: True
100: False`
        },
        tip: 'به‌جای شرط i * i <= n از i <= n / i استفاده کنید تا برای n نزدیک int.MaxValue سرریز ضرب رخ ندهد. اگر تعداد زیادی عدد را باید بررسی کنید، غربال اراتوستن را در نظر بگیرید.'
    },
    {
        id: 'csharp-howto-loop-through-list',
        num: '87',
        title: 'C# How To Loop Through a List',
        group: 'C# How To',
        summary: 'برای پیمایش List<T> می‌توان از foreach برای خواندن سادهٔ عناصر، از for برای دسترسی به اندیس و از متدهای LINQ برای فیلتر و تبدیل استفاده کرد. هنگام حذف یا افزودن عنصر در حین پیمایش باید مراقب InvalidOperationException بود.',
        points: [
            'foreach: foreach (string item in list) عناصر را به ترتیب پیمایش می‌کند و ساده‌ترین گزینه برای خواندن است.',
            'for با اندیس: for (int i = 0; i < list.Count; i++) دسترسی به list[i] و شمارهٔ عنصر را ممکن می‌کند.',
            'LINQ: list.Where(...).ToList() یا list.Select(...) برای فیلتر و تبدیل بدون حلقهٔ صریح مناسب است.',
            'تغییر در حین پیمایش: افزودن یا حذف عنصر داخل foreach معمولاً InvalidOperationException می‌دهد؛ برای حذف از RemoveAll یا حلقهٔ معکوس for استفاده کنید.',
            'List دارای اندیس: برخلاف LinkedList، دسترسی به عنصر i در List O(1) است.',
            'کارایی: foreach روی List بدون تخصیص اضافه اجرا می‌شود؛ در مسیرهای داغ از LINQ غیرضروری پرهیز کنید.'
        ],
        table: {
            headers: ['روش', 'نمونه', 'کاربرد'],
            rows: [
                ['foreach', 'foreach (var x in list)', 'خواندن ساده'],
                ['for', 'for (int i = 0; i < list.Count; i++)', 'نیاز به اندیس'],
                ['LINQ Where', 'list.Where(x => x > 3)', 'فیلتر'],
                ['LINQ Select', 'list.Select(x => x * 2)', 'تبدیل'],
                ['حذف امن', 'list.RemoveAll(x => x < 0)', 'حذف شرطی']
            ]
        },
        code: {
            caption: 'پیمایش List با foreach، for و LINQ',
            lang: 'csharp',
            source: `using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    static void Main()
    {
        List<string> cities = new List<string> { "Tehran", "Shiraz", "Tabriz" };

        Console.WriteLine("Cities:");
        foreach (string city in cities)
        {
            Console.WriteLine($"- {city}");
        }

        for (int i = 0; i < cities.Count; i++)
        {
            Console.WriteLine($"Index {i}: {cities[i]}");
        }

        List<string> longNames = cities.Where(c => c.Length > 5).ToList();
        Console.WriteLine($"Long names: {string.Join(", ", longNames)}");
        Console.WriteLine($"Total: {cities.Count}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Cities:
- Tehran
- Shiraz
- Tabriz
Index 0: Tehran
Index 1: Shiraz
Index 2: Tabriz
Long names: Tehran, Shiraz, Tabriz
Total: 3`
        },
        tip: 'برای خواندن از foreach استفاده کنید و اگر اندیس لازم دارید از for. هرگز داخل foreach عنصر حذف یا اضافه نکنید؛ برای حذف شرطی RemoveAll و برای حذف موردی حلقهٔ معکوس یا ساختن لیست جدید امن‌تر است.'
    },
    {
        id: 'csharp-howto-loop-through-dictionary',
        num: '88',
        title: 'C# How To Loop Through a Dictionary',
        group: 'C# How To',
        summary: 'برای پیمایش Dictionary<TKey, TValue> از foreach روی KeyValuePair استفاده می‌کنیم یا به‌طور جداگانه روی Keys و Values حلقه می‌زنیم. ترتیب پیمایش Dictionary در قرارداد C# تضمین نشده است؛ برای خروجی پایدار باید با OrderBy مرتب کنید.',
        points: [
            'پیمایش جفت‌ها: foreach (KeyValuePair<string, int> pair in dict) و دسترسی به pair.Key و pair.Value.',
            'پیمایش کلیدها یا مقادیر: foreach (string key in dict.Keys) و dict[key] یا foreach (int value in dict.Values).',
            'جستجو در حین پیمایش: خواندن dict[key] مجاز است اما افزودن یا حذف کلید در foreach استثنا می‌دهد.',
            'ترتیب: برای نمایش مرتب بر اساس کلید از dict.OrderBy(p => p.Key) و برای مقدار از OrderByDescending(p => p.Value) استفاده کنید.',
            'تغییر مقادیر: می‌توان مقدار کلید موجود را در حین پیمایش تغییر داد چون ساختار تغییر نمی‌کند؛ اما امن‌تر است از keys.ToList() استفاده کنید.',
            'کارایی: پیمایش O(n) است؛ اگر فقط مقادیر را می‌خواهید Values کمی کم‌هزینه‌تر از دسترسی با کلید است.'
        ],
        table: {
            headers: ['هدف', 'کد', 'نکته'],
            rows: [
                ['همهٔ جفت‌ها', 'foreach (var pair in dict)', 'KeyValuePair'],
                ['فقط کلیدها', 'foreach (var key in dict.Keys)', 'سریع'],
                ['فقط مقادیر', 'foreach (var value in dict.Values)', 'بدون کلید'],
                ['مرتب بر اساس کلید', 'dict.OrderBy(p => p.Key)', 'با LINQ'],
                ['حذف امن', 'foreach (var key in dict.Keys.ToList())', 'ساخت کپی از کلیدها']
            ]
        },
        code: {
            caption: 'پیمایش Dictionary و نمایش مرتب بر اساس کلید',
            lang: 'csharp',
            source: `using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    static void Main()
    {
        Dictionary<string, int> scores = new Dictionary<string, int>
        {
            ["Ali"] = 85,
            ["Sara"] = 92,
            ["Nima"] = 78
        };

        Console.WriteLine("Scores:");
        foreach (KeyValuePair<string, int> pair in scores.OrderBy(p => p.Key))
        {
            Console.WriteLine($"{pair.Key}: {pair.Value}");
        }

        int total = 0;
        foreach (int score in scores.Values)
        {
            total += score;
        }

        Console.WriteLine($"Count: {scores.Count}, Total: {total}, Average: {(double)total / scores.Count:F2}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Scores:
Ali: 85
Nima: 78
Sara: 92
Count: 3, Total: 255, Average: 85.00`
        },
        tip: 'ترتیب پیمایش Dictionary را در منطق برنامه فرض نکنید؛ اگر خروجی باید پایدار باشد مرتب‌سازی کنید. برای حذف کلیدها در حین پیمایش، ابتدا از Keys کپی بگیرید یا کلیدهای حذف را در لیستی جدا جمع کنید.'
    }
);
