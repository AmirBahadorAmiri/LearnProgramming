(function () {
    const add = bashGroup("20. Loops and Iteration");

    add(346,
        "for Loop",
        "در این درس «for Loop» را بررسی می‌کنیم؛ حلقه‌های for، while، until و select و کنترل حلقه با break و continue را بررسی می‌کند.",
        ["for Loop: `for` روی کلمات، آرایه‌ها و خروجی فرمان‌ها پیمایش می‌کند و `while` تا وقتی شرط موفق است ادامه می‌دهد؛ `until` برعکس آن است.", "for Loop: `select` منوی تعاملی می‌سازد؛ `break` و `continue` جریان را کنترل می‌کنند و redirection روی حلقه اعمال می‌شود.", "کاربرد عملی: فایل‌ها را با `for f in *.txt` پیمایش کنید، خط‌ها را با `while IFS= read -r` بخوانید و برای جلوگیری از حلقه بی‌پایان شرط خروج را بررسی کنید."],
        "for x in a b c; do echo \"$x\"; done",
        "a\nb\nc",
        "خروجی `find` یا آرگومان‌های دارای فاصله را با حلقه ساده `for` پردازش نکنید؛ از `while read` یا `find -print0` استفاده کنید.",
        "bash");

    add(347,
        "C-Style for Loop",
        "در این درس «C-Style for Loop» را بررسی می‌کنیم؛ حلقه‌های for، while، until و select و کنترل حلقه با break و continue را بررسی می‌کند.",
        ["C-Style for Loop: `for` روی کلمات، آرایه‌ها و خروجی فرمان‌ها پیمایش می‌کند و `while` تا وقتی شرط موفق است ادامه می‌دهد؛ `until` برعکس آن است.", "C-Style for Loop: `select` منوی تعاملی می‌سازد؛ `break` و `continue` جریان را کنترل می‌کنند و redirection روی حلقه اعمال می‌شود.", "کاربرد عملی: فایل‌ها را با `for f in *.txt` پیمایش کنید، خط‌ها را با `while IFS= read -r` بخوانید و برای جلوگیری از حلقه بی‌پایان شرط خروج را بررسی کنید."],
        "for ((i=1; i<=3; i++)); do echo \"$i\"; done",
        "1\n2\n3",
        "خروجی `find` یا آرگومان‌های دارای فاصله را با حلقه ساده `for` پردازش نکنید؛ از `while read` یا `find -print0` استفاده کنید.",
        "bash");

    add(348,
        "while Loop",
        "در این درس «while Loop» را بررسی می‌کنیم؛ حلقه‌های for، while، until و select و کنترل حلقه با break و continue را بررسی می‌کند.",
        ["while Loop: `for` روی کلمات، آرایه‌ها و خروجی فرمان‌ها پیمایش می‌کند و `while` تا وقتی شرط موفق است ادامه می‌دهد؛ `until` برعکس آن است.", "while Loop: `select` منوی تعاملی می‌سازد؛ `break` و `continue` جریان را کنترل می‌کنند و redirection روی حلقه اعمال می‌شود.", "کاربرد عملی: فایل‌ها را با `for f in *.txt` پیمایش کنید، خط‌ها را با `while IFS= read -r` بخوانید و برای جلوگیری از حلقه بی‌پایان شرط خروج را بررسی کنید."],
        "n=3; while ((n>0)); do echo \"$n\"; ((n--)); done",
        "3\n2\n1",
        "خروجی `find` یا آرگومان‌های دارای فاصله را با حلقه ساده `for` پردازش نکنید؛ از `while read` یا `find -print0` استفاده کنید.",
        "bash");

    add(349,
        "until Loop",
        "در این درس «until Loop» را بررسی می‌کنیم؛ حلقه‌های for، while، until و select و کنترل حلقه با break و continue را بررسی می‌کند.",
        ["until Loop: `for` روی کلمات، آرایه‌ها و خروجی فرمان‌ها پیمایش می‌کند و `while` تا وقتی شرط موفق است ادامه می‌دهد؛ `until` برعکس آن است.", "until Loop: `select` منوی تعاملی می‌سازد؛ `break` و `continue` جریان را کنترل می‌کنند و redirection روی حلقه اعمال می‌شود.", "کاربرد عملی: فایل‌ها را با `for f in *.txt` پیمایش کنید، خط‌ها را با `while IFS= read -r` بخوانید و برای جلوگیری از حلقه بی‌پایان شرط خروج را بررسی کنید."],
        "n=1; until ((n>3)); do echo \"$n\"; ((n++)); done",
        "1\n2\n3",
        "خروجی `find` یا آرگومان‌های دارای فاصله را با حلقه ساده `for` پردازش نکنید؛ از `while read` یا `find -print0` استفاده کنید.",
        "bash");

    add(350,
        "select Loop",
        "در این درس «select Loop» را بررسی می‌کنیم؛ حلقه‌های for، while، until و select و کنترل حلقه با break و continue را بررسی می‌کند.",
        ["select Loop: `for` روی کلمات، آرایه‌ها و خروجی فرمان‌ها پیمایش می‌کند و `while` تا وقتی شرط موفق است ادامه می‌دهد؛ `until` برعکس آن است.", "select Loop: `select` منوی تعاملی می‌سازد؛ `break` و `continue` جریان را کنترل می‌کنند و redirection روی حلقه اعمال می‌شود.", "کاربرد عملی: فایل‌ها را با `for f in *.txt` پیمایش کنید، خط‌ها را با `while IFS= read -r` بخوانید و برای جلوگیری از حلقه بی‌پایان شرط خروج را بررسی کنید."],
        "select item in bash zsh fish; do echo \"$item\"; break; done <<< 1",
        "1) bash\n2) zsh\n3) fish\n#? bash",
        "خروجی `find` یا آرگومان‌های دارای فاصله را با حلقه ساده `for` پردازش نکنید؛ از `while read` یا `find -print0` استفاده کنید.",
        "bash");

    add(351,
        "Looping over Positional Parameters",
        "در این درس «Looping over Positional Parameters» را بررسی می‌کنیم؛ حلقه‌های for، while، until و select و کنترل حلقه با break و continue را بررسی می‌کند.",
        ["Looping over Positional Parameters: `for` روی کلمات، آرایه‌ها و خروجی فرمان‌ها پیمایش می‌کند و `while` تا وقتی شرط موفق است ادامه می‌دهد؛ `until` برعکس آن است.", "Looping over Positional Parameters: `select` منوی تعاملی می‌سازد؛ `break` و `continue` جریان را کنترل می‌کنند و redirection روی حلقه اعمال می‌شود.", "کاربرد عملی: فایل‌ها را با `for f in *.txt` پیمایش کنید، خط‌ها را با `while IFS= read -r` بخوانید و برای جلوگیری از حلقه بی‌پایان شرط خروج را بررسی کنید."],
        "set -- one two; for arg; do echo \"$arg\"; done",
        "one\ntwo",
        "خروجی `find` یا آرگومان‌های دارای فاصله را با حلقه ساده `for` پردازش نکنید؛ از `while read` یا `find -print0` استفاده کنید.",
        "bash");

    add(352,
        "Looping over Arrays",
        "در این درس «Looping over Arrays» را بررسی می‌کنیم؛ حلقه‌های for، while، until و select و کنترل حلقه با break و continue را بررسی می‌کند.",
        ["Looping over Arrays: `for` روی کلمات، آرایه‌ها و خروجی فرمان‌ها پیمایش می‌کند و `while` تا وقتی شرط موفق است ادامه می‌دهد؛ `until` برعکس آن است.", "Looping over Arrays: `select` منوی تعاملی می‌سازد؛ `break` و `continue` جریان را کنترل می‌کنند و redirection روی حلقه اعمال می‌شود.", "کاربرد عملی: فایل‌ها را با `for f in *.txt` پیمایش کنید، خط‌ها را با `while IFS= read -r` بخوانید و برای جلوگیری از حلقه بی‌پایان شرط خروج را بررسی کنید."],
        "arr=(a b); for x in \"${arr[@]}\"; do echo \"$x\"; done",
        "a\nb",
        "خروجی `find` یا آرگومان‌های دارای فاصله را با حلقه ساده `for` پردازش نکنید؛ از `while read` یا `find -print0` استفاده کنید.",
        "bash");

    add(353,
        "Looping over Files",
        "در این درس «Looping over Files» را بررسی می‌کنیم؛ حلقه‌های for، while، until و select و کنترل حلقه با break و continue را بررسی می‌کند.",
        ["Looping over Files: `for` روی کلمات، آرایه‌ها و خروجی فرمان‌ها پیمایش می‌کند و `while` تا وقتی شرط موفق است ادامه می‌دهد؛ `until` برعکس آن است.", "Looping over Files: `select` منوی تعاملی می‌سازد؛ `break` و `continue` جریان را کنترل می‌کنند و redirection روی حلقه اعمال می‌شود.", "کاربرد عملی: فایل‌ها را با `for f in *.txt` پیمایش کنید، خط‌ها را با `while IFS= read -r` بخوانید و برای جلوگیری از حلقه بی‌پایان شرط خروج را بررسی کنید."],
        "mkdir -p g; touch g/a.txt g/b.txt; for f in g/*.txt; do echo \"$f\"; done; rm -r g",
        "g/a.txt\ng/b.txt",
        "خروجی `find` یا آرگومان‌های دارای فاصله را با حلقه ساده `for` پردازش نکنید؛ از `while read` یا `find -print0` استفاده کنید.",
        "bash");

    add(354,
        "Looping over Command Output",
        "در این درس «Looping over Command Output» را بررسی می‌کنیم؛ حلقه‌های for، while، until و select و کنترل حلقه با break و continue را بررسی می‌کند.",
        ["Looping over Command Output: `for` روی کلمات، آرایه‌ها و خروجی فرمان‌ها پیمایش می‌کند و `while` تا وقتی شرط موفق است ادامه می‌دهد؛ `until` برعکس آن است.", "Looping over Command Output: `select` منوی تعاملی می‌سازد؛ `break` و `continue` جریان را کنترل می‌کنند و redirection روی حلقه اعمال می‌شود.", "کاربرد عملی: فایل‌ها را با `for f in *.txt` پیمایش کنید، خط‌ها را با `while IFS= read -r` بخوانید و برای جلوگیری از حلقه بی‌پایان شرط خروج را بررسی کنید."],
        "while IFS= read -r line; do echo \"$line\"; done < <(printf 'a\\nb\\n')",
        "a\nb",
        "خروجی `find` یا آرگومان‌های دارای فاصله را با حلقه ساده `for` پردازش نکنید؛ از `while read` یا `find -print0` استفاده کنید.",
        "bash");

    add(355,
        "Reading Files Line by Line",
        "در این درس «Reading Files Line by Line» را بررسی می‌کنیم؛ حلقه‌های for، while، until و select و کنترل حلقه با break و continue را بررسی می‌کند.",
        ["Reading Files Line by Line: `for` روی کلمات، آرایه‌ها و خروجی فرمان‌ها پیمایش می‌کند و `while` تا وقتی شرط موفق است ادامه می‌دهد؛ `until` برعکس آن است.", "Reading Files Line by Line: `select` منوی تعاملی می‌سازد؛ `break` و `continue` جریان را کنترل می‌کنند و redirection روی حلقه اعمال می‌شود.", "کاربرد عملی: فایل‌ها را با `for f in *.txt` پیمایش کنید، خط‌ها را با `while IFS= read -r` بخوانید و برای جلوگیری از حلقه بی‌پایان شرط خروج را بررسی کنید."],
        "while IFS= read -r line; do printf '<%s>\\n' \"$line\"; done <<< $'file line'",
        "<file line>",
        "خروجی `find` یا آرگومان‌های دارای فاصله را با حلقه ساده `for` پردازش نکنید؛ از `while read` یا `find -print0` استفاده کنید.",
        "bash");

    add(356,
        "break",
        "در این درس «break» را بررسی می‌کنیم؛ حلقه‌های for، while، until و select و کنترل حلقه با break و continue را بررسی می‌کند.",
        ["break: `for` روی کلمات، آرایه‌ها و خروجی فرمان‌ها پیمایش می‌کند و `while` تا وقتی شرط موفق است ادامه می‌دهد؛ `until` برعکس آن است.", "break: `select` منوی تعاملی می‌سازد؛ `break` و `continue` جریان را کنترل می‌کنند و redirection روی حلقه اعمال می‌شود.", "کاربرد عملی: فایل‌ها را با `for f in *.txt` پیمایش کنید، خط‌ها را با `while IFS= read -r` بخوانید و برای جلوگیری از حلقه بی‌پایان شرط خروج را بررسی کنید."],
        "for n in 1 2 3; do ((n==2)) && break; echo \"$n\"; done",
        "1",
        "خروجی `find` یا آرگومان‌های دارای فاصله را با حلقه ساده `for` پردازش نکنید؛ از `while read` یا `find -print0` استفاده کنید.",
        "bash");

    add(357,
        "continue",
        "در این درس «continue» را بررسی می‌کنیم؛ حلقه‌های for، while، until و select و کنترل حلقه با break و continue را بررسی می‌کند.",
        ["continue: `for` روی کلمات، آرایه‌ها و خروجی فرمان‌ها پیمایش می‌کند و `while` تا وقتی شرط موفق است ادامه می‌دهد؛ `until` برعکس آن است.", "continue: `select` منوی تعاملی می‌سازد؛ `break` و `continue` جریان را کنترل می‌کنند و redirection روی حلقه اعمال می‌شود.", "کاربرد عملی: فایل‌ها را با `for f in *.txt` پیمایش کنید، خط‌ها را با `while IFS= read -r` بخوانید و برای جلوگیری از حلقه بی‌پایان شرط خروج را بررسی کنید."],
        "for n in 1 2 3; do ((n==2)) && continue; echo \"$n\"; done",
        "1\n3",
        "خروجی `find` یا آرگومان‌های دارای فاصله را با حلقه ساده `for` پردازش نکنید؛ از `while read` یا `find -print0` استفاده کنید.",
        "bash");

    add(358,
        "Nested Loops",
        "در این درس «Nested Loops» را بررسی می‌کنیم؛ حلقه‌های for، while، until و select و کنترل حلقه با break و continue را بررسی می‌کند.",
        ["Nested Loops: `for` روی کلمات، آرایه‌ها و خروجی فرمان‌ها پیمایش می‌کند و `while` تا وقتی شرط موفق است ادامه می‌دهد؛ `until` برعکس آن است.", "Nested Loops: `select` منوی تعاملی می‌سازد؛ `break` و `continue` جریان را کنترل می‌کنند و redirection روی حلقه اعمال می‌شود.", "کاربرد عملی: فایل‌ها را با `for f in *.txt` پیمایش کنید، خط‌ها را با `while IFS= read -r` بخوانید و برای جلوگیری از حلقه بی‌پایان شرط خروج را بررسی کنید."],
        "for i in 1 2; do for j in a b; do echo \"$i$j\"; done; done",
        "1a\n1b\n2a\n2b",
        "خروجی `find` یا آرگومان‌های دارای فاصله را با حلقه ساده `for` پردازش نکنید؛ از `while read` یا `find -print0` استفاده کنید.",
        "bash");

    add(359,
        "Loop Redirection",
        "در این درس «Loop Redirection» را بررسی می‌کنیم؛ حلقه‌های for، while، until و select و کنترل حلقه با break و continue را بررسی می‌کند.",
        ["Loop Redirection: `for` روی کلمات، آرایه‌ها و خروجی فرمان‌ها پیمایش می‌کند و `while` تا وقتی شرط موفق است ادامه می‌دهد؛ `until` برعکس آن است.", "Loop Redirection: `select` منوی تعاملی می‌سازد؛ `break` و `continue` جریان را کنترل می‌کنند و redirection روی حلقه اعمال می‌شود.", "کاربرد عملی: فایل‌ها را با `for f in *.txt` پیمایش کنید، خط‌ها را با `while IFS= read -r` بخوانید و برای جلوگیری از حلقه بی‌پایان شرط خروج را بررسی کنید."],
        "while IFS= read -r l; do echo \"$l\"; done < <(printf 'a\\nb\\n') > out; cat out; rm out",
        "a\nb",
        "خروجی `find` یا آرگومان‌های دارای فاصله را با حلقه ساده `for` پردازش نکنید؛ از `while read` یا `find -print0` استفاده کنید.",
        "bash");

    add(360,
        "Loop Control and Exit Conditions",
        "در این درس «Loop Control and Exit Conditions» را بررسی می‌کنیم؛ حلقه‌های for، while، until و select و کنترل حلقه با break و continue را بررسی می‌کند.",
        ["Loop Control and Exit Conditions: `for` روی کلمات، آرایه‌ها و خروجی فرمان‌ها پیمایش می‌کند و `while` تا وقتی شرط موفق است ادامه می‌دهد؛ `until` برعکس آن است.", "Loop Control and Exit Conditions: `select` منوی تعاملی می‌سازد؛ `break` و `continue` جریان را کنترل می‌کنند و redirection روی حلقه اعمال می‌شود.", "کاربرد عملی: فایل‌ها را با `for f in *.txt` پیمایش کنید، خط‌ها را با `while IFS= read -r` بخوانید و برای جلوگیری از حلقه بی‌پایان شرط خروج را بررسی کنید."],
        "n=0; while ((n<3)); do ((n++)); echo \"$n\"; done",
        "1\n2\n3",
        "خروجی `find` یا آرگومان‌های دارای فاصله را با حلقه ساده `for` پردازش نکنید؛ از `while read` یا `find -print0` استفاده کنید.",
        "bash");

    add(361,
        "Infinite Loops",
        "در این درس «Infinite Loops» را بررسی می‌کنیم؛ حلقه‌های for، while، until و select و کنترل حلقه با break و continue را بررسی می‌کند.",
        ["Infinite Loops: `for` روی کلمات، آرایه‌ها و خروجی فرمان‌ها پیمایش می‌کند و `while` تا وقتی شرط موفق است ادامه می‌دهد؛ `until` برعکس آن است.", "Infinite Loops: `select` منوی تعاملی می‌سازد؛ `break` و `continue` جریان را کنترل می‌کنند و redirection روی حلقه اعمال می‌شود.", "کاربرد عملی: فایل‌ها را با `for f in *.txt` پیمایش کنید، خط‌ها را با `while IFS= read -r` بخوانید و برای جلوگیری از حلقه بی‌پایان شرط خروج را بررسی کنید."],
        "while true; do echo once; break; done",
        "once",
        "خروجی `find` یا آرگومان‌های دارای فاصله را با حلقه ساده `for` پردازش نکنید؛ از `while read` یا `find -print0` استفاده کنید.",
        "bash");

    add(362,
        "Loop Best Practices",
        "در این درس «Loop Best Practices» را بررسی می‌کنیم؛ حلقه‌های for، while، until و select و کنترل حلقه با break و continue را بررسی می‌کند.",
        ["Loop Best Practices: `for` روی کلمات، آرایه‌ها و خروجی فرمان‌ها پیمایش می‌کند و `while` تا وقتی شرط موفق است ادامه می‌دهد؛ `until` برعکس آن است.", "Loop Best Practices: `select` منوی تعاملی می‌سازد؛ `break` و `continue` جریان را کنترل می‌کنند و redirection روی حلقه اعمال می‌شود.", "کاربرد عملی: فایل‌ها را با `for f in *.txt` پیمایش کنید، خط‌ها را با `while IFS= read -r` بخوانید و برای جلوگیری از حلقه بی‌پایان شرط خروج را بررسی کنید."],
        "while IFS= read -r line; do printf '%s\\n' \"$line\"; done < /etc/hostname",
        "linux-box",
        "خروجی `find` یا آرگومان‌های دارای فاصله را با حلقه ساده `for` پردازش نکنید؛ از `while read` یا `find -print0` استفاده کنید.",
        "bash");

})();
