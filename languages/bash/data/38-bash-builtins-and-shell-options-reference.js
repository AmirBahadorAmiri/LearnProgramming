(function () {
    const add = bashGroup("38. Bash Builtins and Shell Options Reference");

    add(653,
        "Bourne Shell Builtins",
        "در این درس «Bourne Shell Builtins» را بررسی می‌کنیم؛ مرور فشرده builtinهای Bash و شل، کلمات رزروشده و گزینه‌های مهم را ارائه می‌کند.",
        ["Bourne Shell Builtins: دستورهای داخلی مانند `cd`، `echo`، `printf`، `read`، `declare`، `local`، `export`، `unset`، `set`، `shopt` و `trap` بدون پردازش خارجی در پوسته اجرا می‌شوند.", "Bourne Shell Builtins: کلمات رزروشده مانند `if`، `for`، `while`، `case`، `function` و `{}` نحو زبان‌اند نه فرمان؛ `enable` builtinها را فعال یا غیرفعال می‌کند.", "کاربرد عملی: برای دیدن مستندات داخلی از `help name` و برای دیدن نوع از `type -a name` استفاده کنید؛ هنگام نوشتن اسکریپت قابل‌حمل به تفاوت builtin و فرمان خارجی توجه کنید."],
        "type -t cd echo read",
        "builtin\nbuiltin\nbuiltin",
        "خروجی `help` فقط برای builtinهاست؛ برای فرمان‌های خارجی از `man` یا `--help` استفاده کنید.",
        "bash");

    add(654,
        "Bash Builtins",
        "در این درس «Bash Builtins» را بررسی می‌کنیم؛ مرور فشرده builtinهای Bash و شل، کلمات رزروشده و گزینه‌های مهم را ارائه می‌کند.",
        ["Bash Builtins: دستورهای داخلی مانند `cd`، `echo`، `printf`، `read`، `declare`، `local`، `export`، `unset`، `set`، `shopt` و `trap` بدون پردازش خارجی در پوسته اجرا می‌شوند.", "Bash Builtins: کلمات رزروشده مانند `if`، `for`، `while`، `case`، `function` و `{}` نحو زبان‌اند نه فرمان؛ `enable` builtinها را فعال یا غیرفعال می‌کند.", "کاربرد عملی: برای دیدن مستندات داخلی از `help name` و برای دیدن نوع از `type -a name` استفاده کنید؛ هنگام نوشتن اسکریپت قابل‌حمل به تفاوت builtin و فرمان خارجی توجه کنید."],
        "help -s read",
        "read: read [-ers] [-a array] [-d delim] [-i text] [-n nchars] [-N nchars] [-p prompt] [-t timeout] [-u fd] [name ...]",
        "خروجی `help` فقط برای builtinهاست؛ برای فرمان‌های خارجی از `man` یا `--help` استفاده کنید.",
        "bash");

    add(655,
        ": and true",
        "در این درس «: and true» را بررسی می‌کنیم؛ مرور فشرده builtinهای Bash و شل، کلمات رزروشده و گزینه‌های مهم را ارائه می‌کند.",
        [": and true: دستورهای داخلی مانند `cd`، `echo`، `printf`، `read`، `declare`، `local`، `export`، `unset`، `set`، `shopt` و `trap` بدون پردازش خارجی در پوسته اجرا می‌شوند.", ": and true: کلمات رزروشده مانند `if`، `for`، `while`، `case`، `function` و `{}` نحو زبان‌اند نه فرمان؛ `enable` builtinها را فعال یا غیرفعال می‌کند.", "کاربرد عملی: برای دیدن مستندات داخلی از `help name` و برای دیدن نوع از `type -a name` استفاده کنید؛ هنگام نوشتن اسکریپت قابل‌حمل به تفاوت builtin و فرمان خارجی توجه کنید."],
        ":; true; printf '%s\\n' \"$?\"",
        "0",
        "خروجی `help` فقط برای builtinهاست؛ برای فرمان‌های خارجی از `man` یا `--help` استفاده کنید.",
        "bash");

    add(656,
        "false",
        "در این درس «false» را بررسی می‌کنیم؛ مرور فشرده builtinهای Bash و شل، کلمات رزروشده و گزینه‌های مهم را ارائه می‌کند.",
        ["false: دستورهای داخلی مانند `cd`، `echo`، `printf`، `read`، `declare`، `local`، `export`، `unset`، `set`، `shopt` و `trap` بدون پردازش خارجی در پوسته اجرا می‌شوند.", "false: کلمات رزروشده مانند `if`، `for`، `while`، `case`، `function` و `{}` نحو زبان‌اند نه فرمان؛ `enable` builtinها را فعال یا غیرفعال می‌کند.", "کاربرد عملی: برای دیدن مستندات داخلی از `help name` و برای دیدن نوع از `type -a name` استفاده کنید؛ هنگام نوشتن اسکریپت قابل‌حمل به تفاوت builtin و فرمان خارجی توجه کنید."],
        "false; printf '%s\\n' \"$?\"",
        "1",
        "خروجی `help` فقط برای builtinهاست؛ برای فرمان‌های خارجی از `man` یا `--help` استفاده کنید.",
        "bash");

    add(657,
        "break and continue",
        "در این درس «break and continue» را بررسی می‌کنیم؛ مرور فشرده builtinهای Bash و شل، کلمات رزروشده و گزینه‌های مهم را ارائه می‌کند.",
        ["break and continue: دستورهای داخلی مانند `cd`، `echo`، `printf`، `read`، `declare`، `local`، `export`، `unset`، `set`، `shopt` و `trap` بدون پردازش خارجی در پوسته اجرا می‌شوند.", "break and continue: کلمات رزروشده مانند `if`، `for`، `while`، `case`، `function` و `{}` نحو زبان‌اند نه فرمان؛ `enable` builtinها را فعال یا غیرفعال می‌کند.", "کاربرد عملی: برای دیدن مستندات داخلی از `help name` و برای دیدن نوع از `type -a name` استفاده کنید؛ هنگام نوشتن اسکریپت قابل‌حمل به تفاوت builtin و فرمان خارجی توجه کنید."],
        "for n in 1 2 3; do ((n==2)) && continue; ((n==3)) && break; echo \"$n\"; done",
        "1",
        "خروجی `help` فقط برای builtinهاست؛ برای فرمان‌های خارجی از `man` یا `--help` استفاده کنید.",
        "bash");

    add(658,
        "cd and pwd",
        "در این درس «cd and pwd» را بررسی می‌کنیم؛ مرور فشرده builtinهای Bash و شل، کلمات رزروشده و گزینه‌های مهم را ارائه می‌کند.",
        ["cd and pwd: دستورهای داخلی مانند `cd`، `echo`، `printf`، `read`، `declare`، `local`، `export`، `unset`، `set`، `shopt` و `trap` بدون پردازش خارجی در پوسته اجرا می‌شوند.", "cd and pwd: کلمات رزروشده مانند `if`، `for`، `while`، `case`، `function` و `{}` نحو زبان‌اند نه فرمان؛ `enable` builtinها را فعال یا غیرفعال می‌کند.", "کاربرد عملی: برای دیدن مستندات داخلی از `help name` و برای دیدن نوع از `type -a name` استفاده کنید؛ هنگام نوشتن اسکریپت قابل‌حمل به تفاوت builtin و فرمان خارجی توجه کنید."],
        "cd /tmp; pwd; cd - >/dev/null",
        "/tmp",
        "خروجی `help` فقط برای builtinهاست؛ برای فرمان‌های خارجی از `man` یا `--help` استفاده کنید.",
        "bash");

    add(659,
        "echo and printf",
        "در این درس «echo and printf» را بررسی می‌کنیم؛ مرور فشرده builtinهای Bash و شل، کلمات رزروشده و گزینه‌های مهم را ارائه می‌کند.",
        ["echo and printf: دستورهای داخلی مانند `cd`، `echo`، `printf`، `read`، `declare`، `local`، `export`، `unset`، `set`، `shopt` و `trap` بدون پردازش خارجی در پوسته اجرا می‌شوند.", "echo and printf: کلمات رزروشده مانند `if`، `for`، `while`، `case`، `function` و `{}` نحو زبان‌اند نه فرمان؛ `enable` builtinها را فعال یا غیرفعال می‌کند.", "کاربرد عملی: برای دیدن مستندات داخلی از `help name` و برای دیدن نوع از `type -a name` استفاده کنید؛ هنگام نوشتن اسکریپت قابل‌حمل به تفاوت builtin و فرمان خارجی توجه کنید."],
        "echo hello; printf '%s\\n' world",
        "hello\nworld",
        "خروجی `help` فقط برای builtinهاست؛ برای فرمان‌های خارجی از `man` یا `--help` استفاده کنید.",
        "bash");

    add(660,
        "read and mapfile",
        "در این درس «read and mapfile» را بررسی می‌کنیم؛ مرور فشرده builtinهای Bash و شل، کلمات رزروشده و گزینه‌های مهم را ارائه می‌کند.",
        ["read and mapfile: دستورهای داخلی مانند `cd`، `echo`، `printf`، `read`، `declare`، `local`، `export`، `unset`، `set`، `shopt` و `trap` بدون پردازش خارجی در پوسته اجرا می‌شوند.", "read and mapfile: کلمات رزروشده مانند `if`، `for`، `while`، `case`، `function` و `{}` نحو زبان‌اند نه فرمان؛ `enable` builtinها را فعال یا غیرفعال می‌کند.", "کاربرد عملی: برای دیدن مستندات داخلی از `help name` و برای دیدن نوع از `type -a name` استفاده کنید؛ هنگام نوشتن اسکریپت قابل‌حمل به تفاوت builtin و فرمان خارجی توجه کنید."],
        "printf 'a\\nb\\n' | { mapfile -t arr; echo \"${#arr[@]}\"; }",
        "2",
        "خروجی `help` فقط برای builtinهاست؛ برای فرمان‌های خارجی از `man` یا `--help` استفاده کنید.",
        "bash");

    add(661,
        "declare and typeset",
        "در این درس «declare and typeset» را بررسی می‌کنیم؛ مرور فشرده builtinهای Bash و شل، کلمات رزروشده و گزینه‌های مهم را ارائه می‌کند.",
        ["declare and typeset: دستورهای داخلی مانند `cd`، `echo`، `printf`، `read`، `declare`، `local`، `export`، `unset`، `set`، `shopt` و `trap` بدون پردازش خارجی در پوسته اجرا می‌شوند.", "declare and typeset: کلمات رزروشده مانند `if`، `for`، `while`، `case`، `function` و `{}` نحو زبان‌اند نه فرمان؛ `enable` builtinها را فعال یا غیرفعال می‌کند.", "کاربرد عملی: برای دیدن مستندات داخلی از `help name` و برای دیدن نوع از `type -a name` استفاده کنید؛ هنگام نوشتن اسکریپت قابل‌حمل به تفاوت builtin و فرمان خارجی توجه کنید."],
        "declare -i n=3; typeset -u s=hi; printf '%s %s\\n' \"$n\" \"$s\"",
        "3 HI",
        "خروجی `help` فقط برای builtinهاست؛ برای فرمان‌های خارجی از `man` یا `--help` استفاده کنید.",
        "bash");

    add(662,
        "local and readonly",
        "در این درس «local and readonly» را بررسی می‌کنیم؛ مرور فشرده builtinهای Bash و شل، کلمات رزروشده و گزینه‌های مهم را ارائه می‌کند.",
        ["local and readonly: دستورهای داخلی مانند `cd`، `echo`، `printf`، `read`، `declare`، `local`، `export`، `unset`، `set`، `shopt` و `trap` بدون پردازش خارجی در پوسته اجرا می‌شوند.", "local and readonly: کلمات رزروشده مانند `if`، `for`، `while`، `case`، `function` و `{}` نحو زبان‌اند نه فرمان؛ `enable` builtinها را فعال یا غیرفعال می‌کند.", "کاربرد عملی: برای دیدن مستندات داخلی از `help name` و برای دیدن نوع از `type -a name` استفاده کنید؛ هنگام نوشتن اسکریپت قابل‌حمل به تفاوت builtin و فرمان خارجی توجه کنید."],
        "f() { local x=1; readonly y=2; echo \"$x$y\"; }; f",
        "12",
        "خروجی `help` فقط برای builtinهاست؛ برای فرمان‌های خارجی از `man` یا `--help` استفاده کنید.",
        "bash");

    add(663,
        "export and unset",
        "در این درس «export and unset» را بررسی می‌کنیم؛ مرور فشرده builtinهای Bash و شل، کلمات رزروشده و گزینه‌های مهم را ارائه می‌کند.",
        ["export and unset: دستورهای داخلی مانند `cd`، `echo`، `printf`، `read`، `declare`، `local`، `export`، `unset`، `set`، `shopt` و `trap` بدون پردازش خارجی در پوسته اجرا می‌شوند.", "export and unset: کلمات رزروشده مانند `if`، `for`، `while`، `case`، `function` و `{}` نحو زبان‌اند نه فرمان؛ `enable` builtinها را فعال یا غیرفعال می‌کند.", "کاربرد عملی: برای دیدن مستندات داخلی از `help name` و برای دیدن نوع از `type -a name` استفاده کنید؛ هنگام نوشتن اسکریپت قابل‌حمل به تفاوت builtin و فرمان خارجی توجه کنید."],
        "export A=1; echo \"$A\"; unset A; echo \"${A:-none}\"",
        "1\nnone",
        "خروجی `help` فقط برای builtinهاست؛ برای فرمان‌های خارجی از `man` یا `--help` استفاده کنید.",
        "bash");

    add(664,
        "getopts",
        "در این درس «getopts» را بررسی می‌کنیم؛ مرور فشرده builtinهای Bash و شل، کلمات رزروشده و گزینه‌های مهم را ارائه می‌کند.",
        ["getopts: دستورهای داخلی مانند `cd`، `echo`، `printf`، `read`، `declare`، `local`، `export`، `unset`، `set`، `shopt` و `trap` بدون پردازش خارجی در پوسته اجرا می‌شوند.", "getopts: کلمات رزروشده مانند `if`، `for`، `while`، `case`، `function` و `{}` نحو زبان‌اند نه فرمان؛ `enable` builtinها را فعال یا غیرفعال می‌کند.", "کاربرد عملی: برای دیدن مستندات داخلی از `help name` و برای دیدن نوع از `type -a name` استفاده کنید؛ هنگام نوشتن اسکریپت قابل‌حمل به تفاوت builtin و فرمان خارجی توجه کنید."],
        "set -- -a; while getopts ':a' o; do echo \"$o\"; done",
        "a",
        "خروجی `help` فقط برای builtinهاست؛ برای فرمان‌های خارجی از `man` یا `--help` استفاده کنید.",
        "bash");

    add(665,
        "hash and type",
        "در این درس «hash and type» را بررسی می‌کنیم؛ مرور فشرده builtinهای Bash و شل، کلمات رزروشده و گزینه‌های مهم را ارائه می‌کند.",
        ["hash and type: دستورهای داخلی مانند `cd`، `echo`، `printf`، `read`، `declare`، `local`، `export`، `unset`، `set`، `shopt` و `trap` بدون پردازش خارجی در پوسته اجرا می‌شوند.", "hash and type: کلمات رزروشده مانند `if`، `for`، `while`، `case`، `function` و `{}` نحو زبان‌اند نه فرمان؛ `enable` builtinها را فعال یا غیرفعال می‌کند.", "کاربرد عملی: برای دیدن مستندات داخلی از `help name` و برای دیدن نوع از `type -a name` استفاده کنید؛ هنگام نوشتن اسکریپت قابل‌حمل به تفاوت builtin و فرمان خارجی توجه کنید."],
        "hash -r; type -t echo",
        "builtin",
        "خروجی `help` فقط برای builtinهاست؛ برای فرمان‌های خارجی از `man` یا `--help` استفاده کنید.",
        "bash");

    add(666,
        "history and fc",
        "در این درس «history and fc» را بررسی می‌کنیم؛ مرور فشرده builtinهای Bash و شل، کلمات رزروشده و گزینه‌های مهم را ارائه می‌کند.",
        ["history and fc: دستورهای داخلی مانند `cd`، `echo`، `printf`، `read`، `declare`، `local`، `export`، `unset`، `set`، `shopt` و `trap` بدون پردازش خارجی در پوسته اجرا می‌شوند.", "history and fc: کلمات رزروشده مانند `if`، `for`، `while`، `case`، `function` و `{}` نحو زبان‌اند نه فرمان؛ `enable` builtinها را فعال یا غیرفعال می‌کند.", "کاربرد عملی: برای دیدن مستندات داخلی از `help name` و برای دیدن نوع از `type -a name` استفاده کنید؛ هنگام نوشتن اسکریپت قابل‌حمل به تفاوت builtin و فرمان خارجی توجه کنید."],
        "printf '%s\\n' 'use history and fc to edit commands'",
        "use history and fc to edit commands",
        "خروجی `help` فقط برای builtinهاست؛ برای فرمان‌های خارجی از `man` یا `--help` استفاده کنید.",
        "bash");

    add(667,
        "set",
        "در این درس «set» را بررسی می‌کنیم؛ مرور فشرده builtinهای Bash و شل، کلمات رزروشده و گزینه‌های مهم را ارائه می‌کند.",
        ["set: دستورهای داخلی مانند `cd`، `echo`، `printf`، `read`، `declare`، `local`، `export`، `unset`، `set`، `shopt` و `trap` بدون پردازش خارجی در پوسته اجرا می‌شوند.", "set: کلمات رزروشده مانند `if`، `for`، `while`، `case`، `function` و `{}` نحو زبان‌اند نه فرمان؛ `enable` builtinها را فعال یا غیرفعال می‌کند.", "کاربرد عملی: برای دیدن مستندات داخلی از `help name` و برای دیدن نوع از `type -a name` استفاده کنید؛ هنگام نوشتن اسکریپت قابل‌حمل به تفاوت builtin و فرمان خارجی توجه کنید."],
        "set -o pipefail; set -o | grep pipefail",
        "pipefail       \ton",
        "خروجی `help` فقط برای builtinهاست؛ برای فرمان‌های خارجی از `man` یا `--help` استفاده کنید.",
        "bash");

    add(668,
        "shopt",
        "در این درس «shopt» را بررسی می‌کنیم؛ مرور فشرده builtinهای Bash و شل، کلمات رزروشده و گزینه‌های مهم را ارائه می‌کند.",
        ["shopt: دستورهای داخلی مانند `cd`، `echo`، `printf`، `read`، `declare`، `local`، `export`، `unset`، `set`، `shopt` و `trap` بدون پردازش خارجی در پوسته اجرا می‌شوند.", "shopt: کلمات رزروشده مانند `if`، `for`، `while`، `case`، `function` و `{}` نحو زبان‌اند نه فرمان؛ `enable` builtinها را فعال یا غیرفعال می‌کند.", "کاربرد عملی: برای دیدن مستندات داخلی از `help name` و برای دیدن نوع از `type -a name` استفاده کنید؛ هنگام نوشتن اسکریپت قابل‌حمل به تفاوت builtin و فرمان خارجی توجه کنید."],
        "shopt -s nullglob; shopt -q nullglob && echo on",
        "on",
        "خروجی `help` فقط برای builtinهاست؛ برای فرمان‌های خارجی از `man` یا `--help` استفاده کنید.",
        "bash");

    add(669,
        "enable",
        "در این درس «enable» را بررسی می‌کنیم؛ مرور فشرده builtinهای Bash و شل، کلمات رزروشده و گزینه‌های مهم را ارائه می‌کند.",
        ["enable: دستورهای داخلی مانند `cd`، `echo`، `printf`، `read`، `declare`، `local`، `export`، `unset`، `set`، `shopt` و `trap` بدون پردازش خارجی در پوسته اجرا می‌شوند.", "enable: کلمات رزروشده مانند `if`، `for`، `while`، `case`، `function` و `{}` نحو زبان‌اند نه فرمان؛ `enable` builtinها را فعال یا غیرفعال می‌کند.", "کاربرد عملی: برای دیدن مستندات داخلی از `help name` و برای دیدن نوع از `type -a name` استفاده کنید؛ هنگام نوشتن اسکریپت قابل‌حمل به تفاوت builtin و فرمان خارجی توجه کنید."],
        "enable -n echo; enable echo; type -t echo",
        "builtin",
        "خروجی `help` فقط برای builtinهاست؛ برای فرمان‌های خارجی از `man` یا `--help` استفاده کنید.",
        "bash");

    add(670,
        "help",
        "در این درس «help» را بررسی می‌کنیم؛ مرور فشرده builtinهای Bash و شل، کلمات رزروشده و گزینه‌های مهم را ارائه می‌کند.",
        ["help: دستورهای داخلی مانند `cd`، `echo`، `printf`، `read`، `declare`، `local`، `export`، `unset`، `set`، `shopt` و `trap` بدون پردازش خارجی در پوسته اجرا می‌شوند.", "help: کلمات رزروشده مانند `if`، `for`، `while`، `case`، `function` و `{}` نحو زبان‌اند نه فرمان؛ `enable` builtinها را فعال یا غیرفعال می‌کند.", "کاربرد عملی: برای دیدن مستندات داخلی از `help name` و برای دیدن نوع از `type -a name` استفاده کنید؛ هنگام نوشتن اسکریپت قابل‌حمل به تفاوت builtin و فرمان خارجی توجه کنید."],
        "help -s cd",
        "cd: cd [-L|[-P [-e]] [-@]] [dir]",
        "خروجی `help` فقط برای builtinهاست؛ برای فرمان‌های خارجی از `man` یا `--help` استفاده کنید.",
        "bash");

    add(671,
        "kill and wait",
        "در این درس «kill and wait» را بررسی می‌کنیم؛ مرور فشرده builtinهای Bash و شل، کلمات رزروشده و گزینه‌های مهم را ارائه می‌کند.",
        ["kill and wait: دستورهای داخلی مانند `cd`، `echo`، `printf`، `read`، `declare`، `local`، `export`، `unset`، `set`، `shopt` و `trap` بدون پردازش خارجی در پوسته اجرا می‌شوند.", "kill and wait: کلمات رزروشده مانند `if`، `for`، `while`، `case`، `function` و `{}` نحو زبان‌اند نه فرمان؛ `enable` builtinها را فعال یا غیرفعال می‌کند.", "کاربرد عملی: برای دیدن مستندات داخلی از `help name` و برای دیدن نوع از `type -a name` استفاده کنید؛ هنگام نوشتن اسکریپت قابل‌حمل به تفاوت builtin و فرمان خارجی توجه کنید."],
        "sleep 0.1 & p=$!; kill \"$p\"; wait \"$p\" 2>/dev/null; echo done",
        "done",
        "خروجی `help` فقط برای builtinهاست؛ برای فرمان‌های خارجی از `man` یا `--help` استفاده کنید.",
        "bash");

    add(672,
        "pushd and popd",
        "در این درس «pushd and popd» را بررسی می‌کنیم؛ مرور فشرده builtinهای Bash و شل، کلمات رزروشده و گزینه‌های مهم را ارائه می‌کند.",
        ["pushd and popd: دستورهای داخلی مانند `cd`، `echo`، `printf`، `read`، `declare`، `local`، `export`، `unset`، `set`، `shopt` و `trap` بدون پردازش خارجی در پوسته اجرا می‌شوند.", "pushd and popd: کلمات رزروشده مانند `if`، `for`، `while`، `case`، `function` و `{}` نحو زبان‌اند نه فرمان؛ `enable` builtinها را فعال یا غیرفعال می‌کند.", "کاربرد عملی: برای دیدن مستندات داخلی از `help name` و برای دیدن نوع از `type -a name` استفاده کنید؛ هنگام نوشتن اسکریپت قابل‌حمل به تفاوت builtin و فرمان خارجی توجه کنید."],
        "pushd /tmp >/dev/null; popd >/dev/null; pwd",
        "/home/user/project",
        "خروجی `help` فقط برای builtinهاست؛ برای فرمان‌های خارجی از `man` یا `--help` استفاده کنید.",
        "bash");

    add(673,
        "dirs",
        "در این درس «dirs» را بررسی می‌کنیم؛ مرور فشرده builtinهای Bash و شل، کلمات رزروشده و گزینه‌های مهم را ارائه می‌کند.",
        ["dirs: دستورهای داخلی مانند `cd`، `echo`، `printf`، `read`، `declare`، `local`، `export`، `unset`، `set`، `shopt` و `trap` بدون پردازش خارجی در پوسته اجرا می‌شوند.", "dirs: کلمات رزروشده مانند `if`، `for`، `while`، `case`، `function` و `{}` نحو زبان‌اند نه فرمان؛ `enable` builtinها را فعال یا غیرفعال می‌کند.", "کاربرد عملی: برای دیدن مستندات داخلی از `help name` و برای دیدن نوع از `type -a name` استفاده کنید؛ هنگام نوشتن اسکریپت قابل‌حمل به تفاوت builtin و فرمان خارجی توجه کنید."],
        "pushd /tmp >/dev/null; pushd /var >/dev/null; dirs -p; popd >/dev/null; popd >/dev/null",
        "/var\n/tmp\n/home/user/project",
        "خروجی `help` فقط برای builtinهاست؛ برای فرمان‌های خارجی از `man` یا `--help` استفاده کنید.",
        "bash");

    add(674,
        "ulimit and umask",
        "در این درس «ulimit and umask» را بررسی می‌کنیم؛ مرور فشرده builtinهای Bash و شل، کلمات رزروشده و گزینه‌های مهم را ارائه می‌کند.",
        ["ulimit and umask: دستورهای داخلی مانند `cd`، `echo`، `printf`، `read`، `declare`، `local`، `export`، `unset`، `set`، `shopt` و `trap` بدون پردازش خارجی در پوسته اجرا می‌شوند.", "ulimit and umask: کلمات رزروشده مانند `if`، `for`، `while`، `case`، `function` و `{}` نحو زبان‌اند نه فرمان؛ `enable` builtinها را فعال یا غیرفعال می‌کند.", "کاربرد عملی: برای دیدن مستندات داخلی از `help name` و برای دیدن نوع از `type -a name` استفاده کنید؛ هنگام نوشتن اسکریپت قابل‌حمل به تفاوت builtin و فرمان خارجی توجه کنید."],
        "ulimit -n; umask",
        "1024\n0022",
        "خروجی `help` فقط برای builtinهاست؛ برای فرمان‌های خارجی از `man` یا `--help` استفاده کنید.",
        "bash");

    add(675,
        "Bash Reserved Words",
        "در این درس «Bash Reserved Words» را بررسی می‌کنیم؛ مرور فشرده builtinهای Bash و شل، کلمات رزروشده و گزینه‌های مهم را ارائه می‌کند.",
        ["Bash Reserved Words: دستورهای داخلی مانند `cd`، `echo`، `printf`، `read`، `declare`، `local`، `export`، `unset`، `set`، `shopt` و `trap` بدون پردازش خارجی در پوسته اجرا می‌شوند.", "Bash Reserved Words: کلمات رزروشده مانند `if`، `for`، `while`، `case`، `function` و `{}` نحو زبان‌اند نه فرمان؛ `enable` builtinها را فعال یا غیرفعال می‌کند.", "کاربرد عملی: برای دیدن مستندات داخلی از `help name` و برای دیدن نوع از `type -a name` استفاده کنید؛ هنگام نوشتن اسکریپت قابل‌حمل به تفاوت builtin و فرمان خارجی توجه کنید."],
        "for w in if then else fi for while do done case esac; do printf '%s ' \"$w\"; done; echo",
        "if then else fi for while do done case esac ",
        "خروجی `help` فقط برای builtinهاست؛ برای فرمان‌های خارجی از `man` یا `--help` استفاده کنید.",
        "bash");

})();
