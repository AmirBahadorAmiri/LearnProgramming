(function () {
    const add = jsGroup("03. JavaScript Syntax and Statements");

    add(41,
        "JavaScript Syntax",
        "این درس به موضوع «JavaScript Syntax» در بخش نحو و دستورات می‌پردازد. ساختار نوشتاری JavaScript شامل دستورات، عبارات، شناسه‌ها، کامنت‌ها، نقطه‌ویرگول و حالت سخت‌گیرانه را می‌آموزید.",
        ["JavaScript Syntax: قواعد نوشتاری موردنظر را در یک قطعه کد کوتاه رعایت کنید. در قالب مثال درس جاری تمرین می‌شود.", "JavaScript Syntax: حساسیت به حروف بزرگ و کوچک و نقش اعلان‌ها را به خاطر بسپارید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: چند نمونه کد را با رعایت فاصله‌گذاری و کامنت‌گذاری تمیز بنویسید."],
        "// Statement\nconst total = 5 * (2 + 3);\n// Expression inside console.log\nconsole.log('Total: ' + total);\n// Block groups related statements\nif (total > 20) {\n  console.log('Large total');\n}\n// JavaScript lesson 41: JavaScript Syntax",
        "خروجی نمونه:\nTotal: 25\nLarge total\nنکته: خروجی مثال درس «JavaScript Syntax» را با مفهوم آن مقایسه کنید.",
        "برای جلوگیری از خطاهای رایج، همیشه از 'use strict' و قالب‌بندی یکدست استفاده کنید.",
        "javascript");

    add(42,
        "JavaScript Statements",
        "این درس به موضوع «JavaScript Statements» در بخش نحو و دستورات می‌پردازد. ساختار نوشتاری JavaScript شامل دستورات، عبارات، شناسه‌ها، کامنت‌ها، نقطه‌ویرگول و حالت سخت‌گیرانه را می‌آموزید.",
        ["JavaScript Statements: قواعد نوشتاری موردنظر را در یک قطعه کد کوتاه رعایت کنید. در قالب مثال درس جاری تمرین می‌شود.", "JavaScript Statements: حساسیت به حروف بزرگ و کوچک و نقش اعلان‌ها را به خاطر بسپارید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: چند نمونه کد را با رعایت فاصله‌گذاری و کامنت‌گذاری تمیز بنویسید."],
        "// Statement\nconst total = 5 * (2 + 3);\n// Expression inside console.log\nconsole.log('Total: ' + total);\n// Block groups related statements\nif (total > 20) {\n  console.log('Large total');\n}\n// JavaScript lesson 42: JavaScript Statements",
        "خروجی نمونه:\nTotal: 25\nLarge total\nنکته: خروجی مثال درس «JavaScript Statements» را با مفهوم آن مقایسه کنید.",
        "برای جلوگیری از خطاهای رایج، همیشه از 'use strict' و قالب‌بندی یکدست استفاده کنید.",
        "javascript");

    add(43,
        "JavaScript Expressions",
        "این درس به موضوع «JavaScript Expressions» در بخش نحو و دستورات می‌پردازد. ساختار نوشتاری JavaScript شامل دستورات، عبارات، شناسه‌ها، کامنت‌ها، نقطه‌ویرگول و حالت سخت‌گیرانه را می‌آموزید.",
        ["JavaScript Expressions: قواعد نوشتاری موردنظر را در یک قطعه کد کوتاه رعایت کنید. در قالب مثال درس جاری تمرین می‌شود.", "JavaScript Expressions: حساسیت به حروف بزرگ و کوچک و نقش اعلان‌ها را به خاطر بسپارید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: چند نمونه کد را با رعایت فاصله‌گذاری و کامنت‌گذاری تمیز بنویسید."],
        "// Statement\nconst total = 5 * (2 + 3);\n// Expression inside console.log\nconsole.log('Total: ' + total);\n// Block groups related statements\nif (total > 20) {\n  console.log('Large total');\n}\n// JavaScript lesson 43: JavaScript Expressions",
        "خروجی نمونه:\nTotal: 25\nLarge total\nنکته: خروجی مثال درس «JavaScript Expressions» را با مفهوم آن مقایسه کنید.",
        "برای جلوگیری از خطاهای رایج، همیشه از 'use strict' و قالب‌بندی یکدست استفاده کنید.",
        "javascript");

    add(44,
        "JavaScript Identifiers",
        "این درس به موضوع «JavaScript Identifiers» در بخش نحو و دستورات می‌پردازد. ساختار نوشتاری JavaScript شامل دستورات، عبارات، شناسه‌ها، کامنت‌ها، نقطه‌ویرگول و حالت سخت‌گیرانه را می‌آموزید.",
        ["JavaScript Identifiers: قواعد نوشتاری موردنظر را در یک قطعه کد کوتاه رعایت کنید. در قالب مثال درس جاری تمرین می‌شود.", "JavaScript Identifiers: حساسیت به حروف بزرگ و کوچک و نقش اعلان‌ها را به خاطر بسپارید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: چند نمونه کد را با رعایت فاصله‌گذاری و کامنت‌گذاری تمیز بنویسید."],
        "const userName = 'Sara';\nconst UserName = 'Ali';\nconsole.log(userName);\nconsole.log(UserName);\nconsole.log('userName === UserName ->', userName === UserName);\n// JavaScript lesson 44: JavaScript Identifiers",
        "خروجی نمونه:\nSara\nAli\nuserName === UserName -> false\nنکته: JavaScript به حروف بزرگ و کوچک حساس است و نام‌ها باید از قوانین شناسه‌ها پیروی کنند.",
        "برای جلوگیری از خطاهای رایج، همیشه از 'use strict' و قالب‌بندی یکدست استفاده کنید.",
        "javascript");

    add(45,
        "JavaScript Keywords",
        "این درس به موضوع «JavaScript Keywords» در بخش نحو و دستورات می‌پردازد. ساختار نوشتاری JavaScript شامل دستورات، عبارات، شناسه‌ها، کامنت‌ها، نقطه‌ویرگول و حالت سخت‌گیرانه را می‌آموزید.",
        ["JavaScript Keywords: قواعد نوشتاری موردنظر را در یک قطعه کد کوتاه رعایت کنید. در قالب مثال درس جاری تمرین می‌شود.", "JavaScript Keywords: حساسیت به حروف بزرگ و کوچک و نقش اعلان‌ها را به خاطر بسپارید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: چند نمونه کد را با رعایت فاصله‌گذاری و کامنت‌گذاری تمیز بنویسید."],
        "const userName = 'Sara';\nconst UserName = 'Ali';\nconsole.log(userName);\nconsole.log(UserName);\nconsole.log('userName === UserName ->', userName === UserName);\n// JavaScript lesson 45: JavaScript Keywords",
        "خروجی نمونه:\nSara\nAli\nuserName === UserName -> false\nنکته: JavaScript به حروف بزرگ و کوچک حساس است و نام‌ها باید از قوانین شناسه‌ها پیروی کنند.",
        "برای جلوگیری از خطاهای رایج، همیشه از 'use strict' و قالب‌بندی یکدست استفاده کنید.",
        "javascript");

    add(46,
        "JavaScript Reserved Words",
        "این درس به موضوع «JavaScript Reserved Words» در بخش نحو و دستورات می‌پردازد. ساختار نوشتاری JavaScript شامل دستورات، عبارات، شناسه‌ها، کامنت‌ها، نقطه‌ویرگول و حالت سخت‌گیرانه را می‌آموزید.",
        ["JavaScript Reserved Words: قواعد نوشتاری موردنظر را در یک قطعه کد کوتاه رعایت کنید. در قالب مثال درس جاری تمرین می‌شود.", "JavaScript Reserved Words: حساسیت به حروف بزرگ و کوچک و نقش اعلان‌ها را به خاطر بسپارید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: چند نمونه کد را با رعایت فاصله‌گذاری و کامنت‌گذاری تمیز بنویسید."],
        "const userName = 'Sara';\nconst UserName = 'Ali';\nconsole.log(userName);\nconsole.log(UserName);\nconsole.log('userName === UserName ->', userName === UserName);\n// JavaScript lesson 46: JavaScript Reserved Words",
        "خروجی نمونه:\nSara\nAli\nuserName === UserName -> false\nنکته: JavaScript به حروف بزرگ و کوچک حساس است و نام‌ها باید از قوانین شناسه‌ها پیروی کنند.",
        "برای جلوگیری از خطاهای رایج، همیشه از 'use strict' و قالب‌بندی یکدست استفاده کنید.",
        "javascript");

    add(47,
        "JavaScript Comments",
        "این درس به موضوع «JavaScript Comments» در بخش نحو و دستورات می‌پردازد. ساختار نوشتاری JavaScript شامل دستورات، عبارات، شناسه‌ها، کامنت‌ها، نقطه‌ویرگول و حالت سخت‌گیرانه را می‌آموزید.",
        ["JavaScript Comments: قواعد نوشتاری موردنظر را در یک قطعه کد کوتاه رعایت کنید. در قالب مثال درس جاری تمرین می‌شود.", "JavaScript Comments: حساسیت به حروف بزرگ و کوچک و نقش اعلان‌ها را به خاطر بسپارید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: چند نمونه کد را با رعایت فاصله‌گذاری و کامنت‌گذاری تمیز بنویسید."],
        "// This is a single-line comment\n/*\n  This is a multi-line comment.\n  It is useful for explanations.\n*/\nconst price = 199; // inline comment\nconsole.log(price);\n// JavaScript lesson 47: JavaScript Comments",
        "خروجی نمونه:\n199\nنکته: خروجی مثال درس «JavaScript Comments» را با مفهوم آن مقایسه کنید.",
        "برای جلوگیری از خطاهای رایج، همیشه از 'use strict' و قالب‌بندی یکدست استفاده کنید.",
        "javascript");

    add(48,
        "Single-Line Comments",
        "این درس به موضوع «Single-Line Comments» در بخش نحو و دستورات می‌پردازد. ساختار نوشتاری JavaScript شامل دستورات، عبارات، شناسه‌ها، کامنت‌ها، نقطه‌ویرگول و حالت سخت‌گیرانه را می‌آموزید.",
        ["Single-Line Comments: قواعد نوشتاری موردنظر را در یک قطعه کد کوتاه رعایت کنید. در قالب مثال درس جاری تمرین می‌شود.", "Single-Line Comments: حساسیت به حروف بزرگ و کوچک و نقش اعلان‌ها را به خاطر بسپارید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: چند نمونه کد را با رعایت فاصله‌گذاری و کامنت‌گذاری تمیز بنویسید."],
        "// This is a single-line comment\n/*\n  This is a multi-line comment.\n  It is useful for explanations.\n*/\nconst price = 199; // inline comment\nconsole.log(price);\n// JavaScript lesson 48: Single-Line Comments",
        "خروجی نمونه:\n199\nنکته: خروجی مثال درس «Single-Line Comments» را با مفهوم آن مقایسه کنید.",
        "برای جلوگیری از خطاهای رایج، همیشه از 'use strict' و قالب‌بندی یکدست استفاده کنید.",
        "javascript");

    add(49,
        "Multi-Line Comments",
        "این درس به موضوع «Multi-Line Comments» در بخش نحو و دستورات می‌پردازد. ساختار نوشتاری JavaScript شامل دستورات، عبارات، شناسه‌ها، کامنت‌ها، نقطه‌ویرگول و حالت سخت‌گیرانه را می‌آموزید.",
        ["Multi-Line Comments: قواعد نوشتاری موردنظر را در یک قطعه کد کوتاه رعایت کنید. در قالب مثال درس جاری تمرین می‌شود.", "Multi-Line Comments: حساسیت به حروف بزرگ و کوچک و نقش اعلان‌ها را به خاطر بسپارید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: چند نمونه کد را با رعایت فاصله‌گذاری و کامنت‌گذاری تمیز بنویسید."],
        "// This is a single-line comment\n/*\n  This is a multi-line comment.\n  It is useful for explanations.\n*/\nconst price = 199; // inline comment\nconsole.log(price);\n// JavaScript lesson 49: Multi-Line Comments",
        "خروجی نمونه:\n199\nنکته: خروجی مثال درس «Multi-Line Comments» را با مفهوم آن مقایسه کنید.",
        "برای جلوگیری از خطاهای رایج، همیشه از 'use strict' و قالب‌بندی یکدست استفاده کنید.",
        "javascript");

    add(50,
        "Semicolons",
        "این درس به موضوع «Semicolons» در بخش نحو و دستورات می‌پردازد. ساختار نوشتاری JavaScript شامل دستورات، عبارات، شناسه‌ها، کامنت‌ها، نقطه‌ویرگول و حالت سخت‌گیرانه را می‌آموزید.",
        ["Semicolons: قواعد نوشتاری موردنظر را در یک قطعه کد کوتاه رعایت کنید. در قالب مثال درس جاری تمرین می‌شود.", "Semicolons: حساسیت به حروف بزرگ و کوچک و نقش اعلان‌ها را به خاطر بسپارید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: چند نمونه کد را با رعایت فاصله‌گذاری و کامنت‌گذاری تمیز بنویسید."],
        "const a = 10;\nconst b = 20;\nconst sum = a + b;\nconsole.log(sum);\n\n// Avoid relying on ASI in ambiguous lines\nconst result = (() => {\n  return\n  42;\n})();\nconsole.log(result);\n// JavaScript lesson 50: Semicolons",
        "خروجی نمونه:\n30\nundefined\nنکته: نقطه‌ویرگول و ASI رفتارهای حساسی دارند؛ کد را خوانا و بدون تکیه بر حدس موتور بنویسید.",
        "برای جلوگیری از خطاهای رایج، همیشه از 'use strict' و قالب‌بندی یکدست استفاده کنید.",
        "javascript");

    add(51,
        "Automatic Semicolon Insertion",
        "این درس به موضوع «Automatic Semicolon Insertion» در بخش نحو و دستورات می‌پردازد. ساختار نوشتاری JavaScript شامل دستورات، عبارات، شناسه‌ها، کامنت‌ها، نقطه‌ویرگول و حالت سخت‌گیرانه را می‌آموزید.",
        ["Automatic Semicolon Insertion: قواعد نوشتاری موردنظر را در یک قطعه کد کوتاه رعایت کنید. در قالب مثال درس جاری تمرین می‌شود.", "Automatic Semicolon Insertion: حساسیت به حروف بزرگ و کوچک و نقش اعلان‌ها را به خاطر بسپارید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: چند نمونه کد را با رعایت فاصله‌گذاری و کامنت‌گذاری تمیز بنویسید."],
        "const a = 10;\nconst b = 20;\nconst sum = a + b;\nconsole.log(sum);\n\n// Avoid relying on ASI in ambiguous lines\nconst result = (() => {\n  return\n  42;\n})();\nconsole.log(result);\n// JavaScript lesson 51: Automatic Semicolon Insertion",
        "خروجی نمونه:\n30\nundefined\nنکته: نقطه‌ویرگول و ASI رفتارهای حساسی دارند؛ کد را خوانا و بدون تکیه بر حدس موتور بنویسید.",
        "برای جلوگیری از خطاهای رایج، همیشه از 'use strict' و قالب‌بندی یکدست استفاده کنید.",
        "javascript");

    add(52,
        "Case Sensitivity",
        "این درس به موضوع «Case Sensitivity» در بخش نحو و دستورات می‌پردازد. ساختار نوشتاری JavaScript شامل دستورات، عبارات، شناسه‌ها، کامنت‌ها، نقطه‌ویرگول و حالت سخت‌گیرانه را می‌آموزید.",
        ["Case Sensitivity: قواعد نوشتاری موردنظر را در یک قطعه کد کوتاه رعایت کنید. در قالب مثال درس جاری تمرین می‌شود.", "Case Sensitivity: حساسیت به حروف بزرگ و کوچک و نقش اعلان‌ها را به خاطر بسپارید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: چند نمونه کد را با رعایت فاصله‌گذاری و کامنت‌گذاری تمیز بنویسید."],
        "const userName = 'Sara';\nconst UserName = 'Ali';\nconsole.log(userName);\nconsole.log(UserName);\nconsole.log('userName === UserName ->', userName === UserName);\n// JavaScript lesson 52: Case Sensitivity",
        "خروجی نمونه:\nSara\nAli\nuserName === UserName -> false\nنکته: JavaScript به حروف بزرگ و کوچک حساس است و نام‌ها باید از قوانین شناسه‌ها پیروی کنند.",
        "برای جلوگیری از خطاهای رایج، همیشه از 'use strict' و قالب‌بندی یکدست استفاده کنید.",
        "javascript");

    add(53,
        "Whitespace and Formatting",
        "این درس به موضوع «Whitespace and Formatting» در بخش نحو و دستورات می‌پردازد. ساختار نوشتاری JavaScript شامل دستورات، عبارات، شناسه‌ها، کامنت‌ها، نقطه‌ویرگول و حالت سخت‌گیرانه را می‌آموزید.",
        ["Whitespace and Formatting: قواعد نوشتاری موردنظر را در یک قطعه کد کوتاه رعایت کنید. در قالب مثال درس جاری تمرین می‌شود.", "Whitespace and Formatting: حساسیت به حروف بزرگ و کوچک و نقش اعلان‌ها را به خاطر بسپارید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: چند نمونه کد را با رعایت فاصله‌گذاری و کامنت‌گذاری تمیز بنویسید."],
        "const a = 1;\nconst b = 2;\nconst sum = a + b;\n    const spaced =    a   +   b;\nconsole.log(sum);\nconsole.log(spaced);\n// JavaScript lesson 53: Whitespace and Formatting",
        "خروجی نمونه:\n3\n3\nنکته: فاصله‌ها و شکست خط برای موتور مهم نیستند اما برای خوانایی انسان اهمیت زیادی دارند.",
        "برای جلوگیری از خطاهای رایج، همیشه از 'use strict' و قالب‌بندی یکدست استفاده کنید.",
        "javascript");

    add(54,
        "Code Blocks",
        "این درس به موضوع «Code Blocks» در بخش نحو و دستورات می‌پردازد. ساختار نوشتاری JavaScript شامل دستورات، عبارات، شناسه‌ها، کامنت‌ها، نقطه‌ویرگول و حالت سخت‌گیرانه را می‌آموزید.",
        ["Code Blocks: قواعد نوشتاری موردنظر را در یک قطعه کد کوتاه رعایت کنید. در قالب مثال درس جاری تمرین می‌شود.", "Code Blocks: حساسیت به حروف بزرگ و کوچک و نقش اعلان‌ها را به خاطر بسپارید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: چند نمونه کد را با رعایت فاصله‌گذاری و کامنت‌گذاری تمیز بنویسید."],
        "console.log('1: before block');\n{\n  const message = 'inside block';\n  console.log('2: ' + message);\n}\nconsole.log('3: after block');\n// JavaScript lesson 54: Code Blocks",
        "خروجی نمونه:\n1: before block\n2: inside block\n3: after block\nنکته: خروجی مثال درس «Code Blocks» را با مفهوم آن مقایسه کنید.",
        "برای جلوگیری از خطاهای رایج، همیشه از 'use strict' و قالب‌بندی یکدست استفاده کنید.",
        "javascript");

    add(55,
        "Statement Terminators",
        "این درس به موضوع «Statement Terminators» در بخش نحو و دستورات می‌پردازد. ساختار نوشتاری JavaScript شامل دستورات، عبارات، شناسه‌ها، کامنت‌ها، نقطه‌ویرگول و حالت سخت‌گیرانه را می‌آموزید.",
        ["Statement Terminators: قواعد نوشتاری موردنظر را در یک قطعه کد کوتاه رعایت کنید. در قالب مثال درس جاری تمرین می‌شود.", "Statement Terminators: حساسیت به حروف بزرگ و کوچک و نقش اعلان‌ها را به خاطر بسپارید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: چند نمونه کد را با رعایت فاصله‌گذاری و کامنت‌گذاری تمیز بنویسید."],
        "const a = 10;\nconst b = 20;\nconst sum = a + b;\nconsole.log(sum);\n\n// Avoid relying on ASI in ambiguous lines\nconst result = (() => {\n  return\n  42;\n})();\nconsole.log(result);\n// JavaScript lesson 55: Statement Terminators",
        "خروجی نمونه:\n30\nundefined\nنکته: نقطه‌ویرگول و ASI رفتارهای حساسی دارند؛ کد را خوانا و بدون تکیه بر حدس موتور بنویسید.",
        "برای جلوگیری از خطاهای رایج، همیشه از 'use strict' و قالب‌بندی یکدست استفاده کنید.",
        "javascript");

    add(56,
        "JavaScript Grammar",
        "این درس به موضوع «JavaScript Grammar» در بخش نحو و دستورات می‌پردازد. ساختار نوشتاری JavaScript شامل دستورات، عبارات، شناسه‌ها، کامنت‌ها، نقطه‌ویرگول و حالت سخت‌گیرانه را می‌آموزید.",
        ["JavaScript Grammar: قواعد نوشتاری موردنظر را در یک قطعه کد کوتاه رعایت کنید. در قالب مثال درس جاری تمرین می‌شود.", "JavaScript Grammar: حساسیت به حروف بزرگ و کوچک و نقش اعلان‌ها را به خاطر بسپارید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: چند نمونه کد را با رعایت فاصله‌گذاری و کامنت‌گذاری تمیز بنویسید."],
        "// Statement\nconst total = 5 * (2 + 3);\n// Expression inside console.log\nconsole.log('Total: ' + total);\n// Block groups related statements\nif (total > 20) {\n  console.log('Large total');\n}\n// JavaScript lesson 56: JavaScript Grammar",
        "خروجی نمونه:\nTotal: 25\nLarge total\nنکته: خروجی مثال درس «JavaScript Grammar» را با مفهوم آن مقایسه کنید.",
        "برای جلوگیری از خطاهای رایج، همیشه از 'use strict' و قالب‌بندی یکدست استفاده کنید.",
        "javascript");

    add(57,
        "Unicode in JavaScript",
        "این درس به موضوع «Unicode in JavaScript» در بخش نحو و دستورات می‌پردازد. ساختار نوشتاری JavaScript شامل دستورات، عبارات، شناسه‌ها، کامنت‌ها، نقطه‌ویرگول و حالت سخت‌گیرانه را می‌آموزید.",
        ["Unicode in JavaScript: قواعد نوشتاری موردنظر را در یک قطعه کد کوتاه رعایت کنید. در قالب مثال درس جاری تمرین می‌شود.", "Unicode in JavaScript: حساسیت به حروف بزرگ و کوچک و نقش اعلان‌ها را به خاطر بسپارید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: چند نمونه کد را با رعایت فاصله‌گذاری و کامنت‌گذاری تمیز بنویسید."],
        "const escaped = 'Line 1\\nLine 2';\nconst unicode = '\\u2026';\nconst emoji = '\\u{1F680}';\nconsole.log(escaped);\nconsole.log('Unicode ellipsis:', unicode);\nconsole.log('Rocket:', emoji);\n// JavaScript lesson 57: Unicode in JavaScript",
        "خروجی نمونه:\nLine 1\nLine 2\nUnicode ellipsis: …\nRocket: 🚀\nنکته: خروجی مثال درس «Unicode in JavaScript» را با مفهوم آن مقایسه کنید.",
        "برای جلوگیری از خطاهای رایج، همیشه از 'use strict' و قالب‌بندی یکدست استفاده کنید.",
        "javascript");

    add(58,
        "Escape Characters",
        "این درس به موضوع «Escape Characters» در بخش نحو و دستورات می‌پردازد. ساختار نوشتاری JavaScript شامل دستورات، عبارات، شناسه‌ها، کامنت‌ها، نقطه‌ویرگول و حالت سخت‌گیرانه را می‌آموزید.",
        ["Escape Characters: قواعد نوشتاری موردنظر را در یک قطعه کد کوتاه رعایت کنید. در قالب مثال درس جاری تمرین می‌شود.", "Escape Characters: حساسیت به حروف بزرگ و کوچک و نقش اعلان‌ها را به خاطر بسپارید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: چند نمونه کد را با رعایت فاصله‌گذاری و کامنت‌گذاری تمیز بنویسید."],
        "const escaped = 'Line 1\\nLine 2';\nconst unicode = '\\u2026';\nconst emoji = '\\u{1F680}';\nconsole.log(escaped);\nconsole.log('Unicode ellipsis:', unicode);\nconsole.log('Rocket:', emoji);\n// JavaScript lesson 58: Escape Characters",
        "خروجی نمونه:\nLine 1\nLine 2\nUnicode ellipsis: …\nRocket: 🚀\nنکته: خروجی مثال درس «Escape Characters» را با مفهوم آن مقایسه کنید.",
        "برای جلوگیری از خطاهای رایج، همیشه از 'use strict' و قالب‌بندی یکدست استفاده کنید.",
        "javascript");

    add(59,
        "Strict Mode",
        "این درس به موضوع «Strict Mode» در بخش نحو و دستورات می‌پردازد. ساختار نوشتاری JavaScript شامل دستورات، عبارات، شناسه‌ها، کامنت‌ها، نقطه‌ویرگول و حالت سخت‌گیرانه را می‌آموزید.",
        ["Strict Mode: قواعد نوشتاری موردنظر را در یک قطعه کد کوتاه رعایت کنید. در قالب مثال درس جاری تمرین می‌شود.", "Strict Mode: حساسیت به حروف بزرگ و کوچک و نقش اعلان‌ها را به خاطر بسپارید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: چند نمونه کد را با رعایت فاصله‌گذاری و کامنت‌گذاری تمیز بنویسید."],
        "'use strict';\n\nfunction run() {\n  try {\n    undeclaredVariable = 5;\n  } catch (error) {\n    console.log(error.name + ': ' + error.message);\n  }\n}\nrun();\n// JavaScript lesson 59: Strict Mode",
        "خروجی نمونه:\nReferenceError: undeclaredVariable is not defined\nنکته: در حالت strict انتساب به متغیر اعلان‌نشده خطا می‌دهد.",
        "برای جلوگیری از خطاهای رایج، همیشه از 'use strict' و قالب‌بندی یکدست استفاده کنید.",
        "javascript");

    add(60,
        "JavaScript Code Execution Order",
        "این درس به موضوع «JavaScript Code Execution Order» در بخش نحو و دستورات می‌پردازد. ساختار نوشتاری JavaScript شامل دستورات، عبارات، شناسه‌ها، کامنت‌ها، نقطه‌ویرگول و حالت سخت‌گیرانه را می‌آموزید.",
        ["JavaScript Code Execution Order: قواعد نوشتاری موردنظر را در یک قطعه کد کوتاه رعایت کنید. در قالب مثال درس جاری تمرین می‌شود.", "JavaScript Code Execution Order: حساسیت به حروف بزرگ و کوچک و نقش اعلان‌ها را به خاطر بسپارید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: چند نمونه کد را با رعایت فاصله‌گذاری و کامنت‌گذاری تمیز بنویسید."],
        "console.log('1: before block');\n{\n  const message = 'inside block';\n  console.log('2: ' + message);\n}\nconsole.log('3: after block');\n// JavaScript lesson 60: JavaScript Code Execution Order",
        "خروجی نمونه:\n1: before block\n2: inside block\n3: after block\nنکته: خروجی مثال درس «JavaScript Code Execution Order» را با مفهوم آن مقایسه کنید.",
        "برای جلوگیری از خطاهای رایج، همیشه از 'use strict' و قالب‌بندی یکدست استفاده کنید.",
        "javascript");

})();
