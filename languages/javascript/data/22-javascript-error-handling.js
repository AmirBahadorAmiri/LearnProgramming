(function () {
    const add = jsGroup("22. JavaScript Error Handling");

    add(716,
        "Introduction to Errors",
        "این درس به موضوع «Introduction to Errors» در بخش مدیریت خطا می‌پردازد. Error object، try/catch/finally، throw، انواع خطاهای داخلی، خطاهای سفارشی و رفتار async را مدیریت می‌کنید.",
        ["Introduction to Errors: سناریوی خطای موردنظر را با try/catch یا throw بازسازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Introduction to Errors: نوع خطا، پیام و cause را حفظ کنید و از بلعیدن خطا پرهیز کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک خطای اعتبارسنجی سفارشی بسازید و پیام آن را با cause گزارش کنید."],
        "try {\n  JSON.parse('{bad json}');\n} catch (error) {\n  console.log(error.name + ': ' + error.message);\n}\nconst logical = 2 + 2 === 5 ? 'wrong' : 'correct logic';\nconsole.log(logical);\n// JavaScript lesson 716: Introduction to Errors",
        "خروجی نمونه:\nSyntaxError: Expected property name or '}' in JSON at position 1\ncorrect logic\nنکته: خروجی مثال درس «Introduction to Errors» را با مفهوم آن مقایسه کنید.",
        "خطاها را در لبه‌های ورودی و عملیات I/O بررسی کنید و همیشه Promiseها را catch کنید.",
        "javascript");

    add(717,
        "Syntax Errors",
        "این درس به موضوع «Syntax Errors» در بخش مدیریت خطا می‌پردازد. Error object، try/catch/finally، throw، انواع خطاهای داخلی، خطاهای سفارشی و رفتار async را مدیریت می‌کنید.",
        ["Syntax Errors: سناریوی خطای موردنظر را با try/catch یا throw بازسازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Syntax Errors: نوع خطا، پیام و cause را حفظ کنید و از بلعیدن خطا پرهیز کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک خطای اعتبارسنجی سفارشی بسازید و پیام آن را با cause گزارش کنید."],
        "try {\n  JSON.parse('{bad json}');\n} catch (error) {\n  console.log(error.name + ': ' + error.message);\n}\nconst logical = 2 + 2 === 5 ? 'wrong' : 'correct logic';\nconsole.log(logical);\n// JavaScript lesson 717: Syntax Errors",
        "خروجی نمونه:\nSyntaxError: Expected property name or '}' in JSON at position 1\ncorrect logic\nنکته: خروجی مثال درس «Syntax Errors» را با مفهوم آن مقایسه کنید.",
        "خطاها را در لبه‌های ورودی و عملیات I/O بررسی کنید و همیشه Promiseها را catch کنید.",
        "javascript");

    add(718,
        "Runtime Errors",
        "این درس به موضوع «Runtime Errors» در بخش مدیریت خطا می‌پردازد. Error object، try/catch/finally، throw، انواع خطاهای داخلی، خطاهای سفارشی و رفتار async را مدیریت می‌کنید.",
        ["Runtime Errors: سناریوی خطای موردنظر را با try/catch یا throw بازسازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Runtime Errors: نوع خطا، پیام و cause را حفظ کنید و از بلعیدن خطا پرهیز کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک خطای اعتبارسنجی سفارشی بسازید و پیام آن را با cause گزارش کنید."],
        "try {\n  JSON.parse('{bad json}');\n} catch (error) {\n  console.log(error.name + ': ' + error.message);\n}\nconst logical = 2 + 2 === 5 ? 'wrong' : 'correct logic';\nconsole.log(logical);\n// JavaScript lesson 718: Runtime Errors",
        "خروجی نمونه:\nSyntaxError: Expected property name or '}' in JSON at position 1\ncorrect logic\nنکته: خروجی مثال درس «Runtime Errors» را با مفهوم آن مقایسه کنید.",
        "خطاها را در لبه‌های ورودی و عملیات I/O بررسی کنید و همیشه Promiseها را catch کنید.",
        "javascript");

    add(719,
        "Logical Errors",
        "این درس به موضوع «Logical Errors» در بخش مدیریت خطا می‌پردازد. Error object، try/catch/finally، throw، انواع خطاهای داخلی، خطاهای سفارشی و رفتار async را مدیریت می‌کنید.",
        ["Logical Errors: سناریوی خطای موردنظر را با try/catch یا throw بازسازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Logical Errors: نوع خطا، پیام و cause را حفظ کنید و از بلعیدن خطا پرهیز کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک خطای اعتبارسنجی سفارشی بسازید و پیام آن را با cause گزارش کنید."],
        "try {\n  JSON.parse('{bad json}');\n} catch (error) {\n  console.log(error.name + ': ' + error.message);\n}\nconst logical = 2 + 2 === 5 ? 'wrong' : 'correct logic';\nconsole.log(logical);\n// JavaScript lesson 719: Logical Errors",
        "خروجی نمونه:\nSyntaxError: Expected property name or '}' in JSON at position 1\ncorrect logic\nنکته: خروجی مثال درس «Logical Errors» را با مفهوم آن مقایسه کنید.",
        "خطاها را در لبه‌های ورودی و عملیات I/O بررسی کنید و همیشه Promiseها را catch کنید.",
        "javascript");

    add(720,
        "Error Object",
        "این درس به موضوع «Error Object» در بخش مدیریت خطا می‌پردازد. Error object، try/catch/finally، throw، انواع خطاهای داخلی، خطاهای سفارشی و رفتار async را مدیریت می‌کنید.",
        ["Error Object: سناریوی خطای موردنظر را با try/catch یا throw بازسازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Error Object: نوع خطا، پیام و cause را حفظ کنید و از بلعیدن خطا پرهیز کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک خطای اعتبارسنجی سفارشی بسازید و پیام آن را با cause گزارش کنید."],
        "const error = new Error('Something failed');\nconsole.log(error.name);\nconsole.log(error.message);\nconsole.log(typeof error.stack);\n// JavaScript lesson 720: Error Object",
        "خروجی نمونه:\nError\nSomething failed\nstring\nنکته: خروجی مثال درس «Error Object» را با مفهوم آن مقایسه کنید.",
        "خطاها را در لبه‌های ورودی و عملیات I/O بررسی کنید و همیشه Promiseها را catch کنید.",
        "javascript");

    add(721,
        "Error Properties",
        "این درس به موضوع «Error Properties» در بخش مدیریت خطا می‌پردازد. Error object، try/catch/finally، throw، انواع خطاهای داخلی، خطاهای سفارشی و رفتار async را مدیریت می‌کنید.",
        ["Error Properties: سناریوی خطای موردنظر را با try/catch یا throw بازسازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Error Properties: نوع خطا، پیام و cause را حفظ کنید و از بلعیدن خطا پرهیز کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک خطای اعتبارسنجی سفارشی بسازید و پیام آن را با cause گزارش کنید."],
        "const error = new Error('Something failed');\nconsole.log(error.name);\nconsole.log(error.message);\nconsole.log(typeof error.stack);\n// JavaScript lesson 721: Error Properties",
        "خروجی نمونه:\nError\nSomething failed\nstring\nنکته: خروجی مثال درس «Error Properties» را با مفهوم آن مقایسه کنید.",
        "خطاها را در لبه‌های ورودی و عملیات I/O بررسی کنید و همیشه Promiseها را catch کنید.",
        "javascript");

    add(722,
        "Error.name",
        "این درس به موضوع «Error.name» در بخش مدیریت خطا می‌پردازد. Error object، try/catch/finally، throw، انواع خطاهای داخلی، خطاهای سفارشی و رفتار async را مدیریت می‌کنید.",
        ["Error.name: سناریوی خطای موردنظر را با try/catch یا throw بازسازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Error.name: نوع خطا، پیام و cause را حفظ کنید و از بلعیدن خطا پرهیز کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک خطای اعتبارسنجی سفارشی بسازید و پیام آن را با cause گزارش کنید."],
        "const error = new Error('Something failed');\nconsole.log(error.name);\nconsole.log(error.message);\nconsole.log(typeof error.stack);\n// JavaScript lesson 722: Error.name",
        "خروجی نمونه:\nError\nSomething failed\nstring\nنکته: خروجی مثال درس «Error.name» را با مفهوم آن مقایسه کنید.",
        "خطاها را در لبه‌های ورودی و عملیات I/O بررسی کنید و همیشه Promiseها را catch کنید.",
        "javascript");

    add(723,
        "Error.message",
        "این درس به موضوع «Error.message» در بخش مدیریت خطا می‌پردازد. Error object، try/catch/finally، throw، انواع خطاهای داخلی، خطاهای سفارشی و رفتار async را مدیریت می‌کنید.",
        ["Error.message: سناریوی خطای موردنظر را با try/catch یا throw بازسازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Error.message: نوع خطا، پیام و cause را حفظ کنید و از بلعیدن خطا پرهیز کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک خطای اعتبارسنجی سفارشی بسازید و پیام آن را با cause گزارش کنید."],
        "const error = new Error('Something failed');\nconsole.log(error.name);\nconsole.log(error.message);\nconsole.log(typeof error.stack);\n// JavaScript lesson 723: Error.message",
        "خروجی نمونه:\nError\nSomething failed\nstring\nنکته: خروجی مثال درس «Error.message» را با مفهوم آن مقایسه کنید.",
        "خطاها را در لبه‌های ورودی و عملیات I/O بررسی کنید و همیشه Promiseها را catch کنید.",
        "javascript");

    add(724,
        "Error.stack",
        "این درس به موضوع «Error.stack» در بخش مدیریت خطا می‌پردازد. Error object، try/catch/finally، throw، انواع خطاهای داخلی، خطاهای سفارشی و رفتار async را مدیریت می‌کنید.",
        ["Error.stack: سناریوی خطای موردنظر را با try/catch یا throw بازسازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Error.stack: نوع خطا، پیام و cause را حفظ کنید و از بلعیدن خطا پرهیز کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک خطای اعتبارسنجی سفارشی بسازید و پیام آن را با cause گزارش کنید."],
        "const error = new Error('Something failed');\nconsole.log(error.name);\nconsole.log(error.message);\nconsole.log(typeof error.stack);\n// JavaScript lesson 724: Error.stack",
        "خروجی نمونه:\nError\nSomething failed\nstring\nنکته: خروجی مثال درس «Error.stack» را با مفهوم آن مقایسه کنید.",
        "خطاها را در لبه‌های ورودی و عملیات I/O بررسی کنید و همیشه Promiseها را catch کنید.",
        "javascript");

    add(725,
        "try Statement",
        "این درس به موضوع «try Statement» در بخش مدیریت خطا می‌پردازد. Error object، try/catch/finally، throw، انواع خطاهای داخلی، خطاهای سفارشی و رفتار async را مدیریت می‌کنید.",
        ["try Statement: سناریوی خطای موردنظر را با try/catch یا throw بازسازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "try Statement: نوع خطا، پیام و cause را حفظ کنید و از بلعیدن خطا پرهیز کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک خطای اعتبارسنجی سفارشی بسازید و پیام آن را با cause گزارش کنید."],
        "try {\n  const value = 10;\n  if (value > 5) throw new Error('Too large');\n} catch (error) {\n  console.log('Caught: ' + error.message);\n}\n// JavaScript lesson 725: try Statement",
        "خروجی نمونه:\nCaught: Too large\nنکته: خروجی مثال درس «try Statement» را با مفهوم آن مقایسه کنید.",
        "خطاها را در لبه‌های ورودی و عملیات I/O بررسی کنید و همیشه Promiseها را catch کنید.",
        "javascript");

    add(726,
        "catch Statement",
        "این درس به موضوع «catch Statement» در بخش مدیریت خطا می‌پردازد. Error object، try/catch/finally، throw، انواع خطاهای داخلی، خطاهای سفارشی و رفتار async را مدیریت می‌کنید.",
        ["catch Statement: سناریوی خطای موردنظر را با try/catch یا throw بازسازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "catch Statement: نوع خطا، پیام و cause را حفظ کنید و از بلعیدن خطا پرهیز کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک خطای اعتبارسنجی سفارشی بسازید و پیام آن را با cause گزارش کنید."],
        "try {\n  const value = 10;\n  if (value > 5) throw new Error('Too large');\n} catch (error) {\n  console.log('Caught: ' + error.message);\n}\n// JavaScript lesson 726: catch Statement",
        "خروجی نمونه:\nCaught: Too large\nنکته: خروجی مثال درس «catch Statement» را با مفهوم آن مقایسه کنید.",
        "خطاها را در لبه‌های ورودی و عملیات I/O بررسی کنید و همیشه Promiseها را catch کنید.",
        "javascript");

    add(727,
        "finally Statement",
        "این درس به موضوع «finally Statement» در بخش مدیریت خطا می‌پردازد. Error object، try/catch/finally، throw، انواع خطاهای داخلی، خطاهای سفارشی و رفتار async را مدیریت می‌کنید.",
        ["finally Statement: سناریوی خطای موردنظر را با try/catch یا throw بازسازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "finally Statement: نوع خطا، پیام و cause را حفظ کنید و از بلعیدن خطا پرهیز کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک خطای اعتبارسنجی سفارشی بسازید و پیام آن را با cause گزارش کنید."],
        "try {\n  console.log('working');\n} catch (error) {\n  console.log('error');\n} finally {\n  console.log('cleanup');\n}\n// JavaScript lesson 727: finally Statement",
        "خروجی نمونه:\nworking\ncleanup\nنکته: خروجی مثال درس «finally Statement» را با مفهوم آن مقایسه کنید.",
        "خطاها را در لبه‌های ورودی و عملیات I/O بررسی کنید و همیشه Promiseها را catch کنید.",
        "javascript");

    add(728,
        "throw Statement",
        "این درس به موضوع «throw Statement» در بخش مدیریت خطا می‌پردازد. Error object، try/catch/finally، throw، انواع خطاهای داخلی، خطاهای سفارشی و رفتار async را مدیریت می‌کنید.",
        ["throw Statement: سناریوی خطای موردنظر را با try/catch یا throw بازسازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "throw Statement: نوع خطا، پیام و cause را حفظ کنید و از بلعیدن خطا پرهیز کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک خطای اعتبارسنجی سفارشی بسازید و پیام آن را با cause گزارش کنید."],
        "function divide(a, b) {\n  if (b === 0) throw new RangeError('Cannot divide by zero');\n  return a / b;\n}\ntry {\n  divide(10, 0);\n} catch (error) {\n  console.log(error.name + ': ' + error.message);\n}\n// JavaScript lesson 728: throw Statement",
        "خروجی نمونه:\nRangeError: Cannot divide by zero\nنکته: خروجی مثال درس «throw Statement» را با مفهوم آن مقایسه کنید.",
        "خطاها را در لبه‌های ورودی و عملیات I/O بررسی کنید و همیشه Promiseها را catch کنید.",
        "javascript");

    add(729,
        "Throwing Errors",
        "این درس به موضوع «Throwing Errors» در بخش مدیریت خطا می‌پردازد. Error object، try/catch/finally، throw، انواع خطاهای داخلی، خطاهای سفارشی و رفتار async را مدیریت می‌کنید.",
        ["Throwing Errors: سناریوی خطای موردنظر را با try/catch یا throw بازسازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Throwing Errors: نوع خطا، پیام و cause را حفظ کنید و از بلعیدن خطا پرهیز کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک خطای اعتبارسنجی سفارشی بسازید و پیام آن را با cause گزارش کنید."],
        "function divide(a, b) {\n  if (b === 0) throw new RangeError('Cannot divide by zero');\n  return a / b;\n}\ntry {\n  divide(10, 0);\n} catch (error) {\n  console.log(error.name + ': ' + error.message);\n}\n// JavaScript lesson 729: Throwing Errors",
        "خروجی نمونه:\nRangeError: Cannot divide by zero\nنکته: خروجی مثال درس «Throwing Errors» را با مفهوم آن مقایسه کنید.",
        "خطاها را در لبه‌های ورودی و عملیات I/O بررسی کنید و همیشه Promiseها را catch کنید.",
        "javascript");

    add(730,
        "Built-in Error Types",
        "این درس به موضوع «Built-in Error Types» در بخش مدیریت خطا می‌پردازد. Error object، try/catch/finally، throw، انواع خطاهای داخلی، خطاهای سفارشی و رفتار async را مدیریت می‌کنید.",
        ["Built-in Error Types: سناریوی خطای موردنظر را با try/catch یا throw بازسازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Built-in Error Types: نوع خطا، پیام و cause را حفظ کنید و از بلعیدن خطا پرهیز کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک خطای اعتبارسنجی سفارشی بسازید و پیام آن را با cause گزارش کنید."],
        "const obj = null;\ntry { console.log(obj.x); } catch (e) { console.log(e.name); }\n// JavaScript lesson 730: Built-in Error Types",
        "خروجی نمونه:\nTypeError\nنکته: این نمونه خطای TypeError را ایجاد و مدیریت می‌کند.",
        "خطاها را در لبه‌های ورودی و عملیات I/O بررسی کنید و همیشه Promiseها را catch کنید.",
        "javascript");

    add(731,
        "TypeError",
        "این درس به موضوع «TypeError» در بخش مدیریت خطا می‌پردازد. Error object، try/catch/finally، throw، انواع خطاهای داخلی، خطاهای سفارشی و رفتار async را مدیریت می‌کنید.",
        ["TypeError: سناریوی خطای موردنظر را با try/catch یا throw بازسازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "TypeError: نوع خطا، پیام و cause را حفظ کنید و از بلعیدن خطا پرهیز کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک خطای اعتبارسنجی سفارشی بسازید و پیام آن را با cause گزارش کنید."],
        "const obj = null;\ntry { console.log(obj.x); } catch (e) { console.log(e.name); }\n// JavaScript lesson 731: TypeError",
        "خروجی نمونه:\nTypeError\nنکته: این نمونه خطای TypeError را ایجاد و مدیریت می‌کند.",
        "خطاها را در لبه‌های ورودی و عملیات I/O بررسی کنید و همیشه Promiseها را catch کنید.",
        "javascript");

    add(732,
        "ReferenceError",
        "این درس به موضوع «ReferenceError» در بخش مدیریت خطا می‌پردازد. Error object، try/catch/finally، throw، انواع خطاهای داخلی، خطاهای سفارشی و رفتار async را مدیریت می‌کنید.",
        ["ReferenceError: سناریوی خطای موردنظر را با try/catch یا throw بازسازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "ReferenceError: نوع خطا، پیام و cause را حفظ کنید و از بلعیدن خطا پرهیز کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک خطای اعتبارسنجی سفارشی بسازید و پیام آن را با cause گزارش کنید."],
        "try { console.log(notDefined); } catch (e) { console.log(e.name); }\n// JavaScript lesson 732: ReferenceError",
        "خروجی نمونه:\nReferenceError\nنکته: این نمونه خطای ReferenceError را ایجاد و مدیریت می‌کند.",
        "خطاها را در لبه‌های ورودی و عملیات I/O بررسی کنید و همیشه Promiseها را catch کنید.",
        "javascript");

    add(733,
        "SyntaxError",
        "این درس به موضوع «SyntaxError» در بخش مدیریت خطا می‌پردازد. Error object، try/catch/finally، throw، انواع خطاهای داخلی، خطاهای سفارشی و رفتار async را مدیریت می‌کنید.",
        ["SyntaxError: سناریوی خطای موردنظر را با try/catch یا throw بازسازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "SyntaxError: نوع خطا، پیام و cause را حفظ کنید و از بلعیدن خطا پرهیز کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک خطای اعتبارسنجی سفارشی بسازید و پیام آن را با cause گزارش کنید."],
        "try { JSON.parse('{'); } catch (e) { console.log(e.name); }\n// JavaScript lesson 733: SyntaxError",
        "خروجی نمونه:\nSyntaxError\nنکته: این نمونه خطای SyntaxError را ایجاد و مدیریت می‌کند.",
        "خطاها را در لبه‌های ورودی و عملیات I/O بررسی کنید و همیشه Promiseها را catch کنید.",
        "javascript");

    add(734,
        "RangeError",
        "این درس به موضوع «RangeError» در بخش مدیریت خطا می‌پردازد. Error object، try/catch/finally، throw، انواع خطاهای داخلی، خطاهای سفارشی و رفتار async را مدیریت می‌کنید.",
        ["RangeError: سناریوی خطای موردنظر را با try/catch یا throw بازسازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "RangeError: نوع خطا، پیام و cause را حفظ کنید و از بلعیدن خطا پرهیز کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک خطای اعتبارسنجی سفارشی بسازید و پیام آن را با cause گزارش کنید."],
        "try { new Array(-1); } catch (e) { console.log(e.name); }\n// JavaScript lesson 734: RangeError",
        "خروجی نمونه:\nRangeError\nنکته: این نمونه خطای RangeError را ایجاد و مدیریت می‌کند.",
        "خطاها را در لبه‌های ورودی و عملیات I/O بررسی کنید و همیشه Promiseها را catch کنید.",
        "javascript");

    add(735,
        "URIError",
        "این درس به موضوع «URIError» در بخش مدیریت خطا می‌پردازد. Error object، try/catch/finally، throw، انواع خطاهای داخلی، خطاهای سفارشی و رفتار async را مدیریت می‌کنید.",
        ["URIError: سناریوی خطای موردنظر را با try/catch یا throw بازسازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "URIError: نوع خطا، پیام و cause را حفظ کنید و از بلعیدن خطا پرهیز کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک خطای اعتبارسنجی سفارشی بسازید و پیام آن را با cause گزارش کنید."],
        "try { decodeURIComponent('%'); } catch (e) { console.log(e.name); }\n// JavaScript lesson 735: URIError",
        "خروجی نمونه:\nURIError\nنکته: این نمونه خطای URIError را ایجاد و مدیریت می‌کند.",
        "خطاها را در لبه‌های ورودی و عملیات I/O بررسی کنید و همیشه Promiseها را catch کنید.",
        "javascript");

    add(736,
        "EvalError",
        "این درس به موضوع «EvalError» در بخش مدیریت خطا می‌پردازد. Error object، try/catch/finally، throw، انواع خطاهای داخلی، خطاهای سفارشی و رفتار async را مدیریت می‌کنید.",
        ["EvalError: سناریوی خطای موردنظر را با try/catch یا throw بازسازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "EvalError: نوع خطا، پیام و cause را حفظ کنید و از بلعیدن خطا پرهیز کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک خطای اعتبارسنجی سفارشی بسازید و پیام آن را با cause گزارش کنید."],
        "try { eval('var x = 1'); console.log('eval allowed'); } catch (e) { console.log(e.name); }\n// JavaScript lesson 736: EvalError",
        "خروجی نمونه:\nEvalError\nنکته: این نمونه خطای EvalError را ایجاد و مدیریت می‌کند.",
        "خطاها را در لبه‌های ورودی و عملیات I/O بررسی کنید و همیشه Promiseها را catch کنید.",
        "javascript");

    add(737,
        "AggregateError",
        "این درس به موضوع «AggregateError» در بخش مدیریت خطا می‌پردازد. Error object، try/catch/finally، throw، انواع خطاهای داخلی، خطاهای سفارشی و رفتار async را مدیریت می‌کنید.",
        ["AggregateError: سناریوی خطای موردنظر را با try/catch یا throw بازسازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "AggregateError: نوع خطا، پیام و cause را حفظ کنید و از بلعیدن خطا پرهیز کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک خطای اعتبارسنجی سفارشی بسازید و پیام آن را با cause گزارش کنید."],
        "try {\n  throw new AggregateError([new Error('first'), new Error('second')], 'Multiple failures');\n} catch (error) {\n  console.log(error.name);\n  console.log(error.errors.map(e => e.message));\n}\n// JavaScript lesson 737: AggregateError",
        "خروجی نمونه:\nAggregateError\n[ 'first', 'second' ]\nنکته: خروجی مثال درس «AggregateError» را با مفهوم آن مقایسه کنید.",
        "خطاها را در لبه‌های ورودی و عملیات I/O بررسی کنید و همیشه Promiseها را catch کنید.",
        "javascript");

    add(738,
        "Custom Error Classes",
        "این درس به موضوع «Custom Error Classes» در بخش مدیریت خطا می‌پردازد. Error object، try/catch/finally، throw، انواع خطاهای داخلی، خطاهای سفارشی و رفتار async را مدیریت می‌کنید.",
        ["Custom Error Classes: سناریوی خطای موردنظر را با try/catch یا throw بازسازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Custom Error Classes: نوع خطا، پیام و cause را حفظ کنید و از بلعیدن خطا پرهیز کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک خطای اعتبارسنجی سفارشی بسازید و پیام آن را با cause گزارش کنید."],
        "class ValidationError extends Error {\n  constructor(message, field) {\n    super(message);\n    this.name = 'ValidationError';\n    this.field = field;\n  }\n}\ntry {\n  throw new ValidationError('Invalid email', 'email');\n} catch (error) {\n  console.log(error instanceof Error, error.name, error.field);\n}\n// JavaScript lesson 738: Custom Error Classes",
        "خروجی نمونه:\ntrue ValidationError email\nنکته: خروجی مثال درس «Custom Error Classes» را با مفهوم آن مقایسه کنید.",
        "خطاها را در لبه‌های ورودی و عملیات I/O بررسی کنید و همیشه Promiseها را catch کنید.",
        "javascript");

    add(739,
        "Error Subclassing",
        "این درس به موضوع «Error Subclassing» در بخش مدیریت خطا می‌پردازد. Error object، try/catch/finally، throw، انواع خطاهای داخلی، خطاهای سفارشی و رفتار async را مدیریت می‌کنید.",
        ["Error Subclassing: سناریوی خطای موردنظر را با try/catch یا throw بازسازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Error Subclassing: نوع خطا، پیام و cause را حفظ کنید و از بلعیدن خطا پرهیز کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک خطای اعتبارسنجی سفارشی بسازید و پیام آن را با cause گزارش کنید."],
        "class ValidationError extends Error {\n  constructor(message, field) {\n    super(message);\n    this.name = 'ValidationError';\n    this.field = field;\n  }\n}\ntry {\n  throw new ValidationError('Invalid email', 'email');\n} catch (error) {\n  console.log(error instanceof Error, error.name, error.field);\n}\n// JavaScript lesson 739: Error Subclassing",
        "خروجی نمونه:\ntrue ValidationError email\nنکته: خروجی مثال درس «Error Subclassing» را با مفهوم آن مقایسه کنید.",
        "خطاها را در لبه‌های ورودی و عملیات I/O بررسی کنید و همیشه Promiseها را catch کنید.",
        "javascript");

    add(740,
        "Error Cause",
        "این درس به موضوع «Error Cause» در بخش مدیریت خطا می‌پردازد. Error object، try/catch/finally، throw، انواع خطاهای داخلی، خطاهای سفارشی و رفتار async را مدیریت می‌کنید.",
        ["Error Cause: سناریوی خطای موردنظر را با try/catch یا throw بازسازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Error Cause: نوع خطا، پیام و cause را حفظ کنید و از بلعیدن خطا پرهیز کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک خطای اعتبارسنجی سفارشی بسازید و پیام آن را با cause گزارش کنید."],
        "try {\n  try {\n    throw new Error('Network failed');\n  } catch (inner) {\n    throw new Error('Request failed', { cause: inner });\n  }\n} catch (outer) {\n  console.log(outer.message);\n  console.log(outer.cause.message);\n}\n// JavaScript lesson 740: Error Cause",
        "خروجی نمونه:\nRequest failed\nNetwork failed\nنکته: خروجی مثال درس «Error Cause» را با مفهوم آن مقایسه کنید.",
        "خطاها را در لبه‌های ورودی و عملیات I/O بررسی کنید و همیشه Promiseها را catch کنید.",
        "javascript");

    add(741,
        "Error Propagation",
        "این درس به موضوع «Error Propagation» در بخش مدیریت خطا می‌پردازد. Error object، try/catch/finally، throw، انواع خطاهای داخلی، خطاهای سفارشی و رفتار async را مدیریت می‌کنید.",
        ["Error Propagation: سناریوی خطای موردنظر را با try/catch یا throw بازسازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Error Propagation: نوع خطا، پیام و cause را حفظ کنید و از بلعیدن خطا پرهیز کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک خطای اعتبارسنجی سفارشی بسازید و پیام آن را با cause گزارش کنید."],
        "function level1() { throw new Error('deep error'); }\nfunction level2() { level1(); }\ntry {\n  level2();\n} catch (error) {\n  console.log('Handled at top:', error.message);\n}\n// JavaScript lesson 741: Error Propagation",
        "خروجی نمونه:\nHandled at top: deep error\nنکته: خروجی مثال درس «Error Propagation» را با مفهوم آن مقایسه کنید.",
        "خطاها را در لبه‌های ورودی و عملیات I/O بررسی کنید و همیشه Promiseها را catch کنید.",
        "javascript");

    add(742,
        "Nested Error Handling",
        "این درس به موضوع «Nested Error Handling» در بخش مدیریت خطا می‌پردازد. Error object، try/catch/finally، throw، انواع خطاهای داخلی، خطاهای سفارشی و رفتار async را مدیریت می‌کنید.",
        ["Nested Error Handling: سناریوی خطای موردنظر را با try/catch یا throw بازسازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Nested Error Handling: نوع خطا، پیام و cause را حفظ کنید و از بلعیدن خطا پرهیز کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک خطای اعتبارسنجی سفارشی بسازید و پیام آن را با cause گزارش کنید."],
        "function level1() { throw new Error('deep error'); }\nfunction level2() { level1(); }\ntry {\n  level2();\n} catch (error) {\n  console.log('Handled at top:', error.message);\n}\n// JavaScript lesson 742: Nested Error Handling",
        "خروجی نمونه:\nHandled at top: deep error\nنکته: خروجی مثال درس «Nested Error Handling» را با مفهوم آن مقایسه کنید.",
        "خطاها را در لبه‌های ورودی و عملیات I/O بررسی کنید و همیشه Promiseها را catch کنید.",
        "javascript");

    add(743,
        "Promise Error Handling",
        "این درس به موضوع «Promise Error Handling» در بخش مدیریت خطا می‌پردازد. Error object، try/catch/finally، throw، انواع خطاهای داخلی، خطاهای سفارشی و رفتار async را مدیریت می‌کنید.",
        ["Promise Error Handling: سناریوی خطای موردنظر را با try/catch یا throw بازسازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Promise Error Handling: نوع خطا، پیام و cause را حفظ کنید و از بلعیدن خطا پرهیز کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک خطای اعتبارسنجی سفارشی بسازید و پیام آن را با cause گزارش کنید."],
        "async function load() {\n  try {\n    await Promise.reject(new Error('Async failure'));\n  } catch (error) {\n    console.log('Handled:', error.message);\n  }\n}\nawait load();\n// JavaScript lesson 743: Promise Error Handling",
        "خروجی نمونه:\nHandled: Async failure\nنکته: خروجی مثال درس «Promise Error Handling» را با مفهوم آن مقایسه کنید.",
        "خطاها را در لبه‌های ورودی و عملیات I/O بررسی کنید و همیشه Promiseها را catch کنید.",
        "javascript");

    add(744,
        "Async Error Handling",
        "این درس به موضوع «Async Error Handling» در بخش مدیریت خطا می‌پردازد. Error object، try/catch/finally، throw، انواع خطاهای داخلی، خطاهای سفارشی و رفتار async را مدیریت می‌کنید.",
        ["Async Error Handling: سناریوی خطای موردنظر را با try/catch یا throw بازسازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Async Error Handling: نوع خطا، پیام و cause را حفظ کنید و از بلعیدن خطا پرهیز کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک خطای اعتبارسنجی سفارشی بسازید و پیام آن را با cause گزارش کنید."],
        "async function load() {\n  try {\n    await Promise.reject(new Error('Async failure'));\n  } catch (error) {\n    console.log('Handled:', error.message);\n  }\n}\nawait load();\n// JavaScript lesson 744: Async Error Handling",
        "خروجی نمونه:\nHandled: Async failure\nنکته: خروجی مثال درس «Async Error Handling» را با مفهوم آن مقایسه کنید.",
        "خطاها را در لبه‌های ورودی و عملیات I/O بررسی کنید و همیشه Promiseها را catch کنید.",
        "javascript");

    add(745,
        "Unhandled Promise Rejections",
        "این درس به موضوع «Unhandled Promise Rejections» در بخش مدیریت خطا می‌پردازد. Error object، try/catch/finally، throw، انواع خطاهای داخلی، خطاهای سفارشی و رفتار async را مدیریت می‌کنید.",
        ["Unhandled Promise Rejections: سناریوی خطای موردنظر را با try/catch یا throw بازسازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Unhandled Promise Rejections: نوع خطا، پیام و cause را حفظ کنید و از بلعیدن خطا پرهیز کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک خطای اعتبارسنجی سفارشی بسازید و پیام آن را با cause گزارش کنید."],
        "Promise.reject(new Error('Unhandled failure'))\n// JavaScript lesson 745: Unhandled Promise Rejections",
        "خروجی نمونه:\nUnhandledRejection event fires in Node.js\nنکته: در برنامه واقعی همیشه Promise را catch کنید یا از try/catch در async استفاده نمایید.",
        "خطاها را در لبه‌های ورودی و عملیات I/O بررسی کنید و همیشه Promiseها را catch کنید.",
        "javascript");

    add(746,
        "Global Error Events",
        "این درس به موضوع «Global Error Events» در بخش مدیریت خطا می‌پردازد. Error object، try/catch/finally، throw، انواع خطاهای داخلی، خطاهای سفارشی و رفتار async را مدیریت می‌کنید.",
        ["Global Error Events: سناریوی خطای موردنظر را با try/catch یا throw بازسازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Global Error Events: نوع خطا، پیام و cause را حفظ کنید و از بلعیدن خطا پرهیز کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک خطای اعتبارسنجی سفارشی بسازید و پیام آن را با cause گزارش کنید."],
        "window.addEventListener('error', event => {\n  console.log('Global error:', event.message);\n});\nwindow.addEventListener('unhandledrejection', event => {\n  console.log('Unhandled rejection:', event.reason);\n});\n// JavaScript lesson 746: Global Error Events",
        "خروجی نمونه:\nGlobal handlers listen for unexpected errors\nنکته: خروجی مثال درس «Global Error Events» را با مفهوم آن مقایسه کنید.",
        "خطاها را در لبه‌های ورودی و عملیات I/O بررسی کنید و همیشه Promiseها را catch کنید.",
        "javascript");

    add(747,
        "Error Recovery Strategies",
        "این درس به موضوع «Error Recovery Strategies» در بخش مدیریت خطا می‌پردازد. Error object، try/catch/finally، throw، انواع خطاهای داخلی، خطاهای سفارشی و رفتار async را مدیریت می‌کنید.",
        ["Error Recovery Strategies: سناریوی خطای موردنظر را با try/catch یا throw بازسازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Error Recovery Strategies: نوع خطا، پیام و cause را حفظ کنید و از بلعیدن خطا پرهیز کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک خطای اعتبارسنجی سفارشی بسازید و پیام آن را با cause گزارش کنید."],
        "const fallback = { name: 'Guest' };\nfunction safeParse(text) {\n  try { return JSON.parse(text); }\n  catch { return fallback; }\n}\nconsole.log(safeParse('invalid'));\n// JavaScript lesson 747: Error Recovery Strategies",
        "خروجی نمونه:\n{ name: 'Guest' }\nنکته: خروجی مثال درس «Error Recovery Strategies» را با مفهوم آن مقایسه کنید.",
        "خطاها را در لبه‌های ورودی و عملیات I/O بررسی کنید و همیشه Promiseها را catch کنید.",
        "javascript");

})();
