(function () {
    const add = bashGroup("36. History, Readline and Command-Line Editing");

    add(619,
        "Command History",
        "در این درس «Command History» را بررسی می‌کنیم؛ تاریخچه فرمان‌ها، متغیرهای HIST، گسترش تاریخچه و ویرایش خط فرمان با Readline را مرور می‌کند.",
        ["Command History: Bash تاریخچه را در HISTFILE نگه می‌دارد و HISTSIZE/HISTFILESIZE اندازه آن را تعیین می‌کنند؛ `history` و `fc` دسترسی و ویرایش می‌دهند.", "Command History: History expansion با `!` رویدادها، کلمات و اصلاح‌گرها را بازمی‌آورد؛ Readline کلیدها، حالت Emacs/Vi و جستجوی تاریخچه را مدیریت می‌کند.", "کاربرد عملی: برای جلوگیری از ثبت فرمان‌های حساس `HISTCONTROL=ignorespace` را فعال کنید و فرمان را با فاصله شروع کنید، HISTIGNORE را تنظیم کنید و از `history -c` با احتیاط استفاده نمایید."],
        "history 2",
        "  101  history 2\n  102  printf done",
        "فرمان‌های دارای رمز یا توکن را در تاریخچه ذخیره نکنید؛ پاک کردن تاریخچه پس از ثبت، فایل HISTFILE را هم پاک نمی‌کند.",
        "bash");

    add(620,
        "HISTFILE",
        "در این درس «HISTFILE» را بررسی می‌کنیم؛ تاریخچه فرمان‌ها، متغیرهای HIST، گسترش تاریخچه و ویرایش خط فرمان با Readline را مرور می‌کند.",
        ["HISTFILE: Bash تاریخچه را در HISTFILE نگه می‌دارد و HISTSIZE/HISTFILESIZE اندازه آن را تعیین می‌کنند؛ `history` و `fc` دسترسی و ویرایش می‌دهند.", "HISTFILE: History expansion با `!` رویدادها، کلمات و اصلاح‌گرها را بازمی‌آورد؛ Readline کلیدها، حالت Emacs/Vi و جستجوی تاریخچه را مدیریت می‌کند.", "کاربرد عملی: برای جلوگیری از ثبت فرمان‌های حساس `HISTCONTROL=ignorespace` را فعال کنید و فرمان را با فاصله شروع کنید، HISTIGNORE را تنظیم کنید و از `history -c` با احتیاط استفاده نمایید."],
        "printf '%s\\n' \"$HISTFILE\"",
        "/home/user/.bash_history",
        "فرمان‌های دارای رمز یا توکن را در تاریخچه ذخیره نکنید؛ پاک کردن تاریخچه پس از ثبت، فایل HISTFILE را هم پاک نمی‌کند.",
        "bash");

    add(621,
        "HISTSIZE and HISTFILESIZE",
        "در این درس «HISTSIZE and HISTFILESIZE» را بررسی می‌کنیم؛ تاریخچه فرمان‌ها، متغیرهای HIST، گسترش تاریخچه و ویرایش خط فرمان با Readline را مرور می‌کند.",
        ["HISTSIZE and HISTFILESIZE: Bash تاریخچه را در HISTFILE نگه می‌دارد و HISTSIZE/HISTFILESIZE اندازه آن را تعیین می‌کنند؛ `history` و `fc` دسترسی و ویرایش می‌دهند.", "HISTSIZE and HISTFILESIZE: History expansion با `!` رویدادها، کلمات و اصلاح‌گرها را بازمی‌آورد؛ Readline کلیدها، حالت Emacs/Vi و جستجوی تاریخچه را مدیریت می‌کند.", "کاربرد عملی: برای جلوگیری از ثبت فرمان‌های حساس `HISTCONTROL=ignorespace` را فعال کنید و فرمان را با فاصله شروع کنید، HISTIGNORE را تنظیم کنید و از `history -c` با احتیاط استفاده نمایید."],
        "printf '%s %s\\n' \"$HISTSIZE\" \"$HISTFILESIZE\"",
        "1000 2000",
        "فرمان‌های دارای رمز یا توکن را در تاریخچه ذخیره نکنید؛ پاک کردن تاریخچه پس از ثبت، فایل HISTFILE را هم پاک نمی‌کند.",
        "bash");

    add(622,
        "history Builtin",
        "در این درس «history Builtin» را بررسی می‌کنیم؛ تاریخچه فرمان‌ها، متغیرهای HIST، گسترش تاریخچه و ویرایش خط فرمان با Readline را مرور می‌کند.",
        ["history Builtin: Bash تاریخچه را در HISTFILE نگه می‌دارد و HISTSIZE/HISTFILESIZE اندازه آن را تعیین می‌کنند؛ `history` و `fc` دسترسی و ویرایش می‌دهند.", "history Builtin: History expansion با `!` رویدادها، کلمات و اصلاح‌گرها را بازمی‌آورد؛ Readline کلیدها، حالت Emacs/Vi و جستجوی تاریخچه را مدیریت می‌کند.", "کاربرد عملی: برای جلوگیری از ثبت فرمان‌های حساس `HISTCONTROL=ignorespace` را فعال کنید و فرمان را با فاصله شروع کنید، HISTIGNORE را تنظیم کنید و از `history -c` با احتیاط استفاده نمایید."],
        "history | tail -n 2",
        "  101  history | tail -n 2\n  102  echo done",
        "فرمان‌های دارای رمز یا توکن را در تاریخچه ذخیره نکنید؛ پاک کردن تاریخچه پس از ثبت، فایل HISTFILE را هم پاک نمی‌کند.",
        "bash");

    add(623,
        "History Expansion",
        "در این درس «History Expansion» را بررسی می‌کنیم؛ تاریخچه فرمان‌ها، متغیرهای HIST، گسترش تاریخچه و ویرایش خط فرمان با Readline را مرور می‌کند.",
        ["History Expansion: Bash تاریخچه را در HISTFILE نگه می‌دارد و HISTSIZE/HISTFILESIZE اندازه آن را تعیین می‌کنند؛ `history` و `fc` دسترسی و ویرایش می‌دهند.", "History Expansion: History expansion با `!` رویدادها، کلمات و اصلاح‌گرها را بازمی‌آورد؛ Readline کلیدها، حالت Emacs/Vi و جستجوی تاریخچه را مدیریت می‌کند.", "کاربرد عملی: برای جلوگیری از ثبت فرمان‌های حساس `HISTCONTROL=ignorespace` را فعال کنید و فرمان را با فاصله شروع کنید، HISTIGNORE را تنظیم کنید و از `history -c` با احتیاط استفاده نمایید."],
        "printf '%s\\n' '!! repeats the previous command'",
        "!! repeats the previous command",
        "فرمان‌های دارای رمز یا توکن را در تاریخچه ذخیره نکنید؛ پاک کردن تاریخچه پس از ثبت، فایل HISTFILE را هم پاک نمی‌کند.",
        "bash");

    add(624,
        "Event Designators",
        "در این درس «Event Designators» را بررسی می‌کنیم؛ تاریخچه فرمان‌ها، متغیرهای HIST، گسترش تاریخچه و ویرایش خط فرمان با Readline را مرور می‌کند.",
        ["Event Designators: Bash تاریخچه را در HISTFILE نگه می‌دارد و HISTSIZE/HISTFILESIZE اندازه آن را تعیین می‌کنند؛ `history` و `fc` دسترسی و ویرایش می‌دهند.", "Event Designators: History expansion با `!` رویدادها، کلمات و اصلاح‌گرها را بازمی‌آورد؛ Readline کلیدها، حالت Emacs/Vi و جستجوی تاریخچه را مدیریت می‌کند.", "کاربرد عملی: برای جلوگیری از ثبت فرمان‌های حساس `HISTCONTROL=ignorespace` را فعال کنید و فرمان را با فاصله شروع کنید، HISTIGNORE را تنظیم کنید و از `history -c` با احتیاط استفاده نمایید."],
        "printf '%s\\n' '!$ last argument, !10 event 10'",
        "!$ last argument, !10 event 10",
        "فرمان‌های دارای رمز یا توکن را در تاریخچه ذخیره نکنید؛ پاک کردن تاریخچه پس از ثبت، فایل HISTFILE را هم پاک نمی‌کند.",
        "bash");

    add(625,
        "Word Designators",
        "در این درس «Word Designators» را بررسی می‌کنیم؛ تاریخچه فرمان‌ها، متغیرهای HIST، گسترش تاریخچه و ویرایش خط فرمان با Readline را مرور می‌کند.",
        ["Word Designators: Bash تاریخچه را در HISTFILE نگه می‌دارد و HISTSIZE/HISTFILESIZE اندازه آن را تعیین می‌کنند؛ `history` و `fc` دسترسی و ویرایش می‌دهند.", "Word Designators: History expansion با `!` رویدادها، کلمات و اصلاح‌گرها را بازمی‌آورد؛ Readline کلیدها، حالت Emacs/Vi و جستجوی تاریخچه را مدیریت می‌کند.", "کاربرد عملی: برای جلوگیری از ثبت فرمان‌های حساس `HISTCONTROL=ignorespace` را فعال کنید و فرمان را با فاصله شروع کنید، HISTIGNORE را تنظیم کنید و از `history -c` با احتیاط استفاده نمایید."],
        "printf '%s\\n' '!!:0 command, !!:1 first argument'",
        "!!:0 command, !!:1 first argument",
        "فرمان‌های دارای رمز یا توکن را در تاریخچه ذخیره نکنید؛ پاک کردن تاریخچه پس از ثبت، فایل HISTFILE را هم پاک نمی‌کند.",
        "bash");

    add(626,
        "History Modifiers",
        "در این درس «History Modifiers» را بررسی می‌کنیم؛ تاریخچه فرمان‌ها، متغیرهای HIST، گسترش تاریخچه و ویرایش خط فرمان با Readline را مرور می‌کند.",
        ["History Modifiers: Bash تاریخچه را در HISTFILE نگه می‌دارد و HISTSIZE/HISTFILESIZE اندازه آن را تعیین می‌کنند؛ `history` و `fc` دسترسی و ویرایش می‌دهند.", "History Modifiers: History expansion با `!` رویدادها، کلمات و اصلاح‌گرها را بازمی‌آورد؛ Readline کلیدها، حالت Emacs/Vi و جستجوی تاریخچه را مدیریت می‌کند.", "کاربرد عملی: برای جلوگیری از ثبت فرمان‌های حساس `HISTCONTROL=ignorespace` را فعال کنید و فرمان را با فاصله شروع کنید، HISTIGNORE را تنظیم کنید و از `history -c` با احتیاط استفاده نمایید."],
        "printf '%s\\n' '!!:s/old/new/ substitutes text'",
        "!!:s/old/new/ substitutes text",
        "فرمان‌های دارای رمز یا توکن را در تاریخچه ذخیره نکنید؛ پاک کردن تاریخچه پس از ثبت، فایل HISTFILE را هم پاک نمی‌کند.",
        "bash");

    add(627,
        "Ignoring Duplicate History Entries",
        "در این درس «Ignoring Duplicate History Entries» را بررسی می‌کنیم؛ تاریخچه فرمان‌ها، متغیرهای HIST، گسترش تاریخچه و ویرایش خط فرمان با Readline را مرور می‌کند.",
        ["Ignoring Duplicate History Entries: Bash تاریخچه را در HISTFILE نگه می‌دارد و HISTSIZE/HISTFILESIZE اندازه آن را تعیین می‌کنند؛ `history` و `fc` دسترسی و ویرایش می‌دهند.", "Ignoring Duplicate History Entries: History expansion با `!` رویدادها، کلمات و اصلاح‌گرها را بازمی‌آورد؛ Readline کلیدها، حالت Emacs/Vi و جستجوی تاریخچه را مدیریت می‌کند.", "کاربرد عملی: برای جلوگیری از ثبت فرمان‌های حساس `HISTCONTROL=ignorespace` را فعال کنید و فرمان را با فاصله شروع کنید، HISTIGNORE را تنظیم کنید و از `history -c` با احتیاط استفاده نمایید."],
        "HISTCONTROL=ignoredups; printf '%s\\n' \"$HISTCONTROL\"",
        "ignoredups",
        "فرمان‌های دارای رمز یا توکن را در تاریخچه ذخیره نکنید؛ پاک کردن تاریخچه پس از ثبت، فایل HISTFILE را هم پاک نمی‌کند.",
        "bash");

    add(628,
        "HISTCONTROL and HISTIGNORE",
        "در این درس «HISTCONTROL and HISTIGNORE» را بررسی می‌کنیم؛ تاریخچه فرمان‌ها، متغیرهای HIST، گسترش تاریخچه و ویرایش خط فرمان با Readline را مرور می‌کند.",
        ["HISTCONTROL and HISTIGNORE: Bash تاریخچه را در HISTFILE نگه می‌دارد و HISTSIZE/HISTFILESIZE اندازه آن را تعیین می‌کنند؛ `history` و `fc` دسترسی و ویرایش می‌دهند.", "HISTCONTROL and HISTIGNORE: History expansion با `!` رویدادها، کلمات و اصلاح‌گرها را بازمی‌آورد؛ Readline کلیدها، حالت Emacs/Vi و جستجوی تاریخچه را مدیریت می‌کند.", "کاربرد عملی: برای جلوگیری از ثبت فرمان‌های حساس `HISTCONTROL=ignorespace` را فعال کنید و فرمان را با فاصله شروع کنید، HISTIGNORE را تنظیم کنید و از `history -c` با احتیاط استفاده نمایید."],
        "HISTCONTROL=ignoreboth; HISTIGNORE='ls:cd'; printf '%s\\n' \"$HISTCONTROL\" \"$HISTIGNORE\"",
        "ignoreboth\nls:cd",
        "فرمان‌های دارای رمز یا توکن را در تاریخچه ذخیره نکنید؛ پاک کردن تاریخچه پس از ثبت، فایل HISTFILE را هم پاک نمی‌کند.",
        "bash");

    add(629,
        "Readline",
        "در این درس «Readline» را بررسی می‌کنیم؛ تاریخچه فرمان‌ها، متغیرهای HIST، گسترش تاریخچه و ویرایش خط فرمان با Readline را مرور می‌کند.",
        ["Readline: Bash تاریخچه را در HISTFILE نگه می‌دارد و HISTSIZE/HISTFILESIZE اندازه آن را تعیین می‌کنند؛ `history` و `fc` دسترسی و ویرایش می‌دهند.", "Readline: History expansion با `!` رویدادها، کلمات و اصلاح‌گرها را بازمی‌آورد؛ Readline کلیدها، حالت Emacs/Vi و جستجوی تاریخچه را مدیریت می‌کند.", "کاربرد عملی: برای جلوگیری از ثبت فرمان‌های حساس `HISTCONTROL=ignorespace` را فعال کنید و فرمان را با فاصله شروع کنید، HISTIGNORE را تنظیم کنید و از `history -c` با احتیاط استفاده نمایید."],
        "printf '%s\\n' 'Readline handles line editing'",
        "Readline handles line editing",
        "فرمان‌های دارای رمز یا توکن را در تاریخچه ذخیره نکنید؛ پاک کردن تاریخچه پس از ثبت، فایل HISTFILE را هم پاک نمی‌کند.",
        "bash");

    add(630,
        "Readline Key Bindings",
        "در این درس «Readline Key Bindings» را بررسی می‌کنیم؛ تاریخچه فرمان‌ها، متغیرهای HIST، گسترش تاریخچه و ویرایش خط فرمان با Readline را مرور می‌کند.",
        ["Readline Key Bindings: Bash تاریخچه را در HISTFILE نگه می‌دارد و HISTSIZE/HISTFILESIZE اندازه آن را تعیین می‌کنند؛ `history` و `fc` دسترسی و ویرایش می‌دهند.", "Readline Key Bindings: History expansion با `!` رویدادها، کلمات و اصلاح‌گرها را بازمی‌آورد؛ Readline کلیدها، حالت Emacs/Vi و جستجوی تاریخچه را مدیریت می‌کند.", "کاربرد عملی: برای جلوگیری از ثبت فرمان‌های حساس `HISTCONTROL=ignorespace` را فعال کنید و فرمان را با فاصله شروع کنید، HISTIGNORE را تنظیم کنید و از `history -c` با احتیاط استفاده نمایید."],
        "bind -p | grep 'beginning-of-line' | head -n 1",
        "\"\\C-a\": beginning-of-line",
        "فرمان‌های دارای رمز یا توکن را در تاریخچه ذخیره نکنید؛ پاک کردن تاریخچه پس از ثبت، فایل HISTFILE را هم پاک نمی‌کند.",
        "bash");

    add(631,
        "Emacs Editing Mode",
        "در این درس «Emacs Editing Mode» را بررسی می‌کنیم؛ تاریخچه فرمان‌ها، متغیرهای HIST، گسترش تاریخچه و ویرایش خط فرمان با Readline را مرور می‌کند.",
        ["Emacs Editing Mode: Bash تاریخچه را در HISTFILE نگه می‌دارد و HISTSIZE/HISTFILESIZE اندازه آن را تعیین می‌کنند؛ `history` و `fc` دسترسی و ویرایش می‌دهند.", "Emacs Editing Mode: History expansion با `!` رویدادها، کلمات و اصلاح‌گرها را بازمی‌آورد؛ Readline کلیدها، حالت Emacs/Vi و جستجوی تاریخچه را مدیریت می‌کند.", "کاربرد عملی: برای جلوگیری از ثبت فرمان‌های حساس `HISTCONTROL=ignorespace` را فعال کنید و فرمان را با فاصله شروع کنید، HISTIGNORE را تنظیم کنید و از `history -c` با احتیاط استفاده نمایید."],
        "set -o emacs; set -o | grep emacs",
        "emacs          \ton",
        "فرمان‌های دارای رمز یا توکن را در تاریخچه ذخیره نکنید؛ پاک کردن تاریخچه پس از ثبت، فایل HISTFILE را هم پاک نمی‌کند.",
        "bash");

    add(632,
        "Vi Editing Mode",
        "در این درس «Vi Editing Mode» را بررسی می‌کنیم؛ تاریخچه فرمان‌ها، متغیرهای HIST، گسترش تاریخچه و ویرایش خط فرمان با Readline را مرور می‌کند.",
        ["Vi Editing Mode: Bash تاریخچه را در HISTFILE نگه می‌دارد و HISTSIZE/HISTFILESIZE اندازه آن را تعیین می‌کنند؛ `history` و `fc` دسترسی و ویرایش می‌دهند.", "Vi Editing Mode: History expansion با `!` رویدادها، کلمات و اصلاح‌گرها را بازمی‌آورد؛ Readline کلیدها، حالت Emacs/Vi و جستجوی تاریخچه را مدیریت می‌کند.", "کاربرد عملی: برای جلوگیری از ثبت فرمان‌های حساس `HISTCONTROL=ignorespace` را فعال کنید و فرمان را با فاصله شروع کنید، HISTIGNORE را تنظیم کنید و از `history -c` با احتیاط استفاده نمایید."],
        "set -o vi; set -o | grep vi",
        "vi             \ton",
        "فرمان‌های دارای رمز یا توکن را در تاریخچه ذخیره نکنید؛ پاک کردن تاریخچه پس از ثبت، فایل HISTFILE را هم پاک نمی‌کند.",
        "bash");

    add(633,
        "Searching Command History",
        "در این درس «Searching Command History» را بررسی می‌کنیم؛ تاریخچه فرمان‌ها، متغیرهای HIST، گسترش تاریخچه و ویرایش خط فرمان با Readline را مرور می‌کند.",
        ["Searching Command History: Bash تاریخچه را در HISTFILE نگه می‌دارد و HISTSIZE/HISTFILESIZE اندازه آن را تعیین می‌کنند؛ `history` و `fc` دسترسی و ویرایش می‌دهند.", "Searching Command History: History expansion با `!` رویدادها، کلمات و اصلاح‌گرها را بازمی‌آورد؛ Readline کلیدها، حالت Emacs/Vi و جستجوی تاریخچه را مدیریت می‌کند.", "کاربرد عملی: برای جلوگیری از ثبت فرمان‌های حساس `HISTCONTROL=ignorespace` را فعال کنید و فرمان را با فاصله شروع کنید، HISTIGNORE را تنظیم کنید و از `history -c` با احتیاط استفاده نمایید."],
        "printf '%s\\n' 'Ctrl+R searches history backward'",
        "Ctrl+R searches history backward",
        "فرمان‌های دارای رمز یا توکن را در تاریخچه ذخیره نکنید؛ پاک کردن تاریخچه پس از ثبت، فایل HISTFILE را هم پاک نمی‌کند.",
        "bash");

    add(634,
        "Editing the Current Command",
        "در این درس «Editing the Current Command» را بررسی می‌کنیم؛ تاریخچه فرمان‌ها، متغیرهای HIST، گسترش تاریخچه و ویرایش خط فرمان با Readline را مرور می‌کند.",
        ["Editing the Current Command: Bash تاریخچه را در HISTFILE نگه می‌دارد و HISTSIZE/HISTFILESIZE اندازه آن را تعیین می‌کنند؛ `history` و `fc` دسترسی و ویرایش می‌دهند.", "Editing the Current Command: History expansion با `!` رویدادها، کلمات و اصلاح‌گرها را بازمی‌آورد؛ Readline کلیدها، حالت Emacs/Vi و جستجوی تاریخچه را مدیریت می‌کند.", "کاربرد عملی: برای جلوگیری از ثبت فرمان‌های حساس `HISTCONTROL=ignorespace` را فعال کنید و فرمان را با فاصله شروع کنید، HISTIGNORE را تنظیم کنید و از `history -c` با احتیاط استفاده نمایید."],
        "printf '%s\\n' 'Ctrl+A beginning, Ctrl+E end, Alt+B back word'",
        "Ctrl+A beginning, Ctrl+E end, Alt+B back word",
        "فرمان‌های دارای رمز یا توکن را در تاریخچه ذخیره نکنید؛ پاک کردن تاریخچه پس از ثبت، فایل HISTFILE را هم پاک نمی‌کند.",
        "bash");

    add(635,
        "Readline Configuration",
        "در این درس «Readline Configuration» را بررسی می‌کنیم؛ تاریخچه فرمان‌ها، متغیرهای HIST، گسترش تاریخچه و ویرایش خط فرمان با Readline را مرور می‌کند.",
        ["Readline Configuration: Bash تاریخچه را در HISTFILE نگه می‌دارد و HISTSIZE/HISTFILESIZE اندازه آن را تعیین می‌کنند؛ `history` و `fc` دسترسی و ویرایش می‌دهند.", "Readline Configuration: History expansion با `!` رویدادها، کلمات و اصلاح‌گرها را بازمی‌آورد؛ Readline کلیدها، حالت Emacs/Vi و جستجوی تاریخچه را مدیریت می‌کند.", "کاربرد عملی: برای جلوگیری از ثبت فرمان‌های حساس `HISTCONTROL=ignorespace` را فعال کنید و فرمان را با فاصله شروع کنید، HISTIGNORE را تنظیم کنید و از `history -c` با احتیاط استفاده نمایید."],
        "[[ -f ~/.inputrc ]] && head -n 2 ~/.inputrc || echo 'default inputrc'",
        "default inputrc",
        "فرمان‌های دارای رمز یا توکن را در تاریخچه ذخیره نکنید؛ پاک کردن تاریخچه پس از ثبت، فایل HISTFILE را هم پاک نمی‌کند.",
        "bash");

})();
