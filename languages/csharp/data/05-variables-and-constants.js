(function () {
    const add = csharpGroup("05. Variables and Constants");

    add(78,
        "Variables",
        "در این درس «Variables» را بررسی می‌کنیم؛ متغیرها مقادیر قابل تغییر و ثابت‌ها مقادیر غیرقابل تغییر را نگه می‌دارند.",
        ["Variables: نوع متغیر می‌تواند صریح، با var استنتاجی یا dynamic باشد.", "Variables: const در زمان کامپایل و readonly در زمان ساخت مقدار می‌گیرد.", "کاربرد عملی: دامنه و طول عمر متغیر را کوچک و خوانا نگه دارید."],
        "using System;\n\nstring topic = \"Variables\";\nint total = 3 + 4;\nConsole.WriteLine($\"{topic}: {total}\");",
        "Variables: 7",
        "تا حد امکان از تغییرپذیری غیرضروری پرهیز کنید.",
        "csharp");

    add(79,
        "Declaring Variables",
        "در این درس «Declaring Variables» را بررسی می‌کنیم؛ متغیرها مقادیر قابل تغییر و ثابت‌ها مقادیر غیرقابل تغییر را نگه می‌دارند.",
        ["Declaring Variables: نوع متغیر می‌تواند صریح، با var استنتاجی یا dynamic باشد.", "Declaring Variables: const در زمان کامپایل و readonly در زمان ساخت مقدار می‌گیرد.", "کاربرد عملی: دامنه و طول عمر متغیر را کوچک و خوانا نگه دارید."],
        "using System;\n\nint count = 10;\ncount = count + 5;\nConsole.WriteLine($\"count = {count}\");",
        "count = 15",
        "تا حد امکان از تغییرپذیری غیرضروری پرهیز کنید.",
        "csharp");

    add(80,
        "Initializing Variables",
        "در این درس «Initializing Variables» را بررسی می‌کنیم؛ متغیرها مقادیر قابل تغییر و ثابت‌ها مقادیر غیرقابل تغییر را نگه می‌دارند.",
        ["Initializing Variables: نوع متغیر می‌تواند صریح، با var استنتاجی یا dynamic باشد.", "Initializing Variables: const در زمان کامپایل و readonly در زمان ساخت مقدار می‌گیرد.", "کاربرد عملی: دامنه و طول عمر متغیر را کوچک و خوانا نگه دارید."],
        "// Focus: Initializing Variables\nusing System;\n\nint count = 10;\ncount = count + 5;\nConsole.WriteLine($\"count = {count}\");",
        "count = 15",
        "تا حد امکان از تغییرپذیری غیرضروری پرهیز کنید.",
        "csharp");

    add(81,
        "Variable Assignment",
        "در این درس «Variable Assignment» را بررسی می‌کنیم؛ متغیرها مقادیر قابل تغییر و ثابت‌ها مقادیر غیرقابل تغییر را نگه می‌دارند.",
        ["Variable Assignment: نوع متغیر می‌تواند صریح، با var استنتاجی یا dynamic باشد.", "Variable Assignment: const در زمان کامپایل و readonly در زمان ساخت مقدار می‌گیرد.", "کاربرد عملی: دامنه و طول عمر متغیر را کوچک و خوانا نگه دارید."],
        "// Focus: Variable Assignment\nusing System;\n\nint count = 10;\ncount = count + 5;\nConsole.WriteLine($\"count = {count}\");",
        "count = 15",
        "تا حد امکان از تغییرپذیری غیرضروری پرهیز کنید.",
        "csharp");

    add(82,
        "Multiple Variable Declarations",
        "در این درس «Multiple Variable Declarations» را بررسی می‌کنیم؛ متغیرها مقادیر قابل تغییر و ثابت‌ها مقادیر غیرقابل تغییر را نگه می‌دارند.",
        ["Multiple Variable Declarations: نوع متغیر می‌تواند صریح، با var استنتاجی یا dynamic باشد.", "Multiple Variable Declarations: const در زمان کامپایل و readonly در زمان ساخت مقدار می‌گیرد.", "کاربرد عملی: دامنه و طول عمر متغیر را کوچک و خوانا نگه دارید."],
        "using System;\n\nint a = 1, b = 2, c = 3;\n(a, b) = (b, a);\nConsole.WriteLine($\"a={a} b={b} c={c}\");",
        "a=2 b=1 c=3",
        "تا حد امکان از تغییرپذیری غیرضروری پرهیز کنید.",
        "csharp");

    add(83,
        "Variable Naming Rules",
        "در این درس «Variable Naming Rules» را بررسی می‌کنیم؛ متغیرها مقادیر قابل تغییر و ثابت‌ها مقادیر غیرقابل تغییر را نگه می‌دارند.",
        ["Variable Naming Rules: نوع متغیر می‌تواند صریح، با var استنتاجی یا dynamic باشد.", "Variable Naming Rules: const در زمان کامپایل و readonly در زمان ساخت مقدار می‌گیرد.", "کاربرد عملی: دامنه و طول عمر متغیر را کوچک و خوانا نگه دارید."],
        "using System;\n\nstring topic = \"Variable Naming Rules\";\nint total = 3 + 4;\nConsole.WriteLine($\"{topic}: {total}\");",
        "Variable Naming Rules: 7",
        "تا حد امکان از تغییرپذیری غیرضروری پرهیز کنید.",
        "csharp");

    add(84,
        "Local Variables",
        "در این درس «Local Variables» را بررسی می‌کنیم؛ متغیرها مقادیر قابل تغییر و ثابت‌ها مقادیر غیرقابل تغییر را نگه می‌دارند.",
        ["Local Variables: نوع متغیر می‌تواند صریح، با var استنتاجی یا dynamic باشد.", "Local Variables: const در زمان کامپایل و readonly در زمان ساخت مقدار می‌گیرد.", "کاربرد عملی: دامنه و طول عمر متغیر را کوچک و خوانا نگه دارید."],
        "// Focus: Local Variables\nusing System;\n\nint count = 10;\ncount = count + 5;\nConsole.WriteLine($\"count = {count}\");",
        "count = 15",
        "تا حد امکان از تغییرپذیری غیرضروری پرهیز کنید.",
        "csharp");

    add(85,
        "Global-Like Fields and Members",
        "در این درس «Global-Like Fields and Members» را بررسی می‌کنیم؛ متغیرها مقادیر قابل تغییر و ثابت‌ها مقادیر غیرقابل تغییر را نگه می‌دارند.",
        ["Global-Like Fields and Members: نوع متغیر می‌تواند صریح، با var استنتاجی یا dynamic باشد.", "Global-Like Fields and Members: const در زمان کامپایل و readonly در زمان ساخت مقدار می‌گیرد.", "کاربرد عملی: دامنه و طول عمر متغیر را کوچک و خوانا نگه دارید."],
        "using System;\n\nstring topic = \"Global-Like Fields and Members\";\nint total = 3 + 4;\nConsole.WriteLine($\"{topic}: {total}\");",
        "Global-Like Fields and Members: 7",
        "تا حد امکان از تغییرپذیری غیرضروری پرهیز کنید.",
        "csharp");

    add(86,
        "Constants",
        "در این درس «Constants» را بررسی می‌کنیم؛ متغیرها مقادیر قابل تغییر و ثابت‌ها مقادیر غیرقابل تغییر را نگه می‌دارند.",
        ["Constants: نوع متغیر می‌تواند صریح، با var استنتاجی یا dynamic باشد.", "Constants: const در زمان کامپایل و readonly در زمان ساخت مقدار می‌گیرد.", "کاربرد عملی: دامنه و طول عمر متغیر را کوچک و خوانا نگه دارید."],
        "using System;\n\nconst double Pi = 3.14159;\nConsole.WriteLine($\"Pi = {Pi}\");",
        "Pi = 3.14159",
        "تا حد امکان از تغییرپذیری غیرضروری پرهیز کنید.",
        "csharp");

    add(87,
        "const Keyword",
        "در این درس «const Keyword» را بررسی می‌کنیم؛ متغیرها مقادیر قابل تغییر و ثابت‌ها مقادیر غیرقابل تغییر را نگه می‌دارند.",
        ["const Keyword: نوع متغیر می‌تواند صریح، با var استنتاجی یا dynamic باشد.", "const Keyword: const در زمان کامپایل و readonly در زمان ساخت مقدار می‌گیرد.", "کاربرد عملی: دامنه و طول عمر متغیر را کوچک و خوانا نگه دارید."],
        "// Focus: const Keyword\nusing System;\n\nconst double Pi = 3.14159;\nConsole.WriteLine($\"Pi = {Pi}\");",
        "Pi = 3.14159",
        "تا حد امکان از تغییرپذیری غیرضروری پرهیز کنید.",
        "csharp");

    add(88,
        "readonly Fields",
        "در این درس «readonly Fields» را بررسی می‌کنیم؛ متغیرها مقادیر قابل تغییر و ثابت‌ها مقادیر غیرقابل تغییر را نگه می‌دارند.",
        ["readonly Fields: نوع متغیر می‌تواند صریح، با var استنتاجی یا dynamic باشد.", "readonly Fields: const در زمان کامپایل و readonly در زمان ساخت مقدار می‌گیرد.", "کاربرد عملی: دامنه و طول عمر متغیر را کوچک و خوانا نگه دارید."],
        "using System;\n\nvar cfg = new Config();\nConsole.WriteLine($\"Max = {cfg.Max}\");\nclass Config { public readonly int Max = 10; }",
        "Max = 10",
        "تا حد امکان از تغییرپذیری غیرضروری پرهیز کنید.",
        "csharp");

    add(89,
        "Static Readonly Fields",
        "در این درس «Static Readonly Fields» را بررسی می‌کنیم؛ متغیرها مقادیر قابل تغییر و ثابت‌ها مقادیر غیرقابل تغییر را نگه می‌دارند.",
        ["Static Readonly Fields: نوع متغیر می‌تواند صریح، با var استنتاجی یا dynamic باشد.", "Static Readonly Fields: const در زمان کامپایل و readonly در زمان ساخت مقدار می‌گیرد.", "کاربرد عملی: دامنه و طول عمر متغیر را کوچک و خوانا نگه دارید."],
        "using System;\n\nConsole.WriteLine(Limits.Max);\nclass Limits { public static readonly int Max = 100; }",
        "100",
        "تا حد امکان از تغییرپذیری غیرضروری پرهیز کنید.",
        "csharp");

    add(90,
        "var Keyword",
        "در این درس «var Keyword» را بررسی می‌کنیم؛ متغیرها مقادیر قابل تغییر و ثابت‌ها مقادیر غیرقابل تغییر را نگه می‌دارند.",
        ["var Keyword: نوع متغیر می‌تواند صریح، با var استنتاجی یا dynamic باشد.", "var Keyword: const در زمان کامپایل و readonly در زمان ساخت مقدار می‌گیرد.", "کاربرد عملی: دامنه و طول عمر متغیر را کوچک و خوانا نگه دارید."],
        "using System;\n\nvar message = \"inferred\";\nvar number = 42;\nConsole.WriteLine($\"{message}: {number}\");",
        "inferred: 42",
        "تا حد امکان از تغییرپذیری غیرضروری پرهیز کنید.",
        "csharp");

    add(91,
        "Implicitly Typed Variables",
        "در این درس «Implicitly Typed Variables» را بررسی می‌کنیم؛ متغیرها مقادیر قابل تغییر و ثابت‌ها مقادیر غیرقابل تغییر را نگه می‌دارند.",
        ["Implicitly Typed Variables: نوع متغیر می‌تواند صریح، با var استنتاجی یا dynamic باشد.", "Implicitly Typed Variables: const در زمان کامپایل و readonly در زمان ساخت مقدار می‌گیرد.", "کاربرد عملی: دامنه و طول عمر متغیر را کوچک و خوانا نگه دارید."],
        "// Focus: Implicitly Typed Variables\nusing System;\n\nvar message = \"inferred\";\nvar number = 42;\nConsole.WriteLine($\"{message}: {number}\");",
        "inferred: 42",
        "تا حد امکان از تغییرپذیری غیرضروری پرهیز کنید.",
        "csharp");

    add(92,
        "Dynamic Variables",
        "در این درس «Dynamic Variables» را بررسی می‌کنیم؛ متغیرها مقادیر قابل تغییر و ثابت‌ها مقادیر غیرقابل تغییر را نگه می‌دارند.",
        ["Dynamic Variables: نوع متغیر می‌تواند صریح، با var استنتاجی یا dynamic باشد.", "Dynamic Variables: const در زمان کامپایل و readonly در زمان ساخت مقدار می‌گیرد.", "کاربرد عملی: دامنه و طول عمر متغیر را کوچک و خوانا نگه دارید."],
        "using System;\n\ndynamic value = 5;\nvalue = \"now a string\";\nConsole.WriteLine(value);",
        "now a string",
        "تا حد امکان از تغییرپذیری غیرضروری پرهیز کنید.",
        "csharp");

    add(93,
        "Variable Scope",
        "در این درس «Variable Scope» را بررسی می‌کنیم؛ متغیرها مقادیر قابل تغییر و ثابت‌ها مقادیر غیرقابل تغییر را نگه می‌دارند.",
        ["Variable Scope: نوع متغیر می‌تواند صریح، با var استنتاجی یا dynamic باشد.", "Variable Scope: const در زمان کامپایل و readonly در زمان ساخت مقدار می‌گیرد.", "کاربرد عملی: دامنه و طول عمر متغیر را کوچک و خوانا نگه دارید."],
        "using System;\n\nint outer = 1;\n{\n    int inner = 2;\n    Console.WriteLine(outer + inner);\n}",
        "3",
        "تا حد امکان از تغییرپذیری غیرضروری پرهیز کنید.",
        "csharp");

    add(94,
        "Variable Lifetime",
        "در این درس «Variable Lifetime» را بررسی می‌کنیم؛ متغیرها مقادیر قابل تغییر و ثابت‌ها مقادیر غیرقابل تغییر را نگه می‌دارند.",
        ["Variable Lifetime: نوع متغیر می‌تواند صریح، با var استنتاجی یا dynamic باشد.", "Variable Lifetime: const در زمان کامپایل و readonly در زمان ساخت مقدار می‌گیرد.", "کاربرد عملی: دامنه و طول عمر متغیر را کوچک و خوانا نگه دارید."],
        "// Focus: Variable Lifetime\nusing System;\n\nint outer = 1;\n{\n    int inner = 2;\n    Console.WriteLine(outer + inner);\n}",
        "3",
        "تا حد امکان از تغییرپذیری غیرضروری پرهیز کنید.",
        "csharp");

    add(95,
        "Definite Assignment",
        "در این درس «Definite Assignment» را بررسی می‌کنیم؛ متغیرها مقادیر قابل تغییر و ثابت‌ها مقادیر غیرقابل تغییر را نگه می‌دارند.",
        ["Definite Assignment: نوع متغیر می‌تواند صریح، با var استنتاجی یا dynamic باشد.", "Definite Assignment: const در زمان کامپایل و readonly در زمان ساخت مقدار می‌گیرد.", "کاربرد عملی: دامنه و طول عمر متغیر را کوچک و خوانا نگه دارید."],
        "using System;\n\nint value;\nvalue = 7;\nConsole.WriteLine(value);",
        "7",
        "تا حد امکان از تغییرپذیری غیرضروری پرهیز کنید.",
        "csharp");

    add(96,
        "Type Inference",
        "در این درس «Type Inference» را بررسی می‌کنیم؛ متغیرها مقادیر قابل تغییر و ثابت‌ها مقادیر غیرقابل تغییر را نگه می‌دارند.",
        ["Type Inference: نوع متغیر می‌تواند صریح، با var استنتاجی یا dynamic باشد.", "Type Inference: const در زمان کامپایل و readonly در زمان ساخت مقدار می‌گیرد.", "کاربرد عملی: دامنه و طول عمر متغیر را کوچک و خوانا نگه دارید."],
        "// Focus: Type Inference\nusing System;\n\nvar message = \"inferred\";\nvar number = 42;\nConsole.WriteLine($\"{message}: {number}\");",
        "inferred: 42",
        "تا حد امکان از تغییرپذیری غیرضروری پرهیز کنید.",
        "csharp");

    add(97,
        "Multiple Assignment",
        "در این درس «Multiple Assignment» را بررسی می‌کنیم؛ متغیرها مقادیر قابل تغییر و ثابت‌ها مقادیر غیرقابل تغییر را نگه می‌دارند.",
        ["Multiple Assignment: نوع متغیر می‌تواند صریح، با var استنتاجی یا dynamic باشد.", "Multiple Assignment: const در زمان کامپایل و readonly در زمان ساخت مقدار می‌گیرد.", "کاربرد عملی: دامنه و طول عمر متغیر را کوچک و خوانا نگه دارید."],
        "// Focus: Multiple Assignment\nusing System;\n\nint a = 1, b = 2, c = 3;\n(a, b) = (b, a);\nConsole.WriteLine($\"a={a} b={b} c={c}\");",
        "a=2 b=1 c=3",
        "تا حد امکان از تغییرپذیری غیرضروری پرهیز کنید.",
        "csharp");

    add(98,
        "Variable Best Practices",
        "در این درس «Variable Best Practices» را بررسی می‌کنیم؛ متغیرها مقادیر قابل تغییر و ثابت‌ها مقادیر غیرقابل تغییر را نگه می‌دارند.",
        ["Variable Best Practices: نوع متغیر می‌تواند صریح، با var استنتاجی یا dynamic باشد.", "Variable Best Practices: const در زمان کامپایل و readonly در زمان ساخت مقدار می‌گیرد.", "کاربرد عملی: دامنه و طول عمر متغیر را کوچک و خوانا نگه دارید."],
        "using System;\n\nstring topic = \"Variable Best Practices\";\nint total = 3 + 4;\nConsole.WriteLine($\"{topic}: {total}\");",
        "Variable Best Practices: 7",
        "تا حد امکان از تغییرپذیری غیرضروری پرهیز کنید.",
        "csharp");

})();
