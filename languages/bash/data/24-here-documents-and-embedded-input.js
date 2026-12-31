(function () {
    const add = bashGroup("24. Here Documents and Embedded Input");

    add(416,
        "Here Documents",
        "در این درس «Here Documents» را بررسی می‌کنیم؛ here-document و here-string و کاربرد آن‌ها برای تغذیه ورودی و ساخت فایل‌های پیکربندی را آموزش می‌دهد.",
        ["Here Documents: `<<EOF` تا رسیدن خط جداکننده ورودی می‌سازد؛ جداکننده نقل‌قول‌شده مانند `<<'EOF'` جلوی expansion را می‌گیرد و `<<-` تب‌های ابتدای خط را حذف می‌کند.", "Here Documents: inside here-document متغیرها و command substitution در حالت بدون نقل‌قول باز می‌شوند؛ `<<< \"$value\"` رشته را بدون فایل به stdin می‌دهد.", "کاربرد عملی: برای تولید فایل تنظیمات از `cat >config <<EOF` استفاده کنید، برای جلوگیری از expansion ناخواسته جداکننده را نقل‌قول کنید و here-document را در انتهای دستور قرار دهید."],
        "cat <<EOF\nhello here document\nEOF",
        "hello here document",
        "جداکننده پایانی باید در ابتدای خط و بدون فاصله اضافه باشد؛ استفاده از نامی مانند `EOF` که در متن تکرار نشده باشد خطاها را کم می‌کند.",
        "bash");

    add(417,
        "Here Document Delimiters",
        "در این درس «Here Document Delimiters» را بررسی می‌کنیم؛ here-document و here-string و کاربرد آن‌ها برای تغذیه ورودی و ساخت فایل‌های پیکربندی را آموزش می‌دهد.",
        ["Here Document Delimiters: `<<EOF` تا رسیدن خط جداکننده ورودی می‌سازد؛ جداکننده نقل‌قول‌شده مانند `<<'EOF'` جلوی expansion را می‌گیرد و `<<-` تب‌های ابتدای خط را حذف می‌کند.", "Here Document Delimiters: inside here-document متغیرها و command substitution در حالت بدون نقل‌قول باز می‌شوند؛ `<<< \"$value\"` رشته را بدون فایل به stdin می‌دهد.", "کاربرد عملی: برای تولید فایل تنظیمات از `cat >config <<EOF` استفاده کنید، برای جلوگیری از expansion ناخواسته جداکننده را نقل‌قول کنید و here-document را در انتهای دستور قرار دهید."],
        "cat <<END\ncustom delimiter\nEND",
        "custom delimiter",
        "جداکننده پایانی باید در ابتدای خط و بدون فاصله اضافه باشد؛ استفاده از نامی مانند `EOF` که در متن تکرار نشده باشد خطاها را کم می‌کند.",
        "bash");

    add(418,
        "Quoted Here Document Delimiters",
        "در این درس «Quoted Here Document Delimiters» را بررسی می‌کنیم؛ here-document و here-string و کاربرد آن‌ها برای تغذیه ورودی و ساخت فایل‌های پیکربندی را آموزش می‌دهد.",
        ["Quoted Here Document Delimiters: `<<EOF` تا رسیدن خط جداکننده ورودی می‌سازد؛ جداکننده نقل‌قول‌شده مانند `<<'EOF'` جلوی expansion را می‌گیرد و `<<-` تب‌های ابتدای خط را حذف می‌کند.", "Quoted Here Document Delimiters: inside here-document متغیرها و command substitution در حالت بدون نقل‌قول باز می‌شوند؛ `<<< \"$value\"` رشته را بدون فایل به stdin می‌دهد.", "کاربرد عملی: برای تولید فایل تنظیمات از `cat >config <<EOF` استفاده کنید، برای جلوگیری از expansion ناخواسته جداکننده را نقل‌قول کنید و here-document را در انتهای دستور قرار دهید."],
        "cat <<'EOF'\n$HOME stays literal\nEOF",
        "$HOME stays literal",
        "جداکننده پایانی باید در ابتدای خط و بدون فاصله اضافه باشد؛ استفاده از نامی مانند `EOF` که در متن تکرار نشده باشد خطاها را کم می‌کند.",
        "bash");

    add(419,
        "Variable Expansion in Here Documents",
        "در این درس «Variable Expansion in Here Documents» را بررسی می‌کنیم؛ here-document و here-string و کاربرد آن‌ها برای تغذیه ورودی و ساخت فایل‌های پیکربندی را آموزش می‌دهد.",
        ["Variable Expansion in Here Documents: `<<EOF` تا رسیدن خط جداکننده ورودی می‌سازد؛ جداکننده نقل‌قول‌شده مانند `<<'EOF'` جلوی expansion را می‌گیرد و `<<-` تب‌های ابتدای خط را حذف می‌کند.", "Variable Expansion in Here Documents: inside here-document متغیرها و command substitution در حالت بدون نقل‌قول باز می‌شوند؛ `<<< \"$value\"` رشته را بدون فایل به stdin می‌دهد.", "کاربرد عملی: برای تولید فایل تنظیمات از `cat >config <<EOF` استفاده کنید، برای جلوگیری از expansion ناخواسته جداکننده را نقل‌قول کنید و here-document را در انتهای دستور قرار دهید."],
        "name=Bash; cat <<EOF\nhello $name\nEOF",
        "hello Bash",
        "جداکننده پایانی باید در ابتدای خط و بدون فاصله اضافه باشد؛ استفاده از نامی مانند `EOF` که در متن تکرار نشده باشد خطاها را کم می‌کند.",
        "bash");

    add(420,
        "Command Substitution in Here Documents",
        "در این درس «Command Substitution in Here Documents» را بررسی می‌کنیم؛ here-document و here-string و کاربرد آن‌ها برای تغذیه ورودی و ساخت فایل‌های پیکربندی را آموزش می‌دهد.",
        ["Command Substitution in Here Documents: `<<EOF` تا رسیدن خط جداکننده ورودی می‌سازد؛ جداکننده نقل‌قول‌شده مانند `<<'EOF'` جلوی expansion را می‌گیرد و `<<-` تب‌های ابتدای خط را حذف می‌کند.", "Command Substitution in Here Documents: inside here-document متغیرها و command substitution در حالت بدون نقل‌قول باز می‌شوند؛ `<<< \"$value\"` رشته را بدون فایل به stdin می‌دهد.", "کاربرد عملی: برای تولید فایل تنظیمات از `cat >config <<EOF` استفاده کنید، برای جلوگیری از expansion ناخواسته جداکننده را نقل‌قول کنید و here-document را در انتهای دستور قرار دهید."],
        "cat <<EOF\ndate=$(date +%F)\nEOF",
        "date=2026-01-01",
        "جداکننده پایانی باید در ابتدای خط و بدون فاصله اضافه باشد؛ استفاده از نامی مانند `EOF` که در متن تکرار نشده باشد خطاها را کم می‌کند.",
        "bash");

    add(421,
        "Here Strings",
        "در این درس «Here Strings» را بررسی می‌کنیم؛ here-document و here-string و کاربرد آن‌ها برای تغذیه ورودی و ساخت فایل‌های پیکربندی را آموزش می‌دهد.",
        ["Here Strings: `<<EOF` تا رسیدن خط جداکننده ورودی می‌سازد؛ جداکننده نقل‌قول‌شده مانند `<<'EOF'` جلوی expansion را می‌گیرد و `<<-` تب‌های ابتدای خط را حذف می‌کند.", "Here Strings: inside here-document متغیرها و command substitution در حالت بدون نقل‌قول باز می‌شوند؛ `<<< \"$value\"` رشته را بدون فایل به stdin می‌دهد.", "کاربرد عملی: برای تولید فایل تنظیمات از `cat >config <<EOF` استفاده کنید، برای جلوگیری از expansion ناخواسته جداکننده را نقل‌قول کنید و here-document را در انتهای دستور قرار دهید."],
        "cat <<< 'hello'",
        "hello",
        "جداکننده پایانی باید در ابتدای خط و بدون فاصله اضافه باشد؛ استفاده از نامی مانند `EOF` که در متن تکرار نشده باشد خطاها را کم می‌کند.",
        "bash");

    add(422,
        "Tab-Indented Here Documents",
        "در این درس «Tab-Indented Here Documents» را بررسی می‌کنیم؛ here-document و here-string و کاربرد آن‌ها برای تغذیه ورودی و ساخت فایل‌های پیکربندی را آموزش می‌دهد.",
        ["Tab-Indented Here Documents: `<<EOF` تا رسیدن خط جداکننده ورودی می‌سازد؛ جداکننده نقل‌قول‌شده مانند `<<'EOF'` جلوی expansion را می‌گیرد و `<<-` تب‌های ابتدای خط را حذف می‌کند.", "Tab-Indented Here Documents: inside here-document متغیرها و command substitution در حالت بدون نقل‌قول باز می‌شوند؛ `<<< \"$value\"` رشته را بدون فایل به stdin می‌دهد.", "کاربرد عملی: برای تولید فایل تنظیمات از `cat >config <<EOF` استفاده کنید، برای جلوگیری از expansion ناخواسته جداکننده را نقل‌قول کنید و here-document را در انتهای دستور قرار دهید."],
        "cat <<-EOF\n\tline one\n\tline two\n\tEOF",
        "line one\nline two",
        "جداکننده پایانی باید در ابتدای خط و بدون فاصله اضافه باشد؛ استفاده از نامی مانند `EOF` که در متن تکرار نشده باشد خطاها را کم می‌کند.",
        "bash");

    add(423,
        "Generating Configuration Files",
        "در این درس «Generating Configuration Files» را بررسی می‌کنیم؛ here-document و here-string و کاربرد آن‌ها برای تغذیه ورودی و ساخت فایل‌های پیکربندی را آموزش می‌دهد.",
        ["Generating Configuration Files: `<<EOF` تا رسیدن خط جداکننده ورودی می‌سازد؛ جداکننده نقل‌قول‌شده مانند `<<'EOF'` جلوی expansion را می‌گیرد و `<<-` تب‌های ابتدای خط را حذف می‌کند.", "Generating Configuration Files: inside here-document متغیرها و command substitution در حالت بدون نقل‌قول باز می‌شوند؛ `<<< \"$value\"` رشته را بدون فایل به stdin می‌دهد.", "کاربرد عملی: برای تولید فایل تنظیمات از `cat >config <<EOF` استفاده کنید، برای جلوگیری از expansion ناخواسته جداکننده را نقل‌قول کنید و here-document را در انتهای دستور قرار دهید."],
        "name=app; cat > app.conf <<EOF\nname=$name\nport=8080\nEOF\ncat app.conf; rm app.conf",
        "name=app\nport=8080",
        "جداکننده پایانی باید در ابتدای خط و بدون فاصله اضافه باشد؛ استفاده از نامی مانند `EOF` که در متن تکرار نشده باشد خطاها را کم می‌کند.",
        "bash");

    add(424,
        "Feeding Data to Commands",
        "در این درس «Feeding Data to Commands» را بررسی می‌کنیم؛ here-document و here-string و کاربرد آن‌ها برای تغذیه ورودی و ساخت فایل‌های پیکربندی را آموزش می‌دهد.",
        ["Feeding Data to Commands: `<<EOF` تا رسیدن خط جداکننده ورودی می‌سازد؛ جداکننده نقل‌قول‌شده مانند `<<'EOF'` جلوی expansion را می‌گیرد و `<<-` تب‌های ابتدای خط را حذف می‌کند.", "Feeding Data to Commands: inside here-document متغیرها و command substitution در حالت بدون نقل‌قول باز می‌شوند؛ `<<< \"$value\"` رشته را بدون فایل به stdin می‌دهد.", "کاربرد عملی: برای تولید فایل تنظیمات از `cat >config <<EOF` استفاده کنید، برای جلوگیری از expansion ناخواسته جداکننده را نقل‌قول کنید و here-document را در انتهای دستور قرار دهید."],
        "wc -l <<EOF\none\ntwo\nEOF",
        "2",
        "جداکننده پایانی باید در ابتدای خط و بدون فاصله اضافه باشد؛ استفاده از نامی مانند `EOF` که در متن تکرار نشده باشد خطاها را کم می‌کند.",
        "bash");

})();
