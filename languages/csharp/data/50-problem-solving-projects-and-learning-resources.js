(function () {
    const add = csharpGroup("50. Problem Solving, Projects and Learning Resources");

    add(1126,
        "Problem-Solving Fundamentals",
        "در این درس «Problem-Solving Fundamentals» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["Problem-Solving Fundamentals: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "Problem-Solving Fundamentals: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\n\nConsole.WriteLine(\"1) Understand  2) Plan  3) Code  4) Test  5) Improve\");",
        "1) Understand  2) Plan  3) Code  4) Test  5) Improve",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1127,
        "Understanding a Problem",
        "در این درس «Understanding a Problem» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["Understanding a Problem: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "Understanding a Problem: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\n\n// Task: find the largest number in a list.\n// Input: [4, 9, 2]  Output: 9  Edge case: empty list.\nConsole.WriteLine(9);",
        "9",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1128,
        "Breaking Problems into Steps",
        "در این درس «Breaking Problems into Steps» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["Breaking Problems into Steps: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "Breaking Problems into Steps: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\n\nstring[] steps = { \"read input\", \"validate\", \"calculate\", \"print result\" };\nforeach (var step in steps) Console.WriteLine(step);",
        "read input\nvalidate\ncalculate\nprint result",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1129,
        "Building the Logic",
        "در این درس «Building the Logic» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["Building the Logic: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "Building the Logic: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\n\nint total = 0;\nfor (int i = 1; i <= 5; i++) total += i;\nConsole.WriteLine(total);",
        "15",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1130,
        "Writing Pseudocode",
        "در این درس «Writing Pseudocode» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["Writing Pseudocode: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "Writing Pseudocode: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\n\n// SET total = 0\n// FOR each number FROM 1 TO 5: total = total + number\n// PRINT total\nint total = 0;\nfor (int i = 1; i <= 5; i++) total += i;\nConsole.WriteLine(total);",
        "15",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1131,
        "Designing Algorithms",
        "در این درس «Designing Algorithms» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["Designing Algorithms: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "Designing Algorithms: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\n\nint[] values = { 4, 9, 2, 7 };\nint max = values[0];\nforeach (int value in values) if (value > max) max = value;\nConsole.WriteLine(max);",
        "9",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1132,
        "Creating Test Cases",
        "در این درس «Creating Test Cases» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["Creating Test Cases: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "Creating Test Cases: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\n\nstatic int Square(int n) => n * n;\nConsole.WriteLine(Square(3) == 9 && Square(-2) == 4 && Square(0) == 0);",
        "True",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1133,
        "Edge Case Testing",
        "در این درس «Edge Case Testing» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["Edge Case Testing: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "Edge Case Testing: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\nusing System.Linq;\n\nstatic double Average(int[] values) => values.Length == 0 ? 0 : values.Average();\nConsole.WriteLine($\"{Average(Array.Empty<int>())} {Average(new[] { 2, 4 })}\");",
        "0 3",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1134,
        "Debugging Problem Solutions",
        "در این درس «Debugging Problem Solutions» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["Debugging Problem Solutions: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "Debugging Problem Solutions: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\n\n// Bug: average divides by count without checking empty input.\n// Fix: return 0 for an empty array.\nConsole.WriteLine(Array.Empty<int>().Length == 0 ? 0 : 1);",
        "0",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1135,
        "Add Two Numbers",
        "در این درس «Add Two Numbers» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["Add Two Numbers: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "Add Two Numbers: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\n\nint a = 5, b = 7;\nConsole.WriteLine(a + b);",
        "12",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1136,
        "Swap Two Variables",
        "در این درس «Swap Two Variables» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["Swap Two Variables: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "Swap Two Variables: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\n\nint a = 3, b = 8;\n(a, b) = (b, a);\nConsole.WriteLine($\"a={a} b={b}\");",
        "a=8 b=3",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1137,
        "Even or Odd Number",
        "در این درس «Even or Odd Number» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["Even or Odd Number: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "Even or Odd Number: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\n\nint number = 7;\nConsole.WriteLine(number % 2 == 0 ? \"even\" : \"odd\");",
        "odd",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1138,
        "Positive or Negative Number",
        "در این درس «Positive or Negative Number» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["Positive or Negative Number: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "Positive or Negative Number: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\n\nint number = -4;\nConsole.WriteLine(number > 0 ? \"positive\" : number < 0 ? \"negative\" : \"zero\");",
        "negative",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1139,
        "Reverse a Number",
        "در این درس «Reverse a Number» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["Reverse a Number: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "Reverse a Number: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\n\nint number = 12345, reversed = 0;\nwhile (number > 0) { reversed = reversed * 10 + number % 10; number /= 10; }\nConsole.WriteLine(reversed);",
        "54321",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1140,
        "Sum of Digits",
        "در این درس «Sum of Digits» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["Sum of Digits: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "Sum of Digits: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\n\nint number = 12345, sum = 0;\nwhile (number > 0) { sum += number % 10; number /= 10; }\nConsole.WriteLine(sum);",
        "15",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1141,
        "Square Root Calculator",
        "در این درس «Square Root Calculator» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["Square Root Calculator: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "Square Root Calculator: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\n\ndouble number = 81;\nConsole.WriteLine(Math.Sqrt(number));",
        "9",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1142,
        "Area of Rectangle",
        "در این درس «Area of Rectangle» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["Area of Rectangle: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "Area of Rectangle: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\n\ndouble width = 4, height = 5;\nConsole.WriteLine(width * height);",
        "20",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1143,
        "Celsius to Fahrenheit Converter",
        "در این درس «Celsius to Fahrenheit Converter» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["Celsius to Fahrenheit Converter: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "Celsius to Fahrenheit Converter: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\n\ndouble celsius = 25;\ndouble fahrenheit = celsius * 9 / 5 + 32;\nConsole.WriteLine(fahrenheit);",
        "77",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1144,
        "Random Number Generator",
        "در این درس «Random Number Generator» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["Random Number Generator: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "Random Number Generator: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\n\nvar random = new Random(42);\nint number = random.Next(1, 100);\nConsole.WriteLine($\"in range: {number is >= 1 and < 100}\");",
        "in range: True",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1145,
        "Count Words",
        "در این درس «Count Words» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["Count Words: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "Count Words: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\n\nstring text = \"C# is a modern language\";\nstring[] words = text.Split(' ', StringSplitOptions.RemoveEmptyEntries);\nConsole.WriteLine(words.Length);",
        "5",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1146,
        "Count Vowels",
        "در این درس «Count Vowels» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["Count Vowels: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "Count Vowels: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\nusing System.Linq;\n\nstring text = \"programming\";\nint count = text.Count(c => \"aeiouAEIOU\".Contains(c));\nConsole.WriteLine(count);",
        "3",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1147,
        "Reverse a String",
        "در این درس «Reverse a String» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["Reverse a String: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "Reverse a String: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\nusing System.Linq;\n\nstring text = \"hello\";\nConsole.WriteLine(new string(text.Reverse().ToArray()));",
        "olleh",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1148,
        "Palindrome Checker",
        "در این درس «Palindrome Checker» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["Palindrome Checker: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "Palindrome Checker: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\nusing System.Linq;\n\nstring text = \"level\";\nstring reversed = new string(text.Reverse().ToArray());\nConsole.WriteLine(text == reversed);",
        "True",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1149,
        "Anagram Checker",
        "در این درس «Anagram Checker» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["Anagram Checker: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "Anagram Checker: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\nusing System.Linq;\n\nstatic string Normalize(string s) => new string(s.ToLower().OrderBy(c => c).ToArray());\nConsole.WriteLine(Normalize(\"listen\") == Normalize(\"silent\"));",
        "True",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1150,
        "Split a String",
        "در این درس «Split a String» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["Split a String: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "Split a String: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\n\nstring[] parts = \"red,green,blue\".Split(',');\nConsole.WriteLine(string.Join(\" | \", parts));",
        "red | green | blue",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1151,
        "Remove Whitespace",
        "در این درس «Remove Whitespace» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["Remove Whitespace: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "Remove Whitespace: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\nusing System.Linq;\n\nstring text = \" C#  is  fun \";\nConsole.WriteLine(new string(text.Where(c => !char.IsWhiteSpace(c)).ToArray()));",
        "C#isfun",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1152,
        "Count Character Frequency",
        "در این درس «Count Character Frequency» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["Count Character Frequency: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "Count Character Frequency: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\nusing System.Collections.Generic;\nusing System.Linq;\n\nstring text = \"banana\";\nvar counts = new Dictionary<char, int>();\nforeach (char c in text) counts[c] = counts.GetValueOrDefault(c) + 1;\nforeach (var pair in counts.OrderBy(p => p.Key)) Console.WriteLine($\"{pair.Key}:{pair.Value}\");",
        "a:3\nb:1\nn:2",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1153,
        "Sum of Array Elements",
        "در این درس «Sum of Array Elements» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["Sum of Array Elements: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "Sum of Array Elements: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\nusing System.Linq;\n\nint[] numbers = { 1, 2, 3, 4, 5 };\nConsole.WriteLine(numbers.Sum());",
        "15",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1154,
        "Find Array Average",
        "در این درس «Find Array Average» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["Find Array Average: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "Find Array Average: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\nusing System.Linq;\n\nint[] numbers = { 2, 4, 6 };\nConsole.WriteLine(numbers.Average());",
        "4",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1155,
        "Sort an Array",
        "در این درس «Sort an Array» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["Sort an Array: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "Sort an Array: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\n\nint[] numbers = { 5, 1, 4, 2 };\nArray.Sort(numbers);\nConsole.WriteLine(string.Join(\",\", numbers));",
        "1,2,4,5",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1156,
        "Find Minimum and Maximum",
        "در این درس «Find Minimum and Maximum» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["Find Minimum and Maximum: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "Find Minimum and Maximum: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\nusing System.Linq;\n\nint[] numbers = { 8, 3, 11, 5 };\nConsole.WriteLine($\"min={numbers.Min()} max={numbers.Max()}\");",
        "min=3 max=11",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1157,
        "Merge Two Arrays",
        "در این درس «Merge Two Arrays» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["Merge Two Arrays: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "Merge Two Arrays: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\nusing System.Linq;\n\nint[] a = { 1, 2 };\nint[] b = { 3, 4 };\nint[] merged = a.Concat(b).ToArray();\nConsole.WriteLine(string.Join(\",\", merged));",
        "1,2,3,4",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1158,
        "Remove Duplicates",
        "در این درس «Remove Duplicates» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["Remove Duplicates: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "Remove Duplicates: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "// Focus: Remove Duplicates\nusing System;\nusing System.Linq;\n\nint[] values = { 1, 2, 2, 3, 1 };\nConsole.WriteLine(string.Join(\",\", values.Distinct()));",
        "1,2,3",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1159,
        "Factorial Calculator",
        "در این درس «Factorial Calculator» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["Factorial Calculator: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "Factorial Calculator: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\n\nint n = 5, result = 1;\nfor (int i = 2; i <= n; i++) result *= i;\nConsole.WriteLine(result);",
        "120",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1160,
        "Fibonacci Sequence",
        "در این درس «Fibonacci Sequence» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["Fibonacci Sequence: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "Fibonacci Sequence: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\n\nint a = 0, b = 1;\nfor (int i = 0; i < 8; i++) { Console.Write(a + \" \"); (a, b) = (b, a + b); }",
        "0 1 1 2 3 5 8 13 ",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1161,
        "Greatest Common Divisor",
        "در این درس «Greatest Common Divisor» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["Greatest Common Divisor: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "Greatest Common Divisor: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\n\nstatic int Gcd(int a, int b) => b == 0 ? a : Gcd(b, a % b);\nConsole.WriteLine(Gcd(48, 18));",
        "6",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1162,
        "Prime Number Checker",
        "در این درس «Prime Number Checker» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["Prime Number Checker: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "Prime Number Checker: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\n\nstatic bool IsPrime(int n) { if (n < 2) return false; for (int i = 2; i * i <= n; i++) if (n % i == 0) return false; return true; }\nConsole.WriteLine($\"{IsPrime(29)} {IsPrime(30)}\");",
        "True False",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1163,
        "Loop Through a List",
        "در این درس «Loop Through a List» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["Loop Through a List: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "Loop Through a List: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\nusing System.Collections.Generic;\n\nvar names = new List<string> { \"Ali\", \"Sara\", \"Reza\" };\nforeach (var name in names) Console.WriteLine(name);",
        "Ali\nSara\nReza",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1164,
        "Loop Through a Dictionary",
        "در این درس «Loop Through a Dictionary» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["Loop Through a Dictionary: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "Loop Through a Dictionary: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\nusing System.Collections.Generic;\n\nvar ages = new Dictionary<string, int> { [\"Ali\"] = 20, [\"Sara\"] = 22 };\nforeach (var pair in ages) Console.WriteLine($\"{pair.Key}={pair.Value}\");",
        "Ali=20\nSara=22",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1165,
        "Console Calculator Project",
        "در این درس «Console Calculator Project» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["Console Calculator Project: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "Console Calculator Project: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\n\ndouble a = 12, b = 8;\nchar op = '+';\ndouble result = op switch { '+' => a + b, '-' => a - b, '*' => a * b, '/'=> b == 0 ? 0 : a / b, _ => double.NaN };\nConsole.WriteLine($\"{a} {op} {b} = {result}\");",
        "12 + 8 = 20",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1166,
        "Student Management System",
        "در این درس «Student Management System» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["Student Management System: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "Student Management System: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\nusing System.Collections.Generic;\nusing System.Linq;\n\nvar students = new List<Student> { new(1, \"Ali\", 18.5), new(2, \"Sara\", 19.2) };\nConsole.WriteLine(string.Join(\", \", students.Select(s => $\"{s.Name}:{s.Score}\")));\nrecord Student(int Id, string Name, double Score);",
        "Ali:18.5, Sara:19.2",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1167,
        "Contact Management System",
        "در این درس «Contact Management System» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["Contact Management System: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "Contact Management System: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\nusing System.Collections.Generic;\n\nvar contacts = new Dictionary<string, string> { [\"Ali\"] = \"09120000000\", [\"Sara\"] = \"09121111111\" };\ncontacts[\"Reza\"] = \"09122222222\";\nConsole.WriteLine($\"{contacts.Count} {contacts[\"Sara\"]}\");",
        "3 09121111111",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1168,
        "Inventory Management System",
        "در این درس «Inventory Management System» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["Inventory Management System: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "Inventory Management System: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\nusing System.Collections.Generic;\nusing System.Linq;\n\nvar stock = new Dictionary<string, int> { [\"Book\"] = 5, [\"Pen\"] = 10 };\nstock[\"Book\"] -= 2;\nConsole.WriteLine($\"Book={stock[\"Book\"]} total={stock.Values.Sum()}\");",
        "Book=3 total=13",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1169,
        "Library Management System",
        "در این درس «Library Management System» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["Library Management System: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "Library Management System: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\nusing System.Collections.Generic;\nusing System.Linq;\n\nvar books = new List<Book> { new(\"C#\", true), new(\"LINQ\", true) };\nbooks[0].Available = false;\nConsole.WriteLine($\"available={books.Count(b => b.Available)}\");\nclass Book { public string Title { get; } public bool Available { get; set; } public Book(string title, bool available) { Title = title; Available = available; } }",
        "available=1",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1170,
        "Expense Tracker",
        "در این درس «Expense Tracker» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["Expense Tracker: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "Expense Tracker: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\nusing System.Linq;\n\nvar expenses = new (string Category, decimal Amount)[] { (\"Food\", 20m), (\"Transport\", 10m), (\"Food\", 15m) };\nConsole.WriteLine($\"total={expenses.Sum(e => e.Amount)} food={expenses.Where(e => e.Category == \"Food\").Sum(e => e.Amount)}\");",
        "total=45 food=35",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1171,
        "File-Based Todo Application",
        "در این درس «File-Based Todo Application» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["File-Based Todo Application: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "File-Based Todo Application: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\nusing System.IO;\n\nstring path = Path.Combine(Path.GetTempPath(), \"csharp-todos.txt\");\nFile.WriteAllLines(path, new[] { \"Learn C#\", \"Build a project\" });\nvar todos = File.ReadAllLines(path);\nConsole.WriteLine($\"{todos.Length} todos: {todos[0]}\");\nFile.Delete(path);",
        "2 todos: Learn C#",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1172,
        "REST API Client",
        "در این درس «REST API Client» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["REST API Client: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "REST API Client: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\nusing System.Net;\nusing System.Net.Http;\nusing System.Text.Json;\n\nusing var client = new HttpClient();\nusing var request = new HttpRequestMessage(HttpMethod.Get, \"https://api.example.com/users/1\");\nusing var response = new HttpResponseMessage(System.Net.HttpStatusCode.OK) { Content = new StringContent(\"{\\\"name\\\":\\\"Ali\\\"}\") };\nvar text = await response.Content.ReadAsStringAsync();\nvar doc = JsonDocument.Parse(text);\nConsole.WriteLine($\"{request.Method} {response.StatusCode} {doc.RootElement.GetProperty(\"name\").GetString()}\");",
        "GET OK Ali",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1173,
        "ASP.NET Core Web API",
        "در این درس «ASP.NET Core Web API» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["ASP.NET Core Web API: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "ASP.NET Core Web API: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\n\n// Program.cs with Minimal API:\n// var builder = WebApplication.CreateBuilder(args);\n// var app = builder.Build();\n// app.MapGet(\"/api/products\", () => new[] { new { Id = 1, Name = \"Book\" } });\n// app.Run();\nConsole.WriteLine(\"GET /api/products -> 200 OK\");",
        "GET /api/products -> 200 OK",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1174,
        "Database-Driven Application",
        "در این درس «Database-Driven Application» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["Database-Driven Application: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "Database-Driven Application: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\nusing System.Data;\n\nvar table = new DataTable(\"Products\");\ntable.Columns.Add(\"Id\", typeof(int));\ntable.Columns.Add(\"Name\", typeof(string));\ntable.Rows.Add(1, \"Book\");\ntable.Rows.Add(2, \"Pen\");\nConsole.WriteLine($\"{table.Rows.Count} rows, first={table.Rows[0][\"Name\"]}\");",
        "2 rows, first=Book",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1175,
        "Desktop Application",
        "در این درس «Desktop Application» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["Desktop Application: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "Desktop Application: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\n\n// Desktop apps use WPF, WinForms, or .NET MAUI with event-driven UI events.\nvar state = new WindowState { Title = \"Demo\", IsOpen = true };\nConsole.WriteLine($\"{state.Title}:{state.IsOpen}\");\nclass WindowState { public string Title { get; set; } = \"\"; public bool IsOpen { get; set; } }",
        "Demo:True",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1176,
        "Cross-Platform Mobile Application",
        "در این درس «Cross-Platform Mobile Application» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["Cross-Platform Mobile Application: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "Cross-Platform Mobile Application: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\n\n// .NET MAUI shares C# and XAML across Android, iOS, macOS, and Windows.\n// Create with: dotnet new maui -n MyMobileApp\nConsole.WriteLine(\"One C# codebase for multiple mobile platforms.\");",
        "One C# codebase for multiple mobile platforms.",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1177,
        "C# Coding Challenges",
        "در این درس «C# Coding Challenges» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["C# Coding Challenges: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "C# Coding Challenges: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\n\nfor (int i = 1; i <= 5; i++) Console.Write(i % 15 == 0 ? \"FizzBuzz \" : i % 3 == 0 ? \"Fizz \" : i % 5 == 0 ? \"Buzz \" : i + \" \");",
        "1 2 Fizz 4 Buzz ",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1178,
        "C# Exercises",
        "در این درس «C# Exercises» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["C# Exercises: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "C# Exercises: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\nusing System.Linq;\n\nint[] numbers = { 1, 2, 3, 4, 5, 6 };\nConsole.WriteLine(numbers.Where(n => n % 2 == 0).Sum());",
        "12",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1179,
        "C# Quizzes",
        "در این درس «C# Quizzes» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["C# Quizzes: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "C# Quizzes: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\n\nstring question = \"What does Console.WriteLine do?\";\nstring answer = \"Writes a line to standard output.\";\nConsole.WriteLine($\"{question} -> {answer}\");",
        "What does Console.WriteLine do? -> Writes a line to standard output.",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1180,
        "C# Practice Problems",
        "در این درس «C# Practice Problems» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["C# Practice Problems: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "C# Practice Problems: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\nusing System.Linq;\n\nstring sentence = \"C# is fun and C# is powerful\";\nvar words = sentence.Split(' ');\nConsole.WriteLine(string.Join(\" \", words.Reverse()));",
        "powerful is C# and fun is C#",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1181,
        "W3Schools C# Tutorial",
        "در این درس «W3Schools C# Tutorial» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["W3Schools C# Tutorial: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "W3Schools C# Tutorial: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\n\nConsole.WriteLine(\"https://www.w3schools.com/cs/\");",
        "https://www.w3schools.com/cs/",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1182,
        "Microsoft Learn C# Documentation",
        "در این درس «Microsoft Learn C# Documentation» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["Microsoft Learn C# Documentation: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "Microsoft Learn C# Documentation: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\n\nConsole.WriteLine(\"https://learn.microsoft.com/dotnet/csharp/\");",
        "https://learn.microsoft.com/dotnet/csharp/",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1183,
        "C# Language Reference",
        "در این درس «C# Language Reference» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["C# Language Reference: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "C# Language Reference: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\n\nConsole.WriteLine(\"https://learn.microsoft.com/dotnet/csharp/language-reference/\");",
        "https://learn.microsoft.com/dotnet/csharp/language-reference/",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1184,
        ".NET API Browser",
        "در این درس «.NET API Browser» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        [".NET API Browser: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", ".NET API Browser: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\n\nConsole.WriteLine(\"https://learn.microsoft.com/dotnet/api/\");",
        "https://learn.microsoft.com/dotnet/api/",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1185,
        ".NET Documentation",
        "در این درس «.NET Documentation» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        [".NET Documentation: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", ".NET Documentation: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\n\nConsole.WriteLine(\"https://learn.microsoft.com/dotnet/\");",
        "https://learn.microsoft.com/dotnet/",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1186,
        "C# Language Specification",
        "در این درس «C# Language Specification» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["C# Language Specification: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "C# Language Specification: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "// Focus: C# Language Specification\nusing System;\n\n// The C# specification is the authoritative description of the language.\nConsole.WriteLine(\"Read the specification alongside Microsoft Learn docs.\");",
        "Read the specification alongside Microsoft Learn docs.",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1187,
        "NuGet Documentation",
        "در این درس «NuGet Documentation» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["NuGet Documentation: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "NuGet Documentation: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\n\nConsole.WriteLine(\"https://learn.microsoft.com/nuget/\");",
        "https://learn.microsoft.com/nuget/",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

    add(1188,
        "Roslyn Documentation",
        "در این درس «Roslyn Documentation» را بررسی می‌کنیم؛ مهارت حل مسئله از فهم مسئله تا طراحی الگوریتم، تست و پیاده‌سازی ادامه دارد.",
        ["Roslyn Documentation: مسئله را به مراحل کوچک تقسیم کنید و حالت‌های مرزی را در نظر بگیرید.", "Roslyn Documentation: تمرین‌های عملی و پروژه‌های واقعی مفاهیم را تثبیت می‌کنند.", "کاربرد عملی: با پروژه‌های کوچک شروع کنید و به معماری‌های بزرگ‌تر بروید."],
        "using System;\n\nConsole.WriteLine(\"https://learn.microsoft.com/dotnet/csharp/roslyn-sdk/\");",
        "https://learn.microsoft.com/dotnet/csharp/roslyn-sdk/",
        "مستندات رسمی Microsoft Learn و spec زبان را مرجع اصلی قرار دهید.",
        "csharp");

})();
