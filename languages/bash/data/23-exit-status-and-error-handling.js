(function () {
    const add = bashGroup("23. Exit Status and Error Handling");

    add(398,
        "Exit Status Codes",
        "در این درس «Exit Status Codes» را بررسی می‌کنیم؛ کدهای خروج، مدیریت خطا، set -e و -u و -o pipefail، trap و پاک‌سازی امن را بررسی می‌کند.",
        ["Exit Status Codes: هر فرمان وضعیت خروج ۰ تا ۲۵۵ دارد؛ `exit` اسکریپت و `return` تابع را پایان می‌دهد و `$?` وضعیت آخرین فرمان است.", "Exit Status Codes: `set -e` اجرا را در خطای مدیریت‌نشده متوقف می‌کند، `set -u` متغیر تعریف‌نشده را خطا می‌داند و `pipefail` شکست پایپ را آشکار می‌کند؛ `trap` پاک‌سازی را تضمین می‌کند.", "کاربرد عملی: در ابتدای اسکریپت‌های جدی `set -Eeuo pipefail` را فعال کنید، خطاها را به stderr بفرستید و با `trap cleanup EXIT` فایل‌های موقت را پاک کنید."],
        "(exit 42); echo \"$?\"",
        "42",
        "`set -e` جادویی نیست؛ فرمان‌های داخل شرط، پایپ‌ها و command substitution می‌توانند رفتار آن را تغییر دهند؛ خطاهای مهم را صریح بررسی کنید.",
        "bash");

    add(399,
        "The $? Parameter",
        "در این درس «The $? Parameter» را بررسی می‌کنیم؛ کدهای خروج، مدیریت خطا، set -e و -u و -o pipefail، trap و پاک‌سازی امن را بررسی می‌کند.",
        ["The $? Parameter: هر فرمان وضعیت خروج ۰ تا ۲۵۵ دارد؛ `exit` اسکریپت و `return` تابع را پایان می‌دهد و `$?` وضعیت آخرین فرمان است.", "The $? Parameter: `set -e` اجرا را در خطای مدیریت‌نشده متوقف می‌کند، `set -u` متغیر تعریف‌نشده را خطا می‌داند و `pipefail` شکست پایپ را آشکار می‌کند؛ `trap` پاک‌سازی را تضمین می‌کند.", "کاربرد عملی: در ابتدای اسکریپت‌های جدی `set -Eeuo pipefail` را فعال کنید، خطاها را به stderr بفرستید و با `trap cleanup EXIT` فایل‌های موقت را پاک کنید."],
        "(exit 7); printf 'last=%s\\n' \"$?\"",
        "last=7",
        "`set -e` جادویی نیست؛ فرمان‌های داخل شرط، پایپ‌ها و command substitution می‌توانند رفتار آن را تغییر دهند؛ خطاهای مهم را صریح بررسی کنید.",
        "bash");

    add(400,
        "exit Builtin",
        "در این درس «exit Builtin» را بررسی می‌کنیم؛ کدهای خروج، مدیریت خطا، set -e و -u و -o pipefail، trap و پاک‌سازی امن را بررسی می‌کند.",
        ["exit Builtin: هر فرمان وضعیت خروج ۰ تا ۲۵۵ دارد؛ `exit` اسکریپت و `return` تابع را پایان می‌دهد و `$?` وضعیت آخرین فرمان است.", "exit Builtin: `set -e` اجرا را در خطای مدیریت‌نشده متوقف می‌کند، `set -u` متغیر تعریف‌نشده را خطا می‌داند و `pipefail` شکست پایپ را آشکار می‌کند؛ `trap` پاک‌سازی را تضمین می‌کند.", "کاربرد عملی: در ابتدای اسکریپت‌های جدی `set -Eeuo pipefail` را فعال کنید، خطاها را به stderr بفرستید و با `trap cleanup EXIT` فایل‌های موقت را پاک کنید."],
        "bash -c 'exit 3'; echo \"$?\"",
        "3",
        "`set -e` جادویی نیست؛ فرمان‌های داخل شرط، پایپ‌ها و command substitution می‌توانند رفتار آن را تغییر دهند؛ خطاهای مهم را صریح بررسی کنید.",
        "bash");

    add(401,
        "return Builtin",
        "در این درس «return Builtin» را بررسی می‌کنیم؛ کدهای خروج، مدیریت خطا، set -e و -u و -o pipefail، trap و پاک‌سازی امن را بررسی می‌کند.",
        ["return Builtin: هر فرمان وضعیت خروج ۰ تا ۲۵۵ دارد؛ `exit` اسکریپت و `return` تابع را پایان می‌دهد و `$?` وضعیت آخرین فرمان است.", "return Builtin: `set -e` اجرا را در خطای مدیریت‌نشده متوقف می‌کند، `set -u` متغیر تعریف‌نشده را خطا می‌داند و `pipefail` شکست پایپ را آشکار می‌کند؛ `trap` پاک‌سازی را تضمین می‌کند.", "کاربرد عملی: در ابتدای اسکریپت‌های جدی `set -Eeuo pipefail` را فعال کنید، خطاها را به stderr بفرستید و با `trap cleanup EXIT` فایل‌های موقت را پاک کنید."],
        "f() { return 5; }; f; echo \"$?\"",
        "5",
        "`set -e` جادویی نیست؛ فرمان‌های داخل شرط، پایپ‌ها و command substitution می‌توانند رفتار آن را تغییر دهند؛ خطاهای مهم را صریح بررسی کنید.",
        "bash");

    add(402,
        "Success and Failure Conventions",
        "در این درس «Success and Failure Conventions» را بررسی می‌کنیم؛ کدهای خروج، مدیریت خطا، set -e و -u و -o pipefail، trap و پاک‌سازی امن را بررسی می‌کند.",
        ["Success and Failure Conventions: هر فرمان وضعیت خروج ۰ تا ۲۵۵ دارد؛ `exit` اسکریپت و `return` تابع را پایان می‌دهد و `$?` وضعیت آخرین فرمان است.", "Success and Failure Conventions: `set -e` اجرا را در خطای مدیریت‌نشده متوقف می‌کند، `set -u` متغیر تعریف‌نشده را خطا می‌داند و `pipefail` شکست پایپ را آشکار می‌کند؛ `trap` پاک‌سازی را تضمین می‌کند.", "کاربرد عملی: در ابتدای اسکریپت‌های جدی `set -Eeuo pipefail` را فعال کنید، خطاها را به stderr بفرستید و با `trap cleanup EXIT` فایل‌های موقت را پاک کنید."],
        "if grep -q root /etc/passwd; then echo success; else echo failure; fi",
        "success",
        "`set -e` جادویی نیست؛ فرمان‌های داخل شرط، پایپ‌ها و command substitution می‌توانند رفتار آن را تغییر دهند؛ خطاهای مهم را صریح بررسی کنید.",
        "bash");

    add(403,
        "Custom Exit Codes",
        "در این درس «Custom Exit Codes» را بررسی می‌کنیم؛ کدهای خروج، مدیریت خطا، set -e و -u و -o pipefail، trap و پاک‌سازی امن را بررسی می‌کند.",
        ["Custom Exit Codes: هر فرمان وضعیت خروج ۰ تا ۲۵۵ دارد؛ `exit` اسکریپت و `return` تابع را پایان می‌دهد و `$?` وضعیت آخرین فرمان است.", "Custom Exit Codes: `set -e` اجرا را در خطای مدیریت‌نشده متوقف می‌کند، `set -u` متغیر تعریف‌نشده را خطا می‌داند و `pipefail` شکست پایپ را آشکار می‌کند؛ `trap` پاک‌سازی را تضمین می‌کند.", "کاربرد عملی: در ابتدای اسکریپت‌های جدی `set -Eeuo pipefail` را فعال کنید، خطاها را به stderr بفرستید و با `trap cleanup EXIT` فایل‌های موقت را پاک کنید."],
        "f() { return 42; }; f; echo \"$?\"",
        "42",
        "`set -e` جادویی نیست؛ فرمان‌های داخل شرط، پایپ‌ها و command substitution می‌توانند رفتار آن را تغییر دهند؛ خطاهای مهم را صریح بررسی کنید.",
        "bash");

    add(404,
        "Error Messages on stderr",
        "در این درس «Error Messages on stderr» را بررسی می‌کنیم؛ کدهای خروج، مدیریت خطا، set -e و -u و -o pipefail، trap و پاک‌سازی امن را بررسی می‌کند.",
        ["Error Messages on stderr: هر فرمان وضعیت خروج ۰ تا ۲۵۵ دارد؛ `exit` اسکریپت و `return` تابع را پایان می‌دهد و `$?` وضعیت آخرین فرمان است.", "Error Messages on stderr: `set -e` اجرا را در خطای مدیریت‌نشده متوقف می‌کند، `set -u` متغیر تعریف‌نشده را خطا می‌داند و `pipefail` شکست پایپ را آشکار می‌کند؛ `trap` پاک‌سازی را تضمین می‌کند.", "کاربرد عملی: در ابتدای اسکریپت‌های جدی `set -Eeuo pipefail` را فعال کنید، خطاها را به stderr بفرستید و با `trap cleanup EXIT` فایل‌های موقت را پاک کنید."],
        "echo 'something failed' >&2 2>/tmp/err; cat /tmp/err; rm /tmp/err",
        "something failed",
        "`set -e` جادویی نیست؛ فرمان‌های داخل شرط، پایپ‌ها و command substitution می‌توانند رفتار آن را تغییر دهند؛ خطاهای مهم را صریح بررسی کنید.",
        "bash");

    add(405,
        "Error Handling Patterns",
        "در این درس «Error Handling Patterns» را بررسی می‌کنیم؛ کدهای خروج، مدیریت خطا، set -e و -u و -o pipefail، trap و پاک‌سازی امن را بررسی می‌کند.",
        ["Error Handling Patterns: هر فرمان وضعیت خروج ۰ تا ۲۵۵ دارد؛ `exit` اسکریپت و `return` تابع را پایان می‌دهد و `$?` وضعیت آخرین فرمان است.", "Error Handling Patterns: `set -e` اجرا را در خطای مدیریت‌نشده متوقف می‌کند، `set -u` متغیر تعریف‌نشده را خطا می‌داند و `pipefail` شکست پایپ را آشکار می‌کند؛ `trap` پاک‌سازی را تضمین می‌کند.", "کاربرد عملی: در ابتدای اسکریپت‌های جدی `set -Eeuo pipefail` را فعال کنید، خطاها را به stderr بفرستید و با `trap cleanup EXIT` فایل‌های موقت را پاک کنید."],
        "cmd() { return 1; }; if ! cmd; then echo failed; fi",
        "failed",
        "`set -e` جادویی نیست؛ فرمان‌های داخل شرط، پایپ‌ها و command substitution می‌توانند رفتار آن را تغییر دهند؛ خطاهای مهم را صریح بررسی کنید.",
        "bash");

    add(406,
        "set -e (errexit)",
        "در این درس «set -e (errexit)» را بررسی می‌کنیم؛ کدهای خروج، مدیریت خطا، set -e و -u و -o pipefail، trap و پاک‌سازی امن را بررسی می‌کند.",
        ["set -e (errexit): هر فرمان وضعیت خروج ۰ تا ۲۵۵ دارد؛ `exit` اسکریپت و `return` تابع را پایان می‌دهد و `$?` وضعیت آخرین فرمان است.", "set -e (errexit): `set -e` اجرا را در خطای مدیریت‌نشده متوقف می‌کند، `set -u` متغیر تعریف‌نشده را خطا می‌داند و `pipefail` شکست پایپ را آشکار می‌کند؛ `trap` پاک‌سازی را تضمین می‌کند.", "کاربرد عملی: در ابتدای اسکریپت‌های جدی `set -Eeuo pipefail` را فعال کنید، خطاها را به stderr بفرستید و با `trap cleanup EXIT` فایل‌های موقت را پاک کنید."],
        "bash -c 'set -e; false; echo no' || echo stopped",
        "stopped",
        "`set -e` جادویی نیست؛ فرمان‌های داخل شرط، پایپ‌ها و command substitution می‌توانند رفتار آن را تغییر دهند؛ خطاهای مهم را صریح بررسی کنید.",
        "bash");

    add(407,
        "set -u (nounset)",
        "در این درس «set -u (nounset)» را بررسی می‌کنیم؛ کدهای خروج، مدیریت خطا، set -e و -u و -o pipefail، trap و پاک‌سازی امن را بررسی می‌کند.",
        ["set -u (nounset): هر فرمان وضعیت خروج ۰ تا ۲۵۵ دارد؛ `exit` اسکریپت و `return` تابع را پایان می‌دهد و `$?` وضعیت آخرین فرمان است.", "set -u (nounset): `set -e` اجرا را در خطای مدیریت‌نشده متوقف می‌کند، `set -u` متغیر تعریف‌نشده را خطا می‌داند و `pipefail` شکست پایپ را آشکار می‌کند؛ `trap` پاک‌سازی را تضمین می‌کند.", "کاربرد عملی: در ابتدای اسکریپت‌های جدی `set -Eeuo pipefail` را فعال کنید، خطاها را به stderr بفرستید و با `trap cleanup EXIT` فایل‌های موقت را پاک کنید."],
        "bash -c 'set -u; echo \"$missing\"' 2>/dev/null || echo failed",
        "failed",
        "`set -e` جادویی نیست؛ فرمان‌های داخل شرط، پایپ‌ها و command substitution می‌توانند رفتار آن را تغییر دهند؛ خطاهای مهم را صریح بررسی کنید.",
        "bash");

    add(408,
        "set -o pipefail",
        "در این درس «set -o pipefail» را بررسی می‌کنیم؛ کدهای خروج، مدیریت خطا، set -e و -u و -o pipefail، trap و پاک‌سازی امن را بررسی می‌کند.",
        ["set -o pipefail: هر فرمان وضعیت خروج ۰ تا ۲۵۵ دارد؛ `exit` اسکریپت و `return` تابع را پایان می‌دهد و `$?` وضعیت آخرین فرمان است.", "set -o pipefail: `set -e` اجرا را در خطای مدیریت‌نشده متوقف می‌کند، `set -u` متغیر تعریف‌نشده را خطا می‌داند و `pipefail` شکست پایپ را آشکار می‌کند؛ `trap` پاک‌سازی را تضمین می‌کند.", "کاربرد عملی: در ابتدای اسکریپت‌های جدی `set -Eeuo pipefail` را فعال کنید، خطاها را به stderr بفرستید و با `trap cleanup EXIT` فایل‌های موقت را پاک کنید."],
        "bash -c 'set -o pipefail; false | true'; echo \"$?\"",
        "1",
        "`set -e` جادویی نیست؛ فرمان‌های داخل شرط، پایپ‌ها و command substitution می‌توانند رفتار آن را تغییر دهند؛ خطاهای مهم را صریح بررسی کنید.",
        "bash");

    add(409,
        "set -E and errtrace",
        "در این درس «set -E and errtrace» را بررسی می‌کنیم؛ کدهای خروج، مدیریت خطا، set -e و -u و -o pipefail، trap و پاک‌سازی امن را بررسی می‌کند.",
        ["set -E and errtrace: هر فرمان وضعیت خروج ۰ تا ۲۵۵ دارد؛ `exit` اسکریپت و `return` تابع را پایان می‌دهد و `$?` وضعیت آخرین فرمان است.", "set -E and errtrace: `set -e` اجرا را در خطای مدیریت‌نشده متوقف می‌کند، `set -u` متغیر تعریف‌نشده را خطا می‌داند و `pipefail` شکست پایپ را آشکار می‌کند؛ `trap` پاک‌سازی را تضمین می‌کند.", "کاربرد عملی: در ابتدای اسکریپت‌های جدی `set -Eeuo pipefail` را فعال کنید، خطاها را به stderr بفرستید و با `trap cleanup EXIT` فایل‌های موقت را پاک کنید."],
        "set -E; trap 'echo \"ERR trap\"' ERR; false; echo continuing",
        "ERR trap\ncontinuing",
        "`set -e` جادویی نیست؛ فرمان‌های داخل شرط، پایپ‌ها و command substitution می‌توانند رفتار آن را تغییر دهند؛ خطاهای مهم را صریح بررسی کنید.",
        "bash");

    add(410,
        "ERR Trap",
        "در این درس «ERR Trap» را بررسی می‌کنیم؛ کدهای خروج، مدیریت خطا، set -e و -u و -o pipefail، trap و پاک‌سازی امن را بررسی می‌کند.",
        ["ERR Trap: هر فرمان وضعیت خروج ۰ تا ۲۵۵ دارد؛ `exit` اسکریپت و `return` تابع را پایان می‌دهد و `$?` وضعیت آخرین فرمان است.", "ERR Trap: `set -e` اجرا را در خطای مدیریت‌نشده متوقف می‌کند، `set -u` متغیر تعریف‌نشده را خطا می‌داند و `pipefail` شکست پایپ را آشکار می‌کند؛ `trap` پاک‌سازی را تضمین می‌کند.", "کاربرد عملی: در ابتدای اسکریپت‌های جدی `set -Eeuo pipefail` را فعال کنید، خطاها را به stderr بفرستید و با `trap cleanup EXIT` فایل‌های موقت را پاک کنید."],
        "trap 'echo \"error at line $LINENO\"' ERR; false || true; echo handled",
        "handled",
        "`set -e` جادویی نیست؛ فرمان‌های داخل شرط، پایپ‌ها و command substitution می‌توانند رفتار آن را تغییر دهند؛ خطاهای مهم را صریح بررسی کنید.",
        "bash");

    add(411,
        "Inherit_errexit",
        "در این درس «Inherit_errexit» را بررسی می‌کنیم؛ کدهای خروج، مدیریت خطا، set -e و -u و -o pipefail، trap و پاک‌سازی امن را بررسی می‌کند.",
        ["Inherit_errexit: هر فرمان وضعیت خروج ۰ تا ۲۵۵ دارد؛ `exit` اسکریپت و `return` تابع را پایان می‌دهد و `$?` وضعیت آخرین فرمان است.", "Inherit_errexit: `set -e` اجرا را در خطای مدیریت‌نشده متوقف می‌کند، `set -u` متغیر تعریف‌نشده را خطا می‌داند و `pipefail` شکست پایپ را آشکار می‌کند؛ `trap` پاک‌سازی را تضمین می‌کند.", "کاربرد عملی: در ابتدای اسکریپت‌های جدی `set -Eeuo pipefail` را فعال کنید، خطاها را به stderr بفرستید و با `trap cleanup EXIT` فایل‌های موقت را پاک کنید."],
        "shopt -s inherit_errexit; shopt -q inherit_errexit && echo enabled",
        "enabled",
        "`set -e` جادویی نیست؛ فرمان‌های داخل شرط، پایپ‌ها و command substitution می‌توانند رفتار آن را تغییر دهند؛ خطاهای مهم را صریح بررسی کنید.",
        "bash");

    add(412,
        "Error Propagation",
        "در این درس «Error Propagation» را بررسی می‌کنیم؛ کدهای خروج، مدیریت خطا، set -e و -u و -o pipefail، trap و پاک‌سازی امن را بررسی می‌کند.",
        ["Error Propagation: هر فرمان وضعیت خروج ۰ تا ۲۵۵ دارد؛ `exit` اسکریپت و `return` تابع را پایان می‌دهد و `$?` وضعیت آخرین فرمان است.", "Error Propagation: `set -e` اجرا را در خطای مدیریت‌نشده متوقف می‌کند، `set -u` متغیر تعریف‌نشده را خطا می‌داند و `pipefail` شکست پایپ را آشکار می‌کند؛ `trap` پاک‌سازی را تضمین می‌کند.", "کاربرد عملی: در ابتدای اسکریپت‌های جدی `set -Eeuo pipefail` را فعال کنید، خطاها را به stderr بفرستید و با `trap cleanup EXIT` فایل‌های موقت را پاک کنید."],
        "f() { false; }; if ! f; then echo propagated; fi",
        "propagated",
        "`set -e` جادویی نیست؛ فرمان‌های داخل شرط، پایپ‌ها و command substitution می‌توانند رفتار آن را تغییر دهند؛ خطاهای مهم را صریح بررسی کنید.",
        "bash");

    add(413,
        "Safe Cleanup on Failure",
        "در این درس «Safe Cleanup on Failure» را بررسی می‌کنیم؛ کدهای خروج، مدیریت خطا، set -e و -u و -o pipefail، trap و پاک‌سازی امن را بررسی می‌کند.",
        ["Safe Cleanup on Failure: هر فرمان وضعیت خروج ۰ تا ۲۵۵ دارد؛ `exit` اسکریپت و `return` تابع را پایان می‌دهد و `$?` وضعیت آخرین فرمان است.", "Safe Cleanup on Failure: `set -e` اجرا را در خطای مدیریت‌نشده متوقف می‌کند، `set -u` متغیر تعریف‌نشده را خطا می‌داند و `pipefail` شکست پایپ را آشکار می‌کند؛ `trap` پاک‌سازی را تضمین می‌کند.", "کاربرد عملی: در ابتدای اسکریپت‌های جدی `set -Eeuo pipefail` را فعال کنید، خطاها را به stderr بفرستید و با `trap cleanup EXIT` فایل‌های موقت را پاک کنید."],
        "tmp=$(mktemp); trap 'rm -f \"$tmp\"' EXIT; printf 'created temporary file\\n'",
        "created temporary file",
        "`set -e` جادویی نیست؛ فرمان‌های داخل شرط، پایپ‌ها و command substitution می‌توانند رفتار آن را تغییر دهند؛ خطاهای مهم را صریح بررسی کنید.",
        "bash");

    add(414,
        "Command Failure Checks",
        "در این درس «Command Failure Checks» را بررسی می‌کنیم؛ کدهای خروج، مدیریت خطا، set -e و -u و -o pipefail، trap و پاک‌سازی امن را بررسی می‌کند.",
        ["Command Failure Checks: هر فرمان وضعیت خروج ۰ تا ۲۵۵ دارد؛ `exit` اسکریپت و `return` تابع را پایان می‌دهد و `$?` وضعیت آخرین فرمان است.", "Command Failure Checks: `set -e` اجرا را در خطای مدیریت‌نشده متوقف می‌کند، `set -u` متغیر تعریف‌نشده را خطا می‌داند و `pipefail` شکست پایپ را آشکار می‌کند؛ `trap` پاک‌سازی را تضمین می‌کند.", "کاربرد عملی: در ابتدای اسکریپت‌های جدی `set -Eeuo pipefail` را فعال کنید، خطاها را به stderr بفرستید و با `trap cleanup EXIT` فایل‌های موقت را پاک کنید."],
        "if cp /missing /tmp/ 2>/dev/null; then echo ok; else echo failed; fi",
        "failed",
        "`set -e` جادویی نیست؛ فرمان‌های داخل شرط، پایپ‌ها و command substitution می‌توانند رفتار آن را تغییر دهند؛ خطاهای مهم را صریح بررسی کنید.",
        "bash");

    add(415,
        "Avoiding Unhandled Errors",
        "در این درس «Avoiding Unhandled Errors» را بررسی می‌کنیم؛ کدهای خروج، مدیریت خطا، set -e و -u و -o pipefail، trap و پاک‌سازی امن را بررسی می‌کند.",
        ["Avoiding Unhandled Errors: هر فرمان وضعیت خروج ۰ تا ۲۵۵ دارد؛ `exit` اسکریپت و `return` تابع را پایان می‌دهد و `$?` وضعیت آخرین فرمان است.", "Avoiding Unhandled Errors: `set -e` اجرا را در خطای مدیریت‌نشده متوقف می‌کند، `set -u` متغیر تعریف‌نشده را خطا می‌داند و `pipefail` شکست پایپ را آشکار می‌کند؛ `trap` پاک‌سازی را تضمین می‌کند.", "کاربرد عملی: در ابتدای اسکریپت‌های جدی `set -Eeuo pipefail` را فعال کنید، خطاها را به stderr بفرستید و با `trap cleanup EXIT` فایل‌های موقت را پاک کنید."],
        "set -Eeuo pipefail; main() { echo running; }; trap 'echo \"exit=$?\"' EXIT; main",
        "running\nexit=0",
        "`set -e` جادویی نیست؛ فرمان‌های داخل شرط، پایپ‌ها و command substitution می‌توانند رفتار آن را تغییر دهند؛ خطاهای مهم را صریح بررسی کنید.",
        "bash");

})();
