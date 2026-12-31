(function () {
    const add = cGroup("11. Conditional Statements");

    add(206,
        "Decision Making in C",
        "در این درس «Decision Making in C» را بررسی می‌کنیم؛ این درس دستورهای شرطی و انتخاب چندشاخه‌ای در C را توضیح می‌دهد.",
        ["Decision Making in C: if و else برای تصمیم‌های بولی و switch برای انتخاب بر اساس مقدار صحیح یا شمارشی به کار می‌روند.", "Decision Making in C: break از ادامهٔ شاخه‌ها جلوگیری می‌کند و در نبود آن، fallthrough رخ می‌دهد؛ default نیز حالت پیش‌فرض است.", "کاربرد عملی: می‌توانید منطق شرطی را با if یا switch پیاده کنید و همهٔ حالت‌ها از جمله ورودی نامعتبر را پوشش دهید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int score = 75;\n    if (score >= 50) printf(\"passed\\n\");\n    return 0;\n}",
        "passed",
        "در switch همیشه به‌طور آگاهانه دربارهٔ fallthrough تصمیم بگیرید و در صورت نیاز آن را با کامنت مستند کنید.",
        "c");

    add(207,
        "if Statement",
        "در این درس «if Statement» را بررسی می‌کنیم؛ این درس دستورهای شرطی و انتخاب چندشاخه‌ای در C را توضیح می‌دهد.",
        ["if Statement: if و else برای تصمیم‌های بولی و switch برای انتخاب بر اساس مقدار صحیح یا شمارشی به کار می‌روند.", "if Statement: break از ادامهٔ شاخه‌ها جلوگیری می‌کند و در نبود آن، fallthrough رخ می‌دهد؛ default نیز حالت پیش‌فرض است.", "کاربرد عملی: می‌توانید منطق شرطی را با if یا switch پیاده کنید و همهٔ حالت‌ها از جمله ورودی نامعتبر را پوشش دهید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int temperature = 10;\n    if (temperature < 15) printf(\"take a jacket\\n\");\n    return 0;\n}",
        "take a jacket",
        "در switch همیشه به‌طور آگاهانه دربارهٔ fallthrough تصمیم بگیرید و در صورت نیاز آن را با کامنت مستند کنید.",
        "c");

    add(208,
        "if...else Statement",
        "در این درس «if...else Statement» را بررسی می‌کنیم؛ این درس دستورهای شرطی و انتخاب چندشاخه‌ای در C را توضیح می‌دهد.",
        ["if...else Statement: if و else برای تصمیم‌های بولی و switch برای انتخاب بر اساس مقدار صحیح یا شمارشی به کار می‌روند.", "if...else Statement: break از ادامهٔ شاخه‌ها جلوگیری می‌کند و در نبود آن، fallthrough رخ می‌دهد؛ default نیز حالت پیش‌فرض است.", "کاربرد عملی: می‌توانید منطق شرطی را با if یا switch پیاده کنید و همهٔ حالت‌ها از جمله ورودی نامعتبر را پوشش دهید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int number = 3;\n    if (number % 2 == 0) printf(\"even\\n\");\n    else printf(\"odd\\n\");\n    return 0;\n}",
        "odd",
        "در switch همیشه به‌طور آگاهانه دربارهٔ fallthrough تصمیم بگیرید و در صورت نیاز آن را با کامنت مستند کنید.",
        "c");

    add(209,
        "if...else if Statement",
        "در این درس «if...else if Statement» را بررسی می‌کنیم؛ این درس دستورهای شرطی و انتخاب چندشاخه‌ای در C را توضیح می‌دهد.",
        ["if...else if Statement: if و else برای تصمیم‌های بولی و switch برای انتخاب بر اساس مقدار صحیح یا شمارشی به کار می‌روند.", "if...else if Statement: break از ادامهٔ شاخه‌ها جلوگیری می‌کند و در نبود آن، fallthrough رخ می‌دهد؛ default نیز حالت پیش‌فرض است.", "کاربرد عملی: می‌توانید منطق شرطی را با if یا switch پیاده کنید و همهٔ حالت‌ها از جمله ورودی نامعتبر را پوشش دهید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int score = 85;\n    if (score >= 90) printf(\"A\\n\");\n    else if (score >= 80) printf(\"B\\n\");\n    else printf(\"C\\n\");\n    return 0;\n}",
        "B",
        "در switch همیشه به‌طور آگاهانه دربارهٔ fallthrough تصمیم بگیرید و در صورت نیاز آن را با کامنت مستند کنید.",
        "c");

    add(210,
        "Nested if Statements",
        "در این درس «Nested if Statements» را بررسی می‌کنیم؛ این درس دستورهای شرطی و انتخاب چندشاخه‌ای در C را توضیح می‌دهد.",
        ["Nested if Statements: if و else برای تصمیم‌های بولی و switch برای انتخاب بر اساس مقدار صحیح یا شمارشی به کار می‌روند.", "Nested if Statements: break از ادامهٔ شاخه‌ها جلوگیری می‌کند و در نبود آن، fallthrough رخ می‌دهد؛ default نیز حالت پیش‌فرض است.", "کاربرد عملی: می‌توانید منطق شرطی را با if یا switch پیاده کنید و همهٔ حالت‌ها از جمله ورودی نامعتبر را پوشش دهید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int age = 20, has_id = 1;\n    if (age >= 18) {\n        if (has_id) printf(\"adult with ID\\n\");\n    }\n    return 0;\n}",
        "adult with ID",
        "در switch همیشه به‌طور آگاهانه دربارهٔ fallthrough تصمیم بگیرید و در صورت نیاز آن را با کامنت مستند کنید.",
        "c");

    add(211,
        "Conditional Expressions",
        "در این درس «Conditional Expressions» را بررسی می‌کنیم؛ این درس دستورهای شرطی و انتخاب چندشاخه‌ای در C را توضیح می‌دهد.",
        ["Conditional Expressions: if و else برای تصمیم‌های بولی و switch برای انتخاب بر اساس مقدار صحیح یا شمارشی به کار می‌روند.", "Conditional Expressions: break از ادامهٔ شاخه‌ها جلوگیری می‌کند و در نبود آن، fallthrough رخ می‌دهد؛ default نیز حالت پیش‌فرض است.", "کاربرد عملی: می‌توانید منطق شرطی را با if یا switch پیاده کنید و همهٔ حالت‌ها از جمله ورودی نامعتبر را پوشش دهید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int items = 3;\n    printf(\"price: %s\\n\", items > 0 ? \"available\" : \"empty\");\n    return 0;\n}",
        "price: available",
        "در switch همیشه به‌طور آگاهانه دربارهٔ fallthrough تصمیم بگیرید و در صورت نیاز آن را با کامنت مستند کنید.",
        "c");

    add(212,
        "switch Statement",
        "در این درس «switch Statement» را بررسی می‌کنیم؛ این درس دستورهای شرطی و انتخاب چندشاخه‌ای در C را توضیح می‌دهد.",
        ["switch Statement: if و else برای تصمیم‌های بولی و switch برای انتخاب بر اساس مقدار صحیح یا شمارشی به کار می‌روند.", "switch Statement: break از ادامهٔ شاخه‌ها جلوگیری می‌کند و در نبود آن، fallthrough رخ می‌دهد؛ default نیز حالت پیش‌فرض است.", "کاربرد عملی: می‌توانید منطق شرطی را با if یا switch پیاده کنید و همهٔ حالت‌ها از جمله ورودی نامعتبر را پوشش دهید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int day = 2;\n    switch (day) {\n        case 1: printf(\"Monday\\n\"); break;\n        case 2: printf(\"Tuesday\\n\"); break;\n        default: printf(\"other\\n\");\n    }\n    return 0;\n}",
        "Tuesday",
        "در switch همیشه به‌طور آگاهانه دربارهٔ fallthrough تصمیم بگیرید و در صورت نیاز آن را با کامنت مستند کنید.",
        "c");

    add(213,
        "case Labels",
        "در این درس «case Labels» را بررسی می‌کنیم؛ این درس دستورهای شرطی و انتخاب چندشاخه‌ای در C را توضیح می‌دهد.",
        ["case Labels: if و else برای تصمیم‌های بولی و switch برای انتخاب بر اساس مقدار صحیح یا شمارشی به کار می‌روند.", "case Labels: break از ادامهٔ شاخه‌ها جلوگیری می‌کند و در نبود آن، fallthrough رخ می‌دهد؛ default نیز حالت پیش‌فرض است.", "کاربرد عملی: می‌توانید منطق شرطی را با if یا switch پیاده کنید و همهٔ حالت‌ها از جمله ورودی نامعتبر را پوشش دهید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    char grade = 'B';\n    switch (grade) {\n        case 'A': printf(\"excellent\\n\"); break;\n        case 'B': printf(\"good\\n\"); break;\n        default: printf(\"unknown\\n\");\n    }\n    return 0;\n}",
        "good",
        "در switch همیشه به‌طور آگاهانه دربارهٔ fallthrough تصمیم بگیرید و در صورت نیاز آن را با کامنت مستند کنید.",
        "c");

    add(214,
        "default Label",
        "در این درس «default Label» را بررسی می‌کنیم؛ این درس دستورهای شرطی و انتخاب چندشاخه‌ای در C را توضیح می‌دهد.",
        ["default Label: if و else برای تصمیم‌های بولی و switch برای انتخاب بر اساس مقدار صحیح یا شمارشی به کار می‌روند.", "default Label: break از ادامهٔ شاخه‌ها جلوگیری می‌کند و در نبود آن، fallthrough رخ می‌دهد؛ default نیز حالت پیش‌فرض است.", "کاربرد عملی: می‌توانید منطق شرطی را با if یا switch پیاده کنید و همهٔ حالت‌ها از جمله ورودی نامعتبر را پوشش دهید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int code = 9;\n    switch (code) {\n        case 1: printf(\"one\\n\"); break;\n        default: printf(\"default branch\\n\");\n    }\n    return 0;\n}",
        "default branch",
        "در switch همیشه به‌طور آگاهانه دربارهٔ fallthrough تصمیم بگیرید و در صورت نیاز آن را با کامنت مستند کنید.",
        "c");

    add(215,
        "break in switch",
        "در این درس «break in switch» را بررسی می‌کنیم؛ این درس دستورهای شرطی و انتخاب چندشاخه‌ای در C را توضیح می‌دهد.",
        ["break in switch: if و else برای تصمیم‌های بولی و switch برای انتخاب بر اساس مقدار صحیح یا شمارشی به کار می‌روند.", "break in switch: break از ادامهٔ شاخه‌ها جلوگیری می‌کند و در نبود آن، fallthrough رخ می‌دهد؛ default نیز حالت پیش‌فرض است.", "کاربرد عملی: می‌توانید منطق شرطی را با if یا switch پیاده کنید و همهٔ حالت‌ها از جمله ورودی نامعتبر را پوشش دهید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int n = 1;\n    switch (n) {\n        case 1: printf(\"first\\n\"); break;\n        case 2: printf(\"second\\n\"); break;\n    }\n    return 0;\n}",
        "first",
        "در switch همیشه به‌طور آگاهانه دربارهٔ fallthrough تصمیم بگیرید و در صورت نیاز آن را با کامنت مستند کنید.",
        "c");

    add(216,
        "Fallthrough Behavior",
        "در این درس «Fallthrough Behavior» را بررسی می‌کنیم؛ این درس دستورهای شرطی و انتخاب چندشاخه‌ای در C را توضیح می‌دهد.",
        ["Fallthrough Behavior: if و else برای تصمیم‌های بولی و switch برای انتخاب بر اساس مقدار صحیح یا شمارشی به کار می‌روند.", "Fallthrough Behavior: break از ادامهٔ شاخه‌ها جلوگیری می‌کند و در نبود آن، fallthrough رخ می‌دهد؛ default نیز حالت پیش‌فرض است.", "کاربرد عملی: می‌توانید منطق شرطی را با if یا switch پیاده کنید و همهٔ حالت‌ها از جمله ورودی نامعتبر را پوشش دهید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int n = 1;\n    switch (n) {\n        case 1: printf(\"one \");\n        case 2: printf(\"two\\n\"); break;\n        default: break;\n    }\n    return 0;\n}",
        "one two",
        "در switch همیشه به‌طور آگاهانه دربارهٔ fallthrough تصمیم بگیرید و در صورت نیاز آن را با کامنت مستند کنید.",
        "c");

    add(217,
        "Nested switch Statements",
        "در این درس «Nested switch Statements» را بررسی می‌کنیم؛ این درس دستورهای شرطی و انتخاب چندشاخه‌ای در C را توضیح می‌دهد.",
        ["Nested switch Statements: if و else برای تصمیم‌های بولی و switch برای انتخاب بر اساس مقدار صحیح یا شمارشی به کار می‌روند.", "Nested switch Statements: break از ادامهٔ شاخه‌ها جلوگیری می‌کند و در نبود آن، fallthrough رخ می‌دهد؛ default نیز حالت پیش‌فرض است.", "کاربرد عملی: می‌توانید منطق شرطی را با if یا switch پیاده کنید و همهٔ حالت‌ها از جمله ورودی نامعتبر را پوشش دهید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int a = 1, b = 2;\n    switch (a) {\n        case 1:\n            switch (b) { case 2: printf(\"nested switch 1-2\\n\"); break; }\n            break;\n    }\n    return 0;\n}",
        "nested switch 1-2",
        "در switch همیشه به‌طور آگاهانه دربارهٔ fallthrough تصمیم بگیرید و در صورت نیاز آن را با کامنت مستند کنید.",
        "c");

    add(218,
        "Integer and Enumeration Switch Expressions",
        "در این درس «Integer and Enumeration Switch Expressions» را بررسی می‌کنیم؛ این درس دستورهای شرطی و انتخاب چندشاخه‌ای در C را توضیح می‌دهد.",
        ["Integer and Enumeration Switch Expressions: if و else برای تصمیم‌های بولی و switch برای انتخاب بر اساس مقدار صحیح یا شمارشی به کار می‌روند.", "Integer and Enumeration Switch Expressions: break از ادامهٔ شاخه‌ها جلوگیری می‌کند و در نبود آن، fallthrough رخ می‌دهد؛ default نیز حالت پیش‌فرض است.", "کاربرد عملی: می‌توانید منطق شرطی را با if یا switch پیاده کنید و همهٔ حالت‌ها از جمله ورودی نامعتبر را پوشش دهید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    enum Mode { OFF, ON };\n    enum Mode mode = ON;\n    switch (mode) { case OFF: printf(\"off\\n\"); break; case ON: printf(\"on\\n\"); break; }\n    return 0;\n}",
        "on",
        "در switch همیشه به‌طور آگاهانه دربارهٔ fallthrough تصمیم بگیرید و در صورت نیاز آن را با کامنت مستند کنید.",
        "c");

    add(219,
        "Conditional Operator",
        "در این درس «Conditional Operator» را بررسی می‌کنیم؛ این درس دستورهای شرطی و انتخاب چندشاخه‌ای در C را توضیح می‌دهد.",
        ["Conditional Operator: if و else برای تصمیم‌های بولی و switch برای انتخاب بر اساس مقدار صحیح یا شمارشی به کار می‌روند.", "Conditional Operator: break از ادامهٔ شاخه‌ها جلوگیری می‌کند و در نبود آن، fallthrough رخ می‌دهد؛ default نیز حالت پیش‌فرض است.", "کاربرد عملی: می‌توانید منطق شرطی را با if یا switch پیاده کنید و همهٔ حالت‌ها از جمله ورودی نامعتبر را پوشش دهید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int total = 0;\n    int bonus = total ? 10 : 0;\n    printf(\"conditional operator: %d\\n\", bonus);\n    return 0;\n}",
        "conditional operator: 0",
        "در switch همیشه به‌طور آگاهانه دربارهٔ fallthrough تصمیم بگیرید و در صورت نیاز آن را با کامنت مستند کنید.",
        "c");

    add(220,
        "Choosing Between if and switch",
        "در این درس «Choosing Between if and switch» را بررسی می‌کنیم؛ این درس دستورهای شرطی و انتخاب چندشاخه‌ای در C را توضیح می‌دهد.",
        ["Choosing Between if and switch: if و else برای تصمیم‌های بولی و switch برای انتخاب بر اساس مقدار صحیح یا شمارشی به کار می‌روند.", "Choosing Between if and switch: break از ادامهٔ شاخه‌ها جلوگیری می‌کند و در نبود آن، fallthrough رخ می‌دهد؛ default نیز حالت پیش‌فرض است.", "کاربرد عملی: می‌توانید منطق شرطی را با if یا switch پیاده کنید و همهٔ حالت‌ها از جمله ورودی نامعتبر را پوشش دهید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int option = 2;\n    if (option == 1) printf(\"one\\n\");\n    else if (option == 2) printf(\"two\\n\");\n    else printf(\"other\\n\");\n    return 0;\n}",
        "two",
        "در switch همیشه به‌طور آگاهانه دربارهٔ fallthrough تصمیم بگیرید و در صورت نیاز آن را با کامنت مستند کنید.",
        "c");

    add(221,
        "Exhaustive Branch Handling",
        "در این درس «Exhaustive Branch Handling» را بررسی می‌کنیم؛ این درس دستورهای شرطی و انتخاب چندشاخه‌ای در C را توضیح می‌دهد.",
        ["Exhaustive Branch Handling: if و else برای تصمیم‌های بولی و switch برای انتخاب بر اساس مقدار صحیح یا شمارشی به کار می‌روند.", "Exhaustive Branch Handling: break از ادامهٔ شاخه‌ها جلوگیری می‌کند و در نبود آن، fallthrough رخ می‌دهد؛ default نیز حالت پیش‌فرض است.", "کاربرد عملی: می‌توانید منطق شرطی را با if یا switch پیاده کنید و همهٔ حالت‌ها از جمله ورودی نامعتبر را پوشش دهید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    enum Color { RED, GREEN, BLUE };\n    enum Color color = GREEN;\n    switch (color) {\n        case RED: printf(\"warm\\n\"); break;\n        case GREEN: printf(\"fresh\\n\"); break;\n        case BLUE: printf(\"calm\\n\"); break;\n    }\n    return 0;\n}",
        "fresh",
        "در switch همیشه به‌طور آگاهانه دربارهٔ fallthrough تصمیم بگیرید و در صورت نیاز آن را با کامنت مستند کنید.",
        "c");

})();
