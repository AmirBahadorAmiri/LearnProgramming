(function () {
    const add = typescriptGroup("07. Type Assertions and Casting");

    add(105,
        "What is Type Assertion?",
        "What is Type Assertion?: Type assertion به کامپایلر می‌گوید نوع یک مقدار را چگونه ببیند، اما بررسی زمان اجرا انجام نمی‌دهد.",
        ["What is Type Assertion?: با as یا نحو angle-bracket می‌توان نوع را تغییر داد؛ const assertion و satisfies کنترل دقیق‌تری روی نوع‌ها می‌دهند.", "What is Type Assertion?: Assertion جای تبدیل واقعی داده را نمی‌گیرد؛ برای ایمنی باید پیش از assertion یا پس از آن نوع را بررسی کرد.", "این درس بخشی از «07. Type Assertions and Casting» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// What is Type Assertion?\nconst raw: unknown = { name: \"Ali\" };\nconst user = raw as { name: string };\nconsole.log(user.name);",
        "Ali",
        "تا جایی که ممکن است از type predicate و narrowing استفاده کن و assertion را به مرزهای کد محدود نگه دار. (تمرین «What is Type Assertion?» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(106,
        "Type Assertion Syntax",
        "Type Assertion Syntax: Type assertion به کامپایلر می‌گوید نوع یک مقدار را چگونه ببیند، اما بررسی زمان اجرا انجام نمی‌دهد.",
        ["Type Assertion Syntax: با as یا نحو angle-bracket می‌توان نوع را تغییر داد؛ const assertion و satisfies کنترل دقیق‌تری روی نوع‌ها می‌دهند.", "Type Assertion Syntax: Assertion جای تبدیل واقعی داده را نمی‌گیرد؛ برای ایمنی باید پیش از assertion یا پس از آن نوع را بررسی کرد.", "این درس بخشی از «07. Type Assertions and Casting» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Assertion Syntax\nconst raw: unknown = { name: \"Ali\" };\nconst user = raw as { name: string };\nconsole.log(user.name);",
        "Ali",
        "تا جایی که ممکن است از type predicate و narrowing استفاده کن و assertion را به مرزهای کد محدود نگه دار. (تمرین «Type Assertion Syntax» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(107,
        "Angle-Bracket Syntax",
        "Angle-Bracket Syntax: Type assertion به کامپایلر می‌گوید نوع یک مقدار را چگونه ببیند، اما بررسی زمان اجرا انجام نمی‌دهد.",
        ["Angle-Bracket Syntax: با as یا نحو angle-bracket می‌توان نوع را تغییر داد؛ const assertion و satisfies کنترل دقیق‌تری روی نوع‌ها می‌دهند.", "Angle-Bracket Syntax: Assertion جای تبدیل واقعی داده را نمی‌گیرد؛ برای ایمنی باید پیش از assertion یا پس از آن نوع را بررسی کرد.", "این درس بخشی از «07. Type Assertions and Casting» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Angle-Bracket Syntax\nconst value: unknown = \"Hello\";\nconst text = <string>value;\nconsole.log(text.toUpperCase());",
        "HELLO",
        "تا جایی که ممکن است از type predicate و narrowing استفاده کن و assertion را به مرزهای کد محدود نگه دار. (تمرین «Angle-Bracket Syntax» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(108,
        "as Syntax",
        "as Syntax: Type assertion به کامپایلر می‌گوید نوع یک مقدار را چگونه ببیند، اما بررسی زمان اجرا انجام نمی‌دهد.",
        ["as Syntax: با as یا نحو angle-bracket می‌توان نوع را تغییر داد؛ const assertion و satisfies کنترل دقیق‌تری روی نوع‌ها می‌دهند.", "as Syntax: Assertion جای تبدیل واقعی داده را نمی‌گیرد؛ برای ایمنی باید پیش از assertion یا پس از آن نوع را بررسی کرد.", "این درس بخشی از «07. Type Assertions and Casting» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// as Syntax\nconst raw: unknown = { name: \"Ali\" };\nconst user = raw as { name: string };\nconsole.log(user.name);",
        "Ali",
        "تا جایی که ممکن است از type predicate و narrowing استفاده کن و assertion را به مرزهای کد محدود نگه دار. (تمرین «as Syntax» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(109,
        "Type Casting",
        "Type Casting: Type assertion به کامپایلر می‌گوید نوع یک مقدار را چگونه ببیند، اما بررسی زمان اجرا انجام نمی‌دهد.",
        ["Type Casting: با as یا نحو angle-bracket می‌توان نوع را تغییر داد؛ const assertion و satisfies کنترل دقیق‌تری روی نوع‌ها می‌دهند.", "Type Casting: Assertion جای تبدیل واقعی داده را نمی‌گیرد؛ برای ایمنی باید پیش از assertion یا پس از آن نوع را بررسی کرد.", "این درس بخشی از «07. Type Assertions and Casting» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Casting\nconst numeric = Number(\"42\");\nconst asserted = \"42\" as unknown as number;\nconsole.log(numeric + asserted);",
        "84",
        "تا جایی که ممکن است از type predicate و narrowing استفاده کن و assertion را به مرزهای کد محدود نگه دار. (تمرین «Type Casting» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(110,
        "Type Conversion vs Type Assertion",
        "Type Conversion vs Type Assertion: Type assertion به کامپایلر می‌گوید نوع یک مقدار را چگونه ببیند، اما بررسی زمان اجرا انجام نمی‌دهد.",
        ["Type Conversion vs Type Assertion: با as یا نحو angle-bracket می‌توان نوع را تغییر داد؛ const assertion و satisfies کنترل دقیق‌تری روی نوع‌ها می‌دهند.", "Type Conversion vs Type Assertion: Assertion جای تبدیل واقعی داده را نمی‌گیرد؛ برای ایمنی باید پیش از assertion یا پس از آن نوع را بررسی کرد.", "این درس بخشی از «07. Type Assertions and Casting» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Conversion vs Type Assertion\nconst numeric = Number(\"42\");\nconst asserted = \"42\" as unknown as number;\nconsole.log(numeric + asserted);",
        "84",
        "تا جایی که ممکن است از type predicate و narrowing استفاده کن و assertion را به مرزهای کد محدود نگه دار. (تمرین «Type Conversion vs Type Assertion» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(111,
        "Type Assertions with Objects",
        "Type Assertions with Objects: Type assertion به کامپایلر می‌گوید نوع یک مقدار را چگونه ببیند، اما بررسی زمان اجرا انجام نمی‌دهد.",
        ["Type Assertions with Objects: با as یا نحو angle-bracket می‌توان نوع را تغییر داد؛ const assertion و satisfies کنترل دقیق‌تری روی نوع‌ها می‌دهند.", "Type Assertions with Objects: Assertion جای تبدیل واقعی داده را نمی‌گیرد؛ برای ایمنی باید پیش از assertion یا پس از آن نوع را بررسی کرد.", "این درس بخشی از «07. Type Assertions and Casting» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Assertions with Objects\nconst raw: unknown = { name: \"Ali\" };\nconst user = raw as { name: string };\nconsole.log(user.name);",
        "Ali",
        "تا جایی که ممکن است از type predicate و narrowing استفاده کن و assertion را به مرزهای کد محدود نگه دار. (تمرین «Type Assertions with Objects» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(112,
        "Type Assertions with DOM Elements",
        "Type Assertions with DOM Elements: Type assertion به کامپایلر می‌گوید نوع یک مقدار را چگونه ببیند، اما بررسی زمان اجرا انجام نمی‌دهد.",
        ["Type Assertions with DOM Elements: با as یا نحو angle-bracket می‌توان نوع را تغییر داد؛ const assertion و satisfies کنترل دقیق‌تری روی نوع‌ها می‌دهند.", "Type Assertions with DOM Elements: Assertion جای تبدیل واقعی داده را نمی‌گیرد؛ برای ایمنی باید پیش از assertion یا پس از آن نوع را بررسی کرد.", "این درس بخشی از «07. Type Assertions and Casting» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Assertions with DOM Elements\nconst fakeInput = { value: \"Ali\" } as unknown as HTMLInputElement;\nconsole.log(fakeInput.value);",
        "Ali",
        "تا جایی که ممکن است از type predicate و narrowing استفاده کن و assertion را به مرزهای کد محدود نگه دار. (تمرین «Type Assertions with DOM Elements» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(113,
        "Non-Null Assertion Operator",
        "Non-Null Assertion Operator: Type assertion به کامپایلر می‌گوید نوع یک مقدار را چگونه ببیند، اما بررسی زمان اجرا انجام نمی‌دهد.",
        ["Non-Null Assertion Operator: با as یا نحو angle-bracket می‌توان نوع را تغییر داد؛ const assertion و satisfies کنترل دقیق‌تری روی نوع‌ها می‌دهند.", "Non-Null Assertion Operator: Assertion جای تبدیل واقعی داده را نمی‌گیرد؛ برای ایمنی باید پیش از assertion یا پس از آن نوع را بررسی کرد.", "این درس بخشی از «07. Type Assertions and Casting» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Non-Null Assertion Operator\nconst values: string[] = [\"typescript\"];\nconsole.log(values[0]!.toUpperCase());",
        "TYPESCRIPT",
        "تا جایی که ممکن است از type predicate و narrowing استفاده کن و assertion را به مرزهای کد محدود نگه دار. (تمرین «Non-Null Assertion Operator» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(114,
        "const Assertions",
        "const Assertions: Type assertion به کامپایلر می‌گوید نوع یک مقدار را چگونه ببیند، اما بررسی زمان اجرا انجام نمی‌دهد.",
        ["const Assertions: با as یا نحو angle-bracket می‌توان نوع را تغییر داد؛ const assertion و satisfies کنترل دقیق‌تری روی نوع‌ها می‌دهند.", "const Assertions: Assertion جای تبدیل واقعی داده را نمی‌گیرد؛ برای ایمنی باید پیش از assertion یا پس از آن نوع را بررسی کرد.", "این درس بخشی از «07. Type Assertions and Casting» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// const Assertions\nconst roles = [\"admin\", \"user\"] as const;\nconsole.log(roles[0], roles.length);",
        "admin 2",
        "تا جایی که ممکن است از type predicate و narrowing استفاده کن و assertion را به مرزهای کد محدود نگه دار. (تمرین «const Assertions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(115,
        "satisfies Operator",
        "satisfies Operator: Type assertion به کامپایلر می‌گوید نوع یک مقدار را چگونه ببیند، اما بررسی زمان اجرا انجام نمی‌دهد.",
        ["satisfies Operator: با as یا نحو angle-bracket می‌توان نوع را تغییر داد؛ const assertion و satisfies کنترل دقیق‌تری روی نوع‌ها می‌دهند.", "satisfies Operator: Assertion جای تبدیل واقعی داده را نمی‌گیرد؛ برای ایمنی باید پیش از assertion یا پس از آن نوع را بررسی کرد.", "این درس بخشی از «07. Type Assertions and Casting» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// satisfies Operator\nconst config = { port: 3000 } satisfies { port: number };\nconsole.log(config.port);",
        "3000",
        "تا جایی که ممکن است از type predicate و narrowing استفاده کن و assertion را به مرزهای کد محدود نگه دار. (تمرین «satisfies Operator» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(116,
        "Double Assertions",
        "Double Assertions: Type assertion به کامپایلر می‌گوید نوع یک مقدار را چگونه ببیند، اما بررسی زمان اجرا انجام نمی‌دهد.",
        ["Double Assertions: با as یا نحو angle-bracket می‌توان نوع را تغییر داد؛ const assertion و satisfies کنترل دقیق‌تری روی نوع‌ها می‌دهند.", "Double Assertions: Assertion جای تبدیل واقعی داده را نمی‌گیرد؛ برای ایمنی باید پیش از assertion یا پس از آن نوع را بررسی کرد.", "این درس بخشی از «07. Type Assertions and Casting» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Double Assertions\nconst value = \"hello\" as unknown as number;\nconsole.log(typeof value);",
        "string",
        "تا جایی که ممکن است از type predicate و narrowing استفاده کن و assertion را به مرزهای کد محدود نگه دار. (تمرین «Double Assertions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(117,
        "Type Assertions and Runtime Safety",
        "Type Assertions and Runtime Safety: Type assertion به کامپایلر می‌گوید نوع یک مقدار را چگونه ببیند، اما بررسی زمان اجرا انجام نمی‌دهد.",
        ["Type Assertions and Runtime Safety: با as یا نحو angle-bracket می‌توان نوع را تغییر داد؛ const assertion و satisfies کنترل دقیق‌تری روی نوع‌ها می‌دهند.", "Type Assertions and Runtime Safety: Assertion جای تبدیل واقعی داده را نمی‌گیرد؛ برای ایمنی باید پیش از assertion یا پس از آن نوع را بررسی کرد.", "این درس بخشی از «07. Type Assertions and Casting» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Assertions and Runtime Safety\nconst data: unknown = \"safe\";\nif (typeof data === \"string\") {\n  console.log(data);\n}",
        "safe",
        "تا جایی که ممکن است از type predicate و narrowing استفاده کن و assertion را به مرزهای کد محدود نگه دار. (تمرین «Type Assertions and Runtime Safety» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(118,
        "Safe Type Assertion Practices",
        "Safe Type Assertion Practices: Type assertion به کامپایلر می‌گوید نوع یک مقدار را چگونه ببیند، اما بررسی زمان اجرا انجام نمی‌دهد.",
        ["Safe Type Assertion Practices: با as یا نحو angle-bracket می‌توان نوع را تغییر داد؛ const assertion و satisfies کنترل دقیق‌تری روی نوع‌ها می‌دهند.", "Safe Type Assertion Practices: Assertion جای تبدیل واقعی داده را نمی‌گیرد؛ برای ایمنی باید پیش از assertion یا پس از آن نوع را بررسی کرد.", "این درس بخشی از «07. Type Assertions and Casting» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Safe Type Assertion Practices\nconst data: unknown = \"safe\";\nif (typeof data === \"string\") {\n  console.log(data);\n}",
        "safe",
        "تا جایی که ممکن است از type predicate و narrowing استفاده کن و assertion را به مرزهای کد محدود نگه دار. (تمرین «Safe Type Assertion Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
