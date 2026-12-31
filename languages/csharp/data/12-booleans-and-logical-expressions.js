(function () {
    const add = csharpGroup("12. Booleans and Logical Expressions");

    add(244,
        "Boolean Values",
        "در این درس «Boolean Values» را بررسی می‌کنیم؛ بولی‌ها نتیجهٔ مقایسه‌ها و شرط‌ها را در قالب true/false نگه می‌دارند.",
        ["Boolean Values: عملگرهای && و || ارزیابی کوتاه‌مدت دارند.", "Boolean Values: bool? سه حالت true، false و null را پشتیبانی می‌کند.", "کاربرد عملی: شرط‌ها را ساده و بدون تکرار بنویسید."],
        "using System;\n\nbool isReady = true;\nConsole.WriteLine(isReady);",
        "True",
        "از مقایسهٔ صریح با true در شرط‌ها پرهیز کنید.",
        "csharp");

    add(245,
        "Boolean Variables",
        "در این درس «Boolean Variables» را بررسی می‌کنیم؛ بولی‌ها نتیجهٔ مقایسه‌ها و شرط‌ها را در قالب true/false نگه می‌دارند.",
        ["Boolean Variables: عملگرهای && و || ارزیابی کوتاه‌مدت دارند.", "Boolean Variables: bool? سه حالت true، false و null را پشتیبانی می‌کند.", "کاربرد عملی: شرط‌ها را ساده و بدون تکرار بنویسید."],
        "// Focus: Boolean Variables\nusing System;\n\nbool isReady = true;\nConsole.WriteLine(isReady);",
        "True",
        "از مقایسهٔ صریح با true در شرط‌ها پرهیز کنید.",
        "csharp");

    add(246,
        "Boolean Expressions",
        "در این درس «Boolean Expressions» را بررسی می‌کنیم؛ بولی‌ها نتیجهٔ مقایسه‌ها و شرط‌ها را در قالب true/false نگه می‌دارند.",
        ["Boolean Expressions: عملگرهای && و || ارزیابی کوتاه‌مدت دارند.", "Boolean Expressions: bool? سه حالت true، false و null را پشتیبانی می‌کند.", "کاربرد عملی: شرط‌ها را ساده و بدون تکرار بنویسید."],
        "using System;\n\nint age = 20;\nbool canVote = age >= 18;\nConsole.WriteLine(canVote);",
        "True",
        "از مقایسهٔ صریح با true در شرط‌ها پرهیز کنید.",
        "csharp");

    add(247,
        "Boolean Comparisons",
        "در این درس «Boolean Comparisons» را بررسی می‌کنیم؛ بولی‌ها نتیجهٔ مقایسه‌ها و شرط‌ها را در قالب true/false نگه می‌دارند.",
        ["Boolean Comparisons: عملگرهای && و || ارزیابی کوتاه‌مدت دارند.", "Boolean Comparisons: bool? سه حالت true، false و null را پشتیبانی می‌کند.", "کاربرد عملی: شرط‌ها را ساده و بدون تکرار بنویسید."],
        "using System;\n\nConsole.WriteLine($\"3 < 5 = {3 < 5}\");",
        "3 < 5 = True",
        "از مقایسهٔ صریح با true در شرط‌ها پرهیز کنید.",
        "csharp");

    add(248,
        "Logical AND",
        "در این درس «Logical AND» را بررسی می‌کنیم؛ بولی‌ها نتیجهٔ مقایسه‌ها و شرط‌ها را در قالب true/false نگه می‌دارند.",
        ["Logical AND: عملگرهای && و || ارزیابی کوتاه‌مدت دارند.", "Logical AND: bool? سه حالت true، false و null را پشتیبانی می‌کند.", "کاربرد عملی: شرط‌ها را ساده و بدون تکرار بنویسید."],
        "using System;\n\nConsole.WriteLine(true && false);",
        "False",
        "از مقایسهٔ صریح با true در شرط‌ها پرهیز کنید.",
        "csharp");

    add(249,
        "Logical OR",
        "در این درس «Logical OR» را بررسی می‌کنیم؛ بولی‌ها نتیجهٔ مقایسه‌ها و شرط‌ها را در قالب true/false نگه می‌دارند.",
        ["Logical OR: عملگرهای && و || ارزیابی کوتاه‌مدت دارند.", "Logical OR: bool? سه حالت true، false و null را پشتیبانی می‌کند.", "کاربرد عملی: شرط‌ها را ساده و بدون تکرار بنویسید."],
        "using System;\n\nConsole.WriteLine(false || true);",
        "True",
        "از مقایسهٔ صریح با true در شرط‌ها پرهیز کنید.",
        "csharp");

    add(250,
        "Logical NOT",
        "در این درس «Logical NOT» را بررسی می‌کنیم؛ بولی‌ها نتیجهٔ مقایسه‌ها و شرط‌ها را در قالب true/false نگه می‌دارند.",
        ["Logical NOT: عملگرهای && و || ارزیابی کوتاه‌مدت دارند.", "Logical NOT: bool? سه حالت true، false و null را پشتیبانی می‌کند.", "کاربرد عملی: شرط‌ها را ساده و بدون تکرار بنویسید."],
        "using System;\n\nConsole.WriteLine(!false);",
        "True",
        "از مقایسهٔ صریح با true در شرط‌ها پرهیز کنید.",
        "csharp");

    add(251,
        "Short-Circuit Evaluation",
        "در این درس «Short-Circuit Evaluation» را بررسی می‌کنیم؛ بولی‌ها نتیجهٔ مقایسه‌ها و شرط‌ها را در قالب true/false نگه می‌دارند.",
        ["Short-Circuit Evaluation: عملگرهای && و || ارزیابی کوتاه‌مدت دارند.", "Short-Circuit Evaluation: bool? سه حالت true، false و null را پشتیبانی می‌کند.", "کاربرد عملی: شرط‌ها را ساده و بدون تکرار بنویسید."],
        "using System;\n\nbool result = false && Throw();\nConsole.WriteLine(result);\nbool Throw() => throw new Exception(\"never called\");",
        "False",
        "از مقایسهٔ صریح با true در شرط‌ها پرهیز کنید.",
        "csharp");

    add(252,
        "Truth Tables",
        "در این درس «Truth Tables» را بررسی می‌کنیم؛ بولی‌ها نتیجهٔ مقایسه‌ها و شرط‌ها را در قالب true/false نگه می‌دارند.",
        ["Truth Tables: عملگرهای && و || ارزیابی کوتاه‌مدت دارند.", "Truth Tables: bool? سه حالت true، false و null را پشتیبانی می‌کند.", "کاربرد عملی: شرط‌ها را ساده و بدون تکرار بنویسید."],
        "using System;\n\nConsole.WriteLine($\"T&&T={true && true} T&&F={true && false}\");",
        "T&&T=True T&&F=False",
        "از مقایسهٔ صریح با true در شرط‌ها پرهیز کنید.",
        "csharp");

    add(253,
        "Boolean Return Values",
        "در این درس «Boolean Return Values» را بررسی می‌کنیم؛ بولی‌ها نتیجهٔ مقایسه‌ها و شرط‌ها را در قالب true/false نگه می‌دارند.",
        ["Boolean Return Values: عملگرهای && و || ارزیابی کوتاه‌مدت دارند.", "Boolean Return Values: bool? سه حالت true، false و null را پشتیبانی می‌کند.", "کاربرد عملی: شرط‌ها را ساده و بدون تکرار بنویسید."],
        "using System;\n\nbool IsPositive(int n) => n > 0;\nConsole.WriteLine(IsPositive(5));",
        "True",
        "از مقایسهٔ صریح با true در شرط‌ها پرهیز کنید.",
        "csharp");

    add(254,
        "Boolean Methods",
        "در این درس «Boolean Methods» را بررسی می‌کنیم؛ بولی‌ها نتیجهٔ مقایسه‌ها و شرط‌ها را در قالب true/false نگه می‌دارند.",
        ["Boolean Methods: عملگرهای && و || ارزیابی کوتاه‌مدت دارند.", "Boolean Methods: bool? سه حالت true، false و null را پشتیبانی می‌کند.", "کاربرد عملی: شرط‌ها را ساده و بدون تکرار بنویسید."],
        "// Focus: Boolean Methods\nusing System;\n\nbool IsPositive(int n) => n > 0;\nConsole.WriteLine(IsPositive(5));",
        "True",
        "از مقایسهٔ صریح با true در شرط‌ها پرهیز کنید.",
        "csharp");

    add(255,
        "Boolean Logic",
        "در این درس «Boolean Logic» را بررسی می‌کنیم؛ بولی‌ها نتیجهٔ مقایسه‌ها و شرط‌ها را در قالب true/false نگه می‌دارند.",
        ["Boolean Logic: عملگرهای && و || ارزیابی کوتاه‌مدت دارند.", "Boolean Logic: bool? سه حالت true، false و null را پشتیبانی می‌کند.", "کاربرد عملی: شرط‌ها را ساده و بدون تکرار بنویسید."],
        "using System;\n\nbool hasKey = true, hasDoor = true;\nConsole.WriteLine(hasKey && hasDoor);",
        "True",
        "از مقایسهٔ صریح با true در شرط‌ها پرهیز کنید.",
        "csharp");

    add(256,
        "Nullable Boolean",
        "در این درس «Nullable Boolean» را بررسی می‌کنیم؛ بولی‌ها نتیجهٔ مقایسه‌ها و شرط‌ها را در قالب true/false نگه می‌دارند.",
        ["Nullable Boolean: عملگرهای && و || ارزیابی کوتاه‌مدت دارند.", "Nullable Boolean: bool? سه حالت true، false و null را پشتیبانی می‌کند.", "کاربرد عملی: شرط‌ها را ساده و بدون تکرار بنویسید."],
        "using System;\n\nbool? flag = null;\nConsole.WriteLine(flag ?? false);",
        "False",
        "از مقایسهٔ صریح با true در شرط‌ها پرهیز کنید.",
        "csharp");

    add(257,
        "bool? and Three-Valued Logic",
        "در این درس «bool? and Three-Valued Logic» را بررسی می‌کنیم؛ بولی‌ها نتیجهٔ مقایسه‌ها و شرط‌ها را در قالب true/false نگه می‌دارند.",
        ["bool? and Three-Valued Logic: عملگرهای && و || ارزیابی کوتاه‌مدت دارند.", "bool? and Three-Valued Logic: bool? سه حالت true، false و null را پشتیبانی می‌کند.", "کاربرد عملی: شرط‌ها را ساده و بدون تکرار بنویسید."],
        "using System;\n\nbool? yes = true, no = false, unknown = null;\nConsole.WriteLine($\"{yes} {no} {unknown ?? false}\");",
        "True False False",
        "از مقایسهٔ صریح با true در شرط‌ها پرهیز کنید.",
        "csharp");

    add(258,
        "Boolean Pattern Matching",
        "در این درس «Boolean Pattern Matching» را بررسی می‌کنیم؛ بولی‌ها نتیجهٔ مقایسه‌ها و شرط‌ها را در قالب true/false نگه می‌دارند.",
        ["Boolean Pattern Matching: عملگرهای && و || ارزیابی کوتاه‌مدت دارند.", "Boolean Pattern Matching: bool? سه حالت true، false و null را پشتیبانی می‌کند.", "کاربرد عملی: شرط‌ها را ساده و بدون تکرار بنویسید."],
        "using System;\n\nbool flag = true;\nConsole.WriteLine(flag is true);",
        "True",
        "از مقایسهٔ صریح با true در شرط‌ها پرهیز کنید.",
        "csharp");

    add(259,
        "Boolean Best Practices",
        "در این درس «Boolean Best Practices» را بررسی می‌کنیم؛ بولی‌ها نتیجهٔ مقایسه‌ها و شرط‌ها را در قالب true/false نگه می‌دارند.",
        ["Boolean Best Practices: عملگرهای && و || ارزیابی کوتاه‌مدت دارند.", "Boolean Best Practices: bool? سه حالت true، false و null را پشتیبانی می‌کند.", "کاربرد عملی: شرط‌ها را ساده و بدون تکرار بنویسید."],
        "using System;\n\nbool isEnabled = true;\nConsole.WriteLine(isEnabled ? \"enabled\" : \"disabled\");",
        "enabled",
        "از مقایسهٔ صریح با true در شرط‌ها پرهیز کنید.",
        "csharp");

})();
