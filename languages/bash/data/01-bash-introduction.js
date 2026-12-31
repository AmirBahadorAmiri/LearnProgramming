(function () {
    const add = bashGroup("01. Bash Introduction");

    add(1,
        "What is Bash?",
        "در این درس «What is Bash?» را بررسی می‌کنیم؛ مفاهيم پایه‌ای Bash، نقش پوسته در سیستم‌عامل و جایگاه آن میان پوسته‌های یونیکس را روشن می‌کند.",
        ["What is Bash?: Bash یک تفسیرگر فرمان (command interpreter) است که دستورهای متنی را می‌خواند، تفسیر می‌کند و اجرا می‌سازد.", "What is Bash?: شناخت تفاوت پوسته تعاملی و غیرتعاملی و نیز تفاوت Bash با sh و zsh به انتخاب ابزار درست در هر محیط کمک می‌کند.", "کاربرد عملی: برای دیدن نسخه و مسیر Bash از `bash --version` و `command -v bash` استفاده کنید و اسکریپت‌ها را با shebang روشن بنویسید."],
        "bash --version | head -n 1",
        "GNU bash, version 5.2.21(1)-release (x86_64-pc-linux-gnu)",
        "Bash قدرتمند است اما استاندارد POSIX نیست؛ پیش از نوشتن اسکریپت قابل‌حمل، محیط اجرا را مشخص کنید.",
        "bash");

    add(2,
        "What is a Shell?",
        "در این درس «What is a Shell?» را بررسی می‌کنیم؛ مفاهيم پایه‌ای Bash، نقش پوسته در سیستم‌عامل و جایگاه آن میان پوسته‌های یونیکس را روشن می‌کند.",
        ["What is a Shell?: Bash یک تفسیرگر فرمان (command interpreter) است که دستورهای متنی را می‌خواند، تفسیر می‌کند و اجرا می‌سازد.", "What is a Shell?: شناخت تفاوت پوسته تعاملی و غیرتعاملی و نیز تفاوت Bash با sh و zsh به انتخاب ابزار درست در هر محیط کمک می‌کند.", "کاربرد عملی: برای دیدن نسخه و مسیر Bash از `bash --version` و `command -v bash` استفاده کنید و اسکریپت‌ها را با shebang روشن بنویسید."],
        "printf 'shell=%s\\n' \"$SHELL\"",
        "shell=/bin/bash",
        "Bash قدرتمند است اما استاندارد POSIX نیست؛ پیش از نوشتن اسکریپت قابل‌حمل، محیط اجرا را مشخص کنید.",
        "bash");

    add(3,
        "Bourne Again SHell",
        "در این درس «Bourne Again SHell» را بررسی می‌کنیم؛ مفاهيم پایه‌ای Bash، نقش پوسته در سیستم‌عامل و جایگاه آن میان پوسته‌های یونیکس را روشن می‌کند.",
        ["Bourne Again SHell: Bash یک تفسیرگر فرمان (command interpreter) است که دستورهای متنی را می‌خواند، تفسیر می‌کند و اجرا می‌سازد.", "Bourne Again SHell: شناخت تفاوت پوسته تعاملی و غیرتعاملی و نیز تفاوت Bash با sh و zsh به انتخاب ابزار درست در هر محیط کمک می‌کند.", "کاربرد عملی: برای دیدن نسخه و مسیر Bash از `bash --version` و `command -v bash` استفاده کنید و اسکریپت‌ها را با shebang روشن بنویسید."],
        "printf 'bash=%s\\n' \"$BASH\"",
        "bash=/usr/bin/bash",
        "Bash قدرتمند است اما استاندارد POSIX نیست؛ پیش از نوشتن اسکریپت قابل‌حمل، محیط اجرا را مشخص کنید.",
        "bash");

    add(4,
        "History of Unix Shells",
        "در این درس «History of Unix Shells» را بررسی می‌کنیم؛ مفاهيم پایه‌ای Bash، نقش پوسته در سیستم‌عامل و جایگاه آن میان پوسته‌های یونیکس را روشن می‌کند.",
        ["History of Unix Shells: Bash یک تفسیرگر فرمان (command interpreter) است که دستورهای متنی را می‌خواند، تفسیر می‌کند و اجرا می‌سازد.", "History of Unix Shells: شناخت تفاوت پوسته تعاملی و غیرتعاملی و نیز تفاوت Bash با sh و zsh به انتخاب ابزار درست در هر محیط کمک می‌کند.", "کاربرد عملی: برای دیدن نسخه و مسیر Bash از `bash --version` و `command -v bash` استفاده کنید و اسکریپت‌ها را با shebang روشن بنویسید."],
        "printf '%s\\n' 'sh (1979)' 'bash (1989)' 'zsh (1990)'",
        "sh (1979)\nbash (1989)\nzsh (1990)",
        "Bash قدرتمند است اما استاندارد POSIX نیست؛ پیش از نوشتن اسکریپت قابل‌حمل، محیط اجرا را مشخص کنید.",
        "bash");

    add(5,
        "Bash and sh",
        "در این درس «Bash and sh» را بررسی می‌کنیم؛ مفاهيم پایه‌ای Bash، نقش پوسته در سیستم‌عامل و جایگاه آن میان پوسته‌های یونیکس را روشن می‌کند.",
        ["Bash and sh: Bash یک تفسیرگر فرمان (command interpreter) است که دستورهای متنی را می‌خواند، تفسیر می‌کند و اجرا می‌سازد.", "Bash and sh: شناخت تفاوت پوسته تعاملی و غیرتعاملی و نیز تفاوت Bash با sh و zsh به انتخاب ابزار درست در هر محیط کمک می‌کند.", "کاربرد عملی: برای دیدن نسخه و مسیر Bash از `bash --version` و `command -v bash` استفاده کنید و اسکریپت‌ها را با shebang روشن بنویسید."],
        "bash --version | head -n 1\nreadlink -f /bin/sh",
        "GNU bash, version 5.2.21(1)-release (x86_64-pc-linux-gnu)\n/usr/bin/dash",
        "Bash قدرتمند است اما استاندارد POSIX نیست؛ پیش از نوشتن اسکریپت قابل‌حمل، محیط اجرا را مشخص کنید.",
        "bash");

    add(6,
        "Bash and POSIX",
        "در این درس «Bash and POSIX» را بررسی می‌کنیم؛ مفاهيم پایه‌ای Bash، نقش پوسته در سیستم‌عامل و جایگاه آن میان پوسته‌های یونیکس را روشن می‌کند.",
        ["Bash and POSIX: Bash یک تفسیرگر فرمان (command interpreter) است که دستورهای متنی را می‌خواند، تفسیر می‌کند و اجرا می‌سازد.", "Bash and POSIX: شناخت تفاوت پوسته تعاملی و غیرتعاملی و نیز تفاوت Bash با sh و zsh به انتخاب ابزار درست در هر محیط کمک می‌کند.", "کاربرد عملی: برای دیدن نسخه و مسیر Bash از `bash --version` و `command -v bash` استفاده کنید و اسکریپت‌ها را با shebang روشن بنویسید."],
        "set -o | grep posix",
        "posix          \toff",
        "Bash قدرتمند است اما استاندارد POSIX نیست؛ پیش از نوشتن اسکریپت قابل‌حمل، محیط اجرا را مشخص کنید.",
        "bash");

    add(7,
        "Bash vs Zsh",
        "در این درس «Bash vs Zsh» را بررسی می‌کنیم؛ مفاهيم پایه‌ای Bash، نقش پوسته در سیستم‌عامل و جایگاه آن میان پوسته‌های یونیکس را روشن می‌کند.",
        ["Bash vs Zsh: Bash یک تفسیرگر فرمان (command interpreter) است که دستورهای متنی را می‌خواند، تفسیر می‌کند و اجرا می‌سازد.", "Bash vs Zsh: شناخت تفاوت پوسته تعاملی و غیرتعاملی و نیز تفاوت Bash با sh و zsh به انتخاب ابزار درست در هر محیط کمک می‌کند.", "کاربرد عملی: برای دیدن نسخه و مسیر Bash از `bash --version` و `command -v bash` استفاده کنید و اسکریپت‌ها را با shebang روشن بنویسید."],
        "command -v zsh >/dev/null && zsh --version || echo 'zsh not installed'",
        "zsh not installed",
        "Bash قدرتمند است اما استاندارد POSIX نیست؛ پیش از نوشتن اسکریپت قابل‌حمل، محیط اجرا را مشخص کنید.",
        "bash");

    add(8,
        "Bash vs Fish",
        "در این درس «Bash vs Fish» را بررسی می‌کنیم؛ مفاهيم پایه‌ای Bash، نقش پوسته در سیستم‌عامل و جایگاه آن میان پوسته‌های یونیکس را روشن می‌کند.",
        ["Bash vs Fish: Bash یک تفسیرگر فرمان (command interpreter) است که دستورهای متنی را می‌خواند، تفسیر می‌کند و اجرا می‌سازد.", "Bash vs Fish: شناخت تفاوت پوسته تعاملی و غیرتعاملی و نیز تفاوت Bash با sh و zsh به انتخاب ابزار درست در هر محیط کمک می‌کند.", "کاربرد عملی: برای دیدن نسخه و مسیر Bash از `bash --version` و `command -v bash` استفاده کنید و اسکریپت‌ها را با shebang روشن بنویسید."],
        "command -v fish >/dev/null && fish --version || echo 'fish not installed'",
        "fish not installed",
        "Bash قدرتمند است اما استاندارد POSIX نیست؛ پیش از نوشتن اسکریپت قابل‌حمل، محیط اجرا را مشخص کنید.",
        "bash");

    add(9,
        "Command Interpreter",
        "در این درس «Command Interpreter» را بررسی می‌کنیم؛ مفاهيم پایه‌ای Bash، نقش پوسته در سیستم‌عامل و جایگاه آن میان پوسته‌های یونیکس را روشن می‌کند.",
        ["Command Interpreter: Bash یک تفسیرگر فرمان (command interpreter) است که دستورهای متنی را می‌خواند، تفسیر می‌کند و اجرا می‌سازد.", "Command Interpreter: شناخت تفاوت پوسته تعاملی و غیرتعاملی و نیز تفاوت Bash با sh و zsh به انتخاب ابزار درست در هر محیط کمک می‌کند.", "کاربرد عملی: برای دیدن نسخه و مسیر Bash از `bash --version` و `command -v bash` استفاده کنید و اسکریپت‌ها را با shebang روشن بنویسید."],
        "type -a echo",
        "echo is a shell builtin\necho is /usr/bin/echo",
        "Bash قدرتمند است اما استاندارد POSIX نیست؛ پیش از نوشتن اسکریپت قابل‌حمل، محیط اجرا را مشخص کنید.",
        "bash");

    add(10,
        "Shell Scripting",
        "در این درس «Shell Scripting» را بررسی می‌کنیم؛ مفاهيم پایه‌ای Bash، نقش پوسته در سیستم‌عامل و جایگاه آن میان پوسته‌های یونیکس را روشن می‌کند.",
        ["Shell Scripting: Bash یک تفسیرگر فرمان (command interpreter) است که دستورهای متنی را می‌خواند، تفسیر می‌کند و اجرا می‌سازد.", "Shell Scripting: شناخت تفاوت پوسته تعاملی و غیرتعاملی و نیز تفاوت Bash با sh و zsh به انتخاب ابزار درست در هر محیط کمک می‌کند.", "کاربرد عملی: برای دیدن نسخه و مسیر Bash از `bash --version` و `command -v bash` استفاده کنید و اسکریپت‌ها را با shebang روشن بنویسید."],
        "cat <<'EOF'\n#!/usr/bin/env bash\necho 'hello from a script'\nEOF",
        "#!/usr/bin/env bash\necho 'hello from a script'",
        "Bash قدرتمند است اما استاندارد POSIX نیست؛ پیش از نوشتن اسکریپت قابل‌حمل، محیط اجرا را مشخص کنید.",
        "bash");

    add(11,
        "Interactive and Non-Interactive Shells",
        "در این درس «Interactive and Non-Interactive Shells» را بررسی می‌کنیم؛ مفاهيم پایه‌ای Bash، نقش پوسته در سیستم‌عامل و جایگاه آن میان پوسته‌های یونیکس را روشن می‌کند.",
        ["Interactive and Non-Interactive Shells: Bash یک تفسیرگر فرمان (command interpreter) است که دستورهای متنی را می‌خواند، تفسیر می‌کند و اجرا می‌سازد.", "Interactive and Non-Interactive Shells: شناخت تفاوت پوسته تعاملی و غیرتعاملی و نیز تفاوت Bash با sh و zsh به انتخاب ابزار درست در هر محیط کمک می‌کند.", "کاربرد عملی: برای دیدن نسخه و مسیر Bash از `bash --version` و `command -v bash` استفاده کنید و اسکریپت‌ها را با shebang روشن بنویسید."],
        "case $- in\n  *i*) echo interactive ;;\n  *)   echo non-interactive ;;\nesac",
        "non-interactive",
        "Bash قدرتمند است اما استاندارد POSIX نیست؛ پیش از نوشتن اسکریپت قابل‌حمل، محیط اجرا را مشخص کنید.",
        "bash");

    add(12,
        "Common Uses of Bash",
        "در این درس «Common Uses of Bash» را بررسی می‌کنیم؛ مفاهيم پایه‌ای Bash، نقش پوسته در سیستم‌عامل و جایگاه آن میان پوسته‌های یونیکس را روشن می‌کند.",
        ["Common Uses of Bash: Bash یک تفسیرگر فرمان (command interpreter) است که دستورهای متنی را می‌خواند، تفسیر می‌کند و اجرا می‌سازد.", "Common Uses of Bash: شناخت تفاوت پوسته تعاملی و غیرتعاملی و نیز تفاوت Bash با sh و zsh به انتخاب ابزار درست در هر محیط کمک می‌کند.", "کاربرد عملی: برای دیدن نسخه و مسیر Bash از `bash --version` و `command -v bash` استفاده کنید و اسکریپت‌ها را با shebang روشن بنویسید."],
        "printf '%s\\n' 'automation' 'file management' 'deployment'",
        "automation\nfile management\ndeployment",
        "Bash قدرتمند است اما استاندارد POSIX نیست؛ پیش از نوشتن اسکریپت قابل‌حمل، محیط اجرا را مشخص کنید.",
        "bash");

    add(13,
        "Bash Features",
        "در این درس «Bash Features» را بررسی می‌کنیم؛ مفاهيم پایه‌ای Bash، نقش پوسته در سیستم‌عامل و جایگاه آن میان پوسته‌های یونیکس را روشن می‌کند.",
        ["Bash Features: Bash یک تفسیرگر فرمان (command interpreter) است که دستورهای متنی را می‌خواند، تفسیر می‌کند و اجرا می‌سازد.", "Bash Features: شناخت تفاوت پوسته تعاملی و غیرتعاملی و نیز تفاوت Bash با sh و zsh به انتخاب ابزار درست در هر محیط کمک می‌کند.", "کاربرد عملی: برای دیدن نسخه و مسیر Bash از `bash --version` و `command -v bash` استفاده کنید و اسکریپت‌ها را با shebang روشن بنویسید."],
        "arr=(a b c)\nprintf 'arrays=%s braces=%s\\n' \"${#arr[@]}\" \"$((2 ** 8))\"",
        "arrays=3 braces=256",
        "Bash قدرتمند است اما استاندارد POSIX نیست؛ پیش از نوشتن اسکریپت قابل‌حمل، محیط اجرا را مشخص کنید.",
        "bash");

    add(14,
        "Bash Limitations",
        "در این درس «Bash Limitations» را بررسی می‌کنیم؛ مفاهيم پایه‌ای Bash، نقش پوسته در سیستم‌عامل و جایگاه آن میان پوسته‌های یونیکس را روشن می‌کند.",
        ["Bash Limitations: Bash یک تفسیرگر فرمان (command interpreter) است که دستورهای متنی را می‌خواند، تفسیر می‌کند و اجرا می‌سازد.", "Bash Limitations: شناخت تفاوت پوسته تعاملی و غیرتعاملی و نیز تفاوت Bash با sh و zsh به انتخاب ابزار درست در هر محیط کمک می‌کند.", "کاربرد عملی: برای دیدن نسخه و مسیر Bash از `bash --version` و `command -v bash` استفاده کنید و اسکریپت‌ها را با shebang روشن بنویسید."],
        "printf '7 / 2 = %s\\n' \"$((7 / 2))\"",
        "7 / 2 = 3",
        "Bash قدرتمند است اما استاندارد POSIX نیست؛ پیش از نوشتن اسکریپت قابل‌حمل، محیط اجرا را مشخص کنید.",
        "bash");

    add(15,
        "Bash Ecosystem",
        "در این درس «Bash Ecosystem» را بررسی می‌کنیم؛ مفاهيم پایه‌ای Bash، نقش پوسته در سیستم‌عامل و جایگاه آن میان پوسته‌های یونیکس را روشن می‌کند.",
        ["Bash Ecosystem: Bash یک تفسیرگر فرمان (command interpreter) است که دستورهای متنی را می‌خواند، تفسیر می‌کند و اجرا می‌سازد.", "Bash Ecosystem: شناخت تفاوت پوسته تعاملی و غیرتعاملی و نیز تفاوت Bash با sh و zsh به انتخاب ابزار درست در هر محیط کمک می‌کند.", "کاربرد عملی: برای دیدن نسخه و مسیر Bash از `bash --version` و `command -v bash` استفاده کنید و اسکریپت‌ها را با shebang روشن بنویسید."],
        "printf '%s\\n' 'GNU coreutils' awk sed grep",
        "GNU coreutils\nawk\nsed\ngrep",
        "Bash قدرتمند است اما استاندارد POSIX نیست؛ پیش از نوشتن اسکریپت قابل‌حمل، محیط اجرا را مشخص کنید.",
        "bash");

})();
