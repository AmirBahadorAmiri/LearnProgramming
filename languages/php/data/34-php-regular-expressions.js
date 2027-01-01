(function () {
    const add = phpGroup("34. PHP Regular Expressions");

    add(791,
        "Introduction to Regular Expressions",
        "این درس به موضوع «Introduction to Regular Expressions» در بخش عبارات باقاعده می‌پردازد. مبانی regex و PCRE، الگوها و delimiterها، کلاس‌ها و مجموعه‌ها و بازه‌ها، quantifierهای greedy و lazy، anchorها و مرز کلمه، گروه‌های capture و non-capture و named، lookahead و lookbehind، alternation، backreference و modifierها و توابع preg را یاد می‌گیرید.",
        ["Introduction to Regular Expressions: الگو را با delimiter و modifier مناسب بنویسید و ورودی را محدود کنید.", "Introduction to Regular Expressions: از الگوهای backtracking سنگین و داده‌های نامحدود پرهیز کنید و خروجی گروه‌ها را بررسی نمایید.", "تمرین کاربردی: یک ایمیل یا کد پستی را با preg_match اعتبارسنجی کنید و بخش‌های آن را با preg_replace بازآرایی نمایید."],
        "<?php\n// PHP lesson 791: Introduction to Regular Expressions\npreg_match('/PHP/', 'I love PHP', $m);\necho $m[0];",
        "خروجی نمونه:\nPHP\nنکته: نمونهٔ درس «Introduction to Regular Expressions» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای اعتبارسنجی‌های ساده تا حد امکان از filter_var و توابع رشته‌ای استفاده کنید و regex را ساده و مستند نگه دارید.",
        "php");

    add(792,
        "PCRE",
        "این درس به موضوع «PCRE» در بخش عبارات باقاعده می‌پردازد. مبانی regex و PCRE، الگوها و delimiterها، کلاس‌ها و مجموعه‌ها و بازه‌ها، quantifierهای greedy و lazy، anchorها و مرز کلمه، گروه‌های capture و non-capture و named، lookahead و lookbehind، alternation، backreference و modifierها و توابع preg را یاد می‌گیرید.",
        ["PCRE: الگو را با delimiter و modifier مناسب بنویسید و ورودی را محدود کنید.", "PCRE: از الگوهای backtracking سنگین و داده‌های نامحدود پرهیز کنید و خروجی گروه‌ها را بررسی نمایید.", "تمرین کاربردی: یک ایمیل یا کد پستی را با preg_match اعتبارسنجی کنید و بخش‌های آن را با preg_replace بازآرایی نمایید."],
        "<?php\n// PHP lesson 792: PCRE\n$matched = preg_match('/^PCRE/', 'PCRE regex');\necho $matched ? 'PCRE pattern matched' : 'no match';",
        "خروجی نمونه:\nPCRE pattern matched\nنکته: نمونهٔ درس «PCRE» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای اعتبارسنجی‌های ساده تا حد امکان از filter_var و توابع رشته‌ای استفاده کنید و regex را ساده و مستند نگه دارید.",
        "php");

    add(793,
        "Regex Patterns",
        "این درس به موضوع «Regex Patterns» در بخش عبارات باقاعده می‌پردازد. مبانی regex و PCRE، الگوها و delimiterها، کلاس‌ها و مجموعه‌ها و بازه‌ها، quantifierهای greedy و lazy، anchorها و مرز کلمه، گروه‌های capture و non-capture و named، lookahead و lookbehind، alternation، backreference و modifierها و توابع preg را یاد می‌گیرید.",
        ["Regex Patterns: الگو را با delimiter و modifier مناسب بنویسید و ورودی را محدود کنید.", "Regex Patterns: از الگوهای backtracking سنگین و داده‌های نامحدود پرهیز کنید و خروجی گروه‌ها را بررسی نمایید.", "تمرین کاربردی: یک ایمیل یا کد پستی را با preg_match اعتبارسنجی کنید و بخش‌های آن را با preg_replace بازآرایی نمایید."],
        "<?php\n// PHP lesson 793: Regex Patterns\necho preg_match('/^\\d{3}-\\d{4}$/', '123-4567') ? 'Valid pattern' : 'Invalid pattern';",
        "خروجی نمونه:\nValid pattern\nنکته: نمونهٔ درس «Regex Patterns» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای اعتبارسنجی‌های ساده تا حد امکان از filter_var و توابع رشته‌ای استفاده کنید و regex را ساده و مستند نگه دارید.",
        "php");

    add(794,
        "Regex Delimiters",
        "این درس به موضوع «Regex Delimiters» در بخش عبارات باقاعده می‌پردازد. مبانی regex و PCRE، الگوها و delimiterها، کلاس‌ها و مجموعه‌ها و بازه‌ها، quantifierهای greedy و lazy، anchorها و مرز کلمه، گروه‌های capture و non-capture و named، lookahead و lookbehind، alternation، backreference و modifierها و توابع preg را یاد می‌گیرید.",
        ["Regex Delimiters: الگو را با delimiter و modifier مناسب بنویسید و ورودی را محدود کنید.", "Regex Delimiters: از الگوهای backtracking سنگین و داده‌های نامحدود پرهیز کنید و خروجی گروه‌ها را بررسی نمایید.", "تمرین کاربردی: یک ایمیل یا کد پستی را با preg_match اعتبارسنجی کنید و بخش‌های آن را با preg_replace بازآرایی نمایید."],
        "<?php\n// PHP lesson 794: Regex Delimiters\necho preg_match('/php/', 'php') ? 'slash delimiter works' : 'failed';",
        "خروجی نمونه:\nslash delimiter works\nنکته: نمونهٔ درس «Regex Delimiters» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای اعتبارسنجی‌های ساده تا حد امکان از filter_var و توابع رشته‌ای استفاده کنید و regex را ساده و مستند نگه دارید.",
        "php");

    add(795,
        "Character Classes",
        "این درس به موضوع «Character Classes» در بخش عبارات باقاعده می‌پردازد. مبانی regex و PCRE، الگوها و delimiterها، کلاس‌ها و مجموعه‌ها و بازه‌ها، quantifierهای greedy و lazy، anchorها و مرز کلمه، گروه‌های capture و non-capture و named، lookahead و lookbehind، alternation، backreference و modifierها و توابع preg را یاد می‌گیرید.",
        ["Character Classes: الگو را با delimiter و modifier مناسب بنویسید و ورودی را محدود کنید.", "Character Classes: از الگوهای backtracking سنگین و داده‌های نامحدود پرهیز کنید و خروجی گروه‌ها را بررسی نمایید.", "تمرین کاربردی: یک ایمیل یا کد پستی را با preg_match اعتبارسنجی کنید و بخش‌های آن را با preg_replace بازآرایی نمایید."],
        "<?php\n// PHP lesson 795: Character Classes\necho preg_match('/^[a-z]+$/', 'php') ? 'lowercase letters only' : 'no match';",
        "خروجی نمونه:\nlowercase letters only\nنکته: نمونهٔ درس «Character Classes» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای اعتبارسنجی‌های ساده تا حد امکان از filter_var و توابع رشته‌ای استفاده کنید و regex را ساده و مستند نگه دارید.",
        "php");

    add(796,
        "Character Sets",
        "این درس به موضوع «Character Sets» در بخش عبارات باقاعده می‌پردازد. مبانی regex و PCRE، الگوها و delimiterها، کلاس‌ها و مجموعه‌ها و بازه‌ها، quantifierهای greedy و lazy، anchorها و مرز کلمه، گروه‌های capture و non-capture و named، lookahead و lookbehind، alternation، backreference و modifierها و توابع preg را یاد می‌گیرید.",
        ["Character Sets: الگو را با delimiter و modifier مناسب بنویسید و ورودی را محدود کنید.", "Character Sets: از الگوهای backtracking سنگین و داده‌های نامحدود پرهیز کنید و خروجی گروه‌ها را بررسی نمایید.", "تمرین کاربردی: یک ایمیل یا کد پستی را با preg_match اعتبارسنجی کنید و بخش‌های آن را با preg_replace بازآرایی نمایید."],
        "<?php\n// PHP lesson 796: Character Sets\necho preg_match('/^[aeiou]+$/', 'aeiou') ? 'vowels matched' : 'no match';",
        "خروجی نمونه:\nvowels matched\nنکته: نمونهٔ درس «Character Sets» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای اعتبارسنجی‌های ساده تا حد امکان از filter_var و توابع رشته‌ای استفاده کنید و regex را ساده و مستند نگه دارید.",
        "php");

    add(797,
        "Character Ranges",
        "این درس به موضوع «Character Ranges» در بخش عبارات باقاعده می‌پردازد. مبانی regex و PCRE، الگوها و delimiterها، کلاس‌ها و مجموعه‌ها و بازه‌ها، quantifierهای greedy و lazy، anchorها و مرز کلمه، گروه‌های capture و non-capture و named، lookahead و lookbehind، alternation، backreference و modifierها و توابع preg را یاد می‌گیرید.",
        ["Character Ranges: الگو را با delimiter و modifier مناسب بنویسید و ورودی را محدود کنید.", "Character Ranges: از الگوهای backtracking سنگین و داده‌های نامحدود پرهیز کنید و خروجی گروه‌ها را بررسی نمایید.", "تمرین کاربردی: یک ایمیل یا کد پستی را با preg_match اعتبارسنجی کنید و بخش‌های آن را با preg_replace بازآرایی نمایید."],
        "<?php\n// PHP lesson 797: Character Ranges\necho preg_match('/^[A-Z0-9]+$/', 'PHP8') ? 'range matched' : 'no match';",
        "خروجی نمونه:\nrange matched\nنکته: نمونهٔ درس «Character Ranges» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای اعتبارسنجی‌های ساده تا حد امکان از filter_var و توابع رشته‌ای استفاده کنید و regex را ساده و مستند نگه دارید.",
        "php");

    add(798,
        "Quantifiers",
        "این درس به موضوع «Quantifiers» در بخش عبارات باقاعده می‌پردازد. مبانی regex و PCRE، الگوها و delimiterها، کلاس‌ها و مجموعه‌ها و بازه‌ها، quantifierهای greedy و lazy، anchorها و مرز کلمه، گروه‌های capture و non-capture و named، lookahead و lookbehind، alternation، backreference و modifierها و توابع preg را یاد می‌گیرید.",
        ["Quantifiers: الگو را با delimiter و modifier مناسب بنویسید و ورودی را محدود کنید.", "Quantifiers: از الگوهای backtracking سنگین و داده‌های نامحدود پرهیز کنید و خروجی گروه‌ها را بررسی نمایید.", "تمرین کاربردی: یک ایمیل یا کد پستی را با preg_match اعتبارسنجی کنید و بخش‌های آن را با preg_replace بازآرایی نمایید."],
        "<?php\n// PHP lesson 798: Quantifiers\necho preg_match('/^a{2,4}$/', 'aaa') ? 'quantifier matched' : 'no match';",
        "خروجی نمونه:\nquantifier matched\nنکته: نمونهٔ درس «Quantifiers» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای اعتبارسنجی‌های ساده تا حد امکان از filter_var و توابع رشته‌ای استفاده کنید و regex را ساده و مستند نگه دارید.",
        "php");

    add(799,
        "Greedy Quantifiers",
        "این درس به موضوع «Greedy Quantifiers» در بخش عبارات باقاعده می‌پردازد. مبانی regex و PCRE، الگوها و delimiterها، کلاس‌ها و مجموعه‌ها و بازه‌ها، quantifierهای greedy و lazy، anchorها و مرز کلمه، گروه‌های capture و non-capture و named، lookahead و lookbehind، alternation، backreference و modifierها و توابع preg را یاد می‌گیرید.",
        ["Greedy Quantifiers: الگو را با delimiter و modifier مناسب بنویسید و ورودی را محدود کنید.", "Greedy Quantifiers: از الگوهای backtracking سنگین و داده‌های نامحدود پرهیز کنید و خروجی گروه‌ها را بررسی نمایید.", "تمرین کاربردی: یک ایمیل یا کد پستی را با preg_match اعتبارسنجی کنید و بخش‌های آن را با preg_replace بازآرایی نمایید."],
        "<?php\n// PHP lesson 799: Greedy Quantifiers\necho preg_match('/^a{2,4}$/', 'aaa') ? 'quantifier matched' : 'no match';",
        "خروجی نمونه:\nquantifier matched\nنکته: نمونهٔ درس «Greedy Quantifiers» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای اعتبارسنجی‌های ساده تا حد امکان از filter_var و توابع رشته‌ای استفاده کنید و regex را ساده و مستند نگه دارید.",
        "php");

    add(800,
        "Lazy Quantifiers",
        "این درس به موضوع «Lazy Quantifiers» در بخش عبارات باقاعده می‌پردازد. مبانی regex و PCRE، الگوها و delimiterها، کلاس‌ها و مجموعه‌ها و بازه‌ها، quantifierهای greedy و lazy، anchorها و مرز کلمه، گروه‌های capture و non-capture و named، lookahead و lookbehind، alternation، backreference و modifierها و توابع preg را یاد می‌گیرید.",
        ["Lazy Quantifiers: الگو را با delimiter و modifier مناسب بنویسید و ورودی را محدود کنید.", "Lazy Quantifiers: از الگوهای backtracking سنگین و داده‌های نامحدود پرهیز کنید و خروجی گروه‌ها را بررسی نمایید.", "تمرین کاربردی: یک ایمیل یا کد پستی را با preg_match اعتبارسنجی کنید و بخش‌های آن را با preg_replace بازآرایی نمایید."],
        "<?php\n// PHP lesson 800: Lazy Quantifiers\necho preg_match('/^a{2,4}$/', 'aaa') ? 'quantifier matched' : 'no match';",
        "خروجی نمونه:\nquantifier matched\nنکته: نمونهٔ درس «Lazy Quantifiers» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای اعتبارسنجی‌های ساده تا حد امکان از filter_var و توابع رشته‌ای استفاده کنید و regex را ساده و مستند نگه دارید.",
        "php");

    add(801,
        "Anchors",
        "این درس به موضوع «Anchors» در بخش عبارات باقاعده می‌پردازد. مبانی regex و PCRE، الگوها و delimiterها، کلاس‌ها و مجموعه‌ها و بازه‌ها، quantifierهای greedy و lazy، anchorها و مرز کلمه، گروه‌های capture و non-capture و named، lookahead و lookbehind، alternation، backreference و modifierها و توابع preg را یاد می‌گیرید.",
        ["Anchors: الگو را با delimiter و modifier مناسب بنویسید و ورودی را محدود کنید.", "Anchors: از الگوهای backtracking سنگین و داده‌های نامحدود پرهیز کنید و خروجی گروه‌ها را بررسی نمایید.", "تمرین کاربردی: یک ایمیل یا کد پستی را با preg_match اعتبارسنجی کنید و بخش‌های آن را با preg_replace بازآرایی نمایید."],
        "<?php\n// PHP lesson 801: Anchors\necho preg_match('/^start/', 'start here') && preg_match('/end$/', 'the end') ? 'anchors matched' : 'no match';",
        "خروجی نمونه:\nanchors matched\nنکته: نمونهٔ درس «Anchors» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای اعتبارسنجی‌های ساده تا حد امکان از filter_var و توابع رشته‌ای استفاده کنید و regex را ساده و مستند نگه دارید.",
        "php");

    add(802,
        "Word Boundaries",
        "این درس به موضوع «Word Boundaries» در بخش عبارات باقاعده می‌پردازد. مبانی regex و PCRE، الگوها و delimiterها، کلاس‌ها و مجموعه‌ها و بازه‌ها، quantifierهای greedy و lazy، anchorها و مرز کلمه، گروه‌های capture و non-capture و named، lookahead و lookbehind، alternation، backreference و modifierها و توابع preg را یاد می‌گیرید.",
        ["Word Boundaries: الگو را با delimiter و modifier مناسب بنویسید و ورودی را محدود کنید.", "Word Boundaries: از الگوهای backtracking سنگین و داده‌های نامحدود پرهیز کنید و خروجی گروه‌ها را بررسی نمایید.", "تمرین کاربردی: یک ایمیل یا کد پستی را با preg_match اعتبارسنجی کنید و بخش‌های آن را با preg_replace بازآرایی نمایید."],
        "<?php\n// PHP lesson 802: Word Boundaries\npreg_match('/\\bPHP\\b/', 'PHP is great', $m);\necho $m[0];",
        "خروجی نمونه:\nPHP\nنکته: نمونهٔ درس «Word Boundaries» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای اعتبارسنجی‌های ساده تا حد امکان از filter_var و توابع رشته‌ای استفاده کنید و regex را ساده و مستند نگه دارید.",
        "php");

    add(803,
        "Capturing Groups",
        "این درس به موضوع «Capturing Groups» در بخش عبارات باقاعده می‌پردازد. مبانی regex و PCRE، الگوها و delimiterها، کلاس‌ها و مجموعه‌ها و بازه‌ها، quantifierهای greedy و lazy، anchorها و مرز کلمه، گروه‌های capture و non-capture و named، lookahead و lookbehind، alternation، backreference و modifierها و توابع preg را یاد می‌گیرید.",
        ["Capturing Groups: الگو را با delimiter و modifier مناسب بنویسید و ورودی را محدود کنید.", "Capturing Groups: از الگوهای backtracking سنگین و داده‌های نامحدود پرهیز کنید و خروجی گروه‌ها را بررسی نمایید.", "تمرین کاربردی: یک ایمیل یا کد پستی را با preg_match اعتبارسنجی کنید و بخش‌های آن را با preg_replace بازآرایی نمایید."],
        "<?php\n// PHP lesson 803: Capturing Groups\npreg_match('/(\\d{4})-(\\d{2})/', '2025-01', $m);\necho $m[1] . ' / ' . $m[2];",
        "خروجی نمونه:\n2025 / 01\nنکته: نمونهٔ درس «Capturing Groups» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای اعتبارسنجی‌های ساده تا حد امکان از filter_var و توابع رشته‌ای استفاده کنید و regex را ساده و مستند نگه دارید.",
        "php");

    add(804,
        "Non-Capturing Groups",
        "این درس به موضوع «Non-Capturing Groups» در بخش عبارات باقاعده می‌پردازد. مبانی regex و PCRE، الگوها و delimiterها، کلاس‌ها و مجموعه‌ها و بازه‌ها، quantifierهای greedy و lazy، anchorها و مرز کلمه، گروه‌های capture و non-capture و named، lookahead و lookbehind، alternation، backreference و modifierها و توابع preg را یاد می‌گیرید.",
        ["Non-Capturing Groups: الگو را با delimiter و modifier مناسب بنویسید و ورودی را محدود کنید.", "Non-Capturing Groups: از الگوهای backtracking سنگین و داده‌های نامحدود پرهیز کنید و خروجی گروه‌ها را بررسی نمایید.", "تمرین کاربردی: یک ایمیل یا کد پستی را با preg_match اعتبارسنجی کنید و بخش‌های آن را با preg_replace بازآرایی نمایید."],
        "<?php\n// PHP lesson 804: Non-Capturing Groups\npreg_match('/(\\d{4})-(\\d{2})/', '2025-01', $m);\necho $m[1] . ' / ' . $m[2];",
        "خروجی نمونه:\n2025 / 01\nنکته: نمونهٔ درس «Non-Capturing Groups» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای اعتبارسنجی‌های ساده تا حد امکان از filter_var و توابع رشته‌ای استفاده کنید و regex را ساده و مستند نگه دارید.",
        "php");

    add(805,
        "Named Groups",
        "این درس به موضوع «Named Groups» در بخش عبارات باقاعده می‌پردازد. مبانی regex و PCRE، الگوها و delimiterها، کلاس‌ها و مجموعه‌ها و بازه‌ها، quantifierهای greedy و lazy، anchorها و مرز کلمه، گروه‌های capture و non-capture و named، lookahead و lookbehind، alternation، backreference و modifierها و توابع preg را یاد می‌گیرید.",
        ["Named Groups: الگو را با delimiter و modifier مناسب بنویسید و ورودی را محدود کنید.", "Named Groups: از الگوهای backtracking سنگین و داده‌های نامحدود پرهیز کنید و خروجی گروه‌ها را بررسی نمایید.", "تمرین کاربردی: یک ایمیل یا کد پستی را با preg_match اعتبارسنجی کنید و بخش‌های آن را با preg_replace بازآرایی نمایید."],
        "<?php\n// PHP lesson 805: Named Groups\npreg_match('/(?<year>\\d{4})-(?<month>\\d{2})/', '2025-01', $m);\necho $m['year'] . ' / ' . $m['month'];",
        "خروجی نمونه:\n2025 / 01\nنکته: نمونهٔ درس «Named Groups» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای اعتبارسنجی‌های ساده تا حد امکان از filter_var و توابع رشته‌ای استفاده کنید و regex را ساده و مستند نگه دارید.",
        "php");

    add(806,
        "Lookahead Assertions",
        "این درس به موضوع «Lookahead Assertions» در بخش عبارات باقاعده می‌پردازد. مبانی regex و PCRE، الگوها و delimiterها، کلاس‌ها و مجموعه‌ها و بازه‌ها، quantifierهای greedy و lazy، anchorها و مرز کلمه، گروه‌های capture و non-capture و named، lookahead و lookbehind، alternation، backreference و modifierها و توابع preg را یاد می‌گیرید.",
        ["Lookahead Assertions: الگو را با delimiter و modifier مناسب بنویسید و ورودی را محدود کنید.", "Lookahead Assertions: از الگوهای backtracking سنگین و داده‌های نامحدود پرهیز کنید و خروجی گروه‌ها را بررسی نمایید.", "تمرین کاربردی: یک ایمیل یا کد پستی را با preg_match اعتبارسنجی کنید و بخش‌های آن را با preg_replace بازآرایی نمایید."],
        "<?php\n// PHP lesson 806: Lookahead Assertions\npreg_match('/\\d+(?= px)/', '10 px', $m);\necho $m[0];",
        "خروجی نمونه:\n10\nنکته: نمونهٔ درس «Lookahead Assertions» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای اعتبارسنجی‌های ساده تا حد امکان از filter_var و توابع رشته‌ای استفاده کنید و regex را ساده و مستند نگه دارید.",
        "php");

    add(807,
        "Lookbehind Assertions",
        "این درس به موضوع «Lookbehind Assertions» در بخش عبارات باقاعده می‌پردازد. مبانی regex و PCRE، الگوها و delimiterها، کلاس‌ها و مجموعه‌ها و بازه‌ها، quantifierهای greedy و lazy، anchorها و مرز کلمه، گروه‌های capture و non-capture و named، lookahead و lookbehind، alternation، backreference و modifierها و توابع preg را یاد می‌گیرید.",
        ["Lookbehind Assertions: الگو را با delimiter و modifier مناسب بنویسید و ورودی را محدود کنید.", "Lookbehind Assertions: از الگوهای backtracking سنگین و داده‌های نامحدود پرهیز کنید و خروجی گروه‌ها را بررسی نمایید.", "تمرین کاربردی: یک ایمیل یا کد پستی را با preg_match اعتبارسنجی کنید و بخش‌های آن را با preg_replace بازآرایی نمایید."],
        "<?php\n// PHP lesson 807: Lookbehind Assertions\npreg_match('/(?<=\\$)\\d+/', '$25', $m);\necho $m[0];",
        "خروجی نمونه:\n25\nنکته: نمونهٔ درس «Lookbehind Assertions» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای اعتبارسنجی‌های ساده تا حد امکان از filter_var و توابع رشته‌ای استفاده کنید و regex را ساده و مستند نگه دارید.",
        "php");

    add(808,
        "Alternation",
        "این درس به موضوع «Alternation» در بخش عبارات باقاعده می‌پردازد. مبانی regex و PCRE، الگوها و delimiterها، کلاس‌ها و مجموعه‌ها و بازه‌ها، quantifierهای greedy و lazy، anchorها و مرز کلمه، گروه‌های capture و non-capture و named، lookahead و lookbehind، alternation، backreference و modifierها و توابع preg را یاد می‌گیرید.",
        ["Alternation: الگو را با delimiter و modifier مناسب بنویسید و ورودی را محدود کنید.", "Alternation: از الگوهای backtracking سنگین و داده‌های نامحدود پرهیز کنید و خروجی گروه‌ها را بررسی نمایید.", "تمرین کاربردی: یک ایمیل یا کد پستی را با preg_match اعتبارسنجی کنید و بخش‌های آن را با preg_replace بازآرایی نمایید."],
        "<?php\n// PHP lesson 808: Alternation\npreg_match('/cat|dog/', 'I have a dog', $m);\necho $m[0];",
        "خروجی نمونه:\ndog\nنکته: نمونهٔ درس «Alternation» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای اعتبارسنجی‌های ساده تا حد امکان از filter_var و توابع رشته‌ای استفاده کنید و regex را ساده و مستند نگه دارید.",
        "php");

    add(809,
        "Backreferences",
        "این درس به موضوع «Backreferences» در بخش عبارات باقاعده می‌پردازد. مبانی regex و PCRE، الگوها و delimiterها، کلاس‌ها و مجموعه‌ها و بازه‌ها، quantifierهای greedy و lazy، anchorها و مرز کلمه، گروه‌های capture و non-capture و named، lookahead و lookbehind، alternation، backreference و modifierها و توابع preg را یاد می‌گیرید.",
        ["Backreferences: الگو را با delimiter و modifier مناسب بنویسید و ورودی را محدود کنید.", "Backreferences: از الگوهای backtracking سنگین و داده‌های نامحدود پرهیز کنید و خروجی گروه‌ها را بررسی نمایید.", "تمرین کاربردی: یک ایمیل یا کد پستی را با preg_match اعتبارسنجی کنید و بخش‌های آن را با preg_replace بازآرایی نمایید."],
        "<?php\n// PHP lesson 809: Backreferences\npreg_match('/(\\w)\\1/', 'book', $m);\necho $m[0];",
        "خروجی نمونه:\noo\nنکته: نمونهٔ درس «Backreferences» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای اعتبارسنجی‌های ساده تا حد امکان از filter_var و توابع رشته‌ای استفاده کنید و regex را ساده و مستند نگه دارید.",
        "php");

    add(810,
        "Regex Modifiers",
        "این درس به موضوع «Regex Modifiers» در بخش عبارات باقاعده می‌پردازد. مبانی regex و PCRE، الگوها و delimiterها، کلاس‌ها و مجموعه‌ها و بازه‌ها، quantifierهای greedy و lazy، anchorها و مرز کلمه، گروه‌های capture و non-capture و named، lookahead و lookbehind، alternation، backreference و modifierها و توابع preg را یاد می‌گیرید.",
        ["Regex Modifiers: الگو را با delimiter و modifier مناسب بنویسید و ورودی را محدود کنید.", "Regex Modifiers: از الگوهای backtracking سنگین و داده‌های نامحدود پرهیز کنید و خروجی گروه‌ها را بررسی نمایید.", "تمرین کاربردی: یک ایمیل یا کد پستی را با preg_match اعتبارسنجی کنید و بخش‌های آن را با preg_replace بازآرایی نمایید."],
        "<?php\n// PHP lesson 810: Regex Modifiers\necho preg_match('/php/i', 'PHP') ? 'case-insensitive match' : 'no match';\necho PHP_EOL;\n$lines = preg_match_all('/^line/m', \"line1\\nline2\", $m);\necho 'multiline matches: ' . $lines;",
        "خروجی نمونه:\ncase-insensitive match\nmultiline matches: 2\nنکته: نمونهٔ درس «Regex Modifiers» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای اعتبارسنجی‌های ساده تا حد امکان از filter_var و توابع رشته‌ای استفاده کنید و regex را ساده و مستند نگه دارید.",
        "php");

    add(811,
        "preg_match()",
        "این درس به موضوع «preg_match()» در بخش عبارات باقاعده می‌پردازد. مبانی regex و PCRE، الگوها و delimiterها، کلاس‌ها و مجموعه‌ها و بازه‌ها، quantifierهای greedy و lazy، anchorها و مرز کلمه، گروه‌های capture و non-capture و named، lookahead و lookbehind، alternation، backreference و modifierها و توابع preg را یاد می‌گیرید.",
        ["preg_match(): الگو را با delimiter و modifier مناسب بنویسید و ورودی را محدود کنید.", "preg_match(): از الگوهای backtracking سنگین و داده‌های نامحدود پرهیز کنید و خروجی گروه‌ها را بررسی نمایید.", "تمرین کاربردی: یک ایمیل یا کد پستی را با preg_match اعتبارسنجی کنید و بخش‌های آن را با preg_replace بازآرایی نمایید."],
        "<?php\n// PHP lesson 811: preg_match()\npreg_match('/\\d+/', 'Lesson 42', $matches);\necho $matches[0];",
        "خروجی نمونه:\n42\nنکته: نمونهٔ درس «preg_match()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای اعتبارسنجی‌های ساده تا حد امکان از filter_var و توابع رشته‌ای استفاده کنید و regex را ساده و مستند نگه دارید.",
        "php");

    add(812,
        "preg_match_all()",
        "این درس به موضوع «preg_match_all()» در بخش عبارات باقاعده می‌پردازد. مبانی regex و PCRE، الگوها و delimiterها، کلاس‌ها و مجموعه‌ها و بازه‌ها، quantifierهای greedy و lazy، anchorها و مرز کلمه، گروه‌های capture و non-capture و named، lookahead و lookbehind، alternation، backreference و modifierها و توابع preg را یاد می‌گیرید.",
        ["preg_match_all(): الگو را با delimiter و modifier مناسب بنویسید و ورودی را محدود کنید.", "preg_match_all(): از الگوهای backtracking سنگین و داده‌های نامحدود پرهیز کنید و خروجی گروه‌ها را بررسی نمایید.", "تمرین کاربردی: یک ایمیل یا کد پستی را با preg_match اعتبارسنجی کنید و بخش‌های آن را با preg_replace بازآرایی نمایید."],
        "<?php\n// PHP lesson 812: preg_match_all()\n$count = preg_match_all('/\\d+/', '1 and 22 and 333', $matches);\necho $count . ': ' . implode(', ', $matches[0]);",
        "خروجی نمونه:\n3: 1, 22, 333\nنکته: نمونهٔ درس «preg_match_all()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای اعتبارسنجی‌های ساده تا حد امکان از filter_var و توابع رشته‌ای استفاده کنید و regex را ساده و مستند نگه دارید.",
        "php");

    add(813,
        "preg_replace()",
        "این درس به موضوع «preg_replace()» در بخش عبارات باقاعده می‌پردازد. مبانی regex و PCRE، الگوها و delimiterها، کلاس‌ها و مجموعه‌ها و بازه‌ها، quantifierهای greedy و lazy، anchorها و مرز کلمه، گروه‌های capture و non-capture و named، lookahead و lookbehind، alternation، backreference و modifierها و توابع preg را یاد می‌گیرید.",
        ["preg_replace(): الگو را با delimiter و modifier مناسب بنویسید و ورودی را محدود کنید.", "preg_replace(): از الگوهای backtracking سنگین و داده‌های نامحدود پرهیز کنید و خروجی گروه‌ها را بررسی نمایید.", "تمرین کاربردی: یک ایمیل یا کد پستی را با preg_match اعتبارسنجی کنید و بخش‌های آن را با preg_replace بازآرایی نمایید."],
        "<?php\n// PHP lesson 813: preg_replace()\necho preg_replace('/\\s+/', '-', 'PHP is fun');",
        "خروجی نمونه:\nPHP-is-fun\nنکته: نمونهٔ درس «preg_replace()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای اعتبارسنجی‌های ساده تا حد امکان از filter_var و توابع رشته‌ای استفاده کنید و regex را ساده و مستند نگه دارید.",
        "php");

    add(814,
        "preg_replace_callback()",
        "این درس به موضوع «preg_replace_callback()» در بخش عبارات باقاعده می‌پردازد. مبانی regex و PCRE، الگوها و delimiterها، کلاس‌ها و مجموعه‌ها و بازه‌ها، quantifierهای greedy و lazy، anchorها و مرز کلمه، گروه‌های capture و non-capture و named، lookahead و lookbehind، alternation، backreference و modifierها و توابع preg را یاد می‌گیرید.",
        ["preg_replace_callback(): الگو را با delimiter و modifier مناسب بنویسید و ورودی را محدود کنید.", "preg_replace_callback(): از الگوهای backtracking سنگین و داده‌های نامحدود پرهیز کنید و خروجی گروه‌ها را بررسی نمایید.", "تمرین کاربردی: یک ایمیل یا کد پستی را با preg_match اعتبارسنجی کنید و بخش‌های آن را با preg_replace بازآرایی نمایید."],
        "<?php\n// PHP lesson 814: preg_replace_callback()\necho preg_replace_callback('/\\b\\w+\\b/', fn($m) => strtoupper($m[0]), 'php is fun');",
        "خروجی نمونه:\nPHP IS FUN\nنکته: نمونهٔ درس «preg_replace_callback()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای اعتبارسنجی‌های ساده تا حد امکان از filter_var و توابع رشته‌ای استفاده کنید و regex را ساده و مستند نگه دارید.",
        "php");

    add(815,
        "preg_split()",
        "این درس به موضوع «preg_split()» در بخش عبارات باقاعده می‌پردازد. مبانی regex و PCRE، الگوها و delimiterها، کلاس‌ها و مجموعه‌ها و بازه‌ها، quantifierهای greedy و lazy، anchorها و مرز کلمه، گروه‌های capture و non-capture و named، lookahead و lookbehind، alternation، backreference و modifierها و توابع preg را یاد می‌گیرید.",
        ["preg_split(): الگو را با delimiter و modifier مناسب بنویسید و ورودی را محدود کنید.", "preg_split(): از الگوهای backtracking سنگین و داده‌های نامحدود پرهیز کنید و خروجی گروه‌ها را بررسی نمایید.", "تمرین کاربردی: یک ایمیل یا کد پستی را با preg_match اعتبارسنجی کنید و بخش‌های آن را با preg_replace بازآرایی نمایید."],
        "<?php\n// PHP lesson 815: preg_split()\n$parts = preg_split('/[,\\s]+/', 'PHP, SQL  JSON');\necho implode(' | ', $parts);",
        "خروجی نمونه:\nPHP | SQL | JSON\nنکته: نمونهٔ درس «preg_split()» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای اعتبارسنجی‌های ساده تا حد امکان از filter_var و توابع رشته‌ای استفاده کنید و regex را ساده و مستند نگه دارید.",
        "php");

})();
