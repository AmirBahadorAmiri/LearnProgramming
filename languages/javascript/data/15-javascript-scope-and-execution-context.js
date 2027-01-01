(function () {
    const add = jsGroup("15. JavaScript Scope and Execution Context");

    add(501,
        "Introduction to Scope",
        "این درس به موضوع «Introduction to Scope» در بخش دامنه و زمینه اجرا می‌پردازد. دامنه سراسری، تابعی، بلوکی و ماژول، زنجیره دامنه، hoisting، TDZ، پشته فراخوانی و حافظه را می‌فهمید.",
        ["Introduction to Scope: رفتار دامنه موردنظر را با متغیری درون بلوک یا تابع نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Introduction to Scope: تفاوت var از نظر hoisting با let/const و دامنه بلوکی را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک متغیر سراسری را به دامنه تابع منتقل کنید و نتیجه را مقایسه کنید."],
        "const globalVar = 'global';\nfunction outer() {\n  const outerVar = 'outer';\n  function inner() {\n    console.log(globalVar, outerVar);\n  }\n  inner();\n}\nouter();\n// JavaScript lesson 501: Introduction to Scope",
        "خروجی نمونه:\nglobal outer\nنکته: خروجی مثال درس «Introduction to Scope» را با مفهوم آن مقایسه کنید.",
        "دامنه متغیرها را کوچک نگه دارید و برای جلوگیری از تداخل نام، از بلوک و ماژول استفاده کنید.",
        "javascript");

    add(502,
        "Global Scope",
        "این درس به موضوع «Global Scope» در بخش دامنه و زمینه اجرا می‌پردازد. دامنه سراسری، تابعی، بلوکی و ماژول، زنجیره دامنه، hoisting، TDZ، پشته فراخوانی و حافظه را می‌فهمید.",
        ["Global Scope: رفتار دامنه موردنظر را با متغیری درون بلوک یا تابع نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Global Scope: تفاوت var از نظر hoisting با let/const و دامنه بلوکی را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک متغیر سراسری را به دامنه تابع منتقل کنید و نتیجه را مقایسه کنید."],
        "const appName = 'Course';\nfunction show() { return appName; }\nconsole.log(show());\nconsole.log(typeof globalThis);\n// JavaScript lesson 502: Global Scope",
        "خروجی نمونه:\nCourse\nobject\nنکته: خروجی مثال درس «Global Scope» را با مفهوم آن مقایسه کنید.",
        "دامنه متغیرها را کوچک نگه دارید و برای جلوگیری از تداخل نام، از بلوک و ماژول استفاده کنید.",
        "javascript");

    add(503,
        "Function Scope",
        "این درس به موضوع «Function Scope» در بخش دامنه و زمینه اجرا می‌پردازد. دامنه سراسری، تابعی، بلوکی و ماژول، زنجیره دامنه، hoisting، TDZ، پشته فراخوانی و حافظه را می‌فهمید.",
        ["Function Scope: رفتار دامنه موردنظر را با متغیری درون بلوک یا تابع نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Function Scope: تفاوت var از نظر hoisting با let/const و دامنه بلوکی را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک متغیر سراسری را به دامنه تابع منتقل کنید و نتیجه را مقایسه کنید."],
        "function test() {\n  var local = 'only here';\n  console.log(local);\n}\ntest();\nconsole.log(typeof local);\n// JavaScript lesson 503: Function Scope",
        "خروجی نمونه:\nonly here\nundefined\nنکته: خروجی مثال درس «Function Scope» را با مفهوم آن مقایسه کنید.",
        "دامنه متغیرها را کوچک نگه دارید و برای جلوگیری از تداخل نام، از بلوک و ماژول استفاده کنید.",
        "javascript");

    add(504,
        "Block Scope",
        "این درس به موضوع «Block Scope» در بخش دامنه و زمینه اجرا می‌پردازد. دامنه سراسری، تابعی، بلوکی و ماژول، زنجیره دامنه، hoisting، TDZ، پشته فراخوانی و حافظه را می‌فهمید.",
        ["Block Scope: رفتار دامنه موردنظر را با متغیری درون بلوک یا تابع نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Block Scope: تفاوت var از نظر hoisting با let/const و دامنه بلوکی را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک متغیر سراسری را به دامنه تابع منتقل کنید و نتیجه را مقایسه کنید."],
        "if (true) {\n  let inside = 'yes';\n  console.log(inside);\n}\nconsole.log(typeof inside);\n// JavaScript lesson 504: Block Scope",
        "خروجی نمونه:\nyes\nundefined\nنکته: خروجی مثال درس «Block Scope» را با مفهوم آن مقایسه کنید.",
        "دامنه متغیرها را کوچک نگه دارید و برای جلوگیری از تداخل نام، از بلوک و ماژول استفاده کنید.",
        "javascript");

    add(505,
        "Lexical Scope",
        "این درس به موضوع «Lexical Scope» در بخش دامنه و زمینه اجرا می‌پردازد. دامنه سراسری، تابعی، بلوکی و ماژول، زنجیره دامنه، hoisting، TDZ، پشته فراخوانی و حافظه را می‌فهمید.",
        ["Lexical Scope: رفتار دامنه موردنظر را با متغیری درون بلوک یا تابع نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Lexical Scope: تفاوت var از نظر hoisting با let/const و دامنه بلوکی را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک متغیر سراسری را به دامنه تابع منتقل کنید و نتیجه را مقایسه کنید."],
        "const name = 'outer';\nfunction show() {\n  const name = 'inner';\n  return name;\n}\nconsole.log(show(), name);\n// JavaScript lesson 505: Lexical Scope",
        "خروجی نمونه:\ninner outer\nنکته: خروجی مثال درس «Lexical Scope» را با مفهوم آن مقایسه کنید.",
        "دامنه متغیرها را کوچک نگه دارید و برای جلوگیری از تداخل نام، از بلوک و ماژول استفاده کنید.",
        "javascript");

    add(506,
        "Module Scope",
        "این درس به موضوع «Module Scope» در بخش دامنه و زمینه اجرا می‌پردازد. دامنه سراسری، تابعی، بلوکی و ماژول، زنجیره دامنه، hoisting، TDZ، پشته فراخوانی و حافظه را می‌فهمید.",
        ["Module Scope: رفتار دامنه موردنظر را با متغیری درون بلوک یا تابع نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Module Scope: تفاوت var از نظر hoisting با let/const و دامنه بلوکی را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک متغیر سراسری را به دامنه تابع منتقل کنید و نتیجه را مقایسه کنید."],
        "// Top-level variables in an ES module are module-scoped\nconst secret = 'module only';\nfunction getSecret() { return secret; }\nconsole.log(getSecret());\nconsole.log(typeof window !== 'undefined' ? typeof window.secret : 'undefined');\n// JavaScript lesson 506: Module Scope",
        "خروجی نمونه:\nmodule only\nundefined\nنکته: خروجی مثال درس «Module Scope» را با مفهوم آن مقایسه کنید.",
        "دامنه متغیرها را کوچک نگه دارید و برای جلوگیری از تداخل نام، از بلوک و ماژول استفاده کنید.",
        "javascript");

    add(507,
        "Scope Chain",
        "این درس به موضوع «Scope Chain» در بخش دامنه و زمینه اجرا می‌پردازد. دامنه سراسری، تابعی، بلوکی و ماژول، زنجیره دامنه، hoisting، TDZ، پشته فراخوانی و حافظه را می‌فهمید.",
        ["Scope Chain: رفتار دامنه موردنظر را با متغیری درون بلوک یا تابع نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Scope Chain: تفاوت var از نظر hoisting با let/const و دامنه بلوکی را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک متغیر سراسری را به دامنه تابع منتقل کنید و نتیجه را مقایسه کنید."],
        "const globalVar = 'global';\nfunction outer() {\n  const outerVar = 'outer';\n  function inner() {\n    console.log(globalVar, outerVar);\n  }\n  inner();\n}\nouter();\n// JavaScript lesson 507: Scope Chain",
        "خروجی نمونه:\nglobal outer\nنکته: خروجی مثال درس «Scope Chain» را با مفهوم آن مقایسه کنید.",
        "دامنه متغیرها را کوچک نگه دارید و برای جلوگیری از تداخل نام، از بلوک و ماژول استفاده کنید.",
        "javascript");

    add(508,
        "Variable Shadowing",
        "این درس به موضوع «Variable Shadowing» در بخش دامنه و زمینه اجرا می‌پردازد. دامنه سراسری، تابعی، بلوکی و ماژول، زنجیره دامنه، hoisting، TDZ، پشته فراخوانی و حافظه را می‌فهمید.",
        ["Variable Shadowing: رفتار دامنه موردنظر را با متغیری درون بلوک یا تابع نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Variable Shadowing: تفاوت var از نظر hoisting با let/const و دامنه بلوکی را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک متغیر سراسری را به دامنه تابع منتقل کنید و نتیجه را مقایسه کنید."],
        "let value = 'global';\n{\n  let value = 'block';\n  console.log(value);\n}\nconsole.log(value);\n// JavaScript lesson 508: Variable Shadowing",
        "خروجی نمونه:\nblock\nglobal\nنکته: خروجی مثال درس «Variable Shadowing» را با مفهوم آن مقایسه کنید.",
        "دامنه متغیرها را کوچک نگه دارید و برای جلوگیری از تداخل نام، از بلوک و ماژول استفاده کنید.",
        "javascript");

    add(509,
        "Hoisting",
        "این درس به موضوع «Hoisting» در بخش دامنه و زمینه اجرا می‌پردازد. دامنه سراسری، تابعی، بلوکی و ماژول، زنجیره دامنه، hoisting، TDZ، پشته فراخوانی و حافظه را می‌فهمید.",
        ["Hoisting: رفتار دامنه موردنظر را با متغیری درون بلوک یا تابع نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Hoisting: تفاوت var از نظر hoisting با let/const و دامنه بلوکی را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک متغیر سراسری را به دامنه تابع منتقل کنید و نتیجه را مقایسه کنید."],
        "console.log(hoisted);\nvar hoisted = 1;\ntry {\n  console.log(notReady);\n} catch (error) {\n  console.log(error.name);\n}\nlet notReady = 2;\n// JavaScript lesson 509: Hoisting",
        "خروجی نمونه:\nundefined\nReferenceError\nنکته: خروجی مثال درس «Hoisting» را با مفهوم آن مقایسه کنید.",
        "دامنه متغیرها را کوچک نگه دارید و برای جلوگیری از تداخل نام، از بلوک و ماژول استفاده کنید.",
        "javascript");

    add(510,
        "Temporal Dead Zone",
        "این درس به موضوع «Temporal Dead Zone» در بخش دامنه و زمینه اجرا می‌پردازد. دامنه سراسری، تابعی، بلوکی و ماژول، زنجیره دامنه، hoisting، TDZ، پشته فراخوانی و حافظه را می‌فهمید.",
        ["Temporal Dead Zone: رفتار دامنه موردنظر را با متغیری درون بلوک یا تابع نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Temporal Dead Zone: تفاوت var از نظر hoisting با let/const و دامنه بلوکی را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک متغیر سراسری را به دامنه تابع منتقل کنید و نتیجه را مقایسه کنید."],
        "try {\n  console.log(value);\n} catch (error) {\n  console.log(error.name);\n}\nlet value = 10;\n// JavaScript lesson 510: Temporal Dead Zone",
        "خروجی نمونه:\nReferenceError\nنکته: خروجی مثال درس «Temporal Dead Zone» را با مفهوم آن مقایسه کنید.",
        "دامنه متغیرها را کوچک نگه دارید و برای جلوگیری از تداخل نام، از بلوک و ماژول استفاده کنید.",
        "javascript");

    add(511,
        "Execution Context",
        "این درس به موضوع «Execution Context» در بخش دامنه و زمینه اجرا می‌پردازد. دامنه سراسری، تابعی، بلوکی و ماژول، زنجیره دامنه، hoisting، TDZ، پشته فراخوانی و حافظه را می‌فهمید.",
        ["Execution Context: رفتار دامنه موردنظر را با متغیری درون بلوک یا تابع نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Execution Context: تفاوت var از نظر hoisting با let/const و دامنه بلوکی را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک متغیر سراسری را به دامنه تابع منتقل کنید و نتیجه را مقایسه کنید."],
        "function first() {\n  second();\n  console.log('first');\n}\nfunction second() {\n  console.log('second');\n}\nfirst();\n// JavaScript lesson 511: Execution Context",
        "خروجی نمونه:\nsecond\nfirst\nنکته: خروجی مثال درس «Execution Context» را با مفهوم آن مقایسه کنید.",
        "دامنه متغیرها را کوچک نگه دارید و برای جلوگیری از تداخل نام، از بلوک و ماژول استفاده کنید.",
        "javascript");

    add(512,
        "Global Execution Context",
        "این درس به موضوع «Global Execution Context» در بخش دامنه و زمینه اجرا می‌پردازد. دامنه سراسری، تابعی، بلوکی و ماژول، زنجیره دامنه، hoisting، TDZ، پشته فراخوانی و حافظه را می‌فهمید.",
        ["Global Execution Context: رفتار دامنه موردنظر را با متغیری درون بلوک یا تابع نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Global Execution Context: تفاوت var از نظر hoisting با let/const و دامنه بلوکی را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک متغیر سراسری را به دامنه تابع منتقل کنید و نتیجه را مقایسه کنید."],
        "function first() {\n  second();\n  console.log('first');\n}\nfunction second() {\n  console.log('second');\n}\nfirst();\n// JavaScript lesson 512: Global Execution Context",
        "خروجی نمونه:\nsecond\nfirst\nنکته: خروجی مثال درس «Global Execution Context» را با مفهوم آن مقایسه کنید.",
        "دامنه متغیرها را کوچک نگه دارید و برای جلوگیری از تداخل نام، از بلوک و ماژول استفاده کنید.",
        "javascript");

    add(513,
        "Function Execution Context",
        "این درس به موضوع «Function Execution Context» در بخش دامنه و زمینه اجرا می‌پردازد. دامنه سراسری، تابعی، بلوکی و ماژول، زنجیره دامنه، hoisting، TDZ، پشته فراخوانی و حافظه را می‌فهمید.",
        ["Function Execution Context: رفتار دامنه موردنظر را با متغیری درون بلوک یا تابع نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Function Execution Context: تفاوت var از نظر hoisting با let/const و دامنه بلوکی را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک متغیر سراسری را به دامنه تابع منتقل کنید و نتیجه را مقایسه کنید."],
        "function first() {\n  second();\n  console.log('first');\n}\nfunction second() {\n  console.log('second');\n}\nfirst();\n// JavaScript lesson 513: Function Execution Context",
        "خروجی نمونه:\nsecond\nfirst\nنکته: خروجی مثال درس «Function Execution Context» را با مفهوم آن مقایسه کنید.",
        "دامنه متغیرها را کوچک نگه دارید و برای جلوگیری از تداخل نام، از بلوک و ماژول استفاده کنید.",
        "javascript");

    add(514,
        "Execution Context Stack",
        "این درس به موضوع «Execution Context Stack» در بخش دامنه و زمینه اجرا می‌پردازد. دامنه سراسری، تابعی، بلوکی و ماژول، زنجیره دامنه، hoisting، TDZ، پشته فراخوانی و حافظه را می‌فهمید.",
        ["Execution Context Stack: رفتار دامنه موردنظر را با متغیری درون بلوک یا تابع نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Execution Context Stack: تفاوت var از نظر hoisting با let/const و دامنه بلوکی را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک متغیر سراسری را به دامنه تابع منتقل کنید و نتیجه را مقایسه کنید."],
        "function first() {\n  second();\n  console.log('first');\n}\nfunction second() {\n  console.log('second');\n}\nfirst();\n// JavaScript lesson 514: Execution Context Stack",
        "خروجی نمونه:\nsecond\nfirst\nنکته: خروجی مثال درس «Execution Context Stack» را با مفهوم آن مقایسه کنید.",
        "دامنه متغیرها را کوچک نگه دارید و برای جلوگیری از تداخل نام، از بلوک و ماژول استفاده کنید.",
        "javascript");

    add(515,
        "Call Stack",
        "این درس به موضوع «Call Stack» در بخش دامنه و زمینه اجرا می‌پردازد. دامنه سراسری، تابعی، بلوکی و ماژول، زنجیره دامنه، hoisting، TDZ، پشته فراخوانی و حافظه را می‌فهمید.",
        ["Call Stack: رفتار دامنه موردنظر را با متغیری درون بلوک یا تابع نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Call Stack: تفاوت var از نظر hoisting با let/const و دامنه بلوکی را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک متغیر سراسری را به دامنه تابع منتقل کنید و نتیجه را مقایسه کنید."],
        "function first() {\n  second();\n  console.log('first');\n}\nfunction second() {\n  console.log('second');\n}\nfirst();\n// JavaScript lesson 515: Call Stack",
        "خروجی نمونه:\nsecond\nfirst\nنکته: خروجی مثال درس «Call Stack» را با مفهوم آن مقایسه کنید.",
        "دامنه متغیرها را کوچک نگه دارید و برای جلوگیری از تداخل نام، از بلوک و ماژول استفاده کنید.",
        "javascript");

    add(516,
        "Lexical Environment",
        "این درس به موضوع «Lexical Environment» در بخش دامنه و زمینه اجرا می‌پردازد. دامنه سراسری، تابعی، بلوکی و ماژول، زنجیره دامنه، hoisting، TDZ، پشته فراخوانی و حافظه را می‌فهمید.",
        ["Lexical Environment: رفتار دامنه موردنظر را با متغیری درون بلوک یا تابع نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Lexical Environment: تفاوت var از نظر hoisting با let/const و دامنه بلوکی را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک متغیر سراسری را به دامنه تابع منتقل کنید و نتیجه را مقایسه کنید."],
        "function outer() {\n  let a = 1;\n  return function inner() {\n    a++;\n    return a;\n  };\n}\nconst fn = outer();\nconsole.log(fn(), fn());\n// JavaScript lesson 516: Lexical Environment",
        "خروجی نمونه:\n2 3\nنکته: خروجی مثال درس «Lexical Environment» را با مفهوم آن مقایسه کنید.",
        "دامنه متغیرها را کوچک نگه دارید و برای جلوگیری از تداخل نام، از بلوک و ماژول استفاده کنید.",
        "javascript");

    add(517,
        "Variable Environment",
        "این درس به موضوع «Variable Environment» در بخش دامنه و زمینه اجرا می‌پردازد. دامنه سراسری، تابعی، بلوکی و ماژول، زنجیره دامنه، hoisting، TDZ، پشته فراخوانی و حافظه را می‌فهمید.",
        ["Variable Environment: رفتار دامنه موردنظر را با متغیری درون بلوک یا تابع نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Variable Environment: تفاوت var از نظر hoisting با let/const و دامنه بلوکی را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک متغیر سراسری را به دامنه تابع منتقل کنید و نتیجه را مقایسه کنید."],
        "function outer() {\n  let a = 1;\n  return function inner() {\n    a++;\n    return a;\n  };\n}\nconst fn = outer();\nconsole.log(fn(), fn());\n// JavaScript lesson 517: Variable Environment",
        "خروجی نمونه:\n2 3\nنکته: خروجی مثال درس «Variable Environment» را با مفهوم آن مقایسه کنید.",
        "دامنه متغیرها را کوچک نگه دارید و برای جلوگیری از تداخل نام، از بلوک و ماژول استفاده کنید.",
        "javascript");

    add(518,
        "Environment Records",
        "این درس به موضوع «Environment Records» در بخش دامنه و زمینه اجرا می‌پردازد. دامنه سراسری، تابعی، بلوکی و ماژول، زنجیره دامنه، hoisting، TDZ، پشته فراخوانی و حافظه را می‌فهمید.",
        ["Environment Records: رفتار دامنه موردنظر را با متغیری درون بلوک یا تابع نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Environment Records: تفاوت var از نظر hoisting با let/const و دامنه بلوکی را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک متغیر سراسری را به دامنه تابع منتقل کنید و نتیجه را مقایسه کنید."],
        "function outer() {\n  let a = 1;\n  return function inner() {\n    a++;\n    return a;\n  };\n}\nconst fn = outer();\nconsole.log(fn(), fn());\n// JavaScript lesson 518: Environment Records",
        "خروجی نمونه:\n2 3\nنکته: خروجی مثال درس «Environment Records» را با مفهوم آن مقایسه کنید.",
        "دامنه متغیرها را کوچک نگه دارید و برای جلوگیری از تداخل نام، از بلوک و ماژول استفاده کنید.",
        "javascript");

    add(519,
        "Closures and Scope",
        "این درس به موضوع «Closures and Scope» در بخش دامنه و زمینه اجرا می‌پردازد. دامنه سراسری، تابعی، بلوکی و ماژول، زنجیره دامنه، hoisting، TDZ، پشته فراخوانی و حافظه را می‌فهمید.",
        ["Closures and Scope: رفتار دامنه موردنظر را با متغیری درون بلوک یا تابع نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Closures and Scope: تفاوت var از نظر hoisting با let/const و دامنه بلوکی را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک متغیر سراسری را به دامنه تابع منتقل کنید و نتیجه را مقایسه کنید."],
        "function createGreeting(greeting) {\n  return function (name) {\n    return greeting + ', ' + name;\n  };\n}\nconst hello = createGreeting('Hello');\nconsole.log(hello('Sara'));\n// JavaScript lesson 519: Closures and Scope",
        "خروجی نمونه:\nHello, Sara\nنکته: خروجی مثال درس «Closures and Scope» را با مفهوم آن مقایسه کنید.",
        "دامنه متغیرها را کوچک نگه دارید و برای جلوگیری از تداخل نام، از بلوک و ماژول استفاده کنید.",
        "javascript");

    add(520,
        "Strict Mode",
        "این درس به موضوع «Strict Mode» در بخش دامنه و زمینه اجرا می‌پردازد. دامنه سراسری، تابعی، بلوکی و ماژول، زنجیره دامنه، hoisting، TDZ، پشته فراخوانی و حافظه را می‌فهمید.",
        ["Strict Mode: رفتار دامنه موردنظر را با متغیری درون بلوک یا تابع نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Strict Mode: تفاوت var از نظر hoisting با let/const و دامنه بلوکی را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک متغیر سراسری را به دامنه تابع منتقل کنید و نتیجه را مقایسه کنید."],
        "'use strict';\nfunction test() {\n  try {\n    accidental = 5;\n  } catch (error) {\n    console.log(error.name);\n  }\n}\ntest();\n// JavaScript lesson 520: Strict Mode",
        "خروجی نمونه:\nReferenceError\nنکته: خروجی مثال درس «Strict Mode» را با مفهوم آن مقایسه کنید.",
        "دامنه متغیرها را کوچک نگه دارید و برای جلوگیری از تداخل نام، از بلوک و ماژول استفاده کنید.",
        "javascript");

    add(521,
        "Strict Mode Restrictions",
        "این درس به موضوع «Strict Mode Restrictions» در بخش دامنه و زمینه اجرا می‌پردازد. دامنه سراسری، تابعی، بلوکی و ماژول، زنجیره دامنه، hoisting، TDZ، پشته فراخوانی و حافظه را می‌فهمید.",
        ["Strict Mode Restrictions: رفتار دامنه موردنظر را با متغیری درون بلوک یا تابع نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Strict Mode Restrictions: تفاوت var از نظر hoisting با let/const و دامنه بلوکی را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک متغیر سراسری را به دامنه تابع منتقل کنید و نتیجه را مقایسه کنید."],
        "'use strict';\nfunction test() {\n  try {\n    accidental = 5;\n  } catch (error) {\n    console.log(error.name);\n  }\n}\ntest();\n// JavaScript lesson 521: Strict Mode Restrictions",
        "خروجی نمونه:\nReferenceError\nنکته: خروجی مثال درس «Strict Mode Restrictions» را با مفهوم آن مقایسه کنید.",
        "دامنه متغیرها را کوچک نگه دارید و برای جلوگیری از تداخل نام، از بلوک و ماژول استفاده کنید.",
        "javascript");

    add(522,
        "Global Object",
        "این درس به موضوع «Global Object» در بخش دامنه و زمینه اجرا می‌پردازد. دامنه سراسری، تابعی، بلوکی و ماژول، زنجیره دامنه، hoisting، TDZ، پشته فراخوانی و حافظه را می‌فهمید.",
        ["Global Object: رفتار دامنه موردنظر را با متغیری درون بلوک یا تابع نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Global Object: تفاوت var از نظر hoisting با let/const و دامنه بلوکی را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک متغیر سراسری را به دامنه تابع منتقل کنید و نتیجه را مقایسه کنید."],
        "console.log(typeof globalThis);\nconsole.log(Object.keys(globalThis).includes('console'));\n// JavaScript lesson 522: Global Object",
        "خروجی نمونه:\nobject\ntrue\nنکته: خروجی مثال درس «Global Object» را با مفهوم آن مقایسه کنید.",
        "دامنه متغیرها را کوچک نگه دارید و برای جلوگیری از تداخل نام، از بلوک و ماژول استفاده کنید.",
        "javascript");

    add(523,
        "globalThis",
        "این درس به موضوع «globalThis» در بخش دامنه و زمینه اجرا می‌پردازد. دامنه سراسری، تابعی، بلوکی و ماژول، زنجیره دامنه، hoisting، TDZ، پشته فراخوانی و حافظه را می‌فهمید.",
        ["globalThis: رفتار دامنه موردنظر را با متغیری درون بلوک یا تابع نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "globalThis: تفاوت var از نظر hoisting با let/const و دامنه بلوکی را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک متغیر سراسری را به دامنه تابع منتقل کنید و نتیجه را مقایسه کنید."],
        "globalThis.appName = 'Learn JS';\nconsole.log(globalThis.appName);\nconsole.log(typeof globalThis);\n// JavaScript lesson 523: globalThis",
        "خروجی نمونه:\nLearn JS\nobject\nنکته: خروجی مثال درس «globalThis» را با مفهوم آن مقایسه کنید.",
        "دامنه متغیرها را کوچک نگه دارید و برای جلوگیری از تداخل نام، از بلوک و ماژول استفاده کنید.",
        "javascript");

    add(524,
        "JavaScript Garbage Collection",
        "این درس به موضوع «JavaScript Garbage Collection» در بخش دامنه و زمینه اجرا می‌پردازد. دامنه سراسری، تابعی، بلوکی و ماژول، زنجیره دامنه، hoisting، TDZ، پشته فراخوانی و حافظه را می‌فهمید.",
        ["JavaScript Garbage Collection: رفتار دامنه موردنظر را با متغیری درون بلوک یا تابع نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "JavaScript Garbage Collection: تفاوت var از نظر hoisting با let/const و دامنه بلوکی را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک متغیر سراسری را به دامنه تابع منتقل کنید و نتیجه را مقایسه کنید."],
        "let data = { large: 'object' };\nconst weak = new WeakRef(data);\nconsole.log(weak.deref()?.large);\ndata = null;\nconsole.log('Reference removed; GC may collect it later.');\n// JavaScript lesson 524: JavaScript Garbage Collection",
        "خروجی نمونه:\nobject\nReference removed; GC may collect it later.\nنکته: خروجی مثال درس «JavaScript Garbage Collection» را با مفهوم آن مقایسه کنید.",
        "دامنه متغیرها را کوچک نگه دارید و برای جلوگیری از تداخل نام، از بلوک و ماژول استفاده کنید.",
        "javascript");

    add(525,
        "Memory Management Basics",
        "این درس به موضوع «Memory Management Basics» در بخش دامنه و زمینه اجرا می‌پردازد. دامنه سراسری، تابعی، بلوکی و ماژول، زنجیره دامنه، hoisting، TDZ، پشته فراخوانی و حافظه را می‌فهمید.",
        ["Memory Management Basics: رفتار دامنه موردنظر را با متغیری درون بلوک یا تابع نشان دهید. در قالب مثال درس جاری تمرین می‌شود.", "Memory Management Basics: تفاوت var از نظر hoisting با let/const و دامنه بلوکی را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک متغیر سراسری را به دامنه تابع منتقل کنید و نتیجه را مقایسه کنید."],
        "let data = { large: 'object' };\nconst weak = new WeakRef(data);\nconsole.log(weak.deref()?.large);\ndata = null;\nconsole.log('Reference removed; GC may collect it later.');\n// JavaScript lesson 525: Memory Management Basics",
        "خروجی نمونه:\nobject\nReference removed; GC may collect it later.\nنکته: خروجی مثال درس «Memory Management Basics» را با مفهوم آن مقایسه کنید.",
        "دامنه متغیرها را کوچک نگه دارید و برای جلوگیری از تداخل نام، از بلوک و ماژول استفاده کنید.",
        "javascript");

})();
