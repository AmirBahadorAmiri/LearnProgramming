(function () {
    const add = jsGroup("05. JavaScript Variables");

    add(81,
        "What are Variables?",
        "این درس به موضوع «What are Variables?» در بخش متغیرها می‌پردازد. تعریف و مقداردهی متغیرها با var، let و const، قواعد نام‌گذاری، انواع دامنه و رفتار hoisting را بررسی می‌کنید.",
        ["What are Variables?: متغیر موردنظر را در جای درست و با کلمه کلیدی مناسب تعریف کنید. در قالب مثال درس جاری تمرین می‌شود.", "What are Variables?: تفاوت var، let و const را در دامنه و مقداردهی در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه با let و const بنویسید و خطای تغییر مقدار const را ببینید."],
        "let score = 10;\nconst playerName = 'Sara';\nscore = 15;\nconsole.log(playerName + ' has ' + score + ' points');\n// JavaScript lesson 81: What are Variables?",
        "خروجی نمونه:\nSara has 15 points\nنکته: خروجی مثال درس «What are Variables?» را با مفهوم آن مقایسه کنید.",
        "در کد مدرن به‌طور پیش‌فرض از const و در صورت نیاز به تغییر از let استفاده کنید.",
        "javascript");

    add(82,
        "Variable Declaration",
        "این درس به موضوع «Variable Declaration» در بخش متغیرها می‌پردازد. تعریف و مقداردهی متغیرها با var، let و const، قواعد نام‌گذاری، انواع دامنه و رفتار hoisting را بررسی می‌کنید.",
        ["Variable Declaration: متغیر موردنظر را در جای درست و با کلمه کلیدی مناسب تعریف کنید. در قالب مثال درس جاری تمرین می‌شود.", "Variable Declaration: تفاوت var، let و const را در دامنه و مقداردهی در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه با let و const بنویسید و خطای تغییر مقدار const را ببینید."],
        "var city = 'Tehran';\nvar year = 2026;\nconsole.log(city, year);\n// JavaScript lesson 82: Variable Declaration",
        "خروجی نمونه:\nTehran 2026\nنکته: خروجی مثال درس «Variable Declaration» را با مفهوم آن مقایسه کنید.",
        "در کد مدرن به‌طور پیش‌فرض از const و در صورت نیاز به تغییر از let استفاده کنید.",
        "javascript");

    add(83,
        "var Keyword",
        "این درس به موضوع «var Keyword» در بخش متغیرها می‌پردازد. تعریف و مقداردهی متغیرها با var، let و const، قواعد نام‌گذاری، انواع دامنه و رفتار hoisting را بررسی می‌کنید.",
        ["var Keyword: متغیر موردنظر را در جای درست و با کلمه کلیدی مناسب تعریف کنید. در قالب مثال درس جاری تمرین می‌شود.", "var Keyword: تفاوت var، let و const را در دامنه و مقداردهی در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه با let و const بنویسید و خطای تغییر مقدار const را ببینید."],
        "var city = 'Tehran';\nvar year = 2026;\nconsole.log(city, year);\n// JavaScript lesson 83: var Keyword",
        "خروجی نمونه:\nTehran 2026\nنکته: خروجی مثال درس «var Keyword» را با مفهوم آن مقایسه کنید.",
        "در کد مدرن به‌طور پیش‌فرض از const و در صورت نیاز به تغییر از let استفاده کنید.",
        "javascript");

    add(84,
        "let Keyword",
        "این درس به موضوع «let Keyword» در بخش متغیرها می‌پردازد. تعریف و مقداردهی متغیرها با var، let و const، قواعد نام‌گذاری، انواع دامنه و رفتار hoisting را بررسی می‌کنید.",
        ["let Keyword: متغیر موردنظر را در جای درست و با کلمه کلیدی مناسب تعریف کنید. در قالب مثال درس جاری تمرین می‌شود.", "let Keyword: تفاوت var، let و const را در دامنه و مقداردهی در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه با let و const بنویسید و خطای تغییر مقدار const را ببینید."],
        "let count = 1;\ncount = 2;\nconsole.log('count =', count);\n// JavaScript lesson 84: let Keyword",
        "خروجی نمونه:\ncount = 2\nنکته: خروجی مثال درس «let Keyword» را با مفهوم آن مقایسه کنید.",
        "در کد مدرن به‌طور پیش‌فرض از const و در صورت نیاز به تغییر از let استفاده کنید.",
        "javascript");

    add(85,
        "const Keyword",
        "این درس به موضوع «const Keyword» در بخش متغیرها می‌پردازد. تعریف و مقداردهی متغیرها با var، let و const، قواعد نام‌گذاری، انواع دامنه و رفتار hoisting را بررسی می‌کنید.",
        ["const Keyword: متغیر موردنظر را در جای درست و با کلمه کلیدی مناسب تعریف کنید. در قالب مثال درس جاری تمرین می‌شود.", "const Keyword: تفاوت var، let و const را در دامنه و مقداردهی در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه با let و const بنویسید و خطای تغییر مقدار const را ببینید."],
        "const PI = 3.14159;\nconsole.log('PI =', PI);\ntry {\n  PI = 3;\n} catch (error) {\n  console.log(error.name + ': ' + error.message);\n}\n// JavaScript lesson 85: const Keyword",
        "خروجی نمونه:\nPI = 3.14159\nTypeError: Assignment to constant variable.\nنکته: خروجی مثال درس «const Keyword» را با مفهوم آن مقایسه کنید.",
        "در کد مدرن به‌طور پیش‌فرض از const و در صورت نیاز به تغییر از let استفاده کنید.",
        "javascript");

    add(86,
        "var vs let vs const",
        "این درس به موضوع «var vs let vs const» در بخش متغیرها می‌پردازد. تعریف و مقداردهی متغیرها با var، let و const، قواعد نام‌گذاری، انواع دامنه و رفتار hoisting را بررسی می‌کنید.",
        ["var vs let vs const: متغیر موردنظر را در جای درست و با کلمه کلیدی مناسب تعریف کنید. در قالب مثال درس جاری تمرین می‌شود.", "var vs let vs const: تفاوت var، let و const را در دامنه و مقداردهی در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه با let و const بنویسید و خطای تغییر مقدار const را ببینید."],
        "var a = 'var is function-scoped';\nlet b = 'let is block-scoped';\nconst c = 'const cannot be reassigned';\nif (true) {\n  var a = 'changed';\n  let b = 'inner';\n  console.log('block:', b);\n}\nconsole.log('outside:', a, b, c);\n// JavaScript lesson 86: var vs let vs const",
        "خروجی نمونه:\nblock: inner\noutside: changed let is block-scoped const cannot be reassigned\nنکته: خروجی مثال درس «var vs let vs const» را با مفهوم آن مقایسه کنید.",
        "در کد مدرن به‌طور پیش‌فرض از const و در صورت نیاز به تغییر از let استفاده کنید.",
        "javascript");

    add(87,
        "Variable Initialization",
        "این درس به موضوع «Variable Initialization» در بخش متغیرها می‌پردازد. تعریف و مقداردهی متغیرها با var، let و const، قواعد نام‌گذاری، انواع دامنه و رفتار hoisting را بررسی می‌کنید.",
        ["Variable Initialization: متغیر موردنظر را در جای درست و با کلمه کلیدی مناسب تعریف کنید. در قالب مثال درس جاری تمرین می‌شود.", "Variable Initialization: تفاوت var، let و const را در دامنه و مقداردهی در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه با let و const بنویسید و خطای تغییر مقدار const را ببینید."],
        "let counter;\ncounter = 0;\ncounter = counter + 1;\nconsole.log('counter =', counter);\n// JavaScript lesson 87: Variable Initialization",
        "خروجی نمونه:\ncounter = 1\nنکته: خروجی مثال درس «Variable Initialization» را با مفهوم آن مقایسه کنید.",
        "در کد مدرن به‌طور پیش‌فرض از const و در صورت نیاز به تغییر از let استفاده کنید.",
        "javascript");

    add(88,
        "Variable Reassignment",
        "این درس به موضوع «Variable Reassignment» در بخش متغیرها می‌پردازد. تعریف و مقداردهی متغیرها با var، let و const، قواعد نام‌گذاری، انواع دامنه و رفتار hoisting را بررسی می‌کنید.",
        ["Variable Reassignment: متغیر موردنظر را در جای درست و با کلمه کلیدی مناسب تعریف کنید. در قالب مثال درس جاری تمرین می‌شود.", "Variable Reassignment: تفاوت var، let و const را در دامنه و مقداردهی در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه با let و const بنویسید و خطای تغییر مقدار const را ببینید."],
        "let counter;\ncounter = 0;\ncounter = counter + 1;\nconsole.log('counter =', counter);\n// JavaScript lesson 88: Variable Reassignment",
        "خروجی نمونه:\ncounter = 1\nنکته: خروجی مثال درس «Variable Reassignment» را با مفهوم آن مقایسه کنید.",
        "در کد مدرن به‌طور پیش‌فرض از const و در صورت نیاز به تغییر از let استفاده کنید.",
        "javascript");

    add(89,
        "Variable Redeclaration",
        "این درس به موضوع «Variable Redeclaration» در بخش متغیرها می‌پردازد. تعریف و مقداردهی متغیرها با var، let و const، قواعد نام‌گذاری، انواع دامنه و رفتار hoisting را بررسی می‌کنید.",
        ["Variable Redeclaration: متغیر موردنظر را در جای درست و با کلمه کلیدی مناسب تعریف کنید. در قالب مثال درس جاری تمرین می‌شود.", "Variable Redeclaration: تفاوت var، let و const را در دامنه و مقداردهی در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه با let و const بنویسید و خطای تغییر مقدار const را ببینید."],
        "var value = 1;\nvar value = 2;\nconsole.log('var redeclaration:', value);\ntry {\n  // let does not allow redeclaration in the same scope\n  new Function('let x = 1; let x = 2;');\n} catch (error) {\n  console.log(error.name);\n}\n// JavaScript lesson 89: Variable Redeclaration",
        "خروجی نمونه:\nvar redeclaration: 2\nSyntaxError\nنکته: خروجی مثال درس «Variable Redeclaration» را با مفهوم آن مقایسه کنید.",
        "در کد مدرن به‌طور پیش‌فرض از const و در صورت نیاز به تغییر از let استفاده کنید.",
        "javascript");

    add(90,
        "Multiple Variable Declarations",
        "این درس به موضوع «Multiple Variable Declarations» در بخش متغیرها می‌پردازد. تعریف و مقداردهی متغیرها با var، let و const، قواعد نام‌گذاری، انواع دامنه و رفتار hoisting را بررسی می‌کنید.",
        ["Multiple Variable Declarations: متغیر موردنظر را در جای درست و با کلمه کلیدی مناسب تعریف کنید. در قالب مثال درس جاری تمرین می‌شود.", "Multiple Variable Declarations: تفاوت var، let و const را در دامنه و مقداردهی در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه با let و const بنویسید و خطای تغییر مقدار const را ببینید."],
        "var city = 'Tehran';\nvar year = 2026;\nconsole.log(city, year);\n// JavaScript lesson 90: Multiple Variable Declarations",
        "خروجی نمونه:\nTehran 2026\nنکته: خروجی مثال درس «Multiple Variable Declarations» را با مفهوم آن مقایسه کنید.",
        "در کد مدرن به‌طور پیش‌فرض از const و در صورت نیاز به تغییر از let استفاده کنید.",
        "javascript");

    add(91,
        "Variable Naming Rules",
        "این درس به موضوع «Variable Naming Rules» در بخش متغیرها می‌پردازد. تعریف و مقداردهی متغیرها با var، let و const، قواعد نام‌گذاری، انواع دامنه و رفتار hoisting را بررسی می‌کنید.",
        ["Variable Naming Rules: متغیر موردنظر را در جای درست و با کلمه کلیدی مناسب تعریف کنید. در قالب مثال درس جاری تمرین می‌شود.", "Variable Naming Rules: تفاوت var، let و const را در دامنه و مقداردهی در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه با let و const بنویسید و خطای تغییر مقدار const را ببینید."],
        "const firstName = 'Sara';\nconst _privateValue = 42;\nconst $price = 99;\nconst MAX_USERS = 100;\nconsole.log(firstName, _privateValue, $price, MAX_USERS);\n// JavaScript lesson 91: Variable Naming Rules",
        "خروجی نمونه:\nSara 42 99 100\nنکته: خروجی مثال درس «Variable Naming Rules» را با مفهوم آن مقایسه کنید.",
        "در کد مدرن به‌طور پیش‌فرض از const و در صورت نیاز به تغییر از let استفاده کنید.",
        "javascript");

    add(92,
        "Variable Naming Conventions",
        "این درس به موضوع «Variable Naming Conventions» در بخش متغیرها می‌پردازد. تعریف و مقداردهی متغیرها با var، let و const، قواعد نام‌گذاری، انواع دامنه و رفتار hoisting را بررسی می‌کنید.",
        ["Variable Naming Conventions: متغیر موردنظر را در جای درست و با کلمه کلیدی مناسب تعریف کنید. در قالب مثال درس جاری تمرین می‌شود.", "Variable Naming Conventions: تفاوت var، let و const را در دامنه و مقداردهی در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه با let و const بنویسید و خطای تغییر مقدار const را ببینید."],
        "const firstName = 'Sara';\nconst _privateValue = 42;\nconst $price = 99;\nconst MAX_USERS = 100;\nconsole.log(firstName, _privateValue, $price, MAX_USERS);\n// JavaScript lesson 92: Variable Naming Conventions",
        "خروجی نمونه:\nSara 42 99 100\nنکته: خروجی مثال درس «Variable Naming Conventions» را با مفهوم آن مقایسه کنید.",
        "در کد مدرن به‌طور پیش‌فرض از const و در صورت نیاز به تغییر از let استفاده کنید.",
        "javascript");

    add(93,
        "Constants",
        "این درس به موضوع «Constants» در بخش متغیرها می‌پردازد. تعریف و مقداردهی متغیرها با var، let و const، قواعد نام‌گذاری، انواع دامنه و رفتار hoisting را بررسی می‌کنید.",
        ["Constants: متغیر موردنظر را در جای درست و با کلمه کلیدی مناسب تعریف کنید. در قالب مثال درس جاری تمرین می‌شود.", "Constants: تفاوت var، let و const را در دامنه و مقداردهی در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه با let و const بنویسید و خطای تغییر مقدار const را ببینید."],
        "const PI = 3.14159;\nconsole.log('PI =', PI);\ntry {\n  PI = 3;\n} catch (error) {\n  console.log(error.name + ': ' + error.message);\n}\n// JavaScript lesson 93: Constants",
        "خروجی نمونه:\nPI = 3.14159\nTypeError: Assignment to constant variable.\nنکته: خروجی مثال درس «Constants» را با مفهوم آن مقایسه کنید.",
        "در کد مدرن به‌طور پیش‌فرض از const و در صورت نیاز به تغییر از let استفاده کنید.",
        "javascript");

    add(94,
        "Global Variables",
        "این درس به موضوع «Global Variables» در بخش متغیرها می‌پردازد. تعریف و مقداردهی متغیرها با var، let و const، قواعد نام‌گذاری، انواع دامنه و رفتار hoisting را بررسی می‌کنید.",
        ["Global Variables: متغیر موردنظر را در جای درست و با کلمه کلیدی مناسب تعریف کنید. در قالب مثال درس جاری تمرین می‌شود.", "Global Variables: تفاوت var، let و const را در دامنه و مقداردهی در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه با let و const بنویسید و خطای تغییر مقدار const را ببینید."],
        "const globalValue = 'available everywhere in this script';\nfunction readGlobal() {\n  return globalValue;\n}\nconsole.log(readGlobal());\n// JavaScript lesson 94: Global Variables",
        "خروجی نمونه:\navailable everywhere in this script\nنکته: خروجی مثال درس «Global Variables» را با مفهوم آن مقایسه کنید.",
        "در کد مدرن به‌طور پیش‌فرض از const و در صورت نیاز به تغییر از let استفاده کنید.",
        "javascript");

    add(95,
        "Local Variables",
        "این درس به موضوع «Local Variables» در بخش متغیرها می‌پردازد. تعریف و مقداردهی متغیرها با var، let و const، قواعد نام‌گذاری، انواع دامنه و رفتار hoisting را بررسی می‌کنید.",
        ["Local Variables: متغیر موردنظر را در جای درست و با کلمه کلیدی مناسب تعریف کنید. در قالب مثال درس جاری تمرین می‌شود.", "Local Variables: تفاوت var، let و const را در دامنه و مقداردهی در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه با let و const بنویسید و خطای تغییر مقدار const را ببینید."],
        "function greetUser() {\n  const message = 'Hello from local scope';\n  console.log(message);\n}\ngreetUser();\nconsole.log(typeof message);\n// JavaScript lesson 95: Local Variables",
        "خروجی نمونه:\nHello from local scope\nundefined\nنکته: خروجی مثال درس «Local Variables» را با مفهوم آن مقایسه کنید.",
        "در کد مدرن به‌طور پیش‌فرض از const و در صورت نیاز به تغییر از let استفاده کنید.",
        "javascript");

    add(96,
        "Block-Scoped Variables",
        "این درس به موضوع «Block-Scoped Variables» در بخش متغیرها می‌پردازد. تعریف و مقداردهی متغیرها با var، let و const، قواعد نام‌گذاری، انواع دامنه و رفتار hoisting را بررسی می‌کنید.",
        ["Block-Scoped Variables: متغیر موردنظر را در جای درست و با کلمه کلیدی مناسب تعریف کنید. در قالب مثال درس جاری تمرین می‌شود.", "Block-Scoped Variables: تفاوت var، let و const را در دامنه و مقداردهی در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه با let و const بنویسید و خطای تغییر مقدار const را ببینید."],
        "let outer = 'outside';\n{\n  let outer = 'inside';\n  console.log(outer);\n}\nconsole.log(outer);\n// JavaScript lesson 96: Block-Scoped Variables",
        "خروجی نمونه:\ninside\noutside\nنکته: خروجی مثال درس «Block-Scoped Variables» را با مفهوم آن مقایسه کنید.",
        "در کد مدرن به‌طور پیش‌فرض از const و در صورت نیاز به تغییر از let استفاده کنید.",
        "javascript");

    add(97,
        "Function-Scoped Variables",
        "این درس به موضوع «Function-Scoped Variables» در بخش متغیرها می‌پردازد. تعریف و مقداردهی متغیرها با var، let و const، قواعد نام‌گذاری، انواع دامنه و رفتار hoisting را بررسی می‌کنید.",
        ["Function-Scoped Variables: متغیر موردنظر را در جای درست و با کلمه کلیدی مناسب تعریف کنید. در قالب مثال درس جاری تمرین می‌شود.", "Function-Scoped Variables: تفاوت var، let و const را در دامنه و مقداردهی در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه با let و const بنویسید و خطای تغییر مقدار const را ببینید."],
        "function demo() {\n  if (true) {\n    var value = 'function scoped';\n  }\n  console.log(value);\n}\ndemo();\n// JavaScript lesson 97: Function-Scoped Variables",
        "خروجی نمونه:\nfunction scoped\nنکته: خروجی مثال درس «Function-Scoped Variables» را با مفهوم آن مقایسه کنید.",
        "در کد مدرن به‌طور پیش‌فرض از const و در صورت نیاز به تغییر از let استفاده کنید.",
        "javascript");

    add(98,
        "Variable Scope",
        "این درس به موضوع «Variable Scope» در بخش متغیرها می‌پردازد. تعریف و مقداردهی متغیرها با var، let و const، قواعد نام‌گذاری، انواع دامنه و رفتار hoisting را بررسی می‌کنید.",
        ["Variable Scope: متغیر موردنظر را در جای درست و با کلمه کلیدی مناسب تعریف کنید. در قالب مثال درس جاری تمرین می‌شود.", "Variable Scope: تفاوت var، let و const را در دامنه و مقداردهی در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه با let و const بنویسید و خطای تغییر مقدار const را ببینید."],
        "const appName = 'Scope Demo';\nfunction showScope() {\n  const localValue = 10;\n  console.log(appName, localValue);\n}\nshowScope();\n// JavaScript lesson 98: Variable Scope",
        "خروجی نمونه:\nScope Demo 10\nنکته: خروجی مثال درس «Variable Scope» را با مفهوم آن مقایسه کنید.",
        "در کد مدرن به‌طور پیش‌فرض از const و در صورت نیاز به تغییر از let استفاده کنید.",
        "javascript");

    add(99,
        "Temporal Dead Zone",
        "این درس به موضوع «Temporal Dead Zone» در بخش متغیرها می‌پردازد. تعریف و مقداردهی متغیرها با var، let و const، قواعد نام‌گذاری، انواع دامنه و رفتار hoisting را بررسی می‌کنید.",
        ["Temporal Dead Zone: متغیر موردنظر را در جای درست و با کلمه کلیدی مناسب تعریف کنید. در قالب مثال درس جاری تمرین می‌شود.", "Temporal Dead Zone: تفاوت var، let و const را در دامنه و مقداردهی در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه با let و const بنویسید و خطای تغییر مقدار const را ببینید."],
        "try {\n  console.log(value);\n  let value = 5;\n} catch (error) {\n  console.log(error.name + ': ' + error.message);\n}\n// JavaScript lesson 99: Temporal Dead Zone",
        "خروجی نمونه:\nReferenceError: Cannot access 'value' before initialization\nنکته: خروجی مثال درس «Temporal Dead Zone» را با مفهوم آن مقایسه کنید.",
        "در کد مدرن به‌طور پیش‌فرض از const و در صورت نیاز به تغییر از let استفاده کنید.",
        "javascript");

    add(100,
        "Variable Hoisting",
        "این درس به موضوع «Variable Hoisting» در بخش متغیرها می‌پردازد. تعریف و مقداردهی متغیرها با var، let و const، قواعد نام‌گذاری، انواع دامنه و رفتار hoisting را بررسی می‌کنید.",
        ["Variable Hoisting: متغیر موردنظر را در جای درست و با کلمه کلیدی مناسب تعریف کنید. در قالب مثال درس جاری تمرین می‌شود.", "Variable Hoisting: تفاوت var، let و const را در دامنه و مقداردهی در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه با let و const بنویسید و خطای تغییر مقدار const را ببینید."],
        "console.log(varValue);\nvar varValue = 'hoisted var value';\nconsole.log(varValue);\n// JavaScript lesson 100: Variable Hoisting",
        "خروجی نمونه:\nundefined\nhoisted var value\nنکته: خروجی مثال درس «Variable Hoisting» را با مفهوم آن مقایسه کنید.",
        "در کد مدرن به‌طور پیش‌فرض از const و در صورت نیاز به تغییر از let استفاده کنید.",
        "javascript");

})();
