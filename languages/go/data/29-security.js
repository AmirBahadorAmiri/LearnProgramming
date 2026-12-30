(function () {
    const add = goGroup("Go Security");

    add(853, "Go Security", "در این درس «Go Security» را در Go بررسی می‌کنیم. این بخش کدنویسی امن، اعتبارسنجی ورودی، افشای خطا، رمزنگاری، TLS، هش رمز، HMAC، امضای دیجیتال و supply chain را پوشش می‌دهد.",
        ["Go Security: ورودی نامعتمد را اعتبارسنجی کنید، خطاها را بدون افشای جزئیات حساس برگردانید و از crypto/rand استفاده کنید.","مثال «Go Security» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","TLS را با تنظیمات امن و تأیید گواهی پیکربندی کنید و وابستگی‌ها را با govulncheck بسنجید."],
        "// Go Security\npackage main\n\nimport (\n    \"fmt\"\n    \"net/http\"\n)\n\nfunc main() {\n    mux := http.NewServeMux()\n    mux.HandleFunc(\"/\", func(w http.ResponseWriter, r *http.Request) {\n        w.Header().Set(\"X-Content-Type-Options\", \"nosniff\")\n        w.Write([]byte(\"ok\"))\n    })\n    fmt.Println(\"security headers configured\")\n}",
        "security headers configured",
        "هرگز رمز عبور را با هش سریع بدون salt ذخیره نکنید؛ از الگوریتم مناسب مانند bcrypt/argon2id استفاده کنید.");

    add(854, "Secure Coding", "در این درس «Secure Coding» را در Go بررسی می‌کنیم. این بخش کدنویسی امن، اعتبارسنجی ورودی، افشای خطا، رمزنگاری، TLS، هش رمز، HMAC، امضای دیجیتال و supply chain را پوشش می‌دهد.",
        ["Secure Coding: ورودی نامعتمد را اعتبارسنجی کنید، خطاها را بدون افشای جزئیات حساس برگردانید و از crypto/rand استفاده کنید.","مثال «Secure Coding» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","TLS را با تنظیمات امن و تأیید گواهی پیکربندی کنید و وابستگی‌ها را با govulncheck بسنجید."],
        "// Secure Coding\npackage main\n\nimport (\n    \"fmt\"\n    \"net/http\"\n)\n\nfunc main() {\n    mux := http.NewServeMux()\n    mux.HandleFunc(\"/\", func(w http.ResponseWriter, r *http.Request) {\n        w.Header().Set(\"X-Content-Type-Options\", \"nosniff\")\n        w.Write([]byte(\"ok\"))\n    })\n    fmt.Println(\"security headers configured\")\n}",
        "security headers configured",
        "هرگز رمز عبور را با هش سریع بدون salt ذخیره نکنید؛ از الگوریتم مناسب مانند bcrypt/argon2id استفاده کنید.");

    add(855, "Input Validation", "در این درس «Input Validation» را در Go بررسی می‌کنیم. این بخش کدنویسی امن، اعتبارسنجی ورودی، افشای خطا، رمزنگاری، TLS، هش رمز، HMAC، امضای دیجیتال و supply chain را پوشش می‌دهد.",
        ["Input Validation: ورودی نامعتمد را اعتبارسنجی کنید، خطاها را بدون افشای جزئیات حساس برگردانید و از crypto/rand استفاده کنید.","مثال «Input Validation» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","TLS را با تنظیمات امن و تأیید گواهی پیکربندی کنید و وابستگی‌ها را با govulncheck بسنجید."],
        "// Input Validation\npackage main\n\nimport (\n    \"fmt\"\n    \"net/http\"\n)\n\nfunc main() {\n    mux := http.NewServeMux()\n    mux.HandleFunc(\"/\", func(w http.ResponseWriter, r *http.Request) {\n        w.Header().Set(\"X-Content-Type-Options\", \"nosniff\")\n        w.Write([]byte(\"ok\"))\n    })\n    fmt.Println(\"security headers configured\")\n}",
        "security headers configured",
        "هرگز رمز عبور را با هش سریع بدون salt ذخیره نکنید؛ از الگوریتم مناسب مانند bcrypt/argon2id استفاده کنید.");

    add(856, "Error Information Disclosure", "در این درس «Error Information Disclosure» را در Go بررسی می‌کنیم. این بخش کدنویسی امن، اعتبارسنجی ورودی، افشای خطا، رمزنگاری، TLS، هش رمز، HMAC، امضای دیجیتال و supply chain را پوشش می‌دهد.",
        ["Error Information Disclosure: ورودی نامعتمد را اعتبارسنجی کنید، خطاها را بدون افشای جزئیات حساس برگردانید و از crypto/rand استفاده کنید.","مثال «Error Information Disclosure» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","TLS را با تنظیمات امن و تأیید گواهی پیکربندی کنید و وابستگی‌ها را با govulncheck بسنجید."],
        "// Error Information Disclosure\npackage main\n\nimport (\n    \"fmt\"\n    \"net/http\"\n)\n\nfunc main() {\n    mux := http.NewServeMux()\n    mux.HandleFunc(\"/\", func(w http.ResponseWriter, r *http.Request) {\n        w.Header().Set(\"X-Content-Type-Options\", \"nosniff\")\n        w.Write([]byte(\"ok\"))\n    })\n    fmt.Println(\"security headers configured\")\n}",
        "security headers configured",
        "هرگز رمز عبور را با هش سریع بدون salt ذخیره نکنید؛ از الگوریتم مناسب مانند bcrypt/argon2id استفاده کنید.");

    add(857, "Cryptographic Security", "در این درس «Cryptographic Security» را در Go بررسی می‌کنیم. این بخش کدنویسی امن، اعتبارسنجی ورودی، افشای خطا، رمزنگاری، TLS، هش رمز، HMAC، امضای دیجیتال و supply chain را پوشش می‌دهد.",
        ["Cryptographic Security: ورودی نامعتمد را اعتبارسنجی کنید، خطاها را بدون افشای جزئیات حساس برگردانید و از crypto/rand استفاده کنید.","مثال «Cryptographic Security» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","TLS را با تنظیمات امن و تأیید گواهی پیکربندی کنید و وابستگی‌ها را با govulncheck بسنجید."],
        "// Cryptographic Security\npackage main\n\nimport (\n    \"crypto/rand\"\n    \"encoding/hex\"\n    \"fmt\"\n)\n\nfunc main() {\n    b := make([]byte, 4)\n    rand.Read(b)\n    fmt.Println(len(hex.EncodeToString(b)))\n}",
        "8",
        "هرگز رمز عبور را با هش سریع بدون salt ذخیره نکنید؛ از الگوریتم مناسب مانند bcrypt/argon2id استفاده کنید.");

    add(858, "Secure Random Numbers", "در این درس «Secure Random Numbers» را در Go بررسی می‌کنیم. این بخش کدنویسی امن، اعتبارسنجی ورودی، افشای خطا، رمزنگاری، TLS، هش رمز، HMAC، امضای دیجیتال و supply chain را پوشش می‌دهد.",
        ["Secure Random Numbers: ورودی نامعتمد را اعتبارسنجی کنید، خطاها را بدون افشای جزئیات حساس برگردانید و از crypto/rand استفاده کنید.","مثال «Secure Random Numbers» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","TLS را با تنظیمات امن و تأیید گواهی پیکربندی کنید و وابستگی‌ها را با govulncheck بسنجید."],
        "// Secure Random Numbers\npackage main\n\nimport (\n    \"crypto/rand\"\n    \"encoding/hex\"\n    \"fmt\"\n)\n\nfunc main() {\n    b := make([]byte, 4)\n    rand.Read(b)\n    fmt.Println(len(hex.EncodeToString(b)))\n}",
        "8",
        "هرگز رمز عبور را با هش سریع بدون salt ذخیره نکنید؛ از الگوریتم مناسب مانند bcrypt/argon2id استفاده کنید.");

    add(859, "TLS Configuration", "در این درس «TLS Configuration» را در Go بررسی می‌کنیم. این بخش کدنویسی امن، اعتبارسنجی ورودی، افشای خطا، رمزنگاری، TLS، هش رمز، HMAC، امضای دیجیتال و supply chain را پوشش می‌دهد.",
        ["TLS Configuration: ورودی نامعتمد را اعتبارسنجی کنید، خطاها را بدون افشای جزئیات حساس برگردانید و از crypto/rand استفاده کنید.","مثال «TLS Configuration» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","TLS را با تنظیمات امن و تأیید گواهی پیکربندی کنید و وابستگی‌ها را با govulncheck بسنجید."],
        "// TLS Configuration\npackage main\n\nimport (\n    \"crypto/tls\"\n    \"fmt\"\n)\n\nfunc main() {\n    cfg := &tls.Config{MinVersion: tls.VersionTLS12}\n    fmt.Println(cfg.MinVersion == tls.VersionTLS12)\n}",
        "true",
        "هرگز رمز عبور را با هش سریع بدون salt ذخیره نکنید؛ از الگوریتم مناسب مانند bcrypt/argon2id استفاده کنید.");

    add(860, "Certificate Verification", "در این درس «Certificate Verification» را در Go بررسی می‌کنیم. این بخش کدنویسی امن، اعتبارسنجی ورودی، افشای خطا، رمزنگاری، TLS، هش رمز، HMAC، امضای دیجیتال و supply chain را پوشش می‌دهد.",
        ["Certificate Verification: ورودی نامعتمد را اعتبارسنجی کنید، خطاها را بدون افشای جزئیات حساس برگردانید و از crypto/rand استفاده کنید.","مثال «Certificate Verification» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","TLS را با تنظیمات امن و تأیید گواهی پیکربندی کنید و وابستگی‌ها را با govulncheck بسنجید."],
        "// Certificate Verification\npackage main\n\nimport (\n    \"crypto/tls\"\n    \"fmt\"\n)\n\nfunc main() {\n    cfg := &tls.Config{MinVersion: tls.VersionTLS12}\n    fmt.Println(cfg.MinVersion == tls.VersionTLS12)\n}",
        "true",
        "هرگز رمز عبور را با هش سریع بدون salt ذخیره نکنید؛ از الگوریتم مناسب مانند bcrypt/argon2id استفاده کنید.");

    add(861, "Password Hashing", "در این درس «Password Hashing» را در Go بررسی می‌کنیم. این بخش کدنویسی امن، اعتبارسنجی ورودی، افشای خطا، رمزنگاری، TLS، هش رمز، HMAC، امضای دیجیتال و supply chain را پوشش می‌دهد.",
        ["Password Hashing: ورودی نامعتمد را اعتبارسنجی کنید، خطاها را بدون افشای جزئیات حساس برگردانید و از crypto/rand استفاده کنید.","مثال «Password Hashing» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","TLS را با تنظیمات امن و تأیید گواهی پیکربندی کنید و وابستگی‌ها را با govulncheck بسنجید."],
        "// Password Hashing\npackage main\n\nimport (\n    \"crypto/hmac\"\n    \"crypto/sha256\"\n    \"encoding/hex\"\n    \"fmt\"\n)\n\nfunc main() {\n    mac := hmac.New(sha256.New, []byte(\"secret\"))\n    mac.Write([]byte(\"message\"))\n    fmt.Println(len(hex.EncodeToString(mac.Sum(nil))) > 0)\n}",
        "true",
        "هرگز رمز عبور را با هش سریع بدون salt ذخیره نکنید؛ از الگوریتم مناسب مانند bcrypt/argon2id استفاده کنید.");

    add(862, "Hash Functions", "در این درس «Hash Functions» را در Go بررسی می‌کنیم. این بخش کدنویسی امن، اعتبارسنجی ورودی، افشای خطا، رمزنگاری، TLS، هش رمز، HMAC، امضای دیجیتال و supply chain را پوشش می‌دهد.",
        ["Hash Functions: ورودی نامعتمد را اعتبارسنجی کنید، خطاها را بدون افشای جزئیات حساس برگردانید و از crypto/rand استفاده کنید.","مثال «Hash Functions» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","TLS را با تنظیمات امن و تأیید گواهی پیکربندی کنید و وابستگی‌ها را با govulncheck بسنجید."],
        "// Hash Functions\npackage main\n\nimport (\n    \"crypto/hmac\"\n    \"crypto/sha256\"\n    \"encoding/hex\"\n    \"fmt\"\n)\n\nfunc main() {\n    mac := hmac.New(sha256.New, []byte(\"secret\"))\n    mac.Write([]byte(\"message\"))\n    fmt.Println(len(hex.EncodeToString(mac.Sum(nil))) > 0)\n}",
        "true",
        "هرگز رمز عبور را با هش سریع بدون salt ذخیره نکنید؛ از الگوریتم مناسب مانند bcrypt/argon2id استفاده کنید.");

    add(863, "HMAC", "در این درس «HMAC» را در Go بررسی می‌کنیم. این بخش کدنویسی امن، اعتبارسنجی ورودی، افشای خطا، رمزنگاری، TLS، هش رمز، HMAC، امضای دیجیتال و supply chain را پوشش می‌دهد.",
        ["HMAC: ورودی نامعتمد را اعتبارسنجی کنید، خطاها را بدون افشای جزئیات حساس برگردانید و از crypto/rand استفاده کنید.","مثال «HMAC» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","TLS را با تنظیمات امن و تأیید گواهی پیکربندی کنید و وابستگی‌ها را با govulncheck بسنجید."],
        "// HMAC\npackage main\n\nimport (\n    \"crypto/hmac\"\n    \"crypto/sha256\"\n    \"encoding/hex\"\n    \"fmt\"\n)\n\nfunc main() {\n    mac := hmac.New(sha256.New, []byte(\"secret\"))\n    mac.Write([]byte(\"message\"))\n    fmt.Println(len(hex.EncodeToString(mac.Sum(nil))) > 0)\n}",
        "true",
        "هرگز رمز عبور را با هش سریع بدون salt ذخیره نکنید؛ از الگوریتم مناسب مانند bcrypt/argon2id استفاده کنید.");

    add(864, "Digital Signatures", "در این درس «Digital Signatures» را در Go بررسی می‌کنیم. این بخش کدنویسی امن، اعتبارسنجی ورودی، افشای خطا، رمزنگاری، TLS، هش رمز، HMAC، امضای دیجیتال و supply chain را پوشش می‌دهد.",
        ["Digital Signatures: ورودی نامعتمد را اعتبارسنجی کنید، خطاها را بدون افشای جزئیات حساس برگردانید و از crypto/rand استفاده کنید.","مثال «Digital Signatures» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","TLS را با تنظیمات امن و تأیید گواهی پیکربندی کنید و وابستگی‌ها را با govulncheck بسنجید."],
        "// Digital Signatures\npackage main\n\nimport (\n    \"crypto/hmac\"\n    \"crypto/sha256\"\n    \"encoding/hex\"\n    \"fmt\"\n)\n\nfunc main() {\n    mac := hmac.New(sha256.New, []byte(\"secret\"))\n    mac.Write([]byte(\"message\"))\n    fmt.Println(len(hex.EncodeToString(mac.Sum(nil))) > 0)\n}",
        "true",
        "هرگز رمز عبور را با هش سریع بدون salt ذخیره نکنید؛ از الگوریتم مناسب مانند bcrypt/argon2id استفاده کنید.");

    add(865, "Go Vulnerability Management", "در این درس «Go Vulnerability Management» را در Go بررسی می‌کنیم. این بخش کدنویسی امن، اعتبارسنجی ورودی، افشای خطا، رمزنگاری، TLS، هش رمز، HMAC، امضای دیجیتال و supply chain را پوشش می‌دهد.",
        ["Go Vulnerability Management: ورودی نامعتمد را اعتبارسنجی کنید، خطاها را بدون افشای جزئیات حساس برگردانید و از crypto/rand استفاده کنید.","مثال «Go Vulnerability Management» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","TLS را با تنظیمات امن و تأیید گواهی پیکربندی کنید و وابستگی‌ها را با govulncheck بسنجید."],
        "// Go Vulnerability Management\n// بررسی آسیب‌پذیری وابستگی‌ها:\n// go install golang.org/x/vuln/cmd/govulncheck@latest\n// govulncheck ./...\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"scan dependencies with govulncheck\")\n}",
        "scan dependencies with govulncheck",
        "هرگز رمز عبور را با هش سریع بدون salt ذخیره نکنید؛ از الگوریتم مناسب مانند bcrypt/argon2id استفاده کنید.");

    add(866, "govulncheck", "در این درس «govulncheck» را در Go بررسی می‌کنیم. این بخش کدنویسی امن، اعتبارسنجی ورودی، افشای خطا، رمزنگاری، TLS، هش رمز، HMAC، امضای دیجیتال و supply chain را پوشش می‌دهد.",
        ["govulncheck: ورودی نامعتمد را اعتبارسنجی کنید، خطاها را بدون افشای جزئیات حساس برگردانید و از crypto/rand استفاده کنید.","مثال «govulncheck» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","TLS را با تنظیمات امن و تأیید گواهی پیکربندی کنید و وابستگی‌ها را با govulncheck بسنجید."],
        "// govulncheck\n// بررسی آسیب‌پذیری وابستگی‌ها:\n// go install golang.org/x/vuln/cmd/govulncheck@latest\n// govulncheck ./...\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"scan dependencies with govulncheck\")\n}",
        "scan dependencies with govulncheck",
        "هرگز رمز عبور را با هش سریع بدون salt ذخیره نکنید؛ از الگوریتم مناسب مانند bcrypt/argon2id استفاده کنید.");

    add(867, "Dependency Security", "در این درس «Dependency Security» را در Go بررسی می‌کنیم. این بخش کدنویسی امن، اعتبارسنجی ورودی، افشای خطا، رمزنگاری، TLS، هش رمز، HMAC، امضای دیجیتال و supply chain را پوشش می‌دهد.",
        ["Dependency Security: ورودی نامعتمد را اعتبارسنجی کنید، خطاها را بدون افشای جزئیات حساس برگردانید و از crypto/rand استفاده کنید.","مثال «Dependency Security» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","TLS را با تنظیمات امن و تأیید گواهی پیکربندی کنید و وابستگی‌ها را با govulncheck بسنجید."],
        "// Dependency Security\n// بررسی آسیب‌پذیری وابستگی‌ها:\n// go install golang.org/x/vuln/cmd/govulncheck@latest\n// govulncheck ./...\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"scan dependencies with govulncheck\")\n}",
        "scan dependencies with govulncheck",
        "هرگز رمز عبور را با هش سریع بدون salt ذخیره نکنید؛ از الگوریتم مناسب مانند bcrypt/argon2id استفاده کنید.");

    add(868, "Supply Chain Security", "در این درس «Supply Chain Security» را در Go بررسی می‌کنیم. این بخش کدنویسی امن، اعتبارسنجی ورودی، افشای خطا، رمزنگاری، TLS، هش رمز، HMAC، امضای دیجیتال و supply chain را پوشش می‌دهد.",
        ["Supply Chain Security: ورودی نامعتمد را اعتبارسنجی کنید، خطاها را بدون افشای جزئیات حساس برگردانید و از crypto/rand استفاده کنید.","مثال «Supply Chain Security» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","TLS را با تنظیمات امن و تأیید گواهی پیکربندی کنید و وابستگی‌ها را با govulncheck بسنجید."],
        "// Supply Chain Security\n// بررسی آسیب‌پذیری وابستگی‌ها:\n// go install golang.org/x/vuln/cmd/govulncheck@latest\n// govulncheck ./...\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"scan dependencies with govulncheck\")\n}",
        "scan dependencies with govulncheck",
        "هرگز رمز عبور را با هش سریع بدون salt ذخیره نکنید؛ از الگوریتم مناسب مانند bcrypt/argon2id استفاده کنید.");

    add(869, "Secure HTTP Servers", "در این درس «Secure HTTP Servers» را در Go بررسی می‌کنیم. این بخش کدنویسی امن، اعتبارسنجی ورودی، افشای خطا، رمزنگاری، TLS، هش رمز، HMAC، امضای دیجیتال و supply chain را پوشش می‌دهد.",
        ["Secure HTTP Servers: ورودی نامعتمد را اعتبارسنجی کنید، خطاها را بدون افشای جزئیات حساس برگردانید و از crypto/rand استفاده کنید.","مثال «Secure HTTP Servers» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","TLS را با تنظیمات امن و تأیید گواهی پیکربندی کنید و وابستگی‌ها را با govulncheck بسنجید."],
        "// Secure HTTP Servers\npackage main\n\nimport (\n    \"fmt\"\n    \"net/http\"\n)\n\nfunc main() {\n    mux := http.NewServeMux()\n    mux.HandleFunc(\"/\", func(w http.ResponseWriter, r *http.Request) {\n        w.Header().Set(\"X-Content-Type-Options\", \"nosniff\")\n        w.Write([]byte(\"ok\"))\n    })\n    fmt.Println(\"security headers configured\")\n}",
        "security headers configured",
        "هرگز رمز عبور را با هش سریع بدون salt ذخیره نکنید؛ از الگوریتم مناسب مانند bcrypt/argon2id استفاده کنید.");

    add(870, "Security Best Practices", "در این درس «Security Best Practices» را در Go بررسی می‌کنیم. این بخش کدنویسی امن، اعتبارسنجی ورودی، افشای خطا، رمزنگاری، TLS، هش رمز، HMAC، امضای دیجیتال و supply chain را پوشش می‌دهد.",
        ["Security Best Practices: ورودی نامعتمد را اعتبارسنجی کنید، خطاها را بدون افشای جزئیات حساس برگردانید و از crypto/rand استفاده کنید.","مثال «Security Best Practices» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","TLS را با تنظیمات امن و تأیید گواهی پیکربندی کنید و وابستگی‌ها را با govulncheck بسنجید."],
        "// Security Best Practices\npackage main\n\nimport (\n    \"fmt\"\n    \"net/http\"\n)\n\nfunc main() {\n    mux := http.NewServeMux()\n    mux.HandleFunc(\"/\", func(w http.ResponseWriter, r *http.Request) {\n        w.Header().Set(\"X-Content-Type-Options\", \"nosniff\")\n        w.Write([]byte(\"ok\"))\n    })\n    fmt.Println(\"security headers configured\")\n}",
        "security headers configured",
        "هرگز رمز عبور را با هش سریع بدون salt ذخیره نکنید؛ از الگوریتم مناسب مانند bcrypt/argon2id استفاده کنید.");

})();
