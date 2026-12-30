(function () {
    const add = goGroup("Go Strings and Runes");

    add(156, "Go Strings", "در این درس «Go Strings» را در Go بررسی می‌کنیم. این بخش رشته‌ها، literalها، UTF-8، runeها، تبدیل‌ها، بستهٔ strings و strconv را توضیح می‌دهد.",
        ["Go Strings: رشته در Go دنباله‌ای از بایت‌های تغییرناپذیر است و برای کاراکترها به rune نیاز دارید.","مثال «Go Strings» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای ساخت پویا از strings.Builder و برای تبدیل عدد و رشته از strconv استفاده کنید."],
        "// Go Strings\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    a := \"Go\" + \" \" + \"language\"\n    fmt.Println(a, a == \"Go language\")\n    fmt.Println(\"line1\\nline2\")\n}",
        "Go language true\nline1\nline2",
        "len رشته طول بایت را می‌دهد؛ تعداد runeها را با utf8.RuneCountInString یا []rune بسنجید.");

    add(157, "String Literals", "در این درس «String Literals» را در Go بررسی می‌کنیم. این بخش رشته‌ها، literalها، UTF-8، runeها، تبدیل‌ها، بستهٔ strings و strconv را توضیح می‌دهد.",
        ["String Literals: رشته در Go دنباله‌ای از بایت‌های تغییرناپذیر است و برای کاراکترها به rune نیاز دارید.","مثال «String Literals» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای ساخت پویا از strings.Builder و برای تبدیل عدد و رشته از strconv استفاده کنید."],
        "// String Literals\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    a := \"Go\" + \" \" + \"language\"\n    fmt.Println(a, a == \"Go language\")\n    fmt.Println(\"line1\\nline2\")\n}",
        "Go language true\nline1\nline2",
        "len رشته طول بایت را می‌دهد؛ تعداد runeها را با utf8.RuneCountInString یا []rune بسنجید.");

    add(158, "Interpreted String Literals", "در این درس «Interpreted String Literals» را در Go بررسی می‌کنیم. این بخش رشته‌ها، literalها، UTF-8، runeها، تبدیل‌ها، بستهٔ strings و strconv را توضیح می‌دهد.",
        ["Interpreted String Literals: رشته در Go دنباله‌ای از بایت‌های تغییرناپذیر است و برای کاراکترها به rune نیاز دارید.","مثال «Interpreted String Literals» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای ساخت پویا از strings.Builder و برای تبدیل عدد و رشته از strconv استفاده کنید."],
        "// Interpreted String Literals\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    a := \"Go\" + \" \" + \"language\"\n    fmt.Println(a, a == \"Go language\")\n    fmt.Println(\"line1\\nline2\")\n}",
        "Go language true\nline1\nline2",
        "len رشته طول بایت را می‌دهد؛ تعداد runeها را با utf8.RuneCountInString یا []rune بسنجید.");

    add(159, "Raw String Literals", "در این درس «Raw String Literals» را در Go بررسی می‌کنیم. این بخش رشته‌ها، literalها، UTF-8، runeها، تبدیل‌ها، بستهٔ strings و strconv را توضیح می‌دهد.",
        ["Raw String Literals: رشته در Go دنباله‌ای از بایت‌های تغییرناپذیر است و برای کاراکترها به rune نیاز دارید.","مثال «Raw String Literals» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای ساخت پویا از strings.Builder و برای تبدیل عدد و رشته از strconv استفاده کنید."],
        "// Raw String Literals\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    a := \"Go\" + \" \" + \"language\"\n    fmt.Println(a, a == \"Go language\")\n    fmt.Println(\"line1\\nline2\")\n}",
        "Go language true\nline1\nline2",
        "len رشته طول بایت را می‌دهد؛ تعداد runeها را با utf8.RuneCountInString یا []rune بسنجید.");

    add(160, "String Length", "در این درس «String Length» را در Go بررسی می‌کنیم. این بخش رشته‌ها، literalها، UTF-8، runeها، تبدیل‌ها، بستهٔ strings و strconv را توضیح می‌دهد.",
        ["String Length: رشته در Go دنباله‌ای از بایت‌های تغییرناپذیر است و برای کاراکترها به rune نیاز دارید.","مثال «String Length» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای ساخت پویا از strings.Builder و برای تبدیل عدد و رشته از strconv استفاده کنید."],
        "// String Length\npackage main\n\nimport (\n    \"fmt\"\n    \"unicode/utf8\"\n)\n\nfunc main() {\n    s := \"سلام\"\n    fmt.Println(len(s), utf8.RuneCountInString(s))\n    for i, r := range s {\n        fmt.Println(i, string(r))\n    }\n}",
        "8 4\n0 س\n2 ل\n4 ا\n6 م",
        "len رشته طول بایت را می‌دهد؛ تعداد runeها را با utf8.RuneCountInString یا []rune بسنجید.");

    add(161, "String Indexing", "در این درس «String Indexing» را در Go بررسی می‌کنیم. این بخش رشته‌ها، literalها، UTF-8، runeها، تبدیل‌ها، بستهٔ strings و strconv را توضیح می‌دهد.",
        ["String Indexing: رشته در Go دنباله‌ای از بایت‌های تغییرناپذیر است و برای کاراکترها به rune نیاز دارید.","مثال «String Indexing» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای ساخت پویا از strings.Builder و برای تبدیل عدد و رشته از strconv استفاده کنید."],
        "// String Indexing\npackage main\n\nimport (\n    \"fmt\"\n    \"unicode/utf8\"\n)\n\nfunc main() {\n    s := \"سلام\"\n    fmt.Println(len(s), utf8.RuneCountInString(s))\n    for i, r := range s {\n        fmt.Println(i, string(r))\n    }\n}",
        "8 4\n0 س\n2 ل\n4 ا\n6 م",
        "len رشته طول بایت را می‌دهد؛ تعداد runeها را با utf8.RuneCountInString یا []rune بسنجید.");

    add(162, "String Concatenation", "در این درس «String Concatenation» را در Go بررسی می‌کنیم. این بخش رشته‌ها، literalها، UTF-8، runeها، تبدیل‌ها، بستهٔ strings و strconv را توضیح می‌دهد.",
        ["String Concatenation: رشته در Go دنباله‌ای از بایت‌های تغییرناپذیر است و برای کاراکترها به rune نیاز دارید.","مثال «String Concatenation» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای ساخت پویا از strings.Builder و برای تبدیل عدد و رشته از strconv استفاده کنید."],
        "// String Concatenation\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    a := \"Go\" + \" \" + \"language\"\n    fmt.Println(a, a == \"Go language\")\n    fmt.Println(\"line1\\nline2\")\n}",
        "Go language true\nline1\nline2",
        "len رشته طول بایت را می‌دهد؛ تعداد runeها را با utf8.RuneCountInString یا []rune بسنجید.");

    add(163, "String Comparison", "در این درس «String Comparison» را در Go بررسی می‌کنیم. این بخش رشته‌ها، literalها، UTF-8، runeها، تبدیل‌ها، بستهٔ strings و strconv را توضیح می‌دهد.",
        ["String Comparison: رشته در Go دنباله‌ای از بایت‌های تغییرناپذیر است و برای کاراکترها به rune نیاز دارید.","مثال «String Comparison» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای ساخت پویا از strings.Builder و برای تبدیل عدد و رشته از strconv استفاده کنید."],
        "// String Comparison\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    a := \"Go\" + \" \" + \"language\"\n    fmt.Println(a, a == \"Go language\")\n    fmt.Println(\"line1\\nline2\")\n}",
        "Go language true\nline1\nline2",
        "len رشته طول بایت را می‌دهد؛ تعداد runeها را با utf8.RuneCountInString یا []rune بسنجید.");

    add(164, "String Iteration", "در این درس «String Iteration» را در Go بررسی می‌کنیم. این بخش رشته‌ها، literalها، UTF-8، runeها، تبدیل‌ها، بستهٔ strings و strconv را توضیح می‌دهد.",
        ["String Iteration: رشته در Go دنباله‌ای از بایت‌های تغییرناپذیر است و برای کاراکترها به rune نیاز دارید.","مثال «String Iteration» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای ساخت پویا از strings.Builder و برای تبدیل عدد و رشته از strconv استفاده کنید."],
        "// String Iteration\npackage main\n\nimport (\n    \"fmt\"\n    \"unicode/utf8\"\n)\n\nfunc main() {\n    s := \"سلام\"\n    fmt.Println(len(s), utf8.RuneCountInString(s))\n    for i, r := range s {\n        fmt.Println(i, string(r))\n    }\n}",
        "8 4\n0 س\n2 ل\n4 ا\n6 م",
        "len رشته طول بایت را می‌دهد؛ تعداد runeها را با utf8.RuneCountInString یا []rune بسنجید.");

    add(165, "UTF-8 Encoding", "در این درس «UTF-8 Encoding» را در Go بررسی می‌کنیم. این بخش رشته‌ها، literalها، UTF-8، runeها، تبدیل‌ها، بستهٔ strings و strconv را توضیح می‌دهد.",
        ["UTF-8 Encoding: رشته در Go دنباله‌ای از بایت‌های تغییرناپذیر است و برای کاراکترها به rune نیاز دارید.","مثال «UTF-8 Encoding» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای ساخت پویا از strings.Builder و برای تبدیل عدد و رشته از strconv استفاده کنید."],
        "// UTF-8 Encoding\npackage main\n\nimport (\n    \"fmt\"\n    \"unicode/utf8\"\n)\n\nfunc main() {\n    s := \"سلام\"\n    fmt.Println(len(s), utf8.RuneCountInString(s))\n    for i, r := range s {\n        fmt.Println(i, string(r))\n    }\n}",
        "8 4\n0 س\n2 ل\n4 ا\n6 م",
        "len رشته طول بایت را می‌دهد؛ تعداد runeها را با utf8.RuneCountInString یا []rune بسنجید.");

    add(166, "Unicode", "در این درس «Unicode» را در Go بررسی می‌کنیم. این بخش رشته‌ها، literalها، UTF-8، runeها، تبدیل‌ها، بستهٔ strings و strconv را توضیح می‌دهد.",
        ["Unicode: رشته در Go دنباله‌ای از بایت‌های تغییرناپذیر است و برای کاراکترها به rune نیاز دارید.","مثال «Unicode» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای ساخت پویا از strings.Builder و برای تبدیل عدد و رشته از strconv استفاده کنید."],
        "// Unicode\npackage main\n\nimport (\n    \"fmt\"\n    \"unicode/utf8\"\n)\n\nfunc main() {\n    s := \"سلام\"\n    fmt.Println(len(s), utf8.RuneCountInString(s))\n    for i, r := range s {\n        fmt.Println(i, string(r))\n    }\n}",
        "8 4\n0 س\n2 ل\n4 ا\n6 م",
        "len رشته طول بایت را می‌دهد؛ تعداد runeها را با utf8.RuneCountInString یا []rune بسنجید.");

    add(167, "Runes", "در این درس «Runes» را در Go بررسی می‌کنیم. این بخش رشته‌ها، literalها، UTF-8، runeها، تبدیل‌ها، بستهٔ strings و strconv را توضیح می‌دهد.",
        ["Runes: رشته در Go دنباله‌ای از بایت‌های تغییرناپذیر است و برای کاراکترها به rune نیاز دارید.","مثال «Runes» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای ساخت پویا از strings.Builder و برای تبدیل عدد و رشته از strconv استفاده کنید."],
        "// Runes\npackage main\n\nimport (\n    \"fmt\"\n    \"unicode/utf8\"\n)\n\nfunc main() {\n    s := \"سلام\"\n    fmt.Println(len(s), utf8.RuneCountInString(s))\n    for i, r := range s {\n        fmt.Println(i, string(r))\n    }\n}",
        "8 4\n0 س\n2 ل\n4 ا\n6 م",
        "len رشته طول بایت را می‌دهد؛ تعداد runeها را با utf8.RuneCountInString یا []rune بسنجید.");

    add(168, "Byte and Rune Differences", "در این درس «Byte and Rune Differences» را در Go بررسی می‌کنیم. این بخش رشته‌ها، literalها، UTF-8، runeها، تبدیل‌ها، بستهٔ strings و strconv را توضیح می‌دهد.",
        ["Byte and Rune Differences: رشته در Go دنباله‌ای از بایت‌های تغییرناپذیر است و برای کاراکترها به rune نیاز دارید.","مثال «Byte and Rune Differences» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای ساخت پویا از strings.Builder و برای تبدیل عدد و رشته از strconv استفاده کنید."],
        "// Byte and Rune Differences\npackage main\n\nimport (\n    \"fmt\"\n    \"unicode/utf8\"\n)\n\nfunc main() {\n    s := \"سلام\"\n    fmt.Println(len(s), utf8.RuneCountInString(s))\n    for i, r := range s {\n        fmt.Println(i, string(r))\n    }\n}",
        "8 4\n0 س\n2 ل\n4 ا\n6 م",
        "len رشته طول بایت را می‌دهد؛ تعداد runeها را با utf8.RuneCountInString یا []rune بسنجید.");

    add(169, "String Conversion", "در این درس «String Conversion» را در Go بررسی می‌کنیم. این بخش رشته‌ها، literalها، UTF-8، runeها، تبدیل‌ها، بستهٔ strings و strconv را توضیح می‌دهد.",
        ["String Conversion: رشته در Go دنباله‌ای از بایت‌های تغییرناپذیر است و برای کاراکترها به rune نیاز دارید.","مثال «String Conversion» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای ساخت پویا از strings.Builder و برای تبدیل عدد و رشته از strconv استفاده کنید."],
        "// String Conversion\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    b := []byte(\"Go\")\n    r := []rune(\"سلام\")\n    fmt.Println(string(b), string(r), len(r))\n}",
        "Go سلام 4",
        "len رشته طول بایت را می‌دهد؛ تعداد runeها را با utf8.RuneCountInString یا []rune بسنجید.");

    add(170, "String to Byte Slice", "در این درس «String to Byte Slice» را در Go بررسی می‌کنیم. این بخش رشته‌ها، literalها، UTF-8، runeها، تبدیل‌ها، بستهٔ strings و strconv را توضیح می‌دهد.",
        ["String to Byte Slice: رشته در Go دنباله‌ای از بایت‌های تغییرناپذیر است و برای کاراکترها به rune نیاز دارید.","مثال «String to Byte Slice» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای ساخت پویا از strings.Builder و برای تبدیل عدد و رشته از strconv استفاده کنید."],
        "// String to Byte Slice\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    b := []byte(\"Go\")\n    r := []rune(\"سلام\")\n    fmt.Println(string(b), string(r), len(r))\n}",
        "Go سلام 4",
        "len رشته طول بایت را می‌دهد؛ تعداد runeها را با utf8.RuneCountInString یا []rune بسنجید.");

    add(171, "String to Rune Slice", "در این درس «String to Rune Slice» را در Go بررسی می‌کنیم. این بخش رشته‌ها، literalها، UTF-8، runeها، تبدیل‌ها، بستهٔ strings و strconv را توضیح می‌دهد.",
        ["String to Rune Slice: رشته در Go دنباله‌ای از بایت‌های تغییرناپذیر است و برای کاراکترها به rune نیاز دارید.","مثال «String to Rune Slice» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای ساخت پویا از strings.Builder و برای تبدیل عدد و رشته از strconv استفاده کنید."],
        "// String to Rune Slice\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    b := []byte(\"Go\")\n    r := []rune(\"سلام\")\n    fmt.Println(string(b), string(r), len(r))\n}",
        "Go سلام 4",
        "len رشته طول بایت را می‌دهد؛ تعداد runeها را با utf8.RuneCountInString یا []rune بسنجید.");

    add(172, "Byte Slice to String", "در این درس «Byte Slice to String» را در Go بررسی می‌کنیم. این بخش رشته‌ها، literalها، UTF-8، runeها، تبدیل‌ها، بستهٔ strings و strconv را توضیح می‌دهد.",
        ["Byte Slice to String: رشته در Go دنباله‌ای از بایت‌های تغییرناپذیر است و برای کاراکترها به rune نیاز دارید.","مثال «Byte Slice to String» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای ساخت پویا از strings.Builder و برای تبدیل عدد و رشته از strconv استفاده کنید."],
        "// Byte Slice to String\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    b := []byte(\"Go\")\n    r := []rune(\"سلام\")\n    fmt.Println(string(b), string(r), len(r))\n}",
        "Go سلام 4",
        "len رشته طول بایت را می‌دهد؛ تعداد runeها را با utf8.RuneCountInString یا []rune بسنجید.");

    add(173, "Rune Slice to String", "در این درس «Rune Slice to String» را در Go بررسی می‌کنیم. این بخش رشته‌ها، literalها، UTF-8، runeها، تبدیل‌ها، بستهٔ strings و strconv را توضیح می‌دهد.",
        ["Rune Slice to String: رشته در Go دنباله‌ای از بایت‌های تغییرناپذیر است و برای کاراکترها به rune نیاز دارید.","مثال «Rune Slice to String» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای ساخت پویا از strings.Builder و برای تبدیل عدد و رشته از strconv استفاده کنید."],
        "// Rune Slice to String\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    b := []byte(\"Go\")\n    r := []rune(\"سلام\")\n    fmt.Println(string(b), string(r), len(r))\n}",
        "Go سلام 4",
        "len رشته طول بایت را می‌دهد؛ تعداد runeها را با utf8.RuneCountInString یا []rune بسنجید.");

    add(174, "strings Package", "در این درس «strings Package» را در Go بررسی می‌کنیم. این بخش رشته‌ها، literalها، UTF-8، runeها، تبدیل‌ها، بستهٔ strings و strconv را توضیح می‌دهد.",
        ["strings Package: رشته در Go دنباله‌ای از بایت‌های تغییرناپذیر است و برای کاراکترها به rune نیاز دارید.","مثال «strings Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای ساخت پویا از strings.Builder و برای تبدیل عدد و رشته از strconv استفاده کنید."],
        "// strings Package\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    a := \"Go\" + \" \" + \"language\"\n    fmt.Println(a, a == \"Go language\")\n    fmt.Println(\"line1\\nline2\")\n}",
        "Go language true\nline1\nline2",
        "len رشته طول بایت را می‌دهد؛ تعداد runeها را با utf8.RuneCountInString یا []rune بسنجید.");

    add(175, "strings.Contains", "در این درس «strings.Contains» را در Go بررسی می‌کنیم. این بخش رشته‌ها، literalها، UTF-8، runeها، تبدیل‌ها، بستهٔ strings و strconv را توضیح می‌دهد.",
        ["strings.Contains: رشته در Go دنباله‌ای از بایت‌های تغییرناپذیر است و برای کاراکترها به rune نیاز دارید.","مثال «strings.Contains» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای ساخت پویا از strings.Builder و برای تبدیل عدد و رشته از strconv استفاده کنید."],
        "// strings.Contains\npackage main\n\nimport (\n    \"fmt\"\n    \"strings\"\n)\n\nfunc main() {\n    s := \"go,go,lang\"\n    fmt.Println(strings.Contains(s, \"lang\"), strings.HasPrefix(s, \"go\"), strings.HasSuffix(s, \"lang\"))\n    fmt.Println(strings.Index(s, \"go\"), strings.LastIndex(s, \"go\"), strings.Count(s, \"go\"))\n    fmt.Println(strings.Join(strings.Split(s, \",\"), \"-\"))\n}",
        "true true true\n0 3 2\ngo-go-lang",
        "len رشته طول بایت را می‌دهد؛ تعداد runeها را با utf8.RuneCountInString یا []rune بسنجید.");

    add(176, "strings.HasPrefix", "در این درس «strings.HasPrefix» را در Go بررسی می‌کنیم. این بخش رشته‌ها، literalها، UTF-8، runeها، تبدیل‌ها، بستهٔ strings و strconv را توضیح می‌دهد.",
        ["strings.HasPrefix: رشته در Go دنباله‌ای از بایت‌های تغییرناپذیر است و برای کاراکترها به rune نیاز دارید.","مثال «strings.HasPrefix» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای ساخت پویا از strings.Builder و برای تبدیل عدد و رشته از strconv استفاده کنید."],
        "// strings.HasPrefix\npackage main\n\nimport (\n    \"fmt\"\n    \"strings\"\n)\n\nfunc main() {\n    s := \"go,go,lang\"\n    fmt.Println(strings.Contains(s, \"lang\"), strings.HasPrefix(s, \"go\"), strings.HasSuffix(s, \"lang\"))\n    fmt.Println(strings.Index(s, \"go\"), strings.LastIndex(s, \"go\"), strings.Count(s, \"go\"))\n    fmt.Println(strings.Join(strings.Split(s, \",\"), \"-\"))\n}",
        "true true true\n0 3 2\ngo-go-lang",
        "len رشته طول بایت را می‌دهد؛ تعداد runeها را با utf8.RuneCountInString یا []rune بسنجید.");

    add(177, "strings.HasSuffix", "در این درس «strings.HasSuffix» را در Go بررسی می‌کنیم. این بخش رشته‌ها، literalها، UTF-8، runeها، تبدیل‌ها، بستهٔ strings و strconv را توضیح می‌دهد.",
        ["strings.HasSuffix: رشته در Go دنباله‌ای از بایت‌های تغییرناپذیر است و برای کاراکترها به rune نیاز دارید.","مثال «strings.HasSuffix» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای ساخت پویا از strings.Builder و برای تبدیل عدد و رشته از strconv استفاده کنید."],
        "// strings.HasSuffix\npackage main\n\nimport (\n    \"fmt\"\n    \"strings\"\n)\n\nfunc main() {\n    s := \"go,go,lang\"\n    fmt.Println(strings.Contains(s, \"lang\"), strings.HasPrefix(s, \"go\"), strings.HasSuffix(s, \"lang\"))\n    fmt.Println(strings.Index(s, \"go\"), strings.LastIndex(s, \"go\"), strings.Count(s, \"go\"))\n    fmt.Println(strings.Join(strings.Split(s, \",\"), \"-\"))\n}",
        "true true true\n0 3 2\ngo-go-lang",
        "len رشته طول بایت را می‌دهد؛ تعداد runeها را با utf8.RuneCountInString یا []rune بسنجید.");

    add(178, "strings.Index", "در این درس «strings.Index» را در Go بررسی می‌کنیم. این بخش رشته‌ها، literalها، UTF-8، runeها، تبدیل‌ها، بستهٔ strings و strconv را توضیح می‌دهد.",
        ["strings.Index: رشته در Go دنباله‌ای از بایت‌های تغییرناپذیر است و برای کاراکترها به rune نیاز دارید.","مثال «strings.Index» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای ساخت پویا از strings.Builder و برای تبدیل عدد و رشته از strconv استفاده کنید."],
        "// strings.Index\npackage main\n\nimport (\n    \"fmt\"\n    \"strings\"\n)\n\nfunc main() {\n    s := \"go,go,lang\"\n    fmt.Println(strings.Contains(s, \"lang\"), strings.HasPrefix(s, \"go\"), strings.HasSuffix(s, \"lang\"))\n    fmt.Println(strings.Index(s, \"go\"), strings.LastIndex(s, \"go\"), strings.Count(s, \"go\"))\n    fmt.Println(strings.Join(strings.Split(s, \",\"), \"-\"))\n}",
        "true true true\n0 3 2\ngo-go-lang",
        "len رشته طول بایت را می‌دهد؛ تعداد runeها را با utf8.RuneCountInString یا []rune بسنجید.");

    add(179, "strings.LastIndex", "در این درس «strings.LastIndex» را در Go بررسی می‌کنیم. این بخش رشته‌ها، literalها، UTF-8، runeها، تبدیل‌ها، بستهٔ strings و strconv را توضیح می‌دهد.",
        ["strings.LastIndex: رشته در Go دنباله‌ای از بایت‌های تغییرناپذیر است و برای کاراکترها به rune نیاز دارید.","مثال «strings.LastIndex» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای ساخت پویا از strings.Builder و برای تبدیل عدد و رشته از strconv استفاده کنید."],
        "// strings.LastIndex\npackage main\n\nimport (\n    \"fmt\"\n    \"strings\"\n)\n\nfunc main() {\n    s := \"go,go,lang\"\n    fmt.Println(strings.Contains(s, \"lang\"), strings.HasPrefix(s, \"go\"), strings.HasSuffix(s, \"lang\"))\n    fmt.Println(strings.Index(s, \"go\"), strings.LastIndex(s, \"go\"), strings.Count(s, \"go\"))\n    fmt.Println(strings.Join(strings.Split(s, \",\"), \"-\"))\n}",
        "true true true\n0 3 2\ngo-go-lang",
        "len رشته طول بایت را می‌دهد؛ تعداد runeها را با utf8.RuneCountInString یا []rune بسنجید.");

    add(180, "strings.Count", "در این درس «strings.Count» را در Go بررسی می‌کنیم. این بخش رشته‌ها، literalها، UTF-8، runeها، تبدیل‌ها، بستهٔ strings و strconv را توضیح می‌دهد.",
        ["strings.Count: رشته در Go دنباله‌ای از بایت‌های تغییرناپذیر است و برای کاراکترها به rune نیاز دارید.","مثال «strings.Count» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای ساخت پویا از strings.Builder و برای تبدیل عدد و رشته از strconv استفاده کنید."],
        "// strings.Count\npackage main\n\nimport (\n    \"fmt\"\n    \"strings\"\n)\n\nfunc main() {\n    s := \"go,go,lang\"\n    fmt.Println(strings.Contains(s, \"lang\"), strings.HasPrefix(s, \"go\"), strings.HasSuffix(s, \"lang\"))\n    fmt.Println(strings.Index(s, \"go\"), strings.LastIndex(s, \"go\"), strings.Count(s, \"go\"))\n    fmt.Println(strings.Join(strings.Split(s, \",\"), \"-\"))\n}",
        "true true true\n0 3 2\ngo-go-lang",
        "len رشته طول بایت را می‌دهد؛ تعداد runeها را با utf8.RuneCountInString یا []rune بسنجید.");

    add(181, "strings.Split", "در این درس «strings.Split» را در Go بررسی می‌کنیم. این بخش رشته‌ها، literalها، UTF-8، runeها، تبدیل‌ها، بستهٔ strings و strconv را توضیح می‌دهد.",
        ["strings.Split: رشته در Go دنباله‌ای از بایت‌های تغییرناپذیر است و برای کاراکترها به rune نیاز دارید.","مثال «strings.Split» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای ساخت پویا از strings.Builder و برای تبدیل عدد و رشته از strconv استفاده کنید."],
        "// strings.Split\npackage main\n\nimport (\n    \"fmt\"\n    \"strings\"\n)\n\nfunc main() {\n    s := \"go,go,lang\"\n    fmt.Println(strings.Contains(s, \"lang\"), strings.HasPrefix(s, \"go\"), strings.HasSuffix(s, \"lang\"))\n    fmt.Println(strings.Index(s, \"go\"), strings.LastIndex(s, \"go\"), strings.Count(s, \"go\"))\n    fmt.Println(strings.Join(strings.Split(s, \",\"), \"-\"))\n}",
        "true true true\n0 3 2\ngo-go-lang",
        "len رشته طول بایت را می‌دهد؛ تعداد runeها را با utf8.RuneCountInString یا []rune بسنجید.");

    add(182, "strings.Join", "در این درس «strings.Join» را در Go بررسی می‌کنیم. این بخش رشته‌ها، literalها، UTF-8، runeها، تبدیل‌ها، بستهٔ strings و strconv را توضیح می‌دهد.",
        ["strings.Join: رشته در Go دنباله‌ای از بایت‌های تغییرناپذیر است و برای کاراکترها به rune نیاز دارید.","مثال «strings.Join» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای ساخت پویا از strings.Builder و برای تبدیل عدد و رشته از strconv استفاده کنید."],
        "// strings.Join\npackage main\n\nimport (\n    \"fmt\"\n    \"strings\"\n)\n\nfunc main() {\n    s := \"go,go,lang\"\n    fmt.Println(strings.Contains(s, \"lang\"), strings.HasPrefix(s, \"go\"), strings.HasSuffix(s, \"lang\"))\n    fmt.Println(strings.Index(s, \"go\"), strings.LastIndex(s, \"go\"), strings.Count(s, \"go\"))\n    fmt.Println(strings.Join(strings.Split(s, \",\"), \"-\"))\n}",
        "true true true\n0 3 2\ngo-go-lang",
        "len رشته طول بایت را می‌دهد؛ تعداد runeها را با utf8.RuneCountInString یا []rune بسنجید.");

    add(183, "strings.Replace", "در این درس «strings.Replace» را در Go بررسی می‌کنیم. این بخش رشته‌ها، literalها، UTF-8، runeها، تبدیل‌ها، بستهٔ strings و strconv را توضیح می‌دهد.",
        ["strings.Replace: رشته در Go دنباله‌ای از بایت‌های تغییرناپذیر است و برای کاراکترها به rune نیاز دارید.","مثال «strings.Replace» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای ساخت پویا از strings.Builder و برای تبدیل عدد و رشته از strconv استفاده کنید."],
        "// strings.Replace\npackage main\n\nimport (\n    \"fmt\"\n    \"strings\"\n)\n\nfunc main() {\n    s := \"  Go Language  \"\n    fmt.Println(strings.TrimSpace(s))\n    fmt.Println(strings.ToLower(\"GO\"), strings.ToUpper(\"go\"))\n    fmt.Println(strings.Replace(\"a-b-c\", \"-\", \"+\", 1))\n    fmt.Println(strings.Fields(\" one  two \"))\n}",
        "Go Language\ngo GO\na+b-c\n[one two]",
        "len رشته طول بایت را می‌دهد؛ تعداد runeها را با utf8.RuneCountInString یا []rune بسنجید.");

    add(184, "strings.ReplaceAll", "در این درس «strings.ReplaceAll» را در Go بررسی می‌کنیم. این بخش رشته‌ها، literalها، UTF-8، runeها، تبدیل‌ها، بستهٔ strings و strconv را توضیح می‌دهد.",
        ["strings.ReplaceAll: رشته در Go دنباله‌ای از بایت‌های تغییرناپذیر است و برای کاراکترها به rune نیاز دارید.","مثال «strings.ReplaceAll» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای ساخت پویا از strings.Builder و برای تبدیل عدد و رشته از strconv استفاده کنید."],
        "// strings.ReplaceAll\npackage main\n\nimport (\n    \"fmt\"\n    \"strings\"\n)\n\nfunc main() {\n    s := \"  Go Language  \"\n    fmt.Println(strings.TrimSpace(s))\n    fmt.Println(strings.ToLower(\"GO\"), strings.ToUpper(\"go\"))\n    fmt.Println(strings.Replace(\"a-b-c\", \"-\", \"+\", 1))\n    fmt.Println(strings.Fields(\" one  two \"))\n}",
        "Go Language\ngo GO\na+b-c\n[one two]",
        "len رشته طول بایت را می‌دهد؛ تعداد runeها را با utf8.RuneCountInString یا []rune بسنجید.");

    add(185, "strings.Trim", "در این درس «strings.Trim» را در Go بررسی می‌کنیم. این بخش رشته‌ها، literalها، UTF-8، runeها، تبدیل‌ها، بستهٔ strings و strconv را توضیح می‌دهد.",
        ["strings.Trim: رشته در Go دنباله‌ای از بایت‌های تغییرناپذیر است و برای کاراکترها به rune نیاز دارید.","مثال «strings.Trim» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای ساخت پویا از strings.Builder و برای تبدیل عدد و رشته از strconv استفاده کنید."],
        "// strings.Trim\npackage main\n\nimport (\n    \"fmt\"\n    \"strings\"\n)\n\nfunc main() {\n    s := \"  Go Language  \"\n    fmt.Println(strings.TrimSpace(s))\n    fmt.Println(strings.ToLower(\"GO\"), strings.ToUpper(\"go\"))\n    fmt.Println(strings.Replace(\"a-b-c\", \"-\", \"+\", 1))\n    fmt.Println(strings.Fields(\" one  two \"))\n}",
        "Go Language\ngo GO\na+b-c\n[one two]",
        "len رشته طول بایت را می‌دهد؛ تعداد runeها را با utf8.RuneCountInString یا []rune بسنجید.");

    add(186, "strings.TrimSpace", "در این درس «strings.TrimSpace» را در Go بررسی می‌کنیم. این بخش رشته‌ها، literalها، UTF-8، runeها، تبدیل‌ها، بستهٔ strings و strconv را توضیح می‌دهد.",
        ["strings.TrimSpace: رشته در Go دنباله‌ای از بایت‌های تغییرناپذیر است و برای کاراکترها به rune نیاز دارید.","مثال «strings.TrimSpace» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای ساخت پویا از strings.Builder و برای تبدیل عدد و رشته از strconv استفاده کنید."],
        "// strings.TrimSpace\npackage main\n\nimport (\n    \"fmt\"\n    \"strings\"\n)\n\nfunc main() {\n    s := \"  Go Language  \"\n    fmt.Println(strings.TrimSpace(s))\n    fmt.Println(strings.ToLower(\"GO\"), strings.ToUpper(\"go\"))\n    fmt.Println(strings.Replace(\"a-b-c\", \"-\", \"+\", 1))\n    fmt.Println(strings.Fields(\" one  two \"))\n}",
        "Go Language\ngo GO\na+b-c\n[one two]",
        "len رشته طول بایت را می‌دهد؛ تعداد runeها را با utf8.RuneCountInString یا []rune بسنجید.");

    add(187, "strings.ToLower", "در این درس «strings.ToLower» را در Go بررسی می‌کنیم. این بخش رشته‌ها، literalها، UTF-8، runeها، تبدیل‌ها، بستهٔ strings و strconv را توضیح می‌دهد.",
        ["strings.ToLower: رشته در Go دنباله‌ای از بایت‌های تغییرناپذیر است و برای کاراکترها به rune نیاز دارید.","مثال «strings.ToLower» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای ساخت پویا از strings.Builder و برای تبدیل عدد و رشته از strconv استفاده کنید."],
        "// strings.ToLower\npackage main\n\nimport (\n    \"fmt\"\n    \"strings\"\n)\n\nfunc main() {\n    s := \"  Go Language  \"\n    fmt.Println(strings.TrimSpace(s))\n    fmt.Println(strings.ToLower(\"GO\"), strings.ToUpper(\"go\"))\n    fmt.Println(strings.Replace(\"a-b-c\", \"-\", \"+\", 1))\n    fmt.Println(strings.Fields(\" one  two \"))\n}",
        "Go Language\ngo GO\na+b-c\n[one two]",
        "len رشته طول بایت را می‌دهد؛ تعداد runeها را با utf8.RuneCountInString یا []rune بسنجید.");

    add(188, "strings.ToUpper", "در این درس «strings.ToUpper» را در Go بررسی می‌کنیم. این بخش رشته‌ها، literalها، UTF-8، runeها، تبدیل‌ها، بستهٔ strings و strconv را توضیح می‌دهد.",
        ["strings.ToUpper: رشته در Go دنباله‌ای از بایت‌های تغییرناپذیر است و برای کاراکترها به rune نیاز دارید.","مثال «strings.ToUpper» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای ساخت پویا از strings.Builder و برای تبدیل عدد و رشته از strconv استفاده کنید."],
        "// strings.ToUpper\npackage main\n\nimport (\n    \"fmt\"\n    \"strings\"\n)\n\nfunc main() {\n    s := \"  Go Language  \"\n    fmt.Println(strings.TrimSpace(s))\n    fmt.Println(strings.ToLower(\"GO\"), strings.ToUpper(\"go\"))\n    fmt.Println(strings.Replace(\"a-b-c\", \"-\", \"+\", 1))\n    fmt.Println(strings.Fields(\" one  two \"))\n}",
        "Go Language\ngo GO\na+b-c\n[one two]",
        "len رشته طول بایت را می‌دهد؛ تعداد runeها را با utf8.RuneCountInString یا []rune بسنجید.");

    add(189, "strings.Fields", "در این درس «strings.Fields» را در Go بررسی می‌کنیم. این بخش رشته‌ها، literalها، UTF-8، runeها، تبدیل‌ها، بستهٔ strings و strconv را توضیح می‌دهد.",
        ["strings.Fields: رشته در Go دنباله‌ای از بایت‌های تغییرناپذیر است و برای کاراکترها به rune نیاز دارید.","مثال «strings.Fields» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای ساخت پویا از strings.Builder و برای تبدیل عدد و رشته از strconv استفاده کنید."],
        "// strings.Fields\npackage main\n\nimport (\n    \"fmt\"\n    \"strings\"\n)\n\nfunc main() {\n    s := \"  Go Language  \"\n    fmt.Println(strings.TrimSpace(s))\n    fmt.Println(strings.ToLower(\"GO\"), strings.ToUpper(\"go\"))\n    fmt.Println(strings.Replace(\"a-b-c\", \"-\", \"+\", 1))\n    fmt.Println(strings.Fields(\" one  two \"))\n}",
        "Go Language\ngo GO\na+b-c\n[one two]",
        "len رشته طول بایت را می‌دهد؛ تعداد runeها را با utf8.RuneCountInString یا []rune بسنجید.");

    add(190, "strings.Builder", "در این درس «strings.Builder» را در Go بررسی می‌کنیم. این بخش رشته‌ها، literalها، UTF-8، runeها، تبدیل‌ها، بستهٔ strings و strconv را توضیح می‌دهد.",
        ["strings.Builder: رشته در Go دنباله‌ای از بایت‌های تغییرناپذیر است و برای کاراکترها به rune نیاز دارید.","مثال «strings.Builder» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای ساخت پویا از strings.Builder و برای تبدیل عدد و رشته از strconv استفاده کنید."],
        "// strings.Builder\npackage main\n\nimport (\n    \"fmt\"\n    \"strings\"\n)\n\nfunc main() {\n    var b strings.Builder\n    b.WriteString(\"Go\")\n    b.WriteString(\"!\")\n    fmt.Println(b.String())\n}",
        "Go!",
        "len رشته طول بایت را می‌دهد؛ تعداد runeها را با utf8.RuneCountInString یا []rune بسنجید.");

    add(191, "String Formatting", "در این درس «String Formatting» را در Go بررسی می‌کنیم. این بخش رشته‌ها، literalها، UTF-8، runeها، تبدیل‌ها، بستهٔ strings و strconv را توضیح می‌دهد.",
        ["String Formatting: رشته در Go دنباله‌ای از بایت‌های تغییرناپذیر است و برای کاراکترها به rune نیاز دارید.","مثال «String Formatting» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای ساخت پویا از strings.Builder و برای تبدیل عدد و رشته از strconv استفاده کنید."],
        "// String Formatting\npackage main\n\nimport (\n    \"fmt\"\n    \"strconv\"\n)\n\nfunc main() {\n    n, err := strconv.Atoi(\"42\")\n    fmt.Println(n, err)\n    fmt.Println(strconv.Itoa(7), strconv.FormatBool(true))\n}",
        "42 <nil>\n7 true",
        "len رشته طول بایت را می‌دهد؛ تعداد runeها را با utf8.RuneCountInString یا []rune بسنجید.");

    add(192, "strconv Package", "در این درس «strconv Package» را در Go بررسی می‌کنیم. این بخش رشته‌ها، literalها، UTF-8، runeها، تبدیل‌ها، بستهٔ strings و strconv را توضیح می‌دهد.",
        ["strconv Package: رشته در Go دنباله‌ای از بایت‌های تغییرناپذیر است و برای کاراکترها به rune نیاز دارید.","مثال «strconv Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای ساخت پویا از strings.Builder و برای تبدیل عدد و رشته از strconv استفاده کنید."],
        "// strconv Package\npackage main\n\nimport (\n    \"fmt\"\n    \"strconv\"\n)\n\nfunc main() {\n    n, err := strconv.Atoi(\"42\")\n    fmt.Println(n, err)\n    fmt.Println(strconv.Itoa(7), strconv.FormatBool(true))\n}",
        "42 <nil>\n7 true",
        "len رشته طول بایت را می‌دهد؛ تعداد runeها را با utf8.RuneCountInString یا []rune بسنجید.");

    add(193, "String Parsing", "در این درس «String Parsing» را در Go بررسی می‌کنیم. این بخش رشته‌ها، literalها، UTF-8، runeها، تبدیل‌ها، بستهٔ strings و strconv را توضیح می‌دهد.",
        ["String Parsing: رشته در Go دنباله‌ای از بایت‌های تغییرناپذیر است و برای کاراکترها به rune نیاز دارید.","مثال «String Parsing» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای ساخت پویا از strings.Builder و برای تبدیل عدد و رشته از strconv استفاده کنید."],
        "// String Parsing\npackage main\n\nimport (\n    \"fmt\"\n    \"strconv\"\n)\n\nfunc main() {\n    n, err := strconv.Atoi(\"42\")\n    fmt.Println(n, err)\n    fmt.Println(strconv.Itoa(7), strconv.FormatBool(true))\n}",
        "42 <nil>\n7 true",
        "len رشته طول بایت را می‌دهد؛ تعداد runeها را با utf8.RuneCountInString یا []rune بسنجید.");

    add(194, "Number Formatting", "در این درس «Number Formatting» را در Go بررسی می‌کنیم. این بخش رشته‌ها، literalها، UTF-8، runeها، تبدیل‌ها، بستهٔ strings و strconv را توضیح می‌دهد.",
        ["Number Formatting: رشته در Go دنباله‌ای از بایت‌های تغییرناپذیر است و برای کاراکترها به rune نیاز دارید.","مثال «Number Formatting» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای ساخت پویا از strings.Builder و برای تبدیل عدد و رشته از strconv استفاده کنید."],
        "// Number Formatting\npackage main\n\nimport (\n    \"fmt\"\n    \"strconv\"\n)\n\nfunc main() {\n    n, err := strconv.Atoi(\"42\")\n    fmt.Println(n, err)\n    fmt.Println(strconv.Itoa(7), strconv.FormatBool(true))\n}",
        "42 <nil>\n7 true",
        "len رشته طول بایت را می‌دهد؛ تعداد runeها را با utf8.RuneCountInString یا []rune بسنجید.");

})();
