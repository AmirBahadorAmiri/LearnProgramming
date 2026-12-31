(function () {
    const add = bashGroup("35. Interactive Bash and Shell Configuration");

    add(599,
        "Interactive Shells",
        "در این درس «Interactive Shells» را بررسی می‌کنیم؛ پوسته تعاملی و ورودی، فایل‌های راه‌اندازی، گزینه‌ها و aliasها را توضیح می‌دهد.",
        ["Interactive Shells: پوسته ورودی از terminal می‌خواند و خروجی را نشان می‌دهد؛ پوسته ورود فایل‌های `/etc/profile` و سپس یکی از `~/.bash_profile`، `~/.bash_login` یا `~/.profile` را می‌خواند.", "Interactive Shells: پوسته تعاملی غیرورودی `~/.bashrc` را می‌خواند؛ `set` گزینه‌های پوسته و `shopt` گزینه‌های Bash را تغییر می‌دهند و aliasها میان‌بر نام فرمان‌اند.", "کاربرد عملی: تنظیمات تعاملی را در `~/.bashrc` و تنظیمات ورود را در `~/.bash_profile` نگه دارید، از alias برای دستورهای کوتاه استفاده کنید و برای منطق پیچیده تابع بنویسید."],
        "case $- in *i*) echo interactive ;; *) echo non-interactive ;; esac",
        "non-interactive",
        "alias در اسکریپت‌های غیرتعاملی به‌طور پیش‌فرض باز نمی‌شود مگر با `shopt -s expand_aliases`؛ برای کدهای قابل‌حمل تابع بهتر است.",
        "bash");

    add(600,
        "Login and Non-Login Shells",
        "در این درس «Login and Non-Login Shells» را بررسی می‌کنیم؛ پوسته تعاملی و ورودی، فایل‌های راه‌اندازی، گزینه‌ها و aliasها را توضیح می‌دهد.",
        ["Login and Non-Login Shells: پوسته ورودی از terminal می‌خواند و خروجی را نشان می‌دهد؛ پوسته ورود فایل‌های `/etc/profile` و سپس یکی از `~/.bash_profile`، `~/.bash_login` یا `~/.profile` را می‌خواند.", "Login and Non-Login Shells: پوسته تعاملی غیرورودی `~/.bashrc` را می‌خواند؛ `set` گزینه‌های پوسته و `shopt` گزینه‌های Bash را تغییر می‌دهند و aliasها میان‌بر نام فرمان‌اند.", "کاربرد عملی: تنظیمات تعاملی را در `~/.bashrc` و تنظیمات ورود را در `~/.bash_profile` نگه دارید، از alias برای دستورهای کوتاه استفاده کنید و برای منطق پیچیده تابع بنویسید."],
        "shopt -q login_shell && echo login || echo non-login",
        "non-login",
        "alias در اسکریپت‌های غیرتعاملی به‌طور پیش‌فرض باز نمی‌شود مگر با `shopt -s expand_aliases`؛ برای کدهای قابل‌حمل تابع بهتر است.",
        "bash");

    add(601,
        "Interactive and Non-Interactive Detection",
        "در این درس «Interactive and Non-Interactive Detection» را بررسی می‌کنیم؛ پوسته تعاملی و ورودی، فایل‌های راه‌اندازی، گزینه‌ها و aliasها را توضیح می‌دهد.",
        ["Interactive and Non-Interactive Detection: پوسته ورودی از terminal می‌خواند و خروجی را نشان می‌دهد؛ پوسته ورود فایل‌های `/etc/profile` و سپس یکی از `~/.bash_profile`، `~/.bash_login` یا `~/.profile` را می‌خواند.", "Interactive and Non-Interactive Detection: پوسته تعاملی غیرورودی `~/.bashrc` را می‌خواند؛ `set` گزینه‌های پوسته و `shopt` گزینه‌های Bash را تغییر می‌دهند و aliasها میان‌بر نام فرمان‌اند.", "کاربرد عملی: تنظیمات تعاملی را در `~/.bashrc` و تنظیمات ورود را در `~/.bash_profile` نگه دارید، از alias برای دستورهای کوتاه استفاده کنید و برای منطق پیچیده تابع بنویسید."],
        "[[ $- == *i* ]] && echo interactive || echo non-interactive",
        "non-interactive",
        "alias در اسکریپت‌های غیرتعاملی به‌طور پیش‌فرض باز نمی‌شود مگر با `shopt -s expand_aliases`؛ برای کدهای قابل‌حمل تابع بهتر است.",
        "bash");

    add(602,
        "Bash Startup Files",
        "در این درس «Bash Startup Files» را بررسی می‌کنیم؛ پوسته تعاملی و ورودی، فایل‌های راه‌اندازی، گزینه‌ها و aliasها را توضیح می‌دهد.",
        ["Bash Startup Files: پوسته ورودی از terminal می‌خواند و خروجی را نشان می‌دهد؛ پوسته ورود فایل‌های `/etc/profile` و سپس یکی از `~/.bash_profile`، `~/.bash_login` یا `~/.profile` را می‌خواند.", "Bash Startup Files: پوسته تعاملی غیرورودی `~/.bashrc` را می‌خواند؛ `set` گزینه‌های پوسته و `shopt` گزینه‌های Bash را تغییر می‌دهند و aliasها میان‌بر نام فرمان‌اند.", "کاربرد عملی: تنظیمات تعاملی را در `~/.bashrc` و تنظیمات ورود را در `~/.bash_profile` نگه دارید، از alias برای دستورهای کوتاه استفاده کنید و برای منطق پیچیده تابع بنویسید."],
        "printf '%s\\n' /etc/profile ~/.bash_profile ~/.bash_login ~/.profile ~/.bashrc",
        "/etc/profile\n/home/user/.bash_profile\n/home/user/.bash_login\n/home/user/.profile\n/home/user/.bashrc",
        "alias در اسکریپت‌های غیرتعاملی به‌طور پیش‌فرض باز نمی‌شود مگر با `shopt -s expand_aliases`؛ برای کدهای قابل‌حمل تابع بهتر است.",
        "bash");

    add(603,
        "/etc/profile",
        "در این درس «/etc/profile» را بررسی می‌کنیم؛ پوسته تعاملی و ورودی، فایل‌های راه‌اندازی، گزینه‌ها و aliasها را توضیح می‌دهد.",
        ["/etc/profile: پوسته ورودی از terminal می‌خواند و خروجی را نشان می‌دهد؛ پوسته ورود فایل‌های `/etc/profile` و سپس یکی از `~/.bash_profile`، `~/.bash_login` یا `~/.profile` را می‌خواند.", "/etc/profile: پوسته تعاملی غیرورودی `~/.bashrc` را می‌خواند؛ `set` گزینه‌های پوسته و `shopt` گزینه‌های Bash را تغییر می‌دهند و aliasها میان‌بر نام فرمان‌اند.", "کاربرد عملی: تنظیمات تعاملی را در `~/.bashrc` و تنظیمات ورود را در `~/.bash_profile` نگه دارید، از alias برای دستورهای کوتاه استفاده کنید و برای منطق پیچیده تابع بنویسید."],
        "head -n 2 /etc/profile",
        "# /etc/profile: system-wide .profile file for the Bourne shell\n# and Bourne compatible shells (sh, bash, ksh, ash, ...)",
        "alias در اسکریپت‌های غیرتعاملی به‌طور پیش‌فرض باز نمی‌شود مگر با `shopt -s expand_aliases`؛ برای کدهای قابل‌حمل تابع بهتر است.",
        "bash");

    add(604,
        "~/.bash_profile",
        "در این درس «~/.bash_profile» را بررسی می‌کنیم؛ پوسته تعاملی و ورودی، فایل‌های راه‌اندازی، گزینه‌ها و aliasها را توضیح می‌دهد.",
        ["~/.bash_profile: پوسته ورودی از terminal می‌خواند و خروجی را نشان می‌دهد؛ پوسته ورود فایل‌های `/etc/profile` و سپس یکی از `~/.bash_profile`، `~/.bash_login` یا `~/.profile` را می‌خواند.", "~/.bash_profile: پوسته تعاملی غیرورودی `~/.bashrc` را می‌خواند؛ `set` گزینه‌های پوسته و `shopt` گزینه‌های Bash را تغییر می‌دهند و aliasها میان‌بر نام فرمان‌اند.", "کاربرد عملی: تنظیمات تعاملی را در `~/.bashrc` و تنظیمات ورود را در `~/.bash_profile` نگه دارید، از alias برای دستورهای کوتاه استفاده کنید و برای منطق پیچیده تابع بنویسید."],
        "[[ -f ~/.bash_profile ]] && head -n 2 ~/.bash_profile || echo 'not present'",
        "not present",
        "alias در اسکریپت‌های غیرتعاملی به‌طور پیش‌فرض باز نمی‌شود مگر با `shopt -s expand_aliases`؛ برای کدهای قابل‌حمل تابع بهتر است.",
        "bash");

    add(605,
        "~/.bash_login",
        "در این درس «~/.bash_login» را بررسی می‌کنیم؛ پوسته تعاملی و ورودی، فایل‌های راه‌اندازی، گزینه‌ها و aliasها را توضیح می‌دهد.",
        ["~/.bash_login: پوسته ورودی از terminal می‌خواند و خروجی را نشان می‌دهد؛ پوسته ورود فایل‌های `/etc/profile` و سپس یکی از `~/.bash_profile`، `~/.bash_login` یا `~/.profile` را می‌خواند.", "~/.bash_login: پوسته تعاملی غیرورودی `~/.bashrc` را می‌خواند؛ `set` گزینه‌های پوسته و `shopt` گزینه‌های Bash را تغییر می‌دهند و aliasها میان‌بر نام فرمان‌اند.", "کاربرد عملی: تنظیمات تعاملی را در `~/.bashrc` و تنظیمات ورود را در `~/.bash_profile` نگه دارید، از alias برای دستورهای کوتاه استفاده کنید و برای منطق پیچیده تابع بنویسید."],
        "[[ -f ~/.bash_login ]] && echo present || echo 'not present'",
        "not present",
        "alias در اسکریپت‌های غیرتعاملی به‌طور پیش‌فرض باز نمی‌شود مگر با `shopt -s expand_aliases`؛ برای کدهای قابل‌حمل تابع بهتر است.",
        "bash");

    add(606,
        "~/.profile",
        "در این درس «~/.profile» را بررسی می‌کنیم؛ پوسته تعاملی و ورودی، فایل‌های راه‌اندازی، گزینه‌ها و aliasها را توضیح می‌دهد.",
        ["~/.profile: پوسته ورودی از terminal می‌خواند و خروجی را نشان می‌دهد؛ پوسته ورود فایل‌های `/etc/profile` و سپس یکی از `~/.bash_profile`، `~/.bash_login` یا `~/.profile` را می‌خواند.", "~/.profile: پوسته تعاملی غیرورودی `~/.bashrc` را می‌خواند؛ `set` گزینه‌های پوسته و `shopt` گزینه‌های Bash را تغییر می‌دهند و aliasها میان‌بر نام فرمان‌اند.", "کاربرد عملی: تنظیمات تعاملی را در `~/.bashrc` و تنظیمات ورود را در `~/.bash_profile` نگه دارید، از alias برای دستورهای کوتاه استفاده کنید و برای منطق پیچیده تابع بنویسید."],
        "[[ -f ~/.profile ]] && head -n 2 ~/.profile || echo 'not present'",
        "# ~/.profile: executed by the command interpreter for login shells.\n# This file is not read by bash(1), if ~/.bash_profile exists.",
        "alias در اسکریپت‌های غیرتعاملی به‌طور پیش‌فرض باز نمی‌شود مگر با `shopt -s expand_aliases`؛ برای کدهای قابل‌حمل تابع بهتر است.",
        "bash");

    add(607,
        "~/.bashrc",
        "در این درس «~/.bashrc» را بررسی می‌کنیم؛ پوسته تعاملی و ورودی، فایل‌های راه‌اندازی، گزینه‌ها و aliasها را توضیح می‌دهد.",
        ["~/.bashrc: پوسته ورودی از terminal می‌خواند و خروجی را نشان می‌دهد؛ پوسته ورود فایل‌های `/etc/profile` و سپس یکی از `~/.bash_profile`، `~/.bash_login` یا `~/.profile` را می‌خواند.", "~/.bashrc: پوسته تعاملی غیرورودی `~/.bashrc` را می‌خواند؛ `set` گزینه‌های پوسته و `shopt` گزینه‌های Bash را تغییر می‌دهند و aliasها میان‌بر نام فرمان‌اند.", "کاربرد عملی: تنظیمات تعاملی را در `~/.bashrc` و تنظیمات ورود را در `~/.bash_profile` نگه دارید، از alias برای دستورهای کوتاه استفاده کنید و برای منطق پیچیده تابع بنویسید."],
        "[[ -f ~/.bashrc ]] && head -n 2 ~/.bashrc || echo 'not present'",
        "# ~/.bashrc: executed by bash(1) for non-login shells.\nalias ll='ls -la'",
        "alias در اسکریپت‌های غیرتعاملی به‌طور پیش‌فرض باز نمی‌شود مگر با `shopt -s expand_aliases`؛ برای کدهای قابل‌حمل تابع بهتر است.",
        "bash");

    add(608,
        "~/.bash_logout",
        "در این درس «~/.bash_logout» را بررسی می‌کنیم؛ پوسته تعاملی و ورودی، فایل‌های راه‌اندازی، گزینه‌ها و aliasها را توضیح می‌دهد.",
        ["~/.bash_logout: پوسته ورودی از terminal می‌خواند و خروجی را نشان می‌دهد؛ پوسته ورود فایل‌های `/etc/profile` و سپس یکی از `~/.bash_profile`، `~/.bash_login` یا `~/.profile` را می‌خواند.", "~/.bash_logout: پوسته تعاملی غیرورودی `~/.bashrc` را می‌خواند؛ `set` گزینه‌های پوسته و `shopt` گزینه‌های Bash را تغییر می‌دهند و aliasها میان‌بر نام فرمان‌اند.", "کاربرد عملی: تنظیمات تعاملی را در `~/.bashrc` و تنظیمات ورود را در `~/.bash_profile` نگه دارید، از alias برای دستورهای کوتاه استفاده کنید و برای منطق پیچیده تابع بنویسید."],
        "[[ -f ~/.bash_logout ]] && cat ~/.bash_logout || echo 'not present'",
        "not present",
        "alias در اسکریپت‌های غیرتعاملی به‌طور پیش‌فرض باز نمی‌شود مگر با `shopt -s expand_aliases`؛ برای کدهای قابل‌حمل تابع بهتر است.",
        "bash");

    add(609,
        "Startup File Execution Order",
        "در این درس «Startup File Execution Order» را بررسی می‌کنیم؛ پوسته تعاملی و ورودی، فایل‌های راه‌اندازی، گزینه‌ها و aliasها را توضیح می‌دهد.",
        ["Startup File Execution Order: پوسته ورودی از terminal می‌خواند و خروجی را نشان می‌دهد؛ پوسته ورود فایل‌های `/etc/profile` و سپس یکی از `~/.bash_profile`، `~/.bash_login` یا `~/.profile` را می‌خواند.", "Startup File Execution Order: پوسته تعاملی غیرورودی `~/.bashrc` را می‌خواند؛ `set` گزینه‌های پوسته و `shopt` گزینه‌های Bash را تغییر می‌دهند و aliasها میان‌بر نام فرمان‌اند.", "کاربرد عملی: تنظیمات تعاملی را در `~/.bashrc` و تنظیمات ورود را در `~/.bash_profile` نگه دارید، از alias برای دستورهای کوتاه استفاده کنید و برای منطق پیچیده تابع بنویسید."],
        "printf '%s\\n' 'login: /etc/profile -> ~/.bash_profile -> ~/.bash_login -> ~/.profile'",
        "login: /etc/profile -> ~/.bash_profile -> ~/.bash_login -> ~/.profile",
        "alias در اسکریپت‌های غیرتعاملی به‌طور پیش‌فرض باز نمی‌شود مگر با `shopt -s expand_aliases`؛ برای کدهای قابل‌حمل تابع بهتر است.",
        "bash");

    add(610,
        "Shell Options",
        "در این درس «Shell Options» را بررسی می‌کنیم؛ پوسته تعاملی و ورودی، فایل‌های راه‌اندازی، گزینه‌ها و aliasها را توضیح می‌دهد.",
        ["Shell Options: پوسته ورودی از terminal می‌خواند و خروجی را نشان می‌دهد؛ پوسته ورود فایل‌های `/etc/profile` و سپس یکی از `~/.bash_profile`، `~/.bash_login` یا `~/.profile` را می‌خواند.", "Shell Options: پوسته تعاملی غیرورودی `~/.bashrc` را می‌خواند؛ `set` گزینه‌های پوسته و `shopt` گزینه‌های Bash را تغییر می‌دهند و aliasها میان‌بر نام فرمان‌اند.", "کاربرد عملی: تنظیمات تعاملی را در `~/.bashrc` و تنظیمات ورود را در `~/.bash_profile` نگه دارید، از alias برای دستورهای کوتاه استفاده کنید و برای منطق پیچیده تابع بنویسید."],
        "set -o | head -n 3",
        "allexport      \toff\nbraceexpand    \ton\nemacs          \ton",
        "alias در اسکریپت‌های غیرتعاملی به‌طور پیش‌فرض باز نمی‌شود مگر با `shopt -s expand_aliases`؛ برای کدهای قابل‌حمل تابع بهتر است.",
        "bash");

    add(611,
        "set Builtin",
        "در این درس «set Builtin» را بررسی می‌کنیم؛ پوسته تعاملی و ورودی، فایل‌های راه‌اندازی، گزینه‌ها و aliasها را توضیح می‌دهد.",
        ["set Builtin: پوسته ورودی از terminal می‌خواند و خروجی را نشان می‌دهد؛ پوسته ورود فایل‌های `/etc/profile` و سپس یکی از `~/.bash_profile`، `~/.bash_login` یا `~/.profile` را می‌خواند.", "set Builtin: پوسته تعاملی غیرورودی `~/.bashrc` را می‌خواند؛ `set` گزینه‌های پوسته و `shopt` گزینه‌های Bash را تغییر می‌دهند و aliasها میان‌بر نام فرمان‌اند.", "کاربرد عملی: تنظیمات تعاملی را در `~/.bashrc` و تنظیمات ورود را در `~/.bash_profile` نگه دارید، از alias برای دستورهای کوتاه استفاده کنید و برای منطق پیچیده تابع بنویسید."],
        "set -u; printf '%s\\n' \"${missing:-safe}\"",
        "safe",
        "alias در اسکریپت‌های غیرتعاملی به‌طور پیش‌فرض باز نمی‌شود مگر با `shopt -s expand_aliases`؛ برای کدهای قابل‌حمل تابع بهتر است.",
        "bash");

    add(612,
        "shopt Builtin",
        "در این درس «shopt Builtin» را بررسی می‌کنیم؛ پوسته تعاملی و ورودی، فایل‌های راه‌اندازی، گزینه‌ها و aliasها را توضیح می‌دهد.",
        ["shopt Builtin: پوسته ورودی از terminal می‌خواند و خروجی را نشان می‌دهد؛ پوسته ورود فایل‌های `/etc/profile` و سپس یکی از `~/.bash_profile`، `~/.bash_login` یا `~/.profile` را می‌خواند.", "shopt Builtin: پوسته تعاملی غیرورودی `~/.bashrc` را می‌خواند؛ `set` گزینه‌های پوسته و `shopt` گزینه‌های Bash را تغییر می‌دهند و aliasها میان‌بر نام فرمان‌اند.", "کاربرد عملی: تنظیمات تعاملی را در `~/.bashrc` و تنظیمات ورود را در `~/.bash_profile` نگه دارید، از alias برای دستورهای کوتاه استفاده کنید و برای منطق پیچیده تابع بنویسید."],
        "shopt -s nullglob; shopt -q nullglob && echo enabled",
        "enabled",
        "alias در اسکریپت‌های غیرتعاملی به‌طور پیش‌فرض باز نمی‌شود مگر با `shopt -s expand_aliases`؛ برای کدهای قابل‌حمل تابع بهتر است.",
        "bash");

    add(613,
        "Bash Configuration Best Practices",
        "در این درس «Bash Configuration Best Practices» را بررسی می‌کنیم؛ پوسته تعاملی و ورودی، فایل‌های راه‌اندازی، گزینه‌ها و aliasها را توضیح می‌دهد.",
        ["Bash Configuration Best Practices: پوسته ورودی از terminal می‌خواند و خروجی را نشان می‌دهد؛ پوسته ورود فایل‌های `/etc/profile` و سپس یکی از `~/.bash_profile`، `~/.bash_login` یا `~/.profile` را می‌خواند.", "Bash Configuration Best Practices: پوسته تعاملی غیرورودی `~/.bashrc` را می‌خواند؛ `set` گزینه‌های پوسته و `shopt` گزینه‌های Bash را تغییر می‌دهند و aliasها میان‌بر نام فرمان‌اند.", "کاربرد عملی: تنظیمات تعاملی را در `~/.bashrc` و تنظیمات ورود را در `~/.bash_profile` نگه دارید، از alias برای دستورهای کوتاه استفاده کنید و برای منطق پیچیده تابع بنویسید."],
        "printf '%s\\n' 'keep startup files small and idempotent'",
        "keep startup files small and idempotent",
        "alias در اسکریپت‌های غیرتعاملی به‌طور پیش‌فرض باز نمی‌شود مگر با `shopt -s expand_aliases`؛ برای کدهای قابل‌حمل تابع بهتر است.",
        "bash");

    add(614,
        "Aliases",
        "در این درس «Aliases» را بررسی می‌کنیم؛ پوسته تعاملی و ورودی، فایل‌های راه‌اندازی، گزینه‌ها و aliasها را توضیح می‌دهد.",
        ["Aliases: پوسته ورودی از terminal می‌خواند و خروجی را نشان می‌دهد؛ پوسته ورود فایل‌های `/etc/profile` و سپس یکی از `~/.bash_profile`، `~/.bash_login` یا `~/.profile` را می‌خواند.", "Aliases: پوسته تعاملی غیرورودی `~/.bashrc` را می‌خواند؛ `set` گزینه‌های پوسته و `shopt` گزینه‌های Bash را تغییر می‌دهند و aliasها میان‌بر نام فرمان‌اند.", "کاربرد عملی: تنظیمات تعاملی را در `~/.bashrc` و تنظیمات ورود را در `~/.bash_profile` نگه دارید، از alias برای دستورهای کوتاه استفاده کنید و برای منطق پیچیده تابع بنویسید."],
        "alias ll='ls -la'; alias ll",
        "alias ll='ls -la'",
        "alias در اسکریپت‌های غیرتعاملی به‌طور پیش‌فرض باز نمی‌شود مگر با `shopt -s expand_aliases`؛ برای کدهای قابل‌حمل تابع بهتر است.",
        "bash");

    add(615,
        "Defining Aliases",
        "در این درس «Defining Aliases» را بررسی می‌کنیم؛ پوسته تعاملی و ورودی، فایل‌های راه‌اندازی، گزینه‌ها و aliasها را توضیح می‌دهد.",
        ["Defining Aliases: پوسته ورودی از terminal می‌خواند و خروجی را نشان می‌دهد؛ پوسته ورود فایل‌های `/etc/profile` و سپس یکی از `~/.bash_profile`، `~/.bash_login` یا `~/.profile` را می‌خواند.", "Defining Aliases: پوسته تعاملی غیرورودی `~/.bashrc` را می‌خواند؛ `set` گزینه‌های پوسته و `shopt` گزینه‌های Bash را تغییر می‌دهند و aliasها میان‌بر نام فرمان‌اند.", "کاربرد عملی: تنظیمات تعاملی را در `~/.bashrc` و تنظیمات ورود را در `~/.bash_profile` نگه دارید، از alias برای دستورهای کوتاه استفاده کنید و برای منطق پیچیده تابع بنویسید."],
        "alias hi='echo hello'; hi; unalias hi",
        "hello",
        "alias در اسکریپت‌های غیرتعاملی به‌طور پیش‌فرض باز نمی‌شود مگر با `shopt -s expand_aliases`؛ برای کدهای قابل‌حمل تابع بهتر است.",
        "bash");

    add(616,
        "Removing Aliases",
        "در این درس «Removing Aliases» را بررسی می‌کنیم؛ پوسته تعاملی و ورودی، فایل‌های راه‌اندازی، گزینه‌ها و aliasها را توضیح می‌دهد.",
        ["Removing Aliases: پوسته ورودی از terminal می‌خواند و خروجی را نشان می‌دهد؛ پوسته ورود فایل‌های `/etc/profile` و سپس یکی از `~/.bash_profile`، `~/.bash_login` یا `~/.profile` را می‌خواند.", "Removing Aliases: پوسته تعاملی غیرورودی `~/.bashrc` را می‌خواند؛ `set` گزینه‌های پوسته و `shopt` گزینه‌های Bash را تغییر می‌دهند و aliasها میان‌بر نام فرمان‌اند.", "کاربرد عملی: تنظیمات تعاملی را در `~/.bashrc` و تنظیمات ورود را در `~/.bash_profile` نگه دارید، از alias برای دستورهای کوتاه استفاده کنید و برای منطق پیچیده تابع بنویسید."],
        "alias hi='echo hello'; unalias hi; type hi 2>/dev/null || echo removed",
        "removed",
        "alias در اسکریپت‌های غیرتعاملی به‌طور پیش‌فرض باز نمی‌شود مگر با `shopt -s expand_aliases`؛ برای کدهای قابل‌حمل تابع بهتر است.",
        "bash");

    add(617,
        "Alias Limitations",
        "در این درس «Alias Limitations» را بررسی می‌کنیم؛ پوسته تعاملی و ورودی، فایل‌های راه‌اندازی، گزینه‌ها و aliasها را توضیح می‌دهد.",
        ["Alias Limitations: پوسته ورودی از terminal می‌خواند و خروجی را نشان می‌دهد؛ پوسته ورود فایل‌های `/etc/profile` و سپس یکی از `~/.bash_profile`، `~/.bash_login` یا `~/.profile` را می‌خواند.", "Alias Limitations: پوسته تعاملی غیرورودی `~/.bashrc` را می‌خواند؛ `set` گزینه‌های پوسته و `shopt` گزینه‌های Bash را تغییر می‌دهند و aliasها میان‌بر نام فرمان‌اند.", "کاربرد عملی: تنظیمات تعاملی را در `~/.bashrc` و تنظیمات ورود را در `~/.bash_profile` نگه دارید، از alias برای دستورهای کوتاه استفاده کنید و برای منطق پیچیده تابع بنویسید."],
        "alias args='echo one two'; args three; unalias args",
        "one two three",
        "alias در اسکریپت‌های غیرتعاملی به‌طور پیش‌فرض باز نمی‌شود مگر با `shopt -s expand_aliases`؛ برای کدهای قابل‌حمل تابع بهتر است.",
        "bash");

    add(618,
        "Shell Functions vs Aliases",
        "در این درس «Shell Functions vs Aliases» را بررسی می‌کنیم؛ پوسته تعاملی و ورودی، فایل‌های راه‌اندازی، گزینه‌ها و aliasها را توضیح می‌دهد.",
        ["Shell Functions vs Aliases: پوسته ورودی از terminal می‌خواند و خروجی را نشان می‌دهد؛ پوسته ورود فایل‌های `/etc/profile` و سپس یکی از `~/.bash_profile`، `~/.bash_login` یا `~/.profile` را می‌خواند.", "Shell Functions vs Aliases: پوسته تعاملی غیرورودی `~/.bashrc` را می‌خواند؛ `set` گزینه‌های پوسته و `shopt` گزینه‌های Bash را تغییر می‌دهند و aliasها میان‌بر نام فرمان‌اند.", "کاربرد عملی: تنظیمات تعاملی را در `~/.bashrc` و تنظیمات ورود را در `~/.bash_profile` نگه دارید، از alias برای دستورهای کوتاه استفاده کنید و برای منطق پیچیده تابع بنویسید."],
        "f() { echo \"args:$*\"; }; f a b",
        "args:a b",
        "alias در اسکریپت‌های غیرتعاملی به‌طور پیش‌فرض باز نمی‌شود مگر با `shopt -s expand_aliases`؛ برای کدهای قابل‌حمل تابع بهتر است.",
        "bash");

})();
