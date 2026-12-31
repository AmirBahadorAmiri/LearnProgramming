(function () {
    const add = bashGroup("39. Advanced Bash Features");

    add(676,
        "Namerefs with declare -n",
        "در این درس «Namerefs with declare -n» را بررسی می‌کنیم؛ ویژگی‌های پیشرفته Bash مانند nameref، آرایه انجمنی، coproc، process substitution، حالت POSIX و محدودسازی را بررسی می‌کند.",
        ["Namerefs with declare -n: `declare -n` ارجاع به متغیر دیگر می‌سازد، `${!name}` expansion غیرمستقیم است و `declare -A` آرایه انجمنی می‌سازد؛ آرایه‌های چندبعدی را می‌توان با کلیدهای مرکب شبیه‌سازی کرد.", "Namerefs with declare -n: `coproc` ارتباط دوطرفه با پردازه، `<( )` و `>( )` جایگزینی فایل موقت و `set -o posix` رفتار نزدیک‌تر به POSIX را فراهم می‌کند؛ حالت محدود `bash -r` برخی عملیات را ممنوع می‌کند.", "کاربرد عملی: nameref را برای توابع عمومی آرایه‌ای به کار ببرید، در coproc فایل‌توصیفگرها را مدیریت کنید و قبل از اتکا به ویژگی خاص Bash سازگاری محیط را بسنجید."],
        "x=hello; declare -n ref=x; ref=world; echo \"$x\"",
        "world",
        "حالت POSIX همه تفاوت‌ها را حل نمی‌کند و برخی اسکریپت‌ها را می‌شکند؛ برای پوسته POSIX واقعی با `sh`/`dash` تست کنید.",
        "bash");

    add(677,
        "Dynamic Variable Names",
        "در این درس «Dynamic Variable Names» را بررسی می‌کنیم؛ ویژگی‌های پیشرفته Bash مانند nameref، آرایه انجمنی، coproc، process substitution، حالت POSIX و محدودسازی را بررسی می‌کند.",
        ["Dynamic Variable Names: `declare -n` ارجاع به متغیر دیگر می‌سازد، `${!name}` expansion غیرمستقیم است و `declare -A` آرایه انجمنی می‌سازد؛ آرایه‌های چندبعدی را می‌توان با کلیدهای مرکب شبیه‌سازی کرد.", "Dynamic Variable Names: `coproc` ارتباط دوطرفه با پردازه، `<( )` و `>( )` جایگزینی فایل موقت و `set -o posix` رفتار نزدیک‌تر به POSIX را فراهم می‌کند؛ حالت محدود `bash -r` برخی عملیات را ممنوع می‌کند.", "کاربرد عملی: nameref را برای توابع عمومی آرایه‌ای به کار ببرید، در coproc فایل‌توصیفگرها را مدیریت کنید و قبل از اتکا به ویژگی خاص Bash سازگاری محیط را بسنجید."],
        "name=ENV; declare -A m; m[$name]=prod; echo \"${m[ENV]}\"",
        "prod",
        "حالت POSIX همه تفاوت‌ها را حل نمی‌کند و برخی اسکریپت‌ها را می‌شکند؛ برای پوسته POSIX واقعی با `sh`/`dash` تست کنید.",
        "bash");

    add(678,
        "Indirect Parameter Expansion",
        "در این درس «Indirect Parameter Expansion» را بررسی می‌کنیم؛ ویژگی‌های پیشرفته Bash مانند nameref، آرایه انجمنی، coproc، process substitution، حالت POSIX و محدودسازی را بررسی می‌کند.",
        ["Indirect Parameter Expansion: `declare -n` ارجاع به متغیر دیگر می‌سازد، `${!name}` expansion غیرمستقیم است و `declare -A` آرایه انجمنی می‌سازد؛ آرایه‌های چندبعدی را می‌توان با کلیدهای مرکب شبیه‌سازی کرد.", "Indirect Parameter Expansion: `coproc` ارتباط دوطرفه با پردازه، `<( )` و `>( )` جایگزینی فایل موقت و `set -o posix` رفتار نزدیک‌تر به POSIX را فراهم می‌کند؛ حالت محدود `bash -r` برخی عملیات را ممنوع می‌کند.", "کاربرد عملی: nameref را برای توابع عمومی آرایه‌ای به کار ببرید، در coproc فایل‌توصیفگرها را مدیریت کنید و قبل از اتکا به ویژگی خاص Bash سازگاری محیط را بسنجید."],
        "key=HOME; printf '%s\\n' \"${!key}\"",
        "/home/user",
        "حالت POSIX همه تفاوت‌ها را حل نمی‌کند و برخی اسکریپت‌ها را می‌شکند؛ برای پوسته POSIX واقعی با `sh`/`dash` تست کنید.",
        "bash");

    add(679,
        "Associative Arrays in Depth",
        "در این درس «Associative Arrays in Depth» را بررسی می‌کنیم؛ ویژگی‌های پیشرفته Bash مانند nameref، آرایه انجمنی، coproc، process substitution، حالت POSIX و محدودسازی را بررسی می‌کند.",
        ["Associative Arrays in Depth: `declare -n` ارجاع به متغیر دیگر می‌سازد، `${!name}` expansion غیرمستقیم است و `declare -A` آرایه انجمنی می‌سازد؛ آرایه‌های چندبعدی را می‌توان با کلیدهای مرکب شبیه‌سازی کرد.", "Associative Arrays in Depth: `coproc` ارتباط دوطرفه با پردازه، `<( )` و `>( )` جایگزینی فایل موقت و `set -o posix` رفتار نزدیک‌تر به POSIX را فراهم می‌کند؛ حالت محدود `bash -r` برخی عملیات را ممنوع می‌کند.", "کاربرد عملی: nameref را برای توابع عمومی آرایه‌ای به کار ببرید، در coproc فایل‌توصیفگرها را مدیریت کنید و قبل از اتکا به ویژگی خاص Bash سازگاری محیط را بسنجید."],
        "declare -A cfg=([host]=localhost [port]=8080); printf '%s:%s\\n' \"${cfg[host]}\" \"${cfg[port]}\"",
        "localhost:8080",
        "حالت POSIX همه تفاوت‌ها را حل نمی‌کند و برخی اسکریپت‌ها را می‌شکند؛ برای پوسته POSIX واقعی با `sh`/`dash` تست کنید.",
        "bash");

    add(680,
        "Extended Pattern Matching",
        "در این درس «Extended Pattern Matching» را بررسی می‌کنیم؛ ویژگی‌های پیشرفته Bash مانند nameref، آرایه انجمنی، coproc، process substitution، حالت POSIX و محدودسازی را بررسی می‌کند.",
        ["Extended Pattern Matching: `declare -n` ارجاع به متغیر دیگر می‌سازد، `${!name}` expansion غیرمستقیم است و `declare -A` آرایه انجمنی می‌سازد؛ آرایه‌های چندبعدی را می‌توان با کلیدهای مرکب شبیه‌سازی کرد.", "Extended Pattern Matching: `coproc` ارتباط دوطرفه با پردازه، `<( )` و `>( )` جایگزینی فایل موقت و `set -o posix` رفتار نزدیک‌تر به POSIX را فراهم می‌کند؛ حالت محدود `bash -r` برخی عملیات را ممنوع می‌کند.", "کاربرد عملی: nameref را برای توابع عمومی آرایه‌ای به کار ببرید، در coproc فایل‌توصیفگرها را مدیریت کنید و قبل از اتکا به ویژگی خاص Bash سازگاری محیط را بسنجید."],
        "shopt -s extglob; [[ file.txt == @(file|data).txt ]] && echo yes",
        "yes",
        "حالت POSIX همه تفاوت‌ها را حل نمی‌کند و برخی اسکریپت‌ها را می‌شکند؛ برای پوسته POSIX واقعی با `sh`/`dash` تست کنید.",
        "bash");

    add(681,
        "Regex Captures with BASH_REMATCH",
        "در این درس «Regex Captures with BASH_REMATCH» را بررسی می‌کنیم؛ ویژگی‌های پیشرفته Bash مانند nameref، آرایه انجمنی، coproc، process substitution، حالت POSIX و محدودسازی را بررسی می‌کند.",
        ["Regex Captures with BASH_REMATCH: `declare -n` ارجاع به متغیر دیگر می‌سازد، `${!name}` expansion غیرمستقیم است و `declare -A` آرایه انجمنی می‌سازد؛ آرایه‌های چندبعدی را می‌توان با کلیدهای مرکب شبیه‌سازی کرد.", "Regex Captures with BASH_REMATCH: `coproc` ارتباط دوطرفه با پردازه، `<( )` و `>( )` جایگزینی فایل موقت و `set -o posix` رفتار نزدیک‌تر به POSIX را فراهم می‌کند؛ حالت محدود `bash -r` برخی عملیات را ممنوع می‌کند.", "کاربرد عملی: nameref را برای توابع عمومی آرایه‌ای به کار ببرید، در coproc فایل‌توصیفگرها را مدیریت کنید و قبل از اتکا به ویژگی خاص Bash سازگاری محیط را بسنجید."],
        "[[ ver-12 =~ ([a-z]+)-([0-9]+) ]]; printf '%s %s\\n' \"${BASH_REMATCH[1]}\" \"${BASH_REMATCH[2]}\"",
        "ver 12",
        "حالت POSIX همه تفاوت‌ها را حل نمی‌کند و برخی اسکریپت‌ها را می‌شکند؛ برای پوسته POSIX واقعی با `sh`/`dash` تست کنید.",
        "bash");

    add(682,
        "Coprocesses",
        "در این درس «Coprocesses» را بررسی می‌کنیم؛ ویژگی‌های پیشرفته Bash مانند nameref، آرایه انجمنی، coproc، process substitution، حالت POSIX و محدودسازی را بررسی می‌کند.",
        ["Coprocesses: `declare -n` ارجاع به متغیر دیگر می‌سازد، `${!name}` expansion غیرمستقیم است و `declare -A` آرایه انجمنی می‌سازد؛ آرایه‌های چندبعدی را می‌توان با کلیدهای مرکب شبیه‌سازی کرد.", "Coprocesses: `coproc` ارتباط دوطرفه با پردازه، `<( )` و `>( )` جایگزینی فایل موقت و `set -o posix` رفتار نزدیک‌تر به POSIX را فراهم می‌کند؛ حالت محدود `bash -r` برخی عملیات را ممنوع می‌کند.", "کاربرد عملی: nameref را برای توابع عمومی آرایه‌ای به کار ببرید، در coproc فایل‌توصیفگرها را مدیریت کنید و قبل از اتکا به ویژگی خاص Bash سازگاری محیط را بسنجید."],
        "coproc C { echo ready; }; read -r line <&\"${C[0]}\"; echo \"$line\"; wait",
        "ready",
        "حالت POSIX همه تفاوت‌ها را حل نمی‌کند و برخی اسکریپت‌ها را می‌شکند؛ برای پوسته POSIX واقعی با `sh`/`dash` تست کنید.",
        "bash");

    add(683,
        "Process Substitution",
        "در این درس «Process Substitution» را بررسی می‌کنیم؛ ویژگی‌های پیشرفته Bash مانند nameref، آرایه انجمنی، coproc، process substitution، حالت POSIX و محدودسازی را بررسی می‌کند.",
        ["Process Substitution: `declare -n` ارجاع به متغیر دیگر می‌سازد، `${!name}` expansion غیرمستقیم است و `declare -A` آرایه انجمنی می‌سازد؛ آرایه‌های چندبعدی را می‌توان با کلیدهای مرکب شبیه‌سازی کرد.", "Process Substitution: `coproc` ارتباط دوطرفه با پردازه، `<( )` و `>( )` جایگزینی فایل موقت و `set -o posix` رفتار نزدیک‌تر به POSIX را فراهم می‌کند؛ حالت محدود `bash -r` برخی عملیات را ممنوع می‌کند.", "کاربرد عملی: nameref را برای توابع عمومی آرایه‌ای به کار ببرید، در coproc فایل‌توصیفگرها را مدیریت کنید و قبل از اتکا به ویژگی خاص Bash سازگاری محیط را بسنجید."],
        "paste <(printf 'a\\n') <(printf 'b\\n')",
        "a\tb",
        "حالت POSIX همه تفاوت‌ها را حل نمی‌کند و برخی اسکریپت‌ها را می‌شکند؛ برای پوسته POSIX واقعی با `sh`/`dash` تست کنید.",
        "bash");

    add(684,
        "Command Substitution Subshells",
        "در این درس «Command Substitution Subshells» را بررسی می‌کنیم؛ ویژگی‌های پیشرفته Bash مانند nameref، آرایه انجمنی، coproc، process substitution، حالت POSIX و محدودسازی را بررسی می‌کند.",
        ["Command Substitution Subshells: `declare -n` ارجاع به متغیر دیگر می‌سازد، `${!name}` expansion غیرمستقیم است و `declare -A` آرایه انجمنی می‌سازد؛ آرایه‌های چندبعدی را می‌توان با کلیدهای مرکب شبیه‌سازی کرد.", "Command Substitution Subshells: `coproc` ارتباط دوطرفه با پردازه، `<( )` و `>( )` جایگزینی فایل موقت و `set -o posix` رفتار نزدیک‌تر به POSIX را فراهم می‌کند؛ حالت محدود `bash -r` برخی عملیات را ممنوع می‌کند.", "کاربرد عملی: nameref را برای توابع عمومی آرایه‌ای به کار ببرید، در coproc فایل‌توصیفگرها را مدیریت کنید و قبل از اتکا به ویژگی خاص Bash سازگاری محیط را بسنجید."],
        "x=$(cd /tmp && pwd); echo \"$x\"; pwd",
        "/tmp\n/home/user/project",
        "حالت POSIX همه تفاوت‌ها را حل نمی‌کند و برخی اسکریپت‌ها را می‌شکند؛ برای پوسته POSIX واقعی با `sh`/`dash` تست کنید.",
        "bash");

    add(685,
        "Subshell Environment",
        "در این درس «Subshell Environment» را بررسی می‌کنیم؛ ویژگی‌های پیشرفته Bash مانند nameref، آرایه انجمنی، coproc، process substitution، حالت POSIX و محدودسازی را بررسی می‌کند.",
        ["Subshell Environment: `declare -n` ارجاع به متغیر دیگر می‌سازد، `${!name}` expansion غیرمستقیم است و `declare -A` آرایه انجمنی می‌سازد؛ آرایه‌های چندبعدی را می‌توان با کلیدهای مرکب شبیه‌سازی کرد.", "Subshell Environment: `coproc` ارتباط دوطرفه با پردازه، `<( )` و `>( )` جایگزینی فایل موقت و `set -o posix` رفتار نزدیک‌تر به POSIX را فراهم می‌کند؛ حالت محدود `bash -r` برخی عملیات را ممنوع می‌کند.", "کاربرد عملی: nameref را برای توابع عمومی آرایه‌ای به کار ببرید، در coproc فایل‌توصیفگرها را مدیریت کنید و قبل از اتکا به ویژگی خاص Bash سازگاری محیط را بسنجید."],
        "(x=sub; echo \"$x\"); echo \"${x:-unset}\"",
        "sub\nunset",
        "حالت POSIX همه تفاوت‌ها را حل نمی‌کند و برخی اسکریپت‌ها را می‌شکند؛ برای پوسته POSIX واقعی با `sh`/`dash` تست کنید.",
        "bash");

    add(686,
        "Command Grouping",
        "در این درس «Command Grouping» را بررسی می‌کنیم؛ ویژگی‌های پیشرفته Bash مانند nameref، آرایه انجمنی، coproc، process substitution، حالت POSIX و محدودسازی را بررسی می‌کند.",
        ["Command Grouping: `declare -n` ارجاع به متغیر دیگر می‌سازد، `${!name}` expansion غیرمستقیم است و `declare -A` آرایه انجمنی می‌سازد؛ آرایه‌های چندبعدی را می‌توان با کلیدهای مرکب شبیه‌سازی کرد.", "Command Grouping: `coproc` ارتباط دوطرفه با پردازه، `<( )` و `>( )` جایگزینی فایل موقت و `set -o posix` رفتار نزدیک‌تر به POSIX را فراهم می‌کند؛ حالت محدود `bash -r` برخی عملیات را ممنوع می‌کند.", "کاربرد عملی: nameref را برای توابع عمومی آرایه‌ای به کار ببرید، در coproc فایل‌توصیفگرها را مدیریت کنید و قبل از اتکا به ویژگی خاص Bash سازگاری محیط را بسنجید."],
        "{ echo a; echo b; } | wc -l",
        "2",
        "حالت POSIX همه تفاوت‌ها را حل نمی‌کند و برخی اسکریپت‌ها را می‌شکند؛ برای پوسته POSIX واقعی با `sh`/`dash` تست کنید.",
        "bash");

    add(687,
        "Brace Groups vs Subshells",
        "در این درس «Brace Groups vs Subshells» را بررسی می‌کنیم؛ ویژگی‌های پیشرفته Bash مانند nameref، آرایه انجمنی، coproc، process substitution، حالت POSIX و محدودسازی را بررسی می‌کند.",
        ["Brace Groups vs Subshells: `declare -n` ارجاع به متغیر دیگر می‌سازد، `${!name}` expansion غیرمستقیم است و `declare -A` آرایه انجمنی می‌سازد؛ آرایه‌های چندبعدی را می‌توان با کلیدهای مرکب شبیه‌سازی کرد.", "Brace Groups vs Subshells: `coproc` ارتباط دوطرفه با پردازه، `<( )` و `>( )` جایگزینی فایل موقت و `set -o posix` رفتار نزدیک‌تر به POSIX را فراهم می‌کند؛ حالت محدود `bash -r` برخی عملیات را ممنوع می‌کند.", "کاربرد عملی: nameref را برای توابع عمومی آرایه‌ای به کار ببرید، در coproc فایل‌توصیفگرها را مدیریت کنید و قبل از اتکا به ویژگی خاص Bash سازگاری محیط را بسنجید."],
        "x=1; { x=2; }; echo \"$x\"; (x=3); echo \"$x\"",
        "2\n2",
        "حالت POSIX همه تفاوت‌ها را حل نمی‌کند و برخی اسکریپت‌ها را می‌شکند؛ برای پوسته POSIX واقعی با `sh`/`dash` تست کنید.",
        "bash");

    add(688,
        "Bash Programmable Completion",
        "در این درس «Bash Programmable Completion» را بررسی می‌کنیم؛ ویژگی‌های پیشرفته Bash مانند nameref، آرایه انجمنی، coproc، process substitution، حالت POSIX و محدودسازی را بررسی می‌کند.",
        ["Bash Programmable Completion: `declare -n` ارجاع به متغیر دیگر می‌سازد، `${!name}` expansion غیرمستقیم است و `declare -A` آرایه انجمنی می‌سازد؛ آرایه‌های چندبعدی را می‌توان با کلیدهای مرکب شبیه‌سازی کرد.", "Bash Programmable Completion: `coproc` ارتباط دوطرفه با پردازه، `<( )` و `>( )` جایگزینی فایل موقت و `set -o posix` رفتار نزدیک‌تر به POSIX را فراهم می‌کند؛ حالت محدود `bash -r` برخی عملیات را ممنوع می‌کند.", "کاربرد عملی: nameref را برای توابع عمومی آرایه‌ای به کار ببرید، در coproc فایل‌توصیفگرها را مدیریت کنید و قبل از اتکا به ویژگی خاص Bash سازگاری محیط را بسنجید."],
        "complete -W 'alpha beta' demo; complete -p demo",
        "complete -W 'alpha beta' demo",
        "حالت POSIX همه تفاوت‌ها را حل نمی‌کند و برخی اسکریپت‌ها را می‌شکند؛ برای پوسته POSIX واقعی با `sh`/`dash` تست کنید.",
        "bash");

    add(689,
        "Restricted Shell",
        "در این درس «Restricted Shell» را بررسی می‌کنیم؛ ویژگی‌های پیشرفته Bash مانند nameref، آرایه انجمنی، coproc، process substitution، حالت POSIX و محدودسازی را بررسی می‌کند.",
        ["Restricted Shell: `declare -n` ارجاع به متغیر دیگر می‌سازد، `${!name}` expansion غیرمستقیم است و `declare -A` آرایه انجمنی می‌سازد؛ آرایه‌های چندبعدی را می‌توان با کلیدهای مرکب شبیه‌سازی کرد.", "Restricted Shell: `coproc` ارتباط دوطرفه با پردازه، `<( )` و `>( )` جایگزینی فایل موقت و `set -o posix` رفتار نزدیک‌تر به POSIX را فراهم می‌کند؛ حالت محدود `bash -r` برخی عملیات را ممنوع می‌کند.", "کاربرد عملی: nameref را برای توابع عمومی آرایه‌ای به کار ببرید، در coproc فایل‌توصیفگرها را مدیریت کنید و قبل از اتکا به ویژگی خاص Bash سازگاری محیط را بسنجید."],
        "printf '%s\\n' 'bash -r restricts cd, redirects, and paths'",
        "bash -r restricts cd, redirects, and paths",
        "حالت POSIX همه تفاوت‌ها را حل نمی‌کند و برخی اسکریپت‌ها را می‌شکند؛ برای پوسته POSIX واقعی با `sh`/`dash` تست کنید.",
        "bash");

    add(690,
        "Bash POSIX Mode",
        "در این درس «Bash POSIX Mode» را بررسی می‌کنیم؛ ویژگی‌های پیشرفته Bash مانند nameref، آرایه انجمنی، coproc، process substitution، حالت POSIX و محدودسازی را بررسی می‌کند.",
        ["Bash POSIX Mode: `declare -n` ارجاع به متغیر دیگر می‌سازد، `${!name}` expansion غیرمستقیم است و `declare -A` آرایه انجمنی می‌سازد؛ آرایه‌های چندبعدی را می‌توان با کلیدهای مرکب شبیه‌سازی کرد.", "Bash POSIX Mode: `coproc` ارتباط دوطرفه با پردازه، `<( )` و `>( )` جایگزینی فایل موقت و `set -o posix` رفتار نزدیک‌تر به POSIX را فراهم می‌کند؛ حالت محدود `bash -r` برخی عملیات را ممنوع می‌کند.", "کاربرد عملی: nameref را برای توابع عمومی آرایه‌ای به کار ببرید، در coproc فایل‌توصیفگرها را مدیریت کنید و قبل از اتکا به ویژگی خاص Bash سازگاری محیط را بسنجید."],
        "set -o posix; set -o | grep posix",
        "posix          \ton",
        "حالت POSIX همه تفاوت‌ها را حل نمی‌کند و برخی اسکریپت‌ها را می‌شکند؛ برای پوسته POSIX واقعی با `sh`/`dash` تست کنید.",
        "bash");

    add(691,
        "Compatibility Levels",
        "در این درس «Compatibility Levels» را بررسی می‌کنیم؛ ویژگی‌های پیشرفته Bash مانند nameref، آرایه انجمنی، coproc، process substitution، حالت POSIX و محدودسازی را بررسی می‌کند.",
        ["Compatibility Levels: `declare -n` ارجاع به متغیر دیگر می‌سازد، `${!name}` expansion غیرمستقیم است و `declare -A` آرایه انجمنی می‌سازد؛ آرایه‌های چندبعدی را می‌توان با کلیدهای مرکب شبیه‌سازی کرد.", "Compatibility Levels: `coproc` ارتباط دوطرفه با پردازه، `<( )` و `>( )` جایگزینی فایل موقت و `set -o posix` رفتار نزدیک‌تر به POSIX را فراهم می‌کند؛ حالت محدود `bash -r` برخی عملیات را ممنوع می‌کند.", "کاربرد عملی: nameref را برای توابع عمومی آرایه‌ای به کار ببرید، در coproc فایل‌توصیفگرها را مدیریت کنید و قبل از اتکا به ویژگی خاص Bash سازگاری محیط را بسنجید."],
        "printf 'BASH_COMPAT=%s\\n' \"${BASH_COMPAT:-default}\"",
        "BASH_COMPAT=default",
        "حالت POSIX همه تفاوت‌ها را حل نمی‌کند و برخی اسکریپت‌ها را می‌شکند؛ برای پوسته POSIX واقعی با `sh`/`dash` تست کنید.",
        "bash");

    add(692,
        "Bash Loadable Builtins",
        "در این درس «Bash Loadable Builtins» را بررسی می‌کنیم؛ ویژگی‌های پیشرفته Bash مانند nameref، آرایه انجمنی، coproc، process substitution، حالت POSIX و محدودسازی را بررسی می‌کند.",
        ["Bash Loadable Builtins: `declare -n` ارجاع به متغیر دیگر می‌سازد، `${!name}` expansion غیرمستقیم است و `declare -A` آرایه انجمنی می‌سازد؛ آرایه‌های چندبعدی را می‌توان با کلیدهای مرکب شبیه‌سازی کرد.", "Bash Loadable Builtins: `coproc` ارتباط دوطرفه با پردازه، `<( )` و `>( )` جایگزینی فایل موقت و `set -o posix` رفتار نزدیک‌تر به POSIX را فراهم می‌کند؛ حالت محدود `bash -r` برخی عملیات را ممنوع می‌کند.", "کاربرد عملی: nameref را برای توابع عمومی آرایه‌ای به کار ببرید، در coproc فایل‌توصیفگرها را مدیریت کنید و قبل از اتکا به ویژگی خاص Bash سازگاری محیط را بسنجید."],
        "enable -a | head -n 2",
        "enable .\nenable :",
        "حالت POSIX همه تفاوت‌ها را حل نمی‌کند و برخی اسکریپت‌ها را می‌شکند؛ برای پوسته POSIX واقعی با `sh`/`dash` تست کنید.",
        "bash");

    add(693,
        "Dynamic Loading of Builtins",
        "در این درس «Dynamic Loading of Builtins» را بررسی می‌کنیم؛ ویژگی‌های پیشرفته Bash مانند nameref، آرایه انجمنی، coproc، process substitution، حالت POSIX و محدودسازی را بررسی می‌کند.",
        ["Dynamic Loading of Builtins: `declare -n` ارجاع به متغیر دیگر می‌سازد، `${!name}` expansion غیرمستقیم است و `declare -A` آرایه انجمنی می‌سازد؛ آرایه‌های چندبعدی را می‌توان با کلیدهای مرکب شبیه‌سازی کرد.", "Dynamic Loading of Builtins: `coproc` ارتباط دوطرفه با پردازه، `<( )` و `>( )` جایگزینی فایل موقت و `set -o posix` رفتار نزدیک‌تر به POSIX را فراهم می‌کند؛ حالت محدود `bash -r` برخی عملیات را ممنوع می‌کند.", "کاربرد عملی: nameref را برای توابع عمومی آرایه‌ای به کار ببرید، در coproc فایل‌توصیفگرها را مدیریت کنید و قبل از اتکا به ویژگی خاص Bash سازگاری محیط را بسنجید."],
        "enable -f ./mybuiltin.so mybuiltin 2>/dev/null || echo 'module required'",
        "module required",
        "حالت POSIX همه تفاوت‌ها را حل نمی‌کند و برخی اسکریپت‌ها را می‌شکند؛ برای پوسته POSIX واقعی با `sh`/`dash` تست کنید.",
        "bash");

    add(694,
        "Bash Source Code and Runtime Model",
        "در این درس «Bash Source Code and Runtime Model» را بررسی می‌کنیم؛ ویژگی‌های پیشرفته Bash مانند nameref، آرایه انجمنی، coproc، process substitution، حالت POSIX و محدودسازی را بررسی می‌کند.",
        ["Bash Source Code and Runtime Model: `declare -n` ارجاع به متغیر دیگر می‌سازد، `${!name}` expansion غیرمستقیم است و `declare -A` آرایه انجمنی می‌سازد؛ آرایه‌های چندبعدی را می‌توان با کلیدهای مرکب شبیه‌سازی کرد.", "Bash Source Code and Runtime Model: `coproc` ارتباط دوطرفه با پردازه، `<( )` و `>( )` جایگزینی فایل موقت و `set -o posix` رفتار نزدیک‌تر به POSIX را فراهم می‌کند؛ حالت محدود `bash -r` برخی عملیات را ممنوع می‌کند.", "کاربرد عملی: nameref را برای توابع عمومی آرایه‌ای به کار ببرید، در coproc فایل‌توصیفگرها را مدیریت کنید و قبل از اتکا به ویژگی خاص Bash سازگاری محیط را بسنجید."],
        "printf 'Bash is an interpreter; source=%s\\n' \"${BASH_SOURCE[0]}\"",
        "Bash is an interpreter; source=./script.sh",
        "حالت POSIX همه تفاوت‌ها را حل نمی‌کند و برخی اسکریپت‌ها را می‌شکند؛ برای پوسته POSIX واقعی با `sh`/`dash` تست کنید.",
        "bash");

})();
