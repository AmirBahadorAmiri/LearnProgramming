COURSE_LESSONS.push(
    {
        id: 'csharp-arrays',
        num: '19',
        title: 'C# Arrays',
        group: 'C# Arrays',
        summary: 'آرایه مجموعه‌ای با اندازهٔ ثابت از عناصر هم‌نوع است که با یک نام و اندیس دسترسی پیدا می‌کند. اندیس آرایه در C# از صفر شروع می‌شود و عناصر در حافظهٔ پیوسته نگه داشته می‌شوند؛ آرایه‌ها می‌توانند یک‌بعدی، چندبعدی یا دندانه‌دار (Jagged) باشند.',
        points: [
            'تعریف و مقداردهی: int[] numbers = { 10, 20, 30 }; یا new int[5] که عناصر را با مقدار پیش‌فرض صفر مقداردهی می‌کند.',
            'دسترسی با اندیس: numbers[0] اولین عنصر است و آخرین اندیس numbers.Length - 1 است؛ دسترسی خارج از محدوده استثنای IndexOutOfRangeException می‌دهد.',
            'پیمایش با حلقه: for برای دسترسی به اندیس و تغییر عناصر و foreach برای خواندن سادهٔ همهٔ عناصر مناسب است.',
            'مرتب‌سازی و جستجو: Array.Sort آرایه را صعودی مرتب می‌کند، Array.Reverse ترتیب را برعکس می‌کند و Array.IndexOf اندیس یک مقدار را برمی‌گرداند.',
            'آرایهٔ چندبعدی: int[,] matrix = new int[2, 3]; آرایهٔ مستطیلی با ابعاد ثابت است و با matrix[row, col] دسترسی می‌شود.',
            'آرایهٔ دندانه‌دار: int[][] jagged = new int[3][]; آرایه‌ای از آرایه‌هاست و هر ردیف می‌تواند طول متفاوتی داشته باشد.',
            'ماهیت مرجع: آرایه نوع مرجع است؛ انتساب بین دو متغیر آرایه référence را کپی می‌کند نه عناصر را. برای کپی مستقل از Array.Copy یا Clone استفاده کنید.',
            'مثال واقعی: نگهداری نمرهٔ دانش‌آموزان، محاسبهٔ میانگین و مرتب‌سازی آن‌ها برای گزارش‌گیری.',
            'چالش کد: آرایه‌ای از ۵ عدد بسازید، بزرگ‌ترین و کوچک‌ترین را پیدا کنید و آرایه را مرتب‌شده چاپ کنید.'
        ],
        table: {
            headers: ['نوع آرایه', 'تعریف', 'دسترسی'],
            rows: [
                ['یک‌بعدی', 'int[] a = { 1, 2, 3 };', 'a[0]'],
                ['دوبعدی', 'int[,] m = new int[2, 3];', 'm[1, 2]'],
                ['دندانه‌دار', 'int[][] j = new int[2][];', 'j[1][0]'],
                ['تخصیص اندازه', 'new string[4]', 'عناصر null'],
                ['مقدار پیش‌فرض عددی', 'new int[3]', 'همه 0'],
                ['مرتب‌سازی', 'Array.Sort(a)', 'تغییر درجای آرایه'],
                ['کپی', 'Array.Copy(a, b, a.Length)', 'کپی مستقل عناصر']
            ]
        },
        code: {
            caption: 'آرایه‌های یک‌بعدی، مرتب‌سازی، دوبعدی و دندانه‌دار',
            lang: 'csharp',
            source: `using System;

class Program
{
    static void Main()
    {
        int[] scores = { 78, 92, 65, 88 };
        Console.WriteLine($"Length: {scores.Length}, First: {scores[0]}");

        for (int i = 0; i < scores.Length; i++)
        {
            Console.Write(scores[i] + (i < scores.Length - 1 ? ", " : ""));
        }
        Console.WriteLine();

        Array.Sort(scores);
        Console.WriteLine($"Sorted: {string.Join(", ", scores)}");

        Array.Reverse(scores);
        Console.WriteLine($"Reversed: {string.Join(", ", scores)}");
        Console.WriteLine($"Index of 88: {Array.IndexOf(scores, 88)}");

        int[,] grid = { { 1, 2 }, { 3, 4 } };
        Console.WriteLine($"Grid: {grid[0, 0]}, {grid[0, 1]}, {grid[1, 0]}, {grid[1, 1]}");

        int[][] jagged = new int[2][];
        jagged[0] = new int[] { 5, 6 };
        jagged[1] = new int[] { 7, 8, 9 };
        Console.WriteLine($"Jagged row 1 length: {jagged[1].Length}");

        double average = 0;
        foreach (int score in scores)
        {
            average += score;
        }
        average /= scores.Length;
        Console.WriteLine($"Average: {average:F2}");
    }
}`
        },
        extra: {
            caption: 'خروجی برنامه',
            lang: 'text',
            source: `Length: 4, First: 78
78, 92, 65, 88
Sorted: 65, 78, 88, 92
Reversed: 92, 88, 78, 65
Index of 88: 1
Grid: 1, 2, 3, 4
Jagged row 1 length: 3
Average: 80.75`
        },
        tip: 'اندازهٔ آرایه پس از ساخت تغییر نمی‌کند؛ اگر به اندازهٔ پویا نیاز دارید از List<T> استفاده کنید. هنگام کپی آرایه با = فقط مرجع کپی می‌شود و تغییر یکی روی دیگری هم اثر می‌گذارد مگر با Array.Copy یا Clone کپی واقعی بگیرید.'
    }
);
