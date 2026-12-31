(function () {
    const add = cGroup("39. Algorithm Analysis and Complexity");

    add(793,
        "Introduction to Complexity Analysis",
        "در این درس «Introduction to Complexity Analysis» را بررسی می‌کنیم؛ این درس تحلیل پیچیدگی زمانی و مکانی الگوریتم‌ها و نشانه‌گذاری مجانبی را معرفی می‌کند.",
        ["Introduction to Complexity Analysis: پیچیدگی رشد منابع را بر حسب اندازهٔ ورودی توصیف می‌کند و Big O کران بالا، Omega کران پایین و Theta کران دقیق را نشان می‌دهند.", "Introduction to Complexity Analysis: بهترین، میانگین و بدترین حالت می‌توانند متفاوت باشند و روابط بازگشتی پیچیدگی الگوریتم‌های بازگشتی را بیان می‌کنند.", "کاربرد عملی: می‌توانید پیچیدگی الگوریتم‌های جست‌وجو، مرتب‌سازی و ساختارهای داده را مقایسه و مصالحه‌ها را ارزیابی کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"Complexity analysis predicts how cost grows with input size\\n\");\n    return 0;\n}",
        "Complexity analysis predicts how cost grows with input size",
        "ثابت‌های پنهان و اندازهٔ واقعی داده را فراموش نکنید؛ مرتب‌سازی درجی برای آرایه‌های کوچک می‌تواند سریع‌تر از merge sort باشد.",
        "c");

    add(794,
        "Time Complexity",
        "در این درس «Time Complexity» را بررسی می‌کنیم؛ این درس تحلیل پیچیدگی زمانی و مکانی الگوریتم‌ها و نشانه‌گذاری مجانبی را معرفی می‌کند.",
        ["Time Complexity: پیچیدگی رشد منابع را بر حسب اندازهٔ ورودی توصیف می‌کند و Big O کران بالا، Omega کران پایین و Theta کران دقیق را نشان می‌دهند.", "Time Complexity: بهترین، میانگین و بدترین حالت می‌توانند متفاوت باشند و روابط بازگشتی پیچیدگی الگوریتم‌های بازگشتی را بیان می‌کنند.", "کاربرد عملی: می‌توانید پیچیدگی الگوریتم‌های جست‌وجو، مرتب‌سازی و ساختارهای داده را مقایسه و مصالحه‌ها را ارزیابی کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int steps = 0;\n    for (int i = 0; i < 8; i++) steps++;\n    printf(\"time complexity example steps=%d\\n\", steps);\n    return 0;\n}",
        "time complexity example steps=8",
        "ثابت‌های پنهان و اندازهٔ واقعی داده را فراموش نکنید؛ مرتب‌سازی درجی برای آرایه‌های کوچک می‌تواند سریع‌تر از merge sort باشد.",
        "c");

    add(795,
        "Space Complexity",
        "در این درس «Space Complexity» را بررسی می‌کنیم؛ این درس تحلیل پیچیدگی زمانی و مکانی الگوریتم‌ها و نشانه‌گذاری مجانبی را معرفی می‌کند.",
        ["Space Complexity: پیچیدگی رشد منابع را بر حسب اندازهٔ ورودی توصیف می‌کند و Big O کران بالا، Omega کران پایین و Theta کران دقیق را نشان می‌دهند.", "Space Complexity: بهترین، میانگین و بدترین حالت می‌توانند متفاوت باشند و روابط بازگشتی پیچیدگی الگوریتم‌های بازگشتی را بیان می‌کنند.", "کاربرد عملی: می‌توانید پیچیدگی الگوریتم‌های جست‌وجو، مرتب‌سازی و ساختارهای داده را مقایسه و مصالحه‌ها را ارزیابی کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int n = 5;\n    int memory_units = n;\n    printf(\"space complexity units=%d\\n\", memory_units);\n    return 0;\n}",
        "space complexity units=5",
        "ثابت‌های پنهان و اندازهٔ واقعی داده را فراموش نکنید؛ مرتب‌سازی درجی برای آرایه‌های کوچک می‌تواند سریع‌تر از merge sort باشد.",
        "c");

    add(796,
        "Big O Notation",
        "در این درس «Big O Notation» را بررسی می‌کنیم؛ این درس تحلیل پیچیدگی زمانی و مکانی الگوریتم‌ها و نشانه‌گذاری مجانبی را معرفی می‌کند.",
        ["Big O Notation: پیچیدگی رشد منابع را بر حسب اندازهٔ ورودی توصیف می‌کند و Big O کران بالا، Omega کران پایین و Theta کران دقیق را نشان می‌دهند.", "Big O Notation: بهترین، میانگین و بدترین حالت می‌توانند متفاوت باشند و روابط بازگشتی پیچیدگی الگوریتم‌های بازگشتی را بیان می‌کنند.", "کاربرد عملی: می‌توانید پیچیدگی الگوریتم‌های جست‌وجو، مرتب‌سازی و ساختارهای داده را مقایسه و مصالحه‌ها را ارزیابی کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int n = 4;\n    printf(\"O(n) example at n=%d\\n\", n);\n    return 0;\n}",
        "O(n) example at n=4",
        "ثابت‌های پنهان و اندازهٔ واقعی داده را فراموش نکنید؛ مرتب‌سازی درجی برای آرایه‌های کوچک می‌تواند سریع‌تر از merge sort باشد.",
        "c");

    add(797,
        "Big Omega Notation",
        "در این درس «Big Omega Notation» را بررسی می‌کنیم؛ این درس تحلیل پیچیدگی زمانی و مکانی الگوریتم‌ها و نشانه‌گذاری مجانبی را معرفی می‌کند.",
        ["Big Omega Notation: پیچیدگی رشد منابع را بر حسب اندازهٔ ورودی توصیف می‌کند و Big O کران بالا، Omega کران پایین و Theta کران دقیق را نشان می‌دهند.", "Big Omega Notation: بهترین، میانگین و بدترین حالت می‌توانند متفاوت باشند و روابط بازگشتی پیچیدگی الگوریتم‌های بازگشتی را بیان می‌کنند.", "کاربرد عملی: می‌توانید پیچیدگی الگوریتم‌های جست‌وجو، مرتب‌سازی و ساختارهای داده را مقایسه و مصالحه‌ها را ارزیابی کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"Big Omega describes a lower bound on growth\\n\");\n    return 0;\n}",
        "Big Omega describes a lower bound on growth",
        "ثابت‌های پنهان و اندازهٔ واقعی داده را فراموش نکنید؛ مرتب‌سازی درجی برای آرایه‌های کوچک می‌تواند سریع‌تر از merge sort باشد.",
        "c");

    add(798,
        "Big Theta Notation",
        "در این درس «Big Theta Notation» را بررسی می‌کنیم؛ این درس تحلیل پیچیدگی زمانی و مکانی الگوریتم‌ها و نشانه‌گذاری مجانبی را معرفی می‌کند.",
        ["Big Theta Notation: پیچیدگی رشد منابع را بر حسب اندازهٔ ورودی توصیف می‌کند و Big O کران بالا، Omega کران پایین و Theta کران دقیق را نشان می‌دهند.", "Big Theta Notation: بهترین، میانگین و بدترین حالت می‌توانند متفاوت باشند و روابط بازگشتی پیچیدگی الگوریتم‌های بازگشتی را بیان می‌کنند.", "کاربرد عملی: می‌توانید پیچیدگی الگوریتم‌های جست‌وجو، مرتب‌سازی و ساختارهای داده را مقایسه و مصالحه‌ها را ارزیابی کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"Big Theta describes a tight bound on growth\\n\");\n    return 0;\n}",
        "Big Theta describes a tight bound on growth",
        "ثابت‌های پنهان و اندازهٔ واقعی داده را فراموش نکنید؛ مرتب‌سازی درجی برای آرایه‌های کوچک می‌تواند سریع‌تر از merge sort باشد.",
        "c");

    add(799,
        "Best, Average and Worst Cases",
        "در این درس «Best, Average and Worst Cases» را بررسی می‌کنیم؛ این درس تحلیل پیچیدگی زمانی و مکانی الگوریتم‌ها و نشانه‌گذاری مجانبی را معرفی می‌کند.",
        ["Best, Average and Worst Cases: پیچیدگی رشد منابع را بر حسب اندازهٔ ورودی توصیف می‌کند و Big O کران بالا، Omega کران پایین و Theta کران دقیق را نشان می‌دهند.", "Best, Average and Worst Cases: بهترین، میانگین و بدترین حالت می‌توانند متفاوت باشند و روابط بازگشتی پیچیدگی الگوریتم‌های بازگشتی را بیان می‌کنند.", "کاربرد عملی: می‌توانید پیچیدگی الگوریتم‌های جست‌وجو، مرتب‌سازی و ساختارهای داده را مقایسه و مصالحه‌ها را ارزیابی کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int best = 1, average = 4, worst = 8;\n    printf(\"cases: best=%d average=%d worst=%d\\n\", best, average, worst);\n    return 0;\n}",
        "cases: best=1 average=4 worst=8",
        "ثابت‌های پنهان و اندازهٔ واقعی داده را فراموش نکنید؛ مرتب‌سازی درجی برای آرایه‌های کوچک می‌تواند سریع‌تر از merge sort باشد.",
        "c");

    add(800,
        "Constant and Logarithmic Complexity",
        "در این درس «Constant and Logarithmic Complexity» را بررسی می‌کنیم؛ این درس تحلیل پیچیدگی زمانی و مکانی الگوریتم‌ها و نشانه‌گذاری مجانبی را معرفی می‌کند.",
        ["Constant and Logarithmic Complexity: پیچیدگی رشد منابع را بر حسب اندازهٔ ورودی توصیف می‌کند و Big O کران بالا، Omega کران پایین و Theta کران دقیق را نشان می‌دهند.", "Constant and Logarithmic Complexity: بهترین، میانگین و بدترین حالت می‌توانند متفاوت باشند و روابط بازگشتی پیچیدگی الگوریتم‌های بازگشتی را بیان می‌کنند.", "کاربرد عملی: می‌توانید پیچیدگی الگوریتم‌های جست‌وجو، مرتب‌سازی و ساختارهای داده را مقایسه و مصالحه‌ها را ارزیابی کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int direct = 1;\n    int binary_steps = 0;\n    for (int n = 8; n > 1; n /= 2) binary_steps++;\n    printf(\"constant=%d logarithmic=%d\\n\", direct, binary_steps);\n    return 0;\n}",
        "constant=1 logarithmic=3",
        "ثابت‌های پنهان و اندازهٔ واقعی داده را فراموش نکنید؛ مرتب‌سازی درجی برای آرایه‌های کوچک می‌تواند سریع‌تر از merge sort باشد.",
        "c");

    add(801,
        "Linear and Quadratic Complexity",
        "در این درس «Linear and Quadratic Complexity» را بررسی می‌کنیم؛ این درس تحلیل پیچیدگی زمانی و مکانی الگوریتم‌ها و نشانه‌گذاری مجانبی را معرفی می‌کند.",
        ["Linear and Quadratic Complexity: پیچیدگی رشد منابع را بر حسب اندازهٔ ورودی توصیف می‌کند و Big O کران بالا، Omega کران پایین و Theta کران دقیق را نشان می‌دهند.", "Linear and Quadratic Complexity: بهترین، میانگین و بدترین حالت می‌توانند متفاوت باشند و روابط بازگشتی پیچیدگی الگوریتم‌های بازگشتی را بیان می‌کنند.", "کاربرد عملی: می‌توانید پیچیدگی الگوریتم‌های جست‌وجو، مرتب‌سازی و ساختارهای داده را مقایسه و مصالحه‌ها را ارزیابی کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int linear = 0, quadratic = 0;\n    for (int i = 0; i < 4; i++) linear++;\n    for (int i = 0; i < 4; i++) for (int j = 0; j < 4; j++) quadratic++;\n    printf(\"linear=%d quadratic=%d\\n\", linear, quadratic);\n    return 0;\n}",
        "linear=4 quadratic=16",
        "ثابت‌های پنهان و اندازهٔ واقعی داده را فراموش نکنید؛ مرتب‌سازی درجی برای آرایه‌های کوچک می‌تواند سریع‌تر از merge sort باشد.",
        "c");

    add(802,
        "Linearithmic and Exponential Complexity",
        "در این درس «Linearithmic and Exponential Complexity» را بررسی می‌کنیم؛ این درس تحلیل پیچیدگی زمانی و مکانی الگوریتم‌ها و نشانه‌گذاری مجانبی را معرفی می‌کند.",
        ["Linearithmic and Exponential Complexity: پیچیدگی رشد منابع را بر حسب اندازهٔ ورودی توصیف می‌کند و Big O کران بالا، Omega کران پایین و Theta کران دقیق را نشان می‌دهند.", "Linearithmic and Exponential Complexity: بهترین، میانگین و بدترین حالت می‌توانند متفاوت باشند و روابط بازگشتی پیچیدگی الگوریتم‌های بازگشتی را بیان می‌کنند.", "کاربرد عملی: می‌توانید پیچیدگی الگوریتم‌های جست‌وجو، مرتب‌سازی و ساختارهای داده را مقایسه و مصالحه‌ها را ارزیابی کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int n = 4, linearithmic = 0;\n    for (int i = 0; i < n; i++) for (int j = 1; j < n; j *= 2) linearithmic++;\n    printf(\"linearithmic=%d\\n\", linearithmic);\n    return 0;\n}",
        "linearithmic=8",
        "ثابت‌های پنهان و اندازهٔ واقعی داده را فراموش نکنید؛ مرتب‌سازی درجی برای آرایه‌های کوچک می‌تواند سریع‌تر از merge sort باشد.",
        "c");

    add(803,
        "Recurrence Relations",
        "در این درس «Recurrence Relations» را بررسی می‌کنیم؛ این درس تحلیل پیچیدگی زمانی و مکانی الگوریتم‌ها و نشانه‌گذاری مجانبی را معرفی می‌کند.",
        ["Recurrence Relations: پیچیدگی رشد منابع را بر حسب اندازهٔ ورودی توصیف می‌کند و Big O کران بالا، Omega کران پایین و Theta کران دقیق را نشان می‌دهند.", "Recurrence Relations: بهترین، میانگین و بدترین حالت می‌توانند متفاوت باشند و روابط بازگشتی پیچیدگی الگوریتم‌های بازگشتی را بیان می‌کنند.", "کاربرد عملی: می‌توانید پیچیدگی الگوریتم‌های جست‌وجو، مرتب‌سازی و ساختارهای داده را مقایسه و مصالحه‌ها را ارزیابی کنید."],
        "#include <stdio.h>\n\nint recurrence(int n) { return n <= 1 ? 1 : recurrence(n / 2) + 1; }\n\nint main(void)\n{\n    printf(\"recurrence depth: %d\\n\", recurrence(8));\n    return 0;\n}",
        "recurrence depth: 4",
        "ثابت‌های پنهان و اندازهٔ واقعی داده را فراموش نکنید؛ مرتب‌سازی درجی برای آرایه‌های کوچک می‌تواند سریع‌تر از merge sort باشد.",
        "c");

    add(804,
        "Complexity of Common Data Structures",
        "در این درس «Complexity of Common Data Structures» را بررسی می‌کنیم؛ این درس تحلیل پیچیدگی زمانی و مکانی الگوریتم‌ها و نشانه‌گذاری مجانبی را معرفی می‌کند.",
        ["Complexity of Common Data Structures: پیچیدگی رشد منابع را بر حسب اندازهٔ ورودی توصیف می‌کند و Big O کران بالا، Omega کران پایین و Theta کران دقیق را نشان می‌دهند.", "Complexity of Common Data Structures: بهترین، میانگین و بدترین حالت می‌توانند متفاوت باشند و روابط بازگشتی پیچیدگی الگوریتم‌های بازگشتی را بیان می‌کنند.", "کاربرد عملی: می‌توانید پیچیدگی الگوریتم‌های جست‌وجو، مرتب‌سازی و ساختارهای داده را مقایسه و مصالحه‌ها را ارزیابی کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int array_access = 1, list_search = 4;\n    printf(\"array O(1)=%d list O(n)=%d\\n\", array_access, list_search);\n    return 0;\n}",
        "array O(1)=1 list O(n)=4",
        "ثابت‌های پنهان و اندازهٔ واقعی داده را فراموش نکنید؛ مرتب‌سازی درجی برای آرایه‌های کوچک می‌تواند سریع‌تر از merge sort باشد.",
        "c");

    add(805,
        "Complexity of Searching and Sorting",
        "در این درس «Complexity of Searching and Sorting» را بررسی می‌کنیم؛ این درس تحلیل پیچیدگی زمانی و مکانی الگوریتم‌ها و نشانه‌گذاری مجانبی را معرفی می‌کند.",
        ["Complexity of Searching and Sorting: پیچیدگی رشد منابع را بر حسب اندازهٔ ورودی توصیف می‌کند و Big O کران بالا، Omega کران پایین و Theta کران دقیق را نشان می‌دهند.", "Complexity of Searching and Sorting: بهترین، میانگین و بدترین حالت می‌توانند متفاوت باشند و روابط بازگشتی پیچیدگی الگوریتم‌های بازگشتی را بیان می‌کنند.", "کاربرد عملی: می‌توانید پیچیدگی الگوریتم‌های جست‌وجو، مرتب‌سازی و ساختارهای داده را مقایسه و مصالحه‌ها را ارزیابی کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int linear_search_steps = 5, binary_search_steps = 3, bubble_sort_steps = 10;\n    printf(\"search/sort: %d %d %d\\n\", linear_search_steps, binary_search_steps, bubble_sort_steps);\n    return 0;\n}",
        "search/sort: 5 3 10",
        "ثابت‌های پنهان و اندازهٔ واقعی داده را فراموش نکنید؛ مرتب‌سازی درجی برای آرایه‌های کوچک می‌تواند سریع‌تر از merge sort باشد.",
        "c");

    add(806,
        "Performance Trade-Offs",
        "در این درس «Performance Trade-Offs» را بررسی می‌کنیم؛ این درس تحلیل پیچیدگی زمانی و مکانی الگوریتم‌ها و نشانه‌گذاری مجانبی را معرفی می‌کند.",
        ["Performance Trade-Offs: پیچیدگی رشد منابع را بر حسب اندازهٔ ورودی توصیف می‌کند و Big O کران بالا، Omega کران پایین و Theta کران دقیق را نشان می‌دهند.", "Performance Trade-Offs: بهترین، میانگین و بدترین حالت می‌توانند متفاوت باشند و روابط بازگشتی پیچیدگی الگوریتم‌های بازگشتی را بیان می‌کنند.", "کاربرد عملی: می‌توانید پیچیدگی الگوریتم‌های جست‌وجو، مرتب‌سازی و ساختارهای داده را مقایسه و مصالحه‌ها را ارزیابی کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int memory_saved = 40, timer_saved = 15;\n    printf(\"trade-offs: memory=%d time=%d\\n\", memory_saved, timer_saved);\n    return 0;\n}",
        "trade-offs: memory=40 time=15",
        "ثابت‌های پنهان و اندازهٔ واقعی داده را فراموش نکنید؛ مرتب‌سازی درجی برای آرایه‌های کوچک می‌تواند سریع‌تر از merge sort باشد.",
        "c");

})();
