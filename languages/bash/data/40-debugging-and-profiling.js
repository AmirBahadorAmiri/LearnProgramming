(function () {
    const add = bashGroup("40. Debugging and Profiling");

    add(695,
        "Bash Syntax Checking with bash -n",
        "در این درس «Bash Syntax Checking with bash -n» را بررسی می‌کنیم؛ ابزارهای اشکال‌زدایی، ردیابی اجرا، بررسی نحو، ShellCheck و پروفایل‌کردن اسکریپت‌ها را معرفی می‌کند.",
        ["Bash Syntax Checking with bash -n: `bash -n` نحو را بدون اجرا بررسی می‌کند و `bash -x` یا `set -x` دستورها را همراه با expansionها نشان می‌دهد؛ PS4 و BASH_XTRACEFD ردیابی را تنظیم می‌کنند.", "Bash Syntax Checking with bash -n: trap DEBUG نقاط اجرا را ردیابی می‌کند؛ `set -v` ورودی خام را چاپ می‌کند؛ ShellCheck خطاهای رایج و خطرهای quoting را پیش از اجرا پیدا می‌کند.", "کاربرد عملی: پیش از اجرا `bash -n` و `shellcheck` را اجرا کنید، برای ردیابی موقت `set -x` را در محدوده کوچک فعال کنید و برای سنجش زمان از `time` و `date +%s%N` کمک بگیرید."],
        "printf 'echo ok\\n' > script.sh; bash -n script.sh && echo syntax-ok; rm script.sh",
        "syntax-ok",
        "خروجی `set -x` ممکن است داده حساس مانند توکن را افشا کند؛ در لاگ‌های عملیاتی ردیابی را خاموش یا پاک‌سازی کنید.",
        "bash");

    add(696,
        "Execution Tracing with bash -x",
        "در این درس «Execution Tracing with bash -x» را بررسی می‌کنیم؛ ابزارهای اشکال‌زدایی، ردیابی اجرا، بررسی نحو، ShellCheck و پروفایل‌کردن اسکریپت‌ها را معرفی می‌کند.",
        ["Execution Tracing with bash -x: `bash -n` نحو را بدون اجرا بررسی می‌کند و `bash -x` یا `set -x` دستورها را همراه با expansionها نشان می‌دهد؛ PS4 و BASH_XTRACEFD ردیابی را تنظیم می‌کنند.", "Execution Tracing with bash -x: trap DEBUG نقاط اجرا را ردیابی می‌کند؛ `set -v` ورودی خام را چاپ می‌کند؛ ShellCheck خطاهای رایج و خطرهای quoting را پیش از اجرا پیدا می‌کند.", "کاربرد عملی: پیش از اجرا `bash -n` و `shellcheck` را اجرا کنید، برای ردیابی موقت `set -x` را در محدوده کوچک فعال کنید و برای سنجش زمان از `time` و `date +%s%N` کمک بگیرید."],
        "bash -x -c 'x=1; echo \"$x\"'",
        "+ x=1\n+ echo 1\n1",
        "خروجی `set -x` ممکن است داده حساس مانند توکن را افشا کند؛ در لاگ‌های عملیاتی ردیابی را خاموش یا پاک‌سازی کنید.",
        "bash");

    add(697,
        "set -x and set +x",
        "در این درس «set -x and set +x» را بررسی می‌کنیم؛ ابزارهای اشکال‌زدایی، ردیابی اجرا، بررسی نحو، ShellCheck و پروفایل‌کردن اسکریپت‌ها را معرفی می‌کند.",
        ["set -x and set +x: `bash -n` نحو را بدون اجرا بررسی می‌کند و `bash -x` یا `set -x` دستورها را همراه با expansionها نشان می‌دهد؛ PS4 و BASH_XTRACEFD ردیابی را تنظیم می‌کنند.", "set -x and set +x: trap DEBUG نقاط اجرا را ردیابی می‌کند؛ `set -v` ورودی خام را چاپ می‌کند؛ ShellCheck خطاهای رایج و خطرهای quoting را پیش از اجرا پیدا می‌کند.", "کاربرد عملی: پیش از اجرا `bash -n` و `shellcheck` را اجرا کنید، برای ردیابی موقت `set -x` را در محدوده کوچک فعال کنید و برای سنجش زمان از `time` و `date +%s%N` کمک بگیرید."],
        "set -x; n=2; echo \"$((n+1))\"; set +x",
        "+ n=2\n+ echo 3\n3\n+ set +x",
        "خروجی `set -x` ممکن است داده حساس مانند توکن را افشا کند؛ در لاگ‌های عملیاتی ردیابی را خاموش یا پاک‌سازی کنید.",
        "bash");

    add(698,
        "PS4 Debug Prefix",
        "در این درس «PS4 Debug Prefix» را بررسی می‌کنیم؛ ابزارهای اشکال‌زدایی، ردیابی اجرا، بررسی نحو، ShellCheck و پروفایل‌کردن اسکریپت‌ها را معرفی می‌کند.",
        ["PS4 Debug Prefix: `bash -n` نحو را بدون اجرا بررسی می‌کند و `bash -x` یا `set -x` دستورها را همراه با expansionها نشان می‌دهد؛ PS4 و BASH_XTRACEFD ردیابی را تنظیم می‌کنند.", "PS4 Debug Prefix: trap DEBUG نقاط اجرا را ردیابی می‌کند؛ `set -v` ورودی خام را چاپ می‌کند؛ ShellCheck خطاهای رایج و خطرهای quoting را پیش از اجرا پیدا می‌کند.", "کاربرد عملی: پیش از اجرا `bash -n` و `shellcheck` را اجرا کنید، برای ردیابی موقت `set -x` را در محدوده کوچک فعال کنید و برای سنجش زمان از `time` و `date +%s%N` کمک بگیرید."],
        "PS4='+ ${BASH_SOURCE}:${LINENO}: '; set -x; echo hi; set +x",
        "+ :1: echo hi\nhi\n+ :1: set +x",
        "خروجی `set -x` ممکن است داده حساس مانند توکن را افشا کند؛ در لاگ‌های عملیاتی ردیابی را خاموش یا پاک‌سازی کنید.",
        "bash");

    add(699,
        "BASH_XTRACEFD",
        "در این درس «BASH_XTRACEFD» را بررسی می‌کنیم؛ ابزارهای اشکال‌زدایی، ردیابی اجرا، بررسی نحو، ShellCheck و پروفایل‌کردن اسکریپت‌ها را معرفی می‌کند.",
        ["BASH_XTRACEFD: `bash -n` نحو را بدون اجرا بررسی می‌کند و `bash -x` یا `set -x` دستورها را همراه با expansionها نشان می‌دهد؛ PS4 و BASH_XTRACEFD ردیابی را تنظیم می‌کنند.", "BASH_XTRACEFD: trap DEBUG نقاط اجرا را ردیابی می‌کند؛ `set -v` ورودی خام را چاپ می‌کند؛ ShellCheck خطاهای رایج و خطرهای quoting را پیش از اجرا پیدا می‌کند.", "کاربرد عملی: پیش از اجرا `bash -n` و `shellcheck` را اجرا کنید، برای ردیابی موقت `set -x` را در محدوده کوچک فعال کنید و برای سنجش زمان از `time` و `date +%s%N` کمک بگیرید."],
        "exec 9>trace.log; BASH_XTRACEFD=9; set -x; echo hi; set +x; exec 9>&-; cat trace.log; rm trace.log",
        "+ echo hi\nhi",
        "خروجی `set -x` ممکن است داده حساس مانند توکن را افشا کند؛ در لاگ‌های عملیاتی ردیابی را خاموش یا پاک‌سازی کنید.",
        "bash");

    add(700,
        "Debugging with set -v",
        "در این درس «Debugging with set -v» را بررسی می‌کنیم؛ ابزارهای اشکال‌زدایی، ردیابی اجرا، بررسی نحو، ShellCheck و پروفایل‌کردن اسکریپت‌ها را معرفی می‌کند.",
        ["Debugging with set -v: `bash -n` نحو را بدون اجرا بررسی می‌کند و `bash -x` یا `set -x` دستورها را همراه با expansionها نشان می‌دهد؛ PS4 و BASH_XTRACEFD ردیابی را تنظیم می‌کنند.", "Debugging with set -v: trap DEBUG نقاط اجرا را ردیابی می‌کند؛ `set -v` ورودی خام را چاپ می‌کند؛ ShellCheck خطاهای رایج و خطرهای quoting را پیش از اجرا پیدا می‌کند.", "کاربرد عملی: پیش از اجرا `bash -n` و `shellcheck` را اجرا کنید، برای ردیابی موقت `set -x` را در محدوده کوچک فعال کنید و برای سنجش زمان از `time` و `date +%s%N` کمک بگیرید."],
        "bash -v -c 'echo visible'",
        "echo visible\nvisible",
        "خروجی `set -x` ممکن است داده حساس مانند توکن را افشا کند؛ در لاگ‌های عملیاتی ردیابی را خاموش یا پاک‌سازی کنید.",
        "bash");

    add(701,
        "DEBUG Trap",
        "در این درس «DEBUG Trap» را بررسی می‌کنیم؛ ابزارهای اشکال‌زدایی، ردیابی اجرا، بررسی نحو، ShellCheck و پروفایل‌کردن اسکریپت‌ها را معرفی می‌کند.",
        ["DEBUG Trap: `bash -n` نحو را بدون اجرا بررسی می‌کند و `bash -x` یا `set -x` دستورها را همراه با expansionها نشان می‌دهد؛ PS4 و BASH_XTRACEFD ردیابی را تنظیم می‌کنند.", "DEBUG Trap: trap DEBUG نقاط اجرا را ردیابی می‌کند؛ `set -v` ورودی خام را چاپ می‌کند؛ ShellCheck خطاهای رایج و خطرهای quoting را پیش از اجرا پیدا می‌کند.", "کاربرد عملی: پیش از اجرا `bash -n` و `shellcheck` را اجرا کنید، برای ردیابی موقت `set -x` را در محدوده کوچک فعال کنید و برای سنجش زمان از `time` و `date +%s%N` کمک بگیرید."],
        "trap 'echo debug line $LINENO' DEBUG; x=1; trap - DEBUG; echo done",
        "debug line 1\ndebug line 2\ndone",
        "خروجی `set -x` ممکن است داده حساس مانند توکن را افشا کند؛ در لاگ‌های عملیاتی ردیابی را خاموش یا پاک‌سازی کنید.",
        "bash");

    add(702,
        "Tracing Function Calls",
        "در این درس «Tracing Function Calls» را بررسی می‌کنیم؛ ابزارهای اشکال‌زدایی، ردیابی اجرا، بررسی نحو، ShellCheck و پروفایل‌کردن اسکریپت‌ها را معرفی می‌کند.",
        ["Tracing Function Calls: `bash -n` نحو را بدون اجرا بررسی می‌کند و `bash -x` یا `set -x` دستورها را همراه با expansionها نشان می‌دهد؛ PS4 و BASH_XTRACEFD ردیابی را تنظیم می‌کنند.", "Tracing Function Calls: trap DEBUG نقاط اجرا را ردیابی می‌کند؛ `set -v` ورودی خام را چاپ می‌کند؛ ShellCheck خطاهای رایج و خطرهای quoting را پیش از اجرا پیدا می‌کند.", "کاربرد عملی: پیش از اجرا `bash -n` و `shellcheck` را اجرا کنید، برای ردیابی موقت `set -x` را در محدوده کوچک فعال کنید و برای سنجش زمان از `time` و `date +%s%N` کمک بگیرید."],
        "set -T; f() { echo inner; }; trap 'echo trace' RETURN; f",
        "trace\ninner\ntrace",
        "خروجی `set -x` ممکن است داده حساس مانند توکن را افشا کند؛ در لاگ‌های عملیاتی ردیابی را خاموش یا پاک‌سازی کنید.",
        "bash");

    add(703,
        "Debugging Variables",
        "در این درس «Debugging Variables» را بررسی می‌کنیم؛ ابزارهای اشکال‌زدایی، ردیابی اجرا، بررسی نحو، ShellCheck و پروفایل‌کردن اسکریپت‌ها را معرفی می‌کند.",
        ["Debugging Variables: `bash -n` نحو را بدون اجرا بررسی می‌کند و `bash -x` یا `set -x` دستورها را همراه با expansionها نشان می‌دهد؛ PS4 و BASH_XTRACEFD ردیابی را تنظیم می‌کنند.", "Debugging Variables: trap DEBUG نقاط اجرا را ردیابی می‌کند؛ `set -v` ورودی خام را چاپ می‌کند؛ ShellCheck خطاهای رایج و خطرهای quoting را پیش از اجرا پیدا می‌کند.", "کاربرد عملی: پیش از اجرا `bash -n` و `shellcheck` را اجرا کنید، برای ردیابی موقت `set -x` را در محدوده کوچک فعال کنید و برای سنجش زمان از `time` و `date +%s%N` کمک بگیرید."],
        "name=Bash; declare -p name",
        "declare -- name=\"Bash\"",
        "خروجی `set -x` ممکن است داده حساس مانند توکن را افشا کند؛ در لاگ‌های عملیاتی ردیابی را خاموش یا پاک‌سازی کنید.",
        "bash");

    add(704,
        "Debugging Exit Status",
        "در این درس «Debugging Exit Status» را بررسی می‌کنیم؛ ابزارهای اشکال‌زدایی، ردیابی اجرا، بررسی نحو، ShellCheck و پروفایل‌کردن اسکریپت‌ها را معرفی می‌کند.",
        ["Debugging Exit Status: `bash -n` نحو را بدون اجرا بررسی می‌کند و `bash -x` یا `set -x` دستورها را همراه با expansionها نشان می‌دهد؛ PS4 و BASH_XTRACEFD ردیابی را تنظیم می‌کنند.", "Debugging Exit Status: trap DEBUG نقاط اجرا را ردیابی می‌کند؛ `set -v` ورودی خام را چاپ می‌کند؛ ShellCheck خطاهای رایج و خطرهای quoting را پیش از اجرا پیدا می‌کند.", "کاربرد عملی: پیش از اجرا `bash -n` و `shellcheck` را اجرا کنید، برای ردیابی موقت `set -x` را در محدوده کوچک فعال کنید و برای سنجش زمان از `time` و `date +%s%N` کمک بگیرید."],
        "grep -q root /etc/passwd; printf 'grep_status=%s\\n' \"$?\"",
        "grep_status=0",
        "خروجی `set -x` ممکن است داده حساس مانند توکن را افشا کند؛ در لاگ‌های عملیاتی ردیابی را خاموش یا پاک‌سازی کنید.",
        "bash");

    add(705,
        "Common Bash Errors",
        "در این درس «Common Bash Errors» را بررسی می‌کنیم؛ ابزارهای اشکال‌زدایی، ردیابی اجرا، بررسی نحو، ShellCheck و پروفایل‌کردن اسکریپت‌ها را معرفی می‌کند.",
        ["Common Bash Errors: `bash -n` نحو را بدون اجرا بررسی می‌کند و `bash -x` یا `set -x` دستورها را همراه با expansionها نشان می‌دهد؛ PS4 و BASH_XTRACEFD ردیابی را تنظیم می‌کنند.", "Common Bash Errors: trap DEBUG نقاط اجرا را ردیابی می‌کند؛ `set -v` ورودی خام را چاپ می‌کند؛ ShellCheck خطاهای رایج و خطرهای quoting را پیش از اجرا پیدا می‌کند.", "کاربرد عملی: پیش از اجرا `bash -n` و `shellcheck` را اجرا کنید، برای ردیابی موقت `set -x` را در محدوده کوچک فعال کنید و برای سنجش زمان از `time` و `date +%s%N` کمک بگیرید."],
        "rm nonexistent 2>&1 || true",
        "rm: cannot remove 'nonexistent': No such file or directory",
        "خروجی `set -x` ممکن است داده حساس مانند توکن را افشا کند؛ در لاگ‌های عملیاتی ردیابی را خاموش یا پاک‌سازی کنید.",
        "bash");

    add(706,
        "ShellCheck",
        "در این درس «ShellCheck» را بررسی می‌کنیم؛ ابزارهای اشکال‌زدایی، ردیابی اجرا، بررسی نحو، ShellCheck و پروفایل‌کردن اسکریپت‌ها را معرفی می‌کند.",
        ["ShellCheck: `bash -n` نحو را بدون اجرا بررسی می‌کند و `bash -x` یا `set -x` دستورها را همراه با expansionها نشان می‌دهد؛ PS4 و BASH_XTRACEFD ردیابی را تنظیم می‌کنند.", "ShellCheck: trap DEBUG نقاط اجرا را ردیابی می‌کند؛ `set -v` ورودی خام را چاپ می‌کند؛ ShellCheck خطاهای رایج و خطرهای quoting را پیش از اجرا پیدا می‌کند.", "کاربرد عملی: پیش از اجرا `bash -n` و `shellcheck` را اجرا کنید، برای ردیابی موقت `set -x` را در محدوده کوچک فعال کنید و برای سنجش زمان از `time` و `date +%s%N` کمک بگیرید."],
        "shellcheck --version | head -n 2",
        "ShellCheck - shell script analysis tool\nversion: 0.10.0",
        "خروجی `set -x` ممکن است داده حساس مانند توکن را افشا کند؛ در لاگ‌های عملیاتی ردیابی را خاموش یا پاک‌سازی کنید.",
        "bash");

    add(707,
        "ShellCheck Warnings",
        "در این درس «ShellCheck Warnings» را بررسی می‌کنیم؛ ابزارهای اشکال‌زدایی، ردیابی اجرا، بررسی نحو، ShellCheck و پروفایل‌کردن اسکریپت‌ها را معرفی می‌کند.",
        ["ShellCheck Warnings: `bash -n` نحو را بدون اجرا بررسی می‌کند و `bash -x` یا `set -x` دستورها را همراه با expansionها نشان می‌دهد؛ PS4 و BASH_XTRACEFD ردیابی را تنظیم می‌کنند.", "ShellCheck Warnings: trap DEBUG نقاط اجرا را ردیابی می‌کند؛ `set -v` ورودی خام را چاپ می‌کند؛ ShellCheck خطاهای رایج و خطرهای quoting را پیش از اجرا پیدا می‌کند.", "کاربرد عملی: پیش از اجرا `bash -n` و `shellcheck` را اجرا کنید، برای ردیابی موقت `set -x` را در محدوده کوچک فعال کنید و برای سنجش زمان از `time` و `date +%s%N` کمک بگیرید."],
        "printf '%s\\n' 'SC2086: Double quote to prevent globbing and word splitting.'",
        "SC2086: Double quote to prevent globbing and word splitting.",
        "خروجی `set -x` ممکن است داده حساس مانند توکن را افشا کند؛ در لاگ‌های عملیاتی ردیابی را خاموش یا پاک‌سازی کنید.",
        "bash");

    add(708,
        "Static Analysis",
        "در این درس «Static Analysis» را بررسی می‌کنیم؛ ابزارهای اشکال‌زدایی، ردیابی اجرا، بررسی نحو، ShellCheck و پروفایل‌کردن اسکریپت‌ها را معرفی می‌کند.",
        ["Static Analysis: `bash -n` نحو را بدون اجرا بررسی می‌کند و `bash -x` یا `set -x` دستورها را همراه با expansionها نشان می‌دهد؛ PS4 و BASH_XTRACEFD ردیابی را تنظیم می‌کنند.", "Static Analysis: trap DEBUG نقاط اجرا را ردیابی می‌کند؛ `set -v` ورودی خام را چاپ می‌کند؛ ShellCheck خطاهای رایج و خطرهای quoting را پیش از اجرا پیدا می‌کند.", "کاربرد عملی: پیش از اجرا `bash -n` و `shellcheck` را اجرا کنید، برای ردیابی موقت `set -x` را در محدوده کوچک فعال کنید و برای سنجش زمان از `time` و `date +%s%N` کمک بگیرید."],
        "shellcheck -s bash -S warning script.sh || true",
        "In script.sh line 3:\n  rm $file\n     ^-- SC2086: Double quote to prevent globbing and word splitting.",
        "خروجی `set -x` ممکن است داده حساس مانند توکن را افشا کند؛ در لاگ‌های عملیاتی ردیابی را خاموش یا پاک‌سازی کنید.",
        "bash");

    add(709,
        "Performance Profiling",
        "در این درس «Performance Profiling» را بررسی می‌کنیم؛ ابزارهای اشکال‌زدایی، ردیابی اجرا، بررسی نحو، ShellCheck و پروفایل‌کردن اسکریپت‌ها را معرفی می‌کند.",
        ["Performance Profiling: `bash -n` نحو را بدون اجرا بررسی می‌کند و `bash -x` یا `set -x` دستورها را همراه با expansionها نشان می‌دهد؛ PS4 و BASH_XTRACEFD ردیابی را تنظیم می‌کنند.", "Performance Profiling: trap DEBUG نقاط اجرا را ردیابی می‌کند؛ `set -v` ورودی خام را چاپ می‌کند؛ ShellCheck خطاهای رایج و خطرهای quoting را پیش از اجرا پیدا می‌کند.", "کاربرد عملی: پیش از اجرا `bash -n` و `shellcheck` را اجرا کنید، برای ردیابی موقت `set -x` را در محدوده کوچک فعال کنید و برای سنجش زمان از `time` و `date +%s%N` کمک بگیرید."],
        "time for i in {1..1000}; do :; done",
        "real\t0m0.006s\nuser\t0m0.005s\nsys\t0m0.001s",
        "خروجی `set -x` ممکن است داده حساس مانند توکن را افشا کند؛ در لاگ‌های عملیاتی ردیابی را خاموش یا پاک‌سازی کنید.",
        "bash");

    add(710,
        "Benchmarking Shell Scripts",
        "در این درس «Benchmarking Shell Scripts» را بررسی می‌کنیم؛ ابزارهای اشکال‌زدایی، ردیابی اجرا، بررسی نحو، ShellCheck و پروفایل‌کردن اسکریپت‌ها را معرفی می‌کند.",
        ["Benchmarking Shell Scripts: `bash -n` نحو را بدون اجرا بررسی می‌کند و `bash -x` یا `set -x` دستورها را همراه با expansionها نشان می‌دهد؛ PS4 و BASH_XTRACEFD ردیابی را تنظیم می‌کنند.", "Benchmarking Shell Scripts: trap DEBUG نقاط اجرا را ردیابی می‌کند؛ `set -v` ورودی خام را چاپ می‌کند؛ ShellCheck خطاهای رایج و خطرهای quoting را پیش از اجرا پیدا می‌کند.", "کاربرد عملی: پیش از اجرا `bash -n` و `shellcheck` را اجرا کنید، برای ردیابی موقت `set -x` را در محدوده کوچک فعال کنید و برای سنجش زمان از `time` و `date +%s%N` کمک بگیرید."],
        "start=$(date +%s%N); sleep 0.01; end=$(date +%s%N); echo \"$(( (end-start)/1000000 )) ms\"",
        "11 ms",
        "خروجی `set -x` ممکن است داده حساس مانند توکن را افشا کند؛ در لاگ‌های عملیاتی ردیابی را خاموش یا پاک‌سازی کنید.",
        "bash");

    add(711,
        "Reducing External Process Calls",
        "در این درس «Reducing External Process Calls» را بررسی می‌کنیم؛ ابزارهای اشکال‌زدایی، ردیابی اجرا، بررسی نحو، ShellCheck و پروفایل‌کردن اسکریپت‌ها را معرفی می‌کند.",
        ["Reducing External Process Calls: `bash -n` نحو را بدون اجرا بررسی می‌کند و `bash -x` یا `set -x` دستورها را همراه با expansionها نشان می‌دهد؛ PS4 و BASH_XTRACEFD ردیابی را تنظیم می‌کنند.", "Reducing External Process Calls: trap DEBUG نقاط اجرا را ردیابی می‌کند؛ `set -v` ورودی خام را چاپ می‌کند؛ ShellCheck خطاهای رایج و خطرهای quoting را پیش از اجرا پیدا می‌کند.", "کاربرد عملی: پیش از اجرا `bash -n` و `shellcheck` را اجرا کنید، برای ردیابی موقت `set -x` را در محدوده کوچک فعال کنید و برای سنجش زمان از `time` و `date +%s%N` کمک بگیرید."],
        "printf 'Builtin expansion avoids a process: %s\\n' \"${#HOME}\"",
        "Builtin expansion avoids a process: 11",
        "خروجی `set -x` ممکن است داده حساس مانند توکن را افشا کند؛ در لاگ‌های عملیاتی ردیابی را خاموش یا پاک‌سازی کنید.",
        "bash");

})();
