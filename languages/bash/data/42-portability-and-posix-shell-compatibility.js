(function () {
    const add = bashGroup("42. Portability and POSIX Shell Compatibility");

    add(732,
        "Bash-Specific Features",
        "در این درس «Bash-Specific Features» را بررسی می‌کنیم؛ تفاوت‌های Bash و sh، نحو قابل‌حمل، shebang و آزمون اسکریپت روی پوسته‌های مختلف را بررسی می‌کند.",
        ["Bash-Specific Features: ویژگی‌هایی مانند `[[ ]]`، آرایه‌ها، `local`، process substitution، `pipefail` و `$\\'...'` مخصوص Bash یا پوسته‌های مشابه‌اند و در POSIX sh تضمینی نیستند.", "Bash-Specific Features: برای سازگاری از `#!/bin/sh`، `[ ]`، فایل‌های موقت و ساختارهای POSIX استفاده کنید و اسکریپت را با `dash`، `busybox ash` و `bash --posix` آزمایش نمایید.", "کاربرد عملی: اگر به آرایه یا `[[ ]]` نیاز دارید، صریحاً `#!/usr/bin/env bash` بنویسید؛ اگر باید روی POSIX sh اجرا شود، از ابزارهای قابل‌حمل و تست خودکار استفاده کنید."],
        "arr=(a b); [[ ${arr[1]} == b ]] && echo bash-feature",
        "bash-feature",
        "`#!/bin/sh` در بسیاری از سیستم‌ها به `dash` یا `ash` اشاره می‌کند نه Bash؛ نوشتن نحو Bash زیر این shebang خطای رایجی است.",
        "bash");

    add(733,
        "POSIX sh Compatibility",
        "در این درس «POSIX sh Compatibility» را بررسی می‌کنیم؛ تفاوت‌های Bash و sh، نحو قابل‌حمل، shebang و آزمون اسکریپت روی پوسته‌های مختلف را بررسی می‌کند.",
        ["POSIX sh Compatibility: ویژگی‌هایی مانند `[[ ]]`، آرایه‌ها، `local`، process substitution، `pipefail` و `$\\'...'` مخصوص Bash یا پوسته‌های مشابه‌اند و در POSIX sh تضمینی نیستند.", "POSIX sh Compatibility: برای سازگاری از `#!/bin/sh`، `[ ]`، فایل‌های موقت و ساختارهای POSIX استفاده کنید و اسکریپت را با `dash`، `busybox ash` و `bash --posix` آزمایش نمایید.", "کاربرد عملی: اگر به آرایه یا `[[ ]]` نیاز دارید، صریحاً `#!/usr/bin/env bash` بنویسید؛ اگر باید روی POSIX sh اجرا شود، از ابزارهای قابل‌حمل و تست خودکار استفاده کنید."],
        "#!/bin/sh\nset -eu\nname=world\nif [ -n \"$name\" ]; then echo \"hello $name\"; fi",
        "hello world",
        "`#!/bin/sh` در بسیاری از سیستم‌ها به `dash` یا `ash` اشاره می‌کند نه Bash؛ نوشتن نحو Bash زیر این shebang خطای رایجی است.",
        "bash");

    add(734,
        "Bash vs POSIX sh",
        "در این درس «Bash vs POSIX sh» را بررسی می‌کنیم؛ تفاوت‌های Bash و sh، نحو قابل‌حمل، shebang و آزمون اسکریپت روی پوسته‌های مختلف را بررسی می‌کند.",
        ["Bash vs POSIX sh: ویژگی‌هایی مانند `[[ ]]`، آرایه‌ها، `local`، process substitution، `pipefail` و `$\\'...'` مخصوص Bash یا پوسته‌های مشابه‌اند و در POSIX sh تضمینی نیستند.", "Bash vs POSIX sh: برای سازگاری از `#!/bin/sh`، `[ ]`، فایل‌های موقت و ساختارهای POSIX استفاده کنید و اسکریپت را با `dash`، `busybox ash` و `bash --posix` آزمایش نمایید.", "کاربرد عملی: اگر به آرایه یا `[[ ]]` نیاز دارید، صریحاً `#!/usr/bin/env bash` بنویسید؛ اگر باید روی POSIX sh اجرا شود، از ابزارهای قابل‌حمل و تست خودکار استفاده کنید."],
        "printf '%s\\n' 'arrays, [[ ]], local are not guaranteed in POSIX sh'",
        "arrays, [[ ]], local are not guaranteed in POSIX sh",
        "`#!/bin/sh` در بسیاری از سیستم‌ها به `dash` یا `ash` اشاره می‌کند نه Bash؛ نوشتن نحو Bash زیر این shebang خطای رایجی است.",
        "bash");

    add(735,
        "Shebang Portability",
        "در این درس «Shebang Portability» را بررسی می‌کنیم؛ تفاوت‌های Bash و sh، نحو قابل‌حمل، shebang و آزمون اسکریپت روی پوسته‌های مختلف را بررسی می‌کند.",
        ["Shebang Portability: ویژگی‌هایی مانند `[[ ]]`، آرایه‌ها، `local`، process substitution، `pipefail` و `$\\'...'` مخصوص Bash یا پوسته‌های مشابه‌اند و در POSIX sh تضمینی نیستند.", "Shebang Portability: برای سازگاری از `#!/bin/sh`، `[ ]`، فایل‌های موقت و ساختارهای POSIX استفاده کنید و اسکریپت را با `dash`، `busybox ash` و `bash --posix` آزمایش نمایید.", "کاربرد عملی: اگر به آرایه یا `[[ ]]` نیاز دارید، صریحاً `#!/usr/bin/env bash` بنویسید؛ اگر باید روی POSIX sh اجرا شود، از ابزارهای قابل‌حمل و تست خودکار استفاده کنید."],
        "#!/usr/bin/env bash\nprintf '%s\\n' \"$BASH_VERSION\"",
        "5.2.21(1)-release",
        "`#!/bin/sh` در بسیاری از سیستم‌ها به `dash` یا `ash` اشاره می‌کند نه Bash؛ نوشتن نحو Bash زیر این shebang خطای رایجی است.",
        "bash");

    add(736,
        "POSIX Mode",
        "در این درس «POSIX Mode» را بررسی می‌کنیم؛ تفاوت‌های Bash و sh، نحو قابل‌حمل، shebang و آزمون اسکریپت روی پوسته‌های مختلف را بررسی می‌کند.",
        ["POSIX Mode: ویژگی‌هایی مانند `[[ ]]`، آرایه‌ها، `local`، process substitution، `pipefail` و `$\\'...'` مخصوص Bash یا پوسته‌های مشابه‌اند و در POSIX sh تضمینی نیستند.", "POSIX Mode: برای سازگاری از `#!/bin/sh`، `[ ]`، فایل‌های موقت و ساختارهای POSIX استفاده کنید و اسکریپت را با `dash`، `busybox ash` و `bash --posix` آزمایش نمایید.", "کاربرد عملی: اگر به آرایه یا `[[ ]]` نیاز دارید، صریحاً `#!/usr/bin/env bash` بنویسید؛ اگر باید روی POSIX sh اجرا شود، از ابزارهای قابل‌حمل و تست خودکار استفاده کنید."],
        "bash --posix -c 'echo posix-shell'",
        "posix-shell",
        "`#!/bin/sh` در بسیاری از سیستم‌ها به `dash` یا `ash` اشاره می‌کند نه Bash؛ نوشتن نحو Bash زیر این shebang خطای رایجی است.",
        "bash");

    add(737,
        "Portable Syntax",
        "در این درس «Portable Syntax» را بررسی می‌کنیم؛ تفاوت‌های Bash و sh، نحو قابل‌حمل، shebang و آزمون اسکریپت روی پوسته‌های مختلف را بررسی می‌کند.",
        ["Portable Syntax: ویژگی‌هایی مانند `[[ ]]`، آرایه‌ها، `local`، process substitution، `pipefail` و `$\\'...'` مخصوص Bash یا پوسته‌های مشابه‌اند و در POSIX sh تضمینی نیستند.", "Portable Syntax: برای سازگاری از `#!/bin/sh`، `[ ]`، فایل‌های موقت و ساختارهای POSIX استفاده کنید و اسکریپت را با `dash`، `busybox ash` و `bash --posix` آزمایش نمایید.", "کاربرد عملی: اگر به آرایه یا `[[ ]]` نیاز دارید، صریحاً `#!/usr/bin/env bash` بنویسید؛ اگر باید روی POSIX sh اجرا شود، از ابزارهای قابل‌حمل و تست خودکار استفاده کنید."],
        "#!/bin/sh\n: \"${1:?missing arg}\"\nprintf '%s\\n' \"$1\"",
        "argument value",
        "`#!/bin/sh` در بسیاری از سیستم‌ها به `dash` یا `ash` اشاره می‌کند نه Bash؛ نوشتن نحو Bash زیر این shebang خطای رایجی است.",
        "bash");

    add(738,
        "Arrays and Portability",
        "در این درس «Arrays and Portability» را بررسی می‌کنیم؛ تفاوت‌های Bash و sh، نحو قابل‌حمل، shebang و آزمون اسکریپت روی پوسته‌های مختلف را بررسی می‌کند.",
        ["Arrays and Portability: ویژگی‌هایی مانند `[[ ]]`، آرایه‌ها، `local`، process substitution، `pipefail` و `$\\'...'` مخصوص Bash یا پوسته‌های مشابه‌اند و در POSIX sh تضمینی نیستند.", "Arrays and Portability: برای سازگاری از `#!/bin/sh`، `[ ]`، فایل‌های موقت و ساختارهای POSIX استفاده کنید و اسکریپت را با `dash`، `busybox ash` و `bash --posix` آزمایش نمایید.", "کاربرد عملی: اگر به آرایه یا `[[ ]]` نیاز دارید، صریحاً `#!/usr/bin/env bash` بنویسید؛ اگر باید روی POSIX sh اجرا شود، از ابزارهای قابل‌حمل و تست خودکار استفاده کنید."],
        "#!/bin/sh\nset -- one two; for item do printf '%s\\n' \"$item\"; done",
        "one\ntwo",
        "`#!/bin/sh` در بسیاری از سیستم‌ها به `dash` یا `ash` اشاره می‌کند نه Bash؛ نوشتن نحو Bash زیر این shebang خطای رایجی است.",
        "bash");

    add(739,
        "[[ ]] vs [ ]",
        "در این درس «[[ ]] vs [ ]» را بررسی می‌کنیم؛ تفاوت‌های Bash و sh، نحو قابل‌حمل، shebang و آزمون اسکریپت روی پوسته‌های مختلف را بررسی می‌کند.",
        ["[[ ]] vs [ ]: ویژگی‌هایی مانند `[[ ]]`، آرایه‌ها، `local`، process substitution، `pipefail` و `$\\'...'` مخصوص Bash یا پوسته‌های مشابه‌اند و در POSIX sh تضمینی نیستند.", "[[ ]] vs [ ]: برای سازگاری از `#!/bin/sh`، `[ ]`، فایل‌های موقت و ساختارهای POSIX استفاده کنید و اسکریپت را با `dash`، `busybox ash` و `bash --posix` آزمایش نمایید.", "کاربرد عملی: اگر به آرایه یا `[[ ]]` نیاز دارید، صریحاً `#!/usr/bin/env bash` بنویسید؛ اگر باید روی POSIX sh اجرا شود، از ابزارهای قابل‌حمل و تست خودکار استفاده کنید."],
        "#!/bin/sh\nx=abc; if [ -n \"$x\" ] && [ \"$x\" != \"\" ]; then echo portable; fi",
        "portable",
        "`#!/bin/sh` در بسیاری از سیستم‌ها به `dash` یا `ash` اشاره می‌کند نه Bash؛ نوشتن نحو Bash زیر این shebang خطای رایجی است.",
        "bash");

    add(740,
        "Process Substitution Portability",
        "در این درس «Process Substitution Portability» را بررسی می‌کنیم؛ تفاوت‌های Bash و sh، نحو قابل‌حمل، shebang و آزمون اسکریپت روی پوسته‌های مختلف را بررسی می‌کند.",
        ["Process Substitution Portability: ویژگی‌هایی مانند `[[ ]]`، آرایه‌ها، `local`، process substitution، `pipefail` و `$\\'...'` مخصوص Bash یا پوسته‌های مشابه‌اند و در POSIX sh تضمینی نیستند.", "Process Substitution Portability: برای سازگاری از `#!/bin/sh`، `[ ]`، فایل‌های موقت و ساختارهای POSIX استفاده کنید و اسکریپت را با `dash`، `busybox ash` و `bash --posix` آزمایش نمایید.", "کاربرد عملی: اگر به آرایه یا `[[ ]]` نیاز دارید، صریحاً `#!/usr/bin/env bash` بنویسید؛ اگر باید روی POSIX sh اجرا شود، از ابزارهای قابل‌حمل و تست خودکار استفاده کنید."],
        "#!/bin/sh\ntmp=$(mktemp); sort \"$tmp\" 2>/dev/null || true; rm -f \"$tmp\"; echo portable",
        "portable",
        "`#!/bin/sh` در بسیاری از سیستم‌ها به `dash` یا `ash` اشاره می‌کند نه Bash؛ نوشتن نحو Bash زیر این shebang خطای رایجی است.",
        "bash");

    add(741,
        "Local Variables Portability",
        "در این درس «Local Variables Portability» را بررسی می‌کنیم؛ تفاوت‌های Bash و sh، نحو قابل‌حمل، shebang و آزمون اسکریپت روی پوسته‌های مختلف را بررسی می‌کند.",
        ["Local Variables Portability: ویژگی‌هایی مانند `[[ ]]`، آرایه‌ها، `local`، process substitution، `pipefail` و `$\\'...'` مخصوص Bash یا پوسته‌های مشابه‌اند و در POSIX sh تضمینی نیستند.", "Local Variables Portability: برای سازگاری از `#!/bin/sh`، `[ ]`، فایل‌های موقت و ساختارهای POSIX استفاده کنید و اسکریپت را با `dash`، `busybox ash` و `bash --posix` آزمایش نمایید.", "کاربرد عملی: اگر به آرایه یا `[[ ]]` نیاز دارید، صریحاً `#!/usr/bin/env bash` بنویسید؛ اگر باید روی POSIX sh اجرا شود، از ابزارهای قابل‌حمل و تست خودکار استفاده کنید."],
        "#!/bin/sh\nf() { x=inner; echo \"$x\"; }; f",
        "inner",
        "`#!/bin/sh` در بسیاری از سیستم‌ها به `dash` یا `ash` اشاره می‌کند نه Bash؛ نوشتن نحو Bash زیر این shebang خطای رایجی است.",
        "bash");

    add(742,
        "Testing Across Shells",
        "در این درس «Testing Across Shells» را بررسی می‌کنیم؛ تفاوت‌های Bash و sh، نحو قابل‌حمل، shebang و آزمون اسکریپت روی پوسته‌های مختلف را بررسی می‌کند.",
        ["Testing Across Shells: ویژگی‌هایی مانند `[[ ]]`، آرایه‌ها، `local`، process substitution، `pipefail` و `$\\'...'` مخصوص Bash یا پوسته‌های مشابه‌اند و در POSIX sh تضمینی نیستند.", "Testing Across Shells: برای سازگاری از `#!/bin/sh`، `[ ]`، فایل‌های موقت و ساختارهای POSIX استفاده کنید و اسکریپت را با `dash`، `busybox ash` و `bash --posix` آزمایش نمایید.", "کاربرد عملی: اگر به آرایه یا `[[ ]]` نیاز دارید، صریحاً `#!/usr/bin/env bash` بنویسید؛ اگر باید روی POSIX sh اجرا شود، از ابزارهای قابل‌حمل و تست خودکار استفاده کنید."],
        "for sh in sh bash dash; do command -v \"$sh\" >/dev/null && \"$sh\" -c 'echo $0'; done",
        "/bin/sh\n/bin/bash\n/usr/bin/dash",
        "`#!/bin/sh` در بسیاری از سیستم‌ها به `dash` یا `ash` اشاره می‌کند نه Bash؛ نوشتن نحو Bash زیر این shebang خطای رایجی است.",
        "bash");

    add(743,
        "dash and BusyBox ash",
        "در این درس «dash and BusyBox ash» را بررسی می‌کنیم؛ تفاوت‌های Bash و sh، نحو قابل‌حمل، shebang و آزمون اسکریپت روی پوسته‌های مختلف را بررسی می‌کند.",
        ["dash and BusyBox ash: ویژگی‌هایی مانند `[[ ]]`، آرایه‌ها، `local`، process substitution، `pipefail` و `$\\'...'` مخصوص Bash یا پوسته‌های مشابه‌اند و در POSIX sh تضمینی نیستند.", "dash and BusyBox ash: برای سازگاری از `#!/bin/sh`، `[ ]`، فایل‌های موقت و ساختارهای POSIX استفاده کنید و اسکریپت را با `dash`، `busybox ash` و `bash --posix` آزمایش نمایید.", "کاربرد عملی: اگر به آرایه یا `[[ ]]` نیاز دارید، صریحاً `#!/usr/bin/env bash` بنویسید؛ اگر باید روی POSIX sh اجرا شود، از ابزارهای قابل‌حمل و تست خودکار استفاده کنید."],
        "command -v dash >/dev/null && dash -c 'echo dash-ok' || echo missing",
        "dash-ok",
        "`#!/bin/sh` در بسیاری از سیستم‌ها به `dash` یا `ash` اشاره می‌کند نه Bash؛ نوشتن نحو Bash زیر این shebang خطای رایجی است.",
        "bash");

    add(744,
        "Portability Best Practices",
        "در این درس «Portability Best Practices» را بررسی می‌کنیم؛ تفاوت‌های Bash و sh، نحو قابل‌حمل، shebang و آزمون اسکریپت روی پوسته‌های مختلف را بررسی می‌کند.",
        ["Portability Best Practices: ویژگی‌هایی مانند `[[ ]]`، آرایه‌ها، `local`، process substitution، `pipefail` و `$\\'...'` مخصوص Bash یا پوسته‌های مشابه‌اند و در POSIX sh تضمینی نیستند.", "Portability Best Practices: برای سازگاری از `#!/bin/sh`، `[ ]`، فایل‌های موقت و ساختارهای POSIX استفاده کنید و اسکریپت را با `dash`، `busybox ash` و `bash --posix` آزمایش نمایید.", "کاربرد عملی: اگر به آرایه یا `[[ ]]` نیاز دارید، صریحاً `#!/usr/bin/env bash` بنویسید؛ اگر باید روی POSIX sh اجرا شود، از ابزارهای قابل‌حمل و تست خودکار استفاده کنید."],
        "printf '%s\\n' 'use POSIX syntax, test with sh/dash, check with shellcheck -s sh'",
        "use POSIX syntax, test with sh/dash, check with shellcheck -s sh",
        "`#!/bin/sh` در بسیاری از سیستم‌ها به `dash` یا `ash` اشاره می‌کند نه Bash؛ نوشتن نحو Bash زیر این shebang خطای رایجی است.",
        "bash");

})();
