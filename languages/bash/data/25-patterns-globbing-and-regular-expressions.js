(function () {
    const add = bashGroup("25. Patterns, Globbing and Regular Expressions");

    add(425,
        "Filename Expansion",
        "در این درس «Filename Expansion» را بررسی می‌کنیم؛ الگوهای filename expansion، extglob، nullglob و failglob، globstar و regex و BASH_REMATCH را بررسی می‌کند.",
        ["Filename Expansion: `*`، `?` و `[abc]` الگوهای glob هستند؛ گزینه‌های `nullglob`، `failglob` و `dotglob` رفتار عدم تطابق و فایل‌های مخفی را تغییر می‌دهند.", "Filename Expansion: `extglob` الگوهای توسعه‌یافته و `globstar` جستجوی بازگشتی با `**` را فعال می‌کند؛ `[[ string =~ regex ]]` تطبیق regex انجام می‌دهد و نتیجه را در BASH_REMATCH می‌گذارد.", "کاربرد عملی: برای تطبیق دقیق در اسکریپت‌ها `shopt -s nullglob` را در نظر بگیرید، از `find` برای جستجوی پیچیده استفاده کنید و regex را در متغیر نگه دارید تا نقل‌قول آن امن‌تر باشد."],
        "mkdir d; touch d/a.txt d/b.txt; printf '%s\\n' d/*.txt; rm -r d",
        "d/a.txt\nd/b.txt",
        "glob و regex یکسان نیستند: `*` در glob هر رشته‌ای است اما در regex معنای تکرار دارد؛ ابزار و نحو را با هم اشتباه نگیرید.",
        "bash");

    add(426,
        "Asterisk (*)",
        "در این درس «Asterisk (*)» را بررسی می‌کنیم؛ الگوهای filename expansion، extglob، nullglob و failglob، globstar و regex و BASH_REMATCH را بررسی می‌کند.",
        ["Asterisk (*): `*`، `?` و `[abc]` الگوهای glob هستند؛ گزینه‌های `nullglob`، `failglob` و `dotglob` رفتار عدم تطابق و فایل‌های مخفی را تغییر می‌دهند.", "Asterisk (*): `extglob` الگوهای توسعه‌یافته و `globstar` جستجوی بازگشتی با `**` را فعال می‌کند؛ `[[ string =~ regex ]]` تطبیق regex انجام می‌دهد و نتیجه را در BASH_REMATCH می‌گذارد.", "کاربرد عملی: برای تطبیق دقیق در اسکریپت‌ها `shopt -s nullglob` را در نظر بگیرید، از `find` برای جستجوی پیچیده استفاده کنید و regex را در متغیر نگه دارید تا نقل‌قول آن امن‌تر باشد."],
        "mkdir d; touch d/a.txt d/b.txt; printf '%s\\n' d/*; rm -r d",
        "d/a.txt\nd/b.txt",
        "glob و regex یکسان نیستند: `*` در glob هر رشته‌ای است اما در regex معنای تکرار دارد؛ ابزار و نحو را با هم اشتباه نگیرید.",
        "bash");

    add(427,
        "Question Mark (?)",
        "در این درس «Question Mark (?)» را بررسی می‌کنیم؛ الگوهای filename expansion، extglob، nullglob و failglob، globstar و regex و BASH_REMATCH را بررسی می‌کند.",
        ["Question Mark (?): `*`، `?` و `[abc]` الگوهای glob هستند؛ گزینه‌های `nullglob`، `failglob` و `dotglob` رفتار عدم تطابق و فایل‌های مخفی را تغییر می‌دهند.", "Question Mark (?): `extglob` الگوهای توسعه‌یافته و `globstar` جستجوی بازگشتی با `**` را فعال می‌کند؛ `[[ string =~ regex ]]` تطبیق regex انجام می‌دهد و نتیجه را در BASH_REMATCH می‌گذارد.", "کاربرد عملی: برای تطبیق دقیق در اسکریپت‌ها `shopt -s nullglob` را در نظر بگیرید، از `find` برای جستجوی پیچیده استفاده کنید و regex را در متغیر نگه دارید تا نقل‌قول آن امن‌تر باشد."],
        "mkdir d; touch d/a1 d/a2 d/b1; printf '%s\\n' d/?1; rm -r d",
        "d/a1\nd/b1",
        "glob و regex یکسان نیستند: `*` در glob هر رشته‌ای است اما در regex معنای تکرار دارد؛ ابزار و نحو را با هم اشتباه نگیرید.",
        "bash");

    add(428,
        "Bracket Expressions",
        "در این درس «Bracket Expressions» را بررسی می‌کنیم؛ الگوهای filename expansion، extglob، nullglob و failglob، globstar و regex و BASH_REMATCH را بررسی می‌کند.",
        ["Bracket Expressions: `*`، `?` و `[abc]` الگوهای glob هستند؛ گزینه‌های `nullglob`، `failglob` و `dotglob` رفتار عدم تطابق و فایل‌های مخفی را تغییر می‌دهند.", "Bracket Expressions: `extglob` الگوهای توسعه‌یافته و `globstar` جستجوی بازگشتی با `**` را فعال می‌کند؛ `[[ string =~ regex ]]` تطبیق regex انجام می‌دهد و نتیجه را در BASH_REMATCH می‌گذارد.", "کاربرد عملی: برای تطبیق دقیق در اسکریپت‌ها `shopt -s nullglob` را در نظر بگیرید، از `find` برای جستجوی پیچیده استفاده کنید و regex را در متغیر نگه دارید تا نقل‌قول آن امن‌تر باشد."],
        "mkdir d; touch d/a.txt d/b.txt d/c.txt; printf '%s\\n' d/[ab].txt; rm -r d",
        "d/a.txt\nd/b.txt",
        "glob و regex یکسان نیستند: `*` در glob هر رشته‌ای است اما در regex معنای تکرار دارد؛ ابزار و نحو را با هم اشتباه نگیرید.",
        "bash");

    add(429,
        "Character Ranges",
        "در این درس «Character Ranges» را بررسی می‌کنیم؛ الگوهای filename expansion، extglob، nullglob و failglob، globstar و regex و BASH_REMATCH را بررسی می‌کند.",
        ["Character Ranges: `*`، `?` و `[abc]` الگوهای glob هستند؛ گزینه‌های `nullglob`، `failglob` و `dotglob` رفتار عدم تطابق و فایل‌های مخفی را تغییر می‌دهند.", "Character Ranges: `extglob` الگوهای توسعه‌یافته و `globstar` جستجوی بازگشتی با `**` را فعال می‌کند؛ `[[ string =~ regex ]]` تطبیق regex انجام می‌دهد و نتیجه را در BASH_REMATCH می‌گذارد.", "کاربرد عملی: برای تطبیق دقیق در اسکریپت‌ها `shopt -s nullglob` را در نظر بگیرید، از `find` برای جستجوی پیچیده استفاده کنید و regex را در متغیر نگه دارید تا نقل‌قول آن امن‌تر باشد."],
        "mkdir d; touch d/a1 d/a2 d/a3; printf '%s\\n' d/a[1-2]; rm -r d",
        "d/a1\nd/a2",
        "glob و regex یکسان نیستند: `*` در glob هر رشته‌ای است اما در regex معنای تکرار دارد؛ ابزار و نحو را با هم اشتباه نگیرید.",
        "bash");

    add(430,
        "Negated Character Classes",
        "در این درس «Negated Character Classes» را بررسی می‌کنیم؛ الگوهای filename expansion، extglob، nullglob و failglob، globstar و regex و BASH_REMATCH را بررسی می‌کند.",
        ["Negated Character Classes: `*`، `?` و `[abc]` الگوهای glob هستند؛ گزینه‌های `nullglob`، `failglob` و `dotglob` رفتار عدم تطابق و فایل‌های مخفی را تغییر می‌دهند.", "Negated Character Classes: `extglob` الگوهای توسعه‌یافته و `globstar` جستجوی بازگشتی با `**` را فعال می‌کند؛ `[[ string =~ regex ]]` تطبیق regex انجام می‌دهد و نتیجه را در BASH_REMATCH می‌گذارد.", "کاربرد عملی: برای تطبیق دقیق در اسکریپت‌ها `shopt -s nullglob` را در نظر بگیرید، از `find` برای جستجوی پیچیده استفاده کنید و regex را در متغیر نگه دارید تا نقل‌قول آن امن‌تر باشد."],
        "mkdir d; touch d/a.txt d/b.txt; printf '%s\\n' d/[!a]*; rm -r d",
        "d/b.txt",
        "glob و regex یکسان نیستند: `*` در glob هر رشته‌ای است اما در regex معنای تکرار دارد؛ ابزار و نحو را با هم اشتباه نگیرید.",
        "bash");

    add(431,
        "Extended Globbing",
        "در این درس «Extended Globbing» را بررسی می‌کنیم؛ الگوهای filename expansion، extglob، nullglob و failglob، globstar و regex و BASH_REMATCH را بررسی می‌کند.",
        ["Extended Globbing: `*`، `?` و `[abc]` الگوهای glob هستند؛ گزینه‌های `nullglob`، `failglob` و `dotglob` رفتار عدم تطابق و فایل‌های مخفی را تغییر می‌دهند.", "Extended Globbing: `extglob` الگوهای توسعه‌یافته و `globstar` جستجوی بازگشتی با `**` را فعال می‌کند؛ `[[ string =~ regex ]]` تطبیق regex انجام می‌دهد و نتیجه را در BASH_REMATCH می‌گذارد.", "کاربرد عملی: برای تطبیق دقیق در اسکریپت‌ها `shopt -s nullglob` را در نظر بگیرید، از `find` برای جستجوی پیچیده استفاده کنید و regex را در متغیر نگه دارید تا نقل‌قول آن امن‌تر باشد."],
        "shopt -s extglob; [[ cat == @(cat|dog) ]] && echo match",
        "match",
        "glob و regex یکسان نیستند: `*` در glob هر رشته‌ای است اما در regex معنای تکرار دارد؛ ابزار و نحو را با هم اشتباه نگیرید.",
        "bash");

    add(432,
        "extglob Option",
        "در این درس «extglob Option» را بررسی می‌کنیم؛ الگوهای filename expansion، extglob، nullglob و failglob، globstar و regex و BASH_REMATCH را بررسی می‌کند.",
        ["extglob Option: `*`، `?` و `[abc]` الگوهای glob هستند؛ گزینه‌های `nullglob`، `failglob` و `dotglob` رفتار عدم تطابق و فایل‌های مخفی را تغییر می‌دهند.", "extglob Option: `extglob` الگوهای توسعه‌یافته و `globstar` جستجوی بازگشتی با `**` را فعال می‌کند؛ `[[ string =~ regex ]]` تطبیق regex انجام می‌دهد و نتیجه را در BASH_REMATCH می‌گذارد.", "کاربرد عملی: برای تطبیق دقیق در اسکریپت‌ها `shopt -s nullglob` را در نظر بگیرید، از `find` برای جستجوی پیچیده استفاده کنید و regex را در متغیر نگه دارید تا نقل‌قول آن امن‌تر باشد."],
        "shopt -s extglob; shopt -q extglob && echo enabled",
        "enabled",
        "glob و regex یکسان نیستند: `*` در glob هر رشته‌ای است اما در regex معنای تکرار دارد؛ ابزار و نحو را با هم اشتباه نگیرید.",
        "bash");

    add(433,
        "nullglob and failglob",
        "در این درس «nullglob and failglob» را بررسی می‌کنیم؛ الگوهای filename expansion، extglob، nullglob و failglob، globstar و regex و BASH_REMATCH را بررسی می‌کند.",
        ["nullglob and failglob: `*`، `?` و `[abc]` الگوهای glob هستند؛ گزینه‌های `nullglob`، `failglob` و `dotglob` رفتار عدم تطابق و فایل‌های مخفی را تغییر می‌دهند.", "nullglob and failglob: `extglob` الگوهای توسعه‌یافته و `globstar` جستجوی بازگشتی با `**` را فعال می‌کند؛ `[[ string =~ regex ]]` تطبیق regex انجام می‌دهد و نتیجه را در BASH_REMATCH می‌گذارد.", "کاربرد عملی: برای تطبیق دقیق در اسکریپت‌ها `shopt -s nullglob` را در نظر بگیرید، از `find` برای جستجوی پیچیده استفاده کنید و regex را در متغیر نگه دارید تا نقل‌قول آن امن‌تر باشد."],
        "shopt -s nullglob; files=(*.none); echo \"${#files[@]}\"",
        "0",
        "glob و regex یکسان نیستند: `*` در glob هر رشته‌ای است اما در regex معنای تکرار دارد؛ ابزار و نحو را با هم اشتباه نگیرید.",
        "bash");

    add(434,
        "dotglob and globskipdots",
        "در این درس «dotglob and globskipdots» را بررسی می‌کنیم؛ الگوهای filename expansion، extglob، nullglob و failglob، globstar و regex و BASH_REMATCH را بررسی می‌کند.",
        ["dotglob and globskipdots: `*`، `?` و `[abc]` الگوهای glob هستند؛ گزینه‌های `nullglob`، `failglob` و `dotglob` رفتار عدم تطابق و فایل‌های مخفی را تغییر می‌دهند.", "dotglob and globskipdots: `extglob` الگوهای توسعه‌یافته و `globstar` جستجوی بازگشتی با `**` را فعال می‌کند؛ `[[ string =~ regex ]]` تطبیق regex انجام می‌دهد و نتیجه را در BASH_REMATCH می‌گذارد.", "کاربرد عملی: برای تطبیق دقیق در اسکریپت‌ها `shopt -s nullglob` را در نظر بگیرید، از `find` برای جستجوی پیچیده استفاده کنید و regex را در متغیر نگه دارید تا نقل‌قول آن امن‌تر باشد."],
        "shopt -s dotglob; mkdir d; touch d/.hidden d/a; files=(d/*); echo \"${#files[@]}\"; rm -r d",
        "2",
        "glob و regex یکسان نیستند: `*` در glob هر رشته‌ای است اما در regex معنای تکرار دارد؛ ابزار و نحو را با هم اشتباه نگیرید.",
        "bash");

    add(435,
        "globstar",
        "در این درس «globstar» را بررسی می‌کنیم؛ الگوهای filename expansion، extglob، nullglob و failglob، globstar و regex و BASH_REMATCH را بررسی می‌کند.",
        ["globstar: `*`، `?` و `[abc]` الگوهای glob هستند؛ گزینه‌های `nullglob`، `failglob` و `dotglob` رفتار عدم تطابق و فایل‌های مخفی را تغییر می‌دهند.", "globstar: `extglob` الگوهای توسعه‌یافته و `globstar` جستجوی بازگشتی با `**` را فعال می‌کند؛ `[[ string =~ regex ]]` تطبیق regex انجام می‌دهد و نتیجه را در BASH_REMATCH می‌گذارد.", "کاربرد عملی: برای تطبیق دقیق در اسکریپت‌ها `shopt -s nullglob` را در نظر بگیرید، از `find` برای جستجوی پیچیده استفاده کنید و regex را در متغیر نگه دارید تا نقل‌قول آن امن‌تر باشد."],
        "shopt -s globstar; shopt -q globstar && echo enabled",
        "enabled",
        "glob و regex یکسان نیستند: `*` در glob هر رشته‌ای است اما در regex معنای تکرار دارد؛ ابزار و نحو را با هم اشتباه نگیرید.",
        "bash");

    add(436,
        "GLOBIGNORE",
        "در این درس «GLOBIGNORE» را بررسی می‌کنیم؛ الگوهای filename expansion، extglob، nullglob و failglob، globstar و regex و BASH_REMATCH را بررسی می‌کند.",
        ["GLOBIGNORE: `*`، `?` و `[abc]` الگوهای glob هستند؛ گزینه‌های `nullglob`، `failglob` و `dotglob` رفتار عدم تطابق و فایل‌های مخفی را تغییر می‌دهند.", "GLOBIGNORE: `extglob` الگوهای توسعه‌یافته و `globstar` جستجوی بازگشتی با `**` را فعال می‌کند؛ `[[ string =~ regex ]]` تطبیق regex انجام می‌دهد و نتیجه را در BASH_REMATCH می‌گذارد.", "کاربرد عملی: برای تطبیق دقیق در اسکریپت‌ها `shopt -s nullglob` را در نظر بگیرید، از `find` برای جستجوی پیچیده استفاده کنید و regex را در متغیر نگه دارید تا نقل‌قول آن امن‌تر باشد."],
        "mkdir d; touch d/keep.txt d/skip.log; GLOBIGNORE='*.log'; printf '%s\\n' d/*; unset GLOBIGNORE; rm -r d",
        "d/keep.txt",
        "glob و regex یکسان نیستند: `*` در glob هر رشته‌ای است اما در regex معنای تکرار دارد؛ ابزار و نحو را با هم اشتباه نگیرید.",
        "bash");

    add(437,
        "Pattern Matching in case",
        "در این درس «Pattern Matching in case» را بررسی می‌کنیم؛ الگوهای filename expansion، extglob، nullglob و failglob، globstar و regex و BASH_REMATCH را بررسی می‌کند.",
        ["Pattern Matching in case: `*`، `?` و `[abc]` الگوهای glob هستند؛ گزینه‌های `nullglob`، `failglob` و `dotglob` رفتار عدم تطابق و فایل‌های مخفی را تغییر می‌دهند.", "Pattern Matching in case: `extglob` الگوهای توسعه‌یافته و `globstar` جستجوی بازگشتی با `**` را فعال می‌کند؛ `[[ string =~ regex ]]` تطبیق regex انجام می‌دهد و نتیجه را در BASH_REMATCH می‌گذارد.", "کاربرد عملی: برای تطبیق دقیق در اسکریپت‌ها `shopt -s nullglob` را در نظر بگیرید، از `find` برای جستجوی پیچیده استفاده کنید و regex را در متغیر نگه دارید تا نقل‌قول آن امن‌تر باشد."],
        "case image.png in *.jpg|*.png) echo image ;; *) echo other ;; esac",
        "image",
        "glob و regex یکسان نیستند: `*` در glob هر رشته‌ای است اما در regex معنای تکرار دارد؛ ابزار و نحو را با هم اشتباه نگیرید.",
        "bash");

    add(438,
        "Pattern Matching in [[ ]]",
        "در این درس «Pattern Matching in [[ ]]» را بررسی می‌کنیم؛ الگوهای filename expansion، extglob، nullglob و failglob، globstar و regex و BASH_REMATCH را بررسی می‌کند.",
        ["Pattern Matching in [[ ]]: `*`، `?` و `[abc]` الگوهای glob هستند؛ گزینه‌های `nullglob`، `failglob` و `dotglob` رفتار عدم تطابق و فایل‌های مخفی را تغییر می‌دهند.", "Pattern Matching in [[ ]]: `extglob` الگوهای توسعه‌یافته و `globstar` جستجوی بازگشتی با `**` را فعال می‌کند؛ `[[ string =~ regex ]]` تطبیق regex انجام می‌دهد و نتیجه را در BASH_REMATCH می‌گذارد.", "کاربرد عملی: برای تطبیق دقیق در اسکریپت‌ها `shopt -s nullglob` را در نظر بگیرید، از `find` برای جستجوی پیچیده استفاده کنید و regex را در متغیر نگه دارید تا نقل‌قول آن امن‌تر باشد."],
        "[[ hello == h*o ]] && echo match",
        "match",
        "glob و regex یکسان نیستند: `*` در glob هر رشته‌ای است اما در regex معنای تکرار دارد؛ ابزار و نحو را با هم اشتباه نگیرید.",
        "bash");

    add(439,
        "Regular Expressions",
        "در این درس «Regular Expressions» را بررسی می‌کنیم؛ الگوهای filename expansion، extglob، nullglob و failglob، globstar و regex و BASH_REMATCH را بررسی می‌کند.",
        ["Regular Expressions: `*`، `?` و `[abc]` الگوهای glob هستند؛ گزینه‌های `nullglob`، `failglob` و `dotglob` رفتار عدم تطابق و فایل‌های مخفی را تغییر می‌دهند.", "Regular Expressions: `extglob` الگوهای توسعه‌یافته و `globstar` جستجوی بازگشتی با `**` را فعال می‌کند؛ `[[ string =~ regex ]]` تطبیق regex انجام می‌دهد و نتیجه را در BASH_REMATCH می‌گذارد.", "کاربرد عملی: برای تطبیق دقیق در اسکریپت‌ها `shopt -s nullglob` را در نظر بگیرید، از `find` برای جستجوی پیچیده استفاده کنید و regex را در متغیر نگه دارید تا نقل‌قول آن امن‌تر باشد."],
        "[[ abc123 =~ ^[a-z]+[0-9]+$ ]] && echo match",
        "match",
        "glob و regex یکسان نیستند: `*` در glob هر رشته‌ای است اما در regex معنای تکرار دارد؛ ابزار و نحو را با هم اشتباه نگیرید.",
        "bash");

    add(440,
        "POSIX Regular Expression Basics",
        "در این درس «POSIX Regular Expression Basics» را بررسی می‌کنیم؛ الگوهای filename expansion، extglob، nullglob و failglob، globstar و regex و BASH_REMATCH را بررسی می‌کند.",
        ["POSIX Regular Expression Basics: `*`، `?` و `[abc]` الگوهای glob هستند؛ گزینه‌های `nullglob`، `failglob` و `dotglob` رفتار عدم تطابق و فایل‌های مخفی را تغییر می‌دهند.", "POSIX Regular Expression Basics: `extglob` الگوهای توسعه‌یافته و `globstar` جستجوی بازگشتی با `**` را فعال می‌کند؛ `[[ string =~ regex ]]` تطبیق regex انجام می‌دهد و نتیجه را در BASH_REMATCH می‌گذارد.", "کاربرد عملی: برای تطبیق دقیق در اسکریپت‌ها `shopt -s nullglob` را در نظر بگیرید، از `find` برای جستجوی پیچیده استفاده کنید و regex را در متغیر نگه دارید تا نقل‌قول آن امن‌تر باشد."],
        "printf '%s\\n' 'abc123' | grep -E '^[a-z]+[0-9]+$'",
        "abc123",
        "glob و regex یکسان نیستند: `*` در glob هر رشته‌ای است اما در regex معنای تکرار دارد؛ ابزار و نحو را با هم اشتباه نگیرید.",
        "bash");

    add(441,
        "Bash =~ Operator",
        "در این درس «Bash =~ Operator» را بررسی می‌کنیم؛ الگوهای filename expansion، extglob، nullglob و failglob، globstar و regex و BASH_REMATCH را بررسی می‌کند.",
        ["Bash =~ Operator: `*`، `?` و `[abc]` الگوهای glob هستند؛ گزینه‌های `nullglob`، `failglob` و `dotglob` رفتار عدم تطابق و فایل‌های مخفی را تغییر می‌دهند.", "Bash =~ Operator: `extglob` الگوهای توسعه‌یافته و `globstar` جستجوی بازگشتی با `**` را فعال می‌کند؛ `[[ string =~ regex ]]` تطبیق regex انجام می‌دهد و نتیجه را در BASH_REMATCH می‌گذارد.", "کاربرد عملی: برای تطبیق دقیق در اسکریپت‌ها `shopt -s nullglob` را در نظر بگیرید، از `find` برای جستجوی پیچیده استفاده کنید و regex را در متغیر نگه دارید تا نقل‌قول آن امن‌تر باشد."],
        "[[ foo =~ ^f.o$ ]] && echo yes",
        "yes",
        "glob و regex یکسان نیستند: `*` در glob هر رشته‌ای است اما در regex معنای تکرار دارد؛ ابزار و نحو را با هم اشتباه نگیرید.",
        "bash");

    add(442,
        "BASH_REMATCH",
        "در این درس «BASH_REMATCH» را بررسی می‌کنیم؛ الگوهای filename expansion، extglob، nullglob و failglob، globstar و regex و BASH_REMATCH را بررسی می‌کند.",
        ["BASH_REMATCH: `*`، `?` و `[abc]` الگوهای glob هستند؛ گزینه‌های `nullglob`، `failglob` و `dotglob` رفتار عدم تطابق و فایل‌های مخفی را تغییر می‌دهند.", "BASH_REMATCH: `extglob` الگوهای توسعه‌یافته و `globstar` جستجوی بازگشتی با `**` را فعال می‌کند؛ `[[ string =~ regex ]]` تطبیق regex انجام می‌دهد و نتیجه را در BASH_REMATCH می‌گذارد.", "کاربرد عملی: برای تطبیق دقیق در اسکریپت‌ها `shopt -s nullglob` را در نظر بگیرید، از `find` برای جستجوی پیچیده استفاده کنید و regex را در متغیر نگه دارید تا نقل‌قول آن امن‌تر باشد."],
        "[[ user42 =~ ([a-z]+)([0-9]+) ]]; printf '%s %s\\n' \"${BASH_REMATCH[1]}\" \"${BASH_REMATCH[2]}\"",
        "user 42",
        "glob و regex یکسان نیستند: `*` در glob هر رشته‌ای است اما در regex معنای تکرار دارد؛ ابزار و نحو را با هم اشتباه نگیرید.",
        "bash");

    add(443,
        "Globbing vs Regular Expressions",
        "در این درس «Globbing vs Regular Expressions» را بررسی می‌کنیم؛ الگوهای filename expansion، extglob، nullglob و failglob، globstar و regex و BASH_REMATCH را بررسی می‌کند.",
        ["Globbing vs Regular Expressions: `*`، `?` و `[abc]` الگوهای glob هستند؛ گزینه‌های `nullglob`، `failglob` و `dotglob` رفتار عدم تطابق و فایل‌های مخفی را تغییر می‌دهند.", "Globbing vs Regular Expressions: `extglob` الگوهای توسعه‌یافته و `globstar` جستجوی بازگشتی با `**` را فعال می‌کند؛ `[[ string =~ regex ]]` تطبیق regex انجام می‌دهد و نتیجه را در BASH_REMATCH می‌گذارد.", "کاربرد عملی: برای تطبیق دقیق در اسکریپت‌ها `shopt -s nullglob` را در نظر بگیرید، از `find` برای جستجوی پیچیده استفاده کنید و regex را در متغیر نگه دارید تا نقل‌قول آن امن‌تر باشد."],
        "[[ abc == a* ]] && [[ abc =~ ^a.c$ ]] && echo both",
        "both",
        "glob و regex یکسان نیستند: `*` در glob هر رشته‌ای است اما در regex معنای تکرار دارد؛ ابزار و نحو را با هم اشتباه نگیرید.",
        "bash");

})();
