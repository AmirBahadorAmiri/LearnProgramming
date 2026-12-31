(function () {
    const add = typescriptGroup("40. Error Handling and Debugging");

    add(871,
        "Introduction to Error Handling",
        "Introduction to Error Handling: مدیریت خطا و اشکال‌زدایی در TypeScript شامل خطاهای کامپایل، خطاهای زمان اجرا، try/catch و ابزارهای debugger است.",
        ["Introduction to Error Handling: TypeScript خطاهای نوع و نحو را پیش از اجرا گزارش می‌کند، اما خطاهای زمان اجرا با Error، throw و try/catch مدیریت می‌شوند.", "Introduction to Error Handling: Source mapها اجرای JavaScript را به TypeScript نگاشت می‌کنند و breakpoint، watch expression و VS Code دیباگ را ممکن می‌سازند.", "این درس بخشی از «40. Error Handling and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Introduction to Error Handling\nconst error = new Error(\"Something failed\");\nconsole.log(error.name, error.message);",
        "Error Something failed",
        "خطاهای unknown را narrow کن، پیام‌های حساس را به کاربر بیرونی نشان نده و برای هر خطای قابل انتظار مسیر بازیابی مشخص کن. (تمرین «Introduction to Error Handling» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(872,
        "Compile-Time Errors",
        "Compile-Time Errors: مدیریت خطا و اشکال‌زدایی در TypeScript شامل خطاهای کامپایل، خطاهای زمان اجرا، try/catch و ابزارهای debugger است.",
        ["Compile-Time Errors: TypeScript خطاهای نوع و نحو را پیش از اجرا گزارش می‌کند، اما خطاهای زمان اجرا با Error، throw و try/catch مدیریت می‌شوند.", "Compile-Time Errors: Source mapها اجرای JavaScript را به TypeScript نگاشت می‌کنند و breakpoint، watch expression و VS Code دیباگ را ممکن می‌سازند.", "این درس بخشی از «40. Error Handling and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Compile-Time Errors\nconst value: number = 5;\n// const bad: number = \"text\" would be a compile-time error\nconsole.log(value);",
        "5",
        "خطاهای unknown را narrow کن، پیام‌های حساس را به کاربر بیرونی نشان نده و برای هر خطای قابل انتظار مسیر بازیابی مشخص کن. (تمرین «Compile-Time Errors» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(873,
        "Runtime Errors",
        "Runtime Errors: مدیریت خطا و اشکال‌زدایی در TypeScript شامل خطاهای کامپایل، خطاهای زمان اجرا، try/catch و ابزارهای debugger است.",
        ["Runtime Errors: TypeScript خطاهای نوع و نحو را پیش از اجرا گزارش می‌کند، اما خطاهای زمان اجرا با Error، throw و try/catch مدیریت می‌شوند.", "Runtime Errors: Source mapها اجرای JavaScript را به TypeScript نگاشت می‌کنند و breakpoint، watch expression و VS Code دیباگ را ممکن می‌سازند.", "این درس بخشی از «40. Error Handling and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Runtime Errors\nconst syntaxNote = \"A syntax error prevents compilation\";\ntry {\n  throw new Error(\"runtime failure\");\n} catch (error) {\n  console.log(syntaxNote, \"-\", (error as Error).message);\n}",
        "A syntax error prevents compilation - runtime failure",
        "خطاهای unknown را narrow کن، پیام‌های حساس را به کاربر بیرونی نشان نده و برای هر خطای قابل انتظار مسیر بازیابی مشخص کن. (تمرین «Runtime Errors» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(874,
        "Type Errors",
        "Type Errors: مدیریت خطا و اشکال‌زدایی در TypeScript شامل خطاهای کامپایل، خطاهای زمان اجرا، try/catch و ابزارهای debugger است.",
        ["Type Errors: TypeScript خطاهای نوع و نحو را پیش از اجرا گزارش می‌کند، اما خطاهای زمان اجرا با Error، throw و try/catch مدیریت می‌شوند.", "Type Errors: Source mapها اجرای JavaScript را به TypeScript نگاشت می‌کنند و breakpoint، watch expression و VS Code دیباگ را ممکن می‌سازند.", "این درس بخشی از «40. Error Handling and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Errors\nconst value: number = 5;\n// const bad: number = \"text\" would be a compile-time error\nconsole.log(value);",
        "5",
        "خطاهای unknown را narrow کن، پیام‌های حساس را به کاربر بیرونی نشان نده و برای هر خطای قابل انتظار مسیر بازیابی مشخص کن. (تمرین «Type Errors» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(875,
        "Syntax Errors",
        "Syntax Errors: مدیریت خطا و اشکال‌زدایی در TypeScript شامل خطاهای کامپایل، خطاهای زمان اجرا، try/catch و ابزارهای debugger است.",
        ["Syntax Errors: TypeScript خطاهای نوع و نحو را پیش از اجرا گزارش می‌کند، اما خطاهای زمان اجرا با Error، throw و try/catch مدیریت می‌شوند.", "Syntax Errors: Source mapها اجرای JavaScript را به TypeScript نگاشت می‌کنند و breakpoint، watch expression و VS Code دیباگ را ممکن می‌سازند.", "این درس بخشی از «40. Error Handling and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Syntax Errors\nconst syntaxNote = \"A syntax error prevents compilation\";\ntry {\n  throw new Error(\"runtime failure\");\n} catch (error) {\n  console.log(syntaxNote, \"-\", (error as Error).message);\n}",
        "A syntax error prevents compilation - runtime failure",
        "خطاهای unknown را narrow کن، پیام‌های حساس را به کاربر بیرونی نشان نده و برای هر خطای قابل انتظار مسیر بازیابی مشخص کن. (تمرین «Syntax Errors» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(876,
        "Error Object",
        "Error Object: مدیریت خطا و اشکال‌زدایی در TypeScript شامل خطاهای کامپایل، خطاهای زمان اجرا، try/catch و ابزارهای debugger است.",
        ["Error Object: TypeScript خطاهای نوع و نحو را پیش از اجرا گزارش می‌کند، اما خطاهای زمان اجرا با Error، throw و try/catch مدیریت می‌شوند.", "Error Object: Source mapها اجرای JavaScript را به TypeScript نگاشت می‌کنند و breakpoint، watch expression و VS Code دیباگ را ممکن می‌سازند.", "این درس بخشی از «40. Error Handling and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Error Object\nconst error = new Error(\"Something failed\");\nconsole.log(error.name, error.message);",
        "Error Something failed",
        "خطاهای unknown را narrow کن، پیام‌های حساس را به کاربر بیرونی نشان نده و برای هر خطای قابل انتظار مسیر بازیابی مشخص کن. (تمرین «Error Object» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(877,
        "try...catch",
        "try...catch: مدیریت خطا و اشکال‌زدایی در TypeScript شامل خطاهای کامپایل، خطاهای زمان اجرا، try/catch و ابزارهای debugger است.",
        ["try...catch: TypeScript خطاهای نوع و نحو را پیش از اجرا گزارش می‌کند، اما خطاهای زمان اجرا با Error، throw و try/catch مدیریت می‌شوند.", "try...catch: Source mapها اجرای JavaScript را به TypeScript نگاشت می‌کنند و breakpoint، watch expression و VS Code دیباگ را ممکن می‌سازند.", "این درس بخشی از «40. Error Handling and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// try...catch\ntry {\n  throw new Error(\"thrown\");\n} catch (error) {\n  console.log((error as Error).message);\n}",
        "thrown",
        "خطاهای unknown را narrow کن، پیام‌های حساس را به کاربر بیرونی نشان نده و برای هر خطای قابل انتظار مسیر بازیابی مشخص کن. (تمرین «try...catch» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(878,
        "throw Statement",
        "throw Statement: مدیریت خطا و اشکال‌زدایی در TypeScript شامل خطاهای کامپایل، خطاهای زمان اجرا، try/catch و ابزارهای debugger است.",
        ["throw Statement: TypeScript خطاهای نوع و نحو را پیش از اجرا گزارش می‌کند، اما خطاهای زمان اجرا با Error، throw و try/catch مدیریت می‌شوند.", "throw Statement: Source mapها اجرای JavaScript را به TypeScript نگاشت می‌کنند و breakpoint، watch expression و VS Code دیباگ را ممکن می‌سازند.", "این درس بخشی از «40. Error Handling and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// throw Statement\ntry {\n  throw new Error(\"thrown\");\n} catch (error) {\n  console.log((error as Error).message);\n}",
        "thrown",
        "خطاهای unknown را narrow کن، پیام‌های حساس را به کاربر بیرونی نشان نده و برای هر خطای قابل انتظار مسیر بازیابی مشخص کن. (تمرین «throw Statement» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(879,
        "Custom Error Classes",
        "Custom Error Classes: مدیریت خطا و اشکال‌زدایی در TypeScript شامل خطاهای کامپایل، خطاهای زمان اجرا، try/catch و ابزارهای debugger است.",
        ["Custom Error Classes: TypeScript خطاهای نوع و نحو را پیش از اجرا گزارش می‌کند، اما خطاهای زمان اجرا با Error، throw و try/catch مدیریت می‌شوند.", "Custom Error Classes: Source mapها اجرای JavaScript را به TypeScript نگاشت می‌کنند و breakpoint، watch expression و VS Code دیباگ را ممکن می‌سازند.", "این درس بخشی از «40. Error Handling and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Custom Error Classes\nclass ValidationError extends Error {\n  constructor(message: string) {\n    super(message);\n    this.name = \"ValidationError\";\n  }\n}\nconst error = new ValidationError(\"Invalid input\");\nconsole.log(error instanceof ValidationError, error.message);",
        "true Invalid input",
        "خطاهای unknown را narrow کن، پیام‌های حساس را به کاربر بیرونی نشان نده و برای هر خطای قابل انتظار مسیر بازیابی مشخص کن. (تمرین «Custom Error Classes» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(880,
        "Error Type Narrowing",
        "Error Type Narrowing: مدیریت خطا و اشکال‌زدایی در TypeScript شامل خطاهای کامپایل، خطاهای زمان اجرا، try/catch و ابزارهای debugger است.",
        ["Error Type Narrowing: TypeScript خطاهای نوع و نحو را پیش از اجرا گزارش می‌کند، اما خطاهای زمان اجرا با Error، throw و try/catch مدیریت می‌شوند.", "Error Type Narrowing: Source mapها اجرای JavaScript را به TypeScript نگاشت می‌کنند و breakpoint، watch expression و VS Code دیباگ را ممکن می‌سازند.", "این درس بخشی از «40. Error Handling and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Error Type Narrowing\nfunction handle(error: unknown): string {\n  if (error instanceof Error) return error.message;\n  return String(error);\n}\nconsole.log(handle(new Error(\"failed\")), handle(\"raw\"));",
        "failed raw",
        "خطاهای unknown را narrow کن، پیام‌های حساس را به کاربر بیرونی نشان نده و برای هر خطای قابل انتظار مسیر بازیابی مشخص کن. (تمرین «Error Type Narrowing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(881,
        "Unknown Error Handling",
        "Unknown Error Handling: مدیریت خطا و اشکال‌زدایی در TypeScript شامل خطاهای کامپایل، خطاهای زمان اجرا، try/catch و ابزارهای debugger است.",
        ["Unknown Error Handling: TypeScript خطاهای نوع و نحو را پیش از اجرا گزارش می‌کند، اما خطاهای زمان اجرا با Error، throw و try/catch مدیریت می‌شوند.", "Unknown Error Handling: Source mapها اجرای JavaScript را به TypeScript نگاشت می‌کنند و breakpoint، watch expression و VS Code دیباگ را ممکن می‌سازند.", "این درس بخشی از «40. Error Handling and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Unknown Error Handling\nfunction handle(error: unknown): string {\n  if (error instanceof Error) return error.message;\n  return String(error);\n}\nconsole.log(handle(new Error(\"failed\")), handle(\"raw\"));",
        "failed raw",
        "خطاهای unknown را narrow کن، پیام‌های حساس را به کاربر بیرونی نشان نده و برای هر خطای قابل انتظار مسیر بازیابی مشخص کن. (تمرین «Unknown Error Handling» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(882,
        "Promise Error Handling",
        "Promise Error Handling: مدیریت خطا و اشکال‌زدایی در TypeScript شامل خطاهای کامپایل، خطاهای زمان اجرا، try/catch و ابزارهای debugger است.",
        ["Promise Error Handling: TypeScript خطاهای نوع و نحو را پیش از اجرا گزارش می‌کند، اما خطاهای زمان اجرا با Error، throw و try/catch مدیریت می‌شوند.", "Promise Error Handling: Source mapها اجرای JavaScript را به TypeScript نگاشت می‌کنند و breakpoint، watch expression و VS Code دیباگ را ممکن می‌سازند.", "این درس بخشی از «40. Error Handling and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Promise Error Handling\nPromise.reject(new Error(\"promise failed\"))\n  .catch(error => console.log(error.message));",
        "promise failed",
        "خطاهای unknown را narrow کن، پیام‌های حساس را به کاربر بیرونی نشان نده و برای هر خطای قابل انتظار مسیر بازیابی مشخص کن. (تمرین «Promise Error Handling» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(883,
        "Async Error Handling",
        "Async Error Handling: مدیریت خطا و اشکال‌زدایی در TypeScript شامل خطاهای کامپایل، خطاهای زمان اجرا، try/catch و ابزارهای debugger است.",
        ["Async Error Handling: TypeScript خطاهای نوع و نحو را پیش از اجرا گزارش می‌کند، اما خطاهای زمان اجرا با Error، throw و try/catch مدیریت می‌شوند.", "Async Error Handling: Source mapها اجرای JavaScript را به TypeScript نگاشت می‌کنند و breakpoint، watch expression و VS Code دیباگ را ممکن می‌سازند.", "این درس بخشی از «40. Error Handling and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Async Error Handling\nasync function run(): Promise<void> {\n  try {\n    await Promise.reject(new Error(\"async failed\"));\n  } catch (error) {\n    console.log((error as Error).message);\n  }\n}\nrun();",
        "async failed",
        "خطاهای unknown را narrow کن، پیام‌های حساس را به کاربر بیرونی نشان نده و برای هر خطای قابل انتظار مسیر بازیابی مشخص کن. (تمرین «Async Error Handling» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(884,
        "Debugging TypeScript",
        "Debugging TypeScript: مدیریت خطا و اشکال‌زدایی در TypeScript شامل خطاهای کامپایل، خطاهای زمان اجرا، try/catch و ابزارهای debugger است.",
        ["Debugging TypeScript: TypeScript خطاهای نوع و نحو را پیش از اجرا گزارش می‌کند، اما خطاهای زمان اجرا با Error، throw و try/catch مدیریت می‌شوند.", "Debugging TypeScript: Source mapها اجرای JavaScript را به TypeScript نگاشت می‌کنند و breakpoint، watch expression و VS Code دیباگ را ممکن می‌سازند.", "این درس بخشی از «40. Error Handling and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Debugging TypeScript\n// source maps map compiled JavaScript back to TypeScript\nconst value = 42;\nconsole.log(value);",
        "42",
        "خطاهای unknown را narrow کن، پیام‌های حساس را به کاربر بیرونی نشان نده و برای هر خطای قابل انتظار مسیر بازیابی مشخص کن. (تمرین «Debugging TypeScript» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(885,
        "Source Map Debugging",
        "Source Map Debugging: مدیریت خطا و اشکال‌زدایی در TypeScript شامل خطاهای کامپایل، خطاهای زمان اجرا، try/catch و ابزارهای debugger است.",
        ["Source Map Debugging: TypeScript خطاهای نوع و نحو را پیش از اجرا گزارش می‌کند، اما خطاهای زمان اجرا با Error، throw و try/catch مدیریت می‌شوند.", "Source Map Debugging: Source mapها اجرای JavaScript را به TypeScript نگاشت می‌کنند و breakpoint، watch expression و VS Code دیباگ را ممکن می‌سازند.", "این درس بخشی از «40. Error Handling and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Source Map Debugging\n// source maps map compiled JavaScript back to TypeScript\nconst value = 42;\nconsole.log(value);",
        "42",
        "خطاهای unknown را narrow کن، پیام‌های حساس را به کاربر بیرونی نشان نده و برای هر خطای قابل انتظار مسیر بازیابی مشخص کن. (تمرین «Source Map Debugging» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(886,
        "Breakpoints",
        "Breakpoints: مدیریت خطا و اشکال‌زدایی در TypeScript شامل خطاهای کامپایل، خطاهای زمان اجرا، try/catch و ابزارهای debugger است.",
        ["Breakpoints: TypeScript خطاهای نوع و نحو را پیش از اجرا گزارش می‌کند، اما خطاهای زمان اجرا با Error، throw و try/catch مدیریت می‌شوند.", "Breakpoints: Source mapها اجرای JavaScript را به TypeScript نگاشت می‌کنند و breakpoint، watch expression و VS Code دیباگ را ممکن می‌سازند.", "این درس بخشی از «40. Error Handling and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Breakpoints\nlet total = 0;\nfor (const number of [1, 2]) total += number;\nconsole.log(total);",
        "3",
        "خطاهای unknown را narrow کن، پیام‌های حساس را به کاربر بیرونی نشان نده و برای هر خطای قابل انتظار مسیر بازیابی مشخص کن. (تمرین «Breakpoints» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(887,
        "Watch Expressions",
        "Watch Expressions: مدیریت خطا و اشکال‌زدایی در TypeScript شامل خطاهای کامپایل، خطاهای زمان اجرا، try/catch و ابزارهای debugger است.",
        ["Watch Expressions: TypeScript خطاهای نوع و نحو را پیش از اجرا گزارش می‌کند، اما خطاهای زمان اجرا با Error، throw و try/catch مدیریت می‌شوند.", "Watch Expressions: Source mapها اجرای JavaScript را به TypeScript نگاشت می‌کنند و breakpoint، watch expression و VS Code دیباگ را ممکن می‌سازند.", "این درس بخشی از «40. Error Handling and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Watch Expressions\nlet total = 0;\nfor (const number of [1, 2]) total += number;\nconsole.log(total);",
        "3",
        "خطاهای unknown را narrow کن، پیام‌های حساس را به کاربر بیرونی نشان نده و برای هر خطای قابل انتظار مسیر بازیابی مشخص کن. (تمرین «Watch Expressions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(888,
        "Debugging in Visual Studio Code",
        "Debugging in Visual Studio Code: مدیریت خطا و اشکال‌زدایی در TypeScript شامل خطاهای کامپایل، خطاهای زمان اجرا، try/catch و ابزارهای debugger است.",
        ["Debugging in Visual Studio Code: TypeScript خطاهای نوع و نحو را پیش از اجرا گزارش می‌کند، اما خطاهای زمان اجرا با Error، throw و try/catch مدیریت می‌شوند.", "Debugging in Visual Studio Code: Source mapها اجرای JavaScript را به TypeScript نگاشت می‌کنند و breakpoint، watch expression و VS Code دیباگ را ممکن می‌سازند.", "این درس بخشی از «40. Error Handling and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Debugging in Visual Studio Code\n// launch.json uses \"type\": \"node\" and \"program\": \"dist/index.js\"\nconsole.log(\"VS Code debugger launched\");",
        "VS Code debugger launched",
        "خطاهای unknown را narrow کن، پیام‌های حساس را به کاربر بیرونی نشان نده و برای هر خطای قابل انتظار مسیر بازیابی مشخص کن. (تمرین «Debugging in Visual Studio Code» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(889,
        "Common TypeScript Errors",
        "Common TypeScript Errors: مدیریت خطا و اشکال‌زدایی در TypeScript شامل خطاهای کامپایل، خطاهای زمان اجرا، try/catch و ابزارهای debugger است.",
        ["Common TypeScript Errors: TypeScript خطاهای نوع و نحو را پیش از اجرا گزارش می‌کند، اما خطاهای زمان اجرا با Error، throw و try/catch مدیریت می‌شوند.", "Common TypeScript Errors: Source mapها اجرای JavaScript را به TypeScript نگاشت می‌کنند و breakpoint، watch expression و VS Code دیباگ را ممکن می‌سازند.", "این درس بخشی از «40. Error Handling and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Common TypeScript Errors\n// Common errors: TS2322 type mismatch, TS2339 missing property\nconsole.log(\"Read the error code and fix the root type\");",
        "Read the error code and fix the root type",
        "خطاهای unknown را narrow کن، پیام‌های حساس را به کاربر بیرونی نشان نده و برای هر خطای قابل انتظار مسیر بازیابی مشخص کن. (تمرین «Common TypeScript Errors» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(890,
        "Troubleshooting",
        "Troubleshooting: مدیریت خطا و اشکال‌زدایی در TypeScript شامل خطاهای کامپایل، خطاهای زمان اجرا، try/catch و ابزارهای debugger است.",
        ["Troubleshooting: TypeScript خطاهای نوع و نحو را پیش از اجرا گزارش می‌کند، اما خطاهای زمان اجرا با Error، throw و try/catch مدیریت می‌شوند.", "Troubleshooting: Source mapها اجرای JavaScript را به TypeScript نگاشت می‌کنند و breakpoint، watch expression و VS Code دیباگ را ممکن می‌سازند.", "این درس بخشی از «40. Error Handling and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Troubleshooting\n// Common errors: TS2322 type mismatch, TS2339 missing property\nconsole.log(\"Read the error code and fix the root type\");",
        "Read the error code and fix the root type",
        "خطاهای unknown را narrow کن، پیام‌های حساس را به کاربر بیرونی نشان نده و برای هر خطای قابل انتظار مسیر بازیابی مشخص کن. (تمرین «Troubleshooting» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(891,
        "Error Handling Best Practices",
        "Error Handling Best Practices: مدیریت خطا و اشکال‌زدایی در TypeScript شامل خطاهای کامپایل، خطاهای زمان اجرا، try/catch و ابزارهای debugger است.",
        ["Error Handling Best Practices: TypeScript خطاهای نوع و نحو را پیش از اجرا گزارش می‌کند، اما خطاهای زمان اجرا با Error، throw و try/catch مدیریت می‌شوند.", "Error Handling Best Practices: Source mapها اجرای JavaScript را به TypeScript نگاشت می‌کنند و breakpoint، watch expression و VS Code دیباگ را ممکن می‌سازند.", "این درس بخشی از «40. Error Handling and Debugging» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Error Handling Best Practices\nfunction safeParse(value: string): string | null {\n  try { return JSON.parse(value); } catch { return null; }\n}\nconsole.log(safeParse(\"bad\"));",
        "null",
        "خطاهای unknown را narrow کن، پیام‌های حساس را به کاربر بیرونی نشان نده و برای هر خطای قابل انتظار مسیر بازیابی مشخص کن. (تمرین «Error Handling Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
