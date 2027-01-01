(function () {
    const add = jsGroup("14. JavaScript Functions");

    add(451,
        "Introduction to Functions",
        "این درس به موضوع «Introduction to Functions» در بخش توابع می‌پردازد. اعلان و بیان توابع، پارامترها، arrow functionها، closure، this و الگوهای تابعی مانند curry و debounce را می‌آموزید.",
        ["Introduction to Functions: تابع موردنظر را با ورودی مشخص تعریف و فراخوانی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Introduction to Functions: در آرو فانکشن‌ها به رفتار this و در بازگشتی‌ها به شرط توقف دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع کوچک، خالص و قابل تست بنویسید و چند بار صدا بزنید."],
        "function add(a, b) {\n  return a + b;\n}\nconsole.log(add(3, 4));\n// JavaScript lesson 451: Introduction to Functions",
        "خروجی نمونه:\n7\nنکته: خروجی مثال درس «Introduction to Functions» را با مفهوم آن مقایسه کنید.",
        "توابع کوچک با یک مسئولیت بنویسید؛ ورودی نامعتبر را بررسی کنید و برای closureها به چرخه عمر توجه کنید.",
        "javascript");

    add(452,
        "Function Declaration",
        "این درس به موضوع «Function Declaration» در بخش توابع می‌پردازد. اعلان و بیان توابع، پارامترها، arrow functionها، closure، this و الگوهای تابعی مانند curry و debounce را می‌آموزید.",
        ["Function Declaration: تابع موردنظر را با ورودی مشخص تعریف و فراخوانی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Function Declaration: در آرو فانکشن‌ها به رفتار this و در بازگشتی‌ها به شرط توقف دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع کوچک، خالص و قابل تست بنویسید و چند بار صدا بزنید."],
        "function add(a, b) {\n  return a + b;\n}\nconsole.log(add(3, 4));\n// JavaScript lesson 452: Function Declaration",
        "خروجی نمونه:\n7\nنکته: خروجی مثال درس «Function Declaration» را با مفهوم آن مقایسه کنید.",
        "توابع کوچک با یک مسئولیت بنویسید؛ ورودی نامعتبر را بررسی کنید و برای closureها به چرخه عمر توجه کنید.",
        "javascript");

    add(453,
        "Function Expression",
        "این درس به موضوع «Function Expression» در بخش توابع می‌پردازد. اعلان و بیان توابع، پارامترها، arrow functionها، closure، this و الگوهای تابعی مانند curry و debounce را می‌آموزید.",
        ["Function Expression: تابع موردنظر را با ورودی مشخص تعریف و فراخوانی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Function Expression: در آرو فانکشن‌ها به رفتار this و در بازگشتی‌ها به شرط توقف دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع کوچک، خالص و قابل تست بنویسید و چند بار صدا بزنید."],
        "const multiply = function (a, b) {\n  return a * b;\n};\nconsole.log(multiply(5, 6));\n// JavaScript lesson 453: Function Expression",
        "خروجی نمونه:\n30\nنکته: خروجی مثال درس «Function Expression» را با مفهوم آن مقایسه کنید.",
        "توابع کوچک با یک مسئولیت بنویسید؛ ورودی نامعتبر را بررسی کنید و برای closureها به چرخه عمر توجه کنید.",
        "javascript");

    add(454,
        "Anonymous Functions",
        "این درس به موضوع «Anonymous Functions» در بخش توابع می‌پردازد. اعلان و بیان توابع، پارامترها، arrow functionها، closure، this و الگوهای تابعی مانند curry و debounce را می‌آموزید.",
        ["Anonymous Functions: تابع موردنظر را با ورودی مشخص تعریف و فراخوانی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Anonymous Functions: در آرو فانکشن‌ها به رفتار this و در بازگشتی‌ها به شرط توقف دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع کوچک، خالص و قابل تست بنویسید و چند بار صدا بزنید."],
        "const values = [1, 2, 3];\nconst doubled = values.map(function (n) { return n * 2; });\nconsole.log(doubled);\n// JavaScript lesson 454: Anonymous Functions",
        "خروجی نمونه:\n[ 2, 4, 6 ]\nنکته: خروجی مثال درس «Anonymous Functions» را با مفهوم آن مقایسه کنید.",
        "توابع کوچک با یک مسئولیت بنویسید؛ ورودی نامعتبر را بررسی کنید و برای closureها به چرخه عمر توجه کنید.",
        "javascript");

    add(455,
        "Named Function Expressions",
        "این درس به موضوع «Named Function Expressions» در بخش توابع می‌پردازد. اعلان و بیان توابع، پارامترها، arrow functionها، closure، this و الگوهای تابعی مانند curry و debounce را می‌آموزید.",
        ["Named Function Expressions: تابع موردنظر را با ورودی مشخص تعریف و فراخوانی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Named Function Expressions: در آرو فانکشن‌ها به رفتار this و در بازگشتی‌ها به شرط توقف دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع کوچک، خالص و قابل تست بنویسید و چند بار صدا بزنید."],
        "function add(a, b) {\n  return a + b;\n}\nconsole.log(add(3, 4));\n// JavaScript lesson 455: Named Function Expressions",
        "خروجی نمونه:\n7\nنکته: خروجی مثال درس «Named Function Expressions» را با مفهوم آن مقایسه کنید.",
        "توابع کوچک با یک مسئولیت بنویسید؛ ورودی نامعتبر را بررسی کنید و برای closureها به چرخه عمر توجه کنید.",
        "javascript");

    add(456,
        "Function Parameters",
        "این درس به موضوع «Function Parameters» در بخش توابع می‌پردازد. اعلان و بیان توابع، پارامترها، arrow functionها، closure، this و الگوهای تابعی مانند curry و debounce را می‌آموزید.",
        ["Function Parameters: تابع موردنظر را با ورودی مشخص تعریف و فراخوانی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Function Parameters: در آرو فانکشن‌ها به رفتار this و در بازگشتی‌ها به شرط توقف دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع کوچک، خالص و قابل تست بنویسید و چند بار صدا بزنید."],
        "function greet(name, greeting) {\n  return greeting + ', ' + name + '!';\n}\nconsole.log(greet('Sara', 'Hello'));\n// JavaScript lesson 456: Function Parameters",
        "خروجی نمونه:\nHello, Sara!\nنکته: خروجی مثال درس «Function Parameters» را با مفهوم آن مقایسه کنید.",
        "توابع کوچک با یک مسئولیت بنویسید؛ ورودی نامعتبر را بررسی کنید و برای closureها به چرخه عمر توجه کنید.",
        "javascript");

    add(457,
        "Function Arguments",
        "این درس به موضوع «Function Arguments» در بخش توابع می‌پردازد. اعلان و بیان توابع، پارامترها، arrow functionها، closure، this و الگوهای تابعی مانند curry و debounce را می‌آموزید.",
        ["Function Arguments: تابع موردنظر را با ورودی مشخص تعریف و فراخوانی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Function Arguments: در آرو فانکشن‌ها به رفتار this و در بازگشتی‌ها به شرط توقف دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع کوچک، خالص و قابل تست بنویسید و چند بار صدا بزنید."],
        "function greet(name, greeting) {\n  return greeting + ', ' + name + '!';\n}\nconsole.log(greet('Sara', 'Hello'));\n// JavaScript lesson 457: Function Arguments",
        "خروجی نمونه:\nHello, Sara!\nنکته: خروجی مثال درس «Function Arguments» را با مفهوم آن مقایسه کنید.",
        "توابع کوچک با یک مسئولیت بنویسید؛ ورودی نامعتبر را بررسی کنید و برای closureها به چرخه عمر توجه کنید.",
        "javascript");

    add(458,
        "Default Parameters",
        "این درس به موضوع «Default Parameters» در بخش توابع می‌پردازد. اعلان و بیان توابع، پارامترها، arrow functionها، closure، this و الگوهای تابعی مانند curry و debounce را می‌آموزید.",
        ["Default Parameters: تابع موردنظر را با ورودی مشخص تعریف و فراخوانی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Default Parameters: در آرو فانکشن‌ها به رفتار this و در بازگشتی‌ها به شرط توقف دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع کوچک، خالص و قابل تست بنویسید و چند بار صدا بزنید."],
        "function createUser(name, role = 'user') {\n  return { name, role };\n}\nconsole.log(createUser('Ali'));\nconsole.log(createUser('Sara', 'admin'));\n// JavaScript lesson 458: Default Parameters",
        "خروجی نمونه:\n{ name: 'Ali', role: 'user' }\n{ name: 'Sara', role: 'admin' }\nنکته: خروجی مثال درس «Default Parameters» را با مفهوم آن مقایسه کنید.",
        "توابع کوچک با یک مسئولیت بنویسید؛ ورودی نامعتبر را بررسی کنید و برای closureها به چرخه عمر توجه کنید.",
        "javascript");

    add(459,
        "Rest Parameters",
        "این درس به موضوع «Rest Parameters» در بخش توابع می‌پردازد. اعلان و بیان توابع، پارامترها، arrow functionها، closure، this و الگوهای تابعی مانند curry و debounce را می‌آموزید.",
        ["Rest Parameters: تابع موردنظر را با ورودی مشخص تعریف و فراخوانی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Rest Parameters: در آرو فانکشن‌ها به رفتار this و در بازگشتی‌ها به شرط توقف دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع کوچک، خالص و قابل تست بنویسید و چند بار صدا بزنید."],
        "function total(...numbers) {\n  return numbers.reduce((sum, n) => sum + n, 0);\n}\nconsole.log(total(1, 2, 3, 4));\n// JavaScript lesson 459: Rest Parameters",
        "خروجی نمونه:\n10\nنکته: خروجی مثال درس «Rest Parameters» را با مفهوم آن مقایسه کنید.",
        "توابع کوچک با یک مسئولیت بنویسید؛ ورودی نامعتبر را بررسی کنید و برای closureها به چرخه عمر توجه کنید.",
        "javascript");

    add(460,
        "Return Statement",
        "این درس به موضوع «Return Statement» در بخش توابع می‌پردازد. اعلان و بیان توابع، پارامترها، arrow functionها، closure، this و الگوهای تابعی مانند curry و debounce را می‌آموزید.",
        ["Return Statement: تابع موردنظر را با ورودی مشخص تعریف و فراخوانی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Return Statement: در آرو فانکشن‌ها به رفتار this و در بازگشتی‌ها به شرط توقف دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع کوچک، خالص و قابل تست بنویسید و چند بار صدا بزنید."],
        "function square(x) {\n  return x * x;\n  console.log('unreachable');\n}\nconsole.log(square(6));\n// JavaScript lesson 460: Return Statement",
        "خروجی نمونه:\n36\nنکته: خروجی مثال درس «Return Statement» را با مفهوم آن مقایسه کنید.",
        "توابع کوچک با یک مسئولیت بنویسید؛ ورودی نامعتبر را بررسی کنید و برای closureها به چرخه عمر توجه کنید.",
        "javascript");

    add(461,
        "Function Invocation",
        "این درس به موضوع «Function Invocation» در بخش توابع می‌پردازد. اعلان و بیان توابع، پارامترها، arrow functionها، closure، this و الگوهای تابعی مانند curry و debounce را می‌آموزید.",
        ["Function Invocation: تابع موردنظر را با ورودی مشخص تعریف و فراخوانی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Function Invocation: در آرو فانکشن‌ها به رفتار this و در بازگشتی‌ها به شرط توقف دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع کوچک، خالص و قابل تست بنویسید و چند بار صدا بزنید."],
        "function add(a, b) {\n  return a + b;\n}\nconsole.log(add(3, 4));\n// JavaScript lesson 461: Function Invocation",
        "خروجی نمونه:\n7\nنکته: خروجی مثال درس «Function Invocation» را با مفهوم آن مقایسه کنید.",
        "توابع کوچک با یک مسئولیت بنویسید؛ ورودی نامعتبر را بررسی کنید و برای closureها به چرخه عمر توجه کنید.",
        "javascript");

    add(462,
        "Function Expressions",
        "این درس به موضوع «Function Expressions» در بخش توابع می‌پردازد. اعلان و بیان توابع، پارامترها، arrow functionها، closure، this و الگوهای تابعی مانند curry و debounce را می‌آموزید.",
        ["Function Expressions: تابع موردنظر را با ورودی مشخص تعریف و فراخوانی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Function Expressions: در آرو فانکشن‌ها به رفتار this و در بازگشتی‌ها به شرط توقف دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع کوچک، خالص و قابل تست بنویسید و چند بار صدا بزنید."],
        "function add(a, b) {\n  return a + b;\n}\nconsole.log(add(3, 4));\n// JavaScript lesson 462: Function Expressions",
        "خروجی نمونه:\n7\nنکته: خروجی مثال درس «Function Expressions» را با مفهوم آن مقایسه کنید.",
        "توابع کوچک با یک مسئولیت بنویسید؛ ورودی نامعتبر را بررسی کنید و برای closureها به چرخه عمر توجه کنید.",
        "javascript");

    add(463,
        "Arrow Functions",
        "این درس به موضوع «Arrow Functions» در بخش توابع می‌پردازد. اعلان و بیان توابع، پارامترها، arrow functionها، closure، this و الگوهای تابعی مانند curry و debounce را می‌آموزید.",
        ["Arrow Functions: تابع موردنظر را با ورودی مشخص تعریف و فراخوانی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Arrow Functions: در آرو فانکشن‌ها به رفتار this و در بازگشتی‌ها به شرط توقف دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع کوچک، خالص و قابل تست بنویسید و چند بار صدا بزنید."],
        "const add = (a, b) => a + b;\nconst square = x => x * x;\nconst create = (name) => ({ name });\nconsole.log(add(2, 3), square(5), create('Sara'));\n// JavaScript lesson 463: Arrow Functions",
        "خروجی نمونه:\n5 25 { name: 'Sara' }\nنکته: خروجی مثال درس «Arrow Functions» را با مفهوم آن مقایسه کنید.",
        "توابع کوچک با یک مسئولیت بنویسید؛ ورودی نامعتبر را بررسی کنید و برای closureها به چرخه عمر توجه کنید.",
        "javascript");

    add(464,
        "Arrow Function Syntax",
        "این درس به موضوع «Arrow Function Syntax» در بخش توابع می‌پردازد. اعلان و بیان توابع، پارامترها، arrow functionها، closure، this و الگوهای تابعی مانند curry و debounce را می‌آموزید.",
        ["Arrow Function Syntax: تابع موردنظر را با ورودی مشخص تعریف و فراخوانی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Arrow Function Syntax: در آرو فانکشن‌ها به رفتار this و در بازگشتی‌ها به شرط توقف دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع کوچک، خالص و قابل تست بنویسید و چند بار صدا بزنید."],
        "const add = (a, b) => a + b;\nconst square = x => x * x;\nconst create = (name) => ({ name });\nconsole.log(add(2, 3), square(5), create('Sara'));\n// JavaScript lesson 464: Arrow Function Syntax",
        "خروجی نمونه:\n5 25 { name: 'Sara' }\nنکته: خروجی مثال درس «Arrow Function Syntax» را با مفهوم آن مقایسه کنید.",
        "توابع کوچک با یک مسئولیت بنویسید؛ ورودی نامعتبر را بررسی کنید و برای closureها به چرخه عمر توجه کنید.",
        "javascript");

    add(465,
        "Arrow Function Parameters",
        "این درس به موضوع «Arrow Function Parameters» در بخش توابع می‌پردازد. اعلان و بیان توابع، پارامترها، arrow functionها، closure، this و الگوهای تابعی مانند curry و debounce را می‌آموزید.",
        ["Arrow Function Parameters: تابع موردنظر را با ورودی مشخص تعریف و فراخوانی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Arrow Function Parameters: در آرو فانکشن‌ها به رفتار this و در بازگشتی‌ها به شرط توقف دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع کوچک، خالص و قابل تست بنویسید و چند بار صدا بزنید."],
        "function greet(name, greeting) {\n  return greeting + ', ' + name + '!';\n}\nconsole.log(greet('Sara', 'Hello'));\n// JavaScript lesson 465: Arrow Function Parameters",
        "خروجی نمونه:\nHello, Sara!\nنکته: خروجی مثال درس «Arrow Function Parameters» را با مفهوم آن مقایسه کنید.",
        "توابع کوچک با یک مسئولیت بنویسید؛ ورودی نامعتبر را بررسی کنید و برای closureها به چرخه عمر توجه کنید.",
        "javascript");

    add(466,
        "Arrow Function Return Values",
        "این درس به موضوع «Arrow Function Return Values» در بخش توابع می‌پردازد. اعلان و بیان توابع، پارامترها، arrow functionها، closure، this و الگوهای تابعی مانند curry و debounce را می‌آموزید.",
        ["Arrow Function Return Values: تابع موردنظر را با ورودی مشخص تعریف و فراخوانی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Arrow Function Return Values: در آرو فانکشن‌ها به رفتار this و در بازگشتی‌ها به شرط توقف دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع کوچک، خالص و قابل تست بنویسید و چند بار صدا بزنید."],
        "const add = (a, b) => a + b;\nconst square = x => x * x;\nconst create = (name) => ({ name });\nconsole.log(add(2, 3), square(5), create('Sara'));\n// JavaScript lesson 466: Arrow Function Return Values",
        "خروجی نمونه:\n5 25 { name: 'Sara' }\nنکته: خروجی مثال درس «Arrow Function Return Values» را با مفهوم آن مقایسه کنید.",
        "توابع کوچک با یک مسئولیت بنویسید؛ ورودی نامعتبر را بررسی کنید و برای closureها به چرخه عمر توجه کنید.",
        "javascript");

    add(467,
        "Arrow Functions vs Regular Functions",
        "این درس به موضوع «Arrow Functions vs Regular Functions» در بخش توابع می‌پردازد. اعلان و بیان توابع، پارامترها، arrow functionها، closure، this و الگوهای تابعی مانند curry و debounce را می‌آموزید.",
        ["Arrow Functions vs Regular Functions: تابع موردنظر را با ورودی مشخص تعریف و فراخوانی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Arrow Functions vs Regular Functions: در آرو فانکشن‌ها به رفتار this و در بازگشتی‌ها به شرط توقف دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع کوچک، خالص و قابل تست بنویسید و چند بار صدا بزنید."],
        "const add = (a, b) => a + b;\nconst square = x => x * x;\nconst create = (name) => ({ name });\nconsole.log(add(2, 3), square(5), create('Sara'));\n// JavaScript lesson 467: Arrow Functions vs Regular Functions",
        "خروجی نمونه:\n5 25 { name: 'Sara' }\nنکته: خروجی مثال درس «Arrow Functions vs Regular Functions» را با مفهوم آن مقایسه کنید.",
        "توابع کوچک با یک مسئولیت بنویسید؛ ورودی نامعتبر را بررسی کنید و برای closureها به چرخه عمر توجه کنید.",
        "javascript");

    add(468,
        "Function Scope",
        "این درس به موضوع «Function Scope» در بخش توابع می‌پردازد. اعلان و بیان توابع، پارامترها، arrow functionها، closure، this و الگوهای تابعی مانند curry و debounce را می‌آموزید.",
        ["Function Scope: تابع موردنظر را با ورودی مشخص تعریف و فراخوانی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Function Scope: در آرو فانکشن‌ها به رفتار this و در بازگشتی‌ها به شرط توقف دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع کوچک، خالص و قابل تست بنویسید و چند بار صدا بزنید."],
        "const globalName = 'global';\nfunction show() {\n  const localName = 'local';\n  console.log(globalName, localName);\n}\nshow();\n// JavaScript lesson 468: Function Scope",
        "خروجی نمونه:\nglobal local\nنکته: خروجی مثال درس «Function Scope» را با مفهوم آن مقایسه کنید.",
        "توابع کوچک با یک مسئولیت بنویسید؛ ورودی نامعتبر را بررسی کنید و برای closureها به چرخه عمر توجه کنید.",
        "javascript");

    add(469,
        "Function Hoisting",
        "این درس به موضوع «Function Hoisting» در بخش توابع می‌پردازد. اعلان و بیان توابع، پارامترها، arrow functionها، closure، this و الگوهای تابعی مانند curry و debounce را می‌آموزید.",
        ["Function Hoisting: تابع موردنظر را با ورودی مشخص تعریف و فراخوانی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Function Hoisting: در آرو فانکشن‌ها به رفتار this و در بازگشتی‌ها به شرط توقف دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع کوچک، خالص و قابل تست بنویسید و چند بار صدا بزنید."],
        "console.log(add(2, 3));\nfunction add(a, b) { return a + b; }\nconsole.log(typeof subtract);\nconst subtract = (a, b) => a - b;\n// JavaScript lesson 469: Function Hoisting",
        "خروجی نمونه:\n5\nundefined\nنکته: خروجی مثال درس «Function Hoisting» را با مفهوم آن مقایسه کنید.",
        "توابع کوچک با یک مسئولیت بنویسید؛ ورودی نامعتبر را بررسی کنید و برای closureها به چرخه عمر توجه کنید.",
        "javascript");

    add(470,
        "Function Recursion",
        "این درس به موضوع «Function Recursion» در بخش توابع می‌پردازد. اعلان و بیان توابع، پارامترها، arrow functionها، closure، this و الگوهای تابعی مانند curry و debounce را می‌آموزید.",
        ["Function Recursion: تابع موردنظر را با ورودی مشخص تعریف و فراخوانی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Function Recursion: در آرو فانکشن‌ها به رفتار this و در بازگشتی‌ها به شرط توقف دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع کوچک، خالص و قابل تست بنویسید و چند بار صدا بزنید."],
        "function countdown(n) {\n  if (n === 0) return 'done';\n  console.log(n);\n  return countdown(n - 1);\n}\nconsole.log(countdown(3));\n// JavaScript lesson 470: Function Recursion",
        "خروجی نمونه:\n3\n2\n1\ndone\nنکته: خروجی مثال درس «Function Recursion» را با مفهوم آن مقایسه کنید.",
        "توابع کوچک با یک مسئولیت بنویسید؛ ورودی نامعتبر را بررسی کنید و برای closureها به چرخه عمر توجه کنید.",
        "javascript");

    add(471,
        "Nested Functions",
        "این درس به موضوع «Nested Functions» در بخش توابع می‌پردازد. اعلان و بیان توابع، پارامترها، arrow functionها، closure، this و الگوهای تابعی مانند curry و debounce را می‌آموزید.",
        ["Nested Functions: تابع موردنظر را با ورودی مشخص تعریف و فراخوانی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Nested Functions: در آرو فانکشن‌ها به رفتار this و در بازگشتی‌ها به شرط توقف دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع کوچک، خالص و قابل تست بنویسید و چند بار صدا بزنید."],
        "function outer() {\n  const message = 'hello';\n  function inner() {\n    return message.toUpperCase();\n  }\n  return inner();\n}\nconsole.log(outer());\n// JavaScript lesson 471: Nested Functions",
        "خروجی نمونه:\nHELLO\nنکته: خروجی مثال درس «Nested Functions» را با مفهوم آن مقایسه کنید.",
        "توابع کوچک با یک مسئولیت بنویسید؛ ورودی نامعتبر را بررسی کنید و برای closureها به چرخه عمر توجه کنید.",
        "javascript");

    add(472,
        "Callback Functions",
        "این درس به موضوع «Callback Functions» در بخش توابع می‌پردازد. اعلان و بیان توابع، پارامترها، arrow functionها، closure، this و الگوهای تابعی مانند curry و debounce را می‌آموزید.",
        ["Callback Functions: تابع موردنظر را با ورودی مشخص تعریف و فراخوانی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Callback Functions: در آرو فانکشن‌ها به رفتار this و در بازگشتی‌ها به شرط توقف دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع کوچک، خالص و قابل تست بنویسید و چند بار صدا بزنید."],
        "function process(value, callback) {\n  return callback(value);\n}\nconsole.log(process(5, n => n * 10));\n// JavaScript lesson 472: Callback Functions",
        "خروجی نمونه:\n50\nنکته: خروجی مثال درس «Callback Functions» را با مفهوم آن مقایسه کنید.",
        "توابع کوچک با یک مسئولیت بنویسید؛ ورودی نامعتبر را بررسی کنید و برای closureها به چرخه عمر توجه کنید.",
        "javascript");

    add(473,
        "Higher-Order Functions",
        "این درس به موضوع «Higher-Order Functions» در بخش توابع می‌پردازد. اعلان و بیان توابع، پارامترها، arrow functionها، closure، this و الگوهای تابعی مانند curry و debounce را می‌آموزید.",
        ["Higher-Order Functions: تابع موردنظر را با ورودی مشخص تعریف و فراخوانی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Higher-Order Functions: در آرو فانکشن‌ها به رفتار this و در بازگشتی‌ها به شرط توقف دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع کوچک، خالص و قابل تست بنویسید و چند بار صدا بزنید."],
        "function applyTwice(fn, value) {\n  return fn(fn(value));\n}\nconsole.log(applyTwice(x => x + 3, 1));\nconsole.log([1, 2, 3].map(n => n * n));\n// JavaScript lesson 473: Higher-Order Functions",
        "خروجی نمونه:\n7\n[ 1, 4, 9 ]\nنکته: خروجی مثال درس «Higher-Order Functions» را با مفهوم آن مقایسه کنید.",
        "توابع کوچک با یک مسئولیت بنویسید؛ ورودی نامعتبر را بررسی کنید و برای closureها به چرخه عمر توجه کنید.",
        "javascript");

    add(474,
        "First-Class Functions",
        "این درس به موضوع «First-Class Functions» در بخش توابع می‌پردازد. اعلان و بیان توابع، پارامترها، arrow functionها، closure، this و الگوهای تابعی مانند curry و debounce را می‌آموزید.",
        ["First-Class Functions: تابع موردنظر را با ورودی مشخص تعریف و فراخوانی کنید. در قالب مثال درس جاری تمرین می‌شود.", "First-Class Functions: در آرو فانکشن‌ها به رفتار this و در بازگشتی‌ها به شرط توقف دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع کوچک، خالص و قابل تست بنویسید و چند بار صدا بزنید."],
        "function sayHi() { return 'hi'; }\nconst alias = sayHi;\nconst list = [sayHi];\nconsole.log(alias(), list[0]());\n// JavaScript lesson 474: First-Class Functions",
        "خروجی نمونه:\nhi hi\nنکته: خروجی مثال درس «First-Class Functions» را با مفهوم آن مقایسه کنید.",
        "توابع کوچک با یک مسئولیت بنویسید؛ ورودی نامعتبر را بررسی کنید و برای closureها به چرخه عمر توجه کنید.",
        "javascript");

    add(475,
        "Pure Functions",
        "این درس به موضوع «Pure Functions» در بخش توابع می‌پردازد. اعلان و بیان توابع، پارامترها، arrow functionها، closure، this و الگوهای تابعی مانند curry و debounce را می‌آموزید.",
        ["Pure Functions: تابع موردنظر را با ورودی مشخص تعریف و فراخوانی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Pure Functions: در آرو فانکشن‌ها به رفتار this و در بازگشتی‌ها به شرط توقف دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع کوچک، خالص و قابل تست بنویسید و چند بار صدا بزنید."],
        "function add(a, b) {\n  return a + b;\n}\nconsole.log(add(2, 3), add(2, 3));\n// JavaScript lesson 475: Pure Functions",
        "خروجی نمونه:\n5 5\nنکته: خروجی مثال درس «Pure Functions» را با مفهوم آن مقایسه کنید.",
        "توابع کوچک با یک مسئولیت بنویسید؛ ورودی نامعتبر را بررسی کنید و برای closureها به چرخه عمر توجه کنید.",
        "javascript");

    add(476,
        "Impure Functions",
        "این درس به موضوع «Impure Functions» در بخش توابع می‌پردازد. اعلان و بیان توابع، پارامترها، arrow functionها، closure، this و الگوهای تابعی مانند curry و debounce را می‌آموزید.",
        ["Impure Functions: تابع موردنظر را با ورودی مشخص تعریف و فراخوانی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Impure Functions: در آرو فانکشن‌ها به رفتار this و در بازگشتی‌ها به شرط توقف دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع کوچک، خالص و قابل تست بنویسید و چند بار صدا بزنید."],
        "function add(a, b) {\n  return a + b;\n}\nconsole.log(add(2, 3), add(2, 3));\n// JavaScript lesson 476: Impure Functions",
        "خروجی نمونه:\n5 5\nنکته: خروجی مثال درس «Impure Functions» را با مفهوم آن مقایسه کنید.",
        "توابع کوچک با یک مسئولیت بنویسید؛ ورودی نامعتبر را بررسی کنید و برای closureها به چرخه عمر توجه کنید.",
        "javascript");

    add(477,
        "Immediately Invoked Function Expressions",
        "این درس به موضوع «Immediately Invoked Function Expressions» در بخش توابع می‌پردازد. اعلان و بیان توابع، پارامترها، arrow functionها، closure، this و الگوهای تابعی مانند curry و debounce را می‌آموزید.",
        ["Immediately Invoked Function Expressions: تابع موردنظر را با ورودی مشخص تعریف و فراخوانی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Immediately Invoked Function Expressions: در آرو فانکشن‌ها به رفتار this و در بازگشتی‌ها به شرط توقف دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع کوچک، خالص و قابل تست بنویسید و چند بار صدا بزنید."],
        "function add(a, b) {\n  return a + b;\n}\nconsole.log(add(3, 4));\n// JavaScript lesson 477: Immediately Invoked Function Expressions",
        "خروجی نمونه:\n7\nنکته: خروجی مثال درس «Immediately Invoked Function Expressions» را با مفهوم آن مقایسه کنید.",
        "توابع کوچک با یک مسئولیت بنویسید؛ ورودی نامعتبر را بررسی کنید و برای closureها به چرخه عمر توجه کنید.",
        "javascript");

    add(478,
        "IIFE",
        "این درس به موضوع «IIFE» در بخش توابع می‌پردازد. اعلان و بیان توابع، پارامترها، arrow functionها، closure، this و الگوهای تابعی مانند curry و debounce را می‌آموزید.",
        ["IIFE: تابع موردنظر را با ورودی مشخص تعریف و فراخوانی کنید. در قالب مثال درس جاری تمرین می‌شود.", "IIFE: در آرو فانکشن‌ها به رفتار this و در بازگشتی‌ها به شرط توقف دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع کوچک، خالص و قابل تست بنویسید و چند بار صدا بزنید."],
        "const result = (function () {\n  const privateValue = 'hidden';\n  return privateValue.length;\n})();\nconsole.log(result);\n// JavaScript lesson 478: IIFE",
        "خروجی نمونه:\n6\nنکته: خروجی مثال درس «IIFE» را با مفهوم آن مقایسه کنید.",
        "توابع کوچک با یک مسئولیت بنویسید؛ ورودی نامعتبر را بررسی کنید و برای closureها به چرخه عمر توجه کنید.",
        "javascript");

    add(479,
        "Function Closures",
        "این درس به موضوع «Function Closures» در بخش توابع می‌پردازد. اعلان و بیان توابع، پارامترها، arrow functionها، closure، this و الگوهای تابعی مانند curry و debounce را می‌آموزید.",
        ["Function Closures: تابع موردنظر را با ورودی مشخص تعریف و فراخوانی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Function Closures: در آرو فانکشن‌ها به رفتار this و در بازگشتی‌ها به شرط توقف دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع کوچک، خالص و قابل تست بنویسید و چند بار صدا بزنید."],
        "function makeCounter() {\n  let count = 0;\n  return () => ++count;\n}\nconst counter = makeCounter();\nconsole.log(counter(), counter(), counter());\n// JavaScript lesson 479: Function Closures",
        "خروجی نمونه:\n1 2 3\nنکته: خروجی مثال درس «Function Closures» را با مفهوم آن مقایسه کنید.",
        "توابع کوچک با یک مسئولیت بنویسید؛ ورودی نامعتبر را بررسی کنید و برای closureها به چرخه عمر توجه کنید.",
        "javascript");

    add(480,
        "Lexical Environment",
        "این درس به موضوع «Lexical Environment» در بخش توابع می‌پردازد. اعلان و بیان توابع، پارامترها، arrow functionها، closure، this و الگوهای تابعی مانند curry و debounce را می‌آموزید.",
        ["Lexical Environment: تابع موردنظر را با ورودی مشخص تعریف و فراخوانی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Lexical Environment: در آرو فانکشن‌ها به رفتار this و در بازگشتی‌ها به شرط توقف دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع کوچک، خالص و قابل تست بنویسید و چند بار صدا بزنید."],
        "function outer() {\n  const x = 'lexical';\n  function inner() { return x; }\n  return inner();\n}\nconsole.log(outer());\n// JavaScript lesson 480: Lexical Environment",
        "خروجی نمونه:\nlexical\nنکته: خروجی مثال درس «Lexical Environment» را با مفهوم آن مقایسه کنید.",
        "توابع کوچک با یک مسئولیت بنویسید؛ ورودی نامعتبر را بررسی کنید و برای closureها به چرخه عمر توجه کنید.",
        "javascript");

    add(481,
        "Lexical Scope",
        "این درس به موضوع «Lexical Scope» در بخش توابع می‌پردازد. اعلان و بیان توابع، پارامترها، arrow functionها، closure، this و الگوهای تابعی مانند curry و debounce را می‌آموزید.",
        ["Lexical Scope: تابع موردنظر را با ورودی مشخص تعریف و فراخوانی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Lexical Scope: در آرو فانکشن‌ها به رفتار this و در بازگشتی‌ها به شرط توقف دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع کوچک، خالص و قابل تست بنویسید و چند بار صدا بزنید."],
        "function outer() {\n  const x = 'lexical';\n  function inner() { return x; }\n  return inner();\n}\nconsole.log(outer());\n// JavaScript lesson 481: Lexical Scope",
        "خروجی نمونه:\nlexical\nنکته: خروجی مثال درس «Lexical Scope» را با مفهوم آن مقایسه کنید.",
        "توابع کوچک با یک مسئولیت بنویسید؛ ورودی نامعتبر را بررسی کنید و برای closureها به چرخه عمر توجه کنید.",
        "javascript");

    add(482,
        "Function Context",
        "این درس به موضوع «Function Context» در بخش توابع می‌پردازد. اعلان و بیان توابع، پارامترها، arrow functionها، closure، this و الگوهای تابعی مانند curry و debounce را می‌آموزید.",
        ["Function Context: تابع موردنظر را با ورودی مشخص تعریف و فراخوانی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Function Context: در آرو فانکشن‌ها به رفتار this و در بازگشتی‌ها به شرط توقف دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع کوچک، خالص و قابل تست بنویسید و چند بار صدا بزنید."],
        "const obj = {\n  name: 'Box',\n  show() { return this.name; }\n};\nconsole.log(obj.show());\nconst fn = obj.show;\nconsole.log(fn.call({ name: 'Other' }));\n// JavaScript lesson 482: Function Context",
        "خروجی نمونه:\nBox\nOther\nنکته: خروجی مثال درس «Function Context» را با مفهوم آن مقایسه کنید.",
        "توابع کوچک با یک مسئولیت بنویسید؛ ورودی نامعتبر را بررسی کنید و برای closureها به چرخه عمر توجه کنید.",
        "javascript");

    add(483,
        "this Keyword",
        "این درس به موضوع «this Keyword» در بخش توابع می‌پردازد. اعلان و بیان توابع، پارامترها، arrow functionها، closure، this و الگوهای تابعی مانند curry و debounce را می‌آموزید.",
        ["this Keyword: تابع موردنظر را با ورودی مشخص تعریف و فراخوانی کنید. در قالب مثال درس جاری تمرین می‌شود.", "this Keyword: در آرو فانکشن‌ها به رفتار this و در بازگشتی‌ها به شرط توقف دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع کوچک، خالص و قابل تست بنویسید و چند بار صدا بزنید."],
        "const person = {\n  name: 'Sara',\n  greet() { return 'Hi, ' + this.name; }\n};\nconsole.log(person.greet());\n// JavaScript lesson 483: this Keyword",
        "خروجی نمونه:\nHi, Sara\nنکته: خروجی مثال درس «this Keyword» را با مفهوم آن مقایسه کنید.",
        "توابع کوچک با یک مسئولیت بنویسید؛ ورودی نامعتبر را بررسی کنید و برای closureها به چرخه عمر توجه کنید.",
        "javascript");

    add(484,
        "call()",
        "این درس به موضوع «call()» در بخش توابع می‌پردازد. اعلان و بیان توابع، پارامترها، arrow functionها، closure، this و الگوهای تابعی مانند curry و debounce را می‌آموزید.",
        ["call(): تابع موردنظر را با ورودی مشخص تعریف و فراخوانی کنید. در قالب مثال درس جاری تمرین می‌شود.", "call(): در آرو فانکشن‌ها به رفتار this و در بازگشتی‌ها به شرط توقف دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع کوچک، خالص و قابل تست بنویسید و چند بار صدا بزنید."],
        "function greet(greeting) {\n  return greeting + ', ' + this.name;\n}\nconsole.log(greet.call({ name: 'Ali' }, 'Hello'));\n// JavaScript lesson 484: call()",
        "خروجی نمونه:\nHello, Ali\nنکته: خروجی مثال درس «call()» را با مفهوم آن مقایسه کنید.",
        "توابع کوچک با یک مسئولیت بنویسید؛ ورودی نامعتبر را بررسی کنید و برای closureها به چرخه عمر توجه کنید.",
        "javascript");

    add(485,
        "apply()",
        "این درس به موضوع «apply()» در بخش توابع می‌پردازد. اعلان و بیان توابع، پارامترها، arrow functionها، closure، this و الگوهای تابعی مانند curry و debounce را می‌آموزید.",
        ["apply(): تابع موردنظر را با ورودی مشخص تعریف و فراخوانی کنید. در قالب مثال درس جاری تمرین می‌شود.", "apply(): در آرو فانکشن‌ها به رفتار this و در بازگشتی‌ها به شرط توقف دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع کوچک، خالص و قابل تست بنویسید و چند بار صدا بزنید."],
        "function total(...nums) { return nums.reduce((a, b) => a + b, 0); }\nconsole.log(Math.max.apply(null, [4, 9, 2]));\nconsole.log(total.apply(null, [1, 2, 3]));\n// JavaScript lesson 485: apply()",
        "خروجی نمونه:\n9\n6\nنکته: خروجی مثال درس «apply()» را با مفهوم آن مقایسه کنید.",
        "توابع کوچک با یک مسئولیت بنویسید؛ ورودی نامعتبر را بررسی کنید و برای closureها به چرخه عمر توجه کنید.",
        "javascript");

    add(486,
        "bind()",
        "این درس به موضوع «bind()» در بخش توابع می‌پردازد. اعلان و بیان توابع، پارامترها، arrow functionها، closure، this و الگوهای تابعی مانند curry و debounce را می‌آموزید.",
        ["bind(): تابع موردنظر را با ورودی مشخص تعریف و فراخوانی کنید. در قالب مثال درس جاری تمرین می‌شود.", "bind(): در آرو فانکشن‌ها به رفتار this و در بازگشتی‌ها به شرط توقف دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع کوچک، خالص و قابل تست بنویسید و چند بار صدا بزنید."],
        "function greet() { return 'Hello, ' + this.name; }\nconst bound = greet.bind({ name: 'Sara' });\nconsole.log(bound());\n// JavaScript lesson 486: bind()",
        "خروجی نمونه:\nHello, Sara\nنکته: خروجی مثال درس «bind()» را با مفهوم آن مقایسه کنید.",
        "توابع کوچک با یک مسئولیت بنویسید؛ ورودی نامعتبر را بررسی کنید و برای closureها به چرخه عمر توجه کنید.",
        "javascript");

    add(487,
        "Function Borrowing",
        "این درس به موضوع «Function Borrowing» در بخش توابع می‌پردازد. اعلان و بیان توابع، پارامترها، arrow functionها، closure، this و الگوهای تابعی مانند curry و debounce را می‌آموزید.",
        ["Function Borrowing: تابع موردنظر را با ورودی مشخص تعریف و فراخوانی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Function Borrowing: در آرو فانکشن‌ها به رفتار this و در بازگشتی‌ها به شرط توقف دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع کوچک، خالص و قابل تست بنویسید و چند بار صدا بزنید."],
        "const user = { name: 'Sara' };\nconst getName = function () { return this.name; };\nconsole.log(getName.call(user));\nconsole.log(getName.bind({ name: 'Ali' })());\n// JavaScript lesson 487: Function Borrowing",
        "خروجی نمونه:\nSara\nAli\nنکته: خروجی مثال درس «Function Borrowing» را با مفهوم آن مقایسه کنید.",
        "توابع کوچک با یک مسئولیت بنویسید؛ ورودی نامعتبر را بررسی کنید و برای closureها به چرخه عمر توجه کنید.",
        "javascript");

    add(488,
        "Function Arguments Object",
        "این درس به موضوع «Function Arguments Object» در بخش توابع می‌پردازد. اعلان و بیان توابع، پارامترها، arrow functionها، closure، this و الگوهای تابعی مانند curry و debounce را می‌آموزید.",
        ["Function Arguments Object: تابع موردنظر را با ورودی مشخص تعریف و فراخوانی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Function Arguments Object: در آرو فانکشن‌ها به رفتار this و در بازگشتی‌ها به شرط توقف دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع کوچک، خالص و قابل تست بنویسید و چند بار صدا بزنید."],
        "function greet(name, greeting) {\n  return greeting + ', ' + name + '!';\n}\nconsole.log(greet('Sara', 'Hello'));\n// JavaScript lesson 488: Function Arguments Object",
        "خروجی نمونه:\nHello, Sara!\nنکته: خروجی مثال درس «Function Arguments Object» را با مفهوم آن مقایسه کنید.",
        "توابع کوچک با یک مسئولیت بنویسید؛ ورودی نامعتبر را بررسی کنید و برای closureها به چرخه عمر توجه کنید.",
        "javascript");

    add(489,
        "Function Length Property",
        "این درس به موضوع «Function Length Property» در بخش توابع می‌پردازد. اعلان و بیان توابع، پارامترها، arrow functionها، closure، this و الگوهای تابعی مانند curry و debounce را می‌آموزید.",
        ["Function Length Property: تابع موردنظر را با ورودی مشخص تعریف و فراخوانی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Function Length Property: در آرو فانکشن‌ها به رفتار this و در بازگشتی‌ها به شرط توقف دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع کوچک، خالص و قابل تست بنویسید و چند بار صدا بزنید."],
        "function a(x, y, z) {}\nfunction b(x, y = 1) {}\nconsole.log(a.length, b.length);\n// JavaScript lesson 489: Function Length Property",
        "خروجی نمونه:\n3 1\nنکته: خروجی مثال درس «Function Length Property» را با مفهوم آن مقایسه کنید.",
        "توابع کوچک با یک مسئولیت بنویسید؛ ورودی نامعتبر را بررسی کنید و برای closureها به چرخه عمر توجه کنید.",
        "javascript");

    add(490,
        "Function Name Property",
        "این درس به موضوع «Function Name Property» در بخش توابع می‌پردازد. اعلان و بیان توابع، پارامترها، arrow functionها، closure، this و الگوهای تابعی مانند curry و debounce را می‌آموزید.",
        ["Function Name Property: تابع موردنظر را با ورودی مشخص تعریف و فراخوانی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Function Name Property: در آرو فانکشن‌ها به رفتار this و در بازگشتی‌ها به شرط توقف دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع کوچک، خالص و قابل تست بنویسید و چند بار صدا بزنید."],
        "function declared() {}\nconst expr = function named() {};\nconsole.log(declared.name, expr.name);\n// JavaScript lesson 490: Function Name Property",
        "خروجی نمونه:\ndeclared named\nنکته: خروجی مثال درس «Function Name Property» را با مفهوم آن مقایسه کنید.",
        "توابع کوچک با یک مسئولیت بنویسید؛ ورودی نامعتبر را بررسی کنید و برای closureها به چرخه عمر توجه کنید.",
        "javascript");

    add(491,
        "Function Constructor",
        "این درس به موضوع «Function Constructor» در بخش توابع می‌پردازد. اعلان و بیان توابع، پارامترها، arrow functionها، closure، this و الگوهای تابعی مانند curry و debounce را می‌آموزید.",
        ["Function Constructor: تابع موردنظر را با ورودی مشخص تعریف و فراخوانی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Function Constructor: در آرو فانکشن‌ها به رفتار this و در بازگشتی‌ها به شرط توقف دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع کوچک، خالص و قابل تست بنویسید و چند بار صدا بزنید."],
        "const add = new Function('a', 'b', 'return a + b;');\nconsole.log(add(4, 5));\n// JavaScript lesson 491: Function Constructor",
        "خروجی نمونه:\n9\nنکته: خروجی مثال درس «Function Constructor» را با مفهوم آن مقایسه کنید.",
        "توابع کوچک با یک مسئولیت بنویسید؛ ورودی نامعتبر را بررسی کنید و برای closureها به چرخه عمر توجه کنید.",
        "javascript");

    add(492,
        "Function Composition",
        "این درس به موضوع «Function Composition» در بخش توابع می‌پردازد. اعلان و بیان توابع، پارامترها، arrow functionها، closure، this و الگوهای تابعی مانند curry و debounce را می‌آموزید.",
        ["Function Composition: تابع موردنظر را با ورودی مشخص تعریف و فراخوانی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Function Composition: در آرو فانکشن‌ها به رفتار this و در بازگشتی‌ها به شرط توقف دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع کوچک، خالص و قابل تست بنویسید و چند بار صدا بزنید."],
        "const add1 = x => x + 1;\nconst double = x => x * 2;\nconst compose = (f, g) => x => f(g(x));\nconsole.log(compose(add1, double)(3));\n// JavaScript lesson 492: Function Composition",
        "خروجی نمونه:\n7\nنکته: خروجی مثال درس «Function Composition» را با مفهوم آن مقایسه کنید.",
        "توابع کوچک با یک مسئولیت بنویسید؛ ورودی نامعتبر را بررسی کنید و برای closureها به چرخه عمر توجه کنید.",
        "javascript");

    add(493,
        "Partial Application",
        "این درس به موضوع «Partial Application» در بخش توابع می‌پردازد. اعلان و بیان توابع، پارامترها، arrow functionها، closure، this و الگوهای تابعی مانند curry و debounce را می‌آموزید.",
        ["Partial Application: تابع موردنظر را با ورودی مشخص تعریف و فراخوانی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Partial Application: در آرو فانکشن‌ها به رفتار this و در بازگشتی‌ها به شرط توقف دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع کوچک، خالص و قابل تست بنویسید و چند بار صدا بزنید."],
        "function multiply(a, b) { return a * b; }\nfunction partial(fn, a) { return b => fn(a, b); }\nconst double = partial(multiply, 2);\nconsole.log(double(8));\n// JavaScript lesson 493: Partial Application",
        "خروجی نمونه:\n16\nنکته: خروجی مثال درس «Partial Application» را با مفهوم آن مقایسه کنید.",
        "توابع کوچک با یک مسئولیت بنویسید؛ ورودی نامعتبر را بررسی کنید و برای closureها به چرخه عمر توجه کنید.",
        "javascript");

    add(494,
        "Currying",
        "این درس به موضوع «Currying» در بخش توابع می‌پردازد. اعلان و بیان توابع، پارامترها، arrow functionها، closure، this و الگوهای تابعی مانند curry و debounce را می‌آموزید.",
        ["Currying: تابع موردنظر را با ورودی مشخص تعریف و فراخوانی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Currying: در آرو فانکشن‌ها به رفتار this و در بازگشتی‌ها به شرط توقف دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع کوچک، خالص و قابل تست بنویسید و چند بار صدا بزنید."],
        "const add = a => b => c => a + b + c;\nconsole.log(add(1)(2)(3));\n// JavaScript lesson 494: Currying",
        "خروجی نمونه:\n6\nنکته: خروجی مثال درس «Currying» را با مفهوم آن مقایسه کنید.",
        "توابع کوچک با یک مسئولیت بنویسید؛ ورودی نامعتبر را بررسی کنید و برای closureها به چرخه عمر توجه کنید.",
        "javascript");

    add(495,
        "Memoization",
        "این درس به موضوع «Memoization» در بخش توابع می‌پردازد. اعلان و بیان توابع، پارامترها، arrow functionها، closure، this و الگوهای تابعی مانند curry و debounce را می‌آموزید.",
        ["Memoization: تابع موردنظر را با ورودی مشخص تعریف و فراخوانی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Memoization: در آرو فانکشن‌ها به رفتار this و در بازگشتی‌ها به شرط توقف دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع کوچک، خالص و قابل تست بنویسید و چند بار صدا بزنید."],
        "const cache = new Map();\nfunction fib(n) {\n  if (n <= 1) return n;\n  if (cache.has(n)) return cache.get(n);\n  const value = fib(n - 1) + fib(n - 2);\n  cache.set(n, value);\n  return value;\n}\nconsole.log(fib(10));\n// JavaScript lesson 495: Memoization",
        "خروجی نمونه:\n55\nنکته: خروجی مثال درس «Memoization» را با مفهوم آن مقایسه کنید.",
        "توابع کوچک با یک مسئولیت بنویسید؛ ورودی نامعتبر را بررسی کنید و برای closureها به چرخه عمر توجه کنید.",
        "javascript");

    add(496,
        "Debouncing",
        "این درس به موضوع «Debouncing» در بخش توابع می‌پردازد. اعلان و بیان توابع، پارامترها، arrow functionها، closure، this و الگوهای تابعی مانند curry و debounce را می‌آموزید.",
        ["Debouncing: تابع موردنظر را با ورودی مشخص تعریف و فراخوانی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Debouncing: در آرو فانکشن‌ها به رفتار this و در بازگشتی‌ها به شرط توقف دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع کوچک، خالص و قابل تست بنویسید و چند بار صدا بزنید."],
        "function debounce(fn, delay) {\n  let timer;\n  return (...args) => {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn(...args), delay);\n  };\n}\nconst log = debounce(msg => console.log(msg), 100);\nlog('first');\nlog('second');\n// JavaScript lesson 496: Debouncing",
        "خروجی نمونه:\nsecond\nنکته: فقط آخرین فراخوانی پس از توقف رویداد اجرا می‌شود.",
        "توابع کوچک با یک مسئولیت بنویسید؛ ورودی نامعتبر را بررسی کنید و برای closureها به چرخه عمر توجه کنید.",
        "javascript");

    add(497,
        "Throttling",
        "این درس به موضوع «Throttling» در بخش توابع می‌پردازد. اعلان و بیان توابع، پارامترها، arrow functionها، closure، this و الگوهای تابعی مانند curry و debounce را می‌آموزید.",
        ["Throttling: تابع موردنظر را با ورودی مشخص تعریف و فراخوانی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Throttling: در آرو فانکشن‌ها به رفتار this و در بازگشتی‌ها به شرط توقف دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع کوچک، خالص و قابل تست بنویسید و چند بار صدا بزنید."],
        "function throttle(fn, limit) {\n  let waiting = false;\n  return (...args) => {\n    if (waiting) return;\n    fn(...args);\n    waiting = true;\n    setTimeout(() => { waiting = false; }, limit);\n  };\n}\nconst tick = throttle(() => console.log('tick'), 200);\ntick();\ntick();\n// JavaScript lesson 497: Throttling",
        "خروجی نمونه:\ntick\nنکته: خروجی مثال درس «Throttling» را با مفهوم آن مقایسه کنید.",
        "توابع کوچک با یک مسئولیت بنویسید؛ ورودی نامعتبر را بررسی کنید و برای closureها به چرخه عمر توجه کنید.",
        "javascript");

    add(498,
        "Function Overloading Patterns",
        "این درس به موضوع «Function Overloading Patterns» در بخش توابع می‌پردازد. اعلان و بیان توابع، پارامترها، arrow functionها، closure، this و الگوهای تابعی مانند curry و debounce را می‌آموزید.",
        ["Function Overloading Patterns: تابع موردنظر را با ورودی مشخص تعریف و فراخوانی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Function Overloading Patterns: در آرو فانکشن‌ها به رفتار this و در بازگشتی‌ها به شرط توقف دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع کوچک، خالص و قابل تست بنویسید و چند بار صدا بزنید."],
        "function format(value) {\n  if (typeof value === 'number') return value.toFixed(2);\n  if (typeof value === 'string') return value.toUpperCase();\n  return String(value);\n}\nconsole.log(format(3.5));\nconsole.log(format('js'));\n// JavaScript lesson 498: Function Overloading Patterns",
        "خروجی نمونه:\n3.50\nJS\nنکته: خروجی مثال درس «Function Overloading Patterns» را با مفهوم آن مقایسه کنید.",
        "توابع کوچک با یک مسئولیت بنویسید؛ ورودی نامعتبر را بررسی کنید و برای closureها به چرخه عمر توجه کنید.",
        "javascript");

    add(499,
        "Tail Call Optimization",
        "این درس به موضوع «Tail Call Optimization» در بخش توابع می‌پردازد. اعلان و بیان توابع، پارامترها، arrow functionها، closure، this و الگوهای تابعی مانند curry و debounce را می‌آموزید.",
        ["Tail Call Optimization: تابع موردنظر را با ورودی مشخص تعریف و فراخوانی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Tail Call Optimization: در آرو فانکشن‌ها به رفتار this و در بازگشتی‌ها به شرط توقف دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع کوچک، خالص و قابل تست بنویسید و چند بار صدا بزنید."],
        "function countDown(n, acc = 0) {\n  if (n === 0) return acc;\n  return countDown(n - 1, acc + n);\n}\nconsole.log(countDown(1000));\n// JavaScript lesson 499: Tail Call Optimization",
        "خروجی نمونه:\n500500\nنکته: بهینه‌سازی فراخوانی دنباله در همه موتورها تضمین نشده است؛ برای امنیت از حلقه استفاده کنید.",
        "توابع کوچک با یک مسئولیت بنویسید؛ ورودی نامعتبر را بررسی کنید و برای closureها به چرخه عمر توجه کنید.",
        "javascript");

    add(500,
        "Function Execution Context",
        "این درس به موضوع «Function Execution Context» در بخش توابع می‌پردازد. اعلان و بیان توابع، پارامترها، arrow functionها، closure، this و الگوهای تابعی مانند curry و debounce را می‌آموزید.",
        ["Function Execution Context: تابع موردنظر را با ورودی مشخص تعریف و فراخوانی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Function Execution Context: در آرو فانکشن‌ها به رفتار this و در بازگشتی‌ها به شرط توقف دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع کوچک، خالص و قابل تست بنویسید و چند بار صدا بزنید."],
        "function outer() {\n  const a = 1;\n  function inner() {\n    return a + 1;\n  }\n  return inner();\n}\nconsole.log(outer());\n// JavaScript lesson 500: Function Execution Context",
        "خروجی نمونه:\n2\nنکته: خروجی مثال درس «Function Execution Context» را با مفهوم آن مقایسه کنید.",
        "توابع کوچک با یک مسئولیت بنویسید؛ ورودی نامعتبر را بررسی کنید و برای closureها به چرخه عمر توجه کنید.",
        "javascript");

})();
