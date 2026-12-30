(function () {
    const add = goGroup("Go Standard Library");

    add(545, "Go Standard Library", "در این درس «Go Standard Library» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["Go Standard Library: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «Go Standard Library» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// Go Standard Library\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Printf(\"%s %d\\n\", \"go\", 1)\n}",
        "go 1",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(546, "fmt Package", "در این درس «fmt Package» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["fmt Package: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «fmt Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// fmt Package\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Printf(\"%s %d\\n\", \"go\", 1)\n}",
        "go 1",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(547, "strings Package", "در این درس «strings Package» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["strings Package: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «strings Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// strings Package\npackage main\n\nimport (\n    \"bytes\"\n    \"fmt\"\n    \"strings\"\n)\n\nfunc main() {\n    fmt.Println(strings.Contains(\"golang\", \"go\"), bytes.Equal([]byte(\"go\"), []byte(\"go\")))\n}",
        "true true",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(548, "bytes Package", "در این درس «bytes Package» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["bytes Package: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «bytes Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// bytes Package\npackage main\n\nimport (\n    \"bytes\"\n    \"fmt\"\n    \"strings\"\n)\n\nfunc main() {\n    fmt.Println(strings.Contains(\"golang\", \"go\"), bytes.Equal([]byte(\"go\"), []byte(\"go\")))\n}",
        "true true",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(549, "strconv Package", "در این درس «strconv Package» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["strconv Package: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «strconv Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// strconv Package\npackage main\n\nimport (\n    \"fmt\"\n    \"strconv\"\n)\n\nfunc main() {\n    n, _ := strconv.Atoi(\"42\")\n    fmt.Println(n, strconv.Itoa(9))\n}",
        "42 9",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(550, "unicode Package", "در این درس «unicode Package» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["unicode Package: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «unicode Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// unicode Package\npackage main\n\nimport (\n    \"fmt\"\n    \"unicode/utf8\"\n)\n\nfunc main() {\n    fmt.Println(utf8.RuneCountInString(\"سلام\"), utf8.ValidString(\"go\"))\n}",
        "4 true",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(551, "unicode/utf8 Package", "در این درس «unicode/utf8 Package» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["unicode/utf8 Package: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «unicode/utf8 Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// unicode/utf8 Package\npackage main\n\nimport (\n    \"fmt\"\n    \"unicode/utf8\"\n)\n\nfunc main() {\n    fmt.Println(utf8.RuneCountInString(\"سلام\"), utf8.ValidString(\"go\"))\n}",
        "4 true",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(552, "unicode/utf16 Package", "در این درس «unicode/utf16 Package» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["unicode/utf16 Package: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «unicode/utf16 Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// unicode/utf16 Package\npackage main\n\nimport (\n    \"fmt\"\n    \"unicode/utf8\"\n)\n\nfunc main() {\n    fmt.Println(utf8.RuneCountInString(\"سلام\"), utf8.ValidString(\"go\"))\n}",
        "4 true",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(553, "math Package", "در این درس «math Package» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["math Package: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «math Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// math Package\npackage main\n\nimport (\n    \"fmt\"\n    \"math\"\n)\n\nfunc main() {\n    fmt.Println(math.Sqrt(16), math.Max(2, 5))\n}",
        "4 5",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(554, "math/rand Package", "در این درس «math/rand Package» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["math/rand Package: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «math/rand Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// math/rand Package\npackage main\n\nimport (\n    \"fmt\"\n    \"math\"\n)\n\nfunc main() {\n    fmt.Println(math.Sqrt(16), math.Max(2, 5))\n}",
        "4 5",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(555, "crypto/rand Package", "در این درس «crypto/rand Package» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["crypto/rand Package: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «crypto/rand Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// crypto/rand Package\npackage main\n\nimport (\n    \"fmt\"\n    \"math\"\n)\n\nfunc main() {\n    fmt.Println(math.Sqrt(16), math.Max(2, 5))\n}",
        "4 5",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(556, "time Package", "در این درس «time Package» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["time Package: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «time Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// time Package\npackage main\n\nimport (\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    t := time.Date(2026, 1, 15, 10, 30, 0, 0, time.UTC)\n    fmt.Println(t.Format(\"2006-01-02\"))\n    fmt.Println((2 * time.Second).Seconds())\n}",
        "2026-01-15\n2",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(557, "time.Time", "در این درس «time.Time» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["time.Time: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «time.Time» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// time.Time\npackage main\n\nimport (\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    t := time.Date(2026, 1, 15, 10, 30, 0, 0, time.UTC)\n    fmt.Println(t.Format(\"2006-01-02\"))\n    fmt.Println((2 * time.Second).Seconds())\n}",
        "2026-01-15\n2",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(558, "time.Duration", "در این درس «time.Duration» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["time.Duration: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «time.Duration» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// time.Duration\npackage main\n\nimport (\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    t := time.Date(2026, 1, 15, 10, 30, 0, 0, time.UTC)\n    fmt.Println(t.Format(\"2006-01-02\"))\n    fmt.Println((2 * time.Second).Seconds())\n}",
        "2026-01-15\n2",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(559, "time Formatting", "در این درس «time Formatting» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["time Formatting: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «time Formatting» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// time Formatting\npackage main\n\nimport (\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    t := time.Date(2026, 1, 15, 10, 30, 0, 0, time.UTC)\n    fmt.Println(t.Format(\"2006-01-02\"))\n    fmt.Println((2 * time.Second).Seconds())\n}",
        "2026-01-15\n2",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(560, "time Parsing", "در این درس «time Parsing» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["time Parsing: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «time Parsing» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// time Parsing\npackage main\n\nimport (\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    t := time.Date(2026, 1, 15, 10, 30, 0, 0, time.UTC)\n    fmt.Println(t.Format(\"2006-01-02\"))\n    fmt.Println((2 * time.Second).Seconds())\n}",
        "2026-01-15\n2",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(561, "time Timers", "در این درس «time Timers» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["time Timers: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «time Timers» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// time Timers\npackage main\n\nimport (\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    t := time.Date(2026, 1, 15, 10, 30, 0, 0, time.UTC)\n    fmt.Println(t.Format(\"2006-01-02\"))\n    fmt.Println((2 * time.Second).Seconds())\n}",
        "2026-01-15\n2",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(562, "time Tickers", "در این درس «time Tickers» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["time Tickers: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «time Tickers» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// time Tickers\npackage main\n\nimport (\n    \"fmt\"\n    \"time\"\n)\n\nfunc main() {\n    t := time.Date(2026, 1, 15, 10, 30, 0, 0, time.UTC)\n    fmt.Println(t.Format(\"2006-01-02\"))\n    fmt.Println((2 * time.Second).Seconds())\n}",
        "2026-01-15\n2",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(563, "sort Package", "در این درس «sort Package» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["sort Package: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «sort Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// sort Package\npackage main\n\nimport (\n    \"cmp\"\n    \"fmt\"\n    \"slices\"\n)\n\nfunc main() {\n    s := []int{3, 1, 2}\n    slices.Sort(s)\n    fmt.Println(s, cmp.Compare(1, 2))\n}",
        "[1 2 3] -1",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(564, "cmp Package", "در این درس «cmp Package» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["cmp Package: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «cmp Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// cmp Package\npackage main\n\nimport (\n    \"cmp\"\n    \"fmt\"\n    \"slices\"\n)\n\nfunc main() {\n    s := []int{3, 1, 2}\n    slices.Sort(s)\n    fmt.Println(s, cmp.Compare(1, 2))\n}",
        "[1 2 3] -1",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(565, "slices Package", "در این درس «slices Package» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["slices Package: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «slices Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// slices Package\npackage main\n\nimport (\n    \"cmp\"\n    \"fmt\"\n    \"slices\"\n)\n\nfunc main() {\n    s := []int{3, 1, 2}\n    slices.Sort(s)\n    fmt.Println(s, cmp.Compare(1, 2))\n}",
        "[1 2 3] -1",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(566, "maps Package", "در این درس «maps Package» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["maps Package: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «maps Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// maps Package\npackage main\n\nimport (\n    \"cmp\"\n    \"fmt\"\n    \"slices\"\n)\n\nfunc main() {\n    s := []int{3, 1, 2}\n    slices.Sort(s)\n    fmt.Println(s, cmp.Compare(1, 2))\n}",
        "[1 2 3] -1",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(567, "iter Package", "در این درس «iter Package» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["iter Package: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «iter Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// iter Package\npackage main\n\nimport (\n    \"cmp\"\n    \"fmt\"\n    \"slices\"\n)\n\nfunc main() {\n    s := []int{3, 1, 2}\n    slices.Sort(s)\n    fmt.Println(s, cmp.Compare(1, 2))\n}",
        "[1 2 3] -1",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(568, "cmp.Ordered", "در این درس «cmp.Ordered» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["cmp.Ordered: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «cmp.Ordered» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// cmp.Ordered\npackage main\n\nimport (\n    \"cmp\"\n    \"fmt\"\n    \"slices\"\n)\n\nfunc main() {\n    s := []int{3, 1, 2}\n    slices.Sort(s)\n    fmt.Println(s, cmp.Compare(1, 2))\n}",
        "[1 2 3] -1",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(569, "container Package", "در این درس «container Package» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["container Package: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «container Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// container Package\npackage main\n\nimport (\n    \"container/list\"\n    \"fmt\"\n)\n\nfunc main() {\n    l := list.New()\n    l.PushBack(1)\n    l.PushBack(2)\n    fmt.Println(l.Len(), l.Front().Value)\n}",
        "2 1",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(570, "container/list", "در این درس «container/list» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["container/list: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «container/list» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// container/list\npackage main\n\nimport (\n    \"container/list\"\n    \"fmt\"\n)\n\nfunc main() {\n    l := list.New()\n    l.PushBack(1)\n    l.PushBack(2)\n    fmt.Println(l.Len(), l.Front().Value)\n}",
        "2 1",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(571, "container/heap", "در این درس «container/heap» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["container/heap: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «container/heap» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// container/heap\npackage main\n\nimport (\n    \"container/list\"\n    \"fmt\"\n)\n\nfunc main() {\n    l := list.New()\n    l.PushBack(1)\n    l.PushBack(2)\n    fmt.Println(l.Len(), l.Front().Value)\n}",
        "2 1",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(572, "container/ring", "در این درس «container/ring» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["container/ring: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «container/ring» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// container/ring\npackage main\n\nimport (\n    \"container/list\"\n    \"fmt\"\n)\n\nfunc main() {\n    l := list.New()\n    l.PushBack(1)\n    l.PushBack(2)\n    fmt.Println(l.Len(), l.Front().Value)\n}",
        "2 1",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(573, "log Package", "در این درس «log Package» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["log Package: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «log Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// log Package\npackage main\n\nimport (\n    \"log\"\n    \"os\"\n)\n\nfunc main() {\n    logger := log.New(os.Stdout, \"app: \", 0)\n    logger.Println(\"started\")\n}",
        "app: started",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(574, "log/slog Package", "در این درس «log/slog Package» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["log/slog Package: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «log/slog Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// log/slog Package\npackage main\n\nimport (\n    \"log\"\n    \"os\"\n)\n\nfunc main() {\n    logger := log.New(os.Stdout, \"app: \", 0)\n    logger.Println(\"started\")\n}",
        "app: started",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(575, "flag Package", "در این درس «flag Package» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["flag Package: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «flag Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// flag Package\npackage main\n\nimport (\n    \"flag\"\n    \"fmt\"\n)\n\nfunc main() {\n    name := flag.String(\"name\", \"Go\", \"name\")\n    flag.Parse()\n    fmt.Println(\"hello\", *name)\n}",
        "hello Go",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(576, "os Package", "در این درس «os Package» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["os Package: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «os Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// os Package\npackage main\n\nimport (\n    \"fmt\"\n    \"os\"\n)\n\nfunc main() {\n    fmt.Println(os.Getenv(\"PATH\") != \"\", os.Args[0] != \"\")\n}",
        "true true",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(577, "os/exec Package", "در این درس «os/exec Package» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["os/exec Package: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «os/exec Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// os/exec Package\npackage main\n\nimport (\n    \"fmt\"\n    \"os\"\n)\n\nfunc main() {\n    fmt.Println(os.Getenv(\"PATH\") != \"\", os.Args[0] != \"\")\n}",
        "true true",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(578, "io Package", "در این درس «io Package» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["io Package: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «io Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// io Package\npackage main\n\nimport (\n    \"bufio\"\n    \"fmt\"\n    \"strings\"\n)\n\nfunc main() {\n    r := bufio.NewReader(strings.NewReader(\"go\\nlang\"))\n    line, _ := r.ReadString('\\n')\n    fmt.Print(line)\n}",
        "go",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(579, "io/fs Package", "در این درس «io/fs Package» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["io/fs Package: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «io/fs Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// io/fs Package\npackage main\n\nimport (\n    \"bufio\"\n    \"fmt\"\n    \"strings\"\n)\n\nfunc main() {\n    r := bufio.NewReader(strings.NewReader(\"go\\nlang\"))\n    line, _ := r.ReadString('\\n')\n    fmt.Print(line)\n}",
        "go",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(580, "io/ioutil", "در این درس «io/ioutil» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["io/ioutil: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «io/ioutil» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// io/ioutil\npackage main\n\nimport (\n    \"bufio\"\n    \"fmt\"\n    \"strings\"\n)\n\nfunc main() {\n    r := bufio.NewReader(strings.NewReader(\"go\\nlang\"))\n    line, _ := r.ReadString('\\n')\n    fmt.Print(line)\n}",
        "go",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(581, "bufio Package", "در این درس «bufio Package» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["bufio Package: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «bufio Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// bufio Package\npackage main\n\nimport (\n    \"bufio\"\n    \"fmt\"\n    \"strings\"\n)\n\nfunc main() {\n    r := bufio.NewReader(strings.NewReader(\"go\\nlang\"))\n    line, _ := r.ReadString('\\n')\n    fmt.Print(line)\n}",
        "go",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(582, "path Package", "در این درس «path Package» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["path Package: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «path Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// path Package\npackage main\n\nimport (\n    \"fmt\"\n    \"path/filepath\"\n)\n\nfunc main() {\n    fmt.Println(filepath.ToSlash(filepath.Join(\"dir\", \"sub\", \"file.txt\")))\n}",
        "dir/sub/file.txt",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(583, "path/filepath Package", "در این درس «path/filepath Package» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["path/filepath Package: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «path/filepath Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// path/filepath Package\npackage main\n\nimport (\n    \"fmt\"\n    \"path/filepath\"\n)\n\nfunc main() {\n    fmt.Println(filepath.ToSlash(filepath.Join(\"dir\", \"sub\", \"file.txt\")))\n}",
        "dir/sub/file.txt",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(584, "embed Package", "در این درس «embed Package» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["embed Package: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «embed Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// embed Package\npackage main\n\nimport \"fmt\"\n\n// import _ \"embed\"\n// //go:embed hello.txt\n// var hello string\n\nfunc main() {\n    fmt.Println(\"embed files at build time\")\n}",
        "embed files at build time",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(585, "archive Package", "در این درس «archive Package» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["archive Package: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «archive Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// archive Package\npackage main\n\nimport (\n    \"archive/zip\"\n    \"bytes\"\n    \"fmt\"\n)\n\nfunc main() {\n    var buf bytes.Buffer\n    w := zip.NewWriter(&buf)\n    fmt.Println(w != nil)\n}",
        "true",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(586, "archive/zip", "در این درس «archive/zip» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["archive/zip: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «archive/zip» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// archive/zip\npackage main\n\nimport (\n    \"archive/zip\"\n    \"bytes\"\n    \"fmt\"\n)\n\nfunc main() {\n    var buf bytes.Buffer\n    w := zip.NewWriter(&buf)\n    fmt.Println(w != nil)\n}",
        "true",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(587, "archive/tar", "در این درس «archive/tar» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["archive/tar: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «archive/tar» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// archive/tar\npackage main\n\nimport (\n    \"archive/zip\"\n    \"bytes\"\n    \"fmt\"\n)\n\nfunc main() {\n    var buf bytes.Buffer\n    w := zip.NewWriter(&buf)\n    fmt.Println(w != nil)\n}",
        "true",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(588, "compress Package", "در این درس «compress Package» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["compress Package: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «compress Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// compress Package\npackage main\n\nimport (\n    \"archive/zip\"\n    \"bytes\"\n    \"fmt\"\n)\n\nfunc main() {\n    var buf bytes.Buffer\n    w := zip.NewWriter(&buf)\n    fmt.Println(w != nil)\n}",
        "true",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(589, "encoding Package", "در این درس «encoding Package» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["encoding Package: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «encoding Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// encoding Package\npackage main\n\nimport (\n    \"encoding/base64\"\n    \"fmt\"\n)\n\nfunc main() {\n    fmt.Println(base64.StdEncoding.EncodeToString([]byte(\"go\")))\n}",
        "Z28=",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(590, "encoding/json", "در این درس «encoding/json» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["encoding/json: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «encoding/json» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// encoding/json\npackage main\n\nimport (\n    \"encoding/base64\"\n    \"fmt\"\n)\n\nfunc main() {\n    fmt.Println(base64.StdEncoding.EncodeToString([]byte(\"go\")))\n}",
        "Z28=",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(591, "JSON Encoding", "در این درس «JSON Encoding» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["JSON Encoding: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «JSON Encoding» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// JSON Encoding\npackage main\n\nimport (\n    \"encoding/base64\"\n    \"fmt\"\n)\n\nfunc main() {\n    fmt.Println(base64.StdEncoding.EncodeToString([]byte(\"go\")))\n}",
        "Z28=",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(592, "JSON Decoding", "در این درس «JSON Decoding» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["JSON Decoding: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «JSON Decoding» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// JSON Decoding\npackage main\n\nimport (\n    \"encoding/base64\"\n    \"fmt\"\n)\n\nfunc main() {\n    fmt.Println(base64.StdEncoding.EncodeToString([]byte(\"go\")))\n}",
        "Z28=",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(593, "JSON Struct Tags", "در این درس «JSON Struct Tags» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["JSON Struct Tags: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «JSON Struct Tags» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// JSON Struct Tags\npackage main\n\nimport (\n    \"encoding/base64\"\n    \"fmt\"\n)\n\nfunc main() {\n    fmt.Println(base64.StdEncoding.EncodeToString([]byte(\"go\")))\n}",
        "Z28=",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(594, "Custom JSON Marshaling", "در این درس «Custom JSON Marshaling» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["Custom JSON Marshaling: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «Custom JSON Marshaling» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// Custom JSON Marshaling\npackage main\n\nimport (\n    \"encoding/base64\"\n    \"fmt\"\n)\n\nfunc main() {\n    fmt.Println(base64.StdEncoding.EncodeToString([]byte(\"go\")))\n}",
        "Z28=",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(595, "Custom JSON Unmarshaling", "در این درس «Custom JSON Unmarshaling» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["Custom JSON Unmarshaling: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «Custom JSON Unmarshaling» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// Custom JSON Unmarshaling\npackage main\n\nimport (\n    \"encoding/base64\"\n    \"fmt\"\n)\n\nfunc main() {\n    fmt.Println(base64.StdEncoding.EncodeToString([]byte(\"go\")))\n}",
        "Z28=",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(596, "encoding/xml", "در این درس «encoding/xml» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["encoding/xml: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «encoding/xml» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// encoding/xml\npackage main\n\nimport (\n    \"encoding/base64\"\n    \"fmt\"\n)\n\nfunc main() {\n    fmt.Println(base64.StdEncoding.EncodeToString([]byte(\"go\")))\n}",
        "Z28=",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(597, "XML Encoding", "در این درس «XML Encoding» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["XML Encoding: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «XML Encoding» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// XML Encoding\npackage main\n\nimport (\n    \"encoding/base64\"\n    \"fmt\"\n)\n\nfunc main() {\n    fmt.Println(base64.StdEncoding.EncodeToString([]byte(\"go\")))\n}",
        "Z28=",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(598, "XML Decoding", "در این درس «XML Decoding» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["XML Decoding: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «XML Decoding» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// XML Decoding\npackage main\n\nimport (\n    \"encoding/base64\"\n    \"fmt\"\n)\n\nfunc main() {\n    fmt.Println(base64.StdEncoding.EncodeToString([]byte(\"go\")))\n}",
        "Z28=",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(599, "encoding/csv", "در این درس «encoding/csv» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["encoding/csv: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «encoding/csv» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// encoding/csv\npackage main\n\nimport (\n    \"encoding/base64\"\n    \"fmt\"\n)\n\nfunc main() {\n    fmt.Println(base64.StdEncoding.EncodeToString([]byte(\"go\")))\n}",
        "Z28=",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(600, "encoding/base64", "در این درس «encoding/base64» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["encoding/base64: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «encoding/base64» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// encoding/base64\npackage main\n\nimport (\n    \"encoding/base64\"\n    \"fmt\"\n)\n\nfunc main() {\n    fmt.Println(base64.StdEncoding.EncodeToString([]byte(\"go\")))\n}",
        "Z28=",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(601, "encoding/hex", "در این درس «encoding/hex» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["encoding/hex: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «encoding/hex» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// encoding/hex\npackage main\n\nimport (\n    \"encoding/base64\"\n    \"fmt\"\n)\n\nfunc main() {\n    fmt.Println(base64.StdEncoding.EncodeToString([]byte(\"go\")))\n}",
        "Z28=",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(602, "encoding/binary", "در این درس «encoding/binary» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["encoding/binary: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «encoding/binary» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// encoding/binary\npackage main\n\nimport (\n    \"encoding/base64\"\n    \"fmt\"\n)\n\nfunc main() {\n    fmt.Println(base64.StdEncoding.EncodeToString([]byte(\"go\")))\n}",
        "Z28=",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(603, "encoding/gob", "در این درس «encoding/gob» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["encoding/gob: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «encoding/gob» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// encoding/gob\npackage main\n\nimport (\n    \"encoding/base64\"\n    \"fmt\"\n)\n\nfunc main() {\n    fmt.Println(base64.StdEncoding.EncodeToString([]byte(\"go\")))\n}",
        "Z28=",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(604, "net Package", "در این درس «net Package» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["net Package: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «net Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// net Package\npackage main\n\nimport (\n    \"fmt\"\n    \"net/url\"\n)\n\nfunc main() {\n    u, _ := url.Parse(\"https://example.com/path?x=1\")\n    fmt.Println(u.Host, u.Query().Get(\"x\"))\n}",
        "example.com 1",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(605, "net/http Package", "در این درس «net/http Package» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["net/http Package: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «net/http Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// net/http Package\npackage main\n\nimport (\n    \"fmt\"\n    \"net/url\"\n)\n\nfunc main() {\n    u, _ := url.Parse(\"https://example.com/path?x=1\")\n    fmt.Println(u.Host, u.Query().Get(\"x\"))\n}",
        "example.com 1",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(606, "net/url Package", "در این درس «net/url Package» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["net/url Package: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «net/url Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// net/url Package\npackage main\n\nimport (\n    \"fmt\"\n    \"net/url\"\n)\n\nfunc main() {\n    u, _ := url.Parse(\"https://example.com/path?x=1\")\n    fmt.Println(u.Host, u.Query().Get(\"x\"))\n}",
        "example.com 1",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(607, "net/mail Package", "در این درس «net/mail Package» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["net/mail Package: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «net/mail Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// net/mail Package\npackage main\n\nimport (\n    \"fmt\"\n    \"net/url\"\n)\n\nfunc main() {\n    u, _ := url.Parse(\"https://example.com/path?x=1\")\n    fmt.Println(u.Host, u.Query().Get(\"x\"))\n}",
        "example.com 1",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(608, "net/smtp Package", "در این درس «net/smtp Package» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["net/smtp Package: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «net/smtp Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// net/smtp Package\npackage main\n\nimport (\n    \"fmt\"\n    \"net/url\"\n)\n\nfunc main() {\n    u, _ := url.Parse(\"https://example.com/path?x=1\")\n    fmt.Println(u.Host, u.Query().Get(\"x\"))\n}",
        "example.com 1",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(609, "net/rpc Package", "در این درس «net/rpc Package» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["net/rpc Package: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «net/rpc Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// net/rpc Package\npackage main\n\nimport (\n    \"fmt\"\n    \"net/url\"\n)\n\nfunc main() {\n    u, _ := url.Parse(\"https://example.com/path?x=1\")\n    fmt.Println(u.Host, u.Query().Get(\"x\"))\n}",
        "example.com 1",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(610, "net/textproto Package", "در این درس «net/textproto Package» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["net/textproto Package: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «net/textproto Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// net/textproto Package\npackage main\n\nimport (\n    \"fmt\"\n    \"net/url\"\n)\n\nfunc main() {\n    u, _ := url.Parse(\"https://example.com/path?x=1\")\n    fmt.Println(u.Host, u.Query().Get(\"x\"))\n}",
        "example.com 1",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(611, "crypto Package", "در این درس «crypto Package» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["crypto Package: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «crypto Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// crypto Package\npackage main\n\nimport (\n    \"crypto/sha256\"\n    \"fmt\"\n)\n\nfunc main() {\n    sum := sha256.Sum256([]byte(\"go\"))\n    fmt.Printf(\"%x\", sum[:2])\n}",
        "24a9df",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(612, "crypto/sha256", "در این درس «crypto/sha256» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["crypto/sha256: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «crypto/sha256» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// crypto/sha256\npackage main\n\nimport (\n    \"crypto/sha256\"\n    \"fmt\"\n)\n\nfunc main() {\n    sum := sha256.Sum256([]byte(\"go\"))\n    fmt.Printf(\"%x\", sum[:2])\n}",
        "24a9df",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(613, "crypto/sha512", "در این درس «crypto/sha512» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["crypto/sha512: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «crypto/sha512» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// crypto/sha512\npackage main\n\nimport (\n    \"crypto/sha256\"\n    \"fmt\"\n)\n\nfunc main() {\n    sum := sha256.Sum256([]byte(\"go\"))\n    fmt.Printf(\"%x\", sum[:2])\n}",
        "24a9df",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(614, "crypto/hmac", "در این درس «crypto/hmac» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["crypto/hmac: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «crypto/hmac» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// crypto/hmac\npackage main\n\nimport (\n    \"crypto/sha256\"\n    \"fmt\"\n)\n\nfunc main() {\n    sum := sha256.Sum256([]byte(\"go\"))\n    fmt.Printf(\"%x\", sum[:2])\n}",
        "24a9df",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(615, "crypto/aes", "در این درس «crypto/aes» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["crypto/aes: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «crypto/aes» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// crypto/aes\npackage main\n\nimport (\n    \"crypto/sha256\"\n    \"fmt\"\n)\n\nfunc main() {\n    sum := sha256.Sum256([]byte(\"go\"))\n    fmt.Printf(\"%x\", sum[:2])\n}",
        "24a9df",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(616, "crypto/tls", "در این درس «crypto/tls» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["crypto/tls: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «crypto/tls» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// crypto/tls\npackage main\n\nimport (\n    \"crypto/sha256\"\n    \"fmt\"\n)\n\nfunc main() {\n    sum := sha256.Sum256([]byte(\"go\"))\n    fmt.Printf(\"%x\", sum[:2])\n}",
        "24a9df",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(617, "crypto/x509", "در این درس «crypto/x509» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["crypto/x509: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «crypto/x509» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// crypto/x509\npackage main\n\nimport (\n    \"crypto/sha256\"\n    \"fmt\"\n)\n\nfunc main() {\n    sum := sha256.Sum256([]byte(\"go\"))\n    fmt.Printf(\"%x\", sum[:2])\n}",
        "24a9df",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(618, "hash Package", "در این درس «hash Package» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["hash Package: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «hash Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// hash Package\npackage main\n\nimport (\n    \"crypto/sha256\"\n    \"fmt\"\n)\n\nfunc main() {\n    sum := sha256.Sum256([]byte(\"go\"))\n    fmt.Printf(\"%x\", sum[:2])\n}",
        "24a9df",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(619, "database/sql Package", "در این درس «database/sql Package» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["database/sql Package: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «database/sql Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// database/sql Package\npackage main\n\nimport (\n    \"database/sql\"\n    \"fmt\"\n)\n\nfunc main() {\n    fmt.Println(sql.ErrNoRows.Error())\n}",
        "sql: no rows in result set",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(620, "reflect Package", "در این درس «reflect Package» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["reflect Package: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «reflect Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// reflect Package\npackage main\n\nimport (\n    \"fmt\"\n    \"reflect\"\n)\n\nfunc main() {\n    fmt.Println(reflect.TypeOf(42).Kind())\n}",
        "int",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(621, "runtime Package", "در این درس «runtime Package» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["runtime Package: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «runtime Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// runtime Package\npackage main\n\nimport (\n    \"fmt\"\n    \"reflect\"\n)\n\nfunc main() {\n    fmt.Println(reflect.TypeOf(42).Kind())\n}",
        "int",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(622, "runtime/debug Package", "در این درس «runtime/debug Package» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["runtime/debug Package: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «runtime/debug Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// runtime/debug Package\npackage main\n\nimport (\n    \"fmt\"\n    \"reflect\"\n)\n\nfunc main() {\n    fmt.Println(reflect.TypeOf(42).Kind())\n}",
        "int",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(623, "unsafe Package", "در این درس «unsafe Package» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["unsafe Package: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «unsafe Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// unsafe Package\npackage main\n\nimport (\n    \"fmt\"\n    \"reflect\"\n)\n\nfunc main() {\n    fmt.Println(reflect.TypeOf(42).Kind())\n}",
        "int",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(624, "testing Package", "در این درس «testing Package» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["testing Package: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «testing Package» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// testing Package\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"test files use testing.T\")\n}",
        "test files use testing.T",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(625, "testing/fstest", "در این درس «testing/fstest» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["testing/fstest: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «testing/fstest» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// testing/fstest\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"test files use testing.T\")\n}",
        "test files use testing.T",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

    add(626, "testing/iotest", "در این درس «testing/iotest» را در Go بررسی می‌کنیم. این بخش بسته‌های اصلی کتابخانهٔ استاندارد Go مانند fmt، strings، time، encoding و net/http را معرفی می‌کند.",
        ["testing/iotest: قبل از نوشتن کد کمکی، packageهای استاندارد را بررسی کنید؛ بیشتر نیازهای رایج پوشش داده شده‌اند.","مثال «testing/iotest» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","هر package را با نام import کنید و از خطای برگشتی آن غافل نشوید."],
        "// testing/iotest\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"test files use testing.T\")\n}",
        "test files use testing.T",
        "مستندات package را با go doc یا pkg.go.dev بخوانید و رفتار نسخهٔ SDK خود را بررسی کنید.");

})();
