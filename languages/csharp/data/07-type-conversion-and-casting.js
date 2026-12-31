(function () {
    const add = csharpGroup("07. Type Conversion and Casting");

    add(132,
        "Introduction to Type Conversion",
        "در این درس «Introduction to Type Conversion» را بررسی می‌کنیم؛ تبدیل نوع در C# می‌تواند ضمنی، صریح، checked یا با Convert انجام شود.",
        ["Introduction to Type Conversion: تبدیل گسترده‌کننده ایمن است و تبدیل narrowing نیاز به بررسی دارد.", "Introduction to Type Conversion: TryParse برای ورودی کاربر از Parse امن‌تر است.", "کاربرد عملی: از OverflowException و از دست رفتن دقت جلوگیری کنید."],
        "using System;\n\nint number = 10;\ndouble converted = number;\nConsole.WriteLine($\"{number} -> {converted}\");",
        "10 -> 10",
        "قبل از cast، محدودهٔ مقدار مبدأ را بررسی کنید.",
        "csharp");

    add(133,
        "Implicit Conversion",
        "در این درس «Implicit Conversion» را بررسی می‌کنیم؛ تبدیل نوع در C# می‌تواند ضمنی، صریح، checked یا با Convert انجام شود.",
        ["Implicit Conversion: تبدیل گسترده‌کننده ایمن است و تبدیل narrowing نیاز به بررسی دارد.", "Implicit Conversion: TryParse برای ورودی کاربر از Parse امن‌تر است.", "کاربرد عملی: از OverflowException و از دست رفتن دقت جلوگیری کنید."],
        "using System;\n\nint small = 42;\nlong wide = small;\ndouble value = wide;\nConsole.WriteLine($\"implicit: {value}\");",
        "implicit: 42",
        "قبل از cast، محدودهٔ مقدار مبدأ را بررسی کنید.",
        "csharp");

    add(134,
        "Explicit Conversion",
        "در این درس «Explicit Conversion» را بررسی می‌کنیم؛ تبدیل نوع در C# می‌تواند ضمنی، صریح، checked یا با Convert انجام شود.",
        ["Explicit Conversion: تبدیل گسترده‌کننده ایمن است و تبدیل narrowing نیاز به بررسی دارد.", "Explicit Conversion: TryParse برای ورودی کاربر از Parse امن‌تر است.", "کاربرد عملی: از OverflowException و از دست رفتن دقت جلوگیری کنید."],
        "using System;\n\ndouble price = 19.95;\nint rounded = (int)price;\nConsole.WriteLine($\"explicit: {rounded}\");",
        "explicit: 19",
        "قبل از cast، محدودهٔ مقدار مبدأ را بررسی کنید.",
        "csharp");

    add(135,
        "Type Casting",
        "در این درس «Type Casting» را بررسی می‌کنیم؛ تبدیل نوع در C# می‌تواند ضمنی، صریح، checked یا با Convert انجام شود.",
        ["Type Casting: تبدیل گسترده‌کننده ایمن است و تبدیل narrowing نیاز به بررسی دارد.", "Type Casting: TryParse برای ورودی کاربر از Parse امن‌تر است.", "کاربرد عملی: از OverflowException و از دست رفتن دقت جلوگیری کنید."],
        "// Focus: Type Casting\nusing System;\n\ndouble price = 19.95;\nint rounded = (int)price;\nConsole.WriteLine($\"explicit: {rounded}\");",
        "explicit: 19",
        "قبل از cast، محدودهٔ مقدار مبدأ را بررسی کنید.",
        "csharp");

    add(136,
        "Numeric Conversions",
        "در این درس «Numeric Conversions» را بررسی می‌کنیم؛ تبدیل نوع در C# می‌تواند ضمنی، صریح، checked یا با Convert انجام شود.",
        ["Numeric Conversions: تبدیل گسترده‌کننده ایمن است و تبدیل narrowing نیاز به بررسی دارد.", "Numeric Conversions: TryParse برای ورودی کاربر از Parse امن‌تر است.", "کاربرد عملی: از OverflowException و از دست رفتن دقت جلوگیری کنید."],
        "// Focus: Numeric Conversions\nusing System;\n\nint small = 42;\nlong wide = small;\ndouble value = wide;\nConsole.WriteLine($\"implicit: {value}\");",
        "implicit: 42",
        "قبل از cast، محدودهٔ مقدار مبدأ را بررسی کنید.",
        "csharp");

    add(137,
        "Integer to Floating-Point Conversion",
        "در این درس «Integer to Floating-Point Conversion» را بررسی می‌کنیم؛ تبدیل نوع در C# می‌تواند ضمنی، صریح، checked یا با Convert انجام شود.",
        ["Integer to Floating-Point Conversion: تبدیل گسترده‌کننده ایمن است و تبدیل narrowing نیاز به بررسی دارد.", "Integer to Floating-Point Conversion: TryParse برای ورودی کاربر از Parse امن‌تر است.", "کاربرد عملی: از OverflowException و از دست رفتن دقت جلوگیری کنید."],
        "using System;\n\nint count = 5;\ndouble average = count / 2.0;\nConsole.WriteLine($\"average: {average}\");",
        "average: 2.5",
        "قبل از cast، محدودهٔ مقدار مبدأ را بررسی کنید.",
        "csharp");

    add(138,
        "Floating-Point to Integer Conversion",
        "در این درس «Floating-Point to Integer Conversion» را بررسی می‌کنیم؛ تبدیل نوع در C# می‌تواند ضمنی، صریح، checked یا با Convert انجام شود.",
        ["Floating-Point to Integer Conversion: تبدیل گسترده‌کننده ایمن است و تبدیل narrowing نیاز به بررسی دارد.", "Floating-Point to Integer Conversion: TryParse برای ورودی کاربر از Parse امن‌تر است.", "کاربرد عملی: از OverflowException و از دست رفتن دقت جلوگیری کنید."],
        "// Focus: Floating-Point to Integer Conversion\nusing System;\n\ndouble price = 19.95;\nint rounded = (int)price;\nConsole.WriteLine($\"explicit: {rounded}\");",
        "explicit: 19",
        "قبل از cast، محدودهٔ مقدار مبدأ را بررسی کنید.",
        "csharp");

    add(139,
        "Widening and Narrowing Conversions",
        "در این درس «Widening and Narrowing Conversions» را بررسی می‌کنیم؛ تبدیل نوع در C# می‌تواند ضمنی، صریح، checked یا با Convert انجام شود.",
        ["Widening and Narrowing Conversions: تبدیل گسترده‌کننده ایمن است و تبدیل narrowing نیاز به بررسی دارد.", "Widening and Narrowing Conversions: TryParse برای ورودی کاربر از Parse امن‌تر است.", "کاربرد عملی: از OverflowException و از دست رفتن دقت جلوگیری کنید."],
        "// Focus: Widening and Narrowing Conversions\nusing System;\n\nint small = 42;\nlong wide = small;\ndouble value = wide;\nConsole.WriteLine($\"implicit: {value}\");",
        "implicit: 42",
        "قبل از cast، محدودهٔ مقدار مبدأ را بررسی کنید.",
        "csharp");

    add(140,
        "Checked Conversions",
        "در این درس «Checked Conversions» را بررسی می‌کنیم؛ تبدیل نوع در C# می‌تواند ضمنی، صریح، checked یا با Convert انجام شود.",
        ["Checked Conversions: تبدیل گسترده‌کننده ایمن است و تبدیل narrowing نیاز به بررسی دارد.", "Checked Conversions: TryParse برای ورودی کاربر از Parse امن‌تر است.", "کاربرد عملی: از OverflowException و از دست رفتن دقت جلوگیری کنید."],
        "using System;\n\nint max = int.MaxValue;\nunchecked { int wrapped = max + 1; Console.WriteLine($\"unchecked: {wrapped}\"); }",
        "unchecked: -2147483648",
        "قبل از cast، محدودهٔ مقدار مبدأ را بررسی کنید.",
        "csharp");

    add(141,
        "Unchecked Conversions",
        "در این درس «Unchecked Conversions» را بررسی می‌کنیم؛ تبدیل نوع در C# می‌تواند ضمنی، صریح، checked یا با Convert انجام شود.",
        ["Unchecked Conversions: تبدیل گسترده‌کننده ایمن است و تبدیل narrowing نیاز به بررسی دارد.", "Unchecked Conversions: TryParse برای ورودی کاربر از Parse امن‌تر است.", "کاربرد عملی: از OverflowException و از دست رفتن دقت جلوگیری کنید."],
        "using System;\n\nint max = int.MaxValue;\nint wrapped = unchecked(max + 1);\nConsole.WriteLine(wrapped);",
        "-2147483648",
        "قبل از cast، محدودهٔ مقدار مبدأ را بررسی کنید.",
        "csharp");

    add(142,
        "Convert Class",
        "در این درس «Convert Class» را بررسی می‌کنیم؛ تبدیل نوع در C# می‌تواند ضمنی، صریح، checked یا با Convert انجام شود.",
        ["Convert Class: تبدیل گسترده‌کننده ایمن است و تبدیل narrowing نیاز به بررسی دارد.", "Convert Class: TryParse برای ورودی کاربر از Parse امن‌تر است.", "کاربرد عملی: از OverflowException و از دست رفتن دقت جلوگیری کنید."],
        "using System;\n\nstring text = \"123\";\nint value = Convert.ToInt32(text);\nConsole.WriteLine($\"Convert.ToInt32: {value}\");",
        "Convert.ToInt32: 123",
        "قبل از cast، محدودهٔ مقدار مبدأ را بررسی کنید.",
        "csharp");

    add(143,
        "Convert.ToInt32()",
        "در این درس «Convert.ToInt32()» را بررسی می‌کنیم؛ تبدیل نوع در C# می‌تواند ضمنی، صریح، checked یا با Convert انجام شود.",
        ["Convert.ToInt32(): تبدیل گسترده‌کننده ایمن است و تبدیل narrowing نیاز به بررسی دارد.", "Convert.ToInt32(): TryParse برای ورودی کاربر از Parse امن‌تر است.", "کاربرد عملی: از OverflowException و از دست رفتن دقت جلوگیری کنید."],
        "// Focus: Convert.ToInt32()\nusing System;\n\nstring text = \"123\";\nint value = Convert.ToInt32(text);\nConsole.WriteLine($\"Convert.ToInt32: {value}\");",
        "Convert.ToInt32: 123",
        "قبل از cast، محدودهٔ مقدار مبدأ را بررسی کنید.",
        "csharp");

    add(144,
        "Convert.ToDouble()",
        "در این درس «Convert.ToDouble()» را بررسی می‌کنیم؛ تبدیل نوع در C# می‌تواند ضمنی، صریح، checked یا با Convert انجام شود.",
        ["Convert.ToDouble(): تبدیل گسترده‌کننده ایمن است و تبدیل narrowing نیاز به بررسی دارد.", "Convert.ToDouble(): TryParse برای ورودی کاربر از Parse امن‌تر است.", "کاربرد عملی: از OverflowException و از دست رفتن دقت جلوگیری کنید."],
        "using System;\n\ndouble value = Convert.ToDouble(\"12.5\");\nConsole.WriteLine($\"Convert.ToDouble: {value}\");",
        "Convert.ToDouble: 12.5",
        "قبل از cast، محدودهٔ مقدار مبدأ را بررسی کنید.",
        "csharp");

    add(145,
        "Convert.ToString()",
        "در این درس «Convert.ToString()» را بررسی می‌کنیم؛ تبدیل نوع در C# می‌تواند ضمنی، صریح، checked یا با Convert انجام شود.",
        ["Convert.ToString(): تبدیل گسترده‌کننده ایمن است و تبدیل narrowing نیاز به بررسی دارد.", "Convert.ToString(): TryParse برای ورودی کاربر از Parse امن‌تر است.", "کاربرد عملی: از OverflowException و از دست رفتن دقت جلوگیری کنید."],
        "using System;\n\nstring text = Convert.ToString(42);\nConsole.WriteLine($\"Convert.ToString: {text}\");",
        "Convert.ToString: 42",
        "قبل از cast، محدودهٔ مقدار مبدأ را بررسی کنید.",
        "csharp");

    add(146,
        "Parse()",
        "در این درس «Parse()» را بررسی می‌کنیم؛ تبدیل نوع در C# می‌تواند ضمنی، صریح، checked یا با Convert انجام شود.",
        ["Parse(): تبدیل گسترده‌کننده ایمن است و تبدیل narrowing نیاز به بررسی دارد.", "Parse(): TryParse برای ورودی کاربر از Parse امن‌تر است.", "کاربرد عملی: از OverflowException و از دست رفتن دقت جلوگیری کنید."],
        "using System;\n\nint value = int.Parse(\"42\");\nConsole.WriteLine($\"Parse: {value}\");",
        "Parse: 42",
        "قبل از cast، محدودهٔ مقدار مبدأ را بررسی کنید.",
        "csharp");

    add(147,
        "TryParse()",
        "در این درس «TryParse()» را بررسی می‌کنیم؛ تبدیل نوع در C# می‌تواند ضمنی، صریح، checked یا با Convert انجام شود.",
        ["TryParse(): تبدیل گسترده‌کننده ایمن است و تبدیل narrowing نیاز به بررسی دارد.", "TryParse(): TryParse برای ورودی کاربر از Parse امن‌تر است.", "کاربرد عملی: از OverflowException و از دست رفتن دقت جلوگیری کنید."],
        "using System;\n\nbool ok = int.TryParse(\"42\", out int value);\nConsole.WriteLine($\"TryParse: {ok} {value}\");",
        "TryParse: True 42",
        "قبل از cast، محدودهٔ مقدار مبدأ را بررسی کنید.",
        "csharp");

    add(148,
        "Casting Between Reference Types",
        "در این درس «Casting Between Reference Types» را بررسی می‌کنیم؛ تبدیل نوع در C# می‌تواند ضمنی، صریح، checked یا با Convert انجام شود.",
        ["Casting Between Reference Types: تبدیل گسترده‌کننده ایمن است و تبدیل narrowing نیاز به بررسی دارد.", "Casting Between Reference Types: TryParse برای ورودی کاربر از Parse امن‌تر است.", "کاربرد عملی: از OverflowException و از دست رفتن دقت جلوگیری کنید."],
        "using System;\n\nobject value = \"hello\";\nstring text = (string)value;\nConsole.WriteLine(text);",
        "hello",
        "قبل از cast، محدودهٔ مقدار مبدأ را بررسی کنید.",
        "csharp");

    add(149,
        "Boxing and Unboxing",
        "در این درس «Boxing and Unboxing» را بررسی می‌کنیم؛ تبدیل نوع در C# می‌تواند ضمنی، صریح، checked یا با Convert انجام شود.",
        ["Boxing and Unboxing: تبدیل گسترده‌کننده ایمن است و تبدیل narrowing نیاز به بررسی دارد.", "Boxing and Unboxing: TryParse برای ورودی کاربر از Parse امن‌تر است.", "کاربرد عملی: از OverflowException و از دست رفتن دقت جلوگیری کنید."],
        "using System;\n\nint number = 42;\nobject boxed = number;\nint unboxed = (int)boxed;\nConsole.WriteLine($\"boxed={boxed} unboxed={unboxed}\");",
        "boxed=42 unboxed=42",
        "قبل از cast، محدودهٔ مقدار مبدأ را بررسی کنید.",
        "csharp");

})();
