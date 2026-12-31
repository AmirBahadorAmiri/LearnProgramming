(function () {
    const add = bashGroup("48. Exercises, Challenges and Learning Resources");

    add(829,
        "Bash Installation Exercises",
        "در این درس «Bash Installation Exercises» را بررسی می‌کنیم؛ تمرین‌ها، چالش‌ها، آزمون و منابع رسمی یادگیری Bash را برای تثبیت مهارت معرفی می‌کند.",
        ["Bash Installation Exercises: تمرین‌های نصب، ناوبری، مدیریت فایل، نقل‌قول، متغیرها، آرایه‌ها، شرط‌ها، حلقه‌ها، توابع، پردازش متن و شبکه مهارت‌ها را مرحله‌به‌مرحله می‌سازند.", "Bash Installation Exercises: منابع مرجع شامل GNU Bash Reference Manual، ShellCheck Wiki، Bats-core، GNU Coreutils Manual، POSIX Shell Command Language و راهنماهای سبک هستند.", "کاربرد عملی: هر تمرین را با یک اسکریپت قابل‌اجرا و تست کوچک انجام دهید، خروجی خطا را با ShellCheck بررسی کنید و برای مطالعه مرجع، بخش مرتبط با دستور را در man و info بخوانید."],
        "bash --version | awk 'NR==1 {print $4}'",
        "5.2.21(1)-release",
        "یادگیری خط فرمان با تایپ و آزمایش واقعی تثبیت می‌شود؛ در محیط واقعی ابتدا در پوشه موقت تمرین کنید و دستورهای مخرب را با دقت بررسی نمایید.",
        "bash");

    add(830,
        "Terminal Navigation Exercises",
        "در این درس «Terminal Navigation Exercises» را بررسی می‌کنیم؛ تمرین‌ها، چالش‌ها، آزمون و منابع رسمی یادگیری Bash را برای تثبیت مهارت معرفی می‌کند.",
        ["Terminal Navigation Exercises: تمرین‌های نصب، ناوبری، مدیریت فایل، نقل‌قول، متغیرها، آرایه‌ها، شرط‌ها، حلقه‌ها، توابع، پردازش متن و شبکه مهارت‌ها را مرحله‌به‌مرحله می‌سازند.", "Terminal Navigation Exercises: منابع مرجع شامل GNU Bash Reference Manual، ShellCheck Wiki، Bats-core، GNU Coreutils Manual، POSIX Shell Command Language و راهنماهای سبک هستند.", "کاربرد عملی: هر تمرین را با یک اسکریپت قابل‌اجرا و تست کوچک انجام دهید، خروجی خطا را با ShellCheck بررسی کنید و برای مطالعه مرجع، بخش مرتبط با دستور را در man و info بخوانید."],
        "cd /tmp && pwd && cd - >/dev/null",
        "/tmp",
        "یادگیری خط فرمان با تایپ و آزمایش واقعی تثبیت می‌شود؛ در محیط واقعی ابتدا در پوشه موقت تمرین کنید و دستورهای مخرب را با دقت بررسی نمایید.",
        "bash");

    add(831,
        "Basic Command Exercises",
        "در این درس «Basic Command Exercises» را بررسی می‌کنیم؛ تمرین‌ها، چالش‌ها، آزمون و منابع رسمی یادگیری Bash را برای تثبیت مهارت معرفی می‌کند.",
        ["Basic Command Exercises: تمرین‌های نصب، ناوبری، مدیریت فایل، نقل‌قول، متغیرها، آرایه‌ها، شرط‌ها، حلقه‌ها، توابع، پردازش متن و شبکه مهارت‌ها را مرحله‌به‌مرحله می‌سازند.", "Basic Command Exercises: منابع مرجع شامل GNU Bash Reference Manual، ShellCheck Wiki، Bats-core، GNU Coreutils Manual، POSIX Shell Command Language و راهنماهای سبک هستند.", "کاربرد عملی: هر تمرین را با یک اسکریپت قابل‌اجرا و تست کوچک انجام دهید، خروجی خطا را با ShellCheck بررسی کنید و برای مطالعه مرجع، بخش مرتبط با دستور را در man و info بخوانید."],
        "uname -s; whoami",
        "Linux\nali",
        "یادگیری خط فرمان با تایپ و آزمایش واقعی تثبیت می‌شود؛ در محیط واقعی ابتدا در پوشه موقت تمرین کنید و دستورهای مخرب را با دقت بررسی نمایید.",
        "bash");

    add(832,
        "File Management Exercises",
        "در این درس «File Management Exercises» را بررسی می‌کنیم؛ تمرین‌ها، چالش‌ها، آزمون و منابع رسمی یادگیری Bash را برای تثبیت مهارت معرفی می‌کند.",
        ["File Management Exercises: تمرین‌های نصب، ناوبری، مدیریت فایل، نقل‌قول، متغیرها، آرایه‌ها، شرط‌ها، حلقه‌ها، توابع، پردازش متن و شبکه مهارت‌ها را مرحله‌به‌مرحله می‌سازند.", "File Management Exercises: منابع مرجع شامل GNU Bash Reference Manual، ShellCheck Wiki، Bats-core، GNU Coreutils Manual، POSIX Shell Command Language و راهنماهای سبک هستند.", "کاربرد عملی: هر تمرین را با یک اسکریپت قابل‌اجرا و تست کوچک انجام دهید، خروجی خطا را با ShellCheck بررسی کنید و برای مطالعه مرجع، بخش مرتبط با دستور را در man و info بخوانید."],
        "tmp=$(mktemp -d); touch \"$tmp/a\"; cp \"$tmp/a\" \"$tmp/b\"; mv \"$tmp/b\" \"$tmp/c\"; ls \"$tmp\"; rm -r \"$tmp\"",
        "a\nc",
        "یادگیری خط فرمان با تایپ و آزمایش واقعی تثبیت می‌شود؛ در محیط واقعی ابتدا در پوشه موقت تمرین کنید و دستورهای مخرب را با دقت بررسی نمایید.",
        "bash");

    add(833,
        "Quoting Exercises",
        "در این درس «Quoting Exercises» را بررسی می‌کنیم؛ تمرین‌ها، چالش‌ها، آزمون و منابع رسمی یادگیری Bash را برای تثبیت مهارت معرفی می‌کند.",
        ["Quoting Exercises: تمرین‌های نصب، ناوبری، مدیریت فایل، نقل‌قول، متغیرها، آرایه‌ها، شرط‌ها، حلقه‌ها، توابع، پردازش متن و شبکه مهارت‌ها را مرحله‌به‌مرحله می‌سازند.", "Quoting Exercises: منابع مرجع شامل GNU Bash Reference Manual، ShellCheck Wiki، Bats-core، GNU Coreutils Manual، POSIX Shell Command Language و راهنماهای سبک هستند.", "کاربرد عملی: هر تمرین را با یک اسکریپت قابل‌اجرا و تست کوچک انجام دهید، خروجی خطا را با ShellCheck بررسی کنید و برای مطالعه مرجع، بخش مرتبط با دستور را در man و info بخوانید."],
        "name='a b'; printf '<%s>\\n' \"$name\"",
        "<a b>",
        "یادگیری خط فرمان با تایپ و آزمایش واقعی تثبیت می‌شود؛ در محیط واقعی ابتدا در پوشه موقت تمرین کنید و دستورهای مخرب را با دقت بررسی نمایید.",
        "bash");

    add(834,
        "Variables and Expansion Exercises",
        "در این درس «Variables and Expansion Exercises» را بررسی می‌کنیم؛ تمرین‌ها، چالش‌ها، آزمون و منابع رسمی یادگیری Bash را برای تثبیت مهارت معرفی می‌کند.",
        ["Variables and Expansion Exercises: تمرین‌های نصب، ناوبری، مدیریت فایل، نقل‌قول، متغیرها، آرایه‌ها، شرط‌ها، حلقه‌ها، توابع، پردازش متن و شبکه مهارت‌ها را مرحله‌به‌مرحله می‌سازند.", "Variables and Expansion Exercises: منابع مرجع شامل GNU Bash Reference Manual، ShellCheck Wiki، Bats-core، GNU Coreutils Manual، POSIX Shell Command Language و راهنماهای سبک هستند.", "کاربرد عملی: هر تمرین را با یک اسکریپت قابل‌اجرا و تست کوچک انجام دهید، خروجی خطا را با ShellCheck بررسی کنید و برای مطالعه مرجع، بخش مرتبط با دستور را در man و info بخوانید."],
        "unset title; printf '%s %s\\n' \"${title:-untitled}\" \"${#title:-8}\"",
        "untitled 8",
        "یادگیری خط فرمان با تایپ و آزمایش واقعی تثبیت می‌شود؛ در محیط واقعی ابتدا در پوشه موقت تمرین کنید و دستورهای مخرب را با دقت بررسی نمایید.",
        "bash");

    add(835,
        "String Manipulation Exercises",
        "در این درس «String Manipulation Exercises» را بررسی می‌کنیم؛ تمرین‌ها، چالش‌ها، آزمون و منابع رسمی یادگیری Bash را برای تثبیت مهارت معرفی می‌کند.",
        ["String Manipulation Exercises: تمرین‌های نصب، ناوبری، مدیریت فایل، نقل‌قول، متغیرها، آرایه‌ها، شرط‌ها، حلقه‌ها، توابع، پردازش متن و شبکه مهارت‌ها را مرحله‌به‌مرحله می‌سازند.", "String Manipulation Exercises: منابع مرجع شامل GNU Bash Reference Manual، ShellCheck Wiki، Bats-core، GNU Coreutils Manual، POSIX Shell Command Language و راهنماهای سبک هستند.", "کاربرد عملی: هر تمرین را با یک اسکریپت قابل‌اجرا و تست کوچک انجام دهید، خروجی خطا را با ShellCheck بررسی کنید و برای مطالعه مرجع، بخش مرتبط با دستور را در man و info بخوانید."],
        "s='bash scripting'; printf '%s\\n' \"${s^^}\"; printf '%s\\n' \"${s/scripting/rules}\"",
        "BASH SCRIPTING\nbash rules",
        "یادگیری خط فرمان با تایپ و آزمایش واقعی تثبیت می‌شود؛ در محیط واقعی ابتدا در پوشه موقت تمرین کنید و دستورهای مخرب را با دقت بررسی نمایید.",
        "bash");

    add(836,
        "Arithmetic Exercises",
        "در این درس «Arithmetic Exercises» را بررسی می‌کنیم؛ تمرین‌ها، چالش‌ها، آزمون و منابع رسمی یادگیری Bash را برای تثبیت مهارت معرفی می‌کند.",
        ["Arithmetic Exercises: تمرین‌های نصب، ناوبری، مدیریت فایل، نقل‌قول، متغیرها، آرایه‌ها، شرط‌ها، حلقه‌ها، توابع، پردازش متن و شبکه مهارت‌ها را مرحله‌به‌مرحله می‌سازند.", "Arithmetic Exercises: منابع مرجع شامل GNU Bash Reference Manual، ShellCheck Wiki، Bats-core، GNU Coreutils Manual، POSIX Shell Command Language و راهنماهای سبک هستند.", "کاربرد عملی: هر تمرین را با یک اسکریپت قابل‌اجرا و تست کوچک انجام دهید، خروجی خطا را با ShellCheck بررسی کنید و برای مطالعه مرجع، بخش مرتبط با دستور را در man و info بخوانید."],
        "sum=0; for n in 1 2 3 4 5; do ((sum+=n)); done; echo \"$sum\"",
        "15",
        "یادگیری خط فرمان با تایپ و آزمایش واقعی تثبیت می‌شود؛ در محیط واقعی ابتدا در پوشه موقت تمرین کنید و دستورهای مخرب را با دقت بررسی نمایید.",
        "bash");

    add(837,
        "Array Exercises",
        "در این درس «Array Exercises» را بررسی می‌کنیم؛ تمرین‌ها، چالش‌ها، آزمون و منابع رسمی یادگیری Bash را برای تثبیت مهارت معرفی می‌کند.",
        ["Array Exercises: تمرین‌های نصب، ناوبری، مدیریت فایل، نقل‌قول، متغیرها، آرایه‌ها، شرط‌ها، حلقه‌ها، توابع، پردازش متن و شبکه مهارت‌ها را مرحله‌به‌مرحله می‌سازند.", "Array Exercises: منابع مرجع شامل GNU Bash Reference Manual، ShellCheck Wiki، Bats-core، GNU Coreutils Manual، POSIX Shell Command Language و راهنماهای سبک هستند.", "کاربرد عملی: هر تمرین را با یک اسکریپت قابل‌اجرا و تست کوچک انجام دهید، خروجی خطا را با ShellCheck بررسی کنید و برای مطالعه مرجع، بخش مرتبط با دستور را در man و info بخوانید."],
        "arr=(2 4 6); sum=0; for n in \"${arr[@]}\"; do ((sum+=n)); done; echo \"$sum\"",
        "12",
        "یادگیری خط فرمان با تایپ و آزمایش واقعی تثبیت می‌شود؛ در محیط واقعی ابتدا در پوشه موقت تمرین کنید و دستورهای مخرب را با دقت بررسی نمایید.",
        "bash");

    add(838,
        "Input and Output Exercises",
        "در این درس «Input and Output Exercises» را بررسی می‌کنیم؛ تمرین‌ها، چالش‌ها، آزمون و منابع رسمی یادگیری Bash را برای تثبیت مهارت معرفی می‌کند.",
        ["Input and Output Exercises: تمرین‌های نصب، ناوبری، مدیریت فایل، نقل‌قول، متغیرها، آرایه‌ها، شرط‌ها، حلقه‌ها، توابع، پردازش متن و شبکه مهارت‌ها را مرحله‌به‌مرحله می‌سازند.", "Input and Output Exercises: منابع مرجع شامل GNU Bash Reference Manual، ShellCheck Wiki، Bats-core، GNU Coreutils Manual، POSIX Shell Command Language و راهنماهای سبک هستند.", "کاربرد عملی: هر تمرین را با یک اسکریپت قابل‌اجرا و تست کوچک انجام دهید، خروجی خطا را با ShellCheck بررسی کنید و برای مطالعه مرجع، بخش مرتبط با دستور را در man و info بخوانید."],
        "read -r name <<< 'Bash'; printf 'hello %s\\n' \"$name\"",
        "hello Bash",
        "یادگیری خط فرمان با تایپ و آزمایش واقعی تثبیت می‌شود؛ در محیط واقعی ابتدا در پوشه موقت تمرین کنید و دستورهای مخرب را با دقت بررسی نمایید.",
        "bash");

    add(839,
        "Redirection and Pipeline Exercises",
        "در این درس «Redirection and Pipeline Exercises» را بررسی می‌کنیم؛ تمرین‌ها، چالش‌ها، آزمون و منابع رسمی یادگیری Bash را برای تثبیت مهارت معرفی می‌کند.",
        ["Redirection and Pipeline Exercises: تمرین‌های نصب، ناوبری، مدیریت فایل، نقل‌قول، متغیرها، آرایه‌ها، شرط‌ها، حلقه‌ها، توابع، پردازش متن و شبکه مهارت‌ها را مرحله‌به‌مرحله می‌سازند.", "Redirection and Pipeline Exercises: منابع مرجع شامل GNU Bash Reference Manual، ShellCheck Wiki، Bats-core، GNU Coreutils Manual، POSIX Shell Command Language و راهنماهای سبک هستند.", "کاربرد عملی: هر تمرین را با یک اسکریپت قابل‌اجرا و تست کوچک انجام دهید، خروجی خطا را با ShellCheck بررسی کنید و برای مطالعه مرجع، بخش مرتبط با دستور را در man و info بخوانید."],
        "printf 'b\\na\\nb\\n' | sort | uniq -c",
        "      1 a\n      2 b",
        "یادگیری خط فرمان با تایپ و آزمایش واقعی تثبیت می‌شود؛ در محیط واقعی ابتدا در پوشه موقت تمرین کنید و دستورهای مخرب را با دقت بررسی نمایید.",
        "bash");

    add(840,
        "Conditional Exercises",
        "در این درس «Conditional Exercises» را بررسی می‌کنیم؛ تمرین‌ها، چالش‌ها، آزمون و منابع رسمی یادگیری Bash را برای تثبیت مهارت معرفی می‌کند.",
        ["Conditional Exercises: تمرین‌های نصب، ناوبری، مدیریت فایل، نقل‌قول، متغیرها، آرایه‌ها، شرط‌ها، حلقه‌ها، توابع، پردازش متن و شبکه مهارت‌ها را مرحله‌به‌مرحله می‌سازند.", "Conditional Exercises: منابع مرجع شامل GNU Bash Reference Manual، ShellCheck Wiki، Bats-core، GNU Coreutils Manual، POSIX Shell Command Language و راهنماهای سبک هستند.", "کاربرد عملی: هر تمرین را با یک اسکریپت قابل‌اجرا و تست کوچک انجام دهید، خروجی خطا را با ShellCheck بررسی کنید و برای مطالعه مرجع، بخش مرتبط با دستور را در man و info بخوانید."],
        "tmp=$(mktemp); if [ -f \"$tmp\" ]; then echo regular; fi; rm \"$tmp\"",
        "regular",
        "یادگیری خط فرمان با تایپ و آزمایش واقعی تثبیت می‌شود؛ در محیط واقعی ابتدا در پوشه موقت تمرین کنید و دستورهای مخرب را با دقت بررسی نمایید.",
        "bash");

    add(841,
        "Loop Exercises",
        "در این درس «Loop Exercises» را بررسی می‌کنیم؛ تمرین‌ها، چالش‌ها، آزمون و منابع رسمی یادگیری Bash را برای تثبیت مهارت معرفی می‌کند.",
        ["Loop Exercises: تمرین‌های نصب، ناوبری، مدیریت فایل، نقل‌قول، متغیرها، آرایه‌ها، شرط‌ها، حلقه‌ها، توابع، پردازش متن و شبکه مهارت‌ها را مرحله‌به‌مرحله می‌سازند.", "Loop Exercises: منابع مرجع شامل GNU Bash Reference Manual، ShellCheck Wiki، Bats-core، GNU Coreutils Manual، POSIX Shell Command Language و راهنماهای سبک هستند.", "کاربرد عملی: هر تمرین را با یک اسکریپت قابل‌اجرا و تست کوچک انجام دهید، خروجی خطا را با ShellCheck بررسی کنید و برای مطالعه مرجع، بخش مرتبط با دستور را در man و info بخوانید."],
        "total=0; for n in {1..4}; do ((total+=n)); done; echo \"$total\"",
        "10",
        "یادگیری خط فرمان با تایپ و آزمایش واقعی تثبیت می‌شود؛ در محیط واقعی ابتدا در پوشه موقت تمرین کنید و دستورهای مخرب را با دقت بررسی نمایید.",
        "bash");

    add(842,
        "Function Exercises",
        "در این درس «Function Exercises» را بررسی می‌کنیم؛ تمرین‌ها، چالش‌ها، آزمون و منابع رسمی یادگیری Bash را برای تثبیت مهارت معرفی می‌کند.",
        ["Function Exercises: تمرین‌های نصب، ناوبری، مدیریت فایل، نقل‌قول، متغیرها، آرایه‌ها، شرط‌ها، حلقه‌ها، توابع، پردازش متن و شبکه مهارت‌ها را مرحله‌به‌مرحله می‌سازند.", "Function Exercises: منابع مرجع شامل GNU Bash Reference Manual، ShellCheck Wiki، Bats-core، GNU Coreutils Manual، POSIX Shell Command Language و راهنماهای سبک هستند.", "کاربرد عملی: هر تمرین را با یک اسکریپت قابل‌اجرا و تست کوچک انجام دهید، خروجی خطا را با ShellCheck بررسی کنید و برای مطالعه مرجع، بخش مرتبط با دستور را در man و info بخوانید."],
        "sq() { echo $(( $1 * $1 )); }; echo \"$(sq 7)\"",
        "49",
        "یادگیری خط فرمان با تایپ و آزمایش واقعی تثبیت می‌شود؛ در محیط واقعی ابتدا در پوشه موقت تمرین کنید و دستورهای مخرب را با دقت بررسی نمایید.",
        "bash");

    add(843,
        "Argument Parsing Exercises",
        "در این درس «Argument Parsing Exercises» را بررسی می‌کنیم؛ تمرین‌ها، چالش‌ها، آزمون و منابع رسمی یادگیری Bash را برای تثبیت مهارت معرفی می‌کند.",
        ["Argument Parsing Exercises: تمرین‌های نصب، ناوبری، مدیریت فایل، نقل‌قول، متغیرها، آرایه‌ها، شرط‌ها، حلقه‌ها، توابع، پردازش متن و شبکه مهارت‌ها را مرحله‌به‌مرحله می‌سازند.", "Argument Parsing Exercises: منابع مرجع شامل GNU Bash Reference Manual، ShellCheck Wiki، Bats-core، GNU Coreutils Manual، POSIX Shell Command Language و راهنماهای سبک هستند.", "کاربرد عملی: هر تمرین را با یک اسکریپت قابل‌اجرا و تست کوچک انجام دهید، خروجی خطا را با ShellCheck بررسی کنید و برای مطالعه مرجع، بخش مرتبط با دستور را در man و info بخوانید."],
        "set -- -n ali; while getopts ':n:' o; do case $o in n) name=$OPTARG ;; esac; done; echo \"$name\"",
        "ali",
        "یادگیری خط فرمان با تایپ و آزمایش واقعی تثبیت می‌شود؛ در محیط واقعی ابتدا در پوشه موقت تمرین کنید و دستورهای مخرب را با دقت بررسی نمایید.",
        "bash");

    add(844,
        "Error Handling Exercises",
        "در این درس «Error Handling Exercises» را بررسی می‌کنیم؛ تمرین‌ها، چالش‌ها، آزمون و منابع رسمی یادگیری Bash را برای تثبیت مهارت معرفی می‌کند.",
        ["Error Handling Exercises: تمرین‌های نصب، ناوبری، مدیریت فایل، نقل‌قول، متغیرها، آرایه‌ها، شرط‌ها، حلقه‌ها، توابع، پردازش متن و شبکه مهارت‌ها را مرحله‌به‌مرحله می‌سازند.", "Error Handling Exercises: منابع مرجع شامل GNU Bash Reference Manual، ShellCheck Wiki، Bats-core، GNU Coreutils Manual، POSIX Shell Command Language و راهنماهای سبک هستند.", "کاربرد عملی: هر تمرین را با یک اسکریپت قابل‌اجرا و تست کوچک انجام دهید، خروجی خطا را با ShellCheck بررسی کنید و برای مطالعه مرجع، بخش مرتبط با دستور را در man و info بخوانید."],
        "set -Eeuo pipefail; trap 'echo cleanup' EXIT; false || echo handled",
        "handled\ncleanup",
        "یادگیری خط فرمان با تایپ و آزمایش واقعی تثبیت می‌شود؛ در محیط واقعی ابتدا در پوشه موقت تمرین کنید و دستورهای مخرب را با دقت بررسی نمایید.",
        "bash");

    add(845,
        "Text Processing Exercises",
        "در این درس «Text Processing Exercises» را بررسی می‌کنیم؛ تمرین‌ها، چالش‌ها، آزمون و منابع رسمی یادگیری Bash را برای تثبیت مهارت معرفی می‌کند.",
        ["Text Processing Exercises: تمرین‌های نصب، ناوبری، مدیریت فایل، نقل‌قول، متغیرها، آرایه‌ها، شرط‌ها، حلقه‌ها، توابع، پردازش متن و شبکه مهارت‌ها را مرحله‌به‌مرحله می‌سازند.", "Text Processing Exercises: منابع مرجع شامل GNU Bash Reference Manual، ShellCheck Wiki، Bats-core، GNU Coreutils Manual، POSIX Shell Command Language و راهنماهای سبک هستند.", "کاربرد عملی: هر تمرین را با یک اسکریپت قابل‌اجرا و تست کوچک انجام دهید، خروجی خطا را با ShellCheck بررسی کنید و برای مطالعه مرجع، بخش مرتبط با دستور را در man و info بخوانید."],
        "printf 'ali 30\\nsara 25\\n' | awk '$2 > 27 {print $1}'",
        "ali",
        "یادگیری خط فرمان با تایپ و آزمایش واقعی تثبیت می‌شود؛ در محیط واقعی ابتدا در پوشه موقت تمرین کنید و دستورهای مخرب را با دقت بررسی نمایید.",
        "bash");

    add(846,
        "Process and Signal Exercises",
        "در این درس «Process and Signal Exercises» را بررسی می‌کنیم؛ تمرین‌ها، چالش‌ها، آزمون و منابع رسمی یادگیری Bash را برای تثبیت مهارت معرفی می‌کند.",
        ["Process and Signal Exercises: تمرین‌های نصب، ناوبری، مدیریت فایل، نقل‌قول، متغیرها، آرایه‌ها، شرط‌ها، حلقه‌ها، توابع، پردازش متن و شبکه مهارت‌ها را مرحله‌به‌مرحله می‌سازند.", "Process and Signal Exercises: منابع مرجع شامل GNU Bash Reference Manual، ShellCheck Wiki، Bats-core، GNU Coreutils Manual، POSIX Shell Command Language و راهنماهای سبک هستند.", "کاربرد عملی: هر تمرین را با یک اسکریپت قابل‌اجرا و تست کوچک انجام دهید، خروجی خطا را با ShellCheck بررسی کنید و برای مطالعه مرجع، بخش مرتبط با دستور را در man و info بخوانید."],
        "trap 'echo signal caught' TERM; kill -TERM $$",
        "signal caught",
        "یادگیری خط فرمان با تایپ و آزمایش واقعی تثبیت می‌شود؛ در محیط واقعی ابتدا در پوشه موقت تمرین کنید و دستورهای مخرب را با دقت بررسی نمایید.",
        "bash");

    add(847,
        "Networking Exercises",
        "در این درس «Networking Exercises» را بررسی می‌کنیم؛ تمرین‌ها، چالش‌ها، آزمون و منابع رسمی یادگیری Bash را برای تثبیت مهارت معرفی می‌کند.",
        ["Networking Exercises: تمرین‌های نصب، ناوبری، مدیریت فایل، نقل‌قول، متغیرها، آرایه‌ها، شرط‌ها، حلقه‌ها، توابع، پردازش متن و شبکه مهارت‌ها را مرحله‌به‌مرحله می‌سازند.", "Networking Exercises: منابع مرجع شامل GNU Bash Reference Manual، ShellCheck Wiki، Bats-core، GNU Coreutils Manual، POSIX Shell Command Language و راهنماهای سبک هستند.", "کاربرد عملی: هر تمرین را با یک اسکریپت قابل‌اجرا و تست کوچک انجام دهید، خروجی خطا را با ShellCheck بررسی کنید و برای مطالعه مرجع، بخش مرتبط با دستور را در man و info بخوانید."],
        "curl -fsS -o /dev/null -w '%{http_code}\\n' https://example.com",
        "200",
        "یادگیری خط فرمان با تایپ و آزمایش واقعی تثبیت می‌شود؛ در محیط واقعی ابتدا در پوشه موقت تمرین کنید و دستورهای مخرب را با دقت بررسی نمایید.",
        "bash");

    add(848,
        "Security Exercises",
        "در این درس «Security Exercises» را بررسی می‌کنیم؛ تمرین‌ها، چالش‌ها، آزمون و منابع رسمی یادگیری Bash را برای تثبیت مهارت معرفی می‌کند.",
        ["Security Exercises: تمرین‌های نصب، ناوبری، مدیریت فایل، نقل‌قول، متغیرها، آرایه‌ها، شرط‌ها، حلقه‌ها، توابع، پردازش متن و شبکه مهارت‌ها را مرحله‌به‌مرحله می‌سازند.", "Security Exercises: منابع مرجع شامل GNU Bash Reference Manual، ShellCheck Wiki، Bats-core، GNU Coreutils Manual، POSIX Shell Command Language و راهنماهای سبک هستند.", "کاربرد عملی: هر تمرین را با یک اسکریپت قابل‌اجرا و تست کوچک انجام دهید، خروجی خطا را با ShellCheck بررسی کنید و برای مطالعه مرجع، بخش مرتبط با دستور را در man و info بخوانید."],
        "input='../etc/passwd'; [[ $input == *..* ]] && echo rejected || echo accepted",
        "rejected",
        "یادگیری خط فرمان با تایپ و آزمایش واقعی تثبیت می‌شود؛ در محیط واقعی ابتدا در پوشه موقت تمرین کنید و دستورهای مخرب را با دقت بررسی نمایید.",
        "bash");

    add(849,
        "Debugging Exercises",
        "در این درس «Debugging Exercises» را بررسی می‌کنیم؛ تمرین‌ها، چالش‌ها، آزمون و منابع رسمی یادگیری Bash را برای تثبیت مهارت معرفی می‌کند.",
        ["Debugging Exercises: تمرین‌های نصب، ناوبری، مدیریت فایل، نقل‌قول، متغیرها، آرایه‌ها، شرط‌ها، حلقه‌ها، توابع، پردازش متن و شبکه مهارت‌ها را مرحله‌به‌مرحله می‌سازند.", "Debugging Exercises: منابع مرجع شامل GNU Bash Reference Manual، ShellCheck Wiki، Bats-core، GNU Coreutils Manual، POSIX Shell Command Language و راهنماهای سبک هستند.", "کاربرد عملی: هر تمرین را با یک اسکریپت قابل‌اجرا و تست کوچک انجام دهید، خروجی خطا را با ShellCheck بررسی کنید و برای مطالعه مرجع، بخش مرتبط با دستور را در man و info بخوانید."],
        "printf 'x=1\\necho \"$x\"\\n' > debug.sh; bash -n debug.sh && echo syntax-ok; rm debug.sh",
        "syntax-ok",
        "یادگیری خط فرمان با تایپ و آزمایش واقعی تثبیت می‌شود؛ در محیط واقعی ابتدا در پوشه موقت تمرین کنید و دستورهای مخرب را با دقت بررسی نمایید.",
        "bash");

    add(850,
        "ShellCheck Challenges",
        "در این درس «ShellCheck Challenges» را بررسی می‌کنیم؛ تمرین‌ها، چالش‌ها، آزمون و منابع رسمی یادگیری Bash را برای تثبیت مهارت معرفی می‌کند.",
        ["ShellCheck Challenges: تمرین‌های نصب، ناوبری، مدیریت فایل، نقل‌قول، متغیرها، آرایه‌ها، شرط‌ها، حلقه‌ها، توابع، پردازش متن و شبکه مهارت‌ها را مرحله‌به‌مرحله می‌سازند.", "ShellCheck Challenges: منابع مرجع شامل GNU Bash Reference Manual، ShellCheck Wiki، Bats-core، GNU Coreutils Manual، POSIX Shell Command Language و راهنماهای سبک هستند.", "کاربرد عملی: هر تمرین را با یک اسکریپت قابل‌اجرا و تست کوچک انجام دهید، خروجی خطا را با ShellCheck بررسی کنید و برای مطالعه مرجع، بخش مرتبط با دستور را در man و info بخوانید."],
        "bash -c 'name=\"a b\"; printf \"%s\\n\" \"$name\"'",
        "a b",
        "یادگیری خط فرمان با تایپ و آزمایش واقعی تثبیت می‌شود؛ در محیط واقعی ابتدا در پوشه موقت تمرین کنید و دستورهای مخرب را با دقت بررسی نمایید.",
        "bash");

    add(851,
        "Bats Testing Exercises",
        "در این درس «Bats Testing Exercises» را بررسی می‌کنیم؛ تمرین‌ها، چالش‌ها، آزمون و منابع رسمی یادگیری Bash را برای تثبیت مهارت معرفی می‌کند.",
        ["Bats Testing Exercises: تمرین‌های نصب، ناوبری، مدیریت فایل، نقل‌قول، متغیرها، آرایه‌ها، شرط‌ها، حلقه‌ها، توابع، پردازش متن و شبکه مهارت‌ها را مرحله‌به‌مرحله می‌سازند.", "Bats Testing Exercises: منابع مرجع شامل GNU Bash Reference Manual، ShellCheck Wiki، Bats-core، GNU Coreutils Manual، POSIX Shell Command Language و راهنماهای سبک هستند.", "کاربرد عملی: هر تمرین را با یک اسکریپت قابل‌اجرا و تست کوچک انجام دهید، خروجی خطا را با ShellCheck بررسی کنید و برای مطالعه مرجع، بخش مرتبط با دستور را در man و info بخوانید."],
        "printf '%s\\n' '@test \"greeting\" { run echo hello; [ \"$output\" = hello ]; }'",
        "@test \"greeting\" { run echo hello; [ \"$output\" = hello ]; }",
        "یادگیری خط فرمان با تایپ و آزمایش واقعی تثبیت می‌شود؛ در محیط واقعی ابتدا در پوشه موقت تمرین کنید و دستورهای مخرب را با دقت بررسی نمایید.",
        "bash");

    add(852,
        "Bash Coding Challenges",
        "در این درس «Bash Coding Challenges» را بررسی می‌کنیم؛ تمرین‌ها، چالش‌ها، آزمون و منابع رسمی یادگیری Bash را برای تثبیت مهارت معرفی می‌کند.",
        ["Bash Coding Challenges: تمرین‌های نصب، ناوبری، مدیریت فایل، نقل‌قول، متغیرها، آرایه‌ها، شرط‌ها، حلقه‌ها، توابع، پردازش متن و شبکه مهارت‌ها را مرحله‌به‌مرحله می‌سازند.", "Bash Coding Challenges: منابع مرجع شامل GNU Bash Reference Manual، ShellCheck Wiki، Bats-core، GNU Coreutils Manual، POSIX Shell Command Language و راهنماهای سبک هستند.", "کاربرد عملی: هر تمرین را با یک اسکریپت قابل‌اجرا و تست کوچک انجام دهید، خروجی خطا را با ShellCheck بررسی کنید و برای مطالعه مرجع، بخش مرتبط با دستور را در man و info بخوانید."],
        "for n in {1..15}; do\n  if ((n % 15 == 0)); then echo FizzBuzz\n  elif ((n % 3 == 0)); then echo Fizz\n  elif ((n % 5 == 0)); then echo Buzz\n  else echo \"$n\"; fi\ndone",
        "1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz",
        "یادگیری خط فرمان با تایپ و آزمایش واقعی تثبیت می‌شود؛ در محیط واقعی ابتدا در پوشه موقت تمرین کنید و دستورهای مخرب را با دقت بررسی نمایید.",
        "bash");

    add(853,
        "Bash Quiz",
        "در این درس «Bash Quiz» را بررسی می‌کنیم؛ تمرین‌ها، چالش‌ها، آزمون و منابع رسمی یادگیری Bash را برای تثبیت مهارت معرفی می‌کند.",
        ["Bash Quiz: تمرین‌های نصب، ناوبری، مدیریت فایل، نقل‌قول، متغیرها، آرایه‌ها، شرط‌ها، حلقه‌ها، توابع، پردازش متن و شبکه مهارت‌ها را مرحله‌به‌مرحله می‌سازند.", "Bash Quiz: منابع مرجع شامل GNU Bash Reference Manual، ShellCheck Wiki، Bats-core، GNU Coreutils Manual، POSIX Shell Command Language و راهنماهای سبک هستند.", "کاربرد عملی: هر تمرین را با یک اسکریپت قابل‌اجرا و تست کوچک انجام دهید، خروجی خطا را با ShellCheck بررسی کنید و برای مطالعه مرجع، بخش مرتبط با دستور را در man و info بخوانید."],
        "printf 'Q: Which command prints the working directory?\\nA: pwd\\n'",
        "Q: Which command prints the working directory?\nA: pwd",
        "یادگیری خط فرمان با تایپ و آزمایش واقعی تثبیت می‌شود؛ در محیط واقعی ابتدا در پوشه موقت تمرین کنید و دستورهای مخرب را با دقت بررسی نمایید.",
        "bash");

    add(854,
        "GNU Bash Reference Manual",
        "در این درس «GNU Bash Reference Manual» را بررسی می‌کنیم؛ تمرین‌ها، چالش‌ها، آزمون و منابع رسمی یادگیری Bash را برای تثبیت مهارت معرفی می‌کند.",
        ["GNU Bash Reference Manual: تمرین‌های نصب، ناوبری، مدیریت فایل، نقل‌قول، متغیرها، آرایه‌ها، شرط‌ها، حلقه‌ها، توابع، پردازش متن و شبکه مهارت‌ها را مرحله‌به‌مرحله می‌سازند.", "GNU Bash Reference Manual: منابع مرجع شامل GNU Bash Reference Manual، ShellCheck Wiki، Bats-core، GNU Coreutils Manual، POSIX Shell Command Language و راهنماهای سبک هستند.", "کاربرد عملی: هر تمرین را با یک اسکریپت قابل‌اجرا و تست کوچک انجام دهید، خروجی خطا را با ShellCheck بررسی کنید و برای مطالعه مرجع، بخش مرتبط با دستور را در man و info بخوانید."],
        "man bash | head -n 1",
        "BASH(1)                         General Commands Manual                        BASH(1)",
        "یادگیری خط فرمان با تایپ و آزمایش واقعی تثبیت می‌شود؛ در محیط واقعی ابتدا در پوشه موقت تمرین کنید و دستورهای مخرب را با دقت بررسی نمایید.",
        "bash");

    add(855,
        "W3Schools Bash Tutorial and Exercises",
        "در این درس «W3Schools Bash Tutorial and Exercises» را بررسی می‌کنیم؛ تمرین‌ها، چالش‌ها، آزمون و منابع رسمی یادگیری Bash را برای تثبیت مهارت معرفی می‌کند.",
        ["W3Schools Bash Tutorial and Exercises: تمرین‌های نصب، ناوبری، مدیریت فایل، نقل‌قول، متغیرها، آرایه‌ها، شرط‌ها، حلقه‌ها، توابع، پردازش متن و شبکه مهارت‌ها را مرحله‌به‌مرحله می‌سازند.", "W3Schools Bash Tutorial and Exercises: منابع مرجع شامل GNU Bash Reference Manual، ShellCheck Wiki، Bats-core، GNU Coreutils Manual، POSIX Shell Command Language و راهنماهای سبک هستند.", "کاربرد عملی: هر تمرین را با یک اسکریپت قابل‌اجرا و تست کوچک انجام دهید، خروجی خطا را با ShellCheck بررسی کنید و برای مطالعه مرجع، بخش مرتبط با دستور را در man و info بخوانید."],
        "printf '%s\\n' 'Tutorial topics: variables, loops, functions, exercises'",
        "Tutorial topics: variables, loops, functions, exercises",
        "یادگیری خط فرمان با تایپ و آزمایش واقعی تثبیت می‌شود؛ در محیط واقعی ابتدا در پوشه موقت تمرین کنید و دستورهای مخرب را با دقت بررسی نمایید.",
        "bash");

    add(856,
        "The Bash Guide",
        "در این درس «The Bash Guide» را بررسی می‌کنیم؛ تمرین‌ها، چالش‌ها، آزمون و منابع رسمی یادگیری Bash را برای تثبیت مهارت معرفی می‌کند.",
        ["The Bash Guide: تمرین‌های نصب، ناوبری، مدیریت فایل، نقل‌قول، متغیرها، آرایه‌ها، شرط‌ها، حلقه‌ها، توابع، پردازش متن و شبکه مهارت‌ها را مرحله‌به‌مرحله می‌سازند.", "The Bash Guide: منابع مرجع شامل GNU Bash Reference Manual، ShellCheck Wiki، Bats-core، GNU Coreutils Manual، POSIX Shell Command Language و راهنماهای سبک هستند.", "کاربرد عملی: هر تمرین را با یک اسکریپت قابل‌اجرا و تست کوچک انجام دهید، خروجی خطا را با ShellCheck بررسی کنید و برای مطالعه مرجع، بخش مرتبط با دستور را در man و info بخوانید."],
        "printf '%s\\n' 'Read: https://mywiki.wooledge.org/BashGuide'",
        "Read: https://mywiki.wooledge.org/BashGuide",
        "یادگیری خط فرمان با تایپ و آزمایش واقعی تثبیت می‌شود؛ در محیط واقعی ابتدا در پوشه موقت تمرین کنید و دستورهای مخرب را با دقت بررسی نمایید.",
        "bash");

    add(857,
        "Google Shell Style Guide",
        "در این درس «Google Shell Style Guide» را بررسی می‌کنیم؛ تمرین‌ها، چالش‌ها، آزمون و منابع رسمی یادگیری Bash را برای تثبیت مهارت معرفی می‌کند.",
        ["Google Shell Style Guide: تمرین‌های نصب، ناوبری، مدیریت فایل، نقل‌قول، متغیرها، آرایه‌ها، شرط‌ها، حلقه‌ها، توابع، پردازش متن و شبکه مهارت‌ها را مرحله‌به‌مرحله می‌سازند.", "Google Shell Style Guide: منابع مرجع شامل GNU Bash Reference Manual، ShellCheck Wiki، Bats-core، GNU Coreutils Manual، POSIX Shell Command Language و راهنماهای سبک هستند.", "کاربرد عملی: هر تمرین را با یک اسکریپت قابل‌اجرا و تست کوچک انجام دهید، خروجی خطا را با ShellCheck بررسی کنید و برای مطالعه مرجع، بخش مرتبط با دستور را در man و info بخوانید."],
        "printf '%s\\n' 'Style: shebang, set -e, quote variables, use main()'",
        "Style: shebang, set -e, quote variables, use main()",
        "یادگیری خط فرمان با تایپ و آزمایش واقعی تثبیت می‌شود؛ در محیط واقعی ابتدا در پوشه موقت تمرین کنید و دستورهای مخرب را با دقت بررسی نمایید.",
        "bash");

    add(858,
        "ShellCheck Wiki",
        "در این درس «ShellCheck Wiki» را بررسی می‌کنیم؛ تمرین‌ها، چالش‌ها، آزمون و منابع رسمی یادگیری Bash را برای تثبیت مهارت معرفی می‌کند.",
        ["ShellCheck Wiki: تمرین‌های نصب، ناوبری، مدیریت فایل، نقل‌قول، متغیرها، آرایه‌ها، شرط‌ها، حلقه‌ها، توابع، پردازش متن و شبکه مهارت‌ها را مرحله‌به‌مرحله می‌سازند.", "ShellCheck Wiki: منابع مرجع شامل GNU Bash Reference Manual، ShellCheck Wiki، Bats-core، GNU Coreutils Manual، POSIX Shell Command Language و راهنماهای سبک هستند.", "کاربرد عملی: هر تمرین را با یک اسکریپت قابل‌اجرا و تست کوچک انجام دهید، خروجی خطا را با ShellCheck بررسی کنید و برای مطالعه مرجع، بخش مرتبط با دستور را در man و info بخوانید."],
        "printf '%s\\n' 'SC2086: quote variables; https://www.shellcheck.net/wiki/SC2086'",
        "SC2086: quote variables; https://www.shellcheck.net/wiki/SC2086",
        "یادگیری خط فرمان با تایپ و آزمایش واقعی تثبیت می‌شود؛ در محیط واقعی ابتدا در پوشه موقت تمرین کنید و دستورهای مخرب را با دقت بررسی نمایید.",
        "bash");

    add(859,
        "Bats-core Documentation",
        "در این درس «Bats-core Documentation» را بررسی می‌کنیم؛ تمرین‌ها، چالش‌ها، آزمون و منابع رسمی یادگیری Bash را برای تثبیت مهارت معرفی می‌کند.",
        ["Bats-core Documentation: تمرین‌های نصب، ناوبری، مدیریت فایل، نقل‌قول، متغیرها، آرایه‌ها، شرط‌ها، حلقه‌ها، توابع، پردازش متن و شبکه مهارت‌ها را مرحله‌به‌مرحله می‌سازند.", "Bats-core Documentation: منابع مرجع شامل GNU Bash Reference Manual، ShellCheck Wiki، Bats-core، GNU Coreutils Manual، POSIX Shell Command Language و راهنماهای سبک هستند.", "کاربرد عملی: هر تمرین را با یک اسکریپت قابل‌اجرا و تست کوچک انجام دهید، خروجی خطا را با ShellCheck بررسی کنید و برای مطالعه مرجع، بخش مرتبط با دستور را در man و info بخوانید."],
        "bats --help | head -n 2",
        "Bats 1.11.0\nUsage: bats [options] <test files>",
        "یادگیری خط فرمان با تایپ و آزمایش واقعی تثبیت می‌شود؛ در محیط واقعی ابتدا در پوشه موقت تمرین کنید و دستورهای مخرب را با دقت بررسی نمایید.",
        "bash");

    add(860,
        "GNU Coreutils Manual",
        "در این درس «GNU Coreutils Manual» را بررسی می‌کنیم؛ تمرین‌ها، چالش‌ها، آزمون و منابع رسمی یادگیری Bash را برای تثبیت مهارت معرفی می‌کند.",
        ["GNU Coreutils Manual: تمرین‌های نصب، ناوبری، مدیریت فایل، نقل‌قول، متغیرها، آرایه‌ها، شرط‌ها، حلقه‌ها، توابع، پردازش متن و شبکه مهارت‌ها را مرحله‌به‌مرحله می‌سازند.", "GNU Coreutils Manual: منابع مرجع شامل GNU Bash Reference Manual، ShellCheck Wiki، Bats-core، GNU Coreutils Manual، POSIX Shell Command Language و راهنماهای سبک هستند.", "کاربرد عملی: هر تمرین را با یک اسکریپت قابل‌اجرا و تست کوچک انجام دهید، خروجی خطا را با ShellCheck بررسی کنید و برای مطالعه مرجع، بخش مرتبط با دستور را در man و info بخوانید."],
        "info coreutils | head -n 1",
        "File: coreutils.info,  Node: Top,  Next: Introduction",
        "یادگیری خط فرمان با تایپ و آزمایش واقعی تثبیت می‌شود؛ در محیط واقعی ابتدا در پوشه موقت تمرین کنید و دستورهای مخرب را با دقت بررسی نمایید.",
        "bash");

    add(861,
        "POSIX Shell Command Language",
        "در این درس «POSIX Shell Command Language» را بررسی می‌کنیم؛ تمرین‌ها، چالش‌ها، آزمون و منابع رسمی یادگیری Bash را برای تثبیت مهارت معرفی می‌کند.",
        ["POSIX Shell Command Language: تمرین‌های نصب، ناوبری، مدیریت فایل، نقل‌قول، متغیرها، آرایه‌ها، شرط‌ها، حلقه‌ها، توابع، پردازش متن و شبکه مهارت‌ها را مرحله‌به‌مرحله می‌سازند.", "POSIX Shell Command Language: منابع مرجع شامل GNU Bash Reference Manual، ShellCheck Wiki، Bats-core، GNU Coreutils Manual، POSIX Shell Command Language و راهنماهای سبک هستند.", "کاربرد عملی: هر تمرین را با یک اسکریپت قابل‌اجرا و تست کوچک انجام دهید، خروجی خطا را با ShellCheck بررسی کنید و برای مطالعه مرجع، بخش مرتبط با دستور را در man و info بخوانید."],
        "man 1p sh | head -n 1",
        "SH(1P)                        POSIX Programmer's Manual                       SH(1P)",
        "یادگیری خط فرمان با تایپ و آزمایش واقعی تثبیت می‌شود؛ در محیط واقعی ابتدا در پوشه موقت تمرین کنید و دستورهای مخرب را با دقت بررسی نمایید.",
        "bash");

})();
