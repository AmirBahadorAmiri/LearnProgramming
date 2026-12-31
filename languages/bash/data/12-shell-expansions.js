(function () {
    const add = bashGroup("12. Shell Expansions");

    add(191,
        "Expansion Order",
        "در این درس «Expansion Order» را بررسی می‌کنیم؛ ترتیب و انواع expansionها شامل brace، tilde، پارامتر، command substitution، arithmetic، process substitution، glob و quote removal را آموزش می‌دهد.",
        ["Expansion Order: Bash ابتدا brace و tilde را باز می‌کند، سپس پارامترها، command substitution و arithmetic را ارزیابی می‌کند و پس از آن word splitting، glob و quote removal انجام می‌شود.", "Expansion Order: قالب‌های `${parameter:-word}` تا `${parameter:?word}` مدیریت مقدار پیش‌فرض و خطا را ممکن می‌کنند؛ `${var#pattern}` و `${var%pattern}` الگوها را حذف می‌کنند.", "کاربرد عملی: برای مقدار پیش‌فرض امن از `${VAR:-default}` استفاده کنید، طول رشته را با `${#var}` بگیرید و برای جایگزینی از `${var//old/new}` کمک بگیرید."],
        "name=world; printf '%s\\n' \"Hello $name\"",
        "Hello world",
        "ترتیب expansionها مهم است: نقل‌قول‌گذاری درست مانع می‌شود نتیجه یک expansion دوباره دچار splitting یا glob شود.",
        "bash");

    add(192,
        "Brace Expansion",
        "در این درس «Brace Expansion» را بررسی می‌کنیم؛ ترتیب و انواع expansionها شامل brace، tilde، پارامتر، command substitution، arithmetic، process substitution، glob و quote removal را آموزش می‌دهد.",
        ["Brace Expansion: Bash ابتدا brace و tilde را باز می‌کند، سپس پارامترها، command substitution و arithmetic را ارزیابی می‌کند و پس از آن word splitting، glob و quote removal انجام می‌شود.", "Brace Expansion: قالب‌های `${parameter:-word}` تا `${parameter:?word}` مدیریت مقدار پیش‌فرض و خطا را ممکن می‌کنند؛ `${var#pattern}` و `${var%pattern}` الگوها را حذف می‌کنند.", "کاربرد عملی: برای مقدار پیش‌فرض امن از `${VAR:-default}` استفاده کنید، طول رشته را با `${#var}` بگیرید و برای جایگزینی از `${var//old/new}` کمک بگیرید."],
        "printf '%s\\n' file{1..3}.txt",
        "file1.txt\nfile2.txt\nfile3.txt",
        "ترتیب expansionها مهم است: نقل‌قول‌گذاری درست مانع می‌شود نتیجه یک expansion دوباره دچار splitting یا glob شود.",
        "bash");

    add(193,
        "Sequence Expressions",
        "در این درس «Sequence Expressions» را بررسی می‌کنیم؛ ترتیب و انواع expansionها شامل brace، tilde، پارامتر، command substitution، arithmetic، process substitution، glob و quote removal را آموزش می‌دهد.",
        ["Sequence Expressions: Bash ابتدا brace و tilde را باز می‌کند، سپس پارامترها، command substitution و arithmetic را ارزیابی می‌کند و پس از آن word splitting، glob و quote removal انجام می‌شود.", "Sequence Expressions: قالب‌های `${parameter:-word}` تا `${parameter:?word}` مدیریت مقدار پیش‌فرض و خطا را ممکن می‌کنند؛ `${var#pattern}` و `${var%pattern}` الگوها را حذف می‌کنند.", "کاربرد عملی: برای مقدار پیش‌فرض امن از `${VAR:-default}` استفاده کنید، طول رشته را با `${#var}` بگیرید و برای جایگزینی از `${var//old/new}` کمک بگیرید."],
        "printf '%s ' {a..e}; echo",
        "a b c d e ",
        "ترتیب expansionها مهم است: نقل‌قول‌گذاری درست مانع می‌شود نتیجه یک expansion دوباره دچار splitting یا glob شود.",
        "bash");

    add(194,
        "Tilde Expansion",
        "در این درس «Tilde Expansion» را بررسی می‌کنیم؛ ترتیب و انواع expansionها شامل brace، tilde، پارامتر، command substitution، arithmetic، process substitution، glob و quote removal را آموزش می‌دهد.",
        ["Tilde Expansion: Bash ابتدا brace و tilde را باز می‌کند، سپس پارامترها، command substitution و arithmetic را ارزیابی می‌کند و پس از آن word splitting، glob و quote removal انجام می‌شود.", "Tilde Expansion: قالب‌های `${parameter:-word}` تا `${parameter:?word}` مدیریت مقدار پیش‌فرض و خطا را ممکن می‌کنند؛ `${var#pattern}` و `${var%pattern}` الگوها را حذف می‌کنند.", "کاربرد عملی: برای مقدار پیش‌فرض امن از `${VAR:-default}` استفاده کنید، طول رشته را با `${#var}` بگیرید و برای جایگزینی از `${var//old/new}` کمک بگیرید."],
        "printf '%s\\n' ~ ~/project",
        "/home/user\n/home/user/project",
        "ترتیب expansionها مهم است: نقل‌قول‌گذاری درست مانع می‌شود نتیجه یک expansion دوباره دچار splitting یا glob شود.",
        "bash");

    add(195,
        "Parameter Expansion",
        "در این درس «Parameter Expansion» را بررسی می‌کنیم؛ ترتیب و انواع expansionها شامل brace، tilde، پارامتر، command substitution، arithmetic، process substitution، glob و quote removal را آموزش می‌دهد.",
        ["Parameter Expansion: Bash ابتدا brace و tilde را باز می‌کند، سپس پارامترها، command substitution و arithmetic را ارزیابی می‌کند و پس از آن word splitting، glob و quote removal انجام می‌شود.", "Parameter Expansion: قالب‌های `${parameter:-word}` تا `${parameter:?word}` مدیریت مقدار پیش‌فرض و خطا را ممکن می‌کنند؛ `${var#pattern}` و `${var%pattern}` الگوها را حذف می‌کنند.", "کاربرد عملی: برای مقدار پیش‌فرض امن از `${VAR:-default}` استفاده کنید، طول رشته را با `${#var}` بگیرید و برای جایگزینی از `${var//old/new}` کمک بگیرید."],
        "name=Bash; printf '%s\\n' \"${name}\"",
        "Bash",
        "ترتیب expansionها مهم است: نقل‌قول‌گذاری درست مانع می‌شود نتیجه یک expansion دوباره دچار splitting یا glob شود.",
        "bash");

    add(196,
        "Default Values with ${parameter:-word}",
        "در این درس «Default Values with ${parameter:-word}» را بررسی می‌کنیم؛ ترتیب و انواع expansionها شامل brace، tilde، پارامتر، command substitution، arithmetic، process substitution، glob و quote removal را آموزش می‌دهد.",
        ["Default Values with ${parameter:-word}: Bash ابتدا brace و tilde را باز می‌کند، سپس پارامترها، command substitution و arithmetic را ارزیابی می‌کند و پس از آن word splitting، glob و quote removal انجام می‌شود.", "Default Values with ${parameter:-word}: قالب‌های `${parameter:-word}` تا `${parameter:?word}` مدیریت مقدار پیش‌فرض و خطا را ممکن می‌کنند؛ `${var#pattern}` و `${var%pattern}` الگوها را حذف می‌کنند.", "کاربرد عملی: برای مقدار پیش‌فرض امن از `${VAR:-default}` استفاده کنید، طول رشته را با `${#var}` بگیرید و برای جایگزینی از `${var//old/new}` کمک بگیرید."],
        "unset name; printf '%s\\n' \"${name:-default}\"",
        "default",
        "ترتیب expansionها مهم است: نقل‌قول‌گذاری درست مانع می‌شود نتیجه یک expansion دوباره دچار splitting یا glob شود.",
        "bash");

    add(197,
        "Assign Default with ${parameter:=word}",
        "در این درس «Assign Default with ${parameter:=word}» را بررسی می‌کنیم؛ ترتیب و انواع expansionها شامل brace، tilde، پارامتر، command substitution، arithmetic، process substitution، glob و quote removal را آموزش می‌دهد.",
        ["Assign Default with ${parameter:=word}: Bash ابتدا brace و tilde را باز می‌کند، سپس پارامترها، command substitution و arithmetic را ارزیابی می‌کند و پس از آن word splitting، glob و quote removal انجام می‌شود.", "Assign Default with ${parameter:=word}: قالب‌های `${parameter:-word}` تا `${parameter:?word}` مدیریت مقدار پیش‌فرض و خطا را ممکن می‌کنند؛ `${var#pattern}` و `${var%pattern}` الگوها را حذف می‌کنند.", "کاربرد عملی: برای مقدار پیش‌فرض امن از `${VAR:-default}` استفاده کنید، طول رشته را با `${#var}` بگیرید و برای جایگزینی از `${var//old/new}` کمک بگیرید."],
        "unset config; printf '%s\\n' \"${config:=/etc/app.conf}\"; printf '%s\\n' \"$config\"",
        "/etc/app.conf\n/etc/app.conf",
        "ترتیب expansionها مهم است: نقل‌قول‌گذاری درست مانع می‌شود نتیجه یک expansion دوباره دچار splitting یا glob شود.",
        "bash");

    add(198,
        "Alternate Values with ${parameter:+word}",
        "در این درس «Alternate Values with ${parameter:+word}» را بررسی می‌کنیم؛ ترتیب و انواع expansionها شامل brace، tilde، پارامتر، command substitution، arithmetic، process substitution، glob و quote removal را آموزش می‌دهد.",
        ["Alternate Values with ${parameter:+word}: Bash ابتدا brace و tilde را باز می‌کند، سپس پارامترها، command substitution و arithmetic را ارزیابی می‌کند و پس از آن word splitting، glob و quote removal انجام می‌شود.", "Alternate Values with ${parameter:+word}: قالب‌های `${parameter:-word}` تا `${parameter:?word}` مدیریت مقدار پیش‌فرض و خطا را ممکن می‌کنند؛ `${var#pattern}` و `${var%pattern}` الگوها را حذف می‌کنند.", "کاربرد عملی: برای مقدار پیش‌فرض امن از `${VAR:-default}` استفاده کنید، طول رشته را با `${#var}` بگیرید و برای جایگزینی از `${var//old/new}` کمک بگیرید."],
        "name=Bash; printf '%s\\n' \"${name:+set}\"",
        "set",
        "ترتیب expansionها مهم است: نقل‌قول‌گذاری درست مانع می‌شود نتیجه یک expansion دوباره دچار splitting یا glob شود.",
        "bash");

    add(199,
        "Error on Unset Values with ${parameter:?word}",
        "در این درس «Error on Unset Values with ${parameter:?word}» را بررسی می‌کنیم؛ ترتیب و انواع expansionها شامل brace، tilde، پارامتر، command substitution، arithmetic، process substitution، glob و quote removal را آموزش می‌دهد.",
        ["Error on Unset Values with ${parameter:?word}: Bash ابتدا brace و tilde را باز می‌کند، سپس پارامترها، command substitution و arithmetic را ارزیابی می‌کند و پس از آن word splitting، glob و quote removal انجام می‌شود.", "Error on Unset Values with ${parameter:?word}: قالب‌های `${parameter:-word}` تا `${parameter:?word}` مدیریت مقدار پیش‌فرض و خطا را ممکن می‌کنند؛ `${var#pattern}` و `${var%pattern}` الگوها را حذف می‌کنند.", "کاربرد عملی: برای مقدار پیش‌فرض امن از `${VAR:-default}` استفاده کنید، طول رشته را با `${#var}` بگیرید و برای جایگزینی از `${var//old/new}` کمک بگیرید."],
        "unset required; printf '%s\\n' \"${required:?missing required}\"",
        "bash: required: missing required",
        "ترتیب expansionها مهم است: نقل‌قول‌گذاری درست مانع می‌شود نتیجه یک expansion دوباره دچار splitting یا glob شود.",
        "bash");

    add(200,
        "Substring Expansion",
        "در این درس «Substring Expansion» را بررسی می‌کنیم؛ ترتیب و انواع expansionها شامل brace، tilde، پارامتر، command substitution، arithmetic، process substitution، glob و quote removal را آموزش می‌دهد.",
        ["Substring Expansion: Bash ابتدا brace و tilde را باز می‌کند، سپس پارامترها، command substitution و arithmetic را ارزیابی می‌کند و پس از آن word splitting، glob و quote removal انجام می‌شود.", "Substring Expansion: قالب‌های `${parameter:-word}` تا `${parameter:?word}` مدیریت مقدار پیش‌فرض و خطا را ممکن می‌کنند؛ `${var#pattern}` و `${var%pattern}` الگوها را حذف می‌کنند.", "کاربرد عملی: برای مقدار پیش‌فرض امن از `${VAR:-default}` استفاده کنید، طول رشته را با `${#var}` بگیرید و برای جایگزینی از `${var//old/new}` کمک بگیرید."],
        "s=abcdef; printf '%s\\n' \"${s:2:3}\"",
        "cde",
        "ترتیب expansionها مهم است: نقل‌قول‌گذاری درست مانع می‌شود نتیجه یک expansion دوباره دچار splitting یا glob شود.",
        "bash");

    add(201,
        "String Length Expansion",
        "در این درس «String Length Expansion» را بررسی می‌کنیم؛ ترتیب و انواع expansionها شامل brace، tilde، پارامتر، command substitution، arithmetic، process substitution، glob و quote removal را آموزش می‌دهد.",
        ["String Length Expansion: Bash ابتدا brace و tilde را باز می‌کند، سپس پارامترها، command substitution و arithmetic را ارزیابی می‌کند و پس از آن word splitting، glob و quote removal انجام می‌شود.", "String Length Expansion: قالب‌های `${parameter:-word}` تا `${parameter:?word}` مدیریت مقدار پیش‌فرض و خطا را ممکن می‌کنند؛ `${var#pattern}` و `${var%pattern}` الگوها را حذف می‌کنند.", "کاربرد عملی: برای مقدار پیش‌فرض امن از `${VAR:-default}` استفاده کنید، طول رشته را با `${#var}` بگیرید و برای جایگزینی از `${var//old/new}` کمک بگیرید."],
        "s=Bash; printf '%s\\n' \"${#s}\"",
        "4",
        "ترتیب expansionها مهم است: نقل‌قول‌گذاری درست مانع می‌شود نتیجه یک expansion دوباره دچار splitting یا glob شود.",
        "bash");

    add(202,
        "Removing Prefix Patterns",
        "در این درس «Removing Prefix Patterns» را بررسی می‌کنیم؛ ترتیب و انواع expansionها شامل brace، tilde، پارامتر، command substitution، arithmetic، process substitution، glob و quote removal را آموزش می‌دهد.",
        ["Removing Prefix Patterns: Bash ابتدا brace و tilde را باز می‌کند، سپس پارامترها، command substitution و arithmetic را ارزیابی می‌کند و پس از آن word splitting، glob و quote removal انجام می‌شود.", "Removing Prefix Patterns: قالب‌های `${parameter:-word}` تا `${parameter:?word}` مدیریت مقدار پیش‌فرض و خطا را ممکن می‌کنند؛ `${var#pattern}` و `${var%pattern}` الگوها را حذف می‌کنند.", "کاربرد عملی: برای مقدار پیش‌فرض امن از `${VAR:-default}` استفاده کنید، طول رشته را با `${#var}` بگیرید و برای جایگزینی از `${var//old/new}` کمک بگیرید."],
        "file=archive.tar.gz; printf '%s %s\\n' \"${file#*.}\" \"${file##*.}\"",
        "tar.gz gz",
        "ترتیب expansionها مهم است: نقل‌قول‌گذاری درست مانع می‌شود نتیجه یک expansion دوباره دچار splitting یا glob شود.",
        "bash");

    add(203,
        "Removing Suffix Patterns",
        "در این درس «Removing Suffix Patterns» را بررسی می‌کنیم؛ ترتیب و انواع expansionها شامل brace، tilde، پارامتر، command substitution، arithmetic، process substitution، glob و quote removal را آموزش می‌دهد.",
        ["Removing Suffix Patterns: Bash ابتدا brace و tilde را باز می‌کند، سپس پارامترها، command substitution و arithmetic را ارزیابی می‌کند و پس از آن word splitting، glob و quote removal انجام می‌شود.", "Removing Suffix Patterns: قالب‌های `${parameter:-word}` تا `${parameter:?word}` مدیریت مقدار پیش‌فرض و خطا را ممکن می‌کنند؛ `${var#pattern}` و `${var%pattern}` الگوها را حذف می‌کنند.", "کاربرد عملی: برای مقدار پیش‌فرض امن از `${VAR:-default}` استفاده کنید، طول رشته را با `${#var}` بگیرید و برای جایگزینی از `${var//old/new}` کمک بگیرید."],
        "file=archive.tar.gz; printf '%s %s\\n' \"${file%.*}\" \"${file%%.*}\"",
        "archive.tar archive",
        "ترتیب expansionها مهم است: نقل‌قول‌گذاری درست مانع می‌شود نتیجه یک expansion دوباره دچار splitting یا glob شود.",
        "bash");

    add(204,
        "Search and Replace in Variables",
        "در این درس «Search and Replace in Variables» را بررسی می‌کنیم؛ ترتیب و انواع expansionها شامل brace، tilde، پارامتر، command substitution، arithmetic، process substitution، glob و quote removal را آموزش می‌دهد.",
        ["Search and Replace in Variables: Bash ابتدا brace و tilde را باز می‌کند، سپس پارامترها، command substitution و arithmetic را ارزیابی می‌کند و پس از آن word splitting، glob و quote removal انجام می‌شود.", "Search and Replace in Variables: قالب‌های `${parameter:-word}` تا `${parameter:?word}` مدیریت مقدار پیش‌فرض و خطا را ممکن می‌کنند؛ `${var#pattern}` و `${var%pattern}` الگوها را حذف می‌کنند.", "کاربرد عملی: برای مقدار پیش‌فرض امن از `${VAR:-default}` استفاده کنید، طول رشته را با `${#var}` بگیرید و برای جایگزینی از `${var//old/new}` کمک بگیرید."],
        "s='a-b-a'; printf '%s %s\\n' \"${s/a/X}\" \"${s//a/X}\"",
        "X-b-a X-b-X",
        "ترتیب expansionها مهم است: نقل‌قول‌گذاری درست مانع می‌شود نتیجه یک expansion دوباره دچار splitting یا glob شود.",
        "bash");

    add(205,
        "Case Modification",
        "در این درس «Case Modification» را بررسی می‌کنیم؛ ترتیب و انواع expansionها شامل brace، tilde، پارامتر، command substitution، arithmetic، process substitution، glob و quote removal را آموزش می‌دهد.",
        ["Case Modification: Bash ابتدا brace و tilde را باز می‌کند، سپس پارامترها، command substitution و arithmetic را ارزیابی می‌کند و پس از آن word splitting، glob و quote removal انجام می‌شود.", "Case Modification: قالب‌های `${parameter:-word}` تا `${parameter:?word}` مدیریت مقدار پیش‌فرض و خطا را ممکن می‌کنند؛ `${var#pattern}` و `${var%pattern}` الگوها را حذف می‌کنند.", "کاربرد عملی: برای مقدار پیش‌فرض امن از `${VAR:-default}` استفاده کنید، طول رشته را با `${#var}` بگیرید و برای جایگزینی از `${var//old/new}` کمک بگیرید."],
        "s='Bash Rocks'; printf '%s | %s\\n' \"${s,,}\" \"${s^^}\"",
        "bash rocks | BASH ROCKS",
        "ترتیب expansionها مهم است: نقل‌قول‌گذاری درست مانع می‌شود نتیجه یک expansion دوباره دچار splitting یا glob شود.",
        "bash");

    add(206,
        "Indirect Expansion",
        "در این درس «Indirect Expansion» را بررسی می‌کنیم؛ ترتیب و انواع expansionها شامل brace، tilde، پارامتر، command substitution، arithmetic، process substitution، glob و quote removal را آموزش می‌دهد.",
        ["Indirect Expansion: Bash ابتدا brace و tilde را باز می‌کند، سپس پارامترها، command substitution و arithmetic را ارزیابی می‌کند و پس از آن word splitting، glob و quote removal انجام می‌شود.", "Indirect Expansion: قالب‌های `${parameter:-word}` تا `${parameter:?word}` مدیریت مقدار پیش‌فرض و خطا را ممکن می‌کنند؛ `${var#pattern}` و `${var%pattern}` الگوها را حذف می‌کنند.", "کاربرد عملی: برای مقدار پیش‌فرض امن از `${VAR:-default}` استفاده کنید، طول رشته را با `${#var}` بگیرید و برای جایگزینی از `${var//old/new}` کمک بگیرید."],
        "ref=name; name=Bash; printf '%s\\n' \"${!ref}\"",
        "Bash",
        "ترتیب expansionها مهم است: نقل‌قول‌گذاری درست مانع می‌شود نتیجه یک expansion دوباره دچار splitting یا glob شود.",
        "bash");

    add(207,
        "Variable Name Expansion",
        "در این درس «Variable Name Expansion» را بررسی می‌کنیم؛ ترتیب و انواع expansionها شامل brace، tilde، پارامتر، command substitution، arithmetic، process substitution، glob و quote removal را آموزش می‌دهد.",
        ["Variable Name Expansion: Bash ابتدا brace و tilde را باز می‌کند، سپس پارامترها، command substitution و arithmetic را ارزیابی می‌کند و پس از آن word splitting، glob و quote removal انجام می‌شود.", "Variable Name Expansion: قالب‌های `${parameter:-word}` تا `${parameter:?word}` مدیریت مقدار پیش‌فرض و خطا را ممکن می‌کنند؛ `${var#pattern}` و `${var%pattern}` الگوها را حذف می‌کنند.", "کاربرد عملی: برای مقدار پیش‌فرض امن از `${VAR:-default}` استفاده کنید، طول رشته را با `${#var}` بگیرید و برای جایگزینی از `${var//old/new}` کمک بگیرید."],
        "prefix=APP_; APP_ENV=prod; APP_MODE=fast; printf '%s\\n' \"${!prefix@}\" | sort",
        "APP_ENV\nAPP_MODE",
        "ترتیب expansionها مهم است: نقل‌قول‌گذاری درست مانع می‌شود نتیجه یک expansion دوباره دچار splitting یا glob شود.",
        "bash");

    add(208,
        "Command Substitution",
        "در این درس «Command Substitution» را بررسی می‌کنیم؛ ترتیب و انواع expansionها شامل brace، tilde، پارامتر، command substitution، arithmetic، process substitution، glob و quote removal را آموزش می‌دهد.",
        ["Command Substitution: Bash ابتدا brace و tilde را باز می‌کند، سپس پارامترها، command substitution و arithmetic را ارزیابی می‌کند و پس از آن word splitting، glob و quote removal انجام می‌شود.", "Command Substitution: قالب‌های `${parameter:-word}` تا `${parameter:?word}` مدیریت مقدار پیش‌فرض و خطا را ممکن می‌کنند؛ `${var#pattern}` و `${var%pattern}` الگوها را حذف می‌کنند.", "کاربرد عملی: برای مقدار پیش‌فرض امن از `${VAR:-default}` استفاده کنید، طول رشته را با `${#var}` بگیرید و برای جایگزینی از `${var//old/new}` کمک بگیرید."],
        "printf 'now=%s\\n' \"$(date +%H:%M)\"",
        "now=10:00",
        "ترتیب expansionها مهم است: نقل‌قول‌گذاری درست مانع می‌شود نتیجه یک expansion دوباره دچار splitting یا glob شود.",
        "bash");

    add(209,
        "Backtick Command Substitution",
        "در این درس «Backtick Command Substitution» را بررسی می‌کنیم؛ ترتیب و انواع expansionها شامل brace، tilde، پارامتر، command substitution، arithmetic، process substitution، glob و quote removal را آموزش می‌دهد.",
        ["Backtick Command Substitution: Bash ابتدا brace و tilde را باز می‌کند، سپس پارامترها، command substitution و arithmetic را ارزیابی می‌کند و پس از آن word splitting، glob و quote removal انجام می‌شود.", "Backtick Command Substitution: قالب‌های `${parameter:-word}` تا `${parameter:?word}` مدیریت مقدار پیش‌فرض و خطا را ممکن می‌کنند؛ `${var#pattern}` و `${var%pattern}` الگوها را حذف می‌کنند.", "کاربرد عملی: برای مقدار پیش‌فرض امن از `${VAR:-default}` استفاده کنید، طول رشته را با `${#var}` بگیرید و برای جایگزینی از `${var//old/new}` کمک بگیرید."],
        "printf 'count=%s\\n' `printf 'a\\nb\\n' | wc -l`",
        "count=2",
        "ترتیب expansionها مهم است: نقل‌قول‌گذاری درست مانع می‌شود نتیجه یک expansion دوباره دچار splitting یا glob شود.",
        "bash");

    add(210,
        "Arithmetic Expansion",
        "در این درس «Arithmetic Expansion» را بررسی می‌کنیم؛ ترتیب و انواع expansionها شامل brace، tilde، پارامتر، command substitution، arithmetic، process substitution، glob و quote removal را آموزش می‌دهد.",
        ["Arithmetic Expansion: Bash ابتدا brace و tilde را باز می‌کند، سپس پارامترها، command substitution و arithmetic را ارزیابی می‌کند و پس از آن word splitting، glob و quote removal انجام می‌شود.", "Arithmetic Expansion: قالب‌های `${parameter:-word}` تا `${parameter:?word}` مدیریت مقدار پیش‌فرض و خطا را ممکن می‌کنند؛ `${var#pattern}` و `${var%pattern}` الگوها را حذف می‌کنند.", "کاربرد عملی: برای مقدار پیش‌فرض امن از `${VAR:-default}` استفاده کنید، طول رشته را با `${#var}` بگیرید و برای جایگزینی از `${var//old/new}` کمک بگیرید."],
        "printf '%s\\n' \"$((6 * 7))\"",
        "42",
        "ترتیب expansionها مهم است: نقل‌قول‌گذاری درست مانع می‌شود نتیجه یک expansion دوباره دچار splitting یا glob شود.",
        "bash");

    add(211,
        "Process Substitution",
        "در این درس «Process Substitution» را بررسی می‌کنیم؛ ترتیب و انواع expansionها شامل brace، tilde، پارامتر، command substitution، arithmetic، process substitution، glob و quote removal را آموزش می‌دهد.",
        ["Process Substitution: Bash ابتدا brace و tilde را باز می‌کند، سپس پارامترها، command substitution و arithmetic را ارزیابی می‌کند و پس از آن word splitting، glob و quote removal انجام می‌شود.", "Process Substitution: قالب‌های `${parameter:-word}` تا `${parameter:?word}` مدیریت مقدار پیش‌فرض و خطا را ممکن می‌کنند؛ `${var#pattern}` و `${var%pattern}` الگوها را حذف می‌کنند.", "کاربرد عملی: برای مقدار پیش‌فرض امن از `${VAR:-default}` استفاده کنید، طول رشته را با `${#var}` بگیرید و برای جایگزینی از `${var//old/new}` کمک بگیرید."],
        "diff <(printf 'a\\n') <(printf 'b\\n') || true",
        "1c1\n< a\n---\n> b",
        "ترتیب expansionها مهم است: نقل‌قول‌گذاری درست مانع می‌شود نتیجه یک expansion دوباره دچار splitting یا glob شود.",
        "bash");

    add(212,
        "Word Splitting",
        "در این درس «Word Splitting» را بررسی می‌کنیم؛ ترتیب و انواع expansionها شامل brace، tilde، پارامتر، command substitution، arithmetic، process substitution، glob و quote removal را آموزش می‌دهد.",
        ["Word Splitting: Bash ابتدا brace و tilde را باز می‌کند، سپس پارامترها، command substitution و arithmetic را ارزیابی می‌کند و پس از آن word splitting، glob و quote removal انجام می‌شود.", "Word Splitting: قالب‌های `${parameter:-word}` تا `${parameter:?word}` مدیریت مقدار پیش‌فرض و خطا را ممکن می‌کنند؛ `${var#pattern}` و `${var%pattern}` الگوها را حذف می‌کنند.", "کاربرد عملی: برای مقدار پیش‌فرض امن از `${VAR:-default}` استفاده کنید، طول رشته را با `${#var}` بگیرید و برای جایگزینی از `${var//old/new}` کمک بگیرید."],
        "value='a  b'; set -- $value; printf 'count=%s\\n' \"$#\"",
        "count=2",
        "ترتیب expansionها مهم است: نقل‌قول‌گذاری درست مانع می‌شود نتیجه یک expansion دوباره دچار splitting یا glob شود.",
        "bash");

    add(213,
        "Filename Expansion",
        "در این درس «Filename Expansion» را بررسی می‌کنیم؛ ترتیب و انواع expansionها شامل brace، tilde، پارامتر، command substitution، arithmetic، process substitution، glob و quote removal را آموزش می‌دهد.",
        ["Filename Expansion: Bash ابتدا brace و tilde را باز می‌کند، سپس پارامترها، command substitution و arithmetic را ارزیابی می‌کند و پس از آن word splitting، glob و quote removal انجام می‌شود.", "Filename Expansion: قالب‌های `${parameter:-word}` تا `${parameter:?word}` مدیریت مقدار پیش‌فرض و خطا را ممکن می‌کنند؛ `${var#pattern}` و `${var%pattern}` الگوها را حذف می‌کنند.", "کاربرد عملی: برای مقدار پیش‌فرض امن از `${VAR:-default}` استفاده کنید، طول رشته را با `${#var}` بگیرید و برای جایگزینی از `${var//old/new}` کمک بگیرید."],
        "mkdir -p g; touch g/a.txt g/b.txt; printf '%s\\n' g/*.txt; rm -r g",
        "g/a.txt\ng/b.txt",
        "ترتیب expansionها مهم است: نقل‌قول‌گذاری درست مانع می‌شود نتیجه یک expansion دوباره دچار splitting یا glob شود.",
        "bash");

    add(214,
        "Globbing Patterns",
        "در این درس «Globbing Patterns» را بررسی می‌کنیم؛ ترتیب و انواع expansionها شامل brace، tilde، پارامتر، command substitution، arithmetic، process substitution، glob و quote removal را آموزش می‌دهد.",
        ["Globbing Patterns: Bash ابتدا brace و tilde را باز می‌کند، سپس پارامترها، command substitution و arithmetic را ارزیابی می‌کند و پس از آن word splitting، glob و quote removal انجام می‌شود.", "Globbing Patterns: قالب‌های `${parameter:-word}` تا `${parameter:?word}` مدیریت مقدار پیش‌فرض و خطا را ممکن می‌کنند؛ `${var#pattern}` و `${var%pattern}` الگوها را حذف می‌کنند.", "کاربرد عملی: برای مقدار پیش‌فرض امن از `${VAR:-default}` استفاده کنید، طول رشته را با `${#var}` بگیرید و برای جایگزینی از `${var//old/new}` کمک بگیرید."],
        "mkdir -p g; touch g/a1.txt g/a2.txt g/b1.txt; (cd g && printf '%s\\n' [ab]1.txt ?2.txt); rm -r g",
        "a1.txt\nb1.txt\na1.txt\na2.txt",
        "ترتیب expansionها مهم است: نقل‌قول‌گذاری درست مانع می‌شود نتیجه یک expansion دوباره دچار splitting یا glob شود.",
        "bash");

    add(215,
        "Quote Removal",
        "در این درس «Quote Removal» را بررسی می‌کنیم؛ ترتیب و انواع expansionها شامل brace، tilde، پارامتر، command substitution، arithmetic، process substitution، glob و quote removal را آموزش می‌دهد.",
        ["Quote Removal: Bash ابتدا brace و tilde را باز می‌کند، سپس پارامترها، command substitution و arithmetic را ارزیابی می‌کند و پس از آن word splitting، glob و quote removal انجام می‌شود.", "Quote Removal: قالب‌های `${parameter:-word}` تا `${parameter:?word}` مدیریت مقدار پیش‌فرض و خطا را ممکن می‌کنند؛ `${var#pattern}` و `${var%pattern}` الگوها را حذف می‌کنند.", "کاربرد عملی: برای مقدار پیش‌فرض امن از `${VAR:-default}` استفاده کنید، طول رشته را با `${#var}` بگیرید و برای جایگزینی از `${var//old/new}` کمک بگیرید."],
        "printf '<%s>\\n' \"a b\" 'c d'",
        "<a b>\n<c d>",
        "ترتیب expansionها مهم است: نقل‌قول‌گذاری درست مانع می‌شود نتیجه یک expansion دوباره دچار splitting یا glob شود.",
        "bash");

})();
