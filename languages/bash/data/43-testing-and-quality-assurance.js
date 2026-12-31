(function () {
    const add = bashGroup("43. Testing and Quality Assurance");

    add(745,
        "Shell Script Testing",
        "در این درس «Shell Script Testing» را بررسی می‌کنیم؛ روش‌های تست اسکریپت، Bats، ShellCheck، shfmt و یکپارچه‌سازی پیوسته را معرفی می‌کند.",
        ["Shell Script Testing: تست shell شامل تست واحد برای توابع، تست یکپارچه برای تعامل فرمان‌ها و تست انتهابه‌انتها برای سناریوی کاربر است؛ Bats چارچوب رایج تست است.", "Shell Script Testing: در Bats از `@test`، `run`، `assert` و `setup`/`teardown` استفاده می‌شود؛ ShellCheck تحلیل ایستا و shfmt قالب‌بندی می‌کند و CI این بررسی‌ها را خودکار می‌سازد.", "کاربرد عملی: کد خروج، stdout/stderr و عوارض جانبی فایل‌ها را تست کنید، fixtureهای موقت بسازید و CI را با `shellcheck`، `shfmt -d` و `bats` اجرا کنید."],
        "printf '%s\\n' 'test functions by calling them with known inputs'",
        "test functions by calling them with known inputs",
        "تست خروجی دقیق برای پیام‌های دارای تاریخ یا رنگ شکننده است؛ بخش‌های پایدار خروجی را تست کنید یا قالب را قطعی بسازید.",
        "bash");

    add(746,
        "Unit Testing Shell Scripts",
        "در این درس «Unit Testing Shell Scripts» را بررسی می‌کنیم؛ روش‌های تست اسکریپت، Bats، ShellCheck، shfmt و یکپارچه‌سازی پیوسته را معرفی می‌کند.",
        ["Unit Testing Shell Scripts: تست shell شامل تست واحد برای توابع، تست یکپارچه برای تعامل فرمان‌ها و تست انتهابه‌انتها برای سناریوی کاربر است؛ Bats چارچوب رایج تست است.", "Unit Testing Shell Scripts: در Bats از `@test`، `run`، `assert` و `setup`/`teardown` استفاده می‌شود؛ ShellCheck تحلیل ایستا و shfmt قالب‌بندی می‌کند و CI این بررسی‌ها را خودکار می‌سازد.", "کاربرد عملی: کد خروج، stdout/stderr و عوارض جانبی فایل‌ها را تست کنید، fixtureهای موقت بسازید و CI را با `shellcheck`، `shfmt -d` و `bats` اجرا کنید."],
        "add() { echo $(( $1 + $2 )); }; [ \"$(add 2 3)\" = 5 ] && echo pass",
        "pass",
        "تست خروجی دقیق برای پیام‌های دارای تاریخ یا رنگ شکننده است؛ بخش‌های پایدار خروجی را تست کنید یا قالب را قطعی بسازید.",
        "bash");

    add(747,
        "Integration Testing",
        "در این درس «Integration Testing» را بررسی می‌کنیم؛ روش‌های تست اسکریپت، Bats، ShellCheck، shfmt و یکپارچه‌سازی پیوسته را معرفی می‌کند.",
        ["Integration Testing: تست shell شامل تست واحد برای توابع، تست یکپارچه برای تعامل فرمان‌ها و تست انتهابه‌انتها برای سناریوی کاربر است؛ Bats چارچوب رایج تست است.", "Integration Testing: در Bats از `@test`، `run`، `assert` و `setup`/`teardown` استفاده می‌شود؛ ShellCheck تحلیل ایستا و shfmt قالب‌بندی می‌کند و CI این بررسی‌ها را خودکار می‌سازد.", "کاربرد عملی: کد خروج، stdout/stderr و عوارض جانبی فایل‌ها را تست کنید، fixtureهای موقت بسازید و CI را با `shellcheck`، `shfmt -d` و `bats` اجرا کنید."],
        "tmp=$(mktemp -d); printf 'a\\nb\\n' > \"$tmp/in\"; [ \"$(wc -l < \"$tmp/in\")\" = 2 ] && echo pass; rm -r \"$tmp\"",
        "pass",
        "تست خروجی دقیق برای پیام‌های دارای تاریخ یا رنگ شکننده است؛ بخش‌های پایدار خروجی را تست کنید یا قالب را قطعی بسازید.",
        "bash");

    add(748,
        "End-to-End Testing",
        "در این درس «End-to-End Testing» را بررسی می‌کنیم؛ روش‌های تست اسکریپت، Bats، ShellCheck، shfmt و یکپارچه‌سازی پیوسته را معرفی می‌کند.",
        ["End-to-End Testing: تست shell شامل تست واحد برای توابع، تست یکپارچه برای تعامل فرمان‌ها و تست انتهابه‌انتها برای سناریوی کاربر است؛ Bats چارچوب رایج تست است.", "End-to-End Testing: در Bats از `@test`، `run`، `assert` و `setup`/`teardown` استفاده می‌شود؛ ShellCheck تحلیل ایستا و shfmt قالب‌بندی می‌کند و CI این بررسی‌ها را خودکار می‌سازد.", "کاربرد عملی: کد خروج، stdout/stderr و عوارض جانبی فایل‌ها را تست کنید، fixtureهای موقت بسازید و CI را با `shellcheck`، `shfmt -d` و `bats` اجرا کنید."],
        "out=$(printf 'hello\\n' | tr a-z A-Z); [ \"$out\" = HELLO ] && echo pass",
        "pass",
        "تست خروجی دقیق برای پیام‌های دارای تاریخ یا رنگ شکننده است؛ بخش‌های پایدار خروجی را تست کنید یا قالب را قطعی بسازید.",
        "bash");

    add(749,
        "Bats-core",
        "در این درس «Bats-core» را بررسی می‌کنیم؛ روش‌های تست اسکریپت، Bats، ShellCheck، shfmt و یکپارچه‌سازی پیوسته را معرفی می‌کند.",
        ["Bats-core: تست shell شامل تست واحد برای توابع، تست یکپارچه برای تعامل فرمان‌ها و تست انتهابه‌انتها برای سناریوی کاربر است؛ Bats چارچوب رایج تست است.", "Bats-core: در Bats از `@test`، `run`، `assert` و `setup`/`teardown` استفاده می‌شود؛ ShellCheck تحلیل ایستا و shfmt قالب‌بندی می‌کند و CI این بررسی‌ها را خودکار می‌سازد.", "کاربرد عملی: کد خروج، stdout/stderr و عوارض جانبی فایل‌ها را تست کنید، fixtureهای موقت بسازید و CI را با `shellcheck`، `shfmt -d` و `bats` اجرا کنید."],
        "bats --version",
        "Bats 1.11.0",
        "تست خروجی دقیق برای پیام‌های دارای تاریخ یا رنگ شکننده است؛ بخش‌های پایدار خروجی را تست کنید یا قالب را قطعی بسازید.",
        "bash");

    add(750,
        "Bats Test Syntax",
        "در این درس «Bats Test Syntax» را بررسی می‌کنیم؛ روش‌های تست اسکریپت، Bats، ShellCheck، shfmt و یکپارچه‌سازی پیوسته را معرفی می‌کند.",
        ["Bats Test Syntax: تست shell شامل تست واحد برای توابع، تست یکپارچه برای تعامل فرمان‌ها و تست انتهابه‌انتها برای سناریوی کاربر است؛ Bats چارچوب رایج تست است.", "Bats Test Syntax: در Bats از `@test`، `run`، `assert` و `setup`/`teardown` استفاده می‌شود؛ ShellCheck تحلیل ایستا و shfmt قالب‌بندی می‌کند و CI این بررسی‌ها را خودکار می‌سازد.", "کاربرد عملی: کد خروج، stdout/stderr و عوارض جانبی فایل‌ها را تست کنید، fixtureهای موقت بسازید و CI را با `shellcheck`، `shfmt -d` و `bats` اجرا کنید."],
        "printf '%s\\n' '@test \"adds numbers\" { run expr 2 + 3; [ \"$status\" -eq 0 ]; [ \"$output\" = 5 ]; }'",
        "@test \"adds numbers\" { run expr 2 + 3; [ \"$status\" -eq 0 ]; [ \"$output\" = 5 ]; }",
        "تست خروجی دقیق برای پیام‌های دارای تاریخ یا رنگ شکننده است؛ بخش‌های پایدار خروجی را تست کنید یا قالب را قطعی بسازید.",
        "bash");

    add(751,
        "Assertions and Test Helpers",
        "در این درس «Assertions and Test Helpers» را بررسی می‌کنیم؛ روش‌های تست اسکریپت، Bats، ShellCheck، shfmt و یکپارچه‌سازی پیوسته را معرفی می‌کند.",
        ["Assertions and Test Helpers: تست shell شامل تست واحد برای توابع، تست یکپارچه برای تعامل فرمان‌ها و تست انتهابه‌انتها برای سناریوی کاربر است؛ Bats چارچوب رایج تست است.", "Assertions and Test Helpers: در Bats از `@test`، `run`، `assert` و `setup`/`teardown` استفاده می‌شود؛ ShellCheck تحلیل ایستا و shfmt قالب‌بندی می‌کند و CI این بررسی‌ها را خودکار می‌سازد.", "کاربرد عملی: کد خروج، stdout/stderr و عوارض جانبی فایل‌ها را تست کنید، fixtureهای موقت بسازید و CI را با `shellcheck`، `shfmt -d` و `bats` اجرا کنید."],
        "assert_eq() { [ \"$1\" = \"$2\" ] || { echo \"expected $2 got $1\" >&2; return 1; }; }; assert_eq ok ok && echo pass",
        "pass",
        "تست خروجی دقیق برای پیام‌های دارای تاریخ یا رنگ شکننده است؛ بخش‌های پایدار خروجی را تست کنید یا قالب را قطعی بسازید.",
        "bash");

    add(752,
        "Setup and Teardown",
        "در این درس «Setup and Teardown» را بررسی می‌کنیم؛ روش‌های تست اسکریپت، Bats، ShellCheck، shfmt و یکپارچه‌سازی پیوسته را معرفی می‌کند.",
        ["Setup and Teardown: تست shell شامل تست واحد برای توابع، تست یکپارچه برای تعامل فرمان‌ها و تست انتهابه‌انتها برای سناریوی کاربر است؛ Bats چارچوب رایج تست است.", "Setup and Teardown: در Bats از `@test`، `run`، `assert` و `setup`/`teardown` استفاده می‌شود؛ ShellCheck تحلیل ایستا و shfmt قالب‌بندی می‌کند و CI این بررسی‌ها را خودکار می‌سازد.", "کاربرد عملی: کد خروج، stdout/stderr و عوارض جانبی فایل‌ها را تست کنید، fixtureهای موقت بسازید و CI را با `shellcheck`، `shfmt -d` و `bats` اجرا کنید."],
        "setup() { tmp=$(mktemp -d); }; teardown() { rm -rf \"$tmp\"; }; setup; echo \"$tmp\"; teardown",
        "/tmp/tmp.a1B2C3",
        "تست خروجی دقیق برای پیام‌های دارای تاریخ یا رنگ شکننده است؛ بخش‌های پایدار خروجی را تست کنید یا قالب را قطعی بسازید.",
        "bash");

    add(753,
        "Testing Exit Codes",
        "در این درس «Testing Exit Codes» را بررسی می‌کنیم؛ روش‌های تست اسکریپت، Bats، ShellCheck، shfmt و یکپارچه‌سازی پیوسته را معرفی می‌کند.",
        ["Testing Exit Codes: تست shell شامل تست واحد برای توابع، تست یکپارچه برای تعامل فرمان‌ها و تست انتهابه‌انتها برای سناریوی کاربر است؛ Bats چارچوب رایج تست است.", "Testing Exit Codes: در Bats از `@test`، `run`، `assert` و `setup`/`teardown` استفاده می‌شود؛ ShellCheck تحلیل ایستا و shfmt قالب‌بندی می‌کند و CI این بررسی‌ها را خودکار می‌سازد.", "کاربرد عملی: کد خروج، stdout/stderr و عوارض جانبی فایل‌ها را تست کنید، fixtureهای موقت بسازید و CI را با `shellcheck`، `shfmt -d` و `bats` اجرا کنید."],
        "f() { return 7; }; f; [ \"$?\" -eq 7 ] && echo pass",
        "pass",
        "تست خروجی دقیق برای پیام‌های دارای تاریخ یا رنگ شکننده است؛ بخش‌های پایدار خروجی را تست کنید یا قالب را قطعی بسازید.",
        "bash");

    add(754,
        "Testing Standard Output and Error",
        "در این درس «Testing Standard Output and Error» را بررسی می‌کنیم؛ روش‌های تست اسکریپت، Bats، ShellCheck، shfmt و یکپارچه‌سازی پیوسته را معرفی می‌کند.",
        ["Testing Standard Output and Error: تست shell شامل تست واحد برای توابع، تست یکپارچه برای تعامل فرمان‌ها و تست انتهابه‌انتها برای سناریوی کاربر است؛ Bats چارچوب رایج تست است.", "Testing Standard Output and Error: در Bats از `@test`، `run`، `assert` و `setup`/`teardown` استفاده می‌شود؛ ShellCheck تحلیل ایستا و shfmt قالب‌بندی می‌کند و CI این بررسی‌ها را خودکار می‌سازد.", "کاربرد عملی: کد خروج، stdout/stderr و عوارض جانبی فایل‌ها را تست کنید، fixtureهای موقت بسازید و CI را با `shellcheck`، `shfmt -d` و `bats` اجرا کنید."],
        "err=$( (echo message >&2) 2>&1 ); [ \"$err\" = message ] && echo pass",
        "pass",
        "تست خروجی دقیق برای پیام‌های دارای تاریخ یا رنگ شکننده است؛ بخش‌های پایدار خروجی را تست کنید یا قالب را قطعی بسازید.",
        "bash");

    add(755,
        "Testing Files and Side Effects",
        "در این درس «Testing Files and Side Effects» را بررسی می‌کنیم؛ روش‌های تست اسکریپت، Bats، ShellCheck، shfmt و یکپارچه‌سازی پیوسته را معرفی می‌کند.",
        ["Testing Files and Side Effects: تست shell شامل تست واحد برای توابع، تست یکپارچه برای تعامل فرمان‌ها و تست انتهابه‌انتها برای سناریوی کاربر است؛ Bats چارچوب رایج تست است.", "Testing Files and Side Effects: در Bats از `@test`، `run`، `assert` و `setup`/`teardown` استفاده می‌شود؛ ShellCheck تحلیل ایستا و shfmt قالب‌بندی می‌کند و CI این بررسی‌ها را خودکار می‌سازد.", "کاربرد عملی: کد خروج، stdout/stderr و عوارض جانبی فایل‌ها را تست کنید، fixtureهای موقت بسازید و CI را با `shellcheck`، `shfmt -d` و `bats` اجرا کنید."],
        "tmp=$(mktemp); echo hi > \"$tmp\"; [ -s \"$tmp\" ] && echo pass; rm \"$tmp\"",
        "pass",
        "تست خروجی دقیق برای پیام‌های دارای تاریخ یا رنگ شکننده است؛ بخش‌های پایدار خروجی را تست کنید یا قالب را قطعی بسازید.",
        "bash");

    add(756,
        "Test Fixtures",
        "در این درس «Test Fixtures» را بررسی می‌کنیم؛ روش‌های تست اسکریپت، Bats، ShellCheck، shfmt و یکپارچه‌سازی پیوسته را معرفی می‌کند.",
        ["Test Fixtures: تست shell شامل تست واحد برای توابع، تست یکپارچه برای تعامل فرمان‌ها و تست انتهابه‌انتها برای سناریوی کاربر است؛ Bats چارچوب رایج تست است.", "Test Fixtures: در Bats از `@test`، `run`، `assert` و `setup`/`teardown` استفاده می‌شود؛ ShellCheck تحلیل ایستا و shfmt قالب‌بندی می‌کند و CI این بررسی‌ها را خودکار می‌سازد.", "کاربرد عملی: کد خروج، stdout/stderr و عوارض جانبی فایل‌ها را تست کنید، fixtureهای موقت بسازید و CI را با `shellcheck`، `shfmt -d` و `bats` اجرا کنید."],
        "tmp=$(mktemp -d); printf 'a\\nb\\n' > \"$tmp/input.txt\"; [ \"$(wc -l < \"$tmp/input.txt\")\" = 2 ] && echo pass; rm -r \"$tmp\"",
        "pass",
        "تست خروجی دقیق برای پیام‌های دارای تاریخ یا رنگ شکننده است؛ بخش‌های پایدار خروجی را تست کنید یا قالب را قطعی بسازید.",
        "bash");

    add(757,
        "Test Coverage Concepts",
        "در این درس «Test Coverage Concepts» را بررسی می‌کنیم؛ روش‌های تست اسکریپت، Bats، ShellCheck، shfmt و یکپارچه‌سازی پیوسته را معرفی می‌کند.",
        ["Test Coverage Concepts: تست shell شامل تست واحد برای توابع، تست یکپارچه برای تعامل فرمان‌ها و تست انتهابه‌انتها برای سناریوی کاربر است؛ Bats چارچوب رایج تست است.", "Test Coverage Concepts: در Bats از `@test`، `run`، `assert` و `setup`/`teardown` استفاده می‌شود؛ ShellCheck تحلیل ایستا و shfmt قالب‌بندی می‌کند و CI این بررسی‌ها را خودکار می‌سازد.", "کاربرد عملی: کد خروج، stdout/stderr و عوارض جانبی فایل‌ها را تست کنید، fixtureهای موقت بسازید و CI را با `shellcheck`، `shfmt -d` و `bats` اجرا کنید."],
        "printf '%s\\n' 'cover success, failure, and edge paths'",
        "cover success, failure, and edge paths",
        "تست خروجی دقیق برای پیام‌های دارای تاریخ یا رنگ شکننده است؛ بخش‌های پایدار خروجی را تست کنید یا قالب را قطعی بسازید.",
        "bash");

    add(758,
        "ShellCheck in CI",
        "در این درس «ShellCheck in CI» را بررسی می‌کنیم؛ روش‌های تست اسکریپت، Bats، ShellCheck، shfmt و یکپارچه‌سازی پیوسته را معرفی می‌کند.",
        ["ShellCheck in CI: تست shell شامل تست واحد برای توابع، تست یکپارچه برای تعامل فرمان‌ها و تست انتهابه‌انتها برای سناریوی کاربر است؛ Bats چارچوب رایج تست است.", "ShellCheck in CI: در Bats از `@test`، `run`، `assert` و `setup`/`teardown` استفاده می‌شود؛ ShellCheck تحلیل ایستا و shfmt قالب‌بندی می‌کند و CI این بررسی‌ها را خودکار می‌سازد.", "کاربرد عملی: کد خروج، stdout/stderr و عوارض جانبی فایل‌ها را تست کنید، fixtureهای موقت بسازید و CI را با `shellcheck`، `shfmt -d` و `bats` اجرا کنید."],
        "shellcheck -S warning scripts/*.sh && echo clean",
        "clean",
        "تست خروجی دقیق برای پیام‌های دارای تاریخ یا رنگ شکننده است؛ بخش‌های پایدار خروجی را تست کنید یا قالب را قطعی بسازید.",
        "bash");

    add(759,
        "Formatting and Linting",
        "در این درس «Formatting and Linting» را بررسی می‌کنیم؛ روش‌های تست اسکریپت، Bats، ShellCheck، shfmt و یکپارچه‌سازی پیوسته را معرفی می‌کند.",
        ["Formatting and Linting: تست shell شامل تست واحد برای توابع، تست یکپارچه برای تعامل فرمان‌ها و تست انتهابه‌انتها برای سناریوی کاربر است؛ Bats چارچوب رایج تست است.", "Formatting and Linting: در Bats از `@test`، `run`، `assert` و `setup`/`teardown` استفاده می‌شود؛ ShellCheck تحلیل ایستا و shfmt قالب‌بندی می‌کند و CI این بررسی‌ها را خودکار می‌سازد.", "کاربرد عملی: کد خروج، stdout/stderr و عوارض جانبی فایل‌ها را تست کنید، fixtureهای موقت بسازید و CI را با `shellcheck`، `shfmt -d` و `bats` اجرا کنید."],
        "shfmt -d script.sh && shellcheck script.sh && echo clean",
        "clean",
        "تست خروجی دقیق برای پیام‌های دارای تاریخ یا رنگ شکننده است؛ بخش‌های پایدار خروجی را تست کنید یا قالب را قطعی بسازید.",
        "bash");

    add(760,
        "shfmt",
        "در این درس «shfmt» را بررسی می‌کنیم؛ روش‌های تست اسکریپت، Bats، ShellCheck، shfmt و یکپارچه‌سازی پیوسته را معرفی می‌کند.",
        ["shfmt: تست shell شامل تست واحد برای توابع، تست یکپارچه برای تعامل فرمان‌ها و تست انتهابه‌انتها برای سناریوی کاربر است؛ Bats چارچوب رایج تست است.", "shfmt: در Bats از `@test`، `run`، `assert` و `setup`/`teardown` استفاده می‌شود؛ ShellCheck تحلیل ایستا و shfmt قالب‌بندی می‌کند و CI این بررسی‌ها را خودکار می‌سازد.", "کاربرد عملی: کد خروج، stdout/stderr و عوارض جانبی فایل‌ها را تست کنید، fixtureهای موقت بسازید و CI را با `shellcheck`، `shfmt -d` و `bats` اجرا کنید."],
        "printf 'if true;then echo ok;fi\\n' | shfmt",
        "if true; then\n\techo ok\nfi",
        "تست خروجی دقیق برای پیام‌های دارای تاریخ یا رنگ شکننده است؛ بخش‌های پایدار خروجی را تست کنید یا قالب را قطعی بسازید.",
        "bash");

    add(761,
        "Continuous Integration for Shell Scripts",
        "در این درس «Continuous Integration for Shell Scripts» را بررسی می‌کنیم؛ روش‌های تست اسکریپت، Bats، ShellCheck، shfmt و یکپارچه‌سازی پیوسته را معرفی می‌کند.",
        ["Continuous Integration for Shell Scripts: تست shell شامل تست واحد برای توابع، تست یکپارچه برای تعامل فرمان‌ها و تست انتهابه‌انتها برای سناریوی کاربر است؛ Bats چارچوب رایج تست است.", "Continuous Integration for Shell Scripts: در Bats از `@test`، `run`، `assert` و `setup`/`teardown` استفاده می‌شود؛ ShellCheck تحلیل ایستا و shfmt قالب‌بندی می‌کند و CI این بررسی‌ها را خودکار می‌سازد.", "کاربرد عملی: کد خروج، stdout/stderr و عوارض جانبی فایل‌ها را تست کنید، fixtureهای موقت بسازید و CI را با `shellcheck`، `shfmt -d` و `bats` اجرا کنید."],
        "printf '%s\\n' 'stages: lint, test, package'",
        "stages: lint, test, package",
        "تست خروجی دقیق برای پیام‌های دارای تاریخ یا رنگ شکننده است؛ بخش‌های پایدار خروجی را تست کنید یا قالب را قطعی بسازید.",
        "bash");

})();
