(function () {
    const add = typescriptGroup("11. Control Flow");

    add(170,
        "Conditional Statements",
        "Conditional Statements: کنترل جریان با if، switch و عملگر شرطی مسیر اجرای برنامه را تعیین می‌کند و TypeScript این مسیرها را برای narrowing تحلیل می‌کند.",
        ["Conditional Statements: شرط‌ها می‌توانند ساده، زنجیره‌ای یا تودرتو باشند؛ switch برای مقایسهٔ چند حالت و break برای جلوگیری از fallthrough به کار می‌رود.", "Conditional Statements: Control flow analysis نوع متغیر را در هر شاخه دقیق‌تر می‌کند و بررسی exhaustive با never اطمینان می‌دهد همهٔ حالت‌ها پوشش داده شده‌اند.", "این درس بخشی از «11. Control Flow» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Conditional Statements\nconst temperature = 25;\nif (temperature > 20) {\n  console.log(\"Warm\");\n}",
        "Warm",
        "برای اجتماع‌های دارای kind از discriminated union و switch exhaustive استفاده کن تا حالت فراموش‌شده در زمان کامپایل مشخص شود. (تمرین «Conditional Statements» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(171,
        "if Statement",
        "if Statement: کنترل جریان با if، switch و عملگر شرطی مسیر اجرای برنامه را تعیین می‌کند و TypeScript این مسیرها را برای narrowing تحلیل می‌کند.",
        ["if Statement: شرط‌ها می‌توانند ساده، زنجیره‌ای یا تودرتو باشند؛ switch برای مقایسهٔ چند حالت و break برای جلوگیری از fallthrough به کار می‌رود.", "if Statement: Control flow analysis نوع متغیر را در هر شاخه دقیق‌تر می‌کند و بررسی exhaustive با never اطمینان می‌دهد همهٔ حالت‌ها پوشش داده شده‌اند.", "این درس بخشی از «11. Control Flow» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// if Statement\nconst temperature = 25;\nif (temperature > 20) {\n  console.log(\"Warm\");\n}",
        "Warm",
        "برای اجتماع‌های دارای kind از discriminated union و switch exhaustive استفاده کن تا حالت فراموش‌شده در زمان کامپایل مشخص شود. (تمرین «if Statement» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(172,
        "if...else Statement",
        "if...else Statement: کنترل جریان با if، switch و عملگر شرطی مسیر اجرای برنامه را تعیین می‌کند و TypeScript این مسیرها را برای narrowing تحلیل می‌کند.",
        ["if...else Statement: شرط‌ها می‌توانند ساده، زنجیره‌ای یا تودرتو باشند؛ switch برای مقایسهٔ چند حالت و break برای جلوگیری از fallthrough به کار می‌رود.", "if...else Statement: Control flow analysis نوع متغیر را در هر شاخه دقیق‌تر می‌کند و بررسی exhaustive با never اطمینان می‌دهد همهٔ حالت‌ها پوشش داده شده‌اند.", "این درس بخشی از «11. Control Flow» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// if...else Statement\nconst score = 12;\nif (score >= 10) {\n  console.log(\"Pass\");\n} else {\n  console.log(\"Fail\");\n}",
        "Pass",
        "برای اجتماع‌های دارای kind از discriminated union و switch exhaustive استفاده کن تا حالت فراموش‌شده در زمان کامپایل مشخص شود. (تمرین «if...else Statement» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(173,
        "if...else if Statement",
        "if...else if Statement: کنترل جریان با if، switch و عملگر شرطی مسیر اجرای برنامه را تعیین می‌کند و TypeScript این مسیرها را برای narrowing تحلیل می‌کند.",
        ["if...else if Statement: شرط‌ها می‌توانند ساده، زنجیره‌ای یا تودرتو باشند؛ switch برای مقایسهٔ چند حالت و break برای جلوگیری از fallthrough به کار می‌رود.", "if...else if Statement: Control flow analysis نوع متغیر را در هر شاخه دقیق‌تر می‌کند و بررسی exhaustive با never اطمینان می‌دهد همهٔ حالت‌ها پوشش داده شده‌اند.", "این درس بخشی از «11. Control Flow» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// if...else if Statement\nconst score = 85;\nif (score >= 90) {\n  console.log(\"A\");\n} else if (score >= 80) {\n  console.log(\"B\");\n} else {\n  console.log(\"C\");\n}",
        "B",
        "برای اجتماع‌های دارای kind از discriminated union و switch exhaustive استفاده کن تا حالت فراموش‌شده در زمان کامپایل مشخص شود. (تمرین «if...else if Statement» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(174,
        "Nested if Statements",
        "Nested if Statements: کنترل جریان با if، switch و عملگر شرطی مسیر اجرای برنامه را تعیین می‌کند و TypeScript این مسیرها را برای narrowing تحلیل می‌کند.",
        ["Nested if Statements: شرط‌ها می‌توانند ساده، زنجیره‌ای یا تودرتو باشند؛ switch برای مقایسهٔ چند حالت و break برای جلوگیری از fallthrough به کار می‌رود.", "Nested if Statements: Control flow analysis نوع متغیر را در هر شاخه دقیق‌تر می‌کند و بررسی exhaustive با never اطمینان می‌دهد همهٔ حالت‌ها پوشش داده شده‌اند.", "این درس بخشی از «11. Control Flow» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Nested if Statements\nconst score = 85;\nif (score >= 90) {\n  console.log(\"A\");\n} else if (score >= 80) {\n  console.log(\"B\");\n} else {\n  console.log(\"C\");\n}",
        "B",
        "برای اجتماع‌های دارای kind از discriminated union و switch exhaustive استفاده کن تا حالت فراموش‌شده در زمان کامپایل مشخص شود. (تمرین «Nested if Statements» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(175,
        "switch Statement",
        "switch Statement: کنترل جریان با if، switch و عملگر شرطی مسیر اجرای برنامه را تعیین می‌کند و TypeScript این مسیرها را برای narrowing تحلیل می‌کند.",
        ["switch Statement: شرط‌ها می‌توانند ساده، زنجیره‌ای یا تودرتو باشند؛ switch برای مقایسهٔ چند حالت و break برای جلوگیری از fallthrough به کار می‌رود.", "switch Statement: Control flow analysis نوع متغیر را در هر شاخه دقیق‌تر می‌کند و بررسی exhaustive با never اطمینان می‌دهد همهٔ حالت‌ها پوشش داده شده‌اند.", "این درس بخشی از «11. Control Flow» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// switch Statement\nconst role = \"editor\";\nswitch (role) {\n  case \"admin\":\n    console.log(\"all access\");\n    break;\n  case \"editor\":\n    console.log(\"edit access\");\n    break;\n  default:\n    console.log(\"read access\");\n}",
        "edit access",
        "برای اجتماع‌های دارای kind از discriminated union و switch exhaustive استفاده کن تا حالت فراموش‌شده در زمان کامپایل مشخص شود. (تمرین «switch Statement» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(176,
        "case and default",
        "case and default: کنترل جریان با if، switch و عملگر شرطی مسیر اجرای برنامه را تعیین می‌کند و TypeScript این مسیرها را برای narrowing تحلیل می‌کند.",
        ["case and default: شرط‌ها می‌توانند ساده، زنجیره‌ای یا تودرتو باشند؛ switch برای مقایسهٔ چند حالت و break برای جلوگیری از fallthrough به کار می‌رود.", "case and default: Control flow analysis نوع متغیر را در هر شاخه دقیق‌تر می‌کند و بررسی exhaustive با never اطمینان می‌دهد همهٔ حالت‌ها پوشش داده شده‌اند.", "این درس بخشی از «11. Control Flow» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// case and default\nconst role = \"editor\";\nswitch (role) {\n  case \"admin\":\n    console.log(\"all access\");\n    break;\n  case \"editor\":\n    console.log(\"edit access\");\n    break;\n  default:\n    console.log(\"read access\");\n}",
        "edit access",
        "برای اجتماع‌های دارای kind از discriminated union و switch exhaustive استفاده کن تا حالت فراموش‌شده در زمان کامپایل مشخص شود. (تمرین «case and default» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(177,
        "break and fallthrough",
        "break and fallthrough: کنترل جریان با if، switch و عملگر شرطی مسیر اجرای برنامه را تعیین می‌کند و TypeScript این مسیرها را برای narrowing تحلیل می‌کند.",
        ["break and fallthrough: شرط‌ها می‌توانند ساده، زنجیره‌ای یا تودرتو باشند؛ switch برای مقایسهٔ چند حالت و break برای جلوگیری از fallthrough به کار می‌رود.", "break and fallthrough: Control flow analysis نوع متغیر را در هر شاخه دقیق‌تر می‌کند و بررسی exhaustive با never اطمینان می‌دهد همهٔ حالت‌ها پوشش داده شده‌اند.", "این درس بخشی از «11. Control Flow» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// break and fallthrough\nconst role = \"editor\";\nswitch (role) {\n  case \"admin\":\n    console.log(\"all access\");\n    break;\n  case \"editor\":\n    console.log(\"edit access\");\n    break;\n  default:\n    console.log(\"read access\");\n}",
        "edit access",
        "برای اجتماع‌های دارای kind از discriminated union و switch exhaustive استفاده کن تا حالت فراموش‌شده در زمان کامپایل مشخص شود. (تمرین «break and fallthrough» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(178,
        "Conditional Expressions",
        "Conditional Expressions: کنترل جریان با if، switch و عملگر شرطی مسیر اجرای برنامه را تعیین می‌کند و TypeScript این مسیرها را برای narrowing تحلیل می‌کند.",
        ["Conditional Expressions: شرط‌ها می‌توانند ساده، زنجیره‌ای یا تودرتو باشند؛ switch برای مقایسهٔ چند حالت و break برای جلوگیری از fallthrough به کار می‌رود.", "Conditional Expressions: Control flow analysis نوع متغیر را در هر شاخه دقیق‌تر می‌کند و بررسی exhaustive با never اطمینان می‌دهد همهٔ حالت‌ها پوشش داده شده‌اند.", "این درس بخشی از «11. Control Flow» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Conditional Expressions\nconst age = 20;\nconsole.log(age >= 18 ? \"adult\" : \"minor\");",
        "adult",
        "برای اجتماع‌های دارای kind از discriminated union و switch exhaustive استفاده کن تا حالت فراموش‌شده در زمان کامپایل مشخص شود. (تمرین «Conditional Expressions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(179,
        "Ternary Operator",
        "Ternary Operator: کنترل جریان با if، switch و عملگر شرطی مسیر اجرای برنامه را تعیین می‌کند و TypeScript این مسیرها را برای narrowing تحلیل می‌کند.",
        ["Ternary Operator: شرط‌ها می‌توانند ساده، زنجیره‌ای یا تودرتو باشند؛ switch برای مقایسهٔ چند حالت و break برای جلوگیری از fallthrough به کار می‌رود.", "Ternary Operator: Control flow analysis نوع متغیر را در هر شاخه دقیق‌تر می‌کند و بررسی exhaustive با never اطمینان می‌دهد همهٔ حالت‌ها پوشش داده شده‌اند.", "این درس بخشی از «11. Control Flow» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Ternary Operator\nconst age = 20;\nconsole.log(age >= 18 ? \"adult\" : \"minor\");",
        "adult",
        "برای اجتماع‌های دارای kind از discriminated union و switch exhaustive استفاده کن تا حالت فراموش‌شده در زمان کامپایل مشخص شود. (تمرین «Ternary Operator» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(180,
        "Control Flow Analysis",
        "Control Flow Analysis: کنترل جریان با if، switch و عملگر شرطی مسیر اجرای برنامه را تعیین می‌کند و TypeScript این مسیرها را برای narrowing تحلیل می‌کند.",
        ["Control Flow Analysis: شرط‌ها می‌توانند ساده، زنجیره‌ای یا تودرتو باشند؛ switch برای مقایسهٔ چند حالت و break برای جلوگیری از fallthrough به کار می‌رود.", "Control Flow Analysis: Control flow analysis نوع متغیر را در هر شاخه دقیق‌تر می‌کند و بررسی exhaustive با never اطمینان می‌دهد همهٔ حالت‌ها پوشش داده شده‌اند.", "این درس بخشی از «11. Control Flow» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Control Flow Analysis\nfunction length(value: string | string[]): number {\n  if (typeof value === \"string\") {\n    return value.length;\n  }\n  return value.length;\n}\nconsole.log(length([\"a\", \"b\"]));",
        "2",
        "برای اجتماع‌های دارای kind از discriminated union و switch exhaustive استفاده کن تا حالت فراموش‌شده در زمان کامپایل مشخص شود. (تمرین «Control Flow Analysis» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(181,
        "Control Flow Based Type Analysis",
        "Control Flow Based Type Analysis: کنترل جریان با if، switch و عملگر شرطی مسیر اجرای برنامه را تعیین می‌کند و TypeScript این مسیرها را برای narrowing تحلیل می‌کند.",
        ["Control Flow Based Type Analysis: شرط‌ها می‌توانند ساده، زنجیره‌ای یا تودرتو باشند؛ switch برای مقایسهٔ چند حالت و break برای جلوگیری از fallthrough به کار می‌رود.", "Control Flow Based Type Analysis: Control flow analysis نوع متغیر را در هر شاخه دقیق‌تر می‌کند و بررسی exhaustive با never اطمینان می‌دهد همهٔ حالت‌ها پوشش داده شده‌اند.", "این درس بخشی از «11. Control Flow» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Control Flow Based Type Analysis\nfunction length(value: string | string[]): number {\n  if (typeof value === \"string\") {\n    return value.length;\n  }\n  return value.length;\n}\nconsole.log(length([\"a\", \"b\"]));",
        "2",
        "برای اجتماع‌های دارای kind از discriminated union و switch exhaustive استفاده کن تا حالت فراموش‌شده در زمان کامپایل مشخص شود. (تمرین «Control Flow Based Type Analysis» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(182,
        "Reachability Analysis",
        "Reachability Analysis: کنترل جریان با if، switch و عملگر شرطی مسیر اجرای برنامه را تعیین می‌کند و TypeScript این مسیرها را برای narrowing تحلیل می‌کند.",
        ["Reachability Analysis: شرط‌ها می‌توانند ساده، زنجیره‌ای یا تودرتو باشند؛ switch برای مقایسهٔ چند حالت و break برای جلوگیری از fallthrough به کار می‌رود.", "Reachability Analysis: Control flow analysis نوع متغیر را در هر شاخه دقیق‌تر می‌کند و بررسی exhaustive با never اطمینان می‌دهد همهٔ حالت‌ها پوشش داده شده‌اند.", "این درس بخشی از «11. Control Flow» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Reachability Analysis\nfunction fail(): never {\n  throw new Error(\"stop\");\n}\nconst value = 1;\nif (value > 0) {\n  console.log(\"reachable\");\n}",
        "reachable",
        "برای اجتماع‌های دارای kind از discriminated union و switch exhaustive استفاده کن تا حالت فراموش‌شده در زمان کامپایل مشخص شود. (تمرین «Reachability Analysis» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(183,
        "Exhaustiveness Checking",
        "Exhaustiveness Checking: کنترل جریان با if، switch و عملگر شرطی مسیر اجرای برنامه را تعیین می‌کند و TypeScript این مسیرها را برای narrowing تحلیل می‌کند.",
        ["Exhaustiveness Checking: شرط‌ها می‌توانند ساده، زنجیره‌ای یا تودرتو باشند؛ switch برای مقایسهٔ چند حالت و break برای جلوگیری از fallthrough به کار می‌رود.", "Exhaustiveness Checking: Control flow analysis نوع متغیر را در هر شاخه دقیق‌تر می‌کند و بررسی exhaustive با never اطمینان می‌دهد همهٔ حالت‌ها پوشش داده شده‌اند.", "این درس بخشی از «11. Control Flow» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Exhaustiveness Checking\ntype Action = { type: \"add\" } | { type: \"reset\" };\nfunction handle(action: Action): string {\n  switch (action.type) {\n    case \"add\":\n      return \"added\";\n    case \"reset\":\n      return \"reset\";\n    default: {\n      const neverAction: never = action;\n      return neverAction;\n    }\n  }\n}\nconsole.log(handle({ type: \"reset\" }));",
        "reset",
        "برای اجتماع‌های دارای kind از discriminated union و switch exhaustive استفاده کن تا حالت فراموش‌شده در زمان کامپایل مشخص شود. (تمرین «Exhaustiveness Checking» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(184,
        "Discriminated Union Control Flow",
        "Discriminated Union Control Flow: کنترل جریان با if، switch و عملگر شرطی مسیر اجرای برنامه را تعیین می‌کند و TypeScript این مسیرها را برای narrowing تحلیل می‌کند.",
        ["Discriminated Union Control Flow: شرط‌ها می‌توانند ساده، زنجیره‌ای یا تودرتو باشند؛ switch برای مقایسهٔ چند حالت و break برای جلوگیری از fallthrough به کار می‌رود.", "Discriminated Union Control Flow: Control flow analysis نوع متغیر را در هر شاخه دقیق‌تر می‌کند و بررسی exhaustive با never اطمینان می‌دهد همهٔ حالت‌ها پوشش داده شده‌اند.", "این درس بخشی از «11. Control Flow» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Discriminated Union Control Flow\ntype Action = { type: \"add\" } | { type: \"reset\" };\nfunction handle(action: Action): string {\n  switch (action.type) {\n    case \"add\":\n      return \"added\";\n    case \"reset\":\n      return \"reset\";\n    default: {\n      const neverAction: never = action;\n      return neverAction;\n    }\n  }\n}\nconsole.log(handle({ type: \"reset\" }));",
        "reset",
        "برای اجتماع‌های دارای kind از discriminated union و switch exhaustive استفاده کن تا حالت فراموش‌شده در زمان کامپایل مشخص شود. (تمرین «Discriminated Union Control Flow» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
