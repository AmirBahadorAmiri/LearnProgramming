(function () {
    const add = bashGroup("02. Getting Started and Installation");

    add(16,
        "Installing Bash on Linux",
        "در این درس «Installing Bash on Linux» را بررسی می‌کنیم؛ راه‌های نصب، پیدا کردن و اجرای Bash را روی لینوکس، macOS و ویندوز مرور می‌کند.",
        ["Installing Bash on Linux: Bash معمولاً روی لینوکس از قبل نصب است؛ روی macOS نسخه سیستمی قدیمی‌تر است و می‌توان نسخه تازه‌تر را با Homebrew نصب کرد.", "Installing Bash on Linux: روی ویندوز می‌توان از WSL یا Git Bash استفاده کرد و باید مسیر اجرایی و پوسته پیش‌فرض را بررسی کرد.", "کاربرد عملی: نصب را با `bash --version` تأیید کنید و برای تغییر پوسته ورود از `chsh` و برای مشاهده مستندات از `man bash` کمک بگیرید."],
        "sudo apt update && sudo apt install -y bash",
        "Setting up bash (5.2.21-2ubuntu2) ...",
        "پیش از تغییر پوسته پیش‌فرض مطمئن شوید مسیر Bash در فهرست پوسته‌های مجاز `/etc/shells` ثبت شده است.",
        "bash");

    add(17,
        "Installing Bash on macOS",
        "در این درس «Installing Bash on macOS» را بررسی می‌کنیم؛ راه‌های نصب، پیدا کردن و اجرای Bash را روی لینوکس، macOS و ویندوز مرور می‌کند.",
        ["Installing Bash on macOS: Bash معمولاً روی لینوکس از قبل نصب است؛ روی macOS نسخه سیستمی قدیمی‌تر است و می‌توان نسخه تازه‌تر را با Homebrew نصب کرد.", "Installing Bash on macOS: روی ویندوز می‌توان از WSL یا Git Bash استفاده کرد و باید مسیر اجرایی و پوسته پیش‌فرض را بررسی کرد.", "کاربرد عملی: نصب را با `bash --version` تأیید کنید و برای تغییر پوسته ورود از `chsh` و برای مشاهده مستندات از `man bash` کمک بگیرید."],
        "brew install bash",
        "==> Pouring bash-5.2.37.arm64_sonoma.bottle.tar.gz",
        "پیش از تغییر پوسته پیش‌فرض مطمئن شوید مسیر Bash در فهرست پوسته‌های مجاز `/etc/shells` ثبت شده است.",
        "bash");

    add(18,
        "Bash on Windows",
        "در این درس «Bash on Windows» را بررسی می‌کنیم؛ راه‌های نصب، پیدا کردن و اجرای Bash را روی لینوکس، macOS و ویندوز مرور می‌کند.",
        ["Bash on Windows: Bash معمولاً روی لینوکس از قبل نصب است؛ روی macOS نسخه سیستمی قدیمی‌تر است و می‌توان نسخه تازه‌تر را با Homebrew نصب کرد.", "Bash on Windows: روی ویندوز می‌توان از WSL یا Git Bash استفاده کرد و باید مسیر اجرایی و پوسته پیش‌فرض را بررسی کرد.", "کاربرد عملی: نصب را با `bash --version` تأیید کنید و برای تغییر پوسته ورود از `chsh` و برای مشاهده مستندات از `man bash` کمک بگیرید."],
        "wsl --list --verbose",
        "  NAME      STATE           VERSION\n* Ubuntu    Running         2",
        "پیش از تغییر پوسته پیش‌فرض مطمئن شوید مسیر Bash در فهرست پوسته‌های مجاز `/etc/shells` ثبت شده است.",
        "bash");

    add(19,
        "WSL and Bash",
        "در این درس «WSL and Bash» را بررسی می‌کنیم؛ راه‌های نصب، پیدا کردن و اجرای Bash را روی لینوکس، macOS و ویندوز مرور می‌کند.",
        ["WSL and Bash: Bash معمولاً روی لینوکس از قبل نصب است؛ روی macOS نسخه سیستمی قدیمی‌تر است و می‌توان نسخه تازه‌تر را با Homebrew نصب کرد.", "WSL and Bash: روی ویندوز می‌توان از WSL یا Git Bash استفاده کرد و باید مسیر اجرایی و پوسته پیش‌فرض را بررسی کرد.", "کاربرد عملی: نصب را با `bash --version` تأیید کنید و برای تغییر پوسته ورود از `chsh` و برای مشاهده مستندات از `man bash` کمک بگیرید."],
        "wsl -d Ubuntu -- bash -lc 'echo \"$BASH_VERSION\"'",
        "5.2.21(1)-release",
        "پیش از تغییر پوسته پیش‌فرض مطمئن شوید مسیر Bash در فهرست پوسته‌های مجاز `/etc/shells` ثبت شده است.",
        "bash");

    add(20,
        "Git Bash",
        "در این درس «Git Bash» را بررسی می‌کنیم؛ راه‌های نصب، پیدا کردن و اجرای Bash را روی لینوکس، macOS و ویندوز مرور می‌کند.",
        ["Git Bash: Bash معمولاً روی لینوکس از قبل نصب است؛ روی macOS نسخه سیستمی قدیمی‌تر است و می‌توان نسخه تازه‌تر را با Homebrew نصب کرد.", "Git Bash: روی ویندوز می‌توان از WSL یا Git Bash استفاده کرد و باید مسیر اجرایی و پوسته پیش‌فرض را بررسی کرد.", "کاربرد عملی: نصب را با `bash --version` تأیید کنید و برای تغییر پوسته ورود از `chsh` و برای مشاهده مستندات از `man bash` کمک بگیرید."],
        "command -v bash && bash --version | head -n 1",
        "/usr/bin/bash\nGNU bash, version 5.2.21(1)-release (x86_64-pc-msys)",
        "پیش از تغییر پوسته پیش‌فرض مطمئن شوید مسیر Bash در فهرست پوسته‌های مجاز `/etc/shells` ثبت شده است.",
        "bash");

    add(21,
        "Checking the Bash Version",
        "در این درس «Checking the Bash Version» را بررسی می‌کنیم؛ راه‌های نصب، پیدا کردن و اجرای Bash را روی لینوکس، macOS و ویندوز مرور می‌کند.",
        ["Checking the Bash Version: Bash معمولاً روی لینوکس از قبل نصب است؛ روی macOS نسخه سیستمی قدیمی‌تر است و می‌توان نسخه تازه‌تر را با Homebrew نصب کرد.", "Checking the Bash Version: روی ویندوز می‌توان از WSL یا Git Bash استفاده کرد و باید مسیر اجرایی و پوسته پیش‌فرض را بررسی کرد.", "کاربرد عملی: نصب را با `bash --version` تأیید کنید و برای تغییر پوسته ورود از `chsh` و برای مشاهده مستندات از `man bash` کمک بگیرید."],
        "printf 'Bash version: %s\\n' \"${BASH_VERSION%%(*}\"",
        "Bash version: 5.2.21",
        "پیش از تغییر پوسته پیش‌فرض مطمئن شوید مسیر Bash در فهرست پوسته‌های مجاز `/etc/shells` ثبت شده است.",
        "bash");

    add(22,
        "Finding the Bash Executable",
        "در این درس «Finding the Bash Executable» را بررسی می‌کنیم؛ راه‌های نصب، پیدا کردن و اجرای Bash را روی لینوکس، macOS و ویندوز مرور می‌کند.",
        ["Finding the Bash Executable: Bash معمولاً روی لینوکس از قبل نصب است؛ روی macOS نسخه سیستمی قدیمی‌تر است و می‌توان نسخه تازه‌تر را با Homebrew نصب کرد.", "Finding the Bash Executable: روی ویندوز می‌توان از WSL یا Git Bash استفاده کرد و باید مسیر اجرایی و پوسته پیش‌فرض را بررسی کرد.", "کاربرد عملی: نصب را با `bash --version` تأیید کنید و برای تغییر پوسته ورود از `chsh` و برای مشاهده مستندات از `man bash` کمک بگیرید."],
        "command -v bash",
        "/usr/bin/bash",
        "پیش از تغییر پوسته پیش‌فرض مطمئن شوید مسیر Bash در فهرست پوسته‌های مجاز `/etc/shells` ثبت شده است.",
        "bash");

    add(23,
        "Choosing the Default Shell",
        "در این درس «Choosing the Default Shell» را بررسی می‌کنیم؛ راه‌های نصب، پیدا کردن و اجرای Bash را روی لینوکس، macOS و ویندوز مرور می‌کند.",
        ["Choosing the Default Shell: Bash معمولاً روی لینوکس از قبل نصب است؛ روی macOS نسخه سیستمی قدیمی‌تر است و می‌توان نسخه تازه‌تر را با Homebrew نصب کرد.", "Choosing the Default Shell: روی ویندوز می‌توان از WSL یا Git Bash استفاده کرد و باید مسیر اجرایی و پوسته پیش‌فرض را بررسی کرد.", "کاربرد عملی: نصب را با `bash --version` تأیید کنید و برای تغییر پوسته ورود از `chsh` و برای مشاهده مستندات از `man bash` کمک بگیرید."],
        "printf 'current=%s\\n' \"$SHELL\"",
        "current=/bin/bash",
        "پیش از تغییر پوسته پیش‌فرض مطمئن شوید مسیر Bash در فهرست پوسته‌های مجاز `/etc/shells` ثبت شده است.",
        "bash");

    add(24,
        "Changing the Login Shell",
        "در این درس «Changing the Login Shell» را بررسی می‌کنیم؛ راه‌های نصب، پیدا کردن و اجرای Bash را روی لینوکس، macOS و ویندوز مرور می‌کند.",
        ["Changing the Login Shell: Bash معمولاً روی لینوکس از قبل نصب است؛ روی macOS نسخه سیستمی قدیمی‌تر است و می‌توان نسخه تازه‌تر را با Homebrew نصب کرد.", "Changing the Login Shell: روی ویندوز می‌توان از WSL یا Git Bash استفاده کرد و باید مسیر اجرایی و پوسته پیش‌فرض را بررسی کرد.", "کاربرد عملی: نصب را با `bash --version` تأیید کنید و برای تغییر پوسته ورود از `chsh` و برای مشاهده مستندات از `man bash` کمک بگیرید."],
        "chsh -s /bin/bash",
        "Password: \nShell changed.",
        "پیش از تغییر پوسته پیش‌فرض مطمئن شوید مسیر Bash در فهرست پوسته‌های مجاز `/etc/shells` ثبت شده است.",
        "bash");

    add(25,
        "Starting Bash",
        "در این درس «Starting Bash» را بررسی می‌کنیم؛ راه‌های نصب، پیدا کردن و اجرای Bash را روی لینوکس، macOS و ویندوز مرور می‌کند.",
        ["Starting Bash: Bash معمولاً روی لینوکس از قبل نصب است؛ روی macOS نسخه سیستمی قدیمی‌تر است و می‌توان نسخه تازه‌تر را با Homebrew نصب کرد.", "Starting Bash: روی ویندوز می‌توان از WSL یا Git Bash استفاده کرد و باید مسیر اجرایی و پوسته پیش‌فرض را بررسی کرد.", "کاربرد عملی: نصب را با `bash --version` تأیید کنید و برای تغییر پوسته ورود از `chsh` و برای مشاهده مستندات از `man bash` کمک بگیرید."],
        "bash --noprofile --norc",
        "user@host:~$",
        "پیش از تغییر پوسته پیش‌فرض مطمئن شوید مسیر Bash در فهرست پوسته‌های مجاز `/etc/shells` ثبت شده است.",
        "bash");

    add(26,
        "Exiting Bash",
        "در این درس «Exiting Bash» را بررسی می‌کنیم؛ راه‌های نصب، پیدا کردن و اجرای Bash را روی لینوکس، macOS و ویندوز مرور می‌کند.",
        ["Exiting Bash: Bash معمولاً روی لینوکس از قبل نصب است؛ روی macOS نسخه سیستمی قدیمی‌تر است و می‌توان نسخه تازه‌تر را با Homebrew نصب کرد.", "Exiting Bash: روی ویندوز می‌توان از WSL یا Git Bash استفاده کرد و باید مسیر اجرایی و پوسته پیش‌فرض را بررسی کرد.", "کاربرد عملی: نصب را با `bash --version` تأیید کنید و برای تغییر پوسته ورود از `chsh` و برای مشاهده مستندات از `man bash` کمک بگیرید."],
        "bash -c 'echo before; exit 3'\nprintf 'status=%s\\n' \"$?\"",
        "before\nstatus=3",
        "پیش از تغییر پوسته پیش‌فرض مطمئن شوید مسیر Bash در فهرست پوسته‌های مجاز `/etc/shells` ثبت شده است.",
        "bash");

    add(27,
        "Bash Documentation",
        "در این درس «Bash Documentation» را بررسی می‌کنیم؛ راه‌های نصب، پیدا کردن و اجرای Bash را روی لینوکس، macOS و ویندوز مرور می‌کند.",
        ["Bash Documentation: Bash معمولاً روی لینوکس از قبل نصب است؛ روی macOS نسخه سیستمی قدیمی‌تر است و می‌توان نسخه تازه‌تر را با Homebrew نصب کرد.", "Bash Documentation: روی ویندوز می‌توان از WSL یا Git Bash استفاده کرد و باید مسیر اجرایی و پوسته پیش‌فرض را بررسی کرد.", "کاربرد عملی: نصب را با `bash --version` تأیید کنید و برای تغییر پوسته ورود از `chsh` و برای مشاهده مستندات از `man bash` کمک بگیرید."],
        "man bash | head -n 2",
        "BASH(1)                         General Commands Manual                        BASH(1)",
        "پیش از تغییر پوسته پیش‌فرض مطمئن شوید مسیر Bash در فهرست پوسته‌های مجاز `/etc/shells` ثبت شده است.",
        "bash");

    add(28,
        "The GNU Bash Reference Manual",
        "در این درس «The GNU Bash Reference Manual» را بررسی می‌کنیم؛ راه‌های نصب، پیدا کردن و اجرای Bash را روی لینوکس، macOS و ویندوز مرور می‌کند.",
        ["The GNU Bash Reference Manual: Bash معمولاً روی لینوکس از قبل نصب است؛ روی macOS نسخه سیستمی قدیمی‌تر است و می‌توان نسخه تازه‌تر را با Homebrew نصب کرد.", "The GNU Bash Reference Manual: روی ویندوز می‌توان از WSL یا Git Bash استفاده کرد و باید مسیر اجرایی و پوسته پیش‌فرض را بررسی کرد.", "کاربرد عملی: نصب را با `bash --version` تأیید کنید و برای تغییر پوسته ورود از `chsh` و برای مشاهده مستندات از `man bash` کمک بگیرید."],
        "info bash",
        "File: bash.info,  Node: Top,  Next: Introduction",
        "پیش از تغییر پوسته پیش‌فرض مطمئن شوید مسیر Bash در فهرست پوسته‌های مجاز `/etc/shells` ثبت شده است.",
        "bash");

    add(29,
        "Bash Help and man Pages",
        "در این درس «Bash Help and man Pages» را بررسی می‌کنیم؛ راه‌های نصب، پیدا کردن و اجرای Bash را روی لینوکس، macOS و ویندوز مرور می‌کند.",
        ["Bash Help and man Pages: Bash معمولاً روی لینوکس از قبل نصب است؛ روی macOS نسخه سیستمی قدیمی‌تر است و می‌توان نسخه تازه‌تر را با Homebrew نصب کرد.", "Bash Help and man Pages: روی ویندوز می‌توان از WSL یا Git Bash استفاده کرد و باید مسیر اجرایی و پوسته پیش‌فرض را بررسی کرد.", "کاربرد عملی: نصب را با `bash --version` تأیید کنید و برای تغییر پوسته ورود از `chsh` و برای مشاهده مستندات از `man bash` کمک بگیرید."],
        "help printf | head -n 2",
        "printf: printf [-v var] format [arguments]",
        "پیش از تغییر پوسته پیش‌فرض مطمئن شوید مسیر Bash در فهرست پوسته‌های مجاز `/etc/shells` ثبت شده است.",
        "bash");

})();
